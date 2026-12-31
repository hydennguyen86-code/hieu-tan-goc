/* Lesson: p8-stair-switch — Công tắc cầu thang: sao bật dưới nhà mà tắt được trên lầu? /
 * Stair switches: how can you turn it on downstairs and off upstairs?
 * Ý chính vật lí (bài mở rộng phần Mạch điện đơn giản, KHTN 8):
 * (1) Công tắc thường chỉ có hai chỗ nối: đóng thì kín mạch, mở thì hở. Lắp hai công tắc thường nối tiếp
 *     thì phải đóng cả hai đèn mới sáng; lắp song song thì phải mở cả hai đèn mới tắt;
 * (2) Mạch cầu thang dùng hai công tắc ba cực (công tắc đổi đường): mỗi cái có một chân chung và hai chân ra;
 *     gạt là đổi từ chân 1 sang chân 2, không có thế bỏ trống; dây 1 nối chân 1 với chân 1, dây 2 nối chân 2 với chân 2;
 * (3) Hai công tắc cùng ở một dây (1–1 hoặc 2–2): mạch kín, đèn sáng. Khác dây (1–2 hoặc 2–1): mạch hở, đèn tắt;
 * (4) Gạt bất cứ công tắc nào một lần đều đổi từ cùng dây sang khác dây hoặc ngược lại nên đèn luôn đổi;
 *     nhìn riêng một cần gạt lên hay xuống không biết được đèn sáng hay tắt, phải nhìn bóng đèn;
 * (5) Mọi hình vẽ và lắp thử trong bài đều là mô hình dùng pin 1,5 V hoặc 3 V; không hướng dẫn nối điện nhà.
 *
 * Nguồn tham khảo (ngày đọc 2026-12-27):
 * - Đại học Kentucky, https://www.pa.uky.edu/sciworks/courses/em/stairs.htm [trích]:
 *   hai công tắc đổi đường và thêm một dây; hai cần cùng phía thì đèn sáng, khác phía thì tắt; nối hai dây bắt chéo thì ngược lại.
 * - Đại học Wake Forest, http://users.wfu.edu/matthews/courses/p230/switches/SwitchesTut.html [trích]:
 *   bốn thế gạt, hai thế sáng, hai thế tắt; mạch phải kín thì bóng mới sáng.
 * - NCERT Ấn Độ, https://ncert.nic.in/vocational/pdf/kvcj103.pdf [trích]:
 *   công tắc hai chiều đổi dòng điện sang một trong hai đường; dùng cho đèn cầu thang.
 * - BCcampus, https://pressbooks.bccampus.ca/basiclightingforelectricianslevel2/chapter/three-and-four-way-switching/ [trích]:
 *   hai công tắc ở hai đầu cầu thang; một chân chung, hai chân ra; muốn thêm chỗ thứ ba thì thêm một công tắc loại khác ở giữa.
 * - Công nghệ 9 (lắp mạch điện hai công tắc ba cực điều khiển một đèn),
 *   https://thcstangbatho.hcm.edu.vn/cong-nghe/cong-nghe-9-bai-9-mach-dien-2-cong-tac-3-cuc-dieu-khien-1-den-mach-dien-cau-tha/ct/89014/446603 [trang trường]:
 *   ở lớp 9 học sinh học lắp mạch này.
 * - Kiến thức chung suy ra được: mạch hai công tắc thường nối tiếp hay song song, lời dặn an toàn điện trong nhà,
 *   và mô hình giấy dùng hai que tăm để thử bốn thế gạt.
 *
 * Quy ước tính toán: mọi số lần gạt, bảng thử nghiệm và tình huống trong câu hỏi đều là giả sử (ghi rõ trên màn hình).
 * Mọi việc lắp thử chỉ dùng pin 1,5 V hoặc 3 V; không nối điện nhà. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-stair-switch/lab'].model.draw;
  var path = D.path, rect = D.rect, poly = D.poly, dot = D.dot,
    battery = D.battery, bulb = D.bulb, simpleSwitch = D.simpleSwitch, stairCircuit = D.stairCircuit;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    ORANGE = '#ea580c', GREY = '#cbd5e1', WIRE = '#475569', WIRE_OFF = '#94a3b8',
    LIVE = '#2563eb', AMBER = '#f59e0b', SOFT = '#e2e8f0';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (V|mV|kV|A|mA|lần|giây|phút)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (V|mV|kV|A|mA|times|min|s)(?![a-z])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 5); }

  function miniTwoState(x0, y0, down, up, lit) {
    var col = lit ? LIVE : WIRE, w = lit ? 3 : 2;
    var y1 = y0 + 14, y2 = y0 + 38, ym = y0 + 26;
    var s = rect(x0, y0, 160, 52, '#ffffff', lit ? AMBER : GREY, 2, 8);
    s += path('M' + (x0 + 44) + ',' + y1 + ' H' + (x0 + 116), lit && down === 1 ? LIVE : WIRE_OFF, lit && down === 1 ? 3.5 : 2);
    s += path('M' + (x0 + 44) + ',' + y2 + ' H' + (x0 + 116), lit && down === 2 ? LIVE : WIRE_OFF, lit && down === 2 ? 3.5 : 2);
    s += path('M' + (x0 + 16) + ',' + ym + ' L' + (x0 + 44) + ',' + (down === 1 ? y1 : y2), col, w, ' stroke-linecap="round"');
    s += path('M' + (x0 + 144) + ',' + ym + ' L' + (x0 + 116) + ',' + (up === 1 ? y1 : y2), col, w, ' stroke-linecap="round"');
    s += dot(x0 + 16, ym, 3, INK) + dot(x0 + 144, ym, 3, INK);
    s += dot(x0 + 44, y1, 2.8, down === 1 ? col : '#ffffff', INK) + dot(x0 + 44, y2, 2.8, down === 2 ? col : '#ffffff', INK);
    s += dot(x0 + 116, y1, 2.8, up === 1 ? col : '#ffffff', INK) + dot(x0 + 116, y2, 2.8, up === 2 ? col : '#ffffff', INK);
    s += bulb(x0 + 80, ym, 9, lit);
    return s;
  }

  /* ---------- hook figure: battery-powered staircase model with two switches and ? ---------- */
  var figHook = card(
    /* Model stairs rising left to right */
    path('M44,168 H108 V142 H152 V116 H196 V90 H240 V64 H316', '#94a3b8', 3, ' stroke-linejoin="round"') +
    path('M44,168 H316 V64', '#cbd5e1', 2, ' stroke-linejoin="round"') +
    /* Top ceiling wire with battery and unlit bulb */
    path('M72,130 V42 H288 V86', WIRE, 2.5, ' stroke-linejoin="round" stroke-dasharray="5 4"') +
    battery(130, 42, false) +
    bulb(222, 42, 14, false) +
    /* Downstairs and upstairs switch boxes (neutral, no internal wiring revealed) */
    rect(52, 128, 40, 32, '#ffffff', LINE, 2.2, 6) +
    path('M66,144 L78,136', INK, 3.2, ' stroke-linecap="round"') +
    rect(268, 84, 40, 32, '#ffffff', LINE, 2.2, 6) +
    path('M282,100 L294,108', INK, 3.2, ' stroke-linecap="round"') +
    same(354, 100, '?', RED, 38) +
    lab(100, 200, 'dưới nhà', 'downstairs', INK) +
    lab(300, 200, 'trên lầu', 'upstairs', INK),
    236
  );

  /* ---------- learning part 1: ordinary switch, two in series, two in parallel ---------- */
  var figSimpleSwitch = card(
    lab(100, 26, 'đóng: kín', 'closed: on', GREEN) +
    lab(300, 26, 'mở: hở', 'open: off', RED) +
    /* Left: closed ordinary switch */
    path('M30,86 H172 V170 H30 Z', LIVE, 4, ' stroke-linejoin="round"') +
    battery(72, 86, true) +
    bulb(134, 86, 13, true) +
    simpleSwitch(74, 128, 170, true, true) +
    /* Right: open ordinary switch */
    path('M228,86 H370 V170 H228 Z', WIRE, 2.8, ' stroke-linejoin="round"') +
    battery(270, 86, false) +
    bulb(332, 86, 13, false) +
    simpleSwitch(272, 326, 170, false, false) +
    path('M200,62 V190', GREY, 2) +
    lab(200, 218, 'công tắc thường có 2 chân', 'ordinary switch: 2 contacts', INK),
    252
  );

  var figTwoSeries = card(
    lab(200, 26, 'hai công tắc nối tiếp', 'two switches in series', BLUE) +
    path('M48,84 H352 V172 H48 Z', LIVE, 4.2, ' stroke-linejoin="round"') +
    battery(130, 84, true) +
    bulb(270, 84, 14, true) +
    simpleSwitch(96, 158, 172, true, true) +
    simpleSwitch(242, 304, 172, true, true) +
    lab(200, 218, 'đóng cả hai mới sáng', 'both closed to light up', GREEN),
    252
  );

  var figTwoParallel = card(
    lab(200, 26, 'hai công tắc song song', 'two switches in parallel', BLUE) +
    path('M46,80 H354 V134 H46 Z', LIVE, 4.2, ' stroke-linejoin="round"') +
    path('M96,134 V178 H304 V134', WIRE_OFF, 2.6, ' stroke-linejoin="round"') +
    battery(130, 80, true) +
    bulb(270, 80, 14, true) +
    simpleSwitch(168, 232, 134, true, true) +
    simpleSwitch(168, 232, 178, false, false) +
    lab(200, 218, 'mở cả hai mới tắt được', 'open both to turn it off', ORANGE),
    252
  );

  /* ---------- learning part 2: three-terminal switch, toggle, two wires, four states ---------- */
  var figThreeWay = card(
    lab(200, 26, 'công tắc ba cực', 'three-terminal switch', BLUE) +
    rect(118, 68, 164, 114, '#ffffff', LINE, 2.5, 12) +
    path('M96,125 H144', LIVE, 4) +
    path('M252,96 H304', LIVE, 4) +
    path('M252,154 H304', WIRE_OFF, 2.8) +
    path('M144,125 L252,96', LIVE, 5, ' stroke-linecap="round"') +
    dot(144, 125, 6, INK, '#ffffff') +
    dot(252, 96, 6, LIVE, INK) +
    dot(252, 154, 6, '#ffffff', INK) +
    lab(50, 118, 'chung', 'common', BLUE) +
    same(328, 102, '1', BLUE, 22) +
    same(328, 160, '2', INK, 22) +
    lab(200, 218, '1 chân chung, 2 chân ra', '1 common, 2 outputs', INK),
    252
  );

  var figSwitchToggle = card(
    lab(200, 26, 'không có thế bỏ trống', 'no empty middle stop', BLUE) +
    /* Left: lever on terminal 1 */
    rect(34, 76, 116, 104, '#ffffff', LINE, 2.2, 10) +
    path('M18,128 H54 M130,100 H148 M130,156 H148', WIRE, 2.8) +
    path('M54,128 L130,100', LIVE, 4.5, ' stroke-linecap="round"') +
    dot(54, 128, 5, INK, '#ffffff') +
    dot(130, 100, 5, LIVE, INK) +
    dot(130, 156, 5, '#ffffff', INK) +
    same(168, 106, '1', LIVE, 22) +
    same(168, 162, '2', WIRE_OFF, 22) +
    /* Right: lever on terminal 2 */
    rect(234, 76, 116, 104, '#ffffff', LINE, 2.2, 10) +
    path('M218,128 H254 M330,100 H348 M330,156 H348', WIRE, 2.8) +
    path('M254,128 L330,156', LIVE, 4.5, ' stroke-linecap="round"') +
    dot(254, 128, 5, INK, '#ffffff') +
    dot(330, 100, 5, '#ffffff', INK) +
    dot(330, 156, 5, LIVE, INK) +
    same(368, 106, '1', WIRE_OFF, 22) +
    same(368, 162, '2', LIVE, 22) +
    path('M200,62 V190', GREY, 2) +
    lab(100, 218, 'chạm chân 1', 'on terminal 1', BLUE) +
    lab(300, 218, 'chạm chân 2', 'on terminal 2', BLUE),
    252
  );

  var figTwoWires = card(
    lab(200, 26, 'hai dây nối hai công tắc', 'two wires between switches', BLUE) +
    stairCircuit({ down: 1, up: 1, topY: 78, midY: 146, dy: 24, leftX: 40, rightX: 360, showLabels: true }) +
    lab(200, 218, 'cùng dây 1: mạch kín', 'both on 1: closed loop', GREEN),
    252
  );

  var figFourStates = card(
    lab(100, 26, 'cùng dây', 'same wire', GREEN) +
    lab(300, 26, 'khác dây', 'diff. wires', RED) +
    miniTwoState(20, 68, 1, 1, true) +
    miniTwoState(20, 130, 2, 2, true) +
    miniTwoState(220, 68, 1, 2, false) +
    miniTwoState(220, 130, 2, 1, false) +
    path('M200,62 V190', GREY, 2) +
    lab(100, 218, 'đèn sáng', 'lamp on', GREEN) +
    lab(300, 218, 'đèn tắt', 'lamp off', RED),
    252
  );

  /* ---------- learning part 3: any flip toggles, lever alone cannot tell, safe battery model ---------- */
  var figAnyFlip = card(
    lab(200, 26, 'gạt cái nào đèn cũng đổi', 'either flip toggles lamp', BLUE) +
    bulb(86, 126, 22, true) +
    bulb(314, 126, 22, false) +
    go(138, 102, 262, 102, ORANGE, 5) +
    go(262, 150, 138, 150, BLUE, 5) +
    lab(200, 218, 'cùng dây ↔ khác dây', 'same wire ↔ diff. wire', INK),
    252
  );

  var figLeverNoTell = card(
    lab(200, 26, 'nhìn một cần chưa biết', 'one lever cannot tell', RED) +
    /* Wall switch plate with lever tilted up */
    rect(44, 78, 76, 98, '#ffffff', LINE, 2.5, 10) +
    rect(68, 98, 28, 56, SOFT, LINE, 2, 4) +
    poly('72,102 92,102 88,128 76,128', BLUE, INK, 1.8) +
    same(192, 138, '?', RED, 36) +
    bulb(302, 98, 16, true) +
    bulb(302, 158, 16, false) +
    lab(200, 218, 'phải nhìn bóng đèn', 'look at the lamp', BLUE),
    252
  );

  var figSafeModel = card(
    lab(100, 26, 'dùng pin', 'battery only', GREEN) +
    lab(300, 26, 'điện nhà', 'wall mains', RED) +
    /* Left: battery cell + small lamp + green check */
    path('M36,96 H156 V164 H36 Z', LIVE, 3.2, ' stroke-linejoin="round"') +
    battery(76, 96, true) +
    bulb(130, 164, 12, true) +
    path('M146,72 L156,82 L176,62', GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"') +
    /* Right: wall outlet + warning triangle */
    rect(236, 90, 60, 74, '#ffffff', LINE, 2.4, 8) +
    dot(256, 127, 5, INK) + dot(276, 127, 5, INK) +
    poly('344,90 314,154 374,154', '#fef08a', RED, 3.5) +
    path('M344,110 V132', RED, 4, ' stroke-linecap="round"') +
    dot(344, 144, 3, RED) +
    path('M200,62 V190', GREY, 2) +
    lab(100, 218, '1,5 V – 3 V', '1.5 V – 3 V', GREEN) +
    lab(300, 218, 'không tháo', 'do not open', RED),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    miniTwoState(20, 48, 1, 1, true) +
    miniTwoState(220, 48, 1, 2, false) +
    path('M200,14 V146', GREY, 2) +
    lab(100, 178, 'cùng dây', 'same wire', GREEN) +
    lab(300, 178, 'khác dây', 'diff. wires', RED) +
    lab(100, 232, 'mạch kín', 'closed loop', BLUE) +
    lab(300, 232, 'mạch hở', 'open loop', RED),
    274
  );

  /* ---------- question figures (NO answers leaked!) ---------- */
  var figC1 = card(
    lab(200, 26, 'hai công tắc nối tiếp', 'two switches in series', INK) +
    path('M34,84 H316 V168 H34 Z', WIRE, 2.8, ' stroke-linejoin="round"') +
    battery(110, 84, false) +
    bulb(240, 84, 14, false) +
    simpleSwitch(74, 128, 168, true, false) +
    simpleSwitch(188, 242, 168, false, false) +
    go(101, 194, 101, 176, ORANGE, 4.5) +
    same(358, 134, '?', RED, 34) +
    lab(200, 218, 'gạt dưới mãi vẫn tắt?', 'flipping down stays off?', RED),
    252
  );

  var figC2 = card(
    lab(200, 26, 'đang cùng dây 2, gạt trên', 'both on wire 2, flip up', BLUE) +
    stairCircuit({ down: 2, up: 2, topY: 78, midY: 138, dy: 22, leftX: 30, rightX: 326, flipArrow: 'up', showLabels: true }) +
    same(362, 126, '?', RED, 34) +
    lab(200, 218, 'mạch điện đổi thế nào?', 'what happens to circuit?', RED),
    256
  );

  var figP1 = card(
    lab(100, 26, 'công tắc mở', 'open switch', INK) +
    lab(300, 26, 'cầu thang', 'stair lamp', INK) +
    /* Left: simple open circuit */
    path('M24,84 H174 V168 H24 Z', WIRE, 2.8, ' stroke-linejoin="round"') +
    battery(68, 84, false) +
    bulb(134, 84, 13, false) +
    simpleSwitch(72, 126, 168, false, false) +
    /* Right: stair circuit on different wires (off) */
    miniTwoState(222, 98, 1, 2, false) +
    same(198, 136, '?', RED, 32) +
    lab(200, 218, 'giống nhau ở điểm nào?', 'how are both alike?', RED),
    252
  );

  var figP2 = card(
    lab(200, 26, 'dưới chỉ xuống, trên ẩn', 'down low, up hidden', INK) +
    stairCircuit({ down: 2, up: 1, topY: 78, midY: 142, dy: 24, leftX: 30, rightX: 326, hideUp: true, litOverride: false, showLabels: true }) +
    same(278, 152, '?', RED, 28) +
    same(362, 88, '?', RED, 34) +
    lab(200, 218, 'chỉ nhìn một cái biết?', 'can one switch tell?', RED),
    252
  );

  var figP3 = card(
    lab(200, 26, 'dây 2 đứt, dây 1 còn tốt', 'wire 2 cut, wire 1 intact', RED) +
    stairCircuit({ down: 1, up: 2, topY: 78, midY: 144, dy: 24, leftX: 30, rightX: 326, breakWire: 2, showLabels: true }) +
    same(362, 126, '?', RED, 34) +
    lab(200, 218, 'đèn sẽ sáng tắt thế nào?', 'how will the lamp behave?', RED),
    252
  );

  /* figP4: prints ONLY givens (5, 8, starts off), NEVER 7, 13, or 6 */
  var figP4 = card(
    lab(200, 26, 'số liệu giả sử', 'assumed counts', BLUE) +
    rect(16, 66, 176, 122, '#ffffff', '#94a3b8', 2, 10) +
    lab(104, 98, 'dưới nhà', 'downstairs', INK) +
    lab(104, 154, 'gạt 5 lần', '5 flips', BLUE) +
    rect(208, 66, 176, 122, '#ffffff', '#94a3b8', 2, 10) +
    lab(296, 98, 'trên lầu', 'upstairs', INK) +
    lab(296, 154, 'gạt 8 lần', '8 flips', BLUE) +
    lab(200, 224, 'ban đầu tắt → sáng ? lần', 'starts off → on ? times', RED),
    268
  );

  var figP5 = card(
    rect(14, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(41, 102, '1', BLUE, 26) +
    go(72, 93, 88, 93, LINE, 4) +
    rect(92, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(119, 102, '2', BLUE, 26) +
    go(150, 93, 166, 93, LINE, 4) +
    rect(170, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(197, 102, '3', BLUE, 26) +
    go(228, 93, 244, 93, LINE, 4) +
    rect(248, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(275, 102, '4', BLUE, 26) +
    go(306, 93, 322, 93, LINE, 4) +
    rect(326, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(353, 102, '5', BLUE, 26),
    190
  );

  /* figP6: neutral table of 4 assumed tests (wire 1 broken, wire 2 intact).
   * Numbers (1, 2) never collide with p4 (5, 8, 7, 13, 6). Every row uses identical neutral styling. */
  var P6_ROWS = [
    ['A', 1, 1],
    ['B', 2, 1],
    ['C', 2, 2],
    ['D', 1, 2]
  ];
  var figP6 = card(
    lab(200, 26, '4 lần thử (giả sử)', '4 tests (assumed)', BLUE) +
    lab(144, 74, 'dưới nhà', 'downstairs', INK) +
    lab(296, 74, 'trên lầu', 'upstairs', INK) +
    P6_ROWS.map(function (r, i) {
      var y0 = 114 + i * 62;
      return rect(12, y0, 376, 56, '#ffffff', '#94a3b8', 2, 8,
        ' class="trow" data-test="' + r[0] + '" data-down="' + r[1] + '" data-up="' + r[2] + '"') +
        same(34, y0 + 36, r[0], INK, 22) +
        lab(144, y0 + 24, 'dây ' + r[1], 'wire ' + r[1], BLUE) +
        lab(296, y0 + 24, 'dây ' + r[2], 'wire ' + r[2], BLUE);
    }).join(''),
    374
  );

  var figA1 = card(
    lab(200, 26, 'nối chéo hai dây giữa', 'two crossed middle wires', BLUE) +
    stairCircuit({ down: 1, up: 1, topY: 78, midY: 144, dy: 24, leftX: 30, rightX: 326, crossed: true, litOverride: false, showLabels: false }) +
    same(362, 126, '?', RED, 34) +
    lab(200, 218, 'mạch còn dùng được không?', 'does it still work?', RED),
    252
  );

  var figA2 = card(
    lab(200, 26, 'mô hình hành lang hai cửa', 'two-door hallway model', BLUE) +
    /* Hallway ceiling & floor */
    path('M28,84 H372 M28,184 H372', LINE, 3) +
    /* Left and right doors */
    rect(32, 108, 36, 76, '#fef3c7', '#b45309', 2, 3) +
    dot(60, 146, 3, '#92400e') +
    rect(332, 108, 36, 76, '#fef3c7', '#b45309', 2, 3) +
    dot(340, 146, 3, '#92400e') +
    /* Battery and lamp on ceiling */
    battery(154, 84, false) +
    bulb(246, 84, 14, false) +
    /* Two unknown switch spots near both doors */
    rect(84, 120, 56, 54, SOFT, '#64748b', 2, 8, ' stroke-dasharray="5 4"') +
    same(112, 158, '?', RED, 28) +
    rect(260, 120, 56, 54, SOFT, '#64748b', 2, 8, ' stroke-dasharray="5 4"') +
    same(288, 158, '?', RED, 28) +
    lab(200, 218, 'chọn bộ công tắc nào?', 'which switch set works?', RED),
    252
  );

  /* figA3: completely neutral drawing for open question (NO green, NO blue arrows, NO answer) */
  var figA3 = card(
    lab(200, 26, 'mô hình đèn cầu thang pin', 'battery stair lamp model', INK) +
    path('M132,174 H168 V152 H198 V130 H228 V108 H264', '#94a3b8', 3, ' stroke-linejoin="round"') +
    bulb(184, 84, 14, false) +
    rect(24, 120, 96, 62, SOFT, '#64748b', 2, 8, ' stroke-dasharray="5 4"') +
    same(72, 162, '?', RED, 30) +
    rect(280, 74, 96, 62, SOFT, '#64748b', 2, 8, ' stroke-dasharray="5 4"') +
    same(328, 116, '?', RED, 30) +
    lab(200, 218, 'chỉ bật dưới, tắt trên?', 'just on down, off up?', RED),
    256
  );

  var altSeries = q('Mạch pin có hai công tắc thường nối tiếp trên một vòng dây, cả hai đang đóng nên bóng đèn sáng.',
    'A battery circuit with two ordinary switches in series on one loop, both closed so the lamp lights.');
  var altThreeWay = q('Sơ đồ phóng to công tắc ba cực gồm một chân chung bên trái và hai chân ra 1, 2 bên phải; cần gạt đang chạm chân 1.',
    'Close-up of a three-terminal switch with one common terminal on the left and outputs 1 and 2 on the right, lever touching 1.');
  var altTwoWires = q('Mạch cầu thang dùng pin có dây 1 và dây 2 song song giữa hai công tắc ba cực; cả hai đang chạm dây 1 nên mạch kín và đèn sáng.',
    'Battery stair circuit with parallel wires 1 and 2 between two three-terminal switches; both touch wire 1 so the loop closes and lights.');
  var altAnyFlip = q('Bóng đèn sáng ở bên trái nối mũi tên hai chiều với bóng đèn tắt ở bên phải, minh hoạ mỗi lần gạt đổi giữa cùng dây và khác dây.',
    'A lit lamp on the left linked by opposite arrows to an unlit lamp on the right, showing each flip swaps same wire and different wires.');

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
    id: 'p8-stair-switch',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Mạch điện đơn giản. Làm sao hai công tắc ở hai tầng cùng bật tắt được một bóng đèn?',
      'An extension of Simple circuits. How can switches on two floors both turn one lamp on and off?'),
    terms: [
      q('công tắc ba cực (công tắc đổi đường)', 'three-terminal (two-way) switch'),
      q('chân chung', 'common terminal'),
      q('mạch kín', 'closed circuit'),
      q('mạch hở', 'open circuit'),
      q('sơ đồ mạch điện', 'circuit diagram'),
      q('nguồn điện', 'power source')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'huy mai', verified: '2026-12-29', title: q('Công nghệ 9: mạch đèn cầu thang (xem cùng người lớn, không tự nối điện)', 'Grade 9 Technology: stair light circuit (Vietnamese; watch with an adult)'), url: 'https://www.youtube.com/watch?v=Jm11sJpQgPk' },
      { kind: 'video', lang: 'en', source: 'LearnEngg', verified: '2026-12-29', title: q('Phim hoạt hình mạch cầu thang (tiếng Anh)', 'Two-way switch staircase circuit, animated'), url: 'https://www.youtube.com/watch?v=m_7zy1gfhe8' }
    ],
    steps: {
      hook: {
        scenario: q('Một cầu thang có hai công tắc cùng điều khiển một bóng đèn: một cái ở dưới nhà, một cái ở trên lầu. Tối qua đèn đang tắt, An gạt công tắc dưới nhà thì đèn sáng, lên lầu gạt công tắc trên thì đèn tắt.',
          'A staircase has two switches controlling one lamp: one downstairs and one upstairs. Last night the lamp started off; An flipped downstairs to turn it on, then flipped upstairs to turn it off.'),
        prompt: q('Sáng sớm hôm sau, An từ trên lầu đi xuống. An có dùng công tắc trên lầu để bật sáng bóng đèn đó được không?',
          'Next morning An walks down from upstairs. Can An use the upstairs switch to turn that same lamp on?'),
        figure: {
          svg: figHook,
          alt: q('Mô hình cầu thang dùng pin có một công tắc ở dưới nhà, một công tắc ở trên lầu, một bóng đèn và dấu hỏi lớn.',
            'A battery-powered staircase model with one switch downstairs, one switch upstairs, a lamp and a big question mark.')
        },
        options: [
          { text: q('Không, công tắc trên lầu chỉ làm được việc tắt đèn', 'No, the upstairs switch can only turn the lamp off') },
          { text: q('Được, gạt công tắc nào đèn cũng đổi sang sáng hoặc tắt', 'Yes, flipping either switch toggles the lamp on or off') },
          { text: q('Chỉ bật được nếu trước đó dưới nhà chưa từng gạt', 'Only if nobody had flipped the downstairs switch earlier') }
        ],
        answer: 1,
        reveal: q('Bật được. Trong mạch cầu thang, không có công tắc nào chỉ chuyên bật hay chỉ chuyên tắt. Hai công tắc có vai trò như nhau: gạt cái nào một lần thì đèn cũng đổi giữa sáng và tắt. Vậy bên trong chúng nối dây kiểu gì mà làm được như thế?',
          'Yes. In a stair circuit, neither switch is only for on or only for off. Both have the same role: flipping either one once toggles the lamp between on and off. So how are they wired inside to do that?')
      },
      explore: {
        intro: q('Hai trò dưới đây dùng mô hình mạch cầu thang chạy pin giả sử để con đoán trạng thái đèn và đọc dấu hiệu mạch. Con đoán trước rồi hình mới đổi. Mỗi câu chỉ tính lần đoán đầu.',
          'Both games use made-up battery stair-switch models so you can predict lamp states and read circuit clues. Guess first before the picture updates. Only your first guess of each case counts.'),
        widget: 'p8-stair-switch/lab',
        tasks: [
          { id: 'p8sw-t1', auto: true, text: q('Mở Gạt xong, đèn thế nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open After flipping, what happens to the lamp? Get 4 cases right on the first guess.') },
          { id: 'p8sw-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell? Get 4 cases right on the first guess.') },
          { id: 'p8sw-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao mạch cầu thang cần tới hai sợi dây nối giữa hai công tắc?', 'Answer for yourself, then tick: why does a stair circuit need two wires connecting the two switches?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Công tắc thường làm gì, sao lắp hai cái vẫn vướng?', 'What does an ordinary switch do, and why do two still fail?'),
            items: [
              {
                svg: figSimpleSwitch,
                alt: q('Bên trái công tắc thường đóng làm mạch pin kín, đèn sáng. Bên phải công tắc thường mở làm mạch hở, đèn tắt.',
                  'Left: closed ordinary switch makes a closed battery loop so the lamp lights. Right: open switch opens the loop so it stays off.'),
                text: q('Công tắc thường chỉ có hai chỗ nối: đóng thì mạch kín cho dòng điện chạy, mở thì mạch hở.',
                  'An ordinary switch has two contacts: closed completes the circuit for current to flow, open breaks it.')
              },
              {
                svg: figTwoSeries,
                alt: altSeries,
                text: q('Lắp hai công tắc thường nối tiếp trên một vòng dây thì phải đóng cả hai cùng lúc đèn mới sáng.',
                  'With two ordinary switches in series on one loop, both must be closed together to light the lamp.')
              },
              {
                svg: figTwoParallel,
                alt: q('Mạch pin có hai công tắc thường mắc song song thành hai nhánh, nhánh trên đóng nên dòng điện chạy qua làm đèn sáng.',
                  'A battery circuit with two ordinary switches in parallel branches; the upper branch is closed so current lights the lamp.'),
                text: q('Lắp hai công tắc thường song song thì chỉ cần một cái đóng là đèn sáng, muốn tắt phải mở cả hai.',
                  'With two ordinary switches in parallel, closing either one lights the lamp, so turning it off needs both open.')
              }
            ]
          },
          {
            type: 'check',
            question: mc('p8sw-c1', 'explain',
              q('Giả sử mô hình đèn cầu thang dùng pin lắp hai công tắc thường nối tiếp. Công tắc trên lầu đang mở, An ở dưới nhà gạt mãi đèn vẫn tắt. Vì sao?',
                'Suppose a battery stair model uses two ordinary switches in series. The upstairs switch is open, and An flips the downstairs switch repeatedly, yet the lamp stays off. Why?'),
              [
                [q('Công tắc dưới nhà yếu hơn nên không thắng nổi công tắc trên lầu', 'The downstairs switch is too weak to overcome the upstairs one'),
                  q('Hai công tắc giống hệt nhau, không cái nào mạnh hơn. Cái đang mở để lại gì trên vòng dây?', 'Both switches are identical; neither is stronger. What does the open switch leave in the single wire loop?')],
                [q('Công tắc trên đang mở làm hở vòng dây nên mạch không có dòng điện', 'The open upstairs switch breaks the loop so no current can flow'),
                  q('Trên một vòng nối tiếp, còn một chỗ hở thì đóng chỗ kia mạch vẫn chưa kín.', 'On one series loop, one open gap keeps the whole loop broken even when you close the other.'), true],
                [q('Pin chỉ cấp điện cho công tắc trên lầu trước rồi mới tới dưới nhà', 'The battery sends power to the upstairs switch before downstairs'),
                  q('Dòng điện cần cả vòng dây liền mạch chứ không đi nửa đường rồi dừng lại ở một công tắc.', 'Current needs one complete path all the way round, not half a path stopping at one switch.')],
                [q('Gạt công tắc dưới quá nhanh làm dòng điện chưa kịp chạy tới bóng đèn', 'Flipping downstairs too fast leaves current no time to reach the lamp'),
                  q('Dù An đóng công tắc dưới rồi giữ yên thật lâu, chỗ hở ở trên lầu đã khép lại chưa?', 'Even if An closes the downstairs switch and holds it still, has the gap upstairs closed?')]
              ],
              q('Hai công tắc thường mắc nối tiếp nằm trên cùng một vòng dây. Khi công tắc trên lầu đang mở thì cả vòng bị hở, nên ở dưới nhà có gạt thế nào đèn cũng không sáng.',
                'Two ordinary switches in series share one wire loop. While the upstairs switch is open, the loop stays broken, so flipping downstairs cannot light the lamp.'),
              {
                svg: figC1,
                alt: q('Sơ đồ pin có hai công tắc thường nối tiếp: cái trên đang mở, cái dưới có mũi tên cam gạt qua lại, bóng đèn tắt kèm dấu hỏi.',
                  'Battery diagram with two ordinary switches in series: upstairs open, downstairs with an orange flip arrow, lamp off with a question mark.')
              })
          },
          {
            type: 'chain',
            title: q('Công tắc ba cực và hai sợi dây nối', 'Three-terminal switches and two wires'),
            items: [
              {
                svg: figThreeWay,
                alt: altThreeWay,
                text: q('Mạch cầu thang dùng hai công tắc ba cực (công tắc đổi đường): có một chân chung và hai chân ra.',
                  'A stair circuit uses two three-terminal (two-way) switches: each has one common terminal and two output terminals.')
              },
              {
                svg: figSwitchToggle,
                alt: q('Hai hình công tắc ba cực: bên trái cần gạt chạm chân 1, bên phải cần gạt chạm chân 2, không có thế bỏ trống.',
                  'Two views of a three-terminal switch: lever touching terminal 1 on the left and terminal 2 on the right, with no empty stop.'),
                text: q('Gạt công tắc đổi đường là chuyển từ chân 1 sang chân 2 hoặc ngược lại, không có thế bỏ trống.',
                  'Flipping a two-way switch shifts the lever from terminal 1 to terminal 2 or back, with no empty position.')
              },
              {
                svg: figTwoWires,
                alt: altTwoWires,
                text: q('Hai dây nối hai công tắc: dây 1 nối chân 1 với 1, dây 2 nối chân 2 với 2.',
                  'Two wires link the switches: wire 1 joins terminal 1 to 1, and wire 2 joins terminal 2 to 2.')
              },
              {
                svg: figFourStates,
                alt: q('Bên trái là hai thế cùng dây (1–1 và 2–2) làm đèn sáng. Bên phải là hai thế khác dây (1–2 và 2–1) làm đèn tắt.',
                  'On the left, two same-wire states (1–1 and 2–2) light the lamp. On the right, two different-wire states (1–2 and 2–1) turn it off.'),
                text: q('Hai công tắc cùng dây (1–1 hay 2–2) thì mạch kín, đèn sáng; khác dây thì mạch hở, đèn tắt.',
                  'Both switches on the same wire (1–1 or 2–2) close the circuit and light the lamp; on different wires, it opens.')
              }
            ]
          },
          {
            type: 'callout', kind: 'real',
            text: q('Lớp 9 có bài lắp mạch hai công tắc ba cực điều khiển một đèn. Muốn thêm chỗ bật thứ ba ở chiếu nghỉ, thợ lắp thêm công tắc khác ở giữa.',
              'Grade 9 Technology covers wiring two three-terminal switches for one lamp. To add a third switch on a landing, electricians add a different switch between them.')
          },
          {
            type: 'check',
            question: mc('p8sw-c2', 'explain',
              q('Giả sử hai công tắc trong mạch cầu thang dùng pin đang cùng ở dây 2, đèn sáng. Ta chỉ gạt công tắc trên lầu. Chuyện gì xảy ra với mạch?',
                'Suppose both switches in a battery stair circuit sit on wire 2, so the lamp is lit. You flip only the upstairs switch. What happens to the circuit?'),
              [
                [q('Cả hai công tắc tự đổi sang dây 1 nên mạch vẫn kín, đèn sáng', 'Both switches shift to wire 1 together, keeping the lamp lit'),
                  q('Đề nói chỉ gạt công tắc trên lầu. Có ai chạm vào công tắc ở dưới nhà không?', 'Only the upstairs switch was flipped. Did anyone touch the downstairs switch?')],
                [q('Công tắc trên lầu rời cả hai chân ra, không chạm dây nào nữa', 'The upstairs lever leaves both terminals and touches neither wire'),
                  q('Công tắc ba cực là công tắc đổi đường, nó có thế bỏ trống ở giữa không?', 'A three-terminal switch is a changeover switch: does it have an empty middle stop?')],
                [q('Công tắc trên vẫn nằm ở dây 2 nhưng chỉ giảm bớt dòng điện qua đèn', 'The upstairs switch stays on wire 2 and merely weakens lamp current'),
                  q('Gạt công tắc ba cực làm cần gạt đổi hẳn sang chân bên kia chứ không đứng yên.', 'Flipping a three-terminal switch moves its lever to the other terminal rather than staying put.')],
                [q('Công tắc trên sang dây 1, cái dưới còn ở dây 2 nên mạch bị hở', 'Upstairs moves onto wire 1, leaving downstairs on wire 2: open'),
                  q('Hai công tắc không còn nối vào cùng một dây nên vòng điện bị ngắt và đèn tắt.', 'The two switches no longer share a wire, so the loop breaks and the lamp turns off.'), true]
              ],
              q('Gạt công tắc trên lầu làm cần gạt đổi từ chân 2 sang chân 1, còn công tắc dưới vẫn ở chân 2. Hai công tắc khác dây nên mạch hở và đèn tắt.',
                'Flipping the upstairs switch shifts its lever from terminal 2 to terminal 1 while downstairs stays on terminal 2. On different wires, the circuit opens and the lamp turns off.'),
              {
                svg: figC2,
                alt: q('Sơ đồ mạch cầu thang dùng pin có cả hai công tắc đang chạm dây 2 làm đèn sáng, mũi tên cam chỉ vào công tắc trên lầu kèm dấu hỏi.',
                  'Battery stair circuit with both switches touching wire 2 and the lamp lit, an orange arrow on the upstairs switch and a question mark.')
              })
          },
          {
            type: 'chain',
            title: q('Gạt cái nào đèn cũng đổi, và cách biết đèn sáng hay tắt', 'Either switch toggles the lamp, and how to tell if it is on'),
            items: [
              {
                svg: figAnyFlip,
                alt: altAnyFlip,
                text: q('Gạt công tắc nào một lần cũng đổi từ cùng dây thành khác dây hoặc ngược lại, nên đèn luôn đổi.',
                  'Flipping either switch once changes same-wire to different-wire or back again, so the lamp always changes state.')
              },
              {
                svg: figLeverNoTell,
                alt: q('Một mặt công tắc có cần gạt chỉ lên, bên cạnh là dấu hỏi lớn và hai bóng đèn một sáng một tắt, nhắc phải nhìn bóng đèn.',
                  'One switch plate with its lever pointing up beside a big question mark and both a lit and unlit bulb, reminding to look at the lamp.'),
                text: q('Vì trạng thái đèn tuỳ cả hai đầu cầu thang, chỉ nhìn một cần gạt không biết đèn sáng hay tắt.',
                  'Because the lamp depends on both landings, looking at one switch lever alone cannot tell if it is lit.')
              },
              {
                svg: figSafeModel,
                alt: q('Bên trái là mạch mô hình pin 1,5 V đến 3 V an toàn có dấu tích xanh. Bên phải là ổ điện nhà kèm biển tam giác cảnh báo không tháo.',
                  'Left: safe 1.5 V to 3 V battery model with a green tick. Right: wall mains outlet with a warning triangle saying do not open.'),
                text: q('Mọi hình lắp thử trong bài đều dùng pin 1,5 V hoặc 3 V an toàn, không dùng điện nhà.',
                  'Every model circuit in this lesson uses safe 1.5 V or 3 V batteries, never household mains electricity.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Đèn đang tắt nghĩa là công tắc ở thế “bỏ trống”? Không. Cả hai công tắc ba cực vẫn chạm chân dây, chỉ là chúng ở hai dây khác nhau.',
              'When the lamp is off, are the switches sitting on an empty spot? No. Both three-terminal switches still touch a wire, just two different ones.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Công tắc dưới nhà chuyên để bật, còn trên lầu chuyên để tắt? Sai. Hai công tắc như nhau; gạt cái nào đèn cũng đổi trạng thái.',
              'Is downstairs only for turning on and upstairs only for turning off? No. Both switches work alike, and either one toggles the lamp.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Điện nhà rất nguy hiểm: không tháo hay sờ trong công tắc, ổ cắm. Công tắc hỏng, nóng hay xẹt lửa thì tránh xa, báo người lớn gọi thợ điện.',
              'Mains power is dangerous: never open or touch inside switches or outlets. If a switch is broken, hot or sparking, stay away and tell an adult to call an electrician.')
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Bên trái là hai công tắc cùng dây làm mạch kín đèn sáng. Bên phải là hai công tắc khác dây làm mạch hở đèn tắt.',
            'On the left, both switches share one wire for a closed circuit and lit lamp. On the right, different wires make an open circuit and dark lamp.')
        },
        keyPoints: [
          { svg: figTwoSeries, alt: altSeries, text: q('Hai công tắc thường không thể bật tắt tự do ở hai tầng.', 'Two ordinary switches cannot freely control one lamp from both floors.') },
          { svg: figThreeWay, alt: altThreeWay, text: q('Công tắc ba cực đổi đường giữa hai chân, không có thế trống.', 'A three-terminal switch toggles between two wires with no empty position.') },
          { svg: figTwoWires, alt: altTwoWires, text: q('Cùng một dây thì mạch kín đèn sáng; khác dây thì đèn tắt.', 'Same wire closes the circuit (on); different wires open it (off).') },
          { svg: figAnyFlip, alt: altAnyFlip, text: q('Gạt cái nào đèn cũng đổi; phải nhìn đèn mới biết sáng tắt.', 'Flipping either switch toggles the lamp; look at the lamp to tell.') }
        ],
        links: [
          { lesson: 'p8-circuits', note: q('Bài này mở rộng Mạch điện đơn giản: đèn cầu thang vẫn chỉ sáng khi tạo được mạch kín từ nguồn điện qua bóng đèn.', 'This extends Simple circuits: a stair lamp still lights only when a closed circuit runs from the source through the lamp.') },
          { lesson: 'p8-current-effects', note: q('Đèn sáng là nhờ tác dụng của dòng điện: mạch kín mới có dòng điện, mạch hở thì đèn tắt.', 'A lamp lights because of an effect of electric current: only a closed circuit carries current; an open one leaves it off.') }
        ]
      },
      practice: {
        questions: [
          mc('p8sw-p1', 'connect',
            q('Nối với bài Mạch điện đơn giản. Khi đèn cầu thang đang tắt, trạng thái của mạch giống lúc mở công tắc thường ở điểm nào?',
              'Link to Simple circuits. When a stair lamp is off, how is the circuit like a simple circuit with an open ordinary switch?'),
            [
              [q('Vòng dây nối qua đèn bị hở nên không có dòng điện chạy qua', 'The wire loop through the lamp is open so no current flows'),
                q('Dù công tắc cầu thang vẫn chạm dây, hai đầu khác dây nên vòng điện bị ngắt.', 'Even though each stair switch touches a wire, different wires leave the loop broken.'), true],
              [q('Cần gạt của cả hai công tắc đều tách hẳn khỏi mọi chân nối', 'The levers of both switches pull clear of all their contacts'),
                q('Con nhìn lại hình bên phải: hai cần gạt có đang lơ lửng không chạm chân nào không?', 'Look at the right diagram: are the two levers floating clear of every terminal?')],
              [q('Nguồn điện tự tắt hẳn không còn tạo hiệu điện thế ở hai cực', 'The cell turns off and stops keeping voltage on its poles'),
                q('Viên pin vẫn còn nguyên điện áp ở hai cực, chỉ là đường dây nối hai cực có khép kín không?', 'The cell still holds voltage at its poles; is the path joining its poles closed?')],
              [q('Dòng điện vẫn chạy đều quanh dây nhưng tự né qua bóng đèn', 'Current keeps running around the wires while skipping the lamp'),
                q('Trong mạch đơn không có lối tắt quanh bóng đèn. Khi mạch hở thì dòng điện có chạy được không?', 'There is no bypass around the lamp here. Can current run at all in an open loop?')]
            ],
            q('Ở cả hai mạch, đèn tắt đều vì vòng dây nối từ nguồn qua bóng đèn bị hở nên không có dòng điện. Mạch cầu thang bị hở do hai công tắc đứng ở hai dây khác nhau.',
              'In both circuits the lamp is off because the loop from source through lamp is open, stopping current. The stair circuit is open simply because its two switches sit on different wires.'),
            {
              svg: figP1,
              alt: q('Bên trái là mạch pin đơn giản có công tắc thường đang mở, đèn tắt. Bên phải là mạch cầu thang có hai công tắc ở hai dây khác nhau, đèn tắt, ở giữa có dấu hỏi.',
                'On the left, a simple battery circuit with an open ordinary switch and dark lamp. On the right, a stair circuit on different wires with a dark lamp, and a question mark between them.')
            }),
          mc('p8sw-p2', 'find-error',
            q('Giả sử bạn Lan nhìn công tắc cầu thang rồi nói: “Cần gạt đang chỉ xuống dưới, vậy chắc chắn đèn đang tắt, cứ nhìn công tắc là biết.” Lan nhầm ở đâu?',
              'Suppose Lan looks at a stair switch and says: “The lever points down, so the lamp is surely off—just look at the switch to know.” Where is Lan wrong?'),
            [
              [q('Cần gạt chỉ xuống dưới luôn có nghĩa là bóng đèn đang bật sáng', 'A lever pointing downward always means the stair lamp is on'),
                q('Nếu gạt công tắc ở tầng kia một lần nữa, cần gạt tầng này vẫn chỉ xuống mà đèn đã đổi rồi.', 'If someone flips the switch on the other floor, this lever still points down yet the lamp changes.')],
              [q('Chỉ công tắc ở tầng dưới mới cho biết đèn đang sáng hay đang tắt', 'Only the downstairs switch can tell whether the lamp is on or off'),
                q('Hai công tắc cầu thang có vai trò như nhau. Nhìn riêng cái ở tầng dưới có biết cái trên lầu ở đâu không?', 'Both stair switches play the same role. Does seeing downstairs alone tell you where upstairs sits?')],
              [q('Đèn sáng hay tắt tuỳ cả hai công tắc, nhìn một cần gạt chưa biết', 'Lamp state depends on both switches, so one lever cannot tell'),
                q('Công tắc dưới chỉ xuống vẫn sáng nếu công tắc trên nối vào đúng dây ấy.', 'A downward lever still lights the lamp whenever the upstairs switch connects to that same wire.'), true],
              [q('Công tắc cầu thang chỉ gạt sang trái hay phải chứ không lên xuống', 'Stair switches only toggle left or right, never up or down'),
                q('Chiều gắn vỏ công tắc ngang hay dọc không đổi nguyên lí hai dây nối giữa hai công tắc.', 'Whether a switch is mounted up-down or left-right does not change how the two wires work.')]
            ],
            q('Đèn cầu thang sáng khi hai công tắc cùng nối một dây và tắt khi khác dây. Vì vậy chỉ nhìn một công tắc không thể biết đèn sáng hay tắt; phải nhìn bóng đèn.',
              'A stair lamp lights when both switches join the same wire and goes off on different wires. Looking at one switch alone cannot tell its state; you must look at the lamp.'),
            {
              svg: figP2,
              alt: q('Mạch cầu thang dùng pin: công tắc dưới chỉ xuống dây 2, còn công tắc trên bị che trong ô nét đứt có dấu hỏi, bên cạnh bóng đèn cũng có dấu hỏi.',
                'Battery stair circuit: downstairs points down to wire 2 while upstairs is hidden in a dashed box with a question mark, and another question mark sits beside the lamp.')
            }),
          mc('p8sw-p3', 'what-if',
            q('Giả sử trong mô hình mạch cầu thang dùng pin, dây 2 bị đứt rời giữa chừng, còn dây 1 vẫn tốt. Đèn sẽ hoạt động ra sao?',
              'Suppose in a battery stair circuit model, wire 2 breaks in the middle while wire 1 stays intact. How will the lamp behave?'),
            [
              [q('Đèn tắt hẳn ở mọi cách gạt vì mạch cầu thang đã hỏng hoàn toàn', 'The lamp stays off in every position because the whole circuit died'),
                q('Dây 1 vẫn còn nguyên vẹn. Thử đặt cả hai công tắc cùng chạm dây 1 xem mạch có kín không?', 'Wire 1 is still intact. If both switches touch wire 1, is there a closed loop through the lamp?')],
              [q('Chỉ sáng khi cả hai cùng ở dây 1, nên có lúc gạt một cái đèn không sáng', 'Lights only when both touch wire 1, so flipping one may leave it off'),
                q('Thế cùng ở dây 2 bị hở do dây đứt, chỉ còn duy nhất thế cùng dây 1 làm kín mạch.', 'The wire 2 pair is broken by the gap, leaving only the wire 1 pair to complete the loop.'), true],
              [q('Đèn vẫn bật tắt bình thường ở mọi thế gạt nhờ dòng điện tự dồn qua dây 1', 'The lamp still toggles normally in every state by routing over wire 1'),
                q('Khi cả hai công tắc cùng gạt sang chân 2, hai chân 1 có nối với chân chung nữa không?', 'When both switches sit on terminal 2, is either common terminal connected to wire 1?')],
              [q('Đèn sáng liên tục không thể tắt đi được nữa dù gạt công tắc nào đi nữa', 'The lamp stays lit non-stop and can no longer be turned off by either'),
                q('Một sợi dây bị đứt làm mạch có thêm chỗ hở hay làm mạch kín mãi mãi?', 'Does a broken wire add an open gap to a circuit, or keep it closed forever?')]
            ],
            q('Khi dây 2 bị đứt, cả hai công tắc cùng ở dây 2 cũng thành mạch hở. Đèn chỉ sáng khi cả hai cùng chạm dây 1; nếu một cái đang ở dây 2 thì gạt cái kia đèn vẫn tắt.',
              'With wire 2 broken, placing both switches on wire 2 still leaves an open circuit. The lamp lights only when both touch wire 1; if one sits on wire 2, flipping the other leaves it off.'),
            {
              svg: figP3,
              alt: q('Sơ đồ mạch cầu thang dùng pin có dây 1 màu xám liền mạch, còn dây 2 màu đỏ bị đứt hở một đoạn ở giữa, bên phải có dấu hỏi.',
                'Battery stair circuit diagram with wire 1 intact and red wire 2 broken with a gap in the middle, plus a question mark on the right.')
            }),
          {
            id: 'p8sw-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử lúc đầu đèn cầu thang đang tắt. Buổi tối công tắc dưới được gạt 5 lần, công tắc trên được gạt 8 lần, không gạt cùng lúc. Đèn chuyển từ tắt sang sáng mấy lần?',
              'Suppose a stair lamp starts off. During the evening, the downstairs switch is flipped 5 times and the upstairs switch 8 times, never together. How many times does the lamp turn from off to on?'),
            figure: {
              svg: figP4,
              alt: q('Hai thẻ số liệu giả sử: dưới nhà gạt 5 lần, trên lầu gạt 8 lần; bên dưới ghi ban đầu tắt, hỏi sáng bao nhiêu lần.',
                'Two cards with assumed counts: downstairs 5 flips, upstairs 8 flips; below it notes starting off and asks how many times it turns on.')
            },
            answer: 7, tolerance: 0, unit: q('lần', 'times'),
            commonErrors: [
              { value: 13, feedback: q('Con vừa cộng đủ tổng số lần đèn đổi trạng thái, gồm cả những lần đèn tắt đi nữa.', 'You added every state change, including the times when the lamp turned off.') },
              { value: 6, feedback: q('Đây là số lần đèn chuyển từ sáng sang tắt. Đèn bắt đầu tắt nên lần gạt cuối cùng là sáng hay tắt?', 'That counts how many times the lamp turned off. Since it started off, does the final flip turn it on or off?') },
              { value: 5, feedback: q('Con mới đếm số lần gạt công tắc dưới nhà. Công tắc trên lầu gạt thì đèn có đổi trạng thái không?', 'You only counted flips downstairs. Does flipping the upstairs switch also toggle the lamp?') }
            ],
            wrongFeedback: q('Mỗi lần gạt công tắc nào đèn đều đổi một lần, sáng rồi tắt xen kẽ. Con tính tổng số lần gạt rồi đếm riêng số lần bật sáng nhé.', 'Every flip of either switch toggles the lamp once, alternating on and off. Find the total flips, then count only the times it turns on.'),
            hint: q('Đèn bắt đầu từ tắt, nên những lần gạt thứ lẻ là đèn bật sáng hay đèn tắt đi?', 'The lamp starts off, so do the odd-numbered flips turn it on or turn it off?'),
            explain: q('Tổng số lần gạt là 5 + 8 = 13 lần đổi trạng thái liên tiếp. Vì đèn bắt đầu tắt, các lần lẻ (1, 3, 5, 7, 9, 11, 13) đèn bật sáng, tất cả là 7 lần.',
              'Total flips are 5 + 8 = 13 alternating state changes. Starting from off, the odd flips (1, 3, 5, 7, 9, 11, 13) turn the lamp on, making 7 times in all.')
          },
          {
            id: 'p8sw-p5', type: 'order', kind: 'explain',
            prompt: q('Xếp năm sự việc theo đúng thứ tự xảy ra khi Bình bật đèn đi lên lầu rồi tắt đèn.',
              'Put these five events in the right order as Binh turns on the stair lamp, goes upstairs and turns it off.'),
            figure: {
              svg: figP5,
              alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên theo hàng ngang.',
                'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows in a row.')
            },
            items: [
              { text: q('Hai công tắc cầu thang đang ở hai dây khác nhau nên bóng đèn tắt', 'Both stair switches sit on different wires, so the lamp is off') },
              { text: q('Bình đứng ở chân cầu thang và gạt công tắc dưới nhà một lần', 'Binh stands at the foot of the stairs and flips the downstairs switch') },
              { text: q('Công tắc dưới nhà chuyển sang chạm cùng dây với công tắc trên lầu', 'The downstairs switch shifts to touch the same wire as upstairs') },
              { text: q('Mạch điện khép kín, bóng đèn bật sáng để Bình đi lên lầu', 'The circuit closes and the lamp turns on as Binh walks upstairs') },
              { text: q('Lên tới lầu, Bình gạt công tắc trên làm hai công tắc khác dây, mạch hở', 'At the top, Binh flips the upstairs switch onto the other wire, opening the loop') }
            ],
            wrongFeedback: q('Con đọc từng cặp sự việc rồi tự hỏi: sự việc đứng trước đã gây ra sự việc đứng ngay sau chưa?', 'Check each pair of events and ask: does the earlier event directly cause the next one?'),
            hint: q('Bình phải làm gì trước khi hai công tắc chuyển sang cùng dây, và khi nào Bình mới gạt được công tắc trên lầu?', 'What must Binh do before both switches share a wire, and when can Binh reach the upstairs switch?'),
            explain: q('Ban đầu hai công tắc khác dây nên đèn tắt. Bình gạt công tắc dưới khiến nó chuyển sang cùng dây với công tắc trên, làm mạch kín và đèn sáng. Lên tới lầu, Bình gạt công tắc trên để mạch hở và đèn tắt.',
              'At first the switches sit on different wires, so the lamp is off. Flipping downstairs moves it to the same wire as upstairs, closing the loop so the lamp lights. At the top, flipping upstairs opens the loop again.')
          },
          mc('p8sw-p6', 'real-world',
            q('Bảng ghi bốn lần thử giả sử một mạch cầu thang dùng pin, biết dây 1 đang bị đứt còn dây 2 vẫn tốt. Lần thử nào bóng đèn sáng?',
              'The table shows four assumed tests of a battery stair circuit where wire 1 is broken and wire 2 is intact. In which test does the lamp light?'),
            [
              [q('Lần A vì cả hai công tắc cùng chạm dây 1 nên mạch chắc chắn kín', 'Test A because both switches touch wire 1 so the loop must close'),
                q('Hai công tắc đúng là cùng chạm dây 1, nhưng đề cho biết sợi dây 1 đang trong tình trạng nào?', 'Both switches do touch wire 1, yet what condition did the prompt give for wire 1?')],
              [q('Lần B vì chỉ cần một công tắc nối sang dây 2 còn tốt là đèn sáng', 'Test B because having just one switch on intact wire 2 is enough'),
                q('Công tắc dưới ở dây 2, nhưng đầu bên kia của dây 2 có nối vào công tắc trên lầu không?', 'Downstairs sits on wire 2, yet is the other end of wire 2 joined to the upstairs switch?')],
              [q('Lần C vì cả hai công tắc cùng nối vào dây 2 còn tốt tạo mạch kín', 'Test C because both switches join intact wire 2 to close the loop'),
                q('Hai công tắc cùng chạm sợi dây còn nguyên vẹn nên dòng điện khép kín qua bóng đèn.', 'Both switches touch the unbroken wire, completing a full loop through the lamp.'), true],
              [q('Lần D vì dòng điện chạy theo dây 1 rồi tự nhảy sang dây 2 về nguồn', 'Test D because current runs along wire 1 then jumps across to wire 2'),
                q('Hai dây nằm tách rời nhau có lớp không khí cách điện, hơn nữa dây 1 lại đang bị đứt.', 'The two wires sit apart with insulating air between them, and wire 1 is broken as well.')]
            ],
            q('Dây 1 bị đứt nên lần A vẫn hở mạch. Lần B và D hai công tắc đứng khác dây nên cũng hở. Chỉ lần C cả hai công tắc cùng chạm dây 2 còn nguyên vẹn nên mạch kín, đèn sáng.',
              'Wire 1 is broken so test A stays open. Tests B and D place the switches on different wires. Only test C connects both switches onto intact wire 2, closing the circuit so the lamp lights.'),
            {
              svg: figP6,
              alt: q('Bảng 4 lần thử giả sử gồm công tắc dưới nhà và trên lầu: A dây 1 và dây 1; B dây 2 và dây 1; C dây 2 và dây 2; D dây 1 và dây 2.',
                'Table of 4 assumed tests listing downstairs and upstairs switches: A wire 1 and wire 1; B wire 2 and wire 1; C wire 2 and wire 2; D wire 1 and wire 2.')
            })
        ]
      },
      apply: {
        intro: q('Ba tình huống với mạch cầu thang dùng pin. Mọi tình huống và nhân vật đều là giả sử.',
          'Three situations with battery stair-switch models. All situations and names are made up.'),
        questions: [
          mc('p8sw-a1', 'what-if',
            q('Giả sử con lắp mô hình pin gồm hai công tắc ba cực nhưng nối chéo: chân 1 dưới sang chân 2 trên và chân 2 dưới sang chân 1 trên. Mạch còn dùng được không?',
              'Suppose you wire a battery model with two three-terminal switches crossed: downstairs terminal 1 to upstairs terminal 2, and downstairs terminal 2 to upstairs terminal 1. Does the circuit still work?'),
            [
              [q('Không, hai dây bắt chéo làm mạch chập nhau ngay cả khi chưa gạt', 'No, crossing the two wires causes a short circuit right away'),
                q('Hai dây có vỏ nhựa cách điện chỉ vắt qua nhau chứ lõi đồng đâu có chạm nhau.', 'Insulated wires crossing in a diagram do not touch copper to copper; trace each path from the cell.')],
              [q('Không, đèn luôn tắt ở mọi cách gạt vì hai chân không còn thẳng hàng', 'No, the lamp stays dark in every state because pins no longer align'),
                q('Con thử dò bằng ngón tay khi công tắc dưới ở chân 1 còn công tắc trên ở chân 2 xem mạch có kín không.', 'Trace with a finger when downstairs touches terminal 1 and upstairs touches terminal 2: is the loop closed?')],
              [q('Không, chỉ một công tắc bật tắt được còn công tắc kia bị vô hiệu', 'No, only one switch can toggle the lamp while the other stops working'),
                q('Từ thế đang sáng (dưới ở 1, trên ở 2), gạt riêng công tắc dưới hoặc riêng công tắc trên thì mạch còn kín không?', 'From the lit state (downstairs on 1, upstairs on 2), does flipping either switch open the loop?')],
              [q('Vẫn dùng được, gạt cái nào đèn cũng đổi, chỉ khác ngược phía sáng', 'Yes, either switch still toggles it, just lighting when opposite'),
                q('Mỗi dây vẫn nối một chân bên này với một chân bên kia nên gạt cái nào mạch cũng đổi kín hở.', 'Each wire still links one terminal on each side, so flipping either switch still opens or closes the loop.'), true]
            ],
            q('Hai dây có vỏ cách điện bắt chéo không gây chập. Đèn sáng khi hai cần gạt ngược phía (1 với 2 hoặc 2 với 1) và tắt khi cùng phía; gạt bất cứ công tắc nào đèn vẫn đổi như thường.',
              'Insulated wires crossing do not short out. The lamp lights when the levers point opposite ways (1 with 2, or 2 with 1) and turns off when aligned; flipping either switch still toggles it normally.'),
            {
              svg: figA1,
              alt: q('Sơ đồ mạch cầu thang dùng pin có hai dây giữa nối bắt chéo qua cầu nhảy cách điện, bên phải có dấu hỏi.',
                'Battery stair circuit diagram with the two middle wires crossed via an insulated bridge, plus a question mark on the right.')
            }),
          mc('p8sw-a2', 'real-world',
            q('Giả sử Mai làm mô hình pin cho hành lang có hai cửa ở hai đầu. Mai muốn vào cửa nào cũng bật được đèn, đi sang cửa kia tắt được. Nên chọn bộ nào?',
              'Suppose Mai builds a battery model for a hallway with doors at both ends. She wants to turn the lamp on at either door and off at the other. Which set works?'),
            [
              [q('Hai công tắc ba cực ở hai cửa với hai sợi dây nối giữa chúng', 'Two three-terminal switches at the doors with two wires between'),
                q('Hai công tắc đổi đường nối bằng hai dây giúp gạt ở cửa nào đèn cũng đổi.', 'Two changeover switches linked by two wires let either doorway switch toggle the lamp.'), true],
              [q('Hai công tắc thường mắc nối tiếp trên cùng một vòng dây', 'Two ordinary switches wired in series along one single loop'),
                q('Nếu mở công tắc ở cửa này để tắt đèn thì lúc vào cửa kia gạt công tắc đèn có sáng không?', 'If you open the switch at one door to turn the lamp off, can flipping the other door light it?')],
              [q('Hai công tắc thường mắc song song ở hai nhánh đặt tại hai cửa', 'Two ordinary switches wired in parallel on branches by the doors'),
                q('Nếu đóng công tắc ở cửa vào rồi đi sang cửa kia, mở công tắc cửa kia thì đèn đã tắt chưa?', 'If you close the entry switch and walk to the other door, does opening that switch turn the lamp off?')],
              [q('Một công tắc thường đặt ở giữa hành lang dùng cho hai cửa', 'One ordinary switch placed right in the middle for both doors'),
                q('Đặt ở giữa hành lang thì lúc trời tối, Mai phải đi vào bóng tối mới bật được đèn.', 'Placed in the middle, Mai would have to walk into the dark before reaching the switch.')]
            ],
            q('Hành lang hai cửa giống hệt cầu thang hai tầng: cần hai công tắc ba cực đặt ở hai cửa nối với nhau bằng hai dây. Hai công tắc thường nối tiếp hay song song đều bị kẹt khi dùng từ đầu kia.',
              'A two-door hallway works just like a staircase: it needs two three-terminal switches at the doors linked by two wires. Ordinary switches in series or parallel both get stuck from the other end.'),
            {
              svg: figA2,
              alt: q('Mô hình hành lang có hai cửa ở hai đầu, pin và bóng đèn trên trần, cạnh mỗi cửa là một ô nét đứt có dấu hỏi.',
                'Hallway model with doors at both ends, a battery and lamp on the ceiling, and a dashed box with a question mark beside each door.')
            }),
          {
            id: 'p8sw-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con nói: “Đèn cầu thang chỉ cần lắp một công tắc bật ở dưới nhà, một công tắc tắt ở trên lầu là xong.” Con trả lời bạn thế nào?',
              'Your friend says: “A stair lamp only needs one on-switch downstairs and one off-switch upstairs.” How do you reply?'),
            figure: {
              svg: figA3,
              alt: q('Mô hình cầu thang trung tính có bóng đèn chưa sáng và hai ô nét đứt màu xám kèm dấu hỏi ở đầu dưới và đầu trên.',
                'Neutral staircase model with an unlit bulb and two grey dashed boxes with question marks at the bottom and top landings.')
            },
            points: [
              q('Hai công tắc thường không làm được: tắt trên lầu rồi thì dưới nhà không bật lại được.', 'Two ordinary switches fail: once turned off upstairs, downstairs cannot turn it back on.'),
              q('Mạch cầu thang dùng hai công tắc ba cực (đổi đường) nối với nhau bằng hai dây.', 'A stair circuit uses two three-terminal (two-way) switches linked by two wires.'),
              q('Cùng dây thì mạch kín đèn sáng, khác dây thì tắt; gạt cái nào đèn cũng đổi.', 'Same wire lights the lamp, different wires open it; flipping either switch toggles it.')
            ],
            model: q('Không được đâu cậu ơi. Tắt ở trên lầu rồi thì người dưới nhà không bật lại được, mà từ trên lầu xuống cũng chẳng bật được. Phải dùng hai công tắc ba cực nối nhau bằng hai dây: cùng dây thì kín mạch đèn sáng, khác dây thì hở, nên gạt cái nào đèn cũng đổi.',
              'That won’t work! Once you switch it off upstairs, nobody downstairs can turn it back on, nor can you turn it on coming down. You need two three-terminal switches linked by two wires: same wire closes the loop, different wires open it, so either switch toggles the lamp.'),
            explain: q('Hai công tắc ở hai tầng phải có vai trò ngang nhau. Chỉ hai công tắc ba cực nối bằng hai dây mới giúp gạt ở đầu nào cũng đổi từ cùng dây sang khác dây hoặc ngược lại.',
              'Both floors need switches with equal roles. Only two three-terminal switches joined by two wires let flipping at either end swap between same wire and different wires.')
          }
        ],
        mission: q('Vẽ sơ đồ mạch cầu thang dùng pin ra giấy rồi đặt hai que tăm làm hai cần gạt vào chân 1 hoặc chân 2. Con thử đủ bốn cách đặt, ghi lại cách nào mạch kín đèn sáng. Sau đó cùng người lớn thử gạt hai công tắc cầu thang ở nhà hay ở trường (chỉ gạt nhẹ bên ngoài, không tháo hay chạm dây điện) và ghi xem gạt cái nào đèn cũng đổi không.',
          'Draw a battery stair-switch diagram on paper and place two toothpicks as switch levers on terminal 1 or terminal 2. Try all four combinations and note which ones close the loop to light the lamp. Then, with an adult, gently flip a real stair switch pair at home or school (outside levers only—never open covers or touch wires) and note if either switch always toggles the lamp.')
      },
      review: {
        cards: [
          {
            id: 'p8sw-r1',
            front: q('Vì sao không dùng hai công tắc thường mắc nối tiếp hay song song cho đèn cầu thang?', 'Why do two ordinary switches in series or parallel fail for a stair lamp?'),
            back: q('Mắc nối tiếp thì phải đóng cả hai đèn mới sáng (mở trên lầu là dưới nhà không bật được). Mắc song song thì phải mở cả hai đèn mới tắt.', 'In series, both must close to light the lamp (open upstairs blocks downstairs). In parallel, both must open to turn it off.')
          },
          {
            id: 'p8sw-r2',
            front: q('Công tắc ba cực (công tắc đổi đường) khác công tắc thường ở điểm nào?', 'How does a three-terminal (two-way) switch differ from an ordinary switch?'),
            back: q('Công tắc ba cực có một chân chung và hai chân ra; gạt là chuyển từ chân 1 sang chân 2 hoặc ngược lại, không có thế bỏ trống.', 'It has one common terminal and two outputs; flipping moves the lever between terminal 1 and terminal 2, with no empty position.')
          },
          {
            id: 'p8sw-r3',
            front: q('Trong mạch cầu thang nối thẳng hai dây, khi nào đèn sáng và khi nào đèn tắt?', 'In a straight-wired stair circuit, when is the lamp on and when is it off?'),
            back: q('Hai công tắc cùng ở một dây (1–1 hoặc 2–2) thì mạch kín, đèn sáng. Khác dây (1–2 hoặc 2–1) thì mạch hở, đèn tắt.', 'When both switches sit on the same wire (1–1 or 2–2) the circuit closes and the lamp lights. On different wires (1–2 or 2–1) it opens and goes off.')
          },
          {
            id: 'p8sw-r4',
            front: q('Vì sao nhìn hướng cần gạt của một công tắc cầu thang không biết được đèn sáng hay tắt?', 'Why can you not tell if a stair lamp is lit by looking at one switch lever?'),
            back: q('Đèn sáng hay tắt tuỳ cả hai công tắc (và cách nối dây thẳng hay chéo). Gạt bất cứ cái nào đèn cũng đổi, nên phải nhìn bóng đèn.', 'The lamp depends on both switches (and straight or crossed wiring). Flipping either one toggles the lamp, so you must look at the lamp.')
          },
          {
            id: 'p8sw-r5',
            front: q('Cần nhớ quy tắc an toàn nào với công tắc và điện trong nhà?', 'What safety rules apply to household switches and electricity?'),
            back: q('Điện trong nhà nguy hiểm: chỉ thử mô hình dùng pin 1,5 V hoặc 3 V; không tháo hay sờ bên trong công tắc, ổ cắm; thấy nóng, hỏng hay xẹt lửa thì tránh xa và báo người lớn gọi thợ điện.', 'Household mains are dangerous: test models only with 1.5 V or 3 V batteries; never open or touch inside switches or outlets; if one is hot, broken or sparking, stay away and tell an adult to call an electrician.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
