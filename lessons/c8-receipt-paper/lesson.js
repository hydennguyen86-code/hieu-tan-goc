/* Lesson: c8-receipt-paper — Tờ hoá đơn: máy không có mực, sao chữ vẫn đen? /
 * The receipt: no ink in the printer, so why black letters?:
 * cảnh thật: má trả tiền ở siêu thị, cái máy nhỏ kêu rè rè rồi nhả ra tờ hoá đơn chữ đen rõ;
 * cô thu ngân mở nắp thay cuộn giấy thì chỉ có cuộn giấy trắng, không hộp mực, không ruy băng,
 * tờ giấy cầm lên còn âm ấm; màu đã nằm sẵn trong giấy: đa số giấy hoá đơn có một mặt tráng
 * lớp phủ mỏng gồm chất màu chưa hiện, một acid yếu và chất sáp; khi còn rắn chúng không trộn
 * vô nhau nên giấy trắng; đầu máy in có hàng chấm nóng li ti, chấm nào nóng lên làm sáp ngay
 * chỗ đó chảy ra (thường 45 tới 65 °C, US EPA 2015), chất màu và acid tan vô sáp chảy, gặp
 * nhau, phản ứng và hiện màu đen; in đúng máy và cất đúng cách chữ giữ được 5 tới 10 năm
 * (US EPA 2015 dẫn Koehler); an toàn: không hơ giấy trên lửa, không thò tay vô đầu máy in mới
 * chạy còn nóng, đừng ngậm hay nhai hoá đơn (bài mở rộng Phản ứng hoá học, Acid và chất chỉ
 * thị, KHTN 8).
 *
 * Kĩ năng đo:
 * - c8-ct-why: c8ct-c1 c8ct-p1 c8ct-p2 c8ct-p3 c8ct-a1
 * - c8-ct-act: c8ct-c2 c8ct-p4 c8ct-p5 c8ct-p6 c8ct-a2 c8ct-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - US EPA, Bisphenol A Alternatives in Thermal Paper, chương 3, 2015,
 *   https://www.epa.gov/sites/default/files/2015-09/documents/bpa_ch3.pdf [trích]:
 *   lớp phủ gồm chất màu chưa hiện ở nhiệt độ phòng, acid yếu và chất sáp; sáp nóng chảy ở
 *   45–65 °C; chữ giữ được 5 tới 10 năm (dẫn hãng giấy Koehler). Bài không dùng phần độc tính.
 * - Mettler Toledo dẫn hãng Jujo Thermal,
 *   https://www.mt.com/dam/P5/labtec/13_Accessories/02_Printers/03_Documentation/04_Miscellaneous/Paper_Storage_Conditions.pdf [trích]:
 *   giấy bắt đầu hiện màu ở 60–100 °C; nắng, đèn, nhựa dẻo, mồ hôi, cồn làm chữ phai; cọ xát
 *   móng tay làm hiện màu.
 * - PosApp (video tiếng Việt, xác minh 2027-01-01),
 *   https://www.youtube.com/watch?v=-R_vnteN5W8 [đọc trọn lời thoại]: máy in nhiệt dùng giấy
 *   có một mặt phủ chất gặp nóng thì ra màu. Bài không dùng phần quảng cáo máy.
 * - And That's Simple (video tiếng Anh, xác minh 2027-01-01),
 *   https://www.youtube.com/watch?v=4swCP9u5dMU [đọc trọn lời thoại]: sáp chảy, chất màu gặp
 *   acid tạo chấm đen; táp lô nóng làm cả tờ xám; vì sao chữ phai.
 *
 * Quy ước số liệu: mức đậm mẫu 60 điểm và 6 ca trò 1, thí nghiệm 20 tờ kem dưỡng da ở c8ct-c2,
 * cuộn giấy rộng 0,08 m dài 25 m phủ 5 g/m² có 20% acid ở c8ct-p4, bảng 4 loại giấy A–D (60
 * tới 95 °C; 0,3 tới 10 năm) ở c8ct-p6, hai tiệm cất hoá đơn 6 tháng ở c8ct-a1 và thử ánh sáng
 * ở c8ct-a2 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-receipt-paper/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot,
    paperLayer = D.paperLayer, printHead = D.printHead, printerBox = D.printerBox;

  var INK = '#0f172a', RED = '#dc2626', HEAD = '#991b1b', BLUE = '#1d4ed8',
    GREEN = '#15803d', LINE = '#334155', SURF = '#0284c7', AMBER = '#d97706',
    SLATE = '#64748b', PAPER = '#ffffff', COAT = '#fef3c7', WAX = '#bae6fd',
    ACID = '#facc15', BG = '#f8fafc';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m²|m|g\/m²|g|°C|năm|điểm|lần|tờ|tuần|tháng|câu|phần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (mm|cm|m²|m|g\/m²|g|°C|yr|yrs|years?|pts?|points?|times?|sheets?|weeks?|months?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: open receipt printer with white roll, no ink, printed black receipt + ? ---------- */
  var figHook = card(
    rect(16, 20, 174, 146, BG, SLATE, 1.8, 10) +
    printerBox(46, 46, 114, 100, { lines: true, warm: true }) +
    go(196, 94, 224, 94, SLATE, 4.5) +
    rect(232, 28, 152, 130, BG, SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(308, 108, '?', RED, 40) +
    lab(103, 202, 'không hộp mực', 'no ink inside', BLUE) +
    lab(308, 202, 'chữ đâu ra?', 'where from?', RED),
    238
  );

  /* ---------- learning part 1: coating with 3 solid ingredients, heated head melts wax -> black dot ---------- */
  var figCoat = card(
    rect(8, 22, 384, 146, BG, SLATE, 1.8, 10) +
    paperLayer(42, 74, 316, { thick: true, dark: false }) +
    lab(80, 44, 'chất màu', 'dye', SLATE) +
    lab(200, 44, 'acid yếu', 'acid', AMBER) +
    lab(320, 44, 'chất sáp', 'wax', BLUE) +
    lab(200, 212, 'tách riêng: giấy trắng', 'separate solids: white paper', BLUE),
    252
  );

  var figMelt = card(
    rect(16, 22, 168, 146, BG, SLATE, 1.8, 10) +
    printHead(100, 36, { waves: true }) +
    paperLayer(34, 92, 132, { dark: false }) +
    path('M200,18 V172', '#cbd5e1', 2) +
    rect(216, 22, 168, 146, BG, SLATE, 1.8, 10) +
    printHead(300, 36, { waves: true }) +
    paperLayer(234, 92, 132, { dark: true }) +
    lab(100, 212, 'nóng chảy sáp', 'head melts wax', HEAD) +
    lab(300, 212, 'gặp nhau đen', 'mix & turn black', INK),
    252
  );

  var figDots = card(
    rect(16, 22, 368, 146, BG, SLATE, 1.8, 10) +
    rect(44, 44, 312, 102, PAPER, SLATE, 2, 6) +
    dot(88, 70, 5, INK, INK, 1) + dot(88, 86, 5, INK, INK, 1) + dot(88, 102, 5, INK, INK, 1) + dot(88, 118, 5, INK, INK, 1) +
    dot(104, 94, 5, INK, INK, 1) + dot(120, 70, 5, INK, INK, 1) + dot(120, 86, 5, INK, INK, 1) + dot(120, 102, 5, INK, INK, 1) + dot(120, 118, 5, INK, INK, 1) +
    dot(168, 70, 5, INK, INK, 1) + dot(168, 86, 5, INK, INK, 1) + dot(168, 102, 5, INK, INK, 1) + dot(168, 118, 5, INK, INK, 1) +
    dot(216, 70, 5, INK, INK, 1) + dot(232, 70, 5, INK, INK, 1) + dot(248, 70, 5, INK, INK, 1) + dot(232, 86, 5, INK, INK, 1) + dot(232, 102, 5, INK, INK, 1) + dot(232, 118, 5, INK, INK, 1) +
    dot(296, 70, 5, INK, INK, 1) + dot(296, 86, 5, INK, INK, 1) + dot(296, 102, 5, INK, INK, 1) + dot(296, 118, 5, INK, INK, 1) + dot(312, 118, 5, INK, INK, 1) +
    lab(200, 212, 'chấm đen ghép thành chữ', 'black dots form letters', BLUE),
    252
  );

  /* ---------- learning part 2: real numbers (45-65 °C, 5-10 years) ---------- */
  /* figRealNum: box 1 y=62 h=58 text y=86; box 2 y=132 h=58 text y=154; height 208 */
  var figRealNum = card(
    lab(200, 32, 'Số đo ngoài đời', 'Real measurements', BLUE) +
    rect(14, 62, 372, 58, '#e0f2fe', SURF, 2, 10) +
    lab(200, 86, 'Sáp chảy: 45 tới 65 °C', 'Wax melts: 45 to 65 °C', BLUE) +
    rect(14, 132, 372, 58, '#fef3c7', AMBER, 2, 10) +
    lab(200, 154, 'Giữ chữ: 5 tới 10 năm', 'Text lasts: 5 to 10 years', AMBER),
    208
  );

  var figKeep = card(
    rect(16, 22, 168, 146, BG, SLATE, 1.8, 10) +
    rect(48, 42, 104, 106, PAPER, SLATE, 2, 4) +
    path('M64,70 H136 M64,92 H136 M64,114 H120', INK, 3) +
    path('M200,18 V172', '#cbd5e1', 2) +
    rect(216, 22, 168, 146, BG, SLATE, 1.8, 10) +
    rect(248, 56, 104, 78, '#e0f2fe', BLUE, 2, 8) +
    path('M264,78 H336 M264,98 H336', BLUE, 2.2) +
    lab(100, 212, 'in đúng máy', 'right printer', BLUE) +
    lab(300, 212, 'cất đúng cách', 'stored well', GREEN),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 18, 168, 108, BG, SLATE, 1.8, 10) +
    paperLayer(32, 52, 136, { dark: false }) +
    rect(216, 18, 168, 108, BG, SLATE, 1.8, 10) +
    printHead(300, 28, { waves: true }) +
    paperLayer(232, 76, 136, { dark: true }) +
    path('M200,138 V264', '#cbd5e1', 2) +
    lab(100, 168, 'lớp phủ sáp', 'wax coating', AMBER) +
    lab(300, 168, 'chảy → đen', 'melts → black', INK) +
    lab(100, 228, 'sáp 45–65 °C', 'wax 45–65 °C', BLUE) +
    lab(300, 228, 'giữ 5–10 năm', 'lasts 5–10 yr', GREEN),
    274
  );

  /* ---------- question figures (NEUTRAL, ONE ? at end) ---------- */
  /* figC1: receipt darkened on sunny car dashboard beside white newspaper + ? */
  var figC1 = card(
    rect(16, 22, 214, 144, BG, SLATE, 1.8, 10) +
    dot(198, 44, 12, '#fde047', AMBER, 1.8) +
    rect(30, 82, 82, 68, '#475569', LINE, 2, 4) +
    rect(128, 82, 86, 68, PAPER, SLATE, 2, 4) +
    path('M138,100 H202 M138,116 H202 M138,132 H186', SLATE, 2) +
    rect(246, 36, 136, 114, BG, SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'sao hoá đơn lại xám đen?', 'why dark receipt, white paper?', BLUE),
    248
  );

  /* figC2: receipts + cream tube + ? */
  var figC2 = card(
    rect(16, 22, 214, 144, BG, SLATE, 1.8, 10) +
    rect(34, 48, 66, 94, PAPER, SLATE, 2, 4) +
    path('M44,70 H90 M44,88 H90 M44,106 H82', INK, 2.2) +
    dot(68, 116, 10, COAT, AMBER, 1.6) +
    rect(126, 48, 66, 94, PAPER, SLATE, 2, 4) +
    path('M136,70 H182 M136,88 H182 M136,106 H174', INK, 2.2) +
    rect(246, 36, 136, 114, BG, SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'thử cách nào chắc nhất?', 'which test is most reliable?', BLUE),
    248
  );

  /* figP1 (connect): litmus paper strip + vinegar drop beside receipt paper + ? */
  var figP1 = card(
    rect(16, 22, 214, 144, BG, SLATE, 1.8, 10) +
    rect(46, 42, 28, 102, '#c4b5fd', '#6d28d9', 1.8, 3) +
    rect(46, 104, 28, 40, '#fca5a5', RED, 1.6, 2) +
    rect(120, 48, 86, 90, PAPER, SLATE, 2, 4) +
    path('M132,74 H194 M132,94 H194 M132,114 H178', INK, 2.4) +
    rect(246, 36, 136, 114, BG, SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'giống nhau ở điểm nào?', 'how are they alike?', BLUE),
    248
  );

  /* figP2 (find-error): printer with pale receipt + ? */
  var figP2 = card(
    rect(16, 22, 214, 144, BG, SLATE, 1.8, 10) +
    printerBox(66, 48, 114, 96, {}) +
    path('M96,60 H150 M96,70 H138', '#cbd5e1', 2.2) +
    rect(246, 36, 136, 114, BG, SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'đổ thêm mực có làm chữ đậm?', 'will adding ink darken text?', RED),
    248
  );

  /* figP3 (what-if): coated side facing AWAY from heated printhead + ? */
  var figP3 = card(
    rect(16, 22, 214, 144, BG, SLATE, 1.8, 10) +
    printHead(123, 38, { waves: true }) +
    rect(46, 86, 154, 24, PAPER, SLATE, 2, 3) +
    rect(46, 110, 154, 14, COAT, AMBER, 1.6, 2) +
    rect(246, 36, 136, 114, BG, SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'lắp lộn mặt thì giấy ra sao?', 'flipped roll: what comes out?', RED),
    248
  );

  /* figP4 (numeric): 4 data tiles + ? g box, ZERO intermediates (2, 10, 1, 8) */
  var figP4 = card(
    rect(8, 12, 186, 62, '#e0f2fe', SURF, 2, 10) +
    lab(101, 36, '0,08 × 25 m', '0.08 × 25 m', BLUE) +
    rect(206, 12, 186, 62, '#fef3c7', AMBER, 2, 10) +
    same(299, 50, '5 g/m² · 20%', AMBER, 22) +
    rect(104, 88, 192, 64, BG, SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 130, '? g', RED, 28) +
    lab(200, 192, 'cả cuộn có mấy gam acid?', 'how many grams of acid?', RED),
    230
  );

  /* figP5 (order): ONLY five empty numbered boxes joined by arrows */
  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  /* figP6 (table): 4 supposed receipt papers A-D, ALL rows neutral white */
  var figP6 = (function () {
    var rows = [
      ['A', '65', '65 °C', '65 °C', '10', '10 năm', '10 yr'],
      ['B', '95', '95 °C', '95 °C', '0.5', '0,5 năm', '0.5 yr'],
      ['C', '90', '90 °C', '90 °C', '3', '3 năm', '3 yr'],
      ['D', '60', '60 °C', '60 °C', '0.3', '0,3 năm', '0.3 yr']
    ];
    var s = lab(52, 28, 'Giấy', 'Paper', INK) +
      lab(176, 28, 'Sẫm ở', 'Darkens', BLUE) +
      lab(318, 28, 'Giữ chữ', 'Lasts', AMBER) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 66 + 64 * i;
      s += rect(4, y0, 392, 60, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-paper="' + r[0] + '" data-temp="' + r[1] + '" data-years="' + r[4] + '"') +
        same(52, y0 + 38, r[0], INK) +
        same(176, y0 + 38, r[2], INK) +
        lab(318, y0 + 25, r[5], r[6], INK);
    });
    return card(s + lab(200, 350, 'chọn loại giấy nào?', 'which paper fits best?', BLUE), 390);
  })();

  /* figA1: left plastic sleeve (faded) vs right paper envelope (clear) + ? */
  var figA1 = card(
    rect(16, 22, 214, 144, BG, SLATE, 1.8, 10) +
    rect(30, 44, 78, 102, '#e0f2fe', BLUE, 1.8, 5) +
    rect(40, 56, 58, 78, PAPER, SLATE, 1.4, 2) +
    path('M48,74 H88 M48,90 H88', '#cbd5e1', 2) +
    path('M123,28 V160', '#cbd5e1', 2, ' stroke-dasharray="4 3"') +
    rect(136, 44, 78, 102, COAT, AMBER, 1.8, 5) +
    rect(146, 56, 58, 78, PAPER, SLATE, 1.4, 2) +
    path('M154,74 H194 M154,90 H194', INK, 2.2) +
    rect(246, 36, 136, 114, BG, SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'nghi gì và kiểm thế nào?', 'what to suspect and test?', BLUE),
    244
  );

  /* figA2: covered sheet vs sheet under lamp + ? */
  var figA2 = card(
    rect(16, 22, 214, 144, BG, SLATE, 1.8, 10) +
    dot(123, 42, 11, '#fde047', AMBER, 1.8) +
    rect(34, 78, 74, 68, '#334155', LINE, 1.8, 4) +
    rect(138, 78, 74, 68, PAPER, SLATE, 1.8, 4) +
    path('M148,98 H202 M148,116 H194', INK, 2.2) +
    rect(246, 36, 136, 114, BG, SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'so ánh sáng sao công bằng?', 'how to test light fairly?', BLUE),
    244
  );

  /* figA3 (open): STRICTLY NEUTRAL greys + red ? only */
  var figA3 = card(
    rect(20, 28, 208, 128, '#f8fafc', '#64748b', 2, 10) +
    rect(46, 48, 68, 86, '#ffffff', '#475569', 2, 4) +
    path('M58,72 H102 M58,90 H102 M58,108 H90', '#64748b', 2.2) +
    rect(138, 88, 68, 42, '#e2e8f0', '#475569', 2, 6) +
    path('M172,86 Q164,70 172,58 Q180,70 172,86', '#475569', 2.2) +
    rect(246, 36, 136, 114, '#f8fafc', '#64748b', 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', '#dc2626', 38) +
    lab(200, 194, 'nên khuyên em nhỏ ra sao?', 'what should you tell them?', '#0f172a'),
    234
  );

  var altCoat = q('Mặt cắt tờ giấy trắng có lớp phủ kem mỏng gồm chấm rỗng chất màu chưa hiện, chấm vàng acid yếu và ô xanh nhạt chất sáp tách riêng nhau.',
    'Cross-section of white paper with a thin cream coat holding hollow dye dots, yellow acid dots and light blue wax squares kept apart.');
  var altMelt = q('Bên trái đầu nóng đỏ sẫm làm chảy sáp trên lớp phủ; bên phải chất màu gặp acid tạo chấm đen.',
    'Left: dark red printhead melting wax in the coating; right: dye and acid mixing to form a black dot.');
  var altDots = q('Tờ giấy trắng có nhiều chấm đen nhỏ xếp thành hàng tạo thành nét chữ rõ ràng.',
    'White receipt paper showing rows of tiny black dots forming clear letters.');
  var altKeep = q('Bên trái là tờ hoá đơn chữ đen rõ in đúng máy; bên phải là hộp cất giữ gọn gàng.',
    'Left: clear black receipt printed by the right machine; right: neat storage box.');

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
    id: 'c8-receipt-paper',
    version: 1,
    minutes: 30,
    summary: q('Mở rộng bài Phản ứng hoá học: máy in hoá đơn không có mực, chữ đen hiện ra từ đâu?',
      'Extension of Chemical reactions: no ink sits inside a receipt printer, so where do black letters come from?'),
    terms: [
      q('phản ứng hoá học', 'chemical reaction'),
      q('chất tham gia', 'reactant'),
      q('chất sản phẩm', 'product'),
      q('acid', 'acid'),
      q('chất chỉ thị', 'indicator'),
      q('nóng chảy', 'melting'),
      q('nhiệt độ', 'temperature')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'PosApp', verified: '2027-01-01', title: q('Máy in nhiệt dùng giấy gì? (video của nơi bán máy)', 'What paper does a thermal printer use? (in Vietnamese, by a seller)'), url: 'https://www.youtube.com/watch?v=-R_vnteN5W8' },
      { kind: 'video', lang: 'en', source: 'And That’s Simple', verified: '2027-01-01', title: q('Vì sao hoá đơn in không cần mực (tiếng Anh)', 'Why a receipt prints without any ink'), url: 'https://www.youtube.com/watch?v=4swCP9u5dMU' }
    ],
    steps: {
      hook: {
        scenario: q('Má trả tiền ở siêu thị, cái máy nhỏ kêu rè rè rồi nhả tờ hoá đơn chữ đen rõ. Cô thu ngân mở nắp thay cuộn giấy, con ngó vô: chỉ có cuộn giấy trắng, không thấy hộp mực hay ruy băng. Tờ giấy cầm lên còn âm ấm.',
          'Mum pays at the supermarket and a small printer buzzes out a receipt with crisp black letters. When the cashier swaps rolls, you peek inside: only a white paper roll, no ink cartridge or ribbon, and the paper feels warm.'),
        prompt: q('Trong máy không có giọt mực nào, vậy chữ đen ở đâu ra?',
          'With no ink inside the printer, where do the black letters come from?'),
        figure: { svg: figHook, alt: q('Máy in hoá đơn nhỏ nhả ra tờ giấy trắng có chữ đen và hơi ấm, không có hộp mực; mũi tên chỉ sang ô dấu hỏi.',
          'A small receipt printer outputting a warm white receipt with black text and no ink cartridge; arrow points to a question mark box.') },
        options: [
          { text: q('Vì đầu máy đốt cháy xém bề mặt giấy thành vệt than đen như diêm', 'Because the head chars the paper surface into black ash like a match') },
          { text: q('Vì màu đã nằm sẵn trong lớp phủ trên giấy, gặp nóng mới hiện lên', 'Because colour already sits in the paper coat and appears when heated') },
          { text: q('Vì mực được cất trong lõi cuộn giấy rồi thấm dần ra ngoài mặt giấy', 'Because ink is stored in the core of the roll and slowly soaks out to the surface') }
        ],
        answer: 1,
        reveal: q('Giấy không hề cháy xém, lõi cuộn cũng chỉ là ống bìa khô. Màu đã nằm sẵn trong một lớp phủ rất mỏng trên mặt giấy, chỉ chờ gặp nóng ở đầu máy in để phản ứng và hiện ra từng chấm đen.', 'The paper is not scorched, and the core is just a dry cardboard tube. The colour already sits in a very thin coating on the paper, waiting for the hot print head to make it react and appear dot by dot.')
      },
      explore: {
        intro: q('Máy mẫu tạo chấm chữ đậm 60 điểm và 6 ca ở trò 1 đều là giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả; mỗi câu chỉ tính lần đoán đầu.',
          'The 60-point model dot and all 6 cases in game 1 are supposed models. Pick a case, guess first, then see the result; only your first guess counts.'),
        widget: 'c8-receipt-paper/lab',
        tasks: [
          { id: 'c8ct-t1', auto: true, text: q('Mở Chấm chữ đậm hơn hay nhạt hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Darker or lighter dot? Get 4 cases right on the first guess.') },
          { id: 'c8ct-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'c8ct-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm chấm chữ đậm hơn, nhạt hơn, hay gần như vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes make dots darker, lighter, or about the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Màu nằm sẵn trên giấy và hiện ra như thế nào?', 'How does colour wait on the paper and appear?'),
            items: [
              { svg: figCoat, alt: altCoat,
                text: q('Đa số giấy hoá đơn có một mặt phủ mỏng: chất màu chưa hiện, **acid** yếu và chất sáp.', 'Most receipt paper has a thin coat on one side: hidden dye, a weak **acid**, and wax.') },
              { svg: figMelt, alt: altMelt,
                text: q('Khi còn rắn chúng tách riêng nên giấy trắng; chấm nóng ở đầu máy làm sáp **nóng chảy**.', 'While solid they stay apart so paper looks white; a heated spot on the head **melts** the wax.') },
              { svg: figDots, alt: altDots,
                text: q('Chất màu và acid tan vô sáp chảy, gặp nhau tạo **phản ứng hoá học** hiện chấm đen ghép chữ.', 'Dye and acid dissolve in melted wax, meet, and undergo a **chemical reaction** forming black letter dots.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Máy phun mực đen lên giấy? Không: máy in hoá đơn không dùng mực, màu đã nằm sẵn trong lớp phủ trên giấy.', 'Does the printer spray black ink? No: receipt printers use no ink; colour already waits inside the coating.') },
          { type: 'callout', kind: 'myth', text: q('Giấy bị cháy xém nên hoá đen? Không: đầu máy chỉ làm chảy sáp cho chất màu gặp acid, tờ giấy không cháy.', 'Does the paper char black? No: the head only melts wax so dye meets acid; the paper itself does not burn.') },
          {
            type: 'check',
            question: mc('c8ct-c1', 'explain',
              q('Giả sử bác tài để tờ hoá đơn trên mặt táp lô xe đậu giữa trưa nắng; chiều ra cả tờ xám đen, còn tờ báo kế bên vẫn trắng. Vì sao?',
                'Suppose a driver leaves a receipt on a sunny car dashboard; by afternoon the whole receipt turns dark grey while a newspaper beside it stays white. Why?'),
              [
                [q('Vì nắng trưa đốt cháy xém tờ hoá đơn mỏng, còn giấy báo dày hơn nên chưa cháy', 'Because midday sun chars the thin receipt, while thicker newsprint does not burn yet'),
                  q('Giấy cháy thì phải có mùi khét, giòn rụng. Tờ hoá đơn này có vậy không?', 'Burnt paper smells scorched and crumbles. Did this receipt do that?')],
                [q('Vì khói bụi trong xe chỉ bám dính lên mặt láng của hoá đơn chứ không bám giấy báo', 'Because dust inside the car sticks only onto the smooth receipt, never onto newsprint'),
                  q('Nếu là bụi thì lau có sạch không, và tờ báo kế bên có dính bụi không?', 'If it were dust, would it wipe off, and would the newspaper stay clean?')],
                [q('Vì táp lô nóng làm sáp chảy khắp tờ cho màu gặp acid; giấy báo không có lớp phủ', 'Because the hot dash melts wax across the sheet so dye meets acid; newsprint lacks that coat'),
                  q('Mặt táp lô nóng làm sáp trên cả tờ hoá đơn chảy ra nên chất màu gặp acid khắp nơi, còn giấy báo không có lớp phủ ấy.', 'The hot dashboard melts wax across the whole receipt so dye meets acid everywhere, while newsprint has no such coat.'), true]
              ],
              q('Giữa trưa nắng, táp lô xe rất nóng nên làm chất sáp trong lớp phủ của tờ hoá đơn chảy ra khắp tờ, chất màu gặp acid và hiện xám đen. Tờ báo không có lớp phủ này nên vẫn trắng.',
                'A hot dashboard melts wax across the entire receipt coating so dye meets acid everywhere and darkens it. Ordinary newsprint has no such coating and stays white.'),
              { svg: figC1, alt: q('Tờ hoá đơn chuyển xám đen đặt cạnh tờ báo trắng dưới nắng trên mặt bàn bên trái, cạnh ô dấu hỏi bên phải.', 'A darkened receipt beside a white newspaper under the sun on the left, next to a question mark box on the right.') })
          },
          {
            type: 'chain',
            title: q('Số đo ngoài đời về nhiệt độ chảy sáp và thời gian giữ chữ', 'Real measurements for wax melting and how long text lasts'),
            items: [
              { svg: figRealNum, alt: q('Hai thẻ số liệu thật: sáp chảy ở 45 tới 65 °C; in đúng máy và cất đúng cách chữ giữ được 5 tới 10 năm.', 'Two real measurement cards: wax melts at 45 to 65 °C; printed and stored properly, text lasts 5 to 10 years.'),
                text: q('Sáp trong lớp phủ thường nóng chảy quanh 45 tới 65 °C, thấp hơn nhiều mức làm giấy cháy.', 'Wax in the coating usually melts around 45 to 65 °C, far below the heat that burns paper.') },
              { svg: figKeep, alt: altKeep,
                text: q('Nếu in đúng máy và cất giữ đúng cách, chữ trên hoá đơn thường đọc rõ được 5 tới 10 năm.', 'When printed with the right machine and stored properly, receipt text usually stays readable for 5 to 10 years.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8ct-c2', 'real-world',
              q('Giả sử nhóm con muốn biết kem dưỡng da dính vô thì chữ hoá đơn có mau phai không. Cách thử nào chắc nhất?',
                'Suppose your group wants to test whether hand cream makes receipt text fade faster. Which test is most reliable?'),
              [
                [q('20 tờ cùng máy cùng ngày: 10 chấm kem, 10 không, cùng hộp tối, chụp ảnh so mỗi tuần', '20 matching receipts: 10 dabbed with cream, 10 plain, same dark box, photographed weekly'),
                  q('Chia 20 tờ giống nhau làm hai nhóm có kem và không kem trong cùng hộp tối rồi chụp ảnh so mỗi tuần tách riêng tác động của kem.', 'Splitting 20 matching receipts into cream vs plain in the same dark box and comparing weekly photos isolates the cream’s effect.'), true],
                [q('Lấy 1 tờ hoá đơn cũ trong túi chấm nhiều kem lên thấy chữ mờ đi rồi ghi ngay kết luận', 'Take 1 old receipt from a bag, dab cream on it, see it fade, and write the conclusion'),
                  q('Chỉ thử 1 tờ mà không có nhóm đối chứng không chấm kem thì sao biết chữ mờ do kem hay do giấy cũ?', 'Testing 1 sheet with no plain control cannot tell whether cream or age caused the fading.')],
                [q('Để nhóm tờ có chấm kem ra ngoài nắng cho nhanh thấy, còn nhóm không kem cất trong tủ tối', 'Put the creamed sheets in bright sunlight to speed things up, and keep plain ones in a dark drawer'),
                  q('Ở đây đổi luôn cả ánh sáng, nhiệt độ lẫn kem. Nếu chữ mờ đi thì do nắng nóng hay do kem?', 'Sunlight, heat and cream all differ here. How could you know which one made the text fade?')],
                [q('Hỏi vài cô thu ngân trong siêu thị xem mọi người thấy dính kem có hay làm mờ chữ không', 'Ask a few supermarket cashiers whether they notice hand cream making receipts fade faster'),
                  q('Nhớ lại bằng cảm giác không giữ giống nhau giấy, thời gian và điều kiện cất nên có chắc bằng thử đối chứng không?', 'Recalled impressions do not control paper, timing or storage—are they as reliable as a controlled test?')]
              ],
              q('Thử nghiệm chắc chắn cần 20 tờ in cùng máy cùng ngày (10 tờ chấm cùng lượng kem, 10 tờ không), để chung một hộp tối cùng nhiệt độ và chụp ảnh so độ đậm mỗi tuần.',
                'A reliable test uses 20 matching receipts from the same printer and day (10 with equal cream, 10 plain), stored in the same dark box at the same temperature and photographed weekly.'),
              { svg: figC2, alt: q('Hai tờ hoá đơn đặt cạnh nhau: tờ trái có giọt kem vàng nhạt, tờ phải không có kem; bên phải là ô dấu hỏi.', 'Two receipts side by side: left with a cream dab, right plain; question mark box on the right.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không hơ giấy trên lửa; đầu máy in mới chạy còn nóng nên đừng thò tay vô; đừng ngậm hay nhai hoá đơn.', 'Never hold receipts over fire; keep fingers off freshly used printheads; never put receipts in your mouth.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hai khung tóm tắt: lớp phủ sáp, acid và chất màu khi rắn còn trắng, gặp đầu nóng sáp chảy tạo chấm đen, kèm số đo 45–65 °C và 5–10 năm.', 'Two summary panels: solid wax, acid and dye coat stays white; heated head melts wax to form black dots; 45–65 °C and 5–10 yr.') },
        keyPoints: [
          { svg: figCoat, alt: altCoat, text: q('Đa số giấy hoá đơn phủ chất màu chưa hiện, acid yếu và sáp.', 'Most receipt paper coats one side with hidden dye, weak acid and wax.') },
          { svg: figMelt, alt: altMelt, text: q('Đầu nóng làm sáp chảy (45–65 °C), chất màu gặp acid hiện đen.', 'Head melts wax (45–65 °C), letting dye meet acid and turn black.') },
          { svg: figDots, alt: altDots, text: q('Chỗ không nóng vẫn trắng; nhiều chấm đen ghép thành chữ rõ.', 'Unheated spots stay white; rows of black dots form clear letters.') },
          { svg: figKeep, alt: altKeep, text: q('In đúng máy, cất đúng cách thì chữ thường giữ 5–10 năm.', 'Printed and stored well, text usually lasts 5–10 years.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Nối với bài Phản ứng hoá học: chất màu chưa hiện gặp acid yếu tạo chất sản phẩm mới có màu đen.', 'Links to Chemical reactions: hidden dye and weak acid react to form a new black product.') },
          { lesson: 'c8-acids-bases', note: q('Nối với bài Acid, base và thang pH: giống chất chỉ thị, chất màu trong giấy đổi màu khi gặp acid.', 'Links to Acids, bases and pH: like an indicator, the dye in receipt paper changes colour when it meets acid.') }
        ]
      },
      practice: {
        questions: [
          mc('c8ct-p1', 'connect',
            q('Nối với bài Acid. Giả sử lớp học chấm giấm lên giấy quỳ tím thấy hoá đỏ. Chuyện đó giống tờ hoá đơn hiện chữ đen ở điểm nào?',
              'Link to Acids. Suppose a class dabs vinegar on purple litmus paper and sees it turn red. How is that like a receipt forming black letters?'),
            [
              [q('Cả hai đều cần có đầu máy nóng làm chảy lớp sáp phủ thì mới đổi màu', 'Both need a heated printhead to melt a wax coat before changing colour'),
                q('Lúc chấm giấm lên giấy quỳ, có cái gì nóng không?', 'When vinegar touches litmus paper, is anything hot?')],
              [q('Cả hai đều có chất đổi màu khi tiếp xúc với acid trong phản ứng này', 'Both involve a substance that changes colour when it meets an acid'),
                q('Quỳ tím đổi sang đỏ khi gặp acid trong giấm, còn chất màu chưa hiện trên giấy hoá đơn đổi sang đen khi gặp acid yếu.', 'Litmus turns red on meeting acid in vinegar, and the hidden dye in receipt paper turns black on meeting weak acid.'), true],
              [q('Cả hai đều là biến đổi vật lí chỉ làm giấy ướt chứ không sinh chất mới', 'Both are physical changes that only wet the paper with no new substance'),
                q('Trên tờ hoá đơn hay trên giấy quỳ tím, màu mới xuất hiện là do chất chỉ bị ướt hay do phản ứng hoá học?', 'Does the new colour on a receipt or litmus paper come from wetness alone or from a chemical reaction?')],
              [q('Cả hai đều phải dùng mực đen phun từ bên ngoài phủ kín lên mặt giấy', 'Both rely on black ink sprayed from outside to cover the paper surface'),
                q('Giấy quỳ tím gặp giấm và máy in hoá đơn có dùng hộp mực phun nào không?', 'Do litmus with vinegar or a thermal receipt printer use any sprayed ink cartridge?')]
            ],
            q('Cả giấy quỳ tím lẫn lớp phủ trên tờ hoá đơn đều có chất đổi màu khi gặp acid: quỳ tím hoá đỏ khi gặp acid trong giấm, còn chất màu chưa hiện hoá đen khi gặp acid yếu.',
              'Both litmus paper and receipt coating hold a substance that changes colour on meeting an acid: litmus turns red with vinegar, while receipt dye turns black with weak acid.'),
            { svg: figP1, alt: q('Mẩu giấy quỳ tím chuyển đỏ ở phần dưới đặt cạnh tờ hoá đơn chữ đen, bên phải là ô dấu hỏi.', 'A purple litmus strip turned red at the bottom beside a black-printed receipt, next to a question mark box.') }),
          mc('c8ct-p2', 'find-error',
            q('Bạn Lan thấy tờ hoá đơn chữ nhạt liền nói: “Máy hết mực rồi, đổ thêm mực đen vô là chữ đậm lại ngay.” Bạn Lan nhầm ở đâu?',
              'Lan sees a faint receipt and says: “The printer is out of ink—pour in more black ink and the text will darken right away.” Where is Lan wrong?'),
            [
              [q('Phải đổ đúng mực của hãng làm máy, đổ mực đen loại khác thì chữ vẫn nhạt', 'You must refill with the maker’s own ink; any other black ink still prints pale'),
                q('Lúc cô thu ngân mở nắp máy, trong đó có chỗ nào để đổ mực không?', 'When the cashier opened the lid, was there anywhere to pour ink?')],
              [q('Mực còn nhưng đặc lại nên không chảy ra; chỉ cần lắc cái máy là đậm lại', 'The ink is still there but too thick to flow; just shake the machine to fix it'),
                q('Màu của chữ nằm trong máy, hay nằm ở chỗ khác?', 'Is the colour of the letters inside the machine, or somewhere else?')],
              [q('Chữ nhạt là vì trên cuộn giấy chỉ có một mặt trắng, không có chất gì cả', 'Faint text happens because receipt rolls are plain paper with no chemicals'),
                q('Nếu giấy không có chất gì thì có hiện được chữ nhạt không?', 'If the paper had nothing on it, could even pale letters appear?')],
              [q('Máy không dùng mực; chữ nhạt thì coi đầu nóng có dơ, thiếu nóng hay giấy cũ', 'It uses no ink; faint text points to a dirty/cool head or an old paper roll'),
                q('Máy in hoá đơn không có hộp mực; chữ nhạt thường do đầu nóng bám bụi, chưa đủ nhiệt hoặc cuộn giấy đã cũ.', 'Receipt printers use no ink; faint text usually means a dirty or cool printhead or an aged paper roll.'), true]
            ],
            q('Máy in hoá đơn không dùng mực nên không có chỗ đổ thêm mực. Nếu chữ bị nhạt, cần kiểm tra xem đầu nóng có bị dơ, chưa đủ nóng hay cuộn giấy đã để lâu.',
              'Receipt printers use no ink, so there is nothing to refill. Faint print means checking whether the printhead is dirty or underheated, or the paper roll is old.'),
            { svg: figP2, alt: q('Máy in hoá đơn nhả tờ giấy có chữ rất mờ nhạt ở bên trái, cạnh ô dấu hỏi ở bên phải.', 'A receipt printer outputting a very faint receipt on the left, beside a question mark box on the right.') }),
          mc('c8ct-p3', 'what-if',
            q('Giả sử cô thu ngân lắp cuộn giấy hoá đơn lộn mặt, quay mặt có lớp phủ ra xa đầu nóng. Tờ giấy chạy ra sẽ thế nào, vì sao?',
              'Suppose the cashier loads a receipt roll upside down so the coated side faces away from the heated head. What comes out, and why?'),
            [
              [q('Gần như trắng trơn, vì mặt chạm đầu nóng không có lớp phủ để phản ứng', 'Nearly blank, because the side touching the head has no coating to react'),
                q('Đa số giấy hoá đơn chỉ tráng lớp phủ ở một mặt; lắp lộn mặt thì đầu nóng chạm vào mặt giấy thường không có chất phản ứng.', 'Most receipt paper is coated on one side only; loaded backward, the head touches plain paper with nothing to react.'), true],
              [q('Chữ vẫn đen đậm y như cũ, chỉ bị in ngược từ phải sang trái trên tờ giấy', 'Letters print just as dark as usual, only mirrored backward from right to left'),
                q('Mặt giấy đang chạm đầu nóng có chất gì để đổi màu không?', 'Does the side touching the hot head have anything that can change colour?')],
              [q('Cả tờ đen thui, vì đầu nóng ép mạnh hơn vô mặt giấy không láng', 'The whole sheet turns black, because the head presses harder on the rough side'),
                q('Muốn hiện màu đen thì cần những chất nào gặp nhau? Mặt này có không?', 'Which substances must meet to make black? Does this side have them?')],
              [q('Chữ vẫn hiện rõ như thường, vì hơi nóng truyền xuyên qua giấy dày sang mặt kia', 'Letters appear as clear as ever, because heat passes through thick paper to the other side'),
                q('Đầu máy chỉ chạm nóng một thoáng. Hơi nóng đó qua tới mặt kia còn đủ làm chảy sáp rõ từng chấm không?', 'The head heats only for an instant. Is enough heat left on the far side to melt clear dots?')]
            ],
            q('Đa số giấy hoá đơn chỉ có lớp phủ trên một mặt. Nếu lắp lộn mặt khiến mặt phủ quay ra xa đầu nóng, mặt chạm đầu nóng không có chất để phản ứng nên tờ giấy chạy ra gần như trắng trơn.',
              'Most receipt paper is coated on only one side. If loaded flipped so the coating faces away from the heated head, the side touching the head cannot react and comes out nearly blank.'),
            { svg: figP3, alt: q('Đầu nóng đỏ sẫm ở trên chạm vào mặt giấy trắng, còn dải lớp phủ kem quay xuống phía dưới; bên phải là ô dấu hỏi.', 'Dark red heated head on top touching the plain white side while the cream coating faces down; question mark box on the right.') }),
          {
            id: 'c8ct-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử cuộn giấy hoá đơn rộng 0,08 m, dài 25 m, lớp phủ nặng 5 g cho mỗi m², trong đó 20% là acid yếu. Cả cuộn có mấy gam acid?',
              'Suppose a receipt roll is 0.08 m wide and 25 m long, its coating weighs 5 g per m², and 20% of that is weak acid. How many grams of acid are in the roll?'),
            figure: { svg: figP4, alt: q('Hai thẻ dữ kiện giả sử: 0,08 m nhân 25 m và 5 g/m², 20%, cùng ô dấu hỏi tính bằng g.', 'Two supposed data tiles: 0.08 m × 25 m and 5 g/m², 20%, plus a question mark box in g.') },
            answer: 2, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 10, feedback: q('Đây là khối lượng của cả lớp phủ. Lớp phủ chỉ toàn acid thôi sao?', 'This is the mass of the whole coating. Is the coating nothing but acid?') },
              { value: 1, feedback: q('Đây là cho 1 m² giấy. Cả cuộn rộng bao nhiêu mét vuông?', 'This is for 1 m² of paper. How many square metres is the whole roll?') },
              { value: 8, feedback: q('Đề hỏi phần acid. Phần acid chiếm bao nhiêu phần trăm?', 'The question asks for the acid. What percentage is acid?') }
            ],
            wrongFeedback: q('Chưa khớp. Con đã dùng đủ mấy con số đề cho chưa?', 'Not yet. Have you used every number in the question?'),
            hint: q('Trải cả cuộn ra thì nó phủ bao nhiêu mét vuông, và mỗi mét vuông mang gì?', 'Unrolled, how many square metres does it cover, and what does each one carry?'),
            explain: q('Diện tích cuộn giấy: 0,08 × 25 = 2 m². Khối lượng lớp phủ: 2 × 5 = 10 g. Khối lượng acid yếu: 10 × 20% = 2 g.',
              'Roll area: 0.08 × 25 = 2 m². Coating mass: 2 × 5 = 10 g. Weak acid mass: 10 × 20% = 2 g.')
          },
          {
            id: 'c8ct-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng sau theo đúng thứ tự xảy ra để một chấm chữ đen hiện lên trên tờ hoá đơn.',
              'Put these five stages in the right order for a single black dot to appear on a receipt.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Tờ giấy trắng chạy tới ngay dưới đầu máy in', 'White receipt paper moves right under the printhead') },
              { text: q('Một chấm nhỏ trên đầu máy được làm nóng lên', 'One tiny spot on the printhead heats up') },
              { text: q('Chất sáp ngay vị trí đó chảy lỏng ra', 'The wax right at that spot melts into liquid') },
              { text: q('Chất màu và acid tan vô sáp, gặp nhau phản ứng', 'Dye and acid dissolve in the wax, meet and react') },
              { text: q('Ngay chỗ đó hiện ra một chấm màu đen rõ', 'A crisp black dot appears right at that spot') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Giấy trắng chạy tới dưới đầu máy, một chấm đầu máy nóng lên làm sáp ngay đó chảy ra, chất màu và acid tan vô sáp gặp nhau phản ứng rồi hiện chấm đen.',
              'White paper reaches the head, a tiny heater warms up, wax melts at that spot, dye and acid dissolve and react, and a black dot appears.')
          },
          mc('c8ct-p6', 'real-world',
            q('Bảng giấy giả sử (sẫm ở 60 tới 95 °C, giữ chữ 0,3 tới 10 năm). Bãi xe cần vé để táp lô nóng: sẫm từ 85 °C trở lên, giữ ít nhất 1 năm. Chọn loại nào?',
              'The table lists four supposed papers (darkens at 60 to 95 °C, lasts 0.3 to 10 years). A parking lot needs tickets for hot dashboards: darkening only from 85 °C up and lasting at least 1 year. Which fits?'),
            [
              [q('Giấy A, vì giữ chữ được tới 10 năm, lâu nhất trong bốn loại', 'Paper A, because text lasts 10 years, the longest of all four'),
                q('Giấy A giữ chữ lâu thiệt. Còn cột sẫm màu thì sao?', 'Paper A keeps text for ages. What about its darkening column?')],
              [q('Giấy B, vì chịu nóng cao nhất, tới 95 °C mới bắt đầu sẫm', 'Paper B, because it tolerates heat best, darkening at 95 °C'),
                q('Giấy B chịu nóng tốt. Còn cột giữ chữ thì sao?', 'Paper B stands heat well. What about how long its text lasts?')],
              [q('Giấy C, vì chỉ sẫm từ 90 °C trở lên và giữ chữ được 3 năm', 'Paper C, darkening only from 90 °C up and lasting 3 years'),
                q('Giấy C đạt cả hai: tới 90 °C mới sẫm (cần từ 85 °C) và giữ chữ 3 năm (cần ít nhất 1 năm).', 'Paper C meets both: it darkens only at 90 °C (85 °C or more needed) and lasts 3 years (at least 1 needed).'), true],
              [q('Giấy D, vì bắt đầu sẫm sớm ở 60 °C và giữ chữ được 0,3 năm', 'Paper D, darkening early at 60 °C and lasting 0.3 years'),
                q('Con so từng số của giấy D với hai điều kiện: số nào đạt?', 'Compare each number of paper D with the two rules: which one passes?')]
            ],
            q('Bãi xe cần giấy chỉ sẫm từ 85 °C trở lên và giữ chữ ít nhất 1 năm. Giấy A và D sẫm quá sớm (65 °C, 60 °C), giấy B phai quá nhanh (0,5 năm); chỉ giấy C (90 °C; 3 năm) đạt cả hai.', 'The car park needs paper that darkens only at 85 °C or more and keeps text at least 1 year. Papers A and D darken too early (65 °C, 60 °C) and B fades too fast (0.5 year); only paper C (90 °C; 3 years) meets both.'),
            { svg: figP6, alt: q('Bảng bốn loại giấy giả sử: A 65 °C, 10 năm; B 95 °C, 0,5 năm; C 90 °C, 3 năm; D 60 °C, 0,3 năm.', 'Table of four supposed papers: A 65 °C, 10 yr; B 95 °C, 0.5 yr; C 90 °C, 3 yr; D 60 °C, 0.3 yr.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống giả sử về cách cất hoá đơn ở hai tiệm, thử tác động của ánh sáng và khuyên em nhỏ khi định hơ hoá đơn trên bếp.',
          'Three supposed situations about storing receipts at two shops, testing light exposure, and advising a sibling about open flame.'),
        questions: [
          mc('c8ct-a1', 'real-world',
            q('Giả sử hai tiệm dùng cùng máy, cùng giấy và cùng cất tủ: tiệm trái nhét bìa nhựa dẻo, 6 tháng chữ mờ; tiệm phải để phong bì giấy, còn rõ. Nghi gì và kiểm sao?',
              'Suppose two shops share identical printers, paper and drawers: left stores receipts in soft plastic sleeves and fades in 6 months; right uses paper envelopes and stays clear. What to suspect and test?'),
            [
              [q('Nghi tủ tiệm trái bị ẩm; mở cửa tủ tiệm trái ra phơi nắng một buổi rồi kết luận', 'Suspect a damp drawer on the left; leave it open in sunlight for a morning to test'),
                q('Phơi nắng có đổi thêm nhiệt và ánh sáng không? Còn sự khác biệt rõ nhất giữa hai tiệm là thứ gì bọc hoá đơn?', 'Sunlight adds heat and light too. What is the clearest difference in what wraps the receipts at each shop?')],
              [q('Nghi máy in tiệm trái sắp hết mực; mua ngay một máy in mới về thay cho tiệm trái', 'Suspect the left shop’s printer is low on ink; buy a brand-new printer right away'),
                q('Máy này có dùng mực không? Hai tiệm khác nhau ở chỗ nào?', 'Does this machine use ink? What differs between the two shops?')],
              [q('Nghi tiệm phải viết đè bút bi lên hoá đơn; chỉ hỏi nhân viên hai tiệm rồi ghi nhận', 'Suspect the right shop traces text with pen; just ask staff at both shops and record answers'),
                q('Hỏi miệng không kiểm chứng trực tiếp nguyên nhân làm chữ mờ. Thứ gì bọc quanh hoá đơn ở tiệm trái khác tiệm phải?', 'Asking staff does not test the cause directly. What covers the left shop’s receipts differently?')],
              [q('Nghi bìa nhựa dẻo; lấy giấy in cùng ngày, nửa để bìa nhựa, nửa phong bì, cùng tủ so mỗi tháng', 'Suspect plastic sleeves; split same-day receipts half in plastic, half in paper, same drawer, check monthly'),
                q('Chia hoá đơn in cùng ngày làm hai nhóm (bìa nhựa và phong bì giấy) để chung một tủ rồi so mỗi tháng kiểm tra trực tiếp bìa nhựa.', 'Splitting same-day receipts between plastic sleeves and paper envelopes in the same drawer and checking monthly directly tests the sleeves.'), true]
            ],
            q('Sự khác biệt rõ nhất là bìa nhựa dẻo. Để kiểm tra chắc chắn, lấy hoá đơn in cùng ngày, chia nửa để bìa nhựa dẻo, nửa để phong bì giấy, cất chung một tủ rồi so độ đậm mỗi tháng.',
              'The clear difference is the soft plastic sleeve. To test it, split same-day receipts half into plastic sleeves and half into paper envelopes in the same drawer, comparing darkness monthly.'),
            { svg: figA1, alt: q('Khung chia đôi: bên trái hoá đơn chữ mờ trong bìa nhựa xanh, bên phải hoá đơn chữ rõ trong phong bì kem; ô dấu hỏi bên phải.', 'Split frame: faded receipt in blue plastic sleeve on left, clear receipt in cream paper envelope on right; question mark box on right.') }),
          mc('c8ct-a2', 'real-world',
            q('Giả sử nhóm con muốn biết ánh sáng có làm chữ hoá đơn mau phai không. Cách so nào công bằng nhất?',
              'Suppose your group wants to test whether light makes receipt text fade faster. Which comparison is fairest?'),
            [
              [q('Đặt một tờ dưới bóng đèn nóng sát rạt, còn tờ kia cất trong ngăn mát tủ lạnh', 'Place one sheet right beside a hot lamp, and keep the other inside a cool fridge'),
                q('Ở đây thay đổi luôn cả nhiệt độ lẫn ánh sáng. Nếu chữ phai thì sao biết do ánh sáng hay do nhiệt?', 'Temperature and light both changed here. How could you tell whether light or heat caused fading?')],
              [q('Nhiều tờ in cùng lúc, cùng phòng nhiệt độ, nửa bọc giấy đen, nửa dưới đèn, so mỗi tuần', 'Many same-time sheets, same room temperature, half in black paper, half under one lamp, check weekly'),
                q('Giữ giống nhau máy in, thời điểm, nhiệt độ phòng và dùng nhiều tờ, chỉ đổi việc có hay không có ánh sáng rồi so mỗi tuần là công bằng.', 'Keeping print batch, room temperature and multiple sheets matched while changing only light exposure across weekly checks is fair.'), true],
              [q('Chỉ lấy một tờ hoá đơn dán ngoài cửa sổ nắng một ngày, thấy nhạt đi là đủ kết luận', 'Tape just one receipt to a sunny window for one day and conclude if it fades'),
                q('Cửa sổ nắng thì vừa sáng vừa nóng. Con biết do cái nào không, và một tờ đã đủ chưa?', 'A sunny window is both bright and hot. Can you tell which did it, and is one sheet enough?')],
              [q('Lấy hoá đơn siêu thị để dưới đèn, còn hoá đơn nhà sách bọc giấy đen để cùng phòng', 'Put a supermarket receipt under the lamp and a bookstore receipt wrapped in black paper'),
                q('Hai tiệm có thể dùng hai loại giấy phủ khác nhau. Muốn so ánh sáng thì hai nhóm phải dùng giấy thế nào?', 'Different stores may use different receipt paper coatings. Should both groups start with matching paper?')]
            ],
            q('Muốn so công bằng ảnh hưởng của ánh sáng, cần dùng nhiều tờ in cùng lúc, để cùng phòng cùng nhiệt độ, chia nửa bọc giấy đen kín sáng và nửa để dưới cùng một bóng đèn, rồi so mỗi tuần.',
              'For a fair test of light, use multiple sheets printed together in the same room at the same temperature, wrapping half in black paper and leaving half under one lamp, comparing weekly.'),
            { svg: figA2, alt: q('Bóng đèn sáng ở trên chiếu xuống hai tờ giấy: bên trái bọc giấy đen, bên phải để trần có chữ; ô dấu hỏi bên phải.', 'A lamp overhead shining on two sheets: left wrapped in black paper, right exposed with text; question mark box on right.') }),
          {
            id: 'c8ct-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ nghe nói giấy hoá đơn gặp nóng sẽ đen nên định cầm tờ hoá đơn hơ trên bếp ga cho vui. Con sẽ trả lời em thế nào?',
              'Your younger sibling hears receipts darken with heat and wants to hold one over a gas stove for fun. What would you tell them?'),
            figure: { svg: figA3, alt: q('Khung trung tính vẽ tờ hoá đơn đặt gần hình bếp có ngọn lửa xám và ô dấu hỏi ở bên phải.', 'A neutral frame showing a receipt near a stove flame outline and a question mark box on the right.') },
            points: [
              q('Đừng hơ bếp ga vì giấy rất dễ bén lửa và làm phỏng tay.', 'Never hold over a stove: paper catches fire fast and can burn hands.'),
              q('Muốn thử thì đặt giấy trên bàn rồi lấy móng tay quẹt mạnh một đường.', 'To see it safely, lay the paper on a desk and scratch firmly with a nail.'),
              q('Đừng ngậm giấy và nhớ hỏi trước kẻo lấy nhầm hoá đơn má còn cần.', 'Never put it in your mouth, and ask first so you do not ruin a needed receipt.')
            ],
            model: q('Đừng hơ lên bếp ga em ơi, giấy bén lửa nhanh lắm, dễ phỏng tay. Nếu muốn xem nó hiện màu thì hỏi má xin tờ không dùng nữa, đặt lên bàn rồi lấy móng tay quẹt mạnh một đường là thấy ngay, và nhớ đừng ngậm giấy nhé.',
              'Do not hold it over the gas stove—paper catches fire fast and can burn your hand. Ask Mum for an unwanted receipt, lay it on a desk, and scratch firmly with your fingernail to see the mark safely, and never put it in your mouth.'),
            explain: q('Câu khuyên đủ ý gồm ba phần: không hơ lửa (cháy giấy, phỏng tay), cách thử an toàn trên bàn bằng móng tay quẹt mạnh, và nhớ không ngậm giấy cũng như hỏi người lớn trước.',
              'A complete reply covers three points: no stove flame (fire and burns), the safe fingernail scratch test on a desk, and never putting receipts in your mouth plus asking before using one.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà: xin người lớn hai tờ hoá đơn không cần nữa. Đặt lên bàn, lấy móng tay quẹt nhanh một đường ở mặt trước và một đường ở mặt sau, ghi mặt nào hiện vệt. Cắt mỗi tờ làm đôi, một nửa kẹp trong sách, một nửa dán cạnh cửa sổ; hai tuần sau so lại, kẻ bảng và viết 2 câu nói mặt nào có lớp phủ và dựa vô dấu hiệu nào.',
          'At-home task: ask an adult for two unwanted receipts. Lay them on a desk, quickly scratch one line with your fingernail on the front and one on the back, and note which side darkens. Cut each sheet in half, tuck one half inside a book and tape the other by a window; compare after two weeks in a table and write 2 sentences on which side has the coating and your clue.')
      },
      review: {
        cards: [
          { id: 'c8ct-r1', front: q('Lớp phủ trên đa số giấy hoá đơn gồm ba thành phần nào?', 'What three ingredients sit inside the coating on most receipt paper?'),
            back: q('Một mặt giấy được phủ lớp mỏng gồm chất màu chưa hiện, một acid yếu và chất sáp. Khi còn ở thể rắn, chất màu và acid không trộn vô nhau nên giấy vẫn trắng.', 'One side carries a thin coating of hidden dye, a weak acid, and wax. While solid, the dye and acid stay apart so the paper stays white.') },
          { id: 'c8ct-r2', front: q('Máy in hoá đơn không có mực làm cách nào tạo ra chữ màu đen?', 'How does an inkless receipt printer produce black letters?'),
            back: q('Đầu máy in có một hàng chấm nóng li ti. Chấm nào nóng lên thì chất sáp ngay chỗ đó chảy ra, chất màu và acid tan vô sáp gặp nhau phản ứng tạo chấm đen; nhiều chấm ghép thành chữ.', 'The printhead has a row of tiny heaters. Heated spots melt the wax, letting dye and acid dissolve, meet and react to form black dots that build letters.') },
          { id: 'c8ct-r3', front: q('Chất sáp trong lớp phủ giấy hoá đơn thường nóng chảy ở khoảng nhiệt độ nào?', 'Around what temperature range does the wax in receipt coatings usually melt?'),
            back: q('Theo tài liệu Cơ quan Bảo vệ Môi trường Mỹ (2015), chất sáp trong giấy hoá đơn thường nóng chảy ở khoảng 45 tới 65 °C, thấp hơn nhiều nhiệt độ làm giấy cháy.', 'According to the US EPA (2015), the wax in receipt coatings usually melts around 45 to 65 °C, far below the temperature that burns paper.') },
          { id: 'c8ct-r4', front: q('Nếu in đúng máy và cất đúng cách, chữ trên hoá đơn thường giữ được bao lâu?', 'When printed and stored properly, how long does receipt text usually last?'),
            back: q('Theo tài liệu tham khảo (US EPA 2015 dẫn hãng giấy Koehler), in đúng máy và cất đúng cách thì chữ thường giữ rõ được khoảng 5 tới 10 năm.', 'According to the US EPA (2015, citing Koehler), properly printed and stored receipts usually stay readable for about 5 to 10 years.') },
          { id: 'c8ct-r5', front: q('Cần nhớ quy tắc an toàn nào với giấy hoá đơn và máy in hoá đơn?', 'What safety rules apply to receipt paper and thermal printers?'),
            back: q('Không hơ giấy hoá đơn trên lửa vì giấy rất dễ cháy và gây phỏng; không thò tay vô đầu máy in mới chạy vì còn nóng; không ngậm hay nhai tờ hoá đơn.', 'Never hold receipts over a flame (fire and burns), keep fingers off freshly used hot printheads, and never put receipts in your mouth.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
