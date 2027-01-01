/* Lesson: p8-bus-wheel — Vô lăng xe buýt: sao to như cái mâm mà bác tài xoay nhẹ tênh? /
 * The bus steering wheel: why so big, yet so easy to turn?
 * Mở rộng KHTN 8 — Vật lí: Tác dụng làm quay của lực (moment lực).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng;
 * các liên kết ngoài không thuộc YouTube bị bộ lọc URL chặn nên chỉ ghi tên/miền tài liệu):
 * - Tagesson và cộng sự 2014, Đại học Chalmers (publications.lib.chalmers.se/records/fulltext/218165/local_218165.pdf) [trích]:
 *   vô lăng xe con rộng khoảng 35 tới 40 cm; xe tải nặng khoảng 45 tới 50 cm vì luật đòi bác tài vẫn lái được khi trợ lực hỏng.
 * - Tagesson 2014 (publications.lib.chalmers.se/publication/206138-truck-steering-system-and-driver-interaction) [trích]:
 *   đường kính vô lăng là tay đòn của bác tài; ở xe tải nặng vô lăng xoay chừng 16 tới 27 độ thì trục ra hộp lái mới xoay 1 độ.
 * - Quy định UN số 79 (eur-lex.europa.eu/eli/reg/2025/3/oj/eng/pdf) [trích]:
 *   giới hạn lực tay ở vành vô lăng, kể cả khi bộ trợ lực gặp trục trặc.
 * - Video tham khảo (kiểm 2027-01-01):
 *   + stc24h, https://www.youtube.com/watch?v=Fbbx1ChE7fg [đọc trọn lời thoại, tiếng Việt]
 *   + Maria Pearl, https://www.youtube.com/watch?v=mRI4DY1vGrA [đọc lời thoại, tiếng Anh]
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu trong câu hỏi (c1, c2, p3, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-bus-wheel/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot;
  var wheel = D.wheel, arm = D.arm, turnArc = D.turnArc, frontWheels = D.frontWheels, assistBox = D.assistBox;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', BROWN = '#92400e',
    RED = '#dc2626', AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    ORANGE = '#f97316';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (N\.m|N|cm|m|độ|lần|cái|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (N\.m|N|cm|m|deg|degrees?|times?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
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
    wheel(70, 96, 26) +
    wheel(168, 96, 48) + arm(168, 96, 216, 96) + go(216, 96, 216, 56, RED, 3.5) +
    rect(246, 32, 138, 124, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 106, '?', RED, 40) +
    lab(200, 210, 'sao vô lăng to xoay nhẹ?', 'why is a big wheel easy?', BLUE),
    246
  );

  var figMoment = card(
    rect(14, 14, 372, 142, '#eff6ff', BLUE, 2, 10) +
    wheel(124, 86, 46) + arm(124, 86, 170, 86) +
    go(170, 86, 170, 44, RED, 3.5) + turnArc(124, 86, 56) +
    rect(210, 48, 160, 74, '#ffffff', BLUE, 2, 10) +
    lab(290, 76, 'M = F × d', 'M = F × d', BLUE) +
    lab(200, 192, 'vành xa trục tăng moment', 'wider rim boosts moment', BLUE),
    226
  );

  var figAssist = card(
    rect(14, 14, 372, 142, '#f0fdf4', GREEN, 2, 10) +
    wheel(88, 86, 42) + go(130, 86, 130, 50, RED, 3) +
    assistBox(170, 62, 74, 48) + go(248, 86, 276, 86, GREEN, 3.5) +
    frontWheels(326, 86, 18) +
    lab(200, 192, 'vô lăng to cùng trợ lực', 'big rim plus power assist', GREEN),
    226
  );

  var figRealNum = card(
    lab(200, 26, 'Hai số thật (Tagesson 2014)', 'Two real numbers (Tagesson)', INK) +
    rect(4, 62, 392, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 86, 'Con 35–40; tải 45–50 cm', 'Car 35–40; truck 45–50 cm', BLUE) +
    rect(4, 132, 392, 58, '#fff7ed', AMBER, 2, 10) +
    lab(200, 154, 'Tải: xoay 16–27 độ ra 1 độ', 'Truck: 16–27 deg for 1 deg', AMBER),
    208
  );

  var figSummary = card(
    rect(16, 18, 168, 108, '#eff6ff', BLUE, 2, 10) +
    wheel(100, 72, 36) + arm(100, 72, 136, 72) + go(136, 72, 136, 40, RED, 3) +
    rect(216, 18, 168, 108, '#f0fdf4', GREEN, 2, 10) +
    assistBox(242, 48, 52, 44) + frontWheels(336, 72, 16) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(102, 168, 'M = F × d', 'M = F × d', BLUE) +
    lab(298, 168, 'vành đỡ lực', 'rim cuts F', GREEN) +
    lab(102, 228, 'tải 45–50 cm', 'truck 45–50', AMBER) +
    lab(298, 228, 'không leo lái', 'off seat', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    wheel(68, 96, 24) + turnArc(68, 96, 32) +
    wheel(162, 96, 44) + turnArc(162, 96, 54) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'sao tay đưa quãng dài hơn?', 'why a longer hand sweep?', BLUE),
    246
  );

  var figC2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    wheel(54, 96, 20) + wheel(114, 96, 30) + wheel(184, 96, 40) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'thử cách nào chắc nhất?', 'which test is clearest?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    dot(76, 94, 18, '#e2e8f0', LINE, 2.5) + arm(76, 94, 174, 94) +
    go(174, 94, 174, 54, RED, 3.5) + dot(76, 94, 5, INK) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'chuyện nào giống vô lăng?', 'which case works the same?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    wheel(84, 96, 22) + rect(136, 72, 68, 46, '#e2e8f0', LINE, 2, 8) + path('M148,95 H192', LINE, 3) + dot(170, 95, 6, '#ffffff', LINE, 2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Phúc nhầm ở đâu?', 'where is Phuc wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    wheel(122, 94, 44) + go(198, 94, 134, 94, RED, 4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'đẩy thẳng vào tâm thì sao?', 'push straight to centre?', RED),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#eff6ff', BLUE, 2, 10, ' class="p4-tile"') +
    lab(101, 38, 'd = 0,25 m', 'd = 0.25 m', BLUE) +
    rect(206, 14, 186, 64, '#fff7ed', AMBER, 2, 10, ' class="p4-tile"') +
    lab(299, 38, 'F = 60 N', 'F = 60 N', AMBER) +
    rect(8, 88, 186, 64, '#fef2f2', RED, 2, 10, ' class="p4-tile"') +
    lab(101, 112, 'đổi 0,20 m', 'new 0.20 m', RED) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 130, '?', RED, 30) +
    lab(200, 198, 'cần đẩy bao nhiêu N?', 'how many N needed?', RED),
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
      ['A', '36', '600'],
      ['B', '54', '400'],
      ['C', '48', '450'],
      ['D', '40', '540']
    ];
    var s = lab(52, 28, 'Mẫu', 'Model', INK) +
      lab(176, 28, 'Rộng (cm)', 'Dia (cm)', BLUE) +
      lab(314, 28, 'Lực (N)', 'Force (N)', RED) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-model="' + r[0] + '" data-dia="' + r[1] + '" data-force="' + r[2] + '"') +
        same(52, y0 + 37, r[0], INK) +
        same(176, y0 + 37, r[1], INK) +
        same(314, y0 + 37, r[2], INK);
    });
    return card(s + lab(200, 340, 'chọn mẫu vô lăng nào?', 'which wheel model?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    frontWheels(76, 94, 0) + path('M123,34 V152', '#cbd5e1', 2) + frontWheels(172, 94, 0) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(34, 64, 72, 46, '#e2e8f0', LINE, 2, 6) +
    rect(134, 64, 72, 46, '#cbd5e1', LINE, 2, 6) +
    dot(154, 88, 6, BROWN) + dot(170, 88, 6, BROWN) + dot(186, 88, 6, BROWN) +
    frontWheels(70, 132, 0) + frontWheels(170, 132, 0) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so xe trống và chở đầy?', 'compare empty vs full?', BLUE),
    246
  );

  var figA3 = card(
    rect(20, 24, 210, 138, '#f8fafc', LINE, 2, 10) +
    /* Chỉ vẽ buồng lái trống với vô lăng xám, KHÔNG vẽ trẻ em ngồi ghế lái */
    rect(56, 86, 46, 54, '#e2e8f0', SLATE, 2, 6) +
    wheel(162, 92, 34, SLATE) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 198, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    238
  );

  var altMoment = q('Vô lăng xám đậm ba nan có đoạn xanh dương từ tâm ra vành, mũi tên đỏ tiếp tuyến, cung cam chỉ chiều quay và công thức M bằng F nhân d.',
    'Dark grey three-spoke steering wheel with blue radius, red tangent force arrow, orange turn arc, and M = F × d.');
  var altAssist = q('Vô lăng nối qua hộp trợ lực màu xanh lá tới hai bánh trước màu đen đang xoay xéo.',
    'Steering wheel linked through a green power-assist box to two angled black front wheels.');
  var altReal = q('Hai khung số thật: vô lăng xe con 35 tới 40 cm, xe tải nặng 45 tới 50 cm; hộp lái xe tải xoay 16 tới 27 độ ra 1 độ.',
    'Two real boxes: car wheel 35–40 cm, heavy truck 45–50 cm; heavy truck turns 16–27 degrees for 1 degree out.');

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
    id: 'p8-bus-wheel',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Moment lực: vì sao vô lăng xe buýt to như cái mâm mà xoay nhẹ?',
      'A Turning-moment extension: why is a bus wheel huge yet easy to turn?'),
    terms: [
      q('lực', 'force'),
      q('moment lực', 'moment of a force'),
      q('trục quay', 'axis of rotation'),
      q('giá của lực', 'line of action'),
      q('tác dụng làm quay', 'turning effect'),
      q('đòn bẩy', 'lever')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'stc24h', verified: '2027-01-01',
        title: q('Bí mật vô lăng ô tô và trợ lực lái', 'Inside a car steering system (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=Fbbx1ChE7fg' },
      { kind: 'video', lang: 'en', source: 'Maria Pearl', verified: '2027-01-01',
        title: q('Bánh xe và trục: vô lăng, tay nắm cửa (tiếng Anh)', 'Wheel and axle: doorknob, steering wheel, screwdriver'),
        url: 'https://www.youtube.com/watch?v=mRI4DY1vGrA' }
    ],
    steps: {
      hook: {
        scenario: q('Lên xe buýt ngồi hàng đầu, con thấy vô lăng to như cái mâm cơm, gần nằm ngang. Xe chở mấy chục người mà bác tài vần một cái là đầu xe ôm cua gọn. Về nhà nhìn vô lăng xe con thì nhỏ hơn hẳn.',
          'Sitting up front on a bus, you spot a steering wheel wide as a dinner tray, nearly flat. The bus carries dozens of riders, yet the driver turns corners smoothly. At home, a car wheel looks tiny beside it.'),
        prompt: q('Vì sao vô lăng xe buýt làm to hơn hẳn vô lăng xe con mà bác tài xoay lại nhẹ tay?',
          'Why is a bus steering wheel made much bigger than a car’s, yet feels easy to turn?'),
        figure: { svg: figHook, alt: q('Vô lăng xe con nhỏ bên cạnh vô lăng xe buýt to có đoạn khoảng cách xanh dương và mũi tên lực đỏ ở vành, cạnh dấu hỏi.', 'Small car steering wheel beside a large bus wheel with blue radius and red rim force arrow next to a question mark.') },
        options: [
          { text: q('Vô lăng to tự tạo thêm sức đẩy bên trong vành nên bác tài không cần dùng lực', 'A bigger wheel creates extra pushing force inside its rim so the driver barely pushes') },
          { text: q('Vành ở xa trục quay hơn nên cùng lực tay tạo tác dụng làm quay lớn hơn', 'The rim sits farther from the axis, so the same force gives a bigger turning effect') },
          { text: q('Vô lăng làm to cho đẹp buồng lái và dễ nhìn hơn khi bác tài ngồi trên xe', 'The wheel is made huge mainly to look bold in the cab and stay easy to spot') }
        ],
        answer: 1,
        reveal: q('Vô lăng to đặt vành xa trục quay hơn, nên cùng một lực tay tạo ra moment lực lớn hơn, giúp xoay bánh trước xe buýt đỡ tốn sức. Xe hiện đại còn có bộ trợ lực đẩy phụ thêm.',
          'A wider wheel puts the rim farther from the axis, so the same hand force creates a larger moment to turn heavy bus tyres. Modern buses also add power assist.')
      },
      explore: {
        intro: q('Vô lăng xe buýt mẫu giả sử ở trò 1 cần bác tài đẩy ở vành 40 N là xoay được. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The supposed bus wheel in game 1 takes a 40 N push at the rim to turn. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'p8-bus-wheel/lab',
        tasks: [
          { id: 'p8lv-t1', auto: true, text: q('Mở Tay phải đẩy mấy niutơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How many newtons to turn? Get 4 cases right on the first guess.') },
          { id: 'p8lv-t2', auto: true, text: q('Mở Phần nào làm việc này? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which part does this job? Get 4 cases right on the first guess.') },
          { id: 'p8lv-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm lực tay ít đi, nhiều lên hay giữ nguyên?', 'Answer for yourself, then tick: in game 1, which changes cut, raise, or keep hand force?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vành càng xa trục, tác dụng làm quay càng lớn', 'Farther rim gives a bigger turning effect'),
            items: [
              { svg: figMoment, alt: altMoment,
                text: q('Vô lăng quay quanh **trục quay** ở tâm; tay đẩy tiếp tuyến ở vành ngoài.', 'The wheel turns around its central **axis of rotation**; hands push along the rim.') },
              { svg: figMoment, alt: altMoment,
                text: q('**Tác dụng làm quay** (**moment lực**) bằng lực nhân khoảng từ trục tới **giá của lực**: M = F × d.', '**Turning effect** (**moment of a force**) equals force times distance to the **line of action**: M = F × d.') },
              { svg: figMoment, alt: altMoment,
                text: q('Vành xa trục hơn thì cùng **lực** tay tạo moment (N.m) lớn hơn như cái **đòn bẩy**.', 'A wider rim makes the same hand **force** yield a larger moment (N.m), like a **lever**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Vô lăng to là để đẹp hay cho dễ thấy? Không: vành xa trục thì bác tài đỡ tốn lực.', 'Is a big wheel just for looks or visibility? No: a wider rim cuts the force needed.') },
          {
            type: 'check',
            question: mc('p8lv-c1', 'explain',
              q('Giả sử một bác quen lái xe con đổi qua lái xe buýt, thấy nhẹ tay nhưng mỗi lần ôm cua tay phải đưa đi một quãng dài hơn hẳn. Vì sao?',
                'Suppose a car driver switches to a bus and finds turning light, yet their hands sweep a much longer path on each corner. Why?'),
              [
                [q('Vì vô lăng xe buýt nặng cân hơn nên bác tài phải xoay chậm hơn bình thường nhiều', 'Because the bus steering wheel weighs more, forcing the driver to turn much more slowly'),
                  q('Giả sử hai vô lăng nặng bằng nhau thì quãng tay đi có bằng nhau không?', 'If both wheels weighed the same, would the hands still travel the same distance?')],
                [q('Vành xa trục hơn nên cùng góc xoay tay đi quãng dài hơn; đỡ lực thì thiệt đường đi', 'Because the rim sits farther from the axis, so the same turn angle sweeps a longer path'),
                  q('Vành xa trục hơn có chu vi lớn hơn nên cùng một góc xoay tay phải đưa đi quãng dài hơn—lợi lực thì thiệt đường đi.', 'A wider rim has a bigger circumference, so turning the same angle sweeps a longer hand path—gaining force trades distance.'), true],
                [q('Vì thân xe buýt dài hơn xe con nhiều nên bác tài phải vươn tay ra xa hơn để lái', 'Because a bus body is much longer than a car, so the driver has to reach out farther'),
                  q('Chiều dài thân xe có làm tăng quãng đường tay di chuyển quanh vành vô lăng không?', 'Does the length of the bus body change how far a hand moves around the rim?')],
                [q('Vì bộ trợ lực đẩy ngược chiều lại tay bác tài nên tay phải đẩy thêm một đoạn dài', 'Because power assist pushes opposite to the driver’s hands, forcing an extra long push'),
                  q('Bộ trợ lực đẩy phụ cùng chiều hay đẩy ngược chiều với tay bác tài?', 'Does power assist push with the driver’s hands or against them?')]
              ],
              q('Vành vô lăng xe buýt xa trục hơn nên vòng tròn lớn hơn. Khi xoay cùng một góc, điểm tay nắm ở vành đi quãng dài hơn—được lợi về lực thì thiệt về đường đi.',
                'A bus wheel’s rim sits farther from the axis, forming a bigger circle. Turning through the same angle moves the hands along a longer arc—less force means more distance.'),
              { svg: figC1, alt: q('Vô lăng nhỏ và vô lăng to đặt cạnh nhau, cung mũi tên cam quanh vô lăng to dài hơn hẳn, cạnh dấu hỏi.', 'Small and large steering wheels side by side, with a longer orange turn arc on the large wheel beside a question mark.') })
          },
          {
            type: 'chain',
            title: q('Bộ trợ lực và hai con số thật', 'Power assist and two real numbers'),
            items: [
              { svg: figAssist, alt: altAssist,
                text: q('Bánh trước xe buýt đè xuống đường rất nặng nên cần moment lực lớn mới xoay được.', 'Heavy bus front tyres press hard on the road, so turning them demands a large moment.') },
              { svg: figAssist, alt: altAssist,
                text: q('Xe ngày nay có thêm bộ trợ lực: động cơ điện hay dầu ép đẩy phụ cùng tay.', 'Modern buses add power assist: an electric motor or pressurized oil pushes along with the hands.') },
              { svg: figRealNum, alt: altReal,
                text: q('Theo Tagesson (2014), vô lăng xe con rộng 35–40 cm; xe tải nặng 45–50 cm.', 'Tagesson (2014) notes car wheels span 35–40 cm; heavy trucks span 45–50 cm.') },
              { svg: figRealNum, alt: altReal,
                text: q('Ở xe tải nặng, vô lăng xoay 16–27 độ thì trục ra hộp lái mới xoay 1 độ.', 'In heavy trucks, turning the wheel 16–27 degrees rotates the gearbox output by 1 degree.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Vô lăng to tự sinh thêm sức? Không: nó chỉ làm cùng một lực tay có tác dụng quay lớn hơn.', 'Does a big wheel create extra strength? No: it only gives the same hand force a bigger turning effect.') },
          {
            type: 'check',
            question: mc('p8lv-c2', 'real-world',
              q('Giả sử nhóm kĩ sư muốn biết vành càng xa trục thì có đỡ tốn lực không. Cách thử nào chắc nhất?',
                'Suppose engineers want to check whether a wider rim cuts needed force. Which test is clearest?'),
              [
                [q('Lấy vô lăng xe con gắn trên xe con rồi so với vô lăng xe buýt gắn sẵn trên xe buýt', 'Compare a car wheel fitted on a car directly against a bus wheel fitted on a bus'),
                  q('Xe con và xe buýt khác hẳn trọng lượng bánh trước và bộ trợ lực; so vậy có công bằng không?', 'A car and a bus differ in weight and power assist—can that isolate rim radius?')],
                [q('Bác tài tự xoay lần lượt mấy cái vô lăng bằng tay không rồi ước lượng cái nào nhẹ hơn', 'Have a driver turn several wheels by bare hand and simply estimate which feels lighter'),
                  q('Cảm giác tay không có con số đo chính xác bằng lực kế không?', 'Does bare-hand guesswork give reliable numbers like a spring scale?')],
                [q('Lắp đúng 1 cái vô lăng lên trục cản rồi kéo vành bằng lực kế lặp lại đúng 5 lần', 'Mount just 1 steering wheel on a test shaft and pull its rim with a spring scale 5 times'),
                  q('Có một số đo thì con đem so với số nào?', 'With only one wheel measured, what would you compare it with?')],
                [q('Cùng trục, túi cát cản, 3 vô lăng khác bán kính, kéo vành bằng lực kế 5 lần', 'Same shaft and sandbag drag, test 3 wheel radii, pull each rim with a scale 5 times'),
                  q('Giữ cùng trục, cùng lực cản, chỉ đổi bán kính của 3 vô lăng và đo lặp 5 lần bằng lực kế mới tách rõ nguyên nhân.', 'Keeping the same shaft and drag across 3 radii with 5 spring-scale pulls each isolates radius cleanly.'), true]
              ],
              q('Dùng cùng một trục và túi cát cản, thử 3 vô lăng cùng kiểu chỉ khác bán kính, kéo ở vành bằng lực kế mỗi cái 5 lần giữ mọi yếu tố khác không đổi.',
                'Using one shaft and sandbag drag across 3 matching wheels of different radii, pulled 5 times each with a spring scale, isolates rim radius cleanly.'),
              { svg: figC2, alt: q('Ba vô lăng từ nhỏ đến lớn đặt cạnh nhau bên khung dấu hỏi.', 'Three steering wheels from small to large side by side next to a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không leo lên ghế tài xế, không đụng vô lăng hay cần số, dù xe đang đậu. Lên xe thì ngồi yên, cài dây an toàn nếu có.',
            'Never climb into the driver’s seat or touch the wheel or gear lever, even when parked. Stay seated and buckle up if belted.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: M bằng F nhân d, vành xa trục đỡ lực, xe tải 45 tới 50 cm, không leo ghế lái.', 'Summary: M = F × d, wider rim cuts force, truck 45–50 cm, stay off driver seat.') },
        keyPoints: [
          { svg: figMoment, alt: altMoment, text: q('Tác dụng làm quay tính bằng moment lực M = F × d (N.m).', 'Turning effect equals moment M = F × d (N.m).') },
          { svg: figMoment, alt: altMoment, text: q('Vành càng xa trục quay thì cùng moment càng đỡ tốn lực tay.', 'A wider rim needs less hand force for the same moment.') },
          { svg: figAssist, alt: altAssist, text: q('Bộ trợ lực dùng động cơ điện hay dầu ép đẩy phụ cùng tay.', 'Power assist uses a motor or oil to push with hands.') },
          { svg: figRealNum, alt: altReal, text: q('Xe con 35–40 cm; xe tải 45–50 cm, xoay 16–27 độ ra 1 độ.', 'Car 35–40 cm; truck 45–50 cm, 16–27 deg for 1 deg.') },
          { svg: figA3, alt: q('Không leo ghế tài xế, không đụng vô lăng hay cần số dù xe đang đậu.', 'Never climb into the driver seat or touch the steering wheel when parked.'), text: q('Không leo ghế tài xế, không đụng vô lăng dù xe đang đậu.', 'Never climb the driver seat or touch the wheel.') }
        ],
        links: [
          { lesson: 'p8-lever', note: q('Nối với bài Đòn bẩy: đặt lực càng xa trục quay càng lợi lực.', 'Links to Levers: pushing farther from the pivot multiplies turning effect.') },
          { lesson: 'p8-fluid-pressure', note: q('Nối với bài Áp suất chất lỏng: bộ trợ lực dầu ép truyền lực phụ.', 'Links to Fluid pressure: hydraulic oil assist helps push the steering.') }
        ]
      },
      practice: {
        questions: [
          mc('p8lv-p1', 'connect',
            q('Nối với bài Đòn bẩy: chuyện nào cũng làm nhẹ tay nhờ đặt lực xa trục quay hơn giống vô lăng to?',
              'Link to Levers: which case also eases hand force by pushing farther from the axis like a big wheel?'),
            [
              [q('Thợ đổi tay quay ngắn của cái tời kéo ghe thành tay quay dài hơn để dễ kéo', 'A worker swaps a boat winch’s short crank handle for a longer handle to pull easier'),
                q('Tay quay dài đặt tay xa trục quay hơn nên cùng lực tay tạo moment lớn hơn—giống hệt vô lăng to.', 'A longer crank places the hand farther from the axis for a larger moment—just like a wider steering wheel.'), true],
              [q('Thợ tra thêm dầu nhớt vào ổ trục của cái tời để giảm bớt ma sát khi quay', 'A worker adds fresh oil to the winch bearing to cut friction while turning it'),
                q('Tra dầu xong, tay quay có dài thêm chút nào không?', 'After oiling, is the crank handle any longer?')],
              [q('Bác tài bơm căng thêm hơi vào hai bánh xe đẩy trước khi chất hàng nặng lên', 'A worker pumps extra air into two hand-cart tyres before loading heavy sacks on'),
                q('Chuyện này có phần nào đổi chỗ đặt lực tay không?', 'Does anything here change where the hand force is applied?')],
              [q('Người lái kéo ghe trượt trên bến có lót ván gỗ trơn thay vì kéo trên cát nhám', 'A boatman slides a boat over smooth wooden planks instead of rough dry sand'),
                q('Ghe trượt thẳng trên bến thì có trục quay nào không?', 'When a boat slides straight along, is there any turning axis?')]
            ],
            q('Đổi tay quay ngắn của cái tời thành tay quay dài làm tăng khoảng cách từ trục tới điểm đặt lực, nên cần lực tay nhỏ hơn để tạo cùng moment như vô lăng to.',
              'Replacing a short winch crank with a longer one increases distance from the axis, so less hand force produces the same moment—just like a larger steering wheel.'),
            { svg: figP1, alt: q('Trục quay hình tròn nối tay đòn xanh dương dài ra tới mũi tên lực đỏ ở đầu ngoài cạnh dấu hỏi.', 'Circular hub with a long blue lever arm out to a red force arrow beside a question mark.') }),
          mc('p8lv-p2', 'find-error',
            q('Bạn Phúc nói: “Xe nào giờ cũng có trợ lực rồi, làm vô lăng nhỏ xíu cho gọn buồng lái cũng vậy thôi.” Bạn Phúc nhầm ở đâu?',
              'Phuc says: “Every bus has power assist now, so making the wheel tiny to save cab space is just as good.” Where is Phuc wrong?'),
            [
              [q('Nhầm vì bộ trợ lực chỉ gắn được vô xe có vô lăng to, xe vô lăng nhỏ không có', 'Wrong because power assist can only be fitted to buses that already have a big wheel'),
                q('Xe con vô lăng nhỏ hơn. Xe con có bộ trợ lực không?', 'Cars have smaller wheels. Do cars have power assist?')],
              [q('Nhầm vì vô lăng nhỏ làm bánh trước xoay được ít hơn nên xe không ôm cua gắt nổi', 'Wrong because a small wheel lets the front tyres turn less, so tight corners fail'),
                q('Góc bánh trước xoay được là do bộ phận nào quyết định: vành hay hộp bánh răng?', 'What sets how far the front tyres can turn: the rim or the steering gearbox?')],
              [q('Nhầm vì trợ lực có thể hỏng; lúc đó bác tài tự xoay, vô lăng nhỏ đòi lực quá lớn', 'Wrong: power assist can fail, so turning a tiny wheel takes far too much force'),
                q('Khi bộ trợ lực hỏng, bác tài phải tự dùng sức tay để xoay bánh xe nặng; vành quá nhỏ làm lực cần vượt quá sức.', 'If power assist fails, the driver must steer heavy tyres alone, and a tiny rim demands too much force.'), true],
              [q('Nhầm vì vô lăng nhỏ nhẹ cân hơn nên bộ trợ lực không nhận ra là tay đang xoay', 'Wrong because a small wheel is so light that the assist cannot sense the hands turning'),
                q('Bộ trợ lực đẩy theo sức nặng của vô lăng hay theo tay người đang xoay?', 'Does the assist respond to the weight of the wheel or to the hands turning it?')]
            ],
            q('Bộ trợ lực vẫn có thể hỏng lúc xe đang chạy. Khi đó bác tài phải tự xoay bánh trước rất nặng bằng tay; vô lăng nhỏ khiến khoảng cách ngắn và đòi lực quá lớn.',
              'Power assist can fail on the road. The driver must then turn heavy front wheels by hand, and a tiny wheel makes the required hand force far too large.'),
            { svg: figP2, alt: q('Vô lăng nhỏ đặt cạnh hộp bộ trợ lực xanh lá và khung dấu hỏi.', 'Small steering wheel beside a green power-assist box and a question mark.') }),
          mc('p8lv-p3', 'what-if',
            q('Giả sử trên bàn thử, máy đẩy vành vô lăng thẳng về phía tâm trục với lực rất mạnh. Vô lăng sẽ ra sao?',
              'Suppose on a test bench, a machine pushes the rim straight toward the centre axis with huge force. What happens to the wheel?'),
            [
              [q('Vô lăng quay tít rất nhanh theo chiều kim đồng hồ vì lực của máy đẩy rất mạnh', 'The wheel spins rapidly clockwise because the machine applies a huge pushing force'),
                q('Lực này có giá đi qua đâu? Vậy khoảng cách tới trục là mấy?', 'Where does the line of action pass? So how far is it from the axis?')],
              [q('Vô lăng không quay, vì giá của lực đi qua trục quay nên khoảng cách d bằng 0', 'The wheel does not turn because the line of action meets the axis at distance 0'),
                q('Giá của lực đi qua tâm trục làm khoảng cách d = 0 nên moment lực M = F × 0 = 0, vô lăng không quay.', 'A force aimed straight through the axis has d = 0, giving zero moment M = F × 0 = 0, so it does not turn.'), true],
              [q('Vô lăng quay ngược chiều kim đồng hồ một góc nhỏ rồi dừng hẳn lại giữa chừng', 'The wheel turns anticlockwise by a small angle and then stops partway through'),
                q('Lực đẩy thẳng vào tâm không nghiêng về bên nào thì sao vô lăng lại chọn quay ngược chiều kim đồng hồ?', 'A push aimed straight at the centre leans neither way—why would it spin anticlockwise?')],
              [q('Vô lăng quay chậm bằng đúng một nửa tốc độ so với lúc đẩy tiếp tuyến ở vành', 'The wheel turns at exactly half the speed compared with pushing along the rim'),
                q('Khi đẩy thẳng vào trục, lực có tạo ra chút tác dụng làm quay nào quanh trục không?', 'Does pushing straight toward the axis produce any turning effect at all?')]
            ],
            q('Khi đẩy thẳng về phía tâm trục, giá của lực đi qua trục quay nên khoảng cách d = 0. Moment lực M = F × 0 = 0 nên vô lăng không quay dù lực rất mạnh.',
              'Pushing straight toward the centre makes the line of action pass through the axis (d = 0). The moment M = F × 0 = 0, so the wheel does not turn despite the huge force.'),
            { svg: figP3, alt: q('Vô lăng xám đậm với mũi tên lực đỏ đẩy thẳng từ vành hướng vào chấm đen tâm trục cạnh dấu hỏi.', 'Dark grey steering wheel with a red force arrow pointing straight from the rim into the black centre hub beside a question mark.') }),
          {
            id: 'p8lv-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử vô lăng bán kính 0,25 m cần đẩy vuông góc ở vành 60 N để xoay. Đổi sang vô lăng bán kính 0,20 m, cần bao nhiêu niutơn cho cùng moment?',
              'Suppose a bus wheel has radius 0.25 m and needs 60 N perpendicular at the rim to turn. If swapped for a 0.20 m radius wheel, how many newtons give the same moment?'),
            figure: { svg: figP4, alt: q('Ba ô số liệu: d bằng 0,25 m; F bằng 60 N; đổi sang 0,20 m; và ô dấu hỏi lực cần tính.', 'Three tiles: d = 0.25 m; F = 60 N; new 0.20 m; plus a question mark for newtons needed.') },
            answer: 75, tolerance: 0, unit: q('N', 'N'),
            commonErrors: [
              { value: 48, feedback: q('Vô lăng nhỏ hơn thì cần đẩy nhẹ hơn hay mạnh hơn lúc đầu?', 'With a smaller wheel, do you need to push less or more than before?') },
              { value: 15, feedback: q('Con tìm được moment rồi. Đề hỏi moment hay hỏi lực?', 'You have found the moment. Does the question ask for a moment or a force?') },
              { value: 60, feedback: q('Đó là lực lúc chưa đổi vô lăng. Đổi rồi thì lực có giữ nguyên không?', 'That is the force before the change. Does it stay the same afterwards?') }
            ],
            wrongFeedback: q('Chưa đúng. Hai lần xoay có một thứ bằng nhau. Con tìm thứ đó trước rồi tính tiếp xem?', 'Not yet. One thing is equal in both cases. Can you find it first, then go on?'),
            hint: q('Con viết M = F × d cho vô lăng cũ, rồi viết một dòng nữa cho vô lăng mới. Chỗ nào còn trống?', 'Write M = F × d for the old wheel, then another line for the new wheel. Which spot is still empty?'),
            explain: q('Moment lực cần có là M = 60 × 0,25 = 15 N.m. Với vô lăng bán kính 0,20 m, lực cần đẩy là F = 15 : 0,20 = 75 N.',
              'The needed moment is M = 60 × 0.25 = 15 N.m. With a 0.20 m radius wheel, the force needed is F = 15 / 0.20 = 75 N.')
          },
          {
            id: 'p8lv-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng từ lúc bác tài xoay vô lăng tới lúc xe ôm cua theo đúng thứ tự.',
              'Put these 5 stages from the driver turning the wheel to the bus changing direction in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Tay đẩy vành vô lăng', 'Hands push the wheel rim') },
              { text: q('Trục lái xoay theo', 'The steering shaft turns') },
              { text: q('Bánh răng kéo thanh ngang', 'Gears pull the steering rack') },
              { text: q('Thanh ngang đẩy bánh trước xéo đi', 'The rack angles the front wheels') },
              { text: q('Đầu xe đổi hướng', 'The front of the bus turns') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Tay đẩy vành vô lăng làm trục lái xoay theo; bánh răng kéo thanh ngang, thanh ngang đẩy bánh trước xéo đi khiến đầu xe đổi hướng.',
              'Hands push the rim, turning the shaft; gears pull the rack, which angles the front wheels so the bus changes direction.')
          },
          mc('p8lv-p6', 'real-world',
            q('Bảng bốn vô lăng giả sử (trợ lực tắt): đường kính 36 tới 54 cm, lực 400 tới 600 N. Xưởng cần đường kính tối đa 50 cm, lực tối đa 460 N. Chọn mẫu nào?',
              'Four supposed wheels (same bus, assist off): diameter 36 to 54 cm, force 400 to 600 N. The shop needs diameter at most 50 cm and force at most 460 N. Which model?'),
            [
              [q('Mẫu A, vì đường kính 36 cm nhỏ gọn nhất bảng nên lắp vừa rộng rãi buồng lái', 'Model A, because its 36 cm diameter is the most compact fit in the driver cab'),
                q('Mẫu A đủ nhỏ rồi. Còn lực 600 N thì xưởng có chịu không?', 'Model A is small enough. But would the shop accept a 600 N force?')],
              [q('Mẫu B, vì lực cần ở vành 400 N là nhẹ tay nhất trong cả bốn mẫu vô lăng', 'Model B, because its 400 N rim force is the lightest pull among all four models'),
                q('Mẫu B đủ nhẹ tay. Còn đường kính 54 cm thì có lọt mức 50 cm không?', 'Model B is light enough. But does a 54 cm diameter fit the 50 cm limit?')],
              [q('Mẫu C, vì đường kính 48 cm và lực 450 N đều đạt đúng cả hai chuẩn xưởng đặt ra', 'Model C, because 48 cm diameter and 450 N force both stay within the shop’s limits'),
                q('Mẫu C đạt cả hai: 48 cm không quá 50 cm, và 450 N không quá 460 N.', 'Model C meets both: 48 cm is within 50 cm, and 450 N is within 460 N.'), true],
              [q('Mẫu D, vì đường kính 40 cm khá vừa vặn và lực ở vành 540 N cũng thấp hơn mẫu A', 'Model D, because 40 cm fits comfortably and 540 N is still lower than Model A'),
                q('Mẫu D đủ nhỏ rồi. Còn lực 540 N thì so với mức 460 N ra sao?', 'Model D is small enough. But how does 540 N compare with the 460 N limit?')]
            ],
            q('Mẫu A và D đòi lực quá 460 N (600 N và 540 N); mẫu B quá to (54 cm > 50 cm). Chỉ mẫu C (48 cm; 450 N) đạt cả hai chuẩn.',
              'Models A and D exceed 460 N (600 N and 540 N); Model B exceeds 50 cm (54 cm). Only Model C (48 cm; 450 N) passes both.'),
            { svg: figP6, alt: q('Bảng bốn mẫu vô lăng giả sử A, B, C, D với hai cột đường kính tính bằng cm và lực cần ở vành tính bằng N.', 'Table of four supposed wheel models A, B, C, D showing diameter in cm and rim force in N.') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử về kiểm tra lực xoay vô lăng tại xưởng xe buýt, cùng một tình huống thực tế ở bến xe.',
          'Two supposed bus-depot steering tests, plus one real-life moment at a bus stop.'),
        questions: [
          mc('p8lv-a1', 'real-world',
            q('Giả sử hai xe buýt cùng đời, cùng vô lăng, cùng bộ trợ lực, đều chạy không khách; chiếc phải xoay nặng tay hơn hẳn. Nghi điều gì và kiểm thế nào?',
              'Suppose two identical buses with the same wheel and power assist both run empty, yet the right bus steers much heavier. Suspect what and test how?'),
            [
              [q('Nghi hai lốp trước non hơi; thợ đo hơi, bơm đúng mức, đo lực ở vành bằng lực kế 5 lần trước và sau', 'Suspect flat front tyres; mechanic checks and pumps them, measuring rim force 5 times before and after'),
                q('Lốp trước non hơi làm mặt lốp ép bẹp rộng xuống đường khó xoay; bơm đúng mức rồi đo lực kế 5 lần trước và sau kiểm chứng rõ ràng.', 'Underinflated front tyres flatten wider against the road; pumping to spec and measuring rim force 5 times before and after tests it cleanly.'), true],
              [q('Nghi vành chiếc phải bám bụi trơn tay; thợ lau sạch vành rồi xoay thử một lần để đoán nặng nhẹ', 'Suspect a dusty, slippery rim on the right bus; a mechanic wipes it clean and turns it once to guess'),
                q('Xoay thử một lần rồi đoán thì có con số nào để so trước với sau không?', 'After one try and a guess, is there any number to compare before and after?')],
              [q('Nghi chiếc phải chở nặng hơn; thợ đem cân xe trống một lần rồi kết luận liền, không đo lực xoay', 'Suspect the right bus is carrying more; a mechanic weighs it empty once and decides without measuring force'),
                q('Đề nói hai xe đang chở khách ra sao? Vậy điều nghi này có khớp không?', 'What does the question say about passengers on both buses? Does this suspicion fit?')],
              [q('Nghi bác tài chiếc phải yếu tay hơn; đổi hai bác tài cho nhau rồi hỏi mỗi người thấy xe nào nặng', 'Suspect the right driver has weaker arms; swap the two drivers, then ask each one which bus feels heavier'),
                q('Đổi người mà chiếc phải vẫn nặng thì sao? Hỏi cảm giác có chắc bằng đo không?', 'What if the right bus still feels heavy after the swap? Is asking as sure as measuring?')]
            ],
            q('Nghi hai lốp trước chiếc phải bị non hơi làm tăng lực cản với mặt đường. Thợ đo hơi, bơm đúng mức chuẩn rồi đo lực kéo ở vành bằng lực kế 5 lần trước và 5 lần sau khi bơm.',
              'Suspect underinflated front tyres increasing road drag. A mechanic measures and inflates them to spec, then measures rim force with a spring scale 5 times before and 5 times after.'),
            { svg: figA1, alt: q('Hai cặp bánh trước màu đen của hai xe buýt đặt hai bên vạch ngăn cạnh khung dấu hỏi.', 'Two pairs of black front bus tyres separated by a divider line beside a question mark.') }),
          mc('p8lv-a2', 'real-world',
            q('Giả sử hãng xe muốn biết chở đầy có làm vô lăng nặng hơn lúc xe trống không. So sao cho công bằng?',
              'Suppose a bus company wants to test whether a full load makes steering heavier than an empty bus. How compare fairly?'),
            [
              [q('Lấy 1 xe buýt cũ chạy chở đầy ngoài đường dốc rồi so với 1 xe buýt mới chạy trống trên sân phẳng', 'Compare 1 old full bus on a hilly street directly against 1 new empty bus on a flat yard'),
                q('Khác đời xe, khác mặt đường và chỉ thử mỗi bên 1 lần thì sao tách riêng được ảnh hưởng của tải nặng?', 'Different buses, different roads, and 1 run each—how can that isolate the load?')],
              [q('Cho xe chạy trống với lốp căng rồi xì bớt hơi lốp trước khi chất bao cát để đo lực xoay ở vành', 'Test the empty bus with full tyres, then let air out of the tyres before loading sandbags'),
                q('Vừa thêm tải vừa xì bớt hơi lốp là đổi hai thứ cùng lúc; yếu tố nào cần giữ nguyên?', 'Changing both load and tyre pressure mixes two variables—what must stay constant?')],
              [q('Chất đầy bao cát lên xe rồi đo lực ở vành lúc xe đi thật nhanh, còn lúc trống thì đo lúc xe đi chậm', 'Load sandbags and measure rim force at high speed, while testing the empty bus at low speed'),
                q('Đổi cả tốc độ chạy thì bộ trợ lực cũng đổi mức đẩy phụ; cần giữ yếu tố nào giống nhau?', 'Changing speed alters power-assist level too—which factors must stay identical?')],
              [q('Cùng xe, lốp đúng hơi, cùng sân, vòng cua, tốc độ; trống và đặt bao cát, đo 5 lần', 'Same bus, tyres, yard, turn, and speed; empty vs sandbags, 5 pulls each'),
                q('Giữ cùng xe, cùng lốp đúng hơi, cùng sân, vòng cua và tốc độ, chỉ đổi trống với đặt bao cát và đo 5 lần mới công bằng.', 'Keeping bus, tyre pressure, yard, turn, and speed identical while comparing empty vs sandbags across 5 runs isolates load fairly.'), true]
            ],
            q('Dùng cùng một xe, lốp bơm đúng mức, cùng sân, cùng vòng cua và tốc độ; chỉ thay đổi giữa lúc xe trống và lúc đặt bao cát lên ghế, đo lực ở vành bằng lực kế mỗi kiểu 5 lần.',
              'Use the same bus, proper tyre pressure, same yard, turn, and speed; compare empty versus sandbags on seats, measuring rim force 5 times each.'),
            { svg: figA2, alt: q('Sơ đồ hai thân xe buýt nhìn từ trên xuống: bên trái trống, bên phải có các chấm nâu bao cát, cạnh dấu hỏi.', 'Top-view diagram of two bus bodies: left empty, right with brown sandbag dots, beside a question mark.') }),
          {
            id: 'p8lv-a3', type: 'open', kind: 'explain',
            prompt: q('Xe buýt đậu ở bến, bác tài xuống uống nước, em nhỏ leo lên ghế lái đòi vần vô lăng. Con nói gì và làm gì?',
              'A bus is parked at the depot while the driver steps out for water; a young sibling climbs into the driver’s seat to spin the wheel. What do you say and do?'),
            figure: { svg: figA3, alt: q('Buồng lái xe buýt trống gồm ghế và vô lăng vẽ màu trung tính cạnh dấu hỏi.', 'Empty bus driver cab with neutral seat and steering wheel beside a question mark.') },
            points: [
              q('Kêu em xuống khỏi ghế tài xế ngay, không chạm vô lăng hay cần số.', 'Tell them to get off the driver’s seat right away and touch nothing.'),
              q('Giải thích xe có thể trôi hoặc kẹt tay khi hành khách đang lên xuống.', 'Explain the bus could roll or pinch fingers while riders board.'),
              q('Dắt em về ghế hành khách ngồi yên và báo cho người lớn hoặc bác tài.', 'Lead them back to a passenger seat and tell an adult or the driver.')
            ],
            model: q('Xuống khỏi ghế lái liền em ơi, đừng đụng vô lăng hay cần số! Lỡ xe trôi hay kẹt tay lúc mọi người đang lên xuống thì nguy hiểm lắm. Mình về ghế hành khách ngồi yên rồi báo cho người lớn hoặc bác tài biết nha.',
              'Get off the driver’s seat right now and do not touch the wheel or levers! The bus could roll or pinch your hand while people are boarding. Let us go sit safely in our passenger seats and tell an adult or the driver.'),
            explain: q('Câu trả lời tốt kêu em xuống ngay, giải thích nguy cơ xe trôi hoặc kẹt tay lúc hành khách đang lên xuống, rồi dắt em về chỗ ngồi và báo người lớn.',
              'A strong answer gets the child off the seat immediately, explains the rolling or pinching hazard, and brings them to a passenger seat while telling an adult.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (làm trên bàn): dán chặt đầu một cây bút chì to vào giữa cái dĩa nhựa làm vô lăng; người thứ hai nắm vừa tay thân bút để cản; con xoay bằng cách cầm vành dĩa, rồi đổi lại cầm thẳng thân bút mà xoay; mỗi kiểu 5 lần, người cản nắm chặt như nhau; kẻ bảng ghi lần nào xoay được; viết 2 câu: kiểu nào dễ thắng tay cản hơn, và cái dĩa giống phần nào trên xe buýt.',
          'At-home task (on a table): tape the end of a thick pencil firmly to the centre of a plastic plate as a steering wheel; a helper grips the pencil lightly to resist; turn it by holding the plate rim, then switch to gripping the pencil shaft directly; do 5 tries each with the same grip; make a table of which tries turned; write 2 sentences on which way beat the grip more easily and which bus part the plate matches.')
      },
      review: {
        cards: [
          { id: 'p8lv-r1', front: q('Công thức tính moment lực khi đẩy vuông góc ở vành vô lăng là gì và đơn vị là gì?', 'What is the formula and unit for the moment of a force pushed perpendicular at the rim?'),
            back: q('M = F × d, với F là lực (N), d là khoảng cách từ trục quay tới giá của lực (m); đơn vị là N.m.', 'M = F × d, where F is force (N) and d is distance from the axis to the line of action (m); unit is N.m.') },
          { id: 'p8lv-r2', front: q('Vì sao vô lăng xe buýt làm to hơn hẳn vô lăng xe con?', 'Why is a bus steering wheel made much wider than a car’s?'),
            back: q('Vành xa trục quay hơn giúp cùng một lực tay tạo moment lực lớn hơn để xoay bánh trước nặng.', 'A rim farther from the axis lets the same hand force produce a larger moment to turn heavy front tyres.') },
          { id: 'p8lv-r3', front: q('Ngoài vô lăng to, bộ phận nào trên xe hiện đại đẩy phụ cùng tay bác tài?', 'Besides a wide wheel, what part on modern buses pushes along with the driver’s hands?'),
            back: q('Bộ trợ lực lái dùng động cơ điện hay dầu ép để đẩy phụ giúp bác tài xoay nhẹ tay hơn.', 'Power steering assist uses an electric motor or pressurized oil to push alongside the driver.') },
          { id: 'p8lv-r4', front: q('Hai con số thật từ nghiên cứu của Tagesson (2014) về vô lăng xe con và xe tải nặng là gì?', 'What are two real figures from Tagesson (2014) on car and heavy-truck steering wheels?'),
            back: q('Vô lăng xe con rộng 35–40 cm, xe tải nặng 45–50 cm; ở xe tải, vô lăng xoay 16–27 độ thì trục ra hộp lái mới xoay 1 độ.', 'Car wheels span 35–40 cm and heavy trucks 45–50 cm; a truck wheel turns 16–27 degrees for 1 degree at the gearbox output.') },
          { id: 'p8lv-r5', front: q('Cần nhớ quy tắc an toàn nào khi lên xe buýt, kể cả lúc xe đang đậu?', 'What safety rule applies on a bus, even when it is parked?'),
            back: q('Không leo lên ghế tài xế, không đụng vô lăng hay cần số; lên xe thì ngồi yên, cài dây an toàn nếu có.', 'Never climb into the driver’s seat or touch the wheel or gear lever; stay seated and buckle up if available.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
