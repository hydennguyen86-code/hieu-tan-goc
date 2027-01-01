/* Lesson: p8-barber-chair — Ghế hớt tóc: đạp nhẹ mấy cái sao nâng nổi cả người? /
 * The barber chair: how do a few light pushes lift a whole person?
 * Mở rộng KHTN 8 — Vật lí: Áp suất chất lỏng và Áp suất.
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng;
 * một số liên kết ngoài trong đề bị bộ lọc URL chặn nên chỉ ghi tên tài liệu):
 * - NASA (Glenn Research Center — Pascal's Principle) [trích]:
 *   chất lỏng đựng kín truyền độ tăng áp suất như nhau tới mọi chỗ; pít-tông rộng gấp 10 nâng vật nặng gấp 10 nhưng đi quãng đường bằng một phần mười.
 * - Đại học California ở Santa Barbara (UCSB Physics Lecture Demonstrations 36.30) [trích]:
 *   mô hình hai pít-tông diện tích gấp 9 lần; lực cỡ sức nặng vật 9 kg nâng được người 81 kg; pít-tông nhỏ đi quãng đường gấp 9.
 * - Salon and Steel (Barber Chair Hydraulic Pump Guide) [trích]:
 *   trụ ghế có dầu, mỗi lần đạp đẩy dầu xuống dưới pít-tông; van một chiều giữ dầu không chảy ngược; đạp giữ mở đường dầu về để hạ ghế.
 * - Hãng ghế Barber DTS (Client Chair Specifications) [trích]:
 *   tải tối đa 200 kg, mặt ghế lên xuống từ 60 tới 78 cm.
 * - An toàn: Sách hướng dẫn ghế hớt tóc [trích]:
 *   không để trẻ em dùng ghế mà không có người trông sát; không dùng ghế bị hư.
 * - Video tham khảo (kiểm 2027-01-01):
 *   + Nhat nam share, https://www.youtube.com/watch?v=C3xK57UKma4 [đọc lời thoại, tiếng Việt]
 *   + ScienceWorld, https://www.youtube.com/watch?v=42dtoqUKY8I [đọc trọn lời thoại, tiếng Anh]
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu trong câu hỏi (c1, c2, p3, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-barber-chair/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, chair = D.chair, hydraulic = D.hydraulic;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    CHAIR = '#991b1b', POST = '#94a3b8', OIL = '#f59e0b', OIL_LT = '#fde68a',
    OIL_FLOW = '#c2410c', VALVE = '#2563eb';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kg|cm|cm²|cm³|m|lần|cái|câu|ghế|quyển|lớp|phút|giây)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (kg|cm|cm²|cm³|m|times?|pushes?|cases?|chairs?|books?|min|s)(?![a-z²³])/g, '$1\u00a0$2');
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
    chair(128, 158, 16, CHAIR) +
    go(70, 128, 70, 152, OIL_FLOW, 3.5) +
    go(176, 134, 176, 98, GREEN, 3.5) +
    rect(246, 32, 138, 124, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 106, '?', RED, 40) +
    lab(200, 210, 'đạp nhẹ sao nâng cả người?', 'light push lifts a person?', BLUE),
    246
  );

  var figPascal = card(
    rect(14, 14, 372, 146, '#fffbeb', LINE, 2, 10) +
    hydraulic(116, 40, 28, 76, true) +
    go(130, 32, 130, 52, OIL_FLOW, 3.5) +
    go(232, 54, 232, 26, GREEN, 4) +
    go(148, 126, 190, 126, OIL_FLOW, 3) +
    lab(102, 190, 'pít-tông nhỏ', 'small piston', OIL_FLOW) +
    lab(294, 190, 'pít-tông lớn', 'large piston', GREEN) +
    lab(200, 246, 'cùng áp suất, diện tích lớn', 'same pressure, larger area', BLUE),
    278
  );

  var figValve = card(
    rect(14, 14, 372, 146, '#f8fafc', LINE, 2, 10) +
    hydraulic(116, 40, 28, 76, false) +
    rect(152, 108, 36, 34, 'none', VALVE, 2.5, 6) +
    lab(200, 194, 'van một chiều giữ dầu', 'one-way valve holds oil', VALVE),
    228
  );

  var figRealNum = card(
    lab(200, 26, 'Hai con số thật', 'Two real numbers', INK) +
    rect(4, 62, 392, 58, '#fffbeb', OIL_FLOW, 2, 10) +
    lab(200, 86, '9 kg nâng 81 kg (gấp 9)', '9 kg lifts 81 kg (9× area)', OIL_FLOW) +
    rect(4, 132, 392, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 154, 'chịu 200 kg; cao 60–78 cm', 'max 200 kg; 60–78 cm high', BLUE),
    208
  );

  var figSummary = card(
    rect(16, 18, 168, 108, '#fffbeb', LINE, 2, 10) +
    hydraulic(32, 24, 20, 46, true) +
    rect(216, 18, 168, 108, '#eff6ff', LINE, 2, 10) +
    chair(300, 114, 10, CHAIR) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'dầu truyền p', 'oil sends p', OIL_FLOW) +
    lab(300, 168, 'lực gấp nhiều', 'bigger force', GREEN) +
    lab(100, 228, 'đạp nhiều cái', 'many pushes', BLUE) +
    lab(300, 228, 'không tự đạp', 'adults assist', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    hydraulic(34, 42, 24, 66, true) +
    dot(84, 128, 4.5, '#78716c', INK, 1.4) +
    go(140, 50, 140, 74, RED, 3.5) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'sao ngưng đạp ghế tụt dần?', 'why does seat sink slowly?', RED),
    246
  );

  var figC2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    chair(78, 148, 8, CHAIR) + chair(172, 148, 8, CHAIR) +
    rect(62, 76, 32, 16, '#fde68a', OIL_FLOW, 1.6, 3) +
    rect(156, 76, 32, 16, '#fde68a', OIL_FLOW, 1.6, 3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so dầu đặc, loãng sao chắc?', 'how test thick vs thin oil?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    rect(40, 62, 66, 62, '#f8fafc', LINE, 1.8, 6) +
    rect(134, 62, 66, 62, '#f8fafc', LINE, 1.8, 6) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'chỗ nào cùng truyền áp suất?', 'which uses fluid pressure?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    hydraulic(36, 42, 24, 66, true) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Tú nhầm ở đâu?', 'where is Tu wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    hydraulic(36, 42, 24, 66, true) +
    dot(76, 128, 4, '#ffffff', BLUE, 1.5) + dot(96, 126, 4.5, '#ffffff', BLUE, 1.5) +
    dot(132, 116, 4.5, '#ffffff', BLUE, 1.5) + dot(154, 124, 4, '#ffffff', BLUE, 1.5) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'lẫn nhiều bọt khí thì sao?', 'air bubbles inside: what next?', RED),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#f8fafc', LINE, 2, 10, ' class="p4-tile"') +
    lab(101, 38, '30 cm³/cái', '30 cm³ / push', INK) +
    rect(206, 14, 186, 64, '#e0f2fe', BLUE, 2, 10, ' class="p4-tile"') +
    lab(299, 38, 'S = 25 cm²', 'area 25 cm²', BLUE) +
    rect(8, 88, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 112, 'lên 12 cm', 'lift 12 cm', AMBER) +
    rect(206, 88, 186, 64, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(299, 112, 'đạp mấy cái?', 'how many?', GREEN) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'phải đạp mấy cái?', 'how many pushes needed?', RED),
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
      ['A', '100', '6 cái', '6 pushes'],
      ['B', '200', '30 cái', '30 pushes'],
      ['C', '180', '12 cái', '12 pushes'],
      ['D', '130', '18 cái', '18 pushes']
    ];
    var s = lab(52, 28, 'Ghế', 'Chair', INK) +
      lab(174, 28, 'Tải (kg)', 'Load (kg)', BLUE) +
      lab(318, 28, 'Số lần đạp', 'Pushes', OIL_FLOW) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-chair="' + r[0] + '" data-load="' + r[1] + '" data-push="' + r[2].split(' ')[0] + '"') +
        same(52, y0 + 37, r[0], INK) +
        same(174, y0 + 37, r[1], INK) +
        lab(318, y0 + 24, r[2], r[3], INK);
    });
    return card(s + lab(200, 340, 'ghế nào đạt cả hai mức?', 'which chair meets both?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    chair(74, 152, 20, CHAIR) + chair(172, 152, 6, CHAIR) +
    rect(144, 152, 56, 6, OIL, OIL_FLOW, 1.4, 3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'sao ghế phải lên thấp hơn?', 'why does right chair rise less?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(34, 72, 20, 64, '#dbeafe', BLUE, 1.8, 3) +
    rect(72, 64, 34, 72, '#dbeafe', BLUE, 1.8, 3) +
    path('M54,126 H72', BLUE, 4) +
    rect(130, 72, 28, 64, '#dbeafe', BLUE, 1.8, 3) +
    rect(176, 64, 34, 72, '#dbeafe', BLUE, 1.8, 3) +
    path('M158,126 H176', BLUE, 4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so hai cỡ ống sao công bằng?', 'how compare two tube sizes?', BLUE),
    246
  );

  var figA3 = card(
    rect(20, 24, 210, 138, '#f8fafc', LINE, 2, 10) +
    chair(124, 150, 12, '#64748b') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 198, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    238
  );

  var altPascal = q('Sơ đồ trụ dầu: pít-tông nhỏ đi xuống ép dầu vàng cam truyền áp suất qua pít-tông lớn rộng hơn.',
    'Hydraulic post diagram: small piston pushes orange oil transmitting pressure to a wider large piston.');
  var altValve = q('Sơ đồ ống nối có nắp van một chiều màu xanh dương giữ dầu không chảy ngược về.',
    'Connecting pipe diagram with a blue one-way valve keeping oil from flowing back.');
  var altReal = q('Hai khung số thật: mô hình gấp 9 lần diện tích dùng 9 kg nâng 81 kg; ghế chịu 200 kg và cao 60 tới 78 cm.',
    'Two real-number boxes: 9× area model lifts 81 kg with 9 kg; chair holds 200 kg and moves 60 to 78 cm.');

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
    id: 'p8-barber-chair',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Áp suất chất lỏng: vì sao đạp nhẹ mấy cái lại nâng nổi cả người ngồi?',
      'A Fluid Pressure extension: how do a few light pedal pushes lift a whole person?'),
    terms: [
      q('áp suất', 'pressure'),
      q('áp lực', 'force'),
      q('diện tích bị ép', 'pressed area'),
      q('chất lỏng', 'liquid'),
      q('truyền áp suất', 'pressure transmission'),
      q('thể tích', 'volume'),
      q('pít-tông', 'piston')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Nhat nam share', verified: '2027-01-01',
        title: q('Con đội thuỷ lực hoạt động ra sao?', 'How a hydraulic jack works (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=C3xK57UKma4' },
      { kind: 'video', lang: 'en', source: 'ScienceWorld', verified: '2027-01-01',
        title: q('Con đội dầu nâng xe thế nào (tiếng Anh)', 'How a Hydraulic Jack Works'),
        url: 'https://www.youtube.com/watch?v=42dtoqUKY8I' }
    ],
    steps: {
      hook: {
        scenario: q('Ba chở con đi hớt tóc. Con ngồi lên ghế, chú thợ đạp nhẹ mấy cái vô bàn đạp dưới chân ghế, cái ghế nhích lên từng chút. Tới lượt ba nặng hơn nhiều mà chú cũng đạp nhẹ y vậy, ghế vẫn lên.',
          'Dad takes you for a haircut. A few light pedal pushes nudge your chair up. Next is Dad—much heavier—yet the same light pushes still lift him.'),
        prompt: q('Chú thợ đâu có bế ba, sức để nâng cả người lớn lên lấy từ đâu ra?',
          'The barber never lifts Dad by hand, so where does the lifting force come from?'),
        figure: { svg: figHook, alt: q('Ghế hớt tóc lưng đỏ nâu trên trụ xám, mũi tên cam đạp xuống bàn đạp và mũi tên xanh nâng ghế lên cạnh dấu hỏi.', 'Red-brown barber chair on a grey post with an orange downward pedal arrow and green lift arrow beside a question mark.') },
        options: [
          { text: q('Bên trong trụ ghế giấu một lò xo thật lớn tự bung mạnh đẩy ghế lên', 'A giant coiled spring inside the post uncoils to push the chair up') },
          { text: q('Dầu kín truyền áp suất từ pít-tông nhỏ sang pít-tông lớn rộng hơn', 'Sealed oil passes pressure from a small piston to a wider piston') },
          { text: q('Chân chú thợ đạp xuống lực mạnh đúng bằng sức nặng của người ngồi', 'The barber pushes down with force equal to the seated person’s weight') }
        ],
        answer: 1,
        reveal: q('Trong trụ ghế có dầu đựng kín nối pít-tông nhỏ với pít-tông lớn. Áp suất truyền nguyên vẹn nên diện tích lớn hơn nhận lực đẩy lớn gấp nhiều lần.',
          'Sealed oil inside the post links a small piston to a wide one. Pressure passes equally, so the larger area gets a much greater upward force.')
      },
      explore: {
        intro: q('Ghế mẫu đạp 8 cái lên 8 cm ở trò 1 là tình huống giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The 8 pushes for 8 cm chair in game 1 is a supposed model. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'p8-barber-chair/lab',
        tasks: [
          { id: 'p8gh-t1', auto: true, text: q('Mở Ghế lên nhiều hay ít? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the chair rise more or less? Get 4 cases right on the first guess.') },
          { id: 'p8gh-t2', auto: true, text: q('Mở Bộ phận nào đang làm? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which part is at work? Get 4 cases right on the first guess.') },
          { id: 'p8gh-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, đổi thứ nào làm ghế lên cao hơn, thấp hơn hay gần như vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes lift the chair higher, lower, or about the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao đạp nhẹ vẫn nâng nổi người nặng?', 'Why do light pushes lift a heavy person?'),
            items: [
              { svg: figPascal, alt: altPascal,
                text: q('Đạp bàn đạp đẩy **pít-tông** nhỏ ép dầu; **chất lỏng** đựng kín **truyền áp suất** nguyên vẹn khắp nơi.', 'Pushing the pedal drives the small **piston** into oil; sealed **liquid** passes **pressure** equally everywhere.') },
              { svg: figValve, alt: altValve,
                text: q('Pít-tông lớn rộng hơn nhận **áp lực** lớn gấp nhiều lần; van một chiều giữ dầu không chảy ngược.', 'The wider piston receives a much larger **force**; a one-way valve stops oil flowing back.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Chú thợ phải đạp mạnh bằng sức nặng người ngồi? Không: nhờ pít-tông lớn rộng hơn nên lực đạp nhỏ hơn nhiều.', 'Must the barber push as hard as the person’s weight? No: the wider piston multiplies the small pedal force.') },
          {
            type: 'check',
            question: mc('p8gh-c1', 'explain',
              q('Giả sử hạt cát chèn làm van một chiều hở. Thợ đạp ghế vẫn lên, nhưng ngưng đạp là ghế tụt dần dù không ai đụng bàn đạp. Vì sao?',
                'Suppose a sand grain jams the one-way valve open. Pushing lifts the chair, yet once pushing stops the chair sinks with nobody touching the pedal. Why?'),
              [
                [q('Dầu trong trụ nguội đi rất nhanh nên co rút lại, kéo mặt ghế hạ xuống theo', 'Oil inside the post cools down fast and shrinks, pulling the seat back down'),
                  q('Nhiệt độ dầu trong vài giây có kịp giảm mạnh để làm ghế tụt hẳn xuống không?', 'Could oil cool down enough in seconds to make the chair sink noticeably?')],
                [q('Van bị hở nên sức nặng người ngồi đè dầu chảy ngược qua khe van về lại khoang chứa', 'The jammed valve leaks, so seated weight pushes oil right back to the tank'),
                  q('Khi van một chiều không đóng kín, dầu bị người ngồi đè sẽ chảy ngược về làm ghế tụt dần.', 'With the one-way valve jammed open, the person’s weight forces oil back so the seat sinks.'), true],
                [q('Hạt cát làm nghẹt ống dẫn nên dầu không tới được pít-tông lớn, ghế mất lực đỡ từ bên dưới', 'The sand grain clogs the pipe, so oil never reaches the large piston and the seat loses its support'),
                  q('Nếu ống nghẹt hẳn thì lúc thợ đạp, ghế có lên được như đề nói không?', 'If the pipe were fully clogged, could the chair still rise when pushed, as the question says?')],
                [q('Người ngồi hay nhúc nhích nên trụ ghế tự xoay và vặn dần xuống thấp', 'The sitter keeps moving, so the post twists itself lower bit by bit'),
                  q('Nếu do người nhúc nhích thì mấy bữa van còn tốt ghế có tụt như vậy không?', 'If wriggling were the cause, would the chair also sink on days when the valve works?')]
              ],
              q('Bình thường van một chiều đóng kín giữ dầu dưới pít-tông lớn. Hạt cát chèn van hở nên người ngồi đè dầu chảy ngược về khoang chứa, làm ghế tụt dần.',
                'Normally the one-way valve seals oil under the large piston. Jammed open by sand, it lets the seated weight push oil back to the tank, sinking the chair.'),
              { svg: figC1, alt: q('Sơ đồ trụ dầu có hạt cát chèn ngay van xanh và mũi tên đỏ ghế tụt xuống cạnh dấu hỏi.', 'Hydraulic diagram with a sand grain jamming the blue valve and a red sinking arrow beside a question mark.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật về nguyên lí và ghế hớt tóc', 'Two real numbers on the principle and barber chairs'),
            items: [
              { svg: figRealNum, alt: altReal,
                text: q('Đại học California ở Santa Barbara: pít-tông lớn rộng gấp 9, chỉ cần lực cỡ 9 kg nâng người 81 kg.', 'UC Santa Barbara: with 9× piston area, a force like 9 kg lifts an 81 kg person.') },
              { svg: figPascal, alt: altPascal,
                text: q('Hãng Barber DTS: một ghế hớt tóc chịu tối đa 200 kg, mặt ghế lên xuống từ 60 tới 78 cm.', 'Barber DTS: a barber chair holds up to 200 kg, with seat height moving from 60 to 78 cm.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Trong trụ ghế là lò xo bung lên? Không: bên trong là dầu đựng kín truyền áp suất từ pít-tông nhỏ sang lớn.', 'Is a giant spring inside the post? No: sealed oil transmits pressure from the small piston to the large one.') },
          {
            type: 'check',
            question: mc('p8gh-c2', 'real-world',
              q('Giả sử xưởng muốn biết dầu đặc hơn có làm ghế lên chậm hơn không. Cách thử nào chắc nhất?',
                'Suppose a workshop wants to know if thicker oil lifts the chair slower. Which test is clearest?'),
              [
                [q('Cùng ghế, bao cát 70 kg, người đạp 8 cái; đổi dầu loãng rồi dầu đặc, mỗi loại đo độ cao 5 lần', 'Same chair, 70 kg sandbag, 8 pushes; test thin and thick oil, measure 5 times each'),
                  q('Giữ nguyên ghế, tải 70 kg, người đạp 8 cái, chỉ đổi loại dầu và lặp 5 lần giúp so sánh chắc chắn.', 'Keeping chair, 70 kg load, and 8 pushes fixed while repeating 5 times per oil gives a clear test.'), true],
                [q('Dùng dầu loãng thì đặt bao cát 70 kg lên ghế, còn dùng dầu đặc thì để ghế trống rồi đạp 8 cái', 'Put a 70 kg sandbag on the chair for thin oil, leave it empty for thick oil, push 8 times'),
                  q('Một bên có tải 70 kg còn bên kia để ghế trống thì so sánh giữa hai loại dầu có công bằng không?', 'With 70 kg on one chair and nothing on the other, is comparing the two oils fair?')],
                [q('Dùng dầu loãng thì đạp đúng 8 cái, còn dùng dầu đặc thì đạp tới 14 cái rồi so độ cao mặt ghế', 'Push 8 times with thin oil, then 14 times with thick oil and compare heights'),
                  q('Số lần đạp khác nhau (8 cái và 14 cái) thì làm sao biết chênh lệch độ cao do dầu hay do đạp?', 'If push counts differ (8 vs 14), how can you tell oil thickness from extra pushes?')],
                [q('Mỗi loại dầu chỉ đạp thử đúng một lần duy nhất rồi hỏi chú thợ cảm thấy cái nào êm chân hơn', 'Push each oil type just once and ask the barber which pedal felt smoother underfoot'),
                  q('Thử có một lần và hỏi cảm giác êm chân có đo được ghế lên nhanh hay chậm không?', 'Can one single push and a feeling of smoothness measure lifting speed reliably?')]
              ],
              q('Giữ nguyên cùng chiếc ghế, cùng bao cát 70 kg, cùng người đạp 8 cái, chỉ thay dầu loãng rồi dầu đặc và đo 5 lần mỗi loại mới tách riêng được ảnh hưởng của dầu.',
                'Keeping the same chair, 70 kg sandbag, and 8 pushes while testing thin then thick oil 5 times each isolates oil thickness cleanly.'),
              { svg: figC2, alt: q('Hai ghế hớt tóc giống nhau đặt bao cát trên mặt ghế cạnh khung dấu hỏi.', 'Two identical barber chairs with sandbags on the seats beside a question mark box.') })
          },
          { type: 'callout', kind: 'warning', text: q('Ở tiệm hớt tóc: không tự đạp ghế, không đứng lên ghế, không thò tay vô khe trụ ghế. Lên xuống ghế có người lớn đỡ.',
            'At the barber shop: never push the pedal yourself, stand on the chair, or reach into post gaps. Have an adult help you on and off.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: dầu truyền áp suất, lực gấp nhiều lần, đạp nhiều cái và không tự đạp ghế.', 'Summary: oil passes pressure, larger force, many pushes, adults assist.') },
        keyPoints: [
          { svg: figPascal, alt: altPascal, text: q('Dầu kín truyền áp suất đều tới pít-tông lớn hơn.', 'Sealed oil sends equal pressure to the wider piston.') },
          { svg: figValve, alt: altValve, text: q('Van một chiều giữ dầu; phải đạp nhiều cái ghế mới lên cao.', 'One-way valve holds oil; many pushes lift the chair high.') },
          { svg: figRealNum, alt: altReal, text: q('Diện tích gấp 9 thì 9 kg nâng 81 kg; ghế chịu 200 kg.', '9× area lets 9 kg lift 81 kg; chair holds up to 200 kg.') },
          { svg: figHook, alt: q('Không tự đạp ghế hay thò tay vô khe trụ ghế.', 'Never push the pedal yourself or reach into post gaps.'), text: q('Không tự đạp ghế hay thò tay vô khe; có người lớn đỡ.', 'Never push pedal or reach in gaps; adults help on and off.') }
        ],
        links: [
          { lesson: 'p8-fluid-pressure', note: q('Nối với bài Áp suất chất lỏng: dầu đựng kín truyền độ tăng áp suất nguyên vẹn theo mọi hướng.', 'Links to Fluid pressure: sealed oil transmits pressure increases equally in all directions.') },
          { lesson: 'p8-pressure', note: q('Nối với bài Áp suất: cùng áp suất p = F : S nên diện tích lớn hơn nhận áp lực F lớn hơn.', 'Links to Pressure: at equal pressure p = F / S, a larger area receives a larger force F.') }
        ]
      },
      practice: {
        questions: [
          mc('p8gh-p1', 'connect',
            q('Nối với bài Áp suất chất lỏng: chỗ nào dưới đây cũng nhờ chất lỏng đựng kín truyền áp suất đi để tăng lực?',
              'Link to Fluid pressure: which case below also relies on sealed liquid transmitting pressure to boost force?'),
            [
              [q('Dùng thanh xà beng dài bằng thép để bẩy một cục đá nặng trên sân', 'Using a long steel crowbar to pry up a heavy stone in the yard'),
                q('Thanh xà beng hoạt động nhờ chất lỏng đựng kín hay nhờ đòn bẩy cứng?', 'Does a steel crowbar rely on sealed liquid or on a rigid lever?')],
              [q('Chiếc ghe gỗ nổi bồng bềnh trên mặt sông khi chở đầy trái cây', 'A wooden boat floating steadily on a river while carrying fruit'),
                q('Ghe nổi trên sông là nhờ lực đẩy của nước hở hay chất lỏng đựng kín truyền áp suất?', 'Does a boat float from open-water buoyancy or pressure in a sealed tube?')],
              [q('Thắng dầu xe máy: tay bóp nhẹ mà má thắng kẹp rất chặt vào đĩa xe', 'Motorbike oil brake: light squeeze clamps pads tight on the disc'),
                q('Ống dầu kín truyền áp suất từ tay thắng tới pít-tông rộng hơn ở má thắng giúp kẹp chặt đĩa.', 'Sealed brake fluid passes pressure from the lever to a wider pad piston to clamp tightly.'), true],
              [q('Chà mạnh cục tẩy cao su nhiều lần trên mặt giấy thì cục tẩy nóng lên', 'Rubbing a rubber eraser hard across paper until the eraser feels warm'),
                q('Cục tẩy nóng lên khi chà xát có liên quan gì tới chất lỏng truyền áp suất không?', 'Does warming an eraser by rubbing involve any sealed liquid passing pressure?')]
            ],
            q('Thắng dầu xe máy dùng ống dầu kín truyền áp suất từ tay thắng sang pít-tông rộng hơn ở má thắng, giống hệt cách trụ dầu ghế hớt tóc hoạt động.',
              'Motorbike hydraulic brakes use sealed oil to pass pressure from the hand lever to a wider pad piston, just like a barber chair post.'),
            { svg: figP1, alt: q('Hai khung trung tính tượng trưng các ứng dụng vật lí cạnh khung dấu hỏi.', 'Two neutral boxes representing physics applications beside a question mark box.') }),
          mc('p8gh-p2', 'find-error',
            q('Giả sử bạn Tú nói: “Đạp bàn đạp nhiều cái thì dầu bên trong trụ nở phồng to ra nên đội ghế lên cao.” Bạn Tú nhầm ở đâu?',
              'Suppose Tu says: “Pushing the pedal makes the oil inside swell bigger and push the chair up.” Where is Tu wrong?'),
            [
              [q('Nhầm vì dầu trong trụ chỉ nở phồng ra khi trời nắng nóng ngoài đường chứ không phải lúc đạp', 'Wrong because oil inside the post only swells on hot sunny days, not when pushed'),
                q('Tiệm có máy lạnh thì đạp ghế có lên không? Vậy chuyện nóng lạnh có phải là chính?', 'Does the chair still rise in a cool shop? So is heat the main point?')],
              [q('Nhầm vì bên trong trụ ghế không hề có dầu mà chỉ chứa không khí thổi căng dần lên', 'Wrong because the chair post holds no oil at all, only air pumped tighter'),
                q('Con nhớ lại phần giảng: trong trụ ghế đựng thứ gì?', 'Think back to the lesson: what is kept inside the post?')],
              [q('Nhầm vì mỗi lần đạp chỉ làm mặt ghế nhẹ bớt đi chứ không liên quan tới lượng dầu', 'Wrong because each pedal push only makes the seat lighter without moving any oil'),
                q('Đạp xong, đặt người và ghế lên cân thì số kí có đổi không?', 'After pushing, would a scale show a different weight for chair and person?')],
              [q('Nhầm vì thể tích dầu gần như không đổi; dầu từ khoang chứa được đẩy thêm qua dưới pít-tông lớn', 'Wrong: oil volume stays fixed; extra oil is pushed under the large piston'),
                q('Dầu không tự nở phồng ra; mỗi lần đạp đẩy thêm một ít dầu từ khoang chứa qua dưới pít-tông lớn.', 'Oil does not swell; each push sends extra oil from the tank underneath the large piston.'), true]
            ],
            q('Thể tích dầu gần như không đổi. Ghế nhích lên vì mỗi lần đạp đưa thêm dầu từ khoang chứa qua dưới pít-tông lớn, không phải do dầu nở phồng.',
              'Oil volume stays nearly constant. The chair rises because each push moves more oil from the reservoir under the large piston, not because oil swells.'),
            { svg: figP2, alt: q('Sơ đồ trụ dầu nối pít-tông nhỏ và pít-tông lớn cạnh khung dấu hỏi.', 'Hydraulic post diagram joining small and large pistons beside a question mark box.') }),
          mc('p8gh-p3', 'what-if',
            q('Giả sử thợ thay dầu mà để lẫn nhiều bọt khí trong ống dầu. Khi đạp bàn đạp thì dễ gặp chuyện gì?',
              'Suppose a mechanic leaves many air bubbles inside the oil pipe during a change. What likely happens when pushing the pedal?'),
            [
              [q('Bàn đạp cứng ngắc không nhúc nhích được, vì bọt khí chiếm chỗ chặn kín đường ống', 'The pedal locks rock hard and will not move, because bubbles block the pipe solid'),
                q('Con bóp một bịch ni lông thổi căng thì tay thấy cứng ngắc hay lún vô?', 'Squeeze a puffed plastic bag: does it feel rock hard or does it give?')],
              [q('Chân thấy lún, ghế lên ít hơn hẳn: bọt khí bị ép nhỏ lại nên phần đạp đầu chưa đẩy dầu', 'Pedal feels spongy and seat rises less: air bubbles compress before pushing oil'),
                q('Khí rất dễ bị ép nhỏ thể tích nên phần đầu cú đạp chỉ làm bọt khí co lại thay vì đẩy ghế lên.', 'Air compresses easily, so part of each push just shrinks the bubbles instead of lifting the seat.'), true],
              [q('Ghế vọt lên nhanh gấp đôi, vì bọt khí nhẹ nên đẩy pít-tông lớn mạnh hơn dầu thường', 'The chair shoots up twice as fast, because light bubbles push the large piston harder'),
                q('Bọt khí nhẹ, nhưng nhẹ thì có đẩy mạnh hơn không? Con nghĩ tới trái banh bị bóp.', 'Bubbles are light, but does light mean a stronger push? Think of a squeezed ball.')],
              [q('Ghế lên y hệt như lúc không có bọt khí, vì khí và dầu đều ép nhỏ lại giống hệt nhau', 'The chair rises just the same, because air and oil compress the exact same'),
                q('Thể tích không khí và thể tích chất lỏng có dễ bị ép nhỏ như nhau không?', 'Are air and liquid equally compressible when squeezed?')]
            ],
            q('Khác với dầu gần như không nén được, bọt khí dễ bị ép nhỏ lại. Phần đầu cú đạp chỉ làm bọt khí co lại nên chân thấy lún và ghế lên ít hơn hẳn.',
              'Unlike nearly incompressible oil, air bubbles squeeze smaller easily. Early pedal travel just shrinks the bubbles, feeling spongy and lifting the chair far less.'),
            { svg: figP3, alt: q('Sơ đồ trụ dầu màu vàng cam có nhiều bọt khí trắng trong ống nối cạnh khung dấu hỏi.', 'Orange oil post diagram with white air bubbles inside the pipe beside a question mark box.') }),
          {
            id: 'p8gh-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử mỗi lần đạp đưa 30 cm³ dầu qua dưới pít-tông lớn có diện tích 25 cm². Muốn ghế lên 12 cm thì phải đạp mấy cái?',
              'Suppose each push sends 30 cm³ of oil under a 25 cm² large piston. How many pushes lift the chair 12 cm?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu: 30 cm³ mỗi cái, diện tích 25 cm², lên 12 cm, hỏi số cái đạp.', 'Four tiles: 30 cm³ per push, area 25 cm², lift 12 cm, asking for number of pushes.') },
            answer: 10, tolerance: 0, unit: q('cái', 'pushes'),
            commonErrors: [
              { value: 300, feedback: q('Con số này là thể tích của thứ gì? Đề đang hỏi thể tích hay số lần đạp?', 'What is this the volume of? Does the question ask for a volume or a number of pushes?') },
              { value: 360, feedback: q('Con vừa nhân độ cao với lượng dầu của một lần đạp. Tích đó có nghĩa gì không?', 'You multiplied height by the oil from one push. Does that product mean anything?') },
              { value: 12, feedback: q('Đây là độ cao tính bằng cm. Một lần đạp có làm ghế lên đúng 1 cm không?', 'This is a height in cm. Does one push raise the chair exactly 1 cm?') }
            ],
            wrongFeedback: q('Muốn ghế lên tới độ cao đó thì khoảng trống dưới pít-tông lớn cần bao nhiêu dầu?', 'To reach that height, how much oil must fill the space under the large piston?'),
            hint: q('Con hình dung phần dầu dưới pít-tông lớn là một cái cột. Cột đó chứa được mấy lần đạp?', 'Picture the oil under the large piston as a column. How many pushes of oil fill it?'),
            explain: q('Thể tích dầu cần dưới pít-tông lớn: 25 × 12 = 300 cm³. Mỗi lần đạp đưa qua 30 cm³ nên số lần đạp là 300 ÷ 30 = 10 cái.',
              'Oil volume needed under the large piston: 25 × 12 = 300 cm³. At 30 cm³ per push, the number of pushes is 300 ÷ 30 = 10 pushes.')
          },
          {
            id: 'p8gh-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng của một lần đạp ghế hớt tóc theo đúng thứ tự xảy ra.',
              'Put these 5 stages of one barber-chair pedal push in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Chân thợ đè bàn đạp xuống', 'The barber’s foot presses the pedal down') },
              { text: q('Pít-tông nhỏ ép vô dầu', 'The small piston presses into the oil') },
              { text: q('Dầu đẩy mở van một chiều', 'Oil pushes the one-way valve open') },
              { text: q('Dầu chảy vô dưới pít-tông lớn', 'Oil flows beneath the large piston') },
              { text: q('Ghế nhích lên một chút', 'The chair nudges upward slightly') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Chân thợ đè bàn đạp làm pít-tông nhỏ ép dầu, đẩy mở van một chiều để dầu chảy vô dưới pít-tông lớn, giúp ghế nhích lên một chút.',
              'The foot presses the pedal, the small piston presses oil open through the one-way valve beneath the large piston, nudging the seat upward.')
          },
          mc('p8gh-p6', 'real-world',
            q('Bảng bốn ghế giả sử: nâng 100 tới 200 kg, đạp 6 tới 30 cái để lên hết cỡ. Tiệm cần ghế nâng ít nhất 150 kg và đạp nhiều nhất 15 cái. Chọn ghế nào?',
              'Four supposed chairs: lift 100 to 200 kg, 6 to 30 pushes to full height. Salon needs at least 150 kg and at most 15 pushes. Which chair?'),
            [
              [q('Ghế A, vì chỉ cần đạp 6 cái đã lên hết cỡ, nhanh nhất trong bốn ghế', 'Chair A, because 6 pushes reaches full height fastest of all four'),
                q('Ghế A chỉ cần 6 cái đạp, nhưng sức nâng 100 kg có đạt ít nhất 150 kg không?', 'Chair A needs only 6 pushes, yet does 100 kg meet at least 150 kg?')],
              [q('Ghế B, vì có sức nâng lớn nhất bảng tới 200 kg cho mọi khách hàng', 'Chair B, because it holds the highest load in the table at 200 kg'),
                q('Ghế B nâng tới 200 kg, nhưng đạp 30 cái có đạt yêu cầu nhiều nhất 15 cái không?', 'Chair B lifts 200 kg, yet do 30 pushes meet the 15-push limit?')],
              [q('Ghế C, vì nâng được 180 kg và chỉ cần đạp 12 cái để lên hết cỡ', 'Chair C, because it lifts 180 kg and needs only 12 pushes to reach top'),
                q('Cả hai yêu cầu đều đạt: nâng được hơn 150 kg và đạp chưa tới 15 cái.', 'Both needs are met: it lifts more than 150 kg and takes fewer than 15 pushes.'), true],
              [q('Ghế D, vì cả 130 kg và 18 cái đều nằm ở khoảng giữa của bảng', 'Chair D, because both 130 kg and 18 pushes sit in the middle range'),
                q('So 130 với 150 kg và 18 với 15 cái: ghế D có đạt yêu cầu cột nào không?', 'Compare 130 against 150 kg and 18 against 15 pushes: does Chair D pass either?')]
            ],
            q('Ghế A thiếu tải (100 kg), ghế B quá nhiều lần đạp (30 cái), ghế D trượt cả hai (130 kg; 18 cái). Chỉ ghế C (180 kg; 12 cái) đạt cả hai mức.',
              'Chair A is too weak (100 kg), Chair B needs too many pushes (30), and Chair D misses both (130 kg, 18 pushes). Only Chair C (180 kg, 12 pushes) meets both.'),
            { svg: figP6, alt: q('Bảng bốn chiếc ghế hớt tóc giả sử A, B, C, D với sức nâng và số lần đạp.', 'Table of four supposed barber chairs A, B, C, D with max load and push count.') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử về kiểm chứng trụ dầu và một tình huống an toàn thực tế ở tiệm hớt tóc.',
          'Two supposed hydraulic test scenarios and one real-life barber-shop safety situation.'),
        questions: [
          mc('p8gh-a1', 'real-world',
            q('Giả sử tiệm có hai ghế cùng kiểu, mua cùng ngày; tháng này ghế phải đạp hết cỡ vẫn thấp hơn ghế trái 5 cm, dưới đế có vệt dầu. Nghi gì và kiểm sao?',
              'Suppose a shop has two identical chairs bought the same day; now the right chair tops out 5 cm lower with oil marks under its base. Suspect what and test how?'),
            [
              [q('Nghi ghế phải rỉ mất bớt dầu; thợ sửa ghế châm dầu tới đúng vạch, đo độ cao hết cỡ 3 lần trước và 3 lần sau', 'Suspect the right chair leaked oil; a technician refills oil to the mark and measures max height 3 times before and after'),
                q('Vệt dầu dưới đế gợi ý rỉ dầu; nhờ thợ sửa ghế châm đúng vạch rồi đo 3 lần trước và sau sẽ kiểm rõ.', 'Oil under the base points to a leak; having a technician refill to the mark and measure 3 times before and after tests it clearly.'), true],
              [q('Nghi ghế phải bị bụi bám ngoài trụ xám; lấy khăn khô lau sạch bên ngoài trụ rồi nhờ một người ngồi thử một lần', 'Suspect dust on the outer grey post; wipe the outside with a dry cloth and have one person sit on it once'),
                q('Lau bụi bên ngoài trụ có giải thích được vệt dầu dưới đế và chuyện ghế lên thấp hơn 5 cm không?', 'Does wiping outside dust explain oil marks under the base and losing 5 cm of lift?')],
              [q('Nghi da bọc ghế phải bị nặng hơn ghế trái; đổi tấm nệm ngồi của hai ghế cho nhau rồi nhìn bằng mắt một lần', 'Suspect the right seat leather got heavier; swap both seat cushions and judge the height by eye once'),
                q('Nệm nặng hay nhẹ thì có để lại vệt dầu dưới đế không?', 'Would a heavier or lighter cushion leave an oil stain under the base?')],
              [q('Nghi bàn đạp ghế phải trơn hơn ghế trái; dán thêm băng keo nhám lên thanh bàn đạp rồi đạp thử một lần không đo', 'Suspect the right pedal is slipperier; tape grip strips onto the pedal bar and push once without measuring'),
                q('Bàn đạp trơn thì vệt dầu ở đâu ra? Không đo thì lấy gì so trước với sau?', 'If the pedal is slippery, where did the oil come from? Without measuring, what do you compare?')]
            ],
            q('Vệt dầu dưới đế báo hiệu ghế phải rỉ mất bớt dầu nên không đủ dầu đẩy lên hết cỡ. Thợ sửa ghế châm dầu tới đúng vạch và đo độ cao hết cỡ 3 lần trước, 3 lần sau để kiểm chứng.',
              'Oil under the base signals a leak leaving too little oil for full height. A technician refills oil to the mark and measures max height 3 times before and 3 times after.'),
            { svg: figA1, alt: q('Hai ghế hớt tóc cạnh nhau: ghế trái cao hơn, ghế phải thấp hơn có vệt dầu vàng cam dưới đế, kèm dấu hỏi.', 'Two barber chairs side by side: taller left chair, lower right chair with an orange oil mark under its base, beside a question mark.') }),
          mc('p8gh-a2', 'real-world',
            q('Giả sử lớp con muốn biết ống đẩy nhỏ hơn có phải đẩy nhiều lần hơn mới nâng được cùng độ cao không. So sao cho công bằng?',
              'Suppose your class wants to know if a smaller push tube needs more pushes to lift the same height. How test fairly?'),
            [
              [q('Dùng ống đẩy nhỏ nâng 1 quyển vở mỏng còn ống đẩy to nâng 3 quyển sách dày rồi so số lần đẩy', 'Use the small tube to lift 1 thin notebook and the wide tube to lift 3 thick books, comparing pushes'),
                q('Hai bên nâng vật khác nhau và độ cao nâng không giữ bằng nhau thì sao so công bằng?', 'Lifting different loads without fixing the target height makes the test unfair.')],
              [q('Nối ống đẩy nhỏ với ống nâng nhỏ, ống đẩy to với ống nâng to rồi đẩy mỗi bên đúng một lần duy nhất', 'Pair the small pusher with a small lifter and wide with wide, then push each side just once'),
                q('Có mấy thứ cùng đổi một lúc? Thử một lần thì đã chắc chưa?', 'How many things change at once? Is a single try enough?')],
              [q('Bộ ống đẩy nhỏ bơm nước màu còn bộ ống đẩy to bơm không khí, cùng nâng 1 quyển sách rồi đếm số lần', 'Fill the small-tube set with coloured water and the wide-tube set with air to lift 1 book'),
                q('Một bên dùng nước còn bên kia dùng không khí nén được thì so sánh có công bằng không?', 'Using water in one set and compressible air in the other is not a fair test.')],
              [q('Cô thử hai bộ ống nhựa không kim, cùng ống nâng lớn, nước màu, sách; đổi cỡ ống đẩy, đếm 5 lần', 'Teacher tests two needleless plastic sets, same lifter, coloured water, book; swap push tube, count 5 times'),
                q('Giữ nguyên ống nâng lớn, nước màu, quyển sách và độ cao, chỉ đổi cỡ ống đẩy và lặp 5 lần mới công bằng.', 'Keeping the wide lifter, coloured water, book, and height fixed while swapping push size 5 times is fair.'), true]
            ],
            q('Cô chuẩn bị hai bộ ống đẩy nhựa không kim nối ống mềm, giữ nguyên cùng ống nâng lớn, cùng nước màu, cùng quyển sách và độ cao, chỉ đổi cỡ ống đẩy rồi đếm 5 lần mỗi bộ.',
              'The teacher prepares two needleless plastic tube rigs with the same wide lifter, coloured water, book, and lift height, changing only push-tube size and counting 5 times each.'),
            { svg: figA2, alt: q('Hai bộ ống nhựa nối ống mềm chứa nước xanh: bộ trái ống đẩy hẹp, bộ phải ống đẩy rộng, kèm dấu hỏi.', 'Two soft-tubed blue-water plastic cylinder pairs: narrow pusher on left, wider pusher on right, beside a question mark.') }),
          {
            id: 'p8gh-a3', type: 'open', kind: 'explain',
            prompt: q('Ở tiệm hớt tóc, em nhỏ leo lên ghế trống đòi đạp cho ghế lên xuống, tay còn rờ vô khe chỗ trụ ghế. Con nói gì và làm gì?',
              'At the barber shop, your little sibling climbs an empty chair to pump the pedal while touching the post gap. What do you say and do?'),
            figure: { svg: figA3, alt: q('Một chiếc ghế hớt tóc trống màu xám trung tính cạnh khung dấu hỏi.', 'An empty neutral-grey barber chair beside a question mark box.') },
            points: [
              q('Kêu em rút tay khỏi khe trụ ghế ngay và đỡ em xuống đất an toàn.', 'Ask your sibling to pull their hand away from the gap and help them down.'),
              q('Nói khe trụ ghế kẹp tay được, ghế tụt hay xoay bất ngờ dễ té ngã.', 'Explain the post gap can pinch fingers and a dropping or spinning seat causes falls.'),
              q('Nếu muốn coi, xin chú thợ đạp cho coi và đứng ngoài nhìn cùng người lớn.', 'If curious, ask the barber to demonstrate while watching from outside with adults.')
            ],
            model: q('Em rút tay ra ngay kẻo kẹp tay đó, vịn tay mình leo xuống nè! Khe chỗ trụ ghế có thể kẹp tay, còn ghế đang tụt hay xoay thì rất dễ té. Nếu em muốn coi ghế lên xuống, mình xin chú thợ đạp cho coi rồi đứng ngoài nhìn chung với ba nha.',
              'Pull your hand back right now before it gets pinched—let me help you down! The post gap can pinch fingers, and a dropping or spinning chair can make you fall. If you want to watch it move, let us ask the barber to show us while we stand back with Dad.'),
            explain: q('Câu trả lời tốt kêu em rút tay và đỡ xuống ngay, giải thích nguy cơ kẹp tay và té ngã, rồi đề nghị xin chú thợ đạp cho coi khi đứng ngoài cùng người lớn.',
              'A strong answer pulls the hand away and helps them down, explains pinch and fall risks, and suggests asking the barber to demonstrate with adults nearby.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà: lấy 1 chai nhựa mềm có nắp; lần đầu đổ nước đầy tràn miệng rồi vặn chặt, lần sau chỉ đổ nửa chai rồi vặn chặt; làm trên bồn rửa, hai tay bóp nhẹ giữa thân chai, mỗi kiểu 3 lần; kẻ bảng ghi kiểu nào bóp lún hơn; viết 2 câu: nước và không khí, thứ nào dễ bị ép nhỏ lại, và vì sao trụ ghế dùng dầu chứ không dùng không khí.',
          'At-home task: take 1 soft plastic bottle with cap; first fill to the brim with water and cap tightly, next fill only halfway and cap tightly; over a sink, gently squeeze the middle with both hands 3 times each; make a table noting which dents more; write 2 sentences: between water and air, which compresses easier, and why barber-chair posts use oil instead of air.')
      },
      review: {
        cards: [
          { id: 'p8gh-r1', front: q('Vì sao đạp nhẹ bàn đạp lại tạo lực nâng lớn dưới ghế hớt tóc?', 'Why does a light pedal push create a large lifting force under a barber chair?'),
            back: q('Dầu đựng kín truyền nguyên vẹn độ tăng áp suất; pít-tông lớn rộng hơn nên nhận lực đẩy F = p × S lớn gấp nhiều lần.', 'Sealed oil transmits pressure equally; the wider large piston receives a much greater force F = p × S.') },
          { id: 'p8gh-r2', front: q('Vì sao chú thợ phải đạp nhiều cái ghế mới lên cao được?', 'Why must the barber push the pedal many times to lift the chair high?'),
            back: q('Mỗi lần đạp pít-tông nhỏ chỉ đưa qua một ít dầu; trải lên diện tích pít-tông lớn nên ghế chỉ nhích lên một chút.', 'Each push moves only a small volume of oil; spread over the wide piston, it lifts the chair only slightly.') },
          { id: 'p8gh-r3', front: q('Van một chiều và thao tác đạp giữ bàn đạp có tác dụng gì?', 'What do the one-way valve and holding the pedal down do?'),
            back: q('Van một chiều giữ dầu không chảy ngược khi nhả chân; đạp giữ bàn đạp mở đường cho dầu về khoang chứa để ghế hạ xuống.', 'The one-way valve blocks backflow when released; holding the pedal opens the return path so oil goes back and the chair lowers.') },
          { id: 'p8gh-r4', front: q('Hai con số thật về mô hình hai pít-tông và ghế hớt tóc là gì?', 'What are two real numbers on the two-piston model and barber chairs?'),
            back: q('Diện tích gấp 9 lần thì lực cỡ 9 kg nâng được người 81 kg; một ghế hớt tóc chịu tối đa 200 kg, cao 60 tới 78 cm.', 'At 9× area, a 9 kg force lifts an 81 kg person; a barber chair holds up to 200 kg and moves between 60 and 78 cm.') },
          { id: 'p8gh-r5', front: q('Cần giữ nguyên tắc an toàn nào khi đi tiệm hớt tóc?', 'What safety rule applies at the barber shop?'),
            back: q('Không tự đạp ghế, không đứng lên ghế, không thò tay vô khe trụ ghế; lên xuống ghế luôn có người lớn đỡ.', 'Never push the pedal yourself, stand on the chair, or reach into post gaps; always have an adult help you on and off.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
