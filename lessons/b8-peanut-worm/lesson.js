/* Lesson: b8-peanut-worm — Sá sùng nằm sâu trong cát: sao người ta vẫn tìm ra? /
 * The sand worm: buried deep, so how do people find it?:
 * cảnh thật: hè này nhà con ra đảo Quan Lạn, Quảng Ninh; sáng nước rút, bãi cát trống trơn,
 * một cô cầm mai đi chậm, mắt ngó sát mặt cát rồi xắn lẹ một nhát nhấc lên con sá sùng dài
 * như chiếc đũa; sá sùng thân mềm nhũn không xương, sống trong hang thẳng đứng ở bãi triều;
 * đầu thò ra thụt vô có vòng tua nhỏ, nuốt cát lẫn vụn thức ăn rồi nhả cát sạch nên mặt cát
 * có lỗ nhỏ và vệt toả ra như bông hoa; thấy rung động là rút sâu liền; số thật: chui sâu tới
 * khoảng 50 cm (Li và cộng sự 2023), cát chiếm khoảng 82% đất đáy ở Đồng Rui, Quảng Ninh
 * (Nguyễn Tài Tuệ và cộng sự 2016). Mở rộng phần Môi trường, Nhân tố sinh thái và Quần thể (KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-mt-why: b8mt-c1 b8mt-p1 b8mt-p2 b8mt-p3 b8mt-a1
 * - b8-mt-act: b8mt-c2 b8mt-p4 b8mt-p5 b8mt-p6 b8mt-a2 b8mt-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Li và cộng sự, Biology, 2023, https://pmc.ncbi.nlm.nih.gov/articles/PMC10525638/ [trích]:
 *   vùi mình trong cát tới khoảng 50 cm; ăn vụn hữu cơ và vi sinh vật ở lớp mặt rồi thải trong hang.
 * - Nguyễn Tài Tuệ và cộng sự, Tạp chí Khoa học ĐHQGHN, 2016,
 *   https://js.vnu.edu.vn/EES/article/view/3030 [trích]: ở Đồng Rui, Quảng Ninh, cát chiếm khoảng 82,47%.
 * - Luận văn về sinh sản của sá sùng tại Quảng Ninh, 2016,
 *   https://doc.edu.vn/tai-lieu/luan-van-nghien-cuu-dac-diem-sinh-hoc-sinh-san-sa-sung-sipunculus-nudus-linnaeus-1767-tai-quang-ninh-138433/ [trích]:
 *   mùa đông lạnh sá sùng chui sâu, mặt bãi mất dấu cửa hang; mưa lớn làm nước nhạt đột ngột có thể gây chết.
 * - Hội Bảo vệ thiên nhiên và môi trường Việt Nam, 2011,
 *   https://vacne.org.vn/sa-sung-nguon-loi-troi-cho-khong-phai-la-vo-tan-cid35094.html [trích]:
 *   chịu độ mặn khoảng 10 tới 28 phần nghìn; không nên bắt trong mùa sinh sản và con non.
 * - Nguyễn An Thịnh và cộng sự, 2024, https://doi.org/10.31893/multiscience.2024221 [trích]:
 *   Quảng Ninh cấm khai thác tự nhiên từ đầu tháng 6 tới cuối tháng 7 cho kì sinh sản; có thả con giống.
 * - Nghề Xứ Mình, https://www.youtube.com/watch?v=_DDHehxwo4Y [đọc trọn lời thoại, VI, xác minh 2027-01-01]:
 *   hoạt hình về hang sâu nửa mét, dấu bông hoa, bọt sủi, động là rút; không dùng phần so giá với vàng.
 * - The Naturalist Project, https://www.youtube.com/watch?v=sgLEPgTtYNk [đọc trọn lời thoại, EN, xác minh 2027-01-01]:
 *   loài họ hàng ở biển lạnh, vòi thò thụt, vòng tua quanh miệng; nói rõ là họ hàng.
 *
 * Quy ước số liệu: bãi mẫu 40 cửa hang / 100 m² và 6 ca trò 1, 10 ô chỗ đông vs 10 ô chỗ vắng (5 ngày) ở b8mt-c2,
 * độ mặn 4 vs 22 ở b8mt-p1, 10 ô 35 con và bãi 2 000 m² ở b8mt-p4, bảng 4 bãi A–D (5–25 phần nghìn; 30–85% cát) ở b8mt-p6,
 * hai bãi trái/phải ở b8mt-a1 và so sáng/trưa ở b8mt-a2 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-peanut-worm/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, poly = D.poly,
    sandFlat = D.sandFlat, wormInBurrow = D.wormInBurrow, flowerMark = D.flowerMark;

  var INK = '#0f172a', SAND = '#fde68a', SAND_S = '#d97706', SEA = '#bae6fd', SEA_S = '#0284c7',
    WORM = '#e2a39b', WORM_S = '#9f4a41', BURROW = '#78350f', FOOD = '#7c2d12',
    BORDER = '#64748b', RED = '#dc2626', GREEN = '#15803d', AMBER = '#d97706',
    BLUE = '#1d4ed8', BG = '#f8fafc', LINE = '#334155', ROCK = '#94a3b8';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m²|m|g|kg|con|ô|ngày|tháng|lần|hạt|câu|phần nghìn)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m²|m|g|kg|worms?|squares?|plots?|days?|months?|times?|beans?|cases?|ppt)(?![a-z])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BORDER, w || 4); }

  /* ---------- hook figure: flat sand with tiny flower mark + ? ---------- */
  var figHook = card(
    rect(16, 20, 178, 146, BG, BORDER, 1.8, 10) +
    sandFlat(28, 76, 154, 78, false) +
    flowerMark(105, 114, 14) +
    go(198, 94, 224, 94, BORDER, 4) +
    rect(232, 28, 152, 130, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(308, 108, '?', RED, 40) +
    lab(105, 202, 'bãi trống', 'bare sand', AMBER) +
    lab(308, 202, 'sao tìm ra?', 'how to spot?', RED),
    242
  );

  /* ---------- learning part 1: tidal flat, vertical burrow, eating, flower mark ---------- */
  var figTide = card(
    rect(16, 22, 168, 146, BG, BORDER, 1.8, 10) +
    sandFlat(28, 48, 144, 106, true) +
    path('M200,18 V172', '#cbd5e1', 2) +
    rect(216, 22, 168, 146, BG, BORDER, 1.8, 10) +
    sandFlat(228, 86, 144, 68, false) +
    lab(100, 212, 'nước lên ngập', 'high tide', SEA_S) +
    lab(300, 212, 'nước rút phơi', 'low tide', AMBER),
    252
  );

  var figEat = card(
    rect(16, 22, 368, 146, BG, BORDER, 1.8, 10) +
    sandFlat(32, 54, 336, 102, true) +
    wormInBurrow(140, 90, 62, 76, 48, true) +
    dot(114, 84, 4, FOOD) + dot(166, 84, 4, FOOD) + dot(182, 86, 4, FOOD) +
    go(118, 72, 132, 72, BORDER, 3.5) + go(162, 72, 148, 72, BORDER, 3.5) +
    path('M244,88 Q256,78 268,88 Q280,96 292,86', SAND_S, 6) +
    lab(200, 212, 'gom vụn rồi nhả cát', 'gathers food, casts sand', WORM_S),
    252
  );

  var figMark = card(
    rect(16, 22, 168, 146, BG, BORDER, 1.8, 10) +
    sandFlat(28, 44, 144, 110, false) +
    flowerMark(100, 98, 22) +
    path('M200,18 V172', '#cbd5e1', 2) +
    rect(216, 22, 168, 146, BG, BORDER, 1.8, 10) +
    sandFlat(228, 48, 144, 106, false) +
    wormInBurrow(300, 48, 100, 104, 36, false) +
    go(300, 62, 300, 96, BORDER, 4) +
    lab(100, 212, 'dấu bông hoa', 'flower mark', BURROW) +
    lab(300, 212, 'rung là rút', 'pulls down', WORM_S),
    252
  );

  /* ---------- learning part 2: real numbers (50 cm depth, 82% sand) ---------- */
  /* figRealNum: box 1 y=62 h=58 text y=86; box 2 y=132 h=58 text y=154; height 208 */
  var figRealNum = card(
    lab(200, 32, 'Số đo ngoài đời', 'Real measurements', BLUE) +
    rect(14, 62, 372, 58, '#fef3c7', SAND_S, 2, 10) +
    lab(200, 86, 'Chui sâu tới khoảng 50 cm', 'Burrows down to ~50 cm', AMBER) +
    rect(14, 132, 372, 58, '#e0f2fe', SEA_S, 2, 10) +
    lab(200, 154, 'Cát đáy ở Đồng Rui: ~82%', 'Dong Rui sand bed: ~82%', BLUE),
    208
  );

  var figDepth = card(
    rect(16, 22, 368, 146, BG, BORDER, 1.8, 10) +
    sandFlat(32, 42, 336, 114, false) +
    wormInBurrow(156, 42, 108, 104, 40, false) +
    path('M216,44 V148 M208,44 H224 M208,148 H224', LINE, 2.2) +
    same(278, 104, '~50 cm', BURROW, 24) +
    lab(200, 212, 'hang thẳng trong cát', 'vertical sand burrow', BURROW),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 18, 168, 108, BG, BORDER, 1.8, 10) +
    sandFlat(28, 36, 144, 78, false) +
    flowerMark(100, 74, 18) +
    rect(216, 18, 168, 108, BG, BORDER, 1.8, 10) +
    sandFlat(228, 32, 144, 82, false) +
    wormInBurrow(300, 32, 76, 68, 32, false) +
    path('M200,138 V264', '#cbd5e1', 2) +
    lab(100, 168, 'dấu bông hoa', 'flower mark', BURROW) +
    lab(300, 168, 'sâu ~50 cm', '~50 cm deep', WORM_S) +
    lab(100, 228, 'cát ~82%', '~82% sand', AMBER) +
    lab(300, 228, 'rung là rút', 'pulls down', BLUE),
    274
  );

  /* ---------- question figures (NEUTRAL, ONE ? at end) ---------- */
  /* figC1: cold winter bare sand flat + ? */
  var figC1 = card(
    rect(16, 22, 214, 144, BG, BORDER, 1.8, 10) +
    sandFlat(28, 86, 190, 68, false) +
    path('M54,48 H94 M74,32 V64 M60,38 L88,58 M88,38 L60,58', SEA_S, 2.5) +
    path('M138,54 H186 M148,66 H178', SEA_S, 2.4) +
    rect(246, 36, 136, 114, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'trời rét sao mất dấu?', 'why no marks in cold?', BLUE),
    248
  );

  /* figC2: crowded sand vs quiet sand squares + ? */
  var figC2 = card(
    rect(16, 22, 214, 106, BG, BORDER, 1.8, 10) +
    sandFlat(28, 36, 86, 78, false) +
    rect(44, 58, 54, 34, 'none', LINE, 2, 2, ' stroke-dasharray="4 3"') +
    sandFlat(130, 36, 86, 78, false) +
    rect(146, 58, 54, 34, 'none', LINE, 2, 2, ' stroke-dasharray="4 3"') +
    lab(71, 154, 'đông', 'busy', AMBER) +
    lab(173, 154, 'vắng', 'quiet', BLUE) +
    rect(246, 22, 136, 106, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 88, '?', RED, 38) +
    lab(200, 208, 'cách đếm nào chắc nhất?', 'which count is best?', BLUE),
    248
  );

  /* figP1 (connect): river-mouth flat 4 ppt vs island flat 22 ppt + ? */
  var figP1 = card(
    rect(16, 22, 214, 106, BG, BORDER, 1.8, 10) +
    sandFlat(28, 36, 86, 78, true) +
    same(71, 88, '4', SEA_S, 24) +
    sandFlat(130, 36, 86, 78, true) +
    same(173, 88, '22', BLUE, 24) +
    lab(71, 154, 'cửa sông', 'estuary', SEA_S) +
    lab(173, 154, 'đảo', 'island', BLUE) +
    rect(246, 22, 136, 106, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 88, '?', RED, 38) +
    lab(200, 208, 'bãi nào dễ sống tiếp?', 'where do they survive?', BLUE),
    248
  );

  /* figP2 (find-error): calendar months 6-7 vs 1-2 + ? */
  var figP2 = card(
    rect(16, 22, 214, 144, BG, BORDER, 1.8, 10) +
    rect(32, 48, 78, 76, '#ffffff', BORDER, 2, 6) +
    rect(32, 48, 78, 22, '#e2e8f0', BORDER, 1.6, 4) +
    same(71, 104, '6–7', BLUE, 24) +
    rect(134, 48, 78, 76, '#ffffff', BORDER, 2, 6) +
    rect(134, 48, 78, 22, '#e2e8f0', BORDER, 1.6, 4) +
    same(173, 104, '1–2', LINE, 24) +
    rect(246, 36, 136, 114, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'đổi tháng cấm có được?', 'can you swap months?', RED),
    248
  );

  /* figP3 (what-if): empty sand bed with no burrows left + ? */
  var figP3 = card(
    rect(16, 22, 214, 144, BG, BORDER, 1.8, 10) +
    sandFlat(28, 44, 190, 104, true) +
    dot(64, 84, 3.5, FOOD) + dot(96, 86, 3.5, FOOD) + dot(128, 84, 3.5, FOOD) + dot(160, 86, 3.5, FOOD) +
    rect(246, 36, 136, 114, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'hết sá sùng thì cát sao?', 'what happens to sand?', RED),
    248
  );

  /* figP4 (numeric): 10 plots -> 35 worms; flat 2 000 m² -> ? worms, ZERO answers/intermediates */
  var figP4 = card(
    rect(8, 18, 186, 66, '#fef3c7', SAND_S, 2, 10) +
    lab(101, 46, '10 ô: 35 con', '10 plots: 35', AMBER) +
    rect(206, 18, 186, 66, '#e0f2fe', SEA_S, 2, 10) +
    same(299, 58, '2 000 m²', BLUE, 24) +
    rect(104, 100, 192, 64, BG, BORDER, 2, 10, ' stroke-dasharray="6 4"') +
    lab(200, 128, '? con', '? worms', RED) +
    lab(200, 204, 'cả bãi cỡ bao nhiêu con?', 'about how many worms?', RED),
    242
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

  /* figP6 (table): 4 supposed flats A-D, ALL rows neutral white */
  var figP6 = (function () {
    var rows = [
      ['A', '25', '25', '30', '30%'],
      ['B', '5', '5', '85', '85%'],
      ['C', '22', '22', '80', '80%'],
      ['D', '8', '8', '40', '40%']
    ];
    var s = lab(52, 28, 'Bãi', 'Flat', INK) +
      lab(176, 28, 'Độ mặn', 'Salinity', BLUE) +
      lab(318, 28, 'Cát (%)', 'Sand (%)', AMBER) +
      path('M4,62 H396', BORDER, 2);
    rows.forEach(function (r, i) {
      var y0 = 66 + 64 * i;
      s += rect(4, y0, 392, 60, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-flat="' + r[0] + '" data-sal="' + r[1] + '" data-sand="' + r[3] + '"') +
        same(52, y0 + 38, r[0], INK) +
        same(176, y0 + 38, r[2], INK) +
        same(318, y0 + 38, r[4], INK);
    });
    return card(s + lab(200, 350, 'chọn bãi nào thả giống?', 'which flat fits seeding?', BLUE), 390);
  })();

  /* figA1: left hand-spade flat vs right pump-pipe flat + ? */
  var figA1 = card(
    rect(16, 22, 214, 144, BG, BORDER, 1.8, 10) +
    sandFlat(28, 72, 86, 74, false) +
    path('M71,36 V74', LINE, 3) + rect(63, 72, 16, 16, ROCK, LINE, 1.8, 2) +
    sandFlat(130, 72, 86, 74, false) +
    rect(154, 38, 36, 22, '#cbd5e1', LINE, 1.8, 3) +
    path('M172,60 V94', LINE, 6) +
    rect(246, 36, 136, 114, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'nghi gì và kiểm sao?', 'what to suspect and test?', BLUE),
    244
  );

  /* figA2: early morning vs midday flat + ? */
  var figA2 = card(
    rect(16, 22, 214, 144, BG, BORDER, 1.8, 10) +
    sandFlat(28, 78, 86, 64, false) +
    dot(71, 56, 12, '#fde68a', AMBER, 2) +
    sandFlat(130, 78, 86, 64, false) +
    dot(173, 40, 14, '#facc15', AMBER, 2) +
    rect(246, 36, 136, 114, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'so sáng và trưa sao đều?', 'how to compare fairly?', BLUE),
    244
  );

  /* figA3 (open): STRICTLY NEUTRAL greys + red ? only */
  var figA3 = card(
    rect(20, 28, 208, 128, '#f8fafc', '#64748b', 2, 10) +
    rect(32, 92, 184, 52, '#e2e8f0', '#64748b', 1.8, 4) +
    dot(124, 118, 6, '#475569') +
    path('M44,82 Q82,74 120,82 Q158,90 198,82', '#64748b', 2.4) +
    rect(246, 36, 136, 114, '#f8fafc', '#64748b', 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', '#dc2626', 38) +
    lab(200, 194, 'nên khuyên em nhỏ ra sao?', 'what should you tell them?', '#0f172a'),
    234
  );

  var altTide = q('Bên trái là bãi triều ngập dưới nước biển xanh nhạt khi nước lên; bên phải bãi cát vàng phơi ra khi nước rút.',
    'Left: tidal flat submerged in light-blue seawater at high tide; right: yellow sand exposed at low tide.');
  var altEat = q('Sá sùng hồng nâu nằm trong hang thẳng đứng dưới cát, đầu có vòng tua nhỏ gom các chấm nâu vụn thức ăn và nhả cát sạch.',
    'A pinkish-brown sand worm in a vertical burrow uses tiny tentacles to gather brown food bits and cast out clean sand.');
  var altMark = q('Bên trái là lỗ nhỏ có các tia toả ra như bông hoa trên cát; bên phải mũi tên xám chỉ sá sùng rút xuống sâu khi có rung động.',
    'Left: a small hole with flower-like rays on sand; right: grey arrow shows the worm pulling deep down when vibrated.');
  var altDepth = q('Sá sùng nằm trong ống hang thẳng đứng xuyên lớp cát vàng, thước đo bên cạnh ghi khoảng 50 cm.',
    'A sand worm inside a vertical burrow through yellow sand, with a depth bracket marked ~50 cm.');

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
    id: 'b8-peanut-worm',
    version: 1,
    minutes: 30,
    summary: q('Mở rộng bài Môi trường và Quần thể: sá sùng nằm sâu dưới cát, sao người ta nhìn mặt bãi vẫn tìm ra?',
      'Extension of Habitats & Populations: sand worms stay deep underground, so how do people spot them?'),
    terms: [
      q('môi trường sống', 'habitat'),
      q('nhân tố vô sinh', 'abiotic factor'),
      q('nhân tố hữu sinh', 'biotic factor'),
      q('giới hạn sinh thái', 'ecological tolerance range'),
      q('độ mặn', 'salinity'),
      q('quần thể', 'population'),
      q('mật độ', 'density')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Nghề Xứ Mình', verified: '2027-01-01', title: q('Bé Mồi và bông hoa trên cát (hoạt hình)', 'The sand worm and the flower on the sand (cartoon, in Vietnamese)'), url: 'https://www.youtube.com/watch?v=_DDHehxwo4Y' },
      { kind: 'video', lang: 'en', source: 'The Naturalist Project', verified: '2027-01-01', title: q('Một loài họ hàng ở biển lạnh (tiếng Anh)', 'The strange peanut worm, a cold-sea relative'), url: 'https://www.youtube.com/watch?v=sgLEPgTtYNk' }
    ],
    steps: {
      hook: {
        scenario: q('Hè này nhà con ra đảo Quan Lạn, Quảng Ninh. Sáng nước rút, bãi cát trống trơn, chẳng thấy con gì. Vậy mà một cô cầm mai đi chậm, mắt ngó sát mặt cát rồi xắn lẹ một nhát nhấc lên con sá sùng dài như chiếc đũa.',
          'This summer your family visits Quan Lan Island, Quang Ninh. At low tide the sandflat looks bare. Yet a digger walks slowly watching the sand, thrusts her spade once, and lifts a chopstick-long sand worm.'),
        prompt: q('Nó nằm sâu dưới cát, sao cô biết ngay chỗ mà đào?',
          'It hides deep under the sand—how did she know right where to dig?'),
        figure: { svg: figHook, alt: q('Bãi cát vàng phẳng có một lỗ nhỏ với các tia toả ra như bông hoa, mũi tên chỉ sang ô dấu hỏi.', 'A flat yellow sandbed with a tiny hole and radiating flower-like rays, arrow pointing to a question mark.') },
        options: [
          { text: q('Vì cô nhớ kĩ mấy chỗ hôm trước đã đào trúng nên hôm nay cứ quay lại đúng chỗ đó', 'Because she remembers where she dug worms before and simply returns to the same spots') },
          { text: q('Vì nó lên xuống, ăn và nhả cát ngay cửa hang tạo lỗ nhỏ và vệt hình bông hoa', 'Because feeding and casting sand leaves a tiny hole with flower rays') },
          { text: q('Vì trên bãi triều cứ đào đại chỗ nào cũng gặp sá sùng nằm kín sát mặt cát', 'Because digging anywhere on the tidal flat hits sand worms right at the top') }
        ],
        answer: 1,
        reveal: q('Sá sùng sống trong hang thẳng đứng dưới bãi cát. Vì nó lên xuống, ăn vụn thức ăn và nhả cát ngay cửa hang nên để lại lỗ nhỏ và vệt toả ra như bông hoa. Thấy rung là nó rút xuống liền nên người đào phải xắn thật mau.',
          'Sand worms live in vertical burrows under the sand. Rising to feed and cast out sand leaves a tiny hole with flower-like rays. They pull down at any vibration, so diggers must strike fast.')
      },
      explore: {
        intro: q('Bãi mẫu 40 cửa hang trên mỗi 100 m² và 6 ca trò 1 đều là giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả; mỗi câu chỉ tính lần đoán đầu.',
          'The 40-opening per 100 m² model and all 6 cases in game 1 are supposed models. Pick a case, guess first, then see the result; only your first guess counts.'),
        widget: 'b8-peanut-worm/lab',
        tasks: [
          { id: 'b8mt-t1', auto: true, text: q('Mở Bãi nhiều cửa hang hơn hay ít hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More burrow openings or fewer? Get 4 cases right on the first guess.') },
          { id: 'b8mt-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8mt-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm cửa hang nhiều hơn, ít hơn hay vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes lead to more, fewer, or the same openings?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Sá sùng sống ra sao dưới lớp cát bãi triều?', 'How does a sand worm live under the tidal sandflat?'),
            items: [
              { svg: figTide, alt: altTide,
                text: q('**Môi trường sống** của sá sùng là bãi triều ven biển: nước lên thì ngập, nước rút thì phơi ra.', 'Its **habitat** is the coastal tidal flat: flooded at high tide and exposed at low tide.') },
              { svg: figEat, alt: altEat,
                text: q('Thân nó mềm nhũn không xương; đầu thò ra thụt vô có vòng tua gom cát lẫn vụn thức ăn.', 'Its soft body has no bones; its tip extends a ring of tentacles to gather sand and food bits.') },
              { svg: figMark, alt: altMark,
                text: q('Nó giữ phần ăn được rồi nhả cát ngay cửa hang, tạo lỗ nhỏ có vệt toả ra như bông hoa.', 'It keeps food and casts sand at the opening, forming a tiny hole with flower-like rays.') },
              { svg: figDepth, alt: altDepth,
                text: q('Thấy rung động là nó rút thẳng xuống hang liền, nên người đào phải nhận đúng dấu rồi xắn mau.', 'At any vibration it shoots straight down its burrow, so diggers spot the mark and dig fast.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Sá sùng là giun đất đi lạc ra biển? Không: nó là họ hàng xa sống ở biển, mình không chia đốt như giun đất.', 'Is it an earthworm lost at sea? No: it is a distant marine relative whose body has no segments.') },
          { type: 'callout', kind: 'myth', text: q('Bãi cát trống trơn là không có gì sống? Không: nhiều con nằm dưới cát chờ nước lên mới kiếm ăn.', 'Is a bare sandflat lifeless? No: many animals hide under the sand waiting for the tide to rise.') },
          {
            type: 'check',
            question: mc('b8mt-c1', 'explain',
              q('Giả sử một sáng mùa đông trời rét đậm, nước rút, bãi mọi hôm đầy dấu nay không còn dấu nào, các cô về tay không. Vì sao?',
                'Suppose on a bitterly cold winter morning at low tide, a flat usually full of marks shows none, and diggers leave empty-handed. Why?'),
              [
                [q('Vì nước biển mùa đông cuốn trôi sạch hết lớp cát mịn nên cả đàn bơi đi biển xa', 'Because winter tides wash away all fine sand so the whole group swims far out to sea'),
                  q('Nước triều ngày nào cũng lên xuống mà mọi hôm vẫn có dấu. Hôm nay khác mọi hôm ở điểm nào?', 'Tides rise and fall every day, yet other days had marks. What is different today?')],
                [q('Vì sáng mùa đông ít nắng nên mắt người đi bãi không nhìn rõ được dấu bông hoa', 'Because dim winter morning light makes the flower marks too hard for diggers to spot'),
                  q('Các cô quen nhìn sát mặt cát vẫn thấy dấu nếu có lỗ và vệt cát. Sao hôm nay cả bãi không còn dấu nào?', 'Experienced diggers check right up close. Why are there no fresh marks anywhere on the flat today?')],
                [q('Vì mặt bãi lạnh nên sá sùng chui sâu tránh rét và không trồi lên cửa hang nữa', 'Because the cold sand surface pushes worms deeper underground instead of rising to feed'),
                  q('Mặt cát lạnh là nhân tố vô sinh khiến sá sùng chui sâu hơn để tránh rét, không lên cửa hang nên mất dấu.', 'Cold sand is an abiotic factor pushing worms deeper down, so they stop coming up to leave marks.'), true]
              ],
              q('Nhiệt độ là nhân tố vô sinh. Khi trời rét đậm làm mặt cát lạnh, sá sùng chui xuống lớp cát sâu ấm hơn và không trồi lên cửa hang nên mặt bãi không còn dấu mới.',
                'Temperature is an abiotic factor. In bitter cold, the surface sand chills, so sand worms stay deeper down instead of rising to the opening, leaving no fresh marks.'),
              { svg: figC1, alt: q('Bãi cát vàng phẳng trống trơn dưới biểu tượng bông tuyết và gió lạnh màu xanh, cạnh ô dấu hỏi.', 'A bare yellow sandflat under blue snowflake and cold-wind lines, beside a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Những con số thật đo được ở bãi sá sùng', 'Real measurements from sand-worm flats'),
            items: [
              { svg: figRealNum, alt: q('Hai thẻ số đo thật: nghiên cứu năm 2023 cho thấy sá sùng chui sâu tới khoảng 50 cm; nghiên cứu năm 2016 ở Đồng Rui, Quảng Ninh ghi cát chiếm khoảng 82%.', 'Two real measurement tiles: a 2023 study records burrows down to ~50 cm; a 2016 Dong Rui study records ~82% sand.'),
                text: q('Nghiên cứu năm 2023 ghi sá sùng chui sâu tới khoảng 50 cm; ở Đồng Rui, cát chiếm khoảng 82% đất đáy.', 'A 2023 study notes burrows down to ~50 cm; in Dong Rui, sand makes up ~82% of the bed.') },
              { svg: figTide, alt: altTide,
                text: q('**Độ mặn** (20 phần nghìn là 20 g muối trong 1 kg nước) và cát là **nhân tố vô sinh**.', '**Salinity** (20 ppt means 20 g salt per 1 kg water) and sand share are **abiotic factors**.') },
              { svg: figDepth, alt: altDepth,
                text: q('Các con cùng loài trên một bãi tạo thành **quần thể**; đếm số con trên mỗi mét vuông cho biết **mật độ**.', 'Worms of one species on a flat form a **population**; counting them per square metre gives **density**.') }
            ]
          },
          {
            type: 'check',
            question: mc('b8mt-c2', 'real-world',
              q('Giả sử nhóm con muốn biết chỗ nhiều người đi lại có ít cửa hang hơn chỗ vắng không. Cách thử nào chắc nhất?',
                'Suppose your group wants to test if busy walking areas have fewer burrow openings than quiet areas. Which test is most reliable?'),
              [
                [q('Đếm 10 ô 1 m² chỗ đông và 10 ô chỗ vắng trên cùng bãi, độ cao, con nước, lặp lại 5 ngày', 'Count 10 1 m² plots in busy and 10 in quiet zones, same flat, tide and height, for 5 days'),
                  q('Giữ cố định bãi, độ cao mặt cát và con nước, đếm 10 ô mỗi bên và lặp 5 ngày tách riêng tác động của việc đi lại.', 'Holding flat, sand height and tide constant across 10 plots each side over 5 days isolates foot traffic cleanly.'), true],
                [q('Đứng nhìn một ô 1 m² ở chỗ đông người đi lại, thấy có rất ít lỗ cát là ghi kết luận luôn', 'Look at a single 1 m² plot in the busy area, see very few sand holes, and write the conclusion'),
                  q('Chỉ nhìn một ô chỗ đông mà không đối chiếu với chỗ vắng qua nhiều ô và nhiều ngày thì đã chắc chưa?', 'Can one plot in the busy area prove a difference without comparing many plots in the quiet area over several days?')],
                [q('Đếm 10 ô ở chỗ đông người vào buổi trưa nắng gắt, còn 10 ô chỗ vắng thì đếm lúc sáng sớm', 'Count 10 plots in the busy area at hot midday, and count 10 plots in the quiet area early at dawn'),
                  q('Đổi cả giờ đếm lẫn mức nắng nóng thì ít hang là do người đi lại hay do nắng trưa?', 'Time of day and sun heat also changed. How could you tell which one caused fewer openings?')],
                [q('Đi hỏi mấy cô bán hàng ngồi gần bãi biển xem chỗ đông khách thường có ít cửa hang hơn không', 'Ask the shopkeepers sitting near the beach whether busy spots usually have fewer burrow openings'),
                  q('Ý kiến ước chừng của người ngồi gần bãi có thay cho việc tự đếm công bằng trong các ô đo không?', 'Do bystanders’ impressions replace fair plot counts on the actual sandflat?')]
              ],
              q('Cách chắc nhất là chọn 10 ô 1 m² ở chỗ đông và 10 ô ở chỗ vắng trên cùng bãi, cùng độ cao mặt cát và cùng con nước, rồi đếm cửa hang lặp lại 5 ngày.',
                'The most reliable test counts openings in 10 1 m² plots in busy areas and 10 in quiet areas on the same flat at the same height and tide, repeated across 5 days.'),
              { svg: figC2, alt: q('Hai mảnh bãi cát có khung ô vuông nét đứt: bên trái ghi đông, bên phải ghi vắng; cạnh ô dấu hỏi.', 'Two sand patches with dashed counting squares labelled busy on left and quiet on right, beside a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không ra bãi triều một mình vì nước lên rất mau; không thò tay vô lỗ trên cát; đi dép vì có vỏ sò bén.', 'Never visit a tidal flat alone as tides rise fast; never poke fingers into holes; wear sandals against sharp shells.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Khung tóm tắt: dấu bông hoa trên cát, hang sâu khoảng 50 cm, cát chiếm khoảng 82% và sá sùng rút sâu khi có rung động.', 'Summary map: flower mark on sand, ~50 cm vertical burrow, ~82% sand bed, and pulling down when vibrated.') },
        keyPoints: [
          { svg: figTide, alt: altTide, text: q('Sá sùng sống ở bãi triều ven biển, chui hang thẳng đứng.', 'Sand worms live in vertical burrows on coastal tidal flats.') },
          { svg: figEat, alt: altEat, text: q('Nó ăn vụn thức ăn lẫn cát rồi nhả cát sạch ra.', 'It swallows sand with food bits and casts clean sand out.') },
          { svg: figMark, alt: altMark, text: q('Cửa hang có lỗ nhỏ, vệt bông hoa; thấy rung là rút.', 'Openings show flower rays; the worm pulls down at vibrations.') },
          { svg: figRealNum, alt: altDepth, text: q('Sâu tới ~50 cm; ở Đồng Rui cát chiếm ~82% đất đáy.', 'Burrows reach ~50 cm; Dong Rui flats are ~82% sand.') },
          { svg: figDepth, alt: altTide, text: q('Không ra bãi một mình, không móc lỗ, luôn mang dép.', 'Never go alone, never poke holes, always wear sandals.') }
        ],
        links: [
          { lesson: 'b8-ecological-factors', note: q('Nối với bài Nhân tố sinh thái: nhiệt độ, độ mặn và loại cát là các nhân tố vô sinh.', 'Links to Ecological factors: temperature, salinity and sand type are abiotic factors.') },
          { lesson: 'b8-populations-communities', note: q('Nối với bài Quần thể: đếm số con trong nhiều ô giúp ước lượng mật độ cả bãi.', 'Links to Populations: counting worms across plots estimates the flat’s density.') }
        ]
      },
      practice: {
        questions: [
          mc('b8mt-p1', 'connect',
            q('Nối bài Nhân tố sinh thái. Giả sử sá sùng chịu độ mặn 10 tới 28 phần nghìn; sau mưa lớn, bãi cửa sông còn 4, bãi ngoài đảo còn 22. Bãi nào dễ sống tiếp, vì sao?',
              'Link to Ecological factors. Suppose sand worms tolerate 10 to 28 ppt salinity; after heavy rain, an estuary flat drops to 4 and an island flat to 22. Where do they survive better, and why?'),
            [
              [q('Bãi gần cửa sông, vì 4 phần nghìn ít muối hơn nên nước ngọt giúp sá sùng lớn nhanh hơn', 'The estuary flat, because 4 ppt has less salt so fresher water helps sand worms grow faster'),
                q('Sá sùng là loài sống ở biển với giới hạn 10 tới 28 phần nghìn. Số 4 nằm trong hay ngoài khoảng này?', 'Sand worms are marine animals with a 10 to 28 ppt range. Is 4 inside or outside that range?')],
              [q('Bãi ngoài đảo, vì độ mặn 22 phần nghìn nằm trong giới hạn sinh thái, còn 4 thì đã ở ngoài', 'The island flat, because 22 ppt stays inside its tolerance range while 4 ppt lies outside'),
                q('22 phần nghìn nằm trọn trong khoảng 10–28 phần nghìn, còn 4 phần nghìn thấp hơn giới hạn dưới nên sá sùng khó trụ nổi.', '22 ppt lies well inside the 10–28 ppt range, whereas 4 ppt falls below the lower limit.'), true],
              [q('Cả hai bãi đều sống bình thường như nhau, vì sá sùng nằm dưới cát nên không chạm nước biển', 'Both flats do equally well, because sand worms stay under the sand away from seawater'),
                q('Nước biển khi triều lên có thấm xuống lớp cát và tràn vào cửa hang sá sùng không?', 'Does seawater soak into the tidal sand and fill the burrows at high tide?')],
              [q('Không bãi nào sống được, vì mưa lớn làm độ mặn giảm xuống là mọi sinh vật biển đều chết hết', 'Neither flat survives, because any drop in salinity after heavy rain kills all sea life'),
                q('Con so số 22 phần nghìn của bãi ngoài đảo với khoảng giới hạn 10 tới 28 phần nghìn xem sao?', 'Compare 22 ppt on the island flat with the 10 to 28 ppt tolerance range.')]
            ],
            q('Giới hạn sinh thái về độ mặn của sá sùng là 10–28 phần nghìn. Bãi ngoài đảo có độ mặn 22 nằm trong giới hạn nên dễ sống tiếp, còn bãi cửa sông tụt xuống 4 đã ra ngoài giới hạn.',
              'Their salinity tolerance range is 10–28 ppt. At 22 ppt the island flat stays inside the range, while the estuary flat at 4 ppt falls below the lower limit.'),
            { svg: figP1, alt: q('Hai bãi cát ngập nước: bãi cửa sông ghi 4, bãi ngoài đảo ghi 22; bên phải là ô dấu hỏi.', 'Two tidal flats under seawater: estuary labelled 4, island labelled 22, beside a question mark box.') }),
          mc('b8mt-p2', 'find-error',
            q('Bạn Long nói: “Tỉnh cấm đào tháng 6 và tháng 7 chỉ để người đào nghỉ mát; đổi sang cấm tháng 1, tháng 2 cũng y vậy.” Bạn Long nhầm ở đâu?',
              'Long says: “The province bans digging in months 6 and 7 just so diggers can rest; banning months 1 and 2 instead would be identical.” Where is Long wrong?'),
            [
              [q('Tháng 1 và tháng 2 trời rét vốn ít người đi đào, nên cấm lúc đó thì chẳng ai phải nghỉ', 'Months 1 and 2 are cold and few people dig then, so a ban would give nobody a rest'),
                q('Lời này vẫn coi lệnh cấm là để cho người nghỉ. Thử nghĩ tới con vật: tháng 6, tháng 7 nó làm gì?', 'This still treats the ban as a rest for people. Think of the animal: what is it doing in months 6 and 7?')],
              [q('Phải cấm đào suốt cả năm mới có ích, còn chỉ cấm hai tháng thì chọn tháng nào cũng vô ích như nhau', 'Only a full-year ban helps; with just two months, any pair of months is equally useless'),
                q('Trong một năm, có lúc nào bắt một con lại thiệt cho bãi nhiều hơn những lúc khác không?', 'Is there a time of year when taking one worm costs the flat more than at other times?')],
              [q('Tháng 6 và tháng 7 hay có bão, nên lệnh cấm là để người đi bãi khỏi gặp sóng to', 'Months 6 and 7 often bring storms, so the ban keeps people on the flat away from big waves'),
                q('Nếu chỉ lo bão thì cấm những ngày có bão là đủ. Vậy cấm liền hai tháng là để giữ điều gì?', 'If storms were the worry, banning stormy days would do. So what do two full months protect?')],
              [q('Tháng 6 và tháng 7 là mùa sá sùng sinh sản; bắt con trưởng thành lúc đó là mất luôn lứa con', 'Months 6 and 7 are the breeding season; taking breeding adults wipes out the next brood'),
                q('Cấm khai thác đúng mùa sinh sản giữ lại con bố mẹ để tạo thế hệ mới; đổi sang tháng khác không bảo vệ được kì đẻ.', 'Banning harvest during breeding lets adults produce the next generation; shifting the ban misses that window.'), true]
            ],
            q('Tháng 6 và tháng 7 là mùa sinh sản của sá sùng. Tạm ngừng khai thác đúng hai tháng này giữ lại con bố mẹ tạo lứa con mới; đổi sang tháng 1 và tháng 2 không thay thế được.',
              'Months 6 and 7 are the breeding season. Pausing harvest then protects breeding adults so a new generation can form; banning months 1 and 2 would miss breeding.'),
            { svg: figP2, alt: q('Hai tờ lịch cạnh nhau ghi 6–7 và 1–2 ở bên trái, cạnh ô dấu hỏi ở bên phải.', 'Two calendar pages marked 6–7 and 1–2 on the left, beside a question mark box on the right.') }),
          mc('b8mt-p3', 'what-if',
            q('Giả sử một bãi bị bắt hết sạch sá sùng. Lớp cát phía dưới dễ ra sao, vì sao?',
              'Suppose every sand worm is harvested off a tidal flat. What is likely to happen to the sand beneath, and why?'),
            [
              [q('Ít được xới và ăn dọn nên vụn thối rữa dồn lại, nước và khí khó xuống sâu trong cát', 'Less burrowing and feeding lets rotting debris build up while water and air sink poorly'),
                q('Không còn sá sùng đào hang và ăn vụn hữu cơ, cát ít được xới nên vụn dồn lại, nước và khí khó thấm xuống sâu.', 'Without worms burrowing and eating organic bits, debris builds up and water and air penetrate sand poorly.'), true],
              [q('Lớp cát trở nên tơi xốp và sạch hơn nhiều vì không còn con vật nào nằm chật chỗ dưới đất', 'The sand bed becomes much looser and cleaner because no animals crowd the space underground'),
                q('Mỗi ngày con vật này đào hang và ăn vụn. Nó nghỉ hẳn thì hai việc đó ai làm?', 'Every day this animal burrows and eats food bits. If it is gone, who does those two jobs?')],
              [q('Mặt cát giữ nguyên hoàn toàn không đổi gì vì nước triều tự rửa sạch sâu tới nửa mét dưới đất', 'The sand stays completely unchanged because rising tides wash clean half a metre underground'),
                q('Sóng triều rửa được mặt cát. Còn lớp cát sâu bên dưới thì nhờ đâu mà được xới?', 'Tides can rinse the surface. What stirs the sand deeper down?')],
              [q('Lớp cát dần hoá thành bùn mịn vì không còn con vật nào nuốt cát vô rồi nhả cát ra nữa', 'Sand slowly turns into fine mud because no animal swallows and casts it now'),
                q('Sá sùng nuốt cát để lấy vụn thức ăn. Hạt cát nhả ra có khác cỡ với lúc nuốt vô không?', 'The worm swallows sand to get food bits. Are the cast grains a different size from before?')]
            ],
            q('Sá sùng thường xuyên đào hang và ăn vụn hữu cơ lẫn trong cát. Nếu bị bắt hết, lớp cát ít được xới và ăn dọn nên vụn thối rữa dễ dồn lại, còn nước và khí khó xuống sâu.',
              'Sand worms constantly burrow and eat organic bits in sand. Without them, less turning and feeding lets rotting debris accumulate and slows water and air moving deeper.'),
            { svg: figP3, alt: q('Lớp cát ngập nước có nhiều chấm vụn nâu nằm trên mặt, không còn hang nào bên dưới; ô dấu hỏi bên phải.', 'A submerged sand bed with brown debris dots on top and no burrows beneath, beside a question mark box.') }),
          {
            id: 'b8mt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử nhóm con đếm 10 ô, mỗi ô 1 m², được tất cả 35 con. Bãi rộng 2 000 m². Ước lượng cả bãi có bao nhiêu con?',
              'Suppose your group counts 10 plots of 1 m² each and finds 35 worms in total. The flat covers 2 000 m². Estimate how many worms live on the whole flat.'),
            figure: { svg: figP4, alt: q('Hai thẻ dữ kiện giả sử: 10 ô có 35 con và diện tích bãi 2 000 m², cùng ô dấu hỏi số con.', 'Two supposed data tiles: 10 plots with 35 worms and a 2 000 m² flat, plus a question mark box for worms.') },
            answer: 7000, tolerance: 0, unit: q('con', 'worms'),
            commonErrors: [
              { value: 70000, feedback: q('Con lấy 35 nhân thẳng với 2 000 mà quên chia cho 10 ô để tìm mật độ 1 m² rồi?', 'You multiplied 35 straight by 2 000—did you divide by the 10 plots first for 1 m²?') },
              { value: 350, feedback: q('Con lấy 35 nhân 10 mất rồi. Đề hỏi tổng số con trên bãi rộng 2 000 m² cơ mà?', 'You multiplied 35 by 10 instead of finding worms per 1 m² and scaling to 2 000 m²?') },
              { value: 200, feedback: q('Con mới chia 2 000 cho 10 để ra số nhóm ô, chưa nhân với số con đếm được rồi?', 'You divided 2 000 by 10 to get the number of 10-plot groups—did you multiply by the worms counted?') }
            ],
            wrongFeedback: q('Trung bình mỗi mét vuông có bao nhiêu con, rồi nhân lên cho cả bãi rộng 2 000 m²?', 'How many worms sit on each square metre on average, and what is that times 2 000 m²?'),
            hint: q('Tìm số con trung bình trong 1 m² trước bằng cách lấy tổng số con chia số ô, rồi nhân diện tích bãi nhé?', 'Find the average worms per 1 m² first by dividing total worms by plot count, then multiply by the flat area?'),
            explain: q('Mật độ trung bình là 35 : 10 = 3,5 con mỗi m². Cả bãi rộng 2 000 m² ước lượng có 3,5 × 2 000 = 7 000 con.',
              'Average density is 35 / 10 = 3.5 worms per m². Across 2 000 m², that estimates 3.5 × 2 000 = 7 000 worms.')
          },
          {
            id: 'b8mt-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng một bữa ăn của sá sùng theo đúng thứ tự từ lúc nước lên tới khi nhả cát.',
              'Put these five stages of a sand worm’s meal in order, from high tide to casting sand.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Nước lên phủ kín bãi cát', 'Rising tide covers the sandflat') },
              { text: q('Vụn thức ăn lắng xuống mặt cát', 'Food bits settle onto the sand surface') },
              { text: q('Sá sùng thò đầu ra, tua gom cát lẫn vụn', 'The worm extends its head and tentacles gather sand with food') },
              { text: q('Nó nuốt vô, giữ lại phần ăn được', 'It swallows the mix and keeps the edible part') },
              { text: q('Cát sạch bị nhả ra thành cuộn nhỏ', 'Clean sand is cast back out as a tiny coil') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Bắt đầu từ lúc triều dâng lên bãi và kết thúc khi cát sạch được nhả ra ngoài.', 'Start when seawater covers the flat and end when clean sand is cast out.'),
            explain: q('Nước lên phủ bãi, vụn thức ăn lắng xuống mặt cát, sá sùng thò đầu dùng tua gom cát lẫn vụn, nuốt vô giữ phần ăn được rồi nhả cát sạch thành cuộn nhỏ.',
              'The tide covers the flat, food bits settle, the worm gathers sand and food with its tentacles, swallows and keeps the food, and casts out clean sand.')
          },
          mc('b8mt-p6', 'real-world',
            q('Bảng bốn bãi giả sử (độ mặn 5 tới 25 phần nghìn, cát 30% tới 85%). Muốn thả sá sùng giống cần độ mặn ít nhất 15 phần nghìn và cát ít nhất 70%. Chọn bãi nào?',
              'The table lists four supposed flats (salinity 5 to 25 ppt, sand 30% to 85%). Seeding young worms needs at least 15 ppt salinity and at least 70% sand. Which flat fits?'),
            [
              [q('Bãi A, vì độ mặn cao nhất tới 25 phần nghìn nên nước biển rất đậm muối', 'Flat A, because 25 ppt is the highest salinity with very salty seawater'),
                q('Bãi A đủ độ mặn rồi. Còn cột cát của bãi A thì sao?', 'Flat A is salty enough. What about its sand column?')],
              [q('Bãi B, vì tỉ lệ cát cao nhất tới 85% nên mặt bãi rất tơi dễ đào hang', 'Flat B, because 85% is the highest sand share for easy vertical burrowing'),
                q('Bãi B đủ cát rồi. Còn cột độ mặn của bãi B thì sao?', 'Flat B has enough sand. What about its salinity column?')],
              [q('Bãi C, vì độ mặn đạt 22 phần nghìn và cát chiếm tới 80% lớp đất đáy', 'Flat C, because salinity reaches 22 ppt and sand makes up 80% of the bed'),
                q('Bãi C đạt cả hai điều kiện: độ mặn 22 phần nghìn và cát 80%.', 'Flat C meets both limits: 22 ppt salinity and 80% sand.'), true],
              [q('Bãi D, vì độ mặn 8 phần nghìn và cát 40% đều ở mức vừa phải dễ giữ', 'Flat D, because 8 ppt salinity and 40% sand are moderate and easy to keep'),
                q('Con so cả hai cột của bãi D: 8 có đạt ít nhất 15 không, và 40% có đạt ít nhất 70% không?', 'Check both columns for Flat D: is 8 at least 15, and is 40% at least 70%?')]
            ],
            q('Cần độ mặn ít nhất 15 phần nghìn và cát ít nhất 70%. Bãi A thiếu cát (30%), bãi B quá nhạt (5), bãi D thiếu cả hai; chỉ bãi C (22 phần nghìn; 80% cát) đạt đủ.', 'You need at least 15 ppt salinity and at least 70% sand. Flat A lacks sand (30%), Flat B is too fresh (5 ppt), and Flat D misses both; only Flat C (22 ppt; 80% sand) fits.'),
            { svg: figP6, alt: q('Bảng bốn bãi giả sử: A 25 phần nghìn, 30%; B 5, 85%; C 22, 80%; D 8, 40%.', 'Table of four supposed flats: A 25 ppt, 30%; B 5, 85%; C 22, 80%; D 8, 40%.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống giả sử về bãi bị lén bơm hút cát, so cửa hang sáng sớm với giữa trưa, và nhắc em nhỏ an toàn trên bãi triều.',
          'Three supposed cases on illegal suction pumping, comparing dawn versus midday openings, and staying safe on a tidal flat.'),
        questions: [
          mc('b8mt-a1', 'real-world',
            q('Giả sử hai bãi cạnh nhau cùng cát, độ mặn, số người đào; bãi trái dùng mai, bãi phải bị lén bơm hút cát; sau một năm bãi phải thưa hẳn. Nghi gì, kiểm sao?',
              'Suppose two neighbouring flats share sand, salinity and diggers; left uses spades, right has illegal suction pumping; a year later right has far fewer openings. Suspect and test?'),
            [
              [q('Nghi bãi phải bỗng hết vụn thức ăn; chỉ đổ thêm cám xuống bãi rồi chờ một tuần xem sao', 'Suspect the right flat ran out of food; just scatter bran on the sand and check in a week'),
                q('Hai bãi nằm cạnh nhau, chung nước triều nên vụn trôi vô như nhau. Đề nói bãi phải khác bãi trái ở chuyện gì?', 'The flats share the same tides and food bits. What does the question say is different on the right?')],
              [q('Nghi bãi phải lạnh hơn bãi trái; đo nhiệt độ nước đúng một buổi sáng là kết luận được ngay', 'Suspect the right flat is colder; measure water temperature on one morning and conclude'),
                q('Hai bãi ngay cạnh nhau. Đo một buổi sáng có nói được chuyện xảy ra suốt cả năm không?', 'The flats sit side by side. Can one morning’s reading explain what happened over a whole year?')],
              [q('Nghi người bãi trái đào khéo hơn; đổi người đào hai bãi trong một ngày rồi so số cửa hang', 'Suspect left-flat diggers are more skilled; swap diggers for one day and compare openings'),
                q('Đề nói số người đào hai bãi bằng nhau. So một ngày thì có thấy được chuyện của cả năm không?', 'The number of diggers is the same. Can a one-day comparison show a full year’s change?')],
              [q('Nghi máy hút bắt cả con nhỏ và phá hang; ngưng hẳn bơm, đếm ô cố định hai bãi mỗi tháng cả năm', 'Suspect pumping takes young worms; halt it and count fixed plots on both flats monthly'),
                q('Ngưng hẳn việc bơm hút ở bãi phải rồi đếm ô cố định ở cả hai bãi mỗi tháng suốt một năm kiểm tra trực tiếp khả năng phục hồi.', 'Halting pumping on the right flat and counting fixed plots on both flats every month for a year tests recovery directly.'), true]
            ],
            q('Máy bơm hút cát phá nát hang và cuốn luôn cả con non nên quần thể thưa dần. Cần ngưng hẳn bơm hút ở bãi phải và đếm cửa hang trong các ô cố định ở cả hai bãi mỗi tháng suốt cả năm xem bãi phải có đông lại không.',
              'Suction pumps destroy burrows and remove young worms, thinning the population. Halt pumping completely on the right flat and count fixed plots on both flats monthly for a year to see if it recovers.'),
            { svg: figA1, alt: q('Hai bãi cát cạnh nhau: bên trái có chiếc mai, bên phải có máy bơm cắm ống xuống cát; ô dấu hỏi bên phải.', 'Two sandflats side by side: left with a spade, right with a pump pipe into the sand; question mark box on right.') }),
          mc('b8mt-a2', 'real-world',
            q('Giả sử nhóm con muốn biết sáng sớm hay giữa trưa thấy nhiều cửa hang hơn. Cách so nào công bằng nhất?',
              'Suppose your group wants to test whether early morning or midday shows more burrow openings. Which comparison is fairest?'),
            [
              [q('Sáng sớm đếm ở bãi ngoài đảo, còn giữa trưa sang đếm ở bãi gần cửa sông cho khỏi trùng chỗ', 'Count early in the morning on the island flat, and at midday on the estuary flat to avoid repeating'),
                q('Đổi luôn sang bãi khác thì độ mặn và mật độ vốn đã khác nhau rồi. Muốn so giờ thì phải giữ cố định điều gì?', 'Changing to another flat changes salinity and baseline density too. What must stay constant to compare time of day?')],
              [q('Cùng các ô, cùng bãi, cùng lúc nước rút như nhau, cùng người đếm, chỉ đổi giờ, lặp nhiều ngày', 'Same plots, same flat, same low-tide stage, same counter, changing only time of day over many days'),
                q('Giữ cố định các ô, bãi, mức nước rút và người đếm, chỉ đổi sáng sớm hay giữa trưa qua nhiều ngày mới so công bằng được.', 'Holding plots, flat, tide stage and counter constant while varying only morning vs midday across days is fair.'), true],
              [q('Sáng sớm đếm lúc nước vừa rút cạn, còn giữa trưa đếm khi nước biển đã bắt đầu dâng ngập nửa bãi', 'Count early right after low tide, and at midday when the incoming tide already covers half the flat'),
                q('Nước đã ngập nửa bãi thì che mất cửa hang rồi. Mức nước rút ở hai lần đếm có cần giống nhau không?', 'Incoming water hides openings. Shouldn’t the tide stage be the same for both counts?')],
              [q('Sáng sớm đi một mình đếm nhanh một ô, giữa trưa nhờ bốn bạn cùng đếm bốn ô khác nhau rồi so', 'Count one plot quickly alone at dawn, then ask four friends to count four other plots at midday'),
                q('Đổi cả số ô, vị trí ô lẫn người đếm thì sao biết chênh lệch là do sáng sớm hay giữa trưa?', 'Number of plots, locations and counters all changed—how could you attribute any difference to time of day?')]
            ],
            q('Để so công bằng sáng sớm và giữa trưa, phải giữ nguyên cùng các ô trên cùng bãi, cùng mức nước đã rút và cùng người đếm, chỉ đổi thời điểm trong ngày và lặp lại nhiều ngày.',
              'For a fair comparison, keep the exact same plots, flat, low-tide stage and counter constant, changing only dawn versus midday and repeating across many days.'),
            { svg: figA2, alt: q('Hai bãi cát: bên trái có mặt trời mọc thấp buổi sáng, bên phải mặt trời lên cao giữa trưa; ô dấu hỏi bên phải.', 'Two sandflats: low morning sun on the left, high midday sun on the right; question mark box on right.') }),
          {
            id: 'b8mt-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ thấy lỗ trên cát, đòi chạy ra thật xa móc lên coi rồi bỏ đó. Con sẽ trả lời em thế nào?',
              'Your younger sibling spots a sand hole and wants to run far out, poke it up to look, and leave it. What do you say?'),
            figure: { svg: figA3, alt: q('Khung trung tính màu xám vẽ bãi cát có lỗ nhỏ bên sóng nước và ô dấu hỏi màu đỏ ở bên phải.', 'A neutral grey frame showing a sandflat with a small hole near wave lines beside a red question mark.') },
            points: [
              q('Đừng chạy ra xa một mình vì nước triều lên rất mau, dễ nguy hiểm.', 'Do not run far out alone because the tide rises very fast.'),
              q('Đừng thò tay móc lỗ: có vỏ sò bén hay con khác, mà sá sùng cũng bị thương.', 'Do not poke into holes: sharp shells or animals hide there, and worms get hurt.'),
              q('Đi cùng người lớn, chỉ ngồi coi dấu trên cát; nếu lỡ đào thì gạt cát lấp hố lại.', 'Stay with an adult, just watch the marks, and refill any dug hole.')
            ],
            model: q('Đừng chạy ra xa một mình em ơi, nước biển lên mau lắm. Em cũng đừng thò tay móc lỗ trên cát vì dễ đứt tay trúng vỏ sò bén hay gặp con khác, mà sá sùng cũng bị thương. Mình đi cùng người lớn, ngồi coi dấu thôi; lỡ đào thì nhớ gạt cát lấp hố lại nhé.',
              'Don’t run far out alone—the tide rises fast! Never poke your hand into holes either, because sharp shells or other animals can cut you and you’ll hurt the worm. Let’s stay with an adult, just watch the marks, and smooth sand back over any hole.'),
            explain: q('Câu khuyên đủ ý gồm ba phần: không chạy ra xa một mình vì nước lên mau; không thò tay móc lỗ vì có vỏ sò bén, con khác và làm sá sùng bị thương; đi cùng người lớn, ngồi coi dấu và lỡ đào thì lấp hố lại.',
              'A complete reply covers three points: never run far out alone (fast tide), never poke holes (sharp shells, other animals, hurting worms), and stay with an adult, watch marks, and refill holes.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà: rải 60 hạt đậu lên tờ báo to cho đều, kẻ khung giấy vuông cạnh 10 cm; nhắm mắt đặt khung 5 chỗ, đếm hạt trong khung; lấy trung bình rồi nhân lên theo diện tích tờ báo; so với 60; kẻ bảng; viết 2 câu nói ước lượng lệch bao nhiêu và làm sao cho đúng hơn.',
          'At-home task: scatter 60 beans evenly on a large newspaper sheet and cut a 10 cm square paper frame; close your eyes, drop the frame in 5 spots, and count beans inside; multiply the average by the sheet’s area in frames; compare with 60 in a table; write 2 sentences on how far off it was and how to improve it.')
      },
      review: {
        cards: [
          { id: 'b8mt-r1', front: q('Vì sao sá sùng nằm sâu dưới cát mà người đi bãi vẫn nhận ra chỗ có nó?', 'Why can people spot where a sand worm hides deep under the sand?'),
            back: q('Nó sống trong hang thẳng đứng, lên xuống ăn vụn thức ăn và nhả cát ngay cửa hang nên để lại lỗ nhỏ và vệt toả ra như bông hoa.', 'It lives in a vertical burrow; rising to feed and cast sand at the opening leaves a tiny hole with flower-like rays.') },
          { id: 'b8mt-r2', front: q('Khi có tiếng bước chân hay rung động trên mặt cát, sá sùng phản ứng ra sao?', 'How does a sand worm react to footsteps or vibrations on the sand?'),
            back: q('Thân nó mềm không xương, nhờ cơ co duỗi mà rút thẳng xuống sâu trong hang ngay lập tức, nên người đào phải nhận đúng dấu và xắn rất mau.', 'Its boneless muscular body shoots straight down the burrow at once, so diggers must spot the mark and dig quickly.') },
          { id: 'b8mt-r3', front: q('Hai con số thật nổi bật về độ sâu hang và nền cát của sá sùng là gì?', 'What two real measurements describe its burrow depth and sand bed?'),
            back: q('Nghiên cứu năm 2023 ghi nó chui sâu tới khoảng 50 cm; nghiên cứu năm 2016 ở Đồng Rui, Quảng Ninh ghi cát chiếm khoảng 82% đất đáy.', 'A 2023 study notes burrows down to ~50 cm; a 2016 Dong Rui study records ~82% sand in the bottom bed.') },
          { id: 'b8mt-r4', front: q('Độ mặn 20 phần nghìn nghĩa là gì, và nó thuộc nhóm nhân tố sinh thái nào?', 'What does 20 ppt salinity mean, and which ecological factor group is it?'),
            back: q('20 phần nghìn nghĩa là có 20 g muối trong 1 kg nước biển; cùng với nhiệt độ và tỉ lệ cát, độ mặn là nhân tố vô sinh.', '20 ppt means 20 g of salt per 1 kg of seawater; like temperature and sand share, salinity is an abiotic factor.') },
          { id: 'b8mt-r5', front: q('Cần nhớ quy tắc an toàn nào khi đi tham quan bãi triều ven biển?', 'What safety rules matter when visiting a coastal tidal flat?'),
            back: q('Không ra bãi triều một mình vì nước lên rất mau; không thò tay vô lỗ trên cát; luôn mang dép để tránh vỏ sò bén.', 'Never go onto a tidal flat alone as tides rise fast; never poke fingers into holes; always wear sandals against sharp shells.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
