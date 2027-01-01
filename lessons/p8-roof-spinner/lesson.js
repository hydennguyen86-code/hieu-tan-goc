/* Lesson: p8-roof-spinner — Quả cầu bạc trên mái xưởng: sao quay mà không tốn điện? /
 * The silver ball on a factory roof: how does it spin without electricity?
 * Mở rộng KHTN 8 — Vật lí: Sự truyền nhiệt và Khối lượng riêng.
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng;
 * một số liên kết ngoài trong đề bị bộ lọc URL chặn nên chỉ ghi tên tài liệu và mã nhận diện):
 * - Song và Matsumoto 2010, Tạp chí Viện Kiến trúc Nhật Bản (AIJE vol. 75, no. 648, pp. 157) [trích tóm tắt]:
 *   quả cầu bắt đầu quay khi gió trên 0,7 m/s; gió mạnh hơn thì khí ra nhiều hơn; cửa gió vô lớn hơn thì ra nhiều hơn.
 * - Nghiên cứu ở Hàn Quốc 2017 (KJACR 2017, 29(4):175, DOI 10.6110/kjacr.2017.29.4.175) [trích tóm tắt]:
 *   chênh 10 °C giữa trong và ngoài ngang với gió khoảng 1,0 m/s; diện tích cửa cho khí vô ảnh hưởng lớn.
 * - Ismail và Abdul Rahman 2012, Journal of Sustainable Development [trích]:
 *   quả cầu quay nhờ gió; khi không có gió, không khí nóng vẫn ra qua khe hở nhờ chênh nhiệt độ.
 * - Lai 2003, Energy and Buildings (DOI 10.1016/S0378-7788(03)00024-0) [trích]:
 *   quả cầu bị kẹt không quay thì cản đường không khí ra.
 * - An toàn: Cơ quan An toàn Lao động Anh (HSE — Roof work safety) [trích]:
 *   tai nạn trên mái chủ yếu do té từ mép mái và lọt qua tấm lợp yếu.
 * - Video tham khảo (kiểm 2027-01-01):
 *   + Tre Lá Xanh, https://www.youtube.com/watch?v=2BaE5eAfYkQ [đọc trọn lời thoại, tiếng Việt]
 *   + Small Things, https://www.youtube.com/watch?v=5Zh3E-ruOHg [đọc trọn lời thoại, tiếng Anh]
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu trong câu hỏi (c1, c2, p3, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-roof-spinner/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, oval = D.oval,
    roofLine = D.roofLine, turbine = D.turbine, workshop = D.workshop;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    ROOF = '#1e3a8a', HOT = '#ea580c', COOL = '#2563eb', WIND = '#0d9488';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m³|m\/s|m|cm|phút|giờ|°C|câu|lần|quả|trưa|giây)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (m³|m\/s|m|cm|min|h|°C|cases?|times?|balls?|noons?|s)(?![a-z²³])/g, '$1\u00a0$2');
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
    workshop(40, 92, 166, 74, '#fff7ed') +
    turbine(96, 62, 18, false) + turbine(156, 62, 18, false) +
    go(22, 62, 66, 62, WIND, 3.5) +
    rect(246, 32, 138, 124, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 106, '?', RED, 40) +
    lab(200, 210, 'sao quay mà không tốn điện?', 'how spin with no power?', BLUE),
    246
  );

  var figConvect = card(
    rect(14, 14, 178, 130, '#fff7ed', HOT, 2, 10) +
    rect(208, 14, 178, 130, '#f0fdfa', WIND, 2, 10) +
    workshop(38, 66, 130, 68, '#ffedd5') +
    turbine(103, 42, 15, false) +
    go(103, 122, 103, 76, HOT, 3.5) +
    go(24, 120, 44, 120, COOL, 3) +
    roofLine(226, 88, 368) +
    turbine(297, 60, 20, false) +
    go(222, 60, 266, 60, WIND, 3.5) +
    go(297, 126, 297, 94, HOT, 3.5) +
    lab(103, 178, 'nóng bay lên', 'hot air rises', HOT) +
    lab(297, 178, 'gió đẩy quay', 'wind spins it', WIND) +
    lab(200, 224, 'cả hai đều không cần điện', 'neither needs electricity', BLUE),
    256
  );

  var figFlow = card(
    rect(14, 14, 372, 142, '#f8fafc', LINE, 2, 10) +
    workshop(96, 66, 208, 80, '#fff7ed') +
    turbine(200, 42, 17, false) +
    go(200, 126, 200, 74, HOT, 3.5) +
    go(50, 132, 92, 132, COOL, 3.5) +
    go(128, 42, 172, 42, WIND, 3.5) +
    lab(104, 190, 'khí mát vào', 'cool air in', COOL) +
    lab(296, 190, 'khí nóng ra', 'hot air out', HOT),
    224
  );

  var figRealNum = card(
    lab(200, 26, 'Hai con số thật', 'Two real numbers', INK) +
    rect(4, 62, 392, 58, '#f0fdfa', WIND, 2, 10) +
    lab(200, 86, 'bắt đầu quay: gió > 0,7 m/s', 'starts spinning: > 0.7 m/s', WIND) +
    rect(4, 132, 392, 58, '#fff7ed', HOT, 2, 10) +
    lab(200, 154, 'chênh 10 °C ≈ gió 1 m/s', '10 °C diff ≈ 1 m/s wind', HOT),
    208
  );

  var figSummary = card(
    rect(16, 18, 168, 108, '#fff7ed', LINE, 2, 10) +
    workshop(40, 56, 120, 60, '#ffedd5') + turbine(100, 38, 12, false) +
    go(100, 106, 100, 66, HOT, 3) +
    rect(216, 18, 168, 108, '#f0fdfa', LINE, 2, 10) +
    roofLine(238, 92, 362) + turbine(300, 66, 18, false) + go(232, 66, 272, 66, WIND, 3) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'đối lưu lên', 'convection up', HOT) +
    lab(300, 168, 'gió giúp thêm', 'wind helps more', WIND) +
    lab(100, 228, 'khí mát vào', 'cool air in', COOL) +
    lab(300, 228, 'không leo mái', 'stay off roofs', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    workshop(48, 86, 150, 70, '#ffedd5') +
    turbine(123, 60, 18, false) +
    dot(198, 44, 10, '#fde047', AMBER, 1.8) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'trưa đứng gió, khí có ra?', 'calm noon: does air exit?', BLUE),
    246
  );

  var figC2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    roofLine(38, 118, 208) + turbine(136, 90, 20, false) +
    go(32, 74, 96, 74, WIND, 2.5) + go(32, 92, 102, 92, WIND, 3.5) + go(32, 110, 108, 110, WIND, 4.5) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'thử gió mạnh hơn sao chắc?', 'how test faster wind?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    rect(42, 62, 66, 62, '#f8fafc', LINE, 1.8, 6) +
    rect(134, 62, 66, 62, '#f8fafc', LINE, 1.8, 6) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'chuyện nào nhờ đối lưu?', 'which uses convection?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    rect(48, 86, 150, 70, '#fff7ed', LINE, 2.2, 4) +
    roofLine(40, 86, 206) + turbine(123, 60, 18, false) +
    go(26, 60, 86, 60, WIND, 4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Duy nhầm ở đâu?', 'where is Duy wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    rect(46, 78, 132, 78, '#fff7ed', LINE, 2, 4) +
    roofLine(38, 78, 186) +
    turbine(112, 54, 16, false) +
    turbine(202, 136, 16, false) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'gắn sát nền sẽ ra sao?', 'near the floor: then what?', RED),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#f8fafc', LINE, 2, 10, ' class="p4-tile"') +
    lab(101, 38, '10 × 6 × 4 m', '10 × 6 × 4 m', INK) +
    rect(206, 14, 186, 64, '#e0f2fe', BLUE, 2, 10, ' class="p4-tile"') +
    same(299, 54, '80 m³/h', BLUE) +
    rect(8, 88, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 112, '2 quả cầu', '2 turbines', AMBER) +
    rect(206, 88, 186, 64, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(299, 112, 'đổi ra phút?', 'in minutes?', GREEN) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'mấy phút bằng thể tích kho?', 'how many min to match?', RED),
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
      ['A', '0,5 m/s', '0.5 m/s', '60 m³/giờ', '60 m³/h'],
      ['B', '2,5 m/s', '2.5 m/s', '300 m³/giờ', '300 m³/h'],
      ['C', '0,8 m/s', '0.8 m/s', '220 m³/giờ', '220 m³/h'],
      ['D', '1,6 m/s', '1.6 m/s', '140 m³/giờ', '140 m³/h']
    ];
    var s = lab(52, 28, 'Loại', 'Type', INK) +
      lab(170, 28, 'Gió quay', 'Min wind', WIND) +
      lab(314, 28, 'Khí ra', 'Air out', BLUE) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#cbd5e1', 1.4, 6) +
        same(52, y0 + 37, r[0], INK) +
        lab(170, y0 + 24, r[1], r[2], INK) +
        lab(314, y0 + 24, r[3], r[4], INK);
    });
    return card(s + lab(200, 340, 'loại nào đạt cả hai mức?', 'which type meets both?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    workshop(30, 92, 82, 62, '#f8fafc') + turbine(71, 68, 15, false) +
    workshop(134, 92, 82, 62, '#ffedd5') + turbine(175, 68, 15, false) +
    go(22, 44, 66, 44, WIND, 3.5) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'sao bên phải nóng hơn 4 °C?', 'why 4 °C hotter on right?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(34, 82, 50, 68, '#fef3c7', LINE, 1.8, 4) + rect(32, 136, 6, 12, '#e0f2fe', COOL, 1.6) +
    rect(98, 82, 50, 68, '#fef3c7', LINE, 1.8, 4) + rect(96, 128, 6, 20, '#e0f2fe', COOL, 1.6) +
    rect(162, 82, 50, 68, '#fef3c7', LINE, 1.8, 4) + rect(160, 120, 6, 28, '#e0f2fe', COOL, 1.6) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so cửa rộng sao công bằng?', 'how test wider low vents?', BLUE),
    246
  );

  var figA3 = card(
    rect(20, 24, 210, 138, '#f8fafc', LINE, 2, 10) +
    roofLine(34, 96, 216) +
    turbine(162, 70, 18, false) +
    dot(114, 80, 11, '#f59e0b', INK, 1.8) +
    path('M48,154 L70,104 M64,154 L86,104 M53,140 H69 M59,126 H75 M65,112 H81', SLATE, 2.2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 198, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    238
  );

  var altConv = q('Hai khung: bên trái không khí nóng màu cam bay lên qua quả cầu; bên phải gió xanh ngọc đẩy các lá thép quay.',
    'Two frames: left orange hot air rising through the turbine; right teal wind spinning the curved fins.');
  var altFlow = q('Sơ đồ dòng đối lưu trong xưởng: không khí mát vào cửa thấp, không khí nóng bay lên ra khỏi quả cầu trên mái.',
    'Workshop convection diagram: cool air enters the low opening, hot air rises out through the roof turbine.');
  var altReal = q('Hai khung số thật: quả cầu quay khi gió trên 0,7 m/s; chênh 10 °C ngang gió khoảng 1 m/s.',
    'Two real-number boxes: starts spinning above 0.7 m/s wind; 10 °C difference matches ~1 m/s wind.');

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
    id: 'p8-roof-spinner',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Sự truyền nhiệt: vì sao quả cầu bạc trên mái xưởng tự quay không cần điện và đưa được không khí nóng ra ngoài?',
      'An extension on Heat Transfer: why does the silver roof turbine spin without electricity and move hot air out of a workshop?'),
    terms: [
      q('đối lưu', 'convection'),
      q('khối lượng riêng', 'density'),
      q('áp suất', 'pressure'),
      q('năng lượng nhiệt', 'thermal energy'),
      q('nở vì nhiệt', 'thermal expansion'),
      q('trọng lượng', 'weight')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tre Lá Xanh', verified: '2027-01-01',
        title: q('Quả cầu thông gió có hiệu quả không?', 'Are roof turbine vents effective? (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=2BaE5eAfYkQ' },
      { kind: 'video', lang: 'en', source: 'Small Things', verified: '2027-01-01',
        title: q('Quả cầu thông gió hoạt động ra sao (tiếng Anh)', 'Whirlybird Roof Vents Explained: How They Work'),
        url: 'https://www.youtube.com/watch?v=5Zh3E-ruOHg' }
    ],
    steps: {
      hook: {
        scenario: q('Ngồi sau xe ba chạy ngang xưởng mộc, con thấy trên mái tôn có mấy quả cầu bạc lá thép cong quay tít dưới nắng. Ba nói nó không hề có dây điện nào.',
          'Riding behind Dad past a woodshop, you spot silver balls with curved steel fins spinning fast on the metal roof. Dad says there are no power wires at all.'),
        prompt: q('Không có dây điện thì cái gì làm quả cầu bạc quay và nó quay để làm chi?',
          'With no power wires, what makes the silver ball spin and what is it doing?'),
        figure: { svg: figHook, alt: q('Mái xưởng tôn xanh với hai quả cầu bạc dưới gió ngang, bên phải là khung dấu hỏi.', 'Blue metal workshop roof with two silver turbines in crosswind beside a question mark box.') },
        options: [
          { text: q('Pin mặt trời giấu bên trong chạy mô tơ để thổi gió mát xuống xưởng', 'Hidden solar batteries run a motor to blow cool air down inside') },
          { text: q('Gió trời và không khí nóng bay lên đẩy nó quay, đưa khí nóng ra', 'Outdoor wind and rising hot air spin it to vent hot air outside') },
          { text: q('Ánh nắng làm lá thép giãn mạnh rồi tự bật vòng quay xua bụi trên mái', 'Sunlight expands the steel fins so they spring around sweeping roof dust') }
        ],
        answer: 1,
        reveal: q('Không khí nóng dưới mái nở ra, nhẹ hơn nên bay lên lỗ mái, còn gió đẩy lá thép cong quay làm áp suất trong quả cầu giảm để đưa khí nóng ra ngoài.',
          'Hot air under the roof expands, becomes lighter, and rises to the roof hole; wind spins the curved fins, lowering pressure inside to help vent hot air.')
      },
      explore: {
        intro: q('Xưởng mẫu đưa ra 100 m³ không khí mỗi giờ ở trò 1 là tình huống giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The 100 m³ per hour workshop in game 1 is a supposed model. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'p8-roof-spinner/lab',
        tasks: [
          { id: 'p8qc-t1', auto: true, text: q('Mở Ra nhiều hay ra ít? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More air out or less? Get 4 cases right on the first guess.') },
          { id: 'p8qc-t2', auto: true, text: q('Mở Bộ phận này để làm gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What is this part for? Get 4 cases right on the first guess.') },
          { id: 'p8qc-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm lượng khí ra nhiều hơn, ít hơn hay gần như vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes vent more air, less air, or about the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Hai thứ cùng giúp quả cầu chạy mà không cần điện', 'Two things that drive the turbine with no electricity'),
            items: [
              { svg: figConvect, alt: altConv,
                text: q('Khí dưới mái nóng lên, **nở vì nhiệt**, **khối lượng riêng** nhỏ hơn nên bay lên theo dòng **đối lưu** qua khe.', 'Air under the roof warms, undergoes **thermal expansion**, drops in **density**, and rises by **convection** through gaps.') },
              { svg: figFlow, alt: altFlow,
                text: q('Gió đẩy lá cong quay làm **áp suất** trong quả cầu nhỏ hơn trong xưởng; khí mát tràn vào từ cửa thấp.', 'Wind spins the curved fins, lowering **pressure** inside the ball below workshop pressure; cool air enters low.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Trong quả cầu có giấu mô tơ điện? Không: năng lượng lấy từ gió đẩy lá cong và không khí nóng bay lên.', 'Is an electric motor hidden inside? No: energy comes from wind pushing curved fins and rising hot air.') },
          {
            type: 'check',
            question: mc('p8qc-c1', 'explain',
              q('Giả sử trưa đứng gió, lá cây ngoài sân không nhúc nhích, trong xưởng nóng hơn ngoài trời 12 °C; quả cầu quay chầm chậm. Khí nóng có ra ngoài được không, vì sao?',
                'Suppose it is a calm noon with still leaves, 12 °C hotter inside than outside, and the ball spins slowly. Does hot air still leave, and why?'),
              [
                [q('Không, vì phải có gió thổi mạnh thì các khe giữa lá thép mới mở ra', 'No, because strong wind is needed to push the steel fin gaps open'),
                  q('Các khe giữa lá thép được uốn cố định sẵn hay phải chờ gió thổi mới mở ra?', 'Are the gaps between steel fins permanently open, or do they need wind to open?')],
                [q('Vẫn ra, vì khí nóng nhẹ hơn nên bay lên qua khe hở, chỉ ít hơn lúc có gió', 'Yes: lighter hot air still rises out the gaps, just less than in wind'),
                  q('Không khí nóng nhẹ hơn không khí mát nên vẫn tự bay lên theo đối lưu qua khe hở, dù không có gió trợ lực.', 'Lighter hot air still rises out through the gaps by convection, just at a lower rate without wind.'), true],
                [q('Không, vì quay chậm nên không khí mát trên mái chìm hết xuống chặn lỗ', 'No, because slow spinning lets cool roof air sink down and plug the hole'),
                  q('Khối lượng riêng của không khí nóng dưới mái lớn hơn hay nhỏ hơn không khí ngoài trời?', 'Is the density of hot air under the roof higher or lower than cooler outdoor air?')],
                [q('Có, và khí nóng còn thoát ra nhiều hơn lúc có gió vì không bị luồng gió cản ngang', 'Yes, and even more hot air leaves because crosswind is not blocking it'),
                  q('Gió thổi qua làm áp suất trong quả cầu tăng lên hay giảm xuống so với trong xưởng?', 'Does wind across the ball raise or lower pressure inside compared to the workshop?')]
              ],
              q('Dù đứng gió, không khí nóng trong xưởng vẫn có khối lượng riêng nhỏ hơn ngoài trời nên tự bay lên qua các khe hở; chỉ là lượng khí ra ít hơn lúc có gió giúp thêm.',
                'Even in calm air, hotter workshop air has lower density than outdoor air so it rises through the gaps, just less than when wind assists.'),
              { svg: figC1, alt: q('Xưởng nắng giữa trưa không có mũi tên gió, quả cầu trên mái và khung dấu hỏi.', 'Sunny workshop at calm noon with no wind arrows, roof turbine, and a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật về gió và độ chênh nhiệt độ', 'Two real numbers on wind and temperature difference'),
            items: [
              { svg: figRealNum, alt: altReal,
                text: q('Thí nghiệm tại Nhật Bản (2010): quả cầu bắt đầu quay khi gió mạnh hơn khoảng 0,7 m/s.', 'A 2010 Japan test found the turbine starts spinning once wind exceeds about 0.7 m/s.') },
              { svg: figFlow, alt: altFlow,
                text: q('Thí nghiệm tại Hàn Quốc (2017): trong nhà nóng hơn ngoài 10 °C đẩy khí ngang gió khoảng 1 m/s.', 'A 2017 Korea test found a 10 °C indoor warmth difference drives airflow like ~1 m/s wind.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Quả cầu thổi gió mát vô nhà? Không: nó cho không khí nóng thoát ra trên mái, còn khí mát vô từ cửa thấp.', 'Does the ball blow cool air inside? No: it lets hot air exit at the roof while cool air enters low.') },
          {
            type: 'check',
            question: mc('p8qc-c2', 'real-world',
              q('Giả sử nhóm kĩ sư muốn biết gió mạnh hơn có làm quả cầu đưa nhiều khí ra hơn không. Cách thử nào chắc nhất?',
                'Suppose engineers want to know if stronger wind makes a turbine vent more air. Which test is clearest?'),
              [
                [q('Tăng gió mạnh hơn đồng thời thay luôn quả cầu cỡ to hơn để đo lượng khí', 'Raise the wind speed while swapping in a larger turbine model to measure flow'),
                  q('Đổi cùng lúc cả gió lẫn cỡ quả cầu thì sao biết lượng khí tăng do gió hay do cỡ quả?', 'Changing both wind speed and turbine size mixes two causes at once, right?')],
                [q('Đo gió nhẹ vào lúc sáng sớm rồi đo gió mạnh vào giữa trưa nắng', 'Measure light wind early in the morning and strong wind at sunny noon'),
                  q('Giữa sáng sớm và trưa nắng thì nhiệt độ trong phòng có giữ nguyên giống nhau không?', 'Does indoor temperature stay the same between early morning and sunny noon?')],
                [q('Đứng nhìn đếm số vòng quay bằng mắt rồi ước lượng khí thoát ra', 'Watch and count spins by eye to estimate the airflow leaving'),
                  q('Số vòng quay có cho con biết bao nhiêu mét khối khí đã đi ra không?', 'Does a spin count tell you how many cubic metres of air left?')],
                [q('Cùng quả cầu, phòng, độ nóng; đổi gió 1, 2, 3 m/s, đo khí, 5 lần/mức', 'Same ball, room, and heat; test 1, 2, 3 m/s wind, measure flow 5 times each'),
                  q('Giữ nguyên quả cầu, phòng, độ nóng và chỉ đổi tốc độ gió kèm lặp 5 lần giúp so sánh chắc chắn.', 'Keeping ball, room, and heat fixed while varying wind with 5 repeats gives a clear test.'), true]
              ],
              q('Để kiểm chứng chắc chắn, cần giữ nguyên quả cầu, phòng và nhiệt độ bên trong, chỉ đổi gió ở 1, 2, 3 m/s và đo lượng khí ra 5 lần cho mỗi mức.',
                'A clear test keeps the same turbine, room, and indoor heat, varies only wind at 1, 2, and 3 m/s, and measures airflow 5 times at each speed.'),
              { svg: figC2, alt: q('Quả cầu trên mái tôn với ba mũi tên gió dài dần và khung dấu hỏi.', 'Roof turbine with three wind arrows of growing length beside a question mark box.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không leo lên mái: mái tôn trơn và mỏng, dễ té hay lọt xuống. Đồ rớt trên mái thì gọi người lớn, đừng tự lấy.',
            'Stay off roofs: metal sheets are slippery and thin, risking falls. If something lands on the roof, call an adult.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: đối lưu đẩy khí nóng lên, gió giúp thêm, khí mát vào cửa thấp và không leo mái.', 'Summary: convection lifts hot air, wind helps, cool air enters low, and stay off roofs.') },
        keyPoints: [
          { svg: figConvect, alt: altConv, text: q('Khí nóng nở ra, nhẹ hơn nên bay lên qua quả cầu.', 'Hot air expands, gets lighter, and rises out the turbine.') },
          { svg: figFlow, alt: altFlow, text: q('Gió đẩy lá cong quay, giảm áp suất để hút thêm khí.', 'Wind spins curved fins, lowering pressure to vent more air.') },
          { svg: figRealNum, alt: altReal, text: q('Gió trên 0,7 m/s đã quay; chênh 10 °C ngang gió 1 m/s.', 'Spins above 0.7 m/s wind; 10 °C diff matches 1 m/s wind.') },
          { svg: figHook, alt: q('Mái tôn cao cần an toàn, không leo trèo.', 'High metal roof requiring safety, never climb.'), text: q('Không leo mái tôn trơn mỏng; đồ rớt gọi người lớn.', 'Stay off slippery thin roofs; call an adult for fallen items.') }
        ],
        links: [
          { lesson: 'p8-heat-transfer', note: q('Nối với bài Sự truyền nhiệt: không khí nóng bay lên mang năng lượng nhiệt theo là đối lưu.', 'Links to Heat transfer: rising warm air carrying thermal energy is convection.') },
          { lesson: 'p8-density', note: q('Nối với bài Khối lượng riêng: không khí nóng nở ra có khối lượng riêng nhỏ hơn nên nổi lên trên.', 'Links to Density: warm expanded air has lower density, so it rises above cooler air.') }
        ]
      },
      practice: {
        questions: [
          mc('p8qc-p1', 'connect',
            q('Nối với bài Sự truyền nhiệt: không khí nóng bay lên mang nhiệt theo là đối lưu. Chuyện nào dưới đây cũng nhờ đối lưu?',
              'Link to Heat transfer: rising warm air carrying heat is convection. Which event below also works by convection?'),
            [
              [q('Nước trong ấm đun từ đáy mà nóng đều dần lên tới mặt trên', 'Water in a kettle heated at the bottom warming all the way up'),
                q('Nước nóng ở đáy nở ra, nhẹ hơn nên nổi lên trên, nước nguội chìm xuống tạo thành dòng đối lưu.', 'Heated bottom water expands, rises, and cooler water sinks to form a convection current.'), true],
              [q('Cán muỗng kim loại nóng dần lên khi cắm đầu muỗng vô tô canh', 'A metal spoon handle warming up when its bowl sits in hot soup'),
                q('Nhiệt đi dọc cái cán; kim loại trong cán có chảy thành dòng không?', 'Heat runs along the handle; does the metal itself flow in a stream?')],
              [q('Đứng cạnh bếp than đang cháy thấy rát nóng ở phía mặt mình', 'Standing beside a glowing charcoal stove and feeling heat on your face'),
                q('Con đứng bên cạnh chứ không ở phía trên bếp; không khí nóng thì bay về hướng nào?', 'You stand beside the stove, not above it; which way does hot air go?')],
              [q('Xoa nhanh hai lòng bàn tay vào nhau vào sáng lạnh thấy ấm lên', 'Rubbing both palms together briskly on a cold morning to warm them'),
                q('Hơi ấm ở đây sinh ra từ đâu, có dòng khí hay dòng nước nào mang tới không?', 'Where does this warmth come from, and does any flowing air or water carry it?')]
            ],
            q('Đun nước từ đáy ấm làm lớp nước nóng nở ra, nhẹ hơn và nổi lên trên, tạo dòng đối lưu làm nóng cả ấm — cùng cơ chế với không khí nóng bay lên mái xưởng.',
              'Heating water from below makes warmer water expand and rise, forming a convection current—the same mechanism as warm air rising to a workshop roof.'),
            { svg: figP1, alt: q('Hai khung trung tính tượng trưng hiện tượng truyền nhiệt bên cạnh khung dấu hỏi.', 'Two neutral boxes representing heat transfer cases beside a question mark box.') }),
          mc('p8qc-p2', 'find-error',
            q('Bạn Duy nói: “Quả cầu quay càng nhanh thì chắc chắn xưởng càng mát, khỏi cần mở cửa nào hết.” Bạn Duy nhầm ở đâu?',
              'Duy says: “The faster the ball spins, the cooler the shop gets, with no need to open any door.” Where is Duy wrong?'),
            [
              [q('Nhầm vì quả cầu quay nhanh thì các lá thép cọ xát làm xưởng nóng thêm', 'Wrong because fast spinning rubs the steel fins and heats the shop more'),
                q('Trục quay có ổ bi trơn; chút ma sát ở đó có đủ làm nóng cả xưởng không?', 'The shaft turns on smooth bearings; can that little friction heat a whole shop?')],
              [q('Nhầm vì quay càng nhanh thì các khe giữa lá thép càng hẹp lại', 'Wrong because the faster it spins, the narrower the fin gaps become'),
                q('Lá thép hàn cứng rồi thì khe giữa chúng có đổi bề rộng khi quay không?', 'If the fins are welded in place, can the gaps change width while spinning?')],
              [q('Nhầm vì khí ra mà không có cửa thấp cho khí mát vô thì dòng khí gần như đứng lại', 'Wrong: without a low opening for cool air to enter, airflow nearly stalls'),
                q('Không khí nóng thoát lên trên cần không khí mát tràn vào từ cửa thấp thay chỗ thì dòng đối lưu mới chạy thông.', 'Hot air leaving above needs cool air entering a low opening to keep convection flowing.'), true],
              [q('Nhầm vì quả cầu quay nhanh sẽ thổi ngược hết không khí nóng từ trên mái xuống nền nhà', 'Wrong because fast spinning blows hot roof air straight back down to the floor'),
                q('Nếu khí bị thổi ngược xuống thì lúc mở cửa xưởng có mát được không?', 'If air were blown back down, could the shop ever cool with doors open?')]
            ],
            q('Không khí nóng đi ra ở đỉnh mái phải có không khí mát tràn vào qua cửa thấp thay thế. Nếu đóng kín mọi cửa, không khí không có lối vào nên dòng thoát khí gần như đứng lại.',
              'Hot air escaping the roof must be replaced by cooler air entering low openings. Closing every door leaves no intake, so airflow nearly stops.'),
            { svg: figP2, alt: q('Xưởng đóng kín hoàn toàn không có cửa thấp, quả cầu trên mái dưới gió và khung dấu hỏi.', 'A fully sealed workshop with no low door, a roof turbine in wind, and a question mark box.') }),
          mc('p8qc-p3', 'what-if',
            q('Giả sử xưởng gắn quả cầu y hệt ở vách tường sát nền nhà thay vì trên đỉnh mái. Không khí nóng thoát ra nhiều hay ít hơn?',
              'Suppose a workshop mounts an identical turbine low on the wall near the floor instead of the roof peak. Does more or less hot air escape?'),
            [
              [q('Nhiều hơn hẳn, vì sát nền gió thổi mạnh hơn trên đỉnh mái tôn', 'Much more, because outdoor wind blows stronger near the floor than on the roof'),
                q('Không khí nóng trong xưởng dồn ở gần nền nhà hay dồn lên sát đỉnh mái?', 'Does hot air inside a workshop pool near the floor or collect near the roof?')],
              [q('Y hệt như nhau, vì quả cầu cùng cỡ thì gắn ở đâu cũng hút khí như nhau', 'Exactly the same, because identical turbines vent the same anywhere'),
                q('Lớp không khí ở sát nền và lớp không khí sát đỉnh mái có cùng nhiệt độ không?', 'Are the air layers near the floor and near the roof peak at the same temperature?')],
              [q('Nhiều hơn một chút, vì không khí nóng nặng nên chìm xuống sát nền nhà', 'Slightly more, because hot air is heavy and sinks down to the floor'),
                q('Khi nóng lên, không khí nở ra nên khối lượng riêng lớn hơn hay nhỏ hơn không khí mát?', 'When heated, air expands—is its density higher or lower than cool air?')],
              [q('Ít hơn hẳn, vì không khí nóng dồn ở trên cao còn sát nền là khí mát', 'Far less, because hot air pools high up while cool air stays near the floor'),
                q('Không khí nóng nhẹ hơn nên bay lên tích tụ sát mái; đặt quả cầu sát nền chỉ gặp lớp khí mát hơn.', 'Lighter hot air rises to the roof peak, so a floor-level turbine sits in cooler air instead.'), true]
            ],
            q('Không khí nóng nở ra, nhẹ hơn nên dồn lên trên cao sát mái, còn gần nền là không khí mát. Gắn quả cầu sát nền làm lượng không khí nóng thoát ra ít hơn hẳn.',
              'Hot air expands, rises, and collects under the roof while cooler air stays low. Mounting the turbine near the floor vents far less hot air.'),
            { svg: figP3, alt: q('Xưởng có một quả cầu trên đỉnh mái và một quả cầu gắn ở tường sát nền, kèm dấu hỏi.', 'Workshop with one turbine on the roof peak and another low on the wall beside a question mark.') }),
          {
            id: 'p8qc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử phòng kho dài 10 m, rộng 6 m, cao 4 m. Một quả cầu đưa ra 80 m³ khí mỗi giờ; kho gắn 2 quả cầu. Sau mấy phút lượng khí ra bằng thể tích phòng?',
              'Suppose a storeroom is 10 m long, 6 m wide, 4 m high. One turbine vents 80 m³ of air per hour, and the room has 2 turbines. After how many minutes does vented air match room volume?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu: kho 10 × 6 × 4 m, một quả cầu 80 m³ mỗi giờ, gắn 2 quả cầu, hỏi số phút.', 'Four tiles: 10 × 6 × 4 m room, 1 ball 80 m³/h, 2 turbines, asking for minutes.') },
            answer: 90, tolerance: 0, unit: q('phút', 'min'),
            commonErrors: [
              { value: 1.5, feedback: q('Con số này đang tính bằng giờ hay bằng phút? Đề hỏi đơn vị nào?', 'Is this number in hours or minutes? Which unit is asked for?') },
              { value: 180, feedback: q('Con đã tính đủ số quả cầu gắn trên mái kho chưa?', 'Did you count every turbine on the storeroom roof?') },
              { value: 3, feedback: q('Con xem lại hai chỗ: trên mái có mấy quả cầu, và đề hỏi đơn vị nào?', 'Check two things: how many turbines are there, and which unit is asked for?') }
            ],
            wrongFeedback: q('Kho chứa bao nhiêu mét khối khí, và mỗi giờ cả mái đưa ra được bao nhiêu?', 'How many cubic metres does the room hold, and how much does the whole roof vent each hour?'),
            hint: q('Mỗi giờ khí ra được mấy phần của phòng? Từ đó con suy ra thời gian cho trọn phòng.', 'What part of the room leaves each hour? Use that to find the time for the whole room.'),
            explain: q('Thể tích phòng kho = 10 × 6 × 4 = 240 m³. Hai quả cầu đưa ra 2 × 80 = 160 m³ mỗi giờ. Thời gian cần là 240 ÷ 160 = 1,5 giờ = 90 phút.',
              'Room volume = 10 × 6 × 4 = 240 m³. Two turbines vent 2 × 80 = 160 m³ per hour. Time needed = 240 ÷ 160 = 1.5 h = 90 min.')
          },
          {
            id: 'p8qc-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng sau theo đúng thứ tự của dòng không khí làm mát xưởng qua quả cầu.',
              'Put these 5 stages in order for the airflow cooling the workshop through the turbine.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Nắng chiếu làm mái tôn nóng lên', 'Sunlight heats the metal roof') },
              { text: q('Không khí dưới mái nóng lên và nở ra', 'Air under the roof warms up and expands') },
              { text: q('Không khí nóng bay lên tới lỗ tròn dưới quả cầu', 'Hot air rises to the round hole beneath the turbine') },
              { text: q('Không khí nóng lọt qua khe giữa các lá thép ra ngoài', 'Hot air escapes through the gaps between the steel fins') },
              { text: q('Không khí mát ngoài sân tràn vào qua cửa thấp', 'Cool outdoor air flows in through the low opening') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Nắng làm nóng mái tôn khiến không khí bên dưới nóng lên, nở ra, bay lên lỗ mái và thoát qua khe lá thép, kéo không khí mát ngoài sân tràn vào qua cửa thấp.',
              'Sun heats the roof, warming air beneath so it expands, rises to the roof hole, exits through the fin gaps, and draws cool air in through the low opening.')
          },
          mc('p8qc-p6', 'real-world',
            q('Bảng bốn quả cầu giả sử: gió quay 0,5–2,5 m/s; khí ra 60–300 m³/giờ. Xưởng ít gió cần quay từ tối đa 1 m/s và ra ít nhất 200 m³. Chọn loại nào?',
              'Four supposed turbines: start wind 0.5–2.5 m/s; airflow 60–300 m³/h. A low-wind shop needs start wind at most 1 m/s and at least 200 m³ out. Which one?'),
            [
              [q('Loại A, vì bắt đầu quay sớm nhất bảng ở gió 0,5 m/s', 'Type A, because it starts spinning earliest in the table at 0.5 m/s'),
                q('Loại A quay từ 0,5 m/s, nhưng lượng khí 60 m³ mỗi giờ có đạt mức ít nhất 200 m³ không?', 'Type A starts at 0.5 m/s, yet does 60 m³ per hour reach at least 200 m³?')],
              [q('Loại B, vì đưa ra lượng không khí lớn nhất tới 300 m³', 'Type B, because it moves the most air at 300 m³ per hour'),
                q('Loại B đưa ra 300 m³, nhưng cần tới gió 2,5 m/s có đạt yêu cầu nhiều nhất 1 m/s không?', 'Type B vents 300 m³, yet does 2.5 m/s meet the 1 m/s maximum wind start?')],
              [q('Loại C, vì quay từ gió 0,8 m/s và đưa ra 220 m³ mỗi giờ', 'Type C, starting at 0.8 m/s wind and venting 220 m³ per hour'),
                q('Cả hai yêu cầu đều đạt: 0,8 m/s không quá 1 m/s và 220 m³ nhiều hơn 200 m³.', 'Both needs are met: 0.8 m/s is under 1 m/s and 220 m³ is over 200 m³.'), true],
              [q('Loại D, vì cả hai số 1,6 m/s và 140 m³ đều ở mức giữa', 'Type D, since 1.6 m/s and 140 m³ are both mid-range'),
                q('So sánh 1,6 m/s với 1 m/s và 140 m³ với 200 m³: loại D có đạt cột nào không?', 'Compare 1.6 m/s against 1 m/s and 140 m³ against 200 m³: does Type D pass either?')]
            ],
            q('Loại A thoát quá ít (60 m³), loại B cần gió quá mạnh (2,5 m/s), loại D trượt cả hai (1,6 m/s và 140 m³). Chỉ loại C (0,8 m/s; 220 m³) đạt cả hai điều kiện.',
              'Type A vents too little (60 m³), Type B needs too much wind (2.5 m/s), and Type D misses both (1.6 m/s, 140 m³). Only Type C (0.8 m/s, 220 m³) meets both.'),
            { svg: figP6, alt: q('Bảng bốn loại quả cầu giả sử A, B, C, D với gió bắt đầu quay và lượng khí ra mỗi giờ.', 'Table of four supposed turbines A, B, C, D with minimum wind and hourly airflow.') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử về kiểm chứng thông gió mái xưởng và một tình huống an toàn thực tế với mái tôn.',
          'Two supposed roof-ventilation test cases and one real-life metal-roof safety scenario.'),
        questions: [
          mc('p8qc-a1', 'real-world',
            q('Giả sử hai xưởng giống nhau cạnh nhau, mỗi xưởng một quả cầu; quả cầu bên phải đứng im cả khi gió lớn và xưởng phải nóng hơn xưởng trái 4 °C. Nghi gì và kiểm sao?',
              'Suppose two identical shops sit side by side with one turbine each; the right ball stays still even in strong wind and that shop is 4 °C hotter. Suspect what and test how?'),
            [
              [q('Nghi trục bị kẹt; thợ có dây an toàn tra dầu hay thay trục, giữ nguyên cửa, đo 5 trưa', 'Suspect a jammed shaft; a harnessed worker oils or swaps it, keeps doors same, checks 5 noons'),
                q('Gió lớn mà quả cầu đứng im dễ do trục kẹt; thợ có dây an toàn xử lí trục và giữ nguyên cửa để đo lại 5 trưa sẽ kiểm rõ.', 'Staying still in strong wind points to a jammed shaft; a harnessed worker fixing it and rechecking 5 noons confirms it.'), true],
              [q('Nghi mái tôn bên phải sơn màu sáng hơn nhiều; sơn lại mái xưởng phải rồi đo nhiệt độ một lần', 'Suspect a lighter roof on the right; repaint the right roof and measure heat once'),
                q('Hai xưởng giống nhau; vậy chỗ nào trong đề cho thấy có một thứ không chạy như bình thường?', 'The shops are alike; what in the question shows something not working as usual?')],
              [q('Nghi xưởng phải đông người hơn; tắt hết đèn trong cả hai xưởng rồi đo lại sau 5 phút', 'Suspect more workers on the right; switch off all the lights in both shops and check in 5 min'),
                q('Tắt đèn rồi thì con có biết vì sao quả cầu bên phải đứng im không?', 'Would switching off lights tell you why the right turbine stands still?')],
              [q('Nghi gió chỉ thổi qua xưởng trái; lắp thêm hai quạt bàn thổi ra ngoài cửa xưởng phải', 'Suspect wind hits only the left shop; set two desk fans blowing out the right shop door'),
                q('Hai xưởng sát nhau thì gió tới hai mái có khác nhau nhiều không?', 'With the shops side by side, would the wind on the two roofs differ much?')]
            ],
            q('Gió lớn mà quả cầu đứng im là dấu hiệu trục quay bị kẹt, cản luồng khí nóng ra. Thợ có dây an toàn lên tra dầu hoặc thay trục, giữ nguyên các cửa rồi đo lại độ chênh 5 trưa.',
              'Not spinning in strong wind points to a jammed shaft blocking hot air exit. A harnessed worker oils or replaces the shaft, keeps all doors unchanged, and remeasures the gap across 5 noons.'),
            { svg: figA1, alt: q('Hai xưởng giống nhau dưới gió: bên trái mát, bên phải nóng cam kèm khung dấu hỏi.', 'Two identical shops in wind: left cooler, right warm orange beside a question mark box.') }),
          mc('p8qc-a2', 'real-world',
            q('Giả sử lớp con muốn biết cửa thấp mở rộng hơn có làm phòng mô hình bớt nóng không. So sao cho công bằng?',
              'Suppose your class wants to know if a wider low opening keeps a model room cooler. How test fairly?'),
            [
              [q('Dùng ba thùng khác cỡ, đèn khác độ sáng, mở cửa 2, 4, 6 cm rồi đọc sau 5 phút', 'Use three different boxes and lamps, open 2, 4, 6 cm doors, and read after 5 min'),
                q('Khác cỡ thùng và khác đèn sưởi thì biết sao bớt nóng do cửa rộng hay do thùng và đèn?', 'Different box sizes and lamps mix multiple changes so you cannot judge door width.')],
              [q('Cùng thùng giấy, đèn thầy cô bật, lỗ nóc; đổi cửa 2, 4, 6 cm, đo sau 10 phút, 3 lần/mức', 'Same box, teacher-lit lamp, top hole; vary door 2, 4, 6 cm, read at 10 min, 3 times'),
                q('Giữ giống thùng, nguồn nhiệt do thầy cô bật, lỗ nóc và chỉ đổi bề rộng cửa thấp kèm lặp 3 lần sẽ công bằng.', 'Keeping box, teacher-lit lamp, and top hole fixed while varying low door width with 3 repeats is fair.'), true],
              [q('Đổi bề rộng cửa thấp 2, 4, 6 cm đồng thời khoét thêm lỗ trên nóc cho rộng theo', 'Change the low door to 2, 4, 6 cm while also cutting the roof hole wider each time'),
                q('Phòng bớt nóng thì con biết nhờ cửa thấp hay nhờ lỗ nóc không?', 'If the box cools, can you tell whether the low door or the roof hole did it?')],
              [q('Đo cửa 2 cm lúc trời mát buổi sáng, đo cửa 6 cm lúc giữa trưa rồi so hai số với nhau', 'Test the 2 cm door on a cool morning and the 6 cm door at noon, then compare both'),
                q('Buổi sáng với giữa trưa, ngoài bề rộng cửa còn điều gì khác nữa?', 'Between morning and noon, what differs besides the door width?')]
            ],
            q('Để so công bằng, dùng cùng một thùng giấy, cùng bóng đèn sưởi do thầy cô bật và cùng lỗ trên nóc; chỉ đổi bề rộng cửa thấp 2 cm, 4 cm, 6 cm, đọc nhiệt kế sau 10 phút, mỗi mức 3 lần.',
              'A fair test uses the same cardboard box, teacher-lit heating lamp, and top hole, changing only the low door width to 2, 4, and 6 cm and reading the thermometer after 10 min, 3 times each.'),
            { svg: figA2, alt: q('Ba thùng mô hình giống nhau có khe cửa thấp rộng dần, kèm khung dấu hỏi.', 'Three identical model boxes with increasingly wide low openings beside a question mark box.') }),
          {
            id: 'p8qc-a3', type: 'open', kind: 'explain',
            prompt: q('Quả bóng của em nhỏ bay lên mái nhà kho, lăn tới gần quả cầu đang quay; em đòi leo thang lên lấy. Con nói gì và làm gì?',
              'Your younger sibling’s ball lands on the warehouse roof near a spinning turbine, and they want to climb a ladder to get it. What do you say and do?'),
            figure: { svg: figA3, alt: q('Mái tôn có quả bóng gần quả cầu bạc, cái thang dựa dưới mép mái và khung dấu hỏi.', 'Metal roof with a ball near a silver turbine, a ladder leaning below, and a question mark box.') },
            points: [
              q('Ngăn em lại ngay, không cho leo thang lên mái nhà kho.', 'Stop your sibling right away from climbing the ladder onto the roof.'),
              q('Giải thích mái tôn trơn mỏng dễ té lọt và lá thép quay cứa tay.', 'Explain thin slippery roofs risk falls and spinning steel fins cut hands.'),
              q('Đi gọi người lớn lấy bóng và cất thang giúp, không tự khiêng thang.', 'Call an adult to get the ball and put the ladder away; do not carry it yourself.')
            ],
            model: q('Em dừng lại, tuyệt không leo thang lên mái! Mái tôn vừa trơn vừa mỏng, bước lên rất dễ té ngã hoặc lọt mái, còn các lá thép của quả cầu đang quay có thể cứa đứt tay. Tụi mình vô gọi ba hay chú bảo vệ ra lấy bóng cho an toàn.',
              'Stop—do not climb up! The metal roof is slippery and thin, so you could slip or fall through, and the spinning steel fins can cut your hands. Let us call Dad or the guard to get the ball safely.'),
            explain: q('Câu trả lời tốt ngăn em leo thang ngay, nêu rõ nguy cơ té lọt mái tôn và đứt tay vì lá thép quay, rồi gọi người lớn xử lí.',
              'A strong answer stops the climb right away, names fall-through and sharp spinning fin hazards, and calls an adult.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (làm cùng người lớn, không leo trèo, không dùng lửa): cắt một dải giấy mỏng dài khoảng 20 cm; cùng người lớn hé cửa phòng đang mát (hoặc cửa tủ lạnh trong vài giây); cầm dải giấy ở mép trên khe cửa rồi ở mép dưới khe cửa, nhìn giấy bay về phía nào; làm mỗi chỗ 3 lần, kẻ bảng; viết 2 câu: không khí đi ra hay đi vô ở mép trên và mép dưới, và chuyện này giống quả cầu trên mái ở chỗ nào.',
          'At-home task (with an adult, no climbing, no fire): cut a thin paper strip about 20 cm long; with an adult crack open a cool room door (or fridge door for a few seconds); hold the strip at the top gap then the bottom gap and watch which way it bends; repeat 3 times at each spot in a table; write 2 sentences: whether air moves in or out at top and bottom, and how this matches the roof turbine.')
      },
      review: {
        cards: [
          { id: 'p8qc-r1', front: q('Hai thứ nào cùng giúp quả cầu trên mái xưởng hoạt động mà không cần điện?', 'Which two things drive a roof turbine vent with no electricity?'),
            back: q('Không khí nóng dưới mái nở ra, nhẹ hơn nên tự bay lên theo đối lưu, kết hợp với gió ngoài trời đẩy các lá thép cong quay.', 'Hot air under the roof expands and rises by convection, combined with outdoor wind spinning the curved steel fins.') },
          { id: 'p8qc-r2', front: q('Khi quả cầu quay trong gió, áp suất bên trong nó thay đổi ra sao?', 'When the turbine spins in wind, how does pressure inside it change?'),
            back: q('Gió lướt qua và quả cầu quay làm áp suất trong quả cầu nhỏ hơn áp suất trong xưởng, đẩy thêm không khí nóng lên và ra ngoài.', 'Wind and spinning lower pressure inside the ball below workshop pressure, pushing more hot air up and out.') },
          { id: 'p8qc-r3', front: q('Hai con số thật về gió bắt đầu quay và chênh nhiệt độ là gì?', 'What are two real numbers on start wind speed and temperature difference?'),
            back: q('Thí nghiệm Nhật Bản (2010): quay khi gió trên 0,7 m/s. Thí nghiệm Hàn Quốc (2017): chênh 10 °C đẩy khí ngang gió khoảng 1 m/s.', 'Japan test (2010): spins above 0.7 m/s wind. Korea test (2017): a 10 °C difference drives flow like ~1 m/s wind.') },
          { id: 'p8qc-r4', front: q('Vì sao quả cầu trên mái cần có thêm cửa thấp ở chân tường?', 'Why does a roof turbine also need low openings near the floor?'),
            back: q('Quả cầu chỉ cho không khí nóng thoát ra ở trên; phải có cửa thấp để không khí mát ngoài sân tràn vào thay chỗ.', 'The turbine only vents hot air at the top; low openings let cooler outdoor air flow in to replace it.') },
          { id: 'p8qc-r5', front: q('Cần nhớ nguyên tắc an toàn nào khi có đồ rớt lên mái tôn gần quả cầu?', 'What safety rule applies if something lands on a metal roof near a turbine?'),
            back: q('Không leo lên mái vì mái tôn trơn, mỏng dễ té hay lọt xuống và lá thép quay nguy hiểm; luôn gọi người lớn.', 'Stay off roofs because thin slippery sheets risk falls and spinning fins can injure; always call an adult.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
