/* Lesson: p8-rice-cooker — Nồi cơm điện: sao nó biết lúc cơm vừa cạn nước? /
 * Rice cookers: how does the switch know when the water is gone?
 * Ý chính vật lí (bài mở rộng phần Năng lượng nhiệt, KHTN 8):
 * (1) Bài nói loại nồi cơm điện nắp rời, một nút gạt (nồi cơ); nồi điện tử, cao tần đo nhiệt độ bằng cảm biến khác.
 * (2) Dòng điện làm nóng mâm nhiệt nhờ tác dụng nhiệt, nhiệt truyền qua đáy lòng nồi vào gạo và nước; nước sôi giữ quanh 100 °C
 *     vì năng lượng cấp vào dùng để biến nước lỏng thành hơi; khi hết nước lỏng, đáy nồi nóng vọt lên trên 100 °C.
 * (3) Giữa mâm nhiệt có nút tròn lò xo ép sát đáy nồi chứa miếng hợp kim đặc biệt; dưới khoảng 103 °C (có hãng đặt tới
 *     khoảng 134 °C) hợp kim bị nam châm hút giữ công tắc ở nấc Nấu; nóng quá mức đó hợp kim mất từ tính, lò xo kéo nam châm
 *     rời ra bật "tách" sang Giữ ấm; nguội đi hợp kim lại bị hút như cũ nên dùng được nhiều lần.
 * (4) Nồi cơ không đếm phút hay cân gạo mà chỉ nhận ra đáy nồi vượt mức nhiệt; đáy ngoài lòng nồi phải khô, sạch, áp sát;
 *     dùng nồi an toàn (tránh bỏng hơi, rút phích chờ nguội mới lau, không cắm khi tay ướt, không chèn giữ nút, không tự tháo).
 *
 * Nguồn tham khảo (ngày đọc 2026-12-27):
 * - TDK, Learn about Technology, https://www.tdk.com/en/tech-mag/inductive/thermal-sensors [trích]:
 *   miếng ferrite dưới đáy nồi mất từ tính khi quá nóng, nam châm bị lò xo kéo ra, nồi tắt.
 * - Bằng sáng chế CN1899171A, https://patents.google.com/patent/CN1899171A/en [trích]:
 *   mức mất từ tính ví dụ 103 ± 3 °C; dưới 100 °C nam châm vẫn hút, công tắc đóng.
 * - Lou Bloomfield, How Everything Works, https://howeverythingworks.org/1997/08/05/question-1245/ [trích]:
 *   còn nước lỏng thì nhiệt độ giữ ở 100 °C vì năng lượng dùng để hoá hơi; hết nước thì nóng lên nhanh.
 * - Curious About Machines 2023, https://curiousaboutmachines.com/working-principle-of-a-basic-automatic-rice-cooker/ [trích]:
 *   cấu tạo nút tròn, hai lò xo; có mẫu tách ở 134 ± 6 °C; hợp kim nguội lại có từ tính.
 * - Technology Connections 2020, https://www.youtube.com/watch?v=RSTNhvDGbYI [trích]:
 *   nút ép sát đáy nồi nên nóng gần bằng đáy nồi.
 * - Kiến thức chung: ấm điện tự ngắt nhờ hơi nước dẫn tới công tắc cạnh tay cầm; hạt gạo kẹt làm nút tròn đo sai nhiệt độ đáy.
 *
 * Quy ước tính toán: mọi con số trong câu hỏi, bảng bốn miếng hợp kim và tình huống là giả sử (ghi rõ trên màn hình);
 * coi năng lượng mâm nhiệt cấp vào truyền trọn cho phần nước đang sôi khi tính toán. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-rice-cooker/lab'].model.draw;
  var path = D.path, rect = D.rect, poly = D.poly, dot = D.dot,
    spring = D.spring, steam = D.steam, thermometer = D.thermometer,
    cooker = D.cooker, thermostat = D.thermostat;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    ORANGE = '#ea580c', AMBER = '#f59e0b', GREY = '#cbd5e1', WATER = '#bae6fd',
    SURF = '#0284c7', METAL = '#cbd5e1', METAL_DARK = '#64748b', WOOD = '#b45309';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|J\/g|J\/s|J|g|giây|phút|giờ)(?![a-zà-ỹ\/])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°C|J\/g|J\/s|J|g|s|min|h)(?![a-z\/])/g, '$1\u00a0$2');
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
  function checkMark(x, y) {
    return path('M' + (x - 10) + ',' + y + ' L' + (x - 2) + ',' + (y + 9) + ' L' + (x + 12) + ',' + (y - 9), GREEN, 5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y) {
    return path('M' + (x - 9) + ',' + (y - 9) + ' L' + (x + 9) + ',' + (y + 9) + ' M' + (x + 9) + ',' + (y - 9) + ' L' + (x - 9) + ',' + (y + 9), RED, 5, ' stroke-linecap="round"');
  }

  /* ---------- hook figure: basic lift-off-lid rice cooker with single lever + ? ---------- */
  var figHook = card(
    cooker(170, 184, { w: 146, h: 90, lever: 'cook', steamCount: 2, steamH: 22 }) +
    same(342, 120, '?', RED, 40),
    220
  );

  /* ---------- learning part 1: heating plate, boiling near 100 °C, dry bottom jumps up ---------- */
  var figHeater = card(
    lab(200, 26, 'mâm nhiệt dưới đáy', 'bottom heating plate', RED) +
    cooker(200, 168, { w: 136, h: 84, cutaway: true, riceFrac: 0.3, waterFrac: 0.38, hotPlate: true, strongHeat: true, lever: 'cook' }) +
    go(164, 190, 164, 168, RED, 4) +
    go(200, 190, 200, 168, RED, 4) +
    go(236, 190, 236, 168, RED, 4) +
    lab(200, 218, 'tác dụng nhiệt của điện', 'thermal effect of current', RED),
    252
  );

  var figBoil = card(
    cooker(144, 178, { w: 136, h: 86, cutaway: true, riceFrac: 0.3, waterFrac: 0.42, boil: true, hotPlate: true, lever: 'cook', steamCount: 3, steamH: 26 }) +
    thermometer(264, 72, 96, 0.68, RED) +
    same(336, 124, '100 °C', RED, 22) +
    lab(200, 218, 'sôi quanh 100 °C', 'boils near 100 °C', BLUE),
    252
  );

  var figDryJump = card(
    cooker(86, 174, { w: 92, h: 66, cutaway: true, riceFrac: 0.3, waterFrac: 0.38, boil: true, hotPlate: true, lever: 'cook', steamCount: 2, steamH: 18 }) +
    thermometer(168, 86, 82, 0.54, BLUE) +
    path('M200,14 V192', GREY, 2) +
    cooker(284, 174, { w: 92, h: 66, cutaway: true, riceFrac: 0.42, waterFrac: 0, hotPlate: true, strongHeat: true, lever: 'cook' }) +
    thermometer(366, 86, 82, 0.92, RED) +
    go(366, 74, 366, 44, RED, 4) +
    lab(100, 218, 'còn nước', 'water left', BLUE) +
    lab(300, 218, 'cạn: nóng vọt', 'dry: shoots up', RED),
    252
  );

  /* ---------- learning part 2: centre button, alloy attracts (<103 °C), loses pull (>103 °C), resets when cool ---------- */
  var figButton = card(
    lab(200, 26, 'nút tròn ở giữa mâm', 'centre spring button', BLUE) +
    rect(72, 76, 256, 14, '#e2e8f0', INK, 2, 3) +
    rect(82, 92, 78, 14, ORANGE, INK, 2, 3) +
    rect(240, 92, 78, 14, ORANGE, INK, 2, 3) +
    rect(170, 90, 60, 28, AMBER, INK, 2, 5) +
    spring(182, 118, 166, 12, 4, LINE) +
    spring(218, 118, 166, 12, 4, LINE) +
    rect(144, 166, 112, 10, METAL_DARK, INK, 2, 3) +
    go(136, 158, 136, 118, BLUE, 4) +
    go(264, 158, 264, 118, BLUE, 4) +
    lab(200, 218, 'lò xo ép sát đáy nồi', 'spring presses it flush', BLUE),
    252
  );

  var figMagnetOn = card(
    thermostat(140, 64, { tripped: false, hot: false }) +
    same(326, 116, '< 103 °C', BLUE, 22) +
    lab(200, 218, 'hợp kim hút chặt: Nấu', 'alloy attracts: Cook', BLUE),
    252
  );

  var figMagnetOff = card(
    thermostat(140, 64, { tripped: true, hot: true }) +
    go(230, 96, 230, 144, RED, 4) +
    same(326, 116, '> 103 °C', RED, 22) +
    lab(200, 218, 'mất từ tính: Giữ ấm', 'no magnetism: Warm', RED),
    252
  );

  var figReusable = card(
    thermostat(100, 66, { tripped: true, hot: true }) +
    path('M200,14 V192', GREY, 2) +
    thermostat(300, 66, { tripped: false, hot: false }) +
    lab(100, 218, 'nóng: nhả', 'hot: releases', RED) +
    lab(300, 218, 'nguội: hút', 'cool: pulls', GREEN),
    252
  );

  /* ---------- learning part 3: dry flush contact, safe daily use ---------- */
  var figFlush = card(
    checkMark(100, 56) +
    rect(36, 98, 128, 14, '#e2e8f0', INK, 2, 3) +
    rect(42, 112, 116, 12, ORANGE, INK, 2, 3) +
    rect(84, 110, 32, 14, AMBER, INK, 2, 3) +
    path('M200,14 V192', GREY, 2) +
    crossMark(300, 56) +
    '<g transform="rotate(-5 236 108)">' +
    rect(236, 92, 128, 14, '#e2e8f0', INK, 2, 3) +
    '</g>' +
    '<ellipse cx="342" cy="109" rx="6" ry="3" fill="#fef08a" stroke="' + INK + '" stroke-width="1.4"/>' +
    rect(242, 112, 116, 12, ORANGE, INK, 2, 3) +
    rect(284, 110, 32, 14, AMBER, INK, 2, 3) +
    lab(100, 218, 'khô, áp sát', 'dry and flush', GREEN) +
    lab(300, 218, 'kênh, đo sai', 'gap, misreads', RED),
    252
  );

  var figSafeUse = card(
    cooker(90, 174, { w: 94, h: 62, lever: 'cook', steamCount: 3, steamH: 22 }) +
    poly('164,46 144,82 184,82', '#fef08a', RED, 3) +
    path('M164,56 V69', RED, 3, ' stroke-linecap="round"') +
    dot(164, 75, 2.2, RED) +
    path('M200,14 V192', GREY, 2) +
    rect(322, 86, 44, 56, '#ffffff', LINE, 2.2, 6) +
    dot(336, 108, 3.2, INK) + dot(352, 108, 3.2, INK) +
    rect(256, 102, 26, 22, LINE, INK, 1.8, 4) +
    path('M282,108 H294 M282,118 H294', INK, 2.6, ' stroke-linecap="round"') +
    path('M220,124 Q238,124 256,114', LINE, 3, ' stroke-linecap="round"') +
    go(302, 148, 254, 148, GREEN, 4) +
    lab(100, 218, 'hơi rất nóng', 'very hot steam', RED) +
    lab(300, 218, 'rút phích', 'unplug first', GREEN),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    cooker(86, 142, { w: 88, h: 58, cutaway: true, riceFrac: 0.3, waterFrac: 0.4, boil: true, hotPlate: true, lever: 'cook', steamCount: 2, steamH: 18 }) +
    thermometer(164, 62, 74, 0.65, BLUE) +
    path('M200,14 V152', GREY, 2) +
    thermostat(284, 34, { tripped: true, hot: true }) +
    poly('364,54 348,84 380,84', '#fef08a', RED, 3) +
    path('M364,63 V74', RED, 3, ' stroke-linecap="round"') +
    dot(364, 79, 2, RED) +
    lab(100, 180, 'sôi 100 °C', 'boils 100 °C', BLUE) +
    lab(300, 180, 'cạn: vọt lên', 'dry: jumps up', RED) +
    lab(100, 232, 'mất từ tính', 'loses pull', ORANGE) +
    lab(300, 232, 'khô, an toàn', 'dry and safe', GREEN),
    274
  );

  /* ---------- question figures (NO answers leaked!) ---------- */
  var figC1 = card(
    lab(110, 26, 'sôi 10 phút', '10 min boiling', BLUE) +
    lab(296, 26, 'quanh 100 °C', 'near 100 °C', RED) +
    cooker(132, 182, { w: 124, h: 78, cutaway: true, riceFrac: 0.28, waterFrac: 0.44, boil: true, hotPlate: true, lever: 'cook', steamCount: 3, steamH: 20 }) +
    path('M198,162 H240', LINE, 2.2) +
    thermometer(248, 84, 88, 0.7, RED) +
    same(338, 132, '?', RED, 38) +
    lab(200, 218, 'năng lượng đi đâu?', 'where does energy go?', RED),
    252
  );

  var figC2 = card(
    /* Unplugged cooker base with heating plate and stuck grain */
    rect(88, 120, 144, 58, '#f8fafc', INK, 2.2, 10) +
    rect(100, 114, 120, 10, '#94a3b8', INK, 1.8, 3) +
    rect(150, 110, 20, 8, AMBER, INK, 1.6, 2) +
    '<ellipse cx="188" cy="112" rx="6" ry="3" fill="#fef08a" stroke="' + INK + '" stroke-width="1.4"/>' +
    /* Unplugged cord on left */
    path('M36,154 Q62,154 88,154', LINE, 3) +
    rect(24, 144, 18, 18, LINE, INK, 1.8, 3) +
    path('M16,149 H24 M16,157 H24', INK, 2.2) +
    /* Lifted inner pot with water drops clinging underneath */
    rect(100, 44, 120, 48, '#e2e8f0', INK, 2, 5) +
    dot(126, 99, 4, SURF, BLUE) + dot(154, 101, 4, SURF, BLUE) + dot(182, 99, 4, SURF, BLUE) +
    same(336, 118, '?', RED, 38) +
    lab(200, 218, 'làm gì trước khi nấu?', 'what to do first?', RED),
    252
  );

  /* figP1: connect question — neutral temperature-vs-time axes with dashed 100 °C reference and ? (NO curve!) */
  var figP1 = card(
    go(76, 174, 76, 38, INK, 3.5) +
    go(76, 174, 368, 174, INK, 3.5) +
    path('M76,104 H360', BLUE, 2.2, ' stroke-dasharray="6 5"') +
    same(42, 56, '°C', INK, 22) +
    same(36, 110, '100', BLUE, 22) +
    same(222, 150, '?', RED, 34) +
    lab(200, 218, 'nhiệt độ đáy đổi ra sao?', 'how does bottom T change?', RED),
    252
  );

  var figP2 = card(
    lab(100, 26, '2 lon gạo', '2 cups', BLUE) +
    lab(300, 26, '5 lon gạo', '5 cups', RED) +
    cooker(100, 178, { w: 108, h: 72, cutaway: true, riceFrac: 0.22, waterFrac: 0.26, hotPlate: true, lever: 'cook' }) +
    cooker(300, 178, { w: 108, h: 72, cutaway: true, riceFrac: 0.44, waterFrac: 0.42, hotPlate: true, lever: 'cook' }) +
    same(200, 134, '?', RED, 34) +
    lab(200, 218, 'cùng đúng 20 phút?', 'both exactly 20 min?', RED),
    252
  );

  var figP3 = card(
    cooker(154, 180, { w: 136, h: 86, cutaway: true, riceFrac: 0.16, waterFrac: 0.68, boil: true, hotPlate: true, lever: 'cook', steamCount: 3, steamH: 26 }) +
    same(338, 120, '?', RED, 38) +
    lab(200, 218, 'nấu cháo loãng: nút sao?', 'watery porridge: switch?', RED),
    252
  );

  /* figP4: prints ONLY given values (120 g, 2 300 J/g, 690 J/giây), NEVER answer (400) or traps (276000, 36, 82800). */
  var figP4 = card(
    lab(100, 26, 'còn 120 g', '120 g left', BLUE) +
    lab(300, 26, '2 300 J/g', '2,300 J/g', RED) +
    cooker(126, 178, { w: 122, h: 78, cutaway: true, riceFrac: 0.24, waterFrac: 0.4, boil: true, hotPlate: true, lever: 'cook', steamCount: 2, steamH: 20 }) +
    lab(310, 122, '690 J/giây', '690 J/s', ORANGE) +
    lab(200, 218, 'bao nhiêu giây thì cạn?', 'how many seconds?', RED),
    252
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

  /* figP6: neutral table of four made-up alloys; every row shares identical styling */
  var P6_ROWS = [
    ['A', 92, true],
    ['B', 104, true],
    ['C', 104, false],
    ['D', 210, true]
  ];
  var figP6 = card(
    lab(200, 26, '4 miếng hợp kim (giả sử)', '4 alloys (assumed)', BLUE) +
    lab(160, 74, 'mức ngắt °C', 'trip °C', INK) +
    lab(318, 74, 'hút lại?', 'resets?', INK) +
    P6_ROWS.map(function (r, i) {
      var y0 = 112 + i * 62;
      return rect(12, y0, 376, 56, '#ffffff', '#94a3b8', 2, 8,
        ' class="trow" data-alloy="' + r[0] + '" data-temp="' + r[1] + '" data-reuse="' + (r[2] ? 1 : 0) + '"') +
        same(42, y0 + 36, r[0], INK, 22) +
        same(160, y0 + 36, String(r[1]), BLUE, 22) +
        lab(318, y0 + 22, r[2] ? 'có' : 'không', r[2] ? 'yes' : 'no', INK);
    }).join(''),
    370
  );

  /* figA1: electric kettle with propped-open lid; steam rises straight up away from handle switch */
  var figA1 = card(
    poly('96,104 72,96 96,124', '#f8fafc', INK, 2) +
    rect(96, 88, 114, 90, '#f8fafc', INK, 2.2, 12) +
    rect(102, 118, 102, 54, WATER, null, 0, 4) +
    path('M102,118 H204', SURF, 2.2) +
    dot(132, 144, 3, '#ffffff', SURF) + dot(166, 134, 3.5, '#ffffff', SURF) +
    path('M210,100 H242 V162 H210', LINE, 5, ' stroke-linejoin="round"') +
    rect(216, 92, 22, 18, AMBER, INK, 1.8, 4) +
    '<g transform="rotate(35 210 88)">' +
    rect(104, 78, 106, 10, METAL, INK, 2, 4) +
    '</g>' +
    steam(148, 82, 3, 36) +
    same(336, 122, '?', RED, 38) +
    lab(200, 218, 'quên đậy nắp: vì sao?', 'lid open: why no trip?', BLUE),
    252
  );

  var figA2 = card(
    cooker(154, 178, { w: 136, h: 86, lever: 'warm' }) +
    path('M246,112 L292,158', WOOD, 6, ' stroke-linecap="round"') +
    same(344, 122, '?', RED, 38) +
    lab(200, 218, 'có nên chèn đũa giữ nút?', 'wedge the lever down?', RED),
    252
  );

  /* figA3: neutral drawing of boiling rice cooker + thermometer + ? (NO green/red answer cues!) */
  var figA3 = card(
    cooker(132, 180, { w: 126, h: 82, cutaway: true, riceFrac: 0.28, waterFrac: 0.44, boil: true, hotPlate: true, lever: 'cook', steamCount: 3, steamH: 26 }) +
    thermometer(252, 82, 88, 0.65, BLUE) +
    same(336, 122, '?', RED, 38) +
    lab(200, 218, 'sôi lâu hơn thì nóng hơn?', 'boil longer = hotter?', RED),
    252
  );

  var altBoil = q('Lòng nồi cơm cắt dọc có nước đang sôi sủi bọt, hơi bốc lên và nhiệt kế bên cạnh chỉ 100 °C.',
    'A cutaway rice cooker with bubbling boiling water, rising steam, and a thermometer reading 100 °C beside it.');
  var altDry = q('Bên trái nồi còn nước nên nhiệt kế đứng yên; bên phải nồi cạn nước lỏng nên nhiệt kế vọt cao theo mũi tên đỏ.',
    'On the left water remains and the thermometer holds steady; on the right the pot is dry and the thermometer shoots up.');
  var altMagOff = q('Sơ đồ phóng to công tắc dưới đáy nồi: trên 103 °C miếng hợp kim nóng cam mất từ tính, lò xo kéo nam châm rời xuống bật sang Giữ ấm.',
    'Zoomed view under the pot: above 103 °C the orange hot alloy loses magnetism and the spring pulls the magnet down to Keep Warm.');
  var altFlush = q('Bên trái đáy nồi khô sạch áp sát mâm nhiệt và nút tròn kèm dấu tích xanh; bên phải đáy bị kênh do hạt gạo nên nút đo sai kèm dấu gạch đỏ.',
    'On the left a clean dry pot sits flush on the heating plate and button with a green tick; on the right a grain tilts the pot causing a gap.');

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
    id: 'p8-rice-cooker',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Năng lượng nhiệt. Chỉ với một nút gạt cơ, nhờ đâu nồi cơm điện tự ngắt đúng lúc?',
      'An extension of Thermal energy. With just one lever, how does a basic rice cooker switch off at the right time?'),
    terms: [
      q('mâm nhiệt', 'heating plate'),
      q('tác dụng nhiệt', 'thermal effect'),
      q('hoá hơi', 'vaporisation'),
      q('mức mất từ tính', 'demagnetising temperature'),
      q('nấc Giữ ấm', 'Keep Warm mode')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'The School', verified: '2026-12-29', title: q('Nguyên lý hoạt động nồi cơm điện', 'How a rice cooker works (Vietnamese)'), url: 'https://www.youtube.com/watch?v=mH7V0QRsaAg' },
      { kind: 'video', lang: 'en', source: 'Technology Connections', verified: '2026-12-29', title: q('Nồi cơm điện đời cũ rất thông minh (tiếng Anh)', 'Old-fashioned rice cookers are extremely clever'), url: 'https://www.youtube.com/watch?v=RSTNhvDGbYI' }
    ],
    steps: {
      hook: {
        scenario: q('Nồi cơm điện nắp rời loại cơ chỉ có một nút gạt xuống để nấu và hai đèn báo Nấu, Giữ ấm. Hôm nấu ít gạo, hôm nấu nhiều gạo, lần nào nút cũng tự bật “tách” đúng lúc cơm vừa cạn nước.',
          'A basic lift-off-lid rice cooker has just one lever to press down and two lights: Cook and Keep Warm. Whether cooking a small batch or a large one, the switch clicks up right when the water is gone.'),
        prompt: q('Con đoán xem nồi cơm điện cơ nhận ra lúc cơm cạn nước nhờ dấu hiệu nào?',
          'How do you think a basic rice cooker senses that the water is gone?'),
        figure: {
          svg: figHook,
          alt: q('Chiếc nồi cơm điện nắp rời có hai đèn báo và một nút gạt ở mặt trước, bên phải có dấu hỏi lớn.',
            'A lift-off-lid mechanical rice cooker with two indicator lights and one front lever, beside a large question mark.')
        },
        options: [
          { text: q('Nhờ bộ phận cân xem gạo và nước đã nhẹ bớt bao nhiêu', 'By weighing how much lighter the rice and water have become') },
          { text: q('Nhờ nhiệt độ đáy lòng nồi tăng vọt khi hết nước lỏng', 'By the inner pot’s bottom temperature jumping once liquid water is gone') },
          { text: q('Nhờ hơi nước bốc lên đẩy mạnh vào chiếc nút gạt bên hông', 'By rising steam pushing hard against the switch lever on the side') }
        ],
        answer: 1,
        reveal: q('Nồi cơ nhận ra lúc cạn nước nhờ nhiệt độ đáy lòng nồi tăng vọt lên. Nhưng vì sao đáy nồi không nóng vọt ngay khi vừa bật điện, và bộ phận nào bên dưới tự bật được nút khi đủ nóng?',
          'A basic rice cooker senses dry-out when the inner pot’s bottom temperature shoots up. Yet why does the bottom not shoot up as soon as heating starts, and what part underneath trips the switch on its own once hot enough?')
      },
      explore: {
        intro: q('Hai trò dưới đây giúp con đoán lúc nút nhảy và đọc dấu hiệu trên nồi cơm điện cơ. Mọi ca đều là mô hình giả sử. Con đoán trước rồi hình mới đổi. Mỗi câu chỉ tính lần đoán đầu.',
          'Both games let you predict switch timing and read clues on a basic rice cooker. Every case is a made-up model. Guess first before the picture updates. Only your first guess of each case counts.'),
        widget: 'p8-rice-cooker/lab',
        tasks: [
          { id: 'p8rc-t1', auto: true, text: q('Mở Nút nhảy muộn hơn hay sớm hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Will the switch click later or sooner? Get 4 cases right on the first guess.') },
          { id: 'p8rc-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell? Get 4 cases right on the first guess.') },
          { id: 'p8rc-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trên cùng một nồi cơ, điều gì làm nút nhảy muộn hơn và điều gì làm nút nhảy sớm hơn?', 'Answer for yourself, then tick: on the same basic cooker, what makes the switch click later and what makes it click sooner?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Trong lòng nồi xảy ra chuyện gì từ lúc bật tới khi cạn?', 'What happens inside the pot from switching on until dry?'),
            items: [
              {
                svg: figHeater,
                alt: q('Nồi cơm điện cắt dọc: mâm nhiệt dưới đáy nóng đỏ nhờ dòng điện, các mũi tên đỏ truyền nhiệt qua đáy lòng nồi.',
                  'Cutaway rice cooker: the bottom heating plate glows hot from electric current, with red arrows sending heat through the pot bottom.'),
                text: q('Bật nấc Nấu, dòng điện làm nóng mâm nhiệt nhờ tác dụng nhiệt, truyền nhiệt qua đáy nồi.',
                  'Switching to Cook sends current through the heating plate; its thermal effect heats the pot bottom.')
              },
              {
                svg: figBoil,
                alt: altBoil,
                text: q('Nước nóng dần tới khoảng 100 °C thì sôi; bọt hơi nổi lên và thoát ra ngoài nắp nồi.',
                  'Water warms up to about 100 °C and boils; steam bubbles rise and escape through the lid.')
              },
              {
                svg: figDryJump,
                alt: altDry,
                text: q('Gạo hút dần nước, phần dư bay đi; lúc đáy nồi cạn nước lỏng, nhiệt độ mới tăng vọt.',
                  'Rice absorbs water while the rest boils off; only once liquid water is gone does temperature shoot up.')
              }
            ]
          },
          {
            type: 'callout', kind: 'model',
            text: q('Các bài tính và bảng so sánh trong bài dùng số giả sử, coi nhiệt mâm nhiệt cấp vào truyền trọn cho nước.',
              'Sums and tables here use made-up numbers and treat all heat from the plate as going straight into the water.')
          },
          {
            type: 'check',
            question: mc('p8rc-c1', 'explain',
              q('Giả sử cô gắn nhiệt kế ở đáy lòng nồi. Suốt 10 phút nước sôi, số chỉ đứng quanh 100 °C dù mâm nhiệt vẫn cấp nhiệt đều. Năng lượng ấy đi đâu?',
                'Suppose a teacher attaches a thermometer to the pot bottom. Through 10 min of boiling, it stays near 100 °C even as the heater supplies heat steadily. Where does that energy go?'),
              [
                [q('Bị đáy nồi kim loại giữ lại hết nên nước không thể nóng thêm', 'Kept inside the metal pot bottom so the water cannot warm further'),
                  q('Nếu đáy nồi giữ hết năng lượng đó suốt 10 phút, nhiệt kế gắn ngay đáy nồi có đứng yên quanh 100 °C không?', 'If the pot bottom kept all that energy for 10 min, would the thermometer on it stay near 100 °C?')],
                [q('Biến nước lỏng đang sôi thành hơi nước bay lên khỏi lòng nồi', 'Turns the boiling liquid water into steam rising out of the pot'),
                  q('Năng lượng nhiệt cấp vào dùng để hoá hơi nước nên nhiệt độ giữ quanh 100 °C.', 'The supplied thermal energy goes into vaporisation, so temperature stays near 100 °C.'), true],
                [q('Tự biến mất đi khi nước trong nồi đã bắt đầu sôi sùng sục rồi', 'Simply vanishes once the water in the pot starts boiling rapidly'),
                  q('Năng lượng không tự mất đi. Khi nước sôi sùng sục, con thấy lượng nước trong nồi giữ nguyên hay cạn dần?', 'Energy does not simply vanish. While water boils hard, does the water level stay the same or drop?')]
              ],
              q('Khi đang sôi, năng lượng mâm nhiệt cấp vào dùng để biến nước lỏng thành hơi nước bay lên. Vì vậy nước không nóng thêm, và đáy nồi còn chạm nước cũng đứng quanh 100 °C.',
                'While water boils, thermal energy from the heater turns liquid water into steam. So the water gets no hotter, and the pot bottom touching it holds near 100 °C.'),
              {
                svg: figC1,
                alt: q('Lòng nồi nước đang sôi có nhiệt kế gắn đáy nồi ghi quanh 100 °C suốt 10 phút và dấu hỏi năng lượng đi đâu.',
                  'A boiling inner pot with a bottom thermometer near 100 °C for 10 min and a question mark asking where the energy goes.')
              })
          },
          {
            type: 'chain',
            title: q('Bộ phận nào dưới đáy tự bật nút khi nồi cạn nước?', 'What part underneath trips the switch once the pot is dry?'),
            items: [
              {
                svg: figButton,
                alt: q('Mặt cắt giữa mâm nhiệt: một nút tròn được hai lò xo đẩy áp sát vào đáy lòng nồi phía trên.',
                  'Cross-section of the heating plate centre: a round button pushed flush against the inner pot bottom by springs.'),
                text: q('Giữa mâm nhiệt có nút tròn được lò xo ép sát đáy nồi, trong chứa miếng hợp kim đặc biệt.',
                  'At the centre sits a spring-loaded button pressed flush against the pot, holding a special alloy.')
              },
              {
                svg: figMagnetOn,
                alt: q('Sơ đồ phóng to công tắc: dưới 103 °C miếng hợp kim màu tím bị nam châm hút dính chặt, giữ cần gạt ở nấc Nấu.',
                  'Zoomed switch diagram: below 103 °C the purple alloy sticks to the magnet, holding the lever in Cook mode.'),
                text: q('Dưới khoảng 103 °C, nam châm nối với cần gạt hút chặt hợp kim, giữ công tắc ở nấc Nấu.',
                  'Below about 103 °C, a magnet linked to the lever holds onto the alloy and keeps the switch on Cook.')
              },
              {
                svg: figMagnetOff,
                alt: altMagOff,
                text: q('Đáy nồi nóng vượt mức đó, hợp kim mất từ tính; lò xo kéo nam châm bật “tách” sang Giữ ấm.',
                  'Past that temperature, the alloy loses magnetism; a spring pulls the magnet free with a click to Keep Warm.')
              },
              {
                svg: figReusable,
                alt: q('Bên trái lúc nóng miếng hợp kim màu cam nhả nam châm; bên phải lúc nguội miếng hợp kim màu tím hút dính lại.',
                  'On the left the hot orange alloy releases the magnet; on the right once cool it attracts the magnet again.'),
                text: q('Nguội đi, hợp kim lại bị hút như cũ nên dùng nhiều lần; nút chỉ đo đúng khi áp sát.',
                  'Once cool, the alloy attracts again for daily reuse; the button reads truly only when pressed flush.')
              }
            ]
          },
          {
            type: 'callout', kind: 'real',
            text: q('Có hãng đặt mức mất từ tính cao hơn, tới khoảng 134 °C. Nồi điện tử và nồi cao tần đo nhiệt bằng cảm biến điện tử khác.',
              'Some makers set a higher trip temperature, up to about 134 °C. Digital and induction cookers measure temperature with electronic sensors instead.')
          },
          {
            type: 'check',
            question: mc('p8rc-c2', 'real-world',
              q('Giả sử vừa vo gạo xong, đáy ngoài lòng nồi ướt và có một hạt gạo dính trên mâm nhiệt, nồi chưa cắm điện. Làm gì trước khi đặt lòng nồi?',
                'Suppose right after rinsing rice, the outer pot bottom is wet and a rice grain sticks to the heating plate, with the cooker unplugged. What should you do before placing the pot?'),
              [
                [q('Cắm điện cho mâm nóng lên rồi hạt gạo sẽ tự khô và rơi ra', 'Plug in to heat the plate so the rice grain dries and falls off'),
                  q('Hạt gạo nằm kẹt dưới lòng nồi có rơi ra được không, còn nước đọng ở đáy gặp điện thì sao?', 'Can a grain trapped under the pot fall off, and what about water near electrical parts?')],
                [q('Đổ thêm nhiều nước hơn vào trong lòng nồi cho cơm khỏi cháy', 'Pour extra water into the inner pot so the rice will not scorch'),
                  q('Thêm nước bên trong có làm hết nước đọng và hạt gạo kẹt ở bên ngoài đáy nồi không?', 'Does adding water inside remove the moisture and stuck grain on the outside bottom?')],
                [q('Nhặt hạt gạo, lau khô đáy ngoài rồi đặt lòng nồi áp thật sát', 'Pick off the grain, wipe the bottom dry, and set the pot flush'),
                  q('Đáy nồi khô, sạch và áp sát giúp truyền nhiệt tốt và nút tròn nóng đúng bằng đáy nồi.', 'A dry, clean, flush bottom transfers heat well and lets the centre button match the pot temperature.'), true],
                [q('Kê thêm chiếc khăn mỏng dưới đáy lòng nồi cho nồi ngồi thật êm', 'Tuck a thin cloth under the inner pot so that it sits softly'),
                  q('Khăn vải dẫn nhiệt kém và dễ cháy xém trên mâm nhiệt nóng. Nó có giúp đáy áp sát không?', 'Cloth conducts heat poorly and can scorch on a hot plate. Would it let the pot sit flush?')]
              ],
              q('Hạt gạo kẹt tạo khe hở khiến mâm nhiệt truyền kém và nút tròn không áp sát đáy nồi nên đo sai. Lau khô đáy ngoài cũng giúp giữ an toàn điện trước khi nấu.',
                'A trapped grain leaves a gap that slows heat transfer and makes the centre button misread temperature. Wiping the outside dry also protects electrical safety before cooking.'),
              {
                svg: figC2,
                alt: q('Lòng nồi nhấc phía trên thân nồi đã rút phích: dưới đáy ngoài có giọt nước, trên mâm nhiệt có một hạt gạo kèm dấu hỏi.',
                  'Inner pot held above an unplugged cooker base: water drops cling under the pot and a rice grain sits on the heating plate beside a question mark.')
              })
          },
          {
            type: 'chain',
            title: q('Giữ đáy áp sát và dùng nồi cơm điện an toàn', 'Keep flush contact and stay safe with the cooker'),
            items: [
              {
                svg: figFlush,
                alt: altFlush,
                text: q('Nồi cơ không cân gạo; nó chỉ theo dõi đáy nồi nên đáy phải khô, sạch và áp thật sát.',
                  'A basic cooker never weighs rice; it senses only the bottom, so keep it dry, clean and flush.')
              },
              {
                svg: figSafeUse,
                alt: q('Bên trái nồi đang bốc hơi mạnh kèm biển tam giác cảnh báo nóng; bên phải phích cắm điện đã được rút ra khỏi ổ.',
                  'On the left a steaming cooker with a warning triangle for heat; on the right the power plug pulled out of the wall socket.'),
                text: q('Hơi nước từ nắp và lòng nồi rất nóng; cần rút phích điện và chờ nguội hẳn trước khi lau.',
                  'Steam from the lid and the inner pot are very hot; unplug and let the cooker cool before wiping.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Nút nhảy vì hơi nước đẩy hay lò xo mỏi? Không. Đáy nồi quá nóng làm hợp kim mất từ tính nên lò xo kéo nam châm rời ra.',
              'Does steam push the switch or does a tired spring slip? No. Overheating makes the alloy lose magnetism so the spring pulls the magnet free.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Nút nhảy sớm là cơm chín sớm? Không. Nút chỉ báo đáy nồi đã nóng vọt; thiếu nước thì nút bật sớm dù gạo vẫn còn sống.',
              'Does an early click mean the rice cooked fast? No. It only signals a hot dry bottom; too little water trips it while rice is still raw.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Hơi và lòng nồi dễ gây bỏng. Rút phích, chờ nguội mới lau; tay ướt không cắm điện; không chèn giữ nút; không tự tháo nồi.',
              'Steam and the inner pot cause burns. Unplug and cool before wiping; never plug in with wet hands; never wedge the switch or open the cooker.')
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Bên trái nồi đang sôi quanh 100 °C; bên phải khi cạn đáy nóng vọt, hợp kim mất từ tính bật sang Giữ ấm kèm biển nhắc an toàn.',
            'On the left a pot boiling near 100 °C; on the right a dry overheated bottom where the alloy loses magnetism to switch off, plus a safety icon.')
        },
        keyPoints: [
          { svg: figBoil, alt: altBoil, text: q('Nước sôi quanh 100 °C vì nhiệt cấp vào dùng để hoá hơi.', 'Boiling water stays near 100 °C as heat turns liquid into steam.') },
          { svg: figDryJump, alt: altDry, text: q('Hết nước lỏng, nhiệt làm đáy lòng nồi nóng vọt vượt 100 °C.', 'Once liquid water is gone, the pot bottom shoots past 100 °C.') },
          { svg: figMagnetOff, alt: altMagOff, text: q('Quá mức, hợp kim mất từ tính; lò xo bật sang Giữ ấm.', 'Past the trip point, the alloy loses magnetism and the spring flips it.') },
          { svg: figFlush, alt: altFlush, text: q('Đáy nồi khô, sạch, áp sát; rút phích và không chèn giữ nút.', 'Keep the bottom dry and flush; unplug to clean, never wedge the switch.') }
        ],
        links: [
          { lesson: 'p8-thermal-energy', note: q('Bài này mở rộng bài Năng lượng nhiệt: khi sôi, năng lượng cấp vào dùng để hoá hơi nước thay vì làm tăng nhiệt độ.', 'This extends Thermal energy: while boiling, supplied energy turns liquid water into steam instead of raising temperature.') },
          { lesson: 'p8-current-effects', note: q('Mâm nhiệt ở đáy nồi cơm điện nóng lên nhờ tác dụng nhiệt có ích của dòng điện chạy qua dây đốt.', 'The rice cooker’s bottom heating plate warms up through the useful thermal effect of electric current.') }
        ]
      },
      practice: {
        questions: [
          mc('p8rc-p1', 'connect',
            q('Nối với bài Năng lượng nhiệt. Giả sử mâm nhiệt cấp năng lượng đều suốt lúc nấu cơm. Dãy nào tả đúng nhiệt độ đáy lòng nồi từ lúc bật tới lúc nút nhảy?',
              'Link to Thermal energy. Suppose the heating plate supplies energy steadily while cooking rice. Which pattern describes the inner pot’s bottom temperature from switching on until the switch clicks?'),
            [
              [q('Tăng dần, đứng gần 100 °C, rồi tăng nhanh', 'Rises steadily, holds near 100 °C, then climbs fast'),
                q('Nước nóng dần tới sôi, giữ quanh 100 °C lúc hoá hơi, rồi cạn nước nên đáy nóng vọt.', 'Water warms to a boil, holds near 100 °C while vaporising, then shoots up once dry.'), true],
              [q('Tăng đều một mạch từ đầu tới lúc nút nhảy', 'Climbs at one steady rate from start to click'),
                q('Khi nước bắt đầu sôi trong nồi, nhiệt độ của nước có tiếp tục tăng đều nữa không?', 'Once water starts boiling in the pot, does its temperature keep climbing steadily?')],
              [q('Đứng yên quanh 100 °C rồi mới tăng chậm dần', 'Holds steady near 100 °C, then rises very slowly'),
                q('Lúc mới cho nước nguội vào bật nồi, nước đã ở sẵn 100 °C ngay từ đầu chưa?', 'When you start with cool water, is the water already at 100 °C right away?')],
              [q('Tăng tới 100 °C, đứng yên, rồi giảm dần xuống', 'Rises to 100 °C, holds flat, then cools steadily down'),
                q('Mâm nhiệt vẫn đang cấp năng lượng khi nồi vừa cạn nước. Đáy nồi nguội đi hay nóng lên?', 'The heater still supplies energy right when the pot dries. Does the bottom cool or heat up?')]
            ],
            q('Ban đầu nước lạnh nóng dần lên tới khoảng 100 °C. Trong lúc sôi, nhiệt độ đứng gần 100 °C vì năng lượng dùng để hoá hơi. Khi hết nước lỏng, đáy nồi tăng nhanh vượt mức ngắt làm nút nhảy.',
              'Cool water first warms toward 100 °C. During boiling, temperature holds near 100 °C as heat vaporises water. Once liquid water runs out, the bottom climbs fast past the trip point.'),
            {
              svg: figP1,
              alt: q('Hệ trục toạ độ nhiệt độ theo thời gian có đường nét đứt ngang mức 100 °C và dấu hỏi lớn ở vùng đồ thị.',
                'Temperature-versus-time axes with a dashed horizontal line at 100 °C and a large question mark in the plot area.')
            }),
          mc('p8rc-p2', 'find-error',
            q('Giả sử bạn Khoa nói: “Trong nồi cơm cơ có đồng hồ hẹn giờ, nấu 2 lon hay 5 lon gạo thì cũng đúng 20 phút là nút nhảy.” Khoa nhầm ở đâu?',
              'Suppose Khoa says: “A basic rice cooker has a timer, so cooking 2 cups or 5 cups of rice always clicks off at exactly 20 min.” Where is Khoa wrong?'),
            [
              [q('Đồng hồ trong nồi cơ chỉ đếm tới đúng 10 phút rồi luôn tự ngắt', 'The timer in a basic cooker only counts 10 min before tripping'),
                q('Nồi cơm cơ loại một nút gạt có lắp đồng hồ đếm phút bên trong không?', 'Does a single-lever mechanical rice cooker have a minute timer inside at all?')],
              [q('Nấu 5 lon gạo nhanh cạn nước hơn 2 lon nên nút sẽ nhảy sớm hơn', 'Cooking 5 cups boils dry faster than 2 cups, so it clicks sooner'),
                q('Nấu 5 lon gạo cần nhiều nước hơn 2 lon. Lượng nước nhiều hơn thì đun sôi và làm cạn lâu hơn hay nhanh hơn?', 'Five cups of rice need more water than 2 cups. Does more water take longer or less time to boil dry?')],
              [q('Nồi cơ tự ngắt nhờ hơi nước đẩy lên, không cần biết còn nước hay không', 'A basic cooker trips from steam pushing up, regardless of water left'),
                q('Khi nước đang sôi mạnh, hơi bốc lên rất nhiều nhưng nút có nhảy ngay lúc đó không?', 'While water boils hard, lots of steam rises, yet does the switch click right then?')],
              [q('Nồi cơ ngắt theo nhiệt độ đáy khi cạn, nên 5 lon gạo sẽ lâu nhảy hơn', 'It trips on bottom temperature when dry, so 5 cups take longer'),
                q('Nhiều gạo và nước hơn thì cần thêm thời gian để nước cạn hết và đáy nồi nóng vượt mức ngắt.', 'More rice and water take longer to dry out before the pot bottom climbs past the trip temperature.'), true]
            ],
            q('Nồi cơm cơ không có đồng hồ đếm phút; nó tự ngắt nhờ miếng hợp kim nhận ra đáy nồi vượt mức nhiệt độ khi cạn nước. Nấu 5 lon gạo kèm nhiều nước hơn nên mất nhiều thời gian hơn 2 lon.',
              'A basic rice cooker has no timer; its alloy trips when the dry pot bottom exceeds the set temperature. Five cups of rice with more water take longer to boil dry than 2 cups.'),
            {
              svg: figP2,
              alt: q('Hai nồi cơm điện đặt cạnh nhau: nồi trái nấu 2 lon gạo, nồi phải nấu 5 lon gạo, ở giữa có dấu hỏi xem cả hai có cùng đúng 20 phút không.',
                'Two rice cookers side by side: 2 cups of rice on the left and 5 cups on the right, with a question mark asking if both take exactly 20 min.')
            }),
          mc('p8rc-p3', 'what-if',
            q('Giả sử dùng nồi cơm điện cơ để nấu cháo thật loãng, trong nồi lúc nào cũng còn rất nhiều nước. Chiếc nút gạt sẽ thế nào?',
              'Suppose you use a basic mechanical rice cooker to make very watery porridge, so plenty of liquid water always stays in the pot. What happens to the switch?'),
            [
              [q('Chưa nhảy chừng nào đáy còn nước sôi, nên cần người trông kẻo trào', 'Stays down while boiling water lasts, so keep watch against boil-over'),
                q('Còn nhiều nước sôi ở đáy thì nhiệt độ giữ quanh 100 °C, chưa đạt mức ngắt của hợp kim.', 'With boiling water on the bottom, temperature holds near 100 °C, below the alloy’s trip point.'), true],
              [q('Tự nhảy sang Giữ ấm ngay khi cháo vừa bắt đầu sôi bùng lên một lúc', 'Clicks to Keep Warm soon after the porridge starts boiling hard'),
                q('Khi nước vừa sôi ở 100 °C, đáy nồi đã nóng vượt mức mất từ tính của miếng hợp kim chưa?', 'When water boils at 100 °C, has the bottom passed the temperature where the alloy loses magnetism?')],
              [q('Nhảy sớm hơn khi nấu cơm bình thường vì nước loãng truyền nhiệt nhanh', 'Clicks sooner than normal rice because thin water heats up quickly'),
                q('Nước sôi lâu hơn hay nhanh cạn hơn khi trong nồi có rất nhiều nước?', 'With lots of liquid water inside, does the bottom dry out sooner or stay wet much longer?')],
              [q('Bị kẹt hẳn ở nấc Giữ ấm và không thể gạt xuống để đun sôi cháo được', 'Stays jammed on Keep Warm and cannot be pressed down to boil porridge'),
                q('Lúc nồi còn nguội, miếng hợp kim có bị nam châm hút bình thường để gạt xuống nấc Nấu không?', 'While the cooker is cool, does the magnet still hold the alloy normally so the lever latches?')]
            ],
            q('Chừng nào đáy nồi còn nước sôi, nhiệt độ vẫn đứng quanh 100 °C, chưa vượt mức mất từ tính của hợp kim nên nút chưa nhảy. Vì vậy nấu cháo loãng bằng nồi cơ phải có người lớn trông kẻo sôi trào.',
              'As long as boiling water covers the bottom, temperature stays near 100 °C, below the alloy’s trip temperature, so the switch stays down. An adult must watch watery porridge so it does not boil over.'),
            {
              svg: figP3,
              alt: q('Lòng nồi cơm điện chứa rất nhiều nước cháo loãng đang sôi sủi bọt và bốc hơi mạnh, bên phải có dấu hỏi lớn.',
                'A cutaway rice cooker filled high with boiling watery porridge and strong steam, beside a large question mark.')
            }),
          {
            id: 'p8rc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử lúc nước đang sôi, mâm nhiệt cấp vào nước 690 J mỗi giây. Còn 120 g nước cần bay hơi, mỗi gam cần 2 300 J để thành hơi. Bao nhiêu giây thì cạn?',
              'Suppose while boiling, the heater sends 690 J per second into the water. 120 g of water remain, and each gram needs 2,300 J to become steam. How many seconds until dry?'),
            figure: {
              svg: figP4,
              alt: q('Lòng nồi nước đang sôi với số liệu giả sử: còn 120 g nước, mỗi gam cần 2 300 J, mâm nhiệt cấp 690 J mỗi giây, hỏi bao nhiêu giây thì cạn.',
                'Boiling pot with assumed data: 120 g left, 2,300 J/g needed, heater supplies 690 J/s, asking how many seconds until dry.')
            },
            answer: 400, tolerance: 0.5, unit: q('giây', 's'),
            commonErrors: [
              { value: 276000, feedback: q('276 000 J mới là tổng năng lượng để hoá hơi 120 g nước. Con nhớ chia cho năng lượng cấp mỗi giây nhé.', '276,000 J is only the total energy to vaporise 120 g of water. Divide by the energy supplied each second.') },
              { value: 36, feedback: q('Con đã nhân 120 với 690 rồi chia cho 2 300. Con tính tổng năng lượng cần cho 120 g nước trước nhé.', 'You multiplied 120 by 690 and divided by 2,300. Find the total energy needed for 120 g of water first.') },
              { value: 82800, feedback: q('Con lấy 690 nhân với 120 rồi. 690 J là năng lượng mỗi giây, không phải năng lượng cho mỗi gam nước.', 'You multiplied 690 by 120. 690 J is the energy per second, not the energy needed per gram of water.') }
            ],
            wrongFeedback: q('Con tìm tổng năng lượng cần để hoá hơi hết lượng nước trước, rồi xem mỗi giây mâm nhiệt cấp được bao nhiêu.', 'First find the total energy needed to turn all that water into steam, then see how much the heater supplies each second.'),
            hint: q('Mỗi gam cần 2 300 J, vậy 120 g cần tổng bao nhiêu jun? Rồi mất mấy giây nếu mỗi giây cấp 690 J?', 'Each gram takes 2,300 J, so how many joules do 120 g take? How many seconds at 690 J per second?'),
            explain: q('Tổng năng lượng để biến 120 g nước thành hơi là 120 × 2 300 = 276 000 J. Mỗi giây mâm nhiệt cấp 690 J nên thời gian để cạn nước là 276 000 : 690 = 400 giây.',
              'Total energy to turn 120 g of water into steam is 120 × 2,300 = 276,000 J. At 690 J per second, it takes 276,000 / 690 = 400 s to boil dry.')
          },
          {
            id: 'p8rc-p5', type: 'order', kind: 'explain',
            prompt: q('Xếp năm sự việc xảy ra trong một lần nấu cơm bằng nồi cơ theo đúng thứ tự.',
              'Put these five events during one rice-cooking cycle in a basic cooker in the order they happen.'),
            figure: {
              svg: figP5,
              alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên theo hàng ngang.',
                'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows in a row.')
            },
            items: [
              { text: q('Gạt nút xuống nấc Nấu, nam châm dính vào miếng hợp kim', 'Press the lever to Cook so the magnet sticks to the alloy') },
              { text: q('Mâm nhiệt làm nước trong nồi nóng dần lên tới khi sôi', 'The heating plate warms the water in the pot until it boils') },
              { text: q('Gạo hút nước, phần dư bay thành hơi nên đáy nồi cạn nước', 'Rice absorbs water and the rest boils off, leaving the bottom dry') },
              { text: q('Đáy lòng nồi và nút tròn nóng vọt vượt quá 100 °C', 'The pot bottom and centre button heat rapidly past 100 °C') },
              { text: q('Hợp kim mất từ tính, lò xo kéo công tắc sang Giữ ấm', 'The alloy loses magnetism and the spring pulls the switch to Keep Warm') }
            ],
            wrongFeedback: q('Con lần theo chuỗi nhân quả từ lúc gạt nút, nước nóng và sôi, cạn nước, đáy nóng vọt tới khi công tắc bật lên.', 'Follow the chain from latching the lever, heating and boiling, drying out, temperature jump, to the switch flipping.'),
            hint: q('Đáy nồi có nóng vọt vượt 100 °C được khi nước lỏng vẫn còn đang sôi trong nồi không?', 'Can the pot bottom shoot past 100 °C while liquid water is still boiling inside?'),
            explain: q('Khi gạt nút, nam châm giữ công tắc đóng để mâm nhiệt đun nước tới sôi. Gạo hút nước và hơi bay đi cho tới khi đáy cạn, nhiệt độ mới vọt quá 100 °C làm hợp kim mất từ tính và lò xo bật công tắc sang Giữ ấm.',
              'Latching the lever closes the switch so the plate heats water to a boil. Rice absorbs water and steam leaves until the bottom dries, shooting past 100 °C so the alloy loses magnetism and the spring trips it to Keep Warm.')
          },
          mc('p8rc-p6', 'real-world',
            q('Bảng bốn miếng hợp kim (giả sử) ghi mức mất từ tính và khi nguội có bị hút lại không. Chọn miếng nào lắp cho nồi cơm dùng hằng ngày?',
              'The table lists four alloys (assumed): loss-of-magnetism temperature and whether a magnet attracts them again when cool. Which alloy fits a daily rice cooker?'),
            [
              [q('Miếng A vì ngắt sớm ở mức thấp cho thật an toàn', 'Alloy A because tripping at a lower temperature feels safer'),
                q('Nước sôi quanh 100 °C. Nếu 92 °C đã ngắt thì nồi đã kịp đun sôi nước để chín gạo chưa?', 'Water boils near 100 °C. If it trips at 92 °C, has the water even boiled to cook the rice?')],
              [q('Miếng B vì ngắt ngay trên 100 °C và dùng lại được', 'Alloy B because it trips just above 100 °C and works again'),
                q('Mức 104 °C vừa đủ vượt 100 °C khi cạn nước, và nguội đi lại bị hút nên dùng hằng ngày được.', '104 °C sits just past 100 °C once dry, and regaining magnetism on cooling lets it run daily.'), true],
              [q('Miếng C vì đúng mức 104 °C nên nấu cơm vừa chín tới', 'Alloy C because 104 °C is the right level for cooking rice'),
                q('Con xem cột thứ hai của miếng C: nguội đi nó có bị nam châm hút lại cho lần nấu hôm sau không?', 'Check column two for alloy C: once cool, will the magnet attract it again tomorrow?')],
              [q('Miếng D vì chịu nóng giỏi tới 210 °C nên rất bền bỉ', 'Alloy D because standing up to 210 °C makes it very durable'),
                q('Đợi đáy nồi nóng tới 210 °C mới ngắt thì cơm trong nồi lúc đó đã bị sao rồi?', 'If the pot bottom must reach 210 °C before tripping, what has already happened to the rice?')]
            ],
            q('Nồi cơm dùng hằng ngày cần ngắt ngay khi đáy nồi vượt 100 °C và phải dùng lại được nhiều lần. Miếng A (92 °C) ngắt trước khi sôi; miếng C chỉ dùng một lần; miếng D (210 °C) để cơm cháy mới ngắt. Chỉ miếng B đạt yêu cầu.',
              'A daily rice cooker must trip just past 100 °C and reset each time. Alloy A (92 °C) trips before boiling; C works only once; D (210 °C) lets rice burn badly. Only alloy B fits.'),
            {
              svg: figP6,
              alt: q('Bảng 4 miếng hợp kim giả sử gồm mức mất từ tính (°C) và nguội đi có bị hút lại không: A 92 có; B 104 có; C 104 không; D 210 có.',
                'Table of 4 assumed alloys with trip temperature (°C) and whether it resets when cool: A 92 yes; B 104 yes; C 104 no; D 210 yes.')
            })
        ]
      },
      apply: {
        intro: q('Ba tình huống ngoài đời về cơ chế tự ngắt và cách dùng đồ điện đun nấu an toàn. Các tình huống đều là giả sử.',
          'Three real-world situations about automatic cut-offs and safe kitchen appliance use. The situations are made up.'),
        questions: [
          mc('p8rc-a1', 'real-world',
            q('Giả sử một ấm điện tự ngắt nhờ hơi nước nóng đi theo khe ở nắp tới công tắc cạnh tay cầm. Hôm nay quên đậy nắp, nước sôi mãi mà ấm không ngắt. Vì sao?',
              'Suppose an electric kettle switches off when hot steam flows through a lid vent to a switch by the handle. Today the lid was left open, and it keeps boiling without shutting off. Why?'),
            [
              [q('Mở nắp làm nước sôi ở nhiệt độ thấp hơn nên chưa bao giờ đủ nóng', 'An open lid lowers the boiling point so water never gets hot enough'),
                q('Nắp ấm điện có khoá kín như nồi áp suất đâu; mở nắp hay đậy nắp, nước vẫn sôi quanh 100 °C.', 'A kettle lid does not seal like a pressure cooker; open or closed, water still boils near 100 °C.')],
              [q('Không đậy nắp nên dòng điện chạy mạnh hơn làm kẹt hẳn công tắc', 'Leaving the lid open sends a bigger current that jams the switch'),
                q('Nắp ấm bằng nhựa không nối vào mạch điện. Mở nắp có làm đổi dòng điện trong dây đốt không?', 'The plastic lid is not part of the circuit. Does opening it change the current in the heater?')],
              [q('Nước trong ấm chưa sôi đủ lâu để bộ phận hẹn giờ kịp đếm hết phút', 'The water has not boiled long enough for the timer to finish counting'),
                q('Đề bài nói công tắc của ấm nhận biết dấu hiệu gì: số phút hay hơi nước nóng dẫn tới?', 'What does the prompt say trips this kettle’s switch: minutes counted, or hot steam guided to it?')],
              [q('Hơi nước bay thẳng ra ngoài nên công tắc không nóng tới mức ngắt', 'Steam escapes straight into the air so the switch never heats up'),
                q('Không có nắp hướng hơi qua khe, hơi nóng tản hết ra ngoài nên công tắc không đủ nóng để bật.', 'Without the lid guiding steam through the vent, it disperses so the switch never reaches trip temperature.'), true]
            ],
            q('Chiếc nắp đậy có nhiệm vụ gom và dẫn hơi nước nóng đi qua khe xuống làm nóng công tắc cạnh tay cầm. Khi quên đậy nắp, hơi bay thẳng lên không khí nên công tắc không nóng tới mức ngắt.',
              'The closed lid collects and directs hot steam through the vent to heat the switch by the handle. With the lid open, steam rises straight into the air so the switch never heats enough to trip.'),
            {
              svg: figA1,
              alt: q('Ấm điện đang sôi với nắp bật mở hẳn, hơi nước bay thẳng lên trên không đi vào công tắc cạnh tay cầm, bên phải có dấu hỏi.',
                'A boiling electric kettle with its lid wide open so steam rises straight up away from the handle switch, beside a question mark.')
            }),
          mc('p8rc-a2', 'real-world',
            q('Giả sử nút nồi cơm đã bật sang Giữ ấm, nhưng bạn muốn có cơm cháy giòn nên định chèn chiếc đũa giữ nút ở nấc Nấu. Con chọn cách nào?',
              'Suppose the rice cooker just clicked to Keep Warm, and your friend wants crispy rice by wedging a chopstick to hold the lever on Cook. What should you do?'),
            [
              [q('Chèn chiếc đũa lại nhưng đứng canh đúng 5 phút rồi rút đũa ra', 'Wedge the chopstick in, but watch closely for 5 min then pull it'),
                q('Khi đáy nồi đã cạn nước, ép mâm nhiệt chạy thêm có thể làm nhiệt độ vọt quá cao, hỏng nồi hay cháy.', 'With the pot dry, forcing the heater on can overheat the cooker, damaging it or risking a fire.')],
              [q('Chèn bằng đũa gỗ khô vì gỗ không dẫn điện nên vẫn đảm bảo an toàn', 'Use a dry wooden chopstick since wood does not conduct electricity'),
                q('Nguy hiểm ở đây không chỉ là điện giật: giữ công tắc không cho ngắt làm đáy nồi quá nóng, dễ cháy.', 'Shock is not the only hazard: blocking the cut-off lets the dry pot overheat and can start a fire.')],
              [q('Không chèn, để nồi tự ngắt; nhờ người lớn làm cơm cháy bằng chảo', 'Do not wedge it; let it click off and ask an adult to use a pan'),
                q('Để nồi tự ngắt giúp tránh quá nhiệt và cháy hỏng; muốn ăn cơm cháy thì nhờ người lớn làm bằng chảo.', 'Letting the cooker stay off avoids overheating and fire; ask an adult to make crispy rice in a pan.'), true],
              [q('Bấm giữ cần gạt bằng tay một lát thay vì dùng chiếc đũa chèn vào', 'Hold the switch lever down by hand instead of using a chopstick'),
                q('Dùng tay hay dùng đũa đều ép mâm nhiệt chạy tiếp khi nồi đã cạn, vừa dễ bỏng vừa gây quá nhiệt.', 'Hand or chopstick both force the dry heater to stay on, risking burns and dangerous overheating.')]
            ],
            q('Nút tự ngắt bảo vệ nồi cơm khỏi quá nhiệt khi đã cạn nước. Không bao giờ chèn hay giữ nút ở nấc Nấu để tránh cháy hỏng; nếu muốn ăn cơm cháy giòn, hãy nhờ người lớn làm bằng chảo.',
              'The automatic cut-off protects the dry cooker from overheating. Never wedge or hold the lever on Cook; if you want crispy rice, ask an adult to make it safely in a pan.'),
            {
              svg: figA2,
              alt: q('Nồi cơm điện đã bật nút lên nấc Giữ ấm, bên cạnh có chiếc đũa hướng vào cần gạt và dấu hỏi có nên chèn đũa không.',
                'A rice cooker switched to Keep Warm with a chopstick hovering beside the lever and a question mark asking whether to wedge it.')
            }),
          {
            id: 'p8rc-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con nói: “Nước trong nồi sôi càng lâu thì càng nóng hơn 100 °C, nên tới lúc nước đủ nóng thì nồi nhảy nút.” Con trả lời bạn thế nào?',
              'Your friend says: “The longer water boils in the pot, the hotter past 100 °C it gets, so when the water is hot enough the switch clicks.” How do you reply?'),
            figure: {
              svg: figA3,
              alt: q('Lòng nồi cơm có nước đang sôi, bên cạnh có nhiệt kế và dấu hỏi lớn hỏi sôi lâu hơn thì có nóng hơn không.',
                'A cutaway rice cooker with boiling water, a thermometer beside it, and a question mark asking if boiling longer makes it hotter.')
            },
            points: [
              q('Khi nước đang sôi, nhiệt độ nước giữ quanh 100 °C chứ không tăng thêm dù sôi lâu.', 'While boiling, water stays near 100 °C instead of getting hotter over time.'),
              q('Năng lượng mâm nhiệt cấp lúc đó dùng để biến nước lỏng thành hơi nước bay lên.', 'Heater energy during boiling goes into turning liquid water into steam.'),
              q('Chỉ khi cạn nước lỏng, đáy nồi mới nóng vọt làm hợp kim mất từ tính và nhảy nút.', 'Only once dry does the bottom jump in temperature so the alloy trips the switch.')
            ],
            model: q('Không phải đâu cậu ơi. Lúc đang sôi, năng lượng cấp vào dùng để hoá hơi nên nước cứ đứng quanh 100 °C, sôi lâu mấy cũng không nóng thêm. Chỉ khi cạn hết nước lỏng, đáy nồi mới nóng vọt lên làm hợp kim mất từ tính và nút bật sang Giữ ấm.',
              'Not quite! While water boils, the heater’s energy turns liquid into steam, so water stays near 100 °C no matter how long it boils. Only once the liquid is gone does the pot bottom jump in temperature, making the alloy lose magnetism and trip.'),
            explain: q('Khi sôi ở nồi không khoá kín áp suất, nước giữ quanh 100 °C vì năng lượng nhiệt dùng để hoá hơi. Nút chỉ bật khi nước lỏng đã cạn khiến đáy nồi nóng vượt mức mất từ tính của miếng hợp kim.',
              'In an unpressurised rice cooker, boiling water stays near 100 °C because thermal energy goes into vaporisation. The switch trips only after liquid water runs out and the bottom passes the alloy’s demagnetising temperature.')
          }
        ],
        mission: q('Cùng người lớn nấu cơm như mọi ngày (chỉ quan sát và ghi chép, không chạm vào nắp nóng hay phích điện). Con ghi giờ gạt nút xuống, giờ hơi bắt đầu bốc mạnh ở nắp và giờ nút bật “tách”. Hôm khác nhà nấu nhiều gạo và nước hơn, con ghi lại ba mốc giờ ấy rồi viết một câu: vì sao hai lần nấu không dài bằng nhau?',
          'With an adult cooking rice as usual (only watch and take notes—never touch the hot lid or plug), note the time the lever is pressed, when steam starts jetting strongly, and when the switch clicks. On another day with more rice and water, record those three times again and write one sentence explaining why the two batches did not take the same time.')
      },
      review: {
        cards: [
          {
            id: 'p8rc-r1',
            front: q('Trong lúc nước trong nồi cơm đang sôi, vì sao nhiệt độ đáy nồi đứng quanh 100 °C dù mâm nhiệt vẫn cấp nhiệt?', 'While water boils in a rice cooker, why does the pot bottom stay near 100 °C even as the plate keeps heating?'),
            back: q('Vì năng lượng nhiệt mâm nhiệt cấp vào dùng để biến nước lỏng thành hơi bay lên, nên nước không nóng thêm và đáy nồi còn chạm nước cũng giữ quanh 100 °C.', 'The thermal energy supplied by the plate goes into turning liquid water into steam, so the water gets no hotter and the bottom touching it holds near 100 °C.')
          },
          {
            id: 'p8rc-r2',
            front: q('Điều gì xảy ra với nhiệt độ đáy lòng nồi ngay khi nước lỏng vừa cạn hết?', 'What happens to the inner pot’s bottom temperature as soon as all liquid water is gone?'),
            back: q('Không còn nước lỏng để hoá hơi nữa nên năng lượng từ mâm nhiệt làm đáy lòng nồi nóng vọt lên trên 100 °C.', 'With no liquid water left to vaporise, heat from the plate makes the inner pot bottom jump rapidly above 100 °C.')
          },
          {
            id: 'p8rc-r3',
            front: q('Nút tròn giữa mâm nhiệt bật công tắc sang Giữ ấm bằng cách nào, và vì sao dùng lại được nhiều lần?', 'How does the centre button trip the switch to Keep Warm, and why can it be reused every day?'),
            back: q('Dưới khoảng 103 °C, nam châm hút miếng hợp kim giữ công tắc ở nấc Nấu. Quá mức đó, hợp kim mất từ tính nên lò xo kéo nam châm rời ra. Nguội đi, hợp kim lại bị hút như cũ.', 'Below about 103 °C a magnet holds the alloy in Cook mode. Past that temperature it loses magnetism so a spring pulls the magnet free. Once cool, it attracts again.')
          },
          {
            id: 'p8rc-r4',
            front: q('Vì sao đáy ngoài lòng nồi phải khô, sạch và đặt áp sát lên mâm nhiệt trước khi nấu?', 'Why must the outer pot bottom be dry, clean and set flush on the heating plate before cooking?'),
            back: q('Để mâm nhiệt truyền nhiệt tốt, nút tròn áp sát nên đo đúng nhiệt độ đáy (tránh vướng hạt gạo làm nhảy trễ và cháy đáy) và giữ an toàn điện.', 'So the plate conducts heat evenly, the centre button reads the true bottom temperature (avoiding stuck grains that delay switching and scorch rice), and electrical parts stay dry.')
          },
          {
            id: 'p8rc-r5',
            front: q('Cần nhớ những quy tắc an toàn nào khi dùng nồi cơm điện cơ ở nhà?', 'What safety rules should you follow with a mechanical rice cooker at home?'),
            back: q('Tránh hơi nóng từ nắp và lòng nồi nóng; rút phích và chờ nguội mới lau; tay ướt không cắm điện; không chèn giữ nút ở nấc Nấu; không tự tháo nồi.', 'Watch out for hot steam and the hot inner pot; unplug and let cool before wiping; never plug in with wet hands; never wedge the lever on Cook; never open the cooker.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
