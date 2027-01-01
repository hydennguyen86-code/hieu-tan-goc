/* Lesson: c8-cave-drip — Nhũ đá trong hang: sao giọt nước trong veo để lại đá? /
 * Cave stalactites: how does a clear drop leave stone behind?
 * Mở rộng KHTN 8 — Hoá học: Phản ứng hoá học và Muối.
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng;
 * một số liên kết ngoài trong đề bị bộ lọc URL chặn nên chỉ ghi tên tài liệu):
 * - Cục Công viên Quốc gia Hoa Kỳ (NPS — Ozark National Scenic Riverways: Speleothems) [trích]:
 *   nước mưa lấy CO₂ khi qua lớp đất, hoà tan calcite của đá vôi; vô hang thì CO₂ thoát ra như mở chai nước ngọt, calcite tách ra thành nhũ đá, măng đá.
 * - Cục Địa chất Hoa Kỳ (USGS — Caves and Karst report) [trích]:
 *   đá vôi gần như không tan trong nước tinh khiết; có CO₂ thì tan thành calcium bicarbonate; nhìn mà đừng sờ.
 * - Dales Rocks (Anh — Stalactites and Stalagmites) [trích]:
 *   nhũ đá vôi trung bình chỉ dài thêm khoảng 0,13 mm mỗi năm.
 * - BBC Science Focus (How long does it take stalagmites and stalactites to form) [trích]:
 *   nhũ đá vôi thường dài chưa tới 10 cm sau mỗi 1 000 năm.
 * - An toàn và giữ hang: Cục Công viên Quốc gia Hoa Kỳ (NPS — Junior Cave Scientist Booklet) [trích]:
 *   coi chừng chỗ đặt chân; nhũ đá dễ gãy, dầu trên tay làm đá đổi màu và ngưng lớn.
 * - Video tham khảo (kiểm 2027-01-01):
 *   + Ồ, Hoá Ra Là Thế!, https://www.youtube.com/watch?v=exOMa0HH5Zk [đọc trọn lời thoại, tiếng Việt]
 *   + Media & Methods Lab, ETH Zurich, https://www.youtube.com/watch?v=B6uA4Hzg73M [đọc trọn lời thoại, tiếng Anh]
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu trong câu hỏi (c1, c2, p3, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-cave-drip/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, oval = D.oval,
    stalactite = D.stalactite, stalagmite = D.stalagmite, drop = D.drop;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    ROCK = '#78716c', ROCK_LT = '#d6d3d1', STONE = '#fef3c7', STONE_DK = '#b45309',
    DROP = '#2563eb', SOIL = '#a16207', GRASS = '#16a34a', CO2 = '#ea580c';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|mm|cm|m³|lít|mol|năm|ngày|phút|câu|lần|giọt|khách|lượt|viên|tấm|trận)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (g|mm|cm|m³|L|mol|years?|days?|min|cases?|times?|drops?|guests?|groups?|pieces?|panes?|rains?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 4); }

  /* ===== Figures ===== */
  var figHook = card(
    rect(14, 14, 218, 160, '#f8fafc', LINE, 2, 10) +
    rect(22, 22, 202, 26, ROCK_LT, ROCK, 1.8, 4) +
    stalactite(76, 48, 24, 52) + stalactite(132, 48, 28, 62) + stalactite(186, 48, 22, 44) +
    drop(132, 126, 9, true) +
    stalagmite(132, 166, 36, 26) +
    rect(246, 32, 138, 124, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 106, '?', RED, 40) +
    lab(200, 210, 'nước trong sao để lại đá?', 'clear drop leaves stone?', BLUE),
    246
  );

  var figDissolve = card(
    rect(14, 14, 178, 130, '#fffbeb', SOIL, 2, 10) +
    rect(24, 34, 158, 26, SOIL, '#78350f', 1.6, 4) +
    path('M44,34 L42,22 M84,34 L86,20 M124,34 L122,22 M162,34 L164,22', GRASS, 2.2) +
    rect(24, 64, 158, 44, ROCK_LT, ROCK, 1.6, 4) +
    dot(64, 46, 4, CO2) + dot(104, 48, 4, CO2) + dot(142, 46, 4, CO2) +
    go(103, 56, 103, 126, DROP, 3) +
    rect(208, 14, 178, 130, '#eff6ff', DROP, 2, 10) +
    rect(218, 24, 158, 24, ROCK_LT, ROCK, 1.6, 4) +
    stalactite(297, 48, 26, 42) + drop(297, 106, 10, true) +
    dot(332, 86, 4.5, CO2) + dot(348, 74, 4.5, CO2) +
    lab(100, 178, 'tan vô nước', 'dissolves', SOIL) +
    lab(300, 178, 'tách lại đá', 'stone forms', DROP) +
    lab(200, 224, 'cùng là CaCO₃ đổi qua lại', 'same CaCO₃ switching', BLUE),
    256
  );

  var figMite = card(
    rect(14, 14, 372, 142, '#f8fafc', LINE, 2, 10) +
    rect(24, 22, 352, 24, ROCK_LT, ROCK, 1.8, 4) +
    stalactite(132, 46, 30, 50) + drop(132, 112, 8, true) +
    stalagmite(132, 148, 38, 26) +
    stalactite(268, 46, 26, 44) + drop(268, 108, 8, true) +
    stalagmite(268, 148, 36, 28) +
    lab(104, 190, 'nhũ ở trần', 'stalactite', STONE_DK) +
    lab(296, 190, 'măng ở nền', 'stalagmite', BLUE),
    224
  );

  var figRealNum = card(
    lab(200, 26, 'Hai con số thật', 'Two real numbers', INK) +
    rect(4, 62, 392, 58, '#fffbeb', STONE_DK, 2, 10) +
    lab(200, 86, 'dài thêm ≈ 0,13 mm/năm', 'grows ~0.13 mm/year', STONE_DK) +
    rect(4, 132, 392, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 154, '< 10 cm mỗi 1 000 năm', '< 10 cm per 1,000 years', BLUE),
    208
  );

  var figSummary = card(
    rect(16, 18, 168, 108, '#fffbeb', LINE, 2, 10) +
    rect(26, 30, 148, 22, SOIL, '#78350f', 1.5, 4) +
    rect(26, 56, 148, 26, ROCK_LT, ROCK, 1.5, 4) + drop(100, 104, 8, true) +
    rect(216, 18, 168, 108, '#eff6ff', LINE, 2, 10) +
    rect(226, 26, 148, 20, ROCK_LT, ROCK, 1.5, 4) + stalactite(300, 46, 24, 38) + stalagmite(300, 118, 30, 22) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'tan nhờ CO₂', 'dissolves w/ CO₂', SOIL) +
    lab(294, 168, 'ra lại CaCO₃', 'CaCO₃ returns', DROP) +
    lab(100, 228, 'lớn rất chậm', 'grows slowly', STONE_DK) +
    lab(300, 228, 'không sờ, bẻ', 'never touch', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(24, 32, 92, 22, ROCK_LT, ROCK, 1.5, 4) + stalactite(70, 54, 22, 46) + drop(70, 112, 6, true) +
    path('M123,30 V156', '#cbd5e1', 2) +
    rect(130, 32, 92, 22, ROCK_LT, ROCK, 1.5, 4) + stalactite(176, 54, 22, 24) +
    dot(150, 94, 4, CO2) + dot(176, 108, 4, CO2) + dot(202, 94, 4, CO2) + dot(164, 130, 4, CO2) + dot(192, 128, 4, CO2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'sao hang kín lớn chậm?', 'why slower in closed cave?', BLUE),
    246
  );

  var figC2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    drop(72, 62, 8, true) + rect(44, 126, 56, 8, '#cbd5e1', LINE, 1.6, 2) +
    drop(166, 54, 8, true) + drop(166, 80, 8, true) + drop(166, 106, 8, true) + rect(138, 126, 56, 8, '#cbd5e1', LINE, 1.6, 2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so chậm với nhanh sao chắc?', 'how test slow vs fast?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    rect(42, 62, 66, 62, '#f8fafc', LINE, 1.8, 6) +
    rect(134, 62, 66, 62, '#f8fafc', LINE, 1.8, 6) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'chuyện nào là phân huỷ?', 'which is decomposition?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    rect(26, 30, 194, 24, ROCK_LT, ROCK, 1.8, 4) +
    stalactite(123, 54, 34, 72) + drop(123, 140, 8, true) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Duy nhầm ở đâu?', 'where is Duy wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    rect(26, 48, 194, 12, SOIL, '#78350f', 1.5, 3) +
    rect(26, 64, 194, 28, ROCK_LT, ROCK, 1.6, 4) +
    stalactite(123, 92, 26, 46) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'mất rừng trên hang thì sao?', 'no forest above: what next?', RED),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#f8fafc', LINE, 2, 10, ' class="p4-tile"') +
    lab(101, 38, '25 g CaCO₃', '25 g of CaCO₃', INK) +
    rect(206, 14, 186, 64, '#e0f2fe', BLUE, 2, 10, ' class="p4-tile"') +
    lab(299, 38, '100 g/mol', '100 g / mol', BLUE) +
    rect(8, 88, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 112, '44 g/mol', '44 g / mol', AMBER) +
    rect(206, 88, 186, 64, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(299, 112, 'tính g CO₂?', 'grams CO₂?', GREEN) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'mấy gam CO₂ đã thoát ra?', 'how many g of CO₂ left?', RED),
    274
  );

  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  var figP6 = (function () {
    var rows = [
      ['A', '50 khách', '50 guests', '4 g/m³', '4 g / m³'],
      ['B', '5 khách', '5 guests', '1 g/m³', '1 g / m³'],
      ['C', '25 khách', '25 guests', '2 g/m³', '2 g / m³'],
      ['D', '15 khách', '15 guests', '3 g/m³', '3 g / m³']
    ];
    var s = lab(52, 28, 'Cách', 'Plan', INK) +
      lab(174, 28, 'Số khách', 'Guests', BLUE) +
      lab(318, 28, 'Khí CO₂', 'CO₂', CO2) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#cbd5e1', 1.4, 6) +
        same(52, y0 + 37, r[0], INK) +
        lab(174, y0 + 24, r[1], r[2], INK) +
        lab(318, y0 + 24, r[3], r[4], INK);
    });
    return card(s + lab(200, 340, 'cách nào đạt cả hai mức?', 'which plan meets both?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(24, 34, 92, 16, SOIL, '#78350f', 1.4, 3) +
    rect(130, 34, 92, 16, '#94a3b8', LINE, 1.8, 3) +
    rect(24, 54, 198, 22, ROCK_LT, ROCK, 1.5, 4) +
    stalactite(70, 76, 22, 42) + drop(70, 132, 7, true) +
    stalactite(176, 76, 22, 42) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'sao dãy phải khô hẳn?', 'why did right side dry up?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(34, 64, 72, 78, '#e0f2fe', DROP, 1.8, 6) +
    dot(54, 126, 6, STONE, STONE_DK, 1.4) + dot(70, 126, 6, STONE, STONE_DK, 1.4) + dot(86, 126, 6, STONE, STONE_DK, 1.4) +
    dot(56, 94, 3.5, CO2) + dot(82, 86, 3.5, CO2) +
    rect(132, 64, 72, 78, '#f8fafc', LINE, 1.8, 6) +
    dot(152, 126, 6, STONE, STONE_DK, 1.4) + dot(168, 126, 6, STONE, STONE_DK, 1.4) + dot(184, 126, 6, STONE, STONE_DK, 1.4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so hai nước sao công bằng?', 'how test both waters fairly?', BLUE),
    246
  );

  var figA3 = card(
    rect(20, 24, 210, 138, '#f8fafc', LINE, 2, 10) +
    rect(28, 32, 194, 22, ROCK_LT, ROCK, 1.6, 4) +
    stalactite(86, 54, 24, 48) + stalactite(166, 54, 28, 56) +
    path('M28,144 H222', '#64748b', 3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 198, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    238
  );

  var altDiss = q('Hai khung: bên trái nước mưa qua lớp đất lấy khí CO₂ hoà tan đá vôi; bên phải vô hang CO₂ thoát ra để lại vòng đá.',
    'Two frames: left rainwater picks up CO₂ in soil and dissolves limestone; right in the cave CO₂ leaves and stone stays.');
  var altMite = q('Sơ đồ trong hang: nhũ đá nhọn treo từ trần hang xuống và măng đá tròn mọc từ nền hang lên.',
    'Cave diagram: pointed stalactites hanging from the ceiling and rounded stalagmites rising from the floor.');
  var altReal = q('Hai khung số thật: nhũ đá vôi dài thêm khoảng 0,13 mm mỗi năm và thường dưới 10 cm mỗi 1 000 năm.',
    'Two real-number boxes: limestone stalactites grow ~0.13 mm per year and under 10 cm per 1,000 years.');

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
    id: 'c8-cave-drip',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Phản ứng hoá học: vì sao giọt nước trong veo nhỏ từ trần hang lại tạo thành nhũ đá và măng đá cứng qua hàng nghìn năm?',
      'A Chemical Reactions extension: how do crystal-clear water drops on a cave ceiling build hard stalactites and stalagmites over millennia?'),
    terms: [
      q('phản ứng hoá học', 'chemical reaction'),
      q('chất phản ứng', 'reactant'),
      q('sản phẩm', 'product'),
      q('muối', 'salt'),
      q('tan', 'soluble'),
      q('không tan', 'insoluble'),
      q('khối lượng mol', 'molar mass'),
      q('số mol', 'moles')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Ồ, Hoá Ra Là Thế!', verified: '2027-01-01',
        title: q('Thạch nhũ và măng đá hình thành như thế nào?', 'How stalactites and stalagmites form (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=exOMa0HH5Zk' },
      { kind: 'video', lang: 'en', source: 'Media & Methods Lab, ETH Zurich', verified: '2027-01-01',
        title: q('Măng đá hình thành ra sao (tiếng Anh)', 'How does a stalagmite form?'),
        url: 'https://www.youtube.com/watch?v=B6uA4Hzg73M' }
    ],
    steps: {
      hook: {
        scenario: q('Cả nhà đi coi động Phong Nha. Trên trần hang treo lủng lẳng những khối đá nhọn, đầu mỗi khối có một giọt nước trong veo chực rớt. Người dẫn đường nói mấy khối đá đó do chính giọt nước làm ra.',
          'Your family visits Phong Nha Cave. Pointed stone icicles hang from the ceiling, each tipped with a clear water drop. The guide says those drops built the stone.'),
        prompt: q('Nước nhìn trong veo như vậy thì phần đá tạo nên khối nhũ ở đâu mà ra?',
          'If the water looks completely clear, where does the stone in a stalactite come from?'),
        figure: { svg: figHook, alt: q('Trần hang xám nâu có ba nhũ đá trắng ngà, giọt nước xanh nhỏ xuống măng đá và khung dấu hỏi.', 'Grey-brown cave ceiling with ivory stalactites, a blue drop falling toward a stalagmite, and a question mark box.') },
        options: [
          { text: q('Nước chảy trong hang lạnh quá nên tự đông cứng lại biến thành đá vôi', 'Cold cave water freezes solid and slowly turns into hard limestone rock') },
          { text: q('Đá vôi tan vô nước; vô hang khí CO₂ thoát ra để lại đá', 'Limestone dissolves in water; in caves CO₂ leaves and stone forms') },
          { text: q('Gió thổi bụi đất từ ngoài cửa hang bám dày lên đầu các giọt nước ướt', 'Wind blows outdoor soil dust that sticks thick onto the wet water drops') }
        ],
        answer: 1,
        reveal: q('Nước mưa lấy CO₂ trong đất rồi hoà tan đá vôi thành muối tan Ca(HCO₃)₂ nên nước vẫn trong veo; vô hang CO₂ thoát ra, CaCO₃ không tan tách lại từng vòng mỏng.',
          'Rainwater picks up soil CO₂ and dissolves limestone into clear soluble Ca(HCO₃)₂; in the cave CO₂ escapes and insoluble CaCO₃ stays as thin rings.')
      },
      explore: {
        intro: q('Khối nhũ mẫu mỗi năm bám thêm 10 g đá ở trò 1 là tình huống giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The 10 g per year stalactite in game 1 is a supposed model. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'c8-cave-drip/lab',
        tasks: [
          { id: 'c8nd-t1', auto: true, text: q('Mở Đá bám nhiều hay ít? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More stone deposited or less? Get 4 cases right on the first guess.') },
          { id: 'c8nd-t2', auto: true, text: q('Mở Chất nào đây? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which substance is this? Get 4 cases right on the first guess.') },
          { id: 'c8nd-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm đá bám nhiều hơn, ít hơn hay gần như vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes leave more stone, less, or about the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Hai phản ứng hoá học ngược chiều nhau tạo nhũ đá', 'Two reverse chemical reactions build stalactites'),
            items: [
              { svg: figDissolve, alt: altDiss,
                text: q('Nước mưa có CO₂ hoà tan đá vôi: CaCO₃ + CO₂ + H₂O → Ca(HCO₃)₂ (**muối** **tan**).', 'Rainwater with CO₂ dissolves limestone: CaCO₃ + CO₂ + H₂O → Ca(HCO₃)₂ (**soluble** **salt**).') },
              { svg: figMite, alt: altMite,
                text: q('Vô hang, CO₂ thoát ra như mở nước ngọt: Ca(HCO₃)₂ → CaCO₃ (**không tan**) + CO₂ + H₂O.', 'In the cave, CO₂ escapes like opened soda: Ca(HCO₃)₂ → CaCO₃ (**insoluble**) + CO₂ + H₂O.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nhũ đá là nước khô đi để lại bụi bẩn? Không: phần lớn là CaCO₃ sinh ra khi CO₂ thoát khỏi giọt nước.', 'Are stalactites dried dirt? No: mostly CaCO₃ formed when CO₂ escapes from the water drop.') },
          {
            type: 'check',
            question: mc('c8nd-c1', 'explain',
              q('Giả sử hai hang có giọt nước giống nhau, rớt đều như nhau; hang một thoáng gió, hang hai kín mít nên nhiều CO₂. Vì sao nhũ hang hai lớn chậm hơn?',
                'Suppose two neighbouring caves have identical drips; cave one is airy while cave two is sealed with CO₂-rich air. Why do stalactites grow slower in cave two?'),
              [
                [q('Hang kín không có luồng gió thổi qua nên giọt nước không kịp khô thành đá', 'Closed caves lack wind so the water drops cannot dry out into stone'),
                  q('Nếu chỉ cần nước khô đi thì đá phải nằm sẵn ở dạng nào trong giọt nước?', 'If drying alone did it, in what form would the stone already sit in the drop?')],
                [q('Không khí đã nhiều CO₂ nên CO₂ trong giọt khó thoát ra, ít đá tách ra hơn', 'Cave air already holds lots of CO₂, so drop CO₂ escapes poorly and less stone forms'),
                  q('Khi CO₂ trong giọt nước khó thoát ra ngoài thì phản ứng tạo CaCO₃ diễn ra ít hơn hẳn.', 'When CO₂ struggles to leave the drop, far less CaCO₃ separates out as stone.'), true],
                [q('Khí CO₂ trong không khí hang kín tự ăn mòn làm gãy vụn lớp nhũ đá khô', 'CO₂ gas in the closed cave air corrodes and crumbles the dry stalactite rock'),
                  q('Nhũ bị gãy vụn thì nền hang phải có gì? Đề có nói vậy không?', 'If stalactites crumbled, what would lie on the floor? Does the question say so?')],
                [q('Hang kín tối hơn hang thoáng nên khối đá vôi thiếu ánh sáng để dài thêm', 'Closed caves are darker than airy ones so the limestone lacks light to grow'),
                  q('Đá là sinh vật cần ánh sáng để lớn, hay là chất sinh ra từ phản ứng?', 'Is stone a living thing that needs light, or a substance made by a reaction?')]
              ],
              q('Muốn CaCO₃ tách ra thành đá, khí CO₂ phải thoát khỏi giọt nước. Hang kín đã nhiều CO₂ nên CO₂ trong giọt khó thoát ra, khiến nhũ đá lớn chậm hơn hẳn.',
                'CaCO₃ forms only as CO₂ escapes the water drop. In a sealed CO₂-rich cave, CO₂ leaves the drop poorly, so stalactites grow much slower.'),
              { svg: figC1, alt: q('Hai hang cạnh nhau: hang trái thoáng có nhũ dài, hang phải nhiều chấm cam CO₂ có nhũ ngắn, kèm dấu hỏi.', 'Two caves side by side: airy left cave with long stalactite, CO₂-rich right cave with short one, beside a question mark.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật về tốc độ lớn rất chậm của nhũ đá', 'Two real numbers on how slowly stalactites grow'),
            items: [
              { svg: figRealNum, alt: altReal,
                text: q('Trang địa chất Dales Rocks (Anh): nhũ đá vôi trung bình chỉ dài thêm khoảng 0,13 mm mỗi năm.', 'Dales Rocks (UK): limestone stalactites grow on average only about 0.13 mm per year.') },
              { svg: figMite, alt: altMite,
                text: q('BBC Science Focus: nhũ đá vôi thường dài chưa tới 10 cm sau mỗi 1 000 năm.', 'BBC Science Focus: limestone stalactites usually grow less than 10 cm every 1,000 years.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nước trong veo thì chỉ có nước thôi? Không: muối Ca(HCO₃)₂ đã tan hẳn vào nước nên mắt thường không thấy.', 'Is crystal-clear water pure water? No: soluble Ca(HCO₃)₂ dissolves completely so eyes cannot see it.') },
          {
            type: 'check',
            question: mc('c8nd-c2', 'real-world',
              q('Giả sử nhóm khoa học muốn biết giọt rớt chậm có để lại nhiều đá hơn giọt rớt nhanh không. Cách thử nào chắc nhất?',
                'Suppose scientists want to know if slower drips leave more stone than faster drips. Which test is clearest?'),
              [
                [q('Cho rớt chậm bằng nước lấy trong hang còn rớt nhanh dùng nước máy ở phòng', 'Use cave water for the slow drips and tap water in the lab for the fast drips'),
                  q('Dùng hai loại nước khác hẳn nhau thì sao biết lượng đá khác nhau do tốc độ rớt hay do nước?', 'Using two different waters mixes water chemistry with drip speed, right?')],
                [q('Cho rớt chậm đúng 1 lít nước hang còn rớt nhanh cho chảy 5 lít rồi đem cân đá', 'Drip 1 L of cave water slowly but run 5 L fast, then weigh the stone left'),
                  q('Tổng lượng nước 1 lít và 5 lít chênh nhau năm lần thì so khối lượng đá có công bằng không?', 'If total water volumes are 1 L versus 5 L, can you compare deposited stone fairly?')],
                [q('Nhìn một khối nhũ thật dài trong hang rồi đoán ngày xưa giọt ở đó rớt rất chậm', 'Look at one very long stalactite inside a cave and guess that it once dripped very slowly'),
                  q('Con có biết khối nhũ đó đã lớn trong bao nhiêu năm không?', 'Do you know how many years that stalactite has been growing?')],
                [q('Cùng nước hang, cùng phòng; 3 tấm kính rớt chậm, 3 tấm rớt nhanh, mỗi tấm 1 lít, cân đá', 'Same cave water and room; 3 panes slow, 3 panes fast, 1 L each, then weigh stone'),
                  q('Giữ cùng nước hang, cùng phòng, cùng 1 lít mỗi tấm và lặp 3 tấm mỗi kiểu giúp so sánh chắc chắn.', 'Keeping cave water, room, and 1 L fixed across 3 panes per rate gives a clear test.'), true]
              ],
              q('Giữ nguyên cùng loại nước hang, cùng phòng, mỗi tấm đúng 1 lít và dùng 3 tấm rớt chậm so với 3 tấm rớt nhanh rồi cân đá bám mới tách riêng được ảnh hưởng của tốc độ rớt.',
                'Keeping the same cave water, room, and 1 L per pane across 3 slow and 3 fast panes before weighing the stone isolates drip speed fairly.'),
              { svg: figC2, alt: q('Hai tấm kính dưới giọt rớt thưa và giọt rớt dày cạnh khung dấu hỏi.', 'Two glass panes under slow and fast water drops beside a question mark box.') })
          },
          { type: 'callout', kind: 'warning', text: q('Vô hang phải đi cùng người lớn và người dẫn đường, đi đúng lối vì nền trơn. Chỉ nhìn, không sờ, không bẻ nhũ đá.',
            'Enter caves only with adults and a guide, staying on paths on slippery floors. Look only—never touch or break stalactites.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: đá vôi tan nhờ CO₂, tách lại CaCO₃ trong hang, lớn rất chậm và không sờ hay bẻ.', 'Summary: limestone dissolves with CO₂, CaCO₃ returns in caves, grows slowly, never touch.') },
        keyPoints: [
          { svg: figDissolve, alt: altDiss, text: q('Nước lấy CO₂ từ đất, hoà tan đá vôi thành Ca(HCO₃)₂.', 'Water gains soil CO₂ and dissolves limestone into Ca(HCO₃)₂.') },
          { svg: figMite, alt: altMite, text: q('Vô hang, CO₂ thoát ra làm CaCO₃ không tan bám lại.', 'In caves, CO₂ escapes so insoluble CaCO₃ stays behind.') },
          { svg: figRealNum, alt: altReal, text: q('Nhũ lớn chậm: khoảng 0,13 mm/năm, dưới 10 cm/1 000 năm.', 'Grows slowly: ~0.13 mm/year, under 10 cm per 1,000 years.') },
          { svg: figHook, alt: q('Đi hang cùng người lớn, chỉ nhìn không sờ hay bẻ.', 'Visit caves with adults; look only, never touch or break.'), text: q('Đi đúng lối cùng người lớn; chỉ nhìn, không sờ hay bẻ.', 'Stay on paths with adults; look only, never touch or break.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Nối với bài Phản ứng hoá học: tạo nhũ đá gồm hai phản ứng đổi qua lại giữa chất phản ứng và sản phẩm.', 'Links to Chemical reactions: stalactite growth uses two reverse reactions between reactants and products.') },
          { lesson: 'c8-salts', note: q('Nối với bài Muối: Ca(HCO₃)₂ là muối tan còn CaCO₃ là muối không tan bám lại thành đá.', 'Links to Salts: Ca(HCO₃)₂ is a soluble salt while insoluble CaCO₃ stays behind as stone.') }
        ]
      },
      practice: {
        questions: [
          mc('c8nd-p1', 'connect',
            q('Nối với bài Phản ứng hoá học: một chất biến thành nhiều chất mới gọi là phản ứng phân huỷ. Chuyện nào dưới đây cũng là kiểu đó?',
              'Link to Chemical reactions: one substance turning into several new ones is decomposition. Which case below is also that type?'),
            [
              [q('Nung đá vôi ở nhiệt độ cao thành vôi sống và khí CO₂ thoát ra', 'Heating limestone in a kiln into quicklime and escaping CO₂ gas'),
                q('Một chất ban đầu là đá vôi (CaCO₃) biến thành hai chất mới là vôi sống (CaO) và khí CO₂.', 'One starting substance (CaCO₃) breaks into two new substances: quicklime (CaO) and CO₂.'), true],
              [q('Khuấy muỗng đường trắng cho tan đều trong li nước lọc mát', 'Stirring a spoon of white sugar until it dissolves in cool water'),
                q('Đường tan trong nước có sinh ra chất mới không hay chỉ là biến đổi vật lí?', 'Does dissolving sugar in water form any new substance, or is it just a physical change?')],
              [q('Đinh sắt để ngoài mưa gặp oxygen và nước biến thành lớp gỉ sắt', 'An iron nail in rain meeting oxygen and water to form iron rust'),
                q('Ở đây nhiều chất kết hợp lại hay một chất ban đầu tách thành nhiều chất mới?', 'Here, do several substances combine, or does one single substance break apart?')],
              [q('Viên nước đá để trên bàn tan dần thành nước lỏng trong suốt', 'An ice cube sitting on a table melting into clear liquid water'),
                q('Nước đá chảy thành nước lỏng vẫn là cùng một chất nước hay có tạo chất mới?', 'When ice melts to liquid water, is it still the same substance or new substances?')]
            ],
            q('Nung đá vôi (CaCO₃ → CaO + CO₂) là phản ứng phân huỷ từ một chất ra hai chất mới; đường tan và nước đá tan là biến đổi vật lí, còn sắt gỉ có nhiều chất phản ứng.',
              'Heating limestone (CaCO₃ → CaO + CO₂) breaks one substance into two new ones; sugar dissolving and ice melting are physical changes, while rusting combines reactants.'),
            { svg: figP1, alt: q('Hai khung trung tính tượng trưng các biến đổi hoá học cạnh khung dấu hỏi.', 'Two neutral boxes representing chemical changes beside a question mark box.') }),
          mc('c8nd-p2', 'find-error',
            q('Bạn Duy nói: “Nhũ đá là đá trên trần hang bị nóng mềm ra rồi chảy thòng xuống giống sáp đèn cầy.” Bạn Duy nhầm ở đâu?',
              'Duy says: “Stalactites are ceiling rock that softens and drips down like candle wax.” Where is Duy wrong?'),
            [
              [q('Nhầm vì đá vôi chỉ mềm ra khi có suối nước nóng ngầm chảy ngay phía trên', 'Wrong because limestone only softens when a hot underground spring flows just above it'),
                q('Muốn đá mềm chảy phải nóng cỡ nào? Nước suối nóng có tới mức đó không?', 'How hot must rock be to flow? Could a hot spring ever reach that?')],
              [q('Nhầm vì nhũ đá là do măng đá từ dưới nền mọc cao lên đụng trần rồi treo ngược lại', 'Wrong because stalactites are floor stalagmites that grew up and hung upside down'),
                q('Con nhìn đầu nhọn của khối nhũ: giọt nước đang đi lên hay đi xuống?', 'Look at the pointed tip: is the water drop moving up or down?')],
              [q('Nhầm vì đá không chảy; đá tan vô nước thành chất khác rồi tách lại ở đầu giọt nước', 'Wrong: rock does not melt; it dissolves into another salt and reforms at the drop tip'),
                q('Đá vôi không mềm chảy như sáp; nó phản ứng tạo muối tan Ca(HCO₃)₂ rồi tách lại thành CaCO₃.', 'Limestone never melts like wax; it forms soluble Ca(HCO₃)₂ and turns back into CaCO₃.'), true],
              [q('Nhầm vì nhũ đá thực chất là rễ cây từ trên mặt đất mọc xuyên trần hang hoá cứng lại', 'Wrong because stalactites are tree roots growing through the ceiling and hardening'),
                q('Thành phần chính của nhũ đá là muối CaCO₃ tách ra từ nước hay là rễ cây?', 'Are stalactites built from CaCO₃ left by water drops or from tree roots?')]
            ],
            q('Đá vôi không mềm chảy như sáp đèn cầy. Nó hoà tan vào nước có CO₂ thành Ca(HCO₃)₂ rồi tách trở lại thành CaCO₃ rắn ở đầu giọt nước trên trần hang.',
              'Limestone does not melt like candle wax. It dissolves in CO₂-rich water as Ca(HCO₃)₂ and reforms as solid CaCO₃ at the ceiling drop tip.'),
            { svg: figP2, alt: q('Nhũ đá trắng ngà treo dưới trần hang có giọt nước xanh ở đầu, kèm dấu hỏi.', 'Ivory stalactite hanging from a cave ceiling with a blue drop at its tip beside a question mark.') }),
          mc('c8nd-p3', 'what-if',
            q('Giả sử rừng phía trên hang bị chặt trụi, lớp đất mỏng dần, còn rất ít rễ cây và lá mục. Nhiều năm sau nhũ trong hang dễ ra sao?',
              'Suppose the forest above a cave is cleared and soil thins, leaving few roots and decaying leaves. Years later, how will cave stalactites likely change?'),
            [
              [q('Lớn nhanh hơn hẳn, vì mất cây che nên ánh nắng chiếu thẳng làm đá vôi dễ tan hơn', 'Grow much faster, because sunlight heats the bare rock and makes limestone dissolve faster'),
                q('Nắng chiếu trên mặt núi thì có giúp nước mưa lấy thêm chất gì để hoà tan đá không?', 'Does sun on the hill help rainwater pick up anything that dissolves stone?')],
              [q('Lớn y hệt như cũ, vì nước mưa tinh khiết tự hoà tan đá vôi rất mạnh không cần đất', 'Grow just the same, because pure rainwater easily dissolves limestone without any soil'),
                q('Nước mưa nhỏ thẳng lên đá vôi, không qua đất, thì mạnh hay yếu hơn nước đã ngấm qua đất?', 'Is rain falling straight on limestone stronger or weaker than water that soaked through soil?')],
              [q('Lớn nhanh hơn một chút, vì đất mỏng nên nước mưa xuống tới hang mau hơn', 'Grow slightly faster, because thin soil lets rainwater reach the cave sooner'),
                q('Nước xuống mau hơn, nhưng mỗi giọt mang theo nhiều hay ít đá đã tan?', 'Water arrives sooner, but does each drop carry more or less dissolved stone?')],
              [q('Dễ lớn chậm lại: đất ít CO₂ nên nước hoà tan ít đá vôi, tới hang ít đá bám hơn', 'Likely slow down: less soil CO₂ dissolves less limestone, so less stone is left inside'),
                q('Ít rễ và lá mục làm đất nghèo CO₂, nước hoà tan ít CaCO₃ nên lượng đá bám ở nhũ giảm.', 'Fewer roots and leaves mean less soil CO₂, dissolving less CaCO₃ so stalactites grow slower.'), true]
            ],
            q('Rễ cây và lá mục là nguồn sinh CO₂ chính trong đất. Mất rừng làm đất nghèo CO₂, nước mưa hoà tan ít đá vôi hơn nên nhũ đá trong hang dễ lớn chậm lại.',
              'Roots and decaying leaves supply most soil CO₂. Clearing the forest lowers soil CO₂, so rainwater dissolves less limestone and stalactites grow slower.'),
            { svg: figP3, alt: q('Lớp đất mỏng trơ trụi trên trần đá vôi và nhũ đá bên dưới kèm khung dấu hỏi.', 'Thin bare soil over limestone rock and a stalactite below beside a question mark box.') }),
          {
            id: 'c8nd-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử khúc nhũ thêm 25 g CaCO₃ theo Ca(HCO₃)₂ → CaCO₃ + CO₂ + H₂O. Biết CaCO₃ = 100 g/mol, CO₂ = 44 g/mol. Mấy gam CO₂ thoát ra?',
              'Suppose a stalactite gains 25 g of CaCO₃ via Ca(HCO₃)₂ → CaCO₃ + CO₂ + H₂O. Given molar mass CaCO₃ = 100 g/mol and CO₂ = 44 g/mol, how many grams of CO₂ escaped?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu: 25 g CaCO₃, 100 g mỗi mol, CO₂ 44 g mỗi mol, hỏi số gam CO₂.', 'Four tiles: 25 g CaCO₃, 100 g/mol, CO₂ 44 g/mol, asking for grams of CO₂.') },
            answer: 11, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 25, feedback: q('Đây là khối lượng của chất nào trong phương trình? Đề hỏi chất nào?', 'Which substance has this mass in the equation? Which one is asked for?') },
              { value: 44, feedback: q('Con đang tính cho mấy mol? Khúc nhũ thêm được mấy mol đá?', 'How many moles is that for? How many moles of stone were added?') },
              { value: 0.25, feedback: q('Con số này đang tính bằng mol hay bằng gam? Đề hỏi đơn vị nào?', 'Is this number in moles or grams? Which unit is asked for?') }
            ],
            wrongFeedback: q('Khúc nhũ thêm được bao nhiêu phần của một mol đá, và mỗi mol đá đi kèm mấy mol khí?', 'What part of a mole of stone was added, and how many moles of gas go with each mole of stone?'),
            hint: q('Nhìn hệ số trong phương trình: một mol đá sinh ra thì mấy mol khí thoát đi?', 'Look at the coefficients: for one mole of stone formed, how many moles of gas leave?'),
            explain: q('Số mol CaCO₃ = 25 ÷ 100 = 0,25 mol. Theo phương trình, số mol CO₂ bằng 0,25 mol nên khối lượng CO₂ thoát ra là 0,25 × 44 = 11 g.',
              'Moles of CaCO₃ = 25 ÷ 100 = 0.25 mol. By the equation, moles of CO₂ = 0.25 mol, so escaped CO₂ mass = 0.25 × 44 = 11 g.')
          },
          {
            id: 'c8nd-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng sau theo đúng thứ tự hình thành một vòng đá mỏng trên nhũ đá.',
              'Put these 5 stages in order for forming one thin stone ring on a stalactite.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Nước mưa ngấm qua lớp đất lấy thêm CO₂', 'Rainwater seeps through soil and picks up CO₂') },
              { text: q('Nước len vô khe đá và hoà tan đá vôi', 'Water slips into cracks and dissolves limestone') },
              { text: q('Giọt nước ló ra ở trần hang gặp không khí', 'A water drop emerges on the ceiling into cave air') },
              { text: q('Khí CO₂ thoát khỏi giọt nước ra ngoài', 'CO₂ gas escapes out of the water drop') },
              { text: q('CaCO₃ không tan bám thành vòng đá mỏng', 'Insoluble CaCO₃ stays as a thin stone ring') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Nước mưa lấy CO₂ từ đất, len qua khe hoà tan đá vôi thành muối tan; tới trần hang gặp không khí, CO₂ thoát ra làm CaCO₃ bám lại thành vòng mỏng.',
              'Rainwater gains soil CO₂ and dissolves limestone; on the ceiling, CO₂ escapes into cave air and insoluble CaCO₃ stays as a thin ring.')
          },
          mc('c8nd-p6', 'real-world',
            q('Bốn cách đón khách giả sử: 5 tới 50 khách/lượt, 1 tới 4 g CO₂/m³. Cần ít nhất 20 khách và nhiều nhất 2 g CO₂. Chọn cách nào?',
              'Four supposed tour plans: 5 to 50 guests/group, 1 to 4 g CO₂/m³ cave air. Managers need at least 20 guests and at most 2 g CO₂. Which plan?'),
            [
              [q('Cách A, vì đón được đông khách nhất bảng tới 50 khách mỗi lượt', 'Plan A, because it welcomes the largest group in the table at 50 guests'),
                q('Cách A đón 50 khách, nhưng 4 g CO₂/m³ có đạt yêu cầu nhiều nhất 2 g CO₂ không?', 'Plan A takes 50 guests, yet does 4 g CO₂/m³ meet the 2 g CO₂ limit?')],
              [q('Cách B, vì giữ lượng khí CO₂ thấp nhất bảng chỉ 1 g CO₂/m³', 'Plan B, because it keeps cave CO₂ lowest in the table at 1 g/m³'),
                q('Cách B chỉ có 1 g CO₂/m³, nhưng 5 khách mỗi lượt có đạt ít nhất 20 khách không?', 'Plan B has only 1 g CO₂/m³, yet do 5 guests reach at least 20 guests?')],
              [q('Cách C, vì đón 25 khách mỗi lượt và giữ mức 2 g CO₂/m³', 'Plan C, taking 25 guests per group while keeping CO₂ at 2 g/m³'),
                q('Cả hai yêu cầu đều đạt: 25 khách nhiều hơn 20 và CO₂ vừa đúng mức 2 g/m³.', 'Both needs are met: 25 guests is above 20 and CO₂ sits right at the 2 g/m³ limit.'), true],
              [q('Cách D, vì cả 15 khách và 3 g CO₂ đều nằm ở khoảng giữa bảng', 'Plan D, because both 15 guests and 3 g CO₂ sit in the middle range'),
                q('So 15 với 20 khách và 3 với 2 g CO₂/m³: cách D có đạt yêu cầu cột nào không?', 'Compare 15 against 20 guests and 3 against 2 g CO₂/m³: does Plan D pass either?')]
            ],
            q('Cách A vượt mức CO₂ (4 g/m³), cách B quá ít khách (5 khách), cách D trượt cả hai (15 khách; 3 g/m³). Chỉ cách C (25 khách; 2 g/m³) đạt cả hai mức.',
              'Plan A exceeds CO₂ (4 g/m³), Plan B has too few guests (5), and Plan D misses both (15 guests, 3 g/m³). Only Plan C (25 guests, 2 g/m³) meets both.'),
            { svg: figP6, alt: q('Bảng bốn cách đón khách giả sử A, B, C, D với số khách và lượng CO₂ trên mét khối.', 'Table of four supposed tour plans A, B, C, D with guest counts and CO₂ per cubic metre.') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử về kiểm chứng sự hình thành nhũ đá và một tình huống bảo vệ hang động thực tế.',
          'Two supposed cave-science test scenarios and one real-life cave protection situation.'),
        questions: [
          mc('c8nd-a1', 'real-world',
            q('Giả sử trong cùng một hang, dãy nhũ trái vẫn nhỏ giọt đều, dãy phải khô hẳn từ hôm phía trên đổ xi măng làm bãi xe. Nghi gì và kiểm sao?',
              'Suppose inside one cave, left stalactites still drip steadily while right ones went dry after a concrete parking lot was paved above. Suspect what and test how?'),
            [
              [q('Nghi xi măng chặn nước mưa ngấm; gỡ nửa bãi xe, nửa kia giữ nguyên, đếm giọt dưới hai nửa sau 5 trận mưa', 'Suspect concrete blocks rain; remove half the paving, keep half, count drips per min below both after 5 rains'),
                q('Gỡ một nửa mặt bãi xe và giữ nguyên nửa kia làm đối chứng, đếm giọt sau 5 trận mưa sẽ kiểm rõ nguyên nhân.', 'Removing half the paving while keeping the other half as control and counting drips after 5 rains tests it clearly.'), true],
              [q('Nghi dãy nhũ bên phải bị bụi xe bay xuống bít lỗ; dùng vòi nước rửa sạch trần hang bên phải rồi nhìn thử một lần', 'Suspect car dust plugged the right ceiling; spray the right ceiling with a hose and check once on a dry afternoon'),
                q('Dãy phải khô từ đúng hôm nào? Xịt nước trong hang có kiểm được chuyện đó không?', 'On exactly which day did the right row dry up? Does spraying inside test that?')],
              [q('Nghi nhiệt độ bên phải hang tăng cao; tắt toàn bộ đèn chiếu sáng bên phải rồi đo nhiệt độ nền hang sau 10 phút', 'Suspect the right cave side got warmer; turn off all lights on the right side and measure floor heat after 10 min'),
                q('Tắt đèn rồi đo nền hang thì con có biết nước trên trần đi đâu không?', 'Would lights and floor heat tell you where the ceiling water went?')],
              [q('Nghi khí CO₂ bên phải ít hơn bên trái; mở thêm quạt lớn thổi gió từ cửa hang vào dãy bên phải trong suốt 2 giờ', 'Suspect lower CO₂ on the right side; run a large fan blowing air from the cave mouth toward the right for 2 hours'),
                q('Dãy phải không còn giọt nào; vậy gió thổi vô thì có giọt trở lại không?', 'The right row has no drops at all; would a breeze bring them back?')]
            ],
            q('Mặt xi măng chặn nước mưa ngấm qua đất và khe đá xuống trần hang. Ban quản lí gỡ một nửa mặt bãi cho nước ngấm, giữ nguyên nửa kia rồi đếm giọt mỗi phút dưới hai nửa sau 5 trận mưa.',
              'Concrete blocks rainwater from seeping through soil and rock cracks. Managers remove half the lot, keep half intact, and count drips per minute below both halves after 5 rains.'),
            { svg: figA1, alt: q('Trần hang có hai nửa: bên trái đất nâu nhỏ giọt, bên phải mặt xi măng xám khô hẳn, kèm dấu hỏi.', 'Cave ceiling with two halves: brown soil dripping on left, grey concrete dry on right, beside a question mark.') }),
          mc('c8nd-a2', 'real-world',
            q('Giả sử lớp con muốn biết nước nhiều CO₂ có hoà tan đá vôi nhiều hơn nước thường không. So sao cho công bằng?',
              'Suppose your class wants to know if CO₂-rich water dissolves more limestone than plain water. How test fairly?'),
            [
              [q('Cho 3 viên đá to ngâm nước có ga ấm và 3 viên đá nhỏ ngâm nước lọc lạnh rồi nhìn mắt xem bên nào đục hơn', 'Soak 3 big limestone pieces in warm sparkling water and 3 small ones in cold tap water, then check cloudiness'),
                q('Khác cỡ viên đá, khác nhiệt độ nước và chỉ nhìn bằng mắt thì không thể so công bằng được.', 'Different stone sizes, water temperatures, and eyeing cloudiness make the test unfair.')],
              [q('Cô làm: 6 viên đá vôi nặng bằng nhau, 3 viên nước có ga không đường, 3 viên nước lọc, cùng nhiệt độ, 3 ngày cân lại', 'Teacher: 6 equal-mass pieces, 3 plain sparkling, 3 filtered water, same volume and heat, dry and weigh at 3 days'),
                q('Giữ bằng nhau khối lượng đá, lượng nước, nhiệt độ, dùng nước có ga không đường lặp 3 viên và cân lại sau 3 ngày sẽ công bằng.', 'Equal stone mass, water volume, and temperature with 3 pieces each and weighing after 3 days is fair.'), true],
              [q('Ngâm 1 viên đá vôi vào nước ngọt có ga chứa đường và 1 viên vào nước lọc trong 10 phút rồi so khối lượng', 'Soak 1 limestone piece in sugary soda and 1 in filtered water for 10 min, then compare both masses'),
                q('Ngoài khí CO₂, nước ngọt còn có gì khác nước lọc, và một viên thì có đủ chắc không?', 'Besides CO₂, how else does soda differ from filtered water, and is one piece enough?')],
              [q('Thả 6 viên đá vôi vào cùng một cốc nước có ga không đường rồi vớt từng viên ra cân sau mỗi ngày', 'Drop all 6 limestone pieces into one cup of sparkling water and pull one out to weigh each day'),
                q('Không có nhóm viên đá ngâm nước lọc đối chứng thì sao so được với nước thường?', 'Without a comparison group in filtered water, you cannot compare against plain water.')]
            ],
            q('Cô làm thí nghiệm công bằng: dùng 6 viên đá vôi nặng bằng nhau, 3 viên ngâm nước có ga không đường và 3 viên ngâm nước lọc, cùng lượng nước và nhiệt độ, sau 3 ngày lau khô cân lại.',
              'A fair teacher-led test uses 6 equal-mass limestone pieces, 3 in unsweetened sparkling water and 3 in filtered water at the same volume and temperature, dried and weighed after 3 days.'),
            { svg: figA2, alt: q('Hai cốc nước có ba viên đá vôi giống nhau: cốc trái có chấm cam CO₂, cốc phải nước lọc, kèm dấu hỏi.', 'Two cups with three identical limestone pieces each: left with orange CO₂ dots, right plain water, beside a question mark.') }),
          {
            id: 'c8nd-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ thấy khúc nhũ đá nhỏ xinh sát lối đi trong hang, tính bẻ đem về làm kỉ niệm. Con nói gì và làm gì?',
              'Your little sibling spots a small pretty stalactite beside the cave path and tries to snap it off as a souvenir. What do you say and do?'),
            figure: { svg: figA3, alt: q('Trần hang có hai nhũ đá trắng ngà phía trên lối đi xám và khung dấu hỏi.', 'Cave ceiling with two ivory stalactites above a grey footpath beside a question mark box.') },
            points: [
              q('Giữ tay em lại ngay, không cho bẻ hay sờ vào khúc nhũ đá.', 'Hold your sibling’s hand back right away; no breaking or touching.'),
              q('Nói nhũ mất trăm, ngàn năm mới lớn; dầu trên tay làm đá đổi màu, ngưng lớn.', 'Explain it took centuries to grow; hand oil stains it and stops growth.'),
              q('Rủ em chụp hình làm kỉ niệm và đi đúng lối cùng người lớn.', 'Invite them to take a photo instead and stay on the path with adults.')
            ],
            model: q('Em dừng tay lại ngay, đừng bẻ cũng đừng sờ nha! Khúc nhũ nhỏ vậy mất cả trăm, cả ngàn năm mới lớn được, bẻ là mất luôn. Tay mình có chất dầu, sờ vô sẽ làm đá ngả màu và ngưng lớn. Tụi mình chụp tấm hình làm kỉ niệm rồi đi đúng lối với ba mẹ nhé.',
              'Stop right there—do not break or even touch it! Even a tiny stalactite takes hundreds or thousands of years to grow, and oil on our hands stains it and stops it growing. Let us take a photo instead and stay on the path with our parents.'),
            explain: q('Câu trả lời tốt giữ tay em kịp lúc, nêu rõ nhũ lớn rất chậm và dầu tay làm hỏng đá, rồi rủ em chụp hình và đi đúng lối cùng người lớn.',
              'A strong answer stops the hand in time, notes slow growth and damage from hand oils, and offers a photo while staying on the path with adults.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà: lấy 1 cái dĩa sẫm màu sạch, nhỏ 5 giọt nước máy bên trái, 5 giọt nước lọc hay nước đóng chai bên phải; để chỗ thoáng, không đụng tới, chờ khô; làm 3 lần, kẻ bảng ghi bên nào để lại vệt trắng rõ hơn; viết 2 câu: nước trong có chứa gì mà mắt không thấy, và chuyện này khác giọt nước trong hang ở chỗ nào.',
          'At-home task: take 1 clean dark plate, put 5 drops of tap water on the left and 5 drops of filtered or bottled water on the right; leave untouched in open air to dry; repeat 3 times in a table noting which leaves clearer white marks; write 2 sentences: what invisible things clear water can hold, and how this differs from cave drops.')
      },
      review: {
        cards: [
          { id: 'c8nd-r1', front: q('Vì sao nước mưa ngấm qua lớp đất lại hoà tan được đá vôi?', 'Why can rainwater that seeps through soil dissolve limestone?'),
            back: q('Rễ cây và lá mục trong đất sinh nhiều khí CO₂; nước có CO₂ phản ứng với CaCO₃ tạo muối tan Ca(HCO₃)₂.', 'Roots and decaying leaves release CO₂ into soil; CO₂-rich water reacts with CaCO₃ to form soluble Ca(HCO₃)₂.') },
          { id: 'c8nd-r2', front: q('Điều gì xảy ra khi giọt nước tới trần hang gặp không khí?', 'What happens when the water drop reaches cave air on the ceiling?'),
            back: q('Khí CO₂ thoát khỏi giọt nước, khiến Ca(HCO₃)₂ phân huỷ thành CaCO₃ không tan bám lại thành vòng đá mỏng.', 'CO₂ escapes from the drop, turning Ca(HCO₃)₂ back into insoluble CaCO₃ that stays as a thin stone ring.') },
          { id: 'c8nd-r3', front: q('Nhũ đá và măng đá khác nhau ở vị trí nào?', 'How do stalactites and stalagmites differ in position?'),
            back: q('Nhũ đá là khối đá nhọn treo từ trần hang xuống; măng đá là ụ đá mọc từ nền hang lên chỗ giọt nước rớt.', 'Stalactites hang down from the cave ceiling; stalagmites grow up from the cave floor where drops land.') },
          { id: 'c8nd-r4', front: q('Hai con số thật về tốc độ lớn của nhũ đá vôi là gì?', 'What are two real numbers on how fast limestone stalactites grow?'),
            back: q('Trung bình chỉ dài thêm khoảng 0,13 mm mỗi năm và thường chưa tới 10 cm sau mỗi 1 000 năm.', 'On average only about 0.13 mm per year and usually under 10 cm every 1,000 years.') },
          { id: 'c8nd-r5', front: q('Cần giữ nguyên tắc an toàn và bảo vệ hang nào khi tham quan?', 'What safety and cave-protection rule applies when visiting a cave?'),
            back: q('Đi cùng người lớn và người dẫn đường, đi đúng lối vì nền trơn; chỉ nhìn, không sờ và không bẻ nhũ đá.', 'Go with adults and a guide, stay on paths on slippery floors; look only, never touch or break stalactites.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
