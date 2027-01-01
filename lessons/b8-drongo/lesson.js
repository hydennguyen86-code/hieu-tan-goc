/* Lesson: b8-drongo — Chèo bẻo nhỏ xíu: sao dám rượt cả diều hâu? /
 * The little drongo: how does it dare chase a kite?
 * Mở rộng KHTN 8 — Sinh học: Sinh vật và môi trường (Quần thể, quần xã, lưới thức ăn).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng;
 * các liên kết ngoài không thuộc YouTube bị bộ lọc URL chặn nên chỉ ghi tên/miền tài liệu):
 * - Irshad và Mirza 2011 (zsp.com.pk/113-122%20(18)%20PJZ-218-09.pdf) [trích]:
 *   11 con chèo bẻo nặng 46 tới 57,5 g; ăn cào cào, dế, dế trũi; mỗi ngày ăn ít nhất khoảng 1/6 cân nặng.
 * - Husain và Dubey 2025 (doi.org/10.26540/ijgsr.v12.i2.2025.326) [trích]:
 *   chèo bẻo bạo dạn, đuổi chim lớn hơn như quạ vô chỗ nó ở, nhưng để yên cho chim nhỏ như cu, vàng anh, chào mào làm tổ gần.
 * - India Biodiversity Portal (indiabiodiversity.org/species/show/239896) [trích]:
 *   thách cả chim săn mồi; cả trống và mái cùng giữ tổ; ăn nhiều côn trùng hại cây.
 * - Ali và cộng sự 2017 (frontiersin.org/journals/environmental-science/articles/10.3389/fenvs.2017.00016/full) [trích]:
 *   nông dân Bangladesh cắm cọc tre trong ruộng lúa cho chèo bẻo đậu, bớt phải phun thuốc.
 * - AN TOÀN: Chính quyền bang Victoria, Úc (wildlife.vic.gov.au/managing-wildlife/swooping-birds) [trích]:
 *   tránh chỗ có tổ; che đầu; đi bình tĩnh ra xa, đừng chạy; đừng chọc hay ném chim.
 * - Video tham khảo (kiểm 2027-01-01):
 *   + Sắc màu, https://www.youtube.com/watch?v=8GbLoHIZEjA [đọc lời thoại phần chèo bẻo, tiếng Việt]
 *   + Amazing Planet!, https://www.youtube.com/watch?v=rxphtQjDF14 [đọc trọn lời thoại, tiếng Anh]
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu trong câu hỏi (c1, c2, p1, p3, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-drongo/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot;
  var drongo = D.drongo, kite = D.kite, nestCup = D.nestCup, perchPost = D.perchPost, wire = D.wire, hopper = D.hopper, riceStrip = D.riceStrip;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', BROWN = '#92400e',
    RED = '#dc2626', AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|m|lần|ngày|tuần|tháng|phút|lượt|con|ô|cọc|câu|chai|cuốn|ruộng|tổ)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (g|m|times?|days?|weeks?|months?|min|minutes?|rounds?|birds?|plots?|posts?|cases?|bottles?|notebooks?|fields?|nests?)(?![a-z²³])/g, '$1\u00a0$2');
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
    rect(14, 14, 218, 160, '#eff6ff', BLUE, 2, 10) +
    wire(22, 224, 142) +
    kite(166, 86) +
    drongo(84, 58, 1) +
    go(104, 64, 134, 76, RED, 3) +
    rect(246, 32, 138, 124, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 106, '?', RED, 40) +
    lab(200, 210, 'nhỏ xíu sao rượt diều hâu?', 'so tiny—chase a kite?', BLUE),
    246
  );

  var figChase = card(
    rect(14, 14, 372, 142, '#eff6ff', BLUE, 2, 10) +
    kite(248, 92) +
    drongo(142, 54, 1) +
    path('M74,110 Q96,42 142,54', RED, 2.8) +
    nestCup(74, 128, true) +
    lab(200, 192, 'nhẹ, đuôi chẻ, bẻ lái gấp', 'light, forked tail, turns fast', BLUE),
    226
  );

  var figFood = card(
    rect(14, 14, 372, 142, '#f0fdf4', GREEN, 2, 10) +
    riceStrip(24, 114, 352, 34) +
    wire(24, 376, 50) +
    drongo(92, 40, 1) +
    go(118, 48, 214, 88, GREEN, 3) +
    hopper(244, 96) + hopper(312, 104) +
    lab(200, 192, 'đậu cao bắt sâu hại lúa', 'perches high to eat pests', GREEN),
    226
  );

  var figRealNum = card(
    lab(200, 26, 'Hai số thật (Irshad & Mirza)', 'Two real numbers (Irshad & Mirza)', INK) +
    rect(4, 62, 392, 58, '#f0fdf4', GREEN, 2, 10) +
    lab(200, 86, 'Nặng khoảng 46 tới 58 g', 'Weighs about 46 to 58 g', GREEN) +
    rect(4, 132, 392, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 154, 'Ăn khoảng 1/6 cân nặng/ngày', 'Eats about 1/6 its weight/day', BLUE),
    208
  );

  var figSummary = card(
    rect(16, 18, 168, 108, '#eff6ff', BLUE, 2, 10) +
    drongo(64, 54, 1) + kite(134, 82) +
    rect(216, 18, 168, 108, '#f0fdf4', GREEN, 2, 10) +
    riceStrip(224, 90, 152, 28) + drongo(266, 54, 1) + hopper(332, 74) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(102, 168, 'bẻ lái gấp', 'sharp turns', BLUE) +
    lab(298, 168, 'ăn côn trùng', 'eats insects', GREEN) +
    lab(102, 228, 'nặng 46–58 g', '46–58 g weight', BROWN) +
    lab(298, 228, 'che đầu', 'shield head', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 102, 146, '#f8fafc', LINE, 2, 10) +
    nestCup(54, 126, true) + drongo(86, 86, -1) + same(67, 44, '8 m', BLUE, 22) +
    rect(128, 20, 102, 146, '#f8fafc', LINE, 2, 10) +
    nestCup(179, 118, false) + same(179, 46, '200 m', SLATE, 22) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'sao tổ gần chèo bẻo an toàn?', 'why is the near nest safe?', BLUE),
    246
  );

  var figC2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    riceStrip(26, 98, 92, 54) + perchPost(56, 118, 44) + perchPost(92, 118, 44) + drongo(56, 66, 1) +
    riceStrip(128, 98, 92, 54) + hopper(154, 118) + hopper(188, 126) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'thử cắm cọc cách nào chắc?', 'which perch trial is clearest?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    nestCup(82, 112, true) + drongo(156, 66, -1) +
    path('M112,110 H154', SLATE, 2.2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'cặp nào cùng quan hệ?', 'which pair matches?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    nestCup(64, 126, true) + drongo(98, 86, 1) + kite(176, 62) +
    path('M118,82 H144', SLATE, 2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Khoa nhầm ở đâu?', 'where is Khoa wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    riceStrip(24, 102, 198, 52) +
    hopper(68, 92) + hopper(122, 86) + hopper(176, 94) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'dẹp hết chỗ đậu thì sao?', 'no perches left—what next?', RED),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#eff6ff', BLUE, 2, 10, ' class="p4-tile"') +
    lab(101, 38, '1 con: 48 g', '1 bird: 48 g', BLUE) +
    rect(206, 14, 186, 64, '#fff7ed', AMBER, 2, 10, ' class="p4-tile"') +
    lab(299, 38, 'ăn 1/6/ngày', 'eats 1/6/day', AMBER) +
    rect(8, 88, 186, 64, '#fef2f2', RED, 2, 10, ' class="p4-tile"') +
    lab(101, 112, 'đôi, 30 ngày', 'pair, 30 days', RED) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 130, '?', RED, 30) +
    lab(200, 198, 'ăn hết bao nhiêu gam?', 'how many grams eaten?', RED),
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
      ['A', '30', '5'],
      ['B', '4', '0'],
      ['C', '25', '1'],
      ['D', '12', '3']
    ];
    var s = lab(54, 28, 'Ruộng', 'Field', INK) +
      lab(170, 28, 'Cọc/ha', 'Perch/ha', GREEN) +
      lab(314, 28, 'Phun/tháng', 'Spray/mo', RED) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-field="' + r[0] + '" data-perch="' + r[1] + '" data-spray="' + r[2] + '"') +
        same(54, y0 + 37, r[0], INK) +
        same(170, y0 + 37, r[1], INK) +
        same(314, y0 + 37, r[2], INK);
    });
    return card(s + lab(200, 340, 'chọn ruộng nào cho chim?', 'which field fits drongos?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 20, 102, 146, '#f8fafc', LINE, 2, 10) +
    riceStrip(22, 114, 90, 44) + perchPost(67, 130, 46) + drongo(67, 76, 1) +
    rect(128, 20, 102, 146, '#f8fafc', LINE, 2, 10) +
    riceStrip(134, 114, 90, 44) + perchPost(158, 130, 46) +
    path('M186,74 L208,62 V94 L186,82 Z', LINE, 1.8, '#cbd5e1') +
    path('M214,68 Q220,78 214,88', RED, 2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    riceStrip(24, 126, 198, 30) +
    perchPost(76, 136, 84) + drongo(76, 44, 1) +
    perchPost(168, 136, 30) + drongo(168, 98, -1) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so 7 m và 1,5 m sao đều?', 'compare 7 m vs 1.5 m fairly?', BLUE),
    246
  );

  var figA3 = card(
    rect(20, 24, 210, 138, '#f8fafc', LINE, 2, 10) +
    /* Chạc cây có tổ chim và chim mẹ bay trên cao, không vẽ người trèo cây */
    path('M76,154 V92 L124,62 M76,104 L46,74', LINE, 4) +
    nestCup(118, 66, true) +
    drongo(172, 54, -1) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 198, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    238
  );

  var altChase = q('Chèo bẻo nhỏ màu đen đuôi chẻ đôi vòng ra phía sau và trên lưng diều hâu nâu lớn gần tổ chim.',
    'Small black forked-tail drongo looping behind and above a large brown kite near a nest.');
  var altFood = q('Chèo bẻo đậu trên dây điện cao nhìn xuống ruộng lúa xanh lá nơi có cào cào đang bay lên.',
    'Drongo perched on a high grey wire looking down at a green rice field with grasshoppers.');
  var altReal = q('Hai khung số thật từ Irshad và Mirza: nặng 46 tới 58 g; mỗi ngày ăn khoảng 1/6 cân nặng.',
    'Two real boxes from Irshad and Mirza: weighs 46 to 58 g; eats about 1/6 its body weight daily.');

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
    id: 'b8-drongo',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Sinh vật và môi trường: chèo bẻo nhỏ xíu mà sao dám rượt cả diều hâu?',
      'An Organisms and environment extension: how does a tiny drongo dare chase a much larger kite?'),
    terms: [
      q('quần thể', 'population'),
      q('quần xã', 'community'),
      q('lưới thức ăn', 'food web'),
      q('thích nghi', 'adaptation'),
      q('quan hệ giữa các loài', 'interspecific relationship'),
      q('hệ sinh thái', 'ecosystem')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Sắc màu', verified: '2027-01-01',
        title: q('Chim chèo bẻo gan dạ trên đồng ruộng', 'The bold black drongo of the rice fields (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=8GbLoHIZEjA' },
      { kind: 'video', lang: 'en', source: 'Amazing Planet!', verified: '2027-01-01',
        title: q('Chuyện về chim chèo bẻo (tiếng Anh)', 'Black drongo facts'),
        url: 'https://www.youtube.com/watch?v=rxphtQjDF14' }
    ],
    steps: {
      hook: {
        scenario: q('Trưa nắng về quê, con nghe tiếng chét chét trên dây điện. Một con chim đen bóng, đuôi chẻ đôi như cái kéo, lao vút lên trời đuổi sau lưng con diều hâu lớn hơn nó nhiều. Diều hâu lượn qua lại rồi bay đi luôn, chim nhỏ quay về chỗ đậu cũ.',
          'At sunny noon in the countryside, you hear sharp calls from a wire. A glossy black bird with a scissor-forked tail shoots up behind a much bigger kite. The kite circles and flies away, and the little bird returns to its perch.'),
        prompt: q('Chèo bẻo nhỏ xíu so với diều hâu, vì sao nó dám lao lên rượt và đuổi được cả diều hâu?',
          'The drongo is tiny beside a kite, so how can it chase and drive a kite away?'),
        figure: { svg: figHook, alt: q('Chèo bẻo đen nhỏ đuôi chẻ đôi lao theo sau lưng diều hâu nâu cánh rộng cạnh khung dấu hỏi.', 'Small black forked-tail drongo chasing behind a broad-winged brown kite beside a question mark.') },
        options: [
          { text: q('Vì mỏ và vuốt của chèo bẻo sắc bén, khoẻ hơn hẳn mỏ và vuốt của diều hâu săn mồi', 'Because the drongo has a stronger, sharper beak and talons than a predatory kite') },
          { text: q('Nó nhẹ, bẻ lái gấp ra phía sau diều hâu để giữ tổ làm diều hâu tốn sức bỏ đi', 'Light and nimble, it turns tightly behind the kite to guard its nest') },
          { text: q('Vì diều hâu vốn sợ màu lông đen nên hễ thấy chim màu đen là phải bay trốn ngay', 'Because kites are afraid of black feathers and immediately flee any black bird') }
        ],
        answer: 1,
        reveal: q('Chèo bẻo nhẹ và có đuôi dài chẻ đôi nên bẻ lái rất gấp, vòng ra sau lưng nơi mỏ và vuốt chim lớn khó với tới. Diều hâu xoay trở chậm, bị quấy hoài tốn sức nên bay đi.',
          'Light and nimble with a long forked tail, the drongo turns tightly behind a kite where beak and talons cannot reach. Slow to turn, the kite wastes energy and flies off.')
      },
      explore: {
        intro: q('Đôi chèo bẻo mẫu đang ấp trứng, đuổi chim lớn 6 lần mỗi ngày ở trò 1 là giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The model nesting pair chasing large birds 6 times a day in game 1 is supposed. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'b8-drongo/lab',
        tasks: [
          { id: 'b8vt-t1', auto: true, text: q('Mở Hôm nay phải đuổi mấy lần? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How many chases today? Get 4 cases right on the first guess.') },
          { id: 'b8vt-t2', auto: true, text: q('Mở Phần nào đang làm việc? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which body part is at work? Get 4 cases right on the first guess.') },
          { id: 'b8vt-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm số lần đuổi ít đi, nhiều lên hay vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes lead to fewer, more, or the same chases?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Chim nhỏ xoay trở nhanh để giữ tổ', 'Small and nimble to guard the nest'),
            items: [
              { svg: figChase, alt: altChase,
                text: q('Chèo bẻo nhẹ, đuôi chẻ đôi nên bẻ lái rất gấp, vòng ra sau lưng chim lớn.', 'Light with a forked tail, the drongo turns tightly behind a larger bird.') },
              { svg: figChase, alt: altChase,
                text: q('Chim lớn nặng, xoay trở chậm nên bị quấy hoài tốn sức mà bỏ đi.', 'Heavy big birds turn slowly, waste energy under harassment, and fly away.') },
              { svg: figChase, alt: altChase,
                text: q('Đây là cách **thích nghi** giữ tổ và **quần thể**, thuộc **quan hệ giữa các loài**.', 'This **adaptation** protects nests and the **population**, showing an **interspecific relationship**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Chim lớn luôn thắng chim nhỏ? Không: trên không, con nhẹ và xoay trở mau lại có lợi.', 'Do bigger birds always win? No: in mid-air, a light, agile bird holds the edge.') },
          {
            type: 'check',
            question: mc('b8vt-c1', 'explain',
              q('Giả sử có hai tổ cu gáy giống nhau cùng xóm: tổ 1 cách tổ chèo bẻo 8 m, chim non lớn đủ; tổ 2 cách 200 m, bị quạ tha mất trứng. Vì sao?',
                'Suppose two identical dove nests sit in one hamlet: nest 1 is 8 m from a drongo nest and raises chicks; nest 2 is 200 m away and crows take its eggs. Why?'),
              [
                [q('Tổ 1 được làm kín đáo hơn tổ 2 nên quạ bay ngang nhiều lần vẫn không nhìn thấy trứng', 'Nest 1 was built better hidden than nest 2, so passing crows kept missing the eggs'),
                  q('Đề nói hai tổ giống nhau. Vậy quanh tổ 1 có ai mà quanh tổ 2 không có?', 'The question says the two nests are alike. So who lives near nest 1 but not near nest 2?')],
                [q('Loài quạ chỉ có thói quen đi kiếm tổ chim trên những tán cây nằm xa nhà dân trên 100 m', 'Crows only search for bird nests in trees standing more than 100 m away from houses'),
                  q('Cả hai tổ đều nằm cùng một xóm; yếu tố nào ngay sát tổ 1 mà tổ 2 không có?', 'Both nests are in the same hamlet—what is right next to nest 1 that nest 2 lacks?')],
                [q('Chèo bẻo đuổi quạ khỏi vùng tổ của nó nên tổ cu gáy nằm sát bên cũng được bảo vệ lây', 'The drongo chases crows away from its nest area, so the nearby dove nest is protected too'),
                  q('Khi chèo bẻo đuổi quạ ra khỏi vùng tổ cách 8 m, tổ cu gáy ở sát bên cũng tránh được quạ.', 'As the drongo drives crows away within 8 m of its nest, the neighbouring dove nest stays safe too.'), true],
                [q('Cu gáy mẹ ở tổ 1 khoẻ hơn hẳn nên tự mình đánh đuổi được hết bầy quạ trong xóm đi xa', 'The mother dove at nest 1 was far stronger and drove away every crow in the hamlet herself'),
                  q('Cu gáy vốn hiền. Con thử coi lại: khoảng cách 8 m và 200 m là tính từ tổ của con nào?', 'Doves are gentle birds. Look again: the 8 m and 200 m are measured from whose nest?')]
              ],
              q('Chèo bẻo đuổi mạnh các loài ăn trứng như quạ ra khỏi vùng quanh tổ nó. Nhờ ở cách chỉ 8 m, tổ cu gáy thứ nhất được hưởng lợi ké mà tránh bị quạ phá.',
                'Drongos aggressively chase egg-eating crows out of their nesting area. Just 8 m away, the first dove nest gains accidental protection from crows.'),
              { svg: figC1, alt: q('Tổ chim trái cách chèo bẻo 8 m còn trứng, tổ phải cách 200 m trống rỗng cạnh khung dấu hỏi.', 'Left nest 8 m from a drongo with eggs; right nest 200 m away empty beside a question mark.') })
          },
          {
            type: 'chain',
            title: q('Vai trò trong lưới thức ăn và hai con số thật', 'Role in the food web and two real numbers'),
            items: [
              { svg: figFood, alt: altFood,
                text: q('Trong **lưới thức ăn** của **quần xã** và **hệ sinh thái** ruộng, chèo bẻo ăn côn trùng.', 'In a rice-field **community** and **ecosystem** **food web**, drongos eat insects.') },
              { svg: figFood, alt: altFood,
                text: q('Nó rình trên cao rồi lao bắt cào cào, châu chấu, dế và bướm đêm.', 'It watches from high up, then swoops on grasshoppers, crickets, and moths.') },
              { svg: figRealNum, alt: altReal,
                text: q('Theo Irshad và Mirza, 11 con chèo bẻo cân được chỉ nặng khoảng 46 tới 58 g.', 'According to Irshad and Mirza, 11 weighed drongos averaged only about 46 to 58 g.') },
              { svg: figRealNum, alt: altReal,
                text: q('Mỗi ngày một con có thể ăn lượng côn trùng bằng khoảng 1/6 cân nặng của nó.', 'Each day one bird can eat insects weighing about 1/6 of its own body weight.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Chèo bẻo đuổi diều hâu để ăn thịt? Không: nó ăn côn trùng là chính, đuổi để giữ tổ.', 'Do drongos chase kites to eat them? No: they eat mainly insects and chase to guard nests.') },
          {
            type: 'check',
            question: mc('b8vt-c2', 'real-world',
              q('Giả sử nhóm kĩ sư muốn biết cắm cọc cho chim đậu có làm ruộng bớt cào cào không. Cách thử nào chắc nhất?',
                'Suppose engineers want to test whether adding bird perches reduces field grasshoppers. Which trial is clearest?'),
              [
                [q('6 cặp ruộng cạnh nhau, bốc thăm 1 ruộng cắm cọc, đếm cào cào 5 ô mỗi tuần suốt 6 tuần', '6 adjacent rice pairs, 1 perched at random, count 5 plots weekly for 6 weeks'),
                  q('Bốc thăm ngẫu nhiên trong 6 cặp ruộng cạnh nhau và đếm 5 ô mỗi tuần suốt 6 tuần mới chắc chắn.', 'Randomizing 6 adjacent pairs and counting 5 plots weekly for 6 weeks isolates perches cleanly.'), true],
                [q('So 1 ruộng có cắm cọc ở xã này với 1 ruộng không cắm cọc ở xã khác vào cùng một buổi sáng', 'Compare 1 perched field in this commune against 1 unperched field in another commune on one morning'),
                  q('Hai xã khác nhau về đất, thời tiết và sâu hại; chỉ 1 cặp ruộng có tách riêng được tác động của cọc đậu không?', 'Two different communes differ in weather and pests—can 1 pair isolate the perches?')],
                [q('Cắm cọc đậu ở toàn bộ mọi thửa ruộng trong vùng rồi đếm số cào cào sau 6 tuần để kết luận', 'Put perches in every single field across the region and count grasshoppers after 6 weeks'),
                  q('Không để lại ruộng đối chứng không cắm cọc thì sao biết cào cào giảm là nhờ cọc hay do thời tiết?', 'Without unperched control fields, how can you tell perches—not weather—caused the drop?')],
                [q('Đi hỏi các chủ ruộng xem mùa này họ cảm thấy ngoài đồng có bớt cào cào hơn mùa trước không', 'Ask local farmers whether they feel there are fewer grasshoppers this season than last'),
                  q('Cảm giác so với mùa trước có thay thế được số đếm trực tiếp giữa hai nhóm ruộng cùng lúc không?', 'Can memories of last season replace side-by-side counts in the same season?')]
              ],
              q('Chia 6 cặp ruộng cạnh nhau cùng giống lúa, bốc thăm ngẫu nhiên mỗi cặp 1 ruộng cắm cọc và đếm cào cào ở 5 ô mỗi tuần suốt 6 tuần giữ mọi yếu tố khác tương đương.',
                'Using 6 neighbouring same-variety pairs, randomly perching 1 per pair, and counting 5 plots weekly for 6 weeks holds other factors equal.'),
              { svg: figC2, alt: q('Hai ruộng lúa cạnh nhau: ruộng trái cắm cọc chữ T có chèo bẻo, ruộng phải không cọc cạnh dấu hỏi.', 'Two rice fields side by side: left with T-perches and a drongo, right without perches beside a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không trèo cây, không đụng tổ chim. Chim sà xuống đầu thì lấy nón hay cặp che đầu, đi chậm ra xa tổ, đừng chạy.',
            'Never climb trees or touch nests. If a bird swoops, shield your head with a hat or bag and walk slowly away—do not run.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: đuôi chẻ bẻ gấp, ăn côn trùng, nặng 46 tới 58 g, xa tổ che đầu.', 'Summary: forked-tail turns, eats insects, 46 to 58 g weight, shield head.') },
        keyPoints: [
          { svg: figChase, alt: altChase, text: q('Chèo bẻo nhẹ, đuôi chẻ đôi nên bẻ lái gấp đuổi chim lớn.', 'Light with a forked tail, drongos turn sharply to chase big birds.') },
          { svg: figFood, alt: altFood, text: q('Trong lưới thức ăn ruộng lúa, chèo bẻo ăn bớt nhiều côn trùng.', 'In rice-field food webs, drongos help trim insect pests.') },
          { svg: figRealNum, alt: altReal, text: q('Chèo bẻo nặng 46 tới 58 g, ăn cỡ 1/6 cân nặng mỗi ngày.', 'Drongos weigh 46 to 58 g and eat about 1/6 their weight daily.') },
          { svg: figHook, alt: q('Chèo bẻo giữ tổ gắt nhất mùa sinh sản để bảo vệ nòi giống.', 'Drongos defend nests fiercest in breeding season to protect young.'), text: q('Đuổi chim lớn là thích nghi giúp giữ trứng và chim non.', 'Chasing predators is an adaptation that protects eggs and chicks.') },
          { svg: figA3, alt: q('Không trèo cây, không đụng tổ; chim sà xuống thì che đầu đi chậm.', 'Never climb trees or touch nests; shield your head and walk slowly if swooped.'), text: q('Không đụng tổ; chim sà xuống thì che đầu đi chậm ra xa.', 'Leave nests alone; shield your head and walk calmly away if swooped.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Nối với bài Hệ sinh thái: vai trò của chim ăn sâu trong lưới thức ăn.', 'Links to Ecosystems: role of insect-eating birds in food webs.') },
          { lesson: 'b8-populations-communities', note: q('Nối với bài Quần thể, quần xã: quan hệ giữa các loài trong tự nhiên.', 'Links to Populations and communities: interspecific relationships in nature.') }
        ]
      },
      practice: {
        questions: [
          mc('b8vt-p1', 'connect',
            q('Nối với bài Quần thể, quần xã: giả sử chim nhỏ làm tổ sát tổ chèo bẻo thì được nhờ, còn chèo bẻo không lợi cũng không hại. Cặp nào giống vậy?',
              'Link to Populations and communities: suppose a small bird nesting beside a drongo benefits while the drongo is unaffected. Which pair matches?'),
            [
              [q('Con ve bám chặt trên da bò để hút máu làm con bò gầy yếu và ngứa ngáy dần đi', 'Ticks clinging onto a cow’s skin to suck blood while weakening the cow'),
                q('Trong cặp ve và bò, con bò có phải không lợi cũng không hại hay đang bị hại?', 'Between ticks and a cow, is the cow unaffected, or is it harmed?')],
              [q('Cây phong lan bám trên thân cây gỗ lớn để vươn cao hứng ánh sáng mà không hút nhựa cây', 'An orchid clinging to a tall tree trunk to reach sunlight without harming the tree'),
                q('Phong lan được chỗ cao đón ánh sáng còn cây gỗ không lợi cũng không hại—giống hệt chim nhỏ làm tổ gần chèo bẻo.', 'The orchid gains light while the tree is unaffected—matching the small bird nesting near a drongo.'), true],
              [q('Cỏ dại mọc chen dày đặc trong ruộng lúa để tranh giành phân bón, nước và ánh sáng', 'Weeds crowding inside a rice paddy to compete for fertilizer, water, and sunlight'),
                q('Cỏ dại và lúa tranh giành cùng nguồn sống; cả hai bên đều bị bất lợi hay một bên không sao?', 'Weeds and rice compete for the same resources—does that leave one side unaffected?')],
              [q('Con ong bay tới hút mật hoa đồng thời mang hạt phấn giúp bông hoa kết hạt đậu quả', 'Bees drinking flower nectar while carrying pollen to help the flower form seeds'),
                q('Trong cặp ong và hoa, cả hai bên cùng có lợi hay chỉ một bên có lợi còn bên kia bình thường?', 'Between bees and flowers, do both benefit, or does only one benefit?')]
            ],
            q('Cây phong lan bám trên thân cây gỗ lớn lấy ánh sáng mà không hại cây chủ (hội sinh): một bên có lợi, bên kia không lợi không hại, giống chim nhỏ làm tổ gần chèo bẻo.',
              'An orchid perched on a tall tree trunk gains sunlight while leaving the host tree unaffected—one benefits, the other is neutral, just like small birds near drongo nests.'),
            { svg: figP1, alt: q('Tổ chim nhỏ đặt gần một con chèo bẻo đậu trên cao cạnh khung dấu hỏi.', 'Small bird nest near a perched drongo beside a question mark.') }),
          mc('b8vt-p2', 'find-error',
            q('Bạn Khoa nói: “Chèo bẻo ghét diều hâu nên quanh năm bay khắp nơi kiếm diều hâu mà đánh.” Bạn Khoa nhầm ở đâu?',
              'Khoa says: “Drongos hate kites, so they fly everywhere all year hunting kites to fight.” Where is Khoa wrong?'),
            [
              [q('Nhầm vì chèo bẻo không bao giờ dám bay lại gần diều hâu mà chỉ kêu to từ dưới bụi cây', 'Wrong because drongos never dare fly near kites and only call from bushes below'),
                q('Ở đầu bài, chèo bẻo có lao lên bám sau lưng diều hâu không, và khi nào nó làm vậy?', 'Earlier, did the drongo chase right behind the kite, and when does it do that?')],
              [q('Nhầm vì chèo bẻo chỉ rượt những con chim nhỏ hơn nó, còn gặp chim lớn thì nó né đi ngay', 'Wrong because drongos only chase birds smaller than themselves and dodge every larger one'),
                q('Diều hâu trong cảnh đầu bài lớn hay nhỏ hơn chèo bẻo?', 'In the opening scene, was the kite larger or smaller than the drongo?')],
              [q('Nhầm vì chèo bẻo bay khắp cánh đồng đuổi diều hâu là để săn diều hâu làm thức ăn dự trữ', 'Wrong because drongos roam fields chasing kites to hunt them as stored food'),
                q('Chèo bẻo ăn côn trùng là chính hay ăn thịt diều hâu?', 'Do drongos mainly eat insects or hunt kites for meat?')],
              [q('Nhầm vì nó chỉ đuổi chim lớn vô gần vùng ở, dữ nhất mùa có tổ; đuổi đi xa là quay về ngay', 'Wrong: it only chases intruders near its area, fiercest when nesting, then returns'),
                q('Chèo bẻo không đi kiếm chuyện khắp nơi: nó chỉ đuổi kẻ vô gần vùng tổ rồi quay về ngay.', 'Drongos do not hunt fights everywhere: they only drive intruders away from their area, especially when nesting, then return.'), true]
            ],
            q('Chèo bẻo không bay khắp nơi kiếm diều hâu để đánh vì rất tốn sức. Nó chỉ đuổi chim săn mồi vô gần vùng ở—dữ nhất lúc đang có tổ—và đuổi đi xa rồi thì quay về chỗ cũ.',
              'Drongos do not waste energy searching everywhere for kites. They only chase intruders nearing their area—fiercest when nesting—and return once the threat leaves.'),
            { svg: figP2, alt: q('Tổ chim, chèo bẻo đuổi diều hâu rời khỏi vùng tổ cạnh khung dấu hỏi.', 'Nest with a drongo driving a kite away from the nest area beside a question mark.') }),
          mc('b8vt-p3', 'what-if',
            q('Giả sử một cánh đồng dẹp sạch cây cao, cọc rào và dây, chỉ còn mặt lúa phẳng. Chèo bẻo và cào cào ở đó dễ ra sao?',
              'Suppose a rice plain is cleared of all tall trees, fence posts, and wires, leaving only flat rice. What likely happens to drongos and grasshoppers?'),
            [
              [q('Chèo bẻo mất chỗ đậu rình mồi và làm tổ nên bỏ đi bớt; cào cào bớt bị ăn nên dễ tăng lên', 'Drongos lose hunting perches and nest sites so fewer stay; grasshoppers face less predation and increase'),
                q('Mất chỗ đậu cao rình mồi và cây làm tổ khiến chèo bẻo bỏ đi bớt, nên cào cào bớt bị ăn và dễ tăng.', 'Without high perches or nest trees, drongos leave and grasshoppers can multiply faster.'), true],
              [q('Chèo bẻo chuyển sang đi bộ bắt mồi dưới gốc lúa nên số cào cào còn giảm mau hơn trước', 'Drongos switch to walking among the rice stems, so grasshoppers drop even faster than before'),
                q('Con nhớ lại cách nó săn: nó đi tìm mồi dưới đất hay ngồi trên cao chờ mồi bay lên?', 'Recall how it hunts: does it search the ground, or sit up high and wait for prey to fly?')],
              [q('Cả chèo bẻo lẫn cào cào đều giữ nguyên số lượng vì chúng chỉ cần có cây lúa xanh là đủ sống', 'Both drongos and grasshoppers keep the exact same numbers since green rice alone is enough'),
                q('Chèo bẻo cần gì trên cao để rình côn trùng bay lên và đặt tổ?', 'What high spots do drongos need to watch for flying insects and build nests?')],
              [q('Cào cào không còn cây cao để đậu nên bỏ đi hết, còn chèo bẻo kéo về đông gấp đôi trước đó', 'Grasshoppers leave because tall trees are gone, while drongos double in number on the plain'),
                q('Loài nào cần cây cao, cọc rào để đậu rình mồi, còn loài nào sống ngay trong bụi lúa?', 'Which species needs tall perches to hunt, and which lives right inside the rice plants?')]
            ],
            q('Chèo bẻo cần cây cao, cọc hoặc dây để đậu rình mồi và làm tổ. Dẹp sạch các chỗ đậu khiến chèo bẻo bỏ đi bớt, từ đó cào cào bớt bị ăn và dễ tăng số lượng.',
              'Drongos rely on tall trees, posts, and wires to perch, hunt, and nest. Removing them drives drongos away, letting grasshopper numbers rise.'),
            { svg: figP3, alt: q('Ruộng lúa phẳng không còn cây hay cọc đậu, nhiều cào cào xanh bay lên cạnh khung dấu hỏi.', 'Flat rice field with no trees or perches and several green grasshoppers beside a question mark.') }),
          {
            id: 'b8vt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử mỗi con chèo bẻo nặng 48 g và mỗi ngày ăn lượng côn trùng bằng 1/6 cân nặng. Một đôi chèo bẻo ăn hết bao nhiêu gam côn trùng trong 30 ngày?',
              'Suppose each drongo weighs 48 g and eats 1/6 of its weight in insects daily. How many grams of insects does a pair of drongos eat in 30 days?'),
            figure: { svg: figP4, alt: q('Ba ô số liệu: 1 con 48 g, ăn 1/6 mỗi ngày, 2 con trong 30 ngày và ô dấu hỏi tổng gam.', 'Three tiles: 1 bird 48 g, eats 1/6 daily, 2 birds for 30 days, plus a question mark for grams.') },
            answer: 480, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 240, feedback: q('Con mới tính phần của một con chim. Đề hỏi một đôi, vậy còn thiếu gì?', 'You have worked out the share of one bird. The question asks about a pair, so what is missing?') },
              { value: 2880, feedback: q('Mỗi ngày con chim có ăn hết lượng mồi nặng bằng cả thân nó không? Đề cho phần mấy?', 'Does a bird eat its whole body weight each day? What fraction does the question give?') },
              { value: 16, feedback: q('Đó là phần ăn của đôi chim trong một ngày. Đề hỏi bao nhiêu ngày?', 'That is what the pair eats in one day. How many days does the question ask about?') }
            ],
            wrongFeedback: q('Chưa đúng. Con thử làm từng bước: một con một ngày, rồi một đôi một ngày, rồi cả tháng?', 'Not yet. Try step by step: one bird for one day, then a pair for one day, then all the days?'),
            hint: q('Chia cân nặng của một con ra 6 phần bằng nhau thì mỗi phần mấy gam? Phần đó là của mấy con, mấy ngày?', 'Split one bird’s weight into 6 equal parts: how many grams is one part? How many birds and days does it cover?'),
            explain: q('Mỗi con ăn 48 : 6 = 8 g mỗi ngày. Một đôi (2 con) ăn 8 × 2 = 16 g mỗi ngày. Trong 30 ngày đôi chèo bẻo ăn 16 × 30 = 480 g côn trùng.',
              'Each bird eats 48 / 6 = 8 g per day. A pair (2 birds) eats 8 × 2 = 16 g per day. Over 30 days the pair eats 16 × 30 = 480 g of insects.')
          },
          {
            id: 'b8vt-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng của một lần chèo bẻo bắt mồi ngoài ruộng theo đúng thứ tự.',
              'Put these 5 stages of one drongo insect-catching swoop in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Chim đậu yên trên dây cao', 'The bird sits still on a high wire') },
              { text: q('Cào cào bay lên khỏi ruộng', 'A grasshopper leaps up from the rice') },
              { text: q('Chim lao ra đuổi theo con mồi', 'The bird swoops out in pursuit') },
              { text: q('Chim kẹp cào cào bằng mỏ', 'The bird grips the hopper in its beak') },
              { text: q('Chim bay về chỗ đậu cũ để ăn', 'The bird returns to its perch to eat') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Chèo bẻo đậu yên trên dây cao rình trước; khi cào cào bay lên khỏi ruộng, nó lao ra đuổi theo, kẹp cào cào bằng mỏ rồi bay về chỗ đậu cũ ăn.',
              'The drongo waits on a high wire; when a grasshopper jumps up, it swoops out, grips the hopper in its beak, and returns to its perch to eat.')
          },
          mc('b8vt-p6', 'real-world',
            q('Bảng bốn ruộng giả sử: 4 tới 30 chỗ đậu mỗi hecta, phun 0 tới 5 lần mỗi tháng. Nhóm cần ít nhất 20 chỗ đậu và phun không quá 1 lần mỗi tháng. Chọn ruộng nào?',
              'Four supposed fields: 4 to 30 perches per hectare, 0 to 5 sprays per month. The team needs at least 20 perches and at most 1 spray per month. Which field?'),
            [
              [q('Ruộng A, vì có 30 chỗ đậu cao mỗi hecta là nhiều nhất bảng cho chèo bẻo rình mồi', 'Field A, because 30 perches per hectare is the highest number in the table for hunting'),
                q('Ruộng A có 30 chỗ đậu là đủ. Còn 5 lần phun mỗi tháng thì có vượt mức nhóm cho phép không?', 'Field A has 30 perches, which is enough. But do 5 sprays a month go over the team’s limit?')],
              [q('Ruộng B, vì không phun thuốc lần nào (0 lần) nên hoàn toàn an toàn cho côn trùng và chim', 'Field B, because 0 sprays per month makes the rice field completely chemical-free'),
                q('Ruộng B không phun lần nào là đạt. Còn 4 chỗ đậu đã đủ số nhóm cần chưa?', 'Field B is never sprayed, which is fine. But are 4 perches as many as the team needs?')],
              [q('Ruộng C, vì có 25 chỗ đậu và phun 1 lần mỗi tháng đều đạt hai yêu cầu nhóm đặt ra', 'Field C, because 25 perches and 1 spray per month meet both targets set by the team'),
                q('Ruộng C đạt cả hai: 25 chỗ đậu là hơn 20, và phun 1 lần mỗi tháng là đúng mức cho phép.', 'Field C meets both: 25 perches is more than 20, and 1 spray a month is within the limit.'), true],
              [q('Ruộng D, vì 12 chỗ đậu và phun 3 lần mỗi tháng nằm ở mức trung bình giữa các ruộng', 'Field D, because 12 perches and 3 sprays per month sit midway between the other fields'),
                q('So 12 với 20 và 3 với 1: ruộng D có đạt yêu cầu cột nào không?', 'Compare 12 to 20 and 3 to 1: does Field D meet either requirement?')]
            ],
            q('Ruộng A phun quá nhiều (5 lần), ruộng B thiếu chỗ đậu (4 cọc), ruộng D trượt cả hai cột (12 cọc; 3 lần). Chỉ ruộng C (25 chỗ đậu; phun 1 lần) đạt cả hai chuẩn.',
              'Field A sprays too often (5), Field B lacks perches (4), and Field D misses both (12; 3). Only Field C (25 perches; 1 spray) passes both.'),
            { svg: figP6, alt: q('Bảng bốn ruộng giả sử A, B, C, D với hai cột chỗ đậu mỗi hecta và số lần phun mỗi tháng.', 'Table of four supposed fields A, B, C, D with perches per hectare and sprays per month.') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử về quan sát chèo bẻo ngoài đồng, cùng một tình huống an toàn thực tế gần tổ chim.',
          'Two supposed field-study scenarios about drongos, plus one real-life safety moment near a nest.'),
        questions: [
          mc('b8vt-a1', 'real-world',
            q('Giả sử hai cánh đồng cạnh nhau, chỗ đậu như nhau; đồng trái nhiều chèo bẻo, đồng phải vắng hẳn từ khi gắn loa phát tiếng nổ đuổi chim sẻ. Nghi gì và kiểm sao?',
              'Suppose two equal adjacent fields share perches; the left has many drongos, the right went empty once a loud bird-scarer speaker was installed. Suspect what and test how?'),
            [
              [q('Nghi đồng phải hết sạch cào cào; chỉ đứng nhìn từ bờ ruộng đúng 1 buổi sáng rồi kết luận luôn', 'Suspect the right field has zero grasshoppers; glance from the bank for 1 morning and conclude'),
                q('Chỉ nhìn từ bờ ruộng 1 buổi sáng có kiểm chứng được tác động của chiếc loa phát tiếng nổ không?', 'Does glancing from the bank for 1 morning test the effect of the loud speaker?')],
              [q('Nghi tiếng loa doạ chim; tắt loa 2 tuần, mở loa 2 tuần, lặp 2 lượt, đếm chim cùng giờ sáng', 'Suspect the speaker scares birds; off 2 weeks, on 2 weeks, 2 rounds, count at dawn'),
                q('Tắt loa 2 tuần rồi mở 2 tuần lặp 2 lượt và đếm chim cả hai đồng cùng giờ sáng kiểm chứng rõ tiếng loa.', 'Alternating speaker off 2 weeks and on 2 weeks for 2 rounds while counting both fields at the same morning hour tests the noise cleanly.'), true],
              [q('Nghi chèo bẻo đồng phải bị ốm; tháo hẳn cọc đậu ở đồng trái cho hai đồng trống y hệt nhau', 'Suspect right-field drongos are sick; remove all perches from the left field to make both empty'),
                q('Tháo cọc ở đồng trái thì hai đồng lại khác thêm điều gì? Con có biết được chim vắng vì đâu không?', 'If you remove perches on the left, what else changes? Could you still tell why the birds left?')],
              [q('Nghi tiếng loa quá nhỏ; vặn loa to gấp 2 lần suốt 2 tuần rồi chỉ đếm chim ở riêng đồng phải', 'Suspect the speaker is too quiet; double its volume for 2 weeks and count only the right field'),
                q('Vặn to hơn rồi chỉ đếm một đồng thì con lấy gì để so?', 'If you turn it up and count only one field, what do you compare with?')]
            ],
            q('Hai đồng giống nhau về chỗ đậu, chỉ khác cái loa phát tiếng nổ mới gắn. Chủ ruộng tắt loa 2 tuần rồi mở 2 tuần lặp 2 lượt, đếm chim cả hai đồng cùng giờ sáng sẽ kiểm chứng rõ.',
              'Both fields have matching perches and differ only in the new noise speaker. Turning it off 2 weeks and on 2 weeks for 2 rounds while counting both fields at the same morning hour tests this cleanly.'),
            { svg: figA1, alt: q('Đồng trái có cọc đậu và chèo bẻo, đồng phải có cọc đậu cạnh cái loa phát âm thanh và dấu hỏi.', 'Left field with perch and drongo; right field with perch beside a loud speaker and a question mark.') }),
          mc('b8vt-a2', 'real-world',
            q('Giả sử lớp con muốn biết chèo bẻo đậu chỗ cao 7 m hay chỗ thấp 1,5 m thì bắt được nhiều mồi hơn. So sao cho công bằng?',
              'Suppose your class wants to know if drongos catch more insects perching at 7 m or 1.5 m high. How compare fairly?'),
            [
              [q('Đếm chèo bẻo đậu 7 m vào buổi sáng mát rồi đếm chèo bẻo đậu 1,5 m vào buổi trưa nắng gắt', 'Count drongos perching at 7 m in cool morning and at 1.5 m at hot midday'),
                q('Khác hẳn giờ quan sát thì lượng côn trùng bay lên cũng khác; làm sao so riêng độ cao 7 m và 1,5 m?', 'Different hours mean different insect activity—how can that isolate perch height?')],
              [q('Chỉ quan sát đúng 1 lượt ở cọc 7 m và 1 lượt ở cọc 1,5 m trong 5 phút rồi ghi ngay kết luận', 'Watch just 1 round at 7 m and 1 round at 1.5 m for 5 minutes and decide right away'),
                q('Chỉ xem 1 lượt ngắn 5 phút thì kết quả có dễ bị ngẫu nhiên làm lệch không?', 'Can a single 5-minute watch rule out pure chance?')],
              [q('Đếm chim ở cọc 7 m tại cánh đồng lúa xanh còn đếm ở cọc 1,5 m tại bãi đất trống khô cằn', 'Count birds at 7 m in a green rice field and at 1.5 m on dry bare ground'),
                q('Khác cả môi trường sống và số côn trùng thì sao biết hơn kém là do độ cao cọc đậu?', 'Different habitats have different prey levels—what needs to stay identical?')],
              [q('Cùng cánh đồng, cùng giờ sáng, mỗi độ cao xem 10 lượt × 20 phút, đứng xa đếm số lần bắt', 'Same field and morning hour, watch 10 rounds of 20 min per height from afar'),
                q('Cùng cánh đồng, cùng giờ sáng, quan sát 10 lượt × 20 phút mỗi độ cao và đứng xa nhìn giúp so công bằng.', 'Same field, same morning hour, 10 rounds of 20 minutes per height watched from afar isolates height fairly.'), true]
            ],
            q('Giữ cùng cánh đồng, cùng giờ sáng, đứng xa quan sát để không làm chim sợ, đếm số lần bắt mồi trong 10 lượt × 20 phút cho mỗi độ cao 7 m và 1,5 m giúp so sánh công bằng.',
              'Using one field at the same morning hour, watching quietly from afar across 10 rounds of 20 minutes at both 7 m and 1.5 m isolates perch height fairly.'),
            { svg: figA2, alt: q('Cọc cao 7 m và cọc thấp 1,5 m cùng có chèo bẻo đậu trên ruộng lúa xanh cạnh khung dấu hỏi.', 'Tall 7 m perch and short 1.5 m perch each holding a drongo over a green rice field beside a question mark.') }),
          {
            id: 'b8vt-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ thấy tổ chèo bẻo trên cây, đòi trèo lên bắt chim non về nuôi, chim mẹ đang sà xuống đầu em. Con nói gì và làm gì?',
              'Your younger sibling spots a drongo nest in a tree and wants to climb up to take a chick home while the mother swoops overhead. What do you say and do?'),
            figure: { svg: figA3, alt: q('Chạc cây có tổ chim và chèo bẻo bay phía trên vẽ bằng nét xám trung tính cạnh khung dấu hỏi.', 'Tree branch with nest and flying drongo in neutral grey beside a question mark.') },
            points: [
              q('Kêu em ngừng ngay, tuột xuống, lấy nón hay cặp che đầu và đi chậm ra xa.', 'Tell them to stop, climb down, shield their head with a hat or bag, and walk away.'),
              q('Giải thích chim mẹ đang giữ con nên sà xuống; trèo cây dễ trượt té rất nguy hiểm.', 'Explain the mother is guarding her chicks and climbing trees risks a bad fall.'),
              q('Đứng từ xa nhìn tổ, không chọc phá, không bắt chim non và gọi người lớn.', 'Watch from afar, never disturb or take chicks, and call an adult.')
            ],
            model: q('Em ngừng lại, tuột xuống từ từ! Lấy nón che đầu rồi mình đi chậm ra xa, đừng chạy. Chim mẹ đang giữ con nên sà xuống đó, còn trèo cây dễ trượt té lắm. Tụi mình đứng xa nhìn thôi, đừng đụng tổ hay bắt chim non, để mình gọi người lớn ra nha.', 'Stop and climb down slowly! Cover your head with a hat and walk away slowly, no running. The mother swoops to guard her chicks, and you could fall from the tree. Let us watch from far off, leave the nest and chicks alone, and I will call an adult.'),
            explain: q('Câu trả lời tốt kêu em ngừng trèo, che đầu đi chậm ra xa tổ, giải thích chim mẹ đang giữ con và trèo cây dễ té, rồi đứng xa nhìn và gọi người lớn.',
              'A strong answer stops the climb, shields the head while walking calmly away, explains nest defence and fall danger, and watches from afar while calling an adult.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (trong sân hay phòng khách, có người lớn): hai người chơi, đặt 6 chai nhựa không làm cọc, mỗi cọc cách nhau 1 m; lượt 1 đi mau luồn qua các cọc tay không; lượt 2 đi y vậy mà đeo cặp có 3 cuốn tập; bấm giờ, mỗi kiểu 3 lượt, không chạy; kẻ bảng; viết 2 câu: kiểu nào xoay trở mau hơn, và chuyện đó giống con chim nào.',
          'At-home task (in a yard or living room with an adult): two players set 6 empty plastic bottles 1 m apart as posts; round 1 weaves swiftly through them empty-handed; round 2 wears a backpack holding 3 notebooks; time 3 trials each without running; make a table; write 2 sentences on which turns faster and which bird it matches.')
      },
      review: {
        cards: [
          { id: 'b8vt-r1', front: q('Vì sao chèo bẻo nhỏ xíu vẫn rượt và đuổi được diều hâu lớn hơn nhiều?', 'How can a tiny drongo chase and drive away a much larger kite?'),
            back: q('Nó nhẹ và có đuôi dài chẻ đôi nên bẻ lái gấp ra sau lưng chim lớn; chim lớn xoay chậm, tốn sức nên bỏ đi.', 'Light with a forked tail, it turns sharply behind the slower big bird until the kite wastes energy and leaves.') },
          { id: 'b8vt-r2', front: q('Chèo bẻo đuổi chim săn mồi dữ nhất vào lúc nào và để làm gì?', 'When are drongos fiercest at chasing predators, and why?'),
            back: q('Dữ nhất khi đang có tổ để giữ trứng và chim non an toàn—đó là một cách thích nghi bảo vệ nòi giống.', 'Fiercest when nesting to keep eggs and chicks safe—an adaptation that protects their young.') },
          { id: 'b8vt-r3', front: q('Theo Irshad và Mirza, chèo bẻo nặng khoảng bao nhiêu và mỗi ngày ăn bao nhiêu côn trùng?', 'According to Irshad and Mirza, how heavy is a drongo and how much does it eat daily?'),
            back: q('Mỗi con nặng khoảng 46 tới 58 g và mỗi ngày có thể ăn lượng côn trùng bằng khoảng 1/6 cân nặng.', 'Each weighs about 46 to 58 g and can eat insects equal to about 1/6 of its weight every day.') },
          { id: 'b8vt-r4', front: q('Chèo bẻo đóng vai trò gì trong lưới thức ăn ở đồng ruộng?', 'What role does the drongo play in a rice-field food web?'),
            back: q('Nó đậu chỗ cao rình bắt cào cào, châu chấu, dế, bướm đêm, góp phần làm bớt một phần sâu hại lúa.', 'Perching high to catch grasshoppers, crickets, and moths, it helps trim crop insect pests.') },
          { id: 'b8vt-r5', front: q('Cần làm gì khi gặp tổ chim trên cây hay bị chim sà xuống đầu?', 'What should you do near a bird nest or if a bird swoops overhead?'),
            back: q('Không trèo cây, không đụng tổ; lấy nón hay cặp che đầu và đi chậm ra xa tổ, đừng chạy.', 'Never climb trees or touch nests; shield your head with a hat or bag and walk slowly away without running.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
