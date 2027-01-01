/* Lesson: b8-coucal — Bìm bịp kêu nước lớn: có phải nó kêu để báo con nước? /
 * The coucal calls as the tide rises: is it really announcing the water?:
 * bìm bịp là chim lớn cỡ con quạ, thân đen, cánh nâu đỏ ngắn, mắt đỏ, đuôi dài, chân to; bay yếu
 * nên phần lớn thời gian đi bộ và chui trong bụi rậm gần mương; ăn ốc, côn trùng, ếch nhái, chuột
 * nhỏ, rắn nhỏ; một cặp giữ khoảng vườn riêng và tiếng kêu trầm vang xa báo chỗ có chủ, hai con
 * hay kêu hoà rất khớp; tới nay chưa có nghiên cứu nào chứng minh bìm bịp kêu để báo con nước;
 * số thật có nguồn (Natarajan, 1997, Ấn Độ): khoảng vườn riêng trung bình 3,8 hecta (nhỏ nhất 0,9
 * và lớn nhất 7,2 hecta), trứng nở sau 15 tới 16 ngày ấp; an toàn: không chui vô bụi rậm, không
 * thò tay vô tổ vì có thể có rắn và gai, ra bờ mương đi cùng người lớn (bài mở rộng phần Quần thể,
 * Quần xã và Hệ sinh thái, KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-bb-why: b8bb-c1 b8bb-p1 b8bb-p2 b8bb-p3 b8bb-a1
 * - b8-bb-act: b8bb-c2 b8bb-p4 b8bb-p5 b8bb-p6 b8bb-a2 b8bb-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Natarajan 1997, tạp chí của Hội Lịch sử Tự nhiên Bombay,
 *   https://beta.biodiversitylibrary.org/partpdf/156247 [trích]:
 *   khoảng đất riêng 0,9 tới 7,2 hecta, trung bình 3,8 (6 cặp); tổ tròn có cửa bên hông; cả hai
 *   con làm tổ và nuôi con; ấp 15 tới 16 ngày; chim non 18 tới 22 ngày thì rời tổ; tiếng "coop
 *   coop" dùng để giữ chỗ, nghe suốt mùa sinh sản; chim non được đút nhiều ốc.
 * - Mascarenhas, Indian Birds,
 *   https://indianbirds.in/pdfs/IB_15_5_Mascarenhas_GreaterCoucal.pdf [trích]:
 *   hai con kêu hoà, một giọng thấp một giọng cao, khớp rất chính xác; nghe nhiều nhất khoảng nửa
 *   giờ trước khi mặt trời mọc, kéo dài một hai giờ, và một ít lúc chạng vạng.
 * - https://www.thainationalparks.com/species/greater-coucal [trích]:
 *   bay yếu, hay đi bộ; ăn côn trùng, ốc, rắn nhỏ, trứng chim; sáng sớm xoè cánh phơi nắng.
 * - Jimi Channel, https://www.youtube.com/watch?v=oJzVIxOG5_0 [đọc gần trọn lời thoại, tiếng Việt]:
 *   nhắc chuyện ông bà nghe bìm bịp đoán nước lớn, khuyên đừng săn bắt (không lấy chỗ nói quá).
 * - WildTV Official, https://www.youtube.com/watch?v=BJXXZV4f59I [đọc trọn lời thoại, tiếng Anh]:
 *   nó đi bộ trong bụi, rình mồi, nuôi chim non.
 *
 * Quy ước số liệu: bài toán 20 tổ ở b8bb-p4, bảng bốn mảnh vườn A–D ở b8bb-p6 (bụi rậm 20% tới
 * 70%, ốc 2 tới 12 con), các tình huống c1, c2, p1, p2, p3, a1, a2 và mảnh vườn mẫu 20 hồi kêu
 * mỗi tuần ở trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', ORANGE = '#ea580c', SLATE = '#64748b',
    SKY = '#f1f5f9', WING = '#9a3412', BUSH = '#16a34a', BUSH_DK = '#15803d',
    CANAL = '#38bdf8', NEST = '#92400e', SNAIL = '#b45309';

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
  function dot(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || INK) + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '"' : '') + '/>';
  }

  function coucal(cx, cy, sc, opt) {
    opt = opt || {};
    var k = sc || 1;
    var dir = opt.flip ? -1 : 1;
    var x = function (dx) { return (cx + dx * k * dir).toFixed(1); };
    var y = function (dy) { return (cy + dy * k).toFixed(1); };
    var bodyCol = opt.neutral ? SLATE : '#1e293b';
    var wingCol = opt.neutral ? '#94a3b8' : WING;
    var eyeCol = opt.neutral ? '#ffffff' : RED;
    var s = '';
    s += '<polygon points="' + x(-12) + ',' + y(2) + ' ' + x(-44) + ',' + y(14) + ' ' + x(-40) + ',' + y(22) + ' ' + x(-8) + ',' + y(10) + '" fill="' + bodyCol + '"/>';
    s += path('M' + x(-2) + ',' + y(14) + ' L' + x(-4) + ',' + y(30) + ' M' + x(-10) + ',' + y(30) + ' L' + x(2) + ',' + y(30), bodyCol, Math.max(2, 2.8 * k), ' stroke-linecap="round"') +
      path('M' + x(8) + ',' + y(14) + ' L' + x(10) + ',' + y(30) + ' M' + x(4) + ',' + y(30) + ' L' + x(16) + ',' + y(30), bodyCol, Math.max(2, 2.8 * k), ' stroke-linecap="round"');
    s += '<ellipse cx="' + x(2) + '" cy="' + y(4) + '" rx="' + (19 * k).toFixed(1) + '" ry="' + (12 * k).toFixed(1) + '" fill="' + bodyCol + '"/>';
    s += '<ellipse cx="' + x(-2) + '" cy="' + y(3) + '" rx="' + (13 * k).toFixed(1) + '" ry="' + (8 * k).toFixed(1) + '" fill="' + wingCol + '"/>';
    s += dot(Number(x(18)), Number(y(-7)), 8.5 * k, bodyCol) +
      '<polygon points="' + x(24) + ',' + y(-9) + ' ' + x(35) + ',' + y(-5) + ' ' + x(24) + ',' + y(-3) + '" fill="' + bodyCol + '"/>' +
      dot(Number(x(20)), Number(y(-8)), Math.max(2, 2.3 * k), eyeCol);
    return s;
  }

  function bush(cx, cy, r, opt) {
    opt = opt || {};
    var c1 = opt.neutral ? '#cbd5e1' : BUSH;
    var c2 = opt.neutral ? '#94a3b8' : BUSH_DK;
    return dot(cx - r * 0.55, cy + r * 0.15, r * 0.55, c2) +
      dot(cx + r * 0.55, cy + r * 0.15, r * 0.55, c2) +
      dot(cx, cy - r * 0.15, r * 0.72, c1) +
      path('M' + (cx - r * 0.3) + ',' + (cy + r * 0.65) + ' L' + (cx - r * 0.1) + ',' + (cy + r * 0.15) +
        ' M' + (cx + r * 0.25) + ',' + (cy + r * 0.65) + ' L' + (cx + r * 0.1) + ',' + (cy + r * 0.1), c2, 2);
  }

  function soundWaves(cx, cy, dir, col) {
    var d = dir || 1, c = col || SLATE;
    return path('M' + (cx + 4 * d) + ',' + (cy - 7) + ' Q' + (cx + 11 * d) + ',' + cy + ' ' + (cx + 4 * d) + ',' + (cy + 7), c, 2.2, ' stroke-linecap="round"') +
      path('M' + (cx + 10 * d) + ',' + (cy - 12) + ' Q' + (cx + 20 * d) + ',' + cy + ' ' + (cx + 10 * d) + ',' + (cy + 12), c, 2.2, ' stroke-linecap="round"') +
      path('M' + (cx + 16 * d) + ',' + (cy - 17) + ' Q' + (cx + 29 * d) + ',' + cy + ' ' + (cx + 16 * d) + ',' + (cy + 17), c, 2.2, ' stroke-linecap="round"');
  }

  function nest(cx, cy, r, opt) {
    opt = opt || {};
    var f = opt.neutral ? '#cbd5e1' : NEST;
    var hole = opt.neutral ? '#475569' : '#1e293b';
    return dot(cx, cy, r, f, LINE, 1.8) +
      dot(cx + r * 0.42, cy + r * 0.05, r * 0.34, hole);
  }

  function snail(cx, cy, r) {
    return dot(cx, cy, r, SNAIL, '#78350f', 1.3) +
      dot(cx + r * 0.15, cy, r * 0.45, '#fde68a', '#78350f', 1);
  }

  function canalBand(x, y, w, h, high) {
    var top = high ? y : y + h * 0.45;
    var hh = high ? h : h * 0.55;
    return rect(x, top, w, hh, CANAL, SURF, 1.6, 4);
  }

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (hecta|ngày|giờ|phút|tổ|trứng|con|cặp|hồi|tuần|tháng|lần|câu|mét)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (ha|days?|h|min|nests?|eggs?|chicks?|pairs?|calls?|weeks?|months?|times|cases?|m²)(?![a-z²³])/g, '$1\u00a0$2');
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
    rect(14, 18, 174, 148, SKY, LINE, 2, 10) +
    canalBand(22, 114, 158, 42, true) +
    bush(64, 104, 24) +
    coucal(106, 98, 0.72) +
    soundWaves(132, 82, 1, SLATE) +
    rect(212, 18, 174, 148, SKY, LINE, 2, 10) +
    canalBand(220, 114, 158, 42, false) +
    bush(262, 104, 24) +
    coucal(304, 98, 0.72) +
    soundWaves(330, 82, 1, SLATE) +
    same(358, 50, '?', RED, 28) +
    lab(101, 202, 'nước lớn', 'high tide', BLUE) +
    lab(299, 202, 'nước ròng', 'low tide', RED),
    238
  );

  /* ---------- learning part 1 ---------- */
  var figWalkBush = card(
    rect(16, 20, 368, 148, '#f0fdf4', GREEN, 2, 10) +
    bush(98, 114, 30) + bush(304, 114, 30) +
    coucal(200, 108, 1.0) +
    path('M42,140 H358', LINE, 2) +
    lab(200, 210, 'đi bộ trong bụi rậm', 'walks in thick brush', GREEN),
    250
  );

  var figPreyCanal = card(
    rect(16, 20, 368, 148, SKY, LINE, 2, 10) +
    canalBand(24, 122, 352, 38, true) +
    bush(94, 96, 28) +
    coucal(182, 92, 0.85) +
    snail(268, 108, 9) + snail(294, 112, 8) + snail(322, 106, 9) +
    lab(200, 210, 'gần mương: núp và mồi', 'near canal: cover, prey', BLUE),
    250
  );

  var figPairCall = card(
    rect(16, 20, 368, 148, '#fefce8', AMBER, 2, 10) +
    rect(46, 40, 308, 108, 'none', AMBER, 2, 12, ' stroke-dasharray="7 5"') +
    coucal(126, 96, 0.82) + soundWaves(156, 78, 1, BLUE) +
    coucal(274, 96, 0.82, { flip: true }) + soundWaves(244, 78, -1, ORANGE) +
    lab(200, 210, 'giữ chỗ và kêu hoà', 'guards patch, duets', AMBER),
    250
  );

  /* ---------- learning part 2: figRealNum (exact 208 height) ---------- */
  var figRealNum = card(
    lab(200, 34, 'Số đo từ nghiên cứu 1997', '1997 field study', BLUE) +
    rect(14, 62, 372, 58, '#e0f2fe', SURF, 2, 10) +
    lab(200, 86, 'Vườn: TB 3,8 ha (0,9–7,2)', 'Patch: 3.8 ha (0.9–7.2)', INK) +
    rect(14, 132, 372, 58, '#fef3c7', AMBER, 2, 10) +
    lab(200, 154, 'Ấp trứng: 15–16 ngày', 'Incubation: 15–16 days', INK),
    208
  );

  var figNoProof = card(
    rect(16, 20, 168, 148, SKY, LINE, 2, 10) +
    canalBand(24, 118, 152, 40, true) +
    coucal(96, 96, 0.72) + soundWaves(122, 82, 1, SLATE) +
    path('M200,14 V172', '#cbd5e1', 2) +
    rect(216, 20, 168, 148, '#f8fafc', SLATE, 2, 10) +
    rect(264, 46, 72, 92, '#ffffff', LINE, 2, 6) +
    path('M278,68 H322 M278,86 H322 M278,104 H310', SLATE, 2.2) +
    lab(100, 210, 'chưa rõ', 'unproven', AMBER) +
    lab(300, 210, 'cần ghi chép', 'must log', BLUE),
    250
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 18, 168, 108, SKY, LINE, 2, 10) +
    bush(74, 88, 22) + coucal(114, 84, 0.64) +
    rect(216, 18, 168, 108, SKY, LINE, 2, 10) +
    coucal(270, 82, 0.56) + soundWaves(290, 72, 1, BLUE) +
    coucal(334, 82, 0.56, { flip: true }) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'bụi rậm, ốc', 'brush, snails', GREEN) +
    lab(300, 168, 'kêu giữ chỗ', 'calls for patch', AMBER) +
    lab(100, 228, 'TB 3,8 ha', 'avg 3.8 ha', BLUE) +
    lab(300, 228, 'tránh bụi rậm', 'skip thick bush', RED),
    274
  );

  /* ---------- question figures (NEUTRAL, NO green option highlight, NO answers shown) ---------- */
  var figC1 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    dot(76, 86, 30, '#f8fafc', LINE, 2) +
    path('M76,86 L76,64 M76,86 L92,86', LINE, 2.4, ' stroke-linecap="round"') +
    canalBand(130, 82, 84, 48, true) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'sao lúc trùng lúc lệch?', 'why match then drift?', BLUE),
    246
  );

  var figC2 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    rect(46, 46, 68, 92, '#f8fafc', LINE, 2, 6) +
    path('M58,68 H102 M58,88 H102 M58,108 H92', SLATE, 2) +
    canalBand(134, 82, 78, 50, true) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'cách ghi nào chắc nhất?', 'which log is reliable?', BLUE),
    246
  );

  /* figP1 (connect to b8-populations-communities): 2 neutral garden rectangles + ? */
  var figP1 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    rect(28, 44, 80, 74, '#f8fafc', LINE, 2, 6) +
    dot(50, 70, 5, INK) + dot(72, 92, 5, INK) + dot(90, 68, 5, INK) +
    rect(120, 36, 98, 90, '#f8fafc', LINE, 2, 6) +
    dot(142, 62, 5, INK) + dot(188, 62, 5, INK) + dot(148, 102, 5, INK) + dot(192, 102, 5, INK) +
    same(68, 146, 'A', INK, 22) + same(169, 146, 'B', INK, 22) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'vườn nào mật độ cao hơn?', 'which density is higher?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    coucal(88, 92, 0.78) +
    snail(162, 112, 8) +
    path('M176,84 Q192,72 204,86 Q214,98 202,110', GREEN, 3, ' stroke-linecap="round"') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'có sạch trơn rắn không?', 'are all snakes gone?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    canalBand(24, 124, 198, 34, true) +
    /* Tall coconut palms + short grass, no bushes */
    path('M74,124 L82,52 M156,124 L148,54', '#78350f', 4.5, ' stroke-linecap="round"') +
    path('M60,54 Q82,42 104,56 M126,56 Q148,42 170,56', GREEN, 3.2, ' stroke-linecap="round"') +
    path('M30,124 H216', GREEN, 3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'hết bụi rậm, chim ra sao?', 'no bushes: what happens?', BLUE),
    246
  );

  /* figP4 (numeric): 4 tiles + ? box, ZERO answer/errors (36, 45, 48, 9) */
  var figP4 = card(
    rect(8, 14, 186, 64, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(101, 38, '20 tổ', '20 nests', BLUE) +
    rect(206, 14, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(299, 38, '3 trứng / tổ', '3 eggs / nest', AMBER) +
    rect(8, 88, 186, 64, '#f1f5f9', SLATE, 2, 10, ' class="p4-tile"') +
    lab(101, 112, 'nở 75%', '75% hatch', INK) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' class="p4-tile"') +
    lab(299, 112, 'sống 4/5', '4/5 survive', SLATE) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'bao nhiêu con rời tổ?', 'how many chicks fledge?', RED),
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
      ['A', '70%', '2'],
      ['B', '20%', '12'],
      ['C', '55%', '8'],
      ['D', '30%', '3']
    ];
    var s = lab(56, 28, 'Vườn', 'Plot', INK) +
      lab(184, 28, 'Bụi rậm', 'Brush', GREEN) +
      lab(320, 28, 'Ốc / 10 m²', 'Snails', AMBER) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#94a3b8', 1.4, 6, ' class="plot-row" data-plot="' + r[0] + '" data-bush="' + r[1] + '" data-snails="' + r[2] + '"') +
        same(56, y0 + 37, r[0], INK) +
        same(184, y0 + 37, r[1], INK) +
        same(320, y0 + 37, r[2], INK);
    });
    return card(s + lab(200, 340, 'giữ mảnh vườn nào?', 'which plot to keep?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    bush(68, 72, 24) + soundWaves(86, 56, 1, BLUE) +
    path('M123,28 V156', '#cbd5e1', 2) +
    bush(176, 72, 24) +
    lab(68, 128, 'trái', 'left', BLUE) +
    lab(176, 128, 'phải', 'right', SLATE) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'what cause, how to test?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    canalBand(26, 70, 82, 34, true) +
    bush(174, 82, 26) +
    lab(68, 128, 'mương', 'canal', BLUE) +
    lab(174, 128, 'giữa', 'center', GREEN) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so hai chỗ sao cho đều?', 'how to compare fairly?', BLUE),
    246
  );

  /* figA3 (open): STRICTLY NEUTRAL monochrome diagram, NO answer leaked */
  var figA3 = card(
    rect(24, 24, 204, 138, '#f8fafc', LINE, 2, 10) +
    bush(126, 94, 34, { neutral: true }) +
    nest(126, 90, 20, { neutral: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 198, 'con trả lời em thế nào?', 'what will you tell them?', INK),
    238
  );

  var altWalk = q('Con bìm bịp thân đen, cánh nâu đỏ, mắt đỏ, chân to đang đi bộ giữa hai bụi rậm xanh.',
    'A black-bodied, brown-winged, red-eyed coucal with sturdy legs walking between two green bushes.');
  var altPrey = q('Bìm bịp đứng bên bụi rậm sát dải mương xanh, trước mặt có mấy con ốc vỏ vàng nâu.',
    'A coucal standing beside a bush by a blue canal, with yellowish-brown snails nearby.');
  var altPair = q('Hai con bìm bịp đứng trong một khoảng vườn nét đứt, hai bên có vòng cung tiếng kêu hoà nhau.',
    'Two coucals inside a dashed garden patch, calling together with sound arcs.');
  var altNoProof = q('Bên trái là bìm bịp kêu cạnh mương nước; bên phải là cuốn sổ ghi chép cho thấy cần theo dõi thật.',
    'Left: a coucal calling beside a canal; right: a notebook showing real logging is needed.');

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
    id: 'b8-coucal',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Quần thể và Hệ sinh thái. Bìm bịp kêu ở bờ mương để báo con nước hay để làm gì?',
      'An extension on Populations and Ecosystems. Does the coucal call by the canal to announce the tide, or why?'),
    terms: [
      q('quần thể', 'population'),
      q('quần xã', 'community'),
      q('mật độ', 'density'),
      q('môi trường sống', 'habitat'),
      q('nhân tố hữu sinh', 'biotic factor'),
      q('nhân tố vô sinh', 'abiotic factor'),
      q('chuỗi thức ăn', 'food chain'),
      q('hệ sinh thái', 'ecosystem'),
      q('cân bằng tự nhiên', 'natural balance'),
      q('cạnh tranh', 'competition')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Jimi Channel', verified: '2027-01-01', title: q('Nếu quanh nhà có một con bìm bịp (lời kể có chỗ nói quá)', 'If a coucal lives near your home (in Vietnamese; some lines exaggerate)'), url: 'https://www.youtube.com/watch?v=oJzVIxOG5_0' },
      { kind: 'video', lang: 'en', source: 'WildTV Official', verified: '2027-01-01', title: q('Con chim thích đi bộ hơn bay (tiếng Anh)', 'The bird that would rather walk than fly'), url: 'https://www.youtube.com/watch?v=BJXXZV4f59I' }
    ],
    steps: {
      hook: {
        scenario: q('Con về nhà ngoại ở miệt vườn. Trời vừa hừng sáng, ngoài bụi rậm sát mương vang tiếng “bịp, bịp, bịp” trầm trầm. Ngoại nói: “Bìm bịp kêu, nước lớn đó con.” Con chạy ra coi thì nước lớn thiệt. Sáng hôm sau nó cũng kêu, mà nước lại đang ròng.',
          'You visit Grandma in the Mekong Delta. At dawn a deep “boop, boop, boop” echoes from canal-side brush. Grandma says: “The coucal calls, the tide is rising.” You check and it is high. Next morning it calls again, yet the tide is low.'),
        prompt: q('Vậy con bìm bịp kêu ngoài bụi rậm để báo con nước lớn, hay để làm gì?',
          'So is the coucal calling from the brush to announce the rising tide, or what for?'),
        figure: { svg: figHook, alt: q('Bên trái: bìm bịp kêu cạnh mương nước lớn; bên phải: bìm bịp cũng kêu nhưng nước mương đang ròng, kèm dấu hỏi.',
          'Left: coucal calling by a high-water canal; right: coucal calling by a low-water canal with a question mark.') },
        options: [
          { text: q('Nó kêu chủ yếu để báo chỗ ở có chủ và gọi bạn cặp trong vườn', 'It calls mainly to mark its patch and stay in touch with its mate') },
          { text: q('Nó nhìn thấy con nước mương đang dâng lên nên cất tiếng báo cho người nghe', 'It watches canal water rising and calls out to warn people nearby') },
          { text: q('Mỗi khi mương nước rút cạn, con chim bị khát nên nó mới cất tiếng gọi', 'Whenever the canal drops low, the bird gets thirsty and calls out') }
        ],
        answer: 0,
        reveal: q('Tới nay chưa thấy nghiên cứu nào chứng minh bìm bịp kêu vì con nước. Một cặp bìm bịp giữ khoảng vườn riêng; tiếng kêu trầm vang xa báo chỗ đã có chủ và gọi bạn cặp. Câu của ông bà là nhận xét ngoài bờ sông; muốn biết chắc cần ghi chép.',
          'So far no study proves coucals call because of tides. A pair guards its own garden patch; deep calls announce its space and link the pair. The folk saying is a riverside observation; knowing for sure takes logging.')
      },
      explore: {
        intro: q('Mảnh vườn mẫu nghe 20 hồi kêu mỗi tuần và sáu tình huống ở trò 1 đều là giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The 20-call weekly sample garden and six cases in game 1 are supposed models. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'b8-coucal/lab',
        tasks: [
          { id: 'b8bb-t1', auto: true, text: q('Mở Nghe nhiều hơn hay ít hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Do you hear more or fewer calls? Get 4 cases right on the first guess.') },
          { id: 'b8bb-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8bb-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những thay đổi nào làm số hồi kêu nghe được tăng lên?', 'Answer for yourself, then tick: in game 1, which changes raise the number of calls heard?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Con bìm bịp sống ra sao và kêu để làm gì?', 'How does the coucal live, and why does it call?'),
            items: [
              { svg: figWalkBush, alt: altWalk,
                text: q('Bìm bịp thân đen, cánh nâu đỏ ngắn, bay yếu nên phần lớn thời gian nó đi bộ trong bụi rậm.', 'Black-bodied with short chestnut wings, the coucal flies weakly and spends most of its time walking in brush.') },
              { svg: figPreyCanal, alt: altPrey,
                text: q('Nó ăn ốc, côn trùng, ếch nhái, chuột nhỏ, rắn nhỏ; hay ở gần mương vì có chỗ núp và mồi.', 'It eats snails, insects, frogs, small mice and snakes; canal brush gives it both cover and prey.') },
              { svg: figPairCall, alt: altPair,
                text: q('Một cặp giữ khoảng vườn riêng; tiếng kêu trầm báo chỗ có chủ, hai con hay kêu hoà rất khớp.', 'One pair guards a patch; deep calls mark its space, and the pair often calls in a tight duet.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Bìm bịp họ hàng chim cu nên đẻ nhờ tổ chim khác? Không. Cả hai con tự làm tổ tròn, tự ấp và tự nuôi con.', 'Does the coucal lay eggs in other birds’ nests like a cuckoo? No. Both parents build a domed nest and raise chicks.') },
          {
            type: 'check',
            question: mc('b8bb-c1', 'explain',
              q('Giả sử sáng nào bìm bịp cũng kêu gần 6 giờ, còn giờ nước lớn mỗi ngày trễ hơn hôm trước khoảng 50 phút. Sao có vài hôm trùng rồi lại lệch?',
                'Suppose a coucal calls near 6 a.m. daily while high tide arrives about 50 min later each day. Why do they match for a few days then drift apart?'),
              [
                [q('Vì hôm nào nó nhìn thấy nước lớn thì mới báo, hôm trời còn tối thì nó không thấy', 'Because it calls only when it can see the high water, and on dark days it cannot'),
                  q('Những hôm nước ròng, theo đề nó có kêu không?', 'On low-water mornings, does the question say it stays silent?')],
                [q('Vì giờ nước lớn mỗi ngày chỉ trễ ở ngoài biển, còn trong mương nước luôn đứng yên', 'Because high tide only shifts later out at sea while canal water stays fixed'),
                  q('Con thử viết giờ nước lớn của ba ngày liền nhau. Giờ đó đứng yên hay dời đi?', 'Write the high-water time for three days in a row. Does it stay or move?')],
                [q('Hai việc chạy theo hai nhịp khác nhau, lâu lâu gặp nhau rồi lại lệch ra', 'Two events follow separate rhythms, lining up briefly before drifting apart'),
                  q('Tiếng kêu giữ nhịp cố định gần 6 giờ sáng còn con nước dịch dần mỗi ngày nên chỉ trùng nhau vài hôm rồi lệch.', 'The call stays near 6 a.m. while the tide shifts later daily, so they overlap briefly and then drift.'), true],
                [q('Vì nó đổi giờ kêu theo con nước, nhưng đổi chậm nên có hôm không theo kịp', 'Because it shifts its calling time to follow the tide but sometimes falls behind'),
                  q('Theo đề, giờ kêu của nó mỗi sáng có dời đi không?', 'Does the question say its calling time moves from day to day?')]
              ],
              q('Tiếng kêu buổi sáng gắn với nhịp ngày (gần 6 giờ), còn con nước dịch trễ dần khoảng 50 phút mỗi ngày. Hai nhịp khác nhau nên lâu lâu trùng nhau vài hôm rồi lại tách ra.',
                'Dawn calling follows the daily clock (near 6 AM), while high tide shifts about 50 minutes later each day. Separate rhythms line up for a few days and then drift apart.'),
              { svg: figC1, alt: q('Khung trắng vẽ đồng hồ chỉ 6 giờ cạnh dải mương nước xanh, bên phải là khung dấu hỏi.', 'A white frame showing a 6 o’clock dial beside a blue canal, next to a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Số đo từ nghiên cứu và câu chuyện con nước', 'Field study numbers and the tide question'),
            items: [
              { svg: figRealNum, alt: q('Hai khung số liệu nghiên cứu 1997 ở Ấn Độ: khoảng vườn trung bình 3,8 hecta từ 0,9 tới 7,2; trứng nở sau 15 tới 16 ngày ấp.', 'Two 1997 study boxes: patch averages 3.8 ha from 0.9 to 7.2; eggs hatch after 15 to 16 days.'),
                text: q('Nghiên cứu 1997 ở Ấn Độ: vườn một cặp trung bình 3,8 hecta (0,9–7,2); ấp 15–16 ngày nở.', 'A 1997 India study measured 3.8 ha per pair (0.9–7.2 ha) and 15–16 days to hatch.') },
              { svg: figNoProof, alt: altNoProof,
                text: q('Chưa có nghiên cứu chứng minh nó kêu vì nước lớn; câu ông bà là nhận xét, cần ghi chép.', 'No study proves it calls for high tide; the folk saying is an observation that takes logging.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Tiếng bìm bịp là tiếng khóc hay điềm xui? Không. Đó chỉ là tiếng hai con giữ chỗ và gọi nhau ngoài vườn.', 'Is the coucal’s call a cry or bad omen? No. It is simply two birds guarding their patch and calling each other.') },
          {
            type: 'check',
            question: mc('b8bb-c2', 'real-world',
              q('Giả sử nhóm con muốn biết bìm bịp có kêu nhiều hơn lúc nước lớn không. Cách làm nào chắc nhất?',
                'Suppose your group wants to check whether coucals call more at high tide. Which method is most reliable?'),
              [
                [q('Mỗi giờ từ 5 giờ sáng tới 6 giờ chiều ghi số hồi kêu và mực nước, cùng chỗ, suốt 30 ngày', 'Every hour from 5 a.m. to 6 p.m., log call count and water level at one spot for 30 days'),
                  q('Ghi đủ mọi giờ suốt 30 ngày ở cùng một chỗ sẽ có cả lúc nước lớn lẫn nước ròng để so công bằng.', 'Logging every hour for 30 days at one spot captures both high and low tides fairly.'), true],
                [q('Chỉ ghi lại những lần nào tình cờ nghe bìm bịp kêu mà nhìn ra thấy nước đang lớn', 'Only write down the moments you hear a coucal calling while the water happens to be high'),
                  q('Nếu bỏ qua hết những lúc chim kêu khi nước ròng thì kết quả ghi chép có bị lệch không?', 'If you skip every time the bird calls at low tide, will your record be biased?')],
                [q('Ra bờ mương ngồi nghe đúng một buổi sáng rồi đếm xem chim kêu bao nhiêu hồi', 'Sit by the canal for just one single morning and count how many times the bird calls'),
                  q('Chỉ nghe một buổi sáng có đủ nhiều ngày và đủ cả con nước lớn lẫn nước ròng không?', 'Does a single morning cover enough days and both high and low tides?')],
                [q('Đi hỏi mấy người lớn tuổi trong xóm xem ai tin câu nói đó rồi lấy ý kiến số đông', 'Ask several older neighbours who believes the saying and go with the majority opinion'),
                  q('Hỏi xem bao nhiêu người tin có thay được việc tự đo đếm số hồi kêu và mực nước không?', 'Can polling opinions replace measuring real call counts and water levels?')]
              ],
              q('Muốn kiểm chứng công bằng phải ghi đều đặn cả lúc nước lớn lẫn nước ròng: mỗi giờ từ 5 giờ sáng tới 6 giờ chiều ghi số hồi kêu và mực nước tại cùng một chỗ suốt 30 ngày.',
                'A fair check records both high and low tides: log call counts and water levels every hour from 5 AM to 6 PM at the same spot for 30 days.'),
              { svg: figC2, alt: q('Khung trắng vẽ cuốn sổ ghi chép đặt cạnh dải mương nước xanh, bên phải là khung dấu hỏi.', 'A white frame showing a notebook beside a blue canal, next to a question mark box.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không chui vô bụi rậm, không thò tay vô tổ; có thể có rắn và gai; ra bờ mương phải đi cùng người lớn.', 'Never crawl into brush or reach into a nest—snakes and thorns may hide there; always visit canals with an adult.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hình tóm tắt: bên trái bìm bịp trong bụi rậm; bên phải một cặp kêu hoà, kèm bốn ý chính của bài.', 'Summary diagram: left coucal in brush; right pair calling together, plus four key points.') },
        keyPoints: [
          { svg: figWalkBush, alt: altWalk, text: q('Bìm bịp cánh ngắn bay yếu, hay đi bộ trong bụi rậm.', 'Short-winged and weak-flying, coucals mostly walk in brush.') },
          { svg: figPreyCanal, alt: altPrey, text: q('Nó ăn ốc, côn trùng, chuột nhỏ, rắn nhỏ gần mương.', 'It eats snails, insects, small mice and snakes near canals.') },
          { svg: figPairCall, alt: altPair, text: q('Tiếng kêu trầm giữ khoảng vườn riêng và gọi bạn cặp.', 'Deep calls guard a pair’s garden patch and link mates.') },
          { svg: figNoProof, alt: altNoProof, text: q('Chưa có chứng cứ kêu báo nước lớn; cần ghi chép thật.', 'No proof it announces tides; real logging is needed.') }
        ],
        links: [
          { lesson: 'b8-populations-communities', note: q('Nối với bài Quần thể và quần xã: tính mật độ bìm bịp theo số cặp trên mỗi hecta vườn.', 'Links to Populations and communities: measure coucal density as pairs per hectare.') },
          { lesson: 'b8-ecosystem', note: q('Nối với bài Hệ sinh thái: bìm bịp là mắt xích tiêu thụ gắn với ốc, côn trùng và bụi rậm.', 'Links to Ecosystems: coucals are consumers tied to snails, insects and brush habitats.') }
        ]
      },
      practice: {
        questions: [
          mc('b8bb-p1', 'connect',
            q('Nối với bài Quần thể. Giả sử vườn A rộng 12 hecta có 3 cặp bìm bịp, vườn B rộng 20 hecta có 4 cặp. Vườn nào có mật độ cao hơn?',
              'Link to Populations. Suppose garden A covers 12 ha with 3 coucal pairs and garden B covers 20 ha with 4 pairs. Which has higher density?'),
            [
              [q('Vườn B cao hơn, vì 4 cặp nhiều hơn 3 cặp khi đếm tổng số chim', 'Garden B is higher, because 4 pairs are more than 3 pairs in total'),
                q('Đếm tổng số cặp mới là kích thước; muốn tìm mật độ ta phải chia cho đại lượng nào?', 'Counting total pairs gives size; what must you divide by to find density?')],
              [q('Vườn A cao hơn, vì 3 : 12 = 0,25 cặp/ha, còn vườn B là 0,2 cặp/ha', 'Garden A is higher: 3 / 12 = 0.25 pairs/ha vs 0.2 pairs/ha in B'),
                q('Mật độ vườn A là 0,25 cặp mỗi hecta, lớn hơn 0,2 cặp mỗi hecta của vườn B.', 'Garden A’s density is 0.25 pairs per hectare, higher than 0.2 in garden B.'), true],
              [q('Hai vườn bằng nhau, vì vườn lớn hơn thì tự nhiên phải có nhiều cặp hơn', 'Both gardens are equal, since a larger garden naturally holds more pairs'),
                q('Con thử chia số cặp cho diện tích của từng vườn xem hai thương có bằng nhau không?', 'Try dividing pairs by area for each garden—are the two quotients equal?')],
              [q('Vườn B cao hơn, vì diện tích 20 hecta rộng hơn 12 hecta khá nhiều', 'Garden B is higher, because 20 hectares is much wider than 12 hectares'),
                q('Diện tích nằm ở mẫu số của phép chia mật độ; mẫu lớn hơn có làm mật độ tự tăng không?', 'Area sits in the denominator of density—does a bigger area by itself raise density?')]
            ],
            q('Mật độ bằng số cặp chia diện tích: vườn A là 3 : 12 = 0,25 cặp/ha, cao hơn vườn B là 4 : 20 = 0,2 cặp/ha.',
              'Density equals pairs divided by area: garden A has 3 / 12 = 0.25 pairs/ha, higher than 4 / 20 = 0.2 pairs/ha in garden B.'),
            { svg: figP1, alt: q('Khung trắng vẽ hai mảnh vườn A nhỏ có 3 chấm và B lớn có 4 chấm, bên phải là khung dấu hỏi.', 'A white frame showing smaller plot A with 3 dots and larger plot B with 4 dots, beside a question mark box.') }),
          mc('b8bb-p2', 'find-error',
            q('Bạn Phúc nói: “Vườn nào có bìm bịp thì sạch trơn rắn, khỏi coi chừng nữa.” Phúc nhầm ở đâu?',
              'Phuc says: “Any garden with coucals is completely free of snakes, so no need to watch out.” Where is Phuc wrong?'),
            [
              [q('Bìm bịp hoàn toàn không ăn rắn mà chỉ ăn hạt lúa với trái cây chín trong vườn', 'Coucals never eat snakes and feed only on rice grains and ripe orchard fruit'),
                q('Xem lại thức ăn của bìm bịp: nó có ăn rắn nhỏ không, hay nó chỉ ăn trái cây?', 'Check what coucals eat—do they eat small snakes, or only fruit?')],
              [q('Bìm bịp chỉ ăn được rắn lớn, còn rắn nhỏ nó chừa lại nên vườn vẫn còn rắn', 'Coucals can eat only the large snakes and leave the small ones, so some snakes remain'),
                q('Con xem lại thức ăn của nó: rắn cỡ nào?', 'Look again at what it eats: which size of snake?')],
              [q('Vườn có bìm bịp sẽ kéo thêm nhiều rắn lớn hơn tới sống chung một bụi rậm', 'Gardens with coucals attract even more large snakes to share the same brush'),
                q('Nơi có con vật hay săn mình thì rắn dễ kéo tới thêm không?', 'Would snakes gather where an animal hunts them?')],
              [q('Con ăn mồi chỉ làm mồi bớt đông, không ăn hết; đi vườn vẫn phải coi chừng rắn', 'Predators only lower prey numbers, never wipe them out; still watch for snakes'),
                q('Bìm bịp chỉ làm bớt rắn nhỏ, còn ăn ốc và côn trùng, nên không sạch trơn rắn được.', 'Coucals only curb small snakes while also eating snails and insects, so snakes remain.'), true]
            ],
            q('Trong cân bằng tự nhiên, con ăn mồi chỉ làm con mồi bớt đông chứ không ăn sạch hết; bìm bịp còn ăn ốc, côn trùng, nên đi vườn vẫn phải coi chừng rắn.',
              'In natural balance, predators only reduce prey rather than wiping them out; coucals also eat snails and insects, so you must still watch for snakes.'),
            { svg: figP2, alt: q('Khung trắng vẽ bìm bịp đứng gần con ốc và con rắn nhỏ màu xanh, bên phải là khung dấu hỏi.', 'A white frame showing a coucal near a snail and a small green snake, beside a question mark box.') }),
          mc('b8bb-p3', 'what-if',
            q('Giả sử người ta phát sạch bụi rậm dọc mương, chừa lại mấy cây dừa cao và bãi cỏ thấp. Cặp bìm bịp dễ ra sao, vì sao?',
              'Suppose people clear every bush along the canal, leaving only tall coconut palms and short grass. What will likely happen to the coucal pair, and why?'),
            [
              [q('Dễ bỏ đi chỗ khác, vì mất chỗ núp và làm tổ trong khi nó bay yếu', 'Likely leave elsewhere, losing cover and nest sites while flying weakly'),
                q('Mất bụi rậm là mất nơi núp, nơi kiếm mồi và làm tổ; vì bay yếu nên nó không ở ngọn dừa cao được.', 'Clearing brush removes shelter and nesting cover; being a weak flier, it cannot live atop palms.'), true],
              [q('Ở lại làm tổ luôn trên ngọn cây dừa cao vì trên đó thoáng gió và mát hơn', 'Stay and nest atop the tall coconut palms because it is breezier up there'),
                q('Nhớ lại cánh và lối sống của bìm bịp: nó bay giỏi lên ngọn cây cao hay đi bộ trong bụi thấp?', 'Recall the coucal’s wings and habits: does it soar to tall treetops or walk in low brush?')],
              [q('Đông thêm nhanh hơn, vì bãi cỏ thấp trống trải giúp nó nhìn thấy mồi từ xa', 'Multiply faster, because short open grass lets it spot prey from far away'),
                q('Bãi cỏ trống có cho bìm bịp chỗ ẩn nấp khỏi kẻ thù và chỗ giấu tổ kín không?', 'Does open short grass give a slow-flying bird cover from enemies or a hidden nest site?')],
              [q('Vẫn ở chỗ cũ, vì ốc dưới mương còn nhiều nên nó không cần bụi nữa', 'Stays put, because the canal has many snails, so brush is not needed'),
                q('Ngoài chỗ kiếm mồi, bụi rậm còn cho nó những gì?', 'Apart from food, what else does the brush give it?')]
            ],
            q('Bụi rậm là nơi bìm bịp ẩn nấp, rình mồi và làm tổ kín. Khi phát sạch bụi chỉ còn dừa cao và cỏ thấp, cặp chim bay yếu mất môi trường sống phù hợp nên dễ bỏ đi nơi khác.',
              'Thick brush provides cover, hunting ground and hidden nest sites. With only tall palms and short grass left, the weak-flying pair loses its habitat and is likely to leave.'),
            { svg: figP3, alt: q('Khung trắng vẽ bờ mương chỉ còn hai cây dừa cao và bãi cỏ thấp trống trải, bên phải là khung dấu hỏi.', 'A white frame showing a canal bank with only two tall coconut palms and short bare grass, beside a question mark box.') }),
          {
            id: 'b8bb-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử có 20 tổ, mỗi tổ 3 trứng; 75% số trứng nở; 4/5 số chim non sống tới lúc rời tổ. Bao nhiêu chim non rời tổ?',
              'Suppose 20 nests each hold 3 eggs; 75% of eggs hatch; 4/5 of chicks survive to leave the nest. How many chicks fledge?'),
            figure: { svg: figP4, alt: q('Bốn ô dữ kiện giả sử: 20 tổ, 3 trứng mỗi tổ, nở 75 phần trăm, sống 4/5, cùng ô dấu hỏi số chim non rời tổ.', 'Four supposed tiles: 20 nests, 3 eggs per nest, 75% hatch, 4/5 survive, plus a question mark box.') },
            answer: 36, tolerance: 0, unit: q('con', 'chicks'),
            commonErrors: [
              { value: 45, feedback: q('45 con là số đã nở. Có phải con nào cũng sống tới lúc rời tổ không?', '45 is how many hatched. Did every chick live to leave the nest?') },
              { value: 48, feedback: q('Con đã lấy 4/5 của 60 trứng. Có phải trứng nào cũng nở không?', 'You took 4/5 of all 60 eggs. Did every egg hatch?') },
              { value: 9, feedback: q('9 con là phần sống hay phần không sống? Đề hỏi phần nào?', 'Is 9 the part that lived or the part that did not? Which one is asked?') }
            ],
            wrongFeedback: q('Tổng cộng có bao nhiêu trứng, bao nhiêu trứng nở (75%), rồi 4/5 số chim non nở ra là mấy con?', 'How many eggs in total, how many hatch (75%), and what is 4/5 of the hatched chicks?'),
            hint: q('Tính từng chặng: tổng số trứng, số trứng nở, rồi phần chim non sống tới lúc rời tổ?', 'Work step by step: total eggs, hatched eggs, then chicks surviving to leave the nest?'),
            explain: q('Tổng số trứng là 20 × 3 = 60. Số trứng nở là 60 × 75% = 45 con. Số chim non rời tổ là 45 × 4/5 = 36 con.',
              'Total eggs: 20 × 3 = 60. Hatched chicks: 60 × 75% = 45. Chicks fledging: 45 × 4/5 = 36 chicks.')
          },
          {
            id: 'b8bb-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng sinh sản của cặp bìm bịp theo đúng thứ tự xảy ra.',
              'Put these five breeding stages of a coucal pair in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Cặp chim chọn một bụi rậm', 'The pair picks a thick bush') },
              { text: q('Hai con tha cành lá đan thành tổ tròn có cửa bên hông', 'Both carry twigs and leaves to weave a side-door domed nest') },
              { text: q('Con mái đẻ trứng trắng vô tổ', 'The female lays white eggs in the nest') },
              { text: q('Hai con thay nhau ấp tới khi trứng nở', 'Both parents take turns incubating until eggs hatch') },
              { text: q('Chim non đủ lông rời tổ, chuyền trong bụi', 'Feathered chicks leave the nest and hop in the brush') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Cặp chim chọn bụi rậm trước, rồi đan tổ tròn có cửa hông, sau đó đẻ trứng trắng, thay nhau ấp cho nở, cuối cùng chim non đủ lông rời tổ chuyền trong bụi.',
              'The pair picks a bush, weaves a side-door domed nest, lays white eggs, takes turns incubating, and finally feathered chicks leave to hop in the brush.')
          },
          mc('b8bb-p6', 'real-world',
            q('Bảng ghi bốn mảnh vườn giả sử (bụi rậm 20% tới 70%, ốc 2 tới 12 con mỗi 10 m²). Cần bụi rậm ít nhất 40% và ốc ít nhất 5 con. Chọn mảnh nào?',
              'The table shows four supposed plots (brush 20% to 70%, snails 2 to 12 per 10 m²). We need at least 40% brush and 5 snails. Which plot fits?'),
            [
              [q('Mảnh A, vì bụi rậm tới 70% là dày nhất trong bảng', 'Plot A, because 70% brush is the thickest in the table'),
                q('Mảnh A có nhiều bụi rậm (70%), nhưng số ốc chỉ 2 con có đạt mức ít nhất 5 con không?', 'Plot A has plenty of brush (70%), yet are 2 snails at least 5?')],
              [q('Mảnh B, vì có tới 12 con ốc là nhiều mồi nhất', 'Plot B, because 12 snails is the most food'),
                q('Mảnh B nhiều ốc (12 con), nhưng bụi rậm 20% có đạt yêu cầu ít nhất 40% không?', 'Plot B has 12 snails, yet is 20% brush at least 40%?')],
              [q('Mảnh C, vì bụi rậm 55% và 8 con ốc đều đạt mức', 'Plot C, because 55% brush and 8 snails both fit'),
                q('Mảnh C đạt cả hai điều kiện: bụi rậm 55% (từ 40% trở lên) và 8 con ốc (từ 5 con trở lên).', 'Plot C meets both rules: 55% brush (at least 40%) and 8 snails (at least 5).'), true],
              [q('Mảnh D, vì cả hai mức 30% và 3 con đều không quá lớn hay nhỏ', 'Plot D, because 30% and 3 snails sit near the low middle'),
                q('Con so từng số của Mảnh D với yêu cầu: 30% có đạt 40% không, 3 con có đạt 5 con không?', 'Compare Plot D with both rules: is 30% at least 40%, and are 3 snails at least 5?')]
            ],
            q('Cần đồng thời bụi rậm ít nhất 40% và ốc ít nhất 5 con mỗi 10 m². Mảnh A thiếu ốc (2), Mảnh B thiếu bụi (20%), Mảnh D thiếu cả hai; chỉ Mảnh C (55%, 8 con) đạt yêu cầu.',
              'The rules require at least 40% brush and 5 snails per 10 m². Plot A lacks snails (2), B lacks brush (20%), D fails both; only Plot C (55%, 8) passes both.'),
            { svg: figP6, alt: q('Bảng bốn mảnh vườn giả sử: A 70 phần trăm bụi 2 ốc; B 20 phần trăm 12 ốc; C 55 phần trăm 8 ốc; D 30 phần trăm 3 ốc.', 'Table of four supposed plots: A 70% brush 2 snails; B 20% 12 snails; C 55% 8 snails; D 30% 3 snails.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống giả sử về vườn thưa tiếng bìm bịp, so nơi chim kêu nhiều hơn, và khuyên em nhỏ khi thấy tổ chim.',
          'Three supposed cases on fading coucal calls, comparing calling spots fairly, and advising a sibling who spots a nest.'),
        questions: [
          mc('b8bb-a1', 'real-world',
            q('Giả sử hai vườn sát nhau, bụi rậm như nhau; vườn trái bìm bịp kêu đều, vườn phải từ ngày rải thuốc diệt ốc thì mỗi tuần một thưa. Nghi gì và kiểm sao?',
              'Suppose two adjacent gardens have equal brush; the left hears steady coucal calls, while the right fades weekly after snail bait is spread. What to suspect and test?'),
            [
              [q('Nghi vườn phải bị đổi hướng gió; đo tốc độ gió đúng một buổi trưa rồi kết luận luôn', 'Suspect wind direction changed on the right; measure wind speed one noon and conclude'),
                q('Tiếng kêu thưa dần bắt đầu đúng từ ngày nào? Hôm đó vườn phải có gì mới?', 'From which day did the calls start to fade? What was new on the right that day?')],
              [q('Nghi bụi rậm vườn phải mọc dày quá làm át tiếng kêu; phát sạch hết bụi rồi nghe lại', 'Suspect right bushes grew too thick to hear; clear every bush and listen again'),
                q('Hai vườn có bụi rậm khác nhau không? Phát sạch bụi thì chim ở đâu?', 'Did the brush differ between the gardens? With it gone, where would the birds live?')],
              [q('Nghi bìm bịp sợ mùi đất ẩm vườn phải; bơm cạn hết nước mương trong một tuần xem sao', 'Suspect coucals dislike damp soil on the right; drain the canal dry for one week'),
                q('Bơm cạn mương thì đổi một thứ hay nhiều thứ cùng lúc?', 'Would draining the canal change one thing or many at once?')],
              [q('Nghi ốc chết nên thiếu mồi; ngưng thuốc vườn phải, giữ nguyên mọi thứ, đếm ốc và kêu 3 tháng', 'Suspect dead snails cut prey; stop right bait, keep rest same, log snails and calls 3 months'),
                q('Ngưng rải thuốc ở vườn phải, giữ nguyên các yếu tố khác rồi đếm ốc và hồi kêu ở cả hai vườn suốt 3 tháng là công bằng.', 'Stopping bait on the right while holding everything else constant and logging snails and calls for 3 months checks cleanly.'), true]
            ],
            q('Thuốc diệt ốc làm giảm nguồn mồi chính nên bìm bịp ít lui tới. Kiểm bằng cách ngưng rải thuốc ở vườn phải, giữ nguyên mọi thứ khác, mỗi tuần đếm ốc và hồi kêu ở cả hai vườn suốt 3 tháng.',
              'Snail bait cuts a key food source so coucals visit less. Test by stopping bait on the right, keeping everything else unchanged, and logging snails and calls in both gardens weekly for 3 months.'),
            { svg: figA1, alt: q('Khung trắng chia hai vườn trái và phải có bụi rậm như nhau, vườn trái có sóng tiếng kêu; bên phải là khung dấu hỏi.', 'A white frame splitting left and right gardens with equal brush, sound waves on the left, beside a question mark box.') }),
          mc('b8bb-a2', 'real-world',
            q('Giả sử nhóm con muốn biết bìm bịp kêu nhiều hơn ở bờ mương hay giữa vườn. So sao cho công bằng nhất?',
              'Suppose your group wants to know if coucals call more by the canal or in the garden centre. How do you compare fairly?'),
            [
              [q('Một nhóm nghe ở bờ mương lúc 6 giờ sáng, hôm sau nghe giữa vườn lúc 1 giờ trưa', 'One group listens by the canal at 6 a.m., then in the centre at 1 p.m. next day'),
                q('Nghe khác giờ trong ngày và khác ngày thì làm sao biết chênh lệch do chỗ ngồi hay do giờ?', 'Listening at different hours and days mixes up time of day with location.')],
              [q('Hai nhóm ngồi hai chỗ cùng lúc, cùng số phút, cùng cách đếm, lặp nhiều ngày, đổi chỗ nhau', 'Two groups sit at both spots at once, equal minutes and counting rule, many days, swapping spots'),
                q('Cùng giờ, cùng thời lượng, cùng quy tắc đếm, lặp nhiều ngày và đổi chỗ để tránh lệch tai nghe là công bằng.', 'Same time, duration and counting rule over many days while swapping spots avoids observer bias.'), true],
              [q('Ngồi ở bờ mương nghe 30 phút còn ngồi giữa vườn nghe 10 phút rồi so tổng số hồi kêu', 'Listen 30 min by the canal and 10 min in the garden centre, then compare raw call totals'),
                q('Thời gian nghe ở hai nơi chênh nhau gấp ba thì so tổng số hồi kêu có công bằng không?', 'With listening time three times longer at one spot, can comparing raw totals be fair?')],
              [q('Đứng giữa vườn vỗ tay thật to xem chim ở bờ mương hay giữa vườn kêu đáp lại trước', 'Stand in the centre and clap loudly to see whether canal or centre birds call back first'),
                q('Tiếng kêu sau khi bị vỗ tay có giống tiếng kêu bình thường của chim không?', 'Are calls after a loud clap the same as the birds’ usual calls?')]
            ],
            q('Muốn so công bằng phải cử hai nhóm ngồi bờ mương và giữa vườn cùng lúc, nghe cùng số phút, thống nhất cách đếm một hồi kêu, lặp nhiều ngày và đổi chỗ cho nhau.',
              'For a fair comparison, two groups listen at the canal and centre simultaneously for equal minutes with one counting rule, over several days, swapping spots.'),
            { svg: figA2, alt: q('Khung trắng vẽ bên trái là bờ mương nước, bên phải là bụi rậm giữa vườn, cạnh khung dấu hỏi.', 'A white frame showing a canal bank on the left and garden centre brush on the right, beside a question mark box.') }),
          {
            id: 'b8bb-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ thấy tổ bìm bịp trong bụi rậm, đòi bắt chim non về nuôi. Con trả lời em thế nào?',
              'Your younger sibling spots a coucal nest in the brush and wants to catch a chick to raise at home. What will you say?'),
            figure: { svg: figA3, alt: q('Hình nét xám trung tính vẽ bụi rậm có tổ chim tròn ở giữa, bên phải là khung dấu hỏi.', 'A neutral grey diagram of a bush holding a round nest, beside a question mark box.') },
            points: [
              q('Khuyên em đừng bắt: chim non cần cha mẹ tự đút mồi mới lớn khoẻ được.', 'Tell them not to take it: chicks need both parents feeding them to survive.'),
              q('Nhắc an toàn: bụi rậm có thể có rắn, có gai, không thò tay vào tổ.', 'Remind safety: brush may hide snakes and thorns, so never reach into nests.'),
              q('Rủ em lùi ra xa, đi cùng người lớn, chỉ đứng xa nghe và nhìn.', 'Ask them to step back, stay with an adult, and only watch and listen.')
            ],
            model: q('Em đừng bắt nha! Chim non cần ba mẹ nó đút ốc, sâu mỗi ngày mới sống khoẻ được, mình mang về nó dễ chết lắm. Với lại trong bụi rậm hay có rắn với gai, thò tay vào nguy hiểm. Mình lùi ra xa đi với ngoại, đứng nghe nó kêu thôi em nhé.',
              'Please do not catch it! The chicks need both parents bringing snails and insects to survive. Thick brush can also hide snakes and thorns, so reaching in is unsafe. Let us step back with Grandma and just watch and listen from afar.'),
            explain: q('Câu trả lời tốt ngăn em bắt chim non vì chim cần cha mẹ đút mồi, nhắc nguy hiểm rắn và gai trong bụi rậm, rồi rủ em lùi xa đi cùng người lớn.',
              'A strong answer stops the sibling because chicks need parent care, warns of snakes and thorns in brush, and invites them to step back with an adult.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà: chọn một con chim hay kêu gần nhà (chim sẻ, chích choè hay gà đều được). Ngồi trong nhà hoặc ngoài hiên, mỗi ngày nghe 3 lần, mỗi lần 5 phút (sáng, trưa, chiều) suốt 4 ngày; kẻ bảng ghi số lần kêu và trời nắng hay mưa; viết 2 câu: nó kêu nhiều nhất lúc nào, và 4 ngày đã đủ để nói chắc chưa.',
          'At-home task: pick a bird that calls often near home (sparrow, magpie-robin, or chicken). Sitting indoors or on the porch, listen 3 times a day for 5 minutes each (morning, noon, afternoon) over 4 days; make a table of call counts and sunny/rainy weather; write 2 sentences on when it calls most and whether 4 days are enough to be sure.')
      },
      review: {
        cards: [
          { id: 'b8bb-r1', front: q('Bìm bịp có dáng vẻ và cách di chuyển đặc trưng thế nào?', 'What are the coucal’s main look and way of moving?'),
            back: q('Thân đen, cánh nâu đỏ ngắn, mắt đỏ, đuôi dài, chân to khoẻ; bay yếu nên phần lớn thời gian đi bộ và chui trong bụi rậm.', 'Black body, short chestnut wings, red eyes, long tail and sturdy legs; weak flier that mostly walks inside brush.'),
            figure: { svg: figWalkBush, alt: altWalk } },
          { id: 'b8bb-r2', front: q('Vì sao người ta hay gặp bìm bịp ở bụi rậm gần mương?', 'Why are coucals often found in brush near canals?'),
            back: q('Vì ở đó vừa có bụi rậm kín để núp và làm tổ, vừa có nhiều mồi như ốc, côn trùng, ếch nhái, chuột nhỏ và rắn nhỏ.', 'Because thick brush gives shelter and nest cover, while canal edges hold prey like snails, insects, frogs, small mice and snakes.'),
            figure: { svg: figPreyCanal, alt: altPrey } },
          { id: 'b8bb-r3', front: q('Tiếng kêu “bịp, bịp” của bìm bịp có vai trò chính là gì?', 'What is the main role of the coucal’s deep “boop, boop” call?'),
            back: q('Một cặp giữ khoảng vườn riêng (trung bình 3,8 hecta theo nghiên cứu 1997); tiếng kêu trầm vang xa báo chỗ đã có chủ và hai con kêu hoà với nhau.', 'A pair guards its own patch (averaging 3.8 ha in a 1997 study); deep calls mark the patch and link the pair in a duet.'),
            figure: { svg: figPairCall, alt: altPair } },
          { id: 'b8bb-r4', front: q('Câu “bìm bịp kêu nước lớn” đã được khoa học chứng minh chưa?', 'Has the saying that coucals announce high tide been proven?'),
            back: q('Tới nay chưa có nghiên cứu nào chứng minh bìm bịp kêu vì nước lớn. Đó là một nhận xét ngoài bờ sông; muốn kiểm chứng cần ghi chép đều đặn nhiều ngày.', 'No study so far proves coucals call for high tide. It is a riverside observation; checking it takes steady logging over many days.'),
            figure: { svg: figNoProof, alt: altNoProof } },
          { id: 'b8bb-r5', front: q('Bìm bịp có đẻ nhờ tổ chim khác không, và cần giữ an toàn gì khi gặp tổ?', 'Do coucals lay eggs in other nests, and what safety rule applies near nests?'),
            back: q('Không, cả hai con tự đan tổ tròn có cửa hông, ấp 15–16 ngày và nuôi con. Không chui bụi rậm hay thò tay vô tổ vì có thể có rắn, gai; ra mương đi cùng người lớn.', 'No—both parents weave a side-door domed nest, incubate 15–16 days and raise chicks. Never crawl into brush or touch nests (snakes, thorns); visit canals with an adult.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
