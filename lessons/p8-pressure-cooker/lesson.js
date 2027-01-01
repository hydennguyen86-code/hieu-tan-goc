/* Lesson: p8-pressure-cooker — Nồi áp suất xì xì: sao hầm xương mau mềm? /
 * The hissing pressure cooker: why does it cook faster?
 * Nguồn tham khảo (ngày đọc 2026-12-31):
 * - HyperPhysics, Đại học Georgia State, https://hyperphysics.gsu.edu/hbase/thermo/precook.html [trích]:
 *   áp suất trong nồi gấp khoảng hai lần khí quyển, nước sôi ở khoảng 121 °C.
 * - Khuyến nông Đại học New Mexico State, https://bernalilloextension.nmsu.edu/documents/pressure_cooking_booklet.pdf [trích]:
 *   thời gian nấu còn khoảng một phần tư tới một phần ba; không mở nồi khi chưa nguội và chưa xả hết áp suất.
 * - Khuyến nông Đại học Idaho, https://www.uidaho.edu/-/media/uidaho-responsive/files/extension/publications/pnw/pnw747.pdf :
 *   không che lỗ xả, không cố cạy nắp.
 * - Cơ quan Y tế Anh (NHS), https://www.nhs.uk/conditions/burns-and-scalds/ : bị bỏng thì xả nước mát 20 phút.
 * - HowIt, https://www.youtube.com/watch?v=Qsw_iEBqNWw [đọc trọn lời thoại, tiếng Việt].
 * - RMIT University, https://www.youtube.com/watch?v=Z4877fx2hwg [đọc trọn lời thoại, tiếng Anh].
 * Lưu ý: mọi số liệu nồi trong trò chơi 1 và các câu hỏi đều là giả sử (ghi rõ trên màn hình).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-pressure-cooker/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, steamDot = D.steamDot,
    heatArrow = D.heatArrow, cooker = D.cooker, dial = D.dial;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#2563eb', GREEN = '#15803d',
    LINE = '#334155', SURF = '#0284c7', MIST = '#e0f2fe', SLATE = '#64748b',
    AMBER = '#d97706', WATER = '#60a5fa', POT = '#475569', WT = '#cbd5e1', HEAT = '#f97316';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|mm|cm|m²|Pa|kPa|N|lít|phút|ngày|năm|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|mm|cm|m²|Pa|kPa|N|L|litres?|minutes?|min|days?|years?|cases?|times?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure ---------- */
  var figHook = card(
    rect(18, 22, 164, 144, '#ffffff', SLATE, 2.2, 10) +
    cooker(100, 140, 88, 72, { loose: true, noWeight: true, steam: true, heat: true }) +
    rect(218, 22, 164, 144, '#ffffff', SLATE, 2.2, 10) +
    cooker(300, 140, 88, 72, { lifted: true, steam: true, heat: true }) +
    lab(100, 198, 'nồi hở: lâu', 'open: slow', INK) +
    lab(300, 198, 'nồi kín: mau?', 'sealed: fast?', RED),
    240
  );

  /* ---------- learning chain 1 ---------- */
  var figSeal = card(
    rect(20, 24, 160, 140, '#ffffff', SLATE, 2, 10) +
    cooker(100, 138, 92, 74, { steam: true, heat: true }) +
    go(190, 94, 214, 94, BLUE, 5) +
    rect(220, 24, 160, 140, '#ffffff', SLATE, 2, 10) +
    rect(246, 98, 108, 42, WATER, 'none', 0, 4) +
    steamDot(270, 56, 5) + steamDot(300, 50, 5) + steamDot(330, 56, 5) +
    go(276, 66, 276, 92, BLUE, 4) + go(324, 66, 324, 92, BLUE, 4) +
    lab(100, 198, 'vòng bịt kín', 'tight seal', INK) +
    lab(300, 198, 'hơi ép nước', 'steam presses', BLUE),
    240
  );

  var figBoil = card(
    rect(18, 24, 164, 140, '#ffffff', SLATE, 2, 10) +
    rect(44, 94, 112, 48, WATER, 'none', 0, 4) +
    dot(82, 118, 7, '#ffffff', BLUE, 2) + dot(118, 114, 8, '#ffffff', BLUE, 2) +
    go(100, 52, 100, 82, SLATE, 3) +
    rect(218, 24, 164, 140, '#ffffff', SLATE, 2, 10) +
    rect(244, 94, 112, 48, WATER, 'none', 0, 4) +
    dot(286, 120, 5, '#ffffff', RED, 2) + dot(314, 118, 5, '#ffffff', RED, 2) +
    go(278, 46, 278, 84, RED, 4.5) + go(322, 46, 322, 84, RED, 4.5) +
    lab(100, 198, 'ép nhẹ: 100°', 'low: 100 °C', INK) +
    lab(300, 198, 'ép to: >100°', 'high: >100 °C', RED),
    240
  );

  var figHotter = card(
    dial(116, 94, 64, '>100 °C', 'over 100', RED) +
    go(182, 94, 224, 94, HEAT, 5) +
    rect(236, 42, 140, 104, '#fef3c7', AMBER, 2, 12) +
    rect(264, 82, 84, 22, '#e2e8f0', SLATE, 2, 10) +
    dot(266, 82, 9, '#e2e8f0', SLATE, 1.8) + dot(266, 104, 9, '#e2e8f0', SLATE, 1.8) +
    dot(346, 82, 9, '#e2e8f0', SLATE, 1.8) + dot(346, 104, 9, '#e2e8f0', SLATE, 1.8) +
    lab(100, 198, 'nước nóng', 'hotter water', RED) +
    lab(296, 198, 'xương mau mềm', 'softens fast', GREEN),
    240
  );

  /* ---------- learning chain 2 ---------- */
  var figValve = card(
    rect(18, 24, 164, 140, '#ffffff', SLATE, 2, 10) +
    cooker(100, 142, 86, 68, { lifted: true, steam: true }) +
    go(100, 72, 100, 44, BLUE, 4) +
    rect(218, 24, 164, 140, '#ffffff', SLATE, 2, 10) +
    cooker(300, 142, 86, 68, { lifted: false, steam: true }) +
    go(300, 38, 300, 62, SLATE, 4) +
    lab(100, 198, 'nhấc lên: xì', 'lifts: hisses', BLUE) +
    lab(300, 198, 'ngồi lại: giữ', 'settles: holds', INK),
    240
  );

  /* Exact geometry requested by prompt for figRealNum */
  var figRealNum = card(
    lab(200, 34, 'Số thật có nguồn', 'Sourced real numbers', BLUE) +
    rect(20, 62, 360, 61, '#ffffff', SLATE, 2, 10) +
    lab(200, 88, 'Áp gấp đôi: ~121 °C', '2x pressure: ~121 °C', INK) +
    rect(20, 132, 360, 58, '#ffffff', SLATE, 2, 10) +
    lab(200, 157, 'Thời gian nấu còn ~1/3', 'Cook time about 1/3', INK),
    208
  );

  /* ---------- summary diagram ---------- */
  var figSummary = card(
    rect(20, 22, 166, 86, '#ffffff', SLATE, 2, 10) +
    cooker(103, 98, 72, 54, { steam: true }) +
    go(192, 65, 212, 65, HEAT, 4) +
    rect(218, 22, 162, 86, '#ffffff', SLATE, 2, 10) +
    lab(299, 58, '~121 °C', 'near 121 °C', RED) +
    path('M20,126 H380', '#cbd5e1', 2) +
    path('M200,134 V256', '#cbd5e1', 2) +
    lab(100, 168, 'kín: áp cao', 'sealed: high p', BLUE) +
    lab(300, 168, 'sôi ~121 °C', 'boils ~121 °C', RED) +
    lab(100, 226, 'tạ giữ mức', 'weight holds p', INK) +
    lab(300, 226, 'nấu còn ~1/3', 'time ~1/3', GREEN),
    268
  );

  /* ---------- question figures (neutral frames, NO answers shown) ---------- */
  var figC1 = card(
    rect(18, 26, 164, 138, '#ffffff', SLATE, 2.2, 10) +
    cooker(100, 132, 84, 68, { lifted: true, heat: true }) +
    rect(218, 26, 164, 138, '#ffffff', SLATE, 2.2, 10) +
    cooker(300, 132, 84, 68, { lifted: true, heat: true }) +
    heatArrow(300, 152, 136) +
    lab(100, 198, 'lửa vừa', 'medium heat', INK) +
    lab(300, 198, 'lửa to: mau?', 'high: fast?', RED),
    244
  );

  var figC2 = card(
    rect(16, 40, 114, 114, '#ffffff', SLATE, 2, 10) +
    rect(57, 62, 32, 22, WT, POT, 1.8, 4) + lab(73, 114, '60 g', '60 g wt', INK) +
    rect(143, 40, 114, 114, '#ffffff', SLATE, 2, 10) +
    rect(182, 56, 36, 28, WT, POT, 1.8, 4) + lab(200, 114, '90 g', '90 g wt', INK) +
    rect(270, 40, 114, 114, '#ffffff', SLATE, 2, 10) +
    rect(306, 50, 42, 34, WT, POT, 1.8, 4) + lab(327, 114, '120 g', '120 g wt', INK) +
    lab(200, 198, 'thử ba quả tạ sao chắc?', 'which weight test?', BLUE),
    244
  );

  var figP1 = card(
    rect(24, 30, 148, 130, '#ffffff', SLATE, 2.2, 10) +
    rect(46, 112, 104, 14, POT, INK, 1.6, 3) +
    rect(93, 110, 10, 18, '#ffffff') +
    rect(86, 86, 24, 24, WT, POT, 1.8, 4) +
    go(182, 95, 218, 95, SLATE, 5) +
    rect(228, 30, 148, 130, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(302, 106, '?', RED, 36) +
    lab(200, 198, 'việc nào cũng lỗ nhỏ?', 'which uses tiny area?', BLUE),
    244
  );

  var figP2 = card(
    rect(20, 30, 156, 130, '#ffffff', SLATE, 2.2, 10) +
    cooker(98, 136, 86, 70, { steam: true }) +
    go(186, 95, 216, 95, SLATE, 5) +
    rect(226, 30, 154, 130, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(303, 106, '?', RED, 36) +
    lab(200, 198, 'vừa tắt bếp: mở liền?', 'stove off: open now?', RED),
    244
  );

  var figP3 = card(
    rect(18, 28, 364, 136, '#ffffff', SLATE, 2.2, 10) +
    path('M44,156 L170,48 L296,156', SLATE, 3) +
    cooker(170, 88, 56, 40, { loose: true, noWeight: true, steam: true }) +
    lab(200, 198, 'nồi thường trên núi cao?', 'plain pot on high peak?', BLUE),
    244
  );

  var figP4 = card(
    rect(14, 24, 94, 118, '#f8fafc', SLATE, 2, 12) +
    rect(38, 102, 46, 12, POT, INK, 1.5, 2) +
    rect(50, 72, 22, 28, WT, POT, 1.8, 4) +
    rect(118, 18, 268, 56, MIST, SURF, 2, 10) +
    lab(252, 44, 'S = 0,00002 m²', 'S = 0.00002 m²', BLUE) +
    rect(118, 86, 268, 56, '#f1f5f9', SLATE, 2, 10) +
    lab(252, 112, '100 000 Pa · 1 N', '100,000 Pa · 1 N', INK) +
    lab(200, 188, 'Quả tạ cần ? g?', 'Weight needs ? g?', RED),
    232
  );

  var figP5 = card(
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
    lab(200, 28, 'Bốn cái nồi (giả sử)', 'Four cookers (assumed)', BLUE) +
    rect(12, 60, 84, 54, MIST, SLATE, 2, 6) + lab(54, 81, 'Nồi', 'Pot', INK) +
    rect(104, 60, 138, 54, MIST, SLATE, 2, 6) + lab(173, 81, 'Áp (kPa)', 'Press. kPa', INK) +
    rect(250, 60, 138, 54, MIST, SLATE, 2, 6) + lab(319, 81, 'Cỡ (lít)', 'Size (L)', INK) +

    rect(12, 120, 84, 54, '#ffffff', SLATE, 2, 6, ' class="pot-row"') + same(54, 154, 'A', INK, 22) +
    rect(104, 120, 138, 54, '#ffffff', SLATE, 2, 6) + same(173, 154, '100', INK, 22) +
    rect(250, 120, 138, 54, '#ffffff', SLATE, 2, 6) + same(319, 154, '3', INK, 22) +

    rect(12, 180, 84, 54, '#ffffff', SLATE, 2, 6, ' class="pot-row"') + same(54, 214, 'B', INK, 22) +
    rect(104, 180, 138, 54, '#ffffff', SLATE, 2, 6) + same(173, 214, '40', INK, 22) +
    rect(250, 180, 138, 54, '#ffffff', SLATE, 2, 6) + same(319, 214, '8', INK, 22) +

    rect(12, 240, 84, 54, '#ffffff', SLATE, 2, 6, ' class="pot-row"') + same(54, 274, 'C', INK, 22) +
    rect(104, 240, 138, 54, '#ffffff', SLATE, 2, 6) + same(173, 274, '80', INK, 22) +
    rect(250, 240, 138, 54, '#ffffff', SLATE, 2, 6) + same(319, 274, '6', INK, 22) +

    rect(12, 300, 84, 54, '#ffffff', SLATE, 2, 6, ' class="pot-row"') + same(54, 334, 'D', INK, 22) +
    rect(104, 300, 138, 54, '#ffffff', SLATE, 2, 6) + same(173, 334, '60', INK, 22) +
    rect(250, 300, 138, 54, '#ffffff', SLATE, 2, 6) + same(319, 334, '4', INK, 22) +

    lab(200, 380, 'Bếp ăn chọn nồi nào?', 'Which cooker fits?', RED),
    418
  );

  var figA1 = card(
    rect(18, 28, 164, 134, '#ffffff', SLATE, 2.2, 10) +
    cooker(100, 136, 84, 68, { lifted: true, steam: true }) +
    rect(218, 28, 164, 134, '#ffffff', SLATE, 2.2, 10) +
    cooker(300, 136, 84, 68, { lifted: false }) +
    steamDot(246, 78, 4.5) + steamDot(354, 78, 4.5) +
    lab(100, 198, 'trái: xì đều', 'left: steady', INK) +
    lab(300, 198, 'phải: rỉ mép?', 'right: leaks?', RED),
    244
  );

  var figA2 = card(
    rect(16, 40, 114, 114, '#ffffff', SLATE, 2, 10) +
    rect(34, 118, 78, 24, WATER, 'none', 0, 4) + lab(73, 60, '1 lít', '1 L', INK) +
    rect(143, 40, 114, 114, '#ffffff', SLATE, 2, 10) +
    rect(161, 108, 78, 34, WATER, 'none', 0, 4) + lab(200, 60, '2 lít', '2 L', INK) +
    rect(270, 40, 114, 114, '#ffffff', SLATE, 2, 10) +
    rect(288, 96, 78, 46, WATER, 'none', 0, 4) + lab(327, 60, '3 lít', '3 L', INK) +
    lab(200, 198, 'so ba mức sao công bằng?', 'how to compare fairly?', BLUE),
    244
  );

  var figA3 = card(
    rect(28, 30, 164, 130, '#ffffff', SLATE, 2.2, 10) +
    cooker(110, 136, 84, 68, { lifted: true, steam: true }) +
    go(204, 95, 238, 95, SLATE, 5) +
    rect(248, 30, 124, 130, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 106, '?', RED, 36) +
    lab(200, 198, 'đòi đè quả tạ: nói gì?', 'cover weight: say what?', RED),
    244
  );

  var altSeal = q('Nồi áp suất có vòng cao su đen bịt kín nắp; mũi tên chỉ sang hơi nước chấm xanh nhạt ép xuống mặt nước xanh dương.',
    'Pressure cooker with a black rubber seal; arrows show light blue steam dots pressing down on blue water.');
  var altBoil = q('Bên trái sức ép nhẹ nước sôi ở 100 °C, bên phải sức ép mạnh hơn nên nước cần nóng hơn 100 °C mới sôi.',
    'Left: light pressure boils at 100 °C; right: stronger pressure requires water above 100 °C to boil.');
  var altHotter = q('Đồng hồ nhiệt độ ghi trên 100 °C chỉ mũi tên cam sang khúc xương mau mềm.',
    'Temperature dial above 100 °C pointing with an orange arrow to a bone softening faster.');
  var altValve = q('Bên trái quả tạ xám nhấc lên cho hơi xanh nhạt xì ra; bên phải quả tạ ngồi lại chặn lỗ giữ áp suất.',
    'Left: light grey weight lifts to vent steam; right: weight settles back to hold pressure.');
  var altRealNum = q('Hai khung số thật: gấp đôi áp suất khí quyển nước sôi khoảng 121 °C; thời gian nấu còn khoảng một phần ba.',
    'Two real-number frames: double atmospheric pressure boils around 121 °C; cooking time is about one-third.');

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
    id: 'p8-pressure-cooker',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng vật lí 8. Cũng nước và bếp đó, sao nồi áp suất hầm xương mau mềm hơn?',
      'Grade 8 physics extension. Same water and stove: why does a pressure cooker soften bones faster?'),
    terms: [
      q('áp suất', 'pressure'),
      q('áp lực', 'pressing force'),
      q('diện tích', 'area'),
      q('áp suất khí quyển', 'atmospheric pressure'),
      q('năng lượng nhiệt', 'thermal energy')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'HowIt', verified: '2027-01-01', title: q('Vì sao nồi áp suất biết lúc nào phải xì hơi?', 'How does a pressure cooker know when to hiss? (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=Qsw_iEBqNWw' },
      { kind: 'video', lang: 'en', source: 'RMIT University', verified: '2027-01-01', title: q('Khoa học của nồi áp suất (tiếng Anh)', 'The Chemistry of Pressure Cooking'), url: 'https://www.youtube.com/watch?v=Z4877fx2hwg' }
    ],
    steps: {
      hook: {
        scenario: q('Bà ngoại hầm xương trên cùng cái bếp. Nồi thường để lửa riu riu cả buổi sáng mới mềm. Hôm nay bà dùng nồi áp suất; con ngồi bàn ăn nghe cục nhỏ trên nắp lắc lư kêu xì xì, chừng một tiếng xương đã mềm rục.',
          'Grandma simmers bones on the same stove. A plain pot takes all morning. Today she uses a pressure cooker; you hear the small weight bob and hiss, and in about an hour the bones are tender.'),
        prompt: q('Cũng nước đó, bếp đó, con đoán vì sao nồi áp suất hầm xương mau mềm hơn nhiều?',
          'Same water and stove: why do you guess the pressure cooker softens bones so much faster?'),
        figure: { svg: figHook, alt: q('Bên trái là nồi thường nắp hở hầm lâu, bên phải là nồi áp suất kín nắp đang xì hơi có dấu hỏi.',
          'Left: an ordinary loose-lid pot cooking slowly; right: a sealed pressure cooker hissing with a question mark.') },
        options: [
          { text: q('Vỏ nồi áp suất dày nên lửa cháy nóng hơn nồi thường', 'The thick metal pot makes the same flame burn hotter') },
          { text: q('Nước trong nồi áp suất nóng hơn 100 °C', 'Water inside gets hotter than 100 °C') },
          { text: q('Tiếng xì xì làm khúc xương rung mạnh nên nát ra mau hơn', 'The hissing shakes the bones hard so they break apart faster') }
        ],
        answer: 1,
        reveal: q('Nắp kín giữ hơi nước dồn lại, làm **áp suất** trên mặt nước tăng cao. Bị ép mạnh hơn, nước phải nóng hơn 100 °C mới sôi. Nước nóng hơn nên xương thịt mềm mau hơn nhiều.',
          'The sealed lid traps steam, raising **pressure** on the water. Pressed harder, water must get hotter than 100 °C to boil. Hotter water softens bones much faster.')
      },
      explore: {
        intro: q('Mọi số liệu ở trò 1 đều là giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả; mỗi câu chỉ tính lần đoán đầu.',
          'All numbers in Game 1 are assumed. Pick a case, guess first, then see the result; only your first guess counts.'),
        widget: 'p8-pressure-cooker/lab',
        tasks: [
          { id: 'p8km-t1', auto: true, text: q('Mở Nước nóng hơn hay nguội hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Hotter or cooler water? Get 4 cases right on the first guess.') },
          { id: 'p8km-t2', auto: true, text: q('Mở Bộ phận này để làm gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What is this part for? Get 4 cases right on the first guess.') },
          { id: 'p8km-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, điều gì làm nhiệt độ nước sôi tăng lên, giảm đi hay vẫn thế?', 'Answer for yourself, then tick: in Game 1, what made boiling temperature rise, drop, or stay the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao nước trong nồi áp suất nóng hơn 100 °C?', 'Why does water inside get hotter than 100 °C?'),
            items: [
              { svg: figSeal, alt: altSeal,
                text: q('Vòng cao su bịt kín nắp; hơi nước dồn lại, ép xuống mặt nước ngày càng mạnh.', 'A rubber ring seals the lid; trapped steam presses harder and harder on the water.') },
              { svg: figBoil, alt: altBoil,
                text: q('Nước sôi khi bọt hơi thắng sức ép phía trên; bị ép mạnh hơn thì phải nóng hơn mới sôi.', 'Water boils when vapour bubbles beat the pressure above; stronger pressure means hotter boiling.') },
              { svg: figHotter, alt: altHotter,
                text: q('Nước trong nồi nóng quá 100 °C mà vẫn lỏng, truyền **năng lượng nhiệt** làm xương mau mềm.', 'Water stays liquid above 100 °C, transferring **thermal energy** to soften bones faster.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Nồi áp suất mau vì lửa to hơn?” Không: cùng bếp đó, nhưng nước trong nồi nóng hơn 100 °C.', '“Does it cook faster from a bigger flame?” No: same stove, but the water inside is hotter than 100 °C.') },
          {
            type: 'check',
            question: mc('p8km-c1', 'explain',
              q('Giả sử quả tạ trên nắp đã lắc đều, bà vặn lửa to hết cỡ cho mau. Xương có mềm nhanh hơn hẳn không, vì sao?',
                'Suppose the weight on the lid is already rocking steadily and Grandma turns the flame to max. Do the bones soften much faster? Why?'),
              [
                [q('Có, vì lửa càng to thì nước trong nồi càng nóng tăng mãi lên nữa', 'Yes, because a bigger flame keeps raising the water temperature'),
                  q('Khi quả tạ đã nhấc lên xả hơi, áp suất trong nồi có tiếp tục tăng nữa không?', 'Once the weight lifts to vent steam, does pressure inside keep rising?')],
                [q('Có, vì hơi xì càng mạnh thì càng nhiều nhiệt ép vô xương', 'Yes, because stronger hissing pushes more heat into the bones'),
                  q('Hơi xì mạnh là hơi đang mang nhiệt thoát ra ngoài hay giữ lại trong nồi?', 'Does stronger hissing carry heat out of the pot or keep it inside?')],
                [q('Hầu như không: quả tạ xả hơi giữ mức, lửa to chỉ xì nhiều hơn', 'Hardly: the weight caps the pressure, so a big flame vents more'),
                  q('Áp suất bị giữ ở một mức nên nhiệt độ sôi giữ nguyên; lửa to chỉ tốn thêm hơi xì.', 'Pressure stays capped so boiling temperature stays fixed; max heat just wastes steam.'), true],
                [q('Không, vì xương mềm là nhờ hầm đủ giờ, nước nóng mấy cũng vậy', 'No, because only cooking time counts, not how hot the water is'),
                  q('Vậy sao cùng khúc xương mà nồi thường phải hầm cả buổi sáng?', 'Then why does the same bone need a whole morning in a plain pot?')]
              ],
              q('Khi quả tạ đã lắc đều, nó xả bớt hơi để giữ áp suất ở một mức, nên nước vẫn ở chừng đó nhiệt độ. Vặn lửa to chỉ làm hơi xì ra nhiều hơn.',
                'Once the weight rocks steadily, it vents steam to cap pressure, keeping water at the same temperature. High heat only makes more steam escape.'),
              { svg: figC1, alt: q('Hai nồi áp suất đang lắc quả tạ: bên trái lửa vừa, bên phải lửa to kèm dấu hỏi.', 'Two rocking pressure cookers: medium flame on the left, high flame on the right with a question mark.') })
          },
          {
            type: 'chain',
            title: q('Quả tạ giữ áp suất và hai con số thật', 'How the weight holds pressure and two real numbers'),
            items: [
              { svg: figValve, alt: altValve,
                text: q('Hơi đẩy quả tạ nhấc lên, xì bớt rồi quả tạ ngồi xuống: áp suất đứng ở một mức.', 'Steam lifts the weight to hiss out, then it settles: pressure stays at one level.') },
              { svg: figRealNum, alt: altRealNum,
                text: q('Số thật: áp suất gấp đôi khí quyển, nước sôi khoảng 121 °C; nấu còn khoảng một phần ba.', 'Real figures: at double air pressure water boils near 121 °C; cook time drops to ~1/3.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Tiếng xì là nồi bị hư, bị xì hơi?” Không: quả tạ đang xả bớt hơi để giữ áp suất đúng mức.', '“Does hissing mean a broken pot?” No: the weight is venting steam to keep pressure on target.') },
          { type: 'callout', kind: 'warning', text: q('Nồi áp suất là việc của người lớn: không chạm quả tạ, không mở nắp. Bị hơi nóng làm bỏng: xả nước mát 20 phút, gọi người lớn.', 'Pressure cookers are for adults: never touch the weight or open the lid. For a steam burn: run cool water 20 min and tell an adult.') },
          {
            type: 'check',
            question: mc('p8km-c2', 'explain',
              q('Giả sử xưởng làm nồi muốn biết quả tạ nặng hơn có làm nước trong nồi nóng hơn không. Cách nào cho kết luận chắc nhất?',
                'Suppose a factory wants to test if a heavier weight makes the water hotter. Which test is most reliable?'),
              [
                [q('Cùng nồi, nước, bếp; chỉ đổi tạ 60 g, 90 g, 120 g, đo lúc lắc đều, mỗi quả 5 lần', 'Same pot, water, stove; swap 60 g, 90 g, 120 g weights, measure steady, 5 trials each'),
                  q('Chỉ đổi khối lượng quả tạ, giữ nguyên mọi thứ khác và lặp 5 lần cho chắc.', 'Only weight mass varies while all else stays fixed, repeated 5 times.'), true],
                [q('Đổi sang quả tạ nặng hơn rồi đổi luôn sang cái nồi to gấp đôi để nấu thử', 'Switch to a heavier weight and also switch to a pot twice as large'),
                  q('Đổi cả quả tạ lẫn cỡ nồi thì sao biết thứ nào làm đổi nhiệt độ nước?', 'If both weight and pot size change, how do you know which changed the temperature?')],
                [q('Quả tạ nhẹ đo lúc vừa bật bếp, còn quả tạ nặng đo sau 20 phút đang sôi', 'Measure the light weight right at start-up and the heavy one after 20 min'),
                  q('Lúc vừa bật bếp nước còn chưa kịp sôi thì so với lúc sôi 20 phút có công bằng không?', 'Just after switching on, water is not boiling yet; is comparing that with 20 min fair?')],
                [q('Nghe tiếng xì phát ra to hay nhỏ ở mỗi quả tạ rồi đoán nhiệt độ nước', 'Listen to how loud each weight hisses and guess the water temperature'),
                  q('Chỉ nghe tiếng xì bằng tai có cho ra số đo nhiệt độ nước chính xác không?', 'Can listening to hissing loudness give an accurate water temperature reading?')]
              ],
              q('Phép thử chắc nhất giữ nguyên nồi, lượng nước và bếp, chỉ đổi quả tạ 60 g, 90 g, 120 g, đọc nhiệt độ khi quả tạ lắc đều và lặp 5 lần mỗi quả.',
                'The reliable test keeps pot, water and stove identical, swaps 60 g, 90 g and 120 g weights, reads temperature when rocking steadily and runs 5 trials each.'),
              { svg: figC2, alt: q('Ba khung vẽ ba quả tạ 60 g, 90 g, 120 g cỡ tăng dần kèm dấu hỏi.', 'Three frames showing 60 g, 90 g and 120 g weights increasing in size with a question mark.') })
          }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: nồi bịt kín tăng áp suất, nước sôi khoảng 121 °C, quả tạ giữ mức áp suất, thời gian nấu còn khoảng một phần ba.', 'Summary map: sealed pot raises pressure, water boils near 121 °C, weight holds pressure, cook time about one-third.') },
        keyPoints: [
          { svg: figSeal, alt: altSeal, text: q('Nắp bịt kín giữ hơi dồn lại, làm áp suất trên mặt nước tăng.', 'A sealed lid traps steam, raising pressure on the water.') },
          { svg: figBoil, alt: altBoil, text: q('Bị ép mạnh hơn, nước phải nóng quá 100 °C mới sôi.', 'Pressed harder, water must get above 100 °C to boil.') },
          { svg: figValve, alt: altValve, text: q('Quả tạ nhấc xả hơi rồi ngồi lại để giữ áp suất ổn định.', 'The weight lifts to vent and settles to hold steady pressure.') },
          { svg: figRealNum, alt: altRealNum, text: q('Áp suất gấp đôi khí quyển: nước sôi ~121 °C, nấu còn ~1/3.', 'Double air pressure: boils near 121 °C, time drops to ~1/3.') }
        ],
        links: [
          { lesson: 'p8-pressure', note: q('Áp suất bằng áp lực chia diện tích bị ép, giúp tính lực hơi đẩy lên nắp và lỗ xả.', 'Pressure equals force divided by area, linking steam pressure to force on the lid and vent.') },
          { lesson: 'p8-thermal-energy', note: q('Nước nóng hơn có phân tử chuyển động nhanh hơn, truyền năng lượng nhiệt làm xương mau mềm.', 'Hotter water has faster molecules, transferring thermal energy to soften bones faster.') }
        ]
      },
      practice: {
        questions: [
          mc('p8km-p1', 'connect',
            q('Nối với bài Áp suất: quả tạ bé xíu mà chặn được hơi vì lỗ xả rất nhỏ, nên áp lực lên lỗ nhỏ. Việc nào cũng dựa vào ý "diện tích nhỏ thì áp lực nhỏ"?',
              'Link to Pressure: a tiny weight blocks steam because a tiny hole feels small force. Which case uses "small area gives small force"?'),
            [
              [q('Đẩy cái tủ gỗ nặng trên sàn nhà thấy rất mỏi tay', 'Pushing a heavy wooden cupboard across the floor tires your arms'),
                q('Đẩy tủ nặng trên sàn là lực đẩy ngang hay dùng diện tích nhỏ để giảm áp lực?', 'Is pushing a heavy cupboard about shrinking an area to reduce pressing force?')],
              [q('Đầu ngón tay bịt lỗ kim ống nước dễ, bịt cả miệng ống khó', 'A fingertip easily plugs a pinhole in a hose, not the open end'),
                q('Cùng áp suất nước, lỗ kim có diện tích rất nhỏ nên áp lực lên ngón tay rất nhỏ.', 'At the same water pressure, a pinhole has tiny area so the force on your finger is tiny.'), true],
              [q('Thả khúc gỗ khô vô chậu nước thì khúc gỗ nổi lên mặt nước', 'Dropping a dry wooden block in water makes it float on top'),
                q('Khúc gỗ nổi trên nước liên quan tới lực đẩy nước hay diện tích lỗ nhỏ?', 'Does floating wood depend on water upthrust or on a tiny hole area?')],
              [q('Ngâm cái muỗng kim loại trong tô canh nóng thì cán muỗng nóng lên', 'Leaving a metal spoon in hot soup makes the handle warm up'),
                q('Cán muỗng nóng lên là chuyện truyền nhiệt hay chuyện áp lực lên diện tích nhỏ?', 'Is a warm spoon handle about heat transfer or pressing force on a small area?')]
            ],
            q('Với cùng áp suất nước trong ống, lỗ kim có diện tích rất nhỏ nên áp lực đẩy lên đầu ngón tay rất nhỏ, dễ bịt hơn hẳn cả miệng ống rộng.',
              'At the same water pressure, a pinhole has tiny area so the force on a fingertip is tiny, far easier to plug than the wide open end.'),
            { svg: figP1, alt: q('Quả tạ nhỏ ngồi trên lỗ xả nhỏ chỉ mũi tên sang ô dấu hỏi.', 'Small weight over a tiny vent hole pointing to a question mark box.') }),
          mc('p8km-p2', 'find-error',
            q('Bạn Vy nói: “Tắt bếp rồi là hết áp suất ngay, xoay nắp nồi áp suất mở liền được.” Vy sai ở đâu?',
              'Vy says: “Once the stove is off, pressure is gone at once, so you can twist open the lid right away.” Where is Vy wrong?'),
            [
              [q('Tắt bếp thì hơi thành nước hết liền, nên nắp bị hút dính chặt xuống', 'Once the stove is off all steam turns to water and sucks the lid down'),
                q('Vừa tắt bếp, nước trong nồi còn nóng cỡ nào mà hơi biến hết liền được?', 'Right after shut-off, how hot is the water still, and can all steam vanish?')],
              [q('Tắt bếp làm áp suất trong nồi tăng vọt gấp đôi so với lúc đang đun', 'Turning off the stove doubles the pressure compared with boiling'),
                q('Không còn lửa cấp nhiệt nữa thì áp suất trong nồi có tự tăng vọt lên không?', 'Without heat from the stove, would pressure inside jump even higher?')],
              [q('Áp suất hết ngay thật, nhưng người ta đợi cho xương ngấm thêm gia vị', 'Pressure vanishes at once, yet people wait for bones to absorb spice'),
                q('Nước vừa tắt bếp vẫn còn nóng quá 100 °C thì hơi bên trong đã biến mất chưa?', 'While water is still above 100 °C, has the steam pressure inside really vanished?')],
              [q('Nước còn trên 100 °C, hơi ép mạnh; nguội, chốt tụt, người lớn mở', 'Water stays above 100 °C; once cool and the pin drops, adults open'),
                q('Vừa tắt bếp nồi vẫn nóng và đầy hơi ép lên nắp; chỉ người lớn mở khi nguội, chốt tụt.', 'Right after shut-off, hot steam still pushes hard; only adults open after cooling and pin drop.'), true]
            ],
            q('Vừa tắt bếp, nước trong nồi vẫn nóng trên 100 °C nên hơi vẫn ép mạnh lên nắp. Phải đợi nồi nguội, chốt báo tụt xuống rồi người lớn mới mở.',
              'Right after turning off the stove, water is still over 100 °C so steam presses hard. Wait until cool and the indicator pin drops before an adult opens it.'),
            { svg: figP2, alt: q('Nồi áp suất không còn ngọn lửa bên dưới nhưng vẫn có hơi bên trong, chỉ sang ô dấu hỏi.', 'Pressure cooker with no flame underneath yet still holding steam, pointing to a question mark box.') }),
          mc('p8km-p3', 'what-if',
            q('Giả sử đoàn leo núi hầm xương bằng nồi thường trên đỉnh núi rất cao, nơi áp suất khí quyển thấp hơn hẳn. Chuyện gì dễ xảy ra?',
              'Suppose hikers simmer bones in a plain pot on a very high mountain where air pressure is much lower. What is likely to happen?'),
            [
              [q('Nước sôi khi chưa tới 100 °C nên hầm xương sẽ lâu mềm hơn nữa', 'Water boils below 100 °C so simmering bones takes much longer'),
                q('Áp suất khí quyển thấp hơn nên nước sôi ở nhiệt độ thấp hơn 100 °C, hầm lâu mềm.', 'Lower air pressure makes water boil below 100 °C, so simmering takes longer.'), true],
              [q('Nước sôi cao hơn 120 °C nên xương mềm nhanh như nồi áp suất', 'Water boils above 120 °C so bones soften like in a pressure cooker'),
                q('Áp suất ép xuống mặt nước trên núi cao mạnh hơn hay yếu hơn dưới thấp?', 'Is air pressure pressing on the water stronger or weaker on a high peak?')],
              [q('Nước không thể sôi được nữa vì không khí trên đỉnh núi quá loãng', 'Water cannot boil at all because mountain air is too thin'),
                q('Áp suất bên trên yếu đi thì bọt hơi dễ thắng sức ép hơn hay khó hơn?', 'With weaker pressure above, do vapour bubbles beat it more easily or harder?')],
              [q('Nước vẫn sôi đúng 100 °C nên hầm xương nhanh y hệt ở đồng bằng', 'Water still boils at 100 °C so bones soften just as fast as below'),
                q('Nhiệt độ sôi của nước có giữ nguyên 100 °C khi áp suất phía trên thay đổi không?', 'Does water keep boiling at 100 °C when the pressure above it changes?')]
            ],
            q('Trên đỉnh núi cao, áp suất khí quyển thấp hơn nên nước sôi ở nhiệt độ dưới 100 °C. Nước kém nóng hơn nên xương hầm bằng nồi thường lâu mềm hơn.',
              'High on a mountain, lower atmospheric pressure lets water boil below 100 °C. Cooler boiling water makes bones take longer to soften.'),
            { svg: figP3, alt: q('Nồi thường đặt trên đỉnh núi cao kèm dấu hỏi.', 'Plain pot on a high mountain peak with a question mark.') }),
          {
            id: 'p8km-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử lỗ thoát hơi rộng 0,00002 m². Quả tạ cần chặn phần áp suất cao hơn bên ngoài là 100 000 Pa. Biết vật 100 g nặng khoảng 1 N. Quả tạ cần khối lượng mấy gam?',
              'Suppose the vent hole area is 0.00002 m². The weight must hold 100,000 Pa above outside air. Given 100 g weighs about 1 N, what mass in grams does the weight need?'),
            figure: { svg: figP4, alt: q('Quả tạ trên lỗ thoát hơi cạnh hai khung ghi S = 0,00002 m² và 100 000 Pa, 1 N, hỏi cần mấy gam.', 'Weight on vent beside boxes S = 0.00002 m² and 100,000 Pa, 1 N, asking mass in grams.') },
            answer: 200, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 2, feedback: q('Đó mới là lực đẩy lên quả tạ theo đơn vị niutơn; con đổi sang khối lượng gam chưa?', 'That is the force in newtons; have you converted it into grams yet?') },
              { value: 100, feedback: q('Đó là khối lượng ứng với 1 N mà đề cho; lực hơi đẩy lên quả tạ có phải 1 N không?', 'That is the mass for 1 N from the prompt; is the steam force on the weight 1 N?') },
              { value: 20, feedback: q('Con coi lại dấu phẩy khi nhân diện tích 0,00002 m² với áp suất xem bị lệch một hàng không?', 'Check the decimal place when multiplying 0.00002 m² by pressure; is it off by a factor of 10?') }
            ],
            wrongFeedback: q('Con tính áp lực của hơi bằng áp suất nhân diện tích lỗ trước, rồi từ số niutơn đổi sang gam được không?', 'Can you find steam force as pressure times hole area first, then convert newtons into grams?'),
            hint: q('Lấy áp suất nhân diện tích lỗ ra mấy niutơn, mà mỗi niutơn ứng với mấy gam?', 'Multiply pressure by hole area to get newtons; how many grams match each newton?'),
            explain: q('Áp lực hơi đẩy lên quả tạ là 100 000 × 0,00002 = 2 N. Vì 1 N ứng với 100 g nên quả tạ cần 2 × 100 = 200 g.',
              'Steam force on the weight is 100,000 × 0.00002 = 2 N. Since 1 N matches 100 g, the weight needs 2 × 100 = 200 g.')
          },
          {
            id: 'p8km-p5', type: 'order', kind: 'explain',
            prompt: q('Xếp năm chặng khi nồi áp suất đang hầm trên bếp theo đúng thứ tự xảy ra.',
              'Put these five stages of a pressure cooker heating on a stove in the order they happen.'),
            figure: { svg: figP5, alt: q('Năm ô số trống 1, 2, 3, 4, 5 nối bằng mũi tên.', 'Five empty boxes numbered 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Bếp làm nước trong nồi kín nóng lên', 'The stove heats water inside the sealed pot') },
              { text: q('Nước bốc hơi, hơi dồn lại dưới nắp', 'Water evaporates and steam builds under the lid') },
              { text: q('Áp suất tăng nên nước nóng lên quá 100 °C', 'Rising pressure lets water get hotter than 100 °C') },
              { text: q('Hơi đẩy quả tạ nhấc lên và xì ra', 'Steam lifts the weight and hisses out') },
              { text: q('Áp suất giảm chút ít, quả tạ ngồi xuống chặn lỗ', 'Pressure dips slightly and the weight settles back') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Bếp đun nóng nước, hơi dồn dưới nắp làm tăng áp suất để nước nóng quá 100 °C; khi đủ mạnh hơi đẩy quả tạ nhấc lên xì ra, áp suất giảm nhẹ rồi quả tạ ngồi xuống.',
              'The stove heats water, trapped steam raises pressure so water passes 100 °C, steam lifts the weight to hiss out, pressure dips slightly and the weight settles.')
          },
          mc('p8km-p6', 'real-world',
            q('Giả sử bảng bốn cái nồi ghi 40 tới 100 kPa, 3 tới 8 lít. Bếp ăn cần nồi cao hơn bên ngoài ít nhất 70 kPa và chứa ít nhất 5 lít. Chọn nồi nào?',
              'Suppose four cookers show 40 to 100 kPa and 3 to 8 L. A kitchen needs at least 70 kPa above outside air and at least 5 L. Which fits?'),
            [
              [q('Nồi A vì có áp suất nấu cao nhất trong bốn cái nồi', 'Cooker A as it has the highest cooking pressure of all'),
                q('Nồi A đạt áp suất cao thật, nhưng 3 lít có đủ ít nhất 5 lít không?', 'Cooker A has high pressure, but does 3 L reach at least 5 L?')],
              [q('Nồi B vì có sức chứa rộng nhất để hầm nhiều xương', 'Cooker B as its large capacity holds the most bones'),
                q('Nồi B chứa tới 8 lít thật, nhưng 40 kPa có đạt ít nhất 70 kPa không?', 'Cooker B holds 8 L, but does 40 kPa reach at least 70 kPa?')],
              [q('Nồi C vì đạt cả áp suất lẫn sức chứa bếp cần', 'Cooker C fits both pressure and size'),
                q('Nồi C có 80 kPa (ít nhất 70 kPa) và 6 lít (ít nhất 5 lít).', 'Cooker C has 80 kPa (at least 70 kPa) and 6 L (at least 5 L).'), true],
              [q('Nồi D vì cả hai số đều nằm mức vừa phải giữa bảng', 'Cooker D as both numbers sit mid-way in the table'),
                q('Nồi D có 60 kPa và 4 lít: con so với mức 70 kPa và 5 lít xem?', 'Cooker D has 60 kPa and 4 L: compare both with 70 kPa and 5 L?')]
            ],
            q('Chỉ nồi C thoả cả hai yêu cầu: 80 kPa vượt mức 70 kPa và 6 lít vượt mức 5 lít. Nồi A quá nhỏ, nồi B áp suất thấp, nồi D thiếu cả hai.', 'Only cooker C meets both limits: 80 kPa is above 70 kPa and 6 L is above 5 L. A is too small, B is too low in pressure, D misses both.'),
            { svg: figP6, alt: q('Bảng bốn cái nồi: A 100 kPa 3 lít; B 40 kPa 8 lít; C 80 kPa 6 lít; D 60 kPa 4 lít.', 'Table of four cookers: A 100 kPa 3 L; B 40 kPa 8 L; C 80 kPa 6 L; D 60 kPa 4 L.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống giả sử ở bếp ăn và cách giữ an toàn khi đứng gần nồi áp suất đang nấu.',
          'Three assumed kitchen scenarios and safety around a working pressure cooker.'),
        questions: [
          mc('p8km-a1', 'real-world',
            q('Giả sử tiệm phở có hai nồi áp suất cùng kiểu, cùng lượng nước; nồi phải hơi rỉ quanh mép nắp, quả tạ nằm im, hầm lâu mềm. Nghi gì và kiểm thế nào?',
              'Suppose a pho shop has two identical cookers with equal water; the right one leaks steam around the rim, weight still, cooking slowly. What to suspect and check?'),
            [
              [q('Nghi bếp bên phải yếu lửa; vặn lửa thật to lên cho quả tạ lắc', 'Suspect a weak right burner; turn the flame up high to rock the weight'),
                q('Hơi đang rỉ quanh mép nắp rồi, vặn lửa to hơn có làm kín mép nắp lại không?', 'If steam is leaking at the rim, will a bigger flame seal the rim?')],
              [q('Nghi vòng cao su hở; thợ tắt bếp, đợi nguội hẳn, đổi hai vòng rồi nấu thử', 'Suspect a loose seal; adult cools both pots, swaps rings and retests'),
                q('Đổi hai vòng cao su khi nồi nguội hẳn giúp thấy ngay chỗ rỉ có đi theo vòng không.', 'Swapping rings once completely cool shows right away if the leak follows the ring.'), true],
              [q('Nghi quả tạ bị nặng quá; người lớn bỏ hẳn quả tạ ra rồi hầm tiếp', 'Suspect a heavy weight; an adult removes the weight and keeps cooking'),
                q('Bỏ quả tạ ra thì hơi thoát hết qua lỗ trên nắp, nồi có giữ được áp suất không?', 'Without the weight, steam escapes through the vent; can the pot hold pressure?')],
              [q('Nghi xương nồi phải già hơn; đổi sang loại xương khác và hầm thêm 1 giờ', 'Suspect tougher bones; switch bone type and simmer for 1 extra hour'),
                q('Hơi đang rỉ ra ở mép nắp và quả tạ nằm im: chuyện đó có do loại xương không?', 'Steam leaking at the rim while the weight stays still: could bones cause that?')]
            ],
            q('Hơi rỉ quanh mép nắp khiến áp suất không đủ đẩy quả tạ, đáng nghi nhất là vòng cao su hở. Người thợ tắt bếp, đợi nguội hẳn rồi đổi hai vòng cao su cho nhau để kiểm chứng.',
              'Rim leakage stops pressure from lifting the weight, pointing to the rubber ring. An adult switches off, cools both completely and swaps the rings to test.'),
            { svg: figA1, alt: q('Hai nồi áp suất: bên trái quả tạ lắc đều, bên phải hơi rỉ hai bên mép nắp kèm dấu hỏi.', 'Two cookers: left weight rocking steadily, right leaking steam at the rim with a question mark.') }),
          mc('p8km-a2', 'real-world',
            q('Giả sử xưởng muốn biết đổ nhiều nước hơn có làm quả tạ lâu lắc hơn không. So sao cho công bằng?',
              'Suppose a factory wants to test if adding more water makes the weight take longer to rock. How to compare fairly?'),
            [
              [q('Đổ 1 lít vô nồi nhỏ, 3 lít vô nồi to rồi bấm giờ tới lúc quả tạ lắc', 'Put 1 L in a small pot and 3 L in a big pot, timing until rocking'),
                q('Đổi cả cỡ nồi lẫn lượng nước thì sao biết thứ nào làm lâu lắc hơn?', 'If pot size changes along with water amount, how do you know which caused the delay?')],
              [q('Đổ 1 lít nước lạnh và 3 lít nước ấm trên cùng bếp rồi so thời gian', 'Put 1 L cold water and 3 L warm water on one stove and compare times'),
                q('Nhiệt độ nước ban đầu đã khác nhau rồi thì bấm giờ có công bằng không?', 'With different starting water temperatures, is timing them fair?')],
              [q('Đổi 1 lít và 3 lít trên cùng nồi nhưng vặn lửa to hơn cho mẻ 3 lít', 'Use 1 L and 3 L in one pot but turn the flame higher for the 3 L test'),
                q('Tăng lửa cho mẻ nhiều nước thì hai phép đo có cùng điều kiện bếp không?', 'If you raise the flame for 3 L, do both runs share the same stove heat?')],
              [q('Cùng nồi, bếp, độ nước đầu; chỉ đổi 1 lít, 2 lít, 3 lít, bấm giờ mỗi mức 3 lần', 'Same pot, stove, start temp; vary only 1 L, 2 L, 3 L, time 3 trials each'),
                q('Chỉ đổi lượng nước 1, 2, 3 lít, giữ nguyên nồi, bếp, nhiệt độ đầu và lặp 3 lần.', 'Only water volume varies across 1, 2 and 3 L while pot, stove and start temp stay fixed for 3 trials.'), true]
            ],
            q('Để so công bằng, chỉ đổi lượng nước 1 lít, 2 lít, 3 lít; giữ nguyên nồi, bếp và nhiệt độ nước ban đầu, bấm giờ tới lúc quả tạ lắc và lặp 3 lần mỗi mức.',
              'For a fair comparison, vary only 1 L, 2 L and 3 L of water; keep pot, stove and starting water temperature fixed, time until rocking and repeat 3 times each.'),
            { svg: figA2, alt: q('Ba khung vẽ mức nước 1 lít, 2 lít, 3 lít tăng dần kèm dấu hỏi.', 'Three frames showing rising water levels 1 L, 2 L and 3 L with a question mark.') }),
          {
            id: 'p8km-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ nghe nồi áp suất xì xì, đòi lấy khăn đè cái cục đang lắc trên nắp cho bớt kêu. Con nói gì và làm gì?',
              'A young child hears the pressure cooker hissing and wants to press a cloth onto the bobbing weight to quiet it. What do you say and do?'),
            figure: { svg: figA3, alt: q('Nồi áp suất đang xì hơi trên nắp chỉ mũi tên sang ô dấu hỏi xem con nói gì và làm gì.', 'Hissing pressure cooker pointing to a question mark box asking what you say and do.') },
            points: [
              q('Ngăn em ngay: không đè khăn, không chạm hay lại gần nồi.', 'Stop them at once: never press a cloth, touch or go near the pot.'),
              q('Giải thích cục đó xả bớt hơi để giữ nồi an toàn và hơi rất nóng.', 'Explain the weight vents hot steam to keep the cooker safe.'),
              q('Dắt em ra xa khu vực bếp và gọi người lớn tới trông.', 'Lead the child away from the stove and call an adult.')
            ],
            model: q('Em ơi đừng lấy khăn đè và đừng lại gần nồi nhé! Cục nhỏ đó đang xả bớt hơi để giữ áp suất trong nồi an toàn, mà hơi phụt ra rất nóng dễ bỏng tay lắm. Tụi mình ra ngoài bàn ngồi rồi gọi bà ngoại tới trông bếp nhé.',
              'Stop, do not press a cloth on it or go near the pot! That little weight is venting steam to keep the pressure safe, and the steam is scalding hot. Let\'s move away from the kitchen and call Grandma.'),
            explain: q('Không bao giờ đè hay che quả tạ đang xả hơi vì nó giữ áp suất an toàn và luồng hơi rất nóng dễ gây bỏng. Cần ngăn em ngay, dắt em ra xa bếp và gọi người lớn.',
              'Never cover or press a venting weight because it keeps pressure safe and scalding steam causes burns. Stop the child, move away from the stove and call an adult.')
          }
        ],
        mission: q('Ở nhà (không đụng bếp, không đụng nồi): lấy 1 chai nhựa mềm sạch, đổ hết nước, vặn nắp thật chặt rồi hai tay bóp nhẹ thân chai; sau đó mở nắp bóp lại; làm mỗi kiểu 3 lần, kẻ bảng ghi kiểu nào khó bóp hơn; viết 2 câu: khí bị nhốt đã làm gì khi con bóp, và chai này khác nồi áp suất ở chỗ nào (chai không đun nóng, khí bên trong là không khí chứ không phải hơi nước).',
          'At home (no stove, no cooker): take 1 clean soft plastic bottle, empty it, screw the cap tight and squeeze gently with both hands; then open the cap and squeeze again; repeat each 3 times and make a table of which is harder to squeeze; write 2 sentences: what trapped air did when squeezed, and how this differs from a pressure cooker (no heating, air inside instead of steam).')
      },
      review: {
        cards: [
          { id: 'p8km-r1', front: q('Vì sao nồi áp suất hầm xương mau mềm hơn nồi thường trên cùng một bếp?', 'Why does a pressure cooker soften bones faster than a plain pot on the same stove?'),
            back: q('Nắp kín giữ hơi làm áp suất tăng, nên nước sôi ở nhiệt độ cao hơn 100 °C. Nước nóng hơn giúp xương mềm mau hơn.', 'The sealed lid traps steam and raises pressure, so water boils above 100 °C. Hotter water softens bones faster.') },
          { id: 'p8km-r2', front: q('Quả tạ nhỏ trên nắp nồi áp suất có tác dụng gì khi kêu xì xì?', 'What is the job of the small bobbing weight on the lid when it hisses?'),
            back: q('Khi hơi đẩy mạnh hơn, quả tạ nhấc lên xả bớt hơi rồi lại ngồi xuống, giữ áp suất trong nồi ổn định ở một mức.', 'When steam pushes harder, the weight lifts to vent excess steam and settles back, holding pressure steady.') },
          { id: 'p8km-r3', front: q('Nêu hai con số thật có nguồn về nồi áp suất.', 'State two sourced real numbers about pressure cookers.'),
            back: q('Khi áp suất gấp khoảng hai lần khí quyển, nước sôi khoảng 121 °C; thời gian nấu thường còn khoảng một phần ba.', 'At about double atmospheric pressure, water boils around 121 °C; cooking time is usually about one-third.') },
          { id: 'p8km-r4', front: q('Vừa tắt bếp có xoay nắp nồi áp suất mở liền được không? Vì sao?', 'Can you open a pressure cooker right after turning off the stove? Why?'),
            back: q('Không: nước còn nóng quá 100 °C nên hơi vẫn ép mạnh lên nắp. Phải đợi nguội, chốt tụt xuống rồi người lớn mới mở.', 'No: water stays above 100 °C so steam still pushes hard. Wait until cool and the pin drops before an adult opens it.') },
          { id: 'p8km-r5', front: q('Cần giữ an toàn gì quanh nồi áp suất và xử lí sao nếu bị hơi nóng làm bỏng?', 'What safety rule applies around a pressure cooker, and what if steam causes a burn?'),
            back: q('Nồi áp suất là việc của người lớn: không chạm quả tạ, không mở nắp. Bị bỏng thì xả nước mát 20 phút và gọi người lớn.', 'Pressure cookers are for adults: never touch the weight or open the lid. For a burn, run cool water for 20 min and tell an adult.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
