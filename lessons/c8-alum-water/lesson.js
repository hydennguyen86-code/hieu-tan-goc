/* Lesson: c8-alum-water — Phèn chua: sao một nhúm nhỏ làm xô nước sông đục thành trong? /
 * Alum: how does one pinch turn muddy river water clear?:
 * nước sông đục là huyền phù có vô số hạt đất sét rất nhỏ lơ lửng, mang điện cùng dấu nên đẩy
 * nhau và chìm rất chậm; phèn chua là một loại muối chứa nhôm và kali, tan trong nước; phần nhôm
 * phản ứng với nước tạo chất mới màu trắng như keo, không tan (aluminium hydroxide); chất keo kéo
 * các hạt đất dính lại thành cụm như bông, nặng hơn nên chìm xuống đáy thành lớp cặn, phần nước
 * ở trên trong ra; số thật có nguồn: Bộ Y tế (2020) hướng dẫn khoảng 1 g phèn chua cho 20 lít
 * nước, đợi khoảng 30 phút; thí nghiệm nước sông ở Pakistan (Malik, 2018): độ đục giảm từ 250
 * xuống còn khoảng 10 đơn vị độ đục sau 30 phút lắng; an toàn: nước làm trong bằng phèn không
 * uống ngay được, muốn uống phải để người lớn khử khuẩn và đun sôi, không nếm phèn, rửa tay sau
 * khi chạm (bài mở rộng phần Dung dịch, Phản ứng hoá học và Muối, KHTN 8).
 *
 * Kĩ năng đo:
 * - c8-hd-why: c8hd-c1 c8hd-p1 c8hd-p2 c8hd-p3 c8hd-a1
 * - c8-hd-act: c8hd-c2 c8hd-p4 c8hd-p5 c8hd-p6 c8hd-a2 c8hd-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Bộ Y tế, đăng trên Báo Chính phủ, 23/10/2020,
 *   https://baochinhphu.vn/bo-y-te-huong-dan-xu-ly-nuoc-sinh-hoat-mua-mua-bao-102281308.htm [trích]:
 *   1 g phèn chua cho 20 lít nước, hoà tan trước, khuấy đều, đợi khoảng 30 phút; sau đó vẫn phải
 *   khử trùng và đun sôi mới uống được.
 * - Malik, Applied Water Science, 2018,
 *   https://link.springer.com/article/10.1007/s13201-018-0662-5 [trích]:
 *   nước sông và nước mưa ở Lahore, độ đục từ 250 xuống khoảng 10 sau 30 phút lắng; dư phèn thì
 *   hạt đổi dấu điện, nước đục trở lại; pH giảm sau khi thêm phèn.
 * - WaterEngIQ, https://www.youtube.com/watch?v=xlQT9Iq7RRk [đọc phần lớn lời thoại]:
 *   cùng lượng phèn, bình khuấy mạnh suốt thì cụm bông vỡ và nước vẫn đục (chỉ dùng làm nguồn).
 * - Hóa học ABC, https://www.youtube.com/watch?v=TRBUGjRL6HI [đọc trọn phụ đề, tiếng Việt]:
 *   hai ly nước hồ, một ly thêm phèn; có kết tủa trắng, một giờ sau trong; pH giảm nhẹ; không uống.
 * - Science Made Easy, https://www.youtube.com/watch?v=jGDlXba4wfU [đọc trọn lời thoại, tiếng Anh]:
 *   hai ống nước pha đất, một ống có phèn; chiếu tia sáng so độ đục.
 *
 * Quy ước số liệu: bài toán bồn 500 lít và dung dịch phèn 10% ở c8hd-p4, bảng bốn lần thử A–D ở
 * c8hd-p6 (độ đục 4 tới 45, pH 5,2 tới 7), các tình huống c1, c2, p1, p2, p3, a1, a2 và xô mẫu
 * 30 phút ở trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', ORANGE = '#ea580c', SLATE = '#64748b',
    SKY = '#f1f5f9', MUD = '#d6b88c', MUD_DOT = '#92400e', CLEAR = '#e0f2fe',
    SED = '#78350f', ALUM = '#ffffff', FLOC = '#f8fafc';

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
  function bucket(cx, topY, wTop, h, opt) {
    opt = opt || {};
    var wBot = wTop * 0.76;
    var xTL = cx - wTop / 2, xTR = cx + wTop / 2;
    var xBL = cx - wBot / 2, xBR = cx + wBot / 2;
    var botY = topY + h;
    var frac = opt.waterFrac != null ? opt.waterFrac : 0.78;
    var wY = botY - h * frac;
    var tRatio = 1 - frac;
    var xWL = xTL + (xBL - xTL) * tRatio;
    var xWR = xTR + (xBR - xTR) * tRatio;
    var fillCol = opt.neutral ? '#e2e8f0' : (opt.clear ? CLEAR : MUD);
    var borderCol = opt.neutral ? LINE : (opt.bucketCol || SLATE);
    var s = '<polygon points="' + xTL + ',' + topY + ' ' + xTR + ',' + topY + ' ' + xBR + ',' + botY + ' ' + xBL + ',' + botY + '" fill="#ffffff" stroke="none"/>' +
      '<polygon points="' + xWL + ',' + wY + ' ' + xWR + ',' + wY + ' ' + xBR + ',' + botY + ' ' + xBL + ',' + botY + '" fill="' + fillCol + '" stroke="none"/>';
    if (opt.sediment) {
      var sH = Math.max(8, h * 0.16);
      var sY = botY - sH;
      var sRatio = 1 - sH / h;
      var xSL = xTL + (xBL - xTL) * sRatio;
      var xSR = xTR + (xBR - xTR) * sRatio;
      s += '<polygon points="' + xSL + ',' + sY + ' ' + xSR + ',' + sY + ' ' + xBR + ',' + botY + ' ' + xBL + ',' + botY + '" fill="' + (opt.neutral ? SLATE : SED) + '" stroke="none"/>';
    }
    if (!opt.clear && !opt.neutral) {
      var pts = [[-0.24, 0.25], [0.16, 0.22], [-0.08, 0.45], [0.22, 0.52], [-0.20, 0.68], [0.05, 0.72], [0.18, 0.78], [-0.04, 0.28]];
      pts.forEach(function (pt) {
        s += dot(cx + pt[0] * wBot, wY + pt[1] * (botY - wY - (opt.sediment ? h * 0.18 : 4)), 2.2, MUD_DOT);
      });
    }
    if (opt.flocs) {
      var fpts = [[-0.18, 0.36], [0.14, 0.42], [-0.04, 0.62], [0.16, 0.68]];
      fpts.forEach(function (fp) {
        var fx = cx + fp[0] * wBot, fy = wY + fp[1] * (botY - wY - 6);
        s += dot(fx, fy, 6.5, FLOC, SLATE, 1.1) + dot(fx - 2, fy + 1, 1.8, MUD_DOT) + dot(fx + 2, fy - 1, 1.6, MUD_DOT);
      });
    }
    if (opt.chunkBottom) {
      s += alumChunk(cx, botY - 12, 0.85);
    }
    s += '<polygon points="' + xTL + ',' + topY + ' ' + xTR + ',' + topY + ' ' + xBR + ',' + botY + ' ' + xBL + ',' + botY + '" fill="none" stroke="' + borderCol + '" stroke-width="2.6" stroke-linejoin="round"/>';
    return s;
  }
  function alumChunk(cx, cy, sc) {
    var k = sc || 1;
    var pts = [
      (cx - 10 * k) + ',' + (cy - 4 * k),
      (cx - 3 * k) + ',' + (cy - 10 * k),
      (cx + 9 * k) + ',' + (cy - 7 * k),
      (cx + 12 * k) + ',' + (cy + 3 * k),
      (cx + 3 * k) + ',' + (cy + 10 * k),
      (cx - 9 * k) + ',' + (cy + 7 * k)
    ].join(' ');
    return '<polygon points="' + pts + '" fill="' + ALUM + '" stroke="' + SLATE + '" stroke-width="1.8" stroke-linejoin="round"/>' +
      path('M' + (cx - 3 * k) + ',' + (cy - 10 * k) + ' L' + (cx + 1 * k) + ',' + (cy + 1 * k) + ' L' + (cx + 12 * k) + ',' + (cy + 3 * k), '#cbd5e1', 1.2);
  }
  function checkMark(cx, cy) {
    return path('M' + (cx - 8) + ',' + cy + ' L' + (cx - 2) + ',' + (cy + 6) + ' L' + (cx + 10) + ',' + (cy - 7), GREEN, 3, ' stroke-linecap="round" stroke-linejoin="round"');
  }

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (phút|giờ|lần|ly|lít|câu|g|gam|chai)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (min|minutes?|h|times|cups?|L|cases?|g|bottles?)(?![a-z²³])/g, '$1\u00a0$2');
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
    bucket(82, 54, 78, 86, { clear: false }) +
    alumChunk(156, 76, 1.1) +
    go(194, 92, 222, 92, SURF, 5) +
    rect(230, 18, 156, 148, SKY, LINE, 2, 10) +
    bucket(308, 54, 78, 86, { clear: true, sediment: true }) +
    same(308, 44, '?', RED, 28) +
    lab(101, 202, 'đục + phèn', 'muddy + alum', BLUE) +
    lab(300, 202, 'trong + bùn', 'clear + mud', RED),
    238
  );

  /* ---------- learning part 1: clay repels, alum dissolves, gel forms, flocs sink ---------- */
  var figClayRepel = card(
    rect(16, 20, 368, 148, '#fefce8', AMBER, 2, 10) +
    dot(118, 92, 16, MUD_DOT, LINE, 1.8) + path('M110,92 H126', '#ffffff', 3.5, ' stroke-linecap="round"') +
    dot(282, 92, 16, MUD_DOT, LINE, 1.8) + path('M274,92 H290', '#ffffff', 3.5, ' stroke-linecap="round"') +
    S.arrow(176, 92, 142, 92, RED, 3.5) +
    S.arrow(224, 92, 258, 92, RED, 3.5) +
    lab(200, 210, 'hạt đất cùng dấu đẩy nhau', 'same-charge grains repel', AMBER),
    250
  );

  var figAlumGel = card(
    rect(16, 20, 168, 148, SKY, LINE, 2, 10) +
    bucket(100, 48, 82, 86, { clear: true }) +
    alumChunk(100, 74, 1.0) +
    path('M200,14 V172', '#cbd5e1', 2) +
    rect(216, 20, 168, 148, SKY, LINE, 2, 10) +
    bucket(300, 48, 82, 86, { flocs: true }) +
    lab(100, 210, 'phèn tan ra', 'alum dissolves', BLUE) +
    lab(300, 210, 'keo trắng', 'white gel', SURF),
    250
  );

  var figFlocSink = card(
    rect(16, 20, 168, 148, SKY, LINE, 2, 10) +
    bucket(100, 48, 82, 86, { flocs: true }) +
    S.arrow(156, 66, 156, 122, BLUE, 3.5) +
    path('M200,14 V172', '#cbd5e1', 2) +
    rect(216, 20, 168, 148, '#f0fdf4', GREEN, 2, 10) +
    bucket(300, 48, 82, 86, { clear: true, sediment: true }) +
    checkMark(354, 48) +
    lab(100, 210, 'cụm chìm', 'flocs sink', BLUE) +
    lab(300, 210, 'trên trong', 'top clears', GREEN),
    250
  );

  /* ---------- learning part 2: figRealNum (exact 208 layout), safe use ---------- */
  var figRealNum = card(
    lab(200, 34, 'Số đo từ nguồn đáng tin', 'Measured data', BLUE) +
    rect(14, 62, 372, 58, '#e0f2fe', SURF, 2, 10) +
    lab(200, 86, '1 g / 20 lít, đợi 30 phút', '1 g / 20 L, wait 30 min', INK) +
    rect(14, 132, 372, 58, '#fef3c7', AMBER, 2, 10) +
    lab(200, 154, 'Độ đục 250 → ~10', 'Turbidity 250 → ~10', INK),
    208
  );

  var figSafeBoil = card(
    rect(16, 20, 168, 148, SKY, LINE, 2, 10) +
    bucket(100, 48, 82, 86, { clear: true, sediment: true }) +
    path('M200,14 V172', '#cbd5e1', 2) +
    rect(216, 20, 168, 148, '#fef2f2', RED, 2, 10) +
    /* Simple pot on heat waves */
    rect(256, 76, 88, 52, '#cbd5e1', LINE, 2, 6) +
    path('M276,66 Q276,52 282,46 M300,66 Q300,52 306,46 M324,66 Q324,52 330,46', SLATE, 2.2, ' stroke-linecap="round"') +
    lab(100, 210, 'chưa sạch', 'not safe yet', AMBER) +
    lab(300, 210, 'khử khuẩn', 'disinfect', RED),
    250
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 18, 168, 108, SKY, LINE, 2, 10) +
    bucket(100, 32, 74, 78, { flocs: true }) +
    rect(216, 18, 168, 108, SKY, LINE, 2, 10) +
    bucket(300, 32, 74, 78, { clear: true, sediment: true }) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'keo gom đất', 'gel traps clay', BLUE) +
    lab(300, 168, 'cụm chìm đáy', 'flocs settle', GREEN) +
    lab(100, 228, '1 g / 20 lít', '1 g / 20 L', AMBER) +
    lab(300, 228, 'không uống', 'do not drink', RED),
    274
  );

  /* ---------- question figures (NEUTRAL, NO green option highlight, NO answers shown) ---------- */
  var figC1 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    bucket(123, 52, 86, 88, { clear: false }) +
    /* Stirring rod + swirl arrows */
    path('M136,28 L118,124', LINE, 3.2, ' stroke-linecap="round"') +
    path('M82,42 Q123,28 164,42', SLATE, 2.2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'khuấy mạnh suốt: sao đục?', 'stirred hard: why muddy?', BLUE),
    246
  );

  var figC2 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    bucket(74, 62, 62, 72, { clear: false }) +
    alumChunk(74, 44, 0.72) +
    bucket(172, 62, 62, 72, { clear: false }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'cách thử nào chắc nhất?', 'which test is most reliable?', BLUE),
    246
  );

  /* figP1 (connect to c8-salts): 4 neutral jars on shelf + ? */
  var figP1 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    rect(26, 48, 42, 62, '#f8fafc', LINE, 1.8, 5) +
    rect(76, 48, 42, 62, '#f8fafc', LINE, 1.8, 5) +
    rect(126, 48, 42, 62, '#f8fafc', LINE, 1.8, 5) +
    rect(176, 48, 42, 62, '#f8fafc', LINE, 1.8, 5) +
    same(47, 88, '1', INK, 22) + same(97, 88, '2', INK, 22) +
    same(147, 88, '3', INK, 22) + same(197, 88, '4', INK, 22) +
    path('M22,114 H224', LINE, 2.5) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'chất nào là muối?', 'which one is a salt?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    bucket(123, 66, 84, 78, { clear: false }) +
    alumChunk(96, 42, 0.85) + alumChunk(123, 38, 0.9) + alumChunk(150, 42, 0.85) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bỏ cả nắm có trong hơn?', 'does a handful clear better?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    bucket(123, 58, 84, 82, { clear: true }) +
    alumChunk(123, 38, 0.85) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nước biển có bớt mặn?', 'does seawater taste less salty?', BLUE),
    246
  );

  /* figP4 (numeric): 4 tiles + ? box, ZERO answer/errors (250, 25, 2.5, 50) */
  var figP4 = card(
    rect(8, 14, 186, 64, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(101, 38, 'bồn 500 lít', '500 L tank', BLUE) +
    rect(206, 14, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(299, 38, '1 g / 20 lít', '1 g / 20 L', AMBER) +
    rect(8, 88, 186, 64, '#f1f5f9', SLATE, 2, 10, ' class="p4-tile"') +
    lab(101, 112, 'phèn 10%', '10% alum', INK) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' class="p4-tile"') +
    lab(299, 112, 'tìm số gam', 'find grams', SLATE) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'cần bao nhiêu gam dung dịch?', 'how many grams of solution?', RED),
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
      ['A', '4', '5,2', '5.2'],
      ['B', '45', '7', '7'],
      ['C', '8', '6,5', '6.5'],
      ['D', '30', '5,6', '5.6']
    ];
    var s = lab(52, 28, 'Lần', 'Trial', INK) +
      lab(180, 28, 'Độ đục', 'Turbidity', BLUE) +
      lab(320, 28, 'pH', 'pH', RED) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#94a3b8', 1.4, 6, ' class="batch-row" data-trial="' + r[0] + '" data-turb="' + r[1] + '" data-ph="' + r[3] + '"') +
        same(52, y0 + 37, r[0], INK) +
        same(180, y0 + 37, r[1], INK) +
        lab(320, y0 + 24, r[2], r[3], INK);
    });
    return card(s + lab(200, 340, 'chọn lần thử nào?', 'which trial fits?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    bucket(72, 42, 68, 72, { clear: true, sediment: true }) +
    bucket(172, 42, 68, 72, { clear: false, chunkBottom: true }) +
    lab(72, 134, 'trái', 'left', BLUE) +
    lab(172, 134, 'phải', 'right', SLATE) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'what cause, how to test?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    bucket(72, 44, 68, 70, { clear: false }) +
    bucket(172, 44, 68, 70, { clear: false }) +
    lab(72, 134, 'ấm', 'warm', ORANGE) +
    lab(172, 134, 'mát', 'cool', BLUE) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so nước ấm và mát sao?', 'how to compare fairly?', BLUE),
    246
  );

  /* figA3 (open): STRICTLY NEUTRAL monochrome diagram, NO answer leaked */
  var figA3 = card(
    rect(24, 24, 204, 138, '#f8fafc', LINE, 2, 10) +
    bucket(126, 48, 86, 88, { clear: true, sediment: true, neutral: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 198, 'con trả lời em thế nào?', 'what will you tell them?', INK),
    238
  );

  var altClay = q('Hai hạt đất sét nâu mang dấu trừ giống nhau đẩy nhau ra hai phía theo hai mũi tên đỏ.',
    'Two brown clay particles carrying the same minus sign repel each other along two red arrows.');
  var altGel = q('Bên trái là xô nước có cục phèn trắng đang tan; bên phải là xô xuất hiện những cụm keo trắng đục dính hạt đất.',
    'Left: bucket with a white alum chunk dissolving; right: bucket forming cloudy white gel clumps catching soil grains.');
  var altSink = q('Bên trái các cụm bông chìm xuống theo mũi tên xanh; bên phải phần nước trên trong veo, dưới đáy có lớp bùn nâu đậm.',
    'Left: white flocs sinking along a blue arrow; right: clear water on top with a dark brown mud layer at the bottom.');
  var altSafe = q('Bên trái là xô nước đã lắng trong nhưng chưa uống ngay được; bên phải là nồi đun sôi để khử khuẩn.',
    'Left: settled clear water not yet safe to drink; right: a boiling pot for disinfection.');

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
    id: 'c8-alum-water',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Dung dịch và Muối. Sao một nhúm phèn chua làm xô nước sông đục trong veo?',
      'An extension on Solutions and Salts. How does one pinch of alum clear muddy river water?'),
    terms: [
      q('dung dịch', 'solution'),
      q('chất tan', 'solute'),
      q('nồng độ phần trăm', 'mass percent concentration'),
      q('muối', 'salt'),
      q('kết tủa', 'precipitate'),
      q('chất không tan', 'insoluble substance'),
      q('phản ứng hoá học', 'chemical reaction'),
      q('chất mới', 'new substance'),
      q('huyền phù', 'suspension'),
      q('pH', 'pH'),
      q('acid', 'acid')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Hóa học ABC', verified: '2027-01-01', title: q('Làm trong nước hồ bằng phèn chua', 'Clearing pond water with alum (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=TRBUGjRL6HI' },
      { kind: 'video', lang: 'en', source: 'Science Made Easy', verified: '2027-01-01', title: q('Hai ống nước đục, một ống có phèn (tiếng Anh)', 'Cleaning dirty water using alum'), url: 'https://www.youtube.com/watch?v=jGDlXba4wfU' }
    ],
    steps: {
      hook: {
        scenario: q('Mùa nước nổi, con về nhà bà ở miền Tây. Nước sông múc lên đục như cà phê sữa. Bà lấy cục trắng trong như đường phèn hoà vô ca nước rồi đổ vô xô, khuấy mấy vòng, đậy lại. Nửa giờ sau mở nắp: nước trên trong veo, đáy có lớp bùn.',
          'During flood season, you visit Grandma in the Mekong Delta. River water looks like milky coffee. She dissolves a clear white crystal in a mug, pours it into the bucket, stirs a few turns, and covers it. Half an hour later the top is clear with mud at the bottom.'),
        prompt: q('Để xô nước đục qua đêm nó vẫn còn đục, sao chỉ một chút phèn chua lại làm nước trong lẹ vậy?',
          'Left overnight the muddy bucket stays cloudy—how does just a pinch of alum clear it so fast?'),
        figure: { svg: figHook, alt: q('Bên trái là xô nước sông nâu đục kèm cục phèn trắng; mũi tên chỉ sang xô nước trong có lớp bùn nâu dưới đáy kèm dấu hỏi.',
          'Left: bucket of muddy brown river water with a white alum chunk; an arrow points to a clear bucket with bottom mud and a question mark.') },
        options: [
          { text: q('Phèn phản ứng với nước tạo chất keo gom hạt đất thành cụm chìm xuống đáy', 'Alum reacts with water to make a gel that clumps clay to sink') },
          { text: q('Phèn chua làm toàn bộ các hạt đất sét tan biến hẳn vào trong nước thành dung dịch', 'Alum dissolves every clay grain completely into the water as a clear solution') },
          { text: q('Phèn chua nặng hơn nước nên khi chìm nó đè hết các hạt đất xuống đáy xô', 'Alum is heavier than water, so as it sinks it presses all the soil grains to the bottom') }
        ],
        answer: 0,
        reveal: q('Nước sông đục là huyền phù có vô số hạt đất sét rất nhỏ đẩy nhau nên chìm rất chậm. Phèn chua tan vào nước tạo một chất keo trắng không tan, kéo các hạt đất dính thành cụm bông nặng hơn rồi chìm xuống đáy.',
          'Muddy river water is a suspension of tiny clay grains that repel each other and sink slowly. Dissolved alum forms an insoluble white gel that clumps the grains so they sink to the bottom.')
      },
      explore: {
        intro: q('Xô mẫu trong sau 30 phút và sáu tình huống ở trò 1 đều là giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The 30-minute sample bucket and six cases in game 1 are supposed models. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'c8-alum-water/lab',
        tasks: [
          { id: 'c8hd-t1', auto: true, text: q('Mở Nước trong mau hơn hay lâu hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the water clear faster or slower? Get 4 cases right on the first guess.') },
          { id: 'c8hd-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'c8hd-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những thay đổi nào giúp cụm bông tới đáy mau hơn?', 'Answer for yourself, then tick: in game 1, which changes let flocs reach the bottom sooner?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Một nhúm phèn chua làm gì bên trong xô nước đục?', 'What does a pinch of alum do inside the muddy bucket?'),
            items: [
              { svg: figClayRepel, alt: altClay,
                text: q('Nước sông đục là **huyền phù**: hạt đất sét nhỏ mang điện cùng dấu đẩy nhau nên chìm rất chậm.', 'Muddy river water is a **suspension**: tiny clay grains carry like charges, repel each other, and sink very slowly.') },
              { svg: figAlumGel, alt: altGel,
                text: q('Phèn chua là một loại **muối** chứa nhôm và kali, tan trong nước tạo **chất mới** dạng keo trắng **không tan**.', 'Alum is a **salt** with aluminium and potassium; in water it makes a **new**, **insoluble** white gel.') },
              { svg: figFlocSink, alt: altSink,
                text: q('Chất keo (aluminium hydroxide) gom hạt đất thành cụm bông nặng hơn, chìm xuống đáy; khuấy mấy vòng rồi để yên.', 'That gel (aluminium hydroxide) clumps soil into heavier flocs that sink; stir a few turns, then leave it still.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Phèn làm bùn tan mất? Không. Bùn không hề tan, mà gom lại thành cụm nặng rồi chìm xuống lớp cặn dưới đáy xô.', 'Does alum dissolve the mud away? No. The mud does not dissolve; it gathers into heavy clumps and settles at the bottom.') },
          {
            type: 'check',
            question: mc('c8hd-c1', 'explain',
              q('Giả sử anh Hai sợ phèn chưa đều nên khuấy thật mạnh suốt cả nửa giờ. Nước vẫn đục, toàn hạt li ti. Vì sao?',
                'Suppose your brother fears the alum is uneven and stirs hard for the whole half hour. The water stays muddy with tiny grains. Why?'),
              [
                [q('Khuấy quá lâu làm phèn không gặp được hạt đất nên chất keo không hề có', 'Stirring so long keeps alum away from the soil, so no gel ever forms at all'),
                  q('Khuấy làm phèn và hạt đất gặp nhau nhiều hơn hay ít hơn?', 'Does stirring bring the alum and the soil together more, or less?')],
                [q('Khuấy lâu làm nước ấm lên nên phèn đã tan lại đóng thành cục như cũ', 'Long stirring warms the water, so dissolved alum turns back into lumps'),
                  q('Khi nước ấm lên một chút, chất đã tan thường tan dễ hơn hay khó hơn?', 'When water gets a little warmer, does a solid usually dissolve more easily or less?')],
                [q('Cụm bông vừa dính lại đã bị khuấy vỡ ra nên không đủ to để chìm', 'Clumps break apart as soon as they form, staying too small to sink'),
                  q('Chất keo vừa kéo hạt đất dính lại thì lực khuấy mạnh đánh vỡ cụm bông thành hạt nhỏ li ti nên không chìm được.', 'Strong stirring tears newly formed flocs back into tiny bits before they can grow heavy enough to sink.'), true],
                [q('Khuấy mạnh làm các hạt đất sét biến thành chất tan trong nước suốt nửa giờ', 'Hard stirring turns clay grains into a dissolved solute for the whole half hour'),
                  q('Nếu đất đã tan hết thì nước còn thấy hạt li ti không?', 'If the clay had dissolved, would you still see tiny grains?')]
              ],
              q('Chất keo chỉ gom hạt đất thành cụm to khi nước yên sau vài vòng khuấy nhẹ. Khuấy mạnh suốt nửa giờ đánh vỡ các cụm bông mới hình thành nên hạt cứ lơ lửng mãi.',
                'The gel builds large clumps only when the water rests after gentle mixing. Continuous hard stirring breaks flocs apart so particles stay suspended.'),
              { svg: figC1, alt: q('Khung trắng vẽ xô nước sông nâu đục có que khuấy quay mạnh ở giữa, bên phải là khung dấu hỏi.', 'A white frame showing a muddy bucket being stirred briskly with a rod, beside a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Số đo thật và nguyên tắc an toàn với nước đánh phèn', 'Measured figures and safety rules for alum-treated water'),
            items: [
              { svg: figRealNum, alt: q('Hai khung số liệu: Bộ Y tế hướng dẫn 1 gam phèn cho 20 lít nước, đợi 30 phút; thí nghiệm độ đục giảm từ 250 xuống khoảng 10 sau 30 phút.', 'Two data boxes: 1 g alum per 20 L, wait 30 min; river water turbidity fell from 250 to about 10 after 30 min.'),
                text: q('Hướng dẫn 2020 dùng khoảng 1 g phèn cho 20 lít nước; thí nghiệm 2018 giảm độ đục từ 250 xuống ~10.', 'The 2020 guide uses about 1 g alum per 20 L; a 2018 test cut turbidity from 250 down to ~10.') },
              { svg: figSafeBoil, alt: altSafe,
                text: q('Nước đã lắng trong mới bỏ được phần lớn bùn đất; muốn uống vẫn phải khử khuẩn và đun sôi.', 'Settled clear water removes most mud, yet drinking water still requires disinfection and boiling.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nước đã trong veo là uống ngay được? Không. Phèn chỉ kéo bùn đất chìm xuống, không diệt hết các vi khuẩn nhỏ.', 'Is crystal-clear alum water safe to drink right away? No. Alum settles mud but does not kill tiny germs.') },
          {
            type: 'check',
            question: mc('c8hd-c2', 'real-world',
              q('Giả sử nhóm con muốn biết nước trong là nhờ phèn hay chỉ nhờ để yên. Cách thử nào chắc nhất?',
                'Suppose your group wants to test whether alum or simply letting water stand clears it. Which test is best?'),
              [
                [q('5 ly có phèn, 5 ly không phèn, cùng nước sông, khuấy và đợi 30 phút, đọc chữ sau ly', '5 cups with alum and 5 without, same river water, stir evenly, wait 30 min, read print behind'),
                  q('Có nhóm đối chứng không phèn, giữ giống nguồn nước, cách khuấy, thời gian 30 phút và lặp 5 ly mỗi nhóm là công bằng.', 'Having a no-alum control with identical river water, stirring, 30-minute wait, and 5 cups each gives a fair test.'), true],
                [q('Pha đúng 1 ly nước sông có phèn, đợi nửa giờ thấy nước trong veo là kết luận ngay', 'Prepare just 1 cup of river water with alum, wait half an hour, see it clear and conclude'),
                  q('Không có ly không phèn để so cùng lúc thì làm sao biết để yên một mình có tự trong không?', 'Without a no-alum cup beside it, how can you tell whether standing alone would clear it too?')],
                [q('Dùng nước sông cho ly có phèn và dùng nước máy sạch cho ly không phèn để so', 'Use muddy river water for the alum cup and clean tap water for the no-alum cup to compare'),
                  q('Hai ly dùng hai nguồn nước khác hẳn nhau ngay từ đầu thì phép so sánh có công bằng không?', 'If both cups start with completely different water sources, can the comparison be fair?')],
                [q('Hỏi người bán phèn ở chợ xem nước trong nhờ phèn hay nhờ để yên rồi ghi kết quả', 'Ask the alum seller at the market whether alum or standing clears it and record that'),
                  q('Lời kể của người bán có thay được thí nghiệm có đối chứng tự quan sát không?', 'Can a seller’s word replace a controlled observation you test yourself?')]
              ],
              q('Phép thử công bằng cần hai nhóm lấy từ cùng xô nước sông: 5 ly có phèn và 5 ly không phèn, khuấy như nhau, đợi cùng 30 phút rồi cùng đọc hàng chữ đặt sau ly.',
                'A fair test splits water from the same bucket into 5 cups with alum and 5 without, stirs identically, waits 30 minutes, and checks a line of print behind each cup.'),
              { svg: figC2, alt: q('Hai xô nước sông giống nhau ở bên trái, một xô có cục phèn phía trên, xô kia không có; bên phải là khung dấu hỏi.', 'Two identical river-water buckets on the left, one with an alum crystal above and one without; a question mark box on the right.') })
          },
          { type: 'callout', kind: 'warning', text: q('Nước làm trong bằng phèn KHÔNG uống ngay được, muốn uống phải để người lớn khử khuẩn và đun sôi; không nếm phèn, rửa tay sau chạm.', 'Alum-cleared water is NOT safe to drink right away—adults must disinfect and boil it; never taste alum and wash hands.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hình tóm tắt: bên trái xô nước tạo cụm bông keo gom hạt đất; bên phải xô nước đã trong có lớp bùn đáy, kèm bốn ý chính.', 'Summary diagram: left bucket showing white flocs trapping clay; right bucket clear with bottom mud, plus four key points.') },
        keyPoints: [
          { svg: figClayRepel, alt: altClay, text: q('Hạt đất sét mang điện cùng dấu đẩy nhau nên lơ lửng.', 'Like-charged clay grains repel each other and stay suspended.') },
          { svg: figAlumGel, alt: altGel, text: q('Phèn tan tạo chất keo trắng không tan gom hạt đất.', 'Alum dissolves to form white insoluble gel that traps clay.') },
          { svg: figFlocSink, alt: altSink, text: q('Cụm bông nặng chìm xuống đáy làm phần trên trong ra.', 'Heavy flocs sink to the bottom so the top water clears.') },
          { svg: figSafeBoil, alt: altSafe, text: q('Nước trong chưa uống ngay được, phải khử khuẩn, đun sôi.', 'Clear water is not drinkable yet; disinfect and boil it.') }
        ],
        links: [
          { lesson: 'c8-salts', note: q('Nối với bài Muối: phèn chua là một muối tan có kim loại và gốc sulfate, tạo kết tủa khi phản ứng với nước.', 'Links to Salts: alum is a soluble salt of metals and sulfate that forms an insoluble precipitate in water.') },
          { lesson: 'c8-solutions', note: q('Nối với bài Dung dịch: pha dung dịch phèn theo nồng độ phần trăm giúp chia đúng lượng chất tan cho từng bồn nước.', 'Links to Solutions: using mass percent concentration lets you measure the right alum solute for any tank.') }
        ]
      },
      practice: {
        questions: [
          mc('c8hd-p1', 'connect',
            q('Nối với bài Muối. Giả sử trên kệ có bốn lọ: phèn chua KAl(SO₄)₂·12H₂O, vôi tôi Ca(OH)₂, giấm CH₃COOH, khí oxygen O₂. Chất nào là muối và dựa vào đâu?',
              'Link to Salts. Suppose a shelf holds four jars: alum KAl(SO₄)₂·12H₂O, slaked lime Ca(OH)₂, vinegar CH₃COOH, and oxygen O₂. Which is a salt and why?'),
            [
              [q('Vôi tôi Ca(OH)₂, vì có kim loại canxi đi với nhóm OH', 'Slaked lime Ca(OH)₂, because calcium metal pairs with an OH group'),
                q('Kim loại đi với nhóm hydroxide (-OH) thuộc loại hợp chất nào: base hay muối?', 'A metal paired with hydroxide (-OH) belongs to which class: base or salt?')],
              [q('Phèn chua, vì có kim loại kali, nhôm đi với gốc sulfate của acid', 'Alum, because potassium and aluminium metals pair with sulfate'),
                q('Muối gồm kim loại đi với gốc acid; phèn chua có kim loại K, Al liên kết với gốc sulfate (=SO₄).', 'A salt pairs metal with an acid radical; alum pairs K and Al metals with the sulfate radical (=SO₄).'), true],
              [q('Giấm CH₃COOH, vì là chất lỏng có vị chua giống tên phèn chua', 'Vinegar CH₃COOH, because it is a sour liquid like alum’s name'),
                q('Một chất có vị chua thì đã đủ để gọi là muối chưa? Con nhìn vào thành phần của nó nhé?', 'Is a sour taste enough to call something a salt? What is it made of?')],
              [q('Khí oxygen O₂, vì oxygen có mặt trong mọi muối ở phòng thí nghiệm', 'Oxygen gas O₂, because oxygen appears inside many lab salts'),
                q('Oxygen O₂ là đơn chất khí chỉ gồm một nguyên tố, có cả kim loại lẫn gốc acid không?', 'Oxygen O₂ is an element made of one kind of atom—does it have a metal and acid radical?')]
            ],
            q('Theo bài Muối, muối gồm kim loại (hoặc nhóm NH₄) liên kết với gốc acid. Trong bốn lọ, chỉ phèn chua KAl(SO₄)₂·12H₂O có kim loại K, Al đi với gốc sulfate của acid.',
              'From the Salts lesson, a salt combines metal (or NH₄) with an acid radical. Only alum KAl(SO₄)₂·12H₂O pairs K and Al metals with the sulfate radical.'),
            { svg: figP1, alt: q('Khung trắng vẽ bốn lọ đánh số 1, 2, 3, 4 đặt trên kệ ngang, bên phải là khung dấu hỏi.', 'A white frame showing four numbered jars 1, 2, 3, 4 on a shelf, beside a question mark box.') }),
          mc('c8hd-p2', 'find-error',
            q('Giả sử bạn Huy nói: “Một nhúm phèn nhỏ mà trong vậy, bỏ nguyên một nắm lớn vô xô thì nước chắc chắn càng trong hơn.” Huy nhầm ở đâu?',
              'Suppose Huy says: “One small pinch clears it so well, so tossing in a whole big handful will surely make it even clearer.” Where is Huy wrong?'),
            [
              [q('Bỏ cả nắm thì phèn tan không hết, các cục phèn nằm che mất lớp bùn', 'With a handful, some alum stays solid and the lumps hide the mud layer'),
                q('Nếu phèn chỉ nằm che lớp bùn thì nước phía trên đục hay trong?', 'If the alum only hid the mud, would the water above be cloudy or clear?')],
              [q('Bỏ cả nắm vẫn trong hơn, chỉ có điều phải đợi lâu hơn nửa giờ thôi', 'A handful still clears it better; you only need to wait longer than half an hour'),
                q('Hạt đất mang điện cùng dấu thì đẩy nhau. Thêm quá nhiều phèn có thể làm dấu điện ấy ra sao?', 'Grains with like charges repel. What might far too much alum do to that charge?')],
              [q('Bỏ nhiều phèn hơn thì phèn không còn tan được chút nào vào nước sông', 'Adding more alum stops any of the alum from dissolving in river water'),
                q('Trong ca nước của bà, phèn có tan được không? Vậy còn chuyện gì khác xảy ra khi dư phèn?', 'Did alum dissolve in Grandma’s jug? So what else might too much alum do?')],
              [q('Dư phèn làm hạt đổi dấu điện, lại đẩy nhau khiến nước đục lại, chua hơn', 'Excess alum reverses particle charge so they repel again, cloudier and more acidic'),
                q('Khi dư phèn quá mức, các hạt mang điện dấu ngược lại và tiếp tục đẩy nhau làm nước đục trở lại, đồng thời nước chua hơn.', 'Too much alum flips the particle charge so grains repel again, making the water cloudy again and more acidic.'), true]
            ],
            q('Dùng quá nhiều phèn làm các hạt đất đổi sang dấu điện ngược lại rồi lại đẩy nhau, nên nước có thể đục trở lại và bị chua hơn; cần pha đúng lượng hướng dẫn.',
              'Too much alum reverses the charge on clay grains so they repel each other again, turning the water cloudy and more acidic; always measure the right dose.'),
            { svg: figP2, alt: q('Khung trắng vẽ xô nước đục có tới ba cục phèn to rơi vào từ phía trên, bên phải là khung dấu hỏi.', 'A white frame showing a muddy bucket with three big alum chunks dropping in, beside a question mark box.') }),
          mc('c8hd-p3', 'what-if',
            q('Giả sử múc một xô nước biển đã lọc trong, có vị mặn, rồi bỏ phèn chua vô khuấy như bà làm. Nước biển có bớt mặn không và vì sao?',
              'Suppose you scoop a bucket of filtered clear salty seawater and add alum just like Grandma does. Does it get less salty, and why?'),
            [
              [q('Không, vì muối đã tan thành dung dịch nên chất keo không gom xuống được', 'No, because salt is fully dissolved in water so the gel cannot trap it'),
                q('Muối ăn đã tan hoàn toàn thành dung dịch, không phải hạt rắn lơ lửng nên chất keo không thể gom chìm xuống đáy.', 'Table salt is fully dissolved rather than suspended solid grains, so alum gel cannot clump and settle it.'), true],
              [q('Có, vì chất keo trắng hút hết toàn bộ các hạt muối mặn kéo xuống dưới đáy xô', 'Yes, because the white gel pulls every single salty grain down to the bottom'),
                q('Muối ăn trong nước biển là hạt lơ lửng hay đã tan hoàn toàn thành dung dịch đồng nhất?', 'Is table salt in seawater suspended grains, or already dissolved in a uniform solution?')],
              [q('Có, vì phèn chua phản ứng với muối ăn biến muối thành nước ngọt', 'Yes, because alum reacts with table salt and turns it into fresh water'),
                q('Phèn chua có thể biến muối ăn thành nước ngọt được không, hay nó chỉ gom hạt rắn không tan?', 'Can alum turn table salt into fresh water, or does it only gather insoluble particles?')],
              [q('Không, vì nước biển quá lạnh nên cục phèn chua không thể tan ra được', 'No, because seawater is too cold for alum to dissolve'),
                q('Giả sử phèn tan hết được trong nước biển thì muối đã tan có bị gom lại không?', 'Suppose the alum did dissolve in seawater. Could it gather salt that is already dissolved?')]
            ],
            q('Phèn chua chỉ gom được các hạt rắn không tan lơ lửng trong huyền phù. Muối ăn trong nước biển đã tan hoàn toàn vào nước thành dung dịch nên phèn không làm nước bớt mặn.',
              'Alum only gathers insoluble solid grains suspended in water. Table salt in seawater is completely dissolved in solution, so alum cannot remove its saltiness.'),
            { svg: figP3, alt: q('Khung trắng vẽ xô nước biển trong xanh có cục phèn phía trên, bên phải là khung dấu hỏi.', 'A white frame showing a bucket of clear seawater with an alum crystal above, beside a question mark box.') }),
          {
            id: 'c8hd-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử bồn có 500 lít nước sông, dùng 1 g phèn cho 20 lít. Bác bảo vệ có sẵn dung dịch phèn 10%. Cần bao nhiêu gam dung dịch đó?',
              'Suppose a tank holds 500 L of river water using 1 g of alum per 20 L. A caretaker has a 10% alum solution ready. How many grams of that solution are needed?'),
            figure: { svg: figP4, alt: q('Bốn ô dữ kiện giả sử: bồn 500 lít, 1 gam cho 20 lít, dung dịch 10 phần trăm, tìm khối lượng, cùng ô dấu hỏi số gam dung dịch.', 'Four supposed data tiles: 500 L tank, 1 g per 20 L, 10% solution, find mass, plus a question mark box.') },
            answer: 250, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 25, feedback: q('25 g là lượng phèn cần dùng. Trong dung dịch của bác, phèn chiếm bao nhiêu phần trăm?', '25 g is the alum needed. What percent of the solution is alum?') },
              { value: 2.5, feedback: q('Cả dung dịch có thể nhẹ hơn lượng phèn nằm trong nó không?', 'Can the whole solution weigh less than the alum inside it?') },
              { value: 50, feedback: q('Số 500 là lít nước hay gam phèn? Con cần tìm số gam phèn trước chưa?', 'Is 500 litres of water or grams of alum? What must you find first?') }
            ],
            wrongFeedback: q('Bồn 500 lít cần bao nhiêu gam phèn nguyên chất, và nếu phèn chỉ chiếm 10% khối lượng dung dịch thì cả dung dịch nặng bao nhiêu?', 'How many grams of pure alum does 500 L need, and if alum is only 10% of the solution, how heavy is the whole solution?'),
            hint: q('Tính số gam phèn cần cho 500 lít trước, rồi nhớ công thức nồng độ phần trăm để tìm khối lượng dung dịch?', 'Find the grams of pure alum for 500 L first, then use mass percent to find the solution mass?'),
            explain: q('Lượng phèn nguyên chất cần cho 500 lít là 500 : 20 = 25 g. Vì dung dịch có nồng độ 10% nên khối lượng dung dịch cần lấy là 25 : 10% = 250 g.',
              'Pure alum needed for 500 L is 500 / 20 = 25 g. Since the solution is 10%, the solution mass needed is 25 / 0.10 = 250 g.')
          },
          {
            id: 'c8hd-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng làm trong nước bằng phèn chua theo đúng thứ tự xảy ra.',
              'Put these five stages of clearing muddy water with alum in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Phèn tan hết trong một ca nước nhỏ', 'Alum dissolves completely in a small mug of water') },
              { text: q('Ca nước phèn được đổ vô xô và khuấy đều', 'The alum water is poured into the bucket and stirred evenly') },
              { text: q('Chất keo trắng không tan xuất hiện trong xô', 'An insoluble white gel appears inside the bucket') },
              { text: q('Các hạt đất dính lại thành cụm bông', 'Soil particles stick together into flocs') },
              { text: q('Cụm bông nằm ở đáy, phần trên trong ra', 'Flocs settle at the bottom and the top clears') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Phèn tan hết trong ca nhỏ trước rồi mới đổ vô xô khuấy đều. Trong xô xuất hiện chất keo trắng không tan, gom hạt đất thành cụm bông, rồi cụm bông chìm xuống đáy làm phần trên trong ra.',
              'Alum dissolves in the mug first, then is poured and stirred into the bucket. White insoluble gel forms, gathers soil into flocs, and flocs settle to the bottom so the top clears.')
          },
          mc('c8hd-p6', 'real-world',
            q('Bảng ghi bốn lần thử giả sử (độ đục 4 tới 45, pH 5,2 tới 7). Muốn tưới rau và giặt đồ cần độ đục không quá 10 và pH ít nhất 6. Chọn lần nào?',
              'The table lists four supposed trials (turbidity 4 to 45, pH 5.2 to 7). Watering vegetables and washing need turbidity at most 10 and pH at least 6. Which trial fits?'),
            [
              [q('Lần A, vì độ đục chỉ còn 4 là trong nhất bảng', 'Trial A, because turbidity 4 is the clearest in the table'),
                q('Lần A rất trong với độ đục 4, nhưng xem cột pH là 5,2 có đạt mức ít nhất 6 không?', 'Trial A is clearest at turbidity 4, yet check its pH of 5.2—is that at least 6?')],
              [q('Lần B, vì pH bằng 7 là trung tính nhất bảng', 'Trial B, because pH 7 is neutral'),
                q('Lần B có pH đạt 7, nhưng độ đục 45 có dưới mức không quá 10 không?', 'Trial B meets pH 7, yet is turbidity 45 at most 10?')],
              [q('Lần C, vì cả độ đục 8 và pH 6,5 đều hợp yêu cầu', 'Trial C, since turbidity 8 and pH 6.5 both fit'),
                q('Lần C thoả mãn cả hai điều kiện: độ đục 8 (không quá 10) và pH 6,5 (ít nhất 6).', 'Trial C meets both limits: turbidity 8 (at most 10) and pH 6.5 (at least 6).'), true],
              [q('Lần D, vì cả hai số 30 và 5,6 đều nằm ở khoảng giữa', 'Trial D, because both 30 and 5.6 sit near the middle'),
                q('Con so từng số của Lần D với yêu cầu: độ đục 30 có quá 10 không, pH 5,6 có đạt 6 không?', 'Compare Trial D with both limits: is 30 at most 10, and is 5.6 at least 6?')]
            ],
            q('Yêu cầu là độ đục không quá 10 và pH ít nhất 6. Lần A quá chua (pH 5,2), Lần B quá đục (45), Lần D hỏng cả hai; chỉ Lần C (độ đục 8, pH 6,5) đạt yêu cầu.',
              'The limits are turbidity at most 10 and pH at least 6. Trial A is too acidic (5.2), B is too muddy (45), D fails both; only Trial C (8 and 6.5) passes both.'),
            { svg: figP6, alt: q('Bảng bốn lần thử giả sử: A độ đục 4 pH 5,2; B độ đục 45 pH 7; C độ đục 8 pH 6,5; D độ đục 30 pH 5,6.', 'Table of four supposed trials: A turbidity 4 pH 5.2; B turbidity 45 pH 7; C turbidity 8 pH 6.5; D turbidity 30 pH 5.6.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống giả sử về xô nước còn cục phèn dưới đáy, so nước ấm với nước mát, và nhắc em nhỏ khi thấy xô nước vừa lắng trong.',
          'Three supposed situations about an undissolved chunk at the bottom, comparing warm vs cool water, and advising a thirsty sibling.'),
        questions: [
          mc('c8hd-a1', 'real-world',
            q('Giả sử hai xô nước múc cùng lúc, cùng lượng phèn: xô trái trong, xô phải nửa giờ sau vẫn đục, đáy còn cục phèn gần như nguyên. Nghi gì và kiểm sao?',
              'Suppose two buckets take the same river water and alum: left clears, right stays muddy after half an hour with an intact alum lump at bottom. What to suspect and test?'),
            [
              [q('Nghi xô phải đựng nhiều nước sông hơn; đổ bớt nửa xô phải đi rồi đợi thêm nửa giờ nữa xem sao', 'Suspect the right bucket held more water; pour half out and wait another half hour to check'),
                q('Dưới đáy xô phải còn cục phèn gần như nguyên. Dấu hiệu đó gợi ra chuyện gì?', 'The alum lump in the right bucket is almost whole. What does that suggest?')],
              [q('Nghi phèn thả nguyên chưa tan; đập nhỏ, hoà tan trong ca, đợi 30 phút, làm 3 lần', 'Suspect intact alum lump; crush and dissolve same alum in mug, wait 30 min, 3 trials'),
                q('Cục phèn thả nguyên chưa tan hết nên thiếu chất keo gom đất; đập nhỏ hoà tan trước rồi so lặp 3 lần sẽ kiểm chứng được.', 'An undissolved whole lump leaves too little gel; crushing and dissolving it first across 3 trials checks this cleanly.'), true],
              [q('Nghi cục phèn bên xô phải là đá vôi; vớt cục đó ra rồi thả thêm nắm phèn khác vô xô ngay', 'Suspect the right lump is limestone; scoop it out and drop another big handful of alum in'),
                q('Cục bên xô trái lấy từ cùng chỗ mà vẫn làm trong nước. Vậy hai cục khác nhau ở chất hay ở cách bỏ vào?', 'The left lump worked. Do the two differ in substance, or in how they were added?')],
              [q('Nghi xô phải đặt chỗ tối hơn; bê xô phải ra phơi ngoài nắng gắt rồi chờ thêm một giờ', 'Suspect the right bucket sat in shade; put it in the sun and wait an hour'),
                q('Ánh nắng có phải nguyên nhân chính khi cục phèn dưới đáy xô phải vẫn còn gần như nguyên không?', 'Is shade the real issue when the alum lump at the bottom is still mostly intact?')]
            ],
            q('Cục phèn thả nguyên cục xuống xô chưa kịp tan hết nên lượng chất keo tạo ra quá ít. Kiểm bằng cách múc xô mới cùng nước, đập nhỏ và hoà tan cùng lượng phèn trong ca trước, khuấy như xô trái, đợi 30 phút rồi so, lặp 3 lần.',
              'Dropping a whole alum lump leaves it mostly undissolved, so too little gel forms. Test by crushing and dissolving the same alum in a mug first, stirring like the left bucket, waiting 30 minutes, and repeating 3 times.'),
            { svg: figA1, alt: q('Xô trái nước trong có lớp bùn đáy; xô phải nước còn đục và dưới đáy có cục phèn trắng gần như nguyên; bên phải là khung dấu hỏi.', 'Left bucket clear with mud at bottom; right bucket still muddy with a white alum lump at bottom; right side has a question mark box.') }),
          mc('c8hd-a2', 'real-world',
            q('Giả sử nhóm con muốn biết nước ấm hay nước mát thì phèn làm trong mau hơn. So sao cho công bằng nhất?',
              'Suppose your group wants to test whether alum clears warm or cool river water faster. How do you compare fairly?'),
            [
              [q('Pha 1 ly nước ấm nhiều phèn và 1 ly nước mát ít phèn rồi nhìn xem ly nào trong trước', 'Use 1 warm cup with more alum and 1 cool cup with less alum and see which clears first'),
                q('Hai ly khác nhau mấy thứ? Nếu ly ấm trong trước thì con biết nhờ đâu?', 'How many things differ? If the warm glass clears first, how would you know why?')],
              [q('Dùng ly cao cho nước ấm và ly thấp cho nước mát, cùng lượng phèn, đợi 30 phút rồi so', 'Use a tall cup for warm water and a short cup for cool water with equal alum, wait 30 min'),
                q('Cụm bông trong ly cao và ly thấp có phải chìm quãng đường bằng nhau không?', 'Do flocs in a tall glass and a short glass sink the same distance?')],
              [q('Khuấy ly ấm 20 vòng, ly mát 5 vòng rồi cùng đợi 30 phút xem kết quả', 'Stir the warm cup 20 turns and cool cup 5 turns, then wait 30 min'),
                q('Ngoài nhiệt độ, hai ly còn khác nhau chuyện gì nữa?', 'Apart from temperature, what else differs between the glasses?')],
              [q('Cùng nước, phèn tan, cỡ ly, vòng khuấy; chỉ đổi nhiệt độ, mỗi 5 phút đọc chữ, 3 ly', 'Same water, dissolved alum, cup, stirs; vary warmth only, check every 5 min, 3 cups'),
                q('Giữ giống mọi thứ trừ nhiệt độ, theo dõi đều mỗi 5 phút bằng hàng chữ sau ly và lặp 3 ly mỗi loại là phép thử công bằng.', 'Holding everything constant except temperature, checking print every 5 minutes across 3 cups each is a fair test.'), true]
            ],
            q('Phép thử công bằng chỉ thay đổi nhiệt độ nước (ấm so với mát), giữ giống nguồn nước sông, lượng phèn đã hoà tan, cỡ ly và số vòng khuấy, cứ 5 phút đọc hàng chữ sau ly, làm 3 ly mỗi loại.',
              'A fair test changes only water temperature (warm vs cool), keeps river water, dissolved alum, cup size and stir turns equal, checks print every 5 minutes, and uses 3 cups per type.'),
            { svg: figA2, alt: q('Hai xô nước sông giống cỡ đặt cạnh nhau, một bên ghi ấm và một bên ghi mát, bên phải là khung dấu hỏi.', 'Two equal river-water buckets side by side, one labelled warm and one cool, beside a question mark box.') }),
          {
            id: 'c8hd-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ đi chơi về khát, thấy xô nước vừa lắng trong veo liền đòi múc uống liền. Con trả lời em thế nào?',
              'Your younger sibling comes home thirsty, sees the freshly cleared bucket, and wants to drink straight from it. What will you say?'),
            figure: { svg: figA3, alt: q('Hình nét xám trung tính vẽ xô nước đã lắng trong có lớp cặn dưới đáy, bên phải là khung dấu hỏi.', 'A neutral grey diagram of a cleared bucket with bottom sediment, beside a question mark box.') },
            points: [
              q('Ngăn em đừng uống: nước trong chưa phải là sạch, vi khuẩn quá nhỏ mắt không thấy.', 'Stop them: clear water is not safe yet, tiny germs cannot be seen by eye.'),
              q('Nói rõ nước đánh phèn này chỉ để giặt đồ, tưới cây, không uống trực tiếp.', 'Explain this alum-cleared water is for washing or watering, not drinking.'),
              q('Lấy cho em ly nước đun sôi để nguội (hoặc nước uống sạch của nhà).', 'Bring them a glass of boiled, cooled water (or safe household drinking water).')
            ],
            model: q('Em khoan uống nha! Xô nước này nhìn trong veo nhưng chưa sạch đâu, vi khuẩn nhỏ xíu mắt mình không thấy hết được. Nước đánh phèn bà để giặt đồ với tưới rau thôi. Để mình lấy cho em ly nước đun sôi để nguội uống cho mát nhé.',
              'Wait, do not drink that! It looks clear, yet tiny germs invisible to our eyes can still be inside. Grandma uses alum water only for washing and watering plants. Let me get you a glass of boiled, cooled drinking water instead.'),
            explain: q('Câu trả lời tốt ngăn em ngay, nêu rõ trong chưa phải là sạch vì vi khuẩn mắt không thấy, nói công dụng của nước đánh phèn (giặt, tưới) và lấy nước đun sôi để nguội cho em.',
              'A strong answer stops the sibling at once, explains clear does not mean germ-free, states alum water is for washing or watering, and offers boiled, cooled drinking water.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (nhờ người lớn đưa phèn): lấy 2 chai nhựa trong giống nhau, mỗi chai nửa muỗng đất vườn và nửa lít nước, lắc như nhau. Người lớn cho một chút phèn đã hoà tan vô 1 chai, lắc nhẹ cả hai. Cứ 10 phút nhìn hàng chữ đặt sau chai ghi đọc được chưa; kẻ bảng, viết 2 câu nói chai nào trong trước và vì sao. Xong đổ bỏ, không uống.',
          'At-home task (an adult handles the alum): take 2 identical clear plastic bottles, add half a spoon of garden soil and half a litre of water to each, and shake equally. Have an adult add a little dissolved alum to 1 bottle, then gently swirl both. Every 10 minutes check if print behind each bottle is readable; make a table and write 2 sentences on which clears first and why. Pour away afterwards, never drink.')
      },
      review: {
        cards: [
          { id: 'c8hd-r1', front: q('Vì sao nước sông đục để yên lâu vẫn rất chậm trong?', 'Why does muddy river water clear so slowly when left alone?'),
            back: q('Nước sông đục là huyền phù có vô số hạt đất sét rất nhỏ, nhẹ và mang điện cùng dấu nên đẩy nhau, khó dính thành hạt to để chìm.', 'Muddy river water is a suspension of tiny, light clay grains carrying like charges that repel each other and stay suspended.'),
            figure: { svg: figClayRepel, alt: altClay } },
          { id: 'c8hd-r2', front: q('Phèn chua tác dụng thế nào để làm trong nước sông đục?', 'How does alum clear muddy river water?'),
            back: q('Phèn chua tan trong nước, phần nhôm phản ứng tạo chất keo trắng không tan (aluminium hydroxide) gom các hạt đất thành cụm bông nặng hơn rồi chìm xuống đáy.', 'Alum dissolves and its aluminium reacts with water to form white insoluble gel (aluminium hydroxide) that clumps clay into heavy flocs that sink.'),
            figure: { svg: figFlocSink, alt: altSink } },
          { id: 'c8hd-r3', front: q('Hướng dẫn Bộ Y tế (2020) dùng lượng phèn và thời gian chờ thế nào?', 'What alum dose and waiting time does the 2020 Ministry of Health guide give?'),
            back: q('Khoảng 1 g phèn chua cho 20 lít nước, hoà tan trước, khuấy đều rồi đợi khoảng 30 phút để lắng cặn.', 'About 1 g of alum per 20 L of water, dissolved first, stirred evenly, then left for about 30 minutes to settle.') },
          { id: 'c8hd-r4', front: q('Bùn đất trong xô nước đánh phèn có tan biến mất không?', 'Does the mud vanish by dissolving when alum is added?'),
            back: q('Không. Các hạt đất không tan mất mà dính với chất keo thành cụm bông rồi lắng thành lớp cặn bùn ở đáy xô.', 'No. Soil grains do not dissolve away; they stick to the gel as flocs and settle as a mud layer on the bottom.') },
          { id: 'c8hd-r5', front: q('Nước đã làm trong bằng phèn chua có uống ngay được không?', 'Can you drink alum-cleared water right away?'),
            back: q('Không. Nước trong chưa diệt hết vi khuẩn; muốn uống phải để người lớn khử khuẩn và đun sôi. Không nếm phèn và rửa tay sau khi chạm.', 'No. Clear water still carries germs; adults must disinfect and boil it before drinking. Never taste alum and wash hands afterwards.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
