/* Bài học: Con rắn mối: sao sáng nào cũng ra phơi nắng? (Mở rộng KHTN 8 — Sinh học: Môi trường và các nhân tố sinh thái)
 * Nguồn đã đọc (2026-12-31):
 * - Li et al. 2010 — "Thermal preference of Eutropis multifasciata": https://doi.org/10.3724/sp.j.1245.2010.00036 [trích tóm tắt] (rắn mối đã ăn no chọn dải nhiệt 30,2 đến 33,9 °C)
 * - Khảo sát Đài Loan 2019 — phân bố theo độ cao của Eutropis multifasciata: https://pubmed.ncbi.nlm.nih.gov/31128639/ [trích tóm tắt] (không ghi nhận ở vùng núi cao trên 500 m vì mùa đông lạnh)
 * - Nguyen et al. 2015 — chế độ ăn của rắn mối Eutropis multifasciata tại Việt Nam: https://www.tandfonline.com/doi/full/10.1080/00222933.2015.1021876 [trích tóm tắt] (ăn côn trùng, nhện, sâu nhỏ trong vườn)
 * - CDC — "Healthy Pets, Healthy People: Reptiles and Amphibians": https://www.cdc.gov/healthy-pets/about/reptiles-and-amphibians.html [trích] (không bắt, rửa tay bằng xà bông sau khi chạm bò sát)
 * Video tham khảo (kiểm 2027-01-01):
 * - Nguyễn Thanh Dũng Official — Rắn mối ngoài tự nhiên: https://www.youtube.com/watch?v=BxR9TvwyoaE
 * - BBC Earth — Thằn lằn phơi nắng làm ấm thân: https://www.youtube.com/watch?v=QSBCOexk50I
 * Ghi chú: Các khu vườn, lượt gặp và thí nghiệm đặt tên trong trò chơi và câu hỏi đều là tình huống giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-sun-skink/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, oval = D.oval, skink = D.skink, sun = D.sun, brickPile = D.brickPile;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    SUN = '#f59e0b', BRICK = '#fed7aa', BRICK_ST = '#c2410c',
    LEAF = '#86efac', LEAF_ST = '#15803d', SHADE = '#cbd5e1';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|cm|°C|con|câu|lần|giờ|chỗ|sáng|ngày|phút|lượt|chai|viên|miếng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (m|cm|°C|skinks?|cases?|times?|hours?|spots?|mornings?|days?|min|sightings?|bottles?|bricks?|blocks?|trials?)(?![a-z²³])/g, '$1\u00a0$2');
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
    sun(60, 50, 14) +
    go(84, 66, 128, 102, SUN, 3.5) +
    rect(46, 126, 154, 34, BRICK, BRICK_ST, 2, 4) +
    skink(128, 118, 0.92) +
    rect(246, 32, 138, 124, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 106, '?', RED, 40) +
    lab(200, 210, 'sao sáng nào cũng phơi?', 'why bask every morning?', BLUE),
    246
  );

  var figEctotherm = card(
    rect(14, 14, 178, 130, '#eff6ff', BLUE, 2, 10) +
    rect(208, 14, 178, 130, '#fff7ed', AMBER, 2, 10) +
    dot(56, 46, 12, '#cbd5e1', SLATE) +
    rect(42, 102, 122, 24, '#cbd5e1', SLATE, 1.6, 3) +
    skink(104, 96, 0.76) +
    sun(250, 46, 13) +
    rect(236, 102, 122, 24, BRICK, BRICK_ST, 1.6, 3) +
    skink(298, 96, 0.76) +
    lab(103, 172, 'đêm nguội', 'cool night', BLUE) +
    lab(297, 172, 'sáng ấm lên', 'warm morning', AMBER) +
    lab(200, 220, 'thân nhiệt đổi theo ngoài', 'body follows surroundings', INK),
    256
  );

  var figDayCycle = card(
    rect(14, 14, 114, 124, '#fff7ed', AMBER, 1.8, 8) +
    rect(143, 14, 114, 124, '#ecfdf5', GREEN, 1.8, 8) +
    rect(272, 14, 114, 124, '#f1f5f9', SLATE, 1.8, 8) +
    sun(71, 44, 12) + skink(71, 102, 0.62) +
    skink(200, 86, 0.62) + oval(234, 90, 8, 4, GREEN, INK, 1.3) +
    oval(329, 60, 40, 15, LEAF, LEAF_ST, 1.6) + skink(329, 102, 0.58) +
    lab(71, 166, 'sáng', 'morning', AMBER) +
    lab(200, 166, 'săn mồi', 'hunting', GREEN) +
    lab(329, 166, 'trưa râm', 'noon shade', SLATE) +
    lab(200, 218, 'chọn nắng rồi chọn râm', 'sun first, then shade', BLUE),
    252
  );

  var figLizardVsSnake = card(
    rect(14, 14, 178, 124, '#ecfdf5', GREEN, 2, 10) +
    rect(208, 14, 178, 124, '#fef2f2', RED, 2, 10) +
    skink(104, 82, 0.85) +
    path('M232,86 Q264,54 296,86 Q328,118 360,82', '#64748b', 7) +
    dot(358, 80, 2.5, INK) +
    lab(103, 166, '4 chân, có mí', '4 legs, eyelids', GREEN) +
    lab(297, 166, 'không chân', 'no legs', RED) +
    lab(200, 218, 'rắn mối là thằn lằn', 'sun skink is a lizard', INK),
    252
  );

  var figRealNum = card(
    lab(200, 26, 'Hai con số thật', 'Two real numbers', INK) +
    rect(4, 62, 392, 58, '#fff7ed', BRICK_ST, 2, 10) +
    lab(200, 86, 'chọn ấm: 30,2 – 33,9 °C', 'prefers: 30.2 – 33.9 °C', BRICK_ST) +
    rect(4, 132, 392, 58, '#e0f2fe', BLUE, 2, 10) +
    lab(200, 154, 'núi trên 500 m: không gặp', 'above 500 m: none found', BLUE),
    208
  );

  var figSummary = card(
    rect(16, 18, 168, 108, '#fff7ed', LINE, 2, 10) +
    sun(56, 46, 11) + skink(112, 86, 0.72) +
    rect(216, 18, 168, 108, '#f1f5f9', LINE, 2, 10) +
    oval(300, 54, 48, 16, LEAF, LEAF_ST, 1.6) + skink(300, 92, 0.7) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'biến nhiệt', 'ectotherm', AMBER) +
    lab(300, 168, 'phơi sáng ấm', 'basks at dawn', GREEN) +
    lab(100, 228, 'trưa vô râm', 'noon shade', BLUE) +
    lab(300, 228, 'đứng xa nhìn', 'watch afar', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 214, 146, '#f1f5f9', LINE, 2, 10) +
    oval(82, 50, 30, 14, '#94a3b8', SLATE, 1.6) +
    oval(114, 54, 24, 12, '#94a3b8', SLATE, 1.6) +
    path('M74,72 L68,86 M94,72 L88,86 M114,72 L108,86', BLUE, 2.2) +
    brickPile(34, 114) +
    oval(182, 138, 9, 4, GREEN, INK, 1.4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'mưa sáng: sao vẫn nấp?', 'rainy morning: why hide?', BLUE),
    246
  );

  var figC2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(30, 68, 86, 54, '#fed7aa', BRICK_ST, 2, 6) +
    same(73, 103, '32 °C', BRICK_ST, 22) +
    rect(130, 68, 86, 54, '#dbeafe', BLUE, 2, 6) +
    same(173, 103, '22 °C', BLUE, 22) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'thử chọn đá sao cho công?', 'how to test fairly?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    brickPile(34, 110) +
    oval(154, 134, 9, 4, GREEN, INK, 1.4) +
    oval(192, 128, 16, 9, '#94a3b8', INK, 1.5) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'đâu là nhân tố vô sinh?', 'which is abiotic?', INK),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    sun(60, 50, 13) +
    oval(96, 122, 28, 13, LEAF, LEAF_ST, 1.8) +
    skink(172, 122, 0.7) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Lan nói sai chỗ nào?', 'where is Lan wrong?', BLUE),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    rect(28, 30, 56, 126, '#64748b', INK, 2, 4) +
    rect(84, 112, 136, 44, SHADE, SLATE, 1.4, 2) +
    brickPile(106, 114) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'vườn râm cả ngày thì sao?', 'shaded all day: then what?', BLUE),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#fff7ed', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 38, '10 nắng: 42', '10 sun: 42', AMBER) +
    rect(206, 14, 186, 64, '#e0f2fe', BLUE, 2, 10, ' class="p4-tile"') +
    lab(299, 38, '5 mây: 6', '5 cloud: 6', BLUE) +
    rect(8, 88, 186, 64, '#f1f5f9', SLATE, 2, 10, ' class="p4-tile"') +
    lab(101, 112, 'mỗi sáng', 'per morn', SLATE) +
    rect(206, 88, 186, 64, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(299, 112, 'hiệu 2 mức?', 'gap of avgs?', GREEN) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'chênh nhau mấy lượt?', 'how many more seen?', RED),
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
      ['A', '7 giờ', '7 h', '2 chỗ', '2 spots'],
      ['B', '1 giờ', '1 h', '12 chỗ', '12 spots'],
      ['C', '6 giờ', '6 h', '10 chỗ', '10 spots'],
      ['D', '3 giờ', '3 h', '5 chỗ', '5 spots']
    ];
    var s = lab(56, 28, 'Vườn', 'Plot', INK) +
      lab(178, 28, 'Nắng', 'Sun', AMBER) +
      lab(322, 28, 'Chỗ trú', 'Shelters', BLUE) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#cbd5e1', 1.4, 6) +
        same(56, y0 + 37, r[0], INK) +
        lab(178, y0 + 24, r[1], r[2], INK) +
        lab(322, y0 + 24, r[3], r[4], INK);
    });
    return card(s + lab(200, 340, 'vườn nào đạt cả hai mức?', 'which plot meets both?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 20, 104, 146, '#fff7ed', LINE, 2, 10) +
    rect(126, 20, 104, 146, '#e2e8f0', LINE, 2, 10) +
    sun(68, 52, 11) + brickPile(22, 114) +
    rect(134, 30, 88, 20, '#334155', INK, 1.5, 3) + brickPile(132, 114) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'kiểm tra nghi ngờ ra sao?', 'how to test the idea?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 214, 130, '#f8fafc', LINE, 2, 10) +
    sun(123, 46, 12) +
    rect(30, 84, 82, 48, BRICK, BRICK_ST, 2, 4) +
    rect(134, 84, 82, 48, '#fde68a', AMBER, 2, 4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(71, 178, 'gạch', 'brick', BRICK_ST) +
    lab(175, 178, 'gỗ', 'wood', AMBER) +
    lab(200, 224, 'đo bên nào nóng nhanh?', 'which warms up faster?', BLUE),
    260
  );

  var figA3 = card(
    rect(20, 24, 210, 138, '#f8fafc', LINE, 2, 10) +
    sun(62, 54, 12) +
    rect(108, 62, 82, 84, '#ffffff', SLATE, 2, 8) +
    rect(116, 50, 66, 14, '#94a3b8', INK, 1.6, 3) +
    skink(149, 120, 0.62) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 198, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    238
  );

  var altEcto = q('Bên trái là rắn mối ban đêm nguội theo gạch, bên phải sáng có nắng thân ấm lên.',
    'Left: sun skink cool at night on brick; right: warming up in morning sun.');
  var altCycle = q('Ba giai đoạn trong ngày: sáng phơi nắng, trưa gần đó săn mồi, trưa nắng gắt nấp dưới lá râm.',
    'Three daily phases: morning basking, hunting prey, and midday shade under leaves.');
  var altLizard = q('So sánh rắn mối có bốn chân, mí mắt với rắn không chân.',
    'Comparing a four-legged sun skink with eyelids to a legless snake.');
  var altReal = q('Hai khung số thật: rắn mối no chọn 30,2 đến 33,9 °C; núi trên 500 m không ghi nhận.',
    'Two real-number boxes: fed skinks select 30.2 to 33.9 °C; none found above 500 m.');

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
    id: 'b8-sun-skink',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Môi trường và các nhân tố sinh thái: giải thích vì sao rắn mối sáng nào cũng phơi nắng, trưa lại vô râm và phụ thuộc nhiệt độ.',
      'An extension on Environment and ecological factors: why sun skinks bask at dawn, hide in shade at noon, and depend on temperature.'),
    terms: [
      q('môi trường', 'environment'),
      q('nhân tố sinh thái vô sinh', 'abiotic ecological factor'),
      q('nhân tố sinh thái hữu sinh', 'biotic ecological factor'),
      q('giới hạn sinh thái', 'ecological limit'),
      q('quần thể', 'population'),
      q('chuỗi thức ăn', 'food chain')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Nguyễn Thanh Dũng Official', verified: '2027-01-01',
        title: q('Rắn mối ngoài tự nhiên (tiếng Việt)', 'Sun skink in the wild (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=BxR9TvwyoaE' },
      { kind: 'video', lang: 'en', source: 'BBC Earth', verified: '2027-01-01',
        title: q('Thằn lằn phơi nắng làm ấm thân (tiếng Anh)', 'Lizards sunbathing to warm up'),
        url: 'https://www.youtube.com/watch?v=QSBCOexk50I' }
    ],
    steps: {
      hook: {
        scenario: q('Sáng nào nắng vừa chiếu xuống sân sau, con rắn mối cũng bò từ kẽ gạch ra nằm dẹt bất động trên mặt gạch sáng; tới trưa nắng gắt nó lại biến mất dưới tán lá.',
          'Every morning as sunlight hits the backyard, a sun skink crawls from a brick crevice to flatten on a sunny brick; by hot noon it vanishes under the leaves.'),
        prompt: q('Theo con, vì sao sáng nào rắn mối cũng ra phơi nắng rồi trưa lại chui vô râm?',
          'Why do you think the sun skink sunbathes every morning and retreats into shade at noon?'),
        figure: { svg: figHook, alt: q('Rắn mối nằm trên mặt gạch có nắng chiếu buổi sáng, bên phải là khung dấu hỏi.', 'A sun skink lying on a sunny brick in the morning beside a question mark box.') },
        options: [
          { text: q('Vì nó cần phơi nắng cho khô lớp vảy sau đêm có sương ẩm ướt', 'Because it must dry its damp scales after the morning dew outside') },
          { text: q('Vì nó cần nắng làm ấm thân rồi mới chạy nhanh đi săn mồi', 'Because it needs sunlight to warm its body before hunting') },
          { text: q('Vì nó muốn khoe màu vảy óng ánh để xua đuổi các con mèo', 'Because it shows off shiny scales to scare away roaming cats') }
        ],
        answer: 1,
        reveal: q('Rắn mối không tự tạo nhiều nhiệt như chim hay thú. Sau đêm mát, thân nó nguội và chậm nên sáng phải ra gạch đón nắng; trưa nắng gắt nó lại chui vô râm.',
          'Sun skinks cannot generate steady body heat like birds or mammals. After a cool night they are sluggish, so they bask at dawn and retreat to shade at hot noon.')
      },
      explore: {
        intro: q('Khu vườn trung bình 6 con mỗi sáng ở trò 1 là tình huống giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The 6-skink garden in game 1 is a supposed model. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'b8-sun-skink/lab',
        tasks: [
          { id: 'b8rm-t1', auto: true, text: q('Mở Gặp rắn mối nhiều hay ít? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More or fewer sun skinks? Get 4 cases right on the first guess.') },
          { id: 'b8rm-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8rm-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm gặp rắn mối nhiều hơn, ít hơn hay gần như vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes bring more, fewer, or the same number of skinks?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao rắn mối sáng phải phơi nắng rồi trưa lại chui vô râm?', 'Why must sun skinks bask at dawn and hide at noon?'),
            items: [
              { svg: figEctotherm, alt: altEcto,
                text: q('Rắn mối là động vật biến nhiệt nên thân nhiệt đổi theo **môi trường**; sau đêm mát thân nguội và chậm.', 'Sun skinks are ectotherms whose heat tracks the **environment**; after a cool night they move slowly.') },
              { svg: figDayCycle, alt: altCycle,
                text: q('Sáng nó phơi nắng đạt **giới hạn sinh thái** dễ chịu rồi săn mồi; trưa nắng gắt phải vô râm tránh nóng.', 'Morning sun brings them into their safe **ecological limit** to hunt; hot noon drives them into shade.') },
              { svg: figLizardVsSnake, alt: altLizard,
                text: q('Rắn mối là thằn lằn 4 chân có mí mắt, ăn côn trùng trong **chuỗi thức ăn** vườn và không có độc.', 'Sun skinks are harmless 4-legged lizards with eyelids that hunt insects in the garden **food chain**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Rắn mối là rắn độc? Không: dù tên có chữ "rắn", nó là thằn lằn 4 chân có mí mắt chớp được và không có độc.', 'Are sun skinks venomous snakes? No: they are harmless 4-legged lizards with blinking eyelids.') },
          {
            type: 'check',
            question: mc('b8rm-c1', 'explain',
              q('Giả sử một sáng mưa rả rích, trời nhiều mây mát lạnh, dế vẫn bò quanh bụi cỏ nhưng rắn mối cứ nấp trong kẽ gạch. Vì sao?',
                'Suppose on a cool, rainy, overcast morning crickets still crawl in the grass, yet the sun skink stays hidden in a brick crevice. Why?'),
              [
                [q('Vì sáng mưa rắn mối uống no nước rồi nên chưa thấy đói để đi săn', 'Because on rainy mornings it fills up on water and is not hungry yet'),
                  q('Uống nước thì có thay được bữa dế không? Con thử so sáng mưa với sáng nắng còn khác gì nữa.', 'Can water replace a meal of crickets? What else differs between a rainy and a sunny morning?')],
                [q('Vì dế gặp mưa trở nên quá trơn khiến rắn mối không cắn giữ nổi', 'Because wet crickets become too slippery for the skink to bite and hold'),
                  q('Dế ướt có trơn hơn thật, nhưng sao con rắn mối còn chưa chịu bò ra để thử?', 'Wet crickets may be slippery, but why does the skink not even come out to try?')],
                [q('Vì không có nắng làm ấm thân nên nó còn nguội và chậm, khó đuổi kịp mồi', 'Because without sun to warm up, it stays cool and slow to chase prey'),
                  q('Thiếu nắng làm thân nhiệt rắn mối thấp nên di chuyển chậm, khó săn mồi và dễ bị bắt.', 'Without sun, its body stays cool and sluggish, making hunting hard and escape risky.'), true],
                [q('Vì nước mưa rửa trôi hết mùi dế khiến rắn mối không nhận ra bụi cỏ', 'Because rainwater washes away cricket scent so the skink misses the bush'),
                  q('Dế đang bò ngay quanh bụi cỏ; nếu thấy được mồi thì điều gì còn giữ con rắn mối lại?', 'Crickets are moving right there; if it can see them, what still holds the skink back?')]
              ],
              q('Không có nắng, thân nhiệt rắn mối giữ ở mức thấp nên cơ thể chậm chạp. Nó nấp yên trong kẽ gạch để đỡ tốn sức và tránh bị săn.',
                'Without sunlight, the skink stays cool and sluggish. Staying in its crevice saves energy and avoids predators.'),
              { svg: figC1, alt: q('Sáng mưa mây che, dế bò ngoài cỏ còn rắn mối nấp trong đống gạch, bên phải là khung dấu hỏi.', 'Rainy cloudy morning with a cricket outside while the skink hides in bricks, beside a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật về nhiệt độ của rắn mối', 'Two real numbers on sun skink temperature'),
            items: [
              { svg: figRealNum, alt: altReal,
                text: q('Nghiên cứu của Li và cộng sự (2010) ghi nhận rắn mối đã ăn no chọn dải nhiệt 30,2 đến 33,9 °C.', 'Li et al. (2010) found that fed sun skinks select temperatures from 30.2 to 33.9 °C.') },
              { svg: figEctotherm, alt: altEcto,
                text: q('Khảo sát ở Đài Loan (2019) không gặp rắn mối trên độ cao 500 m vì mùa đông trên cao quá lạnh.', 'A 2019 Taiwan survey found no sun skinks above 500 m elevation because winters are too cold.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Rắn mối thích trời càng nóng càng tốt? Không: nắng trưa quá gắt vượt giới hạn chịu đựng làm hại nó nên phải vô râm.', 'Do sun skinks love extreme heat? No: harsh midday heat exceeds their safe limit so they seek shade.') },
          {
            type: 'check',
            question: mc('b8rm-c2', 'real-world',
              q('Giả sử nhà nghiên cứu muốn kiểm tra rắn mối thích phiến đá ấm 32 °C hơn phiến đá mát 22 °C. Cách làm nào công bằng?',
                'Suppose researchers test whether sun skinks prefer a warm 32 °C slab over a cool 22 °C slab. Which design is fair?'),
              [
                [q('Hai phiến giống cỡ và màu, thử 12 con, mỗi con 4 lần và đổi chỗ hai phiến', 'Same-size, same-colour slabs, 12 skinks, 4 trials each, swapping sides'),
                  q('Giữ cố định cỡ và màu, lặp 12 con mỗi con 4 lần và đổi chỗ giúp loại trừ thói quen chọn bên.', 'Matching size and colour, repeating across 12 skinks, and swapping sides rules out side bias.'), true],
                [q('Sơn phiến 32 °C màu đỏ, phiến 22 °C màu xám rồi thả thử đúng 1 con một lần', 'Paint the 32 °C slab red and 22 °C slab grey, then test just 1 skink once'),
                  q('Nếu nó chọn phiến đỏ thì là do màu hay do ấm, và 1 con đã đủ chắc chưa?', 'If it picks the red slab, is that colour or warmth, and is 1 skink enough?')],
                [q('Đặt dế lên phiến 32 °C, để trống phiến 22 °C rồi xem rắn mối bò sang bên nào', 'Put crickets on the 32 °C slab, leave 22 °C empty, and see which side it picks'),
                  q('Nó bò sang phiến có dế là vì ấm hay vì đói?', 'Does it go to the slab with crickets for warmth or for food?')],
                [q('Chiếu đèn sáng vào phiến 22 °C và che tối phiến 32 °C để rắn mối dễ phân biệt', 'Shine a lamp on the 22 °C slab and shade 32 °C so the skink tells them apart'),
                  q('Nếu nó chọn bên tối thì con biết nó chọn theo ánh sáng hay theo nhiệt độ?', 'If it picks the dark side, can you tell whether light or warmth decided?')]
              ],
              q('Thí nghiệm công bằng chỉ đổi đúng nhiệt độ hai phiến đá, giữ nguyên cỡ và màu. Lặp 12 con, mỗi con 4 lần và đổi chỗ hai phiến để tránh lệch bên.',
                'A fair test changes only slab temperature while keeping size and colour identical. Testing 12 skinks over 4 trials each and swapping sides removes side bias.'),
              { svg: figC2, alt: q('Hai phiến đá 32 °C và 22 °C đặt cạnh nhau, bên phải là khung dấu hỏi.', 'Two stone slabs at 32 °C and 22 °C side by side beside a question mark box.') })
          },
          { type: 'callout', kind: 'warning', text: q('Chỉ đứng xa nhìn, không bắt, không thọc tay vô kẽ gạch vì có thể có rắn thật. Lỡ chạm vô rắn mối thì rửa tay bằng xà bông.',
            'Watch from afar; never catch skinks or reach into brick gaps where real snakes may hide. Wash hands with soap if you touch one.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hai khung tóm tắt rắn mối phơi sáng và tránh nắng trưa kèm bốn ý chính.', 'Two summary scenes of morning basking and midday shade with four key points.') },
        keyPoints: [
          { svg: figEctotherm, alt: altEcto, text: q('Rắn mối là thằn lằn biến nhiệt, thân nhiệt theo môi trường.', 'Sun skinks are ectothermic lizards whose heat tracks surroundings.') },
          { svg: figDayCycle, alt: altCycle, text: q('Nắng sáng làm ấm thân để săn mồi; trưa nắng phải vô râm.', 'Morning sun warms them to hunt; hot noon requires cool shade.') },
          { svg: figRealNum, alt: altReal, text: q('Số đo thật: chọn 30,2 – 33,9 °C; núi trên 500 m không gặp.', 'Real data: prefer 30.2 – 33.9 °C; none found above 500 m.') },
          { svg: figLizardVsSnake, alt: altLizard, text: q('Chỉ đứng xa nhìn, không bắt và rửa tay bằng xà bông nếu chạm.', 'Watch from afar, never catch, and wash hands with soap if touched.') }
        ],
        links: [
          { lesson: 'b8-ecological-factors', note: q('Nối với bài Các nhân tố sinh thái: nhiệt độ, ánh sáng là nhân tố vô sinh; dế, mèo là nhân tố hữu sinh.', 'Links to Ecological factors: heat and light are abiotic; crickets and cats are biotic.') },
          { lesson: 'b8-environment', note: q('Nối với bài Môi trường sống: đống gạch nắng và bụi lá râm tạo nên nơi ở phù hợp cho rắn mối.', 'Links to Environment: sunny bricks and shady leaves form the sun skink habitat.') }
        ]
      },
      practice: {
        questions: [
          mc('b8rm-p1', 'connect',
            q('Nối kiến thức nhân tố sinh thái: trong khu vườn có rắn mối, mục nào sau đây là nhân tố sinh thái vô sinh?',
              'Link to ecological factors: in a garden with sun skinks, which item below is an abiotic ecological factor?'),
            [
              [q('Con mèo nhà hàng xóm hay sang sân rình bắt rắn mối', 'The neighbour cat that stalks sun skinks in the yard'),
                q('Con mèo có ăn, có thở, có lớn lên không? Vậy xếp nó vô nhóm nào?', 'Does the cat eat, breathe and grow? Which group does that put it in?')],
              [q('Độ ẩm của lớp đất mát nằm bên dưới đống gạch cũ', 'The moisture of the cool soil beneath the old brick pile'),
                q('Độ ẩm đất là yếu tố không sống của môi trường nên là nhân tố sinh thái vô sinh.', 'Soil moisture is a non-living environmental condition, making it an abiotic factor.'), true],
              [q('Đàn dế và nhện nhỏ sống rải rác trong mấy bụi cỏ vườn', 'The crickets and small spiders living in the garden grass'),
                q('Dế và nhện là vật sống hay vật không sống?', 'Are crickets and spiders living or non-living?')],
              [q('Bác hàng xóm thỉnh thoảng ra sân quét lá khô buổi chiều', 'The neighbour who occasionally sweeps dry leaves in the afternoon'),
                q('Bác hàng xóm tác động tới khu vườn thật, nhưng bác là vật sống hay không sống?', 'The neighbour does affect the garden, but is a person living or non-living?')]
            ],
            q('Nhân tố sinh thái vô sinh là các yếu tố không sống như ánh nắng, nhiệt độ và độ ẩm đất. Mèo, dế, nhện và con người đều là nhân tố hữu sinh.',
              'Abiotic factors are non-living conditions like sunlight, temperature, and soil moisture. Cats, crickets, spiders, and people are biotic factors.'),
            { svg: figP1, alt: q('Khu vườn có đống gạch, dế và mèo, bên phải là khung dấu hỏi.', 'A garden with bricks, a cricket, and a cat beside a question mark box.') }),
          mc('b8rm-p2', 'find-error',
            q('Bạn Lan nói: “Rắn mối ra phơi nắng sáng để tự làm thức ăn giống như lá cây.” Câu này sai ở đâu?',
              'Lan says: “Sun skinks sunbathe in the morning to make their own food just like tree leaves.” Where is this wrong?'),
            [
              [q('Sai vì rắn mối chỉ tự làm được thức ăn khi phơi nắng lúc trưa gắt', 'Wrong because skinks only make their own food when basking at hot noon'),
                q('Nếu nó tự làm được thức ăn thì buổi sáng nó đi săn dế để làm gì?', 'If it could make its own food, why would it hunt crickets each morning?')],
              [q('Sai vì lá cây cũng hút sẵn thức ăn từ đất chứ không tự làm ra được', 'Wrong because leaves also take ready-made food from soil, not make it'),
                q('Con nhớ lại bài quang hợp: lá cây dùng nước, khí CO₂ và gì nữa để làm ra chất hữu cơ?', 'Recall photosynthesis: besides water and CO₂, what do leaves use to make food?')],
              [q('Sai vì rắn mối chỉ hấp thụ ánh nắng ở phần đuôi chứ không qua lưng', 'Wrong because skinks absorb sunlight only through their tail, not back'),
                q('Dù nắng chiếu vô đuôi hay lưng, trong da nó có lục lạp như lá cây không?', 'Whether sun hits tail or back, does its skin have chloroplasts like a leaf?')],
              [q('Sai vì nó không quang hợp; phơi nắng để làm ấm thân, nó vẫn phải săn mồi', 'Wrong: it cannot photosynthesise; basking warms its body and it still must hunt'),
                q('Động vật không tự tạo thức ăn từ nắng; rắn mối cần nắng để ấm thân rồi đi săn dế, nhện.', 'Animals cannot photosynthesise; skinks warm up in the sun and still must hunt insects and spiders.'), true]
            ],
            q('Chỉ thực vật mới quang hợp tạo chất hữu cơ từ ánh sáng. Rắn mối phơi nắng chỉ để nhận nhiệt làm ấm thân và vẫn phải ăn côn trùng, nhện.',
              'Only plants photosynthesise food from light. Sun skinks bask purely to warm their bodies and still must hunt insects and spiders.'),
            { svg: figP2, alt: q('Mặt trời chiếu xuống chiếc lá và con rắn mối, bên phải là khung dấu hỏi.', 'Sunlight shining on a leaf and a sun skink beside a question mark box.') }),
          mc('b8rm-p3', 'what-if',
            q('Giả sử bên cạnh khu vườn xây lên một dãy nhà cao tầng che kín bóng râm cả ngày. Điều gì dễ xảy ra với quần thể rắn mối?',
              'Suppose a tall building goes up next door and shades the entire garden all day. What will likely happen to the sun skink population?'),
            [
              [q('Số rắn mối giảm dần vì mất chỗ có nắng để làm ấm thân mỗi sáng', 'Skink numbers drop as no sunny spots remain to warm their bodies at dawn'),
                q('Thiếu điểm đón nắng làm rắn mối khó đạt nhiệt độ hoạt động nên chúng giảm dần hoặc bỏ đi.', 'Without sunny spots to reach active temperature, skinks decline or move away.'), true],
              [q('Số rắn mối tăng lên vì râm mát cả ngày thì khỏi sợ nắng trưa gắt', 'Skink numbers rise since all-day shade means no harsh noon sun to fear'),
                q('Khỏi lo nắng trưa thật, nhưng buổi sáng nó ra chỗ nào để bắt đầu một ngày?', 'No noon heat to fear, true, but where would it go to start its morning?')],
              [q('Số rắn mối giữ nguyên vì chúng sẽ tự phát nhiệt như loài chim', 'Skink numbers stay unchanged because they start making heat like birds'),
                q('Trong bài, thân nhiệt rắn mối đi theo môi trường; có nhà cao tầng rồi thì điều đó có đổi không?', 'Its body heat follows its surroundings; would a new building change that?')],
              [q('Rắn mối vẫn đông như trước vì dế còn đó, có mồi là đủ sống', 'Skinks stay just as numerous since crickets remain and food is all they need'),
                q('Mồi còn đó, nhưng rắn mối cần thêm gì thì mới đuổi kịp mồi?', 'The prey is still there, but what else does a skink need to catch it?')]
            ],
            q('Rắn mối cần điểm có nắng để làm ấm thân trước khi săn mồi. Khi vườn bị che kín bóng râm cả ngày, quần thể rắn mối sẽ giảm hoặc di chuyển đi nơi khác.',
              'Sun skinks need sunny patches to warm up before hunting. If tall buildings shade the garden all day, the population declines or moves away.'),
            { svg: figP3, alt: q('Toà nhà cao che bóng râm phủ kín khu vườn có đống gạch, bên phải là khung dấu hỏi.', 'A tall building casting shade across the whole garden and brick pile beside a question mark box.') }),
          {
            id: 'b8rm-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử bạn An ghi: 10 sáng nắng gặp tổng 42 lượt rắn mối, 5 sáng mây gặp 6 lượt. Trung bình mỗi sáng nắng nhiều hơn mỗi sáng mây mấy lượt?',
              'Suppose An logs 42 sun skink sightings over 10 sunny mornings, and 6 sightings over 5 cloudy mornings. How many more sightings per morning occur on sunny mornings?'),
            figure: { svg: figP4, alt: q('Bốn ô ghi 10 sáng nắng 42 lượt, 5 sáng mây 6 lượt và ô hỏi hiệu trung bình.', 'Four tiles showing 10 sunny mornings 42 sightings, 5 cloudy mornings 6 sightings, and the unknown difference.') },
            answer: 3, tolerance: 0, unit: q('lượt', 'sightings'),
            commonErrors: [
              { value: 36, feedback: q('Con đang so hai tổng. Số sáng quan sát ở hai bên có bằng nhau không?', 'You compared two totals. Were the numbers of mornings the same?') },
              { value: 4.2, feedback: q('Đó là số lượt của mỗi sáng nắng; đề còn hỏi so với sáng nào nữa?', 'That is the count per sunny morning; what does the question compare it with?') },
              { value: 5.4, feedback: q('Con đã cộng hai mức; đề hỏi nhiều hơn bao nhiêu thì phép cộng có trả lời được không?', 'You added the two levels; does adding answer how many more?') }
            ],
            wrongFeedback: q('Hai nhóm có số sáng khác nhau; con làm sao để so một sáng với một sáng?', 'The groups have different numbers of mornings; how can you compare one morning with one morning?'),
            hint: q('Con thử hỏi riêng từng nhóm: nếu chia đều thì mỗi sáng gặp mấy lượt?', 'Ask each group separately: shared out evenly, how many sightings per morning?'),
            explain: q('Trung bình sáng nắng: 42 ÷ 10 = 4,2 lượt. Trung bình sáng mây: 6 ÷ 5 = 1,2 lượt. Hiệu: 4,2 − 1,2 = 3 lượt.',
              'Sunny average: 42 ÷ 10 = 4.2 sightings. Cloudy average: 6 ÷ 5 = 1.2 sightings. Difference: 4.2 − 1.2 = 3 sightings.')
          },
          {
            id: 'b8rm-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 giai đoạn trong một ngày nắng của rắn mối theo đúng thứ tự xảy ra từ đêm tới trưa.',
              'Put these 5 stages of a sun skink sunny day in order from night to midday.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Đêm tối, rắn mối nằm yên trong kẽ gạch mát với thân thể nguội theo đất đá', 'At night, the skink rests in a cool brick crevice with a cool body') },
              { text: q('Mặt trời lên, rắn mối bò ra nằm dẹt trên mặt gạch có nắng chiếu', 'When the sun rises, the skink crawls out to flatten on sunny brick') },
              { text: q('Hấp thụ nhiệt từ nắng và gạch ấm làm thân thể nó nóng dần lên', 'Absorbing heat from sunlight and warm brick raises its body temperature') },
              { text: q('Khi thân đủ ấm, nó chạy nhanh vô bụi cỏ săn dế và nhện', 'Once warm enough, it sprints into the grass to hunt crickets and spiders') },
              { text: q('Trưa nắng gắt, nó chui ngược vô bóng râm dưới lá để tránh quá nóng', 'At hot midday, it retreats into leafy shade to avoid overheating') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Nhịp ngày của rắn mối đi theo nhiệt độ môi trường: nguội ban đêm → phơi sáng → thân ấm lên → săn mồi → tránh nắng trưa.',
              'A sun skink day tracks temperature: cool night → morning bask → warms up → hunts prey → retreats to noon shade.')
          },
          mc('b8rm-p6', 'real-world',
            q('Giả sử khảo sát 4 khu vườn (bảng dưới). Cần ít nhất 5 giờ nắng mỗi ngày và ít nhất 8 chỗ trú. Khu vườn nào đạt cả hai?',
              'Suppose 4 gardens are surveyed below. Sun skinks need at least 5 hours of sun a day and at least 8 shelters. Which garden meets both?'),
            [
              [q('Vườn A, vì có tới 7 giờ nắng nên 2 chỗ trú vẫn đủ dùng', 'Garden A, because 7 sun hours make 2 shelters plenty'),
                q('Vườn A dư nắng, nhưng con so 2 chỗ trú với mức cần chưa?', 'Garden A has plenty of sun, but did you check its 2 shelters against the need?')],
              [q('Vườn B, vì có tới 12 chỗ trú dù chỉ nhận 1 giờ nắng', 'Garden B, because 12 shelters work with 1 sun hour'),
                q('Vườn B dư chỗ trú, nhưng 1 giờ nắng có tới mức cần không?', 'Garden B has plenty of shelters, but does 1 sun hour reach the need?')],
              [q('Vườn C, vì có 6 giờ nắng và 10 chỗ trú đều đạt ngưỡng', 'Garden C, with 6 sun hours and 10 shelters meeting both'),
                q('Vườn C là khu vườn duy nhất đạt đủ cả hai điều kiện về nắng và chỗ trú.', 'Garden C is the only plot satisfying both sunlight and shelter thresholds.'), true],
              [q('Vườn D, vì 3 giờ nắng và 5 chỗ trú đều ở mức vừa phải', 'Garden D, because 3 sun hours and 5 shelters are mid-range'),
                q('Con so từng số của vườn D với mức cần: có số nào đạt không?', 'Check each Garden D number against the need: does either one reach it?')]
            ],
            q('So từng hàng với mức ít nhất 5 giờ nắng và ít nhất 8 chỗ trú: A thiếu chỗ trú, B thiếu nắng, D thiếu cả hai; chỉ vườn C (6 giờ, 10 chỗ) đạt đủ.',
              'Check each row against at least 5 sun hours and at least 8 shelters: A lacks shelters, B lacks sun, D lacks both; only Garden C (6 h, 10) meets both.'),
            { svg: figP6, alt: q('Bảng bốn khu vườn A, B, C, D với số giờ nắng và số chỗ trú.', 'Table of four gardens A, B, C, D showing sun hours and shelter counts.') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử về thiết kế kiểm chứng ngoài vườn và một tình huống an toàn thực tế.',
          'Two supposed field-test design cases and one real-life safety scenario.'),
        questions: [
          mc('b8rm-a1', 'real-world',
            q('Giả sử vườn phải vừa căng lưới đen che kín thì rắn mối biến mất. Nghi do thiếu nắng, cách kiểm chứng nào rõ ràng nhất?',
              'Suppose the right garden is covered with black shade net and sun skinks vanish. Suspecting lack of sun, which test is clearest?'),
            [
              [q('Dọn sạch hết đống gạch ở vườn phải rồi thả thêm nhiều dế để xem rắn mối quay lại không', 'Clear all bricks from the right garden and add crickets to see if skinks return'),
                q('Cách này đổi mấy thứ cùng lúc, và tấm lưới bị nghi có được đụng tới không?', 'How many things change at once here, and is the suspected net ever tested?')],
              [q('Bắt nhiều rắn mối từ vườn trái thả sang vườn phải rồi đóng kín cửa vườn suốt cả tuần', 'Catch skinks from the left garden, release them in the right, and shut the gate'),
                q('Ép rắn mối ở lại thì có biết được vì sao lúc đầu nó bỏ đi không?', 'Does forcing skinks to stay tell you why they left in the first place?')],
              [q('Đổi màu lưới từ đen sang xanh đậm trong 1 ngày rồi đếm rắn mối vào lúc buổi tối', 'Swap the black net for dark green for 1 day and count skinks at night instead'),
                q('Lưới đổi màu rồi thì nắng có lọt xuống không, và buổi tối rắn mối có ra phơi không?', 'With a new colour, does sun get through, and do skinks bask in the evening?')],
              [q('Nhờ người lớn cuốn lưới lên 10 ngày rồi căng 10 ngày, giữ gạch và đếm cùng giờ sáng', 'Have an adult roll net up 10 days, cover 10 days, same bricks and morning count'),
                q('Chỉ đổi đúng tấm lưới che nắng trong hai đợt 10 ngày và giữ nguyên đống gạch, giờ đếm giúp kiểm chứng trực tiếp.', 'Changing only the shade net across two 10-day periods with fixed bricks and count time tests sunlight directly.'), true]
            ],
            q('Giữ nguyên đống gạch và giờ đếm buổi sáng, chỉ nhờ người lớn cuốn lưới 10 ngày rồi căng lại 10 ngày sẽ cho thấy rõ vai trò của ánh nắng.',
              'Keeping bricks and morning count time constant while rolling the net up for 10 days and back for 10 days directly tests sunlight.'),
            { svg: figA1, alt: q('Vườn trái có nắng và vườn phải căng lưới đen che phía trên, bên phải là khung dấu hỏi.', 'Left garden in sun and right garden covered with a black shade net beside a question mark box.') }),
          mc('b8rm-a2', 'real-world',
            q('Giả sử con muốn kiểm tra mặt gạch hay miếng gỗ nóng nhanh hơn dưới nắng sáng. Cách đo nào đáng tin?',
              'Suppose you want to test whether brick or wood warms faster in morning sun. Which setup is reliable?'),
            [
              [q('Đặt 1 viên gạch to ngoài nắng và 1 miếng gỗ nhỏ trong râm rồi sờ tay sau 5 phút', 'Put 1 large brick in the sun and 1 small wood block in shade, then feel after 5 min'),
                q('Con đếm thử hai bên khác nhau mấy điều, và bàn tay có đo được chính xác không?', 'Count how many things differ between the two; can a hand measure precisely?')],
              [q('5 viên gạch và 5 miếng gỗ cùng cỡ từ râm, đặt cùng nắng, đo nhiệt kế mỗi 10 phút', '5 bricks and 5 same-size wood blocks from shade, same sun, thermometer every 10 min'),
                q('Cùng kích thước, cùng nhiệt độ đầu, cùng nắng và đo bằng nhiệt kế trên 5 mẫu mỗi loại cho kết quả tin cậy.', 'Equal size, same starting shade, same sun, and thermometer readings across 5 samples each yield reliable data.'), true],
              [q('Nhúng viên gạch vô nước lạnh còn giữ miếng gỗ thật khô rồi mang cả hai ra phơi nắng', 'Dip the brick in cold water while keeping the wood dry, then set both in morning sun'),
                q('Chỉ một bên bị ướt thì so gạch với gỗ hay so ướt với khô?', 'With only one side wet, are you comparing brick with wood or wet with dry?')],
              [q('Phơi gạch vào lúc 7 giờ sáng còn phơi gỗ vào lúc 11 giờ trưa rồi so nhiệt độ hai bên', 'Put brick in sun at 7 am and wood in sun at 11 am, then compare their temperatures'),
                q('Nắng 7 giờ với nắng 11 giờ có mạnh như nhau không?', 'Is the sun equally strong at 7 and at 11?')]
            ],
            q('Dùng 5 viên gạch và 5 miếng gỗ cùng cỡ lấy từ chung chỗ râm, đặt ra nắng cùng lúc và đo bằng nhiệt kế mỗi 10 phút giúp so sánh chính xác.',
              'Using 5 bricks and 5 same-size wood blocks from the same shade, placing them in the sun together, and logging thermometer readings every 10 min ensures a fair test.'),
            { svg: figA2, alt: q('Viên gạch và miếng gỗ đặt dưới nắng, bên phải là khung dấu hỏi.', 'A brick and a wood block placed under the sun beside a question mark box.') }),
          {
            id: 'b8rm-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ định bắt một con rắn mối nhốt vô hũ nhựa đóng kín rồi đem đặt ngoài nắng để xem cho gần. Con nói gì và làm gì?',
              'A younger sibling wants to catch a sun skink in a closed plastic jar and put it in the sun to look closely. What do you say and do?'),
            figure: { svg: figA3, alt: q('Con rắn mối trong hũ nhựa đóng kín đặt dưới nắng, bên phải là khung dấu hỏi.', 'A sun skink inside a closed plastic jar in the sun beside a question mark box.') },
            points: [
              q('Ngăn em bắt rắn mối và không thọc tay vô kẽ gạch.', 'Stop them from catching the skink or reaching into brick crevices.'),
              q('Giải thích hũ nhựa kín ngoài nắng nóng nhanh, không có râm làm hại nó.', 'Explain a closed jar in sun overheats fast with no shade and harms it.'),
              q('Rủ em đứng xa nhìn; lỡ chạm vô thì rửa tay bằng xà bông.', 'Watch from afar instead; if touched, wash hands with soap.')
            ],
            model: q('Mình cản em lại và giải thích: hũ nhựa đóng kín đặt ngoài nắng sẽ nóng rất nhanh, rắn mối không có bóng râm để tránh nên dễ chết. Tụi mình chỉ đứng xa quan sát, không bắt và không thọc tay vô kẽ gạch; nếu lỡ chạm vô thì rửa tay bằng xà bông ngay.',
              'I stop my sibling and explain that a closed plastic jar in the sun overheats fast with no shade, which harms the skink. We watch from afar without catching it or reaching into brick gaps, and wash hands with soap if touched.'),
            explain: q('Câu trả lời tốt ngăn em bắt rắn mối, giải thích hũ kín ngoài nắng quá nóng không có râm, và nhắc đứng xa nhìn, rửa tay bằng xà bông nếu lỡ chạm.',
              'A strong answer stops catching the skink, explains overheating in a closed sunny jar with no shade, and reminds to watch from afar and wash hands with soap if touched.')
          }
        ],
        mission: q('Nhiệm vụ tại nhà: lấy 2 chai nhựa trong giống nhau đổ lượng nước máy bằng nhau, đặt 1 chai ngoài nắng và 1 chai trong râm. Sau 30 phút kiểm tra độ ấm bằng tay hoặc nhiệt kế, lặp 3 lần và ghi bảng. Viết 2 câu: chai giống rắn mối ở điểm nào, và rắn mối làm được điều gì mà chai không làm được. Nhớ đội nón khi ra nắng.',
          'At-home mission: fill 2 identical clear plastic bottles with equal tap water; put 1 in sun and 1 in shade. After 30 min check warmth by hand or thermometer, repeat 3 times, and record a table. Write 2 sentences: how the bottle is like a sun skink, and what a skink can do that a bottle cannot. Wear a hat in the sun.')
      },
      review: {
        cards: [
          { id: 'b8rm-r1', front: q('Vì sao rắn mối sáng nào cũng phơi nắng?', 'Why do sun skinks bask every morning?'),
            back: q('Là động vật biến nhiệt nên sau đêm mát thân nó nguội và chậm; phơi nắng giúp làm ấm thân trước khi săn mồi.', 'As ectotherms they cool down overnight; morning basking warms their bodies before hunting.') },
          { id: 'b8rm-r2', front: q('Vì sao trưa nắng gắt rắn mối lại chui vô râm?', 'Why do sun skinks hide in shade at hot noon?'),
            back: q('Nhiệt độ quá cao vượt giới hạn sinh thái gây hại nên nó phải vào bóng râm dưới lá để hạ nhiệt.', 'Excessive midday heat exceeds their thermal limit, so they retreat under cool leaves.') },
          { id: 'b8rm-r3', front: q('Hai con số thật về nhiệt độ của rắn mối là gì?', 'What are two real temperature facts about sun skinks?'),
            back: q('Rắn mối no chọn dải 30,2 – 33,9 °C; khảo sát ở Đài Loan không gặp chúng ở núi cao trên 500 m.', 'Fed skinks prefer 30.2 – 33.9 °C; a Taiwan survey found none above 500 m elevation.') },
          { id: 'b8rm-r4', front: q('Rắn mối thuộc nhóm nào và ăn gì trong vườn?', 'What group is the sun skink in and what does it eat?'),
            back: q('Nó là thằn lằn 4 chân, có mí mắt, không độc; săn dế, nhện và sâu nhỏ trong chuỗi thức ăn vườn.', 'It is a harmless 4-legged lizard with eyelids that hunts crickets, spiders, and larvae.') },
          { id: 'b8rm-r5', front: q('Cần nhớ nguyên tắc an toàn nào khi gặp rắn mối?', 'What safety rule applies when seeing a sun skink?'),
            back: q('Đứng xa nhìn, không bắt, không thọc tay vô kẽ gạch; lỡ chạm vô thì rửa tay bằng xà bông.', 'Watch from afar, never catch it or reach into brick gaps, and wash hands with soap if touched.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
