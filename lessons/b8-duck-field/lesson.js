/* Lesson: b8-duck-field — Vịt chạy đồng: thả cả bầy vô ruộng, sao lúa còn mà cỏ với ốc lại bớt? /
 * Ducks in the paddy: why do weeds and snails go but the rice stays?
 * Mở rộng KHTN 8 — Sinh học: Hệ sinh thái (sinh vật sản xuất, tiêu thụ, phân giải, chuỗi thức ăn, mật độ).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc phần đã kiểm chứng;
 * các liên kết ngoài không thuộc YouTube được bỏ tiền tố https:// do bộ lọc URL của công cụ):
 * - FAO 2018, Agroecological rice production in China (openknowledge.fao.org/server/api/core/bitstreams/6f228b0a-17ad-4e07-8104-e7adc3a15a2f/content) [trích]:
 *   kĩ thuật lúa vịt có cả ở Việt Nam; thả vịt con sau khi lúa bén rễ, 200 tới 350 con/ha; đông quá hư lúa; lúa trổ đưa vịt ra; vịt ăn ốc bươu nhỏ và vừa; giảm cỏ nhờ ăn, đạp và bùn phủ.
 * - Yu và cộng sự 2008 (pubmed.ncbi.nlm.nih.gov/18593042) [trích]:
 *   cỏ bớt 67,7% sau 15 ngày thả vịt so với ô đối chứng; rầy cũng bớt.
 * - Viện lúa quốc tế IRRI (knowledgebank.irri.org/bioControl/module_3/09.htm) [trích]:
 *   vịt ăn được rầy, bọ xít đen và ốc bươu vàng.
 * - AN TOÀN: CDC Mỹ (cdc.gov/bird-flu/risk-factors/backyard-flock-owners.html) [trích] và WHO (who.int/news-room/questions-and-answers/item/influenza-avian) [trích]:
 *   không đụng gia cầm bệnh hay chết; rửa tay xà phòng; sốt, ho, khó thở đi khám ngay; khó thở gọi 115 hoặc 113 (QĐ 1166/QĐ-TTg, đang chuyển tiếp).
 * - Video tham khảo (kiểm 2027-01-01):
 *   + VTV24, https://www.youtube.com/watch?v=6UGQUPLXtHA [đọc trọn lời thoại, tiếng Việt]
 *   + Mongabay, https://www.youtube.com/watch?v=ULmqOttH1D0 [đọc trọn lời thoại, tiếng Anh]
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu trong câu hỏi (c1, c2, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-duck-field/lab'].model.draw;
  var path = D.path, rect = D.rect, circle = D.circle, paddyBase = D.paddyBase,
    duck = D.duck, rice = D.rice, weed = D.weed, snail = D.snail,
    minerals = D.minerals, sunArrows = D.sunArrows;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155', MIN = '#9333ea';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (con|ngày|tuần|ô|khóm|m²|bụi|lần|lượt|câu|phút|hecta)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (ducks?|snails?|days?|weeks?|plots?|clumps?|m²|times?|trials?|cases?|min|ha)(?![a-z²³])/g, '$1\u00a0$2');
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
    rect(14, 18, 224, 146, '#f8fafc', SLATE, 2, 10) +
    paddyBase(22, 122, 208, 34, true) +
    rice(44, 122, 40) + rice(96, 122, 40) + rice(148, 122, 40) + rice(200, 122, 40) +
    duck(118, 108, 0.95) + weed(72, 122) + snail(174, 126, 6) +
    rect(252, 32, 132, 120, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(318, 104, '?', RED, 40) +
    lab(200, 206, 'sao lúa còn mà cỏ, ốc bớt?', 'why rice stays, weeds drop?', BLUE),
    244
  );

  var figEat = card(
    rect(14, 14, 372, 142, '#f8fafc', SLATE, 2, 10) +
    paddyBase(24, 114, 352, 34, true) +
    sunArrows(64, 24) + rice(64, 114, 42) + rice(324, 114, 42) +
    duck(168, 102, 1.1) + weed(230, 114) + snail(264, 118, 7) +
    lab(200, 190, 'vịt chê lá lúa, ăn cỏ và ốc', 'ducks skip rice, eat weeds', GREEN),
    226
  );

  var figCycle = card(
    rect(14, 14, 372, 142, '#f8fafc', SLATE, 2, 10) +
    paddyBase(24, 110, 352, 38, false) +
    duck(94, 96, 1) + go(132, 108, 174, 128, AMBER, 3) +
    minerals([[188, 134], [204, 130], [220, 136]]) +
    go(234, 128, 276, 108, MIN, 3) + rice(304, 110, 44) +
    lab(200, 190, 'vi khuẩn đổi phân ra khoáng', 'bacteria turn waste to minerals', BLUE),
    226
  );

  var figRealNum = card(
    lab(200, 26, 'Hai số thật về ruộng lúa vịt', 'Two real duck-paddy facts', INK) +
    rect(4, 62, 392, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 86, 'Thả 200–350 con mỗi hecta', '200–350 ducks per hectare', BLUE) +
    rect(4, 132, 392, 58, '#f0fdf4', GREEN, 2, 10) +
    lab(200, 154, 'Cỏ bớt ~68% sau 15 ngày', 'Weeds ~68% down in 15 d', GREEN),
    208
  );

  var figSummary = card(
    paddyBase(18, 94, 170, 28, true) + rice(52, 94, 34) + duck(114, 84, 0.85) + snail(156, 98, 5) +
    paddyBase(212, 94, 170, 28, false) + minerals([[248, 112], [274, 112]]) + rice(330, 94, 36) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(102, 168, 'ăn cỏ và ốc', 'eats weeds', GREEN) +
    lab(298, 168, 'bùn che nắng', 'mud shades', BLUE) +
    lab(102, 228, 'tạo khoáng', 'adds minerals', MIN) +
    lab(298, 228, 'tránh vịt ốm', 'no sick duck', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    paddyBase(24, 118, 198, 38, true) +
    duck(152, 106, 0.9) +
    path('M44,120 L74,114 M82,118 L112,112', '#22c55e', 3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'lúa non nổi, lá nguyên?', 'seedlings float intact?', BLUE),
    246
  );

  var figC2 = card(
    rect(16, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    paddyBase(22, 122, 90, 32, true) + rice(40, 122, 30) + duck(76, 110, 0.7) +
    rect(128, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    paddyBase(134, 122, 90, 32, false) + rice(152, 122, 30) + weed(182, 122) + weed(204, 122) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'thử cách nào chắc nhất?', 'which test is clearest?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    paddyBase(24, 122, 198, 34, false) +
    sunArrows(114, 28) + rice(86, 122, 38) + weed(146, 122) + minerals([[116, 144], [134, 142]]) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'cặp nào giành nhau vậy?', 'which pair competes alike?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    paddyBase(24, 122, 198, 34, true) +
    duck(62, 108, 0.8) + duck(114, 108, 0.8) + duck(166, 108, 0.8) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Phúc nhầm ở đâu?', 'where is Phuc wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    paddyBase(24, 122, 198, 34, false) +
    rice(68, 122, 42) + circle(68, 76, 6, '#f59e0b', '#b45309', 1.4) +
    rice(114, 122, 42) + circle(114, 76, 6, '#f59e0b', '#b45309', 1.4) +
    duck(166, 108, 0.9) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'lúa trổ hạt còn vịt sao?', 'ripe grain left with ducks?', BLUE),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#fff7ed', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 38, 'ô 5 000 m²', '5 000 m²', AMBER) +
    rect(206, 14, 186, 64, '#eff6ff', BLUE, 2, 10, ' class="p4-tile"') +
    lab(299, 38, '4 ốc / m²', '4 snails/m²', BLUE) +
    rect(8, 88, 186, 64, '#f0fdf4', GREEN, 2, 10, ' class="p4-tile"') +
    lab(101, 112, '25 ốc; 8 ng', '25/d; 8 days', GREEN) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 130, '?', RED, 30) +
    lab(200, 198, 'cần thả mấy con vịt?', 'how many ducks needed?', RED),
    236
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
      ['A', '40', '12'],
      ['B', '10', '1'],
      ['C', '30', '3'],
      ['D', '18', '6']
    ];
    var s = lab(50, 28, 'Đàn', 'Flock', INK) +
      lab(176, 28, 'Ốc / ngày', 'Snails/d', GREEN) +
      lab(314, 28, 'Khóm gãy', 'Bent/100', RED) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 68 * i;
      s += rect(4, y0, 392, 64, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-flock="' + r[0] + '" data-snails="' + r[1] + '" data-bent="' + r[2] + '"') +
        same(50, y0 + 40, r[0], INK) +
        same(176, y0 + 40, r[1], INK) +
        same(314, y0 + 40, r[2], INK);
    });
    return card(s + lab(200, 364, 'nên chọn đàn vịt nào?', 'which duck flock fits?', BLUE), 404);
  })();

  var figA1 = card(
    rect(16, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    paddyBase(22, 120, 90, 34, true) + rice(46, 120, 30) + duck(78, 108, 0.7) +
    rect(128, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    rect(134, 118, 90, 36, '#78350f', 'none', 0, 2) + weed(152, 118) + weed(178, 118) + weed(204, 118) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    paddyBase(22, 122, 90, 32, false) + rice(42, 122, 30) + duck(76, 112, 0.6) +
    rect(128, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    paddyBase(134, 122, 90, 32, false) + rice(150, 122, 30) + duck(186, 106, 1.0) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so giống nhỏ, lớn sao?', 'compare small & big ducks?', BLUE),
    246
  );

  var figA3 = card(
    /* Không vẽ vịt chết, không vẽ trẻ em bồng vịt */
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(24, 120, 198, 36, '#a16207', 'none', 0, 4) +
    duck(116, 112, 0.9) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    246
  );

  var altEat = q('Ruộng nước đục có lúa xanh đứng thẳng hàng, vịt vàng nhạt mỏ cam hướng về túm cỏ xanh đậm và ốc xoắn nâu, có mũi tên nắng vàng cam.',
    'Murky paddy with upright green rice, pale-yellow duck with orange beak facing dark-green weeds and brown snail under amber sun arrows.');
  var altCycle = q('Vịt trên mặt ruộng nối mũi tên xuống bùn nâu có chấm tím chất khoáng, rồi mũi tên lên rễ khóm lúa xanh.',
    'Duck on paddy with arrow down to mud containing purple mineral dots, then arrow up to green rice roots.');
  var altReal = q('Hai khung số thật: ruộng lúa vịt thường thả 200 tới 350 con mỗi hecta; cỏ bớt khoảng 68% sau 15 ngày.',
    'Two real-figure cards: duck-rice paddies stock 200 to 350 ducks per hectare; weeds drop about 68% after 15 days.');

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
    id: 'b8-duck-field',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Hệ sinh thái: lùa cả bầy vịt xuống ruộng lúa đang xanh, sao chủ ruộng lại cười cảm ơn chú Bảy?',
      'An Ecosystem extension: hundreds of ducks rush into green rice, so why does the farmer thank the herder?'),
    terms: [
      q('hệ sinh thái', 'ecosystem'),
      q('quần thể', 'population'),
      q('quần xã', 'community'),
      q('sinh vật sản xuất', 'producer'),
      q('sinh vật tiêu thụ', 'consumer'),
      q('sinh vật phân giải', 'decomposer'),
      q('chuỗi thức ăn', 'food chain'),
      q('chất khoáng', 'minerals'),
      q('mật độ', 'density')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VTV24', verified: '2027-01-01',
        title: q('Hai vụ lúa kết hợp nuôi vịt và cá đồng ở Đồng Tháp', 'Two rice crops with ducks and wild fish in Dong Thap (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=6UGQUPLXtHA' },
      { kind: 'video', lang: 'en', source: 'Mongabay', verified: '2027-01-01',
        title: q('Vì sao thả vịt vô ruộng lúa? (tiếng Anh)', 'Why use ducks as rice farmers?'),
        url: 'https://www.youtube.com/watch?v=ULmqOttH1D0' }
    ],
    steps: {
      hook: {
        scenario: q('Sáng sớm, chú Bảy chống xuồng lùa bầy vịt mấy trăm con qua rạch. Vịt ùa xuống ruộng lúa đang xanh, kêu cạp cạp vang đồng. Con tưởng lúa sắp tiêu. Vậy mà chủ ruộng đứng trên bờ cười, còn cảm ơn chú Bảy. Một tháng sau, lúa vẫn ngay hàng còn cỏ với ốc thưa hẳn.',
          'At dawn, Uncle Bay steers hundreds of ducks into a green rice paddy. You expect the rice to be ruined—yet the farmer smiles and thanks him. A month later, the rice stands tall in neat rows while weeds and snails are sparse.'),
        prompt: q('Vì sao thả bầy vịt vô ruộng đang xanh lại giúp giảm cỏ với ốc mà không phá sạch cây lúa?',
          'Why does releasing ducks into a green paddy cut down weeds and snails without eating all the rice?'),
        figure: { svg: figHook, alt: q('Ruộng lúa nước đục có khóm lúa xanh thẳng hàng, con vịt vàng nhạt bơi gần cỏ dại và ốc nâu cạnh dấu hỏi.', 'Murky paddy with upright green rice rows, a pale-yellow duck near weeds and a brown snail beside a question mark.') },
        options: [
          { text: q('Vì người chăn vịt đã tập riêng cho đàn vịt biết né cây lúa và chỉ đi tìm mỗi ốc bươu', 'Because the herder trained the flock to skip rice leaves and hunt only apple snails') },
          { text: q('Vì lá lúa nhám cứng nên vịt chê; nó ăn cỏ non, ốc nhỏ, sục bùn che nắng cỏ và thải phân', 'Because rough rice leaves deter ducks; they eat tender weeds and snails, muddy water, and fertilize') },
          { text: q('Vì vịt xuống ruộng chỉ uống nước cho mát rồi bơi qua bờ chứ không hề ăn gì trong ruộng', 'Because ducks only cool off and drink water in the paddy without eating anything there') }
        ],
        answer: 1,
        reveal: q('Lá lúa nhám và cứng vì chứa nhiều chất giống cát mịn nên vịt không ưa. Vịt thích ăn cỏ non mềm, ốc nhỏ, rầy và sâu, lại đạp sục bùn che bớt nắng cỏ con; phân vịt được vi khuẩn phân giải thành chất khoáng nuôi lúa.',
          'Rice leaves feel rough and tough so ducks leave them alone. They eat tender weeds, small snails, and insects, stir mud that shades young weeds, and mud bacteria turn their waste into minerals for rice.')
      },
      explore: {
        intro: q('Ruộng mẫu giả sử ở trò 1: thả vịt 2 tuần thì mỗi ô còn 20 bụi cỏ. Con đoán trước rồi mới xem kết quả. Mỗi câu chỉ tính lần đầu.',
          'Supposed sample paddy in game 1: after 2 weeks of ducks, each plot has 20 weed clumps left. Guess first, then see the result. Only your first guess counts.'),
        widget: 'b8-duck-field/lab',
        tasks: [
          { id: 'b8dm-t1', auto: true, text: q('Mở Cỏ còn nhiều hay ít? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More or fewer weeds? Get 4 cases right on the first guess.') },
          { id: 'b8dm-t2', auto: true, text: q('Mở Ai lo việc này? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who does this? Get 4 cases right on the first guess.') },
          { id: 'b8dm-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm cỏ ít đi, nhiều hơn hay vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes leave fewer, more, or equal weeds?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vịt, lúa và vi khuẩn trong hệ sinh thái ruộng', 'Ducks, rice, and bacteria in the paddy ecosystem'),
            items: [
              { svg: figEat, alt: altEat,
                text: q('Lá lúa nhám cứng nên vịt chê; nó ăn cỏ non, ốc nhỏ và sục bùn che nắng cỏ con.', 'Rough rice leaves deter ducks; they eat tender weeds and snails and muddy water to shade weeds.') },
              { svg: figCycle, alt: altCycle,
                text: q('Phân vịt rớt xuống, vi khuẩn (**sinh vật phân giải**) đổi thành **chất khoáng** cho rễ lúa hút.', 'Mud bacteria (**decomposer**s) break duck waste into **minerals** that rice roots absorb.') },
              { svg: figCycle, alt: altCycle,
                text: q('Trong **hệ sinh thái** ruộng, lúa cỏ là **sinh vật sản xuất**, ốc vịt là **sinh vật tiêu thụ**.', 'In this **ecosystem**, rice and weeds are **producer**s, while snails and ducks are **consumer**s.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Vịt ăn lá lúa như trâu bò gặm cỏ? Không: lá lúa nhám cứng, vịt chê, nó chọn cỏ non mềm và ốc.', 'Do ducks graze rice like cattle? No: rice leaves are rough and tough, so ducks pick weeds and snails.') },
          {
            type: 'check',
            question: mc('b8dm-c1', 'explain',
              q('Giả sử chủ ruộng nôn nóng thả vịt vô ruộng mới sạ 5 ngày; sáng sau lúa non nổi lềnh bềnh, lá còn nguyên không bị cắn. Vì sao?',
                'Suppose a farmer releases ducks into rice sown just 5 days ago; next morning seedlings float intact without bite marks. Why?'),
              [
                [q('Vì bầy vịt đã lặn xuống ăn sạch phần rễ non bên dưới khiến cây lúa tự nổi lên mặt nước', 'Because ducks dove down and ate every tender root underneath, making seedlings float up'),
                  q('Nếu rễ bị ăn sạch thì vớt cây lúa lên, con có còn thấy rễ không?', 'If the roots had been eaten, would you still see any when you lift a seedling?')],
                [q('Vì rễ lúa non chưa bám chắc vô bùn, vịt bơi và đạp chân sục bùn làm tróc gốc nổi lên', 'Because young roots were not anchored yet; swimming ducks kicked mud and uprooted them'),
                  q('Lúa mới 5 ngày rễ chưa bám chắc vô bùn, nên vịt bơi và sục bùn dễ làm tróc gốc cây non.', 'At 5 days old, shallow roots have not gripped the mud, so swimming and stirring uproots them.'), true],
                [q('Vì phân vịt mới thải ra quá nóng làm cây lúa non héo rũ ngay trong đêm rồi tự nổi lên', 'Because fresh duck droppings were too hot, wilting seedlings overnight until they floated'),
                  q('Cây bị héo thì lá nhìn ra sao? Con đọc lại đề coi lá lúa thế nào.', 'What do wilted leaves look like? Read again how the leaves were.')],
                [q('Vì nước đục suốt một đêm làm cây lúa non thiếu ánh nắng nên chết nhanh rồi nổi lềnh bềnh', 'Because murky water overnight starved seedlings of sunlight so they died and floated up'),
                  q('Ban đêm thì có nắng để bị che không?', 'Is there any sunlight at night to be blocked?')]
              ],
              q('Lúa mới sạ 5 ngày nên rễ còn ngắn, chưa bám chắc vô bùn; khi vịt bơi và đạp chân sục bùn sẽ làm cây lúa non bị tróc gốc nổi lên dù lá không bị cắn.',
                'At 5 days old, seedling roots have not gripped the mud firmly, so swimming and mud-stirring ducks easily uproot them without biting the leaves.'),
              { svg: figC1, alt: q('Ruộng nước đục, con vịt đang bơi, vài cây lúa non nằm ngang trên mặt nước, cạnh dấu hỏi.', 'Murky paddy, a swimming duck, and a few seedlings lying flat on the water beside a question mark.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật về ruộng lúa nuôi vịt', 'Two real numbers about duck-rice paddies'),
            items: [
              { svg: figRealNum, alt: altReal,
                text: q('Tài liệu của FAO ghi ruộng lúa nuôi vịt ở Trung Quốc thường thả chừng 200 tới 350 con mỗi hecta.', 'FAO reports that duck-rice paddies in China typically stock about 200 to 350 ducks per hectare.') },
              { svg: figRealNum, alt: altReal,
                text: q('Một ruộng thí nghiệm đo được cỏ bớt chừng 68% sau 15 ngày thả vịt so với ruộng không thả.', 'A field trial measured weeds dropping roughly 68% after 15 days with ducks versus no ducks.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Rễ lúa ăn thẳng phân vịt? Không: vi khuẩn phải phân giải phân thành chất khoáng thì rễ mới hút được.', 'Do rice roots eat raw duck waste? No: bacteria must decompose it into minerals before roots absorb it.') },
          {
            type: 'check',
            question: mc('b8dm-c2', 'real-world',
              q('Giả sử nhóm muốn biết có đúng vịt làm cỏ bớt đi không. Cách kiểm chứng nào chắc nhất?',
                'Suppose a group wants to test whether ducks truly reduce weeds. Which test is clearest?'),
              [
                [q('So số bụi cỏ ở một ruộng có thả vịt tại xã này với một ruộng không thả vịt ở xã khác', 'Compare weed counts in a duck paddy in one commune against a no-duck paddy in another'),
                  q('Hai xã khác đất, khác nước và giống lúa thì sao biết cỏ ít hơn là nhờ bầy vịt?', 'Two communes differ in soil, water, and rice—how would you know ducks caused fewer weeds?')],
                [q('Chỉ đếm số bụi cỏ đúng một lần ở ruộng có thả vịt sau khi chú Bảy đã lùa bầy vịt đi', 'Count weeds only once in the duck paddy right after Uncle Bay herds the flock away'),
                  q('Không đếm lúc trước khi thả và không có ô không thả vịt đối chứng thì lấy gì so sánh?', 'Without before-counts and a no-duck control plot, what can you compare against?')],
                [q('Đi hỏi những người chăn vịt chạy đồng lâu năm xem họ có thấy vịt ăn nhiều cỏ dại không', 'Ask experienced duck herders whether they think their flocks eat a lot of paddy weeds'),
                  q('Nghe kể lại thì có số liệu nào để so không?', 'Does hearing stories give you any numbers to compare?')],
                [q('Cùng ruộng chia 6 ô bằng nhau: 3 ô thả vịt, 3 ô rào lưới không vịt, đếm cỏ trước và sau 4 tuần', 'One paddy, 6 equal plots: 3 with ducks, 3 fenced, count weeds before and after 4 weeks'),
                  q('Chia cùng ruộng thành 3 ô có vịt và 3 ô rào đối chứng, đếm trước và sau 4 tuần mới chắc chắn.', 'Splitting one paddy into 3 duck plots and 3 fenced controls counted before and after 4 weeks is solid.'), true]
              ],
              q('Nhóm chia cùng một ruộng thành 6 ô bằng nhau (3 ô cho vịt vô, 3 ô rào lưới không cho vịt vô) rồi đếm cỏ trước và sau 4 tuần để so công bằng.',
                'Split one paddy into 6 equal plots (3 with ducks, 3 fenced without) and count weeds before and after 4 weeks for a fair comparison.'),
              { svg: figC2, alt: q('Hai ô ruộng: ô trái có lúa và con vịt, ô phải có lúa và nhiều bụi cỏ không có vịt cạnh dấu hỏi.', 'Two paddy plots: left has rice with a duck, right has rice with many weeds and no duck beside a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không đụng vịt bệnh, vịt chết; báo người lớn. Chơi với vịt xong rửa tay xà phòng. Sau đó sốt, ho: đi khám ngay. Khó thở: gọi 115 hoặc 113.',
            'Never touch sick or dead ducks; tell an adult. Wash hands with soap after. Fever or cough: see a doctor. Hard to breathe: call 115 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: vịt ăn cỏ và ốc, sục bùn che nắng cỏ, vi khuẩn phân giải phân thành chất khoáng nuôi lúa; tránh vịt bệnh.', 'Summary: ducks eat weeds and snails, mud shades weeds, bacteria make minerals for rice; avoid sick ducks.') },
        keyPoints: [
          { svg: figEat, alt: altEat, text: q('Lá lúa nhám nên vịt chê, chọn ăn cỏ non và ốc nhỏ.', 'Rough rice leaves deter ducks, so they eat weeds and snails.') },
          { svg: figEat, alt: altEat, text: q('Vịt đạp sục bùn làm nước đục, che bớt nắng cỏ con.', 'Ducks stir murky mud that shades young underwater weeds.') },
          { svg: figCycle, alt: altCycle, text: q('Vi khuẩn phân giải phân vịt thành chất khoáng cho rễ lúa.', 'Bacteria break duck waste into minerals for rice roots.') },
          { svg: figRealNum, alt: altReal, text: q('Ruộng thường thả 200–350 con/ha; thử nghiệm giảm ~68% cỏ.', 'Paddies stock 200–350 ducks/ha; trials saw ~68% less weed.') },
          { svg: figA3, alt: q('Không đụng vịt bệnh hay vịt chết, rửa tay xà phòng sau khi chơi.', 'Never touch sick or dead ducks; wash hands with soap.'), text: q('Không đụng vịt bệnh, vịt chết; rửa tay xà phòng ngay.', 'Never touch sick or dead ducks; wash hands with soap.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Nối bài Hệ sinh thái: vai trò sinh vật sản xuất, tiêu thụ, phân giải và chuỗi thức ăn.', 'Links to Ecosystems: producers, consumers, decomposers, and food chains.') },
          { lesson: 'b8-populations-communities', note: q('Nối bài Quần thể và quần xã: mật độ quần thể và quan hệ giữa các loài trong quần xã.', 'Links to Populations and communities: density and species interactions.') }
        ]
      },
      practice: {
        questions: [
          mc('b8dm-p1', 'connect',
            q('Nối bài Quần thể và quần xã: cỏ bớt thì lúa tốt hơn vì hai bên giành nhau ánh nắng và chất khoáng. Cặp nào cũng giành nhau vậy?',
              'Link to Communities: fewer weeds help rice because both compete for light and minerals. Which pair competes the same way?'),
            [
              [q('Hai loài cá cùng sống trong một ao nhỏ và cùng ăn chung một thứ rong đáy ao', 'Two fish species living in the same small pond and feeding on the same pondweed'),
                q('Hai loài cá cùng tranh một nguồn thức ăn chung là quan hệ cạnh tranh, y như lúa và cỏ giành nắng khoáng.', 'Two fish sharing one limited food source compete directly, just like rice and weeds competing for light and minerals.'), true],
              [q('Con nhện giăng tơ ngoài ruộng lúa rồi bắt ăn con rầy nâu nhảy vô lưới', 'A spider spinning a web in the paddy to catch and eat a brown planthopper'),
                q('Nhện với rầy cùng giành một thứ, hay con này là đồ ăn của con kia?', 'Do the spider and planthopper want the same thing, or is one the food of the other?')],
              [q('Con ong bay tới bông hoa cải hút mật ngọt đồng thời giúp mang hạt phấn sang hoa khác', 'A bee visiting a flower for sweet nectar while carrying pollen to another blossom'),
                q('Ong đi rồi thì bông hoa bị thiệt hay được lợi?', 'After the bee leaves, has the flower lost or gained?')],
              [q('Con ve nhỏ bám chặt trên da con chó để hút máu sống bám lâu ngày', 'A small tick clinging to a dog’s skin to feed on its blood over time'),
                q('Con ve sống nhờ vô đâu? Con chó có giành lại thứ gì của con ve không?', 'What does the tick live on? Is the dog after the same thing?')]
            ],
            q('Hai loài cá trong cùng một ao cùng ăn một thứ rong tạo ra quan hệ cạnh tranh nguồn thức ăn, giống hệt lúa và cỏ giành ánh nắng, chất khoáng.',
              'Two fish species sharing one pondweed compete for the same food, just as rice and weeds compete for sunlight and minerals.'),
            { svg: figP1, alt: q('Cây lúa và bụi cỏ cùng mọc trên một ô ruộng dưới mũi tên ánh nắng vàng cam và chấm tím chất khoáng cạnh dấu hỏi.', 'Rice and weeds sharing one plot under amber sun arrows and purple mineral dots beside a question mark.') }),
          mc('b8dm-p2', 'find-error',
            q('Bạn Phúc nói: “Vịt dọn ốc dọn cỏ giỏi vậy thì cứ thả thật đông, càng đông lúa càng tốt.” Bạn Phúc nhầm ở đâu?',
              'Phuc says: “Ducks clear snails and weeds so well that we should pack in as many as possible—more ducks, better rice.” Where is Phuc wrong?'),
            [
              [q('Nhầm vì thả thật đông thì vịt no ốc mau, sau đó cả bầy chỉ lên bờ đứng ngủ chứ không xuống ruộng nữa', 'Wrong because a huge flock fills up on snails fast, then just sleeps on the bank and stops working'),
                q('Cùng bấy nhiêu ốc mà chia cho nhiều vịt hơn thì mỗi con được nhiều hay ít?', 'With the same number of snails shared by more ducks, does each duck get more or less?')],
              [q('Nhầm vì thả đông thì vi khuẩn trong bùn không còn làm việc phân giải chất thải nữa', 'Wrong because mud bacteria stop decomposing waste whenever there are many ducks'),
                q('Có thêm phân để phân giải thì vi khuẩn có lí do gì để ngừng?', 'With more waste to break down, why would the bacteria stop?')],
              [q('Nhầm vì đông quá thì vịt thiếu thức ăn, chen nhau đạp gãy lúa; cần giữ mật độ vừa sức ruộng', 'Wrong: too many ducks run short of food and trample rice; density must fit the paddy'),
                q('Mật độ quá cao khiến vịt thiếu đồ ăn và chen chúc đạp gãy khóm lúa, nên phải thả vừa sức ruộng.', 'Overcrowding leaves ducks hungry and trampling rice stalks, so density must match the paddy.'), true],
              [q('Nhầm vì thả đông thì lá lúa tự mềm đi hẳn nên cả bầy vịt chuyển sang ăn sạch lá lúa', 'Wrong because crowding makes rice leaves turn soft so the flock eats all the leaves'),
                q('Lá lúa có biết trong ruộng có mấy con vịt không?', 'Can a rice leaf know how many ducks are in the field?')]
            ],
            q('Thả quá đông vượt mật độ vừa sức ruộng sẽ làm vịt thiếu thức ăn, chen chúc đạp gãy cây lúa và gây hại thay vì giúp lúa tốt hơn.',
              'Overstocking past the paddy’s safe density leaves ducks short of food and trampling rice stalks instead of helping the crop.'),
            { svg: figP2, alt: q('Nhiều con vịt bơi chen sát nhau trong một khoảnh ruộng nước đục cạnh khung dấu hỏi.', 'Several ducks crowded closely inside a small murky paddy frame beside a question mark.') }),
          mc('b8dm-p3', 'what-if',
            q('Giả sử lúa đã trổ bông, hạt đang chắc mà chủ ruộng quên lùa bầy vịt ra ngoài. Chuyện gì dễ xảy ra?',
              'Suppose the rice has headed and grains are filling, yet the farmer forgets to herd the ducks out. What is likely to happen?'),
            [
              [q('Vịt vẫn không đụng tới bông lúa, vì hạt lúa cũng nhám cứng y hệt như lá lúa nên nó chê luôn', 'Ducks still ignore the grain heads because rice grains feel just as rough and hard as the leaves do'),
                q('Ở nhà người ta cho gà vịt ăn thứ gì trong bao?', 'What do people at home feed chickens and ducks from a sack?')],
              [q('Vịt rỉa ăn hạt lúa trên bông vì hạt ngon và nhiều chất hơn lá nhám, nên chủ bị mất lúa', 'Ducks peck the rice grains because grains are tasty and nutritious, causing crop loss'),
                q('Lá lúa nhám cứng nhưng hạt lúa lại giàu chất và ngon miệng, nên vịt sẽ rỉa ăn gây mất mùa.', 'Unlike rough leaves, rice grains are nutritious and tasty, so ducks peck them and cut the harvest.'), true],
              [q('Hạt lúa nặng làm bầy vịt sợ không dám bơi vô ruộng nữa nên chúng tự bò lên bờ đứng', 'Heavy grain heads scare the ducks away so the whole flock climbs onto the bank alone'),
                q('Bông lúa có làm gì được con vịt không?', 'Can a head of rice do anything to a duck?')],
              [q('Bông lúa rũ xuống giúp bầy vịt ăn cỏ nhanh gấp đôi mà không hề đụng một hạt lúa nào', 'Drooping grain heads help ducks clear weeds twice as fast without touching any grain'),
                q('Đồ ăn ngon treo ngay trước mỏ thì con vịt có bỏ qua không?', 'Would a duck skip good food hanging right in front of its bill?')]
            ],
            q('Lá lúa thì nhám cứng nhưng hạt lúa lại ngon và giàu chất; khi lúa trổ bông mà không lùa vịt ra, vịt sẽ rỉa hạt lúa làm mất năng suất.',
              'Rough leaves deter ducks, but plump grains are tasty and rich; leaving ducks in headed rice lets them eat the harvest.'),
            { svg: figP3, alt: q('Khóm lúa có bông hạt vàng cam ở ngọn đứng cạnh con vịt đang bơi trước khung dấu hỏi.', 'Rice clumps with golden-amber grain heads beside a swimming duck next to a question mark.') }),
          {
            id: 'b8dm-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử ruộng rộng 5 000 m², mỗi m² có 4 con ốc nhỏ. Mỗi con vịt ăn 25 con ốc một ngày. Cần thả mấy con vịt để dọn hết số ốc ấy trong 8 ngày?',
              'Suppose a 5 000 m² paddy has 4 small snails per m². Each duck eats 25 snails a day. How many ducks are needed to clear them all in 8 days?'),
            figure: { svg: figP4, alt: q('Ba ô số liệu: ruộng 5 000 m²; 4 ốc mỗi m²; mỗi vịt ăn 25 ốc/ngày trong 8 ngày; và ô dấu hỏi số con vịt.', 'Three data tiles: 5 000 m² plot; 4 snails/m²; 25 snails/day for 8 days; plus question mark for ducks.') },
            answer: 100, tolerance: 0, unit: q('con', 'ducks'),
            commonErrors: [
              { value: 800, feedback: q('Bấy nhiêu vịt thì dọn xong trong mấy ngày? Đề cho mấy ngày?', 'How many days would that many ducks need? How many days are you given?') },
              { value: 25, feedback: q('Con coi lại tổng số ốc: mỗi mét vuông có mấy con?', 'Check the total number of snails: how many are there on each square metre?') },
              { value: 6400, feedback: q('Có nhiều ngày hơn thì cần nhiều vịt hơn hay ít vịt hơn?', 'With more days, do you need more ducks or fewer?') }
            ],
            wrongFeedback: q('Cả ruộng có mấy con ốc? Một con vịt ăn được mấy con trong suốt thời gian đề cho?', 'How many snails are in the whole field? How many can one duck eat in all the days given?'),
            hint: q('Tính tổng số ốc trên cả ruộng, rồi chia cho số ốc một con vịt ăn trong 8 ngày?', 'Find total snails in the paddy, then divide by what one duck eats in 8 days?'),
            explain: q('Tổng số ốc là 5 000 × 4 = 20 000 con. Một con vịt ăn trong 8 ngày được 25 × 8 = 200 con. Số vịt cần thả là 20 000 : 200 = 100 con.',
              'Total snails: 5 000 × 4 = 20 000. One duck eats 25 × 8 = 200 snails in 8 days. Ducks needed: 20 000 / 200 = 100 ducks.')
          },
          {
            id: 'b8dm-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng đi của chất trong hệ sinh thái ruộng lúa vịt theo đúng thứ tự.',
              'Put these 5 stages of matter moving through the duck-rice paddy ecosystem in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Cỏ dùng ánh nắng tạo chất hữu cơ', 'Weeds use sunlight to make organic matter') },
              { text: q('Ốc ăn cỏ', 'Snails eat the weeds') },
              { text: q('Vịt ăn ốc', 'Ducks eat the snails') },
              { text: q('Vi khuẩn phân giải phân vịt', 'Bacteria decompose duck droppings') },
              { text: q('Rễ lúa hút chất khoáng', 'Rice roots absorb the minerals') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Bắt đầu từ loài tự dùng ánh nắng tạo chất hữu cơ trước khi các con vật ăn nhau?', 'Start with the organism using sunlight to make food before animals eat one another?'),
            explain: q('Cỏ dùng ánh nắng tạo chất hữu cơ, ốc ăn cỏ, vịt ăn ốc, vi khuẩn phân giải phân vịt thành chất khoáng để rễ lúa hút lại.',
              'Weeds make organic matter from sunlight, snails eat weeds, ducks eat snails, bacteria break down waste into minerals, and rice roots absorb them.')
          },
          mc('b8dm-p6', 'real-world',
            q('Bảng bốn đàn vịt giả sử (10 tới 40 con ốc, gãy 1 tới 12 khóm trên 100 khóm): cần đàn ăn ít nhất 20 ốc mỗi ngày và làm gãy không quá 5 khóm. Chọn đàn nào?',
              'Four supposed duck flocks (10 to 40 snails/day, 1 to 12 bent clumps per 100): need at least 20 snails/day and at most 5 bent clumps. Which flock?'),
            [
              [q('Đàn A, vì mỗi con ăn tới 40 con ốc một ngày, dọn ốc nhanh nhất trong cả bảng', 'Flock A, because eating 40 snails a day clears snails fastest in the table'),
                q('Đàn A dọn ốc giỏi thật. Còn gãy 12 khóm thì có quá mức cho phép không?', 'Flock A does clear snails well. But do 12 broken clumps go over the limit?')],
              [q('Đàn B, vì chỉ làm gãy đúng 1 khóm lúa là ít gãy nhất trong cả bảng', 'Flock B, because bending just 1 clump causes the least damage in the table'),
                q('Đàn B ít làm gãy lúa thật. Còn 10 con ốc thì đã tới mức cần chưa?', 'Flock B does spare the rice. But do 10 snails reach what is needed?')],
              [q('Đàn C, vì ăn 30 con ốc mỗi ngày và chỉ làm gãy 3 khóm đều đạt cả hai chuẩn', 'Flock C, because 30 snails a day and 3 bent clumps both meet the two limits'),
                q('Đúng rồi: 30 con ốc là hơn mức 20, còn gãy 3 khóm thì dưới mức 5.', 'Right: 30 snails is above the 20 needed, and 3 broken clumps is under the limit of 5.'), true],
              [q('Đàn D, vì ăn nhiều ốc hơn đàn B và làm gãy lúa ít hơn đàn A một nửa', 'Flock D, because it eats more snails than B and bends half as much rice as A'),
                q('Hơn đàn này, kém đàn kia chưa đủ. Con so 18 con ốc và 6 khóm với hai mức đề ra xem?', 'Beating other flocks is not enough. Compare 18 snails and 6 clumps with the two limits?')]
            ],
            q('Đàn A làm gãy quá nhiều (12 > 5); đàn B ăn quá ít ốc (10 < 20); đàn D trượt cả hai (18; 6). Chỉ đàn C (30 ốc; 3 khóm) đạt cả hai yêu cầu.',
              'Flock A bends too much rice (12 > 5); Flock B eats too few snails (10 < 20); Flock D misses both (18; 6). Only Flock C (30 snails; 3 bent) passes both.'),
            { svg: figP6, alt: q('Bảng bốn đàn vịt giả sử A, B, C, D với cột số ốc ăn mỗi ngày và số khóm lúa bị gãy trên 100 khóm.', 'Table of four supposed duck flocks A, B, C, D showing snails eaten daily and bent clumps per 100.') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử ngoài ruộng lúa của nhóm và một tình huống an toàn ở bờ ruộng.',
          'Two supposed field cases plus one real safety moment on the paddy bank.'),
        questions: [
          mc('b8dm-a1', 'real-world',
            q('Giả sử thả vịt đều khắp mà sau 3 tuần chỉ góc phía đông còn đầy cỏ; góc ấy đất gò cao, gần như khô nước. Nghi gì và kiểm sao?',
              'Suppose ducks roam evenly, yet after 3 weeks only the east corner stays full of weeds; that corner is high and nearly dry. Suspect what and test how?'),
            [
              [q('Nghi góc cạn vịt ít lên; chủ ruộng đo mực nước các góc, be bờ cho ngập đều, 2 tuần sau đếm lại cỏ', 'Suspect dry ground keeps ducks out; measure depth, flood that corner, recount in 2 weeks'),
                q('Đo mực nước, be bờ cho góc gò ngập đều như các góc khác rồi 2 tuần sau đếm lại cỏ kiểm tra đúng nguyên nhân.', 'Measuring water depth, flooding that corner evenly, and recounting weeds 2 weeks later tests the cause directly.'), true],
              [q('Nghi bầy vịt đã chán ăn cỏ; bán hết bầy cũ, mua bầy khác về thả rồi 2 tuần sau đếm lại cỏ ở góc đó', 'Suspect the ducks got bored of weeds; sell the flock, buy a new one, then recount that corner in 2 weeks'),
                q('Cũng bầy vịt đó, mấy góc kia có sạch cỏ không?', 'The same flock: did it clear the other corners?')],
              [q('Nghi giống cỏ ở góc đông có độc nên vịt né; nhổ hết cỏ góc đó rồi trồng giống lúa khác vô chỗ trống', 'Suspect the east-corner weeds are toxic; pull them all out and plant another rice variety in the gap'),
                q('Nhổ hết cỏ rồi thì còn gì để biết cỏ đó có độc hay không?', 'Once the weeds are gone, what is left to show whether they were toxic?')],
              [q('Nghi góc đó thiếu phân vịt; xúc thêm phân rải vô rồi 2 tuần sau đếm lại số bụi cỏ', 'Suspect that corner lacks duck droppings; spread more there, then recount the weeds in 2 weeks'),
                q('Thêm chất khoáng thì cỏ mọc ít đi hay tốt hơn?', 'With more minerals, do weeds grow less or better?')]
            ],
            q('Nghi góc gò cao khô nước nên vịt ít bơi tới ăn cỏ và sục bùn. Chủ ruộng đo mực nước các góc, be bờ cho góc đông ngập đều rồi 2 tuần sau đếm lại cỏ.',
              'Suspect the nearly dry high corner kept ducks from swimming there. Measure depths, flood the east corner evenly, and recount weeds 2 weeks later.'),
            { svg: figA1, alt: q('Hai khung so sánh: khung trái ruộng ngập nước có vịt và ít cỏ, khung phải góc đất nâu cao khô nước đầy cỏ cạnh dấu hỏi.', 'Two comparison frames: left flooded paddy with a duck and few weeds, right dry high brown bank full of weeds beside a question mark.') }),
          mc('b8dm-a2', 'real-world',
            q('Giả sử nhóm muốn biết giống vịt nhỏ con hay lớn con làm gãy ít lúa hơn. So sao cho công bằng?',
              'Suppose a group wants to test whether smaller or larger duck breeds bend fewer rice plants. How compare fairly?'),
            [
              [q('Thả 20 con giống nhỏ vô ruộng lúa già cứng cáp, còn 20 con giống lớn thì thả vô ruộng lúa non mới cấy', 'Put 20 small ducks in sturdy older rice, and put 20 large ducks in newly planted young rice'),
                q('Khác tuổi lúa thì lúa non vốn dễ gãy hơn hẳn; so vậy có biết do giống vịt hay do tuổi lúa không?', 'Different rice ages skew results—young rice bends far more easily regardless of duck size.')],
              [q('Chỉ thả 10 con vịt giống nhỏ vô 4 ô ruộng rồi sau 2 tuần đi đếm số khóm lúa bị gãy', 'Release only 10 small ducks into 4 paddy plots and count bent rice clumps after 2 weeks'),
                q('Không thả thêm 4 ô đối chứng nuôi giống vịt lớn cùng điều kiện thì lấy gì so sánh nhỏ với lớn?', 'Without 4 matching control plots of large ducks, what can you compare the small breed against?')],
              [q('Thả 5 con vịt giống nhỏ vô ô nước sâu và 15 con vịt giống lớn vô ô nước cạn trong 1 ngày', 'Put 5 small ducks in a deep plot and 15 large ducks in a shallow plot for 1 day'),
                q('Khác số con, khác mực nước và chỉ thử 1 ngày thì có so công bằng hai giống vịt được không?', 'Different flock sizes, water depths, and just 1 day cannot fairly compare the two breeds.')],
              [q('8 ô cùng cỡ, tuổi lúa, mực nước; mỗi ô 10 con cùng tuổi (4 ô nhỏ, 4 ô lớn), 2 tuần đếm khóm gãy', '8 equal plots (same rice, water); 10 ducks each (4 small, 4 large), count after 2 weeks'),
                q('Giữ cùng diện tích, tuổi lúa, mực nước và 10 con mỗi ô trên 4 ô mỗi giống rồi đếm sau 2 tuần mới công bằng.', 'Matching plot size, rice age, water depth, and 10 ducks across 4 plots per breed for 2 weeks is fair.'), true]
            ],
            q('Nhóm dùng 8 ô cùng diện tích, cùng tuổi lúa, cùng mực nước, mỗi ô 10 con vịt cùng tuổi (4 ô giống nhỏ, 4 ô giống lớn), sau 2 tuần đếm số khóm gãy.',
              'Use 8 plots matching area, rice age, and water depth with 10 same-age ducks each (4 small-breed, 4 large-breed), counting bent clumps after 2 weeks.'),
            { svg: figA2, alt: q('Hai ô ruộng: ô trái có con vịt vàng nhỏ, ô phải có con vịt vàng lớn bên cạnh khóm lúa xanh cạnh dấu hỏi.', 'Two paddy plots: left holds a small yellow duck, right holds a large yellow duck beside green rice next to a question mark.') }),
          {
            id: 'b8dm-a3', type: 'open', kind: 'explain',
            prompt: q('Trên bờ ruộng có con vịt nằm im, em nhỏ thấy tội tính bồng nó về nuôi. Con nói gì và làm gì?',
              'On the paddy bank a duck lies still; a young sibling feels sorry for it and wants to pick it up to take home. What do you say and do?'),
            figure: { svg: figA3, alt: q('Con vịt vàng nhạt nằm yên trên bờ đất nâu trước khung dấu hỏi trung tính.', 'Pale-yellow duck resting quietly on a brown earth bank beside a neutral question mark.') },
            points: [
              q('Giữ em lại ngay, không cho ai đụng tay hay bồng con vịt đó.', 'Hold them back right away—nobody touches or picks up that duck.'),
              q('Nói vịt nằm im có thể đang bị bệnh và dễ lây bệnh cho người.', 'Explain a still duck may be sick and could spread disease to people.'),
              q('Kêu người lớn tới kiểm tra, rồi rửa tay sạch bằng xà phòng.', 'Call an adult to check on it, then wash hands thoroughly with soap.')
            ],
            model: q('Khoan em ơi, đừng đụng vô hay bồng con vịt đó! Con vịt nằm im vậy có thể đang bị bệnh và có thể lây bệnh sang người đấy. Mình đứng xa ra kêu người lớn tới coi giúp nó, rồi về nhớ rửa tay sạch bằng xà phòng nha.',
              'Wait—do not touch or pick up that duck! A duck lying still like that may be sick and could pass illness to people. Let us step back, call an adult to check it, and wash our hands with soap.'),
            explain: q('Câu trả lời tốt giữ em lại không đụng vô, giải thích vịt bệnh có thể lây bệnh cho người, kêu người lớn tới coi và rửa tay bằng xà phòng.',
              'A strong answer stops the child from touching the duck, explains sick poultry can spread illness to humans, calls an adult, and includes washing hands with soap.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (làm trên bàn, lót khăn, có người lớn ngồi cùng): lấy hai ly trong giống nhau, rót nước bằng nhau; ly 2 khuấy thêm nửa muỗng cà phê đất vườn; đặt tờ giấy có chữ phía sau, nhìn xuyên qua từng ly; ghi chữ còn đọc được không ngay lúc khuấy, sau 5 phút, sau 15 phút; khuấy lại, làm 3 lượt; kẻ bảng; không uống, đổ ra gốc cây rồi rửa tay; viết 2 câu: ly nào cho ánh sáng qua ít hơn, và chân vịt sục bùn thì cỏ con dưới nước gặp chuyện gì.',
          'At-home task (on a towel-lined table with an adult): fill two identical clear cups equally with water; stir half a teaspoon of garden soil into cup 2; place printed text behind each cup and look through; record whether text is readable right after stirring, at 5 min, and at 15 min; stir again for 3 trials; make a table; never drink—pour onto a plant and wash hands; write 2 sentences on which cup blocks more light and what happens to underwater weeds when ducks stir mud.')
      },
      review: {
        cards: [
          { id: 'b8dm-r1', front: q('Vì sao thả vịt vô ruộng lúa đang xanh mà vịt không ăn sạch lá lúa?', 'Why do ducks released in green rice paddies not eat all the rice leaves?'),
            back: q('Lá lúa nhám và cứng vì có nhiều chất giống cát mịn nên vịt chê; nó thích ăn cỏ non mềm, ốc nhỏ và sâu rầy.', 'Rice leaves are rough and tough so ducks skip them, choosing tender weeds, small snails, and insects instead.') },
          { id: 'b8dm-r2', front: q('Ngoài việc ăn cỏ non, vịt còn làm cách nào khiến cỏ con dưới nước khó mọc?', 'Besides eating young weeds, how else do ducks slow underwater weeds from growing?'),
            back: q('Vịt bơi và đạp chân sục bùn làm nước đục, che bớt ánh nắng nên cỏ con dưới nước khó mọc lên.', 'Swimming ducks kick up mud that clouds the water, blocking sunlight so young underwater weeds struggle to grow.') },
          { id: 'b8dm-r3', front: q('Phân vịt rớt xuống ruộng trở thành chất nuôi cây lúa bằng cách nào?', 'How do duck droppings in the paddy become nutrients that rice roots can absorb?'),
            back: q('Vi khuẩn trong bùn (sinh vật phân giải) phân giải phân vịt thành chất khoáng hoà tan để rễ lúa hút lại.', 'Mud bacteria (decomposers) break duck waste into dissolved minerals that rice roots absorb.') },
          { id: 'b8dm-r4', front: q('Trong hệ sinh thái ruộng lúa vịt, lúa, vịt và vi khuẩn giữ vai trò gì?', 'In a duck-rice paddy ecosystem, what roles do rice, ducks, and bacteria play?'),
            back: q('Lúa và cỏ là sinh vật sản xuất, ốc và vịt là sinh vật tiêu thụ, còn vi khuẩn trong bùn là sinh vật phân giải.', 'Rice and weeds are producers, snails and ducks are consumers, and mud bacteria are decomposers.') },
          { id: 'b8dm-r5', front: q('Cần nhớ quy tắc an toàn nào khi gặp vịt bệnh, vịt chết hay sau khi chơi với vịt?', 'What safety rule applies when seeing sick or dead ducks or after handling ducks?'),
            back: q('Không đụng vịt bệnh, vịt chết; báo người lớn. Chơi với vịt xong rửa tay xà phòng. Sau đó sốt, ho: đi khám ngay. Khó thở: gọi 115 hoặc 113.', 'Never touch sick or dead ducks; tell an adult. Wash hands with soap after. Fever or cough: see a doctor. Hard to breathe: call 115 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
