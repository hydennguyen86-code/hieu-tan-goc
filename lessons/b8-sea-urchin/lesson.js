/* Lesson: b8-sea-urchin — Cầu gai đầy gai nhọn, sao rạn san hô lại cần nó? /
 * Sea urchins are all spines, so why does a coral reef need them?
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Bảo tồn sinh học 2001, bản lưu của NOAA, https://www.aoml.noaa.gov/general/lib/CREWS/mlrf_16.pdf [trích]:
 *   năm 1983–1984 ở Caribe khoảng 95% cầu gai gai dài chết; độ phủ rong tăng thêm 100–250% ở vài nơi.
 * - Lessios 2015, https://doi.org/10.1146/annurev-marine-122414-033857 [trích]:
 *   mật độ sau hơn 30 năm bằng khoảng 12% trước dịch; ban đêm ra ăn, ban ngày về chỗ nấp;
 *   vùng có cầu gai có nhiều san hô con hơn; cầu gai cũng bào mòn đá vôi của rạn.
 * - NOAA, https://coralreef.noaa.gov/digital-corals/stories/may22/diadema-die-off [trích]:
 *   cầu gai ăn rong, nhờ đó đáy rạn có chỗ cho san hô mọc.
 * - PNAS 1988, https://www.pnas.org/doi/10.1073/pnas.85.2.511 [trích]:
 *   cầu gai chết thì rong tăng, cá ăn rong ăn nhiều hơn; hai bên cạnh tranh thức ăn.
 * - Tạp chí Khoa học và Công nghệ Biển 2018, https://doi.org/10.15625/1859-3097/18/2/8784 [trích]:
 *   cầu gai đen có mật độ cao ở rạn Lý Sơn, cũng gặp nhiều ở Phú Yên, Nha Trang, Phú Quốc.
 * - Tạp chí Khoa học Công nghệ Thuỷ sản 2022, https://doi.org/10.53818/jfst.4.2022.32 [trích]:
 *   nhum sọ Lý Sơn sinh sản quanh năm, một con cái có thể mang khoảng 38 triệu trứng.
 * - HTV, https://www.youtube.com/watch?v=gRUks9QhTik [xem]:
 *   nhím biển chết hàng loạt ở Biển Đỏ; chúng ăn tảo như máy cắt cỏ, giúp san hô.
 * - WPLG Local 10, https://www.youtube.com/watch?v=M8bs2fUEvKY [xem]:
 *   dịch 1983 làm mất 95–97%; phòng thí nghiệm nuôi cầu gai con để thả lại.
 *
 * Lưu ý phạm vi và số liệu: chuyện mất kẻ ăn cầu gai làm cầu gai đông lên là kiến thức chung.
 * Số ở Caribe không nói thành số ở Việt Nam; cầu gai không phải thứ duy nhất giữ rạn (nước nóng lên,
 * ô nhiễm và đánh bắt quá mức cũng làm hại rạn). Mọi tình huống, bảng số liệu trong câu hỏi (vịnh mất cá ăn cầu gai,
 * khoảnh rạn phủ rong, bạn Khoa, khoảnh rạn 200 m² và 1 000 g rong, bảng bốn chỗ thả cầu gai con A/B/C/D,
 * vòng đá sạch quanh khe, phép thử hai khoảnh đáy có rào lưới) và trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    ALGAE = '#22c55e', ALGAE_DARK = '#15803d', CORAL = '#fb923c', CORAL_DARK = '#ea580c',
    ROCK = '#cbd5e1', ROCK_DARK = '#64748b', URCHIN = '#1e1b4b', URCHIN_BODY = '#312e81',
    LINE = '#334155', SEA = '#e0f2fe', SURF = '#0284c7', AMBER = '#d97706';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|m²|m|cm|km|năm|tuần|đêm|câu|lượt|ô|khe|con)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|m²|m|cm|km|years?|weeks?|nights?|cases?|turns?|squares?|crevices?|urchins?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
  /* Flattened dark purple-black sea urchin, long spines, mouth at bottom against rock, NO eyes/face */
  function urchin(cx, cy, r) {
    var s = '';
    var angles = [-165, -140, -115, -90, -65, -40, -15];
    for (var i = 0; i < angles.length; i++) {
      var a = angles[i] * Math.PI / 180;
      var x2 = cx + Math.cos(a) * (r * 2.1);
      var y2 = cy + Math.sin(a) * (r * 2.0);
      s += path('M' + r1(cx) + ',' + r1(cy) + ' L' + r1(x2) + ',' + r1(y2), URCHIN, 2.2);
    }
    s += ellipse(cx, cy - r * 0.25, r, r * 0.65, URCHIN_BODY, URCHIN, 1.6);
    return s;
  }
  function algaeTuft(x, y, count, h) {
    var s = '';
    for (var i = 0; i < count; i++) {
      var bx = x + (i - (count - 1) / 2) * 8;
      s += path('M' + r1(bx) + ',' + r1(y) + ' Q' + r1(bx - 5) + ',' + r1(y - h * 0.5) + ' ' + r1(bx + 3) + ',' + r1(y - h), ALGAE, 3.2, ' stroke-linecap="round"');
    }
    return s;
  }
  function coral(cx, baseY, h) {
    return path('M' + r1(cx) + ',' + r1(baseY) + ' V' + r1(baseY - h * 0.5) +
      ' M' + r1(cx) + ',' + r1(baseY - h * 0.35) + ' L' + r1(cx - h * 0.35) + ',' + r1(baseY - h * 0.85) +
      ' M' + r1(cx) + ',' + r1(baseY - h * 0.45) + ' L' + r1(cx + h * 0.32) + ',' + r1(baseY - h * 0.9) +
      ' M' + r1(cx - h * 0.16) + ',' + r1(baseY - h * 0.6) + ' L' + r1(cx - h * 0.06) + ',' + r1(baseY - h),
      CORAL, 4.5, ' stroke-linecap="round"');
  }
  function fish(cx, cy, r, col) {
    return ellipse(cx, cy, r * 1.4, r * 0.72, col || '#38bdf8', BLUE, 1.5) +
      '<polygon points="' + r1(cx - r * 1.3) + ',' + r1(cy) + ' ' + r1(cx - r * 2.1) + ',' + r1(cy - r * 0.65) + ' ' + r1(cx - r * 2.1) + ',' + r1(cy + r * 0.65) + '" fill="' + (col || '#38bdf8') + '" stroke="' + BLUE + '" stroke-width="1.3"/>';
  }
  function seabed(x, y, w) {
    return rect(x, y, w, 24, ROCK, ROCK_DARK, 1.8, 6);
  }

  /* ---------- Hook figure ---------- */
  var figHook = card(
    rect(18, 22, 162, 136, SEA, ROCK_DARK, 2, 10) + seabed(28, 124, 142) +
    urchin(80, 122, 14) + coral(136, 124, 40) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(220, 22, 162, 136, '#ffffff', ROCK_DARK, 2, 10, ' stroke-dasharray="6 4"') +
    same(301, 102, '?', RED, 38) +
    lab(100, 198, 'đầy gai nhọn', 'full of spines', URCHIN_BODY) +
    lab(300, 198, 'rạn cần gì?', 'why needed?', BLUE),
    240
  );

  /* ---------- Chain 1 (BEFORE c1) ---------- */
  var figAnatomy = card(
    rect(22, 22, 156, 136, SEA, ROCK_DARK, 2, 10) + seabed(34, 124, 132) +
    urchin(100, 122, 20) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(222, 22, 156, 136, '#f8fafc', ROCK_DARK, 2, 10) + seabed(234, 124, 132) +
    urchin(300, 122, 16) +
    path('M292,126 L296,132 L300,126 L304,132 L308,126', RED, 2.2) +
    lab(100, 198, 'chân ống, gai', 'tube feet', URCHIN_BODY) +
    lab(300, 198, 'miệng ở đáy', 'mouth below', RED),
    240
  );

  var figNightDay = card(
    rect(22, 22, 156, 136, '#1e293b', LINE, 2, 10) + seabed(34, 124, 132) +
    dot(54, 44, 9, '#fef08a') +
    urchin(100, 122, 14) + algaeTuft(142, 124, 4, 28) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(222, 22, 156, 136, SEA, ROCK_DARK, 2, 10) + seabed(234, 124, 132) +
    dot(252, 44, 10, '#facc15', AMBER) +
    rect(300, 74, 62, 50, '#94a3b8', LINE, 1.8, 8) +
    rect(300, 96, 30, 28, '#1e293b', LINE, 1.4, 4) +
    urchin(316, 122, 8) +
    lab(100, 198, 'đêm: ra ăn', 'night: graze', BLUE) +
    lab(300, 198, 'ngày: vào khe', 'day: hide', AMBER),
    240
  );

  var figCompete = card(
    rect(22, 22, 156, 136, SEA, ROCK_DARK, 2, 10) + seabed(34, 124, 132) +
    algaeTuft(64, 124, 5, 42) + algaeTuft(104, 124, 5, 46) + coral(138, 124, 24) +
    go(186, 90, 214, 90, SURF, 4) +
    rect(222, 22, 156, 136, SEA, ROCK_DARK, 2, 10) + seabed(234, 124, 132) +
    urchin(268, 122, 12) + coral(326, 124, 40) + dot(302, 120, 5, CORAL, CORAL_DARK) +
    lab(100, 198, 'rong phủ kín', 'algae crowds', RED) +
    lab(300, 198, 'ăn: thoáng', 'graze: space', GREEN),
    240
  );

  var figFishUrchin = card(
    rect(22, 22, 356, 136, SEA, ROCK_DARK, 2, 10) + seabed(38, 124, 324) +
    urchin(106, 122, 14) + algaeTuft(200, 124, 5, 36) + fish(296, 86, 13) +
    go(132, 104, 174, 104, URCHIN_BODY, 4) +
    go(268, 104, 226, 104, BLUE, 4) +
    lab(100, 198, 'cầu gai ăn', 'urchins eat', URCHIN_BODY) +
    lab(300, 198, 'cá cũng ăn', 'fish eat too', BLUE),
    240
  );

  /* ---------- Chain 2 (BEFORE c2): Caribbean evidence & balance ---------- */
  var figCaribe = card(
    lab(200, 28, 'Caribe 1983 (đo thật)', 'Caribbean 1983 (real)', BLUE) +
    rect(18, 60, 140, 24, '#e2e8f0', null, 0, 5) +
    rect(18, 60, 133, 24, RED, null, 0, 5) +
    lab(282, 78, 'chết: ~95%', 'died: ~95%', RED) +
    rect(18, 106, 140, 24, '#e2e8f0', null, 0, 5) +
    rect(18, 106, 140, 24, ALGAE, null, 0, 5) +
    lab(282, 124, 'rong: +100–250%', 'algae: +100–250%', ALGAE_DARK) +
    rect(18, 152, 140, 24, '#e2e8f0', null, 0, 5) +
    rect(18, 152, 17, 24, BLUE, null, 0, 5) +
    lab(282, 170, 'sau 30 năm: 12%', '30 yr: 12%', BLUE),
    210
  );

  var figBalance = card(
    rect(22, 22, 156, 136, SEA, ROCK_DARK, 2, 10) + seabed(34, 124, 132) +
    urchin(74, 122, 11) + coral(126, 124, 38) + algaeTuft(102, 124, 2, 16) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(222, 22, 156, 136, SEA, ROCK_DARK, 2, 10) + seabed(234, 124, 132) +
    urchin(258, 122, 11) + urchin(298, 122, 11) + urchin(338, 122, 11) +
    lab(100, 198, 'vừa đủ: khoẻ', 'just right', GREEN) +
    lab(300, 198, 'quá đông: trơ', 'too many', RED),
    240
  );

  /* ---------- Chain 3 (AFTER c2): Vietnam & multi-factor reef health ---------- */
  var figVietnam = card(
    rect(22, 22, 156, 136, SEA, ROCK_DARK, 2, 10) + seabed(34, 124, 132) +
    urchin(100, 122, 16) +
    dot(70, 56, 3, AMBER) + dot(84, 48, 3, AMBER) + dot(102, 52, 3, AMBER) + dot(118, 46, 3, AMBER) + dot(132, 58, 3, AMBER) +
    go(186, 90, 214, 90, SURF, 4) +
    rect(222, 22, 156, 136, SEA, ROCK_DARK, 2, 10) + seabed(234, 124, 132) +
    urchin(300, 122, 10) +
    lab(100, 198, '38 tr. trứng', '38M eggs', AMBER) +
    lab(300, 198, 'ít thành lớn', 'few grow up', BLUE),
    240
  );

  var figThreats = card(
    rect(20, 38, 106, 102, '#fef2f2', RED, 2, 10) +
    dot(73, 86, 18, '#fb923c', RED) +
    rect(147, 38, 106, 102, '#f8fafc', ROCK_DARK, 2, 10) +
    ellipse(200, 96, 26, 14, '#94a3b8', LINE, 1.8) +
    rect(274, 38, 106, 102, '#eff6ff', BLUE, 2, 10) +
    fish(327, 88, 12) + path('M304,68 L350,110', RED, 2.5) +
    lab(73, 196, 'nước nóng', 'warm sea', RED) +
    lab(200, 196, 'ô nhiễm', 'pollution', INK) +
    lab(322, 196, 'đánh bắt', 'overfishing', BLUE),
    240
  );

  /* ---------- Summary diagram ---------- */
  var figSummary = card(
    rect(18, 16, 174, 102, SEA, ROCK_DARK, 1.8, 10) + seabed(28, 92, 154) +
    urchin(74, 90, 11) + coral(138, 92, 32) + algaeTuft(106, 92, 2, 16) +
    rect(208, 16, 174, 102, SEA, ROCK_DARK, 1.8, 10) + seabed(218, 92, 154) +
    algaeTuft(252, 92, 5, 36) + algaeTuft(298, 92, 5, 38) + algaeTuft(342, 92, 5, 34) +
    path('M20,136 H380', '#cbd5e1', 2) +
    path('M200,144 V264', '#cbd5e1', 2) +
    lab(100, 174, 'mở chỗ bám', 'clears rock', GREEN) +
    lab(300, 174, 'thiếu: rong', 'missing: algae', RED) +
    lab(100, 232, 'quá đông: trơ', 'too many: bare', AMBER) +
    lab(300, 232, 'giữ cân bằng', 'keep balance', BLUE),
    274
  );

  /* ---------- Question figures (all neutral, no answers leaked) ---------- */
  var figC1 = card(
    rect(22, 26, 156, 130, SEA, ROCK_DARK, 2, 10) + seabed(34, 122, 132) +
    urchin(62, 120, 10) + urchin(100, 120, 10) + urchin(138, 120, 10) +
    fish(100, 62, 12, '#94a3b8') + path('M76,46 L124,78', RED, 2.6) +
    go(188, 90, 224, 90, AMBER, 5) +
    rect(236, 26, 142, 130, '#ffffff', ROCK_DARK, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'mất kẻ ăn cầu gai: sao trơ?', 'no urchin eaters: why bare?', BLUE),
    244
  );

  var figC2 = card(
    rect(22, 26, 156, 130, SEA, ROCK_DARK, 2, 10) + seabed(34, 122, 132) +
    algaeTuft(62, 122, 5, 42) + algaeTuft(100, 122, 5, 44) + algaeTuft(138, 122, 5, 40) +
    go(188, 90, 224, 90, SURF, 5) +
    rect(236, 26, 142, 130, '#ffffff', ROCK_DARK, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'rạn phủ kín rong: làm gì?', 'algae everywhere: what first?', BLUE),
    244
  );

  var figP1 = card(
    rect(16, 26, 110, 130, '#ffffff', ROCK_DARK, 2, 10) +
    algaeTuft(52, 122, 3, 28) + coral(92, 122, 28) +
    rect(144, 26, 110, 130, '#ffffff', ROCK_DARK, 2, 10) +
    urchin(182, 120, 10) + algaeTuft(222, 122, 3, 26) +
    rect(272, 26, 112, 130, '#ffffff', ROCK_DARK, 2, 10, ' stroke-dasharray="6 4"') +
    urchin(304, 120, 9) + fish(344, 72, 10) + same(328, 146, '?', RED, 28) +
    lab(200, 198, 'ba cặp quan hệ nào?', 'which three relations?', BLUE),
    244
  );

  var figP2 = card(
    rect(22, 26, 156, 130, SEA, ROCK_DARK, 2, 10) + seabed(30, 122, 64) + seabed(106, 122, 64) +
    algaeTuft(62, 122, 2, 30) + algaeTuft(138, 122, 6, 36) +
    same(100, 62, '+250%', RED, 26) +
    go(190, 96, 234, 96, RED, 5) +
    rect(246, 36, 136, 114, '#ffffff', '#64748b', 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'bạn Khoa nhầm ở đâu?', 'where is Khoa wrong?', RED),
    250
  );

  var figP3 = card(
    rect(22, 26, 156, 130, SEA, ROCK_DARK, 2, 10) + seabed(34, 122, 132) +
    fish(76, 68, 11) + fish(126, 62, 11) + fish(104, 94, 11) + algaeTuft(100, 122, 4, 24) +
    go(188, 90, 224, 90, SURF, 5) +
    rect(236, 26, 142, 130, '#ffffff', ROCK_DARK, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'còn nhiều cá ăn rong?', 'many grazing fish left?', BLUE),
    244
  );

  var figP4 = card(
    rect(8, 18, 186, 62, SEA, SURF, 2, 10, ' class="p4-tile"') +
    lab(101, 44, '200 m²: 3/m²', '200 m² @ 3/m²', BLUE) +
    rect(208, 18, 176, 62, '#fef2f2', RED, 2, 10, ' class="p4-tile"') +
    lab(296, 44, 'Còn 5% con', '5% survive', RED) +
    rect(16, 94, 176, 62, '#f8fafc', ROCK_DARK, 2, 10, ' class="p4-tile"') +
    lab(104, 120, 'Ăn 2 g/đêm', 'Eats 2 g/night', INK) +
    rect(208, 94, 176, 62, '#f0fdf4', GREEN, 2, 10, ' class="p4-tile"') +
    same(296, 132, '+1 000 g', GREEN, 22) +
    lab(200, 196, 'Sau 1 đêm rong thêm ? g', 'Net algae gain ? g', RED),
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
    lab(200, 26, 'Bốn chỗ thả cầu gai (giả sử)', 'Four release sites (assumed)', BLUE) +

    rect(4, 62, 74, 50, SEA, ROCK_DARK, 2, 6) + lab(41, 82, 'Chỗ', 'Site', INK) +
    rect(82, 62, 156, 50, SEA, ROCK_DARK, 2, 6) + lab(160, 82, 'Khe/10 m²', 'Holes/10 m²', INK) +
    rect(242, 62, 154, 50, SEA, ROCK_DARK, 2, 6) + lab(319, 82, 'Rong phủ', 'Algae %', INK) +

    rect(4, 118, 74, 48, '#ffffff', ROCK_DARK, 2, 6, ' class="site-row"') + same(41, 149, 'A', INK, 22) +
    rect(82, 118, 156, 48, '#ffffff', ROCK_DARK, 2, 6) + same(160, 149, '15', INK, 22) +
    rect(242, 118, 154, 48, '#ffffff', ROCK_DARK, 2, 6) + same(319, 149, '8%', INK, 22) +

    rect(4, 172, 74, 48, '#ffffff', ROCK_DARK, 2, 6, ' class="site-row"') + same(41, 203, 'B', INK, 22) +
    rect(82, 172, 156, 48, '#ffffff', ROCK_DARK, 2, 6) + same(160, 203, '4', INK, 22) +
    rect(242, 172, 154, 48, '#ffffff', ROCK_DARK, 2, 6) + same(319, 203, '55%', INK, 22) +

    rect(4, 226, 74, 48, '#ffffff', ROCK_DARK, 2, 6, ' class="site-row"') + same(41, 257, 'C', INK, 22) +
    rect(82, 226, 156, 48, '#ffffff', ROCK_DARK, 2, 6) + same(160, 257, '16', INK, 22) +
    rect(242, 226, 154, 48, '#ffffff', ROCK_DARK, 2, 6) + same(319, 257, '52%', INK, 22) +

    rect(4, 280, 74, 48, '#ffffff', ROCK_DARK, 2, 6, ' class="site-row"') + same(41, 311, 'D', INK, 22) +
    rect(82, 280, 156, 48, '#ffffff', ROCK_DARK, 2, 6) + same(160, 311, '6', INK, 22) +
    rect(242, 280, 154, 48, '#ffffff', ROCK_DARK, 2, 6) + same(319, 311, '10%', INK, 22) +

    lab(200, 360, 'Chỗ nào đạt cả hai?', 'Which fits both?', RED),
    400
  );

  var figA1 = card(
    rect(22, 26, 156, 130, SEA, ROCK_DARK, 2, 10) +
    ellipse(100, 96, 56, 36, ALGAE, ALGAE_DARK, 2) +
    ellipse(100, 96, 34, 22, ROCK, ROCK_DARK, 2) +
    ellipse(100, 96, 12, 8, '#1e293b', LINE, 1.5) +
    go(188, 90, 224, 90, SURF, 5) +
    rect(236, 26, 142, 130, '#ffffff', ROCK_DARK, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'vòng đá sạch quanh khe?', 'bare ring by crevice?', BLUE),
    244
  );

  var figA2 = card(
    rect(22, 26, 156, 130, SEA, ROCK_DARK, 2, 10) + seabed(34, 122, 132) +
    rect(44, 68, 50, 54, 'none', LINE, 2, 4, ' stroke-dasharray="4 3"') + urchin(69, 120, 9) +
    rect(106, 68, 50, 54, 'none', LINE, 2, 4, ' stroke-dasharray="4 3"') +
    go(188, 90, 224, 90, AMBER, 5) +
    rect(236, 26, 142, 130, '#ffffff', ROCK_DARK, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'bày thử công bằng?', 'run a fair test?', AMBER),
    244
  );

  var figA3 = card(
    rect(16, 26, 112, 130, '#ffffff', ROCK_DARK, 2, 10) + seabed(26, 122, 92) + urchin(72, 120, 12) +
    rect(144, 26, 112, 130, '#ffffff', ROCK_DARK, 2, 10) + seabed(154, 122, 92) + coral(200, 122, 34) +
    rect(272, 26, 112, 130, '#ffffff', ROCK_DARK, 2, 10, ' stroke-dasharray="6 4"') +
    same(328, 104, '?', RED, 36) +
    lab(200, 198, 'gom hết cầu gai: nên không?', 'clear all urchins: wise?', RED),
    244
  );

  var altCompete = q('Bên trái là rong mọc cao che kín san hô; bên phải có cầu gai ăn bớt rong nên san hô con có chỗ bám trên đá.',
    'On the left, tall algae crowds coral; on the right, a sea urchin trims algae so baby corals have bare rock.');
  var altNightDay = q('Bên trái là cảnh đêm cầu gai bò ra ăn rong; bên phải là ban ngày cầu gai nép sâu trong khe đá.',
    'On the left, a sea urchin grazes algae at night; on the right, it shelters inside a rock crevice by day.');
  var altBalance = q('Bên trái có lượng cầu gai vừa đủ giúp rạn san hô khoẻ; bên phải quá đông cầu gai làm mặt đá trơ trụi.',
    'On the left, moderate urchins keep the coral reef healthy; on the right, overcrowded urchins leave bare rock.');
  var altThreats = q('Ba khung minh hoạ các mối đe doạ khác với rạn san hô: nước nóng lên, ô nhiễm và đánh bắt quá mức.',
    'Three panels show other reef threats: warming seas, pollution, and overfishing.');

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
    id: 'b8-sea-urchin',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng sinh học lớp 8. Những quả cầu đen đầy gai nép dưới khe đá giữ vai trò gì trên rạn san hô?',
      'Grade 8 biology extension. What role do spiny dark sea urchins hiding in rock crevices play on a coral reef?'),
    terms: [
      q('quần thể', 'population'),
      q('quần xã', 'community'),
      q('cạnh tranh', 'competition'),
      q('khống chế sinh học', 'biological control'),
      q('cân bằng tự nhiên', 'natural balance')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'HTV', verified: '2026-12-31', title: q('Nhím biển chết hàng loạt ở Biển Đỏ, rạn san hô ra sao?', 'Mass sea urchin deaths in the Red Sea (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=gRUks9QhTik' },
      { kind: 'video', lang: 'en', source: 'WPLG Local 10', verified: '2026-12-31', title: q('Nuôi cầu gai con để cứu rạn san hô (tiếng Anh)', 'Saving sea urchins plays role in saving our ecosystem'), url: 'https://www.youtube.com/watch?v=M8bs2fUEvKY' }
    ],
    steps: {
      hook: {
        scenario: q('Đi bè đáy kính ngoài đảo, nhìn xuống thấy những quả cầu đen tím đầy gai nép trong khe đá. Người lớn dặn đừng giẫm. Có bạn nghĩ nhổ hết đi thì biển sẽ đẹp hơn.',
          'From a glass-bottom boat off an island, dark spiny balls shelter in rock crevices. Adults warn not to step on them, and a friend thinks clearing them all would make the reef nicer.'),
        prompt: q('Con đoán nếu gom sạch cầu gai đi, rạn san hô quanh đó dễ ra sao?',
          'What do you guess would happen to the coral reef if every sea urchin were cleared away?'),
        figure: { svg: figHook, alt: q('Bên trái là cầu gai đen tím nằm cạnh san hô dưới đáy biển; bên phải là ô dấu hỏi xem rạn san hô cần gì ở cầu gai.',
          'On the left, a dark purple sea urchin sits beside coral on the reef; on the right, a question mark box asks why the reef needs it.') },
        options: [
          { text: q('Rạn đẹp hẳn lên vì không còn loài nào làm trầy san hô', 'The reef looks cleaner with nothing left to scratch coral') },
          { text: q('Rong mọc dày phủ kín mặt đá nên san hô con hết chỗ bám', 'Algae grows thick over rock so baby corals lose space') },
          { text: q('Nước biển lập tức đổi sang màu đen vì thiếu gai lọc nước', 'Seawater turns dark right away without spines filtering it') }
        ],
        answer: 1,
        reveal: q('Cầu gai ăn **rong bám trên đá**, giữ mặt đá thoáng cho san hô con mọc. Mất chúng, rong mọc rất nhanh và phủ lấn san hô. Vậy chúng sống thế nào và khi nào nhiều quá lại hỏng?',
          'Sea urchins eat **algae on reef rock**, keeping space clear for young corals. Without them, fast-growing algae smothers the reef. How do they live, and when can too many cause harm?')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều là rạn mẫu giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cases in Game 1 are assumed model reefs. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'b8-sea-urchin/lab',
        tasks: [
          { id: 'b8dn-t1', auto: true, text: q('Mở Rong trên rạn ít đi hay nhiều lên? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does reef algae shrink or grow? Get 4 cases right on the first guess.') },
          { id: 'b8dn-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8dn-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm rong ít đi, nhiều lên hay gần như vẫn thế?', 'Answer for yourself, then tick: in Game 1, which changes made algae shrink, grow, or stay about the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cầu gai sống ra sao và giữ vai trò gì trong quần xã rạn?', 'How do sea urchins live and what role do they play on the reef?'),
            items: [
              { svg: figAnatomy, alt: q('Cầu gai đen tím có gai dài tủa ra, di chuyển bằng chân ống và có miệng cùng răng cứng ở mặt dưới áp vào đá.', 'A dark purple sea urchin with long spines, tube feet, and a toothed mouth underneath against the rock.'),
                text: q('Cầu gai (nhum) là động vật không xương sống, bò bằng chân ống và gai; miệng dưới có răng cạo đá.', 'Sea urchins are invertebrates that walk on tube feet and spines; their underside mouth has hard teeth.') },
              { svg: figNightDay, alt: altNightDay,
                text: q('Thức ăn chính của chúng là rong trên đá; ban đêm bò ra ăn, ban ngày quay về khe đá nấp.', 'They feed mainly on rock algae, grazing out at night and hiding back inside crevices by day.') },
              { svg: figCompete, alt: altCompete,
                text: q('Rong và san hô đều cần đá và ánh sáng. Cầu gai cạo rong nên san hô con có chỗ.', 'Algae and coral both need bare rock and light. When urchins scrape algae away, baby corals have room.') },
              { svg: figFishUrchin, alt: q('Cầu gai ở mặt đá và cá ăn rong bơi phía trên cùng hướng tới cụm rong xanh ở giữa.', 'A sea urchin on rock and an algae-eating fish above both feed on the same green algae patch.'),
                text: q('Trên rạn còn có những loài cá cũng gặm rong ấy, ngay trên những tảng đá cầu gai ghé qua.', 'Some reef fish graze on the same algae, on the very rocks the urchins visit.') }
            ]
          },
          {
            type: 'check',
            question: mc('b8dn-c1', 'explain',
              q('Giả sử một vịnh cấm bắt cầu gai nhưng vẫn bắt hết loài cá chuyên ăn cầu gai. Vài năm sau đá trơ trọi, san hô non ít. Vì sao?',
                'Suppose a bay bans catching sea urchins yet fishes out all fish that eat them. Years later rock is bare and baby corals are scarce. Why?'),
              [
                [q('Cá lớn biến mất làm nước vịnh thiếu ánh sáng nên san hô không lớn được', 'Losing large fish dims the bay water so corals cannot grow'),
                  q('Mất loài cá ăn cầu gai có làm nước biển tối đi không? Con nghĩ xem số lượng cầu gai sẽ đổi thế nào?', 'Does losing urchin-eating fish darken the water? Think about what happens to urchin numbers?')],
                [q('Cầu gai bỏ đi hết sang vịnh khác vì không còn đàn cá bơi chung', 'All urchins swim away to another bay once those fish are gone'),
                  q('Cầu gai có cần đi theo kẻ ăn thịt mình không, hay mất kẻ ăn thịt làm quần thể của chúng đông lên?', 'Do urchins follow their predators, or does losing predators let their population grow?')],
                [q('Mất khống chế sinh học nên cầu gai quá đông, cạo cả đá và san hô non', 'Without predators, urchins boom and scrape rock and baby coral'),
                  q('Khi kẻ ăn cầu gai biến mất, quần thể cầu gai tăng mạnh và cạo luôn cả lớp đá vôi lẫn san hô non.', 'Without predators, the urchin population booms and grazes down limestone and tiny corals too.'), true],
                [q('Lệnh cấm bắt cầu gai làm rong mọc kín đá khiến san hô non không bám được', 'Banning urchin harvesting makes algae cover all rock so corals fail'),
                  q('Đề nói mặt đá bị trơ trọi chứ không phủ kín rong. Vì sao mặt đá lại bị cạo sạch tới mức trụi cả san hô non?', 'The prompt says the rock is bare, not covered in algae. Why is even baby coral scraped off?')]
              ],
              q('Trong cân bằng tự nhiên, loài cá ăn cầu gai giúp khống chế số lượng cầu gai. Khi bắt hết cá ấy, cầu gai đông quá mức, ăn hết rong rồi cạo luôn lớp đá vôi và san hô non.',
                'In natural balance, urchin-eating fish keep urchin numbers in check. Removing them lets urchins boom until they scrape down both limestone rock and newly settled corals.'),
              { svg: figC1, alt: q('Đáy vịnh mất loài cá ăn cầu gai, có nhiều cầu gai trên đá và ô dấu hỏi vì sao đá trơ trọi, ít san hô non.', 'A bay missing urchin-eating fish has crowded urchins on rock pointing to a question mark box asking why rock is bare.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Con nào có gai là có hại?” Không. Cầu gai không rượt ai; nó giúp làm sạch rong để san hô có chỗ bám.', '“Is every spiny creature harmful?” No. Sea urchins chase nobody; they clear algae so coral has space.') },
          {
            type: 'chain',
            title: q('Bài học từ biển Caribe và giới hạn của cân bằng tự nhiên', 'The Caribbean lesson and limits of natural balance'),
            items: [
              { svg: figCaribe, alt: q('Biểu đồ số đo thật ở Caribe năm 1983: cầu gai chết khoảng 95%, rong tăng 100–250%, sau hơn 30 năm mới hồi khoảng 12%.', 'Measured Caribbean 1983 chart: about 95% urchins died, algae rose 100–250%, and after 30 years only 12% returned.'),
                text: q('Năm 1983–1984 ở Caribe, bệnh lạ giết khoảng 95% cầu gai; rong tăng 100–250%, nhiều rạn thành bãi rong.', 'In 1983–1984 in the Caribbean, disease killed ~95% of urchins; algae jumped 100–250%, and it covered many reefs.') },
              { svg: figBalance, alt: altBalance,
                text: q('Hơn 30 năm sau, cầu gai Caribe mới bằng ~12% trước dịch; bệnh tương tự vừa gặp ở Biển Đỏ.', 'Over 30 years later, Caribbean urchins reached only ~12% of past numbers; a similar disease hit the Red Sea.') }
            ]
          },
          {
            type: 'check',
            question: mc('b8dn-c2', 'real-world',
              q('Giả sử nhóm lặn thấy một khoảnh rạn bị rong phủ kín, quanh đó không còn cầu gai. Nên làm gì trước?',
                'Suppose divers find a reef patch covered in thick algae with no sea urchins nearby. What should they do first?'),
              [
                [q('Thả lại một số cầu gai vào khe đá rồi đếm rong mỗi tuần', 'Release a few urchins into crevices and count algae weekly'),
                  q('Thả vừa phải vào nơi có khe nấp và theo dõi mỗi tuần giúp phục hồi cân bằng mà không làm quá tải rạn.', 'Adding a modest number near shelters and tracking weekly helps restore balance without overgrazing.'), true],
                [q('Thả thật nhiều cầu gai một lần cho mặt đá sạch rong ngay', 'Release a huge crowd of urchins at once to clear algae fast'),
                  q('Nếu thả quá dày đặc một lúc, khi rong hết thì đàn cầu gai đông ấy sẽ cạo sang thứ gì?', 'If too many are released at once, what will the crowded urchins scrape once the algae is gone?')],
                [q('Nhổ sạch toàn bộ rong một lần rồi bỏ mặc rạn tự ổn định', 'Pull out all the algae once by hand and leave the reef alone'),
                  q('Không có loài ăn rong ở lại, liệu lớp rong mọc nhanh có phủ kín lại mặt đá chỉ sau ít lâu không?', 'With no grazers staying on the rock, will fast-growing algae quickly cover the patch again?')],
                [q('Đổ thuốc diệt rong xuống biển để diệt sạch rong quanh rạn', 'Pour algae-killing chemicals into the sea around the reef'),
                  q('Thuốc diệt rong hoà vào nước biển có chỉ chạm vào rong hay gây hại cho cả san hô và cá?', 'Will chemical weedkiller in seawater hit only algae, or harm corals and fish too?')]
              ],
              q('Thả lại một lượng vừa phải cầu gai vào đúng nơi có khe nấp rồi đo độ phủ rong mỗi tuần vừa tạo lại loài ăn rong lâu dài, vừa tránh nguy cơ thả quá đông làm mòn san hô non.',
                'Releasing a measured number of urchins into crevices and monitoring algae weekly restores steady grazing while avoiding the overgrazing risk of dumping too many at once.'),
              { svg: figC2, alt: q('Khoảnh đáy biển phủ kín rong xanh không có cầu gai, chỉ mũi tên sang ô dấu hỏi xem nhóm lặn nên làm gì trước.', 'A thick algae-covered seabed with no urchins points to a question mark box asking what divers should do first.') })
          },
          {
            type: 'chain',
            title: q('Cầu gai ở biển Việt Nam và những yếu tố khác giữ rạn', 'Sea urchins in Vietnam and other factors protecting reefs'),
            items: [
              { svg: figVietnam, alt: q('Cầu gai thả hàng triệu hạt trứng nhỏ vào nước biển, qua mũi tên chỉ rất ít trứng lớn thành cầu gai trưởng thành.', 'A sea urchin releases millions of tiny eggs into seawater, with an arrow showing very few grow into adults.'),
                text: q('Cầu gai đen nhiều ở Lý Sơn, Nha Trang; nhum sọ mang 38 triệu trứng nhưng rất ít thành lớn.', 'Black urchins live off Ly Son and Nha Trang; one carries ~38 million eggs, yet few grow up.') },
              { svg: figThreats, alt: altThreats,
                text: q('Cầu gai không phải thứ duy nhất giữ rạn: nước nóng, ô nhiễm và đánh bắt quá mức đều hại san hô.', 'Urchins are not the only factor: warming seas, pollution and overfishing also harm coral reefs.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Số đo thật: ở Caribe 1983 chết ~95% cầu gai, rong tăng 100–250%; nhum sọ Lý Sơn mang khoảng 38 triệu trứng.', 'Measured data: ~95% died in the 1983 Caribbean die-off, algae rose 100–250%; a Ly Son urchin carries ~38 million eggs.') },
          { type: 'callout', kind: 'myth', text: q('“Rong là cây xanh nên càng nhiều càng tốt?” Không. Rong phủ dày sẽ che hết chỗ bám và ánh sáng của san hô.', '“Is more algae always better?” No. Thick algae blocks both rock space and sunlight from corals.') },
          { type: 'callout', kind: 'model', text: q('Số ở Caribe không phải số ở Việt Nam. Mọi tình huống, bảng số liệu câu hỏi và trò 1 đều là giả sử.', 'Caribbean figures are not Vietnam figures. All exercise stories, tables and Game 1 cases are assumed.') },
          { type: 'callout', kind: 'warning', text: q('Gai cầu gai nhọn và giòn. Xuống biển cùng người lớn, đi giày, không giẫm, không cầm; bị đâm báo người lớn ngay.', 'Urchin spines are sharp and brittle. Enter the sea with an adult, wear shoes, never step on or hold them; tell an adult if pricked.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: cầu gai ăn rong mở chỗ cho san hô; thiếu cầu gai rong phủ kín; quá đông làm trơ đá; cần giữ cân bằng tự nhiên.', 'Summary diagram: urchins clear algae for coral; too few brings thick algae; too many leaves bare rock; keep natural balance.') },
        keyPoints: [
          { svg: figCompete, alt: altCompete, text: q('Cầu gai ăn rong, mở mặt đá thoáng cho san hô con.', 'Sea urchins graze algae, clearing rock for baby corals.') },
          { svg: figNightDay, alt: altNightDay, text: q('Ban đêm cầu gai ra ăn, ban ngày nấp trong khe đá.', 'Urchins graze at night and hide in crevices by day.') },
          { svg: figBalance, alt: altBalance, text: q('Thiếu cầu gai thì rong phủ; quá đông lại cạo san hô.', 'Too few brings thick algae; too many scrapes young coral.') },
          { svg: figThreats, alt: altThreats, text: q('Rạn còn cần nước mát, sạch và tránh đánh bắt quá mức.', 'Reefs also need cool clean water and careful fishing.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Bài Hệ sinh thái giúp hiểu lưới thức ăn và vai trò cân bằng tự nhiên của từng mắt xích.', 'Ecosystem explains food webs and how each link supports natural balance.') },
          { lesson: 'b8-populations-communities', note: q('Bài Quần thể và quần xã nêu rõ quan hệ cạnh tranh, sinh vật ăn sinh vật khác và khống chế sinh học.', 'Populations and communities covers competition, predation and biological control.') }
        ]
      },
      practice: {
        questions: [
          mc('b8dn-p1', 'connect',
            q('Nối bài Quần thể và quần xã. Xếp đúng quan hệ ba cặp: (a) rong và san hô; (b) cầu gai và rong; (c) cầu gai và cá ăn rong.',
              'Link to Populations and communities. Match three pairs: (a) algae and coral; (b) urchin and algae; (c) urchin and algae-eating fish.'),
            [
              [q('(a) hỗ trợ; (b) cạnh tranh; (c) sinh vật ăn sinh vật khác', '(a) mutualism; (b) competition; (c) predation'),
                q('Rong và san hô cùng tranh mặt đá và ánh sáng — đó là hỗ trợ hay cạnh tranh?', 'Algae and coral fight for rock space and light — is that mutualism or competition?')],
              [q('(a) cạnh tranh; (b) sinh vật ăn sinh vật khác; (c) cạnh tranh', '(a) competition; (b) consumer–food; (c) competition'),
                q('Rong và san hô cạnh tranh chỗ bám; cầu gai ăn rong; cầu gai và cá ăn rong cạnh tranh thức ăn.', 'Algae and coral compete for space; urchins eat algae; urchins and grazing fish compete for food.'), true],
              [q('(a) cạnh tranh; (b) hỗ trợ; (c) sinh vật ăn sinh vật khác', '(a) competition; (b) mutualism; (c) predation'),
                q('Cầu gai ăn rong có phải quan hệ hỗ trợ nhau không, và cá ăn rong có ăn cầu gai không?', 'Is an urchin eating algae mutualism, and do algae-eating fish eat sea urchins?')],
              [q('(a) sinh vật ăn sinh vật khác; (b) cạnh tranh; (c) cộng sinh', '(a) predation; (b) competition; (c) symbiosis'),
                q('Rong có ăn san hô không, hay cả hai cùng tranh một khoảng đá và ánh sáng?', 'Does algae eat coral, or do both compete for the same rock and sunlight?')]
            ],
            q('Rong và san hô cùng cần chỗ bám và ánh sáng nên cạnh tranh nhau. Cầu gai ăn rong là quan hệ sinh vật ăn sinh vật khác. Cầu gai và cá ăn rong dùng chung nguồn rong nên cạnh tranh thức ăn.',
              'Algae and coral compete for rock and light. Urchins eating algae is a consumer–food relation. Urchins and algae-eating fish share the same food, so they compete.'),
            { svg: figP1, alt: q('Ba khung trung tính minh hoạ ba cặp: rong với san hô, cầu gai với rong, và cầu gai với cá ăn rong kèm dấu hỏi.', 'Three neutral frames show three pairs: algae with coral, urchin with algae, and urchin with algae-eating fish plus a question mark.') }),
          mc('b8dn-p2', 'find-error',
              q('Đọc số đo ở Caribe, bạn Khoa nói: “Rong tăng 250%, vậy là rong phủ tới 250% mặt đá.” Bạn Khoa nhầm ở đâu?', 'Reading the Caribbean figures, Khoa says: “Algae rose 250%, so algae covered 250% of the rock.” Where is Khoa wrong?'),
            [
              [q('Không thứ gì tăng quá 100% được, nên con số ấy chắc bị ghi nhầm', 'Nothing can rise by more than 100%, so the figure must be a typing slip'),
                q('Từ 10 ô rong lên 30 ô rong là tăng bao nhiêu phần trăm so với lúc đầu?', 'From 10 squares of algae to 30 squares: what percent rise is that from the start?')],
              [q('Con số ấy đếm cầu gai chết vì bệnh, chứ không phải đo lượng rong', 'That figure counts urchins killed by disease; it does not measure algae'),
                q('Con xem lại biểu đồ: số cầu gai chết được ghi ở thanh nào?', 'Look at the chart again: which bar shows the urchins that died?')],
              [q('Muốn có 250% thì mặt đá phải rộng ra gấp hai lần rưỡi so với trước', 'To reach 250%, the rock would have to grow two and a half times wider'),
                q('Rong mọc thêm thì tảng đá có to ra không? Con thử hỏi: tăng so với cái gì?', 'Does a rock get bigger when algae grows? Try asking: a rise compared with what?')],
              [q('Đó là phần tăng so với lượng rong trước dịch, không phải phần đá bị phủ', 'It is the rise compared with algae before the disease, not the share of rock covered'),
                q('Phần trăm tăng so với lúc đầu có thể vượt 100, còn phần mặt đá bị phủ thì không.', 'A percent rise from the start can pass 100; the share of rock covered cannot.'), true]
            ],
            q('Giả sử trước dịch rong phủ 10 ô trong 100 ô đá. Tăng 250% là thêm 25 ô, thành 35 ô. Rong phủ 35% mặt đá, chưa phải 250%.', 'Suppose algae covered 10 of 100 rock squares before the disease. A 250% rise adds 25 squares, making 35. Algae then covers 35% of the rock, not 250%.'),
            { svg: figP2, alt: q('Mặt đá có ít rong đặt cạnh mặt đá nhiều rong hơn, ghi tăng 250%; bên phải là ô dấu hỏi.', 'A rock with little algae beside a rock with more algae, marked up 250%; on the right is a question mark box.') }),
          mc('b8dn-p3', 'what-if',
            q('Giả sử cầu gai trên một rạn chết gần hết nhưng ở đó còn rất nhiều cá ăn rong. Rạn ấy sẽ thế nào so với rạn mất cả hai?',
              'Suppose sea urchins die off on a reef that still has plenty of algae-eating fish. How will it compare with a reef losing both?'),
            [
              [q('Rong bớt bùng phát hơn nhờ đàn cá ăn rong ăn bù một phần', 'Algae surges less since grazing fish eat part of it now'),
                q('Đàn cá ăn rong tận dụng nguồn rong dồi dào hơn để ăn bù, giúp kìm bớt độ phủ rong so với rạn mất sạch loài ăn rong.', 'Grazing fish take advantage of extra algae and help hold it back compared with a reef that lost both.'), true],
              [q('Rong vẫn phủ kín y hệt nhau vì cá biển không bao giờ ăn rong trên đá', 'Algae covers the reef identically because sea fish never eat rock algae'),
                q('Bài đã nêu ngoài cầu gai còn có loài nào cũng ăn rong trên rạn san hô?', 'Besides sea urchins, which other reef animals eat algae on the rock?')],
              [q('Đàn cá ăn rong lập tức chết theo hết vì không còn cầu gai làm thức ăn', 'All algae-eating fish die right away with no urchins left to eat'),
                q('Cá ăn rong ăn cầu gai hay chúng cùng ăn rong như cầu gai?', 'Do algae-eating fish eat sea urchins, or do they share algae as food?')],
              [q('San hô lớn nhanh gấp đôi ngay vì không còn gai nhọn che ánh sáng', 'Corals grow twice as fast at once with no spines shading them'),
                q('San hô sợ gai cầu gai che sáng hay sợ lớp rong mọc dày phủ kín mặt đá?', 'Do corals suffer from urchin spines shading them, or from thick algae smothering the rock?')]
            ],
            q('Cá ăn rong và cầu gai cùng ăn rong nên khi cầu gai giảm mạnh, đàn cá ăn rong đông đảo có thể ăn bù một phần, giúp giữ độ phủ rong thấp hơn so với rạn mất cả hai nhóm.',
              'Because grazing fish and urchins share algae as food, an abundant fish population can partly compensate when urchins die off, keeping algae lower than on a reef that lost both.'),
            { svg: figP3, alt: q('Rạn không còn cầu gai nhưng có nhiều cá ăn rong bơi quanh đá, chỉ mũi tên sang ô dấu hỏi.', 'A reef without urchins yet with many algae-eating fish points to a question mark box.') }),
          {
            id: 'b8dn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử khoảnh rạn 200 m² từng có 3 con cầu gai/m², bệnh làm còn 5% số con. Mỗi đêm một con ăn 2 g rong, rong mọc thêm 1 000 g. Sau một đêm rong nhiều thêm mấy g?',
              'Suppose a 200 m² reef once had 3 urchins/m², and disease leaves 5% alive. Each eats 2 g of algae nightly while 1 000 g grows. Net algae gain after one night in g?'),
            figure: { svg: figP4, alt: q('Bốn ô số giả sử: 200 m² và 3 con mỗi m², còn 5% số con, ăn 2 g mỗi con một đêm, mọc thêm 1 000 g; hỏi sau một đêm rong nhiều thêm mấy g.', 'Four assumed data tiles: 200 m² at 3 per m², 5% survive, 2 g eaten per urchin per night, +1 000 g growth; asks net algae gain in g.') },
            answer: 940, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 60, feedback: q('Số này mới là lượng rong bị đàn cầu gai ăn trong đêm. Đề hỏi phần rong bị ăn hay lượng rong nhiều thêm?', 'That is only the algae eaten overnight. Does the prompt ask for algae eaten or net algae gain?') },
              { value: 970, feedback: q('Con vừa lấy 1 000 g trừ số con cầu gai còn sống. Mỗi con ăn mấy g rong mỗi đêm?', 'You subtracted the number of surviving urchins from 1 000 g. How many g does each urchin eat per night?') },
              { value: 1000, feedback: q('Con quên trừ phần rong mà số cầu gai còn sống đã ăn trong đêm rồi.', 'You forgot to subtract the algae eaten overnight by the surviving urchins.') }
            ],
            wrongFeedback: q('Con tính lần lượt số con ban đầu, số con còn sống, lượng rong bị ăn rồi mới trừ khỏi phần mọc thêm nhé?', 'Try finding initial urchins, surviving urchins, and total algae eaten before subtracting from growth?'),
            hint: q('Trước hết tìm tổng số cầu gai lúc đầu trên cả khoảnh rạn, rồi lấy 5% số đó để biết bao nhiêu con còn ăn đêm.', 'First find total urchins on the whole patch, then take 5% to see how many still graze at night.'),
            explain: q('Trước dịch có 200 · 3 = 600 con; còn 5% là 30 con. Một đêm chúng ăn 30 · 2 = 60 g rong, nên rong nhiều thêm 1 000 − 60 = 940 g.',
              'Before disease there were 200 · 3 = 600 urchins; 5% leaves 30. Overnight they eat 30 · 2 = 60 g, so algae gains 1 000 − 60 = 940 g.')
          },
          {
            id: 'b8dn-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng xảy ra khi một bệnh lạ làm suy giảm cầu gai trên rạn theo đúng thứ tự.',
              'Put these five stages after a disease hits sea urchins on a reef in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty boxes numbered 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Bệnh lạ lan tới rạn san hô', 'A new disease reaches the coral reef') },
              { text: q('Cầu gai trên rạn chết gần hết', 'Almost all sea urchins on the reef die') },
              { text: q('Rong mọc nhanh phủ kín mặt đá', 'Algae grows fast and covers the rock') },
              { text: q('San hô con không còn chỗ bám', 'Baby corals lose bare space to settle') },
              { text: q('San hô trên rạn ngày càng thưa', 'Coral on the reef grows scarcer over time') }
            ],
            wrongFeedback: q('Con soát từng cặp chặng liền nhau: việc nào phải xảy ra trước thì việc sau mới kéo theo được?', 'Check each neighbouring pair: which event must happen before the next one can follow?'),
            hint: q('Bắt đầu từ nguyên nhân bên ngoài ập tới rạn, rồi xem mắt xích nào bị tác động ngay lập tức.', 'Start with the outside trigger hitting the reef, then trace which link is affected immediately.'),
            explain: q('Bệnh lạ lan tới làm cầu gai chết gần hết; mất loài ăn rong nên rong mọc nhanh phủ đá, khiến san hô con hết chỗ bám và rạn san hô ngày càng thưa.',
              'Disease arrives and wipes out most urchins; without grazers, algae spreads over rock, leaving baby corals no space to settle so coral becomes scarcer.')
          },
          mc('b8dn-p6', 'real-world',
            q('Bảng giả sử ghi bốn chỗ thả cầu gai con với số khe nấp trên 10 m² và độ phủ rong (%). Cần ít nhất 12 khe và rong từ 40% trở lên thì chọn chỗ nào?',
              'This assumed table lists four sites for releasing young urchins by crevices per 10 m² and algae cover (%). Needing at least 12 crevices and 40% algae, which site fits?'),
            [
              [q('Chỗ A vì có tới 15 khe nấp, tránh kẻ ăn thịt tốt', 'Site A as it offers 15 crevices to hide from predators'),
                q('Chỗ A đủ 15 khe nấp, nhưng độ phủ rong 8% có đạt mốc từ 40% trở lên để đủ thức ăn không?', 'Site A has 15 crevices, yet does 8% algae cover meet the 40% food requirement?')],
              [q('Chỗ B vì rong phủ 55%, dồi dào thức ăn nhất bảng', 'Site B as 55% algae gives the richest food supply'),
                q('Chỗ B có 55% rong, nhưng chỉ 4 khe nấp có đạt yêu cầu ít nhất 12 khe không?', 'Site B has 55% algae, yet do only 4 crevices meet the minimum of 12?')],
              [q('Chỗ C vì có 16 khe nấp và rong phủ 52%, đạt cả hai', 'Site C as it has 16 crevices and 52% algae, meeting both'),
                q('Chỗ C có 16 khe lớn hơn 12 và 52% rong lớn hơn 40%, vừa đủ chỗ trốn ban ngày vừa đủ thức ăn.', 'Site C has 16 crevices (above 12) and 52% algae (above 40%), giving both shelter and food.'), true],
              [q('Chỗ D vì ít rong nên san hô con dễ mọc xen vào ngay', 'Site D as low algae lets baby corals grow right away'),
                q('Con đối chiếu cả hai số của chỗ D (6 khe và 10% rong) với hai mốc 12 khe và 40% nhé?', 'Check both numbers for Site D (6 crevices and 10% algae) against the 12 and 40% minimums?')]
            ],
            q('Chỗ C có 16 khe nấp (đạt mốc ít nhất 12) và 52% độ phủ rong (đạt mốc từ 40% trở lên). Chỗ A thiếu thức ăn (8%), chỗ B thiếu khe nấp (4), còn chỗ D thiếu cả hai.',
              'Site C offers 16 crevices (at least 12) and 52% algae cover (at least 40%). Site A lacks food (8%), Site B lacks shelter (4), and Site D misses both.'),
            { svg: figP6, alt: q('Bảng giả sử bốn chỗ thả cầu gai con: A 15 khe và 8% rong; B 4 khe và 55%; C 16 khe và 52%; D 6 khe và 10%; dưới hỏi chỗ nào đạt cả hai.', 'Assumed table of four urchin release sites: A 15 crevices and 8% algae; B 4 and 55%; C 16 and 52%; D 6 and 10%; asks which fits both.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế quanh dấu vết quanh khe đá, thiết kế phép thử công bằng trên rạn và lời khuyên với bạn. Các tình huống đều là giả sử.',
          'Three real-world situations about a bare rock ring by a crevice, a fair reef test, and advising a friend. All scenarios are assumed.'),
        questions: [
          mc('b8dn-a1', 'real-world',
            q('Giả sử quanh một khe đá có vòng đá sạch bong rộng chừng nửa mét, ngoài vòng thì rong dày; ban ngày chẳng thấy con vật nào ăn. Vì sao?',
              'Suppose a rock crevice has a bare half-metre ring around it surrounded by thick algae, yet no animal is seen grazing by day. Why?'),
            [
              [q('Nước từ khe đá chảy ra quá mặn nên rong không sống được gần khe', 'Water flowing out of the crevice is too salty for algae nearby'),
                q('Khe đá ngầm dưới rạn có phun nước mặn hơn biển xung quanh không? Con nhớ thói quen ăn theo giờ của cầu gai nhé?', 'Does a reef rock crevice spray saltier water? Recall when sea urchins come out to eat?')],
              [q('Sóng biển chỉ mài tròn đúng nửa mét quanh khe đá rồi dừng hẳn', 'Ocean waves polish exactly half a metre around the crevice and stop'),
                q('Sóng biển có cạo sạch tròn đều quanh miệng khe trong khi để nguyên lớp rong dày sát bên không?', 'Would waves scrub a neat ring right around a crevice while leaving thick algae beside it?')],
              [q('Ánh sáng mặt trời chỉ chiếu tới vòng ngoài nên rong không mọc gần khe', 'Sunlight reaches only the outer ring so algae cannot grow near the hole'),
                q('Mặt đá phẳng ngay quanh miệng khe vẫn nhận ánh sáng y như vòng ngoài. Con nghĩ loài nào đang nấp trong khe?', 'Flat rock right around the opening gets the same sunlight as outside. What might be hiding inside?')],
              [q('Cầu gai nấp trong khe ban ngày, đêm bò ra ăn rong quanh miệng khe', 'Urchins hide inside by day and crawl out at night to graze nearby'),
                q('Tập tính ăn đêm và quay về khe nấp ban ngày tạo đúng vòng đá sạch rong quanh nơi trú ẩn.', 'Grazing nearby at night and returning to shelter by day leaves a clean algae-free ring around the crevice.'), true]
            ],
            q('Cầu gai có tập tính ban ngày nấp kín trong khe đá để tránh kẻ ăn thịt, tối mới bò ra ăn rong quanh khe rồi quay về. Nhờ vậy quanh khe hình thành vòng đá sạch rong trong khi ban ngày trông vắng tanh.',
              'Sea urchins hide deep in crevices during the day to avoid predators, then emerge at night to graze nearby before returning. That creates a bare ring around the shelter even when nobody is seen by day.'),
            { svg: figA1, alt: q('Miệng khe đá tối nằm giữa vòng đá sạch rong, bao quanh là lớp rong xanh dày, chỉ mũi tên sang ô dấu hỏi.', 'A dark crevice sits inside a bare rock ring surrounded by thick green algae, pointing to a question mark box.') }),
          mc('b8dn-a2', 'real-world',
            q('Giả sử con muốn kiểm xem cầu gai có thật làm rong ít đi không trên hai khoảnh đáy giống nhau. Bày thử thế nào cho công bằng?',
              'Suppose you want a fair test on two matching seabed patches to check if sea urchins reduce algae. How should you set it up?'),
            [
              [q('Đặt khoảnh có cầu gai ở chỗ sâu tối, khoảnh không có ở chỗ nông sáng', 'Put the urchin patch in deep shade and the empty patch in bright shallows'),
                q('Nếu đổi cả ánh sáng lẫn độ sâu thì con có chắc lượng rong khác nhau là do cầu gai không?', 'If light and depth also differ, can you tell whether algae changed because of urchins?')],
              [q('Giữ cùng độ sâu, ánh sáng, rào lưới; một khoảnh có cầu gai, đo trước sau', 'Same depth, light, cages; urchins in one, check before/after'),
                q('Giữ giống hệt điều kiện môi trường và chỉ đổi có hay không cầu gai, đo rong trước và sau mới kết luận công bằng.', 'Keeping every condition equal and changing only urchin presence, with before-and-after measurements, makes a fair test.'), true],
              [q('Chỉ rào khoảnh có cầu gai, còn khoảnh kia để trống cho cá lớn bơi vào', 'Fence only the urchin patch and leave the other open to grazing fish'),
                q('Nếu một bên có lưới còn bên kia cá ăn rong ra vào tự do thì hai bên còn công bằng không?', 'If one patch has a fence and the other lets grazing fish enter freely, is the comparison fair?')],
              [q('Thả cầu gai vào cả hai khoảnh rồi chỉ nhìn ước lượng bằng mắt sau một ngày', 'Put urchins in both patches and just eyeball them after one day'),
                q('Nếu cả hai khoảnh đều có cầu gai thì con lấy gì làm đối chứng để so sánh?', 'If both patches contain urchins, what control patch can you compare against?')]
            ],
            q('Phép thử công bằng giữ giống hệt độ sâu, ánh sáng và khung rào lưới ở cả hai khoảnh; chỉ thay đổi một điều là một khoảnh có cầu gai, một khoảnh không, rồi đo độ phủ rong trước và sau thí nghiệm.',
              'A fair test keeps depth, sunlight, and mesh cages identical on both patches; change only urchin presence in one patch, and measure algae cover before and after.'),
            { svg: figA2, alt: q('Hai khoảnh đáy có rào lưới giống nhau, một bên có cầu gai và một bên trống, chỉ mũi tên sang ô dấu hỏi.', 'Two matching fenced seabed patches, one with an urchin and one empty, point to a question mark box.') }),
          {
            id: 'b8dn-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con rủ gom hết cầu gai ở bãi “cho sạch biển, khỏi ai giẫm”. Con trả lời bạn thế nào?',
              'A friend invites you to clear every sea urchin from a reef “to keep the beach clean so nobody steps on them”. How do you reply?'),
            figure: { svg: figA3, alt: q('Ba khung trung tính: cầu gai trên đá, san hô dưới rạn và ô dấu hỏi xem gom hết cầu gai có nên không.', 'Three neutral frames: a sea urchin on rock, coral on a reef, and a question mark box asking if clearing all urchins is wise.') },
            points: [
              q('Từ chối và nhắc an toàn: gai nhọn giòn, không chạm hay bắt; đi giày tránh giẫm.', 'Refuse and note safety: sharp brittle spines, do not touch; wear shoes.'),
              q('Giải thích vai trò: cầu gai ăn rong giúp giữ mặt đá trống cho san hô con.', 'Explain their role: urchins eat algae, keeping rock clear for baby coral.'),
              q('Nhắc hậu quả: gom sạch sẽ làm rong mọc dày, phá vỡ cân bằng của rạn.', 'Note the harm: removing them lets algae overgrow and upsets reef balance.')
            ],
            model: q('Đừng gom cậu ơi! Gai cầu gai rất nhọn và giòn, chạm vào dễ bị đâm lắm; muốn khỏi giẫm thì mình đi giày đi biển và tránh khe đá. Với lại cầu gai ăn rong giúp san hô con có chỗ bám, gom hết đi thì rong mọc kín làm hỏng cả rạn san hô đấy.',
              'Please do not clear them! Their spines are sharp and brittle, so touching them is risky; wearing reef shoes and avoiding crevices keeps us safe. Urchins also eat algae so young corals have space, and removing them lets algae smother the reef.'),
            explain: q('Câu trả lời tốt từ chối rõ ràng, nhắc cách giữ an toàn bằng giày và không chạm vào cầu gai, đồng thời giải thích chúng ăn rong để giữ chỗ bám cho san hô con và duy trì cân bằng rạn.',
              'A strong reply refuses clearly, suggests reef shoes and not touching urchins for safety, and explains that they graze algae to keep rock open for baby corals and reef balance.')
          }
        ],
        mission: q('Trò chơi trên giấy ở nhà (không ra biển, không bắt con vật): vẽ 20 ô vuông làm mặt đá. Mỗi lượt tung xúc xắc, tô xanh từng ấy ô (rong mọc), rồi xoá bớt 3 ô (cầu gai ăn); chơi 6 lượt. Chơi lại lần hai mà không xoá. Đếm số ô xanh hai lần rồi viết 2 câu nhận xét.',
          'Paper game at home (do not go to sea or catch animals): draw 20 squares as reef rock. Each turn roll a die, shade that many green (algae grows), then erase 3 squares (urchins graze); play 6 turns. Play again without erasing. Count green squares both times and write 2 sentences.')
      },
      review: {
        cards: [
          { id: 'b8dn-r1', front: q('Cầu gai kiếm ăn vào lúc nào và bằng bộ phận nào?', 'When do sea urchins feed and what do they use?'),
            back: q('Ban đêm chúng bò ra khỏi khe đá, dùng miệng có răng cứng ở mặt dưới để cạo lớp rong bám trên đá.', 'At night they leave rock crevices and use the hard-toothed mouth underneath to scrape algae off rock.') },
          { id: 'b8dn-r2', front: q('Vì sao rạn san hô cần cầu gai dù chúng đầy gai nhọn?', 'Why does a coral reef need sea urchins despite their sharp spines?'),
            back: q('Rong mọc nhanh cạnh tranh chỗ bám và ánh sáng với san hô; cầu gai ăn rong giúp giữ mặt đá trống cho san hô con.', 'Fast-growing algae competes with coral for space and light; urchins eat algae to keep rock open for baby corals.') },
          { id: 'b8dn-r3', front: q('Điều gì xảy ra khi cầu gai chết gần hết như ở Caribe năm 1983?', 'What happens when sea urchins die off, as in the 1983 Caribbean die-off?'),
            back: q('Mất loài ăn rong chính khiến độ phủ rong tăng mạnh (100–250%), nhiều rạn biến thành bãi rong và rất chậm hồi phục.', 'Losing the main grazer made algae jump 100–250%, covering many reefs, with very slow recovery.') },
          { id: 'b8dn-r4', front: q('Có phải càng nhiều cầu gai thì rạn san hô càng khoẻ không?', 'Does having as many sea urchins as possible always help a reef?'),
            back: q('Không. Khi kẻ ăn cầu gai bị bắt hết, cầu gai quá đông sẽ cạo mòn cả lớp đá vôi và san hô non.', 'No. When urchin predators are wiped out, overcrowded urchins scrape down limestone rock and baby corals too.') },
          { id: 'b8dn-r5', front: q('Vì sao một con nhum mang hàng chục triệu trứng nhưng vẫn dễ cạn nếu bắt quá mức?', 'Why can urchins still decline from overfishing despite laying tens of millions of eggs?'),
            back: q('Chỉ rất ít trứng sống sót tới trưởng thành; bắt hết con lớn làm đứt nguồn sinh sản nên quần thể khó hồi lại.', 'Very few eggs survive to adulthood; removing adults cuts off spawning so the population struggles to recover.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
