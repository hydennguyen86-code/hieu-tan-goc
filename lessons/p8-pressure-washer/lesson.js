/* Lesson: p8-pressure-washer — Máy rửa xe: cũng nước máy, sao xịt bay cả bùn khô? /
 * The car-wash jet: how does plain tap water strip dry mud?:
 * cảnh thật: ba chở con ra tiệm rửa xe sau trận mưa; bùn bám gầm xe khô cứng, ở nhà xối cả
 * thùng nước không ra; chú thợ cắm ống vô đúng vòi nước máy bình thường, bật máy, bóp cò là
 * bùn bay từng mảng; trong máy có động cơ đẩy các piston nhỏ chạy tới lui trong ống trụ;
 * piston lùi thì nước qua van một chiều vào buồng, piston tiến thì ép nước dưới áp suất lớn
 * (lực đẩy lớn trên mặt piston nhỏ) qua van ra vô ống cao áp tới đầu béc (đầu phun có lỗ nhỏ)
 * rồi phóng thành tia mạnh đánh bật bùn; số thật: vòi nước máy thường khoảng 200 tới 300 kPa,
 * một máy rửa gia đình chạy khoảng 11 700 kPa và phun chừng 5 lít mỗi phút; an toàn: tia nước
 * đủ sức xuyên da, trẻ em không cầm máy, không chĩa vô người hay thú, đứng cách xa khi người
 * lớn đang xịt (bài mở rộng phần Khối lượng riêng và Áp suất, KHTN 8).
 *
 * Kĩ năng đo:
 * - p8-kn-why: p8kn-c1 p8kn-p1 p8kn-p2 p8kn-p3 p8kn-a1
 * - p8-kn-act: p8kn-c2 p8kn-p4 p8kn-p5 p8kn-p6 p8kn-a2 p8kn-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Sách hướng dẫn máy rửa K 5 Power Control,
 *   https://s1.kaercher-media.com/documents/manuals/raw/000/BTA-5775706-000-01.pdf [trích]:
 *   áp suất làm việc 11,7 MPa (11 700 kPa); lượng nước 5,0 lít mỗi phút; tia nước có thể xuyên
 *   da, bị trúng thì đi bệnh viện liền. Trong bài chỉ nói "một máy rửa gia đình", không ghi tên hiệu.
 * - CDC, 2024, https://www.cdc.gov/natural-disasters/safety/pressure-washer-safety.html [trích]:
 *   tia nước mạnh gây vết thương nặng dù mới đầu nhìn nhỏ; không cho trẻ cầm máy; giữ trẻ ở
 *   khoảng cách an toàn.
 * - Consumer Reports, 2016,
 *   https://www.consumerreports.org/pressure-washers/safety-alert-under-pressure/ [trích]:
 *   máy dùng bơm và béc hẹp để tăng áp suất nước lên khoảng 30 tới 80 lần.
 * - History of Simple Things (video tiếng Anh, xác minh 2027-01-01),
 *   https://www.youtube.com/watch?v=yg9XyPrUyuw [đọc trọn lời thoại]: vòi thường khoảng 200 tới
 *   300 kPa; bơm ép nước; các loại béc; không chĩa vô người. Không dùng từ "kinetic energy".
 * - Hiệu điện cơ (video tiếng Việt, xác minh 2027-01-01),
 *   https://www.youtube.com/watch?v=65UktaMUGF8 [đọc trọn lời thoại]: ba piston, van vô và van
 *   ra; van kẹt rác thì nước yếu, ống giật.
 *
 * Quy ước số liệu: máy mẫu 20 giây và 6 ca trò 1, thí nghiệm 10 viên gạch 30 cm vs 60 cm ở
 * p8kn-c2, hai máy lực 1 000 N với 1 cm² và 4 cm² ở p8kn-p1, bài toán 2 000 N trên 2 cm² ở
 * p8kn-p4, bảng 4 máy A–D (5 000 tới 12 000 kPa; 6 tới 13 lít/phút) ở p8kn-p6, hai tiệm ở
 * p8kn-a1 và thử béc 15° vs 40° ở p8kn-a2 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-pressure-washer/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, poly = D.poly,
    pumpUnit = D.pumpUnit, nozzleJet = D.nozzleJet, mudPatch = D.mudPatch;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', WATER = '#38bdf8',
    GREEN = '#15803d', LINE = '#334155', SURF = '#0284c7', AMBER = '#d97706',
    VALVE = '#f97316', SLATE = '#64748b', PISTON = '#475569', HOSE = '#1e293b',
    NOZZLE = '#facc15', MUD = '#92400e', PAPER = '#ffffff', BG = '#f8fafc';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm²|cm|m²|m|kPa|Pa|N|L|lít|giây|phút|độ|lần|viên|gang|câu|phần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm²|cm|m²|m|kPa|Pa|N|L|litres?|s|sec|seconds?|min|minutes?|deg|times?|tiles?|spans?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: tap water into washer -> mud strips off + ? ---------- */
  var figHook = card(
    rect(16, 20, 174, 146, BG, SLATE, 1.8, 10) +
    nozzleJet(24, 92, { spread: 9 }) +
    mudPatch(138, 62, 34, 58, false) +
    go(196, 94, 224, 94, SLATE, 4.5) +
    rect(232, 28, 152, 130, BG, SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(308, 108, '?', RED, 40) +
    lab(103, 202, 'cũng nước máy', 'same tap water', BLUE) +
    lab(308, 202, 'sao mạnh?', 'why so strong?', RED),
    238
  );

  /* ---------- learning part 1: piston & valves, high pressure push, narrow nozzle jet ---------- */
  var figPiston = card(
    rect(16, 22, 168, 146, BG, SLATE, 1.8, 10) +
    pumpUnit(56, 70, { push: false }) +
    go(76, 52, 46, 52, BLUE, 4) +
    path('M200,18 V172', '#cbd5e1', 2) +
    rect(216, 22, 168, 146, BG, SLATE, 1.8, 10) +
    pumpUnit(256, 70, { push: true }) +
    go(238, 52, 274, 52, RED, 4.5) +
    lab(100, 212, 'lùi: hút nước', 'back: draws in', BLUE) +
    lab(300, 212, 'tiến: ép mạnh', 'in: presses', RED),
    252
  );

  var figValve = card(
    rect(16, 22, 368, 146, BG, SLATE, 1.8, 10) +
    pumpUnit(156, 72, { push: true }) +
    go(218, 148, 218, 122, BLUE, 4) +
    go(218, 60, 218, 34, RED, 4) +
    lab(200, 212, 'hai van một chiều: một hướng', 'two one-way valves: one way', AMBER),
    252
  );

  var figNozzle = card(
    rect(16, 22, 368, 146, BG, SLATE, 1.8, 10) +
    nozzleJet(56, 94, { spread: 8 }) +
    mudPatch(248, 58, 44, 72, false) +
    dot(236, 70, 5, MUD, '#451a03', 1.2) +
    dot(228, 112, 4, MUD, '#451a03', 1.2) +
    lab(200, 212, 'lỗ hẹp phóng tia đánh bùn', 'narrow tip strips mud', BLUE),
    252
  );

  /* ---------- learning part 2: real numbers (200-300 kPa vs 11 700 kPa, 5 L/min) ---------- */
  /* figRealNum: box 1 y=62 h=58 text y=86; box 2 y=132 h=58 text y=154; height 208 */
  var figRealNum = card(
    lab(200, 32, 'Số đo ngoài đời', 'Real measurements', BLUE) +
    rect(14, 62, 372, 58, '#e0f2fe', SURF, 2, 10) +
    lab(200, 86, 'Vòi thường: 200–300 kPa', 'Tap water: 200–300 kPa', BLUE) +
    rect(14, 132, 372, 58, '#fef3c7', AMBER, 2, 10) +
    lab(200, 154, 'Máy: 11 700 kPa · 5 lít/ph', 'Washer: 11,700 kPa · 5 L/min', AMBER),
    208
  );

  var figCompare = card(
    rect(16, 22, 168, 146, BG, SLATE, 1.8, 10) +
    rect(46, 84, 56, 20, SLATE, LINE, 1.8, 3) +
    path('M102,94 Q138,96 146,144', WATER, 6) +
    path('M200,18 V172', '#cbd5e1', 2) +
    rect(216, 22, 168, 146, BG, SLATE, 1.8, 10) +
    nozzleJet(232, 92, { spread: 6 }) +
    lab(100, 212, 'vòi thường', 'plain tap', SLATE) +
    lab(300, 212, 'qua máy rửa', 'through pump', BLUE),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 18, 168, 108, BG, SLATE, 1.8, 10) +
    pumpUnit(56, 48, { push: true }) +
    rect(216, 18, 168, 108, BG, SLATE, 1.8, 10) +
    nozzleJet(228, 72, { spread: 7 }) +
    path('M200,138 V264', '#cbd5e1', 2) +
    lab(100, 168, 'piston ép', 'piston presses', RED) +
    lab(300, 168, 'lỗ béc hẹp', 'narrow nozzle', BLUE) +
    lab(100, 228, 'van một chiều', 'one-way valves', AMBER) +
    lab(300, 228, '11 700 kPa', '11,700 kPa', GREEN),
    274
  );

  /* ---------- question figures (NEUTRAL, NO red push arrows, ONE ? at end) ---------- */
  /* figC1: hose with nozzle removed pouring gently onto mud + ? */
  var figC1 = card(
    rect(16, 22, 214, 144, BG, SLATE, 1.8, 10) +
    rect(30, 74, 72, 16, HOSE, INK, 1.8, 3) +
    path('M102,82 Q132,86 140,134', WATER, 7) +
    mudPatch(158, 96, 48, 52, false) +
    rect(246, 36, 136, 114, BG, SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'tháo béc sao bùn không bay?', 'no nozzle: why mud stays?', BLUE),
    248
  );

  /* figC2: bricks at 30 cm vs 60 cm + ? */
  var figC2 = card(
    rect(16, 22, 214, 144, BG, SLATE, 1.8, 10) +
    mudPatch(38, 48, 42, 34, false) +
    same(122, 70, '30 cm', BLUE, 22) +
    mudPatch(38, 104, 42, 34, false) +
    same(122, 126, '60 cm', BLUE, 22) +
    rect(246, 36, 136, 114, BG, SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'thử cách nào chắc nhất?', 'which test is most reliable?', BLUE),
    248
  );

  /* figP1 (connect): two pistons, same 1 000 N, left 1 cm² vs right 4 cm² + ? */
  var figP1 = card(
    rect(16, 22, 214, 144, BG, SLATE, 1.8, 10) +
    rect(46, 46, 36, 62, '#e2e8f0', SLATE, 1.8, 3) +
    rect(52, 52, 24, 24, PISTON, INK, 1.6, 2) +
    rect(52, 78, 24, 26, WATER, '#0284c7', 1.2, 2) +
    same(64, 136, '1 cm²', BLUE, 22) +
    rect(134, 46, 68, 62, '#e2e8f0', SLATE, 1.8, 3) +
    rect(140, 52, 56, 24, PISTON, INK, 1.6, 2) +
    rect(140, 78, 56, 26, WATER, '#0284c7', 1.2, 2) +
    same(168, 136, '4 cm²', BLUE, 22) +
    rect(246, 36, 136, 114, BG, SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'máy nào ép áp suất lớn hơn?', 'which has higher pressure?', BLUE),
    248
  );

  /* figP2 (find-error): very long coiled hose + ? */
  var figP2 = card(
    rect(16, 22, 214, 144, BG, SLATE, 1.8, 10) +
    path('M36,64 H196 Q208,64 208,80 Q208,96 196,96 H46 Q34,96 34,112 Q34,128 46,128 H196', HOSE, 6) +
    rect(246, 36, 136, 114, BG, SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'ống dài gấp đôi có mạnh hơn?', 'does a 2x hose spray harder?', RED),
    248
  );

  /* figP3 (what-if): pump running with empty dry chamber (water: false) + ? */
  var figP3 = card(
    rect(16, 22, 214, 144, BG, SLATE, 1.8, 10) +
    pumpUnit(76, 68, { push: true, water: false }) +
    rect(246, 36, 136, 114, BG, SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'quên mở vòi sẽ ra sao?', 'tap left shut: what happens?', RED),
    248
  );

  /* figP4 (numeric): 2 000 N and 2 cm² -> ? kPa, ZERO answers or intermediates */
  var figP4 = card(
    rect(8, 18, 186, 66, '#e0f2fe', SURF, 2, 10) +
    same(101, 58, '2 000 N', BLUE, 24) +
    rect(206, 18, 186, 66, '#dcfce7', GREEN, 2, 10) +
    same(299, 58, '2 cm²', GREEN, 24) +
    rect(104, 100, 192, 64, BG, SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 142, '? kPa', RED, 28) +
    lab(200, 204, 'áp suất ép lên nước?', 'pressure on the water?', RED),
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

  /* figP6 (table): 4 supposed washers A-D, ALL rows neutral white */
  var figP6 = (function () {
    var rows = [
      ['A', '12000', '12 000', '12,000', '11', '11 L/ph', '11 L/min'],
      ['B', '5000', '5 000', '5,000', '6', '6 L/ph', '6 L/min'],
      ['C', '10000', '10 000', '10,000', '6', '6 L/ph', '6 L/min'],
      ['D', '6000', '6 000', '6,000', '13', '13 L/ph', '13 L/min']
    ];
    var s = lab(52, 28, 'Máy', 'Unit', INK) +
      lab(176, 28, 'Áp (kPa)', 'kPa', BLUE) +
      lab(318, 28, 'Nước', 'Water', SURF) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 66 + 64 * i;
      s += rect(4, y0, 392, 60, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-unit="' + r[0] + '" data-press="' + r[1] + '" data-flow="' + r[4] + '"') +
        same(52, y0 + 38, r[0], INK) +
        lab(176, y0 + 25, r[2], r[3], INK) +
        lab(318, y0 + 25, r[5], r[6], INK);
    });
    return card(s + lab(200, 350, 'chọn máy nào hợp nhất?', 'which washer fits best?', BLUE), 390);
  })();

  /* figA1: left steady hose vs right shaking hose from sandy bucket + ? */
  var figA1 = card(
    rect(16, 22, 214, 144, BG, SLATE, 1.8, 10) +
    path('M28,88 H108', HOSE, 6) +
    path('M123,28 V160', '#cbd5e1', 2, ' stroke-dasharray="4 3"') +
    path('M134,86 Q150,70 166,86 Q182,102 198,86 Q210,74 218,86', HOSE, 6) +
    rect(152, 118, 52, 34, '#e2e8f0', SLATE, 1.8, 4) +
    dot(168, 142, 3, AMBER, '#92400e', 1) + dot(184, 144, 3, AMBER, '#92400e', 1) +
    rect(246, 36, 136, 114, BG, SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'nghi gì và kiểm thế nào?', 'what to suspect and test?', BLUE),
    244
  );

  /* figA2: 15° nozzle vs 40° nozzle + ? */
  var figA2 = card(
    rect(16, 22, 214, 144, BG, SLATE, 1.8, 10) +
    poly('30,52 48,56 48,64 30,68', NOZZLE, '#a16207', 1.5) +
    path('M50,60 L124,48 M50,60 L124,72', WATER, 2.5) +
    same(176, 68, '15°', BLUE, 22) +
    poly('30,114 48,118 48,126 30,130', NOZZLE, '#a16207', 1.5) +
    path('M50,122 L124,96 M50,122 L124,148', WATER, 2.5) +
    same(176, 130, '40°', BLUE, 22) +
    rect(246, 36, 136, 114, BG, SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'so hai béc sao công bằng?', 'how to compare fairly?', BLUE),
    244
  );

  /* figA3 (open): STRICTLY NEUTRAL greys + red ? only */
  var figA3 = card(
    rect(20, 28, 208, 128, '#f8fafc', '#64748b', 2, 10) +
    rect(36, 80, 62, 14, '#475569', '#0f172a', 1.8, 3) +
    poly('98,78 118,83 118,91 98,96', '#94a3b8', '#334155', 1.6) +
    path('M124,87 H156', '#64748b', 2.4, ' stroke-dasharray="6 5"') +
    rect(164, 58, 36, 76, '#e2e8f0', '#475569', 2, 8) +
    rect(246, 36, 136, 114, '#f8fafc', '#64748b', 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', '#dc2626', 38) +
    lab(200, 194, 'nên khuyên em nhỏ ra sao?', 'what should you tell them?', '#0f172a'),
    234
  );

  var altPiston = q('Bên trái piston xám đậm lùi lại hút nước xanh vô ống trụ; bên phải piston tiến tới với mũi tên đỏ ép mạnh khối nước.',
    'Left: dark grey piston pulling back to draw blue water in; right: piston pushing forward with red force arrow compressing water.');
  var altValve = q('Buồng bơm có hai van một chiều màu cam ở đầu vào và đầu ra giúp nước chỉ chảy theo một hướng duy nhất.',
    'Pump chamber with two orange one-way valves at inlet and outlet so water moves in one direction only.');
  var altNozzle = q('Ống cao áp đen nối đầu béc vàng có lỗ hẹp phóng tia nước xanh đẩy bật từng mảng bùn nâu.',
    'Black high-pressure hose feeding a yellow narrow-hole nozzle whose blue jet strips brown mud.');
  var altCompare = q('Bên trái vòi nước máy chảy xuống nhẹ nhàng; bên phải tia nước qua máy rửa và đầu béc phun thẳng rất mạnh.',
    'Left: plain tap water pouring gently; right: high-speed jet spraying straight from a washer nozzle.');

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
    id: 'p8-pressure-washer',
    version: 1,
    minutes: 30,
    summary: q('Mở rộng bài Áp suất: máy rửa xe lấy đúng nước máy thường mà xịt bay bùn khô bằng cách nào?',
      'Extension of Pressure: how does a car-wash machine use plain tap water to strip dry mud?'),
    terms: [
      q('áp lực', 'normal force'),
      q('áp suất', 'pressure'),
      q('diện tích bị ép', 'pressed area'),
      q('áp suất chất lỏng', 'liquid pressure'),
      q('lực ma sát', 'friction'),
      q('tốc độ', 'speed')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Hiệu điện cơ', verified: '2027-01-01', title: q('Tháo máy rửa xe ra coi piston và van', 'Inside a car-wash pump: pistons and valves (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=65UktaMUGF8' },
      { kind: 'video', lang: 'en', source: 'History of Simple Things', verified: '2027-01-01', title: q('Máy rửa áp lực chạy ra sao? (tiếng Anh)', 'How does a pressure washer work?'), url: 'https://www.youtube.com/watch?v=yg9XyPrUyuw' }
    ],
    steps: {
      hook: {
        scenario: q('Ba chở con ra tiệm rửa xe sau trận mưa. Bùn bám gầm xe khô cứng, ở nhà ba xối cả thùng nước không ra. Chú thợ cắm ống vô đúng vòi nước máy thường, bật máy, bóp cò một cái là bùn bay từng mảng.',
          'Dad takes you to a car wash after heavy rain. Dry mud clings hard under the bike—buckets of water at home barely touched it. The worker hooks a machine to a plain tap, flips it on, pulls the trigger, and mud flies off.'),
        prompt: q('Cũng đúng nước máy đó, sao qua cái máy rửa xe lại xịt mạnh dữ vậy?',
          'It is the exact same tap water—why does it spray so fiercely through the machine?'),
        figure: { svg: figHook, alt: q('Đầu béc vàng nối ống đen phóng tia nước xanh làm bật mảng bùn nâu, mũi tên chỉ sang ô dấu hỏi.',
          'A yellow nozzle on a black hose spraying a blue jet onto brown mud, with an arrow pointing to a question mark box.') },
        options: [
          { text: q('Vì máy tự pha sẵn thứ xà bông ăn mòn cực mạnh trộn vô dòng nước', 'Because the machine secretly mixes harsh corrosive soap into the water') },
          { text: q('Vì bơm trong máy ép nước dưới áp suất rất lớn rồi phóng qua lỗ hẹp', 'Because the pump compresses water at huge pressure through a tiny hole') },
          { text: q('Vì nước đi qua máy được đun nóng lên nên đánh tan được bùn khô', 'Because the machine heats the water, and hot water breaks up dry mud') }
        ],
        answer: 1,
        reveal: q('Nước ra vẫn lạnh, và không pha xà bông vẫn xịt bay bùn được. Bên trong có bơm dùng piston ép nước dưới áp suất rất lớn rồi cho nước chui qua lỗ hẹp ở đầu béc để phóng thành tia mạnh.', 'The water comes out cold, and it strips mud even without soap. Inside, a pump uses pistons to press the water to a very high pressure, then sends it through a narrow nozzle hole as a strong jet.')
      },
      explore: {
        intro: q('Máy mẫu xịt sạch mảng bùn khô trong 20 giây và 6 ca ở trò 1 đều là giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả; mỗi câu chỉ tính lần đoán đầu.',
          'The 20-second model patch and all 6 cases in game 1 are supposed models. Pick a case, guess first, then see the result; only your first guess counts.'),
        widget: 'p8-pressure-washer/lab',
        tasks: [
          { id: 'p8kn-t1', auto: true, text: q('Mở Mảng bùn sạch mau hơn hay lâu hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Mud cleaned faster or slower? Get 4 cases right on the first guess.') },
          { id: 'p8kn-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'p8kn-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào giúp bùn sạch mau hơn, lâu hơn, hay gần như vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes clean faster, slower, or about the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bên trong máy rửa xe làm cách nào ép nước mạnh tới vậy?', 'How does the pump inside a pressure washer squeeze water so hard?'),
            items: [
              { svg: figPiston, alt: altPiston,
                text: q('Động cơ đẩy các piston nhỏ chạy tới lui: lùi thì hút nước, tiến thì tạo **áp suất** rất lớn.', 'A motor drives small pistons back and forth: back draws water in, forward creates huge **pressure**.') },
              { svg: figValve, alt: altValve,
                text: q('Hai van một chiều (một van vô, một van ra) giữ nước chỉ đi một hướng từ vòi ra ống cao áp.', 'Two one-way valves (inlet and outlet) keep water moving one way from tap to high-pressure hose.') },
              { svg: figNozzle, alt: altNozzle,
                text: q('Nước tới đầu béc (đầu phun có lỗ nhỏ), phóng ra với **tốc độ** lớn đánh bật bùn trên chỗ nhỏ.', 'Water reaches the narrow-hole nozzle tip and shoots out at high **speed**, stripping mud off a tiny spot.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Máy có sẵn xà bông mạnh? Không: nước máy không pha gì vẫn xịt bay bùn; xà bông chỉ là thứ thêm vô sau.', 'Does it hide harsh soap? No: plain tap water strips mud on its own; soap is only added separately.') },
          { type: 'callout', kind: 'myth', text: q('Máy tự làm ra thêm nước? Không: lượng nước mỗi phút ra bao nhiêu là vô bấy nhiêu, máy chỉ ép nó mạnh hơn.', 'Does it make extra water? No: the water per minute leaving equals what enters; the pump only raises pressure.') },
          {
            type: 'check',
            question: mc('p8kn-c1', 'explain',
              q('Giả sử chú thợ tháo đầu béc ra rồi bật máy: lượng nước mỗi phút vẫn thế nhưng chỉ đổ ào ào, bùn khô không bay. Vì sao?',
                'Suppose the worker removes the nozzle tip and starts the washer: the same water per minute pours out lazily and dry mud stays put. Why?'),
              [
                [q('Vì tháo đầu béc làm động cơ và piston bên trong máy tự động ngừng đẩy nước', 'Because removing the nozzle tip automatically stops the motor and pistons from moving'),
                  q('Đề nói lượng nước mỗi phút vẫn đổ ra y như cũ. Nếu piston ngừng chạy thì nước có chảy đều thế không?', 'The prompt says the same water per minute still flows out. Would it if the pistons stopped?')],
                [q('Vì thiếu đầu béc bằng kim loại nên nước không còn nhận được chất tẩy rửa', 'Because without the metal nozzle tip, the water gets no cleaning soap'),
                  q('Máy rửa xe đánh bay bùn bằng xà bông trong đầu béc hay bằng tia nước tốc độ lớn?', 'Does the washer strip mud using soap inside the nozzle or using a high-speed water jet?')],
                [q('Vì không còn lỗ hẹp giữ nước lại nên nước không bị ép mạnh và chảy chậm ra', 'Because without the narrow hole, water builds little pressure and runs slow'),
                  q('Mất lỗ hẹp cản dòng, nước thoát tự do qua miệng ống rộng nên áp suất trong ống không dâng cao và tia chảy chậm.', 'Without the narrow opening holding flow back, water exits wide and slow without building high pressure.'), true]
              ],
              q('Lỗ hẹp ở đầu béc cản dòng thoát để piston ép nước đạt áp suất rất cao rồi phóng đi nhanh. Khi tháo béc ra, nước thoát qua miệng ống rộng nên không bị ép mạnh và chỉ chảy ào ào.',
                'The narrow nozzle restricts outflow so the pump builds huge pressure and launches a fast jet. Removing it lets water exit wide with little pressure and low speed.'),
              { svg: figC1, alt: q('Ống cao áp đen không có đầu béc đổ dòng nước xanh yếu xuống mảng bùn nâu bên trái, cạnh ô dấu hỏi bên phải.', 'A black hose without its nozzle pouring weak blue water onto brown mud on the left, next to a question mark box.') })
          },
          {
            type: 'chain',
            title: q('So áp suất vòi nước máy thường với máy rửa xe ngoài đời', 'Comparing tap pressure with a real household pressure washer'),
            items: [
              { svg: figRealNum, alt: q('Hai thẻ số liệu thật: vòi nước máy thường khoảng 200 tới 300 kPa; một máy rửa gia đình đạt khoảng 11 700 kPa, phun 5 lít mỗi phút.', 'Two real measurement cards: plain tap water about 200 to 300 kPa; a household washer about 11,700 kPa at 5 L per minute.'),
                text: q('Vòi thường quanh 200–300 kPa; một máy rửa gia đình đạt chừng 11 700 kPa và dùng khoảng 5 lít mỗi phút.', 'Plain taps run near 200–300 kPa; a household washer reaches ~11,700 kPa using about 5 litres per minute.') },
              { svg: figCompare, alt: altCompare,
                text: q('Bơm và lỗ béc hẹp nâng **áp suất chất lỏng** cao hơn vòi thường hàng chục lần dù ít tốn nước.', 'Pump and narrow tip raise **liquid pressure** dozens of times above tap water while using little water.') }
            ]
          },
          {
            type: 'check',
            question: mc('p8kn-c2', 'real-world',
              q('Giả sử nhóm con (có người lớn cầm máy) muốn biết đứng gần hơn có làm sạch bùn mau hơn không. Cách thử nào chắc nhất?',
                'Suppose your group (with an adult holding the washer) wants to test whether standing closer strips mud faster. Which test is most reliable?'),
              [
                [q('10 viên gạch cùng lượng bùn, phơi đều: 5 viên xịt 30 cm, 5 viên 60 cm, cùng máy, béc, bấm giờ', '10 equal muddy bricks dried alike: 5 at 30 cm, 5 at 60 cm, same machine and tip, timed'),
                  q('Dùng 10 viên gạch giống nhau chia hai khoảng cách 30 cm và 60 cm, giữ nguyên máy, béc và bấm giờ tách riêng tác động của khoảng cách.', 'Splitting 10 matching muddy bricks between 30 cm and 60 cm with the same washer and tip timed cleanly isolates distance.'), true],
                [q('Xịt thử đúng một viên gạch ở gần thấy bùn bay nhanh là đủ ghi kết luận đứng gần tốt hơn', 'Spray just one muddy brick up close, watch mud fly off fast, and conclude closer is faster'),
                  q('Chỉ thử một viên ở gần mà không so với nhóm ở xa thì làm sao biết nhanh hơn bao nhiêu?', 'Testing only one brick up close with no far-distance group cannot prove which distance is faster.')],
                [q('Viên đứng gần dùng đầu béc lỗ hẹp, còn viên đứng xa đổi sang đầu béc xoè rộng hơn', 'Use a narrow tip on the close brick, and switch to a wide-fan tip on the farther brick'),
                  q('Đổi luôn cả loại đầu béc lẫn khoảng cách thì kết quả khác nhau là do khoảng cách hay do đầu béc?', 'Both nozzle type and distance changed here. How could you tell which caused the difference?')],
                [q('Đi hỏi vài chú thợ ở tiệm xem mọi người thường quen đứng gần hay đứng xa hơn khi rửa xe', 'Ask several car-wash workers whether they usually prefer standing close or far when washing'),
                  q('Thói quen của thợ có thay cho phép đo bấm giờ công bằng trên cùng loại bùn được không?', 'Do workers’ habits replace a fair timed measurement on identical muddy bricks?')]
              ],
              q('Thử nghiệm chắc chắn cần 10 viên gạch trét cùng lượng bùn và phơi đều, chia 5 viên xịt cách 30 cm và 5 viên cách 60 cm, dùng cùng máy, cùng đầu béc và bấm giờ tới lúc sạch.',
                'A reliable test prepares 10 identical muddy bricks dried alike, spraying 5 at 30 cm and 5 at 60 cm with the same washer and nozzle while timing how long each takes to clean.'),
              { svg: figC2, alt: q('Hai viên gạch dính bùn đặt ở hai mốc 30 cm và 60 cm bên trái, cạnh ô dấu hỏi bên phải.', 'Two muddy bricks marked at 30 cm and 60 cm on the left, beside a question mark box on the right.') })
          },
          { type: 'callout', kind: 'warning', text: q('Tia nước đủ sức xuyên da; trẻ em không cầm máy, đứng cách xa, không chĩa vô người hay thú; trúng tia thì đi bệnh viện ngay dù vết nhỏ.', 'The jet can pierce skin; kids must never hold the washer, stand well back, and never aim at people or pets; if hit, go to hospital at once even for a tiny mark.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hai khung tóm tắt: piston ép nước qua van một chiều và tia nước phóng qua lỗ béc hẹp với áp suất khoảng 11 700 kPa.', 'Two summary panels: piston compressing water past one-way valves, and a jet shooting through a narrow nozzle near 11,700 kPa.') },
        keyPoints: [
          { svg: figPiston, alt: altPiston, text: q('Động cơ đẩy piston nhỏ ép nước tạo áp suất rất lớn.', 'A motor drives small pistons to build very high pressure.') },
          { svg: figValve, alt: altValve, text: q('Hai van một chiều bắt nước đi đúng một hướng ra ống.', 'Two one-way valves keep water flowing one way into the hose.') },
          { svg: figNozzle, alt: altNozzle, text: q('Nước qua lỗ hẹp đầu béc phóng nhanh đẩy bay bùn khô.', 'Water shoots fast through the narrow nozzle to strip dry mud.') },
          { svg: figCompare, alt: altCompare, text: q('Vòi thường 200–300 kPa; máy gia đình tới ~11 700 kPa.', 'Tap water is 200–300 kPa; household washers reach ~11,700 kPa.') }
        ],
        links: [
          { lesson: 'p8-pressure', note: q('Nối với bài Áp suất: cùng áp lực lớn, diện tích mặt piston nhỏ làm áp suất tăng rất mạnh.', 'Links to Pressure: a large force on a small piston area produces very high pressure.') },
          { lesson: 'p8-fluid-pressure', note: q('Nối với bài Áp suất chất lỏng: bơm đẩy áp suất chất lỏng trong ống cao hơn vòi thường hàng chục lần.', 'Links to Liquid pressure: the pump raises liquid pressure in the hose dozens of times above tap water.') }
        ]
      },
      practice: {
        questions: [
          mc('p8kn-p1', 'connect',
            q('Nối với bài Áp suất. Giả sử hai máy đẩy piston bằng lực như nhau 1 000 N; mặt piston máy trái rộng 1 cm², máy phải 4 cm². Máy nào ép nước với áp suất lớn hơn?',
              'Link to Pressure. Suppose two washers push pistons with the same 1,000 N force; the left piston face is 1 cm² and the right is 4 cm². Which presses water at higher pressure?'),
            [
              [q('Máy phải lớn hơn, vì mặt piston rộng 4 cm² tiếp xúc nhiều nước hơn', 'The right one, because its 4 cm² face touches much more water'),
                q('Đứng trên giày đế bằng và giày gót nhọn, cái nào lún đất sâu hơn?', 'Flat shoes or sharp heels: which sink deeper into soft ground?')],
              [q('Máy trái lớn hơn, vì cùng áp lực 1 000 N mà diện tích bị ép nhỏ hơn', 'The left one, since the same 1,000 N acts on a smaller pressed area'),
                q('Cùng áp lực 1 000 N, diện tích mặt piston máy trái (1 cm²) nhỏ hơn 4 cm² nên áp suất ép lên nước lớn hơn.', 'With the same 1,000 N force, the smaller 1 cm² piston face creates higher pressure than 4 cm².'), true],
              [q('Hai máy bằng nhau, vì cả hai đều dùng cùng một lực đẩy 1 000 N từ động cơ', 'Both are equal, because both use the exact same 1,000 N motor force'),
                q('Áp suất có chỉ phụ thuộc vào áp lực không, hay còn phụ thuộc vào diện tích bị ép nữa?', 'Does pressure depend only on force, or also on the area being pressed?')],
              [q('Cả hai máy đều không tạo áp suất, vì nước trong buồng là chất lỏng chảy được', 'Neither creates pressure, because water in the chamber is a flowing liquid'),
                q('Bóp chặt một chai nước đầy đậy nắp, con có thấy nước đẩy lại tay không?', 'Squeeze a full, closed water bottle: do you feel the water push back?')]
            ],
            q('Áp suất bằng áp lực chia diện tích bị ép (p = F / S). Cùng áp lực 1 000 N, piston máy trái có diện tích nhỏ hơn (1 cm² < 4 cm²) nên ép nước với áp suất lớn hơn gấp bốn lần.',
              'Pressure equals force divided by area (p = F / S). With the same 1,000 N force, the smaller 1 cm² left piston creates four times the pressure of the 4 cm² right one.'),
            { svg: figP1, alt: q('Hai ống trụ chứa piston và nước: bên trái mặt piston 1 cm², bên phải 4 cm²; bên phải là ô dấu hỏi.', 'Two cylinders with pistons and water: left 1 cm² face, right 4 cm² face; question mark box on the right.') }),
          mc('p8kn-p2', 'find-error',
            q('Bạn Khoa nói: “Nối ống cao áp dài gấp đôi thì nước có đà chạy xa hơn, ra đầu béc càng mạnh hơn.” Bạn Khoa nhầm ở đâu?',
              'Khoa says: “Doubling the high-pressure hose length gives the water a longer run-up so it sprays harder.” Where is Khoa wrong?'),
            [
              [q('Ống dài gấp đôi sẽ tự làm động cơ máy quay chậm lại đúng một nửa ngay lập tức', 'Doubling the hose length immediately cuts the motor spinning speed exactly in half'),
                q('Đổi ống có đụng gì tới động cơ không? Nước chạy sát thành ống thì gặp gì?', 'Does changing the hose touch the motor? What does water meet along the hose wall?')],
              [q('Ống dài gấp đôi thì phải thêm xà bông gấp đôi, không thêm thì tia mới yếu đi', 'A hose twice as long needs twice the soap; the jet weakens only if none is added'),
                q('Lúc nãy nước không pha xà bông có xịt bay bùn được không?', 'Did plain water without soap strip the mud earlier?')],
              [q('Ống dài làm tăng đường kính lỗ béc ở đầu súng nên tia nước bị xoè rộng ra', 'A longer hose widens the metal nozzle hole at the tip so the jet spreads out'),
                q('Lỗ béc nằm ở súng. Nối ống dài có đụng tới cái lỗ đó không?', 'The hole is in the gun. Does a longer hose touch that hole?')],
              [q('Áp suất do piston tạo ra; ống dài tăng ma sát với thành ống nên tới béc yếu đi', 'The piston creates pressure; a longer hose adds wall friction so the jet weakens'),
                q('Ống không tạo thêm áp suất; ống càng dài nước cọ xát với thành ống càng nhiều nên tới đầu béc còn yếu đi.', 'The hose adds no pressure; more length means more friction along the inner walls, weakening the jet.'), true]
            ],
            q('Áp suất do piston ép tạo ra chứ ống không tạo thêm đà cho nước. Nối ống dài hơn làm nước cọ xát với thành ống nhiều hơn nên áp suất tới đầu béc còn giảm đi.',
              'The piston creates the pressure—a hose adds no push. Doubling hose length increases friction against the hose walls, leaving weaker pressure at the nozzle.'),
            { svg: figP2, alt: q('Sợi ống cao áp màu đen dài cuộn nhiều vòng ở bên trái, cạnh ô dấu hỏi ở bên phải.', 'A long coiled black high-pressure hose on the left, beside a question mark box on the right.') }),
          mc('p8kn-p3', 'what-if',
            q('Giả sử người lớn bật máy rửa xe mà quên mở vòi nước cấp. Điều gì dễ xảy ra nhất, vì sao?',
              'Suppose an adult switches on the pressure washer while forgetting to open the supply tap. What is most likely to happen, and why?'),
            [
              [q('Không có tia mạnh và máy mau nóng vì không có nước ép, piston chạy khô cọ xát', 'No strong jet and the pump heats up fast as pistons rub dry with no water'),
                q('Buồng bơm không có nước để ép nên không có tia mạnh, còn piston chạy khô cọ xát mạnh làm máy mau nóng.', 'Without water to press, no jet forms, and dry-running pistons rub hard so the pump heats up fast.'), true],
              [q('Máy vẫn xịt mạnh như thường, vì nước còn sót trong ống đủ dùng cho cả buổi rửa xe', 'It sprays as strongly as ever, since water left in the hose lasts the whole wash'),
                q('Mỗi phút máy phun chừng 5 lít. Nước sót trong ống được bao lâu?', 'It sprays about 5 litres a minute. How long would leftover water last?')],
              [q('Có gió xịt ra thay cho nước, mạnh y như vậy, nên bùn khô vẫn bay từng mảng', 'Air shoots out in place of water, just as strong, so dry mud still flies off'),
                q('Bơm này làm ra để ép thứ gì? Buồng trống trơn thì piston ép được gì?', 'What is this pump built to press? With an empty chamber, what does the piston push on?')],
              [q('Máy tự biết thiếu nước nên ngưng liền, để quên cả buổi cũng không hại gì hết', 'The machine senses there is no water and stops at once, so no harm is ever done'),
                q('Nếu máy không ngưng thì các piston đang chạy có gì làm trơn và làm mát?', 'If it does not stop, what keeps the moving pistons slippery and cool?')]
            ],
            q('Quên mở vòi nước cấp thì buồng bơm không có nước để piston ép nên không có tia nước mạnh. Đồng thời piston chạy khô, cọ xát liên tục và không có nước làm mát khiến máy mau nóng.',
              'With the tap shut, the chamber has no water to compress, so no strong jet forms. Running dry also makes pistons rub without water cooling, heating the pump quickly.'),
            { svg: figP3, alt: q('Buồng bơm có piston xám đậm chạy trong khoang trống không có nước xanh ở bên trái, ô dấu hỏi ở bên phải.', 'A pump cylinder with a dark grey piston moving in an empty dry chamber on the left, beside a question mark box.') }),
          {
            id: 'p8kn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử động cơ đẩy piston bằng lực 2 000 N, mặt piston rộng 2 cm². Nước trong buồng bị ép với áp suất bao nhiêu kPa?',
              'Suppose the motor pushes a piston with a 2,000 N force and the piston face is 2 cm². What pressure does it exert on the water, in kPa?'),
            figure: { svg: figP4, alt: q('Hai ô dữ kiện giả sử: 2 000 N và 2 cm², cùng ô dấu hỏi áp suất tính bằng kPa.', 'Two supposed data tiles: 2,000 N and 2 cm², plus a question mark box in kPa.') },
            answer: 10000, tolerance: 0, unit: q('kPa', 'kPa'),
            commonErrors: [
              { value: 10000000, feedback: q('Số này đúng nếu tính bằng Pa. Đề hỏi đơn vị nào?', 'This is right in Pa. Which unit does the question ask for?') },
              { value: 1000, feedback: q('Muốn ra Pa thì diện tích phải tính bằng đơn vị gì?', 'To get Pa, what unit must the area be in?') },
              { value: 4000, feedback: q('Mặt piston rộng hơn thì áp suất tăng hay giảm? Phép tính của con có cho ra vậy không?', 'With a wider piston, does pressure rise or fall? Does your sum agree?') }
            ],
            wrongFeedback: q('Chưa khớp. Con coi lại đơn vị của từng số, cả đơn vị đề hỏi, đã hợp nhau chưa?', 'Not yet. Check every unit, including the one asked for: do they fit together?'),
            hint: q('Áp suất tính từ hai đại lượng nào? 1 Pa là mấy niu-tơn trên bao nhiêu diện tích?', 'Which two quantities give pressure? 1 Pa is how many newtons on what area?'),
            explain: q('Đổi 2 cm² = 0,0002 m². Áp suất: p = 2 000 / 0,0002 = 10 000 000 Pa = 10 000 kPa.',
              'Convert 2 cm² = 0.0002 m². Pressure: p = 2,000 / 0.0002 = 10,000,000 Pa = 10,000 kPa.')
          },
          {
            id: 'p8kn-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng sau theo đúng thứ tự của một ngụm nước đi từ vòi cấp qua máy rửa xe ra ngoài.',
              'Put these five stages of one gulp of water traveling through a pressure washer in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Piston lùi lại làm khoang buồng bơm rộng ra', 'The piston pulls back, making the pump chamber wider') },
              { text: q('Nước chui qua van một chiều đầu vào đi vô buồng', 'Water flows through the inlet one-way valve into the chamber') },
              { text: q('Piston tiến tới ép mạnh khối nước trong buồng', 'The piston pushes forward, squeezing the water inside') },
              { text: q('Van ra bật mở, nước dồn vào ống cao áp', 'The outlet valve opens and water surges into the hose') },
              { text: q('Nước phóng nhanh qua lỗ hẹp ở đầu béc', 'Water shoots fast through the narrow nozzle hole') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Piston lùi mở rộng buồng, nước qua van vô đi vào buồng, piston tiến lên ép nước, van ra mở đẩy nước vô ống cao áp rồi nước phóng qua lỗ hẹp ở đầu béc.',
              'The piston pulls back, water enters through the inlet valve, the piston pushes forward to compress it, the outlet valve feeds the high-pressure hose, and the narrow nozzle launches the jet.')
          },
          mc('p8kn-p6', 'real-world',
            q('Bảng bốn máy giả sử (5 000–12 000 kPa; 6–13 lít/phút). Nhà con cần áp suất ít nhất 8 000 kPa và nước không quá 7 lít mỗi phút. Chọn máy nào?',
              'The table lists four supposed washers (pressure 5,000 to 12,000 kPa, water 6 to 13 litres per minute). Your home needs at least 8,000 kPa and at most 7 litres per minute. Which fits?'),
            [
              [q('Máy A, vì áp suất cao nhất 12 000 kPa nên xịt bay bùn nhanh nhất', 'Unit A, because 12,000 kPa is the highest pressure for fast mud removal'),
                q('Máy A mạnh thiệt. Còn lượng nước thì sao?', 'Unit A is strong. What about its water use?')],
              [q('Máy B, vì chỉ dùng 6 lít mỗi phút giúp tiết kiệm nước cho bồn nhỏ', 'Unit B, because using 6 L/min saves water for a small storage tank'),
                q('Máy B ít tốn nước. Còn áp suất thì sao?', 'Unit B saves water. What about its pressure?')],
              [q('Máy C, vì đạt áp suất 10 000 kPa và chỉ dùng 6 lít mỗi phút', 'Unit C, reaching 10,000 kPa while using just 6 litres per minute'),
                q('Máy C đạt cả hai: 10 000 kPa là hơn 8 000 kPa, và 6 lít mỗi phút không quá 7 lít.', 'Unit C meets both: 10,000 kPa is above 8,000 kPa, and 6 litres a minute is within 7.'), true],
              [q('Máy D, vì áp suất 6 000 kPa vừa phải và dùng 13 lít mỗi phút', 'Unit D, with moderate 6,000 kPa pressure and 13 litres per minute'),
                q('Con so từng số của máy D với hai điều kiện: số nào đạt?', 'Compare each number of unit D with the two rules: which one passes?')]
            ],
            q('Cần áp suất ít nhất 8 000 kPa và nước không quá 7 lít mỗi phút. Máy A tốn nước quá (11 lít), máy B và D thiếu áp suất (5 000 và 6 000 kPa); chỉ máy C (10 000 kPa; 6 lít) đạt cả hai.', 'You need at least 8,000 kPa and no more than 7 litres a minute. Unit A uses too much water (11 litres), while B and D lack pressure (5,000 and 6,000 kPa); only unit C (10,000 kPa; 6 litres) meets both.'),
            { svg: figP6, alt: q('Bảng bốn máy giả sử: A 12 000 kPa, 11 L/phút; B 5 000 kPa, 6 L/phút; C 10 000 kPa, 6 L/phút; D 6 000 kPa, 13 L/phút.', 'Table of four supposed washers: A 12,000 kPa, 11 L/min; B 5,000 kPa, 6 L/min; C 10,000 kPa, 6 L/min; D 6,000 kPa, 13 L/min.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống giả sử về máy bị giật yếu sau khi bơm thau có cát, so hai đầu béc 15° với 40° và khuyên em nhỏ không tự xịt vào chân.',
          'Three supposed situations about a pulsing weak pump after sandy water, comparing 15° vs 40° nozzles, and keeping a sibling safe.'),
        questions: [
          mc('p8kn-a1', 'real-world',
            q('Giả sử hai tiệm dùng cùng máy, béc và nguồn nước: tiệm trái xịt đều; tiệm phải xịt yếu, ống giật sau khi hút thau có cát. Nghi gì và kiểm sao?',
              'Suppose two shops share identical washers, tips and tap water: left sprays steadily; right sprays weakly with a pulsing hose after drawing from a sandy tub. What to suspect and test?'),
            [
              [q('Nghi ống cao áp tiệm phải bị mềm đi; thay sợi ống dài gấp đôi rồi bật chạy thử', 'Suspect the right hose softened; swap in a hose twice as long and test it'),
                q('Trước khi hút thau nước đó, cũng sợi ống này máy chạy sao? Trong thau có gì lạ?', 'How did it run on this same hose before the basin? What was odd in the basin?')],
              [q('Nghi điện tiệm phải hôm nay yếu hơn mọi ngày; đổi qua ổ cắm khác rồi kết luận luôn', 'Suspect weak mains power at the right shop today; switch sockets once and then conclude'),
                q('Đổi ổ cắm rồi kết luận liền thì chắc chưa? Sáng nay có gì khác mọi ngày?', 'Is one new socket enough to conclude? What was different this morning?')],
              [q('Nghi bùn xe tiệm phải hôm nay quá cứng; đổi sang xịt chiếc xe khác là xong', 'Suspect today’s mud on the right is too hard; just wash a different bike instead'),
                q('Bùn cứng có làm ống tự giật không?', 'Can hard mud make the hose itself jerk?')],
              [q('Nghi cát kẹt van một chiều; đọc đồng hồ áp, nhờ thợ rửa van, chạy lại so vài lần', 'Suspect sand jammed a valve; check the gauge, have a tech clean it, retest'),
                q('Cát kẹt làm van đóng không kín khiến nước bị đẩy ngược gây giật; đọc áp suất trước và sau khi thợ rửa van kiểm tra trực tiếp.', 'Sand keeps a valve from sealing so water pushes back; reading pressure before and after a technician cleans the valve tests it directly.'), true]
            ],
            q('Cát từ thau dễ kẹt làm một van một chiều đóng không kín khiến nước bị đẩy ngược, ống giật và áp suất yếu. Để kiểm tra, đọc đồng hồ áp suất, nhờ thợ tháo rửa van rồi chạy lại cùng nguồn nước vài lần.',
              'Sand can jam a one-way valve open so water surges back, weakening pressure and pulsing the hose. Read the gauge, have a technician clean the valve, and retest on the same supply.'),
            { svg: figA1, alt: q('Khung chia đôi: bên trái ống cao áp thẳng đều, bên phải ống rung lượn sóng trên thau nước có hạt cát; ô dấu hỏi bên phải.', 'Split frame: straight hose on left, pulsing wavy hose above a sandy tub on right; question mark box on right.') }),
          mc('p8kn-a2', 'real-world',
            q('Giả sử nhóm con muốn biết đầu béc xoè 15° hay 40° làm sạch cùng một mảng bùn mau hơn. Cách so nào công bằng nhất?',
              'Suppose your group wants to test whether a 15° or 40° nozzle cleans an identical mud patch faster. Which comparison is fairest?'),
            [
              [q('Dùng béc 15° đứng cách 20 cm, còn béc 40° đứng cách 60 cm rồi bấm giờ so', 'Hold the 15° tip 20 cm away and the 40° tip 60 cm away, then time both'),
                q('Ở đây thay đổi luôn cả khoảng cách lẫn đầu béc. Làm sao biết nhanh hơn là do góc béc hay do đứng gần?', 'Both distance and nozzle angle changed. How could you tell which one made cleaning faster?')],
              [q('Cùng máy, khoảng cách, gạch cùng lượng bùn, người lớn cầm, bấm giờ, chỉ đổi béc, lặp nhiều viên', 'Same washer, distance, equal bricks, adult sprays, timed, swap only tip'),
                q('Giữ giống nhau máy, khoảng cách, gạch trét cùng lượng bùn, người lớn cầm máy và lặp nhiều viên, chỉ đổi đầu béc là công bằng.', 'Keeping washer, distance, matching bricks and adult operator fixed while changing only the nozzle across trials is fair.'), true],
              [q('Xịt thử béc 15° trên bùn vừa trét còn ướt, rồi xịt béc 40° trên bùn phơi khô cứng', 'Spray the 15° tip on fresh wet mud, and spray the 40° tip on hard dried mud'),
                q('Ngoài đầu béc, hai viên gạch còn khác nhau điều gì?', 'Apart from the nozzle, how else do the two bricks differ?')],
              [q('Lắp béc 15° xịt thử đúng một viên gạch, thấy sạch nhanh trong vài giây là kết luận ngay béc đó tốt', 'Fit the 15° nozzle, spray just one brick, see it clean in seconds and conclude at once'),
                q('Chưa hề bấm giờ so với béc 40° và chỉ thử một viên thì làm sao kết luận béc nào nhanh hơn?', 'Without timing the 40° tip as well across multiple bricks, how can you compare the two?')]
            ],
            q('Muốn so công bằng béc 15° và 40°, cần giữ cùng máy, cùng khoảng cách, cùng loại gạch trét cùng lượng bùn phơi đều, có người lớn cầm máy, bấm giờ tới lúc sạch, chỉ đổi béc và lặp nhiều viên.',
              'For a fair comparison of 15° and 40° nozzles, keep the same washer, distance, equal muddy bricks and adult operator, changing only the tip and timing multiple bricks.'),
            { svg: figA2, alt: q('Hai đầu béc vàng ở bên trái: trên ghi 15° tia gom hẹp, dưới ghi 40° tia xoè rộng; bên phải là ô dấu hỏi.', 'Two yellow nozzles on the left: top 15° narrow fan, bottom 40° wide fan; question mark box on the right.') }),
          {
            id: 'p8kn-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ thấy chân dính đầy bùn nên đòi cầm súng rửa xe xịt thẳng vô chân cho lẹ. Con sẽ trả lời em thế nào?',
              'Your younger sibling has muddy feet and wants to grab the pressure-washer gun to rinse them fast. What would you tell them?'),
            figure: { svg: figA3, alt: q('Khung trung tính vẽ đầu súng xịt hướng về hình bàn chân xám và ô dấu hỏi ở bên phải.', 'A neutral frame showing a spray nozzle aimed toward a grey foot outline beside a question mark box.') },
            points: [
              q('Không được: tia nước rất mạnh, có thể xuyên qua da gây thương tích nặng.', 'Never: the high-pressure jet can pierce skin and cause serious injury.'),
              q('Trẻ em không cầm máy, phải đứng xa và chỉ rửa chân bằng vòi nước thường.', 'Kids must not hold the washer; stand back and rinse feet at a plain tap.'),
              q('Ai bị tia trúng thì báo người lớn đưa đi bệnh viện ngay, dù vết nhìn nhỏ.', 'If anyone is hit, tell an adult and go to hospital at once, even if it looks tiny.')
            ],
            model: q('Không được đâu em ơi, tia nước máy rửa xe mạnh tới mức xuyên qua da được đấy. Trẻ em không cầm máy và phải đứng xa, em ra vòi thường rửa chân nhé. Lỡ ai bị tia trúng thì báo người lớn đưa đi bệnh viện liền, dù vết nhìn rất nhỏ.', 'Never do that: a pressure-washer jet is strong enough to pierce skin. Kids must not hold the gun and should stand well back; wash your feet at a normal tap. If anyone gets hit, tell an adult and go to hospital right away, even if it looks small.'),
            explain: q('Câu khuyên đủ ý gồm ba phần: tia nước có thể xuyên da; trẻ không cầm máy và rửa chân bằng vòi thường; bị trúng tia phải đi bệnh viện ngay dù vết nhìn nhỏ, và kể rõ là bị tia nước áp lực cao. Người lớn cũng không chạy máy xăng trong chỗ kín vì có khí độc.', 'A complete reply covers three points: the jet can pierce skin; kids stay back and use a plain tap; any jet injury needs hospital care at once even if it looks minor, telling staff it was a high-pressure jet. Adults must not run petrol washers in closed spaces because of toxic gas.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (không cần máy): lấy hai chai nhựa giống nhau, nhờ người lớn chọc nắp chai một lỗ nhỏ, nắp chai kia năm lỗ y vậy. Đổ đầy nước, ra sân, bóp hai chai mạnh như nhau; đo nước vọt xa mấy gang, mỗi chai ba lần, kẻ bảng và viết 2 câu nói chai nào vọt xa hơn và vì sao.',
          'At-home task (no machine needed): take two identical plastic bottles and ask an adult to poke one small hole in one cap and five matching holes in the other. Fill both with water, go outside, squeeze equally hard, measure spray reach in hand spans three times each, make a table, and write 2 sentences on which sprays farther and why.')
      },
      review: {
        cards: [
          { id: 'p8kn-r1', front: q('Bộ phận nào bên trong máy rửa xe tạo ra áp suất rất lớn lên nước?', 'What parts inside a pressure washer create very high water pressure?'),
            back: q('Động cơ đẩy các piston nhỏ chạy tới lui trong ống trụ. Vì lực đẩy lớn tác dụng lên diện tích mặt piston nhỏ nên áp suất ép lên nước rất lớn.', 'A motor drives small pistons back and forth in cylinders. A large force pressing on a small piston face creates very high water pressure.') },
          { id: 'p8kn-r2', front: q('Hai van một chiều trong buồng bơm của máy rửa xe có vai trò gì?', 'What is the job of the two one-way valves in a pressure-washer pump?'),
            back: q('Một van vô và một van ra bắt nước chỉ đi đúng một hướng: từ vòi cấp vào buồng khi piston lùi, rồi từ buồng ra ống cao áp khi piston tiến.', 'An inlet valve and an outlet valve force water to travel one way only: from the tap into the chamber on the backstroke, then into the hose on the push.') },
          { id: 'p8kn-r3', front: q('Đầu béc (đầu phun có lỗ nhỏ) giúp tia nước đánh bay bùn khô thế nào?', 'How does the narrow-hole nozzle help strip dry mud?'),
            back: q('Lỗ hẹp ở đầu béc giữ cho nước trong ống đạt áp suất cao rồi phóng ra với tốc độ lớn, dồn lực trúng một chỗ nhỏ xíu nên đẩy bùn bật khỏi mặt xe.', 'The narrow opening lets pressure stay high and launches a fast jet onto a tiny spot, pushing dried mud right off the surface.') },
          { id: 'p8kn-r4', front: q('Áp suất của một máy rửa xe gia đình khác vòi nước máy thường cỡ nào?', 'How does a household pressure washer compare with plain tap water?'),
            back: q('Vòi nước máy thường chỉ khoảng 200 tới 300 kPa, trong khi một máy rửa gia đình đạt khoảng 11 700 kPa (cao hơn hàng chục lần) và dùng khoảng 5 lít mỗi phút.', 'Plain tap water is around 200 to 300 kPa, while a household pressure washer reaches about 11,700 kPa (dozens of times higher) using around 5 litres per minute.') },
          { id: 'p8kn-r5', front: q('Cần nhớ quy tắc an toàn nào khi quanh chỗ có máy rửa xe đang chạy?', 'What safety rules matter around a running pressure washer?'),
            back: q('Tia nước đủ sức xuyên qua da gây vết thương nặng dù nhìn nhỏ. Trẻ em không cầm máy, không chĩa vô người hay thú, đứng cách xa khi người lớn xịt; lỡ bị trúng phải báo người lớn đưa đi bệnh viện liền.', 'The jet can pierce skin and cause severe injury even if it looks small. Kids must never hold the gun, never aim at people or pets, stay well back, and seek medical care immediately if hit.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
