/* Lesson: c8-gas-alarm — Máy báo gas: sao gắn sát sàn chứ không gắn trên trần? /
 * Cooking-gas alarm: why near the floor, not on the ceiling?:
 * Ở nhiều nhà bếp dùng bình gas, máy báo gas được gắn thấp sát sàn (quy định phòng cháy của Singapore
 * khuyên gắn cách sàn không quá 30 cm), khác hẳn máy báo khói gắn trên trần. Khí gas trong bình bếp
 * chủ yếu là hỗn hợp propane C₃H₈ (44 g/mol) và butane C₄H₁₀ (58 g/mol), còn không khí trung bình
 * khoảng 29 g/mol. Tính tỉ khối so với không khí: propane nặng gấp chừng 1,5 lần và butane nặng gấp
 * khoảng 2 lần không khí. Vì nặng hơn không khí, trong phòng lặng gió khí gas rò rỉ chìm xuống, lan
 * sát mặt sàn và đọng ở chỗ trũng (có gió hay quạt thì gas trộn lẫn vô không khí). Bởi vậy máy báo
 * gắn thấp mới chạm sớm vào lớp khí rò để báo kịp; gắn trên trần thì phải tới khi khí dâng rất dày
 * mới báo. Khí gas vốn không màu, không mùi nên nhà cung cấp trộn thêm một chất tạo mùi hắc để người
 * dùng sớm nhận ra. An toàn: Có mùi gas: không bật hay tắt đồ điện, không khoá van một mình. Ra chỗ
 * thoáng ngoài nhà, báo người lớn, gọi 114 hoặc 113. Bài mở rộng của phần Mol và Tỉ khối chất khí, KHTN 8.
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng;
 * bỏ tiền tố giao thức theo quy định công cụ):
 * - Numaligarh Refinery (NRL), nrl.co.in/upload/nrlLPG-Specifications.pdf [trích]:
 *   khí gas nấu bếp gồm propane và butane, nặng gấp 1,5 đến 2 lần không khí; không màu, có chất tạo mùi.
 * - SCDF Singapore, scdf.gov.sg/docs/default-source/fire-safety-docs/downloads/fire-code-2013/appendix-13.pdf?sfvrsn=cf93f084_1 [trích]:
 *   máy báo khí LPG gắn cách sàn không quá 30 cm.
 * - EMSD Hong Kong, wcms.emsd.gov.hk/filemanager/en/content_266/Handbook_Gas_Utilisation_Facilities.pdf [trích]:
 *   tránh đặt bình ở tầng hầm, hố trũng; cần lỗ thông gió sát đáy.
 * - Chính quyền bang Queensland, qld.gov.au/emergency/safety/home/gas/gas-safety [trích]:
 *   khí gas nặng hơn không khí nên lắng chỗ thấp; không bật tắt công tắc điện khi có mùi gas.
 * - Phòng Cảnh sát PCCC TP.HCM, pccc-congan.hochiminhcity.gov.vn/w/xu-ly-dung-cach-khi-ro-ri-khi-gas-va-2611161001 [trích]:
 *   xử lí khi có mùi gas, ra khỏi khu vực nguy hiểm, gọi 114.
 * - Cục Cảnh sát PCCC và CNCH trên Báo Chính phủ,
 *   baochinhphu.vn/cuc-canh-sat-pccc-va-cnch-khuyen-cao-an-toan-trong-su-dung-gas-102261125084234146.htm [trích]
 *   và QĐ 1166/QĐ-TTg: khuyến cáo an toàn sử dụng gas, báo 114 hoặc 113.
 *
 * Lưu ý số liệu và phạm vi: khối lượng mol của N₂, H₂, He, C₂H₆, C₃H₈, C₄H₁₀, CO₂ và thể tích mol
 * 24,79 L ở 25 °C, 1 bar là kiến thức lớp 8. Không dùng các thuật ngữ ngoài lớp 8. Không mô tả cháy nổ,
 * không hướng dẫn trẻ đụng bình gas hay khoá van. Mọi tình huống, bảng và số liệu trong câu hỏi
 * (tủ có lỗ thông đáy, thí nghiệm hai hộp CO₂ và He, cốc CO₂, bạn Lâm, tầng hầm quán, 88 g propane,
 * bảng bốn máy A/B/C/D, máy kêu lúc 3 giờ chiều do nước lau có cồn, thử máy X và Y, em nhỏ cầm điện thoại)
 * cùng các ca trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-gas-alarm/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, poly = D.poly,
    roomBox = D.roomBox, gasTank = D.gasTank, alarmBox = D.alarmBox,
    gasDots = D.gasDots, doorOut = D.doorOut, switchBox = D.switchBox,
    checkMark = D.checkMark, crossMark = D.crossMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    LINE = '#334155', SURF = '#0284c7', MIST = '#e0f2fe', AIR = '#93c5fd',
    SLATE = '#64748b', AMBER = '#d97706', ORANGE = '#ea580c', NAVY = '#1e3a8a';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g\/mol|g|kg|L|cm|s|giây|phút|lần|tuần|câu|mol|°C|bar)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g\/mol|g|kg|L|cm|s|sec|seconds?|minutes?|min|times?|trials?|weeks?|cases?|sentences?|mol|°C|bar)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: kitchen with gas cylinder, alarm high vs low? ---------- */
  var figHook = card(
    roomBox(20, 22, 160, 144) +
    gasTank(62, 148, 38, 72) +
    alarmBox(152, 46, 22, {}) +
    alarmBox(152, 132, 22, {}) +
    go(190, 94, 226, 94, AMBER, 5) +
    rect(238, 22, 142, 144, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(309, 108, '?', RED, 36) +
    lab(100, 198, 'trần hay sàn?', 'high or low?', BLUE) +
    lab(309, 198, 'gắn ở đâu?', 'mount where?', RED),
    240
  );

  /* ---------- chain 1 (BEFORE c1): two gases -> molar mass vs air -> sinks low -> low alarm ---------- */
  var figTwoGases = card(
    gasTank(84, 152, 56, 106) +
    go(130, 102, 174, 102, ORANGE, 5) +
    rect(188, 26, 194, 60, '#fff7ed', ORANGE, 2, 10) +
    lab(285, 50, 'C₃H₈: 44', 'C₃H₈ (44)', ORANGE) +
    rect(188, 96, 194, 60, '#fff7ed', ORANGE, 2, 10) +
    lab(285, 120, 'C₄H₁₀: 58', 'C₄H₁₀ (58)', ORANGE) +
    lab(100, 198, 'bình gas bếp', 'cooking gas', NAVY) +
    lab(285, 198, 'hai khí chính', 'two main gases', ORANGE),
    240
  );

  var figDensity = card(
    rect(22, 28, 162, 62, MIST, SURF, 2, 10) +
    lab(103, 52, 'KK ≈ 29', 'Air ≈ 29', BLUE) +
    rect(22, 104, 162, 56, '#fff7ed', ORANGE, 2, 10) +
    same(103, 140, '44 & 58', ORANGE, 22) +
    go(194, 94, 226, 94, ORANGE, 5) +
    rect(236, 28, 144, 132, '#ffffff', SLATE, 2, 10) +
    lab(308, 56, 'd ≈ 1,5–2', 'd ≈ 1.5–2', RED) +
    lab(308, 112, 'nặng hơn', 'heavier', ORANGE) +
    lab(103, 198, 'so với 29', 'vs 29 g/mol', BLUE) +
    lab(308, 198, 'tỉ khối > 1', 'ratio > 1', RED),
    240
  );

  var figSinkFloor = card(
    roomBox(20, 22, 160, 144) +
    gasTank(54, 148, 34, 68) +
    gasDots(78, 32, 92, 50, 'air', 5) +
    gasDots(76, 106, 94, 42, 'gas', 7) +
    path('M200,22 V166', '#cbd5e1', 2) +
    roomBox(220, 22, 160, 144) +
    gasTank(254, 148, 34, 68) +
    gasDots(276, 36, 96, 104, 'air', 6) +
    gasDots(278, 42, 92, 96, 'gas', 6) +
    lab(100, 198, 'lặng: chìm', 'still: sinks', ORANGE) +
    lab(300, 198, 'có gió: trộn', 'wind: mixes', BLUE),
    240
  );

  var figAlarmLow = card(
    roomBox(20, 22, 160, 144) +
    alarmBox(148, 46, 22, {}) +
    gasDots(30, 106, 140, 42, 'gas', 7) +
    crossMark(52, 46, 9) +
    path('M200,22 V166', '#cbd5e1', 2) +
    roomBox(220, 22, 160, 144) +
    alarmBox(348, 128, 22, { lit: true, ring: true }) +
    gasDots(230, 106, 102, 42, 'gas', 7) +
    checkMark(252, 46) +
    lab(100, 198, 'trần: báo trễ', 'high: late', RED) +
    lab(300, 198, 'sát sàn: sớm', 'low: early', GREEN),
    240
  );

  /* ---------- chain 2 (BEFORE c2): odour added -> no switches -> go outside -> call 114/113 ---------- */
  var figOdour = card(
    gasTank(74, 152, 46, 86) +
    gasDots(118, 46, 56, 76, 'air', 5) +
    go(180, 94, 218, 94, AMBER, 5) +
    rect(232, 34, 148, 118, '#fff7ed', ORANGE, 2, 10) +
    gasDots(246, 52, 120, 84, 'gas', 7) +
    lab(100, 198, 'vốn không mùi', 'no smell', SLATE) +
    lab(306, 198, 'thêm mùi hắc', 'odour added', ORANGE),
    240
  );

  var figNoSwitch = card(
    switchBox(100, 94, 58, true) +
    path('M200,22 V166', '#cbd5e1', 2) +
    gasTank(300, 150, 46, 86) +
    crossMark(300, 74, 10) +
    lab(100, 198, 'không bật đèn', 'no switches', RED) +
    lab(300, 198, 'không tự khoá', 'leave valve', RED),
    240
  );

  var figLeaveCall = card(
    doorOut(54, 34, 54, 116) +
    go(120, 94, 164, 94, GREEN, 5) +
    rect(176, 34, 210, 116, '#dcfce7', GREEN, 2.2, 10) +
    same(281, 82, '114 · 113', RED, 28) +
    lab(281, 104, 'báo cha mẹ', 'tell adults', GREEN) +
    lab(100, 198, 'ra chỗ thoáng', 'go outside', GREEN) +
    lab(286, 198, 'gọi cứu hộ', 'call help', RED),
    240
  );

  /* ---------- real numbers visual card ---------- */
  var figRealNum = card(
    lab(200, 26, 'Hai con số thật', 'Two real numbers', BLUE) +
    rect(18, 62, 364, 58, '#fff7ed', ORANGE, 2, 10) +
    lab(200, 86, 'Gas nặng gấp 1,5–2 lần KK', 'Gas is 1.5–2× air', ORANGE) +
    rect(18, 132, 364, 58, MIST, SURF, 2, 10) +
    lab(200, 154, 'Singapore: ≤ 30 cm sàn', 'Singapore: ≤ 30 cm floor', BLUE),
    208
  );

  /* ---------- summary diagram ---------- */
  var figSummary = card(
    gasTank(52, 120, 34, 66) +
    go(78, 90, 110, 90, ORANGE, 4.5) +
    roomBox(118, 30, 118, 94) +
    gasDots(126, 86, 102, 26, 'gas', 6) +
    alarmBox(216, 98, 18, { lit: true }) +
    go(244, 90, 274, 90, GREEN, 4.5) +
    doorOut(282, 34, 38, 86) +
    same(366, 72, '114', RED, 22) +
    same(366, 108, '113', RED, 22) +
    path('M20,138 H380', '#cbd5e1', 2) +
    path('M200,146 V268', '#cbd5e1', 2) +
    lab(100, 176, '44 & 58 > 29', '44 & 58 > 29', ORANGE) +
    lab(300, 176, 'gắn sát sàn', 'mount low', BLUE) +
    lab(100, 234, 'tránh điện', 'no switches', RED) +
    lab(300, 234, 'gọi 114, 113', 'call 114, 113', GREEN),
    276
  );

  /* ---------- question figures (neutral frames, NO answers shown!) ---------- */
  var figC1 = card(
    rect(20, 24, 156, 136, '#ffffff', SLATE, 2.2, 10) +
    rect(46, 42, 104, 104, '#e2e8f0', LINE, 2, 6) +
    gasTank(98, 140, 38, 68) +
    rect(56, 136, 26, 8, '#ffffff', LINE, 1.5, 2) +
    rect(114, 136, 26, 8, '#ffffff', LINE, 1.5, 2) +
    go(188, 92, 228, 92, AMBER, 5) +
    rect(240, 24, 140, 136, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 104, '?', RED, 36) +
    lab(200, 198, 'sao khoét lỗ sát đáy tủ?', 'why vents at bottom?', BLUE),
    244
  );

  var figC2 = card(
    rect(14, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    roomBox(28, 42, 84, 98) +
    lab(70, 74, 'CO₂', 'CO2', ORANGE) +
    rect(144, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    roomBox(158, 42, 84, 98) +
    lab(200, 74, 'He', 'He', BLUE) +
    rect(274, 24, 112, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 104, '?', RED, 36) +
    lab(200, 198, 'thử cách nào công bằng?', 'which test is fair?', BLUE),
    244
  );

  var figP1 = card(
    rect(20, 24, 156, 136, '#ffffff', SLATE, 2.2, 10) +
    rect(48, 44, 42, 52, MIST, LINE, 2, 4) +
    rect(104, 92, 44, 54, MIST, LINE, 2, 4) +
    go(188, 92, 228, 92, BLUE, 5) +
    rect(240, 24, 140, 136, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 104, '?', RED, 36) +
    lab(200, 198, 'hiện tượng nào cùng lí do?', 'which shares the cause?', BLUE),
    244
  );

  var figP2 = card(
    rect(20, 24, 156, 136, '#ffffff', SLATE, 2.2, 10) +
    roomBox(38, 42, 120, 100) +
    switchBox(98, 84, 34, false) +
    go(188, 92, 228, 92, RED, 5) +
    rect(240, 24, 140, 136, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 104, '?', RED, 36) +
    lab(200, 198, 'bạn Lâm sai ở đâu?', 'where is Lam wrong?', RED),
    244
  );

  var figP3 = card(
    rect(20, 24, 156, 136, '#ffffff', SLATE, 2.2, 10) +
    rect(36, 42, 124, 102, '#e2e8f0', LINE, 2.2, 6) +
    gasTank(98, 138, 40, 70) +
    go(188, 92, 228, 92, ORANGE, 5) +
    rect(240, 24, 140, 136, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 104, '?', RED, 36) +
    lab(200, 198, 'bình rò trong hầm kín?', 'leak in closed cellar?', ORANGE),
    244
  );

  var figP4 = card(
    rect(14, 24, 82, 118, '#f8fafc', SLATE, 2, 12) +
    gasTank(55, 126, 44, 82) +
    rect(106, 16, 280, 60, '#fff7ed', ORANGE, 2, 10) +
    lab(246, 40, '88 g C₃H₈ (44)', '88 g C₃H₈ (M=44)', ORANGE) +
    rect(106, 86, 280, 60, MIST, SURF, 2, 10) +
    lab(246, 110, '1 mol = 24,79 L', '1 mol = 24.79 L', BLUE) +
    lab(200, 188, 'Thể tích khí: ? L', 'Gas volume: ? L', RED),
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
    lab(200, 26, 'Bốn máy báo giả sử', 'Four test alarms', BLUE) +
    rect(10, 62, 76, 54, MIST, SLATE, 2, 6) + lab(48, 85, 'Máy', 'ID', INK) +
    rect(92, 62, 146, 54, MIST, SLATE, 2, 6) + lab(165, 85, 'Cách sàn', 'Height', INK) +
    rect(244, 62, 146, 54, MIST, SLATE, 2, 6) + lab(317, 85, 'Kêu sau', 'Delay', INK) +

    rect(10, 122, 76, 56, '#ffffff', SLATE, 2, 6, ' class="alarm-row"') + same(48, 158, 'A', INK, 22) +
    rect(92, 122, 146, 56, '#ffffff', SLATE, 2, 6) + same(165, 158, '25 cm', INK, 22) +
    rect(244, 122, 146, 56, '#ffffff', SLATE, 2, 6) + same(317, 158, '60 s', INK, 22) +

    rect(10, 182, 76, 56, '#ffffff', SLATE, 2, 6, ' class="alarm-row"') + same(48, 218, 'B', INK, 22) +
    rect(92, 182, 146, 56, '#ffffff', SLATE, 2, 6) + same(165, 218, '180 cm', INK, 22) +
    rect(244, 182, 146, 56, '#ffffff', SLATE, 2, 6) + same(317, 218, '10 s', INK, 22) +

    rect(10, 242, 76, 56, '#ffffff', SLATE, 2, 6, ' class="alarm-row"') + same(48, 278, 'C', INK, 22) +
    rect(92, 242, 146, 56, '#ffffff', SLATE, 2, 6) + same(165, 278, '20 cm', INK, 22) +
    rect(244, 242, 146, 56, '#ffffff', SLATE, 2, 6) + same(317, 278, '15 s', INK, 22) +

    rect(10, 302, 76, 56, '#ffffff', SLATE, 2, 6, ' class="alarm-row"') + same(48, 338, 'D', INK, 22) +
    rect(92, 302, 146, 56, '#ffffff', SLATE, 2, 6) + same(165, 338, '90 cm', INK, 22) +
    rect(244, 302, 146, 56, '#ffffff', SLATE, 2, 6) + same(317, 338, '40 s', INK, 22) +

    lab(200, 386, 'Đạt ≤ 30 cm và ≤ 20 s?', '≤ 30 cm & ≤ 20 s?', RED),
    426
  );

  var figA1 = card(
    rect(20, 24, 156, 136, '#ffffff', SLATE, 2.2, 10) +
    roomBox(34, 42, 128, 102) +
    alarmBox(132, 114, 22, { lit: true, ring: true }) +
    same(76, 84, '15:00', BLUE, 22) +
    go(188, 92, 228, 92, AMBER, 5) +
    rect(240, 24, 140, 136, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 104, '?', RED, 36) +
    lab(200, 198, 'kêu lúc lau sàn: thử sao?', 'beeps on mopping: test?', BLUE),
    244
  );

  var figA2 = card(
    rect(14, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    alarmBox(70, 82, 34, {}) +
    same(70, 134, 'X', BLUE, 22) +
    rect(144, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    alarmBox(200, 82, 34, {}) +
    same(200, 134, 'Y', ORANGE, 22) +
    rect(274, 24, 112, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 104, '?', RED, 36) +
    lab(200, 198, 'so máy X và Y thế nào?', 'how to compare X & Y?', BLUE),
    244
  );

  var figA3 = card(
    rect(20, 24, 156, 136, '#ffffff', SLATE, 2.2, 10) +
    roomBox(36, 42, 124, 102) +
    rect(82, 68, 32, 52, '#ffffff', LINE, 2, 6) +
    rect(87, 75, 22, 32, MIST, SLATE, 1.4, 2) +
    go(188, 92, 228, 92, RED, 5) +
    rect(240, 24, 140, 136, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 104, '?', RED, 36) +
    lab(200, 198, 'mùi gas: xử lí sao?', 'gas smell: what now?', RED),
    244
  );

  var altTwoGases = q('Bình gas màu xanh đậm chỉ mũi tên sang hai khung ghi propane C₃H₈ = 44 g/mol và butane C₄H₁₀ = 58 g/mol.',
    'A dark-blue gas cylinder points to two boxes showing propane C₃H₈ = 44 g/mol and butane C₄H₁₀ = 58 g/mol.');
  var altDensity = q('Không khí khoảng 29 g/mol so với 44 và 58 g/mol cho tỉ khối chừng 1,5 đến 2, nặng hơn không khí.',
    'Air around 29 g/mol compared with 44 and 58 g/mol gives a relative density of about 1.5 to 2, heavier than air.');
  var altSinkFloor = q('Bên trái là phòng lặng gió với các chấm khí gas màu cam chìm sát sàn nâu nhạt; bên phải có gió nên khí trộn lẫn với không khí xanh nhạt.',
    'On the left, a still room shows orange gas dots sinking near the light-brown floor; on the right, wind mixes gas and light-blue air.');
  var altAlarmLow = q('Bên trái là máy báo gắn trên trần bị gạch chéo vì báo trễ khi khí gas ở sát sàn; bên phải là máy gắn sát sàn có dấu tích báo sớm.',
    'On the left, a ceiling alarm is crossed out for reacting late while gas sits low; on the right, a floor-level alarm is ticked for early warning.');
  var altLeaveCall = q('Cánh cửa mở ra ngoài chỉ mũi tên xanh sang bảng báo người lớn và gọi số 114 hoặc 113.',
    'An open exit door points with a green arrow to a panel saying tell adults and call 114 or 113.');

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
    id: 'c8-gas-alarm',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng hoá học lớp 8. Vì sao máy báo gas bếp lại gắn sát sàn thay vì trên trần?',
      'Grade 8 chemistry extension. Why is a cooking-gas alarm mounted near the floor instead of the ceiling?'),
    terms: [
      q('khối lượng mol', 'molar mass'),
      q('mol', 'mole'),
      q('thể tích mol', 'molar volume'),
      q('tỉ khối', 'relative density'),
      q('chất khí', 'gas'),
      q('hỗn hợp', 'mixture'),
      q('không khí', 'air'),
      q('phân tử', 'molecule')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Cú An Ninh', verified: '2027-01-01', title: q('Rò gas: vì sao không được bật công tắc đèn? (xem cùng người lớn)', 'Gas leak: why never touch a light switch? (in Vietnamese, watch with an adult)'), url: 'https://www.youtube.com/watch?v=D0Jg0hFvEjw' },
      { kind: 'video', lang: 'en', source: 's8ul_forever', verified: '2027-01-01', title: q('Gas bình chìm xuống sàn (tiếng Anh; ở Việt Nam gọi 114 hoặc 113)', 'Why LPG sinks to the floor (in Vietnam call 114 or 113)'), url: 'https://www.youtube.com/watch?v=EKFb0XlEcNA' }
    ],
    steps: {
      hook: {
        scenario: q('Trong nhiều nhà bếp dùng bình gas, người ta gắn thêm một chiếc máy báo rò gas nhỏ trên tường. Trong khi máy báo khói luôn gắn tít trên trần nhà, máy báo gas bếp lại nằm ở vị trí rất khác.',
          'Many kitchens using gas cylinders mount a small gas-leak alarm on the wall. While smoke alarms always sit high on the ceiling, a cooking-gas alarm goes in a very different spot.'),
        prompt: q('Theo con, thợ thường gắn máy báo gas nấu bếp ở chỗ nào trên tường bếp?',
          'Where do technicians usually mount a cooking-gas alarm on the kitchen wall?'),
        figure: { svg: figHook, alt: q('Phòng bếp có bình gas xanh đậm và hai vị trí đặt máy báo trên cao với sát sàn, chỉ mũi tên sang ô dấu hỏi.', 'A kitchen with a dark-blue gas cylinder and two alarm positions, high and low, pointing to a question mark box.') },
        options: [
          { text: q('Ngay sát trần nhà cùng chỗ với máy báo khói', 'Right near the ceiling beside the smoke alarm') },
          { text: q('Gắn thấp gần mặt sàn, gần khu vực đặt bình gas', 'Low near the floor, close to the gas cylinder') },
          { text: q('Gắn thật cao ngay sát bóng đèn chính giữa trần bếp', 'Mounted high right beside the central kitchen ceiling light') }
        ],
        answer: 1,
        reveal: q('Thợ gắn máy báo gas **thấp sát mặt sàn**, khác hẳn máy báo khói trên trần. Quy định phòng cháy ở Singapore khuyên gắn cách sàn không quá 30 cm. Vì sao khí gas rò ra lại tìm xuống thấp chứ không bay vút lên trần?',
          'Technicians mount cooking-gas alarms **low near the floor**, unlike ceiling smoke alarms. Singapore fire rules advise mounting within 30 cm of the floor. Why does leaking cooking gas sink low instead of shooting straight up?')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều là phòng thử giả sử lặng gió. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cases in Game 1 are made-up still test rooms. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'c8-gas-alarm/lab',
        tasks: [
          { id: 'c8hg-t1', auto: true, text: q('Mở Khí này nổi hay chìm? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does this gas rise or sink? Get 4 cases right on the first guess.') },
          { id: 'c8hg-t2', auto: true, text: q('Mở Con số này là gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What is this number? Get 4 cases right on the first guess.') },
          { id: 'c8hg-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: so với 29 g/mol, khi nào chất khí bay lên và khi nào chìm xuống?', 'Answer for yourself, then tick: compared with 29 g/mol, when does a gas rise and when does it sink?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao khí gas nấu bếp chìm xuống sát sàn?', 'Why does cooking gas sink near the floor?'),
            items: [
              { svg: figTwoGases, alt: altTwoGases,
                text: q('Khí gas nấu bếp chủ yếu là hỗn hợp propane C₃H₈ (44 g/mol) và butane C₄H₁₀ (58 g/mol).', 'Cooking gas is mainly a mixture of propane C₃H₈ (44 g/mol) and butane C₄H₁₀ (58 g/mol).') },
              { svg: figDensity, alt: altDensity,
                text: q('Không khí trung bình khoảng 29 g/mol, nên tỉ khối của gas so với không khí chừng 1,5 tới 2.', 'Air averages about 29 g/mol, so cooking gas has a relative density of roughly 1.5 to 2.') },
              { svg: figSinkFloor, alt: altSinkFloor,
                text: q('Lặng gió thì gas nặng nên chìm sát sàn; có gió hay quạt thì gas trộn lẫn vô không khí.', 'Gas sinks in still air because it is heavier; wind or fans mix it into the room air.') },
              { svg: figAlarmLow, alt: altAlarmLow,
                text: q('Gắn máy báo sát sàn giúp máy chạm lớp khí rò sớm; gắn trên trần sẽ báo trễ hơn nhiều.', 'Mounting the alarm near the floor catches leaking gas early; a ceiling alarm reacts much later.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8hg-c1', 'explain',
              q('Giả sử tủ gỗ để bình gas có khoét hai lỗ thông gió sát đáy tủ thông ra ngoài trời. Vì sao thợ lại khoét sát đáy?',
                'Suppose a kitchen cabinet holding a gas cylinder has two vents cut right at the bottom leading outdoors. Why cut them at the bottom?'),
              [
                [q('Để ánh sáng ngoài sân rọi vào cho dễ nhìn van bình gas', 'So outdoor sunlight shines in to show the cylinder valve'),
                  q('Muốn có ánh sáng thì người ta khoét lỗ ở sát đáy hay ở ngang tầm mắt?', 'To let light in, would you cut holes at the bottom or at eye level?')],
                [q('Để gió thổi làm mát vỏ bình gas xanh cho khỏi bị nóng', 'So outdoor air cools the blue gas cylinder wall'),
                  q('Nếu chỉ để làm mát thì sao phải khoét đúng sát đáy mà không khoét ở giữa tủ?', 'If it were only for cooling, why right at the bottom and not halfway up?')],
                [q('Gas nặng hơn không khí nên chìm đáy và theo lỗ thoát ra ngoài', 'Gas is heavier than air, so it sinks and drains out the vents'),
                  q('Khí gas rò rỉ chìm xuống đáy tủ; lỗ thông sát đáy giúp khí thoát ra ngoài trời, không đọng lại.', 'Leaking gas sinks to the cabinet floor, so bottom vents let it drain outdoors instead of pooling.'), true],
                [q('Để hơi ẩm trong tủ bay ra ngoài, giữ cho vỏ bình khỏi bị rỉ sét', 'So damp air can leave the cabinet and the steel cylinder does not rust'),
                  q('Nếu van bị rò, thứ gì trong tủ cần có lối ra, và nó nằm cao hay thấp?', 'If the valve leaks, what needs a way out, and does it sit high or low?')]
              ],
              q('Khí gas nấu bếp nặng hơn không khí nên nếu rò nhẹ sẽ chìm xuống đáy tủ. Khoét lỗ thông sát đáy thông ra ngoài trời giúp khí thoát ra ngoài, không đọng lại bên trong.',
                'Cooking gas is heavier than air, so any small leak sinks to the bottom of the cabinet. Bottom vents leading outdoors let the gas drain out rather than pooling inside.'),
              { svg: figC1, alt: q('Tủ đặt bình gas xanh đậm có hai lỗ thông nhỏ sát đáy, chỉ mũi tên sang ô dấu hỏi xem vì sao khoét sát đáy.', 'A cabinet holding a dark-blue cylinder with two bottom vents points to a question mark box asking why vents are at the bottom.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Khí nào cũng nhẹ nên rò ra là bay hết lên trần?” Không. Phải so khối lượng mol với không khí (29 g/mol): nặng hơn sẽ chìm.', '“Does every gas float up to the ceiling?” No. Compare molar mass with air (29 g/mol): heavier gases sink.') },
          {
            type: 'chain',
            title: q('Nhận biết mùi gas và cách xử lí an toàn', 'Spotting gas odour and staying safe'),
            items: [
              { svg: figOdour, alt: q('Bình gas vốn chứa khí không mùi chỉ mũi tên sang khung có chấm cam biểu thị đã thêm chất tạo mùi hắc.', 'A gas cylinder of odourless gas points to orange dots showing an added sharp odourant.'),
                text: q('Khí gas vốn không màu, không mùi nên nhà cung cấp trộn thêm chất tạo mùi hắc để sớm nhận ra.', 'Cooking gas is colourless and odourless, so suppliers add a strong odour to help people spot leaks early.') },
              { svg: figNoSwitch, alt: q('Bên trái là công tắc điện bị gạch chéo đỏ; bên phải là bình gas có dấu gạch chéo ở van không tự đụng.', 'On the left, a wall switch is crossed out; on the right, a gas cylinder valve is crossed out.'),
                text: q('Có mùi gas thì không bật hay tắt đèn, quạt, điện thoại, và con không tự khoá van một mình.', 'If you smell gas, never flip lights, fans or phones, and never try to turn the valve alone.') },
              { svg: figLeaveCall, alt: altLeaveCall,
                text: q('Đi nhanh ra chỗ thoáng ngoài nhà, báo ngay người lớn và gọi 114 hoặc 113 để thợ tới kiểm tra.', 'Leave at once to open air outside, tell an adult, and call 114 or 113 for trained help.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8hg-c2', 'real-world',
              q('Giả sử ở phòng thử lặng gió, muốn so nơi tụ của khí CO₂ (nặng hơn không khí) và khí He (nhẹ hơn không khí), cách nào công bằng nhất?',
                'Suppose in a still lab you want to compare where CO₂ (heavier than air) and He (lighter than air) gather. Which test is fairest?'),
              [
                [q('Hai hộp kín y hệt, bơm cùng số lít, đo đáy và nóc sau 1 phút, 5 lần', 'Two identical sealed boxes, same litres, check top and floor after 1 min, 5 trials'),
                  q('Giữ y hệt hộp, lượng khí, độ lặng gió, đo cả đáy lẫn nóc sau 1 phút và lặp 5 lần mới đáng tin.', 'Keeping boxes, volume, still air, top-and-floor checks after 1 min and 5 trials makes it fair.'), true],
                [q('Bơm nhiều CO₂ vào hộp lớn, bơm ít He vào hộp nhỏ rồi đo một lần', 'Pump lots of CO₂ into a big box, little He into a small box, check once'),
                  q('Hộp khác cỡ, lượng khí khác nhau mà chỉ đo 1 lần thì có so sánh công bằng hai chất khí được không?', 'With different box sizes, gas volumes and only 1 trial, can you compare the two gases fairly?')],
                [q('Mở quạt thổi mạnh vào hộp CO₂, còn hộp He để kín lặng gió rồi đo', 'Blow a strong fan on the CO₂ box while keeping the He box still'),
                  q('Gió quạt làm khí trộn lẫn vào không khí. Một bên có quạt, một bên lặng gió có công bằng không?', 'A fan mixes gas with air. Is testing one box in wind and the other in still air fair?')],
                [q('Chỉ đo ở sát đáy cả hai hộp ngay lúc vừa mở van bơm khí vào', 'Measure only at the floor of both boxes the instant the valve opens'),
                  q('Chỉ đo ở đáy mà bỏ qua nóc hộp thì sao thấy được khí nhẹ bay lên trên?', 'If you only check the floor and skip the top, how will you see a light gas rising?')]
              ],
              q('Phép thử công bằng phải giữ y hệt cỡ hộp, lượng khí, trạng thái lặng gió, đo cả ở đáy lẫn nóc sau cùng thời gian 1 phút và lặp lại 5 lần.',
                'A fair test keeps box size, gas volume and still air identical, measures both floor and top after the same 1 minute, and repeats 5 trials.'),
              { svg: figC2, alt: q('Ba khung trung tính: hộp chứa CO₂ 44, hộp chứa He 4 và ô dấu hỏi về cách thử công bằng.', 'Three neutral frames: a box with CO₂ 44, a box with He 4, and a question mark box asking which test is fair.') })
          },
          { type: 'callout', kind: 'real', text: q('Khí gas nặng gấp chừng 1,5–2 lần không khí; quy định phòng cháy Singapore khuyên gắn máy báo gas cách sàn không quá 30 cm.', 'Cooking gas is roughly 1.5–2 times heavier than air; Singapore fire rules advise mounting alarms within 30 cm of the floor.') },
          {
            type: 'chain',
            title: q('Hai con số thật cần nhớ', 'Two real numbers to remember'),
            items: [
              { svg: figRealNum, alt: q('Hai khung số thật: khí gas nặng gấp 1,5 đến 2 lần không khí, và quy định Singapore khuyên gắn máy báo cách sàn không quá 30 cm.', 'Two real-number boxes: gas is 1.5–2 times heavier than air, and Singapore rules advise mounting alarms within 30 cm of the floor.'),
                text: q('Tỉ khối gas nấu bếp khoảng 1,5–2 lần không khí; máy báo gắn cách sàn không quá 30 cm.', 'Cooking gas is about 1.5–2 times air; alarms sit at most 30 cm above the floor.') },
              { svg: figAlarmLow, alt: altAlarmLow,
                text: q('Máy báo gas bếp và máy báo khói dò hai thứ khác nhau nên được gắn ở hai độ cao khác nhau.', 'Cooking-gas alarms and smoke alarms detect different things, so they are mounted at two different heights.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Máy báo gas và máy báo khói là một?” Không. Hai máy dò hai thứ khác nhau nên máy báo khói gắn trần, máy báo gas gắn sát sàn.', '“Are gas alarms and smoke alarms the same?” No. They detect different things, so smoke alarms sit high and gas alarms low.') },
          { type: 'callout', kind: 'model', text: q('Mọi tình huống, thí nghiệm phòng thử, bảng bốn máy báo và các ca trò 1 trong bài đều là giả sử để rèn cách suy luận.', 'All scenarios, test-room setups, four-alarm tables and Game 1 cases in this lesson are made up for practice.') },
          { type: 'callout', kind: 'warning', text: q('Có mùi gas: không bật hay tắt đồ điện, không khoá van một mình. Ra chỗ thoáng ngoài nhà, báo người lớn, gọi 114 hoặc 113.', 'Smell gas: touch no electrical switches and never turn the valve alone. Go outside to fresh air, tell an adult, call 114 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: bình gas rò khí chìm sát sàn chạm máy báo gắn thấp; ra cửa ngoài trời và gọi 114 hoặc 113.', 'Summary diagram: leaking gas sinks near the floor to a low alarm; exit outdoors and call 114 or 113.') },
        keyPoints: [
          { svg: figTwoGases, alt: altTwoGases, text: q('Gas bếp gồm propane (44) và butane (58 g/mol).', 'Cooking gas mixes propane (44) and butane (58 g/mol).') },
          { svg: figDensity, alt: altDensity, text: q('So với không khí (29), gas nặng gấp 1,5–2 lần.', 'Compared with air (29), gas is 1.5–2× heavier.') },
          { svg: figSinkFloor, alt: altSinkFloor, text: q('Lặng gió gas chìm sát sàn; có gió thì trộn lẫn.', 'Gas sinks in still air; wind mixes it around.') },
          { svg: figAlarmLow, alt: altAlarmLow, text: q('Máy báo gas gắn sát sàn (≤ 30 cm) để báo sớm.', 'Mount gas alarms low (≤ 30 cm) for early warning.') },
          { svg: figLeaveCall, alt: altLeaveCall, text: q('Có mùi gas: tránh đồ điện, ra ngoài, gọi 114/113.', 'Smell gas: no switches, go outside, call 114/113.') }
        ],
        links: [
          { lesson: 'c8-mole', note: q('Bài Mol và tỉ khối giúp tính khối lượng mol, số mol, thể tích mol 24,79 L và so nặng nhẹ với không khí 29 g/mol.', 'Moles and relative density cover molar mass, moles, 24.79 L molar volume, and comparing gases to air at 29 g/mol.') },
          { lesson: 'c8-lab-safety', note: q('Bài An toàn phòng thí nghiệm nhắc cách nhận biết dấu hiệu nguy hiểm và rời khỏi khu vực rủi ro trước khi xử lí.', 'Lab safety reinforces spotting hazards early and moving to a safe area before calling for trained help.') }
        ]
      },
      practice: {
        questions: [
          mc('c8hg-p1', 'connect',
            q('Nối với bài Mol và tỉ khối. Hiện tượng nào có cùng lí do với việc khí gas chìm xuống sát mặt sàn?',
              'Link to Moles and relative density. Which event shares the same cause as cooking gas sinking to the floor?'),
            [
              [q('Đường cát thả vào cốc nước ấm rồi khuấy đều cho tan hết', 'Sugar dropped into warm water and stirred until dissolved'),
                q('Đường tan trong nước là chất rắn hoà tan, có phải hai chất khí nặng nhẹ khác nhau không?', 'Sugar dissolving in water is a solid forming a solution, not two gases of different density.')],
              [q('Thầy cô nghiêng cốc đầy khí CO₂ để khí chảy xuống cốc thấp hơn', 'A teacher tilts a CO₂ beaker so the gas pours to a lower cup'),
                q('CO₂ có khối lượng mol 44 g/mol, nặng hơn không khí 29 g/mol nên cũng chìm và chảy xuống thấp.', 'CO₂ has molar mass 44 g/mol, heavier than air at 29 g/mol, so it sinks and pours downward.'), true],
              [q('Áo ướt phơi ngoài sân có nắng và gió nên khô dần sau vài giờ', 'Wet shirts hung in sun and breeze dry out after a few hours'),
                q('Ở đây có hai chất khí nặng nhẹ khác nhau không?', 'Are there two gases of different weight here?')],
              [q('Mùi cơm chín từ nồi lan khắp gian bếp khi quạt trần đang quay', 'Smell of cooked rice spreads across the room under a ceiling fan'),
                q('Mùi lan đi nhờ khí nặng hơn hay nhờ quạt đẩy?', 'Does the smell spread because of weight or because the fan pushes it?')]
            ],
            q('Khí CO₂ nặng 44 g/mol, lớn hơn không khí 29 g/mol nên khi nghiêng cốc, CO₂ chìm xuống cốc thấp hơn hệt như rót nước — cùng lí do tỉ khối lớn hơn 1 như khí gas.',
              'CO₂ is 44 g/mol versus 29 g/mol for air, so tilting the beaker lets it sink into the lower cup like water — the same relative density > 1 reason as cooking gas.'),
            { svg: figP1, alt: q('Hai cốc đặt lệch độ cao chỉ mũi tên sang ô dấu hỏi xem hiện tượng nào cùng lí do với khí gas chìm.', 'Two beakers at different heights point to a question mark box asking which event shares the same cause.') }),
          mc('c8hg-p2', 'find-error',
            q('Bạn Lâm nói: “Mở cửa một lúc thấy hết mùi gas là hết sạch gas rồi, vô bật đèn nấu cơm tiếp được.” Bạn Lâm sai ở đâu?',
              'Lam says: “Once the gas smell fades after airing, all gas is gone so we can flip the lights and cook.” Where is Lam wrong?'),
            [
              [q('Nên đóng chặt cửa sổ lại cho mùi gas khỏi bay sang nhà hàng xóm', 'Windows should stay shut so gas smell does not reach neighbours'),
                q('Đóng kín cửa làm khí gas kẹt lại trong nhà càng nguy hiểm hơn; điểm sai của Lâm là gì?', 'Shutting windows traps gas indoors and raises danger; what was Lam’s real mistake?')],
              [q('Phải bật quạt trần chạy mạnh lên ngay để thổi hết mùi rồi mới nấu', 'Turn the ceiling fan on high right away to clear the smell first'),
                q('Bật công tắc quạt khi nghi có gas có an toàn không, hay dễ phát tia lửa điện?', 'Is flipping a fan switch safe when gas may remain, or can it make an electric spark?')],
              [q('Chỉ cần ngửi thật sát mặt sàn bếp, không thấy mùi thì bật bếp ngay', 'Just sniff right by the kitchen floor; if clear, turn the stove on'),
                q('Trẻ em có nên quay lại gần chỗ nghi rò gas để tự ngửi kiểm tra thay thợ không?', 'Should a child go back near a suspected leak to sniff instead of waiting for technicians?')],
              [q('Hết mùi chưa chắc hết gas, khí còn đọng chỗ thấp; phải chờ thợ đo', 'Less smell does not mean no gas; it pools low, so wait for checks'),
                q('Mũi dễ quen mùi và khí gas nặng còn đọng sát sàn; chỉ vào khi thợ hoặc lính cứu hoả kiểm tra xong.', 'Noses miss faint odours while heavy gas lingers low; wait until technicians or firefighters clear it.'), true]
            ],
            q('Bớt nghe mùi không bảo đảm hết gas: khí nặng vẫn có thể đọng ở góc thấp. Không bật đèn hay bếp mà chờ thợ chuyên môn hoặc lính cứu hoả kiểm tra an toàn.',
              'Fading odour never proves gas is gone: heavy gas can still pool low. Never flip switches or light the stove; wait until technicians or firefighters confirm it is safe.'),
            { svg: figP2, alt: q('Phòng bếp có công tắc điện chỉ mũi tên đỏ sang ô dấu hỏi xem lời bạn Lâm sai ở đâu.', 'A kitchen with a wall switch points with a red arrow to a question mark box asking where Lam is wrong.') }),
          mc('c8hg-p3', 'what-if',
            q('Giả sử một quán ăn để bình gas dưới tầng hầm kín không có lỗ thông, van rò nhẹ suốt đêm. Chuyện gì dễ xảy ra?',
              'Suppose a shop keeps a gas cylinder in a sealed basement with no vents, and its valve leaks gently overnight. What likely happens?'),
            [
              [q('Gas nặng hơn không khí nên đọng dần từ sàn hầm lên, rất nguy hiểm', 'Heavier gas pools up from the basement floor, creating high danger'),
                q('Vì nặng hơn không khí và hầm kín không lối thoát, khí gas tích dày dần sát sàn hầm suốt đêm.', 'Heavier than air with no exit, the gas builds up thickly from the basement floor overnight.'), true],
              [q('Gas bay lên đọng sát trần hầm, nên sàn hầm vẫn không có gì', 'Gas rises and gathers under the ceiling, so nothing is left at the floor'),
                q('Con so khối lượng mol của gas với không khí coi: nó nằm cao hay thấp?', 'Compare the molar mass of the gas with air: does it sit high or low?')],
              [q('Gas loãng dần rồi tự tan hết, vì tầng hầm rộng hơn gian bếp rất nhiều', 'Gas thins out and disappears by itself, as a basement is bigger than a kitchen'),
                q('Hầm kín không có lối thoát thì gas đi đâu cho hết được?', 'With no way out of a closed basement, where could the gas go?')],
              [q('Van chỉ rò nhẹ nên cả đêm thoát ra chút xíu, không đáng lo gì', 'A slight leak lets out only a little overnight, nothing to worry about'),
                q('Rò ít mà kéo dài cả đêm, lại không có lối thoát, thì lượng gas cộng dồn ra sao?', 'A small leak all night with no way out: how does the amount add up?')]
            ],
            q('Khí gas nặng gấp 1,5–2 lần không khí nên trong tầng hầm kín, khí rò sẽ chìm và tích tụ dần từ mặt sàn lên, không tự thoát ra được và cực kì nguy hiểm.',
              'At 1.5–2 times air’s density, leaking gas in a sealed basement sinks and accumulates from the floor upward with no way out, creating severe danger.'),
            { svg: figP3, alt: q('Bình gas đặt trong tầng hầm kín chỉ mũi tên cam sang ô dấu hỏi xem chuyện gì xảy ra nếu rò suốt đêm.', 'A gas cylinder in a closed basement points with an orange arrow to a question mark box asking what happens overnight.') }),
          {
            id: 'c8hg-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử ở nhà máy, kĩ sư cho 88 g propane lỏng (C₃H₈ = 44 g/mol) bay hơi hết thành khí ở 25 °C, 1 bar (1 mol = 24,79 L). Thu được bao nhiêu lít khí?',
              'Suppose at a plant an engineer vaporises 88 g of liquid propane (C₃H₈ = 44 g/mol) at 25 °C and 1 bar (1 mol = 24.79 L). How many litres of gas form?'),
            figure: { svg: figP4, alt: q('Bình gas cạnh khung ghi 88 g C₃H₈ (44 g/mol) và 1 mol = 24,79 L; bên dưới hỏi thể tích khí bằng bao nhiêu lít.', 'A gas cylinder beside boxes showing 88 g C₃H₈ (44 g/mol) and 1 mol = 24.79 L; below asks for the gas volume in litres.') },
            answer: 49.58, tolerance: 0, unit: q('L', 'L'),
            commonErrors: [
              { value: 2, feedback: q('Con đang có số mol hay số lít? Đề hỏi đại lượng nào?', 'Do you have moles or litres? Which one does the question ask for?') },
              { value: 24.79, feedback: q('Con đang tính cho mấy mol khí? Đề cho bao nhiêu gam propane?', 'How many moles did you use? How many grams of propane are given?') },
              { value: 88, feedback: q('Số này đo bằng gam hay bằng lít? Cần đổi qua đại lượng nào trước?', 'Is this in grams or litres? What must you convert to first?') }
            ],
            wrongFeedback: q('Từ số gam và khối lượng mol, con tính được số mol trước, rồi làm sao ra số lít khí?', 'From grams and molar mass you find moles first—how do you turn moles into litres of gas?'),
            hint: q('Một mol propane nặng mấy gam? Từ đó con tìm được đại lượng nào?', 'What is the mass of one mole of propane? What can you find from it?'),
            explain: q('Số mol propane là 88 : 44 = 2 mol. Ở 25 °C và 1 bar, 1 mol khí chiếm 24,79 L nên thể tích khí là 2 · 24,79 = 49,58 L.',
              'Moles of propane are 88 / 44 = 2 mol. At 25 °C and 1 bar, 1 mole occupies 24.79 L, so the gas volume is 2 · 24.79 = 49.58 L.')
          },
          {
            id: 'c8hg-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm sự việc khi van bình gas rò nhẹ trong bếp có máy báo gắn thấp theo đúng trình tự xảy ra.',
              'Put these five events in order when a gas valve leaks gently in a kitchen with a low-mounted alarm.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty boxes numbered 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Van bình gas hở nhẹ khi bếp đang lặng gió', 'The gas cylinder valve leaks slightly in a still kitchen') },
              { text: q('Khí propane và butane thoát ra ngoài không khí', 'Propane and butane gas escape into the kitchen air') },
              { text: q('Khí nặng hơn không khí nên chìm xuống, lan sát sàn', 'Heavier than air, the gas sinks and spreads along the floor') },
              { text: q('Lớp khí lan sát sàn chạm tới máy báo gắn thấp', 'The floor-level gas layer reaches the low-mounted alarm') },
              { text: q('Máy phát tiếng kêu báo động, mọi người đi ra ngoài', 'The alarm sounds a warning and everyone walks outside') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Van hở nhẹ làm khí gas thoát ra; do nặng hơn không khí nên khí chìm và lan sát mặt sàn, chạm tới máy báo gắn thấp khiến máy kêu để mọi người kịp ra ngoài.',
              'A slight valve leak lets gas escape; being heavier than air it sinks and spreads across the floor, reaching the low alarm so it sounds and everyone exits safely.')
          },
          mc('c8hg-p6', 'real-world',
            q('Bốn máy báo gas giả sử: cách sàn 20 tới 180 cm, kêu sau 10 tới 60 giây. Cần cách sàn không quá 30 cm, kêu trong không quá 20 giây. Chọn máy nào?', 'The table lists four supposed gas alarms, 20 to 180 cm above the floor, sounding after 10 to 60 s. You need one no more than 30 cm up that sounds within 20 s. Which one?'),
            [
              [q('Máy A vì gắn cách sàn 25 cm, thấp hơn mức 30 cm quy định', 'Alarm A because 25 cm from the floor is within the 30 cm rule'),
                q('Máy A đủ thấp, nhưng thời gian chờ tới lúc kêu có đạt yêu cầu không?', 'Alarm A is low enough, but does its delay meet the requirement?')],
              [q('Máy B vì phát tiếng kêu nhanh nhất bảng chỉ sau 10 s', 'Alarm B because it sounds the fastest in the table at 10 s'),
                q('Máy B kêu nhanh, nhưng chỗ gắn có đủ thấp không?', 'Alarm B is quick, but is it mounted low enough?')],
              [q('Máy C vì gắn cách sàn 20 cm và kêu sớm sau 15 s', 'Alarm C because it sits 20 cm low and sounds in 15 s'),
                q('Máy C đạt cả hai điều kiện: cách sàn 20 cm và kêu sau 15 giây.', 'Alarm C meets both conditions: 20 cm above the floor and sounding after 15 s.'), true],
              [q('Máy D vì gắn ở tầm giữa tường 90 cm cho dễ nhìn thấy đèn', 'Alarm D because 90 cm mid-wall makes the light easy to see'),
                q('Máy D có đạt được điều kiện nào trong hai điều kiện không?', 'Does Alarm D meet either of the two conditions?')]
            ],
            q('Chỉ có máy C đạt cả hai điều kiện: cách sàn 20 cm và kêu sau 15 giây. Máy A kêu quá chậm (60 giây), máy B gắn quá cao (180 cm), còn máy D trượt cả hai mức.', 'Only alarm C meets both conditions: 20 cm up and sounding after 15 s. Alarm A is too slow (60 s), alarm B too high (180 cm), and alarm D fails both.'),
            { svg: figP6, alt: q('Bảng bốn máy báo giả sử: A cách sàn 25 cm kêu 60 s; B 180 cm kêu 10 s; C 20 cm kêu 15 s; D 90 cm kêu 40 s; hỏi máy đạt ≤ 30 cm và ≤ 20 s.', 'Table of four test alarms: A 25 cm, 60 s; B 180 cm, 10 s; C 20 cm, 15 s; D 90 cm, 40 s; asks which meets ≤ 30 cm and ≤ 20 s.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống giả sử quanh máy báo gas kêu lặp lại, so sánh hai loại máy trong phòng thử và xử lí khi có mùi gas.',
          'Three made-up situations around repeated alarm beeps, comparing two alarms in a test room, and reacting to a gas smell.'),
        questions: [
          mc('c8hg-a1', 'real-world',
            q('Giả sử máy báo gas quán ăn hay kêu lúc 3 giờ chiều; thợ đo không rò, đúng giờ quán lau sàn bằng nước có cồn. Kiểm tra sao?',
              'Suppose a shop’s gas alarm often beeps at 3 pm; technicians find no leak, right when floors are mopped with alcohol cleaner. How to check?'),
            [
              [q('Rút điện máy báo mỗi chiều lúc 3 giờ để máy khỏi kêu làm phiền', 'Unplug the alarm every day at 3 pm so it stops bothering staff'),
                q('Nếu hôm nào gas rò thật vào lúc 3 giờ chiều mà đã rút điện máy báo thì chuyện gì sẽ xảy ra?', 'If a real gas leak happened at 3 pm while the alarm was unplugged, what would happen?')],
              [q('Đổi nước lau không cồn 1 tuần, quay lại 1 tuần; kêu vẫn ra ngoài', 'Try alcohol-free cleaner 1 week, then back 1 week; still exit'),
                q('Đổi luân phiên hai loại nước lau giúp kiểm tra hơi cồn, còn mỗi lần máy kêu vẫn giữ an toàn ra ngoài gọi thợ.', 'Alternating cleaners tests alcohol vapour while still exiting and calling technicians whenever the alarm sounds.'), true],
              [q('Gắn máy lên sát trần nhà cho xa mặt sàn vừa lau bằng nước cồn', 'Move the alarm up to the ceiling far from the mopped floor'),
                q('Dời máy báo gas lên sát trần nhà thì khi có khí gas rò nặng hơn không khí, máy có còn báo sớm không?', 'If you move a gas alarm to the ceiling, will it still catch heavy leaking gas early?')],
              [q('Mỗi lần máy kêu lúc 3 giờ chiều thì cứ kệ, không cần ra ngoài nữa', 'Ignore every 3 pm alarm beep since it is surely just the cleaner'),
                q('Coi thường tiếng báo động vì nghĩ là báo giả có thể làm bỏ sót lần rò gas thật không?', 'Could ignoring an alarm as a false beep make everyone miss a real gas leak?')]
            ],
            q('Nghi hơi cồn làm máy báo kêu thì đổi sang nước lau không cồn 1 tuần rồi quay lại loại cũ 1 tuần, ghi giờ kêu để đối chiếu; nhưng lần nào máy kêu vẫn phải ra ngoài và nhờ thợ đo.',
              'To test if alcohol vapour triggers it, switch to alcohol-free cleaner for 1 week then back for 1 week and log alarm times—while still exiting and calling technicians every time it sounds.'),
            { svg: figA1, alt: q('Phòng bếp có máy báo gắn thấp kêu lúc 15:00 chỉ mũi tên sang ô dấu hỏi xem nên kiểm tra nguyên nhân ra sao.', 'A kitchen with a low alarm sounding at 15:00 points to a question mark box asking how to test the cause.') }),
          mc('c8hg-a2', 'real-world',
            q('Giả sử phòng thử muốn so máy báo X và máy Y xem loại nào nhạy hơn. Cách thiết kế nào công bằng nhất?',
              'Suppose a test lab wants to compare Alarm X and Alarm Y for speed. Which test plan is fairest?'),
            [
              [q('Gắn máy X sát sàn, gắn máy Y lên trần rồi thả cùng lượng khí thử', 'Mount Alarm X at floor level and Alarm Y at the ceiling with equal gas'),
                q('Hai máy đặt ở hai độ cao khác hẳn nhau thì sao biết máy nào nhạy hơn do chính máy đó?', 'With two very different heights, how can you tell which alarm itself reacts faster?')],
              [q('Thả khí ngay sát mũi máy X, còn máy Y đặt xa gấp đôi rồi bấm giờ', 'Release gas right beside Alarm X while placing Alarm Y twice as far'),
                q('Khoảng cách tới chỗ thả khí khác nhau gấp đôi thì cuộc so sánh có công bằng cho máy Y không?', 'If Alarm Y is twice as far from the gas release, is that a fair race?')],
              [q('Thử máy X khi tắt quạt, thử máy Y khi bật quạt mạnh, mỗi loại 1 lần', 'Test Alarm X with fan off and Alarm Y with fan on high, 1 trial each'),
                q('Khác gió quạt mà lại chỉ thử 1 lần duy nhất thì kết quả có đáng tin để so sánh hai máy không?', 'With different wind and just 1 trial each, can the result fairly compare both alarms?')],
              [q('Cùng độ cao, cùng khoảng cách, cùng lượng khí, lặng gió, mỗi loại 10 lần', 'Same height, same distance, same gas amount, still air, 10 trials each'),
                q('Giữ giống hệt độ cao, khoảng cách, lượng khí, độ lặng gió và lặp 10 lần mỗi loại mới so sánh công bằng.', 'Matching height, distance, gas amount, still air and running 10 trials each gives a fair comparison.'), true]
            ],
            q('Muốn so sánh công bằng máy X và máy Y, cần giữ y hệt độ cao, khoảng cách tới nguồn khí, lượng khí thử, phòng lặng gió và đo lặp lại 10 lần cho mỗi loại máy.',
              'To compare Alarms X and Y fairly, keep height, distance to the gas source, gas amount, and still air identical, and repeat 10 trials for each alarm.'),
            { svg: figA2, alt: q('Ba khung trung tính: máy báo X, máy báo Y và ô dấu hỏi về cách thử so sánh công bằng.', 'Three neutral frames: Alarm X, Alarm Y, and a question mark box asking how to compare them fairly.') }),
          {
            id: 'c8hg-a3', type: 'open', kind: 'explain',
            prompt: q('Giả sử con vào bếp nghe mùi gas nồng, thấy em nhỏ cầm điện thoại đứng ngay trong bếp định gọi mẹ. Con làm gì ngay lúc đó?',
              'Suppose you enter the kitchen, smell strong gas, and see a younger sibling holding a phone inside about to call Mum. What do you do right away?'),
            figure: { svg: figA3, alt: q('Phòng bếp có chiếc điện thoại chỉ mũi tên đỏ sang ô dấu hỏi xem cần xử lí ngay thế nào khi có mùi gas.', 'A kitchen showing a phone points with a red arrow to a question mark box asking what to do immediately when smelling gas.') },
            points: [
              q('Nhắc em khoan bấm điện thoại và không bật hay tắt bất kì đồ điện nào.', 'Tell your sibling not to press the phone or flip any electrical switch.'),
              q('Không tự khoá van bình gas; dắt em đi nhanh ra chỗ thoáng ngoài nhà.', 'Do not turn the gas valve alone; lead your sibling quickly outside.'),
              q('Ra chỗ thoáng ngoài nhà rồi mới báo người lớn và gọi 114 hoặc 113.', 'Once outside in open air, tell an adult and call 114 or 113.')
            ],
            model: q('Con kêu em khoan bấm điện thoại và không đụng công tắc hay đồ điện nào, cũng không tự khoá van bình gas. Con dắt em đi nhanh ra chỗ thoáng ngoài nhà. Ra ngoài an toàn rồi mới báo ngay người lớn và gọi 114 hoặc 113 nhờ hỗ trợ.',
              'I tell my sibling not to press the phone or touch any switches, and I do not touch the gas valve. I lead my sibling quickly outside to open air. Only once outside do we tell an adult and call 114 or 113 for help.'),
            explain: q('Câu trả lời đầy đủ nêu đủ ba bước: cản em bấm điện thoại hay đụng đồ điện (và không tự khoá van), đưa em ra chỗ thoáng ngoài nhà trước, rồi mới báo người lớn và gọi 114 hoặc 113.',
              'A complete reply covers all three steps: stop phone or switch use (and leave the valve alone), get both children outside to fresh air first, then tell an adult and call 114 or 113.')
          }
        ],
        mission: q('Ngồi ở bàn học (không vô bếp, không đụng bình gas): con vẽ sơ đồ nhà mình, đánh dấu cửa ra ngoài gần bếp nhất và một chỗ thoáng ngoài nhà để cả nhà hẹn gặp, ghi số 114 và 113 lên sơ đồ. Kẻ bảng ba khí: propane 44, butane 58, không khí 29 g/mol, tính tỉ khối hai khí đầu so với không khí. Viết 2 câu: hai khí đó nằm cao hay thấp, và vì sao không được bật đèn khi có mùi gas.',
          'At your desk (never enter the kitchen or touch the cylinder): sketch your home map, mark the exit closest to the kitchen and an outdoor meeting spot, and write 114 and 113 on it. Make a table of propane 44, butane 58, and air 29 g/mol, and compute both ratios to air. Write 2 sentences on whether they stay high or low and why you never flip lights if you smell gas.')
      },
      review: {
        cards: [
          { id: 'c8hg-r1', front: q('Khí gas nấu bếp chủ yếu gồm hai khí nào, và khối lượng mol của chúng là bao nhiêu?', 'Which two gases make up most cooking gas, and what are their molar masses?'),
            back: q('Chủ yếu là hỗn hợp propane C₃H₈ (44 g/mol) và butane C₄H₁₀ (58 g/mol).', 'Mainly a mixture of propane C₃H₈ (44 g/mol) and butane C₄H₁₀ (58 g/mol).') },
          { id: 'c8hg-r2', front: q('So với không khí (29 g/mol), khí gas nặng gấp khoảng mấy lần và đi về hướng nào khi lặng gió?', 'Compared with air (29 g/mol), how heavy is cooking gas and where does it move in still air?'),
            back: q('Nặng gấp chừng 1,5 tới 2 lần không khí nên khi lặng gió sẽ chìm xuống sát mặt sàn; có gió hay quạt thì trộn lẫn vô không khí.', 'Roughly 1.5 to 2 times heavier than air, so in still rooms it sinks near the floor; wind or fans mix it into air.') },
          { id: 'c8hg-r3', front: q('Vì sao máy báo gas gắn sát sàn (≤ 30 cm) còn máy báo khói gắn trên trần?', 'Why are cooking-gas alarms mounted near the floor (≤ 30 cm) while smoke alarms sit on the ceiling?'),
            back: q('Hai máy dò hai thứ khác nhau: khí gas nặng nên chìm xuống thấp, máy gắn sát sàn mới chạm khí rò sớm để báo kịp.', 'They detect different things: heavy cooking gas sinks low, so a floor-level alarm catches leaks early.') },
          { id: 'c8hg-r4', front: q('Vì sao khí gas nấu bếp lại có mùi hắc khó chịu dù vốn không mùi?', 'Why does cooking gas have a sharp smell even though it starts odourless?'),
            back: q('Nhà cung cấp trộn thêm một chất tạo mùi hắc để người dùng dễ phát hiện sớm ngay khi có rò rỉ.', 'Suppliers add a sharp-smelling substance so people can detect a leak right away.') },
          { id: 'c8hg-r5', front: q('Khi nghe mùi gas trong nhà cần nhớ quy tắc an toàn nào?', 'What safety rule must you follow whenever you smell gas indoors?'),
            back: q('Có mùi gas: không bật hay tắt đồ điện, không khoá van một mình. Ra chỗ thoáng ngoài nhà, báo người lớn, gọi 114 hoặc 113.', 'Smell gas: touch no electrical switches and never turn the valve alone. Go outside to fresh air, tell an adult, call 114 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
