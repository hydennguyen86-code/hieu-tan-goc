/* Lesson: p8-brake-light — Đèn thắng xe máy: sao bóp tay hay đạp chân gì cũng sáng? /
 * Motorbike brake light: why does hand or foot both work?
 * Mở rộng KHTN 8 — Vật lí: Điện (mạch điện kín, mạch hở, hai công tắc chung một đèn thắng).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ dùng phần đã kiểm chứng;
 * các liên kết ngoài không thuộc YouTube được bỏ tiền tố https:// do bộ lọc URL của công cụ):
 * - Quy chuẩn QCVN 14:2024/BGTVT, mục 2.8.6 (thuvienphapluat.vn/TCVN/Giao-thong/QCVN-14-2024-BGTVT-Chat-luong-an-toan-ky-thuat-bao-ve-moi-truong-xe-gan-may-921390.aspx) [trích]:
 *   đèn phanh màu đỏ, sáng khi hệ thống phanh chính hoạt động; ban ngày nhận biết được từ tối thiểu 30 m phía sau,
 *   hoặc độ sáng từ 40 cd tới 260 cd.
 * - NHTSA (nhtsa.gov/interpretations/nht69-147) [trích]:
 *   đèn thắng xe máy phải bật được bằng cả thắng chân lẫn thắng tay.
 * - Xe Máy Xuân Hợp, https://www.youtube.com/watch?v=RHj17Ep-yo8 [đọc trọn lời thoại, tiếng Việt]:
 *   sơ đồ bình ắc quy, công tắc thắng tay, công tắc thắng chân; dây ra của hai công tắc nối chung rồi tới đèn sau.
 * - TA Automotive technology, https://www.youtube.com/watch?v=QMVxWHQk0sA [đọc trọn lời thoại, tiếng Anh]:
 *   đạp thắng thì công tắc đóng, mạch kín, đèn sáng; buông ra thì lò xo đưa công tắc về, mạch hở, đèn tắt.
 * - AN TOÀN: số gọi 115 hoặc 113 (QĐ 1166/QĐ-TTg, đang chuyển tiếp).
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu câu hỏi (c1, c2, p4, p6, a1, a2) và xe mẫu trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-brake-light/lab'].model.draw;
  var path = D.path, rect = D.rect, circle = D.circle, battery = D.battery, sw = D.sw, lamp = D.lamp, bike = D.bike, circuit = D.circuit;

  var INK = '#0f172a', WIRE = '#1d4ed8', BLUE = '#2563eb', SW = '#ea580c',
    LAMP_ON = '#dc2626', LAMP_OFF = '#cbd5e1', BATT = '#e2e8f0', BIKE = '#bae6fd',
    GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|km\/h|m\/s|cd|s|giây|lần|câu|xe|đèn|chặng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|km\/h|m\/s|cd|s|seconds?|times?|cases?|bikes?|lights?)(?![a-z²³])/g, '$1\u00a0$2');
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
    bike(66, 58, true) +
    rect(252, 32, 132, 120, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(318, 104, '?', RED, 40) +
    lab(200, 206, 'sao tay hay chân đều sáng?', 'why hand or foot both light it?', BLUE),
    244
  );

  var figWhy = card(
    rect(14, 14, 372, 142, '#f8fafc', SLATE, 2, 10) +
    circuit(96, 46, true, false, true) +
    lab(200, 190, 'hai nhánh tới một đèn', 'two branches to one lamp', BLUE),
    226
  );

  var figRealNum = card(
    lab(200, 26, 'Hai số thật theo quy chuẩn', 'Two real standard numbers', INK) +
    rect(4, 62, 392, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 86, 'Ban ngày thấy rõ từ 30 m', 'Visible in daylight from 30 m', BLUE) +
    rect(4, 132, 392, 58, '#fff7ed', AMBER, 2, 10) +
    lab(200, 154, 'Độ sáng từ 40 cd tới 260 cd', 'Brightness 40 cd to 260 cd', AMBER),
    208
  );

  var figSummary = card(
    circuit(98, 24, true, false, true) +
    path('M200,136 V266', '#cbd5e1', 2) +
    lab(100, 166, 'hai công tắc', 'two switches', BLUE) +
    lab(300, 166, 'một đèn đỏ', 'one red lamp', AMBER) +
    lab(100, 228, 'buông: tắt', 'release: off', GREEN) +
    lab(300, 228, 'gọi 115, 113', 'call 115, 113', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    '<g transform="translate(3,10) scale(.88)">' + circuit(24, 54, false, true, true) +
    path('M112,48 L124,60 M124,48 L112,60', RED, 2.5) + '</g>' +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'đứt dây tay, chân vẫn sáng?', 'hand cut, foot lights?', BLUE),
    246
  );

  var figC2 = card(
    rect(16, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    lamp(67, 94, 22, false) +
    rect(128, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    lamp(179, 94, 22, false) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'kiểm chứng cách nào chắc?', 'which test is clearest?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    '<g transform="translate(3,10) scale(.88)">' + circuit(24, 54, true, false, true) + '</g>' +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'chuyện nào cùng kiểu mạch?', 'which case shares this wiring?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    bike(60, 62, true) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Phúc nhầm ở đâu?', 'where is Phuc wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    bike(60, 62, true) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'đèn sáng suốt buổi thì sao?', 'light stays on all trip?', AMBER),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#eff6ff', BLUE, 2, 10, ' class="p4-tile"') +
    same(101, 54, '54 km/h', BLUE, 22) +
    rect(206, 14, 186, 64, '#fff7ed', AMBER, 2, 10, ' class="p4-tile"') +
    lab(299, 38, 'trễ 0,2 giây', '0.2 s delay', AMBER) +
    rect(8, 88, 186, 64, '#f0fdf4', GREEN, 2, 10, ' class="p4-tile"') +
    lab(101, 112, 'xe chạy đều', 'steady speed', GREEN) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 130, '?', RED, 30) +
    lab(200, 198, 'xe sau chạy mấy mét?', 'how many metres travelled?', RED),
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
      ['A', '10', '25'],
      ['B', '180', '120'],
      ['C', '20', '110'],
      ['D', '30', '400']
    ];
    var s = lab(46, 28, 'Loại', 'Type', INK) +
      lab(168, 28, 'Lên (ms)', 'Rise (ms)', BLUE) +
      lab(320, 28, 'Sáng (cd)', 'Bright (cd)', GREEN) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 68 * i;
      s += rect(4, y0, 392, 64, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-type="' + r[0] + '" data-ms="' + r[1] + '" data-cd="' + r[2] + '"') +
        same(46, y0 + 40, r[0], INK) +
        same(170, y0 + 40, r[1], INK) +
        same(318, y0 + 40, r[2], INK);
    });
    return card(s + lab(200, 364, 'hãng xe chọn loại nào?', 'which lamp type fits?', BLUE), 404);
  })();

  var figA1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    bike(60, 68, true) +
    path('M64,34 L58,48 M96,34 L90,48 M128,34 L122,48 M160,34 L154,48', BLUE, 2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    sw(44, 96, 46, false) + same(67, 138, 'X', INK, 22) +
    rect(128, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    sw(156, 96, 46, false) + same(179, 138, 'Y', INK, 22) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so công tắc X và Y sao?', 'compare switch X vs Y?', BLUE),
    246
  );

  var figA3 = card(
    /* Không vẽ trẻ em lái xe hay đứng giữa đường; màu trung tính */
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    circle(56, 112, 14, '#e2e8f0', LINE, 2.2) +
    circle(120, 112, 14, '#e2e8f0', LINE, 2.2) +
    rect(46, 84, 84, 24, '#cbd5e1', LINE, 1.8, 6) +
    circle(184, 96, 14, '#cbd5e1', LINE, 2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    246
  );

  var altWhy = q('Sơ đồ mạch đèn thắng: bình ắc quy nối qua hai nhánh công tắc màu cam riêng rồi nhập lại tới một đèn thắng tròn đỏ.',
    'Brake-light circuit: battery feeds two separate orange switch branches that rejoin before one red circular brake light.');
  var altReal = q('Hai khung số thật theo quy chuẩn Việt Nam: ban ngày nhận ra đèn từ 30 m phía sau; độ sáng từ 40 cd tới 260 cd.',
    'Two real Vietnamese standard facts: visible in daylight from 30 m behind; brightness between 40 cd and 260 cd.');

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
    id: 'p8-brake-light',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng về Điện: sao đèn thắng nhiều xe máy bóp tay hay đạp chân đều sáng?',
      'Electricity extension: why does a motorbike brake light shine from either hand or foot?'),
    terms: [
      q('mạch điện kín', 'closed circuit'),
      q('mạch hở', 'open circuit'),
      q('công tắc', 'switch'),
      q('nguồn điện', 'power source'),
      q('dòng điện', 'electric current'),
      q('bình ắc quy', 'battery'),
      q('dây dẫn', 'wire'),
      q('tác dụng phát sáng', 'light effect')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Xe Máy Xuân Hợp', verified: '2027-01-01',
        title: q('Sơ đồ mạch điện đèn thắng xe máy', 'Motorbike brake light circuit diagram (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=RHj17Ep-yo8' },
      { kind: 'video', lang: 'en', source: 'TA Automotive technology', verified: '2027-01-01',
        title: q('Công tắc đèn thắng hoạt động ra sao? (tiếng Anh)', 'How a pressure-type brake light switch works'),
        url: 'https://www.youtube.com/watch?v=QMVxWHQk0sA' }
    ],
    steps: {
      hook: {
        scenario: q('Con ngồi sau xe máy của mẹ, chờ đèn đỏ. Xe trước vừa chậm lại thì đèn đỏ sau đuôi sáng lên. Về tới nhà, con để ý mẹ bóp thắng tay, đèn sáng. Mẹ buông tay, chỉ đạp thắng chân, đèn cũng sáng. Có một cái đèn mà hai chỗ khác nhau đều bật được.',
          'You sit behind Mum on her motorbike at a red light; the bike ahead slows and its rear red light glows. At home you notice squeezing the hand brake lights it, and releasing it to press the foot brake lights the same lamp too.'),
        prompt: q('Vì sao trên nhiều xe máy chỉ có một đèn thắng mà bóp thắng tay hay đạp thắng chân đèn đều sáng?',
          'Why does one brake light on many motorbikes light up from either the hand brake or the foot brake?'),
        figure: { svg: figHook, alt: q('Xe máy màu xanh nhạt có đèn thắng tròn đỏ sáng sau đuôi cạnh khung dấu hỏi.', 'Light-blue motorbike with a lit red rear brake light beside a question mark.') },
        options: [
          { text: q('Vì hai thắng nối vào một sợi dây dài duy nhất nên phải thắng cả hai đèn mới sáng', 'Because both brakes sit on one single loop so both must be pressed to light the lamp') },
          { text: q('Vì hai công tắc ở tay và chân nằm trên hai nhánh riêng rồi nhập lại tới đèn', 'Because hand and foot switches sit on separate branches feeding the lamp') },
          { text: q('Vì tay thắng và chân thắng tự tạo ra điện riêng nên không cần nối tới bình ắc quy', 'Because the hand and foot brakes generate their own electricity without the battery') }
        ],
        answer: 1,
        reveal: q('Trên nhiều xe máy, công tắc thắng tay và công tắc thắng chân nằm trên hai đường dây riêng rồi nhập lại trước đèn. Đóng công tắc nào cũng làm mạch điện kín nên đèn sáng.',
          'On many motorbikes, the hand and foot switches sit on separate wire paths that merge before the lamp. Closing either switch completes the circuit and lights the lamp.')
      },
      explore: {
        intro: q('Xe mẫu giả sử ở trò 1 đã mở chìa khoá, chưa ai thắng, đèn thắng đang tắt. Đoán trước rồi mới xem kết quả. Mỗi câu chỉ tính lần đầu.',
          'The assumed motorbike in game 1 has the key ON, nobody braking, light OFF. Guess first, then see the result. Only your first guess counts.'),
        widget: 'p8-brake-light/lab',
        tasks: [
          { id: 'p8dv-t1', auto: true, text: q('Mở Đèn thắng ra sao? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does the brake light do? Get 4 cases right on the first guess.') },
          { id: 'p8dv-t2', auto: true, text: q('Mở Bộ phận nào đây? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which part is this? Get 4 cases right on the first guess.') },
          { id: 'p8dv-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, chuyện nào làm đèn tắt, sáng rồi tắt, hay sáng hoài?', 'Answer for yourself, then tick: in game 1, which cases keep it off, light then off, or lit nonstop?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Hai công tắc, một đèn thắng', 'Two switches, one brake light'),
            items: [
              { svg: figWhy, alt: altWhy,
                text: q('Đèn cần **mạch điện kín**: **dòng điện** từ **bình ắc quy** qua **dây dẫn** và **công tắc** tới đèn.', 'The lamp needs a **closed circuit**: **electric current** runs from the **battery** via **wire** and **switch** to it.') },
              { svg: figWhy, alt: altWhy,
                text: q('Nhiều xe máy có hai công tắc nhỏ ở tay thắng và cần thắng chân trên hai đường riêng.', 'Many motorbikes place two small switches at the hand lever and foot pedal on separate paths.') },
              { svg: figWhy, alt: altWhy,
                text: q('Hai đường nhập lại trước đèn: bóp tay hay đạp chân đều kín mạch, đèn sáng nhờ **tác dụng phát sáng**.', 'Both paths merge before the lamp: squeezing or pressing closes the loop via the **light effect**.') },
              { svg: figWhy, alt: altWhy,
                text: q('Buông thắng, lò xo trả công tắc về chỗ cũ làm **mạch hở**, đèn tắt ngay.', 'Releasing lets a spring open the switch, creating an **open circuit** so the light turns off.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Xe có hai bóng đèn thắng, mỗi thắng lo một bóng? Không: nhiều xe chỉ có một đèn thắng, hai công tắc cùng dẫn tới nó.', 'Two brake bulbs, one per brake? No: many motorbikes have one brake light fed by both switches.') },
          {
            type: 'check',
            question: mc('p8dv-c1', 'explain',
              q('Giả sử một sợi dây ở công tắc thắng tay bị đứt: bóp tay thì đèn không sáng, mà đạp chân đèn vẫn sáng. Vì sao?',
                'Suppose one wire at the hand-brake switch breaks: squeezing the hand lever leaves the light off, yet pressing the foot pedal still lights it. Why?'),
              [
                [q('Vì chân người lái đạp mạnh hơn tay bóp nên đẩy được nhiều điện qua đèn hơn', 'Because a rider’s foot pushes harder than a hand, forcing more electricity through the lamp'),
                  q('Đèn sáng là nhờ lực đạp mạnh hay nhờ mạch điện từ bình ắc quy có khép kín không?', 'Does foot force push electricity, or does lighting depend on having a closed loop from the battery?')],
                [q('Vì đường dây qua công tắc thắng chân là nhánh riêng nên vẫn còn liền mạch tới đèn', 'Because the wire through the foot-brake switch is on its own separate branch to the lamp'),
                  q('Nhánh thắng chân đi riêng nên dù nhánh tay đứt, đạp chân vẫn khép kín mạch tới đèn thắng.', 'Because the foot switch is on its own branch, pressing it still closes a complete loop to the lamp.'), true],
                [q('Vì mỗi lần xe máy rung lên thì dòng điện tự nhảy qua khoảng trống chỗ dây bị đứt', 'Because whenever the motorbike vibrates, electric current jumps across the gap in the cut wire'),
                  q('Nếu điện nhảy qua chỗ dây đứt được thì sao bóp thắng tay đèn vẫn không sáng?', 'If current jumped the broken wire, why did squeezing the hand brake leave the lamp off?')],
                [q('Vì cần thắng chân tự tạo ra nguồn điện riêng nên không cần bình ắc quy của xe', 'Because the foot-brake pedal generates its own electricity without needing the bike’s battery'),
                  q('Đèn thắng trên xe máy lấy điện từ nguồn điện nào?', 'Which power source supplies electricity to a motorbike’s brake light?')]
              ],
              q('Công tắc thắng tay và công tắc thắng chân nằm trên hai đường dây riêng; dây ở nhánh tay đứt không làm hở nhánh chân, nên đạp chân mạch vẫn kín và đèn sáng.',
                'The hand and foot switches sit on separate paths; a break on the hand branch leaves the foot branch intact, so pressing the foot brake still completes the circuit.'),
              { svg: figC1, alt: q('Sơ đồ mạch hai công tắc: nhánh trên có dấu chéo đứt dây, nhánh dưới đóng kín và đèn đỏ sáng cạnh dấu hỏi.', 'Two-switch circuit: top branch has a break mark, bottom branch is closed with red lamp lit beside a question mark.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật theo quy chuẩn Việt Nam', 'Two real numbers from Vietnam’s standard'),
            items: [
              { svg: figRealNum, alt: altReal,
                text: q('Đèn thắng phải màu đỏ, ban ngày đứng cách ít nhất 30 m phía sau vẫn nhận ra.', 'Brake lights must be red and recognisable in daylight from at least 30 m behind.') },
              { svg: figRealNum, alt: altReal,
                text: q('Đo bằng máy, độ sáng đèn thắng phải đạt từ 40 cd tới 260 cd (cd là đơn vị độ sáng).', 'Measured by meter, brightness must sit between 40 cd and 260 cd (cd measures luminous intensity).') },
              { svg: figWhy, alt: altWhy,
                text: q('**Nguồn điện** là bình ắc quy giúp đèn sáng rõ ngay khi một công tắc đóng.', 'The battery **power source** keeps the light bright as soon as either switch closes.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Người lái phải bấm nút riêng thì đèn thắng mới sáng? Không: cứ bóp hoặc đạp thắng là công tắc tự đóng.', 'Must riders press a separate button for the brake light? No: braking closes the switch automatically.') },
          {
            type: 'check',
            question: mc('p8dv-c2', 'real-world',
              q('Giả sử kĩ sư muốn kiểm xem có đúng đèn LED sáng lên mau hơn bóng dây tóc không. Cách kiểm nào chắc nhất?',
                'Suppose an engineer wants to test whether an LED lights up faster than a filament bulb. Which test is clearest?'),
              [
                [q('Trong xưởng, nối chung hai đèn vào một công tắc, cùng bình ắc quy, quay phim thật chậm 10 lần rồi so', 'Wire both lamps to one switch and battery, film 10 slow-motion trials, and compare them'),
                  q('Cùng một công tắc, cùng bình ắc quy và quay phim chậm lặp lại 10 lần giúp so tốc độ sáng rất chắc.', 'Sharing one switch and battery while filming 10 slow-motion trials isolates lamp response cleanly.'), true],
                [q('Quay phim đèn LED trên một chiếc xe hôm nay, rồi hôm sau quay bóng dây tóc trên một chiếc xe khác', 'Film an LED on one motorbike today, then film a filament bulb on a different motorbike tomorrow'),
                  q('Hai xe khác bình ắc quy, khác công tắc và ánh sáng khác hôm thì có so công bằng được không?', 'Different bikes, batteries, switches, and lighting—can that give a fair comparison?')],
                [q('Trong xưởng, chỉ lắp riêng chiếc đèn LED vào bình ắc quy rồi quay phim thật chậm, lặp lại cho đủ đúng 10 lần', 'In a lab, connect only the LED to a battery and film it in slow motion for 10 trials'),
                  q('Không quay đối chứng bóng dây tóc trong cùng điều kiện thì lấy gì so xem cái nào mau hơn?', 'Without filming the filament bulb under the same setup, what can you compare against?')],
                [q('Ra cửa hàng phụ tùng hỏi người bán đèn xem loại đèn LED hay bóng dây tóc sáng lên nhanh hơn', 'Visit a parts shop and ask the seller whether an LED or a filament bulb lights up faster'),
                  q('Lời kể ở tiệm phụ tùng có thay được phép đo quay phim chậm trực tiếp trong xưởng không?', 'Can a shopkeeper’s opinion replace direct slow-motion measurements in a workshop?')]
              ],
              q('Trong xưởng, nối cả hai đèn vào cùng một công tắc và cùng bình ắc quy, quay phim thật chậm khi đóng công tắc lặp lại 10 lần rồi so thời gian sáng lên.',
                'In a lab, wire both lamps to one switch and battery, film 10 slow-motion switch closures, and compare how fast each reaches full brightness.'),
              { svg: figC2, alt: q('Hai đèn giống nhau trong hai khung, cạnh đó là dấu hỏi.', 'Two matching lamps in two frames beside a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không tháo dây, không đụng bình ắc quy của xe. Gặp tai nạn: đứng trên lề, la to gọi người lớn, gọi 115 hoặc 113.',
            'Never pull wires or touch a bike battery. Accident: stand on the kerb, shout for adults, call 115 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: hai công tắc riêng dẫn tới một đèn thắng đỏ, buông thì mạch hở; gặp tai nạn gọi 115 hoặc 113.', 'Summary: two separate switches feed one red brake light, releasing opens it; accidents call 115 or 113.') },
        keyPoints: [
          { svg: figWhy, alt: altWhy, text: q('Đèn thắng sáng khi mạch điện từ bình ắc quy kín.', 'The brake light shines when the battery circuit is closed.') },
          { svg: figWhy, alt: altWhy, text: q('Hai công tắc tay và chân nằm trên hai nhánh riêng.', 'Hand and foot brake switches sit on two separate branches.') },
          { svg: figWhy, alt: altWhy, text: q('Buông thắng thì lò xo mở công tắc, mạch hở, đèn tắt.', 'Releasing lets a spring open the switch and turn it off.') },
          { svg: figRealNum, alt: altReal, text: q('Đèn đỏ thấy từ 30 m ban ngày, sáng 40 tới 260 cd.', 'Red light visible from 30 m in daylight, 40 to 260 cd.') },
          { svg: figA3, alt: q('An toàn: không đụng bình ắc quy xe; gặp tai nạn gọi 115 hoặc 113.', 'Safety: never touch bike batteries; accidents call 115 or 113.'), text: q('Không đụng bình ắc quy; gặp tai nạn gọi 115 hoặc 113.', 'Never touch bike batteries; accidents call 115 or 113.') }
        ],
        links: [
          { lesson: 'p8-circuits', note: q('Nối bài Mạch điện: mạch điện kín, mạch hở và vai trò công tắc.', 'Links to Electric Circuits: closed circuits, open circuits, and switches.') },
          { lesson: 'p8-current-effects', note: q('Nối bài Tác dụng của dòng điện: tác dụng phát sáng ở đèn thắng.', 'Links to Effects of Current: the light effect in a brake lamp.') }
        ]
      },
      practice: {
        questions: [
          mc('p8dv-p1', 'connect',
            q('Nối bài Mạch điện: nhiều công tắc, đóng cái nào cũng đủ kín mạch tới một thiết bị. Chuyện nào cũng cùng kiểu đó?',
              'Link to Electric Circuits: multiple switches where closing any one completes the circuit to one device. Which case matches?'),
            [
              [q('Xe buýt có nhiều nút xin xuống dọc lối đi, hành khách bấm nút nào thì chuông bác tài cũng reo', 'A bus has many stop buttons along the aisle; pressing any single button rings the driver’s bell'),
                q('Mỗi nút bấm nằm trên một nhánh riêng dẫn tới cùng một chuông, bấm nút nào mạch cũng kín.', 'Each stop button sits on its own branch to one bell, so pressing any one closes the loop.'), true],
              [q('Đèn học trên bàn phải cắm phích điện vô ổ rồi bật thêm công tắc trên thân đèn thì bóng mới sáng', 'A desk lamp must be plugged into the wall and then have its body switch turned on to light'),
                q('Ở đèn bàn, chỉ đóng một chỗ đã sáng chưa hay bắt buộc cả hai chỗ cùng nối kín?', 'With the desk lamp, does closing just one point light it, or must both be connected?')],
              [q('Một công tắc duy nhất gắn trên tường phòng khách bật lên là cả ba bóng đèn trần cùng sáng một lượt', 'One single wall switch in a living room turns on all three ceiling bulbs at the same time'),
                q('Đó là một công tắc điều khiển ba đèn, ngược với nhiều công tắc cùng điều khiển một thiết bị mà?', 'That is one switch controlling three lamps—the opposite of many switches controlling one device.')],
              [q('Chiếc đèn pin cầm tay phải lắp đủ cả hai viên pin mới vào đúng chiều rồi gạt nút thì đèn mới sáng', 'A handheld torch needs both fresh batteries fitted the right way plus the switch slid on to light'),
                q('Đèn pin có nhiều công tắc đóng cái nào cũng sáng không, hay chỉ cần đủ nguồn điện?', 'Does the torch have several switches that each work alone, or just two batteries supplying power?')]
            ],
            q('Trên xe buýt, nhiều nút xin xuống nằm trên các nhánh riêng cùng dẫn tới chuông; hành khách bấm nút nào cũng làm kín mạch cho chuông reo, y như hai công tắc đèn thắng.',
              'On a bus, multiple stop buttons sit on separate branches feeding one bell; pressing any button completes the loop, just like motorbike brake switches.'),
            { svg: figP1, alt: q('Sơ đồ mạch có hai công tắc riêng cùng dẫn tới một đèn đỏ đang sáng cạnh dấu hỏi.', 'Circuit diagram with two separate switches leading to one lit red lamp beside a question mark.') }),
          mc('p8dv-p2', 'find-error',
            q('Bạn Phúc nói: “Đèn thắng xe máy sáng là nhờ má thắng cọ vô bánh xe sinh ra điện.” Bạn Phúc nhầm ở đâu?',
              'Phuc says: “A motorbike brake light shines because brake pads rubbing the wheel make electricity.” Where is Phuc wrong?'),
            [
              [q('Nhầm vì điện cho đèn thắng lấy từ đèn pha phía trước, hễ đèn pha tắt thì đèn thắng cũng tắt theo', 'Wrong because the brake light gets its electricity from the headlamp, so it goes off whenever the headlamp is off'),
                q('Đèn pha là nơi cấp điện hay cũng là thứ cần được cấp điện?', 'Does a headlamp supply electricity, or does it need to be supplied too?')],
              [q('Nhầm vì đèn thắng xe máy thật ra chỉ là miếng nhựa đỏ phản quang chứ không có bóng đèn nào', 'Wrong because a motorbike brake light is only a red reflector with no real lamp inside'),
                q('Nếu chỉ là miếng nhựa phản quang thì sao ban đêm nó sáng lên đúng lúc bóp thắng?', 'If it were only a reflector, why would it light up at night exactly when the brake is squeezed?')],
              [q('Nhầm vì điện lấy từ bình ắc quy; xe đứng yên, bánh không quay mà bóp thắng thì đèn vẫn sáng', 'Wrong: power comes from the battery; even when the bike stands still, braking still lights it'),
                q('Xe đứng yên bánh không hề quay mà bóp thắng đèn vẫn sáng, chứng tỏ điện lấy từ bình ắc quy.', 'Even when the bike stands still and nothing rubs a spinning wheel, braking still lights the lamp from the battery.'), true],
              [q('Nhầm vì khi bóp thắng tay thì dòng điện chỉ chạy từ bánh trước chứ không chạy từ bánh sau', 'Wrong because squeezing the hand brake sends electricity only from the front wheel, not the rear wheel'),
                q('Đổi bánh sau thành bánh trước thì ý của bạn Phúc có khác đi không?', 'Does swapping the rear wheel for the front one change what Phuc claimed?')]
            ],
            q('Điện cho đèn thắng lấy từ bình ắc quy; xe đang đứng yên, bánh không quay nhưng mở chìa khoá và bóp thắng thì đèn vẫn sáng.',
              'The brake light runs on the battery; even with the bike standing still and wheels stopped, turning the key on and braking still lights it.'),
            { svg: figP2, alt: q('Xe máy màu xanh nhạt có đèn đỏ sau đuôi đang sáng, cạnh đó là dấu hỏi.', 'Light-blue motorbike with its rear red light on, beside a question mark.') }),
          mc('p8dv-p3', 'what-if',
            q('Giả sử công tắc thắng chân bị kẹt ở chỗ đóng nên đèn thắng sáng suốt buổi chạy xe. Chuyện gì dễ xảy ra trên đường?',
              'Suppose the foot-brake switch gets stuck closed so the brake light stays lit for the whole ride. What is likely to happen on the road?'),
            [
              [q('Bình ắc quy được nạp đầy hơn vì mạch đèn kín suốt buổi nên lúc nào cũng có dòng điện chạy qua bình', 'The battery charges up more because the lamp circuit stays closed and current keeps flowing through it'),
                q('Đèn sáng thì đang dùng điện của bình hay đang nạp điện cho bình?', 'Is a lit lamp using the battery’s energy or charging the battery?')],
              [q('Má thắng mòn mau hơn vì đèn sáng nghĩa là má thắng đang ép vô bánh suốt buổi', 'The brake pads wear out faster because a lit lamp means they are pressing on the wheel all trip'),
                q('Ở đây thứ bị kẹt là công tắc điện hay má thắng?', 'Which part is stuck here: the electric switch or the brake pads?')],
              [q('Xe chạy sau sẽ luôn nhìn rõ hơn nhiều nên giữ khoảng cách xa và an toàn hơn hẳn lúc bình thường', 'Riders behind see the bike much better and therefore stay farther back and safer than usual'),
                q('Khi đèn cứ sáng hoài suốt chặng đường, tới lúc xe trước thắng gấp thật thì có gì đổi màu báo hiệu không?', 'If the light is already on the whole time, does anything change when the rider actually brakes hard?')],
              [q('Người chạy sau không biết lúc nào xe này thắng thật để giảm tốc kịp, nên rất dễ tông vô đuôi xe', 'Riders behind cannot tell when the bike truly brakes to slow down in time, risking a rear-end crash'),
                q('Đèn sáng hoài làm mất tín hiệu báo thắng thật, người chạy sau khó trở tay kịp khi xe giảm tốc.', 'A nonstop brake light removes the braking cue, leaving riders behind unable to react in time.'), true]
            ],
            q('Khi đèn thắng sáng suốt buổi, người chạy phía sau không nhận ra lúc xe này thắng thật để giảm tốc kịp, nên dễ xảy ra va chạm từ phía sau.',
              'When the brake light stays on nonstop, riders behind cannot tell when the bike actually brakes, raising the risk of a rear-end collision.'),
            { svg: figP3, alt: q('Xe máy có đèn thắng đỏ sáng liên tục cạnh khung dấu hỏi.', 'Motorbike with rear red brake light lit continuously beside a question mark.') }),
          {
            id: 'p8dv-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một bóng đèn thắng kiểu cũ sáng lên trễ hơn đèn kiểu mới 0,2 giây. Xe phía sau chạy đều 54 km/h. Trong 0,2 giây đó xe chạy được mấy mét?',
              'Suppose an older brake bulb lights up 0.2 s later than a newer lamp. A following bike moves steadily at 54 km/h. How many metres does it travel in 0.2 s?'),
            figure: { svg: figP4, alt: q('Ba ô dữ kiện: tốc độ 54 km/h; trễ 0,2 giây; xe chạy đều; cùng ô dấu hỏi số mét.', 'Three data tiles: speed 54 km/h; 0.2 s delay; steady speed; plus a question mark for metres.') },
            answer: 3, tolerance: 0, unit: q('m', 'm'),
            commonErrors: [
              { value: 10.8, feedback: q('Tốc độ của con đang tính theo km/h hay m/s? Đề hỏi mét thì cần đơn vị nào?', 'Is your speed in km/h or m/s? Which unit fits an answer in metres?') },
              { value: 15, feedback: q('Con đang tính cho khoảng thời gian bao lâu? Đề hỏi trong bao lâu?', 'What length of time did you work out? What time does the question ask about?') },
              { value: 75, feedback: q('Muốn tìm quãng đường từ tốc độ và thời gian thì nhân hay chia?', 'To get distance from speed and time, do you multiply or divide?') }
            ],
            wrongFeedback: q('Trong một giây xe chạy được mấy mét? Khoảng trễ dài hơn hay ngắn hơn một giây?', 'How many metres does it travel in one second? Is the delay longer or shorter than that?'),
            hint: q('Một giờ xe chạy bao nhiêu mét, và một giờ có bao nhiêu giây?', 'How many metres does it travel in one hour, and how many seconds are in an hour?'),
            explain: q('Đổi tốc độ: 54 km/h = 54 : 3,6 = 15 m/s. Quãng đường xe chạy trong 0,2 giây: 15 × 0,2 = 3 m.',
              'Convert speed: 54 km/h = 54 / 3.6 = 15 m/s. Distance covered in 0.2 s: 15 × 0.2 = 3 m.')
          },
          {
            id: 'p8dv-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng diễn ra khi người lái bóp tay thắng làm sáng đèn báo cho xe sau theo đúng thứ tự.',
              'Put these 5 stages from squeezing the hand brake to warning the rider behind in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Người lái bóp tay thắng', 'The rider squeezes the hand brake') },
              { text: q('Công tắc ở tay thắng đóng lại', 'The hand-brake switch closes') },
              { text: q('Mạch kín, có dòng điện chạy qua đèn', 'The circuit closes and current flows') },
              { text: q('Đèn đỏ sáng lên', 'The red light turns on') },
              { text: q('Người chạy sau thấy và giảm tốc độ', 'The rider behind sees it and slows') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Người lái bóp tay thắng, công tắc đóng lại, mạch kín có dòng điện chạy qua đèn, đèn đỏ sáng lên, rồi người chạy sau thấy và giảm tốc độ.',
              'The rider squeezes the brake, the switch closes, current flows in the closed circuit, the red lamp lights up, and the rider behind slows down.')
          },
          mc('p8dv-p6', 'real-world',
            q('Bảng bốn loại đèn thắng giả sử (10 tới 180 phần nghìn giây, 25 tới 400 cd): hãng xe cần lên sáng không quá 50 phần nghìn giây và sáng 40 tới 260 cd. Chọn loại nào?',
              'Four supposed brake lamps (10 to 180 ms, 25 to 400 cd): bike maker needs rise time at most 50 ms and brightness 40 to 260 cd. Which type?'),
            [
              [q('Loại A, vì sáng lên nhanh nhất chỉ mất 10 phần nghìn giây', 'Type A, because 10 ms is the fastest rise time of all'),
                q('Loại A sáng lên rất nhanh (10 ms), nhưng độ sáng 25 cd có nằm trong khoảng 40 tới 260 cd không?', 'Type A lights fast at 10 ms, yet does 25 cd fall inside the 40 to 260 cd range?')],
              [q('Loại B, vì độ sáng 120 cd nằm đẹp giữa khoảng 40 tới 260 cd', 'Type B, because 120 cd sits cleanly inside 40 to 260 cd'),
                q('Loại B đạt độ sáng 120 cd, nhưng lên sáng 180 ms có nằm trong mức tối đa 50 ms không?', 'Type B passes brightness at 120 cd, yet is 180 ms within the 50 ms limit?')],
              [q('Loại C, vì 20 phần nghìn giây và 110 cd đều đạt cả hai chuẩn', 'Type C, as 20 ms rise time and 110 cd pass both limits'),
                q('Loại C đạt cả hai chuẩn: 20 phần nghìn giây là không quá 50, và 110 cd nằm trong khoảng 40 tới 260 cd.', 'Type C meets both rules: 20 ms is within 50 ms, and 110 cd sits between 40 and 260 cd.'), true],
              [q('Loại D, vì lên sáng 30 phần nghìn giây và sáng nhất bảng 400 cd', 'Type D, with 30 ms rise time and the brightest 400 cd'),
                q('Loại D đạt thời gian 30 ms, nhưng 400 cd có vượt quá mức tối đa 260 cd làm chói mắt xe sau không?', 'Type D passes 30 ms, yet does 400 cd exceed the 260 cd ceiling and dazzle riders behind?')]
            ],
            q('Loại A quá tối, chỉ 25 cd; loại B quá trễ, tới 180 phần nghìn giây; loại D quá chói, tới 400 cd. Chỉ loại C (20 phần nghìn giây; 110 cd) đạt cả hai chuẩn.', 'Type A is too dim at 25 cd; type B too slow at 180 ms; type D too bright at 400 cd. Only type C (20 ms; 110 cd) meets both rules.'),
            { svg: figP6, alt: q('Bảng bốn loại đèn thắng giả sử A, B, C, D với cột thời gian lên sáng (ms) và cột độ sáng (cd).', 'Table of four supposed brake lamps A, B, C, D listing rise time (ms) and brightness (cd).') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử ở tiệm sửa xe của thợ, cùng một tình huống khi con ngồi sau xe người lớn.',
          'Two supposed repair-shop cases handled by a mechanic, plus one situation riding as a passenger.'),
        questions: [
          mc('p8dv-a1', 'real-world',
            q('Giả sử một chiếc xe cứ đi mưa về là đèn thắng sáng hoài dù không ai thắng, hong khô một buổi thì hết. Nghi gì và thợ kiểm sao?',
              'Suppose a motorbike’s brake light stays lit nonstop after rain even with nobody braking, then fixes itself once dried. Suspect what and how should a mechanic check?'),
            [
              [q('Nghi bóng đèn sau bị cháy đứt dây tóc; thợ thay bóng mới ngay mà không kiểm tra hai công tắc thắng', 'Suspect the rear bulb burned out; the mechanic swaps in a new bulb without checking either switch'),
                q('Bóng bị cháy thì đèn phải tắt chứ sao lại sáng hoài sau khi đi mưa?', 'A burned-out bulb stays off—why would the lamp stay lit nonstop right after rain?')],
              [q('Nghi nước mưa lọt vô một công tắc nối tắt hai đầu; thợ rút dây từng công tắc lúc đèn sáng, rút cái nào tắt là nó hư', 'Suspect rainwater bridged a switch; unplug each switch while lit—the one turning it off is faulty'),
                q('Rút từng công tắc lúc đèn sáng hoài để khoanh đúng cái bị nước nối tắt, rồi hong khô thử lại là chuẩn.', 'Unplugging one switch at a time while lit pinpoints the water-bridged switch cleanly before drying and retesting.'), true],
              [q('Nghi bình ắc quy yếu đi sau khi dính mưa; thợ sạc đầy bình rồi giao xe lại liền, không coi tới công tắc thắng nào', 'Suspect the battery weakened in rain; the mechanic charges it fully and returns the bike without checking any brake switch'),
                q('Bình yếu thì đèn mờ hoặc tắt chứ có làm đèn tự bật sáng hoài khi không ai thắng không?', 'A weak battery dims or shuts off lights—could it force a brake light to stay lit nonstop?')],
              [q('Nghi chụp đèn đọng nước nên nhìn như đang sáng; thợ lau khô chụp đèn rồi giao xe, không thử lại', 'Suspect water on the lamp cover makes it look lit; the mechanic wipes it dry and returns the bike untested'),
                q('Nước đọng trên chụp đèn có tự phát ra ánh sáng đỏ được không?', 'Can water on a lamp cover give out red light by itself?')]
            ],
            q('Nghi nước mưa lọt vô một công tắc làm nối tắt hai đầu của nó. Thợ rút dây từng công tắc lúc đèn đang sáng hoài: rút cái nào mà đèn tắt thì chính cái đó hư, rồi hong khô thử lại.',
              'Suspect rainwater entered a switch and bridged its contacts. The mechanic unplugs one switch at a time while lit—whichever turns the light off is the faulty one—then dries and retests it.'),
            { svg: figA1, alt: q('Xe máy dưới mưa có đèn thắng đỏ sáng liên tục cạnh khung dấu hỏi.', 'Motorbike in rain with red brake light lit continuously beside a question mark.') }),
          mc('p8dv-a2', 'real-world',
            q('Giả sử thợ muốn biết công tắc loại X hay loại Y làm đèn sáng sớm hơn khi tay thắng mới bóp nhẹ. So sao cho công bằng?',
              'Suppose a mechanic wants to test whether switch X or switch Y lights the brake lamp earlier on a light squeeze. How compare fairly?'),
            [
              [q('Lắp công tắc X lên xe tay ga mới và lắp công tắc Y lên xe số cũ rồi bấm thử mỗi xe đúng 1 lần', 'Fit switch X on a new scooter and switch Y on an old geared bike, then test each 1 time'),
                q('Khác loại xe, khác tay thắng và chỉ thử 1 lần thì làm sao biết sự khác nhau là do công tắc?', 'Different bikes, levers, and 1 trial mix variables—how can you isolate the switch?')],
              [q('Chỉ lắp công tắc loại X lên một tay thắng rồi đo xem nhích mấy mm thì đèn sáng, lặp lại 10 lần', 'Fit only switch X on one brake lever and measure how many mm of travel lights it across 10 trials'),
                q('Không đo đối chứng công tắc Y trên đúng tay thắng đó thì lấy gì so sánh loại nào sớm hơn?', 'Without measuring switch Y on the exact same lever, what can you compare against?')],
              [q('Cầm hai công tắc X và Y bằng tay trên bàn rồi nhìn xem cái nào có vỏ ngoài nhỏ gọn hơn thì chọn', 'Hold switches X and Y on a bench and pick whichever one has a smaller outer casing'),
                q('Nhìn kích thước vỏ ngoài có đo được tay thắng nhích mấy mm thì công tắc đóng mạch không?', 'Does casing size tell you how many mm of lever travel closes the switch?')],
              [q('Lắp lần lượt lên cùng tay thắng, cùng đèn, cùng bình ắc quy, đo tay nhích mấy mm đèn sáng, mỗi loại 10 lần', 'Fit each in turn on the same lever, lamp, and battery; measure mm of squeeze to light it, 10 times each'),
                q('Giữ cùng tay thắng, đèn, bình ắc quy và đo 10 lần cho mỗi loại X và Y giúp so sánh rất công bằng.', 'Using the same lever, lamp, and battery across 10 measured trials for both X and Y is a fair test.'), true]
            ],
            q('Thợ lắp lần lượt công tắc X và Y lên cùng một tay thắng, cùng đèn, cùng bình ắc quy, đo tay thắng nhích mấy mm thì đèn sáng, lặp lại mỗi loại 10 lần.',
              'Fit switch X and switch Y in turn on the same lever, lamp, and battery, measuring how many mm of squeeze lights the lamp across 10 trials each.'),
            { svg: figA2, alt: q('Hai khung so sánh công tắc X và công tắc Y cạnh khung dấu hỏi.', 'Two comparison frames for switch X and switch Y beside a question mark.') }),
          {
            id: 'p8dv-a3', type: 'open', kind: 'explain',
            prompt: q('Con ngồi sau xe người lớn, thấy đèn thắng xe trước sáng mà người lái đang mải nhìn tiệm bên đường. Con nói gì và làm gì?',
              'You ride behind an adult and see the brake light ahead glow while your driver is looking at a roadside shop. What do you say and do?'),
            figure: { svg: figA3, alt: q('Khung trung tính vẽ hình xe đơn giản và vòng tròn đèn phía trước cạnh dấu hỏi.', 'Neutral frame with a simple vehicle shape and front light circle beside a question mark.') },
            points: [
              q('Nói to, rõ ngay: “Xe trước đang thắng kìa!”', 'Speak up loudly and clearly: “The bike ahead is braking!”'),
              q('Ngồi yên, vịn chắc vào chỗ bám của xe.', 'Sit still and hold on firmly.'),
              q('Không chụp tay lái, không đập mạnh hay giật người lái.', 'Never grab the handlebars or hit or yank the driver.')
            ],
            model: q('Mẹ ơi, xe trước đang thắng kìa! Con ngồi yên, hai tay vịn chắc và nhắc to, rõ để mẹ nhìn thẳng về phía trước xử lí kịp, nhất định không chụp tay lái hay đập mạnh vô vai làm mẹ giật mình mất lái.',
              'Mum, the bike ahead is braking! I sit still, hold on firmly, and call out loudly and clearly so she looks straight ahead in time—never grabbing the handlebars or hitting her shoulder and startling her.'),
            explain: q('Câu trả lời tốt nhắc to, rõ “xe trước đang thắng kìa”, ngồi yên vịn chắc, và không chụp tay lái hay đập mạnh làm người lái giật mình.',
              'A strong answer calls out clearly that the bike ahead is braking, stays seated holding on, and never grabs the handlebars or hits the driver.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (chỉ nhìn; xe dựng chắc trong sân nhà, KHÔNG nổ máy; người lớn giữ chìa khoá và làm hết phần bóp, đạp; con đứng chếch một bên, cách xe 2 m): nhờ người lớn lần lượt thử 4 kiểu: không thắng; chỉ thắng thứ nhất; chỉ thắng thứ hai; cả hai thắng; con ghi đèn sáng hay tắt; kẻ bảng 4 dòng; viết 2 câu: kiểu nào đèn sáng, và đèn có sáng hơn khi dùng cả hai thắng không.',
          'At-home task (look only; bike parked steadily in the yard, engine OFF; an adult holds the key and operates both brakes; you stand 2 m away to one side): ask the adult to try 4 cases: no brake; first brake only; second brake only; both brakes; record whether the light is on or off; make a 4-row table; write 2 sentences on which cases light the lamp and whether pressing both makes it brighter.')
      },
      review: {
        cards: [
          { id: 'p8dv-r1', front: q('Đèn thắng trên nhiều xe máy lấy điện từ đâu?', 'Where does the brake light on many motorbikes get its electricity?'),
            back: q('Từ bình ắc quy (nguồn điện) qua dây dẫn và công tắc khi mạch điện kín.', 'From the battery (power source) through wires and a switch in a closed circuit.') },
          { id: 'p8dv-r2', front: q('Vì sao bóp thắng tay hay đạp thắng chân đều làm sáng cùng một đèn thắng?', 'Why does squeezing the hand brake or pressing the foot brake light the same lamp?'),
            back: q('Hai công tắc nằm trên hai nhánh dây riêng rồi nhập lại trước đèn; đóng cái nào mạch cũng kín.', 'Both switches sit on separate wire branches that merge before the lamp; closing either completes the loop.') },
          { id: 'p8dv-r3', front: q('Điều gì làm đèn thắng tắt ngay khi người lái buông tay hoặc buông chân?', 'What turns the brake light off as soon as the rider lets go?'),
            back: q('Lò xo đẩy công tắc mở về chỗ cũ làm mạch hở, không còn dòng điện qua đèn.', 'A spring pushes the switch back open, breaking the circuit so current stops.') },
          { id: 'p8dv-r4', front: q('Quy chuẩn Việt Nam yêu cầu đèn thắng xe máy nhận ra ban ngày từ khoảng cách nào?', 'From what daylight distance must a motorbike brake light be recognisable under Vietnam’s standard?'),
            back: q('Đèn phải màu đỏ, ban ngày nhận ra từ ít nhất 30 m phía sau (độ sáng 40 tới 260 cd).', 'It must be red, recognisable from at least 30 m behind in daylight (40 to 260 cd).') },
          { id: 'p8dv-r5', front: q('Cần nhớ quy tắc an toàn nào với mạch điện xe máy và khi gặp tai nạn?', 'What safety rule applies to motorbike wiring and road accidents?'),
            back: q('Không tháo dây, không đụng bình ắc quy của xe. Gặp tai nạn: đứng trên lề, la to gọi người lớn, gọi 115 hoặc 113.', 'Never pull wires or touch a bike battery. Accident: stand on the kerb, shout for adults, call 115 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
