/* Lesson: c8-melon-candy — Mứt bí ngày Tết: ngâm nước vôi trong rồi nấu, sao không nát mà lại giòn? /
 * Tet winter melon candy: why does a soak in limewater keep it crisp?
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Trung tâm Bảo quản Thực phẩm tại nhà Hoa Kỳ (NCHFP), https://nchfp.uga.edu/how/can/general-information/general-information-on-pickling [trích]:
 *   calcium trong vôi làm dưa chuột giòn rõ rệt; vôi loại thực phẩm, ngâm 12–24 giờ; xả, ngâm nước sạch 1 giờ, làm thêm hai lượt nữa.
 * - Đại học bang Iowa 22/7/2025, https://blogs.extension.iastate.edu/answerline/2025/07/22/heres-to-crisp-pickles-in-2020/ [trích]:
 *   độ giòn đến từ pectin tự nhiên; đã mất giòn thì không lấy lại được; phải xả hết vôi thừa.
 * - Journal of Food Science and Technology 2011, https://pmc.ncbi.nlm.nih.gov/articles/PMC4008735/ [trích]:
 *   mứt bí đao kiểu Ấn Độ cũng ngâm nước vôi 90–100 phút, rửa kĩ, luộc 5 phút rồi nấu với đường.
 * - Trisnawati và cộng sự 2019, https://doi.org/10.1088/1755-1315/309/1/012060 [trích]:
 *   calcium gắn với pectin thành chất không tan nên mứt cà chua cứng hơn.
 * - Taş và cộng sự 2024, https://pmc.ncbi.nlm.nih.gov/articles/PMC11266892/ [trích]:
 *   vôi tan rất ít, khoảng 0,16%; miếng bí đỏ ngâm nước vôi thì cứng hơn.
 * - Tú Lê Miền Tây, https://www.youtube.com/watch?v=X8a96jvdd1Y [xem]:
 *   để vôi lắng 15–20 phút, ngâm bí, rửa 3–4 nước, luộc 3 phút, sên đường.
 * - Everyday Food Science, https://www.youtube.com/watch?v=XjIm4LKrcSM [xem]:
 *   pectin là keo dán tế bào; calcium nối các chuỗi pectin; nóng quá thì pectin rã, mềm rồi không cứng lại được.
 *
 * Lưu ý phạm vi và số liệu: chuyện màng trắng trên nước vôi trong khi gặp CO₂ và chuyện đường hút ẩm là kiến thức chung.
 * Mọi tình huống, phép tính và bảng số liệu trong câu hỏi (bác Sáu dùng nước muối ăn, cắt dày gấp ba, ba chậu xả với quỳ tím,
 * bạn Vy, luộc nhừ trước rồi mới ngâm, 50 g vôi tôi trong 20 kg nước với mức tan 0,15 g / 100 g nước, bảng bốn mẻ bí A/B/C/D,
 * mứt nồng chát, phép thử công bằng, câu hỏi về vôi xây nhà) và trò 1 đều là giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', GREEN = '#15803d', BLUE = '#1d4ed8', RED = '#dc2626',
    AMBER = '#f59e0b', SLATE = '#64748b', SKY = '#e0f2fe', LINE = '#334155',
    SURF = '#0284c7', MELON = '#f1f5f9', SKIN = '#166534', ORANGE = '#f97316',
    PURPLE = '#7e22ce';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|N|giờ|phút|lần|câu|lượt)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|N|hours?|min|minutes?|times?|sentences?|rounds?)(?![a-z²³])/g, '$1\u00a0$2');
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
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.4"' : '') + '/>';
  }

  /* Winter melon fruit: dark green skin with white wax dots, white flesh */
  function melonFruit(x, y) {
    return rect(x, y, 76, 36, SKIN, '#14532d', 1.8, 16) +
      dot(x + 18, y + 12, 2, '#e2e8f0') + dot(x + 36, y + 18, 2, '#e2e8f0') +
      dot(x + 54, y + 11, 2, '#e2e8f0') + dot(x + 28, y + 25, 2, '#e2e8f0') +
      rect(x + 56, y + 6, 16, 24, '#ffffff', SLATE, 1.2, 4);
  }

  /* Rectangular white melon strip or sugar-coated candy bar */
  function strip(x, y, w, h, opts) {
    var o = opts || {};
    var out = rect(x, y, w, h, o.candy ? '#ffffff' : MELON, o.stroke || LINE, 1.8, 4);
    if (o.candy) {
      out += dot(x + 14, y + 8, 2, '#cbd5e1') + dot(x + 32, y + 14, 2, '#cbd5e1') +
        dot(x + 52, y + 9, 2, '#cbd5e1') + dot(x + 70, y + 15, 2, '#cbd5e1');
    }
    if (o.mush) {
      out += path('M' + r1(x + 16) + ',' + r1(y + 2) + ' L' + r1(x + 24) + ',' + r1(y + h - 2), RED, 2) +
        path('M' + r1(x + w - 20) + ',' + r1(y + 2) + ' L' + r1(x + w - 28) + ',' + r1(y + h - 2), RED, 2);
    }
    return out;
  }

  /* Two-layer limewater basin: white sediment at bottom, clear water on top */
  function limeBasin(x, y, w, h, film) {
    return rect(x, y, w, h, SKY, SLATE, 2, 8) +
      rect(x + 2, y + h - 20, w - 4, 18, '#ffffff', SLATE, 1.2, 4) +
      (film ? rect(x + 2, y + 2, w - 4, 7, '#ffffff', SLATE, 1.1, 2) : '');
  }

  /* Pectin strands (green) + optional calcium dots (orange) linking them */
  function pectinNet(x, y, linked) {
    var out = path('M' + r1(x) + ',' + r1(y) + ' Q' + r1(x + 26) + ',' + r1(y - 10) + ' ' + r1(x + 52) + ',' + r1(y) + ' Q' + r1(x + 78) + ',' + r1(y + 10) + ' ' + r1(x + 104) + ',' + r1(y), GREEN, 4) +
      path('M' + r1(x) + ',' + r1(y + 30) + ' Q' + r1(x + 26) + ',' + r1(y + 40) + ' ' + r1(x + 52) + ',' + r1(y + 30) + ' Q' + r1(x + 78) + ',' + r1(y + 20) + ' ' + r1(x + 104) + ',' + r1(y + 30), GREEN, 4);
    if (linked) {
      out += dot(x + 22, y + 15, 6, ORANGE, '#c2410c') +
        dot(x + 52, y + 15, 6, ORANGE, '#c2410c') +
        dot(x + 82, y + 15, 6, ORANGE, '#c2410c');
    }
    return out;
  }

  /* Litmus paper strip dipped in water */
  function litmus(x, y, color) {
    return rect(x, y, 14, 24, PURPLE, INK, 1.1, 2) +
      rect(x, y + 24, 14, 24, color, INK, 1.1, 2);
  }

  /* ---------- Hook figure ---------- */
  var figHook = card(
    rect(18, 22, 164, 136, '#f8fafc', SLATE, 2, 10) +
    melonFruit(62, 42) +
    strip(54, 100, 92, 26, { mush: true, stroke: RED }) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(218, 22, 164, 136, '#f0fdf4', GREEN, 2, 10) +
    limeBasin(250, 38, 100, 48, false) +
    strip(254, 102, 92, 26, { candy: true, stroke: GREEN }) +
    lab(100, 198, 'canh: nhũn', 'soup: soft', RED) +
    lab(300, 198, 'mứt bí: giòn?', 'candy: crisp?', GREEN),
    240
  );

  /* ---------- Chain 1 (BEFORE c1): limewater & pectin-calcium ---------- */
  var figLime = card(
    rect(22, 22, 156, 136, '#f8fafc', SLATE, 2, 10) +
    limeBasin(46, 52, 108, 76, false) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(222, 22, 156, 136, '#f0fdf4', GREEN, 2, 10) +
    rect(246, 56, 108, 68, SKY, BLUE, 2, 8) +
    strip(262, 80, 76, 20) +
    lab(100, 198, 'cặn lắng đáy', 'lime settles', SLATE) +
    lab(300, 198, 'vôi trong', 'limewater', BLUE),
    240
  );

  var figPectin = card(
    rect(22, 22, 156, 136, '#fef2f2', RED, 2, 10) +
    pectinNet(48, 74, false) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(222, 22, 156, 136, '#f0fdf4', GREEN, 2, 10) +
    pectinNet(248, 74, true) +
    lab(100, 198, 'keo rời: mềm', 'loose: soft', RED) +
    lab(300, 198, 'keo nối chắc', 'linked: firm', GREEN),
    240
  );

  /* ---------- Chain 2 (BEFORE c2): seeping time, rinsing, CO2 film, sugar ---------- */
  var figSeep = card(
    rect(22, 22, 156, 136, SKY, BLUE, 2, 10) +
    strip(50, 68, 100, 44, { stroke: BLUE }) +
    go(34, 90, 56, 90, ORANGE, 4) +
    go(166, 90, 144, 90, ORANGE, 4) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(222, 22, 156, 136, '#f0fdf4', GREEN, 2, 10) +
    rect(246, 70, 108, 56, '#e0f2fe', BLUE, 2, 8) +
    litmus(293, 46, PURPLE) +
    lab(100, 198, 'ngấm vào', 'seeps inward', ORANGE) +
    lab(300, 198, 'xả hết vôi dư', 'rinse excess', GREEN),
    240
  );

  var figAirSugar = card(
    rect(22, 22, 156, 136, '#f8fafc', SLATE, 2, 10) +
    limeBasin(46, 52, 108, 76, true) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(222, 22, 156, 136, '#fff7ed', AMBER, 2, 10) +
    strip(252, 74, 96, 30, { candy: true, stroke: AMBER }) +
    lab(100, 198, 'màng trắng', 'open: film', SLATE) +
    lab(300, 198, 'sên đường khô', 'sugar dries', AMBER),
    240
  );

  /* ---------- Chain 3 (AFTER c2): real figures & food-grade lime ---------- */
  var figRealNum = card(
    lab(200, 26, 'Số đo thật có nguồn', 'Real sourced data', BLUE) +
    rect(12, 62, 376, 58, '#f0fdf4', GREEN, 1.8, 8) +
    lab(200, 88, 'vôi tan ~0,16 g / 100 g', 'lime ~0.16 g / 100 g', GREEN) +
    rect(12, 130, 376, 58, '#fff7ed', AMBER, 1.8, 8) +
    lab(200, 156, 'dưa chuột: ngâm 12–24 giờ', 'pickles: soak 12–24 h', BLUE),
    206
  );

  /* ---------- Summary diagram ---------- */
  var figSummary = card(
    limeBasin(44, 24, 112, 84, false) +
    path('M200,20 V118', '#cbd5e1', 2) +
    pectinNet(248, 52, true) +
    path('M20,136 H380', '#cbd5e1', 2) +
    path('M200,144 V264', '#cbd5e1', 2) +
    lab(100, 174, 'vôi tan ít', 'barely dissolves', BLUE) +
    lab(300, 174, 'nối pectin', 'links pectin', GREEN) +
    lab(100, 232, 'xả sạch vôi', 'rinse excess', PURPLE) +
    lab(300, 232, 'người lớn pha', 'adults handle', RED),
    274
  );

  /* ---------- Question figures (neutral, no answers leaked) ---------- */
  var figC1 = card(
    rect(22, 26, 156, 130, '#f8fafc', SLATE, 2, 10) +
    rect(46, 54, 108, 66, SKY, BLUE, 2, 8) +
    strip(64, 76, 72, 22, { mush: true }) +
    same(100, 144, 'NaCl', BLUE, 22) +
    go(188, 90, 224, 90, RED, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'ngâm muối vẫn nhũn: sao?', 'salt soak soft: why?', RED),
    244
  );

  var figC2 = card(
    rect(22, 26, 156, 130, '#fff7ed', AMBER, 2, 10) +
    rect(50, 56, 100, 68, '#fef2f2', LINE, 2.4, 6) +
    rect(56, 62, 88, 56, '#ffffff', RED, 1.4, 4, ' stroke-dasharray="4 3"') +
    go(188, 90, 224, 90, AMBER, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'dày gấp ba, lõi nhũn?', '3x thick, soft core?', BLUE),
    244
  );

  var figP1 = card(
    rect(14, 24, 114, 130, SKY, SLATE, 2, 10) +
    litmus(64, 42, '#1e3a8a') +
    lab(71, 114, 'lần 1', 'rinse 1', INK) +
    rect(142, 24, 114, 130, SKY, SLATE, 2, 10) +
    litmus(192, 42, '#60a5fa') +
    lab(199, 114, 'lần 2', 'rinse 2', INK) +
    rect(270, 24, 116, 130, SKY, SLATE, 2, 10) +
    litmus(321, 42, PURPLE) +
    lab(328, 114, 'lần 3', 'rinse 3', INK) +
    lab(200, 198, 'nấu sau lần xả nào?', 'cook after which?', RED),
    244
  );

  var figP2 = card(
    rect(22, 26, 156, 130, '#f8fafc', SLATE, 2, 10) +
    strip(54, 74, 92, 34, { stroke: SLATE }) +
    go(188, 90, 224, 90, RED, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'bạn Vy nhầm ở đâu?', 'where is Vy wrong?', RED),
    244
  );

  var figP3 = card(
    rect(22, 26, 156, 130, '#fff7ed', AMBER, 2, 10) +
    strip(54, 46, 92, 24, { mush: true }) +
    go(100, 74, 100, 96, BLUE, 4) +
    rect(48, 100, 104, 40, SKY, SLATE, 1.8, 6) +
    go(188, 90, 224, 90, AMBER, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'luộc nhừ trước: giòn lại?', 'boiled first: crisp?', BLUE),
    244
  );

  var figP4 = card(
    rect(10, 18, 184, 62, '#fef2f2', RED, 2, 10, ' class="p4-tile"') +
    lab(102, 44, 'vôi: 50 g', 'lime: 50 g', RED) +
    rect(204, 18, 186, 62, SKY, BLUE, 2, 10, ' class="p4-tile"') +
    lab(297, 44, 'nước: 20 kg', 'water: 20 kg', BLUE) +
    rect(10, 94, 184, 62, '#fff7ed', AMBER, 2, 10, ' class="p4-tile"') +
    lab(102, 120, '0,15 g/100 g', '0.15 g/100 g', AMBER) +
    rect(204, 94, 186, 62, '#f8fafc', SLATE, 2, 10, ' class="p4-tile"') +
    lab(297, 120, 'cặn đáy: ? g', 'sediment: ? g', INK) +
    lab(200, 196, 'Còn bao nhiêu gam lắng đáy?', 'How many g stay at bottom?', RED),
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
    lab(200, 26, 'Bốn mẻ bí (giả sử)', 'Four batches (assumed)', BLUE) +

    rect(4, 62, 74, 50, SKY, SLATE, 2, 6) + lab(41, 82, 'Mẻ', 'Set', INK) +
    rect(82, 62, 156, 50, SKY, SLATE, 2, 6) + lab(160, 82, 'Gãy (N)', 'Break (N)', INK) +
    rect(242, 62, 154, 50, SKY, SLATE, 2, 6) + lab(319, 82, 'pH xả', 'Rinse pH', INK) +

    rect(4, 118, 74, 48, '#ffffff', SLATE, 2, 6, ' class="batch-row"') + same(41, 149, 'A', INK, 22) +
    rect(82, 118, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 149, '100', INK, 22) +
    rect(242, 118, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 149, '7', INK, 22) +

    rect(4, 172, 74, 48, '#ffffff', SLATE, 2, 6, ' class="batch-row"') + same(41, 203, 'B', INK, 22) +
    rect(82, 172, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 203, '95', INK, 22) +
    rect(242, 172, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 203, '11', INK, 22) +

    rect(4, 226, 74, 48, '#ffffff', SLATE, 2, 6, ' class="batch-row"') + same(41, 257, 'C', INK, 22) +
    rect(82, 226, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 257, '40', INK, 22) +
    rect(242, 226, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 257, '7', INK, 22) +

    rect(4, 280, 74, 48, '#ffffff', SLATE, 2, 6, ' class="batch-row"') + same(41, 311, 'D', INK, 22) +
    rect(82, 280, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 311, '35', INK, 22) +
    rect(242, 280, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 311, '10', INK, 22) +

    lab(200, 360, 'Mẻ nào đạt cả hai?', 'Which batch fits both?', RED),
    400
  );

  var figA1 = card(
    rect(22, 26, 156, 130, '#fef2f2', RED, 2, 10) +
    strip(46, 46, 108, 24, { candy: true }) +
    litmus(93, 84, BLUE) +
    go(188, 90, 224, 90, RED, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'nồng chát: lỗi ở đâu?', 'harsh taste: what went wrong?', RED),
    244
  );

  var figA2 = card(
    rect(22, 26, 156, 130, SKY, SLATE, 2, 10) +
    rect(34, 62, 60, 62, '#ffffff', SLATE, 1.8, 6) +
    strip(44, 86, 40, 16) +
    rect(106, 62, 60, 62, '#e0f2fe', BLUE, 1.8, 6) +
    strip(116, 86, 40, 16) +
    go(188, 90, 224, 90, SURF, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'thử thế nào công bằng?', 'how to test fairly?', BLUE),
    244
  );

  var figA3 = card(
    rect(22, 26, 156, 130, '#fff7ed', AMBER, 2, 10) +
    melonFruit(62, 42) +
    strip(54, 102, 92, 24, { candy: true }) +
    go(188, 90, 224, 90, AMBER, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'con đáp bạn thế nào?', 'how do you reply?', RED),
    244
  );

  var altLime = q('Bên trái là chậu vôi để yên tách hai lớp: cặn trắng đục ở đáy, nước trong ở trên; bên phải là phần nước vôi trong đã gạn để ngâm thanh bí.',
    'Left shows a settled lime basin with white bottom sediment and clear top water; right shows decanted limewater soaking a melon strip.');
  var altPectin = q('Bên trái là hai sợi pectin xanh lá để rời nhau nên bí mềm; bên phải có các chấm cam calcium nối giữa hai sợi nên bí cứng.',
    'Left shows two separate green pectin strands leaving melon soft; right shows orange calcium dots linking the strands to keep it firm.');
  var altSeep = q('Bên trái là mũi tên cam chỉ calcium ngấm từ ngoài vào lõi thanh bí; bên phải là chậu xả nước sạch thử giấy quỳ giữ màu tím.',
    'Left shows orange arrows of calcium seeping inward into a melon strip; right shows a rinse basin where litmus stays purple.');
  var altAirSugar = q('Bên trái là chậu nước vôi trong để hở có lớp màng trắng mỏng trên mặt; bên phải là thanh mứt bí phủ lớp đường khô.',
    'Left shows an open limewater bowl with a thin white surface film; right shows a dry sugar-coated winter melon candy bar.');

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
    id: 'c8-melon-candy',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng hoá học lớp 8. Sao bí đao ngâm nước vôi trong rồi nấu mứt lại giòn rụm?',
      'Grade 8 chemistry extension. Winter melon turns soft in soup, yet soaking in limewater keeps Tet candy crisp. Why?'),
    terms: [
      q('base', 'base'),
      q('dung dịch', 'solution'),
      q('dung dịch bão hoà', 'saturated solution'),
      q('chất tan', 'solute'),
      q('chất không tan', 'insoluble substance'),
      q('phản ứng hoá học', 'chemical reaction'),
      q('giấy quỳ', 'litmus paper'),
      q('pH', 'pH')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tú Lê Miền Tây', verified: '2026-12-31', title: q('Làm mứt bí giòn với nước vôi trong (chỉ xem, người lớn làm)', 'Making crisp winter melon candy with limewater (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=X8a96jvdd1Y' },
      { kind: 'video', lang: 'en', source: 'Everyday Food Science', verified: '2026-12-31', title: q('Điều gì làm dưa chuột muối giòn? (tiếng Anh)', 'What makes pickles crunchy?'), url: 'https://www.youtube.com/watch?v=XjIm4LKrcSM' }
    ],
    steps: {
      hook: {
        scenario: q('Giáp Tết, bà cắt bí đao thành thanh trắng, ngâm qua đêm trong nước vôi trong, xả nhiều lần rồi nấu với đường. Bí đao nấu canh thường mềm nhũn, vậy mà miếng mứt cắn nghe giòn rụm.',
          'Before Tet, Grandma cuts winter melon into white strips, soaks them overnight in clear limewater, rinses them well, and cooks them with sugar. Soup melon turns mushy, yet the candy snaps crisp.'),
        prompt: q('Con đoán nước vôi trong đã làm gì với miếng bí đao để khi nấu lên không bị mềm nát?',
          'What do you guess limewater does to winter melon strips so they stay crisp when cooked?'),
        figure: { svg: figHook, alt: q('Bên trái là quả bí đao xanh đậm và miếng bí nấu canh mềm nhũn; bên phải là chậu nước vôi trong và thanh mứt bí giòn phủ đường.',
          'Left shows a dark-green winter melon and mushy soup piece; right shows a limewater basin and crisp sugar-coated candy strip.') },
        options: [
          { text: q('Vôi trắng đóng một lớp vỏ đá dày kín bên ngoài thanh bí', 'White lime builds a thick hard stone shell around the strip') },
          { text: q('Calcium ngấm vào nối lớp keo trong thịt bí cho chắc hơn', 'Calcium seeps in to link natural glue inside the flesh') },
          { text: q('Nước vôi hút hết nước trong bí làm miếng bí khô cứng ngay', 'Limewater pulls all water out, drying the melon hard at once') }
        ],
        answer: 1,
        reveal: q('Trong thịt bí có **pectin** như lớp keo dán các tế bào. **Calcium** trong nước vôi trong ngấm vào, nối các sợi pectin thành **chất mới không tan**, giúp lớp keo chịu được nhiệt lúc nấu mà không rã nát.',
          'Winter melon holds **pectin**, a natural glue joining cells. **Calcium** from limewater seeps in and links pectin strands into a tougher **insoluble substance** that holds together during cooking.')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều là mẻ bí mẫu giả sử. Con chọn ca, đoán trước rồi mới thấy kết quả. Mỗi ca chỉ tính lần đoán đầu.',
          'All cases in Game 1 use an assumed sample batch. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'c8-melon-candy/lab',
        tasks: [
          { id: 'c8mb-t1', auto: true, text: q('Mở Luộc xong miếng bí cứng hơn hay mềm hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Firmer or softer after boiling? Get 4 cases right on the first guess.') },
          { id: 'c8mb-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'c8mb-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những thay đổi nào làm miếng bí cứng hơn, mềm hơn hay gần như vẫn thế?', 'Answer for yourself, then tick: in Game 1, which changes made the melon firmer, softer, or about the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Nước vôi trong và lớp keo pectin trong thịt bí', 'Limewater and the pectin glue inside winter melon'),
            items: [
              { svg: figLime, alt: altLime,
                text: q('Vôi tôi Ca(OH)₂ là base tan rất ít; để yên cặn lắng, trên là dung dịch bão hoà trong suốt.', 'Slaked lime Ca(OH)₂ is a barely soluble base; settling leaves clear saturated limewater above sediment.') },
              { svg: figPectin, alt: altPectin,
                text: q('Trong thịt bí có pectin như keo dán các tế bào; nấu nóng lâu thì lớp keo này rã ra.', 'Winter melon holds pectin like cell glue; prolonged heating breaks that glue apart so it softens.') },
              { svg: figPectin, alt: altPectin,
                text: q('Calcium trong nước vôi ngấm vào nối các sợi pectin thành chất mới không tan, chịu được nấu.', 'Calcium from limewater seeps in and links pectin strands into a new insoluble solid resisting heat.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8mb-c1', 'explain',
              q('Giả sử nhà hết vôi, bác Sáu ngâm bí trong nước muối ăn cũng lâu như vậy rồi đem luộc. Bí vẫn nhũn. Vì sao?',
                'Suppose Uncle Sau runs out of lime and soaks melon strips in table-salt water just as long, then boils them. They still turn mushy. Why?'),
              [
                [q('Muối ăn không tan trong nước lạnh nên không thấm vào thanh bí', 'Table salt cannot dissolve in cold water to enter the melon'),
                  q('Khi khuấy muối ăn vào nước thường, muối có tan hết thành dung dịch trong suốt không?', 'When you stir table salt into plain water, does it dissolve completely into a clear solution?')],
                [q('Nước muối pha còn nhạt, thêm thật nhiều muối thì lớp keo mới chắc', 'The salt water was too weak; much more salt would firm up the glue'),
                  q('Thêm muối ăn thì trong nước có thêm được chất nối các sợi pectin không?', 'Does adding more table salt bring in anything that can link pectin strands?')],
                [q('Nước muối không có calcium nối sợi pectin nên nấu lên keo vẫn rã', 'Salt water lacks calcium to link pectin, so boiling breaks the glue'),
                  q('Muối ăn không cung cấp calcium để nối các sợi pectin thành chất không tan chịu nhiệt.', 'Table salt supplies no calcium to link pectin strands into a heat-resistant insoluble network.'), true],
                [q('Muối ăn làm tăng lượng nước trong tế bào bí gấp đôi nước vôi', 'Table salt doubles the water inside melon cells compared with limewater'),
                  q('Độ cứng của bí khi luộc đến từ lượng nước thêm vào hay từ lớp keo pectin được nối chắc?', 'Does boiled melon firmness come from extra water or from linked pectin glue?')]
              ],
              q('Muối ăn không chứa calcium nên không tạo được chất mới không tan nối các sợi pectin. Khi gặp nhiệt lúc luộc, lớp keo pectin vẫn rã ra khiến miếng bí mềm nhũn.',
                'Table salt contains no calcium to link pectin strands into a new insoluble network. Under boiling heat, the pectin glue still breaks down and the melon turns mushy.'),
              { svg: figC1, alt: q('Chậu nước muối ăn NaCl có miếng bí mềm nhũn, chỉ mũi tên sang ô dấu hỏi hỏi vì sao vẫn nhũn.', 'A basin of NaCl salt water with a mushy melon strip points to a question mark box asking why.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Nước vôi càng đục càng tốt?” Không. Phần đục là cặn chưa tan; nước trong ở trên đã hoà tan đủ mức cần thiết.', '“Is cloudier limewater better?” No. Cloudiness is undissolved sediment; the clear top layer is already saturated.') },
          {
            type: 'chain',
            title: q('Ngấm vào lõi, xả vôi thừa và sên đường', 'Seeping inward, rinsing excess lime, and candying'),
            items: [
              { svg: figSeep, alt: altSeep,
                text: q('Calcium đi vào từ mặt ngoài, len dần qua từng lớp tế bào nên việc này cần thời gian.', 'Calcium enters from the surface and creeps past layer after layer of cells, so it takes time.') },
              { svg: figSeep, alt: altSeep,
                text: q('Ngâm xong phải xả bằng nước sạch rồi mới nấu; nước xả lần đầu vẫn còn nhiều base.', 'After soaking, rinse in clean water before cooking; the first rinse still holds plenty of base.') },
              { svg: figAirSugar, alt: altAirSugar,
                text: q('Nước vôi để hở có màng trắng với CO₂; sên đường đẩy nước ra giúp mứt khô để lâu hơn.', 'Open limewater forms a white film with air CO₂; candying draws water out so candy keeps longer.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8mb-c2', 'real-world',
              q('Giả sử một mẻ cắt miếng bí dày gấp ba, ngâm vẫn từng ấy giờ; luộc xong ngoài cứng mà lõi nhũn. Mẻ sau nên đổi gì?',
                'Suppose one batch is cut three times thicker and soaked the same hours; after boiling, the rim is firm yet the core is mushy. What should change next time?'),
              [
                [q('Cắt mỏng lại hoặc xăm lỗ nhỏ khắp miếng rồi ngâm lâu hơn', 'Cut thinner or prick tiny holes all over, then soak longer'),
                  q('Miếng mỏng hơn hoặc có lỗ nhỏ kèm thêm giờ ngâm giúp calcium ngấm kịp vào tận lõi.', 'Thinner pieces or tiny holes with longer soaking let calcium reach all the way to the core.'), true],
                [q('Quấy cả cặn vôi trắng ở đáy lên thật đục rồi ngâm nguyên như cũ', 'Stir up all the white bottom sediment cloudy and keep the same soak'),
                  q('Nước vôi trong vốn đã bão hoà; quấy cặn không tan lên có làm calcium ngấm vào lõi nhanh hơn không?', 'Clear limewater is already saturated — does stirring undissolved sediment speed inward seeping?')],
                [q('Bỏ thêm thật nhiều đường vào nồi sên ngay sau khi luộc xong', 'Add far more sugar to the candying pan right after boiling'),
                  q('Đường có thay calcium nối lại lớp keo pectin ở phần lõi đã bị luộc nhũn không?', 'Can extra sugar replace calcium to rebuild pectin glue in an already mushy core?')],
                [q('Đun bếp lửa thật to hơn nữa cho miếng bí mau chín từ ngoài vào', 'Turn the stove burner much higher so the pieces boil faster'),
                  q('Lửa to hơn làm lõi chưa có calcium càng nhanh rã pectin hay làm lõi cứng thêm?', 'Does stronger heat make an unprotected core break down faster or turn firmer?')]
              ],
              q('Miếng bí dày gấp ba khiến calcium chưa kịp ngấm tới lõi trong thời gian cũ. Mẻ sau cần cắt mỏng lại hoặc xăm lỗ nhỏ và ngâm lâu hơn để calcium vào đều tới lõi.',
                'Tripling thickness kept calcium from reaching the core in the same time. Cutting thinner or pricking tiny holes and soaking longer lets calcium reach the centre.'),
              { svg: figC2, alt: q('Miếng bí dày gấp ba có viền ngoài cứng và lõi trong nét đứt nhũn, chỉ sang ô dấu hỏi mẻ sau đổi gì.', 'A triple-thick melon slice with a firm rim and dashed soft core points to a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Con số thật có nguồn và lưu ý chọn vôi', 'Real sourced numbers and choosing safe lime'),
            items: [
              { svg: figRealNum, alt: q('Số thật: vôi tan khoảng 0,16 g trong 100 g nước; hướng dẫn dưa chuột ngâm 12–24 giờ rồi xả và ngâm nước sạch 1 giờ ba lượt.', 'Real figures: lime dissolves ~0.16 g per 100 g water; cucumber guide soaks 12–24 h, then rinses and soaks 1 h three times.'),
                text: q('Vôi tan ~0,16 g mỗi 100 g nước; hướng dẫn dưa chuột ngâm 12–24 giờ rồi xả ba lượt.', 'Lime dissolves ~0.16 g per 100 g water; pickle guides soak 12–24 hours, then rinse three rounds.') },
              { svg: figLime, alt: altLime,
                text: q('Có cách làm không dùng vôi; nếu dùng chỉ chọn vôi thực phẩm, không dùng vôi xây nhà.', 'Lime-free methods exist; if lime is used, choose food-grade lime only, never builder’s lime.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Nước vôi trong suốt là nước thường?” Không. Vôi đã tan thành dung dịch base không màu, vẫn làm giấy quỳ hoá xanh.', '“Is clear limewater just plain water?” No. Dissolved lime forms a colourless base that still turns litmus blue.') },
          { type: 'callout', kind: 'real', text: q('Số thật: vôi tan ~0,16 g / 100 g nước; hướng dẫn dưa chuột (Bộ Nông nghiệp Hoa Kỳ) ngâm 12–24 giờ, xả rồi ngâm nước sạch 1 giờ ba lượt.', 'Real data: lime dissolves ~0.16 g / 100 g water; USDA pickle guide soaks 12–24 h, then rinses and soaks 1 h three times.') },
          { type: 'callout', kind: 'model', text: q('Mọi tình huống, phép tính, bảng bốn mẻ bí trong câu hỏi và trò 1 đều là giả sử; quy trình 12–24 giờ là của dưa chuột.', 'All stories, calculations, four-batch tables and Game 1 cases are assumed; the 12–24 h guide is for pickles.') },
          { type: 'callout', kind: 'warning', text: q('Vôi là base làm rát da, rất hại mắt; người lớn đeo găng kính mới pha gạn; không nếm; dính mắt gọi người lớn, rửa nước sạch, đi khám.', 'Lime is a base that burns skin and eyes; only adults with gloves and goggles handle it; never taste; flush eye splashes and see a doctor.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: vôi tan rất ít, calcium nối sợi pectin, xả tới khi quỳ giữ tím, người lớn có bảo hộ mới pha.', 'Summary diagram: lime barely dissolves, calcium links pectin, rinse until litmus stays purple, adults handle safely.') },
        keyPoints: [
          { svg: figLime, alt: altLime, text: q('Vôi tôi là base tan rất ít, lắng cặn cho nước vôi trong.', 'Slaked lime is a barely soluble base giving clear limewater.') },
          { svg: figPectin, alt: altPectin, text: q('Calcium nối sợi pectin thành chất không tan chịu được nấu.', 'Calcium links pectin strands into a heat-proof insoluble solid.') },
          { svg: figSeep, alt: altSeep, text: q('Xả nhiều lần cho phần lớn vôi thừa trôi tới khi quỳ tím.', 'Rinse repeatedly so excess lime leaves and litmus stays purple.') },
          { svg: figAirSugar, alt: altAirSugar, text: q('Nước vôi để hở có màng trắng; sên đường giúp mứt khô hơn.', 'Open limewater forms a white film; sugar candying dries melon.') }
        ],
        links: [
          { lesson: 'c8-acids-bases', note: q('Bài Acid và base giải thích dung dịch base làm giấy quỳ tím hoá xanh và có pH lớn hơn 7.', 'Acids and Bases explains how base solutions turn purple litmus blue with pH above 7.') },
          { lesson: 'c8-solutions', note: q('Bài Dung dịch giải thích dung dịch bão hoà không hoà tan thêm chất tan được nữa, phần dư lắng đáy.', 'Solutions explains how a saturated solution dissolves no more solute, leaving excess at the bottom.') }
        ]
      },
      practice: {
        questions: [
          mc('c8mb-p1', 'connect',
            q('Nối bài Acid và base. Nhúng giấy quỳ tím vào ba chậu nước xả bí: lần 1 xanh đậm, lần 2 xanh nhạt, lần 3 vẫn tím. Nên bắt đầu nấu sau lần nào, vì sao?',
              'Link to Acids and Bases. Purple litmus dipped into three melon rinse basins turns dark blue (rinse 1), pale blue (rinse 2), and stays purple (rinse 3). Cook after which rinse, and why?'),
            [
              [q('Sau lần 1 vì giấy quỳ xanh đậm chứng tỏ miếng bí còn rất nhiều vôi cho giòn', 'After rinse 1 because dark blue proves plenty of lime stays for crispness'),
                q('Vôi thừa ngoài miếng bí làm quỳ xanh đậm sẽ khiến mứt nấu xong có vị thế nào?', 'If leftover base outside still turns litmus dark blue, how will the candy taste?')],
              [q('Sau lần 3 vì giấy quỳ giữ tím báo phần lớn vôi thừa đã trôi hết', 'After rinse 3 because purple litmus shows most excess lime rinsed off'),
                q('Giấy quỳ không hoá xanh nữa cho biết phần lớn base thừa đã được xả sạch, sẵn sàng đem nấu.', 'Litmus staying purple shows most leftover base has washed away so cooking can begin.'), true],
              [q('Sau lần 2 vì xanh nhạt nghĩa là nước xả đã chuyển sang tính acid nhẹ', 'After rinse 2 because pale blue means the rinse turned mildly acidic'),
                q('Giấy quỳ hoá xanh nhạt báo trong nước vẫn còn ít base hay đã chuyển thành acid?', 'Does pale blue litmus mean a little base remains or that the water is acidic?')],
              [q('Không cần xả lần nào vì đun sôi trên bếp sẽ làm vôi bay hơi sạch', 'Skip rinsing because boiling on the stove makes lime evaporate away'),
                q('Vôi tôi là chất rắn tan trong nước — khi nước sôi bay hơi, vôi có bay theo không?', 'Slaked lime is a solid dissolved in water — does it evaporate when water boils?')]
            ],
            q('Vôi tôi là base làm giấy quỳ tím hoá xanh. Lần 1 và lần 2 quỳ vẫn xanh chứng tỏ còn vôi thừa; tới lần 3 quỳ giữ nguyên màu tím cho biết phần lớn vôi thừa đã trôi, có thể đem nấu.',
              'Slaked lime is a base turning purple litmus blue. Rinses 1 and 2 still turn litmus blue from leftover base; rinse 3 leaves it purple, showing most excess lime has washed out.'),
            { svg: figP1, alt: q('Ba chậu nước xả bí: lần 1 quỳ xanh đậm, lần 2 xanh nhạt, lần 3 giữ tím; hỏi nên nấu sau lần nào.', 'Three rinse basins with dark blue (1), pale blue (2), and purple (3) litmus asking when to cook.') }),
          mc('c8mb-p2', 'find-error',
            q('Bạn Vy nói: “Miếng bí cứng vì vôi đóng một lớp vỏ bên ngoài, xả sạch vôi là lại mềm.” Bạn Vy nhầm ở đâu?',
              'Vy says: “The melon turns firm because lime forms an outer crust, so rinsing the lime off makes it soft again.” Where is Vy wrong?'),
            [
              [q('Có vỏ vôi thật, nhưng vỏ ấy bám chặt tới mức nước sạch không xả nổi', 'There is a lime crust, but it grips so tightly that water cannot rinse it'),
                q('Nước xả lần cuối không còn làm quỳ hoá xanh. Vậy vôi bám ngoài còn nhiều không?', 'The last rinse no longer turns litmus blue. Is much lime still on the outside?')],
              [q('Miếng bí cứng nhờ lớp đường phủ ngoài, còn vôi chỉ giúp bí trắng hơn', 'The sugar coat makes it firm, while lime only makes the melon whiter'),
                q('Lúc vừa luộc xong, chưa có đường, miếng ngâm vôi đã khác miếng thường ở chỗ nào?', 'Just after boiling, before any sugar, how does the limed piece already differ?')],
              [q('Vôi ngấm vào không làm gì cả mà chính nước lạnh ngâm qua đêm làm bí cứng', 'Lime does nothing; cold water soaking overnight is what hardens melon'),
                q('Nếu chỉ ngâm nước lạnh qua đêm không có vôi rồi luộc lên, miếng bí có giữ được độ cứng không?', 'If you soak melon overnight in plain cold water and boil it, does it stay firm?')],
              [q('Calcium đã ngấm vào nối pectin thành chất không tan nên xả vôi thừa vẫn cứng', 'Calcium seeped in to form insoluble linked pectin, so rinsing keeps it firm'),
                q('Calcium phản ứng gắn với pectin bên trong tạo chất mới không tan, nên xả trôi vôi thừa bí vẫn chắc.', 'Calcium binds pectin inside into a new insoluble solid, so washing excess lime away leaves it firm.'), true]
            ],
            q('Độ cứng không phải do lớp vôi bám ngoài. Calcium đã ngấm vào thịt bí và gắn với pectin tạo chất mới không tan, nên khi xả trôi phần lớn vôi thừa miếng bí vẫn cứng chắc.',
              'Firmness is not an outer crust. Calcium seeped inside and linked pectin into a new insoluble substance, so rinsing away excess lime leaves the melon firm.'),
            { svg: figP2, alt: q('Thanh bí đao màu trắng chỉ mũi tên sang ô dấu hỏi hỏi bạn Vy nhầm ở đâu.', 'A white winter melon strip points to a question mark box asking where Vy is wrong.') }),
          mc('c8mb-p3', 'what-if',
            q('Giả sử lỡ luộc nhừ bí trước rồi mới đem ngâm nước vôi trong. Bí có giòn lại như mẻ làm đúng không, vì sao?',
              'Suppose someone accidentally boils melon mushy first and only then soaks it in limewater. Does it turn crisp again like a proper batch, and why?'),
            [
              [q('Không, vì lớp keo pectin đã rã ra khi luộc nhừ nên calcium không dựng lại được', 'No, because boiling already broke the pectin glue so calcium cannot rebuild it'),
                q('Khi nấu nhừ, các sợi pectin gắn tế bào đã rã ra nên ngâm vôi sau đó không lấy lại độ giòn cũ.', 'Boiling breaks down pectin holding cells together, so soaking later cannot restore original crispness.'), true],
              [q('Có, vì nước vôi trong sẽ hút bớt nước sôi và gắn liền mọi mảnh bí nát lại', 'Yes, because limewater draws out hot water and glues mashed bits back'),
                q('Miếng bí đã rã nát thành từng mảnh mềm liệu có tự ghép nguyên lại thành thanh vuông khi ngâm nước vôi?', 'Can mushy broken melon pieces reassemble into crisp square strips just from soaking?')],
              [q('Có, thậm chí giòn hơn mẻ làm đúng vì bí nóng hút nước vôi nhanh gấp đôi', 'Yes, even crisper than normal because hot melon absorbs lime twice as fast'),
                q('Trước khi ngâm nước vôi, cấu trúc keo pectin trong miếng bí luộc nhừ có còn nguyên vẹn không?', 'Before soaking, is the pectin glue structure inside overboiled melon still intact?')],
              [q('Giòn lại một nửa, vì calcium vẫn ngấm vào bí chín nhanh như bí sống', 'Half as crisp, since calcium enters cooked melon as fast as raw melon'),
                q('Calcium vào được, nhưng các sợi pectin để nó nối còn nguyên không?', 'Calcium can get in, but are the pectin strands it must link still intact?')]
            ],
            q('Không thể giòn lại như cũ. Khi luộc nhừ trước, lớp keo pectin gắn các tế bào đã rã ra, cấu trúc miếng bí mất độ giòn nên calcium trong nước vôi không dựng lại được.',
              'It cannot become crisp again. Boiling first breaks down the pectin glue holding cells together, so once crispness is lost, limewater calcium cannot rebuild the structure.'),
            { svg: figP3, alt: q('Miếng bí đã luộc nhừ nứt chỉ mũi tên xuống chậu nước vôi trong rồi sang ô dấu hỏi hỏi có giòn lại không.', 'A cracked mushy boiled melon points down into a limewater basin and to a question mark box.') }),
          {
            id: 'c8mb-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử cứ 100 g nước hoà tan được nhiều nhất 0,15 g vôi tôi. Người lớn khuấy 50 g vôi tôi vào 20 kg nước rồi để lắng. Còn bao nhiêu gam vôi không tan nằm ở đáy?',
              'Suppose 100 g of water dissolves at most 0.15 g of slaked lime. An adult stirs 50 g of lime into 20 kg of water and lets it settle. How many grams of undissolved lime sit at the bottom?'),
            figure: { svg: figP4, alt: q('Bốn ô số giả sử: cho 50 g vôi, 20 kg nước, tan tối đa 0,15 g mỗi 100 g nước, hỏi còn bao nhiêu gam lắng đáy.', 'Four assumed tiles: 50 g lime, 20 kg water, 0.15 g per 100 g max, asking how many g settle.') },
            answer: 20, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 30, feedback: q('30 g mới là lượng vôi đã tan vào nước. Đề đang hỏi phần vôi nào nằm lại ở đáy chậu?', '30 g is only the lime that dissolved. Which part at the bottom does the question ask for?') },
              { value: 47, feedback: q('Con mới lấy số kilôgam nhân thẳng mà chưa đổi ra gam. Một kilôgam nước bằng bao nhiêu gam?', 'You multiplied kilograms directly without converting to grams. How many grams make one kilogram?') },
              { value: 50, feedback: q('50 g là toàn bộ lượng vôi ban đầu, coi như không tan chút nào. Nước đã hoà tan được một phần rồi chứ?', '50 g assumes none dissolved at all. Hasn’t the water dissolved a portion of the lime?') }
            ],
            wrongFeedback: q('Con đổi khối lượng nước sang gam, tính lượng vôi tan tối đa rồi lấy lượng ban đầu trừ đi nhé?', 'Convert water mass to grams, find the maximum lime dissolved, then subtract from the starting amount?'),
            hint: q('Đổi kilôgam nước ra gam trước, xem gấp bao nhiêu lần mức chuẩn rồi nhân tìm phần đã tan trước khi trừ?', 'Convert kilograms of water to grams first, find how many standard portions fit, then subtract dissolved lime?'),
            explain: q('Đổi 20 kg = 20 000 g, gấp 200 lần 100 g. Lượng vôi tan tối đa là 200 × 0,15 = 30 g. Lượng vôi không tan còn ở đáy là 50 − 30 = 20 g.',
              'Convert 20 kg = 20 000 g, which is 200 times 100 g. Max lime dissolved is 200 × 0.15 = 30 g. Undissolved lime left at the bottom is 50 − 30 = 20 g.')
          },
          {
            id: 'c8mb-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng làm mứt bí ngâm nước vôi trong theo đúng thứ tự từ lúc pha vôi tới khi sên xong.',
              'Put these five winter melon candy stages in order from mixing lime to finishing with sugar.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty boxes numbered 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Khuấy vôi tôi vào nước sạch rồi để yên lắng cặn', 'Stir slaked lime into clean water and let sediment settle') },
              { text: q('Gạn lấy phần nước vôi trong ở trên, bỏ cặn đáy', 'Decant the clear top limewater, leaving sediment behind') },
              { text: q('Thả các thanh bí đao vào ngâm nước vôi qua đêm', 'Place winter melon strips in the limewater overnight') },
              { text: q('Vớt bí ra, xả và rửa lại bằng nước sạch nhiều lần', 'Lift the strips out and rinse them repeatedly in clean water') },
              { text: q('Nấu và sên bí cùng đường tới khi thanh mứt khô ráo', 'Cook and candy the strips with sugar until dry and crisp') }
            ],
            wrongFeedback: q('Con kiểm từng cặp chặng liền nhau: phải có nước vôi trong mới ngâm bí, và phải xả hết vôi thừa trước khi sên đường chứ?', 'Check each pair of steps: must you decant clear limewater before soaking, and rinse excess lime before cooking with sugar?'),
            hint: q('Bắt đầu từ lúc khuấy vôi vào nước cho lắng và kết thúc khi thanh mứt đã sên đường khô ráo.', 'Start with stirring lime to settle and finish when the strips are cooked dry with sugar.'),
            explain: q('Trình tự đúng là khuấy vôi để lắng, gạn lấy nước trong, ngâm bí qua đêm, vớt ra xả nhiều lần cho trôi vôi thừa, rồi mới nấu sên với đường.',
              'The sequence is stirring lime to settle, decanting clear water, soaking melon overnight, rinsing repeatedly to remove excess lime, then cooking with sugar.')
          },
          mc('c8mb-p6', 'real-world',
            q('Bảng giả sử ghi bốn mẻ bí theo lực đè tới lúc gãy (N) và pH nước xả cuối. Cần chịu được ít nhất 80 N và pH xả không quá 8 thì chọn mẻ nào?',
              'This assumed table lists four melon batches by breaking force (N) and final rinse pH. Needing at least 80 N and rinse pH at most 8, which batch fits?'),
            [
              [q('Mẻ B vì chịu được 95 N và nước xả cuối có pH 11 rất cao', 'Batch B since it holds 95 N and final rinse pH is high at 11'),
                q('Mẻ B đủ cứng (95 N), nhưng pH 11 có không quá 8 hay vẫn còn nhiều vôi thừa?', 'Batch B is firm enough (95 N), yet is pH 11 at most 8 or still full of lime?')],
              [q('Mẻ C vì nước xả có pH 7 rất sạch dù lực đè gãy là 40 N', 'Batch C because rinse pH 7 is clean even with 40 N breaking force'),
                q('Mẻ C xả sạch (pH 7), nhưng lực đè gãy 40 N có đạt ít nhất 80 N không?', 'Batch C rinsed clean (pH 7), yet does 40 N reach the 80 N minimum?')],
              [q('Mẻ A vì chịu được 100 N và nước xả cuối có pH 7, đạt cả hai', 'Batch A with 100 N breaking force and rinse pH 7, meeting both'),
                q('Mẻ A đạt cả hai mốc: lực đè 100 N (≥ 80 N) và nước xả cuối pH 7 (≤ 8).', 'Batch A meets both rules: 100 N force (≥ 80 N) and final rinse pH 7 (≤ 8).'), true],
              [q('Mẻ D vì pH nước xả 10 thấp hơn mẻ B và miếng bí 35 N dễ cắn', 'Batch D since rinse pH 10 is below batch B and 35 N is easy to bite'),
                q('Con so cả hai số của mẻ D (35 N và pH 10) với mốc ≥ 80 N và ≤ 8 nhé?', 'Compare both numbers for Batch D (35 N and pH 10) with ≥ 80 N and ≤ 8?')]
            ],
            q('Mẻ A đạt cả hai điều kiện: chịu được 100 N (≥ 80 N) và pH nước xả cuối là 7 (≤ 8). Mẻ B còn nhiều base (pH 11), mẻ C quá mềm (40 N), mẻ D trượt cả hai.',
              'Batch A satisfies both rules: 100 N (≥ 80 N) and rinse pH 7 (≤ 8). Batch B still holds excess base (pH 11), Batch C is too soft (40 N), and Batch D fails both.'),
            { svg: figP6, alt: q('Bảng giả sử bốn mẻ bí: A 100 N và pH 7; B 95 và 11; C 40 và 7; D 35 và 10; hỏi mẻ nào đạt.', 'Assumed table of four batches: A 100 N and pH 7; B 95 and 11; C 40 and 7; D 35 and 10; asks which fits.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế về mẻ mứt bị nồng chát, cách bày phép thử công bằng và trả lời bạn về vôi làm mứt. Mọi tình huống đều là giả sử.',
          'Three real-world cases on harsh-tasting candy, designing a fair test, and answering a friend about lime in candy. All scenarios are assumed.'),
        questions: [
          mc('c8mb-a1', 'real-world',
            q('Giả sử một mẻ mứt rất giòn nhưng ăn thấy nồng và chát, nước rửa thử làm giấy quỳ hoá xanh. Nghi bước nào và mẻ sau sửa thế nào?',
              'Suppose a batch is crisp yet tastes harsh and astringent, and test rinse water turns litmus blue. Which step failed, and how should the next batch change?'),
            [
              [q('Nghi bước sên thiếu đường; mẻ sau chỉ cần đổ thêm thật nhiều đường là hết nồng', 'Candying lacked sugar; next time just pour in lots more sugar to hide it'),
                q('Thêm đường có lấy đi phần base thừa đang làm giấy quỳ hoá xanh không?', 'Does adding sugar remove the leftover base turning litmus blue?')],
              [q('Nghi bước xả chưa kĩ còn vôi thừa; mẻ sau xả nhiều lượt tới khi quỳ giữ tím', 'Rinsing left excess lime; next time rinse repeatedly until litmus stays purple'),
                q('Quỳ hoá xanh chứng tỏ còn base thừa từ nước vôi; xả kĩ nhiều lần tới khi quỳ giữ tím sẽ hết nồng chát.', 'Blue litmus proves leftover base remains; rinsing thoroughly until litmus stays purple fixes the harshness.'), true],
              [q('Nghi bước ngâm vôi quá ngắn; mẻ sau cần ngâm lâu gấp đôi để bí hết vị chát', 'Lime soak was too short; next time soak twice as long to remove harshness'),
                q('Ngâm vôi lâu hơn làm lượng base ngấm bám trên bí ít đi hay nhiều thêm?', 'Does soaking longer in limewater leave less base or even more base to rinse?')],
              [q('Nghi do cắt thanh bí quá mỏng; mẻ sau cắt thật dày để không bị nồng mùi vôi', 'Strips were cut too thin; next time cut very thick to avoid lime taste'),
                q('Cắt dày hơn có giải quyết chuyện chưa xả sạch phần vôi thừa bám ngoài không?', 'Does cutting thicker fix failing to rinse leftover lime off the melon?')]
            ],
            q('Vị nồng chát kèm giấy quỳ hoá xanh chứng tỏ bước xả nước làm chưa kĩ nên còn vôi thừa. Mẻ sau cần xả và ngâm nước sạch nhiều lần cho tới khi giấy quỳ giữ nguyên màu tím.',
              'Harsh taste plus blue litmus points to incomplete rinsing leaving excess lime. Next time, rinse and soak in clean water repeatedly until purple litmus stays purple.'),
            { svg: figA1, alt: q('Thanh mứt bí kèm giấy quỳ hoá xanh, chỉ sang ô dấu hỏi hỏi lỗi ở bước nào.', 'A candy strip with blue litmus paper points to a question mark box asking which step failed.') }),
          mc('c8mb-a2', 'real-world',
            q('Giả sử con muốn kiểm xem nước vôi trong có thật làm bí cứng hơn không, nhờ người lớn làm giúp. Bày thử thế nào cho công bằng?',
              'Suppose you want to test whether limewater truly makes winter melon firmer, with an adult doing the lime steps. How do you make the test fair?'),
            [
              [q('Ngâm nước vôi trong qua đêm còn nước thường chỉ nhúng vài phút rồi luộc', 'Soak limewater strips overnight while dipping plain-water strips for minutes'),
                q('Nếu hai nhóm có thời gian ngâm khác hẳn nhau, sao biết độ cứng do nước vôi tạo ra?', 'If soaking times differ wildly, how can you tell limewater caused the firmness?')],
              [q('Dùng quả bí già cho nước vôi và quả bí non khác cho chậu nước thường', 'Use an old melon for limewater and a different young melon for plain water'),
                q('Hai quả bí già non khác nhau vốn đã có độ cứng thịt khác nhau sẵn rồi chứ?', 'Don’t an old melon and a young melon already differ in flesh firmness?')],
              [q('Miếng ngâm vôi luộc sơ rồi vớt, miếng nước thường luộc lâu hơn cho thật chín', 'Boil lime-soaked pieces briefly while boiling plain pieces much longer'),
                q('Đổi luôn thời gian luộc thì có công bằng để so riêng tác dụng của nước vôi không?', 'Changing boiling time too makes it unfair to isolate the effect of limewater, right?')],
              [q('Cùng quả bí, cỡ miếng, giờ ngâm, luộc chung nồi, đè cùng quả cân; chỉ đổi nước', 'Same melon, size, soak time, pot boil, test weight; vary only the soak water'),
                q('Giữ giống hệt mọi yếu tố và chỉ thay nước ngâm giúp thấy đúng tác dụng của nước vôi trong.', 'Keeping every factor equal while varying only the soak water cleanly tests limewater’s effect.'), true]
            ],
            q('Phép thử công bằng giữ nguyên quả bí, cỡ miếng, thời gian ngâm, luộc cùng một nồi cùng thời gian và đè cùng quả cân; chỉ thay đổi nước ngâm (nước vôi trong với nước thường).',
              'A fair test keeps the same melon, strip size, soak duration, shared boiling pot and test weight, changing only the soaking liquid (limewater versus plain water).'),
            { svg: figA2, alt: q('Hai chậu ngâm hai thanh bí cùng cỡ khác nhau ở loại nước, chỉ sang ô dấu hỏi cách thử công bằng.', 'Two basins soaking equal-sized strips in different water point to a question mark box.') }),
          {
            id: 'c8mb-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con bảo: “Vôi để xây nhà mà bỏ vào mứt, ăn là hỏng người.” Con giải thích thế nào cho đúng mà không quả quyết quá?',
              'A friend says: “Lime is for building houses — putting it in candy will ruin your health.” How do you explain accurately without overstating?'),
            figure: { svg: figA3, alt: q('Quả bí đao và thanh mứt bí chỉ mũi tên sang ô dấu hỏi hỏi con đáp bạn thế nào.', 'A winter melon and candy strip point to a question mark box asking how to reply.') },
            points: [
              q('Chỉ dùng vôi loại thực phẩm tinh khiết, không bao giờ dùng vôi xây nhà lẫn tạp chất.', 'Use only food-grade lime, never builder’s lime that holds impurities.'),
              q('Ngâm xong phải xả kĩ nhiều lần để phần lớn vôi thừa trôi đi, thử quỳ hết xanh.', 'After soaking, rinse well so most excess lime leaves and litmus stays purple.'),
              q('Vẫn có cách làm mứt không dùng vôi; người lớn làm, còn mình ăn vừa phải.', 'Lime-free methods also exist; adults handle lime and candy is eaten in moderation.')
            ],
            model: q('Đúng là không được dùng vôi xây nhà vì lẫn tạp chất, nhưng làm mứt phải dùng vôi loại thực phẩm và chỉ ngâm nước trong. Ngâm xong còn xả nhiều lần cho phần lớn vôi thừa trôi đi, thử quỳ hết xanh mới nấu. Ngoài ra vẫn có cách làm không cần vôi nữa.',
              'You’re right that builder’s lime must never be used, yet candy uses food-grade limewater only. Afterward the melon is rinsed repeatedly so most excess lime washes out until litmus stays purple before cooking. There are also ways to make it without lime.'),
            explain: q('Câu trả lời tốt phân biệt vôi thực phẩm với vôi xây nhà, nêu việc xả kĩ nhiều lần cho phần lớn vôi thừa trôi đi, và nhắc thêm vẫn có cách làm không dùng vôi.',
              'A balanced reply distinguishes food-grade lime from builder’s lime, explains thorough rinsing to remove most excess lime, and notes lime-free methods also exist.')
          }
        ],
        mission: q('Thử ở nhà (không dùng vôi): cắt giấy thành hai chồng dải làm sợi pectin; một chồng để rời, một chồng ghim lại với nhau ở nhiều chỗ làm calcium; kéo nhẹ hai chồng, so xem chồng nào rã trước; vẽ lại và viết 2 câu.',
          'Try at home (no lime): cut paper into two stacks of strips as pectin strands; leave one stack loose and staple the other at several spots as calcium; pull both gently to see which separates first; sketch and write 2 sentences.')
      },
      review: {
        cards: [
          { id: 'c8mb-r1', front: q('Nước vôi trong là gì và vì sao có cặn trắng lắng dưới đáy chậu?', 'What is limewater and why does white sediment settle at the bottom?'),
            back: q('Vôi tôi Ca(OH)₂ là base tan rất ít; khi dung dịch đã bão hoà thì phần vôi dư không tan lắng xuống đáy, còn trên là nước vôi trong.', 'Slaked lime Ca(OH)₂ is a barely soluble base; once saturated, extra undissolved lime settles while clear limewater sits on top.') },
          { id: 'c8mb-r2', front: q('Vì sao ngâm nước vôi trong giúp miếng bí đao không bị nát khi nấu mứt?', 'Why does soaking in limewater keep winter melon from turning mushy when cooked?'),
            back: q('Calcium trong nước vôi ngấm vào thịt bí, nối các sợi keo pectin thành chất mới không tan chắc hơn nên chịu được nhiệt lúc nấu.', 'Calcium seeps into the flesh and links pectin strands into a tougher insoluble substance that withstands cooking heat.') },
          { id: 'c8mb-r3', front: q('Vì sao ngâm nước vôi xong phải xả nhiều lần và thử bằng giấy quỳ tím?', 'Why rinse soaked melon repeatedly and test with purple litmus paper?'),
            back: q('Vôi thừa là base để lại sẽ làm mứt nồng, chát; xả tới khi quỳ giữ tím cho thấy phần lớn vôi thừa đã trôi, còn calcium đã gắn vẫn ở lại.', 'Leftover base makes candy harsh; rinsing until litmus stays purple shows most excess lime is gone while bound calcium stays.') },
          { id: 'c8mb-r4', front: q('Vì sao nước vôi trong để hở lại có màng trắng mỏng trên mặt?', 'Why does limewater left open form a thin white surface film?'),
            back: q('Calcium hydroxide trong nước vôi phản ứng với carbon dioxide trong không khí tạo ra calcium carbonate trắng không tan.', 'Calcium hydroxide reacts with carbon dioxide in the air to form insoluble white calcium carbonate.') },
          { id: 'c8mb-r5', front: q('Cần nhớ quy tắc an toàn nào khi nhà có làm mứt bằng vôi?', 'What safety rules apply when making candy with lime?'),
            back: q('Vôi là base làm rát da, rất hại mắt; chỉ dùng vôi thực phẩm và để người lớn đeo găng kính làm; không nếm; dính mắt rửa nước sạch ngay và đi khám.', 'Lime burns skin and eyes; use food-grade lime only and let adults wear gloves and goggles; never taste; flush eye splashes and see a doctor.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
