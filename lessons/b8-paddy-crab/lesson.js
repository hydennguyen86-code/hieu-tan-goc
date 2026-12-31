/* Lesson: b8-paddy-crab — Cua đồng mẹ: đẻ ít hơn cua biển nghìn lần, sao ruộng vẫn có cua? /
 * The rice-field crab mother: a thousand times fewer eggs, so why are there still crabs?
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Đại học Nông Lâm TP.HCM, Lê Thị Bình, https://fof.hcmuaf.edu.vn/data/file/8_%20LT%20Binh-DHNL-Sinh%20san%20cua%20dong.pdf [trích]:
 *   cua đồng tự nhiên mang 224–618 trứng, 221–467 cua con; trứng nở sau 15–21 ngày; cua con rời mẹ sau 18–25 ngày nữa; mẹ ôm trứng ăn rất ít.
 * - Đại học Cần Thơ 2011, https://demo-ojs.cusc.vn/index.php/ctujsvn/article/view/911 [trích]:
 *   trung bình 285 trứng và 265 cua con mỗi mẹ trong một thí nghiệm khác; mỗi nơi mỗi khác.
 * - Vogt 2013, Biological Reviews, https://onlinelibrary.wiley.com/doi/10.1111/j.1469-185X.2012.00241.x [trích]:
 *   loài ở biển đẻ nhiều trứng nhỏ, ấu trùng trôi nổi lâu; cua nước ngọt đẻ ít trứng to, nở ra cua con và được mẹ mang; con ít phát tán đi xa.
 * - Anger 1995, https://epic.awi.de/id/eprint/4233/1/Ang1995a.pdf [trích]:
 *   cua nước ngọt tối đa khoảng 500 trứng to; cua biển thường vài nghìn, tới khoảng hai triệu.
 * - Đại học Chulalongkorn 2019, https://digital.car.chula.ac.th/cgi/viewcontent.cgi?article=9401&context=chulaetd [trích]:
 *   cua ruộng Thái Lan nằm trong hang sâu khoảng 70 cm suốt mùa khô.
 * - Góc Chia Sẻ Miền Tây, https://www.youtube.com/watch?v=s7mi6qfcVuU [xem]:
 *   cua đồng mẹ còn mang con, cua con bò dưới đáy bể.
 * - Astro Aquaculture, https://www.youtube.com/watch?v=EkFe4CX1HZM [xem]:
 *   cua biển nở ra ấu trùng dài khoảng 1 mm, không giống cua, trôi trong nước, phải qua nhiều lần biến đổi mới thành cua con.
 *
 * Lưu ý phạm vi và số liệu: chuyện cua mẹ quạt nước cung cấp oxygen cho trứng và cua con khó lan sang thửa ruộng khác là kiến thức chung.
 * Mọi tình huống, phép tính và bảng số liệu trong câu hỏi (gỡ trứng vào hũ nước đứng yên, sửa bờ mùa khô, loài X và Y, bạn Lâm,
 * cua đồng đẻ trứng nhỏ, cua mẹ 20 g mang 24 trứng/g, bảng bốn thửa A/B/C/D, bờ có cỏ rơm vs dọn trơn, đếm bờ đất vs bê tông, em nhỏ bắt cua)
 * và trò 1 đều là giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', GREEN = '#15803d', BLUE = '#1d4ed8', RED = '#dc2626',
    AMBER = '#f59e0b', GOLD = '#facc15', SLATE = '#64748b',
    SKY = '#e0f2fe', LINE = '#334155', SURF = '#0284c7',
    BROWN = '#78350f', MUD = '#92400e', ORANGE = '#f97316', BANK = '#b45309';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|mm|m|g|ngày|con|trứng|hang|lần|câu|tháng|tuần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|mm|m|g|days?|crabs?|eggs?|burrows?|times?|sentences?|months?|weeks?|sprays?)(?![a-z²³])/g, '$1\u00a0$2');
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
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.3"' : '') + '/>';
  }

  /* Paddy crab top view: wider dark-brown shell, 2 unequal claws, 8 legs, 2 short-stalked eyes */
  function crab(cx, cy, sc) {
    var s = sc || 1, out = '';
    [-1, 1].forEach(function (side) {
      [-10, -3, 4, 11].forEach(function (dy, idx) {
        var x1 = cx + side * 14 * s, y1 = cy + dy * s;
        var x2 = cx + side * (24 + (idx === 1 || idx === 2 ? 3 : 0)) * s, y2 = cy + (dy + 3) * s;
        var x3 = cx + side * (29 + (idx === 1 ? 2 : 0)) * s, y3 = cy + (dy + 9) * s;
        out += path('M' + r1(x1) + ',' + r1(y1) + ' L' + r1(x2) + ',' + r1(y2) + ' L' + r1(x3) + ',' + r1(y3), BROWN, 2.1 * s);
      });
    });
    out += path('M' + r1(cx - 12 * s) + ',' + r1(cy - 12 * s) + ' Q' + r1(cx - 24 * s) + ',' + r1(cy - 23 * s) + ' ' + r1(cx - 14 * s) + ',' + r1(cy - 27 * s), BROWN, 4 * s);
    out += path('M' + r1(cx + 12 * s) + ',' + r1(cy - 12 * s) + ' Q' + r1(cx + 21 * s) + ',' + r1(cy - 21 * s) + ' ' + r1(cx + 13 * s) + ',' + r1(cy - 24 * s), BROWN, 3 * s);
    out += rect(cx - 16 * s, cy - 13 * s, 32 * s, 24 * s, MUD, BROWN, 2 * s, 8 * s);
    out += path('M' + r1(cx - 6 * s) + ',' + r1(cy - 13 * s) + ' L' + r1(cx - 7 * s) + ',' + r1(cy - 18 * s), BROWN, 1.8 * s);
    out += path('M' + r1(cx + 6 * s) + ',' + r1(cy - 13 * s) + ' L' + r1(cx + 7 * s) + ',' + r1(cy - 18 * s), BROWN, 1.8 * s);
    out += dot(cx - 7 * s, cy - 19 * s, 2 * s, INK) + dot(cx + 7 * s, cy - 19 * s, 2 * s, INK);
    return out;
  }

  /* Female underside with wide semicircular apron */
  function apron(cx, cy, kind, sc) {
    var s = sc || 1;
    var out = rect(cx - 38 * s, cy - 28 * s, 76 * s, 56 * s, '#d6b28c', BROWN, 2 * s, 18 * s);
    out += '<path d="M' + r1(cx - 28 * s) + ',' + r1(cy + 20 * s) + ' A' + r1(28 * s) + ',' + r1(28 * s) + ' 0 0,1 ' + r1(cx + 28 * s) + ',' + r1(cy + 20 * s) + ' Z" fill="#b08968" stroke="' + BROWN + '" stroke-width="1.8"/>';
    if (kind === 'eggs') {
      [[-11, 5], [-3, 3], [5, 4], [11, 7], [-7, 12], [1, 11], [9, 13]].forEach(function (p) {
        out += dot(cx + p[0] * s, cy + p[1] * s, 3.8 * s, ORANGE, '#c2410c');
      });
    } else if (kind === 'young') {
      [[-10, 9], [2, 7], [11, 11], [-4, 16], [7, 17]].forEach(function (p) {
        out += crab(cx + p[0] * s, cy + p[1] * s, 0.2 * s);
      });
    }
    return out;
  }

  /* Sea crab larva: tiny spiky shape with long dorsal spine & tail, NOT crab-shaped */
  function larva(cx, cy) {
    return path('M' + r1(cx) + ',' + r1(cy - 12) + ' L' + r1(cx) + ',' + r1(cy - 3), BLUE, 1.8) +
      dot(cx, cy, 4, '#38bdf8', BLUE) +
      path('M' + r1(cx + 3) + ',' + r1(cy + 2) + ' Q' + r1(cx + 12) + ',' + r1(cy + 8) + ' ' + r1(cx + 16) + ',' + r1(cy + 2), BLUE, 1.8);
  }

  /* ---------- Hook figure ---------- */
  var figHook = card(
    rect(18, 22, 164, 136, '#fff7ed', AMBER, 2, 10) +
    apron(100, 90, 'young', 1.15) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(218, 22, 164, 136, SKY, SURF, 2, 10) +
    larva(266, 68) + larva(316, 62) + larva(290, 108) + larva(340, 116) +
    lab(100, 198, 'cua đồng mẹ', 'field crab', BROWN) +
    lab(300, 198, 'ấu trùng biển', 'sea larvae', BLUE),
    240
  );

  /* ---------- Chain 1 (BEFORE c1): two egg strategies + apron care ---------- */
  var figTwoWays = card(
    rect(22, 22, 156, 136, SKY, BLUE, 2, 10) +
    dot(64, 62, 3.2, GOLD, AMBER) + dot(76, 56, 3.2, GOLD, AMBER) + dot(88, 66, 3.2, GOLD, AMBER) +
    dot(100, 58, 3.2, GOLD, AMBER) + dot(112, 64, 3.2, GOLD, AMBER) + dot(124, 58, 3.2, GOLD, AMBER) +
    larva(94, 112) + larva(134, 116) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(222, 22, 156, 136, '#fff7ed', ORANGE, 2, 10) +
    dot(270, 74, 13, ORANGE, '#c2410c') + dot(302, 74, 13, ORANGE, '#c2410c') +
    crab(332, 118, 0.55) +
    lab(100, 198, 'biển: nhỏ', 'sea: tiny', BLUE) +
    lab(300, 198, 'đồng: ít, to', 'field: big eggs', BROWN),
    240
  );

  var figApronCare = card(
    rect(20, 22, 360, 136, SKY, SURF, 2, 10) +
    apron(152, 92, 'eggs', 1.25) +
    go(226, 74, 286, 74, SURF, 4) +
    go(226, 108, 286, 108, SURF, 4) +
    lab(100, 198, 'ôm dưới yếm', 'under apron', BROWN) +
    lab(300, 198, 'chân lùa nước', 'legs wave water', BLUE),
    240
  );

  /* ---------- Chain 2 (BEFORE c2): dry-season burrow & slow dispersal ---------- */
  var figBurrow = card(
    rect(22, 22, 156, 136, '#fef3c7', BANK, 2, 10) +
    rect(22, 70, 156, 88, BANK, BROWN, 1.8) +
    '<path d="M62,70 L108,136 L142,136 L94,70 Z" fill="#451a03"/>' +
    crab(118, 124, 0.45) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(222, 22, 156, 136, '#f0fdf4', GREEN, 2, 10) +
    rect(236, 78, 52, 54, SKY, SLATE, 1.5, 4) + crab(262, 106, 0.4) +
    rect(312, 78, 52, 54, '#f8fafc', SLATE, 1.5, 4) +
    lab(100, 198, 'hang bờ đất', 'bank burrow', BROWN) +
    lab(300, 198, 'khó lan xa', 'slow spread', RED),
    240
  );

  var figSurvive = card(
    rect(20, 22, 360, 136, '#f8fafc', SLATE, 2, 10) +
    dot(82, 90, 14, ORANGE, '#c2410c') +
    go(110, 90, 160, 90, GREEN, 5) +
    crab(200, 90, 0.65) +
    go(242, 90, 290, 90, BLUE, 5) +
    crab(328, 90, 0.85) +
    lab(100, 198, 'số sinh ra', 'young born', ORANGE) +
    lab(300, 198, 'sống tới lớn', 'reach adult', GREEN),
    240
  );

  /* ---------- Chain 3 (AFTER c2): real measured numbers ---------- */
  var figRealNum = card(
    lab(200, 26, 'Số đo ngoài tự nhiên', 'Measured in nature', BLUE) +
    rect(12, 62, 376, 58, '#fff7ed', ORANGE, 1.8, 8) +
    lab(200, 88, '224–618 trứng; 15–21 ngày', '224–618 eggs; 15–21 days', BROWN) +
    rect(12, 130, 376, 58, '#f0fdf4', GREEN, 1.8, 8) +
    lab(200, 156, '18–25 ngày; hang ~70 cm', '18–25 days; ~70 cm', GREEN),
    206
  );

  /* ---------- Summary diagram ---------- */
  var figSummary = card(
    apron(100, 68, 'young', 0.95) +
    path('M200,20 V118', '#cbd5e1', 2) +
    rect(236, 48, 136, 62, BANK, BROWN, 1.8, 6) +
    '<path d="M266,48 L302,98 L330,98 L292,48 Z" fill="#451a03"/>' +
    crab(310, 88, 0.36) +
    path('M20,136 H380', '#cbd5e1', 2) +
    path('M200,144 V264', '#cbd5e1', 2) +
    lab(100, 174, 'trứng to, ít', 'few big eggs', ORANGE) +
    lab(300, 174, 'mẹ ôm, quạt', 'mother guards', BLUE) +
    lab(100, 232, 'hang bờ đất', 'bank burrows', BROWN) +
    lab(300, 232, 'sống tới lớn', 'reach adult', GREEN),
    274
  );

  /* ---------- Question figures (neutral, no answers leaked) ---------- */
  var figC1 = card(
    rect(22, 26, 156, 130, SKY, SLATE, 2, 10) +
    rect(64, 48, 72, 90, '#ffffff', BLUE, 2, 8) +
    rect(66, 74, 68, 62, '#e0f2fe', null, 0) +
    dot(92, 118, 4.5, ORANGE) + dot(102, 116, 4.5, ORANGE) + dot(110, 120, 4.5, ORANGE) +
    go(188, 90, 224, 90, RED, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'gỡ khỏi yếm: sao hỏng?', 'off apron: why spoil?', RED),
    244
  );

  var figC2 = card(
    rect(22, 26, 156, 130, '#fef3c7', BANK, 2, 10) +
    rect(22, 84, 156, 72, BANK, BROWN, 1.8) +
    dot(76, 118, 9, '#451a03', BROWN) + dot(126, 122, 9, '#451a03', BROWN) +
    go(188, 90, 224, 90, AMBER, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'sửa bờ mùa khô: chọn cách?', 'dry bank work: best way?', BROWN),
    244
  );

  var figP1 = card(
    rect(16, 26, 124, 130, SKY, BLUE, 2, 10) +
    same(78, 56, 'X', BLUE, 24) +
    dot(54, 92, 3, GOLD) + dot(66, 90, 3, GOLD) + dot(78, 94, 3, GOLD) + dot(90, 90, 3, GOLD) + dot(102, 94, 3, GOLD) +
    crab(64, 132, 0.34) + crab(92, 132, 0.34) +
    rect(150, 26, 124, 130, '#fff7ed', ORANGE, 2, 10) +
    same(212, 56, 'Y', BROWN, 24) +
    dot(198, 92, 7, ORANGE) + dot(224, 92, 7, ORANGE) +
    crab(198, 132, 0.34) + crab(226, 132, 0.34) +
    rect(284, 26, 100, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(334, 104, '?', RED, 36) +
    lab(200, 198, 'quần thể X và Y đổi sao?', 'how do X and Y change?', BLUE),
    244
  );

  var figP2 = card(
    rect(22, 26, 156, 130, '#fff7ed', SLATE, 2, 10) +
    apron(100, 90, 'young', 1.1) +
    go(188, 90, 224, 90, RED, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'bạn Lâm nhầm ở đâu?', 'where is Lam wrong?', RED),
    244
  );

  var figP3 = card(
    rect(22, 26, 156, 130, SKY, SURF, 2, 10) +
    go(42, 86, 158, 86, SURF, 5) +
    larva(74, 62) + larva(118, 114) +
    go(188, 90, 224, 90, AMBER, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'ấu trùng ở mương ruộng?', 'larvae in field drain?', BLUE),
    244
  );

  var figP4 = card(
    rect(12, 18, 182, 62, '#fff7ed', ORANGE, 2, 10, ' class="p4-tile"') +
    lab(103, 44, '20 g × 24/g', '20 g × 24/g', BROWN) +
    rect(206, 18, 182, 62, SKY, SURF, 2, 10, ' class="p4-tile"') +
    lab(297, 44, 'nở 3/4 trứng', '3/4 eggs hatch', BLUE) +
    rect(12, 94, 182, 62, '#f0fdf4', GREEN, 2, 10, ' class="p4-tile"') +
    lab(103, 120, '40 → 1 lớn', '1 in 40 grows', GREEN) +
    rect(206, 94, 182, 62, '#fef2f2', RED, 2, 10, ' class="p4-tile"') +
    lab(297, 120, 'lớn: ? con', 'adults: ? crabs', RED) +
    lab(200, 196, 'Mấy con tới tuổi đẻ: ?', 'How many reach breeding: ?', RED),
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
    lab(200, 26, 'Bốn thửa ruộng (giả sử)', 'Four rice fields (assumed)', BLUE) +

    rect(4, 62, 74, 50, SKY, SLATE, 2, 6) + lab(41, 82, 'Thửa', 'Field', INK) +
    rect(82, 62, 156, 50, SKY, SLATE, 2, 6) + lab(160, 82, 'Hang/10 m', 'Holes/10 m', INK) +
    rect(242, 62, 154, 50, SKY, SLATE, 2, 6) + lab(319, 82, 'Phun/vụ', 'Spray/crop', INK) +

    rect(4, 118, 74, 48, '#ffffff', SLATE, 2, 6, ' class="field-row"') + same(41, 149, 'A', INK, 22) +
    rect(82, 118, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 149, '14', INK, 22) +
    rect(242, 118, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 149, '5', INK, 22) +

    rect(4, 172, 74, 48, '#ffffff', SLATE, 2, 6, ' class="field-row"') + same(41, 203, 'B', INK, 22) +
    rect(82, 172, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 203, '12', INK, 22) +
    rect(242, 172, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 203, '1', INK, 22) +

    rect(4, 226, 74, 48, '#ffffff', SLATE, 2, 6, ' class="field-row"') + same(41, 257, 'C', INK, 22) +
    rect(82, 226, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 257, '3', INK, 22) +
    rect(242, 226, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 257, '0', INK, 22) +

    rect(4, 280, 74, 48, '#ffffff', SLATE, 2, 6, ' class="field-row"') + same(41, 311, 'D', INK, 22) +
    rect(82, 280, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 311, '2', INK, 22) +
    rect(242, 280, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 311, '4', INK, 22) +

    lab(200, 360, 'Thửa nào hợp thả cua?', 'Which field fits both?', RED),
    400
  );

  var figA1 = card(
    rect(16, 26, 114, 130, '#f0fdf4', GREEN, 2, 10) +
    path('M36,136 Q46,98 58,136 M66,136 Q76,94 88,136 M94,136 Q104,102 114,136', GREEN, 3) +
    crab(72, 120, 0.4) +
    rect(142, 26, 114, 130, '#fefce8', AMBER, 2, 10) +
    rect(142, 112, 114, 44, '#e5e7eb', SLATE, 1.5) +
    rect(268, 26, 116, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(326, 104, '?', RED, 36) +
    lab(200, 198, 'cỏ rơm vs bờ trơn?', 'grassy vs bare bank?', GREEN),
    244
  );

  var figA2 = card(
    rect(22, 26, 156, 130, SKY, SLATE, 2, 10) +
    rect(22, 92, 74, 64, BANK, BROWN, 1.8) +
    rect(104, 92, 74, 64, '#cbd5e1', LINE, 1.8) +
    go(188, 90, 224, 90, SURF, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'đếm thế nào công bằng?', 'how to count fairly?', BLUE),
    244
  );

  var figA3 = card(
    rect(22, 26, 156, 130, '#fff7ed', ORANGE, 2, 10) +
    apron(100, 90, 'eggs', 1.1) +
    go(188, 90, 224, 90, GREEN, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'con nói gì với em?', 'what do you tell them?', BLUE),
    244
  );

  var altTwoWays = q('Bên trái là nhiều trứng cua biển nhỏ xíu nở ra ấu trùng có gai trôi nổi; bên phải là vài trứng cua đồng to màu cam nở ra cua tí hon.',
    'Left shows many tiny sea-crab eggs hatching into spiky drifting larvae; right shows fewer large orange rice-field crab eggs hatching into tiny crabs.');
  var altApronCare = q('Mặt dưới cua đồng cái có yếm to tròn ôm chùm trứng cam, mũi tên chỉ dòng nước được quạt qua cung cấp oxygen.',
    'Underside of a female rice-field crab with a wide round apron holding orange eggs and arrows showing water fanned across for oxygen.');
  var altBurrow = q('Bên trái cua đồng nằm trong hang sâu dưới bờ đất mùa khô; bên phải hai thửa ruộng tách biệt cho thấy cua con khó lan sang thửa trống.',
    'Left shows a crab inside a deep dry-season earthen burrow; right shows two separate fields illustrating slow spread to an empty field.');
  var altSurvive = q('Sơ đồ từ trứng qua cua con tới cua trưởng thành: số lượng quần thể phụ thuộc cả số sinh ra và số sống tới lớn.',
    'Diagram from egg to young crab to adult: population size depends on both births and survival to adulthood.');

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
    id: 'b8-paddy-crab',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng sinh học lớp 8. Cua biển đẻ tới cả triệu trứng, cua đồng chỉ mấy trăm. Sao sau mùa mưa ruộng vẫn còn cua?',
      'Grade 8 biology extension. Sea crabs lay up to millions of eggs while rice-field crabs lay a few hundred. Why do fields still have crabs?'),
    terms: [
      q('quần thể', 'population'),
      q('kích thước quần thể', 'population size'),
      q('sinh sản', 'reproduction'),
      q('tử vong', 'mortality'),
      q('môi trường sống', 'habitat'),
      q('ấu trùng', 'larva'),
      q('thích nghi', 'adaptation'),
      q('chất dự trữ', 'stored nourishment'),
      q('yếm cua', 'crab apron')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Góc Chia Sẻ Miền Tây', verified: '2026-12-31', title: q('Cua đồng mẹ mang con dưới yếm trông thế nào?', 'A rice-field crab mother carrying her young (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=s7mi6qfcVuU' },
      { kind: 'video', lang: 'en', source: 'Astro Aquaculture', verified: '2026-12-31', title: q('Vòng đời cua biển: từ ấu trùng trôi nổi tới cua (tiếng Anh)', 'Life cycle of the mud crab'), url: 'https://www.youtube.com/watch?v=EkFe4CX1HZM' }
    ],
    steps: {
      hook: {
        scenario: q('Sau mưa đầu mùa, lật một con cua đồng mẹ lên sẽ thấy dưới tấm yếm to tròn lúc nhúc hàng trăm con cua tí hon, đủ càng đủ chân. Cua biển thì không bao giờ thấy cảnh này.',
          'After early rains, flipping a rice-field crab mother reveals hundreds of tiny complete crabs under her wide round apron. Sea crabs never do this.'),
        prompt: q('Cua đồng đẻ ít trứng hơn cua biển hàng nghìn lần. Theo con, vì sao ruộng lúa vẫn giữ được đàn cua?',
          'Rice-field crabs lay thousands of times fewer eggs than sea crabs. Why do rice fields still keep their crabs?'),
        figure: { svg: figHook, alt: q('Bên trái là mặt dưới cua đồng mẹ có yếm to tròn ôm cua con tí hon; bên phải là ấu trùng cua biển có gai trôi trong nước.',
          'Left shows a rice-field crab mother’s wide apron holding tiny crabs; right shows spiky sea-crab larvae drifting in water.') },
        options: [
          { text: q('Cua đồng mẹ đi nhặt thêm cua con từ ruộng khác về nuôi dưới yếm', 'Rice-field crab mothers collect extra young from other fields under their apron') },
          { text: q('Trứng to giàu chất dự trữ, nở ra cua con được mẹ ôm nên dễ sống hơn', 'Large yolk-rich eggs hatch into guarded young crabs with much higher survival') },
          { text: q('Nước ruộng không hề có con vật nào ăn thịt cua con nên con nào cũng lớn', 'Rice-field water has zero predators so every single young crab grows up') }
        ],
        answer: 1,
        reveal: q('Cua biển đẻ cực nhiều trứng nhỏ, nở ra **ấu trùng** trôi nổi và phần lớn bị ăn hay trôi mất. Cua đồng đẻ ít nhưng trứng to giàu **chất dự trữ**, nở ra đã là cua tí hon và được mẹ ôm dưới yếm nên tỉ lệ sống cao hơn nhiều.',
          'Sea crabs release vast numbers of tiny eggs whose drifting **larvae** mostly perish. Rice-field crabs lay fewer, large **yolk-rich** eggs that hatch as tiny crabs sheltered under the mother, giving far higher survival.')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều là thửa ruộng mẫu giả sử. Con chọn ca, đoán trước rồi mới thấy kết quả. Mỗi ca chỉ tính lần đoán đầu.',
          'All cases in Game 1 use an assumed sample field. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'b8-paddy-crab/lab',
        tasks: [
          { id: 'b8me-t1', auto: true, text: q('Mở Năm sau cua đông hơn hay thưa hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Next year: more crabs or fewer? Get 4 cases right on the first guess.') },
          { id: 'b8me-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8me-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những việc nào làm cua năm sau đông hơn, thưa hơn hay vẫn thế?', 'Answer for yourself, then tick: in Game 1, which changes made crabs more numerous, scarcer, or the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Hai cách sinh con hợp với hai môi trường sống', 'Two breeding styles fit two habitats'),
            items: [
              { svg: figTwoWays, alt: altTwoWays,
                text: q('Cua biển đẻ nhiều trứng nhỏ, ấu trùng trôi nổi; cua đồng ít trứng to vì cùng lượng chất dự trữ.', 'Sea crabs lay many tiny eggs with drifting larvae; field crabs lay fewer large eggs from the same reserves.') },
              { svg: figApronCare, alt: altApronCare,
                text: q('Cua mẹ ôm trứng dưới yếm, các chân nhỏ trong yếm cử động suốt ngày; lúc này mẹ ăn rất ít.', 'The mother holds eggs under her apron; small legs inside it keep moving all day, and she eats little.') }
            ]
          },
          {
            type: 'check',
            question: mc('b8me-c1', 'explain',
              q('Giả sử người nuôi gỡ chùm trứng khỏi yếm cua mẹ, đặt trong hũ nước đứng yên cho “an toàn” thì gần hết trứng hỏng; trứng còn dưới yếm mẹ lại nở. Vì sao?',
                'Suppose a keeper removes eggs from a mother’s apron into a still jar for “safety” and most spoil, while eggs left under the mother hatch. Why?'),
              [
                [q('Trứng cua đồng phải có tiếng đập càng của mẹ mới chịu tách vỏ nở ra', 'Rice-field crab eggs need the mother’s claw tapping to break open'),
                  q('Phôi trong trứng cần khí gì hoà tan trong nước để hô hấp và phát triển?', 'What dissolved gas in moving water do developing embryos need to breathe?')],
                [q('Vỏ hũ thuỷ tinh chặn hết ánh sáng mặt trời nên trứng không quang hợp được', 'Glass jar walls block sunlight so the eggs cannot photosynthesise'),
                  q('Trứng cua là động vật hay thực vật — trứng có tự quang hợp không?', 'Are crab eggs animals or plants — do eggs carry out photosynthesis?')],
                [q('Nước đứng yên thiếu dòng chảy cấp oxygen và không có mẹ quạt sạch, bảo vệ', 'Still water lacks steady oxygen flow and the mother’s fanning care'),
                  q('Dưới yếm, cua mẹ liên tục quạt nước đưa oxygen và giữ trứng sạch; trong hũ đứng yên trứng thiếu oxygen nên hỏng.', 'Under the apron the mother fans oxygenated water and cleans the clutch; in still water embryos suffocate.'), true],
                [q('Nhựa tiết ra từ yếm cua mẹ là thức ăn duy nhất nuôi lớn phôi trong trứng', 'Glue from the mother’s apron is the only food feeding the embryos'),
                  q('Thức ăn nuôi phôi nằm sẵn trong trứng to (chất dự trữ) hay từ bên ngoài yếm?', 'Does embryo food come from yolk stored inside each large egg or from apron glue?')]
              ],
              q('Phôi trong trứng cần oxygen hoà tan liên tục. Cua mẹ ôm trứng dưới yếm luôn quạt nước đưa oxygen tới và giữ trứng sạch, điều mà hũ nước đứng yên không có.',
                'Developing embryos need steady dissolved oxygen. The mother fans fresh water across her clutch and keeps eggs clean, which a still jar cannot provide.'),
              { svg: figC1, alt: q('Chùm trứng cam đặt trong hũ nước đứng yên, chỉ mũi tên sang ô dấu hỏi vì sao gần hết trứng hỏng.', 'An orange egg cluster in a still jar points to a question mark box asking why most eggs spoil.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Đẻ ít trứng là loài kém?” Không. Đẻ ít trứng to và ôm con là cách thích nghi rất hợp với ruộng nước nông.', '“Are fewer eggs a weakness?” No. Fewer large eggs with apron care is an adaptation well suited to shallow fields.') },
          {
            type: 'chain',
            title: q('Hang mùa khô, đường lan chậm và kích thước quần thể', 'Dry-season burrows, slow spread, and population size'),
            items: [
              { svg: figBurrow, alt: altBurrow,
                text: q('Mùa khô cua chui hang bờ đất chờ nước; con không trôi xa nên thửa hết cua rất lâu có cua mới.', 'In dry seasons crabs hide in bank burrows; without drifting young, empty fields recover slowly.') },
              { svg: figSurvive, alt: altSurvive,
                text: q('Kích thước quần thể phụ thuộc số con sinh ra và số con sống tới tuổi sinh sản, không chỉ số trứng.', 'Population size depends on young born and how many survive to breed, not egg count alone.') }
            ]
          },
          {
            type: 'check',
            question: mc('b8me-c2', 'real-world',
              q('Giả sử xã sắp sửa bờ ruộng đúng mùa khô mà vẫn muốn năm sau còn cua đồng. Nên chọn cách nào?',
                'Suppose a village repairs field banks during the dry season yet wants rice-field crabs next year. Which plan fits best?'),
              [
                [q('Chừa lại vài đoạn bờ đất có hang để cua trú qua mùa khô', 'Leave several earthen bank stretches with burrows for dry shelter'),
                  q('Giữ lại các đoạn bờ đất có hang giúp cua mẹ sống qua mùa khô và sinh lứa mới khi mưa về.', 'Keeping earthen stretches with burrows lets crabs survive drought and breed when rains return.'), true],
                [q('Đào hết hang lên bắt toàn bộ cua đem cất trong thùng khô', 'Dig up every burrow and store all the crabs in a dry tub'),
                  q('Cua đồng cần hang ẩm mát trong mùa khô; nhốt trong thùng khô dễ khiến cua ra sao?', 'Crabs need damp cool burrows in dry months — what happens if kept in a dry tub?')],
                [q('Đổ bê tông kín hết mọi bờ rồi tới mùa mưa thả cua biển vào', 'Seal every bank in concrete, then release sea crabs in rainy season'),
                  q('Cua biển có sống và đẻ được trong nước ngọt ruộng lúa không?', 'Can sea crabs survive and breed in freshwater rice paddies?')],
                [q('Bơm nước mặn vào đầy mương ruộng để giữ ẩm suốt mùa khô', 'Pump seawater into field ditches to keep banks wet all dry season'),
                  q('Nước mặn ảnh hưởng thế nào tới cả lúa lẫn cua đồng nước ngọt?', 'How does salty seawater affect freshwater rice-field crabs and rice crops?')]
              ],
              q('Mùa khô cua đồng nằm trong hang sâu ở bờ đất để tránh khô. Chừa lại các đoạn bờ đất có hang giúp giữ đàn cua gốc vì cua từ ruộng khác rất khó lan tới.',
                'In dry weather crabs shelter in deep earthen bank burrows. Keeping stretches of earthen bank preserves the local stock, since crabs rarely disperse far.'),
              { svg: figC2, alt: q('Bờ đất mùa khô có hai miệng hang cua, chỉ mũi tên sang ô dấu hỏi nên chọn cách sửa bờ nào.', 'A dry earthen bank with two crab burrows points to a question mark box asking the best repair plan.') })
          },
          {
            type: 'chain',
            title: q('Những con số đo thật từ ruộng và biển', 'Real numbers measured in fields and sea'),
            items: [
              { svg: figRealNum, alt: q('Số đo thật: cua đồng TP.HCM mang 224–618 trứng, nở sau 15–21 ngày, cua con ở với mẹ 18–25 ngày, hang Thái Lan sâu ~70 cm.', 'Measured: HCMC crabs carry 224–618 eggs, hatch in 15–21 days, young stay 18–25 days, Thai burrows ~70 cm deep.'),
                text: q('Đo ở TP.HCM: mẹ mang 224–618 trứng, nở sau 15–21 ngày, con ở dưới yếm thêm 18–25 ngày.', 'Measured in HCMC: mothers carry 224–618 eggs, hatching in 15–21 days; young stay 18–25 more days.') },
              { svg: figBurrow, alt: altBurrow,
                text: q('Cua biển đẻ vài nghìn tới khoảng hai triệu trứng; một loài cua ruộng Thái Lan đào hang sâu ~70 cm.', 'Sea crabs lay thousands to ~2 million eggs; a Thai paddy crab digs dry burrows ~70 cm deep.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Số thật: cua đồng 224–618 trứng, nở 15–21 ngày, ở mẹ 18–25 ngày; hang sâu ~70 cm; cua biển tới ~2 triệu trứng.', 'Real: field crabs 224–618 eggs, 15–21 days hatch, 18–25 days with mum; burrows ~70 cm; sea crabs up to ~2 million.') },
          { type: 'callout', kind: 'model', text: q('Mọi tình huống, phép tính, bảng bốn thửa ruộng trong câu hỏi và trò 1 đều là giả sử để luyện tập.', 'All stories, calculations, four-field tables in exercises and Game 1 cases are assumed for practice.') },
          { type: 'callout', kind: 'warning', text: q('Cua kẹp đau, bờ mương trơn và có nước sâu; chỉ ra ruộng cùng người lớn, xem rồi thả lại, rửa tay bằng xà phòng.', 'Crabs pinch hard and ditch banks are slippery with deep water; go with an adult, look and release, wash hands with soap.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: trứng to ít, mẹ ôm quạt nước, bờ đất giữ hang, quần thể cần con sống tới lớn.', 'Summary diagram: few big eggs, mother fans and guards, earthen bank burrows, survival to adulthood.') },
        keyPoints: [
          { svg: figTwoWays, alt: altTwoWays, text: q('Cua đồng đẻ ít trứng to; cua biển đẻ nhiều trứng nhỏ.', 'Rice-field crabs lay fewer big eggs; sea crabs lay many tiny eggs.') },
          { svg: figApronCare, alt: altApronCare, text: q('Cua mẹ ôm trứng dưới yếm, quạt nước cấp oxygen và che chở.', 'Mothers hold eggs under the apron, fanning oxygen and shielding them.') },
          { svg: figBurrow, alt: altBurrow, text: q('Mùa khô cua trú hang bờ đất; con không trôi xa giữa ruộng.', 'Crabs shelter in bank burrows during drought; young spread slowly.') },
          { svg: figSurvive, alt: altSurvive, text: q('Quần thể phụ thuộc số sinh ra và số sống tới lúc đẻ.', 'Population size depends on births and survival to breeding age.') }
        ],
        links: [
          { lesson: 'b8-populations-communities', note: q('Bài Quần thể giúp hiểu kích thước quần thể phụ thuộc cả sinh sản lẫn tỉ lệ tử vong trước khi sinh sản.', 'Populations explains how population size depends on both reproduction and mortality before adulthood.') },
          { lesson: 'b8-ecological-factors', note: q('Bài Nhân tố sinh thái nối chuyện nước nông, mùa khô và hang bờ đất ẩm với sự sống còn của cua đồng.', 'Ecological factors links shallow water, dry seasons and damp bank burrows to crab survival.') }
        ]
      },
      practice: {
        questions: [
          mc('b8me-p1', 'connect',
            q('Nối bài Quần thể. Giả sử loài X đẻ 1 000 000 trứng và có 2 con lớn được; loài Y đẻ 400 trứng cũng có 2 con lớn được. Qua một thế hệ, hai quần thể đổi sao?',
              'Link to Populations. Suppose species X lays 1 000 000 eggs and 2 reach adulthood; species Y lays 400 eggs and 2 reach adulthood. After one generation, how do both populations compare?'),
            [
              [q('Loài X tăng gấp 2 500 lần loài Y vì đẻ nhiều trứng hơn hẳn', 'Species X grows 2 500 times faster because it lays far more eggs'),
                q('Những trứng hay ấu trùng chết sớm trước khi lớn có tính vào số cá thể trưởng thành thế hệ sau không?', 'Do eggs or larvae that die early count toward next generation’s breeding adults?')],
              [q('Loài Y biến mất ngay vì 400 trứng là quá ít để giữ quần thể', 'Species Y dies out immediately because 400 eggs are too few'),
                q('Đề bài cho biết loài Y có mấy con lớn tới tuổi trưởng thành?', 'How many young of species Y actually reach adulthood in the prompt?')],
              [q('Loài X giảm mạnh còn loài Y tăng vọt vì trứng loài Y to hơn', 'Species X crashes while Y booms simply because Y has larger eggs'),
                q('So sánh con số trưởng thành của X (2 con) và Y (2 con): bên nào nhiều hơn?', 'Compare the adult survivors of X (2) and Y (2) — is either one larger?')],
              [q('Hai quần thể giữ mức tương đương vì cùng có 2 con sống tới lớn', 'Both populations stay similar because each has 2 crabs reach adulthood'),
                q('Kích thước quần thể phụ thuộc số con sống tới lúc sinh sản; cả X và Y đều có 2 con trưởng thành.', 'Population size depends on survivors reaching breeding age; both X and Y produce 2 adults.'), true]
            ],
            q('Số trứng ban đầu chênh nhau rất lớn (1 000 000 so với 400), nhưng cả hai loài đều chỉ có 2 con sống tới tuổi trưởng thành nên kích thước hai quần thể thay đổi như nhau qua thế hệ này.',
              'Starting egg counts differ hugely (1 000 000 vs 400), yet both species have 2 offspring reach adulthood, so both populations change equally over that generation.'),
            { svg: figP1, alt: q('Khung loài X có nhiều trứng nhỏ và 2 cua lớn, khung loài Y có ít trứng to và 2 cua lớn, chỉ sang ô dấu hỏi.', 'Species X with many tiny eggs and 2 adults, species Y with fewer big eggs and 2 adults, pointing to a question mark box.') }),
          mc('b8me-p2', 'find-error',
            q('Bạn Lâm nói: “Cua đồng mẹ ôm con dưới yếm nên cua con nào cũng sống tới lớn.” Bạn Lâm nhầm ở đâu?',
              'Lam says: “Because rice-field crab mothers guard young under their apron, every young crab grows to adulthood.” Where is Lam wrong?'),
            [
              [q('Cua đồng mẹ không hề ôm con mà thả trứng trôi ngay xuống mương', 'Rice-field crab mothers never carry young and release eggs into ditches'),
                q('Cua đồng mẹ có ôm trứng và cua con dưới yếm một thời gian không?', 'Do rice-field crab mothers actually carry eggs and young under their apron for weeks?')],
              [q('Ôm con giúp tăng tỉ lệ sống lúc đầu, nhưng khi xuống bùn nhiều con vẫn chết', 'Apron care raises early survival, yet many still die after entering mud'),
                q('Cua mẹ chỉ che chở giai đoạn đầu; khi rời mẹ xuống ruộng, nhiều cua con vẫn bị ăn, gặp hạn hay thuốc.', 'Mother care only boosts early survival; once in the mud, predators, drought or sprays still kill many.'), true],
              [q('Cua con ở dưới yếm mẹ suốt cả đời nên không bao giờ lớn thêm được', 'Young crabs stay under the mother’s apron forever and never grow'),
                q('Sau vài tuần dưới yếm mẹ, cua con rời mẹ đi đâu để kiếm ăn và lớn lên?', 'After a few weeks under the apron, where do young crabs go to feed and grow?')],
              [q('Cua đồng mẹ chỉ ôm mỗi lứa đúng một con nên không có chuyện nhiều con', 'Rice-field crab mothers carry only one single crab per brood'),
                q('Một con cua đồng mẹ thường mang một con hay hàng trăm cua con dưới yếm?', 'Does a mother crab carry just one young or hundreds of tiny crabs?')]
            ],
            q('Ôm con dưới yếm chỉ tăng mạnh tỉ lệ sống ở giai đoạn đầu. Sau 18–25 ngày, cua con rời mẹ xuống bùn vẫn phải đối mặt với kẻ ăn thịt, thuốc trừ sâu và mùa khô nên không phải con nào cũng sống tới lớn.',
              'Apron care boosts early survival only. After 18–25 days, young crabs leave into the mud and still face predators, pesticides and drought, so not every crab reaches adulthood.'),
            { svg: figP2, alt: q('Mặt dưới cua mẹ ôm nhiều cua con dưới yếm, chỉ mũi tên sang ô dấu hỏi bạn Lâm nhầm ở đâu.', 'Underside of a mother crab holding young points to a question mark box asking where Lam is wrong.') }),
          mc('b8me-p3', 'what-if',
            q('Giả sử một con cua đồng đẻ rất nhiều trứng nhỏ như cua biển, nở ra ấu trùng phải trôi nổi nhiều ngày. Ở ruộng có mương tháo nước, lứa ấy dễ ra sao?',
              'Suppose a rice-field crab laid vast tiny eggs like a sea crab, hatching larvae that must drift for days. In a field with drainage ditches, what likely happens?'),
            [
              [q('Phần lớn bị cuốn trôi, số còn lại chết cạn khi ruộng tháo nước', 'Most are washed away, and the rest dry out when the field is drained'),
                q('Nước ruộng nông, hay tháo cạn theo mương nên ấu trùng trôi nổi nhiều ngày rất khó sống sót.', 'Shallow paddy water drains through ditches and dries up, so drifting larvae are washed away or stranded.'), true],
              [q('Cả ruộng đầy cua gấp nghìn lần ngay trong tuần đầu tiên sau khi nở', 'The field fills with a thousand times more crabs in the first week'),
                q('Ấu trùng nhỏ xíu trôi theo dòng mương xả nước có ở lại yên trong thửa ruộng không?', 'Will tiny drifting larvae stay put inside a field when drainage ditches pull water out?')],
              [q('Ấu trùng lớn nhanh hơn vì nước ruộng nông nên ấm hơn nước biển', 'The larvae grow faster because shallow field water is warmer than the sea'),
                q('Nước ấm có thể giúp lớn nhanh. Nhưng khi mương được tháo, con vật đang trôi sẽ đi đâu?', 'Warm water may speed growth. But where does a drifting animal go when the ditch is drained?')],
              [q('Cua mẹ sẽ gom hết ấu trùng trôi trong ruộng về lại dưới yếm để che chở', 'The mother gathers all the drifting larvae back under her apron'),
                q('Hàng vạn con nhỏ xíu trôi tản khắp ruộng. Có loài cua nào đi gom lại được không?', 'Tens of thousands of tiny animals drift apart. Could any crab collect them again?')]
            ],
            q('Ruộng lúa nước nông, thường tháo nước qua mương và dễ cạn. Ấu trùng cần trôi nổi nhiều ngày sẽ bị cuốn trôi mất hoặc chết khô, nên kiểu đẻ trứng nhỏ của cua biển không hợp với ruộng.',
              'Rice paddies are shallow, drained through ditches, and often dry out. Drifting larvae would wash away or strand, showing why tiny sea-crab eggs fail in fields.'),
            { svg: figP3, alt: q('Dòng nước mương chảy kéo theo hai ấu trùng có gai, chỉ sang ô dấu hỏi lứa ấy dễ ra sao.', 'Flowing ditch water carrying two spiky larvae points to a question mark box asking what happens to the brood.') }),
          {
            id: 'b8me-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử cua mẹ nặng 20 g, mỗi gam mang 24 trứng. Có 3/4 số trứng nở thành cua con rời mẹ. Cứ 40 cua con thì 1 con sống tới lúc đẻ. Lứa này có mấy con?',
              'Suppose a mother crab weighs 20 g with 24 eggs per g. Exactly 3/4 of the eggs hatch and leave the mother. Then 1 in 40 young survives to breed. How many crabs reach breeding?'),
            figure: { svg: figP4, alt: q('Bốn ô số giả sử: 20 g nhân 24 trứng mỗi g, nở 3/4 số trứng, 40 con còn 1 con lớn, hỏi số con tới tuổi đẻ.', 'Four assumed tiles: 20 g times 24 eggs per g, 3/4 hatch, 1 in 40 reaches adulthood, asking how many crabs.') },
            answer: 9, tolerance: 0, unit: q('con', 'crabs'),
            commonErrors: [
              { value: 12, feedback: q('Con đã lấy cả 480 trứng chia cho 40 rồi. Có phải toàn bộ trứng đều nở hết không, hay chỉ 3/4?', 'You divided all 480 eggs by 40. Did every egg hatch, or only 3/4 of them?') },
              { value: 3, feedback: q('3 con ứng với 1/4 số trứng không nở. Đề bài nói mấy phần trứng nở thành cua con?', '3 crabs matches the unhatched 1/4. What fraction of eggs actually hatched in the prompt?') },
              { value: 360, feedback: q('360 mới là số cua con rời mẹ. Cứ 40 cua con mới có 1 con sống tới lúc đẻ nhé?', '360 is just the young crabs leaving the mother. Remember only 1 in 40 survives to breed?') }
            ],
            wrongFeedback: q('Con tính lần lượt: tổng số trứng (20 × 24), số cua con nở (nhân 3/4), rồi chia cho 40 nhé?', 'Work step by step: total eggs (20 × 24), hatched young (times 3/4), then divide by 40?'),
            hint: q('Tìm tổng số trứng từ khối lượng mẹ, lấy ba phần tư số đó rồi chia cho 40.', 'Find total eggs from mother mass, take three-quarters of that, then divide by 40.'),
            explain: q('Tổng số trứng là 20 × 24 = 480 trứng. Số cua con rời mẹ là 480 × 3/4 = 360 con. Số con sống tới tuổi sinh sản là 360 : 40 = 9 con.',
              'Total eggs are 20 × 24 = 480. Young leaving the mother are 480 × 3/4 = 360. Crabs surviving to breed are 360 ÷ 40 = 9 crabs.')
          },
          {
            id: 'b8me-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng nối tiếp nhau trong vòng đời của một lứa cua đồng.',
              'Put these five stages of a rice-field crab brood in order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty boxes numbered 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Trứng cam dính thành chùm dưới yếm mẹ', 'Orange eggs cling under the mother’s apron') },
              { text: q('Trong trứng hiện hai chấm mắt đen nhỏ', 'Two tiny black eye dots appear in each egg') },
              { text: q('Cua tí hon chui khỏi vỏ trứng, bám dưới yếm', 'Tiny crabs hatch and cling under the apron') },
              { text: q('Cua con rời mẹ bò xuống lớp bùn', 'Young crabs leave the mother into the mud') },
              { text: q('Cua con lớn lên thành cua cái mang lứa mới', 'A young crab grows into a mother with new eggs') }
            ],
            wrongFeedback: q('Con kiểm từng cặp chặng liền nhau: mắt con hiện trước khi nở, rồi cua con bám dưới yếm trước khi xuống bùn chứ?', 'Check neighbouring pairs: do eyes show before hatching, and do young cling under the apron before entering mud?'),
            hint: q('Bắt đầu từ lúc trứng cam vừa dính dưới yếm mẹ và khép vòng khi cua con lớn thành cua cái mang lứa mới.', 'Start when orange eggs cling under the apron and close the cycle when a young crab grows into a mother.'),
            explain: q('Vòng đời đi từ trứng cam dưới yếm, hiện chấm mắt đen, nở ra cua tí hon bám yếm, rời mẹ xuống bùn rồi lớn thành cua cái mang lứa mới.',
              'The cycle runs from orange eggs under the apron, black eye dots forming, tiny crabs hatching under the apron, leaving into mud, and growing into a new mother.')
          },
          mc('b8me-p6', 'real-world',
            q('Bảng giả sử ghi bốn thửa ruộng theo số hang trên 10 m bờ và số lần phun thuốc mỗi vụ. Cần từ 10 hang trên 10 m bờ và phun tối đa 1 lần mỗi vụ, chọn thửa nào?',
              'This assumed table shows four fields by burrows per 10 m bank and sprays per crop. Needing at least 10 burrows per 10 m and at most 1 spray per crop, which fits?'),
            [
              [q('Thửa A vì có 14 hang trên 10 m bờ, nhiều hang nhất trong bốn thửa', 'Field A because 14 burrows per 10 m bank is the highest count here'),
                q('Thửa A có 14 hang đạt mốc, nhưng phun 5 lần mỗi vụ có không quá 1 lần không?', 'Field A meets 14 burrows, yet are 5 sprays per crop at most 1 spray?')],
              [q('Thửa B vì có 12 hang trên 10 m bờ và chỉ phun 1 lần mỗi vụ', 'Field B with 12 burrows per 10 m bank and only 1 spray per crop'),
                q('Thửa B có 12 hang (≥ 10) và phun 1 lần (≤ 1), đạt trọn cả hai điều kiện thả cua.', 'Field B has 12 burrows (≥ 10) and 1 spray (≤ 1), satisfying both rules.'), true],
              [q('Thửa C vì phun 0 lần thuốc trừ sâu suốt cả vụ lúa', 'Field C because it uses 0 pesticide sprays during the whole crop'),
                q('Thửa C không phun thuốc rất tốt (0 lần), nhưng 3 hang trên 10 m bờ có đạt ít nhất 10 hang không?', 'Field C has 0 sprays, yet do 3 burrows per 10 m meet the 10-burrow minimum?')],
              [q('Thửa D vì có 2 hang và phun 4 lần nên nước ruộng ít cỏ rậm hơn', 'Field D with 2 burrows and 4 sprays so the water has fewer weeds'),
                q('Con so cả hai số của thửa D (2 hang và 4 lần phun) với mốc ≥ 10 hang và ≤ 1 lần nhé?', 'Check both numbers for Field D (2 burrows and 4 sprays) against ≥ 10 and ≤ 1?')]
            ],
            q('Thửa B đạt cả hai điều kiện: 12 hang trên 10 m bờ (≥ 10) và phun 1 lần mỗi vụ (≤ 1). Thửa A phun quá dày (5 lần), thửa C quá ít hang (3 hang), còn thửa D trượt cả hai.',
              'Field B meets both rules: 12 burrows per 10 m (≥ 10) and 1 spray per crop (≤ 1). Field A sprays too often (5), Field C lacks burrows (3), and Field D misses both.'),
            { svg: figP6, alt: q('Bảng giả sử bốn thửa ruộng: A 14 hang 5 lần phun; B 12 và 1; C 3 và 0; D 2 và 4; hỏi thửa nào hợp.', 'Assumed table of four fields: A 14 burrows 5 sprays; B 12 and 1; C 3 and 0; D 2 and 4; asks which fits.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế về bờ ruộng có cỏ rơm, cách đếm cua giữa hai loại bờ và khuyên em nhỏ khi bắt gặp cua mẹ. Mọi tình huống đều là giả sử.',
          'Three real-world cases on grassy vs bare banks, fair counting across bank types, and talking to a younger sibling about a mother crab. All scenarios are assumed.'),
        questions: [
          mc('b8me-a1', 'real-world',
            q('Giả sử hai thửa cạnh nhau có số cua mẹ ôm con như nhau. Một tháng sau thửa còn cỏ và rơm ven bờ nhiều cua con, thửa dọn trơn sạch rất ít. Nghi gì trước và kiểm sao?',
              'Suppose two neighbouring fields start with equal mother crabs. A month later the grassy, straw-lined bank has many young crabs while the bare bank has few. What should you suspect and check?'),
            [
              [q('Nghi cua mẹ ở thửa nhiều cỏ đẻ nhiều trứng hơn, kiểm bằng cách cân cỏ', 'Suspect mothers in the grassy field laid more eggs; check by weighing the grass'),
                q('Lúc đầu hai thửa có số cua mẹ ôm con thế nào? Cân cỏ có cho biết số trứng không?', 'How did the two fields compare at the start? Does weighing grass tell you egg numbers?')],
              [q('Nghi bờ trơn làm cua mẹ không đẻ được, kiểm bằng cách đo chiều dài bờ', 'Suspect bare banks stop egg-laying; check by measuring bank length'),
                q('Đề bài nói lúc đầu hai thửa đã có số cua mẹ ôm con như nhau rồi nhé?', 'Remember both fields already started with equal numbers of egg-carrying mothers?')],
              [q('Nghi cỏ rơm giúp cua con trốn kẻ ăn thịt; kiểm số chim, cá ven bờ', 'Suspect grass shelters young from predators; check birds and fish'),
                q('Lớp cỏ rơm tạo chỗ ẩn nấp cho cua non khỏi cò, cá, ếch; quan sát kẻ săn mồi và số chỗ trú sẽ kiểm được.', 'Grass and straw hide tiny crabs from birds, fish and frogs; observing predators and hiding spots tests this.'), true],
              [q('Nghi nước ở thửa bờ trơn mặn như nước biển, kiểm bằng cách đếm lại cua mẹ', 'Suspect the bare field has water as salty as the sea; check by recounting mothers'),
                q('Hai thửa cạnh nhau dùng chung nguồn nước. Muốn biết nước mặn thì đếm cua có giúp gì không?', 'Neighbouring fields share water. Would counting crabs tell you whether water is salty?')]
            ],
            q('Lúc đầu hai thửa có số cua mẹ như nhau, nên chênh lệch sau một tháng gợi ý cua con ở bờ trơn dễ bị chim, cá, ếch ăn thịt hơn vì thiếu chỗ trốn. Cần kiểm mật độ kẻ ăn thịt và chỗ ẩn nấp ven bờ.',
              'Both fields started with equal mothers, so the gap after a month points to higher predation on the bare bank lacking cover. Checking predators and hiding spots tests that hypothesis.'),
            { svg: figA1, alt: q('Bên trái là bờ ruộng có cỏ rơm và cua con, bên phải là bờ dọn trơn trống trải, chỉ sang ô dấu hỏi.', 'Left shows a grassy bank with a young crab, right shows a bare cleared bank, pointing to a question mark box.') }),
          mc('b8me-a2', 'real-world',
            q('Giả sử con muốn biết bờ đất hay bờ bê tông có nhiều cua hơn. Cùng người lớn đếm thế nào cho công bằng?',
              'Suppose you want to know whether earthen banks or concrete banks hold more crabs. How should you and an adult count fairly?'),
            [
              [q('Đếm đoạn bờ đất dài 50 m buổi sáng, đếm đoạn bờ bê tông 10 m buổi trưa', 'Count 50 m of earthen bank at dawn and 10 m of concrete bank at noon'),
                q('Khác cả chiều dài lẫn giờ đếm thì làm sao biết chênh lệch do loại bờ gây ra?', 'If both length and time of day differ, how can you tell bank type caused the difference?')],
              [q('Chỉ đứng xa nhìn một lần duy nhất rồi ước chừng bên nào đông cua hơn', 'Stand far away once and guess by eye which bank looks fuller'),
                q('Đứng xa nhìn một lần có dễ bỏ sót cua trốn trong hang hay đổi theo thời tiết không?', 'Can one distant glance miss hidden crabs or daily weather changes?')],
              [q('Rải mồi thơm bên bờ đất cho cua bò ra hết, còn bờ bê tông thì không rải', 'Scatter bait along the earthen bank only and leave the concrete bank bare'),
                q('Chỉ rải mồi một bên có làm phép so sánh bị thiên vị hẳn về bên có mồi không?', 'Putting bait on only one bank unfairly pulls crabs out there — is that fair?')],
              [q('Đếm cùng chiều dài bờ, cùng giờ và độ sâu nhiều ngày; khác loại bờ', 'Count equal bank length, same hour and water depth; vary bank type'),
                q('Giữ giống chiều dài, giờ, độ sâu nước và lặp lại nhiều ngày, chỉ đổi bờ đất hay bê tông mới công bằng.', 'Matching length, hour, water depth and repeating across days while varying only bank type makes a fair test.'), true]
            ],
            q('Muốn so sánh công bằng, cần giữ giống nhau chiều dài đoạn bờ, khung giờ, độ sâu nước và đếm lặp lại nhiều ngày cùng người lớn; chỉ khác nhau ở loại bờ (đất hay bê tông).',
              'For a fair comparison, keep bank length, time of day and water depth identical and repeat counts across several days with an adult; vary only bank type.'),
            { svg: figA2, alt: q('Bờ đất màu nâu bên trái và bờ bê tông màu xám bên phải, chỉ sang ô dấu hỏi cách đếm công bằng.', 'A brown earthen bank on left and grey concrete bank on right point to a question mark box asking for a fair count.') }),
          {
            id: 'b8me-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ bắt được con cua có chùm hạt cam dưới bụng, đòi đem về. Con nói gì với em?',
              'A younger sibling catches a crab with an orange cluster under its belly and wants to take it home. What do you say?'),
            figure: { svg: figA3, alt: q('Mặt dưới cua mẹ có chùm trứng cam dưới yếm, chỉ mũi tên sang ô dấu hỏi con nói gì với em nhỏ.', 'Underside of a mother crab with orange eggs under her apron points to a question mark box asking what to say.') },
            points: [
              q('Chỉ cho em đó là cua mẹ đang ôm cả trăm trứng sắp nở cua con.', 'Explain it is a mother crab carrying hundreds of eggs.'),
              q('Khuyên thả nhẹ lại ruộng vì giữ cua mẹ giúp năm sau ruộng còn cua.', 'Suggest gently releasing her so next year’s field keeps crabs.'),
              q('Nhắc cẩn thận càng kẹp và rửa tay xà phòng sau khi thả.', 'Remind to watch the claws and wash hands with soap after.')
            ],
            model: q('Đừng đem về em ơi, chùm hạt cam dưới yếm là cả trăm trứng cua đấy! Cua đồng đẻ ít hơn cua biển nhiều, thả nhẹ cua mẹ lại chỗ nước nông thì sang năm ruộng mới còn cua con. Giữ cẩn thận khỏi bị kẹp rồi tụi mình rửa tay xà phòng nhé.',
              'Let’s not take her home — that orange cluster holds hundreds of baby crab eggs! Rice-field crabs lay far fewer eggs than sea crabs, so putting her back gently keeps crabs in the field next year. Watch the claws and let’s wash our hands with soap.'),
            explain: q('Câu trả lời tốt giải thích chùm hạt cam là trứng cua mẹ, khuyên thả nhẹ lại ruộng để giữ đàn cua năm sau, và nhắc tránh kẹp cùng rửa tay sạch.',
              'A good reply explains the orange cluster is eggs, suggests releasing the mother gently to preserve next year’s crabs, and reminds about claws and handwashing.')
          }
        ],
        mission: q('Thử ở nhà (không bắt cua): lấy 40 hạt đậu làm trứng cua đồng và một nắm to gạo làm trứng cua biển; rải lên tờ giấy vẽ mương nước, nhắm mắt nhấc bỏ theo luật tự đặt cho “bị ăn” và “trôi mất”; đếm số còn lại hai bên và viết 2 câu.',
          'Try at home (no catching crabs): use 40 beans as rice-field crab eggs and a big handful of rice as sea-crab eggs; spread them on paper drawn with a ditch, close your eyes and remove pieces by your own rules for “eaten” and “washed away”; count both sides left and write 2 sentences.')
      },
      review: {
        cards: [
          { id: 'b8me-r1', front: q('Cách sinh con của cua đồng khác cua biển ở điểm nào chính?', 'What is the main breeding difference between rice-field crabs and sea crabs?'),
            back: q('Cua biển đẻ cực nhiều trứng nhỏ nở ấu trùng trôi nổi; cua đồng đẻ ít trứng to giàu chất dự trữ, nở ra cua tí hon được mẹ ôm dưới yếm.', 'Sea crabs lay huge numbers of tiny eggs with drifting larvae; rice-field crabs lay fewer large eggs hatching into tiny crabs carried under the apron.') },
          { id: 'b8me-r2', front: q('Cua đồng mẹ ôm trứng dưới yếm giúp trứng những việc gì?', 'How does carrying eggs under the apron help the brood?'),
            back: q('Cua mẹ quạt nước cung cấp oxygen cho trứng, giữ trứng ẩm, sạch và che chở khỏi kẻ ăn thịt.', 'The mother fans water to supply oxygen, keeps eggs moist and clean, and shields them from predators.') },
          { id: 'b8me-r3', front: q('Vì sao bờ đất ven ruộng quan trọng với đàn cua đồng?', 'Why are earthen field banks vital for rice-field crabs?'),
            back: q('Mùa khô cua chui xuống hang sâu trong bờ đất ẩm để chờ nước; mất bờ đất là mất chỗ trốn khô, mà cua từ nơi khác khó lan tới.', 'In dry seasons crabs shelter in deep damp bank burrows; losing earthen banks removes shelter, and crabs rarely disperse from other fields.') },
          { id: 'b8me-r4', front: q('Kích thước quần thể phụ thuộc những yếu tố nào ngoài số trứng đẻ ra?', 'Besides egg count, what determines population size?'),
            back: q('Phụ thuộc số con sống sót được tới tuổi sinh sản (tỉ lệ tử vong qua giai đoạn trứng, con non và mùa khô).', 'It depends on how many young survive to reproductive age (mortality across egg, juvenile, and dry-season stages).') },
          { id: 'b8me-r5', front: q('Cần nhớ quy tắc an toàn nào khi quan sát cua ngoài ruộng?', 'What safety rules matter when observing crabs near fields?'),
            back: q('Cua kẹp đau, bờ mương trơn và nước sâu; chỉ đi cùng người lớn, xem rồi thả lại và rửa tay bằng xà phòng.', 'Crabs pinch hard and ditch banks are slippery with deep water; go with an adult, look and release, and wash hands with soap.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
