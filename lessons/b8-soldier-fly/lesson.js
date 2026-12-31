/* Lesson: b8-soldier-fly — Ruồi lính đen: sao có loài ruồi được mời về dọn rác? /
 * Black soldier fly: why would anyone invite a fly to clean up the scraps?
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Insects 2025, https://pmc.ncbi.nlm.nih.gov/articles/PMC12386371/ [trích]:
 *   vòng đời khoảng 45 ngày; trứng 4 ngày, ấu trùng 13–18 ngày, trưởng thành 5–9 ngày; 500–900 trứng; mức giảm rác tuỳ loại rác và điều kiện.
 * - Waste Management & Research 2022, https://pmc.ncbi.nlm.nih.gov/articles/PMC9925914/ [trích]:
 *   con trưởng thành chỉ cần nước; đẻ vào khe khô gần rác, không đẻ thẳng lên rác; ấu trùng cuối tìm chỗ khô để hoá nhộng.
 * - Diener và cộng sự 2011, https://link.springer.com/article/10.1007/s12649-011-9079-1 [trích]:
 *   rác giảm 65,5–78,9% khối lượng khô; chỗ đọng nước thiếu không khí, có mùi, ấu trùng tránh xa.
 * - Cục Môi trường 23/9/2025, https://vea.mae.gov.vn/tin-tuc-su-kien/12147/tai-che-chat-thai-thuc-pham-huu-ich-cua-ruoi-linh-den [trích]:
 *   nhà vườn ở Đà Nẵng, 1 kg ấu trùng ăn khoảng 3 kg rác mỗi ngày; ấu trùng ngừng ăn tự bò ra theo ống dẫn; độ ẩm 60–70%.
 * - Báo Chính phủ 30/3/2011, https://baochinhphu.vn/su-dung-ruoi-linh-den-de-phan-huy-rac-huu-co-10269199.htm [trích]:
 *   có sẵn trong tự nhiên nước ta, dài 12–20 mm, trông giống ong; bã như bã cà phê.
 * - Tạp chí KH&CN Đại học Thái Nguyên 2023, https://jst.tnu.edu.vn/jst/article/view/7617 [trích]:
 *   ấu trùng lớn nhanh chậm khác nhau tuỳ loại rác.
 * - Báo Thanh Niên, https://www.youtube.com/watch?v=UjcMUcsHmgc [xem]:
 *   nuôi ở nhà phố TP.HCM; vỏ quả còn thuốc và thuốc diệt muỗi làm ấu trùng chết; mưa vào thì ấu trùng bò ra; ấu trùng tự bò ra hũ.
 * - NBC10 Philadelphia, https://www.youtube.com/watch?v=v0x5LL-hKEc [xem]:
 *   Đại học Delaware thử mỗi thùng khoảng 4 000 ấu trùng, xử lí 10 pound (khoảng 4,5 kg) rác mỗi tuần; phân bón cho vườn.
 *
 * Lưu ý phạm vi và số liệu: năng lượng mất dần qua mỗi bậc chuỗi thức ăn và thùng đông ấu trùng ấm lên là kiến thức chung.
 * Mọi tình huống và bảng số liệu trong câu hỏi (thanh gỗ bị tưới ướt, mưa tạt, bắt hết ấu trùng nâu đen, bếp ăn 30 kg vỏ rau
 * với 8 kg ấu trùng, bảng bốn thùng A/B/C/D, hai thùng vỏ chợ và vườn nhà, thử vỏ chuối và vỏ dưa) và trò 1 đều là giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', GREEN = '#15803d', BLUE = '#1d4ed8', RED = '#dc2626',
    AMBER = '#f59e0b', BROWN = '#78350f', DARK = '#451a03', CREAM = '#fef3c7',
    SLATE = '#64748b', SKY = '#e0f2fe', LINE = '#334155', SURF = '#0284c7';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kg|mm|ngày|thùng|con|câu|lần|phần|tuần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kg|mm|days?|bins?|larvae|cases?|weeks?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.5"' : '') + '/>';
  }
  function ellipse(cx, cy, rx, ry, fill, stroke, sw) {
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
  }
  /* Flat segmented larva: pale creamy-white when feeding, dark brown when prepupa */
  function larva(x, y, dark, scale) {
    var sc = scale || 1, rx = 12 * sc, ry = 4.5 * sc;
    var fill = dark ? DARK : CREAM, stroke = dark ? '#1c1917' : '#b45309';
    return ellipse(x, y, rx, ry, fill, stroke, 1.4) +
      path('M' + r1(x - 5 * sc) + ',' + r1(y - 3.5 * sc) + ' V' + r1(y + 3.5 * sc) +
        ' M' + r1(x) + ',' + r1(y - 4 * sc) + ' V' + r1(y + 4 * sc) +
        ' M' + r1(x + 5 * sc) + ',' + r1(y - 3.5 * sc) + ' V' + r1(y + 3.5 * sc), stroke, 1.1) +
      dot(x + 11 * sc, y, 2 * sc, INK);
  }
  /* Slender black soldier fly: long dark body, folded wings, white lower legs */
  function adultFly(x, y) {
    return ellipse(x, y, 18, 4.5, INK, '#334155', 1.2) +
      dot(x + 18, y, 3.6, INK) +
      ellipse(x - 4, y - 4, 14, 3.2, '#cbd5e1', SLATE, 1.2) +
      path('M' + r1(x - 7) + ',' + r1(y + 4) + ' L' + r1(x - 11) + ',' + r1(y + 13) +
        ' M' + r1(x + 2) + ',' + r1(y + 4) + ' L' + r1(x) + ',' + r1(y + 13) +
        ' M' + r1(x + 9) + ',' + r1(y + 4) + ' L' + r1(x + 12) + ',' + r1(y + 13), INK, 1.8) +
      dot(x - 11, y + 13, 2.2, '#ffffff', SLATE) +
      dot(x, y + 13, 2.2, '#ffffff', SLATE) +
      dot(x + 12, y + 13, 2.2, '#ffffff', SLATE);
  }
  /* Composting bin with scraps at bottom, sloped ramp, and dry catch jar outside */
  function compostBin(x, y) {
    return rect(x, y, 96, 86, '#f8fafc', LINE, 2, 6) +
      rect(x + 6, y + 58, 84, 22, '#dcfce7', GREEN, 1.4, 4) +
      path('M' + r1(x + 56) + ',' + r1(y + 62) + ' L' + r1(x + 96) + ',' + r1(y + 20) + ' H' + r1(x + 114), BROWN, 3.5) +
      rect(x + 104, y + 48, 34, 38, '#ffffff', SLATE, 1.8, 5) +
      larva(x + 28, y + 68, false, 0.85) + larva(x + 54, y + 68, false, 0.85) +
      larva(x + 121, y + 74, true, 0.8);
  }

  /* ---------- Hook figure ---------- */
  var figHook = card(
    rect(18, 22, 166, 136, SKY, SLATE, 2, 10) +
    compostBin(26, 56) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(218, 22, 164, 136, '#f0fdf4', GREEN, 2, 10) +
    adultFly(296, 76) +
    ellipse(300, 128, 36, 12, '#ffffff', SLATE, 1.8) +
    lab(100, 198, 'thùng vỏ rau', 'scrap bin', GREEN) +
    lab(300, 198, 'tránh mâm cơm', 'skips meals', BLUE),
    240
  );

  /* ---------- Chain 1 (BEFORE c1): life cycle, egg crevice, adult ---------- */
  var figAdult = card(
    rect(22, 22, 156, 136, '#ffffff', SLATE, 2, 10) +
    adultFly(100, 78) +
    dot(132, 122, 6, SKY, BLUE) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(222, 22, 156, 136, '#f8fafc', SLATE, 2, 10) +
    larva(272, 74, false, 1.1) + larva(322, 74, false, 1.1) +
    larva(298, 118, true, 1.15) +
    lab(100, 198, 'chỉ uống nước', 'drinks water', BLUE) +
    lab(300, 198, 'ấu trùng ăn', 'larvae eat', BROWN),
    240
  );

  var figCycle = card(
    rect(18, 22, 364, 136, SKY, SLATE, 2, 10) +
    rect(34, 62, 56, 20, '#fde68a', BROWN, 1.6, 3) +
    dot(58, 86, 2.5, '#facc15', AMBER) + dot(64, 86, 2.5, '#facc15', AMBER) + dot(70, 86, 2.5, '#facc15', AMBER) +
    go(96, 86, 118, 86, LINE, 3) +
    larva(144, 86, false, 1) +
    go(170, 86, 192, 86, LINE, 3) +
    larva(220, 86, true, 1) +
    go(248, 86, 270, 86, LINE, 3) +
    adultFly(314, 86) +
    lab(100, 198, 'đẻ ở khe hở', 'egg slot', BROWN) +
    lab(300, 198, 'vòng ~45 ngày', '~45-day cycle', BLUE),
    240
  );

  var figMatter = card(
    rect(22, 22, 156, 136, '#f0fdf4', GREEN, 2, 10) +
    rect(46, 98, 108, 28, '#dcfce7', GREEN, 1.6, 5) +
    larva(80, 112, false, 0.9) + larva(118, 112, false, 0.9) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(222, 22, 156, 136, '#fff7ed', AMBER, 2, 10) +
    larva(270, 74, true, 1) +
    rect(254, 108, 92, 24, '#78350f', DARK, 1.6, 4) +
    path('M334,76 Q340,62 334,48', RED, 2.4) +
    lab(100, 198, 'ăn vỏ rau', 'eats organics', GREEN) +
    lab(300, 198, 'thân, bã, khí', 'body, frass, gas', BROWN),
    240
  );

  /* ---------- Chain 2 (BEFORE c2): food chain, energy, bin problems ---------- */
  var figFoodChain = card(
    rect(16, 22, 368, 136, '#f0fdf4', GREEN, 2, 10) +
    dot(64, 88, 18, '#86efac', GREEN) +
    go(90, 88, 122, 88, GREEN, 4) +
    larva(152, 88, false, 1.15) +
    go(182, 88, 214, 88, AMBER, 4) +
    ellipse(254, 88, 24, 12, '#fde68a', AMBER, 1.8) +
    go(286, 88, 316, 88, BLUE, 4) +
    rect(322, 66, 44, 44, '#78350f', DARK, 1.6, 6) +
    lab(100, 198, 'chất về đất', 'matter cycles', GREEN) +
    lab(300, 198, 'hao hụt dần', 'energy drops', RED),
    240
  );

  var figWetBin = card(
    rect(22, 22, 156, 136, '#eff6ff', BLUE, 2, 10) +
    rect(46, 56, 108, 86, '#ffffff', LINE, 2, 5) +
    rect(48, 102, 104, 38, '#93c5fd', BLUE, 1.4, 3) +
    larva(54, 72, false, 0.75) + larva(146, 72, false, 0.75) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(222, 22, 156, 136, '#fef2f2', RED, 2, 10) +
    rect(246, 56, 108, 86, '#ffffff', LINE, 2, 5) +
    rect(248, 82, 104, 58, '#dcfce7', GREEN, 1.4, 3) +
    dot(280, 68, 4, RED) + dot(304, 62, 4, RED) + dot(326, 68, 4, RED) +
    lab(100, 198, 'ngập: bí khí', 'wet: no air', BLUE) +
    lab(300, 198, 'dồn rác: thối', 'overfed: rots', RED),
    240
  );

  /* ---------- Chain 3 (AFTER c2): real measured numbers ---------- */
  var figRealNum = card(
    lab(200, 26, 'Số đo từ các nghiên cứu', 'Measured in studies', BLUE) +
    rect(12, 62, 376, 58, '#f0fdf4', GREEN, 1.8, 8) +
    lab(200, 88, '65,5–78,9% · 500–900', '65.5–78.9% · 500–900', GREEN) +
    rect(12, 130, 376, 58, '#fff7ed', AMBER, 1.8, 8) +
    lab(200, 156, '1 kg ăn ~3 kg/ngày', '1 kg eats ~3 kg/day', BROWN),
    206
  );

  /* ---------- Summary diagram ---------- */
  var figSummary = card(
    compostBin(34, 24) +
    path('M200,20 V118', '#cbd5e1', 2) +
    adultFly(296, 64) +
    path('M20,136 H380', '#cbd5e1', 2) +
    path('M200,144 V264', '#cbd5e1', 2) +
    lab(100, 174, 'ấu trùng ăn', 'larvae eat', GREEN) +
    lab(300, 174, 'lớn không ăn', 'adults skip', BLUE) +
    lab(100, 232, 'chất về đất', 'matter cycles', BROWN) +
    lab(300, 232, 'thoáng, ráo', 'airy, not wet', RED),
    274
  );

  /* ---------- Question figures (neutral, no answers leaked) ---------- */
  var figC1 = card(
    rect(22, 26, 156, 130, SKY, SLATE, 2, 10) +
    rect(46, 56, 108, 22, '#fde68a', BROWN, 1.8, 4) +
    dot(68, 94, 4, BLUE) + dot(100, 102, 4, BLUE) + dot(132, 94, 4, BLUE) +
    rect(46, 122, 108, 22, '#dcfce7', GREEN, 1.4, 4) +
    go(188, 90, 224, 90, SURF, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'gỗ ướt: sao vắng lứa mới?', 'wet slat: why no larvae?', BLUE),
    244
  );

  var figC2 = card(
    rect(22, 26, 156, 130, '#eff6ff', BLUE, 2, 10) +
    rect(44, 56, 112, 86, '#ffffff', LINE, 2, 5) +
    rect(46, 104, 108, 36, '#93c5fd', BLUE, 1.4, 3) +
    larva(54, 72, false, 0.8) + larva(144, 72, false, 0.8) +
    go(188, 90, 224, 90, BLUE, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'thùng đọng nước: làm gì?', 'flooded bin: fix first?', RED),
    244
  );

  var figP1 = card(
    rect(16, 36, 98, 108, '#fff7ed', AMBER, 2, 10) +
    ellipse(65, 92, 24, 9, '#f97316', BROWN, 1.6) +
    go(118, 90, 144, 90, GREEN, 4) +
    rect(148, 36, 102, 108, '#f0fdf4', GREEN, 2, 10) +
    larva(199, 92, false, 1.2) +
    go(254, 90, 280, 90, BLUE, 4) +
    rect(284, 36, 100, 108, SKY, BLUE, 2, 10) +
    ellipse(334, 92, 24, 12, '#93c5fd', BLUE, 1.8) +
    lab(200, 198, 'năng lượng đi thế nào?', 'how does energy move?', BLUE),
    244
  );

  var figP2 = card(
    rect(22, 26, 156, 130, '#ffffff', SLATE, 2, 10) +
    rect(46, 56, 108, 78, '#f8fafc', LINE, 1.8, 5) +
    rect(52, 114, 96, 16, '#dcfce7', GREEN, 1.2, 3) +
    larva(98, 102, false, 1) +
    go(188, 90, 224, 90, RED, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'bạn Phúc nhầm ở đâu?', 'where is Phuc wrong?', RED),
    244
  );

  var figP3 = card(
    rect(22, 26, 156, 130, SKY, SLATE, 2, 10) +
    compostBin(28, 54) +
    go(188, 90, 224, 90, AMBER, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'bắt hết lứa nâu: sau đó?', 'take all dark ones: then?', BROWN),
    244
  );

  var figP4 = card(
    rect(14, 18, 178, 62, SKY, SURF, 2, 10, ' class="p4-tile"') +
    lab(103, 44, 'Rác: 30 kg', 'Scraps: 30 kg', BLUE) +
    rect(208, 18, 178, 62, '#f8fafc', SLATE, 2, 10, ' class="p4-tile"') +
    lab(297, 44, 'Tổng: 8 kg', 'Total: 8 kg', INK) +
    rect(14, 94, 178, 62, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(103, 120, '1 kg ăn 3 kg', '1 kg → 3 kg', BROWN) +
    rect(208, 94, 178, 62, '#fef2f2', RED, 2, 10, ' class="p4-tile"') +
    lab(297, 120, 'Thừa: ? kg', 'Left: ? kg', RED) +
    lab(200, 196, 'Mỗi ngày thừa ? kg', 'Uneaten each day: ? kg', RED),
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
    lab(200, 26, 'Bốn thùng nuôi (giả sử)', 'Four bins (assumed)', BLUE) +

    rect(4, 62, 74, 50, SKY, SLATE, 2, 6) + lab(41, 82, 'Mã', 'Bin', INK) +
    rect(82, 62, 156, 50, SKY, SLATE, 2, 6) + lab(160, 82, 'Ăn (kg)', 'Eaten', INK) +
    rect(242, 62, 154, 50, SKY, SLATE, 2, 6) + lab(319, 82, 'Ẩm (%)', 'Moist', INK) +

    rect(4, 118, 74, 48, '#ffffff', SLATE, 2, 6, ' class="bin-row"') + same(41, 149, 'A', INK, 22) +
    rect(82, 118, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 149, '9', INK, 22) +
    rect(242, 118, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 149, '92', INK, 22) +

    rect(4, 172, 74, 48, '#ffffff', SLATE, 2, 6, ' class="bin-row"') + same(41, 203, 'B', INK, 22) +
    rect(82, 172, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 203, '4', INK, 22) +
    rect(242, 172, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 203, '68', INK, 22) +

    rect(4, 226, 74, 48, '#ffffff', SLATE, 2, 6, ' class="bin-row"') + same(41, 257, 'C', INK, 22) +
    rect(82, 226, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 257, '10', INK, 22) +
    rect(242, 226, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 257, '70', INK, 22) +

    rect(4, 280, 74, 48, '#ffffff', SLATE, 2, 6, ' class="bin-row"') + same(41, 311, 'D', INK, 22) +
    rect(82, 280, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 311, '5', INK, 22) +
    rect(242, 280, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 311, '90', INK, 22) +

    lab(200, 360, 'Thùng nào đạt cả hai?', 'Which bin fits both?', RED),
    400
  );

  var figA1 = card(
    rect(16, 26, 114, 130, '#fef2f2', RED, 2, 10) +
    rect(34, 78, 78, 52, '#ffffff', LINE, 1.6, 5) +
    dot(60, 108, 6, AMBER) + dot(84, 108, 6, RED) +
    rect(142, 26, 114, 130, '#f0fdf4', GREEN, 2, 10) +
    rect(160, 78, 78, 52, '#ffffff', LINE, 1.6, 5) +
    larva(198, 108, false, 1) +
    rect(268, 26, 116, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(326, 104, '?', RED, 36) +
    lab(200, 198, 'khác nhau vì đâu?', 'why the difference?', RED),
    244
  );

  var figA2 = card(
    rect(22, 26, 156, 130, '#ffffff', SLATE, 2, 10) +
    ellipse(68, 94, 24, 10, '#facc15', AMBER, 1.8) +
    ellipse(134, 94, 24, 12, '#86efac', GREEN, 1.8) +
    go(188, 90, 224, 90, SURF, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'thử vỏ chuối và dưa?', 'fair banana vs melon test?', AMBER),
    244
  );

  var figA3 = card(
    rect(16, 26, 112, 130, '#f0fdf4', GREEN, 2, 10) +
    adultFly(70, 92) +
    rect(144, 26, 112, 130, '#ffffff', SLATE, 2, 10) +
    ellipse(200, 106, 36, 12, '#ffffff', SLATE, 1.8) +
    rect(272, 26, 112, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(328, 104, '?', RED, 36) +
    lab(200, 198, 'giải thích cho hàng xóm?', 'explain to the neighbour?', BLUE),
    244
  );

  var altAdult = q('Bên trái là ruồi lính đen trưởng thành thân mảnh dài chỉ uống giọt nước; bên phải là ấu trùng trắng ngà đang ăn và con nâu đen ngừng ăn.',
    'Left shows a slender black adult drinking water; right shows pale feeding larvae and a dark brown prepupa.');
  var altCycle = q('Vòng đời khoảng 45 ngày: trứng vàng nhạt trong khe khô, ấu trùng trắng ngà, ấu trùng nâu đen, rồi ruồi trưởng thành.',
    'Roughly 45-day cycle: pale eggs in a dry slot, pale feeding larva, dark brown prepupa, then slender adult fly.');
  var altMatter = q('Bên trái ấu trùng ăn lớp vỏ rau hữu cơ; bên phải tạo thành cơ thể ấu trùng, bã nâu tơi và khí, nhiệt.',
    'Left shows larvae eating organic peels; right shows larva body, crumbly brown frass, gas and heat.');
  var altFoodChain = q('Chuỗi rau sang ấu trùng sang gà cá và bã quay lại đất: chất quay vòng còn năng lượng giảm dần qua mỗi bậc.',
    'Chain from plants to larvae to fish/poultry and frass back to soil: matter cycles while energy drops at each step.');
  var altWetBin = q('Bên trái thùng ngập nước làm ấu trùng bò lên thành tránh thiếu khí; bên phải thùng quá đầy rác nên bốc mùi.',
    'Left shows a flooded bin with larvae climbing walls for air; right shows an overfilled, smelly bin.');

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
    id: 'b8-soldier-fly',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng sinh học lớp 8. Ai cũng đuổi ruồi khỏi bếp, vậy sao có loài ruồi lại được mời về thùng dọn vỏ rau quả?',
      'Grade 8 biology extension. Everyone shoos flies from the kitchen — why invite one kind of fly to clean up vegetable scraps?'),
    terms: [
      q('hệ sinh thái', 'ecosystem'),
      q('chất hữu cơ', 'organic matter'),
      q('sinh vật sản xuất', 'producer'),
      q('sinh vật tiêu thụ', 'consumer'),
      q('sinh vật phân giải', 'decomposer'),
      q('chuỗi thức ăn', 'food chain'),
      q('trao đổi chất', 'metabolism'),
      q('vòng đời', 'life cycle'),
      q('biến thái', 'metamorphosis')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Báo Thanh Niên', verified: '2026-12-31', title: q('Nuôi ruồi lính đen trong thành phố', 'Raising black soldier flies in the city (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=UjcMUcsHmgc' },
      { kind: 'video', lang: 'en', source: 'NBC10 Philadelphia', verified: '2026-12-31', title: q('Đại học Delaware dùng ruồi xử lí thức ăn thừa (tiếng Anh)', 'University of Delaware researchers turn to flies to tackle food waste'), url: 'https://www.youtube.com/watch?v=v0x5LL-hKEc' }
    ],
    steps: {
      hook: {
        scenario: q('Trên sân thượng một nhà phố có chiếc thùng nắp lưới. Mỗi tối người lớn đổ vỏ rau quả vào. Vài hôm sau vỏ rau vơi hẳn, còn trong cái hũ khô bên ngoài có những con ấu trùng nâu đen tự bò ra. Ai thấy cũng ngạc nhiên: ruồi mà cũng nuôi sao?',
          'On a city rooftop sits a bin with a mesh lid. Each night adults tip in vegetable peels. Days later the peels shrink sharply while dark-brown larvae crawl into a dry jar outside. Neighbours ask: why on earth raise flies?'),
        prompt: q('Con đoán vì sao loài ruồi lính đen này lại được nuôi để dọn vỏ rau quả ngay ở nhà phố?',
          'Why do you guess black soldier flies are raised to handle kitchen scraps even in a city home?'),
        figure: { svg: figHook, alt: q('Bên trái là thùng chứa vỏ rau quả có máng dẫn ấu trùng nâu đen sang hũ khô; bên phải là con ruồi lính đen mảnh màu đen tránh mâm cơm.',
          'Left shows a scrap bin with a ramp leading dark larvae to a dry jar; right shows a slender black adult fly ignoring a plate of food.') },
        options: [
          { text: q('Con trưởng thành ăn rác nhanh hơn nhiều nên dọn sạch cả sân thượng', 'Adult flies eat kitchen scraps much faster and sweep the whole rooftop') },
          { text: q('Ấu trùng ăn vỏ rau quả, còn ruồi trưởng thành không bu mâm cơm', 'Larvae eat the peels while adult flies do not swarm household meals') },
          { text: q('Loài ruồi này sống suốt đời dưới nước nên chẳng bao giờ bay ra ngoài', 'This fly lives underwater for life and never flies out into the air') }
        ],
        answer: 1,
        reveal: q('Ruồi lính đen có sẵn trong tự nhiên ở nước ta, thân dài mảnh khoảng 12–20 mm, hơi giống ong. **Ấu trùng** mới là chặng ăn mạnh vỏ rau quả, còn con trưởng thành không ăn thức ăn nên không bu mâm cơm như ruồi nhà.',
          'Black soldier flies live naturally here, 12–20 mm long and slender like wasps. **Larvae** do all the eating, while adults do not eat solid food and do not swarm meals like houseflies.')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều là thùng mẫu giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cases in Game 1 use an assumed sample bin. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'b8-soldier-fly/lab',
        tasks: [
          { id: 'b8kv-t1', auto: true, text: q('Mở Rác vơi nhanh hơn hay chậm hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Do scraps shrink faster or slower? Get 4 cases right on the first guess.') },
          { id: 'b8kv-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8kv-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những thay đổi nào làm rác vơi nhanh hơn, chậm hơn hay giữ nguyên?', 'Answer for yourself, then tick: in Game 1, which changes made scraps shrink faster, slower, or stay the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vòng đời và cách ấu trùng biến vỏ rau thành chất có ích', 'Life cycle and how larvae turn scraps into useful matter'),
            items: [
              { svg: figAdult, alt: altAdult,
                text: q('Ruồi trưởng thành sống 5–9 ngày, chỉ uống nước nhờ chất dự trữ nên không bu mâm cơm.', 'Adults live 5–9 days drinking water only on larval reserves, so they skip meals.') },
              { svg: figCycle, alt: altCycle,
                text: q('Ruồi cái đẻ 500–900 trứng vào khe hở; trứng nở 4 ngày, ấu trùng ăn 13–18 ngày, cả vòng ~45 ngày.', 'Females lay 500–900 eggs in slots; larvae eat 13–18 days in a ~45-day cycle.') },
              { svg: figMatter, alt: altMatter,
                text: q('Ấu trùng ăn vỏ rau tạo cơ thể, khí, nhiệt và bã vụn cho vi sinh vật đất phân giải.', 'Larvae turn peels into body mass, gas, heat and crumbly frass for soil microbes.') }
            ]
          },
          {
            type: 'check',
            question: mc('b8kv-c1', 'explain',
              q('Giả sử người nuôi treo thanh gỗ có khe ngay trên lớp rác nhưng ngày nào cũng tưới ướt sũng thanh gỗ. Mấy tuần liền không có lứa ấu trùng mới. Vì sao?',
                'Suppose a keeper hangs a slotted wooden slat over the scraps yet sprays the slat soaking wet daily. Weeks pass with no new larvae. Why?'),
              [
                [q('Thanh gỗ ướt làm vỏ rau bên dưới mất hết chất hữu cơ nên ấu trùng bỏ đi', 'The wet slat strips organic matter from the peels below so larvae leave'),
                  q('Nước tưới lên thanh gỗ có làm mất chất hữu cơ trong lớp vỏ rau hay ảnh hưởng tới khâu đẻ trứng?', 'Does spraying the wooden slat remove food below, or affect where females lay eggs?')],
                [q('Ruồi cái chỉ đẻ trứng vào khe khô gần rác nên tránh thanh gỗ ướt sũng', 'Females lay eggs only in dry slots near scraps, avoiding the wet slat'),
                  q('Ruồi lính đen cái cần khe khô ở gần nguồn thức ăn để đẻ trứng; thanh gỗ luôn ướt sũng khiến chúng không đẻ.', 'Female black soldier flies seek dry crevices near food; a soaking-wet slat stops them laying eggs.'), true],
                [q('Ấu trùng mới nở bị dính chặt vào lớp gỗ ướt nên không rơi xuống rác được', 'Newly hatched larvae stick to the wet wood and cannot drop onto scraps'),
                  q('Trước khi có ấu trùng nở ra thì ruồi cái có chịu đẻ trứng vào khe gỗ ướt sũng không?', 'Before any larvae can hatch, will a female even lay eggs inside a soaking-wet slot?')],
                [q('Nước tưới làm ruồi trưởng thành no quá nên ngừng tìm bạn để ghép đôi', 'The water spray fills up adult flies so they stop looking for mates'),
                  q('Ruồi trưởng thành vốn cần nước để uống; điều gì khiến thanh gỗ ướt làm mất hẳn lứa trứng mới?', 'Adults actually drink water; what stops eggs from appearing on a soaking-wet slat?')]
              ],
              q('Ruồi lính đen cái đẻ trứng vào các khe khô ở gần rác chứ không đẻ lên chỗ ướt. Ngày nào cũng tưới ướt sũng thanh gỗ khiến ruồi cái không đẻ trứng nên không có lứa ấu trùng mới.',
                'Female black soldier flies lay eggs in dry crevices near food, not on wet surfaces. Soaking the slat every day keeps females from laying eggs, so no new batch appears.'),
              { svg: figC1, alt: q('Thanh gỗ treo trên lớp rác nhỏ nước ướt sũng, chỉ mũi tên sang ô dấu hỏi vì sao mấy tuần không có lứa mới.', 'A dripping wet wooden slat over scraps points to a question mark box asking why no new larvae appear.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Ấu trùng ruồi lính đen là một loài giun?” Không. Chúng là con non của côn trùng biến thái, sau sẽ hoá nhộng rồi nở thành ruồi có cánh.', '“Are black soldier fly larvae worms?” No. They are insect larvae that pupate and emerge as winged flies.') },
          {
            type: 'chain',
            title: q('Chuỗi thức ăn, dòng năng lượng và nguyên nhân thùng hỏng', 'Food chain, energy flow, and why a bin goes wrong'),
            items: [
              { svg: figFoodChain, alt: altFoodChain,
                text: q('Rau → ấu trùng → gà, cá; bã → đất → rau. Chất quay vòng, năng lượng giảm qua mỗi bậc.', 'Plants → larvae → fish/poultry; frass → soil → plants. Matter cycles while energy drops each step.') },
              { svg: figWetBin, alt: altWetBin,
                text: q('Ngập nước gây thiếu khí, bốc mùi; đổ dồn quá nhiều thì ăn không kịp nên rác thối.', 'Standing water cuts off air and smells; dumping too much at once outpaces the larvae, so it rots.') }
            ]
          },
          {
            type: 'check',
            question: mc('b8kv-c2', 'real-world',
              q('Giả sử sau cơn mưa tạt, thùng nuôi đọng nước, bốc mùi chua và ấu trùng bò dồn lên thành thùng. Người lớn nên làm gì trước?',
                'Suppose rain blows into the bin, leaving standing water, a sour smell and larvae climbing the walls. What should an adult do first?'),
              [
                [q('Tháo nước, trộn thêm lá khô vụn cho tơi thoáng rồi che mưa lại', 'Drain water, mix dry shredded leaves for air, then cover from rain'),
                  q('Tháo nước đọng và trộn lá khô vụn trả lại độ thoáng có không khí cho ấu trùng, che mưa để khỏi ngập lại.', 'Draining water and adding dry shredded leaves restores air and cuts odour, while covering stops rain.'), true],
                [q('Đổ thêm thật nhiều vỏ rau tươi vào cho đàn ấu trùng chịu ăn lại', 'Dump in lots of fresh vegetable peels so larvae start eating again'),
                  q('Thùng đang ngập nước thiếu không khí, đổ thêm rác ướt sẽ làm thoáng hơn hay càng thối nặng hơn?', 'When a bin is flooded and short of air, does adding more wet scraps aerate it or worsen rotting?')],
                [q('Đậy kín bưng nắp thùng lại để mùi chua không bay ra sân thượng', 'Seal the lid airtight so the sour smell cannot escape outside'),
                  q('Đậy kín bưng càng chặn không khí vào thùng; ấu trùng đang bò lên thành vì thiếu gì?', 'Sealing the lid blocks even more air — what are the climbing larvae desperately lacking?')],
                [q('Xịt nước hoa hay thuốc xịt phòng vào thùng cho hết mùi chua', 'Spray perfume or room freshener into the bin to hide the smell'),
                  q('Xịt hoá chất vào thùng có tháo được nước đọng và có an toàn cho đàn ấu trùng không?', 'Does spraying chemicals drain the standing water, and is it safe for the larvae inside?')]
              ],
              q('Đọng nước làm lớp rác thiếu không khí và bốc mùi nên ấu trùng phải bò lên thành thùng. Cần tháo nước, trộn thêm lá khô vụn cho tơi thoáng rồi che mưa.',
                'Standing water cuts off air and turns scraps sour, driving larvae up the walls. Draining water, mixing dry shredded leaves for airflow, and covering from rain fixes the cause.'),
              { svg: figC2, alt: q('Thùng đọng nước xanh làm ấu trùng bò dồn lên thành, chỉ mũi tên sang ô dấu hỏi nên làm gì trước.', 'A waterlogged bin with larvae climbing the walls points to a question mark box asking what to do first.') })
          },
          {
            type: 'chain',
            title: q('Những con số đo thật đã được ghi nhận', 'Real measurements reported in studies'),
            items: [
              { svg: figRealNum, alt: q('Số đo thật: rác giảm 65,5 đến 78,9 phần trăm khối lượng khô; 500 đến 900 trứng; Đà Nẵng 1 kg ấu trùng ăn khoảng 3 kg rác mỗi ngày.', 'Real figures: 65.5 to 78.9% dry waste reduction; 500 to 900 eggs; Da Nang 1 kg larvae eats ~3 kg/day.'),
                text: q('Ở Costa Rica: rác giảm 65,5–78,9% khối lượng khô; thực tế còn tuỳ loại rác và cách nuôi.', 'In Costa Rica, dry mass fell 65.5–78.9%; real rates vary by scrap type and setup.') },
              { svg: figMatter, alt: altMatter,
                text: q('Đà Nẵng: 1 kg ấu trùng ăn ~3 kg/ngày; Delaware thử 4 000 con xử lí ~4,5 kg/tuần.', 'In Da Nang, 1 kg eats ~3 kg/day; Delaware tested 4 000 larvae on ~4.5 kg/week.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Số đo thật: giảm 65,5–78,9% khối lượng khô (Costa Rica); 1 kg ấu trùng ăn ~3 kg/ngày (Đà Nẵng); 500–900 trứng/con cái.', 'Measured: 65.5–78.9% dry mass cut (Costa Rica); 1 kg eats ~3 kg/day (Da Nang); 500–900 eggs per female.') },
          { type: 'callout', kind: 'model', text: q('Mọi tình huống, phép tính, bảng bốn thùng nuôi trong câu hỏi và trò 1 đều là giả sử để luyện tập.', 'All stories, calculations, four-bin tables in exercises and Game 1 cases are assumed for practice.') },
          { type: 'callout', kind: 'warning', text: q('Việc nuôi và dọn thùng là của người lớn, cần đeo găng. Con chỉ quan sát, không thò tay vào rác; lỡ chạm thì rửa tay bằng xà phòng.', 'Adults handle and clean bins wearing gloves. Only observe and keep hands out of scraps; wash with soap if touched.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: ấu trùng ăn vỏ rau, ruồi trưởng thành không ăn, chất quay vòng, giữ thùng thoáng không ngập nước.', 'Summary diagram: larvae eat scraps, adults skip food, matter cycles, keep bin airy and dry.') },
        keyPoints: [
          { svg: figAdult, alt: altAdult, text: q('Ấu trùng ăn vỏ rau; ruồi trưởng thành chỉ uống nước, không bu cơm.', 'Larvae eat scraps; adults drink water only and skip meals.') },
          { svg: figCycle, alt: altCycle, text: q('Trứng ở khe khô; ấu trùng nâu đen ngừng ăn đi hoá nhộng.', 'Eggs sit in dry slots; dark larvae stop eating to pupate.') },
          { svg: figFoodChain, alt: altFoodChain, text: q('Vật chất quay vòng qua ấu trùng và đất, còn năng lượng giảm dần.', 'Matter cycles through larvae and soil while energy drops each step.') },
          { svg: figWetBin, alt: altWetBin, text: q('Giữ thùng thoáng, ẩm vừa, không ngập nước và tránh vỏ có thuốc.', 'Keep bins airy, moderately moist, unflooded and free of pesticides.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Bài Hệ sinh thái giúp nối vai trò sinh vật sản xuất, tiêu thụ, phân giải và dòng năng lượng trong chuỗi thức ăn.', 'Ecosystems connects producers, consumers, decomposers and energy flow along food chains.') },
          { lesson: 'b8-biosphere', note: q('Bài Sinh quyển mở rộng vòng tuần hoàn vật chất từ thùng ủ nhỏ ra các hệ sinh thái lớn trên Trái Đất.', 'The biosphere scales matter cycling from a small scrap bin to Earth’s major ecosystems.') }
        ]
      },
      practice: {
        questions: [
          mc('b8kv-p1', 'connect',
            q('Nối bài Hệ sinh thái. Xét chuỗi: cà rốt → ấu trùng ruồi lính đen → cá rô phi. Ấu trùng lấy năng lượng từ đâu và vì sao cá không nhận hết năng lượng trong cà rốt?',
              'Link to Ecosystems. Look at: carrots → black soldier fly larvae → tilapia. Where do larvae get energy, and why can tilapia not receive all energy from the carrots?'),
            [
              [q('Ấu trùng tự tạo năng lượng từ ánh nắng, còn cá chỉ ăn được vỏ ngoài', 'Larvae make energy from sunlight while fish only eat outer skins'),
                q('Ấu trùng sống trong thùng tối có quang hợp được như cây cà rốt không?', 'Can larvae living in a dark bin photosynthesise like carrot plants?')],
              [q('Ấu trùng lấy năng lượng từ đất; cá nhận đủ toàn bộ năng lượng đó', 'Larvae take energy from soil; tilapia receive all of that energy'),
                q('Trong chuỗi thức ăn, năng lượng có giữ nguyên 100% khi chuyển sang bậc tiếp theo không?', 'In a food chain, does 100% of energy stay intact as it moves to the next level?')],
              [q('Ấu trùng lấy từ cà rốt; phần lớn năng lượng dùng để sống và toả nhiệt', 'Larvae get it from carrots; much energy powers life and leaves as heat'),
                q('Ấu trùng lấy năng lượng từ chất hữu cơ trong cà rốt và tiêu hao phần lớn cho hoạt động sống, toả nhiệt nên truyền sang cá ít hơn.', 'Larvae take energy from carrots and spend much of it staying alive and releasing heat, passing less to fish.'), true],
              [q('Ấu trùng lấy năng lượng từ nước; phần dư bị cá nhả ra ngoài ao', 'Larvae take energy from water; tilapia spit the extra energy into ponds'),
                q('Nước lọc có chứa năng lượng hoá học nuôi lớn ấu trùng hay năng lượng đến từ chất hữu cơ trong cà rốt?', 'Does plain water supply growth energy, or does it come from organic matter in carrots?')]
            ],
            q('Ấu trùng nhận năng lượng hoá học từ chất hữu cơ trong cà rốt. Chúng dùng phần lớn để sống, di chuyển và toả nhiệt nên chỉ một phần nhỏ tích trong cơ thể và truyền sang cá rô phi.',
              'Larvae gain chemical energy from organic matter in carrots. Because they spend much of it living, moving and releasing heat, only a smaller share passes on to tilapia.'),
            { svg: figP1, alt: q('Chuỗi thức ăn ba ô nối mũi tên: cà rốt sang ấu trùng rồi sang cá rô phi, hỏi dòng năng lượng.', 'Three-step chain: carrot to larva to tilapia, asking how energy moves along it.') }),
          mc('b8kv-p2', 'find-error',
              q('Bạn Phúc nói: “Đổ 10 kg vỏ rau cho ấu trùng ăn hết thì đàn ấu trùng phải nặng thêm đúng 10 kg.” Bạn Phúc nhầm ở đâu?', 'Phuc says: “If larvae eat 10 kg of peels, the group must get exactly 10 kg heavier.” Where is Phuc wrong?'),
            [
              [q('Đàn phải nặng thêm hơn 10 kg vì ấu trùng còn lớn lên mỗi ngày', 'They gain more than 10 kg, because larvae also grow bigger every day'),
                q('Ấu trùng lấy chất để lớn từ đâu, ngoài chính vỏ rau chúng ăn?', 'Where would the extra matter come from, besides the peels they eat?')],
              [q('Đàn không nặng thêm chút nào vì thức ăn chỉ cho năng lượng', 'They gain nothing at all, because food only gives energy'),
                q('Nếu vậy, con ấu trùng bé xíu lớn lên nhờ chất nào?', 'Then what is a tiny larva built from as it grows?')],
              [q('10 kg vỏ rau đã tự biến mất, nên không thể tính được', 'The 10 kg simply vanished, so nothing can be worked out'),
                q('Chất có tự mất đi không, hay chuyển sang dạng khác?', 'Does matter just disappear, or does it change into another form?')],
              [q('Chỉ một phần thành thân ấu trùng, phần khác là khí, hơi nước và bã', 'Only part becomes larvae; the rest leaves as gas, water vapour and frass'),
                q('Một phần chất dùng để sống nên thải ra khí và hơi nước, một phần còn lại là bã.', 'Some matter is used for living and leaves as gas and vapour; some is left as frass.'), true]
            ],
            q('Chất không mất đi mà chia ra nhiều nơi: một phần thành thân ấu trùng, một phần thành khí carbon dioxide và hơi nước khi chúng hô hấp, phần còn lại là bã. Vì vậy đàn nặng thêm ít hơn 10 kg.', 'Matter is not lost but shared out: some builds larvae, some leaves as carbon dioxide and water vapour as they respire, and the rest is frass. So the group gains less than 10 kg.'),
            { svg: figP2, alt: q('Thùng vỏ rau có ấu trùng, mũi tên sang ô dấu hỏi xem lời bạn Phúc nhầm ở đâu.', 'A bin of peels with a larva and an arrow to a question mark box asking where Phuc is wrong.') }),
          mc('b8kv-p3', 'what-if',
            q('Giả sử người nuôi bắt sạch ấu trùng ngay khi chúng vừa đổi nâu và bò ra hũ, lứa nào cũng không chừa con nào. Vài tháng sau thùng ra sao?',
              'Suppose a keeper harvests every single larva as soon as it turns dark brown and crawls into the jar, leaving none behind. Months later, what happens?'),
            [
              [q('Không có ruồi nở ra đẻ trứng nên đàn cạn dần nếu không có ruồi ngoài vào', 'No adults emerge to lay eggs so larvae run out unless wild flies arrive'),
                q('Không chừa con nào hoá nhộng thành ruồi trưởng thành thì sẽ không có lứa trứng mới bổ sung từ đàn trong thùng.', 'With zero larvae left to pupate into adults, no new eggs come from the bin unless wild flies enter.'), true],
              [q('Các ấu trùng trắng ngà trong thùng sẽ tự đẻ trứng thay cho ruồi trưởng thành', 'The pale larvae inside will lay eggs themselves instead of adult flies'),
                q('Trong vòng đời biến thái của ruồi lính đen, con non hay con trưởng thành mới sinh sản đẻ trứng?', 'In this insect life cycle, can young larvae lay eggs, or only adult flies?')],
              [q('Thùng càng đông hơn vì bớt đi những con nâu đen tranh phần vỏ rau quả', 'The bin gets even more crowded since dark larvae stop competing for peels'),
                q('Những con nâu đen vốn đã ngừng ăn; nếu không con nào kịp hoá thành ruồi thì lứa mới lấy từ đâu?', 'Dark larvae had already stopped eating; if none become adults, where would the next generation come from?')],
              [q('Vỏ rau tự hoá thành ấu trùng mới nên thùng vẫn chạy y hệt như cũ', 'Peels turn into new larvae on their own so the bin runs just as before'),
                q('Ấu trùng nở ra từ trứng do ruồi cái đẻ hay có thể tự sinh ra từ vỏ rau quả?', 'Do larvae hatch from eggs laid by female flies, or magically spring from vegetable peels?')]
            ],
            q('Nếu bắt sạch mọi con nâu đen, không có con nào hoá nhộng thành ruồi trưởng thành để giao phối và đẻ trứng. Trừ khi ruồi tự nhiên bên ngoài bay tới đẻ, thùng sẽ hết dần ấu trùng mới.',
              'Harvesting every dark larva leaves none to pupate into adults and lay eggs. Unless wild flies fly in from outside to lay eggs, the bin gradually runs out of new larvae.'),
            { svg: figP3, alt: q('Thùng nuôi có ấu trùng nâu đen bò vào hũ ngoài, chỉ mũi tên sang ô dấu hỏi nếu bắt sạch không chừa con nào.', 'A bin with dark larvae crawling into the jar points to a question mark box asking what happens if all are taken.') }),
          {
            id: 'b8kv-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử bếp bỏ 30 kg vỏ rau mỗi ngày. Thùng có 8 kg ấu trùng, một phần tư đã đổi nâu ngừng ăn. Mỗi kg còn ăn tiêu thụ 3 kg mỗi ngày. Còn thừa bao nhiêu kg?',
              'Suppose a kitchen discards 30 kg of peels daily. The bin holds 8 kg of larvae, one quarter dark and not eating. Each feeding kg eats 3 kg daily. How many kg remain uneaten each day?'),
            figure: { svg: figP4, alt: q('Bốn ô số giả sử: rác 30 kg mỗi ngày, 8 kg ấu trùng với 1/4 đã ngừng ăn, mỗi kg ăn 3 kg, hỏi thừa bao nhiêu kg.', 'Four assumed tiles: 30 kg/day scraps, 8 kg larvae with 1/4 stopped, 1 kg eats 3 kg, asking kg left.') },
            answer: 12, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 18, feedback: q('18 kg là lượng vỏ rau mà đàn ấu trùng ăn hết trong ngày. Đề hỏi lượng còn thừa cơ mà?', '18 kg is the amount eaten in a day. Did the question ask for the eaten part or the uneaten part?') },
              { value: 6, feedback: q('Con vừa tính cả 8 kg đều đang ăn. Có 1/4 số ấu trùng đã đổi nâu và ngừng ăn rồi nhé?', 'You counted all 8 kg as still eating. Remember 1/4 have already turned dark and stopped eating?') },
              { value: 24, feedback: q('24 kg là mức ăn nếu cả 8 kg đều ăn. Đề vừa có 1/4 ngừng ăn, vừa hỏi phần rác còn thừa đấy?', '24 kg assumes all 8 kg still eat — and remember to subtract the eaten amount from 30 kg?') }
            ],
            wrongFeedback: q('Con tìm xem còn bao nhiêu kg ấu trùng đang ăn, nhân với 3 kg rồi lấy 30 kg trừ đi nhé?', 'Find how many kg of larvae are still eating, multiply by 3 kg, then subtract from 30 kg?'),
            hint: q('Lấy 3/4 của 8 kg để ra số kg ấu trùng đang ăn, nhân 3 ra lượng ăn được, rồi trừ khỏi 30 kg.', 'Take 3/4 of 8 kg for feeding larvae, multiply by 3 for scraps eaten, then subtract from 30 kg.'),
            explain: q('Số ấu trùng còn ăn là 8 × 3/4 = 6 kg. Mỗi ngày đàn ăn hết 6 × 3 = 18 kg, nên còn thừa 30 − 18 = 12 kg.',
              'Feeding larvae weigh 8 × 3/4 = 6 kg. Each day they eat 6 × 3 = 18 kg, leaving 30 − 18 = 12 kg uneaten.')
          },
          {
            id: 'b8kv-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng nối tiếp nhau trong vòng đời của một con ruồi lính đen.',
              'Put these five stages in the life cycle of one black soldier fly in order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty boxes numbered 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Trứng nằm trong khe gỗ khô', 'Eggs rest inside a dry wooden crevice') },
              { text: q('Con non trắng ngà chui vào lớp vỏ rau quả', 'Pale young larvae crawl into the vegetable peels') },
              { text: q('Lớn lên nhờ ăn suốt ngày đêm', 'They grow fast by eating day and night') },
              { text: q('Đổi màu nâu đen và bò lên máng khô', 'They turn dark brown and crawl up the dry ramp') },
              { text: q('Vỏ nứt ra, con ruồi có cánh bay đi', 'The shell splits open and a winged fly flies out') }
            ],
            wrongFeedback: q('Con soát từng cặp chặng liền nhau: trứng phải nở trước khi con non ăn và đổi nâu bò ra chứ?', 'Check each neighbouring pair: must eggs hatch before young larvae eat, turn dark and emerge?'),
            hint: q('Bắt đầu từ khi còn là trứng trong khe gỗ khô và kết thúc khi con trưởng thành có cánh bay đi.', 'Start as eggs in the dry crevice and end when the winged adult flies away.'),
            explain: q('Vòng đời đi lần lượt từ trứng trong khe khô, nở ra con non trắng ngà chui vào vỏ rau, ăn lớn lên, đổi nâu đen bò lên máng khô hoá nhộng rồi nở thành ruồi có cánh.',
              'The life cycle runs from eggs in a dry slot, to pale young larvae entering peels, growing by eating, turning dark brown up the dry ramp, and emerging as a winged fly.')
          },
          mc('b8kv-p6', 'real-world',
            q('Bảng giả sử ghi bốn thùng nuôi theo lượng rác ăn mỗi ngày (kg) và độ ẩm lớp rác (%). Cần ăn ít nhất 7 kg mỗi ngày và độ ẩm từ 60% đến 75% thì chọn thùng nào?',
              'This assumed table lists four bins by scraps eaten daily (kg) and moisture (%). Needing at least 7 kg/day and moisture from 60% to 75%, which bin fits?'),
            [
              [q('Thùng A vì ăn tới 9 kg mỗi ngày và độ ẩm cao giúp rác rất mềm', 'Bin A because it eats 9 kg daily and high moisture softens peels'),
                q('Thùng A đạt mốc 9 kg mỗi ngày, nhưng độ ẩm 92% có nằm trong khoảng 60% đến 75% không?', 'Bin A meets 9 kg/day, yet is 92% moisture within the 60% to 75% range?')],
              [q('Thùng B vì độ ẩm 68% nằm gọn giữa khoảng yêu cầu, rất thoáng', 'Bin B because 68% moisture sits neatly inside the target range'),
                q('Thùng B có độ ẩm 68% đạt chuẩn, nhưng lượng rác ăn 4 kg có đạt mốc ít nhất 7 kg không?', 'Bin B has 68% moisture, yet does eating 4 kg/day meet the 7 kg minimum?')],
              [q('Thùng C vì ăn 10 kg mỗi ngày và độ ẩm 70%, đạt cả hai mốc', 'Bin C with 10 kg daily and 70% moisture, meeting both targets'),
                q('Thùng C ăn 10 kg (đạt ít nhất 7 kg) và độ ẩm 70% (trong khoảng 60%–75%), đạt cả hai điều kiện.', 'Bin C eats 10 kg/day (at least 7) at 70% moisture (within 60%–75%), meeting both rules.'), true],
              [q('Thùng D vì ăn 5 kg mỗi ngày vừa phải và độ ẩm 90% đỡ bị khô', 'Bin D because 5 kg daily is steady and 90% moisture avoids drying'),
                q('Con đối chiếu cả hai số của thùng D (5 kg và 90%) với mốc ít nhất 7 kg và 60%–75% nhé?', 'Check both numbers for Bin D (5 kg and 90%) against at least 7 kg and 60%–75%?')]
            ],
            q('Thùng C ăn 10 kg mỗi ngày (đạt ít nhất 7 kg) và độ ẩm 70% (nằm trong 60%–75%). Thùng A quá ướt (92%), thùng B ăn quá ít (4 kg), còn thùng D trượt cả hai.',
              'Bin C eats 10 kg/day (at least 7) at 70% moisture (within 60%–75%). Bin A is too wet (92%), Bin B eats too little (4 kg), and Bin D misses both.'),
            { svg: figP6, alt: q('Bảng giả sử bốn thùng: A 9 kg và 92%; B 4 và 68%; C 10 và 70%; D 5 và 90%; hỏi thùng nào đạt cả hai.', 'Assumed table of four bins: A 9 kg and 92%; B 4 and 68%; C 10 and 70%; D 5 and 90%; asks which fits both.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế về nguyên nhân ấu trùng chết hàng loạt, thiết kế phép thử công bằng giữa hai loại vỏ quả và giải thích lễ phép cho hàng xóm. Các tình huống đều là giả sử.',
          'Three real-world cases on a sudden larval die-off, a fair comparison of two peel types, and a polite explanation for a neighbour. All scenarios are assumed.'),
        questions: [
          mc('b8kv-a1', 'real-world',
            q('Giả sử hai thùng giống hệt nhau, cùng số ấu trùng. Thùng vỏ quả chợ chưa rửa chết hàng loạt sau một đêm, thùng vỏ vườn nhà thì khoẻ. Nghi gì trước và kiểm sao?',
              'Suppose two identical bins hold equal larvae. One given unwashed market fruit peels dies off overnight while the home-garden peel bin thrives. What do you suspect first and how do you check?'),
            [
              [q('Nghi thùng chợ bị thiếu nắng; đem cả hai thùng phơi nắng trưa để kiểm', 'Suspect the market bin lacked sunlight; place both bins in midday sun'),
                q('Ấu trùng vốn thích chỗ râm mát và cả hai thùng đặt giống hệt nhau. Khác biệt duy nhất giữa hai thùng là gì?', 'Larvae prefer shade and both bins sat in the same spot. What was the only difference between them?')],
              [q('Nghi ấu trùng thùng chợ tới tuổi hoá nhộng; chờ thêm vài tuần xem sao', 'Suspect market larvae reached pupation; wait several weeks to check'),
                q('Ấu trùng sắp hoá nhộng thì đổi màu nâu và tự bò ra hũ khô, có chết hàng loạt ngay trong một đêm không?', 'Do pupating larvae die all at once overnight, or turn dark brown and crawl out alive?')],
              [q('Nghi vỏ quả chợ ngọt quá làm ấu trùng no; thử giảm bớt một nửa lượng vỏ', 'Suspect market peels were too sweet; cut the peel amount in half'),
                q('Vỏ quả ngọt hơn có giết chết cả đàn sau một đêm không, hay trên vỏ quả chưa rửa có thể còn chất độc gì?', 'Would sweeter peels kill an entire batch overnight, or could unwashed peels carry a toxic residue?')],
              [q('Nghi vỏ quả chợ còn dư thuốc trừ sâu; thử lại bằng mẻ nhỏ vỏ đã rửa kĩ', 'Suspect pesticide residue on market peels; retest a small washed batch'),
                q('Hai thùng chỉ khác nguồn vỏ, nên nghi ngay thuốc trừ sâu bám ngoài vỏ chưa rửa và kiểm chứng bằng mẻ nhỏ vỏ đã rửa sạch.', 'Since only the peel source differed, suspect pesticide residue and verify with a small batch of thoroughly washed peels.'), true]
            ],
            q('Hai thùng giống hệt nhau, chỉ khác nguồn vỏ quả chưa rửa, nên nguyên nhân đáng nghi nhất là dư lượng thuốc trừ sâu bám trên vỏ chợ. Cần rửa kĩ vỏ rồi thử trên một mẻ nhỏ riêng biệt trước khi cho cả đàn ăn.',
              'With everything else identical, pesticide residue on the unwashed market peels is the top suspect. Wash peels thoroughly and test a small separate batch before feeding the main bin.'),
            { svg: figA1, alt: q('Hai thùng giống nhau nhưng thùng vỏ quả chợ chết hàng loạt còn thùng vỏ vườn nhà khoẻ mạnh, chỉ sang ô dấu hỏi.', 'Two identical bins: unwashed market peels show die-off while home peels thrive, pointing to a question mark box.') }),
          mc('b8kv-a2', 'real-world',
            q('Giả sử con muốn biết ấu trùng ăn vỏ chuối hay vỏ dưa nhanh hơn và nhờ người nuôi làm thử. Bày phép thử thế nào cho công bằng?',
              'Suppose you want to know whether larvae eat banana peels or melon rinds faster, with a keeper running the test. How do you make it fair?'),
            [
              [q('Cho thùng vỏ chuối nhiều ấu trùng hơn vì vỏ chuối thường mềm hơn vỏ dưa', 'Put more larvae in the banana bin because banana peels feel softer'),
                q('Nếu hai thùng có số lượng ấu trùng khác nhau thì kết quả nhanh hơn còn nói lên riêng loại vỏ không?', 'With different numbers of larvae, can you still tell which peel type they eat faster?')],
              [q('Giữ cùng số, tuổi ấu trùng, cùng khối lượng vỏ, độ ẩm, thời gian; cân phần dư', 'Match larva count, age, peel mass, moisture and time; weigh leftovers'),
                q('Giữ giống mọi yếu tố khác, chỉ khác loại vỏ rồi cân phần còn lại sau cùng thời gian mới so sánh công bằng.', 'Matching every other variable while varying only peel type and weighing leftovers gives a fair comparison.'), true],
              [q('Đặt thùng vỏ dưa ngoài trời ấm còn thùng vỏ chuối trong phòng máy lạnh', 'Keep the melon bin outside in warmth and the banana bin in cool AC'),
                q('Nhiệt độ khác nhau làm tốc độ ăn của ấu trùng thay đổi mạnh; vậy hai thùng nên đặt ở đâu?', 'Temperature strongly changes feeding speed — where should both test bins be placed?')],
              [q('Đổ chung cả vỏ chuối lẫn vỏ dưa vào một thùng rồi đoán bằng mắt xem thứ nào vơi', 'Mix both banana and melon peels in one bin and guess by eye'),
                q('Trộn chung và chỉ nhìn bằng mắt dễ nhầm lẫn vì vỏ nát ra; làm sao đo chính xác lượng ăn được?', 'Mixing both and guessing by eye is inaccurate once peels break down; how can you measure fairly?')]
            ],
            q('Phép thử công bằng dùng hai thùng cùng số và cùng tuổi ấu trùng, cùng khối lượng vỏ, cùng độ ẩm, cùng chỗ đặt và cùng thời gian; chỉ khác loại vỏ rồi cân phần còn lại.',
              'A fair test uses two bins with the same larva count and age, same peel mass, moisture, spot and time; vary only peel type and weigh what remains.'),
            { svg: figA2, alt: q('Vỏ chuối vàng và vỏ dưa xanh đặt cạnh nhau, chỉ mũi tên sang ô dấu hỏi cách làm phép thử công bằng.', 'Yellow banana peel and green melon rind point to a question mark box asking how to design a fair test.') }),
          {
            id: 'b8kv-a3', type: 'open', kind: 'explain',
            prompt: q('Hàng xóm lo lắng bảo: “Nuôi ruồi thế thì cả xóm đầy ruồi bu vào đồ ăn mất!” Con giải thích thế nào cho đúng mà lễ phép?',
              'A neighbour worries: “Raising flies will fill the whole street with flies landing on our food!” How do you explain accurately and politely?'),
            figure: { svg: figA3, alt: q('Ba khung trung tính: con ruồi lính đen mảnh, chiếc đĩa sạch và ô dấu hỏi cách giải thích lễ phép cho hàng xóm.', 'Three neutral panels: slender black soldier fly, clean plate, and a question mark box asking how to explain politely.') },
            points: [
              q('Thưa lễ phép và phân biệt ruồi lính đen khác hẳn ruồi nhà.', 'Speak politely and distinguish black soldier flies from houseflies.'),
              q('Nêu con trưởng thành chỉ uống nước, không ăn thức ăn nên không bu mâm cơm.', 'Explain adults drink only water and do not land on meals.'),
              q('Nêu thùng có nắp lưới, giữ thoáng và không để đọng nước nên ít mùi.', 'Note the bin has a mesh lid and is kept airy and drained, so it smells little.')
            ],
            model: q('Dạ cháu hiểu bác lo ạ. Loài này là ruồi lính đen, khác hẳn ruồi nhà: chỉ ấu trùng trong thùng ăn vỏ rau, còn con trưởng thành chỉ uống nước nên không bu mâm cơm. Nhà cháu dùng nắp lưới, giữ thùng thoáng cho ít mùi. Bác thấy mùi thì nhắc cháu với ạ.',
              'I understand your worry. These are black soldier flies, not houseflies: only larvae inside the bin eat peels, while adults drink water only and do not land on meals. Our bin has a mesh lid and stays airy to limit the smell. Please tell us if you notice any.'),
            explain: q('Câu trả lời lễ phép, tôn trọng nỗi lo của hàng xóm, nêu rõ con trưởng thành không ăn thức ăn nên không bu mâm cơm và hứa giữ thùng thoáng, ít mùi.',
              'A polite reply respects the neighbour’s concern, clarifies that adults do not eat food or swarm meals, and explains how the airy bin is managed.')
          }
        ],
        mission: q('Thử ở nhà (KHÔNG nuôi con vật, KHÔNG để rác thối): trong một ngày, ghi lại các thứ nhà bỏ đi sau bữa nấu; đánh dấu thứ nào là chất hữu cơ, thứ nào không; vẽ sơ đồ một thứ hữu cơ đi qua ấu trùng rồi quay lại vườn rau và viết 2 câu nhận xét.',
          'Try at home (NO live insects, NO rotting scraps): over one day, list kitchen items thrown away after cooking; mark which are organic matter and which are not; draw a diagram of one organic scrap going through larvae back to a vegetable garden and write 2 sentences.')
      },
      review: {
        cards: [
          { id: 'b8kv-r1', front: q('Vì sao ruồi lính đen trưởng thành không bu vào mâm cơm như ruồi nhà?', 'Why do adult black soldier flies not swarm meals like houseflies?'),
            back: q('Vì con trưởng thành không ăn thức ăn, chỉ uống nước và sống bằng chất dự trữ tích từ lúc còn là ấu trùng.', 'Because adults do not eat solid food; they drink only water and live on reserves stored as larvae.') },
          { id: 'b8kv-r2', front: q('Vòng đời ruồi lính đen gồm những chặng nào và kéo dài chừng bao lâu?', 'What are the stages in a black soldier fly’s life cycle and how long does it last?'),
            back: q('Trứng (khoảng 4 ngày) → ấu trùng ăn (13–18 ngày) → đổi nâu đen hoá nhộng ở chỗ khô → ruồi trưởng thành (5–9 ngày), cả vòng chừng 45 ngày.', 'Eggs (~4 days) → feeding larvae (13–18 days) → dark pupae in a dry spot → adults (5–9 days), about 45 days total.') },
          { id: 'b8kv-r3', front: q('Chất hữu cơ và năng lượng đi qua chuỗi rau → ấu trùng → gà cá khác nhau thế nào?', 'How do matter and energy differ along plants → larvae → fish or poultry?'),
            back: q('Vật chất quay vòng nhiều lần (qua cơ thể và bã về đất nuôi cây), còn năng lượng mất dần thành nhiệt qua mỗi bậc, không quay vòng.', 'Matter cycles repeatedly through bodies and soil frass back to plants, while energy is lost as heat at each step and never cycles.') },
          { id: 'b8kv-r4', front: q('Ba nguyên nhân nào dễ làm thùng nuôi ruồi lính đen bị hỏng?', 'What three problems easily make a black soldier fly bin fail?'),
            back: q('Thùng đọng nước gây thiếu không khí và bốc mùi; đổ quá nhiều rác một lần làm rác thối; vỏ quả còn dư thuốc trừ sâu làm ấu trùng chết.', 'Standing water cuts off air and smells; dumping too much at once rots; pesticide residue on peels kills larvae.') },
          { id: 'b8kv-r5', front: q('Khi chạm gần thùng ủ vỏ rau quả, cần giữ quy tắc an toàn nào?', 'What safety rule applies around a kitchen-scrap composting bin?'),
            back: q('Việc nuôi và dọn thùng là của người lớn đeo găng; con chỉ quan sát, không thò tay vào rác và rửa tay bằng xà phòng nếu lỡ chạm.', 'Adults handle and clean bins wearing gloves; only observe, keep hands out of scraps, and wash with soap if touched.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
