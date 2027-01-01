/* Lesson: p8-hovercraft — Tàu đệm khí: nặng mấy trăm tấn sao lướt được trên bùn? /
 * The hovercraft: how can hundreds of tonnes glide over mud?
 * Mở rộng KHTN 8 — Vật lí: Áp suất (áp suất, áp lực F = p × S, diện tích bị ép, áp suất khí quyển).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc phần đã kiểm chứng;
 * các liên kết ngoài không thuộc YouTube được bỏ tiền tố https:// do bộ lọc URL của công cụ):
 * - DiscoverHover, chương trình dạy học của hãng Neoteric (discoverhover.org/abouthovercraft/faq.htm) [trích]:
 *   tàu đệm khí thường gặp ép chừng 2,2 kPa, người đứng yên chừng 20 kPa; dùng cứu hộ trên bãi bùn, nước xiết, băng; váy bằng vải nylon phủ cao su.
 * - Griffon Hoverwork (griffonhoverwork.com/products/hovercraft/how-hovercraft-work/) [trích]:
 *   quạt nâng dồn khí xuống gầm, váy giữ khí, áp suất tăng thì thân nhấc lên, khí rò ra dưới mép váy, chân vịt gió đẩy đi.
 * - SR.N4 (en.wikipedia.org/wiki/SR.N4) [trích]:
 *   bản lớn nhất nặng 320 tấn, chở tới 418 khách và 60 xe; chạy qua eo biển Anh – Pháp từ 1968 tới 2000.
 * - Đại học Hàng không Embry-Riddle (eaglepubs.erau.edu/introductiontoaerospaceflightvehicles/chapter/hovercraft/) [trích]:
 *   lực đỡ chủ yếu là chênh lệch áp suất nhân diện tích gầm; đội cứu hộ Anh dùng trên bãi bùn quá mềm cho xe và quá cạn cho xuồng.
 * - AN TOÀN: bị máy cuốn, chảy máu nhiều là ca cấp cứu, gọi 115 hoặc 113 (QĐ 1166/QĐ-TTg, đang chuyển tiếp);
 *   bong bóng dễ làm trẻ nhỏ bị hóc nên người lớn thổi và gom bỏ.
 * - Video tham khảo (kiểm 2027-01-01):
 *   + BLV Hải Thanh Podcast, https://www.youtube.com/watch?v=6WUmnN98cMc [đọc lời thoại, tiếng Việt]
 *   + Push and Flow, https://www.youtube.com/watch?v=jFr2_EbbPnU [đọc trọn lời thoại, tiếng Anh]
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu trong câu hỏi (c1, c2, p3, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-hovercraft/lab'].model.draw;
  var path = D.path, rect = D.rect, circle = D.circle, fan = D.fan,
    airDots = D.airDots, groundStrip = D.groundStrip, hovercraft = D.hovercraft;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    MUD = '#92400e', WATER = '#3b82f6';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m²|kPa|Pa|kg|N|tấn|lần|lượt|câu|phút|m)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m²|kPa|Pa|kg|N|tonnes?|times?|trials?|cases?|min|m)(?![a-z²³])/g, '$1\u00a0$2');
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
    groundStrip(22, 136, 98, 18, 'water') +
    groundStrip(120, 136, 110, 18, 'mud') +
    hovercraft(54, 78, 144, {}) +
    airDots([[82, 124], [126, 124], [170, 124]]) +
    rect(252, 32, 132, 120, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(318, 104, '?', RED, 40) +
    lab(200, 206, 'sao tàu nặng lướt trên bùn?', 'how can it glide over mud?', BLUE),
    244
  );

  var figLift = card(
    rect(14, 14, 372, 142, '#f8fafc', SLATE, 2, 10) +
    groundStrip(26, 130, 348, 16, 'mud') +
    hovercraft(104, 62, 192, { hlLift: true }) +
    airDots([[132, 114], [166, 114], [200, 114], [234, 114], [268, 114]]) +
    go(162, 24, 162, 54, RED, 4) +
    go(238, 124, 238, 92, GREEN, 4) +
    lab(200, 190, 'áp suất nhỏ, gầm rộng', 'low pressure, wide hull', GREEN),
    226
  );

  var figGlide = card(
    rect(14, 14, 372, 142, '#f8fafc', SLATE, 2, 10) +
    groundStrip(26, 130, 164, 16, 'water') +
    groundStrip(190, 130, 184, 16, 'mud') +
    hovercraft(104, 66, 180, { hlProp: true }) +
    airDots([[132, 116], [194, 116], [254, 116]]) +
    go(84, 56, 44, 56, BLUE, 4) +
    go(294, 74, 348, 74, GREEN, 4) +
    lab(200, 190, 'ít ma sát, chân vịt đẩy', 'low friction, fan pushes', BLUE),
    226
  );

  var figRealNum = card(
    lab(200, 26, 'Hai số thật về tàu đệm khí', 'Two real hovercraft facts', INK) +
    rect(4, 62, 392, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 86, 'Tàu ~2,2 kPa; chân ~20 kPa', 'Craft ~2.2; foot ~20 kPa', BLUE) +
    rect(4, 132, 392, 58, '#fff7ed', AMBER, 2, 10) +
    lab(200, 154, 'SR.N4: 320 tấn, >400 khách', 'SR.N4: 320 t, >400 guests', AMBER),
    208
  );

  var figSummary = card(
    groundStrip(18, 110, 170, 14, 'mud') + hovercraft(36, 56, 134, {}) +
    airDots([[66, 98], [103, 98], [140, 98]]) +
    groundStrip(212, 110, 170, 14, 'water') + hovercraft(230, 56, 134, { hlProp: true }) +
    go(348, 46, 380, 46, GREEN, 3) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(102, 168, 'quạt, váy giữ', 'fan, skirt hold', BLUE) +
    lab(298, 168, 'F = p × S lớn', 'F = p × S big', GREEN) +
    lab(102, 228, 'ép ~2,2 kPa', 'push ~2.2 kPa', AMBER) +
    lab(298, 228, 'tránh khi nổ', 'stay far back', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    groundStrip(26, 140, 194, 14, 'mud') +
    hovercraft(54, 92, 138, { tear: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'váy rách, sao tàu hạ?', 'torn skirt: why drop?', BLUE),
    246
  );

  var figC2 = card(
    rect(16, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    groundStrip(22, 140, 90, 10, 'floor') + hovercraft(28, 76, 78, { hlSkirt: true }) +
    rect(128, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    groundStrip(134, 140, 90, 10, 'floor') + rect(140, 104, 78, 16, '#f97316', '#c2410c', 2, 5) +
    rect(158, 90, 34, 14, '#ffffff', '#475569', 1.6, 4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'thử cách nào chắc nhất?', 'which test is clearest?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(40, 44, 166, 86, '#eff6ff', BLUE, 2, 8) +
    go(70, 118, 70, 74, GREEN, 3) + go(123, 118, 123, 74, GREEN, 3) + go(176, 118, 176, 74, GREEN, 3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'chuyện nào cùng kiểu?', 'which event matches this?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    groundStrip(26, 138, 194, 16, 'mud') +
    hovercraft(54, 74, 138, {}) +
    airDots([[84, 122], [123, 122], [162, 122]]) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Hân nhầm ở đâu?', 'where is Han wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    groundStrip(26, 132, 62, 22, 'mud') + groundStrip(158, 132, 62, 22, 'mud') +
    rect(88, 132, 70, 24, '#e2e8f0', LINE, 1.5, 2) +
    hovercraft(54, 78, 138, {}) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'qua mương sâu thì sao?', 'over a deep ditch: what?', BLUE),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#fff7ed', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 38, 'tàu 6 000 kg', '6 000 kg', AMBER) +
    rect(206, 14, 186, 64, '#eff6ff', BLUE, 2, 10, ' class="p4-tile"') +
    lab(299, 38, 'gầm 30 m²', 'area 30 m²', BLUE) +
    rect(8, 88, 186, 64, '#f0fdf4', GREEN, 2, 10, ' class="p4-tile"') +
    lab(101, 112, '10 N mỗi kg', '10 N per kg', GREEN) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 130, '?', RED, 30) +
    lab(200, 198, 'ép hơn khí quyển mấy?', 'how many kPa above air?', RED),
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
      ['A', '1,5', '1.5', '20'],
      ['B', '5', '5', '90'],
      ['C', '2,5', '2.5', '50'],
      ['D', '4', '4', '35']
    ];
    var s = lab(48, 28, 'Tàu', 'Craft', INK) +
      lab(170, 28, 'Ép (kPa)', 'Push kPa', BLUE) +
      lab(314, 28, 'Vượt (cm)', 'Clear cm', GREEN) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 68 * i;
      s += rect(4, y0, 392, 64, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-craft="' + r[0] + '" data-kpa="' + r[2] + '" data-cm="' + r[3] + '"') +
        same(48, y0 + 40, r[0], INK) +
        (r[1] === r[2] ? same(170, y0 + 40, r[1], INK) : lab(170, y0 + 30, r[1], r[2], INK)) +
        same(314, y0 + 40, r[3], INK);
    });
    return card(s + lab(200, 364, 'đội cứu hộ chọn tàu nào?', 'which craft fits rescue?', BLUE), 404);
  })();

  var figA1 = card(
    rect(16, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    groundStrip(22, 140, 90, 10, 'floor') + hovercraft(28, 78, 78, {}) +
    rect(128, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    groundStrip(134, 140, 90, 10, 'floor') +
    path('M140,94 L218,78 L218,96 L140,112 Z', '#c2410c', 2, '#f97316') +
    rect(144, 78, 16, 14, '#78350f', INK, 1.4, 2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    groundStrip(22, 140, 90, 10, 'floor') + hovercraft(26, 82, 82, {}) +
    rect(128, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    groundStrip(134, 140, 90, 10, 'floor') + hovercraft(154, 82, 50, {}) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so rộng với hẹp thế nào?', 'wide vs narrow: how?', BLUE),
    246
  );

  var figA3 = card(
    /* Không vẽ trẻ em đứng gần tàu hay gần quạt */
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    groundStrip(26, 138, 194, 14, 'floor') +
    hovercraft(54, 74, 138, {}) +
    path('M28,128 H220', AMBER, 3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    246
  );

  var altLift = q('Tàu đệm khí thân cam cabin trắng, váy xám đen chứa chấm khí xanh nhạt trên bãi bùn nâu; mũi tên đỏ hướng xuống, mũi tên xanh lá hướng lên.',
    'Orange hovercraft with white cabin and dark skirt over pale-blue air dots on brown mud; red weight arrow down, green lift arrow up.');
  var altGlide = q('Tàu đệm khí lướt từ dải nước xanh dương sang bãi bùn nâu, chân vịt gió ở đuôi thổi gió ra sau và đẩy tàu đi tới.',
    'Hovercraft gliding from blue water onto brown mud, rear air propeller blowing air back and pushing it forward.');
  var altReal = q('Hai khung số thật: tàu ép khoảng 2,2 kPa so với chân người 20 kPa; tàu SR.N4 nặng 320 tấn chở hơn 400 khách.',
    'Two real-figure cards: craft pushes about 2.2 kPa vs human foot 20 kPa; SR.N4 weighed 320 tonnes with over 400 passengers.');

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
    id: 'p8-hovercraft',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Áp suất: xuồng mắc cạn, xe lún trục, sao chiếc tàu nặng mấy trăm tấn lại lướt êm qua bãi bùn?',
      'A Pressure extension: boats ground and trucks sink to their axles, so how does a huge craft glide over mud?'),
    terms: [
      q('áp suất', 'pressure'),
      q('áp lực', 'pressing force'),
      q('diện tích bị ép', 'contact area'),
      q('áp suất khí quyển', 'atmospheric pressure'),
      q('trọng lượng', 'weight'),
      q('lực nâng', 'lift force'),
      q('lực cản', 'drag'),
      q('ma sát', 'friction')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'BLV Hải Thanh Podcast', verified: '2027-01-01',
        title: q('Tàu đệm khí hoạt động như thế nào?', 'How does a hovercraft work? (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=6WUmnN98cMc' },
      { kind: 'video', lang: 'en', source: 'Push and Flow', verified: '2027-01-01',
        title: q('Cái gì đỡ con tàu đệm khí? (tiếng Anh)', 'Why hovercrafts float: pressure times area'),
        url: 'https://www.youtube.com/watch?v=jFr2_EbbPnU' }
    ],
    steps: {
      hook: {
        scenario: q('Con coi phim cứu hộ ở vùng bãi bồi. Nước ròng, bùn nhão mênh mông. Xuồng thì mắc cạn, xe thì lún tới trục bánh. Rồi một chiếc tàu kì lạ gầm rú lao tới: chạy trên mặt nước, lên luôn bãi bùn không dừng lại. Dưới gầm không có bánh xe, chỉ có vòng cao su phồng căng.',
          'You watch a rescue film on a wide tidal mudflat at low tide. Boats run aground and trucks sink to their axles. Then a roaring craft skims off the water straight onto the mud—no wheels underneath, just a bulging rubber skirt.'),
        prompt: q('Vì sao chiếc tàu nặng nhiều tấn này chạy được từ mặt nước lên bãi bùn mà không bị lún?',
          'Why can this multi-tonne craft skim straight from water onto soft mud without sinking?'),
        figure: { svg: figHook, alt: q('Tàu đệm khí thân cam cabin trắng có vòng váy xám đen chạy từ dải nước xanh sang dải bùn nâu cạnh dấu hỏi.', 'Orange-and-white hovercraft with dark skirt gliding from blue water onto brown mud beside a question mark.') },
        options: [
          { text: q('Vì vòng cao su phồng căng giống chiếc phao cứu sinh chỉ nhờ nước đẩy ngược lên mới chạy nổi', 'Because the bulging rubber skirt works like a life ring that only floats when water pushes it up') },
          { text: q('Vì quạt dồn khí vô gầm rộng tạo lực nâng đỡ thân tàu lên trên, không chạm sâu vô bùn hay nước', 'Because fans trap air under its wide hull to lift the craft clear of both water and soft mud') },
          { text: q('Vì bên dưới vòng cao su có hàng chục bánh xe nhỏ chạy ẩn giúp tàu bám chắc lên lớp bùn nhão', 'Because dozens of hidden small wheels inside the rubber skirt grip firmly across the soft mud') }
        ],
        answer: 1,
        reveal: q('Quạt nâng dồn không khí xuống dưới gầm rộng, tấm váy cao su giữ khí lại. Áp suất lớp khí chỉ cao hơn khí quyển chút ít, nhưng nhân với diện tích gầm rất rộng nên tạo lực nâng đủ nhấc cả con tàu.',
          'Lift fans push air under the wide hull while the rubber skirt holds it in. Even slightly higher pressure times a huge hull area creates enough lift to hold the whole craft up.')
      },
      explore: {
        intro: q('Tàu mẫu giả sử ở trò 1 có khe hở dưới mép váy cao 10 cm. Con đoán trước rồi mới xem kết quả. Mỗi câu chỉ tính lần đầu.',
          'The supposed model craft in game 1 hovers with a 10 cm skirt gap. Guess first, then see the result. Only your first guess counts.'),
        widget: 'p8-hovercraft/lab',
        tasks: [
          { id: 'p8ng-t1', auto: true, text: q('Mở Tàu nhấc cao hay thấp? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Higher or lower? Get 4 cases right on the first guess.') },
          { id: 'p8ng-t2', auto: true, text: q('Mở Phần nào lo việc này? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which part? Get 4 cases right on the first guess.') },
          { id: 'p8ng-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm khe hở thấp đi, cao lên hay vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes lower, raise, or keep the gap?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Lớp khí áp suất thấp mà đỡ nổi tàu nặng', 'How low-pressure air holds up a heavy craft'),
            items: [
              { svg: figLift, alt: altLift,
                text: q('Quạt nâng dồn khí xuống gầm, váy giữ lại làm **áp suất** cao hơn **áp suất khí quyển** một chút.', 'Lift fans trap air inside the skirt so **pressure** rises slightly above **atmospheric pressure**.') },
              { svg: figLift, alt: altLift,
                text: q('**Áp lực** bằng áp suất nhân **diện tích bị ép** (F=p×S); gầm rộng cho **lực nâng** đỡ **trọng lượng**.', '**Pressing force** equals pressure times **contact area** (F=p×S); wide hulls lift the **weight**.') },
              { svg: figGlide, alt: altGlide,
                text: q('Thân nhấc khỏi bùn nên giảm **ma sát** và **lực cản**; chân vịt gió ở đuôi đẩy tàu lướt đi.', 'Lifted off the mud, **friction** and **drag** drop, so the rear propeller pushes it smoothly.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Tàu này nổi nhờ nước đẩy như ghe xuồng? Không: lớp khí dưới gầm đỡ nó, nên lên bùn vẫn chạy.', 'Does it float on water like a boat? No: the air cushion holds it up, so it glides over mud too.') },
          {
            type: 'check',
            question: mc('p8ng-c1', 'explain',
              q('Giả sử tàu đang chạy thì tấm váy bị rách một đoạn dài; quạt nâng vẫn quay y như cũ mà thân tàu hạ dần xuống. Vì sao?',
                'Suppose the skirt tears badly while running; the lift fan keeps spinning at the same speed, yet the hull sinks down. Why?'),
              [
                [q('Vì mất một miếng váy cao su nên thân tàu bị nặng lệch hẳn sang phía không rách', 'Because losing a piece of rubber makes the hull tip heavily toward the intact side'),
                  q('Một miếng cao su nhẹ cỡ nào so với con tàu mấy tấn? Còn thứ gì dưới gầm vừa đổi khác?', 'How light is a rubber strip next to a craft of several tonnes? What else changed under the hull?')],
                [q('Vì quạt nâng phải thổi không khí ra cả bên ngoài nên cánh quạt tự quay chậm lại', 'Because the lift fan has to blow air outside too, forcing the fan blades to slow down'),
                  q('Con đọc lại đề: quạt nâng lúc này quay ra sao?', 'Read the question again: how is the lift fan turning now?')],
                [q('Vì khí thoát qua chỗ rách nhanh hơn, áp suất giảm và lực nâng không đủ đỡ tàu', 'Because air leaks faster through the tear, pressure drops, and lift cannot hold it'),
                  q('Khí rò quá nhanh qua vết rách làm giảm áp suất dưới gầm, nên lực nâng yếu đi không còn đỡ nổi trọng lượng.', 'Air leaks fast through the tear, lowering cushion pressure so lift can no longer balance the craft’s weight.'), true],
                [q('Vì không khí từ bên ngoài ùa ngược vô vết rách rồi đè nặng lên gầm thân tàu', 'Because outside air rushes inward through the tear and presses down on the hull'),
                  q('Trong gầm với ngoài trời, bên nào áp suất cao hơn? Vậy khí chảy theo chiều nào?', 'Inside the hull or outside, where is pressure higher? So which way does air flow?')]
              ],
              q('Khi tấm váy rách dài, không khí thoát ra ngoài nhanh hơn lượng quạt dồn vô, khiến áp suất dưới gầm giảm và lực nâng không còn đủ đỡ trọng lượng tàu.',
                'Through a long tear, air escapes faster than the fan supplies it, dropping cushion pressure so lift no longer supports the craft’s weight.'),
              { svg: figC1, alt: q('Tàu đệm khí trên bùn nâu, mép váy xám đen có một vết rách đỏ, cạnh dấu hỏi.', 'Hovercraft over brown mud with a red tear in its dark skirt, beside a question mark.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật về tàu đệm khí', 'Two real numbers about hovercraft'),
            items: [
              { svg: figRealNum, alt: altReal,
                text: q('Lớp khí dưới tàu thường gặp ép chừng 2,2 kPa, còn bàn chân người đứng yên ép chừng 20 kPa.', 'A typical hovercraft cushion pushes about 2.2 kPa, while a standing foot pushes about 20 kPa.') },
              { svg: figRealNum, alt: altReal,
                text: q('Chiếc SR.N4 lớn nhất qua eo biển Anh – Pháp nặng chừng 320 tấn, chở hơn 400 khách.', 'The largest SR.N4 across the English Channel weighed about 320 tonnes and carried over 400 passengers.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Phải thổi luồng khí thật mạnh như tên lửa mới nhấc nổi? Không: áp suất chỉ hơn khí quyển chút ít, nhờ gầm rộng.', 'Does it need a rocket-like blast to lift? No: pressure is barely above air, multiplied by a wide hull.') },
          {
            type: 'check',
            question: mc('p8ng-c2', 'real-world',
              q('Giả sử kĩ sư muốn biết có đúng tấm váy giúp tàu nhấc cao hơn không. Cách kiểm chứng nào chắc nhất?',
                'Suppose engineers want to test whether the skirt truly helps a craft hover higher. Which test is clearest?'),
              [
                [q('Một tàu mẫu cùng khối lượng, tốc độ quạt, sàn phẳng: 10 lượt có váy, 10 lượt tháo váy, đo khe hở', 'One model craft, same mass, fan speed, flat floor: 10 runs with skirt, 10 without, measure gap'),
                  q('Giữ nguyên tàu, khối lượng, quạt và mặt sàn, chỉ đổi có hoặc tháo váy rồi lặp 10 lượt mới chắc chắn.', 'Holding craft, mass, fan speed, and floor fixed across 10 trials each isolates the skirt’s effect cleanly.'), true],
                [q('So khe hở của một chiếc tàu lớn có lắp váy với một chiếc tàu nhỏ không lắp váy trên hai bến', 'Compare the gap of a large skirted craft against a small unskirted craft at two separate docks'),
                  q('Khác cả cỡ tàu, quạt lẫn mặt bến thì sao biết khe hở cao hơn là nhờ tấm váy hay nhờ tàu lớn?', 'Different craft sizes, fans, and docks mix variables—how would you know the skirt caused the difference?')],
                [q('Chỉ cho chiếc tàu mẫu có lắp váy chạy thử đúng 10 lượt trên sàn phẳng rồi ghi lại khe hở', 'Run only the skirted model craft for 10 trials on a flat floor and record its hover gap'),
                  q('Không chạy thêm các lượt tháo váy trên cùng mặt sàn để đối chứng thì lấy gì so sánh cao thấp?', 'Without matching unskirted runs as a control, what can you compare the hover height against?')],
                [q('Hỏi những người lái tàu đệm khí lâu năm xem họ cảm thấy thích chạy loại có váy hay không váy hơn', 'Ask experienced hovercraft pilots whether they personally prefer driving craft with or without a skirt'),
                  q('Ý thích cá nhân có thay được phép đo khe hở trực tiếp khi giữ nguyên mọi điều kiện thử không?', 'Can personal preference replace direct hover-gap measurements under controlled conditions?')]
              ],
              q('Kĩ sư dùng một tàu mẫu, giữ nguyên khối lượng, tốc độ quạt và mặt sàn phẳng, đo khe hở 10 lượt có váy và 10 lượt tháo váy để so công bằng.',
                'Engineers use one model craft with the same mass, fan speed, and flat floor, measuring the gap over 10 skirted and 10 unskirted runs.'),
              { svg: figC2, alt: q('Hai khung so sánh: bên trái tàu mẫu có váy xám đen, bên phải tàu mẫu tháo váy trên sàn phẳng cạnh dấu hỏi.', 'Two comparison frames: left shows a model craft with a dark skirt, right without a skirt on a flat floor beside a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không lại gần tàu đang nổ máy, không thọc tay vô quạt. Có người bị quạt cuốn, chảy máu nhiều: la to gọi người lớn, gọi 115 hoặc 113.',
            'Stay away from running craft and never touch fans. If a fan catches someone with heavy bleeding: shout for an adult, call 115 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: quạt nâng và váy giữ khí tạo lực nâng F = p × S lớn dù áp suất chỉ chừng 2,2 kPa; tránh xa tàu đang nổ máy.', 'Summary: lift fan and skirt make large F = p × S at soft ~2.2 kPa pressure; stay clear of running craft.') },
        keyPoints: [
          { svg: figLift, alt: altLift, text: q('Quạt nâng dồn khí, tấm váy giữ khí tạo áp suất dưới gầm.', 'The lift fan traps air inside the skirt to build pressure.') },
          { svg: figLift, alt: altLift, text: q('Áp suất nhỏ nhân diện tích gầm rộng ra lực nâng lớn.', 'Small pressure times a wide hull creates huge lift force.') },
          { svg: figGlide, alt: altGlide, text: q('Thân nhấc khỏi bùn nên ít ma sát, chân vịt đẩy tàu lướt.', 'Lifted clear of mud, low friction lets the rear fan push.') },
          { svg: figRealNum, alt: altReal, text: q('Tàu ép chừng 2,2 kPa, nhẹ hơn bàn chân người đứng yên.', 'Craft push about 2.2 kPa—gentler than a standing foot.') },
          { svg: figA3, alt: q('Đứng sau hàng rào, tránh xa tàu đang nổ máy và cánh quạt.', 'Stay behind the barrier, clear of running craft and fans.'), text: q('Không lại gần tàu đang nổ máy hay thọc tay vô quạt.', 'Never go near running craft or reach into spinning fans.') }
        ],
        links: [
          { lesson: 'p8-pressure', note: q('Nối bài Áp suất: công thức áp lực F = p × S và cách tăng giảm áp suất bằng diện tích.', 'Links to Pressure: F = p × S and changing pressure through contact area.') },
          { lesson: 'p8-fluid-pressure', note: q('Nối bài Áp suất chất lỏng và chất khí: chênh lệch áp suất khí so với áp suất khí quyển.', 'Links to Fluid pressure: air pressure differences relative to atmospheric pressure.') }
        ]
      },
      practice: {
        questions: [
          mc('p8ng-p1', 'connect',
            q('Nối bài Áp suất: áp suất không lớn mà ép trên diện tích rộng thì ra lực rất lớn. Chuyện nào cũng giống vậy?',
              'Link to Pressure: modest pressure acting across a wide area yields a huge force. Which event is the same?'),
            [
              [q('Đầu cây kim khâu nhỏ xíu chỉ cần ấn nhẹ bằng ngón tay là đâm thủng lớp vải dày', 'A tiny sewing needle tip pierces thick cloth with just a gentle push of one finger'),
                q('Đầu kim là diện tích rất nhỏ để tăng áp suất, hay diện tích rộng để cộng dồn lực lớn?', 'Is a needle tip a tiny area raising pressure, or a wide area multiplying modest pressure?')],
              [q('Gió vừa phải thổi vô tấm bạt che sân thật rộng mà kéo nghiêng cả cây cột sắt chống bạt', 'A moderate breeze pushing on a huge courtyard awning pulls its iron support post sideways'),
                q('Áp suất gió vừa phải tác dụng lên diện tích tấm bạt thật rộng tạo ra áp lực rất lớn làm nghiêng cột.', 'Modest wind pressure acting over a huge awning area produces a large force that tilts the post.'), true],
              [q('Thả viên sỏi nhỏ rớt thẳng xuống mặt ao phẳng làm các giọt nước bắn tung lên quanh đó', 'Dropping a small pebble straight into a calm pond splashes water droplets upward around it'),
                q('Viên sỏi nhỏ chạm mặt nước có phải áp suất nhỏ tác dụng lên diện tích thật rộng không?', 'Does a small pebble hitting water involve modest pressure over a huge surface area?')],
              [q('Đưa thanh nam châm lại gần hộp đinh sắt nhỏ làm mấy cây đinh bật nhảy dính chặt vô đầu thanh', 'Bringing a bar magnet near a box of small iron nails makes them leap onto the magnet tip'),
                q('Nam châm hút đinh là lực từ, đâu phải áp suất chất khí nhân với diện tích bị ép rộng?', 'A magnet pulling nails is magnetic force, not modest pressure spread over a wide area, right?')]
            ],
            q('Gió chỉ tạo áp suất vừa phải, nhưng vì diện tích tấm bạt che sân rất rộng nên tổng áp lực F = p × S đủ lớn để kéo nghiêng cả cây cột.',
              'The breeze creates only modest pressure, yet over the awning’s huge area, total force F = p × S grows big enough to tilt the post.'),
            { svg: figP1, alt: q('Tấm chữ nhật rộng viền xanh dương chịu ba mũi tên lực xanh lá song song đẩy lên cạnh dấu hỏi.', 'Wide blue-bordered rectangle pushed by three parallel green force arrows beside a question mark.') }),
          mc('p8ng-p2', 'find-error',
            q('Bạn Hân nói: “Tàu nằm trên lớp khí, mà khí thì nhẹ hều, nên mặt bùn khỏi phải đỡ sức nặng nào của con tàu.” Hân nhầm ở đâu?',
              'Han says: “The craft rests on air, and air is feather-light, so the mud does not have to support any of the craft’s weight.” Where is Han wrong?'),
            [
              [q('Nhầm vì không khí bị nén dưới gầm tàu nặng còn hơn cả thân tàu sắt ở bên trên nó', 'Wrong because compressed air under the hull weighs even more than the metal craft above'),
                q('Một lớp khí mỏng thì nặng được bao nhiêu so với con tàu mấy tấn?', 'How much can a thin layer of air weigh next to a craft of several tonnes?')],
              [q('Nhầm vì tàu đệm khí chỉ nổi được khi bánh xe ngầm dưới đáy tì thẳng lên lớp bùn cứng', 'Wrong because hovercraft only stay up when hidden wheels underneath press on firm mud'),
                q('Con nhìn lại hình: giữa gầm tàu và mặt bùn là thứ gì?', 'Look at the picture again: what lies between the hull and the mud?')],
              [q('Nhầm vì chỉ khi tàu chạy trên mặt nước thì mới nhẹ, còn lên bãi bùn tàu nặng gấp đôi', 'Wrong because a craft is light only on water and becomes twice as heavy on soft mud'),
                q('Chở y nguyên đồ cũ mà qua bùn thì trọng lượng tàu có đổi không?', 'With the same load on board, does the weight change when it moves onto mud?')],
              [q('Nhầm vì trọng lượng còn nguyên, lớp khí truyền xuống bùn nhưng trải rộng nên áp suất nhỏ', 'Wrong: full weight stays; air passes it to mud over a wide area so pressure is low'),
                q('Mặt bùn vẫn đỡ đủ trọng lượng tàu qua lớp khí, chỉ là trải đều trên gầm rộng nên áp suất ép rất nhỏ.', 'The mud still bears the full weight via the air cushion, just spread across a wide hull so pressure stays small.'), true]
            ],
            q('Trọng lượng con tàu không biến mất: lớp khí dưới gầm truyền toàn bộ sức nặng đó xuống mặt bùn, chỉ là dàn trải trên diện tích rất rộng nên áp suất nhỏ.',
              'The craft’s weight never vanishes: the air cushion transmits all of it onto the mud, spread across a wide area so pressure stays gentle.'),
            { svg: figP2, alt: q('Tàu đệm khí lơ lửng trên chấm khí xanh nhạt phía trên dải bùn nâu cạnh khung dấu hỏi.', 'Hovercraft hovering on pale-blue air dots above a brown mud strip beside a question mark.') }),
          mc('p8ng-p3', 'what-if',
            q('Giả sử tàu đang chạy thì băng ngang một con mương sâu, rộng gần nửa chiều dài tàu. Chuyện gì dễ xảy ra?',
              'Suppose the craft crosses a deep ditch nearly half as wide as the craft’s length. What is likely to happen?'),
            [
              [q('Khí dưới gầm tuôn xuống lòng mương, áp suất lớp khí giảm mạnh và thân tàu xệ xuống', 'Air rushes down into the ditch, cushion pressure drops sharply, and the hull sags down'),
                q('Khoảng hở lớn của mương làm khí thoát nhanh xuống dưới, áp suất dưới gầm tụt và thân tàu xệ xuống.', 'The wide ditch lets cushion air pour downward, dropping pressure so the hull drops.'), true],
              [q('Lớp khí bị hút ngược lên cao hơn làm thân tàu nảy vọt lên khỏi mặt đất cao gấp đôi', 'The air cushion gets sucked upward, making the hull bounce twice as high off the ground'),
                q('Bên dưới tự nhiên có chỗ trống lớn thì khí dồn lại hay tản đi?', 'When a big empty space opens below, does air bunch up or spread out?')],
              [q('Con mương giữ thêm không khí nên lớp đệm dày gấp đôi giúp tàu lướt êm và nhanh hơn nữa', 'The ditch traps extra air, doubling cushion thickness so the craft glides even faster'),
                q('Hai đầu mương có gì chặn khí lại không?', 'Is there anything at the two ends of the ditch to hold air in?')],
              [q('Tấm váy tự kéo dài gấp đôi chạm tận đáy mương nên áp suất dưới gầm hoàn toàn không đổi', 'The skirt stretches twice as long to reach the ditch floor so cushion pressure never changes'),
                q('Tấm váy may sẵn một cỡ thì có tự dài ra được không?', 'Can a skirt made in one fixed size grow longer by itself?')]
            ],
            q('Khi băng ngang con mương sâu và rộng, khí dưới gầm tuôn nhanh xuống mương làm áp suất giảm mạnh, lực nâng tụt nên thân tàu xệ xuống.',
              'Crossing a deep, wide ditch lets cushion air pour downward, sharply lowering pressure and lift so the hull drops.'),
            { svg: figP3, alt: q('Tàu đệm khí đi ngang qua một khe mương sâu rộng giữa hai bờ bùn nâu cạnh khung dấu hỏi.', 'Hovercraft crossing a wide deep ditch between two brown mud banks beside a question mark.') }),
          {
            id: 'p8ng-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử tàu đệm khí nặng 6 000 kg, mỗi kg có trọng lượng 10 N, gầm rộng 30 m². Lớp khí phải ép hơn khí quyển mấy kPa? (1 kPa = 1 000 Pa)',
              'Suppose a hovercraft has mass 6 000 kg (10 N per kg) and a 30 m² cushion area. How many kPa above air pressure must it push? (1 kPa = 1 000 Pa)'),
            figure: { svg: figP4, alt: q('Ba ô số liệu: nặng 6 000 kg; gầm 30 m²; 10 N mỗi kg; và ô dấu hỏi áp suất kPa.', 'Three data tiles: mass 6 000 kg; area 30 m²; 10 N per kg; plus question mark for kPa.') },
            answer: 2, tolerance: 0, unit: q('kPa', 'kPa'),
            commonErrors: [
              { value: 2000, feedback: q('Con coi lại đơn vị đề hỏi: Pa hay kPa?', 'Check the unit asked for: Pa or kPa?') },
              { value: 0.2, feedback: q('Con đã đổi khối lượng ra trọng lượng chưa?', 'Did you turn mass into weight first?') },
              { value: 1800, feedback: q('Áp suất bằng lực chia hay nhân với diện tích bị ép?', 'Is pressure force divided by area, or multiplied by it?') }
            ],
            wrongFeedback: q('Cái gì ép lên lớp khí, và ép trên diện tích bao nhiêu? Con viết lại công thức áp suất trước đã.', 'What presses on the air layer, and over how much area? Write the pressure formula first.'),
            hint: q('Đi theo đường này: khối lượng, trọng lượng, áp suất theo Pa. Rồi đổi đơn vị sao nữa?', 'Follow this path: mass, weight, pressure in Pa. Then how do you change the unit?'),
            explain: q('Trọng lượng tàu là 6 000 × 10 = 60 000 N. Áp suất lớp khí là 60 000 : 30 = 2 000 Pa = 2 kPa.',
              'Weight is 6 000 × 10 = 60 000 N. Cushion pressure is 60 000 / 30 = 2 000 Pa = 2 kPa.')
          },
          {
            id: 'p8ng-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng giúp chiếc tàu đệm khí nhấc khỏi mặt bến rồi lướt đi theo đúng thứ tự.',
              'Put these 5 stages of a hovercraft lifting off the dock and gliding forward in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Quạt nâng hút không khí', 'The lift fan draws in air') },
              { text: q('Khí dồn vô khoang dưới gầm', 'Air fills the chamber under the hull') },
              { text: q('Áp suất dưới gầm tăng dần', 'Pressure under the hull builds up') },
              { text: q('Lực nâng bằng trọng lượng, thân tàu nhấc lên', 'Lift matches weight and the hull rises') },
              { text: q('Chân vịt gió đẩy tàu lướt đi', 'The air propeller pushes the craft forward') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Bắt đầu từ bộ phận hút không khí trước khi có áp suất và lực nâng?', 'Start with the part drawing air in before pressure and lift can build?'),
            explain: q('Quạt nâng hút không khí dồn vô khoang dưới gầm làm áp suất tăng dần; khi lực nâng bằng trọng lượng thì thân nhấc lên và chân vịt gió đẩy tàu lướt đi.',
              'The lift fan draws air into the hull chamber, building pressure until lift matches weight to raise the hull, then the propeller pushes it forward.')
          },
          mc('p8ng-p6', 'real-world',
            q('Bảng bốn tàu giả sử (ép 1,5 tới 5 kPa, vượt 20 tới 90 cm): đội cứu hộ cần tàu ép không quá 3 kPa và vượt vật cản ít nhất 40 cm. Chọn tàu nào?',
              'Four supposed craft (push 1.5 to 5 kPa, clear 20 to 90 cm): rescue team needs push at most 3 kPa and clearance at least 40 cm. Which craft?'),
            [
              [q('Tàu A, vì áp suất ép 1,5 kPa là nhẹ xuống bùn nhất trong cả bốn tàu', 'Craft A, because 1.5 kPa is the gentlest push on mud of all four craft'),
                q('Tàu A ép nhẹ thật. Còn vượt 20 cm thì đã tới mức đội cần chưa?', 'Craft A does press gently. But does clearing 20 cm reach what the team needs?')],
              [q('Tàu B, vì vượt được vật cản cao tới 90 cm là cao nhất trong bảng', 'Craft B, because clearing 90 cm obstacles is the highest in the table'),
                q('Tàu B vượt cao thật. Còn ép 5 kPa thì có quá mức cho phép không?', 'Craft B does clear high. But does pressing 5 kPa go over the limit?')],
              [q('Tàu C, vì ép 2,5 kPa và vượt vật cản 50 cm đều đạt cả hai yêu cầu', 'Craft C, because 2.5 kPa push and 50 cm clearance both meet the two limits'),
                q('Đúng rồi: ép 2,5 kPa là dưới mức 3 kPa, còn vượt 50 cm thì hơn mức 40 cm.', 'Right: 2.5 kPa is under the 3 kPa limit, and 50 cm is above the 40 cm needed.'), true],
              [q('Tàu D, vì ép nhẹ hơn tàu B và vượt cao hơn tàu A khá nhiều', 'Craft D, because it pushes less than B and clears higher than A'),
                q('Hơn tàu này, kém tàu kia chưa đủ. Con so 4 kPa và 35 cm với hai mức đội đặt ra xem?', 'Beating other craft is not enough. Compare 4 kPa and 35 cm with the two limits the team set?')]
            ],
            q('Tàu A vượt thấp (20 < 40 cm); tàu B ép quá mạnh (5 > 3 kPa); tàu D trượt cả hai (4 kPa; 35 cm). Chỉ tàu C (2,5 kPa; 50 cm) đạt cả hai yêu cầu.',
              'Craft A clears too low (20 < 40 cm); Craft B pushes too hard (5 > 3 kPa); Craft D misses both (4 kPa; 35 cm). Only Craft C (2.5 kPa; 50 cm) passes both.'),
            { svg: figP6, alt: q('Bảng bốn tàu giả sử A, B, C, D với cột áp suất ép xuống bùn (kPa) và vượt vật cản (cm).', 'Table of four supposed craft A, B, C, D showing mud pressure (kPa) and obstacle clearance (cm).') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử của đội kĩ thuật và một tình huống an toàn ở bến tàu.',
          'Two supposed engineering cases plus one real safety situation at the dock.'),
        questions: [
          mc('p8ng-a1', 'real-world',
            q('Giả sử đội có hai tàu y hệt; từ hôm gắn thêm thùng đồ nghề nặng bên hông trái, tàu hai cứ xệ bên trái, mép váy trái quẹt mặt bến. Nghi gì và kiểm sao?',
              'Suppose a team has two identical craft; since mounting a heavy toolbox on the left side, craft two tilts left and drags its left skirt. Suspect what and test how?'),
            [
              [q('Nghi quạt nâng của tàu hai đã yếu; thay quạt mới, đổi luôn tấm váy khác rồi cho chạy thử lại', 'Suspect craft two has a weak lift fan; fit a new fan, also swap the whole skirt, then run it again'),
                q('Đổi hai thứ cùng một lượt thì con biết tàu hết xệ là nhờ thứ nào?', 'If you change two things at once, how do you know which one fixed the tilt?')],
              [q('Nghi thùng đồ làm nặng lệch bên; thợ máy đo hai bên, dời thùng vô giữa, đo lại 3 lần', 'Suspect lopsided weight; mechanics measure both gaps, center the box, re-measure 3 times'),
                q('Đo khe hở hai bên rồi dời thùng vô giữa và đo lại 3 lần kiểm tra đúng giả thuyết nặng lệch.', 'Measuring both sides, centering the box, and re-measuring 3 times tests lopsided weight directly.'), true],
              [q('Nghi mặt bến bị nghiêng sang trái; dời tàu hai sang bến khác rồi nhìn bằng mắt coi nó còn xệ không', 'Suspect the dock slopes left; move craft two to another dock and just look whether it still sags'),
                q('Tàu một cũng đậu ở bến này, nó có xệ không?', 'Craft one uses this dock too. Does it sag?')],
              [q('Nghi mép váy trái đã mòn; thay mép váy trái mới rồi cho tàu chạy ngay, khỏi đo lại hai bên', 'Suspect the left skirt edge wore out; replace it and send the craft off at once, without measuring both sides'),
                q('Không đo lại thì lấy gì biết tàu đã hết xệ? Mà từ hôm nào nó mới bắt đầu xệ?', 'Without measuring, how would you know the sag is gone? And since which day has it sagged?')]
            ],
            q('Nghi thùng đồ nghề làm tàu nặng lệch bên trái. Thợ máy đo khe hở hai bên, dời thùng vô giữa tàu rồi đo lại 3 lần để kiểm chứng.',
              'Suspect the toolbox makes the left side heavier. Mechanics measure both gaps, move the box to the center, and re-measure 3 times to verify.'),
            { svg: figA1, alt: q('Hai khung so sánh: tàu một cân bằng, tàu hai có thùng đồ bên trái nên thân nghiêng xệ sang trái cạnh dấu hỏi.', 'Two comparison frames: craft one sits level, craft two with a left toolbox tilts down on the left beside a question mark.') }),
          mc('p8ng-a2', 'real-world',
            q('Giả sử kĩ sư muốn biết gầm rộng hay gầm hẹp đỡ được nhiều hơn khi cùng một cái quạt. So sao cho công bằng?',
              'Suppose engineers want to test whether a wide or narrow hull supports more weight with the same fan. How compare fairly?'),
            [
              [q('Cho tàu mẫu gầm rộng gắn quạt lớn, còn tàu mẫu gầm hẹp gắn quạt nhỏ rồi so khối lượng chở được', 'Put a big fan on the wide model and a small fan on the narrow model, then compare max load'),
                q('Dùng hai cái quạt mạnh yếu khác nhau thì sao biết chở nhiều hơn là nhờ gầm rộng hay nhờ quạt lớn?', 'Using different fans mixes variables—how would you tell whether hull width or fan power made the difference?')],
              [q('Chỉ lấy một tàu mẫu gầm rộng đặt thêm từng quả cân tới khi chạm sàn trong đúng 10 lượt thử', 'Test only a wide-hull model by adding weights until it touches the floor across 10 trials'),
                q('Không thử thêm tàu mẫu gầm hẹp dùng cùng cái quạt đó thì lấy gì so sánh rộng với hẹp?', 'Without testing a matching narrow-hull model with the same fan, what can you compare against?')],
              [q('Đặt cùng 1 quả cân lên hai tàu mẫu gầm rộng và gầm hẹp rồi nhìn bằng mắt xem chiếc nào vững hơn', 'Place 1 weight on both wide and narrow models and judge by eye which craft looks steadier'),
                q('Một quả cân mà cả hai tàu đều đỡ nổi thì có biết tàu nào đỡ được nhiều hơn không?', 'If both craft can hold that one weight, do you learn which one can hold more?')],
              [q('Hai mẫu cùng khối lượng, cùng quạt, cùng váy, chỉ khác gầm; đặt thêm cân tới chạm sàn, 10 lượt', 'Two models with equal mass, fan, skirt, differing only in hull; add weights to touchdown, 10 runs'),
                q('Giữ cùng khối lượng, quạt và loại váy, chỉ đổi diện tích gầm rồi thêm cân tới chạm sàn 10 lượt mới công bằng.', 'Matching mass, fan, and skirt while varying only hull area across 10 load-to-touchdown trials is fair.'), true]
            ],
            q('Kĩ sư dùng hai tàu mẫu cùng khối lượng, cùng quạt và cùng loại váy, chỉ khác diện tích gầm, đặt thêm từng quả cân tới khi chạm sàn, mỗi mẫu 10 lượt.',
              'Engineers use two models with the same mass, fan, and skirt differing only in hull area, adding weights until touchdown for 10 trials each.'),
            { svg: figA2, alt: q('Hai khung so sánh: bên trái tàu mẫu gầm rộng, bên phải tàu mẫu gầm hẹp trên sàn phẳng cạnh dấu hỏi.', 'Two comparison frames: wide-hull model on left, narrow-hull model on right on a flat floor beside a question mark.') }),
          {
            id: 'p8ng-a3', type: 'open', kind: 'explain',
            prompt: q('Ở bến có tàu đệm khí đang nổ máy, em nhỏ thấy tấm váy phồng lên ngộ quá, tính chạy lại sờ. Con nói gì và làm gì?',
              'At the dock, a hovercraft is running; a young sibling thinks the bulging skirt looks cool and starts running over to touch it. What do you say and do?'),
            figure: { svg: figA3, alt: q('Tàu đệm khí trên bến phía sau thanh chắn màu vàng cam cạnh khung dấu hỏi trung tính.', 'Hovercraft on a dock behind an amber safety rail beside a neutral question mark.') },
            points: [
              q('Giữ em lại ngay sau hàng rào, không cho chạy lại gần tàu.', 'Hold them back behind the barrier right away—do not approach the craft.'),
              q('Nói quạt quay rất mạnh, hút và thổi văng đồ, tàu không thắng gấp được.', 'Explain the fans spin hard, pull or blow objects, and craft cannot brake fast.'),
              q('Kêu người lớn tới dắt em ra chỗ đứng coi an toàn từ xa.', 'Call an adult to take them to a safe viewing spot far back.')
            ],
            model: q('Đứng lại em ơi, đừng bước qua hàng rào! Tàu đang nổ máy nguy hiểm lắm: cánh quạt quay cực mạnh dễ hút hoặc thổi văng đồ, mà tàu đệm khí trượt trên khí nên không thắng gấp được đâu. Mình kêu người lớn dắt em ra chỗ đứng coi từ xa cho an toàn nha.',
              'Stop—stay behind the barrier! A running hovercraft is dangerous: the fans spin fast and can pull or blow things hard, and gliding on air means it cannot brake suddenly. Let us call an adult to watch safely from far back.'),
            explain: q('Câu trả lời tốt giữ em lại sau hàng rào, giải thích quạt quay mạnh và tàu không thắng gấp được, rồi kêu người lớn dắt em ra chỗ coi an toàn.',
              'A strong answer keeps the child behind the barrier, explains powerful fans and poor sudden braking, and calls an adult to move to a safe viewing area.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (làm trên bàn phẳng với người lớn; em nhỏ dưới 8 tuổi không đụng bong bóng): lấy một đĩa CD cũ, dùng băng keo hai mặt dán nắp chai thể thao (loại kéo lên thì mở) kín quanh lỗ giữa; người lớn thổi bong bóng, chụp vô nắp; lượt 1 đóng nắp, đẩy nhẹ đĩa, đo quãng đường; lượt 2 mở nắp, đẩy nhẹ y vậy, đo lại; mỗi kiểu 3 lượt; kẻ bảng; viết 2 câu: kiểu nào đi xa hơn, và bong bóng giống phần nào của con tàu. Làm xong gom hết bong bóng, kể cả miếng vỡ, bỏ thùng rác.',
          'At-home task (on a flat table with an adult; children under 8 must not touch balloons): tape a pull-top sport bottle cap tightly over the hole of an old CD with double-sided tape; an adult inflates a balloon and stretches it over the cap; trial 1 keep cap closed, push gently, measure distance; trial 2 open cap, push the same way, measure again; 3 trials each; make a table; write 2 sentences on which goes farther and which craft part the balloon matches. Throw all balloons and scraps in the trash afterward.')
      },
      review: {
        cards: [
          { id: 'p8ng-r1', front: q('Bộ phận nào dồn không khí xuống gầm và bộ phận nào giữ khí lại?', 'Which part pushes air under the hull, and which part holds it in?'),
            back: q('Quạt nâng dồn không khí xuống khoang dưới gầm, còn tấm váy cao su quanh mép giữ khí khỏi thoát ra nhanh.', 'The lift fan pushes air into the hull chamber, while the rubber skirt keeps it from escaping quickly.') },
          { id: 'p8ng-r2', front: q('Vì sao áp suất lớp khí chỉ hơn khí quyển chút ít mà vẫn nhấc nổi tàu nặng hàng trăm tấn?', 'Why can air pressure barely above atmospheric lift a craft of hundreds of tonnes?'),
            back: q('Vì lực nâng bằng áp suất nhân diện tích bị ép (F = p × S); gầm tàu rất rộng nên tổng lực nâng đủ đỡ trọng lượng.', 'Because lift equals pressure times contact area (F = p × S); a huge hull area multiplies small pressure into huge lift.') },
          { id: 'p8ng-r3', front: q('Áp suất lớp khí dưới tàu đệm khí thường gặp khoảng bao nhiêu so với bàn chân người?', 'About how much pressure does a typical hovercraft cushion exert compared to a standing foot?'),
            back: q('Tàu thường gặp chỉ ép chừng 2,2 kPa, nhỏ hơn nhiều so với chừng 20 kPa dưới bàn chân người đứng yên.', 'A typical craft pushes about 2.2 kPa—far less than the ~20 kPa under a standing person’s foot.') },
          { id: 'p8ng-r4', front: q('Vì sao tàu đệm khí chạy được từ nước lên bãi bùn nhão mà không bị lún hay mắc cạn?', 'Why can a hovercraft skim from water onto soft mud without sinking or grounding?'),
            back: q('Vì lớp khí dưới gầm nâng thân tàu lên khỏi bề mặt, giảm ma sát và lực cản để chân vịt gió ở đuôi đẩy đi.', 'Because the air cushion lifts the hull clear of the surface, cutting friction and drag so the rear propeller pushes it.') },
          { id: 'p8ng-r5', front: q('Cần nhớ quy tắc an toàn nào khi đứng gần tàu đệm khí đang nổ máy?', 'What safety rule must you follow near a running hovercraft?'),
            back: q('Không lại gần tàu đang nổ máy, không thọc tay vô quạt. Có người bị quạt cuốn, chảy máu nhiều: la to gọi người lớn, gọi 115 hoặc 113.', 'Stay away from running craft and never touch fans. If a fan catches someone with heavy bleeding: shout for an adult, call 115 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
