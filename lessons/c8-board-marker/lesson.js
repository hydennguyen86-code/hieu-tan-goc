/* Lesson: c8-board-marker — Bút lông bảng: sao cây này lau sạch, cây kia lau hoài không ra? /
 * Board markers: why does one wipe off and its twin never does?:
 * cảnh thật: con chơi trò cô giáo, viết đầy bảng trắng ở phòng khách; lúc lau nửa bảng sạch
 * bong, nửa kia chữ còn y nguyên; hai cây bút giống hệt nhau, một ghi "bút lông bảng", một
 * ghi "bút lông dầu"; mực của cả hai gồm cồn làm dung môi, hạt màu và một chút nhựa; nhựa tan
 * trong cồn nên mực lỏng, viết lên bảng thì cồn bay hơi mau để lại màu và nhựa; ở bút lông
 * dầu nhựa khô bám chặt mặt bảng giữ hạt màu; mực bút lông bảng có thêm chất chống dính trơn
 * như dầu, khi cồn bay đi chất này nằm thành lớp mỏng sát mặt bảng, màu nằm bên trên nên lau
 * sạch; số thật: dung môi 40%–90% khối lượng, chất chống dính 1%–25% khối lượng (bằng sáng chế
 * Mỹ 4256494, 1981). Bài mở rộng phần Dung dịch (KHTN 8).
 *
 * Kĩ năng đo:
 * - c8-gn-why: c8gn-c1 c8gn-p1 c8gn-p2 c8gn-p3 c8gn-a1
 * - c8-gn-act: c8gn-c2 c8gn-p4 c8gn-p5 c8gn-p6 c8gn-a2 c8gn-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Kit Chapman, RSC Education, 2022,
 *   https://edu.rsc.org/everyday-chemistry/how-do-whiteboard-markers-work/4016592.article [trích]:
 *   hai loại bút cấu tạo gần giống nhau; dung môi thường là cồn dễ bay hơi; bút lông dầu có nhựa
 *   bám mặt bảng, bút bảng có chất chống dính trơn; trên giấy và vải cả hai đều thấm vô lỗ.
 * - Bằng sáng chế Mỹ 4256494, 1981, https://patents.google.com/patent/US4256494A/en [trích]:
 *   dung môi khoảng 40–90% khối lượng mực; chất tách/chống dính khoảng 1–25% khối lượng, tạo
 *   lớp màng mỏng trên mặt nhẵn khi viết.
 * - Featonby và Dovalová, Physics Education, 2022,
 *   https://iopscience.iop.org/article/10.1088/1361-6552/ac3ed4 [trích]:
 *   nước không làm tan nét bút lông dầu, dung môi có cồn thì tan; nét bút bảng dính yếu trên mặt nhẵn.
 * - National Geographic, George Zaidan, https://www.youtube.com/watch?v=xKsi3i4zTfs [đọc phần đầu
 *   lời thoại, chỉ đối chiếu, không đưa vô bài]: khi cồn bay, chất chống dính nằm sát bảng, màu nằm trên.
 * - Vern’s Desk (video tiếng Anh, xác minh 2027-01-01),
 *   https://www.youtube.com/watch?v=-68XtLZ0YtA [đọc trọn lời thoại]: hai loại mực, chất chống dính,
 *   mẹo tô đè; không dùng câu "bám mãi mãi" hay "keo siêu dính".
 * - Bảng Viết Bavico (video tiếng Việt, xác minh 2027-01-01),
 *   https://www.youtube.com/watch?v=uyRbb8lM6V8 [đọc trọn lời thoại]: phân biệt hai cây bút, tô đè
 *   bút lông bảng lên nét bút lông dầu rồi lau; không khen hiệu bút nào.
 *
 * Quy ước số liệu: nét mẫu 4 lượt và 6 ca trò 1, thí nghiệm 20 nét (10 nét 2 tuần vs 10 nét hôm nay)
 * ở c8gn-c2, lọ mực 60% cồn còn 8 g ở c8gn-p4, bảng 4 cây bút A–D (2 tới 14 ngày; 200 tới 900 m) ở
 * c8gn-p6, hai lớp học ở c8gn-a1 và thử khăn vải vs miếng mút ở c8gn-a2 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-board-marker/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, poly = D.poly,
    board = D.board, marker = D.marker, cloth = D.cloth, inkLayer = D.inkLayer;

  var INK = '#0f172a', BLUE = '#1d4ed8', ALC = '#38bdf8', RESIN = '#92400e',
    SLIP = '#facc15', SLIP_S = '#ca8a04', CLOTH = '#94a3b8', CLOTH_S = '#475569',
    BOARD = '#ffffff', BORDER = '#64748b', RED = '#dc2626', GREEN = '#15803d',
    AMBER = '#d97706', BG = '#f8fafc', LINE = '#334155';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|m|cm|lượt|ngày|tuần|phút|nét|lớp|câu|lần)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (g|m|cm|wipes?|passes?|days?|weeks?|min|minutes?|lines?|strokes?|layers?|cases?|times?)(?![a-z])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 4.5); }

  /* ---------- hook figure: half-wiped whiteboard + ? ---------- */
  var figHook = card(
    rect(16, 20, 178, 146, BG, BORDER, 1.8, 10) +
    board(28, 42, 154, 102) +
    path('M105,44 V142', '#cbd5e1', 1.8, ' stroke-dasharray="4 3"') +
    cloth(48, 76, 36, 24) +
    path('M118,74 H168 M118,96 H162 M118,118 H170', BLUE, 5) +
    go(198, 94, 224, 94, BORDER, 4) +
    rect(232, 28, 152, 130, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(308, 108, '?', RED, 40) +
    lab(105, 202, 'nửa sạch', 'half clean', BLUE) +
    lab(308, 202, 'sao khác?', 'why different?', RED),
    238
  );

  /* ---------- learning part 1: ink mix, permanent sticks, board marker slip layer ---------- */
  var figInk = card(
    rect(16, 22, 368, 146, BG, BORDER, 1.8, 10) +
    dot(82, 86, 10, ALC, '#0284c7', 1.5) +
    lab(82, 136, 'cồn', 'alcohol', '#0284c7') +
    dot(200, 86, 10, BLUE, INK, 1.2) +
    lab(200, 136, 'hạt màu', 'pigment', BLUE) +
    dot(318, 86, 12, 'none', RESIN, 3.5) +
    lab(318, 136, 'nhựa', 'resin', RESIN) +
    lab(200, 212, 'cả hai mực đều có ba thứ này', 'both inks share these three', INK),
    252
  );

  var figEvap = card(
    rect(16, 22, 168, 146, BG, BORDER, 1.8, 10) +
    inkLayer(28, 92, 144, { slip: false, alcohol: true, count: 4 }) +
    go(100, 68, 100, 36, ALC, 4) +
    path('M200,18 V172', '#cbd5e1', 2) +
    rect(216, 22, 168, 146, BG, BORDER, 1.8, 10) +
    inkLayer(228, 92, 144, { slip: false, alcohol: false, count: 4 }) +
    lab(100, 212, 'cồn bay mau', 'alcohol dries', '#0284c7') +
    lab(300, 212, 'nhựa bám chặt', 'resin sticks', RESIN),
    252
  );

  var figSlip = card(
    rect(16, 22, 368, 146, BG, BORDER, 1.8, 10) +
    inkLayer(40, 92, 220, { slip: true, count: 5 }) +
    cloth(278, 76, 48, 30) +
    go(332, 90, 364, 90, CLOTH_S, 4) +
    lab(200, 212, 'lớp chống dính vàng ngăn bám', 'yellow slip layer blocks bond', SLIP_S),
    252
  );

  /* ---------- learning part 2: real numbers (40-90% solvent, 1-25% slip) ---------- */
  /* figRealNum: box 1 y=62 h=58 text y=86; box 2 y=132 h=58 text y=154; height 208 */
  var figRealNum = card(
    lab(200, 32, 'Số đo ngoài đời', 'Real measurements', BLUE) +
    rect(14, 62, 372, 58, '#e0f2fe', '#0284c7', 2, 10) +
    lab(200, 86, 'Dung môi: 40–90% mực', 'Solvent: 40–90% mass', BLUE) +
    rect(14, 132, 372, 58, '#fef9c3', SLIP_S, 2, 10) +
    lab(200, 154, 'Chống dính: 1–25% mực', 'Slip agent: 1–25% mass', AMBER),
    208
  );

  var figCompare = card(
    rect(16, 22, 168, 146, BG, BORDER, 1.8, 10) +
    inkLayer(28, 86, 144, { slip: false, count: 4 }) +
    path('M200,18 V172', '#cbd5e1', 2) +
    rect(216, 22, 168, 146, BG, BORDER, 1.8, 10) +
    inkLayer(228, 86, 144, { slip: true, count: 4 }) +
    lab(100, 212, 'lông dầu: bám', 'permanent', RESIN) +
    lab(300, 212, 'bút bảng', 'dry-erase', SLIP_S),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 18, 168, 108, BG, BORDER, 1.8, 10) +
    inkLayer(28, 56, 144, { slip: false, count: 4 }) +
    rect(216, 18, 168, 108, BG, BORDER, 1.8, 10) +
    inkLayer(228, 56, 144, { slip: true, count: 4 }) +
    path('M200,138 V264', '#cbd5e1', 2) +
    lab(100, 168, 'lông dầu bám', 'permanent sticks', RESIN) +
    lab(300, 168, 'có lớp trơn', 'has slip layer', SLIP_S) +
    lab(100, 228, 'cồn 40–90%', '40–90% solvent', '#0284c7') +
    lab(300, 228, 'trơn 1–25%', '1–25% slip', AMBER),
    274
  );

  /* ---------- question figures (NEUTRAL, ONE ? at end) ---------- */
  /* figC1: permanent line overlaid with board marker + ? */
  var figC1 = card(
    rect(16, 22, 214, 144, BG, BORDER, 1.8, 10) +
    board(28, 44, 190, 96) +
    path('M48,96 H168', BLUE, 6) +
    marker(96, 62, '#0284c7', true) +
    rect(246, 36, 136, 114, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'tô đè lên sao lau sạch?', 'why does tracing wipe both?', BLUE),
    248
  );

  /* figC2: 10 old strokes (2 weeks) vs 10 today strokes on same board + ? */
  var figC2 = card(
    rect(16, 22, 214, 144, BG, BORDER, 1.8, 10) +
    board(28, 38, 190, 108) +
    path('M44,68 H108', BLUE, 4.5) + lab(166, 74, '2 tuần', '2 wks', BLUE) +
    path('M44,114 H108', BLUE, 4.5) + lab(166, 120, 'mới', 'fresh', BLUE) +
    rect(246, 36, 136, 114, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'thử cách nào chắc nhất?', 'which test is most reliable?', BLUE),
    248
  );

  /* figP1 (connect): permanent ink on plastic — water cloth vs alcohol cotton + ? */
  var figP1 = card(
    rect(16, 22, 214, 144, BG, BORDER, 1.8, 10) +
    rect(30, 42, 82, 48, '#f1f5f9', BORDER, 1.8, 4) +
    path('M44,66 H98', BLUE, 5) +
    lab(71, 118, 'nước', 'water', '#0284c7') +
    rect(134, 42, 82, 48, '#f1f5f9', BORDER, 1.8, 4) +
    path('M148,66 H202', '#93c5fd', 3, ' stroke-dasharray="5 4"') +
    lab(175, 118, 'cồn', 'alcohol', AMBER) +
    rect(246, 36, 136, 114, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'sao cồn ra còn nước không?', 'why alcohol works, not water?', BLUE),
    248
  );

  /* figP2 (find-error): uncapped marker + water drop + ? */
  var figP2 = card(
    rect(16, 22, 214, 144, BG, BORDER, 1.8, 10) +
    marker(44, 86, BLUE, true) +
    poly('156,56 148,74 164,74', ALC, '#0284c7', 1.4) +
    dot(156, 74, 8, ALC, '#0284c7', 1.4) +
    rect(246, 36, 136, 114, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'nhỏ nước có cứu được bút?', 'can water revive a dry pen?', RED),
    248
  );

  /* figP3 (what-if): marker writing on notebook paper + ? */
  var figP3 = card(
    rect(16, 22, 214, 144, BG, BORDER, 1.8, 10) +
    rect(34, 40, 178, 106, '#fefce8', '#ca8a04', 2, 4) +
    path('M48,68 H198 M48,92 H198 M48,116 H198', '#cbd5e1', 1.5) +
    path('M64,86 Q116,74 176,90', BLUE, 5.5) +
    rect(246, 36, 136, 114, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'viết lên giấy rồi lau sao?', 'what happens on paper?', RED),
    248
  );

  /* figP4 (numeric): 60% alcohol and 8 g dry left -> ? g wet, ZERO answers or intermediates */
  var figP4 = card(
    rect(8, 18, 186, 66, '#e0f2fe', '#0284c7', 2, 10) +
    same(101, 58, '60%', BLUE, 24) +
    rect(206, 18, 186, 66, '#fef3c7', AMBER, 2, 10) +
    same(299, 58, '8 g', AMBER, 24) +
    rect(104, 100, 192, 64, BG, BORDER, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 142, '? g', RED, 28) +
    lab(200, 204, 'lúc ướt nặng mấy gam?', 'wet ink mass in grams?', RED),
    242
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

  /* figP6 (table): 4 supposed board markers A-D, ALL rows neutral white */
  var figP6 = (function () {
    var rows = [
      ['A', '2', '2 ngày', '2 days', '900', '900 m', '900 m'],
      ['B', '14', '14 ngày', '14 days', '200', '200 m', '200 m'],
      ['C', '10', '10 ngày', '10 days', '700', '700 m', '700 m'],
      ['D', '3', '3 ngày', '3 days', '300', '300 m', '300 m']
    ];
    var s = lab(52, 28, 'Bút', 'Pen', INK) +
      lab(176, 28, 'Để tối đa', 'Max days', BLUE) +
      lab(318, 28, 'Viết dài', 'Length', '#0284c7') +
      path('M4,62 H396', BORDER, 2);
    rows.forEach(function (r, i) {
      var y0 = 66 + 64 * i;
      s += rect(4, y0, 392, 60, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-pen="' + r[0] + '" data-days="' + r[1] + '" data-len="' + r[4] + '"') +
        same(52, y0 + 38, r[0], INK) +
        lab(176, y0 + 25, r[2], r[3], INK) +
        lab(318, y0 + 25, r[5], r[6], INK);
    });
    return card(s + lab(200, 350, 'chọn cây bút nào hợp?', 'which marker fits best?', BLUE), 390);
  })();

  /* figA1: left clean board vs right scratched hazy board + ? */
  var figA1 = card(
    rect(16, 22, 214, 144, BG, BORDER, 1.8, 10) +
    board(28, 42, 86, 100) +
    board(130, 42, 86, 100) +
    rect(142, 64, 62, 54, '#dbeafe', 'none', 0, 4) +
    path('M140,70 L204,88 M140,94 L204,76 M140,108 L204,114', BORDER, 1.5) +
    rect(246, 36, 136, 114, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'nghi gì và kiểm thế nào?', 'what to suspect and test?', BLUE),
    244
  );

  /* figA2: cloth vs foam sponge + ? */
  var figA2 = card(
    rect(16, 22, 214, 144, BG, BORDER, 1.8, 10) +
    cloth(40, 68, 56, 36) +
    rect(134, 68, 62, 36, '#fde68a', AMBER, 2, 5) +
    dot(150, 82, 2, AMBER) + dot(168, 92, 2, AMBER) + dot(180, 78, 2, AMBER) +
    rect(246, 36, 136, 114, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'so hai đồ lau sao đều?', 'how to compare fairly?', BLUE),
    244
  );

  /* figA3 (open): STRICTLY NEUTRAL greys + red ? only */
  var figA3 = card(
    rect(20, 28, 208, 128, '#f8fafc', '#64748b', 2, 10) +
    rect(46, 76, 62, 16, '#94a3b8', '#334155', 1.8, 3) +
    poly('108,78 122,82 122,86 108,90', '#475569', '#0f172a', 1.4) +
    path('M128,80 Q136,68 128,58', '#64748b', 2) +
    dot(176, 86, 26, '#e2e8f0', '#475569', 2) +
    rect(246, 36, 136, 114, '#f8fafc', '#64748b', 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', '#dc2626', 38) +
    lab(200, 194, 'nên khuyên em nhỏ ra sao?', 'what should you tell them?', '#0f172a'),
    234
  );

  var altInk = q('Ba thành phần chung của cả hai loại mực: chấm xanh nhạt là cồn, chấm xanh đậm là hạt màu, vòng nâu là nhựa.',
    'Three shared parts of both inks: light blue alcohol dot, dark blue pigment dot, brown resin ring.');
  var altEvap = q('Bên trái cồn bay hơi lên từ lớp mực trên bảng; bên phải khi cồn bay hết, vòng nhựa nâu bám chặt hạt màu vào mặt bảng.',
    'Left: alcohol evaporating from wet ink; right: once dry, brown resin holds dark blue pigment tight to the board.');
  var altSlip = q('Dải vàng mỏng là chất chống dính nằm sát mặt bảng, hạt màu xanh nằm trên nên khăn xám gạt đi dễ dàng.',
    'A thin yellow slip layer sits on the whiteboard under the pigment so the grey cloth sweeps it right off.');
  var altCompare = q('Bên trái mực bút lông dầu có nhựa bám thẳng mặt bảng; bên phải mực bút lông bảng có dải vàng chống dính lót bên dưới.',
    'Left: permanent ink resin sticks right to the board; right: board-marker ink sits on a yellow slip layer.');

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
    id: 'c8-board-marker',
    version: 1,
    minutes: 30,
    summary: q('Mở rộng bài Dung dịch: cũng mực xanh, sao bút lông bảng lau sạch còn bút lông dầu bám lì?',
      'Extension of Solutions: same blue ink, so why does a board marker wipe off while its twin sticks?'),
    terms: [
      q('dung dịch', 'solution'),
      q('dung môi', 'solvent'),
      q('chất tan', 'solute'),
      q('bay hơi', 'evaporation'),
      q('phần trăm khối lượng', 'mass percent'),
      q('biến đổi vật lí', 'physical change')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bảng Viết Bavico', verified: '2027-01-01', title: q('Lỡ viết bút lông dầu lên bảng trắng thì làm sao?', 'Used the wrong marker on a whiteboard? (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=uyRbb8lM6V8' },
      { kind: 'video', lang: 'en', source: 'Vern’s Desk', verified: '2027-01-01', title: q('Bên trong mực bút lông bảng (tiếng Anh)', 'How dry erase markers work'), url: 'https://www.youtube.com/watch?v=-68XtLZ0YtA' }
    ],
    steps: {
      hook: {
        scenario: q('Con chơi trò cô giáo, viết đầy cái bảng trắng treo ở phòng khách. Tới lúc lau thì nửa bảng sạch bong, nửa kia chữ còn y nguyên. Coi lại mới thấy hai cây bút giống hệt nhau: một ghi “bút lông bảng”, một ghi “bút lông dầu”.',
          'You play teacher and fill the living-room whiteboard. Half wipes clean, while the other half stays stuck tight. Two twin blue pens sit on the tray: one says “dry-erase” and one says “permanent”.'),
        prompt: q('Cũng mực xanh, cũng nắp xanh, sao cây này lau sạch còn cây kia lau hoài không ra?',
          'Both have blue ink and blue caps—why does one wipe off while the other stays stuck?'),
        figure: { svg: figHook, alt: q('Bảng trắng có nửa bên trái đã lau sạch bằng khăn xám, nửa bên phải còn nguyên nét xanh, mũi tên chỉ sang ô dấu hỏi.',
          'A whiteboard wiped clean on the left with a grey cloth while blue strokes remain on the right, arrow pointing to a question mark.') },
        options: [
          { text: q('Vì mực bút lông bảng pha loãng bằng nước lã nên khô xong tự rơi khỏi bảng', 'Because dry-erase ink is thinned with plain water so it falls off once dry') },
          { text: q('Vì mực bút lông bảng có thêm chất chống dính lót sát mặt bảng nên không bám', 'Because dry-erase ink adds a slip layer right on the board so ink will not stick') },
          { text: q('Vì mặt bảng trắng trơn láng quá nên mực nào viết lên cũng chỉ nằm hờ bên trên, lau là ra', 'Because a whiteboard is so smooth that any ink at all just sits loosely on top and wipes right off') }
        ],
        answer: 1,
        reveal: q('Đa số mực của hai cây đều dùng cồn làm dung môi, hạt màu và chút nhựa. Riêng mực bút lông bảng có thêm chất chống dính nằm thành lớp mỏng sát mặt bảng khi cồn bay đi, nên hạt màu không bám chặt và lau là sạch.',
          'Most inks of both pens share alcohol solvent, pigment and resin. Dry-erase ink adds a slip agent that forms a thin layer on the board as alcohol dries, keeping pigment loose to wipe away.')
      },
      explore: {
        intro: q('Nét bút lông bảng khô 1 phút lau 4 lượt sạch và 6 ca trò 1 đều là giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả; mỗi câu chỉ tính lần đoán đầu.',
          'The 4-wipe model line dried for 1 minute and all 6 cases in game 1 are supposed models. Pick a case, guess first, then see the result; only your first guess counts.'),
        widget: 'c8-board-marker/lab',
        tasks: [
          { id: 'c8gn-t1', auto: true, text: q('Mở Lau ít lượt hơn hay nhiều lượt hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Fewer wipes or more wipes? Get 4 cases right on the first guess.') },
          { id: 'c8gn-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'c8gn-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm số lượt lau ít hơn, nhiều hơn hay vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes take fewer, more, or the same wipes?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Trong giọt mực có gì khiến một cây bám chặt, một cây lau sạch?', 'What inside the ink makes one pen stick and the other wipe clean?'),
            items: [
              { svg: figInk, alt: altInk,
                text: q('Đa số mực cả hai bút đều là **dung dịch** gồm cồn làm **dung môi**, hạt màu và chút nhựa.', 'Most inks in both pens are a **solution** of alcohol **solvent**, pigment and a little resin.') },
              { svg: figEvap, alt: altEvap,
                text: q('Nhựa tan trong cồn nên mực lỏng; viết lên bảng thì cồn **bay hơi** mau, nhựa bút lông dầu bám chặt bảng.', 'Resin dissolves in alcohol; on the board alcohol **evaporates** fast and permanent-pen resin grips tight.') },
              { svg: figSlip, alt: altSlip,
                text: q('Mực bút bảng thêm chất chống dính trơn nằm sát mặt bảng, màu nằm trên nên khăn gạt đi sạch.', 'Board-marker ink adds a slip agent against the board; pigment sits on top and wipes cleanly off.') },
              { svg: figCompare, alt: altCompare,
                text: q('Nhờ lớp trơn mỏng này, hai cây bút giống hệt nhau lại cho hai kết quả lau ngược hẳn nhau.', 'Thanks to that thin slip layer, two twin markers behave in opposite ways when wiped.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Mực bút bảng loãng hơn nên dễ lau? Không: đa số hai loại mực gần giống nhau, khác nhau chủ yếu ở chất chống dính.', 'Is board ink just thinner? No: most inks are similar; the key difference is the slip agent.') },
          { type: 'callout', kind: 'myth', text: q('Mặt bảng trắng tự đẩy mực ra? Không: trên đúng tấm bảng đó, mực bút lông dầu vẫn bám chặt không lau ra.', 'Does the board repel ink? No: on that exact same board, permanent marker ink still sticks tight.') },
          {
            type: 'check',
            question: mc('c8gn-c1', 'explain',
              q('Giả sử con lỡ viết bút lông dầu lên bảng, khô rồi. Cô bảo lấy bút lông bảng tô đè lên rồi lau liền thì sạch cả hai lớp. Vì sao?',
                'Suppose you write on the whiteboard with a permanent marker and it dries. Your teacher traces over it with a board marker and wipes both away. Why?'),
              [
                [q('Vì ngòi bút lông bảng rất cứng nên cào xước luôn lớp mực cũ khỏi mặt bảng', 'Because the board-marker nib is hard enough to scrape old ink off the board'),
                  q('Ngòi nỉ mềm có cào nổi lớp nhựa cứng không? Trong mực mới có những gì?', 'Can a soft felt tip scratch off hard resin? What is in the new ink?')],
                [q('Vì nét mới còn ướt nặng hơn, đè lên kéo tróc nét cũ ra khỏi bảng', 'Because the fresh wet line is heavier and drags the old line off the board'),
                  q('Nếu nhỏ nước lên nét cũ cho nặng thêm thì có tróc không? Mực mới có gì mà nước không có?', 'Would a drop of water, just as heavy, lift it? What does the new ink have that water lacks?')],
                [q('Vì cồn trong mực mới làm tan nhựa cũ và chất chống dính lót vô nên lau sạch', 'Because fresh alcohol dissolves old resin while slip agent lifts both off'),
                  q('Cồn trong mực mới hoà tan lại lớp nhựa cũ (biến đổi vật lí), còn chất chống dính giúp khăn cuốn cả hai lớp mực đi.', 'Fresh alcohol redissolves the dried resin while the slip agent lets the cloth wipe both layers away.'), true]
              ],
              q('Cồn trong mực bút lông bảng hoà tan lại lớp nhựa đã khô của nét bút lông dầu. Chất chống dính lót giữa mực với mặt bảng nên khi lau liền, cả hai lớp mực cùng trôi sạch.',
                'Alcohol in the fresh board marker redissolves the dried permanent-ink resin, and the slip agent keeps it from gripping so both layers wipe off together.'),
              { svg: figC1, alt: q('Bảng trắng có nét xanh đậm và cây bút lông bảng đang tô đè lên bên trái, cạnh ô dấu hỏi bên phải.', 'A whiteboard with a dark blue stroke being traced over by a board marker on the left, beside a question mark.') })
          },
          {
            type: 'chain',
            title: q('Tỉ lệ các thành phần trong mực bút lông bảng ngoài đời', 'Real proportions inside whiteboard-marker ink'),
            items: [
              { svg: figRealNum, alt: q('Hai thẻ số liệu thật theo bằng sáng chế Mỹ 1981: dung môi chiếm 40% tới 90% khối lượng mực; chất chống dính chiếm 1% tới 25%.', 'Two real measurement cards from a 1981 US patent: solvent is 40% to 90% by mass; slip agent is 1% to 25%.'),
                text: q('Theo một bằng sáng chế năm 1981: dung môi chiếm 40%–90% **khối lượng** mực, chất chống dính 1%–25%.', 'A 1981 patent lists solvent at 40%–90% of the ink **by mass** and slip agent at 1%–25%.') },
              { svg: figEvap, alt: altEvap,
                text: q('Dung môi cồn bay hơi chỉ là **biến đổi vật lí**; phần nhỏ chất chống dính đủ giúp mực không bám bảng.', 'Alcohol drying is a **physical change**; a modest share of slip agent keeps pigment off the board.') },
              { svg: figCompare, alt: altCompare,
                text: q('Đa số các hãng pha theo nguyên tắc này, nhưng mỗi loại bút có tỉ lệ chất tan và dung môi riêng.', 'Most makers follow this principle, though each pen uses its own solute and solvent ratio.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8gn-c2', 'real-world',
              q('Giả sử nhóm con muốn biết nét bút lông bảng để lâu ngày có khó lau hơn nét mới không. Cách thử nào chắc nhất?',
                'Suppose your group wants to test if older board-marker strokes are harder to erase than fresh ones. Which test is most reliable?'),
              [
                [q('Cùng bảng, một bút kẻ 20 nét (10 nét 2 tuần, 10 nét hôm nay), dùng một khăn đếm lượt', 'Same board, one pen, 20 lines (10 at 2 weeks, 10 today), same cloth, count wipes used'),
                  q('Giữ nguyên bảng, cây bút, khăn và người lau, so 10 nét 2 tuần với 10 nét mới bằng đếm lượt giúp tách riêng tác động của thời gian.', 'Keeping board, pen, cloth and wiper fixed while counting wipes on 10 aged vs 10 fresh lines cleanly isolates time.'), true],
                [q('Lau thử đúng một nét viết từ tuần trước, thấy phải chà mỏi tay là ghi kết luận luôn', 'Wipe just one line from last week, feel how hard it is to scrub, and conclude right away'),
                  q('Chỉ thử một nét cũ mà không đối chiếu với nhóm nét mới thì làm sao biết khó hơn bao nhiêu?', 'Testing only one old line with no fresh group cannot prove how much harder it is.')],
                [q('Kẻ nét cũ bằng bút xanh trên bảng cũ, còn nét mới kẻ bằng bút đỏ trên bảng mới mua', 'Draw old lines in blue on an old board, and fresh lines in red on a brand-new board'),
                  q('Đổi cả màu bút lẫn độ mới của bảng thì khó lau hơn là do thời gian hay do bảng cũ?', 'Both pen and board changed here. How could you tell which one caused the difference?')],
                [q('Đi hỏi các bạn trực nhật hay lau bảng cuối tuần xem nét cũ thường lau có cực hơn không', 'Ask classmates who wipe the classroom board each week whether older marks feel harder to erase'),
                  q('Cảm giác nhớ lại của các bạn có thay cho phép đếm lượt lau công bằng trên cùng tấm bảng không?', 'Do classmates’ memories replace a fair wipe-count test on the same board?')]
              ],
              q('Thử nghiệm chắc nhất dùng cùng tấm bảng và một cây bút kẻ 20 nét (10 nét để 2 tuần, 10 nét mới kẻ hôm nay), cùng một khăn và một người lau, rồi đếm số lượt tới lúc sạch.',
                'The most reliable test draws 20 lines with one pen on the same board (10 aged 2 weeks, 10 fresh today) and counts wipes to clean them using the same cloth and person.'),
              { svg: figC2, alt: q('Tấm bảng trắng chia hai hàng nét xanh: hàng trên ghi 2 tuần, hàng dưới ghi hôm nay; bên phải là ô dấu hỏi.', 'A whiteboard showing blue strokes labelled 2 weeks on top and today below, beside a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Mực có cồn nên dễ cháy, để xa bếp và lửa; không ngửi đầu bút, không vẽ lên da; viết xong nhớ đậy nắp.', 'Ink contains flammable alcohol—keep away from stoves and flames; never sniff tips or draw on skin; recap after use.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hai khung tóm tắt: bút lông dầu có nhựa bám thẳng mặt bảng; bút lông bảng có lớp chống dính vàng (1–25%) và dung môi cồn (40–90%).', 'Two summary panels: permanent ink sticks directly; dry-erase ink sits on a yellow slip layer (1–25%) after 40–90% solvent dries.') },
        keyPoints: [
          { svg: figInk, alt: altInk, text: q('Cả hai mực đều có cồn, hạt màu và chút nhựa.', 'Both inks contain alcohol, pigment, and a little resin.') },
          { svg: figEvap, alt: altEvap, text: q('Cồn bay hơi mau; nhựa bút lông dầu bám chặt bảng.', 'Alcohol dries fast; permanent-pen resin grips the board.') },
          { svg: figSlip, alt: altSlip, text: q('Bút bảng có lớp chống dính vàng giữ màu không bám.', 'Board ink adds a yellow slip layer under pigment.') },
          { svg: figCompare, alt: altCompare, text: q('Dung môi chiếm 40–90%, chất chống dính 1–25% khối lượng.', 'Solvent is 40–90% and slip agent 1–25% by mass.') },
          { svg: figRealNum, alt: altCompare, text: q('Cồn dễ cháy; viết xong đậy nắp, không ngửi hay vẽ da.', 'Alcohol is flammable; recap pens, never sniff or draw on skin.') }
        ],
        links: [
          { lesson: 'c8-solutions', note: q('Nối với bài Dung dịch: cồn là dung môi hoà tan nhựa giúp mực lỏng và trải đều trên bảng.', 'Links to Solutions: alcohol acts as the solvent dissolving resin so ink flows smoothly.') },
          { lesson: 'c8-reactions', note: q('Nối với bài Biến đổi vật lí: cồn bay hơi và nhựa tan lại đều không tạo chất mới.', 'Links to Physical changes: alcohol evaporating and resin redissolving form no new substance.') }
        ]
      },
      practice: {
        questions: [
          mc('c8gn-p1', 'connect',
            q('Nối với bài Dung dịch. Giả sử có nét bút lông dầu trên miếng nhựa: lau bằng khăn ướt nước thì trơ trơ, người lớn lau bằng bông thấm cồn thì ra. Vì sao?',
              'Link to Solutions. Suppose a permanent-marker stroke is on plastic: a wet cloth fails, while an adult wiping with rubbing alcohol cleans it. Why?'),
            [
              [q('Vì nước lạnh hơn cồn nên không đủ ấm để làm chảy nét mực xanh', 'Because water is colder than alcohol and cannot melt the blue stroke'),
                q('Nhúng khăn vô nước ấm thì vết bút lông dầu có ra không?', 'Would a cloth dipped in warm water take the mark off?')],
              [q('Vì nhựa trong mực không tan trong nước mà chỉ tan được trong cồn', 'Because the ink resin does not dissolve in water, yet dissolves in alcohol'),
                q('Nhựa bám chặt trên miếng nhựa không tan trong nước, còn cồn là dung môi hoà tan được nhựa nên cuốn theo hạt màu.', 'The resin does not dissolve in water, whereas alcohol dissolves it and lifts the pigment off.'), true],
              [q('Vì cồn nặng hơn nước nhiều nên ép mạnh hơn lên lớp mực trên miếng nhựa', 'Because alcohol is far heavier than water and presses harder on the ink'),
                q('Vài giọt cồn trên miếng bông có tẩy mực nhờ sức nặng hay nhờ khả năng làm dung môi hoà tan?', 'Does alcohol on a cotton pad remove ink by weight or by dissolving the resin?')],
              [q('Vì bông gòn mềm hơn khăn vải nên chui sâu hơn xuống mặt miếng nhựa', 'Because cotton pads are softer than cloth and reach deeper into plastic'),
                q('Nếu đổi sang nhúng bông gòn vô nước lã thì vết bút lông dầu có ra không?', 'If you dipped that same cotton pad in plain water instead, would the permanent ink come off?')]
            ],
            q('Trong bài Dung dịch, mỗi chất tan chỉ tan trong dung môi phù hợp. Nhựa của mực bút lông dầu không tan trong nước nên khăn ướt bó tay, nhưng tan trong cồn nên bông thấm cồn lau sạch được.',
              'From Solutions, a solute dissolves only in a matching solvent. Permanent-ink resin will not dissolve in water, so water fails, whereas alcohol dissolves the resin and clears the mark.'),
            { svg: figP1, alt: q('Hai miếng nhựa dính nét xanh: bên trái ghi nước vẫn nguyên nét, bên phải ghi cồn nét đã mờ đi; ô dấu hỏi bên phải.', 'Two plastic pieces with blue ink: left labelled water stays solid, right labelled alcohol fades; question mark box on right.') }),
          mc('c8gn-p2', 'find-error',
            q('Bạn Trí nói: “Bút lông bảng quên đậy nắp bị khô là hết màu rồi; nhỏ nước lã vô ruột bút là viết lại như mới.” Bạn Trí nhầm ở đâu?',
              'Tri says: “An uncapped board marker went dry because the colour ran out; add plain water to the core and it writes like new.” Where is Tri wrong?'),
            [
              [q('Ngòi bút bị khô cứng nên mực kẹt lại bên trong; phải ngâm ngòi vô nước nóng cho mềm', 'The tip has dried hard and trapped the ink; it needs a soak in hot water to soften'),
                q('Ngâm nước nóng thì ngòi ướt, nhưng thứ đã bay khỏi mực có quay lại không?', 'Hot water wets the tip, but does it bring back what left the ink?')],
              [q('Hạt màu trong bút đã bay hơi hết ra không khí trước cả khi phần cồn kịp bay đi', 'The pigment evaporated into the air before any of the alcohol could dry out'),
                q('Chữ khô trên bảng rồi thì màu có còn đó không? Vậy thứ gì đã bay đi?', 'When writing dries on the board, is the colour still there? So what left?')],
              [q('Nước lã làm mực loãng quá nên chữ nhạt; phải nhỏ thật ít nước thì bút mới viết đậm', 'Water thins the ink too much, so writing turns pale; just use far fewer drops'),
                q('Dù nhỏ ít hay nhiều, nhựa trong mực có chịu tan vô nước lã không?', 'Few drops or many, will the resin in the ink dissolve in plain water?')],
              [q('Màu còn trong ruột, chỉ cồn bay mất; nhựa không tan trong nước nên không cứu được', 'Pigment is still inside; alcohol dried, and resin will not dissolve in water'),
                q('Hạt màu còn nguyên, chỉ cồn bay hơi làm mực khô đặc; vì nhựa không tan trong nước nên nhỏ nước không hoà tan lại được.', 'The pigment is still there—only alcohol evaporated; since resin does not dissolve in water, water cannot revive it.'), true]
            ],
            q('Quên đậy nắp không làm hết màu mà chỉ làm dung môi cồn bay hơi hết. Nhựa trong mực không tan trong nước lã nên nhỏ nước vào ruột bút không làm mực lỏng lại để viết được.',
              'Leaving the cap off lets alcohol evaporate while pigment stays inside. Because the resin does not dissolve in water, adding plain water cannot make the ink flow again.'),
            { svg: figP2, alt: q('Cây bút lông bảng mở nắp bên cạnh giọt nước màu xanh nhạt ở bên trái, ô dấu hỏi ở bên phải.', 'An uncapped blue board marker beside a light-blue water drop on the left, question mark box on the right.') }),
          mc('c8gn-p3', 'what-if',
            q('Giả sử con lấy bút lông bảng viết lên trang giấy tập, chờ khô rồi lấy khăn lau. Điều gì dễ xảy ra nhất, vì sao?',
              'Suppose you write with a board marker on notebook paper, let it dry, and wipe with a cloth. What is most likely to happen, and why?'),
            [
              [q('Lau không sạch được vì giấy có nhiều lỗ li ti nên mực thấm sâu vô sợi giấy trước khi khô', 'It will not wipe clean because tiny paper pores soak ink into the fibres first'),
                q('Khác mặt bảng nhẵn, giấy xốp nhiều lỗ li ti nên mực lỏng thấm sâu vào sợi giấy trước khi cồn bay hết, khăn không gạt đi được.', 'Unlike a smooth board, porous paper lets liquid ink soak into fibres before drying, so a cloth cannot lift it.'), true],
              [q('Lau sạch bong như bảng trắng vì chất chống dính luôn hoạt động giống nhau trên mọi bề mặt', 'It wipes just as clean as a whiteboard because the slip agent works on every surface'),
                q('Thử so mặt giấy tập với mặt bảng: hai mặt này khác nhau ở điểm nào?', 'Compare notebook paper with a whiteboard: how do the two surfaces differ?')],
              [q('Lau ra được một nửa: màu nằm trên bay đi, chỉ có nhựa còn dính lại nên giấy bóng lên', 'Half wipes off: the colour on top goes, and only resin stays, leaving the paper shiny'),
                q('Lúc mực còn lỏng, giấy hút riêng nhựa hay hút cả giọt mực?', 'While the ink is liquid, does paper soak up only resin or the whole drop?')],
              [q('Giấy thấm hết cồn và nhựa rồi đẩy riêng lớp hạt màu trồi lên mặt trên để thổi là bay', 'Paper absorbs alcohol and resin while pushing dry pigment on top to blow away'),
                q('Khăn giấy thấm nước màu thì màu nằm trên mặt hay vô bên trong?', 'When a tissue soaks up coloured water, does the colour stay on top or go in?')]
            ],
            q('Khác với bảng trắng phẳng nhẵn, giấy tập xốp và có nhiều lỗ nhỏ li ti giữa các sợi giấy. Mực còn ướt thấm sâu vô trong sợi giấy trước khi cồn kịp bay hết nên lau không sạch.',
              'Unlike a smooth whiteboard, paper has tiny pores between fibres. Wet ink soaks deep into the fibres before alcohol dries, so wiping cannot clean it off.'),
            { svg: figP3, alt: q('Trang giấy tập màu vàng nhạt có dòng kẻ và một nét bút lông bảng màu xanh ở bên trái, ô dấu hỏi ở bên phải.', 'A lined notebook page with a blue board-marker stroke on the left, beside a question mark box on the right.') }),
          {
            id: 'c8gn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử mực trong một lọ châm bút có 60% khối lượng là cồn. Đổ hết ra đĩa cho cồn bay sạch thì còn lại 8 g. Lúc còn ướt, lượng mực ấy nặng bao nhiêu gam?',
              'Suppose refill marker ink is 60% alcohol by mass. Pour it on a dish until all alcohol evaporates and 8 g remains. How many grams did the wet ink weigh?'),
            figure: { svg: figP4, alt: q('Hai ô dữ kiện giả sử: 60% cồn và 8 g phần còn lại sau khi khô, cùng ô dấu hỏi khối lượng tính bằng gam.', 'Two supposed data tiles: 60% alcohol and 8 g remaining after drying, plus a question mark box in grams.') },
            answer: 20, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 12, feedback: q('Số này là phần nào của mực: phần bay đi hay cả lọ lúc còn ướt?', 'Which part of the ink is this: what flew off, or all of it when wet?') },
              { value: 4.8, feedback: q('Mực ướt phải nặng hơn hay nhẹ hơn 8 g? Con coi lại phép tính nhé?', 'Should the wet ink weigh more or less than 8 g? Check your step?') },
              { value: 12.8, feedback: q('60% là tính trên khối lượng nào: phần khô hay cả lọ mực lúc ướt?', '60% of which mass: the dry part or all the wet ink?') }
            ],
            wrongFeedback: q('Chưa khớp. 8 g là phần nào của lọ mực, và phần đó ứng với bao nhiêu phần trăm?', 'Not yet. Which part of the ink is the 8 g, and what percent is that part?'),
            hint: q('Cả lọ mực lúc ướt là 100%. Cồn bay hết rồi thì 8 g ứng với phần nào của 100% đó?', 'All the wet ink is 100%. Once the alcohol is gone, which share of that is the 8 g?'),
            explain: q('Cồn chiếm 60% nên phần khô còn lại chiếm 100% − 60% = 40% khối lượng mực lúc ướt. Khối lượng mực lúc ướt là 8 : 0,4 = 20 g.',
              'With 60% alcohol, the dry part left is 100% − 60% = 40% of the wet ink. So the wet ink weighed 8 / 0.4 = 20 g.')
          },
          {
            id: 'c8gn-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng sau theo đúng thứ tự của một nét bút lông bảng từ lúc viết cho tới khi lau sạch.',
              'Put these five stages of a whiteboard-marker stroke in the right order, from writing to wiping clean.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Đầu bút chạm bảng, mực ướt trải ra', 'The pen tip touches the board and wet ink spreads') },
              { text: q('Cồn trong mực bay hơi dần', 'Alcohol in the ink evaporates away') },
              { text: q('Chất chống dính nằm thành lớp mỏng sát mặt bảng', 'The slip agent forms a thin layer on the board') },
              { text: q('Màu khô lại bên trên lớp mỏng đó', 'Pigment dries on top of that thin layer') },
              { text: q('Khăn lướt qua, cuốn màu đi', 'A cloth sweeps across and lifts the pigment off') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Đầu bút trải mực ướt lên bảng, cồn bay hơi dần, chất chống dính nằm sát mặt bảng thành lớp mỏng, hạt màu khô bên trên lớp đó rồi khăn lướt qua cuốn màu đi sạch.',
              'Wet ink spreads on the board, alcohol evaporates, the slip agent coats the board beneath, pigment dries on top, and the cloth sweeps it cleanly away.')
          },
          mc('c8gn-p6', 'real-world',
            q('Bảng bốn cây bút giả sử (để được 2 tới 14 ngày, viết được 200 tới 900 m). Lớp cần giữ thời khoá biểu ít nhất 7 ngày và viết ít nhất 500 m. Chọn cây nào?',
              'The table lists four supposed markers (2 to 14 days, 200 to 900 m). Your class needs at least 7 days for a schedule and at least 500 m of writing. Which fits?'),
            [
              [q('Bút A, vì viết dài nhất tới 900 m nên dùng được rất lâu mới hết mực', 'Pen A, because 900 m is the longest writing length before running dry'),
                q('Bút A viết dài thiệt. Còn số ngày để được thì sao?', 'Pen A writes far. What about the days it can stay?')],
              [q('Bút B, vì để được lâu nhất tới 14 ngày mà vẫn lau sạch thời khoá biểu', 'Pen B, because 14 days is the longest time it still wipes off cleanly'),
                q('Bút B để được lâu. Còn quãng viết được thì sao?', 'Pen B lasts many days. What about its writing length?')],
              [q('Bút C, vì để được tới 10 ngày vẫn lau sạch và viết dài được 700 m', 'Pen C, because it lasts 10 days cleanly and writes up to 700 m'),
                q('Bút C đạt cả hai: 10 ngày là hơn 7 ngày, và 700 m là hơn 500 m.', 'Pen C meets both: 10 days is above 7 days, and 700 m is above 500 m.'), true],
              [q('Bút D, vì để được 3 ngày và viết được 300 m gọn nhẹ dễ cầm tay', 'Pen D, lasting 3 days and writing 300 m in a compact barrel'),
                q('Con so từng số của bút D với hai điều kiện: số nào đạt?', 'Compare each number of pen D with the two rules: which one passes?')]
            ],
            q('Cần để được ít nhất 7 ngày và viết ít nhất 500 m. Bút A chỉ để được 2 ngày, bút B chỉ viết được 200 m, bút D thiếu cả hai; chỉ bút C (10 ngày; 700 m) đạt đủ.', 'You need at least 7 days and at least 500 m. Pen A lasts only 2 days, pen B writes only 200 m, and pen D misses both; only pen C (10 days; 700 m) meets both.'),
            { svg: figP6, alt: q('Bảng bốn cây bút giả sử: A 2 ngày, 900 m; B 14 ngày, 200 m; C 10 ngày, 700 m; D 3 ngày, 300 m.', 'Table of four supposed markers: A 2 days, 900 m; B 14 days, 200 m; C 10 days, 700 m; D 3 days, 300 m.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống giả sử về bảng lớp bị mờ xanh sau khi chà cước, so khăn vải với miếng mút, và khuyên em nhỏ không ngửi bút hay vẽ mặt.',
          'Three supposed situations about a hazy scrubbed board, comparing a cloth with a foam sponge, and keeping a sibling safe with markers.'),
        questions: [
          mc('c8gn-a1', 'real-world',
            q('Giả sử hai lớp dùng cùng loại bảng và bút: lớp trái lau sạch; lớp phải tháng trước bị chà cước kim loại, nay lau vẫn mờ xanh. Nghi gì và kiểm sao?',
              'Suppose two rooms share the same boards and pens: left wipes clean; right was scrubbed with steel wool last month and stays hazy blue. What to suspect and test?'),
            [
              [q('Nghi bút lớp phải hết chất chống dính; chỉ đổi sang hộp bút mới rồi kết luận', 'Suspect the right room’s pens lost slip agent; just swap pens and conclude'),
                q('Hai lớp dùng cùng loại bút. Vậy điều gì chỉ xảy ra ở lớp phải?', 'Both classes use the same pens. So what happened only in the right-hand class?')],
              [q('Nghi khăn lau lớp phải quá khô; nhúng đẫm nước lã lau thử một lượt là biết ngay', 'Suspect the right cloth is too dry; soak it in plain water for one wipe to know'),
                q('Khăn khô thì tháng trước lau có sạch không? Từ hôm nào bảng mới bị mờ?', 'Did a dry cloth clean it last month? Since when has the board stayed hazy?')],
              [q('Nghi phòng lớp phải nóng hơn nên cồn bay quá mau; mở quạt thổi thẳng vô bảng rồi xem lại', 'Suspect the right room is warmer so alcohol dries too fast; aim a fan at the board and recheck'),
                q('Phòng nóng từ trước hay chỉ mới từ hôm chà cước? Một lần xem lại đã chắc chưa?', 'Was the room hot before the scrubbing too? Is one look enough to be sure?')],
              [q('Nghi cước làm xước bảng; chà 1 trong 2 miếng mẫu, viết cùng bút, lau so nhiều lần', 'Suspect scratches trap ink; scrub 1 of 2 sample boards, mark and wipe both'),
                q('Cước làm xước mặt bảng khiến màu kẹt trong vết xước; so hai miếng mẫu (một chà cước, một để nguyên) cùng bút và số lượt kiểm tra trực tiếp.', 'Steel wool scratches trap pigment; comparing one scrubbed sample board against an untouched twin tests this directly.'), true]
            ],
            q('Miếng cước kim loại làm xước lớp mặt nhẵn của bảng nên hạt màu kẹt vào vết xước tạo bóng mờ. Kiểm tra bằng hai miếng bảng mẫu cùng loại: một chà cước, một để nguyên, viết cùng bút, lau cùng số lượt và lặp nhiều lần.',
              'Steel wool scratches the smooth board surface so pigment gets trapped in grooves. Test two matching sample boards—one scrubbed, one untouched—using the same pen and equal wipes across trials.'),
            { svg: figA1, alt: q('Hai tấm bảng trắng cạnh nhau: bên trái sạch trơn, bên phải có vùng mờ xanh với nhiều vết xước; ô dấu hỏi bên phải.', 'Two whiteboards side by side: clean on the left, hazy blue with scratch lines on the right; question mark box on right.') }),
          mc('c8gn-a2', 'real-world',
            q('Giả sử nhóm con muốn biết khăn vải hay miếng mút lau bảng mau sạch hơn. Cách so nào công bằng nhất?',
              'Suppose your group wants to test whether a cloth or a foam sponge cleans the board faster. Which comparison is fairest?'),
            [
              [q('Khăn vải lau nét mới viết còn ướt, còn miếng mút lau nét đã phơi khô từ đầu buổi sáng', 'Use the cloth on fresh wet strokes and the foam sponge on strokes dried since morning'),
                q('Độ khô của nét mực đã khác nhau rồi. Làm sao biết nhanh hơn là do đồ lau hay do mực còn ướt?', 'Ink dryness changed along with the wiper. How could you tell which made the difference?')],
              [q('Cùng bảng, bút, số nét, giờ khô, người lau; đếm lượt, đổi đồ lau, lặp nhiều lần', 'Same board, pen, strokes, dry time, wiper; swap only tool and repeat'),
                q('Giữ cố định bảng, bút, số nét, thời gian khô và người lau, chỉ đổi khăn vải hay miếng mút qua nhiều lần thử là công bằng.', 'Holding board, pen, strokes, dry time and person constant while swapping only cloth vs sponge across trials is fair.'), true],
              [q('Dùng khăn vải lau thật mạnh tay, còn miếng mút chỉ kéo phớt nhẹ một vòng qua bảng', 'Press hard with the cloth, while brushing lightly with the foam sponge across the board'),
                q('Lực ép tay khác nhau đã làm đổi số lượt lau. Muốn so công bằng hai đồ lau thì tay lau phải thế nào?', 'Different pressing force changes wipe count. Shouldn’t the same person wipe with steady force?')],
              [q('Dùng khăn vải lau đúng một nét mảnh, thấy sạch sau hai lượt là ghi kết luận ngay', 'Wipe just one thin line with the cloth, see it clean in two passes, and conclude at once'),
                q('Chưa hề thử miếng mút và chỉ làm một lần thì làm sao so sánh được hai đồ lau?', 'Without testing the foam sponge as well across repeated trials, how can you compare them?')]
            ],
            q('Để so công bằng khăn vải và miếng mút, giữ nguyên bảng, cây bút, số nét, thời gian chờ khô và người lau, chỉ đổi đồ lau, đếm số lượt tới lúc sạch và lặp lại nhiều lần.',
              'For a fair comparison, keep the board, pen, number of lines, drying time and wiper constant, swapping only cloth vs foam sponge while counting wipes over repeated trials.'),
            { svg: figA2, alt: q('Khăn vải xám ở bên trái và miếng mút vàng ở bên phải trong khung, cạnh ô dấu hỏi.', 'A grey cloth on the left and a yellow foam sponge on the right, beside a question mark box.') }),
          {
            id: 'c8gn-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ mở nắp bút lông dầu ra hít hà khen thơm rồi đòi vẽ râu lên mặt. Con sẽ trả lời em thế nào?',
              'Your younger sibling uncaps a permanent marker to sniff its smell and wants to draw a moustache on their face. What do you say?'),
            figure: { svg: figA3, alt: q('Khung trung tính vẽ cây bút mở nắp có luồng hơi xám gần khuôn mặt tròn xám và ô dấu hỏi ở bên phải.', 'A neutral grey frame showing an uncapped pen with vapour lines near a round face outline beside a question mark.') },
            points: [
              q('Đừng ngửi: hơi cồn và chất trong mực có thể làm nhức đầu, chóng mặt.', 'Do not sniff: fumes from marker ink can cause headaches or dizziness.'),
              q('Không vẽ lên da, nhất là gần mắt và miệng; đậy nắp lại, mở cửa cho thoáng.', 'Never draw on skin, especially near eyes or mouth; recap it and open a window.'),
              q('Muốn vẽ mặt thì hỏi người lớn lấy màu chuyên dùng an toàn cho da.', 'To paint faces, ask an adult for colours made safely for skin.')
            ],
            model: q('Đừng ngửi đầu bút em ơi, hơi mực dễ làm nhức đầu với chóng mặt lắm. Em cũng đừng vẽ lên mặt, nhất là gần mắt với miệng. Mình đậy nắp bút lại, mở cửa cho thoáng nhé; muốn vẽ mặt thì hỏi người lớn lấy màu dành riêng cho da.',
              'Don’t sniff the marker—its fumes can give you a headache or make you dizzy. Never draw on your face either, especially near your eyes and mouth. Let’s cap it and open a window; ask an adult for skin-safe face paint instead.'),
            explain: q('Câu khuyên đủ ý gồm ba phần: không ngửi vì hơi mực gây nhức đầu, chóng mặt; không vẽ lên da nhất là gần mắt, miệng và đậy nắp, mở cửa thoáng; muốn vẽ mặt thì nhờ người lớn lấy màu dành cho da.',
              'A complete reply covers three points: avoid sniffing fumes (headache/dizziness), never draw on skin near eyes/mouth and recap/ventilate, and ask an adult for skin-safe paint.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà: hỏi mượn một cây bút lông bảng; kẻ một nét lên đĩa sứ, một nét lên giấy và một nét lên bìa thùng giấy; chờ 1 phút; lấy khăn khô lau mỗi nét 5 lượt; kẻ bảng ba dòng ghi sạch hẳn, còn mờ hay còn nguyên; viết 2 câu nói mặt nào sạch nhất và đoán vì sao. Rửa đĩa thật kĩ bằng xà bông trước khi cất.',
          'At-home task: borrow a board marker; draw one line on a ceramic plate, one on paper, and one on cardboard; wait 1 minute; wipe each 5 times with a dry cloth; make a three-row table (clean, faint, or unchanged); write 2 sentences on which wiped cleanest and why. Wash the plate thoroughly with soap before putting it away.')
      },
      review: {
        cards: [
          { id: 'c8gn-r1', front: q('Đa số mực bút lông bảng và bút lông dầu cùng có ba thành phần cơ bản nào?', 'What three basic ingredients do most board-marker and permanent-marker inks share?'),
            back: q('Cả hai đều là dung dịch gồm cồn làm dung môi, hạt màu tạo nét và một chút nhựa hoà tan trong cồn.', 'Both are solutions containing alcohol as the solvent, pigment for colour, and a little resin dissolved in alcohol.') },
          { id: 'c8gn-r2', front: q('Khác biệt chính nào giúp mực bút lông bảng khô rồi vẫn lau sạch khỏi mặt bảng?', 'What key difference lets dried board-marker ink wipe cleanly off a whiteboard?'),
            back: q('Mực bút lông bảng có thêm chất chống dính trơn. Khi cồn bay đi, chất này lót thành lớp mỏng sát mặt bảng nên hạt màu nằm bên trên không bám chặt.', 'Board-marker ink adds a slip agent. As alcohol evaporates, it coats the board underneath so dry pigment sits loose on top.') },
          { id: 'c8gn-r3', front: q('Vì sao mực bút lông dầu khô xong lại bám rất chắc trên mặt bảng trắng?', 'Why does permanent-marker ink grip a whiteboard so tightly after drying?'),
            back: q('Mực bút lông dầu không có lớp chất chống dính. Khi cồn bay hơi hết, nhựa khô lại bám thẳng vào mặt bảng và giữ chặt các hạt màu.', 'Permanent ink lacks the slip layer. Once alcohol evaporates, the resin dries straight onto the board and locks pigment in place.') },
          { id: 'c8gn-r4', front: q('Theo một bằng sáng chế năm 1981, dung môi và chất chống dính chiếm cỡ bao nhiêu phần trăm khối lượng mực?', 'In a 1981 patent, roughly what mass percentages are solvent and slip agent in board-marker ink?'),
            back: q('Dung môi chiếm khoảng 40% tới 90% khối lượng mực, còn chất chống dính chiếm khoảng 1% tới 25% khối lượng mực.', 'Solvent makes up about 40% to 90% by mass, and the slip agent makes up about 1% to 25% by mass.') },
          { id: 'c8gn-r5', front: q('Cần nhớ quy tắc an toàn nào khi dùng bút lông bảng và bút lông dầu?', 'What safety habits matter when using whiteboard and permanent markers?'),
            back: q('Mực có cồn nên dễ cháy, để xa bếp và lửa; không ngửi đầu bút, không vẽ lên da; viết xong nhớ đậy nắp kín.', 'The alcohol ink is flammable—keep away from flames; never sniff tips or draw on skin; always recap after use.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
