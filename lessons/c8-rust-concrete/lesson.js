/* Lesson: c8-rust-concrete — Nhà gần biển: sắt nằm kín trong bê tông, sao vẫn rỉ rồi bung ra? /
 * Near the sea: why does steel sealed in concrete rust and burst out?:
 * Bê tông nhìn đặc nhưng có vô số lỗ nhỏ li ti chứa calcium hydroxide Ca(OH)₂ (một base) nên bên
 * trong bê tông có pH cao (chừng 12 tới 13). Ở pH cao, mặt thanh sắt có lớp màng rất mỏng che chở
 * nên sắt gần như không rỉ. Hai lí do làm hỏng lớp màng: khí carbon dioxide CO₂ trong không khí
 * thấm dần vô và phản ứng CO₂ + Ca(OH)₂ → CaCO₃ + H₂O làm base bị dùng hết dần, pH xuống còn chừng
 * 9; và muối biển trong gió thấm vô làm hư lớp màng mau hơn nữa. Khi đó hơi nước và oxygen làm sắt
 * rỉ; rỉ là chất mới, xốp, chiếm chỗ gấp chừng 2 tới 6 lần phần sắt đã mất, ép từ trong ra khiến
 * bê tông nứt rồi bung. Bài mở rộng phần Base, thang pH và oxide (KHTN 8).
 *
 * Kĩ năng đo:
 * - c8-gb-why: c8gb-c1 c8gb-p1 c8gb-p2 c8gb-p3 c8gb-a1
 * - c8-gb-act: c8gb-c2 c8gb-p4 c8gb-p5 c8gb-p6 c8gb-a2 c8gb-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Broomfield, Corrosion of Steel in Concrete, bản 2,
 *   ndl.ethernet.edu.et/server/api/core/bitstreams/fe817af4-9143-4585-a139-e53b7169a4c0/content
 *   [trích]: nước trong lỗ bê tông có pH 12 tới 13, tạo lớp màng che thép; khí CO₂ tác dụng với
 *   calcium hydroxide thành calcium carbonate làm pH giảm.
 * - NRMCA, CIP 25, nrmca.org/wp-content/uploads/2021/01/25pr.pdf [trích]: khi pH chỗ thanh thép
 *   xuống dưới 9 thì bắt đầu rỉ; rỉ chiếm chỗ gấp 2 tới 4 lần thép; muối từ nước biển làm hư lớp
 *   che; cần hơi ẩm và oxygen.
 * - Journal of Advanced Concrete Technology, 2020,
 *   jstage.jst.go.jp/article/jact/18/11/18_699/_pdf/-char/en [trích]: rỉ có thể chiếm chỗ gấp 2
 *   tới 6,5 lần thép ban đầu, làm nứt lớp bê tông bọc.
 * - Đồng Kim Hạnh và Dương Thị Thanh Hiền, Đại học Thuỷ lợi,
 *   icci.vn/storage/uploads/document/23/anmonbetongcotthep.pdf [trích]: ở vùng biển nước mình,
 *   hơn 50% bộ phận bê tông cốt thép hư hỏng nặng chỉ sau 10 tới 30 năm; vết nứt thường chạy dọc
 *   theo thanh thép.
 * - AN TOÀN: số gọi 114, 115 hoặc 113 (QĐ 1166/QĐ-TTg, đang chuyển tiếp).
 * - Thấu Kính Mờ, https://www.youtube.com/watch?v=oO2_dMfTEzk [đọc gần trọn lời thoại, tiếng Việt]:
 *   bê tông có tính kiềm che chở thép; khí CO₂ và muối biển phá lớp che; rỉ nở ra làm bê tông nứt
 *   rồi bung.
 * - Practical Engineering, https://www.youtube.com/watch?v=PLF18H9JGHs [đọc trọn lời thoại, tiếng
 *   Anh]: pH cao tạo lớp oxide mỏng che thép; muối thấm qua làm thép rỉ, rỉ nở ra làm nứt bê tông;
 *   lớp bê tông bọc thường dày 25 tới 75 mm.
 *
 * Quy ước số liệu: năm đường nứt cách nhau 20 cm ở c8gb-c1, 20 khối bê tông thử ở c8gb-c2, lớp bọc
 * 5 mm so với 25 mm ở c8gb-p3, 22 g CO₂ ở c8gb-p4 (37 g Ca(OH)₂), bảng bốn loại bê tông A–D ở
 * c8gb-p6 (lớp bọc 15 tới 55 mm, nước thấm 8 tới 35 mm), dãy 10 cột ở c8gb-a1, thí nghiệm sơn X/Y
 * 10 khối mỗi loại ở c8gb-a2 và cột mẫu 10 tuổi cách biển 1 km ở trò 1 đều là giả sử (ghi rõ). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-rust-concrete/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot,
    concreteBlock = D.concreteBlock, rebar = D.rebar, crackLine = D.crackLine,
    co2Dots = D.co2Dots, saltSquares = D.saltSquares, seaWaves = D.seaWaves, waterDrops = D.waterDrops;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', SLATE = '#64748b',
    SKY = '#e0f2fe', CONC = '#e2e8f0', RUST = '#c2410c';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|km|g|mol|năm|tuần|ngày|giờ|câu|khối|mẻ|lần|ô|thanh|đĩa|cái)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|km|g|mol|years?|weeks?|days?|h|cases?|blocks?|times?|bars?|dishes?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: sealed concrete ceiling vs burst seaside ceiling with rusty steel -> ? ---------- */
  var figHook = card(
    rect(16, 20, 168, 144, SKY, LINE, 2, 10) +
    concreteBlock(28, 36, 144, 62, false) +
    rebar(44, 60, 112, 12, { film: true }) +
    seaWaves(28, 140, 144) +
    go(190, 92, 224, 92, SURF, 5) +
    rect(232, 20, 152, 144, '#fef2f2', LINE, 2, 10) +
    concreteBlock(244, 36, 128, 62, false) +
    rebar(258, 60, 100, 12, { rust: true, thick: true }) +
    crackLine(268, 76, -12, 24) + crackLine(340, 76, 14, 24) +
    seaWaves(244, 140, 128) +
    lab(100, 202, 'lúc mới xây', 'newly built', BLUE) +
    lab(304, 202, 'sao rỉ, bung?', 'why burst?', RED),
    238
  );

  /* ---------- learning part 1: pores + Ca(OH)2 high pH -> CO2 + salt break film -> rust swells ---------- */
  var figPoresPh = card(
    rect(16, 22, 168, 144, '#ffffff', LINE, 2, 10) +
    concreteBlock(32, 36, 136, 116, false) +
    path('M200,16 V170', '#cbd5e1', 2) +
    rect(216, 22, 168, 144, '#e0f2fe', LINE, 2, 10) +
    concreteBlock(232, 36, 136, 116, false) +
    rebar(248, 86, 104, 14, { film: true }) +
    lab(100, 208, 'lỗ nhỏ li ti', 'tiny pores', SLATE) +
    lab(300, 208, 'pH cao: che', 'high pH', BLUE),
    248
  );

  var figCo2Salt = card(
    rect(16, 22, 168, 144, '#fff7ed', LINE, 2, 10) +
    concreteBlock(32, 74, 136, 78, false) +
    rebar(48, 116, 104, 12, {}) +
    co2Dots([[54, 42], [92, 48], [134, 40], [74, 66], [116, 68]]) +
    path('M200,16 V170', '#cbd5e1', 2) +
    rect(216, 22, 168, 144, SKY, LINE, 2, 10) +
    concreteBlock(232, 74, 136, 78, false) +
    rebar(248, 116, 104, 12, { rust: true }) +
    seaWaves(234, 46, 132) +
    saltSquares([[258, 62], [298, 66], [338, 60], [280, 86], [322, 88]]) +
    lab(100, 208, 'CO₂ hạ pH', 'CO₂ lowers pH', AMBER) +
    lab(300, 208, 'muối phá màng', 'salt harms film', BLUE),
    248
  );

  var figSwellBurst = card(
    rect(16, 22, 168, 144, '#ffffff', LINE, 2, 10) +
    concreteBlock(32, 38, 136, 112, false) +
    rebar(48, 88, 104, 12, { film: true }) +
    path('M200,16 V170', '#cbd5e1', 2) +
    rect(216, 22, 168, 144, '#fef2f2', LINE, 2, 10) +
    concreteBlock(232, 38, 136, 112, false) +
    rebar(248, 86, 104, 16, { rust: true, thick: true }) +
    crackLine(266, 80, -18, -32) + crackLine(332, 108, 22, 32) +
    lab(100, 208, 'sắt chưa rỉ', 'clean steel', BLUE) +
    lab(300, 208, 'rỉ nở ép nứt', 'rust cracks it', RED),
    248
  );

  /* ---------- figRealNum (EXACT geometry: box1 y=62 h=58 ty=86, box2 y=132 h=58 ty=154, h=208) ---------- */
  var figRealNum = card(
    lab(200, 32, 'Số thật có nguồn', 'Sourced real numbers', BLUE) +
    rect(18, 62, 364, 58, '#e0f2fe', SURF, 2, 10) +
    lab(200, 86, 'pH 12–13; thấm CO₂ còn 9', 'pH 12–13; CO₂ drops to 9', BLUE) +
    rect(18, 132, 364, 58, '#fef3c7', AMBER, 2, 10) +
    lab(200, 154, 'rỉ nở gấp 2 tới 6 lần sắt', 'rust swells 2 to 6× steel', RUST),
    208
  );

  /* ---------- learning part 2: chemical equation & two causes ---------- */
  var figEq = card(
    rect(6, 24, 388, 138, '#ffffff', LINE, 2, 10) +
    same(200, 82, 'CO₂ + Ca(OH)₂ → CaCO₃ + H₂O', BLUE, 22) +
    lab(200, 132, 'oxide + base → muối + nước', 'oxide + base → salt + water', GREEN) +
    lab(200, 208, 'base hết dần nên pH giảm', 'base used up so pH drops', AMBER),
    248
  );

  var figWaterO2 = card(
    rect(16, 22, 168, 144, SKY, LINE, 2, 10) +
    waterDrops([[66, 66], [100, 82], [134, 66]]) +
    same(100, 132, 'H₂O + O₂', BLUE, 22) +
    path('M200,16 V170', '#cbd5e1', 2) +
    rect(216, 22, 168, 144, '#fef2f2', LINE, 2, 10) +
    concreteBlock(232, 40, 136, 108, false) +
    rebar(248, 86, 104, 14, { rust: true, thick: true }) +
    lab(100, 208, 'ẩm và oxygen', 'water and O₂', BLUE) +
    lab(300, 208, 'rỉ nâu xốp', 'brown rust', RUST),
    248
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 18, 168, 108, '#e0f2fe', LINE, 2, 10) +
    concreteBlock(30, 30, 140, 84, false) +
    rebar(44, 66, 112, 12, { film: true }) +
    rect(216, 18, 168, 108, '#fef2f2', LINE, 2, 10) +
    concreteBlock(230, 30, 140, 84, false) +
    rebar(244, 64, 112, 14, { rust: true, thick: true }) +
    crackLine(260, 58, -14, -22) + crackLine(332, 82, 16, 22) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'pH cao: che', 'high pH', BLUE) +
    lab(300, 168, 'CO₂ và muối', 'CO₂ and salt', AMBER) +
    lab(100, 228, 'rỉ nở ép nứt', 'rust cracks it', RUST) +
    lab(300, 228, 'né trần bung', 'stay clear', RED),
    274
  );

  /* ---------- question figures (STRICTLY NEUTRAL, NO answers shown, 1 '?' at end of label!) ---------- */
  var figC1 = card(
    rect(16, 22, 214, 144, CONC, LINE, 2, 10) +
    /* Five vertical brown crack lines evenly spaced */
    [42, 78, 114, 150, 186].map(function (x) {
      return path('M' + x + ',34 L' + (x + 2) + ',76 L' + (x - 2) + ',114 L' + x + ',154', RUST, 3.2, ' stroke-linecap="round"');
    }).join('') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'vì sao 5 vết nứt cách đều?', 'why 5 even cracks?', BLUE),
    248
  );

  var figC2 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    concreteBlock(28, 56, 82, 92, false) +
    rebar(63, 66, 12, 72, {}) +
    same(69, 48, '1', BLUE, 22) +
    concreteBlock(132, 56, 82, 92, false) +
    rebar(167, 66, 12, 72, {}) +
    same(173, 48, '2', BLUE, 22) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'thử cách nào chắc nhất?', 'which test is clearest?', BLUE),
    248
  );

  var figP1 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    concreteBlock(32, 40, 182, 108, false) +
    rebar(60, 86, 126, 14, { rust: true, thick: true }) +
    crackLine(86, 80, -18, -30) + crackLine(152, 106, 20, 30) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'chuyện nào cùng lí do?', 'which shares this cause?', BLUE),
    248
  );

  var figP2 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    concreteBlock(28, 34, 190, 86, false) +
    rebar(44, 72, 158, 12, { rust: true, thick: true }) +
    rect(28, 122, 190, 26, '#cbd5e1', SLATE, 1.8, 4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'trét vữa mới lên là hết?', 'does patching stop it?', RED),
    248
  );

  var figP3 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    concreteBlock(26, 38, 194, 108, false) +
    /* Two high bars (25 mm cover) and one sagging bar (5 mm cover) */
    rebar(56, 86, 14, 14, {}) +
    rebar(116, 124, 14, 14, {}) +
    rebar(176, 86, 14, 14, {}) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'thanh võng xuống sao?', 'what happens to it?', RED),
    248
  );

  /* figP4 (numeric): 22 g CO2, M(CO2)=44, M(Ca(OH)2)=74 -> ? g Ca(OH)2 (NO 0.5, 37!) */
  var figP4 = card(
    rect(12, 22, 182, 74, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(103, 52, '22 g CO₂', '22 g CO₂', BLUE) +
    rect(206, 22, 182, 74, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(297, 52, 'M: 44 và 74', 'M: 44 & 74', RUST) +
    rect(136, 114, 128, 56, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 152, '? g', RED, 28) +
    lab(200, 208, 'tốn mấy g Ca(OH)₂?', 'how many g Ca(OH)₂?', RED),
    248
  );

  /* figP5 (order): ONLY five empty numbered boxes 1..5 joined by arrows */
  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  /* figP6 (table): 4 supposed concrete mixes A-D, pure numbers, neutral white rows, NO conclusions */
  var figP6 = (function () {
    var rows = [
      ['A', '55', '35'],
      ['B', '15', '8'],
      ['C', '45', '10'],
      ['D', '30', '28']
    ];
    var s = lab(56, 28, 'Loại', 'Mix', INK) +
      lab(188, 28, 'Bọc (mm)', 'Cover (mm)', BLUE) +
      lab(324, 28, 'Thấm (mm)', 'Depth (mm)', AMBER) +
      path('M8,62 H392', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 60 * i;
      s += rect(8, y0, 384, 54, '#ffffff', '#cbd5e1', 1.4, 6, ' class="trow"') +
        same(56, y0 + 35, r[0], INK) +
        same(188, y0 + 35, r[1], BLUE) +
        same(324, y0 + 35, r[2], AMBER);
    });
    return card(s + lab(200, 338, 'loại nào hợp gần biển?', 'which mix fits seaside?', BLUE), 376);
  })();

  var figA1 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    /* Row of 4 columns, one next to bathroom wall cracked with brown stain */
    concreteBlock(28, 42, 32, 106, true) +
    concreteBlock(74, 42, 32, 106, true) +
    concreteBlock(120, 42, 32, 106, false) +
    crackLine(128, 66, 16, 48) +
    rect(164, 34, 54, 114, SKY, SURF, 1.8, 4) +
    waterDrops([[182, 76], [200, 96]]) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'nghi gì và kiểm sao?', 'suspect what and how?', BLUE),
    248
  );

  var figA2 = card(
    rect(16, 14, 214, 152, '#ffffff', LINE, 2, 10) +
    concreteBlock(28, 56, 82, 96, false) +
    rebar(62, 66, 14, 76, {}) +
    same(69, 44, 'X', BLUE, 22) +
    concreteBlock(132, 56, 82, 96, false) +
    rebar(166, 66, 14, 76, {}) +
    same(173, 44, 'Y', AMBER, 22) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'so X với Y sao cho đúng?', 'how to compare X and Y?', BLUE),
    248
  );

  /* figA3 (open): STRICTLY NEUTRAL — bulging ceiling with falling dust, NO child standing under it! */
  var figA3 = card(
    rect(16, 22, 214, 144, '#f8fafc', LINE, 2, 10) +
    concreteBlock(26, 30, 194, 46, false) +
    crackLine(84, 76, 48, 8) +
    dot(102, 102, 3, SLATE) + dot(122, 116, 2.5, SLATE) + dot(142, 108, 3, SLATE) +
    path('M26,154 H220', LINE, 2.4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'con nói gì và làm gì?', 'what do you say and do?', RED),
    248
  );

  var altPoresPh = q('Bên trái là khối bê tông xám nhạt có nhiều lỗ nhỏ li ti; bên phải là thanh sắt xanh đậm có viền sáng bảo vệ nhờ pH cao.',
    'Left: light-grey concrete block with tiny dark-grey pores; right: dark-blue steel bar with a protective rim at high pH.');
  var altCo2Salt = q('Bên trái là chấm cam CO₂ thấm vô bê tông hạ pH; bên phải là sóng biển và ô vuông muối trắng thấm vô phá lớp màng che sắt.',
    'Left: orange CO₂ dots entering concrete and lowering pH; right: blue sea waves and white salt squares harming the steel film.');
  var altSwellBurst = q('Bên trái là thanh sắt sạch trong bê tông; bên phải là lớp rỉ cam nâu dày lên làm xuất hiện nét nứt đỏ trên bê tông.',
    'Left: clean steel bar in concrete; right: thick orange-brown rust around the steel causing red cracks in the concrete.');
  var altWaterO2 = q('Bên trái là giọt nước và O₂; bên phải là thanh sắt trong bê tông bị phủ lớp rỉ cam nâu xốp.',
    'Left: water drops and O₂; right: steel bar in concrete coated in thick orange-brown rust.');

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
    id: 'c8-rust-concrete',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Base, thang pH và oxide: sắt nằm kín trong bê tông gần biển, sao vẫn rỉ rồi bung ra?',
      'Extension on Bases, pH and oxides: why does steel sealed in seaside concrete rust and burst out?'),
    terms: [
      q('base', 'base'),
      q('oxide', 'oxide'),
      q('muối', 'salt'),
      q('pH', 'pH'),
      q('phản ứng hoá học', 'chemical reaction'),
      q('chất mới sinh ra', 'new substance formed'),
      q('phương trình hoá học', 'chemical equation'),
      q('mol', 'mole'),
      q('khối lượng mol', 'molar mass')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thấu Kính Mờ', verified: '2027-01-01', title: q('Vì sao thép trong bê tông vẫn rỉ rồi bung ra?', 'Why does steel inside concrete still rust and burst out? (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=oO2_dMfTEzk' },
      { kind: 'video', lang: 'en', source: 'Practical Engineering', verified: '2027-01-01', title: q('Thanh thép trong bê tông có rỉ không? (tiếng Anh)', 'Does rebar rust inside concrete?'), url: 'https://www.youtube.com/watch?v=PLF18H9JGHs' }
    ],
    steps: {
      hook: {
        scenario: q('Nghỉ hè, con ra Vũng Tàu thăm nhà cậu. Dãy nhà trọ cũ sát biển có mảng trần ngoài hành lang bung ra, lòi mấy thanh sắt rỉ nâu. Cậu nói hồi xây, sắt nằm kín mít trong bê tông.',
          'Over summer break in Vung Tau, you visit your uncle’s seaside boarding house. A chunk of hallway ceiling has burst off, exposing rusty brown steel bars that were sealed inside concrete when built.'),
        prompt: q('Theo con, sắt nằm kín trong bê tông vậy thì vì sao vẫn rỉ rồi đẩy bê tông bung ra?',
          'How could steel sealed inside concrete still rust and push the concrete off?'),
        figure: { svg: figHook, alt: q('Bên trái là trần bê tông lúc mới xây bọc kín thanh sắt xanh đậm bên cạnh sóng biển; mũi tên chỉ sang bên phải là bê tông nứt đỏ và sắt rỉ cam nâu.',
          'Left: newly built concrete sealing a dark-blue steel bar by sea waves; arrow points right to cracked concrete and rusty steel.') },
        options: [
          { text: q('Nước mưa ngấm lâu năm làm lớp bê tông bên ngoài mềm nhũn ra rồi tự rơi xuống đất', 'Rainwater soaks in for years, turning the outer concrete mushy until it drops off') },
          { text: q('Khí và muối thấm qua lỗ nhỏ làm sắt rỉ, rỉ nở to ép bê tông bung', 'Gas and salt enter tiny pores, rusting steel so swelling rust bursts concrete') },
          { text: q('Thanh sắt mòn mỏng dần làm trần rỗng ruột rồi sụp xuống', 'The steel wears thinner and thinner, leaving the ceiling hollow so it falls') }
        ],
        answer: 1,
        reveal: q('Bê tông nhìn đặc nhưng vẫn có vô số lỗ nhỏ li ti. Khí trong không khí và muối từ gió biển thấm qua các lỗ ấy làm sắt bên trong rỉ. Rỉ chiếm chỗ nhiều hơn sắt cũ nên ép bê tông nứt rồi bung. Chuyện gì xảy ra bên trong các lỗ nhỏ đó?',
          'Concrete looks solid yet holds countless tiny pores. Air gases and sea salt soak through those pores so steel inside rusts. Rust takes up far more room than iron, pushing concrete to crack and burst. What happens inside those tiny pores?')
      },
      explore: {
        intro: q('Cột mẫu và các tình huống ở trò 1 đều là giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The model column and cases in game 1 are supposed models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'c8-rust-concrete/lab',
        tasks: [
          { id: 'c8gb-t1', auto: true, text: q('Mở Sắt bên trong rỉ mau hay chậm? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the steel rust faster or slower? Get 4 cases right on the first guess.') },
          { id: 'c8gb-t2', auto: true, text: q('Mở Chất này thuộc loại nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which class is this substance? Get 4 cases right on the first guess.') },
          { id: 'c8gb-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những thay đổi nào làm sắt rỉ mau hơn, chậm hơn hay gần như vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes make steel rust faster, slower, or about the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao sắt nằm trong bê tông gần biển vẫn rỉ rồi bung?', 'Why does steel inside seaside concrete still rust and burst?'),
            items: [
              { svg: figPoresPh, alt: altPoresPh,
                text: q('Bê tông có lỗ nhỏ chứa **base** Ca(OH)₂ nên **pH** cao; lớp màng mỏng che giúp sắt ít rỉ.', 'Concrete has tiny pores with the **base** Ca(OH)₂ and high **pH**; a thin film keeps steel almost rust-free.') },
              { svg: figCo2Salt, alt: altCo2Salt,
                text: q('Hai lí do phá màng: khí **oxide** CO₂ thấm vô hạ **pH**, và **muối** biển làm hư màng mau hơn.', 'Two causes break that film: **oxide** CO₂ soaks in and lowers **pH**, and sea **salt** damages it faster.') },
              { svg: figWaterO2, alt: altWaterO2,
                text: q('Mất màng, hơi nước và oxygen gây **phản ứng hoá học**, biến sắt thành **chất mới sinh ra** xốp nâu.', 'Without the film, water and oxygen drive a **chemical reaction** turning steel into crumbly brown rust.') },
              { svg: figSwellBurst, alt: altSwellBurst,
                text: q('Rỉ chiếm chỗ nhiều hơn sắt cũ nên ép mạnh từ trong ra, làm lớp bê tông nứt rồi bung.', 'Rust takes up much more space than steel, pushing outward until the concrete cracks and bursts.') }
            ]
          },
          { type: 'figure', svg: figRealNum, alt: q('Khung số thật có nguồn: bê tông còn tốt có pH 12 tới 13, thấm CO₂ còn chừng 9; rỉ nở gấp 2 tới 6 lần sắt.', 'Sourced real numbers: sound concrete has pH 12 to 13, dropping near 9 with CO₂; rust swells 2 to 6 times steel.') },
          { type: 'callout', kind: 'myth', text: q('Bê tông cứng như đá nên kín hẳn, khí không vô được? Không: bên trong có vô số lỗ nhỏ li ti cho khí và ẩm thấm qua.', 'Concrete is hard as rock so no gas enters? No: countless tiny pores let gases and moisture soak through.') },
          {
            type: 'check',
            question: mc('c8gb-c1', 'explain',
              q('Giả sử mặt tường bê tông một ngôi nhà cũ có 5 đường nứt thẳng đứng màu nâu, cách nhau đều 20 cm. Vì sao vết nứt vừa thẳng vừa cách đều?',
                'Suppose an old concrete wall shows 5 straight vertical brown cracks spaced evenly 20 cm apart. Why are they straight and evenly spaced?'),
              [
                [q('Nước mưa chảy từ mái xuống theo 5 dòng giống nhau làm mòn tường', 'Rainwater runs down from the roof in 5 equal streams wearing the wall'),
                  q('Nước chảy ngoài mặt tường có chia đều đúng 20 cm không? Màu nâu từ đâu ra?', 'Would water on the surface split into equal 20 cm streams? Where does the brown come from?')],
                [q('Nắng làm bê tông nở ra rồi tự nứt thành từng ô rộng đều 20 cm', 'Sun heats concrete so it expands and splits into equal 20 cm strips'),
                  q('Nắng chiếu đều cả mặt tường. Nứt vì nắng thì vết nứt có màu nâu không?', 'Sun warms the whole wall evenly. Would cracks from sun be brown?')],
                [q('Bên trong có các thanh sắt đặt cách đều 20 cm, rỉ nở dọc theo thanh', 'Steel bars inside sit 20 cm apart, and swelling rust cracks along each bar'),
                  q('Rỉ chiếm chỗ nhiều hơn sắt nên ép bê tông nứt thẳng dọc theo đúng vị trí các thanh sắt cách đều 20 cm.', 'Swelling rust pushes outward right along each steel bar spaced 20 cm apart, forming straight brown cracks.'), true],
                [q('Thợ hồi xưa đổ bê tông thành từng mảng hẹp rộng đúng 20 cm ghép lại', 'Builders poured the wall in narrow 20 cm concrete strips joined side by side'),
                  q('Mạch ghép giữa hai mảng bê tông thì thường có màu gì?', 'What colour is the joint between two concrete pieces usually?')]
              ],
              q('Bên trong tường có các thanh sắt đặt thẳng đứng cách nhau đều 20 cm. Khi sắt rỉ, lớp rỉ nở ra dọc theo từng thanh sắt nên đẩy bê tông nứt thẳng và cách đều nhau.',
                'Vertical steel bars sit 20 cm apart inside the wall. As they rust, rust swells along each bar and pushes the concrete into straight, evenly spaced brown cracks.'),
              { svg: figC1, alt: q('Mặt tường bê tông xám có 5 đường nứt dọc màu cam nâu cách đều nhau, bên phải là khung dấu hỏi.', 'Grey concrete wall with 5 evenly spaced vertical brown cracks, beside a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Phản ứng làm giảm pH và vai trò của muối biển', 'The pH-lowering reaction and the role of sea salt'),
            items: [
              { svg: figEq, alt: q('Phương trình hoá học CO₂ + Ca(OH)₂ → CaCO₃ + H₂O, oxide gặp base tạo muối và nước.', 'Chemical equation CO₂ + Ca(OH)₂ → CaCO₃ + H₂O, oxide plus base gives salt and water.'),
                text: q('**Phương trình hoá học**: CO₂ + Ca(OH)₂ → CaCO₃ + H₂O; base hết dần làm pH giảm.', '**Chemical equation**: CO₂ + Ca(OH)₂ → CaCO₃ + H₂O; using up the base lowers pH.') },
              { svg: figCo2Salt, alt: altCo2Salt,
                text: q('Gần biển, muối thấm vô phá lớp màng che nhanh hơn dù pH chưa giảm hết.', 'Near the sea, salt breaks the protective film faster even before pH drops all the way.') },
              { svg: figEq, alt: q('Phương trình tỉ lệ mol 1:1 giữa CO₂ và Ca(OH)₂.', 'Equation showing a 1:1 mole ratio between CO₂ and Ca(OH)₂.'),
                text: q('Từ phương trình, 1 **mol** CO₂ dùng hết 1 **mol** Ca(OH)₂; biết **khối lượng mol** sẽ tính được khối lượng.', 'By the equation, 1 **mole** of CO₂ uses 1 **mole** of Ca(OH)₂; **molar mass** gives the mass.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Trần bung là do mưa làm mềm bê tông? Không: phần lớn do sắt bên trong rỉ, chiếm chỗ nhiều hơn rồi ép bê tông bung ra.', 'Ceilings burst because rain softens concrete? No: mostly because steel inside rusts, swells and pushes concrete off.') },
          {
            type: 'check',
            question: mc('c8gb-c2', 'real-world',
              q('Giả sử kĩ sư muốn biết có đúng muối làm sắt trong bê tông mau rỉ hơn không. Cách thử nào chắc nhất?',
                'Suppose an engineer wants to test whether salt makes steel in concrete rust faster. Which test is clearest?'),
              [
                [q('20 khối cùng mẻ và cùng sắt: 10 khối phun nước muối, 10 khối phun nước ngọt, sau 1 năm đo', '20 same-mix blocks with equal steel: 10 salt spray, 10 freshwater, measure after 1 year'),
                  q('Giữ giống nhau mẻ bê tông, thanh sắt, phòng thử và chỉ đổi muối hay không giúp kết luận rõ ràng.', 'Matching mix, steel and room while changing only salt vs freshwater isolates the effect of salt.'), true],
                [q('Chỉ phun nước muối lên 20 khối bê tông có sắt rồi sau 1 năm kĩ sư đập ra coi sắt có rỉ không', 'Only spray saltwater on 20 concrete blocks with steel and break them open after 1 year to check'),
                  q('Giả sử sắt rỉ thật. Con có chắc là do muối chứ không do lí do khác không?', 'Suppose the steel does rust. Can you be sure salt caused it and nothing else?')],
                [q('So một ngôi nhà cũ sát biển với một ngôi nhà mới xây trên núi rồi xem nhà nào bung trần nhiều hơn', 'Compare an old seaside house with a brand-new mountain house to see which ceiling bursts more'),
                  q('Hai nhà vừa khác tuổi, vừa khác vật liệu và thời tiết; so vậy có tách riêng được vai trò của muối không?', 'The two houses differ in age, mix and weather; can that isolate the role of salt?')],
                [q('Hỏi vài thợ xây lâu năm xem họ thấy nhà vùng nào hay bung trần hơn', 'Ask several veteran builders which areas usually show more burst ceilings from their experience'),
                  q('Lời kể kinh nghiệm có đo được chính xác phần sắt bị rỉ khi giữ mọi điều kiện khác giống nhau không?', 'Can builders’ stories measure steel rust under identical controlled conditions?')]
              ],
              q('Kĩ sư cần 20 khối bê tông cùng một mẻ, cùng thanh sắt, đặt cùng phòng: 10 khối phun nước muối và 10 khối phun nước ngọt, sau 1 năm đập ra đo phần sắt bị rỉ để so công bằng.',
                'Engineers need 20 identical blocks from one batch in the same room: 10 sprayed with saltwater and 10 with freshwater, then broken open after 1 year to measure rust fairly.'),
              { svg: figC2, alt: q('Hai khối bê tông đánh số 1 và 2, mỗi khối có một thanh sắt bên trong, bên phải là khung dấu hỏi.', 'Two concrete blocks numbered 1 and 2, each with a steel bar inside, beside a question mark box.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không đứng dưới, không chọc chỗ trần bung; báo người lớn. Có người bị đè: đừng chui vô, la to, gọi 114, 115 hoặc 113.', 'Do not stand under or poke a burst ceiling; tell an adult. If someone is trapped: do not crawl in, shout, call 114, 115 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hai khung hình tóm tắt: thanh sắt được pH cao che chở lúc mới và bị rỉ nở ép nứt khi CO₂ và muối thấm vô.', 'Two summary scenes: fresh high-pH protection on steel, and swollen rust cracking concrete after CO₂ and salt enter.') },
        keyPoints: [
          { svg: figPoresPh, alt: altPoresPh, text: q('Bê tông có lỗ nhỏ chứa Ca(OH)₂ tạo pH cao che chở thanh sắt.', 'Concrete pores hold Ca(OH)₂, keeping pH high to protect steel.') },
          { svg: figCo2Salt, alt: altCo2Salt, text: q('Khí CO₂ hạ pH và muối biển cùng phá lớp màng che thanh sắt.', 'CO₂ lowers pH and sea salt both break the protective steel film.') },
          { svg: figSwellBurst, alt: altSwellBurst, text: q('Rỉ chiếm chỗ nhiều hơn sắt cũ nên ép bê tông nứt rồi bung.', 'Rust swells larger than steel, pushing concrete to crack and burst.') },
          { svg: figWaterO2, alt: altWaterO2, text: q('Không đứng dưới, không chọc trần bung; báo người lớn xử lí ngay.', 'Never stand under or poke burst ceilings; tell an adult at once.') }
        ],
        links: [
          { lesson: 'c8-acids-bases', note: q('Mở rộng bài Acid, base và thang pH: Ca(OH)₂ trong lỗ bê tông là base giữ pH 12 tới 13 để che sắt.', 'Extends Acids, bases and the pH scale: Ca(OH)₂ in pores is a base keeping pH 12 to 13 to guard steel.') },
          { lesson: 'c8-oxides', note: q('Nối với bài Oxide: CO₂ là oxide acid phản ứng với base Ca(OH)₂ tạo muối CaCO₃ và nước.', 'Links to Oxides: CO₂ is an acidic oxide reacting with base Ca(OH)₂ to make salt CaCO₃ and water.') }
        ]
      },
      practice: {
        questions: [
          mc('c8gb-p1', 'connect',
            q('Nối với bài Phản ứng hoá học: chất mới sinh ra chiếm chỗ nhiều hơn chất cũ nên ép nứt thứ bọc quanh nó. Chuyện nào cùng lí do đó?',
              'Link to Chemical reactions: a new substance takes up more space than the old one, cracking what surrounds it. Which case shares this reason?'),
            [
              [q('Li thuỷ tinh nguội bị nứt vỡ ngay khi rót nước sôi vô lòng li', 'A cold glass cracks at once when boiling water is poured into it'),
                q('Nước sôi làm thuỷ tinh giãn nở không đều là đổi vật lí hay có chất mới sinh ra?', 'Is uneven glass expansion from hot water a physical change, or did a new substance form?')],
              [q('Chốt sắt gắn trong bệ đá của bức tượng cổ bị rỉ làm đá quanh chốt nứt ra', 'An iron dowel set in an old statue’s stone base rusts and cracks it'),
                q('Giống sắt trong bê tông, chốt sắt rỉ tạo chất mới chiếm chỗ nhiều hơn sắt cũ nên ép nứt đá quanh nó.', 'Like steel in concrete, the rusting iron dowel forms a bulkier new substance that cracks the stone around it.'), true],
              [q('Chai thuỷ tinh đổ đầy nước để trong ngăn đá tủ lạnh bị nứt vỡ khi nước đông', 'A full water bottle in the freezer cracks when the water freezes solid'),
                q('Nước đông lại rồi tan ra thì có còn là nước không?', 'After water freezes and melts, is it still water?')],
              [q('Rễ cây lớn dần theo năm tháng làm đội nứt mảng gạch lát vỉa hè', 'Growing tree roots slowly push up and crack the sidewalk tiles above'),
                q('Rễ to ra nhờ cây lớn lên, hay nhờ một chất cũ hoá thành chất khác?', 'Do roots thicken because the plant grows, or because an old substance turns into another?')]
            ],
            q('Chốt sắt trong bệ đá bị rỉ là phản ứng hoá học tạo chất mới chiếm chỗ nhiều hơn sắt cũ nên ép nứt đá, giống hệt sắt rỉ làm nứt bê tông.',
              'An iron dowel rusting inside stone is a chemical reaction forming a bulkier new substance that cracks the stone, just like steel rusting in concrete.'),
            { svg: figP1, alt: q('Thanh sắt rỉ nở to gây vết nứt đỏ trong khối bê tông bên trái, khung dấu hỏi bên phải.', 'Swollen rusty steel causing red cracks in concrete on the left, beside a question mark box.') }),
          mc('c8gb-p2', 'find-error',
            q('Bạn Duy nói: “Trần bung thì trét kín vữa mới lên là xong, sắt hết gặp không khí nên hết rỉ.” Bạn Duy nhầm ở đâu?',
              'Duy says: “Just plaster fresh mortar over a burst ceiling so air stays out and the steel stops rusting.” Where is Duy wrong?'),
            [
              [q('Phải trét dày gấp đôi mới đủ, trét mỏng thì khí vẫn thấm qua tới sắt', 'The patch must be twice as thick, since gas still soaks through a thin one'),
                q('Trét dày hơn thì thanh sắt bên trong có khác gì lúc trước không?', 'If the patch is thicker, is the steel inside any different from before?')],
              [q('Vữa mới có pH thấp hơn bê tông cũ nên làm lớp màng che sắt mất mau hơn', 'Fresh mortar has a lower pH than old concrete, so the film is lost faster'),
                q('Vữa xi măng mới có nhiều Ca(OH)₂. Vậy pH của nó cao hay thấp?', 'Fresh cement mortar holds plenty of Ca(OH)₂. So is its pH high or low?')],
              [q('Sắt đã rỉ rồi thì cứ tự rỉ tiếp mãi, không cần hơi ẩm hay oxygen nữa', 'Once steel rusts it keeps rusting by itself, with no moisture or oxygen needed'),
                q('Muốn sắt rỉ thì cần những gì? Rỉ rồi thì còn cần mấy thứ đó không?', 'What does steel need to rust? Once rusty, does it still need those things?')],
              [q('Rỉ, muối và ẩm vẫn nằm bên trong nên sắt rỉ tiếp rồi bung lớp vữa mới', 'Rust, salt and moisture stay inside, so rusting goes on and the patch bursts'),
                q('Trét đè lên không bỏ được rỉ, muối và ẩm bên trong nên sắt rỉ tiếp; thợ chuyên môn phải đục bỏ phần hư, làm sạch rỉ rồi mới đắp lại.', 'Patching traps rust, salt and moisture so steel keeps rusting; pros must remove damaged concrete and clean rust before repair.'), true]
            ],
            q('Trét vữa mới đè lên vẫn giữ nguyên lớp rỉ, muối và hơi ẩm bên trong nên sắt rỉ tiếp và đẩy lớp vữa mới bung ra. Thợ chuyên môn phải đục bỏ phần hư, làm sạch rỉ rồi mới đắp lại.',
              'Plastering over damage traps rust, salt and moisture so steel keeps rusting and pushes the new patch off. Trained pros must chip away loose concrete and clean the rust before repairing.'),
            { svg: figP2, alt: q('Khối bê tông có thanh sắt rỉ dày bị phủ thêm một lớp vữa xám mới ở mặt dưới, bên phải là khung dấu hỏi.', 'Concrete block with thick rusty steel covered underneath by a fresh grey mortar layer, beside a question mark box.') }),
          mc('c8gb-p3', 'what-if',
            q('Giả sử lúc đổ sàn, một thanh sắt bị võng xuống, lớp bê tông bọc dưới nó chỉ còn 5 mm thay vì 25 mm như các thanh khác. Vài năm sau chuyện gì dễ xảy ra?',
              'Suppose during pouring, one steel bar sags so concrete cover under it is only 5 mm instead of 25 mm like the others. What is likely years later?'),
            [
              [q('Chỗ thanh sắt đó rỉ và bung trước, vì khí CO₂ và hơi ẩm thấm tới sớm hơn', 'That bar rusts and bursts first, since CO₂ and moisture reach it sooner'),
                q('Lớp bọc chỉ dày 5 mm ngắn hơn nhiều so với 25 mm nên khí CO₂, muối và hơi ẩm thấm tới thanh sắt đó sớm nhất.', 'A 5 mm cover is far thinner than 25 mm, so CO₂, salt and moisture reach that bar earliest.'), true],
              [q('Thanh sắt đó bền hơn các thanh khác vì gần mặt ngoài nên dễ khô ráo hơn nhiều', 'That bar lasts longer than the others because being near the edge dries it faster'),
                q('Ngoài trời có nắng mà cũng có mưa ẩm. Nằm gần mặt ngoài thì gặp những gì?', 'Outdoors has sun but also damp and rain. What does a bar near the surface meet?')],
              [q('Mọi thanh sắt trong sàn đều rỉ cùng một lúc vì cùng nằm trong một tấm sàn', 'Every steel bar in the slab rusts at the same time since all share one slab'),
                q('Từ mặt ngoài đi vô tới mỗi thanh sắt, quãng đường có bằng nhau không?', 'Is the distance from the surface to each steel bar the same?')],
              [q('Thanh sắt đó chỉ yếu đi vì bị cong, còn chuyện rỉ thì vẫn y như mấy thanh kia', 'That bar is only weaker from bending, while it rusts just like the other bars'),
                q('Cong xuống thì thanh sắt nằm gần mặt ngoài hơn hay xa hơn? Điều đó đổi gì?', 'After sagging, is the bar nearer to the surface or farther? What does that change?')]
            ],
            q('Lớp bê tông bọc dưới thanh sắt võng chỉ dày 5 mm thay vì 25 mm, nên khí CO₂ và hơi ẩm từ ngoài thấm tới sớm hơn nhiều, khiến chỗ đó rỉ và bung trước.',
              'With only 5 mm of concrete cover instead of 25 mm, CO₂ and moisture soak in to that sagging bar much sooner, so that spot rusts and bursts first.'),
            { svg: figP3, alt: q('Mặt cắt sàn bê tông có ba thanh sắt xanh đậm, thanh ở giữa võng thấp sát mép dưới hơn hai thanh bên cạnh, bên phải là khung dấu hỏi.', 'Concrete slab cross-section with three dark-blue steel bars, the middle bar sagging close to the bottom edge, beside a question mark box.') }),
          {
            id: 'c8gb-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một mảng bê tông hút hết 22 g khí CO₂ theo phản ứng CO₂ + Ca(OH)₂ → CaCO₃ + H₂O. Bao nhiêu gam Ca(OH)₂ đã bị dùng hết? Cho CO₂ = 44 g/mol, Ca(OH)₂ = 74 g/mol.',
              'Suppose a concrete patch absorbs 22 g of CO₂ by CO₂ + Ca(OH)₂ → CaCO₃ + H₂O. How many grams of Ca(OH)₂ are used up? Given CO₂ = 44 g/mol, Ca(OH)₂ = 74 g/mol.'),
            figure: { svg: figP4, alt: q('Hai ô dữ kiện giả sử: 22 g CO₂ và khối lượng mol 44 và 74, cùng ô dấu hỏi gam Ca(OH)₂.', 'Two supposed data tiles: 22 g CO₂ and molar masses 44 and 74, plus a question mark for grams of Ca(OH)₂.') },
            answer: 37, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 0.5, feedback: q('Con vừa tìm ra số mol. Đề hỏi đơn vị gì?', 'You found a number of moles. What unit does the question ask for?') },
              { value: 22, feedback: q('Một mol CO₂ và một mol Ca(OH)₂ có nặng bằng nhau không?', 'Do one mole of CO₂ and one mole of Ca(OH)₂ weigh the same?') },
              { value: 74, feedback: q('Đó là khối lượng của một mol. Ở đây có đủ một mol CO₂ không?', 'That is the mass of one mole. Is there a full mole of CO₂ here?') }
            ],
            wrongFeedback: q('Có bao nhiêu mol CO₂ bị hút? Phương trình cho biết cần mấy mol Ca(OH)₂?', 'How many moles of CO₂ were absorbed? How many moles of Ca(OH)₂ does the equation need?'),
            hint: q('Phương trình nói số mol của hai chất này so với nhau thế nào?', 'What does the equation say about the moles of these two substances?'),
            explain: q('Số mol CO₂ là 22 : 44 = 0,5 mol. Theo phương trình, số mol Ca(OH)₂ cũng là 0,5 mol, nên khối lượng là 0,5 × 74 = 37 g.',
              'Moles of CO₂: 22 / 44 = 0.5 mol. By the equation, moles of Ca(OH)₂ are also 0.5 mol, so mass is 0.5 × 74 = 37 g.')
          },
          {
            id: 'c8gb-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng sau theo đúng thứ tự từ khi khí CO₂ mới thấm vô cho tới lúc bê tông bị bung.',
              'Put these five stages in the right order from when CO₂ first soaks in until concrete bursts.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Khí CO₂ thấm vô lỗ nhỏ của bê tông', 'CO₂ gas soaks into tiny concrete pores') },
              { text: q('Ca(OH)₂ bị dùng hết dần, pH giảm', 'Ca(OH)₂ is used up and pH drops') },
              { text: q('Lớp màng che thanh sắt mất', 'The protective film on steel breaks down') },
              { text: q('Sắt rỉ, rỉ chiếm thêm chỗ', 'Steel rusts and rust takes up extra space') },
              { text: q('Bê tông nứt rồi bung', 'Concrete cracks and then bursts off') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Con đi từ thứ thấm bên ngoài vô lỗ bê tông cho tới biến đổi trên thanh sắt và mặt ngoài.', 'Follow from what enters from outside to changes on the steel and then the outer surface.'),
            explain: q('Khí CO₂ thấm vô lỗ nhỏ làm Ca(OH)₂ bị dùng hết dần nên pH giảm; lớp màng che sắt mất khiến sắt rỉ, nở thêm chỗ và đẩy bê tông nứt rồi bung.',
              'CO₂ soaks into pores, using up Ca(OH)₂ so pH drops; the protective film breaks, steel rusts and swells, pushing concrete to crack and burst.')
          },
          mc('c8gb-p6', 'real-world',
            q('Bảng ghi bốn loại bê tông giả sử (lớp bọc 15 tới 55 mm, nước thấm 8 tới 35 mm). Chủ thầu cần lớp bọc ít nhất 40 mm và nước thấm không quá 12 mm. Chọn loại nào?',
              'The table lists four supposed concrete mixes (cover 15 to 55 mm, water depth 8 to 35 mm). The builder needs at least 40 mm cover and at most 12 mm water depth. Which mix fits?'),
            [
              [q('Loại A, vì có lớp bọc 55 mm dày nhất trong bốn loại', 'Mix A, since 55 mm is the thickest cover of all four'),
                q('Loại A có lớp bọc 55 mm rất dày, nhưng độ sâu nước thấm 35 mm có vượt quá mức 12 mm không?', 'Mix A has a thick 55 mm cover, yet does 35 mm water depth exceed the 12 mm limit?')],
              [q('Loại B, vì độ sâu nước thấm chỉ 8 mm là thấp nhất bảng', 'Mix B, since 8 mm water depth is the lowest in the table'),
                q('Loại B chống thấm tốt (8 mm), nhưng lớp bọc 15 mm có đạt mức ít nhất 40 mm không?', 'Mix B resists water well (8 mm), yet does 15 mm cover reach the 40 mm minimum?')],
              [q('Loại C, vì lớp bọc 45 mm và nước thấm chỉ 10 mm', 'Mix C, with 45 mm cover and only 10 mm water depth'),
                q('Loại C đạt cả hai yêu cầu: lớp bọc 45 mm không dưới 40 mm và nước thấm 10 mm không quá 12 mm.', 'Mix C meets both rules: 45 mm cover is at least 40 mm, and 10 mm water depth stays within 12 mm.'), true],
              [q('Loại D, vì có lớp bọc 30 mm và nước thấm 28 mm vừa tầm', 'Mix D, with a 30 mm cover and 28 mm water depth'),
                q('Con so cả hai số của loại D với mốc ít nhất 40 mm và không quá 12 mm xem có đạt không?', 'Check both numbers for Mix D against at least 40 mm cover and at most 12 mm water depth.')]
            ],
            q('Loại A thấm nước tới 35 mm (quá 12 mm), loại B lớp bọc chỉ 15 mm (dưới 40 mm), loại D không đạt cả hai. Chỉ loại C có lớp bọc 45 mm và nước thấm 10 mm, đạt đủ yêu cầu.',
              'Mix A lets water soak 35 mm (over 12 mm), Mix B has only 15 mm cover (under 40 mm), and Mix D misses both. Only Mix C has 45 mm cover and 10 mm water depth, meeting both rules.'),
            { svg: figP6, alt: q('Bảng bốn loại bê tông giả sử: A 55 và 35 mm, B 15 và 8 mm, C 45 và 10 mm, D 30 và 28 mm.', 'Table of four supposed concrete mixes: A 55 and 35 mm, B 15 and 8 mm, C 45 and 10 mm, D 30 and 28 mm.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống về cột hành lang nứt, so hai loại sơn và mảng trần phồng. Các tình huống đều là giả sử.',
          'Three situations about a cracked hallway column, comparing two paints and a bulging ceiling. All are supposed.'),
        questions: [
          mc('c8gb-a1', 'real-world',
            q('Giả sử dãy 8 cột bê tông cùng tuổi ở hành lang trong nhà, chỉ một cột nứt và ố nâu nằm sát phòng tắm. Nghi điều gì và thợ kiểm thế nào?',
              'Suppose one of 8 same-age indoor hallway columns cracks with brown stains right beside a bathroom. What should pros suspect and test?'),
            [
              [q('Nghi cột đó chịu sức nặng lớn nhất nên thợ chỉ đo chiều rộng cột đó rồi so với 7 cột còn lại', 'Suspect extra load on that column, so pros simply measure its width against the other 7 columns'),
                q('Cột chịu nặng hơn thì có bị ố nâu vì vậy không?', 'Would carrying more weight leave a brown stain on a column?')],
              [q('Nghi nước phòng tắm thấm qua; thợ khoá nước 2 tuần, đo độ ẩm cột đó và cột kế bên mỗi ngày để so', 'Suspect bathroom water seeping in; shut it off 2 weeks and compare moisture with a neighbour'),
                q('Khoá nước phòng tắm 2 tuần và so độ ẩm với cột kế bên: nếu cột khô dần rồi mở nước lại ẩm là đúng.', 'Shutting off bathroom water for 2 weeks and tracking moisture beside a neighbour tests the leak cleanly.'), true],
              [q('Nghi gió ngoài trời thổi mạnh vô hành lang nên thợ đóng kín cửa hành lang suốt 2 tuần rồi quan sát', 'Suspect outdoor drafts down the hallway, so pros shut hallway doors for 2 weeks and watch'),
                q('Gió thổi vô hành lang thì chạm một cột hay cả dãy cột?', 'Does wind in the hallway touch one column or the whole row?')],
              [q('Nghi sơn tường hành lang đổi màu nên thợ cạo lớp sơn ngoài cột đó rồi quét sơn trắng lại ngay', 'Suspect hallway paint fading, so pros scrape paint off that column and repaint it white at once'),
                q('Nếu chỉ do sơn đổi màu thì cột có bị nứt không?', 'If only the paint faded, would the column crack?')]
            ],
            q('Chỉ cột sát phòng tắm nứt và ố nâu nên nghi nước từ phòng tắm thấm qua. Thợ khoá nước phòng tắm 2 tuần, đo độ ẩm cột đó và cột kế bên mỗi ngày: cột khô dần rồi mở nước lại ẩm lên là đúng.',
              'Only the column beside the bathroom cracked and stained, pointing to water seeping from the bathroom. Pros shut off bathroom water for 2 weeks and measure daily moisture against a nearby column.'),
            { svg: figA1, alt: q('Hàng cột bê tông trong nhà, riêng cột sát phòng tắm có vết nứt đỏ, bên phải là khung dấu hỏi.', 'Row of indoor concrete columns with red cracks on the one beside a bathroom, beside a question mark box.') }),
          mc('c8gb-a2', 'real-world',
            q('Giả sử hãng muốn biết sơn loại X hay loại Y giữ thanh sắt lâu rỉ hơn. Cách so sánh nào công bằng nhất?',
              'Suppose a maker wants to know whether paint X or paint Y keeps steel bars rust-free longer. Which comparison is fairest?'),
            [
              [q('Sơn X cho 10 khối để ngoài sân nắng và sơn Y cho 10 khối để sát biển rồi đo sau 1 năm', 'Coat 10 sunny yard blocks with X and 10 seaside blocks with Y, measuring after 1 year'),
                q('Đặt một loại ở sân nắng, loại kia sát biển thì kết quả do sơn hay do gió muối khác nhau?', 'Placing one batch in a yard and the other by the sea mixes paint type with salt air, right?')],
              [q('Chỉ sơn loại X cho 10 khối bê tông, phun nước muối suốt 1 năm rồi đập ra đo phần sắt rỉ', 'Only coat 10 concrete blocks with X, spray saltwater for 1 year and break open to measure rust'),
                q('Chỉ thử mỗi loại X mà không thử loại Y thì làm sao so biết loại nào giữ lâu rỉ hơn?', 'Testing only paint X without paint Y gives nothing to compare against, right?')],
              [q('Sơn X lớp dày cho 10 thanh sắt to và sơn Y lớp mỏng cho 10 thanh nhỏ trong cùng mẻ bê tông', 'Put thick paint X on 10 thick bars and thin paint Y on 10 thin bars in the same concrete batch'),
                q('Đổi cả độ dày lớp sơn lẫn cỡ thanh sắt thì sao biết khác biệt là nhờ loại sơn X hay Y?', 'Changing both coat thickness and bar size hides whether paint X or paint Y made the difference.')],
              [q('Thanh sắt giống nhau, sơn dày bằng nhau, cùng mẻ bê tông, cùng phun muối, mỗi loại 10 khối', 'Same steel, equal coat thickness, same mix and salt spray, 10 blocks each, then measure'),
                q('Giữ giống nhau thanh sắt, độ dày sơn, mẻ bê tông, cách phun muối và số khối giúp so X với Y công bằng.', 'Matching steel, coat thickness, concrete mix, salt spray and 10 blocks each compares X and Y fairly.'), true]
            ],
            q('Để so công bằng, phải giữ giống nhau thanh sắt, độ dày lớp sơn, mẻ bê tông, cách phun nước muối và thời gian, mỗi loại 10 khối rồi kĩ sư đo phần sắt bị rỉ.',
              'A fair test matches steel bars, paint thickness, concrete batch, salt spray and duration across 10 blocks each, then engineers measure how much steel rusted.'),
            { svg: figA2, alt: q('Hai khối bê tông có thanh sắt bên trong đánh dấu X và Y đặt cạnh nhau, bên phải là khung dấu hỏi.', 'Two concrete blocks with steel bars labelled X and Y side by side, beside a question mark box.') }),
          {
            id: 'c8gb-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ ngồi chơi ngay dưới mảng trần bị phồng, có bụi bê tông rớt xuống. Con nói gì và làm gì?',
              'A young child is playing right under a bulging ceiling spot with concrete dust falling. What do you say and do?'),
            figure: { svg: figA3, alt: q('Khung trung tính vẽ mảng trần bê tông phồng có vết nứt đỏ và hạt bụi rơi xuống nền, không có người bên dưới, kèm khung dấu hỏi.', 'Neutral frame of a bulging concrete ceiling with red cracks and falling dust, no person underneath, beside a question mark box.') },
            points: [
              q('Kêu em nhỏ rời khỏi chỗ dưới mảng trần phồng ngay lập tức.', 'Call the young child away from under the bulging ceiling right away.'),
              q('Nói rõ cho em biết mảng trần đó có thể rớt xuống rất nguy hiểm.', 'Explain clearly to the child that the ceiling chunk could fall.'),
              q('Báo người lớn rào chỗ đó và gọi thợ; không lấy cây chọc lên trần.', 'Tell an adult to rope off the spot and call pros; never poke it.')
            ],
            model: q('Em ơi ra chỗ khác chơi liền đi, mảng trần trên đầu đang phồng, có thể rớt xuống bất cứ lúc nào đó! Mình đi báo người lớn rào chỗ này lại rồi gọi thợ tới coi. Tụi mình đừng đứng dưới đó, cũng đừng lấy cây chọc lên trần nha.', 'Come and play somewhere else right now, the ceiling above you is bulging and could fall any time! I will tell an adult to block off this spot and call a builder. Let us not stand under it or poke it with a stick.'),
            explain: q('Câu trả lời tốt gồm đủ ý: gọi em nhỏ ra chỗ khác ngay, nói rõ mảng trần có thể rớt, báo người lớn rào chỗ đó và gọi thợ, không lấy cây chọc lên trần.', 'A good answer calls the child away at once, explains the ceiling may fall, tells an adult to block the area and call a builder, and never pokes the ceiling.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (làm trên bàn): lấy 3 cái kẹp giấy bằng sắt giống nhau và 3 cái đĩa nhỏ. Đĩa A để kẹp khô; đĩa B để kẹp trên khăn giấy thấm nước thường; đĩa C để kẹp trên khăn giấy thấm nước muối. Để xa tầm tay em nhỏ, không nếm. Theo dõi 4 ngày, mỗi ngày nhìn 1 lần, nhỏ thêm nước cho khăn B và C còn ẩm; kẻ bảng ngày và vết nâu; rửa tay sau khi làm; viết 2 câu: kẹp nào rỉ trước, và chuyện đó giống gì với nhà gần biển.',
          'At-home task (on a table): take 3 identical steel paperclips and 3 small dishes. Dish A holds a dry clip; dish B holds a clip on damp plain-water paper towel; dish C holds a clip on damp saltwater paper towel. Keep away from young children, never taste. Watch for 4 days, checking 1 time daily and adding water so towels B and C stay damp; table days and brown spots; wash hands after; write 2 sentences: which clip rusts first, and how that matches seaside houses.')
      },
      review: {
        cards: [
          { id: 'c8gb-r1', front: q('Vì sao sắt nằm trong bê tông mới lại gần như không rỉ?', 'Why does steel inside fresh concrete stay almost rust-free?'),
            back: q('Trong lỗ nhỏ của bê tông mới có base Ca(OH)₂ tạo pH cao (chừng 12 tới 13). Ở pH cao, mặt thanh sắt có lớp màng rất mỏng che chở nên sắt gần như không rỉ.', 'Tiny pores in fresh concrete hold the base Ca(OH)₂ at high pH (around 12 to 13). High pH forms a thin protective film on steel so it stays almost rust-free.') },
          { id: 'c8gb-r2', front: q('Hai lí do nào làm hỏng lớp màng che thanh sắt trong bê tông gần biển?', 'What two causes break the protective film on steel in seaside concrete?'),
            back: q('Khí CO₂ thấm vô phản ứng với Ca(OH)₂ (CO₂ + Ca(OH)₂ → CaCO₃ + H₂O) làm pH giảm xuống còn chừng 9; đồng thời muối biển thấm vô làm hư lớp màng mau hơn nữa.', 'CO₂ soaks in and reacts with Ca(OH)₂ (CO₂ + Ca(OH)₂ → CaCO₃ + H₂O) dropping pH near 9; sea salt also soaks in and damages the film even faster.') },
          { id: 'c8gb-r3', front: q('Vì sao sắt rỉ lại làm lớp bê tông bọc ngoài nứt rồi bung ra?', 'Why does rusting steel make the concrete around it crack and burst?'),
            back: q('Khi mất lớp màng, hơi nước và oxygen làm sắt rỉ. Rỉ là chất mới, xốp, chiếm chỗ gấp chừng 2 tới 6 lần phần sắt đã mất nên ép từ trong ra làm bê tông nứt rồi bung.', 'Once the film breaks, moisture and oxygen rust the steel. Crumbly rust takes up about 2 to 6 times more room than the lost steel, pushing concrete to crack and burst.') },
          { id: 'c8gb-r4', front: q('Số mol và khối lượng Ca(OH)₂ bị dùng hết khi CO₂ thấm vô được tính theo phương trình nào?', 'Which equation links moles and mass of Ca(OH)₂ used up when CO₂ soaks in?'),
            back: q('Theo CO₂ + Ca(OH)₂ → CaCO₃ + H₂O, 1 mol CO₂ dùng hết 1 mol Ca(OH)₂. Tìm số mol CO₂ bằng khối lượng chia 44 g/mol rồi nhân 74 g/mol để ra khối lượng Ca(OH)₂.', 'By CO₂ + Ca(OH)₂ → CaCO₃ + H₂O, 1 mol CO₂ uses 1 mol Ca(OH)₂. Divide CO₂ mass by 44 g/mol for moles, then multiply by 74 g/mol for Ca(OH)₂ mass.') },
          { id: 'c8gb-r5', front: q('Cần nhớ quy tắc an toàn nào khi thấy mảng trần bê tông bị bung?', 'What safety rule should you remember when you see a burst concrete ceiling?'),
            back: q('Không đứng dưới, không chọc chỗ trần bung; báo người lớn. Có người bị đè: đừng chui vô, la to, gọi 114, 115 hoặc 113.', 'Do not stand under or poke a burst ceiling; tell an adult. If someone is trapped: do not crawl in, shout, call 114, 115 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
