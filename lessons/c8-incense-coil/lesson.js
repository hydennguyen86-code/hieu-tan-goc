/* Lesson: c8-incense-coil — Nhang vòng cháy suốt đêm: sao không bùng thành lửa? /
 * Incense coil: why does it glow all night and never burst into flame?
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Đại học Quốc gia Đài Loan 2005,
 *   https://scholars.lib.ntu.edu.tw/entities/publication/493640bf-478c-4821-bd89-a135d5f9daaa [trích]:
 *   đầu nhang cháy âm ỉ 400–650 °C, trên 650 °C chuyển sang cháy có ngọn lửa; thêm oxygen thì nóng hơn; gió mạnh quá làm nguội.
 * - Ino và Ishikawa 1942,
 *   https://www.jstage.jst.go.jp/article/jmsj1923/20/11/20_11_418/_article/-char/en [trích]:
 *   gió khoảng 1,5 m/s thì vài que tắt, 3 m/s thì tắt hết; độ ẩm ảnh hưởng mạnh hơn nhiệt độ.
 * - Mukunda và cộng sự 2007, https://doi.org/10.1080/00102200600970019 [trích]:
 *   nhang cháy trên bề mặt nhờ oxygen tới bề mặt; tốc độ phụ thuộc oxygen, gió và bề dày.
 * - Venkat và cộng sự 2020, https://doi.org/10.1088/1757-899x/912/4/042002 [trích]:
 *   thỏi nhang đứng, không gió, cháy khoảng 0,2 cm mỗi phút.
 * - VnExpress 18/7/2020, https://vnexpress.net/nguoi-to-mau-cho-lang-huong-thuy-xuan-4129462.html [trích]:
 *   bột quế, mùn cưa, keo trộn nước; chân nhang còn ẩm thì đốt sẽ tắt giữa chừng.
 * - Khơi Chuyện, https://www.youtube.com/watch?v=e_hL7cR5Oxg [xem]:
 *   làng Quảng Phú Cầu chẻ tăm, nhuộm, phơi cho khô đều, lăn bột, phơi lại; ẩm thì mốc.
 * - Matt Davis, https://www.youtube.com/watch?v=7_Lar1cZe10 [xem]:
 *   so cháy có ngọn lửa với cháy âm ỉ; ngọn lửa là khí cháy, than cháy ở bề mặt và để lại tro.
 *
 * Lưu ý phạm vi và số liệu: lí do cuộn thành vòng xoắn ốc và chuyện hai vòng chạm nhau là suy luận từ kiến thức chung.
 * Ba con số thật (400–650 °C; gió 1,5 và 3 m/s; tốc độ 0,2 cm mỗi phút) đến từ ba thí nghiệm khác nhau nên nêu tách bạch.
 * Mọi tình huống và bảng số liệu trong câu hỏi (thỏi châm hai đầu, đình làng gió lùa, dây đồng quấn nhang, cuộn nhang 150 cm cháy
 * 1 cm mỗi 6 phút từ 20 giờ tới 5 giờ sáng, bảng bốn loại nhang vòng A/B/C/D, tuần trời nồm, thử sợi to và nhỏ) và trò 1
 * đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', ORANGE = '#f97316', BLUE = '#1d4ed8', GREEN = '#15803d',
    BROWN = '#92400e', ASH = '#94a3b8', LINE = '#334155', SKY = '#e0f2fe', SURF = '#0284c7',
    SLATE = '#64748b', AMBER = '#f59e0b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m\/s|m|°C|giờ|phút|câu|lần|vòng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m\/s|m|°C|hours?|min|cases?|times?|rings?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.6"' : '') + '/>';
  }
  function ellipse(cx, cy, rx, ry, fill, stroke, sw) {
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
  }
  /* Incense coil on metal stand and porcelain dish, glowing outer tip, grey ash & thin smoke wisp (no flame) */
  function coilStand(cx, baseY, rOut, opts) {
    opts = opts || {};
    var cy = baseY - 38;
    var s = ellipse(cx, baseY, rOut + 16, 10, '#ffffff', SLATE, 1.8) +
      path('M' + r1(cx) + ',' + r1(baseY - 4) + ' V' + r1(cy), SLATE, 3) +
      '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(rOut) + '" fill="none" stroke="' + BROWN + '" stroke-width="4" stroke-dasharray="150 32"/>' +
      '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(rOut - 10) + '" fill="none" stroke="' + BROWN + '" stroke-width="4"/>' +
      '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(rOut - 20) + '" fill="none" stroke="' + BROWN + '" stroke-width="3.6"/>' +
      dot(cx, cy, 3.5, SLATE);
    if (!opts.noGlow) {
      s += path('M' + r1(cx + rOut - 2) + ',' + r1(cy + 12) + ' L' + r1(cx + rOut) + ',' + r1(cy), ASH, 4) +
        dot(cx + rOut, cy, 4.5, ORANGE) + dot(cx + rOut, cy, 2.3, RED) +
        path('M' + r1(cx + rOut + 2) + ',' + r1(cy - 6) + ' Q' + r1(cx + rOut + 10) + ',' + r1(cy - 20) + ' ' + r1(cx + rOut) + ',' + r1(cy - 34), ASH, 2);
    }
    return s;
  }

  /* ---------- Hook figure ---------- */
  var figHook = card(
    rect(18, 22, 162, 136, SKY, SLATE, 2, 10) +
    coilStand(98, 144, 30) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(220, 22, 162, 136, '#fff7ed', AMBER, 2, 10) +
    rect(254, 126, 94, 14, BROWN, LINE, 1.6, 3) +
    path('M278,124 Q288,68 302,102 Q314,58 326,124', ORANGE, 4) +
    path('M290,124 Q302,86 314,124', RED, 3.5) +
    lab(100, 198, 'chấm đỏ âm ỉ', 'glows all night', RED) +
    lab(300, 198, 'củi bùng lửa', 'wood flames up', ORANGE),
    240
  );

  /* ---------- Chain 1 (BEFORE c1): powder, reaction, smouldering ---------- */
  var figSurface = card(
    rect(22, 22, 156, 136, '#ffffff', SLATE, 2, 10) +
    rect(44, 86, 78, 14, BROWN, LINE, 1.6, 4) +
    dot(124, 93, 5, ORANGE) + dot(124, 93, 2.5, RED) +
    dot(148, 72, 4, BLUE) + dot(154, 94, 4, BLUE) + dot(144, 114, 4, BLUE) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(222, 22, 156, 136, '#f8fafc', SURF, 2, 10) +
    path('M246,126 H344', BROWN, 6, ' stroke-linecap="round"') +
    dot(344, 126, 5, ORANGE) + dot(344, 126, 2.5, RED) +
    path('M344,116 Q354,96 344,78', ASH, 2.2) +
    lab(100, 198, 'cháy bề mặt', 'surface glow', RED) +
    lab(300, 198, 'không có lửa', 'no flame forms', BLUE),
    240
  );

  var figHeatPass = card(
    rect(22, 22, 356, 136, SKY, SLATE, 2, 10) +
    rect(44, 82, 126, 20, BROWN, LINE, 1.8, 4) +
    rect(170, 82, 38, 20, ORANGE, RED, 1.8, 4) +
    rect(208, 82, 122, 20, ASH, SLATE, 1.8, 4) +
    go(170, 62, 122, 62, RED, 4.5) +
    lab(104, 198, 'truyền nhiệt', 'heat moves on', RED) +
    lab(296, 198, 'để lại tàn xám', 'leaves grey ash', SLATE),
    240
  );

  var figPack = card(
    rect(22, 22, 156, 136, '#ffffff', SLATE, 2, 10) +
    rect(46, 86, 108, 18, BROWN, LINE, 1.8, 4) +
    dot(100, 64, 4, BLUE) + dot(126, 68, 4, BLUE) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(222, 22, 156, 136, '#ffffff', SLATE, 2, 10) +
    dot(264, 96, 5, BROWN) + dot(282, 88, 5, BROWN) + dot(300, 96, 5, BROWN) +
    dot(318, 88, 5, BROWN) + dot(336, 96, 5, BROWN) +
    dot(274, 72, 4, BLUE) + dot(300, 70, 4, BLUE) + dot(326, 72, 4, BLUE) +
    lab(100, 198, 'ép chặt: chậm', 'packed: slow', BROWN) +
    lab(300, 198, 'tơi: thoáng', 'loose: more air', BLUE),
    240
  );

  /* ---------- Chain 2 (BEFORE c2): wind, damp & coil shape ---------- */
  var figWind = card(
    rect(22, 22, 156, 136, '#ffffff', SLATE, 2, 10) +
    path('M42,102 H102', BROWN, 5, ' stroke-linecap="round"') + dot(104, 102, 5, ORANGE) +
    go(154, 102, 122, 102, BLUE, 3.5) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(222, 22, 156, 136, '#ffffff', SLATE, 2, 10) +
    path('M242,102 H302', BROWN, 5, ' stroke-linecap="round"') + dot(304, 102, 4, SLATE) +
    go(362, 86, 318, 86, RED, 4) + go(362, 104, 318, 104, RED, 4) + go(362, 122, 318, 122, RED, 4) +
    lab(100, 198, 'gió nhẹ: mau', 'soft wind: fast', BLUE) +
    lab(300, 198, 'gió mạnh: tắt', 'strong: out', RED),
    240
  );

  var figCoilGap = card(
    rect(22, 22, 356, 136, SKY, SLATE, 2, 10) +
    coilStand(140, 144, 32) +
    path('M226,92 H346', BROWN, 5, ' stroke-linecap="round"') +
    dot(346, 92, 4.5, ORANGE) +
    lab(104, 198, 'cuộn gọn đều', 'spaced spiral', BROWN) +
    lab(296, 198, 'cháy một đầu', 'one-end burn', RED),
    240
  );

  /* ---------- Chain 3 (AFTER c2): real measured numbers ---------- */
  var figRealNum = card(
    lab(200, 26, 'Số đo từ 3 thí nghiệm', 'From 3 separate tests', BLUE) +
    rect(12, 62, 376, 58, '#fff7ed', ORANGE, 1.8, 8) +
    lab(200, 88, 'Đầu nhang: 400–650 °C', 'Tip: 400–650 °C', RED) +
    rect(12, 130, 376, 58, '#f0fdf4', GREEN, 1.8, 8) +
    lab(200, 156, '3 m/s tắt · 0,2 cm/phút', '3 m/s out · 0.2 cm/min', GREEN),
    206
  );

  /* ---------- Summary diagram ---------- */
  var figSummary = card(
    coilStand(100, 114, 26) +
    path('M200,20 V118', '#cbd5e1', 2) +
    path('M244,74 H316', BROWN, 5, ' stroke-linecap="round"') + dot(318, 74, 4.5, ORANGE) +
    dot(344, 62, 4, BLUE) + dot(348, 82, 4, BLUE) +
    path('M20,136 H380', '#cbd5e1', 2) +
    path('M200,144 V264', '#cbd5e1', 2) +
    lab(100, 174, 'cháy bề mặt', 'surface glow', RED) +
    lab(300, 174, 'cần oxygen', 'needs oxygen', BLUE) +
    lab(100, 232, 'ép chặt: đều', 'packed: even', BROWN) +
    lab(300, 232, 'tránh gió, ẩm', 'dry & calm', GREEN),
    274
  );

  /* ---------- Question figures (all neutral, no answers leaked) ---------- */
  var figC1 = card(
    rect(22, 26, 156, 130, '#ffffff', SLATE, 2, 10) +
    path('M44,68 H150', BROWN, 7) + dot(152, 68, 6, ORANGE) +
    path('M50,116 H150', BROWN, 7) + dot(152, 116, 6, ORANGE) + dot(48, 116, 6, ORANGE) +
    go(188, 90, 224, 90, AMBER, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'châm hai đầu: bao lâu?', 'both ends lit: how long?', RED),
    244
  );

  var figC2 = card(
    rect(22, 26, 156, 130, SKY, SLATE, 2, 10) +
    coilStand(84, 140, 24, { noGlow: true }) +
    go(164, 72, 124, 72, BLUE, 3.8) + go(164, 96, 124, 96, BLUE, 3.8) +
    go(188, 90, 224, 90, SURF, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'gió lùa tắt: làm sao?', 'draft blows out: fix?', BLUE),
    244
  );

  var figP1 = card(
    rect(16, 24, 106, 134, '#ffffff', SLATE, 2, 10) +
    path('M36,104 H96', ASH, 5, ' stroke-linecap="round"') + dot(96, 104, 4, ORANGE) +
    same(69, 60, 'A', INK, 22) +
    rect(134, 24, 106, 134, '#ffffff', SLATE, 2, 10) +
    rect(176, 84, 22, 46, '#fef3c7', AMBER, 1.8, 3) +
    same(187, 60, 'B', INK, 22) +
    rect(252, 24, 132, 134, '#ffffff', SLATE, 2, 10) +
    rect(288, 84, 58, 48, SKY, BLUE, 1.8, 6) +
    same(317, 60, 'C', INK, 22) +
    lab(200, 198, 'việc nào tạo chất mới?', 'which makes new matter?', BLUE),
    244
  );

  var figP2 = card(
    rect(22, 26, 156, 130, '#ffffff', SLATE, 2, 10) +
    path('M42,102 H108', BROWN, 5, ' stroke-linecap="round"') +
    dot(110, 102, 5, ORANGE) + dot(110, 102, 2.5, RED) +
    rect(126, 68, 34, 62, '#f8fafc', SLATE, 1.8, 3) +
    go(188, 90, 224, 90, RED, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'bạn Trúc nhầm ở đâu?', 'where is Truc wrong?', RED),
    244
  );

  var figP3 = card(
    rect(22, 26, 156, 130, '#ffffff', SLATE, 2, 10) +
    path('M36,92 H150', BROWN, 8) + dot(152, 92, 6.5, ORANGE) +
    path('M82,80 L88,104 M90,80 L96,104 M98,80 L104,104 M106,80 L112,104', AMBER, 5, ' stroke-linecap="round"') +
    go(188, 90, 224, 90, AMBER, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'gặp dây đồng: chuyện gì?', 'at the copper wire: then?', AMBER),
    244
  );

  var figP4 = card(
    rect(14, 18, 178, 62, SKY, SURF, 2, 10, ' class="p4-tile"') +
    lab(103, 44, 'Dài: 150 cm', 'Len: 150 cm', BLUE) +
    rect(208, 18, 178, 62, '#f8fafc', SLATE, 2, 10, ' class="p4-tile"') +
    lab(297, 44, '6 phút: 1 cm', '6 min: 1 cm', INK) +
    rect(14, 94, 178, 62, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(103, 120, '20 → 5 giờ', '20:00–5:00', BROWN) +
    rect(208, 94, 178, 62, '#fef2f2', RED, 2, 10, ' class="p4-tile"') +
    lab(297, 120, 'Còn: ? cm', 'Left: ? cm', RED) +
    lab(200, 196, 'Tới sáng còn ? cm', 'Left by morning: ? cm', RED),
    240
  );

  var figP5 = card(
    rect(17, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(44, 108, '1', BLUE, 26) +
    go(74, 99, 92, 99, LINE, 4) +
    rect(95, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(122, 108, '2', BLUE, 26) +
    go(152, 99, 170, 99, LINE, 4) +
    rect(173, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(200, 108, '3', BLUE, 26) +
    go(230, 99, 248, 99, LINE, 4) +
    rect(251, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(278, 108, '4', BLUE, 26) +
    go(308, 99, 326, 99, LINE, 4) +
    rect(329, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(356, 108, '5', BLUE, 26),
    190
  );

  var figP6 = card(
    lab(200, 26, 'Bốn loại nhang (giả sử)', 'Four coils (assumed)', BLUE) +

    rect(4, 62, 74, 50, SKY, SLATE, 2, 6) + lab(41, 82, 'Loại', 'Type', INK) +
    rect(82, 62, 156, 50, SKY, SLATE, 2, 6) + lab(160, 82, 'Giờ cháy', 'Hours', INK) +
    rect(242, 62, 154, 50, SKY, SLATE, 2, 6) + lab(319, 82, 'Tắt/10', 'Out/10', INK) +

    rect(4, 118, 74, 48, '#ffffff', SLATE, 2, 6, ' class="coil-row"') + same(41, 149, 'A', INK, 22) +
    rect(82, 118, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 149, '5', INK, 22) +
    rect(242, 118, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 149, '0', INK, 22) +

    rect(4, 172, 74, 48, '#ffffff', SLATE, 2, 6, ' class="coil-row"') + same(41, 203, 'B', INK, 22) +
    rect(82, 172, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 203, '10', INK, 22) +
    rect(242, 172, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 203, '1', INK, 22) +

    rect(4, 226, 74, 48, '#ffffff', SLATE, 2, 6, ' class="coil-row"') + same(41, 257, 'C', INK, 22) +
    rect(82, 226, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 257, '12', INK, 22) +
    rect(242, 226, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 257, '6', INK, 22) +

    rect(4, 280, 74, 48, '#ffffff', SLATE, 2, 6, ' class="coil-row"') + same(41, 311, 'D', INK, 22) +
    rect(82, 280, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 311, '4', INK, 22) +
    rect(242, 280, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 311, '7', INK, 22) +

    lab(200, 360, 'Loại nào đạt cả hai?', 'Which fits both?', RED),
    400
  );

  var figA1 = card(
    rect(22, 26, 156, 130, SKY, SLATE, 2, 10) +
    path('M44,116 H112', BROWN, 5, ' stroke-linecap="round"') + dot(112, 116, 4, INK) +
    dot(64, 72, 4, BLUE) + dot(92, 66, 4, BLUE) + dot(122, 74, 4, BLUE) +
    go(188, 90, 224, 90, AMBER, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'trời nồm dễ tắt: cất sao?', 'humid week: store how?', BLUE),
    244
  );

  var figA2 = card(
    rect(22, 26, 156, 130, '#ffffff', SLATE, 2, 10) +
    path('M44,72 H152', BROWN, 9, ' stroke-linecap="round"') +
    path('M44,118 H152', BROWN, 3.5, ' stroke-linecap="round"') +
    go(188, 90, 224, 90, SURF, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'thử sợi to và nhỏ công bằng?', 'fair thick vs thin test?', AMBER),
    244
  );

  var figA3 = card(
    rect(16, 26, 112, 130, '#ffffff', SLATE, 2, 10) +
    coilStand(72, 140, 24) +
    rect(144, 26, 112, 130, '#ffffff', SLATE, 2, 10) +
    path('M162,94 H222', BROWN, 5.5, ' stroke-linecap="round"') + dot(224, 94, 5, ORANGE) +
    rect(272, 26, 112, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(328, 104, '?', RED, 36) +
    lab(200, 198, 'ngăn và giải thích sao?', 'how to warn & explain?', RED),
    244
  );

  var altSurface = q('Bên trái là đầu nhang tiếp xúc với các hạt oxygen ở mặt ngoài; bên phải là sợi nhang cháy âm ỉ không thành ngọn lửa.',
    'Left shows oxygen reaching the outer glowing tip; right shows the incense smouldering with smoke and no flame.');
  var altHeatPass = q('Nhiệt từ chấm đỏ truyền sang làm nóng và khô đoạn bột nâu kế bên, để lại lớp tàn xám phía sau.',
    'Heat from the glowing tip warms and dries the next brown section, leaving grey ash behind.');
  var altPack = q('Bên trái là bột ép chặt chỉ chạm không khí ở mặt ngoài; bên phải là bột để tơi có nhiều khoảng hở cho không khí vào.',
    'Left shows tightly packed powder meeting air only outside; right shows loose powder with air all around.');
  var altWind = q('Bên trái gió nhẹ thổi tới làm cháy nhanh hơn; bên phải gió mạnh thổi mất nhiệt làm đầu nhang tắt.',
    'Left shows a gentle breeze speeding the glow; right shows strong wind cooling the tip out.');
  var altCoilGap = q('Cuộn nhang vòng đặt trên giá với các vòng không chạm nhau, cháy dần từ một đầu.',
    'An incense coil on a stand with spaced rings burning steadily from one end.');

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
    id: 'c8-incense-coil',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng hoá học lớp 8. Cũng là bột gỗ, sao nhang vòng chỉ đỏ một chấm suốt đêm mà không bùng thành lửa?',
      'Grade 8 chemistry extension. Also made of wood powder — why does an incense coil glow all night without bursting into flame?'),
    terms: [
      q('phản ứng hoá học', 'chemical reaction'),
      q('phản ứng toả nhiệt', 'exothermic reaction'),
      q('chất mới', 'new substance'),
      q('oxygen', 'oxygen'),
      q('tốc độ phản ứng', 'reaction rate'),
      q('diện tích tiếp xúc', 'contact area')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Khơi Chuyện', verified: '2026-12-31', title: q('Làng hương Quảng Phú Cầu: vì sao cả làng đỏ rực?', 'Quang Phu Cau incense village (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=e_hL7cR5Oxg' },
      { kind: 'video', lang: 'en', source: 'Matt Davis', verified: '2026-12-31', title: q('Cháy âm ỉ khác cháy có ngọn lửa thế nào? (tiếng Anh, chỉ xem, không làm theo)', 'Smouldering vs Flaming combustion'), url: 'https://www.youtube.com/watch?v=7_Lar1cZe10' }
    ],
    steps: {
      hook: {
        scenario: q('Chập tối ở đình làng, người lớn đặt một cuộn nhang vòng lên giá sứ. Đầu nhang chỉ là một chấm đỏ nhỏ. Sáng hôm sau chấm đỏ vẫn còn, đi gần hết các vòng mà chưa lúc nào có ngọn lửa, trong khi bó củi bên bếp cháy bùng hết rất nhanh.',
          'At dusk in the village hall, an adult sets an incense coil on a stand. Only a tiny red dot glows. By morning it has crept through nearly every ring without ever bursting into flame, unlike firewood that blazes up fast.'),
        prompt: q('Con đoán vì sao cuộn nhang vòng cháy âm ỉ rất lâu mà không bùng thành ngọn lửa như bó củi?',
          'Why do you guess the incense coil glows slowly all night instead of blazing like firewood?'),
        figure: { svg: figHook, alt: q('Bên trái là cuộn nhang vòng trên giá sứ có chấm đỏ nhỏ và làn khói mảnh; bên phải là thanh củi đang bùng ngọn lửa.',
          'Left shows an incense coil on a stand with a tiny red tip and thin smoke; right shows firewood blazing with flames.') },
        options: [
          { text: q('Người làm nhang trộn thêm thuốc hãm lửa nên bột gỗ không nóng được', 'Makers mix in fire-stopping chemicals so the powder stays cool') },
          { text: q('Cháy chậm trên bề mặt bột ép chặt nên ít khí cháy để thành lửa', 'Slow burning on the packed tip gives too little gas to flame') },
          { text: q('Đầu nhang thực ra không có phản ứng cháy mà chỉ phát sáng nhẹ', 'The glowing tip is not really burning and only gives off faint light') }
        ],
        answer: 1,
        reveal: q('Nhang cháy là **phản ứng hoá học toả nhiệt** với oxygen ngay trên bề mặt đầu bột ép chặt. Đầu nhang nhỏ, khí cháy bốc ra ít nên không tạo ngọn lửa mà tự duy trì âm ỉ. Vậy điều gì làm nó cháy nhanh, chậm hay tắt?',
          'Incense burning is an **exothermic chemical reaction** with oxygen right on the packed tip surface. Too little flammable gas rises to form a flame, so it glows steadily. What speeds it up, slows it down, or puts it out?')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều là sợi nhang mẫu giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cases in Game 1 use an assumed sample stick. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'c8-incense-coil/lab',
        tasks: [
          { id: 'c8nh-t1', auto: true, text: q('Mở Nhang cháy nhanh hơn hay chậm hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Faster or slower burn? Get 4 cases right on the first guess.') },
          { id: 'c8nh-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'c8nh-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những thay đổi nào làm nhang cháy nhanh hơn, chậm hơn hay giữ nguyên?', 'Answer for yourself, then tick: in Game 1, which changes made incense burn faster, slower, or stay the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Nhang làm từ gì và vì sao chỉ cháy âm ỉ ở bề mặt?', 'What incense is made of and why it smoulders on the surface'),
            items: [
              { svg: figSurface, alt: altSurface,
                text: q('Bột gỗ, thảo mộc và keo cây ép thành sợi; cháy với oxygen toả nhiệt, sinh khí và tàn.', 'Wood powder, herbs and plant glue react with oxygen, releasing heat, gas and ash.') },
              { svg: figHeatPass, alt: altHeatPass,
                text: q('Phản ứng chỉ diễn ra ở đầu nhang; nhiệt làm khô đoạn kế tiếp, mất nhiệt nhanh thì tắt.', 'Reaction stays on the outer tip; heat dries the next bit, and fast heat loss puts it out.') },
              { svg: figPack, alt: altPack,
                text: q('Bột ép chặt hạn chế oxygen vào trong nên cháy chậm ở mặt ngoài, ít khí để thành lửa.', 'Packed powder blocks oxygen inside so it burns slowly outside with too little gas to flame.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8nh-c1', 'explain',
              q('Giả sử một thỏi nhang châm một đầu thì cháy hết sau 40 phút. Người lớn lấy thỏi giống hệt, châm cả hai đầu cùng lúc. Bao lâu thì hết, vì sao?', 'Suppose an incense stick lit at one end lasts 40 minutes. An adult takes an identical stick and lights both ends at once. How long does it last, and why?'),
            [
              [q('Vẫn 40 phút, vì lượng bột trong hai thỏi nhang bằng nhau', 'Still 40 minutes, because both sticks hold the same amount of powder'),
                q('Cùng lượng bột, nhưng lúc này có mấy chỗ đang phản ứng với oxygen?', 'Same powder, but how many spots are now reacting with oxygen?')],
              [q('Khoảng 20 phút, vì có hai chỗ cháy, mỗi chỗ vẫn đi nhanh như cũ', 'About 20 minutes, because two spots burn, each moving as fast as before'),
                q('Mỗi chấm đỏ chỉ phải đi nửa thỏi, còn tốc độ của từng chấm không đổi.', 'Each glowing spot covers only half the stick, at its usual speed.'), true],
              [q('Khoảng 20 phút, vì mỗi chấm đỏ giờ chạy nhanh gấp đôi lúc trước', 'About 20 minutes, because each glowing spot now moves twice as fast'),
                q('Hai đầu ở xa nhau. Điều gì có thể làm riêng từng chấm chạy nhanh hơn?', 'The ends are far apart. What could make each single spot go faster?')],
              [q('Khoảng 80 phút, vì hai chấm đỏ phải chia nhau lượng oxygen', 'About 80 minutes, because the two spots must share the oxygen'),
                q('Ngoài trời thoáng thì oxygen quanh hai đầu nhang có thiếu không?', 'In open air, is there really a shortage of oxygen around the two ends?')]
            ],
            q('Phản ứng chỉ xảy ra ở đầu đang cháy. Châm hai đầu là có hai chỗ phản ứng cùng lúc, nên cả thỏi hết sau khoảng 20 phút. Tốc độ của từng chấm đỏ vẫn như cũ.', 'The reaction happens only at a burning tip. Lighting both ends gives two reacting spots, so the stick is gone in about 20 minutes. Each spot still moves at its usual speed.'),
            { svg: figC1, alt: q('Một thỏi nhang có chấm đỏ ở một đầu và một thỏi giống hệt có chấm đỏ ở cả hai đầu; bên phải là ô dấu hỏi.', 'One stick glowing at one end and an identical stick glowing at both ends; on the right is a question mark box.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Thổi càng mạnh thì nhang càng cháy nhanh?” Không. Gió nhẹ thêm oxygen, nhưng gió mạnh quá thổi mất nhiệt làm nhang tắt.', '“Does blowing harder always speed it up?” No. Soft wind adds oxygen, yet strong wind carries heat away and puts it out.') },
          {
            type: 'chain',
            title: q('Gió, độ ẩm và cách cuộn vòng giữ cho nhang cháy suốt đêm', 'Wind, moisture, and the spiral shape that burns all night'),
            items: [
              { svg: figWind, alt: altWind,
                text: q('Gió nhẹ thêm oxygen, gió mạnh làm nguội tắt; nhang ẩm tốn nhiệt bay hơi nước nên dễ tắt.', 'Soft wind adds oxygen while strong wind cools it; damp incense spends heat drying water.') },
              { svg: figCoilGap, alt: altCoilGap,
                text: q('Cuộn vòng xoắn ốc giúp cháy lâu mà gọn; các vòng cách nhau để lửa âm khỏi nhảy vòng.', 'Coiling saves space for hours of burning; keeping rings apart stops the glow jumping across.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8nh-c2', 'real-world',
              q('Giả sử đình làng nằm chỗ gió lùa mạnh, nhang vòng cứ tới khuya là tắt. Người lớn nên chọn cách nào để nhang cháy đều mà vẫn an toàn?',
                'Suppose the village hall sits in a strong draft so the incense coil keeps going out at night. Which step keeps it glowing steadily and safely?'),
              [
                [q('Đặt giá nhang vào góc khuất gió lùa nhưng vẫn thoáng khí', 'Move the stand to a draft-free corner with open fresh air'),
                  q('Chỗ khuất gió tránh làm nguội đầu nhang mà vẫn đủ oxygen lưu thông để nhang cháy đều suốt đêm.', 'A sheltered yet airy corner stops wind from cooling the tip while supplying enough oxygen all night.'), true],
                [q('Úp kín cuộn nhang bằng một chiếc nồi lớn để chặn hết gió', 'Cover the coil tightly under a big pot to block all wind'),
                  q('Nếu úp kín bằng chiếc nồi thì không khí bên trong có còn đủ oxygen cho phản ứng cháy suốt đêm không?', 'Under a closed pot, will enough fresh oxygen stay inside for burning all night?')],
                [q('Vẩy thêm ít nước lên cuộn nhang cho nặng để gió khỏi lay', 'Sprinkle water onto the coil to weigh it down against wind'),
                  q('Nước thấm vào bột nhang sẽ giúp đầu nhang giữ nhiệt hay làm tốn nhiệt bay hơi nước và tắt nhanh hơn?', 'Does water help the tip stay hot, or soak up heat to evaporate and put it out faster?')],
                [q('Bật thêm chiếc quạt mạnh thổi thẳng vào đầu nhang cho đượm', 'Turn a strong fan directly onto the glowing tip to boost it'),
                  q('Gió mạnh quá sẽ cung cấp thêm nhiệt hay thổi mất nhiệt ở đầu chấm đỏ nhỏ khiến nhang tắt?', 'Does strong wind add heat, or blow heat away from the small glowing tip and extinguish it?')]
              ],
              q('Chuyển giá nhang vào góc khuất gió lùa giúp đầu nhang không bị thổi mất nhiệt, đồng thời không gian vẫn thoáng để oxygen tiếp tục đi tới bề mặt đang cháy.',
                'Moving the stand out of the draft stops wind from cooling the glowing tip, while open air keeps supplying fresh oxygen for a steady burn.'),
              { svg: figC2, alt: q('Cuộn nhang vòng bị gió lùa thổi tắt, chỉ mũi tên sang ô dấu hỏi xem người lớn nên đặt thế nào.', 'An incense coil blown out by drafts points to a question mark box asking what adults should do.') })
          },
          {
            type: 'chain',
            title: q('Những con số đo thật từ ba thí nghiệm riêng biệt', 'Real measurements from three separate experiments'),
            items: [
              { svg: figRealNum, alt: q('Số đo thật từ ba thí nghiệm khác nhau: đầu nhang 400 đến 650 độ C; gió 3 m mỗi giây làm tắt hết; tốc độ 0,2 cm mỗi phút.', 'Real numbers from three tests: tip 400 to 650 °C; 3 m/s wind puts sticks out; 0.2 cm per minute.'),
                text: q('Đầu nhang cháy âm ỉ nóng khoảng 400–650 °C; vượt quá mức này dễ bùng thành ngọn lửa.', 'A smouldering tip reaches about 400–650 °C; above that temperature it easily bursts into flame.') },
              { svg: figWind, alt: altWind,
                text: q('Thí nghiệm khác: gió 1,5 m/s vài que tắt, 3 m/s tắt hết; thỏi đứng yên cháy 0,2 cm/phút.', 'Other tests: 1.5 m/s puts some out, 3 m/s puts all out; still sticks burn ~0.2 cm/min.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Số đo thật (3 thí nghiệm riêng): đầu nhang 400–650 °C; gió 1,5–3 m/s làm tắt; thỏi đứng yên cháy ~0,2 cm/phút.', 'Measured (3 separate tests): tip 400–650 °C; 1.5–3 m/s wind extinguishes it; still stick burns ~0.2 cm/min.') },
          { type: 'callout', kind: 'myth', text: q('“Tàn xám là bột nhang chưa cháy hết?” Không. Tàn xám là phần rắn còn lại sau phản ứng; phần lớn đã thành khí và khói.', '“Is grey ash unburned powder?” No. Ash is the solid left after reacting; most mass left as gas and smoke.') },
          { type: 'callout', kind: 'model', text: q('Mọi tình huống, phép tính, bảng bốn loại nhang vòng trong câu hỏi và trò 1 đều là giả sử để luyện tập.', 'All stories, calculations, four-coil tables in exercises and Game 1 cases are assumed for practice.') },
          { type: 'callout', kind: 'warning', text: q('Đầu nhang nóng hàng trăm độ, gây bỏng và cháy giấy, rèm, chăn. Chỉ người lớn thắp trên giá sứ, chỗ thoáng; dập hẳn trước khi đi.', 'The tip is hundreds of degrees hot and ignites paper or cloth. Only adults light it on a ceramic dish in airy space; extinguish fully before leaving.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: nhang cháy trên bề mặt, cần oxygen, bột ép chặt cháy đều, cần tránh gió mạnh và ẩm.', 'Summary diagram: surface glow, needs oxygen, tightly packed burns evenly, keep dry and calm.') },
        keyPoints: [
          { svg: figSurface, alt: altSurface, text: q('Nhang cháy là phản ứng toả nhiệt ở mặt ngoài, không thành lửa.', 'Incense smoulders in an exothermic surface reaction without flame.') },
          { svg: figPack, alt: altPack, text: q('Bột ép chặt hạn chế diện tích tiếp xúc nên cháy chậm và đều.', 'Tightly packed powder limits contact area for a slow, even burn.') },
          { svg: figWind, alt: altWind, text: q('Gió nhẹ thêm oxygen; gió mạnh hay ẩm làm mất nhiệt, dễ tắt.', 'Soft wind adds oxygen; strong wind or damp cools it out.') },
          { svg: figCoilGap, alt: altCoilGap, text: q('Cuộn vòng cách nhau giúp cháy dài mà gọn, không nhảy vòng.', 'Spaced spiral rings burn long and neat without jumping across.') }
        ],
        links: [
          { lesson: 'c8-reaction-rate', note: q('Bài Tốc độ phản ứng giải thích vì sao diện tích tiếp xúc, nhiệt độ và nồng độ oxygen làm đổi tốc độ cháy.', 'Reaction rate explains how contact area, temperature and oxygen levels change burning speed.') },
          { lesson: 'c8-reactions', note: q('Bài Phản ứng hoá học giúp phân biệt sự tạo thành chất mới với biến đổi vật lí thông thường.', 'Chemical reactions helps tell new substances apart from simple physical changes.') }
        ]
      },
      practice: {
        questions: [
          mc('c8nh-p1', 'connect',
            q('Nối bài Phản ứng hoá học. Xét ba việc: A. nhang cháy còn lại tàn; B. sáp nến chảy rồi đông lại; C. đường tan trong nước. Việc nào tạo ra chất mới, vì sao?',
              'Link to Chemical reactions. Compare: A. incense burning to ash; B. candle wax melting then solidifying; C. sugar dissolving in water. Which forms new substances, and why?'),
            [
              [q('Việc B vì sáp nến chuyển từ rắn sang lỏng là đã thành chất mới', 'Case B because candle wax turning liquid makes a brand-new substance'),
                q('Khi sáp nến nguội và đông cứng trở lại, chất tạo thành có còn là sáp nến ban đầu không?', 'Once melted wax cools and hardens again, is it still the exact same wax?')],
              [q('Việc C vì hạt đường biến mất trong nước nên đã hoá thành nước ngọt', 'Case C because sugar grains vanish in water and turn into new liquid'),
                q('Nước đường vẫn giữ vị ngọt của đường và có thể cô cạn lấy lại đường. Vậy có tạo chất mới không?', 'Sugar water still tastes sweet and drying recovers the sugar. Was any new substance made?')],
              [q('Việc A vì bột gỗ phản ứng với oxygen sinh khí, hơi nước và tàn', 'Case A as wood powder reacts with oxygen into gas, vapour and ash'),
                q('Nhang cháy là phản ứng hoá học biến bột gỗ và oxygen thành các chất mới là khí carbon dioxide, hơi nước và tàn.', 'Incense burning is a chemical reaction turning wood powder and oxygen into new gases, water vapour and ash.'), true],
              [q('Cả ba việc đều tạo chất mới vì hình dáng ban đầu của chúng đều đổi', 'All three make new substances since their original shapes all changed'),
                q('Thay đổi hình dáng hay trạng thái rắn–lỏng có đồng nghĩa với việc tạo ra chất mới không?', 'Does changing shape or solid-to-liquid state mean a brand-new substance formed?')]
            ],
            q('Chỉ việc A là phản ứng hoá học: bột gỗ phản ứng với oxygen tạo chất mới (khí carbon dioxide, hơi nước, khói, tàn). Sáp chảy rồi đông và đường tan trong nước chỉ là biến đổi vật lí.',
              'Only Case A is a chemical reaction: wood powder reacts with oxygen to form new substances (carbon dioxide, water vapour, smoke, ash). Melting wax and dissolving sugar are physical changes.'),
            { svg: figP1, alt: q('Ba khung A, B, C vẽ lần lượt sợi nhang cháy thành tàn, cây nến sáp và cốc nước đường, hỏi việc nào tạo chất mới.', 'Three panels A, B, C show glowing incense with ash, a wax candle, and a cup of sugar water, asking which makes new matter.') }),
          mc('c8nh-p2', 'find-error',
            q('Bạn Trúc nói: “Đầu nhang không có ngọn lửa nên chỉ âm ấm, để sát tờ giấy cũng chẳng sao.” Bạn Trúc nhầm ở đâu?',
              'Truc says: “The incense tip has no flame so it is only lukewarm; leaving it right next to paper is fine.” Where is Truc wrong?'),
            [
              [q('Đầu nhang thật ra có ngọn lửa xanh trong suốt mà mắt thường không nhìn thấy', 'The incense tip actually has an invisible blue flame eyes cannot see'),
                q('Nhang vòng cháy âm ỉ trên bề mặt rắn hay cháy bằng ngọn lửa khí? Vì sao vẫn rất nguy hiểm?', 'Does incense smoulder on a solid surface or burn as a gas flame? Why is it still dangerous?')],
              [q('Tờ giấy chỉ bốc cháy khi có gió mạnh thổi thẳng vào đầu nhang', 'Paper only catches fire when a strong wind blows straight onto the tip'),
                q('Ngay cả trong phòng lặng gió, nhiệt độ ở đầu chấm đỏ có đủ làm cháy tờ giấy đặt sát không?', 'Even in a calm room, is the glowing tip hot enough to ignite paper touching it?')],
              [q('Chấm đỏ chỉ nóng ở phần tàn xám chứ đầu bột đang cháy không nóng', 'Only the grey ash stays hot while the glowing tip itself stays cool'),
                q('Phản ứng toả nhiệt đang xảy ra tại chấm đỏ hay ở lớp tàn xám đã cháy xong?', 'Is the heat-releasing reaction happening at the glowing tip or in the cooled ash?')],
              [q('Không có ngọn lửa nhưng đầu nhang vẫn nóng hàng trăm độ, dễ làm cháy giấy', 'With no flame, the tip is still hundreds of degrees hot and ignites paper'),
                q('Đầu nhang cháy âm ỉ vẫn đạt khoảng 400–650 °C, đủ gây bỏng nặng và làm bén lửa giấy, rèm hay vải.', 'A smouldering tip still reaches 400–650 °C, easily causing burns and setting paper or cloth alight.'), true]
            ],
            q('Cháy âm ỉ không tạo ngọn lửa nhưng vẫn là phản ứng toả nhiệt mạnh: đầu nhang nóng khoảng 400–650 °C, dư sức gây bỏng và làm cháy giấy, rèm, chăn đặt gần.',
              'Smouldering has no flame yet still releases intense heat: the tip reaches 400–650 °C, easily causing burns and igniting nearby paper, curtains or fabric.'),
            { svg: figP2, alt: q('Đầu nhang đỏ đặt gần tờ giấy trắng, chỉ mũi tên sang ô dấu hỏi xem lời bạn Trúc nhầm ở đâu.', 'A glowing incense tip near white paper points to a question mark box asking where Truc is wrong.') }),
          mc('c8nh-p3', 'what-if',
              q('Giả sử người thợ quấn thật chặt một đoạn dây đồng dày quanh giữa thỏi nhang. Khi chấm đỏ đi tới chỗ quấn dây, chuyện gì dễ xảy ra?', 'Suppose a craftsman winds thick copper wire tightly around the middle of an incense stick. When the glowing spot reaches the wire, what is likely to happen?'),
            [
              [q('Nhang dễ tắt ở đó, vì đồng dẫn nhiệt tốt nên lấy bớt nhiệt', 'It may go out there, because copper conducts heat well and draws heat away'),
                q('Đầu nhang phải giữ đủ nóng mới cháy tiếp; dây đồng làm nó nguội nhanh.', 'The tip must stay hot enough to keep burning; the copper cools it quickly.'), true],
              [q('Nhang bùng thành ngọn lửa, vì đồng cháy mạnh hơn bột gỗ nhiều', 'It bursts into flame, because copper burns far more fiercely than wood powder'),
                q('Nồi đồng đặt trên bếp có bốc cháy như gỗ không?', 'Does a copper pot on a stove catch fire the way wood does?')],
              [q('Nhang cháy nhanh hẳn lên, vì đồng nhả oxygen cho phần bột bên trong', 'It speeds up, because the copper gives off oxygen to the powder inside'),
                q('Oxygen cho đầu nhang lấy từ không khí hay từ sợi dây kim loại?', 'Does the tip get its oxygen from the air or from a metal wire?')],
              [q('Nhang cháy y như cũ, vì dây chỉ nằm ngoài chứ không trộn vào bột', 'It burns just as before, because the wire is only outside, not mixed in'),
                q('Dây nằm ngoài nhưng chạm sát chỗ nóng. Nhiệt có thể đi đâu?', 'The wire is outside but touches the hot spot. Where can the heat go?')]
            ],
            q('Muốn cháy tiếp, đầu nhang phải đủ nóng để làm khô và đốt đoạn kế bên. Đồng dẫn nhiệt rất tốt, kéo nhiệt ra ngoài. Dây che bớt không khí nữa, nên nhang dễ tắt ngay ở đó.', 'To keep going, the tip must be hot enough to dry and light the next bit. Copper conducts heat very well and draws it off. The wire also blocks some air, so the stick may well go out there.'),
            { svg: figP3, alt: q('Thỏi nhang nằm ngang có dây đồng quấn ở giữa, chấm đỏ đang đi tới; bên phải là ô dấu hỏi.', 'A level incense stick with copper wire wound round its middle as the glow approaches; on the right is a question mark box.') }),
          {
            id: 'c8nh-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử cuộn nhang dài 150 cm, cứ 6 phút cháy hết 1 cm. Người lớn thắp lúc 20 giờ, tới 5 giờ sáng hôm sau thì cuộn nhang còn lại bao nhiêu cm?',
              'Suppose a 150 cm coil burns 1 cm every 6 min. An adult lights it at 20:00. How many cm of coil remain at 5:00 the next morning?'),
            figure: { svg: figP4, alt: q('Bốn ô số giả sử: dài 150 cm, 6 phút cháy 1 cm, từ 20 giờ tới 5 giờ sáng, hỏi còn lại bao nhiêu cm.', 'Four assumed tiles: length 150 cm, 6 min per 1 cm, 20:00 to 5:00, asking cm remaining.') },
            answer: 60, tolerance: 0, unit: q('cm', 'cm'),
            commonErrors: [
              { value: 90, feedback: q('90 cm là phần nhang đã cháy hết trong đêm. Đề hỏi phần nhang còn lại cơ mà?', '90 cm is the length burned overnight. Did the question ask for the burned part or what remains?') },
              { value: 141, feedback: q('Con vừa trừ 9 cm như thể mỗi giờ chỉ cháy 1 cm. Một giờ có 60 phút thì cháy hết mấy cm?', 'You subtracted 9 cm as if 1 hour burned 1 cm. With 60 min in an hour, how many cm burn each hour?') },
              { value: 0, feedback: q('Từ 20 giờ tối tới 5 giờ sáng hôm sau là mấy giờ, có phải 15 giờ không?', 'How many hours pass from 20:00 at night to 5:00 the next morning — is it 15 hours?') }
            ],
            wrongFeedback: q('Con tính số giờ từ 20 giờ tới 5 giờ sáng, đổi sang phút rồi tìm phần đã cháy trước khi trừ khỏi 150 cm nhé?', 'Find the hours from 20:00 to 5:00, convert to minutes, find how much burned, then subtract from 150 cm?'),
            hint: q('Đếm số giờ qua đêm từ 20 giờ tới 5 giờ sáng, nhân 60 ra phút, chia cho 6 ra số cm đã cháy.', 'Count overnight hours from 20:00 to 5:00, multiply by 60 for minutes, and divide by 6 for cm burned.'),
            explain: q('Từ 20 giờ tới 5 giờ sáng là 9 giờ = 540 phút. Phần đã cháy là 540 : 6 = 90 cm, nên phần còn lại là 150 − 90 = 60 cm.',
              'From 20:00 to 5:00 is 9 hours = 540 min. The burned length is 540 / 6 = 90 cm, leaving 150 − 90 = 60 cm.')
          },
          {
            id: 'c8nh-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng lần lượt xảy ra tại một đoạn nhang nằm ngay phía trước chấm đỏ.',
              'Put these five stages happening at one tiny section of incense right ahead of the glowing tip in order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty boxes numbered 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Nhiệt từ chấm đỏ truyền tới đoạn bột kế bên', 'Heat from the glowing tip reaches the next section') },
              { text: q('Hơi ẩm còn sót lại trong đoạn bột ấy bay đi', 'Leftover moisture in that section evaporates away') },
              { text: q('Đoạn bột nóng lên mạnh và bắt đầu bốc khói', 'The dry powder heats up sharply and gives off smoke') },
              { text: q('Bột đỏ rực lên vì phản ứng mạnh với oxygen', 'The powder glows red as it reacts with oxygen') },
              { text: q('Phản ứng xong, chỗ ấy chỉ còn lại tàn xám', 'Once burned, only grey ash remains at that spot') }
            ],
            wrongFeedback: q('Con soát từng cặp chặng liền nhau: đoạn bột phải khô và nóng lên trước hay đỏ rực thành tàn trước?', 'Check each neighbouring pair: must the powder dry and heat up before glowing red and turning to ash?'),
            hint: q('Bắt đầu từ lúc nhiệt chạm tới đoạn bột còn nâu và kết thúc khi chỉ còn lại tàn xám.', 'Start when heat first reaches the brown section and end when only grey ash is left.'),
            explain: q('Nhiệt từ chấm đỏ truyền tới làm bay hơi ẩm, bột khô nóng lên bốc khói, sau đó đỏ rực vì phản ứng với oxygen và cuối cùng chỉ còn tàn xám.',
              'Heat reaches the next bit, drives off moisture, heats the dry powder to smoke, makes it glow with oxygen, and finally leaves grey ash.')
          },
          mc('c8nh-p6', 'real-world',
            q('Bảng giả sử ghi bốn loại nhang vòng theo số giờ cháy và số lần tự tắt trong 10 lần thử. Cần cháy ít nhất 8 giờ và tự tắt không quá 2 lần trong 10 thì chọn loại nào?',
              'This assumed table lists four coils by burn hours and self-extinguish count in 10 trials. Needing at least 8 hours and at most 2 outs in 10, which fits?'),
            [
              [q('Loại A vì không bao giờ tự tắt trong cả 10 lần thử nghiệm', 'Type A because it never went out once across all 10 trials'),
                q('Loại A không tắt lần nào (0 lần), nhưng chỉ cháy được 5 giờ có đạt mốc ít nhất 8 giờ không?', 'Type A had 0 outs, yet do 5 burn hours meet the 8-hour minimum?')],
              [q('Loại B vì cháy 10 giờ và chỉ tự tắt 1 lần, đạt cả hai mốc', 'Type B with 10 hours and 1 out, meeting both stated limits'),
                q('Loại B cháy 10 giờ (đạt mốc ít nhất 8 giờ) và chỉ tự tắt 1 lần trong 10 (không quá 2 lần), đạt cả hai yêu cầu.', 'Type B burns 10 hours (at least 8) with only 1 out in 10 (at most 2), meeting both requirements.'), true],
              [q('Loại C vì cháy lâu nhất bảng tới tận 12 giờ liền suốt đêm', 'Type C because it burns the longest in the table at 12 hours'),
                q('Loại C cháy lâu (12 giờ), nhưng tự tắt tới 6 lần trong 10 có vượt mức không quá 2 lần không?', 'Type C lasts 12 hours, yet do 6 outs in 10 stay within the limit of 2?')],
              [q('Loại D vì thời gian cháy 4 giờ gọn nhẹ, dễ dùng trong phòng nhỏ', 'Type D because a short 4-hour burn feels handy in a small room'),
                q('Con so sánh cả hai số của loại D (4 giờ và 7 lần tắt) với mốc ít nhất 8 giờ và tối đa 2 lần nhé?', 'Compare both numbers for Type D (4 hours and 7 outs) against at least 8 hours and at most 2?')]
            ],
            q('Loại B cháy 10 giờ (đạt mốc ít nhất 8 giờ) và tự tắt 1 lần (không quá 2 lần trong 10). Loại A quá ngắn (5 giờ), loại C hay tắt (6 lần), còn loại D trượt cả hai.',
              'Type B burns 10 hours (at least 8) with 1 out (at most 2 in 10). Type A is too short (5 hours), Type C goes out too often (6), and Type D misses both.'),
            { svg: figP6, alt: q('Bảng giả sử bốn loại nhang vòng: A 5 giờ và 0 lần tắt; B 10 giờ và 1; C 12 giờ và 6; D 4 giờ và 7; hỏi loại nào đạt cả hai.', 'Assumed table of four coils: A 5 h and 0 outs; B 10 and 1; C 12 and 6; D 4 and 7; asks which meets both.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế về bảo quản nhang mùa nồm, thử nghiệm so sánh sợi to với sợi nhỏ và nhắc an toàn cho em nhỏ. Các tình huống đều là giả sử.',
          'Three real-world cases on storing incense in humid weather, testing thick versus thin sticks, and keeping a younger child safe. All scenarios are assumed.'),
        questions: [
          mc('c8nh-a1', 'real-world',
            q('Giả sử tuần trời nồm, nhang để ngoài kệ cứ cháy một đoạn lại tắt, còn gói bọc kín cùng loại vẫn cháy đều. Vì sao, và nên cất nhang thế nào?',
              'Suppose during a humid week, coils left open on a shelf keep going out while a sealed pack of the same kind burns evenly. Why, and how should they be stored?'),
            [
              [q('Nhang ngoài kệ bị gió đêm thổi bay hết keo dính; nên bọc vải ướt giữ keo', 'Open coils lost their glue to night air; wrap them in damp cloth'),
                q('Vải ướt sẽ làm nhang khô hơn hay ẩm hơn? Điều gì thực sự làm nhang trời nồm dễ tắt?', 'Would damp cloth make incense drier or wetter? What actually makes coils go out in humid weather?')],
              [q('Không khí trời nồm không còn oxygen; nên để nhang gần quạt suốt ngày', 'Humid air runs out of oxygen; leave the coils right beside a fan'),
                q('Gói bọc kín cùng loại mở ra vẫn cháy đều trong chính không khí đó! Vậy khác biệt nằm ở không khí hay ở sợi nhang?', 'The sealed pack burns fine in the same room air! Is the difference in the air or inside the incense?')],
              [q('Bột gỗ ngoài kệ mất màu nên không cháy; nên cất trong ngăn mát tủ lạnh', 'Open powder faded so it cannot burn; store coils inside the fridge'),
                q('Trong tủ lạnh có hơi ẩm không, và màu sắc có phải nguyên nhân khiến nhang tắt giữa chừng không?', 'Is a fridge damp inside, and does fading colour really stop incense from burning?')],
              [q('Nhang ngoài kệ hút ẩm nên tốn nhiệt bay hơi nước; cất hộp hay túi kín nơi khô', 'Open coils soaked up moisture; keep them sealed inside a dry box'),
                q('Bột hút ẩm trời nồm tốn nhiều nhiệt làm bay hơi nước nên dễ tắt; cần cất trong túi hoặc hộp kín ở chỗ khô ráo.', 'Humid air dampens open powder so heat is lost evaporating water; keep coils sealed in a dry place.'), true]
            ],
            q('Trời nồm có độ ẩm cao làm nhang để hở hút nước; khi cháy phải tốn nhiệt làm bay hơi nước nên đầu nhang hạ nhiệt và tắt. Cất nhang trong túi hoặc hộp đậy kín ở nơi khô ráo giúp giữ nhang khô đều.',
              'Open coils soak up moisture in humid air, spending heat to evaporate water until the tip cools out. Storing them in a sealed bag or box in a dry spot keeps them dry.'),
            { svg: figA1, alt: q('Sợi nhang tắt đầu đen dưới các giọt ẩm trời nồm, chỉ mũi tên sang ô dấu hỏi vì sao dễ tắt và cất thế nào.', 'An extinguished stick with humid moisture drops points to a question mark box asking why and how to store.') }),
          mc('c8nh-a2', 'real-world',
            q('Giả sử con muốn biết sợi nhang to hay sợi nhỏ cháy nhanh hơn và nhờ người lớn thắp thử. Bày phép thử thế nào cho công bằng?',
              'Suppose you want to know whether a thick or thin incense stick burns faster, with an adult lighting them. How do you make the test fair?'),
            [
              [q('Đặt sợi to ngoài sân có gió còn sợi nhỏ trong phòng kín để so sánh', 'Put the thick stick outdoors in wind and the thin one indoors'),
                q('Nếu hai sợi chịu mức gió khác nhau thì con có biết tốc độ khác nhau là do bề dày hay do gió không?', 'With different wind conditions, can you tell if speed changed due to thickness or wind?')],
              [q('Chọn hai sợi khác hẳn loại bột và khác cả chiều dài rồi bấm giờ cùng lúc', 'Pick two sticks of different powder and length and time them together'),
                q('Nếu đổi cả loại bột lẫn chiều dài, phép đo thời gian có còn phản ánh riêng ảnh hưởng của bề dày không?', 'Changing both powder type and length mixes factors — can you isolate thickness?')],
              [q('Giữ cùng bột, độ khô, chiều dài, chỗ lặng gió; chỉ khác bề dày rồi đo giờ', 'Match powder, dryness, length and calm spot; vary only thickness and time'),
                q('Giữ giống hệt mọi yếu tố khác và chỉ thay đổi bề dày sợi rồi đo thời gian cháy mới so sánh công bằng được.', 'Keeping every other factor equal while changing only stick thickness and timing the burn makes a fair test.'), true],
              [q('Chỉ thắp một sợi nhang to rồi tự ước lượng sợi nhỏ chắc cháy nhanh gấp đôi', 'Light only the thick stick and estimate the thin one is twice as fast'),
                q('Không thắp thử cả hai sợi và không đo thời gian thì con có bằng chứng thực nghiệm không?', 'Without testing both sticks and timing them, do you have real experimental evidence?')]
            ],
            q('Phép thử công bằng giữ cùng loại bột, cùng độ khô, cùng chiều dài và đặt cùng một chỗ khuất gió; chỉ thay đổi bề dày sợi rồi nhờ người lớn thắp và bấm thời gian cháy hết.',
              'A fair test matches powder type, dryness, length and a calm spot; vary only stick thickness, then have an adult light both and time how long each burns.'),
            { svg: figA2, alt: q('Hai sợi nhang cùng chiều dài nhưng một sợi to, một sợi nhỏ, chỉ mũi tên sang ô dấu hỏi cách thử công bằng.', 'Two equal-length sticks, one thick and one thin, point to a question mark box asking how to test fairly.') }),
          {
            id: 'c8nh-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ thấy đầu nhang không có ngọn lửa nên định đưa tay sờ thử. Con ngăn em và giải thích thế nào?',
              'A younger child sees no flame on the incense tip and reaches out to touch it. How do you stop them and explain why?'),
            figure: { svg: figA3, alt: q('Ba khung trung tính: cuộn nhang trên giá sứ, đầu sợi nhang có chấm đỏ và ô dấu hỏi cách ngăn và giải thích cho em nhỏ.', 'Three neutral frames: coil on stand, glowing stick tip, and a question mark box asking how to warn and explain.') },
            points: [
              q('Ngăn em kịp thời, nhắc đứng xa giá nhang và không bao giờ chạm đầu nhang.', 'Stop the child at once, keep them back and never touch the tip.'),
              q('Giải thích không có ngọn lửa nhưng chấm đỏ vẫn đang cháy, nóng hàng trăm độ.', 'Explain no flame still means burning at hundreds of degrees.'),
              q('Nhắc chạm vào sẽ bị bỏng nặng và giấy, vải chạm vào cũng dễ bén cháy.', 'Note touching causes bad burns and paper or cloth can catch fire.')
            ],
            model: q('Em lùi lại ngay nhé, tuyệt đối đừng sờ vào chấm đỏ đó! Tuy không thấy ngọn lửa bùng lên, đầu nhang vẫn đang cháy âm ỉ và nóng tới hàng trăm độ, còn nóng hơn nước sôi nhiều lần. Chạm vào là bỏng tay ngay, để giấy hay rèm chạm vào cũng bén cháy đó.',
              'Step back right away and never touch that red dot! Even without a visible flame, the tip is still burning at hundreds of degrees, far hotter than boiling water. Touching it burns skin badly, and paper or curtains touching it can catch fire.'),
            explain: q('Lời ngăn ngắn gọn, bình tĩnh mà dứt khoát: giữ em đứng xa, giải thích chấm đỏ không có lửa vẫn nóng hàng trăm độ và dễ gây bỏng hoặc làm cháy đồ gần đó.',
              'A calm, firm response stops the child right away, explains that a flameless glowing tip is still hundreds of degrees hot, and warns of burns and fire.')
          }
        ],
        mission: q('Thử ở nhà (KHÔNG dùng lửa): lấy sợi len dài 150 cm cuộn phẳng thành vòng xoắn ốc, các vòng cách nhau một ngón tay; đo bề ngang cuộn rồi so với lúc duỗi thẳng. Dùng bút đánh dấu chỗ “cháy tới” sau 3 giờ nếu cứ 6 phút đi 1 cm; vẽ lại và viết 2 câu nhận xét.',
          'Try at home (NO fire): coil a 150 cm piece of yarn flat into a spiral with a finger-width gap between rings; measure its width and compare with 150 cm straight. Mark with a pen where it would reach after 3 hours at 1 cm per 6 min; sketch and write 2 sentences.')
      },
      review: {
        cards: [
          { id: 'c8nh-r1', front: q('Vì sao nhang vòng cháy âm ỉ mà không bùng thành ngọn lửa?', 'Why does an incense coil smoulder without bursting into flame?'),
            back: q('Vì bột ép chặt nên phản ứng chỉ xảy ra trên lớp ngoài đầu nhang nhỏ, ít khí cháy bốc ra và nhiệt mất nhanh.', 'Because tightly packed powder reacts only on the small tip surface, releasing too little gas to form a flame.') },
          { id: 'c8nh-r2', front: q('Chấm đỏ tự cháy tiếp dọc theo cuộn nhang bằng cách nào?', 'How does the glowing tip keep burning along the coil on its own?'),
            back: q('Nhiệt toả ra ở chấm đỏ truyền sang làm khô và nóng đoạn kế bên để tới lượt nó phản ứng với oxygen.', 'Heat from the tip warms and dries the next section so it reacts with oxygen in turn.') },
          { id: 'c8nh-r3', front: q('Gió nhẹ, gió mạnh và độ ẩm ảnh hưởng khác nhau thế nào tới nhang?', 'How do soft wind, strong wind and moisture affect burning incense?'),
            back: q('Gió nhẹ thêm oxygen nên cháy nhanh hơn một ít; gió mạnh thổi mất nhiệt và độ ẩm tốn nhiệt bay hơi nước nên dễ tắt.', 'Soft wind adds oxygen and speeds it slightly; strong wind cools it and moisture drains heat, putting it out.') },
          { id: 'c8nh-r4', front: q('Vì sao các vòng của nhang xoắn ốc không được chạm vào nhau?', 'Why must the spiral rings of an incense coil not touch each other?'),
            back: q('Nếu hai vòng chạm nhau, nhiệt từ chấm đỏ sẽ truyền sang vòng kế làm lửa âm nhảy vòng và nhang chóng hết.', 'If rings touch, heat conducts across so the glow jumps to the next ring and finishes much sooner.') },
          { id: 'c8nh-r5', front: q('Đầu nhang không có ngọn lửa có an toàn để chạm gần không?', 'Is a flameless glowing incense tip safe to touch or place near paper?'),
            back: q('Không. Đầu nhang cháy âm ỉ vẫn nóng khoảng 400–650 °C, dễ gây bỏng nặng và làm cháy giấy, rèm, chăn.', 'No. A smouldering tip still reaches 400–650 °C, easily causing burns and igniting paper, curtains or cloth.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
