/* Lesson: b8-sand-bubbler — Dã tràng xe cát: vo cả ngàn viên rồi bỏ đó để làm gì? /
 * The sand bubbler crab: why roll a thousand sand balls and leave them?
 * Mở rộng KHTN 8 — Sinh học: Sinh vật và môi trường (hệ sinh thái, nhân tố vô sinh).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [tóm tắt] hoặc [trích] chỉ đọc phần đã kiểm chứng;
 * các liên kết ngoài không thuộc YouTube được bỏ tiền tố https:// do bộ lọc URL của công cụ):
 * - Bulcao và Hodgson 2012 (doi.org/10.2989/16085914.2012.694354) [tóm tắt]:
 *   dã tràng ra khỏi hang sau khi nước rút; 7 tới 12 viên mỗi phút, mỗi viên nặng trung bình 0,0358 g;
 *   lấy khoảng 25% chất hữu cơ; dùng 60 tới 80% thời gian để ăn.
 * - Seo và Koo 2021 (www.mdpi.com/2071-1050/13/10/5703) [trích]:
 *   cát có nhiều tảo hơn thì làm nhiều viên hơn; dã tràng đảo lớp cát mặt.
 * - Zimmer 1987 (doi.org/10.2307/1938367) [tóm tắt]:
 *   kiếm ăn trong vòng dưới 30 cm quanh hang, đi theo đường toả tia.
 * - Hui và cộng sự 2020 (www.int-res.com/articles/meps2020/654/m654p079.pdf) [trích]:
 *   ăn tảo nhỏ và sinh vật li ti trong cát.
 * - AN TOÀN: RNLI, tổ chức cứu hộ biển của Anh (rnli.org/water-safety/know-the-risks/tides) [trích]:
 *   nước triều lên có thể rất nhanh, phải coi giờ nước lên và để ý hướng nước.
 * - Video tham khảo (kiểm 2027-01-01):
 *   + Kiến thức Tiểu học, https://www.youtube.com/watch?v=Em1_bl4U5X0 [đọc lời thoại, tiếng Việt]
 *   + Deep Marine Scenes, https://www.youtube.com/watch?v=3wH22y-X9Oo [đọc trọn lời thoại, tiếng Anh]
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu trong câu hỏi (c1, c2, p3, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-sand-bubbler/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot;
  var crab = D.crab, burrow = D.burrow, beach = D.beach, specks = D.specks;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', BROWN = '#92400e',
    DARK_BROWN = '#78350f', SAND = '#fef3c7', BALL = '#d97706', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155', WATER = '#60a5fa';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (viên|giờ|phút|cm|g|lần|con|ô|ngày|đêm|người|tuần|tháng|câu|mét)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (balls?|hours?|h|min|minutes?|cm|g|times?|crabs?|plots?|days?|nights?|people|weeks?|months?|cases?|m)(?![a-z²³])/g, '$1\u00a0$2');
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
    beach(14, 14, 218, 160, 26) +
    burrow(122, 108, 8) + crab(122, 108, 0.9) +
    rect(246, 32, 138, 124, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 106, '?', RED, 40) +
    lab(200, 210, 'sao vo cát rồi bỏ đó?', 'why roll balls and leave?', BLUE),
    246
  );

  var figSift = card(
    beach(14, 14, 372, 142, 0) +
    specks([[48, 66], [62, 82], [54, 106], [76, 94]]) +
    go(94, 86, 132, 86, GREEN, 3.5) +
    crab(182, 88, 1.4, 'mouth') +
    go(234, 86, 272, 86, AMBER, 3.5) +
    dot(304, 72, 7, BALL, BROWN, 1.5) + dot(328, 86, 7, BALL, BROWN, 1.5) +
    dot(306, 102, 7, BALL, BROWN, 1.5) + dot(336, 104, 7, BALL, BROWN, 1.5) +
    lab(200, 192, 'lọc vụn ăn, bỏ viên cát', 'sift food, drop sand balls', BROWN),
    226
  );

  var figTide = card(
    beach(14, 14, 174, 142, 22) + burrow(100, 104, 6) + crab(100, 104, 0.85) +
    beach(212, 14, 174, 142, 94) + dot(298, 132, 8, DARK_BROWN) +
    lab(100, 192, 'rút: ra ăn', 'low: feed', GREEN) +
    lab(298, 192, 'lên: vô hang', 'high: hide', BLUE),
    226
  );

  var figRealNum = card(
    lab(200, 26, 'Hai số thật (Bulcao 2012)', 'Two real numbers (Bulcao)', INK) +
    rect(4, 62, 392, 58, '#fff7ed', AMBER, 2, 10) +
    lab(200, 86, '7–12 viên cát mỗi phút', '7–12 sand balls per min', BROWN) +
    rect(4, 132, 392, 58, '#f0fdf4', GREEN, 2, 10) +
    lab(200, 154, 'Lấy ~25% chất hữu cơ', 'Takes ~25% organic food', GREEN),
    208
  );

  var figSummary = card(
    beach(16, 18, 168, 108, 0) + crab(82, 74, 1.05) + specks([[132, 58], [148, 72]]) + dot(140, 96, 6, BALL) +
    beach(216, 18, 168, 108, 30) + burrow(300, 88, 6) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(102, 168, 'lọc vụn ăn', 'sifts food', GREEN) +
    lab(298, 168, 'theo triều', 'by tide', BLUE) +
    lab(102, 228, '7–12 / phút', '7–12 / min', BROWN) +
    lab(298, 228, 'lên: vô bờ', 'tide: shore', RED),
    274
  );

  var figC1 = card(
    beach(16, 20, 214, 146, 0) +
    '<circle cx="122" cy="94" r="52" fill="none" stroke="' + BLUE + '" stroke-width="2" stroke-dasharray="6 4"/>' +
    burrow(122, 94, 6) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'sao chỉ trong vòng 30 cm?', 'why stay within 30 cm?', BLUE),
    246
  );

  var figC2 = card(
    beach(16, 20, 214, 146, 0) +
    rect(34, 42, 76, 100, '#fef9c3', BROWN, 2, 6) + burrow(72, 92, 5) +
    rect(134, 42, 76, 100, '#f8fafc', LINE, 2, 6, ' stroke-dasharray="5 3"') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'kiểm cách nào chắc nhất?', 'which test is clearest?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    beach(30, 74, 186, 76, 0) + crab(78, 112, 0.9) + specks([[134, 102], [156, 118], [178, 106]]) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'con nào ăn giống dã tràng?', 'which eats like the crab?', BLUE),
    246
  );

  var figP2 = card(
    beach(16, 20, 214, 146, 0) +
    burrow(80, 92, 8) + burrow(166, 98, 8) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Mai nhầm ở đâu?', 'where is Mai wrong?', RED),
    246
  );

  var figP3 = card(
    beach(16, 20, 214, 146, 0) +
    rect(24, 96, 198, 62, '#fde68a', BROWN, 1.5, 4) +
    rect(24, 46, 198, 50, '#ffffff', SLATE, 2, 4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'đổ cát rửa sạch thì sao?', 'what if clean sand added?', RED),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#fff7ed', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 38, '10 viên/phút', '10 balls/min', BROWN) +
    rect(206, 14, 186, 64, '#eff6ff', BLUE, 2, 10, ' class="p4-tile"') +
    lab(299, 38, '3 giờ × 50%', '3 h × 50%', BLUE) +
    rect(8, 88, 186, 64, '#f0fdf4', GREEN, 2, 10, ' class="p4-tile"') +
    lab(101, 112, '0,04 g/viên', '0.04 g/ball', GREEN) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 130, '?', RED, 30) +
    lab(200, 198, 'sàng bao nhiêu gam cát?', 'how many grams sifted?', RED),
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
      ['A', '6', '80'],
      ['B', '2', '5'],
      ['C', '5', '10'],
      ['D', '3', '40']
    ];
    var s = lab(52, 28, 'Bãi', 'Beach', INK) +
      lab(176, 28, 'Lộ (giờ)', 'Dry (h)', BLUE) +
      lab(314, 28, 'Người/giờ', 'People/h', RED) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-beach="' + r[0] + '" data-hours="' + r[1] + '" data-people="' + r[2] + '"') +
        same(52, y0 + 37, r[0], INK) +
        same(176, y0 + 37, r[1], INK) +
        same(314, y0 + 37, r[2], INK);
    });
    return card(s + lab(200, 340, 'chọn bãi nào coi dã tràng?', 'which beach to watch?', BLUE), 380);
  })();

  var figA1 = card(
    beach(16, 20, 214, 146, 0) +
    burrow(66, 76, 5) + burrow(68, 128, 5) +
    path('M123,28 V158', SLATE, 2, 'none', ' stroke-dasharray="5 4"') +
    path('M146,44 V142 M168,44 V142 M190,44 V142', '#94a3b8', 3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    beach(16, 20, 104, 146, 0) + dot(68, 54, 14, '#fde047', AMBER, 2) + burrow(68, 118, 4) +
    rect(126, 20, 104, 146, '#1e293b', LINE, 2, 8) +
    path('M186,44 A14,14 0 1 1 172,62 A10,10 0 1 0 186,44 Z', '#fef08a', 1.5, '#fef08a') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so ngày và đêm thế nào?', 'how compare day vs night?', BLUE),
    246
  );

  var figA3 = card(
    rect(20, 24, 210, 138, '#f8fafc', LINE, 2, 10) +
    /* Chỉ vẽ chai nhựa rỗng và bãi cát trung tính, không vẽ tay bắt cua */
    rect(60, 62, 40, 74, '#e2e8f0', SLATE, 2, 8) + rect(70, 50, 20, 12, '#cbd5e1', SLATE, 2, 3) +
    beach(124, 96, 90, 48, 0) + burrow(168, 120, 5) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 198, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    238
  );

  var altSift = q('Vụn thức ăn xanh lá đi vào miệng dã tràng màu cát nâu và các viên cát vàng nâu bỏ lại phía sau.',
    'Green food specks entering a sand-brown crab mouth with yellow-brown sand balls dropped behind.');
  var altTide = q('Hai khung bãi biển: bên trái nước rút, dã tràng ra ăn quanh hang; bên phải nước biển xanh dâng lên, cua ở trong hang.',
    'Two beach panels: left low tide with crab feeding around its burrow; right high tide covering the burrow.');
  var altReal = q('Hai khung số thật từ Bulcao 2012: 7 tới 12 viên cát mỗi phút và lấy khoảng 25 phần trăm chất hữu cơ.',
    'Two real-data boxes from Bulcao 2012: 7 to 12 sand balls per minute and about 25 percent organic matter.');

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
    id: 'b8-sand-bubbler',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Hệ sinh thái: dã tràng vo cả ngàn viên cát rồi bỏ lại trên bãi để làm gì?',
      'An Ecosystem extension: why do sand bubbler crabs roll a thousand sand balls and leave them?'),
    terms: [
      q('sinh vật tiêu thụ', 'consumer'),
      q('chất hữu cơ', 'organic matter'),
      q('lưới thức ăn', 'food web'),
      q('nhân tố vô sinh', 'abiotic factor'),
      q('thích nghi', 'adaptation'),
      q('hệ sinh thái', 'ecosystem'),
      q('quần thể', 'population')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Kiến thức Tiểu học', verified: '2027-01-01',
        title: q('Tại sao dã tràng lại xe cát?', 'Why does the sand bubbler crab roll sand? (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=Em1_bl4U5X0' },
      { kind: 'video', lang: 'en', source: 'Deep Marine Scenes', verified: '2027-01-01',
        title: q('Chuyện về con dã tràng (tiếng Anh)', 'Facts: the sand bubbler crab'),
        url: 'https://www.youtube.com/watch?v=3wH22y-X9Oo' }
    ],
    steps: {
      hook: {
        scenario: q('Sáng sớm nước ròng, con ra bãi biển thấy đầy viên cát nhỏ hơn hạt đậu, xếp thành hàng toả như hoa quanh một cái lỗ. Ngồi yên chút, mấy con cua bé bằng móng tay chui ra làm không nghỉ. Chiều nước lên, viên cát tan hết. Người ta hay nói: dã tràng xe cát biển Đông, nhọc lòng mà chẳng nên công cán gì.',
          'At dawn low tide, tiny sand balls smaller than peas fan out like petals around a burrow. Sit still and nail-sized crabs emerge, rolling without pause. By afternoon high tide, every ball vanishes. An old saying calls it endless, fruitless work.'),
        prompt: q('Thật ra con dã tràng vo cả ngàn viên cát rồi bỏ đó để làm gì?',
          'What is the sand bubbler crab really doing when it rolls a thousand sand balls and leaves them?'),
        figure: { svg: figHook, alt: q('Bãi cát vàng nhạt ven dải nước biển xanh dương có dã tràng và các viên cát xếp toả tia quanh hang cạnh dấu hỏi.', 'Pale yellow beach beside blue sea water with a sand bubbler crab and sand balls radiating from its burrow next to a question mark.') },
        options: [
          { text: q('Nó vo viên cát để đắp bờ ngăn sóng biển và xây tổ cao trên mặt bãi', 'It rolls sand balls to build a wall against waves and raise a tall nest on the sand') },
          { text: q('Nó sàng lấy vụn thức ăn giữa hạt cát, viên cát là phần thừa bỏ lại', 'It sifts tiny food out of the sand, leaving rolled balls of leftover sand behind') },
          { text: q('Nó gom hạt cát lớn đem cất quanh miệng hang để chiều xuống ăn dần khi đói', 'It gathers large sand grains around its burrow to eat later when hungry') }
        ],
        answer: 1,
        reveal: q('Dã tràng đang ăn. Nó đưa cát mặt lên miệng, lọc lấy vụn xác sinh vật, tảo và sinh vật li ti bám giữa các hạt cát, rồi vo phần cát thừa thành viên bỏ xuống.',
          'The crab is eating. It lifts surface sand to its mouth, filters out tiny organic debris, algae, and microbes, then drops the leftover sand as neat balls.')
      },
      explore: {
        intro: q('Con dã tràng mẫu giả sử ở trò 1 làm 300 viên cát trong một giờ nước ròng. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The supposed sand bubbler crab in game 1 rolls 300 sand balls in one hour of low tide. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'b8-sand-bubbler/lab',
        tasks: [
          { id: 'b8tt-t1', auto: true, text: q('Mở Một giờ làm được mấy viên? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How many balls in one hour? Get 4 cases right on the first guess.') },
          { id: 'b8tt-t2', auto: true, text: q('Mở Phần nào đang làm việc? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which body part is working? Get 4 cases right on the first guess.') },
          { id: 'b8tt-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm số viên cát ít đi, nhiều lên hay giữ nguyên?', 'Answer for yourself, then tick: in game 1, which changes cut, raise, or keep ball counts?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Viên cát là phần thừa sau bữa ăn', 'Sand balls are leftovers after a meal'),
            items: [
              { svg: figSift, alt: altSift,
                text: q('Giữa các hạt cát có **chất hữu cơ**, tảo nhỏ và sinh vật li ti bám quanh.', 'Between sand grains sit **organic matter**, tiny algae, and microscopic life.') },
              { svg: figSift, alt: altSift,
                text: q('Dã tràng kẹp cát lên miệng, trộn nước giữ sẵn để sàng lấy thức ăn, bỏ cát thừa thành viên.', 'The crab lifts sand to its mouth, mixes stored water to sift food, and drops leftover balls.') },
              { svg: figSift, alt: altSift,
                text: q('Nó là **sinh vật tiêu thụ**; trong **lưới thức ăn**, chim ven biển lại ăn dã tràng.', 'It is a **consumer**; in the coastal **food web**, shorebirds feed on these crabs.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Dã tràng vo cát để lấp biển hay xây nhà? Không: viên cát là phần thừa sau khi ăn.', 'Does it roll sand to fill the sea or build a home? No: the balls are leftovers after eating.') },
          {
            type: 'check',
            question: mc('b8tt-c1', 'explain',
              q('Giả sử nhóm con đo 20 cái hang dã tràng, thấy viên cát nào cũng nằm trong vòng 30 cm quanh miệng hang, không con nào đi xa hơn. Vì sao?',
                'Suppose your group measures 20 burrows and finds every sand ball within 30 cm of the hole, with no crab roaming farther. Why?'),
              [
                [q('Ngoài vòng 30 cm quanh miệng hang thì cát khô hơn, không còn vụn thức ăn nào để sàng', 'Beyond 30 cm from the burrow the sand is drier and has no food bits left to sift'),
                  q('Hai hang cách nhau 1 m thì cát ở giữa là ngoài vòng của hang này, có phải trong vòng của hang kia không?', 'If two burrows sit 1 m apart, could sand outside one circle lie inside the other?')],
                [q('Ở gần miệng hang thì khi chim ven biển sà tới, dã tràng rút kịp xuống hang để trốn', 'Staying close to the burrow lets the crab dart safely inside when shorebirds swoop'),
                  q('Kiếm ăn gần miệng hang là cách thích nghi giúp nó rút xuống hang kịp lúc chim săn mồi sà tới.', 'Feeding close to the burrow is an adaptation so the crab can duck inside fast if a bird swoops.'), true],
                [q('Chân của con dã tràng quá ngắn và yếu nên nó không thể bước đi xa hơn 30 cm được', 'A sand bubbler crab’s legs are far too short and weak to walk farther than 30 cm'),
                  q('Khi bị động, nó chạy vèo về hang. Chân yếu có chạy vậy được không?', 'When startled it dashes home. Could weak legs do that?')],
                [q('Đi quá 30 cm thì dã tràng sẽ bị lạc đường vì mắt nó không nhìn thấy miệng hang đâu', 'Going past 30 cm makes the crab get lost because its eyes cannot spot its burrow'),
                  q('Nếu chỉ sợ lạc thì nó đâu cần về mau. Chuyện gì khiến nó phải về thật mau?', 'If getting lost were the only worry, it need not hurry. What makes it rush back?')]
              ],
              q('Dã tràng là mồi của chim ven biển. Kiếm ăn trong vòng 30 cm quanh hang giúp nó kịp rút xuống hang ngay khi chim sà tới.',
                'Shorebirds prey on sand bubbler crabs. Feeding within 30 cm of the burrow lets them dart underground the moment a bird swoops.'),
              { svg: figC1, alt: q('Hang dã tràng và các hàng viên cát nằm gọn trong vòng tròn nét đứt xanh dương cạnh dấu hỏi.', 'Crab burrow and radiating sand balls inside a dashed blue circle next to a question mark.') })
          },
          {
            type: 'chain',
            title: q('Nhịp sống theo nước triều và hai số thật', 'Living by the tide and two real numbers'),
            items: [
              { svg: figTide, alt: altTide,
                text: q('Nước triều là **nhân tố vô sinh**: nước rút thì cua ra ăn, nước lên thì ở trong hang.', 'The tide is an **abiotic factor**: at low tide crabs feed, at high tide they stay inside.') },
              { svg: figTide, alt: altTide,
                text: q('Nhờ **quần thể** dã tràng, lớp cát mặt **hệ sinh thái** được đảo lên và dọn bớt vụn hữu cơ.', 'A crab **population** turns over surface sand and clears organic debris in the **ecosystem**.') },
              { svg: figRealNum, alt: altReal,
                text: q('Theo Bulcao và Hodgson (2012), một loài ở Nam Phi vo 7–12 viên mỗi phút.', 'Bulcao and Hodgson (2012) measured a South African species rolling 7–12 balls per minute.') },
              { svg: figRealNum, alt: altReal,
                text: q('Nó **thích nghi** sàng cát, lấy đi khoảng 25% chất hữu cơ trong phần cát đã lọc.', 'As an **adaptation**, it removes about 25% of organic matter from the sand it sifts.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Viên cát bị nước cuốn mất thì nó làm công cốc? Không: thức ăn đã vô bụng nó rồi.', 'Are its efforts wasted when waves wash balls away? No: the food is already in its stomach.') },
          {
            type: 'check',
            question: mc('b8tt-c2', 'real-world',
              q('Giả sử nhóm khoa học muốn kiểm tra có đúng dã tràng làm mặt cát bớt vụn hữu cơ không. Cách nào chắc nhất?',
                'Suppose scientists want to test whether sand bubbler crabs reduce organic matter on sand. Which test is clearest?'),
              [
                [q('So một bãi biển có nhiều dã tràng với một bãi biển ở xa hoàn toàn không có dã tràng', 'Compare one beach full of sand bubbler crabs with a distant beach that has none at all'),
                  q('Hai bãi khác xa nhau có thể khác sẵn sóng, lượng tảo và độ ẩm cát; so vậy có tách được riêng dã tràng không?', 'Two distant beaches already differ in waves, algae, and sand—can that isolate the crabs?')],
                [q('Chỉ lấy mẫu đo vụn hữu cơ ở 10 ô có dã tràng vào đúng lúc nước triều vừa rút xong', 'Measure organic matter only once in 10 crab plots right after the tide finishes going out'),
                  q('Chỉ đo một lần không có ô đối chứng thì làm sao biết vụn hữu cơ giảm đi nhờ dã tràng?', 'Measuring once with no crab-free control cannot show how much the crabs removed, right?')],
                [q('Đứng trên bờ nhìn màu mặt cát đậm hay nhạt rồi ước lượng chỗ nào có ít vụn hữu cơ hơn', 'Look from shore at whether sand looks darker or lighter to guess where organic matter is lower'),
                  q('Màu cát đậm nhạt còn phụ thuộc độ ẩm ướt; nhìn mắt thường có đo được chính xác lượng vụn hữu cơ không?', 'Sand colour shifts with moisture too—can eyeballing measure organic matter accurately?')],
                [q('Cùng bãi, 10 ô tự nhiên và 10 ô rào lưới xen kẽ, đo trước và sau nước ròng 5 ngày', 'Same beach, 10 open and 10 netted plots alternating, measure before and after low tide 5 days'),
                  q('Đặt xen kẽ ô có và không có dã tràng trên cùng bãi, đo trước–sau trong 5 ngày mới tách rõ tác động của cua.', 'Alternating open and netted plots on the same beach, measured before and after across 5 days, isolates the crabs’ effect.'), true]
              ],
              q('Đặt xen kẽ 10 ô tự nhiên và 10 ô rào lưới chặn dã tràng trên cùng bãi, đo vụn hữu cơ trước và sau nước ròng lặp 5 ngày giữ mọi yếu tố khác như nhau.',
                'Alternating 10 open and 10 netted crab-free plots on one beach, measured before and after low tide for 5 days, keeps all other factors equal.'),
              { svg: figC2, alt: q('Hai ô mẫu trên cùng bãi cát: ô trái có hang dã tràng, ô phải có khung lưới nét đứt, cạnh dấu hỏi.', 'Two plots on the same sandy beach: left with a crab burrow, right with a dashed mesh border, next to a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Ra bãi coi dã tràng phải có người lớn. Thấy nước bắt đầu lên thì vô bờ liền. Mang dép, không đào hang, không thò tay vô hang.',
            'Watch crabs only with an adult. Head ashore once the tide rises. Wear sandals; never dig or poke fingers into burrows.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: dã tràng lọc vụn thức ăn, sống theo nước triều, 7 tới 12 viên mỗi phút, nước lên thì vô bờ.', 'Summary: crab sifts food, follows tide, 7 to 12 balls per minute, head ashore as tide rises.') },
        keyPoints: [
          { svg: figSift, alt: altSift, text: q('Dã tràng sàng cát ăn vụn hữu cơ, bỏ viên cát thừa.', 'Crabs sift sand for organic food and drop leftover balls.') },
          { svg: figSift, alt: altSift, text: q('Nó là sinh vật tiêu thụ, làm mồi cho chim ven biển.', 'It is a consumer and serves as prey for shorebirds.') },
          { svg: figTide, alt: altTide, text: q('Nước rút thì ra ăn, nước lên thì rút về hang.', 'Low tide brings it out to feed; high tide sends it in.') },
          { svg: figRealNum, alt: altReal, text: q('Loài ở Nam Phi vo 7–12 viên/phút, lấy ~25% chất hữu cơ.', 'A South African species rolls 7–12 balls/min, taking ~25% organics.') },
          { svg: figTide, alt: altTide, text: q('Ra bãi có người lớn; thấy nước lên thì vô bờ liền.', 'Go with an adult; head ashore once the tide rises.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Nối bài Hệ sinh thái: sinh vật tiêu thụ ăn vụn hữu cơ trong lưới thức ăn.', 'Links to Ecosystems: a detritus-feeding consumer in the coastal food web.') },
          { lesson: 'b8-environment', note: q('Nối bài Môi trường: nước triều là nhân tố vô sinh điều khiển nhịp sống.', 'Links to Environment: tides are an abiotic factor guiding daily rhythm.') }
        ]
      },
      practice: {
        questions: [
          mc('b8tt-p1', 'connect',
            q('Nối với bài Hệ sinh thái: con nào cũng là sinh vật tiêu thụ ăn vụn hữu cơ lẫn trong chỗ nó ở, giống dã tràng?',
              'Link to Ecosystems: which animal is also a consumer eating organic debris mixed into its habitat, like this crab?'),
            [
              [q('Con trùn đất nuốt đất có lẫn mảnh lá mục rồi thải phần đất thừa ra ngoài', 'An earthworm eats decaying leaf bits in soil and leaves leftover soil'),
                q('Trùn đất cũng là sinh vật tiêu thụ lọc vụn hữu cơ lẫn trong đất và bỏ lại phần đất thừa, giống dã tràng trên cát.', 'Earthworms also consume organic debris mixed in soil and leave leftover grains behind, just like the crab on sand.'), true],
              [q('Con diều hâu bay lượn trên cánh đồng rồi lao xuống bắt chuột đồng còn sống', 'A hawk circles over a field and dives down to catch live field mice'),
                q('Diều hâu là động vật săn mồi ăn thịt con vật khác, có lọc vụn hữu cơ lẫn trong đất cát không?', 'A hawk hunts live prey—does it sift organic debris mixed inside soil or sand?')],
              [q('Cây lúa cắm rễ dưới ruộng bùn rồi tự tổng hợp chất dinh dưỡng nhờ ánh nắng', 'A rice plant roots in muddy fields and makes its own food using sunlight'),
                q('Cây lúa là sinh vật sản xuất tự quang hợp, có phải sinh vật tiêu thụ ăn vụn hữu cơ không?', 'Rice is a producer that photosynthesizes—is it a consumer eating organic debris?')],
              [q('Con bọ rùa bò dọc theo thân cây rau cải để tìm và ăn các con rầy mềm', 'A ladybird crawls along cabbage stems to hunt and eat small aphids'),
                q('Bọ rùa ăn rầy sống trên lá cây, có phải lọc vụn hữu cơ lẫn trong đất hay cát không?', 'A ladybird eats live aphids on leaves—does it sift organic debris from soil or sand?')]
            ],
            q('Trùn đất nuốt đất lẫn vụn lá mục để lấy chất hữu cơ rồi thải phần đất thừa, cùng vai trò sinh vật tiêu thụ ăn vụn hữu cơ như dã tràng.',
              'Earthworms swallow soil mixed with decaying leaf bits for organic food and leave leftover soil behind, filling the same consumer role as the crab.'),
            { svg: figP1, alt: q('Con dã tràng trên nền cát vàng có các chấm xanh lá vụn thức ăn cạnh khung dấu hỏi.', 'Sand bubbler crab on yellow sand with green organic food specks beside a question mark.') }),
          mc('b8tt-p2', 'find-error',
            q('Bạn Mai ra bãi đếm được 2 000 viên cát rồi nói: “Vậy chỗ này có đúng 2 000 con dã tràng.” Bạn Mai nhầm ở đâu?',
              'Mai counts 2 000 sand balls on a beach and says: “There must be 2 000 sand bubbler crabs here.” Where is Mai wrong?'),
            [
              [q('Nhầm vì sóng biển đã cuốn mất một nửa số viên, nên thật ra ở đây có tới 4 000 con', 'Wrong because waves washed half the balls away, so there must really be 4 000 crabs'),
                q('Con đang lấy mỗi viên là một con. Coi lại số thật trong bài: mỗi phút nó làm mấy viên?', 'You are counting one ball as one crab. Check the lesson: how many balls a minute does it make?')],
              [q('Nhầm vì mỗi con dã tràng chỉ vo đúng 2 viên cát mỗi ngày nên chỗ này có 1 000 con', 'Wrong because each crab rolls only 2 balls a day, so there must be 1 000 crabs'),
                q('Coi lại số thật trong bài: mỗi phút nó làm mấy viên? Vậy cả ngày có phải chỉ 2 viên không?', 'Check the real number in the lesson: how many balls a minute? So could it be only 2 a day?')],
              [q('Nhầm vì một con làm ra rất nhiều viên; muốn ước lượng số con thì đếm hang có dấu mới', 'Wrong: one crab makes many balls; to estimate crab numbers, count fresh burrows'),
                q('Một con dã tràng làm cả trăm viên trong một lần nước ròng, nên số viên không bằng số con; đếm hang có dấu mới hợp lí hơn.', 'One crab rolls hundreds of balls per low tide, so counting fresh burrows estimates crab numbers far better.'), true],
              [q('Nhầm vì dã tràng luôn đi theo đàn lớn nên mỗi viên cát là do nhiều con cùng vo chung', 'Wrong because crabs work in teams so several crabs roll each single sand ball together'),
                q('Mỗi con dã tràng tự sàng cát bằng miệng của mình hay nhiều con góp sức vo một hạt bé xíu?', 'Does each tiny crab roll balls with its own mouthparts, or do several share one tiny ball?')]
            ],
            q('Một con dã tràng vo hàng trăm viên cát trong một buổi nước ròng, nên 2 000 viên không thể là 2 000 con. Muốn ước lượng số con thì đếm số hang có dấu mới.',
              'One crab rolls hundreds of balls in a single low tide, so 2 000 balls do not mean 2 000 crabs. Counting fresh burrows gives a much better estimate.'),
            { svg: figP2, alt: q('Hai hang dã tràng trên bãi cát với rất nhiều viên cát xếp toả tia xung quanh cạnh khung dấu hỏi.', 'Two burrows on sandy beach surrounded by dozens of radiating sand balls next to a question mark.') }),
          mc('b8tt-p3', 'what-if',
            q('Giả sử khu du lịch đổ thêm lớp cát mới dày nửa mét, cát rửa sạch không có vụn hữu cơ. Mấy tháng sau dã tràng và chim ăn dã tràng ra sao?',
              'Suppose a resort dumps a half-metre layer of washed clean sand with no organic matter. Months later, what happens to the crabs and shorebirds?'),
            [
              [q('Dã tràng sinh sôi mạnh hơn nhờ cát trắng sạch sẽ, còn chim ven biển kéo tới đông hơn', 'Crabs multiply faster in bright clean sand, drawing even larger flocks of shorebirds'),
                q('Cát rửa sạch không có vụn hữu cơ và tảo nhỏ thì dã tràng lấy gì để ăn mà sinh sôi?', 'If washed sand holds no organic debris or tiny algae, what could the crabs eat to multiply?')],
              [q('Dã tràng thiếu thức ăn nên ít đi hẳn, kéo theo chim ăn dã tràng cũng bớt tới bãi này', 'Crabs lack food and decline sharply, so shorebirds that eat them also visit less'),
                q('Không có vụn hữu cơ thì dã tràng thiếu thức ăn nên giảm số lượng, làm mắt xích chim ven biển cũng giảm theo.', 'Without organic food, crab numbers drop, and shorebirds higher in the food web visit less too.'), true],
              [q('Dã tràng chuyển sang ăn thẳng hạt cát sạch để sống, nên cả cua và chim đều không đổi', 'Crabs switch to eating plain clean sand grains instead, so crabs and birds stay unchanged'),
                q('Hạt cát là phần thừa dã tràng bỏ lại; cua có tiêu hoá được hạt cát không có chất hữu cơ không?', 'Sand grains are the leftovers crabs discard—can crabs digest plain mineral sand without organic matter?')],
              [q('Dã tràng bỏ đi hết nhưng chim ven biển lại tới đông hơn vì mặt bãi cát thoáng đẹp hơn', 'Crabs all vanish, yet shorebirds gather in larger numbers because the beach looks neater'),
                q('Chim ven biển tới bãi đó để săn dã tràng; khi con mồi biến mất thì chim có ở lại đông hơn không?', 'Shorebirds visit that beach to hunt crabs—would more birds stay when their prey disappears?')]
            ],
            q('Cát rửa sạch không có vụn hữu cơ khiến dã tràng thiếu thức ăn nên quần thể giảm mạnh. Trong lưới thức ăn, thiếu con mồi thì chim ven biển cũng bớt tới.',
              'Washed sand lacks organic matter, starving the crab population so it declines. Higher in the food web, fewer crabs mean fewer visiting shorebirds.'),
            { svg: figP3, alt: q('Lớp cát trắng rửa sạch phủ dày lên trên lớp cát vàng cũ cạnh khung dấu hỏi.', 'Thick white layer of washed sand dumped over the original yellow sand beside a question mark.') }),
          {
            id: 'b8tt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một con dã tràng làm 10 viên mỗi phút, nước ròng 3 giờ nhưng nó chỉ ăn trong 50% thời gian đó, mỗi viên nặng 0,04 g. Nó đã sàng bao nhiêu gam cát?',
              'Suppose a crab rolls 10 balls per minute during a 3 h low tide, feeds for 50% of that time, and each ball weighs 0.04 g. How many grams of sand did it sift?'),
            figure: { svg: figP4, alt: q('Ba ô số liệu: 10 viên mỗi phút; 3 giờ nhân 50 phần trăm; 0,04 gam mỗi viên; và ô dấu hỏi gam cát.', 'Three data tiles: 10 balls per minute; 3 hours times 50 percent; 0.04 g per ball; plus a question mark for grams.') },
            answer: 36, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 72, feedback: q('Con tính cho cả 3 giờ. Đề nói nó ăn suốt 3 giờ không?', 'You counted all 3 hours. Does the question say it feeds the whole time?') },
              { value: 900, feedback: q('Con đếm được số viên rồi. Đề hỏi số viên hay hỏi số gam?', 'You have found the number of balls. Does the question ask for balls or grams?') },
              { value: 0.6, feedback: q('Coi lại đơn vị thời gian: 10 viên là trong một phút hay một giờ?', 'Check the time units: is it 10 balls per minute or per hour?') }
            ],
            wrongFeedback: q('Chưa đúng. Con thử đi từng bước: nó ăn mấy phút, làm mấy viên, rồi nặng mấy gam?', 'Not yet. Try step by step: how many minutes of feeding, how many balls, then how many grams?'),
            hint: q('Con thử tính cho một phút trước: một phút nó sàng được mấy gam cát? Rồi nó ăn trong mấy phút?', 'Try one minute first: how many grams does it sift in a minute? Then how many minutes does it feed?'),
            explain: q('Đổi 3 giờ = 180 phút; thời gian ăn là 180 × 50% = 90 phút. Số viên cát là 90 × 10 = 900 viên; khối lượng cát sàng được là 900 × 0,04 = 36 g.',
              '3 hours = 180 minutes; feeding time is 180 × 50% = 90 minutes. That makes 90 × 10 = 900 balls, weighing 900 × 0.04 = 36 g.')
          },
          {
            id: 'b8tt-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng hoạt động của dã tràng trong một lần nước ròng theo đúng thứ tự.',
              'Put these 5 stages of a sand bubbler crab during one low tide in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Nước rút, mặt cát lộ ra', 'Tide goes out, sand emerges') },
              { text: q('Dã tràng chui khỏi hang', 'The crab leaves its burrow') },
              { text: q('Đưa cát lên miệng tách thức ăn', 'Lifts sand to mouth to sift food') },
              { text: q('Vo cát thừa thành viên bỏ lại', 'Rolls leftover sand into balls') },
              { text: q('Nước lên, rút về hang', 'Tide rises, crab retreats inside') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Khi nước rút để lộ mặt cát, dã tràng chui khỏi hang, đưa cát lên miệng tách thức ăn, vo cát thừa thành viên bỏ lại, rồi nước lên thì rút về hang.',
              'As the tide recedes to expose sand, the crab leaves its burrow, lifts sand to sift food, drops leftover balls, and retreats inside when the tide rises.')
          },
          mc('b8tt-p6', 'real-world',
            q('Bảng bốn bãi giả sử (lộ 2 tới 6 giờ, 5 tới 80 người): nhóm muốn chọn bãi coi dã tràng lộ ít nhất 4 giờ và không quá 20 người mỗi giờ. Chọn bãi nào?',
              'Four supposed beaches (exposed 2 to 6 h, 5 to 80 people): your group needs at least 4 h exposed and at most 20 people per hour. Which beach?'),
            [
              [q('Bãi A, vì mặt cát lộ ra tới 6 giờ mỗi ngày là lâu nhất trong cả bốn bãi', 'Beach A, because 6 h of exposed sand each day is the longest window of all four'),
                q('Bãi A lộ 6 giờ là đủ lâu. Còn 80 người mỗi giờ thì có quá mức 20 không?', 'Beach A is exposed 6 hours, long enough. But is 80 people an hour over the limit of 20?')],
              [q('Bãi B, vì chỉ có 5 người đi qua mỗi giờ là yên tĩnh nhất trong cả bốn bãi', 'Beach B, because only 5 people per hour makes it the quietest of all four beaches'),
                q('Bãi B vắng người rồi. Còn lộ 2 giờ thì đã đủ 4 giờ chưa?', 'Beach B is quiet enough. But do 2 hours reach the 4 hours needed?')],
              [q('Bãi C, vì mặt cát lộ 5 giờ và chỉ 10 người mỗi giờ, đạt đúng cả hai điều kiện', 'Beach C, because 5 h exposed and 10 people per hour both meet the group’s limits'),
                q('Bãi C đạt cả hai: lộ 5 giờ là hơn 4 giờ, và 10 người mỗi giờ không quá 20.', 'Beach C meets both: 5 hours is more than 4, and 10 people an hour is within 20.'), true],
              [q('Bãi D, vì số giờ lộ 3 giờ và 40 người mỗi giờ nằm ở mức trung bình cả bảng', 'Beach D, because 3 h exposed and 40 people per hour sit right in the middle range'),
                q('Bãi D lộ 3 giờ và có 40 người mỗi giờ. Con so từng số với hai mức nhóm đặt ra xem?', 'Beach D has 3 hours and 40 people an hour. Can you check each number against the two limits?')]
            ],
            q('Bãi A quá đông người (80 > 20), bãi B lộ quá ngắn (2 < 4 giờ), bãi D trượt cả hai. Chỉ bãi C (5 giờ; 10 người/giờ) đạt cả hai điều kiện.',
              'Beach A is too crowded (80 > 20), Beach B is exposed too briefly (2 < 4 h), and Beach D misses both. Only Beach C (5 h; 10 people/h) passes both.'),
            { svg: figP6, alt: q('Bảng bốn bãi biển giả sử A, B, C, D với hai cột số giờ mặt cát lộ mỗi ngày và số người đi qua mỗi giờ.', 'Table of four supposed beaches A, B, C, D showing exposed hours per day and people per hour.') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử về kiểm tra dã tràng ngoài bãi biển, cùng một tình huống thực tế lúc đi chơi.',
          'Two supposed beach-field investigations of sand bubbler crabs, plus one real-life shore moment.'),
        questions: [
          mc('b8tt-a1', 'real-world',
            q('Giả sử hai đoạn bãi sát nhau, cùng loại cát; đoạn trái đầy hang, đoạn phải gần như không có, sáng nào xe cào rác cũng chạy qua đoạn phải. Nghi gì và kiểm sao?',
              'Suppose two adjacent stretches share the same sand; the left is full of burrows, the right almost empty where a rake truck drives every morning. Suspect what and test how?'),
            [
              [q('Nghi xe cào làm sập hang; ban quản lí cho xe né nửa đoạn phải 4 tuần, nửa kia vẫn cào, mỗi tuần đếm hang trong 10 ô mỗi nửa', 'Suspect raking collapses burrows; skip raking half the right side 4 weeks, rake the rest, count 10 plots weekly'),
                q('Cho xe né một nửa và giữ cào nửa kia trong 4 tuần, đếm hang 10 ô mỗi bên mỗi tuần kiểm chứng trực tiếp tác động của xe cào.', 'Skipping raking on one half while raking the other for 4 weeks and counting 10 plots weekly isolates the truck’s impact cleanly.'), true],
              [q('Nghi nước đoạn phải mặn hơn; ban quản lí đo độ mặn ở cả hai đoạn một buổi sáng rồi kết luận liền, không đếm hang', 'Suspect saltier water on the right; managers measure salt at both stretches one morning, then decide without counting burrows'),
                q('Hai đoạn sát nhau thì nước có khác nhau nhiều không? Đo một buổi mà không đếm hang thì biết gì về dã tràng?', 'Would water differ much between neighbouring stretches? Without counting burrows, what do you learn about the crabs?')],
              [q('Nghi cát đoạn phải nóng hơn; cô giáo đo nhiệt độ cát hai đoạn một lần lúc trưa rồi chọn đoạn nóng làm nguyên nhân', 'Suspect hotter sand on the right; the teacher measures both stretches once at noon and blames the hotter one'),
                q('Đề cho hai đoạn cùng loại cát. Đo một lần lúc trưa có đủ để kết luận không?', 'Both stretches have the same sand. Is one noon reading enough to decide?')],
              [q('Nghi đoạn phải nhiều chim ăn cua hơn; nhóm con đếm chim ở đoạn phải một buổi sáng rồi kết luận, không coi đoạn trái', 'Suspect more crab-eating birds on the right; count birds there one morning and decide, without checking the left'),
                q('Chỉ đếm một bên thì lấy gì để so? Đề cho hai đoạn khác nhau ở chuyện nào xảy ra mỗi sáng?', 'Counting one side only, what do you compare with? What happens every morning on just one stretch?')]
            ],
            q('Nghi xe cào rác làm sập hang và xáo mặt cát. Ban quản lí cho xe né nửa đoạn phải trong 4 tuần, nửa kia vẫn cào như cũ, mỗi tuần đếm hang trong 10 ô ở mỗi nửa để so sánh.',
              'Suspect the rake truck collapses burrows. Staff skip raking half of the right stretch for 4 weeks while raking the other half, counting burrows in 10 plots per half each week.'),
            { svg: figA1, alt: q('Bãi cát chia đôi bằng vạch nét đứt: bên trái có nhiều hang dã tràng, bên phải có vệt cào song song cạnh dấu hỏi.', 'Beach split by a dashed line: left full of burrows, right with parallel rake tracks beside a question mark.') }),
          mc('b8tt-a2', 'real-world',
            q('Giả sử lớp con muốn biết dã tràng ra ăn lúc nước ròng ban ngày hay ban đêm nhiều hơn. So sao cho công bằng?',
              'Suppose your class wants to know whether more crabs feed during daytime or nighttime low tides. How compare fairly?'),
            [
              [q('Cô giáo đặt máy chụp 5 ô trong 1 đêm trời mưa to rồi so với 5 ô đó trong 1 ngày nắng ráo', 'The teacher films 5 plots on 1 stormy night, then compares the same 5 plots on 1 dry sunny day'),
                q('Đêm mưa với ngày nắng khác nhau mấy thứ? Một đêm với một ngày thì có chắc không?', 'How many things differ between a stormy night and a sunny day? Is one of each enough to be sure?')],
              [q('Đếm số con ở 5 ô bãi A lúc nước ròng ban ngày rồi so với 5 ô bãi B lúc nước ròng ban đêm', 'Count crabs in 5 plots at Beach A during a day low tide and compare with 5 plots at Beach B at night'),
                q('So hai bãi biển khác nhau thì khác sẵn mật độ cua; yếu tố nào phải giữ giống hệt nhau?', 'Comparing two different beaches mixes in different crab populations—what must stay identical?')],
              [q('Chụp hình 5 ô lúc nước vừa rút vào ban ngày, còn ban đêm thì chụp lúc nước đã gần dâng lên lại', 'Photograph 5 plots right after low tide starts by day, but just before high tide returns at night'),
                q('Chụp lệch thời điểm sau khi nước rút làm khác thời gian cua ra ăn; cần giữ thời điểm nào giống nhau?', 'Sampling at different stages of low tide skews activity—which timing must stay identical?')],
              [q('Cô giáo đặt máy chụp ở cùng 5 ô, đúng 1 giờ sau nước rút, 6 ngày và 6 đêm liền nhau, đếm số con', 'Teacher sets cameras at the same 5 plots, 1 h after low tide, for 6 days and 6 nights in a row, counting crabs'),
                q('Cô giáo dùng máy chụp tự động ở cùng 5 ô, cùng mốc 1 giờ sau nước rút qua 6 ngày và 6 đêm vừa an toàn vừa công bằng.', 'Having the teacher set cameras at the same 5 plots, 1 h after low tide across 6 days and 6 nights, is both safe and fair.'), true]
            ],
            q('Cô giáo đặt máy chụp hình cố định ở cùng 5 ô, cùng thời điểm 1 giờ sau khi nước rút suốt 6 ngày và 6 đêm liền nhau rồi đếm số con trong hình—vừa an toàn vừa công bằng.',
              'The teacher places cameras at the same 5 plots, 1 h after low tide across 6 consecutive days and 6 nights, then counts crabs in the photos—both safe and fair.'),
            { svg: figA2, alt: q('Hai khung bãi biển: bên trái ban ngày có mặt trời và hang, bên phải ban đêm có trăng khuyết, cạnh dấu hỏi.', 'Two beach panels: left daytime with sun and burrow, right nighttime with crescent moon, beside a question mark.') }),
          {
            id: 'b8tt-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ bắt ba con dã tràng bỏ vô chai nhựa, đòi đem về thành phố nuôi. Con nói gì và làm gì?',
              'A young sibling puts three sand bubbler crabs into a plastic bottle to bring home as pets. What do you say and do?'),
            figure: { svg: figA3, alt: q('Chiếc chai nhựa rỗng đặt cạnh một góc bãi cát có hang dã tràng trung tính và khung dấu hỏi.', 'Empty plastic bottle beside a neutral sandy beach burrow and a question mark.') },
            points: [
              q('Kêu em thả nhẹ ba con dã tràng lại đúng chỗ cát ẩm gần hang.', 'Ask them to gently release the three crabs near their damp burrows.'),
              q('Giải thích nó cần cát ướt có vụn thức ăn và nước triều, ở trong chai sẽ chết.', 'Explain they need wet food-rich sand and tides, and will die in a bottle.'),
              q('Rủ em ngồi yên xa một chút cùng coi chúng vo cát hoặc chụp hình kỉ niệm.', 'Invite them to sit quietly nearby to watch them roll sand or take photos.')
            ],
            model: q('Mình thả nhẹ ba con dã tràng lại chỗ cát ẩm gần hang đi em! Nó cần cát ướt có vụn thức ăn và nhịp nước triều ngoài biển, bỏ vô chai đem về thành phố là nó chết liền. Tụi mình ngồi yên xa một chút coi nó vo cát rồi chụp hình nha.',
              'Let us gently release the three crabs back on the damp sand near their burrows! They need wet food-rich sand and ocean tides, and will die in a bottle at home. Let us sit quietly nearby to watch them roll sand and take photos instead.'),
            explain: q('Câu trả lời tốt kêu em thả nhẹ cua lại chỗ cát ẩm gần hang, giải thích vì sao ở trong chai sẽ chết, rồi rủ em ngồi yên coi hoặc chụp hình.',
              'A strong answer asks the child to release the crabs near their damp burrows, explains why they cannot survive in a bottle, and suggests quietly watching or taking photos.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (làm trên bàn, lót báo): trộn 1 chén cát khô sạch với 20 hạt gạo nhuộm màu thực phẩm hay 20 mẩu giấy màu nhỏ; đổ ra khay; dùng muỗng nhỏ xúc từng muỗng, nhặt lấy mẩu màu, gom phần cát còn lại thành từng đống; bấm giờ 5 phút, đếm số mẩu tìm được và số đống cát; làm 3 lượt, kẻ bảng; rửa tay; viết 2 câu: đống cát giống thứ gì của dã tràng, và vì sao nó phải làm nhiều viên tới vậy.',
          'At-home task (on a newspaper-lined table): mix 1 cup clean dry sand with 20 food-dyed rice grains or 20 tiny coloured paper bits; spread on a tray; scoop spoonfuls, pick out coloured bits, and pile leftover sand into small mounds; time 5 min, count bits found and sand mounds; do 3 rounds in a table; wash hands; write 2 sentences on what the mounds match on a crab beach and why it must roll so many balls.')
      },
      review: {
        cards: [
          { id: 'b8tt-r1', front: q('Viên cát tròn quanh hang dã tràng thật ra là gì?', 'What are the tiny round sand balls around a sand bubbler crab’s burrow?'),
            back: q('Là phần cát thừa dã tràng vo lại và bỏ xuống sau khi đã sàng lấy vụn hữu cơ và tảo nhỏ để ăn.', 'Leftover sand rolled and dropped after the crab sifts out organic debris and tiny algae to eat.') },
          { id: 'b8tt-r2', front: q('Dã tràng đóng vai trò gì trong lưới thức ăn ven biển?', 'What role does the sand bubbler crab play in the coastal food web?'),
            back: q('Nó là sinh vật tiêu thụ ăn vụn hữu cơ và tảo nhỏ, đồng thời là thức ăn của chim ven biển.', 'It is a consumer eating organic debris and tiny algae, and in turn is prey for shorebirds.') },
          { id: 'b8tt-r3', front: q('Nhân tố vô sinh nào điều khiển nhịp ăn và trốn hang của dã tràng?', 'Which abiotic factor guides the crab’s feeding and hiding rhythm?'),
            back: q('Nước triều: khi nước rút thì dã tràng ra khỏi hang ăn, khi nước lên thì rút về trong hang.', 'The tide: low tide brings the crab out to feed, and high tide sends it back inside its burrow.') },
          { id: 'b8tt-r4', front: q('Hai con số thật từ nghiên cứu của Bulcao và Hodgson (2012) về dã tràng ở Nam Phi là gì?', 'What are two real numbers from Bulcao and Hodgson (2012) on South African sand bubbler crabs?'),
            back: q('Nó làm 7–12 viên cát mỗi phút và lấy đi khoảng 25% chất hữu cơ trong phần cát đã sàng.', 'It rolls 7–12 sand balls per minute and removes about 25% of organic matter from the sand it sifts.') },
          { id: 'b8tt-r5', front: q('Cần nhớ quy tắc an toàn nào khi ra bãi biển coi dã tràng?', 'What safety rule should you follow when watching sand bubbler crabs on a beach?'),
            back: q('Phải có người lớn đi cùng, thấy nước bắt đầu lên thì vô bờ liền; mang dép, không đào hang, không thò tay vô hang.', 'Go with an adult, head ashore as soon as the tide rises, wear sandals, and never dig or poke into burrows.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
