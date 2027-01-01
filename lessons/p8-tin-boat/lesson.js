/* Lesson: p8-tin-boat — Tàu thuỷ sắt tây: ngọn đèn nhỏ sao đẩy được tàu chạy? /
 * The tin toy boat: how can a tiny lamp drive it along?
 * Mở rộng KHTN 8 — Vật lí: Năng lượng nhiệt, Sự nở vì nhiệt.
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng;
 * một số liên kết ngoài trong đề bị bộ lọc URL chặn nên chỉ ghi tên tài liệu):
 * - Resonance, Viện Khoa học Ấn Độ (vol. 9, no. 6, pp. 66–73) [trích]:
 *   khoảng 16 nhịp phun hút mỗi giây; tàu chạy khoảng 20 cm/s; lúc phun là tia hẹp,
 *   lúc hút nước vào từ mọi phía nên lực kéo lùi rất nhỏ; miếng kim loại mỏng tạo tiếng lạch bạch.
 * - New Scientist (The Last Word 408) [trích]:
 *   nồi hơi và hai ống; hơi ngưng tụ trong ống mát kéo nước vào lại; Thomas Piot xin bằng sáng chế ở Anh năm 1891.
 * - Video tham khảo (kiểm 2027-01-01):
 *   + Khương Đình TV, https://www.youtube.com/watch?v=vzfyoNThUtE [đọc trọn lời thoại, tiếng Việt]
 *   + Science Bytes, https://www.youtube.com/watch?v=DehXkJ-StFs [đọc trọn lời thoại, tiếng Anh]
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu trong câu hỏi (c1, c2, p3, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-tin-boat/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, flame = D.flame, steam = D.steam, boat = D.boat;

  var INK = '#0f172a', BLUE = '#1d4ed8', WATER = '#bae6fd', GREEN = '#15803d',
    RED = '#dc2626', YELLOW = '#facc15', ORANGE = '#f97316', AMBER = '#d97706',
    SLATE = '#64748b', BOILER = '#94a3b8', LINE = '#334155';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|s|giây|phút|mL|lần|câu|sợi|ngày|năm|cái|chiếc)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|m|s|sec|min|mL|times?|cases?|strands?|days?|years?|pumps?|boats?)(?![a-z²³])/g, '$1\u00a0$2');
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
    rect(14, 14, 218, 160, '#f0f9ff', LINE, 2, 10) +
    boat(68, 86, 1.15, RED, true) +
    rect(246, 32, 138, 124, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 106, '?', RED, 40) +
    lab(200, 210, 'đèn nhỏ sao đẩy tàu chạy?', 'how does a lamp push it?', BLUE),
    246
  );

  var figPulse = card(
    rect(14, 14, 372, 142, '#f0f9ff', LINE, 2, 10) +
    rect(24, 102, 352, 46, WATER, 'none', 0, 4) +
    rect(144, 42, 112, 34, BOILER, LINE, 2, 6) +
    steam(196, 58) + flame(200, 96, 1) +
    path('M144,58 L108,118 H64', SLATE, 4) + path('M144,66 L114,126 H64', SLATE, 4) +
    go(56, 122, 26, 122, BLUE, 4) + go(278, 60, 350, 60, RED, 4) +
    lab(200, 192, 'hơi nở đẩy nước ra sau', 'steam pushes water back', BLUE),
    226
  );

  var figCycle = card(
    rect(14, 14, 372, 142, '#eff6ff', LINE, 2, 10) +
    rect(24, 102, 352, 46, WATER, 'none', 0, 4) +
    rect(144, 42, 112, 34, BOILER, LINE, 2, 6) +
    dot(184, 59, 6, BLUE, INK, 1.2) + dot(212, 59, 6, BLUE, INK, 1.2) +
    path('M144,58 L108,118 H64', SLATE, 4) + path('M144,66 L114,126 H64', SLATE, 4) +
    go(28, 122, 62, 122, BLUE, 4) +
    lab(200, 192, 'hơi ngưng tụ, nước vô lại', 'steam condenses, water returns', GREEN),
    226
  );

  var figRealNum = card(
    lab(200, 26, 'Hai con số thật', 'Two real numbers', INK) +
    rect(4, 62, 392, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 86, '~16 nhịp/s; chạy ~20 cm/s', '~16 pulses/s; ~20 cm/s', BLUE) +
    rect(4, 132, 392, 58, '#f0fdf4', GREEN, 2, 10) +
    lab(200, 154, '1891: Thomas Piot đăng kí', '1891: Thomas Piot patent', GREEN),
    208
  );

  var figSummary = card(
    rect(16, 18, 168, 108, '#f0f9ff', LINE, 2, 10) +
    boat(44, 68, 0.85, RED, true) +
    rect(216, 18, 168, 108, '#fff7ed', LINE, 2, 10) +
    rect(264, 38, 72, 26, BOILER, LINE, 1.8, 5) + flame(300, 88, 0.95) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(102, 168, 'đẩy nước ra', 'steam jet out', BLUE) +
    lab(298, 168, 'hút nước vô', 'water back in', GREEN) +
    lab(102, 228, 'nhiệt ra động', 'heat to move', AMBER) +
    lab(298, 228, 'người lớn đốt', 'adult lights', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 214, 146, '#f0f9ff', LINE, 2, 10) +
    rect(26, 114, 194, 42, WATER, 'none', 0, 4) +
    rect(82, 46, 86, 32, BOILER, LINE, 2, 5) + flame(125, 96, 0.85) +
    path('M82,64 L54,128 H34', SLATE, 3.2) +
    dot(42, 120, 4, '#ffffff', SLATE, 1.2) + dot(34, 110, 4, '#ffffff', SLATE, 1.2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'quên đổ nước vô ống thì sao?', 'no water in pipes: what next?', RED),
    246
  );

  var figC2 = card(
    rect(16, 20, 214, 146, '#fff7ed', LINE, 2, 10) +
    flame(62, 92, 0.7) + flame(122, 92, 1.0) + flame(184, 92, 1.3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'thử bấc 1, 2, 3 sợi sao?', 'how test 1, 2, 3 wicks?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    rect(40, 62, 66, 62, '#f8fafc', LINE, 1.8, 6) +
    rect(134, 62, 66, 62, '#f8fafc', LINE, 1.8, 6) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nhiệt sang động năng?', 'heat turning into motion?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#f0f9ff', LINE, 2, 10) +
    boat(68, 86, 1.05, RED, false) +
    go(54, 118, 26, 118, BLUE, 3.2) + go(26, 132, 54, 132, GREEN, 3.2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Tú nhầm ở đâu?', 'where is Tu wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#f0f9ff', LINE, 2, 10) +
    path('M122,42 L152,72 V140 H92 V72 Z', LINE, 2, RED) +
    path('M112,140 V152 H58', SLATE, 3.5) + path('M124,140 V158 H58', SLATE, 3.5) +
    go(56, 155, 28, 155, BLUE, 3.5) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'uốn ống sang trái thì sao?', 'pipes bent left: what next?', RED),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#e0f2fe', BLUE, 2, 10, ' class="p4-tile"') +
    lab(101, 38, '0,2 m/s', '0.2 m/s', BLUE) +
    rect(206, 14, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(299, 38, '1 mL: 4 phút', '1 mL: 4 min', AMBER) +
    rect(8, 88, 186, 64, '#f8fafc', LINE, 2, 10, ' class="p4-tile"') +
    lab(101, 112, 'bình 3 mL', 'tank 3 mL', INK) +
    rect(206, 88, 186, 64, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(299, 112, 'đi mấy m?', 'distance (m)?', GREEN) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'tàu chạy được bao nhiêu mét?', 'how many metres does it go?', RED),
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
      ['A', '25', '4'],
      ['B', '6', '20'],
      ['C', '18', '12'],
      ['D', '12', '8']
    ];
    var s = lab(52, 28, 'Tàu', 'Boat', INK) +
      lab(170, 28, 'cm/s', 'cm/s', BLUE) +
      lab(314, 28, 'Phút', 'Min', GREEN) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-boat="' + r[0] + '" data-speed="' + r[1] + '" data-min="' + r[2] + '"') +
        same(52, y0 + 37, r[0], INK) +
        same(170, y0 + 37, r[1], INK) +
        same(314, y0 + 37, r[2], INK);
    });
    return card(s + lab(200, 340, 'tàu nào đạt cả hai mức?', 'which boat meets both?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 20, 214, 146, '#f0f9ff', LINE, 2, 10) +
    boat(34, 60, 0.65, RED, true) +
    path('M122,30 V156', '#cbd5e1', 2) +
    boat(136, 60, 0.65, RED, false) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm thế nào?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 214, 146, '#f0f9ff', LINE, 2, 10) +
    rect(26, 112, 194, 42, WATER, 'none', 0, 4) +
    rect(72, 96, 106, 28, '#fef3c7', AMBER, 1.8, 5) +
    dot(126, 68, 22, '#fca5a5', RED, 1.8) +
    path('M112,86 L72,118 H46', SLATE, 4.5) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so ống to, nhỏ sao đều?', 'how test wide vs narrow?', BLUE),
    246
  );

  var figA3 = card(
    rect(20, 24, 210, 138, '#f8fafc', LINE, 2, 10) +
    rect(50, 96, 94, 34, '#cbd5e1', LINE, 1.8, 6) +
    rect(166, 62, 34, 68, '#e2e8f0', LINE, 1.8, 5) + rect(174, 50, 18, 12, '#94a3b8', LINE, 1.6, 2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 198, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    238
  );

  var altPulse = q('Ngọn đèn cam đun nồi hơi xám, hơi nước nở đẩy nước trong hai ống phun ra phía sau làm tàu tiến tới.',
    'Orange lamp heats the grey boiler; expanding steam pushes water out the rear pipes, driving the boat forward.');
  var altCycle = q('Hơi nước ngưng tụ trong phần ống mát, áp suất giảm nên nước từ chậu xanh nhạt đi trở vào ống.',
    'Steam condenses in the cooler pipes; pressure drops and light-blue basin water flows back inside.');
  var altReal = q('Hai khung số thật: khoảng 16 nhịp mỗi giây, tốc độ 20 cm/s; năm 1891 Thomas Piot xin bằng sáng chế ở Anh.',
    'Two real-number boxes: ~16 pulses/s at ~20 cm/s, and Thomas Piot’s 1891 UK patent.');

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
    id: 'p8-tin-boat',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Năng lượng nhiệt và Sự nở vì nhiệt: không pin, không chân vịt, sao ngọn đèn nhỏ lại đẩy chiếc tàu sắt tây chạy vòng vòng?',
      'A Thermal Energy & Expansion extension: no battery or propeller—how does a tiny lamp drive a tin toy boat?'),
    terms: [
      q('nhiệt năng', 'thermal energy'),
      q('truyền nhiệt', 'heat transfer'),
      q('nở vì nhiệt', 'thermal expansion'),
      q('hoá hơi', 'vaporisation'),
      q('ngưng tụ', 'condensation'),
      q('áp suất', 'pressure'),
      q('động năng', 'kinetic energy'),
      q('lực đẩy', 'thrust')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Khương Đình TV', verified: '2027-01-01',
        title: q('Nghệ nhân làm tàu thuỷ sắt tây ở Hà Nội', 'The tin toy boat maker of Hanoi (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=vzfyoNThUtE' },
      { kind: 'video', lang: 'en', source: 'Science Bytes', verified: '2027-01-01',
        title: q('Tàu chạy bằng nến hoạt động ra sao (tiếng Anh)', 'How a candle boat works'),
        url: 'https://www.youtube.com/watch?v=DehXkJ-StFs' }
    ],
    steps: {
      hook: {
        scenario: q('Trung thu, ba chở con ra phố Hàng Mã. Trong chậu nước có chiếc tàu thuỷ sắt tây sơn đỏ chạy vòng vòng, kêu lạch bạch. Tàu không pin, không dây cót, không chân vịt, chỉ có ngọn đèn dầu nhỏ.',
          'At Mid-Autumn on Hang Ma Street, a red tin boat circles a water basin going putt-putt. No battery, wind-up spring, or propeller—only a tiny oil lamp inside.'),
        prompt: q('Ngọn đèn dầu nhỏ xíu không có cánh quạt, sao lại đẩy được chiếc tàu thuỷ sắt tây chạy tới?',
          'With no propeller or motor, how can a tiny oil lamp push the tin boat forward?'),
        figure: { svg: figHook, alt: q('Chiếc tàu sắt tây đỏ sọc vàng chạy trên nước xanh nhạt, tia nước phun sau đuôi, cạnh dấu hỏi.', 'Red tin boat with yellow stripe on light-blue water shooting a rear jet beside a question mark.') },
        options: [
          { text: q('Khói từ ngọn đèn dầu bay mạnh qua hai ống phía sau như cánh quạt đẩy tàu lướt đi', 'Smoke from the oil lamp blows hard through the two rear pipes like a fan pushing the boat') },
          { text: q('Nồi hơi nóng tạo hơi nở ra đẩy nước trong hai ống phun ra sau làm tàu tiến tới', 'The heated boiler makes steam expand, pushing water out the rear pipes to drive the boat') },
          { text: q('Vỏ tàu bằng sắt tây nóng lên làm mặt nước phía trước sôi mạnh rồi kéo chiếc tàu đi', 'The hot tin hull boils water ahead of the bow, pulling the whole boat forward smoothly') }
        ],
        answer: 1,
        reveal: q('Ngọn đèn đun nóng nồi hơi chứa nước trong tàu. Hơi nước nở ra đẩy nước trong hai ống phun ra phía sau, nhờ đó tạo lực đẩy cho tàu tiến tới.',
          'The lamp heats a small water-filled boiler inside. Expanding steam pushes water out the two underwater rear pipes, pushing the boat forward.')
      },
      explore: {
        intro: q('Chiếc tàu mẫu mỗi giây đi 20 cm ở trò 1 là tình huống giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The sample boat moving 20 cm per second in game 1 is a supposed model. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'p8-tin-boat/lab',
        tasks: [
          { id: 'p8tl-t1', auto: true, text: q('Mở Tàu chạy nhanh hay chậm? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Faster or slower boat? Get 4 cases right on the first guess.') },
          { id: 'p8tl-t2', auto: true, text: q('Mở Ai làm việc này? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who does this job? Get 4 cases right on the first guess.') },
          { id: 'p8tl-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm tàu chạy nhanh hơn, chậm hơn hay gần như vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes make the boat faster, slower, or about the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Nhiệt từ ngọn đèn đẩy chiếc tàu thế nào?', 'How does lamp heat push the boat forward?'),
            items: [
              { svg: figPulse, alt: altPulse,
                text: q('Đổ nước vô hai ống; đèn **truyền nhiệt** làm nước **hoá hơi**, **nở vì nhiệt** đẩy nước tạo **lực đẩy**.', 'Water fills both pipes; the lamp’s **heat transfer** causes **vaporisation** and **thermal expansion**, giving **thrust**.') },
              { svg: figCycle, alt: altCycle,
                text: q('Hơi xuống ống mát thì **ngưng tụ**, **áp suất** giảm nên nước lại vô ống; **nhiệt năng** thành **động năng**.', 'Steam meets cool pipes and undergoes **condensation**; **pressure** drops so water returns, turning **thermal energy** into **kinetic energy**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Tàu chạy nhờ khói đèn bay ra phía sau? Không: thứ phun dưới nước là nước, còn khói đèn bay lên trên.', 'Does rear smoke push the boat? No: water shoots out underwater while lamp smoke rises upward.') },
          {
            type: 'check',
            question: mc('p8tl-c1', 'explain',
              q('Giả sử bác thợ quên đổ nước vô hai ống và nồi hơi, bên trong chỉ có không khí, rồi đốt đèn. Tàu ra sao, vì sao?',
                'Suppose the maker forgets to fill the two pipes and boiler—only air is inside—and lights the lamp. What happens, and why?'),
              [
                [q('Chạy nhanh hơn bình thường, vì không chứa nước nên tàu nhẹ hẳn, ngọn đèn nhỏ đẩy dễ hơn nhiều', 'Runs faster than usual, because with no water inside the boat is much lighter and the small lamp can push it easily'),
                  q('Tàu nhẹ thì dễ đẩy hơn thật. Nhưng lúc này có thứ gì đang đẩy nó không?', 'A lighter boat is easier to push. But what is doing the pushing now?')],
                [q('Chạy đều như cũ vì ngọn đèn dầu vẫn cháy và truyền nhiệt lên nồi hơi liên tục', 'Runs the same because the oil lamp still burns steadily and heats the metal boiler'),
                  q('Nồi vẫn nóng đó. Con nhìn ra đuôi tàu: có gì bắn ra mạnh như mọi khi không?', 'The boiler is hot. Look at the stern: does anything shoot out as strongly as before?')],
                [q('Gần như đứng yên vì không có nước đẩy ra sau, khí chỉ sủi vài bong bóng rồi nồi dễ hỏng', 'Almost stays still: no water pushes out, air only bubbles briefly, and the dry boiler overheats'),
                  q('Thiếu nước trong ống nên không có tia nước đẩy tàu, khí nở chỉ sủi ít bóng và nồi dễ quá nóng.', 'With no water to shoot out, air only makes a few bubbles and the dry boiler easily overheats.'), true],
                [q('Chạy lùi về phía sau vì không khí nóng trong nồi cứ hút mạnh nước ngoài chậu vô ống', 'Moves backward because hot expanding air inside the boiler keeps sucking basin water inward'),
                  q('Con nhớ bài Sự nở vì nhiệt: khí gặp nóng chiếm nhiều chỗ hơn hay ít chỗ hơn?', 'Recall thermal expansion: does heated gas take up more room or less?')]
              ],
              q('Trong nồi và ống không có nước nên không tạo được tia nước đẩy ra sau; không khí nở ra chỉ sủi vài bong bóng rồi tàu gần như đứng yên, nồi khô lại dễ quá nóng hỏng.',
                'Without water in the boiler and pipes, no water jet forms; heated air only pushes out a few bubbles so the boat barely moves and the dry boiler can overheat.'),
              { svg: figC1, alt: q('Nồi hơi và ống không có nước, vài bong bóng khí nhỏ sủi ở đuôi ống dưới nước cạnh khung dấu hỏi.', 'Dry boiler and pipe releasing a few small air bubbles underwater beside a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật về tàu thuỷ sắt tây', 'Two real numbers on the tin toy boat'),
            items: [
              { svg: figRealNum, alt: altReal,
                text: q('Tạp chí Resonance: tàu phun hút khoảng 16 nhịp mỗi giây, tốc độ khoảng 20 cm/s; miếng tôn rung kêu lạch bạch.', 'Resonance journal: about 16 push-pull pulses per second at ~20 cm/s; the thin lid vibrates putt-putt.') },
              { svg: figCycle, alt: altCycle,
                text: q('Thomas Piot đăng kí ở Anh năm 1891; nghệ nhân Khương Hạ làm tay mất 3 tới 4 ngày.', 'Thomas Piot filed a UK patent in 1891; Hanoi artisans craft each by hand in 3 to 4 days.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Hơi nước xịt hết ra ngoài nên nồi mau cạn? Không: hơi ngưng lại thành nước trong ống nên nước lại vô nồi.', 'Does all the steam escape and empty the boiler? No: steam condenses in the pipes so water returns.') },
          {
            type: 'check',
            question: mc('p8tl-c2', 'real-world',
              q('Giả sử nhóm làm đồ chơi muốn biết bấc đèn nhiều sợi hơn có làm tàu chạy nhanh hơn không. Cách thử nào chắc nhất?',
                'Suppose toy makers want to test if a thicker wick makes the boat faster. Which test is clearest?'),
              [
                [q('Bác thợ đốt đèn, cùng chiếc tàu và chậu, đổi bấc 1, 2, 3 sợi, đo thời gian đi 1 m, mỗi mức 5 lần', 'Adult lights 1, 2, 3 wick strands on the same boat and basin, timing 1 m for 5 runs each'),
                  q('Giữ cùng tàu, cùng chậu, chỉ đổi bấc 1, 2, 3 sợi và đo lặp 5 lần mỗi mức cho kết quả chắc.', 'Keeping boat and basin equal while testing 1, 2, 3 strands for 5 timed 1 m runs is reliable.'), true],
                [q('Đổi bấc từ 1 sang 3 sợi đồng thời đổi luôn sang một chiếc tàu sắt tây to và dài hơn hẳn', 'Switch from 1 to 3 wick strands while also switching to a much larger, longer tin boat'),
                  q('Đổi cả số sợi bấc lẫn cỡ tàu thì làm sao biết thay đổi tốc độ là do bấc hay do thân tàu?', 'Changing both wick strands and boat size mixes two variables—how tell which mattered?')],
                [q('Cho tàu bấc 1 sợi chở thêm vật nặng ở mũi, còn tàu bấc 3 sợi để trống rồi thả chạy thi', 'Load weights onto the 1-strand boat while leaving the 3-strand boat empty and race them'),
                  q('Một chiếc chở nặng còn một chiếc để không thì so sánh bấc 1 sợi với 3 sợi có công bằng không?', 'If one boat carries extra weight and the other does not, is comparing wicks fair?')],
                [q('Thả tàu chạy đúng 1 lần cho mỗi mức bấc 1, 2, 3 sợi rồi nhìn bằng mắt ước chừng độ nhanh', 'Run the boat just 1 time each for 1, 2, and 3 strands and eyeball which looks fastest'),
                  q('Nếu thả lại lần nữa mà nhanh chậm khác đi thì con tin lần nào?', 'If a second run comes out faster or slower, which run would you trust?')]
              ],
              q('Bác thợ đốt đèn trên cùng một chiếc tàu và cùng chậu nước, chỉ đổi bấc 1, 2, 3 sợi, đo thời gian đi 1 m và lặp 5 lần mỗi mức giúp kết luận chắc chắn.',
                'Having the adult test 1, 2, and 3 wick strands on the same boat and basin, timing 1 m across 5 trials each, isolates wick size cleanly.'),
              { svg: figC2, alt: q('Ba ngọn lửa cam lớn dần tượng trưng bấc 1, 2, 3 sợi bên cạnh khung dấu hỏi.', 'Three growing orange flames representing 1, 2, and 3 wick strands beside a question mark box.') })
          },
          { type: 'callout', kind: 'warning', text: q('Chỉ người lớn đốt đèn và châm dầu, châm lúc đèn đã tắt và nguội. Con đứng xem, không sờ nồi hơi, giữ tóc và tay áo xa lửa.',
            'Only adults light lamps and refill oil—only when off and cool. Watch back, never touch the boiler, keep hair and sleeves away.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: hơi đẩy nước ra, ngưng tụ hút vô, nhiệt sang động năng và người lớn đốt đèn.', 'Summary: steam pushes jet, condenses back, heat to motion, adult lights lamp.') },
        keyPoints: [
          { svg: figPulse, alt: altPulse, text: q('Đèn truyền nhiệt làm hơi nở đẩy nước trong ống phun ra sau.', 'Lamp heat expands steam, pushing water out the rear pipes.') },
          { svg: figCycle, alt: altCycle, text: q('Hơi ngưng tụ làm áp suất giảm, nước chậu lại vô ống.', 'Condensing steam lowers pressure so basin water flows back in.') },
          { svg: figRealNum, alt: altReal, text: q('Khoảng 16 nhịp/s, chạy 20 cm/s; Thomas Piot đăng kí năm 1891.', 'About 16 pulses/s at 20 cm/s; Thomas Piot patented it in 1891.') },
          { svg: figHook, alt: q('Chỉ người lớn đốt đèn, châm dầu lúc nguội; không sờ nồi hơi.', 'Only adults light lamps and refill when cool; never touch boiler.'), text: q('Chỉ người lớn đốt đèn, châm dầu lúc nguội; tránh xa lửa.', 'Only adults light lamps and refill when cool; keep clear.') }
        ],
        links: [
          { lesson: 'p8-thermal-energy', note: q('Nối với bài Năng lượng nhiệt: nhiệt năng từ ngọn đèn chuyển một phần thành động năng của nước và tàu.', 'Links to Thermal energy: lamp thermal energy converts partly into kinetic energy of water and boat.') },
          { lesson: 'p8-thermal-expansion', note: q('Nối với bài Sự nở vì nhiệt: hơi nước và không khí nóng nở ra mạnh để đẩy cột nước ra sau.', 'Links to Thermal expansion: hot steam and air expand strongly to push the water column out.') }
        ]
      },
      practice: {
        questions: [
          mc('p8tl-p1', 'connect',
            q('Nối với bài Năng lượng nhiệt: chuyện nào dưới đây cũng là nhiệt năng biến một phần thành động năng?',
              'Link to Thermal energy: which event below also turns thermal energy partly into kinetic energy?'),
            [
              [q('Cánh quạt máy quay vù vù khi người lớn cắm phích điện vô ổ', 'Electric fan blades spin rapidly when an adult plugs it into the wall'),
                q('Quạt máy quay nhờ điện năng biến thành động năng hay nhờ nhiệt năng làm quay?', 'Does an electric fan spin from electrical energy or from thermal energy?')],
              [q('Nắp ấm nước sôi nhảy lách cách lên xuống trên miệng ấm đun', 'A boiling kettle lid rattles up and down above the spout'),
                q('Hơi nước nóng từ bếp đẩy nắp ấm chuyển động: nhiệt năng biến một phần thành động năng.', 'Hot steam from boiling water lifts the lid—thermal energy turning partly into kinetic energy.'), true],
              [q('Hòn bi thuỷ tinh lăn nhanh dần từ đỉnh dốc xuống chân dốc', 'A glass marble rolls faster and faster from the top to the bottom of a ramp'),
                q('Hòn bi lăn xuống dốc nhờ trọng lực kéo xuống chứ có phải do nhiệt năng đẩy không?', 'A marble rolls down a ramp due to gravity rather than thermal energy.')],
              [q('Ruột ống bơm xe đạp nóng lên dần sau khi bơm căng bánh xe', 'A bicycle pump barrel grows warmer after pumping up a flat tyre'),
                q('Ở đây cái gì có trước: ống bơm nóng hay tay mình đẩy bơm?', 'Which comes first here: the warm barrel or the hand pushing the pump?')]
            ],
            q('Khi nước sôi, nhiệt năng tạo hơi nước đẩy nắp ấm nhảy lách cách (biến một phần thành động năng), giống ngọn đèn đẩy tàu sắt tây chạy.',
              'Boiling water uses thermal energy to make steam lift the rattling kettle lid (thermal to kinetic energy), just like the lamp driving the tin boat.'),
            { svg: figP1, alt: q('Hai khung trung tính tượng trưng các hiện tượng chuyển hoá năng lượng cạnh khung dấu hỏi.', 'Two neutral boxes representing energy transfer examples beside a question mark box.') }),
          mc('p8tl-p2', 'find-error',
            q('Bạn Tú nói: “Nước phun ra bao nhiêu thì hút vô bấy nhiêu, vậy tàu chỉ lắc tới lắc lui tại chỗ chứ không tiến được.” Bạn Tú nhầm ở đâu?',
              'Tu says: “As much water flows back in as shoots out, so the boat only rocks in place and cannot move forward.” Where is Tu wrong?'),
            [
              [q('Nhầm vì lúc hút, nước không đi vô lại ống mà chảy tràn qua mép mũi tàu xuống chậu', 'Wrong because returning water skips the pipes and spills over the bow back into the basin'),
                q('Miệng ống nằm ở đâu? Từ đó nước có đường nào để tới mũi tàu không?', 'Where are the pipe mouths? Could water get from there to the bow?')],
              [q('Nhầm vì tàu chỉ phun nước ra phía sau chứ không hề có nhịp hút nước trở vô ống', 'Wrong because the boat only shoots water out and never has a phase pulling water back in'),
                q('Nếu không có nhịp hút nước trở vô thì lấy đâu ra nước cho 16 nhịp mỗi giây liên tiếp?', 'Without water flowing back in, where would water for 16 pulses per second come from?')],
              [q('Nhầm vì lượng nước phun ra luôn nhiều gấp đôi lượng nước hút vô ở mỗi nhịp đẩy', 'Wrong because each pulse pushes out twice as much water as it ever draws back in'),
                q('Nếu lần nào ra cũng nhiều gấp đôi vô thì sau vài giây trong nồi còn gì?', 'If twice as much left as came in each time, what would remain after a few seconds?')],
              [q('Nhầm: phun là tia thẳng đẩy mạnh, còn hút gom từ mọi phía nên kéo lùi rất ít', 'Wrong: outflow jets push hard, while inflow from all sides barely pulls back'),
                q('Tia phun thẳng ra sau đẩy tàu mạnh, còn nước hút vào từ mọi phía và dừng lại trong tàu nên gần như không kéo lùi.', 'The rear jet pushes hard forward, while water drawn from all sides stops inside and barely pulls back.'), true]
            ],
            q('Lúc phun, nước bắn thẳng ra sau thành tia nên đẩy tàu tiến mạnh. Lúc hút, nước gom từ mọi phía quanh miệng ống rồi dừng lại trong tàu nên lực kéo lùi rất nhỏ.',
              'During outflow, a narrow jet shoots straight back and pushes the boat hard. During inflow, water enters from all directions and stops inside, creating almost no backward pull.'),
            { svg: figP2, alt: q('Tàu sắt tây trên nước xanh nhạt với hai mũi tên ngược chiều ở đuôi ống cạnh khung dấu hỏi.', 'Tin boat on light-blue water with opposing rear pipe arrows beside a question mark box.') }),
          mc('p8tl-p3', 'what-if',
            q('Giả sử bác thợ uốn hai miệng ống ở đuôi tàu quay hẳn sang bên trái tàu thay vì thẳng ra phía sau. Tàu chạy ra sao?',
              'Suppose the maker bends both rear pipe openings to point straight out the left side instead of backward. How does the boat move?'),
            [
              [q('Đuôi tàu bị đẩy qua bên phải nên tàu xoay vòng tại chỗ chứ không chạy thẳng tới trước', 'The stern is pushed to the right so the boat spins in circles instead of going straight'),
                q('Tia nước phun sang trái đẩy đuôi tàu ngược lại qua phải, làm chiếc tàu xoay vòng liên tục.', 'Water shooting left pushes the stern right, making the boat spin in circles.'), true],
              [q('Tàu vẫn chạy thẳng tắp về phía trước vì ngọn đèn dầu vẫn nằm ngay giữa lòng tàu', 'The boat still goes straight forward because the oil lamp sits right in the hull centre'),
                q('Ngọn đèn ở giữa tàu thì có đẩy thẳng vô tàu không, hay nó làm việc khác?', 'Does the lamp in the middle push the boat directly, or does it do another job?')],
              [q('Tàu chạy thẳng lùi về phía sau vì tia nước phun ngang làm cản hẳn mũi tàu lại', 'The boat travels straight backward because sideways jets block the bow completely'),
                q('Con thử ngồi ghế có bánh xe, lấy tay đẩy tường bên trái: ghế đi về phía nào?', 'Sit on a wheeled chair and push the wall on your left: which way do you go?')],
              [q('Tàu dừng hẳn không nhúc nhích vì nước chỉ phun ra được khi hai ống đặt thẳng đuôi', 'The boat stops completely because water can only shoot out when both pipes point straight back'),
                q('Vòi tưới cây bị uốn cong thì nước có ngừng chảy không?', 'Does water stop flowing when a garden hose bends?')]
            ],
            q('Nước phun mạnh sang bên trái sẽ đẩy đuôi tàu ngược lại sang bên phải. Vì lực đẩy đặt lệch ở đuôi nên tàu xoay vòng chứ không đi thẳng tới trước.',
              'Water shooting out to the left pushes the stern to the right. Because that sideways push acts at the stern, the boat spins instead of going straight.'),
            { svg: figP3, alt: q('Hình tàu nhìn từ trên xuống có hai ống đuôi uốn hẳn sang trái với mũi tên nước, cạnh dấu hỏi.', 'Top-down boat with both stern pipes bent straight left and a blue jet arrow beside a question mark.') }),
          {
            id: 'p8tl-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một chiếc tàu chạy đều 0,2 m mỗi giây. Cứ 1 mL dầu thì đèn cháy được 4 phút, bình có 3 mL dầu. Tàu chạy được bao nhiêu mét tới khi hết dầu?',
              'Suppose a boat cruises steadily at 0.2 m per second. Each 1 mL of oil burns for 4 min, and the tank holds 3 mL. How many metres does it travel before oil runs out?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu: 0,2 m/s, 1 mL cháy 4 phút, bình 3 mL, hỏi đi mấy m.', 'Four tiles: 0.2 m/s, 1 mL for 4 min, 3 mL tank, asking total distance in metres.') },
            answer: 144, tolerance: 0, unit: q('m', 'm'),
            commonErrors: [
              { value: 2.4, feedback: q('Tốc độ cho theo giây, còn thời gian con dùng đang tính bằng gì?', 'The speed is per second. What unit is the time you used?') },
              { value: 48, feedback: q('Quãng đường này ứng với mấy mL dầu? Bình có mấy mL?', 'How many mL of oil does this distance match? How many are in the tank?') },
              { value: 720, feedback: q('Con số này là giây hay là mét? Mỗi giây tàu đi được bao xa?', 'Is this number seconds or metres? How far does the boat go each second?') }
            ],
            wrongFeedback: q('Bình dầu đó giúp đèn cháy được bao lâu, và đơn vị thời gian đã khớp với tốc độ chưa?', 'How long does that oil keep the lamp burning, and does the time unit match the speed?'),
            hint: q('Con ghi riêng hai dòng: đèn cháy bao lâu, mỗi giây đi bao xa. Hai dòng có cùng đơn vị thời gian không?', 'Write two lines: how long the lamp burns, how far it goes per second. Do the time units match?'),
            explain: q('Tổng thời gian cháy: 3 × 4 = 12 phút = 720 giây. Quãng đường tàu đi được: 0,2 × 720 = 144 m.',
              'Total burn time: 3 × 4 = 12 min = 720 s. Distance travelled: 0.2 × 720 = 144 m.')
          },
          {
            id: 'p8tl-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng của một nhịp chạy tàu thuỷ sắt tây theo đúng thứ tự xảy ra.',
              'Put these 5 stages of one tin-boat pulse in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Ngọn đèn làm nồi hơi nóng lên', 'The lamp heats the metal boiler up') },
              { text: q('Một ít nước trong nồi hoá hơi và nở ra', 'Some water in the boiler vaporises and expands') },
              { text: q('Hơi đẩy nước trong ống phun ra sau', 'Steam pushes water out the rear pipes') },
              { text: q('Hơi xuống phần ống mát thì ngưng lại', 'Steam condenses in the cooler pipes') },
              { text: q('Nước ngoài chậu đi trở vô ống', 'Basin water flows back into the pipes') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Ngọn đèn làm nồi nóng, nước hoá hơi nở ra đẩy nước trong ống phun ra sau, hơi xuống ống mát ngưng lại nên nước ngoài chậu đi trở vô ống.',
              'The lamp heats the boiler, water vaporises and expands to shoot water out, steam condenses in the cooler pipes, and basin water flows back in.')
          },
          mc('p8tl-p6', 'real-world',
            q('Bảng bốn chiếc tàu giả sử: tốc độ 6 tới 25 cm/s, thời gian 4 tới 20 phút. Hội thi cần tàu chạy ít nhất 15 cm/s và chạy liền ít nhất 10 phút. Chọn tàu nào?',
              'Four supposed boats: speed 6 to 25 cm/s, run time 4 to 20 min. The contest requires at least 15 cm/s and at least 10 min nonstop. Which boat?'),
            [
              [q('Tàu A, vì chạy nhanh nhất bảng tới 25 cm mỗi giây', 'Boat A, because it is fastest in the table at 25 cm/s'),
                q('Tàu A rất nhanh ở 25 cm/s, nhưng thời gian chạy 4 phút có đạt ít nhất 10 phút không?', 'Boat A hits 25 cm/s, yet does a 4 min run reach at least 10 min?')],
              [q('Tàu B, vì chạy lâu nhất bảng được tới 20 phút liền', 'Boat B, because it runs longest in the table at 20 min'),
                q('Tàu B chạy được 20 phút, nhưng tốc độ 6 cm/s có đạt ít nhất 15 cm/s không?', 'Boat B lasts 20 min, yet does 6 cm/s reach at least 15 cm/s?')],
              [q('Tàu C, vì chạy 18 cm mỗi giây và chạy liền 12 phút', 'Boat C, because it cruises at 18 cm/s and runs for 12 min'),
                q('Cả hai yêu cầu đều đạt: nhanh hơn 15 cm mỗi giây và chạy liền hơn 10 phút.', 'Both needs are met: faster than 15 cm/s and running for over 10 minutes.'), true],
              [q('Tàu D, vì 12 cm/s và 8 phút đều nằm gần mức yêu cầu', 'Boat D, since 12 cm/s and 8 min sit close to the targets'),
                q('So 12 với 15 cm/s và 8 với 10 phút: tàu D có đạt chuẩn cột nào không?', 'Compare 12 against 15 cm/s and 8 against 10 min: does Boat D pass either?')]
            ],
            q('Tàu A hết dầu quá sớm (4 phút), tàu B quá chậm (6 cm/s), tàu D trượt cả hai (12 cm/s; 8 phút). Chỉ tàu C (18 cm/s; 12 phút) đạt cả hai mức.',
              'Boat A runs out too early (4 min), Boat B is too slow (6 cm/s), and Boat D misses both (12 cm/s, 8 min). Only Boat C (18 cm/s, 12 min) meets both.'),
            { svg: figP6, alt: q('Bảng bốn chiếc tàu giả sử A, B, C, D với tốc độ cm/s và thời gian chạy tính bằng phút.', 'Table of four supposed boats A, B, C, D showing speed in cm/s and run time in minutes.') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử về kiểm tra tàu đồ chơi và một tình huống an toàn thực tế khi xem tàu chạy.',
          'Two supposed toy-boat testing scenarios and one real-life fire-safety situation.'),
        questions: [
          mc('p8tl-a1', 'real-world',
            q('Giả sử hai chiếc tàu cùng kiểu, đèn đều cháy tốt; tàu trái chạy ngon, tàu phải đứng im, nước ở đuôi không động. Nghi gì và kiểm sao?',
              'Suppose two identical boats have steady flames; the left runs well, the right stays still with calm water at its stern. Suspect what and test how?'),
            [
              [q('Nghi chậu nước quá lạnh; múc thêm nước nóng đổ vô chậu tàu phải rồi thả chạy 1 lần xem sao', 'Suspect the basin is too cold; pour hot water into the right boat’s basin and run it 1 time'),
                q('Nước hai chậu có khác nhau không mà chỉ một chiếc đứng im?', 'Is the water different in the two basins, when only one boat stands still?')],
              [q('Nghi dầu đèn tàu phải kém; châm thêm dầu khi đèn đang cháy để ngọn lửa cao hơn rồi quan sát', 'Suspect poor lamp oil; pour extra oil onto the burning flame to make it taller and watch'),
                q('Không bao giờ châm dầu khi đèn còn lửa vì rất nguy hiểm, mà đề đã nói đèn đều cháy tốt.', 'Never pour oil onto a lit flame, and both boats already have steady flames.')],
              [q('Nghi tàu phải sơn hơi dày; cạo bớt lớp sơn đỏ ngoài vỏ tàu rồi thả chạy thử 1 lần', 'Suspect thick red paint; scrape paint off the hull and test the boat 1 single time'),
                q('Lớp sơn bên ngoài có làm nước ở miệng hai ống đuôi đứng im hoàn toàn không?', 'Would outer hull paint stop water from moving at the two rear pipe openings?')],
              [q('Nghi ống bị cặn bít; bác thợ tắt đèn chờ nguội, thông ống, đổ nước lại rồi chạy 3 lần', 'Suspect clogged pipes; adult cools boat, clears and refills pipes, then tests 3 runs'),
                q('Tắt đèn chờ nguội rồi thông ống, đổ nước lại và chạy thử 3 lần với cùng bấc dầu giúp kiểm rõ.', 'Cooling, clearing and refilling the pipes, then testing 3 runs with the same wick checks clogs safely.'), true]
            ],
            q('Đèn vẫn cháy tốt mà nước ở đuôi không động rất dễ do hai ống bị cặn bít. Bác thợ tắt đèn, chờ nguội, thông ống, đổ nước lại, giữ nguyên bấc dầu rồi chạy thử 3 lần.',
              'A steady flame with still stern water points to clogged pipes. The adult extinguishes the lamp, lets it cool, clears and refills the pipes, keeps wick and oil equal, and tests 3 runs.'),
            { svg: figA1, alt: q('Hai chiếc tàu sắt tây: tàu trái có tia nước đẩy sau đuôi, tàu phải đứng yên không có tia nước, cạnh dấu hỏi.', 'Two tin boats: left with a rear water jet, right motionless with no jet, beside a question mark.') }),
          mc('p8tl-a2', 'real-world',
            q('Giả sử lớp làm tàu hộp sữa chạy nhờ bong bóng xì hơi qua ống hút dưới nước, muốn biết ống to hay nhỏ đi xa hơn. So sao cho công bằng?',
              'Suppose the class builds a milk-carton balloon boat blowing air through an underwater straw and tests wide vs narrow straws. How compare fairly?'),
            [
              [q('Làm hai hộp sữa khác cỡ, bơm bong bóng ống to căng gấp đôi ống nhỏ rồi thả chạy 1 lần', 'Use two differently sized cartons, inflate the wide-straw balloon twice as much, and run 1 time'),
                q('Khác cả cỡ hộp lẫn lượng hơi trong bong bóng thì làm sao biết xa hơn là nhờ cỡ ống hút?', 'Different carton sizes and inflation amounts mix variables—what must stay identical?')],
              [q('Cùng hộp sữa, cùng bong bóng bơm 5 cái, cùng chậu, chỉ đổi cỡ ống và đo 5 lần mỗi cỡ', 'Same carton, same balloon with 5 equal pumps, same basin, only swap straw size, measure 5 runs each'),
                q('Giữ cùng hộp, cùng 5 cái bơm, cùng chậu, chỉ đổi cỡ ống và đo lặp 5 lần mỗi cỡ mới công bằng.', 'Matching carton, 5 equal pumps, and basin while measuring 5 runs per straw size is fair.'), true],
              [q('Thả tàu ống nhỏ trong chậu ngắn và tàu ống to ngoài hồ gió lớn rồi nhìn xem chiếc nào đi xa', 'Run the narrow straw in a small basin and the wide straw in a windy pond, judging by eye'),
                q('Tàu ngoài hồ đi xa là nhờ ống hút hay nhờ gió? Nhìn bằng mắt có đủ chắc không?', 'Does the pond boat go far because of the straw or the wind? Is judging by eye enough?')],
              [q('Gắn thêm 3 viên bi sắt lên tàu ống to cho đầm, còn tàu ống nhỏ để nhẹ rồi đo 1 lần', 'Add 3 steel balls to steady the wide-straw boat while leaving the narrow one light for 1 run'),
                q('Ngoài cỡ ống, hai chiếc còn khác nhau điều gì nữa?', 'Besides straw size, what else differs between the two boats?')]
            ],
            q('Giữ cùng một hộp sữa, cùng bong bóng bơm đúng 5 cái như nhau, cùng chậu nước, chỉ đổi cỡ ống hút và thả đo quãng đường 5 lần mỗi cỡ giúp so sánh công bằng.',
              'Using the same carton, same balloon with 5 equal pumps, and same basin while swapping only straw width across 5 measured runs each gives a fair comparison.'),
            { svg: figA2, alt: q('Tàu hộp sữa gắn bong bóng đỏ và ống hút luồn xuống dưới mặt nước cạnh khung dấu hỏi.', 'Milk-carton boat with a red balloon and straw leading underwater beside a question mark box.') }),
          {
            id: 'p8tl-a3', type: 'open', kind: 'explain',
            prompt: q('Tàu sắt tây đang chạy trong chậu, em nhỏ thấy lửa yếu nên tính cầm chai dầu châm thêm vô bình đèn. Con nói gì và làm gì?',
              'While the tin boat is running, your little sibling sees a weak flame and reaches to pour oil from a bottle into the lit lamp. What do you say and do?'),
            figure: { svg: figA3, alt: q('Thân tàu xám trung tính nằm cạnh một chai nhỏ màu xám nhạt và khung dấu hỏi.', 'A neutral-grey boat hull beside a light-grey bottle next to a question mark box.') },
            points: [
              q('Ngăn em lại ngay, không cho châm dầu khi ngọn đèn vẫn đang cháy.', 'Stop your sibling right away; never pour oil onto a burning lamp.'),
              q('Nói châm dầu lúc còn lửa dễ bùng cháy lớn; không thò tay vô tàu nóng.', 'Explain oil near flame can flare up; never reach into a hot boat.'),
              q('Gọi người lớn tới tắt đèn, chờ nồi nguội hẳn rồi mới châm dầu.', 'Call an adult to extinguish the lamp and wait until cool to refill.')
            ],
            model: q('Em khoan đã, đừng cầm chai dầu châm vô nha! Đèn đang cháy mà đổ thêm dầu là lửa bùng lên ngay, rất dễ bỏng. Em cũng đừng thò tay vô tàu vì nồi hơi đang nóng, để mình gọi ba mẹ tắt đèn, chờ nguội hẳn rồi ba mẹ mới châm dầu.',
              'Hold on—do not pour oil in! Pouring oil while the flame is lit makes fire flare up right away. Do not reach into the hot boat either; let us call our parents to put the lamp out and wait until it cools completely before refilling.'),
            explain: q('Câu trả lời tốt ngăn em kịp lúc, nói rõ nguy cơ lửa bùng lên khi châm dầu còn lửa và không thò tay vô tàu nóng, rồi gọi người lớn tắt đèn chờ nguội mới châm.',
              'A strong answer stops the sibling immediately, warns of flare-ups and hot parts, and calls an adult to extinguish the lamp and wait until cool.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (làm cùng người lớn, không dùng lửa): lấy một hộp sữa giấy cắt dọc làm thân tàu; gắn một bong bóng nhỏ vô ống hút bằng dây thun, luồn ống hút qua đuôi tàu cho miệng ống nằm dưới nước; người lớn bơm bong bóng, bịt ống, thả tàu vô chậu rồi buông; thử 3 lần, đo quãng đường bằng thước, kẻ bảng; viết 2 câu: thứ gì bị đẩy ra sau, và tàu này giống tàu sắt tây ở chỗ nào. Xong đổ chậu nước đi.',
          'At-home task (with an adult, no fire): cut a milk carton lengthwise as a hull; rubber-band a small balloon onto a straw threaded through the stern underwater; an adult inflates the balloon, pinches the straw, sets the boat in a basin, and releases; test 3 times, measure distance with a ruler in a table; write 2 sentences: what is pushed backward, and how this resembles a tin boat. Empty the basin after.')
      },
      review: {
        cards: [
          { id: 'p8tl-r1', front: q('Vì sao ngọn đèn nhỏ không có chân vịt vẫn đẩy được tàu sắt tây chạy tới?', 'How does a tiny lamp with no propeller push the tin boat forward?'),
            back: q('Đèn đun nóng nồi hơi; hơi nước nở ra đẩy nước trong hai ống phun ra sau tạo lực đẩy tàu tiến tới.', 'The lamp heats the boiler; expanding steam shoots water out the rear pipes, pushing the boat forward.') },
          { id: 'p8tl-r2', front: q('Vì sao nước trong nồi hơi tàu sắt tây không bị phun cạn ngay sau vài nhịp?', 'Why does the boiler water not run dry after a few pulses?'),
            back: q('Hơi xuống phần ống mát thì ngưng tụ thành nước, áp suất giảm nên nước ngoài chậu lại đi vô ống.', 'Steam condenses in the cooler pipes, lowering pressure so basin water flows back in.') },
          { id: 'p8tl-r3', front: q('Năng lượng chuyển hoá theo chuỗi nào khi tàu sắt tây chạy?', 'What energy chain drives the tin toy boat?'),
            back: q('Năng lượng trong dầu chuyển thành nhiệt năng ở ngọn đèn, rồi một phần thành động năng của nước và tàu.', 'Energy in oil becomes thermal energy in the lamp, then partly kinetic energy of water and boat.') },
          { id: 'p8tl-r4', front: q('Hai con số thật về tàu thuỷ sắt tây là gì?', 'What are two real numbers about the tin toy boat?'),
            back: q('Resonance đo khoảng 16 nhịp/s và tốc độ ~20 cm/s; Thomas Piot xin bằng sáng chế ở Anh năm 1891.', 'Resonance measured ~16 pulses/s at ~20 cm/s; Thomas Piot filed a UK patent in 1891.') },
          { id: 'p8tl-r5', front: q('Cần giữ nguyên tắc an toàn nào khi xem tàu sắt tây chạy bằng đèn dầu?', 'What safety rule applies when watching a lamp-powered tin boat?'),
            back: q('Chỉ người lớn đốt đèn và châm dầu lúc đèn đã tắt và nguội; con đứng xem, không sờ nồi hơi, tránh xa lửa.', 'Only adults light lamps and refill oil when off and cool; watch back, never touch the boiler, keep clear of flame.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
