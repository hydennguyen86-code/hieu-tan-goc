/* Lesson: p8-ballpoint — Bút bi viết ngửa lên: sao vài chữ là tắc? /
 * Writing upward: why does a ballpoint quit after a few words?:
 * cảnh thật: tối nằm võng giơ tập lên trên mặt mà chép bài, được chừng mươi chữ thì nét mực nhạt
 * dần rồi mất luôn, dù ruột bút còn hơn nửa ống mực; đầu bút có viên bi nhỏ (đường kính thường
 * 0,5 mm tới 1 mm) kẹp trong ổ kim loại vừa đủ lỏng để xoay; khi kéo bút, lực ma sát giữa giấy
 * và viên bi làm viên bi lăn, mặt trong dính mực xoay ra ngoài để mực lại trên giấy; mực bút bi
 * đặc như mật nên không tự chảy ào ra; khi đầu bút chúc xuống, trọng lượng cột mực đè mực áp sát
 * viên bi; khi đầu bút chĩa lên, trọng lượng ấy vẫn hướng xuống đất nên kéo mực rời khỏi viên bi;
 * lớp mực mỏng còn bám quanh viên bi (nhờ lực dính giữa mực và kim loại) viết thêm được vài chữ
 * rồi hết; đa số bút bi thường hoạt động như vậy; một số ruột bút đặc biệt như loại dùng trong
 * tàu Apollo (hãng Fisher, 1969) nén khí nitrogen khoảng 345 kPa (50 psi, gấp hơn ba lần áp suất
 * khí quyển) ở đuôi ruột để đẩy mực mọi tư thế; an toàn: không hơ lửa đầu bút, không ngậm hay
 * thổi ruột bút, không chĩa đầu bút vô mặt ai (bài mở rộng phần Khối lượng riêng và Áp suất,
 * KHTN 8).
 *
 * Kĩ năng đo:
 * - p8-nb-why: p8nb-c1 p8nb-p1 p8nb-p2 p8nb-p3 p8nb-a1
 * - p8-nb-act: p8nb-c2 p8nb-p4 p8nb-p5 p8nb-p6 p8nb-a2 p8nb-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Hãng Fisher, thông cáo báo chí Apollo 11, 1969,
 *   https://cdn2.hubspot.net/hubfs/413105/Apollo%20Press%20Kits/Fisher%20Pen.pdf [trích]:
 *   ruột bút kín, khí nitrogen nén 50 pound trên inch vuông (khoảng 345 kPa); các bút bi khác
 *   nhờ trọng lực đưa mực xuống.
 * - NASA Spinoff, 2021, https://spinoff.nasa.gov/space-pens [trích]: ruột kín có nitrogen nén
 *   đẩy mực; viết được ở mọi tư thế; vẽ được đường dài hơn 3 dặm.
 * - Ballpoint pen, Wikipedia, https://en.wikipedia.org/wiki/Ballpoint_pen [trích]: các cỡ viên
 *   bi thông dụng 0,5; 0,7; 1,0 mm; đa số bút bi không viết ngửa được vì trọng lực kéo mực khỏi
 *   đầu bút.
 * - Reverdy, bài thu hoạch ở Đại học Princeton, 2010,
 *   https://www.princeton.edu/~stonelab/Teaching/PaulReverdy%20finalPaper.pdf [trích]: mực còn
 *   bám quanh viên bi nhờ lực dính giữa mực và kim loại, nên bút chỉ tắc sau một lúc chứ không
 *   tắc liền.
 * - Piece by Piece (video tiếng Anh, xác minh 2027-01-01),
 *   https://www.youtube.com/watch?v=gmF1YmJXuQg [đọc trọn lời thoại]: viết ngửa thì mực rời viên
 *   bi; viên bi lăn; bút có khí nén.
 * - Hitech Amazing (video tiếng Việt, xác minh 2027-01-01),
 *   https://www.youtube.com/watch?v=huUP-PSwMVM [đọc trọn lời thoại]: viên bi xoay tự do, khe hở
 *   cực nhỏ, gia công chính xác tới phần nghìn milimét.
 *
 * Quy ước số liệu: bút mẫu 20 chữ và 6 ca trò 1, thí nghiệm 10 cây bút ở p8nb-c2, hai ống mực
 * 9 cm và 3 cm ở p8nb-p1, bài toán áp suất cột mực 11 000 N/m³ cao 8 cm ở p8nb-p4, bảng 4 cây
 * bút A–D (0,5 tới 1,2 mm; 400 tới 2 000 m) ở p8nb-p6, hai quầy kí tên ở p8nb-a1 và thử giấy
 * bóng 20 đường dài 10 cm ở p8nb-a2 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-ballpoint/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, poly = D.poly,
    penRefill = D.penRefill, paperStrip = D.paperStrip, tipCloseup = D.tipCloseup;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', DARK_BLUE = '#1e3a8a',
    GREEN = '#15803d', LINE = '#334155', SURF = '#0284c7', AMBER = '#d97706',
    SLATE = '#64748b', TIP = '#475569', BALL = '#cbd5e1', TUBE = '#f8fafc',
    PAPER = '#ffffff', BG = '#f8fafc';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|Pa|kPa|chữ|lần|cây|đường|ngày|N\/m³|câu|phần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (mm|cm|m|Pa|kPa|words?|times?|pens?|lines?|days?|N\/m³|cases?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: writing upward on overhead notebook -> stroke fades while refill > half full ---------- */
  var figHook = card(
    rect(16, 20, 174, 146, BG, SLATE, 1.8, 10) +
    paperStrip(32, 32, 142, 24, 'fade') +
    penRefill(103, 110, { dir: 'up', len: 74, inkRatio: 0.65, inkGap: 14 }) +
    go(196, 94, 224, 94, SLATE, 4.5) +
    rect(232, 28, 152, 130, BG, SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(308, 108, '?', RED, 40) +
    lab(103, 202, 'còn mực, tắc', 'still has ink', BLUE) +
    lab(308, 202, 'vì sao tắc?', 'why quit?', RED),
    238
  );

  /* ---------- learning part 1: ball & socket, rolling on paper, thick ink + weight down vs up ---------- */
  var figBall = card(
    rect(16, 22, 168, 146, BG, SLATE, 1.8, 10) +
    tipCloseup(100, 88, { magnify: false }) +
    path('M16,144 H184', SLATE, 1.5, ' stroke-dasharray="4 3"') +
    path('M200,18 V172', '#cbd5e1', 2) +
    rect(216, 22, 168, 146, BG, SLATE, 1.8, 10) +
    paperStrip(232, 122, 136, 28, 'solid') +
    tipCloseup(300, 96, {}) +
    go(256, 62, 344, 62, SLATE, 3.6) +
    lab(100, 212, 'bi 0,5–1 mm', '0.5–1 mm ball', BLUE) +
    lab(300, 212, 'bi lăn ra mực', 'rolls on paper', BLUE),
    252
  );

  var figThick = card(
    rect(16, 22, 368, 146, BG, SLATE, 1.8, 10) +
    penRefill(122, 86, { dir: 'down', len: 84, inkRatio: 0.68, inkGap: 0 }) +
    go(162, 68, 162, 122, RED, 4.5) +
    penRefill(264, 96, { dir: 'up', len: 84, inkRatio: 0.62, inkGap: 18 }) +
    go(304, 68, 304, 122, RED, 4.5) +
    lab(100, 212, 'chúc: đè bi', 'down: presses', GREEN) +
    lab(300, 212, 'ngửa: rời bi', 'up: pulls off', RED),
    252
  );

  var figCling = card(
    rect(16, 22, 368, 146, BG, SLATE, 1.8, 10) +
    paperStrip(36, 36, 328, 26, 'fade') +
    penRefill(120, 114, { dir: 'up', len: 74, inkRatio: 0.62, inkGap: 18 }) +
    go(176, 112, 218, 112, SLATE, 4) +
    tipCloseup(286, 108, {}) +
    lab(200, 212, 'mực bám hết sau vài chữ', 'clinging ink runs out', AMBER),
    252
  );

  /* ---------- learning part 2: real numbers (0.5-1 mm, Apollo 345 kPa), gas refill vs regular ---------- */
  /* figRealNum: box 1 y=62 h=58 text y=86; box 2 y=132 h=58 text y=154; height 208 */
  var figRealNum = card(
    lab(200, 32, 'Số đo ngoài đời', 'Real measurements', BLUE) +
    rect(14, 62, 372, 58, '#e0f2fe', SURF, 2, 10) +
    lab(200, 86, 'Viên bi: 0,5 tới 1 mm', 'Tip ball: 0.5 to 1 mm', BLUE) +
    rect(14, 132, 372, 58, '#fef3c7', AMBER, 2, 10) +
    lab(200, 154, 'Khí nén Apollo: 345 kPa', 'Apollo gas: 345 kPa', AMBER),
    208
  );

  var figGas = card(
    rect(16, 22, 168, 146, BG, SLATE, 1.8, 10) +
    penRefill(100, 96, { dir: 'up', len: 82, inkRatio: 0.6, inkGap: 18 }) +
    go(140, 68, 140, 122, RED, 4.2) +
    path('M200,18 V172', '#cbd5e1', 2) +
    rect(216, 22, 168, 146, BG, SLATE, 1.8, 10) +
    penRefill(300, 96, { dir: 'up', len: 82, inkRatio: 0.6, inkGap: 0, gas: true }) +
    go(340, 122, 340, 68, BLUE, 4.2) +
    lab(100, 212, 'ruột thường', 'regular pen', RED) +
    lab(300, 212, 'ruột khí nén', 'gas pushed', BLUE),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 18, 168, 108, BG, SLATE, 1.8, 10) +
    penRefill(100, 68, { dir: 'down', len: 64, inkRatio: 0.65, inkGap: 0 }) +
    go(140, 44, 140, 92, RED, 4) +
    rect(216, 18, 168, 108, BG, SLATE, 1.8, 10) +
    penRefill(300, 74, { dir: 'up', len: 64, inkRatio: 0.6, inkGap: 16 }) +
    go(340, 44, 340, 92, RED, 4) +
    path('M200,138 V264', '#cbd5e1', 2) +
    lab(100, 168, 'chúc: đè bi', 'down: presses', GREEN) +
    lab(300, 168, 'ngửa: rời bi', 'up: pulls off', RED) +
    lab(100, 228, 'bi lăn ra mực', 'ball rolls ink', BLUE) +
    lab(300, 228, 'khí nén đẩy', 'gas pushes ink', AMBER),
    274
  );

  /* ---------- question figures (strictly NEUTRAL, NO red weight arrows, ONE ? at end) ---------- */
  /* figC1: pen sitting tip-down in cup + ? */
  var figC1 = card(
    rect(16, 22, 214, 144, BG, SLATE, 1.8, 10) +
    rect(72, 92, 102, 62, '#e2e8f0', SLATE, 2, 6) +
    penRefill(123, 86, { dir: 'down', len: 76, inkRatio: 0.65, inkGap: 6 }) +
    rect(246, 36, 136, 114, BG, SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'sao hôm sau lại viết được?', 'why does it write again?', BLUE),
    248
  );

  /* figC2: full refill vs 1/3 refill writing upward + ? */
  var figC2 = card(
    rect(16, 22, 214, 144, BG, SLATE, 1.8, 10) +
    paperStrip(28, 32, 190, 18, 'none') +
    penRefill(78, 104, { dir: 'up', len: 72, inkRatio: 0.85, inkGap: 6 }) +
    penRefill(168, 104, { dir: 'up', len: 72, inkRatio: 0.33, inkGap: 6 }) +
    rect(246, 36, 136, 114, BG, SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'thử cách nào chắc nhất?', 'which test is most reliable?', BLUE),
    248
  );

  /* figP1 (connect): two vertical refills tip-down, left 10 cm ink, right 4 cm ink + ? */
  var figP1 = card(
    rect(16, 22, 214, 144, BG, SLATE, 1.8, 10) +
    penRefill(78, 70, { dir: 'down', len: 64, inkRatio: 0.82, inkGap: 0 }) +
    penRefill(168, 70, { dir: 'down', len: 64, inkRatio: 0.34, inkGap: 0 }) +
    same(78, 154, '9 cm', BLUE, 22) +
    same(168, 154, '3 cm', BLUE, 22) +
    rect(246, 36, 136, 114, BG, SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'ống nào ép lên bi mạnh hơn?', 'which presses the ball harder?', BLUE),
    248
  );

  /* figP2 (find-error): refill with glue plug sealing the top tail + ? */
  var figP2 = card(
    rect(16, 22, 214, 144, BG, SLATE, 1.8, 10) +
    penRefill(123, 92, { dir: 'down', len: 82, inkRatio: 0.62, inkGap: 0 }) +
    rect(109, 44, 28, 12, '#94a3b8', LINE, 1.8, 3) +
    rect(246, 36, 136, 114, BG, SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'bít đuôi ruột có trơn hơn?', 'does sealing the tail help?', RED),
    248
  );

  /* figP3 (what-if): refill filled with thin watery ink + ? */
  var figP3 = card(
    rect(16, 22, 214, 144, BG, SLATE, 1.8, 10) +
    penRefill(123, 86, { dir: 'down', len: 80, inkRatio: 0.7, inkGap: 0 }) +
    rect(246, 36, 136, 114, BG, SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'mực loãng như nước sẽ sao?', 'what if ink is watery?', RED),
    248
  );

  /* figP4 (numeric): 2 data tiles + ? box, ZERO answers or intermediates (880, 0.08, 88000, 137500, 8800) */
  var figP4 = card(
    rect(8, 18, 186, 66, '#e0f2fe', SURF, 2, 10) +
    same(101, 58, '11 000 N/m³', BLUE, 22) +
    rect(206, 18, 186, 66, '#dcfce7', GREEN, 2, 10) +
    same(299, 58, '8 cm', GREEN, 24) +
    rect(104, 100, 192, 64, BG, SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 142, '? Pa', RED, 28) +
    lab(200, 204, 'áp suất ép lên viên bi?', 'pressure on the ball?', RED),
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

  /* figP6 (table): 4 supposed pens A-D, ALL rows neutral white, NO collision with p4 numbers */
  var figP6 = (function () {
    var rows = [
      ['A', '0.5', '0,5 mm', '0.5 mm', '400', '400 m', '400 m'],
      ['B', '1.2', '1,2 mm', '1.2 mm', '2000', '2 000 m', '2,000 m'],
      ['C', '0.7', '0,7 mm', '0.7 mm', '1500', '1 500 m', '1,500 m'],
      ['D', '1.0', '1,0 mm', '1.0 mm', '600', '600 m', '600 m']
    ];
    var s = lab(52, 28, 'Bút', 'Pen', INK) +
      lab(176, 28, 'Viên bi', 'Ball', BLUE) +
      lab(318, 28, 'Viết dài', 'Length', GREEN) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 66 + 64 * i;
      s += rect(4, y0, 392, 60, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-pen="' + r[0] + '" data-ball="' + r[1] + '" data-len="' + r[4] + '"') +
        same(52, y0 + 38, r[0], INK) +
        lab(176, y0 + 25, r[2], r[3], INK) +
        lab(318, y0 + 25, r[5], r[6], INK);
    });
    return card(s + lab(200, 350, 'chọn cây bút nào?', 'which pen fits best?', BLUE), 390);
  })();

  /* figA1: left counter hanging pen tip-up vs right counter pen tip-down in cup + ? */
  var figA1 = card(
    rect(16, 22, 214, 144, BG, SLATE, 1.8, 10) +
    path('M74,30 V54', SLATE, 2) +
    penRefill(74, 104, { dir: 'up', len: 68, inkRatio: 0.6, inkGap: 14 }) +
    path('M124,28 V160', '#cbd5e1', 2, ' stroke-dasharray="4 3"') +
    rect(146, 104, 56, 48, '#e2e8f0', SLATE, 1.8, 5) +
    penRefill(174, 92, { dir: 'down', len: 68, inkRatio: 0.6, inkGap: 0 }) +
    rect(246, 36, 136, 114, BG, SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'nghi gì và kiểm thế nào?', 'what to suspect and test?', BLUE),
    244
  );

  /* figA2: glossy paper vs notebook paper + ? */
  var figA2 = card(
    rect(16, 22, 214, 144, BG, SLATE, 1.8, 10) +
    rect(26, 42, 88, 104, '#f1f5f9', SLATE, 1.8, 4) +
    path('M36,56 L58,78 M46,56 L68,78', '#cbd5e1', 2) +
    rect(130, 42, 88, 104, PAPER, SLATE, 1.8, 4) +
    path('M136,68 H212 M136,92 H212 M136,116 H212', '#cbd5e1', 1.4) +
    rect(246, 36, 136, 114, BG, SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'so hai giấy sao công bằng?', 'how to compare fairly?', BLUE),
    244
  );

  /* figA3 (open): STRICTLY NEUTRAL greys + red ? only, NO green/blue/purple/orange/brown cues */
  var figA3 = card(
    rect(20, 28, 208, 128, '#f8fafc', '#64748b', 2, 10) +
    rect(56, 48, 18, 76, '#ffffff', '#475569', 2, 3) +
    rect(58, 64, 14, 52, '#475569', null, 0, 1) +
    poly('56,124 74,124 69,140 61,140', '#334155', '#0f172a', 1.5) +
    dot(65, 142, 4, '#cbd5e1', '#334155', 1.4) +
    rect(112, 84, 96, 42, '#ffffff', '#64748b', 1.8, 4) +
    path('M124,105 H162', '#64748b', 2.4, ' stroke-dasharray="6 6"') +
    rect(246, 36, 136, 114, '#f8fafc', '#64748b', 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', '#dc2626', 38) +
    lab(200, 194, 'nên khuyên em nhỏ ra sao?', 'what should you tell them?', '#0f172a'),
    234
  );

  var altBall = q('Bên trái là đầu bút kim loại giữ viên bi sáng 0,5 tới 1 mm; bên phải viên bi lăn trên giấy trắng để lại nét xanh.',
    'Left: metal tip holding a shiny 0.5–1 mm ball; right: ball rolling on white paper leaving a blue line.');
  var altThick = q('Ruột bút bên trái chúc xuống có mũi tên đỏ trọng lượng đè mực sát bi; bên phải chĩa lên có mũi tên đỏ kéo mực rời bi.',
    'Left refill pointing down with red weight arrow pressing ink onto ball; right pointing up with red arrow pulling ink away.');
  var altCling = q('Bút chĩa lên viết vài nét nhạt dần trên giấy phía trên, cạnh hình phóng to lớp mực mỏng bám quanh viên bi.',
    'An upward pen leaving a fading stroke on overhead paper, beside a close-up of thin ink clinging to the ball.');
  var altGas = q('Bên trái ruột thường chĩa lên bị trọng lượng kéo mực rời bi; bên phải ruột có khí nén ở đuôi đẩy mực lên sát bi.',
    'Left: regular refill pointing up with ink pulled away; right: pressurized refill pushing ink onto the ball.');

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
    id: 'p8-ballpoint',
    version: 1,
    minutes: 30,
    summary: q('Mở rộng bài Áp suất: vì sao bút bi viết ngửa vài chữ là tắc dù còn nhiều mực?',
      'Extension of Pressure: why does a ballpoint pen quit upward after a few words when still full?'),
    terms: [
      q('trọng lượng', 'weight'),
      q('áp suất', 'pressure'),
      q('áp suất chất lỏng', 'liquid pressure'),
      q('cột chất lỏng', 'liquid column'),
      q('áp suất khí quyển', 'atmospheric pressure'),
      q('khối lượng riêng', 'density'),
      q('lực ma sát', 'friction')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Hitech Amazing', verified: '2027-01-01', title: q('Viên bi ở đầu bút khó làm tới mức nào?', 'How hard is it to make the ball in a pen tip? (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=huUP-PSwMVM' },
      { kind: 'video', lang: 'en', source: 'Piece by Piece', verified: '2027-01-01', title: q('Bút bi có viết ngửa được không? (tiếng Anh)', 'Can you write upside down with your pen?'), url: 'https://www.youtube.com/watch?v=gmF1YmJXuQg' }
    ],
    steps: {
      hook: {
        scenario: q('Tối nằm võng, con giơ cuốn tập lên trên mặt mà chép bài. Được chừng mươi chữ thì nét mực nhạt dần rồi mất luôn. Con giơ ruột bút lên đèn coi: mực còn hơn nửa ống.',
          'Lying in a hammock at night, you hold your notebook overhead to write. After about ten words the line fades and stops. You hold the refill up to the light: over half the ink is still there.'),
        prompt: q('Bút còn đầy mực, sao chĩa lên viết vài chữ lại tắc?',
          'The pen is still half full of ink—why does it quit after a few words upside down?'),
        figure: { svg: figHook, alt: q('Bút bi chĩa đầu lên tờ giấy phía trên tạo nét nhạt dần trong khi ống ruột còn nhiều mực xanh; mũi tên chỉ sang ô dấu hỏi.',
          'A ballpoint pen pointing up at paper with a fading line while the clear tube still holds plenty of blue ink; arrow points to a question mark box.') },
        options: [
          { text: q('Vì mực ở đầu bút gặp không khí nên khô cứng lại sau vài chữ', 'Because the ink at the tip meets air and dries hard after a few words') },
          { text: q('Vì trọng lượng kéo mực rời khỏi viên bi ở đầu bút', 'Because weight pulls the ink away from the tip ball') },
          { text: q('Vì viết ngửa thì mình đè tay nhẹ hơn nên viên bi không lăn được nữa', 'Because writing overhead you press too lightly for the ball to keep rolling') }
        ],
        answer: 1,
        reveal: q('Mực vẫn còn mềm, và lúc đầu viên bi vẫn lăn ra nét. Nhưng khi đầu bút chĩa lên, trọng lượng cột mực vẫn hướng xuống đất nên kéo mực rời khỏi viên bi. Chút mực bám quanh bi viết thêm vài chữ rồi hết.', 'The ink is still soft, and at first the ball rolls out a line. But with the tip pointing up, the weight of the ink still pulls toward the ground, so the ink leaves the ball. The little ink clinging to the ball lasts a few words, then runs out.')
      },
      explore: {
        intro: q('Cây bút mẫu viết ngửa được 20 chữ và 6 tình huống ở trò 1 đều là giả sử. Con chọn câu, đoán trước rồi mới hiện kết quả; mỗi câu chỉ tính lần đoán đầu.',
          'The 20-word upward model pen and all 6 cases in game 1 are supposed models. Pick a case, guess first, then see the result; only your first guess counts.'),
        widget: 'p8-ballpoint/lab',
        tasks: [
          { id: 'p8nb-t1', auto: true, text: q('Mở Viết được nhiều chữ hơn hay mau tắc hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More words or quits sooner? Get 4 cases right on the first guess.') },
          { id: 'p8nb-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'p8nb-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào giúp viết lâu hơn, mau tắc hơn, hay gần như vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes give more words, fewer words, or about the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bút bi đưa mực lên giấy ra sao và vì sao viết ngửa lại tắc?', 'How does a ballpoint transfer ink, and why does it quit upward?'),
            items: [
              { svg: figBall, alt: altBall,
                text: q('Đầu bút có viên bi nhỏ (0,5–1 mm) kẹp trong ổ kim loại; giấy cọ làm bi lăn để mực lên giấy.', 'The tip holds a tiny 0.5–1 mm ball in a metal socket; paper friction rolls it to transfer ink.') },
              { svg: figThick, alt: altThick,
                text: q('Mực đặc như mật nên không chảy ào ra; đầu chúc xuống thì **trọng lượng** cột mực đè mực sát bi.', 'The ink is thick like honey so it does not pour out; tip down, ink **weight** presses it onto the ball.') },
              { svg: figCling, alt: altCling,
                text: q('Khi đầu chĩa lên, trọng lượng kéo mực rời bi; lớp mực còn bám quanh bi viết vài chữ rồi hết.', 'Tip up, weight pulls ink off the ball; the clinging film writes a few words, then runs out.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Bút tắc là hết mực? Không hẳn: khi viết ngửa, mực vẫn còn trong ruột, chỉ là đã tách khỏi viên bi.', 'Pen quits means out of ink? Not always: writing upward leaves plenty of ink in the tube, just pulled away from the ball.') },
          { type: 'callout', kind: 'myth', text: q('Viên bi tự hút mực từ dưới lên? Không: viên bi chỉ lăn và cuốn theo lớp mực đã nằm áp sát nó.', 'Does the ball suck ink upward? No: the ball only rolls and carries ink already pressed against it.') },
          {
            type: 'check',
            question: mc('p8nb-c1', 'explain',
              q('Giả sử cây bút vừa tắc vì viết ngửa. Con cắm bút vô ống, đầu bi chúc xuống, sáng hôm sau viết lại ngon lành dù không thêm mực. Vì sao?',
                'Suppose a pen just quit from writing upward. You stand it tip-down in a cup, and the next morning it writes smoothly with no ink added. Why?'),
              [
                [q('Vì để yên một đêm thì viên bi nguội lại nên hút được mực lên', 'Because after a night of rest the ball cools down and can suck ink in'),
                  q('Viên bi tự hút được mực, hay chỉ cuốn theo mực đang nằm sát nó?', 'Can the ball suck ink, or does it only carry ink that already touches it?')],
                [q('Vì ban đêm mực hút hơi ẩm rồi nở ra, đầy lên tới viên bi', 'Because overnight the ink takes in moisture and swells up to the ball'),
                  q('Mực còn hơn nửa ống. Nó cần thêm mực, hay cần đi về phía nào?', 'The tube is still over half full. Does it need more ink, or to move somewhere?')],
                [q('Vì trọng lượng cột mực kéo mực tụt xuống lại, áp sát viên bi', 'Because the ink column’s weight pulls ink back down onto the ball'),
                  q('Khi cắm đầu bi chúc xuống, trọng lượng của cột mực từ từ kéo mực tụt xuống áp sát viên bi trở lại.', 'Standing the tip down lets the ink column’s weight slowly pull ink back against the ball.'), true]
              ],
              q('Cắm bút đầu bi chúc xuống giúp trọng lượng cột mực kéo mực đặc tụt dần xuống sát viên bi. Sáng hôm sau khi kéo bút trên giấy, viên bi lăn lại lấy được mực đều đặn.',
                'Standing the pen tip-down lets the ink’s weight pull the thick ink back down onto the ball, so rolling it on paper transfers ink smoothly again.'),
              { svg: figC1, alt: q('Cây bút cắm đầu bi chúc xuống trong ống đứng bên trái, cạnh ô dấu hỏi bên phải.', 'A pen standing tip-down in a cup on the left, beside a question mark box on the right.') })
          },
          {
            type: 'chain',
            title: q('Số đo ngoài đời và cách bút dùng trên tàu Apollo đẩy mực', 'Real measurements and how Apollo-era space refills push ink'),
            items: [
              { svg: figRealNum, alt: q('Hai thẻ số liệu thật: viên bi đường kính 0,5 tới 1 mm; khí nitrogen nén trong ruột bút tàu Apollo khoảng 345 kPa.', 'Two real measurement cards: tip ball 0.5 to 1 mm; compressed nitrogen in Apollo space pen refills about 345 kPa.'),
                text: q('Đa số bút bi thường cần trọng lượng cột mực, nhưng có vài loại ruột đặc biệt viết ngửa được lâu hơn.', 'Most regular ballpoints rely on ink weight, though special refills can write upward much longer.') },
              { svg: figGas, alt: altGas,
                text: q('Ruột dùng trong tàu Apollo (1969) nén khí nitrogen khoảng 345 kPa (hơn 3 lần **áp suất khí quyển**) đẩy mực.', 'Refills used on Apollo (1969) held compressed nitrogen around 345 kPa (over 3× **atmospheric pressure**) to push ink.') }
            ]
          },
          {
            type: 'check',
            question: mc('p8nb-c2', 'real-world',
              q('Giả sử nhóm con muốn biết ruột còn ít mực thì viết ngửa có mau tắc hơn ruột đầy không. Cách thử nào chắc nhất?',
                'Suppose your group wants to test whether a low-ink refill quits sooner upside down than a full one. Which test is most reliable?'),
              [
                [q('10 cây cùng loại (5 đầy, 5 còn 1/3), giấy dưới bàn, 1 người viết, lặp 3 lần', '10 identical pens (5 full, 5 one-third), desk paper, 1 writer, 3 trials'),
                  q('Dùng nhiều cây cùng loại, giữ giống nhau giấy, tư thế, người viết và lặp 3 lần giúp tách riêng ảnh hưởng của lượng mực.', 'Testing multiple matching pens with the same paper, posture and writer across 3 trials isolates ink level.'), true],
                [q('Lấy 1 cây ruột còn ít mực viết ngửa thấy mau tắc rồi ghi ngay kết luận chung', 'Try 1 low-ink pen upside down, watch it quit soon, and draw a general conclusion'),
                  q('Chỉ thử 1 cây ruột ít mà không so song song với ruột đầy thì làm sao biết cây nào tắc mau hơn?', 'Testing only 1 low-ink pen without comparing against full pens cannot show which quits sooner.')],
                [q('Lấy cây ruột đầy viết trên giấy nhám, còn cây ruột ít mực viết trên giấy bóng', 'Write with the full pen on rough paper and the low-ink pen on very glossy paper'),
                  q('Ở đây đổi luôn cả loại giấy lẫn lượng mực. Nếu kết quả khác nhau thì do lượng mực hay do mặt giấy?', 'Both paper type and ink level changed at once. How could you tell which caused the difference?')],
                [q('Hỏi các bạn trong lớp xem ai thấy bút ít mực hay bị tắc hơn rồi ghi kết quả', 'Ask classmates in the room which pen seems to quit more often and record opinions'),
                  q('Ý kiến nhớ lại không đo số chữ trong cùng điều kiện viết ngửa nên có chắc chắn bằng thử nghiệm trực tiếp không?', 'Memory opinions do not count words under matched upward conditions—are they as reliable as a controlled test?')]
              ],
              q('Thử nghiệm chắc chắn cần nhiều cây bút cùng loại chia hai nhóm (5 ruột đầy và 5 ruột còn 1/3), giữ giống nhau giấy dán dưới bàn, cùng một người viết cùng một chữ và lặp lại 3 lần.',
                'A reliable test uses multiple identical pens split into full vs one-third groups, keeping paper under the desk, writer and word identical across 3 repeated trials.'),
              { svg: figC2, alt: q('Hai ruột bút chĩa lên dưới tờ giấy: bên trái đầy mực, bên phải còn một phần ba mực; bên phải là ô dấu hỏi.', 'Two refills pointing up under paper—left full, right one-third full—beside a question mark box.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không hơ lửa đầu bút, không ngậm hay thổi ruột bút, không chĩa đầu bút vô mặt ai.', 'Never heat a pen tip with a flame, never put a refill in your mouth to blow it, and never point tips at faces.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hai khung tóm tắt: bút chúc xuống trọng lượng đè mực sát bi và bút chĩa lên trọng lượng kéo mực rời bi, kèm bốn ý chính.', 'Two summary panels: tip down presses ink onto the ball, tip up pulls ink away, with four key ideas.') },
        keyPoints: [
          { svg: figBall, alt: altBall, text: q('Giấy cọ làm viên bi (0,5–1 mm) lăn, đưa mực ra ngoài.', 'Paper friction rolls the 0.5–1 mm ball to transfer ink.') },
          { svg: figThick, alt: altThick, text: q('Mực đặc; đầu chúc xuống thì trọng lượng đè mực sát bi.', 'Ink is thick; tip down, weight presses ink onto the ball.') },
          { svg: figCling, alt: altCling, text: q('Đầu chĩa lên thì mực rời bi; lớp bám viết vài chữ rồi hết.', 'Tip up, ink leaves the ball; the clinging coat runs out soon.') },
          { svg: figGas, alt: altGas, text: q('Ruột tàu Apollo dùng khí nén khoảng 345 kPa đẩy mực mọi tư thế.', 'Apollo refills used ~345 kPa gas to push ink at any angle.') }
        ],
        links: [
          { lesson: 'p8-fluid-pressure', note: q('Nối với bài Áp suất chất lỏng: cột mực trong ruột tạo áp suất lên viên bi và cần áp suất khí quyển hỗ trợ.', 'Links to Liquid pressure: the ink column presses on the ball and depends on atmospheric pressure.') },
          { lesson: 'p8-pressure', note: q('Nối với bài Áp suất: diện tích tiếp xúc nhỏ ở viên bi và khí nén 345 kPa đều gắn trực tiếp với khái niệm áp suất.', 'Links to Pressure: pressure explains both the push on the tiny tip and the 345 kPa pressurized refill.') }
        ]
      },
      practice: {
        questions: [
          mc('p8nb-p1', 'connect',
            q('Nối với bài Áp suất chất lỏng. Hai ruột bút cùng loại mực dựng đứng, đầu bi chúc xuống: cột mực trái 9 cm, phải 3 cm (giả sử). Ống nào ép lên bi mạnh hơn?',
              'Link to Liquid pressure. Suppose two vertical refills with the same ink stand tip-down: the left ink column is 9 cm tall and the right is 3 cm. Which presses harder on the ball?'),
            [
              [q('Ống phải mạnh hơn vì cột mực thấp nên dồn gần sát đầu bi hơn', 'The right one, because a shorter ink column sits closer to the ball'),
                q('Càng xuống sâu trong hồ nước, tai con bị ép mạnh hơn hay nhẹ hơn?', 'The deeper you go in a pool, do your ears feel more or less pressure?')],
              [q('Ống trái mạnh hơn vì cột mực cao hơn nên áp suất chất lỏng lớn hơn', 'The left one, because a taller ink column creates greater liquid pressure'),
                q('Cùng một loại mực, cột mực cao 9 cm tạo áp suất chất lỏng lên viên bi lớn hơn cột cao 3 cm.', 'With the same ink, a 9 cm column creates greater liquid pressure on the ball than a 3 cm column.'), true],
              [q('Hai ống ép mạnh như nhau vì cả hai đều dùng cùng một loại mực đặc', 'Both press equally hard because both hold the exact same thick ink'),
                q('Cùng loại mực nghĩa là cùng trọng lượng riêng, nhưng chiều cao hai cột mực có bằng nhau không?', 'Same ink means the same specific weight, yet are the two column heights equal?')],
              [q('Cả hai ống đều không ép lên viên bi vì mực bút bi đặc như mật', 'Neither presses on the ball because ballpoint ink is thick like honey'),
                q('Mực đặc vẫn có trọng lượng và vẫn là chất lỏng. Cột mực phía trên có đè lên lớp mực sát viên bi không?', 'Thick ink still has weight and is still liquid. Does the ink above press on the ink at the ball?')]
            ],
            q('Áp suất chất lỏng tăng theo chiều cao cột chất lỏng. Cùng loại mực dựng đứng đầu bi chúc xuống, ống trái có cột mực cao 9 cm nên ép lên viên bi mạnh hơn ống phải cao 3 cm.',
              'Liquid pressure increases with column height. With identical ink tip-down, the 9 cm left column presses harder on the ball than the 3 cm right column.'),
            { svg: figP1, alt: q('Hai ruột bút dựng đứng đầu bi chúc xuống: ống trái cột mực cao 9 cm, ống phải 3 cm; ô dấu hỏi bên phải.', 'Two vertical tip-down refills: left 9 cm ink column, right 3 cm; question mark box on the right.') }),
          mc('p8nb-p2', 'find-error',
            q('Bạn Phúc nói: “Lấy keo bít kín cái đuôi ruột bút lại cho mực khỏi khô, viết sẽ càng trơn.” Bạn Phúc nhầm ở đâu?',
              'Phuc says: “Glue the back tail of the pen refill shut so the ink won’t dry—it will write even smoother.” Where is Phuc wrong?'),
            [
              [q('Keo ở đuôi thấm dần xuống làm mực nhạt màu nên nét chữ khó thấy', 'Glue at the tail seeps down and thins the colour so the writing is hard to see'),
                q('Keo khô rồi có chảy xuống được không? Còn thứ gì đang ra vô ở cái đuôi hở?', 'Can dried glue flow down? And what goes in and out through the open tail?')],
              [q('Bít kín thì mực nặng thêm nên đổ xuống quá nhiều, nét chữ nhoè hết', 'A sealed tube makes the ink heavier, so too much pours down and it smears'),
                q('Một chút keo có làm mực nặng lên không? Khi mực vơi, chỗ trống được gì lấp vào?', 'Does a dab of glue make the ink heavier? As ink is used up, what fills the gap?')],
              [q('Bít đuôi thì vẫn viết như thường, chỉ là keo tốn tiền mà không có ích', 'Sealing the tail changes nothing at all; the glue is simply a waste of money'),
                q('Con thử nghĩ tới hộp sữa chỉ đục một lỗ: sữa chảy ra có đều không?', 'Think of a milk carton with only one hole: does the milk flow out smoothly?')],
              [q('Mực vơi thì khí phải vô đuôi thế chỗ; bít kín làm mực khó xuống, mau tắc', 'Air must enter the tail as ink drops; sealing it holds ink back so it quits'),
                q('Đuôi ruột phải hở để không khí đi vào giữ áp suất cân bằng khi mực tụt; bít kín sẽ làm mực khó xuống và bút mau tắc.', 'The open tail lets air enter as ink drops; sealing it lowers pressure behind the ink so it stalls.'), true]
            ],
            q('Khi mực vơi dần về phía viên bi, không khí bên ngoài phải đi qua đuôi ruột để thế chỗ. Nếu bít kín đuôi ruột, áp suất khí phía trên mực giảm khiến mực khó tụt xuống và bút mau tắc.',
              'As ink moves down toward the ball, outside air must enter through the open tail to take its place. Sealing the tail drops pressure behind the ink, holding it back so the pen quits.'),
            { svg: figP2, alt: q('Ruột bút dựng đứng có cục keo xám bít kín đầu đuôi phía trên; bên phải là ô dấu hỏi.', 'A vertical pen refill with a grey glue plug sealing its top tail, beside a question mark box.') }),
          mc('p8nb-p3', 'what-if',
            q('Giả sử nhà máy bơm vô ruột bút bi thứ mực loãng như nước. Điều gì dễ xảy ra nhất khi viết hoặc cài túi áo?',
              'Suppose a factory fills a ballpoint refill with ink as thin and runny as water. What is most likely to happen while writing or carrying it?'),
            [
              [q('Mực dễ rỉ qua khe quanh viên bi làm lem giấy và dơ túi áo', 'Ink easily leaks past the ball gap, blotting paper and staining pockets'),
                q('Giữa viên bi và ổ kim loại luôn có khe hở nhỏ để bi xoay; mực loãng như nước sẽ dễ rỉ qua khe làm lem giấy, dơ túi.', 'The ball needs a tiny gap in its socket to roll; watery ink seeps right through, blotting paper and pockets.'), true],
              [q('Viên bi bị dính chặt cứng vô ổ kim loại nên không thể lăn được nữa', 'The ball sticks completely frozen inside its socket and cannot roll'),
                q('Mực loãng chui vô khe quanh viên bi dễ hơn hay khó hơn?', 'Does thin ink slip into the gap around the ball more or less easily?')],
              [q('Nét chữ mất hẳn vì mực loãng nhẹ quá nên không xuống tới viên bi', 'The line vanishes because thin ink is too light to come down to the ball'),
                q('Nước loãng hơn mật. Dốc ngược chai, thứ nào chảy xuống mau hơn?', 'Water is thinner than honey. Tip both bottles over: which runs down faster?')],
              [q('Bút viết ngửa được lâu hơn vì mực loãng dễ chạy theo viên bi', 'The pen writes overhead for longer because thin ink follows the ball easily'),
                q('Khi đầu bút chĩa lên, mực loãng rời viên bi mau hơn hay chậm hơn?', 'With the tip pointing up, does thin ink leave the ball faster or slower?')]
            ],
            q('Ổ kim loại cần khe hở nhỏ quanh viên bi để bi lăn tự do. Mực bút bi phải đặc để không tự chảy qua khe đó; nếu loãng như nước thì mực dễ rỉ ra ngoài làm lem giấy và dơ túi áo.',
              'The metal socket needs a tiny gap so the ball can roll. Ballpoint ink must be thick to stay inside; watery ink leaks through the gap, blotting paper and staining pockets.'),
            { svg: figP3, alt: q('Ruột bút dựng đứng, đầu bi chúc xuống, bên trong có mực; bên phải là ô dấu hỏi.', 'An upright refill with ink inside and its ball pointing down; on the right is a question mark box.') }),
          {
            id: 'p8nb-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử mực có trọng lượng riêng 11 000 N/m³, cột mực trong ruột cao 8 cm. Cột mực ép lên viên bi một áp suất bao nhiêu Pa?',
              'Suppose ink has a specific weight of 11,000 N/m³ and the ink column in the refill is 8 cm tall. What pressure does it exert on the ball, in Pa?'),
            figure: { svg: figP4, alt: q('Hai ô dữ kiện giả sử: 11 000 N/m³ và 8 cm, cùng ô dấu hỏi áp suất tính bằng Pa.', 'Two supposed data tiles: 11,000 N/m³ and 8 cm, plus a question mark box in Pa.') },
            answer: 880, tolerance: 0, unit: q('Pa', 'Pa'),
            commonErrors: [
              { value: 88000, feedback: q('Trọng lượng riêng tính theo mét khối. Chiều cao con đang để đơn vị gì?', 'The specific weight is per cubic metre. What unit is your height in?') },
              { value: 137500, feedback: q('Cột mực cao gấp đôi thì ép mạnh hơn hay nhẹ hơn? Phép tính của con có cho ra vậy không?', 'If the column were twice as tall, would it press more or less? Does your sum agree?') },
              { value: 8800, feedback: q('1 m có bao nhiêu xăng-ti-mét? Vậy 8 cm là mấy phần của 1 m?', 'How many centimetres are in 1 m? So what part of 1 m is 8 cm?') }
            ],
            wrongFeedback: q('Chưa khớp. Con coi lại đơn vị của từng số: chúng đã hợp nhau chưa?', 'Not yet. Check the unit of each number: do they fit together?'),
            hint: q('Áp suất cột chất lỏng tính từ hai đại lượng nào, mỗi cái đo bằng đơn vị gì?', 'Which two quantities give the pressure of a liquid column, and in what units?'),
            explain: q('Đổi 8 cm = 0,08 m. Áp suất cột mực ép lên viên bi là p = d · h = 11 000 · 0,08 = 880 Pa.',
              'Convert 8 cm = 0.08 m. Liquid column pressure on the ball: p = d · h = 11,000 · 0.08 = 880 Pa.')
          },
          {
            id: 'p8nb-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng sau theo đúng thứ tự của một điểm nhỏ trên mặt viên bi từ lúc nhận mực tới lúc để lại nét trên giấy.',
              'Put these five stages of one spot on the tip ball in the right order from picking up ink to leaving a line on paper.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Điểm đó nằm ở phía trong ổ, chạm vào cột mực', 'That spot sits inside the socket, touching the ink') },
              { text: q('Một lớp mực mỏng bám lên bề mặt điểm đó', 'A thin coat of ink clings onto that spot') },
              { text: q('Viên bi lăn, đưa điểm đó ra ngoài miệng ổ', 'The ball rolls, carrying that spot outside the socket') },
              { text: q('Điểm đó ép sát xuống bề mặt tờ giấy', 'That spot presses directly against the paper surface') },
              { text: q('Mực ở lại trên mặt giấy tạo thành nét chữ', 'Ink stays behind on the paper as a written line') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Một điểm trên mặt viên bi chạm mực bên trong ổ, được phủ lớp mực mỏng, rồi viên bi lăn đưa nó ra miệng ổ, ép xuống mặt giấy và để mực lại thành nét.',
              'A spot on the ball touches ink inside the socket, picks up a thin coat, rolls out of the socket mouth, presses onto paper, and leaves ink behind as a line.')
          },
          mc('p8nb-p6', 'real-world',
            q('Bảng ghi bốn cây bút giả sử (bi 0,5 tới 1,2 mm; viết 400 tới 2 000 m). Con cần bi tối đa 0,8 mm và viết ít nhất 1 000 m. Chọn cây nào?',
              'The table lists four supposed pens (ball 0.5 to 1.2 mm, writing length 400 to 2,000 m). You need a fine line (ball at most 0.8 mm) and at least 1,000 m of writing. Which pen fits?'),
            [
              [q('Bút A, vì viên bi nhỏ nhất 0,5 mm cho nét chữ rất mảnh', 'Pen A, because its 0.5 mm ball gives the finest line'),
                q('Bút A nét nhỏ rồi. Còn viết được bao xa?', 'Pen A has a fine ball. How far does it write?')],
              [q('Bút B, vì viết được tới 2 000 m, dài nhất trong cả bốn cây', 'Pen B, because it writes 2,000 m, the longest of all four'),
                q('Bút B viết lâu thiệt. Còn cỡ viên bi thì sao?', 'Pen B writes a long way. What about its ball size?')],
              [q('Bút C, vì viên bi 0,7 mm gọn nét và viết được tới 1 500 m', 'Pen C, with a 0.7 mm fine ball and 1,500 m writing length'),
                q('Bút C đạt cả hai: viên bi 0,7 mm không quá 0,8 mm, viết 1 500 m là dài hơn 1 000 m.', 'Pen C meets both: its 0.7 mm ball is within 0.8 mm, and 1,500 m is longer than 1,000 m.'), true],
              [q('Bút D, vì viên bi 1,0 mm vừa tay và viết được 600 m', 'Pen D, with a 1.0 mm ball and 600 m writing length'),
                q('Con so từng số của bút D với hai điều kiện: số nào đạt?', 'Compare each number of pen D with the two rules: which one passes?')]
            ],
            q('Cần viên bi không quá 0,8 mm và viết ít nhất 1 000 m. Bút A viết quá ngắn (400 m), bút B và D có viên bi quá to (1,2 mm và 1,0 mm); chỉ bút C (0,7 mm; 1 500 m) đạt cả hai.', 'You need a ball no larger than 0.8 mm and at least 1,000 m of writing. Pen A is too short (400 m), while B and D have balls that are too big (1.2 mm and 1.0 mm); only pen C (0.7 mm; 1,500 m) meets both.'),
            { svg: figP6, alt: q('Bảng bốn cây bút giả sử: A 0,5 mm, 400 m; B 1,2 mm, 2 000 m; C 0,7 mm, 1 500 m; D 1,0 mm, 600 m.', 'Table of four supposed pens: A 0.5 mm, 400 m; B 1.2 mm, 2,000 m; C 0.7 mm, 1,500 m; D 1.0 mm, 600 m.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống giả sử về cách đặt bút ở quầy kí tên, thử giấy bóng với giấy tập và khuyên em nhỏ khi bút bị tắc.',
          'Three supposed situations about storing pens at signing counters, comparing glossy vs notebook paper, and advising a sibling when a pen quits.'),
        questions: [
          mc('p8nb-a1', 'real-world',
            q('Giả sử hai quầy kí tên dùng cùng bút và giấy: quầy trái treo ngược đầu bi chĩa lên suốt đêm, sáng phải quẹt vài cái; quầy phải cắm chúc xuống, viết liền. Nghi gì và kiểm sao?',
              'Suppose two counters share identical pens and paper: left hangs pens tip-up overnight and needs scribbles each morning; right stands them tip-down and writes right away. What to suspect and test?'),
            [
              [q('Nghi quầy trái nhiều gió; chuyển quạt chỗ khác một sáng là biết', 'Suspect drafts at the left counter; move the fan for one morning'),
                q('Chuyển quạt một sáng có kiểm tra được ảnh hưởng của tư thế đầu bút chĩa lên suốt đêm không?', 'Does moving a fan for one morning test the effect of hanging the pen tip-up overnight?')],
              [q('Nghi giấy quầy trái bị ẩm; chỉ thay xấp giấy mới đúng một ngày rồi kết luận', 'Suspect damp paper on the left counter; swap the paper for one day and conclude'),
                q('Đề đã cho hai quầy dùng cùng loại giấy. Sự khác biệt rõ nhất giữa hai quầy nằm ở cách để bút nào?', 'Both counters already use the same paper. What is the clearest difference in how the pens are stored?')],
              [q('Nghi quầy trái mua trúng lô bút dỏm; vứt hết bút cũ đi mua loạt bút mới ngay', 'Suspect a bad batch of pens on the left; throw them all out and buy new ones'),
                q('Nếu vứt hết bút đi mà vẫn treo ngược đầu bi chĩa lên thì bút mới có gặp lại tình trạng cũ không?', 'If you replace the pens but still hang them tip-up overnight, won’t the new pens do the same?')],
              [q('Nghi mực tụt xa bi; đổi nửa bút chúc xuống, đếm số quẹt nhiều ngày', 'Suspect ink drains; put half tip-down and count scribbles over days'),
                q('Chia đôi số bút quầy trái (nửa chúc xuống, nửa treo ngược) rồi đếm số lần quẹt mỗi sáng nhiều ngày kiểm tra trực tiếp nguyên nhân.', 'Splitting the left counter’s pens (half tip-down, half tip-up) and counting morning scribbles over days directly tests the cause.'), true]
            ],
            q('Treo ngược đầu bi chĩa lên suốt đêm dễ làm mực tụt xa viên bi. Muốn kiểm tra, đổi nửa số bút quầy trái sang cắm chúc xuống, nửa vẫn treo ngược rồi đếm số lần quẹt mỗi sáng nhiều ngày.',
              'Hanging pens tip-up overnight lets ink drain away from the ball. To test, store half of the left counter’s pens tip-down and half tip-up, counting morning scribbles across several days.'),
            { svg: figA1, alt: q('Khung chia đôi: bên trái bút treo ngược đầu bi chĩa lên, bên phải bút cắm đầu chúc xuống trong ống; ô dấu hỏi bên phải.', 'Split frame: left pen hanging tip-up, right pen standing tip-down in a cup; question mark box on the right.') }),
          mc('p8nb-a2', 'real-world',
            q('Giả sử nhóm con muốn biết giấy bóng có làm bút bi hay đứt nét hơn giấy tập không. Cách so nào công bằng nhất?',
              'Suppose your group wants to test whether glossy paper makes a ballpoint pen skip more than notebook paper. Which comparison is fairest?'),
            [
              [q('Lấy bút mới còn đầy mực kẻ trên giấy tập, lấy bút gần hết mực kẻ trên giấy bóng', 'Use a brand-new full pen on notebook paper and a nearly empty pen on glossy paper'),
                q('Đổi luôn hai cây bút khác lượng mực thì sao biết đứt nét là do giấy bóng hay do bút sắp hết mực?', 'Using two different pens mixes ink level with paper type—how can you tell which caused skipping?')],
              [q('Cùng bút, người, đầu chúc xuống, kẻ 20 đường 10 cm, đổi giấy, lặp nhiều lần', 'Same pen, writer, tip-down; draw 20 lines of 10 cm, swap paper over trials'),
                q('Giữ nguyên cây bút, người kẻ, tư thế chúc xuống và số đường, chỉ đổi loại giấy rồi lặp nhiều lần giúp so sánh công bằng.', 'Keeping pen, writer, tip-down angle and 20 lines of 10 cm constant while changing only paper across trials is fair.'), true],
              [q('Kẻ nhanh tay trên giấy bóng một lần rồi kẻ chậm tay trên giấy tập', 'Draw quickly once on glossy paper and slowly on notebook paper'),
                q('Thay đổi tốc độ tay kẻ giữa hai tờ giấy có làm kết quả bị lệch không? Và kẻ một lần đã đủ chắc chưa?', 'Changing drawing speed between papers biases the test, and is one single trial enough?')],
              [q('Dán giấy bóng lên tường viết ngang, còn giấy tập để trên bàn viết chúc xuống', 'Tape glossy paper on a wall to write sideways, while notebook paper lies flat on a desk'),
                q('Ngoài loại giấy, con còn đổi điều gì nữa?', 'Apart from the paper, what else did you change?')]
            ],
            q('Muốn so công bằng hai loại giấy, cần giữ nguyên cùng cây bút, cùng người, tư thế đầu bút chúc xuống, cùng kẻ 20 đường dài 10 cm rồi đếm chỗ đứt nét, chỉ đổi loại giấy và lặp nhiều lần.',
              'For a fair test, keep the same pen, writer, tip-down posture and 20 lines of 10 cm, counting skips while changing only paper type across repeated trials.'),
            { svg: figA2, alt: q('Hai tờ giấy cạnh nhau: bên trái tờ giấy bóng sáng, bên phải tờ giấy tập kẻ ngang; ô dấu hỏi ở bên phải.', 'Two sheets side by side: glossy sheet on the left, lined notebook sheet on the right; question mark box on the right.') }),
          {
            id: 'p8nb-a3', type: 'open', kind: 'explain',
            prompt: q('Cây bút bi bị tắc, em nhỏ định lấy hộp quẹt hơ đầu bút cho mực chảy, không được thì ngậm đuôi ruột mà thổi. Con sẽ khuyên em thế nào?',
              'A ballpoint pen quits, so your younger sibling wants to heat the tip with a lighter, or put the refill tail in their mouth to blow. What would you advise?'),
            figure: { svg: figA3, alt: q('Khung trung tính vẽ một ruột bút bi dựng cạnh tờ giấy có nét đứt khúc, cùng ô dấu hỏi bên phải.', 'A neutral frame showing a ballpoint refill beside paper with a broken line, next to a question mark box.') },
            points: [
              q('Đừng hơ lửa vì vỏ nhựa dễ cháy chảy và có thể làm phỏng tay.', 'Never use a flame: plastic melts or burns and can scald your hand.'),
              q('Đừng ngậm hay thổi ruột bút vì mực có thể lọt vô miệng.', 'Never put the refill in your mouth or blow it: ink can get in your mouth.'),
              q('Cắm đầu bút chúc xuống một lát rồi quẹt giấy nháp; không ra thì thay ruột.', 'Stand it tip-down a bit, then scribble on scrap paper; if still stuck, swap refills.')
            ],
            model: q('Đừng hơ lửa đầu bút nhé, nhựa chảy ra dễ phỏng tay lắm. Cũng đừng ngậm đuôi ruột mà thổi kẻo mực vô miệng. Em cứ cắm đầu bút chúc xuống một lát rồi quẹt nhẹ lên giấy nháp, nếu vẫn không ra thì thay ruột mới cho an toàn.',
              'Do not heat the pen tip—melting plastic can burn your hand. Never put the refill in your mouth to blow either, or ink can get in. Just stand it tip-down for a while and scribble on scrap paper; if it still will not write, swap in a new refill.'),
            explain: q('Câu khuyên đủ ý gồm ba phần: không hơ lửa (cháy nhựa, phỏng tay), không ngậm thổi ruột (mực vô miệng), và cách an toàn là để đầu bút chúc xuống một lát rồi quẹt giấy nháp hoặc thay ruột.',
              'A complete reply covers three points: no flame (burns/melting plastic), no blowing by mouth (ink ingestion), and the safe fix—stand tip-down, test on scrap paper, or replace the refill.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà: dán một tờ giấy dưới mặt bàn, ngồi dưới viết chữ “bút” liên tục rồi đếm số chữ tới lúc mất nét (mỏi cổ thì nghỉ). Tiếp theo viết y vậy trên mặt bàn, đếm tới 50 chữ thì ngừng, rồi thử thêm với bút chì. Kẻ bảng ba dòng và viết 2 câu nói cây nào không cần trọng lượng của mực và vì sao.',
          'At-home task: tape paper under a desk, sit beneath it, write “pen” repeatedly and count how many words until it quits (rest if your neck tires). Then write the same way on top of the desk up to 50 words, and test a pencil too. Make a three-row table and write 2 sentences on which tool does not need ink weight and why.')
      },
      review: {
        cards: [
          { id: 'p8nb-r1', front: q('Đầu bút bi cấu tạo thế nào để đưa mực lên giấy khi viết?', 'How is a ballpoint tip built to transfer ink onto paper?'),
            back: q('Đầu bút có viên bi nhỏ (đường kính thường 0,5 tới 1 mm) kẹp trong ổ kim loại vừa đủ lỏng để xoay. Kéo bút trên giấy tạo lực ma sát làm viên bi lăn, đưa mực từ trong ra ngoài lên giấy.', 'The tip holds a tiny 0.5–1 mm ball inside a metal socket loose enough to spin. Paper friction rolls the ball, carrying ink from inside onto the paper.') },
          { id: 'p8nb-r2', front: q('Vì sao đa số bút bi thường viết ngửa chỉ được vài chữ rồi tắc dù còn nhiều mực?', 'Why do most regular ballpoint pens quit after a few words upside down even when full?'),
            back: q('Mực bút bi đặc như mật và cần trọng lượng cột mực đè sát viên bi. Khi đầu bút chĩa lên, trọng lượng vẫn hướng xuống đất nên kéo mực rời viên bi; lớp mực còn bám quanh bi viết thêm vài chữ rồi hết.', 'Ballpoint ink is thick like honey and relies on its weight to press against the ball. Pointing up pulls ink away from the ball, so only the thin clinging coat writes a few words before running out.') },
          { id: 'p8nb-r3', front: q('Vì sao đuôi ruột bút bi thường phải để hở thay vì bít kín?', 'Why is the back tail of a regular ballpoint refill left open instead of sealed?'),
            back: q('Khi mực tụt dần xuống đầu bút, không khí bên ngoài đi qua đuôi ruột để thế chỗ và giữ áp suất cân bằng. Bít kín đuôi ruột sẽ làm mực khó xuống và bút mau tắc.', 'As ink drops toward the tip, outside air enters through the open tail to replace it and keep pressure balanced. Sealing the tail holds the ink back and makes the pen quit.') },
          { id: 'p8nb-r4', front: q('Ruột bút dùng trong tàu Apollo (1969) làm cách nào để viết được ở mọi tư thế?', 'How did Apollo-era space pen refills (1969) write at any angle?'),
            back: q('Ruột bút kín có khí nitrogen nén khoảng 345 kPa (gấp hơn ba lần áp suất khí quyển) ở phía đuôi ruột để đẩy mực áp sát viên bi ngay cả khi viết ngửa.', 'Sealed refills held compressed nitrogen at about 345 kPa (over three times atmospheric pressure) at the tail to push ink onto the ball even upside down.') },
          { id: 'p8nb-r5', front: q('Cần nhớ quy tắc an toàn nào khi dùng và xử lí bút bi bị tắc?', 'What safety rules matter when handling a ballpoint pen that quits?'),
            back: q('Không hơ lửa đầu bút vì nhựa dễ cháy chảy và phỏng tay; không ngậm hay thổi ruột bút kẻo mực vô miệng; không chĩa đầu bút vô mặt ai. Hãy cắm đầu chúc xuống một lát, quẹt giấy nháp hoặc thay ruột.', 'Never heat the tip with a flame (burning plastic and scalds), never put refills in your mouth to blow, and never point tips at faces. Stand tip-down, scribble on scrap paper, or swap refills.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
