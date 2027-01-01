/* Lesson: c8-red-brick — Gạch đỏ: đất sét màu xám sao nung xong lại đỏ? /
 * Red bricks: why does grey clay turn red in the kiln?:
 * Cảnh thật: trên đường về quê có lò gạch. Bên này sân, gạch mộc mới ép xếp hàng phơi đều xám xịt;
 * bên kia, xe chở gạch vừa ra lò đỏ au dù không ai sơn hay pha phẩm màu. Đất sét tự nhiên thường
 * lẫn vài phần trăm hợp chất của sắt; lúc chưa nung đất có thể xám, nâu hay hơi xanh. Trong lò nung
 * nóng gần 1 000 °C có không khí thổi qua, sắt trong các hợp chất ấy kết hợp với oxygen tạo chất mới
 * là iron(III) oxide (Fe₂O₃) màu đỏ nâu — một biến đổi hoá học. Fe₂O₃ cũng là thành phần chính làm
 * nên màu của gỉ sắt. Đồng thời nước trong đất bay đi và các hạt đất dính chặt vào nhau nên viên
 * gạch cứng lại. Số thật có nguồn: đất dưới 1% oxide sắt thường ra trắng, 4 tới 5% trở lên thường
 * ra đỏ (có ngoại lệ); chặng oxi hoá trong lò khoảng 540 tới 980 °C. An toàn: lò gạch rất nóng,
 * gạch mới ra nhìn nguội vẫn bỏng; chỉ đứng ngoài cùng người lớn; không tự nung đất trong bếp hay
 * lò vi sóng; đập gạch có bụi và mảnh văng, để người lớn làm (bài mở rộng của phần Phản ứng hoá
 * học và Oxide, KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Clifford 1984, luận án Đại học Surrey, https://epubs.surrey.ac.uk/847314/1/10798335.pdf [trích]:
 *   dưới 1% oxide sắt thường ra trắng, 1 tới 2% vàng, 2 tới 3% vàng nâu, 4 tới 5% trở lên đỏ, có
 *   ngoại lệ; màu đất chưa nung không quyết định màu gạch; nung thiếu không khí ra xám hay xanh đen.
 * - Hiệp hội Công nghiệp Gạch, Mỹ, https://www.gobrick.com/media/file/9-manufacturing-of-brick.pdf [trích]:
 *   chặng oxi hoá 538 tới 982 °C; đất có sắt nung đủ không khí ra sắc đỏ, thiếu không khí ra màu tối;
 *   cùng một loại đất, nung nóng hơn thì màu đậm hơn.
 * - Grim, Đại học Illinois, https://www.ideals.illinois.edu/items/45110/bitstreams/133778/data.pdf [trích]:
 *   ruột gạch xám đen do carbon hay hợp chất lưu huỳnh còn sót khi tăng nhiệt nhanh.
 * - Kỹ Sư Bu Lông, https://www.youtube.com/watch?v=RtH3oinHAaQ [đọc trọn lời thoại, tiếng Việt]:
 *   dây chuyền lò gạch, vì sao gạch đỏ.
 * - Nuts & Whys, https://www.youtube.com/watch?v=OjEbRfi6YEY [đọc phần lớn lời thoại, tiếng Anh]:
 *   sắt trong đất thành oxide đỏ; thêm vôi thì vàng nhạt; thiếu không khí thì xanh đen.
 *
 * Lưu ý số liệu và phạm vi: chỉ dùng từ vựng lớp 8 (phản ứng hoá học, biến đổi hoá học, chất mới,
 * oxygen, oxide, oxide kim loại, khối lượng, mol, hỗn hợp). Không dùng thuật ngữ ngoài cấp học.
 * Không hướng dẫn tự nung ở nhà. Mọi tình huống, bảng và số liệu trong câu hỏi (mảnh gạch ruột đen,
 * thử 850/950/1 050 °C, bạn Nam, trộn bột đá vôi, 56 kg sắt ra 80 kg Fe₂O₃, bảng bốn loại đất A/B/C/D,
 * lò xếp khít, thử gạch lỗ và gạch đặc, em nhỏ lo tường mục) cùng các ca trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-red-brick/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, ellipse = D.ellipse, poly = D.poly,
    clayLump = D.clayLump, rawBrick = D.rawBrick, redBrick = D.redBrick,
    kilnDome = D.kilnDome, o2Pair = D.o2Pair;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    LINE = '#334155', SLATE = '#64748b', AMBER = '#d97706', ORANGE = '#ea580c',
    IRON = '#78350f', RED_BRICK = '#d9480f', MIST = '#e0f2fe', SURF = '#0284c7';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|cm|giờ|phút|ngày|năm|câu|viên|mức|món)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|cm|hours?|h|minutes?|min|days?|years?|yr|cases?|bricks?|items?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || INK, w || 5); }

  /* ---------- hook figure: grey unfired brick -> kiln -> ? ---------- */
  var figHook = card(
    rect(18, 24, 154, 138, '#ffffff', SLATE, 2.2, 10) +
    rawBrick(95, 96, 102, 50, { holes: true }) +
    go(182, 93, 220, 93, INK, 5) +
    rect(232, 24, 150, 138, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(307, 106, '?', RED, 36) +
    lab(98, 198, 'gạch mộc xám', 'grey raw brick', SLATE) +
    lab(300, 198, 'ra lò đỏ?', 'why red?', RED),
    240
  );

  /* ---------- learning chain 1 (BEFORE c1): yard -> clay with iron -> kiln + O2 -> Fe2O3 + hard ---------- */
  var figYard = card(
    rawBrick(94, 78, 86, 36, { holes: true }) +
    rawBrick(102, 122, 86, 36, { holes: true }) +
    go(166, 98, 228, 98, INK, 5) +
    redBrick(304, 78, 86, 36) +
    redBrick(312, 122, 86, 36) +
    lab(100, 198, 'phơi xám xịt', 'grey drying', SLATE) +
    lab(304, 198, 'ra lò đỏ au', 'red from kiln', RED_BRICK),
    240
  );

  var figClayIron = card(
    clayLump(102, 98, 120, 88, { iron: 'many' }) +
    go(176, 98, 224, 98, INK, 5) +
    rect(238, 34, 140, 124, '#ffffff', SLATE, 2, 10) +
    dot(276, 78, 8, IRON) + dot(314, 72, 8, IRON) + dot(342, 96, 8, IRON) +
    dot(286, 118, 8, IRON) + dot(326, 124, 8, IRON) +
    lab(102, 198, 'đất sét xám', 'grey clay', SLATE) +
    lab(308, 198, 'lẫn ít sắt', 'holds iron', IRON),
    240
  );

  var figKilnO2 = card(
    dot(58, 72, 9, IRON) +
    same(92, 79, '+', INK, 24) +
    o2Pair(128, 72, 8) +
    go(162, 72, 202, 72, INK, 5) +
    kilnDome(264, 146, 100, 104, { air: false }) +
    redBrick(346, 124, 72, 38) +
    lab(200, 196, 'có sắt, O₂ → Fe₂O₃ đỏ nâu', 'iron, O₂ → red-brown Fe₂O₃', RED_BRICK),
    252
  );

  var figWaterHard = card(
    rawBrick(96, 112, 96, 48, { holes: true }) +
    path('M76,78 V46 M96,74 V42 M116,78 V46', BLUE, 2.6, ' stroke-linecap="round"') +
    go(168, 106, 226, 106, INK, 5) +
    redBrick(306, 112, 96, 48) +
    lab(100, 198, 'nước bay đi', 'water leaves', BLUE) +
    lab(300, 198, 'gạch cứng', 'hard brick', RED_BRICK),
    240
  );

  /* ---------- learning chain 2 (BEFORE c2): real numbers (exact layout!) + kiln airflow ---------- */
  var figRealNum = card(
    lab(200, 26, 'Số thật có nguồn', 'Sourced real numbers', BLUE) +
    rect(14, 62, 372, 58, '#ffffff', SLATE, 2, 10) +
    lab(200, 86, '<1% sắt: trắng · 4–5%+: đỏ', '<1%: white · 4–5%+: red', RED_BRICK) +
    rect(14, 132, 372, 58, '#ffffff', SLATE, 2, 10) +
    lab(200, 154, 'Oxi hoá: 540–980 °C', 'Oxidation: 540–980 °C', ORANGE),
    208
  );

  var figAirFlow = card(
    kilnDome(104, 150, 104, 108, { air: true }) +
    go(174, 100, 228, 100, INK, 5) +
    redBrick(306, 100, 108, 54) +
    lab(104, 198, 'lò đủ gió', 'hot + air', ORANGE) +
    lab(300, 198, 'đỏ nâu bền', 'steady red', RED_BRICK),
    240
  );

  /* ---------- learning chain 3 (AFTER c2): durable Fe2O3 vs paint + careful firing ---------- */
  var figNoPaint = card(
    redBrick(100, 104, 104, 52) +
    path('M200,20 V166', '#cbd5e1', 2) +
    redBrick(272, 104, 56, 52, { solid: true }) +
    redBrick(336, 104, 56, 52, { solid: true }) +
    lab(100, 198, 'không sơn màu', 'no surface paint', INK) +
    lab(304, 198, 'bẻ ra vẫn đỏ', 'red inside too', RED_BRICK),
    240
  );

  var figKilnCare = card(
    clayLump(66, 104, 68, 54, { iron: 'few' }) +
    go(114, 104, 146, 104, INK, 4.5) +
    kilnDome(204, 144, 86, 92) +
    go(260, 104, 292, 104, INK, 4.5) +
    redBrick(344, 104, 78, 42) +
    lab(100, 198, 'đất, lửa, gió', 'clay, heat, air', INK) +
    lab(304, 198, 'gạch đều, bền', 'even, strong', GREEN),
    240
  );

  /* ---------- summary diagram ---------- */
  var figSummary = card(
    clayLump(56, 86, 62, 48, { iron: 'few' }) +
    go(98, 86, 128, 86, INK, 4.5) +
    kilnDome(184, 122, 78, 80) +
    go(234, 86, 266, 86, INK, 4.5) +
    redBrick(330, 86, 90, 44) +
    path('M20,138 H380', '#cbd5e1', 2) +
    path('M200,146 V268', '#cbd5e1', 2) +
    lab(100, 176, 'đất có sắt', 'clay has iron', IRON) +
    lab(300, 176, 'gặp O₂ nóng', 'meets hot O₂', BLUE) +
    lab(100, 234, 'tạo Fe₂O₃ đỏ', 'forms Fe₂O₃', RED_BRICK) +
    lab(300, 234, 'đứng xa lò', 'stay far away', RED),
    276
  );

  /* ---------- question figures (NO answers shown, neutral frames, single ?) ---------- */
  var figC1 = card(
    rect(20, 26, 158, 134, '#ffffff', SLATE, 2.2, 10) +
    redBrick(99, 96, 114, 60, { blackCore: true }) +
    go(188, 93, 226, 93, INK, 5) +
    rect(236, 26, 144, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(308, 106, '?', RED, 36) +
    lab(200, 198, 'nung vội: sao ruột đen?', 'fast fire: black core?', INK),
    244
  );

  var figC2 = card(
    rect(10, 28, 124, 132, '#ffffff', SLATE, 2.2, 10) +
    kilnDome(72, 118, 60, 62) + same(72, 149, '850 °C', ORANGE, 21) +
    rect(140, 28, 124, 132, '#ffffff', SLATE, 2.2, 10) +
    kilnDome(202, 118, 60, 62) + same(202, 149, '1 050 °C', RED, 21) +
    rect(270, 28, 120, 132, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 106, '?', RED, 36) +
    lab(200, 198, 'thử nhiệt độ sao cho chắc?', 'how to test kiln heat?', BLUE),
    244
  );

  var figP1 = card(
    rect(20, 26, 158, 134, '#ffffff', SLATE, 2.2, 10) +
    redBrick(99, 78, 96, 46) +
    same(99, 138, 'Fe₂O₃', RED_BRICK, 24) +
    go(188, 93, 226, 93, INK, 5) +
    rect(236, 26, 144, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(308, 106, '?', RED, 36) +
    lab(200, 198, 'Fe₂O₃ thuộc nhóm nào?', 'which group is Fe₂O₃?', BLUE),
    244
  );

  var figP2 = card(
    rect(14, 26, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    clayLump(70, 96, 78, 60, { iron: 'few' }) +
    rect(144, 26, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    redBrick(200, 96, 82, 42) +
    rect(274, 26, 112, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 106, '?', RED, 36) +
    lab(200, 198, 'bạn Nam nhầm ở đâu?', 'where is Nam wrong?', RED),
    244
  );

  var figP3 = card(
    rect(20, 26, 158, 134, '#ffffff', SLATE, 2.2, 10) +
    clayLump(62, 96, 56, 44, { iron: 'few' }) +
    path('M102,96 H118 M110,88 V104', INK, 3, ' stroke-linecap="round"') +
    ellipse(148, 96, 18, 16, '#f1f5f9', SLATE, 2) +
    go(188, 93, 226, 93, INK, 5) +
    rect(236, 26, 144, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(308, 106, '?', RED, 36) +
    lab(200, 198, 'trộn nhiều bột đá vôi?', 'add much limestone?', AMBER),
    244
  );

  var figP4 = card(
    rect(14, 18, 82, 124, '#f8fafc', SLATE, 2, 12) +
    clayLump(55, 80, 56, 48, { iron: 'many' }) +
    rect(106, 16, 280, 58, MIST, SURF, 2, 10) +
    lab(246, 40, '56 kg sắt', '56 kg iron', IRON) +
    rect(106, 84, 280, 58, '#f1f5f9', SLATE, 2, 10) +
    lab(246, 108, '112 g sắt : 160 g', '112 g iron : 160 g', RED_BRICK) +
    lab(200, 186, 'Tạo ra ? kg Fe₂O₃', 'Forms ? kg Fe₂O₃', RED),
    232
  );

  var figP5 = card(
    rect(17, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(44, 108, '1', BLUE, 26) +
    go(74, 99, 92, 99, INK, 4) +
    rect(95, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(122, 108, '2', BLUE, 26) +
    go(152, 99, 170, 99, INK, 4) +
    rect(173, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(200, 108, '3', BLUE, 26) +
    go(230, 99, 248, 99, INK, 4) +
    rect(251, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(278, 108, '4', BLUE, 26) +
    go(308, 99, 326, 99, INK, 4) +
    rect(329, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(356, 108, '5', BLUE, 26),
    190
  );

  var figP6 = card(
    lab(200, 26, 'Bốn loại đất (giả sử)', 'Four clays (made up)', BLUE) +

    rect(10, 62, 76, 54, MIST, SLATE, 2, 6) + lab(48, 85, 'Đất', 'Clay', INK) +
    rect(92, 62, 148, 54, MIST, SLATE, 2, 6) + lab(166, 85, 'Oxide sắt', 'Iron oxide', INK) +
    rect(246, 62, 144, 54, MIST, SLATE, 2, 6) + lab(318, 85, 'Nứt / 100', 'Cracked/100', INK) +

    rect(10, 122, 76, 52, '#ffffff', SLATE, 2, 6, ' class="clay-row"') + same(48, 156, 'A', INK, 22) +
    rect(92, 122, 148, 52, '#ffffff', SLATE, 2, 6) + same(166, 156, '6 %', INK, 22) +
    rect(246, 122, 144, 52, '#ffffff', SLATE, 2, 6) + same(318, 156, '18', INK, 22) +

    rect(10, 180, 76, 52, '#ffffff', SLATE, 2, 6, ' class="clay-row"') + same(48, 214, 'B', INK, 22) +
    rect(92, 180, 148, 52, '#ffffff', SLATE, 2, 6) + same(166, 214, '1 %', INK, 22) +
    rect(246, 180, 144, 52, '#ffffff', SLATE, 2, 6) + same(318, 214, '3', INK, 22) +

    rect(10, 238, 76, 52, '#ffffff', SLATE, 2, 6, ' class="clay-row"') + same(48, 272, 'C', INK, 22) +
    rect(92, 238, 148, 52, '#ffffff', SLATE, 2, 6) + same(166, 272, '5 %', INK, 22) +
    rect(246, 238, 144, 52, '#ffffff', SLATE, 2, 6) + same(318, 272, '4', INK, 22) +

    rect(10, 296, 76, 52, '#ffffff', SLATE, 2, 6, ' class="clay-row"') + same(48, 330, 'D', INK, 22) +
    rect(92, 296, 148, 52, '#ffffff', SLATE, 2, 6) + same(166, 330, '3 %', INK, 22) +
    rect(246, 296, 144, 52, '#ffffff', SLATE, 2, 6) + same(318, 330, '9', INK, 22) +

    lab(200, 380, 'Chọn loại đất nào?', 'Which clay fits?', RED),
    420
  );

  var figA1 = card(
    rect(14, 26, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    redBrick(70, 68, 74, 30) + redBrick(70, 114, 74, 30) +
    rect(144, 26, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    redBrick(200, 74, 74, 30, { blotchy: true }) + redBrick(200, 106, 74, 30, { blotchy: true }) +
    rect(274, 26, 112, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 106, '?', RED, 36) +
    lab(200, 198, 'xếp khít: sao loang lổ?', 'stacked tight: blotchy?', INK),
    244
  );

  var figA2 = card(
    rect(14, 26, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    rawBrick(70, 96, 82, 42, { holes: true }) +
    rect(144, 26, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    rawBrick(200, 96, 82, 42, { holes: false }) +
    rect(274, 26, 112, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 106, '?', RED, 36) +
    lab(200, 198, 'so độ khô sao cho đều?', 'how to test drying?', BLUE),
    244
  );

  /* Neutral figure for a3: red brick wall + rusty nail -> ? (NO answer shown!) */
  var figA3 = card(
    rect(14, 26, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    redBrick(70, 74, 76, 32) + redBrick(70, 112, 76, 32) +
    rect(144, 26, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    rect(192, 54, 16, 8, IRON, INK, 1.5, 2) +
    poly('197,62 203,62 203,122 200,134 197,122', '#b45309', IRON, 1.5) +
    rect(274, 26, 112, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 106, '?', RED, 36) +
    lab(200, 198, 'tường gạch có mục như đinh?', 'will brick crumble?', RED),
    244
  );

  var altClayIron = q('Khối đất sét xám nâu bên trái có các chấm nâu sẫm đại diện cho sắt, chỉ mũi tên đen sang khung phóng to các chấm sắt bên phải.',
    'A grey-brown clay lump on the left holds dark-brown iron dots, with a black arrow to a zoomed box of iron dots on the right.');
  var altKilnO2 = q('Chấm sắt nâu sẫm cộng cặp chấm oxygen xanh dương qua mũi tên đen vào lò nung vòm xám đậm có lửa cam và ra viên gạch đỏ hai lỗ, kèm chữ có sắt, O₂ → Fe₂O₃ đỏ nâu.',
    'A dark-brown iron dot plus a blue oxygen pair passes via a black arrow into a dark-grey dome kiln with orange fire, producing a red brick with two holes and the words iron, O₂ → red-brown Fe₂O₃.');
  var altWaterHard = q('Viên gạch mộc xám bên trái có mũi tên xanh chỉ nước bay đi, qua mũi tên đen thành viên gạch đỏ cam hai lỗ cứng chắc bên phải.',
    'A grey raw brick on the left has blue lines showing water leaving, pointing via a black arrow to a hard red-orange brick with two holes.');
  var altRealNum = q('Hai khung số thật: dưới 1% oxide sắt thường ra trắng, 4 tới 5% trở lên ra đỏ; chặng oxi hoá trong lò ở khoảng 540 tới 980 độ C.',
    'Two real-number boxes: below 1% iron oxide usually fires white and 4–5%+ fires red; the kiln oxidation stage is around 540–980 °C.');
  var altNoPaint = q('Bên trái là viên gạch đỏ nguyên vẹn không sơn; bên phải là viên gạch bẻ đôi vẫn thấy màu đỏ ở cả bên trong.',
    'On the left, a whole unpainted red brick; on the right, a broken brick showing red colour on the inside too.');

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
    id: 'c8-red-brick',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng hoá học lớp 8. Không ai sơn màu, sao viên gạch đất sét xám vô lò lại đỏ au?',
      'Grade 8 chemistry extension. With no paint at all, why does grey clay turn bright red in the kiln?'),
    terms: [
      q('phản ứng hoá học', 'chemical reaction'),
      q('biến đổi hoá học', 'chemical change'),
      q('chất mới', 'new substance'),
      q('oxygen', 'oxygen'),
      q('oxide kim loại', 'metal oxide')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Kỹ Sư Bu Lông', verified: '2027-01-01', title: q('Theo viên gạch đi qua lò nung', 'Following a brick through the kiln (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=RtH3oinHAaQ' },
      { kind: 'video', lang: 'en', source: 'Nuts & Whys', verified: '2027-01-01', title: q('Vì sao gạch có màu đỏ (tiếng Anh)', 'Why are bricks red?'), url: 'https://www.youtube.com/watch?v=OjEbRfi6YEY' }
    ],
    steps: {
      hook: {
        scenario: q('Trên đường về quê có lò gạch. Bên này sân, gạch mới ép xếp hàng phơi, viên nào cũng xám xịt. Bên kia, xe chở gạch vừa ra lò, đỏ au. Con hỏi chú thợ: chú sơn nó hả? Chú cười: có sơn phết gì đâu, lửa làm đó.',
          'On the road home sits a brick kiln. On one side of the yard, freshly pressed raw bricks dry in grey rows. On the other, a truck loads bright red bricks fresh from the kiln. You ask if they were painted; the worker laughs: no paint at all, the fire did it.'),
        prompt: q('Theo con, điều gì khiến viên đất sét xám đổi sang màu đỏ au khi đi qua lò gạch?',
          'What do you guess turns the grey clay brick bright red inside the kiln?'),
        figure: { svg: figHook, alt: q('Khung trái vẽ viên gạch mộc màu xám, chỉ mũi tên đen sang khung dấu hỏi vì sao ra lò lại đỏ.',
          'The left frame shows a grey unfired brick pointing with a black arrow to a question mark box asking why it comes out red.') },
        options: [
          { text: q('Ánh lửa màu đỏ cam bám và nhuộm màu lên mặt gạch', 'The red-orange flame stains the outer face of the brick') },
          { text: q('Sắt trong đất gặp oxygen lúc nóng tạo chất mới màu đỏ', 'Iron in the clay meets oxygen when hot to form a new red substance') },
          { text: q('Nước trong đất rút hết đi nên lộ màu đỏ có sẵn của hạt đất', 'Water leaves the clay and reveals a red colour already hidden inside') }
        ],
        answer: 1,
        reveal: q('Đất sét thường lẫn vài phần trăm hợp chất của sắt. Trong lò nóng có không khí thổi qua, sắt gặp **oxygen** tạo **chất mới** màu đỏ nâu. Đó là biến đổi hoá học, chẳng cần giọt sơn nào. Chất mới ấy là gì và vì sao viên gạch cứng lại?',
          'Clay usually holds a few percent iron compounds. In a hot kiln with airflow, iron meets **oxygen** to form a **new** red-brown substance—a chemical change with no paint at all. What is that substance, and why does the brick turn hard?')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều là mô hình giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cases in Game 1 are made-up models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'c8-red-brick/lab',
        tasks: [
          { id: 'c8gd-t1', auto: true, text: q('Mở Đỏ hơn hay nhạt hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Redder or paler? Get 4 cases right on the first guess.') },
          { id: 'c8gd-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell you? Get 4 cases right on the first guess.') },
          { id: 'c8gd-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những thay đổi nào làm gạch đỏ hơn, nhạt hơn, hay gần như vẫn thế?', 'Answer for yourself, then tick: in Game 1, which changes made the brick redder, paler, or nearly the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ viên đất sét xám tới viên gạch đỏ cứng', 'From a grey clay brick to a hard red brick'),
            items: [
              { svg: figYard, alt: q('Bên trái là hai viên gạch mộc xám xếp phơi; qua mũi tên đen sang bên phải là hai viên gạch đỏ hai lỗ vừa ra lò.', 'On the left, two grey unfired bricks drying; a black arrow points to two red two-hole bricks fresh from the kiln.'),
                text: q('Gạch mộc mới ép phơi ngoài sân có màu xám, nhưng ra khỏi lò nung lại đỏ au dù không hề sơn.', 'Freshly pressed bricks drying outside look grey, yet they come out of the kiln bright red with no paint.') },
              { svg: figClayIron, alt: altClayIron,
                text: q('Đất sét lẫn vài phần trăm hợp chất sắt; lúc chưa nung có thể xám, nâu hay hơi xanh.', 'Clay is a mixture holding a few percent iron compounds; before firing, raw clay can look grey, brown, or slightly green.') },
              { svg: figKilnO2, alt: altKilnO2,
                text: q('Trong lò nóng gần 1 000 °C có không khí, sắt gặp oxygen tạo chất mới iron(III) oxide, Fe₂O₃, màu đỏ nâu.', 'In a kiln near 1 000 °C with airflow, iron joins oxygen to make a new substance, red-brown iron(III) oxide, Fe₂O₃.') },
              { svg: figWaterHard, alt: altWaterHard,
                text: q('Fe₂O₃ cũng tạo màu của gỉ sắt. Đồng thời nước bay đi, các hạt đất dính chặt nên viên gạch cứng lại.', 'Fe₂O₃ also gives rust its colour. Meanwhile water evaporates and clay grains bond tightly, making the brick hard.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8gd-c1', 'explain',
              q('Giả sử con nhặt một mảnh gạch vỡ: vỏ ngoài đỏ nhưng ruột giữa xám đen; viên này bị nung vội, lửa lên quá nhanh. Vì sao ruột không đỏ?',
                'Suppose you find a broken brick piece: red outside yet dark grey-black in the core after fast firing. Why is the core not red?'),
              [
                [q('Lớp vỏ ngoài dày quá nên ánh lửa đỏ không chiếu xuyên tới giữa được', 'The outer shell is too thick for red firelight to shine inside'),
                  q('Màu đỏ của gạch do ánh sáng ngọn lửa chiếu vào hay do phản ứng hoá học tạo chất mới?', 'Does brick redness come from firelight shining in, or from a chemical reaction making a new substance?')],
                [q('Bên trong ruột viên gạch lúc ép khuôn không hề có lẫn sắt như lớp vỏ bên ngoài', 'The inner core of the brick when pressed contains no iron unlike the outer shell'),
                  q('Cả viên gạch được ép từ cùng một mẻ đất sét đã nhào trộn. Sắt có chỉ nằm ở vỏ ngoài không?', 'The whole brick was pressed from one mixed batch of clay. Could iron sit only on the outside?')],
                [q('Oxygen chưa kịp vào ruột, chất hữu cơ còn sót nên chưa thành Fe₂O₃', 'Oxygen missed the core and organics stayed unburned, blocking Fe₂O₃'),
                  q('Lửa lên nhanh làm vỏ khép kín sớm, oxygen không vào kịp ruột nên than, chất hữu cơ còn sót và sắt chưa thành Fe₂O₃.', 'Fast heating sealed the outside early, keeping oxygen out so carbon stayed unburned and iron could not form Fe₂O₃.'), true],
                [q('Nước ở giữa viên gạch biến thành than đen khi gặp nhiệt độ cao trong lò', 'Water trapped in the core turns into black charcoal at high kiln heat'),
                  q('Nước là H₂O, đun nóng thì bay hơi thành hơi nước. Nước có nguyên tử carbon để biến thành than đen không?', 'Water is H₂O and evaporates when heated. Does water contain carbon atoms to turn into black charcoal?')]
              ],
              q('Khi tăng nhiệt quá nhanh, lớp vỏ ngoài đóng kín sớm khiến oxygen khó thấm vào ruột. Carbon và chất hữu cơ ở giữa chưa kịp cháy hết, còn sắt ở lõi chưa gặp đủ oxygen để tạo Fe₂O₃ màu đỏ.',
                'When heated too fast, the outer layer seals early so oxygen cannot reach the core. Carbon and organic matter inside stay unburned, and iron in the core cannot form red Fe₂O₃.'),
              { svg: figC1, alt: q('Khung trái vẽ mảnh gạch vỏ đỏ nhưng ruột giữa xám đen, chỉ mũi tên đen sang ô dấu hỏi vì sao nung vội ruột lại đen.', 'The left frame shows a brick with a red shell and a dark grey-black core pointing to a question mark box asking why fast firing left a black core.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Gạch đỏ là do sơn hay pha phẩm màu?” Không. Bẻ mảnh gạch chín đều thường thấy bên trong cũng đỏ vì chất mới sinh ra khắp viên.', '“Are bricks red from paint or dye?” No. Breaking an evenly fired brick shows red inside too, as the new substance forms throughout.') },
          {
            type: 'chain',
            title: q('Lượng sắt trong đất và chặng nung trong lò', 'Iron in clay and the kiln firing stage'),
            items: [
              { svg: figRealNum, alt: altRealNum,
                text: q('Đất dưới 1% oxide sắt thường trắng, từ 4–5% trở lên thường đỏ; chặng oxi hoá 540–980 °C.', 'Clay under 1% iron oxide fires white, 4–5%+ fires red; oxidation runs near 540–980 °C.') },
              { svg: figAirFlow, alt: q('Lò vòm xám đậm có lửa cam và cặp chấm oxygen hai bên, qua mũi tên đen thành viên gạch đỏ nâu bền.', 'A dark-grey dome kiln with orange fire and blue oxygen pairs on both sides points to a steady red-brown brick.'),
                text: q('Ngoài lượng sắt, nhiệt độ lò và dòng không khí thổi qua cũng ảnh hưởng rõ tới màu sắc viên gạch.', 'Besides iron content, kiln temperature and airflow passing through the kiln clearly affect the final brick colour.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8gd-c2', 'real-world',
              q('Giả sử thợ lò muốn biết nung nóng hơn có làm gạch đỏ đậm hơn không. Cách thử nào dưới đây chắc chắn nhất?',
                'Suppose a kiln worker wants to know if hotter firing makes bricks darker red. Which test below is the most reliable?'),
              [
                [q('Cùng mẻ đất, nung ở 850, 950, 1 050 °C cùng giờ, mỗi mức 5 viên, so thẻ màu', 'Same clay, fire 5 bricks each at 850, 950, 1 050 °C same hours, compare card'),
                  q('Giữ nguyên mẻ đất, cỡ viên và thời gian, chỉ đổi nhiệt độ rồi so nhiều viên trên cùng thẻ màu là phép thử công bằng.', 'Keeping clay, size and time fixed while varying only temperature across 5 bricks per level is a fair test.'), true],
                [q('Lấy ba loại đất sét khác nhau ở ba nơi, nung ở 850, 950 và 1 050 °C rồi so màu gạch', 'Use three different clays from three places, fire at 850, 950 and 1 050 °C, then compare'),
                  q('Nếu đổi cả loại đất lẫn nhiệt độ cùng lúc, khi thấy màu khác nhau con biết do đất hay do nhiệt độ?', 'If both clay and temperature change at once, how could you tell which one caused the colour difference?')],
                [q('Chỉ nung một viên gạch ở mức 1 050 °C rồi nhìn mắt thường xem có đậm không', 'Fire just one brick at 1 050 °C and judge by eye whether it looks dark'),
                  q('Chỉ nung đúng một mức 1 050 °C mà không có mẫu ở mức thấp hơn thì con lấy gì để so sánh đậm hay nhạt?', 'With only one brick at 1 050 °C and no cooler levels to compare, how can you tell if hotter is darker?')],
                [q('So gạch lò mình nung ở 1 050 °C với gạch mua ở chợ không rõ cách nung', 'Compare your 1 050 °C brick with a market brick of unknown firing'),
                  q('Gạch mua ở chợ có thể khác loại đất, khác lượng sắt và khác thời gian nung. So vậy có công bằng không?', 'A market brick may use different clay, iron level and firing time. Would that be a fair comparison?')]
              ],
              q('Muốn kiểm tra tác động của nhiệt độ, phải giữ nguyên mẻ đất, kích thước viên và số giờ nung, chỉ đổi nhiệt độ (850, 950, 1 050 °C), mỗi mức 5 viên để tránh ngẫu nhiên rồi đối chiếu trên cùng một thẻ màu.',
                'To test temperature fairly, keep the same clay batch, brick size and firing hours, vary only temperature (850, 950, 1 050 °C) with 5 bricks per level, and match them against one colour card.'),
              { svg: figC2, alt: q('Ba khung trung tính: lò 850 °C, lò 1 050 °C và ô dấu hỏi xem thử nhiệt độ thế nào cho chắc.', 'Three neutral frames: an 850 °C kiln, a 1 050 °C kiln, and a question mark box asking how to test temperature fairly.') })
          },
          {
            type: 'chain',
            title: q('Màu bền bên trong viên gạch và cách nung đều', 'Lasting inner colour and even firing'),
            items: [
              { svg: figNoPaint, alt: altNoPaint,
                text: q('Khác với lớp sơn chỉ phủ ngoài, Fe₂O₃ nằm trong chất đất nên bẻ viên gạch chín đều vẫn thấy màu đỏ.', 'Unlike surface paint, Fe₂O₃ sits within the clay body, so an evenly fired brick looks red inside when broken.') },
              { svg: figKilnCare, alt: q('Khối đất sét qua mũi tên đen vào lò nung vòm xám đậm rồi ra viên gạch đỏ đều, chắc chắn.', 'A clay lump passes via a black arrow into a dark-grey dome kiln and comes out as an even, strong red brick.'),
                text: q('Chọn đất phù hợp, phơi khô kĩ và giữ lửa, gió đều giúp gạch chín đồng màu và ít bị nứt.', 'Picking suitable clay, drying bricks thoroughly, and keeping heat and airflow steady yields even colour and fewer cracks.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Nguồn Đại học Surrey (1984): dưới 1% oxide sắt thường ra trắng, 4–5%+ ra đỏ (có ngoại lệ). Hiệp hội Gạch Mỹ: chặng oxi hoá 540–980 °C.', 'Univ. of Surrey (1984): under 1% iron oxide fires white, 4–5%+ red (with exceptions). Brick Industry Assoc.: oxidation stage 540–980 °C.') },
          { type: 'callout', kind: 'myth', text: q('“Lửa màu đỏ nhuộm đỏ viên gạch?” Không. Lửa chỉ cung cấp nhiệt để sắt gặp oxygen tạo chất mới Fe₂O₃ có màu đỏ nâu.', '“Does red fire dye the brick red?” No. Fire supplies heat so iron meets oxygen and forms new red-brown Fe₂O₃.') },
          { type: 'callout', kind: 'model', text: q('Trừ hai mốc nguồn thật, mọi mẻ đất, bảng số trong câu hỏi và các ca ở trò 1 đều là mô hình giả sử để luyện suy luận.', 'Apart from the two sourced figures, all clay batches, question tables and Game 1 cases are made-up models for practice.') },
          { type: 'callout', kind: 'warning', text: q('Lò gạch, gạch mới nhìn nguội vẫn bỏng: đứng ngoài cùng người lớn. Không tự nung bếp, lò vi sóng hay đập gạch. Bị bỏng: xả nước mát 20 phút.', 'Kilns are very hot and cool-looking fresh bricks still burn: stay outside with an adult. Never fire clay on a stove or in a microwave, or smash bricks. Burned: cool water for 20 minutes.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: khối đất sét qua lò nung thành viên gạch đỏ; bốn ý gồm đất có sắt, gặp O₂ nóng, tạo Fe₂O₃ đỏ và đứng xa lò.', 'Summary diagram: clay lump through kiln becomes a red brick; four points cover iron in clay, hot O₂, red Fe₂O₃, and staying far from kilns.') },
        keyPoints: [
          { svg: figClayIron, alt: altClayIron, text: q('Đất sét thường lẫn vài phần trăm hợp chất của sắt.', 'Natural clay holds a few percent iron compounds.') },
          { svg: figKilnO2, alt: altKilnO2, text: q('Trong lò nóng có gió, sắt gặp oxygen tạo Fe₂O₃ đỏ nâu.', 'In a hot aired kiln, iron joins oxygen to make red-brown Fe₂O₃.') },
          { svg: figWaterHard, alt: altWaterHard, text: q('Nước bay đi, các hạt đất dính chặt làm viên gạch cứng.', 'Water leaves and clay particles fuse tightly, hardening the brick.') },
          { svg: figRealNum, alt: altRealNum, text: q('Đất dưới 1% oxide sắt thường trắng, 4–5%+ thường đỏ.', 'Under 1% iron oxide usually fires white; 4–5%+ usually red.') },
          { svg: figNoPaint, alt: altNoPaint, text: q('Màu đỏ do chất mới trong đất, không phải sơn hay lửa nhuộm.', 'Redness comes from a new substance, not paint or red flames.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Bài Phản ứng hoá học giúp phân biệt nước bay hơi (vật lí) với sắt kết hợp oxygen tạo Fe₂O₃ mới (hoá học).', 'Chemical reactions separates water evaporating (physical) from iron joining oxygen to form new Fe₂O₃ (chemical).') },
          { lesson: 'c8-oxides', note: q('Bài Oxide giúp gọi tên iron(III) oxide (Fe₂O₃) và xếp nó đúng nhóm oxide của kim loại.', 'Oxides helps name iron(III) oxide (Fe₂O₃) and classify it into the right group of metal oxides.') }
        ]
      },
      practice: {
        questions: [
          mc('c8gd-p1', 'connect',
            q('Nối với bài Oxide. Trong viên gạch đỏ có chất Fe₂O₃ tạo bởi kim loại sắt và oxygen. Theo phân loại đã học, Fe₂O₃ thuộc nhóm nào?',
              'Link to Oxides. Red bricks hold Fe₂O₃, made of iron metal and oxygen. By the classification you learned, which group does Fe₂O₃ belong to?'),
            [
              [q('Oxide của phi kim, thuộc nhóm oxide acid', 'A non-metal oxide, in the acidic oxide group'),
                q('Nguyên tố sắt (Fe) tạo nên Fe₂O₃ là kim loại hay phi kim?', 'Is iron (Fe) in Fe₂O₃ a metal or a non-metal?')],
              [q('Oxide của kim loại, thuộc nhóm oxide base', 'A metal oxide, in the basic oxide group'),
                q('Fe₂O₃ tạo từ kim loại sắt và oxygen, tác dụng được với acid nên thuộc nhóm oxide base.', 'Fe₂O₃ is formed from metal iron and oxygen and reacts with acids, placing it in the basic oxide group.'), true],
              [q('Oxide của phi kim, thuộc nhóm oxide trung tính', 'A non-metal oxide, in the neutral oxide group'),
                q('Oxide trung tính như CO, NO tạo từ phi kim; còn Fe là nguyên tố loại nào?', 'Neutral oxides like CO and NO come from non-metals; what kind of element is Fe?')],
              [q('Muối tan của sắt, không thuộc nhóm các oxide', 'A soluble iron salt, outside the oxide group'),
                q('Công thức Fe₂O₃ chỉ gồm hai nguyên tố là sắt và oxygen. Hợp chất hai nguyên tố có oxygen gọi là gì?', 'The formula Fe₂O₃ has only two elements: iron and oxygen. What is a two-element oxygen compound called?')]
            ],
            q('Fe₂O₃ gồm hai nguyên tố là kim loại sắt và oxygen nên là oxide kim loại. Giống CuO hay CaO, Fe₂O₃ phản ứng với dung dịch acid tạo muối và nước, thuộc nhóm oxide base.',
              'Fe₂O₃ contains only the metal iron and oxygen, making it a metal oxide. Like CuO or CaO, Fe₂O₃ reacts with acids to form salt and water, so it is a basic oxide.'),
            { svg: figP1, alt: q('Viên gạch đỏ kèm công thức Fe₂O₃ chỉ mũi tên đen sang ô dấu hỏi xem Fe₂O₃ thuộc nhóm oxide nào.', 'A red brick with Fe₂O₃ points with a black arrow to a question mark box asking which oxide group Fe₂O₃ belongs to.') }),
          mc('c8gd-p2', 'find-error',
            q('Bạn Nam nói: “Muốn gạch đỏ thì phải đào đúng đất màu đỏ, chứ đất sét xám nung ra chỉ có gạch xám.” Bạn Nam nhầm ở đâu?',
              'Nam says: “To get red bricks you must dig red soil; firing grey clay only gives grey bricks.” Where is Nam wrong?'),
            [
              [q('Đất nào cũng có sẵn màu đỏ bên trong, chỉ bị nước che khuất', 'Every soil is already red inside and only hidden by water'),
                q('Nếu chỉ do nước che thì đất sét dưới 1% oxide sắt khi nung khô có ra màu đỏ không?', 'If water only hid redness, would clay with under 1% iron oxide turn red when fired dry?')],
              [q('Màu gạch nung xong hoàn toàn do loại củi đốt trong lò chứ không liên quan tới đất', 'Fired brick colour depends only on firewood in the kiln, never on the clay'),
                q('Nếu hai loại đất có 0,5% và 5% oxide sắt nung cùng một lò củi, màu gạch có giống nhau không?', 'If two clays with 0.5% and 5% iron oxide are fired in the same kiln, do they turn the same colour?')],
              [q('Đất sét xám luôn có nhiều sắt hơn hẳn mọi loại đất đỏ ngoài vườn', 'Grey clay always holds far more iron than any red garden soil'),
                q('Màu xám của đất mộc có đảm bảo đất đó lúc nào cũng nhiều sắt hơn đất đỏ không?', 'Does a grey colour in raw clay guarantee it always has more iron than red soil?')],
              [q('Màu đất mộc không quyết định; lượng sắt và cách nung mới quyết định', 'Raw clay colour does not decide; iron content and firing do'),
                q('Đất sét xám vẫn có thể chứa 4–5% sắt; khi nung đủ oxygen, sắt thành Fe₂O₃ làm gạch đỏ au.', 'Grey clay can still hold 4–5% iron; fired with enough oxygen, iron forms Fe₂O₃ and turns the brick red.'), true]
            ],
            q('Màu đất sét lúc chưa nung (xám, nâu hay hơi xanh) không quyết định màu gạch sau khi nung. Điều quyết định là đất có bao nhiêu hợp chất sắt và được nung ở nhiệt độ, lượng không khí ra sao.',
              'Raw clay colour (grey, brown or greenish) does not decide the fired brick colour. What matters is how much iron the clay holds and how it is fired with heat and airflow.'),
            { svg: figP2, alt: q('Ba khung trung tính: khối đất sét xám, viên gạch đỏ và ô dấu hỏi về chỗ nhầm của bạn Nam.', 'Three neutral frames: a grey clay lump, a red brick, and a question mark box asking where Nam is wrong.') }),
          mc('c8gd-p3', 'what-if',
            q('Giả sử thợ trộn khá nhiều bột đá vôi vào cùng loại đất sét đó, lửa và gió trong lò giữ nguyên. Viên gạch nung xong dễ ra màu gì?',
              'Suppose a worker mixes plenty of limestone powder into that same clay while keeping kiln heat and airflow unchanged. What colour is the brick likely to turn?'),
            [
              [q('Vàng nhạt hay kem, vì sắt tạo hợp chất nhạt màu với vôi thay vì Fe₂O₃', 'Pale yellow or cream, as iron makes pale lime compounds instead of Fe₂O₃'),
                q('Có nhiều vôi trong đất, phần sắt kết hợp tạo các hợp chất màu nhạt nên gạch ra vàng kem thay vì đỏ.', 'With plenty of lime present, iron enters pale compounds with lime instead of red Fe₂O₃, turning the brick cream or pale yellow.'), true],
              [q('Đỏ rực hơn hẳn, vì bột đá vôi làm sắt tạo thêm nhiều Fe₂O₃ hơn nữa', 'Much brighter red, because limestone powder makes iron form extra Fe₂O₃'),
                q('Bột đá vôi có bổ sung thêm nguyên tố sắt vào đất sét để tăng lượng Fe₂O₃ không?', 'Does limestone powder add extra iron atoms to the clay to make more Fe₂O₃?')],
              [q('Xanh lam đậm, vì đá vôi gặp lửa nóng biến ngay thành chất màu xanh', 'Deep sky blue, because limestone turns bright blue in a hot fire'),
                q('Đá vôi nung nóng trong lò tạo vôi sống CaO có màu trắng hay màu xanh lam?', 'When limestone is heated in a kiln, is the quicklime CaO formed white or deep blue?')],
              [q('Giữ nguyên màu đỏ y hệt như cũ, vì bột đá vôi không tham gia biến đổi nào trong lò', 'Exact same red as before, because limestone takes part in no changes inside the kiln'),
                q('Ở nhiệt độ gần 1 000 °C, đá vôi có đứng yên hay phân huỷ và tương tác với các chất trong đất?', 'Near 1 000 °C, does limestone stay untouched or break down and react with other clay ingredients?')]
            ],
            q('Khi trộn nhiều bột đá vôi vào đất sét có sắt, ở nhiệt độ cao của lò, sắt kết hợp với thành phần của vôi tạo các hợp chất màu nhạt thay vì để thành Fe₂O₃ đỏ, nên gạch dễ ra màu vàng nhạt hay kem.',
              'When plenty of limestone is mixed into iron-bearing clay, high kiln heat leads iron to form pale compounds with lime rather than red Fe₂O₃, giving pale yellow or cream bricks.'),
            { svg: figP3, alt: q('Khối đất sét cộng đống bột đá vôi trắng chỉ mũi tên đen sang ô dấu hỏi xem gạch ra màu gì.', 'A clay lump plus a pile of white limestone powder points to a question mark box asking what brick colour forms.') }),
          {
            id: 'c8gd-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một mẻ đất sét khô chứa 56 kg nguyên tố sắt, nung xong toàn bộ sắt nằm trong Fe₂O₃. Biết cứ 112 g sắt có trong 160 g Fe₂O₃. Mẻ gạch có bao nhiêu kg Fe₂O₃?',
              'Suppose a dry clay batch holds 56 kg of iron, and after firing all of it is in Fe₂O₃. Knowing 112 g of iron sits in 160 g of Fe₂O₃, how many kg of Fe₂O₃ form?'),
            figure: { svg: figP4, alt: q('Khối đất sét cạnh hai khung ghi 56 kg Fe và tỉ lệ 112 g Fe tương ứng 160 g Fe₂O₃; bên dưới hỏi tạo ra bao nhiêu kg Fe₂O₃.', 'A clay lump beside boxes showing 56 kg Fe and 112 g Fe to 160 g Fe₂O₃; below asks how many kg of Fe₂O₃ form.') },
            answer: 80, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 56, feedback: q('56 kg mới là khối lượng nguyên tố sắt. Trong Fe₂O₃ còn có thêm phần khối lượng của nguyên tố nào nữa?', '56 kg is only the mass of iron. What other element adds mass inside Fe₂O₃?') },
              { value: 24, feedback: q('24 kg chỉ là khối lượng phần oxygen kết hợp thêm. Đề hỏi khối lượng của cả Fe₂O₃ hay chỉ riêng oxygen?', '24 kg is only the added oxygen mass. Does the question ask for oxygen alone or all of the Fe₂O₃?') },
              { value: 160, feedback: q('160 g ứng với 112 g sắt. Còn mẻ đất này có 56 kg sắt, tức là bằng mấy phần của 112?', '160 g matches 112 g of iron. How does 56 compare with 112?') }
            ],
            wrongFeedback: q('Con so 56 với 112 xem gấp hay bằng một phần mấy, rồi suy ra khối lượng Fe₂O₃ so với 160?', 'Compare 56 with 112 to see the fraction, then how does the Fe₂O₃ mass compare with 160?'),
            hint: q('Nếu 112 phần sắt nằm trong 160 phần Fe₂O₃, thì 56 kg sắt sẽ nằm trong bao nhiêu kg Fe₂O₃?', 'If 112 parts iron sit in 160 parts Fe₂O₃, how many kg of Fe₂O₃ hold 56 kg of iron?'),
            explain: q('Tỉ lệ khối lượng Fe : Fe₂O₃ là 112 : 160 (dùng gam hay kilôgam đều giữ nguyên tỉ lệ). Với 56 kg sắt, khối lượng Fe₂O₃ là 56 × 160 : 112 = 80 kg.',
              'The mass ratio Fe : Fe₂O₃ is 112 : 160 (the same ratio holds in grams or kilograms). With 56 kg of iron, Fe₂O₃ mass is 56 × 160 / 112 = 80 kg.')
          },
          {
            id: 'c8gd-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng làm ra một viên gạch đất nung theo đúng trình tự từ đầu tới lúc dỡ gạch.',
              'Put these five stages of making a fired clay brick in the right order from start to unloading.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên đen.', 'Five empty boxes numbered 1, 2, 3, 4, 5 joined by black arrows.') },
            items: [
              { text: q('Đào đất sét về rồi ủ cho đất tơi và đều', 'Dig clay and age it so it breaks down evenly') },
              { text: q('Nhào đất với nước rồi ép thành viên gạch mộc', 'Knead clay with water and press into raw bricks') },
              { text: q('Phơi cho các viên gạch mộc thật khô trước khi vào lò', 'Dry the raw bricks thoroughly before loading the kiln') },
              { text: q('Đưa gạch qua vùng lửa nóng nhất của lò nung', 'Move the bricks through the hottest fire zone of the kiln') },
              { text: q('Để gạch nguội dần rồi mới dỡ ra khỏi lò', 'Let the bricks cool slowly before unloading the kiln') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Với mỗi chặng, con tự hỏi: muốn làm bước này thì viên đất hay viên gạch phải đang ở trạng thái nào?', 'For each stage, ask yourself what state the clay or brick must already be in before doing it?'),
            explain: q('Đất phải được đào và ủ tơi trước khi nhào nước ép khuôn. Gạch mộc cần phơi thật khô để khỏi nứt vỡ khi đưa qua vùng lửa nóng nhất, rồi để nguội dần mới dỡ ra an toàn.',
              'Clay is dug and aged before kneading and moulding. Raw bricks must dry thoroughly so they do not crack in the hottest firing zone, and then cool slowly before unloading.')
          },
          mc('c8gd-p6', 'real-world',
            q('Bảng ghi bốn loại đất giả sử (oxide sắt 1 tới 6%, nứt 3 tới 18 viên trên 100 viên). Chủ lò cần ít nhất 4,5% oxide sắt và không quá 5 viên nứt trên 100 viên. Chọn loại nào?',
              'The table lists four made-up clays (iron oxide 1 to 6%, cracked 3 to 18 bricks per 100). The kiln needs at least 4.5% iron oxide and at most 5 cracked per 100. Which clay fits?'),
            [
              [q('Loại A vì có tới 6% oxide sắt, cao nhất bảng', 'Clay A as it has 6% iron oxide, the highest'),
                q('Loại A đủ phần trăm oxide sắt, nhưng 18 viên nứt trên 100 viên có đạt mức không quá 5 không?', 'Clay A has enough iron oxide, yet does 18 cracked per 100 meet the limit of at most 5?')],
              [q('Loại B vì chỉ có 3 viên nứt trên 100 viên, ít nhất trong cả bảng', 'Clay B as it has only 3 cracked per 100, the lowest in the table'),
                q('Loại B ít nứt thật, nhưng chỉ có 1% oxide sắt thì nung ra có đủ đỏ không?', 'Clay B rarely cracks, yet with only 1% iron oxide will it fire red enough?')],
              [q('Loại C vì có 5% oxide sắt và chỉ 4 viên nứt trên 100 viên', 'Clay C as it has 5% iron oxide and only 4 cracked per 100'),
                q('Loại C đạt cả hai điều kiện: 5% vượt mức 4,5% và 4 viên nứt dưới mức 5 trên 100 viên.', 'Clay C meets both rules: 5% exceeds 4.5% iron oxide and 4 cracked per 100 stays within 5.'), true],
              [q('Loại D vì cả hai số 3% và 9 viên đều nằm ở mức giữa bảng', 'Clay D as both 3% and 9 cracked sit near the middle'),
                q('Con so từng số của loại D với yêu cầu: 3% có đủ 4,5%, và 9 có nhỏ hơn hay bằng 5 không?', 'Check both numbers for Clay D: does 3% reach 4.5%, and is 9 within the limit of 5?')]
            ],
            q('Loại C là lựa chọn duy nhất đạt cả hai tiêu chí: 5% oxide sắt (ít nhất 4,5%) để gạch đỏ và 4 viên nứt trên 100 viên (không quá 5). Loại A nứt quá nhiều (18), loại B quá ít sắt (1%), còn loại D thiếu cả hai.',
              'Clay C is the only clay meeting both rules: 5% iron oxide (at least 4.5%) for red colour and 4 cracked per 100 (at most 5). A cracks too much (18), B lacks iron (1%), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn loại đất giả sử gồm cột oxide sắt và số viên nứt trên 100 viên: A 6% và 18; B 1% và 3; C 5% và 4; D 3% và 9.', 'Table of four made-up clays with iron oxide and cracked per 100: A 6% and 18; B 1% and 3; C 5% and 4; D 3% and 9.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế quanh việc xếp gạch trong lò, so độ khô của gạch có lỗ và giải thích cho em nhỏ. Các tình huống đều là giả sử.',
          'Three real-world situations about stacking bricks in a kiln, comparing how fast holed bricks dry, and explaining to a younger sibling. All scenarios are made up.'),
        questions: [
          mc('c8gd-a1', 'real-world',
            q('Giả sử hai lò dùng chung đống đất; lò trái gạch đỏ đều, lò phải từ tuần xếp gạch khít sát nhau thì gạch ra loang lổ, sẫm đen. Nghi điều gì và kiểm thế nào?',
              'Suppose two kilns share one clay pile; the left kiln makes even red bricks, while the right kiln stacked bricks tightly and got blotchy dark bricks. What do you suspect and test?'),
            [
              [q('Nghi đống đất bị hỏng; đổi sang mua đất mới rồi vẫn xếp khít như cũ', 'Suspect spoiled clay; buy new clay and still stack bricks tightly'),
                q('Lò trái dùng chung chính đống đất đó mà vẫn ra gạch đỏ đều. Vậy nguyên nhân có nằm ở đống đất không?', 'The left kiln used the exact same clay pile and got even red bricks. Could the clay pile be the cause?')],
              [q('Nghi gió không luồn được giữa gạch; thử một mẻ xếp khe cũ, giữ đất, lửa, giờ', 'Suspect air was blocked; fire a batch with old gaps, same clay, heat, hours'),
                q('Xếp khít chặn dòng không khí mang oxygen; giữ nguyên đất, lửa, giờ mà chừa khe lại sẽ kiểm tra đúng nguyên nhân.', 'Tight stacking blocks oxygen airflow; keeping clay, heat and hours fixed while restoring gaps tests the true cause.'), true],
              [q('Nghi lửa lò phải bị đổi màu; sơn lại vách lò rồi nung tiếp mẻ xếp khít', 'Suspect flame colour changed; repaint kiln walls and fire stacked tightly'),
                q('Màu vách lò có quyết định việc không khí thấm vào từng viên gạch đang xếp sát nhau không?', 'Does wall paint affect whether oxygen reaches bricks packed tightly together?')],
              [q('Nghi gạch ra lò gặp gió ngoài sân; dỡ gạch lúc còn nóng rồi trùm kín bạt', 'Suspect yard wind cooled them; unload hot bricks and cover with a tarp'),
                q('Dỡ gạch nóng rất nguy hiểm. Vết sẫm chỉ có từ tuần đổi cách xếp; vậy trong lò đã có gì khác đi?', 'Unloading hot bricks is very dangerous. The blotches began the week stacking changed; what became different inside the kiln?')]
            ],
            q('Hai lò dùng chung một đống đất, chỉ khác cách xếp khít ở lò phải. Xếp sát làm không khí khó luồn qua giữa các viên nên thiếu oxygen cục bộ, gây loang sẫm. Cách kiểm công bằng là nung một mẻ chừa khe như cũ, giữ nguyên đất, lửa và giờ rồi so số viên loang.',
              'Both kilns shared the same clay; only the tight stacking changed. Tight stacking blocks airflow between bricks, causing local dark blotches. The fair test is firing a batch with the old spacing while keeping clay, heat and hours unchanged.'),
            { svg: figA1, alt: q('Ba khung trung tính: gạch xếp chừa khe đỏ đều, gạch xếp khít bị loang lổ sẫm đen và ô dấu hỏi về nguyên nhân và cách kiểm.', 'Three neutral frames: spaced even red bricks, tightly stacked blotchy dark bricks, and a question mark box asking the cause and test.') }),
          mc('c8gd-a2', 'real-world',
            q('Giả sử nhóm con muốn biết gạch có lỗ phơi có mau khô hơn gạch đặc không. Cách so sánh nào dưới đây công bằng nhất?',
              'Suppose your group wants to test whether holed bricks dry faster than solid bricks. Which comparison below is the fairest?'),
            [
              [q('Phơi 1 viên gạch lỗ ngoài nắng gắt, 1 viên gạch đặc trong bóng râm rồi sờ tay', 'Dry 1 holed brick in bright sun and 1 solid brick in shade, then feel'),
                q('Một viên ngoài nắng, một viên trong râm thì điều kiện phơi có giống nhau không, và sờ tay có đo chính xác được không?', 'One in sun and one in shade changes the drying spot, and touching by hand is imprecise—what should stay equal?')],
              [q('Cân 5 viên gạch lỗ đã nung và 5 viên gạch đặc mộc để so viên nào nhẹ hơn', 'Weigh 5 fired holed bricks and 5 raw solid bricks to see which is lighter'),
                q('Một bên đã nung khô, một bên còn là gạch mộc thì có đo được tốc độ bay hơi nước lúc phơi không?', 'Comparing already-fired bricks with raw ones mixes up firing and drying—how can you measure drying speed?')],
              [q('Ép gạch lỗ từ đất cát pha, gạch đặc từ đất sét dẻo rồi phơi cùng chỗ 1 ngày', 'Press holed bricks from sandy soil and solid ones from sticky clay for 1 day'),
                q('Nếu hai loại gạch làm từ hai loại đất khác nhau, khi thấy khô nhanh hơn con biết do lỗ hay do đất?', 'If the two brick types use different soils, how would you know whether holes or soil caused faster drying?')],
              [q('Cùng đất, cỡ ngoài, mỗi loại 5 viên, phơi cùng chỗ râm, cân mỗi 6 giờ, so % nước mất', 'Same clay and size, 5 each, same shade spot, weigh every 6 h, compare % water lost'),
                q('Giữ nguyên đất, cỡ ngoài và chỗ phơi, cân định kì nhiều viên rồi so phần trăm nước mất cho kết quả công bằng.', 'Keeping clay, outer size and shade equal, weighing 5 bricks every 6 h and comparing percent water lost is a fair test.'), true]
            ],
            q('Để so công bằng, phải dùng cùng mẻ đất và cùng cỡ ngoài, mỗi loại 5 viên phơi cùng chỗ râm cùng lúc. Cân mỗi viên 6 giờ một lần rồi so phần trăm khối lượng nước đã mất (vì gạch lỗ nhẹ ban đầu hơn gạch đặc).',
              'A fair test uses the same clay and outer dimensions, 5 bricks of each dried together in the same shaded spot. Weighing every 6 hours and comparing percent water mass lost accounts for the holed brick starting lighter.'),
            { svg: figA2, alt: q('Ba khung trung tính: viên gạch mộc có hai lỗ, viên gạch mộc đặc và ô dấu hỏi cách so độ khô công bằng.', 'Three neutral frames: a raw brick with two holes, a solid raw brick, and a question mark box asking how to test drying fairly.') }),
          {
            id: 'c8gd-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ nghe nói gạch đỏ có cùng chất với gỉ sắt nên lo: “Vậy tường nhà mình sắp mục như cây đinh gỉ rồi!” Con giải thích cho em yên tâm thế nào?',
              'Your younger sibling hears red bricks share a substance with rust and worries: “Will our brick wall crumble like a rusty nail?” How do you reassure them?'),
            figure: { svg: figA3, alt: q('Ba khung trung tính: hai viên gạch đỏ, cây đinh gỉ sắt và ô dấu hỏi xem tường gạch có mục như đinh không.', 'Three neutral frames: two red bricks, a rusty iron nail, and a question mark box asking whether a brick wall crumbles like a nail.') },
            points: [
              q('Trong gạch không có miếng sắt kim loại để bị gỉ tiếp như cây đinh.', 'Bricks hold no metallic iron pieces left to rust further like a nail.'),
              q('Ít sắt trong đất đã chuyển thành oxide bền từ trong lò nung rồi.', 'The small amount of iron already became durable oxide inside the kiln.'),
              q('Gạch cứng nhờ các hạt đất dính chặt vào nhau khi nung, nên tường không mục.', 'Bricks stay hard because clay grains fused together in firing, so walls stay solid.')
            ],
            model: q('Em yên tâm nhé! Cây đinh mục vì sắt kim loại bị gỉ dần từng lớp. Còn trong gạch đỏ không có miếng sắt kim loại nào để gỉ tiếp; ít sắt trong đất đã thành oxide bền ngay trong lò rồi. Viên gạch cứng chắc nhờ các hạt đất dính chặt vào nhau nên tường nhà không mục như đinh đâu.',
              'Do not worry! A nail crumbles as metallic iron keeps rusting away. Red bricks have no metallic iron left to rust further; the little iron in clay already turned into durable oxide in the kiln. Bricks are hard because clay grains fused tightly, so our wall will not crumble.'),
            explain: q('Câu trả lời tốt nêu đủ ba ý: gạch không có sắt kim loại để gỉ tiếp; lượng ít sắt đã thành oxide bền từ trong lò; độ cứng của gạch do các hạt đất dính chặt khi nung nên tường không mục.',
              'A strong reply covers three points: bricks have no metallic iron to rust further, the small iron amount already became durable oxide in the kiln, and clay particles fused tightly make bricks hard.')
          }
        ],
        mission: q('Ở nhà (không đập, không nung): con tìm 6 món bằng đất nung quanh nhà (gạch, ngói, chậu cây, lu, nồi đất, tượng nhỏ); chỗ nào sẵn mẻ thì chỉ nhìn màu bên trong, đừng sờ vì cạnh bén. Kẻ bảng ghi tên món, màu mặt ngoài, màu chỗ mẻ, rồi viết 2 câu: món nào có thể nhiều sắt, và vì sao chỉ nhìn màu thì chưa chắc.',
          'At home (no breaking, no firing): find 6 fired-clay items around home (brick, tile, flower pot, jar, clay pot, figurine) and look at the inside colour only where already chipped, without touching because the edges are sharp. Make a table of item, outer colour and chipped colour, then write 2 sentences: which may have more iron, and why colour alone is not enough to be sure.')
      },
      review: {
        cards: [
          { id: 'c8gd-r1', front: q('Vì sao viên gạch đất sét xám nung xong lại đỏ dù không ai sơn?', 'Why does a grey clay brick turn red in the kiln without paint?'),
            back: q('Đất sét lẫn vài phần trăm hợp chất sắt; trong lò nóng có không khí, sắt gặp oxygen tạo chất mới iron(III) oxide (Fe₂O₃) màu đỏ nâu.', 'Clay holds a few percent iron compounds; in a hot aired kiln, iron joins oxygen to form new red-brown iron(III) oxide (Fe₂O₃).') },
          { id: 'c8gd-r2', front: q('Vì sao viên gạch mộc mềm lại trở nên cứng chắc sau khi nung?', 'Why does a soft raw brick become hard after firing?'),
            back: q('Khi nung nóng, nước trong đất sét bay đi và các hạt đất dính chặt vào nhau nên viên gạch cứng lại và hơi co nhỏ.', 'During firing, water evaporates from the clay and the clay particles bond tightly together, making the brick hard and slightly smaller.') },
          { id: 'c8gd-r3', front: q('Lượng oxide sắt trong đất liên hệ thế nào với màu gạch theo nguồn đã đọc?', 'How does iron oxide level in clay relate to brick colour in our source?'),
            back: q('Theo luận án Đại học Surrey (1984), đất dưới 1% oxide sắt thường nung ra trắng, còn từ 4 tới 5% trở lên thường ra đỏ (vẫn có ngoại lệ).', 'Per the 1984 Univ. of Surrey thesis, clay under 1% iron oxide usually fires white, while 4–5% or more usually fires red (with exceptions).') },
          { id: 'c8gd-r4', front: q('Vì sao ruột gạch đôi khi bị xám đen hoặc mặt gạch loang lổ khi xếp quá khít?', 'Why can a brick have a dark core or dark blotches when stacked too tightly?'),
            back: q('Khi tăng nhiệt quá nhanh hoặc xếp khít chắn gió, oxygen không vào kịp; carbon chưa cháy hết và sắt ở chỗ đó chưa tạo được Fe₂O₃ đỏ.', 'Fast heating or tight stacking blocks oxygen airflow, leaving carbon unburned and preventing iron there from forming red Fe₂O₃.') },
          { id: 'c8gd-r5', front: q('Cần giữ quy tắc an toàn nào khi đi gần lò gạch hoặc thấy gạch mới ra lò?', 'What safety rules matter around a brick kiln or fresh bricks?'),
            back: q('Lò gạch rất nóng, gạch mới ra nhìn nguội vẫn gây bỏng; chỉ đứng ngoài cùng người lớn, không tự nung đất ở nhà, không tự đập gạch.', 'Kilns are very hot and fresh bricks still burn; stay outside with an adult, never fire clay at home, and leave breaking bricks to adults.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
