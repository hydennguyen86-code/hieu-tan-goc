/* Lesson: p8-rice-quern — Cối xay thóc: chỉ đẩy ra kéo vào, sao thớt cối nặng lại quay tròn? /
 * Rice mill: just push and pull, so why does the heavy stone go round?
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Tạp chí Cửa Việt 2/7/2022,
 *   https://m.tapchicuaviet.vn/nguoi-dat-que-huong/nghe-dong-coi-xay-lua-lang-dai-hao-13200.html [trích]:
 *   thớt dưới cố định, thớt trên quay quanh ngõng cối; tai cối, giằng xay treo lên xà nhà; răng cối và rãnh hướng ra ngoài.
 * - Báo Hà Tĩnh 21/5/2022, https://baohatinh.vn/nho-coi-xay-thoc-post232043.html [trích]:
 *   tay truyền lực dài khoảng 2 m, treo lên cho đỡ nặng; người đứng chân trước chân sau, đẩy và kéo.
 * - Báo Gia Lai, https://baogialai.com.vn/nho-mot-tieng-rao-post20071.html [trích]:
 *   thớt trên đường kính khoảng 50 cm; cần cối móc vào tai cối, buộc dây thừng lên xà nhà.
 * - Báo Pháp Luật Việt Nam 31/12/2020,
 *   https://baophapluat.vn/thuo-vang-son-cua-nhung-nguoi-tho-lam-coi-xay-bang-tre-post376743.html [trích]:
 *   răng cao và thưa thì thóc còn sống; răng thấp và mau thì gạo vỡ.
 * - Truyền hình An Giang, https://www.youtube.com/watch?v=x0PCEXrMRSY [xem]:
 *   hai thớt có rãnh khía, trục giữa; 10 hạt ra 6–7 hạt gạo là cối tốt; trục không vừa lỗ thì cối chênh.
 * - Bailey Line Road, https://www.youtube.com/watch?v=jAJSXropyoo [xem]:
 *   cối đá quay tay; vặn hai mặt sát hơn thì bột mịn hơn và quay nặng hơn.
 *
 * Lưu ý phạm vi và số liệu: moment lực M = F · d và hai lúc giằng thẳng hàng với trục là suy luận từ kiến thức chung.
 * Chiều quay của cối mỗi nơi một khác nên không khẳng định một chiều duy nhất; tai cối dài hơn giúp nhẹ tay hơn nhưng
 * tay đi quãng dài hơn. Mọi tình huống, bảng số liệu trong câu hỏi (cối đứng yên thẳng trục, bà xay một mình,
 * ba mũi tên lực, bạn Đức, tháo dây treo, lực đẩy 60 N cách trục 50 cm và răng cối cách trục 20 cm, bảng bốn cối A/B/C/D,
 * cối mới quay nhẹ mà nhiều thóc sống, phép thử đĩa ghim trên xốp) và trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    WOOD = '#b45309', WOOD_LIGHT = '#fcd34d', BAMBOO = '#d97706', CLAY = '#d6b38c',
    LINE = '#334155', SKY = '#e0f2fe', SURF = '#0284c7', SLATE = '#64748b', AMBER = '#f59e0b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|N|hạt|câu|vòng|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|N|grains?|cases?|turns?|times?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
  /* Side view rice mill: fixed lower stone on cross legs, upper stone on wood axle, ear lug */
  function millSide(cx, baseY, w, opts) {
    opts = opts || {};
    var lx = cx - w / 2;
    var s = path('M' + r1(lx + 6) + ',' + r1(baseY) + ' L' + r1(lx + 14) + ',' + r1(baseY - 14) +
      ' M' + r1(lx + w - 6) + ',' + r1(baseY) + ' L' + r1(lx + w - 14) + ',' + r1(baseY - 14), WOOD, 3) +
      rect(lx, baseY - 38, w, 24, CLAY, BAMBOO, 1.8, 4) +
      rect(lx, baseY - 64, w, 24, '#e7c9a0', BAMBOO, 1.8, 4) +
      rect(cx - 4, baseY - 72, 8, 44, WOOD, LINE, 1.2, 2);
    if (opts.lug) {
      s += rect(lx + w - 2, baseY - 56, opts.lug, 8, WOOD, LINE, 1.4, 2);
    }
    return s;
  }
  /* Top-down rice mill: round stone, centre pivot dot, sticking-out ear lug, hook dot */
  function millTop(cx, cy, r, lugLen, hookDist) {
    var hx = cx + (hookDist || (r + 12));
    return dot(cx, cy, r, CLAY, BAMBOO) +
      dot(cx, cy, r * 0.72, '#fef3c7', BAMBOO) +
      rect(cx + r - 4, cy - 6, (lugLen || 18) + 4, 12, WOOD, LINE, 1.5, 3) +
      dot(cx, cy, 5, LINE) +
      dot(hx, cy, 4.5, RED, INK);
  }

  /* ---------- Hook figure ---------- */
  var figHook = card(
    rect(18, 22, 162, 136, SKY, SLATE, 2, 10) +
    millSide(74, 146, 58, { lug: 16 }) +
    path('M112,94 H168 M168,82 V106', WOOD, 3.8, ' stroke-linecap="round"') +
    path('M152,24 V94', SLATE, 2.2) +
    go(130, 124, 168, 124, BLUE, 4) +
    go(168, 138, 130, 138, BLUE, 4) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(220, 22, 162, 136, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    millTop(274, 92, 28, 14, 36) + same(354, 102, '?', RED, 34) +
    lab(100, 198, 'đẩy và kéo', 'push and pull', BLUE) +
    lab(300, 198, 'quay tròn?', 'why spin?', RED),
    240
  );

  /* ---------- Chain 1 (BEFORE c1): parts & moment of force ---------- */
  var figParts = card(
    rect(22, 22, 356, 136, SKY, SLATE, 2, 10) +
    millSide(116, 146, 86, { lug: 24 }) +
    path('M176,94 H322 M322,80 V108', WOOD, 4.5, ' stroke-linecap="round"') +
    path('M292,24 V94', SLATE, 2.4) +
    ellipse(116, 148, 60, 8, WOOD_LIGHT, BAMBOO, 1.5) +
    lab(104, 198, 'hai thớt cối', 'two stones', WOOD) +
    lab(296, 198, 'giằng treo', 'hanging pole', BLUE),
    240
  );

  var figMoment = card(
    rect(22, 22, 156, 136, '#ffffff', SLATE, 2, 10) +
    millTop(92, 92, 32, 20, 44) +
    go(136, 134, 136, 98, RED, 4.5) +
    path('M92,92 H136', BLUE, 2.5, ' stroke-dasharray="4 3"') +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(222, 22, 156, 136, '#f8fafc', SURF, 2, 10) +
    same(300, 98, 'M = F · d', BLUE, 24) +
    lab(100, 198, 'lực xa trục', 'off-axis push', RED) +
    lab(300, 198, 'moment lực', 'moment', BLUE),
    240
  );

  var figArm = card(
    rect(22, 22, 156, 136, '#ffffff', SLATE, 2, 10) +
    millTop(82, 92, 26, 12, 32) + go(114, 126, 114, 96, RED, 4) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(222, 22, 156, 136, '#ffffff', SLATE, 2, 10) +
    millTop(274, 92, 26, 36, 56) + go(330, 126, 330, 96, GREEN, 4) +
    lab(100, 198, 'd ngắn: nặng', 'short d: hard', RED) +
    lab(300, 198, 'd dài: nhẹ', 'long d: light', GREEN),
    240
  );

  /* ---------- Chain 2 (BEFORE c2): push-pull & rope ---------- */
  var figPushPull = card(
    rect(22, 22, 156, 136, '#ffffff', SLATE, 2, 10) +
    dot(100, 92, 34, CLAY, BAMBOO) + dot(100, 92, 5, LINE) + dot(100, 52, 5, RED) +
    go(64, 52, 92, 52, BLUE, 4.5) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(222, 22, 156, 136, '#ffffff', SLATE, 2, 10) +
    dot(300, 92, 34, CLAY, BAMBOO) + dot(300, 92, 5, LINE) + dot(300, 132, 5, RED) +
    go(336, 132, 308, 132, GREEN, 4.5) +
    lab(100, 198, 'nửa đẩy: xuôi', 'push: same', BLUE) +
    lab(300, 198, 'nửa kéo: xuôi', 'pull: same', GREEN),
    240
  );

  var figRope = card(
    rect(22, 22, 356, 136, SKY, SLATE, 2, 10) +
    path('M40,34 H360', WOOD, 5) +
    path('M260,34 V106', RED, 3.2) +
    path('M110,106 H300 M300,92 V120', WOOD, 4.5, ' stroke-linecap="round"') +
    go(260, 86, 260, 50, RED, 4) +
    go(210, 132, 264, 132, BLUE, 4) +
    lab(100, 198, 'dây đỡ nặng', 'rope holds up', RED) +
    lab(300, 198, 'tay đẩy kéo', 'hand pushes', BLUE),
    240
  );

  /* ---------- Chain 3 (AFTER c2): teeth, axle & real numbers ---------- */
  var figTeeth = card(
    rect(22, 22, 156, 136, '#ffffff', SLATE, 2, 10) +
    path('M40,78 L58,62 L76,78 L94,62 L112,78 L130,62 L148,78', BAMBOO, 3) +
    path('M40,122 L58,106 L76,122 L94,106 L112,122 L130,106 L148,122', WOOD, 3) +
    ellipse(94, 92, 10, 4, AMBER, WOOD, 1.5) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(222, 22, 156, 136, '#ffffff', SLATE, 2, 10) +
    path('M240,86 L250,78 L260,86 L270,78 L280,86 L290,78 L300,86 L310,78 L320,86 L330,78 L340,86', BAMBOO, 2.8) +
    path('M240,104 L250,96 L260,104 L270,96 L280,104 L290,96 L300,104 L310,96 L320,104 L330,96 L340,104', WOOD, 2.8) +
    lab(100, 198, 'thưa: còn vỏ', 'wide: unhulled', AMBER) +
    lab(300, 198, 'khít: dễ vỡ', 'tight: breaks', RED),
    240
  );

  var figRealMill = card(
    lab(200, 26, 'Số đo thật của cối xay', 'Real rice mill figures', BLUE) +
    rect(12, 54, 376, 52, '#f8fafc', SLATE, 1.8, 8) +
    lab(200, 76, 'Giằng ~2 m · 30–50 cm', 'Pole ~2 m · 30–50 cm', INK) +
    rect(12, 118, 376, 52, '#f0fdf4', GREEN, 1.8, 8) +
    lab(200, 140, '10 hạt ra 6–7 gạo', '6–7 of 10 hulled', GREEN),
    190
  );

  /* ---------- Summary diagram ---------- */
  var figSummary = card(
    millTop(96, 68, 28, 18, 40) + go(136, 98, 136, 68, RED, 4) +
    path('M200,20 V118', '#cbd5e1', 2) +
    millSide(300, 114, 72, { lug: 16 }) +
    path('M20,136 H380', '#cbd5e1', 2) +
    path('M200,144 V264', '#cbd5e1', 2) +
    lab(100, 174, 'M = F · d', 'M = F · d', BLUE) +
    lab(300, 174, 'd dài: nhẹ', 'long d: light', GREEN) +
    lab(100, 232, 'đẩy kéo xuôi', 'same spin', INK) +
    lab(300, 232, 'răng vừa đều', 'even teeth', AMBER),
    274
  );

  /* ---------- Question figures (all neutral, no answers leaked) ---------- */
  var figC1 = card(
    rect(22, 26, 156, 130, '#ffffff', SLATE, 2, 10) +
    dot(88, 92, 30, CLAY, BAMBOO) + dot(88, 92, 5, LINE) +
    rect(114, 86, 20, 12, WOOD, LINE, 1.4, 2) + dot(128, 92, 4.5, RED) +
    go(172, 92, 134, 92, RED, 4.5) +
    go(188, 92, 224, 92, AMBER, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'thẳng trục: sao đứng im?', 'aligned: why stuck?', RED),
    244
  );

  var figC2 = card(
    rect(22, 26, 156, 130, SKY, SLATE, 2, 10) +
    millSide(86, 142, 66, { lug: 7 }) +
    path('M136,72 V112', RED, 3, ' stroke-dasharray="6 4"') +
    go(188, 90, 224, 90, SURF, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'cưa ngắn tai cối: đổi gì?', 'shorter lug: what changes?', BLUE),
    244
  );

  var figP1 = card(
    rect(18, 22, 224, 146, '#ffffff', SLATE, 2, 10) +
    dot(96, 86, 32, CLAY, BAMBOO) + dot(96, 86, 5, LINE) +
    rect(124, 80, 26, 12, WOOD, LINE, 1.4, 2) + dot(144, 86, 4.5, INK) +
    go(190, 86, 152, 86, SLATE, 4) + same(214, 94, 'A', INK, 22) +
    go(144, 132, 144, 94, SLATE, 4) + same(144, 154, 'B', INK, 22) +
    go(178, 122, 150, 94, SLATE, 4) + same(202, 140, 'C', INK, 22) +
    rect(254, 22, 128, 146, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(318, 104, '?', RED, 36) +
    lab(200, 198, 'mũi nào quay mạnh nhất?', 'which turns hardest?', BLUE),
    244
  );

  var figP2 = card(
    rect(22, 26, 156, 130, '#ffffff', SLATE, 2, 10) +
    millTop(62, 92, 22, 12, 30) +
    path('M94,92 H168', WOOD, 5) + path('M168,78 V106', WOOD, 5) +
    go(188, 90, 224, 90, RED, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'giằng dài gấp đôi: nhầm gì?', 'longer pole: what’s wrong?', RED),
    244
  );

  var figP3 = card(
    rect(22, 26, 156, 130, '#ffffff', SLATE, 2, 10) +
    '<circle cx="100" cy="91" r="52" fill="none" stroke="' + SURF + '" stroke-width="3" stroke-dasharray="7 6"/>' +
    dot(100, 91, 34, '#fef3c7', WOOD) + dot(100, 91, 5, INK) +
    go(188, 90, 224, 90, AMBER, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'thớt nhẹ: khựng lúc nào?', 'light stone: stalls when?', AMBER),
    244
  );

  var figP4 = card(
    rect(14, 18, 178, 62, SKY, SURF, 2, 10, ' class="p4-tile"') +
    lab(103, 44, 'Đẩy: 60 N', 'Push: 60 N', BLUE) +
    rect(208, 18, 178, 62, '#f8fafc', SLATE, 2, 10, ' class="p4-tile"') +
    lab(297, 44, 'Móc: 50 cm', 'Hook: 50 cm', INK) +
    rect(14, 94, 178, 62, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(103, 120, 'Răng: 20 cm', 'Teeth: 20 cm', WOOD) +
    rect(208, 94, 178, 62, '#fef2f2', RED, 2, 10, ' class="p4-tile"') +
    lab(297, 120, 'Lực chà: ? N', 'Grind: ? N', RED) +
    lab(200, 196, 'Cối quay đều: tìm ? N', 'Steady turn: find ? N', RED),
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
    lab(200, 26, 'Bốn chiếc cối (giả sử)', 'Four rice mills (assumed)', BLUE) +

    rect(4, 62, 74, 50, SKY, SLATE, 2, 6) + lab(41, 82, 'Cối', 'Mill', INK) +
    rect(82, 62, 156, 50, SKY, SLATE, 2, 6) + lab(160, 82, 'Cách trục', 'Arm (cm)', INK) +
    rect(242, 62, 154, 50, SKY, SLATE, 2, 6) + lab(319, 82, 'Gãy/100', 'Broken', INK) +

    rect(4, 118, 74, 48, '#ffffff', SLATE, 2, 6, ' class="mill-row"') + same(41, 149, 'A', INK, 22) +
    rect(82, 118, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 149, '30', INK, 22) +
    rect(242, 118, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 149, '5', INK, 22) +

    rect(4, 172, 74, 48, '#ffffff', SLATE, 2, 6, ' class="mill-row"') + same(41, 203, 'B', INK, 22) +
    rect(82, 172, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 203, '48', INK, 22) +
    rect(242, 172, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 203, '25', INK, 22) +

    rect(4, 226, 74, 48, '#ffffff', SLATE, 2, 6, ' class="mill-row"') + same(41, 257, 'C', INK, 22) +
    rect(82, 226, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 257, '52', INK, 22) +
    rect(242, 226, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 257, '6', INK, 22) +

    rect(4, 280, 74, 48, '#ffffff', SLATE, 2, 6, ' class="mill-row"') + same(41, 311, 'D', INK, 22) +
    rect(82, 280, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 311, '28', INK, 22) +
    rect(242, 280, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 311, '22', INK, 22) +

    lab(200, 360, 'Cối nào đạt cả hai?', 'Which fits both?', RED),
    400
  );

  var figA1 = card(
    rect(22, 26, 156, 130, SKY, SLATE, 2, 10) +
    millSide(78, 140, 60, { lug: 14 }) +
    ellipse(134, 128, 9, 4, AMBER, WOOD, 1.4) + ellipse(154, 136, 9, 4, AMBER, WOOD, 1.4) +
    ellipse(138, 142, 9, 4, AMBER, WOOD, 1.4) +
    go(188, 90, 224, 90, AMBER, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'nhẹ mà nhiều thóc sống?', 'light yet unhulled?', BLUE),
    244
  );

  var figA2 = card(
    rect(22, 26, 156, 130, '#ffffff', SLATE, 2, 10) +
    dot(100, 92, 42, '#fef3c7', BAMBOO) + dot(100, 92, 5, LINE) +
    dot(118, 92, 4, BLUE) + dot(136, 92, 4, RED) +
    go(188, 90, 224, 90, SURF, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'thử đĩa quay công bằng?', 'run a fair disc test?', AMBER),
    244
  );

  var figA3 = card(
    rect(16, 26, 112, 130, '#ffffff', SLATE, 2, 10) +
    millSide(72, 140, 56, { lug: 12 }) +
    rect(144, 26, 112, 130, '#ffffff', SLATE, 2, 10) +
    millTop(196, 92, 28, 16, 38) +
    rect(272, 26, 112, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(328, 104, '?', RED, 36) +
    lab(200, 198, 'đẩy kéo sao quay tròn?', 'push-pull spins it?', RED),
    244
  );

  var altMoment = q('Nhìn từ trên xuống, lực đẩy đặt ở đầu tai cối cách trục một khoảng d tạo ra moment lực M bằng F nhân d.',
    'Viewed from above, a push at the ear lug at distance d from the pivot creates a moment M equal to F times d.');
  var altArm = q('Bên trái là tai cối ngắn nên cần lực đẩy lớn; bên phải là tai cối dài hơn nên lực đẩy nhẹ hơn.',
    'On the left, a short ear lug needs a bigger push; on the right, a longer ear lug turns with less push.');
  var altPushPull = q('Nửa vòng đầu tay đẩy, nửa vòng sau tay kéo nhưng cả hai đều làm thớt cối quay theo cùng một chiều.',
    'The first half-turn uses a push and the second half uses a pull, both turning the stone the same way.');
  var altTeeth = q('Bên trái là răng cối cao và thưa để lọt thóc còn vỏ; bên phải là răng thấp và khít quá làm gạo vỡ.',
    'On the left, sparse tall teeth let unhulled paddy pass; on the right, tight low teeth crack the rice.');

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
    id: 'p8-rice-quern',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng vật lí lớp 8. Chỉ đẩy ra kéo vào trên cây sào treo dây, sao thớt cối nặng lại quay tròn đều?',
      'Grade 8 physics extension. Just pushing and pulling a hanging pole — how does a heavy rice mill spin steadily?'),
    terms: [
      q('lực', 'force'),
      q('trục quay', 'pivot axis'),
      q('moment lực', 'moment of force'),
      q('đòn bẩy', 'lever'),
      q('ma sát', 'friction')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Truyền hình An Giang', verified: '2026-12-31', title: q('Ký ức miền quê: chiếc cối xay lúa', 'The old rice mill (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=x0PCEXrMRSY' },
      { kind: 'video', lang: 'en', source: 'Bailey Line Road', verified: '2026-12-31', title: q('Cối quay tay xay lúa mì (tiếng Anh)', 'How to Grind Your Own Flour By Hand From Wheat'), url: 'https://www.youtube.com/watch?v=jAJSXropyoo' }
    ],
    steps: {
      hook: {
        scenario: q('Trong nhà bảo tàng làng, một người đứng chân trước chân sau, cầm cây sào treo bằng dây, chỉ đẩy ra rồi kéo vào. Cách đó gần 2 m, thớt cối nặng quay tròn đều, gạo và trấu rơi lả tả.',
          'At a village museum, someone stands holding a hanging wooden pole, simply pushing and pulling. Almost 2 m away, a heavy rice mill spins steadily as rice and husks pour out.'),
        prompt: q('Con đoán nhờ đâu chỉ đẩy ra kéo vào thẳng hàng mà thớt cối lại quay tròn được?',
          'What do you guess lets simple back-and-forth pushing and pulling turn the heavy stone round?'),
        figure: { svg: figHook, alt: q('Bên trái là cối xay thóc với giằng treo dây đẩy ra kéo vào; bên phải là hình nhìn từ trên xuống có dấu hỏi vì sao thớt quay tròn.',
          'Left shows a rice mill with a hanging pole pushed and pulled; right shows a top view with a question mark asking why it spins.') },
        options: [
          { text: q('Sợi dây treo từ xà nhà tự xoắn lại nên kéo thớt cối xoay theo', 'The ceiling rope twists up and spins the heavy stone around') },
          { text: q('Lực đẩy kéo đặt lệch khỏi trục quay nên tạo tác dụng làm quay', 'The push and pull act off-centre from the pivot to turn it') },
          { text: q('Hạt thóc trượt giữa hai thớt tự đẩy thớt trên quay tròn đều', 'Paddy grains sliding inside push the upper stone round') }
        ],
        answer: 1,
        reveal: q('Cây giằng móc vào **tai cối chìa xa trục quay**, nên lực đẩy và kéo không đi qua trục mà tạo tác dụng làm quay quanh trục. Vậy vì sao đẩy rồi kéo đều quay cùng chiều?',
          'The pole hooks onto an **ear lug sticking out from the pivot**, so pushes and pulls act off-centre and turn the stone. How do both push and pull spin it the same way?')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều là cối mẫu giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cases in Game 1 use an assumed sample mill. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'p8-rice-quern/lab',
        tasks: [
          { id: 'p8cx-t1', auto: true, text: q('Mở Xay nhẹ tay hơn hay nặng tay hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Easier or harder to turn? Get 4 cases right on the first guess.') },
          { id: 'p8cx-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'p8cx-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm xay nhẹ tay hơn, nặng tay hơn hay gần như vẫn thế?', 'Answer for yourself, then tick: in Game 1, which changes made milling easier, harder, or about the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cấu tạo chiếc cối và vì sao lực làm thớt trên quay', 'Parts of the rice mill and why a force turns the upper stone'),
            items: [
              { svg: figParts, alt: q('Cối xay thóc gồm thớt dưới cố định, thớt trên quay quanh trục gỗ giữa, tai cối chìa ra ngoài và giằng xay treo dây.', 'A rice mill with fixed lower stone, upper stone on a centre wood axle, sticking-out ear lug and hanging pole.'),
                text: q('Thớt dưới đứng yên, thớt trên quay quanh trục gỗ đứng ở giữa; giằng xay móc vào tai cối chìa ra ngoài.', 'The lower stone stays fixed while the upper spins on a centre axle; the pole hooks onto an outer ear lug.') },
              { svg: figMoment, alt: altMoment,
                text: q('Lực không đi qua trục thì làm quay, đo bằng moment M = F·d (d là khoảng cách tới trục).', 'A force off the pivot turns the stone, measured by moment M = F·d (d is distance to pivot).') },
              { svg: figArm, alt: altArm,
                text: q('Tai cối chìa càng xa thì d càng lớn, đẩy nhẹ tay hơn nhưng tay phải đẩy kéo quãng đường dài hơn.', 'A longer lug gives a larger d, needing less push, though your hands must travel a longer path.') }
            ]
          },
          {
            type: 'check',
            question: mc('p8cx-c1', 'explain',
              q('Giả sử cối đang đứng yên, cây giằng nằm thẳng một đường với trục quay. Bạn nhỏ đẩy hết sức mà cối không nhúc nhích. Vì sao?',
                'Suppose the mill is still and the pole lies straight in line with the pivot. A child pushes hard yet nothing moves. Why?'),
              [
                [q('Lúc cối đứng yên thì trọng lượng thớt trên tự tăng gấp đôi', 'While the mill is still, the upper stone doubles its weight'),
                  q('Thớt đứng yên hay đang quay thì khối lượng và trọng lượng của nó có đổi không?', 'Does the weight of the stone change depending on whether it is still or moving?')],
                [q('Sợi dây treo trên xà nhà đã khoá chặt không cho cây giằng tiến tới', 'The ceiling rope locks the wooden pole so it cannot move forward'),
                  q('Dây treo chỉ đỡ sức nặng theo phương thẳng đứng. Con nhìn hướng đường thẳng chứa lực đẩy so với trục quay nhé?', 'The rope only holds weight vertically. Look at where the line of the push passes relative to the pivot?')],
                [q('Đường thẳng chứa lực đi qua trục quay nên d bằng 0, không làm quay', 'The force line passes through the pivot, so d is 0'),
                  q('Khi lực đẩy hướng thẳng vào trục quay, khoảng cách d = 0 nên moment lực bằng 0 và cối không xoay.', 'When the push points straight at the pivot, distance d is 0, giving zero turning moment.'), true],
                [q('Đầu tai cối lúc đó quá xa tay cầm nên lực không truyền tới thớt', 'The ear lug is too far from the handle so force never reaches the stone'),
                  q('Cây giằng gỗ cứng vẫn truyền lực tới tai cối. Vì sao lực đó lại không làm thớt xoay được?', 'The solid wooden pole still transmits force to the lug. Why does that force fail to turn it?')]
              ],
              q('Khi giằng nằm thẳng hàng với trục quay, đường thẳng chứa lực đẩy đi thẳng qua trục nên khoảng cách d = 0. Moment lực M = F · d = 0 nên lực không gây ra tác dụng làm quay.',
                'When the pole aligns straight with the pivot, the line of force runs right through the axis so d = 0. With zero moment M = F · d = 0, the push cannot start any rotation.'),
              { svg: figC1, alt: q('Hình nhìn từ trên: mũi tên lực đẩy dọc theo tai cối hướng thẳng vào chấm trục giữa, chỉ sang ô dấu hỏi vì sao cối đứng im.', 'Top view: push arrow along the ear lug pointing straight into the centre pivot, pointing to a question mark box.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Đẩy mạnh ở đâu trên thớt cũng quay như nhau?” Không. Cùng một lực, đẩy sát trục thì thớt khó quay, đẩy ngoài mép thì dễ quay.', '“Does pushing anywhere turn the mill equally?” No. The same push barely turns it near the axle but turns it easily at the rim.') },
          {
            type: 'chain',
            title: q('Vì sao đẩy rồi kéo đều quay cùng chiều, và dây treo làm gì?', 'Why push and pull turn the same way, and what the rope does'),
            items: [
              { svg: figPushPull, alt: altPushPull,
                text: q('Nửa vòng đẩy, nửa vòng kéo đều làm cối quay cùng chiều; thớt nặng tự trôi qua chỗ thẳng trục.', 'Pushing one half-turn and pulling the next spins the mill one way; the heavy stone glides past aligned spots.') },
              { svg: figRope, alt: q('Cây giằng dài gần 2 m được treo lên xà nhà bằng dây căng để đỡ trọng lượng, còn tay người đẩy kéo ngang.', 'A nearly 2 m pole hangs from a beam by a taut rope carrying its weight while the hand pushes sideways.'),
                text: q('Dây treo đỡ trọng lượng cây giằng dài gần 2 m để tay người xay chỉ đẩy kéo ngang.', 'The ceiling rope bears the weight of the nearly 2 m pole so hands only push and pull sideways.') }
            ]
          },
          {
            type: 'check',
            question: mc('p8cx-c2', 'real-world',
              q('Giả sử bếp chật, cô Sáu cưa tai cối cho chỗ móc giằng chỉ còn cách trục bằng nửa lúc trước. Xay cùng loại thóc thì mỗi vòng quay đổi thế nào?', 'Suppose the kitchen is cramped, so Aunt Sau cuts the lug until the hook sits half as far from the axle. Milling the same rice, how does each turn change?'),
            [
              [q('Phải đẩy mạnh gấp đôi, bù lại tay chỉ đi quãng bằng một nửa', 'She must push twice as hard, but her hands travel only half as far'),
                q('Khoảng cách tới trục còn một nửa thì lực phải gấp đôi; vòng tròn chỗ móc vẽ ra cũng nhỏ đi một nửa.', 'Half the distance needs twice the force, and the circle traced by the hook is half as big too.'), true],
              [q('Phải đẩy mạnh gấp đôi, mà tay cũng phải đi quãng dài gấp đôi', 'She must push twice as hard, and her hands travel twice as far too'),
                q('Chỗ móc gần trục hơn thì vòng tròn nó vẽ ra to lên hay nhỏ lại?', 'With the hook nearer the axle, does it trace a bigger or a smaller circle?')],
              [q('Đẩy nhẹ còn một nửa, vì tai cối ngắn thì thớt cối gọn hơn', 'She pushes half as hard, because a short lug makes the stone neater'),
                q('Tích của lực và khoảng cách phải giữ như cũ. Khoảng cách giảm thì lực phải thế nào?', 'Force times distance must stay the same. If the distance drops, what must the force do?')],
              [q('Lực đẩy và quãng đường tay đi đều như cũ, chỉ có bếp là rộng ra', 'Force and hand travel both stay the same; only the kitchen has more room'),
                q('Lúc trước và lúc sau, chỗ móc cách trục có bằng nhau không?', 'Is the hook the same distance from the axle before and after?')]
            ],
            q('Sức cản như cũ nên tích $F · d$ phải như cũ. $d$ còn một nửa thì $F$ gấp đôi. Chỗ móc đi một vòng tròn nhỏ bằng nửa, nên được lợi về quãng đường thì thiệt về lực.', 'The resistance is the same, so $F · d$ must stay the same. Halving $d$ doubles $F$. The hook traces a circle half as big, so she gains distance but pays in force.'),
            { svg: figC2, alt: q('Cối xay với tai cối rất ngắn có vạch cưa màu đỏ; bên phải là ô dấu hỏi về mỗi vòng quay.', 'A rice mill with a very short lug and a red saw mark; on the right is a question mark box about each turn.') })
          },
          {
            type: 'chain',
            title: q('Răng cối tróc vỏ ra sao và số đo thật của cối xay', 'How mill teeth hull rice and real mill measurements'),
            items: [
              { svg: figTeeth, alt: altTeeth,
                text: q('Hai mặt cối có răng và rãnh; răng cao thưa còn vỏ, răng thấp khít quá làm gạo vỡ.', 'Both faces have teeth and grooves; tall sparse teeth leave husks on, while low tight teeth crack rice.') },
              { svg: figRealMill, alt: q('Số đo thật: giằng dài khoảng 2 m, thớt trên rộng 30 đến 50 cm, 10 hạt ra 6 đến 7 hạt gạo là cối tốt.', 'Real figures: pole ~2 m long, upper stone 30 to 50 cm wide, 6 to 7 hulled grains of 10 makes a good mill.'),
                text: q('Trục phải vừa khít lỗ để thớt khỏi chênh; 10 hạt ra 6–7 hạt tróc vỏ đã là cối tốt.', 'The axle must fit snugly so the stone stays level; 6–7 hulled grains out of 10 marks a good mill.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Số đo thật: giằng dài ~2 m, thớt trên đường kính 30–50 cm; 10 hạt xay ra 6–7 hạt tróc vỏ là cối tốt.', 'Measured figures: pole ~2 m long, upper stone 30–50 cm wide; 6–7 hulled grains per 10 makes a good mill.') },
          { type: 'callout', kind: 'myth', text: q('“Thớt càng ép sát thì gạo càng đẹp?” Không. Răng quá khít và thấp sẽ chà ép mạnh khiến nhiều hạt gạo bị vỡ.', '“Is tighter always better for rice?” No. Teeth set too tight and low press so hard that many grains snap.') },
          { type: 'callout', kind: 'model', text: q('Chiều quay cối mỗi nơi một khác. Mọi tình huống, bảng số liệu trong câu hỏi và trò 1 đều là giả sử.', 'Spin direction varies by region. All exercise stories, tables and Game 1 cases are assumed.') },
          { type: 'callout', kind: 'warning', text: q('Không thò tay vào miệng cối hay khe hai thớt lúc cối quay; tránh tầm quét giằng; ở bảo tàng hỏi người trông coi.', 'Keep hands out of the hopper and stone gap while spinning; stay clear of the pole; ask museum staff first.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: công thức moment lực M bằng F nhân d, tai cối dài giúp nhẹ tay, đẩy kéo quay cùng chiều và răng cối đều.', 'Summary diagram: moment M equals F times d, longer lug gives lighter push, push-pull turns one way, and even teeth.') },
        keyPoints: [
          { svg: figMoment, alt: altMoment, text: q('Lực đặt xa trục tạo moment lực M = F·d làm quay thớt.', 'An off-axis push creates moment M = F·d to turn the stone.') },
          { svg: figArm, alt: altArm, text: q('Tai cối dài hơn giúp nhẹ tay hơn nhưng tay đi quãng dài hơn.', 'A longer lug needs less force, though hands move farther.') },
          { svg: figPushPull, alt: altPushPull, text: q('Đẩy nửa vòng, kéo nửa vòng đều quay cùng chiều; dây đỡ nặng.', 'Push and pull turn one way; the rope holds the pole’s weight.') },
          { svg: figTeeth, alt: altTeeth, text: q('Răng vừa và trục khít giúp tróc vỏ đều, ít làm gãy hạt gạo.', 'Even teeth and a snug axle hull paddy well with few broken grains.') }
        ],
        links: [
          { lesson: 'p8-lever', note: q('Bài Đòn bẩy giải thích tác dụng làm quay của lực quanh trục cố định và vai trò khoảng cách tới trục.', 'Lever explains how forces turn objects around a pivot and why distance to the pivot matters.') }
        ]
      },
      practice: {
        questions: [
          mc('p8cx-p1', 'connect',
            q('Nối bài Đòn bẩy. Nhìn từ trên, ba mũi lực bằng nhau đặt vào cùng điểm ở tai cối: A hướng thẳng vào trục, B vuông góc tai cối, C chếch. Mũi nào làm quay mạnh nhất?',
              'Link to Lever. From above, three equal forces act at the lug tip: A points straight at the pivot, B at right angles to the lug, C at a slant. Which turns hardest?'),
            [
              [q('Mũi A vì lực đẩy thẳng vào giữa trục nên không bị trượt ra ngoài', 'Arrow A because pushing straight at the centre pivot never slips off'),
                q('Đường thẳng chứa mũi A đi qua đúng tâm trục quay — khoảng cách d tới trục lúc này bằng mấy?', 'Arrow A points right through the pivot — what is distance d from the pivot to its line?')],
              [q('Mũi B vì khoảng cách d từ trục tới đường thẳng chứa lực lớn nhất', 'Arrow B because distance d to the force line is largest'),
                q('Lực vuông góc với tai cối cho khoảng cách d lớn nhất bằng đúng độ dài tai cối, nên moment lực lớn nhất.', 'A right-angle force gives the largest perpendicular distance d, producing the biggest turning moment.'), true],
              [q('Mũi C vì lực đi xiên vừa đẩy thớt quay vừa giữ thớt khỏi tuột trục', 'Arrow C because a slanted push both turns and steadies the heavy stone'),
                q('So sánh khoảng cách vuông góc từ trục tới đường thẳng chứa mũi B và mũi C: đường nào xa trục hơn?', 'Compare the perpendicular distance from the pivot to line B versus line C: which is larger?')],
              [q('Cả ba mũi làm quay mạnh như nhau vì có cùng độ lớn và đặt cùng điểm', 'All three turn equally since they have the same size'),
                q('Moment lực chỉ phụ thuộc độ lớn lực hay còn phụ thuộc hướng của đường thẳng chứa lực so với trục?', 'Does turning moment depend only on force size, or also on distance d from the pivot to the line?')]
            ],
            q('Với cùng độ lớn lực đặt tại một điểm, đường thẳng chứa lực vuông góc với tai cối (mũi B) có khoảng cách d tới trục quay lớn nhất, nên moment lực M = F · d lớn nhất.',
              'For equal forces at one point, the force at right angles to the lug (Arrow B) has the largest perpendicular distance d to the pivot, giving the largest moment M = F · d.'),
            { svg: figP1, alt: q('Hình nhìn từ trên của thớt cối với ba mũi tên lực bằng nhau đặt tại tai cối: A hướng vào trục, B vuông góc, C chếch, kèm ô dấu hỏi.', 'Top view of the stone with three equal force arrows at the lug: A into pivot, B right-angled, C slanted, plus a question mark.') }),
          mc('p8cx-p2', 'find-error',
              q('Bạn Đức nói: “Muốn đẩy nhẹ đi một nửa thì thay cây giằng dài gấp đôi, tai cối cứ để nguyên.” Bạn Đức nhầm ở đâu?', 'Duc says: “To halve the push, just fit a pole twice as long and leave the lug alone.” Where is Duc wrong?'),
            [
              [q('Giằng dài gấp đôi thì phải đẩy nặng gấp đôi, chứ không hề nhẹ đi', 'A pole twice as long makes the push twice as hard, not lighter'),
                q('Giằng dài thêm có làm chỗ móc xa trục hay gần trục hơn không?', 'Does a longer pole move the hook farther from the axle, or nearer?')],
              [q('Phải thay cả dây treo dài gấp đôi thì đẩy mới nhẹ đi một nửa được', 'The rope must also be twice as long before the push is halved'),
                q('Dây treo đỡ sức nặng của giằng, hay làm cho thớt quay?', 'Does the rope hold up the pole, or does it turn the stone?')],
              [q('Giằng dài chỉ nhẹ hơn lúc đẩy ra, còn lúc kéo về thì vẫn nặng như cũ', 'A long pole is lighter only when pushing out; pulling back is as hard as before'),
                q('Lúc đẩy và lúc kéo, khoảng cách từ trục tới chỗ móc có khác nhau không?', 'Does the distance from axle to hook differ between pushing and pulling?')],
              [q('Khoảng cách d đo từ trục cối tới chỗ móc, nên giằng dài không làm đổi d', 'Distance d runs from the axle to the hook, so a longer pole leaves d unchanged'),
                q('Giằng chỉ truyền lực tới chỗ móc; muốn đổi d thì phải đổi tai cối.', 'The pole only passes the force to the hook; to change d you must change the lug.'), true]
            ],
            q('Cây giằng truyền lực của tay tới chỗ móc. $d$ tính từ trục cối, không tính theo chiều dài giằng. Tai cối giữ nguyên thì $d$ như cũ, lực đẩy cũng gần như cũ.', 'The pole carries the hand force to the hook. $d$ is measured from the mill axle, not along the pole. With the same lug, $d$ and the push stay about the same.'),
            { svg: figP2, alt: q('Hình nhìn từ trên: thớt cối nối với một cây giằng rất dài; bên phải là ô dấu hỏi xem bạn Đức nhầm ở đâu.', 'Top view: the stone joined to a very long pole; on the right is a question mark box asking where Duc is wrong.') }),
          mc('p8cx-p3', 'what-if',
              q('Giả sử thay thớt trên bằng một thớt gỗ rỗng rất nhẹ rồi quay thật chậm. Trong một vòng, cối dễ khựng lại nhất ở lúc nào?', 'Suppose the upper stone is swapped for a very light hollow wooden one and turned very slowly. During one turn, when is the mill most likely to stall?'),
            [
              [q('Lúc giằng nằm thẳng hàng với trục, vì thớt nhẹ khó tự đi tiếp qua đó', 'When the pole lines up with the axle, since a light stone hardly coasts past'),
                q('Lúc thẳng hàng thì d bằng 0; thớt nặng vượt qua nhờ đang quay sẵn, thớt nhẹ thì kém hơn.', 'When lined up, d is 0; a heavy stone coasts past, but a light one does so less well.'), true],
              [q('Lúc giằng vuông góc với tai cối, vì khi ấy tay phải đẩy mạnh nhất', 'When the pole is at right angles to the lug, since the push must be greatest'),
                q('Lúc vuông góc, khoảng cách d lớn nhất hay nhỏ nhất?', 'At right angles, is the distance d at its largest or its smallest?')],
              [q('Lúc nào cũng như nhau, vì thớt nhẹ thì chỗ nào cũng quay dễ như nhau', 'Equally at all times, because a light stone turns just as easily everywhere'),
                q('Trong một vòng, khoảng cách d từ trục tới đường thẳng chứa lực có đổi không?', 'Over one turn, does the distance d from axle to line of force change?')],
              [q('Lúc thóc vừa rơi xuống, vì hạt mới đổ vào đẩy cho thớt quay ngược', 'When grain has just dropped in, because new grains push the stone backwards'),
                q('Hạt thóc rơi xuống có đẩy được cả thớt quay ngược lại không?', 'Can falling grains really push the whole stone backwards?')]
            ],
            q('Mỗi vòng có hai lúc giằng thẳng hàng với trục, khi đó lực đẩy hay kéo đều không làm quay. Thớt nặng đang quay thì tự đi tiếp. Thớt nhẹ quay chậm nên dễ khựng ngay ở đó.', 'Twice in each turn the pole lines up with the axle, and then neither push nor pull turns the stone. A heavy moving stone carries on. A light, slow one is likely to stall right there.'),
            { svg: figP3, alt: q('Hình nhìn từ trên: thớt cối nhẹ đang quay theo vòng nét đứt; bên phải là ô dấu hỏi xem cối dễ khựng ở lúc nào.', 'Top view: a light stone turning along a dashed circle; on the right is a question mark box asking when it may stall.') }),
          {
            id: 'p8cx-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử đẩy vuông góc vào tai cối lực 60 N tại chỗ cách trục 50 cm. Răng cối chà thóc cách trục 20 cm, cối quay đều. Lực chà ở răng cối bằng bao nhiêu N?',
              'Suppose you push at right angles to the lug with 60 N at 50 cm from the pivot. Teeth rub paddy 20 cm from the pivot at steady turn. What is the rubbing force in N?'),
            figure: { svg: figP4, alt: q('Bốn ô số giả sử: lực đẩy 60 N, chỗ móc cách trục 50 cm, răng cối cách trục 20 cm, hỏi lực chà ở răng cối bao nhiêu N.', 'Four assumed tiles: push 60 N, hook 50 cm, teeth 20 cm, asking rubbing force in N.') },
            answer: 150, tolerance: 0, unit: q('N', 'N'),
            commonErrors: [
              { value: 24, feedback: q('Con vừa nhân ngược khoảng cách. Răng cối gần trục hơn chỗ móc thì lực ở răng phải lớn hơn hay nhỏ hơn 60 N?', 'You swapped the distances. Since the teeth are closer to the pivot than the hook, should their force be bigger or smaller than 60 N?') },
              { value: 60, feedback: q('Lực có giữ nguyên khi khoảng cách tới trục thay đổi từ 50 cm xuống 20 cm không?', 'Does force stay unchanged when distance to the pivot drops from 50 cm to 20 cm?') },
              { value: 90, feedback: q('Con vừa cộng phần chênh khoảng cách vào lực. Trong đòn bẩy, lực và khoảng cách liên hệ bằng phép cộng hay phép nhân?', 'You added the distance difference to the force. In a lever, are force and distance linked by addition or multiplication?') }
            ],
            wrongFeedback: q('Khi cối quay đều, hai moment lực F · d cân bằng nhau. Con lập lại tích ở tai cối và ở răng cối nhé?', 'At steady turn, both moments F · d match. Try setting the lug product equal to the teeth product?'),
            hint: q('Tính moment lực ở tai cối bằng lực nhân khoảng cách tới trục, rồi chia cho khoảng cách của răng cối tới trục.', 'Find the turning moment at the lug by multiplying force by distance, then divide by the teeth distance.'),
            explain: q('Khi cối quay đều, moment lực hai bên bằng nhau: 60 · 50 = F · 20. Do đó F = 3 000 : 20 = 150 N.',
              'At steady turn, both moments balance: 60 · 50 = F · 20. Therefore F = 3 000 / 20 = 150 N.')
          },
          {
            id: 'p8cx-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng đi qua chiếc cối xay của một hạt thóc theo đúng thứ tự.',
              'Put these five stages of a paddy grain moving through a rice mill in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty boxes numbered 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Đổ thóc vào miệng cối ở thớt trên', 'Paddy is poured into the top hopper') },
              { text: q('Hạt rơi xuống khe giữa hai mặt răng', 'Grains drop between the two toothed faces') },
              { text: q('Hạt bị chà mạnh nên lớp vỏ bung ra', 'Rubbing forces the outer husk to split off') },
              { text: q('Gạo và trấu theo rãnh đi dần ra mép', 'Rice and husks slide outward along grooves') },
              { text: q('Gạo cùng trấu rơi xuống nia hứng dưới cối', 'Rice and husks fall into the tray below') }
            ],
            wrongFeedback: q('Con soát từng cặp chặng liền nhau: hạt thóc phải tới vị trí nào trước khi chuyện kế tiếp xảy ra?', 'Check each neighbouring pair: where must the grain arrive before the next step can happen?'),
            hint: q('Theo hành trình từ lúc người xay đổ hạt từ trên cao xuống tới khi hạt rơi ra khỏi mép cối.', 'Follow the grain’s path from being poured in at the top until it leaves the mill rim.'),
            explain: q('Thóc được đổ vào miệng thớt trên, rơi xuống giữa hai mặt răng, bị chà cho bung vỏ rồi theo rãnh ra dần mép cối và rơi xuống nia cùng trấu.',
              'Paddy enters the top hopper, drops between the toothed faces, gets rubbed to shed husks, moves outward along grooves, and falls into the tray with the husks.')
          },
          mc('p8cx-p6', 'real-world',
            q('Bảng giả sử ghi bốn chiếc cối theo khoảng cách chỗ móc tới trục (cm) và số hạt gạo gãy trong 100 hạt. Cần cách trục ít nhất 45 cm và không quá 8 hạt gãy thì chọn cối nào?',
              'This assumed table lists four mills by hook distance from pivot (cm) and broken grains per 100. Needing at least 45 cm and at most 8 broken grains, which mill fits?'),
            [
              [q('Cối A vì chỉ gãy 5 hạt trên 100 hạt, ít gãy nhất bảng', 'Mill A as only 5 of 100 grains break, lowest in the whole table'),
                q('Cối A ít gãy gạo (5 hạt), nhưng chỗ móc cách trục 30 cm có đạt mốc ít nhất 45 cm không?', 'Mill A breaks few grains (5), yet does a 30 cm hook distance reach the 45 cm minimum?')],
              [q('Cối B vì chỗ móc cách trục 48 cm, nhẹ tay hơn mốc 45 cm', 'Mill B as its 48 cm arm beats the 45 cm requirement'),
                q('Cối B đủ mốc 48 cm, nhưng tới 25 hạt gãy trên 100 hạt có đạt mức không quá 8 hạt không?', 'Mill B meets 48 cm, yet do 25 broken grains per 100 stay within the limit of 8?')],
              [q('Cối C vì cách trục 52 cm và chỉ gãy 6 hạt, đạt cả hai mốc', 'Mill C as its 52 cm arm and 6 broken grains meet both limits'),
                q('Cối C có khoảng cách 52 cm lớn hơn 45 cm và 6 hạt gãy nhỏ hơn 8, vừa nhẹ tay vừa ít vỡ gạo.', 'Mill C has 52 cm (over 45 cm) and 6 broken grains (under 8), turning lightly with intact rice.'), true],
              [q('Cối D vì cách trục ngắn 28 cm nên dễ đặt gọn trong bếp hẹp', 'Mill D as a compact 28 cm arm fits easily in a very small room'),
                q('Con đối chiếu cả hai số của cối D (28 cm và 22 hạt gãy) với hai mốc 45 cm và 8 hạt nhé?', 'Compare both numbers for Mill D (28 cm and 22 broken) against 45 cm and at most 8?')]
            ],
            q('Cối C có chỗ móc cách trục 52 cm (đạt mốc ít nhất 45 cm) và chỉ 6 hạt gạo gãy (không quá 8). Cối A nặng tay (30 cm), cối B quá nhiều gạo gãy (25), còn cối D trượt cả hai.',
              'Mill C has a 52 cm hook distance (at least 45 cm) and only 6 broken grains (at most 8). Mill A is too short (30 cm), Mill B breaks too many (25), and Mill D misses both.'),
            { svg: figP6, alt: q('Bảng giả sử bốn cối xay: A 30 cm và 5 hạt gãy; B 48 cm và 25; C 52 cm và 6; D 28 cm và 22; hỏi cối nào đạt cả hai điều kiện.', 'Assumed table of four mills: A 30 cm and 5 broken; B 48 and 25; C 52 and 6; D 28 and 22; asks which meets both.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế về chỉnh cối mới đóng, thiết kế phép thử đĩa quay công bằng và giải thích cho em nhỏ. Các tình huống đều là giả sử.',
          'Three real-world situations about tuning a new mill, designing a fair disc test, and explaining to a younger child. All scenarios are assumed.'),
        questions: [
          mc('p8cx-a1', 'real-world',
            q('Giả sử một cối mới đóng quay rất nhẹ nhưng gạo ra lẫn quá nhiều thóc chưa tróc vỏ. Người thợ nên kiểm tra gì trước, vì sao?',
              'Suppose a newly built mill turns very lightly yet lets too many unhulled grains through. What should the maker check first, and why?'),
            [
              [q('Kiểm dây treo xem có quá dài nên làm cối quay chậm đi không', 'Check if the ceiling rope is too long and slows the mill down'),
                q('Dây treo chỉ đỡ sức nặng cây giằng. Bộ phận nào trực tiếp chà cho vỏ trấu bung ra?', 'The rope only holds the pole’s weight. Which part directly rubs husks off the grains?')],
              [q('Kiểm nia hứng gạo xem có rộng quá làm hạt rơi nhanh hơn không', 'Check if the rice tray below is too wide so grains drop faster'),
                q('Chiếc nia đặt dưới đất có ảnh hưởng tới việc hạt bị chà ở giữa hai thớt không?', 'Does the tray on the floor affect how grains get rubbed between the two stones?')],
              [q('Cắt ngắn thanh tai cối lại cho cối quay nặng tay hơn một chút', 'Shorten the ear lug so the mill feels a bit heavier to push'),
                q('Cắt ngắn tai cối chỉ làm người xay tốn lực hơn, chứ có thu hẹp khoảng hở giữa hai mặt răng không?', 'Shortening the lug only makes pushing harder; does it close the gap between the two toothed faces?')],
              [q('Kiểm khoảng hở, độ cao răng cối và độ khít trục vì thóc không bị chà đủ', 'Check tooth gap, height and axle fit since grains are not rubbed enough'),
                q('Răng quá thưa, khe hai thớt quá hở hoặc trục chênh làm hạt lọt qua ít bị chà nên quay nhẹ mà còn nhiều vỏ.', 'Wide gaps, sparse teeth, or a tilted axle let paddy slip past with little rubbing — easy to turn, poorly hulled.'), true]
            ],
            q('Cối quay quá nhẹ mà nhiều thóc chưa tróc vỏ là dấu hiệu hạt ít bị ma sát chà giữa hai thớt. Người thợ kiểm ngay khoảng hở, độ thưa cao của răng cối và độ vừa khít của trục để hạt được chà đều.',
              'Turning too lightly while leaving husks intact signals too little rubbing between the stones. The maker checks tooth spacing, gap height, and axle fit so grains are rubbed evenly.'),
            { svg: figA1, alt: q('Cối mới đóng bên cạnh nhiều hạt còn nguyên vỏ trấu, chỉ mũi tên sang ô dấu hỏi xem thợ nên kiểm tra gì trước.', 'A new mill beside unhulled grains points to a question mark box asking what the maker should check first.') }),
          mc('p8cx-a2', 'real-world',
            q('Giả sử con có chiếc đĩa quay trên đinh ghim và sợi dây, muốn thử xem kéo xa trục có thật nhẹ hơn không. Bày thử sao cho công bằng?',
              'Suppose you have a disc spinning on a pin and a string, and want a fair test of whether pulling farther from the pivot takes less force. How?'),
            [
              [q('Đổi vừa khoảng cách kéo vừa thay đĩa nặng hơn ở lần thử thứ hai', 'Change both the pulling distance and swap to a heavier disc next'),
                q('Nếu đổi cả khoảng cách lẫn độ nặng của đĩa thì con có chắc lực đổi là do khoảng cách không?', 'If both distance and disc weight change, can you tell which one changed the force?')],
              [q('Giữ cùng đĩa, vật cản, kéo vuông góc; chỉ đổi khoảng cách và đo lực kế', 'Keep disc, load and right-angle pull equal; vary distance and read spring scale'),
                q('Giữ giống hệt đĩa, vật cản và hướng kéo vuông góc, chỉ đổi khoảng cách tới trục rồi đo bằng lực kế mới công bằng.', 'Keeping disc, load and right-angle direction identical while changing only distance and measuring with a spring scale is fair.'), true],
              [q('Kéo một lần vuông góc ở mép đĩa, lần sau kéo thẳng hướng vào tâm đinh', 'Pull once at right angles at the rim, then pull straight toward the pin'),
                q('Nếu đổi cả hướng kéo lẫn vị trí kéo thì con có tách riêng được ảnh hưởng của khoảng cách không?', 'If both pull direction and spot change, can you isolate the effect of distance?')],
              [q('Chỉ kéo thử ở một lỗ gần tâm bằng tay rồi tự đoán xem xa hơn sẽ nhẹ mấy', 'Pull by hand at one inner hole only and guess how much lighter the rim feels'),
                q('Không thử ở hai khoảng cách khác nhau và không đo lực thì có kiểm chứng được bằng số liệu không?', 'Without testing two distances and measuring force, can you verify the difference fairly?')]
            ],
            q('Phép thử công bằng giữ nguyên cùng một đĩa, cùng vật cản và luôn kéo vuông góc với bán kính; chỉ thay đổi khoảng cách từ điểm buộc dây tới tâm đinh rồi đọc số chỉ trên lực kế.',
              'A fair test keeps the same disc, same resisting load, and right-angle pull direction; change only the distance from the pin and compare readings on a spring scale.'),
            { svg: figA2, alt: q('Chiếc đĩa tròn có đinh ghim ở giữa và hai lỗ cách tâm khác nhau, chỉ mũi tên sang ô dấu hỏi làm sao thử công bằng.', 'A round disc with a centre pin and two holes at different distances points to a question mark box.') }),
          {
            id: 'p8cx-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ hỏi: “Cô chỉ đẩy ra kéo vào thôi mà sao cái cối lại quay tròn được ạ?” Con giải thích với em thế nào?',
              'A younger child asks: “She only pushes forward and pulls back — how does the rice mill spin in a full circle?” How do you explain?'),
            figure: { svg: figA3, alt: q('Ba khung trung tính: hình cối nhìn ngang, hình thớt cối nhìn từ trên xuống và ô dấu hỏi vì sao đẩy kéo làm cối quay tròn.', 'Three neutral frames: side view of mill, top view of stone, and a question mark box asking why push-pull spins it.') },
            points: [
              q('Nêu giằng móc vào tai cối ở ngoài mép, lệch khỏi trục giữa nên lực làm thớt xoay.', 'Note the pole hooks off-centre at the rim, making the stone turn.'),
              q('Giải thích đẩy nửa vòng, kéo nửa vòng đối diện đều xoay cùng một chiều.', 'Explain push on one half and pull on the other both turn one way.'),
              q('Nhắc thớt nặng đang quay sẵn nên tự trôi qua hai lúc giằng thẳng trục.', 'Note the heavy moving stone glides past the two aligned spots.')
            ],
            model: q('Em nhìn tai cối chìa ra ngoài mép nhé: cây giằng không đẩy vào giữa mà đẩy lệch khỏi trục nên thớt xoay. Nửa vòng cô đẩy, sang nửa vòng kia cô kéo thì cả hai đều làm cối xoay cùng chiều; thớt nặng đang quay sẵn nên tự trôi qua chỗ thẳng trục thành vòng tròn.',
              'Look at the wooden lug sticking out at the rim: the pole pushes off-centre from the axle so the stone turns. Pushing one half and pulling the opposite half both spin it the same way, and the heavy moving stone glides past the straight-line spots.'),
            explain: q('Lời giải thích rõ ràng, gần gũi với em nhỏ: chỉ ra lực đặt lệch khỏi trục quay ở tai cối, đẩy và kéo ở hai nửa vòng đều làm xoay cùng chiều, và đà quay của thớt nặng đưa cối qua hai chỗ thẳng trục.',
              'A clear child-friendly reply points out the off-centre lug, shows how pushing and pulling on opposite halves spin the stone the same way, and notes the heavy stone glides past aligned spots.')
          }
        ],
        mission: q('Thử ở nhà (cùng người lớn ghim đinh): cắt một đĩa bìa cứng to bằng đĩa ăn, ghim tâm đĩa vào tấm xốp; chọc lỗ gần mép, gài que dài qua lỗ. Chỉ đẩy ra kéo vào cho đĩa quay trọn vòng, rồi thử lại với lỗ gần tâm. Vẽ hai lần thử và viết 2 câu nhận xét.',
          'Try at home (with an adult pinning): cut a plate-sized cardboard disc, pin its centre to foam; poke a rim hole and slip a long stick in. Push and pull to spin a full circle, then try an inner hole. Sketch both runs and write 2 sentences.')
      },
      review: {
        cards: [
          { id: 'p8cx-r1', front: q('Vì sao đẩy vào tai cối ở mép ngoài lại làm thớt cối quay được?', 'Why does pushing the outer ear lug make the upper stone turn?'),
            back: q('Vì đường thẳng chứa lực không đi qua trục quay, tạo ra moment lực M = F · d làm thớt xoay quanh trục.', 'Because the line of force misses the pivot, creating a turning moment M = F · d around the axle.') },
          { id: 'p8cx-r2', front: q('Tai cối dài hơn mang lại lợi gì và phải đổi lại điều gì?', 'What does a longer ear lug gain and what does it trade off?'),
            back: q('Khoảng cách d lớn hơn giúp đẩy nhẹ tay hơn, đổi lại đầu giằng đi vòng rộng hơn nên tay phải đẩy kéo quãng dài hơn.', 'A larger distance d needs less push, traded for a wider circle so the hands must move a longer distance.') },
          { id: 'p8cx-r3', front: q('Vì sao vừa đẩy ra vừa kéo vào mà cối vẫn quay cùng một chiều?', 'Why do both pushing out and pulling back spin the mill one way?'),
            back: q('Nửa vòng tay đẩy, nửa vòng đối diện tay kéo đều tạo tác dụng quay cùng chiều; thớt nặng tự trôi qua hai lúc thẳng trục.', 'Pushing one half and pulling the opposite half both turn the same way; the heavy stone glides past aligned spots.') },
          { id: 'p8cx-r4', front: q('Sợi dây treo cây giằng từ xà nhà có tác dụng gì?', 'What is the job of the rope hanging the pole from the beam?'),
            back: q('Dây treo đỡ trọng lượng cây giằng dài gần 2 m để tay người xay đỡ mỏi, chỉ cần tập trung đẩy kéo ngang.', 'The rope supports the weight of the nearly 2 m pole so the miller only pushes and pulls sideways.') },
          { id: 'p8cx-r5', front: q('Răng cối quá thưa hay quá khít ảnh hưởng thế nào tới gạo xay?', 'How do overly sparse or overly tight teeth affect milled rice?'),
            back: q('Răng cao và thưa làm nhiều hạt lọt qua chưa tróc vỏ; răng thấp và khít quá lại ép mạnh khiến nhiều hạt gạo bị vỡ.', 'Tall sparse teeth leave many grains unhulled; low tight teeth press too hard and break many rice grains.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
