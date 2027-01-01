/* Lesson: c8-space-air — Tàu vũ trụ đóng kín mít: khí mình thở ra đi đâu? /
 * A sealed spacecraft: where does the air you breathe out go?
 * Mở rộng KHTN 8 — Hoá học: Oxide, base và muối (phản ứng của oxide acid với base).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc phần đã kiểm chứng;
 * các liên kết ngoài không thuộc YouTube được bỏ tiền tố https:// do bộ lọc URL của công cụ):
 * - Hội Hoá học Hoàng gia Anh (edu.rsc.org/feature/apollo-13-lithium-hydroxide-saves-the-day-/3007380.article) [trích]:
 *   2LiOH + CO₂ → Li₂CO₃ + H₂O; tàu đổ bộ cho hai người hai ngày phải nuôi ba người bốn ngày; đủ oxygen, lo là carbon dioxide.
 * - NASA (www.nasa.gov/wp-content/uploads/static/history/SP-350/ch-13-4.html) [trích]:
 *   đèn báo sáng sau một ngày rưỡi; nối hộp vuông bằng bao nhựa, bìa cứng, băng keo.
 * - NASA (www.nasa.gov/wp-content/uploads/2023/12/ochmo-tb-022-apollo-lunar-lander.pdf) [trích]:
 *   hộp chính của tàu đổ bộ đủ 41 giờ-người; hộp tàu mẹ hình vuông.
 * - AN TOÀN: CPSC Mỹ (www.cpsc.gov/Newsroom/News-Releases/1984/CPSC-Warns-About-Children-Suffocating-In-Old-Unused-Referigerators) [trích]
 *   và (www.cpsc.gov/Newsroom/News-Releases/2014/CPSC-Warns-Consumers-of-the-Deadly-Dangers-of-Storage-and-Toy-Chests) [trích].
 * - Video tham khảo (kiểm 2027-01-01):
 *   + Chuyện Đang Hot, https://www.youtube.com/watch?v=haWizndzlcg [đọc lời thoại, tiếng Việt]
 *   + The Curiosity Files, https://www.youtube.com/watch?v=L3df3piMOu0 [đọc trọn lời thoại, tiếng Anh]
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu trong câu hỏi (c1, c2, p3, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-space-air/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot;
  var cabin = D.cabin, canister = D.canister, fan = D.fan, person = D.person, co2Dots = D.co2Dots;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', ORANGE = '#f97316', SLATE = '#64748b', LINE = '#334155',
    CAN = '#475569';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (giờ|kg|mm|phút|lần|người|ngày|hộp|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (hours?|h|kg|mm|min|minutes?|times?|people|days?|canisters?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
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
    cabin(14, 18, 216, 152) +
    person(60, 108, 0.9) + person(102, 108, 0.9) + person(144, 108, 0.9) +
    co2Dots([[66, 66], [96, 56], [134, 68], [174, 84]]) +
    dot(198, 134, 10, RED, '#7f1d1d', 2) +
    rect(246, 32, 138, 124, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 106, '?', RED, 40) +
    lab(200, 210, 'khí thở ra đi đâu hết?', 'where does exhaled air go?', BLUE),
    246
  );

  var figScrub = card(
    rect(14, 14, 372, 142, '#f8fafc', SLATE, 2, 10) +
    co2Dots([[38, 72], [54, 92], [44, 108]]) + go(66, 86, 104, 86, ORANGE, 3.5) +
    fan(130, 86, 20) + go(156, 86, 184, 86, ORANGE, 3.5) +
    canister(190, 48, 76, 76, CAN, 9) +
    go(276, 86, 356, 86, BLUE, 4) +
    lab(200, 192, 'CO₂ gặp LiOH thành muối rắn', 'CO₂ + LiOH makes solid salt', BLUE),
    226
  );

  var figAdapter = card(
    cabin(14, 14, 372, 142) +
    canister(42, 54, 70, 68, CAN, 6) +
    rect(126, 66, 88, 44, '#fde68a', AMBER, 2, 6) +
    go(222, 88, 258, 88, BLUE, 3.5) +
    dot(310, 88, 32, '#cbd5e1', LINE, 2.5) + dot(310, 88, 16, '#ffffff', LINE, 2) +
    lab(200, 192, 'nối hộp vuông vào lỗ tròn', 'fit square box to round port', AMBER),
    226
  );

  var figRealNum = card(
    lab(200, 26, 'Hai số thật (Apollo 13)', 'Two real numbers (Apollo 13)', INK) +
    rect(4, 62, 392, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 86, '1 người: hộp chính 41 giờ', '1 person: main box 41 hours', BLUE) +
    rect(4, 132, 392, 58, '#fff7ed', AMBER, 2, 10) +
    lab(200, 154, '3 người: dưới 14 giờ', '3 people: under 14 hours', AMBER),
    208
  );

  var figSummary = card(
    rect(16, 18, 168, 108, '#f8fafc', SLATE, 2, 10) +
    co2Dots([[36, 72], [50, 84]]) + go(60, 72, 88, 72, ORANGE, 3) + canister(96, 42, 68, 60, CAN, 6) +
    rect(216, 18, 168, 108, '#eff6ff', BLUE, 2, 10) +
    fan(262, 72, 20) + go(290, 72, 360, 72, BLUE, 3.5) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(102, 168, 'CO₂ + LiOH', 'CO₂ + LiOH', BLUE) +
    lab(298, 168, 'ra muối rắn', 'solid salt', AMBER) +
    lab(102, 228, '1 người: 41 h', '1: 41 hours', GREEN) +
    lab(298, 228, 'tránh tủ kín', 'no sealed box', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    fan(54, 94, 18) + go(78, 94, 104, 94, ORANGE, 3) +
    canister(110, 58, 64, 72, CAN, 9) + go(180, 94, 214, 94, ORANGE, 3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'vẫn đầy hạt sao không lọc?', 'still full, why no scrub?', BLUE),
    246
  );

  var figC2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    canister(38, 58, 64, 72, CAN, 9) + canister(136, 58, 64, 72, CAN, 0) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'thử cách nào chắc nhất?', 'which test is clearest?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    co2Dots([[46, 86], [62, 102]]) + go(76, 94, 114, 94, ORANGE, 3.5) +
    rect(122, 66, 84, 56, '#e2e8f0', LINE, 2, 8) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'chuyện nào giống phản ứng?', 'which matches the reaction?', BLUE),
    246
  );

  var figP2 = card(
    cabin(16, 20, 214, 146) +
    rect(34, 62, 42, 74, '#e2e8f0', LINE, 2, 8) + go(82, 98, 116, 98, BLUE, 3.5) +
    co2Dots([[144, 74], [168, 96], [152, 120], [186, 82], [192, 116]]) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Duy nhầm ở đâu?', 'where is Duy wrong?', RED),
    246
  );

  var figP3 = card(
    cabin(16, 20, 214, 146) +
    person(68, 104, 1) + co2Dots([[94, 78], [108, 92], [96, 108]]) +
    canister(156, 92, 54, 56, CAN, 6) +
    dot(182, 56, 14, '#f1f5f9', SLATE, 2) + path('M174,48 L190,64 M190,48 L174,64', SLATE, 2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'quạt hỏng thì sao?', 'what if the fan stops?', RED),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#fff7ed', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 38, '1 kg/ng/ng', '1 kg/p/d', AMBER) +
    rect(206, 14, 186, 64, '#eff6ff', BLUE, 2, 10, ' class="p4-tile"') +
    lab(299, 38, '3 ng × 4 ng', '3 p × 4 d', BLUE) +
    rect(8, 88, 186, 64, '#f0fdf4', GREEN, 2, 10, ' class="p4-tile"') +
    lab(101, 112, '2 kg / hộp', '2 kg / box', GREEN) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 130, '?', RED, 30) +
    lab(200, 198, 'cần bao nhiêu hộp lọc?', 'how many canisters needed?', RED),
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
      ['A', '1,5', '2,0'],
      ['B', '4,0', '6,5'],
      ['C', '3,0', '4,0'],
      ['D', '2,5', '5,5']
    ];
    var s = lab(52, 28, 'Loại', 'Type', INK) +
      lab(176, 28, 'Giữ (kg)', 'Holds (kg)', BLUE) +
      lab(314, 28, 'Nặng (kg)', 'Mass (kg)', RED) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 68 * i;
      s += rect(4, y0, 392, 64, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-type="' + r[0] + '" data-hold="' + r[1] + '" data-mass="' + r[2] + '"') +
        same(52, y0 + 40, r[0], INK) +
        lab(176, y0 + 24, r[1], r[1].replace(',', '.'), INK) +
        lab(314, y0 + 24, r[2], r[2].replace(',', '.'), INK);
    });
    return card(s + lab(200, 364, 'chọn loại hộp lọc nào?', 'which canister type?', BLUE), 404);
  })();

  var figA1 = card(
    cabin(16, 20, 100, 146) + canister(42, 72, 48, 56, CAN, 6) +
    cabin(126, 20, 100, 146) + canister(152, 72, 48, 56, CAN, 6) +
    path('M146,72 V128', RED, 2.5, 'none', ' stroke-dasharray="4 3"') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(34, 48, 72, 88, '#e2e8f0', LINE, 2, 6) +
    dot(54, 72, 2.5, '#ffffff', BLUE, 1.2) + dot(70, 72, 2.5, '#ffffff', BLUE, 1.2) + dot(86, 72, 2.5, '#ffffff', BLUE, 1.2) +
    dot(54, 92, 2.5, '#ffffff', BLUE, 1.2) + dot(70, 92, 2.5, '#ffffff', BLUE, 1.2) + dot(86, 92, 2.5, '#ffffff', BLUE, 1.2) +
    dot(54, 112, 2.5, '#ffffff', BLUE, 1.2) + dot(70, 112, 2.5, '#ffffff', BLUE, 1.2) + dot(86, 112, 2.5, '#ffffff', BLUE, 1.2) +
    rect(134, 48, 72, 88, '#e2e8f0', LINE, 2, 6) +
    dot(156, 76, 8, '#ffffff', BLUE, 1.8) + dot(184, 76, 8, '#ffffff', BLUE, 1.8) +
    dot(156, 108, 8, '#ffffff', BLUE, 1.8) + dot(184, 108, 8, '#ffffff', BLUE, 1.8) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so hạt 1 mm và 4 mm sao?', 'compare 1 mm vs 4 mm how?', BLUE),
    246
  );

  var figA3 = card(
    rect(20, 24, 210, 138, '#f8fafc', LINE, 2, 10) +
    /* Chỉ vẽ tủ lạnh cũ trống ngoài sân màu trung tính, KHÔNG vẽ trẻ em trong tủ */
    rect(82, 40, 86, 108, '#e2e8f0', SLATE, 2.2, 6) +
    path('M82,84 H168', SLATE, 2) + path('M154,58 V74 M154,96 V118', LINE, 3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 198, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    238
  );

  var altScrub = q('Khí carbon dioxide màu cam đi qua quạt xanh lá vào hộp lọc chứa hạt trắng, ra ngoài thành mũi tên không khí sạch xanh dương.',
    'Orange carbon dioxide flows through a green fan into a canister of white pellets and exits as a blue clean-air arrow.');
  var altAdapter = q('Hộp lọc vuông nối qua ống bìa và băng keo vào lỗ lắp hình tròn trong khoang tàu xám bạc.',
    'Square canister joined via cardboard adapter to a round port inside a silver-grey cabin.');
  var altReal = q('Hai khung số thật tàu Apollo 13: 1 người hộp chính đủ 41 giờ; 3 người dùng chưa tới 14 giờ.',
    'Two Apollo 13 real-data boxes: 1 person 41 hours on the main box; 3 people under 14 hours.');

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
    id: 'c8-space-air',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Oxide, base và muối: trên tàu vũ trụ đóng kín mít, khí thở ra đi đâu hết?',
      'An Oxides, bases, and salts extension: inside a sealed spacecraft, where does exhaled air go?'),
    terms: [
      q('oxide acid', 'acidic oxide'),
      q('base', 'base'),
      q('muối', 'salt'),
      q('phản ứng hoá học', 'chemical reaction'),
      q('sản phẩm', 'product'),
      q('khối lượng', 'mass'),
      q('carbon dioxide', 'carbon dioxide'),
      q('lithium hydroxide', 'lithium hydroxide'),
      q('lithium carbonate', 'lithium carbonate')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Chuyện Đang Hot', verified: '2027-01-01',
        title: q('Apollo 13: hộp lọc CO₂ không vừa, ba phi hành gia xoay xở thế nào?', 'Apollo 13: the CO₂ filter that did not fit (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=haWizndzlcg' },
      { kind: 'video', lang: 'en', source: 'The Curiosity Files', verified: '2027-01-01',
        title: q('Apollo 13 làm bộ lọc CO₂ từ đồ có sẵn (tiếng Anh)', 'How Apollo 13’s crew built a CO₂ filter from spare parts'),
        url: 'https://www.youtube.com/watch?v=L3df3piMOu0' }
    ],
    steps: {
      hook: {
        scenario: q('Tháng 4 năm 1970, tàu Apollo 13 đang bay tới Mặt Trăng thì một bình oxygen nổ. Ba phi hành gia chui qua tàu đổ bộ nhỏ xíu, vốn làm cho hai người ở hai ngày, để ở gần bốn ngày. Oxygen vẫn đủ. Vậy mà đèn báo động sáng lên: thứ đầy dần trong khoang là khí từ chính hơi thở của họ.',
          'In April 1970, an oxygen tank burst on Apollo 13 en route to the Moon. Three astronauts crowded into a tiny lander built for two people for two days, staying nearly four days. Oxygen stayed enough, yet an alarm lit up: gas from their own breath was building up.'),
        prompt: q('Trên tàu vũ trụ đóng kín, hệ thống lọc xử lí khí mình thở ra bằng cách nào?',
          'Inside a sealed spacecraft, how does the filter system remove the gas astronauts breathe out?'),
        figure: { svg: figHook, alt: q('Khoang tàu xám bạc có ba phi hành gia, nhiều chấm cam khí thở ra và đèn báo đỏ cạnh khung dấu hỏi.', 'Silver spacecraft cabin with three astronauts, orange exhaled-gas dots, and a red alarm beside a question mark.') },
        options: [
          { text: q('Dùng tấm lưới mịn chặn hạt khí thở ra lại giống như rây lọc sạn khỏi gạo', 'Uses a fine mesh screen to trap exhaled gas like a sieve catching pebbles') },
          { text: q('Cho khí phản ứng hoá học với hạt rắn trong hộp tạo thành muối rắn', 'Reacts the gas chemically with pellets to form a solid salt') },
          { text: q('Mở hé cửa sổ khoang tàu cho khí thở ra tự bay ra ngoài không gian vũ trụ', 'Cracks open a cabin window so exhaled gas drifts gently out into outer space') }
        ],
        answer: 1,
        reveal: q('Quạt thổi không khí qua hộp chứa hạt lithium hydroxide. Khí carbon dioxide trong hơi thở phản ứng với chất rắn này thành muối lithium carbonate nằm lại trong hộp.',
          'A fan blows cabin air through lithium hydroxide pellets. Exhaled carbon dioxide reacts with the pellets, turning into solid lithium carbonate trapped inside.')
      },
      explore: {
        intro: q('Hộp lọc mẫu giả sử ở trò 1 dùng được 20 giờ khi hai người cùng thở. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The supposed canister in game 1 lasts 20 h for two people breathing. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'c8-space-air/lab',
        tasks: [
          { id: 'c8vt-t1', auto: true, text: q('Mở Hộp dùng được bao lâu? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How long does one canister last? Get 4 cases right on the first guess.') },
          { id: 'c8vt-t2', auto: true, text: q('Mở Chất nào đây? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which substance is this? Get 4 cases right on the first guess.') },
          { id: 'c8vt-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm hộp mau hết, dùng lâu hơn hay vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes shorten, lengthen, or keep run time?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Oxide acid gặp base biến thành muối rắn', 'Acidic oxide meets base to form solid salt'),
            items: [
              { svg: figScrub, alt: altScrub,
                text: q('Hơi thở ra có **carbon dioxide** (CO₂), một **oxide acid**; dồn nhiều gây nhức đầu, lú lẫn, bất tỉnh.', 'Exhaled breath carries **carbon dioxide** (CO₂), an **acidic oxide**; high levels cause headache or fainting.') },
              { svg: figScrub, alt: altScrub,
                text: q('Quạt thổi khí qua hộp chứa hạt **lithium hydroxide** (LiOH), một **base**.', 'A fan pushes air through pellets of **lithium hydroxide** (LiOH), a **base**.') },
              { svg: figScrub, alt: altScrub,
                text: q('**Phản ứng hoá học** tạo **sản phẩm** là **muối** rắn **lithium carbonate**: 2LiOH + CO₂ → Li₂CO₃ + H₂O.', 'The **chemical reaction** forms solid **salt** **product** **lithium carbonate**: 2LiOH + CO₂ → Li₂CO₃ + H₂O.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Trong khoang kín cứ hết oxygen mới nguy? Không: oxygen còn nhiều mà carbon dioxide dồn lại cũng nguy.', 'Is running out of oxygen the only hazard in a sealed room? No: built-up carbon dioxide is dangerous too.') },
          {
            type: 'check',
            question: mc('c8vt-c1', 'explain',
              q('Giả sử một hộp lọc đã chạy lâu: mở ra vẫn đầy hạt trắng, quạt vẫn thổi đều, mà carbon dioxide trong khoang không giảm nữa. Vì sao?',
                'Suppose a canister has run a long time: opened up it looks full of white pellets and the fan blows fine, yet cabin CO₂ stops dropping. Why?'),
              [
                [q('Vì các hạt trắng trong hộp đã bị quạt thổi khô hết nước nên khí trượt tuột qua luôn', 'Because the fan dried all water out of the white pellets so gas slides right past'),
                  q('Nếu chỉ vì khô thì hộp mới tinh, hạt cũng khô, sao lại lọc tốt?', 'If dryness were the cause, why does a brand-new box of dry pellets work well?')],
                [q('Vì bụi vải li ti trong khoang tàu đã bít kín hết mọi lỗ thông gió trên nắp hộp lọc', 'Because tiny cabin lint completely clogged every air hole on the canister lid'),
                  q('Đề nói quạt vẫn thổi không khí qua đều; nếu gió vẫn qua hộp thì sao CO₂ không bị giữ lại?', 'The prompt says the fan still blows air through steadily—why is CO₂ no longer trapped?')],
                [q('LiOH phản ứng gần hết; hạt trắng còn lại là muối lithium carbonate, không giữ thêm', 'Most LiOH reacted away; the white pellets left are lithium carbonate, not base'),
                  q('Lithium carbonate cũng màu trắng nên nhìn hộp vẫn đầy, nhưng không còn base LiOH để phản ứng tiếp với CO₂.', 'Lithium carbonate is white too so the box looks full, yet no LiOH base remains to react with more CO₂.'), true],
                [q('Vì không khí trong khoang đã hết sạch oxygen nên carbon dioxide không chịu đi vô hộp nữa', 'Because the cabin ran out of oxygen, so carbon dioxide refuses to enter the box'),
                  q('Lượng oxygen trong khoang có quyết định việc CO₂ phản ứng với hạt trong hộp không?', 'Does cabin oxygen decide whether CO₂ reacts with pellets inside the canister?')]
              ],
              q('Hạt lithium hydroxide đã phản ứng gần hết để biến thành muối lithium carbonate cũng có màu trắng. Nhìn hộp vẫn đầy hạt nhưng không còn base để giữ thêm carbon dioxide.',
                'Most lithium hydroxide has already reacted into white lithium carbonate salt. The box still looks full, yet lacks base to trap any more carbon dioxide.'),
              { svg: figC1, alt: q('Quạt thổi mũi tên cam khí CO₂ đi qua hộp đầy hạt trắng nhưng đầu ra vẫn là mũi tên cam cạnh dấu hỏi.', 'Fan pushing orange CO₂ arrows through a full white-pellet box with orange arrows still exiting beside a question mark.') })
          },
          {
            type: 'chain',
            title: q('Cuộc cứu nguy Apollo 13 và hai số thật', 'Apollo 13 rescue and two real numbers'),
            items: [
              { svg: figAdapter, alt: altAdapter,
                text: q('Hộp tàu đổ bộ thiếu, hộp tàu mẹ lại hình vuông còn lỗ lắp thì tròn.', 'The lander ran short of boxes; the mothership’s boxes were square while the port was round.') },
              { svg: figAdapter, alt: altAdapter,
                text: q('Kĩ sư dưới đất chỉ cách nối bằng bao nhựa, bìa cứng, ống và băng keo để cả ba về an toàn.', 'Ground engineers improvised an adapter from plastic bags, cardboard, hose, and tape so all three came home.') },
              { svg: figRealNum, alt: altReal,
                text: q('Theo NASA, hộp lọc chính của tàu đổ bộ đủ cho 41 giờ nếu 1 người thở.', 'NASA records show the lander’s main canister lasted 41 hours for 1 person breathing.') },
              { svg: figRealNum, alt: altReal,
                text: q('Khi 3 người cùng thở, hộp đó dùng chưa tới 14 giờ; tàu phải đổi hộp liên tục.', 'With 3 people breathing together, that same box lasted under 14 hours before swapping.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Hộp lọc giữ khí như rây giữ sạn? Không: có phản ứng hoá học, khí biến thành muối rắn.', 'Does the box catch gas like a sieve catches grit? No: a chemical reaction turns gas into solid salt.') },
          {
            type: 'check',
            question: mc('c8vt-c2', 'real-world',
              q('Giả sử nhóm kĩ sư dưới đất muốn biết có đúng hạt trong hộp giữ khí không hay chỉ nhờ quạt. Cách nào chắc nhất?',
                'Suppose ground engineers want to verify whether the pellets trap CO₂ rather than the fan alone. Which test is clearest?'),
              [
                [q('Cùng khoang thử không người, 5 lần qua hộp có hạt và 5 lần hộp rỗng, bơm cùng khí, đo sau 1 giờ', 'Same unmanned test chamber, 5 pellet runs vs 5 empty-box runs, identical gas, measure after 1 hour'),
                  q('Giữ cùng khoang không người, cùng quạt và lượng khí, chỉ khác hộp có hạt với hộp rỗng và lặp 5 lần mới tách rõ vai trò hạt.', 'Using one empty chamber, same fan and gas, comparing filled vs empty boxes across 5 runs isolates the pellets cleanly.'), true],
                [q('So một khoang tàu cỡ lớn có hộp lọc chứa hạt với một khoang tàu nhỏ xíu chỉ gắn mỗi cái quạt', 'Compare a large spacecraft cabin with a filled canister against a tiny cabin running only a fan'),
                  q('Hai khoang khác hẳn thể tích thì nồng độ khí vốn khác sẵn; so vậy có công bằng không?', 'Two cabins of different sizes already have different gas concentrations—is that a fair comparison?')],
                [q('Chỉ chạy 5 lần với hộp đầy hạt trong khoang thử không người rồi ghi lại mức khí đo được sau 1 giờ', 'Run only 5 trials with a filled canister in an empty test chamber and record gas levels after 1 h'),
                  q('Không có lượt chạy hộp rỗng đối chứng thì làm sao biết khí giảm nhờ hạt chứ không phải nhờ quạt?', 'Without empty-box control runs, how can you prove the pellets—not the fan—caused the drop?')],
                [q('Mời phi hành gia ngồi trong khoang bật quạt với hộp lọc rồi hỏi xem họ có thấy dễ thở hơn không', 'Ask astronauts sitting inside with the fan and canister whether the air feels easier to breathe'),
                  q('Cảm giác dễ thở không đo chính xác lượng CO₂, lại không tách riêng được tác dụng của quạt và hạt.', 'Subjective comfort neither measures CO₂ accurately nor separates the fan’s effect from the pellets.')]
              ],
              q('Chạy trong cùng khoang thử không người, bơm cùng lượng khí, so 5 lần qua hộp có hạt với 5 lần qua hộp rỗng y vậy và đo CO₂ sau 1 giờ giữ mọi yếu tố khác như nhau.',
                'Running 5 pellet trials against 5 empty-box trials in one unmanned chamber with identical gas and measuring CO₂ after 1 h isolates the pellets cleanly.'),
              { svg: figC2, alt: q('Hai hộp lọc đặt cạnh nhau: hộp trái đầy hạt trắng, hộp phải rỗng, cạnh khung dấu hỏi.', 'Two canisters side by side: left filled with white pellets, right empty, beside a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không chui vô tủ, thùng kín; không trùm bao ni lông. Có bạn bị kẹt, khó thở: la to gọi người lớn, gọi 115 hoặc 113.',
            'Never climb into fridges or sealed chests or put plastic bags over heads. If someone is trapped: shout for adults, call 115 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: CO₂ gặp LiOH thành muối rắn, hộp chính 1 người 41 giờ, tránh chỗ đóng kín.', 'Summary: CO₂ plus LiOH makes solid salt, 1 person 41 hours, avoid sealed spaces.') },
        keyPoints: [
          { svg: figScrub, alt: altScrub, text: q('Hơi thở chứa oxide acid CO₂, dồn nhiều trong khoang kín gây nguy.', 'Breath carries acidic oxide CO₂, hazardous when trapped in sealed spaces.') },
          { svg: figScrub, alt: altScrub, text: q('2LiOH + CO₂ → Li₂CO₃ + H₂O biến khí thành muối rắn.', '2LiOH + CO₂ → Li₂CO₃ + H₂O turns gas into solid salt.') },
          { svg: figAdapter, alt: altAdapter, text: q('Apollo 13 nối hộp vuông vào lỗ tròn bằng bao nhựa, bìa, băng keo.', 'Apollo 13 adapted square boxes to round ports with bags, card, tape.') },
          { svg: figRealNum, alt: altReal, text: q('Hộp chính đủ 41 giờ (1 người), dưới 14 giờ (3 người).', 'Main lander box: 41 hours for 1 person, under 14 hours for 3.') },
          { svg: figA3, alt: q('Không chui vô tủ, thùng kín; kẹt thì gọi người lớn, 115 hoặc 113.', 'Never enter sealed cabinets; call adults, 115, or 113 if trapped.'), text: q('Không chui tủ, thùng kín; kẹt thì gọi người lớn, 115 hoặc 113.', 'Avoid sealed boxes; if trapped, call adults, 115, or 113.') }
        ],
        links: [
          { lesson: 'c8-oxides', note: q('Nối bài Oxide: oxide acid CO₂ phản ứng với base tạo muối và nước.', 'Links to Oxides: acidic oxide CO₂ reacts with a base to form salt and water.') },
          { lesson: 'c8-conservation', note: q('Nối bài Bảo toàn khối lượng: khí CO₂ không biến mất mà thành muối rắn.', 'Links to Conservation of mass: CO₂ gas becomes solid salt rather than vanishing.') }
        ]
      },
      practice: {
        questions: [
          mc('c8vt-p1', 'connect',
            q('Nối với bài Oxide: chuyện nào cũng là một oxide acid gặp base rồi biến thành muối giống trong hộp lọc tàu vũ trụ?',
              'Link to Oxides: which event is also an acidic oxide reacting with a base to form a salt like the spacecraft filter?'),
            [
              [q('Bỏ một muỗng muối ăn vô tô canh nóng rồi khuấy đều cho hạt muối tan hết trong nước', 'Stirring a spoonful of table salt into hot soup until the salt crystals dissolve completely'),
                q('Muối tan trong nước chỉ là hoà tan vật lí, có phản ứng giữa oxide acid với base tạo chất mới không?', 'Dissolving salt in soup is only physical mixing—is an acidic oxide reacting with a base?')],
              [q('Thổi hơi thở qua ống hút vô cốc nước vôi trong thì thấy nước đục dần lên nhanh', 'Blowing breath through a straw into clear limewater makes the liquid turn cloudy quickly'),
                q('CO₂ trong hơi thở (oxide acid) phản ứng với nước vôi trong (base) tạo muối không tan làm đục nước, cùng kiểu phản ứng.', 'Exhaled CO₂ (acidic oxide) reacts with limewater (base) to form insoluble salt, the exact same reaction type.'), true],
              [q('Bỏ viên nước đá vô ly nước lọc để một lúc thì đá tan chảy thành nước', 'Dropping ice cubes into a glass of water and letting them melt into liquid water'),
                q('Nước đá tan chỉ là chuyển thể từ rắn sang lỏng, có tạo ra muối mới từ oxide acid và base không?', 'Melting ice is just a phase change—does it form a new salt from an acidic oxide and base?')],
              [q('Lắc mạnh chai nước suối có ga đang đậy nắp thì thấy nhiều bọt khí sủi lên khắp chai', 'Shaking a closed sparkling water bottle so lots of tiny gas bubbles fizz up inside'),
                q('Bọt khí thoát ra khi lắc chai chỉ là khí tách khỏi nước, có phản ứng với base tạo muối không?', 'Fizzing bubbles only release dissolved gas—is any base reacting to form a salt?')]
            ],
            q('Thổi hơi thở chứa CO₂ (oxide acid) vô nước vôi trong (chứa base) tạo muối rắn không tan làm nước đục, giống phản ứng tạo muối rắn trong hộp lọc tàu vũ trụ.',
              'Blowing exhaled CO₂ (acidic oxide) into limewater (a base) forms an insoluble solid salt that clouds the water, matching the spacecraft filter reaction.'),
            { svg: figP1, alt: q('Chấm cam khí CO₂ đi theo mũi tên vào khối hình chữ nhật trung tính cạnh khung dấu hỏi.', 'Orange CO₂ dots moving via an arrow into a neutral rectangle beside a question mark.') }),
          mc('c8vt-p2', 'find-error',
            q('Bạn Duy nói: “Trên tàu vũ trụ, cứ xả thêm thật nhiều oxygen vô khoang là khỏi cần hộp lọc.” Bạn Duy nhầm ở đâu?',
              'Duy says: “On a spacecraft, just release lots of extra oxygen into the cabin and you will not need a filter box.” Where is Duy wrong?'),
            [
              [q('Nhầm vì oxygen nhẹ nên bay hết lên trần khoang, phi hành gia ngồi dưới không hít tới', 'Wrong because light oxygen floats to the ceiling, out of reach of the crew'),
                q('Quạt thổi không khí đi khắp khoang. Vậy oxygen có nằm riêng trên trần được không?', 'Fans stir the air all through the cabin. Could oxygen stay apart at the ceiling?')],
              [q('Nhầm vì oxygen xả thêm sẽ phản ứng với khí thở ra, tạo một khí khác còn độc hơn', 'Wrong because extra oxygen reacts with exhaled gas and makes another, more toxic gas'),
                q('Khí thở ra và oxygen vẫn nằm chung trong phòng con mỗi ngày. Chúng có phản ứng với nhau không?', 'Breath and oxygen share your room every day. Do they react with each other?')],
              [q('Nhầm vì lúc đó tàu đã hết sạch oxygen dự trữ, không còn gì để xả thêm vô khoang', 'Wrong because the craft had run out of stored oxygen, leaving nothing more to release'),
                q('Con coi lại câu chuyện đầu bài: lúc đèn báo động sáng, oxygen còn hay hết?', 'Look back at the opening story: when the alarm lit, was there oxygen left or not?')],
              [q('Nhầm vì carbon dioxide vẫn còn nguyên trong khoang và cứ dồn lên gây hại dù dư oxygen', 'Wrong because carbon dioxide still stays inside and builds up despite extra oxygen'),
                q('Xả thêm oxygen không loại bỏ được CO₂; khí thở ra vẫn tích tụ gây nhức đầu, lú lẫn rồi bất tỉnh.', 'Adding oxygen does not remove CO₂; exhaled gas still builds up and causes headache, confusion, or fainting.'), true]
            ],
            q('Xả thêm oxygen không làm mất đi carbon dioxide. Trong khoang kín, CO₂ vẫn còn nguyên và dồn dần tới mức gây nhức đầu, lú lẫn, bất tỉnh nên vẫn phải có hộp lọc.',
              'Releasing oxygen does not remove carbon dioxide. In a sealed cabin, CO₂ still builds up to dangerous levels causing headache or fainting, so scrubbing stays essential.'),
            { svg: figP2, alt: q('Khoang tàu có bình khí thổi mũi tên xanh dương vào nhưng nhiều chấm cam CO₂ vẫn đầy khoang cạnh dấu hỏi.', 'Cabin with blue gas entering from a tank while orange CO₂ dots still crowd the cabin beside a question mark.') }),
          mc('c8vt-p3', 'what-if',
            q('Giả sử quạt gió trong khoang bị hỏng, còn hộp lọc mới tinh đầy hạt vẫn nằm yên ở một góc khoang. Chuyện gì dễ xảy ra?',
              'Suppose the cabin fan breaks down while a brand-new pellet canister sits untouched in a corner. What is likely to happen?'),
            [
              [q('Không khí ít đi qua hộp lọc nên khí thở ra dồn quanh người, dù hạt còn mới tốt', 'Little cabin air flows through the canister, so exhaled gas keeps pooling around people'),
                q('Không có quạt đẩy không khí xuyên qua lớp hạt thì CO₂ chỉ dồn quanh chỗ người thở mà không tiếp xúc được với LiOH.', 'Without the fan pushing air through the pellets, CO₂ pools around the crew instead of reaching the fresh LiOH.'), true],
              [q('Hộp vẫn lọc đều như cũ vì hạt còn mới, khí thở ra tự tìm tới hạt chứ không cần gió', 'The box filters as well as before: its pellets are new and the gas finds them without wind'),
                q('Hộp nằm một góc. Không có gì đẩy thì không khí ở đầu kia tới hộp mau hay chậm?', 'The box sits in a corner. With nothing pushing, does air from the far end reach it fast or slowly?')],
              [q('Khí thở ra chìm hết xuống sàn, nên người ngồi trên cao vẫn thở bình thường', 'Exhaled gas all sinks to the floor, so people sitting higher breathe normally'),
                q('Trên tàu đang bay, mọi thứ trôi lơ lửng. Vậy có chỗ nào là dưới để khí chìm xuống không?', 'In a coasting spacecraft everything floats. Is there any down for the gas to sink to?')],
              [q('Hạt trong hộp hư liền vì thiếu gió, nên sửa xong quạt cũng phải thay hộp lọc mới khác', 'The pellets spoil at once without wind, so even after the fan is fixed a new box is needed'),
                q('Hộp mới để trong kho không có gió vẫn dùng được về sau. Vậy thiếu gió có làm hư hạt không?', 'New boxes kept in still storage work later on. So does a lack of wind spoil the pellets?')]
            ],
            q('Không có quạt thổi không khí xuyên qua lớp hạt thì khí thở ra khó tiếp xúc với lithium hydroxide, nên CO₂ vẫn dồn lại quanh người dù hộp lọc còn mới tinh.',
              'Without a fan driving air through the pellets, exhaled CO₂ barely contacts the lithium hydroxide and builds up around the crew even though the canister is brand new.'),
            { svg: figP3, alt: q('Khoang tàu có phi hành gia với chấm cam CO₂ quanh người, hộp lọc ở góc xa và biểu tượng quạt bị gạch chéo cạnh dấu hỏi.', 'Cabin showing an astronaut surrounded by orange CO₂, a corner canister, and a crossed-out fan beside a question mark.') }),
          {
            id: 'c8vt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử mỗi phi hành gia thở ra 1 kg carbon dioxide một ngày, mỗi hộp lọc giữ được 2 kg. Hỏi 3 người bay 4 ngày cần mấy hộp?',
              'Suppose each astronaut exhales 1 kg of carbon dioxide per day and each canister holds 2 kg. How many canisters do 3 people need for 4 days?'),
            figure: { svg: figP4, alt: q('Ba ô số liệu: 1 kg mỗi người mỗi ngày; 3 người nhân 4 ngày; 2 kg mỗi hộp; và ô dấu hỏi số hộp.', 'Three data tiles: 1 kg per person per day; 3 people times 4 days; 2 kg per box; plus a question mark for boxes.') },
            answer: 6, tolerance: 0, unit: q('hộp', 'canisters'),
            commonErrors: [
              { value: 12, feedback: q('Con tìm được tổng số kg khí rồi. Đề hỏi mấy kg hay mấy hộp?', 'You have found the total kg of gas. Does the question ask for kg or for boxes?') },
              { value: 2, feedback: q('Con tính cho mấy người? Coi lại đề xem trên tàu có mấy người?', 'How many people did you count? Check how many are on board.') },
              { value: 24, feedback: q('Hộp giữ được càng nhiều thì cần nhiều hộp hơn hay ít hộp hơn?', 'If each box holds more, do you need more boxes or fewer?') }
            ],
            wrongFeedback: q('Chưa đúng. Con thử từng bước: một người cả chuyến thở ra mấy kg, rồi cả nhóm, rồi mới tới số hộp?', 'Not yet. Go step by step: how many kg for one person, then for the crew, then how many boxes?'),
            hint: q('Con thử tính cho một người trước: bay hết chuyến thì một người dùng mấy hộp?', 'Try one person first: how many boxes does one person use over the whole trip?'),
            explain: q('Tổng lượng carbon dioxide 3 người thở ra trong 4 ngày là 3 × 1 × 4 = 12 kg. Số hộp lọc cần dùng là 12 : 2 = 6 hộp.',
              'Total carbon dioxide from 3 people in 4 days is 3 × 1 × 4 = 12 kg. Dividing by 2 kg per canister gives 12 / 2 = 6 canisters.')
          },
          {
            id: 'c8vt-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng đường đi của khí thở ra trong khoang tàu vũ trụ theo đúng thứ tự.',
              'Put these 5 stages of exhaled air moving through a spacecraft filter in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Phi hành gia thở ra', 'Astronauts breathe out') },
              { text: q('Quạt hút không khí trong khoang', 'The fan draws in cabin air') },
              { text: q('Không khí đi vô hộp lọc', 'Air enters the filter canister') },
              { text: q('Carbon dioxide phản ứng thành muối rắn', 'Carbon dioxide reacts into solid salt') },
              { text: q('Không khí đã lọc quay về khoang', 'Cleaned air returns to the cabin') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Phi hành gia thở ra, quạt hút không khí trong khoang đưa vô hộp lọc; tại đó carbon dioxide phản ứng thành muối rắn để không khí đã lọc quay về khoang.',
              'Astronauts breathe out, the fan pulls cabin air into the canister, carbon dioxide reacts into solid salt, and cleaned air returns to the cabin.')
          },
          mc('c8vt-p6', 'real-world',
            q('Bảng bốn loại hộp giả sử (giữ 1,5 tới 4 kg, nặng 2 tới 6,5 kg): tàu cần hộp giữ ít nhất 2 kg khí và nặng không quá 5 kg. Chọn loại nào?',
              'Four supposed canister types (hold 1.5 to 4 kg, mass 2 to 6.5 kg): the craft needs at least 2 kg held and at most 5 kg mass. Which type?'),
            [
              [q('Loại A, vì khối lượng hộp 2,0 kg là nhẹ nhất trong cả bốn loại để tiết kiệm nhiên liệu', 'Type A, because its 2.0 kg mass is the lightest of all four to save launch fuel'),
                q('Loại A nhẹ rồi. Còn giữ 1,5 kg khí thì đã đủ mức 2 kg chưa?', 'Type A is light enough. But does holding 1.5 kg reach the 2 kg needed?')],
              [q('Loại B, vì giữ được tới 4,0 kg carbon dioxide là nhiều nhất trong cả bảng bốn loại', 'Type B, because holding 4.0 kg of carbon dioxide is the largest capacity in the table'),
                q('Loại B giữ được nhiều. Còn nặng 6,5 kg thì tàu có chịu không?', 'Type B holds plenty. But would the craft accept a 6.5 kg box?')],
              [q('Loại C, vì giữ được 3,0 kg khí và khối lượng 4,0 kg đều đạt đúng cả hai yêu cầu của tàu', 'Type C, because holding 3.0 kg and weighing 4.0 kg both satisfy the craft’s limits'),
                q('Loại C đạt cả hai: giữ 3,0 kg là hơn 2 kg, và nặng 4,0 kg là dưới 5 kg.', 'Type C meets both: holding 3.0 kg is more than 2, and 4.0 kg is under 5.'), true],
              [q('Loại D, vì giữ được 2,5 kg khí và khối lượng 5,5 kg cũng nhẹ hơn loại B một chút', 'Type D, because holding 2.5 kg and weighing 5.5 kg is slightly lighter than Type B'),
                q('Loại D giữ đủ khí. Còn 5,5 kg thì so với mức 5 kg ra sao?', 'Type D holds enough gas. But how does 5.5 kg compare with the 5 kg limit?')]
            ],
            q('Loại A giữ quá ít (1,5 < 2 kg); loại B và D quá nặng (6,5 và 5,5 > 5 kg). Chỉ loại C (giữ 3,0 kg; nặng 4,0 kg) đạt cả hai yêu cầu.',
              'Type A holds too little (1.5 < 2 kg); Types B and D are too heavy (6.5 and 5.5 > 5 kg). Only Type C (3.0 kg held; 4.0 kg mass) passes both.'),
            { svg: figP6, alt: q('Bảng bốn loại hộp lọc giả sử A, B, C, D với hai cột khí giữ được tính bằng kg và khối lượng hộp tính bằng kg.', 'Table of four supposed canisters A, B, C, D showing gas held in kg and canister mass in kg.') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử về kiểm tra hộp lọc ở trạm thử dưới đất, cùng một tình huống thực tế lúc chơi ngoài sân.',
          'Two supposed ground-lab filter tests, plus one real-life play moment outside.'),
        questions: [
          mc('c8vt-a1', 'real-world',
            q('Giả sử ở trạm thử có hai khoang y nhau, mỗi khoang hai người, thay hộp cùng lúc; khoang phải báo CO₂ tăng nhanh gấp đôi, mép hộp phải có khe hở. Nghi gì và kiểm sao?',
              'Suppose two identical ground cabins hold two people each with fresh boxes; the right cabin’s CO₂ rises twice as fast and its box rim has a gap. Suspect what and test how?'),
            [
              [q('Nghi khoang phải nóng hơn; cho người ra, kĩ sư đo nhiệt độ hai khoang một lần rồi kết luận', 'Suspect the right cabin is warmer; clear people out, measure both temperatures once, then decide'),
                q('Đo nhiệt độ một lần thì có biết được vì sao khí tăng nhanh không? Đề cho điều gì khác nhau giữa hai khoang?', 'Does one temperature reading explain the faster rise? What difference between the cabins does the question give?')],
              [q('Nghi hai người khoang phải thở mạnh hơn; cho ra ngoài, đếm nhịp thở mỗi người một phút rồi thôi', 'Suspect the right crew breathes harder; bring them out, count breaths for one minute each, then stop there'),
                q('Nhịp thở hơn kém chút ít có làm khí tăng gấp đôi không? Đếm xong mà không chạy lại khoang thì biết gì?', 'Could slightly faster breathing double the rise? Without rerunning the cabin, what do you learn?')],
              [q('Nghi hộp phải là hộp cũ; kĩ sư coi ngày ghi trên hai vỏ hộp rồi kết luận, không chạy thử lần nào', 'Suspect the right box is an old one; engineers read the dates on both boxes and decide with no test run'),
                q('Đề nói hai hộp thay lúc nào? Chỉ đọc ngày mà không đo khí thì đã chắc chưa?', 'When does the question say the boxes were replaced? Is reading dates without measuring gas enough?')],
              [q('Nghi khí lách qua khe; cho người ra, bơm cùng khí, đo 3 lần để khe và 3 lần dán kín', 'Suspect air leaks past the gap; clear people out, inject equal gas, compare 3 open vs 3 sealed runs'),
                q('Cho người ra hết, bơm cùng lượng khí rồi so 3 lần để khe với 3 lần dán kín khe vừa an toàn vừa kiểm chứng trực tiếp.', 'Clearing the crew, injecting equal gas, and comparing 3 open-gap vs 3 sealed runs is both safe and conclusive.'), true]
            ],
            q('Nghi không khí lách qua khe hở mà không đi xuyên qua lớp hạt. Cho người ra hết, bơm cùng lượng khí vô khoang phải, đo 3 lần khi để khe và 3 lần khi dán kín khe để so sánh.',
              'Suspect air leaks through the gap instead of passing through the pellets. Clear people out, inject equal gas into the right cabin, and compare 3 open-gap runs with 3 sealed-gap runs.'),
            { svg: figA1, alt: q('Hai khoang thử đặt cạnh nhau: hộp khoang trái khít, hộp khoang phải có đường nét đứt đỏ khe hở ở mép cạnh dấu hỏi.', 'Two test cabins side by side: left canister sealed flush, right canister with a red dashed rim gap beside a question mark.') }),
          mc('c8vt-a2', 'real-world',
            q('Giả sử kĩ sư muốn biết hạt cỡ 1 mm hay 4 mm giữ khí nhanh hơn. So sao cho công bằng?',
              'Suppose engineers want to know whether 1 mm or 4 mm pellets scrub CO₂ faster. How compare fairly?'),
            [
              [q('Cho hạt 1 mm chạy quạt tốc độ mạnh nhất trong khoang nhỏ, còn hạt 4 mm chạy quạt yếu trong khoang lớn', 'Run 1 mm pellets with high fan speed in a small chamber, and 4 mm pellets with a slow fan in a large one'),
                q('Đổi cả cỡ quạt lẫn thể tích khoang thì sao biết tốc độ lọc khác nhau là nhờ cỡ hạt 1 mm hay 4 mm?', 'Changing both fan speed and chamber size mixes variables—how can that isolate pellet size?')],
              [q('Cùng khoang thử không người, cùng khối lượng hạt, cùng quạt và khí, mỗi cỡ 5 lần, đo sau 30 phút', 'Same unmanned chamber, equal pellet mass, same fan and gas, 5 runs each size, measure at 30 min'),
                q('Giữ cùng khoang không người, cùng khối lượng hạt, cùng quạt và lượng khí, lặp 5 lần mỗi cỡ rồi đo sau 30 phút mới công bằng.', 'Keeping unmanned chamber, pellet mass, fan, and gas identical over 5 runs each, measured at 30 min, isolates pellet size fairly.'), true],
              [q('Đổ 2 kg hạt 1 mm vô hộp lớn so với 1 kg hạt 4 mm ở hộp nhỏ, thử mỗi cỡ 1 lần', 'Pack 2 kg of 1 mm pellets in a big box against 1 kg of 4 mm pellets in a small box, running each once'),
                q('Khác hẳn khối lượng hạt và chỉ thử 1 lần thì làm sao so sánh công bằng giữa hai kích cỡ hạt?', 'Different pellet masses and only 1 run cannot compare 1 mm and 4 mm sizes fairly, right?')],
              [q('Thử hạt 1 mm vào sáng sớm lúc khoang lạnh, thử hạt 4 mm vào giữa trưa lúc khoang nóng, mỗi cỡ 5 lần', 'Test 1 mm pellets in the early morning when the chamber is cold and 4 mm ones at hot noon, 5 runs each'),
                q('Ngoài cỡ hạt, giữa sáng và trưa còn thứ gì khác nhau nữa?', 'Besides pellet size, what else differs between morning and noon?')]
            ],
            q('Dùng cùng khoang thử không người, cùng khối lượng hạt, cùng quạt, bơm cùng lượng khí cho cả hai cỡ 1 mm và 4 mm, thử mỗi cỡ 5 lần rồi đo lượng CO₂ sau 30 phút.',
              'Use the same unmanned chamber, equal pellet mass, same fan, and equal injected gas for both 1 mm and 4 mm pellets, running 5 trials each and measuring CO₂ after 30 min.'),
            { svg: figA2, alt: q('Hai hộp mẫu đặt cạnh nhau: hộp trái chứa nhiều hạt nhỏ 1 mm, hộp phải chứa ít hạt to 4 mm cạnh dấu hỏi.', 'Two sample boxes side by side: left with small 1 mm pellets, right with larger 4 mm pellets beside a question mark.') }),
          {
            id: 'c8vt-a3', type: 'open', kind: 'explain',
            prompt: q('Chơi trốn tìm, em nhỏ tính chui vô cái tủ lạnh cũ bỏ ngoài sân rồi đóng cửa lại. Con nói gì và làm gì?',
              'Playing hide-and-seek, a young sibling tries to climb inside an old discarded fridge in the yard and shut the door. What do you say and do?'),
            figure: { svg: figA3, alt: q('Chiếc tủ lạnh cũ trống màu trung tính đặt ngoài sân cạnh khung dấu hỏi.', 'Empty old neutral-coloured refrigerator standing outside beside a question mark.') },
            points: [
              q('Kéo em ra liền, không cho ai chui vô tủ lạnh cũ.', 'Pull the child away at once and let nobody climb into an old fridge.'),
              q('Giải thích tủ đóng kín không có gió, khí thở ra dồn lại gây ngạt mà cửa khó mở từ trong.', 'Explain a sealed fridge traps exhaled air causing suffocation, and doors trap you inside.'),
              q('Báo ngay cho người lớn tới tháo bỏ cánh cửa tủ để giữ an toàn.', 'Tell an adult right away to remove the fridge door so nobody gets trapped.')
            ],
            model: q('Đứng lại em ơi, không được chui vô tủ lạnh cũ đâu! Tủ đóng kín không có gió, khí thở ra dồn lại làm ngạt rất nhanh mà cửa không tự mở từ bên trong được. Mình ra chỗ khác chơi rồi báo ngay cho ba mẹ ra tháo cửa tủ bỏ đi nha.',
              'Stop right there, never climb inside an old fridge! A sealed fridge has no airflow so exhaled air builds up and suffocates you fast, and the door will not open from inside. Let us play elsewhere and tell an adult right away to take the door off.'),
            explain: q('Câu trả lời tốt kéo em ra ngay, giải thích nguy cơ ngạt khi khí thở ra dồn lại trong tủ kín và cửa không tự mở, rồi báo người lớn tháo cửa tủ.',
              'A strong answer pulls the child away immediately, explains suffocation from trapped exhaled air and locked doors, and alerts an adult to remove the door.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (làm trên bàn, không hoá chất, không bao kín): cắt 12 mảnh giấy cam ghi "khí thở ra" và 6 mảnh giấy trắng ghi "hạt trong hộp"; cứ một mảnh trắng dán được với một mảnh cam thì để qua bên; mỗi lượt thêm 2 mảnh cam, ghép nếu còn mảnh trắng; kẻ bảng 6 lượt, ghi số mảnh cam còn lẻ sau mỗi lượt; viết 2 câu: từ lượt mấy thì mảnh cam bắt đầu dồn lại, và chuyện đó giống gì ở hộp lọc.',
          'At-home task (on a table, no chemicals, no sealed bags): cut 12 orange paper slips labelled "exhaled gas" and 6 white slips labelled "filter pellets"; pair one white slip with one orange slip and set them aside; each round add 2 orange slips and pair if white slips remain; make a 6-round table of unpaired orange slips; write 2 sentences on which round orange slips start piling up and how that matches a spacecraft canister.')
      },
      review: {
        cards: [
          { id: 'c8vt-r1', front: q('Vì sao khoang tàu vũ trụ đóng kín dù còn đủ oxygen vẫn có thể gặp nguy hiểm?', 'Why can a sealed spacecraft become dangerous even while plenty of oxygen remains?'),
            back: q('Vì khí carbon dioxide (CO₂) từ hơi thở dồn lại; quá nhiều sẽ gây nhức đầu, lú lẫn rồi bất tỉnh.', 'Because exhaled carbon dioxide (CO₂) builds up; too much causes headache, confusion, and fainting.') },
          { id: 'c8vt-r2', front: q('Phương trình hoá học xảy ra trong hộp lọc khí tàu vũ trụ là gì?', 'What chemical reaction happens inside the spacecraft air-scrubbing canister?'),
            back: q('2LiOH + CO₂ → Li₂CO₃ + H₂O: oxide acid CO₂ phản ứng với base LiOH tạo muối rắn Li₂CO₃ và nước.', '2LiOH + CO₂ → Li₂CO₃ + H₂O: acidic oxide CO₂ reacts with base LiOH to make solid salt Li₂CO₃ and water.') },
          { id: 'c8vt-r3', front: q('Trên tàu Apollo 13, hộp lọc chính tàu đổ bộ dùng được bao lâu cho 1 người và cho 3 người?', 'On Apollo 13, how long did the main lander canister last for 1 person and for 3 people?'),
            back: q('Đủ cho 41 giờ nếu 1 người thở, nhưng khi 3 người cùng thở thì dùng chưa tới 14 giờ.', 'It lasted 41 hours for 1 person breathing, but under 14 hours when 3 people breathed together.') },
          { id: 'c8vt-r4', front: q('Phi hành gia Apollo 13 đã xử lí thế nào khi hộp lọc tàu mẹ hình vuông không vừa lỗ tròn?', 'How did Apollo 13’s crew fit square mothership canisters into round lander ports?'),
            back: q('Theo hướng dẫn của kĩ sư dưới đất, họ nối bằng bao nhựa, bìa cứng, ống và băng keo có sẵn trên tàu.', 'Following ground engineers, they built adapters from plastic bags, cardboard, hose, and tape onboard.') },
          { id: 'c8vt-r5', front: q('Cần nhớ quy tắc an toàn nào về tủ, thùng kín và bao ni lông?', 'What safety rule applies to sealed fridges, chests, and plastic bags?'),
            back: q('Không chui vô tủ, thùng kín và không trùm bao ni lông; nếu có bạn bị kẹt, khó thở thì la to gọi người lớn, gọi 115 hoặc 113.', 'Never climb into sealed chests or wear plastic bags; if someone is trapped or struggling to breathe, shout for adults and call 115 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
