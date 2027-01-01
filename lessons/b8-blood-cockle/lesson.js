/* Lesson: b8-blood-cockle — Sò huyết: con sò nhỏ xíu sao máu lại đỏ như máu mình? /
 * The blood cockle: why does a small shellfish have red blood like ours?
 * Mở rộng KHTN 8 — Sinh học: Sinh vật và môi trường (nhân tố vô sinh, thích nghi).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc phần đã kiểm chứng;
 * các liên kết ngoài không thuộc YouTube được bỏ tiền tố https:// do bộ lọc URL của công cụ):
 * - Bao và cộng sự 2021 (pmc.ncbi.nlm.nih.gov/articles/PMC8136487/) [trích]:
 *   sò huyết có hemoglobin trong tế bào máu, khác phần lớn họ hàng; sống ở bãi bùn nơi oxygen có lúc rất ít.
 * - He và cộng sự 2024 (pmc.ncbi.nlm.nih.gov/articles/PMC11452991/) [trích]:
 *   hồng cầu chiếm gần 90% số tế bào máu; hemoglobin ở sò huyết chở oxygen; phần lớn động vật không xương sống có máu không đỏ.
 * - Shin, Moon và Wi 2002 (doi.org/10.5657/kfas.2002.35.5.485) [trích]:
 *   oxygen giảm thì sò dùng ít oxygen hơn và hút nước ít hơn; nước ấm chịu thiếu oxygen kém hơn nước mát.
 * - AN TOÀN ĂN UỐNG: Cơ quan Thực phẩm Singapore SFA (www.sfa.gov.sg/food-safety-tips/food-risk-concerns/risk-at-a-glance/safety-of-bivalve) [trích]:
 *   sò hút nước để ăn nên dễ giữ vi khuẩn; nấu chín kĩ, bỏ con không mở miệng, không ăn sò tái.
 * - AN TOÀN BÃI BÙN: RNLI (rnli.org/water-safety/know-the-risks/tides) [trích]:
 *   nước triều lên có thể rất nhanh, không tự xuống bãi bùn.
 * - Video tham khảo (kiểm 2027-01-01):
 *   + VTV5, https://www.youtube.com/watch?v=ae67wZZmNMY [đọc trọn lời thoại, tiếng Việt]:
 *     xã Thanh Tùng, Cà Mau, hơn 300 ha nuôi sò huyết chung tôm cua, 1 tới 1,5 tấn/ha/năm.
 *   + Deep Marine Scenes, https://www.youtube.com/watch?v=3pxTwBj7D3w [đọc trọn lời thoại, tiếng Anh]
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu trong câu hỏi (c1, c2, p3, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-blood-cockle/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, cockle = D.cockle, mudWater = D.mudWater, dots = D.dots;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    MUD = '#78350f', WATER = '#bfdbfe', OXY = '#38bdf8', ALGAE = '#16a34a';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (ml|mg|cm|m|m²|kg|ha|tấn|°C|giờ|phút|ngày|tháng|tuần|lượt|câu|ô|điểm|con|viên)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (ml|mg|cm|m|m²|kg|ha|tonnes?|°C|h|hours?|min|days?|months?|weeks?|runs?|cases?|plots?|points?)(?![a-z²³])/g, '$1\u00a0$2');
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
    rect(14, 18, 216, 152, '#f8fafc', SLATE, 2, 10) +
    cockle(76, 94, 28, false) +
    cockle(164, 94, 28, true) +
    dots([[164, 134], [176, 140], [154, 142]], RED, 5) +
    rect(246, 32, 138, 124, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 106, '?', RED, 40) +
    lab(200, 210, 'sao sò huyết có máu đỏ?', 'why is cockle blood red?', RED),
    246
  );

  var figBlood = card(
    rect(14, 14, 372, 142, '#f8fafc', SLATE, 2, 10) +
    mudWater(true) +
    cockle(112, 114, 28, true) +
    go(152, 92, 204, 80, BLUE, 3.5) +
    rect(214, 34, 154, 96, '#fef2f2', RED, 2, 10) +
    dots([[252, 74], [292, 94], [332, 74]], RED, 11) +
    dots([[264, 66], [304, 86], [344, 66]], OXY, 4) +
    lab(200, 192, 'hồng cầu mang hemoglobin', 'red cells hold hemoglobin', RED),
    226
  );

  var figMud = card(
    rect(14, 14, 372, 142, '#f8fafc', SLATE, 2, 10) +
    mudWater(true) +
    cockle(120, 118, 26, true) +
    cockle(258, 118, 26, true) +
    dots([[72, 74], [156, 82], [218, 68], [306, 78]], OXY, 4.5) +
    dots([[92, 92], [184, 94], [284, 92]], ALGAE, 4) +
    lab(200, 192, 'sống vùi bùn, lọc nước ăn', 'burrows in mud, filters food', BLUE),
    226
  );

  var figRealNum = card(
    lab(200, 26, 'Hai số thật về sò huyết', 'Two real cockle figures', INK) +
    rect(4, 62, 392, 58, '#fef2f2', RED, 2, 10) +
    lab(200, 86, 'Gần 90%: hồng cầu', '~90% red blood cells', RED) +
    rect(4, 132, 392, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 154, 'Thanh Tùng: >300 ha nuôi', 'Thanh Tung: >300 ha', BLUE),
    208
  );

  var figSummary = card(
    rect(16, 18, 168, 108, '#fef2f2', RED, 2, 10) +
    cockle(100, 72, 26, true) + dots([[142, 62], [152, 82]], RED, 6) +
    rect(216, 18, 168, 108, '#eff6ff', BLUE, 2, 10) +
    rect(218, 86, 164, 38, MUD, 'none', 0) +
    cockle(300, 86, 22, true) + dots([[262, 54], [332, 58]], OXY, 4.5) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(102, 168, 'hồng cầu đỏ', 'red cells', RED) +
    lab(298, 168, 'lấy oxygen', 'binds oxygen', BLUE) +
    lab(102, 228, '~90% tế bào', '~90% cells', GREEN) +
    lab(298, 228, 'nấu chín kĩ', 'cook fully', AMBER),
    274
  );

  var figC1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(18, 52, 210, 62, WATER, 'none', 0) +
    rect(18, 114, 210, 50, MUD, 'none', 0) +
    cockle(120, 112, 26, true) +
    dots([[62, 76], [174, 82]], OXY, 4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'hút chậm lại có lợi gì?', 'why slow down filtering?', BLUE),
    246
  );

  var figC2 = card(
    rect(16, 20, 102, 146, '#eff6ff', LINE, 2, 10) +
    cockle(66, 112, 20, true) + same(66, 52, '15°C', BLUE, 22) +
    rect(128, 20, 102, 146, '#fff7ed', LINE, 2, 10) +
    cockle(178, 112, 20, true) + same(178, 52, '25°C', AMBER, 22) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'thử cách nào chắc nhất?', 'which test is clearest?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(18, 104, 210, 60, MUD, 'none', 0) +
    rect(72, 62, 102, 54, '#e2e8f0', LINE, 2, 8) +
    dots([[54, 48], [186, 52]], OXY, 4.5) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'đặc điểm nào cùng nhân tố?', 'which trait fits low O₂?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    cockle(78, 94, 26, true) +
    path('M132,94 Q162,72 192,94 Q162,116 132,94 Z M192,94 L208,82 L208,106 Z', LINE, 2, '#cbd5e1') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Nam nhầm ở đâu?', 'where is Nam wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(18, 52, 210, 62, '#cbd5e1', 'none', 0) +
    rect(18, 114, 210, 50, MUD, 'none', 0) +
    rect(196, 48, 22, 70, SLATE, LINE, 2, 2) +
    cockle(96, 114, 24, false) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bít cống 2 tuần thì sao?', 'gate shut 2 weeks: what?', RED),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#fff7ed', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 38, '50 m² × 200', '50 m² × 200', AMBER) +
    rect(206, 14, 186, 64, '#eff6ff', BLUE, 2, 10, ' class="p4-tile"') +
    lab(299, 38, 'sống 60%', '60% survive', BLUE) +
    rect(8, 88, 186, 64, '#f0fdf4', GREEN, 2, 10, ' class="p4-tile"') +
    lab(101, 112, '80 con / kg', '80 per kg', GREEN) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 130, '?', RED, 30) +
    lab(200, 198, 'thu được bao nhiêu kg?', 'how many kg harvested?', RED),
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
      ['A', '5', '2'],
      ['B', '1', '20'],
      ['C', '4', '15'],
      ['D', '2', '12']
    ];
    var s = lab(52, 28, 'Vuông', 'Pond', INK) +
      lab(176, 28, 'O₂ (mg/lít)', 'O₂ (mg/L)', BLUE) +
      lab(314, 28, 'Bùn (cm)', 'Mud (cm)', AMBER) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 68 * i;
      s += rect(4, y0, 392, 64, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-pond="' + r[0] + '" data-o2="' + r[1] + '" data-mud="' + r[2] + '"') +
        same(52, y0 + 40, r[0], INK) +
        same(176, y0 + 40, r[1], INK) +
        same(314, y0 + 40, r[2], INK);
    });
    return card(s + lab(200, 364, 'chọn vuông nuôi nào?', 'which pond fits best?', BLUE), 404);
  })();

  var figA1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(18, 54, 210, 60, WATER, 'none', 0) +
    rect(18, 114, 210, 50, MUD, 'none', 0) +
    cockle(64, 114, 20, true) +
    cockle(168, 114, 20, false) +
    rect(176, 36, 46, 20, SLATE, LINE, 1.8, 3) +
    go(172, 46, 152, 72, AMBER, 3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 102, 146, '#f8fafc', LINE, 2, 10) +
    cockle(50, 76, 14, false) + cockle(84, 114, 14, false) +
    rect(128, 20, 102, 146, '#f8fafc', LINE, 2, 10) +
    cockle(154, 62, 14, false) + cockle(194, 62, 14, false) +
    cockle(154, 114, 14, false) + cockle(194, 114, 14, false) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so thả thưa và dày sao?', 'compare density how?', BLUE),
    246
  );

  var figA3 = card(
    rect(20, 24, 210, 138, '#f8fafc', LINE, 2, 10) +
    /* Chỉ vẽ nồi nắp đậy trung tính trên bếp tắt, KHÔNG vẽ tô sò sống hay vết thương */
    rect(68, 76, 114, 56, '#e2e8f0', LINE, 2.2, 6) +
    path('M60,76 H190 M108,64 H142', LINE, 3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 198, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    238
  );

  var altBlood = q('Con sò huyết hé vỏ màu xám nâu có thịt đỏ cam trong bùn, mũi tên chỉ sang khung phóng to gồm các chấm hồng cầu đỏ giữ chấm oxygen xanh nhạt.',
    'Grey-brown blood cockle in mud with orange-red flesh, arrow pointing to red blood cells holding light-blue oxygen dots.');
  var altMud = q('Hai con sò huyết vùi trong lớp bùn nâu dưới nước xanh dương có các chấm oxygen xanh nhạt và tảo xanh lá.',
    'Two blood cockles burrowed in brown mud under blue water with light-blue oxygen and green algae dots.');
  var altReal = q('Hai khung số thật: gần 90% tế bào máu sò huyết là hồng cầu; xã Thanh Tùng ở Cà Mau nuôi hơn 300 ha.',
    'Two real-figure cards: nearly 90% red blood cells; Thanh Tung in Ca Mau farms over 300 ha.');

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
    id: 'b8-blood-cockle',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Sinh vật và môi trường: con sò huyết nhỏ xíu ngoài chợ sao máu lại đỏ như máu mình?',
      'An Organisms and environment extension: why does a tiny blood cockle have red blood like ours?'),
    terms: [
      q('hồng cầu', 'red blood cell'),
      q('hemoglobin (huyết sắc tố)', 'hemoglobin'),
      q('oxygen', 'oxygen'),
      q('mang', 'gills'),
      q('nhân tố vô sinh', 'abiotic factor'),
      q('giới hạn sinh thái', 'ecological tolerance limit'),
      q('thích nghi', 'adaptation'),
      q('môi trường sống', 'habitat'),
      q('động vật không xương sống', 'invertebrate')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VTV5', verified: '2027-01-01',
        title: q('Nuôi sò huyết chung với tôm cua ở Cà Mau', 'Raising blood cockles with shrimp and crab in Ca Mau (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=ae67wZZmNMY' },
      { kind: 'video', lang: 'en', source: 'Deep Marine Scenes', verified: '2027-01-01',
        title: q('Chuyện về con sò huyết (tiếng Anh)', 'Facts: the blood cockle'),
        url: 'https://www.youtube.com/watch?v=3pxTwBj7D3w' }
    ],
    steps: {
      hook: {
        scenario: q('Đi chợ với mẹ, con thấy thau nghêu với thau sò huyết để cạnh nhau. Cô bán hàng cạy một con nghêu: nước bên trong trong veo. Cạy tới con sò huyết: nước chảy ra đỏ tươi. Hai con đều có hai mảnh vỏ, đều sống dưới biển, mà sao chỉ một con đỏ?',
          'At the market with Mom, you see clams beside blood cockles. The vendor opens a clam: clear liquid inside. She opens a blood cockle: bright red fluid pours out. Both have two shells and live in the sea—why is only one red?'),
        prompt: q('Nước đỏ tươi bên trong con sò huyết thực chất là gì và giúp nó điều gì?',
          'What is the bright red fluid inside a blood cockle, and how does it help?'),
        figure: { svg: figHook, alt: q('Một con nghêu vỏ khép cạnh con sò huyết hé vỏ nhỏ giọt máu đỏ cạnh khung dấu hỏi.', 'A closed shellfish beside an open blood cockle with red blood drops and a question mark.') },
        options: [
          { text: q('Là nước bùn đỏ thấm qua vỏ sò lúc nó vùi mình dưới đáy bãi ven biển', 'It is red mud water that soaked through the shell while buried in coastal mud') },
          { text: q('Là máu có hồng cầu chứa hemoglobin giúp lấy thêm oxygen ở bãi bùn', 'It is blood with hemoglobin red cells that capture oxygen in low-oxygen mud') },
          { text: q('Là nước tảo đỏ mà con sò lọc vào bụng rồi tích trữ lại để dùng dần', 'It is red algae juice the cockle filtered and stored inside its shell for later') }
        ],
        answer: 1,
        reveal: q('Nước đỏ đó là máu có hồng cầu chứa hemoglobin (huyết sắc tố), cùng kiểu chất làm máu người đỏ. Nhờ vậy sò huyết lấy được nhiều oxygen hơn khi sống vùi trong bãi bùn ven biển.',
          'That red fluid is blood packed with hemoglobin-bearing red blood cells, the same kind of pigment that makes human blood red, helping it capture oxygen in coastal mud.')
      },
      explore: {
        intro: q('Con sò mẫu giả sử ở trò 1 hút 600 ml nước qua mang trong một giờ. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The supposed sample cockle in game 1 filters 600 ml of water per hour. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'b8-blood-cockle/lab',
        tasks: [
          { id: 'b8sh-t1', auto: true, text: q('Mở Một giờ hút được bao nhiêu nước? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How much water does it filter in an hour? Get 4 cases right on the first guess.') },
          { id: 'b8sh-t2', auto: true, text: q('Mở Phần nào đang làm việc? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which part is doing the job? Get 4 cases right on the first guess.') },
          { id: 'b8sh-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm lượng nước hút ít đi, nhiều lên hay vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes decrease, increase, or keep water filtered?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Máu đỏ giúp thích nghi với bãi bùn ít oxygen', 'Red blood adapts it to low-oxygen mud'),
            items: [
              { svg: figBlood, alt: altBlood,
                text: q('Máu sò huyết có **hồng cầu** chứa **hemoglobin (huyết sắc tố)** giúp giữ và chở **oxygen** đi khắp thân.', 'Blood cockles have **red blood cells** with **hemoglobin** that bind and carry **oxygen** through the body.') },
              { svg: figMud, alt: altMud,
                text: q('Nó sống vùi trong bùn ven biển, cửa sông; lúc nước ròng lượng oxygen (**nhân tố vô sinh**) rất ít.', 'It burrows in coastal and estuary mud where **oxygen** (an **abiotic factor**) drops low at low tide.') },
              { svg: figMud, alt: altMud,
                text: q('Máu đỏ là đặc điểm **thích nghi** với **môi trường sống**; nó hút nước qua **mang** để ăn tảo li ti.', 'Red blood is an **adaptation** to its **habitat**; it draws water over **gills** to filter tiny algae.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nước đỏ trong con sò là phẩm màu hay bùn đỏ? Không: đó là máu thật có hồng cầu chứa hemoglobin.', 'Is the red liquid food dye or red mud? No: it is real blood filled with hemoglobin-rich red cells.') },
          {
            type: 'check',
            question: mc('b8sh-c1', 'explain',
              q('Giả sử khi hạ oxygen trong bể xuống một nửa, sò huyết hút nước chậm lại và dùng ít oxygen hơn. Vì sao làm vậy lại có lợi?',
                'Suppose researchers halve oxygen in a tank and see blood cockles filter slower and use less oxygen. Why does this help them?'),
              [
                [q('Vì khi oxygen trong bể giảm xuống thì con sò đã ăn no tảo rồi nên tự nghỉ không cần hút thêm', 'Because once tank oxygen drops, the cockle is already full of algae and stops filtering to rest'),
                  q('Đề có nói gì tới thức ăn trong bể không? Thứ gì vừa thay đổi?', 'Does the question mention food in the tank? What is the one thing that changed?')],
                [q('Vì hút nước càng chậm thì mỗi ngụm nước đi qua mang sẽ tự sinh thêm nhiều oxygen hơn hẳn', 'Because filtering water slowly makes each gulp of water create extra oxygen inside the gills'),
                  q('Nước đi qua mang chậm hay nhanh thì lượng oxygen có sẵn trong nước có tự tăng không?', 'Whether water passes slowly or fast, does the oxygen already in it grow by itself?')],
                [q('Hoạt động chậm lại thì cần ít oxygen, giúp nó cầm cự được tới khi nước có lại oxygen', 'Slowing activity lowers oxygen need, helping it hold out until oxygen returns to the water'),
                  q('Giảm hút nước và giảm hoạt động giúp tiết kiệm oxygen để vượt qua lúc nước ròng ít oxygen.', 'Slowing down lowers oxygen demand so the cockle can endure low-oxygen periods.'), true],
                [q('Vì con sò ngủ hẳn luôn nên cơ thể nó không còn cần một chút oxygen nào nữa để sống', 'Because the cockle falls completely asleep so its body needs zero oxygen at all to stay alive'),
                  q('Con sò chỉ dùng ít oxygen hơn chứ có ngừng cần oxygen hoàn toàn được không?', 'The prompt says it uses less oxygen—can a living animal stop needing oxygen altogether?')]
              ],
              q('Khi lượng oxygen trong nước giảm, hoạt động chậm lại giúp con sò tiêu tốn ít oxygen hơn, nhờ đó cầm cự được cho tới khi nước triều mang thêm oxygen về.',
                'Slowing down lowers the cockle’s oxygen consumption, helping it survive until returning tidal water brings fresh oxygen.'),
              { svg: figC1, alt: q('Con sò huyết dưới lớp nước có ít chấm oxygen xanh nhạt cạnh khung dấu hỏi.', 'Blood cockle in mud under water with sparse oxygen dots beside a question mark.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật về sò huyết', 'Two real numbers on blood cockles'),
            items: [
              { svg: figRealNum, alt: altReal,
                text: q('Nghiên cứu cho thấy gần 90% tế bào trong máu sò huyết là hồng cầu.', 'Research shows nearly 90% of blood cockle blood cells are red blood cells.') },
              { svg: figRealNum, alt: altReal,
                text: q('Xã Thanh Tùng ở Cà Mau nuôi sò huyết chung tôm cua trên hơn 300 ha.', 'Thanh Tung commune in Ca Mau farms blood cockles with shrimp and crab across over 300 ha.') },
              { svg: figMud, alt: altMud,
                text: q('Mỗi ha ở đó thu chừng 1 tới 1,5 tấn sò huyết mỗi năm.', 'Each hectare there yields roughly 1 to 1.5 tonnes of blood cockles per year.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Đã là sò thì con nào máu cũng đỏ? Không: phần lớn loài nghêu, sò khác có máu không đỏ.', 'Do all clams and cockles have red blood? No: most other bivalves lack hemoglobin and have non-red blood.') },
          {
            type: 'check',
            question: mc('b8sh-c2', 'real-world',
              q('Giả sử phòng thí nghiệm muốn biết có đúng nước ấm làm sò huyết chịu thiếu oxygen kém hơn không. Cách nào chắc nhất?',
                'Suppose a lab wants to test whether warm water makes blood cockles tolerate low oxygen worse. Which test is clearest?'),
              [
                [q('20 bể cùng oxygen thấp, cùng cỡ sò: 10 bể 15 °C và 10 bể 25 °C; sau 2 ngày đếm con còn khép vỏ khi chạm nhẹ', '20 low-oxygen tanks, equal cockle size: 10 at 15 °C, 10 at 25 °C; after 2 days count shells shutting on touch'),
                  q('Giữ cùng mức oxygen thấp và cùng cỡ sò, chỉ đổi nhiệt độ giữa 10 bể 15 °C và 10 bể 25 °C mới tách rõ tác động nước ấm.', 'Matching low oxygen and cockle size across 10 tanks at 15 °C vs 10 at 25 °C isolates temperature cleanly.'), true],
                [q('So 10 bể nước ấm 25 °C có mức oxygen rất thấp với 10 bể nước mát 15 °C được sục đủ oxygen đầy đủ', 'Compare 10 warm 25 °C tanks with very low oxygen against 10 cool 15 °C tanks supplied with full oxygen'),
                  q('Đổi cả nhiệt độ lẫn lượng oxygen thì sao biết sò yếu đi là do nước ấm hay do thiếu oxygen?', 'Changing both temperature and oxygen mixes two factors—how could you tell which caused the effect?')],
                [q('Chỉ nuôi thử 10 bể nước ấm 25 °C có mức oxygen thấp rồi sau 2 ngày đếm số con còn khép vỏ lại', 'Test only 10 warm 25 °C tanks with low oxygen and after 2 days count how many cockles still shut'),
                  q('Không có nhóm bể 15 °C đối chứng thì lấy gì so sánh để kết luận nước ấm kém hơn nước mát?', 'Without cool 15 °C control tanks, what can you compare the warm tanks against?')],
                [q('Ra chợ hỏi mười cô bán hải sản xem họ thấy sò huyết ngày trời nắng nóng có mau yếu hơn không', 'Ask ten seafood vendors at the market whether blood cockles seem to weaken faster on hot sunny days'),
                  q('Lời kể ngoài chợ trộn lẫn chuyện vận chuyển và bảo quản, không đo được trực tiếp mức oxygen trong bể.', 'Market impressions mix transport and storage—they cannot control tank oxygen directly.')]
              ],
              q('Dùng 20 bể có cùng mức oxygen thấp và cùng cỡ sò, chia 10 bể 15 °C với 10 bể 25 °C rồi sau 2 ngày đếm số con còn phản ứng khép vỏ khi chạm nhẹ.',
                'Use 20 equal low-oxygen tanks with same-sized cockles—10 at 15 °C and 10 at 25 °C—and count how many still close on gentle touch after 2 days.'),
              { svg: figC2, alt: q('Hai nhóm bể thí nghiệm đặt cạnh nhau: bể trái 15 °C và bể phải 25 °C có sò huyết cạnh dấu hỏi.', 'Two test tank setups side by side: left 15 °C and right 25 °C containing blood cockles beside a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không tự xuống bãi bùn. Có người bị lún: đừng chạy ra, gọi người lớn và gọi 114 hoặc 113. Sò phải nấu chín kĩ, không ăn sò tái.',
            'Never enter mudflats alone. If someone sinks: do not run in, call adults and 114 or 113. Cook cockles thoroughly; never eat them rare.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: hồng cầu hemoglobin lấy oxygen ở bãi bùn, gần 90% tế bào máu, nấu chín kĩ.', 'Summary: hemoglobin red cells capture oxygen in mud, ~90% cells, cook thoroughly.') },
        keyPoints: [
          { svg: figBlood, alt: altBlood, text: q('Máu sò huyết đỏ nhờ hồng cầu chứa hemoglobin chở oxygen.', 'Cockle blood is red from hemoglobin red cells carrying oxygen.') },
          { svg: figMud, alt: altMud, text: q('Máu đỏ giúp sò thích nghi với bãi bùn ít oxygen.', 'Red blood adapts blood cockles to low-oxygen coastal mudflats.') },
          { svg: figRealNum, alt: altReal, text: q('Gần 90% tế bào trong máu sò huyết là hồng cầu.', 'Nearly 90% of blood cockle blood cells are red cells.') },
          { svg: figRealNum, alt: altReal, text: q('Xã Thanh Tùng (Cà Mau) nuôi hơn 300 ha sò huyết.', 'Thanh Tung in Ca Mau farms over 300 ha of cockles.') },
          { svg: figA3, alt: q('Không tự xuống bãi bùn; sò phải nấu chín kĩ, không ăn tái.', 'Stay off mudflats; always cook cockles fully, never eat rare.'), text: q('Không tự xuống bãi bùn; nấu chín kĩ, không ăn sò tái.', 'Never enter mudflats; cook cockles thoroughly, never eat them rare.') }
        ],
        links: [
          { lesson: 'b8-ecological-factors', note: q('Nối bài Nhân tố sinh thái: lượng oxygen là nhân tố vô sinh có giới hạn sinh thái.', 'Links to Ecological factors: dissolved oxygen is an abiotic factor with tolerance limits.') },
          { lesson: 'b8-environment', note: q('Nối bài Môi trường sống: máu đỏ là đặc điểm thích nghi với bãi bùn ven biển.', 'Links to Environment: red blood adapts the cockle to coastal mud habitats.') }
        ]
      },
      practice: {
        questions: [
          mc('b8sh-p1', 'connect',
            q('Nối với bài Nhân tố sinh thái: máu đỏ giúp sò huyết sống được lúc ít oxygen. Đặc điểm nào cũng giúp sinh vật vượt qua ĐÚNG nhân tố đó?',
              'Link to Ecological factors: red blood helps blood cockles cope with low oxygen. Which trait helps an organism cope with the EXACT same factor?'),
            [
              [q('Lá cây xương rồng ở vùng khô hạn thu nhỏ lại thành gai cứng để giảm bớt sự thoát hơi nước', 'Cactus leaves in dry deserts shrink into sharp spines to reduce water loss through transpiration'),
                q('Gai xương rồng giúp cây thích nghi với nhân tố thiếu nước hay nhân tố thiếu oxygen?', 'Do cactus spines adapt to scarce water or to scarce oxygen?')],
              [q('Rễ cây bần đâm ngược lên khỏi lớp bùn ngập nước để trực tiếp lấy không khí giàu oxygen', 'Mangrove apple roots grow upward out of waterlogged mud to take in oxygen-rich air directly'),
                q('Cả máu đỏ của sò huyết lẫn rễ thở cây bần đều giúp thích nghi với bãi bùn thiếu oxygen.', 'Both cockle red blood and upward mangrove breathing roots adapt to low-oxygen mud.'), true],
              [q('Lớp mỡ dưới da rất dày của loài gấu trắng ở Bắc Cực giúp giữ ấm cơ thể giữa trời băng giá', 'A thick fat layer under a polar bear’s skin keeps its body warm in freezing Arctic weather'),
                q('Lớp mỡ dày của gấu trắng ứng phó với nhân tố nhiệt độ lạnh hay nhân tố thiếu oxygen?', 'Does thick polar bear fat cope with freezing temperature or with low oxygen?')],
              [q('Đôi mắt rất to của loài cú mèo giúp thu được nhiều ánh sáng hơn khi bay đi săn mồi ban đêm', 'An owl’s large eyes gather more light when flying out to hunt prey in the dark at night'),
                q('Mắt to của cú mèo thích nghi với nhân tố ánh sáng yếu hay nhân tố thiếu oxygen?', 'Do an owl’s large eyes adapt to dim light or to low oxygen?')]
            ],
            q('Rễ thở cây bần đâm ngược lên khỏi lớp bùn ngập nước để lấy oxygen, cùng vượt qua nhân tố vô sinh thiếu oxygen như máu đỏ của sò huyết.',
              'Mangrove apple roots grow above waterlogged mud to take in oxygen, coping with the exact same low-oxygen abiotic factor as the blood cockle.'),
            { svg: figP1, alt: q('Khối hình chữ nhật trung tính nằm trên lớp bùn nâu dưới hai chấm oxygen xanh nhạt cạnh dấu hỏi.', 'Neutral rectangle resting on brown mud beneath two light-blue oxygen dots beside a question mark.') }),
          mc('b8sh-p2', 'find-error',
            q('Bạn Nam nói: “Sò huyết có máu đỏ giống con cá nên nó phải thuộc cùng nhóm động vật có xương sống với con cá.” Bạn Nam nhầm ở đâu?',
              'Nam says: “Blood cockles have red blood like fish, so they must belong to the vertebrate group with fish.” Where is Nam wrong?'),
            [
              [q('Nhầm vì sò huyết ở trong bùn còn con cá bơi trong nước, hai chỗ ở khác nhau thì khác nhóm', 'Wrong because the cockle lives in mud and the fish swims in water, and different homes mean different groups'),
                q('Con cá voi với con cá chép cùng ở dưới nước. Chỗ ở có quyết định nhóm không?', 'A whale and a carp both live in water. Does where they live decide their group?')],
              [q('Nhầm vì máu sò huyết nhạt màu hơn máu cá, phải đỏ đậm bằng nhau mới được xếp chung nhóm', 'Wrong because cockle blood is paler than fish blood, and only equally dark red blood counts as one group'),
                q('Giả sử máu hai con đỏ y như nhau thì đã đủ để xếp chung nhóm chưa?', 'Suppose the two bloods were exactly the same red. Would that be enough to group them together?')],
              [q('Nhầm vì con sò nhỏ hơn con cá nhiều, mà con vật nhỏ xíu thì phải xếp riêng với con vật to', 'Wrong because a cockle is much smaller than a fish, and tiny animals must be grouped apart from big ones'),
                q('Con cá bảy màu còn nhỏ hơn nhiều con sò. Vậy to hay nhỏ có quyết định nhóm không?', 'A guppy is smaller than many cockles. So does size decide the group?')],
              [q('Nhầm vì xếp nhóm theo có xương sống hay không; con sò không có xương sống nào nên là động vật không xương sống', 'Wrong because grouping depends on having a backbone; a cockle has none and is an invertebrate'),
                q('Màu máu không quyết định nhóm xương sống; sò huyết không có xương sống nên thuộc động vật không xương sống.', 'Blood colour does not make an animal a vertebrate; without a backbone, the cockle is an invertebrate.'), true]
            ],
            q('Xếp nhóm động vật có xương sống hay không xương sống dựa vào việc có cột sống hay không, không dựa vào màu máu. Sò huyết không có xương sống nên là động vật không xương sống.',
              'Grouping vertebrates vs invertebrates depends on having a backbone, not blood colour. A blood cockle has no backbone, so it is an invertebrate.'),
            { svg: figP2, alt: q('Con sò huyết đặt cạnh hình phác thảo con cá màu xám cạnh khung dấu hỏi.', 'Blood cockle drawn beside a grey fish outline and a question mark.') }),
          mc('b8sh-p3', 'what-if',
            q('Giả sử cửa cống của vuông nuôi bị bít, nước không ra vô suốt hai tuần, oxygen sát đáy gần bằng 0 cả ngày lẫn đêm. Sò huyết ở đó ra sao?',
              'Suppose a pond’s sluice gate stays blocked for two weeks with no water exchange and bottom oxygen nearly 0 day and night. What happens to the cockles?'),
            [
              [q('Chết dần: chịu được vài giờ ít oxygen không có nghĩa chịu được mãi, vì đã vượt giới hạn sinh thái', 'They die off: tolerating a few low-oxygen hours does not mean forever—it exceeds their tolerance limit'),
                q('Máu đỏ chỉ giúp sò cầm cự lúc thiếu oxygen tạm thời; thiếu suốt hai tuần vượt quá giới hạn sinh thái.', 'Red blood helps through temporary drops, not two straight weeks near 0—that exceeds tolerance limits.'), true],
              [q('Vẫn sống khoẻ bình thường suốt hai tuần vì chỉ cần có máu đỏ là sò huyết không bao giờ thiếu oxygen', 'They stay completely healthy all two weeks because red blood means cockles never run short of oxygen'),
                q('Máu đỏ giữ oxygen lấy từ nước. Khi nước gần như không còn oxygen thì nó giữ được gì?', 'Red blood holds oxygen taken from the water. What can it hold when the water has almost none?')],
              [q('Chỉ lớn chậm hơn chút thôi, vì nó ăn thêm vụn hữu cơ để bù cho phần oxygen bị thiếu mỗi ngày', 'They only grow a bit slower, because they eat extra organic scraps to make up for the oxygen missing each day'),
                q('Thức ăn có làm thay được việc của oxygen trong cơ thể không?', 'Can food do the job that oxygen does in the body?')],
              [q('Vẫn ổn, vì máu làm thêm thật nhiều hồng cầu nên giữ đủ oxygen dùng cho trọn hai tuần đó', 'They cope, because the blood makes so many more red cells that it stores oxygen for the whole two weeks'),
                q('Có thêm chỗ chứa mà ngoài nước gần như không còn gì để lấy thì chứa được bao nhiêu?', 'With more room to store but almost nothing in the water to take, how much could they store?')]
            ],
            q('Sò huyết sẽ chết dần. Máu đỏ giúp nó chịu được vài giờ nước ròng ít oxygen, nhưng oxygen gần bằng 0 suốt hai tuần đã vượt xa giới hạn sinh thái của loài.',
              'The cockles will die off. Red blood helps them endure a few low-oxygen hours, yet two weeks near 0 oxygen exceeds their ecological tolerance limit.'),
            { svg: figP3, alt: q('Vuông nuôi có cửa cống đóng kín, lớp nước xám đục và con sò huyết khép vỏ dưới bùn cạnh dấu hỏi.', 'Pond with closed sluice gate, dull grey water, and a closed cockle in mud beside a question mark.') }),
          {
            id: 'b8sh-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một ô bãi rộng 50 m², thả 200 con sò giống mỗi m², tới lúc thu còn sống 60%, cỡ thu là 80 con mỗi kg. Hỏi thu được mấy kg?',
              'Suppose a 50 m² plot is stocked with 200 seed cockles per m², 60% survive to harvest, and harvest size is 80 cockles per kg. How many kg are harvested?'),
            figure: { svg: figP4, alt: q('Ba ô số liệu: 50 m² nhân 200; sống 60%; 80 con mỗi kg; và ô dấu hỏi số kg thu được.', 'Three data tiles: 50 m² times 200; 60% survive; 80 per kg; plus a question mark for kg.') },
            answer: 75, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 125, feedback: q('Con số này là khi mọi con đều sống tới lúc thu. Đề nói còn sống bao nhiêu?', 'That number means every cockle lived to harvest. What share does the question say survived?') },
              { value: 50, feedback: q('Con đang tính phần còn sống hay phần đã chết?', 'Are you counting the ones that lived or the ones that died?') },
              { value: 6000, feedback: q('Đề hỏi mấy con hay mấy kg?', 'Does the question ask how many cockles or how many kg?') }
            ],
            wrongFeedback: q('Chưa đúng. Con thử từng bước: thả bao nhiêu con, còn sống bao nhiêu con, rồi chừng đó nặng mấy kg?', 'Not yet. Go step by step: how many were stocked, how many survived, then how many kg is that?'),
            hint: q('Thử tính cho 1 m² trước: thả bao nhiêu con, tới lúc thu còn mấy con?', 'Try 1 m² first: how many were stocked there, and how many were left at harvest?'),
            explain: q('Tổng số con thả là 50 × 200 = 10 000 con; số con còn sống là 10 000 × 60% = 6 000 con. Số kg thu được là 6 000 : 80 = 75 kg.',
              'Total stocked is 50 × 200 = 10,000; surviving cockles are 10,000 × 60% = 6,000. Dividing by 80 per kg gives 6,000 / 80 = 75 kg.')
          },
          {
            id: 'b8sh-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng đường đi của một chút oxygen vào cơ thể con sò huyết theo đúng thứ tự.',
              'Put these 5 stages of oxygen entering a blood cockle’s body in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Nước triều mang oxygen tới', 'Tidal water brings oxygen in') },
              { text: q('Sò hé vỏ, hút nước vô', 'The cockle opens slightly and draws water in') },
              { text: q('Oxygen từ nước qua mang vô máu', 'Oxygen passes from water across gills into blood') },
              { text: q('Hồng cầu giữ lấy oxygen', 'Red blood cells bind the oxygen') },
              { text: q('Máu đưa oxygen tới khắp thân', 'Blood carries oxygen throughout the body') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Nước triều mang oxygen tới, sò hé vỏ hút nước vô, oxygen qua mang vào máu, được hồng cầu giữ lấy rồi máu đưa tới khắp thân.',
              'Tidal water brings oxygen, the cockle draws water in, oxygen crosses the gills into blood, red cells bind it, and blood delivers it body-wide.')
          },
          mc('b8sh-p6', 'real-world',
            q('Bảng bốn vuông giả sử (oxygen 1 tới 5 mg mỗi lít, bùn 2 tới 20 cm): chủ vuông cần ít nhất 3 mg oxygen mỗi lít và bùn dày ít nhất 10 cm. Chọn vuông nào?',
              'Four supposed ponds (oxygen 1 to 5 mg per litre, mud 2 to 20 cm): the farmer needs at least 3 mg oxygen per litre and at least 10 cm mud. Which pond?'),
            [
              [q('Vuông A, vì oxygen sát đáy tới 5 mg mỗi lít là giàu oxygen nhất trong cả bốn vuông ở bảng', 'Pond A, because 5 mg oxygen per litre is the richest oxygen level among all four ponds'),
                q('Vuông A giàu oxygen. Còn lớp bùn 2 cm thì đã tới mức 10 cm chưa?', 'Pond A is rich in oxygen. But does 2 cm of mud reach the 10 cm needed?')],
              [q('Vuông B, vì lớp bùn mềm dày tới 20 cm là sâu nhất giúp sò huyết dễ vùi mình nhất', 'Pond B, because 20 cm of soft mud is the deepest layer for cockles to burrow easily'),
                q('Vuông B đủ bùn. Còn oxygen 1 mg mỗi lít thì so với mức cần ra sao?', 'Pond B has enough mud. But how does 1 mg of oxygen per litre compare with the need?')],
              [q('Vuông C, vì oxygen 4 mg mỗi lít và bùn dày 15 cm đều đạt đủ cả hai yêu cầu của chủ vuông', 'Pond C, because 4 mg oxygen per litre and 15 cm mud both meet the farmer’s two targets'),
                q('Vuông C đạt cả hai: oxygen 4 mg là hơn 3 mg, và bùn 15 cm là hơn 10 cm.', 'Pond C meets both: 4 mg of oxygen is more than 3, and 15 cm of mud is more than 10.'), true],
              [q('Vuông D, vì lớp bùn dày 12 cm đạt yêu cầu và lượng oxygen cao gấp đôi so với vuông B', 'Pond D, because 12 cm of mud meets the depth rule and oxygen is double Pond B’s level'),
                q('Chủ vuông đâu hỏi hơn vuông B. So 2 mg với mức cần thì sao?', 'The farmer does not ask about beating pond B. How does 2 mg compare with the need?')]
            ],
            q('Vuông A quá ít bùn (2 < 10 cm); vuông B và D quá ít oxygen (1 và 2 < 3 mg/lít). Chỉ vuông C (oxygen 4 mg/lít; bùn 15 cm) đạt cả hai yêu cầu.',
              'Pond A has too little mud (2 < 10 cm); Ponds B and D lack oxygen (1 and 2 < 3 mg/L). Only Pond C (4 mg/L oxygen; 15 cm mud) passes both.'),
            { svg: figP6, alt: q('Bảng bốn vuông nuôi giả sử A, B, C, D với hai cột oxygen sát đáy (mg mỗi lít) và độ dày bùn mềm (cm).', 'Table of four supposed ponds A, B, C, D showing bottom oxygen (mg/L) and soft mud depth (cm).') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử tại vuông nuôi sò huyết, cùng một tình huống thực tế trên mâm cơm gia đình.',
          'Two supposed shellfish-farming cases, plus one real-life moment at the family dinner table.'),
        questions: [
          mc('b8sh-a1', 'real-world',
            q('Giả sử trong vuông nuôi, sò góc trái khoẻ, sò góc phải chết nhiều dần từ hôm đặt ống xả nước ao tôm ở góc đó. Nghi gì và kiểm sao?',
              'Suppose in a pond, cockles on the left stay healthy while those on the right die off after a shrimp-pond outlet pipe is placed there. Suspect what and test how?'),
            [
              [q('Nghi góc phải nắng gắt hơn; cán bộ đo nhiệt độ nước góc phải đúng một buổi trưa rồi kết luận', 'Suspect stronger sun on the right; staff measure the water temperature there on one noon only, then decide'),
                q('Chỉ đo góc phải thì lấy gì so? Coi lại đề: sò bắt đầu chết từ hôm nào, hôm đó có gì mới?', 'With only the right corner measured, what do you compare with? When did the deaths start, and what was new that day?')],
              [q('Nghi sò giống góc phải yếu sẵn; thả thêm giống mới vô đúng góc đó rồi chờ coi có chết nữa không', 'Suspect weak seed on the right; add fresh seed to that same corner and wait to see if they die too'),
                q('Nếu giống mới cũng chết thì con biết thêm được nguyên nhân nào chưa?', 'If the fresh seed dies too, have you learned what the cause is?')],
              [q('Nghi cua cắn sò góc phải; đặt bẫy cua ở góc trái một đêm rồi đếm coi bắt được mấy con', 'Suspect crabs on the right; set crab traps in the left corner for one night and count the catch'),
                q('Bẫy đặt ở góc trái thì có cho biết chuyện ở góc phải không?', 'Do traps in the left corner tell you what happens in the right one?')],
              [q('Nghi nước xả làm đáy thiếu oxygen; cán bộ đo oxygen 5 điểm mỗi góc, dẫn qua ao lắng 3 tuần, đếm sò chết mỗi tuần', 'Suspect discharge lowers oxygen; measure 5 spots per corner, route via settling pond 3 weeks, count deaths'),
                q('Đo oxygen sát đáy 5 điểm mỗi góc rồi dẫn nước xả qua ao lắng 3 tuần và đếm sò chết mỗi tuần kiểm chứng đúng nguyên nhân.', 'Measuring bottom oxygen at 5 points per corner and routing discharge through a settling pond for 3 weeks tests the cause cleanly.'), true]
            ],
            q('Nghi nước xả ao tôm làm đáy góc phải thiếu oxygen. Cán bộ thuỷ sản đo oxygen sát đáy ở 5 điểm mỗi góc, rồi dẫn ống xả qua ao lắng 3 tuần và đếm sò chết mỗi tuần ở cả hai góc.',
              'Suspect shrimp-pond discharge depletes bottom oxygen on the right. Fisheries staff measure bottom oxygen at 5 points per corner, route the pipe through a settling pond for 3 weeks, and count weekly deaths in both corners.'),
            { svg: figA1, alt: q('Vuông nuôi có sò góc trái hé vỏ, góc phải có ống xả đổ xuống và sò khép vỏ cạnh dấu hỏi.', 'Pond showing open cockle on the left and a discharge pipe above a closed cockle on the right beside a question mark.') }),
          mc('b8sh-a2', 'real-world',
            q('Giả sử trại muốn biết thả thưa 200 con mỗi m² hay thả dày 400 con mỗi m² thì sò lớn mau hơn. So sao cho công bằng?',
              'Suppose a farm wants to know whether stocking 200 cockles per m² or 400 per m² grows faster. How compare fairly?'),
            [
              [q('Thả 200 con mỗi m² ở vuông nước sạch giàu tảo, còn thả 400 con mỗi m² ở vuông khác nước đục ít tảo', 'Stock 200 per m² in a clean algae-rich pond and 400 per m² in a different murky pond with little algae'),
                q('Khác vuông và khác lượng thức ăn tảo thì sao biết sò lớn nhanh là do thả thưa hay do vuông tốt hơn?', 'Different ponds and algae levels mix variables—how could you isolate stocking density?')],
              [q('Cùng vuông, cùng lứa giống, mỗi kiểu 5 ô xen kẽ, sau 3 tháng mỗi ô cân 50 con để so sánh', 'Same pond, same seed batch, 5 alternating plots per density; after 3 months weigh 50 cockles per plot'),
                q('Cùng vuông, cùng lứa giống, bố trí 5 ô xen kẽ mỗi kiểu rồi cân 50 con mỗi ô sau 3 tháng loại bỏ sai lệch vị trí.', 'Same pond, same seed batch, 5 alternating plots each, weighing 50 cockles per plot after 3 months is fair.'), true],
              [q('Chỉ thả 1 ô 200 con mỗi m² sát cửa cống rồi sau 3 tháng cân thử 5 con to nhất đem so với năm ngoái', 'Stock just 1 plot of 200 per m² near the gate, then weigh the 5 biggest after 3 months vs last year'),
                q('Chỉ 1 ô, không có ô 400 con cùng lúc và chỉ chọn 5 con to nhất thì có công bằng không?', 'One plot, no 400-per-m² control, and picking only the 5 biggest is biased—right?')],
              [q('Cùng một vuông, nửa trái thả thưa, nửa phải thả dày, sau 3 tháng đứng nhìn coi bên nào to con hơn', 'Same pond, left half sparse and right half dense; after 3 months just look to see which side seems bigger'),
                q('Nhìn bằng mắt thì chắc tới đâu? Lỡ nửa trái vốn nhiều tảo hơn thì sao?', 'How sure can looking be? What if the left half simply has more algae?')]
            ],
            q('Làm trong cùng vuông nuôi với cùng lứa sò giống, chia mỗi kiểu 200 và 400 con mỗi m² thành 5 ô xen kẽ nhau, rồi sau 3 tháng cân 50 con ở mỗi ô để so.',
              'Use the same pond and seed batch, arrange 5 alternating plots of 200 and 400 per m², and after 3 months weigh 50 cockles from each plot to compare.'),
            { svg: figA2, alt: q('Hai ô nuôi đặt cạnh nhau: ô trái có ít con sò thưa, ô phải có nhiều con sò dày cạnh dấu hỏi.', 'Two plots side by side: left sparse with fewer cockles, right crowded with more cockles beside a question mark.') }),
          {
            id: 'b8sh-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ thấy dĩa sò huyết mới nhúng sơ, nước còn đỏ, đòi ăn liền vì “đỏ mới bổ”. Con nói gì và làm gì?',
              'A young sibling sees a plate of barely blanched blood cockles still red inside and wants to eat them right away, saying “red is healthier”. What do you say and do?'),
            figure: { svg: figA3, alt: q('Chiếc nồi đậy nắp màu trung tính đặt trên bếp tắt cạnh khung dấu hỏi.', 'Neutral covered cooking pot on a switched-off stove beside a question mark.') },
            points: [
              q('Kêu em khoan ăn ngay, không ăn sò tái còn đỏ.', 'Tell them to wait and never eat rare, undercooked cockles.'),
              q('Giải thích sò lọc nước để ăn nên dễ giữ vi khuẩn, phải nấu chín kĩ.', 'Explain cockles filter water so they can hold germs and must be cooked thoroughly.'),
              q('Nhờ người lớn nấu lại cho chín kĩ, con nào không mở miệng thì bỏ.', 'Ask an adult to recook them fully and discard any shell that stays shut.')
            ],
            model: q('Khoan ăn em ơi, sò mới nhúng sơ còn tái ăn dễ đau bụng lắm! Sò sống dưới bùn lọc nước để ăn nên có thể giữ vi khuẩn trong mình, không phải còn đỏ là bổ hơn đâu. Để mình nhờ mẹ nấu lại cho chín kĩ hẳn rồi mới ăn, con nào không mở miệng thì bỏ nha.',
              'Wait—do not eat those yet! Barely blanched cockles can make you sick because cockles filter muddy water for food and may hold germs; staying red does not make them healthier. Let us ask Mom to cook them thoroughly and throw out any that stay shut.'),
            explain: q('Câu trả lời tốt khuyên em khoan ăn sò tái, giải thích sò lọc nước có thể mang vi khuẩn cần nấu chín kĩ, rồi nhờ người lớn nấu lại và bỏ con không mở miệng.',
              'A strong answer stops the child from eating rare cockles, explains that filter-feeding shellfish can carry germs and need thorough cooking, and asks an adult to recook them and discard unopened shells.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (làm trong phòng khách, chỉ đi bộ, không chạy): vo 20 viên giấy nhỏ làm "oxygen" để ở bàn bên này; đặt cái tô ở bàn cách đó 3 m; kiểu 1 mỗi chuyến chỉ cầm 1 viên; kiểu 2 mỗi chuyến đựng 4 viên trong cái chén nhựa; bấm giờ 1 phút, đếm số viên đưa tới; mỗi kiểu 3 lượt, kẻ bảng; viết 2 câu: kiểu nào đưa được nhiều hơn, và cái chén giống thứ gì trong máu sò huyết.',
          'At-home task (in the living room, walking only—no running): roll 20 small paper balls as "oxygen" on one table; place a bowl on another table 3 m away; mode 1 carry only 1 ball per trip; mode 2 carry 4 balls in a plastic cup; time 1 min and count balls delivered; do 3 runs per mode and make a table; write 2 sentences on which mode delivered more and what part of cockle blood the cup matches.')
      },
      review: {
        cards: [
          { id: 'b8sh-r1', front: q('Vì sao sò huyết có máu đỏ tươi giống máu người?', 'Why does a blood cockle have bright red blood like humans?'),
            back: q('Vì trong máu sò huyết có hồng cầu chứa hemoglobin (huyết sắc tố), cùng kiểu chất làm máu người đỏ.', 'Because its blood has red blood cells packed with hemoglobin, the same kind of pigment that makes human blood red.') },
          { id: 'b8sh-r2', front: q('Máu đỏ giúp sò huyết thích nghi thế nào với nơi nó sống?', 'How does red blood help blood cockles adapt to their habitat?'),
            back: q('Sò sống vùi trong bùn ven biển nơi có lúc rất ít oxygen; máu đỏ giúp lấy được nhiều oxygen hơn.', 'They burrow in coastal mud where oxygen drops low; red blood helps capture more oxygen.') },
          { id: 'b8sh-r3', front: q('Sò huyết kiếm ăn bằng cách nào?', 'How do blood cockles feed?'),
            back: q('Nó hé vỏ hút nước chảy qua mang, giữ lại tảo li ti và vụn hữu cơ trong nước để ăn.', 'They slightly open their shells, draw water across their gills, and filter out tiny algae and organic bits.') },
          { id: 'b8sh-r4', front: q('Hồng cầu chiếm bao nhiêu trong máu sò huyết, và vùng nào ở Cà Mau nuôi nhiều?', 'What share of blood cockle blood cells are red cells, and where in Ca Mau are they widely farmed?'),
            back: q('Gần 90% tế bào máu là hồng cầu; xã Thanh Tùng (Cà Mau) nuôi hơn 300 ha, đạt 1 tới 1,5 tấn mỗi ha mỗi năm.', 'Nearly 90% are red cells; Thanh Tung in Ca Mau farms over 300 ha, yielding 1 to 1.5 tonnes per ha yearly.') },
          { id: 'b8sh-r5', front: q('Cần nhớ quy tắc an toàn nào khi gặp bãi bùn và khi ăn sò huyết?', 'What safety rules apply to mudflats and eating blood cockles?'),
            back: q('Không tự xuống bãi bùn. Có người bị lún: đừng chạy ra, gọi người lớn và gọi 114 hoặc 113. Sò phải nấu chín kĩ, không ăn sò tái.', 'Never enter mudflats alone. If someone sinks: do not run in, call adults and 114 or 113. Cook cockles thoroughly; never eat them rare.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
