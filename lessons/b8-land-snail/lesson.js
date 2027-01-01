/* Lesson: b8-land-snail — Ốc sên mùa khô: sao biến mất mà mưa xuống lại ra đầy vườn? /
 * Land snails: where do they go in the dry season?:
 * Thân ốc sên mềm và ướt nên gặp không khí khô sẽ mất nước rất mau. Khi trời khô, nhiều con bò tới
 * chỗ khuất như kẽ đất, gốc cây, chân tường rồi rút hết thân vô vỏ; chất nhầy ở miệng vỏ khô thành
 * một lớp màng mỏng bịt kín miệng vỏ nên nước thoát ra chậm hẳn. Ốc nằm yên, không ăn, sống chậm
 * lại (ngủ hè). Khi mưa xuống, không khí và đất ẩm lại thì ốc bò ra kiếm ăn. Độ ẩm là nhân tố vô
 * sinh; mỗi loài có giới hạn sinh thái về độ ẩm riêng, ra ngoài khoảng đó thì hoạt động yếu đi.
 * Số thật có nguồn: loài ốc sên lớn hay gặp ở vườn bắt đầu ngủ hè khi độ ẩm không khí dưới chừng
 * 50%; có con ngủ hè lâu tới 10 tháng. Bài mở rộng phần Sinh vật và môi trường (KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-eb-why: b8eb-c1 b8eb-p1 b8eb-p2 b8eb-p3 b8eb-a1
 * - b8-eb-act: b8eb-c2 b8eb-p4 b8eb-p5 b8eb-p6 b8eb-a2 b8eb-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Meyer và Cowie, 2025, Pacific Science, doi.org/10.2984/79.1.1 [trích]: ốc sên châu Phi ngủ hè
 *   khi độ ẩm không khí dưới chừng 50%; tạo 1 tới 12 lớp màng bịt vỏ, giảm mất nước; ngủ hè có thể
 *   kéo dài tới 10 tháng, thường hết khi mưa trong tháng vượt 50 mm; ốc nhỏ dễ chết hơn khi ngủ lâu.
 * - Đại học Florida, ask.ifas.ufl.edu/publication/IN904/pdf [trích]: loài này chủ yếu hoạt động
 *   ban đêm và lúc ẩm; trời khô thì nằm yên, không ăn, có thể tạo lớp màng che miệng vỏ; trú trong
 *   đất ẩm, trên cây hay tường.
 * - Sổ tay ốc cạn Ấn Độ, zsi.gov.in/public/PDFVolumes/hpg/021/index.pdf [trích]: lớp màng vẫn cho
 *   khí trao đổi qua lại; ngủ hè thường 2 tới 6 tháng.
 * - AN TOÀN: CDC, cdc.gov/angiostrongylus/about/index.html [trích]: ốc sên có thể mang giun; không
 *   ăn ốc sống hay nấu chưa chín; chạm vô ốc thì phải rửa tay; dấu hiệu gồm nhức đầu, cứng cổ, cần
 *   đi khám. Nhức đầu dữ kèm cứng cổ là dấu hiệu phải gọi cấp cứu (https://www.nhs.uk/conditions/meningitis/).
 * - Nhật Ký Côn Trùng, https://www.youtube.com/watch?v=ychkTH0XlS0 [đọc trọn lời thoại, tiếng Việt]:
 *   vòng đời ốc sên, có đoạn nói ngủ hè và lớp nhầy bịt miệng vỏ.
 * - NATURE ARCHIVE DOCS, https://www.youtube.com/watch?v=HiFbgKBg1s4 [đọc gần trọn lời thoại, tiếng
 *   Anh]: trời hạn thì ốc tìm chỗ râm, rút vô vỏ, bịt màng nhầy; mưa xuống thì bò ra lại.
 *
 * Quy ước số liệu: mảnh vườn phun nước ở b8eb-c1, 20 hộp thử ở b8eb-c2, trận mưa trái mùa ở b8eb-p3,
 * khảo sát 60 con ở b8eb-p4 (15 vỏ rỗng, 75%), bảng bốn chỗ trú A–D ở b8eb-p6 (độ ẩm 38 tới 82%,
 * nắng 0 tới 6 giờ), 10 ô lưới ở b8eb-a1, 20 ô phủ lá ở b8eb-a2 và góc vườn mẫu 20 con ở trò 1 đều
 * là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-land-snail/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, oval = D.oval, poly = D.poly,
    snailIcon = D.snailIcon, soilStrip = D.soilStrip, dryLeaf = D.dryLeaf,
    sunIcon = D.sunIcon, rainDrops = D.rainDrops;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', SLATE = '#64748b',
    SKY = '#e0f2fe', SHELL = '#92400e', SHELL_DARK = '#78350f';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|giờ|ngày|tuần|tháng|con|câu|ô|lớp|hộp|ly|muỗng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|h|hours?|days?|weeks?|months?|snails?|cases?|plots?|layers?|boxes?|cups?|teaspoons?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: dry March garden empty vs rainy May wall full of snails -> ? ---------- */
  var figHook = card(
    rect(16, 20, 168, 144, '#fef9c3', LINE, 2, 10) +
    sunIcon(148, 48, 14) +
    soilStrip(18, 128, 164, 34, true) +
    dryLeaf(56, 124, 0.9) + dryLeaf(118, 126, 0.85) +
    go(190, 92, 224, 92, SURF, 5) +
    rect(232, 20, 152, 144, '#dbeafe', LINE, 2, 10) +
    rainDrops(240, 28, 136, 62, 4) +
    rect(234, 86, 36, 44, '#e2e8f0', SLATE, 1.6, 2) +
    soilStrip(234, 128, 148, 34, false) +
    snailIcon(290, 118, 0.78) +
    snailIcon(344, 118, 0.78, { flip: true }) +
    lab(100, 202, 'khô: trống', 'dry: empty', AMBER) +
    lab(304, 202, 'mưa: đâu ra?', 'rain: how?', BLUE),
    238
  );

  /* ---------- learning part 1: soft body loses water, hides in shade, mucus seal, rain wakes snails ---------- */
  var figSoftBody = card(
    rect(16, 22, 168, 144, SKY, LINE, 2, 10) +
    soilStrip(18, 130, 164, 34, false) +
    snailIcon(100, 110, 1.5) +
    path('M200,16 V170', '#cbd5e1', 2) +
    rect(216, 22, 168, 144, '#fef9c3', LINE, 2, 10) +
    sunIcon(348, 48, 14) +
    soilStrip(218, 130, 164, 34, true) +
    snailIcon(296, 112, 1.35) +
    path('M286,90 Q282,76 286,64 M308,88 Q304,74 308,62', SURF, 2.2, ' stroke-linecap="round"') +
    lab(100, 208, 'thân mềm, ướt', 'soft, moist body', BLUE) +
    lab(300, 208, 'khô: mất nước', 'dry: loses water', RED),
    248
  );

  var figHideSeal = card(
    rect(16, 22, 168, 144, '#f8fafc', LINE, 2, 10) +
    rect(18, 24, 38, 108, '#e2e8f0', SLATE, 1.6, 2) +
    soilStrip(18, 128, 164, 36, true) +
    dryLeaf(98, 124, 1.0) +
    snailIcon(86, 114, 1.15, { resting: true }) +
    path('M200,16 V170', '#cbd5e1', 2) +
    rect(216, 22, 168, 144, '#ffffff', LINE, 2, 10) +
    snailIcon(298, 96, 2.1, { resting: true }) +
    go(352, 96, 322, 96, BLUE, 4) +
    lab(100, 208, 'trốn chỗ râm', 'hides in shade', SHELL) +
    lab(300, 208, 'màng bịt vỏ', 'shell seal', BLUE),
    248
  );

  var figWakeRain = card(
    rect(16, 22, 168, 144, '#fef9c3', LINE, 2, 10) +
    soilStrip(18, 128, 164, 36, true) +
    snailIcon(100, 110, 1.4, { resting: true }) +
    path('M200,16 V170', '#cbd5e1', 2) +
    rect(216, 22, 168, 144, '#dbeafe', LINE, 2, 10) +
    rainDrops(228, 30, 144, 62, 4) +
    soilStrip(218, 128, 164, 36, false) +
    snailIcon(276, 112, 1.05) +
    snailIcon(338, 112, 1.05, { flip: true }) +
    lab(100, 208, 'ngủ hè: yên', 'dry rest', AMBER) +
    lab(300, 208, 'mưa: bò ra', 'rain: out', GREEN),
    248
  );

  /* ---------- figRealNum (EXACT required geometry: box1 y=62 h=58 ty=86, box2 y=132 h=58 ty=154, h=208) ---------- */
  var figRealNum = card(
    lab(200, 32, 'Số thật có nguồn', 'Sourced real numbers', BLUE) +
    rect(18, 62, 364, 58, '#e0f2fe', SURF, 2, 10) +
    lab(200, 86, 'dưới 50% ẩm: ngủ hè', 'under 50%: starts rest', BLUE) +
    rect(18, 132, 364, 58, '#fef3c7', AMBER, 2, 10) +
    lab(200, 154, 'ngủ hè lâu tới 10 tháng', 'rest up to 10 months', SHELL),
    208
  );

  /* ---------- learning part 2: humidity range & abiotic vs biotic factors ---------- */
  var figRange = card(
    rect(16, 22, 168, 144, '#fee2e2', RED, 2, 10) +
    soilStrip(18, 128, 164, 36, true) +
    snailIcon(100, 110, 1.35, { resting: true }) +
    path('M200,16 V170', '#cbd5e1', 2) +
    rect(216, 22, 168, 144, '#dcfce7', GREEN, 2, 10) +
    soilStrip(218, 128, 164, 36, false) +
    snailIcon(276, 112, 1.0) +
    snailIcon(338, 112, 1.0, { flip: true }) +
    lab(100, 208, 'quá khô: ngủ', 'too dry: rest', RED) +
    lab(300, 208, 'đủ ẩm: bò ra', 'damp: active', GREEN),
    248
  );

  var figFactors = card(
    rect(16, 22, 168, 144, SKY, LINE, 2, 10) +
    sunIcon(64, 58, 14) +
    rainDrops(108, 36, 66, 64, 3) +
    soilStrip(18, 128, 164, 36, false) +
    path('M200,16 V170', '#cbd5e1', 2) +
    rect(216, 22, 168, 144, '#f0fdf4', LINE, 2, 10) +
    soilStrip(218, 128, 164, 36, false) +
    snailIcon(270, 114, 0.95) +
    oval(338, 86, 18, 11, SHELL_DARK, LINE, 1.4) +
    dot(320, 78, 8, SHELL_DARK, LINE) +
    poly('312,78 302,81 312,84', AMBER, LINE, 1.2) +
    lab(100, 208, 'vô sinh: nắng', 'abiotic: sun', BLUE) +
    lab(300, 208, 'chim ăn ốc', 'bird eats', GREEN),
    248
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 18, 168, 108, '#fef9c3', LINE, 2, 10) +
    soilStrip(18, 92, 164, 32, true) +
    snailIcon(100, 78, 1.15, { resting: true }) +
    rect(216, 18, 168, 108, '#dbeafe', LINE, 2, 10) +
    rainDrops(228, 26, 144, 48, 4) +
    soilStrip(218, 92, 164, 32, false) +
    snailIcon(276, 80, 0.9) + snailIcon(334, 80, 0.9, { flip: true }) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'khô: bịt màng', 'dry: seals', AMBER) +
    lab(300, 168, 'ẩm: bò ra', 'damp: active', BLUE) +
    lab(100, 228, 'ẩm: vô sinh', 'humidity', GREEN) +
    lab(300, 228, 'không bắt ốc', 'do not touch', RED),
    274
  );

  /* ---------- question figures (STRICTLY NEUTRAL, NO answers shown, 1 '?' at end of label!) ---------- */
  var figC1 = card(
    rect(16, 22, 214, 144, SKY, LINE, 2, 10) +
    rainDrops(24, 34, 86, 56, 3) +
    soilStrip(18, 128, 100, 36, false) +
    snailIcon(54, 116, 0.72) + snailIcon(92, 116, 0.72, { flip: true }) +
    path('M120,26 V162', SLATE, 1.8, ' stroke-dasharray="4 3"') +
    rect(122, 24, 106, 104, '#fef9c3', null, 0, 4) +
    soilStrip(122, 128, 106, 36, true) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'vì sao vườn tưới có ốc?', 'why snails in watered bed?', BLUE),
    248
  );

  var figC2 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    rect(28, 46, 84, 92, '#f8fafc', SLATE, 2, 8) +
    same(70, 82, '1', BLUE, 26) +
    snailIcon(70, 118, 0.72, { resting: true }) +
    rect(130, 46, 84, 92, '#f8fafc', SLATE, 2, 8) +
    same(172, 82, '2', BLUE, 26) +
    snailIcon(172, 118, 0.72, { resting: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'thử cách nào chắc nhất?', 'which test is clearest?', BLUE),
    248
  );

  var figP1 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    rect(28, 42, 84, 104, '#fef9c3', AMBER, 2, 8) +
    snailIcon(70, 104, 0.8, { resting: true }) +
    soilStrip(34, 116, 72, 24, true) +
    rect(130, 42, 84, 104, '#dbeafe', BLUE, 2, 8) +
    snailIcon(172, 104, 0.8) +
    soilStrip(136, 116, 72, 24, false) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'chuyện nào cùng kiểu đó?', 'which one works alike?', BLUE),
    248
  );

  var figP2 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    snailIcon(74, 86, 1.05, { resting: true }) +
    rect(44, 116, 60, 14, SLATE, LINE, 1.5, 4) +
    go(112, 88, 138, 88, SURF, 4) +
    snailIcon(174, 86, 1.05, { resting: true }) +
    rect(144, 116, 60, 14, SLATE, LINE, 1.5, 4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'cân hai lúc có bằng nhau?', 'is the mass unchanged?', RED),
    248
  );

  var figP3 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    rect(24, 34, 88, 120, '#dbeafe', BLUE, 1.8, 8) +
    rainDrops(32, 42, 72, 46, 3) +
    snailIcon(68, 126, 0.85) +
    rect(130, 34, 90, 120, '#fef9c3', AMBER, 1.8, 8) +
    sunIcon(175, 66, 15) +
    soilStrip(136, 126, 78, 22, true) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'mưa một trận rồi nắng gắt?', 'one rain then harsh sun?', RED),
    248
  );

  var figP4 = card(
    rect(12, 22, 182, 74, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(103, 52, '60 con ốc', '60 found', BLUE) +
    rect(206, 22, 182, 74, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(297, 52, '15 vỏ rỗng', '15 empty', SHELL) +
    rect(144, 114, 112, 56, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 152, '? %', RED, 28) +
    lab(200, 208, 'bao nhiêu % còn sống?', 'what % are still alive?', RED),
    248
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
      ['A', '82', '6'],
      ['B', '38', '0'],
      ['C', '74', '1'],
      ['D', '45', '4']
    ];
    var s = lab(56, 28, 'Chỗ', 'Spot', INK) +
      lab(188, 28, 'Ẩm (%)', 'Hum (%)', BLUE) +
      lab(324, 28, 'Nắng (g)', 'Sun (h)', AMBER) +
      path('M8,62 H392', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 60 * i;
      s += rect(8, y0, 384, 54, '#ffffff', '#cbd5e1', 1.4, 6, ' class="trow"') +
        same(56, y0 + 35, r[0], INK) +
        same(188, y0 + 35, r[1], BLUE) +
        same(324, y0 + 35, r[2], AMBER);
    });
    return card(s + lab(200, 338, 'chỗ nào hợp với ốc?', 'which spot fits snails?', BLUE), 376);
  })();

  var figA1 = card(
    rect(16, 22, 214, 144, '#f0fdf4', LINE, 2, 10) +
    soilStrip(18, 126, 210, 38, false) +
    oval(118, 114, 34, 22, '#94a3b8', LINE, 2) +
    poly('56,124 70,116 74,128', SHELL, SHELL_DARK, 1.4) +
    poly('162,126 176,114 182,128', SHELL, SHELL_DARK, 1.4) +
    poly('84,132 96,124 98,136', SHELL, SHELL_DARK, 1.4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'nghi gì và kiểm sao?', 'suspect what and how?', BLUE),
    248
  );

  var figA2 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    soilStrip(26, 98, 86, 46, false) +
    dryLeaf(48, 94, 0.95) + dryLeaf(72, 92, 0.95) + dryLeaf(94, 96, 0.95) +
    dryLeaf(60, 104, 0.9) + dryLeaf(86, 106, 0.9) +
    soilStrip(132, 98, 86, 46, true) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'so sao cho công bằng?', 'how to test fairly?', BLUE),
    248
  );

  var figA3 = card(
    rect(16, 22, 214, 144, '#f8fafc', LINE, 2, 10) +
    rect(26, 32, 194, 124, '#e2e8f0', SLATE, 1.8, 6) +
    path('M26,74 H220 M26,114 H220 M90,32 V74 M156,74 V114 M90,114 V156', '#cbd5e1', 1.5) +
    snailIcon(122, 94, 1.65, { resting: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'gỡ ốc hay để yên?', 'pry it off or leave it?', BLUE),
    248
  );

  var altSoftBody = q('Bên trái là ốc sên thân vàng nhạt mềm ướt trên đất ẩm; bên phải là nắng làm nước bốc hơi khỏi thân ốc.',
    'Left: a land snail with a soft pale-yellow moist body on damp soil; right: sun drawing water from its body.');
  var altHideSeal = q('Bên trái là ốc sên chui chỗ khuất bên chân tường và lá khô; bên phải là vỏ ốc có nét trắng đục bịt ngang miệng vỏ.',
    'Left: a resting snail tucked by a wall and dry leaves; right: a close-up of the white seal across the shell mouth.');
  var altWakeRain = q('Bên trái là ốc sên nằm yên trong vỏ trên đất khô nứt; bên phải là mưa xanh rơi xuống và hai con ốc bò ra kiếm ăn.',
    'Left: a snail resting inside its sealed shell on cracked soil; right: blue rain falling as two snails crawl out.');
  var altRange = q('Hai khung so sánh giới hạn độ ẩm: khung đỏ quá khô ốc nằm yên trong vỏ, khung xanh đủ ẩm hai con ốc bò ra.',
    'Two frames comparing moisture range: red too-dry frame with a resting snail, green damp frame with two crawling snails.');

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
    id: 'b8-land-snail',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Sinh vật và môi trường: mùa khô ốc sên biến mất, mưa xuống lại ra đầy vườn. Chúng trốn đâu?',
      'Extension on Organisms and environment: dry gardens look empty of snails, yet rain brings them out. Where did they hide?'),
    terms: [
      q('nhân tố sinh thái', 'ecological factor'),
      q('nhân tố vô sinh', 'abiotic factor'),
      q('nhân tố hữu sinh', 'biotic factor'),
      q('độ ẩm', 'humidity'),
      q('giới hạn sinh thái', 'ecological range'),
      q('quần thể', 'population'),
      q('môi trường sống', 'habitat'),
      q('vật ăn thịt', 'predator')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Nhật Ký Côn Trùng', verified: '2027-01-01', title: q('Vòng đời ốc sên, có đoạn ngủ hè trong vỏ', 'The life cycle of a snail, with its dry-season rest (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=ychkTH0XlS0' },
      { kind: 'video', lang: 'en', source: 'NATURE ARCHIVE DOCS', verified: '2027-01-01', title: q('Vì sao trời hạn thì ốc sên biến mất? (tiếng Anh)', 'Why snails disappear during drought'), url: 'https://www.youtube.com/watch?v=HiFbgKBg1s4' }
    ],
    steps: {
      hook: {
        scenario: q('Tháng ba ở Tây Ninh, vườn nhà ngoại khô rang, con tìm hoài không thấy con ốc sên nào. Đầu tháng năm, sau trận mưa lớn đầu mùa, sáng ra con thấy ốc sên bò khắp chân tường, con nào con nấy to bằng trái chanh.',
          'In March in Tay Ninh, Grandma’s garden is bone dry and you spot no land snails at all. In early May, after the first heavy rain, morning brings lemon-sized snails crawling along every wall base.'),
        prompt: q('Theo con, suốt mấy tháng mùa khô đó, đám ốc sên to bằng trái chanh ấy đã ở đâu?',
          'Where do you think those lemon-sized land snails were during the dry months?'),
        figure: { svg: figHook, alt: q('Bên trái là mảnh vườn mùa khô nứt nẻ trống không dưới nắng; mũi tên chỉ sang bên phải là chân tường sau mưa có hai con ốc sên bò ra.',
          'Left: an empty cracked dry garden under the sun; an arrow points right to a rainy wall base with two crawling snails.') },
        options: [
          { text: q('Ốc kéo nhau sang chỗ khác có nước, tới mùa mưa mới bò về vườn', 'They all moved somewhere with water and crawled back when rains came') },
          { text: q('Nhiều con trốn chỗ khuất, rút vô vỏ nằm yên chờ trời ẩm lại', 'Many hid in shade, pulled inside their shells and waited for rain') },
          { text: q('Ốc mùa khô chết sạch, tới đầu mùa mưa ốc mới tự lớn kịp bằng trái chanh', 'All dry-season snails died and new ones grew lemon-sized overnight') }
        ],
        answer: 1,
        reveal: q('Ốc bò rất chậm nên khó đi xa rồi về kịp, và ốc non cũng không thể lớn bằng trái chanh chỉ sau một đêm. Thực ra nhiều con vẫn ở ngay quanh vườn, nằm yên trong vỏ tại chỗ khuất. Nhờ cách nào mà thân ốc không bị khô kiệt?', 'Snails are too slow to travel far and return in time, and babies cannot grow lemon-sized overnight. Many stayed right around the garden, resting inside their shells in shaded spots. How did their moist bodies avoid drying out?')
      },
      explore: {
        intro: q('Góc vườn mẫu và các tình huống ở trò 1 đều là giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The model garden corner and cases in game 1 are supposed models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'b8-land-snail/lab',
        tasks: [
          { id: 'b8eb-t1', auto: true, text: q('Mở Tối nay ốc ra nhiều hay ít? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More or fewer snails tonight? Get 4 cases right on the first guess.') },
          { id: 'b8eb-t2', auto: true, text: q('Mở Cái gì tác động lên ốc? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What acts on the snails? Get 4 cases right on the first guess.') },
          { id: 'b8eb-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những thay đổi nào làm ốc bò ra nhiều hơn, ít hơn hay gần như vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes bring out more snails, fewer, or about the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Ốc sên làm gì để sống qua mùa khô?', 'How do land snails survive the dry season?'),
            items: [
              { svg: figSoftBody, alt: altSoftBody,
                text: q('Thân ốc sên mềm và ướt, nên gặp không khí khô thì mất nước rất mau.', 'A land snail has a soft, moist body, so dry air drains its water quickly.') },
              { svg: figHideSeal, alt: altHideSeal,
                text: q('Khi trời khô, nhiều con bò tới kẽ đất, gốc cây hay chân tường rồi rút hết thân vô vỏ.', 'When the air dries, many crawl into soil cracks, tree bases or walls and pull into their shells.') },
              { svg: figHideSeal, alt: altHideSeal,
                text: q('Chất nhầy ở miệng vỏ khô lại thành lớp màng mỏng bịt kín, làm nước thoát ra chậm hẳn.', 'Mucus across the shell mouth dries into a thin seal that sharply slows water loss.') },
              { svg: figWakeRain, alt: altWakeRain,
                text: q('Ốc nằm yên, không ăn, sống chậm lại gọi là ngủ hè; mưa xuống ẩm lại thì ốc bò ra kiếm ăn.', 'Resting still without eating is dry-season rest; when rain returns moisture, snails crawl out to feed.') }
            ]
          },
          { type: 'figure', svg: figRealNum, alt: q('Khung số thật có nguồn: độ ẩm không khí dưới 50% thì ốc bắt đầu ngủ hè; có con ngủ hè lâu tới 10 tháng.', 'Sourced real numbers: below 50% air humidity snails begin dry-season rest; some rest up to 10 months.') },
          { type: 'callout', kind: 'myth', text: q('Mùa khô không thấy ốc là ốc chết hết? Không: nhiều con đang nằm yên trong vỏ ở chỗ khuất quanh vườn.', 'No snails seen in the dry season means they all died? No: many are resting quietly inside their shells in shaded spots.') },
          {
            type: 'check',
            question: mc('b8eb-c1', 'explain',
              q('Giả sử giữa mùa khô, vườn rau phun nước mỗi chiều thì tối nào cũng có ốc bò ra, còn vườn sát bên không tưới thì không thấy con nào. Vì sao?',
                'Suppose in mid-dry season a vegetable bed is watered each afternoon and snails appear nightly, while an unwatered plot beside it shows none. Why?'),
              [
                [q('Nước phun làm đất ấm lên nhiều hơn mảnh vườn bên cạnh', 'Sprayed water warms the soil more than the plot beside it'),
                  q('Nước mát phun lên đất thì đất nóng lên hay nguội đi?', 'When cool water is sprayed on soil, does the soil warm up or cool down?')],
                [q('Đất và không khí sát mặt đất ẩm lên, hợp với thân ốc', 'Soil and air grow damp, suiting soft snail bodies'),
                  q('Đất và không khí sát mặt đất ẩm lên giúp thân mềm của ốc đỡ mất nước nên chúng bò ra kiếm ăn.', 'Moist soil and air cut water loss from soft snail bodies, so they crawl out to feed.'), true],
                [q('Dòng nước phun cuốn ốc từ vườn xa trôi dồn vô luống rau', 'The garden spray washes snails in from far away'),
                  q('Vòi phun tưới rau nhẹ có cuốn nổi nhiều con ốc to bằng trái chanh từ vườn xa tới mỗi tối không?', 'Can a gentle garden spray wash lemon-sized snails from far away every single evening?')],
                [q('Tiếng nước phun rơi lên lá làm ốc giật mình dậy', 'The sound of water on leaves startles snails awake'),
                  q('Nếu mở loa phát tiếng nước mà không tưới, con nghĩ ốc có ra không?', 'If a speaker played water sounds with no watering, would snails come out?')]
              ],
              q('Ốc sên cần môi trường ẩm để thân mềm khỏi mất nước. Mảnh vườn phun nước mỗi chiều có đất và không khí sát đất ẩm hơn hẳn vườn khô sát bên, nên tối nào ốc cũng bò ra.',
                'Land snails need damp air and soil so their soft bodies do not dry out. Daily watering keeps the vegetable bed far damper than the dry plot beside it, bringing snails out each night.'),
              { svg: figC1, alt: q('Bên trái là luống rau được phun nước có hai con ốc bò ra, bên phải là mảnh đất khô không có ốc, kèm khung dấu hỏi.', 'Left: a watered bed with two snails out; right: a dry plot with none, beside a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Độ ẩm và các nhân tố quanh quần thể ốc', 'Humidity and factors around a snail population'),
            items: [
              { svg: figRange, alt: altRange,
                text: q('**Độ ẩm** là **nhân tố vô sinh**; mỗi loài có **giới hạn sinh thái** về độ ẩm riêng.', '**Humidity** is an **abiotic factor**; each species has its own **ecological range** for moisture.') },
              { svg: figRange, alt: altRange,
                text: q('Ra ngoài khoảng độ ẩm thích hợp thì hoạt động của **quần thể** ốc yếu đi rõ rệt.', 'Outside that suitable humidity range, activity in the snail **population** drops sharply.') },
              { svg: figFactors, alt: q('Bên trái là nắng và mưa đại diện nhân tố vô sinh; bên phải là chim ăn ốc đại diện nhân tố hữu sinh.', 'Left: sun and rain showing abiotic factors; right: a bird predator showing a biotic factor.'),
                text: q('Trong **môi trường sống**, ốc chịu cả nắng, gió (**vô sinh**) lẫn **vật ăn thịt** (**hữu sinh**).', 'In its **habitat**, a snail faces sun and wind (**abiotic**) alongside **predators** (**biotic**).') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Ốc có vỏ cứng nên không sợ khô? Không: miệng vỏ hở thì nước trong thân mềm vẫn thoát ra ngoài rất mau.', 'A hard shell keeps snails safe from drying? No: while the mouth stays open, water still escapes the soft body fast.') },
          {
            type: 'check',
            question: mc('b8eb-c2', 'real-world',
              q('Giả sử nhóm nghiên cứu muốn biết ốc bò ra là do ẩm hay do trời mát sau mưa. Cách làm nào chắc nhất?',
                'Suppose researchers want to know if snails come out due to moisture or cool air after rain. Which test is clearest?'),
              [
                [q('20 hộp cùng nhiệt độ: 10 phun sương, 10 khô, mỗi hộp 5 ốc, đếm sau 1 ngày', '20 boxes at one temperature: 10 misted, 10 dry, 5 snails each, count after 1 day'),
                  q('Giữ cùng một nhiệt độ và chỉ đổi độ ẩm giúp tách riêng tác động của độ ẩm khỏi trời mát.', 'Holding temperature equal while changing only moisture separates humidity from coolness.'), true],
                [q('10 hộp vừa ẩm vừa mát, 10 hộp vừa khô vừa nóng, mỗi hộp 5 ốc, đếm sau 1 ngày', '10 cool damp boxes and 10 hot dry boxes with 5 snails each, then count after 1 day'),
                  q('Nếu đổi cùng lúc cả độ ẩm lẫn nhiệt độ, làm sao tách biết ốc bò ra vì ẩm hay vì mát?', 'If both moisture and temperature change together, how can you tell which one woke the snails?')],
                [q('Chỉ phun sương 10 hộp ốc đang ngủ trong phòng mát rồi đếm số con bò ra sau 1 ngày', 'Only mist 10 boxes of resting snails in a cool room and count active ones after 1 day'),
                  q('Không có nhóm hộp để khô để so sánh thì sao biết ốc không tự bò ra ngay cả khi hộp khô?', 'Without dry control boxes to compare, how do you know snails would not wake even in dry boxes?')],
                [q('Hỏi vài người làm vườn quanh xóm xem họ hay thấy ốc sên bò ra vô hôm nào', 'Ask local gardeners which days they usually spot snails crawling out'),
                  q('Hỏi lại kinh nghiệm có tách riêng được ảnh hưởng của độ ẩm và nhiệt độ sau cơn mưa không?', 'Can asking gardeners separate the effect of humidity from cooler air after rain?')]
              ],
              q('Muốn tách riêng độ ẩm khỏi nhiệt độ, phải giữ cùng một nhiệt độ cho cả 20 hộp, chỉ đổi độ ẩm giữa 10 hộp phun sương và 10 hộp để khô, mỗi hộp cùng 5 con ốc rồi đếm sau 1 ngày.',
                'To separate moisture from temperature, keep all 20 boxes at one temperature and vary only humidity between 10 misted and 10 dry boxes with 5 snails each, then count after 1 day.'),
              { svg: figC2, alt: q('Hai hộp thí nghiệm đánh số 1 và 2, mỗi hộp có ốc đang nằm yên, bên phải là khung dấu hỏi.', 'Two test boxes numbered 1 and 2, each with a resting snail, beside a question mark box.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không bắt, không ăn ốc sên: có thể mang giun. Lỡ chạm: rửa tay xà phòng. Nhức đầu dữ, cứng cổ: báo người lớn, gọi 115 hoặc 113.', 'Do not catch or eat land snails: they may carry worms. If touched, wash with soap. Severe headache or stiff neck: tell an adult, call 115 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hai khung hình tóm tắt: ốc sên bịt màng ngủ hè khi trời khô và bò ra kiếm ăn khi trời ẩm, kèm bốn ý chính.', 'Two summary scenes: a sealed snail resting in dry weather and active snails in rain, with four key ideas.') },
        keyPoints: [
          { svg: figSoftBody, alt: altSoftBody, text: q('Thân ốc mềm, ướt nên gặp không khí khô sẽ mất nước rất mau.', 'Snails have soft moist bodies that lose water fast in dry air.') },
          { svg: figHideSeal, alt: altHideSeal, text: q('Trời khô, nhiều con rút vô vỏ, bịt màng nhầy để ngủ hè.', 'In dry weather, many pull inside shells and seal the mouth.') },
          { svg: figRange, alt: altRange, text: q('Độ ẩm là nhân tố vô sinh chi phối hoạt động của ốc.', 'Humidity is an abiotic factor shaping how active snails are.') },
          { svg: figWakeRain, alt: altWakeRain, text: q('Không bắt, không ăn ốc sên; lỡ chạm phải rửa tay bằng xà phòng.', 'Never catch or eat snails; wash hands with soap if touched.') }
        ],
        links: [
          { lesson: 'b8-ecological-factors', note: q('Bài này mở rộng bài Môi trường và các nhân tố sinh thái: độ ẩm, ánh nắng, vật ăn thịt và con người cùng tác động lên quần thể ốc.', 'Extends Habitats and ecological factors: humidity, sun, predators and humans all act on a snail population.') },
          { lesson: 'b8-environment', note: q('Nối với bài Môi trường sống của sinh vật: kẽ đất, gốc cây và chân tường râm ẩm là nơi trú quan trọng của ốc sên.', 'Links to Living environments: soil cracks, tree bases and damp shaded walls are vital snail shelters.') }
        ]
      },
      practice: {
        questions: [
          mc('b8eb-p1', 'connect',
            q('Nối với bài Môi trường và các nhân tố sinh thái: độ ẩm làm sinh vật hoạt động mạnh hay yếu. Chuyện nào dưới đây cũng cùng kiểu đó?',
              'Link to Habitats and ecological factors: humidity shifts how active an organism is. Which example below follows the same pattern?'),
            [
              [q('Mèo rình bắt chuột quanh góc bếp lúc tối muộn khi nhà đã tắt đèn', 'A cat stalking and catching mice near the kitchen late at night'),
                q('Mèo bắt chuột là quan hệ giữa hai sinh vật sống hay tác động của độ ẩm?', 'Is a cat catching mice a link between two living animals, or a humidity effect?')],
              [q('Dây bìm quấn dần lên thân cây bắp ngoài vườn để đón ánh sáng', 'A vine twining up a tall corn stalk in the garden to reach light'),
                q('Dây bìm leo lên cây bắp dựa vô giá đỡ của cây khác hay do thay đổi độ ẩm?', 'Does the vine climb for support from another plant, or from a shift in humidity?')],
              [q('Rêu trên tường khô xám mùa nắng rồi xanh lại sau vài ngày mưa', 'Wall moss turns dry grey in dry months, then green after rain'),
                q('Giống ốc sên, rêu hoạt động yếu khi khô hạn và tươi xanh trở lại khi độ ẩm tăng.', 'Like snails, moss stays dormant in dry air and turns green again once rain raises humidity.'), true],
              [q('Đàn kiến nối hàng dài tha vụn bánh ngọt về tổ dưới nền nhà', 'Ants marching in a line carrying cake crumbs to their nest'),
                q('Kiến tha vụn bánh về tổ là hoạt động kiếm ăn theo bầy hay phản ứng với độ ẩm?', 'Is ant foraging a social food search, or a response to dry versus damp air?')]
            ],
            q('Rêu trên tường cần môi trường ẩm nên khô xám suốt mùa nắng và xanh tươi lại sau vài ngày mưa, cùng kiểu phản ứng với nhân tố vô sinh độ ẩm như ốc sên.',
              'Wall moss needs moisture, turning dry grey in dry months and green again after rainy days—the same response to abiotic humidity as land snails.'),
            { svg: figP1, alt: q('Ô trái có ốc nằm yên, ô giữa có ốc đang bò, bên phải là khung dấu hỏi.', 'Left box has a resting snail, middle box a crawling snail, beside a question mark box.') }),
          mc('b8eb-p2', 'find-error',
            q('Bạn Khoa nói: “Ốc ngủ hè nằm yên, không ăn, không bò, nên cân lúc đầu mùa và cuối mùa khô sẽ bằng nhau.” Bạn Khoa nhầm ở đâu?',
              'Khoa says: “A resting snail stays still, eats nothing and does not crawl, so its mass at the start and end of the dry season is equal.” Where is Khoa wrong?'),
            [
              [q('Ốc ngủ hè hút hơi nước trong không khí qua vỏ nên nặng dần lên mỗi tuần', 'The resting snail soaks up water vapour through its shell and gets heavier'),
                q('Mùa khô không khí ít hơi nước. Nước dễ đi vô thân ốc hay đi ra?', 'Dry-season air holds little vapour. Does water tend to enter the snail or leave it?')],
              [q('Ốc ngủ hè vẫn lén bò ra ăn lá cây ban đêm nên cân nặng tăng lên rõ rệt', 'The resting snail secretly crawls out at night to eat leaves and gains mass'),
                q('Khi đã bịt màng nằm yên trong vỏ suốt mùa khô, ốc có bò ra ăn lá không?', 'Once sealed inside its shell for dry-season rest, does the snail crawl out to eat?')],
              [q('Vỏ cứng của ốc tan bớt trong không khí khô ráo nên ốc mới nhẹ cân đi', 'The snail’s hard shell slowly dissolves in dry air, making it lighter'),
                q('Một cái vỏ ốc trống để trên bàn mấy tháng có tự nhẹ đi không?', 'Would an empty shell left on a table for months get lighter by itself?')],
              [q('Ốc vẫn sống nên dùng dần chất dự trữ và mất chút nước, nên nhẹ đi', 'It stays alive, using reserves and losing water, so it weighs less'),
                q('Ngủ hè chỉ làm ốc sống chậm lại; cơ thể vẫn tiêu hao dần chất dự trữ và mất ít nước nên nhẹ hơn.', 'Dry-season rest only slows life down; the body still uses stored reserves and loses some water, becoming lighter.'), true]
            ],
            q('Ốc ngủ hè vẫn đang sống nên cơ thể vẫn dùng dần chất dự trữ và vẫn mất một ít nước qua thời gian. Vì vậy cân cuối mùa khô nhẹ hơn lúc đầu mùa.',
              'A resting snail is still alive, slowly using stored reserves and losing a little water over time. Thus it weighs less at the end of the dry season than at the start.'),
            { svg: figP2, alt: q('Con ốc sên nằm yên trong vỏ đặt trên đĩa cân ở hai thời điểm cách nhau bằng mũi tên, bên phải là khung dấu hỏi.', 'A resting snail on a scale at two times joined by an arrow, beside a question mark box.') }),
          mc('b8eb-p3', 'what-if',
            q('Giả sử giữa mùa khô có đúng một trận mưa trái mùa, hôm sau trời lại nắng gắt cả tháng. Chuyện gì dễ xảy ra với đám ốc?',
              'Suppose one brief unseasonal rain falls mid-dry season, then harsh sun returns for a whole month. What is likely for the snails?'),
            [
              [q('Nhiều con bò ra rồi phải trú và bịt màng lại, tốn dự trữ nên con yếu dễ chết', 'Many wake, must reseal and spend extra reserves, so weaker ones die sooner'),
                q('Bò ra rồi phải tìm chỗ trú và tạo lớp màng mới làm tốn thêm nước và chất dự trữ nên con yếu dễ chết hơn.', 'Waking up, moving and making a new seal uses extra water and reserves, putting weaker snails at risk.'), true],
              [q('Tất cả ốc đều khoẻ hơn hẳn vì chỉ cần một trận mưa ngắn là đủ nước cả tháng trời', 'All snails grow much stronger because one short rain supplies enough water for a month'),
                q('Hôm sau nắng gắt trở lại thì mấy con đã bò ra phải làm gì tiếp?', 'When harsh sun returns the next day, what must the snails that came out do?')],
              [q('Không con nào tỉnh dậy vì ốc chỉ bò ra khi mưa rơi liên tục đủ 7 ngày liền', 'No snail wakes because snails only emerge after 7 straight rainy days'),
                q('Ở vườn được tưới mỗi chiều, ốc có chờ đủ 7 ngày mới ra không?', 'In the garden watered each afternoon, do snails wait 7 days to come out?')],
              [q('Ốc chuyển sang bò dưới nắng gắt ban ngày để tập chịu khô cho nhiều tháng sau', 'Snails switch to crawling under midday sun to train for the dry months ahead'),
                q('Thân mềm của ốc gặp nắng gắt ban ngày sẽ rèn sức chịu khô hay mất nước nhanh tới chết?', 'Does harsh midday sun toughen a soft snail body, or dry it out dangerously fast?')]
            ],
            q('Một trận mưa trái mùa dễ khiến nhiều con ốc bò ra, rồi nắng gắt ập lại buộc chúng tìm chỗ trú và bịt miệng vỏ lần nữa. Tốn thêm nước và chất dự trữ làm những con yếu dễ chết hơn.',
              'One unseasonal rain can wake many snails, then harsh sun forces them to find shade and reseal their shells. Spending extra water and reserves makes weaker snails more likely to die.'),
            { svg: figP3, alt: q('Ô bên trái vẽ mưa ngắn có ốc bò ra, ô giữa vẽ nắng gắt trên đất khô nứt, bên phải là khung dấu hỏi.', 'Left box shows brief rain with an active snail; middle box shows harsh sun on cracked soil; right is a question mark box.') }),
          {
            id: 'b8eb-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử nhóm khảo sát tìm lại được 60 con ốc đánh dấu từ đầu mùa khô, trong đó 15 con chỉ còn vỏ rỗng. Bao nhiêu phần trăm số ốc tìm lại được còn sống?',
              'Suppose a survey team recovers 60 snails marked at the start of the dry season, and 15 are empty shells. What percent of the recovered snails are still alive?'),
            figure: { svg: figP4, alt: q('Hai ô số liệu giả sử: 60 con ốc và 15 vỏ rỗng, cùng ô dấu hỏi phần trăm còn sống.', 'Two supposed data tiles: 60 found and 15 empty shells, plus a question mark for percent alive.') },
            answer: 75, tolerance: 0, unit: q('%', '%'),
            commonErrors: [
              { value: 25, feedback: q('Đó là phần của mấy con chỉ còn vỏ. Đề hỏi phần của nhóm nào?', 'That is the share of empty shells. Which group does the question ask about?') },
              { value: 45, feedback: q('Đó mới là số con. Đề hỏi đơn vị gì?', 'That is a count of snails. What unit does the question ask for?') },
              { value: 15, feedback: q('Con chép lại số vỏ rỗng của đề. Từ số đó con tìm được số con sống không?', 'You copied the number of empty shells. Can you find the living ones from it?') }
            ],
            wrongFeedback: q('Có bao nhiêu con còn sống? Con so số đó với tổng nào?', 'How many snails are alive? Which total do you compare that number with?'),
            hint: q('60 con tìm lại gồm hai nhóm nào? Mỗi nhóm có mấy con?', 'Which two groups make up the 60 found? How many are in each?'),
            explain: q('Số ốc còn sống là 60 − 15 = 45 con. Tỉ lệ phần trăm ốc còn sống là 45 : 60 × 100 = 75%.',
              'Live snails: 60 − 15 = 45. Percent still alive: 45 / 60 × 100 = 75%.')
          },
          {
            id: 'b8eb-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng sau theo đúng thứ tự từ lúc mùa mưa kết thúc tới khi mưa trở lại.',
              'Put these five stages in the right order from when the rainy season ends until rain returns.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Hết mưa, không khí khô dần', 'Rain stops and the air grows dry') },
              { text: q('Ốc bò tới chỗ khuất', 'The snail crawls to a shaded spot') },
              { text: q('Ốc rút hết thân vô vỏ', 'The snail pulls its whole body into the shell') },
              { text: q('Chất nhầy ở miệng vỏ khô thành màng', 'Mucus at the shell mouth dries into a seal') },
              { text: q('Mưa xuống, ốc bò ra kiếm ăn', 'Rain returns and the snail crawls out to feed') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Con theo dõi thời tiết từ lúc trời bắt đầu khô cho tới khi mưa quay lại.', 'Follow the weather from when the air starts drying until the rains come back.'),
            explain: q('Khi hết mưa và không khí khô dần, ốc bò tới chỗ khuất, rút hết thân vô vỏ để chất nhầy ở miệng vỏ khô thành màng; tới lúc mưa xuống, ốc lại bò ra kiếm ăn.',
              'As rain ends and air dries, the snail moves to shade, pulls into its shell so mucus dries into a seal, and crawls out to feed once rain returns.')
          },
          mc('b8eb-p6', 'real-world',
            q('Bảng ghi bốn chỗ trú giả sử (độ ẩm 38 tới 82%, nắng 0 tới 6 giờ). Ốc cần độ ẩm ít nhất 60% và nắng nhiều nhất 2 giờ. Chỗ nào hợp?',
              'The table lists four supposed shelters (humidity 38 to 82%, sun 0 to 6 h). Snails need at least 60% humidity and at most 2 h of sun. Which spot fits?'),
            [
              [q('Chỗ A, vì độ ẩm 82% là mức cao nhất trong cả bốn chỗ trú', 'Spot A, since 82% humidity is the highest of all four spots'),
                q('Chỗ A rất ẩm, nhưng con nhìn cột nắng xem 6 giờ có vượt quá giới hạn 2 giờ không?', 'Spot A is very damp, yet check the sun column—does 6 h exceed the 2 h limit?')],
              [q('Chỗ B, vì hoàn toàn râm mát với 0 giờ nắng rọi mỗi ngày', 'Spot B, since it stays totally shaded with 0 h of sun daily'),
                q('Chỗ B không bị nắng rọi, nhưng độ ẩm 38% có đạt mức ít nhất 60% không?', 'Spot B gets no sun, yet does 38% humidity reach the 60% minimum?')],
              [q('Chỗ C, vì đạt độ ẩm 74% và chỉ có 1 giờ nắng mỗi ngày', 'Spot C, with 74% humidity and only 1 h of sun each day'),
                q('Chỗ C vừa trên 60% độ ẩm (74%), vừa không quá 2 giờ nắng (1 giờ).', 'Spot C meets both rules: 74% humidity is above 60%, and 1 h of sun stays within 2 h.'), true],
              [q('Chỗ D, vì có độ ẩm 45% và số giờ nắng ở mức 4 giờ mỗi ngày', 'Spot D, with 45% humidity and a moderate 4 h of sunlight'),
                q('Con đối chiếu cả hai cột của chỗ D với yêu cầu ít nhất 60% ẩm và tối đa 2 giờ nắng xem sao?', 'Compare both numbers for Spot D against at least 60% humidity and at most 2 h of sun.')]
            ],
            q('Chỗ A nắng tới 6 giờ (quá 2 giờ), chỗ B và D đều có độ ẩm dưới 60% (38% và 45%). Chỉ chỗ C có 74% độ ẩm và 1 giờ nắng, đạt đủ cả hai yêu cầu.',
              'Spot A gets 6 h of sun (over 2 h), while Spots B and D fall below 60% humidity (38% and 45%). Only Spot C has 74% humidity and 1 h of sun, meeting both limits.'),
            { svg: figP6, alt: q('Bảng bốn chỗ trú giả sử: A 82% và 6 giờ, B 38% và 0 giờ, C 74% và 1 giờ, D 45% và 4 giờ.', 'Table of four supposed shelters: A 82% and 6 h, B 38% and 0 h, C 74% and 1 h, D 45% and 4 h.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống về góc vườn ít ốc, thí nghiệm phủ lá khô và lời rủ của bạn. Các tình huống đều là giả sử.',
          'Three situations about a snail-poor corner, a dry-leaf test and a friend’s idea. All situations are supposed.'),
        questions: [
          mc('b8eb-a1', 'real-world',
            q('Giả sử một góc vườn vẫn râm ẩm như mọi năm mà ốc ít hẳn; quanh hòn đá có nhiều vỏ bị đập bể. Nhóm khảo sát nên nghi gì và kiểm sao?',
              'Suppose a garden corner stays shady and damp yet has far fewer snails, with cracked shells around a stone. What should researchers suspect and test?'),
            [
              [q('Nghi đất bỗng khô hạn nên chỉ cần đo độ ẩm đất quanh hòn đá một buổi sáng là đủ kiểm chứng', 'Suspect sudden drought and simply measure soil moisture near the stone one morning'),
                q('Đề nói góc vườn vẫn râm ẩm, lại có nhiều vỏ bị đập bể quanh hòn đá. Đất khô có tự đập bể vỏ ốc không?', 'The corner is still shady and damp, with smashed shells by a stone. Can dry soil smash shells?')],
              [q('Nghi chim hay chuột ăn ốc; đặt máy ảnh cạnh đá và so 5 ô lưới với 5 ô trống sau 2 tuần', 'Suspect birds or rats; set a camera by the stone and compare 5 netted vs 5 open plots in 2 weeks'),
                q('Vỏ bị đập bể quanh đá là dấu vật ăn thịt; đặt máy ảnh và so 5 ô lưới với 5 ô không lưới giúp kiểm rõ ràng.', 'Smashed shells point to predators; a camera plus comparing 5 netted and 5 open plots tests it cleanly.'), true],
              [q('Nghi ốc bò sang vườn bên tìm ăn nên ra vườn bên đếm ốc một buổi tối rồi so', 'Suspect snails went next door to feed, so count snails there on a single evening'),
                q('Ốc bỏ đi thì mang vỏ theo. Vậy mấy cái vỏ bể ở đâu ra?', 'A snail that leaves takes its shell along. So where did the broken shells come from?')],
              [q('Nghi hòn đá toả chất làm mục vỏ nên dời hòn đá sang góc khác rồi đếm ốc ngay hôm sau', 'Suspect the stone rots shells, so move it elsewhere and count snails the very next day'),
                q('Mảnh vỏ còn cứng, cạnh bén hay đã mềm rã? Nhìn vậy con nghĩ tới gì?', 'Are the pieces still hard and sharp or soft and crumbly? What does that suggest?')]
            ],
            q('Nhiều vỏ ốc bị đập bể quanh hòn đá là dấu hiệu vật ăn thịt như chim hay chuột. Nhóm khảo sát đặt máy chụp ảnh tự động cạnh đá và so 5 ô có lưới che với 5 ô không che sau 2 tuần để kiểm chứng.',
              'Cracked shells around a stone point to predators like birds or rats. Setting a trail camera by the stone and comparing 5 netted plots with 5 open plots after 2 weeks tests this directly.'),
            { svg: figA1, alt: q('Góc vườn râm ẩm có hòn đá xám và nhiều mảnh vỏ ốc nâu bị bể xung quanh, bên phải là khung dấu hỏi.', 'A shady damp corner with a grey stone and broken brown shell fragments around it, beside a question mark box.') }),
          mc('b8eb-a2', 'real-world',
            q('Giả sử nhóm nghiên cứu muốn biết phủ lá khô có giúp ốc sống qua mùa khô nhiều hơn không. Cách so sánh nào công bằng nhất?',
              'Suppose researchers want to test if dry leaf cover helps more snails survive the dry season. Which comparison is fairest?'),
            [
              [q('Phủ lá 10 ô trong góc vườn râm mát và để trống 10 ô ngoài sân nắng gắt rồi đếm sau 3 tháng', 'Cover 10 shaded plots with leaves and leave 10 sunny yard plots bare, counting after 3 months'),
                q('Một bên vừa có lá vừa râm, bên kia vừa trống vừa nắng gắt thì sao biết kết quả do lá khô hay do bóng râm?', 'If one side has both leaves and shade while the other is bare and sunny, which factor caused the result?')],
              [q('Chỉ phủ lá 10 ô với mỗi ô 10 con ốc rồi sau 3 tháng đếm xem còn bao nhiêu con sống trong ô', 'Only cover 10 plots of 10 snails each with leaves and count survivors after 3 months'),
                q('Không có nhóm ô không phủ lá để đối chiếu thì sao biết phủ lá có giúp sống nhiều hơn không?', 'Without bare plots for comparison, how can you tell whether leaf cover improved survival?')],
              [q('Phủ lá 10 ô thả 10 con ốc to và để trống 10 ô thả 10 con ốc nhỏ rồi đếm số sống sau 3 tháng', 'Put 10 large snails in 10 leaf plots and 10 tiny snails in 10 bare plots, counting after 3 months'),
                q('Ốc to và ốc nhỏ vốn đã có sức chịu khô khác nhau; thả khác cỡ có công bằng không?', 'Large and tiny snails differ in drought endurance; is comparing different sizes fair?')],
              [q('Cùng vườn, cùng râm: 10 ô phủ lá và 10 ô trống xen kẽ, 10 con cùng cỡ mỗi ô, đếm sau 3 tháng', 'Same garden and shade: 10 leaf and 10 bare plots alternating, 10 equal snails each, after 3 months'),
                q('Giữ giống nhau về vườn, độ râm, cỡ ốc và xen kẽ 10 ô mỗi loại giúp phép so sánh công bằng.', 'Matching garden, shade, snail size and alternating 10 plots of each kind makes a fair test.'), true]
            ],
            q('Để so công bằng, phải giữ giống nhau về khu vườn, độ râm và cỡ ốc, chỉ đổi đúng việc phủ lá hay không ở 10 ô phủ lá và 10 ô không phủ xen kẽ, rồi đếm số con sống sau 3 tháng.',
              'A fair test holds garden, shade and snail size equal, varying only leaf cover across 10 alternating leaf and 10 bare plots of 10 snails each, then counting survivors after 3 months.'),
            { svg: figA2, alt: q('Hai ô đất đặt cạnh nhau: ô trái phủ lá cam nâu, ô phải đất khô trống, bên phải là khung dấu hỏi.', 'Two soil plots side by side: left covered in orange-brown dry leaves, right bare cracked soil, beside a question mark box.') }),
          {
            id: 'b8eb-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn rủ con gỡ con ốc đang ngủ hè trên tường xuống, cạy lớp màng xem nó còn sống không. Con nói gì và làm gì?',
              'A friend invites you to pull a resting snail off a wall and pry open its seal to check if it is alive. What do you say and do?'),
            figure: { svg: figA3, alt: q('Khung trung tính vẽ một con ốc sên đang ngủ hè có màng trắng trên bức tường gạch, không có tay người, bên phải là khung dấu hỏi.', 'A neutral frame showing a resting snail with a white seal on a brick wall, no hands, beside a question mark box.') },
            points: [
              q('Không gỡ ốc, không cạy màng vì mất màng ốc sẽ mất nước rất mau.', 'Do not pull it off or pry the seal; without it the snail loses water fast.'),
              q('Không chạm vô ốc bằng tay vì ốc sên có thể mang giun gây hại.', 'Do not touch snails because they can carry harmful worms.'),
              q('Rủ bạn đứng nhìn, chụp hình rồi chờ khi mưa xuống quay lại xem.', 'Invite your friend to look, take a photo and check back after rain.')
            ],
            model: q('Đừng gỡ hay cạy lớp màng bạn ơi, mất màng là ốc mất nước mau lắm, dễ chết. Mình cũng không nên chạm tay vô ốc vì ốc có thể mang giun. Tụi mình đứng nhìn thôi, chụp tấm hình làm dấu rồi chờ bữa nào mưa xuống quay lại coi nó bò ra.', 'Please do not pull it off or pry the seal: without it the snail dries out fast and may die. We should not touch it either, as snails may carry worms. Let us just watch, take a photo and come back when it rains.'),
            explain: q('Câu trả lời tốt nêu đủ ba ý: không gỡ hay cạy màng vì ốc sẽ mất nước mau; không chạm tay vì ốc có thể mang giun; rủ bạn đứng quan sát, chụp hình rồi chờ mưa xuống coi lại.',
              'A strong answer covers all three points: do not pry the seal or the snail loses water fast; do not touch it due to worms; invite your friend to observe, take a photo and check back after rain.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (làm trên bàn, không dùng ốc thật): gấp 2 miếng khăn giấy giống nhau, thấm mỗi miếng 2 muỗng cà phê nước rồi bỏ vô 2 ly giống nhau. Ly A bịt kín miệng bằng màng bọc thực phẩm, ly B để hở. Đặt cạnh nhau trên bàn 1 ngày, sờ coi miếng nào ướt hơn, kẻ bảng rồi viết 2 câu: lớp màng giúp gì, và giống gì với ốc ngủ hè.',
          'At-home task (on a table, no real snails): fold 2 identical paper towels, wet each with 2 teaspoons of water and place in 2 identical cups. Seal cup A tightly with plastic wrap and leave cup B open. Set them side by side for 1 day, feel which stays damper, make a small table and write 2 sentences: what the wrap did, and how that resembles a resting snail.')
      },
      review: {
        cards: [
          { id: 'b8eb-r1', front: q('Vì sao mùa khô ốc sên hay biến mất khỏi vườn rồi lại ra đầy khi mưa xuống?', 'Why do land snails seem to vanish in the dry season and reappear after rain?'),
            back: q('Thân ốc mềm và ướt nên dễ mất nước. Khi trời khô, nhiều con bò tới chỗ khuất, rút hết thân vô vỏ, dùng chất nhầy khô thành lớp màng bịt miệng vỏ để ngủ hè; mưa xuống ẩm lại thì ốc bò ra kiếm ăn.', 'Snails have soft moist bodies that lose water fast. In dry weather many hide in shade, pull into their shells and seal the mouth with dried mucus; when rain returns moisture, they crawl out to feed.') },
          { id: 'b8eb-r2', front: q('Số thật có nguồn cho biết điều gì về độ ẩm bắt đầu ngủ hè và thời gian ngủ hè của ốc sên?', 'What do sourced real numbers say about when garden snails start dry-season rest and how long it can last?'),
            back: q('Loài ốc sên lớn hay gặp ở vườn thường bắt đầu ngủ hè khi độ ẩm không khí xuống dưới chừng 50%. Có con ngủ hè lâu tới 10 tháng.', 'Large garden land snails often begin dry-season rest when air humidity falls below about 50%. Some can rest for up to 10 months.') },
          { id: 'b8eb-r3', front: q('Độ ẩm thuộc nhân tố nào, và giới hạn sinh thái về độ ẩm nói lên điều gì?', 'Which kind of factor is humidity, and what does an ecological humidity range mean?'),
            back: q('Độ ẩm là nhân tố vô sinh. Mỗi loài có khoảng độ ẩm thích hợp riêng; ra ngoài khoảng đó thì hoạt động của quần thể yếu đi.', 'Humidity is an abiotic factor. Each species has a suitable moisture range; outside that range, population activity drops.') },
          { id: 'b8eb-r4', front: q('Ngoài độ ẩm, còn những nhân tố nào khác tác động lên quần thể ốc sên trong vườn?', 'Besides humidity, what other factors act on a garden snail population?'),
            back: q('Ngoài nhân tố vô sinh như nắng và gió khô, ốc còn chịu tác động từ vật ăn thịt (sinh vật khác như chim, kiến) và hoạt động của con người như chặt cây che bóng hay đổ xi măng lấp kẽ đất.', 'Besides abiotic factors like sun and dry wind, snails face predators (other living things like birds or ants) and human actions such as clearing shade trees or cementing soil cracks.') },
          { id: 'b8eb-r5', front: q('Cần nhớ quy tắc an toàn nào khi gặp ốc sên ngoài vườn?', 'What safety rule should you remember when you see land snails?'),
            back: q('Không bắt, không ăn ốc sên: có thể mang giun. Lỡ chạm: rửa tay xà phòng. Nhức đầu dữ, cứng cổ: báo người lớn, gọi 115 hoặc 113.', 'Do not catch or eat land snails: they may carry worms. If touched, wash with soap. Severe headache or stiff neck: tell an adult, call 115 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
