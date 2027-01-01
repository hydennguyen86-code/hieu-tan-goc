/* Lesson: c8-shaken-soda — Lon nước ngọt bị lắc: sao mở ra lại trào? /
 * A shaken can of soda: why does it gush when opened?:
 * nước ngọt có ga là dung dịch gồm khí carbon dioxide CO₂ (chất tan) hoà tan trong nước có đường
 * (dung môi); khi đang tan, các phân tử CO₂ nằm lẫn giữa các phân tử nước nên không thấy bọt; ở
 * nhà máy người ta hoà CO₂ vô nước lạnh dưới áp suất cao rồi đóng kín (áp suất càng cao nước giữ
 * được càng nhiều khí tan); mở nắp làm áp suất giảm đột ngột nên khí tách ra thành bọt; một cái bọt
 * mới rất khó tự sinh giữa nước, nhưng lắc lon trộn khí phía trên xuống thành vô số bọt li ti rải
 * khắp nước để khí tan chui vô lớn nhanh cùng lúc, đẩy nước trào ra ngoài; số thật có nguồn: ở áp
 * suất thường 1 lít nước 0 °C tan khoảng 3,5 g CO₂, 25 °C chỉ khoảng 1,5 g; nước ngọt thường được
 * nén khoảng 6–7 g CO₂ mỗi lít; an toàn: lon, chai có ga vừa bị lắc, bị rơi hay phơi nắng thì đừng
 * mở mà đưa người lớn, lúc mở hướng nắp ra xa mặt mọi người (bài mở rộng phần Dung dịch và độ tan,
 * KHTN 8).
 *
 * Kĩ năng đo:
 * - c8-pt-why: c8pt-c1 c8pt-p1 c8pt-p2 c8pt-p3 c8pt-a1
 * - c8-pt-act: c8pt-c2 c8pt-p4 c8pt-p5 c8pt-p6 c8pt-a2 c8pt-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Hội Hoá học Mĩ (ACS),
 *   https://www.acs.org/education/whatischemistry/adventures-in-chemistry/secret-science-stuff/soda-pop.html
 *   [trích]: nhà máy hoà CO₂ vô nước rất lạnh dưới áp suất; lon bị lắc hay ấm lên thì khí dễ thoát,
 *   mở nắp là trào; khí tụ trên các điểm gồ ghề nhỏ rồi thành bọt.
 * - Mattson, Đại học Creighton,
 *   http://mattson.creighton.edu/Download_Folder/MattsonGasBook4thEdCO2.pdf [trích]: độ tan của CO₂
 *   là 3,48 g/lít ở 0 °C và 1,45 g/lít ở 25 °C (viết tròn 3,5 và 1,5).
 * - Đại học Florida, IFAS, https://ask.ifas.ufl.edu/publication/FS379/pdf [trích]: phần lớn nước
 *   ngọt được nén 3 tới 3,5 thể tích CO₂ (1,96 g/lít mỗi thể tích), tức khoảng 6 tới 7 g/lít; áp
 *   suất cao và lạnh thì tan nhiều hơn.
 * - An toàn: Al-Salem và Sheriff 1984, British Journal of Ophthalmology,
 *   https://doi.org/10.1136/bjo.68.4.281 [trích]: tránh lắc, tránh va đập, cất chỗ mát, hướng nắp
 *   ra xa mặt khi mở; trẻ em hay bị nhiều.
 * - Nghĩa Miền Tây, https://www.youtube.com/watch?v=yDQm5btzt4s [đọc trọn lời thoại, tiếng Việt]:
 *   lắc chai tạo vô số bọt nhỏ, mở nắp áp suất giảm làm khí thoát ào ạt; dặn không lắc mạnh mở liền.
 * - Hidden on Purpose, https://www.youtube.com/watch?v=tmGClPwbi3U [đọc trọn lời thoại, tiếng Anh]:
 *   lắc không thêm khí, chỉ rải bọt nhỏ khắp nước để khí tan có chỗ tụ.
 *
 * Quy ước số liệu: hai lon bị xóc ở c8pt-c1, thử nghiệm 10 lon 5 °C và 10 lon 25 °C ở c8pt-c2,
 * rắc cát khô ở c8pt-p3, bài toán chai 0,5 lít (7 g và 1,4 g mỗi lít) ở c8pt-p4, bảng bốn máy rót
 * A–D ở c8pt-p6 (3–6 g/lít, bọt 1–8 cm), lon ở cánh cửa tủ ở c8pt-a1, thử 40 lon ở c8pt-a2 và các
 * ca trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-shaken-soda/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, oval = D.oval, poly = D.poly,
    sodaCan = D.sodaCan, sodaCup = D.sodaCup, sodaBottle = D.sodaBottle;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', SLATE = '#64748b',
    SKY = '#e0f2fe', CAN = '#ea580c', SODA = '#f3d9a4', GAS = '#2563eb', PRESS = '#991b1b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|g|°C|lít|câu|lon|chai|li|giây|phút|giờ|lần|cái)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|m|g|°C|L|litres?|cases?|cans?|bottles?|cups?|seconds?|minutes?|hours?|times?|taps?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: shaken can gushing foam vs calm can -> ? ---------- */
  var figHook = card(
    rect(16, 20, 174, 148, SKY, LINE, 2, 10) +
    sodaCan(68, 106, 1.05, { open: true, foam: true }) +
    sodaCan(142, 106, 1.05, { open: true }) +
    go(194, 94, 224, 94, SURF, 5) +
    rect(232, 28, 150, 132, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(307, 110, '?', RED, 40) +
    lab(103, 202, 'trào hay êm?', 'gush or hiss?', BLUE) +
    lab(307, 202, 'vì sao khác?', 'why different?', RED),
    238
  );

  /* ---------- learning part 1: solution, high pressure, pressure drop, shaken tiny bubbles ---------- */
  var figSolution = card(
    rect(16, 22, 368, 148, '#f8fafc', LINE, 2, 10) +
    sodaCup(94, 98, 1.35, { liqH: 42, dissolved: true }) +
    dot(192, 62, 5, GAS) +
    lab(294, 66, 'khí CO₂ tan', 'dissolved CO₂', BLUE) +
    rect(182, 120, 20, 14, SODA, LINE, 1.4, 3) +
    lab(294, 130, 'nước đường', 'sweet water', AMBER) +
    lab(200, 212, 'khí tan đều, chưa có bọt', 'dissolved gas, no bubbles', BLUE),
    252
  );

  var figPressure = card(
    rect(16, 22, 168, 148, SKY, LINE, 2, 10) +
    sodaCup(100, 98, 1.25, { liqH: 34, dissolved: true, pressArrows: true }) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#fef2f2', LINE, 2, 10) +
    sodaCup(300, 98, 1.25, { liqH: 34, bubbles: true, foamH: 10 }) +
    go(300, 56, 300, 30, GAS, 4) +
    lab(100, 212, 'áp cao: tan', 'high press.', PRESS) +
    lab(300, 212, 'mở: giảm áp', 'open: drop', BLUE),
    252
  );

  var figShake = card(
    rect(16, 22, 168, 148, '#fffbeb', LINE, 2, 10) +
    sodaCan(100, 98, 1.2, { shake: true }) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#fef2f2', LINE, 2, 10) +
    sodaCup(300, 104, 1.15, { liqH: 32, bubbles: true, foamH: 26 }) +
    lab(100, 212, 'lắc: rải bọt', 'shake: seeds', AMBER) +
    lab(300, 212, 'mở: bọt trào', 'open: gushes', RED),
    252
  );

  /* Exact coordinates requested by prompt:
   * box1 y=62 h=58 text y=86; box2 y=132 h=58 text y=154; total height=208 */
  var figRealNum = card(
    lab(200, 26, 'Hai con số thật', 'Two real numbers', INK) +
    rect(4, 62, 392, 58, '#e0f2fe', SURF, 2, 10) +
    lab(200, 86, '0 °C: 3,5 g · 25 °C: 1,5 g', '0 °C: 3.5 g · 25 °C: 1.5 g', BLUE) +
    rect(4, 132, 392, 58, '#dcfce7', GREEN, 2, 10) +
    lab(200, 154, 'lon nén 6–7 g CO₂ / lít', 'cans hold 6–7 g CO₂ / L', GREEN),
    208
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 18, 168, 108, SKY, LINE, 2, 10) +
    sodaCup(100, 74, 0.95, { liqH: 32, dissolved: true, pressArrows: true }) +
    rect(216, 18, 168, 108, '#fef2f2', LINE, 2, 10) +
    sodaCan(300, 80, 0.88, { open: true, foam: true }) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'áp cao: tan', 'high press.', PRESS) +
    lab(300, 168, 'mở: giảm áp', 'open: drop', BLUE) +
    lab(100, 228, 'lắc: rải bọt', 'shake: seeds', AMBER) +
    lab(300, 228, 'đừng tự mở', 'do not open', RED),
    274
  );

  /* ---------- question figures (strictly NEUTRAL, NO answers shown!) ---------- */
  var figC1 = card(
    rect(16, 22, 214, 144, SKY, LINE, 2, 10) +
    sodaCan(76, 104, 1.0, { open: true, foam: true }) +
    sodaCan(172, 104, 1.0, { open: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'để tới hôm sau sao êm?', 'why calm next day?', BLUE),
    248
  );

  var figC2 = card(
    rect(16, 22, 214, 144, '#f8fafc', LINE, 2, 10) +
    sodaCan(74, 100, 0.95, {}) +
    dot(74, 46, 10, '#bae6fd', BLUE) +
    sodaCan(172, 100, 0.95, {}) +
    dot(172, 46, 10, '#fecaca', RED) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'thử lạnh ấm sao chắc?', 'how to test cold vs warm?', BLUE),
    248
  );

  var figP1 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    sodaCup(123, 98, 1.2, { liqH: 36, bubbles: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'bọt nào cùng kiểu vật lí?', 'which bubble is physical?', BLUE),
    248
  );

  var figP2 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    sodaCan(123, 86, 0.95, { shake: true }) +
    rect(68, 128, 110, 18, '#e2e8f0', LINE, 1.8, 4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'lon kín lắc có nặng hơn?', 'is shaken can heavier?', RED),
    248
  );

  var figP3 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    sodaCup(76, 104, 0.95, { liqH: 34 }) +
    dot(70, 52, 2.2, '#b45309') + dot(76, 48, 2.2, '#b45309') + dot(82, 54, 2.2, '#b45309') +
    sodaCup(172, 104, 0.95, { liqH: 34 }) +
    dot(172, 124, 6, '#38bdf8', BLUE) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'cốc cát khô sẽ ra sao?', 'what happens with sand?', RED),
    248
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(101, 38, 'chai 0,5 lít', '0.5 L bottle', BLUE) +
    rect(206, 14, 186, 64, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(299, 38, 'đầu: 7 g/lít', 'start: 7 g/L', GREEN) +
    rect(8, 88, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 112, '1,4 g/lít', '1.4 g/L', AMBER) +
    rect(206, 88, 186, 64, '#f1f5f9', SLATE, 2, 10, ' class="p4-tile"') +
    lab(299, 112, 'khí thoát?', 'gas lost?', SLATE) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'thoát bao nhiêu gam CO₂?', 'how many grams escaped?', RED),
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
      ['A', '6 g/lít', '6 g/L', '8 cm', '8.0 cm'],
      ['B', '3 g/lít', '3 g/L', '1 cm', '1.0 cm'],
      ['C', '5 g/lít', '5 g/L', '2 cm', '2.0 cm'],
      ['D', '4 g/lít', '4 g/L', '6 cm', '6.0 cm']
    ];
    var s = lab(56, 28, 'Máy', 'Tap', INK) +
      lab(178, 28, 'Khí còn', 'Gas left', GREEN) +
      lab(322, 28, 'Bọt dâng', 'Foam', BLUE) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#cbd5e1', 1.4, 6) +
        same(56, y0 + 37, r[0], INK) +
        lab(178, y0 + 24, r[1], r[2], INK) +
        lab(322, y0 + 24, r[3], r[4], INK);
    });
    return card(s + lab(200, 340, 'máy nào đạt cả hai mức?', 'which tap meets both?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 22, 214, 144, '#f8fafc', LINE, 2, 10) +
    rect(30, 36, 104, 116, '#e0f2fe', LINE, 2, 6) +
    path('M32,96 H132', SLATE, 2) +
    sodaCan(68, 72, 0.52, {}) + sodaCan(102, 72, 0.52, {}) +
    rect(144, 36, 72, 116, '#dbeafe', LINE, 2, 6) +
    sodaCan(180, 72, 0.52, { shake: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'nghi gì và kiểm ra sao?', 'suspect and test how?', BLUE),
    244
  );

  var figA2 = card(
    rect(16, 22, 214, 144, '#f8fafc', LINE, 2, 10) +
    sodaCan(82, 98, 0.95, {}) +
    sodaCan(166, 98, 0.95, {}) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'thử công bằng ra sao?', 'how to test fairly?', BLUE),
    244
  );

  /* figA3 (open): strictly neutral — closed shaken can on table + ? (NO child opening or aiming!) */
  var figA3 = card(
    rect(24, 30, 204, 126, '#f8fafc', LINE, 2, 10) +
    rect(34, 126, 184, 14, '#cbd5e1', LINE, 1.6, 3) +
    sodaCan(126, 92, 0.95, { shake: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 194, 'con nói gì và làm gì?', 'what do you say and do?', BLUE),
    234
  );

  var altSol = q('Li nước ngọt màu vàng nâu nhạt chứa các chấm xanh dương biểu diễn khí CO₂ tan đều trong nước có đường.',
    'A glass of pale golden-brown soda with blue dots showing CO₂ dissolved evenly in sweetened water.');
  var altPress = q('Bên trái là li kín chịu mũi tên áp suất đỏ sẫm ép xuống giữ nhiều khí tan; bên phải là khi mở nắp áp suất giảm làm bọt nổi lên.',
    'Left: sealed container under dark-red pressure arrows holding dissolved gas; right: pressure drops on opening and bubbles rise.');
  var altShake = q('Bên trái là lon đỏ cam bị lắc rải bọt nhỏ khắp nước; bên phải là khi mở nắp bọt lớn nhanh đẩy nước trào lên.',
    'Left: an orange-red can shaken to spread tiny bubbles; right: opening makes foam surge upward.');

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
    id: 'c8-shaken-soda',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Dung dịch và độ tan. Cùng một loại nước ngọt, sao lon vừa đi xe xóc mở ra trào tung toé còn lon trong tủ chỉ xì nhẹ?',
      'An extension on Solutions and solubility. Same fizzy drink: why does a bumped can gush when opened while a fridge can only hisses?'),
    terms: [
      q('dung dịch', 'solution'),
      q('chất tan', 'solute'),
      q('dung môi', 'solvent'),
      q('độ tan', 'solubility'),
      q('khối lượng', 'mass'),
      q('áp suất', 'pressure'),
      q('biến đổi vật lí', 'physical change'),
      q('biến đổi hoá học', 'chemical change')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Nghĩa Miền Tây', verified: '2027-01-01', title: q('Vì sao nước ngọt có ga sủi bọt khi bị lắc', 'Why fizzy drinks foam when shaken (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=yDQm5btzt4s' },
      { kind: 'video', lang: 'en', source: 'Hidden on Purpose', verified: '2027-01-01', title: q('Chuyện gì xảy ra trong lon nước ngọt bị lắc (tiếng Anh)', 'Why does shaken soda foam over? The science inside the can'), url: 'https://www.youtube.com/watch?v=tmGClPwbi3U' }
    ],
    steps: {
      hook: {
        scenario: q('Tiệc tất niên nhà dì Út, thùng nước ngọt vừa chở xe máy qua đường xóc về. Cậu Ba bật lon đầu tiên: bọt phun ướt tay áo. Lon lấy trong tủ ra lại chỉ xì nhẹ.',
          'At a family dinner, a case of soda just arrived by motorbike over bumpy roads. Your uncle opens the first can and foam sprays out. A can from the fridge only gives a gentle hiss.'),
        prompt: q('Theo con, vì sao lon vừa bị xóc mở ra lại trào mạnh hơn hẳn?',
          'Why do you think the bumped can gushes so much harder when opened?'),
        figure: { svg: figHook, alt: q('Hai lon nước ngọt đỏ cam: lon trái trào bọt mạnh, lon phải mở êm, mũi tên chỉ sang khung dấu hỏi.',
          'Two orange-red soda cans: the left gushes foam while the right opens calmly, with an arrow to a question mark box.') },
        options: [
          { text: q('Vì vỏ lon bị xóc nên đã nóng lên tới mức nước sôi trào', 'Because bumping heated the metal can until the drink boiled') },
          { text: q('Vì lắc rải nhiều bọt nhỏ làm khí tan lớn nhanh lúc mở', 'Because shaking spreads tiny bubbles that grow fast when opened') },
          { text: q('Vì không khí ngoài trời lọt mạnh qua vỏ lon vô bên trong', 'Because outside air pushed straight through the sealed metal wall') }
        ],
        answer: 1,
        reveal: q('Đường xóc không làm nước sôi và không khí cũng không xuyên qua vỏ lon kín. Lắc lon đã rải vô số bọt li ti khắp nước; mở nắp thì khí tan chui vô các bọt đó làm bọt lớn nhanh, đẩy nước trào ra.',
          'Bumps do not boil soda and air cannot pass through sealed metal. Shaking spreads tiny bubbles throughout the liquid; on opening, dissolved gas rushes into them so they expand rapidly and push liquid out.')
      },
      explore: {
        intro: q('Li mẫu và các tình huống ở trò 1 đều là giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The sample cup and cases in game 1 are supposed models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'c8-shaken-soda/lab',
        tasks: [
          { id: 'c8pt-t1', auto: true, text: q('Mở Bọt dâng cao hay thấp? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Higher or lower foam? Get 4 cases right on the first guess.') },
          { id: 'c8pt-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'c8pt-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm bọt dâng cao hơn, thấp hơn, hay gần như vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes make foam rise higher, lower, or stay about the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Khí nằm đâu trong lon và vì sao lắc lại trào?', 'Where is the gas inside a can, and why does shaking make it gush?'),
            items: [
              { svg: figSolution, alt: altSol,
                text: q('Nước ngọt có ga là **dung dịch**: khí CO₂ (**chất tan**) tan giữa các phân tử nước đường (**dung môi**).', 'Fizzy soda is a **solution**: CO₂ gas (**solute**) dissolves among sweetened water molecules (**solvent**).') },
              { svg: figPressure, alt: altPress,
                text: q('Nhà máy nén CO₂ vô nước lạnh dưới **áp suất** cao; mở nắp áp suất tụt nên khí tách thành bọt.', 'Factories pack CO₂ into cold water under high **pressure**; opening drops pressure fast so gas forms bubbles.') },
              { svg: figShake, alt: altShake,
                text: q('Bọt mới khó tự sinh giữa nước; lắc lon rải nhiều bọt nhỏ để khí tan lớn nhanh lúc mở.', 'New bubbles struggle to start alone; shaking spreads tiny bubbles that expand fast on opening.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Trong lon đóng kín lúc nào cũng đầy bọt? Không: khí CO₂ đang tan giữa các phân tử nước nên không thấy bọt.', 'Is a sealed can always full of bubbles? No: CO₂ is dissolved among water molecules, so no bubbles appear.') },
          {
            type: 'check',
            question: mc('c8pt-c1', 'explain',
              q('Giả sử hai lon cùng loại, cùng bị xóc trên xe. Lon đầu mở liền thì trào, lon kia để yên trên kệ tới hôm sau lại chỉ xì nhẹ. Vì sao?', 'Suppose two identical cans got bumped on a ride. The first opens right away and gushes; the other rests on a shelf overnight and only hisses. Why?'),
              [
                [q('Khí CO₂ đã lọt dần qua lớp vỏ kim loại ra ngoài hết', 'CO₂ gas slowly leaked out through the metal wall'),
                  q('Vỏ lon nhôm đóng kín có để khí CO₂ lọt qua trong một ngày không?', 'Does a sealed metal can let CO₂ leak through in one day?')],
                [q('Nằm yên một đêm thì nước ngọt đặc lại nên bọt khó chui ra khỏi miệng lon', 'After a night of rest the soda thickened, so bubbles cannot get out'),
                  q('Lon thứ hai rót ra li thì nước lỏng như cũ hay đặc như thạch?', 'Poured into a glass, is the second can as runny as before or thick like jelly?')],
                [q('Các bọt li ti nổi lên phần khí trên, nước còn ít chỗ để bọt lớn', 'Tiny bubbles rose to the top space, leaving few spots'),
                  q('Khi các bọt nhỏ đã nổi hết lên khoảng trống phía trên, lúc mở nắp nước không còn trào ào ạt.', 'Once tiny bubbles rise back to the headspace, opening no longer triggers rapid foaming everywhere.'), true],
                [q('Lon thứ hai đã hết sạch áp suất vì nằm nghỉ lâu trên kệ', 'The second can lost all its pressure from resting on the shelf'),
                  q('Nếu hết sạch áp suất thì lúc mở nắp lon thứ hai có còn nghe tiếng xì nhẹ không?', 'If all pressure were gone, would opening the second can still make a hiss?')]
              ],
              q('Khi lon được đặt yên đủ lâu, các bọt li ti do va xóc nổi dần lên khoảng khí ở đỉnh lon. Lúc mở nắp, trong nước còn rất ít chỗ để bọt bắt đầu nên lon chỉ xì nhẹ.',
                'When a bumped can rests long enough, the tiny dispersed bubbles float up into the top headspace. With few starting spots left in the liquid, opening only gives a gentle hiss.'),
              { svg: figC1, alt: q('Lon trái mở liền trào bọt mạnh, lon phải để yên tới hôm sau mở êm, bên phải là khung dấu hỏi.', 'Left can opened right away gushing foam, right can rested until next day opening calmly, beside a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật về độ tan của khí CO₂', 'Two real numbers on CO₂ solubility'),
            items: [
              { svg: figRealNum, alt: q('Hai khung số thật: ở áp suất thường 0 °C tan 3,5 g CO₂/lít, 25 °C chỉ 1,5 g/lít; lon nước ngọt nén 6–7 g CO₂/lít.', 'Two real-number boxes: at normal pressure 0 °C holds 3.5 g CO₂/L, 25 °C holds 1.5 g/L; cans pack 6–7 g CO₂/L.'),
                text: q('Áp suất thường: 1 lít nước 0 °C tan 3,5 g CO₂, 25 °C chỉ 1,5 g (**độ tan** giảm khi ấm).', 'At normal pressure, 1 L of water holds 3.5 g CO₂ at 0 °C, 1.5 g at 25 °C (**solubility** falls when warmer).') },
              { svg: figPressure, alt: altPress,
                text: q('Nước ngọt thường nén khoảng 6 tới 7 g CO₂ mỗi lít, gấp vài lần mức tan ở áp suất thường.', 'Fizzy drinks usually pack about 6 to 7 g CO₂ per litre, several times what stays dissolved at normal pressure.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Bọt là không khí bên ngoài lọt vô lúc mở nắp? Không: đó là khí CO₂ vốn đã tan sẵn trong nước.', 'Are the bubbles outside air rushing in on opening? No: they are CO₂ gas that was already dissolved in the drink.') },
          {
            type: 'check',
            question: mc('c8pt-c2', 'real-world',
              q('Giả sử phòng thử nghiệm muốn biết nước ngọt lạnh hơn có trào ít hơn không. Cách làm nào cho kết quả chắc nhất?',
                'Suppose a test lab wants to know whether colder soda gushes less. Which test gives the clearest result?'),
              [
                [q('10 lon 5 °C và 10 lon 25 °C cùng loại, lắc như nhau, mở cùng giây, cân phần trào', '10 cans at 5 °C, 10 at 25 °C: same brand, same shake and wait, weigh the spill'),
                  q('Giữ giống loại, cách lắc và thời gian mở, chỉ đổi nhiệt độ trên nhiều lon giúp so sánh chắc chắn.', 'Keeping brand, shaking and wait time fixed while changing only temperature across 10 cans each gives a fair test.'), true],
                [q('Cho 10 lon 5 °C lắc 5 giây còn 10 lon 25 °C lắc 30 giây rồi mở cân phần trào', 'Shake 10 cans at 5 °C for 5 seconds and 10 at 25 °C for 30 seconds, then weigh'),
                  q('Đổi cả nhiệt độ lẫn thời gian lắc thì làm sao biết kết quả khác do lạnh hay do lắc ít?', 'Changing both temperature and shake time mixes two variables; which one caused the difference?')],
                [q('So 10 lon 5 °C của loại này với 10 chai 25 °C của loại khác, lắc như nhau', 'Compare 10 cold 5 °C cans of one drink with 10 warm 25 °C bottles of another'),
                  q('Khác cả loại nước lẫn vỏ lon và chai thì lượng ga ban đầu đã chắc giống nhau chưa?', 'Different drinks and containers may hold different gas amounts; is that a fair comparison?')],
                [q('Mỗi mức 5 °C và 25 °C chỉ mở đúng 1 lon rồi nhìn bằng mắt xem lon nào trào hơn', 'Open just 1 can at 5 °C and 1 at 25 °C and judge by eye which gushed more'),
                  q('Chỉ thử 1 lon mỗi bên và nhìn bằng mắt mà không cân đo có dễ bị sai lệch ngẫu nhiên không?', 'Testing just 1 can each and eyeballing without weighing risks random error, right?')]
              ],
              q('Để kiểm chứng chắc chắn, phải dùng nhiều lon cùng loại (10 lon 5 °C và 10 lon 25 °C), lắc giống hệt nhau, mở sau cùng số giây và cân khối lượng nước trào ra.',
                'A reliable test uses 10 identical cans at 5 °C and 10 at 25 °C, shaken identically, opened after the same wait, and weighed for spilled liquid.'),
              { svg: figC2, alt: q('Hai lon nước ngọt: lon trái có chấm xanh biểu thị lạnh, lon phải có chấm đỏ biểu thị ấm, bên phải là khung dấu hỏi.', 'Two soda cans, left with a blue cold dot and right with a red warm dot, beside a question mark box.') })
          },
          { type: 'callout', kind: 'warning', text: q('Lon, chai có ga vừa bị lắc, bị rơi hay phơi nắng: đừng mở, đưa người lớn. Lúc mở, hướng nắp ra xa mặt mọi người.', 'If a fizzy can or bottle was shaken, dropped or left in sun: do not open, hand to an adult. Point the cap away from faces.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hai khung tóm tắt: áp suất cao giữ khí tan trong nước ngọt và lon bị lắc mở ra trào bọt, kèm bốn ý chính.', 'Two summary scenes: high pressure holding dissolved gas and a shaken can gushing foam, with four key ideas.') },
        keyPoints: [
          { svg: figSolution, alt: altSol, text: q('Nước ngọt có ga là dung dịch khí CO₂ tan trong nước đường.', 'Fizzy soda is a solution of CO₂ gas in sweetened water.') },
          { svg: figPressure, alt: altPress, text: q('Áp suất cao và nhiệt độ thấp giúp nước giữ nhiều CO₂ hơn.', 'High pressure and cold temperature help water hold more CO₂.') },
          { svg: figShake, alt: altShake, text: q('Lắc lon rải nhiều bọt nhỏ để khí tan lớn nhanh lúc mở.', 'Shaking spreads tiny bubbles that expand rapidly when opened.') },
          { svg: figRealNum, alt: q('Hai con số thật về độ tan CO₂ ở 0 °C, 25 °C và trong lon.', 'Two real numbers on CO₂ solubility at 0 °C, 25 °C and in cans.'), text: q('Lon vừa bị lắc, rơi hay phơi nắng thì đừng mở, đưa người lớn.', 'Never open a shaken, dropped or hot can; hand it to an adult.') }
        ],
        links: [
          { lesson: 'c8-solutions', note: q('Nối với bài Dung dịch và độ tan: độ tan của khí CO₂ tăng khi áp suất tăng và giảm khi nhiệt độ tăng.', 'Links to Solutions and solubility: CO₂ solubility rises with pressure and falls as temperature rises.') },
          { lesson: 'c8-reactions', note: q('Nối với bài Phản ứng hoá học: phân biệt bọt khí tách ra không tạo chất mới với phản ứng sinh khí mới.', 'Links to Chemical reactions: distinguish gas coming out of solution from reactions making new gas.') }
        ]
      },
      practice: {
        questions: [
          mc('c8pt-p1', 'connect',
            q('Nối với bài Phản ứng hoá học. Khí CO₂ tách khỏi nước ngọt là biến đổi vật lí vì không có chất mới. Bọt nào sau đây cũng sinh ra kiểu đó?',
              'Link to Chemical reactions. CO₂ escaping soda is a physical change with no new substance. Which bubbles below form the same way?'),
            [
              [q('Bọt khí sủi mạnh khi thả viên kẽm vào dung dịch acid', 'Bubbles fizzing when zinc metal is dropped into acid'),
                q('Kẽm gặp acid tạo ra khí hydrogen là chất mới; đó là biến đổi vật lí hay hoá học?', 'Zinc with acid creates new hydrogen gas; is that physical or chemical?')],
              [q('Bọt li ti bám thành nồi khi nước máy mới đun hơi ấm', 'Tiny bubbles on a pot wall as tap water gently warms'),
                q('Không khí vốn tan sẵn trong nước máy tách ra khi ấm lên, không sinh chất mới nên là biến đổi vật lí.', 'Air already dissolved in tap water separates on warming with no new substance, a physical change.'), true],
              [q('Bọt sủi ào ạt khi rót giấm ăn vào bột baking soda', 'Rapid fizzing when vinegar is poured onto baking soda'),
                q('Giấm gặp baking soda phản ứng sinh khí CO₂ mới; đó có phải biến đổi vật lí không?', 'Vinegar and baking soda react to make new CO₂ gas; is that a physical change?')],
              [q('Bọt khí nổi lên khi nhỏ acid vào mẩu đá vôi trắng', 'Gas bubbles rising when acid is dripped onto limestone'),
                q('Đá vôi gặp acid tạo ra khí CO₂ mới và muối mới; đó là biến đổi hoá học hay vật lí?', 'Limestone with acid forms new CO₂ and salt; is that chemical or physical?')]
            ],
            q('Khi nước máy mới hơi ấm, không khí vốn tan sẵn trong nước giảm độ tan và tách ra thành bọt li ti mà không tạo chất mới — giống như CO₂ tách khỏi nước ngọt, đều là biến đổi vật lí.',
              'As tap water gently warms, dissolved air becomes less soluble and forms tiny bubbles with no new substance—a physical change, just like CO₂ leaving soda.'),
            { svg: figP1, alt: q('Khung trắng trung tính vẽ li nước ngọt đang sủi bọt khí, bên phải là khung dấu hỏi.', 'A neutral white frame showing a glass of bubbling soda beside a question mark box.') }),
          mc('c8pt-p2', 'find-error',
            q('Bạn Hưng nói: “Lắc lon làm sinh thêm nhiều khí mới nên lon đóng kín lắc xong phải nặng hơn.” Bạn Hưng nhầm ở chỗ nào?',
              'Hung says: “Shaking creates lots of new gas, so a sealed can must weigh more after being shaken.” Where is Hung wrong?'),
            [
              [q('Lắc làm khí bám hết vô thành lon nên lon kín phải nhẹ đi', 'Shaking sticks the gas to the can walls, so the sealed can gets lighter'),
                q('Khí bám vô thành lon thì còn nằm trong lon đang đặt trên cân không?', 'If gas clings to the wall, is it still inside the can on the scale?')],
              [q('Khí CO₂ nhẹ hơn không khí nên có thêm khí lon vẫn nhẹ hơn', 'CO₂ is lighter than air so extra gas would make it lighter'),
                q('Bất kì chất khí nào cũng có khối lượng, nhưng lắc lon kín có sinh thêm khí mới không?', 'Every gas has mass, yet does shaking a sealed can create any new gas at all?')],
              [q('Lắc chỉ làm đường tan thêm chứ không chạm gì tới khí', 'Shaking only dissolves more sugar without touching the gas'),
                q('Đường đã tan sẵn trong nước ngọt rồi; lắc lon làm gì với lượng khí có sẵn bên trong?', 'Sugar is already dissolved; what does shaking actually do to the gas already inside?')],
              [q('Lon kín không thêm chất mới nên khối lượng giữ nguyên', 'Nothing enters a sealed can, so the total mass stays the same'),
                q('Lon đóng kín không thêm bớt chất nào; lắc chỉ trộn khí sẵn có thành bọt nhỏ nên khối lượng không đổi.', 'Nothing enters or leaves a sealed can; shaking only mixes existing gas into tiny bubbles, so mass stays unchanged.'), true]
            ],
            q('Trong lon đóng kín không có chất nào đi vô hay đi ra và cũng không có phản ứng tạo chất mới. Lắc chỉ trộn lượng khí sẵn có thành nhiều bọt nhỏ nên khối lượng lon giữ nguyên.',
              'Nothing enters or leaves a sealed can and no reaction makes new gas. Shaking only disperses existing gas into tiny bubbles, so the can’s mass stays the same.'),
            { svg: figP2, alt: q('Lon nước ngọt đóng kín đang lắc đặt trên bàn cân, bên phải là khung dấu hỏi lon có nặng hơn không.', 'A sealed shaking soda can above a scale beside a question mark asking if it gets heavier.') }),
          mc('c8pt-p3', 'what-if',
            q('Giả sử trong phòng thí nghiệm, thầy cô rắc một muỗng cát sạch khô vô cốc nước ngọt vừa rót, cốc kia thả viên bi thuỷ tinh nhẵn. Cốc cát dễ ra sao?',
              'Suppose in a lab, a teacher sprinkles a spoon of clean dry sand into one fresh cup of soda and drops a smooth glass marble into another. What happens in the sand cup?'),
            [
              [q('Sủi bọt mạnh hơn nhiều vì hạt cát sần nhiều khe cho bọt bắt đầu', 'Fizzes much harder since rough sand grains give many spots for bubbles'),
                q('Hạt cát sần sùi có vô số khe nhỏ giữ khí, tạo rất nhiều chỗ để khí CO₂ tan tụ lại thành bọt nhanh.', 'Rough sand grains have countless tiny crevices trapping air, giving dissolved CO₂ many spots to form bubbles fast.'), true],
              [q('Ít bọt hơn cốc bi vì cát nặng đè chặt không cho bọt nổi lên', 'Fizzes less than the marble cup because heavy sand pins bubbles down'),
                q('Cát nằm dưới đáy thì có đè được bọt đang ở phía trên nó không?', 'Can sand lying at the bottom press down bubbles that are above it?')],
              [q('Sủi bọt ít hệt cốc viên bi vì cả cát lẫn bi đều không tan trong nước', 'Fizzes the same as the marble cup since neither dissolves in water'),
                q('Cả hai đều không tan, nhưng bề mặt của hàng ngàn hạt cát sần có giống một viên bi nhẵn không?', 'Neither dissolves, yet is the surface of thousands of rough grains the same as one smooth marble?')],
              [q('Ngừng sủi bọt hẳn vì cát hút hết khí CO₂ tan vào bên trong hạt cát', 'Stops fizzing completely because sand absorbs all dissolved CO₂ inside'),
                q('Hạt cát đặc ruột thì khí chui vô bên trong bằng đường nào?', 'If a sand grain is solid inside, how would gas get into it?')]
            ],
            q('Một bọt khí mới khó tự sinh giữa lòng nước, nhưng rất dễ lớn lên từ các khe nhỏ giữ khí. Hàng ngàn hạt cát sạch sần sùi tạo vô số chỗ để bọt bắt đầu nên cốc cát sủi mạnh hơn hẳn cốc bi nhẵn.',
              'New bubbles struggle to form in smooth liquid but grow easily at tiny air-trapping crevices. Thousands of rough sand grains offer far more starting spots than a smooth marble, causing vigorous fizzing.'),
            { svg: figP3, alt: q('Hai cốc nước ngọt: cốc trái rắc hạt cát khô, cốc phải thả viên bi thuỷ tinh nhẵn, bên phải là khung dấu hỏi.', 'Two cups of soda: left getting dry sand sprinkled in, right with a smooth glass marble, beside a question mark box.') }),
          {
            id: 'c8pt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử chai chứa 0,5 lít nước ngọt, mới mở mỗi lít có 7 g CO₂ tan; để hở qua đêm mỗi lít còn 1,4 g. Đã có bao nhiêu gam CO₂ thoát khỏi chai?',
              'Suppose a bottle holds 0.5 L of soda with 7 g of dissolved CO₂ per litre when opened; left open overnight, 1.4 g per litre remains. How many grams of CO₂ escaped?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu giả sử: chai 0,5 lít, ban đầu 7 g/lít, còn lại 1,4 g/lít, hỏi lượng khí đã thoát, cùng ô dấu hỏi.', 'Four supposed data tiles: 0.5 L bottle, start 7 g/L, left 1.4 g/L, gas escaped, plus a question mark box.') },
            answer: 2.8, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 5.6, feedback: q('Con vừa tính cho một lít; chai này chứa bao nhiêu lít?', 'You worked it out for one litre; how many litres does this bottle hold?') },
              { value: 3.5, feedback: q('Đó là lượng khí lúc mới mở; qua đêm trong chai còn lại bao nhiêu?', 'That is the gas at opening; how much is still in the bottle after the night?') },
              { value: 0.7, feedback: q('Đó là phần còn ở lại trong chai; đề hỏi phần nào?', 'That is the part still in the bottle; which part does the question ask for?') }
            ],
            wrongFeedback: q('Con đã tìm phần khí mất đi của mỗi lít chưa, rồi đổi về đúng cỡ chai chưa?', 'Have you found the gas lost per litre, then adjusted it to the bottle size?'),
            hint: q('Đề cho số gam của mỗi lít; chai này có đúng một lít không?', 'The question gives grams per litre; does this bottle hold exactly one litre?'),
            explain: q('Mỗi lít thoát ra 7 − 1,4 = 5,6 g CO₂. Vì chai chỉ chứa 0,5 lít nên khối lượng khí đã thoát là 5,6 × 0,5 = 2,8 g.', 'Each litre loses 7 − 1.4 = 5.6 g of CO₂. The bottle holds only 0.5 L, so the gas lost is 5.6 × 0.5 = 2.8 g.')
          },
          {
            id: 'c8pt-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng sau theo đúng thứ tự từ lúc đóng lon ở nhà máy tới khi lon nước ngọt bị lắc trào ra ngoài.',
              'Put these five stages in the right order from factory bottling to a shaken soda can gushing over.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Nhà máy hoà khí CO₂ vô nước lạnh dưới áp suất cao rồi đóng kín', 'The factory dissolves CO₂ in cold water under high pressure and seals it') },
              { text: q('Lon bị xóc mạnh khiến vô số bọt li ti rải khắp trong nước', 'Bumping shakes countless tiny bubbles throughout the liquid') },
              { text: q('Nắp lon bật mở làm áp suất trên mặt nước giảm đột ngột', 'The lid pops open and pressure above the liquid drops suddenly') },
              { text: q('Khí tan chui nhanh vô các bọt li ti làm bọt lớn lên ào ạt', 'Dissolved gas rushes into the tiny bubbles so they expand rapidly') },
              { text: q('Khối bọt phồng to đẩy nước ngọt trào mạnh ra ngoài miệng lon', 'The swelling foam pushes soda gushing out of the can') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Nhà máy nén CO₂ đóng kín trước; lon bị xóc tạo nhiều bọt li ti; khi nắp bật mở áp suất tụt đột ngột làm khí tan chui vô các bọt lớn nhanh, đẩy nước trào ra ngoài.',
              'The factory seals CO₂ under pressure first; bumping spreads tiny bubbles; opening drops pressure so dissolved gas rapidly inflates them and pushes soda out.')
          },
          mc('c8pt-p6', 'real-world',
            q('Bảng bốn máy rót giả sử: khí còn 3 tới 6 g mỗi lít, bọt 1 tới 8 cm. Quán cần còn ít nhất 5 g mỗi lít và bọt không quá 3 cm. Chọn máy nào?',
              'Four supposed soda taps: 3 to 6 g/L gas left and 1 to 8 cm foam. A shop needs at least 5 g/L left and at most 3 cm foam. Which tap?'),
            [
              [q('Máy A, vì giữ được lượng khí cao nhất bảng tới 6 g mỗi lít', 'Tap A, because it keeps the most gas at 6 g/L'),
                q('Máy A giữ được 6 g/lít rất tốt, nhưng cột bọt dâng 8 cm có đạt mức không quá 3 cm không?', 'Tap A keeps 6 g/L, yet is 8 cm of foam at most 3 cm?')],
              [q('Máy B, vì cột bọt dâng thấp nhất bảng chỉ 1 cm', 'Tap B, because its foam is lowest at just 1 cm'),
                q('Máy B ít bọt (1 cm), nhưng khí còn 3 g/lít có đạt mức ít nhất 5 g/lít không?', 'Tap B has low foam (1 cm), yet is 3 g/L at least 5 g/L?')],
              [q('Máy C, vì còn 5 g khí mỗi lít và bọt chỉ dâng 2 cm', 'Tap C, with 5 g/L gas left and only 2 cm of foam'),
                q('Máy C đạt cả hai yêu cầu: 5 g/lít đạt mốc ít nhất 5 g/lít và bọt 2 cm thấp hơn 3 cm.', 'Tap C meets both targets: 5 g/L meets at least 5 g/L and 2 cm stays under 3 cm.'), true],
              [q('Máy D, vì hai con số đều nằm ở mức giữa trong bảng', 'Tap D, because both numbers sit near the middle'),
                q('Con so từng cột của máy D với hai mốc 5 g/lít và 3 cm xem có cột nào đạt không?', 'Compare both columns of Tap D against 5 g/L and 3 cm; does either meet the target?')]
            ],
            q('Máy A trào bọt quá cao (8 cm), máy B mất nhiều ga (còn 3 g/lít), máy D không đạt cả hai (4 g/lít và 6 cm). Chỉ máy C (5 g/lít và 2 cm) đạt cả hai yêu cầu.',
              'Tap A foams too high (8 cm), Tap B loses too much gas (3 g/L), and Tap D misses both (4 g/L and 6 cm). Only Tap C (5 g/L and 2 cm) meets both criteria.'),
            { svg: figP6, alt: q('Bảng bốn máy rót giả sử: A 6 g/lít, 8 cm; B 3 g/lít, 1 cm; C 5 g/lít, 2 cm; D 4 g/lít, 6 cm.', 'Table of four supposed soda taps: A 6 g/L, 8 cm; B 3 g/L, 1 cm; C 5 g/L, 2 cm; D 4 g/L, 6 cm.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống về cất lon trong tủ lạnh quán, kiểm chứng mẹo truyền miệng và giữ an toàn khi cầm lon bị lắc. Các tình huống đều là giả sử.',
          'Three situations about storing cans in a shop fridge, testing a popular tip and staying safe with a shaken can. All situations are made up.'),
        questions: [
          mc('c8pt-a1', 'real-world',
            q('Giả sử trong cùng tủ lạnh ở quán, lon để kệ trong mở ra êm, còn lon ở cánh cửa tủ hay trào. Nghi điều gì và kiểm thế nào?',
              'Suppose in one shop fridge, cans on inner shelves open calmly while cans in the door often gush. What to suspect and how to test it?'),
            [
              [q('Nghi lô lon ở cánh cửa bị lỗi; bỏ luôn không bán lô đó nữa', 'Suspect the door cans are faulty; throw that whole batch away'),
                q('Bỏ cả lô đi thì có kiểm tra được do lô hàng hay do vị trí cánh cửa tủ không?', 'Throwing the batch out does not test whether the cans or the door location caused it.')],
              [q('Nghi đèn trong tủ làm lon ở cửa nóng lên; che đèn rồi mở thử 1 lon', 'Suspect the fridge lamp warms the door cans; cover it and open 1 can'),
                q('Mở thử đúng 1 lon thì đã đủ chắc chưa, và ở cửa tủ còn điều gì khác với kệ trong?', 'Is opening just 1 can enough, and what else differs between the door and the inner shelf?')],
              [q('Nghi kệ trong lạnh hơn quá nhiều; tắt hẳn tủ lạnh rồi thử mở', 'Suspect inner shelf is too cold; unplug fridge, test'),
                q('Tắt tủ thì cả hai chỗ đều ấm lên; con còn so được kệ trong với cửa tủ không?', 'With the fridge off both spots warm up; can you still compare shelf and door?')],
              [q('Nghi cửa đóng mở làm xóc; đổi chỗ 2 nhóm 10 lon cùng loại, đếm số trào', 'Suspect door bumps; swap 2 groups of 10 cans, count now'),
                q('Đổi chỗ hai nhóm 10 lon cùng loại, cùng độ lạnh rồi người lớn mở đếm số lon trào sẽ kiểm chứng rõ.', 'Swapping two groups of 10 identical cold cans and having adults open and count gushers cleanly tests the cause.'), true]
            ],
            q('Cánh cửa tủ đóng mở liên tục cả ngày làm lon bị dằn xóc tạo nhiều bọt nhỏ. Người lớn đổi chỗ hai nhóm 10 lon cùng loại, cùng độ lạnh rồi mở đếm số lon trào sẽ kiểm chứng chắc chắn.',
              'Opening and shutting the fridge door all day shakes door cans into forming tiny bubbles. Swapping two groups of 10 identical cold cans and counting gushers when adults open them tests this cleanly.'),
            { svg: figA1, alt: q('Tủ lạnh mở cửa: hai lon nằm yên trên kệ trong bên trái, một lon bị rung ở cánh cửa bên phải, kèm khung dấu hỏi.', 'Open fridge with two still cans on the inner shelf left and one jostled can in the door right, beside a question mark box.') }),
          mc('c8pt-a2', 'real-world',
            q('Giả sử nhiều người tin gõ nhẹ vỏ lon trước khi mở sẽ bớt trào. Phòng thử nghiệm so thế nào cho công bằng nhất?',
              'Suppose many people believe tapping a can before opening reduces gushing. How should a test lab compare fairly?'),
            [
              [q('Mở 20 lon có gõ bằng tay và nhìn xem có ít bọt tràn ra không', 'Open 20 tapped cans and watch by eye whether little foam spills'),
                q('Không có nhóm lon không gõ để đối chiếu và không cân đo thì sao biết gõ có làm khác đi không?', 'Without an untapped group to compare and without weighing, how do you know tapping changed anything?')],
              [q('40 lon cùng loại lắc đều: 20 gõ 3 cái, 20 không gõ, mở cùng giây, cân trào', '40 cans shaken alike: 20 tapped 3 times, 20 untapped, weigh spills'),
                q('Cùng loại, máy lắc như nhau, chia đôi 20 lon gõ và 20 lon không gõ, mở cùng lúc và cân là công bằng nhất.', 'Same brand, machine-shaken alike, 20 tapped vs 20 untapped opened at the same wait and weighed is fairest.'), true],
              [q('20 lon lạnh có gõ 3 cái so với 20 lon ấm không gõ rồi cân phần trào', 'Compare 20 cold cans tapped 3 times with 20 warm untapped cans, weigh'),
                q('Đổi cả nhiệt độ lẫn việc gõ thì biết kết quả khác do lạnh hay do gõ vỏ lon?', 'Changing both temperature and tapping mixes two factors; which one caused the difference?')],
              [q('Gõ 3 cái vô 1 lon lắc nhẹ, so với 1 lon lắc mạnh không gõ rồi đo', 'Tap 1 lightly shaken can 3 times versus 1 hard-shaken untapped can'),
                q('Chỉ thử mỗi bên 1 lon mà còn lắc mạnh nhẹ khác nhau thì kết quả có công bằng không?', 'Only 1 can per side plus unequal shaking cannot give a fair comparison.')]
            ],
            q('Phòng thử nghiệm cần dùng 40 lon cùng loại, máy lắc giống hệt nhau, 20 lon gõ 3 cái và 20 lon không gõ, mở sau cùng số giây rồi cân lượng nước trào để so công bằng.',
              'The lab should use 40 identical cans machine-shaken alike, tapping 20 cans 3 times and leaving 20 untapped, opening after the same delay and weighing the spilled liquid.'),
            { svg: figA2, alt: q('Hai lon nước ngọt đỏ cam đặt cạnh nhau trên bàn thí nghiệm, bên phải là khung dấu hỏi thử công bằng ra sao.', 'Two orange-red soda cans side by side on a lab bench, beside a question mark asking how to test fairly.') }),
          {
            id: 'c8pt-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ lắc một lon nước ngọt thật mạnh rồi định tự bật nắp, lại chĩa miệng lon vô mặt bạn cho vui. Con sẽ nói gì và làm gì?',
              'Your younger sibling shakes a soda can very hard and is about to open it while aiming the top at a friend’s face for fun. What do you say and do?'),
            figure: { svg: figA3, alt: q('Khung trung tính vẽ một lon nước ngọt đóng kín vừa bị lắc đặt trên bàn, bên phải là khung dấu hỏi con nói gì và làm gì.', 'A neutral frame showing a sealed shaken can on a table beside a question mark asking what you say and do.') },
            points: [
              q('Ngăn em nhỏ lại ngay, không cho bật nắp lon vừa bị lắc mạnh.', 'Stop your sibling right away; do not let them open the shaken can.'),
              q('Nhắc không bao giờ chĩa nắp lon vô mặt ai vì nắp và nước dễ bắn vô mắt.', 'Explain never to aim a can at anyone’s face; cap and spray can hit eyes.'),
              q('Lấy lon đưa cho người lớn cất chỗ mát, khi mở hướng nắp ra xa mặt mọi người.', 'Hand the can to an adult to store cool; point caps away from faces when opened.')
            ],
            model: q('Em ơi khoan mở, đừng chĩa lon vô mặt bạn nhé! Lon vừa bị lắc mạnh mà bật nắp thì nước và cả nắp dễ bắn thẳng vô mắt, rất nguy hiểm. Đưa lon đây để mình đem cho người lớn cất nhé.',
              'Wait, do not open it or aim it at your friend’s face! A hard-shaken can can spray liquid and even hit eyes when popped. Hand the can over so we can give it to an adult to put away safely.'),
            explain: q('Câu trả lời tốt ngăn em nhỏ mở lon vừa bị lắc, nhắc không chĩa vô mặt ai vì dễ bắn vô mắt, và đưa lon cho người lớn cất giữ an toàn.',
              'A strong answer stops the sibling from opening the shaken can, warns against aiming at faces because spray and caps can hurt eyes, and hands the can to an adult.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà: lấy 2 li nhựa trong giống nhau; li 1 rót nước lạnh lấy từ tủ lạnh, li 2 rót nước nguội để ngoài từ hôm trước. Đặt yên cạnh nhau, cứ 15 phút nhìn thành li một lần trong 1 giờ, kẻ bảng ghi li nào có nhiều bọt li ti bám hơn. Viết 2 câu: con thấy gì, và làm 1 lần đã đủ nói chắc chưa (không thấy bọt cũng ghi thật).',
          'At-home task: take 2 identical clear plastic cups; fill cup 1 with cold fridge water and cup 2 with room-temperature water left out since yesterday. Set them still side by side, check the inner walls every 15 minutes for 1 hour, and record in a table which cup shows more tiny bubbles. Write 2 sentences: what you saw, and whether 1 trial is enough to be sure (record honestly even if no bubbles appear).')
      },
      review: {
        cards: [
          { id: 'c8pt-r1', front: q('Nước ngọt có ga là gì, và vì sao trong lon đóng kín ta không thấy bọt khí?', 'What is fizzy soda, and why are no bubbles visible inside a sealed can?'),
            back: q('Nước ngọt có ga là dung dịch gồm khí CO₂ (chất tan) hoà tan trong nước đường (dung môi). Dưới áp suất cao, các phân tử CO₂ nằm lẫn giữa các phân tử nước nên mắt không thấy bọt.', 'Fizzy soda is a solution of CO₂ gas (solute) dissolved in sweetened water (solvent). Under high pressure, CO₂ molecules sit among water molecules so no bubbles appear.') },
          { id: 'c8pt-r2', front: q('Vì sao lon nước ngọt vừa bị lắc mạnh lại trào tung toé khi bật nắp?', 'Why does a hard-shaken soda can gush when opened?'),
            back: q('Lắc lon trộn khí phía trên xuống thành vô số bọt li ti rải khắp nước làm chỗ để bọt bắt đầu. Mở nắp làm áp suất giảm đột ngột nên khí tan chui vô các bọt này lớn lên cùng lúc, đẩy nước trào ra.', 'Shaking mixes top gas into countless tiny bubbles throughout the drink as starting spots. Opening drops pressure sharply so dissolved gas rushes into them all at once, pushing liquid out.') },
          { id: 'c8pt-r3', front: q('Nhiệt độ và áp suất ảnh hưởng ra sao tới độ tan của khí CO₂ trong nước?', 'How do temperature and pressure affect the solubility of CO₂ gas in water?'),
            back: q('Áp suất càng cao và nước càng lạnh thì độ tan của khí CO₂ càng lớn. Ở áp suất thường, 1 lít nước 0 °C tan khoảng 3,5 g CO₂, còn 25 °C chỉ khoảng 1,5 g; trong lon thường nén khoảng 6–7 g/lít.', 'Higher pressure and colder water increase CO₂ solubility. At normal pressure, 1 L of water holds about 3.5 g CO₂ at 0 °C but only 1.5 g at 25 °C; cans pack about 6–7 g/L.') },
          { id: 'c8pt-r4', front: q('Vì sao khí CO₂ tách khỏi nước ngọt là biến đổi vật lí chứ không phải biến đổi hoá học?', 'Why is CO₂ separating from soda a physical change rather than a chemical change?'),
            back: q('Khí CO₂ vốn đã tan sẵn trong nước, khi áp suất giảm chỉ tách ra thành bọt mà không tạo thành chất mới nào.', 'CO₂ gas was already dissolved in the liquid; when pressure drops it merely separates into bubbles without forming any new substance.') },
          { id: 'c8pt-r5', front: q('Cần nhớ quy tắc an toàn nào với lon, chai nước ngọt có ga?', 'What safety rule applies to fizzy drink cans and bottles?'),
            back: q('Lon, chai có ga vừa bị lắc, bị rơi hay phơi nắng thì đừng mở mà đưa người lớn. Lúc mở luôn hướng nắp ra xa mặt mọi người.', 'If a fizzy can or bottle was shaken, dropped or left in sun, do not open it—hand it to an adult. Always point the cap away from faces when opening.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
