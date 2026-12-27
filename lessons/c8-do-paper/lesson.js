/* Lesson: c8-do-paper — Vì sao vỏ cây dó nấu với nước vôi lại thành giấy bền trăm năm? /
 * How does bark cooked in limewater become lasting paper?:
 * vì sao vỏ cây dó có sợi cellulose dài, dai bị các chất gắn (pectin, một phần lignin) dán chặt;
 * vì sao ngâm rồi nấu với nước vôi Ca(OH)₂ (tính base) làm phân huỷ, hoà tan chất gắn trong khi
 * sợi cellulose bền hơn nên phần lớn còn lại (biến đổi hoá học); vì sao phải rửa sạch vôi và chất
 * đã tan, nhặt vỏ đen, giã cho sợi tơi không cắt vụn, hoà vào bể có nhựa cây mò để nước sánh và
 * sợi trải đều, seo bằng liềm, ép và làm khô thì các sợi áp sát, bám vào nhau (biến đổi vật lí);
 * vì sao giấy bền lâu nhờ sợi dài, ít lignin, không có acid, còn acid gặp hơi ẩm cắt dần chuỗi
 * cellulose làm giấy vàng, giòn (báo in bột gỗ còn nhiều lignin mau ố giòn); đọc bảng thử giấy,
 * tính lượng vỏ dó, chọn cách bảo quản sách cũ và nguyên tắc an toàn quanh vôi, nước vôi, nồi sôi
 * (bài mở rộng của phần Base, thang pH và Phản ứng hoá học, KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Bảo tàng Văn học Việt Nam, 04/08/2023,
 *   https://baotangvanhoc.vn/hien-vat-hinh-anh/hien-vat-len-tieng/nghe-lam-giay-do-o-viet-nam/ [trích]:
 *   vỏ ngâm nước sạch, ngâm nước vôi loãng, muối vôi khoảng một ngày, rửa sạch vôi, đồ trong vạc;
 *   nước seo pha nhựa cây mò; liềm seo; sợi bám chồng chéo nhau thành tờ.
 * - Craft Link,
 *   https://craftlink.com.vn/vi/nghe-lam-giay-do-thon-duong-o-xa-phong-khe-bac-ninh/ [trích]:
 *   ngâm nước, rồi nước vôi, luộc 15–20 tiếng; rũ vôi, ngâm thêm 10 ngày; giã 3–5 tiếng;
 *   nhựa mò ngăn các tờ dính nhau.
 * - VOV, 14/03/2026,
 *   https://vov.vn/van-hoa/giay-do-tinh-hoa-tu-lang-nghe-xua-post1275346.vov [trích]:
 *   ngâm vài ba ngày, cho vôi, nấu 1–2 ngày, rửa sạch vôi, nhặt bỏ phần đen; giấy có thể giữ cả
 *   trăm năm; Dương Ổ (Bắc Ninh).
 * - Mizumura và cộng sự (Icon, Anh), Japanese paper,
 *   https://www.icon.org.uk/static/90d39d99-0aa5-426e-b5c4c1d53dd9793c/MizimuraHistory-of-Japanese-paper.pdf [trích]:
 *   nấu kiềm làm nhiều chất không phải cellulose (hemicellulose, lignin, pectin) tan ra; vôi tôi là
 *   kiềm vừa; xút mạnh nhất, hại sợi nhất.
 * - Inaba và cộng sự, 2002,
 *   https://www.degruyterbrill.com/document/doi/10.1515/REST.2002.133/html [trích]:
 *   kiềm nhẹ như tro, soda cho giấy bền hơn xút và vôi (vì vậy bài không viết vôi là cách tốt nhất).
 * - Thư viện Quốc hội Mỹ,
 *   https://wwws.loc.gov/preservation/care/deterioratebrochure.html [trích]:
 *   acid gặp ẩm cắt chuỗi cellulose; sợi dài thì giấy bền dai hơn; giấy báo còn lignin mau hỏng;
 *   cất nơi mát, khô; giấy tốt giữ được hàng trăm năm.
 *
 * Lưu ý số liệu và phạm vi: các nơi ghi thời gian ngâm, nấu khác nhau nên bài chỉ nói "nấu khoảng
 * một ngày", "mỗi làng một khác". Không đề cập liên kết hydrogen, không khẳng định nhựa mò tạo độ
 * dai. Mọi con số bài tính, bảng thử bốn loại giấy và tình huống trong trò chơi, bài tập đều là
 * giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-do-paper/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, sheet = D.sheet, brittleSheet = D.brittleSheet,
    boilPot = D.boilPot, flame = D.flame, tub = D.tub, litmus = D.litmus,
    screenFrame = D.screenFrame, sun = D.sun, checkMark = D.checkMark, crossMark = D.crossMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    LINE = '#334155', SURF = '#0284c7', WATER = '#bae6fd', LIME_W = '#dbeafe',
    VAT_W = '#e0f2fe', AMBER = '#d97706', SLATE = '#64748b', PURPLE = '#7c3aed',
    BARK = '#854d0e', DARK_BARK = '#451a03', PAPER = '#fefce8', OLD_PAPER = '#fde68a',
    FIBRE = '#ca8a04', BINDER = '#b45309', WOOD = '#92400e';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|L|mL|mm|cm|m|%|°C|phút|giờ|ngày|tuần|tháng|năm)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (g|kg|L|mL|mm|cm|m|%|°C|minutes?|hours?|days?|weeks?|months?|years?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: wet pulp lifted on screen without glue -> dried result ? ---------- */
  var figHook = card(
    screenFrame(38, 56, 112, 74) +
    rect(48, 66, 92, 54, PAPER, AMBER, 1.8, 4) +
    path('M58,82 Q94,74 130,86 M60,104 Q96,112 128,100', FIBRE, 2, ' stroke-linecap="round"') +
    dot(68, 146, 4, SURF) + dot(94, 154, 4, SURF) + dot(120, 146, 4, SURF) +
    go(164, 96, 218, 96, SURF, 5) +
    rect(246, 40, 108, 110, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(300, 108, '?', RED, 36) +
    lab(100, 198, 'bột ướt mỏng', 'thin wet pulp', INK) +
    lab(300, 198, 'ép khô xong?', 'once dried?', BLUE),
    240
  );

  /* ---------- learning chain 1: bark fibres + binders -> base breaks binders -> limewater Ca(OH)2 ---------- */
  var figBark = card(
    rect(46, 38, 308, 114, '#fef3c7', BARK, 2.4, 12) +
    dot(96, 72, 12, BINDER) + dot(172, 92, 13, BINDER) + dot(252, 70, 12, BINDER) + dot(308, 112, 13, BINDER) + dot(126, 122, 11, BINDER) +
    path('M60,64 Q150,48 240,68 Q295,80 340,62', FIBRE, 4, ' stroke-linecap="round"') +
    path('M60,96 Q140,114 230,90 Q290,78 340,98', AMBER, 4, ' stroke-linecap="round"') +
    path('M60,126 Q160,110 250,130 Q300,138 340,122', FIBRE, 4, ' stroke-linecap="round"') +
    lab(200, 196, 'sợi dài bị chất gắn giữ', 'long fibres held by binders', BARK),
    240
  );

  var figBaseBreak = card(
    rect(24, 44, 132, 104, '#fef3c7', BARK, 2.2, 10) +
    dot(64, 78, 10, BINDER) + dot(112, 106, 10, BINDER) + dot(74, 122, 9, BINDER) +
    path('M36,72 Q90,62 144,76 M36,100 Q92,114 144,98 M36,126 Q90,118 144,128', FIBRE, 3.2, ' stroke-linecap="round"') +
    go(168, 96, 224, 96, BLUE, 5) +
    rect(238, 44, 138, 104, LIME_W, BLUE, 2.2, 10) +
    dot(262, 62, 3.5, BINDER) + dot(346, 66, 3.5, BINDER) + dot(288, 136, 3.5, BINDER) + dot(354, 132, 3.5, BINDER) +
    path('M252,78 Q308,66 362,82', FIBRE, 3.4, ' stroke-linecap="round"') +
    path('M252,102 Q306,114 362,98', AMBER, 3.4, ' stroke-linecap="round"') +
    path('M252,124 Q308,116 362,126', FIBRE, 3.4, ' stroke-linecap="round"') +
    lab(200, 196, 'base làm tan chất gắn', 'base breaks down binders', BLUE),
    240
  );

  var figLimePot = card(
    boilPot(118, 38, 124, 102, LIME_W) +
    path('M76,78 Q118,68 158,82 M78,104 Q118,114 156,100', FIBRE, 3, ' stroke-linecap="round"') +
    flame(118, 150, 9) +
    rect(230, 40, 152, 112, '#e0f2fe', BLUE, 2.2, 10) +
    same(306, 74, 'Ca(OH)₂', BLUE, 22) +
    lab(306, 108, 'tính base', 'alkaline', INK) +
    lab(200, 198, 'nấu vôi: biến đổi hoá học', 'lime cook: chemical change', RED),
    244
  );

  /* ---------- learning chain 2: cooked pot holds fibres + lime + dissolved waste -> clean fibres needed ---------- */
  var figCookedPot = card(
    boilPot(200, 34, 168, 116, LIME_W) +
    path('M136,78 Q200,64 264,82', FIBRE, 3.4, ' stroke-linecap="round"') +
    path('M138,104 Q200,118 262,100', AMBER, 3.4, ' stroke-linecap="round"') +
    path('M142,128 Q200,120 258,132', FIBRE, 3.4, ' stroke-linecap="round"') +
    dot(162, 66, 4.5, '#ffffff', SLATE) + dot(224, 92, 4.5, '#ffffff', SLATE) + dot(246, 120, 4.5, '#ffffff', SLATE) +
    dot(176, 114, 4, BINDER) + dot(236, 72, 4, BINDER) + dot(198, 134, 4, BINDER) +
    lab(200, 196, 'sợi lẫn vôi và chất tan', 'fibres, lime, and waste', LINE),
    240
  );

  var figCleanFibre = card(
    rect(24, 44, 152, 108, '#e2e8f0', SLATE, 2.2, 10) +
    path('M42,84 Q100,72 156,88 M44,114 Q100,126 154,110', FIBRE, 3, ' stroke-linecap="round"') +
    dot(64, 72, 5, BINDER) + dot(114, 96, 5, '#ffffff', SLATE) + dot(136, 126, 5, BINDER) + dot(72, 128, 4.5, '#ffffff', SLATE) +
    crossMark(156, 62, 8) +
    path('M200,20 V164', '#cbd5e1', 2) +
    rect(224, 44, 152, 108, PAPER, GREEN, 2.2, 10) +
    path('M242,80 Q300,66 356,84 M242,106 Q300,118 356,102 M246,128 Q300,120 352,130', FIBRE, 3.2, ' stroke-linecap="round"') +
    checkMark(356, 62) +
    lab(100, 196, 'còn vôi, cặn', 'lime left in', RED) +
    lab(300, 196, 'chỉ giữ sợi', 'clean fibres', GREEN),
    240
  );

  /* ---------- learning chain 3: pound loose -> mucilage vat -> screen & dry -> acid cuts cellulose ---------- */
  var figPound = card(
    rect(34, 96, 128, 56, '#cbd5e1', LINE, 2.2, 12) +
    rect(52, 88, 92, 18, PAPER, AMBER, 1.8, 6) +
    rect(88, 28, 20, 68, WOOD, INK, 2.2, 6) +
    go(176, 100, 224, 100, SURF, 5) +
    rect(238, 44, 138, 108, PAPER, LINE, 2.2, 10) +
    path('M252,70 Q306,54 360,72', FIBRE, 3.2, ' stroke-linecap="round"') +
    path('M252,98 Q308,114 360,94', AMBER, 3.2, ' stroke-linecap="round"') +
    path('M252,126 Q306,116 360,128', FIBRE, 3.2, ' stroke-linecap="round"') +
    lab(200, 196, 'giã tơi sợi, không cắt vụn', 'pound loose, do not chop', BARK),
    240
  );

  var figVat = card(
    dot(154, 34, 5.5, '#fde047', AMBER) + dot(200, 26, 6, '#fde047', AMBER) + dot(246, 34, 5.5, '#fde047', AMBER) +
    tub(52, 54, 296, 104, VAT_W) +
    path('M76,94 Q132,84 188,96 M212,92 Q268,104 322,90', FIBRE, 2.8, ' stroke-linecap="round"') +
    path('M82,122 Q144,132 204,120 M220,126 Q272,114 320,126', AMBER, 2.8, ' stroke-linecap="round"') +
    path('M112,140 Q188,132 284,142', FIBRE, 2.6, ' stroke-linecap="round"') +
    lab(200, 196, 'nhựa mò giúp sợi lơ lửng', 'mucilage keeps fibres even', BLUE),
    240
  );

  var figScreen = card(
    screenFrame(34, 54, 122, 76) +
    path('M48,76 Q96,68 142,80 M48,102 Q96,112 142,98 M76,62 Q92,92 78,122', FIBRE, 2.4, ' stroke-linecap="round"') +
    dot(68, 146, 4, SURF) + dot(96, 154, 4, SURF) + dot(124, 146, 4, SURF) +
    go(170, 96, 222, 96, SURF, 5) +
    sheet(244, 42, 114, 108, PAPER, GREEN) +
    lab(100, 196, 'seo, rút nước', 'screen drains', BLUE) +
    lab(300, 196, 'sợi bám chặt', 'fibres cling', GREEN),
    240
  );

  var figAgeing = card(
    rect(22, 42, 158, 112, PAPER, GREEN, 2.2, 10) +
    path('M36,84 Q100,66 164,86', FIBRE, 4, ' stroke-linecap="round"') +
    path('M36,118 Q100,134 164,114', AMBER, 4, ' stroke-linecap="round"') +
    checkMark(158, 60) +
    path('M200,20 V164', '#cbd5e1', 2) +
    rect(220, 42, 158, 112, OLD_PAPER, RED, 2.2, 10) +
    path('M236,86 L266,78 M282,92 L310,84 M326,90 L358,82', BINDER, 3.8, ' stroke-linecap="round"') +
    path('M238,122 L270,116 M288,128 L318,120 M334,124 L360,118', BINDER, 3.8, ' stroke-linecap="round"') +
    dot(274, 84, 4.5, RED) + dot(318, 86, 4.5, SURF) + dot(278, 122, 4.5, SURF) + dot(326, 122, 4.5, RED) +
    crossMark(358, 60, 8) +
    lab(100, 196, 'không acid', 'acid-free', GREEN) +
    lab(300, 196, 'acid cắt sợi', 'acid cuts it', RED),
    240
  );

  var figSafety = card(
    boilPot(118, 48, 112, 92, LIME_W) +
    flame(118, 150, 9) +
    '<polygon points="286,44 238,142 334,142" fill="#fef08a" stroke="' + RED + '" stroke-width="4" stroke-linejoin="round"/>' +
    path('M286,72 V106', RED, 5, ' stroke-linecap="round"') +
    dot(286, 122, 4.5, RED) +
    lab(200, 196, 'vôi ăn da, chỉ người lớn', 'lime burns: adults only', RED),
    240
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(24, 44, 68, 56, BARK, LINE, 2.2, 8) +
    path('M36,60 H80 M36,76 H80 M36,90 H80', FIBRE, 2.2, ' stroke-linecap="round"') +
    go(102, 72, 134, 72, SURF, 5) +
    boilPot(192, 26, 94, 86, LIME_W) +
    go(254, 72, 286, 72, RED, 5) +
    sheet(298, 28, 78, 88, PAPER, GREEN) +
    path('M20,136 H380', '#cbd5e1', 2) +
    path('M200,144 V266', '#cbd5e1', 2) +
    lab(100, 174, 'nấu: hoá học', 'cook: chem', RED) +
    lab(300, 174, 'giã seo: lí', 'pulp: phys', BLUE) +
    lab(100, 232, 'sợi dài, bền', 'long fibres', GREEN) +
    lab(300, 232, 'tránh vôi', 'avoid lime', BARK),
    274
  );

  /* ---------- question figures (NO answers shown!) ---------- */
  var figC1 = card(
    boilPot(74, 46, 94, 86, WATER) +
    rect(46, 78, 56, 36, BARK, DARK_BARK, 2, 4) +
    boilPot(198, 46, 94, 86, LIME_W) +
    path('M166,86 Q198,74 230,90 M168,108 Q198,118 228,104', FIBRE, 3, ' stroke-linecap="round"') +
    flame(74, 144, 8) + flame(198, 144, 8) +
    rect(274, 46, 108, 102, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(328, 110, '?', RED, 36) +
    lab(200, 198, 'cùng nấu 1 ngày, sao khác?', 'both boiled 1 day: why?', BLUE),
    244
  );

  var figC2 = card(
    boilPot(100, 44, 116, 98, LIME_W) +
    path('M64,84 Q100,72 136,88 M66,110 Q100,120 134,106', FIBRE, 3, ' stroke-linecap="round"') +
    dot(76, 74, 4, '#ffffff', SLATE) + dot(122, 98, 4, BINDER) + dot(88, 124, 4, '#ffffff', SLATE) +
    go(176, 96, 224, 96, SURF, 5) +
    rect(240, 44, 126, 108, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(303, 110, '?', RED, 36) +
    lab(200, 198, 'nấu xong làm gì trước giã?', 'what to do before pounding?', BLUE),
    240
  );

  var figP1 = card(
    tub(18, 66, 108, 72, WATER) + litmus(64, 34, 16, 62, BLUE) +
    tub(146, 66, 108, 72, WATER) + litmus(192, 34, 16, 62, '#60a5fa') +
    tub(274, 66, 108, 72, WATER) + litmus(320, 34, 16, 62, PURPLE) +
    lab(72, 166, 'Lần 1', 'Wash 1', INK) +
    lab(200, 166, 'Lần 3', 'Wash 3', INK) +
    lab(328, 166, 'Lần 6', 'Wash 6', INK) +
    lab(200, 222, 'lần 6 quỳ tím báo gì?', 'what does wash 6 show?', BLUE),
    264
  );

  var figP2 = card(
    rect(28, 52, 62, 86, BARK, LINE, 2, 6) +
    path('M40,70 H78 M40,94 H78 M40,118 H78', FIBRE, 2, ' stroke-linecap="round"') +
    dot(126, 74, 16, WATER, SURF) +
    rect(104, 108, 48, 30, '#ffffff', SLATE, 2, 10) +
    go(170, 96, 222, 96, SURF, 5) +
    rect(242, 44, 122, 108, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(303, 110, '?', RED, 36) +
    lab(200, 198, 'chỉ vỏ, nước, vôi: sai đâu?', 'no chemicals: what error?', RED),
    244
  );

  var figP3 = card(
    boilPot(104, 44, 116, 98, '#fee2e2') +
    flame(104, 152, 9) +
    same(104, 104, 'NaOH', RED, 22) +
    go(180, 96, 228, 96, RED, 5) +
    rect(244, 44, 122, 108, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(305, 110, '?', RED, 36) +
    lab(200, 198, 'nấu bằng NaOH đặc: sợi sao?', 'strong NaOH: what happens?', RED),
    244
  );

  var figP4 = card(
    rect(22, 34, 80, 104, BARK, LINE, 2.2, 8) +
    path('M36,52 V120 M56,52 V120 M76,52 V120 M90,52 V120', FIBRE, 2.2, ' stroke-linecap="round"') +
    go(112, 86, 144, 86, SURF, 4) +
    rect(152, 62, 42, 76, PAPER, LINE, 2, 4) +
    path('M160,82 H186 M160,104 H186 M160,122 H186', AMBER, 1.8, ' stroke-linecap="round"') +
    rect(204, 22, 188, 56, '#fef9c3', AMBER, 2, 10) +
    lab(298, 45, '1 → 0,4 kg', '1 → 0.4 kg', AMBER) +
    rect(204, 92, 188, 56, '#e0f2fe', SURF, 2, 10) +
    lab(298, 115, '300 tờ · 8 g', '300 · 8 g', BLUE) +
    lab(200, 200, 'cần ? kg vỏ khô', 'need ? kg dry bark', RED),
    248
  );

  var figP5 = card(
    rect(28, 22, 32, 32, BARK, LINE, 2, 5) +
    rect(342, 18, 28, 36, PAPER, LINE, 2, 4) +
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
    rect(6, 10, 42, 56, '#e0f2fe', SURF, 2, 8) + same(27, 46, '#', BLUE, 22) +
    rect(52, 10, 108, 56, '#e0f2fe', SURF, 2, 8) + lab(106, 33, 'Sợi mm', 'Fibre mm', BLUE) +
    rect(164, 10, 144, 56, '#e0f2fe', SURF, 2, 8) + lab(236, 33, 'Lignin dư', 'Lignin', BLUE) +
    rect(312, 10, 82, 56, '#e0f2fe', SURF, 2, 8) + same(353, 46, 'pH', BLUE, 22) +

    rect(6, 72, 42, 56, '#ffffff', SLATE, 2, 8, ' class="test-row"') + same(27, 108, '1', INK, 22) +
    rect(52, 72, 108, 56, '#ffffff', SLATE, 2, 8) + same(106, 108, '6', INK, 22) +
    rect(164, 72, 144, 56, '#ffffff', SLATE, 2, 8) + lab(236, 95, 'Ít', 'Low', INK) +
    rect(312, 72, 82, 56, '#ffffff', SLATE, 2, 8) + lab(353, 95, '7,5', '7.5', INK) +

    rect(6, 134, 42, 56, '#ffffff', SLATE, 2, 8, ' class="test-row"') + same(27, 170, '2', INK, 22) +
    rect(52, 134, 108, 56, '#ffffff', SLATE, 2, 8) + same(106, 170, '9', INK, 22) +
    rect(164, 134, 144, 56, '#ffffff', SLATE, 2, 8) + lab(236, 157, 'Ít', 'Low', INK) +
    rect(312, 134, 82, 56, '#ffffff', SLATE, 2, 8) + lab(353, 157, '4,5', '4.5', INK) +

    rect(6, 196, 42, 56, '#ffffff', SLATE, 2, 8, ' class="test-row"') + same(27, 232, '3', INK, 22) +
    rect(52, 196, 108, 56, '#ffffff', SLATE, 2, 8) + same(106, 232, '2', INK, 22) +
    rect(164, 196, 144, 56, '#ffffff', SLATE, 2, 8) + lab(236, 219, 'Nhiều', 'High', INK) +
    rect(312, 196, 82, 56, '#ffffff', SLATE, 2, 8) + lab(353, 219, '8,0', '8.0', INK) +

    rect(6, 258, 42, 56, '#ffffff', SLATE, 2, 8, ' class="test-row"') + same(27, 294, '4', INK, 22) +
    rect(52, 258, 108, 56, '#ffffff', SLATE, 2, 8) + same(106, 294, '2', INK, 22) +
    rect(164, 258, 144, 56, '#ffffff', SLATE, 2, 8) + lab(236, 281, 'Nhiều', 'High', INK) +
    rect(312, 258, 82, 56, '#ffffff', SLATE, 2, 8) + lab(353, 281, '5,0', '5.0', INK) +

    lab(200, 344, 'chép gia phả chọn loại nào?', 'which lasts for records?', RED),
    384
  );

  var figA1 = card(
    sun(66, 40, 11) +
    brittleSheet(36, 66, 92, 86) +
    sheet(158, 56, 92, 96, PAPER, LINE) +
    dot(204, 104, 14, '#fca5a5', RED) +
    rect(274, 52, 108, 100, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(328, 114, '?', RED, 36) +
    lab(100, 198, 'báo cũ: giòn', 'news: brittle', AMBER) +
    lab(300, 198, 'giấy dó: dai?', 'do: tough?', BLUE),
    244
  );

  var figA2 = card(
    rect(46, 46, 126, 108, OLD_PAPER, BARK, 2.5, 6) +
    path('M64,52 V148', BARK, 2.5) +
    path('M78,76 H154 M78,98 H150 M78,120 H142', LINE, 2, ' stroke-linecap="round"') +
    go(188, 100, 236, 100, SURF, 5) +
    rect(252, 46, 116, 108, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 112, '?', RED, 36) +
    lab(200, 198, 'cất sổ cũ cách nào tốt?', 'how to store old book?', BLUE),
    244
  );

  var figA3 = card(
    rect(26, 58, 86, 80, BARK, DARK_BARK, 2.2, 8) +
    rect(26, 58, 18, 80, DARK_BARK, DARK_BARK, 1, 4) +
    path('M56,74 H98 M56,98 H98 M56,120 H98', FIBRE, 2.2, ' stroke-linecap="round"') +
    go(124, 98, 166, 98, LINE, 5) +
    rect(178, 92, 76, 48, '#cbd5e1', LINE, 2.2, 10) +
    rect(208, 44, 16, 54, WOOD, INK, 2, 5) +
    go(264, 98, 298, 98, LINE, 5) +
    rect(310, 50, 70, 94, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(345, 110, '?', RED, 34) +
    lab(200, 186, 'sao không giã luôn vỏ tươi?', 'why not pound fresh bark?', BLUE),
    228
  );

  var altBaseBreak = q('Bên trái là các sợi dài bị đốm chất gắn nâu dán chặt; bên phải trong dung dịch base, chất gắn vỡ tan ra còn sợi dài giữ nguyên.',
    'On the left, long fibres are held tight by brown binder blobs; on the right in an alkaline bath, binders dissolve while long fibres stay.');
  var altPound = q('Bên trái là chiếc chày gỗ giã khối vỏ trắng trong cối; mũi tên chỉ sang phải là các sợi dài đã tơi rời ra.',
    'On the left, a wooden pestle pounds white bark in a mortar; an arrow points right to separated long fibres.');
  var altAgeing = q('Bên trái là tờ giấy không acid có chuỗi sợi dài nguyên vẹn; bên phải là giấy gặp acid và ẩm có chuỗi sợi bị cắt thành nhiều đoạn ngắn.',
    'On the left, acid-free paper keeps long intact fibre chains; on the right, acid and moisture cut chains into short broken pieces.');
  var altSafety = q('Nồi nấu nước vôi đang sôi trên lửa đặt cạnh biển tam giác cảnh báo màu vàng viền đỏ nhắc tránh vôi ăn da và bỏng.',
    'A boiling limewater pot over fire sits beside a yellow red-bordered warning triangle reminding to avoid lime burns and scalds.');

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
    id: 'c8-do-paper',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng hoá học lớp 8. Vỏ cây dó nấu nước vôi thành giấy bền trăm năm nhờ đâu?',
      'Grade 8 chemistry extension. How does do bark cooked in limewater become lasting paper?'),
    terms: [
      q('vỏ cây dó', 'do tree bark'),
      q('sợi cellulose', 'cellulose fibre'),
      q('nước vôi', 'limewater'),
      q('liềm seo', 'bamboo mould screen'),
      q('nhựa cây mò', 'mo-tree mucilage')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'HTV - Đài Hà Nội', verified: '2026-12-27', title: q('Lưu giữ tinh hoa làng nghề làm giấy dó', 'Keeping the craft of do paper alive (Vietnamese)'), url: 'https://www.youtube.com/watch?v=9fq7EK93Dyk' },
      { kind: 'video', lang: 'en', source: 'UNESCO', verified: '2026-12-27', title: q('Washi, giấy thủ công Nhật Bản (tiếng Anh)', 'Washi, traditional Japanese hand-made paper'), url: 'https://www.youtube.com/watch?v=SJLha0QJ81E' }
    ],
    steps: {
      hook: {
        scenario: q('Trong xưởng giấy dó, người thợ múc bột vỏ cây lơ lửng trong bể nước bằng chiếc liềm tre. Nước chảy qua khe liềm để lại một lớp bột mỏng, ướt và không hề quét hồ dán.',
          'In a do-paper workshop, a maker scoops bark pulp floating in a vat with a bamboo screen. Water drains through, leaving a thin wet pulp layer with no glue added.'),
        prompt: q('Ép bớt nước rồi hong khô xong, lớp bột mỏng đó sẽ thế nào?',
          'After pressing out water and drying it, what happens to that thin layer?'),
        figure: { svg: figHook, alt: q('Chiếc liềm tre mang lớp bột vỏ cây mỏng còn nhỏ giọt nước, mũi tên chỉ sang ô dấu hỏi về kết quả sau khi ép khô.',
          'A bamboo screen holding a thin dripping pulp layer points to a question mark box asking what happens once dried.') },
        options: [
          { text: q('Vỡ vụn thành từng mảnh bột rời vì thiếu hồ dán gỗ', 'Crumbles into loose powder bits without any wood glue') },
          { text: q('Sợi áp sát, bám chặt nhau thành một tờ giấy dai', 'Fibres press tight and hold into a tough sheet') },
          { text: q('Co cứng lại thành khối nhỏ, không thể uốn cong được', 'Shrinks into a stiff lump that will not bend at all') }
        ],
        answer: 1,
        reveal: q('Lớp bột mỏng khô thành tờ giấy dai mà không cần hồ dán. Khi nước rút đi, các sợi dài đan chéo, áp sát và bám chặt lấy nhau. Vậy làm sao tách được những sợi dài ấy khỏi vỏ cây dó, và vì sao giấy lại bền trăm năm?',
          'The thin wet layer dries into a tough sheet without glue. As water leaves, long fibres cross, press close, and cling tightly together. So how do craftspeople free those long fibres from do bark, and why can the paper last for centuries?')
      },
      explore: {
        intro: q('Mọi tờ thử và tình huống dưới đây đều là giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All test sheets and situations below are made up. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'c8-do-paper/lab',
        tasks: [
          { id: 'c8dp-t1', auto: true, text: q('Mở Giấy để lâu sẽ ra sao? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How will the paper age? Get 4 cases right on the first guess.') },
          { id: 'c8dp-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell you? Get 4 cases right on the first guess.') },
          { id: 'c8dp-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: khi làm giấy, bước nào chỉ đổi hình dáng, bước nào làm chất cũ biến đổi?', 'Answer for yourself, then tick: while making paper, which step only changes shape and which changes the substance?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bên trong vỏ cây dó và nước vôi', 'Inside do bark and limewater'),
            items: [
              { svg: figBark, alt: q('Phóng to mảnh vỏ cây dó gồm nhiều sợi cellulose dài, dai bị các khối chất gắn màu nâu dán chặt vào nhau.', 'Close-up of do bark showing long, tough cellulose fibres glued together by brown binder blobs.'),
                text: q('Vỏ cây dó có nhiều sợi cellulose dài và dai, bị pectin cùng một phần lignin gắn chặt.', 'Do bark holds long, tough cellulose fibres glued tight by pectin and some lignin.') },
              { svg: figBaseBreak, alt: altBaseBreak,
                text: q('Dung dịch có tính base phân huỷ và hoà tan các chất gắn; sợi cellulose bền hơn nên còn lại.', 'Alkaline solutions break down and dissolve those binders, while tougher cellulose fibres mostly remain.') },
              { svg: figLimePot, alt: q('Nồi nấu vỏ dó trên lửa bên cạnh khung ghi công thức Ca(OH)₂ có tính base và nhãn nấu vôi là biến đổi hoá học.', 'A pot boiling bark over fire beside a box showing alkaline Ca(OH)₂ and a label calling lime cooking a chemical change.'),
                text: q('Vôi tôi hoà nước tạo dung dịch calcium hydroxide Ca(OH)₂ có tính base; nấu vỏ là biến đổi hoá học.', 'Slaked lime in water forms alkaline calcium hydroxide Ca(OH)₂; cooking bark in it is a chemical change.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8dp-c1', 'explain',
              q('Giả sử hai nồi vỏ dó cùng nấu 1 ngày: nồi nước lã vỏ vẫn dai thành mảng, nồi nước vôi vỏ mềm, xé ra từng sợi. Vì sao?',
                'Suppose two pots of do bark boil for 1 day: in plain water bark stays tough in sheets, in limewater it softens into loose fibres. Why?'),
              [
                [q('Nồi nước vôi sôi nóng hơn rất nhiều nên tự làm đứt vỏ cây', 'Limewater boils far hotter and rips the bark apart'),
                  q('Nước vôi loãng sôi gần cùng nhiệt độ với nước lã. Đâu có phải do nồi vôi nóng hơn hẳn.', 'Dilute limewater boils near the same temperature as plain water, so extra heat is not the cause.')],
                [q('Nước vôi có tính base làm phân huỷ chất gắn giữ các sợi', 'Alkaline limewater breaks down binders holding the fibres'),
                  q('Chất gắn tan đi còn sợi cellulose bền hơn nên vỏ mềm và dễ tách rời thành sợi.', 'Binders dissolve while tougher cellulose stays, letting the bark separate into fibres.'), true],
                [q('Vôi ngấm vào vỏ như keo mềm khiến từng mảng vỏ trơn tuột', 'Lime coats the bark like slippery glue so pieces slide apart'),
                  q('Nếu vôi là keo bám thì vôi sẽ dính các sợi chặt lại hay làm chất gắn biến mất?', 'If lime acted like glue, would it stick fibres together or remove what binds them?')]
              ],
              q('Trong vỏ dó, các sợi cellulose bị pectin và một phần lignin gắn chặt. Nước vôi chứa Ca(OH)₂ có tính base làm phân huỷ các chất gắn ấy nên sợi dễ tách rời, còn nước lã không làm được.',
                'In do bark, cellulose fibres are held tight by pectin and some lignin. Alkaline Ca(OH)₂ limewater breaks down those binders so fibres separate, whereas plain water cannot.'),
              { svg: figC1, alt: q('Nồi trái nấu nước lã vỏ còn nguyên mảng nâu; nồi giữa nấu nước vôi vỏ tơi thành sợi; bên phải là ô dấu hỏi.', 'Left plain-water pot holds intact brown bark; middle limewater pot holds loose fibres; right box has a question mark.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Vôi là keo dán sợi hay thuốc tẩy trắng”? Không. Vôi chỉ giúp phân huỷ chất gắn để tách sợi, không dán sợi cũng không phải thuốc tẩy.', '“Is lime a glue or bleach for paper”? No. Lime helps break down binders to free fibres; it neither glues nor bleaches them.') },
          {
            type: 'chain',
            title: q('Từ nồi vỏ nấu xong tới bột giấy sạch', 'From cooked bark to clean pulp'),
            items: [
              { svg: figCookedPot, alt: q('Nồi vỏ dó sau khi nấu chứa các sợi dài nằm lẫn với hạt nước vôi trắng và mảnh chất gắn nâu đã tan.', 'A pot of cooked do bark containing long fibres mixed with white lime particles and dissolved brown binders.'),
                text: q('Nấu khoảng một ngày (mỗi làng một khác), trong nồi có sợi vỏ lẫn nước vôi dư và chất gắn đã tan.', 'After about a day of cooking (varies by village), fibres sit with leftover lime and dissolved binders.') },
              { svg: figCleanFibre, alt: q('Bên trái là mớ sợi lẫn vôi và cặn có dấu gạch chéo đỏ; bên phải là bó sợi sạch có dấu tích xanh.', 'On the left, fibres mixed with lime and waste have a red cross; on the right, clean fibres have a green check.'),
                text: q('Nhiều vôi và cặn chất gắn còn lẫn trong bột thì tờ giấy dễ nhám và ố màu.', 'Much lime and binder residue left in the pulp makes the sheet rough and stained.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8dp-c2', 'real-world',
              q('Nấu vỏ dó với nước vôi xong, thợ phải làm gì trước khi đem vỏ đi giã thành bột giấy?',
                'After cooking do bark in limewater, what must the maker do before pounding it into pulp?'),
              [
                [q('Rửa đi rửa lại bằng nước sạch cho hết vôi và chất đã tan', 'Rinse repeatedly in clean water to remove lime and waste'),
                  q('Xả sạch nước vôi và chất gắn đã tan để chỉ giữ lại sợi cellulose sạch.', 'Rinsing removes leftover lime and dissolved binders, leaving clean cellulose fibres.'), true],
                [q('Rắc thêm một lớp vôi sống khô để sợi giấy dính chắc hơn', 'Add extra quicklime powder to glue the fibres tight'),
                  q('Vôi có phải keo dán sợi không, hay là thứ cần loại bỏ sau khi nấu xong?', 'Is lime a glue for fibres, or something to remove once cooking ends?')],
                [q('Phơi nắng cả vỏ lẫn nước vôi cho khô cứng rồi mới giã', 'Sun-dry the bark together with all the lime before pounding'),
                  q('Nếu phơi khô luôn thì nước vôi và chất gắn đã tan sẽ nằm lại ở đâu?', 'If you dry it without rinsing, where do the lime and dissolved binders end up?')],
                [q('Đổ thật nhiều giấm đặc vào vạc đang nóng cho phản ứng nhanh', 'Pour lots of strong vinegar into the hot pot to speed things'),
                  q('Acid trong giấm còn đọng lại trên sợi sẽ gây hại gì cho độ bền của giấy?', 'What would leftover acid from vinegar do to the paper’s strength later on?')]
              ],
              q('Nấu xong, trong nồi có sợi cellulose lẫn nước vôi dư và chất gắn đã tan. Thợ phải rửa nhiều lần bằng nước sạch để loại bỏ chúng trước khi nhặt vỏ đen và giã sợi.',
                'After cooking, fibres sit mixed with leftover lime and dissolved binders. Craftspeople rinse them repeatedly in clean water before picking out dark bark and pounding.'),
              { svg: figC2, alt: q('Nồi vỏ dó vừa nấu xong còn lẫn nước vôi và chất tan, mũi tên chỉ sang ô dấu hỏi hỏi cần làm gì trước khi giã.', 'A pot of freshly cooked bark still holding lime and waste points to a question mark box asking what to do before pounding.') })
          },
          {
            type: 'chain',
            title: q('Giã tơi, seo tờ và bí quyết bền trăm năm', 'Pounding, sheet-making, and lasting centuries'),
            items: [
              { svg: figPound, alt: altPound,
                text: q('Nhặt bỏ vỏ đen rồi giã cho sợi tơi chứ không cắt vụn; giã, seo, phơi đều là biến đổi vật lí.', 'Dark bark is picked out and fibres are pounded loose, not chopped; pounding, lifting, and drying are physical changes.') },
              { svg: figVat, alt: q('Bể nước pha giọt nhựa cây mò màu vàng có các sợi cellulose lơ lửng rải đều khắp bể.', 'A water vat with yellow drops of mo-tree mucilage keeping cellulose fibres suspended evenly throughout.'),
                text: q('Pha nhựa cây mò giúp nước bể sánh, sợi lơ lửng, thoát chậm nên trải đều và dễ bóc tờ.', 'Mo-tree mucilage thickens vat water so fibres stay suspended, drain slowly, spread evenly, and peel apart.') },
              { svg: figScreen, alt: q('Bên trái là liềm tre múc bột cho nước chảy đi, sợi đan chéo; bên phải là tờ giấy khô có sợi bám chặt nhau.', 'On the left, a bamboo screen drains water from crossed fibres; on the right, a dried sheet has fibres clinging tight.'),
                text: q('Liềm seo múc bột, nước chảy đi, sợi đan chéo thành tờ; ép và làm khô thì sợi áp sát, bám nhau.', 'A screen lifts pulp while water drains and fibres cross; pressing and drying make fibres press close and cling.') },
              { svg: figAgeing, alt: altAgeing,
                text: q('Giấy bền nhờ sợi dài, ít lignin, không có acid; acid gặp ẩm cắt dần chuỗi cellulose làm giấy vàng, giòn.', 'Paper lasts with long fibres, low lignin, and no acid; acid plus moisture cuts cellulose chains, turning paper brittle.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Ở làng Dương Ổ (Bắc Ninh), thợ ngâm vỏ dó vài ngày, nấu với vôi khoảng một ngày; giấy tốt có thể giữ được cả trăm năm.', 'In Duong O village (Bac Ninh), makers soak bark for days and cook it in limewater for about a day; fine sheets can last centuries.') },
          { type: 'callout', kind: 'myth', text: q('“Nhựa cây mò là hồ dán làm giấy cứng”? Không. Nhựa mò giúp nước sánh để sợi trải đều và giữ các tờ ướt dễ bóc tách nhau.', '“Does mo-tree mucilage glue paper stiff”? No. It thickens vat water so fibres spread evenly and wet sheets peel apart easily.') },
          { type: 'callout', kind: 'myth', text: q('“Chỉ chất trong lọ phòng thí nghiệm mới là hoá chất”? Không. Dù quen ở làng nghề, vôi cũng là hoá chất vì là hợp chất Ca(OH)₂.', '“Only lab-bottle reagents count as chemicals”? No. Though traditional in craft villages, lime is also a chemical: the compound Ca(OH)₂.') },
          { type: 'callout', kind: 'model', text: q('Vôi tôi là kiềm vừa; tro hay soda còn êm hơn, còn kiềm quá mạnh hại sợi. Thời gian ngâm, nấu ở mỗi làng nghề mỗi khác.', 'Slaked lime is a moderate alkali; ash or soda is gentler, while harsh alkalis harm fibres. Soaking and cooking times vary by village.') },
          { type: 'callout', kind: 'warning', text: q('Vôi sống, nước vôi ăn da, bắn vào mắt rất nguy hiểm; nồi nấu sôi rất nóng. Chỉ người lớn làm, con không tự pha vôi hay lại gần nồi sôi.', 'Quicklime and limewater burn skin and seriously harm eyes; boiling pots scald. Only adults handle them; never mix lime or near boiling pots.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: vỏ cây dó qua nồi nấu vôi thành tờ giấy bền; nấu là hoá học, giã seo là vật lí, sợi dài bền và tránh chạm vôi.', 'Summary diagram: do bark goes through a lime pot into lasting paper; cooking is chemical, pounding and lifting are physical, long fibres last, and avoid lime.') },
        keyPoints: [
          { svg: figBaseBreak, alt: altBaseBreak, text: q('Nước vôi tính base phân huỷ chất gắn để tách sợi cellulose.', 'Alkaline limewater breaks binders to free cellulose fibres.') },
          { svg: figPound, alt: altPound, text: q('Nấu vôi là hoá học; giã, seo, phơi là biến đổi vật lí.', 'Lime cooking is chemical; pounding, lifting, drying are physical.') },
          { svg: figAgeing, alt: altAgeing, text: q('Giấy bền nhờ sợi dài, ít lignin và không có acid.', 'Paper lasts with long fibres, low lignin, and no acid.') },
          { svg: figSafety, alt: altSafety, text: q('Vôi ăn da, hại mắt; chỉ người lớn pha vôi và nấu nồi.', 'Lime burns skin and eyes; only adults mix and boil it.') }
        ],
        links: [
          { lesson: 'c8-acids-bases', note: q('Nước vôi chứa Ca(OH)₂ là một dung dịch base; giấy quỳ tím giúp theo dõi lượng base còn lại trong nước rửa.', 'Limewater containing Ca(OH)₂ is an alkaline solution; purple litmus helps track leftover base in the rinse water.') },
          { lesson: 'c8-reactions', note: q('Nấu vỏ dó với nước vôi làm phân huỷ chất gắn là biến đổi hoá học, còn giã, seo và phơi chỉ là biến đổi vật lí.', 'Cooking bark in limewater breaks down binders chemically, while pounding, sheet-forming, and drying are physical changes.') }
        ]
      },
      practice: {
        questions: [
          mc('c8dp-p1', 'connect',
            q('Nối với bài Thang pH. Giả sử thợ nhúng quỳ tím vào nước rửa vỏ dó nhiều lần như hình, màu đổi dần từ xanh đậm sang tím. Màu ở lần cuối báo điều gì?',
              'Link to the pH Scale. Suppose a worker dips purple litmus into bark rinse water across washes as shown, shifting from deep blue to purple. What does the last wash show?'),
            [
              [q('Nước rửa đã chuyển sang tính acid mạnh nên cần thêm vôi', 'The rinse water turned strongly acidic and needs more lime'),
                q('Trong bài Acid, base và thang pH, giấy quỳ tím gặp acid sẽ đổi sang màu gì?', 'In the Acids and Bases lesson, what colour does purple litmus turn in acid?')],
              [q('Giấy quỳ đã bị hỏng do nhúng vào nước quá nhiều lần', 'The litmus strip wore out from dipping too many times'),
                q('Mỗi lần thử đều dùng mẩu quỳ mới. Vì sao màu xanh cứ nhạt dần qua các lần xả?', 'Each wash uses a fresh strip. Why does the blue fade across the washes?')],
              [q('Nước rửa gần trung tính, lượng vôi bám đã xả gần hết', 'The rinse water is near neutral, with lime nearly gone'),
                q('Quỳ giữ nguyên màu tím cho biết nước rửa không còn tính base rõ rệt nữa.', 'Litmus staying purple shows the rinse water is no longer clearly alkaline.'), true],
              [q('Sợi cellulose trong vỏ dó đã tan hết vào chậu nước xả', 'The cellulose fibres all dissolved into the rinse tub'),
                q('Sợi cellulose bền và không tan trong nước lã; thứ trôi dần theo nước xả là gì?', 'Cellulose fibres do not dissolve in plain water; what is washing away instead?')]
            ],
            q('Ở lần 1, nước rửa còn nhiều Ca(OH)₂ có tính base nên quỳ hoá xanh đậm. Sau nhiều lần xả, lượng base giảm dần cho tới khi nước gần trung tính và quỳ giữ màu tím.',
              'On wash 1, leftover alkaline Ca(OH)₂ turns litmus deep blue. Repeated rinsing washes the base away until the water is near neutral and litmus stays purple.'),
            { svg: figP1, alt: q('Ba chậu nước rửa lần 1, lần 3, lần 6 với mẩu giấy quỳ đổi từ xanh đậm sang xanh nhạt rồi giữ nguyên màu tím ở lần 6.', 'Three rinse tubs for washes 1, 3, and 6 with litmus strips shifting from deep blue to pale blue to purple on wash 6.') }),
          mc('c8dp-p2', 'find-error',
            q('Bạn Bình đọc bài giới thiệu rồi bảo: “Giấy dó không hề dùng hoá chất vì chỉ có vỏ cây, nước và vôi.” Cách nghĩ của Bình sai ở đâu?',
              'Binh reads an article and says: “Do paper uses no chemicals because it only needs bark, water, and lime.” Where is Binh wrong?'),
            [
              [q('Vỏ cây dó phải trộn thêm bột nhựa tổng hợp mới kết thành tờ', 'Do bark must be mixed with plastic pulp to form a sheet'),
                q('Tờ giấy dó chỉ gồm các sợi cellulose tự nhiên đan vào nhau, không pha bột nhựa.', 'Do paper is made from natural cellulose fibres interlacing, with no plastic added.')],
              [q('Nước lã dùng để ngâm vỏ mới là acid mạnh ăn mòn vỏ cây', 'The plain soaking water is a strong acid that eats bark'),
                q('Nước sạch có tính trung tính, không phải acid và cũng không tự tách rời sợi vỏ dó.', 'Clean water is neutral, not acidic, and cannot free do bark fibres by itself.')],
              [q('Nhựa cây mò là thuốc tẩy mạnh dùng để làm trắng bột giấy', 'Mo-tree mucilage is a strong bleach that whitens the pulp'),
                q('Nhựa mò chỉ làm nước sánh để sợi trải đều và dễ bóc tờ, không phải thuốc tẩy.', 'Mo mucilage only thickens vat water so fibres spread evenly; it does not bleach.')],
              [q('Vôi tạo dung dịch base Ca(OH)₂ tác dụng lên chất gắn vỏ', 'Lime forms alkaline Ca(OH)₂ that reacts with bark binders'),
                q('Vôi tôi là hợp chất có tính base dùng để biến đổi chất gắn trong vỏ cây.', 'Slaked lime is an alkaline chemical used to break down binders in the bark.'), true]
            ],
            q('Dù quen thuộc ở làng nghề, vôi tôi chứa hợp chất Ca(OH)₂ tạo dung dịch có tính base để phân huỷ chất gắn trong vỏ. Gọi quá trình này là “không dùng hoá chất” là chưa chính xác.',
              'Even though lime is traditional, slaked lime contains Ca(OH)₂, forming an alkaline solution that breaks down bark binders. Calling the process “chemical-free” is inaccurate.'),
            { svg: figP2, alt: q('Vỏ cây dó, giọt nước và bát vôi trắng chỉ mũi tên sang ô dấu hỏi hỏi vì sao nói không dùng hoá chất lại sai.', 'Do bark, a water drop, and a bowl of white lime point to a question mark box asking why saying no chemicals is wrong.') }),
          mc('c8dp-p3', 'what-if',
            q('Nếu thay nước vôi bằng dung dịch xút NaOH đặc để nấu vỏ dó cho thật nhanh, điều gì sẽ xảy ra với mẻ sợi?',
              'If a workshop swaps limewater for concentrated NaOH lye to cook do bark much faster, what happens to the fibres?'),
            [
              [q('Sợi dài và dai gấp đôi vì kiềm càng đặc thì giấy càng tốt', 'Fibres get twice as tough since stronger alkali is better'),
                q('Kiềm rất mạnh chỉ tác động lên chất gắn hay còn tấn công luôn cả sợi cellulose?', 'Does very strong alkali attack only the binders, or does it damage cellulose too?')],
              [q('Tách nhanh hơn nhưng sợi bị hại nhiều hơn, giấy kém bền', 'Cooking speeds up, yet fibres suffer more, weakening paper'),
                q('Xút đặc phá mạnh cả sợi cellulose khiến sợi ngắn yếu đi, tờ giấy kém bền hơn.', 'Concentrated lye damages cellulose itself, leaving shorter fibres and weaker paper.'), true],
              [q('Mẻ vỏ không hề mềm ra vì xút không tác dụng với chất gắn', 'The bark never softens since lye ignores the bark binders'),
                q('NaOH còn là một base mạnh hơn cả nước vôi. Nó có để yên cho chất gắn không?', 'NaOH is an even stronger base than limewater. Would it leave binders untouched?')],
              [q('Bột giấy giữ nguyên độ dai cũ, chỉ đỡ tốn thời gian đun nấu', 'Pulp keeps the same toughness while simply saving cook time'),
                q('Nếu xút đặc không hại sợi thì vì sao giấy thủ công bền lâu lại tránh dùng kiềm quá mạnh?', 'If strong lye caused no harm, why do makers of lasting craft paper avoid harsh alkalis?')]
            ],
            q('Xút NaOH là kiềm rất mạnh nên nấu nhanh hơn nước vôi, nhưng cũng làm tổn hại sợi cellulose mạnh nhất. Vì vậy sợi yếu đi và tờ giấy làm ra kém bền lâu hơn.',
              'NaOH lye is a much harsher alkali, so it cooks faster than limewater yet damages cellulose fibres the most. As a result, the finished paper lasts less well.'),
            { svg: figP3, alt: q('Nồi nấu trên lửa ghi chữ NaOH màu đỏ chỉ mũi tên sang ô dấu hỏi hỏi sợi vỏ dó sẽ ra sao.', 'A boiling pot over fire labelled NaOH in red points to a question mark box asking what happens to the fibres.') }),
          {
            id: 'c8dp-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử cứ 1 kg vỏ dó khô chỉ làm được 0,4 kg giấy. Một tờ giấy nặng 8 g. Muốn làm 300 tờ như thế thì cần bao nhiêu kg vỏ khô?',
              'Suppose 1 kg of dry do bark yields only 0.4 kg of paper. Each sheet weighs 8 g. How many kg of dry bark are needed to make 300 sheets?'),
            figure: { svg: figP4, alt: q('Bó vỏ dó lớn hơn xấp giấy; các ô ghi 1 sang 0,4 kg, 300 tờ mỗi tờ 8 g và hỏi cần bao nhiêu kg vỏ khô.', 'A bundle of bark larger than a paper stack; boxes show 1 to 0.4 kg, 300 sheets at 8 g, asking how many kg of dry bark are needed.') },
            answer: 6, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 2.4, feedback: q('2,4 kg mới là khối lượng của 300 tờ giấy thành phẩm. Cứ 1 kg vỏ chỉ làm được 0,4 kg giấy, vậy cần nhiều hơn hay ít hơn 2,4 kg vỏ?', '2.4 kg is only the mass of the 300 finished sheets. Since 1 kg of bark yields 0.4 kg of paper, do you need more or less than 2.4 kg of bark?') },
              { value: 0.96, feedback: q('Con đang nhân với 0,4 nên lượng vỏ còn ít hơn cả lượng giấy. Làm giấy có phần hao bỏ vỏ đen và chất gắn, vậy vỏ phải nặng hơn giấy chứ?', 'You multiplied by 0.4, getting less bark than finished paper. Since dark bark and binders are lost, shouldn’t the bark weigh more than the paper?') },
              { value: 6000, feedback: q('Con đã chia cho 0,4 đúng hướng, nhưng đề hỏi theo ki-lô-gam (kg). Con đã đổi từ gam sang kg chưa?', 'You divided by 0.4 in the right direction, yet the question asks for kilograms (kg). Did you convert grams to kg?') }
            ],
            wrongFeedback: q('Con đã đổi tổng khối lượng giấy sang kg và tính thêm phần hao khi 1 kg vỏ chỉ cho 0,4 kg giấy chưa?', 'Have you converted total paper mass to kg and accounted for 1 kg of bark yielding only 0.4 kg of paper?'),
            hint: q('300 tờ, mỗi tờ 8 g thì tổng giấy nặng bao nhiêu kg, và cần bao nhiêu kg vỏ mới ra được chừng ấy giấy?', 'How many kg do 300 sheets of 8 g weigh, and how much bark yields that much paper?'),
            explain: q('Tổng khối lượng giấy là 300 · 8 = 2 400 g = 2,4 kg. Vì 1 kg vỏ khô làm được 0,4 kg giấy nên lượng vỏ cần dùng là 2,4 : 0,4 = 6 kg.',
              'Total paper mass is 300 · 8 = 2,400 g = 2.4 kg. Since 1 kg of dry bark makes 0.4 kg of paper, bark needed is 2.4 / 0.4 = 6 kg.')
          },
          {
            id: 'c8dp-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm bước làm giấy dó thủ công theo đúng thứ tự từ vỏ cây khô tới tờ giấy ướt.',
              'Put these five handmade do-paper steps in the right order, from dry bark to wet paper sheets.'),
            figure: { svg: figP5, alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối mũi tên, phía trên ô 1 là mảnh vỏ cây và trên ô 5 là tờ giấy.', 'Five boxes numbered 1, 2, 3, 4, 5 linked by arrows, with bark above box 1 and a paper sheet above box 5.') },
            items: [
              { text: q('Ngâm vỏ dó khô trong nước sạch cho mềm nở ra', 'Soak dry do bark in clean water until it softens') },
              { text: q('Nấu vỏ mềm với nước vôi cho chất gắn phân huỷ', 'Cook softened bark in limewater to break down binders') },
              { text: q('Rửa sạch vôi bám trên vỏ và nhặt bỏ lớp vỏ đen', 'Rinse off leftover lime and pick away the dark outer bark') },
              { text: q('Giã đều tay khối vỏ trắng cho các sợi tơi rời nhau', 'Pound the white bark until its fibres loosen apart') },
              { text: q('Hoà bột tơi vào bể nước có nhựa mò rồi seo thành tờ', 'Mix loose pulp into a mucilage vat and lift sheets with a screen') }
            ],
            wrongFeedback: q('Con kiểm từng cặp bước: bước trước đã tạo ra thứ mà bước sau cần dùng chưa?', 'Check each pair of steps: has the earlier step produced what the next step needs?'),
            hint: q('Chưa nấu vôi thì đã có vôi để rửa sạch chưa, và chưa giã tơi thì đã có bột để hoà bể chưa?', 'Before lime cooking is there lime to rinse, and before pounding is there loose pulp for the vat?'),
            explain: q('Vỏ khô phải ngâm nước cho mềm, nấu với nước vôi để tách chất gắn, rồi rửa sạch vôi và nhặt bỏ vỏ đen. Khi chỉ còn vỏ trắng mới giã tơi thành bột, hoà vào bể có nhựa mò và seo thành tờ.',
              'Dry bark is soaked soft, cooked in limewater to break binders, then rinsed clean of lime and picked free of dark bark. Only then is the white bark pounded into pulp, mixed in the mucilage vat, and formed into sheets.')
          },
          mc('c8dp-p6', 'real-world',
            q('Bảng ghi bốn loại giấy giả sử theo độ dài sợi, lượng lignin còn lại và pH. Gia đình muốn chép cuốn gia phả để giữ hàng trăm năm thì chọn loại nào?',
              'The table lists four made-up papers by fibre length, leftover lignin, and pH. Which paper should a family pick for a genealogy book meant to last centuries?'),
            [
              [q('Loại 1: sợi dài 6 mm, dư ít lignin và pH trên 7', 'Type 1: 6 mm fibres, low lignin, and pH above 7'),
                q('Loại 1 đủ cả ba điều kiện cho giấy bền lâu: sợi dài, ít lignin và pH trên 7.', 'Type 1 meets all three lasting-paper traits: long fibres, low lignin, and pH above 7.'), true],
              [q('Loại 2 vì có sợi dài 9 mm, dài nhất trong cả bảng', 'Type 2: 9 mm fibres, the longest in the whole table'),
                q('Sợi dài giúp giấy dai lúc đầu, nhưng con nhìn cột pH của loại 2 xem: pH 4,5 là môi trường gì?', 'Long fibres help at first, yet check Type 2’s pH column: what kind of environment is pH 4.5?')],
              [q('Loại 3 vì pH 8,0 không có acid nên giữ lâu nhất', 'Type 3: pH 8.0 is acid-free so it lasts longest'),
                q('pH 8,0 không có acid, nhưng con xem thêm độ dài sợi và lượng lignin của loại 3.', 'pH 8.0 has no acid, yet check Type 3’s fibre length and leftover lignin too.')],
              [q('Loại 4 vì nhiều lignin sẽ dán chặt các sợi ngắn lại', 'Type 4: high lignin glues the short fibres together'),
                q('Lignin còn nhiều kèm pH 5,0 khiến tờ giấy bền hơn hay lại nhanh ố vàng, giòn gãy?', 'Do high lignin and pH 5.0 make paper last longer, or yellow and turn brittle faster?')]
            ],
            q('Giấy bền lâu cần đồng thời sợi dài, ít lignin và không có acid. Loại 2 có pH 4,5 nên tính acid sẽ cắt dần sợi; loại 3 và 4 sợi ngắn, nhiều lignin. Chỉ loại 1 đạt đủ cả ba mặt.',
              'Lasting paper needs long fibres, low lignin, and no acid together. Type 2 is acidic at pH 4.5, which cuts fibres; Types 3 and 4 have short fibres and high lignin. Only Type 1 meets all three.'),
            { svg: figP6, alt: q('Bảng bốn loại giấy: loại 1 sợi 6 mm, lignin ít, pH 7,5; loại 2 sợi 9 mm, lignin ít, pH 4,5; loại 3 sợi 2 mm, lignin nhiều, pH 8,0; loại 4 sợi 2 mm, lignin nhiều, pH 5,0.', 'Table of four papers: type 1 fibre 6 mm, low lignin, pH 7.5; type 2 fibre 9 mm, low lignin, pH 4.5; type 3 fibre 2 mm, high lignin, pH 8.0; type 4 fibre 2 mm, high lignin, pH 5.0.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế khi chọn và giữ giấy bền lâu. Các tình huống đều là giả sử.',
          'Three real-world situations about choosing and preserving lasting paper. All scenarios are made up.'),
        questions: [
          mc('c8dp-a1', 'explain',
            q('Một tờ báo cũ để trên bệ cửa sổ vài tháng đã ngả vàng và giòn gãy, còn bức tranh Đông Hồ trên giấy dó cất nơi khô mát vẫn dai. Vì sao?',
              'An old newspaper left on a windowsill for months turned yellow and brittle, while a Dong Ho print on do paper kept cool and dry stays tough. Why?'),
            [
              [q('Báo cũ bám nhiều bụi ngoài cửa sổ nên bị vàng và gãy', 'Window dust settled on the newspaper and made it snap'),
                q('Lau sạch bụi đi thì tờ báo cũ có hết vàng và dai trở lại không?', 'If you wipe off the dust, does the old newspaper turn white and tough again?')],
              [q('Giấy dó dày hơn giấy báo rất nhiều nên không thể rách', 'Do paper is far thicker than newsprint so it never tears'),
                q('Nhiều tờ giấy dó truyền thống rất mỏng và nhẹ, thậm chí mỏng hơn cả giấy in thường.', 'Many traditional do-paper sheets are very thin and light, even thinner than printer paper.')],
              [q('Báo nhiều lignin, gặp nắng ẩm; giấy dó sợi dài, khô mát', 'Newsprint holds lignin in sun; do paper has long fibres'),
                q('Giấy báo từ bột gỗ còn nhiều lignin gặp nắng ẩm, còn giấy dó sợi dài, ít lignin và cất khô mát.', 'Wood-pulp newsprint has high lignin in light and damp, while do paper has long low-lignin fibres kept cool and dry.'), true],
              [q('Mực in tranh Đông Hồ phủ kín mặt giấy như lớp nhựa', 'Dong Ho ink coats the whole sheet like a plastic film'),
                q('Phần nền giấy dó không phủ mực quanh tranh vẫn giữ được độ dai suốt nhiều chục năm.', 'The unprinted margins of do paper around the picture stay tough for decades too.')]
            ],
            q('Giấy báo làm từ bột gỗ còn nhiều lignin, lại phơi nắng ẩm trên bệ cửa sổ nên mau ố vàng, sinh chất có tính acid cắt ngắn sợi cellulose. Giấy dó sợi dài, ít lignin và được cất nơi khô mát nên bền dai lâu hơn.',
              'Newsprint made from wood pulp keeps lots of lignin, and windowsill sun and moisture speed yellowing and acid breakdown of cellulose. Do paper has long, low-lignin fibres and cool, dry storage keeps it tough.'),
            { svg: figA1, alt: q('Bên trái là tờ báo cũ vàng rách dưới ánh nắng; ở giữa là bức tranh giấy dó còn nguyên; bên phải là ô dấu hỏi.', 'On the left, a yellowed cracked newspaper under the sun; in the middle, an intact do-paper print; on the right, a question mark box.') }),
          mc('c8dp-a2', 'real-world',
            q('Nhà con có cuốn sổ viết tay cũ của ông muốn giữ bền thêm nhiều chục năm. Cách bảo quản nào tốt nhất?',
              'Your family wants to preserve Grandpa’s old handwritten notebook for decades more. Which storage method is best?'),
            [
              [q('Mở cuốn sổ ra phơi nắng gắt hằng tháng để trang giấy khỏi mốc', 'Set the notebook in bright midday sun monthly to stop mould'),
                q('Ánh nắng gắt chiếu thẳng lên giấy cũ sẽ làm sợi giấy bền hơn hay mau vàng giòn hơn?', 'Does harsh sunlight make old paper last longer, or yellow and grow brittle faster?')],
              [q('Bọc sát từng tờ báo cũ quanh cuốn sổ để che bụi bẩn', 'Wrap the notebook tightly in old newsprint to block dust'),
                q('Giấy báo cũ còn nhiều lignin và dễ sinh acid. Để sát lâu ngày, acid có thấm sang sổ không?', 'Old newsprint has high lignin and turns acidic. Pressed against the notebook, can acid transfer over?')],
              [q('Xịt nhẹ nước vôi loãng lên từng trang cho giấy trung tính', 'Spray dilute limewater onto every page to make it neutral'),
                q('Nước vôi vừa ăn da vừa làm ướt nhũn, loang mực và có thể phá hỏng trang giấy cũ.', 'Limewater burns skin, wets the pages, smears ink, and can ruin fragile old paper.')],
              [q('Cất trong hộp giấy không acid, đặt nơi khô mát, tránh nắng', 'Keep it in an acid-free box in a cool, dry, shaded place'),
                q('Tránh acid, hơi ẩm và ánh nắng giúp sợi cellulose đỡ bị cắt ngắn theo thời gian.', 'Avoiding acid, moisture, and sunlight helps keep cellulose fibres from breaking down over time.'), true]
            ],
            q('Hộp giấy không acid ngăn acid thấm vào sổ; nơi khô mát và tránh nắng làm chậm phản ứng cắt chuỗi cellulose. Không bọc sát giấy báo cũ, không phơi nắng và không tự xịt hoá chất lên giấy quý.',
              'An acid-free box keeps acid away, while cool, dry, shaded storage slows cellulose breakdown. Avoid wrapping in old newsprint, sunbathing the pages, or spraying chemicals onto treasured paper.'),
            { svg: figA2, alt: q('Cuốn sổ viết tay cũ của ông có mũi tên chỉ sang ô dấu hỏi hỏi cách bảo quản tốt nhất.', 'Grandpa’s old handwritten notebook points to a question mark box asking for the best storage method.') }),
          {
            id: 'c8dp-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con hỏi: “Sao thợ không giã luôn vỏ cây dó tươi cho nhanh mà phải mất công nấu với nước vôi?” Con trả lời bạn thế nào?',
              'A friend asks: “Why don’t papermakers just pound fresh do bark straight away instead of cooking it in limewater?” How do you answer?'),
            figure: { svg: figA3, alt: q('Mảnh vỏ cây dó tươi chỉ mũi tên sang cối chày giã và khung dấu hỏi hỏi vì sao không giã luôn vỏ tươi.', 'Fresh do bark points to a mortar and pestle and a question mark box asking why not pound fresh bark straight away.') },
            points: [
              q('Sợi cellulose trong vỏ dó bị các chất gắn (pectin, phần lignin) dán chặt với nhau.', 'Cellulose fibres in do bark are glued tight by binders like pectin and some lignin.'),
              q('Giã trực tiếp vỏ tươi khó tách sợi tơi, lại làm sót nhiều chất gắn khiến giấy mau hỏng.', 'Pounding fresh bark barely frees fibres and leaves binders that weaken paper.'),
              q('Nấu nước vôi (tính base) giúp phân huỷ chất gắn để sợi bền rời ra, dễ giã tơi và lâu bền.', 'Cooking in alkaline limewater breaks binders so tough fibres separate cleanly and last.')
            ],
            model: q('Trong vỏ dó tươi, các sợi cellulose bị pectin và lignin gắn chặt lắm. Giã luôn thì sợi khó tơi, lại sót nhiều chất gắn khiến giấy mau ố giòn. Nấu với nước vôi có tính base giúp phân huỷ chất gắn để giữ lại sợi dài sạch, làm ra giấy bền lâu hơn.',
              'In fresh do bark, long cellulose fibres are glued tight by pectin and lignin. Pounding it straight away barely frees the fibres and leaves binders that make paper turn brittle. Cooking in alkaline limewater breaks those binders so clean long fibres form lasting paper.'),
            explain: q('Câu trả lời tốt nêu được vỏ tươi có chất gắn dán chặt các sợi cellulose nên giã thẳng khó tơi và làm giấy kém bền, còn nước vôi có tính base giúp phân huỷ chất gắn trước khi giã.',
              'A strong answer notes that binders hold cellulose fibres tight in fresh bark so pounding alone leaves impure clumps, while alkaline limewater breaks binders down first.')
          }
        ],
        mission: q('Ở nhà không dùng vôi hay hoá chất: xé nhỏ vài mẩu giấy vụn không bóng, ngâm trong bát nước ấm (không dùng nước nóng) rồi khuấy đều cho tơi thành bột. Trải mỏng bột lên miếng vải màn hay rây lọc, ép nhẹ bằng khăn khô rồi để khô hẳn. Soi tờ giấy mới trước ánh đèn để nhìn các sợi đan chéo vào nhau.',
          'At home, use no lime or chemicals: tear a few scraps of uncoated waste paper, soak them in warm (not hot) water, and stir into loose pulp. Spread a thin layer onto cheesecloth or a fine strainer, press gently with a dry towel, and let it dry completely. Hold your new sheet to the light to see the criss-crossed fibres.')
      },
      review: {
        cards: [
          { id: 'c8dp-r1', front: q('Vì sao phải nấu vỏ cây dó với nước vôi mà không chỉ nấu với nước lã?', 'Why is do bark cooked in limewater rather than plain water?'),
            back: q('Nước vôi chứa Ca(OH)₂ có tính base làm phân huỷ, hoà tan chất gắn (pectin, phần lignin) để sợi cellulose bền hơn tách rời ra. Nước lã không làm phân huỷ được các chất gắn ấy.', 'Alkaline Ca(OH)₂ limewater breaks down and dissolves binders (pectin, some lignin) so tougher cellulose fibres separate. Plain water cannot break those binders down.') },
          { id: 'c8dp-r2', front: q('Trong nghề làm giấy dó, bước nào là biến đổi hoá học và những bước nào là biến đổi vật lí?', 'In making do paper, which step is a chemical change and which are physical changes?'),
            back: q('Nấu vỏ dó với nước vôi là biến đổi hoá học vì chất gắn bị phân huỷ thành chất khác. Ngâm, rửa, giã cho sợi tơi, seo thành tờ và ép phơi khô là các biến đổi vật lí.', 'Cooking bark in limewater is a chemical change as binders break down. Soaking, rinsing, pounding fibres loose, forming sheets, and drying are physical changes.') },
          { id: 'c8dp-r3', front: q('Nhựa cây mò pha vào bể bột giấy có vai trò gì?', 'What is the role of mo-tree mucilage added to the pulp vat?'),
            back: q('Nhựa cây mò giúp nước trong bể sánh hơn để sợi lơ lửng, thoát nước chậm khi seo nên sợi trải đều thành tờ mỏng và các tờ ướt dễ bóc tách nhau ra.', 'Mo-tree mucilage thickens vat water so fibres stay suspended and drain slowly, spreading into an even thin sheet and keeping wet sheets easy to peel apart.') },
          { id: 'c8dp-r4', front: q('Vì sao giấy dó giữ được cả trăm năm trong khi giấy báo mau ố vàng và giòn?', 'Why can do paper last for centuries while newsprint yellows and turns brittle fast?'),
            back: q('Giấy dó có sợi cellulose dài, ít lignin và không có acid. Giấy báo còn nhiều lignin nên dễ ngả vàng, sinh acid; acid gặp hơi ẩm cắt dần chuỗi cellulose làm giấy giòn.', 'Do paper has long cellulose fibres, little lignin, and no acid. Newsprint keeps lots of lignin that yellows and forms acid; with moisture, acid cuts cellulose chains.') },
          { id: 'c8dp-r5', front: q('Cần nhớ nguyên tắc an toàn nào quanh vôi sống, nước vôi và nồi nấu vỏ?', 'What safety rules matter around quicklime, limewater, and boiling bark pots?'),
            back: q('Vôi sống và nước vôi ăn da, bắn vào mắt rất nguy hiểm; nồi nấu sôi rất nóng. Chỉ người lớn làm, con không tự pha vôi hay đến gần nồi đang sôi.', 'Quicklime and limewater burn skin and seriously harm eyes; boiling pots scald. Only adults handle them; never mix lime or go near boiling pots.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
