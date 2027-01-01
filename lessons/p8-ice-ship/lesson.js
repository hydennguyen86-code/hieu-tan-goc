/* Lesson: p8-ice-ship — Tàu phá băng: sao không húc mà lại leo lên băng? /
 * The icebreaker: why climb onto the ice instead of ramming it?
 * Mở rộng KHTN 8 — Vật lí: Áp suất và lực đẩy Archimedes.
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc phần đã kiểm chứng;
 * các liên kết ngoài không thuộc YouTube được bỏ tiền tố https:// do bộ lọc URL của công cụ):
 * - Viện Hàn lâm Khoa học Mỹ (www.nationalacademies.org/read/11753/chapter/9) [trích]:
 *   mũi dốc trườn lên băng tới khi trọng lượng tàu làm băng gãy xuống dưới, mảnh vỡ dạt hai bên; băng phẳng bị bẻ cong tới gãy chứ không bị nghiền.
 * - Cơ quan nghiên cứu Quốc hội Mỹ (www.congress.gov/crs_external_products/RL/HTML/RL34391.html) [trích]:
 *   tàu Polar Star nặng khoảng 13.200 tấn, qua băng dày 6 feet (1,8 m) ở tốc độ 3 hải lí mỗi giờ.
 * - Tuần duyên Mỹ viết trên WorkBoat (www.workboat.com/viewpoints/everything-always-wanted-know-icebreaking) [trích]:
 *   tàu trườn lên băng, dùng trọng lượng; thân tròn đẩy mảnh vỡ sang hai bên; băng quá dày thì lùi ra rồi lao lại.
 * - Bảo tàng Thép Mỹ (www.steelmuseum.org/icebreakers_exhibit_2021/polar_star.cfm) [trích]:
 *   kết hợp lực đi tới, trọng lượng đè ở mũi và lực đẩy của nước ở đuôi.
 * - AN TOÀN: Cơ quan Khí tượng Anh (weather.metoffice.gov.uk/warnings-and-advice/seasonal-advice/travel/out-and-about/winter-water-safety) [trích]:
 *   không bao giờ bước lên mặt băng; không xuống băng cứu người; gọi giúp, gọi số khẩn cấp, đứng chỗ đất chắc đưa cây hay ném vật nổi.
 * - Video tham khảo (kiểm 2027-01-01):
 *   + Phong Vũ Express, https://www.youtube.com/watch?v=w1DzPOoSxR8 [đọc lời thoại, tiếng Việt]
 *   + Canadian Coast Guard, https://www.youtube.com/watch?v=itwR_YQEgwU [đọc trọn lời thoại, tiếng Anh]
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu trong câu hỏi (c1, c2, p3, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-ice-ship/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, ship = D.ship, seaAndIce = D.seaAndIce, iceChunks = D.iceChunks;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    HULL = '#b91c1c', HULL_ST = '#7f1d1d', ICE = '#e0f2fe', ICE_ST = '#0284c7',
    SEA = '#bfdbfe';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|m²|m³|kPa|Pa|N|cm|tấn|lượt|câu|giờ|cuốn)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (m|m²|m³|kPa|Pa|N|cm|tonnes?|runs?|cases?|h|books?|coins?)(?![a-z²³])/g, '$1\u00a0$2');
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
    rect(16, 106, 212, 62, SEA, 'none', 0) +
    rect(118, 98, 110, 18, ICE, ICE_ST, 2, 3) +
    ship(42, 54, { scale: 0.85, rot: -10 }) +
    rect(246, 32, 138, 124, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 106, '?', RED, 40) +
    lab(200, 210, 'sao tàu lại leo lên băng?', 'why climb onto the ice?', BLUE),
    246
  );

  var figClimb = card(
    rect(14, 14, 372, 142, '#f8fafc', SLATE, 2, 10) +
    seaAndIce(156, 224, 96, 18) +
    ship(74, 52, { rot: -10 }) +
    go(166, 38, 166, 84, RED, 4) +
    go(104, 142, 104, 108, GREEN, 3.5) +
    lab(200, 192, 'mũi leo, tàu đè gãy băng', 'bow climbs, weight bends', BLUE),
    226
  );

  var figBreak = card(
    rect(14, 14, 372, 142, '#f8fafc', SLATE, 2, 10) +
    seaAndIce(232, 148, 96, 18) +
    iceChunks(146, 102) +
    ship(52, 60, { rot: 3 }) +
    go(188, 118, 222, 132, BLUE, 3) +
    lab(200, 192, 'mảnh băng dạt hai bên', 'ice chunks push aside', AMBER),
    226
  );

  var figRealNum = card(
    lab(200, 26, 'Số thật: tàu Polar Star', 'Polar Star real numbers', INK) +
    rect(4, 62, 392, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 86, 'Nặng khoảng 13 000 tấn', 'Mass: ~13,000 tonnes', BLUE) +
    rect(4, 132, 392, 58, '#fff7ed', AMBER, 2, 10) +
    lab(200, 154, 'Qua băng dày ~1,8 m', 'Breaks ~1.8 m ice', AMBER),
    208
  );

  var figSummary = card(
    rect(16, 18, 168, 108, '#f8fafc', SLATE, 2, 10) +
    rect(18, 78, 164, 46, SEA, 'none', 0) +
    rect(96, 74, 86, 12, ICE, ICE_ST, 1.8, 2) +
    ship(30, 42, { scale: 0.7, rot: -10 }) +
    go(98, 28, 98, 62, RED, 3) +
    rect(216, 18, 168, 108, '#eff6ff', BLUE, 2, 10) +
    rect(218, 78, 164, 46, SEA, 'none', 0) +
    iceChunks(296, 80) +
    ship(226, 48, { scale: 0.7 }) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(102, 168, 'mũi dốc leo', 'sloped bow', BLUE) +
    lab(298, 168, 'đè bẻ gãy', 'weight snaps', AMBER) +
    lab(102, 228, '13 000 tấn', '13,000 t', GREEN) +
    lab(298, 228, 'tránh băng', 'off ice', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(18, 108, 210, 56, SEA, 'none', 0) +
    rect(128, 100, 100, 16, ICE, ICE_ST, 2, 2) +
    ship(42, 58, { scale: 0.82, rot: -11 }) +
    go(130, 46, 130, 88, RED, 3.5) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'lực đè lên băng ở đâu ra?', 'where is the ice force from?', BLUE),
    246
  );

  var figC2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(18, 106, 210, 58, SEA, 'none', 0) +
    rect(134, 98, 94, 16, ICE, ICE_ST, 2, 2) +
    ship(28, 34, { scale: 0.72 }) +
    ship(28, 86, { scale: 0.72, blunt: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'thử hai mũi sao chắc nhất?', 'which bow test is clearest?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(18, 104, 210, 60, SEA, 'none', 0) +
    rect(82, 84, 82, 46, '#e2e8f0', LINE, 2, 8) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'chuyện nào giống vậy?', 'which event matches this?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(18, 108, 210, 56, SEA, 'none', 0) +
    rect(122, 100, 106, 18, ICE, ICE_ST, 2, 2) +
    ship(40, 56, { scale: 0.8, rot: -10 }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Bảo nhầm ở đâu?', 'where is Bao wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(18, 112, 210, 52, SEA, 'none', 0) +
    rect(112, 92, 116, 34, ICE, ICE_ST, 2.2, 3) +
    ship(36, 52, { scale: 0.8, rot: -12 }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'băng quá dày thì sao?', 'what if ice is too thick?', RED),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#fff7ed', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 38, 'bớt 50 m³', '50 m³ less', AMBER) +
    rect(206, 14, 186, 64, '#eff6ff', BLUE, 2, 10, ' class="p4-tile"') +
    lab(299, 38, '10 000 N/m³', '10,000 N/m³', BLUE) +
    rect(8, 88, 186, 64, '#f0fdf4', GREEN, 2, 10, ' class="p4-tile"') +
    lab(101, 112, 'lên 4 m²', 'on 4 m²', GREEN) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 130, '?', RED, 30) +
    lab(200, 198, 'áp suất là bao nhiêu kPa?', 'pressure in kPa?', RED),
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
      ['A', '2,0', '9,5'],
      ['B', '0,5', '4,0'],
      ['C', '1,2', '6,5'],
      ['D', '0,8', '8,5']
    ];
    var s = lab(52, 28, 'Tàu', 'Ship', INK) +
      lab(176, 28, 'Phá (m)', 'Breaks (m)', BLUE) +
      lab(314, 28, 'Chìm (m)', 'Draft (m)', RED) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 68 * i;
      s += rect(4, y0, 392, 64, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-ship="' + r[0] + '" data-ice="' + r[1] + '" data-draft="' + r[2] + '"') +
        same(52, y0 + 40, r[0], INK) +
        lab(176, y0 + 24, r[1], r[1].replace(',', '.'), INK) +
        lab(314, y0 + 24, r[2], r[2].replace(',', '.'), INK);
    });
    return card(s + lab(200, 364, 'cảng chọn con tàu nào?', 'which ship fits the port?', BLUE), 404);
  })();

  var figA1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(18, 106, 210, 58, SEA, 'none', 0) +
    rect(134, 98, 94, 16, ICE, ICE_ST, 2, 2) +
    ship(28, 34, { scale: 0.72 }) +
    ship(28, 86, { scale: 0.72, rot: -8 }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(18, 106, 210, 58, SEA, 'none', 0) +
    rect(134, 98, 94, 16, ICE, ICE_ST, 2, 2) +
    ship(28, 34, { scale: 0.72 }) +
    ship(28, 86, { scale: 0.72, stackFill: '#64748b' }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so hai lớp sơn sao?', 'compare two paints how?', BLUE),
    246
  );

  var figA3 = card(
    rect(20, 24, 210, 138, '#f8fafc', LINE, 2, 10) +
    /* Chỉ vẽ bờ tuyết và mặt hồ đóng băng trống, KHÔNG vẽ trẻ em trên băng */
    rect(22, 92, 206, 68, ICE, ICE_ST, 1.8, 4) +
    path('M22,92 Q74,78 122,92 Q170,104 228,92', SLATE, 2, '#e2e8f0') +
    path('M112,118 L142,126 L160,116', ICE_ST, 1.6) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 198, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    238
  );

  var altClimb = q('Tàu phá băng thân đỏ sẫm cabin trắng trượt mũi dốc lên lớp băng xanh nhạt; mũi tên đỏ chỉ trọng lượng đè xuống, mũi tên xanh lá chỉ lực đẩy ở đuôi.',
    'Dark-red icebreaker with white cabin sliding its sloped bow onto light-blue ice; red arrow shows downward weight, green arrow shows buoyancy.');
  var altBreak = q('Mảng băng trước mũi tàu gãy thành các mảnh đa giác trắng viền xanh dạt sang hai bên trong nước biển xanh dương.',
    'Ice sheet snaps into white blue-edged chunks pushed aside in blue seawater ahead of the hull.');
  var altReal = q('Hai khung số thật của tàu Polar Star: nặng khoảng 13 000 tấn và chạy đều qua băng dày khoảng 1,8 m.',
    'Two real-figure cards for Polar Star: mass around 13,000 tonnes and steady icebreaking through 1.8 m ice.');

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
    id: 'p8-ice-ship',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Áp suất và lực đẩy Archimedes: sao tàu phá băng không húc mạnh mà lại leo lên băng?',
      'A Pressure and buoyancy extension: why does an icebreaker climb onto ice instead of ramming it?'),
    terms: [
      q('trọng lượng', 'weight'),
      q('lực đẩy Archimedes', 'Archimedes buoyant force'),
      q('áp suất', 'pressure'),
      q('áp lực', 'pressing force'),
      q('diện tích bị ép', 'contact area'),
      q('khối lượng riêng', 'density')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Phong Vũ Express', verified: '2027-01-01',
        title: q('Tàu phá băng hoạt động như thế nào?', 'How does an icebreaker work? (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=w1DzPOoSxR8' },
      { kind: 'video', lang: 'en', source: 'Canadian Coast Guard', verified: '2027-01-01',
        title: q('Tàu phá băng làm việc ra sao? (tiếng Anh)', 'How icebreaking works'),
        url: 'https://www.youtube.com/watch?v=itwR_YQEgwU' }
    ],
    steps: {
      hook: {
        scenario: q('Con coi phim tài liệu về Bắc Cực. Biển đóng băng dày hơn đầu người, tàu hàng kẹt cứng. Một con tàu đỏ chạy tới. Con chờ nó đâm cái rầm. Vậy mà mũi tàu cứ trườn lên mặt băng, nhô cao dần, rồi nghe tiếng rắc, cả mảng băng sụp xuống. Tàu lại trườn lên tiếp.',
          'You watch an Arctic documentary. Sea ice is thicker than a person is tall, trapping cargo ships. A red ship approaches. You expect a hard ram. Instead its bow slides up onto the ice, rises higher, then cracks—the sheet collapses, and the ship climbs again.'),
        prompt: q('Vì sao tàu phá băng lại trườn lên mặt băng thay vì húc thẳng vào mép băng?',
          'Why does an icebreaker slide up onto the ice sheet instead of ramming the edge head-on?'),
        figure: { svg: figHook, alt: q('Tàu phá băng thân đỏ sẫm mũi dốc trườn lên lớp băng xanh nhạt trên mặt biển xanh dương cạnh khung dấu hỏi.', 'Dark-red icebreaker with sloped bow climbing light-blue ice on blue sea beside a question mark.') },
        options: [
          { text: q('Để mũi tàu bén ở phía dưới cứa đứt tấm băng thành hai mảnh như lưỡi dao', 'So a razor-sharp bow underneath slices the ice sheet in two like a knife') },
          { text: q('Để trọng lượng tàu đè bẻ cong tấm băng xuống dưới cho tới khi gãy', 'So the ship’s weight presses down and bends the ice until it snaps') },
          { text: q('Để tránh nước biển lạnh ngắt ở phía dưới làm đóng băng cứng chân vịt tàu', 'To keep freezing seawater underneath from locking the ship’s propeller solid') }
        ],
        answer: 1,
        reveal: q('Băng chịu ép ngang rất giỏi nhưng lại giòn và dễ gãy khi bị bẻ cong. Mũi tàu dốc thoải như lưng cái muỗng giúp tàu trườn lên trên, rồi trọng lượng rất lớn của tàu đè tấm băng cong xuống và gãy.',
          'Ice resists sideways crushing well yet snaps easily when bent. A bow curved like the back of a spoon lets the ship slide on top, where its huge weight bends the sheet downward until it breaks.')
      },
      explore: {
        intro: q('Tàu mẫu giả sử ở trò 1 chạy đều qua được băng dày 1,5 m. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The supposed sample ship in game 1 breaks steady 1.5 m ice. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'p8-ice-ship/lab',
        tasks: [
          { id: 'p8tb-t1', auto: true, text: q('Mở Phá được băng dày cỡ nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How thick an ice sheet can it break? Get 4 cases right on the first guess.') },
          { id: 'p8tb-t2', auto: true, text: q('Mở Phần nào làm việc này? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which part does this job? Get 4 cases right on the first guess.') },
          { id: 'p8tb-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm phá được băng dày hơn, mỏng hơn hay vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes break thicker, thinner, or the same ice?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Leo lên rồi đè gãy, không húc thẳng', 'Climb and bend, do not ram head-on'),
            items: [
              { svg: figClimb, alt: altClimb,
                text: q('Húc thẳng vô mép băng phải ép vỡ theo chiều ngang, mà băng chịu ép rất giỏi.', 'Ramming head-on tries to crush the ice sideways, and ice resists compression strongly.') },
              { svg: figClimb, alt: altClimb,
                text: q('Băng giòn, dễ gãy khi bị bẻ cong; mũi dốc như lưng cái muỗng giúp tàu trườn lên.', 'Ice snaps easily when bent; a spoon-curved bow lets the ship ride up onto it.') },
              { svg: figBreak, alt: altBreak,
                text: q('**Trọng lượng** tàu đè tạo **áp lực** và **áp suất** lên **diện tích bị ép**, làm băng gãy, dạt hai bên.', 'The ship’s **weight** creates **pressing force** and **pressure** over the **contact area**, snapping ice aside.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Tàu phá băng có mũi bén để cắt băng như dao? Không: mũi dốc tròn, băng gãy vì bị đè cong xuống.', 'Does an icebreaker have a sharp blade bow? No: its rounded sloped bow climbs and bends ice down.') },
          {
            type: 'check',
            question: mc('p8tb-c1', 'explain',
              q('Giả sử lúc nổi yên trên nước trống, nước đỡ trọn con tàu. Khi mũi trườn lên, tàu không nặng thêm mà băng lại phải đỡ lực rất lớn. Lực đó ở đâu ra?',
                'Suppose in open water the sea holds the whole ship. When the bow climbs onto ice, the ship is no heavier yet the ice bears huge force. Where does it come from?'),
              [
                [q('Vì khi mũi tàu nhô cao lên trên mặt băng thì trọng lượng của cả con tàu tự tăng thêm rất mạnh', 'Because lifting the bow higher onto the ice makes the whole ship’s weight grow much larger'),
                  q('Đề nói tàu không hề nặng thêm chút nào; vậy phần lực đè lên băng phải lấy từ đâu?', 'The prompt says the ship gets no heavier—so where must that pressing force on the ice come from?')],
                [q('Phần thân chìm ít đi nên lực đẩy của nước giảm; phần trọng lượng nước không đỡ nữa thì băng đỡ', 'Less hull stays underwater so buoyant force drops; the ice must bear the unsupported weight'),
                  q('Khi mũi nhô khỏi nước, phần thân chìm nhỏ lại làm lực đẩy Archimedes giảm, nên mặt băng phải gánh phần trọng lượng đó.', 'Lifting the bow shrinks the submerged hull so buoyancy drops, transferring that weight onto the ice.'), true],
                [q('Vì chân vịt ở phía đuôi tàu quay mạnh đã đẩy ngược cả thân tàu chúi thẳng xuống mặt băng', 'Because the spinning propeller at the stern drives the whole hull straight down into the ice'),
                  q('Chân vịt đẩy tàu tiến tới hay ép tàu xuống? Lúc chưa leo lên, chân vịt cũng quay mà?', 'Does a propeller push forward or press down? Was it not already spinning before the climb?')],
                [q('Vì không khí lạnh đặc ở vùng Bắc Cực có khối lượng riêng lớn đã đè thêm lên phần mũi tàu', 'Because dense freezing Arctic air presses extra downward weight onto the raised ship bow'),
                  q('Không khí lạnh ở đó có từ trước khi tàu leo lên. Vậy lúc leo lên thì điều gì mới đổi?', 'That cold air was there before the climb. So what actually changed during the climb?')]
              ],
              q('Khi mũi trườn lên băng, phần thân chìm trong nước ít đi nên lực đẩy Archimedes giảm. Phần trọng lượng mà nước không đỡ nữa dồn xuống mặt băng.',
                'As the bow climbs onto the ice, less hull stays submerged so buoyant force drops. The weight no longer supported by water transfers onto the ice.'),
              { svg: figC1, alt: q('Tàu phá băng mũi nhô lên khỏi mặt biển tì lên băng, mũi tên đỏ hướng xuống băng cạnh khung dấu hỏi.', 'Icebreaker bow raised out of seawater resting on ice with a red downward arrow beside a question mark.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật về tàu phá băng Polar Star', 'Two real figures from icebreaker Polar Star'),
            items: [
              { svg: figRealNum, alt: altReal,
                text: q('Tàu phá băng Polar Star của Mỹ có khối lượng khoảng 13 000 tấn.', 'The US icebreaker Polar Star has a mass of around 13,000 tonnes.') },
              { svg: figRealNum, alt: altReal,
                text: q('Nó có thể chạy đều liên tục qua lớp băng dày khoảng 1,8 m.', 'It can move steadily through sea ice about 1.8 m thick.') },
              { svg: figBreak, alt: altBreak,
                text: q('Cứ leo, đè, gãy nối tiếp nhau mà tàu mở được luồng nước cho tàu hàng đi theo.', 'Repeating climb, press, and snap opens a clear channel for cargo ships behind it.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Tàu nào to khoẻ cũng phá băng được? Không: mũi tàu hàng dựng đứng đâm vô là khựng lại, không leo lên được.', 'Can any big strong ship break ice? No: a vertical cargo bow hits the edge and stalls instead of climbing.') },
          {
            type: 'check',
            question: mc('p8tb-c2', 'real-world',
              q('Giả sử nhóm kĩ sư muốn biết có đúng mũi dốc phá băng dễ hơn mũi dựng đứng không. Cách nào chắc nhất?',
                'Suppose engineers want to verify whether a sloped bow breaks ice more easily than a vertical bow. Which test is clearest?'),
              [
                [q('So một tàu phá băng thật mũi dốc ở Bắc Cực với một tàu hàng mũi đứng đang chạy ở biển ấm', 'Compare a real sloped-bow icebreaker in the Arctic with a vertical-bow cargo ship in warm seas'),
                  q('Biển ấm làm gì có băng, lại khác hẳn cỡ tàu và máy; so như vậy có công bằng không?', 'Warm seas have no ice and the two ships differ in size and engine—is that comparison fair?')],
                [q('Chỉ cho chạy thử mẫu tàu mũi dốc 10 lượt trong bể thử lạnh rồi ghi quãng đường đi được', 'Run only the sloped-bow model ship 10 times in a cold test tank and record distance travelled'),
                  q('Không chạy thử mẫu mũi dựng đứng để đối chứng thì sao biết mũi dốc hơn mũi dựng đứng?', 'Without testing a vertical-bow model as a control, how can you tell which bow works better?')],
                [q('Đi hỏi mười thuyền trưởng tàu biển xem họ thích lái loại tàu mũi dốc hay mũi dựng đứng hơn', 'Ask ten sea captains whether they prefer steering a sloped-bow ship or a vertical-bow ship'),
                  q('Sở thích cá nhân có thay được phép đo trực tiếp quãng đường phá băng của hai kiểu mũi không?', 'Does personal preference replace measuring how far each bow shape actually breaks through ice?')],
                [q('Bể lạnh, hai tàu mẫu cùng khối lượng, máy, khác mũi, cùng băng, 10 lượt, đo đường đi', 'Cold tank, equal mass and engine, only bow differs, same ice, 10 runs each, measure distance'),
                  q('Giữ cùng khối lượng, cùng máy và độ dày băng, chỉ đổi hình dáng mũi và lặp 10 lượt mới tách rõ vai trò mũi dốc.', 'Holding mass, engine, and ice thickness equal across 10 runs isolates bow shape cleanly.'), true]
              ],
              q('Thử trong bể lạnh với hai tàu mẫu cùng khối lượng, cùng máy, băng cùng độ dày, chỉ khác mũi dốc và mũi đứng, lặp mỗi tàu 10 lượt rồi đo quãng đường đi được.',
                'Testing two equal-mass, equal-engine model ships in a cold tank with identical ice thickness for 10 runs each isolates bow shape directly.'),
              { svg: figC2, alt: q('Hai tàu mẫu đặt cạnh nhau trước băng: tàu trên mũi dốc, tàu dưới mũi dựng đứng cạnh khung dấu hỏi.', 'Two model ships side by side facing ice: top with sloped bow, bottom with vertical bow beside a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không bước ra mặt nước đóng băng. Có người rớt nước: la to gọi người lớn, đưa cây hay ném phao, không nhảy xuống, gọi 114 hoặc 113.', 'Never step onto frozen water. If someone falls in: shout for adults, reach with a pole or throw a float, do not jump in, call 114 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: mũi dốc leo lên, trọng lượng đè gãy, Polar Star 13 000 tấn, không bước lên mặt băng.', 'Summary: sloped bow climbs, weight snaps ice, Polar Star 13,000 t, stay off ice.') },
        keyPoints: [
          { svg: figClimb, alt: altClimb, text: q('Băng chịu ép ngang giỏi nhưng dễ gãy khi bị bẻ cong xuống.', 'Ice resists crushing yet snaps easily when bent downward.') },
          { svg: figClimb, alt: altClimb, text: q('Mũi dốc giúp tàu trườn lên, trọng lượng tàu đè gãy băng.', 'Sloped bow slides up so ship weight snaps the ice.') },
          { svg: figBreak, alt: altBreak, text: q('Thân tròn đẩy mảnh vỡ sang hai bên, mở đường cho tàu sau.', 'Rounded hull pushes broken chunks aside to clear a path.') },
          { svg: figRealNum, alt: altReal, text: q('Tàu Polar Star nặng ~13 000 tấn, qua băng dày ~1,8 m.', 'Polar Star weighs ~13,000 tonnes and breaks ~1.8 m ice.') },
          { svg: figA3, alt: q('Không bước lên mặt băng ao hồ; có người rớt thì gọi 114 hoặc 113.', 'Never step onto frozen ponds; if someone falls in, call 114 or 113.'), text: q('Không bước ra mặt băng; có người rớt gọi 114 hoặc 113.', 'Stay off frozen water; if someone falls in, call 114 or 113.') }
        ],
        links: [
          { lesson: 'p8-buoyancy', note: q('Nối bài Lực đẩy Archimedes: phần thân chìm giảm thì lực đỡ của nước giảm.', 'Links to Buoyancy: less submerged hull means less upward buoyant support.') },
          { lesson: 'p8-pressure', note: q('Nối bài Áp suất: áp lực lớn dồn lên diện tích tiếp xúc nhỏ làm tăng áp suất.', 'Links to Pressure: large force over a small contact area creates high pressure.') }
        ]
      },
      practice: {
        questions: [
          mc('p8tb-p1', 'connect',
            q('Nối với bài Lực đẩy Archimedes: chuyện nào cũng giống lúc mũi tàu nhô lên làm phần chìm ít đi nên nước đỡ ít đi?',
              'Link to Buoyancy: which event also has less submerged volume so water supports less of the object’s weight?'),
            [
              [q('Kéo cục đá từ dưới nước lên khỏi mặt hồ thì thấy tay bỗng nặng hẳn lên rất rõ', 'Lifting a heavy stone up out of lake water makes your hand suddenly feel much heavier'),
                q('Khi cục đá ra khỏi nước, phần chìm bằng không nên không còn lực đẩy Archimedes đỡ bớt, tay phải gánh trọn trọng lượng.', 'Once the stone leaves the water, buoyancy drops to zero so your hand must carry its full weight.'), true],
              [q('Bước lên tấm ván mỏng bắc qua mương thì thấy ván cong hẳn xuống ở giữa', 'Stepping onto a thin plank across a ditch makes the plank bend down in the middle'),
                q('Tấm ván cong vì có vật đè. Ở đây có vật nào chìm trong nước không?', 'The plank bends under a load. Is anything here sitting in water?')],
              [q('Thả cục nước đá vô ly nước thì thấy nó nổi, chỉ nhô một phần nhỏ lên khỏi mặt nước', 'An ice cube dropped into a glass of water floats with only a small part showing above'),
                q('Cục nước đá nổi yên thì phần chìm của nó có đang ít đi không?', 'Once the ice cube floats still, is its underwater part getting smaller?')],
              [q('Bơm thêm hơi vô bánh xe đạp thì thấy bánh bớt bẹp xuống mặt đường hơn lúc nãy', 'Pumping more air into a bicycle tyre makes it flatten less against the road than before'),
                q('Bánh xe bớt bẹp là nhờ khí bên trong. Có nước nào đang đỡ cái xe không?', 'The tyre flattens less because of the air inside. Is any water holding the bicycle up?')]
            ],
            q('Khi kéo cục đá lên khỏi mặt hồ, phần chìm trong nước ít đi nên lực đẩy Archimedes giảm, giống lúc mũi tàu nhô lên băng làm tay hoặc mặt băng phải đỡ nhiều hơn.',
              'Lifting a stone out of a lake shrinks the submerged volume so buoyant force drops, just as lifting a ship’s bow shifts weight onto the ice.'),
            { svg: figP1, alt: q('Một khối chữ nhật màu xám nằm ở mặt nước xanh dương, cạnh khung dấu hỏi.', 'A plain grey block sitting at the surface of blue water beside a question frame.') }),
          mc('p8tb-p2', 'find-error',
            q('Bạn Bảo nói: “Tàu phá băng nên đóng thật nhẹ để mũi tàu leo lên mặt băng cho dễ.” Bạn Bảo nhầm ở đâu?',
              'Bao says: “Icebreakers should be built super light so the bow climbs onto the ice easily.” Where is Bao wrong?'),
            [
              [q('Nhầm vì tàu nhẹ thì mũi không trườn lên nổi, cứ tới mép băng là dừng lại ở đó', 'Wrong because the bow of a light ship cannot slide up and just stops at the ice edge'),
                q('Cùng cái mũi dốc đó, tàu nhẹ với tàu nặng thì tàu nào trườn lên dễ hơn?', 'With the same sloped bow, which slides up more easily: a light ship or a heavy one?')],
              [q('Nhầm vì tàu nhẹ thì chạy chậm hơn, khó tới được mép băng', 'Wrong because a light ship moves more slowly and struggles to reach the ice edge'),
                q('Cùng một cái máy, đẩy vật nhẹ với đẩy vật nặng thì bên nào nhanh hơn?', 'With the same engine, which speeds up faster: something light or something heavy?')],
              [q('Nhầm vì tàu nhẹ thì leo được mà đè không gãy băng; lực đè băng đến từ trọng lượng tàu', 'Wrong because a light ship climbs up yet fails to snap ice; pressing force comes from weight'),
                q('Leo lên băng mới là bước một; để bẻ cong và làm gãy băng dày thì tàu cần trọng lượng rất lớn đè xuống.', 'Climbing is only step one; bending and snapping thick ice requires huge downward ship weight.'), true],
              [q('Nhầm vì tàu nhẹ hay bị gió thổi lệch, nên lần nào cũng leo lên đúng chỗ băng dày nhất vùng', 'Wrong because wind blows a light ship off course, so it always climbs the thickest ice around'),
                q('Giả sử hôm đó trời lặng gió thì tàu thật nhẹ có phá được băng dày không?', 'Suppose there is no wind that day. Could a very light ship then break thick ice?')]
            ],
            q('Tàu nhẹ dễ leo lên mặt băng hơn nhưng lại không đủ trọng lượng đè cong để làm gãy lớp băng dày. Lực phá băng đến từ chính trọng lượng rất lớn của con tàu.',
              'A light ship climbs onto ice easily yet lacks the huge weight needed to bend and snap thick ice. The breaking force comes from the ship’s own weight.'),
            { svg: figP2, alt: q('Tàu phá băng mũi dốc nằm trên mặt băng xanh nhạt dày cạnh khung dấu hỏi.', 'Sloped-bow icebreaker resting on thick light-blue ice beside a question mark.') }),
          mc('p8tb-p3', 'what-if',
            q('Giả sử tàu gặp chỗ băng dày gấp mấy lần bình thường, mũi đã trườn lên mà băng không chịu gãy. Chuyện gì dễ xảy ra?',
              'Suppose the ship hits ice several times thicker than normal and its bow climbs up yet the ice does not snap. What is likely to happen?'),
            [
              [q('Tàu tự trượt băng qua cả mảng băng dày như ván trượt tuyết mà không cần làm gãy băng', 'The ship glides right across the whole thick ice sheet like a sled without breaking any ice'),
                q('Chân vịt nằm trong nước. Khi cả thân tàu đã lên băng thì còn gì đẩy nó đi tới?', 'The propeller works in water. Once the whole hull is on the ice, what would push it on?')],
              [q('Tàu khựng lại, nằm gác trên mặt băng; phải lùi ra rồi lấy đà lao lên làm lại nhiều lượt', 'The ship stalls perched on the ice; it must back out and take a run to repeat the climb'),
                q('Khi băng không gãy dưới trọng lượng tàu, tàu khựng lại trên băng và phải quay ngược chân vịt lùi ra lấy đà.', 'When ice holds against the ship’s weight, the ship stalls perched on top and must back up for another run.'), true],
              [q('Tàu cứ đứng yên chờ, càng đứng lâu thì sức nặng đè lên băng càng lớn, băng tự gãy', 'The ship just waits: the longer it stands, the heavier it presses, until the ice snaps by itself'),
                q('Tàu đứng yên một giờ thì có nặng thêm không?', 'Does a ship get heavier by standing still for an hour?')],
              [q('Mũi tàu ấm hơn băng nên băng tan nhanh, tàu lún xuống rồi chạy tiếp mà không phải dừng lại', 'The bow is warmer than the ice, so the ice melts fast and the ship sinks through without stopping'),
                q('Giữa trời lạnh dưới 0 °C, mũi tàu có đủ ấm để làm tan lớp băng dày mấy mét không?', 'In air below 0 °C, is a ship bow warm enough to melt ice several metres thick?')]
            ],
            q('Nếu băng quá dày không gãy, tàu sẽ khựng lại và nằm gác mũi trên băng. Khi đó chân vịt quay ngược kéo tàu lùi ra rồi lấy đà trườn lên lại.',
              'If ice is too thick to snap, the ship stalls perched on top. The crew reverses the propeller to back out and take another run onto the edge.'),
            { svg: figP3, alt: q('Tàu phá băng mũi gác lên lớp băng rất dày trên biển xanh dương cạnh khung dấu hỏi.', 'Icebreaker perched nose-up on a very thick ice layer in blue sea beside a question mark.') }),
          {
            id: 'p8tb-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử mũi trườn lên làm phần chìm bớt 50 m³ nước; mỗi m³ đỡ 10 000 N. Lực đó dồn lên 4 m² băng. Áp suất mấy kPa? (1 kPa = 1 000 Pa)',
              'Suppose climbing lifts 50 m³ of hull; each m³ supports 10,000 N. That force presses on 4 m² of ice. Find pressure in kPa. (1 kPa = 1,000 Pa)'),
            figure: { svg: figP4, alt: q('Ba ô số liệu: bớt 50 m³ nước; 10 000 N mỗi m³; dồn lên 4 m²; và ô dấu hỏi áp suất tính bằng kPa.', 'Three data tiles: 50 m³ less submerged; 10,000 N per m³; onto 4 m²; plus a question mark for kPa.') },
            answer: 125, tolerance: 0, unit: q('kPa', 'kPa'),
            commonErrors: [
              { value: 500, feedback: q('Con tìm được lực rồi. Lực đó dồn lên bao nhiêu mét vuông băng?', 'You have found the force. Over how many square metres of ice does it press?') },
              { value: 2000, feedback: q('Cùng một lực mà dồn lên chỗ rộng hơn thì áp suất lớn lên hay nhỏ đi?', 'If the same force spreads over a wider area, does the pressure go up or down?') },
              { value: 2.5, feedback: q('Con tính cho mấy mét khối nước? Coi lại đề xem phần chìm bớt đi bao nhiêu?', 'How many cubic metres of water did you count? Check how much the underwater part shrank.') }
            ],
            wrongFeedback: q('Chưa đúng. Con thử từng bước: lực dồn lên băng, rồi chia cho diện tích, rồi đổi đơn vị?', 'Not yet. Go step by step: the force on the ice, then divide by the area, then change units?'),
            hint: q('Nước bớt đỡ bao nhiêu niutơn? Chừng đó dồn lên mỗi mét vuông là bao nhiêu?', 'How many newtons does the water stop supporting? How much is that on each square metre?'),
            explain: q('Lực nước bớt đỡ dồn lên băng là 50 × 10 000 = 500 000 N. Áp suất lên 4 m² băng là 500 000 : 4 = 125 000 Pa = 125 kPa.',
              'The unsupported weight pressing on ice is 50 × 10,000 = 500,000 N. Dividing by 4 m² gives 500,000 / 4 = 125,000 Pa = 125 kPa.')
          },
          {
            id: 'p8tb-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng của một lần tàu phá băng theo đúng thứ tự xảy ra.',
              'Put these 5 stages of one icebreaking cycle in the order they happen.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Chân vịt đẩy tàu tới mép băng', 'The propeller pushes the ship to the ice edge') },
              { text: q('Mũi dốc trượt lên mặt băng', 'The sloped bow slides up onto the ice') },
              { text: q('Trọng lượng tàu đè tấm băng cong xuống', 'The ship’s weight bends the ice downward') },
              { text: q('Băng nứt rồi gãy', 'The ice cracks and snaps') },
              { text: q('Mảnh vỡ dạt sang hai bên', 'Broken chunks move aside') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Chân vịt đẩy tàu tới mép băng, mũi dốc trượt lên, trọng lượng tàu đè tấm băng cong xuống làm băng nứt gãy, rồi mảnh vỡ dạt sang hai bên.',
              'The propeller drives the ship to the edge, the sloped bow climbs on top, ship weight bends the ice until it cracks and snaps, and chunks push aside.')
          },
          mc('p8tb-p6', 'real-world',
            q('Bảng bốn tàu giả sử (phá 0,5 tới 2 m, chìm 4 tới 9,5 m): cảng cần tàu phá được băng dày ít nhất 1 m và phần chìm không quá 7 m. Chọn tàu nào?',
              'Four supposed ships (break 0.5 to 2 m, draft 4 to 9.5 m): the port needs at least 1 m icebreaking and at most 7 m draft. Which ship?'),
            [
              [q('Tàu A, vì phá được băng dày tới 2,0 m là khoẻ nhất trong cả bốn con tàu ở bảng', 'Ship A, because breaking 2.0 m ice is the strongest capacity of all four ships'),
                q('Tàu A phá băng giỏi. Còn phần chìm 9,5 m thì cảng có chịu không?', 'Ship A breaks ice well. But would the port accept a 9.5 m draft?')],
              [q('Tàu B, vì phần thân chìm chỉ 4,0 m là nông nhất nên đi trong lòng cảng rất dễ dàng', 'Ship B, because its 4.0 m draft is the shallowest for cruising inside the port'),
                q('Tàu B đủ nông. Còn phá 0,5 m thì đã tới mức 1 m chưa?', 'Ship B is shallow enough. But does breaking 0.5 m reach the 1 m needed?')],
              [q('Tàu C, vì phá được băng dày 1,2 m và phần chìm 6,5 m đều đạt cả hai yêu cầu của cảng', 'Ship C, because 1.2 m icebreaking and 6.5 m draft both meet the port’s two limits'),
                q('Tàu C đạt cả hai: phá 1,2 m là hơn 1 m, và chìm 6,5 m là dưới 7 m.', 'Ship C meets both: 1.2 m of ice is more than 1, and a 6.5 m draft is under 7.'), true],
              [q('Tàu D, vì phần chìm 8,5 m nông hơn tàu A và phá được lớp băng dày hơn tàu B', 'Ship D, because its 8.5 m draft is shallower than Ship A and breaks thicker ice than B'),
                q('Cảng đâu hỏi hơn tàu A hay tàu B. So 0,8 m và 8,5 m với hai mức của cảng thì sao?', 'The port does not ask about beating A or B. How do 0.8 m and 8.5 m compare with its two limits?')]
            ],
            q('Tàu A quá sâu (9,5 > 7 m); tàu B phá băng quá mỏng (0,5 < 1 m); tàu D trượt cả hai. Chỉ tàu C (phá 1,2 m; chìm 6,5 m) đạt cả hai yêu cầu.',
              'Ship A draws too much (9.5 > 7 m); Ship B breaks too little (0.5 < 1 m); Ship D fails both. Only Ship C (1.2 m ice; 6.5 m draft) passes both.'),
            { svg: figP6, alt: q('Bảng bốn tàu giả sử A, B, C, D với hai cột băng dày nhất phá được (m) và phần thân chìm (m).', 'Table of four supposed ships A, B, C, D showing max ice broken (m) and hull draft (m).') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử về tàu phá băng ngoài biển và trong bể thử, cùng một tình huống thực tế lúc đi du lịch xứ lạnh.',
          'Two supposed icebreaker engineering cases, plus one real-life winter travel moment.'),
        questions: [
          mc('p8tb-a1', 'real-world',
            q('Giả sử hai tàu phá băng y hệt đi chung chuyến; tuần cuối tàu hai cứ trườn lên mà băng không gãy, nó gần hết dầu còn tàu kia mới tiếp dầu. Nghi gì và kiểm sao?',
              'Suppose two identical icebreakers travel together; in the last week ship two climbs without breaking ice, nearly out of fuel while ship one just refuelled. Suspect what and test how?'),
            [
              [q('Nghi tàu hai nhẹ đi vì hết dầu; bơm nước biển vô bồn tới nặng như cũ, chạy cùng vùng băng so trước và sau', 'Suspect ship two got lighter from burning fuel; fill ballast tanks with seawater to equal mass, compare before and after'),
                q('Bơm nước biển vào bồn cho tàu nặng lại như cũ rồi so độ dày băng phá được trên cùng vùng băng kiểm chứng đúng vai trò trọng lượng.', 'Refilling ballast tanks to restore mass and comparing icebreaking on the same ice field directly tests weight.'), true],
              [q('Nghi vỏ tàu hai bị lạnh hơn nên bám băng; cho tàu hai tắt máy đậu yên một ngày cho thân tàu bớt lạnh', 'Suspect ship two’s hull is colder and sticking; shut off its engines for a full day to let the hull warm up'),
                q('Hai tàu chạy chung một vùng lạnh như nhau. Vậy đề cho điều gì khác nhau giữa hai tàu?', 'Both ships sail in the same cold. So what difference between them does the question give?')],
              [q('Nghi tàu hai chạy chậm hơn tàu một; đo tốc độ của cả hai tàu trên vùng nước trống đúng một lần rồi kết luận liền', 'Suspect ship two moves slower than ship one; time both ships once in a stretch of open water, then decide right away with no more tests'),
                q('Mũi tàu hai vẫn trườn lên được mà. Vậy chặng nào sau đó mới bị hỏng?', 'Ship two still climbs onto the ice. So which later stage is the one that fails?')],
              [q('Nghi la bàn tàu hai bị lệch hướng gió; tháo la bàn đem sang tàu một gắn thử rồi so quãng đường hai tàu', 'Suspect ship two’s compass drifted off wind direction; swap compasses onto ship one and compare trip distances'),
                q('La bàn lo việc gì trên tàu? Việc đó có dính tới chuyện băng gãy hay không gãy không?', 'What is a compass for? Does that job affect whether the ice snaps?')]
            ],
            q('Nghi tàu thứ hai nhẹ đi vì đã đốt gần hết dầu nên không đủ trọng lượng đè gãy băng. Thuyền trưởng cho bơm nước biển vô bồn chứa tới nặng như cũ rồi so độ dày băng phá được trên cùng vùng băng.',
              'Suspect ship two grew too light after burning fuel to snap the ice. Fill its ballast tanks with seawater back to original mass and compare icebreaking on the same ice field before and after.'),
            { svg: figA1, alt: q('Hai tàu phá băng y hệt trước cùng lớp băng xanh nhạt: tàu dưới gác mũi lên băng cạnh dấu hỏi.', 'Two identical icebreakers facing the same light-blue ice: lower ship perched nose-up beside a question mark.') }),
          mc('p8tb-a2', 'real-world',
            q('Giả sử kĩ sư muốn biết vỏ tàu sơn trơn hay sơn thường đi trong băng tốn ít dầu hơn. So sao cho công bằng?',
              'Suppose engineers want to know whether slick hull paint or regular paint uses less fuel in ice. How compare fairly?'),
            [
              [q('Cho tàu sơn trơn chạy trong lớp băng mỏng 0,5 m, còn tàu sơn thường chạy trong lớp băng dày 1,5 m', 'Run the slick-painted ship through thin 0.5 m ice and the regular-painted ship through thick 1.5 m ice'),
                q('Hai lớp băng dày mỏng khác hẳn nhau thì sao biết tốn ít dầu là nhờ lớp sơn hay nhờ băng mỏng?', 'If ice thickness differs, how can you tell whether the paint or the thinner ice saved fuel?')],
              [q('Chỉ cho mẫu tàu sơn trơn chạy 10 lượt trong bể thử lạnh rồi ghi lượng lực kéo đo được', 'Run only the slick-painted model ship 10 times in a cold test tank and record the towing force'),
                q('Không có lượt chạy đối chứng với sơn thường thì lấy gì so sánh xem sơn trơn có đỡ tốn dầu hơn không?', 'Without control runs using regular paint, what can you compare the slick paint against?')],
              [q('Dùng tàu mẫu lớn sơn trơn chạy tốc độ chậm, so với tàu mẫu nhỏ sơn thường chạy tốc độ nhanh', 'Use a large slick-painted model at slow speed against a small regular-painted model at high speed'),
                q('Đổi cả cỡ tàu lẫn tốc độ chạy thì trộn lẫn nhiều yếu tố; so như vậy có tách riêng được lớp sơn không?', 'Changing both hull size and speed mixes variables—does that isolate hull paint fairly?')],
              [q('Bể thử lạnh, cùng tàu mẫu, cùng khối lượng, băng cùng độ dày, cùng tốc độ, mỗi sơn 10 lượt, đo lực kéo', 'Cold tank, same model ship, equal mass, same ice thickness, same speed, 10 runs each paint, measure pull force'),
                q('Giữ cùng tàu mẫu, khối lượng, độ dày băng và tốc độ, chỉ đổi loại sơn qua 10 lượt mỗi loại mới đo công bằng.', 'Holding ship model, mass, ice thickness, and speed equal across 10 runs each isolates paint friction fairly.'), true]
            ],
            q('Thử trong bể thử lạnh với cùng tàu mẫu, cùng khối lượng, băng cùng độ dày và cùng tốc độ, chạy mỗi loại sơn 10 lượt rồi đo lực kéo để so sánh công bằng.',
              'Test in a cold tank using the same model ship, equal mass, identical ice thickness, and identical speed for 10 runs per paint, measuring towing force.'),
            { svg: figA2, alt: q('Hai tàu mẫu y hệt nhau đặt cạnh nhau trước mặt băng xanh nhạt cạnh khung dấu hỏi.', 'Two identical model ships side by side facing light-blue ice beside a question mark.') }),
          {
            id: 'p8tb-a3', type: 'open', kind: 'explain',
            prompt: q('Nhà con đi du lịch xứ lạnh, em nhỏ thấy mặt hồ đóng băng liền đòi chạy ra giữa hồ. Con nói gì và làm gì?',
              'On a winter family trip, a young sibling sees a frozen lake and wants to run to the middle. What do you say and do?'),
            figure: { svg: figA3, alt: q('Bờ tuyết và mặt hồ đóng băng trống màu xanh nhạt có vết nứt mờ cạnh khung dấu hỏi.', 'Snowy shore and empty light-blue frozen lake with faint crack beside a question mark.') },
            points: [
              q('Giữ em lại trên bờ, không cho bước ra mặt băng.', 'Keep the child on shore and do not let anyone step onto the ice.'),
              q('Nói nhìn mắt không biết băng dày mỏng, chân dồn lực dễ gãy rơi xuống nước lạnh.', 'Say you cannot judge thickness by sight; foot pressure can snap ice into freezing water.'),
              q('Báo người lớn ngay và rủ em chơi tuyết an toàn trên bờ.', 'Tell an adult right away and play in the snow safely on shore.')
            ],
            model: q('Đứng lại em ơi, không được chạy ra mặt hồ đâu! Nhìn bằng mắt không biết chỗ nào băng dày hay mỏng; hai bàn chân dồn sức nặng lên chỗ nhỏ làm băng gãy là rớt xuống nước lạnh ngắt đó. Mình báo ba mẹ rồi ở trên bờ chơi tuyết cho an toàn nha.',
              'Stop right there, never run onto the frozen lake! You cannot tell thick ice from thin by sight; standing puts your weight on a tiny spot and if it snaps you fall into freezing water. Let us tell Mom and Dad and play in the snow on shore.'),
            explain: q('Câu trả lời tốt giữ em lại trên bờ ngay, giải thích không thể nhìn biết độ dày băng và nguy cơ gãy rơi xuống nước lạnh, rồi báo người lớn và chơi trên bờ.',
              'A strong answer keeps the child on shore, explains that ice thickness cannot be judged by sight and foot pressure can crack it into freezing water, and alerts an adult.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (làm trên bàn, lót báo): lấy 6 cái bánh quy dài giống nhau; kiểu 1 để bánh nằm trên bàn, dùng một ngón tay đẩy ngang vô mép bánh; kiểu 2 gác bánh lên hai cuốn sách cách nhau 6 cm, đặt từng đồng xu lên giữa bánh tới khi gãy; làm mỗi kiểu 3 cái; kẻ bảng ghi bánh trượt đi hay gãy và số đồng xu; viết 2 câu: kiểu nào làm bánh gãy, và đồng xu giống thứ gì của con tàu. Làm xong bỏ bánh đã rớt xuống bàn, không ăn.',
          'At-home task (on a table lined with newspaper): take 6 identical long biscuits; mode 1 lay a biscuit flat on the table and push its edge sideways with one finger; mode 2 bridge a biscuit across two books 6 cm apart and stack coins on its middle until it snaps; do 3 biscuits per mode; make a table noting whether each slid or snapped and the coin count; write 2 sentences on which mode snapped the biscuit and what part of the ship the coins match. Discard dropped biscuits afterward—do not eat them.')
      },
      review: {
        cards: [
          { id: 'p8tb-r1', front: q('Vì sao tàu phá băng trườn lên mặt băng thay vì húc thẳng vào mép băng?', 'Why does an icebreaker climb onto the ice instead of ramming the edge head-on?'),
            back: q('Vì băng chịu ép ngang rất giỏi nhưng giòn và dễ gãy khi bị bẻ cong xuống dưới.', 'Because ice resists sideways crushing well yet snaps easily when bent downward.') },
          { id: 'p8tb-r2', front: q('Mũi tàu phá băng có hình dạng như thế nào và giúp ích gì?', 'What shape is an icebreaker’s bow, and what does it do?'),
            back: q('Mũi tàu dốc thoải và cong như lưng cái muỗng để khi chân vịt đẩy tới, mũi trượt lên trên mặt băng.', 'Its bow is sloped and curved like the back of a spoon so propeller thrust slides it up onto the ice.') },
          { id: 'p8tb-r3', front: q('Khi mũi tàu nhô lên khỏi mặt nước, lực đè xuống băng đến từ đâu?', 'When the bow lifts out of the water, where does the downward force on the ice come from?'),
            back: q('Phần thân chìm ít đi nên lực đẩy Archimedes giảm; phần trọng lượng nước không đỡ nữa dồn xuống mặt băng.', 'Less submerged hull lowers buoyant force, shifting the unsupported ship weight onto the ice.') },
          { id: 'p8tb-r4', front: q('Tàu phá băng Polar Star của Mỹ nặng bao nhiêu và qua được lớp băng dày cỡ nào?', 'How heavy is the US icebreaker Polar Star, and how thick an ice sheet can it cruise through?'),
            back: q('Nặng khoảng 13 000 tấn và chạy đều qua được lớp băng dày khoảng 1,8 m.', 'It weighs around 13,000 tonnes and cruises steadily through ice about 1.8 m thick.') },
          { id: 'p8tb-r5', front: q('Gặp mặt nước đóng băng ở ao hồ, cần nhớ quy tắc an toàn nào?', 'What safety rule applies to frozen ponds and lakes?'),
            back: q('Không bước ra mặt nước đóng băng; có người rớt nước thì la to gọi người lớn, đưa cây hay ném phao, không nhảy xuống, gọi 114 hoặc 113.', 'Never step onto frozen water; if someone falls in, shout for adults, reach with a pole or throw a float, do not jump in, and call 114 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
