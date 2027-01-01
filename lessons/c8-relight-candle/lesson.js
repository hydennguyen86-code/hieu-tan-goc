/* Lesson: c8-relight-candle — Nến sinh nhật thổi hoài không tắt: lửa ở đâu ra nữa? /
 * The candle that will not stay out: where does the new flame come from?
 * Mở rộng KHTN 8 — Hoá học: Phản ứng hoá học.
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng;
 * các liên kết ngoài không thuộc YouTube bị bộ lọc URL chặn nên chỉ ghi tên/miền tài liệu):
 * - C&EN, Hội Hoá học Mỹ (cen.acs.org/articles/88/i32/Trick-Candles.html) [trích]:
 *   bột magnesium trong bấc bén ở khoảng 430 °C; tàn đỏ mồi magnesium, magnesium mồi hơi sáp; sáp che phần magnesium bên dưới;
 *   nhôm và sắt cần nóng hơn; vứt vô thùng rác có thể gây cháy, nên nhúng nước.
 * - ThoughtCo (thoughtco.com/how-do-trick-birthday-candles-work-607885) [trích]:
 *   tàn đỏ đủ nóng làm sáp hoá hơi nhưng không đủ làm hơi sáp bốc cháy; sáp lỏng ngăn magnesium gặp oxygen và giữ mát.
 * - HowStuffWorks (science.howstuffworks.com/innovation/science-questions/question420.htm) [trích]: cùng cách giải thích.
 * - AN TOÀN: Bộ Y tế Canada (canada.ca/en/health-canada/services/healthy-living/your-health/products/candle-safety.html) [trích]:
 *   cấm bán nến tự bén lại từ 1977; để nến xa đồ dễ cháy, xa tầm tay trẻ em, luôn có người trông.
 * - AN TOÀN: Cảnh báo 17/12/2025 (recalls-rappels.canada.ca/en/alert-recall/health-canada-warns-relight-candles-previously-available-amazonca-pose-fire-hazard) [trích]:
 *   nến có thể cháy lại sau khi đã bỏ đi.
 * - Video tham khảo (kiểm 2027-01-01):
 *   + Kết Nối Tri Thức, https://www.youtube.com/watch?v=PyrJ7by0hFc [đọc trọn lời thoại, tiếng Việt]
 *   + Today I Found Out, https://www.youtube.com/watch?v=p-STJAqjuJQ [đọc lời thoại, tiếng Anh]
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu trong câu hỏi (c1, c2, p3, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-relight-candle/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot;
  var candle = D.candle, mgSpeck = D.mgSpeck, ember = D.ember, waxVapor = D.waxVapor, spark = D.spark, flame = D.flame;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', BROWN = '#92400e',
    RED = '#dc2626', AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    PINK = '#fbcfe8', PINK_S = '#db2777';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|mm|giây|phút|lần|cây|hộp|câu|°C)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (g|mm|s|sec|min|minutes?|times?|relights?|candles?|boxes?|cases?|°C)(?![a-z²³])/g, '$1\u00a0$2');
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
    candle(66, 160, 74, PINK, PINK_S) + ember(66, 70) + waxVapor(66, 62) +
    go(92, 102, 118, 102, RED, 3) +
    candle(146, 160, 74, PINK, PINK_S) + spark(146, 66) + flame(146, 62, 0.9) +
    rect(246, 32, 138, 124, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 106, '?', RED, 40) +
    lab(200, 210, 'thổi tắt rồi lửa ở đâu ra?', 'blown out—why a new flame?', BLUE),
    246
  );

  var figWax = card(
    rect(14, 14, 372, 142, '#eff6ff', BLUE, 2, 10) +
    candle(118, 146, 74, PINK, PINK_S) + flame(118, 56, 1.05) +
    go(152, 84, 224, 84, BLUE, 3) +
    candle(278, 146, 74, PINK, PINK_S) + ember(278, 56) + waxVapor(278, 50) +
    lab(200, 192, 'hơi sáp cháy, tắt còn tàn đỏ', 'wax vapour burns, ember stays', BLUE),
    226
  );

  var figMg = card(
    rect(14, 14, 372, 142, '#fff7ed', AMBER, 2, 10) +
    candle(94, 146, 74, PINK, PINK_S) + ember(94, 56) + mgSpeck(94, 64) +
    go(124, 84, 174, 84, RED, 3) +
    candle(204, 146, 74, PINK, PINK_S) + spark(204, 56) +
    go(234, 84, 282, 84, AMBER, 3) +
    candle(312, 146, 74, PINK, PINK_S) + flame(312, 56, 1.05) +
    lab(200, 192, 'tàn đỏ mồi Mg, bùng lửa', 'ember lights Mg, flame back', AMBER),
    226
  );

  var figRealNum = card(
    lab(200, 26, 'Hai số thật (C&EN, Canada)', 'Two real numbers (C&EN, Canada)', INK) +
    rect(4, 62, 392, 58, '#fff7ed', AMBER, 2, 10) +
    lab(200, 86, 'Bột Mg bén ở khoảng 430 °C', 'Mg powder lights near 430 °C', AMBER) +
    rect(4, 132, 392, 58, '#fef2f2', RED, 2, 10) +
    lab(200, 154, 'Canada cấm bán từ năm 1977', 'Canada banned sale in 1977', RED),
    208
  );

  var figSummary = card(
    rect(16, 18, 168, 108, '#eff6ff', BLUE, 2, 10) +
    candle(72, 118, 56, PINK, PINK_S) + ember(72, 46) + waxVapor(72, 40) +
    candle(132, 118, 56, PINK, PINK_S) + spark(132, 46) +
    rect(216, 18, 168, 108, '#fff7ed', AMBER, 2, 10) +
    candle(300, 118, 56, PINK, PINK_S) + flame(300, 46, 0.9) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(102, 168, 'hơi sáp cháy', 'wax burns', BLUE) +
    lab(298, 168, 'Mg bén 430 °C', 'Mg at 430 °C', AMBER) +
    lab(102, 228, 'cấm từ 1977', 'banned 1977', BROWN) +
    lab(298, 228, 'cháy gọi 114', 'call 114/113', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    /* Cây nến cắt dọc đã cháy một nửa, thấy hạt magnesium bạc trong phần sáp dưới */
    rect(96, 86, 54, 72, PINK, PINK_S, 2, 4) +
    path('M123,66 V156', LINE, 3) +
    mgSpeck(123, 106, 4.2) + mgSpeck(123, 124, 4.2) + mgSpeck(123, 142, 4.2) +
    ember(123, 66, 4.5) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'sao hạt dưới sáp còn nguyên?', 'why are lower specks intact?', BLUE),
    246
  );

  var figC2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    candle(66, 152, 64, PINK, PINK_S) + mgSpeck(66, 78) + candle(98, 152, 64, PINK, PINK_S) + mgSpeck(98, 78) +
    path('M123,32 V154', '#cbd5e1', 2) +
    candle(148, 152, 64, PINK, PINK_S) + candle(180, 152, 64, PINK, PINK_S) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'thử cách nào chắc nhất?', 'which lab test is clearest?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(34, 62, 68, 62, '#fff7ed', AMBER, 2, 8) + spark(68, 94) +
    go(108, 93, 136, 93, RED, 3) +
    rect(144, 62, 68, 62, '#fef2f2', RED, 2, 8) + flame(178, 106, 0.85) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'chuyện nào giống vậy?', 'which case is like that?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    path('M32,68 H96 M40,84 H104 M32,100 H92', BLUE, 2.6) +
    candle(158, 152, 70, PINK, PINK_S) + ember(158, 66) + mgSpeck(158, 74) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Long nhầm ở đâu?', 'where is Long wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    candle(123, 152, 70, PINK, PINK_S) + ember(123, 66) +
    dot(123, 74, 4, '#94a3b8', LINE, 1.5) + waxVapor(123, 60) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'thay bằng hạt nhôm thì sao?', 'swap in aluminium—what next?', RED),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#eff6ff', BLUE, 2, 10, ' class="p4-tile"') +
    lab(101, 38, '6 g; 0,25/ph', '6 g; 0.25/m', BLUE) +
    rect(206, 14, 186, 64, '#fff7ed', AMBER, 2, 10, ' class="p4-tile"') +
    lab(299, 38, 'hát 4 phút', '4 min song', AMBER) +
    rect(8, 88, 186, 64, '#fef2f2', RED, 2, 10, ' class="p4-tile"') +
    lab(101, 112, '5 lần × 2 ph', '5 × 2 min', RED) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 130, '?', RED, 30) +
    lab(200, 198, 'còn lại mấy gam sáp?', 'how many grams left?', RED),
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
      ['A', '0', '3'],
      ['B', '4', '12'],
      ['C', '0', '8'],
      ['D', '1', '7']
    ];
    var s = lab(52, 28, 'Loại', 'Type', INK) +
      lab(176, 28, 'Tự bén', 'Relights', RED) +
      lab(314, 28, 'Cháy (ph)', 'Burn (min)', GREEN) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-type="' + r[0] + '" data-relight="' + r[1] + '" data-burn="' + r[2] + '"') +
        same(52, y0 + 37, r[0], INK) +
        same(176, y0 + 37, r[1], INK) +
        same(314, y0 + 37, r[2], INK);
    });
    return card(s + lab(200, 340, 'chọn loại nến nào?', 'which candle type?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    /* Thùng rác có khói trắng bốc lên cạnh cây nến */
    path('M68,94 L76,154 H136 L144,94 Z', LINE, 2.2, '#e2e8f0') +
    waxVapor(106, 90) + waxVapor(120, 92) +
    candle(182, 152, 56, PINK, PINK_S) + ember(182, 80) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    candle(78, 154, 54, PINK, PINK_S, 12) +
    candle(166, 154, 54, PINK, PINK_S, 24) +
    lab(74, 44, 'ngắn 7', '7 mm', BLUE) +
    lab(168, 44, 'dài 14', '14 mm', RED) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so bấc 7 mm và 14 mm sao?', 'compare 7 mm vs 14 mm?', BLUE),
    246
  );

  var figA3 = card(
    rect(20, 24, 210, 138, '#f8fafc', LINE, 2, 10) +
    /* Khung hộp nến đóng kín màu trung tính, không vẽ trẻ em cầm nến hay lửa */
    rect(72, 56, 106, 76, '#e2e8f0', LINE, 2.2, 8) +
    candle(125, 122, 42, '#cbd5e1', SLATE, 10) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 198, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    238
  );

  var altWax = q('Bên trái cây nến hồng có ngọn lửa vàng cam; mũi tên sang phải cây nến đã tắt còn chấm tàn đỏ và làn hơi sáp xám.',
    'Left: pink candle with yellow-orange flame; arrow to right: blown-out candle with red ember and grey wax vapour.');
  var altMg = q('Ba bước: tàn đỏ cạnh hạt magnesium bạc, tiếp đến tia sáng vàng loé lên, cuối cùng ngọn lửa bùng trở lại.',
    'Three steps: red ember beside a silver magnesium speck, then yellow sparks flashing, finally the flame returning.');
  var altReal = q('Hai khung số thật: bột magnesium bén ở khoảng 430 °C; Canada cấm bán nến tự bén lại từ năm 1977.',
    'Two real boxes: magnesium powder ignites near 430 °C; Canada banned relight candles in 1977.');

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
    id: 'c8-relight-candle',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Phản ứng hoá học: nến sinh nhật thổi tắt rồi mà sao vẫn tự bùng lửa lại?',
      'A Chemical reactions extension: how does a blown-out birthday candle keep relighting itself?'),
    terms: [
      q('phản ứng hoá học', 'chemical reaction'),
      q('chất phản ứng', 'reactant'),
      q('sản phẩm', 'product'),
      q('phản ứng toả nhiệt', 'exothermic reaction'),
      q('magnesium', 'magnesium'),
      q('hơi sáp', 'wax vapour')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Kết Nối Tri Thức', verified: '2027-01-01',
        title: q('Ngọn nến cháy như thế nào?', 'How does a candle burn? (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=PyrJ7by0hFc' },
      { kind: 'video', lang: 'en', source: 'Today I Found Out', verified: '2027-01-01',
        title: q('Nến thổi không tắt hoạt động ra sao? (tiếng Anh)', 'How do trick candles work?'),
        url: 'https://www.youtube.com/watch?v=p-STJAqjuJQ' }
    ],
    steps: {
      hook: {
        scenario: q('Tiệc sinh nhật, bạn con chu miệng thổi phù. Ngọn lửa tắt, làn khói trắng bay lên, ai cũng vỗ tay. Chưa kịp dứt tiếng cười thì đầu bấc loé mấy tia sáng li ti, lửa bùng lại như chưa có gì. Thổi thêm ba lần vẫn vậy.',
          'At a birthday party, your friend blows out the candle. The flame dies, white smoke rises, and everyone claps. Then tiny sparks flash at the wick tip and the flame jumps back. Three more puffs do the same.'),
        prompt: q('Ngọn lửa vừa bị thổi tắt rồi, vậy lửa mới ở đâu ra mà bùng lên lại được?',
          'The flame was just blown out, so where does the new flame come from?'),
        figure: { svg: figHook, alt: q('Cây nến hồng vừa thổi tắt còn tàn đỏ và làn khói xám, mũi tên sang cây nến loé tia vàng bùng lửa lại cạnh dấu hỏi.', 'Blown-out pink candle with red ember and smoke, arrow to candle flashing yellow sparks and relighting beside a question mark.') },
        options: [
          { text: q('Hơi thở ấm từ miệng người thổi thổi ngược vào bấc nên tự đốt cháy lại sáp', 'Warm breath from blowing back onto the wick directly sets the wax alight again') },
          { text: q('Tàn đỏ mồi hạt magnesium trong bấc bén lửa rồi đốt cháy lại hơi sáp', 'The red ember lights magnesium specks, whose heat relights wax vapour') },
          { text: q('Sợi bấc vải tự phát ra điện tích khi gặp gió mạnh rồi bật lại thành ngọn lửa', 'The cotton wick builds an electric charge in strong air and sparks a new flame') }
        ],
        answer: 1,
        reveal: q('Đầu bấc còn tàn đỏ đủ nóng để làm hạt magnesium trộn trong bấc bén lửa, loé sáng và toả nhiệt mạnh. Nhiệt đó đốt cháy lại làn hơi sáp đang bốc lên thành ngọn lửa mới.',
          'A hot red ember stays on the wick and lights tiny magnesium specks mixed into it. Their bright, hot reaction ignites the rising wax vapour into a new flame.')
      },
      explore: {
        intro: q('Cây nến mẫu giả sử do máy thử trong phòng thử nghiệm chờ cháy 30 giây rồi thổi, đếm được 10 lần bén lại ở trò 1. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The supposed lab-machine candle in game 1 burns 30 seconds before each blow and relights 10 times. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'c8-relight-candle/lab',
        tasks: [
          { id: 'c8nx-t1', auto: true, text: q('Mở Tự bén lại mấy lần? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How many relights? Get 4 cases right on the first guess.') },
          { id: 'c8nx-t2', auto: true, text: q('Mở Ai đang làm việc này? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who is doing this job? Get 4 cases right on the first guess.') },
          { id: 'c8nx-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm số lần bén ít đi, nhiều lên hay vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes give fewer, more, or the same relights?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Thứ thật sự cháy là hơi sáp', 'What actually burns is wax vapour'),
            items: [
              { svg: figWax, alt: altWax,
                text: q('Lửa làm sáp chảy, thấm lên bấc rồi hoá thành **hơi sáp** phản ứng với oxygen.', 'The flame melts wax up the wick into **wax vapour** reacting with oxygen.') },
              { svg: figWax, alt: altWax,
                text: q('Thổi tắt thì lửa mất, nhưng đầu bấc còn tàn đỏ làm sáp tiếp tục hoá hơi trắng.', 'Blowing removes the flame, yet a red ember still turns wax into white vapour.') },
              { svg: figWax, alt: altWax,
                text: q('Với nến thường, tàn đỏ không đủ nóng để đốt hơi sáp nên nến tắt luôn.', 'In a normal candle, the ember is too cool to ignite vapour, so it stays out.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Thứ cháy trong cây nến là sợi bấc? Không: chủ yếu là hơi sáp cháy, bấc chỉ dẫn sáp lên.', 'Is the wick string what mainly burns? No: wax vapour burns; the wick pulls wax up.') },
          {
            type: 'check',
            question: mc('c8nx-c1', 'explain',
              q('Giả sử thợ cắt dọc cây nến đã cháy nửa cây, thấy hạt magnesium trong bấc dưới sáp còn nguyên, sáng bạc. Vì sao lúc nến cháy chúng không cháy theo?',
                'Suppose a lab technician slices a half-burnt candle lengthwise and sees silver magnesium specks intact inside the waxed lower wick. Why did they not burn?'),
              [
                [q('Vì hạt magnesium chỉ có thể bén lửa khi có luồng gió thổi trực tiếp vào đầu cây nến', 'Because magnesium specks can only ignite when a direct puff of wind hits the top'),
                  q('Hạt kim loại bén lửa là nhờ đủ nóng và gặp oxygen, hay phải có gió thổi mới cháy?', 'Does a metal speck need heat and oxygen to ignite, or a puff of wind?')],
                [q('Vì các hạt ở dưới đã cháy xong rồi tự nguội lại và biến ngược thành kim loại màu bạc', 'Because the lower specks already burnt, cooled down, and turned back into silver metal'),
                  q('Khi magnesium đã phản ứng tạo magnesium oxide, chất mới có tự biến ngược thành kim loại không?', 'Once magnesium reacts to form magnesium oxide, does it turn back into shiny metal?')],
                [q('Lớp sáp bọc kín ngăn hạt tiếp xúc oxygen, đồng thời giữ mát nên chưa đạt nhiệt độ bén', 'Wax seals the specks from oxygen and keeps them too cool to reach ignition'),
                  q('Lớp sáp đặc và sáp lỏng che kín ngăn oxygen tới hạt magnesium đồng thời giữ nhiệt độ thấp hơn mức bén.', 'Surrounding wax blocks oxygen from reaching the specks and keeps them below ignition temperature.'), true],
                [q('Vì ngọn lửa ở đầu nến vốn nguội hơn tàn đỏ rất nhiều nên không đốt nổi hạt nằm dưới', 'Because the candle flame is much cooler than the red ember and cannot heat lower specks'),
                  q('Ngọn lửa đang cháy nóng hơn hay nguội hơn tàn đỏ, và điều gì đang bọc quanh đoạn bấc dưới?', 'Is an open flame cooler than an ember, and what surrounds the lower wick?')]
              ],
              q('Phần bấc nằm trong sáp được sáp bọc kín nên hạt magnesium không tiếp xúc được với oxygen, đồng thời sáp giữ cho hạt đủ mát chưa đạt mức bén lửa.',
                'Wax seals the lower wick so magnesium specks cannot meet oxygen and stays cool enough that they do not ignite.'),
              { svg: figC1, alt: q('Cây nến hồng cắt dọc đã cháy một nửa, thấy ba chấm magnesium bạc còn nguyên trong phần bấc nằm dưới sáp cạnh dấu hỏi.', 'Half-burnt pink candle sliced open showing three intact silver magnesium specks inside the lower waxed wick beside a question mark.') })
          },
          {
            type: 'chain',
            title: q('Hạt magnesium mồi lửa và hai số thật', 'Magnesium sparks and two real numbers'),
            items: [
              { svg: figMg, alt: altMg,
                text: q('Bấc nến này trộn hạt **magnesium** nhỏ; tàn đỏ đủ nóng để hạt này bén lửa.', 'This wick holds tiny **magnesium** specks; the red ember is hot enough to light them.') },
              { svg: figMg, alt: altMg,
                text: q('**Phản ứng hoá học** giữa **chất phản ứng** magnesium và oxygen tạo **sản phẩm** magnesium oxide.', 'This **chemical reaction** of **reactants** magnesium and oxygen makes **product** magnesium oxide.') },
              { svg: figMg, alt: altMg,
                text: q('Đây là **phản ứng toả nhiệt** mạnh, loé sáng và đốt bùng lại làn hơi sáp.', 'This strong **exothermic reaction** flashes brightly and relights the rising wax vapour.') },
              { svg: figRealNum, alt: altReal,
                text: q('Theo C&EN, bột magnesium bén khoảng 430 °C; Bộ Y tế Canada cấm bán từ 1977.', 'C&EN notes magnesium powder lights near 430 °C; Health Canada banned sale in 1977.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Lửa tự sinh ra từ không có gì? Không: tàn đỏ còn nóng và hạt magnesium đã mồi lửa lại.', 'Does the flame appear from nothing? No: the hot ember and magnesium specks relight it.') },
          {
            type: 'check',
            question: mc('c8nx-c2', 'real-world',
              q('Giả sử nhóm kĩ sư muốn biết có đúng hạt magnesium làm nến bén lại không. Cách thử nào chắc nhất?',
                'Suppose engineers want to verify that magnesium specks cause relighting. Which lab test is clearest?'),
              [
                [q('Phòng thử làm 20 cây cùng sáp và bấc, 10 cây có magnesium, 10 cây không, máy thổi y nhau', 'Lab makes 20 matching candles, 10 with magnesium and 10 without, machine blows identically'),
                  q('Giữ cùng sáp, cùng bấc, cùng máy thổi trên 20 cây và chỉ khác đúng hạt magnesium mới tách rõ nguyên nhân.', 'Matching wax, wick, and machine blows across 20 candles with only magnesium changed isolates the cause cleanly.'), true],
                [q('So 1 cây nến sinh nhật loại này với 1 cây nến thơm to bày sẵn trong cửa hàng tạp hoá', 'Compare 1 relight birthday candle with 1 large scented jar candle bought from a shop'),
                  q('Hai cây khác cả cỡ nến, loại sáp lẫn loại bấc; chỉ 1 cặp có chứng minh được vai trò magnesium không?', 'They differ in size, wax, and wick—can 1 mismatched pair isolate magnesium?')],
                [q('Phòng thử chỉ đốt rồi cho máy thổi đúng 10 cây nến có sẵn magnesium để đếm số lần bén', 'Lab lights and machine-blows only 10 candles containing magnesium to count their relights'),
                  q('Không có nhóm 10 cây đối chứng không magnesium thì sao chắc chính magnesium làm nến bén lại?', 'Without 10 control candles lacking magnesium, how do you know magnesium caused the relighting?')],
                [q('Đi hỏi nhân viên bán hàng xem loại nến này có đúng là trộn hạt magnesium trong bấc không', 'Ask the shop clerk whether this candle brand really mixes magnesium specks into its wick'),
                  q('Lời người bán có thay thế được phép thử có đối chứng ngay trong phòng thử nghiệm không?', 'Can a clerk’s word replace a controlled test in a lab?')]
              ],
              q('Làm 20 cây nến cùng sáp và bấc trong phòng thử nghiệm, chia 10 cây có magnesium và 10 cây không, dùng máy thổi giống hệt nhau rồi đếm số cây bén lại giữ mọi yếu tố khác không đổi.',
                'Testing 20 identical lab-made candles—10 with magnesium and 10 without—under identical machine blows isolates magnesium cleanly.'),
              { svg: figC2, alt: q('Bên trái hai cây nến có hạt magnesium bạc trong bấc, bên phải hai cây nến bấc trơn cạnh dấu hỏi.', 'Left: two candles with silver magnesium specks in wicks; right: two plain-wick candles beside a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không mua, không chơi nến tự bén lại. Nến cháy phải có người lớn trông, để xa đồ dễ cháy. Có cháy: chạy ra ngoài, gọi 114 hoặc 113.',
            'Never buy or play with relight candles. Keep lit candles supervised and away from flammables. If fire starts: get out and call 114 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: hơi sáp cháy, magnesium bén khoảng 430 °C, Canada cấm từ 1977, có cháy gọi 114 hoặc 113.', 'Summary: wax burns, Mg lights near 430 °C, banned in 1977, call 114 or 113.') },
        keyPoints: [
          { svg: figWax, alt: altWax, text: q('Trong cây nến, hơi sáp phản ứng với oxygen mới là thứ cháy.', 'In a candle, wax vapour reacting with oxygen is what burns.') },
          { svg: figMg, alt: altMg, text: q('Tàn đỏ mồi hạt magnesium bén lửa, toả nhiệt đốt lại hơi sáp.', 'The red ember lights magnesium specks, whose heat relights wax vapour.') },
          { svg: figRealNum, alt: altReal, text: q('Bột magnesium bén cỡ 430 °C; Canada cấm bán nến này từ 1977.', 'Magnesium powder ignites near 430 °C; Canada banned these candles in 1977.') },
          { svg: figHook, alt: q('Phản ứng 2Mg + O2 tạo 2MgO toả nhiệt mạnh làm bùng lửa lại.', 'The exothermic reaction of magnesium with oxygen reignites the flame.'), text: q('Phản ứng magnesium với oxygen toả nhiệt mạnh tạo magnesium oxide.', 'Magnesium reacting with oxygen releases strong heat and forms magnesium oxide.') },
          { svg: figA3, alt: q('Không mua hay chơi nến tự bén lại; có cháy chạy ra ngoài gọi 114.', 'Never buy or play with relight candles; if fire starts, get out and call 114.'), text: q('Không chơi nến tự bén lại; có cháy chạy ra ngoài, gọi 114.', 'Never play with relight candles; if fire starts, get out and call 114.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Nối với bài Phản ứng hoá học: chất phản ứng, sản phẩm và phản ứng toả nhiệt.', 'Links to Chemical reactions: reactants, products, and exothermic reactions.') },
          { lesson: 'c8-reaction-rate', note: q('Nối với bài Tốc độ phản ứng: vai trò nhiệt độ và tiếp xúc oxygen.', 'Links to Reaction rate: roles of temperature and oxygen contact.') }
        ]
      },
      practice: {
        questions: [
          mc('c8nx-p1', 'connect',
            q('Nối với bài Phản ứng hoá học: trong nến này, một chất dễ bén cháy trước rồi lấy nhiệt đó mồi cho chất khó bén hơn. Chuyện nào giống vậy?',
              'Link to Chemical reactions: here an easy-to-light substance burns first and its heat lights a harder one. Which case is like that?'),
            [
              [q('Viên nước đá lạnh để ngoài ly dần tan thành nước lỏng mát trong ngày trời nắng nóng', 'A cold ice cube sitting in a glass slowly melts into cool liquid water on a warm day'),
                q('Nước đá tan chỉ là đổi thể từ rắn sang lỏng, có chất nào bén lửa mồi chất khác không?', 'Melting ice is only a physical state change—does anything ignite another substance?')],
              [q('Đầu que diêm bén lửa trước rồi truyền nhiệt sang đốt cháy tiếp phần thân que gỗ khô', 'A match head ignites first and passes its heat to set the wooden stick burning'),
                q('Đầu que diêm dễ bén cháy trước rồi toả nhiệt mồi cho thân gỗ khó bén hơn—giống hạt magnesium mồi hơi sáp.', 'The easy-to-light match head burns first and lights the wood—just as magnesium lights wax vapour.'), true],
              [q('Muỗng đường trắng khuấy đều trong ly nước nóng dần tan biến hết vào trong nước trong', 'A spoon of white sugar stirred into a cup of hot water dissolves completely in the water'),
                q('Đường tan trong nước có tạo ra phản ứng cháy toả nhiệt để mồi chất thứ hai không?', 'Does dissolving sugar in water involve a burning reaction that ignites a second substance?')],
              [q('Cây đinh sắt để quên ngoài trời mưa ẩm lâu ngày bị gỉ dần thành lớp màu nâu đỏ', 'An iron nail left out in damp rain slowly rusts into a reddish-brown coating'),
                q('Sắt gỉ diễn ra rất chậm và có mồi nhiệt cho một chất khó bén khác bùng cháy không?', 'Rusting is slow—does it release a burst of heat that ignites a second fuel?')]
            ],
            q('Đầu que diêm chứa chất dễ bén lửa hơn gỗ; khi quẹt nó bén trước rồi toả nhiệt làm cháy thân gỗ, giống hệt hạt magnesium bén trước rồi mồi hơi sáp.',
              'A match head ignites easily and releases heat to light the harder-to-ignite wood, matching how magnesium specks ignite first to relight wax vapour.'),
            { svg: figP1, alt: q('Ô trái có tia sáng vàng toả nhiệt, mũi tên sang ô phải bùng ngọn lửa vàng cam cạnh khung dấu hỏi.', 'Left box with yellow sparks, arrow to right box with yellow-orange flame beside a question mark.') }),
          mc('c8nx-p2', 'find-error',
            q('Bạn Long nói: “Cứ thổi thật mạnh và lâu hơn là cây nến tự bén này phải tắt hẳn.” Bạn Long nhầm ở đâu?',
              'Long says: “Just blow much harder and longer and this relight candle must stay out.” Where is Long wrong?'),
            [
              [q('Nhầm vì hơi thở của người ấm hơn đầu bấc nên càng thổi lâu thì bấc càng nóng lên', 'Wrong because human breath is hotter than the wick tip, so long blowing heats it up'),
                q('Hơi thở chừng 37 °C, còn tàn đỏ thì sao? Thứ nào nóng hơn nhiều?', 'Breath is about 37 °C. What about the red ember? Which is far hotter?')],
              [q('Nhầm vì gió mạnh không tới được đầu bấc, nó chỉ trượt quanh thân nến rồi bay đi mất', 'Wrong because strong air never reaches the wick tip; it slides round the candle body'),
                q('Nếu gió không tới đầu bấc thì sao ngọn lửa lại bị thổi tắt?', 'If the air never reached the wick tip, how did the flame get blown out?')],
              [q('Nhầm vì thổi mạnh làm sáp nguội và cứng lại, mà sáp cứng thì dễ cháy hơn sáp lỏng', 'Wrong because blowing cools the wax solid, and solid wax catches fire more easily'),
                q('Thứ cháy trong ngọn lửa là sáp cứng, sáp lỏng hay hơi sáp?', 'What burns in the flame: solid wax, liquid wax or wax vapour?')],
              [q('Nhầm vì gió chỉ thổi bay lửa, lại đem thêm oxygen tới tàn đỏ nên magnesium vẫn bén', 'Wrong: airflow blows the flame off yet feeds oxygen to the ember so magnesium still lights'),
                q('Gió chỉ thổi bay ngọn lửa và hơi sáp lúc đó, còn đem thêm oxygen cho tàn đỏ đỏ rực làm magnesium bén lại.', 'Airflow sweeps away the flame while supplying fresh oxygen to the red ember so magnesium still ignites.'), true]
            ],
            q('Thổi mạnh chỉ đẩy ngọn lửa và hơi sáp bay đi trong chốc lát; chính luồng khí đó lại tiếp thêm oxygen cho tàn đỏ giữ nóng nên hạt magnesium vẫn bén lửa trở lại.',
              'Blowing harder only pushes away the flame briefly; the airflow feeds fresh oxygen to the glowing ember so magnesium specks still ignite.'),
            { svg: figP2, alt: q('Ba đường gió xanh thổi ngang vào cây nến hồng còn tàn đỏ và hạt magnesium cạnh khung dấu hỏi.', 'Three blue airflow lines blowing across a pink candle with red ember and magnesium speck beside a question mark.') }),
          mc('c8nx-p3', 'what-if',
            q('Giả sử xưởng thay hạt magnesium trong bấc bằng hạt nhôm, thứ cần nhiệt độ cao hơn nhiều mới bén. Sau khi thổi tắt thì sao?',
              'Suppose a factory swaps magnesium specks for aluminium specks, which need a much higher temperature to ignite. What happens after blowout?'),
            [
              [q('Tàn đỏ không đủ nóng để mồi hạt nhôm nên nến dễ tắt luôn như một cây nến thường', 'The red ember is too cool to ignite aluminium, so the candle likely stays out'),
                q('Hạt nhôm cần nhiệt độ cao hơn mức tàn đỏ cung cấp được nên không loé sáng mồi lại hơi sáp.', 'Aluminium needs more heat than the red ember provides, so it cannot spark to relight wax vapour.'), true],
              [q('Hạt nhôm sẽ tự bén lửa nhanh gấp đôi magnesium khiến ngọn lửa bùng cao hơn rất nhiều', 'Aluminium specks ignite twice as fast as magnesium and make a much taller flame'),
                q('Đề đã cho hạt nhôm cần nóng hơn nhiều mới bén; vậy nó dễ bén hơn hay khó bén hơn?', 'The prompt says aluminium needs a much higher temperature—does that make it easier or harder to light?')],
              [q('Hạt nhôm vẫn được tàn đỏ mồi cháy như cũ, chỉ loé sáng chậm hơn vài giây thôi', 'The ember still lights the aluminium as before, only with a flash a few seconds later'),
                q('Chờ thêm vài giây thì tàn đỏ nóng lên hay nguội đi?', 'After a few more seconds, does the ember get hotter or cooler?')],
              [q('Hạt nhôm hút hết oxygen quanh bấc nên ngay từ đầu cây nến sẽ không thể thắp cháy', 'Aluminium absorbs all oxygen near the wick so the candle cannot be lit at all'),
                q('Một vài hạt nhôm nhỏ trong bấc có hút hết oxygen của cả căn phòng không?', 'Could tiny specks in a wick absorb all the oxygen in a room?')]
            ],
            q('Nhôm cần nhiệt độ cao hơn nhiều so với magnesium mới bén lửa. Tàn đỏ ở đầu bấc không đủ nóng để mồi hạt nhôm nên nến dễ tắt luôn như nến thường.',
              'Aluminium requires a much higher ignition temperature than magnesium. The wick ember cannot heat it enough to spark, so the candle stays out like a normal one.'),
            { svg: figP3, alt: q('Cây nến hồng vừa thổi tắt có tàn đỏ, hạt nhôm xám và làn hơi sáp bay lên cạnh dấu hỏi.', 'Blown-out pink candle with red ember, grey aluminium speck, and wax vapour beside a question mark.') }),
          {
            id: 'c8nx-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử cây nến có 6 g sáp, mỗi phút cháy hao 0,25 g. Lúc hát nến cháy 4 phút, sau đó tự bén lại 5 lần, mỗi lần cháy thêm 2 phút. Còn lại mấy gam sáp?',
              'Suppose a candle has 6 g of wax and uses 0.25 g per minute. It burns 4 minutes during the song, then relights 5 times for 2 minutes each. How many grams of wax remain?'),
            figure: { svg: figP4, alt: q('Ba ô số liệu: 6 g và 0,25 g mỗi phút; hát 4 phút; 5 lần nhân 2 phút; và ô dấu hỏi số gam còn lại.', 'Three tiles: 6 g at 0.25 g/min; 4 min song; 5 times 2 min; plus a question mark for grams left.') },
            answer: 2.5, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 3.5, feedback: q('Con tính được phần sáp đã cháy rồi. Đề hỏi phần nào?', 'You have found the wax that burnt. Which part does the question ask for?') },
              { value: 5, feedback: q('Lúc hát xong nến đã tắt hẳn chưa? Coi lại đề xem còn cháy thêm lúc nào?', 'Was the candle really out after the song? When else did it burn?') },
              { value: 4.5, feedback: q('Con tính một lần bén lại. Đề cho mấy lần?', 'You counted one relight. How many does the question give?') }
            ],
            wrongFeedback: q('Chưa đúng. Con thử làm từng bước: nến cháy tổng cộng mấy phút, hao mấy gam, còn mấy gam?', 'Not yet. Try step by step: how many minutes in total, how much wax used, how much left?'),
            hint: q('Con vẽ một đoạn thẳng cho lúc hát, rồi nối thêm một đoạn cho mỗi lần bén lại. Cả đường dài mấy phút?', 'Draw one line for the song, then add one piece for each relight. How many minutes long is the whole line?'),
            explain: q('Tổng thời gian cháy là 4 + 5 × 2 = 14 phút. Lượng sáp đã cháy là 14 × 0,25 = 3,5 g. Lượng sáp còn lại là 6 - 3,5 = 2,5 g.',
              'Total burn time is 4 + 5 × 2 = 14 minutes. Wax burnt is 14 × 0.25 = 3.5 g. Remaining wax is 6 - 3.5 = 2.5 g.')
          },
          {
            id: 'c8nx-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng từ lúc thổi nến tới lúc lửa có lại theo đúng thứ tự.',
              'Put these 5 stages from blowing out the candle to the flame returning in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Ngọn lửa bị thổi tắt', 'The flame is blown out') },
              { text: q('Đầu bấc còn tàn đỏ', 'A red ember stays on the wick') },
              { text: q('Hạt magnesium bén, loé sáng', 'A magnesium speck ignites and sparks') },
              { text: q('Hơi sáp bốc cháy', 'Wax vapour catches fire') },
              { text: q('Ngọn lửa hiện lại', 'The flame returns') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Ngọn lửa bị thổi tắt nhưng đầu bấc còn tàn đỏ; tàn đỏ mồi hạt magnesium bén và loé sáng, nhiệt đó làm hơi sáp bốc cháy và ngọn lửa hiện lại.',
              'The flame is blown out leaving a red ember; the ember lights a magnesium speck with sparks, igniting wax vapour so the flame returns.')
          },
          mc('c8nx-p6', 'real-world',
            q('Bảng bốn loại nến giả sử: tự bén 0 tới 4 lần, cháy 3 tới 12 phút. Cô chủ nhiệm cần loại tự bén 0 lần và cháy ít nhất 6 phút. Chọn loại nào?',
              'Four supposed candles: 0 to 4 relights, 3 to 12 minutes burn time. The teacher needs 0 relights and at least 6 minutes burn time. Which type?'),
            [
              [q('Loại A, vì không tự bén lại lần nào (0 lần) nên dùng gọn nhẹ trong tiệc của lớp', 'Type A, because it has 0 relights and burns briefly for a quick class party'),
                q('Loại A đạt mức tự bén (0 lần), nhưng cháy 3 phút có đạt ít nhất 6 phút không?', 'Type A meets 0 relights, yet does 3 minutes reach at least 6 minutes?')],
              [q('Loại B, vì cháy lâu nhất bảng tới 12 phút nên đủ thời gian cho cả lớp hát xong', 'Type B, because 12 minutes is the longest burn time in the table for the song'),
                q('Loại B cháy 12 phút là đủ lâu. Còn tự bén 4 lần thì cô có chịu không?', 'Type B burns 12 minutes, which is long enough. But would the teacher accept 4 relights?')],
              [q('Loại C, vì tự bén 0 lần và cháy được 8 phút đều đạt đủ hai yêu cầu cô đặt ra', 'Type C, because 0 relights and 8 minutes burn time satisfy both requirements'),
                q('Loại C đạt cả hai: không tự bén lần nào, và cháy 8 phút là hơn 6 phút.', 'Type C meets both: it never relights, and 8 minutes is more than 6.'), true],
              [q('Loại D, vì cháy được 7 phút và chỉ tự bén lại có 1 lần duy nhất sau khi thổi', 'Type D, because it burns 7 minutes and only relights 1 single time after blowing'),
                q('Loại D cháy 7 phút là đủ. Còn 1 lần tự bén thì có đúng ý cô không?', 'Type D burns 7 minutes, which is enough. But does 1 relight fit what the teacher asked?')]
            ],
            q('Loại A cháy quá ngắn (3 phút), loại B và D đều tự bén lại (4 lần và 1 lần). Chỉ loại C (0 lần tự bén; cháy 8 phút) đạt cả hai yêu cầu.',
              'Type A burns too briefly (3 min), while B and D relight (4 and 1). Only Type C (0 relights; 8 min) passes both.'),
            { svg: figP6, alt: q('Bảng bốn loại nến giả sử A, B, C, D với hai cột số lần tự bén và thời gian cháy tính bằng phút.', 'Table of four supposed candle types A, B, C, D with relights and burn time in minutes.') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử về kiểm tra an toàn nến trong phòng thử nghiệm, cùng một tình huống thực tế ở nhà.',
          'Two supposed candle-safety lab scenarios, plus one real-life moment at home.'),
        questions: [
          mc('c8nx-a1', 'real-world',
            q('Giả sử sau tiệc, thùng rác tiệm bánh bốc khói; trong đó có khăn giấy và mấy cây nến vừa thổi tắt. Nghi điều gì và kiểm thế nào?',
              'Suppose after a party a bakery trash bin starts smoking; inside are tissues and freshly blown-out candles. Suspect what and test how?'),
            [
              [q('Nghi khăn giấy tự bốc cháy do trời ẩm; chỉ đứng nhìn thùng rác 10 phút rồi ghi lại kết luận', 'Suspect damp air made the tissues ignite; just stare at the trash bin for 10 minutes'),
                q('Trời ẩm thì giấy dễ cháy hơn hay khó cháy hơn? Nhìn một thùng thì lấy gì để so?', 'Does damp air make paper easier or harder to burn? With one bin, what do you compare?')],
              [q('Nghi nến tự bén lại; phòng thử đặt 20 cây trên khay cát, 10 cây nhúng nước, 10 cây để khô, đếm trong 10 phút', 'Suspect relighting; lab puts 20 candles on sand, dips 10 in water, leaves 10 dry, counts for 10 min'),
                q('Đặt 20 cây trên khay cát trong phòng thử, chia 10 cây nhúng ngập nước và 10 cây để khô, theo dõi 10 phút kiểm chứng an toàn và rõ ràng.', 'Testing 20 candles on lab sand—10 dipped in water and 10 left dry for 10 minutes—verifies relighting safely and cleanly.'), true],
              [q('Nghi thùng rác để gần ổ điện; dời thùng qua góc khác rồi coi hôm sau có bốc khói nữa không', 'Suspect a nearby power socket; move the bin to another corner and see if it smokes next day'),
                q('Dời thùng mà hôm sau trong thùng không có nến thì con biết được gì về mấy cây nến?', 'If the moved bin holds no candles next day, what have you learnt about the candles?')],
              [q('Nghi bánh kem còn nóng; đo nhiệt độ vỏ hộp bánh trong 10 phút mà không kiểm tra những cây nến đó', 'Suspect the cake is hot; measure the cake box temperature for 10 minutes without checking the candles'),
                q('Khói bốc ra từ thùng rác. Trong thùng có những thứ gì vừa mới nóng?', 'The smoke came from the bin. Which things in the bin had just been hot?')]
            ],
            q('Nghi nến tự bén lại rồi bén sang khăn giấy. Phòng thử nghiệm phòng cháy đặt 20 cây trên khay cát, 10 cây nhúng ngập nước sau khi thổi, 10 cây để khô và đếm số cây bén lại trong 10 phút.',
              'Suspect the candles relit and ignited the tissues. A fire lab places 20 candles on sand—10 dipped in water, 10 left dry—and counts relights over 10 minutes.'),
            { svg: figA1, alt: q('Thùng rác có làn khói trắng bay lên bên cạnh cây nến hồng còn chấm tàn đỏ và khung dấu hỏi.', 'Trash bin with white smoke rising beside a pink candle with a red ember and a question mark.') }),
          mc('c8nx-a2', 'real-world',
            q('Giả sử phòng thử nghiệm muốn biết bấc dài 7 mm hay 14 mm làm sáp hao nhanh hơn. So sao cho công bằng?',
              'Suppose a lab wants to test whether a 7 mm or 14 mm wick burns wax faster. How compare fairly?'),
            [
              [q('Đốt 1 cây bấc 7 mm ngoài ban công có gió rồi đốt 1 cây bấc 14 mm trong phòng đóng kín cửa', 'Burn 1 candle with a 7 mm wick on a breezy balcony and 1 with a 14 mm wick indoors'),
                q('Khác gió và chỉ thử mỗi kiểu 1 cây thì sao tách riêng được ảnh hưởng của độ dài bấc?', 'Different airflow and only 1 candle each—how can that isolate wick length?')],
              [q('Đốt nến bấc 7 mm trong 10 phút còn đốt nến bấc 14 mm trong 20 phút rồi so số gam sáp hao', 'Burn 7 mm wicks for 10 minutes and 14 mm wicks for 20 minutes, then compare wax lost'),
                q('Khác hẳn thời gian cháy (10 phút với 20 phút) thì so lượng sáp hao có công bằng không?', 'If burn times differ (10 min vs 20 min), is comparing total wax lost fair?')],
              [q('Dùng nến bấc 7 mm làm bằng sáp ong còn nến bấc 14 mm làm bằng sáp khác rồi cân sau 10 phút', 'Use beeswax for 7 mm wicks and another wax for 14 mm wicks, then weigh after 10 minutes'),
                q('Khác loại sáp thì tốc độ chảy và hoá hơi cũng khác; yếu tố nào cần giữ giống hệt nhau?', 'Different waxes melt at different rates—what must stay identical?')],
              [q('Cùng loại nến, cùng phòng kín gió, cùng cháy 10 phút, mỗi kiểu 5 cây, cân trước và sau', 'Same candle type, draft-free room, burn 10 minutes, 5 candles each, weigh before and after'),
                q('Giữ cùng loại nến, phòng kín gió, cháy đúng 10 phút trên mỗi kiểu 5 cây rồi cân trước và sau mới công bằng.', 'Using the same wax in a draft-free room for 10 minutes across 5 candles each and weighing before and after isolates wick length fairly.'), true]
            ],
            q('Giữ cùng loại nến, cùng phòng kín gió, cùng thời gian cháy 10 phút, lặp 5 cây mỗi kiểu (7 mm và 14 mm) rồi cân trước và sau để tính lượng sáp hao.',
              'Keep the same candle type in one draft-free room, burn 5 candles of each wick length (7 mm and 14 mm) for 10 minutes, and weigh before and after.'),
            { svg: figA2, alt: q('Hai cây nến hồng giống nhau, cây trái bấc ngắn 7 mm, cây phải bấc dài 14 mm cạnh khung dấu hỏi.', 'Two matching pink candles, left with a 7 mm wick and right with a 14 mm wick beside a question mark.') }),
          {
            id: 'c8nx-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ coi video rồi đòi đặt mua nến thổi không tắt để chọc bạn trong tiệc sinh nhật. Con nói gì và làm gì?',
              'Your younger sibling watches a video and wants to order relight candles to prank friends at a birthday party. What do you say and do?'),
            figure: { svg: figA3, alt: q('Hộp nến đóng kín vẽ bằng nét xám trung tính cạnh khung dấu hỏi.', 'Closed candle box drawn in neutral grey beside a question mark.') },
            points: [
              q('Khuyên em không đặt mua loại nến tự bén lại này để chọc bạn.', 'Advise them not to order relight candles for a prank.'),
              q('Giải thích tưởng tắt mà lửa bùng lại, dễ bắt sang khăn giấy, tóc hay rèm.', 'Explain they look out yet relight, easily catching tissues, hair, or curtains.'),
              q('Đưa cho người lớn coi và gợi ý dùng nến thường hoặc đèn nến chạy pin.', 'Show an adult and suggest regular candles or battery-powered LED candles.')
            ],
            model: q('Đừng đặt mua loại nến này em ơi. Nó tưởng tắt rồi mà đầu bấc vẫn tự bùng lửa lại, lỡ chạm khăn giấy, tóc hay quăng đi là dễ gây cháy lắm. Mình đưa ba mẹ coi rồi chọn nến thường có người lớn trông hoặc đèn nến chạy pin cho an toàn nha.',
              'Please do not order those candles. They look out yet suddenly relight, which can easily catch tissues, hair, or trash on fire. Let us show our parents and pick regular supervised candles or safe battery-powered LED candles instead.'),
            explain: q('Câu trả lời tốt khuyên em không mua, giải thích nguy cơ tưởng tắt mà cháy lại gây cháy khăn giấy hay tóc, rồi báo người lớn và chọn nến thường hoặc đèn nến chạy pin.',
              'A strong answer advises against buying them, explains the fire hazard of unexpected relighting, and involves an adult to choose regular or LED candles.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (KHÔNG dùng lửa, KHÔNG dùng nến): lấy 4 hộp giấy hay 4 cuốn tập bìa cứng dựng đứng thành hàng như domino, dán nhãn lần lượt "tàn đỏ", "magnesium", "hơi sáp", "ngọn lửa"; đẩy cái đầu cho ngã hết hàng, làm 3 lần; rút cái "magnesium" ra, giữ nguyên chỗ các cái khác, đẩy lại 3 lần; kẻ bảng; viết 2 câu: rút cái nào thì chuỗi đứt, và chuyện đó giống cây nến thường ở chỗ nào.',
          'At-home task (NO fire, NO candles): stand 4 small paper boxes or 4 hardcover notebooks in a domino row labelled "red ember", "magnesium", "wax vapour", and "flame"; tip the first to knock the whole row 3 times; remove "magnesium" without moving the others and tip again 3 times; make a table; write 2 sentences on which removal breaks the chain and how that matches a normal candle.')
      },
      review: {
        cards: [
          { id: 'c8nx-r1', front: q('Trong cây nến đang cháy, thứ gì thật sự phản ứng với oxygen tạo ngọn lửa?', 'In a burning candle, what actually reacts with oxygen to make the flame?'),
            back: q('Hơi sáp mới là thứ cháy chính; sợi bấc chỉ dẫn sáp lỏng lên trên để hoá hơi.', 'Wax vapour is what mainly burns; the wick only draws melted wax up to vaporize.') },
          { id: 'c8nx-r2', front: q('Vì sao nến thường tắt luôn sau khi thổi còn nến trộn magnesium lại bùng cháy?', 'Why does a normal candle stay out while a magnesium-wick candle relights?'),
            back: q('Tàn đỏ không đủ nóng để đốt hơi sáp, nhưng đủ làm hạt magnesium bén lửa toả nhiệt mạnh đốt lại hơi sáp.', 'The red ember is too cool for wax vapour, yet hot enough to ignite magnesium specks whose heat relights the vapour.') },
          { id: 'c8nx-r3', front: q('Hạt magnesium trong bấc phản ứng với oxygen tạo ra sản phẩm nào?', 'What product forms when magnesium specks in the wick react with oxygen?'),
            back: q('Phản ứng toả nhiệt mạnh giữa magnesium và oxygen (2Mg + O₂ → 2MgO) tạo ra magnesium oxide.', 'The strongly exothermic reaction of magnesium and oxygen (2Mg + O₂ → 2MgO) forms magnesium oxide.') },
          { id: 'c8nx-r4', front: q('Hai con số thật từ C&EN và Bộ Y tế Canada về loại nến này là gì?', 'What are two real numbers from C&EN and Health Canada about these candles?'),
            back: q('Bột magnesium bén lửa ở khoảng 430 °C, và Canada đã cấm bán nến tự bén lại từ năm 1977.', 'Magnesium powder ignites near 430 °C, and Canada banned selling relight candles in 1977.') },
          { id: 'c8nx-r5', front: q('Cần nhớ quy tắc an toàn nào về nến tự bén lại và khi xảy ra cháy?', 'What safety rule applies to relight candles and if a fire starts?'),
            back: q('Không mua, không chơi nến tự bén lại; nến cháy phải có người lớn trông, xa đồ dễ cháy; có cháy chạy ra ngoài gọi 114 hoặc 113.', 'Never buy or play with relight candles; keep lit candles supervised away from flammables; if fire starts, get out and call 114 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
