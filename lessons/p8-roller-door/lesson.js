/* Lesson: p8-roller-door — Cửa cuốn nặng cả tạ: sao một tay cũng đẩy lên được? /
 * The heavy roller door: how can one hand push it up?
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - DASMA, Hiệp hội cửa Hoa Kỳ, TDS 272, https://www.dasma.com/wp-content/uploads/2021/12/TDS272.pdf [trích]:
 *   cửa cuốn càng lên thì phần treo càng nhẹ, cuộn càng to; tác dụng quay của lò xo giảm đều; cửa chỉ cân bằng đúng ở vài vị trí.
 * - Đại học Nebraska–Lincoln 2017, https://digitalcommons.unl.edu/cgi/viewcontent.cgi?article=1025&context=ureca [trích]:
 *   lò xo xoắn cất năng lượng khi cửa đóng và làm phần lớn việc nâng; cửa 200 pound có hai lò xo thì mỗi cái đỡ khoảng 100 pound.
 * - Gestsson 2017, https://hdl.handle.net/1946/26713 [trích]:
 *   lò xo cửa thường được thiết kế chịu ít nhất 10 000 lần đóng mở.
 * - B&D, https://admin.bnd.com.au/media/gsijmods/165023_02-esy-shutter-installation-manual.pdf [trích]:
 *   lò xo và giá đỡ chịu lực căng rất lớn, có thể gây thương tích nặng; không tự chỉnh, gọi thợ.
 * - ANATOMEC, https://www.youtube.com/watch?v=XwhN6nxxTzo [xem]:
 *   cửa khoảng 150 pound (68 kg) nâng được bằng một tay; lò xo yếu dần đúng lúc phần cửa treo ít dần; kéo xuống thì lò xo được xoắn lại.
 * - Minh Hoạt, https://www.youtube.com/watch?v=BjN9vMGfy1U [xem]:
 *   cửa cuốn kéo tay ở ta; lò xo khô mỡ thì cọ nhau, cửa nặng; số lò xo tính theo trọng tải cửa.
 *
 * Lưu ý phạm vi và số liệu: các phép tính lực và câu khối nặng treo qua ròng rọc là suy luận từ kiến thức chung.
 * Mọi tình huống, phép tính và bảng số liệu trong câu hỏi (hàn thêm lớp tôn dày, cửa tự chạy vọt lên, ba bánh bán kính 3/6/12 cm,
 * bạn Nam, thay lò xo bằng khối nặng qua ròng rọc, cửa 600 N với hai lò xo 270 N và ma sát 20 N, bảng bốn bộ cửa A/B/C/D,
 * đêm nghe tiếng keng và khe hở lò xo, thử dây thun với que và lực kế, em nhỏ thích đu đáy cửa) và trò 1 đều là giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', GREEN = '#15803d', BLUE = '#1d4ed8', RED = '#dc2626',
    AMBER = '#f59e0b', GOLD = '#facc15', SLATE = '#64748b',
    SKY = '#e0f2fe', LINE = '#334155', SURF = '#0284c7',
    STEEL = '#cbd5e1', DARK = '#475569', ORANGE = '#f97316';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|kg|N|lần|vòng|câu|nghìn)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|kg|N|times?|cycles?|turns?|sentences?|k)(?![a-z²³])/g, '$1\u00a0$2');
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

  function coil(x, y, w, turns, gap) {
    var out = '', step = w / turns;
    for (var i = 0; i < turns; i++) {
      if (gap && i === Math.floor(turns / 2)) continue;
      out += rect(x + i * step, y - 5, step * 0.72, 10, ORANGE, '#c2410c', 1.1, 2);
    }
    return out;
  }

  /* Compact roller door drawing inside a box [x, y, w, h] */
  function miniDoor(x, y, w, h, opts) {
    var o = opts || {};
    var rxL = x + 12, rxR = x + w - 18, innerW = rxR - (rxL + 6);
    var out = rect(rxL, y + 16, 6, h - 22, DARK, INK, 1.1, 1) +
      rect(rxR, y + 16, 6, h - 22, DARK, INK, 1.1, 1) +
      rect(rxL - 4, y + 14, w - 16, 6, LINE, INK, 1.1, 2) +
      rect(x + w / 2 - 3, y + 10, 6, 14, DARK, INK, 1.1, 1);
    out += coil(rxL + 8, y + 17, innerW / 2 - 12, o.open ? 4 : 7, o.gap);
    out += coil(x + w / 2 + 6, y + 17, innerW / 2 - 12, o.open ? 4 : 7, false);
    var slatH = o.open ? 22 : (o.half ? 48 : h - 38);
    out += rect(rxL + 6, y + 24, innerW, slatH, o.extra ? '#94a3b8' : STEEL, LINE, 1.4, 2);
    for (var sy = y + 34; sy < y + 20 + slatH; sy += 10) {
      out += path('M' + r1(rxL + 6) + ',' + r1(sy) + ' H' + r1(rxR), SLATE, 1.1);
    }
    out += rect(rxL + 6, y + 20 + slatH, innerW, 5, DARK, INK, 1.1, 1);
    if (o.bigRoll) {
      out += dot(x + w / 2, y + 17, 11, STEEL, LINE);
    }
    return out;
  }

  /* ---------- Hook figure ---------- */
  var figHook = card(
    rect(18, 22, 164, 136, '#f8fafc', SLATE, 2, 10) +
    miniDoor(36, 26, 128, 126, { open: false }) +
    go(100, 96, 100, 128, RED, 4) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(218, 22, 164, 136, '#f0fdf4', GREEN, 2, 10) +
    miniDoor(236, 26, 128, 126, { half: true }) +
    go(300, 114, 300, 82, GREEN, 4) +
    lab(100, 198, 'cửa nặng tạ', 'heavy door', RED) +
    lab(300, 198, 'đẩy một tay', 'one-hand lift', GREEN),
    240
  );

  /* ---------- Chain 1 (BEFORE c1): parts & opposing turning effects ---------- */
  var figParts = card(
    rect(22, 22, 156, 136, '#f8fafc', SLATE, 2, 10) +
    miniDoor(36, 26, 128, 126, { open: false }) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(222, 22, 156, 136, '#fff7ed', ORANGE, 2, 10) +
    dot(300, 88, 26, STEEL, LINE) +
    dot(300, 88, 10, ORANGE, '#c2410c') +
    go(268, 72, 268, 114, RED, 4) +
    go(332, 112, 332, 70, GREEN, 4) +
    lab(100, 198, 'trục, lò xo', 'shaft, springs', INK) +
    lab(300, 198, 'hai chiều', 'two torques', BLUE),
    240
  );

  var figMatch = card(
    rect(22, 22, 156, 136, '#fef2f2', RED, 2, 10) +
    miniDoor(36, 26, 128, 126, { open: false }) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(222, 22, 156, 136, '#f0fdf4', GREEN, 2, 10) +
    miniDoor(236, 26, 128, 126, { open: true, bigRoll: true }) +
    lab(100, 198, 'đóng: xoắn', 'shut: tight', RED) +
    lab(300, 198, 'mở: duỗi bớt', 'open: looser', GREEN),
    240
  );

  /* ---------- Chain 2 (BEFORE c2): energy storage, friction, fatigue ---------- */
  var figEnergy = card(
    rect(22, 22, 156, 136, SKY, BLUE, 2, 10) +
    coil(52, 82, 96, 8, false) +
    go(70, 54, 130, 54, BLUE, 4) +
    go(130, 114, 70, 114, GREEN, 4) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(222, 22, 156, 136, '#fff7ed', AMBER, 2, 10) +
    coil(252, 88, 96, 7, true) +
    dot(300, 88, 6, RED) +
    lab(100, 198, 'cất cơ năng', 'stores energy', BLUE) +
    lab(300, 198, 'mỏi dễ gãy', 'metal fatigue', RED),
    240
  );

  var figFriction = card(
    rect(20, 22, 360, 136, '#f8fafc', SLATE, 2, 10) +
    rect(82, 42, 12, 96, DARK, INK, 1.5, 2) +
    rect(96, 52, 84, 76, STEEL, LINE, 1.6, 2) +
    go(138, 112, 138, 66, GREEN, 4) +
    go(70, 68, 70, 112, RED, 4) +
    coil(224, 90, 116, 7, false) +
    dot(282, 62, 6, AMBER) +
    lab(100, 198, 'ma sát ở ray', 'rail friction', RED) +
    lab(300, 198, 'bôi mỡ: nhẹ', 'grease helps', GREEN),
    240
  );

  /* ---------- Chain 3 (AFTER c2): real measured numbers ---------- */
  var figRealNum = card(
    lab(200, 26, 'Số đo từ cửa thật', 'Real door figures', BLUE) +
    rect(12, 62, 376, 58, '#f0fdf4', GREEN, 1.8, 8) +
    lab(200, 88, 'lò xo chịu ~10 000 lần', 'springs ~10 000 cycles', GREEN) +
    rect(12, 130, 376, 58, '#fff7ed', AMBER, 1.8, 8) +
    lab(200, 156, 'cửa ~68 kg: 2 lò xo đỡ', '~68 kg door: 2 springs', BLUE),
    206
  );

  /* ---------- Summary diagram ---------- */
  var figSummary = card(
    miniDoor(36, 20, 128, 104, { half: true }) +
    path('M200,20 V118', '#cbd5e1', 2) +
    dot(300, 70, 24, STEEL, LINE) +
    dot(300, 70, 9, ORANGE, '#c2410c') +
    go(266, 54, 266, 94, RED, 4) +
    go(334, 94, 334, 54, GREEN, 4) +
    path('M20,136 H380', '#cbd5e1', 2) +
    path('M200,144 V264', '#cbd5e1', 2) +
    lab(100, 174, 'lò xo đỡ hộ', 'springs lift', ORANGE) +
    lab(300, 174, 'giảm cùng lúc', 'drops in step', GREEN) +
    lab(100, 232, 'bôi mỡ bớt cọ', 'grease cuts drag', BLUE) +
    lab(300, 232, 'gãy gọi thợ', 'call a pro', RED),
    274
  );

  /* ---------- Question figures (neutral, no answers leaked) ---------- */
  var figC1 = card(
    rect(22, 26, 156, 130, '#f8fafc', SLATE, 2, 10) +
    miniDoor(36, 30, 128, 122, { open: false, extra: true }) +
    go(188, 90, 224, 90, RED, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'hàn thêm tôn: đổi sao?', 'added steel: what shifts?', RED),
    244
  );

  var figC2 = card(
    rect(22, 26, 156, 130, '#fff7ed', AMBER, 2, 10) +
    miniDoor(36, 30, 128, 122, { half: true }) +
    go(100, 108, 100, 62, RED, 5) +
    go(188, 90, 224, 90, AMBER, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'tự vọt lên: sửa cách nào?', 'shoots up: best fix?', BLUE),
    244
  );

  var figP1 = card(
    rect(14, 24, 114, 130, SKY, BLUE, 2, 10) +
    dot(71, 84, 12, STEEL, LINE) + dot(71, 84, 4, ORANGE) +
    same(71, 136, '3 cm', BLUE, 22) +
    rect(142, 24, 114, 130, '#f0fdf4', GREEN, 2, 10) +
    dot(199, 84, 22, STEEL, LINE) + dot(199, 84, 4, ORANGE) +
    same(199, 136, '6 cm', GREEN, 22) +
    rect(270, 24, 116, 130, '#fff7ed', AMBER, 2, 10) +
    dot(328, 84, 34, STEEL, LINE) + dot(328, 84, 4, ORANGE) +
    same(328, 136, '12 cm', RED, 22) +
    lab(200, 198, 'bánh nào nhấc nặng nhất?', 'which lifts heaviest?', RED),
    244
  );

  var figP2 = card(
    rect(22, 26, 156, 130, '#f8fafc', SLATE, 2, 10) +
    miniDoor(36, 30, 128, 122, { open: false }) +
    go(188, 90, 224, 90, RED, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'bạn Nam nhầm ở đâu?', 'where is Nam wrong?', RED),
    244
  );

  var figP3 = card(
    rect(22, 26, 156, 130, SKY, SURF, 2, 10) +
    dot(100, 48, 12, STEEL, LINE) +
    path('M88,48 V116 M112,48 V124', LINE, 2.2) +
    rect(68, 72, 26, 22, STEEL, LINE, 1.5, 2) +
    rect(100, 104, 24, 32, DARK, INK, 1.5, 3) +
    go(112, 138, 112, 152, RED, 4) +
    go(188, 90, 224, 90, AMBER, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'cửa lên gần hết: ra sao?', 'near top: what happens?', BLUE),
    244
  );

  var figP4 = card(
    rect(10, 18, 184, 62, '#fef2f2', RED, 2, 10, ' class="p4-tile"') +
    lab(102, 44, 'cửa: 600 N', 'door: 600 N', RED) +
    rect(204, 18, 186, 62, '#f0fdf4', GREEN, 2, 10, ' class="p4-tile"') +
    lab(297, 44, '2 × 270 N', '2 × 270 N', GREEN) +
    rect(10, 94, 184, 62, '#fff7ed', AMBER, 2, 10, ' class="p4-tile"') +
    lab(102, 120, 'ma sát: 20 N', 'drag: 20 N', AMBER) +
    rect(204, 94, 186, 62, SKY, BLUE, 2, 10, ' class="p4-tile"') +
    lab(297, 120, 'tay đẩy: ? N', 'hand: ? N', BLUE) +
    lab(200, 196, 'Lực tay đẩy lên: ? N', 'Hand push up: ? N', RED),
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
    lab(200, 26, 'Bốn bộ cửa (giả sử)', 'Four door sets (assumed)', BLUE) +

    rect(4, 62, 74, 50, SKY, SLATE, 2, 6) + lab(41, 82, 'Bộ', 'Set', INK) +
    rect(82, 62, 156, 50, SKY, SLATE, 2, 6) + lab(160, 82, 'Đẩy (N)', 'Push (N)', INK) +
    rect(242, 62, 154, 50, SKY, SLATE, 2, 6) + lab(319, 82, 'Nghìn lần', 'k cycles', INK) +

    rect(4, 118, 74, 48, '#ffffff', SLATE, 2, 6, ' class="door-row"') + same(41, 149, 'A', INK, 22) +
    rect(82, 118, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 149, '60', INK, 22) +
    rect(242, 118, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 149, '10', INK, 22) +

    rect(4, 172, 74, 48, '#ffffff', SLATE, 2, 6, ' class="door-row"') + same(41, 203, 'B', INK, 22) +
    rect(82, 172, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 203, '150', INK, 22) +
    rect(242, 172, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 203, '30', INK, 22) +

    rect(4, 226, 74, 48, '#ffffff', SLATE, 2, 6, ' class="door-row"') + same(41, 257, 'C', INK, 22) +
    rect(82, 226, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 257, '70', INK, 22) +
    rect(242, 226, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 257, '25', INK, 22) +

    rect(4, 280, 74, 48, '#ffffff', SLATE, 2, 6, ' class="door-row"') + same(41, 311, 'D', INK, 22) +
    rect(82, 280, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 311, '180', INK, 22) +
    rect(242, 280, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 311, '8', INK, 22) +

    lab(200, 360, 'Bộ nào đạt cả hai?', 'Which set fits both?', RED),
    400
  );

  var figA1 = card(
    rect(22, 26, 156, 130, '#fef2f2', RED, 2, 10) +
    rect(28, 84, 144, 14, LINE, LINE, 1, 3) +
    [34, 47, 60, 73, 116, 129, 142, 155].map(function (x) { return rect(x, 66, 10, 50, '#f97316', '#9a3412', 1.6, 5); }).join('') +
    go(188, 90, 224, 90, RED, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'có khe hở: chuyện gì?', 'coil gap: what happened?', RED),
    244
  );

  var figA2 = card(
    rect(22, 26, 156, 130, SKY, SLATE, 2, 10) +
    path('M44,90 H156', ORANGE, 5) +
    path('M100,48 V132', '#92400e', 5) +
    rect(128, 52, 22, 16, '#ffffff', BLUE, 1.8, 3) +
    go(106, 60, 126, 60, BLUE, 3) +
    go(188, 90, 224, 90, SURF, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'thử dây thun công bằng?', 'fair rubber-band test?', BLUE),
    244
  );

  var figA3 = card(
    rect(22, 26, 156, 130, '#fff7ed', AMBER, 2, 10) +
    miniDoor(36, 30, 128, 122, { half: true }) +
    go(100, 110, 100, 142, RED, 4) +
    go(188, 90, 224, 90, RED, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'con ngăn em thế nào?', 'how do you stop them?', RED),
    244
  );

  var altParts = q('Bên trái là cửa cuốn kéo tay gồm trục cao, hai lò xo xoắn cam, nan xám trong hai ray; bên phải mũi tên đỏ trọng lượng kéo xuống và mũi tên xanh lò xo kéo quay lên.',
    'Left shows a manual roller door with shaft, orange springs and grey slats in two rails; right shows opposing downward weight and upward spring rotation.');
  var altMatch = q('Bên trái cửa đóng: tấm nan dài, lò xo xoắn căng nhiều vòng; bên phải cửa mở: cuộn trên trục to, lò xo duỗi bớt.',
    'Left closed door: long hanging slats, tight spring coils; right open door: thick roll on shaft, looser coils.');
  var altEnergy = q('Bên trái lò xo xoắn tích năng lượng khi đóng rồi trả lại khi mở; bên phải lò xo mỏi thép có vết gãy đỏ.',
    'Left spring stores energy on closing and releases it on opening; right fatigued spring shows a red break.');
  var altFriction = q('Bên trái nan cửa trượt trong ray gặp lực ma sát cản chiều đẩy lên; bên phải lò xo có giọt mỡ giúp giảm cọ sát.',
    'Left door slats sliding in a rail face opposing friction; right spring with grease drops reduces rubbing.');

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
    id: 'p8-roller-door',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng vật lí lớp 8. Cửa cuốn thép nặng cả tạ, không điện không mô tơ. Sao cô bán hàng chỉ cần một tay đẩy nhẹ là cửa chạy lên?',
      'Grade 8 physics extension. A heavy steel roller door with no motor rolls right up with one hand. How does a hidden spring make that possible?'),
    terms: [
      q('lực', 'force'),
      q('trọng lượng', 'weight'),
      q('trục quay', 'axis of rotation'),
      q('tác dụng làm quay', 'turning effect'),
      q('đòn bẩy', 'lever'),
      q('ma sát', 'friction'),
      q('lực đàn hồi', 'elastic force'),
      q('năng lượng', 'energy')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Minh Hoạt', verified: '2026-12-31', title: q('Vì sao cửa cuốn kéo tay bị nặng? (chỉ xem, thợ mới được tháo)', 'Why a hand-pulled roller door gets heavy (in Vietnamese, watch only)'), url: 'https://www.youtube.com/watch?v=BjN9vMGfy1U' },
      { kind: 'video', lang: 'en', source: 'ANATOMEC', verified: '2026-12-31', title: q('Lò xo đỡ tấm cửa nặng thế nào? (tiếng Anh)', 'How a garage door works: the springs that do the heavy lifting'), url: 'https://www.youtube.com/watch?v=XwhN6nxxTzo' }
    ],
    steps: {
      hook: {
        scenario: q('Sáng sớm cô bán tạp hoá mở khoá, đẩy nhẹ một tay, tấm cửa cuốn thép nặng cả tạ rầm rầm chạy lên. Cửa không có điện, không có mô tơ. Nhưng hôm lò xo gãy, hai người lớn xúm lại cũng khó nhấc.',
          'At dawn a shopkeeper unlocks her heavy steel roller door and pushes it up with one hand — no power, no motor. Yet when a spring snaps, two adults can barely lift it.'),
        prompt: q('Con đoán bộ phận nào ẩn trên trục cao đã giúp một tay đẩy nổi tấm cửa thép nặng như thế?',
          'What hidden part on the high shaft lets one hand push up such a heavy steel door?'),
        figure: { svg: figHook, alt: q('Bên trái là cửa cuốn đóng kín có mũi tên trọng lượng nặng chỉ xuống; bên phải cửa nâng lên bằng một lực đẩy nhỏ.',
          'Left shows a closed roller door with a heavy downward weight arrow; right shows the door lifting with a gentle upward push.') },
        options: [
          { text: q('Thanh nam châm lớn trên trần hút tấm cửa thép dính lên trên', 'A giant ceiling magnet pulls the steel door slats upward') },
          { text: q('Lò xo xoắn quanh trục luôn muốn duỗi ra nên đỡ gần hết cửa', 'A torsion spring on the shaft unwinds and lifts it') },
          { text: q('Hai ray nhôm làm khối lượng tấm cửa thép giảm còn vài kg', 'Two rails make the steel door’s mass shrink to a few kg') }
        ],
        answer: 1,
        reveal: q('Quanh **trục quay** trên cao có **lò xo xoắn** bị vặn căng khi đóng cửa. Khi mở, lò xo muốn duỗi ra nên tạo **tác dụng làm quay** cuốn cửa lên, đỡ hộ gần hết **trọng lượng** tấm cửa để tay chỉ cần đẩy thêm chút lực.',
          'Around the high **shaft** sits a **torsion spring** wound tight when the door closes. On opening, it tries to unwind, creating an upward **turning effect** that supports most of the door’s **weight** so one hand needs only a small push.')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều là cửa cuốn kéo tay mẫu giả sử. Con chọn ca, đoán trước rồi mới thấy kết quả. Mỗi ca chỉ tính lần đoán đầu.',
          'All cases in Game 1 use an assumed sample manual door. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'p8-roller-door/lab',
        tasks: [
          { id: 'p8cu-t1', auto: true, text: q('Mở Đẩy cửa nhẹ tay hơn hay nặng tay hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Easier or harder to push up? Get 4 cases right on the first guess.') },
          { id: 'p8cu-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'p8cu-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những thay đổi nào làm cửa nhẹ tay hơn, nặng hơn hay vẫn thế?', 'Answer for yourself, then tick: in Game 1, which changes made pushing easier, harder, or the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Lò xo xoắn trên trục đỡ tấm cửa thế nào?', 'How the shaft’s torsion spring supports the door'),
            items: [
              { svg: figParts, alt: altParts,
                text: q('Lò xo xoắn gắn tường và trục; khi duỗi nó quay trục cuốn cửa lên, ngược chiều trọng lượng cửa.', 'The spring links wall and shaft; unwinding turns the shaft upward against the door’s downward weight.') },
              { svg: figMatch, alt: altMatch,
                text: q('Cửa đóng thì phần treo nặng nhất đúng lúc lò xo xoắn căng nhất; cửa lên cao cả hai cùng giảm.', 'Closed door hangs heaviest just when the spring is tightest; as it rises, both drop together.') }
            ]
          },
          {
            type: 'check',
            question: mc('p8cu-c1', 'explain',
              q('Giả sử chủ nhà hàn thêm một lớp tôn dày vào tấm cửa cũ nhưng để nguyên lò xo. Sau đó, đẩy lên và kéo xuống đổi thế nào?',
                'Suppose an owner welds a thick extra steel sheet onto an old door without changing the springs. How do pushing up and pulling down change?'),
              [
                [q('Đẩy lên nhẹ hơn còn kéo xuống nặng hơn vì tấm cửa dày tạo đà tốt', 'Pushing up feels lighter while pulling down feels harder from extra thickness'),
                  q('Hàn thêm tôn dày làm trọng lượng tấm cửa tăng lên hay giảm đi?', 'Does welding a thick steel sheet increase or decrease the door’s weight?')],
                [q('Cả đẩy lên lẫn kéo xuống đều không đổi vì hai lò xo tự khoẻ thêm', 'Both pushing up and pulling down stay the same as springs grow stronger'),
                  q('Lò xo để nguyên thì lực đỡ của nó có tự tăng theo lớp tôn mới hàn không?', 'If the springs stay untouched, can their upward force grow by itself?')],
                [q('Đẩy lên nặng hơn, kéo xuống nhẹ hơn và cửa dễ tụt vì cửa nặng hơn lò xo đỡ', 'Pushing up feels harder, pulling down feels lighter, and the door drops easily'),
                  q('Trọng lượng cửa tăng trong khi lò xo giữ nguyên nên đẩy lên cần thêm sức, còn kéo xuống dễ bị tụt.', 'Added weight outstrips unchanged springs, making lifting harder and lowering much lighter and prone to drop.'), true],
                [q('Cửa tự vọt lên trần ngay khi mở khoá vì lớp tôn dày kéo lò xo căng thêm', 'The door shoots up on unlocking because extra steel stretches the springs'),
                  q('Trọng lượng lớn hơn kéo tấm cửa đi xuống hay kéo cửa bay lên trần?', 'Does greater downward weight pull the door down or push it upward?')]
              ],
              q('Hàn thêm tôn làm trọng lượng tấm cửa tăng rõ rệt trong khi lực đỡ của lò xo không đổi. Do đó tay phải đẩy mạnh hơn khi mở, còn khi kéo xuống cửa nặng kéo phụ nên nhẹ hơn và dễ tụt.',
                'Adding steel increases door weight while spring lift stays unchanged. Pushing up takes more effort, whereas pulling down feels lighter and the door tends to drop.'),
              { svg: figC1, alt: q('Tấm cửa cuốn màu sẫm đã hàn thêm tôn dày, chỉ mũi tên sang ô dấu hỏi đẩy lên và kéo xuống đổi sao.', 'A darker roller door with added thick steel points to a question mark box asking how lifting and lowering change.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Cửa càng lên cao càng nặng tay?” Không hẳn. Càng lên cao, số nan còn treo càng ít.', '“Does the door get heavier as it rises?” Not really. The higher it goes, the fewer slats are still hanging.') },
          {
            type: 'chain',
            title: q('Cất năng lượng, ma sát và tuổi thọ lò xo', 'Stored energy, friction, and spring lifespan'),
            items: [
              { svg: figEnergy, alt: altEnergy,
                text: q('Kéo cửa xuống là xoắn lò xo cất năng lượng; dùng lâu thép mỏi rồi gãy, cửa mất lực đỡ.', 'Pulling down rewinds the spring to store energy; after many cycles metal fatigues and snaps.') },
              { svg: figFriction, alt: altFriction,
                text: q('Cuộn to dần làm lệch nhẹ; nan cọ ray và vòng lò xo khô gây ma sát, bôi mỡ đẩy nhẹ hơn.', 'Growing coils shift balance slightly; dry rails and spring coils add friction that grease reduces.') }
            ]
          },
          {
            type: 'check',
            question: mc('p8cu-c2', 'real-world',
              q('Giả sử một cửa cuốn khác cứ buông tay ở nửa chừng là tự chạy vọt lên, kéo xuống rất mỏi. Cách xử lí nào đúng nhất?',
                'Suppose another roller door shoots upward whenever released halfway and tires you out pulling it down. What is the right fix?'),
              [
                [q('Gọi thợ chuyên môn kiểm tra và nới bớt lực căng lò xo cho vừa', 'Call a trained technician to loosen spring tension to match the door'),
                  q('Lò xo đang căng quá mạnh so với trọng lượng cửa; thợ có dụng cụ chỉnh an toàn cho cân lại.', 'The springs are wound too tightly for the door’s weight; a trained technician can safely reduce tension.'), true],
                [q('Đổ thật nhiều dầu trơn vào hai ray để tấm cửa tụt nặng xuống hơn', 'Pour lots of oil into both rails so the door drops down heavier'),
                  q('Đổ thêm dầu làm giảm ma sát trong ray thì cửa đang muốn vọt lên sẽ chạy chậm lại hay vọt mạnh hơn?', 'Adding oil cuts rail friction — will a door already shooting up slow down or shoot up faster?')],
                [q('Mỗi lần đóng cửa thì nhảy lên đu cả người vào tay nắm kéo xuống', 'Hang your full body weight on the bottom handle every time you close it'),
                  q('Đu cả người vào đáy cửa vừa nguy hiểm vừa có giải quyết được chuyện lò xo đang căng sai mức không?', 'Hanging on a moving door is unsafe and never fixes the overtensioned spring itself, right?')],
                [q('Thay tay nắm ở đáy cửa bằng chiếc tay nắm to hơn cho dễ cầm', 'Swap the bottom handle for a bigger one to grip more easily'),
                  q('Tay nắm to hơn có làm giảm bớt lực căng quá mức của lò xo trên trục không?', 'Does a larger handle reduce the excessive tension of the shaft springs?')]
              ],
              q('Cửa buông tay mà tự vọt lên nghĩa là lực đàn hồi của lò xo lớn hơn trọng lượng cửa. Vì lò xo chứa năng lượng lớn rất nguy hiểm, cần gọi thợ nới bớt lực căng.',
                'Shooting upward on release means spring tension exceeds door weight. Because wound springs store dangerous energy, call a technician to ease the tension.'),
              { svg: figC2, alt: q('Tấm cửa cuốn ở nửa chừng có mũi tên đỏ vọt lên trên, chỉ sang ô dấu hỏi nên xử lí cách nào.', 'A half-open roller door with a red upward arrow points to a question mark box asking the best fix.') })
          },
          {
            type: 'chain',
            title: q('Những con số thật của cửa cuốn kéo tay', 'Real numbers from hand-pulled roller doors'),
            items: [
              { svg: figRealNum, alt: q('Số thật: lò xo cửa thông dụng thiết kế chịu khoảng 10 000 lần đóng mở; cửa nặng khoảng 68 kg dùng hai lò xo đỡ gần hết.', 'Real figures: standard door springs are rated around 10 000 cycles; a ~68 kg door uses two springs lifting most of its weight.'),
                text: q('Lò xo cửa thông dụng thường thiết kế chịu khoảng 10 000 lần đóng mở trước khi mỏi thép.', 'Common door springs are typically designed for about 10 000 open-close cycles before fatigue.') },
              { svg: figParts, alt: altParts,
                text: q('Một cửa ga-ra nặng khoảng 68 kg có hai lò xo đỡ gần hết nên một tay vẫn nâng lên được.', 'A ~68 kg garage door uses two springs supporting nearly all its weight so one hand lifts it.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Số thật: lò xo cửa thường chịu khoảng 10 000 lần đóng mở; cửa ~68 kg được hai lò xo đỡ gần hết để một tay nâng.', 'Real data: door springs last ~10 000 cycles; a ~68 kg door is largely balanced by two springs for one-hand lift.') },
          { type: 'callout', kind: 'model', text: q('Mọi tình huống, phép tính, bảng bốn bộ cửa trong câu hỏi và trò 1 đều là giả sử để luyện tập.', 'All stories, calculations, four-door tables in exercises and Game 1 cases are assumed for practice.') },
          { type: 'callout', kind: 'warning', text: q('Lò xo đang xoắn chứa năng lượng lớn, bật ra gây thương tích nặng; không chạm, không tháo, không chơi dưới cửa; gọi thợ khi sửa.', 'Wound springs store dangerous energy; never touch, loosen, or play under a moving door — always call a technician.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: lò xo đỡ hộ trọng lượng, cả hai giảm cùng lúc khi mở, bôi mỡ giảm ma sát, gãy gọi thợ.', 'Summary diagram: springs lift weight, both drop together on opening, grease cuts friction, call a pro if broken.') },
        keyPoints: [
          { svg: figParts, alt: altParts, text: q('Lò xo xoắn quay trục cuốn cửa lên, đỡ hộ trọng lượng cửa.', 'Torsion springs turn the shaft upward, supporting the door’s weight.') },
          { svg: figMatch, alt: altMatch, text: q('Cửa lên cao thì phần treo nhẹ bớt đúng lúc lò xo yếu bớt.', 'As the door rises, hanging weight and spring lift drop together.') },
          { svg: figFriction, alt: altFriction, text: q('Bôi mỡ giảm ma sát ở ray và các vòng lò xo khô.', 'Grease reduces friction in rails and dry spring coils.') },
          { svg: figEnergy, alt: altEnergy, text: q('Kéo xuống cất năng lượng; lò xo mỏi dễ gãy, cần gọi thợ.', 'Closing stores energy; fatigued springs snap and need a technician.') }
        ],
        links: [
          { lesson: 'p8-lever', note: q('Bài Đòn bẩy giải thích tác dụng làm quay phụ thuộc cả độ lớn lực lẫn khoảng cách từ lực tới trục quay.', 'Levers explains how turning effect depends on both force size and distance from the axis.') }
        ]
      },
      practice: {
        questions: [
          mc('p8cu-p1', 'connect',
            q('Nối bài Đòn bẩy. Ba trục gắn cùng một lò xo như nhau, dây kéo cửa quấn quanh bánh bán kính 3 cm, 6 cm và 12 cm. Bánh nào nhấc được cửa nặng nhất?',
              'Link to Levers. Three shafts carry identical springs, with cables wound on drums of radius 3 cm, 6 cm and 12 cm. Which drum lifts the heaviest door?'),
            [
              [q('Bánh bán kính 12 cm vì vòng ngoài rộng nhất nên tạo lực kéo lớn nhất', 'The 12 cm drum because the widest rim creates the strongest pulling force'),
                q('Cùng một tác dụng làm quay từ lò xo, khoảng cách từ dây tới trục càng lớn thì lực kéo dây lớn lên hay nhỏ đi?', 'For the same spring turning effect, does a bigger distance to the shaft make rope force larger or smaller?')],
              [q('Bánh bán kính 6 cm vì cỡ vừa phải luôn cho lực nâng lớn nhất ở giữa', 'The 6 cm drum because a medium radius always gives the peak lift'),
                q('So sánh khoảng cách 3 cm, 6 cm và 12 cm: khoảng cách nào ngắn nhất để lực kéo dây lớn nhất?', 'Compare 3 cm, 6 cm and 12 cm: which shortest distance produces the biggest lifting force?')],
              [q('Cả ba bánh nhấc được nặng như nhau vì đều gắn cùng một lò xo y hệt', 'All three drums lift the exact same weight since they share one spring'),
                q('Giống đòn bẩy, khi cánh tay đòn tải thay đổi thì vật nặng nâng được có giữ nguyên không?', 'Just like a lever, when the load distance to the pivot changes, does the lifted weight stay equal?')],
              [q('Bánh bán kính 3 cm vì dây gần trục nhất nên cùng tác dụng quay cho lực lớn nhất', 'The 3 cm drum because the cable is closest to the shaft, giving peak force'),
                q('Cùng tác dụng làm quay của lò xo, khoảng cách tới trục nhỏ nhất (3 cm) cho lực nâng dây lớn nhất.', 'With the same spring turning effect, the smallest radius (3 cm) yields the largest lifting force.'), true]
            ],
            q('Tác dụng làm quay phụ thuộc lực nhân khoảng cách tới trục. Cùng tác dụng làm quay từ lò xo, bánh bán kính nhỏ nhất (3 cm) có khoảng cách ngắn nhất nên tạo lực nâng lớn nhất.',
              'Turning effect depends on force times distance to the shaft. For the same spring turning effect, the smallest radius (3 cm) has the shortest arm and produces the greatest lifting force.'),
            { svg: figP1, alt: q('Ba bánh xe trên trục có bán kính 3 cm, 6 cm và 12 cm, hỏi bánh nào nhấc được cửa nặng nhất.', 'Three shaft drums of radii 3 cm, 6 cm and 12 cm asking which lifts the heaviest door.') }),
          mc('p8cu-p2', 'find-error',
            q('Bạn Nam nói: “Nhờ có lò xo nên khối lượng tấm cửa thép giảm xuống chỉ còn vài kg.” Bạn Nam nhầm ở đâu?',
              'Nam says: “Thanks to the springs, the steel door’s mass shrinks down to just a few kg.” Where is Nam wrong?'),
            [
              [q('Lò xo làm khối lượng tấm cửa giảm còn đúng một nửa chứ không phải vài kg', 'Springs cut the steel door’s mass exactly in half, not to a few kg'),
                q('Lò xo chỉ đẩy đỡ tấm cửa lên hay có cắt bớt lượng thép tạo nên tấm cửa không?', 'Do springs only push upward on the door, or do they remove steel from it?')],
              [q('Khối lượng cửa không đổi; lò xo chỉ tạo lực đỡ hộ nên tay đẩy nhẹ hơn', 'The door’s mass stays unchanged; springs simply lift most of it for your hand'),
                q('Lượng thép và khối lượng tấm cửa vẫn nguyên; ta thấy nhẹ vì lò xo đã gánh hộ gần hết trọng lượng.', 'The steel door keeps its full mass; it feels light only because springs support most of its weight.'), true],
              [q('Khối lượng có giảm thật, nhưng chỉ giảm trong lúc cửa đang chạy lên', 'The mass really drops, but only while the door is moving up'),
                q('Lúc cửa chạy lên, có miếng thép nào rời khỏi tấm cửa không?', 'As the door moves up, does any steel leave it?')],
              [q('Phần khối lượng bớt đi của cửa đã chuyển sang lò xo, làm lò xo nặng thêm', 'The mass the door lost has moved into the springs, making them heavier'),
                q('Lò xo tác dụng lực lên trục. Lực ấy có mang theo thép của tấm cửa không?', 'The spring applies a force to the shaft. Does that force carry any steel away from the door?')]
            ],
            q('Khối lượng tấm cửa thép không hề giảm đi. Lò xo xoắn chỉ tác dụng lực đỡ hộ gần hết trọng lượng tấm cửa, nên tay ta chỉ cần đẩy phần nhỏ còn lại.',
              'The steel door’s mass does not change at all. Torsion springs simply exert an upward force carrying most of its weight, leaving only a small share for your hand.'),
            { svg: figP2, alt: q('Tấm cửa cuốn thép đóng kín, chỉ mũi tên sang ô dấu hỏi bạn Nam nhầm ở đâu.', 'A closed steel roller door points to a question mark box asking where Nam is wrong.') }),
          mc('p8cu-p3', 'what-if',
            q('Giả sử bỏ lò xo, thay bằng một khối nặng treo qua ròng rọc nặng đúng bằng cả tấm cửa. Khi cửa cuốn lên gần hết, chuyện gì dễ xảy ra?',
              'Suppose springs are replaced by a hanging counterweight over a pulley equal to the whole door’s weight. When the door is nearly rolled up, what likely happens?'),
            [
              [q('Cửa bị giật mạnh lên trên và rất khó kéo xuống vì khối nặng kéo không đổi', 'The door jerks upward and becomes hard to pull down as counterweight stays full'),
                q('Phần cửa còn treo rất nhẹ trong khi khối nặng vẫn kéo bằng cả tấm cửa, nên cửa bị giật lên.', 'Little door weight still hangs while the counterweight pulls with full weight, jerking the door upward.'), true],
              [q('Cửa tự tụt mạnh xuống nền vì khối nặng bên ròng rọc nhẹ đi theo tấm cửa', 'The door slams to the floor because the hanging block grows lighter too'),
                q('Khối nặng treo qua ròng rọc có tự giảm khối lượng khi tấm cửa cuộn lên trục không?', 'Does a solid hanging counterweight lose weight as the door rolls onto the shaft?')],
              [q('Cửa cân bằng êm ái ở mọi độ cao vì khối nặng luôn bằng phần cửa đang treo', 'The door stays smoothly balanced at every height as both weights match'),
                q('Khi cửa lên gần hết, phần nan còn treo có còn nặng bằng cả tấm cửa lúc đóng không?', 'When nearly open, does the short hanging strip still weigh as much as the full closed door?')],
              [q('Cửa đứng yên và đẩy tiếp rất nặng vì cuộn nan trên trục đã to ra', 'The door stops and gets very hard to push because the roll on the shaft is bigger'),
                q('Cuộn to ra thật. Nhưng phần còn treo kéo xuống mạnh hơn hay yếu hơn khối nặng kéo lên?', 'The roll does grow. But does the hanging part pull down harder or more weakly than the weight pulls up?')]
            ],
            q('Khối nặng treo qua ròng rọc luôn kéo với lực bằng cả tấm cửa. Khi cửa đã cuốn gần hết lên trục, phần nan còn treo rất nhẹ nên khối nặng thắng áp đảo, giật cửa lên và làm ta rất khó kéo xuống.',
              'A pulley counterweight always pulls with the full door weight. Once most slats roll onto the shaft, little weight remains hanging, so the counterweight overpowers it, jerking the door up.'),
            { svg: figP3, alt: q('Ròng rọc trên cao nối phần cửa ngắn bên trái với khối nặng lớn bên phải có mũi tên kéo xuống, chỉ sang ô dấu hỏi.', 'A pulley links a short door strip on left to a heavy downward-pulling block on right, pointing to a question mark box.') }),
          {
            id: 'p8cu-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử tấm cửa đang treo nặng 600 N. Hai lò xo, mỗi cái đỡ 270 N. Ma sát ở ray là 20 N. Để đẩy cửa lên đều, tay cần đẩy bao nhiêu N?',
              'Suppose the hanging door weighs 600 N. Two springs each support 270 N. Rail friction is 20 N. How many N must a hand push upward to lift it steadily?'),
            figure: { svg: figP4, alt: q('Bốn ô số giả sử: cửa nặng 600 N, hai lò xo mỗi cái đỡ 270 N, ma sát ray 20 N, hỏi lực tay đẩy lên bao nhiêu N.', 'Four assumed tiles: door 600 N, two springs at 270 N each, friction 20 N, asking hand push in N.') },
            answer: 80, tolerance: 0, unit: q('N', 'N'),
            commonErrors: [
              { value: 60, feedback: q('60 N mới đủ bù phần trọng lượng còn dư. Khi đẩy cửa trượt lên trong ray, tay còn phải thắng thêm lực nào?', '60 N covers only the leftover weight. When pushing slats upward in the rails, what extra opposing force must you overcome?') },
              { value: 350, feedback: q('Con mới trừ lực đỡ của một lò xo. Đề bài nói trên trục có mấy lò xo cùng đỡ cửa?', 'You subtracted only one spring. How many springs on the shaft support the door together?') },
              { value: 40, feedback: q('Con đã trừ đi 20 N ma sát. Ma sát cản chuyển động đi lên thì giúp tay đẩy nhẹ hơn hay bắt tay đẩy mạnh hơn?', 'You subtracted 20 N of friction. Does opposing friction make pushing up easier or harder?') }
            ],
            wrongFeedback: q('Con tính tổng lực đỡ của hai lò xo trước, trừ khỏi 600 N rồi cộng thêm lực ma sát cản trở nhé?', 'Find total support from both springs first, subtract from 600 N, then add opposing rail friction?'),
            hint: q('Hai lò xo đỡ gấp đôi một cái; lấy trọng lượng cửa trừ phần lò xo đỡ rồi cộng thêm ma sát ray.', 'Two springs lift twice one; subtract their total from door weight and add rail friction.'),
            explain: q('Hai lò xo đỡ tổng cộng 2 × 270 = 540 N. Phần trọng lượng còn lại là 600 − 540 = 60 N. Cộng thêm ma sát cản 20 N, tay cần đẩy 60 + 20 = 80 N.',
              'Two springs support 2 × 270 = 540 N. Leftover weight is 600 − 540 = 60 N. Adding 20 N of opposing friction gives 60 + 20 = 80 N.')
          },
          {
            id: 'p8cu-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng nối tiếp nhau của cửa cuốn kéo tay từ tối tới sáng hôm sau.',
              'Put these five stages of a manual roller door from evening to next morning in order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty boxes numbered 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Cửa đang cuốn gọn hết trên trục cao', 'The door is rolled fully up on the shaft') },
              { text: q('Tay kéo cửa xuống, lò xo bị xoắn thêm', 'Hands pull the door down, winding the springs') },
              { text: q('Đáy cửa chạm nền và khoá được cài chặt', 'The bottom touches the floor and locks shut') },
              { text: q('Sáng ra mở khoá, tay đẩy nhẹ lên', 'In the morning it unlocks and a hand pushes up') },
              { text: q('Lò xo duỗi bớt và nan quấn lại lên trục', 'Springs unwind partly and slats roll onto shaft') }
            ],
            wrongFeedback: q('Con soát từng cặp chặng liền nhau: phải kéo xuống cho lò xo xoắn rồi mới chạm nền cài khoá, sáng ra mở khoá trước khi nan quấn lên chứ?', 'Check neighbouring steps: must the door be pulled down to wind springs before locking at floor level, and unlocked before rolling up?'),
            hint: q('Bắt đầu từ lúc cửa còn cuốn hết trên trục buổi tối và kết thúc khi nan quấn lại lên trục buổi sáng.', 'Start when the door is rolled up in the evening and end as slats roll back up in the morning.'),
            explain: q('Chu trình đi từ cửa cuốn trên trục, kéo xuống xoắn lò xo, chạm nền cài khoá, sáng mở khoá đẩy nhẹ, rồi lò xo duỗi bớt cuốn nan lên trục.',
              'The cycle runs from rolled up, pulled down winding springs, locked on the floor, unlocked and pushed up next morning, to springs unwinding and rolling slats up.')
          },
          mc('p8cu-p6', 'real-world',
            q('Bảng giả sử ghi bốn bộ cửa theo lực tay cần đẩy (N) và tuổi thọ lò xo (nghìn lần). Cần lực đẩy không quá 100 N và chịu ít nhất 20 nghìn lần thì chọn bộ nào?',
              'This assumed table lists four door sets by hand push (N) and spring life (k cycles). Needing push at most 100 N and life at least 20 k cycles, which set fits?'),
            [
              [q('Bộ A vì lực tay cần đẩy chỉ 60 N, nhẹ nhất trong cả bốn bộ', 'Set A because 60 N is the lightest hand push of all four'),
                q('Bộ A đẩy nhẹ 60 N đạt mốc, nhưng tuổi thọ 10 nghìn lần có đạt ít nhất 20 nghìn lần không?', 'Set A meets 60 N push, yet do 10 k cycles reach the 20 k minimum?')],
              [q('Bộ B vì lò xo chịu tới 30 nghìn lần, bền nhất trong bảng này', 'Set B because 30 k cycles is the longest spring life here'),
                q('Bộ B rất bền (30 nghìn lần), nhưng lực tay đẩy 150 N có không quá 100 N không?', 'Set B lasts 30 k cycles, yet is 150 N push at most 100 N?')],
              [q('Bộ C vì đẩy 70 N và lò xo chịu 25 nghìn lần, đạt cả hai mốc', 'Set C with 70 N push and 25 k cycles, meeting both targets'),
                q('Bộ C có lực đẩy 70 N (≤ 100 N) và tuổi thọ 25 nghìn lần (≥ 20 nghìn lần), đạt cả hai.', 'Set C needs 70 N push (≤ 100 N) and lasts 25 k cycles (≥ 20 k), meeting both rules.'), true],
              [q('Bộ D vì đẩy 180 N và lò xo chịu 8 nghìn lần giúp tập tay khoẻ', 'Set D with 180 N push and 8 k cycles for a strong arm workout'),
                q('Con so cả hai số của bộ D (180 N và 8 nghìn lần) với mốc ≤ 100 N và ≥ 20 nghìn lần nhé?', 'Check both numbers for Set D (180 N and 8 k) against ≤ 100 N and ≥ 20 k?')]
            ],
            q('Bộ C đạt cả hai yêu cầu: lực tay đẩy 70 N (≤ 100 N) và tuổi thọ lò xo 25 nghìn lần (≥ 20 nghìn lần). Bộ A chóng mỏi (10 nghìn), bộ B quá nặng (150 N), bộ D trượt cả hai.',
              'Set C meets both rules: 70 N push (≤ 100 N) and 25 k cycles (≥ 20 k). Set A wears out too soon (10 k), Set B is too heavy (150 N), and Set D misses both.'),
            { svg: figP6, alt: q('Bảng giả sử bốn bộ cửa: A 60 N và 10 nghìn lần; B 150 và 30; C 70 và 25; D 180 và 8; hỏi bộ nào đạt.', 'Assumed table of four sets: A 60 N and 10 k; B 150 and 30; C 70 and 25; D 180 and 8; asks which fits.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế về lò xo gãy trong đêm, cách thử dây thun công bằng và ngăn em nhỏ đu đáy cửa. Mọi tình huống đều là giả sử.',
          'Three real-world cases on a spring snapping at night, a fair rubber-band test, and stopping a younger sibling from hanging on the door. All scenarios are assumed.'),
        questions: [
          mc('p8cu-a1', 'real-world',
            q('Giả sử ban đêm nghe tiếng “keng” trên trục, sáng ra cửa nặng trĩu và giữa các vòng một lò xo có khe hở. Con đoán chuyện gì và nên làm gì?',
              'Suppose you hear a loud “twang” at night, the door feels dead heavy at dawn, and one spring shows a gap between coils. What happened and what should you do?'),
            [
              [q('Lò xo chỉ bị tuột nhẹ, tự lấy kìm leo lên vặn lại cho khít', 'The spring merely slipped; climb up with pliers to tighten it yourself'),
                q('Lò xo cửa cuốn chứa năng lượng xoắn rất lớn — tự leo lên tháo vặn có an toàn không?', 'Door springs store huge elastic energy — is climbing up with pliers ever safe?')],
              [q('Một lò xo đã gãy mất lực đỡ; ngừng dùng, tránh xa và gọi thợ', 'One spring snapped, losing support; stop using it, keep off and call a pro'),
                q('Tiếng keng và khe hở báo lò xo đã gãy; dừng mở cửa, đứng tránh xa và gọi thợ chuyên môn sửa.', 'The twang and coil gap mean a snapped spring; stop using the door, keep clear and call a technician.'), true],
              [q('Ray cửa bị khô mỡ ban đêm, chỉ cần đổ nước lạnh vào ray là nhẹ lại', 'Rails dried out overnight; just pour cold water in the rails to lighten it'),
                q('Nước lạnh có nối lại được khe hở trên vòng lò xo thép đang gãy không?', 'Can cold water repair a physical gap in a broken steel spring coil?')],
              [q('Trời lạnh làm lò xo co lại nên có khe; chờ nắng ấm rồi mở như cũ', 'Cold air shrank the spring and left a gap; wait for the sun, then open as usual'),
                q('Co lại vì lạnh thì rất từ từ và rất ít. Còn tiếng “keng” thì sao?', 'Shrinking from cold is slow and tiny. What about the loud twang?')]
            ],
            q('Tiếng “keng” ban đêm, cửa nặng trĩu và khe hở tách vòng là dấu hiệu rõ của lò xo bị gãy do mỏi thép. Cần ngừng sử dụng, không chạm vào trục và gọi thợ chuyên môn thay.',
              'The night “twang”, dead-heavy door and coil gap signal a snapped spring from metal fatigue. Stop using the door, keep hands off the shaft and call a technician.'),
            { svg: figA1, alt: q('Lò xo cam quấn quanh trục, ở giữa có một khe hở tách các vòng ra hai phía; bên cạnh là ô dấu hỏi.', 'An orange spring around a shaft with a gap splitting its coils in two, next to a question mark box.') }),
          mc('p8cu-a2', 'real-world',
            q('Giả sử con muốn thử xem dây thun xoắn nhiều vòng hơn có quay khoẻ hơn không bằng một que xuyên dây thun và lực kế nhỏ. Bày thử thế nào cho công bằng?',
              'Suppose you test whether twisting a rubber band more turns makes it turn harder using a stick through the band and a small spring scale. How do you make the test fair?'),
            [
              [q('Dùng dây thun mảnh cho 5 vòng rồi đổi sang dây thun dày cho 15 vòng', 'Use a thin band for 5 turns and switch to a thick band for 15 turns'),
                q('Đổi luôn sang dây thun dày khác thì làm sao biết lực tăng là do số vòng xoắn?', 'If you change band thickness too, how can you tell turn count caused the extra force?')],
              [q('Lần đầu móc lực kế sát dây thun, lần sau móc tuốt ra đầu que xa hẳn', 'Hook the scale near the band first, then far out at the stick tip next'),
                q('Đổi khoảng cách móc lực kế tới trục quay sẽ làm số đo lực đổi theo đòn bẩy chứ?', 'Changing where the scale hooks changes lever distance — will that distort the force reading?')],
              [q('Chỉ ước lượng bằng tay xem lần nào que bật đau hơn mà không cần đo', 'Just feel by hand which snap stings more without measuring with the scale'),
                q('Cảm giác bằng tay có chính xác và lặp lại công bằng như đọc số đo trên lực kế không?', 'Is a hand guess as fair and repeatable as reading numbers from the spring scale?')],
              [q('Giữ cùng dây thun, cùng que, móc lực kế một chỗ; chỉ đổi số vòng và đo vài lần', 'Keep same band, stick and hook spot; vary only turn count and repeat'),
                q('Giữ cố định dây thun, que và vị trí móc, chỉ thay đổi số vòng xoắn và đo lặp lại mới công bằng.', 'Keeping band, stick and hook spot fixed while varying only turns and repeating measurements gives a fair test.'), true]
            ],
            q('Phép thử công bằng giữ nguyên một dây thun, một cây que và đúng một vị trí móc lực kế; chỉ thay đổi số vòng xoắn và đo lặp lại vài lần để so sánh lực.',
              'A fair test keeps the same rubber band, stick and hook spot fixed; vary only the number of turns and repeat measurements to compare force.'),
            { svg: figA2, alt: q('Dây thun cam có que xuyên ngang và lực kế nhỏ móc ở một điểm cố định, chỉ sang ô dấu hỏi cách thử công bằng.', 'An orange rubber band with a cross stick and small spring scale at one spot points to a question mark box.') }),
          {
            id: 'p8cu-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ thích đu vào đáy cửa cuốn để cửa kéo mình lên. Con ngăn và giải thích với em thế nào?',
              'A younger sibling loves hanging onto the bottom of a roller door to ride up. How do you stop them and explain why?'),
            figure: { svg: figA3, alt: q('Cửa cuốn đang mở dở với mũi tên đỏ chỉ lực kéo xuống ở đáy cửa, chỉ sang ô dấu hỏi con ngăn em thế nào.', 'A half-open roller door with a red downward pull arrow at the bottom points to a question mark box asking how to stop them.') },
            points: [
              q('Gọi em dừng ngay và đứng ra khỏi vùng dưới cánh cửa cuốn.', 'Tell them to stop immediately and step clear from under the door.'),
              q('Giải thích cửa thép nặng cả tạ, lò xo mỏi gãy bất ngờ sẽ làm cửa sập.', 'Explain the steel door is very heavy and a snapping spring makes it slam down.'),
              q('Nêu đu thêm người làm cửa quá tải, dễ kẹt tay hoặc đứt lò xo.', 'Note hanging overloads the springs, risking pinched hands or a sudden snap.')
            ],
            model: q('Dừng ngay em ơi, đứng hẳn ra khỏi dưới cửa nào! Cửa thép nặng cả tạ, chỉ có lò xo trên trục đỡ hộ thôi; em đu thêm làm lò xo quá tải, nhỡ lò xo gãy bất ngờ thì cả tấm cửa sập xuống cực kì nguy hiểm và dễ kẹt tay lắm.',
              'Stop right away and step clear of the door! That steel door weighs a hundred kilos and springs hold it up; hanging on overloads them, and if a spring snaps suddenly the whole door slams down dangerously and can crush hands.'),
            explain: q('Câu trả lời tốt yêu cầu em dừng và rời khỏi dưới cửa ngay, giải thích cửa thép nặng chỉ được lò xo đỡ hộ nên đu thêm gây quá tải, dễ sập cửa và kẹt tay.',
              'A strong reply gets them clear of the door immediately and explains that hanging overloads springs holding a heavy steel door, risking a sudden drop or crushed fingers.')
          }
        ],
        mission: q('Thử ở nhà (không đụng vào cửa cuốn): luồn dây thun qua ruột một lõi giấy vệ sinh, một đầu cài que cố định, đầu kia cài que để xoắn; xoắn 5 vòng rồi 10 vòng, thả cho lõi giấy lăn trên bàn; đo quãng lăn, vẽ lại hai lần và viết 2 câu.',
          'Try at home (never touch roller doors): thread a rubber band through a paper-roll tube, fix one end with a stick and wind the other; wind 5 turns then 10 turns, let the tube roll across a table; measure both distances, sketch both runs and write 2 sentences.')
      },
      review: {
        cards: [
          { id: 'p8cu-r1', front: q('Bộ phận nào giúp một tay đẩy nổi tấm cửa cuốn thép nặng cả tạ?', 'What part lets one hand push up a heavy steel roller door?'),
            back: q('Lò xo xoắn quấn quanh trục cao: khi duỗi ra nó tạo tác dụng làm quay cuốn cửa lên, đỡ hộ gần hết trọng lượng cửa.', 'Torsion springs around the high shaft: unwinding creates an upward turning effect carrying most of the door’s weight.') },
          { id: 'p8cu-r2', front: q('Vì sao cửa cuốn lên cao mà vẫn gần cân bằng chứ không nhẹ bẫng vọt mạnh?', 'Why does the door stay nearly balanced as it rises instead of flying up?'),
            back: q('Cửa càng lên cao thì phần nan treo càng ít (nhẹ bớt) đúng lúc lò xo duỗi bớt nên yếu đi cùng nhịp.', 'As the door rises, fewer slats hang down (less weight) right as the springs unwind and weaken in step.') },
          { id: 'p8cu-r3', front: q('Kéo cửa cuốn xuống có bị phí công sức không?', 'Is the effort of pulling a roller door down wasted?'),
            back: q('Không: trọng lượng cửa và lực tay xoắn lại lò xo, cất năng lượng đàn hồi để giúp nâng cửa ở lần mở sau.', 'No: door weight and hand pull rewind the springs, storing elastic energy to help lift the door next time.') },
          { id: 'p8cu-r4', front: q('Ma sát trong cửa cuốn đến từ đâu và giảm bằng cách nào?', 'Where does friction come from in a roller door, and how is it reduced?'),
            back: q('Nan cửa cọ vào ray và các vòng lò xo khô cọ vào nhau; bôi mỡ đúng chỗ giúp giảm ma sát và đẩy nhẹ hơn.', 'Slats rub in rails and dry spring coils rub together; proper greasing cuts friction and eases lifting.') },
          { id: 'p8cu-r5', front: q('Cần giữ quy tắc an toàn nào với cửa cuốn kéo tay?', 'What safety rules apply to manual roller doors?'),
            back: q('Lò xo đang xoắn chứa năng lượng lớn, bật ra gây thương tích nặng; không chạm, không tháo, không chơi dưới cửa, hỏng phải gọi thợ.', 'Wound springs hold dangerous energy; never touch, loosen, or play under the door — always call a technician for repairs.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
