/* Lesson: c8-self-heat-pot — Lẩu tự sôi: đổ nước lạnh vô sao cái hộp tự nóng? /
 * Self-heating hot pot: why does cold water make the box hot?:
 * trong gói nhiệt có chất chính là vôi sống (calcium oxide) kèm một ít bột nhôm; vôi sống gặp nước
 * thì phản ứng hoá học tạo chất mới là vôi tôi (calcium hydroxide), toả ra rất nhiều nhiệt; vôi tôi
 * tan một ít tạo dung dịch base, trong dung dịch đó bột nhôm phản ứng toả thêm nhiệt và sinh khí
 * hydrogen cháy được; nhiệt làm nước quanh gói sôi, bốc hơi làm nóng đáy khay thức ăn mà không chạm
 * vô gói; số thật có nguồn: Hội bảo vệ người tiêu dùng Thượng Hải (2021) thử 20 loại hộp thấy thành
 * ngoài nóng nhất tới 85,8 °C; Hội đồng Người tiêu dùng Hồng Kông (2022) ghi thường đợi khoảng 15
 * phút (bài mở rộng phần Phản ứng hoá học và năng lượng trong phản ứng, KHTN 8).
 *
 * Kĩ năng đo:
 * - c8-tn-why: c8tn-c1 c8tn-p1 c8tn-p2 c8tn-p3 c8tn-a1
 * - c8-tn-act: c8tn-c2 c8tn-p4 c8tn-p5 c8tn-p6 c8tn-a2 c8tn-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Hội đồng Người tiêu dùng Hồng Kông 2022,
 *   https://www.consumer.org.hk/tc/sustainable-consumption/545-selfheating-food-packs/545-selfheating-food-packs-study-overview [trích]:
 *   đợi khoảng 15 phút; gói có calcium oxide và nhôm; gặp nước nóng lên, nhôm sinh khí hydrogen cháy
 *   được; phải thoáng khí, xa lửa; calcium hydroxide gây bỏng da và mắt.
 * - Hội bảo vệ người tiêu dùng Thượng Hải 2021,
 *   https://www.cqn.com.cn/ms/content/2021-07/14/content_8712851.htm [trích]:
 *   thử 20 loại hộp; thành ngoài nóng nhất 85,8 °C; phải đổ nước lạnh, khe hơi phải thông, lượng
 *   nước khác nhau làm phản ứng khác nhau.
 * - Lính cứu hoả Trấn Hải, https://www.119.gov.cn/kp/zjts/2022/186.shtml [trích]:
 *   bịt khe hơi thì nửa phút hộp phồng lên, hơi phá chỗ kín mà ra.
 * - VESS PROJECTS, https://www.youtube.com/watch?v=xPBxTEaqGSk [đọc trọn lời thoại, tiếng Việt]:
 *   thí nghiệm phòng lab có thầy kèm; giải thích vôi sống, nhôm và an toàn (coi cùng người lớn,
 *   đừng làm theo).
 * - Dr. B’s Chemistry, https://www.youtube.com/watch?v=AQSmwColNR8 [đọc trọn lời thoại, tiếng Anh]:
 *   gói hâm nóng dùng magnesium với nước toả nhiệt và sinh khí hydrogen (đừng làm theo).
 *
 * Quy ước số liệu: bài toán 42 g calcium oxide ở c8tn-p4 (tỉ lệ thật 56 g : 18 g → 74 g), bảng bốn
 * loại gói A–D ở c8tn-p6 (thức ăn 65 tới 92 °C, thành hộp 45 tới 85 °C), các tình huống c1, c2, p2,
 * p3, a1, a2 và hộp mẫu 80 °C ở trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', ORANGE = '#ea580c', SLATE = '#64748b',
    SKY = '#f1f5f9', TRAY = '#fef08a', WATER = '#38bdf8', STEAM = '#64748b', OUTER = '#e2e8f0';

  function path(d, stroke, w, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2) + '"' + (extra || '') + '/>';
  }
  function poly(pts, fill, stroke, sw, extra) {
    return '<polygon points="' + pts + '" fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '"' : '') +
      (extra || '') + '/>';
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

  /* Cross-section hot pot diagram */
  function potScene(cx, topY, w, h, opt) {
    opt = opt || {};
    var hw = w / 2, bw = hw * 0.78;
    var outerFill = opt.neutral ? '#f8fafc' : OUTER;
    var trayFill = opt.neutral ? '#e2e8f0' : TRAY;
    var waterFill = opt.neutral ? '#cbd5e1' : WATER;
    var s = poly((cx - hw) + ',' + (topY + 8) + ' ' + (cx + hw) + ',' + (topY + 8) + ' ' +
      (cx + bw) + ',' + (topY + h) + ' ' + (cx - bw) + ',' + (topY + h), outerFill, LINE, 2.2);
    var wFrac = opt.waterFrac || 0.34;
    var wy = topY + h - Math.round(h * wFrac);
    var wTop = bw + (hw - bw) * wFrac;
    s += poly((cx - wTop + 2) + ',' + wy + ' ' + (cx + wTop - 2) + ',' + wy + ' ' +
      (cx + bw - 2) + ',' + (topY + h - 2) + ' ' + (cx - bw + 2) + ',' + (topY + h - 2), waterFill, 'none', 0);
    var pw = Math.round(bw * 1.08), ph = 16;
    s += rect(cx - pw / 2, topY + h - ph - 4, pw, ph, '#ffffff', SLATE, 1.6, 5);
    s += dot(cx - pw * 0.25, topY + h - ph / 2 - 4, 2, SLATE) +
      dot(cx, topY + h - ph / 2 - 4, 2, SLATE) +
      dot(cx + pw * 0.25, topY + h - ph / 2 - 4, 2, SLATE);
    var tw = hw * 0.84, tbw = bw * 0.78, th = Math.round(h * 0.42);
    s += poly((cx - tw) + ',' + (topY + 10) + ' ' + (cx + tw) + ',' + (topY + 10) + ' ' +
      (cx + tbw) + ',' + (topY + 10 + th) + ' ' + (cx - tbw) + ',' + (topY + 10 + th), trayFill, LINE, 1.8);
    s += path('M' + (cx - hw - 3) + ',' + (topY + 8) + ' H' + (cx - 7) + ' M' + (cx + 7) + ',' + (topY + 8) + ' H' + (cx + hw + 3), LINE, 3.2, ' stroke-linecap="round"');
    if (!opt.noSteam) {
      s += path('M' + (cx - 10) + ',' + (topY + 2) + ' Q' + (cx - 15) + ',' + (topY - 8) + ' ' + (cx - 8) + ',' + (topY - 16) +
        ' M' + cx + ',' + (topY + 2) + ' Q' + (cx - 4) + ',' + (topY - 10) + ' ' + (cx + 2) + ',' + (topY - 18) +
        ' M' + (cx + 10) + ',' + (topY + 2) + ' Q' + (cx + 6) + ',' + (topY - 8) + ' ' + (cx + 12) + ',' + (topY - 16), STEAM, 2, ' stroke-linecap="round"');
    }
    if (opt.heatUp) {
      s += S.arrow(cx - 24, topY + h - 24, cx - 24, topY + 16 + th, RED, 3.5) +
        S.arrow(cx + 24, topY + h - 24, cx + 24, topY + 16 + th, RED, 3.5);
    }
    return s;
  }

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (phút|giây|giờ|lần|hộp|loại|câu|g|°C)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (min|s|h|times|boxes?|packs?|types?|cases?|g|°C)(?![a-z²³])/g, '$1\u00a0$2');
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
    rect(16, 18, 218, 152, SKY, LINE, 2, 10) +
    potScene(125, 48, 146, 108) +
    rect(250, 36, 134, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(317, 106, '?', RED, 40) +
    lab(125, 206, 'nước lạnh', 'cold water', BLUE) +
    lab(314, 206, 'từ đâu ra?', 'heat from?', RED),
    244
  );

  /* ---------- learning part 1 ---------- */
  var figLimeReact = card(
    rect(18, 20, 166, 146, SKY, LINE, 2, 10) +
    rect(58, 72, 86, 52, '#ffffff', SLATE, 2, 8) +
    dot(82, 98, 4, SLATE) + dot(101, 92, 4, SLATE) + dot(120, 102, 4, SLATE) +
    path('M200,14 V172', '#cbd5e1', 2) +
    rect(216, 20, 166, 146, '#fef2f2', RED, 2, 10) +
    rect(256, 72, 86, 52, '#e0f2fe', SURF, 2, 8) +
    S.arrow(248, 98, 224, 98, RED, 4) + S.arrow(350, 98, 374, 98, RED, 4) +
    lab(101, 210, 'vôi sống', 'quicklime', INK) +
    lab(299, 210, 'toả nhiệt', 'heat out', RED),
    250
  );

  var figAlGas = card(
    rect(24, 20, 352, 146, SKY, LINE, 2, 10) +
    rect(56, 72, 288, 72, '#e0f2fe', SURF, 2, 8) +
    dot(118, 114, 5, SLATE) + dot(160, 120, 5, SLATE) + dot(208, 110, 5, SLATE) +
    dot(124, 54, 4.5, '#ffffff', ORANGE, 2) + dot(168, 44, 5, '#ffffff', ORANGE, 2) + dot(216, 52, 4.5, '#ffffff', ORANGE, 2) +
    S.arrow(280, 106, 326, 56, RED, 4) +
    lab(104, 210, 'nước base', 'base water', BLUE) +
    lab(296, 210, 'sinh khí H₂', 'H₂ gas', ORANGE),
    250
  );

  var figSteamTray = card(
    rect(24, 20, 352, 146, SKY, LINE, 2, 10) +
    potScene(200, 46, 188, 108, { heatUp: true }) +
    lab(106, 210, 'hơi bay lên', 'steam rises', RED) +
    lab(294, 210, 'khay tách gói', 'tray kept apart', BLUE),
    250
  );

  /* ---------- learning part 2: figRealNum (exact 208 layout) ---------- */
  var figRealNum = card(
    lab(200, 34, 'Số đo thật có nguồn', 'Sourced measurements', BLUE) +
    rect(14, 62, 372, 58, '#fee2e2', RED, 2, 10) +
    lab(200, 86, '20 hộp: ngoài tới 85,8 °C', '20 boxes: outside 85.8 °C', INK) +
    rect(14, 132, 372, 58, '#e0f2fe', SURF, 2, 10) +
    lab(200, 154, 'Thường đợi khoảng 15 phút', 'Usually wait about 15 min', INK),
    208
  );

  var figSafeBox = card(
    rect(16, 20, 168, 148, SKY, LINE, 2, 10) +
    potScene(100, 48, 114, 96) +
    path('M200,14 V172', '#cbd5e1', 2) +
    rect(216, 20, 168, 148, '#fef2f2', RED, 2, 10) +
    path('M300,56 Q318,86 300,114 Q282,86 300,56 Z', ORANGE, 2.5) +
    path('M272,56 L328,116', RED, 4.5, ' stroke-linecap="round"') +
    lab(100, 210, 'khe hơi hở', 'vent open', BLUE) +
    lab(300, 210, 'xa lửa', 'keep off fire', RED),
    250
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    potScene(102, 30, 128, 92, { heatUp: true }) +
    rect(218, 14, 164, 116, '#fef2f2', RED, 2, 10) +
    lab(300, 44, '85,8 °C', '85.8 °C', RED) +
    lab(300, 94, '15 phút', '15 min', BLUE) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'vôi + nước', 'lime + water', BLUE) +
    lab(300, 168, 'toả nhiệt', 'gives heat', RED) +
    lab(100, 228, 'hơi hâm khay', 'steam heats', AMBER) +
    lab(300, 228, 'tránh lửa', 'keep safe', RED),
    274
  );

  /* ---------- question figures (NEUTRAL, NO green highlight, NO answers shown) ---------- */
  var figC1 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    potScene(123, 50, 134, 98, { waterFrac: 0.44 }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'đổ nước sôi sao trào?', 'why boil over fast?', RED),
    246
  );

  var figC2 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    rect(42, 34, 60, 60, '#f8fafc', SLATE, 2, 6) +
    dot(62, 68, 3, SLATE) + dot(72, 74, 3, SLATE) + dot(82, 66, 3, SLATE) + dot(70, 58, 3, SLATE) +
    rect(136, 34, 60, 60, '#f8fafc', SLATE, 2, 6) +
    rect(152, 50, 28, 28, '#cbd5e1', SLATE, 1.8, 4) +
    lab(72, 132, 'bột', 'powder', BLUE) +
    lab(166, 132, 'cục', 'lump', SLATE) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'cách thử nào chắc?', 'which test is fair?', BLUE),
    246
  );

  /* figP1 (connect to c8-reactions): neutral box + ? */
  var figP1 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    potScene(123, 52, 126, 94, { neutral: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'phản ứng nào toả nhiệt?', 'which gives out heat?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    rect(68, 62, 110, 56, '#f8fafc', SLATE, 2, 8) +
    path('M92,62 L106,90 L98,118 M142,62 L134,90 L150,118', SLATE, 1.8) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'phơi khô xài lại được?', 'dry and reuse it?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    rect(66, 54, 114, 68, '#f8fafc', SLATE, 2, 8) +
    path('M114,54 L126,74 L118,90', RED, 2.2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bao rách để ẩm thì sao?', 'torn pouch in damp?', BLUE),
    246
  );

  /* figP4 (numeric): 4 tiles + ? box, ZERO answer/errors (55.5, 60, 13.5) */
  var figP4 = card(
    rect(8, 14, 186, 64, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(101, 38, '42 g CaO', '42 g CaO', BLUE) +
    rect(206, 14, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(299, 38, '56 g CaO', '56 g CaO', AMBER) +
    rect(8, 88, 186, 64, '#f1f5f9', SLATE, 2, 10, ' class="p4-tile"') +
    lab(101, 112, '+ 18 g nước', '+ 18 g water', INK) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' class="p4-tile"') +
    lab(299, 112, '74 g vôi tôi', '74 g slaked', SLATE) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'tạo bao nhiêu gam vôi tôi?', 'how many grams form?', RED),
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
      ['A', '92', '85'],
      ['B', '65', '45'],
      ['C', '88', '55'],
      ['D', '70', '75']
    ];
    var s = lab(56, 28, 'Gói', 'Pack', INK) +
      lab(184, 28, 'Thức ăn', 'Food °C', RED) +
      lab(320, 28, 'Thành hộp', 'Wall °C', BLUE) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#94a3b8', 1.4, 6, ' class="pack-row" data-pack="' + r[0] + '" data-food="' + r[1] + '" data-wall="' + r[2] + '"') +
        same(56, y0 + 37, r[0], INK) +
        same(184, y0 + 37, r[1] + ' °C', INK) +
        same(320, y0 + 37, r[2] + ' °C', INK);
    });
    return card(s + lab(200, 340, 'chọn loại gói nào?', 'which pack fits?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    potScene(72, 32, 82, 62, { waterFrac: 0.28, noSteam: true }) +
    potScene(174, 32, 82, 62, { waterFrac: 0.68, noSteam: true }) +
    lab(72, 126, '1×', '1×', BLUE) +
    lab(174, 126, '3×', '3×', SLATE) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'what cause, how test?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    potScene(72, 32, 82, 62, { noSteam: true }) +
    potScene(174, 32, 82, 62, { noSteam: true }) +
    lab(72, 126, 'hãng 1', 'brand 1', BLUE) +
    lab(174, 126, 'hãng 2', 'brand 2', SLATE) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so hai hãng thế nào?', 'how to compare fairly?', BLUE),
    246
  );

  /* figA3 (open): STRICTLY NEUTRAL monochrome diagram, NO answer leaked */
  var figA3 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    potScene(123, 52, 132, 94, { neutral: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 202, 'con trả lời em thế nào?', 'what will you tell them?', INK),
    242
  );

  var altLime = q('Bên trái là gói vôi sống; bên phải gói gặp nước phản ứng hoá học có hai mũi tên đỏ toả nhiệt ra ngoài.',
    'Left: quicklime pack; right: pack reacting in water with two red arrows showing heat leaving.');
  var altAl = q('Khung xanh dung dịch base có các hạt bột nhôm phản ứng sinh bọt khí hydrogen bay lên và mũi tên đỏ toả thêm nhiệt.',
    'Base solution with aluminium particles releasing rising hydrogen gas bubbles and a red heat arrow.');
  var altSteam = q('Cắt ngang hộp lẩu tự sôi: mũi tên đỏ chỉ hơi nóng từ đáy bay lên làm nóng khay thức ăn vàng nằm tách biệt phía trên.',
    'Cross-section of self-heating box: red arrows show steam rising from the bottom to heat the separate yellow food tray.');
  var altSafe = q('Bên trái hộp lẩu có khe hơi hở; bên phải ngọn lửa gạch chéo đỏ nhắc đặt hộp xa lửa.',
    'Left: hot pot box with open steam vent; right: crossed-out flame warning to keep away from fire.');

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
    id: 'c8-self-heat-pot',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Phản ứng hoá học. Đổ nước lạnh vô hộp lẩu tự sôi, hơi nóng ở đâu ra?',
      'An extension on Chemical Reactions. Pour cold water into a self-heating box—where does the heat come from?'),
    terms: [
      q('phản ứng hoá học', 'chemical reaction'),
      q('chất phản ứng', 'reactant'),
      q('sản phẩm', 'product'),
      q('chất mới', 'new substance'),
      q('phản ứng toả nhiệt', 'exothermic reaction'),
      q('phản ứng thu nhiệt', 'endothermic reaction'),
      q('tốc độ phản ứng', 'reaction rate'),
      q('oxide base', 'basic oxide'),
      q('base', 'base'),
      q('dung dịch', 'solution'),
      q('khối lượng mol', 'molar mass')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VESS PROJECTS', verified: '2027-01-01', title: q('Gói tự sôi trong phòng thí nghiệm (coi cùng người lớn, đừng làm theo)', 'The self-heating pack in a school lab (in Vietnamese; watch with an adult, do not copy)'), url: 'https://www.youtube.com/watch?v=xPBxTEaqGSk' },
      { kind: 'video', lang: 'en', source: 'Dr. B’s Chemistry', verified: '2027-01-01', title: q('Gói hâm nóng dùng magnesium (tiếng Anh, đừng làm theo)', 'A heater pack that uses magnesium (do not copy)'), url: 'https://www.youtube.com/watch?v=AQSmwColNR8' }
    ],
    steps: {
      hook: {
        scenario: q('Cả nhà đi cắm trại gặp mưa, không nhóm lửa được. Ba lấy hộp lẩu tự sôi, đặt gói trắng dưới đáy, đổ nước lạnh tới vạch, đặt khay thức ăn lên, đậy nắp. Chưa đầy một phút khe nắp xì hơi trắng, 15 phút sau lẩu nóng hổi.',
          'Rain stops your family from lighting a campfire. Dad takes a self-heating hot pot, puts the white pack at the base, pours cold water to the line, sets the food tray on top, and closes the lid. Within a minute steam hisses out, and 15 min later it is piping hot.'),
        prompt: q('Nước lạnh ngắt, không lửa không điện, vậy hơi nóng làm chín lẩu ở đâu ra?',
          'With icy cold water, no fire and no electricity, where does the heat come from?'),
        figure: { svg: figHook, alt: q('Cắt ngang hộp lẩu tự sôi có khay vàng trên, gói nhiệt trắng trong nước xanh dưới đáy, hơi xì khe nắp cạnh dấu hỏi.',
          'Cross-section of a self-heating box with yellow tray above, white pack in blue water below, steam at the lid slit beside a question mark.') },
        options: [
          { text: q('Vôi sống trong gói phản ứng hoá học với nước và toả nhiều nhiệt', 'Quicklime in the pack reacts chemically with water, releasing heat') },
          { text: q('Bên trong gói trắng có giấu sẵn cục điện nhỏ tự đun nóng nước lên', 'A tiny hidden heater inside the white pack warms the water up') },
          { text: q('Nước lạnh khi bị đậy kín trong hộp nhựa sẽ tự sôi và bốc hơi lên', 'Cold water sealed inside a plastic box boils and steams on its own') }
        ],
        answer: 0,
        reveal: q('Không có điện hay lửa nào trong gói cả. Chất chính trong gói là vôi sống (calcium oxide) gặp nước liền xảy ra phản ứng hoá học tạo chất mới là vôi tôi và toả ra rất nhiều nhiệt làm sôi nước quanh gói.',
          'There is no heater or fire inside. The pack’s main substance, quicklime (calcium oxide), reacts chemically with water to form slaked lime and release lots of heat, boiling the water around it.')
      },
      explore: {
        intro: q('Hộp mẫu giả sử thức ăn nóng nhất tới 80 °C và sáu tình huống ở trò 1 đều là giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The 80 °C sample box and six cases in game 1 are supposed models. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'c8-self-heat-pot/lab',
        tasks: [
          { id: 'c8tn-t1', auto: true, text: q('Mở Nóng hơn hay kém nóng hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Hotter or less hot? Get 4 cases right on the first guess.') },
          { id: 'c8tn-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'c8tn-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những thay đổi nào làm thức ăn nóng trên 80 °C?', 'Answer for yourself, then tick: in game 1, which changes heat food above 80 °C?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Phản ứng nào làm hộp lẩu tự nóng lên?', 'Which reactions make the hot pot box heat up?'),
            items: [
              { svg: figLimeReact, alt: altLime,
                text: q('Vôi sống (calcium oxide) gặp nước tạo **chất mới** là vôi tôi (calcium hydroxide), **toả nhiệt** mạnh.', 'Quicklime (calcium oxide) reacts with water into a **new substance**, slaked lime, giving out heat.') },
              { svg: figAlGas, alt: altAl,
                text: q('Vôi tôi tạo **dung dịch base**; bột nhôm phản ứng trong đó, toả thêm nhiệt, sinh khí hydrogen dễ cháy.', 'Slaked lime forms a **base solution**; aluminium powder reacts in it, releasing extra heat and flammable hydrogen.') },
              { svg: figSteamTray, alt: altSteam,
                text: q('Nhiệt làm nước quanh gói sôi, bốc hơi lên hâm đáy khay; thức ăn không chạm gói nhiệt.', 'Heat boils water around the pack; rising steam heats the tray while food stays apart.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Trong gói có giấu điện hay lửa nhỏ? Không. Hơi nóng đến từ phản ứng hoá học toả nhiệt giữa vôi sống và nước.', 'Hidden heater or tiny flame inside? No. Heat comes from an exothermic chemical reaction between quicklime and water.') },
          {
            type: 'check',
            question: mc('c8tn-c1', 'explain',
              q('Giả sử nhãn hộp dặn “chỉ đổ nước lạnh”, mà một người lớn lỡ đổ nước vừa sôi cho mau; gói phồng rất nhanh, nước nóng trào mép hộp. Vì sao?',
                'Suppose the label says “cold water only”, yet an adult pours boiling water to hurry; the pack puffs fast and hot water overflows. Why?'),
              [
                [q('Nước vừa sôi làm chảy nhựa đáy hộp nên nước nóng tự tràn ngược ra ngoài mép', 'Boiling water melted the plastic base so hot water spilled over the rim'),
                  q('Nếu đáy nhựa chảy thì nước sẽ rò xuống bàn hay trào lên mép hộp?', 'If the base melted, would water leak onto the table or rise over the rim?')],
                [q('Nước nóng làm phản ứng chạy nhanh hơn hẳn nên nhiệt và hơi dồn ra cùng lúc', 'Hot water speeds the reaction sharply, so heat and steam surge out at once'),
                  q('Nhiệt độ cao làm tốc độ phản ứng tăng vọt, khiến lượng nhiệt và hơi sinh ra dồn dập làm trào nước.', 'Higher temperature speeds the reaction sharply, releasing heat and steam all at once.'), true],
                [q('Nước sôi biến gói vôi sống thành chất mới nặng gấp đôi đẩy nước dâng tràn', 'Boiling water turned quicklime into a solid twice as heavy pushing water out'),
                  q('Nước trào mạnh do gói phồng nhanh và bốc hơi ồ ạt, hay do gói tự nặng lên gấp đôi?', 'Did water overflow from sudden steam and gas, or from the pack doubling in weight?')],
                [q('Nước vừa sôi đã có sẵn nhiều bọt khí nên cứ gặp gói vải là tự trào lên hết', 'Just-boiled water already holds many bubbles, so touching any pack makes it overflow'),
                  q('Đổ nước vừa sôi lên một miếng vải lọc không có vôi thì nước có trào như vậy không?', 'Would just-boiled water overflow like that on filter cloth with no lime inside?')]
              ],
              q('Tăng nhiệt độ làm tốc độ phản ứng tăng mạnh. Đổ nước vừa sôi khiến vôi sống phản ứng quá nhanh, nhiệt và hơi nước sinh ra dồn dập cùng lúc làm gói phồng gắt và nước nóng trào mép hộp.',
                'Higher temperature greatly increases reaction rate. Pouring boiling water makes quicklime react too fast, releasing heat and steam all at once so the pack puffs and boils over.'),
              { svg: figC1, alt: q('Cắt ngang hộp lẩu có mực nước dâng cao sát khay và hơi bốc mạnh, bên phải là khung dấu hỏi.', 'Cross-section of a hot pot box with high water level and strong steam, beside a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Số đo thật và cách dùng an toàn', 'Real measurements and safe use'),
            items: [
              { svg: figRealNum, alt: q('Hai khung số đo thật: Thượng Hải 2021 thử 20 hộp thấy thành ngoài nóng nhất 85,8 độ C; Hồng Kông 2022 ghi thường đợi khoảng 15 phút.', 'Two real-data boxes: 2021 test of 20 boxes hit 85.8 °C outside; 2022 guide notes waiting about 15 min.'),
                text: q('Thử 20 hộp (2021): thành ngoài nóng tới 85,8 °C gây bỏng; thường đợi khoảng 15 phút ăn được.', 'A 2021 test of 20 boxes hit 85.8 °C outside; you usually wait about 15 min.') },
              { svg: figSafeBox, alt: altSafe,
                text: q('Gói sinh khí hydrogen cháy được và nước vôi gây bỏng: chỉ người lớn làm nơi thoáng, xa lửa.', 'Packs release flammable hydrogen and caustic limewater: adults use them in open air, off fire.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nước lạnh tự sôi lên trong hộp kín? Không. Không có vôi sống phản ứng với nước thì nước lạnh vẫn mãi lạnh.', 'Does cold water boil on its own? No. Without quicklime reacting with water, cold water stays cold.') },
          {
            type: 'check',
            question: mc('c8tn-c2', 'real-world',
              q('Giả sử cô giáo muốn biết vôi sống dạng bột có nóng mau hơn dạng cục không (cô làm trong phòng thí nghiệm, trò đứng xa). Cách nào chắc nhất?',
                'Suppose a teacher tests whether powdered quicklime heats faster than lumps (teacher works in the lab, students stand back). Which test is best?'),
              [
                [q('Cùng khối lượng vôi, lượng và nhiệt độ nước, cùng cốc; đọc nhiệt kế mỗi 10 giây, lặp 3 lần', 'Equal lime mass, water volume and start temp, same cups; read every 10 s, 3 trials'),
                  q('Giữ giống mọi yếu tố khác, đo nhiệt kế đều đặn mỗi 10 giây và lặp 3 lần chỉ đổi bột hay cục là công bằng.', 'Holding everything else equal, reading thermometers every 10 s over 3 trials is fair.'), true],
                [q('Cho dạng bột nhiều gấp đôi dạng cục để nhiệt kế cốc bột nhảy số rõ ràng cho dễ thấy', 'Use twice as much powdered lime as lumps so the powder cup’s thermometer jumps clearly'),
                  q('Lượng vôi hai cốc khác nhau thì làm sao biết nóng nhanh do dạng bột hay do nhiều vôi hơn?', 'With different masses of lime, how can you tell if faster heating comes from powder or extra lime?')],
                [q('Đổ nước ấm vào cốc vôi bột còn cốc vôi cục đổ nước lạnh rồi bấm giờ xem cốc nào nóng trước', 'Pour warm water onto powdered lime and cold water onto lumps, timing which heats first'),
                  q('Hai cốc khác nhau mấy thứ: dạng vôi, hay cả nhiệt độ nước lúc đầu?', 'How many things differ: the lime’s form only, or the starting water temperature too?')],
                [q('Làm đúng một lần, nhìn xem cốc nào bốc hơi trước thì ghi luôn là cốc đó nóng mau hơn', 'Run it just once and name whichever cup steams first as the faster one'),
                  q('Nhìn hơi có cho biết chính xác bao nhiêu độ không? Một lần đã đủ chắc chưa?', 'Does steam tell you the exact temperature? Is one run enough?')]
              ],
              q('Phép thử công bằng giữ cùng khối lượng vôi, cùng lượng và nhiệt độ nước lúc đầu, cùng loại cốc; cô đọc nhiệt kế mỗi 10 giây và lặp lại 3 lần.',
                'A fair test keeps lime mass, water volume, starting temperature and cup type equal, reading thermometers every 10 s across 3 trials.'),
              { svg: figC2, alt: q('Hai cốc cạnh nhau chứa vôi dạng bột và dạng cục, bên phải là khung dấu hỏi.', 'Two cups side by side holding powdered lime and lump lime, beside a question mark box.') })
          },
          { type: 'callout', kind: 'warning', text: q('Người lớn làm theo nhãn, thoáng, xa lửa, không bịt khe hơi, không xé hay sờ hộp nóng; vôi văng mắt rửa ngay thật nhiều nước sạch, đi viện liền.', 'Adults follow labels in open air off fire, never block vents, tear packs or touch hot boxes; flush lime from eyes thoroughly and get medical care.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hình tóm tắt hộp lẩu tự sôi toả nhiệt, hai số đo 85,8 độ C và 15 phút kèm bốn ý chính.', 'Summary diagram of self-heating box, 85.8 °C and 15 min figures, and four key points.') },
        keyPoints: [
          { svg: figLimeReact, alt: altLime, text: q('Vôi sống gặp nước thành vôi tôi và toả nhiều nhiệt.', 'Quicklime meets water, forming slaked lime and releasing heat.') },
          { svg: figAlGas, alt: altAl, text: q('Bột nhôm trong dung dịch base sinh thêm nhiệt và khí hydrogen.', 'Aluminium in base solution adds heat and hydrogen gas.') },
          { svg: figSteamTray, alt: altSteam, text: q('Hơi nước nóng bay lên hâm khay, không chạm gói nhiệt.', 'Hot steam rises to heat the tray, separate from the pack.') },
          { svg: figSafeBox, alt: altSafe, text: q('Dùng nơi thoáng, xa lửa, khe hở; thành hộp tới 85,8 °C.', 'Use vented, off fire; outer walls reach 85.8 °C.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Nối với bài Phản ứng hoá học: nhận ra phản ứng toả nhiệt khác phản ứng thu nhiệt và biến đổi vật lí.', 'Links to Chemical Reactions: distinguish exothermic reactions from endothermic and physical changes.') },
          { lesson: 'c8-oxides', note: q('Nối với bài Oxide: vôi sống CaO là oxide base, gặp nước tạo dung dịch base Ca(OH)₂.', 'Links to Oxides: quicklime CaO is a basic oxide that reacts with water into base Ca(OH)₂.') }
        ]
      },
      practice: {
        questions: [
          mc('c8tn-p1', 'connect',
            q('Nối với bài Phản ứng hoá học. Quá trình nào dưới đây cũng là phản ứng toả nhiệt giống gói nhiệt trong hộp lẩu?',
              'Link to Chemical Reactions. Which process below is also an exothermic chemical reaction like the hot pot pack?'),
            [
              [q('Nung đá vôi trong lò phải đốt lửa cấp nhiệt liên tục mới tạo được vôi sống', 'Heating limestone in a kiln needs continuous fire to form quicklime'),
                q('Quá trình phải nhận nhiệt liên tục, tắt lửa là dừng thì thuộc phản ứng toả nhiệt hay thu nhiệt?', 'A process that stops when the fire stops—is that exothermic or endothermic?')],
              [q('Cục nước đá để trong ly tan dần thành nước lỏng khi gặp không khí ấm', 'An ice cube in a glass melts slowly into liquid water in warm air'),
                q('Nước đá tan có tạo ra chất mới nào không, hay chỉ là biến đổi vật lí?', 'Does melting ice form a new substance, or is it only a physical change?')],
              [q('Than cháy trong bếp tạo chất mới và đưa nhiều nhiệt ra xung quanh', 'Charcoal burning in a stove forms new substances and releases heat'),
                q('Than cháy tạo khí mới và tự giải phóng nhiệt ra ngoài, giống phản ứng toả nhiệt trong gói.', 'Burning charcoal forms new substances and gives out heat, just like the pack.'), true],
              [q('Viên C sủi tan trong cốc nước làm ly nước mát hơn một chút khi cầm', 'An effervescent tablet fizzing in water makes the glass feel cooler'),
                q('Ly nước mát đi cho thấy phản ứng đang lấy nhiệt vào hay đưa nhiệt ra ngoài?', 'A cooler glass shows heat is being taken in—is that exothermic?')]
            ],
            q('Than cháy trong bếp là phản ứng hoá học toả nhiệt. Nung đá vôi và viên C sủi lấy nhiệt vào (thu nhiệt); còn nước đá tan chỉ là biến đổi vật lí, không phải phản ứng hoá học.',
              'Burning charcoal is an exothermic chemical reaction. Heating limestone and fizzing tablets absorb heat (endothermic), while melting ice is only a physical change.'),
            { svg: figP1, alt: q('Hình nét xám cắt ngang hộp lẩu tự sôi bên trái, khung dấu hỏi bên phải.', 'Neutral grey cross-section of a self-heating box on the left, question mark box on the right.') }),
          mc('c8tn-p2', 'find-error',
            q('Bạn Bảo nói: “Gói nhiệt xài rồi chỉ bị ướt thôi, đem phơi nắng thật khô là lần sau xài lại được.” Bảo nhầm ở đâu?',
              'Bao says: “A used heater pack is only wet—dry it in the sun and you can reuse it next time.” Where is Bao wrong?'),
            [
              [q('Phơi nắng làm lớp vỏ vải lọc bị co rút lại nên nước lần sau không thấm được', 'Sun-drying shrinks the filter cloth so water cannot soak in next time'),
                q('Nếu nước vẫn thấm vô được thì gói cũ có nóng lại không? Trong gói giờ là chất gì?', 'If water could still soak in, would the old pack heat again? What is inside it now?')],
              [q('Nắng không đủ nóng để làm bay hết nước, phải sấy bằng máy mới dùng lại được', 'Sunlight is not hot enough to dry it—only an oven makes it reusable'),
                q('Dù có làm bay hết nước thừa, chất mới sinh ra có tự biến ngược lại thành vôi sống không?', 'Even if extra water evaporates, does the new substance turn back into quicklime?')],
              [q('Gói xài rồi nặng thêm quá nhiều nên không đặt vừa dưới đáy hộp lẩu nữa', 'A used pack grows far too heavy to fit under the hot pot tray again'),
                q('Nếu gói vẫn đặt vừa thì nó có nóng lại không?', 'If the pack still fitted, would it heat up again?')],
              [q('Vôi sống đã thành vôi tôi là chất khác; phơi chỉ bay nước, không đổi lại được', 'Quicklime became slaked lime; drying removes water, not changing it back'),
                q('Phản ứng đã biến vôi sống thành vôi tôi; phơi khô chỉ làm bay nước thừa, không trả lại vôi sống.', 'Quicklime already turned into slaked lime; drying only evaporates water and cannot restore quicklime.'), true]
            ],
            q('Vôi sống đã phản ứng tạo chất mới là vôi tôi. Phơi nắng chỉ làm bay hơi phần nước thừa chứ không biến vôi tôi trở lại thành vôi sống, nên gói không dùng lại được.',
              'Quicklime has already reacted into slaked lime, a different substance. Drying only evaporates extra water and cannot turn slaked lime back into quicklime.'),
            { svg: figP2, alt: q('Gói nhiệt đã dùng đóng mảng trắng nứt bên trái, khung dấu hỏi bên phải.', 'A used heater pack set into a cracked white crust on the left, beside a question mark box.') }),
          mc('c8tn-p3', 'what-if',
            q('Giả sử bao ngoài của gói nhiệt bị rách, gói nằm trong tủ ẩm mấy tháng. Khi đem ra dùng thì hộp nóng ra sao, vì sao?',
              'Suppose the outer wrapper of a heater pack tore and it sat in a damp cupboard for months. When used, how well does it heat, and why?'),
            [
              [q('Nóng yếu, vì vôi sống đã phản ứng dần với hơi nước trong không khí ẩm', 'Heats weakly, as quicklime slowly reacted with moisture in damp air'),
                q('Hơi nước trong tủ ẩm đã làm phần lớn vôi sống phản ứng dần từ trước nên khi dùng còn ít chất.', 'Moisture in damp air reacted with most of the quicklime beforehand, leaving little to react.'), true],
              [q('Nóng mạnh hơn nhiều, vì để lâu mấy tháng làm vôi sống tích thêm nhiều nhiệt', 'Heats much stronger, as sitting for months lets quicklime store extra heat'),
                q('Vôi sống để trong tủ ẩm có tự tích thêm năng lượng hay bị hơi nước làm phản ứng dần?', 'Does quicklime store extra heat in damp air, or slowly react with water vapour?')],
              [q('Nóng y hệt gói mới nguyên, vì hơi nước trong không khí không thể phản ứng', 'Heats just like a sealed pack, because vapour in air cannot react with lime'),
                q('Hơi nước trong không khí vẫn là nước; khi bao ngoài rách, nó có chạm được vào vôi sống không?', 'Air moisture is still water—with a torn wrapper, can it reach the quicklime?')],
              [q('Làm hộp lạnh đi như tủ đá, vì vôi sống để ẩm chuyển thành phản ứng thu nhiệt', 'Chills the box like ice, because damp quicklime turns into a cooling reaction'),
                q('Vôi sống bị ẩm đã biến dần thành vôi tôi, nó có tạo ra phản ứng thu nhiệt làm lạnh không?', 'Damp quicklime slowly turns into slaked lime—does that create a cooling reaction?')]
            ],
            q('Khi bao ngoài rách và để nơi ẩm mấy tháng, vôi sống đã phản ứng dần với hơi nước trong không khí thành vôi tôi. Lúc đem dùng, lượng vôi sống còn lại rất ít nên hộp chỉ nóng yếu.',
              'With a torn wrapper in a damp cupboard, quicklime slowly reacts with air moisture into slaked lime. Little quicklime remains, so the box heats weakly.'),
            { svg: figP3, alt: q('Gói nhiệt có vết rách đỏ ở bao ngoài bên trái, khung dấu hỏi bên phải.', 'A heater pack with a red tear in its outer wrapper on the left, beside a question mark box.') }),
          {
            id: 'c8tn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một gói có 42 g calcium oxide phản ứng hết với nước. Biết cứ 56 g calcium oxide gặp 18 g nước tạo 74 g calcium hydroxide. Tạo bao nhiêu gam calcium hydroxide?',
              'Suppose a pack has 42 g of calcium oxide reacting fully with water. Every 56 g reacts with 18 g of water to make 74 g of calcium hydroxide. How many grams form?'),
            figure: { svg: figP4, alt: q('Bốn ô dữ kiện: gói 42 g CaO, 56 g CaO, cộng 18 g nước, tạo 74 g Ca(OH)₂, kèm ô dấu hỏi.', 'Four data tiles: 42 g CaO pack, 56 g CaO, plus 18 g water, gives 74 g Ca(OH)₂, plus a question mark box.') },
            answer: 55.5, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 42, feedback: q('42 g là phần vôi sống. Còn nước đã phản ứng thì đi đâu?', '42 g is the quicklime. Where did the water that reacted go?') },
              { value: 60, feedback: q('18 g nước đi với bao nhiêu gam vôi sống? Gói này có đủ chừng đó không?', '18 g of water goes with how much quicklime? Does this pack have that much?') },
              { value: 13.5, feedback: q('13,5 g là phần nước tham gia. Đề hỏi khối lượng của chất nào?', '13.5 g is the water that took part. Which substance does the question ask about?') }
            ],
            wrongFeedback: q('42 g bằng mấy phần của 56 g, và phần đó nhân với 74 g ra bao nhiêu?', 'What fraction of 56 g is 42 g, and what is that fraction of 74 g?'),
            hint: q('So 42 với 56 xem được tỉ lệ mấy phần tư, rồi tính cùng tỉ lệ đó của 74 g?', 'Compare 42 with 56 to find the ratio, then take that same share of 74 g?'),
            explain: q('42 g bằng 42 / 56 = 3/4 của 56 g. Lượng calcium hydroxide tạo thành là 42 × 74 : 56 = 55,5 g (gồm 42 g vôi sống và 13,5 g nước).',
              '42 g is 42 / 56 = 3/4 of 56 g. Calcium hydroxide formed is 42 × 74 / 56 = 55.5 g (42 g quicklime plus 13.5 g water).')
          },
          {
            id: 'c8tn-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng làm nóng thức ăn trong hộp lẩu tự sôi theo đúng thứ tự xảy ra.',
              'Put these five stages of heating food in a self-heating hot pot in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Nước lạnh được đổ tới vạch ở đáy hộp', 'Cold water is poured to the line at the base') },
              { text: q('Nước thấm qua lớp vải lọc vô trong gói', 'Water soaks through the filter cloth into the pack') },
              { text: q('Vôi sống phản ứng với nước, nhiệt toả ra', 'Quicklime reacts with water and releases heat') },
              { text: q('Nước quanh gói nóng lên rồi bốc hơi', 'Water around the pack heats up and turns to steam') },
              { text: q('Hơi nóng chạm đáy khay, thức ăn nóng dần', 'Hot steam meets the tray base so food warms up') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Nước lạnh đổ tới vạch rồi thấm qua vải lọc vào gói, vôi sống phản ứng toả nhiệt làm nước quanh gói sôi bốc hơi, hơi nóng chạm đáy khay làm thức ăn nóng dần.',
              'Cold water is poured to the line, soaks through the cloth, quicklime reacts and releases heat, water around the pack boils into steam, and steam heats the food tray.')
          },
          mc('c8tn-p6', 'real-world',
            q('Bảng ghi bốn loại gói giả sử (thức ăn 65 tới 92 °C, thành hộp 45 tới 85 °C). Đội cứu trợ cần thức ăn ít nhất 80 °C, thành hộp không quá 60 °C. Chọn gói nào?',
              'The table shows four supposed packs (food 65 to 92 °C, outer wall 45 to 85 °C). Relief teams need food at least 80 °C and wall at most 60 °C. Which pack fits?'),
            [
              [q('Gói A, vì thức ăn đạt mức 92 °C là nóng nhất trong bảng', 'Pack A, because 92 °C is the hottest food in the table'),
                q('Gói A rất nóng (92 °C), nhưng thành hộp 85 °C có không quá 60 °C không?', 'Pack A is hottest (92 °C), yet is an 85 °C wall at most 60 °C?')],
              [q('Gói B, vì thành hộp 45 °C là mát và an toàn nhất', 'Pack B, because a 45 °C wall is coolest and safest'),
                q('Gói B có thành mát (45 °C), nhưng thức ăn 65 °C có đạt ít nhất 80 °C không?', 'Pack B has a cool wall (45 °C), yet is 65 °C food at least 80 °C?')],
              [q('Gói C, vì thức ăn 88 °C và thành 55 °C đều đạt', 'Pack C, since 88 °C food and 55 °C wall both fit'),
                q('Gói C đạt cả hai điều kiện: thức ăn 88 °C từ 80 °C trở lên và thành hộp 55 °C không quá 60 °C.', 'Pack C meets both targets: 88 °C food is at least 80 °C and 55 °C wall is within 60 °C.'), true],
              [q('Gói D, vì hai mức 70 °C và 75 °C nằm gần nhau', 'Pack D, because 70 °C and 75 °C sit close together'),
                q('Con so từng số của Gói D: thức ăn 70 °C đã tới 80 °C chưa, thành 75 °C có quá 60 °C không?', 'Check both numbers for Pack D: does 70 °C food reach 80 °C, and is the 75 °C wall over 60 °C?')]
            ],
            q('Cần cả hai: thức ăn ít nhất 80 °C và thành hộp không quá 60 °C. Gói A thành quá nóng (85 °C), B thức ăn chưa đủ nóng (65 °C), D hỏng cả hai; chỉ Gói C (88 °C, 55 °C) đạt.', 'Both limits must hold: food at least 80 °C and wall at most 60 °C. Pack A’s wall is too hot (85 °C), B’s food too cool (65 °C), D fails both; only Pack C (88 °C, 55 °C) fits.'),
            { svg: figP6, alt: q('Bảng bốn loại gói giả sử: A 92 và 85 độ C; B 65 và 45 độ C; C 88 và 55 độ C; D 70 và 75 độ C.', 'Table of four supposed packs: A 92 and 85 °C; B 65 and 45 °C; C 88 and 55 °C; D 70 and 75 °C.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống giả sử về đổ nước quá vạch, so thời gian giữ nóng giữa hai hãng, và nhắc em nhỏ khi thấy khe nắp xì hơi.',
          'Three supposed cases on overfilling water, comparing two brands fairly, and warning a sibling near the steam vent.'),
        questions: [
          mc('c8tn-a1', 'real-world',
            q('Giả sử hai hộp cùng loại, cùng ngày sản xuất, gói còn nguyên; hộp trái đổ nước đúng vạch nóng hổi, hộp phải đổ cao gấp 3 vạch chỉ âm ấm. Nghi gì, kiểm sao?',
              'Suppose two identical fresh boxes have intact packs; left box filled to the line gets piping hot, right box filled 3 times higher stays lukewarm. What to suspect and test?'),
            [
              [q('Nghi gói hộp phải bị hãng bỏ thiếu vôi; đem hộp đó đổi lấy hộp khác rồi khỏi cần thử', 'The right pack was made with too little lime; swap the box and skip any test'),
                q('Đề cho biết hai hộp khác nhau rõ nhất ở chỗ nào?', 'What clear difference between the two boxes does the question give?')],
              [q('Nghi nước quá nhiều nên nhiệt chia mỏng; người lớn thử 2 hộp mới đúng vạch và 3× vạch, đo mỗi phút, lặp', 'Suspect excess water diluted heat; adult tests 2 new boxes at line vs 3×, logging each min'),
                q('Lượng nhiệt của gói chia cho quá nhiều nước nên nhiệt độ lên thấp; thử lặp với hai hộp mới cùng điều kiện kiểm chứng được ngay.', 'The pack’s heat is spread across too much water; repeating with two fresh boxes under equal conditions checks this cleanly.'), true],
              [q('Nghi vạch kẻ trên hộp phải in sai chỗ; dùng thước đo lại chiều cao vạch nước rồi kết luận', 'Suspect the fill line was printed wrong; measure the line height with a ruler and conclude'),
                q('Người lớn đã cố ý đổ nước cao gấp 3 lần vạch — vạch in có phải nguyên nhân chính không?', 'The water was poured 3 times above the line—is the printed line the real cause?')],
              [q('Nghi hộp phải đặt gần cửa sổ có gió; dời nó vô góc kín đúng một lần rồi đo lại', 'The right box sat near a windy window; move it to a corner and measure once'),
                q('Đề có nói hộp phải đặt chỗ gió không? Con số nào của hộp phải khác hộp trái?', 'Does the question mention wind? Which number differs for the right box?')]
            ],
            q('Cùng lượng nhiệt toả ra từ gói nhưng phải chia cho lượng nước gấp 3 lần nên nước và khay chỉ âm ấm. Kiểm bằng cách để người lớn lấy hai hộp mới cùng loại (một đúng vạch, một gấp 3), nước cùng nhiệt độ đầu, đo nhiệt kế mỗi phút và lặp lại.',
              'The same heat from the pack is shared across 3 times as much water, so it stays lukewarm. An adult tests two fresh identical boxes (1× vs 3× line) with equal starting water temperature, logging every minute across repeats.'),
            { svg: figA1, alt: q('Hai hộp lẩu cạnh nhau: hộp trái mực nước 1 lần vạch, hộp phải mực nước 3 lần vạch, bên phải là khung dấu hỏi.', 'Two hot pot boxes side by side: left at 1× water line, right at 3× water line, beside a question mark box.') }),
          mc('c8tn-a2', 'real-world',
            q('Giả sử nhóm con muốn biết hộp của hai hãng, hãng nào giữ thức ăn nóng lâu hơn. So sao cho công bằng nhất?',
              'Suppose your group wants to test which of two brands keeps food hot longer. How do you compare fairly?'),
            [
              [q('Hãng 1 để trong phòng kín còn hãng 2 đặt ngoài sân có gió, bấm giờ xem hộp nào nguội trước', 'Place brand 1 indoors and brand 2 outdoors in the breeze, timing which cools first'),
                q('Nếu hộp ngoài sân nguội trước thì do hãng hay do gió?', 'If the yard box cools first, is it the brand or the wind?')],
              [q('Hãng 1 đổ đầy khay thức ăn, hãng 2 chỉ đổ nửa khay rồi cùng bấm giờ xem hộp nào lâu nguội', 'Fill brand 1’s tray full and brand 2’s tray half full, then time which stays warm longer'),
                q('Một khay đầy và nửa khay có nguội mau như nhau không?', 'Do a full tray and a half tray cool at the same speed?')],
              [q('Mỗi hãng làm đúng một hộp, hộp nào còn bốc hơi lâu hơn thì kết luận hãng đó giữ nóng hơn', 'Make one box per brand and pick whichever keeps steaming longer'),
                q('Nhìn hơi có thay được nhiệt kế không? Một hộp đã đủ chắc chưa?', 'Can watching steam replace a thermometer? Is one box enough?')],
              [q('Người lớn làm cùng phòng, cùng lượng thức ăn và nước đúng vạch, bấm giờ tới còn 50 °C, mỗi hãng 3 hộp', 'Adult runs both in one room with equal food and lined water, timing down to 50 °C, 3 boxes each'),
                q('Giữ giống phòng, lượng thức ăn, nước đúng vạch, đo tới cùng mốc 50 °C và lặp 3 hộp mỗi hãng là công bằng và an toàn.', 'Holding room, food and lined water equal, timing to 50 °C over 3 boxes per brand is fair and safe.'), true]
            ],
            q('Phép so công bằng do người lớn làm trong cùng một phòng, cùng lượng thức ăn, đổ nước đúng vạch, đo bằng nhiệt kế từ lúc nóng nhất tới khi còn 50 °C và lặp lại mỗi hãng 3 hộp.',
              'A fair test is run by an adult in the same room with equal food and lined water, timing with a thermometer from peak heat down to 50 °C across 3 boxes per brand.'),
            { svg: figA2, alt: q('Hai hộp lẩu ghi hãng 1 và hãng 2 đặt cạnh nhau, bên phải là khung dấu hỏi.', 'Two hot pot boxes labelled brand 1 and brand 2 side by side, beside a question mark box.') }),
          {
            id: 'c8tn-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ thấy hơi xì ra ở khe nắp hộp lẩu, đòi lấy khăn bịt lại cho mau sôi. Con trả lời em thế nào?',
              'Your younger sibling sees steam hissing from the lid slit and wants to plug it with a towel so it boils faster. What will you say?'),
            figure: { svg: figA3, alt: q('Hình nét xám trung tính cắt ngang hộp lẩu có khe nắp xì hơi, bên phải là khung dấu hỏi.', 'A neutral grey cross-section of a self-heating box with steam at the lid slit, beside a question mark box.') },
            points: [
              q('Cản ngay không bịt: hơi và khí dồn lại làm bung nắp, văng nước nóng có vôi.', 'Stop them: trapped steam and gas can pop the lid and spray hot limewater.'),
              q('Nhắc đứng xa, đặt hộp trên mặt bàn phẳng, chỗ thoáng và tránh xa lửa.', 'Remind them to stand back, keep the box flat, vented and away from fire.'),
              q('Để người lớn mở nắp khi hộp đã hết xì hơi hẳn.', 'Let an adult open the lid only once steam stops hissing.')
            ],
            model: q('Đừng bịt khe nắp em ơi! Hơi nóng và khí bên trong không thoát ra được sẽ dồn lại làm bung nắp, văng nước nóng có vôi dễ gây bỏng lắm. Mình đứng xa ra, để hộp trên mặt bàn phẳng, chỗ thoáng, xa lửa, lát hết xì hơi thì để ba mẹ mở nắp nha.',
              'Do not plug the vent! Trapped hot steam and gas can build up, pop the lid and splash burning hot limewater. Let us stand back, keep the box flat in open air away from fire, and let an adult open it once the steam stops.'),
            explain: q('Câu trả lời tốt ngăn bịt khe hơi vì áp suất có thể làm bung nắp và văng nước nóng có vôi, nhắc đứng xa, để nơi thoáng xa lửa và chờ người lớn mở nắp khi hết xì hơi.',
              'A strong answer stops plugging the vent because pressure can pop the lid and splash hot limewater, keeps kids back in open air off fire, and waits for an adult once steaming stops.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (không dùng vôi, không dùng gói nhiệt): lấy 2 ly giống nhau, ly 1 nửa ly giấm, ly 2 nửa ly nước, để cùng chỗ nửa giờ; đặt ly trong cái tô cho khỏi tràn; bỏ vô mỗi ly 1 muỗng cà phê muối nở (baking soda), đợi sủi xong áp tay ngoài ly coi ly nào mát hơn; làm 3 lần, kẻ bảng; viết 2 câu: ly nào có phản ứng, và phản ứng đó khác gói nhiệt ở điểm nào.',
          'At-home task (no lime, no heater pack): take 2 identical glasses—half vinegar in glass 1, half water in glass 2—rest side by side for 30 min; set each in a bowl to catch overflow; add 1 teaspoon baking soda to each, wait until fizzing ends and feel the outside to see which is cooler; repeat 3 times in a table; write 2 sentences on which glass reacted and how it differs from the heater pack.')
      },
      review: {
        cards: [
          { id: 'c8tn-r1', front: q('Chất chính trong gói nhiệt lẩu tự sôi là gì và gặp nước tạo ra gì?', 'What is the main substance in a self-heating pack and what forms with water?'),
            back: q('Chất chính là vôi sống (calcium oxide), gặp nước xảy ra phản ứng hoá học tạo chất mới là vôi tôi (calcium hydroxide) và toả nhiều nhiệt.', 'The main substance is quicklime (calcium oxide), which reacts with water into a new substance, slaked lime (calcium hydroxide), releasing lots of heat.'),
            figure: { svg: figLimeReact, alt: altLime } },
          { id: 'c8tn-r2', front: q('Bột nhôm trong gói nhiệt có vai trò gì khi vôi tôi tạo dung dịch base?', 'What does the aluminium powder do once slaked lime forms a base solution?'),
            back: q('Trong dung dịch base đó, bột nhôm phản ứng toả thêm nhiệt và sinh ra khí hydrogen, là một chất khí cháy được.', 'In that base solution, aluminium powder reacts to release extra heat and flammable hydrogen gas.'),
            figure: { svg: figAlGas, alt: altAl } },
          { id: 'c8tn-r3', front: q('Thức ăn trong khay nóng lên bằng cách nào mà không chạm vô gói nhiệt?', 'How does the food in the tray heat up without touching the heater pack?'),
            back: q('Nhiệt từ phản ứng làm nước quanh gói sôi và bốc hơi; hơi nóng bay lên làm nóng đáy khay thức ăn nằm tách biệt phía trên.', 'Heat from the reaction boils water around the pack; rising hot steam warms the bottom of the separate food tray above.'),
            figure: { svg: figSteamTray, alt: altSteam } },
          { id: 'c8tn-r4', front: q('Hai con số thật có nguồn về hộp lẩu tự sôi nhắc ta điều gì?', 'What do the two sourced real-world measurements remind us about self-heating boxes?'),
            back: q('Thử 20 hộp ở Thượng Hải (2021): thành ngoài nóng nhất tới 85,8 °C, đủ gây bỏng. Hồng Kông (2022): thường phải đợi khoảng 15 phút thì ăn được.', 'A 2021 Shanghai test of 20 boxes hit 85.8 °C outside—enough to burn. A 2022 Hong Kong guide notes waiting about 15 min before eating.') },
          { id: 'c8tn-r5', front: q('Cần giữ nguyên tắc an toàn nào khi dùng hộp lẩu tự sôi?', 'What safety rules apply when using a self-heating hot pot box?'),
            back: q('Để người lớn làm đúng nhãn, nơi thoáng, xa lửa, không bịt khe hơi, không xé gói hay sờ hộp nóng; vôi văng vào mắt rửa ngay thật nhiều nước sạch rồi đi bệnh viện liền.', 'Adults follow labels in open air off fire, never block vents, tear packs or touch hot boxes; flush lime from eyes thoroughly and seek medical care at once.'),
            figure: { svg: figSafeBox, alt: altSafe } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
