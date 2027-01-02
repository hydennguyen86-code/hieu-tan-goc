/* c8-rainbow-pan — v1 (extension of Grade 8 Oxides: why a stainless-steel pan turns gold, purple and blue).
 * Nguồn đã đọc (2026-12-31):
 * - Hiệp hội Thép không gỉ Anh BSSA, bssa.org.uk/bssa_articles/heat-tint-temper-colours-on-stainless-steel-surface-heated-in-air/ [trích]:
 *   màu do lớp oxide dày dần; loại 304 chừng 290 °C vàng nhạt, 450 °C tím đậm, 540 °C xanh; không có một bảng màu đúng cho mọi trường hợp.
 * - Diễn đàn Thép không gỉ quốc tế, worldstainless.org/wp-content/uploads/2025/02/basic-facts-about-stainless-steel.pdf [trích]:
 *   ít nhất 10,5% chromium; chromium gặp oxygen tạo lớp oxide che thép; bị trầy thì tự tạo lại (chỉ dùng cho giải thích p3).
 * - Season Cookshop, seasoncookshop.co.uk/blogs/guidance-inspiration/why-does-stainless-steel-go-rainbow-coloured [trích]:
 *   vệt màu chỉ đổi vẻ ngoài, không đổi cách nấu; quệt giấm trắng rồi rửa nước ấm là hết; đừng dùng cọ kim loại.
 * - AN TOÀN: NHS, www.nhs.uk/conditions/burns-and-scalds/ [trích]: phỏng xả nước mát 20 phút.
 *   Sở Y tế bang Washington, doh.wa.gov/community-and-environment/contaminants/bleach-mixing-dangers [trích]: trộn giấm với nước tẩy sinh khí chlorine độc.
 *   Gọi 115 hoặc 113 (QĐ 1166/QĐ-TTg).
 * - Video (xác nhận 2027-01-02): Happy Home Chill (youtube.com/watch?v=xrOfSK_OaH8); Wait, Why? (youtube.com/watch?v=nou8stdJAd0).
 * Quy ước: mọi số đo trong câu hỏi, bảng so sánh, trò chơi và nhân vật đều là giả sử (ghi rõ trên màn hình), trừ hai nhóm số thật có nguồn. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-rainbow-pan/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, oval = D.oval,
    steelPot = D.steelPot, panBottom = D.panBottom, oxideStrip = D.oxideStrip,
    o2Pair = D.o2Pair, crDot = D.crDot, vinegarBottle = D.vinegarBottle, flameDrop = D.flameDrop,
    checkMark = D.checkMark;
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', SILVER = '#cbd5e1',
    STEEL = '#94a3b8', GOLD = '#facc15', PURPLE = '#7e22ce', BLUE = '#2563eb',
    SURF = '#0284c7', GREEN = '#15803d', RED = '#dc2626', ORANGE = '#ea580c', GREY = '#cbd5e1';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg|cm²|°C|%|phút|lượt|vết|món|cái|miếng|mức|câu|vòng|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg|cm²|°C|%|minutes?|min|wipes?|scratches|items?|pots?|pieces?|levels?|cases?|rings?|times?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function put(right, wrong, pos) {
    var out = wrong.slice();
    out.splice(pos, 0, right);
    return out;
  }

  /* ---------- Lesson figures (Rule 91) ---------- */
  var figHook = card(
    lab(200, 26, 'đáy nồi inox ngả màu', 'rainbow marks on steel pan', BLUE) +
    panBottom(126, 122, 52, true) +
    S.arrow(196, 122, 236, 122, LINE, 3.6) +
    vinegarBottle(204, 62, 0.72) +
    panBottom(304, 122, 46, false) +
    lab(200, 224, 'màu ở đâu ra?', 'where do colours come from?', RED),
    256
  );

  var figThinShield = card(
    lab(200, 26, 'lớp oxide trong, rất mỏng', 'thin clear oxide shield', BLUE) +
    o2Pair(116, 66, 6) + o2Pair(200, 62, 6) + o2Pair(284, 66, 6) +
    S.arrow(200, 76, 200, 96, LINE, 2.8) +
    oxideStrip(60, 102, 280, 14, 52) +
    crDot(112, 142, 7) + crDot(172, 146, 7) + crDot(232, 140, 7) + crDot(288, 146, 7) +
    lab(200, 220, '4Cr + 3O₂ → 2Cr₂O₃', '4Cr + 3O₂ → 2Cr₂O₃', INK),
    256
  );

  var figThickHeat = card(
    lab(200, 26, 'nung nóng: oxide dày thêm', 'heated: thicker oxide', ORANGE) +
    o2Pair(116, 64, 5) + o2Pair(284, 64, 5) +
    oxideStrip(60, 78, 280, 36, 38) +
    crDot(120, 134, 6) + crDot(200, 134, 6) + crDot(280, 134, 6) +
    flameDrop(130, 174, 0.9) + flameDrop(200, 174, 1.0) + flameDrop(270, 174, 0.9) +
    lab(200, 224, 'dày tới đâu, ra màu tới đó', 'thicker layer shifts colour', BLUE),
    256
  );

  var figLightBounce = card(
    lab(200, 26, 'ánh sáng dội từ hai mặt', 'light bounces off two faces', BLUE) +
    oxideStrip(54, 114, 292, 34, 34) +
    path('M96,62 L156,114 L216,62', GOLD, 3.6, ' stroke-linecap="round"') +
    path('M136,62 L212,148 L286,62', PURPLE, 3.6, ' stroke-linecap="round"') +
    dot(266, 78, 7, BLUE) +
    lab(200, 222, 'hai tia trộn nhau ra màu', 'two rays mix into colour', INK),
    256
  );

  var figVinegarThin = card(
    lab(200, 26, 'giấm làm lớp dày mỏng lại', 'vinegar thins the extra layer', GREEN) +
    oxideStrip(28, 86, 136, 34, 36) +
    vinegarBottle(186, 52, 0.8) +
    S.arrow(172, 124, 226, 124, GREEN, 3.8) +
    oxideStrip(236, 108, 136, 12, 36) +
    lab(200, 222, 'hết dày thì hết màu', 'less thickness, colour gone', BLUE),
    256
  );

  var figNotBroken = card(
    lab(200, 26, 'chỉ đổi vẻ ngoài bề mặt', 'only the surface look changes', BLUE) +
    steelPot(116, 120, 1.05) +
    S.arrow(184, 120, 220, 120, LINE, 3.4) +
    steelPot(288, 120, 1.05) +
    checkMark(354, 72) +
    lab(200, 222, 'nồi inox vẫn bền, không hư', 'pan stays sound, not ruined', GREEN),
    256
  );

  /* figRealNum: exact layout box1 y=62 h=58 text y=86; box2 y=132 h=58 text y=154; height 208 */
  var figRealNum = card(
    lab(200, 34, 'hai nhóm số thật có nguồn', 'two sourced facts', INK) +
    rect(18, 62, 364, 58, '#ffffff', SURF, 2, 10) +
    lab(200, 86, '290→540 °C: vàng→xanh', '290–540 °C: gold→blue', BLUE) +
    rect(18, 132, 364, 58, '#ffffff', ORANGE, 2, 10) +
    lab(200, 154, 'inox: 10,5% chromium', 'steel: 10.5% chromium up', ORANGE),
    208
  );

  var figSummary = card(
    panBottom(98, 96, 44, true) +
    path('M200,16 V164', GREY, 2) +
    vinegarBottle(222, 64, 0.72) +
    panBottom(316, 96, 44, false) +
    checkMark(366, 34) +
    lab(100, 184, 'nung nóng quá', 'overheated pan', ORANGE) +
    lab(300, 184, 'quệt giấm', 'vinegar wipe', GREEN) +
    lab(100, 244, 'oxide dày', 'thick oxide', RED) +
    lab(300, 244, 'mỏng lại, hết', 'thinner, clear', BLUE),
    292
  );

  /* ---------- Question figures — neutral, single '?' at end, no leaked answers ---------- */
  var figC1 = card(
    lab(200, 26, 'đáy chảo lên màu từng vòng', 'pan bottom with colour rings', BLUE) +
    panBottom(200, 120, 58, true) +
    lab(200, 222, 'vì sao mỗi vòng một màu?', 'why does each ring differ?', RED),
    256
  );

  var figC2 = card(
    lab(200, 26, 'kiểm riêng ảnh hưởng độ nóng', 'test effect of heat alone', BLUE) +
    rect(34, 70, 74, 84, '#f8fafc', SLATE, 2, 8) + flameDrop(71, 130, 0.7) + rect(52, 92, 38, 12, SILVER, LINE, 1.4, 2) +
    rect(120, 70, 74, 84, '#f8fafc', SLATE, 2, 8) + flameDrop(157, 130, 0.9) + rect(138, 92, 38, 12, SILVER, LINE, 1.4, 2) +
    rect(206, 70, 74, 84, '#f8fafc', SLATE, 2, 8) + flameDrop(243, 130, 1.1) + rect(224, 92, 38, 12, SILVER, LINE, 1.4, 2) +
    rect(292, 70, 74, 84, '#f8fafc', SLATE, 2, 8) + flameDrop(329, 130, 1.3) + rect(310, 92, 38, 12, SILVER, LINE, 1.4, 2) +
    lab(200, 220, 'cách thử nào chắc nhất?', 'which test is surest?', RED),
    256
  );

  var figP1 = card(
    lab(200, 26, 'oxide kim loại + acid', 'metal oxide + acid', BLUE) +
    rect(36, 74, 126, 86, '#f8fafc', SLATE, 2, 10) + oxideStrip(54, 104, 90, 20, 26) +
    S.arrow(172, 118, 226, 118, LINE, 3.4) +
    rect(236, 74, 128, 86, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="5 4"') +
    same(300, 126, '?', RED, 34) +
    lab(200, 220, 'chất nào giống lớp màu này?', 'which matches this layer?', RED),
    256
  );

  var figP2 = card(
    lab(200, 26, 'chùi giấm xong còn chromium?', 'chromium left after vinegar?', RED) +
    vinegarBottle(86, 84, 0.95) +
    S.arrow(136, 114, 182, 114, LINE, 3.2) +
    steelPot(266, 114, 1.1) +
    lab(200, 220, 'bạn Vy nhầm ở đâu?', 'where is Vy wrong?', RED),
    256
  );

  var figP3 = card(
    lab(200, 26, 'rửa sạch, lau khô, để kệ', 'washed, dried, on shelf', BLUE) +
    o2Pair(120, 68, 6) + o2Pair(280, 68, 6) +
    steelPot(200, 128, 1.15) +
    lab(200, 220, 'lớp oxide sẽ ra sao?', 'what happens to the oxide?', RED),
    256
  );

  /* figP4: MUST NOT contain 76, 52, 232, 304 */
  var figP4 = card(
    lab(200, 26, 'số liệu giả sử', 'assumed numbers', BLUE) +
    lab(104, 88, 'thêm 24 mg O₂', 'adds 24 mg O₂', RED) +
    lab(296, 88, 'mẫu 96 mg O₂', 'per 96 mg O₂', RED) +
    lab(200, 154, 'gắn với 208 mg Cr', 'joins 208 mg Cr', PURPLE) +
    lab(200, 222, 'Cr₂O₃ nặng bao nhiêu mg?', 'how many mg of Cr₂O₃?', RED),
    256
  );

  /* figP5: 5 empty numbered boxes only */
  var figP5 = card(
    rect(14, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(41, 102, '1', BLUE, 26) +
    S.arrow(72, 93, 88, 93, LINE, 3) +
    rect(92, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(119, 102, '2', BLUE, 26) +
    S.arrow(150, 93, 166, 93, LINE, 3) +
    rect(170, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(197, 102, '3', BLUE, 26) +
    S.arrow(228, 93, 244, 93, LINE, 3) +
    rect(248, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(275, 102, '4', BLUE, 26) +
    S.arrow(306, 93, 322, 93, LINE, 3) +
    rect(326, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(353, 102, '5', BLUE, 26),
    190
  );

  /* figP6: neutral 4-row table, header "Cách nào hợp cả hai mức?" */
  var P6_ROWS = [
    ['A', '4', '37'],
    ['B', '61', '2'],
    ['C', '9', '5'],
    ['D', '35', '18']
  ];
  var figP6 = card(
    lab(200, 28, 'Cách nào hợp cả hai mức?', 'Which fits both limits?', BLUE) +
    lab(62, 74, 'Cách', 'Way', SLATE) +
    lab(194, 74, 'Màu (%)', 'Hue (%)', SLATE) +
    lab(326, 74, 'Xước', 'Marks', SLATE) +
    P6_ROWS.map(function (r, idx) {
      var y = 104 + idx * 52;
      return rect(16, y, 368, 44, '#ffffff', '#94a3b8', 2, 8,
        ' class="trow" data-way="' + r[0] + '" data-hue="' + r[1] + '" data-marks="' + r[2] + '"') +
        same(62, y + 30, r[0], INK, 22) +
        same(194, y + 30, r[1], BLUE, 22) +
        same(326, y + 30, r[2], BLUE, 22);
    }).join(''),
    324
  );

  var figA1 = card(
    lab(200, 26, 'nồi chưa lên bếp vẫn loang', 'unheated pots still tinted', RED) +
    steelPot(120, 126, 0.95) +
    steelPot(276, 126, 0.95) +
    dot(120, 128, 10, GOLD) + dot(276, 128, 10, PURPLE) +
    lab(200, 220, 'nghi gì và kiểm thế nào?', 'what to suspect and test?', RED),
    256
  );

  var figA2 = card(
    lab(200, 26, 'so giấm với nước lã', 'compare vinegar vs water', BLUE) +
    rect(26, 68, 152, 98, '#ffffff', SLATE, 2, 8) +
    vinegarBottle(50, 88, 0.85) +
    rect(96, 104, 66, 22, SILVER, LINE, 1.6, 3) +
    rect(222, 68, 152, 98, '#ffffff', SLATE, 2, 8) +
    rect(246, 98, 26, 40, '#e0f2fe', LINE, 1.6, 4) +
    rect(290, 104, 66, 22, SILVER, LINE, 1.6, 3) +
    lab(102, 214, '3 miếng giấm', '3 vinegar', INK) +
    lab(298, 214, '3 nước lã?', '3 water?', RED),
    256
  );

  /* figA3: strictly neutral grey/slate/white — NO child near stove, NO hand on hot pot */
  var figA3 = card(
    lab(200, 26, 'em rủ đun nồi không', 'sibling wants to heat dry pot', INK) +
    rect(112, 62, 176, 110, '#ffffff', '#475569', 2.4, 12) +
    rect(152, 92, 96, 48, '#cbd5e1', '#334155', 2, 6) +
    path('M152,104 Q138,112 152,120 M248,104 Q262,112 248,120', '#334155', 2.6) +
    lab(200, 220, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    256
  );

  var altThin = q('Lớp oxide trong suốt rất mỏng nằm trên lớp thép có các chấm chromium tím đậm, phía trên có phân tử oxygen đỏ.', 'Very thin clear oxide layer on grey steel with dark-purple chromium dots and red oxygen pairs above.');
  var altThick = q('Lớp oxide dày hơn nằm trên thép xám, bên dưới có ngọn lửa xanh và phía trên có oxygen đỏ.', 'Thicker oxide layer on grey steel with blue flames below and red oxygen pairs above.');
  var altVinegar = q('Bên trái lớp oxide dày; chai giấm màu vàng nhạt ở giữa; bên phải lớp oxide mỏng lại.', 'Left: thick oxide layer; middle: pale-yellow vinegar bottle; right: thinner oxide layer.');

  function mc(id, kind, prompt, options, explain, figure) {
    var o = {
      id: id, type: 'mcq', kind: kind, prompt: prompt,
      options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }),
      explain: explain
    };
    if (figure) o.figure = figure;
    return o;
  }

  /* ---------- Questions (11 total: c1, c2, p1..p6, a1..a3) ---------- */
  var Q_C1 = mc('c8cp-c1', 'explain',
    q('Giả sử đáy một cái chảo inox lên màu từng vòng: giữa xanh tím, ngoài vàng rơm, sát mép trắng bạc. Vì sao mỗi vòng một màu?',
      'Suppose a steel pan bottom forms rings: blue-purple at the centre, straw gold outside, silver at the rim. Why does each ring differ?'),
    put(
      [q('Giữa nóng nhất nên lớp oxide dày nhất, ra mép nguội dần nên lớp oxide mỏng dần.', 'The centre gets hottest so its oxide is thickest, tapering thinner toward the cooler rim.'),
        q('Độ dày lớp oxide đổi theo mức nóng ở từng vùng, nên ánh sáng dội lại cho ra màu khác nhau.', 'Oxide thickness follows the heat across the bottom, shifting the colour at each ring.'), true],
      [
        [q('Hãng đúc phần giữa chảo bằng một kim loại khác với vành ngoài.', 'The maker cast the centre from a different metal than the rim.'),
          q('Nếu là hai kim loại khác nhau thì quệt giấm có hết màu được không?', 'If these were two different metals, could vinegar clear the colour?')],
        [q('Khói bếp bám vào chính giữa đáy chảo nhiều hơn nên chỗ đó sậm màu xanh tím hơn ngoài mép.', 'Kitchen smoke sticks more to the centre of the pan, making it darker blue-purple than the rim.'),
          q('Khói bếp bám thì thường có màu gì?', 'What colour does kitchen soot usually leave?')],
        [q('Nước rửa chén đọng lại ở chính giữa đáy chảo rồi khô thành các vòng vàng, tím, xanh.', 'Dish soap pooled in the middle of the pan and dried into gold, purple, and blue rings.'),
          q('Nếu là cặn nước rửa chén thì chùi xà bông có ra không?', 'If it were dish soap residue, would washing remove it?')]
      ], 2),
    q('Phần giữa đáy chảo nhận nhiệt mạnh nhất nên lớp oxide dày nhất (xanh tím); càng ra mép càng nguội hơn nên lớp oxide mỏng dần (vàng rơm rồi trắng bạc).',
      'The centre gets hottest so the oxide grows thickest (blue-purple); toward the cooler rim the oxide stays thinner (straw gold, then plain silver).'),
    { svg: figC1, alt: q('Đáy chảo tròn màu bạc có các vòng màu xanh dương ở giữa, tím rồi vàng rơm ra ngoài.', 'Round silver pan bottom with blue at the centre, purple around it, and straw gold outside.') });

  var Q_C2 = mc('c8cp-c2', 'real-world',
    q('Giả sử muốn biết riêng ĐỘ NÓNG có làm lớp oxide dày thêm không. Cách thử nào chắc nhất?',
      'Suppose a lab wants to check only whether HEAT makes the oxide layer thicker. Which test is surest?'),
    put(
      [q('Nung ở 4 mức nóng trong lò phòng thử nghiệm, mỗi mức 3 miếng cùng loại inox, cùng 20 phút, đo độ dày bằng máy.', 'Heat at 4 lab furnace levels, 3 matching steel pieces each, 20 minutes each, measuring thickness by meter.'),
        q('Giữ nguyên loại thép và thời gian, lặp 3 miếng mỗi mức và đo bằng máy giúp tách riêng tác động của độ nóng.', 'Fixing steel grade and time across 3 pieces per level with a meter isolates heat cleanly.'), true],
      [
        [q('Nung ở 4 mức nóng khác nhau trong lò phòng thử nghiệm, nhưng mỗi mức lại nung một thời gian khác nhau.', 'Heat at 4 furnace levels, but keep each level in the furnace for a different length of time.'),
          q('Thời gian nung cũng khác thì lớp oxide dày lên là do đâu?', 'If the heating time differs too, what made the oxide thicker?')],
        [q('Giữ nguyên 1 mức nóng duy nhất trong 20 phút, rồi thử cùng lúc trên 4 loại thép khác nhau.', 'Keep 1 single furnace heat for 20 minutes and test 4 different kinds of steel at once.'),
          q('Cách này đổi thứ gì? Đề muốn biết về thứ gì?', 'What does this test change? What does the question ask about?')],
        [q('Nung ở 4 mức nóng khác nhau, mỗi mức chỉ 1 miếng inox rồi nhìn màu bằng mắt thường để đoán độ dày.', 'Heat at 4 furnace levels, using just 1 steel piece per level, and guess thickness by eye from colour.'),
          q('Nhìn bằng mắt có biết lớp oxide dày bao nhiêu không? Một miếng có đủ chắc không?', 'Can your eyes measure oxide thickness? Is one piece enough?')]
      ], 0),
    q('Muốn biết riêng tác động của độ nóng, phải giữ nguyên loại inox và thời gian 20 phút, chỉ đổi 4 mức nóng, lặp 3 miếng mỗi mức và đo độ dày bằng máy.',
      'To test heat alone, keep steel grade and 20 minutes fixed, vary only 4 heat levels with 3 pieces each, and measure thickness with a meter.'),
    { svg: figC2, alt: q('Bốn lò thử nghiệm có miếng thép bạc bên trong với ngọn lửa xanh lớn dần từ trái sang phải.', 'Four lab chambers holding silver steel pieces above blue flames growing from left to right.') });

  var Q_P1 = mc('c8cp-p1', 'connect',
    q('Nối với bài Oxide. Chất nào cũng là oxide kim loại tan được trong acid giống lớp màu trên đáy nồi?',
      'Link to Oxides. Which substance is also a metal oxide that dissolves in acid like the coloured layer on the pan?'),
    put(
      [q('Lớp copper(II) oxide màu đen phủ trên dây đồng đã hơ qua lửa.', 'The black copper(II) oxide layer on a copper wire heated in a flame.'),
        q('Copper(II) oxide là oxide kim loại nên phản ứng được với acid giống lớp oxide trên inox.', 'Copper(II) oxide is a metal oxide that reacts with acid, just like the oxide layer on steel.'), true],
      [
        [q('Những hạt đường trắng dùng để pha nước chanh hằng ngày.', 'White sugar crystals used to sweeten drinks every day.'),
          q('Trong đường có nguyên tố kim loại nào không?', 'Does sugar contain any metal element?')],
        [q('Khí carbon dioxide sủi bọt khi mở nắp chai nước ngọt.', 'Carbon dioxide gas bubbling out when a fizzy bottle is opened.'),
          q('Carbon là kim loại hay phi kim?', 'Is carbon a metal or a non-metal?')],
        [q('Những hạt muối ăn màu trắng mà nhà nào cũng dùng để nêm nếm thức ăn.', 'White table salt grains that every family uses for seasoning food in the kitchen.'),
          q('Muối ăn gồm những nguyên tố nào? Có oxygen không?', 'Which elements make up table salt? Is oxygen one of them?')]
      ], 1),
    q('Lớp màu đen trên dây đồng hơ lửa là copper(II) oxide (CuO), một oxide kim loại tác dụng được với acid giống lớp oxide trên đáy nồi inox.',
      'The black coating on heated copper wire is copper(II) oxide (CuO), a metal oxide that reacts with acid just like the steel pan’s oxide layer.'),
    { svg: figP1, alt: q('Lớp oxide trên thép ở bên trái, mũi tên chỉ sang khung trống có dấu hỏi ở bên phải.', 'Oxide layer on steel on the left, arrow pointing to an empty question-mark box on the right.') });

  var Q_P2 = mc('c8cp-p2', 'find-error',
    q('Bạn Vy nói: "Chùi giấm hết màu là giấm đã ăn hết chromium, nồi từ nay thành sắt thường". Bạn Vy nhầm ở đâu?',
      'Vy says: "Wiping the colour off with vinegar eats away all the chromium, turning the pot into plain iron." Where is Vy wrong?'),
    put(
      [q('Giấm chỉ làm lớp oxide dày thêm mỏng lại; chromium nằm khắp trong thép nên vẫn còn.', 'Vinegar only thins the extra oxide layer; chromium is mixed throughout the steel so it remains.'),
        q('Chromium là thành phần hợp kim trong toàn bộ thân nồi, không chỉ nằm ở lớp bề mặt.', 'Chromium is alloyed throughout the whole steel body, not only on the surface.'), true],
      [
        [q('Giấm không tác dụng với lớp oxide nào cả mà chỉ rửa trôi lớp dầu mỡ bám trên đáy nồi.', 'Vinegar never reacts with oxides; it only washes away cooking oil stuck on the pan bottom.'),
          q('Nếu chỉ là dầu mỡ thì nước rửa chén có chùi ra không?', 'If it were only grease, would dish soap remove it?')],
        [q('Chromium đã tan hết vào giấm nhưng sắt trong nồi tự biến thành chromium mới thay thế.', 'All the chromium dissolved into vinegar, yet iron inside the pot turns into new chromium.'),
          q('Phản ứng hoá học có đổi nguyên tố này thành nguyên tố khác không?', 'Can a chemical reaction turn one element into another?')],
        [q('Giấm chỉ lấy phần sắt ngoài, còn giữ nguyên lớp màu cầu vồng.', 'Vinegar removes only the outer iron and leaves the rainbow layer.'),
          q('Quệt giấm xong thì lớp màu còn hay mất?', 'After the vinegar wipe, is the colour there or gone?')]
      ], 3),
    q('Giấm chỉ tác dụng làm mỏng lại lớp oxide dày thêm trên mặt nồi. Chromium được trộn đều khắp hợp kim thép nên vẫn còn nguyên trong thân nồi.',
      'Vinegar only thins the extra surface oxide layer. Chromium is mixed throughout the stainless-steel alloy, so it is still there.'),
    { svg: figP2, alt: q('Chai giấm vàng nhạt có mũi tên chỉ sang chiếc nồi inox màu bạc hai quai.', 'Pale-yellow vinegar bottle with an arrow pointing to a silver two-handled steel pot.') });

  var Q_P3 = mc('c8cp-p3', 'what-if',
    q('Giả sử chùi sạch màu xong, rửa lại, lau khô rồi để nồi trên kệ. Lớp oxide che nồi sẽ ra sao?',
      'Suppose the colour is wiped off, the pot is rinsed, dried, and placed on a shelf. What happens to its protective oxide layer?'),
    put(
      [q('Chromium gặp oxygen trong không khí tự tạo lại lớp mỏng trong suốt, nồi vẫn trắng bạc và khó gỉ.', 'Chromium meets air oxygen to reform a thin clear layer, keeping it silver.'),
        q('Chromium trên mặt thép lập tức kết hợp với oxygen tạo lại lớp màng che mỏng không nhìn thấy màu.', 'Chromium on the surface reacts with air oxygen to rebuild the invisible protective film.'), true],
      [
        [q('Đáy nồi không còn lớp oxide nào nữa nên chỉ sau vài giờ để khô sẽ gỉ đỏ loang lổ.', 'The pan has no oxide layer left, so within hours on a dry shelf it rusts bright red.'),
          q('Chromium trên mặt thép gặp không khí thì làm gì?', 'What does chromium on the surface do when it meets air?')],
        [q('Lớp oxide trên kệ mát tự dày thêm mãi cho tới khi đáy nồi lại chuyển sang xanh dương.', 'On the cool shelf the oxide keeps thickening until the pan bottom turns deep blue again.'),
          q('Lớp oxide muốn dày tới mức ra màu thì cần gì?', 'What does the oxide need to grow thick enough for colour?')],
        [q('Giấm còn bám lại sẽ ăn thủng đáy nồi dù đã rửa sạch bằng nước và lau khô.', 'Leftover vinegar eats holes through the bottom even after rinsing with water and drying.'),
          q('Rửa sạch, lau khô rồi thì còn acid trên nồi không?', 'After rinsing and drying, is any acid left on the pot?')]
      ], 0),
    q('Chromium trên bề mặt inox gặp oxygen trong không khí tự tạo lại lớp oxide rất mỏng, trong suốt. Nhờ vậy đáy nồi vẫn trắng bạc và tiếp tục khó gỉ.',
      'Chromium on the surface reacts with oxygen in the air to reform the very thin clear oxide layer, keeping the pan silver and rust-resistant.'),
    { svg: figP3, alt: q('Chiếc nồi inox bạc đặt yên, phía trên có các cặp chấm đỏ tượng trưng cho oxygen trong không khí.', 'Silver steel pot resting below pairs of red dots representing oxygen in the air.') });

  var Q_P4 = {
    id: 'c8cp-p4', type: 'numeric', kind: 'compute',
    prompt: q('Giả sử phòng thử nghiệm nung một tấm thép nặng thêm 24 mg, do oxygen gắn vô chromium thành Cr₂O₃. Cứ 96 mg oxygen gắn với 208 mg chromium. Lớp Cr₂O₃ mới nặng bao nhiêu mg?',
      'Suppose a lab heats a steel plate until it gains 24 mg as oxygen joins chromium to form Cr₂O₃. Every 96 mg of oxygen joins 208 mg of chromium. How many mg does the new Cr₂O₃ weigh?'),
    figure: { svg: figP4, alt: q('Dữ kiện giả sử: thêm 24 mg O₂; cứ 96 mg O₂ gắn với 208 mg Cr; hỏi khối lượng Cr₂O₃.', 'Assumed data: adds 24 mg O₂; every 96 mg O₂ joins 208 mg Cr; asks mass of Cr₂O₃.') },
    answer: 76, tolerance: 0, unit: q('mg', 'mg'),
    commonErrors: [
      { value: 52, feedback: q('Số này là của nguyên tố nào? Cr₂O₃ gồm mấy nguyên tố?', 'Which element is this the mass of? How many elements are in Cr₂O₃?') },
      { value: 232, feedback: q('Lượng chromium con dùng đi với bao nhiêu oxygen? Tấm thép thêm bao nhiêu?', 'How much oxygen goes with the chromium you used? How much did the plate gain?') },
      { value: 304, feedback: q('Số này ứng với lượng oxygen nào? Tấm thép có thêm chừng đó không?', 'Which oxygen amount does this match? Did the plate gain that much?') }
    ],
    wrongFeedback: q('Con đã để ý lượng oxygen ở tấm thép khác lượng oxygen trong tỉ lệ đề cho chưa?', 'Did you notice the plate’s oxygen differs from the oxygen in the given ratio?'),
    hint: q('Ít oxygen hơn thì chromium gắn theo nhiều hay ít hơn? Lớp oxide gồm những gì?', 'With less oxygen, does more or less chromium join? What is the oxide layer made of?'),
    explain: q('Tỉ lệ oxygen là 24 : 96 = 0,25. Lượng chromium gắn vào là 0,25 × 208 = 52 mg. Khối lượng Cr₂O₃ mới sinh ra là 52 + 24 = 76 mg.',
      'The oxygen fraction is 24 ÷ 96 = 0.25. Matching chromium is 0.25 × 208 = 52 mg. New Cr₂O₃ mass is 52 + 24 = 76 mg.')
  };

  var Q_P5 = {
    id: 'c8cp-p5', type: 'order', kind: 'explain',
    prompt: q('Hãy xếp 5 chặng sau theo đúng thứ tự xảy ra từ lúc đáy nồi quá nóng cho tới khi quệt giấm mất màu.',
      'Put these 5 stages in order from when the pan bottom overheats until wiping with vinegar clears the colour.'),
    figure: { svg: figP5, alt: q('Năm ô số trống từ 1 tới 5 nối bằng mũi tên.', 'Five empty numbered boxes from 1 to 5 linked by arrows.') },
    items: [
      { text: q('Đáy nồi nóng lên quá mức', 'The pan bottom overheats') },
      { text: q('Oxygen phản ứng với kim loại nhiều hơn', 'Oxygen reacts with more metal') },
      { text: q('Lớp oxide dày thêm', 'The oxide layer grows thicker') },
      { text: q('Mắt thấy đáy nồi ngả vàng, tím, xanh', 'The pan bottom looks gold, purple, and blue') },
      { text: q('Nồi nguội, quệt giấm, màu mất', 'The pan cools, vinegar wipes it, colour fades') }
    ],
    wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
    hint: q('Với mỗi chặng, chuyện gì phải có trước thì chặng đó mới xảy ra được?', 'For each step, what must already have happened before it can occur?'),
    explain: q('Đáy nồi nóng quá mức khiến oxygen phản ứng với kim loại nhiều hơn, lớp oxide dày thêm nên mắt thấy màu; sau khi nồi nguội, quệt giấm làm lớp đó mỏng lại và hết màu.',
      'Overheating makes oxygen react with more metal so the oxide thickens and shows colour; once cool, wiping with vinegar thins it and clears the colour.')
  };

  var Q_P6 = mc('c8cp-p6', 'real-world',
    q('Giả sử bảng so 4 cách chùi (màu còn 4 tới 61%; xước 2 tới 37 vết). Quán ăn cần màu còn nhiều nhất 15% và nhiều nhất 10 vết xước mỗi cm². Chọn cách nào?',
      'Suppose a table compares 4 cleaning ways (hue left 4 to 61%; marks 2 to 37). A diner needs at most 15% hue left and at most 10 scratches per cm². Which way fits?'),
    put(
      [q('Cách C: màu còn 9% (không quá 15%) và xước 5 vết (không quá 10).', 'Way C: just 9% hue left, within 15%, and 5 scratches per cm², within the limit of 10.'),
        q('Cách C là cách duy nhất vừa xoá sạch màu đạt mức vừa ít làm xước bề mặt inox.', 'Way C is the only method meeting both the colour-removal and low-scratch limits.'), true],
      [
        [q('Cách A, vì màu chỉ còn 4%, sạch vết màu nhất trong cả bốn cách.', 'Way A, because only 4% hue remains, the cleanest colour removal of all four.'),
          q('Cột màu thì đạt, còn cột xước thì sao?', 'The hue column passes, but what about scratches?')],
        [q('Cách B, vì chỉ có 2 vết xước mỗi cm², giữ đáy nồi mịn nhất bảng.', 'Way B, because only 2 scratches per cm² keeps the steel surface smoothest.'),
          q('Cột xước thì đạt, còn cột màu thì sao?', 'The scratch column passes, but what about hue?')],
        [q('Cách D, vì cả 35% màu còn lại lẫn 18 vết xước đều nằm ở khoảng giữa bảng.', 'Way D, because both 35% hue left and 18 scratches sit near the middle of the table.'),
          q('Đặt từng số của cách D cạnh mức cần có, số nào đạt?', 'Put each Way D number beside its limit. Which one passes?')]
      ], 2),
    q('Cách A xước quá nhiều, cách B còn quá nhiều màu, cách D hỏng cả hai. Chỉ cách C đạt: màu còn 9%, dưới mức 15%, và 5 vết xước, dưới mức 10.', 'Way A scratches too much, B leaves too much hue, and D fails both. Only C passes: 9% hue is under 15% and 5 scratches is under 10.'),
    { svg: figP6, alt: q('Bảng bốn cách chùi A, B, C, D với cột phần trăm màu còn lại và cột số vết xước.', 'Table of four cleaning ways A, B, C, D with remaining hue percent and scratch counts.') });

  var Q_A1 = mc('c8cp-a1', 'real-world',
    q('Giả sử nồi của dì rửa xong để kệ, chưa lên bếp, sáng ra vẫn loang màu. Nồi và nước rửa cũ; nhà mới đổi sang nước giếng khoan và để tự khô. Nghi gì và kiểm sao?',
      'Suppose Aunt’s washed pots sit unheated on a shelf yet show colour marks by morning. Pots and soap are unchanged; only well water and air-drying are new. What to suspect and test?'),
    put(
      [q('Nghi nước giếng để lại màng khoáng; rửa 6 nồi, 3 nồi lau khô liền, 3 nồi để tự khô rồi so.', 'Suspect well water leaves mineral film; wash 6 pots, wipe 3 dry, air-dry 3, compare.'),
        q('Tách riêng việc lau khô ngay và để tự khô trên hai nhóm lặp lại giúp kiểm đúng nguyên nhân.', 'Comparing immediate towel-drying against air-drying across 3 pots per group tests the cause fairly.'), true],
      [
        [q('Nghi nước rửa chén còn sót; rửa 6 nồi, 3 nồi xả thật kĩ, 3 nồi xả sơ, cùng lau khô rồi so', 'Suspect leftover dish soap; wash 6 pots, rinse 3 well and 3 briefly, wipe all dry, then compare'),
          q('Nước rửa chén nhà dì có vừa đổi không?', 'Did the dish soap just change?')],
        [q('Nghi hơi nóng trong bếp làm oxide dày lên; để 3 nồi khô trên kệ bếp, 3 nồi khô ở phòng khác một đêm', 'Suspect kitchen warmth thickened the oxide; leave 3 dry pots on the kitchen shelf and 3 in another room'),
          q('Kệ bếp có nóng tới mức làm oxide dày lên ra màu không?', 'Is a kitchen shelf hot enough to grow a coloured oxide?')],
        [q('Nghi miếng cọ làm xước đáy nồi; cọ 3 nồi bằng cọ cứng, 3 nồi bằng khăn mềm rồi so', 'Suspect the scrubber scratched the pots; scrub 3 with a hard pad, 3 with soft cloth, compare'),
          q('Vết xước thì thành đường nhỏ hay thành vệt màu loang?', 'Do scratches look like fine lines or spreading colour marks?')]
      ], 1),
    q('Nồi chưa lên bếp mà chỉ đổi sang nước giếng khoan và để tự khô, nên dễ nghi màng khoáng mỏng đọng lại khi nước bay hơi. Rửa 6 nồi giống nhau (3 lau khô liền, 3 tự khô) sẽ kiểm rõ.',
      'Since the pots were never heated and only well water plus air-drying changed, a thin mineral film is likely. Washing 6 matching pots (3 dried at once, 3 air-dried) checks it cleanly.'),
    { svg: figA1, alt: q('Hai chiếc nồi inox đặt trên kệ chưa qua bếp nhưng vẫn có vệt màu vàng và tím.', 'Two steel pots sitting unheated on a shelf yet showing gold and purple marks.') });

  var Q_A2 = mc('c8cp-a2', 'real-world',
    q('Giả sử muốn biết giấm có xoá màu trên inox tốt hơn nước lã không. Cách so nào công bằng nhất?',
      'Suppose a test checks whether vinegar clears rainbow marks on steel better than plain water. Which comparison is fairest?'),
    put(
      [q('6 miếng inox lên màu như nhau: 3 lau giấm, 3 lau nước lã, cùng khăn, 20 lượt, máy đo màu.', '6 matching tinted steel pieces: 3 vinegar, 3 water, same cloth, 20 wipes, meter-read.'),
        q('Hai nhóm lặp lại 3 miếng, cùng khăn và cùng số lượt lau giúp so công bằng riêng giấm với nước lã.', 'Repeating 3 pieces per group with the same cloth and wipe count isolates vinegar versus water fairly.'), true],
      [
        [q('Lau 1 miếng bằng giấm với khăn mềm 20 lượt, còn 1 miếng khác lau bằng nước lã với miếng cọ kim loại.', 'Wipe 1 piece with vinegar and a soft cloth for 20 wipes, and 1 piece with water and a metal scourer.'),
          q('Hai miếng khác nhau mấy thứ? Sạch hơn là nhờ thứ nào?', 'How many things differ here? Which one did the cleaning?')],
        [q('Lau cả 6 miếng inox lên màu bằng giấm trắng 20 lượt rồi đo màu.', 'Wipe all 6 tinted steel pieces with vinegar 20 times and measure.'),
          q('Miếng nào lau nước lã để so?', 'Which piece was wiped with water to compare?')],
        [q('Chọn 1 miếng màu vàng nhạt lau giấm 20 lượt, so với 1 miếng màu xanh đậm lau nước lã đúng 5 lượt.', 'Wipe 1 pale-gold piece with vinegar 20 times, versus 1 deep-blue piece with water just 5 times.'),
          q('Màu ban đầu và số lượt lau có giống nhau không?', 'Are the starting colour and number of wipes the same?')]
      ], 3),
    q('Phép so công bằng cần 6 miếng inox cùng loại, lên màu như nhau (3 miếng giấm, 3 miếng nước lã), giữ nguyên loại khăn, số 20 lượt lau và đo màu còn lại bằng máy.',
      'A fair comparison uses 6 matching tinted pieces (3 vinegar, 3 water) with the same cloth, 20 wipes each, and a meter reading.'),
    { svg: figA2, alt: q('Hai nhóm ba miếng inox: bên trái có chai giấm, bên phải có cốc nước lã.', 'Two groups of three steel pieces: vinegar bottle on the left, plain water cup on the right.') });

  var Q_A3 = {
    id: 'c8cp-a3', type: 'open', kind: 'explain',
    prompt: q('Em nhỏ thấy đáy nồi đẹp quá, rủ con bắc nồi không lên bếp đun thật lâu cho ra thêm màu xanh. Con nói gì và làm gì?',
      'A younger sibling loves the pan colours and asks you to heat an empty pot on the stove for a long time to make more blue. What do you say and do?'),
    figure: { svg: figA3, alt: q('Khung xám trung tính vẽ chiếc nồi hai quai, kèm câu hỏi trung tính.', 'Neutral grey frame showing a two-handled pot with a neutral question.') },
    points: [
      q('Nói không: nồi không có nước nóng lên rất mau, dễ phỏng và dễ cháy.', 'Say no: an empty pot heats up very fast and risks burns or fire.'),
      q('Kéo em ra khỏi bếp, gọi người lớn ngay nếu bếp đang bật.', 'Lead the sibling away from the stove and call an adult if it is on.'),
      q('Rủ em xem màu trên cái nồi đã nguội hẳn hoặc thổi bong bóng xà bông.', 'Offer to look at a completely cool pot or blow soap bubbles instead.')
    ],
    model: q('Mình nói không: bắc nồi không lên bếp nóng lên rất mau, dễ phỏng tay và dễ cháy nhà. Mình kéo em ra khỏi bếp, kêu người lớn ngay nếu bếp đang bật, rồi rủ em xem màu trên cái nồi đã nguội hẳn hay ra sân thổi bong bóng xà bông.',
      'I say no: an empty pot gets scorching hot fast and can cause burns or fire. I lead my sibling away from the stove, call an adult if it is on, and suggest looking at a cool pot or blowing soap bubbles instead.'),
    explain: q('Không bao giờ đun nồi không để tạo màu vì nhiệt tăng rất nhanh, dễ gây phỏng và cháy. Luôn giữ em nhỏ tránh xa bếp nóng và báo người lớn khi cần.',
      'Never heat an empty pot for colour: temperature spikes fast, risking burns and fire. Keep young children away from stoves and alert an adult.')
  };

  /* ---------- Lesson registration ---------- */
  KL.registerLesson({
    id: 'c8-rainbow-pan',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng phần Oxide. Đáy nồi inox bỗng ngả vàng, tím, xanh rồi biến mất khi quệt giấm: vì sao?',
      'An extension of Oxides. A steel pan turns gold, purple and blue, then clears with vinegar: why?'),
    terms: [
      q('oxide', 'oxide'),
      q('oxygen', 'oxygen'),
      q('kim loại', 'metal'),
      q('acid', 'acid'),
      q('phản ứng hoá học', 'chemical reaction'),
      q('chất tham gia', 'reactant'),
      q('sản phẩm', 'product'),
      q('khối lượng', 'mass'),
      q('hợp kim', 'alloy')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Happy Home Chill', verified: '2027-01-02', title: q('Ba lí do nồi inox loang màu sau khi rửa bằng máy', 'Three reasons steel pots get rainbow marks in a dishwasher (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=xrOfSK_OaH8' },
      { kind: 'video', lang: 'en', source: 'Wait, Why?', verified: '2027-01-02', title: q('Vì sao chảo thép ngả màu cầu vồng? (tiếng Anh)', 'Why does your steel pan turn rainbow?'), url: 'https://www.youtube.com/watch?v=nou8stdJAd0' }
    ],
    steps: {
      hook: {
        scenario: q('Cái nồi inox mới mua tháng trước, bữa nay úp lên kệ thấy dưới đáy loang một vòng vàng, tím, xanh óng ánh. Mẹ chùi miết không ra, tưởng mua nhầm đồ dỏm. Dì chấm miếng khăn vô giấm, quệt một cái, màu biến mất, đáy nồi lại trắng bạc.',
          'A steel pot bought last month sits upside down with a shimmering patch of gold, purple, and blue on the bottom. Mum scrubs hard with no luck. Aunt dabs vinegar on a cloth, wipes once, and the bottom shines silver again.'),
        prompt: q('Nồi đâu có sơn, vậy theo con lớp màu cầu vồng kia ở đâu ra mà quệt giấm lại hết?',
          'The pot has no paint, so where do you think those rainbow colours came from, and why did vinegar clear them?'),
        figure: {
          svg: figHook,
          alt: q('Đáy nồi inox tròn có vòng màu vàng, tím, xanh ở bên trái; qua chai giấm vàng nhạt thành đáy nồi trắng bạc bên phải.', 'Round steel pan bottom with gold, purple, and blue marks on the left; after a pale-yellow vinegar bottle it turns silver on the right.')
        },
        options: [
          { text: q('Lớp sơn trong suốt hãng quét lên đáy nồi bị nóng chảy loang ra', 'Clear factory paint on the pot bottom melted and spread out') },
          { text: q('Lớp oxide trên mặt thép dày thêm, rồi giấm làm nó mỏng lại', 'Surface oxide thickened when heated, then vinegar thinned it') },
          { text: q('Thép bị rỉ sét ăn thủng đáy nồi nên đổi sang nhiều màu khác nhau', 'Rust ate through the steel bottom and turned it several colours') }
        ],
        answer: 1,
        reveal: q('Không có lớp sơn nào cả. Khi đáy nồi bị nung quá nóng, lớp oxide trong suốt trên mặt inox dày thêm nên mắt thấy ra màu; acid trong giấm làm nó mỏng lại là hết màu. Lớp oxide đó sinh ra thế nào?',
          'There is no paint. Overheating thickens the clear oxide layer on the steel so it looks coloured; vinegar acid thins it so the colour fades. How does that oxide layer form?')
      },
      explore: {
        intro: q('Hai trò dưới đây dùng miếng inox giả sử trong phòng thử nghiệm và các trường hợp đổi màu quanh nhà. Con đoán trước rồi hình mới hiện kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'Both games use a supposed lab steel piece and everyday colour changes. Guess first before the picture updates. Only your first guess counts.'),
        widget: 'c8-rainbow-pan/lab',
        tasks: [
          { id: 'c8cp-t1', auto: true, text: q('Mở Lớp oxide mỏng hơn hay dày hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Is the oxide layer thinner or thicker? Get 4 cases right on the first guess.') },
          { id: 'c8cp-t2', auto: true, text: q('Mở Màu đổi vì chuyện gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What caused the colour change? Get 4 cases right on the first guess.') },
          { id: 'c8cp-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao lớp oxide trong suốt dày thêm lại cho thấy màu và giấm làm hết màu?', 'Answer for yourself, then tick: why does a thicker clear oxide show colour and why does vinegar clear it?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Lớp oxide trong suốt dày thêm khi nóng', 'Clear oxide thickens when heated'),
            items: [
              {
                svg: figThinShield,
                alt: altThin,
                text: q('Inox là sắt pha chromium; gặp oxygen, chromium tạo lớp oxide trong rất mỏng: 4Cr + 3O₂ → 2Cr₂O₃.', 'Steel has chromium; with oxygen it forms a very thin clear oxide: 4Cr + 3O₂ → 2Cr₂O₃.')
              },
              {
                svg: figThickHeat,
                alt: altThick,
                text: q('Đáy nồi quá nóng, oxygen phản ứng thêm với chromium và một ít sắt làm lớp oxide dày hơn.', 'When overheated, oxygen reacts with chromium and a little iron, thickening the oxide layer.')
              },
              {
                svg: figLightBounce,
                alt: q('Hai tia sáng dội lại từ mặt trên và mặt dưới lớp oxide trong suốt rồi trộn vào nhau.', 'Two light rays bouncing off the top and bottom of the clear oxide layer and mixing.'),
                text: q('Ánh sáng dội hai mặt lớp oxide trộn nhau ra màu như màng xà bông; dày đâu ra màu đó.', 'Light from both oxide faces mixes into colour like soap film; thickness sets the hue.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Màu cầu vồng là sơn hay hoá chất hãng quét lên bị chảy ra? Không: là lớp oxide trong suốt dày thêm.',
              'Is it factory paint or a melted coating? No: it is a clear oxide layer that grew thicker.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Nồi lên màu là hư, là đồ dỏm? Không: inox tốt bị nung quá nóng cũng lên màu, nồi không hư.',
              'Does colour mean a ruined or cheap pot? No: good steel tints when overheated and stays sound.')
          },
          { type: 'check', question: Q_C1 },
          {
            type: 'chain',
            title: q('Giấm làm mỏng lớp oxide dày thêm', 'Vinegar thins the extra oxide'),
            items: [
              {
                svg: figVinegarThin,
                alt: altVinegar,
                text: q('Oxide kim loại tác dụng với acid; giấm có acid nên làm lớp oxide dày thêm mỏng lại, hết màu.', 'Metal oxides react with acid; vinegar acid thins the thicker oxide layer so colour fades.')
              },
              {
                svg: figNotBroken,
                alt: q('Hai chiếc nồi inox màu bạc giống nhau, bên phải có dấu tích xanh cho biết nồi vẫn bền.', 'Two matching silver steel pots, with a green check showing the pot stays sound.'),
                text: q('Vệt màu chỉ đổi vẻ ngoài bề mặt, còn màu chỉ báo độ nóng ở mức chừng vì còn tuỳ thời gian.', 'The tint only changes surface looks, and colour only hints roughly at heat since time matters too.')
              }
            ]
          },
          {
            type: 'figure',
            svg: figRealNum,
            alt: q('Hai khung số thật: inox 304 chừng 290 độ C vàng, 450 độ C tím, 540 độ C xanh; thép không gỉ có ít nhất 10,5% chromium.', 'Two sourced facts: grade 304 around 290 °C gold, 450 °C purple, 540 °C blue; stainless steel has at least 10.5% chromium.')
          },
          {
            type: 'callout', kind: 'real',
            text: q('Thép không gỉ có ít nhất 10,5% chromium. Inox 304 nung ngoài không khí: chừng 290 °C vàng nhạt, 450 °C tím đậm, 540 °C xanh dương.',
              'Stainless steel has at least 10.5% chromium. Heated in air, grade 304 turns pale gold around 290 °C, deep purple at 450 °C, blue at 540 °C.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Nồi nóng đừng sờ; đừng trộn giấm với nước tẩy. Phỏng: xả nước mát 20 phút, kêu người lớn. Phỏng nặng hay khó thở: gọi 115 hoặc 113.',
              'Never touch a hot pot or mix vinegar with bleach. For burns: cool water 20 minutes, get an adult. Severe burns or breathing trouble: call 115 or 113.')
          },
          { type: 'check', question: Q_C2 }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Bên trái là đáy nồi nung quá nóng có vòng màu. Bên phải là chai giấm và đáy nồi trắng bạc trở lại.', 'Left: overheated pan bottom with rainbow rings. Right: vinegar bottle and silver pan bottom again.')
        },
        keyPoints: [
          { svg: figThinShield, alt: altThin, text: q('Chromium tạo lớp oxide trong suốt che cho sắt bên trong inox.', 'Chromium forms a clear oxide layer shielding iron inside steel.') },
          { svg: figThickHeat, alt: altThick, text: q('Nung quá nóng làm lớp oxide dày thêm nên mắt thấy màu.', 'Overheating thickens the oxide layer so it shows colours.') },
          { svg: figVinegarThin, alt: altVinegar, text: q('Acid trong giấm làm lớp oxide dày mỏng lại, hết màu.', 'Acid in vinegar thins the extra oxide and clears colour.') }
        ],
        links: [
          { lesson: 'c8-oxides', note: q('Lớp màu trên nồi inox là oxide kim loại (có chromium và một ít sắt), nên phản ứng được với acid.', 'The coloured film on stainless steel is a metal oxide (chromium and some iron), so it reacts with acid.') },
          { lesson: 'c8-acids-bases', note: q('Giấm là dung dịch có tính acid nên làm mỏng lại lớp oxide kim loại trên bề mặt đáy nồi.', 'Vinegar is an acidic solution, so it thins the metal oxide layer on the pan bottom.') }
        ]
      },
      practice: {
        questions: [Q_P1, Q_P2, Q_P3, Q_P4, Q_P5, Q_P6]
      },
      apply: {
        intro: q('Ba tình huống giả sử quanh nồi inox và một bảng quan sát đồ inox nguội ở nhà, không bật bếp.',
          'Three made-up steel-pot situations and a cool-cookware check at home, with the stove off.'),
        questions: [Q_A1, Q_A2, Q_A3],
        mission: q('Không bật bếp, chỉ dùng đồ đã nguội hẳn: nhờ người lớn lấy xuống 3 món inox. Nghiêng từng món dưới đèn, kẻ bảng ghi đáy, thân, quai: trắng bạc hay có màu gì. Nếu có vệt màu, người lớn quệt giấm lên đúng một nửa vệt, chờ 2 phút, rửa nước rồi con so hai nửa. Nếu không có vệt nào thì thổi 3 cái bong bóng xà bông, ghi các màu con thấy. Viết 2 câu: chỗ nào dễ lên màu nhất, và vì sao chỗ đó.',
          'Keep the stove off and use only completely cool items: ask an adult to bring down 3 stainless-steel items. Tilt each under a light and record bottom, sides, and handles in a table: silver or coloured. If a tint mark exists, an adult wipes vinegar on half, waits 2 minutes, rinses, and you compare both halves. If none has marks, blow 3 soap bubbles and list the colours. Write 2 sentences: which part tints most easily, and why.')
      },
      review: {
        cards: [
          { id: 'c8cp-r1', front: q('Vì sao đáy nồi inox bị nung quá nóng lại hiện màu vàng, tím, xanh?', 'Why does an overheated steel pan bottom turn gold, purple, and blue?'), back: q('Oxygen phản ứng với kim loại nhiều hơn làm lớp oxide trong suốt dày thêm; ánh sáng dội từ hai mặt trộn nhau ra màu.', 'Oxygen reacts with more metal so the clear oxide thickens; light bouncing off both faces mixes into colour.') },
          { id: 'c8cp-r2', front: q('Lớp oxide trên inox gồm kim loại nào, và phương trình của chromium ra sao?', 'Which metals are in the steel oxide layer, and what is the chromium equation?'), back: q('Lớp oxide có chromium và một ít sắt. Phương trình cân bằng của chromium: 4Cr + 3O₂ → 2Cr₂O₃.', 'The oxide layer has chromium and a little iron. Balanced chromium equation: 4Cr + 3O₂ → 2Cr₂O₃.') },
          { id: 'c8cp-r3', front: q('Vì sao quệt giấm lại làm mất vệt màu cầu vồng trên đáy nồi inox?', 'Why does wiping with vinegar clear rainbow colours on a steel pan?'), back: q('Oxide kim loại tác dụng với acid. Acid trong giấm làm lớp oxide dày thêm mỏng lại nên hết màu.', 'Metal oxides react with acid. Acid in vinegar thins the extra oxide layer so the colour disappears.') },
          { id: 'c8cp-r4', front: q('Nhìn màu trên inox 304 có biết chính xác đúng một nhiệt độ không?', 'Does the tint colour on grade 304 tell one exact temperature?'), back: q('Chỉ biết ở mức chừng (khoảng 290 °C vàng nhạt, 450 °C tím đậm, 540 °C xanh dương), vì còn tuỳ thời gian nung và loại thép.', 'Only roughly (around 290 °C pale gold, 450 °C deep purple, 540 °C blue), because heating time and steel grade also matter.') },
          { id: 'c8cp-r5', front: q('Cần nhớ quy tắc an toàn nào với nồi nóng và giấm?', 'What safety rules apply to hot pots and vinegar?'), back: q('Nồi nóng đừng sờ; đừng trộn giấm với nước tẩy. Phỏng: xả nước mát 20 phút, kêu người lớn. Phỏng nặng hay khó thở: gọi 115 hoặc 113.', 'Never touch a hot pot or mix vinegar with bleach. For burns: cool water 20 minutes, get an adult. Severe burns or breathing trouble: call 115 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
