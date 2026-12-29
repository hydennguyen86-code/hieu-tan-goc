/* Lesson: b8-bee-nest — Đàn ong mật: sao trưa nắng gắt mà trong tổ vẫn không quá nóng? /
 * Honeybees: how does the nest stay just right on a scorching day?:
 * trong tổ ong mật, ổ con non (ấu trùng và nhộng) được giữ khoảng 33–36 °C (thường 34–36 °C), dù ngoài trời nóng hay
 * lạnh; một con ong lẻ không làm nổi mà cả đàn cùng làm; trời nóng ong thợ đứng quạt cánh cho không khí chuyển động,
 * lấy nước rải giọt nhỏ lên bánh tổ cho bay hơi lấy bớt nhiệt, nhiều con bám chùm ngoài cửa tổ cho bớt nóng và thoáng;
 * trời lạnh ong tụ sát phủ lên ổ con non và rung cơ bay trong ngực (cánh gần như đứng yên) để sinh nhiệt; không có con
 * nào ra lệnh, kể cả ong chúa (ong chúa đẻ trứng); mỗi con tự cảm nóng lạnh và bắt đầu quạt ở mức hơi khác nhau nên số
 * ong quạt tăng giảm dần đều, nhiệt độ ổ ít nhảy mạnh; giống cách cơ thể người giữ thân nhiệt (lệch khỏi mức hợp thì có
 * phản ứng kéo về) nhưng đây là hàng nghìn cá thể; nhộng ở lâu dưới 32 °C hay bị cánh nhăn, chân yếu, nóng kéo dài trên
 * 36 °C thì chết; đàn quá ít ong không đủ con chăm ổ; nghề gác kèo ong ở rừng tràm U Minh, Trần Văn Thời (Cà Mau) là
 * Di sản văn hoá phi vật thể quốc gia (cuối năm 2019), cắt phần mật và chừa phần ổ con non để đàn ở lại; an toàn khi
 * gặp tổ ong hoặc bị ong đốt (bài mở rộng phần Điều hoà môi trường trong cơ thể và Quần thể, KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-ob-why: b8ob-c1 b8ob-p1 b8ob-p2 b8ob-p3 b8ob-a1
 * - b8-ob-act: b8ob-c2 b8ob-p4 b8ob-p5 b8ob-p6 b8ob-a2 b8ob-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Stabentheiner và cộng sự 2021, https://pmc.ncbi.nlm.nih.gov/articles/PMC8079341/ [trích]:
 *   ổ con non 34–36 °C; nóng thì quạt nhiều hơn, rải giọt nước, giảm số ong trong tổ, bám chùm ngoài cửa; nhộng ở lâu
 *   dưới 32 °C bị tật cánh, chân.
 * - Stabentheiner và cộng sự 2010, https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0008967 [trích]:
 *   ổ con non 33–36 °C; sinh nhiệt bằng cơ bay ở ngực; mỗi con bắt đầu ở mức khác nhau; đàn có nhiều mức khác nhau giữ
 *   nhiệt độ đều hơn.
 * - Li và cộng sự 2018, https://www.frontiersin.org/journals/microbiology/articles/10.3389/fmicb.2018.00722/full [trích]:
 *   quạt cánh, lấy nước cho bay hơi, bớt ong trong tổ khi nóng; rung cơ ngực, cánh không động và tụ lại khi lạnh.
 * - Mardan và Kevan 2002, https://doi.org/10.1051/apido:2002017 [trích]:
 *   ong khoái (loài ong rừng châu Á) nở khoẻ nhất khoảng 34 °C; nhộng chết khi trên 36 °C kéo dài.
 * - Cục Di sản văn hoá, https://dsvh.gov.vn/nghe-gac-keo-ong-3206 [trích]:
 *   nghề gác kèo ong ở U Minh, Trần Văn Thời (Cà Mau); di sản quốc gia theo quyết định ngày 20/12/2019; cắt phần mật,
 *   chừa phần tàng ong để đàn ở lại; một tổ lấy được 3, 4 lần.
 * - Kiến thức chung: ong chúa không ra lệnh, khay nước có đá cuội cho ong đậu, so sánh với thân nhiệt người.
 *
 * Quy ước số liệu: khay nhộng 40 °C và tổ 35 °C ở b8ob-c1, bài tính 200 ml / 0,04 ml / 50 chuyến ở b8ob-p4, bảng bốn
 * đàn ong A–D cùng quy tắc 33 °C tới 36 °C ở b8ob-p6, các tình huống ở b8ob-c2, b8ob-p3, phần Vận dụng và các mô hình
 * thử trong trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-bee-nest/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, hexCell = D.hexCell, waterDrop = D.waterDrop,
    combPatch = D.combPatch, bee = D.bee, hiveBox = D.hiveBox, sunIcon = D.sunIcon,
    cloudIcon = D.cloudIcon, moonIcon = D.moonIcon, thermometer = D.thermometer,
    windLines = D.windLines, rafterComb = D.rafterComb, checkMark = D.checkMark, crossMark = D.crossMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', SLATE = '#64748b', WOOD = '#b45309', WAX = '#f59e0b',
    HOT_SKY = '#fef3c7', NIGHT_SKY = '#1e293b', WATER = '#38bdf8', BROOD = '#fed7aa';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|ml|lít|L|cm|mm|m|con|chuyến|lần|đàn|ngày|phút|giờ|cốc)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|ml|litres?|L|cm|mm|m|bees?|trips?|times?|colonies?|days?|minutes?|hours?|cups?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: wooden hive in scorching sun -> ? ---------- */
  var figHook = card(
    rect(16, 20, 168, 148, HOT_SKY, LINE, 2, 10) +
    sunIcon(44, 44, 10) +
    hiveBox(44, 68, 92, 84, { openInside: true }) +
    thermometer(162, 48, 86, 0.84, RED) +
    go(190, 94, 224, 94, SURF, 5) +
    rect(232, 28, 150, 132, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(307, 110, '?', RED, 40) +
    lab(100, 202, 'trưa nắng gắt', 'scorching noon', AMBER) +
    lab(300, 202, 'ổ sao vẫn êm?', 'why stays mild?', BLUE),
    238
  );

  /* ---------- learning part 1: brood nest 34–36 °C, fanning & bearding, water evaporation, large colony ---------- */
  var figBrood = card(
    rect(16, 22, 368, 148, '#fffbeb', LINE, 2, 10) +
    combPatch(112, 96, 4, 3, 13, { brood: true }) +
    thermometer(212, 42, 104, 0.56, AMBER, 'brood-therm') +
    same(306, 104, '34–36 °C', AMBER, 21) +
    lab(200, 212, 'ổ con non giữ ấm vừa', 'brood stays gently warm', AMBER),
    252
  );

  var figHotCool = card(
    rect(16, 22, 368, 148, HOT_SKY, LINE, 2, 10) +
    sunIcon(48, 48, 10) +
    hiveBox(74, 52, 116, 102, { openInside: true, doorW: 44 }) +
    bee(108, 146, 0.82, { fan: true }) + bee(142, 146, 0.82, { fan: true }) +
    windLines(204, 136, 1, SURF) + windLines(232, 136, 1, SURF) +
    bee(294, 92, 0.82) + bee(322, 98, 0.82, { flip: true }) +
    bee(306, 114, 0.82) + bee(334, 118, 0.82, { flip: true }) +
    bee(292, 132, 0.82) + bee(320, 136, 0.82, { flip: true }) +
    lab(100, 212, 'quạt đẩy khí', 'fanning air', BLUE) +
    lab(300, 212, 'bám ngoài cửa', 'cluster outside', AMBER),
    252
  );

  var figWaterEvap = card(
    rect(16, 22, 168, 148, '#e0f2fe', SURF, 2, 10) +
    '<ellipse cx="100" cy="140" rx="58" ry="18" fill="' + WATER + '" stroke="' + SURF + '" stroke-width="2"/>' +
    bee(80, 104, 0.95) + waterDrop(122, 96, 1.1) +
    go(188, 96, 212, 96, SURF, 4.5) +
    rect(216, 22, 168, 148, '#fffbeb', WAX, 2, 10) +
    combPatch(300, 106, 4, 2, 15, { brood: true, drops: true }) +
    path('M272,62 Q266,48 274,36 M300,58 Q294,44 302,32 M328,62 Q322,48 330,36', SURF, 2.6, ' stroke-linecap="round"') +
    lab(100, 212, 'lấy nước về', 'fetch water', BLUE) +
    lab(300, 212, 'nước bay hơi', 'water cools', SURF),
    252
  );

  var figColonySize = card(
    rect(16, 22, 168, 148, '#f8fafc', SLATE, 2, 10) +
    combPatch(100, 96, 3, 2, 13, { brood: true }) +
    bee(100, 62, 0.9) + crossMark(158, 44, 8) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#f0fdf4', GREEN, 2, 10) +
    combPatch(300, 98, 3, 2, 13, { brood: true }) +
    bee(258, 60, 0.78, { fan: true }) + bee(296, 56, 0.78) + bee(334, 60, 0.78, { flip: true }) +
    bee(258, 136, 0.78) + bee(300, 142, 0.78, { fan: true }) + bee(340, 136, 0.78, { flip: true }) +
    checkMark(360, 42) +
    lab(100, 212, 'một con lẻ', 'one lone bee', RED) +
    lab(300, 212, 'cả đàn đông', 'large colony', GREEN),
    252
  );

  /* ---------- learning part 2: cold huddle, no boss, varied thresholds, human comparison, U Minh rafter ---------- */
  var figColdWarm = card(
    rect(16, 22, 368, 148, NIGHT_SKY, LINE, 2, 10) +
    moonIcon(54, 52, 11) +
    combPatch(200, 104, 4, 2, 15, { brood: true }) +
    bee(162, 86, 0.9, { glow: true }) + bee(200, 82, 0.9, { glow: true }) + bee(238, 86, 0.9, { glow: true, flip: true }) +
    bee(176, 116, 0.9, { glow: true }) + bee(224, 116, 0.9, { glow: true, flip: true }) +
    thermometer(340, 44, 102, 0.56, AMBER) +
    lab(200, 212, 'tụ sát, rung cơ ngực', 'huddle, warm thorax', AMBER),
    252
  );

  var figNoBoss = card(
    rect(16, 22, 168, 148, '#fffbeb', AMBER, 2, 10) +
    combPatch(100, 114, 3, 2, 12, { brood: false }) +
    bee(100, 74, 1.15) +
    '<polygon points="92,58 96,49 100,54 104,49 108,58" fill="' + AMBER + '" stroke="' + LINE + '" stroke-width="1.3"/>' +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#eff6ff', BLUE, 2, 10) +
    bee(266, 72, 0.88, { fan: true }) + bee(334, 72, 0.88, { flip: true }) +
    bee(266, 126, 0.88) + bee(334, 126, 0.88, { fan: true, flip: true }) +
    waterDrop(300, 88, 0.9) +
    lab(100, 212, 'chúa đẻ trứng', 'queen lays eggs', AMBER) +
    lab(300, 212, 'thợ tự cảm', 'workers self-act', BLUE),
    252
  );

  var figSmooth = card(
    rect(16, 22, 368, 148, '#ffffff', LINE, 2, 10) +
    /* Warmth rising left to right: 1 bee -> 2 bees -> 4 bees fanning */
    thermometer(54, 46, 98, 0.48, AMBER, 'step-t1') + bee(94, 96, 0.8, { fan: true }) +
    go(118, 96, 140, 96, SURF, 4) +
    thermometer(162, 46, 98, 0.66, '#f97316', 'step-t2') + bee(202, 78, 0.8, { fan: true }) + bee(202, 114, 0.8, { fan: true }) +
    go(228, 96, 250, 96, SURF, 4) +
    thermometer(272, 46, 98, 0.84, RED, 'step-t3') +
    bee(314, 64, 0.76, { fan: true }) + bee(354, 64, 0.76, { fan: true }) +
    bee(314, 114, 0.76, { fan: true }) + bee(354, 114, 0.76, { fan: true }) +
    lab(200, 212, 'nóng dần: quạt tăng dần', 'warmer: more bees fan', BLUE),
    252
  );

  var figHumanCompare = card(
    rect(16, 22, 168, 148, '#eff6ff', BLUE, 2, 10) +
    dot(100, 56, 14, '#fde68a', LINE) +
    rect(82, 74, 36, 54, '#93c5fd', LINE, 2, 10) +
    thermometer(148, 44, 92, 0.58, RED) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#fffbeb', AMBER, 2, 10) +
    combPatch(288, 98, 3, 2, 12, { brood: true }) +
    bee(258, 62, 0.75) + bee(312, 62, 0.75, { flip: true }) + bee(286, 142, 0.75, { fan: true }) +
    thermometer(354, 44, 92, 0.56, AMBER) +
    lab(100, 212, 'các cơ quan', 'body organs', BLUE) +
    lab(300, 212, 'cả đàn ong', 'whole colony', AMBER),
    252
  );

  var figRafter = card(
    rect(16, 22, 368, 148, '#f0fdf4', GREEN, 2, 10) +
    rect(48, 46, 12, 120, '#d6d3d1', LINE, 1.5, 2) +
    dot(54, 46, 24, '#22c55e', LINE) +
    rafterComb(196, 80, 1.35) +
    bee(278, 74, 0.85) + bee(304, 104, 0.85, { flip: true }) + bee(284, 130, 0.85) +
    lab(100, 212, 'cắt phần mật', 'take honey part', AMBER) +
    lab(300, 212, 'chừa con non', 'leave the brood', GREEN),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 18, 168, 108, HOT_SKY, LINE, 2, 10) +
    sunIcon(42, 40, 8) +
    hiveBox(56, 48, 64, 66, { openInside: true, drops: true }) +
    bee(148, 86, 0.82, { fan: true }) + windLines(126, 104, 1, SURF) +
    rect(216, 18, 168, 108, NIGHT_SKY, LINE, 2, 10) +
    moonIcon(242, 40, 8) +
    combPatch(306, 76, 3, 2, 11, { brood: true }) +
    bee(280, 68, 0.78, { glow: true }) + bee(332, 68, 0.78, { glow: true, flip: true }) +
    bee(306, 94, 0.78, { glow: true }) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'quạt và nước', 'fan and water', BLUE) +
    lab(300, 168, 'tụ sát, rung', 'huddle, warm', AMBER) +
    lab(100, 228, 'ổ 34–36 °C', 'brood 34–36 °C', GREEN) +
    lab(300, 228, 'không chỉ huy', 'no single boss', INK),
    274
  );

  /* ---------- question figures (NO answers shown!) ---------- */
  /* figC1: lone box 40 °C vs bee nest 35 °C + ? */
  var figC1 = card(
    rect(16, 22, 152, 144, HOT_SKY, LINE, 2, 10) +
    sunIcon(42, 44, 8) +
    rect(34, 72, 76, 74, '#fde68a', WOOD, 2, 6) +
    combPatch(72, 110, 3, 2, 9, { brood: true }) +
    thermometer(138, 48, 88, 0.88, RED, 'c1-hot') +
    rect(176, 74, 48, 42, '#ffffff', SLATE, 2, 8, ' stroke-dasharray="5 3"') +
    same(200, 104, '?', RED, 28) +
    rect(232, 22, 152, 144, HOT_SKY, LINE, 2, 10) +
    sunIcon(258, 44, 8) +
    hiveBox(250, 68, 76, 78, { openInside: true }) +
    bee(268, 134, 0.65) + bee(306, 134, 0.65, { flip: true }) +
    thermometer(354, 48, 88, 0.58, AMBER, 'c1-nest') +
    lab(100, 208, 'hộp gỗ 40 °C', 'lone box 40 °C', RED) +
    lab(300, 208, 'tổ ong 35 °C', 'bee nest 35 °C', BLUE),
    248
  );

  /* figC2: cold night, moon (no sun!), bees clustered tightly on comb behind glass + ? */
  var figC2 = card(
    rect(16, 22, 214, 144, NIGHT_SKY, LINE, 2, 10) +
    moonIcon(46, 48, 10) +
    rect(68, 48, 140, 98, '#334155', '#94a3b8', 2.2, 8) +
    combPatch(138, 100, 3, 2, 12, { brood: true }) +
    bee(110, 86, 0.8) + bee(140, 84, 0.8) + bee(168, 88, 0.8, { flip: true }) +
    bee(122, 114, 0.8) + bee(154, 114, 0.8, { flip: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'đêm lạnh: ong làm gì?', 'cold night: doing what?', BLUE),
    248
  );

  /* figP1 (connect): human body warmth & bee nest warmth -> ? */
  var figP1 = card(
    rect(16, 22, 198, 148, '#f8fafc', SLATE, 2, 10) +
    dot(68, 58, 12, '#fde68a', LINE) +
    rect(53, 74, 30, 48, '#93c5fd', LINE, 1.8, 8) +
    thermometer(100, 56, 68, 0.56, RED) +
    hiveBox(122, 62, 74, 78, { openInside: true }) +
    go(222, 96, 250, 96, LINE, 4) +
    rect(256, 38, 128, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(320, 108, '?', RED, 38) +
    lab(200, 208, 'giống nhau ở điểm nào?', 'what do they share?', BLUE),
    248
  );

  /* figP2 (find-error): queen with crown + speech bubble question -> ? */
  var figP2 = card(
    rect(16, 22, 214, 144, '#fffbeb', LINE, 2, 10) +
    bee(82, 98, 1.15) +
    '<polygon points="74,80 78,72 82,77 86,72 90,80" fill="' + AMBER + '" stroke="' + LINE + '" stroke-width="1.3"/>' +
    bee(162, 72, 0.8, { flip: true }) + bee(174, 108, 0.8, { flip: true }) + bee(154, 134, 0.8, { flip: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'ong chúa ra lệnh quạt?', 'queen orders fanning?', RED),
    244
  );

  /* figP3 (what-if): all bees switching on/off at one single mark -> ? */
  var figP3 = card(
    rect(16, 22, 214, 144, '#f8fafc', LINE, 2, 10) +
    thermometer(54, 44, 96, 0.62, AMBER) +
    path('M68,84 H104', RED, 2.5, ' stroke-dasharray="4 3"') +
    bee(138, 62, 0.78, { fan: true }) + bee(184, 62, 0.78, { fan: true }) +
    bee(138, 104, 0.78, { fan: true }) + bee(184, 104, 0.78, { fan: true }) +
    bee(161, 138, 0.78, { fan: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'cùng bật, cùng tắt: sao?', 'all on, all off: then?', BLUE),
    244
  );

  /* figP4 (numeric): 3 data tiles + ? box, NO answers or intermediates */
  var figP4 = card(
    rect(8, 16, 186, 68, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(101, 46, 'cần 200 ml', 'need 200 ml', BLUE) +
    rect(206, 16, 186, 68, '#ffedd5', AMBER, 2, 10, ' class="p4-tile"') +
    lab(299, 46, '0,04 ml/lần', '0.04 ml/trip', AMBER) +
    rect(8, 98, 186, 68, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(101, 128, '50 chuyến', '50 trips', GREEN) +
    rect(206, 98, 186, 68, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 144, '?', RED, 34) +
    lab(200, 206, 'cần bao nhiêu con ong?', 'how many bees needed?', RED),
    246
  );

  /* figP5 (order): 5 numbered boxes with sun above 1 and calm hive above 5 */
  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = rect(18, 16, 52, 36, HOT_SKY, AMBER, 1.6, 8) + sunIcon(44, 34, 7) +
      rect(330, 16, 52, 36, '#f0fdf4', GREEN, 1.6, 8) + hexCell(356, 34, 10, BROOD, WAX);
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  /* figP6 (table): 4 supposed colonies A-D, noon and near dawn, ALL rows neutral white */
  var figP6 = (function () {
    var rows = [
      ['A', '38 °C', null, '34 °C', null],
      ['B', '35 °C', null, '33,5 °C', '33.5 °C'],
      ['C', '35,5 °C', '35.5 °C', '29 °C', null],
      ['D', '39 °C', null, '27 °C', null]
    ];
    var s = lab(40, 28, 'Đàn', 'Hive', INK) +
      lab(176, 28, 'Lúc trưa', 'Noon', RED) +
      lab(322, 28, 'Gần sáng', 'Near dawn', BLUE) +
      path('M6,62 H394', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(6, y0, 388, 58, '#ffffff', '#cbd5e1', 1.4, 6) +
        same(40, y0 + 36, r[0], INK) +
        (r[2] ? lab(176, y0 + 24, r[1], r[2], INK) : same(176, y0 + 36, r[1], INK)) +
        (r[4] ? lab(322, y0 + 24, r[3], r[4], INK) : same(322, y0 + 36, r[3], INK));
    });
    return card(s + lab(200, 336, 'đàn nào giữ ổ tốt?', 'which keeps brood well?', BLUE), 376);
  })();

  /* figA1: hive in full sun with bees bearding outside door -> ? */
  var figA1 = card(
    rect(16, 22, 214, 144, HOT_SKY, LINE, 2, 10) +
    sunIcon(48, 46, 10) +
    hiveBox(62, 66, 94, 84, { openInside: false }) +
    bee(168, 120, 0.75) + bee(190, 124, 0.75, { flip: true }) +
    bee(176, 138, 0.75) + bee(196, 142, 0.75, { flip: true }) +
    bee(164, 148, 0.75) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'thùng phơi nắng: làm gì?', 'hive in sun: what to do?', BLUE),
    244
  );

  /* figA2: U Minh rafter comb with honey top & brood bottom -> ? */
  var figA2 = card(
    rect(16, 22, 214, 144, '#f0fdf4', LINE, 2, 10) +
    rafterComb(118, 86, 1.25) +
    bee(182, 74, 0.75, { flip: true }) + bee(186, 118, 0.75, { flip: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'sao chừa phần ong non?', 'why leave brood comb?', BLUE),
    244
  );

  /* figA3 (open): strictly neutral — wooden hive with neutral bees + ? box, NO answers drawn */
  var figA3 = card(
    rect(24, 30, 204, 126, '#f8fafc', LINE, 2, 10) +
    hiveBox(62, 56, 86, 86, { openInside: false }) +
    bee(176, 72, 0.78, { flip: true }) + bee(194, 102, 0.78) + bee(174, 128, 0.78, { flip: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 194, 'không chỉ huy, sao ổn?', 'no boss, yet steady?', BLUE),
    234
  );

  var altBrood = q('Bánh tổ hình lục giác chứa ổ con non bên trái và nhiệt kế giữ ổn định ở mức 34–36 °C bên phải.',
    'Hexagonal brood cells on the left and a thermometer holding steady at 34–36 °C on the right.');
  var altHotCool = q('Tổ ong dưới trời nắng: ong thợ đứng quạt đẩy luồng khí ra cửa và nhiều con bám thành chùm bên ngoài.',
    'A bee nest in hot sun: worker bees fan airflow out the door while many bees cluster outside.');
  var altColdWarm = q('Trong đêm tối có trăng khuyết, đàn ong bám sát phủ kín bánh tổ con non với phần ngực toả ấm.',
    'On a dark night with a crescent moon, bees huddle tightly over the brood comb with glowing warm thoraxes.');
  var altNoBoss = q('Bên trái là ong chúa đẻ trứng trên bánh tổ. Bên phải là các ong thợ tự cảm nhận và chia nhau quạt, lấy nước.',
    'Left: the queen bee laying eggs on comb. Right: worker bees acting on their own to fan and fetch water.');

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
    id: 'b8-bee-nest',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng phần điều hoà môi trường trong và quần thể. Giữa trưa nắng gắt hay đêm lạnh, cả đàn ong mật làm sao giữ cho ổ con non vẫn ấm vừa phải?',
      'An extension of homeostasis and populations. On a scorching noon or a cold night, how does a honeybee colony keep its brood nest just warm enough?'),
    terms: [
      q('ổ con non', 'brood nest'),
      q('môi trường trong cơ thể', 'internal environment'),
      q('cân bằng', 'homeostasis'),
      q('quần thể', 'population'),
      q('nhân tố sinh thái', 'ecological factor')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'THVL Tổng Hợp', verified: '2026-12-29', title: q('Nghề gác kèo ong ở rừng U Minh', 'Rafter beekeeping in U Minh forest (Vietnamese)'), url: 'https://www.youtube.com/watch?v=7-TPqw_kSLQ' },
      { kind: 'video', lang: 'en', source: 'UFhoneybeelab', verified: '2026-12-29', title: q('Đàn ong giữ nhiệt độ tổ (tiếng Anh)', 'Honey bee thermoregulation'), url: 'https://www.youtube.com/watch?v=wxbiPz19Fbw' }
    ],
    steps: {
      hook: {
        scenario: q('Giữa trưa hè nắng gắt, mặt thùng gỗ ngoài vườn nóng rát tay, vậy mà bên trong tổ ong mật, ổ nuôi ấu trùng và nhộng vẫn chỉ ấm vừa phải. Đêm trở lạnh, bên trong ổ cũng không nguội theo trời.',
          'On a scorching summer noon, a wooden hive wall feels hot to touch, yet inside the honeybee nest the brood of larvae and pupae stays gently warm. On a chilly night, it does not turn cold either.'),
        prompt: q('Theo con, nhờ đâu mà ổ con non trong tổ ong giữ được mức ấm gần như không đổi?',
          'How do you think the brood inside a honeybee nest stays at nearly the same warmth?'),
        figure: { svg: figHook, alt: q('Bên trái là thùng ong đặt ngoài trưa nắng gắt với nhiệt kế lên cao. Mũi tên chỉ sang khung dấu hỏi vì sao ổ vẫn êm.',
          'Left: a wooden hive under scorching noon sun with a high thermometer. An arrow points to a question mark box asking why the brood stays mild.') },
        options: [
          { text: q('Nhờ vỏ sáp ong ngăn kín hoàn toàn nên nóng lạnh ngoài trời không lọt vào', 'Because beeswax walls block all outdoor heat and cold completely') },
          { text: q('Nhờ cả đàn ong thợ cùng làm mát khi nóng và tự sưởi ấm khi lạnh', 'Because worker bees cool the nest in heat and warm it in cold') },
          { text: q('Nhờ riêng ong chúa to khoẻ toả nhiệt đều cho khắp cả tổ mỗi ngày', 'Because the big queen bee warms the entire nest all by herself') }
        ],
        answer: 1,
        reveal: q('Sáp ong chỉ cản nhiệt một phần, còn ong chúa chủ yếu đẻ trứng. Chính hàng nghìn ong thợ cùng nhau hạ nhiệt khi nắng gắt và giữ ấm lúc trời rét. Một con lẻ không làm nổi, nhưng cả đàn làm rất đều. Đàn ong làm việc ấy bằng cách nào?',
          'Wax blocks only part of the weather, and the queen mainly lays eggs. Thousands of worker bees cool the nest in harsh heat and warm it in cold weather. No lone bee could do this, yet the colony keeps it steady. How do they manage it?')
      },
      explore: {
        intro: q('Các mô hình thử ghi giả sử và dấu hiệu quan sát dưới đây giúp con khám phá tổ ong mật. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The test models marked supposed and the clues below let you explore a honeybee nest. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'b8-bee-nest/lab',
        tasks: [
          { id: 'b8ob-t1', auto: true, text: q('Mở Ổ con non nóng hơn hay mát hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the brood get hotter or cooler? Get 4 cases right on the first guess.') },
          { id: 'b8ob-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8ob-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao vẽ hoa lên vỏ thùng hay đổi tên đàn ong trong sổ không làm ổ con non nóng hơn hay mát hơn?', 'Answer for yourself, then tick: why does painting a flower on the box or renaming the colony in a notebook not change the brood temperature?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao tổ ong không quá nóng vào trưa nắng?', 'Why does a bee nest stay cool enough at noon?'),
            items: [
              { svg: figBrood, alt: altBrood,
                text: q('Trong tổ ong mật, ổ con non gồm ấu trùng và nhộng được giữ quanh 34–36 °C dù ngoài trời đổi thay.', 'Inside a honeybee nest, the brood of larvae and pupae stays around 34–36 °C despite outdoor weather.') },
              { svg: figHotCool, alt: altHotCool,
                text: q('Gặp trưa nắng, ong thợ đứng quạt cánh cho luồng khí chuyển động, nhiều con ra bám chùm ngoài cửa tổ.', 'In hot sun, worker bees fan wings to move air, while many cluster outside the door to clear space.') },
              { svg: figWaterEvap, alt: q('Bên trái là ong thợ bay lấy nước ở vũng nước. Mũi tên chỉ sang bên phải là giọt nước nhỏ rải trên bánh tổ đang bay hơi.', 'Left: a worker bee fetching water from a pool. An arrow points right to tiny water drops evaporating from the comb.'),
                text: q('Nhiều ong thợ bay lấy nước về rải giọt nhỏ lên bánh tổ; nước bay hơi giúp lấy bớt nhiệt ra ngoài.', 'Other workers fetch water and spread tiny drops on the comb; evaporating water carries heat away.') },
              { svg: figColonySize, alt: q('Bên trái chỉ có một con ong lẻ trên bánh tổ kèm dấu gạch chéo đỏ. Bên phải là cả đàn đông ong thợ chăm ổ kèm dấu tích xanh.', 'Left: one lone bee on comb with a red cross. Right: a large colony tending the brood with a green check.'),
                text: q('Một cá thể ong lẻ không làm nổi việc này; phải có cả đàn đông mới giữ ổn nhiệt độ ổ.', 'A lone bee cannot do this; only a large colony has enough workers to hold nest warmth steady.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Nhộng nóng quá mức 36 °C kéo dài có thể chết, còn lạnh lâu dưới 32 °C thì ong nở ra hay bị cánh nhăn, chân yếu.', 'Pupae kept above 36 °C for long can die, while chilling below 32 °C often leaves hatched bees with wrinkled wings and weak legs.') },
          { type: 'callout', kind: 'myth', text: q('Ong quạt cánh để làm khô mồ hôi trên thân? Không. Ong không đổ mồ hôi như người; chúng quạt để đẩy khí nóng và giúp giọt nước bay hơi.', 'Do bees fan wings to dry sweat? No. Bees do not sweat like humans; fanning pushes warm air out and helps water drops evaporate.') },
          {
            type: 'check',
            question: mc('b8ob-c1', 'explain',
              q('Giả sử trưa nắng gắt, khay nhộng để riêng trong hộp gỗ nóng tới 40 °C, còn nhộng trong tổ có đàn ong chỉ khoảng 35 °C. Vì sao khác nhau vậy?',
                'Suppose on a scorching noon, a lone brood frame in a wooden box reaches 40 °C, while brood inside a bee nest stays near 35 °C. Why are they different?'),
              [
                [q('Hộp gỗ ở ngoài không có lớp mật ngọt phủ kín lên từng ô nhộng', 'The lone wooden box lacks sweet honey sealing over every pupa'),
                  q('Mật ong có tự làm hạ nhiệt độ trong hộp gỗ từ 40 °C xuống 35 °C được không?', 'Can honey by itself drop the wooden box from 40 °C down to 35 °C?')],
                [q('Bản thân nhộng trong tổ tự toả hơi lạnh ra quanh chiếc bánh tổ', 'The pupae inside the nest give off cold air around the wax comb'),
                  q('Khay nhộng để riêng trong hộp gỗ cũng có nhộng, sao nhiệt độ ở đó vẫn vọt tới 40 °C?', 'The lone box held pupae too, yet why did it still heat all the way to 40 °C?')],
                [q('Ong thợ trong tổ đẩy gió, dùng nước bốc hơi và giãn bớt ra cửa', 'Worker bees move air, evaporate water and thin out to the door'),
                  q('Nhờ cả đàn chủ động quạt gió, rải nước bay hơi và giãn bớt ra ngoài nên ổ không bị quá nóng.', 'By actively fanning, evaporating water and moving outside, the colony stops the brood from overheating.'), true]
              ],
              q('Khay nhộng để riêng không có ong thợ chăm nên nóng lên theo vỏ hộp gỗ. Trong tổ sống, cả đàn cùng quạt gió, rải nước bay hơi và giãn ra cửa để giữ ổ quanh mức hợp.',
                'The lone frame had no worker bees, so it heated up with the wooden box. Inside a living nest, workers fan air, evaporate water and cluster outside to hold safe warmth.'),
              { svg: figC1, alt: q('Bên trái là khay nhộng để riêng trong hộp gỗ nóng 40 °C. Bên phải là tổ có đàn ong giữ ở 35 °C. Ở giữa là dấu hỏi.', 'Left: a lone brood frame in a wooden box at 40 °C. Right: a bee nest kept at 35 °C. A question mark sits between.') })
          },
          {
            type: 'chain',
            title: q('Trời lạnh, không ai chỉ huy và nghề gác kèo ong', 'Cold nights, no boss and U Minh rafter beekeeping'),
            items: [
              { svg: figColdWarm, alt: altColdWarm,
                text: q('Gặp lạnh, ong tụ sát phủ ổ non, co cơ bay trong ngực tạo hơi ấm trong khi cánh đứng im.', 'In cold weather, bees huddle over brood and work flight muscles to make warmth while wings stay still.') },
              { svg: figNoBoss, alt: altNoBoss,
                text: q('Không con nào ra lệnh, kể cả ong chúa; ong chúa chỉ đẻ trứng, còn mỗi ong thợ tự cảm nóng lạnh.', 'No bee gives orders, not even the queen; she lays eggs while each worker senses warmth and cold itself.') },
              { svg: figSmooth, alt: q('Ba bước nối mũi tên từ trái sang phải: nhiệt kế tăng dần từ ấm lên nóng và số ong quạt cánh tăng từ một lên hai rồi bốn con.', 'Three steps with arrows from left to right: as the thermometer rises, fanning bees increase from one to two to four.'),
                text: q('Con bắt đầu quạt sớm, con muộn hơn một chút; trời nóng dần thì ong quạt tăng dần, nhiệt ổ ít nhảy.', 'Some bees start fanning earlier and others later; as heat rises, more join in, keeping brood warmth smooth.') },
              { svg: figHumanCompare, alt: q('Bên trái là hình người với nhiệt kế đại diện thân nhiệt do cơ quan giữ. Bên phải là tổ ong với nhiệt kế do nhiều ong thợ giữ.', 'Left: a human figure with a thermometer held steady by organs. Right: a bee comb with a thermometer held steady by many workers.'),
                text: q('Giống thân nhiệt người, lệch mức hợp thì kéo về, nhưng ở tổ ong là hàng nghìn cá thể cùng làm.', 'Like human body warmth, a shift triggers a pull back—except thousands of separate bees do it instead of organs.') },
              { svg: figRafter, alt: q('Cây kèo gác nghiêng ở rừng tràm có tổ ong treo bên dưới: phần trên chứa mật, phần dưới là ổ con non có ong thợ bám.', 'A slanted rafter in melaleuca forest holding a hanging bee comb: honey on top, brood comb below with worker bees.'),
                text: q('Ở rừng U Minh (Cà Mau), thợ gác kèo ong chừa lại phần ổ con non để đàn ong ở lại.', 'In U Minh forest (Ca Mau), rafter beekeepers leave part of the brood comb so the colony stays.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Nghề gác kèo ong ở U Minh, Trần Văn Thời (Cà Mau) là Di sản văn hoá phi vật thể quốc gia cuối năm 2019; một tổ lấy được ba, bốn lần.', 'Rafter beekeeping in U Minh and Tran Van Thoi (Ca Mau) became national intangible heritage in late 2019; one nest yields three or four times.') },
          { type: 'callout', kind: 'myth', text: q('Trời càng nóng thì ong non càng mau lớn? Không. Nóng quá mức hợp kéo dài làm nhộng chết chứ không giúp ong lớn nhanh hơn.', 'Do warmer days always make bee brood grow faster? No. Staying too hot for long kills pupae instead of speeding growth.') },
          {
            type: 'check',
            question: mc('b8ob-c2', 'real-world',
              q('Giả sử đêm lạnh, bác nuôi ong nhìn qua ô kính thấy ong bám sát nhau trên ổ con non, ngực rung mà cánh gần như đứng yên. Đàn ong đang làm gì?',
                'Suppose on a cold night, a beekeeper peeks through glass and sees bees packed over brood, chests vibrating while wings stay nearly still. What are they doing?'),
              [
                [q('Rung cơ để sinh nhiệt, giữ ấm cho ổ con non', 'Vibrating muscles to make heat for the brood'),
                  q('Cơ bay ở ngực rung mạnh tại chỗ để toả hơi ấm, còn cánh gần như không đập.', 'Flight muscles vibrate in place to release warmth while the wings barely move.'), true],
                [q('Đang run rẩy vì sợ hãi có kẻ thù lại gần', 'Shivering out of fear of nearby enemies'),
                  q('Cả đàn bám kín ngay trên ổ con non giữa đêm lạnh là để đối phó với kẻ thù hay với cái lạnh?', 'Packing tightly over the brood on a cold night—are they reacting to a foe or to the cold?')],
                [q('Ngủ say rồi mơ thấy mình đang bay đi kiếm hoa', 'Sleeping deeply and dreaming of foraging'),
                  q('Hàng trăm con ong có cùng mơ giống hệt nhau đúng lúc trời chuyển lạnh không?', 'Would hundreds of bees all have the exact same dream right when the night turns cold?')],
                [q('Chuẩn bị cất cánh bay ra ngoài vườn tìm mật hoa', 'Getting ready to fly outside for flower nectar'),
                  q('Ong mật có bay đi kiếm hoa vào đêm lạnh không, và sao cánh chúng gần như đứng yên?', 'Do honeybees forage for flowers on a cold night, and why are their wings nearly still?')]
              ],
              q('Khi đêm lạnh, ong thợ tụ sát trên ổ con non và rung cơ bay trong ngực để sinh nhiệt mà cánh gần như đứng yên. Nhờ vậy ấu trùng và nhộng không bị lạnh.',
                'On a cold night, worker bees pack over the brood and vibrate flight muscles to generate heat while wings stay nearly still. That keeps larvae and pupae from chilling.'),
              { svg: figC2, alt: q('Đêm lạnh có trăng khuyết, nhìn qua ô kính thấy đàn ong bám sát nhau trên ổ con non, bên phải là khung dấu hỏi.', 'On a cold night with a crescent moon, bees pack over the brood comb behind glass, with a question mark box on the right.') })
          },
          { type: 'callout', kind: 'warning', text: q('Thấy tổ ong thì đứng xa, không chọc hay ném, báo người lớn. Bị đốt thì chạy xa và báo người lớn ngay; khó thở, choáng thì gọi 115.', 'Keep far from bee nests, never poke or throw things, and tell an adult. If stung, run away and tell an adult at once; if breathless or dizzy, adults call 115.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bên trái là tổ ong trời nóng quạt cánh, rải nước. Bên phải là tổ ong đêm lạnh tụ sát toả ấm, kèm bốn ý tóm tắt.', 'Left: honeybee nest cooling with fanning and water in heat. Right: bees huddling for warmth at night, with four summary points.') },
        keyPoints: [
          { svg: figBrood, alt: altBrood, text: q('Đàn ong giữ ổ con non quanh 34–36 °C dù trời đổi.', 'A honeybee colony keeps its brood around 34–36 °C despite weather.') },
          { svg: figHotCool, alt: altHotCool, text: q('Trời nóng: quạt cánh, rải giọt nước bay hơi, bám ngoài cửa.', 'In heat: fan wings, evaporate water drops, cluster outside the door.') },
          { svg: figColdWarm, alt: altColdWarm, text: q('Trời lạnh: tụ sát phủ ổ, rung cơ ngực tạo ấm.', 'In cold: huddle over brood and work chest muscles for warmth.') },
          { svg: figNoBoss, alt: altNoBoss, text: q('Không ai ra lệnh; mỗi con cảm nóng lạnh khác nhau một chút.', 'No bee leads; each worker senses heat a little differently.') }
        ],
        links: [
          { lesson: 'b8-homeostasis', note: q('Bài này mở rộng bài Điều hoà môi trường trong của cơ thể người: cơ thể và tổ ong đều kéo về mức hợp khi bị lệch.', 'Extends Homeostasis: both the human body and a bee nest pull back toward a safe range when shifted.') },
          { lesson: 'b8-populations-communities', note: q('Nối tới bài Quần thể và quần xã sinh vật: đàn ong phải đủ đông cá thể mới giữ nổi nhiệt độ ổ trước thời tiết.', 'Links to Populations and communities: a colony needs enough individuals to hold nest warmth against weather.') }
        ]
      },
      practice: {
        questions: [
          mc('b8ob-p1', 'connect',
            q('Nối với bài Cân bằng môi trường trong của cơ thể người. Cách cơ thể người giữ thân nhiệt và cách đàn ong giữ ổ con non giống nhau ở điểm nào?',
              'Link to Homeostasis. What do the way a human body holds its temperature and the way a honeybee colony holds brood warmth have in common?'),
            [
              [q('Cả hai đều có một bộ não chung gửi lệnh tới từng bộ phận', 'Both use one central brain sending orders to every part'),
                q('Trong tổ ong mật có con nào đóng vai bộ não ra lệnh cho cả đàn không?', 'Does any single bee act like a central brain giving orders to the whole nest?')],
              [q('Khi lệch khỏi mức hợp thì có phản ứng kéo nhiệt độ trở lại', 'When temperature drifts off target, responses pull it back'),
                q('Nóng quá thì làm mát, lạnh quá thì sinh nhiệt để kéo về mức hợp; chỉ khác là người dùng cơ quan còn ong dùng cả đàn.', 'Too hot brings cooling and too cold brings warming; humans use organs while honeybees use thousands of workers.'), true],
              [q('Cả hai đều tiết mồ hôi lên bề mặt ngoài để làm mát khi nóng', 'Both release sweat onto an outer surface to cool down in heat'),
                q('Con ong có tuyến mồ hôi như da người không, hay chúng lấy nước từ ngoài về?', 'Do honeybees have sweat glands like human skin, or do they fetch water from outside?')],
              [q('Cả hai đều giữ nhiệt độ đứng yên ở đúng một con số duy nhất', 'Both hold temperature frozen at one single unchanging number'),
                q('Thân nhiệt người hay nhiệt độ ổ ong đứng im một số hay dao động trong một khoảng hẹp?', 'Does body or brood warmth stay at one exact number, or stay within a narrow range?')]
            ],
            q('Cơ thể người và đàn ong đều giữ cân bằng bằng cách tạo phản ứng ngược lại khi nhiệt độ lệch khỏi mức hợp. Điểm khác là trong người là các cơ quan phối hợp, còn ở tổ ong là hàng nghìn cá thể cùng làm.',
              'Both the human body and a bee colony keep balance by triggering opposite responses when warmth drifts. The difference is organs working inside one body versus thousands of individual bees.'),
            { svg: figP1, alt: q('Bên trái là hình người có nhiệt kế đặt cạnh tổ ong mật, mũi tên chỉ sang khung dấu hỏi giống nhau ở điểm nào.', 'Left: a human figure with a thermometer beside a honeybee nest, with an arrow pointing to a question mark asking what they share.') }),
          mc('b8ob-p2', 'find-error',
            q('Bạn Lan nói: “Chắc ong chúa đo nhiệt độ trong tổ rồi ra lệnh cho cả đàn ong thợ cùng quạt cánh.” Bạn Lan nhầm ở đâu?',
              'Lan says: “The queen bee must measure the nest temperature and order all the workers to fan their wings.” Where is Lan wrong?'),
            [
              [q('Ong chúa chỉ ra lệnh vào ban đêm, còn trưa nắng thì ong đực chỉ huy', 'The queen gives orders at night, while drones lead at noon'),
                q('Trong tổ ong mật có con nào làm nhiệm vụ chỉ huy công việc của cả đàn không?', 'Does any bee in a honeybee colony act as a boss directing the others?')],
              [q('Ong chúa không đo được nhiệt độ nhưng vẫn gõ cánh gọi từng con quạt', 'The queen cannot sense heat yet still taps wings to call fanners'),
                q('Nếu ong chúa không đo được nóng lạnh thì làm sao biết lúc nào cần quạt hay dừng?', 'If the queen does not measure heat, how could she tell others when to fan or stop?')],
              [q('Cả đàn chẳng con nào quạt cánh mà chỉ chờ gió trời thổi qua cửa tổ', 'No bee fans wings at all; the colony just waits for outdoor wind'),
                q('Vào trưa nắng lặng gió, ong thợ đứng ở cửa tổ đang làm động tác gì?', 'On a still hot noon, what are worker bees standing at the entrance doing?')],
              [q('Ong chúa lo đẻ trứng, không chỉ huy; từng con tự cảm nóng rồi quạt', 'The queen lays eggs, not orders; each worker feels heat itself'),
                q('Trong tổ không có người chỉ huy; từng con ong thợ tự cảm thấy nóng và bắt đầu quạt.', 'There is no boss in the hive; each worker feels the warmth on its own and starts fanning.'), true]
            ],
            q('Tên gọi “ong chúa” dễ khiến ta tưởng nó chỉ huy đàn, nhưng thật ra ong chúa chuyên đẻ trứng. Mỗi con ong thợ tự cảm nhận nóng lạnh quanh mình rồi tự quạt hay sưởi.',
              'The name “queen” sounds like a boss, yet she focuses on laying eggs. Each worker senses local warmth or chill on its own and decides whether to fan or heat.'),
            { svg: figP2, alt: q('Ong chúa đội vương miện đứng cạnh ba con ong thợ, bên phải là khung dấu hỏi ong chúa có ra lệnh quạt không.', 'A crowned queen bee next to three workers, with a question mark box asking whether the queen orders fanning.') }),
          mc('b8ob-p3', 'what-if',
            q('Giả sử mọi con ong thợ trong đàn đều bắt đầu quạt ở đúng cùng một mức nóng và cùng dừng ngay ở mức ấy. Nhiệt độ ổ con non sẽ ra sao?',
              'Suppose every worker bee in the colony starts fanning at the exact same heat level and stops together right there. What happens to brood temperature?'),
            [
              [q('Dễ lúc quá nóng lúc nguội quá, lên xuống mạnh hơn bình thường', 'It swings up and down harder, alternating too hot and too cool'),
                q('Cả đàn cùng bật quạt rồi cùng tắt một lúc khiến nhiệt độ ổ giật lên giật xuống.', 'All bees switching on and off at once makes brood temperature jump up and down.'), true],
              [q('Giữ phẳng đều hơn hẳn vì cả đàn cùng quạt và cùng nghỉ một nhịp', 'It stays much flatter because the whole colony switches as one'),
                q('Giống chiếc quạt khổng lồ cứ bật hết cỡ rồi tắt hẳn cùng lúc, nhiệt độ phòng có êm hơn không?', 'Like a giant fan switching from full blast to off all at once, would the room stay smoother?')],
              [q('Tăng mãi không hạ vì cánh quạt vướng nhau làm mất luồng gió', 'It rises without stopping because fanning wings block each other'),
                q('Khi cả đàn cùng quạt mạnh, luồng gió vẫn làm tổ nguội đi. Điều gì xảy ra ngay khi cả đàn dừng hẳn?', 'When all bees fan together, air still cools the nest. What happens right after they all stop?')],
              [q('Không đổi chút nào so với đàn thật vì tổng số con ong vẫn như cũ', 'It changes nothing at all since the total bee count is the same'),
                q('Số ong như nhau, nhưng tăng dần từng nhóm nhỏ khác gì với bật hết cả đàn cùng một lúc?', 'The bee count is the same, yet how does adding bees gradually differ from switching all on at once?')]
            ],
            q('Ở đàn ong thật, mức nóng khiến mỗi con bắt đầu quạt hơi khác nhau nên số ong quạt tăng giảm dần đều. Nếu mọi con bật tắt cùng một lúc, tổ dễ bị giật qua lại giữa quá nóng và quá nguội.',
              'In real colonies, each bee starts fanning at a slightly different heat level, so cooling ramps smoothly. If all switched on and off together, brood warmth would swing between too hot and too cool.'),
            { svg: figP3, alt: q('Nhiệt kế chỉ đúng một vạch ngang với năm con ong cùng quạt một lúc, bên phải là khung dấu hỏi.', 'A thermometer marked at one single level with five bees all fanning together, with a question mark box on the right.') }),
          {
            id: 'b8ob-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một ngày nóng, đàn ong cần 200 ml nước để làm mát. Mỗi chuyến một con mang về 0,04 ml, và mỗi con bay 50 chuyến trong ngày. Cần bao nhiêu con đi lấy nước?',
              'Suppose on a hot day a colony needs 200 ml of water for cooling. Each bee carries 0.04 ml per trip and makes 50 trips a day. How many water-fetching bees are needed?'),
            figure: { svg: figP4, alt: q('Ba ô số liệu giả sử: cần 200 ml, 0,04 ml mỗi lần và 50 chuyến, cùng ô dấu hỏi cần bao nhiêu con ong.', 'Three supposed data tiles: 200 ml needed, 0.04 ml per trip and 50 trips, plus a question mark asking how many bees.') },
            answer: 100, tolerance: 0, unit: q('con', 'bees'),
            commonErrors: [
              { value: 5000, feedback: q('5 000 mới là tổng số chuyến bay cần có. Mỗi con bay 50 chuyến thì cần mấy con?', '5,000 is the total number of trips needed. If each bee flies 50 trips, how many bees is that?') },
              { value: 4, feedback: q('Con đã lấy 200 chia cho 50, quên lượng nước 0,04 ml mỗi chuyến rồi. Mỗi con một ngày mang về được bao nhiêu ml?', 'You divided 200 by 50 and skipped the 0.04 ml carried per trip. How many ml does one bee bring in a day?') },
              { value: 400, feedback: q('Con đã tính lượng nước một con mang về mỗi ngày rồi đem nhân với 200 thay vì chia. Phải chia tổng lượng nước cho phần của mỗi con nhé.', 'You found one bee’s daily water and multiplied by 200 instead of dividing. Divide total water by one bee’s daily haul.') }
            ],
            wrongFeedback: q('Con đã tính xem một con ong bay 50 chuyến mang về bao nhiêu ml nước, hoặc cả đàn cần tổng mấy chuyến chưa?', 'Have you found how many ml one bee brings in 50 trips, or the total number of trips the colony needs?'),
            hint: q('Một con mang về 0,04 ml mỗi chuyến và bay 50 chuyến thì cả ngày được mấy ml, rồi làm phép tính gì với 200 ml?', 'With 0.04 ml per trip and 50 trips, how many ml does one bee carry a day, and what do you do with 200 ml?'),
            explain: q('Tổng số chuyến cần bay là 200 : 0,04 = 5 000 chuyến. Mỗi con bay 50 chuyến trong ngày nên cần 5 000 : 50 = 100 con ong đi lấy nước.',
              'Total trips needed are 200 / 0.04 = 5,000 trips. At 50 trips per bee each day, the colony needs 5,000 / 50 = 100 water-fetching bees.')
          },
          {
            id: 'b8ob-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm diễn biến sau theo đúng trình tự khi tổ ong mật đối phó với trưa nắng gắt.',
              'Put these five events in the right order as a honeybee nest handles a scorching noon.'),
            figure: { svg: figP5, alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối bằng mũi tên, trên ô 1 có mặt trời và trên ô 5 có ô bánh tổ.', 'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows, with a sun above box 1 and a wax cell above box 5.') },
            items: [
              { text: q('Nắng trưa chiếu mạnh làm không khí trong tổ ong nóng dần lên', 'Strong midday sun warms the air inside the honeybee nest') },
              { text: q('Vài ong thợ bắt đầu đứng quạt cánh ngay khi tổ hơi nóng', 'A few worker bees start fanning as soon as warmth rises') },
              { text: q('Tổ vẫn nóng thêm nên nhiều ong thợ khác cùng vào quạt cánh', 'Heat keeps climbing, so many more workers join the fanning') },
              { text: q('Quạt gió chưa đủ dịu, ong lấy nước rải lên bánh tổ cho bay hơi', 'Fanning is not enough, so bees spread water on the comb to evaporate') },
              { text: q('Ổ con non dịu về mức hợp, số ong đứng quạt giảm dần', 'Brood warmth settles back to normal, and fewer bees keep fanning') }
            ],
            wrongFeedback: q('Con xem diễn biến nào xảy ra khi tổ mới hơi nóng, khi nóng thêm nữa và khi ổ đã dịu lại.', 'Check which step happens as the nest first warms, as heat climbs further, and once the brood cools back.'),
            hint: q('Tổ nóng lên trước hay ong quạt trước, và khi nào số ong quạt mới giảm dần?', 'Does the nest warm up before bees fan, and when do the fanning bees start to drop off?'),
            explain: q('Nắng làm tổ nóng dần khiến vài con bắt đầu quạt trước, nóng thêm thì nhiều con cùng quạt. Khi quạt chưa đủ dịu, ong rải nước bay hơi để hạ nhiệt, tới khi ổ về mức hợp thì số ong quạt giảm dần.',
              'Sun heats the nest so a few bees fan first, then many more join as heat rises. When fanning is not enough, bees spread water to evaporate, and once brood warmth returns to normal, fewer bees keep fanning.')
          },
          mc('b8ob-p6', 'real-world',
            q('Bảng ghi nhiệt độ ổ con non bốn đàn ong (giả sử) lúc trưa và gần sáng. Quy tắc giả sử: ổ hợp khi cả hai lúc từ 33 °C tới 36 °C. Đàn nào giữ ổ tốt?',
              'The table shows brood temperatures for four supposed colonies at noon and near dawn. Supposed rule: safe if both lie from 33 °C to 36 °C. Which colony keeps its brood well?'),
            [
              [q('Đàn A, vì gần sáng ấm nhất nên nhộng chắc chắn đủ ấm', 'Colony A, as its warmest dawn surely keeps pupae warm'),
                q('Gần sáng đàn A đạt 34 °C, nhưng lúc trưa nhiệt độ 38 °C có nằm trong mức 33–36 °C không?', 'Colony A is 34 °C near dawn, yet does its 38 °C noon fit inside 33–36 °C?')],
              [q('Đàn C, vì buổi trưa rất hợp nên chắc cả ngày đều hợp', 'Colony C, as its safe noon means the whole day is safe'),
                q('Lúc trưa đàn C đạt 35,5 °C, nhưng nhìn sang cột gần sáng xem 29 °C là hợp hay quá lạnh?', 'Colony C hits 35.5 °C at noon, yet check the dawn column—is 29 °C safe or too cold?')],
              [q('Đàn B, vì cả lúc trưa lẫn gần sáng đều trong mức hợp', 'Colony B, as both noon and dawn stay inside the range'),
                q('Đàn B đo được 35 °C lúc trưa và 33,5 °C lúc gần sáng, cả hai đều nằm trong khoảng hợp.', 'Colony B reads 35 °C at noon and 33.5 °C near dawn, so both sit inside the safe range.'), true],
              [q('Đàn D, vì chênh lệch lớn chứng tỏ đàn ong làm việc nhiều', 'Colony D, as a big gap proves the bees work extra hard'),
                q('Đàn D trưa lên tới 39 °C còn gần sáng tụt xuống 27 °C. Nhiệt độ nhảy mạnh như vậy có giữ được ổ không?', 'Colony D hits 39 °C at noon and drops to 27 °C near dawn. Does such a wide swing protect brood?')]
            ],
            q('Cần kiểm cả hai thời điểm. Đàn A nóng quá lúc trưa (38 °C), đàn C lạnh quá lúc gần sáng (29 °C), đàn D lệch cả hai lúc; chỉ đàn B (35 °C và 33,5 °C) nằm gọn trong khoảng 33–36 °C.',
              'Both times must stay in range. Colony A overheats at noon (38 °C), C chills near dawn (29 °C), and D fails both; only B (35 °C and 33.5 °C) stays inside 33–36 °C.'),
            { svg: figP6, alt: q('Bảng bốn đàn ong giả sử: A 38 °C và 34 °C; B 35 °C và 33,5 °C; C 35,5 °C và 29 °C; D 39 °C và 27 °C.', 'Table of four supposed colonies: A 38 °C and 34 °C; B 35 °C and 33.5 °C; C 35.5 °C and 29 °C; D 39 °C and 27 °C.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế về chăm thùng ong mùa nắng, nghề gác kèo ong và giải thích cho bạn bè. Các tình huống và tên người đều là giả sử.',
          'Three real-world situations on hives in summer heat, rafter beekeeping and explaining bees to a friend. All situations and names are made up.'),
        questions: [
          mc('b8ob-a1', 'real-world',
            q('Giả sử nhà bác Tư nuôi ong, mùa nóng thùng ong phơi nắng giữa sân, ong bám kín ngoài cửa thùng. Bác Tư nên làm gì để giúp đàn ong?',
              'Suppose Uncle Tu keeps bees; in hot summer his hive sits in full sun and bees cluster outside the door. What should Uncle Tu do to help?'),
            [
              [q('Bịt kín cửa thùng lại để hơi nóng ngoài sân không tràn vào trong', 'Seal the hive entrance shut so hot yard air cannot get inside'),
                q('Bịt kín cửa thùng thì luồng gió ong quạt có thoát ra được không, và ong bay đi lấy nước bằng lối nào?', 'If the door is sealed, can fanned warm air escape, and how would bees fly out for water?')],
              [q('Phủ chăn dày trùm kín thùng để cản nắng chiếu thẳng vào gỗ', 'Wrap a thick blanket over the hive to block direct sunlight'),
                q('Trùm chăn kín quanh thùng giữ nhiệt ở lại hay giúp thùng thoáng gió?', 'Does wrapping a thick blanket around a hive let heat escape or trap heat inside?')],
              [q('Bắt bớt nửa đàn sang thùng khác cho trong thùng rộng rãi bớt nóng', 'Remove half the colony so the hive feels less crowded and hot'),
                q('Mất nửa số ong thợ thì đàn còn đủ con vừa quạt gió vừa đi lấy nước về làm mát không?', 'With half its workers gone, would the colony have enough bees to fan and fetch water?')],
              [q('Che bóng mát cho thùng và đặt khay nước có đá cuội cho ong đậu', 'Shade the hive and set a water tray with pebbles for landing'),
                q('Bóng mát giảm nắng chiếu vào thùng, còn khay nước có đá cuội giúp ong dễ lấy nước về làm mát mà không bị đuối.', 'Shade cuts direct sun heat, and pebbles in a water tray let workers safely fetch water for cooling.'), true]
            ],
            q('Ong bám thành chùm ngoài cửa thùng là dấu hiệu tổ đang rất nóng. Dời hoặc che bóng mát cho thùng và đặt khay nước có đá cuội giúp giảm nắng trực tiếp và giúp ong lấy nước thuận tiện hơn.',
              'Bees clustering outside the entrance show the hive is very hot. Moving or shading the hive and offering a pebble-filled water tray cuts sun heat and helps workers collect cooling water.'),
            { svg: figA1, alt: q('Thùng ong phơi giữa trưa nắng có nhiều ong bám kín ngoài cửa thùng, bên phải là khung dấu hỏi nên làm gì.', 'A wooden hive in scorching sun with bees clustering outside the entrance, and a question mark box on the right.') }),
          mc('b8ob-a2', 'real-world',
            q('Giả sử có người muốn cắt sạch cả tổ ong rừng để lấy nhiều mật hơn. Người thợ gác kèo ở U Minh khuyên chỉ lấy phần mật, chừa phần có ong non. Vì sao lời khuyên này hợp lí?',
              'Suppose someone wants to cut an entire wild bee comb for more honey. A U Minh rafter beekeeper advises taking only the honey and leaving the brood. Why is this sensible?'),
            [
              [q('Phần ổ có ong non rất cứng nên dao sắc cũng không thể cắt nổi', 'The brood comb is too hard for even a sharp knife to cut'),
                q('Cả bánh tổ đều làm từ sáp ong mềm. Lí do chừa ổ con non nằm ở đàn ong hay ở độ cứng của sáp?', 'The whole comb is made of soft beeswax. Is leaving brood about wax hardness or about the colony?')],
              [q('Còn ong non và ong thợ thì đàn còn đủ con giữ tổ và làm mật tiếp', 'Leaving brood and workers keeps enough bees to hold the nest'),
                q('Chừa lại phần ổ con non giúp đàn ong ở lại, nuôi lớn thế hệ mới và tiếp tục tạo mật cho những lần sau.', 'Leaving the brood comb lets the colony stay, raise new workers and keep making honey later.'), true],
              [q('Phần ổ con non chứa chất độc dễ làm hỏng hết phần mật vừa lấy', 'Brood comb holds poison that spoils all the harvested honey'),
                q('Phần ổ con non chỉ chứa ấu trùng và nhộng ong. Nếu cắt bỏ sạch cả ổ thì chuyện gì xảy ra với đàn ong?', 'The brood comb holds larvae and pupae. If the whole nest is taken, what happens to the colony?')],
              [q('Cắt sạch tổ thì cây tràm ở rừng U Minh sẽ ngừng nở hoa ngay lập tức', 'Cutting the whole comb makes U Minh melaleuca trees stop blooming'),
                q('Cây tràm vẫn nở hoa theo mùa; điều chịu ảnh hưởng trực tiếp ngay lúc đó là đàn ong hay tán cây?', 'Melaleuca trees still bloom by season; what is harmed right away—the colony or the tree canopy?')]
            ],
            q('Nghề gác kèo ong ở U Minh chỉ cắt phần chứa mật và chừa lại phần tàng ong có con non. Nhờ còn đủ ong thợ và lứa ong mới sắp nở, đàn ở lại giữ ổn định tổ và cho thu mật thêm nhiều lần.',
              'U Minh rafter beekeeping takes only the honey section and leaves part of the brood comb. With enough workers and emerging brood, the colony stays to regulate the nest and yields honey again.'),
            { svg: figA2, alt: q('Tổ ong treo dưới cây kèo nghiêng có phần mật bên trên và phần ổ con non bên dưới, bên phải là khung dấu hỏi.', 'A bee comb hanging from a slanted rafter with honey on top and brood below, plus a question mark box on the right.') }),
          {
            id: 'b8ob-a3', type: 'open', kind: 'explain',
            prompt: q('Nghe con kể chuyện tổ ong mật, một bạn thắc mắc: “Không có ai chỉ huy thì làm sao cả nghìn con ong lại làm đúng việc để giữ ổ ấm vừa phải được?” Con trả lời bạn thế nào?',
              'Hearing about honeybees, a friend asks: “With no boss in charge, how can thousands of bees do the right jobs to keep the brood just warm enough?” How do you answer?'),
            figure: { svg: figA3, alt: q('Bên trái là thùng ong với ba con ong mật bay quanh, bên phải là khung dấu hỏi không chỉ huy mà sao vẫn ổn.', 'Left: a hive with three honeybees around it; right: a question mark box asking how it stays steady with no boss.') },
            points: [
              q('Không ai ra lệnh, kể cả ong chúa; mỗi ong thợ tự cảm nhận nóng lạnh quanh mình.', 'No bee gives orders, not even the queen; each worker senses warmth and cold itself.'),
              q('Nóng thì quạt cánh, rải nước bay hơi, ra cửa tổ; lạnh thì tụ sát rung cơ ngực.', 'In heat they fan, spread water and move out; in cold they huddle and vibrate muscles.'),
              q('Mỗi con bắt đầu quạt ở mức nóng hơi khác nhau nên số ong quạt tăng giảm dần đều.', 'Each bee starts fanning at a slightly different heat, so cooling adjusts smoothly.')
            ],
            model: q('Trong tổ không có ai chỉ huy đâu, ong chúa chỉ đẻ trứng thôi. Mỗi ong thợ tự thấy nóng lạnh quanh mình: nóng thì quạt cánh, rải giọt nước bay hơi, ra cửa tổ; lạnh thì tụ lại rung cơ ngực. Mỗi con bắt đầu quạt ở mức hơi khác nhau nên cả đàn chỉnh nhiệt rất êm.',
              'There’s no boss in the hive; the queen just lays eggs. Each worker feels local heat or cold: fanning, spreading water drops and moving out when hot, or huddling and vibrating chest muscles when cold. Each starts at a slightly different level, so nest warmth adjusts smoothly.'),
            explain: q('Đàn ong giữ được ổ con non ổn định mà không cần chỉ huy nhờ mỗi cá thể tự phản ứng với nóng lạnh xung quanh. Do mức nóng khiến từng con bắt đầu quạt hơi khác nhau, phản ứng của cả đàn tăng giảm đều và ít dao động mạnh.',
              'A colony holds steady brood warmth without a boss because each worker reacts to local temperature. Since workers start fanning at slightly different levels, the colony’s response ramps smoothly with small swings.')
          }
        ],
        mission: q('Không lại gần tổ ong. Nhờ người lớn rót nước ấm vừa tay như nhau vào hai cốc nhựa giống nhau, bọc ngoài mỗi cốc một tờ khăn giấy: một khăn thấm ướt, một khăn để khô. Dùng tờ bìa quạt đều cả hai cốc trong 10 phút, rồi sờ ngoài cốc ghi xem cốc nào nguội hơn và viết một câu: việc này giống ong làm gì.',
          'Stay away from bee nests. Ask an adult to pour equal hand-warm water into two matching plastic cups, and wrap a paper towel around each: wet one towel and keep the other dry. Fan both evenly with cardboard for 10 minutes, feel the outsides to note which cooled faster, and write one sentence on how this matches what bees do.')
      },
      review: {
        cards: [
          { id: 'b8ob-r1', front: q('Ổ con non trong tổ ong mật được giữ khoảng bao nhiêu độ, và điều gì xảy ra nếu lệch lâu?', 'Around what temperature is honeybee brood kept, and what happens if it drifts for long?'),
            back: q('Khoảng 33–36 °C (thường quanh 34–36 °C). Nếu nhộng ở lâu dưới 32 °C thì ong nở ra hay bị cánh nhăn, chân yếu; còn nóng kéo dài trên 36 °C thì nhộng chết.', 'About 33–36 °C (often 34–36 °C). Chilling pupae below 32 °C for long causes wrinkled wings and weak legs; lasting heat above 36 °C kills pupae.') },
          { id: 'b8ob-r2', front: q('Đàn ong mật làm mát tổ khi trời nắng và sưởi ấm ổ con non khi trời lạnh bằng cách nào?', 'How does a honeybee colony cool the nest in heat and warm the brood in cold?'),
            back: q('Trời nóng: ong thợ quạt cánh, lấy nước rải giọt nhỏ lên bánh tổ cho bay hơi, nhiều con bám chùm ngoài cửa tổ. Trời lạnh: ong tụ sát phủ ổ và rung cơ ngực (cơ bay) trong khi cánh gần như đứng yên.', 'In heat: workers fan wings, spread water drops on the comb to evaporate, and cluster outside. In cold: bees huddle over brood and vibrate flight muscles while wings stay nearly still.') },
          { id: 'b8ob-r3', front: q('Có phải ong chúa ra lệnh cho cả đàn điều hoà nhiệt độ tổ không? Vì sao nhiệt độ ổ ít nhảy mạnh?', 'Does the queen order the colony to regulate nest warmth? Why does brood temperature stay smooth?'),
            back: q('Không, ong chúa chủ yếu đẻ trứng. Mỗi ong thợ tự cảm nóng lạnh và bắt đầu quạt ở mức hơi khác nhau, nên số ong quạt tăng giảm dần đều chứ không bật tắt cùng lúc.', 'No, the queen mainly lays eggs. Each worker senses local warmth and starts fanning at a slightly different level, so fanning ramps up and down smoothly instead of switching all at once.') },
          { id: 'b8ob-r4', front: q('Cách đàn ong giữ nhiệt độ ổ giống và khác thân nhiệt người ở điểm nào, và nghề gác kèo ong U Minh giữ đàn ra sao?', 'How is bee nest regulation like and unlike human body warmth, and how does U Minh rafter beekeeping keep colonies?'),
            back: q('Giống nhau là lệch khỏi mức hợp thì có phản ứng kéo về; khác ở chỗ trong người là các cơ quan, còn tổ ong là hàng nghìn cá thể. Nghề gác kèo ong ở U Minh (Cà Mau) chỉ cắt phần mật, chừa phần ổ con non để đàn ở lại.', 'Both pull temperature back when it drifts, using organs in humans versus thousands of individuals in a hive. Rafter beekeeping in U Minh (Ca Mau) takes only honey and leaves part of the brood comb so the colony stays.') },
          { id: 'b8ob-r5', front: q('Khi thấy tổ ong hoặc không may bị ong đốt, con cần làm gì để an toàn?', 'What safety steps should you follow if you spot a bee nest or get stung?'),
            back: q('Thấy tổ ong thì đứng xa, không chọc, không ném và báo người lớn. Bị đốt thì chạy ra xa rồi báo người lớn ngay; nếu thấy khó thở hoặc choáng thì người lớn gọi 115.', 'Keep far from nests, never poke or throw anything, and tell an adult. If stung, run away and tell an adult at once; if breathless or dizzy, adults call 115.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
