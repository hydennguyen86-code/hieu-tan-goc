/* Lesson: b8-night-cactus — Hoa quỳnh: sao chờ tới khuya mới nở, sáng ra đã tàn? /
 * The queen of the night: why bloom so late and fade by morning?
 * Mở rộng KHTN 8 — Sinh học: Sinh vật và môi trường (nhân tố sinh thái, thích nghi, quần xã).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc phần đã kiểm chứng;
 * các liên kết ngoài không thuộc YouTube được bỏ tiền tố https:// do bộ lọc URL của công cụ):
 * - Zhang và cộng sự 2025, Horticulture Research (pmc.ncbi.nlm.nih.gov/articles/PMC11997432/) [trích]:
 *   đo 7 giờ tối tới 7 giờ sáng; hé sau 8 giờ tối, nở rộ nửa đêm tới 2 giờ sáng; mùi tăng 200 lần trong 6 giờ.
 * - Gordon-Colón và cộng sự 2023 (doi.org/10.23880/oajbi-16000101) [trích]:
 *   ở Caracas ghi nhận bướm đêm vòi dài ghé hút mật hoa quỳnh trắng ống dài nở đêm.
 * - NParks Singapore (www.nparks.gov.sg/florafaunaweb/flora/1/9/1988) [trích]:
 *   cây không ra lá, phần xanh dẹp là thân biến đổi; bông dài chừng 28 cm; hé 8–10 giờ tối, khép trước sáng.
 * - Bảo tàng Lịch sử tự nhiên Pháp (www.mnhn.fr/en/queen-of-the-night) [trích]:
 *   quê gốc Trung Mỹ; thân dẹp xanh quang hợp; hoa trắng, thơm, nở đêm gọi bướm đêm.
 * - AN TOÀN: té từ trên cao là ca cấp cứu, gọi 115 hoặc 113 (QĐ 1166/QĐ-TTg, đang chuyển tiếp).
 * - Video tham khảo (kiểm 2027-01-01):
 *   + GIẢI MÃ TỰ NHIÊN, https://www.youtube.com/watch?v=CNpRtFpvF7k [đọc lời thoại, tiếng Việt]
 *   + Saguaro National Park, https://www.youtube.com/watch?v=E5F3WzZC87Y [đọc trọn lời thoại, tiếng Anh]
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu trong câu hỏi (c1, c2, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-night-cactus/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, nightBox = D.nightBox, greenBlade = D.greenBlade,
    flower = D.flower, moth = D.moth, scentWaves = D.scentWaves, clayPot = D.clayPot;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    POLLEN = '#facc15', SCENT = '#f472b6';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (giờ|lượt|cm|lần|ngày|tuần|chậu|bông|câu|°C)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (h|hours?|visits?|cm|times?|days?|weeks?|pots?|blooms?|cases?|°C)(?![a-z²³])/g, '$1\u00a0$2');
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
    nightBox(14, 18, 224, 146) +
    greenBlade(58, 72, 82) + flower(96, 84, true) + scentWaves(132, 74) +
    rect(252, 32, 132, 120, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(318, 104, '?', RED, 40) +
    lab(200, 206, 'sao nở khuya, sáng đã tàn?', 'why bloom late, fade dawn?', BLUE),
    244
  );

  var figMoth = card(
    nightBox(14, 14, 372, 142) +
    greenBlade(62, 66, 82) + flower(104, 78, true) + scentWaves(142, 66) +
    moth(230, 78, true) + go(258, 78, 286, 78, AMBER, 3) +
    flower(324, 78, true) + dot(222, 82, 3.5, POLLEN, 'none', 0) +
    lab(200, 190, 'bướm đêm mang phấn đi', 'night moth carries pollen', BLUE),
    224
  );

  var figFactors = card(
    nightBox(14, 14, 178, 132) + greenBlade(62, 64, 74) + flower(98, 74, true) +
    rect(206, 14, 180, 132, '#f0fdf4', GREEN, 2, 10) +
    lab(296, 46, 'tối, mát', 'dark, cool', BLUE) +
    lab(296, 98, 'bướm đêm', 'night moth', GREEN) +
    lab(200, 184, 'thích nghi với môi trường', 'adapted to its environment', INK),
    220
  );

  var figRealNum = card(
    lab(200, 26, 'Hai số thật về hoa quỳnh', 'Two real bloom numbers', INK) +
    rect(4, 62, 392, 58, '#fdf2f8', '#be185d', 2, 10) +
    lab(200, 86, 'Mùi tăng 200 lần / 6 giờ', 'Scent up 200x in 6 h', '#be185d') +
    rect(4, 132, 392, 58, '#f0fdf4', GREEN, 2, 10) +
    lab(200, 154, 'Bông quỳnh dài ~28 cm', 'Bloom length ~28 cm', GREEN),
    208
  );

  var figSummary = card(
    nightBox(16, 18, 168, 108) + flower(78, 70, true) + moth(140, 70, true) +
    rect(216, 18, 168, 108, '#fdf2f8', '#be185d', 2, 10) + scentWaves(272, 64) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(102, 168, 'nở gặp bướm', 'blooms for moth', BLUE) +
    lab(298, 168, 'mùi tăng 200x', 'scent up 200x', '#be185d') +
    lab(102, 228, 'dài 28 cm', '28 cm long', GREEN) +
    lab(298, 228, 'không leo ghế', 'never climb', RED),
    274
  );

  var figC1 = card(
    nightBox(16, 20, 214, 146) +
    flower(88, 92, true) + scentWaves(132, 82) +
    lab(54, 48, '2h', '2am', '#fef08a', 22) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'sao không thơm cả ngày?', 'why not scent all day?', BLUE),
    246
  );

  var figC2 = card(
    nightBox(16, 20, 102, 144) + flower(58, 92, true) + scentWaves(82, 54) +
    nightBox(128, 20, 102, 144) + flower(170, 92, true) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'thử cách nào chắc nhất?', 'which test is clearest?', BLUE),
    246
  );

  var figP1 = card(
    nightBox(16, 20, 214, 146) + flower(82, 90, true) + moth(156, 90, true) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'cặp sinh vật nào cùng kiểu?', 'which pair fits this type?', BLUE),
    246
  );

  var figP2 = card(
    /* Không ghi chữ lá hay thân lên phần xanh dẹp */
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    greenBlade(96, 38, 112) + flower(136, 86, false) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Mai nhầm ở đâu?', 'where is Mai wrong?', RED),
    246
  );

  var figP3 = card(
    nightBox(16, 20, 214, 146) + flower(84, 92, true) + moth(168, 92, false) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bướm vòi ngắn thì sao?', 'only short-tongued moths?', BLUE),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#fff7ed', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 38, '20h30–4h30', '20:30–4:30', AMBER) +
    rect(206, 14, 186, 64, '#eff6ff', BLUE, 2, 10, ' class="p4-tile"') +
    lab(299, 38, '3 lượt/giờ', '3 visits/h', BLUE) +
    rect(8, 88, 186, 64, '#f0fdf4', GREEN, 2, 10, ' class="p4-tile"') +
    lab(101, 112, '1 trong 6', '1 in 6', GREEN) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 130, '?', RED, 30) +
    lab(200, 198, 'cả đêm nhận mấy lượt?', 'how many pollen visits?', RED),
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
      ['A', '1', '2'],
      ['B', '6', '6'],
      ['C', '2', '5'],
      ['D', '4', '3']
    ];
    var s = lab(52, 28, 'Chỗ', 'Spot', INK) +
      lab(176, 28, 'Nắng (h)', 'Sun (h)', AMBER) +
      lab(314, 28, 'Ẩm (ng)', 'Moist (d)', BLUE) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 68 * i;
      s += rect(4, y0, 392, 64, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-spot="' + r[0] + '" data-sun="' + r[1] + '" data-moist="' + r[2] + '"') +
        same(52, y0 + 40, r[0], INK) +
        same(176, y0 + 40, r[1], INK) +
        same(314, y0 + 40, r[2], INK);
    });
    return card(s + lab(200, 364, 'đặt chậu quỳnh ở chỗ nào?', 'which spot fits the pot?', BLUE), 404);
  })();

  var figA1 = card(
    rect(16, 20, 102, 144, '#fef2f2', RED, 2, 10) +
    clayPot(46, 122, 40, 26) + greenBlade(66, 66, 56) +
    rect(128, 20, 102, 144, '#f0fdf4', GREEN, 2, 10) +
    clayPot(158, 122, 40, 26) + greenBlade(178, 66, 56) + flower(202, 84, false) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 102, 144, '#eff6ff', BLUE, 2, 10) +
    same(67, 50, '20°C', BLUE, 22) + clayPot(47, 122, 40, 26) + greenBlade(67, 74, 48) +
    rect(128, 20, 102, 144, '#fff7ed', AMBER, 2, 10) +
    same(179, 50, '28°C', AMBER, 22) + clayPot(159, 122, 40, 26) + greenBlade(179, 74, 48) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so 20°C và 28°C sao?', 'compare 20°C vs 28°C how?', BLUE),
    246
  );

  var figA3 = card(
    /* Không vẽ trẻ em leo lan can hay đứng trên ghế */
    nightBox(16, 20, 214, 146) +
    path('M24,132 H222 M54,132 V164 M114,132 V164 M174,132 V164', '#94a3b8', 3) +
    clayPot(96, 104, 42, 26) + greenBlade(117, 56, 48) + flower(148, 66, true) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    246
  );

  var altMoth = q('Trên nền đêm xanh đậm có trăng, bông hoa quỳnh trắng toả đường mùi thơm hồng, con bướm đêm nâu xám thò vòi dài hút mật và mang hạt phấn vàng sang bông khác.',
    'Against a dark night sky with a moon, a white flower emits pink scent waves as a brown-grey moth extends its long proboscis and carries yellow pollen to another bloom.');
  var altFactors = q('Bên trái là bông hoa quỳnh nở trong đêm tối; bên phải ghi nhân tố vô sinh là trời tối và nhân tố hữu sinh là con bướm đêm.',
    'Left shows the flower blooming in the dark; right labels abiotic factor darkness and biotic factor moth.');
  var altReal = q('Hai khung số thật về hoa quỳnh: lượng mùi thơm tăng 200 lần trong 6 giờ và bông hoa dài chừng 28 cm.',
    'Two real-figure cards: scent increases 200 times in 6 hours; bloom length is about 28 cm.');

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
    id: 'b8-night-cactus',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Sinh vật và môi trường: chờ cả năm mà bông hoa quỳnh chỉ nở một đêm khuya, sáng ra đã rũ, vì sao vậy?',
      'An Organisms and environment extension: why wait all year to bloom for one single midnight and fade by dawn?'),
    terms: [
      q('nhân tố vô sinh', 'abiotic factor'),
      q('nhân tố hữu sinh', 'biotic factor'),
      q('thích nghi', 'adaptation'),
      q('môi trường', 'environment'),
      q('thụ phấn', 'pollination'),
      q('hạt phấn', 'pollen grain'),
      q('nhị', 'stamen'),
      q('nhuỵ', 'pistil'),
      q('mật hoa', 'nectar'),
      q('quần xã', 'community')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'GIẢI MÃ TỰ NHIÊN', verified: '2027-01-01',
        title: q('Vì sao hoa quỳnh nở giữa đêm rồi tàn?', 'Why does this flower bloom at midnight, then fade? (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=CNpRtFpvF7k' },
      { kind: 'video', lang: 'en', source: 'Saguaro National Park', verified: '2027-01-01',
        title: q('Một loài xương rồng nở đêm khác ở sa mạc Mỹ (tiếng Anh)', 'Night blooming cereus: another cactus that blooms at night'),
        url: 'https://www.youtube.com/watch?v=E5F3WzZC87Y' }
    ],
    steps: {
      hook: {
        scenario: q('Ông ngoại gọi cả xóm qua uống trà coi hoa quỳnh. Tám giờ tối nụ vẫn khép. Mười giờ nó hé một chút. Gần nửa đêm, bông trắng bung ra to bằng cái tô, thơm khắp sân. Sáng hôm sau con chạy ra thì bông đã rũ xuống như miếng khăn ướt. Chờ cả năm mà chỉ nở có một đêm.',
          'Grandpa invites the neighbours over for tea to watch the queen of the night. At 8 pm the bud is shut; at 10 pm it barely cracks. Near midnight a bowl-sized white bloom opens, scenting the yard. By morning it droops like a wet cloth—one night after waiting all year.'),
        prompt: q('Vì sao hoa quỳnh không nở ban ngày như nhiều loài hoa khác mà chờ tới khuya mới bung rồi tàn trước sáng?',
          'Why does the queen of the night wait until late at night to open and wilt before morning instead of blooming by day?'),
        figure: { svg: figHook, alt: q('Bông hoa quỳnh trắng nở toả mùi thơm hồng trên nền đêm xanh đậm có trăng cạnh khung dấu hỏi.', 'White flower releasing pink scent waves against a dark blue moonlit sky beside a question mark.') },
        options: [
          { text: q('Vì ánh trăng khuya chiếu xuống trực tiếp mới làm cánh hoa mở ra được', 'Because midnight moonlight shining directly on the bud triggers the petals to open') },
          { text: q('Vì nở đúng giờ bướm đêm vòi dài đi ăn để được mang phấn, đêm mát còn đỡ mất nước', 'It opens when night moths feed to move pollen, and cool nights cut water loss') },
          { text: q('Vì bông hoa nở ban đêm để toả mùi thơm cho con người dễ thưởng thức lúc yên tĩnh', 'Because it blooms at night so people can enjoy its fragrance during quiet hours') }
        ],
        answer: 1,
        reveal: q('Ở quê gốc Trung Mỹ, khách quen của hoa quỳnh là bướm đêm có vòi dài. Bông trắng dễ thấy, thơm bay xa và nở đúng giờ khách đi ăn để được thụ phấn; đêm mát còn giúp bông to đỡ mất nước.',
          'In its native Central America, long-tongued night moths visit for nectar. Opening white and fragrant at night matches their feeding hours for pollination while cooler air reduces water loss.')
      },
      explore: {
        intro: q('Bông mẫu giả sử ở trò 1 có 24 lượt bướm ghé mỗi đêm. Con chọn câu, đoán trước rồi mới xem kết quả. Mỗi câu chỉ tính lần đầu.',
          'The supposed sample bloom in game 1 gets 24 moth visits per night. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'b8-night-cactus/lab',
        tasks: [
          { id: 'b8hq-t1', auto: true, text: q('Mở Một đêm mấy lượt bướm? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How many moth visits? Get 4 cases right on the first guess.') },
          { id: 'b8hq-t2', auto: true, text: q('Mở Phần nào lo việc này? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which part handles this? Get 4 cases right on the first guess.') },
          { id: 'b8hq-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm lượt bướm ít đi, nhiều lên hay vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes mean fewer, more, or the same visits?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Nở đúng giờ khách tới mang phấn', 'Blooming right when the pollinator arrives'),
            items: [
              { svg: figMoth, alt: altMoth,
                text: q('Muốn kết trái, hoa cần mang **hạt phấn** từ cây này qua cây khác để **thụ phấn**.', 'To set fruit, the flower needs **pollen grain**s carried from another plant for **pollination**.') },
              { svg: figMoth, alt: altMoth,
                text: q('Ở quê gốc Trung Mỹ, bướm đêm vòi dài thò vòi hút **mật hoa**, quẹt vô **nhị** và **nhuỵ**.', 'In native Central America, long-tongued night moths sip **nectar**, brushing **stamen** and **pistil**.') },
              { svg: figFactors, alt: altFactors,
                text: q('Tối là **nhân tố vô sinh**, bướm là **nhân tố hữu sinh**; nở đêm là **thích nghi** với **môi trường**.', 'Darkness is an **abiotic factor**, moths are a **biotic factor**; night blooming is an **adaptation** to the **environment**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Ánh trăng gọi hoa nở? Không: đêm không trăng bông vẫn nở, trời tối và cây đủ sức mới là chính.', 'Does moonlight make it open? No: it blooms on moonless nights too; darkness and plant readiness matter.') },
          {
            type: 'check',
            question: mc('b8hq-c1', 'explain',
              q('Giả sử nhóm đo mùi một bông: 7 giờ tối gần như không có, 2 giờ sáng mạnh nhất, 7 giờ sáng lại hết. Vì sao cây không toả mùi cả ngày?',
                'Suppose a team measures a bloom’s scent: nearly zero at 7 pm, strongest at 2 am, gone by 7 am. Why not emit scent all day?'),
              [
                [q('Ban ngày mùi vẫn mạnh y vậy nhưng mũi người quen mùi rồi nên không thấy', 'Daytime scent stays just as strong, yet human noses grow used to it'),
                  q('Nhóm dùng máy đo chớ không ngửi bằng mũi. Vậy số đo lúc 7 giờ sáng nói gì?', 'The team used an instrument, not noses. So what does the 7 am reading say?')],
                [q('Tạo chất thơm tốn vật chất cây tích luỹ; chỉ toả lúc bướm đêm đi ăn khỏi phí', 'Making scent spends stored plant materials; emitting only when moths feed avoids waste'),
                  q('Tạo mùi thơm tiêu tốn vật chất cây tích luỹ được nên tập trung toả đúng giờ bướm đêm bay giúp đỡ phí.', 'Producing fragrance costs stored materials, so timing it to night-moth hours avoids wasting resources.'), true],
                [q('Vì ánh nắng ban ngày biến toàn bộ mùi thơm của hoa quỳnh thành mùi xanh của thân cây', 'Because daytime sunlight turns all the flower’s fragrance into the green scent of the plant'),
                  q('Nếu mùi chỉ đổi sang kiểu khác thì máy còn đo thấy không? Sáng ra thì ai còn cần mùi ấy?', 'If the scent only changed, would the instrument still pick it up? Who needs it in the morning?')],
                [q('Vì ban ngày bông hoa quỳnh cất riêng mùi thơm trong ống hoa để dành cho đàn ong mật', 'Because by day the flower stores its scent inside the tube to save it for honeybees'),
                  q('Sáng ra bông ra sao rồi? Khách mang phấn của nó đi ăn vào lúc nào?', 'What has happened to the bloom by morning? When does its pollen carrier feed?')]
              ],
              q('Tạo ra chất thơm tốn vật chất mà cây tích luỹ được. Cây chỉ dồn mùi mạnh vào giờ bướm đêm đi ăn để tăng cơ hội thụ phấn mà không lãng phí.',
                'Making scent uses stored materials. Releasing peak fragrance only when night moths are active attracts pollinators without wasting resources.'),
              { svg: figC1, alt: q('Bông hoa quỳnh toả mùi thơm hồng vào lúc 2 giờ sáng trên nền đêm xanh đậm cạnh dấu hỏi.', 'White flower emitting pink scent waves at 2 am against dark night sky beside a question mark.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật về mùi và kích cỡ bông', 'Two real numbers on scent and bloom size'),
            items: [
              { svg: figRealNum, alt: altReal,
                text: q('Nghiên cứu ở Trung Quốc đo bông hé sau 8 giờ tối, mùi thơm tăng chừng 200 lần trong 6 giờ.', 'Scientists in China measured blooms opening past 8 pm, with scent rising about 200 times in 6 hours.') },
              { svg: figRealNum, alt: altReal,
                text: q('Theo vườn thực vật Singapore, bông quỳnh dài chừng 28 cm; đêm mát còn giúp bông đỡ mất nước.', 'Singapore’s botanical guide notes 28 cm blooms; cool nights may also help large flowers lose less water.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Hoa thơm để cho người ngửi? Không: mùi thơm bay xa trong đêm là lời gọi khách mang phấn.', 'Is the scent made for humans? No: strong night fragrance calls pollinators from afar.') },
          {
            type: 'check',
            question: mc('b8hq-c2', 'real-world',
              q('Giả sử nhóm nghiên cứu muốn biết mùi thơm có gọi bướm đêm tới không. Cách nào chắc nhất?',
                'Suppose researchers want to verify whether scent attracts night moths. Which test is clearest?'),
              [
                [q('Đặt 10 bông giấy trắng nhỏ nước thơm hoa quỳnh cạnh 10 bông giấy đỏ không mùi rồi đếm lượt bướm', 'Place 10 scented white paper flowers beside 10 unscented red paper flowers and count moth visits'),
                  q('Vừa đổi mùi thơm vừa đổi màu trắng với màu đỏ thì sao biết bướm tới nhờ mùi hay nhờ màu trắng?', 'Changing both scent and colour mixes two variables—is that a fair test?')],
                [q('Chỉ đặt 10 bông giấy trắng có nhỏ nước thơm hoa quỳnh ngoài vườn rồi dùng máy quay đếm lượt bướm', 'Place only 10 scented white paper flowers in the garden and film how many moths visit'),
                  q('Không có 10 bông giấy trắng không mùi đặt xen kẽ đối chứng thì lấy gì so để biết do mùi thơm?', 'Without 10 unscented white flowers as a control, how can you tell scent made the difference?')],
                [q('Đi hỏi mười người bán hoa kiểng xem họ có thấy bướm đêm hay bay lại gần hoa quỳnh thơm không', 'Ask ten plant sellers whether they often notice night moths flying near fragrant blooms'),
                  q('Ý kiến cảm tính có tách riêng mùi thơm khỏi màu trắng của bông như thí nghiệm có máy quay không?', 'Can casual impressions separate scent from white colour as cleanly as a filmed controlled test?')],
                [q('20 bông giấy trắng y nhau: 10 bông nhỏ nước thơm quỳnh, 10 bông nước thường, đặt xen kẽ, quay máy đếm', '20 identical white paper flowers: 10 with bloom scent, 10 with plain water, alternated, filmed to count'),
                  q('Giữ y hệt 20 bông giấy trắng đặt xen kẽ cùng một đêm, chỉ khác có mùi với nước thường mới tách riêng được mùi thơm.', 'Using 20 identical white paper blooms alternated on the same night isolates scent cleanly.'), true]
              ],
              q('Nhóm dùng 20 bông giấy trắng y nhau, 10 bông nhỏ nước thơm hoa quỳnh và 10 bông nhỏ nước thường, đặt xen kẽ trong cùng một đêm rồi đếm lượt bướm bằng máy quay.',
                'Use 20 identical white paper flowers—10 with flower scent and 10 with plain water—alternated on the same night and count visits on camera.'),
              { svg: figC2, alt: q('Hai khung đêm: bên trái bông trắng có đường mùi thơm hồng, bên phải bông trắng không mùi cạnh dấu hỏi.', 'Two night boxes: left white flower with pink scent waves, right white flower without scent beside a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Coi hoa khuya thì đi cùng người lớn, mang đèn. Không leo ghế, leo lan can với hoa. Có người té từ trên cao: gọi 115 hoặc 113.',
            'View night blooms with an adult and a light. Never climb chairs or railings for flowers. Fall from height: call 115 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: hoa quỳnh nở đêm gặp bướm, mùi tăng 200 lần, bông dài 28 cm, coi hoa không leo ghế.', 'Summary: blooms at night for moths, scent up 200x, 28 cm long, never climb chairs.') },
        keyPoints: [
          { svg: figMoth, alt: altMoth, text: q('Hoa quỳnh nở khuya đúng giờ bướm đêm vòi dài mang phấn.', 'The flower opens late to match pollen-carrying night moths.') },
          { svg: figFactors, alt: altFactors, text: q('Trời tối là nhân tố vô sinh, bướm là nhân tố hữu sinh.', 'Darkness is an abiotic factor; night moths are a biotic factor.') },
          { svg: figRealNum, alt: altReal, text: q('Mùi tăng chừng 200 lần trong 6 giờ; bông dài 28 cm.', 'Scent rises about 200 times in 6 hours; blooms reach 28 cm.') },
          { svg: figFactors, alt: altFactors, text: q('Nở đêm mát là đặc điểm thích nghi giúp đỡ mất nước.', 'Cool-night blooming is an adaptation that cuts water loss.') },
          { svg: figA3, alt: q('Coi hoa khuya đi cùng người lớn, không leo lan can; té cao gọi 115 hoặc 113.', 'View night blooms with adults, never climb railings; falls call 115 or 113.'), text: q('Đi cùng người lớn, không leo lan can; té gọi 115 hoặc 113.', 'Go with adults, never climb railings; falls call 115 or 113.') }
        ],
        links: [
          { lesson: 'b8-ecological-factors', note: q('Nối bài Nhân tố sinh thái: tách nhân tố vô sinh (tối, mát) và hữu sinh (bướm).', 'Links to Ecological factors: separate abiotic (dark, cool) and biotic (moths).') },
          { lesson: 'b8-populations-communities', note: q('Nối bài Quần thể và quần xã: quan hệ giữa các loài trong cùng quần xã.', 'Links to Populations and communities: interactions between species in a community.') }
        ]
      },
      practice: {
        questions: [
          mc('b8hq-p1', 'connect',
            q('Nối bài Quần thể và quần xã: con bướm với hoa quỳnh, bên nào cũng có lợi. Cặp nào cũng vậy?',
              'Link to Populations and communities: both the moth and flower benefit. Which other pair works the same way?'),
            [
              [q('Chim sáo đậu lưng trâu bắt con ve hút máu trâu, chim no bụng còn trâu sạch ve', 'A mynah eats ticks off a buffalo, feeding the bird and cleaning the buffalo'),
                q('Chim sáo có thức ăn còn trâu bớt ve hút máu, cả hai loài trong quần xã đều có lợi giống bướm và hoa quỳnh.', 'The mynah gets food and the buffalo loses ticks—both species benefit, just like moths and the flower.'), true],
              [q('Con rận bám chặt trên mình con chó để hút máu sống qua ngày làm chó ngứa ngáy', 'A louse clings to a dog’s fur sucking blood to survive while making the dog itchy'),
                q('Con rận có lợi còn con chó bị hại vì mất máu, có phải cả hai bên cùng có lợi không?', 'The louse gains while the dog loses blood—do both sides benefit here?')],
              [q('Đám cỏ dại mọc chen dày đặc trong ruộng lúa tranh ánh sáng và nước với cây lúa', 'Weeds grow thickly inside a rice paddy competing with rice plants for light and water'),
                q('Cỏ dại và lúa tranh giành nguồn sống làm hại nhau, có giống cặp bướm và hoa quỳnh không?', 'Weeds and rice compete against each other—is that mutual benefit?')],
              [q('Con rắn trườn ra đồng ruộng rình bắt con chuột đồng về làm thức ăn cho bữa tối', 'A snake glides across the field hunting a field mouse for its evening meal'),
                q('Rắn ăn thịt chuột thì chuột có được lợi gì không, hay chỉ một bên có lợi?', 'When a snake eats a mouse, does the mouse benefit too?')]
            ],
            q('Chim sáo bắt ve trên lưng trâu giúp chim có thức ăn và trâu sạch kí sinh nên cả hai loài cùng có lợi, giống quan hệ giữa bướm đêm và hoa quỳnh.',
              'Mynahs eating ticks off a buffalo feed themselves while freeing the buffalo of parasites, so both species benefit like night moths and the flower.'),
            { svg: figP1, alt: q('Bông hoa quỳnh trắng và con bướm đêm nâu xám đối diện nhau trên nền đêm cạnh dấu hỏi.', 'White flower and brown-grey moth facing each other at night beside a question mark.') }),
          mc('b8hq-p2', 'find-error',
            q('Bạn Mai chỉ mấy phiến xanh dẹp dài của cây quỳnh rồi nói: “Đó là lá của cây.” Bạn Mai nhầm ở đâu?',
              'Mai points at the long flat green blades of the plant and says: “Those are the plant’s leaves.” Where is Mai wrong?'),
            [
              [q('Nhầm vì mấy phiến xanh dẹp đó thật ra là rễ khí sinh mọc ngược lên trời để hút sương đêm', 'Wrong because those flat green blades are actually aerial roots growing upward to drink dew'),
                q('Con coi nụ hoa mọc ra từ đâu. Rễ có mọc ra nụ hoa không?', 'Look where the flower bud grows from. Do roots grow flower buds?')],
              [q('Nhầm vì đó chỉ là lá non, còn lá thật thì to và tròn hơn, mọc sát gốc', 'Wrong because those are only young leaves; the true leaves are bigger, rounder and grow near the base'),
                q('Con coi kĩ cái nụ ở mép phiến xanh. Nụ hoa thường mọc ra từ bộ phận nào của cây?', 'Look closely at the bud on the edge. Which part of a plant do flower buds usually grow from?')],
              [q('Nhầm vì đó là thân dẹp màu xanh; nụ hoa mọc ngay từ mép nó, mà hoa thì không mọc từ lá', 'Wrong because they are flat green stems; flower buds sprout along their edges, not from leaves'),
                q('Cây quỳnh tiêu giảm lá, dùng thân dẹp xanh quang hợp nên nụ hoa mọc trực tiếp từ mép thân dẹp đó.', 'The plant uses flat green stems for photosynthesis, so flower buds grow directly along stem margins.'), true],
              [q('Nhầm vì đó là những bông hoa chưa nở, tới mùa thì phiến xanh sẽ bung ra thành cánh trắng', 'Wrong because those are unopened flowers that unfold into white petals when the season comes'),
                q('Phiến xanh có quanh năm, còn nụ thì mọc thêm ở mép. Vậy phiến xanh là bộ phận nào?', 'The green blades stay all year and buds sprout on their edges. So which part are they?')]
            ],
            q('Những phiến xanh dẹp dài trên cây quỳnh là thân biến đổi làm nhiệm vụ quang hợp. Nụ hoa mọc ngay từ mép của nó, mà hoa vốn mọc từ thân chứ không mọc từ lá.',
              'Those flat green blades are modified stems that photosynthesize. Flower buds sprout right along their edges, and flowers grow from stems rather than leaves.'),
            { svg: figP2, alt: q('Dải xanh lá mép lượn sóng có một nụ hoa trắng mọc ngay ở mép cạnh khung dấu hỏi.', 'Wavy green blade with a white bud growing right along its margin beside a question mark.') }),
          mc('b8hq-p3', 'what-if',
            q('Giả sử một vùng chỉ còn loài bướm đêm có vòi rất ngắn. Chuyện gì dễ xảy ra với cây quỳnh ở đó?',
              'Suppose a region has only night moths with very short proboscises left. What easily happens to the plants there?'),
            [
              [q('Bướm đậu ngoài cánh hút mật rỉ ra, hoa vẫn kết trái nhiều như cũ', 'Moths sip nectar leaking onto the petals, so the plant fruits as much as before'),
                q('Mật của hoa này nằm ở đâu: ngoài cánh hay tận đáy ống?', 'Where is this flower’s nectar: on the petals or at the bottom of the tube?')],
              [q('Bướm không với tới mật ở đáy ống dài nên ít ghé, ít bông được thụ phấn và kết trái', 'Moths cannot reach deep nectar, so fewer visit and fewer blooms set fruit'),
                q('Mật nằm tận đáy ống dài nên bướm vòi ngắn không hút được, ít ghé bông và làm giảm tỉ lệ kết trái.', 'Nectar sits deep at the tube base, so short-tongued moths skip the blooms and fewer fruits form.'), true],
              [q('Cây biết ở đó chỉ có bướm vòi ngắn nên ngay mùa sau tự ra toàn bông có ống ngắn cho vừa', 'The plant senses short tongues and next season grows only short-tubed flowers to fit'),
                q('Một cây đang sống có tự đổi dáng bông theo ý khách được không? Thích nghi cần bao lâu?', 'Can a living plant redesign its flowers to suit a visitor? How long does adaptation take?')],
              [q('Cây đổi qua nở ban ngày ngay trong năm đó để nhờ đàn ong mật mang phấn giùm', 'The plant switches to daytime blooming that same year so honey bees can carry its pollen'),
                q('Nở đêm là đặc điểm có từ bao nhiêu đời cây. Một cây có đổi được trong một năm không?', 'Night blooming took many generations to form. Could one plant change it in a year?')]
            ],
            q('Mật hoa quỳnh nằm tận đáy ống dài nên bướm đêm vòi ngắn không với tới được. Chúng ít ghé bông hơn, khiến ít bông được thụ phấn và kết trái.',
              'Because nectar sits deep in the long tube, short-tongued moths cannot reach it. Fewer moths visit, so fewer flowers get pollinated and set fruit.'),
            { svg: figP3, alt: q('Bông hoa quỳnh ống dài đối diện con bướm đêm có vòi rất ngắn trên nền đêm cạnh dấu hỏi.', 'Long-tubed white flower facing a night moth with a very short proboscis beside a question mark.') }),
          {
            id: 'b8hq-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một bông mở từ 20 giờ 30 tối tới 4 giờ 30 sáng. Trung bình mỗi giờ có 3 lượt bướm ghé, và cứ 6 lượt có 1 lượt mang phấn từ cây khác. Cả đêm bông nhận mấy lượt như vậy?',
              'Suppose a bloom stays open from 20:30 to 4:30. On average 3 moths visit per hour, and 1 in every 6 visits brings pollen from another plant. How many such visits all night?'),
            figure: { svg: figP4, alt: q('Ba ô số liệu: 20 giờ 30 đến 4 giờ 30; 3 lượt mỗi giờ; 1 trong 6 lượt mang phấn; và ô dấu hỏi tổng lượt.', 'Three data tiles: 20:30 to 4:30; 3 visits per hour; 1 in 6 carries pollen; plus question mark.') },
            answer: 4, tolerance: 0, unit: q('lượt', 'visits'),
            commonErrors: [
              { value: 24, feedback: q('Con đã đếm đúng tổng số lượt ghé. Lượt nào cũng mang phấn cây khác hết sao?', 'You counted all the visits. Does every visit bring pollen from another plant?') },
              { value: 144, feedback: q('Số lượt mang phấn phải ít hơn hay nhiều hơn tổng số lượt ghé?', 'Should pollen-carrying visits be fewer or more than all visits?') },
              { value: 8, feedback: q('Con coi lại số giờ bông mở. Từ tối qua nửa đêm tới sáng là mấy giờ?', 'Check how long the bloom is open. How many hours from evening, past midnight, to morning?') }
            ],
            wrongFeedback: q('Chưa đúng. Bông mở mấy giờ, cả đêm có mấy lượt ghé, và mấy lượt trong đó mang phấn cây khác?', 'Not yet. How many hours is it open, how many visits is that, and how many bring outside pollen?'),
            hint: q('Con chia đêm làm hai đoạn: từ lúc hé tới nửa đêm, rồi từ nửa đêm tới sáng. Mỗi đoạn mấy giờ?', 'Split the night in two: opening to midnight, then midnight to morning. How long is each part?'),
            explain: q('Từ 20 giờ 30 tối tới 4 giờ 30 sáng là 8 giờ. Tổng lượt bướm ghé là 8 × 3 = 24 lượt; số lượt mang hạt phấn từ cây khác là 24 : 6 = 4 lượt.',
              'From 20:30 to 4:30 is 8 hours. Total visits are 8 × 3 = 24; visits carrying pollen from another plant are 24 / 6 = 4 visits.')
          },
          {
            id: 'b8hq-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng một đêm nở của bông hoa quỳnh theo đúng thứ tự.',
              'Put these 5 stages of a queen-of-the-night bloom in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Buổi chiều nụ phồng to', 'In the afternoon the bud swells large') },
              { text: q('Trời tối hẳn cánh hé ra', 'Once fully dark the petals crack open') },
              { text: q('Bông mở rộng và thơm nhất', 'The bloom opens wide and smells strongest') },
              { text: q('Bướm đêm ghé hút mật, phấn dính vô thân nó', 'Night moths sip nectar and pick up pollen') },
              { text: q('Trời sáng bông rũ xuống', 'At daylight the bloom droops') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Bắt đầu từ lúc nụ còn khép buổi chiều rồi lần dần qua đêm tới sáng hôm sau?', 'Start with the afternoon bud and trace forward through the night until morning?'),
            explain: q('Buổi chiều nụ phồng to, trời tối hẳn cánh hé ra, bông mở rộng và thơm nhất, bướm đêm ghé hút mật mang phấn, rồi trời sáng bông rũ xuống.',
              'The bud swells in the afternoon, cracks open at nightfall, opens wide at peak scent, night moths visit for nectar and pollen, and the bloom droops at dawn.')
          },
          mc('b8hq-p6', 'real-world',
            q('Bảng bốn chỗ đặt chậu quỳnh giả sử (1 tới 6 giờ nắng, 2 tới 6 ngày ẩm): cần nắng gắt tối đa 2 giờ và đất ẩm ít nhất 4 ngày. Chọn chỗ nào?',
              'Four supposed pot spots (1 to 6 h sun, 2 to 6 moist days): needs at most 2 h harsh sun and at least 4 moist days. Which spot?'),
            [
              [q('Chỗ A, vì chỉ có 1 giờ nắng gắt mỗi ngày là mát nhất trong bảng', 'Spot A, because 1 h of harsh sun per day is the shadiest in the table'),
                q('Chỗ A ít nắng, nhưng đất chỉ ẩm 2 ngày mỗi tuần thì cây có đủ ẩm không?', 'Spot A is shady, but is 2 moist days a week enough?')],
              [q('Chỗ B, vì đất giữ ẩm tới 6 ngày mỗi tuần là ẩm lâu nhất bảng', 'Spot B, because soil stays moist for 6 days per week, the longest in the table'),
                q('Chỗ B đủ ẩm, nhưng 6 giờ nắng gắt mỗi ngày thì có vượt mức không?', 'Spot B is moist, but is 6 hours of harsh sun over the limit?')],
              [q('Chỗ C, vì có 2 giờ nắng gắt và 5 ngày đất ẩm đều đạt cả hai chuẩn', 'Spot C, because 2 h harsh sun and 5 moist days both meet the two limits'),
                q('Chỗ C đạt cả hai: nắng gắt đúng 2 giờ, đất ẩm 5 ngày là hơn 4 ngày.', 'Spot C meets both: exactly 2 h of harsh sun, and 5 moist days is more than 4.'), true],
              [q('Chỗ D, vì nắng ít hơn chỗ B hai giờ và ẩm lâu hơn chỗ A một ngày', 'Spot D, because it has two hours less sun than B and one more moist day than A'),
                q('Con đem 4 giờ nắng và 3 ngày ẩm so với hai mức cây cần coi sao?', 'Compare 4 h of sun and 3 moist days with the two limits. What do you find?')]
            ],
            q('Chỗ A quá khô (2 < 4 ngày); chỗ B quá nắng (6 > 2 giờ); chỗ D trượt cả hai (4 giờ; 3 ngày). Chỉ chỗ C (2 giờ nắng; 5 ngày ẩm) đạt cả hai yêu cầu.',
              'Spot A is too dry (2 < 4 days); Spot B is too sunny (6 > 2 h); Spot D misses both (4 h; 3 days). Only Spot C (2 h sun; 5 moist days) passes both.'),
            { svg: figP6, alt: q('Bảng bốn chỗ đặt chậu giả sử A, B, C, D với cột số giờ nắng gắt mỗi ngày và số ngày đất ẩm mỗi tuần.', 'Table of four supposed spots A, B, C, D showing harsh sun hours per day and moist soil days per week.') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử chăm sóc chậu quỳnh trong vườn, cùng một tình huống an toàn lúc coi hoa khuya.',
          'Two supposed garden care cases, plus one real safety moment while watching midnight blooms.'),
        questions: [
          mc('b8hq-a1', 'real-world',
            q('Giả sử vườn có 12 chậu cùng tuổi, tưới như nhau; 6 chậu sát cục nóng máy lạnh rụng hết nụ, 6 chậu xa còn nguyên. Nghi gì và kiểm sao?',
              'Suppose a garden has 12 same-age pots watered equally; 6 near an AC exhaust drop all buds, 6 far away keep theirs. Suspect what and test how?'),
            [
              [q('Nghi gió nóng khô làm rụng nụ; đợt nụ sau đổi chỗ 3 chậu mỗi bên, tưới như cũ, đếm nụ rụng', 'Suspect hot dry air; next cycle swap 3 pots each side, water equally, count drops'),
                q('Đổi chỗ 3 chậu mỗi bên ở đợt nụ sau và giữ nguyên cách tưới sẽ tách riêng được tác động của luồng gió nóng khô.', 'Swapping 3 pots each way next cycle while keeping watering equal isolates the hot dry exhaust cleanly.'), true],
              [q('Nghi 6 chậu gần cục nóng là giống cây yếu hơn; nhổ bỏ hết 6 chậu đó mà không thử đổi vị trí đặt chậu', 'Suspect the 6 pots near the AC are weaker plants; throw all 6 away without testing a location swap'),
                q('Chưa đổi chỗ thử thì sao biết do giống cây hay do chỗ đặt?', 'Without swapping places, how can you tell the plant from the spot?')],
              [q('Nghi do tưới quá ít nước cho cả vườn; tăng gấp ba lượng nước tưới ở riêng 6 chậu sát cục nóng máy lạnh', 'Suspect the whole garden got too little water; triple watering only on the 6 pots by the AC exhaust'),
                q('Đề nói 12 chậu tưới như nhau. Vậy hai nhóm khác nhau ở điểm nào?', 'All 12 pots get equal water. So how do the two groups differ?')],
              [q('Nghi vì 6 chậu sát máy lạnh không hứng được ánh trăng khuya; lắp thêm đèn sáng chói rọi thẳng vô chúng suốt đêm', 'Suspect the 6 AC pots missed moonlight; shine bright lamps straight on them all night long'),
                q('Đề có nói hai nhóm khác nhau về ánh trăng không? Con đọc lại chỗ đặt chậu.', 'Does the question say moonlight differs? Reread where the pots stand.')]
            ],
            q('Nghi luồng gió nóng khô từ cục nóng máy lạnh làm rụng nụ. Đợt nụ sau, chủ vườn đổi chỗ 3 chậu mỗi bên, tưới như cũ rồi đếm lại số nụ rụng để kiểm chứng.',
              'Suspect hot dry air from the AC exhaust dropped the buds. Next cycle, swap 3 pots from each side, keep watering identical, and recount dropped buds.'),
            { svg: figA1, alt: q('Bên trái chậu quỳnh không còn nụ trong khung đỏ; bên phải chậu quỳnh còn nụ trắng trong khung xanh cạnh dấu hỏi.', 'Left pot with no buds in a red box; right pot keeping a white bud in a green box beside a question mark.') }),
          mc('b8hq-a2', 'real-world',
            q('Giả sử nhóm muốn biết trời mát đi có làm cây quỳnh ra nhiều nụ hơn không. So sao cho công bằng?',
              'Suppose a team wants to test whether cooler air makes the plant form more buds. How compare fairly?'),
            [
              [q('Đặt 10 chậu lớn 5 năm tuổi ở phòng mát 20 °C và 10 chậu non 1 năm tuổi ở phòng 28 °C rồi đếm nụ', 'Place 10 5-year-old pots in a 20 °C room and 10 1-year-old pots in a 28 °C room and count buds'),
                q('Vừa đổi nhiệt độ phòng vừa đổi tuổi chậu cây thì sao biết nhiều nụ hơn là do mát hay do cây lớn tuổi?', 'Mixing room temperature and plant age confuses two factors—is that a fair comparison?')],
              [q('Chỉ đặt 10 chậu cùng tuổi trong phòng mát 20 °C, tưới đều rồi 6 tuần sau đếm tổng số nụ mọc ra', 'Place only 10 same-age pots in a cool 20 °C room, water regularly, and count buds after 6 weeks'),
                q('Không có nhóm 10 chậu đối chứng ở phòng ấm hơn 28 °C thì lấy gì so để biết mát làm tăng nụ?', 'Without a 28 °C control group, what can you compare against to prove coolness adds buds?')],
              [q('Đặt 1 chậu ở phòng 20 °C tưới mỗi ngày và 1 chậu ở phòng 28 °C tưới mỗi tuần rồi đếm nụ sau 6 tuần', 'Put 1 pot at 20 °C watered daily and 1 pot at 28 °C watered weekly, then count buds after 6 weeks'),
                q('Khác lượng nước tưới và mỗi bên chỉ có 1 chậu thì có công bằng và đáng tin cậy không?', 'Different watering and only 1 pot per room cannot isolate temperature reliably.')],
              [q('20 chậu cùng tuổi: 10 chậu phòng 20 °C, 10 chậu phòng 28 °C; cùng giờ sáng, cùng nước; 6 tuần sau đếm nụ', '20 same-age pots: 10 at 20 °C, 10 at 28 °C; equal light hours and water; count buds after 6 weeks'),
                q('Giữ cùng tuổi cây, cùng giờ sáng và cùng lượng nước trên 10 chậu mỗi mức 20 °C với 28 °C mới so chuẩn.', 'Matching age, light, and water across 10 pots at 20 °C vs 10 at 28 °C isolates temperature cleanly.'), true]
            ],
            q('Nhóm dùng 20 chậu cùng tuổi, đặt 10 chậu ở phòng 20 °C và 10 chậu ở phòng 28 °C với cùng giờ sáng và cùng lượng nước, 6 tuần sau đếm số nụ để so công bằng.',
              'Use 20 same-age pots—10 at 20 °C and 10 at 28 °C—with identical light hours and watering, then count buds after 6 weeks.'),
            { svg: figA2, alt: q('Hai khung phòng: bên trái 20 °C xanh dương và bên phải 28 °C cam đều có chậu quỳnh cạnh dấu hỏi.', 'Two room boxes: left 20 °C blue and right 28 °C amber, each with a potted plant beside a question mark.') }),
          {
            id: 'b8hq-a3', type: 'open', kind: 'explain',
            prompt: q('Khuya coi hoa, em nhỏ kéo ghế ra sát lan can ban công, tính leo lên với cái bông quỳnh ở ngoài. Con nói gì và làm gì?',
              'Watching blooms late at night, a young sibling drags a chair to the balcony railing to climb and reach a flower outside. What do you say and do?'),
            figure: { svg: figA3, alt: q('Chậu hoa quỳnh nở trắng đặt cạnh lan can ban công trong đêm tối trước khung dấu hỏi trung tính.', 'Potted white bloom beside a balcony railing at night next to a neutral question mark.') },
            points: [
              q('Giữ em xuống khỏi ghế liền và kéo ghế xa khỏi lan can ban công.', 'Stop them climbing immediately and move the chair away from the railing.'),
              q('Giải thích với tay qua lan can trên cao rất dễ mất đà té xuống dưới.', 'Explain leaning over a high railing can easily cause a dangerous fall.'),
              q('Kêu người lớn xoay chậu hoặc cầm đèn cho em đứng từ bên trong coi.', 'Call an adult to turn the pot or hold a light so they can watch safely inside.')
            ],
            model: q('Khoan em ơi, đứng xuống ngay đừng leo ghế sát lan can! Trời tối mà với tay ra ngoài ban công dễ trượt chân té xuống dưới nguy hiểm lắm. Để mình kéo ghế vô rồi kêu ông ngoại xoay chậu lại, cầm đèn cho hai đứa mình đứng trong này coi rõ nha.',
              'Wait—step down right now and do not climb by the railing! Reaching over a balcony in the dark can easily make you fall. Let us move the chair back and ask Grandpa to turn the pot and shine a light so we can watch safely from inside.'),
            explain: q('Câu trả lời tốt giữ em xuống ngay, giải thích nguy cơ té từ lan can cao, rồi kêu người lớn xoay chậu hoặc rọi đèn cho em coi an toàn từ bên trong.',
              'A strong answer stops the climb immediately, explains the fall hazard over a railing, and calls an adult to turn the pot or hold a light safely inside.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (làm trong phòng với người lớn, sàn dọn trống): cắt 5 ô giấy bằng nhau màu trắng, vàng, đỏ, xanh dương, nâu; dán lên tường; tắt bớt đèn cho phòng mờ; lùi từng bước nhỏ, ghi màu nào mất dạng trước, màu nào còn thấy sau cùng; làm 3 lượt, đổi chỗ các ô mỗi lượt; kẻ bảng; viết 2 câu: màu nào dễ thấy nhất khi phòng tối, và chuyện đó giúp gì cho hoa quỳnh.',
          'At-home task (indoors with an adult, clear floor): cut 5 equal paper squares in white, yellow, red, blue, and brown; tape them on a wall; dim the lights; step back slowly and record which colour fades first and which stays visible last; repeat 3 trials swapping positions; make a table; write 2 sentences on which colour stands out best in the dark and how that helps the queen of the night.')
      },
      review: {
        cards: [
          { id: 'b8hq-r1', front: q('Ở quê gốc Trung Mỹ, loài khách nào thường thụ phấn cho hoa quỳnh và vì sao hoa nở khuya?', 'In its native Central America, what pollinates the queen of the night and why does it bloom late?'),
            back: q('Bướm đêm có vòi dài chỉ đi ăn lúc tối; hoa nở đúng giờ khách tới với cánh trắng, mùi thơm và ống mật dài.', 'Long-tongued night moths feed in the dark; white petals, strong scent, and a long nectar tube match their hours.') },
          { id: 'b8hq-r2', front: q('Trong câu chuyện hoa quỳnh nở đêm, đâu là nhân tố vô sinh và đâu là nhân tố hữu sinh?', 'In the night-blooming story, what are the abiotic and biotic factors?'),
            back: q('Ánh sáng (trời tối) và nhiệt độ mát là nhân tố vô sinh; con bướm đêm ghé thụ phấn là nhân tố hữu sinh.', 'Darkness (light) and cool temperature are abiotic factors; visiting night moths are a biotic factor.') },
          { id: 'b8hq-r3', front: q('Hai con số thật về mùi thơm và kích cỡ bông hoa quỳnh là bao nhiêu?', 'What are two real measured figures for the flower’s scent and bloom length?'),
            back: q('Nghiên cứu ở Trung Quốc đo mùi tăng chừng 200 lần trong 6 giờ; vườn thực vật Singapore ghi bông dài chừng 28 cm.', 'Studies in China measured scent rising ~200 times in 6 hours; Singapore’s guide lists blooms about 28 cm long.') },
          { id: 'b8hq-r4', front: q('Có đúng ánh trăng làm hoa quỳnh nở và hoa thơm để cho người ngửi không?', 'Does moonlight trigger blooming, and is the scent meant for humans?'),
            back: q('Không: đêm không trăng bông vẫn nở khi trời tối và cây đủ sức; mùi thơm là tín hiệu gọi khách mang phấn.', 'No: it blooms on moonless nights too once dark and ready; the fragrance calls pollinators from afar.') },
          { id: 'b8hq-r5', front: q('Cần nhớ quy tắc an toàn nào khi coi hoa quỳnh ban đêm và khi có người té từ trên cao?', 'What safety rule applies when watching night blooms or if someone falls from height?'),
            back: q('Coi hoa khuya thì đi cùng người lớn, mang đèn. Không leo ghế, leo lan can với hoa. Có người té từ trên cao: gọi 115 hoặc 113.', 'View night blooms with an adult and a light. Never climb chairs or railings for flowers. Fall from height: call 115 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
