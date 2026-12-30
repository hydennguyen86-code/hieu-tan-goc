/* Lesson: c8-lacquer — Phơi nắng không khô, sao sơn mài lại khô trong buồng ẩm? /
 * Why does lacquer harden in a damp room, not in the sun?:
 * vì sao sơn ta là nhựa cây sơn trồng ở Phú Thọ gồm các phân tử nhỏ của dầu sơn, nước và một ít
 * enzyme (chất xúc tác sinh học do cây tạo ra); khác với sơn tường, sơn móng khô chủ yếu do dung
 * môi bay hơi (biến đổi vật lí), sơn ta cứng nhờ các phân tử nhỏ phản ứng với oxygen nối thành
 * mạng lưới lớn, rắn, không tan (biến đổi hoá học tạo chất mới); vì sao enzyme cần có nước mới
 * làm việc nên phải ủ trong buồng ẩm khoảng 70–90%, ấm vừa khoảng 20–30 °C, còn trời hanh khô thì
 * sơn dính mãi hoặc chỉ se mặt trên, bên dưới còn ướt; vì sao phải quét nhiều lớp mỏng, ủ cứng
 * từng lớp rồi mài phẳng dưới nước; vì sao đồ sơn ta đã cứng bền với nước, cồn nhưng nhạy với nắng
 * gắt; đọc bảng thử buồng ủ, tính lượng sơn sống, chọn cách trưng bày và nguyên tắc an toàn quanh
 * nhựa sơn ta chưa cứng (bài mở rộng của phần Phản ứng hoá học, Tốc độ phản ứng và chất xúc tác,
 * KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Ebert và Schilling, Studies in Conservation 2016 (sơn mài Việt Nam thế kỉ 20),
 *   https://www.tandfonline.com/doi/full/10.1080/00393630.2016.1227051 [trích]:
 *   khác với sơn phương Tây khô do dung môi bay hơi, sơn châu Á cứng nhờ phản ứng hai bước, bước
 *   đầu do enzyme có sẵn trong nhựa khởi động khi độ ẩm cao; bền với dung môi nhờ mạng lưới; nhạy
 *   với ánh sáng; vùng sơn chính ở Việt Nam là Phú Thọ; nhựa trắng đục gặp không khí hoá nâu.
 * - Getty,
 *   https://www.getty.edu/projects/characterization-asian-european-lacquers/lacquer-formulations/ [trích]:
 *   mỗi lớp được ủ ở độ ẩm cao (nhờ enzyme tự nhiên) rồi để khô; nhiều lớp, thường hơn hai mươi;
 *   nhựa tươi gây kích ứng da.
 * - Scientific Reports 2020,
 *   https://pmc.ncbi.nlm.nih.gov/articles/PMC7393129/ [trích]:
 *   nước giữ cho enzyme làm việc; phải có oxygen.
 * - Polymers 2021,
 *   https://pmc.ncbi.nlm.nih.gov/articles/PMC8123403/ [trích]:
 *   thử ở 20–25 °C, độ ẩm 70–85%; nhựa Việt Nam cứng hẳn sau khoảng 48 giờ.
 * - Vogl 2000, J. Polym. Sci. A [trích]:
 *   ủ ở độ ẩm 65–80%; không khí khô thì khó cứng; lớp rất mỏng; nhiệt độ cao làm enzyme mất tác dụng.
 * - Hà Nội Online 22/07/2024,
 *   https://hanoionline.vn/nguoi-tro-chuyen-voi-son-ta-246253306.htm [trích]:
 *   nghệ nhân Vũ Huy Mến, làng Hạ Thái: sơn ta khô trong ẩm, buồng ủ phải tưới nước; mỗi nước sơn
 *   để qua 24 tiếng; 12 nước; hơi sơn làm người không quen bị ngứa.
 * - Tuổi Trẻ 20/11/2018,
 *   https://tuoitre.vn/tranh-son-mai-khong-phai-ai-cung-dam-dan-than-20181118193619671.htm [trích]:
 *   hanh khô thì mặt trên se lại, dưới vẫn chưa khô; nhiều hoạ sĩ bị dị ứng nặng.
 * - Báo Quốc tế 14/05/2022,
 *   https://baoquocte.vn/son-ta-ve-dep-tu-chat-lieu-truyen-thong-183549.html [trích]:
 *   cần độ ẩm từ 85%, khoảng 20 °C trở lên.
 * - Cục Di sản văn hoá, nghề sơn mài Tương Bình Hiệp,
 *   https://dsvh.gov.vn/Upload/files/5721_Nghe%20Son%20mai%20o%20Tuong%20Binh%20Hiep.pdf [trích]:
 *   di sản quốc gia 06/4/2016; nhiều nơi nay dùng sơn công nghiệp (loại này khô kiểu khác).
 *
 * Lưu ý số liệu và phạm vi: các tài liệu ghi độ ẩm khác nhau nên bài nói "khoảng 70–90%" và ấm
 * vừa "khoảng 20–30 °C". Bài chỉ nói về sơn ta từ cây sơn, không nói về sơn công nghiệp. Không
 * dùng thuật ngữ ngoài lớp 8. Mọi con số bài tính, bảng thử bốn buồng ủ và tình huống thử trong
 * trò chơi 1, bài tập đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-lacquer/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, board = D.board, chamber = D.chamber,
    drop = D.drop, thermo = D.thermo, jar = D.jar, sun = D.sun,
    checkMark = D.checkMark, crossMark = D.crossMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    LINE = '#334155', SURF = '#0284c7', WATER = '#bae6fd', MIST = '#e0f2fe',
    AMBER = '#d97706', ORANGE = '#ea580c', SLATE = '#64748b',
    WOOD = '#92400e', WOOD_LT = '#d97706', SAP = '#fef3c7', LACQ = '#78350f',
    LACQ_DARK = '#451a03', SHINE = '#fbbf24';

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

  /* ---------- hook figure: freshly coated board put into a damp cabinet -> why? ---------- */
  var figHook = card(
    board(36, 54, 114, 92, LACQ, INK) +
    rect(78, 22, 16, 30, WOOD_LT, WOOD, 2, 4) +
    rect(74, 48, 24, 10, LACQ_DARK, INK, 1.8, 2) +
    go(164, 96, 218, 96, SURF, 5) +
    chamber(234, 34, 136, 122, MIST) +
    drop(252, 56, 5, SURF, BLUE) + drop(352, 56, 5, SURF, BLUE) +
    rect(266, 50, 72, 78, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(302, 102, '?', RED, 36) +
    lab(100, 198, 'mới quét sơn', 'freshly coated', INK) +
    lab(300, 198, 'ủ tủ ẩm: sao?', 'damp box: why?', BLUE),
    240
  );

  /* ---------- learning chain 1: tree sap -> solvent evaporation -> oxygen network -> enzyme needs water ---------- */
  var figSap = card(
    rect(34, 28, 34, 124, WOOD, INK, 2.2, 6) +
    path('M68,68 L94,82', LINE, 3, ' stroke-linecap="round"') +
    drop(96, 98, 6, SAP, AMBER) +
    rect(72, 116, 48, 34, '#cbd5e1', LINE, 2, 6) +
    rect(78, 126, 36, 18, SAP, null, 0, 4) +
    go(136, 94, 186, 94, AMBER, 5) +
    dot(286, 94, 58, '#fffbeb', AMBER) +
    dot(260, 78, 9, AMBER, WOOD) + dot(292, 68, 9, AMBER, WOOD) + dot(314, 94, 9, AMBER, WOOD) +
    dot(268, 114, 9, AMBER, WOOD) + dot(300, 118, 9, AMBER, WOOD) +
    drop(248, 100, 5, SURF, BLUE) + drop(322, 74, 5, SURF, BLUE) +
    dot(286, 94, 7, GREEN, INK) +
    lab(200, 198, 'dầu sơn, nước và enzyme', 'oil, water, and enzymes', WOOD),
    240
  );

  var figEvap = card(
    rect(26, 92, 134, 56, '#cbd5e1', LINE, 2.2, 8) +
    rect(26, 66, 134, 28, '#93c5fd', BLUE, 2, 4) +
    dot(54, 80, 4.5, BLUE) + dot(92, 80, 4.5, BLUE) + dot(130, 80, 4.5, BLUE) +
    go(56, 62, 56, 28, SURF, 3.5) + go(94, 62, 94, 28, SURF, 3.5) + go(132, 62, 132, 28, SURF, 3.5) +
    go(174, 96, 224, 96, SURF, 5) +
    rect(238, 92, 136, 56, '#cbd5e1', LINE, 2.2, 8) +
    rect(238, 78, 136, 16, '#93c5fd', BLUE, 2, 4) +
    dot(266, 86, 4.5, BLUE) + dot(304, 86, 4.5, BLUE) + dot(342, 86, 4.5, BLUE) +
    lab(200, 198, 'bay hơi: biến đổi vật lí', 'evaporation: physical', BLUE),
    240
  );

  var figNetwork = card(
    rect(24, 42, 132, 110, SAP, AMBER, 2.2, 10) +
    dot(56, 74, 9, AMBER, WOOD) + dot(116, 72, 9, AMBER, WOOD) +
    dot(62, 122, 9, AMBER, WOOD) + dot(122, 124, 9, AMBER, WOOD) +
    dot(88, 96, 5, SURF, BLUE) + dot(136, 98, 5, SURF, BLUE) +
    go(170, 96, 224, 96, RED, 5) +
    rect(238, 42, 138, 110, '#fef3c7', LACQ, 2.4, 10) +
    path('M268,72 H344 M268,122 H344 M268,72 V122 M306,72 V122 M344,72 V122', LACQ, 4) +
    dot(268, 72, 8, LACQ, INK) + dot(306, 72, 8, LACQ, INK) + dot(344, 72, 8, LACQ, INK) +
    dot(268, 122, 8, LACQ, INK) + dot(306, 122, 8, LACQ, INK) + dot(344, 122, 8, LACQ, INK) +
    lab(200, 198, 'nối mạng lưới: chất mới', 'linked mesh: new solid', RED),
    240
  );

  var figEnzyme = card(
    rect(22, 44, 152, 108, '#fef3c7', SLATE, 2.2, 10) +
    dot(58, 94, 9, AMBER, WOOD) + dot(96, 94, 9, GREEN, INK) + dot(134, 94, 9, AMBER, WOOD) +
    dot(96, 126, 5, SURF, BLUE) +
    crossMark(152, 64, 8) +
    path('M200,20 V164', '#cbd5e1', 2) +
    rect(226, 44, 152, 108, MIST, GREEN, 2.2, 10) +
    drop(252, 66, 5, SURF, BLUE) + drop(314, 66, 5, SURF, BLUE) +
    path('M260,104 H340', LACQ, 4) +
    dot(260, 104, 8, LACQ, INK) + dot(300, 104, 9, GREEN, INK) + dot(340, 104, 8, LACQ, INK) +
    checkMark(356, 64) +
    lab(100, 198, 'thiếu nước', 'no water', RED) +
    lab(300, 198, 'có nước giúp', 'water helps', GREEN),
    240
  );

  /* ---------- learning chain 2: curing room 70-90%, 20-30 C -> dry air skins over ---------- */
  var figRoom = card(
    chamber(24, 34, 160, 122, MIST) +
    board(56, 58, 72, 70, LACQ, INK) +
    drop(42, 54, 5, SURF, BLUE) + drop(144, 54, 5, SURF, BLUE) +
    thermo(162, 52, 80, 0.65, ORANGE) +
    rect(206, 36, 174, 52, '#e0f2fe', BLUE, 2.2, 10) +
    same(293, 70, '70–90%', BLUE, 22) +
    rect(206, 102, 174, 52, '#ffedd5', ORANGE, 2.2, 10) +
    same(293, 136, '20–30 °C', ORANGE, 22) +
    lab(200, 198, 'buồng ủ ẩm và ấm vừa', 'warm, damp curing room', BLUE),
    240
  );

  var figDrySkin = card(
    sun(74, 42, 12) +
    path('M130,36 H220 M150,52 H240', AMBER, 3, ' stroke-linecap="round"') +
    rect(46, 118, 308, 34, WOOD_LT, WOOD, 2.2, 6) +
    rect(46, 86, 308, 32, '#fde68a', AMBER, 2, 4) +
    dot(106, 102, 4.5, ORANGE) + dot(180, 102, 4.5, ORANGE) + dot(264, 102, 4.5, ORANGE) +
    rect(46, 74, 308, 12, LACQ_DARK, INK, 2, 3) +
    lab(200, 198, 'khô: trên se, dưới ướt', 'dry: top skin, wet inside', RED),
    240
  );

  /* ---------- learning chain 3: thin coats -> thick coat blocks O2 -> wet sanding -> water/alcohol vs sun ---------- */
  var figThin = card(
    rect(46, 122, 308, 30, WOOD_LT, WOOD, 2.2, 6) +
    rect(46, 108, 308, 12, LACQ_DARK, INK, 1.8, 3) +
    rect(46, 94, 308, 12, LACQ, INK, 1.8, 3) +
    rect(46, 80, 308, 12, LACQ_DARK, INK, 1.8, 3) +
    go(104, 30, 104, 72, SURF, 4.5) +
    go(200, 30, 200, 72, SURF, 4.5) +
    go(296, 30, 296, 72, SURF, 4.5) +
    lab(200, 198, 'lớp mỏng: O₂ thấm đều', 'thin coats: O₂ reaches in', BLUE),
    240
  );

  var figThick = card(
    rect(46, 124, 308, 28, WOOD_LT, WOOD, 2.2, 6) +
    rect(46, 82, 308, 42, '#fde68a', AMBER, 2, 4) +
    dot(112, 104, 5, ORANGE) + dot(200, 104, 5, ORANGE) + dot(288, 104, 5, ORANGE) +
    rect(46, 68, 308, 14, LACQ_DARK, INK, 2.2, 3) +
    go(118, 28, 118, 60, RED, 4.5) +
    go(200, 28, 200, 60, RED, 4.5) +
    go(282, 28, 282, 60, RED, 4.5) +
    lab(200, 198, 'quá dày: trong còn ướt', 'too thick: wet inside', RED),
    240
  );

  var figWetSand = card(
    rect(24, 114, 142, 34, LACQ, INK, 2.2, 6) +
    rect(62, 86, 66, 26, '#e2e8f0', LINE, 2, 5) +
    drop(50, 74, 5, SURF, BLUE) + drop(140, 74, 5, SURF, BLUE) +
    path('M42,60 H148', SURF, 3, ' stroke-linecap="round"') +
    go(178, 100, 224, 100, SURF, 5) +
    board(240, 62, 134, 86, LACQ_DARK, GREEN) +
    lab(200, 198, 'mài nước cho phẳng mịn', 'wet-sand each coat flat', BLUE),
    240
  );

  var figCare = card(
    rect(22, 42, 156, 112, '#f1f5f9', GREEN, 2.2, 10) +
    board(44, 88, 106, 48, LACQ_DARK, INK) +
    drop(78, 72, 6, SURF, BLUE) + drop(116, 72, 6, SURF, BLUE) +
    checkMark(158, 60) +
    path('M200,20 V164', '#cbd5e1', 2) +
    rect(222, 42, 156, 112, '#fef3c7', RED, 2.2, 10) +
    sun(272, 66, 11) +
    rect(244, 94, 106, 46, '#a16207', LINE, 2.2, 6) +
    path('M260,108 L292,126 M306,104 L334,128', RED, 2.6, ' stroke-linecap="round"') +
    crossMark(358, 60, 8) +
    lab(100, 198, 'bền nước, cồn', 'resists water', GREEN) +
    lab(300, 198, 'hại bởi nắng', 'sun harms it', RED),
    240
  );

  var figSafety = card(
    jar(66, 46, 86, 98, SAP) +
    path('M86,32 Q94,22 102,32 M116,32 Q124,22 132,32', RED, 2.6, ' stroke-linecap="round"') +
    crossMark(168, 62, 10) +
    '<polygon points="286,44 238,142 334,142" fill="#fef08a" stroke="' + RED + '" stroke-width="4" stroke-linejoin="round"/>' +
    path('M286,72 V106', RED, 5, ' stroke-linecap="round"') +
    dot(286, 122, 4.5, RED) +
    lab(200, 198, 'gây ngứa: chỉ người lớn', 'irritates skin: adults only', RED),
    240
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    jar(26, 36, 62, 76, SAP) +
    go(98, 74, 130, 74, SURF, 5) +
    chamber(140, 26, 106, 92, MIST) +
    drop(164, 52, 5, SURF, BLUE) + drop(222, 52, 5, SURF, BLUE) +
    board(166, 68, 54, 34, LACQ, INK) +
    go(256, 74, 288, 74, RED, 5) +
    board(298, 32, 78, 84, LACQ_DARK, GREEN) +
    path('M20,136 H380', '#cbd5e1', 2) +
    path('M200,144 V266', '#cbd5e1', 2) +
    lab(100, 174, 'phản ứng O₂', 'reacts O₂', RED) +
    lab(300, 174, 'ẩm + enzyme', 'damp + enzyme', BLUE) +
    lab(100, 232, 'lớp sơn mỏng', 'thin coats', GREEN) +
    lab(300, 232, 'tránh nhựa', 'avoid wet sap', WOOD),
    274
  );

  /* ---------- question figures (NO answers shown, neutral frames!) ---------- */
  var figC1 = card(
    rect(18, 42, 106, 110, '#ffffff', SLATE, 2.2, 10) +
    sun(71, 66, 10) +
    rect(34, 96, 74, 42, WOOD_LT, INK, 2, 5) +
    dot(52, 114, 4.5, AMBER) + dot(74, 122, 4.5, AMBER) + dot(92, 112, 4.5, AMBER) +
    rect(144, 42, 106, 110, '#ffffff', SLATE, 2.2, 10) +
    drop(164, 62, 4.5, SURF, BLUE) + drop(230, 62, 4.5, SURF, BLUE) +
    board(160, 88, 74, 48, LACQ_DARK, INK) +
    rect(270, 42, 112, 110, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(200, 198, 'nắng dính, ẩm cứng: sao?', 'sun tacky, damp hard: why?', BLUE),
    244
  );

  var figC2 = card(
    chamber(26, 38, 136, 114, '#fef3c7') +
    rect(46, 68, 96, 50, '#ffffff', SLATE, 2, 8) +
    same(94, 101, '40%', RED, 22) +
    go(176, 96, 224, 96, SURF, 5) +
    rect(240, 42, 126, 108, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(303, 108, '?', RED, 36) +
    lab(200, 198, 'buồng khô 40%: làm sao?', 'dry 40% room: what to do?', BLUE),
    240
  );

  var figP1 = card(
    rect(28, 42, 122, 110, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(89, 108, '?', RED, 36) +
    go(164, 96, 224, 96, BLUE, 5) +
    rect(240, 42, 132, 110, SAP, SLATE, 2.2, 10) +
    drop(284, 94, 18, AMBER, WOOD) +
    dot(334, 76, 8, GREEN, INK) + dot(334, 112, 8, GREEN, INK) +
    lab(100, 198, 'Bài trước', 'Last lesson', INK) +
    lab(300, 198, 'Enzyme sơn', 'Sap enzyme', BLUE),
    240
  );

  var figP2 = card(
    rect(18, 44, 108, 108, '#ffffff', SLATE, 2.2, 10) +
    path('M28,60 H116', LINE, 2.2) +
    rect(48, 64, 48, 54, '#93c5fd', BLUE, 2, 6) +
    dot(60, 132, 3.5, SURF) + dot(84, 138, 3.5, SURF) +
    rect(144, 44, 108, 108, '#ffffff', SLATE, 2.2, 10) +
    board(160, 64, 76, 68, LACQ, INK) +
    rect(270, 44, 112, 108, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(200, 198, 'khô như áo ướt: sai đâu?', 'like wet shirt: what error?', RED),
    244
  );

  var figP3 = card(
    rect(22, 38, 166, 116, MIST, LINE, 2.4, 10) +
    same(70, 74, 'N₂', BLUE, 22) +
    same(144, 74, '80%', BLUE, 22) +
    board(56, 98, 98, 42, LACQ, INK) +
    go(200, 96, 240, 96, BLUE, 5) +
    rect(254, 42, 122, 108, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(315, 108, '?', RED, 36) +
    lab(200, 198, 'chỉ có N₂, sau 2 ngày?', 'only N₂, after 2 days?', RED),
    244
  );

  var figP4 = card(
    jar(22, 34, 76, 98, SAP) +
    go(108, 86, 138, 86, SURF, 4) +
    board(146, 56, 46, 74, LACQ_DARK, INK) +
    rect(202, 22, 190, 56, '#fef9c3', AMBER, 2, 10) +
    lab(297, 45, 'mất 25% nước', '25% water lost', AMBER) +
    rect(202, 92, 190, 56, '#e0f2fe', SURF, 2, 10) +
    lab(297, 115, '12 lớp, 15 g', '12 coats, 15 g', BLUE) +
    lab(200, 200, 'cần ? g sơn sống', 'need ? g raw lacquer', RED),
    248
  );

  var figP5 = card(
    rect(26, 22, 36, 30, WOOD_LT, WOOD, 2, 5) +
    board(338, 18, 36, 36, LACQ_DARK, INK) +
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
    rect(6, 10, 34, 56, '#e0f2fe', SURF, 2, 8) + same(23, 46, '#', BLUE, 22) +
    rect(44, 10, 64, 56, '#e0f2fe', SURF, 2, 8) + lab(76, 33, 'Ẩm', 'RH', BLUE) +
    rect(112, 10, 54, 56, '#e0f2fe', SURF, 2, 8) + same(139, 46, '°C', BLUE, 22) +
    rect(170, 10, 78, 56, '#e0f2fe', SURF, 2, 8) + lab(209, 33, 'Lớp', 'Coat', BLUE) +
    rect(252, 10, 142, 56, '#e0f2fe', SURF, 2, 8) + lab(323, 33, '2 ngày', '2 days', BLUE) +

    rect(6, 72, 34, 56, '#ffffff', SLATE, 2, 8, ' class="test-row"') + same(23, 108, '1', INK, 22) +
    rect(44, 72, 64, 56, '#ffffff', SLATE, 2, 8) + same(76, 108, '80%', INK, 22) +
    rect(112, 72, 54, 56, '#ffffff', SLATE, 2, 8) + same(139, 108, '24', INK, 22) +
    rect(170, 72, 78, 56, '#ffffff', SLATE, 2, 8) + lab(209, 95, 'Mỏng', 'Thin', INK) +
    rect(252, 72, 142, 56, '#ffffff', SLATE, 2, 8) + lab(323, 95, 'Cứng đều', 'All hard', INK) +

    rect(6, 134, 34, 56, '#ffffff', SLATE, 2, 8, ' class="test-row"') + same(23, 170, '2', INK, 22) +
    rect(44, 134, 64, 56, '#ffffff', SLATE, 2, 8) + same(76, 170, '80%', INK, 22) +
    rect(112, 134, 54, 56, '#ffffff', SLATE, 2, 8) + same(139, 170, '24', INK, 22) +
    rect(170, 134, 78, 56, '#ffffff', SLATE, 2, 8) + lab(209, 157, 'Dày', 'Thick', INK) +
    rect(252, 134, 142, 56, '#ffffff', SLATE, 2, 8) + lab(323, 157, 'Trong ướt', 'Wet inside', INK) +

    rect(6, 196, 34, 56, '#ffffff', SLATE, 2, 8, ' class="test-row"') + same(23, 232, '3', INK, 22) +
    rect(44, 196, 64, 56, '#ffffff', SLATE, 2, 8) + same(76, 232, '45%', INK, 22) +
    rect(112, 196, 54, 56, '#ffffff', SLATE, 2, 8) + same(139, 232, '30', INK, 22) +
    rect(170, 196, 78, 56, '#ffffff', SLATE, 2, 8) + lab(209, 219, 'Mỏng', 'Thin', INK) +
    rect(252, 196, 142, 56, '#ffffff', SLATE, 2, 8) + lab(323, 219, 'Còn dính', 'Wet, tacky', INK) +

    rect(6, 258, 34, 56, '#ffffff', SLATE, 2, 8, ' class="test-row"') + same(23, 294, '4', INK, 22) +
    rect(44, 258, 64, 56, '#ffffff', SLATE, 2, 8) + same(76, 294, '75%', INK, 22) +
    rect(112, 258, 54, 56, '#ffffff', SLATE, 2, 8) + same(139, 294, '14', INK, 22) +
    rect(170, 258, 78, 56, '#ffffff', SLATE, 2, 8) + lab(209, 281, 'Mỏng', 'Thin', INK) +
    rect(252, 258, 142, 56, '#ffffff', SLATE, 2, 8) + lab(323, 281, 'Còn mềm', 'Still soft', INK) +

    lab(200, 344, 'chọn cách ủ nào cho mẻ?', 'which curing setup to pick?', RED),
    384
  );

  var figA1 = card(
    rect(18, 44, 108, 108, '#ffffff', SLATE, 2.2, 10) +
    board(32, 88, 80, 44, LACQ_DARK, INK) +
    drop(58, 68, 6, SURF, BLUE) + drop(88, 68, 6, SURF, BLUE) +
    rect(144, 44, 108, 108, '#ffffff', SLATE, 2.2, 10) +
    rect(158, 92, 80, 14, WOOD_LT, WOOD, 2, 4) +
    dot(198, 88, 10, AMBER, WOOD) +
    drop(198, 62, 6, '#fde047', AMBER) +
    rect(270, 44, 112, 108, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(100, 198, 'cứng: bền', 'cured: stays', INK) +
    lab(300, 198, 'tươi: sạch?', 'fresh: wipes?', BLUE),
    244
  );

  var figA2 = card(
    rect(44, 44, 128, 108, WOOD, INK, 2.5, 6) +
    rect(56, 56, 104, 84, LACQ_DARK, SHINE, 2, 4) +
    path('M82,114 Q108,74 134,114', SHINE, 2.6, ' stroke-linecap="round"') +
    dot(108, 84, 7, '#f9a8d4', SHINE) +
    go(188, 98, 236, 98, SURF, 5) +
    rect(252, 44, 116, 108, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 110, '?', RED, 36) +
    lab(200, 198, 'treo, giữ tranh cách nào?', 'how to hang and care?', BLUE),
    244
  );

  var figA3 = card(
    rect(26, 48, 86, 42, '#cbd5e1', SLATE, 2, 16) +
    drop(48, 112, 5, SURF, BLUE) + drop(70, 122, 5, SURF, BLUE) + drop(92, 112, 5, SURF, BLUE) +
    go(124, 96, 162, 96, SURF, 5) +
    chamber(174, 46, 86, 96, MIST) +
    board(194, 70, 46, 46, LACQ, INK) +
    go(270, 96, 302, 96, LINE, 5) +
    rect(312, 48, 70, 94, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(347, 108, '?', RED, 34) +
    lab(200, 186, 'trời ẩm, sao thợ thích?', 'damp air: why good?', BLUE),
    228
  );

  var altNetwork = q('Bên trái là các phân tử nhỏ dầu sơn đứng rời cùng hạt oxygen; bên phải chúng nối thành mạng lưới rắn màu nâu sẫm.',
    'On the left, separate small lacquer oil molecules sit near oxygen; on the right, they link into a dark solid network.');
  var altRoom = q('Buồng ủ sơn ẩm có giọt nước và nhiệt kế, bên cạnh ghi khoảng 70–90% độ ẩm và 20–30 °C.',
    'A damp curing room with water drops and a thermometer sits beside labels reading 70–90% humidity and 20–30 °C.');
  var altThin = q('Ba lớp sơn ta mỏng xếp chồng trên mặt gỗ có các mũi tên khí oxygen thấm đều từ trên xuống.',
    'Three thin lacquer coats stacked on wood have oxygen arrows reaching evenly down from the surface.');
  var altSafety = q('Hũ nhựa sơn ta tươi có nét gạch chéo đỏ đặt cạnh biển tam giác cảnh báo nhắc tránh ngứa lở da, chỉ người lớn làm.',
    'A jar of fresh raw lacquer with a red cross sits beside a yellow warning triangle reminding of skin rashes: adults only.');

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
    id: 'c8-lacquer',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng hoá học lớp 8. Phơi nắng không khô, sao sơn mài lại khô trong buồng ẩm?',
      'Grade 8 chemistry extension. Why does lacquer harden in a damp room, not in the sun?'),
    terms: [
      q('sơn ta', 'traditional tree lacquer'),
      q('tấm vóc', 'lacquer base board'),
      q('buồng ủ ẩm', 'damp curing room'),
      q('enzyme xúc tác', 'enzyme catalyst'),
      q('mài nước', 'wet sanding')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'HTV - Đài Hà Nội', verified: '2026-12-27', title: q('Tuyệt kỹ dưới lớp sơn: Hành trình khôi phục sơn mài truyền thống', 'Reviving traditional Vietnamese lacquer (Vietnamese)'), url: 'https://www.youtube.com/watch?v=dhaGJzJ3ngU' },
      { kind: 'video', lang: 'en', source: 'Getty Museum', verified: '2026-12-27', title: q('Làm đồ sơn mài Nhật Bản (tiếng Anh)', 'Bone, Flesh, Skin: The Making of Japanese Lacquer'), url: 'https://www.youtube.com/watch?v=NJknAo0temI' }
    ],
    steps: {
      hook: {
        scenario: q('Ở nhiều xưởng sơn mài truyền thống, thợ vừa quét một lớp sơn ta lên mặt gỗ. Thay vì đem ra phơi giữa trưa nắng hanh, thợ lại cất ngay vào chiếc tủ kín có vẩy nước ẩm.',
          'In many traditional lacquer workshops, a maker brushes a coat of tree lacquer onto wood. Instead of setting it out in dry midday sun, they put it straight into a closed, damp cabinet.'),
        prompt: q('Theo con, vì sao thợ lại cho tấm gỗ mới quét sơn ta vào tủ ẩm chứ không phơi nắng?',
          'Why do you think the maker puts the freshly lacquered board into a damp cabinet instead of the sun?'),
        figure: { svg: figHook, alt: q('Tấm gỗ vừa quét lớp sơn ta có mũi tên chỉ vào chiếc tủ kín ẩm chứa dấu hỏi ở giữa.',
          'A freshly lacquered wooden board points into a closed damp cabinet with a question mark inside.') },
        options: [
          { text: q('Để chắn bụi bay vào, còn phơi nắng hanh mới mau khô nhất', 'To keep dust off, while dry sun still dries it fastest') },
          { text: q('Vì lớp sơn ta cần có không khí ẩm mới cứng lại được', 'Because tree lacquer needs damp air to harden well') },
          { text: q('Để nước rửa bớt lớp sơn thừa cho mặt gỗ mỏng đều', 'So water washes extra sap off to thin the layer') }
        ],
        answer: 1,
        reveal: q('Sơn ta không khô bằng cách phơi nắng hanh như nhiều loại sơn khác. Lớp sơn này lại cần không khí ẩm mới cứng dần được. Thật ngược đời, trời nắng hanh đôi khi làm lớp sơn lâu cứng hẳn. Điều gì đang xảy ra bên trong lớp sơn ta?',
          'Tree lacquer does not harden by baking in dry sun like ordinary paints. It actually needs damp air to harden properly. Dry sunny weather can leave it sticky for a long time. What is happening inside that coat of lacquer?')
      },
      explore: {
        intro: q('Mọi tấm thử ở trò 1 đều là giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All test boards in Game 1 are made up. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'c8-lacquer/lab',
        tasks: [
          { id: 'c8lq-t1', auto: true, text: q('Mở Lớp sơn cứng nhanh hay chậm? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Faster or slower hardening? Get 4 cases right on the first guess.') },
          { id: 'c8lq-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell you? Get 4 cases right on the first guess.') },
          { id: 'c8lq-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: sơn tường khô nhờ bay hơi khác gì với cách sơn ta cứng lại?', 'Answer for yourself, then tick: how does wall paint drying by evaporation differ from tree lacquer hardening?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bên trong giọt nhựa sơn ta', 'Inside a drop of tree lacquer'),
            items: [
              { svg: figSap, alt: q('Thân cây sơn nhỏ giọt nhựa trắng đục vào bát, phóng to thấy các phân tử nhỏ dầu sơn, nước và enzyme xanh.', 'A lacquer tree drips milky sap into a bowl, magnified to show small oil molecules, water, and green enzymes.'),
                text: q('Sơn ta là nhựa cây sơn ở Phú Thọ, gồm phân tử nhỏ dầu sơn, nước và ít enzyme.', 'Traditional lacquer comes from Phu Tho trees, holding small oil molecules, water, and a little enzyme.') },
              { svg: figEvap, alt: q('Lớp sơn tường có các mũi tên dung môi bay hơi lên trên, để lại lớp màng cùng chất cũ.', 'A coat of wall paint has solvent arrows evaporating upward, leaving a layer of the same substance.'),
                text: q('Sơn tường, sơn móng khô chủ yếu nhờ dung môi bay hơi, không tạo chất mới: biến đổi vật lí.', 'Wall paint and nail polish dry mainly as solvents evaporate with no new substance: a physical change.') },
              { svg: figNetwork, alt: altNetwork,
                text: q('Sơn ta cứng nhờ các phân tử nhỏ phản ứng với oxygen, nối thành mạng lưới rắn, tạo chất mới.', 'Tree lacquer hardens as small molecules react with oxygen, linking into a solid network: a new substance.') },
              { svg: figEnzyme, alt: q('Bên trái thiếu nước có dấu gạch chéo đỏ, phân tử tách rời; bên phải có nước giúp enzyme nối phân tử kèm dấu tích xanh.', 'On the left without water, molecules stay separate beside a red cross; on the right, water helps enzymes link them beside a green check.'),
                text: q('Enzyme do cây tạo ra là chất xúc tác đẩy nhanh phản ứng đó, nhưng enzyme cần nước mới làm việc.', 'Natural tree enzymes act as catalysts speeding that reaction, yet they need water to keep working.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8lq-c1', 'explain',
              q('Giả sử hai tấm vóc cùng quét một lớp sơn ta: tấm để chỗ nắng hanh cả ngày vẫn dính tay thợ đeo găng, tấm trong buồng ẩm đã cứng. Vì sao?',
                'Suppose two boards get one lacquer coat: left in dry sun all day it stays tacky to a gloved hand, while one in a damp room hardens. Why?'),
              [
                [q('Nắng hanh chiếu nóng làm dầu sơn chảy lỏng nên không đông lại', 'Dry sunny heat keeps melting the oil so it will not solidify'),
                  q('Ngoài trời nắng hanh, nhiệt độ đâu đủ cao để nấu chảy màng sơn ta đã cứng.', 'Dry outdoor sunlight is nowhere near hot enough to melt hardened tree lacquer.')],
                [q('Không khí ẩm giữ nước giúp enzyme xúc tác phản ứng với oxygen', 'Damp air keeps water for enzymes to speed the oxygen reaction'),
                  q('Hơi ẩm giữ nước lại trong lớp sơn nên enzyme làm việc được, sơn phản ứng với oxygen và cứng dần.', 'Damp air keeps water in the coat so the enzyme can work, and the lacquer reacts with oxygen and hardens.'), true],
                [q('Hơi nước trong buồng ẩm thấm vào nhựa rồi tự đóng thành keo cứng', 'Damp room vapour soaks into the sap and hardens into solid glue'),
                  q('Hơi nước có tự đóng rắn thành lớp keo không, hay chỉ giữ môi trường cho enzyme làm việc?', 'Does water vapour solidify into glue itself, or does it keep enzymes able to work?')]
              ],
              q('Sơn ta cứng nhờ dầu sơn phản ứng với oxygen có enzyme xúc tác. Ở chỗ nắng hanh, nước bay mất nhanh khiến enzyme ngừng làm việc; trong buồng ẩm, nước được giữ lại giúp phản ứng diễn ra.',
                'Tree lacquer hardens as its oil reacts with oxygen with enzyme help. Dry sun removes water quickly so enzymes stall, whereas a damp room keeps water so the reaction proceeds.'),
              { svg: figC1, alt: q('Ba khung trung tính: tấm phơi dưới nắng còn giọt dính, tấm trong buồng ẩm đã bóng cứng và khung dấu hỏi.', 'Three neutral frames: a sun-exposed board still tacky, a damp-room board smooth and cured, and a question mark box.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Hơi ẩm tự đóng thành keo làm cứng sơn”? Không. Nước chỉ giữ enzyme hoạt động, còn dầu sơn gặp oxygen mới tạo chất mới cứng.', '“Does damp air turn into glue to harden lacquer”? No. Water only keeps enzymes working; lacquer oil reacting with oxygen forms the hard film.') },
          {
            type: 'chain',
            title: q('Điều kiện trong buồng ủ sơn', 'Conditions inside the curing room'),
            items: [
              { svg: figRoom, alt: altRoom,
                text: q('Để enzyme làm việc tốt, thợ ủ sơn trong buồng ẩm khoảng 70–90%, ấm vừa khoảng 20–30 °C.', 'For enzymes to work well, makers cure lacquer in damp rooms around 70–90% humidity and 20–30 °C.') },
              { svg: figDrySkin, alt: q('Mặt cắt lớp sơn dưới nắng gió hanh: lớp mặt trên đã se sẫm nhưng lớp sơn bên dưới vẫn còn ướt vàng.', 'Cross-section in dry sun and wind: a dark skin forms on top while the lacquer underneath stays wet.'),
                text: q('Trời hanh khô làm lớp sơn dính mãi, hoặc chỉ se mặt trên trong khi bên dưới vẫn ướt.', 'In dry air, lacquer stays tacky or skins over on top while remaining wet underneath.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8lq-c2', 'real-world',
              q('Mùa đông Hà Nội hanh khô, đồng hồ trong buồng ủ sơn ta chỉ báo 40% độ ẩm. Để mẻ sơn cứng đều, thợ nên làm cách nào?',
                'During a dry Hanoi winter, the curing room gauge reads only 40% humidity. To harden the lacquer evenly, what should the maker do?'),
              [
                [q('Tưới nước quanh sàn và che kín gió để tăng độ ẩm trong buồng', 'Sprinkle water on the floor and seal drafts to raise humidity'),
                  q('Tưới nước sàn kết hợp che kín gió giúp giữ hơi ẩm quanh mức 70–90% cho enzyme làm việc.', 'Watering the floor and blocking drafts raise humidity near 70–90% so enzymes can work.'), true],
                [q('Bật quạt sưởi nóng thổi thẳng vào mặt vóc cho lớp sơn mau se', 'Aim a hot fan heater straight onto the board to dry it quickly'),
                  q('Gió nóng thổi thẳng làm không khí càng khô hơn. Khi mất nước nhanh, enzyme có làm việc nổi không?', 'Hot moving air makes the room even drier. If water vanishes quickly, can enzymes keep working?')],
                [q('Bê cả tấm vóc ra ngoài sân nắng hanh phơi suốt cả buổi trưa', 'Carry the board out into dry midday sun for the whole noon'),
                  q('Sân nắng hanh có độ ẩm rất thấp, giống cách phơi sơn bay hơi chứ có hợp với sơn ta không?', 'Dry midday sun has very low humidity; does that suit evaporating paint or enzyme-cured lacquer?')],
                [q('Quét chồng lớp sơn ta dày gấp đôi để tự giữ ẩm cho phần dưới', 'Brush a coat twice as thick so it traps moisture underneath'),
                  q('Lớp sơn quá dày khiến khí từ ngoài khó thấm sâu vào trong. Bên dưới lúc đó sẽ cứng hay còn ướt?', 'Too thick a coat blocks outside air from reaching deep inside. Would the bottom harden or stay wet?')]
              ],
              q('Độ ẩm 40% quá khô so với mức 70–90% cần cho sơn ta. Thợ cần tưới nước quanh sàn và che kín gió để nâng và giữ ẩm trong buồng ủ.',
                'At 40% humidity the air is far too dry compared with the 70–90% needed. Sprinkling water on the floor and sealing drafts raises and holds humidity in the room.'),
              { svg: figC2, alt: q('Buồng ủ khô có đồng hồ báo 40% độ ẩm chỉ mũi tên sang ô dấu hỏi hỏi thợ nên làm cách nào.', 'A dry curing room showing a 40% humidity gauge points to a question mark box asking what the maker should do.') })
          },
          {
            type: 'chain',
            title: q('Quét nhiều lớp mỏng, mài nước và giữ đồ bền', 'Thin coats, wet sanding, and lasting care'),
            items: [
              { svg: figThin, alt: altThin,
                text: q('Oxygen thấm từ mặt ngoài vào, nên thợ quét nhiều lớp thật mỏng rồi ủ cứng từng lớp một.', 'Oxygen enters from the surface, so makers brush many very thin coats and cure each coat in turn.') },
              { svg: figThick, alt: q('Mặt cắt lớp sơn quá dày: mặt ngoài cứng sẫm chặn mũi tên oxygen đỏ, còn phần sơn bên dưới vẫn ướt.', 'Cross-section of an overly thick coat: a dark top crust blocks red oxygen arrows while the core stays wet.'),
                text: q('Lớp sơn quá dày khiến mặt ngoài cứng trước, chặn oxygen vào trong nên phần dưới vẫn ướt.', 'Too thick a coat hardens on top first, blocking oxygen so the lacquer underneath stays wet.') },
              { svg: figWetSand, alt: q('Bên trái là khối mài phẳng tấm sơn dưới các giọt nước; bên phải là mặt sơn bóng mịn đều.', 'On the left, a sanding block smooths lacquer under water drops; on the right, the coat shines smooth.'),
                text: q('Mỗi lớp ủ cứng xong được mài phẳng dưới nước cho mịn, không bụi, rồi mới quét lớp tiếp theo.', 'Each cured coat is wet-sanded smooth without dust before the next thin coat is brushed on.') },
              { svg: figCare, alt: q('Bên trái là khay sơn đã cứng có giọt nước, cồn đọng ngoài kèm dấu tích xanh; bên phải phơi nắng gắt bị nứt bạc kèm dấu gạch chéo đỏ.', 'On the left, water and alcohol bead off a cured tray beside a green check; on the right, fierce sun fades and cracks it beside a red cross.'),
                text: q('Mạng lưới sơn đã cứng không tan trong nước, cồn nên rất bền, nhưng nắng gắt lâu làm hỏng mặt.', 'Hardened lacquer resists water and alcohol well, yet harsh sunlight over time damages its surface.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Ở làng Hạ Thái (Hà Nội), nhiều tranh dùng khoảng 12 nước sơn, mỗi nước ủ qua 24 giờ; đồ công phu có thể hơn 20 lớp.', 'In Ha Thai village (Hanoi), many paintings take around 12 coats cured 24 hours each; fine pieces use over 20 coats.') },
          { type: 'callout', kind: 'model', text: q('Nhiều đồ sơn mài bán ngoài chợ nay dùng sơn công nghiệp khô theo kiểu khác; bài học này chỉ nói về sơn ta từ cây sơn.', 'Many market lacquerware items today use industrial paint that dries differently; this lesson covers only natural tree lacquer.') },
          { type: 'callout', kind: 'myth', text: q('“Phơi nắng gắt giúp đồ sơn mài bền đẹp hơn”? Sai. Sơn ta đã cứng rất nhạy với ánh nắng mạnh, để nắng chiếu lâu dễ bạc và hỏng mặt.', '“Does bright sun keep lacquerware shining longer”? No. Cured lacquer is sensitive to strong sunlight, which fades and damages its surface.') },
          { type: 'callout', kind: 'warning', text: q('Sơn ta chưa cứng gây ngứa, sưng, lở da dù ở gần. Chỉ người lớn mang găng, khẩu trang làm; con không sờ, tự mua; ngứa sưng báo người lớn.', 'Uncured tree lacquer causes itching, swelling, and rashes even nearby. Only adults in gloves and masks handle it; never touch or buy it, and tell an adult if irritated.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: nhựa sơn ta vào buồng ẩm có oxygen thành mặt sơn bóng cứng; phản ứng O₂, cần ẩm và enzyme, quét lớp mỏng và tránh nhựa tươi.', 'Summary diagram: raw lacquer goes through a damp oxygen room into a glossy cured board; reacts with O₂, damp and enzyme, thin coats, avoid wet sap.') },
        keyPoints: [
          { svg: figNetwork, alt: altNetwork, text: q('Sơn ta cứng nhờ dầu sơn phản ứng với oxygen tạo chất mới.', 'Tree lacquer hardens as its oil reacts with oxygen into new solids.') },
          { svg: figRoom, alt: altRoom, text: q('Enzyme xúc tác cần không khí ẩm 70–90% và ấm 20–30 °C.', 'Its natural enzyme needs 70–90% humidity and 20–30 °C warmth.') },
          { svg: figThin, alt: altThin, text: q('Quét nhiều lớp mỏng, ủ cứng từng lớp rồi mài phẳng dưới nước.', 'Brush many thin coats, cure each one, then wet-sand smooth.') },
          { svg: figSafety, alt: altSafety, text: q('Nhựa sơn chưa cứng gây ngứa, lở da; chỉ người lớn được làm.', 'Uncured lacquer irritates skin; only adults in gear should handle it.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Sơn ta tạo mạng lưới chất mới là biến đổi hoá học, còn dung môi bay hơi hay mài phẳng là biến đổi vật lí.', 'Lacquer forming a new solid network is a chemical change, while solvent drying or sanding is physical.') },
          { lesson: 'c8-reaction-rate', note: q('Bài Tốc độ phản ứng giúp con hiểu cách nhiệt độ và chất xúc tác làm lớp sơn ta cứng nhanh hay chậm.', 'The Reaction Rate lesson helps explain how temperature and catalysts change how fast lacquer hardens.') }
        ]
      },
      practice: {
        questions: [
          mc('c8lq-p1', 'connect',
            q('Nối với bài Tốc độ phản ứng. Enzyme trong sơn ta giống chất nào đã học ở bài trước, và sau khi lớp sơn cứng thì nó ra sao?',
              'Link to Reaction Rate. Which substance from that lesson is the lacquer enzyme like, and what happens to it once the coat hardens?'),
            [
              [q('Giống khí oxygen tinh khiết và bị tiêu hao hết khi lớp sơn cứng', 'Like pure oxygen gas earlier, and gets used up as lacquer sets'),
                q('Khí oxygen là chất tham gia phản ứng tạo sản phẩm. Enzyme có biến thành mạng lưới dầu sơn không?', 'Oxygen is a reactant consumed to form the product. Does the enzyme turn into the oil network?')],
              [q('Giống viên đá vôi đập nhỏ và bị ăn mòn dần thành chất mới', 'Like crushed limestone, and gradually wears into new matter'),
                q('Đá vôi đập nhỏ là chất phản ứng với acid nên tan mất. Vai trò của chất xúc tác có giống vậy không?', 'Crushed limestone reacts with acid and is used up. Does a catalyst behave the same way?')],
              [q('Giống bột MnO₂ làm xúc tác và giữ nguyên tính chất, không mất', 'Like MnO₂ acting as a catalyst, keeping its mass and nature'),
                q('Cả MnO₂ và enzyme sơn ta đều là chất xúc tác đẩy nhanh phản ứng mà không bị dùng hết.', 'Both MnO₂ and the lacquer enzyme are catalysts that speed reactions without being used up.'), true],
              [q('Giống dung môi pha loãng sơn và bay hơi sạch khỏi lớp màng', 'Like a thinning solvent, and evaporates out of the coating'),
                q('Dung môi bay hơi chỉ là biến đổi vật lí chứ có đẩy nhanh phản ứng hoá học không?', 'Evaporating solvent is only a physical change; does it speed up a chemical reaction?')]
            ],
            q('Ở bài Tốc độ phản ứng, bột MnO₂ là chất xúc tác giúp phản ứng chạy nhanh mà vẫn giữ nguyên khối lượng và tính chất. Enzyme trong sơn ta có cùng vai trò xúc tác nên không bị dùng hết như keo dán.',
              'In Reaction Rate, MnO₂ is a catalyst that speeds up a reaction while keeping its mass and chemical nature. The lacquer enzyme plays the same catalytic role and is not used up like glue.'),
            { svg: figP1, alt: q('Bên trái là ô dấu hỏi ghi Bài trước; mũi tên nối sang bên phải là giọt nhựa sơn có các hạt enzyme.', 'On the left, a question mark box labelled Last lesson connects by arrow to a sap drop with enzyme particles.') }),
          mc('c8lq-p2', 'find-error',
            q('Bạn An nói: “Sơn ta khô giống quần áo ướt phơi dây, chỉ cần nước bay hết đi là xong.” Nhận xét của An sai ở chỗ nào?',
              'An says: “Tree lacquer dries just like wet clothes on a line; once all water evaporates, it is done.” Where is An wrong?'),
            [
              [q('Quần áo ướt phơi khô cũng xảy ra phản ứng hoá học tạo ra chất mới', 'Wet clothes drying on a line also undergo a chemical reaction'),
                q('Áo ướt khô đi chỉ là nước đổi từ thể lỏng sang hơi. Vải áo hay nước có thành chất khác không?', 'Wet clothes drying is only liquid water turning to vapour. Did the cloth or water become a new substance?')],
              [q('Nhựa sơn ta vốn không chứa nước nên chẳng cần quan tâm đến độ ẩm', 'Natural lacquer holds no water at all so humidity never matters'),
                q('Nhựa sơn ta vốn có sẵn nước, và enzyme trong sơn có làm việc được nếu thiếu nước không?', 'Raw lacquer naturally contains water; can its enzyme keep working if that water is gone?')],
              [q('Sơn ta chỉ cứng khi đun nóng sôi cho nước bay đi thật nhanh', 'Tree lacquer sets only when heated until all water boils'),
                q('Đun nóng quá cao sẽ làm gì với enzyme tự nhiên trong nhựa sơn ta?', 'What does high boiling heat do to the natural enzyme inside tree lacquer?')],
              [q('Sơn ta cứng nhờ phản ứng tạo chất mới, không phải chỉ bay hơi', 'Lacquer hardens by reacting into new matter, not mere drying'),
                q('Quần áo khô là bay hơi vật lí, còn sơn ta cứng nhờ dầu sơn phản ứng với oxygen tạo chất mới.', 'Clothes dry physically by evaporation, while tree lacquer hardens chemically with oxygen into new matter.'), true]
            ],
            q('Quần áo khô là biến đổi vật lí vì nước chỉ bay hơi. Sơn ta cứng lại nhờ biến đổi hoá học: dầu sơn phản ứng với oxygen thành mạng lưới rắn, lại cần hơi ẩm giữ enzyme hoạt động.',
              'Clothes dry physically as water evaporates. Tree lacquer hardens chemically as its oil reacts with oxygen into a solid network, needing damp air to keep its enzymes working.'),
            { svg: figP2, alt: q('Ba khung trung tính: chiếc áo ướt trên dây phơi, tấm gỗ quét sơn ta và ô dấu hỏi hỏi An sai ở đâu.', 'Three neutral frames: a wet shirt on a line, a lacquered board, and a question mark box asking where An is wrong.') }),
          mc('c8lq-p3', 'what-if',
            q('Giả sử thợ đặt tấm vóc vừa quét sơn ta vào một hộp kín đủ ẩm (80%) và ấm (25 °C), nhưng trong hộp chỉ chứa khí nitrogen. Sau 2 ngày, lớp sơn ra sao?',
              'Suppose a maker puts a freshly lacquered board into a sealed box at 80% humidity and 25 °C filled only with nitrogen gas. After 2 days, how is the coat?'),
            [
              [q('Cứng bóng rất nhanh vì đủ cả độ ẩm 80% lẫn nhiệt độ ấm 25 °C', 'Hardens fast and glossy with 80% humidity and 25 °C warmth'),
                q('Hộp có đủ ẩm và ấm cho enzyme, nhưng đã đủ mọi chất cần tham gia phản ứng làm cứng chưa?', 'The box has dampness and warmth for enzymes, yet are all reacting substances present?')],
              [q('Vẫn còn ướt và dính vì thiếu oxygen cho phản ứng làm cứng', 'Stays wet and tacky since it lacks oxygen for the reaction'),
                q('Dù đủ ẩm và ấm cho enzyme, không có oxygen thì dầu sơn không nối thành mạng lưới rắn được.', 'Even with damp warmth for enzymes, without oxygen the oil cannot link into a solid network.'), true],
              [q('Cứng ngay trong vài giờ vì khí nitrogen đẩy nhanh tốc độ', 'Hardens in hours since nitrogen speeds up the curing'),
                q('Khí nitrogen có phải là chất phản ứng với dầu sơn ta giống oxygen không?', 'Does nitrogen gas react with tree lacquer oil the way oxygen does?')],
              [q('Bong tróc thành bột trắng vì hộp kín không có ánh nắng chiếu', 'Flakes into white dust because sunlight cannot enter the box'),
                q('Buồng ủ sơn ta ngoài đời cũng tối kín không có nắng mà lớp sơn vẫn cứng bóng.', 'Real lacquer curing rooms are dark and enclosed, yet coats harden glossy inside them.')]
            ],
            q('Phản ứng làm cứng sơn ta cần đồng thời enzyme (nhờ độ ẩm, nhiệt độ phù hợp) và khí oxygen. Trong hộp chỉ có khí nitrogen nên thiếu oxygen, sau 2 ngày lớp sơn vẫn ướt dính.',
              'Hardening lacquer needs both working enzymes (from damp warmth) and oxygen gas. A box holding only nitrogen lacks oxygen, so after 2 days the coat stays wet and tacky.'),
            { svg: figP3, alt: q('Hộp kín ghi N₂ và 80% chứa tấm sơn ta chỉ mũi tên sang ô dấu hỏi hỏi kết quả sau 2 ngày.', 'A sealed box labelled N₂ and 80% holding a lacquered board points to a question mark box asking about the coat after 2 days.') }),
          {
            id: 'c8lq-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử sơn sống mất 25% khối lượng do nước bay đi khi cứng (bỏ qua khối lượng oxygen). Một bức tranh cần 12 lớp, mỗi lớp cứng còn 15 g. Cần bao nhiêu gam sơn sống?',
              'Suppose raw lacquer loses 25% of its mass as water when hardening (ignoring oxygen added). A painting needs 12 coats, each leaving 15 g when hard. How many grams of raw lacquer are needed?'),
            figure: { svg: figP4, alt: q('Hũ sơn sống lớn hơn tấm sơn cứng; các ô ghi mất 25% nước, 12 lớp mỗi lớp 15 g và hỏi cần bao nhiêu gam sơn sống.', 'A raw lacquer jar larger than a hardened board; boxes read 25% water lost, 12 coats at 15 g, asking how many grams of raw lacquer are needed.') },
            answer: 240, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 180, feedback: q('180 g mới là khối lượng phần sơn đã cứng của cả 12 lớp. Sơn sống còn chứa thêm 25% nước bay đi, vậy cần nhiều hơn hay bằng 180 g?', '180 g is only the mass of the 12 hardened coats. Since raw lacquer also holds 25% water that leaves, do you need more than or equal to 180 g?') },
              { value: 225, feedback: q('Con vừa tính 180 × 1,25, nhưng 25% tính theo sơn sống ban đầu chứ không theo phần cứng. Con thử kiểm xem 75% của 225 g có ra 180 g không?', 'You worked out 180 × 1.25, yet 25% is of the starting raw lacquer, not the dry mass. Check whether 75% of 225 g equals 180 g?') },
              { value: 135, feedback: q('Con đang nhân 180 với 0,75 nên lượng sơn sống lại ít hơn phần đã cứng. Mất bớt nước khi cứng thì sơn sống ban đầu phải nặng hơn chứ?', 'You multiplied 180 by 0.75, getting less raw lacquer than cured mass. Since water is lost, shouldn’t raw lacquer weigh more?') }
            ],
            wrongFeedback: q('Con đã tìm tổng khối lượng phần sơn đã cứng cho 12 lớp và xem phần đó chiếm bao nhiêu phần trăm sơn sống chưa?', 'Have you found the total cured mass for 12 coats and what percentage of raw lacquer that represents?'),
            hint: q('12 lớp để lại tổng cộng bao nhiêu gam sơn cứng, và sau khi mất 25% nước thì phần sơn cứng chiếm mấy phần trăm sơn sống?', 'How many grams of hard lacquer do 12 coats leave, and after losing 25% water what share of raw lacquer remains?'),
            explain: q('Tổng lượng sơn đã cứng là 12 · 15 = 180 g. Vì 25% là nước bay đi, phần sơn cứng chiếm 75% (0,75) lượng sơn sống. Vậy cần 180 : 0,75 = 240 g sơn sống.',
              'Total hardened lacquer is 12 · 15 = 180 g. Since 25% evaporates as water, the cured part is 75% (0.75) of the raw lacquer. Thus 180 / 0.75 = 240 g of raw lacquer is needed.')
          },
          {
            id: 'c8lq-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm bước làm một bức tranh sơn mài truyền thống theo đúng thứ tự từ tấm gỗ thô tới bức tranh hoàn chỉnh.',
              'Put these five traditional lacquer painting steps in the right order, from bare wood to finished artwork.'),
            figure: { svg: figP5, alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối mũi tên, phía trên ô 1 là tấm gỗ thô và trên ô 5 là bức tranh sơn mài bóng.', 'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows, with bare wood above box 1 and a glossy painting above box 5.') },
            items: [
              { text: q('Bọc vải và trát kín mặt gỗ để làm tấm vóc phẳng', 'Wrap cloth and seal the bare wood into a smooth base board') },
              { text: q('Quét một lớp sơn ta thật mỏng lên mặt vóc', 'Brush a very thin coat of tree lacquer onto the board') },
              { text: q('Ủ tấm vóc trong buồng ẩm ấm cho lớp sơn cứng hẳn', 'Cure the board in a warm damp room until the coat hardens') },
              { text: q('Mài phẳng lớp sơn đã cứng dưới nước cho mịn mặt', 'Wet-sand the hardened lacquer coat smooth under water') },
              { text: q('Đánh bóng hoàn thiện bức tranh khi đã đủ số lớp sơn', 'Polish the finished painting once all lacquer coats are done') }
            ],
            wrongFeedback: q('Con kiểm từng cặp bước: bước trước đã tạo ra điều kiện mà bước sau cần chưa?', 'Check each pair of steps: has the earlier step created what the next step needs?'),
            hint: q('Chưa có tấm vóc phẳng thì đã quét sơn được chưa, và lớp sơn còn ướt có đem mài nước được không?', 'Before making a sealed board can you brush lacquer on it, and can you wet-sand a coat while still wet?'),
            explain: q('Thợ phải bọc vải, trát kín mặt gỗ thành tấm vóc trước rồi mới quét lớp sơn mỏng. Mỗi lớp phải ủ cứng trong buồng ẩm xong mới mài phẳng dưới nước, đủ số lớp rồi mới đánh bóng hoàn thiện.',
              'Makers wrap and seal the wood into a base board before brushing a thin coat. Each coat must cure hard in a damp room before wet-sanding, and final polishing comes after all coats are complete.')
          },
          mc('c8lq-p6', 'real-world',
            q('Bảng ghi kết quả thử bốn buồng ủ sơn ta (giả sử) sau 2 ngày: độ ẩm, nhiệt độ, độ dày lớp sơn và mặt lẫn bên trong. Nên chọn cách nào cho cả mẻ?',
              'The table shows four made-up lacquer curing tests after 2 days: humidity, temperature, coat thickness, and surface-to-core result. Which setup should the shop pick?'),
            [
              [q('Cách 1: ẩm 80%, ấm 24 °C và quét mỏng nên cứng đều', 'Setup 1: 80% damp, 24 °C warm, thin coat cures evenly'),
                q('Cách 1 đúng độ ẩm, nhiệt độ và lớp mỏng nên sau 2 ngày cả mặt lẫn trong đều cứng.', 'Setup 1 matches humidity, warmth, and thin coats so both surface and core harden in 2 days.'), true],
              [q('Cách 2: cùng 80% và 24 °C nhưng quét dày cho bớt lượt', 'Setup 2: same 80% and 24 °C, thick coat saves turns'),
                q('Con nhìn cột kết quả cách 2: mặt ngoài cứng nhưng bên trong còn ướt thì đã dùng được chưa?', 'Check Setup 2’s result column: if the top hardens while the inside stays wet, is the coat usable?')],
              [q('Cách 3: nhiệt độ 30 °C cao nhất nên tốc độ nhanh nhất', 'Setup 3: warmest at 30 °C so the reaction runs fastest'),
                q('Nhiệt độ 30 °C là ấm, nhưng độ ẩm chỉ 45% quá khô nên sau 2 ngày lớp sơn vẫn ra sao?', '30 °C is warm, yet at only 45% humidity the air is too dry; how did the coat end up after 2 days?')],
              [q('Cách 4: ẩm 75% và quét mỏng dù nhiệt độ chỉ 14 °C', 'Setup 4: 75% damp and thin coat despite only 14 °C'),
                q('Nhiệt độ 14 °C khá lạnh làm phản ứng chậm lại, nên sau 2 ngày lớp sơn đã cứng hẳn chưa?', 'A cool 14 °C slows the reaction down; has the coat hardened properly after 2 days?')]
            ],
            q('Sơn ta cứng đều cần đồng thời đủ ẩm (70–90%), ấm vừa (20–30 °C) và lớp mỏng. Cách 2 lớp quá dày nên mặt cứng mà trong ướt; cách 3 quá khô; cách 4 quá lạnh. Chỉ cách 1 đạt cả ba.',
              'Even curing needs 70–90% humidity, 20–30 °C warmth, and a thin coat together. Setup 2 is too thick so its core stays wet; Setup 3 is too dry; Setup 4 is too cool. Only Setup 1 succeeds.'),
            { svg: figP6, alt: q('Bảng bốn cách ủ sau 2 ngày: cách 1 ẩm 80%, 24 °C, mỏng, cứng đều; cách 2 ẩm 80%, 24 °C, dày, mặt cứng trong ướt; cách 3 ẩm 45%, 30 °C, mỏng, còn dính; cách 4 ẩm 75%, 14 °C, mỏng, còn mềm.', 'Table of four 2-day curing setups: 1 is 80%, 24 °C, thin, all hard; 2 is 80%, 24 °C, thick, hard top but wet inside; 3 is 45%, 30 °C, thin, wet and tacky; 4 is 75%, 14 °C, thin, still soft.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế quanh đồ sơn mài truyền thống. Các tình huống và tên người đều là giả sử.',
          'Three real-world situations around traditional lacquerware. All scenarios and names are made up.'),
        questions: [
          mc('c8lq-a1', 'explain',
            q('Một chiếc khay sơn mài ta cũ đựng nước và lau bằng cồn vẫn không hề tan lớp sơn, còn vệt sơn ta tươi trên que thì lau bằng dầu là sạch. Vì sao khác nhau vậy?',
              'An old tree-lacquer tray holds water and resists wiping with alcohol, while fresh lacquer on a stick wipes clean with oil. Why do they behave so differently?'),
            [
              [q('Khay sơn mài cũ được phủ thêm một lớp nhựa kính trong suốt bên ngoài', 'The old lacquer tray has a clear glass-like plastic sheet sealed on top'),
                q('Khay sơn mài truyền thống chỉ đánh bóng chính lớp sơn ta đã cứng chứ không dán lớp nhựa kính ngoài.', 'Traditional lacquerware polishes the cured tree lacquer itself rather than gluing a plastic sheet on top.')],
              [q('Dầu lau có lực tẩy mạnh hơn cồn nên hoà tan được cả lớp sơn đã cứng', 'Wiping oil is stronger than alcohol and dissolves hardened lacquer'),
                q('Lớp sơn đã cứng có còn là chất như lúc tươi không? Nếu đã thành chất khác thì dầu có hoà tan được nữa không?', 'Is hardened lacquer still the same substance as when fresh? If it has become a new one, can oil still dissolve it?')],
              [q('Sơn cứng đã nối thành mạng lưới mới, còn sơn tươi là phân tử nhỏ', 'Cured lacquer is a new network, while fresh sap holds small molecules'),
                q('Sơn tươi còn là phân tử nhỏ chưa phản ứng nên tan trong dầu, còn sơn đã cứng là mạng lưới bền không tan.', 'Fresh sap holds unreacted small molecules that oil can wipe off, while cured lacquer is an insoluble network.'), true],
              [q('Vệt sơn tươi chỉ mỏng hơn lớp trên khay nên lau nhẹ là sạch', 'Fresh sap is merely thinner on the stick so it wipes off easily'),
                q('Dù một lớp sơn ta rất mỏng nhưng đã ủ cứng xong thì lau dầu hay cồn có còn sạch trôi không?', 'Even a paper-thin coat of tree lacquer, once cured hard, will not wipe off with oil or alcohol.')]
            ],
            q('Sơn ta tươi gồm các phân tử nhỏ chưa phản ứng nên còn hoà tan được trong dầu. Sau khi ủ cứng, chúng đã phản ứng với oxygen nối thành mạng lưới chất mới rất bền, không tan trong nước hay cồn.',
              'Fresh tree lacquer holds small unreacted molecules that still dissolve in oil. Once cured with oxygen, they link into a tough new network that resists water and alcohol.'),
            { svg: figA1, alt: q('Ba khung trung tính: khay sơn đã cứng không bị nước cồn làm tan, que dính sơn tươi lau dầu sạch và ô dấu hỏi.', 'Three neutral frames: a cured tray resisting drops, a stick of fresh lacquer wiped with oil, and a question mark box.') }),
          mc('c8lq-a2', 'real-world',
            q('Gia đình con có một bức tranh sơn mài truyền thống muốn giữ bền đẹp lâu năm. Cách treo và lau chùi nào dưới đây hợp lí nhất?',
              'Your family wants to keep a traditional lacquer painting looking good for many years. Which spot and cleaning method is best?'),
            [
              [q('Treo ngay sát cửa sổ hướng Tây cho nắng gắt chiếu thẳng vào mặt tranh', 'Hang right beside a sunny west window in direct fierce sunlight'),
                q('Ánh nắng gắt chiếu lâu ngày làm lớp sơn ta đã cứng bền hơn hay dễ bạc và hỏng mặt?', 'Does harsh direct sunlight over time protect cured lacquer, or fade and damage its surface?')],
              [q('Đặt sát cạnh máy sưởi nóng cả mùa đông để mặt tranh luôn khô ráo', 'Place right beside a hot heater all winter to keep it very dry'),
                q('Nhiệt nóng và khí quá khô từ máy sưởi thổi thẳng dễ làm gỗ co ngót và nứt mặt sơn.', 'Dry heat blowing straight from a heater can shrink the wood base and crack the lacquer face.')],
              [q('Dùng bột nhám cọ mạnh định kì để đánh bay hết bụi bám trên tranh', 'Scrub the surface often with gritty powder to remove every speck'),
                q('Bột nhám có hạt cứng sắc sẽ làm mặt sơn bóng mịn đẹp hơn hay gây xước mờ hết tranh?', 'Would sharp gritty powder polish the painting or scratch and dull its glossy surface?')],
              [q('Treo ở bức tường khuất nắng gắt và lau bụi nhẹ bằng khăn mềm sạch', 'Hang on a shaded wall out of harsh sun, dusting with soft cloth'),
                q('Tránh nắng gắt, nhiệt khô và vật nhám giúp giữ bền cả mặt sơn lẫn nền gỗ lâu năm.', 'Avoiding harsh sun, dry heat, and grit keeps both the cured lacquer and wood base lasting.'), true]
            ],
            q('Đồ sơn mài ta tuy không tan trong nước hay cồn nhưng rất nhạy với nắng gắt, nhiệt khô cao và vật cọ xước. Treo ở tường khuất nắng và lau nhẹ bằng khăn mềm sạch giúp tranh bền đẹp lâu năm.',
              'Traditional lacquer resists water and alcohol, yet is sensitive to fierce sunlight, dry heat, and scratches. Hanging it on a shaded wall and dusting gently with a soft clean cloth keeps it lasting.'),
            { svg: figA2, alt: q('Bức tranh sơn mài vẽ hoa sen trong khung gỗ chỉ mũi tên sang ô dấu hỏi hỏi cách treo và giữ tranh.', 'A framed lotus lacquer painting points to a question mark box asking how to hang and care for it.') }),
          {
            id: 'c8lq-a3', type: 'open', kind: 'explain',
            prompt: q('Thấy trời mưa phùn ẩm ướt, bạn Minh hỏi: “Trời ẩm thì quần áo hay sơn tường đều lâu khô, sao thợ sơn mài lại thích?” Con trả lời Minh thế nào?',
              'On a damp drizzly day, Minh asks: “Clothes and wall paint take forever to dry in damp air, so why do lacquer makers like it?” How do you answer Minh?'),
            figure: { svg: figA3, alt: q('Đám mây mưa nhỏ giọt chỉ mũi tên sang buồng ủ sơn ta và ô dấu hỏi hỏi vì sao trời ẩm thợ lại thích.', 'A rain cloud dripping water points to a lacquer curing room and a question mark box asking why makers like damp air.') },
            points: [
              q('Quần áo, sơn tường khô nhờ bay hơi nên trời ẩm làm chậm quá trình đó.', 'Clothes and wall paint dry by evaporation, which damp air slows down.'),
              q('Sơn ta cứng nhờ phản ứng hoá học với oxygen tạo mạng lưới chất mới.', 'Tree lacquer hardens via a chemical reaction with oxygen into a new solid.'),
              q('Enzyme xúc tác trong sơn ta cần không khí ẩm mới làm việc giúp sơn cứng.', 'Natural enzymes in lacquer need damp air to keep working and speed curing.')
            ],
            model: q('Minh ơi, quần áo và sơn tường khô nhờ bay hơi nên trời ẩm làm chậm lại. Còn sơn ta cứng nhờ phản ứng với oxygen tạo chất mới. Enzyme xúc tác trong sơn cần có nước mới làm việc, nên không khí ẩm lại giúp sơn ta cứng đều hơn.',
              'Minh, clothes and wall paint dry by evaporation, so damp air slows them down. Tree lacquer hardens differently, by reacting with oxygen into a new solid. Its natural enzyme needs water to work, so damp air actually helps lacquer harden evenly.'),
            explain: q('Câu trả lời tốt phân biệt được hai kiểu khô: bay hơi (biến đổi vật lí) bị cản bởi trời ẩm, còn sơn ta cứng nhờ phản ứng với oxygen có enzyme cần hơi ẩm hỗ trợ (biến đổi hoá học).',
              'A strong answer separates the two ways: evaporation (physical change) slows in damp air, whereas tree lacquer hardens chemically with oxygen aided by enzymes that need moisture.')
          }
        ],
        mission: q('Ở nhà không dùng sơn ta: nhờ người lớn cắt một quả táo thành ba miếng giống nhau. Để miếng thứ nhất ngoài không khí, bọc màng thật sát quanh miếng thứ hai, còn miếng thứ ba nhờ người lớn chần nhanh qua nước sôi rồi để nguội ngoài không khí. Sau 30 phút, con so màu ba miếng và tự nói xem miếng nào thiếu oxygen, miếng nào enzyme đã hỏng (chất trong táo khác sơn ta nhưng cũng cần cả oxygen và enzyme).',
          'At home, use no lacquer: ask an adult to cut an apple into three equal slices. Leave the first slice in the air, wrap the second tightly in plastic film, and have the adult briefly blanch the third in boiling water then cool it in the air. After 30 minutes, compare their colours and say which lacked oxygen and which had damaged enzymes (apple substances differ from lacquer, yet also need both oxygen and enzymes).')
      },
      review: {
        cards: [
          { id: 'c8lq-r1', front: q('Sơn ta cứng lại khác gì với sơn tường hay quần áo phơi khô?', 'How does tree lacquer hardening differ from wall paint or wet clothes drying?'),
            back: q('Quần áo và sơn tường khô chủ yếu do bay hơi (biến đổi vật lí). Sơn ta cứng nhờ phân tử nhỏ dầu sơn phản ứng với oxygen tạo mạng lưới rắn mới (biến đổi hoá học).', 'Clothes and wall paint dry mainly by evaporation (physical change). Tree lacquer hardens as small oil molecules react with oxygen into a new solid network (chemical change).') },
          { id: 'c8lq-r2', front: q('Vì sao thợ phải ủ sơn ta trong buồng ẩm 70–90%, ấm 20–30 °C thay vì phơi nắng hanh?', 'Why do makers cure tree lacquer at 70–90% humidity and 20–30 °C instead of dry sun?'),
            back: q('Enzyme xúc tác trong nhựa sơn cần có nước mới làm việc được. Trời hanh khô làm mất nước nhanh nên sơn dính mãi hoặc chỉ se mặt trên, bên dưới còn ướt.', 'The natural enzyme catalyst in lacquer needs water to work. Dry air dries it out too fast, leaving the coat tacky or skinned on top while still wet underneath.') },
          { id: 'c8lq-r3', front: q('Vì sao phải quét nhiều lớp sơn ta thật mỏng rồi ủ cứng và mài dưới nước từng lớp?', 'Why brush many very thin lacquer coats, curing and wet-sanding each one?'),
            back: q('Oxygen thấm từ mặt ngoài vào nên lớp quá dày sẽ cứng mặt mà bên trong còn ướt. Mài dưới nước làm mặt phẳng mịn, không bụi để bám chắc lớp sơn sau.', 'Oxygen enters from outside, so an overly thick coat hardens on top while staying wet inside. Wet-sanding makes each cured coat smooth and dust-free for the next layer.') },
          { id: 'c8lq-r4', front: q('Đồ sơn mài ta đã cứng bền thế nào, và cần tránh điều gì khi trưng bày?', 'How durable is cured tree lacquerware, and what should you avoid when displaying it?'),
            back: q('Mạng lưới sơn đã cứng không tan trong nước hay cồn nên bền lâu, nhưng rất nhạy với ánh nắng gắt, nhiệt quá khô và vật cọ xước. Nên treo chỗ khuất nắng và lau khăn mềm.', 'The cured network resists water and alcohol well, yet is sensitive to harsh sunlight, very dry heat, and gritty scrubbing. Hang it out of direct sun and wipe with a soft cloth.') },
          { id: 'c8lq-r5', front: q('Cần nhớ nguyên tắc an toàn nào khi gặp nhựa sơn ta chưa cứng?', 'What safety rules matter around uncured tree lacquer?'),
            back: q('Sơn ta chưa cứng dễ gây ngứa, sưng, lở da cả khi chỉ ở gần. Chỉ người lớn đeo găng, khẩu trang mới làm; không sờ nhựa, không tự mua về nghịch, thấy ngứa sưng phải báo người lớn.', 'Uncured lacquer causes itching, swelling, and rashes even nearby. Only adults in gloves and masks handle it; never touch or buy it, and tell an adult if irritated.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
