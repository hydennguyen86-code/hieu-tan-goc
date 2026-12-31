/* Lesson: b8-compost-worm — Trùn quế: sao vỏ rau bỏ đi lại thành phân nuôi cây? /
 * Compost worms: how do vegetable scraps turn into plant food?:
 * trùn quế là loài giun đất sống ở lớp mặt, trong đống lá mục ẩm, được nuôi nhiều ở nước ta để xử lí rác hữu cơ và
 * phân gia súc; rác rau quả không tự thành phân mà cần vi khuẩn, nấm làm mềm mục trước rồi trùn ăn phần mục cùng vi
 * sinh vật bám trên đó, nghiền nhỏ trong ruột và thải phân tơi để vi sinh vật tiếp tục phân giải ra chất khoáng cho
 * cây; trùn thở qua da ẩm nên cần độ ẩm vừa mà thoáng khí (khô quá không thở được, ngập nước thiếu khí oxygen nên trùn
 * bò lên trốn và thùng bốc mùi thối); trùn sợ ánh sáng, hợp khoảng 20–30 °C, nóng kéo dài thì chết; nên bỏ vỏ rau, vỏ
 * chuối, bã trà, lá cắt nhỏ, tránh thịt cá, đồ mặn, nhiều dầu mỡ, nhiều vỏ cam chanh, không bỏ quá nhiều một lúc; an
 * toàn đeo găng, rửa tay xà phòng (bài mở rộng phần Hệ sinh thái và Nhân tố sinh thái, KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-tq-why: b8tq-c1 b8tq-p1 b8tq-p2 b8tq-p3 b8tq-a1
 * - b8-tq-act: b8tq-c2 b8tq-p4 b8tq-p5 b8tq-p6 b8tq-a2 b8tq-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Đại học bang Oregon, https://extension.oregonstate.edu/sites/extd8/files/catalog/auto/EM9034.pdf [trích]:
 *   trùn thở qua da, tránh ánh sáng; ăn vi sinh vật bám trên rác mục; ẩm như miếng bọt biển vắt ráo; tránh thịt, dầu,
 *   vỏ cam chanh.
 * - Domínguez và Edwards 2004, https://jdguez.webs.uvigo.es/wp-content/uploads/2011/10/cairo1.pdf [trích]:
 *   trùn quế sống ở châu Á nhiệt đới; hợp nhất khoảng 25 °C, chết khi trên 30 °C kéo dài; không có cơ quan hô hấp riêng,
 *   khí đi qua da; ruột nghiền làm vi sinh vật hoạt động mạnh.
 * - Vuković và cộng sự 2021, https://doi.org/10.3390/agronomy11101952 [trích]:
 *   vi sinh vật mới là nhóm phân giải chất hữu cơ, trùn nghiền, xới và làm thoáng.
 * - Khuyến nông Đà Nẵng, https://khuyennong.danang.gov.vn/chi-tiet-tin/group/5/nid/382/ky-thuat-nuoi-trun-que [trích]:
 *   nuôi được trong thùng để xử lí rác bếp; chỗ tối; ẩm khoảng 70%; nước phải có chỗ thoát.
 * - Nông thôn mới Hà Tĩnh, https://nongthonmoi.hatinh.gov.vn/Nha-nong-can-biet/Ky-thuat-nuoi-Trun-que-32198.html [trích]:
 *   hợp ở 20–30 °C; mỗi ngày ăn gần bằng khối lượng cơ thể; ngại mặn, khô, ánh sáng.
 * - Đại học Cần Thơ 2024, https://doi.org/10.22144/ctujos.2024.434 [trích]:
 *   phân trùn quế từ rác hữu cơ giúp rau tốt hơn không bón, nhưng năng suất thấp hơn bón phân hoá học.
 * - Kiến thức chung: nhiệm vụ hai lọ vỏ chuối, kiến tới vì thức ăn ngọt.
 *
 * Quy ước số liệu: bài tính 600 g vỏ rau / 900 g trùn ở b8tq-p4, bảng bốn thùng A–D cùng quy tắc độ ẩm 65%–80% và
 * nhiệt độ 20–30 °C ở b8tq-p6, các tình huống ở b8tq-c1, b8tq-c2, b8tq-p3, phần Vận dụng và các mô hình thử trong trò 1
 * đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-compost-worm/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, waterDrop = D.waterDrop, sunIcon = D.sunIcon,
    thermometer = D.thermometer, worm = D.worm, wormBin = D.wormBin, peelScrap = D.peelScrap,
    microbeCluster = D.microbeCluster, sprout = D.sprout, antIcon = D.antIcon,
    stinkLines = D.stinkLines, checkMark = D.checkMark, crossMark = D.crossMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', SLATE = '#64748b', SOIL = '#78350f', SOIL_DARK = '#451a03',
    SOIL_DRY = '#d6d3d1', WATER = '#38bdf8', HOT_SKY = '#fef3c7', TEAL = '#0d9488', PURPLE = '#7c3aed',
    ORANGE = '#ea580c', LEAF = '#22c55e', YELLOW = '#facc15', WORM = '#b91c1c', WORM_BAND = '#fca5a5';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|g|kg|ml|L|cm|mm|m|con|ngày|hôm|thùng|hộp|túi|lọ|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|g|kg|ml|L|cm|mm|m|worms?|days?|bins?|boxes?|bags?|jars?|times?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: vegetable scraps into dark worm bin -> ? ---------- */
  var figHook = card(
    rect(16, 20, 168, 148, '#f0fdf4', LINE, 2, 10) +
    peelScrap(100, 44, 0.95) +
    go(100, 58, 100, 74, GREEN, 3.5) +
    wormBin(48, 78, 104, 78, { lidOpen: true, soilFrac: 0.56 }) +
    worm(84, 134, 0.78) + worm(118, 136, 0.78, { flip: true }) +
    go(190, 94, 224, 94, SURF, 5) +
    rect(232, 28, 150, 132, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(307, 110, '?', RED, 40) +
    lab(100, 202, 'vỏ rau bỏ đi', 'kitchen peels', GREEN) +
    lab(300, 202, 'hoá phân sao?', 'turns to food?', BLUE),
    238
  );

  /* ---------- learning part 1: habitat, skin breathing, damp squeeze test, dark & 20-30 C ---------- */
  var figWormHome = card(
    rect(16, 22, 368, 148, '#ecfdf5', LINE, 2, 10) +
    rect(22, 102, 356, 62, SOIL, null, 0, 6) +
    rect(22, 82, 356, 24, '#92400e', null, 0, 4) +
    peelScrap(84, 88, 0.9, { soft: true }) + peelScrap(200, 88, 0.9, { soft: true }) + peelScrap(316, 88, 0.9, { soft: true }) +
    worm(116, 126, 1.05) + worm(228, 132, 1.05, { flip: true }) + worm(312, 120, 0.95) +
    waterDrop(60, 42, 0.9) + waterDrop(340, 42, 0.9) +
    lab(200, 212, 'sống ở lớp lá mục ẩm', 'lives in damp leaf litter', GREEN),
    252
  );

  var figSkinBreathe = card(
    rect(16, 22, 368, 148, '#e0f2fe', LINE, 2, 10) +
    /* Zoomed worm segment with thin blue water film on skin */
    rect(82, 86, 236, 48, WATER, SURF, 2.5, 24) +
    rect(90, 94, 220, 32, WORM, LINE, 1.8, 16) +
    rect(176, 94, 24, 32, WORM_BAND, null, 0, 4) +
    go(130, 56, 130, 82, BLUE, 4) + go(200, 56, 200, 82, BLUE, 4) + go(270, 56, 270, 82, BLUE, 4) +
    same(130, 46, 'O₂', BLUE, 21) + same(200, 46, 'O₂', BLUE, 21) + same(270, 46, 'O₂', BLUE, 21) +
    lab(200, 212, 'oxygen tan qua da ẩm', 'oxygen crosses damp skin', BLUE),
    252
  );

  var figDampJustRight = card(
    rect(16, 22, 112, 148, '#f8fafc', SLATE, 2, 10) +
    rect(28, 92, 88, 56, SOIL_DRY, LINE, 1.6, 6) +
    worm(72, 122, 0.72, { curled: true }) + crossMark(106, 42, 8) +
    rect(144, 22, 112, 148, '#f0fdf4', GREEN, 2, 10) +
    rect(156, 92, 88, 56, SOIL, LINE, 1.6, 6) +
    waterDrop(184, 54, 0.85) + waterDrop(212, 54, 0.85) +
    worm(200, 120, 0.85) + checkMark(236, 42) +
    rect(272, 22, 112, 148, '#e0f2fe', SURF, 2, 10) +
    rect(284, 72, 88, 76, WATER, SURF, 1.8, 6) +
    rect(284, 118, 88, 30, SOIL_DARK, null, 0, 4) +
    crossMark(364, 42, 8) +
    lab(200, 212, 'ẩm vừa, không khô hay ngập', 'damp, neither dry nor flooded', GREEN),
    252
  );

  var figDarkWarm = card(
    rect(16, 22, 168, 148, '#e2e8f0', LINE, 2, 10) +
    wormBin(32, 62, 86, 86, { darkInside: true, soilFrac: 0.56 }) +
    worm(74, 124, 0.72) +
    thermometer(150, 44, 96, 0.52, GREEN, 'warm-ok') +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, HOT_SKY, LINE, 2, 10) +
    sunIcon(246, 46, 9) +
    wormBin(236, 68, 82, 80, { soilFrac: 0.52 }) +
    thermometer(346, 44, 96, 0.88, RED, 'warm-hot') +
    crossMark(366, 40, 7) +
    lab(100, 212, 'tối, thoáng', 'dark, airy', GREEN) +
    lab(300, 212, 'phơi nắng gắt', 'harsh sun', RED),
    252
  );

  /* ---------- learning part 2: microbes soften, worm grinds, minerals, what to feed, overload ---------- */
  var figMicrobeSoft = card(
    rect(16, 22, 368, 148, '#f0fdf4', LINE, 2, 10) +
    peelScrap(74, 96, 1.1) +
    go(114, 96, 144, 96, TEAL, 4.5) +
    peelScrap(200, 104, 1.0, { soft: true }) + microbeCluster(200, 74, 1.15) +
    go(256, 96, 286, 96, TEAL, 4.5) +
    peelScrap(330, 98, 1.05, { fine: true, soft: true }) +
    lab(200, 212, 'vi khuẩn, nấm làm mềm', 'microbes soften scraps', TEAL),
    252
  );

  var figWormEat = card(
    rect(16, 22, 168, 148, '#fffbeb', LINE, 2, 10) +
    peelScrap(66, 102, 0.9, { soft: true }) + microbeCluster(66, 72, 0.9) +
    worm(130, 104, 1.15) +
    go(188, 96, 212, 96, AMBER, 4.5) +
    rect(216, 22, 168, 148, '#f8fafc', LINE, 2, 10) +
    dot(276, 118, 10, SOIL_DARK) + dot(298, 110, 12, SOIL_DARK) + dot(322, 118, 10, SOIL_DARK) +
    dot(288, 92, 9, SOIL) + dot(312, 94, 9, SOIL) + dot(300, 78, 8, SOIL_DARK) +
    lab(100, 212, 'trùn nghiền', 'worm grinds', AMBER) +
    lab(300, 212, 'thải phân tơi', 'crumbly waste', SOIL),
    252
  );

  var figMinerals = card(
    rect(16, 22, 368, 148, '#f0fdf4', LINE, 2, 10) +
    dot(74, 112, 10, SOIL_DARK) + dot(96, 106, 11, SOIL_DARK) + dot(116, 114, 9, SOIL) +
    microbeCluster(96, 74, 1.05) +
    go(148, 96, 190, 96, GREEN, 4.5) +
    dot(214, 86, 5, TEAL, LINE) + dot(228, 106, 5, PURPLE, LINE) + dot(212, 122, 5, BLUE, LINE) +
    go(244, 96, 276, 96, GREEN, 4.5) +
    sprout(326, 148, 1.35, { tall: true }) +
    lab(200, 212, 'tạo chất khoáng cho cây', 'makes minerals for plants', GREEN),
    252
  );

  var figFeedList = card(
    rect(16, 22, 168, 148, '#f0fdf4', GREEN, 2, 10) +
    peelScrap(74, 96, 1.1) +
    '<path d="M116,80 Q132,68 148,80 Q132,96 116,80 Z" fill="' + LEAF + '" stroke="' + GREEN + '" stroke-width="1.5"/>' +
    dot(128, 124, 9, '#92400e', LINE) + checkMark(164, 42) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#fef2f2', RED, 2, 10) +
    /* Fish, oil drop, citrus wedge */
    '<ellipse cx="268" cy="82" rx="18" ry="9" fill="#94a3b8" stroke="' + LINE + '" stroke-width="1.6"/>' +
    '<polygon points="284,82 296,74 296,90" fill="#94a3b8" stroke="' + LINE + '" stroke-width="1.5"/>' +
    '<path d="M332,66 Q342,80 332,90 Q322,80 332,66 Z" fill="' + YELLOW + '" stroke="' + AMBER + '" stroke-width="1.5"/>' +
    dot(298, 128, 14, '#fef08a', ORANGE) + path('M286,128 H310 M298,116 V140', ORANGE, 1.4) +
    crossMark(364, 42, 8) +
    lab(100, 212, 'nên bỏ vào', 'safe scraps', GREEN) +
    lab(300, 212, 'nên tránh', 'avoid these', RED),
    252
  );

  var figTooMuch = card(
    rect(16, 22, 368, 148, HOT_SKY, LINE, 2, 10) +
    wormBin(76, 56, 156, 94, { lidOpen: true, soilFrac: 0.72 }) +
    peelScrap(120, 92, 1.1) + peelScrap(176, 90, 1.1) + peelScrap(148, 76, 1.0) +
    stinkLines(154, 52, RED) +
    thermometer(296, 44, 98, 0.86, RED, 'over-therm') +
    lab(200, 212, 'rác dày quá: nóng, thối', 'too thick: hot and foul', RED),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 18, 168, 108, '#e2e8f0', LINE, 2, 10) +
    wormBin(34, 42, 84, 70, { darkInside: true, soilFrac: 0.56 }) +
    worm(76, 92, 0.7) +
    thermometer(150, 32, 78, 0.5, GREEN) +
    rect(216, 18, 168, 108, '#f0fdf4', LINE, 2, 10) +
    microbeCluster(248, 70, 0.85) + worm(286, 86, 0.75) +
    go(308, 74, 328, 74, GREEN, 3.5) +
    sprout(352, 110, 0.95, { tall: true }) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'tối, thoáng', 'dark, airy', BLUE) +
    lab(300, 168, 'ẩm vừa đủ', 'gently damp', SURF) +
    same(100, 236, '20–30 °C', GREEN) +
    lab(300, 228, 'trùn và nấm', 'worms, fungi', AMBER),
    274
  );

  /* ---------- question figures (NO answers shown!) ---------- */
  /* figC1: Box A damp soil vs Box B flooded with worms on walls + ? */
  var figC1 = card(
    rect(16, 22, 152, 144, '#f0fdf4', LINE, 2, 10) +
    wormBin(42, 54, 100, 94, { soilFrac: 0.58, waterFrac: 0, waterCls: 'c1-waterA' }) +
    worm(74, 122, 0.75) + worm(112, 126, 0.75, { flip: true }) +
    rect(176, 74, 48, 42, '#ffffff', SLATE, 2, 8, ' stroke-dasharray="5 3"') +
    same(200, 104, '?', RED, 28) +
    rect(232, 22, 152, 144, '#e0f2fe', LINE, 2, 10) +
    wormBin(258, 54, 100, 94, { soilFrac: 0.58, waterFrac: 0.62, waterCls: 'c1-waterB' }) +
    worm(274, 78, 0.7) + worm(342, 78, 0.7, { flip: true }) +
    lab(100, 208, 'hộp A: ẩm vừa', 'box A: damp', GREEN) +
    lab(300, 208, 'hộp B: ngập', 'box B: flooded', BLUE),
    248
  );

  /* figC2: Bin A chopped soft peels vs Bin B whole hard carrot + ? */
  var figC2 = card(
    rect(16, 22, 152, 144, '#f0fdf4', LINE, 2, 10) +
    wormBin(42, 56, 100, 92, { lidOpen: true, soilFrac: 0.52 }) +
    peelScrap(92, 92, 0.95, { fine: true, soft: true, cls: 'c2-fine' }) +
    worm(92, 128, 0.75) +
    rect(176, 74, 48, 42, '#ffffff', SLATE, 2, 8, ' stroke-dasharray="5 3"') +
    same(200, 104, '?', RED, 28) +
    rect(232, 22, 152, 144, '#fffbeb', LINE, 2, 10) +
    wormBin(258, 56, 100, 92, { lidOpen: true, soilFrac: 0.52 }) +
    peelScrap(312, 92, 1.0, { wholeCarrot: true, cls: 'c2-whole' }) +
    worm(308, 128, 0.75, { flip: true }) +
    lab(100, 208, 'A: cắt nhỏ', 'A: chopped', GREEN) +
    lab(300, 208, 'B: nguyên củ', 'B: whole', ORANGE),
    248
  );

  /* figP1 (connect): worm bin surrounded by neutral abiotic & biotic icons -> ? */
  var figP1 = card(
    rect(16, 22, 214, 144, '#f8fafc', LINE, 2, 10) +
    sunIcon(48, 48, 9) + waterDrop(102, 36, 0.9) + thermometer(150, 32, 42, 0.52, AMBER) +
    wormBin(64, 84, 96, 68, { soilFrac: 0.58 }) + worm(112, 134, 0.7) +
    antIcon(194, 58, 0.9) + microbeCluster(196, 114, 0.95) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'nhóm nào là vô sinh?', 'which are abiotic?', BLUE),
    248
  );

  /* figP2 (find-error): watering can pouring heavily into bin -> ? */
  var figP2 = card(
    rect(16, 22, 214, 144, '#f8fafc', LINE, 2, 10) +
    rect(46, 36, 46, 28, '#93c5fd', LINE, 1.8, 5) +
    path('M92,48 L120,64', LINE, 3.5, ' stroke-linecap="round"') +
    waterDrop(124, 68, 0.85) + waterDrop(138, 76, 0.85) + waterDrop(114, 78, 0.85) +
    wormBin(68, 86, 116, 68, { lidOpen: true, soilFrac: 0.58, waterFrac: 0.45 }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'ngập nước: trùn thích?', 'flooded: worms happy?', RED),
    244
  );

  /* figP3 (what-if): worm bin with fresh peels & crossed-out microbes -> ? */
  var figP3 = card(
    rect(16, 22, 214, 144, '#f8fafc', LINE, 2, 10) +
    wormBin(42, 62, 112, 88, { lidOpen: true, soilFrac: 0.56 }) +
    peelScrap(98, 96, 0.95) + worm(98, 128, 0.8) +
    microbeCluster(192, 92, 1.1) + crossMark(192, 92, 14) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'mất vi sinh vật: sao?', 'no microbes: what next?', BLUE),
    244
  );

  /* figP4 (numeric): 3 data tiles + ? box, NO answers or intermediates */
  var figP4 = card(
    rect(8, 16, 186, 68, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(101, 46, '600 g vỏ rau', '600 g scraps', GREEN) +
    rect(206, 16, 186, 68, '#ffedd5', AMBER, 2, 10, ' class="p4-tile"') +
    lab(299, 46, 'ăn 1/4 thân', 'eat 1/4 mass', AMBER) +
    rect(8, 98, 186, 68, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(101, 128, 'có sẵn 900 g', 'have 900 g', BLUE) +
    rect(206, 98, 186, 68, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 144, '?', RED, 34) +
    lab(200, 206, 'cần thêm mấy gam trùn?', 'how many more g worms?', RED),
    246
  );

  /* figP5 (order): 5 numbered boxes with peel icon above 1 and green sprout above 5 */
  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = rect(18, 16, 52, 36, '#fef3c7', AMBER, 1.6, 8) + peelScrap(44, 34, 0.72, { fine: true }) +
      rect(330, 16, 52, 36, '#f0fdf4', GREEN, 1.6, 8) + sprout(356, 48, 0.56);
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  /* figP6 (table): 4 supposed bins A-D, moisture and temperature, ALL rows neutral white */
  var figP6 = (function () {
    var rows = [
      ['A', '90%', '26 °C'],
      ['B', '70%', '38 °C'],
      ['C', '75%', '27 °C'],
      ['D', '40%', '24 °C']
    ];
    var s = lab(46, 28, 'Thùng', 'Bin', INK) +
      lab(176, 28, 'Độ ẩm', 'Moisture', BLUE) +
      lab(320, 28, 'Nhiệt độ', 'Temp.', RED) +
      path('M6,62 H394', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(6, y0, 388, 58, '#ffffff', '#cbd5e1', 1.4, 6) +
        same(46, y0 + 36, r[0], INK) +
        same(176, y0 + 36, r[1], INK) +
        same(320, y0 + 36, r[2], INK);
    });
    return card(s + lab(200, 336, 'thùng nào hợp cho trùn?', 'which bin suits worms?', BLUE), 376);
  })();

  /* figA1: soggy foul worm bin with worms on lid -> ? */
  var figA1 = card(
    rect(16, 22, 214, 144, '#f8fafc', LINE, 2, 10) +
    wormBin(60, 62, 126, 90, { soilFrac: 0.56, waterFrac: 0.44 }) +
    worm(94, 54, 0.72) + worm(150, 54, 0.72, { flip: true }) +
    stinkLines(123, 46, AMBER) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'thùng ướt thối: làm gì?', 'soggy foul bin: do what?', BLUE),
    244
  );

  /* figA2: 4 neutral food bags (melon/leaf, fish, oily rice, limes) -> ? */
  var figA2 = card(
    rect(16, 22, 214, 144, '#f8fafc', LINE, 2, 10) +
    rect(30, 34, 86, 54, '#ffffff', SLATE, 1.5, 6) + peelScrap(73, 62, 0.9) +
    rect(128, 34, 86, 54, '#ffffff', SLATE, 1.5, 6) +
    '<ellipse cx="168" cy="61" rx="16" ry="8" fill="#94a3b8" stroke="' + LINE + '" stroke-width="1.4"/>' +
    '<polygon points="182,61 193,54 193,68" fill="#94a3b8" stroke="' + LINE + '" stroke-width="1.3"/>' +
    rect(30, 100, 86, 54, '#ffffff', SLATE, 1.5, 6) +
    '<ellipse cx="73" cy="130" rx="18" ry="9" fill="' + YELLOW + '" stroke="' + AMBER + '" stroke-width="1.5"/>' +
    rect(128, 100, 86, 54, '#ffffff', SLATE, 1.5, 6) +
    dot(158, 127, 9, '#bef264', GREEN) + dot(180, 127, 9, '#bef264', GREEN) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'túi nào bỏ thùng trùn?', 'which bag for the bin?', BLUE),
    244
  );

  /* figA3 (open): strictly neutral — worm bin with worm and microbe dots + ? box, NO answers drawn */
  var figA3 = card(
    rect(24, 30, 204, 126, '#f8fafc', LINE, 2, 10) +
    wormBin(46, 56, 108, 86, { soilFrac: 0.56 }) +
    worm(98, 118, 0.82) +
    microbeCluster(188, 96, 1.05) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 194, 'chỉ cần trùn thôi sao?', 'only worms needed?', BLUE),
    234
  );

  var altWormHome = q('Mặt cắt lớp đất mặt phủ lá mục ẩm có ba con trùn quế đang sống bên trong.',
    'Cross-section of damp topsoil and rotting leaves with three compost worms living inside.');
  var altSkinBreathe = q('Đoạn thân trùn quế có lớp nước mỏng màu xanh trên da, kèm ba mũi tên khí O₂ thấm vào qua da.',
    'A zoomed worm segment coated in a thin blue water film, with three O₂ arrows passing through the skin.');
  var altDarkWarm = q('Bên trái là thùng trùn tối, có lỗ thoáng và nhiệt kế mức xanh. Bên phải là thùng phơi nắng gắt, nhiệt kế lên đỏ kèm dấu gạch chéo.',
    'Left: a shaded dark vented bin with a green thermometer. Right: a bin in harsh sun with a red high thermometer and a cross.');
  var altMinerals = q('Phân trùn sẫm màu có vi sinh vật phân giải thành các hạt chất khoáng đi tới rễ chậu cây xanh tốt.',
    'Dark worm castings broken down by microbes into mineral dots feeding the roots of a healthy green plant.');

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
    id: 'b8-compost-worm',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng phần hệ sinh thái và nhân tố sinh thái. Vỏ rau quả bỏ đi mỗi ngày ở bếp làm sao lại hoá thành phân tơi giúp chậu cây xanh tốt hơn?',
      'An extension of ecosystems and ecological factors. How do daily kitchen vegetable scraps turn into crumbly compost that helps potted plants grow greener?'),
    terms: [
      q('nhân tố vô sinh', 'abiotic factor'),
      q('nhân tố hữu sinh', 'biotic factor'),
      q('giới hạn sinh thái', 'ecological tolerance range'),
      q('sinh vật phân giải', 'decomposer'),
      q('chất hữu cơ', 'organic matter'),
      q('chất khoáng', 'mineral nutrients')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Đài Truyền hình Điện Biên', verified: '2026-12-29', title: q('Tận dụng rác nhà bếp làm phân trùn quế', 'Turning kitchen scraps into worm compost (Vietnamese)'), url: 'https://www.youtube.com/watch?v=ORHbir5BW4A' },
      { kind: 'video', lang: 'en', source: 'Kognito Key', verified: '2026-12-29', title: q('Ủ phân bằng trùn (tiếng Anh)', 'The art and science of vermicomposting'), url: 'https://www.youtube.com/watch?v=U_bdUq-OtgI' }
    ],
    steps: {
      hook: {
        scenario: q('Mỗi ngày nhà An bỏ vỏ chuối, cọng rau già và bã trà vào một thùng tối nuôi trùn quế. Vài tuần sau, vỏ rau quả biến mất, thay bằng lớp phân tơi màu sẫm dùng bón cho chậu cây ngoài ban công.',
          'Each day An’s family places banana peels, tough vegetable stems and tea leaves into a dark compost worm bin. Weeks later, the scraps are gone, replaced by dark, crumbly castings for balcony plants.'),
        prompt: q('Theo con, điều gì đã biến đống vỏ rau quả bỏ đi ấy thành phân nuôi cây?',
          'What do you think turned those thrown-away vegetable scraps into plant food?'),
        figure: { svg: figHook, alt: q('Bên trái là vỏ rau củ rơi vào thùng nuôi trùn quế mở nắp. Mũi tên chỉ sang khung dấu hỏi rác hoá thành phân ra sao.',
          'Left: vegetable scraps dropping into an open compost worm bin. An arrow points to a question mark box asking how scraps turn into plant food.') },
        options: [
          { text: q('Trùn ăn đất cát trong thùng rồi biến đất thành phân trồng cây', 'Worms eat plain dirt in the bin and turn dirt into plant food') },
          { text: q('Trùn cùng vi sinh vật phối hợp xử lí vỏ rau thành phân', 'Worms and tiny microbes team up to turn scraps into compost') },
          { text: q('Vỏ rau tự tan hết khi gặp nước, trùn chỉ trú nhờ trong thùng', 'Peels dissolve in water alone while worms just shelter inside') }
        ],
        answer: 1,
        reveal: q('Trùn quế không ăn đất để lớn, và rác cũng không tự hoá thành phân. Trong thùng tối ẩm, trùn và các vi sinh vật nhỏ bé cùng làm việc để biến vỏ rau quả thành lớp phân tơi cho cây. Nhưng mỗi bên làm phần nào, và thùng trùn cần điều kiện gì để khoẻ?',
          'Compost worms do not eat dirt to grow, and scraps do not turn into compost alone. Inside the dark damp bin, worms and tiny microbes work together to turn peels into crumbly plant food. Yet what does each partner do, and what conditions keep worms healthy?')
      },
      explore: {
        intro: q('Các mô hình thử ghi giả sử và dấu hiệu quan sát dưới đây giúp con khám phá thùng trùn quế. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The test models marked supposed and the clues below let you explore a compost worm bin. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'b8-compost-worm/lab',
        tasks: [
          { id: 'b8tq-t1', auto: true, text: q('Mở Trùn ăn rác nhanh hơn hay chậm hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Do worms clear scraps faster or slower? Get 4 cases right on the first guess.') },
          { id: 'b8tq-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8tq-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao sơn thùng màu xanh ở chỗ râm hay đổi nhãn dán ngoài thùng không làm trùn ăn rác nhanh hơn hay chậm hơn?', 'Answer for yourself, then tick: why does painting a shaded bin blue or swapping its outside label not change how fast worms clear scraps?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Trùn quế sống ở đâu và thở thế nào?', 'Where do compost worms live and how do they breathe?'),
            items: [
              { svg: figWormHome, alt: altWormHome,
                text: q('Trùn quế là loài giun đất sống ở lớp mặt trong đống lá mục ẩm, không phải côn trùng.', 'Compost worms are earthworms living in damp surface leaf litter, not insects.') },
              { svg: figSkinBreathe, alt: altSkinBreathe,
                text: q('Trùn thở qua da, khí oxygen phải tan vào lớp nước mỏng trên da nên da khô là ngạt.', 'Worms breathe through their skin; oxygen must dissolve in a thin water film, so dry skin suffocates them.') },
              { svg: figDampJustRight, alt: q('Ba khung so sánh: bên trái đất khô có dấu gạch chéo, ở giữa đất ẩm vừa có dấu tích xanh, bên phải nước ngập có dấu gạch chéo.', 'Three frames: dry soil with a cross on left, gently damp soil with a check in middle, flooded soil with a cross on right.'),
                text: q('Độ ẩm vừa là bóp một nắm thấy rịn nước ở kẽ tay, không khô bụi cũng không chảy thành dòng.', 'Just-right moisture feels damp when squeezed between fingers, neither dusty dry nor dripping a stream.') },
              { svg: figDarkWarm, alt: altDarkWarm,
                text: q('Trùn sợ ánh sáng và có giới hạn sinh thái hợp khoảng 20–30 °C; nóng hơn kéo dài thì trùn chết.', 'Worms avoid light and suit roughly 20–30 °C; lasting heat above that kills them.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Ở nước ta, nhiều nhà nuôi trùn quế trong thùng tối có lỗ thoáng và chỗ thoát nước để xử lí rác bếp và phân gia súc.', 'In Vietnam, many families keep compost worms in dark vented, drained bins to process kitchen scraps and livestock manure.') },
          { type: 'callout', kind: 'myth', text: q('Trùn thở bằng miệng giống nhiều con vật? Không. Trùn không có phổi hay mang; khí oxygen đi thẳng qua lớp da luôn ẩm.', 'Do worms breathe through their mouth? No. Worms have no lungs or gills; oxygen passes straight through damp skin.') },
          {
            type: 'check',
            question: mc('b8tq-c1', 'explain',
              q('Giả sử hai hộp trùn giống nhau, cùng lượng rác: hộp A đất ẩm vừa, hộp B đổ nước ngập. Hôm sau trùn ở hộp B bò lên thành hộp. Vì sao?',
                'Suppose two identical worm boxes have the same scraps: box A has damp soil, box B is flooded with water. Next day box B worms climb the walls. Why?'),
              [
                [q('Trùn leo lên thành để tìm ánh sáng sưởi ấm', 'Worms climb up to look for warm sunlight'),
                  q('Trùn thích ánh sáng hay sợ ánh sáng? Hai hộp chỉ khác nhau ở điểm nào?', 'Do worms like bright light or avoid it? What is the only difference between the two boxes?')],
                [q('Trùn bò lên thành hộp để tránh mùi rau củ đang lên men', 'Worms crawl onto the walls to escape fresh vegetable peel smells'),
                  q('Cả hộp A và hộp B đều có cùng lượng rác giống hệt nhau. Chỉ có thứ gì khác giữa hai hộp?', 'Both box A and box B hold the exact same scraps. What is the only thing different between them?')],
                [q('Nước lấp kín các khe khí khiến trong đất thiếu oxygen', 'Water fills the air gaps, leaving soil short of oxygen'),
                  q('Đất ngập nước đẩy hết không khí ra ngoài nên trùn không có đủ oxygen để thở qua da.', 'Flooded soil pushes air out, leaving worms too little oxygen to breathe through their skin.'), true]
              ],
              q('Hộp A ẩm vừa nên vẫn còn nhiều khe không khí cho oxygen tan vào da trùn. Hộp B ngập nước đã đẩy hết không khí ra ngoài, làm trùn bị ngạt và phải bò lên thành hộp.',
                'Box A is gently damp and keeps air spaces so oxygen can reach the worms’ skin. Flooding box B pushes air out, so worms suffocate and climb up the walls.'),
              { svg: figC1, alt: q('Bên trái là hộp A đất ẩm vừa có trùn ở trong đất. Bên phải là hộp B ngập nước xanh, trùn bò lên thành hộp. Ở giữa là dấu hỏi.', 'Left: box A with damp soil and worms inside. Right: box B flooded with water and worms climbing walls. A question mark sits between.') })
          },
          {
            type: 'chain',
            title: q('Ai biến rác thành phân, và cho trùn ăn gì?', 'Who turns scraps into compost, and what goes in?'),
            items: [
              { svg: figMicrobeSoft, alt: q('Vỏ rau tươi gặp vi khuẩn và nấm bám quanh rồi chuyển thành mảnh rác mềm mục.', 'Fresh vegetable peels meet bacteria and fungi and soften into decaying bits.'),
                text: q('Rác hữu cơ không tự thành phân; vi khuẩn và nấm phân giải làm vỏ rau mềm, mục ra trước.', 'Organic scraps do not break down alone; decomposer bacteria and fungi soften vegetable peels first.') },
              { svg: figWormEat, alt: q('Bên trái là trùn quế ăn phần rác mềm cùng vi sinh vật. Mũi tên chỉ sang bên phải là đống phân tơi màu sẫm.', 'Left: a compost worm eating softened scraps with microbes. An arrow points right to dark crumbly castings.'),
                text: q('Trùn ăn phần đang mục cùng vi sinh vật trên đó, nghiền nhỏ trong ruột, xới thoáng và thải phân tơi.', 'Worms eat softening scraps and microbes, grind them in their gut, aerate bedding, and leave crumbly castings.') },
              { svg: figMinerals, alt: altMinerals,
                text: q('Vi sinh vật tiếp tục phân giải phân trùn thành chất khoáng cho cây hút; trùn không làm một mình.', 'Microbes keep breaking castings down into minerals for plants; worms never do this work alone.') },
              { svg: figFeedList, alt: q('Bên trái có dấu tích xanh: vỏ rau, lá cây, bã trà. Bên phải có dấu gạch chéo đỏ: cá, giọt dầu và lát chanh.', 'Left with green check: peels, leaf, tea grounds. Right with red cross: fish, oil drop, and citrus slice.'),
                text: q('Nên bỏ vỏ rau, vỏ chuối, bã trà, lá; tránh thịt, cá, đồ mặn, dầu mỡ và nhiều vỏ cam chanh.', 'Add vegetable scraps, banana peels, tea leaves, and foliage; avoid meat, fish, salt, grease, and lots of citrus.') },
              { svg: figTooMuch, alt: q('Thùng trùn đầy ắp rác tươi kèm nhiệt kế lên cao đỏ và làn hơi nóng bốc lên.', 'A worm bin heaped with thick fresh scraps, a high red thermometer, and rising heat waves.'),
                text: q('Bỏ quá nhiều rác một lúc thì trùn ăn không kịp, đống rác lên men nóng lên và bốc mùi thối.', 'Adding too many scraps at once outpaces the worms, causing the pile to ferment hot and smell foul.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Thí nghiệm ở Đại học Cần Thơ (2024): rau bón phân trùn cho năng suất cao hơn không bón, nhưng thấp hơn bón phân hoá học.', 'A Can Tho University trial (2024): greens given worm compost yielded more than unfertilised ones, but less than those given chemical fertiliser.') },
          { type: 'callout', kind: 'myth', text: q('Trùn quế ăn đất để lớn? Không. Trùn ăn phần rác đang mục cùng vi sinh vật bám trên đó.', 'Do compost worms eat dirt to grow? No. They eat rotting scraps along with the microbes on them.') },
          {
            type: 'check',
            question: mc('b8tq-c2', 'explain',
              q('Giả sử hai thùng cùng lượng rau và trùn: thùng A vỏ cắt nhỏ, đã mềm; thùng B cả củ cà rốt nguyên, cứng. Thùng A hết rác trước. Vì sao?',
                'Suppose two bins hold equal scraps and worms: bin A has chopped, softened peels; bin B has whole, hard carrots. Bin A clears its scraps first. Why?'),
              [
                [q('Mảnh nhỏ mềm để vi sinh vật bám dày, trùn dễ ăn hơn', 'Small soft bits let microbes coat them fast so worms eat'),
                  q('Diện tích mặt tiếp xúc lớn giúp vi khuẩn và nấm làm mục nhanh, tạo thức ăn mềm vừa miệng trùn.', 'More surface area lets bacteria and fungi soften scraps quickly into food worms can swallow.'), true],
                [q('Trùn có hàm răng nhỏ chỉ cắn nổi vỏ rau mỏng', 'Worms have tiny teeth that bite only thin peels'),
                  q('Trùn quế có hàm răng để cắn rác tươi hay phải đợi phần rác mềm mục nhờ vi sinh vật?', 'Do compost worms have teeth to bite fresh food, or must microbes soften scraps first?')],
                [q('Củ cà rốt có màu cam sáng làm trùn sợ ánh sáng bỏ đi', 'Bright orange carrots shine like sunlight and scare worms away'),
                  q('Trong thùng đậy nắp kín tối om, màu vỏ củ cà rốt có tự phát ra ánh sáng được không?', 'Inside a dark lidded bin, can an orange carrot peel give off light of its own?')],
                [q('Vỏ cắt nhỏ nặng hơn nên chìm xuống đáy thùng nhanh hơn', 'Chopped peels weigh more and sink down to the bottom faster'),
                  q('Hai thùng có cùng khối lượng rau quả. Cắt nhỏ một miếng rau có làm nó nặng thêm không?', 'Both bins hold the same weight of scraps. Does chopping a vegetable make it any heavier?')]
              ],
              q('Trùn không có răng để cắn đồ cứng mà ăn phần rác đã mềm mục cùng vi sinh vật bám trên đó. Cắt nhỏ làm tăng mặt tiếp xúc để vi khuẩn, nấm phân giải nhanh hơn nhiều so với củ nguyên cứng.',
                'Worms lack teeth for hard food and eat softening scraps coated in microbes. Chopping increases surface area so bacteria and fungi soften scraps far faster than whole hard carrots.'),
              { svg: figC2, alt: q('Bên trái là thùng A chứa mảnh vỏ rau cắt nhỏ mềm. Bên phải là thùng B chứa củ cà rốt nguyên to. Ở giữa là dấu hỏi.', 'Left: bin A with fine softened peel bits. Right: bin B with a large whole carrot. A question mark sits between.') })
          },
          { type: 'callout', kind: 'warning', text: q('Khi chạm vào đất, trùn hay phân trùn, con luôn đeo găng tay rồi rửa tay bằng xà phòng; không đưa tay lên miệng.', 'Always wear gloves when touching soil, worms, or castings, then wash hands with soap; never put hands near your mouth.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bên trái là thùng trùn tối thoáng có nhiệt kế mức hợp. Bên phải là vi sinh vật và trùn tạo phân nuôi chậu cây xanh, kèm bốn ý tóm tắt.', 'Left: dark vented worm bin with a safe thermometer. Right: microbes and worms turning scraps into plant food, with four summary points.') },
        keyPoints: [
          { svg: figWormHome, alt: altWormHome, text: q('Trùn quế là giun đất lớp mặt, không phải côn trùng.', 'Compost worms are surface earthworms, not insects.') },
          { svg: figSkinBreathe, alt: altSkinBreathe, text: q('Trùn thở qua da ẩm nên cần thùng ẩm vừa, thoáng khí.', 'Worms breathe through damp skin, needing moist airy bedding.') },
          { svg: figDarkWarm, alt: altDarkWarm, text: q('Thùng trùn cần tối, tránh nắng và giữ khoảng 20–30 °C.', 'Worm bins stay dark, shaded, and near 20–30 °C.') },
          { svg: figMinerals, alt: altMinerals, text: q('Vi sinh vật phân giải, trùn nghiền và xới cho thoáng.', 'Microbes break down scraps while worms grind and aerate.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Bài này mở rộng bài Hệ sinh thái: vi khuẩn, nấm và trùn cùng góp phần trả chất khoáng từ rác hữu cơ về cho cây.', 'Extends Ecosystems: bacteria, fungi, and worms help return mineral nutrients from organic scraps to plants.') },
          { lesson: 'b8-ecological-factors', note: q('Nối tới bài Nhân tố sinh thái: trùn quế chỉ sống khoẻ khi các điều kiện vô sinh quanh thùng nằm trong giới hạn hợp.', 'Links to Ecological factors: compost worms thrive only when non-living conditions around the bin stay within safe limits.') }
        ]
      },
      practice: {
        questions: [
          mc('b8tq-p1', 'connect',
            q('Nối với bài Nhân tố sinh thái. Nhìn hình thùng trùn, nhóm nào dưới đây chỉ gồm các nhân tố vô sinh tác động tới đàn trùn?',
              'Link to Ecological factors. Look at the worm bin picture. Which group below lists only abiotic factors acting on the worms?'),
            [
              [q('Độ ẩm đất, ánh sáng ngoài nắp và các nấm mốc nhỏ', 'Soil moisture, light on the lid, and tiny molds'),
                q('Trong ba thứ ấy, thứ nào là sinh vật sống nên thuộc nhóm nhân tố hữu sinh?', 'Which of those three is a living organism and therefore a biotic factor?')],
              [q('Độ ẩm trong thùng, ánh sáng và nhiệt độ quanh thùng', 'Bin moisture, light, and temperature around the bin'),
                q('Cả độ ẩm, ánh sáng và nhiệt độ đều là điều kiện không sống quanh đàn trùn.', 'Moisture, light, and temperature are all non-living conditions around the worms.'), true],
              [q('Nhiệt độ thùng, vi khuẩn phân giải và khí oxygen', 'Bin temperature, decomposer bacteria, and oxygen gas'),
                q('Vi khuẩn là sinh vật sống hay thành phần không sống của môi trường?', 'Are bacteria living organisms or a non-living part of the environment?')],
              [q('Khí oxygen trong khe đất, đàn kiến và độ ẩm của rác', 'Oxygen in soil gaps, ants crawling in, and scrap moisture'),
                q('Đàn kiến có phải là yếu tố không sống giống khí oxygen và độ ẩm không?', 'Are ants a non-living factor like oxygen gas and moisture?')]
            ],
            q('Nhân tố vô sinh là các điều kiện không sống như ánh sáng, nhiệt độ, độ ẩm và khí oxygen. Kiến, nấm và vi khuẩn đều là sinh vật nên thuộc nhân tố hữu sinh.',
              'Abiotic factors are non-living conditions such as light, temperature, moisture, and oxygen. Ants, fungi, and bacteria are living things, so they are biotic factors.'),
            { svg: figP1, alt: q('Thùng trùn quế cùng hình mặt trời, giọt nước, nhiệt kế, con kiến và cụm vi sinh vật, bên phải là khung dấu hỏi nhóm nào là vô sinh.', 'A worm bin with sun, water drop, thermometer, ant, and microbes, plus a question mark box asking which are abiotic.') }),
          mc('b8tq-p2', 'find-error',
            q('Bạn Huy nói: “Trùn quế thích ẩm, vậy cứ đổ nước thật nhiều vào thùng cho đất ngập hẳn để trùn càng thích.” Huy nhầm ở đâu?',
              'Huy says: “Compost worms love moisture, so pouring lots of water to flood the bin will make them even happier.” Where is Huy wrong?'),
            [
              [q('Trùn quế vốn thích đất thật khô ráo, hễ gặp nước là bỏ đi', 'Compost worms prefer dry dirt and flee once water arrives'),
                q('Da trùn khô cong thì khí oxygen có tan vào để trùn thở được không?', 'If worm skin dries out completely, can oxygen still dissolve for breathing?')],
              [q('Đổ nhiều nước chỉ làm vỏ rau trôi đi chứ không hại gì tới trùn', 'Pouring extra water only floats peels around without harming worms'),
                q('Nước ngập kín khe đất ảnh hưởng thế nào tới lượng khí oxygen mà trùn cần?', 'How does water filling soil gaps affect the oxygen supply worms need?')],
              [q('Trùn chỉ uống nước bằng miệng mỗi ngày nên không cần đất ẩm', 'Worms only drink water by mouth each day, so soil needs no dampness'),
                q('Trùn cần lớp nước mỏng trên da để làm gì, ngoài chuyện ăn uống?', 'Besides feeding, why do worms need a thin film of moisture on their skin?')],
              [q('Trùn cần ẩm vừa; ngập nước sẽ bí khí, thiếu oxygen và thối', 'Worms need gentle dampness; flooding blocks air and rots scraps'),
                q('Ẩm vừa giúp da trùn không khô mà vẫn còn khe khí thoáng; ngập nước làm thiếu oxygen và gây mùi thối.', 'Gentle dampness keeps skin moist while leaving air spaces; flooding cuts off oxygen and causes foul rot.'), true]
            ],
            q('Thùng trùn chỉ cần ẩm vừa như nắm đất bóp thấy rịn nước ở kẽ tay chứ không chảy thành dòng. Đổ nước ngập sẽ lấp hết khe khí, làm thùng thiếu oxygen, bốc mùi thối và trùn phải bò trốn.',
              'A worm bin needs gentle dampness, like a squeezed handful that gleams without dripping a stream. Flooding fills air spaces, starving worms of oxygen, making the bin stink, and driving worms out.'),
            { svg: figP2, alt: q('Bình tưới đổ nhiều nước vào thùng trùn đang ngập, bên phải là khung dấu hỏi ngập nước trùn có thích không.', 'A watering can pouring lots of water into a flooded worm bin, with a question mark box asking if worms like flooding.') }),
          mc('b8tq-p3', 'what-if',
            q('Giả sử mọi vi khuẩn và nấm trong một thùng trùn đều chết hết, trong thùng chỉ còn trùn quế và vỏ rau tươi. Đống rác sẽ ra sao?',
              'Suppose all bacteria and fungi inside a worm bin die off, leaving only compost worms and fresh vegetable peels. What happens to the pile of scraps?'),
            [
              [q('Vỏ rau lâu mềm, trùn thiếu cái ăn nên phân ra rất chậm', 'Peels stay firm, worms lack soft food, so compost slows down'),
                q('Không có vi sinh vật làm mục vỏ rau trước, trùn khó ăn và quá trình tạo phân bị nghẽn lại.', 'Without microbes softening scraps first, worms struggle to feed and composting stalls.'), true],
              [q('Trùn ăn vỏ rau tươi nhanh hơn vì không phải chia thức ăn', 'Worms eat fresh peels faster without having to share their food'),
                q('Vi khuẩn và nấm đang tranh ăn với trùn hay giúp làm mềm rác cho trùn ăn?', 'Do bacteria and fungi steal food from worms, or soften scraps so worms can eat?')],
              [q('Thùng vẫn tạo phân tơi bình thường vì trùn tự lo được hết', 'The bin still makes crumbly compost as worms handle it all alone'),
                q('Một mình con trùn có tự biến vỏ rau cứng thành phân giàu chất khoáng được không?', 'Can worms on their own turn firm fresh peels into mineral-rich compost?')],
              [q('Vỏ rau tự tan hết thành phân nhờ hơi ẩm sẵn có', 'Peels dissolve into compost from dampness alone'),
                q('Nếu chỉ cần ẩm là vỏ rau tự thành phân, liệu thùng không có vi sinh vật có biến đổi nhanh không?', 'If moisture alone turned peels into compost, would a microbe-free bin really break down fast?')]
            ],
            q('Trùn và vi sinh vật làm việc cùng nhau: vi khuẩn và nấm làm rác mềm mục, trùn ăn phần mục rồi nghiền nhỏ và xới thoáng. Mất vi sinh vật, rác tươi lâu mềm nên trùn thiếu thức ăn và phân tạo ra rất chậm.',
              'Worms and microbes work together: bacteria and fungi soften scraps, then worms eat, grind, and aerate them. Without microbes, fresh peels stay firm, leaving worms short of food and slowing compost.'),
            { svg: figP3, alt: q('Thùng trùn có vỏ rau tươi và trùn quế, bên cạnh cụm vi sinh vật bị gạch chéo đỏ và khung dấu hỏi.', 'A worm bin with fresh peels and worms beside crossed-out microbes and a question mark box.') }),
          {
            id: 'b8tq-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử mỗi ngày nhà An có 600 g vỏ rau. Mỗi ngày trùn ăn bằng một phần tư khối lượng của chúng. Nhà An có sẵn 900 g trùn. Cần thêm bao nhiêu gam trùn để ăn hết?',
              'Suppose An’s family has 600 g of vegetable scraps daily. Each day worms eat a quarter of their own mass. The family already has 900 g of worms. How many more grams of worms are needed?'),
            figure: { svg: figP4, alt: q('Ba ô số liệu giả sử: 600 g vỏ rau, ăn 1/4 thân và có sẵn 900 g, cùng ô dấu hỏi cần thêm mấy gam trùn.', 'Three supposed data tiles: 600 g scraps, eat 1/4 mass, and have 900 g, plus a question mark asking how many more grams of worms.') },
            answer: 1500, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 2400, feedback: q('2 400 g là tổng khối lượng trùn cần có. Nhà An đã có sẵn 900 g trùn rồi, vậy cần thêm bao nhiêu?', '2,400 g is the total mass of worms needed. An’s family already has 900 g, so how many more grams are needed?') },
              { value: 150, feedback: q('Con đã lấy 600 chia cho 4 rồi. Nếu mỗi ngày trùn chỉ ăn bằng một phần tư khối lượng cơ thể, thì trùn phải nặng hơn hay nhẹ hơn 600 g rác?', 'You divided 600 by 4. If worms eat only a quarter of their body mass each day, must the worms weigh more or less than 600 g of scraps?') },
              { value: 3300, feedback: q('Con đã cộng thêm 900 g thay vì trừ bớt phần trùn nhà An đã có sẵn rồi.', 'You added 900 g instead of subtracting the worms An’s family already has.') }
            ],
            wrongFeedback: q('Con đã tìm tổng lượng trùn cần để ăn hết 600 g rác, rồi trừ đi 900 g trùn có sẵn chưa?', 'Did you find the total worm mass needed to eat 600 g of scraps, then subtract the 900 g already there?'),
            hint: q('Ăn lượng bằng một phần tư khối lượng nghĩa là khối lượng trùn phải gấp mấy lần lượng rác, rồi làm gì với 900 g sẵn có?', 'Eating a quarter of their mass means worms must weigh how many times the scraps, and what do you do with the 900 g already on hand?'),
            explain: q('Để ăn hết 600 g vỏ rau mỗi ngày cần 600 · 4 = 2 400 g trùn. Trừ đi 900 g có sẵn, nhà An cần thêm 2 400 − 900 = 1 500 g trùn.',
              'Eating 600 g of scraps daily takes 600 · 4 = 2,400 g of worms. Subtracting the 900 g already there, An’s family needs 2,400 − 900 = 1,500 g more.')
          },
          {
            id: 'b8tq-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm bước sau theo đúng trình tự từ lúc bỏ vỏ rau vào thùng tới khi có phân bón cho chậu cây.',
              'Put these five steps in the right order, from adding vegetable peels to the bin until plants receive compost.'),
            figure: { svg: figP5, alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối bằng mũi tên, trên ô 1 có vỏ rau cắt nhỏ và trên ô 5 có chậu cây xanh.', 'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows, with chopped peels above box 1 and a potted sprout above box 5.') },
            items: [
              { text: q('Vỏ rau củ được cắt nhỏ rồi bỏ thành lớp mỏng vào thùng trùn', 'Chopped vegetable peels are placed in a thin layer inside the bin') },
              { text: q('Vi khuẩn và nấm bám vào làm các mảnh vỏ rau mềm mục ra', 'Bacteria and fungi coat the peel pieces and soften them') },
              { text: q('Trùn quế ăn phần rác đã mềm mục và nghiền nhỏ trong ruột', 'Compost worms eat the softened scraps and grind them in their gut') },
              { text: q('Trùn thải phân tơi, vi sinh vật phân giải tiếp thành chất khoáng', 'Worms leave crumbly castings that microbes break down into minerals') },
              { text: q('Người lớn thu phân trùn đã hoai để bón cho chậu rau ngoài vườn', 'Adults collect the finished worm compost to feed potted garden plants') }
            ],
            wrongFeedback: q('Với mỗi bước, con hỏi xem thứ ở bước ấy phải có từ bước nào ngay trước nó.', 'For each step, ask which earlier step produces the material it needs.'),
            hint: q('Vỏ rau phải mềm mục trước khi trùn ăn, hay trùn ăn xong rồi vi sinh vật mới bám vào?', 'Must peels soften before worms eat them, or do microbes coat them after worms finish?'),
            explain: q('Vỏ rau cắt nhỏ vào thùng để vi khuẩn và nấm làm mềm trước, rồi trùn ăn, nghiền nhỏ và thải phân tơi. Vi sinh vật tiếp tục phân giải thành chất khoáng, khi đó người lớn mới lấy bón cho chậu cây.',
              'Chopped peels go in so bacteria and fungi soften them before worms eat, grind, and excrete crumbly castings. Microbes release minerals further, and then adults harvest the compost for plants.')
          },
          mc('b8tq-p6', 'real-world',
            q('Bảng ghi độ ẩm và nhiệt độ bốn thùng trùn (giả sử). Quy tắc giả sử: thùng hợp khi độ ẩm từ 65% tới 80% và nhiệt độ từ 20 °C tới 30 °C. Thùng nào hợp?',
              'The table shows moisture and temperature of four supposed worm bins. Supposed rule: suitable if moisture is 65% to 80% and temperature is 20 °C to 30 °C. Which bin is suitable?'),
            [
              [q('Thùng A, vì ẩm nhất trong bảng mà trùn lại rất thích ẩm', 'Bin A, as it is the wettest and worms really love moisture'),
                q('Thùng A ấm 26 °C là hợp, nhưng độ ẩm 90% có nằm trong khoảng 65% tới 80% không?', 'Bin A is fine at 26 °C, yet does 90% moisture fit inside 65% to 80%?')],
              [q('Thùng B, vì độ ẩm vừa mà càng ấm thì trùn càng ăn khoẻ', 'Bin B, as moisture fits and warmer air makes worms eat more'),
                q('Độ ẩm 70% của thùng B là hợp, nhưng nhìn cột nhiệt độ xem 38 °C có vượt mức 30 °C không?', 'Bin B’s 70% moisture fits, yet check the temperature column—does 38 °C pass 30 °C?')],
              [q('Thùng C, vì cả độ ẩm lẫn nhiệt độ đều trong khoảng hợp', 'Bin C, as both its moisture and temperature stay in range'),
                q('Thùng C đạt độ ẩm 75% và nhiệt độ 27 °C, cả hai đều khớp đúng quy tắc.', 'Bin C reads 75% moisture and 27 °C, so both match the rule.'), true],
              [q('Thùng D, vì đất khô ráo nên thùng chắc chắn không bị thối', 'Bin D, as drier soil guarantees the bin will never smell'),
                q('Thùng D có nhiệt độ 24 °C là hợp, nhưng độ ẩm 40% có đủ giữ da trùn ẩm để thở không?', 'Bin D is fine at 24 °C, yet is 40% moisture enough to keep worm skin damp for breathing?')]
            ],
            q('Cần kiểm đủ cả hai điều kiện. Thùng A quá ướt (90%), thùng B quá nóng (38 °C), thùng D quá khô (40%); chỉ thùng C (75% và 27 °C) nằm gọn trong giới hạn hợp.',
              'Both conditions must hold. Bin A is too wet (90%), bin B is too hot (38 °C), and bin D is too dry (40%); only bin C (75% and 27 °C) fits within the safe range.'),
            { svg: figP6, alt: q('Bảng bốn thùng trùn giả sử: A 90% và 26 °C; B 70% và 38 °C; C 75% và 27 °C; D 40% và 24 °C.', 'Table of four supposed worm bins: A 90% and 26 °C; B 70% and 38 °C; C 75% and 27 °C; D 40% and 24 °C.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế về cứu thùng trùn bị hỏng, chọn rác bỏ vào thùng và giải thích cho bạn. Các tình huống và tên người đều là giả sử.',
          'Three real-world situations on saving a troubled bin, sorting kitchen scraps, and explaining microbes to a friend. All situations and names are made up.'),
        questions: [
          mc('b8tq-a1', 'real-world',
            q('Giả sử thùng trùn nhà Mai bốc mùi thối, nước đọng dưới đáy và nhiều con trùn bò lên bám nắp. Nhà Mai nên làm gì để cứu thùng?',
              'Suppose Mai’s worm bin smells foul, water pools at the bottom, and many worms climb onto the lid. What should Mai’s family do to save the bin?'),
            [
              [q('Đổ thêm nước sạch vào thùng cho loãng hết mùi thối đi', 'Pour in extra clean water to dilute away the bad smell'),
                q('Thùng đang bị đọng nước ở đáy và thiếu khí. Đổ thêm nước sẽ làm khe khí thoáng hơn hay càng bí?', 'Water is already pooling at the bottom and cutting off air. Will adding water open air gaps or choke them more?')],
              [q('Đậy nắp thật kín và bịt lỗ thoáng để mùi khỏi bay ra ngoài', 'Seal the lid tight and block vents so smells stay inside'),
                q('Bịt kín hết lỗ thông khí thì khí oxygen từ ngoài có lọt vào cho đàn trùn thở được không?', 'If every vent is plugged, can fresh oxygen get inside for the worms to breathe?')],
              [q('Đem cả thùng trùn ra phơi giữa sân nắng cho đất mau ráo', 'Set the whole worm bin in midday sun so soil dries fast'),
                q('Phơi thùng giữa nắng gắt làm thùng nóng lên quá 30 °C, điều gì sẽ xảy ra với đàn trùn?', 'Setting the bin in harsh sun heats it past 30 °C—what happens to the worms then?')],
              [q('Tạm ngừng bỏ rác, mở lỗ thoát nước, trộn lá khô cho tơi', 'Pause adding scraps, open drains, and mix in dry leaves'),
                q('Ngừng thêm rác, xả bớt nước đọng và trộn lá khô hay giấy vụn giúp thùng ráo bớt và thoáng khí trở lại.', 'Pausing scraps, draining pooled water, and mixing dry leaves or shredded paper makes the bin airy again.'), true]
            ],
            q('Nước đọng và mùi thối báo hiệu thùng đang quá ướt, thiếu oxygen và dư rác lên men. Tạm ngừng bỏ rác vài ngày, thoát nước đáy rồi trộn thêm lá khô hoặc giấy vụn (đeo găng, xong rửa tay) sẽ giúp thùng thoáng lại.',
              'Pooled water and bad smells show the bin is waterlogged, short of oxygen, and overloaded. Pausing scraps for a few days, draining water, and mixing dry leaves or paper (with gloves, then washing hands) restores airflow.'),
            { svg: figA1, alt: q('Thùng trùn có nước đọng ở đáy, làn mùi bốc lên và hai con trùn bò lên nắp, bên phải là khung dấu hỏi.', 'A worm bin with pooled water at the bottom, odour lines rising, and two worms on the lid, plus a question mark box.') }),
          mc('b8tq-a2', 'real-world',
            q('Giả sử nhà Bình có bốn túi thức ăn thừa: vỏ dưa và lá rau; cá kho mặn; cơm rang nhiều dầu; cả rổ vỏ chanh. Túi nào bỏ vào thùng trùn được?',
              'Suppose Binh’s home has four bags of leftovers: melon rinds and leafy greens; salty braised fish; oily fried rice; a basket of lime peels. Which bag suits the worm bin?'),
            [
              [q('Túi cá kho mặn, vì cá nhiều đạm giúp trùn lớn nhanh hơn', 'Salty braised fish, as fish protein helps worms grow faster'),
                q('Thịt cá và muối mặn gây ảnh hưởng thế nào tới da trùn và mùi trong thùng?', 'How do meat, fish, and salt affect worm skin and the smell of the bin?')],
              [q('Túi vỏ dưa và lá rau, vì là rác thực vật mềm, không mặn', 'Melon rinds and greens, as plain plant scraps soften well'),
                q('Vỏ dưa và lá rau là rác thực vật không mặn, không dầu, rất hợp để vi sinh vật và trùn xử lí.', 'Melon rinds and leafy greens are unsalted, oil-free plant scraps that microbes and worms handle well.'), true],
              [q('Túi cơm rang nhiều dầu, vì lớp dầu giúp da trùn trơn bóng', 'Oily fried rice, as cooking oil keeps worm skin slick and soft'),
                q('Dầu mỡ phủ lên mặt đất và da trùn làm khí oxygen dễ thấm vào hay bị cản lại?', 'Does grease coating soil and worm skin help oxygen pass through or block it?')],
              [q('Túi cả rổ vỏ chanh, vì mùi chanh thơm làm thùng hết mùi', 'Basket of lime peels, as citrus scent keeps the bin fresh'),
                q('Cho thật nhiều vỏ cam chanh chua vào thùng thì môi trường trong thùng có còn hợp với trùn không?', 'If lots of sour citrus peels go into the bin, do conditions still stay comfortable for worms?')]
            ],
            q('Thùng trùn hợp với vỏ rau, vỏ trái cây như vỏ dưa, bã trà và lá cây cắt nhỏ. Cần tránh thịt cá, đồ mặn, nhiều dầu mỡ và nhiều vỏ cam chanh vì dễ làm hỏng môi trường thùng và hại trùn.',
              'Worm bins suit chopped vegetable peels, fruit rinds like melon, tea leaves, and plant trimmings. Avoid meat, fish, salty or oily leftovers, and lots of citrus peels because they upset bin conditions and harm worms.'),
            { svg: figA2, alt: q('Bốn ô vẽ bốn túi thức ăn thừa: vỏ rau quả, cá, cơm dầu và chanh, bên phải là khung dấu hỏi túi nào bỏ thùng trùn.', 'Four tiles showing four leftover bags: peels, fish, oily rice, and limes, plus a question mark box asking which suits the bin.') }),
          {
            id: 'b8tq-a3', type: 'open', kind: 'explain',
            prompt: q('Một bạn nói: “Nuôi trùn quế xử lí rác thì chỉ cần trùn thôi, còn vi khuẩn trong thùng phải diệt sạch cho khỏi bẩn.” Con trả lời bạn thế nào?',
              'A friend says: “To compost scraps with worms, you only need worms—all bacteria in the bin should be wiped out so it stays clean.” How do you answer your friend?'),
            figure: { svg: figA3, alt: q('Bên trái là thùng trùn có con trùn quế cạnh cụm vi sinh vật, bên phải là khung dấu hỏi chỉ cần trùn thôi sao.', 'Left: a worm bin with a worm beside a cluster of microbes; right: a question mark box asking whether only worms are needed.') },
            points: [
              q('Không nên diệt vi khuẩn và nấm, vì trùn không tự biến rác tươi thành phân một mình.', 'Do not wipe out bacteria and fungi; worms cannot turn fresh scraps into compost alone.'),
              q('Vi sinh vật làm rác mềm mục; trùn ăn phần mục, nghiền nhỏ và xới thùng cho thoáng.', 'Microbes soften scraps; worms eat softened bits, grind them, and keep the bin airy.'),
              q('Vi sinh vật tiếp tục phân giải tạo chất khoáng cho cây; chạm thùng xong nhớ rửa tay.', 'Microbes release minerals for plants; wear gloves and wash hands with soap after touch.')
            ],
            model: q('Đừng diệt vi khuẩn cậu ơi, trùn không làm một mình được đâu. Vi khuẩn và nấm làm vỏ rau mềm mục trước, rồi trùn mới ăn, nghiền nhỏ và xới thoáng. Vi sinh vật phân giải tiếp ra chất khoáng cho cây. Muốn sạch thì đeo găng rồi rửa tay xà phòng là ổn.',
              'Don’t wipe out the bacteria—worms can’t do it alone. Bacteria and fungi soften the scraps first, then worms eat, grind, and aerate them. Microbes keep breaking waste into minerals for plants. To stay clean, just wear gloves and wash your hands with soap afterwards.'),
            explain: q('Trùn quế và vi sinh vật hỗ trợ nhau trong thùng ủ rác. Muốn giữ vệ sinh thì đeo găng tay khi chạm vào đất, trùn, phân trùn và rửa tay kĩ bằng xà phòng, chứ không diệt vi sinh vật trong thùng.',
              'Compost worms and microbes depend on each other in the bin. Stay clean by wearing gloves when touching soil, worms, or castings and washing well with soap, rather than killing the microbes.')
          }
        ],
        mission: q('Không cần nuôi trùn. Cùng người lớn lấy hai lọ trong, bỏ vào mỗi lọ một ít đất ẩm và một mẩu vỏ chuối: một lọ cắt vụn, một lọ để nguyên miếng. Đậy nắp hờ, đặt chỗ râm. Trong 10 ngày nhìn qua thành lọ hai lần, ghi lọ nào mục nhanh hơn. Không mở ra ngửi; xong nhờ người lớn đổ đi, con rửa tay bằng xà phòng.',
          'No worms needed. With an adult, take two clear jars, add a little damp soil and banana peel to each: chopped small in one jar, left whole in the other. Rest the lids loosely in a shady spot. Over 10 days look through the glass twice and note which rots faster. Do not open to sniff; afterwards have an adult dispose of them and wash your hands with soap.')
      },
      review: {
        cards: [
          { id: 'b8tq-r1', front: q('Trùn quế và vi sinh vật phối hợp biến rác rau quả thành phân nuôi cây như thế nào?', 'How do compost worms and microbes work together to turn vegetable scraps into plant food?'),
            back: q('Vi khuẩn và nấm làm rác mềm mục; trùn ăn phần mục cùng vi sinh vật, nghiền nhỏ, xới thoáng và thải phân tơi. Vi sinh vật tiếp tục phân giải ra chất khoáng cây hút được.', 'Bacteria and fungi soften scraps; worms eat softened bits with microbes, grind and aerate them, and leave crumbly castings. Microbes release minerals plants can absorb.') },
          { id: 'b8tq-r2', front: q('Trùn quế thở bằng gì, và vì sao thùng trùn không được quá khô hay ngập nước?', 'How do compost worms breathe, and why must a bin be neither bone dry nor flooded?'),
            back: q('Trùn thở qua da nhờ khí oxygen tan vào lớp nước mỏng trên da. Khô quá thì da khô không thở được; ngập nước lấp khe khí làm thiếu oxygen, trùn bò trốn và thùng bốc mùi thối.', 'Worms breathe through damp skin as oxygen dissolves in a thin water film. Too dry stops breathing; flooding fills air gaps, cuts off oxygen, makes bins smell, and drives worms out.') },
          { id: 'b8tq-r3', front: q('Thùng trùn quế cần điều kiện ánh sáng, độ ẩm và nhiệt độ như thế nào?', 'What light, moisture, and temperature conditions does a compost worm bin need?'),
            back: q('Thùng cần tối vì trùn sợ ánh sáng, có lỗ thoáng và chỗ thoát nước, ẩm vừa (bóp rịn nước ở kẽ tay chứ không chảy dòng) và ấm khoảng 20–30 °C; nóng hơn kéo dài thì trùn chết.', 'Dark because worms avoid light, vented and drained, gently damp (squeezed handful gleams without dripping), and around 20–30 °C; lasting heat above that kills worms.') },
          { id: 'b8tq-r4', front: q('Nên bỏ gì và tránh gì vào thùng trùn? Phân trùn có thay hết phân khác không?', 'What should go into or stay out of a worm bin? Can worm compost replace all other fertiliser?'),
            back: q('Nên bỏ vỏ rau, vỏ chuối, bã trà, lá cắt nhỏ, vừa lượng trùn ăn kịp; tránh thịt cá, đồ mặn, dầu mỡ, nhiều vỏ cam chanh. Phân trùn cho năng suất cao hơn không bón nhưng thấp hơn phân hoá học.', 'Add chopped vegetable and banana peels, tea leaves, and foliage in moderate amounts; avoid meat, fish, salt, grease, and lots of citrus. Worm compost beats no fertiliser but yields less than chemical fertiliser.') },
          { id: 'b8tq-r5', front: q('Khi chạm vào đất, trùn hay phân trùn, con cần nhớ quy tắc an toàn nào?', 'What safety rule must you follow when touching soil, worms, or worm castings?'),
            back: q('Luôn đeo găng tay khi chạm vào đất, trùn hay phân trùn, xong rửa tay sạch bằng xà phòng và không đưa tay lên miệng.', 'Always wear gloves when touching soil, worms, or castings, wash hands thoroughly with soap afterwards, and never put hands near your mouth.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
