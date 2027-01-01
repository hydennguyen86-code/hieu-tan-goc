/* Lesson: c8-hartshorn-biscuit — Mở lò bánh quy nghe khai: sao ăn không khai? /
 * The biscuit oven smells of ammonia: why not the biscuit?
 * Nguồn tham khảo (ngày đọc 2026-12-31):
 * - Bộ Nông nghiệp Mĩ (USDA), báo cáo kĩ thuật 2025,
 *   https://www.ams.usda.gov/sites/default/files/media/2025-TR-AmmoniumBicarbonate_Carbonate-FINAL_508.pdf [trích]:
 *   từ 60 °C trở lên phân huỷ nhanh thành amoniac, carbon dioxide và nước; không để lại chất rắn;
 *   chỉ hợp bánh khô dưới 5% nước vì amoniac tan trong nước và bị giữ lại; khí amoniac cay mắt, mũi, họng và ho; nơi nướng cần thoáng gió.
 * - van der Sman 2021, Current Research in Food Science, https://pmc.ncbi.nlm.nih.gov/articles/PMC8056436/ [trích tóm tắt]:
 *   bột khai sinh CO₂ và NH₃, chỉ dùng cho bánh ít nước như bánh quy.
 * - Duy Tân FOOD, https://www.youtube.com/watch?v=VuhdkeWpjYM [đọc trọn lời thoại, tiếng Việt].
 * - Sergei's Chemistry, https://www.youtube.com/watch?v=qk3IxkQuBe0 [đọc trọn lời thoại, tiếng Anh].
 * Lưu ý: mọi số liệu mẻ bánh trong trò chơi 1 và các câu hỏi là giả sử (ghi rõ trên màn hình).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-hartshorn-biscuit/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot,
    grain = D.grain, nh3 = D.nh3, co2 = D.co2, steam = D.steam,
    biscuit = D.biscuit, oven = D.oven;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#2563eb', GREEN = '#15803d',
    LINE = '#334155', SURF = '#0284c7', MIST = '#e0f2fe', SLATE = '#64748b',
    AMBER = '#d97706', BISCUIT = '#f59e0b', CRUST = '#92400e';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|mm|cm|phút|ngày|năm|câu|mol|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|mm|cm|minutes?|min|days?|years?|yr|cases?|sentences?|mol|times?)(?![a-z²³])/g, '$1\u00a0$2');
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
    rect(18, 24, 158, 140, '#ffffff', SLATE, 2.2, 10) +
    oven(42, 62, 110, 86, true) +
    nh3(74, 48, 5) + nh3(98, 40, 5) + nh3(122, 48, 5) +
    go(186, 94, 224, 94, AMBER, 5) +
    rect(236, 24, 146, 140, '#ffffff', SLATE, 2.2, 10) +
    biscuit(309, 126, 92, 34) +
    lab(100, 198, 'mở lò: khai', 'oven: sharp', BLUE) +
    lab(300, 198, 'nguội: thơm?', 'cooled: sweet?', RED),
    240
  );

  /* ---------- learning chain 1 ---------- */
  var figPowder = card(
    rect(24, 34, 146, 126, '#ffffff', SLATE, 2, 10) +
    grain(74, 90, 7) + grain(98, 82, 7) + grain(120, 94, 7) + grain(96, 108, 7) +
    same(200, 104, '+', SLATE, 30) +
    rect(230, 34, 146, 126, '#fef3c7', AMBER, 2, 10) +
    rect(258, 78, 90, 40, '#fde68a', CRUST, 1.8, 14) +
    lab(100, 198, 'NH₄HCO₃ trắng', 'white NH₄HCO₃', INK) +
    lab(300, 198, 'bột bánh quy', 'biscuit dough', CRUST),
    240
  );

  var figDecomp = card(
    rect(20, 44, 118, 114, '#ffffff', SLATE, 2, 10) +
    grain(64, 96, 8) + grain(94, 96, 8) +
    go(144, 100, 178, 100, RED, 5) +
    rect(184, 8, 200, 174, '#ffffff', SLATE, 2, 10) +
    nh3(212, 42, 7) + lab(296, 38, 'NH₃ khai', 'NH₃ sharp', BLUE) +
    co2(212, 97, 7) + lab(296, 93, 'CO₂ khí', 'CO₂ gas', INK) +
    steam(212, 152, 7) + lab(296, 148, 'H₂O hơi', 'H₂O steam', SURF) +
    lab(80, 208, '1 chất rắn', '1 solid', INK) +
    lab(284, 208, '3 chất mới', '3 new', BLUE),
    240
  );

  var figEquation = card(
    rect(20, 22, 360, 88, '#ffffff', SLATE, 2, 10) +
    same(200, 54, 'NH₄HCO₃ →', INK, 22) +
    same(200, 90, 'NH₃ + CO₂ + H₂O', INK, 22) +
    rect(14, 126, 178, 62, '#f1f5f9', SLATE, 2, 10) +
    lab(103, 150, '1 chất đầu', '1 reactant', INK) +
    rect(208, 126, 178, 62, MIST, BLUE, 2, 10) +
    lab(297, 150, '3 sản phẩm', '3 products', BLUE),
    214
  );

  /* ---------- learning chain 2 ---------- */
  var figPores = card(
    biscuit(200, 160, 260, 52) +
    nh3(110, 64, 6) + co2(170, 50, 6) + steam(230, 62, 6) + nh3(290, 52, 6) +
    go(110, 102, 110, 78, BLUE, 4) +
    go(230, 102, 230, 78, SURF, 4) +
    lab(200, 198, 'nhiều lỗ nhỏ, khí thoát', 'tiny pores, gas escapes', CRUST),
    240
  );

  /* Exact geometry requested by prompt for figRealNum */
  var figRealNum = card(
    lab(200, 34, 'Số thật có nguồn', 'Sourced real numbers', BLUE) +
    rect(20, 62, 360, 58, '#ffffff', SLATE, 2, 10) +
    lab(200, 86, 'Từ 60 °C: phân huỷ nhanh', 'From 60 °C: fast break', INK) +
    rect(20, 132, 360, 58, '#ffffff', SLATE, 2, 10) +
    lab(200, 154, 'Hợp bánh khô dưới 5%', 'Dry bakes under 5%', INK),
    208
  );

  /* ---------- summary diagram ---------- */
  var figSummary = card(
    rect(20, 22, 166, 86, '#ffffff', SLATE, 2, 10) +
    grain(88, 62, 7) + grain(114, 62, 7) +
    go(192, 65, 212, 65, RED, 4) +
    rect(218, 22, 162, 86, '#ffffff', SLATE, 2, 10) +
    nh3(264, 64, 6) + co2(298, 64, 6) + steam(332, 64, 6) +
    path('M20,126 H380', '#cbd5e1', 2) +
    path('M200,134 V256', '#cbd5e1', 2) +
    lab(100, 168, '1 tách 3 chất', '1 splits to 3', BLUE) +
    lab(300, 168, 'khí NH₃ khai', 'NH₃ is sharp', RED) +
    lab(100, 226, '60 °C · < 5%', '60 °C, < 5%', AMBER) +
    lab(300, 226, 'bánh quy thơm', 'sweet biscuit', GREEN),
    268
  );

  /* ---------- question figures (neutral frames, NO answers shown) ---------- */
  var figC1 = card(
    rect(18, 28, 164, 136, '#ffffff', SLATE, 2.2, 10) +
    biscuit(100, 138, 104, 22) +
    rect(218, 28, 164, 136, '#ffffff', SLATE, 2.2, 10) +
    rect(248, 72, 104, 66, '#fde68a', CRUST, 2, 10) +
    lab(100, 198, 'quy: thơm', 'thin: sweet', INK) +
    lab(300, 198, 'ổ dày: khai?', 'cake: sharp?', RED),
    244
  );

  var figC2 = card(
    rect(18, 28, 164, 136, '#ffffff', SLATE, 2.2, 10) +
    biscuit(100, 126, 104, 14) +
    lab(100, 64, 'mỏng 3 mm', 'thin 3 mm', INK) +
    rect(218, 28, 164, 136, '#ffffff', SLATE, 2.2, 10) +
    biscuit(300, 126, 104, 42) +
    lab(300, 54, 'dày 10 mm', 'thick 10 mm', INK) +
    lab(200, 198, 'thử bề dày cách nào chắc?', 'which thickness test?', BLUE),
    244
  );

  var figP1 = card(
    rect(18, 34, 122, 126, '#ffffff', SLATE, 2.2, 10) +
    grain(79, 96, 12) +
    go(148, 96, 188, 96, SLATE, 5) +
    rect(198, 34, 184, 126, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    nh3(250, 96, 8) + co2(290, 96, 8) + steam(330, 96, 8) +
    lab(200, 198, 'việc nào cũng cùng kiểu?', 'which is the same type?', BLUE),
    244
  );

  var figP2 = card(
    rect(18, 34, 152, 124, '#ffffff', SLATE, 2.2, 10) +
    grain(70, 96, 7) + grain(94, 96, 7) + grain(118, 96, 7) +
    go(180, 96, 218, 96, SLATE, 5) +
    rect(228, 34, 152, 124, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    rect(256, 122, 96, 12, '#94a3b8', LINE, 1.6, 4) +
    same(304, 96, '?', RED, 34) +
    lab(200, 198, 'hết hạt: khối lượng mất?', 'no grains: mass gone?', RED),
    244
  );

  var figP3 = card(
    rect(20, 34, 154, 124, '#ffffff', SLATE, 2.2, 10) +
    oven(42, 54, 110, 86, true) +
    rect(196, 34, 88, 124, '#ffffff', SLATE, 2.2, 10) +
    rect(214, 74, 52, 70, '#f8fafc', LINE, 1.8, 6) +
    rect(220, 112, 40, 26, '#e2e8f0', SLATE, 1.2, 3) +
    rect(298, 34, 84, 124, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(340, 106, '?', RED, 34) +
    lab(200, 198, 'hũ hở cạnh lò ấm?', 'open jar by warm oven?', AMBER),
    244
  );

  var figP4 = card(
    rect(14, 24, 94, 118, '#f8fafc', SLATE, 2, 12) +
    grain(46, 84, 7) + grain(74, 84, 7) + grain(60, 104, 7) +
    rect(118, 18, 268, 56, MIST, SURF, 2, 10) +
    lab(252, 38, '15,8 g bột (79)', '15.8 g (M = 79)', BLUE) +
    rect(118, 86, 268, 56, '#f1f5f9', SLATE, 2, 10) +
    lab(252, 106, 'CO₂ (44 g/mol)', 'CO₂ (M = 44)', INK) +
    lab(200, 188, 'Sinh ra ? g CO₂?', 'How many ? g CO₂?', RED),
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
    lab(200, 28, 'Bốn mẻ thử (giả sử)', 'Four trial batches', BLUE) +
    rect(12, 60, 84, 54, MIST, SLATE, 2, 6) + lab(54, 80, 'Mẻ', 'ID', INK) +
    rect(104, 60, 138, 54, MIST, SLATE, 2, 6) + lab(173, 80, 'Nước (%)', 'Water %', INK) +
    rect(250, 60, 138, 54, MIST, SLATE, 2, 6) + lab(319, 80, 'Nở (mm)', 'Rise mm', INK) +

    rect(12, 120, 84, 54, '#ffffff', SLATE, 2, 6, ' class="batch-row"') + same(54, 154, 'A', INK, 22) +
    rect(104, 120, 138, 54, '#ffffff', SLATE, 2, 6) + same(173, 154, '3%', INK, 22) +
    rect(250, 120, 138, 54, '#ffffff', SLATE, 2, 6) + lab(319, 142, '2 mm', '2.0 mm', INK) +

    rect(12, 180, 84, 54, '#ffffff', SLATE, 2, 6, ' class="batch-row"') + same(54, 214, 'B', INK, 22) +
    rect(104, 180, 138, 54, '#ffffff', SLATE, 2, 6) + same(173, 214, '12%', INK, 22) +
    rect(250, 180, 138, 54, '#ffffff', SLATE, 2, 6) + lab(319, 202, '9 mm', '9.0 mm', INK) +

    rect(12, 240, 84, 54, '#ffffff', SLATE, 2, 6, ' class="batch-row"') + same(54, 274, 'C', INK, 22) +
    rect(104, 240, 138, 54, '#ffffff', SLATE, 2, 6) + same(173, 274, '4%', INK, 22) +
    rect(250, 240, 138, 54, '#ffffff', SLATE, 2, 6) + lab(319, 262, '7 mm', '7.0 mm', INK) +

    rect(12, 300, 84, 54, '#ffffff', SLATE, 2, 6, ' class="batch-row"') + same(54, 334, 'D', INK, 22) +
    rect(104, 300, 138, 54, '#ffffff', SLATE, 2, 6) + same(173, 334, '8%', INK, 22) +
    rect(250, 300, 138, 54, '#ffffff', SLATE, 2, 6) + lab(319, 322, '4 mm', '4.0 mm', INK) +

    lab(200, 380, 'Chọn mẻ nào cho tiệm?', 'Which batch fits?', RED),
    418
  );

  var figA1 = card(
    rect(18, 30, 164, 132, '#ffffff', SLATE, 2.2, 10) +
    biscuit(100, 128, 96, 20) +
    rect(218, 30, 164, 132, '#ffffff', SLATE, 2.2, 10) +
    biscuit(300, 128, 96, 20) +
    lab(100, 198, 'sáng: thơm', 'am: sweet', INK) +
    lab(300, 198, 'chiều: khai?', 'pm: sharp?', RED),
    244
  );

  var figA2 = card(
    rect(16, 40, 114, 114, '#ffffff', SLATE, 2, 10) + same(73, 104, '?', BLUE, 34) +
    rect(143, 40, 114, 114, '#ffffff', SLATE, 2, 10) + same(200, 104, '?', BLUE, 34) +
    rect(270, 40, 114, 114, '#ffffff', SLATE, 2, 10) + same(327, 104, '?', BLUE, 34) +
    lab(200, 198, 'thử sao cho công bằng?', 'how to compare fairly?', BLUE),
    244
  );

  var figA3 = card(
    rect(46, 34, 146, 126, '#ffffff', SLATE, 2.2, 10) +
    grain(94, 98, 7) + grain(119, 92, 7) + grain(144, 98, 7) +
    go(204, 96, 238, 96, SLATE, 5) +
    rect(248, 34, 114, 126, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(305, 108, '?', RED, 36) +
    lab(200, 198, 'gói bột trắng: nói gì?', 'white packet: say what?', RED),
    244
  );

  var altDecomp = q('Hạt bột khai trắng bên trái qua mũi tên sang ba sản phẩm bên phải: chấm xanh khí amoniac, chấm xám đậm CO₂ và vòng xanh nhạt hơi nước.',
    'White powder grains on the left point to three products on the right: blue ammonia dot, dark grey CO₂ dot and light blue water vapour ring.');
  var altEquation = q('Phương trình NH₄HCO₃ → NH₃ + CO₂ + H₂O với một chất phản ứng bên trái và ba sản phẩm bên phải.',
    'Equation NH₄HCO₃ → NH₃ + CO₂ + H₂O with one reactant on the left and three products on the right.');
  var altPores = q('Bánh quy vàng nâu có nhiều lỗ nhỏ cùng các chấm khí và hơi bay lên phía trên.',
    'Golden biscuit with many tiny pores and gas dots rising above it.');
  var altRealNum = q('Hai khung số thật: từ 60 °C phân huỷ nhanh và hợp bánh khô dưới 5% nước.',
    'Two real-number frames: fast breakdown from 60 °C and best for dry bakes under 5% water.');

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
    id: 'c8-hartshorn-biscuit',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng hoá học lớp 8. Vì sao mở lò bánh quy nghe khai mà bánh nguội ăn lại thơm?',
      'Grade 8 chemistry extension. Why does a biscuit oven smell sharp yet cooled biscuits taste sweet?'),
    terms: [
      q('phản ứng hoá học', 'chemical reaction'),
      q('chất phản ứng', 'reactant'),
      q('sản phẩm', 'product'),
      q('phân huỷ', 'decomposition'),
      q('bảo toàn khối lượng', 'conservation of mass')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Duy Tân FOOD', verified: '2027-01-01', title: q('Người lớn làm bánh bao bằng bột khai', 'An adult makes steamed buns with ammonium bicarbonate (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=VuhdkeWpjYM' },
      { kind: 'video', lang: 'en', source: 'Sergei\'s Chemistry', verified: '2027-01-01', title: q('Đun chất họ hàng gần của bột khai trong phòng thí nghiệm (tiếng Anh)', 'Ammonium carbonate thermal decomposition: tests for the three products'), url: 'https://www.youtube.com/watch?v=qk3IxkQuBe0' }
    ],
    steps: {
      hook: {
        scenario: q('Con theo dì Tư ra tiệm bánh ở đầu chợ. Thợ bánh vừa mở cửa lò, một mùi khai xộc ra làm con nhăn mũi. Vậy mà cái bánh quy giòn đã nguội, con ăn thấy thơm, chẳng khai chút nào.',
          'You visit a market bakery with Aunt Tu. The baker opens the oven door and a sharp ammonia smell hits your nose. Yet the cooled crisp biscuit tastes sweet, with no sharp smell at all.'),
        prompt: q('Con đoán mùi khai xộc ra lúc mở cửa lò đến từ đâu?',
          'Where do you guess that sharp smell at the oven door comes from?'),
        figure: { svg: figHook, alt: q('Bên trái là lò nướng mở cửa có chấm xanh khí bay lên, chỉ mũi tên sang bánh quy vàng nâu đã nguội bên phải.',
          'Left: an open oven with blue gas dots rising, pointing to a cooled golden biscuit on the right.') },
        options: [
          { text: q('Bột mì cũ bị ôi trước khi đem vào lò nướng', 'Old flour that went off before baking in the oven') },
          { text: q('Khí sinh ra từ chất làm nở bánh', 'Gas made by a raising agent') },
          { text: q('Khói từ khay nướng quá nóng trong lò điện', 'Smoke from an overheated tray in the oven') }
        ],
        answer: 1,
        reveal: q('Thợ dùng **bột khai** (NH₄HCO₃) để bánh nở. Khi nóng lên, nó biến thành ba chất mới, trong đó có khí amoniac gây mùi khai. Khí đẩy bột phồng lên rồi thoát ra gần hết trước khi bánh chín xong, nên bánh quy nguội ăn thơm mà không khai.',
          'The baker uses **baker\'s ammonia** (NH₄HCO₃) to make biscuits rise. Heat turns it into three new substances, including sharp-smelling ammonia gas. The gas puffs the dough and mostly escapes before baking ends, so cooled biscuits taste sweet.')
      },
      explore: {
        intro: q('Mọi số liệu ở trò 1 đều là giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả; mỗi câu chỉ tính lần đoán đầu.',
          'All numbers in Game 1 are assumed. Pick a case, guess first, then see the result; only your first guess counts.'),
        widget: 'c8-hartshorn-biscuit/lab',
        tasks: [
          { id: 'c8vn-t1', auto: true, text: q('Mở Bánh nở cao hay thấp? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Higher or lower rise? Get 4 cases right on the first guess.') },
          { id: 'c8vn-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this sign show? Get 4 cases right on the first guess.') },
          { id: 'c8vn-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, đổi thứ gì thì bánh nở cao hơn, thấp hơn hay gần như vẫn thế?', 'Answer for yourself, then tick: in Game 1, what made biscuits rise higher, lower, or stay the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bột khai biến đổi ra sao khi gặp nóng?', 'What happens to baker\'s ammonia when heated?'),
            items: [
              { svg: figPowder, alt: q('Hạt bột khai trắng viền xám cộng với khối bột bánh quy vàng nhạt.', 'White baker\'s ammonia grains plus biscuit dough.'),
                text: q('Thợ trộn **bột khai** (NH₄HCO₃), chất rắn trắng, vô bột bánh quy trước khi đưa khay vô lò.', 'The baker mixes white solid **baker\'s ammonia** (NH₄HCO₃) into biscuit dough before baking.') },
              { svg: figDecomp, alt: altDecomp,
                text: q('Khi nóng lên, bột khai **phân huỷ** thành ba chất: khí amoniac NH₃, khí carbon dioxide CO₂ và hơi nước H₂O.', 'When heated, it **decomposes** into three substances: ammonia NH₃, carbon dioxide CO₂ and water vapour H₂O.') },
              { svg: figEquation, alt: altEquation,
                text: q('NH₄HCO₃ → NH₃ + CO₂ + H₂O (đun): một **chất phản ứng** tạo ba **sản phẩm** mới.', 'NH₄HCO₃ → NH₃ + CO₂ + H₂O (heated): one **reactant** yields three new **products**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Bột khai bay hơi mất giống như nước bay hơi?” Không: nước bay hơi vẫn là nước, còn bột khai biến thành ba chất khác.', '“Does baker\'s ammonia just evaporate like water?” No: steam is still water, while baker\'s ammonia becomes three new substances.') },
          {
            type: 'check',
            question: mc('c8vn-c1', 'explain',
              q('Giả sử thợ dùng cùng loại bột khai cho hai thứ bánh: bánh quy mỏng giòn thì không khai, còn ổ bánh bông lan dày, ruột ẩm cắt ra vẫn nghe khai. Vì sao?',
                'Suppose a baker uses the same powder for two bakes: thin crisp biscuits have no smell, while a thick moist sponge cake still smells of ammonia. Why?'),
              [
                [q('Bánh dày nên nhiệt khó vô tới ruột, bột khai ở giữa còn nguyên và tự bốc mùi', 'Heat hardly reaches the middle of a thick cake, so whole powder there gives off the smell'),
                  q('Ruột bánh đã chín thì bên trong có nóng quá 60 °C chưa?', 'If the crumb is fully baked, did its middle get hotter than 60 °C?')],
                [q('Bánh dày có nhiều trứng và đường hơn, hai thứ này gặp nóng sinh ra mùi khai', 'Thick cake holds more egg and sugar, and these give off the sharp smell when heated'),
                  q('Nếu bánh không có bột khai mà vẫn có trứng, đường thì có nghe khai không?', 'Would a cake with egg and sugar but no such powder smell sharp?')],
                [q('Ruột bánh dày giữ nhiều nước, khí amoniac tan vô nước đó và khó thoát ra', 'Thick moist crumb traps water so ammonia dissolves and stays'),
                  q('Khí amoniac dễ tan trong nước nên bị ruột bánh dày, ẩm giữ lại.', 'Ammonia dissolves easily in water, so moist thick crumb traps it.'), true],
                [q('Bánh mỏng nóng hơn nên khí amoniac bị đốt cháy hết ngay trong lò', 'Thin biscuits get hotter, so the ammonia gas all burns away inside the oven'),
                  q('Lúc mở lò bánh quy có nghe khai không? Vậy khí đã cháy hết chưa?', 'Does the biscuit oven smell sharp when opened? So did the gas burn away?')]
              ],
              q('Khí amoniac tan tốt trong nước. Bánh bông lan dày và ẩm giữ nước trong ruột, nên khí amoniac tan vô đó và kẹt lại, còn bánh quy mỏng khô cho khí thoát gần hết.',
                'Ammonia dissolves readily in water. Thick, moist sponge traps water inside, holding ammonia gas, whereas thin dry biscuits let most of it escape.'),
              { svg: figC1, alt: q('Bánh quy mỏng bên trái và ổ bánh bông lan dày bên phải kèm dấu hỏi.', 'Thin biscuit on the left and thick sponge cake on the right with a question mark.') })
          },
          {
            type: 'chain',
            title: q('Khí làm bánh nở và hai con số thật', 'How gas lifts biscuits and two sourced numbers'),
            items: [
              { svg: figPores, alt: altPores,
                text: q('Khí nở đẩy bột phồng thành nhiều lỗ li ti; bánh quy mỏng khô nên khí thoát gần hết.', 'Expanding gas lifts dough into tiny pores; thin dry biscuits let almost all gas escape.') },
              { svg: figRealNum, alt: altRealNum,
                text: q('Số thật có nguồn: từ khoảng 60 °C bột khai phân huỷ nhanh; nó chỉ hợp bánh khô, dưới 5% nước.', 'Sourced real figures: from about 60 °C it breaks down fast; it only suits dry bakes under 5% water.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Mùi khai là do bánh bị hư?” Không: đó là khí amoniac sinh ra lúc nướng rồi thoát ra ngoài.', '“Does the sharp smell mean spoiled biscuits?” No: it is ammonia gas formed while baking that escapes.') },
          { type: 'callout', kind: 'warning', text: q('Bột khai nóng lên bốc khí cay mắt, cay mũi: không ngửi sát, không tự đun. Thấy cay thì ra chỗ thoáng và gọi người lớn.', 'Heated baker\'s ammonia gives off gas that stings eyes and nose: never sniff closely or heat it yourself. Move to fresh air and tell an adult.') },
          {
            type: 'check',
            question: mc('c8vn-c2', 'explain',
              q('Giả sử thợ muốn biết cán bột mỏng hơn có làm bánh ít khai hơn không. Cách nào cho kết luận chắc nhất?',
                'Suppose a baker wants to test if rolling dough thinner leaves less ammonia smell. Which test is most reliable?'),
              [
                [q('Cùng cục bột, cán 3 mm và 10 mm, cùng khay, lò 15 phút, đo máy, mỗi cỡ 5 lần', 'Same dough, 3 mm and 10 mm, same tray, oven 15 min, meter test, 5 times each'),
                  q('Chỉ đổi bề dày, giữ nguyên mọi thứ khác, đo bằng máy và lặp 5 lần cho chắc.', 'Only thickness changes, all else stays fixed, measured by meter over 5 trials.'), true],
                [q('Cán 3 mm và 10 mm, bánh mỏng nướng 25 phút còn bánh dày 10 phút, đo máy, mỗi cỡ 5 lần', 'Roll 3 mm and 10 mm, bake thin ones 25 min and thick ones 10 min, meter test, 5 times each'),
                  q('Đổi cả bề dày lẫn số phút nướng thì sao biết thứ nào làm bánh ít khai hơn?', 'If both thickness and baking time change, how do you know which reduced the smell?')],
                [q('Bánh mỏng cho ít bột khai hơn còn bánh dày cho nhiều bột khai trong cùng lò', 'Put less powder in thin dough and more powder in thick dough in one oven'),
                  q('Hai bên đã khác lượng bột khai từ đầu thì so bề dày có công bằng không?', 'With different powder amounts from the start, is comparing thickness fair?')],
                [q('Mỗi bề dày nướng đúng 1 cái rồi hỏi 1 người khách xem cái nào khai hơn', 'Bake just 1 biscuit of each thickness and ask 1 customer which smells sharper'),
                  q('Nướng đúng 1 cái thì có chắc không phải do tình cờ không?', 'Could a result from just 1 biscuit be down to chance?')]
              ],
              q('Phép thử công bằng chỉ đổi đúng bề dày (3 mm và 10 mm), giữ nguyên cục bột, khay, lò và 15 phút nướng, đo lượng khí amoniac bằng máy và lặp 5 lần.',
                'A fair test changes only thickness (3 mm vs 10 mm), keeps dough, tray, oven and 15 min equal, uses a meter for ammonia and repeats 5 times.'),
              { svg: figC2, alt: q('Miếng bột cán 3 mm bên trái và miếng bột cán 10 mm bên phải kèm dấu hỏi.', '3 mm dough on the left and 10 mm dough on the right with a question mark.') })
          }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: bột khai NH₄HCO₃ phân huỷ thành ba chất, khí amoniac gây mùi khai, 60 °C và dưới 5% nước, bánh quy khô thơm.', 'Summary map: NH₄HCO₃ decomposes into three products, ammonia smells sharp, 60 °C and under 5% water, dry sweet biscuits.') },
        keyPoints: [
          { svg: figEquation, alt: altEquation, text: q('Bột khai NH₄HCO₃ gặp nóng phân huỷ thành NH₃, CO₂ và H₂O.', 'Heated NH₄HCO₃ decomposes into NH₃, CO₂ and H₂O.') },
          { svg: figDecomp, alt: altDecomp, text: q('Một chất tạo ba chất mới nên đây là phản ứng hoá học.', 'One substance forms three new ones, a chemical reaction.') },
          { svg: figPores, alt: altPores, text: q('Khí làm bánh nở thành nhiều lỗ nhỏ rồi thoát đi.', 'Gas puffs biscuits into tiny pores and then escapes.') },
          { svg: figRealNum, alt: altRealNum, text: q('Từ 60 °C phân huỷ nhanh; chỉ hợp bánh khô dưới 5% nước.', 'Fast breakdown from 60 °C; suits dry bakes under 5% water.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Bột khai phân huỷ tạo ba chất mới, đúng kiểu biến đổi hoá học đã học ở bài Phản ứng hoá học.', 'Baker\'s ammonia splits into three new substances, matching Chemical Reactions.') },
          { lesson: 'c8-conservation', note: q('Phương trình NH₄HCO₃ → NH₃ + CO₂ + H₂O có số nguyên tử mỗi loại hai vế đã bằng nhau.', 'Equation NH₄HCO₃ → NH₃ + CO₂ + H₂O already balances every atom on both sides.') }
        ]
      },
      practice: {
        questions: [
          mc('c8vn-p1', 'connect',
            q('Nối với bài Phản ứng hoá học: bột khai nóng lên thì một chất tách thành nhiều chất mới. Việc nào sau đây cũng cùng kiểu đó?',
              'Link to Chemical Reactions: heated powder splits one substance into new ones. Which process is the same type?'),
            [
              [q('Viên nước đá để ngoài bàn tan dần thành nước lỏng', 'An ice cube on a table melts slowly into liquid water'),
                q('Nước đá tan thành nước lỏng có sinh ra chất mới nào không?', 'Does melting ice form any new substance, or is it still water?')],
              [q('Nung đá vôi được vôi sống và khí carbon dioxide', 'Heating limestone until it gives quicklime and carbon dioxide gas'),
                q('Từ một chất đá vôi gặp nóng tách ra hai chất mới là vôi sống và khí CO₂.', 'One substance, limestone, splits when heated into quicklime and CO₂.'), true],
              [q('Khuấy thìa đường trắng tan hết trong li nước ấm', 'Stirring a spoon of sugar until it dissolves in warm water'),
                q('Nước đường còn ngọt không? Đường có thành chất khác không?', 'Is the water still sweet? Did the sugar become another substance?')],
              [q('Đun nồi nước sôi trên bếp cho nước bốc hơi lên', 'Boiling a pot of water on a stove so it turns to steam'),
                q('Hơi nước gặp lạnh thì thành chất gì?', 'What does steam turn into when it cools?')]
            ],
            q('Nung đá vôi giống bột khai ở chỗ một chất gặp nóng tách thành nhiều chất mới. Nước đá tan, đường tan và nước sôi đều là biến đổi vật lí.',
              'Heating limestone matches baker\'s ammonia: one heated substance splits into new ones. Melting, dissolving and boiling are physical changes.'),
            { svg: figP1, alt: q('Một chất rắn qua mũi tên sang ba chất mới kèm dấu hỏi.', 'One solid pointing to three new substances with a question mark.') }),
          mc('c8vn-p2', 'find-error',
            q('Bạn Khoa nói: “Khay không còn hạt bột khai nào, vậy khối lượng của nó đã mất đi, định luật bảo toàn khối lượng không đúng ở đây.” Khoa sai ở đâu?',
              'Khoa says: “No powder grains remain on the tray, so its mass vanished and conservation of mass fails here.” Where is Khoa wrong?'),
            [
              [q('Bột khai đã thấm hết vô khay kim loại nên nhìn không thấy, cân khay sẽ thấy nặng thêm', 'The powder soaked into the metal tray, so it is out of sight and the tray would weigh more'),
                q('Nếu bột khai còn nằm trong khay thì mùi khai ở đâu ra?', 'If the powder were still in the tray, where would the sharp smell come from?')],
              [q('Bảo toàn khối lượng chỉ đúng khi chất rắn không bị đun nóng', 'Mass is conserved only as long as no solid is heated'),
                q('Đun nóng có làm các nguyên tử biến mất không?', 'Does heating make atoms vanish?')],
              [q('Bảo toàn khối lượng không áp dụng cho phản ứng sinh ra khí', 'Conservation of mass does not cover reactions that make gas'),
                q('Chất khí có khối lượng không?', 'Does a gas have mass?')],
              [q('Khối lượng nằm trong ba chất khí và hơi bay ra; làm trong bình kín sẽ không đổi', 'The mass is in the gases that flew off; in a sealed jar it would not change'),
                q('Ba sản phẩm đều là khí và hơi bay khỏi khay hở, không hề mất khối lượng.', 'All three products are gases and vapour leaving an open tray without losing mass.'), true]
            ],
            q('Tổng khối lượng khí NH₃, CO₂ và hơi nước bay ra đúng bằng khối lượng bột khai ban đầu. Nếu thầy cô làm trong bình kín rồi cân thì số đo không đổi.',
              'Total mass of escaping NH₃, CO₂ and steam equals the starting powder. In a teacher\'s sealed vessel, the scale reading stays unchanged.'),
            { svg: figP2, alt: q('Hạt trắng trước khi nướng và khay trống sau khi nướng có dấu hỏi.', 'White grains before baking and an empty tray with a question mark afterwards.') }),
          mc('c8vn-p3', 'what-if',
            q('Giả sử hũ bột khai bị quên đậy nắp, để cạnh lò nướng ấm suốt mấy tuần, rồi thợ vẫn lấy đúng lượng cũ làm bánh. Bánh dễ ra sao?',
              'Suppose an open jar of baker\'s ammonia sat near a warm oven for weeks, and the baker used the same scoop. How will the biscuits likely turn out?'),
            [
              [q('Nở kém hơn, vì một phần bột khai đã phân huỷ và bay đi từ trước', 'Rise less, as part of the powder already decomposed and escaped'),
                q('Chỗ ấm và hũ mở nắp làm bột khai phân huỷ dần, nên mẻ bánh có ít khí hơn.', 'Warmth and an open lid let powder break down early, leaving less gas for baking.'), true],
              [q('Nở cao hơn, vì bột khai để hở hút thêm không khí vô từng hạt', 'Rise higher, as the open powder soaked extra air into its grains'),
                q('Bột khai gặp ấm trong hũ hở thì hút khí vô hay tự tách thành khí bay đi?', 'Does warm open powder soak up air, or break down into gases that leave?')],
              [q('Nở y hệt trước, vì vẫn múc đúng lượng cũ', 'Rise the same, as the same amount was scooped'),
                q('Trong hũ ấm, hở nắp suốt mấy tuần thì bột khai có còn nguyên không?', 'After weeks in a warm open jar, is the powder still all there?')],
              [q('Khai nồng hơn hẳn, vì bột khai ở chỗ ấm tự đặc lại thành khí', 'Smell far stronger, as warm powder concentrates itself into gas'),
                q('Hũ mở nắp thì khí sinh ra lúc để cạnh lò nằm lại trong hũ hay bay mất?', 'Without a lid, do gases formed near the warm oven stay inside or drift away?')]
            ],
            q('Hơi ấm từ lò làm bột khai trong hũ mở nắp phân huỷ dần và khí bay đi trước. Khi nướng, lượng chất còn lại ít hơn nên bánh nở kém hơn.',
              'Warmth from the oven slowly decomposes powder in an open jar so gases escape early. Less active powder remains, so the biscuits rise less.'),
            { svg: figP3, alt: q('Lò nướng ấm đặt cạnh hũ bột khai mở nắp và ô dấu hỏi.', 'A warm oven beside an open jar of powder and a question mark box.') }),
          {
            id: 'c8vn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử mẻ bánh dùng 15,8 g bột khai phân huỷ hết. Biết 1 mol NH₄HCO₃ nặng 79 g, 1 mol CO₂ nặng 44 g và 1 mol sinh 1 mol CO₂. Sinh ra mấy gam CO₂?',
              'Suppose a batch uses 15.8 g of baker\'s ammonia that fully decomposes. Given 1 mol NH₄HCO₃ is 79 g, 1 mol CO₂ is 44 g, and 1 mol yields 1 mol CO₂, how many grams of CO₂ form?'),
            figure: { svg: figP4, alt: q('Hạt bột khai cạnh hai khung ghi 15,8 g NH₄HCO₃ (79) và CO₂ (M = 44), hỏi sinh ra bao nhiêu gam CO₂.', 'Powder grains beside boxes 15.8 g NH₄HCO₃ (79) and CO₂ (M = 44), asking grams of CO₂ formed.') },
            answer: 8.8, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 15.8, feedback: q('Cả khối lượng bột khai còn chia cho khí amoniac và hơi nước nữa; riêng khí CO₂ có chiếm hết không?', 'The powder mass also makes ammonia and steam; does CO₂ take all of it?') },
              { value: 44, feedback: q('Đó là khối lượng của trọn một mol khí CO₂; mẻ bánh này có đủ một mol bột khai không?', 'That is the mass of a full mole of CO₂; does this batch have a full mole of powder?') },
              { value: 0.2, feedback: q('Con mới tìm ra số mol thôi; muốn đổi sang gam khí CO₂ thì còn bước nào nữa?', 'You found the moles; what step turns moles into grams of CO₂?') }
            ],
            wrongFeedback: q('Con thử làm từng bước: lượng bột khai này là mấy mol, rồi chừng đó mol CO₂ nặng mấy gam?', 'Go step by step: how many moles of powder is this, and how many grams is that much CO₂?'),
            hint: q('Lượng bột khai này có đủ một mol không? Vậy là mấy phần của một mol?', 'Is this powder a full mole? If not, what part of a mole is it?'),
            explain: q('Số mol bột khai là 15,8 : 79 = 0,2 mol, nên sinh 0,2 mol khí CO₂. Khối lượng CO₂ là 0,2 × 44 = 8,8 g.',
              'Moles of powder: 15.8 / 79 = 0.2 mol, giving 0.2 mol of CO₂. Mass of CO₂: 0.2 × 44 = 8.8 g.')
          },
          {
            id: 'c8vn-p5', type: 'order', kind: 'explain',
            prompt: q('Xếp năm chặng khi nướng mẻ bánh quy có bột khai theo đúng thứ tự xảy ra.',
              'Put these five stages of baking biscuits with baker\'s ammonia in the order they happen.'),
            figure: { svg: figP5, alt: q('Năm ô số trống 1, 2, 3, 4, 5 nối bằng mũi tên.', 'Five empty boxes numbered 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Trộn bột khai vô bột bánh', 'Mix baker\'s ammonia into the dough') },
              { text: q('Khay bánh vô lò và nóng dần lên', 'The tray enters the oven and warms up') },
              { text: q('Bột khai phân huỷ sinh ra khí', 'Baker\'s ammonia decomposes into gas') },
              { text: q('Khí đẩy bột phồng lên thành nhiều lỗ nhỏ', 'Gas pushes the dough up into tiny holes') },
              { text: q('Khí thoát ra gần hết, bánh khô và cứng lại', 'Most gas escapes as the biscuit dries crisp') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Bột khai được trộn vô bột, đưa vô lò nóng lên rồi phân huỷ sinh khí đẩy bột phồng thành lỗ nhỏ; sau cùng khí thoát gần hết và bánh khô cứng lại.',
              'The powder is mixed in, heated in the oven, decomposes into gas that puffs tiny pores, and finally escapes as the biscuit dries crisp.')
          },
          mc('c8vn-p6', 'real-world',
            q('Giả sử bảng bốn mẻ thử ghi 3 tới 12% nước, nở thêm 2 tới 9 mm. Tiệm cần bánh còn không quá 5% nước và nở cao thêm ít nhất 6 mm. Chọn mẻ nào?',
              'Suppose four trial batches show 3 to 12% water and 2 to 9 mm rise. The bakery needs at most 5% water and at least 6 mm rise. Which batch fits?'),
            [
              [q('Mẻ A vì còn ít nước nhất nên bánh giòn lâu hơn mẻ khác', 'Batch A as the lowest water keeps it crisp for longer'),
                q('Mẻ A khô thật, nhưng nở thêm 2 mm có đạt ít nhất 6 mm không?', 'Batch A is dry, but does a 2 mm rise reach at least 6 mm?')],
              [q('Mẻ B vì nở cao nhất bốn mẻ', 'Batch B as it rose the highest'),
                q('Mẻ B nở cao thật, nhưng 12% nước có thấp hơn mức 5% không?', 'Batch B rose high, but is 12% water within the 5% limit?')],
              [q('Mẻ C vì 4% nước và nở thêm 7 mm đều đạt', 'Batch C as 4% water and 7 mm rise both pass'),
                q('Mẻ C còn 4% nước (không quá 5%) và nở thêm 7 mm (ít nhất 6 mm).', 'Batch C has 4% water (at most 5%) and 7 mm rise (at least 6 mm).'), true],
              [q('Mẻ D vì cả độ ẩm lẫn độ nở đều ở mức giữa', 'Batch D as moisture and rise sit mid-way'),
                q('Mẻ D có 8% nước và nở 4 mm: con so với 5% và 6 mm xem?', 'Batch D has 8% water and 4 mm rise: compare with 5% and 6 mm?')]
            ],
            q('Chỉ mẻ C đạt cả hai: 4% nước (không quá 5%) và nở thêm 7 mm (ít nhất 6 mm). Mẻ A nở thiếu, mẻ B quá ẩm, mẻ D hỏng cả hai.', 'Only batch C meets both rules: 4% water (at most 5%) and 7 mm rise (at least 6 mm). A rises too little, B is too moist, D misses both.'),
            { svg: figP6, alt: q('Bảng bốn mẻ thử: A 3% và 2 mm; B 12% và 9 mm; C 4% và 7 mm; D 8% và 4 mm.', 'Table of four batches: A 3% and 2 mm; B 12% and 9 mm; C 4% and 7 mm; D 8% and 4 mm.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống giả sử ở tiệm bánh và cách giữ an toàn khi thấy gói bột trắng lạ trong bếp.',
          'Three assumed bakery scenarios and kitchen safety around unlabelled white powder.'),
        questions: [
          mc('c8vn-a1', 'real-world',
            q('Giả sử tiệm làm hai mẻ cùng công thức, cùng lò, cùng số phút; mẻ sáng thợ cũ cán thì thơm, mẻ chiều thợ mới cán còn hơi khai. Nghi gì và kiểm thế nào?',
              'Suppose two batches use the same recipe, oven and time; the veteran\'s morning batch smells sweet, the new baker\'s afternoon batch smells slightly sharp. What to suspect and check?'),
            [
              [q('Nghi lò chiều nóng quá; hạ nhiệt lò thật thấp rồi nướng thử 1 mẻ', 'Suspect an overheated oven; lower heat sharply and bake 1 batch'),
                q('Hạ nhiệt lò thấp hơn thì khí có dễ thoát khỏi bánh hơn không?', 'Would lowering the oven heat help gas escape the biscuit more easily?')],
              [q('Nghi mẻ chiều cán dày; đo bề dày, cán bằng mẻ sáng, nướng 3 lần so', 'Suspect thicker dough; measure, match morning, bake 3 times to test'),
                q('Hai mẻ chỉ khác người cán nên kiểm bề dày, giữ nguyên mọi thứ và lặp 3 lần.', 'Only the roller changed, so check thickness, hold all else equal and repeat 3 times.'), true],
              [q('Nghi mẻ chiều ít đường hơn; thêm gấp đôi đường rồi nướng lại 1 mẻ và hỏi khách', 'Suspect less sugar in the afternoon; double the sugar, bake 1 batch and ask a customer'),
                q('Hai mẻ đã dùng cùng công thức; thêm đường có tìm ra nguyên nhân không?', 'Both batches used the same recipe; would doubling sugar find the real cause?')],
              [q('Nghi bột mì khác loại; đổi hiệu bột khác và tăng thêm 10 phút nướng', 'Suspect different flour; switch flour brand and add 10 min baking'),
                q('Đổi cùng lúc cả hiệu bột lẫn số phút nướng thì sao biết nguyên nhân thật?', 'If you change flour brand and baking time together, how do you know the real cause?')]
            ],
            q('Cùng công thức, lò và số phút mà chỉ khác người cán, nên đáng nghi nhất là bánh mẻ chiều cán dày hơn. Thợ đo bề dày, cán lại bằng mẻ sáng, giữ nguyên mọi thứ và nướng lặp 3 lần để so.',
              'With the same recipe, oven and time, only the roller changed, pointing to thicker dough. Measure it, roll to match morning, keep all else equal and repeat 3 times.'),
            { svg: figA1, alt: q('Mẻ sáng thơm bên trái và mẻ chiều hơi khai bên phải kèm dấu hỏi.', 'Sweet morning batch on the left and slightly sharp afternoon batch with a question mark on the right.') }),
          mc('c8vn-a2', 'real-world',
            q('Giả sử xưởng muốn biết thêm bột khai có làm bánh nở cao hơn không. So sao cho công bằng?',
              'Suppose a bakery wants to test whether more baker\'s ammonia makes biscuits rise higher. How to compare fairly?'),
            [
              [q('Cùng bột, bề dày; đổi 2 g, 4 g, 6 g mỗi kí bột và tăng nhiệt lò theo từng mức, đo cao 3 lần', 'Same dough and thickness; vary 2 g, 4 g, 6 g per kg and raise the oven heat each time, measure 3 times'),
                q('Đổi thêm nhiệt lò thì sao biết độ nở tăng là do bột khai hay do lò nóng hơn?', 'If oven heat changes too, how do you know whether powder or heat changed the rise?')],
              [q('Cho 2 g bột khai vào bánh mỏng và 6 g vào bánh dày, mỗi mức nướng 1 mẻ', 'Put 2 g in thin biscuits and 6 g in thick ones, baking 1 batch each'),
                q('Bề dày hai bên khác nhau rồi thì so bề cao có công bằng không?', 'If the thicknesses already differ, is comparing their height fair?')],
              [q('Đổi 2 g và 6 g bột khai, nướng mỗi mức 1 cái rồi nhìn bằng mắt', 'Use 2 g and 6 g of powder, bake 1 biscuit each and judge by eye'),
                q('Nướng có 1 cái mỗi mức và chỉ nhìn bằng mắt có dễ sai lệch không?', 'Could baking just 1 biscuit each and eyeballing it easily mislead you?')],
              [q('Cùng bột, bề dày, lò, thời gian; chỉ đổi 2 g, 4 g, 6 g mỗi kí bột, đo cao 3 lần', 'Same dough, thickness, oven, time; vary only 2 g, 4 g, 6 g per kg, measure 3 times'),
                q('Chỉ đổi lượng bột khai qua 3 mức, giữ mọi thứ khác y hệt và đo lặp 3 lần.', 'Only powder varies across 3 levels while all else stays fixed, measured 3 times.'), true]
            ],
            q('Muốn so công bằng, chỉ đổi lượng bột khai 2 g, 4 g, 6 g cho mỗi kí bột; giữ nguyên bột, bề dày, lò và thời gian, đo bề cao mỗi mức 3 lần.',
              'For a fair test, vary only 2 g, 4 g and 6 g per kg of dough; keep dough, thickness, oven and time fixed, and measure height 3 times each.'),
            { svg: figA2, alt: q('Ba khung ghi 2 g/kg, 4 g/kg, 6 g/kg kèm dấu hỏi.', 'Three frames showing 2 g/kg, 4 g/kg and 6 g/kg with a question mark.') }),
          {
            id: 'c8vn-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ thấy gói bột trắng trong bếp tiệm bánh, tưởng là đường, đòi nếm thử. Con nói gì và làm gì?',
              'A young child sees a packet of white powder in the bakery kitchen, thinks it is sugar, and wants to taste it. What do you say and do?'),
            figure: { svg: figA3, alt: q('Khung trái vẽ hạt bột trắng, mũi tên sang ô dấu hỏi xem con nói gì và làm gì.', 'Left frame shows white powder grains pointing to a question mark box asking what you say and do.') },
            points: [
              q('Ngăn em ngay: không nếm, không ngửi sát gói bột trắng.', 'Stop them at once: do not taste or sniff the white powder closely.'),
              q('Giải thích bột trắng nhìn giống nhau nhưng là chất khác nhau.', 'Explain white powders look alike yet are different substances.'),
              q('Đưa em ra xa, báo người lớn đọc nhãn và cất chỗ cao.', 'Lead them away, tell an adult to read the label and store high.')
            ],
            model: q('Em ơi đừng nếm và đừng cúi ngửi nhé! Nhiều loại bột trắng nhìn giống đường lắm nhưng là chất khác hẳn, có thứ rất cay hoặc hại. Mình ra ngoài bếp thôi, để mình gọi người lớn đọc nhãn rồi cất gói bột lên chỗ cao.',
              'Wait, do not taste or sniff it! Many white powders look just like sugar yet are different substances that can sting or harm you. Let\'s step away and call an adult to read the label and put it up high.'),
            explain: q('Nhiều chất rắn trắng trong bếp nhìn giống đường hay muối nhưng tính chất khác hẳn. Trẻ em không nếm, không ngửi sát, đưa em nhỏ ra xa và báo người lớn cất chỗ cao.',
              'Many white kitchen solids look like sugar or salt yet behave very differently. Children never taste or sniff them, move younger kids away and ask an adult to store them high.')
          }
        ],
        mission: q('Ở nhà (không đụng bột khai, không nướng bánh): lấy 2 tờ khăn giấy giống nhau, nhỏ vô mỗi tờ 10 giọt nước; 1 tờ trải phẳng, 1 tờ gấp nhỏ lại nhiều lớp; để cùng một chỗ thoáng, cứ 10 phút sờ coi tờ nào khô trước; làm 3 lần, kẻ bảng; viết 2 câu: tờ nào khô trước và vì sao, chuyện này giống chuyện khí thoát khỏi bánh mỏng ở chỗ nào, khác ở chỗ nào (nước chỉ bay hơi, không có chất mới).',
          'At home (no baker\'s ammonia, no baking): take 2 identical paper towels and put 10 drops of water on each; lay 1 flat and fold 1 into many layers; leave both in the same airy spot and feel every 10 minutes to see which dries first; repeat 3 times, make a table; write 2 sentences: which dried first and why, how this matches gas leaving thin biscuits and how it differs (water only evaporates, no new substance).')
      },
      review: {
        cards: [
          { id: 'c8vn-r1', front: q('Bột khai có công thức gì và khi nóng lên phân huỷ thành những chất nào?', 'What is the formula of baker\'s ammonia and what does it form when heated?'),
            back: q('Bột khai là NH₄HCO₃. Khi nóng lên nó phân huỷ thành khí amoniac NH₃, khí carbon dioxide CO₂ và hơi nước H₂O.', 'Baker\'s ammonia is NH₄HCO₃. Heated, it decomposes into ammonia NH₃, carbon dioxide CO₂ and water vapour H₂O.') },
          { id: 'c8vn-r2', front: q('Vì sao mở lò bánh quy nghe mùi khai mà bánh quy nguội ăn lại thơm?', 'Why does the biscuit oven smell of ammonia while cooled biscuits taste sweet?'),
            back: q('Mùi khai là của khí amoniac NH₃. Bánh quy mỏng và khô nên khí thoát ra gần hết trước khi bánh chín xong.', 'The sharp smell is ammonia NH₃. Thin dry biscuits let almost all the gas escape before baking finishes.') },
          { id: 'c8vn-r3', front: q('Nêu hai con số thật có nguồn về bột khai.', 'State two sourced real numbers about baker\'s ammonia.'),
            back: q('Từ khoảng 60 °C bột khai phân huỷ nhanh; nó chỉ hợp bánh khô có lượng nước dưới 5%.', 'From about 60 °C it breaks down fast; it only suits dry bakes with under 5% water.') },
          { id: 'c8vn-r4', front: q('Vì sao bột khai biến mất trên khay không giống nước bay hơi?', 'Why is baker\'s ammonia disappearing on the tray not like water evaporating?'),
            back: q('Nước bay hơi vẫn là nước, còn bột khai đã xảy ra phản ứng hoá học tạo thành ba chất mới khác hẳn.', 'Evaporated water is still water, whereas baker\'s ammonia underwent a chemical reaction into three new substances.') },
          { id: 'c8vn-r5', front: q('Khi gặp bột khai hay gói bột trắng lạ trong bếp cần giữ an toàn thế nào?', 'What safety rule applies to baker\'s ammonia or unknown white powder in a kitchen?'),
            back: q('Không nếm, không ngửi sát, không tự đun; thấy cay mắt, cay mũi thì ra chỗ thoáng và gọi người lớn.', 'Never taste, sniff closely or heat it yourself; if eyes or nose sting, move to fresh air and tell an adult.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
