/* Lesson: p8-window-fog — Kính xe mờ trắng ngày mưa: lớp mờ đó ở đâu ra? /
 * Car windows turn white on rainy days: where does the mist come from?:
 * trong không khí luôn có hơi nước (thể khí, mắt không thấy); hơi thở người trong xe cho thêm hơi
 * nước ấm; mưa làm tấm kính lạnh đi, nhiệt truyền qua kính ra ngoài khiến mặt trong kính cũng lạnh;
 * không khí ẩm chạm mặt kính lạnh truyền nhiệt cho kính và nguội đi, một phần hơi nước ngưng tụ
 * thành vô số giọt nước nhỏ bám lên kính; mỗi giọt làm ánh sáng đi lệch hướng nên nhìn thấy trắng
 * mờ; nút thổi kính làm kính ấm lên để giọt nước bay hơi lại; số thật có nguồn: Kwak và Kim (2007)
 * đo 1 người ngồi xe đóng kín 8 phút làm độ ẩm tăng từ 55% lên 67%; Yang, Huang, Zhao (2020) tính
 * toán bằng máy tính thấy thổi gió nóng và khô khoảng 200 giây lớp nước mỏng nhất (bài mở rộng phần
 * Năng lượng nhiệt và Truyền nhiệt, KHTN 8).
 *
 * Kĩ năng đo:
 * - p8-ki-why: p8ki-c1 p8ki-p1 p8ki-p2 p8ki-p3 p8ki-a1
 * - p8-ki-act: p8ki-c2 p8ki-p4 p8ki-p5 p8ki-p6 p8ki-a2 p8ki-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Kwak và Kim 2007, tạp chí ở Hàn Quốc,
 *   https://koreascience.or.kr/article/ArticleFullRecord.jsp?cn=KSHHDL_2007_v17n1_109 [đọc tóm tắt]:
 *   một người thở 8 phút làm độ ẩm trong xe tăng từ 55% lên 67%; kính mờ vì không khí ẩm chạm mặt
 *   kính lạnh hơn; máy lạnh làm hơi nước đọng trong máy nên gió khô, tan mờ tốt hơn gió nóng không
 *   qua máy lạnh.
 * - Yang, Huang, Zhao 2020, Applied Thermal Engineering,
 *   https://yueyang.ai/papers/defog.pdf [trích]:
 *   mô phỏng trên máy tính trong buồng lái xe tải; thổi gió nóng và khô khoảng 200 giây lớp nước
 *   mỏng nhất.
 * - AAA, https://magazine.northeast.aaa.com/daily/life/cars-trucks/ultimate-guide-defog-windows-car/ [trích]:
 *   hơi thở và quần áo ẩm làm kính mờ; tắt chế độ lấy gió trong; thảm sàn ướt cũng làm mờ kính.
 * - Phú Gia Auto, https://www.youtube.com/watch?v=LAyTWeyqSp8 [đọc gần trọn lời thoại, tiếng Việt]:
 *   bấm nút thổi kính trước, lấy gió ngoài, bật AC để gió khô hơn.
 * - Stuff Explained, https://www.youtube.com/watch?v=NFeNcrsWnKM [đọc trọn lời thoại, tiếng Anh]:
 *   hai tấm kính, tấm lạnh thì mờ; lau chỉ đỡ tạm; có nhắc mờ mặt ngoài.
 *
 * Quy ước số liệu: bài toán 4 người trong 30 phút ở p8ki-p4, bảng bốn cách chỉnh gió A–D ở p8ki-p6
 * (40 tới 200 giây, 25 tới 38 độ C), các tình huống c1, c2, p1, p2, p3, a1, a2 và chiếc xe mẫu mờ
 * sau 10 phút ở trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', ORANGE = '#ea580c', SLATE = '#64748b',
    SKY = '#f1f5f9', CABIN = '#fefce8', OUT = '#cbd5e1', GLASS = '#e0f2fe', DROP = '#2563eb';

  function path(d, stroke, w, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2) + '"' + (extra || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') +
      ' fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') +
      (extra || '') + '/>';
  }
  function dot(cx, cy, r, fill, stroke, sw, extra) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || INK) + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '"' : '') +
      (extra || '') + '/>';
  }

  function glassScene(x, y, w, h, opt) {
    opt = opt || {};
    var gx = x + Math.round(w * 0.56);
    var gw = 12;
    var leftFill = opt.neutral ? '#f8fafc' : CABIN;
    var rightFill = opt.neutral ? '#e2e8f0' : OUT;
    var glassFill = opt.neutral ? '#ffffff' : GLASS;
    var s = rect(x, y, gx - x, h, leftFill, 'none', 0, 4) +
      rect(gx + gw, y, x + w - (gx + gw), h, rightFill, 'none', 0, 4) +
      rect(gx, y, gw, h, glassFill, SLATE, 1.8, 1);
    if (!opt.noRain) {
      var rc = opt.neutral ? SLATE : SURF;
      s += path('M' + (gx + 26) + ',' + (y + 14) + ' L' + (gx + 18) + ',' + (y + 34) +
        ' M' + (gx + 46) + ',' + (y + 30) + ' L' + (gx + 38) + ',' + (y + 50) +
        ' M' + (gx + 30) + ',' + (y + 62) + ' L' + (gx + 22) + ',' + (y + 82), rc, 2, ' stroke-linecap="round"');
    }
    if (opt.vapor) {
      var vPts = [[0.14, 0.24], [0.34, 0.34], [0.20, 0.56], [0.40, 0.66], [0.16, 0.80], [0.38, 0.20]];
      for (var i = 0; i < Math.min(opt.vapor, vPts.length); i++) {
        s += dot(x + w * vPts[i][0], y + h * vPts[i][1], 5.5, 'none', SLATE, 1.6, ' stroke-dasharray="3 2"');
      }
    }
    if (opt.drops) {
      var dc = opt.neutral ? SLATE : DROP;
      for (var d = 0; d < opt.drops; d++) {
        s += dot(gx - 3.5, y + 18 + d * 17, 3.6, dc);
      }
    }
    if (opt.heatOut) {
      s += S.arrow(gx - 34, y + h * 0.5, gx + gw + 22, y + h * 0.5, RED, 4);
    }
    if (opt.warmAir) {
      s += S.arrow(gx - 28, y + h - 14, gx - 10, y + 22, RED, 3.5);
    }
    s += rect(x, y, w, h, 'none', LINE, 2, 8);
    return s;
  }

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (phút|giây|giờ|ngày|tuần|người|lần|câu|g|độ)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (min|s|sec|h|days?|weeks?|people|times|cases?|g|°C)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure ---------- */
  var figHook = card(
    glassScene(18, 22, 222, 136, { vapor: 4, drops: 5 }) +
    rect(256, 36, 126, 108, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(319, 104, '?', RED, 40) +
    lab(129, 202, 'trong xe | mưa', 'cabin | rain', BLUE) +
    lab(319, 202, 'ở đâu ra?', 'from where?', RED),
    238
  );

  /* ---------- learning part 1 ---------- */
  var figVaporCool = card(
    glassScene(24, 20, 352, 146, { vapor: 5, heatOut: true }) +
    lab(108, 210, 'hơi nước ấm', 'warm vapour', AMBER) +
    lab(292, 210, 'nhiệt thoát', 'heat leaves', RED),
    250
  );

  var figCondense = card(
    glassScene(24, 20, 352, 146, { vapor: 3, drops: 6 }) +
    lab(108, 210, 'kính lạnh', 'cold glass', BLUE) +
    lab(292, 210, 'ngưng tụ', 'condenses', SURF),
    250
  );

  var figLightBent = card(
    rect(16, 20, 168, 148, SKY, LINE, 2, 10) +
    rect(96, 34, 12, 120, GLASS, SLATE, 1.6, 1) +
    dot(92, 62, 4, DROP) + dot(92, 92, 4, DROP) + dot(92, 122, 4, DROP) +
    path('M34,92 L90,92 L152,58 M90,92 L156,120 M90,92 L158,92', AMBER, 2.4) +
    path('M200,14 V172', '#cbd5e1', 2) +
    rect(216, 20, 168, 148, SKY, LINE, 2, 10) +
    glassScene(230, 34, 140, 120, { warmAir: true, drops: 2 }) +
    lab(100, 210, 'ánh sáng lệch', 'light bends', AMBER) +
    lab(300, 210, 'thổi gió ấm', 'warm air', RED),
    250
  );

  /* ---------- learning part 2: figRealNum (exact 208 layout) ---------- */
  var figRealNum = card(
    lab(200, 34, 'Số đo và mô phỏng có nguồn', 'Sourced data & model', BLUE) +
    rect(14, 62, 372, 58, '#e0f2fe', SURF, 2, 10) +
    lab(200, 86, '1 người 8 phút: 55% → 67%', '1 person, 8 min: 55% → 67%', INK) +
    rect(14, 132, 372, 58, '#fef3c7', AMBER, 2, 10) +
    lab(200, 154, 'Mô phỏng: ~200 s mỏng nhất', 'Model: ~200 s thinnest', INK),
    208
  );

  var figSafeRide = card(
    rect(16, 20, 168, 148, SKY, LINE, 2, 10) +
    rect(46, 56, 108, 66, '#e2e8f0', LINE, 2, 8) +
    dot(74, 126, 10, INK) + dot(126, 126, 10, INK) +
    path('M200,14 V172', '#cbd5e1', 2) +
    rect(216, 20, 168, 148, '#fef2f2', RED, 2, 10) +
    dot(300, 64, 14, INK) +
    path('M276,124 Q300,82 324,124', INK, 3) +
    path('M280,88 L322,124', RED, 4, ' stroke-linecap="round"') +
    lab(100, 210, 'tấp lề chỉnh', 'pull over', BLUE) +
    lab(300, 210, 'cài dây yên', 'stay belted', RED),
    250
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    glassScene(16, 18, 168, 108, { vapor: 3, drops: 4 }) +
    glassScene(216, 18, 168, 108, { warmAir: true, drops: 1 }) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'hơi gặp lạnh', 'vapour cools', BLUE) +
    lab(300, 168, 'giọt làm mờ', 'drops mist', SURF) +
    lab(100, 228, 'thổi bay hơi', 'air dries', AMBER) +
    lab(300, 228, 'ngồi yên xe', 'stay seated', RED),
    274
  );

  /* ---------- question figures (NEUTRAL, NO green option highlight, NO answers shown) ---------- */
  var figC1 = card(
    glassScene(16, 20, 214, 146, { vapor: 3, drops: 0 }) +
    rect(66, 62, 42, 26, '#ffffff', LINE, 1.8, 5) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'lau khô rồi sao mờ lại?', 'wiped dry: why fog again?', BLUE),
    246
  );

  var figC2 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    rect(46, 34, 54, 62, GLASS, SLATE, 2, 4) +
    rect(136, 34, 54, 62, GLASS, SLATE, 2, 4) +
    lab(73, 132, 'lạnh', 'cold', BLUE) +
    lab(163, 132, 'thường', 'room', SLATE) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'cách thử nào chắc nhất?', 'which test is best?', BLUE),
    246
  );

  /* figP1 (connect to p8-heat-transfer): neutral cabin vent below slanted glass + ? */
  var figP1 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    path('M64,132 L166,44', SLATE, 6, ' stroke-linecap="round"') +
    rect(50, 128, 56, 18, '#e2e8f0', LINE, 1.8, 4) +
    path('M78,124 L112,96', SLATE, 2.6, ' stroke-dasharray="5 4"') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'truyền nhiệt kiểu nào?', 'which heat transfer?', BLUE),
    246
  );

  var figP2 = card(
    glassScene(16, 20, 214, 146, { vapor: 3, drops: 4 }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bật máy lạnh có mờ hơn?', 'does AC fog it more?', RED),
    246
  );

  var figP3 = card(
    glassScene(16, 20, 214, 146, { noRain: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'trưa nóng: mờ mặt nào?', 'hot noon: which side?', BLUE),
    246
  );

  /* figP4 (numeric): 4 tiles + ? box, ZERO answer/errors (20, 60, 40, 5) */
  var figP4 = card(
    rect(8, 14, 186, 64, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(101, 38, '4 người', '4 people', BLUE) +
    rect(206, 14, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(299, 38, '0,5 g / phút', '0.5 g / min', AMBER) +
    rect(8, 88, 186, 64, '#f1f5f9', SLATE, 2, 10, ' class="p4-tile"') +
    lab(101, 112, '30 phút', '30 min', INK) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' class="p4-tile"') +
    lab(299, 112, 'đọng 1/3', '1/3 condenses', SLATE) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'bao nhiêu gam nước đọng?', 'how many grams condense?', RED),
    274
  );

  /* figP5 (order): ONLY five empty numbered boxes 1..5 */
  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  /* figP6 (table): 4 neutral white rows A-D, NO results shown */
  var figP6 = (function () {
    var rows = [
      ['A', '40', '38'],
      ['B', '200', '25'],
      ['C', '60', '25'],
      ['D', '150', '33']
    ];
    var s = lab(56, 28, 'Cách', 'Mode', INK) +
      lab(184, 28, 'Giây trong', 'Clear (s)', BLUE) +
      lab(320, 28, 'Trong xe', 'Cabin °C', RED) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#94a3b8', 1.4, 6, ' class="trow" data-way="' + r[0] + '" data-sec="' + r[1] + '" data-temp="' + r[2] + '"') +
        same(56, y0 + 37, r[0], INK) +
        same(184, y0 + 37, r[1] + ' s', INK) +
        same(320, y0 + 37, r[2] + ' °C', INK);
    });
    return card(s + lab(200, 340, 'chọn cách chỉnh nào?', 'which mode fits?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    rect(28, 46, 84, 60, GLASS, LINE, 1.8, 6) +
    rect(134, 46, 84, 60, '#e2e8f0', LINE, 1.8, 6) +
    lab(70, 134, 'trái', 'left', BLUE) +
    lab(176, 134, 'phải', 'right', SLATE) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'what cause, how to test?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    rect(30, 48, 80, 62, GLASS, LINE, 1.8, 4) +
    rect(136, 48, 80, 62, '#f8fafc', LINE, 1.8, 4) +
    rect(136, 66, 80, 44, GLASS, SLATE, 1.6, 2) +
    lab(70, 134, 'đóng', 'shut', SLATE) +
    lab(176, 134, 'hé', 'cracked', BLUE) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so đóng và hé sao?', 'how to compare fairly?', BLUE),
    246
  );

  /* figA3 (open): STRICTLY NEUTRAL monochrome diagram, NO answer leaked */
  var figA3 = card(
    glassScene(24, 24, 204, 138, { neutral: true, drops: 4 }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 198, 'con trả lời em thế nào?', 'what will you tell them?', INK),
    238
  );

  var altVapor = q('Cắt ngang tấm kính: bên trái trong xe có vòng nét đứt hơi nước ấm, mũi tên đỏ chỉ nhiệt truyền qua kính ra ngoài trời mưa.',
    'Glass cross-section: dashed warm vapour circles inside the cabin, red arrow showing heat leaving through glass into rain.');
  var altCondense = q('Hơi nước bên trong xe chạm mặt trong tấm kính lạnh chuyển thành các chấm tròn xanh giọt nước bám sát kính.',
    'Cabin vapour meeting the cold inner glass turns into solid blue water droplets clinging to the glass.');
  var altLight = q('Bên trái tia sáng gặp giọt nước trên kính bị lệch nhiều hướng; bên phải mũi tên đỏ chỉ luồng gió ấm thổi lên kính làm bớt giọt nước.',
    'Left: light rays bending off course at glass drops; right: warm air arrow blowing along glass to dry droplets.');
  var altSafe = q('Bên trái xe tấp vào lề để người lớn chỉnh nút; bên phải hình trẻ ngồi yên cài dây an toàn.',
    'Left: car pulled over for an adult to adjust vents; right: child sitting calmly with seatbelt on.');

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
    id: 'p8-window-fog',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Năng lượng nhiệt và Truyền nhiệt. Cửa đóng kín, lớp mờ trắng mặt trong kính xe từ đâu ra?',
      'An extension on Thermal Energy and Heat Transfer. With windows shut, where does the mist inside come from?'),
    terms: [
      q('năng lượng nhiệt', 'thermal energy'),
      q('truyền nhiệt', 'heat transfer'),
      q('dẫn nhiệt', 'conduction'),
      q('đối lưu', 'convection'),
      q('bức xạ nhiệt', 'thermal radiation'),
      q('nội năng', 'internal energy'),
      q('ngưng tụ', 'condensation'),
      q('bay hơi', 'evaporation'),
      q('hơi nước', 'water vapour'),
      q('phân tử', 'molecule')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Phú Gia Auto', verified: '2027-01-01', title: q('Người lái làm gì khi kính xe mờ', 'What a driver does when the glass fogs (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=LAyTWeyqSp8' },
      { kind: 'video', lang: 'en', source: 'Stuff Explained', verified: '2027-01-01', title: q('Vì sao kính xe mờ ở mặt trong (tiếng Anh)', 'Why does your windshield fog up on the inside?'), url: 'https://www.youtube.com/watch?v=NFeNcrsWnKM' }
    ],
    steps: {
      hook: {
        scenario: q('Chiều mưa to, cả nhà năm người ngồi trong xe đóng kín cửa về ngoại. Chạy một lúc thì kính trắng đục, con lấy ngón tay vẽ được cả mặt cười. Ba tấp xe vô lề, bấm nút thổi kính, lát sau kính trong lại.',
          'During a heavy downpour, five of you ride in a closed car to Grandma’s. Soon the glass turns cloudy white and you draw a smiley face with a finger. Dad pulls over, presses the defog button, and the glass clears.'),
        prompt: q('Cửa xe đóng kín, mưa không lọt vô, vậy lớp nước mờ bám mặt trong kính ở đâu ra?',
          'With doors shut and rain kept out, where does the misty water inside the glass come from?'),
        figure: { svg: figHook, alt: q('Cắt ngang tấm kính xe: trong xe có hơi nước, ngoài trời có mưa, mặt trong kính đọng giọt nước xanh kèm dấu hỏi.',
          'Car glass cross-section: cabin vapour, outside rain, blue drops on the inner glass beside a question mark.') },
        options: [
          { text: q('Hơi nước trong không khí xe gặp mặt kính lạnh nên ngưng tụ thành giọt', 'Water vapour in cabin air meets the cold glass and condenses into drops') },
          { text: q('Nước mưa lạnh ngoài trời thấm dần qua các khe siêu nhỏ của tấm kính vào trong', 'Cold rainwater outside seeps through tiny pores in the glass into the cabin') },
          { text: q('Khói bụi từ đường ngoài trời bay lọt qua kính rồi bám thành lớp trắng đục', 'Dust and exhaust from the wet road pass through the glass as a white coat') }
        ],
        answer: 0,
        reveal: q('Trong không khí luôn có hơi nước vô hình, và hơi thở của năm người trong xe thêm nhiều hơi nước ấm. Mưa làm kính lạnh đi; hơi nước chạm mặt kính lạnh thì nguội và ngưng tụ thành vô số giọt nước nhỏ.',
          'Air always holds invisible water vapour, and five people breathing add warm vapour. Rain chills the glass; vapour touches the cold inner glass, cools, and condenses into countless tiny drops.')
      },
      explore: {
        intro: q('Chiếc xe mẫu kính mờ sau 10 phút và sáu tình huống ở trò 1 đều là giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The 10-minute sample car and six cases in game 1 are supposed models. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'p8-window-fog/lab',
        tasks: [
          { id: 'p8ki-t1', auto: true, text: q('Mở Mờ mau hơn hay lâu hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does it fog faster or slower? Get 4 cases right on the first guess.') },
          { id: 'p8ki-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'p8ki-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những thay đổi nào làm kính lâu mờ hơn?', 'Answer for yourself, then tick: in game 1, which changes make the glass fog more slowly?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Lớp mờ trắng trên mặt trong kính hình thành thế nào?', 'How does the white mist form on the inside of the glass?'),
            items: [
              { svg: figVaporCool, alt: altVapor,
                text: q('Không khí luôn có **hơi nước** vô hình; hơi thở thêm ấm, mưa truyền nhiệt làm kính lạnh.', 'Air holds invisible **water vapour**; breath adds warmth while rain cools the glass.') },
              { svg: figCondense, alt: altCondense,
                text: q('Khí ẩm chạm mặt kính lạnh thì nguội; hơi nước chuyển thành giọt nhỏ bám kính (**ngưng tụ**).', 'Humid air cools on cold glass; vapour turns into tiny drops (**condensation**).') },
              { svg: figLightBent, alt: altLight,
                text: q('Giọt nhỏ làm ánh sáng lệch hướng nên thấy trắng mờ; gió ấm giúp giọt **bay hơi** lại.', 'Tiny drops bend light into white mist; warm air helps drops **evaporate**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nước mưa thấm qua kính vô trong? Không. Thuỷ tinh không cho nước thấm qua; nước đó vốn ở thể khí trong không khí xe.', 'Does rain seep through glass? No. Glass blocks liquid water; that water was already vapour in cabin air.') },
          {
            type: 'check',
            question: mc('p8ki-c1', 'explain',
              q('Giả sử xe đang đậu, người lớn lấy khăn khô lau sạch mặt trong kính, kính trong veo; 2 phút sau lại mờ y như cũ dù không ai mở cửa. Vì sao?',
                'Suppose the parked car’s inner glass is wiped crystal clear with a dry cloth, yet 2 min later it fogs right back with doors shut. Why?'),
              [
                [q('Khăn khô chỉ đẩy các giọt nước sang mép kính rồi hai phút sau nước chảy ngược lại', 'The dry cloth only pushed drops to the rim and they flowed back two minutes later'),
                  q('Kính vừa lau khô hẳn. Vậy nước mới trên kính lấy từ đâu trong xe?', 'The glass was wiped dry. So where in the car does the new water come from?')],
                [q('Lau chỉ lấy giọt đã đọng; kính vẫn lạnh, xe còn nhiều hơi nước nên lại ngưng tụ', 'Wiping removes old drops only; the glass stays cold and humid air condenses again'),
                  q('Khăn khô không làm kính ấm lên và không lấy hết hơi nước trong xe, nên hơi nước lại đọng tiếp.', 'Wiping neither warms the glass nor removes cabin vapour, so new drops keep condensing.'), true],
                [q('Lau mạnh tạo tĩnh điện trên mặt kính nên hút thêm bụi trắng trong xe bám vô', 'Wiping hard charges the glass with static that pulls white cabin dust onto it'),
                  q('Lớp mờ trên kính có phải bụi khô không, hay khi sờ vào thấy ướt như giọt nước?', 'Is window mist dry dust, or does it feel wet like tiny water drops?')],
                [q('Vì cửa đóng kín nên nước mưa bên ngoài lại thấm xuyên qua tấm kính một lần nữa', 'Because the doors stayed shut, rainwater outside seeped right through the glass again'),
                  q('Thuỷ tinh nguyên vẹn có cho nước mưa lỏng thấm xuyên qua mặt trong không?', 'Can liquid rainwater pass straight through solid glass?')]
              ],
              q('Lau bằng khăn khô chỉ lấy đi lớp giọt nước đã đọng sẵn. Tấm kính vẫn còn lạnh và không khí trong xe vẫn đầy hơi nước, nên hai phút sau hơi nước lại tiếp tục ngưng tụ.',
                'Wiping removes only the droplets already there. Because the glass stays cold and cabin air stays full of vapour, fresh droplets condense again within two minutes.'),
              { svg: figC1, alt: q('Cắt ngang tấm kính xe vừa lau sạch bên cạnh chiếc khăn khô, bên phải là khung dấu hỏi.', 'Cross-section of freshly wiped glass beside a dry cloth, next to a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Số đo thật, mô phỏng và an toàn khi ngồi trên xe', 'Real measurements, simulation, and car safety'),
            items: [
              { svg: figRealNum, alt: q('Hai khung số liệu: thí nghiệm 2007 một người ngồi 8 phút độ ẩm từ 55 lên 67 phần trăm; mô phỏng máy tính 2020 thổi gió nóng khô khoảng 200 giây lớp nước mỏng nhất.', 'Two data boxes: 2007 test 1 person 8 min raised humidity 55% to 67%; 2020 computer model ~200 s for thinnest film.'),
                text: q('Thí nghiệm 2007: 1 người, 8 phút tăng ẩm 55% lên 67%; mô phỏng 2020: ~200 giây.', '2007 test: 1 person, 8 min raised humidity 55% to 67%; 2020 model: ~200 s.') },
              { svg: figSafeRide, alt: altSafe,
                text: q('Kính mờ làm người lái khó thấy đường; việc chỉnh gió để người lớn tấp lề làm, trẻ ngồi yên.', 'Fogged glass hides the road; adults pull over to adjust vents while children stay seated.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Lớp mờ là khói hay bụi trong xe? Không. Chạm tay vô thấy ướt vì đó là vô số giọt nước nhỏ ngưng tụ.', 'Is the mist smoke or dust? No. Touching it feels wet because it is countless tiny condensed water drops.') },
          {
            type: 'check',
            question: mc('p8ki-c2', 'real-world',
              q('Giả sử nhóm con muốn biết kính càng lạnh có càng mau mờ không. Cách thử nào chắc nhất?',
                'Suppose your group wants to test whether colder glass fogs faster. Which test is most reliable?'),
              [
                [q('Hai tấm kính giống nhau, một để ngăn mát, một để ngoài, cùng hà hơi một khoảng, bấm giờ, lặp 5 lần', 'Two identical panes, one chilled and one room temp, breathe from equal distance, time clearing, 5 trials'),
                  q('Giữ giống cỡ kính, người hà hơi, khoảng cách và lặp 5 lần, chỉ đổi độ lạnh của kính là công bằng.', 'Holding pane size, breath and distance equal over 5 trials while varying only temperature is fair.'), true],
                [q('Hà hơi mạnh vào tấm kính vừa lấy ở ngăn mát, còn tấm để ngoài thì dùng quạt thổi mạnh', 'Breathe hard onto the chilled glass pane while fanning the room-temperature pane strongly'),
                  q('Một tấm hà hơi còn tấm kia lại quạt thì hai tấm có được thử trong điều kiện giống nhau không?', 'Breathing on one pane while fanning the other—are both panes tested under equal conditions?')],
                [q('Chỉ lấy một tấm kính lạnh ra hà hơi thử một lần thấy mờ ngay rồi kết luận kính lạnh mau mờ', 'Take just one cold pane, breathe on it once, see mist appear and conclude cold glass fogs faster'),
                  q('Không có tấm kính ở nhiệt độ thường để so cùng lúc thì biết so với cái gì là mau hơn?', 'Without a room-temperature pane beside it, what are you comparing “faster” against?')],
                [q('Đi hỏi mấy chú tài xế gần nhà xem kính lạnh có mau mờ không rồi ghi câu trả lời nhiều nhất', 'Ask several nearby drivers whether colder glass fogs faster and record the most common reply'),
                  q('Hỏi kinh nghiệm có thay được phép thử tự tay so hai tấm kính có đối chứng không?', 'Can asking opinions replace testing two panes side by side yourself?')]
              ],
              q('Phép thử công bằng dùng hai tấm kính giống nhau (một để ngăn mát, một để ngoài), cùng một người hà hơi từ cùng khoảng cách, bấm giờ tới lúc trong lại và lặp 5 lần.',
                'A fair test uses two identical panes (one chilled, one room temperature), the same person breathing from the same distance, timing how long mist lasts across 5 trials.'),
              { svg: figC2, alt: q('Hai tấm kính giống cỡ đặt cạnh nhau, một tấm ghi lạnh và một tấm ghi thường, bên phải là khung dấu hỏi.', 'Two identical glass panes side by side, one labelled cold and one room, beside a question mark box.') })
          },
          { type: 'callout', kind: 'warning', text: q('Kính mờ khiến người lái khó thấy đường; người lớn tấp xe chỗ an toàn mới chỉnh gió; trẻ ngồi yên, cài dây, không ngồi một mình trong xe kín.', 'Fogged glass hides the road; adults pull over safely to adjust vents; children stay belted and never sit alone in a shut car.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hình tóm tắt: bên trái hơi nước gặp kính lạnh đọng giọt; bên phải gió ấm làm bớt giọt nước, kèm bốn ý chính.', 'Summary diagram: left vapour condensing on cold glass; right warm air drying drops, plus four key points.') },
        keyPoints: [
          { svg: figVaporCool, alt: altVapor, text: q('Hơi thở thêm hơi nước ấm; mưa làm mặt kính lạnh đi.', 'Breathing adds warm vapour while rain chills the glass.') },
          { svg: figCondense, alt: altCondense, text: q('Hơi nước chạm kính lạnh nguội đi, ngưng tụ thành giọt nhỏ.', 'Vapour cools on cold glass and condenses into tiny drops.') },
          { svg: figLightBent, alt: altLight, text: q('Giọt nước làm lệch ánh sáng; thổi gió ấm giúp bay hơi.', 'Drops bend light; warm airflow helps them evaporate.') },
          { svg: figSafeRide, alt: altSafe, text: q('Người lớn tấp xe chỉnh gió; trẻ ngồi yên và cài dây.', 'Adults pull over to adjust vents; children stay belted.') }
        ],
        links: [
          { lesson: 'p8-heat-transfer', note: q('Nối với bài Truyền nhiệt: phân biệt dẫn nhiệt qua tấm kính và đối lưu của luồng gió thổi kính.', 'Links to Heat Transfer: tell conduction through glass apart from convection by the airflow.') },
          { lesson: 'p8-thermal-energy', note: q('Nối với bài Năng lượng nhiệt: khi không khí mất bớt năng lượng nhiệt cho kính, phân tử chuyển chậm hơn.', 'Links to Thermal Energy: as air loses thermal energy to glass, molecules slow down.') }
        ]
      },
      practice: {
        questions: [
          mc('p8ki-p1', 'connect',
            q('Nối với bài Truyền nhiệt. Giả sử khe gió dưới chân kính thổi luồng khí ấm lên làm cả tấm kính ấm dần. Nhiệt từ khe tới kính truyền chủ yếu bằng cách nào?',
              'Link to Heat Transfer. Suppose a dash vent blows warm air upward so the whole glass warms. How does heat mainly travel from vent to glass?'),
            [
              [q('Bức xạ nhiệt, vì luồng khí ấm phát ra tia nhiệt đi thẳng xuyên qua chân không', 'Thermal radiation, because warm air sends heat rays straight through a vacuum'),
                q('Ở đây có cả một luồng không khí đang chuyển động từ khe gió lên kính — cách nào dùng dòng khí?', 'Here a stream of air moves from the vent to the glass—which transfer uses moving air?')],
              [q('Dẫn nhiệt qua không khí, vì không khí là chất dẫn nhiệt rất tốt trong ba thể', 'Conduction through air, because air is the strongest heat conductor of all states'),
                q('Nhớ lại bài Truyền nhiệt: không khí dẫn nhiệt tốt hay rất kém?', 'Recall Heat Transfer: is air a good conductor of heat, or a very poor one?')],
              [q('Đối lưu, vì luồng khí ấm chuyển động mang nhiệt lên kính', 'Convection, because moving warm air carries thermal energy up to the glass'),
                q('Dòng không khí ấm di chuyển mang năng lượng nhiệt từ khe gió tới khắp mặt kính chính là đối lưu.', 'A moving current of warm air carrying thermal energy to the glass is convection.'), true],
              [q('Bay hơi, vì giọt nước trên kính bay đi và để hơi ấm lại cho tấm kính', 'Evaporation, because droplets leave and hand their warmth to the glass'),
                q('Trong ba cách truyền nhiệt đã học có cách nào tên là bay hơi không?', 'Is evaporation one of the three ways of heat transfer you learned?')]
            ],
            q('Trong chất khí, nhiệt truyền chủ yếu nhờ đối lưu: luồng không khí ấm từ khe gió chuyển động đi lên, mang năng lượng nhiệt tới làm ấm toàn bộ tấm kính.',
              'In gases, heat travels mainly by convection: moving warm air from the vent carries thermal energy upward across the glass.'),
            { svg: figP1, alt: q('Khung trắng vẽ khe gió dưới chân tấm kính nghiêng với đường nét đứt hướng lên, bên phải là khung dấu hỏi.', 'A white frame showing a dash vent below slanted glass with a dashed upward path, beside a question mark box.') }),
          mc('p8ki-p2', 'find-error',
            q('Bạn Duy nói: “Trời mưa mà bật máy lạnh thì kính lạnh thêm, chắc chắn mờ hơn.” Duy nhầm ở đâu?',
              'Duy says: “Turning on the AC in the rain chills the glass more, so it will surely fog worse.” Where is Duy wrong?'),
            [
              [q('Máy lạnh chỉ chạy được khi trời nắng gắt, trời mưa máy tự ngắt nên không đổi gì', 'Car AC only runs in bright sunshine and shuts itself off during rain'),
                q('Ngày mưa mà bật nút máy lạnh, khe gió có thổi ra gió mát không?', 'On a rainy day with the AC on, does cool air come from the vents?')],
              [q('Kính lạnh thêm thì hơi nước đông thành đá trong suốt nên nhìn vẫn rõ', 'Colder glass turns the vapour into clear ice, so the view stays just as good'),
                q('Muốn nước đông thành đá thì kính phải lạnh tới bao nhiêu độ C?', 'How cold must the glass be for water to freeze?')],
              [q('Máy lạnh đẩy hết hơi nước về hàng ghế sau nên chỉ có kính sau mờ, kính trước thì không', 'It pushes all the vapour to the back seats, so only the rear window fogs up'),
                q('Hơi nước trong xe ở yên một chỗ, hay lan ra khắp xe?', 'Does vapour in a car stay in one place, or spread everywhere?')],
              [q('Máy lạnh làm hơi nước đọng trong máy chảy ra ngoài, gió khô nên lớp mờ mau tan', 'AC condenses moisture inside to drain out, blowing dry air to clear mist'),
                q('Không khí đi qua dàn lạnh bị tách bớt hơi nước chảy ra ngoài, nên luồng gió thổi lên kính khô hơn và làm tan mờ mau.', 'Air passing the cooling coil loses moisture that drains outside, so drier air clears the glass fast.'), true]
            ],
            q('Máy lạnh làm hơi nước trong không khí ngưng tụ ngay trong máy rồi chảy ra ngoài. Luồng gió thổi lên kính khô hơn nhiều nên giọt nước trên kính bay hơi nhanh và hết mờ.',
              'The AC condenses moisture inside the unit and drains it outside. The much drier air blown onto the glass makes mist droplets evaporate quickly.'),
            { svg: figP2, alt: q('Cắt ngang tấm kính xe đang có giọt nước mờ trong trời mưa, bên phải là khung dấu hỏi.', 'Cross-section of foggy car glass in rain, beside a question mark box.') }),
          mc('p8ki-p3', 'what-if',
            q('Giả sử một trưa trời nóng và rất ẩm, xe bật máy lạnh thật lạnh suốt 1 giờ thì kính lại mờ trắng. Lớp mờ dễ nằm ở mặt nào, vì sao?',
              'Suppose on a hot, humid noon the car runs very cold AC for 1 h and the glass turns white. Which side likely fogs, and why?'),
            [
              [q('Mặt trong, vì máy lạnh đang thổi trực tiếp nhiều hơi nước ấm lên mặt trong kính', 'The inside, because cold AC blows lots of warm water vapour onto the inner glass'),
                q('Trưa nóng ẩm, không khí bên nào của tấm kính nhiều hơi nước hơn?', 'At a hot, humid noon, which side of the glass has more water vapour?')],
              [q('Mặt ngoài, vì kính lạnh hơn khí ẩm ngoài trời; gạt nước là sạch', 'The outside, because glass is colder than humid outdoor air; wipers clear it'),
                q('Kính bị làm lạnh từ bên trong nên hơi nước nóng ẩm ngoài trời chạm mặt ngoài sẽ ngưng tụ, gạt nước gạt được ngay.', 'Cold glass chills humid outdoor air on the outside face so mist forms outside, where wipers clear it.'), true],
              [q('Cả hai mặt như nhau, vì kính lạnh thì hơi nước từ cả hai bên cùng thấm xuyên qua', 'Both sides equally, because cold glass lets vapour seep straight through both faces'),
                q('Hơi nước có thấm xuyên qua thuỷ tinh không, và không khí bên nào đang nóng ẩm hơn mặt kính?', 'Does vapour seep through glass, and which side has air warmer and wetter than the glass?')],
              [q('Không nằm ở mặt nào, đó chỉ là ánh nắng trưa chiếu chói làm mắt nhìn tưởng bị mờ', 'Neither side—bright midday sunlight simply dazzles your eyes so it looks misty'),
                q('Nếu chỉ là chói nắng thì sờ vào mặt kính có thấy ướt không?', 'If it were only glare, would the glass feel wet?')]
            ],
            q('Khi xe bật máy lạnh rất lạnh vào trưa nóng ẩm, mặt ngoài kính lạnh hơn không khí ẩm bên ngoài. Hơi nước ngoài trời ngưng tụ ở mặt ngoài kính, nên bật cần gạt nước là sạch.',
              'Running very cold AC on a hot humid noon chills the glass below outdoor air temperature. Outdoor vapour condenses on the outside face, so the wipers clear it.'),
            { svg: figP3, alt: q('Cắt ngang tấm kính xe giữa trời không mưa, bên phải là khung dấu hỏi.', 'Cross-section of car glass with no rain outside, beside a question mark box.') }),
          {
            id: 'p8ki-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử trong xe có 4 người, mỗi người thở ra 0,5 g hơi nước mỗi phút, xe đóng kín 30 phút; 1/3 lượng đó đọng lên kính. Bao nhiêu gam nước đọng lên kính?',
              'Suppose 4 people sit in a closed car for 30 min, each breathing out 0.5 g of water vapour per min; 1/3 condenses on the glass. How many grams condense?'),
            figure: { svg: figP4, alt: q('Bốn ô dữ kiện giả sử: 4 người, 0,5 gam mỗi phút, 30 phút, đọng 1/3, cùng ô dấu hỏi số gam nước đọng.', 'Four supposed tiles: 4 people, 0.5 g per min, 30 min, 1/3 condenses, plus a question mark box.') },
            answer: 20, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 60, feedback: q('60 g là lượng cả bốn người thở ra. Tất cả có đọng lên kính không?', '60 g is what all four breathed out. Did all of it land on the glass?') },
              { value: 40, feedback: q('40 g là phần đọng lên kính hay phần còn trong không khí?', 'Is 40 g the part on the glass, or the part still in the air?') },
              { value: 5, feedback: q('Con đã tính hơi thở của mấy người? Trong xe có mấy người?', 'How many people did you count? How many are in the car?') }
            ],
            wrongFeedback: q('Cả 4 người thở ra bao nhiêu gam hơi nước trong 30 phút, rồi 1/3 của lượng đó là mấy gam?', 'How many grams of vapour do all 4 people breathe in 30 min, and what is 1/3 of that?'),
            hint: q('Tìm tổng gam hơi nước của 4 người trong 30 phút trước, rồi lấy 1/3?', 'Find the total grams from 4 people over 30 min first, then take 1/3?'),
            explain: q('Tổng hơi nước 4 người thở ra trong 30 phút là 4 × 0,5 × 30 = 60 g. Phần 1/3 đọng lên kính là 60 : 3 = 20 g.',
              'Total vapour from 4 people in 30 min is 4 × 0.5 × 30 = 60 g. One-third condenses on the glass: 60 / 3 = 20 g.')
          },
          {
            id: 'p8ki-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng làm kính xe mờ trắng ngày mưa theo đúng thứ tự xảy ra.',
              'Put these five stages of car window fogging on a rainy day in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Người trong xe thở ra hơi ấm và ẩm', 'People inside breathe out warm, humid air') },
              { text: q('Không khí ẩm chạm vô mặt kính lạnh', 'Humid cabin air touches the cold glass') },
              { text: q('Không khí sát kính nguội đi', 'Air right against the glass cools down') },
              { text: q('Hơi nước chuyển thành giọt nhỏ bám lên kính', 'Water vapour turns into tiny drops on the glass') },
              { text: q('Ánh sáng qua lớp giọt bị lệch, kính trông trắng mờ', 'Light bends through the droplets so glass looks white') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Người trong xe thở ra hơi ấm ẩm, không khí ẩm chạm mặt kính lạnh rồi nguội đi, hơi nước ngưng tụ thành giọt nhỏ bám kính làm ánh sáng bị lệch khiến kính trắng mờ.',
              'Warm humid breath touches the cold glass, air near the glass cools, vapour condenses into tiny drops, and those drops bend light so the glass looks cloudy white.')
          },
          mc('p8ki-p6', 'real-world',
            q('Bảng ghi bốn cách chỉnh gió giả sử (40–200 giây, xe 25–38 độ C). Ba cần kính trong không quá 90 giây và xe không quá 28 độ C. Chọn cách nào?',
              'The table shows four supposed modes (clear in 40 to 200 s, cabin 25 to 38 °C). Dad needs clear glass within 90 s and cabin at most 28 °C. Which mode fits?'),
            [
              [q('Cách A, vì 40 giây là làm kính trong nhanh nhất bảng', 'Mode A, because 40 s clears the glass fastest'),
                q('Cách A rất nhanh (40 giây), nhưng xem cột nhiệt độ trong xe 38 độ C có vượt 28 độ C không?', 'Mode A is fastest (40 s), yet is 38 °C at most 28 °C?')],
              [q('Cách B, vì nhiệt độ trong xe 25 độ C rất dễ chịu', 'Mode B, because 25 °C inside is very comfortable'),
                q('Cách B mát (25 độ C), nhưng mất 200 giây có dưới mức không quá 90 giây không?', 'Mode B is cool (25 °C), yet is 200 s within 90 s?')],
              [q('Cách C, vì cả 60 giây lẫn 25 độ C đều đạt yêu cầu', 'Mode C, since 60 s and 25 °C both fit the limits'),
                q('Cách C đạt cả hai điều kiện: 60 giây không quá 90 giây và 25 độ C không quá 28 độ C.', 'Mode C passes both limits: 60 s is within 90 s and 25 °C is within 28 °C.'), true],
              [q('Cách D, vì cả hai số 150 giây và 33 độ C đều ở mức giữa bảng', 'Mode D, because 150 s and 33 °C sit in the middle'),
                q('Con so từng số của Cách D: 150 giây có quá 90 không, 33 độ C có quá 28 không?', 'Check both numbers for Mode D: is 150 s over 90, and is 33 °C over 28?')]
            ],
            q('Cần đồng thời kính trong không quá 90 giây và nhiệt độ xe không quá 28 độ C. Cách A quá nóng (38 độ C), B quá lâu (200 giây), D hỏng cả hai; chỉ Cách C (60 giây, 25 độ C) đạt.',
              'Both limits must hold: clear within 90 s and cabin at most 28 °C. Mode A is too hot (38 °C), B too slow (200 s), D fails both; only Mode C (60 s, 25 °C) fits.'),
            { svg: figP6, alt: q('Bảng bốn cách chỉnh gió giả sử: A 40 giây 38 độ C; B 200 giây 25 độ C; C 60 giây 25 độ C; D 150 giây 33 độ C.', 'Table of four supposed modes: A 40 s 38 °C; B 200 s 25 °C; C 60 s 25 °C; D 150 s 33 °C.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống giả sử về xe bị mờ kính mỗi sáng, thử hé cửa sổ công bằng, và khuyên em nhỏ khi mẹ đang lái xe.',
          'Three supposed cases on a car fogging every morning, testing cracked windows fairly, and advising a sibling while Mum drives.'),
        questions: [
          mc('p8ki-a1', 'real-world',
            q('Giả sử hai xe cùng kiểu đậu cạnh nhau: xe trái lâu mờ, xe phải từ hôm lội nước ngập thì sáng nào cũng mờ trắng dù chưa ai ngồi vô. Nghi gì và kiểm sao?',
              'Suppose two identical cars park side by side: the left rarely fogs, while the right fogs white every morning since driving through floodwater, even empty. What to suspect and test?'),
            [
              [q('Nghi thảm sàn còn ướt bốc hơi nước; phơi khô hẳn thảm xe phải, giữ nguyên mọi thứ, so 1 tuần', 'Suspect wet floor mats evaporating; dry right mats fully, keep rest same, compare 1 week'),
                q('Thảm ướt sau ngập bốc hơi nước làm khí trong xe luôn ẩm; phơi khô hẳn thảm rồi so 1 tuần kiểm chứng được ngay.', 'Wet mats keep cabin air humid; drying them fully and comparing both cars for a week checks this cleanly.'), true],
              [q('Nghi kính xe phải bị mỏng hơn xe trái; lấy thước đo độ dày kính một lần rồi kết luận luôn', 'Suspect right glass is thinner than left glass; measure glass thickness once and conclude'),
                q('Đề bài nói hai xe cùng kiểu và hiện tượng chỉ xuất hiện từ hôm xe phải lội nước ngập — chi tiết đó gợi tới gì?', 'Both cars are identical and fogging began right after floodwater—what stayed wet inside?')],
              [q('Nghi xe phải đậu ở chỗ tối hơn nên lạnh; đổi chỗ đậu hai xe đúng một buổi sáng rồi kết luận', 'Suspect the right car sits in a colder spot; swap parking spots for one morning and conclude'),
                q('Chưa kiểm tra phần ẩm ướt sau ngập mà chỉ đổi chỗ đậu một buổi sáng có tìm đúng gốc vấn đề không?', 'Swapping spots for one morning ignores what got wet during the flood.')],
              [q('Nghi nắp bình xăng xe phải bị hở; đổ đầy xăng lại cho xe phải rồi sáng hôm sau ra nhìn kính', 'Suspect the right fuel cap is loose; refill the tank and inspect the glass next morning'),
                q('Lớp mờ trên kính là giọt nước ngưng tụ từ hơi nước, có liên quan tới chuyện đổ đầy xăng không?', 'Window mist is condensed water—does refilling fuel remove cabin moisture?')]
            ],
            q('Từ hôm lội nước ngập, thảm sàn xe phải còn ướt nên nước bay hơi liên tục vào không khí kín trong xe. Kiểm bằng cách phơi khô hẳn thảm xe phải, giữ nguyên mọi thứ khác rồi so kính hai xe mỗi sáng suốt 1 tuần.',
              'After floodwater, wet floor mats evaporate water into the shut cabin. Test by drying the right car’s mats completely, keeping everything else unchanged, and comparing both cars every morning for 1 week.'),
            { svg: figA1, alt: q('Khung trắng vẽ kính xe trái trong và kính xe phải mờ đục đặt cạnh nhau, bên phải là khung dấu hỏi.', 'A white frame showing clear left car glass and foggy right car glass side by side, beside a question mark box.') }),
          mc('p8ki-a2', 'real-world',
            q('Giả sử nhóm con muốn biết hé cửa sổ một chút có làm kính lâu mờ hơn không. So sao cho công bằng nhất?',
              'Suppose your group wants to test whether cracking a window slightly makes glass fog slower. How do you compare fairly?'),
            [
              [q('Lần đóng cửa ngồi 5 người còn lần hé cửa ngồi 2 người, cùng bấm giờ xem lần nào lâu mờ hơn', 'Sit 5 people with windows shut and 2 people with windows cracked, timing which fogs slower'),
                q('Hai lần có mấy người thở trong xe? Hơi nước thở ra có bằng nhau không?', 'How many people breathe in each run? Is the vapour they add equal?')],
              [q('Hôm trời mưa to thì đóng kín cửa, hôm trời nắng ráo thì hé cửa rồi so thời gian kính mờ', 'Keep windows shut on a heavy rainy day and crack them on a dry sunny day, then compare'),
                q('Hôm mưa và hôm nắng, tấm kính có lạnh như nhau không?', 'Is the glass equally cold on a rainy day and on a sunny day?')],
              [q('Thử đóng cửa một lần khi kính đang ướt sẵn rồi hé cửa một lần sau khi đã bật máy lạnh khô', 'Test shut once starting with wet glass, then cracked once right after running dry AC'),
                q('Lúc bắt đầu, kính hai lần có giống nhau không? Một lần đã đủ chắc chưa?', 'Was the glass the same at the start both times? Is one run enough?')],
              [q('Cùng xe đậu an toàn có người lớn, cùng số người, số phút, kính khô lúc đầu; xen kẽ đóng và hé 5 lần', 'Same parked car with adult, equal people and minutes, dry glass start; alternate shut and cracked 5 times'),
                q('Xe tắt máy, đậu chỗ mát; giữ giống xe, số người, thời gian, kính khô lúc đầu và xen kẽ 5 lần là công bằng.', 'Engine off, parked in shade; same car, people, time and dry start, alternating 5 trials each, is fair.'), true]
            ],
            q('Phép thử công bằng dùng cùng chiếc xe đã tắt máy, đậu chỗ mát, có người lớn ngồi cùng; cùng số người, số phút, kính khô lúc đầu; xen kẽ 5 lần đóng và 5 lần hé.', 'A fair test uses the same car, engine off, parked in shade with an adult inside; equal people and minutes, dry glass at the start; alternate 5 shut and 5 cracked runs.'),
            { svg: figA2, alt: q('Khung trắng vẽ bên trái cửa kính đóng kín, bên phải cửa kính hé một khe nhỏ, cạnh khung dấu hỏi.', 'A white frame showing a shut window on the left and a slightly cracked window on the right, beside a question mark box.') }),
          {
            id: 'p8ki-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ thấy kính trước mờ, đòi chồm lên lấy tay quệt cho mẹ đang lái xe. Con trả lời em thế nào?',
              'Your younger sibling sees the windshield fogging and wants to lean forward to wipe it while Mum drives. What will you say?'),
            figure: { svg: figA3, alt: q('Hình nét xám trung tính cắt ngang tấm kính có giọt nước mờ, bên phải là khung dấu hỏi.', 'A neutral grey cross-section of foggy glass with droplets, beside a question mark box.') },
            points: [
              q('Nhắc em ngồi yên, cài dây an toàn, không chồm lên che tầm nhìn mẹ đang lái.', 'Tell them to stay seated and belted, never leaning forward while Mum drives.'),
              q('Giải thích quệt tay để lại vệt loá mà lát sau kính vẫn lạnh nên lại mờ tiếp.', 'Explain wiping by hand leaves smears and mist returns soon on cold glass.'),
              q('Nói mẹ tấp xe vô chỗ an toàn rồi bấm nút thổi kính cho trong hẳn.', 'Ask Mum to pull over safely and press the defogger button to clear it.')
            ],
            model: q('Em ngồi yên cài dây nha, đừng chồm lên làm mẹ giật mình! Lấy tay quệt lên kính sẽ để lại vệt loá khó nhìn lắm, mà kính vẫn lạnh nên lát sau lại mờ tiếp à. Để mình nói mẹ tấp vô chỗ an toàn rồi mẹ bấm nút thổi kính cho trong hẳn nhé.',
              'Stay seated and belted—do not lean forward while Mum drives! Wiping by hand leaves glaring smears and mist comes right back on cold glass. Let us tell Mum to pull over safely and switch on the defogger so it clears properly.'),
            explain: q('Câu trả lời tốt giữ em ngồi yên cài dây, giải thích quệt tay gây vệt loá và nhanh mờ lại, rồi nhờ mẹ tấp vào chỗ an toàn bấm nút thổi kính.',
              'A strong answer keeps the sibling seated and belted, explains hand-wiping smears and re-fogs, and asks Mum to pull over safely to use the defogger.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (không cần xe): lấy 2 ly thuỷ tinh giống nhau, lau thật khô; ly 1 đựng nước đá, ly 2 đựng nước ở nhiệt độ phòng; để cạnh nhau 10 phút, lấy khăn giấy lau mặt ngoài từng ly xem khăn nào ướt; làm 3 lần, kẻ bảng; viết 2 câu: nước ngoài ly ở đâu ra, và ly nào giống tấm kính xe ngày mưa.',
          'At-home task (no car needed): take 2 identical dry glass cups; put ice water in cup 1 and room-temperature water in cup 2; set them side by side for 10 minutes, wipe each outside with tissue to see which gets wet; repeat 3 times in a table; write 2 sentences on where the outside water came from and which cup matches rainy car glass.')
      },
      review: {
        cards: [
          { id: 'p8ki-r1', front: q('Cửa xe đóng kín ngày mưa, nước làm mờ mặt trong kính từ đâu ra?', 'With doors shut in rain, where does the mist inside the glass come from?'),
            back: q('Từ hơi nước vô hình sẵn có trong không khí và từ hơi thở ấm của người ngồi trong xe, không phải nước mưa thấm qua kính.', 'From invisible water vapour already in cabin air plus warm breath from passengers, not rainwater seeping through glass.'),
            figure: { svg: figVaporCool, alt: altVapor } },
          { id: 'p8ki-r2', front: q('Vì sao hơi nước lại chuyển thành giọt bám trên mặt trong kính?', 'Why does water vapour turn into drops on the inner glass?'),
            back: q('Mưa làm kính lạnh đi; không khí ẩm trong xe chạm mặt kính lạnh truyền nhiệt cho kính, nguội đi và ngưng tụ thành vô số giọt nhỏ.', 'Rain cools the glass; humid cabin air loses heat to the cold glass, cools, and condenses into countless tiny drops.'),
            figure: { svg: figCondense, alt: altCondense } },
          { id: 'p8ki-r3', front: q('Vì sao lớp giọt nước trong suốt lại khiến tấm kính trông trắng mờ?', 'Why do clear water droplets make the glass look cloudy white?'),
            back: q('Mỗi giọt nước nhỏ làm ánh sáng đi qua bị lệch đủ hướng thay vì đi thẳng, nên mắt ta thấy cả tấm kính mờ trắng.', 'Each tiny droplet bends passing light in many directions instead of straight through, making the glass look cloudy white.'),
            figure: { svg: figLightBent, alt: altLight } },
          { id: 'p8ki-r4', front: q('Thí nghiệm 2007 và mô phỏng 2020 cho biết con số gì?', 'What figures came from the 2007 test and the 2020 simulation?'),
            back: q('Thí nghiệm 2007 (Hàn Quốc): 1 người ngồi xe đóng kín 8 phút làm độ ẩm tăng từ 55% lên 67%. Mô phỏng máy tính 2020: thổi gió nóng khô khoảng 200 giây lớp nước mỏng nhất.', '2007 test (Korea): 1 person in a shut car for 8 min raised humidity from 55% to 67%. 2020 computer model: warm dry air ~200 s for the thinnest film.') },
          { id: 'p8ki-r5', front: q('Cần nhớ nguyên tắc an toàn nào khi kính xe bị mờ trên đường?', 'What safety rule applies when car windows fog up on the road?'),
            back: q('Kính mờ khiến người lái khó thấy đường; người lớn tấp xe vô chỗ an toàn mới chỉnh gió; trẻ ngồi yên, cài dây và không ngồi một mình trong xe đóng kín.', 'Fogged glass hides the road; adults pull over safely to adjust vents; children stay belted and never sit alone in a shut car.'),
            figure: { svg: figSafeRide, alt: altSafe } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
