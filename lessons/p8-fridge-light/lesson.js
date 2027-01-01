/* Lesson: p8-fridge-light — Đèn tủ lạnh: đóng cửa rồi đèn có tắt không? /
 * The fridge light: does it go off when the door closes?:
 * Đèn chỉ sáng khi mạch điện kín. Ở nhiều tủ lạnh, cái nút ở mép khung cửa là một công tắc có lò xo.
 * Cửa mở, lò xo đẩy nút nhô ra, hai miếng kim loại chạm nhau, mạch kín, đèn sáng. Cửa đóng đè nút lún vô,
 * hai miếng kim loại rời nhau, mạch hở, đèn tắt. Công tắc này làm ngược nút chuông nhà: ấn vô thì hở,
 * thả ra thì kín. Nhờ vậy không ai phải nhớ tắt đèn và đèn không toả nhiệt trong tủ lúc đóng cửa.
 * An toàn: Không chui vô tủ lạnh, không thò tay vô ổ đèn. Có người kẹt trong tủ: mở cửa ngay, la to gọi
 * người lớn, gọi 115 hoặc 113. Bài mở rộng của phần Mạch điện, KHTN 8.
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng;
 * bỏ tiền tố giao thức với liên kết ngoài YouTube theo quy định công cụ):
 * - Sears PartsDirect, searspartsdirect.com/diy/article/how-to-replace-a-refrigerator-light-switch [trích]:
 *   cửa đóng đè nút, mạch hở, đèn tắt; mở cửa thì nút nhả ra, đèn sáng; nút kẹt thì đèn sáng hoài.
 * - LG, lg.com/ca_en/support/product-support/troubleshoot/help-library/cs-CT20098040-1351119954529/ [trích]:
 *   mở cửa 7 phút thì đèn tự tắt; có nút điều khiển cả đèn lẫn quạt; một số tủ không dùng nút ấn.
 * - An toàn: CPSC, cpsc.gov/Newsroom/News-Releases/1984/CPSC-Warns-About-Children-Suffocating-In-Old-Unused-Referigerators [trích]
 *   (từ 30/10/1958 tủ lạnh bán ở Mỹ phải đẩy được từ bên trong; tủ bỏ đi phải tháo cửa);
 *   Injury Prevention Centre, esip.injurypreventioncentre.ca/level-3-module/level-3-suffocation-strangulation-choking/ [trích];
 *   QĐ 1166/QĐ-TTg (115/113).
 * - Video YouTube (xác minh 2027-01-01): Dạy Nghề Thanh Xuân (https://www.youtube.com/watch?v=wuGDkzfcBR4),
 *   How It Works with Pip (https://www.youtube.com/watch?v=riK_MBWkaeg).
 *
 * Lưu ý số liệu và phạm vi: dùng thuật ngữ vật lí lớp 8, không dùng từ ngoài lớp 8. Mọi tình huống,
 * tủ mẫu trò 1, bảng bốn loại đèn và số liệu trong câu hỏi (trừ 7 phút của LG và ngày 30/10/1958) đều là giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-fridge-light/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, poly = D.poly,
    lampIcon = D.lampIcon, fridgeBox = D.fridgeBox, switchDiag = D.switchDiag;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    LINE = '#334155', SURF = '#0284c7', LIQ_PALE = '#e0f2fe',
    SLATE = '#64748b', AMBER = '#d97706', ORANGE = '#f97316', NAVY = '#1e3a8a', YELLOW = '#facc15';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (J|kJ|lm|cm|phút|giây|giờ|lần|lượt|câu|nút|bóng|tủ|cánh)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (J|kJ|lm|cm|min|minutes?|s|sec|seconds?|h|hours?|times?|trials?|cases?|switches?|bulbs?|fridges?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || SURF, w || 5); }

  /* ---------- hook figure: open fridge lit -> closed fridge ? ---------- */
  var figHook = card(
    fridgeBox(32, 34, 78, 122, { open: true, lit: true, btnOut: true }) +
    go(152, 96, 194, 96, SURF, 5) +
    fridgeBox(212, 34, 82, 122, { open: false, btnOut: false }) +
    same(342, 106, '?', RED, 36) +
    lab(94, 198, 'cửa mở: sáng', 'open: lit', AMBER) +
    lab(286, 198, 'đóng cửa: ?', 'closed: ?', BLUE),
    240
  );

  /* ---------- chain 1 (BEFORE c1): open door -> spring out, closed circuit; closed door -> pressed in, open circuit; opposite of doorbell; no waste heat ---------- */
  var figDoorOpen = card(
    fridgeBox(26, 36, 76, 118, { open: true, lit: true, btnOut: true }) +
    go(146, 96, 178, 96, GREEN, 4.5) +
    switchDiag(190, 44, 184, 104, false) +
    lab(92, 198, 'cửa mở: nhô', 'open: out', ORANGE) +
    lab(282, 198, 'mạch kín: sáng', 'closed: lit', GREEN),
    240
  );

  var figDoorShut = card(
    fridgeBox(36, 36, 84, 118, { open: false, btnOut: false }) +
    go(136, 96, 176, 96, RED, 4.5) +
    switchDiag(190, 44, 184, 104, true) +
    lab(92, 198, 'đóng: đè nút', 'shut: pressed', ORANGE) +
    lab(282, 198, 'mạch hở: tắt', 'open: off', RED),
    240
  );

  var figReverseBell = card(
    rect(18, 34, 168, 120, '#ffffff', SLATE, 2, 10) +
    dot(102, 78, 16, '#dbeafe', BLUE) +
    lab(102, 120, 'ấn: kín', 'press: on', BLUE) +
    rect(214, 34, 168, 120, '#fff7ed', ORANGE, 2, 10) +
    rect(288, 66, 20, 24, ORANGE, '#9a3412', 1.8, 3) +
    lab(298, 120, 'ấn: hở', 'press: off', ORANGE) +
    lab(102, 198, 'nút chuông', 'doorbell', BLUE) +
    lab(298, 198, 'nút tủ lạnh', 'fridge switch', ORANGE),
    240
  );

  var figNoHeat = card(
    fridgeBox(34, 36, 86, 118, { open: false, btnOut: false }) +
    go(136, 96, 176, 96, BLUE, 4.5) +
    rect(190, 40, 188, 110, LIQ_PALE, SURF, 2, 10) +
    lampIcon(232, 95, 16, false) +
    lab(310, 90, 'ít nhiệt', 'less heat', BLUE) +
    lab(92, 198, 'tự tắt đèn', 'auto off', NAVY) +
    lab(284, 198, 'giữ tủ lạnh', 'stays cold', BLUE),
    240
  );

  /* ---------- real numbers visual card (exact y specs) ---------- */
  var figRealNum = card(
    lab(200, 26, 'Hai con số thật', 'Two real numbers', BLUE) +
    rect(18, 62, 364, 58, LIQ_PALE, SURF, 2, 10) +
    lab(200, 86, 'Mở lâu: ~7 phút tự tắt', 'Open long: ~7 min off', BLUE) +
    rect(18, 132, 364, 58, '#dcfce7', GREEN, 2, 10) +
    lab(200, 154, '30/10/1958: đẩy từ trong', '30/10/1958: push inside', GREEN),
    208
  );

  /* ---------- chain 2 (BEFORE c2): safety ---------- */
  var figFridgeSafe = card(
    fridgeBox(32, 36, 84, 118, { open: false, btnOut: false }) +
    go(132, 96, 168, 96, RED, 4.5) +
    rect(182, 36, 200, 118, '#dcfce7', GREEN, 2.2, 10) +
    same(282, 80, '115 · 113', RED, 22) +
    lab(282, 114, 'mở cửa ngay', 'open at once', GREEN) +
    lab(92, 198, 'cấm chui vô', 'never climb in', RED) +
    lab(282, 198, 'gọi người lớn', 'call adults', GREEN),
    240
  );

  /* ---------- summary diagram ---------- */
  var figSummary = card(
    fridgeBox(24, 24, 62, 96, { open: true, lit: true, btnOut: true }) +
    go(128, 72, 164, 72, ORANGE, 4.5) +
    fridgeBox(178, 24, 70, 96, { open: false, btnOut: false }) +
    go(260, 72, 294, 72, NAVY, 4.5) +
    lampIcon(338, 72, 22, false) +
    path('M20,138 H380', '#cbd5e1', 2) +
    path('M200,146 V268', '#cbd5e1', 2) +
    lab(100, 176, 'mở: mạch kín', 'open: closed', GREEN) +
    lab(300, 176, 'đóng: mạch hở', 'shut: open', ORANGE) +
    lab(100, 234, 'ngược chuông', 'opposite bell', BLUE) +
    lab(300, 234, 'cấm chui, 115', 'no climb, 115', RED),
    276
  );

  /* ---------- question figures (neutral frames, NO answers shown!) ---------- */
  var figC1 = card(
    rect(14, 24, 166, 134, '#ffffff', SLATE, 2.2, 10) +
    lampIcon(64, 76, 16, true) +
    dot(132, 76, 18, LIQ_PALE, NAVY) +
    rect(129, 61, 6, 30, NAVY, null, 0, 3) +
    rect(117, 73, 30, 6, NAVY, null, 0, 3) +
    rect(88, 122, 20, 16, ORANGE, '#9a3412', 1.6, 3) +
    go(192, 92, 230, 92, ORANGE, 5) +
    rect(242, 24, 144, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 36) +
    lab(200, 198, 'một nút làm hai việc ngược?', 'one switch, two opposite?', BLUE),
    244
  );

  var figC2 = card(
    rect(14, 24, 166, 134, '#ffffff', SLATE, 2.2, 10) +
    fridgeBox(54, 36, 84, 110, { open: false, btnOut: false }) +
    go(192, 92, 230, 92, BLUE, 5) +
    rect(242, 24, 144, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 36) +
    lab(200, 198, 'kiểm cách nào chắc nhất?', 'which check is surest?', BLUE),
    244
  );

  var figP1 = card(
    rect(20, 24, 156, 136, '#ffffff', SLATE, 2.2, 10) +
    switchDiag(34, 48, 128, 88, true) +
    go(188, 92, 228, 92, BLUE, 5) +
    rect(240, 24, 140, 136, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 104, '?', RED, 36) +
    lab(200, 198, 'chuyện nào cùng kiểu nút?', 'which uses the same switch?', BLUE),
    244
  );

  var figP2 = card(
    rect(20, 24, 156, 136, '#ffffff', SLATE, 2.2, 10) +
    fridgeBox(42, 38, 72, 106, { open: true, lit: false, hideLamp: true, btnOut: true }) +
    go(188, 92, 228, 92, RED, 5) +
    rect(240, 24, 140, 136, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 104, '?', RED, 36) +
    lab(200, 198, 'bạn Tú nhầm ở đâu?', 'where is Tu wrong?', RED),
    244
  );

  var figP3 = card(
    rect(20, 24, 156, 136, '#ffffff', SLATE, 2.2, 10) +
    fridgeBox(42, 38, 72, 106, { open: true, lit: false, hideLamp: true, btnOut: false }) +
    go(188, 92, 228, 92, ORANGE, 5) +
    rect(240, 24, 140, 136, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 104, '?', RED, 36) +
    lab(200, 198, 'nút kẹt lún vô: mở cửa?', 'switch stuck in: open?', ORANGE),
    244
  );

  var figP4 = card(
    rect(14, 16, 180, 62, LIQ_PALE, SURF, 2, 10) +
    lab(104, 42, '10 J / giây', '10 J / sec', BLUE) +
    rect(206, 16, 180, 62, '#fff7ed', ORANGE, 2, 10) +
    lab(296, 42, '1 giờ 30 p', '1 h 30 min', ORANGE) +
    rect(14, 88, 372, 58, '#f1f5f9', SLATE, 2, 10) +
    lab(200, 112, 'đèn sáng suốt thời gian đó', 'bulb stays lit the whole time', INK) +
    lab(200, 188, 'Nhiệt toả ra: ? kJ', 'Heat given off: ? kJ', RED),
    232
  );

  var figP5 = card(
    rect(17, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(44, 108, '1', BLUE, 26) +
    go(74, 99, 92, 99, LINE, 4) +
    rect(95, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(122, 108, '2', BLUE, 26) +
    go(152, 99, 170, 99, LINE, 4) +
    rect(173, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(200, 108, '3', BLUE, 26) +
    go(230, 99, 248, 99, LINE, 4) +
    rect(251, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(278, 108, '4', BLUE, 26) +
    go(308, 99, 326, 99, LINE, 4) +
    rect(329, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(356, 108, '5', BLUE, 26),
    190
  );

  var figP6 = card(
    lab(200, 26, 'Bốn đèn giả sử (J/giây · lm)', 'Four test bulbs (J/s · lm)', BLUE) +
    rect(10, 62, 76, 54, LIQ_PALE, SLATE, 2, 6) + lab(48, 85, 'Đèn', 'Bulb', INK) +
    rect(92, 62, 146, 54, LIQ_PALE, SLATE, 2, 6) + lab(165, 85, 'Nhiệt (J)', 'Heat (J)', INK) +
    rect(244, 62, 146, 54, LIQ_PALE, SLATE, 2, 6) + lab(317, 85, 'Độ sáng', 'Light', INK) +

    rect(10, 122, 76, 56, '#ffffff', SLATE, 2, 6, ' class="trow"') + same(48, 158, 'A', INK, 22) +
    rect(92, 122, 146, 56, '#ffffff', SLATE, 2, 6) + same(165, 158, '1', INK, 22) +
    rect(244, 122, 146, 56, '#ffffff', SLATE, 2, 6) + same(317, 158, '60', INK, 22) +

    rect(10, 182, 76, 56, '#ffffff', SLATE, 2, 6, ' class="trow"') + same(48, 218, 'B', INK, 22) +
    rect(92, 182, 146, 56, '#ffffff', SLATE, 2, 6) + same(165, 218, '38', INK, 22) +
    rect(244, 182, 146, 56, '#ffffff', SLATE, 2, 6) + same(317, 218, '400', INK, 22) +

    rect(10, 242, 76, 56, '#ffffff', SLATE, 2, 6, ' class="trow"') + same(48, 278, 'C', INK, 22) +
    rect(92, 242, 146, 56, '#ffffff', SLATE, 2, 6) + same(165, 278, '2', INK, 22) +
    rect(244, 242, 146, 56, '#ffffff', SLATE, 2, 6) + same(317, 278, '250', INK, 22) +

    rect(10, 302, 76, 56, '#ffffff', SLATE, 2, 6, ' class="trow"') + same(48, 338, 'D', INK, 22) +
    rect(92, 302, 146, 56, '#ffffff', SLATE, 2, 6) + same(165, 338, '3', INK, 22) +
    rect(244, 302, 146, 56, '#ffffff', SLATE, 2, 6) + same(317, 338, '150', INK, 22) +

    lab(200, 386, '≤ 5 J/giây và ≥ 200 lm?', '≤ 5 J/s & ≥ 200 lm?', RED),
    426
  );

  var figA1 = card(
    rect(20, 24, 156, 136, '#1e293b', SLATE, 2.2, 10) +
    fridgeBox(56, 38, 80, 108, { open: false, btnOut: true, slit: true }) +
    go(188, 92, 228, 92, BLUE, 5) +
    rect(240, 24, 140, 136, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 104, '?', RED, 36) +
    lab(200, 198, 'vệt sáng ở mép: nghi gì?', 'light slit: suspect what?', BLUE),
    244
  );

  var figA2 = card(
    rect(14, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    rect(56, 54, 28, 36, ORANGE, '#9a3412', 2, 4) +
    same(70, 136, 'X', BLUE, 22) +
    rect(144, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    rect(186, 54, 28, 36, ORANGE, '#9a3412', 2, 4) +
    same(200, 136, 'Y', ORANGE, 22) +
    rect(274, 24, 112, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 104, '?', RED, 36) +
    lab(200, 198, 'so độ bền X và Y sao?', 'how to test X vs Y?', BLUE),
    244
  );

  /* Neutral a3 figure: old fridge in yard + neutral ? (NO children near/in fridge!) */
  var figA3 = card(
    rect(20, 24, 156, 136, '#ffffff', SLATE, 2.2, 10) +
    fridgeBox(42, 38, 72, 106, { open: true, lit: false, hideLamp: true, btnOut: true }) +
    go(188, 92, 228, 92, SLATE, 5) +
    rect(240, 24, 140, 136, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 104, '?', RED, 36) +
    lab(200, 198, 'tủ cũ ngoài sân: làm gì?', 'old yard fridge: now?', RED),
    244
  );

  var altDoorOpen = q('Tủ lạnh mở cửa, nút cam ở khung nhô ra và sơ đồ công tắc chạm hai đầu dây xanh đậm làm mạch kín, đèn sáng.',
    'Open fridge with orange switch out and switch diagram touching dark-blue wires to close the circuit and light the lamp.');
  var altDoorShut = q('Tủ lạnh đóng cửa đè nút cam lún vô và sơ đồ công tắc tách rời hai đầu dây xanh đậm làm mạch hở, đèn tắt.',
    'Closed fridge pressing the orange switch in and switch diagram separating dark-blue wires to open the circuit.');
  var altReverseBell = q('So sánh nút chuông nhà ấn vô là mạch kín với nút cửa tủ lạnh ấn vô là mạch hở.',
    'Comparing a doorbell button where pressing closes the circuit with a fridge switch where pressing opens it.');
  var altNoHeat = q('Tủ lạnh đóng kín có đèn tắt bên trong giúp bớt toả nhiệt và giữ tủ lạnh lâu hơn.',
    'A closed fridge with its interior lamp off releases less heat and stays cold.');
  var altFridgeSafe = q('Tủ lạnh chỉ mũi tên sang khung an toàn nhắc không chui vô, mở cửa ngay và gọi người lớn, 115 hoặc 113.',
    'A fridge points to a safety panel reminding never to climb inside, open at once, and call adults, 115 or 113.');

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
    id: 'p8-fridge-light',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng vật lí lớp 8. Cửa tủ lạnh đóng kín rồi, đèn bên trong có tắt không?',
      'Grade 8 physics extension. When a fridge door shuts, does the lamp go off—and what switches it?'),
    terms: [
      q('mạch điện kín', 'closed circuit'),
      q('mạch hở', 'open circuit'),
      q('công tắc', 'switch'),
      q('dòng điện', 'electric current'),
      q('dây dẫn', 'wire'),
      q('nguồn điện', 'power source'),
      q('tác dụng phát sáng', 'light effect'),
      q('tác dụng nhiệt', 'thermal effect')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Dạy Nghề Thanh Xuân', verified: '2027-01-01', title: q('Thợ kiểm tra công tắc cửa tủ lạnh (chỉ xem, không làm theo)', 'A technician tests fridge door switches (in Vietnamese, watch only)'), url: 'https://www.youtube.com/watch?v=wuGDkzfcBR4' },
      { kind: 'video', lang: 'en', source: 'How It Works with Pip', verified: '2027-01-01', title: q('Đèn tủ lạnh có tắt thật không? (tiếng Anh)', 'Does the fridge light really turn off?'), url: 'https://www.youtube.com/watch?v=riK_MBWkaeg' }
    ],
    steps: {
      hook: {
        scenario: q('Con mở tủ lạnh lấy chai nước, đèn bên trong sáng trưng. Con khép cửa thiệt chậm, mắt ngó qua khe, tới lúc khe còn chút xíu thì đèn phụt tắt. Ở mép khung tủ có cái nút nhỏ. Bình thường mình bấm nút thì đèn mới sáng, còn cái nút này bị cửa đè vô thì đèn lại tắt.',
          'You open the fridge for a water bottle and the inside lamp glows. Closing the door slowly while peeking through the slit, the lamp suddenly shuts off. A tiny button sits on the door frame—normally pressing a button turns a light on, yet here pressing it turns the lamp off.'),
        prompt: q('Theo con, vì sao khi cánh cửa đóng đè vô cái nút ở khung tủ thì đèn lại tắt?',
          'Why do you think pressing that frame button with the closing door turns the fridge lamp off?'),
        figure: { svg: figHook, alt: q('Tủ lạnh mở cửa có đèn vàng sáng chỉ mũi tên sang tủ lạnh đóng cửa kèm dấu hỏi lớn.', 'An open fridge with a lit yellow lamp points to a closed fridge with a big question mark.') },
        options: [
          { text: q('Cánh cửa che kín ánh sáng bên ngoài nên bóng đèn tự tối đi', 'The closed door blocks outside light so the bulb fades out') },
          { text: q('Nút bị đè lún vô làm hở mạch điện nên đèn tắt ngay', 'Pressing the button opens the circuit so the lamp shuts off') },
          { text: q('Cánh cửa ép hơi lạnh dồn vô làm bóng đèn nguội rồi tắt', 'The door pushes cold air onto the bulb so it cools off') }
        ],
        answer: 1,
        reveal: q('Ở nhiều tủ lạnh, cái nút ở mép khung là **công tắc có lò xo** làm ngược nút chuông nhà: cửa mở thì nút nhô ra làm mạch kín cho đèn sáng; cửa đóng đè nút lún vô làm mạch hở nên đèn tắt.',
          'In many fridges, that frame button is a **spring switch** that works opposite to a doorbell: opening lets it pop out to close the circuit, while shutting pushes it in to open the circuit.')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều dùng tủ lạnh mẫu giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cases in Game 1 use a made-up model fridge. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'p8-fridge-light/lab',
        tasks: [
          { id: 'p8ld-t1', auto: true, text: q('Mở Đèn trong tủ ra sao? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What happens to the fridge light? Get 4 cases right on the first guess.') },
          { id: 'p8ld-t2', auto: true, text: q('Mở Bộ phận nào đây? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which part is this? Get 4 cases right on the first guess.') },
          { id: 'p8ld-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những việc nào làm đèn vẫn tắt, sáng rồi tắt, hay sáng hoài?', 'Answer for yourself, then tick: in Game 1, which changes left the light off, on then off, or always on?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao cửa đóng đè nút vô thì đèn tắt?', 'Why does pressing the door button turn the light off?'),
            items: [
              { svg: figDoorOpen, alt: altDoorOpen,
                text: q('Cửa mở, lò xo đẩy nút nhô ra, hai miếng kim loại chạm nhau, mạch kín, đèn sáng.', 'Opening lets a spring push the switch out, touching two metal contacts to close the circuit.') },
              { svg: figDoorShut, alt: altDoorShut,
                text: q('Cửa đóng đè nút lún vô, hai miếng kim loại rời nhau làm mạch hở, đèn tắt.', 'Shutting presses the switch in, separating the contacts to open the circuit so the light goes off.') },
              { svg: figReverseBell, alt: altReverseBell,
                text: q('Công tắc này làm ngược nút chuông nhà: ấn vô thì mạch hở, thả ra thì mạch kín.', 'This switch works opposite to a doorbell button: pressing opens the circuit, releasing closes it.') },
              { svg: figNoHeat, alt: altNoHeat,
                text: q('Nhờ đèn tự tắt khi đóng cửa, không ai phải nhớ tắt và đèn không toả nhiệt lượng trong tủ.', 'Auto-off means nobody has to switch it off and the lamp does not give off heat inside the closed fridge.') }
            ]
          },
          {
            type: 'check',
            question: mc('p8ld-c1', 'explain',
              q('Giả sử một kiểu tủ có thêm cái quạt thổi hơi lạnh dùng chung nút cửa với đèn: cửa mở thì đèn sáng, quạt đứng; cửa đóng thì đèn tắt, quạt chạy. Vì sao?',
                'Suppose a fridge shares one door switch between its lamp and cold-air fan: door open lights lamp and stops fan; door shut turns lamp off and runs fan. Why?'),
              [
                [q('Cánh cửa đóng lại tạo ra luồng gió mạnh đẩy cánh quạt tự quay theo', 'The closing door creates a breeze strong enough to spin the fan blades'),
                  q('Khi cánh cửa đã đóng đứng yên nhiều giờ sau, luồng gió lúc đóng cửa còn đẩy quạt quay được không?', 'Hours after the door finishes closing, could that brief breeze still keep the fan spinning?')],
                [q('Trong nút có hai đường dây: lún vô thì đường đèn hở, đường quạt kín', 'It holds two paths; pushed in, the lamp path opens and the fan path closes'),
                  q('Một nút có hai đường dây riêng nên khi lún vô, đường đèn hở còn đường quạt lại khép kín.', 'Two separate paths let pressing the switch open the lamp circuit while closing the fan circuit.'), true],
                [q('Bóng đèn nhường hết điện sang cho cái quạt nên đèn bắt buộc phải tắt', 'The bulb hands all its electricity over to the fan so the bulb must shut off'),
                  q('Đèn và quạt có tự nhường điện cho nhau được không? Cửa đóng thì cái gì đã đổi?', 'Can a lamp and a fan hand electricity to each other? What changed when the door shut?')],
                [q('Hơi lạnh tích tụ trong tủ kín làm động cơ quạt bên trong tự quay đều', 'Trapped cold air inside the shut fridge makes the fan motor spin on its own'),
                  q('Hơi lạnh đứng yên thì lấy gì đẩy quạt quay? Động cơ cần có gì mới chạy?', 'Cold air is still, so what would turn the fan? What does a motor need to run?')]
              ],
              q('Bên trong nút cửa đó có hai đường dây riêng. Khi cửa đóng đè nút lún vô, đường dây của đèn bị hở (đèn tắt) còn đường dây của quạt lại kín (quạt chạy).',
                'Inside that door switch are two separate wire paths. Pushing it in opens the lamp path (lamp off) while closing the fan path (fan runs).'),
              { svg: figC1, alt: q('Bóng đèn, quạt và nút cam ở khung bên trái chỉ mũi tên sang ô dấu hỏi xem vì sao một nút làm hai việc ngược nhau.', 'A lamp, fan, and orange button point to a question mark box asking how one switch does two opposite actions.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Đèn tủ lạnh sáng suốt ngày đêm?” Không. Ở nhiều tủ, cửa đóng đè nút làm mạch hở nên đèn tắt.', '“Does the fridge light stay on day and night?” No. In many fridges, shutting the door presses the switch to open the circuit.') },
          {
            type: 'chain',
            title: q('Hai con số thật và quy tắc an toàn', 'Two real numbers and safety rules'),
            items: [
              { svg: figRealNum, alt: q('Hai khung số thật: ở một số tủ LG mở cửa khoảng 7 phút đèn tự tắt; từ 30/10/1958 tủ bán ở Mỹ phải đẩy được từ bên trong.', 'Two real-number boxes: some LG fridges turn the light off after ~7 min open; since 30/10/1958 US fridges must push open from inside.'),
                text: q('Một số tủ LG mở 7 phút đèn tự tắt; từ 30/10/1958 tủ ở Mỹ phải đẩy được từ trong.', 'Some LG fridges shut the light after ~7 min open; since 30/10/1958 US fridges must push open from inside.') },
              { svg: figFridgeSafe, alt: altFridgeSafe,
                text: q('Tủ cũ bỏ đi phải nhờ người lớn tháo cửa vì trẻ từng kẹt bên trong; không chui vô.', 'Adults must remove doors from old fridges because children have been trapped inside; never climb in.') }
            ]
          },
          {
            type: 'check',
            question: mc('p8ld-c2', 'real-world',
              q('Giả sử cả nhà muốn biết chắc đèn tủ lạnh có tắt thật khi cửa đóng kín không. Cách kiểm nào chắc nhất?',
                'Suppose your family wants to know for sure whether the fridge light turns off when shut. Which test is best?'),
              [
                [q('Người lớn để điện thoại quay phim trong tủ, đóng 10 giây, làm 5 lần', 'Adult puts a filming phone inside, shuts 10 s then checks, 5 times'),
                  q('Quay phim bên trong khi cửa đóng kín hẳn 10 giây và lặp lại 5 lần cho bằng chứng trực tiếp, đáng tin.', 'Filming inside with the door fully shut for 10 s across 5 trials gives direct, reliable evidence.'), true],
                [q('Hé cửa tủ lạnh ra một khe thiệt nhỏ rồi ghé mắt ngó thẳng vô bên trong', 'Crack the fridge door open a tiny slit and peek straight inside'),
                  q('Khi con hé cửa ra, cánh cửa có còn đè nút lún hết như lúc đóng kín hoàn toàn không?', 'When you crack the door open, is the door still pressing the switch as far as when fully shut?')],
                [q('Đóng cửa rồi giật mạnh mở cửa thiệt nhanh để nhìn cho kịp lúc đèn còn tắt', 'Shut the door then yank it open fast to catch the lamp still off'),
                  q('Khi cửa vừa bật mở, nút lò xo nhả ra và đèn sáng lên nhanh cỡ nào so với mắt mình?', 'As soon as the door opens, how fast do the spring switch and light react compared with your eyes?')],
                [q('Ra cửa hàng điện máy hỏi nhân viên bán tủ lạnh xem đèn có tắt không', 'Go to an appliance store and ask a salesperson if the light turns off'),
                  q('Người bán hàng có kiểm đúng cái tủ ở nhà mình chưa?', 'Has the salesperson tested the very fridge in your home?')]
              ],
              q('Cách chắc nhất là người lớn đặt điện thoại đang quay phim vô ngăn tủ, đóng kín cửa 10 giây rồi mở ra xem lại, lặp 5 lần để chắc kết quả không ngẫu nhiên.',
                'The surest test is an adult placing a recording phone inside, shutting the door for 10 seconds, then checking the video across 5 trials.'),
              { svg: figC2, alt: q('Tủ lạnh đóng kín chỉ mũi tên sang ô dấu hỏi xem cách nào kiểm chắc đèn có tắt khi cửa đóng.', 'A closed fridge points to a question mark box asking which test best proves the light turns off.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Ấn nút nào thì mạch cũng kín lại?” Không. Có loại công tắc như nút cửa tủ lạnh: ấn vô thì mạch hở.', '“Does pressing any button close the circuit?” No. Switches like a fridge door button open the circuit when pressed.') },
          { type: 'callout', kind: 'model', text: q('Mọi tình huống, tủ mẫu, bảng bốn loại đèn và số câu hỏi (trừ 7 phút và năm 1958) đều giả sử.', 'All scenarios, model fridge, four-bulb table and question numbers (except 7 min and 1958) are made up.') },
          { type: 'callout', kind: 'warning', text: q('Không chui vô tủ lạnh, không thò tay vô ổ đèn. Có người kẹt trong tủ: mở cửa ngay, la to gọi người lớn, gọi 115 hoặc 113.', 'Never climb into a fridge or reach into its lamp socket. If someone is trapped: open the door at once, shout for adults, call 115 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: cửa mở nút nhô làm mạch kín đèn sáng; cửa đóng đè nút làm mạch hở đèn tắt; ngược nút chuông; cấm chui vô tủ.', 'Summary diagram: open door closes circuit (lit); shut door opens circuit (off); opposite of doorbell; never climb inside.') },
        keyPoints: [
          { svg: figDoorOpen, alt: altDoorOpen, text: q('Cửa mở, lò xo đẩy nút nhô ra, mạch kín, đèn sáng.', 'Door open, spring pushes switch out, circuit closes, lamp lights.') },
          { svg: figDoorShut, alt: altDoorShut, text: q('Cửa đóng đè nút lún vô, mạch hở, đèn tắt.', 'Door shut presses switch in, circuit opens, lamp goes off.') },
          { svg: figReverseBell, alt: altReverseBell, text: q('Nút cửa tủ lạnh làm ngược nút chuông: ấn thì hở.', 'A fridge switch works opposite a doorbell: press to open.') },
          { svg: figNoHeat, alt: altNoHeat, text: q('Đèn tự tắt khi đóng giúp bớt toả nhiệt trong tủ.', 'Auto-off when closed avoids releasing heat inside the fridge.') },
          { svg: figFridgeSafe, alt: altFridgeSafe, text: q('Cấm chui vô tủ hay sờ ổ đèn; kẹt thì gọi 115/113.', 'Never climb in or touch sockets; if trapped call 115/113.') }
        ],
        links: [
          { lesson: 'p8-circuits', note: q('Bài Mạch điện nhắc đèn chỉ sáng khi mạch kín có dòng điện; công tắc đóng hay mở làm mạch kín hoặc hở.', 'Simple circuits shows a lamp lights only in a closed loop; switches open or close that path.') },
          { lesson: 'p8-current-effects', note: q('Bài Tác dụng của dòng điện giải thích vì sao bóng đèn vừa phát sáng vừa toả ra một phần nhiệt lượng.', 'Effects of current explains why a glowing bulb gives off both light and some heat.') }
        ]
      },
      practice: {
        questions: [
          mc('p8ld-p1', 'connect',
            q('Nối với bài Mạch điện. Nút cửa tủ lạnh ấn vô thì mạch hở, thả ra thì mạch kín. Chuyện nào cùng kiểu đó?',
              'Link to Simple circuits. Pressing a fridge switch opens the circuit; releasing closes it. Which case works the same way?'),
            [
              [q('Ngón tay ấn giữ nút chuông trước cổng nhà thì chuông mới kêu lên', 'Pressing a doorbell button at the front gate makes the bell ring'),
                q('Ấn nút chuông nhà làm mạch kín hay mạch hở? Có giống kiểu ấn vô thì hở của nút tủ lạnh không?', 'Does pressing a doorbell close or open the circuit—is that the same as press-to-open?')],
              [q('Gạt công tắc trên tường phòng học lên thì bóng đèn trần bật sáng', 'Flipping the classroom wall switch up turns the ceiling lamp on'),
                q('Gạt công tắc tường làm mạch kín đèn sáng, thả tay nó vẫn đứng yên; có tự nhả ra như nút lò xo không?', 'A wall switch stays where flipped—does releasing it pop a spring back to close the circuit?')],
              [q('Cửa tiệm đóng đè nút thì chuông im, khách mở cửa thì chuông lại kêu', 'A shut shop door keeps the chime quiet; opening it makes the chime ring'),
                q('Cửa đóng đè nút làm mạch chuông hở nên im; khách mở cửa thả nút ra làm mạch kín nên chuông kêu.', 'The closed door presses the switch open so it stays quiet; opening releases it to close the circuit and ring.'), true],
              [q('Đẩy nút trượt trên thân đèn pin tới trước thì bóng đèn pin sáng', 'Sliding the torch switch forward turns the handheld torch bulb on'),
                q('Đẩy nút đèn pin tới trước làm mạch kín cho đèn sáng; nó có phải kiểu bị đè vô thì mạch hở không?', 'Sliding a torch switch forward closes the circuit—is that press-to-open?')]
            ],
            q('Nút chuông cửa tiệm đóng đè vô thì mạch hở (chuông im), khách mở cửa thả nút ra thì mạch kín (chuông kêu) — hệt kiểu ấn vô thì hở, thả ra thì kín của nút cửa tủ lạnh.',
              'A shop-door chime switch stays open (quiet) while pressed by the shut door and closes (rings) when released—just like a fridge door switch.'),
            { svg: figP1, alt: q('Sơ đồ công tắc bị ấn làm hở mạch chỉ mũi tên sang ô dấu hỏi xem chuyện nào cùng kiểu ấn vô thì hở.', 'A press-to-open switch diagram points to a question mark box asking which example works the same way.') }),
          mc('p8ld-p2', 'find-error',
            q('Bạn Tú nói: “Đóng cửa thì đèn tắt vì trong tủ lạnh quá, bóng đèn bị nguội nên tắt.” Tú nhầm ở đâu?',
              'Tu says: “Closing the door turns the light off because the fridge is so cold that the bulb cools down.” Where is Tu wrong?'),
            [
              [q('Trong tủ lạnh lúc đóng cửa thật ra ấm hơn không khí ngoài bếp nhiều', 'Inside a closed fridge is actually much warmer than kitchen air'),
                q('Tủ lạnh dùng để làm mát đồ ăn mà; bên trong tủ lúc đóng cửa có ấm hơn bên ngoài không?', 'A fridge cools food—could the closed inside really be warmer than the kitchen?')],
              [q('Hơi lạnh chỉ làm đèn mờ dần, nên đèn phải tắt từ từ mới đúng', 'Cold air only dims the bulb slowly, so it should fade out bit by bit instead'),
                q('Lúc khép cửa, con thấy đèn mờ dần hay phụt tắt một cái?', 'As the door shuts, does the light fade slowly or snap off?')],
              [q('Tủ đóng lâu mới đủ lạnh, nên đèn chỉ tắt sau khi cửa đóng vài phút', 'It takes time to get cold, so the bulb goes off only minutes after closing'),
                q('Lúc khe cửa còn chút xíu thì đèn đã ra sao rồi?', 'What had the lamp already done when only a tiny gap was left?')],
              [q('Mới mở cửa tủ vẫn lạnh y vậy mà đèn sáng liền; tắt là do mạch hở', 'A just-opened fridge is still cold yet lit; the open circuit turns it off'),
                q('Vừa mở cửa ra không khí trong tủ vẫn lạnh như lúc đóng mà đèn sáng ngay; đèn tắt là vì nút bị đè làm hở mạch.', 'Right when opened, the fridge is just as cold yet the lamp lights instantly; shutting off is due to an open circuit.'), true]
            ],
            q('Khi mới mở cửa, trong tủ vẫn lạnh y như lúc vừa đóng mà bóng đèn sáng ngay lập tức. Vậy đèn tắt không phải vì lạnh, mà vì cửa đè nút làm mạch điện hở.',
              'The instant you open the door, the fridge is just as cold yet the lamp lights right away. It goes off because the door opens the circuit, not from cold.'),
            { svg: figP2, alt: q('Tủ lạnh mở cửa chỉ mũi tên đỏ sang ô dấu hỏi xem lời bạn Tú nói đèn tắt vì lạnh nhầm ở đâu.', 'An open fridge points with a red arrow to a question mark box asking where Tu’s cold-bulb claim is wrong.') }),
          mc('p8ld-p3', 'what-if',
            q('Giả sử sốt khô dính làm cái nút cửa tủ lạnh bị kẹt cứng ở chỗ lún vô. Chuyện gì xảy ra khi mở cửa tủ?',
              'Suppose dried sauce glues the fridge door switch stuck pushed in. What happens when you open the fridge door?'),
            [
              [q('Mạch đèn vẫn hở nên đèn không sáng, dù bóng chưa hư và tủ vẫn lạnh', 'Lamp circuit stays open so it stays dark, though bulb and cooling work'),
                q('Nút vẫn lún vô nên hai miếng kim loại không chạm nhau; mạch đèn hở khiến đèn tắt dù tủ vẫn làm lạnh.', 'With the switch stuck in, its contacts stay apart so the lamp stays off even though cooling works.'), true],
              [q('Đèn sáng hoài cả ngày lẫn đêm vì nút kẹt thì mạch luôn kín', 'The lamp glows day and night because a stuck switch keeps the circuit closed'),
                q('Nút đang kẹt ở chỗ lún vô. Ở đó hai miếng kim loại chạm nhau hay rời nhau?', 'The switch is stuck pushed in. There, are the two contacts touching or apart?')],
              [q('Đèn vẫn sáng như cũ vì cứ mở cửa ra là mạch đèn tự kín lại', 'The lamp lights as usual because opening the door always closes the circuit'),
                q('Mở cửa ra thì phần nào phải nhô ra? Nó đang kẹt thì có nhô ra được không?', 'Which part must pop out when the door opens? Can it do so while stuck?')],
              [q('Toàn bộ tủ lạnh tự tắt điện hoàn toàn và không còn làm lạnh được nữa', 'The entire fridge loses all power at once and stops cooling completely'),
                q('Cái nút cửa này ngắt mạch của bóng đèn hay ngắt nguồn điện chính của cả chiếc tủ lạnh?', 'Does the door light switch open the lamp circuit or cut mains power to the whole fridge?')]
            ],
            q('Nút cửa kẹt ở chỗ lún vô khiến hai miếng kim loại vẫn tách rời, mạch đèn vẫn hở nên mở cửa đèn cũng không sáng, dù bóng đèn chưa hư và đồ trong tủ vẫn lạnh.',
              'With the switch stuck pushed in, the contacts stay apart and the lamp circuit stays open, so opening the door leaves the light off while cooling still works.'),
            { svg: figP3, alt: q('Tủ lạnh mở cửa nhưng nút cam vẫn lún vô chỉ mũi tên cam sang ô dấu hỏi xem đèn có sáng không.', 'An open fridge with the orange button still pressed in points to a question mark box asking what happens.') }),
          {
            id: 'p8ld-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử nút cửa hư nên bóng đèn kiểu cũ trong tủ cứ sáng khi cửa đóng, mỗi giây toả 10 J nhiệt. Sau 1 giờ 30 phút, bóng toả ra bao nhiêu kJ nhiệt?',
              'Suppose a broken switch leaves an old fridge bulb lit while shut, releasing 10 J of heat each second. After 1 hour 30 minutes, how many kJ of heat does it release?'),
            figure: { svg: figP4, alt: q('Hai khung ghi 10 J mỗi giây và 1 giờ 30 phút, bên dưới hỏi nhiệt lượng toả ra bằng bao nhiêu kJ.', 'Two boxes show 10 J/s and 1 h 30 min; below asks how many kJ of heat are given off.') },
            answer: 54, tolerance: 0, unit: q('kJ', 'kJ'),
            commonErrors: [
              { value: 0.9, feedback: q('Con coi lại phần đổi thời gian: mỗi phút có bao nhiêu giây?', 'Check the time conversion: how many seconds are in one minute?') },
              { value: 36, feedback: q('Con mới tính cho 1 giờ thôi. Đề hỏi sau bao lâu?', 'That covers only 1 hour. How long does the question ask about?') },
              { value: 54000, feedback: q('Số này đang theo đơn vị J. Đề hỏi đơn vị nào?', 'That number is in joules. Which unit does the question ask for?') }
            ],
            wrongFeedback: q('Thời gian đã đổi ra giây chưa? Đơn vị của đáp án là J hay kJ?', 'Is the time in seconds yet? Should the answer be in J or kJ?'),
            hint: q('1 giờ 30 phút bằng mấy phút, đổi ra bao nhiêu giây, và 1 kJ bằng bao nhiêu J?', 'How many minutes is 1 hour 30 minutes, how many seconds is that, and how many J make 1 kJ?'),
            explain: q('1 giờ 30 phút = 90 phút = 90 × 60 = 5 400 giây. Nhiệt lượng toả ra là 10 × 5 400 = 54 000 J = 54 kJ.',
              '1 hour 30 minutes = 90 minutes = 90 × 60 = 5 400 seconds. Heat given off is 10 × 5 400 = 54 000 J = 54 kJ.')
          },
          {
            id: 'p8ld-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng từ lúc mở cửa tủ lạnh tới lúc đèn sáng theo đúng thứ tự xảy ra.',
              'Put these five stages from opening the fridge door to the lamp lighting up in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty boxes numbered 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Tay kéo cánh cửa tủ lạnh mở ra ngoài', 'Your hand pulls the fridge door open') },
              { text: q('Cánh cửa rời khỏi cái nút ở mép khung tủ', 'The door moves away from the frame switch') },
              { text: q('Lò xo đẩy cái nút nhô ra ngoài mép khung', 'The spring pushes the switch button out') },
              { text: q('Hai miếng kim loại chạm nhau, mạch điện kín', 'Two metal contacts touch, closing the circuit') },
              { text: q('Bóng đèn bên trong tủ lạnh bật sáng lên', 'The bulb inside the fridge lights up') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Tay kéo cửa tủ mở ra làm cánh cửa rời khỏi nút; lò xo đẩy nút nhô ra khiến hai miếng kim loại chạm nhau tạo mạch kín, và bóng đèn bên trong bật sáng.',
              'Pulling the door moves it off the switch; the spring pushes the button out so the contacts touch, closing the circuit and lighting the bulb.')
          },
          mc('p8ld-p6', 'real-world',
            q('Bảng ghi bốn đèn giả sử (toả nhiệt 1 tới 38 J mỗi giây, sáng 60 tới 400 lm; lm đo lượng ánh sáng). Hãng cần ≤ 5 J mỗi giây và ≥ 200 lm. Chọn đèn nào?',
              'The table lists four made-up bulbs (1 to 38 J heat per second, 60 to 400 lm; lm measures light output). The maker needs ≤ 5 J/s and ≥ 200 lm. Which bulb?'),
            [
              [q('Đèn A vì toả nhiệt thấp nhất bảng, chỉ 1 J mỗi giây trong tủ', 'Bulb A because 1 J per second is the lowest heat in the table'),
                q('Đèn A toả ít nhiệt, nhưng chỉ sáng 60 lm. Có đủ ít nhất 200 lm không?', 'Bulb A gives off little heat, yet only 60 lm. Does it reach at least 200 lm?')],
              [q('Đèn B vì có độ sáng cao nhất bảng, lên tới 400 lm rất rõ', 'Bulb B because 400 lm is the highest brightness in the table'),
                q('Đèn B sáng rõ, nhưng toả tới 38 J mỗi giây. Có vượt mức 5 J không?', 'Bulb B is bright, yet gives off 38 J per second. Is that over the 5 J limit?')],
              [q('Đèn C vì toả nhiệt 2 J mỗi giây và sáng 250 lm đều đạt mức', 'Bulb C: 2 J per second heat and 250 lm light both meet rules'),
                q('Đèn C đạt cả hai: toả 2 J mỗi giây, không quá 5 J; sáng 250 lm, hơn 200 lm.', 'Bulb C meets both: 2 J per second is within 5 J, and 250 lm is above 200 lm.'), true],
              [q('Đèn D vì toả nhiệt 3 J mỗi giây và độ sáng 150 lm nằm ở giữa', 'Bulb D because 3 J per second heat and 150 lm sit in between'),
                q('Đèn D toả ít nhiệt, nhưng sáng 150 lm. Hãng cần ít nhất bao nhiêu lm?', 'Bulb D gives off little heat, yet 150 lm. How many lm does the maker need at least?')]
            ],
            q('Chỉ có đèn C đạt cả hai mức: toả nhiệt 2 J mỗi giây và sáng 250 lm. Đèn A và D thiếu sáng, còn đèn B toả quá nhiều nhiệt.', 'Only Bulb C meets both limits: 2 J of heat per second and 250 lm. Bulbs A and D are too dim, and Bulb B gives off too much heat.'),
            { svg: figP6, alt: q('Bảng bốn loại đèn giả sử: A 1, 60; B 38, 400; C 2, 250; D 3, 150; hỏi đèn đạt ≤ 5 J mỗi giây và ≥ 200 lm.', 'Table of four bulbs: A 1, 60; B 38, 400; C 2, 250; D 3, 150; asks which meets ≤ 5 J/s and ≥ 200 lm.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống giả sử về vệt sáng ở mép cửa tủ, so độ bền hai loại nút và giữ an toàn quanh tủ lạnh cũ.',
          'Three made-up cases about a light slit at the door edge, testing switch durability, and staying safe around old fridges.'),
        questions: [
          mc('p8ld-a1', 'real-world',
            q('Giả sử tối tắt đèn bếp, con thấy vệt sáng mảnh ở mép tủ lạnh dù cửa trông như đóng; trong tủ mới xếp nồi canh to. Nghi gì và kiểm sao?',
              'Suppose at night you spot a thin light slit at the fridge edge though it looks shut; a big soup pot was just placed inside. What to suspect and test?'),
            [
              [q('Nghi bóng đèn quá sáng; người lớn đổi sang bóng mờ hơn rồi xem lại 3 lần', 'Suspect the bulb is too bright; adult fits a dimmer bulb and checks 3 times'),
                q('Đổi bóng mờ thì vệt sáng yếu đi thôi. Lúc cửa đóng thì đèn có nên sáng không?', 'A dimmer bulb only makes the streak fainter. Should the lamp be lit at all when shut?')],
              [q('Nghi nồi đội cửa chưa đè nút; người lớn dời nồi rồi để lại, thử 3 lần', 'Suspect pot props door off switch; adult moves the pot, puts it back, 3 times'),
                q('Dời nồi vô trong rồi đặt lại chỗ cũ 3 lần giúp kiểm xem có đúng nồi đội cửa làm nút chưa bị đè hết không.', 'Moving the pot back and restoring it 3 times directly tests whether it was propping the door off the switch.'), true],
              [q('Nghi điện ban đêm mạnh hơn; người lớn đo ở 3 buổi tối khác nhau', 'Suspect mains power is stronger at night; adult checks on 3 separate nights'),
                q('Mấy tối trước điện cũng như vậy mà có vệt sáng không?', 'Power was the same on earlier nights. Was there a streak then?')],
              [q('Nghi đèn ngoài đường rọi vô mép tủ; người lớn kéo rèm rồi coi lại một lần', 'Suspect a street lamp shining on the edge; adult draws the curtain, looks once'),
                q('Kéo rèm rồi mà vệt sáng vẫn còn thì sao? Hôm nay có gì khác mọi hôm?', 'What if the streak stays after drawing the curtain? What is different today?')]
            ],
            q('Nghi cái nồi canh to đội cánh cửa nên cửa chưa khép hết để đè nút. Người lớn dời cái nồi vô sâu hơn, đóng cửa coi còn vệt sáng không, rồi để nồi lại chỗ cũ coi vệt sáng có trở lại không, làm 3 lần.',
              'Suspect the big pot props the door so it fails to press the switch. An adult moves the pot deeper, shuts the door to see if the slit vanishes, then puts it back, repeating 3 times.'),
            { svg: figA1, alt: q('Tủ lạnh trong bếp tối có vệt sáng vàng mảnh dọc mép cửa chỉ mũi tên sang ô dấu hỏi.', 'A fridge in a dark kitchen with a thin yellow light slit along the door edge points to a question mark box.') }),
          mc('p8ld-a2', 'real-world',
            q('Giả sử hãng muốn biết nút cửa loại X hay loại Y bền hơn. Cách so nào công bằng nhất?',
              'Suppose a maker wants to test whether door switch X or Y lasts longer. Which comparison is fairest?'),
            [
              [q('Gắn 1 nút X vô tủ nhà hàng đông khách, 1 nút Y vô tủ nhà ít mở rồi so', 'Put 1 switch X in a busy diner fridge and 1 switch Y in a quiet home fridge'),
                q('Hai nơi mở cửa nhiều ít khác hẳn nhau, lại chỉ có 1 nút mỗi loại; so vậy có công bằng không?', 'Two places open the door at totally different rates with only 1 switch each—is that fair?')],
              [q('Gắn 5 nút X cho tủ lớn mới mua, gắn 5 nút Y cho tủ nhỏ cũ rồi đếm số ngày', 'Put 5 X switches in new large fridges and 5 Y in old small ones, count days'),
                q('Khác kiểu tủ mới cũ và chỉ đếm số ngày chứ không đếm số lần đóng mở; như vậy có công bằng không?', 'Different fridge sizes and ages, counting days instead of open-close cycles—is that fair?')],
              [q('Nhờ 5 người ấn tay vào nút X và 5 người khác ấn tay vào nút Y tới khi hư', 'Have 5 people press switch X by hand and 5 others press switch Y until failure'),
                q('Mỗi người ấn mạnh nhẹ và nhanh chậm khác nhau; có giữ cùng lực đóng mở cửa như máy được không?', 'Different people press with different forces and speeds—can that keep the force identical?')],
              [q('Máy đóng mở cùng lực, cùng kiểu tủ, 5 nút mỗi loại, đếm số lần tới hư', 'A machine cycles 5 of each with the same force and fridge, counting to failure'),
                q('Giữ cùng lực máy, cùng kiểu tủ, cùng nhiệt độ và thử 5 nút mỗi loại giúp so độ bền công bằng.', 'Matching machine force, fridge model and temperature across 5 switches each gives a fair durability test.'), true]
            ],
            q('Muốn so độ bền công bằng, hãng dùng máy đóng mở cửa với cùng lực, cùng kiểu tủ và cùng nhiệt độ cho mỗi loại 5 nút, rồi đếm số lần đóng mở tới khi nút hư.',
              'For a fair durability test, a machine cycles 5 switches of each type with the same force, fridge model and temperature, counting cycles until failure.'),
            { svg: figA2, alt: q('Ba khung trung tính: nút cam X, nút cam Y và ô dấu hỏi về cách thử độ bền công bằng.', 'Three neutral frames: orange switch X, orange switch Y, and a question mark box asking how to compare fairly.') }),
          {
            id: 'p8ld-a3', type: 'open', kind: 'explain',
            prompt: q('Hai đứa mình chơi trốn tìm, em tính chui vô cái tủ lạnh cũ bỏ ngoài sân. Con nói gì và làm gì?',
              'You and your younger sibling play hide-and-seek; your sibling starts to climb into an old discarded fridge in the yard. What do you say and do?'),
            figure: { svg: figA3, alt: q('Tủ lạnh cũ bỏ ngoài sân chỉ mũi tên sang ô dấu hỏi xem con nói gì và làm gì.', 'An old discarded fridge in a yard points to a question mark box asking what you say and do.') },
            points: [
              q('Giữ em lại ngay, không cho em chui vô tủ lạnh cũ.', 'Stop the child right away and do not let them climb inside.'),
              q('Nói trong tủ kín hết không khí để thở rất mau, cực kì nguy hiểm.', 'Explain a closed fridge runs out of breathable air very fast.'),
              q('Báo người lớn ngay để họ tháo cửa tủ ra hoặc đem bỏ.', 'Tell an adult at once to remove the door or haul it away.')
            ],
            model: q('Con giữ em lại ngay, không cho chui vô tủ. Con nói với em rằng tủ lạnh cũ đóng lại rất kín, bên trong hết không khí để thở rất mau và có thể bị kẹt không mở ra được. Sau đó con chạy vô báo người lớn ra tháo cửa tủ hoặc đem bỏ ngay.',
              'I hold my sibling back at once and stop them from climbing in. I explain that a shut old fridge is airtight, runs out of air to breathe very fast, and can trap you inside. Then I tell an adult right away to remove the door or haul it away.'),
            explain: q('Câu trả lời đầy đủ gồm ba ý: giữ em lại không cho chui vô, giải thích trong tủ kín hết không khí để thở rất mau, và báo người lớn tháo cửa tủ hoặc đem bỏ.',
              'A complete reply covers three points: stop the child from climbing in, explain airtight fridges run out of air fast, and tell an adult to remove the door or dispose of it.')
          }
        ],
        mission: q('Có người lớn đứng cùng, tay khô, KHÔNG đụng nút hay bóng đèn: khép cửa tủ lạnh thật chậm, ước coi khe còn mấy cm thì đèn tắt; mở ra chậm, ước coi khe mấy cm thì đèn sáng; làm 3 lượt, mỗi lượt không quá 10 giây rồi đóng kín; kẻ bảng; viết 2 câu: lúc đèn tắt thì mạch kín hay hở, và cái nút này khác nút chuông nhà ở chỗ nào.',
          'With an adult beside you, dry hands, NEVER touch the switch or bulb: close the fridge door very slowly and estimate how many cm the gap is when the light shuts off; open slowly and estimate when it lights; do 3 trials, each under 10 seconds, then shut tight; make a table; write 2 sentences on whether the circuit is closed or open when off, and how this switch differs from a doorbell.')
      },
      review: {
        cards: [
          { id: 'p8ld-r1', front: q('Ở nhiều tủ lạnh, vì sao mở cửa thì đèn sáng mà đóng cửa thì đèn tắt?', 'In many fridges, why does the lamp light when opened and turn off when shut?'),
            back: q('Cửa mở thì lò xo đẩy nút nhô ra làm mạch kín nên đèn sáng; cửa đóng đè nút lún vô làm mạch hở nên đèn tắt.', 'Opening lets the spring push the switch out to close the circuit; shutting presses it in to open the circuit.') },
          { id: 'p8ld-r2', front: q('Nút cửa tủ lạnh làm ngược nút chuông nhà ở chỗ nào?', 'How does a fridge door switch work opposite to a doorbell button?'),
            back: q('Nút chuông nhà ấn vô thì mạch kín; còn nút cửa tủ lạnh ấn vô thì mạch hở, thả ra thì mạch kín.', 'Pressing a doorbell closes the circuit; pressing a fridge switch opens it, and releasing closes it.') },
          { id: 'p8ld-r3', front: q('Đèn tủ lạnh tự tắt khi đóng cửa mang lại hai lợi ích gì?', 'What two benefits come from the fridge lamp turning off when the door shuts?'),
            back: q('Không ai phải nhớ tắt đèn mỗi lần mở tủ, và bóng đèn không toả nhiệt lượng làm ấm bên trong tủ.', 'Nobody has to remember to turn it off, and the bulb does not release heat inside the closed fridge.') },
          { id: 'p8ld-r4', front: q('Kể hai con số thật về đèn và cửa tủ lạnh đã học trong bài.', 'Name two real facts about fridge lights and doors from this lesson.'),
            back: q('Một số tủ LG mở cửa lâu chừng 7 phút thì đèn tự tắt; từ 30/10/1958 tủ bán ở Mỹ phải có cửa đẩy được từ bên trong.', 'Some LG fridges shut the light after ~7 min open; since 30/10/1958 US fridges must have doors pushable from inside.') },
          { id: 'p8ld-r5', front: q('Cần nhớ quy tắc an toàn nào với tủ lạnh và ổ đèn tủ lạnh?', 'What safety rule must you follow around fridges and fridge lamp sockets?'),
            back: q('Không chui vô tủ lạnh, không thò tay vô ổ đèn. Có người kẹt trong tủ: mở cửa ngay, la to gọi người lớn, gọi 115 hoặc 113.', 'Never climb into a fridge or reach into its lamp socket. If someone is trapped: open the door at once, shout for adults, call 115 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
