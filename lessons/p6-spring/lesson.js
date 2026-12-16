/* [Opus] p6-spring: Lực là gì, biểu diễn lực, biến dạng của lò xo (KHTN 6 Bài 40–42, Kết nối tri thức).
 * Content only: graph data lives in lessons/manifest.js. Words and pictures are original (no textbook text or pictures).
 * The spring in every figure is the widget's spring (illustrative numbers): l0 = 8 cm, each 50 g stretches it 2 cm,
 * limit 300 g. Force arrows marked class="force" are drawn exactly (newtons / scale) x unit length.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', BLUE = '#2563eb', RED = '#dc2626', GREEN = '#15803d', MUTED = '#64748b', STEEL = '#475569';
  var ORANGE = '#fb923c', BROWN = '#9a3412', SKIN = '#f5c9a6', SKIN_EDGE = '#b7791f', GROUND = '#d6d3d1';
  var L0 = 8, K = 0.04;   // cm, cm per g: same spring as the widget p6-spring/hang-lab

  function r3(x) { return Math.round(x * 1000) / 1000; }
  function len(massG) { return r3(L0 + K * massG); }
  function pic(inner, h) { h = h || 220; return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  function line(x1, y1, x2, y2, color, w, extra) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 3) + '"' + (extra || '') + '/>'; }
  function rect(x, y, w, h, fill, stroke, rx, extra) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 6 : rx) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + (extra || '') + '/>'; }
  function dot(x, y, color) { return '<circle cx="' + x + '" cy="' + y + '" r="5" fill="' + (color || INK) + '"/>'; }
  /* force arrow with a filled head; the tip is exactly at (x2, y2) */
  function force(x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 15, hw = 9, bx = x2 - L * Math.cos(a), by = y2 - L * Math.sin(a), px = -Math.sin(a) * hw, py = Math.cos(a) * hw;
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) + '" stroke="' + color + '" stroke-width="' + (w || 6) + '" stroke-linecap="round"/>' +
      '<path d="M' + x2 + ',' + y2 + ' L' + (bx + px).toFixed(1) + ',' + (by + py).toFixed(1) + ' L' + (bx - px).toFixed(1) + ',' + (by - py).toFixed(1) + ' Z" fill="' + color + '"/>';
  }
  /* horizontal force arrow drawn to scale: newtons / perUnit units, each unit unitPx long, ticks at every unit, tail dot = point of application */
  function scaled(x, y, newtons, perUnit, unitPx, color) {
    var units = newtons / perUnit, L = units * unitPx, s = '';
    for (var i = 1; i < units; i++) s += line(x + i * unitPx, y - 8, x + i * unitPx, y + 8, color, 2.5);
    return '<g class="force" data-n="' + newtons + '" data-scale="' + perUnit + '" data-unit-px="' + unitPx + '" data-len="' + r3(L) + '">' +
      force(x, y, x + L, y, color) + s + dot(x, y) + '</g>';
  }
  /* a scale bar: one unit, with end caps and its label to the right */
  function scaleBar(x, y, unitPx, label, color) {
    return '<g class="scale-bar" data-unit-px="' + unitPx + '">' + line(x, y, x + unitPx, y, color, 4) + line(x, y - 8, x, y + 8, color, 3) + line(x + unitPx, y - 8, x + unitPx, y + 8, color, 3) + '</g>' +
      T(x + unitPx + 10, y + 6, label, label, { size: 18, weight: 800, fill: color, anchor: 'start' });
  }
  /* vertical coil spring from (x, y0) down, exactly lenPx long (straight 6-unit leads at both ends) */
  function springD(x, y0, lenPx, coils, amp, uneven) {
    var lead = 6, body = lenPx - 2 * lead, n = coils * 2, d = 'M' + x + ',' + y0 + ' L' + x + ',' + (y0 + lead);
    for (var i = 1; i <= n; i++) {
      var f = i / n;
      if (uneven) f = f < 0.5 ? f * 0.6 : 0.3 + (f - 0.5) * 1.4;
      d += ' L' + (i === n ? x : x + (i % 2 ? amp : -amp)) + ',' + r3(y0 + lead + body * f);
    }
    return d + ' L' + x + ',' + r3(y0 + lenPx);
  }
  function springV(x, y0, lenCm, px, opts) {
    opts = opts || {};
    return '<path class="spring" data-len-cm="' + lenCm + '" data-len-px="' + r3(lenCm * px) + '" d="' + springD(x, y0, lenCm * px, opts.coils || 8, opts.amp || 10, opts.uneven) +
      '" fill="none" stroke="' + (opts.color || STEEL) + '" stroke-width="3" stroke-linejoin="round"/>';
  }
  /* horizontal coil spring from (x0, y) to the right, lenPx long */
  function springH(x0, y, lenPx) {
    var lead = 6, body = lenPx - 2 * lead, n = 16, d = 'M' + x0 + ',' + y + ' L' + (x0 + lead) + ',' + y;
    for (var i = 1; i <= n; i++) d += ' L' + r3(x0 + lead + body * i / n) + ',' + (i === n ? y : y + (i % 2 ? -10 : 10));
    return '<path class="spring" data-len-px="' + lenPx + '" d="' + d + ' L' + (x0 + lenPx) + ',' + y + '" fill="none" stroke="' + STEEL + '" stroke-width="3" stroke-linejoin="round"/>';
  }
  /* hook and n identical 50 g masses under a spring end */
  function masses(x, yEnd, n, w) {
    w = w || 30;
    var s = '<path d="M' + x + ',' + yEnd + ' L' + x + ',' + (yEnd + 8) + '" stroke="#334155" stroke-width="3"/>';
    for (var i = 0; i < n; i++) s += rect(x - w / 2, yEnd + 10 + i * 13, w, 12, MUTED, INK, 3, ' class="mass"');
    return s;
  }
  function beam(x1, x2, y) { return rect(x1, y - 14, x2 - x1, 14, '#94a3b8', null, 4); }
  function hand(x, y, w, h) { return rect(x, y, w || 30, h || 24, SKIN, SKIN_EDGE, 10); }
  function box(x, y, w, h) { return rect(x, y, w, h, ORANGE, BROWN, 6); }
  function bracket(x, y1, y2, color) { return line(x, y1, x, y2, color, 3) + line(x - 6, y1, x + 6, y1, color, 3) + line(x - 6, y2, x + 6, y2, color, 3); }
  function ball(cx, cy, r) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="3"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (r / 3).toFixed(1) + '" fill="' + INK + '"/>'; }
  function wheel(cx, cy, r) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#334155"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (r / 3).toFixed(1) + '" fill="#cbd5e1"/>'; }
  function magnet(x, y, w, h) {
    return rect(x, y, w / 2, h, RED, null, 3) + rect(x + w / 2, y, w / 2, h, BLUE, null, 3) +
      '<text x="' + (x + w / 4) + '" y="' + (y + h / 2 + 6) + '" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">N</text>' +
      '<text x="' + (x + 3 * w / 4) + '" y="' + (y + h / 2 + 6) + '" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">S</text>';
  }
  function clip(x, y) { return '<path d="M' + (x + 30) + ',' + (y + 4) + ' L' + (x + 4) + ',' + (y + 4) + ' Q' + x + ',' + (y + 4) + ' ' + x + ',' + (y + 9) + ' Q' + x + ',' + (y + 14) + ' ' + (x + 4) + ',' + (y + 14) + ' L' + (x + 26) + ',' + (y + 14) + '" fill="none" stroke="#475569" stroke-width="3"/>' +
    '<path d="M' + (x + 8) + ',' + (y + 9) + ' L' + (x + 32) + ',' + (y + 9) + ' Q' + (x + 36) + ',' + (y + 9) + ' ' + (x + 36) + ',' + (y + 4) + ' Q' + (x + 36) + ',' + y + ' ' + (x + 32) + ',' + y + ' L' + (x + 6) + ',' + y + '" fill="none" stroke="#475569" stroke-width="3"/>'; }
  var L16 = { size: 18, weight: 700, fill: INK }, L18 = { size: 18, weight: 800, fill: INK };
  function o(base, more) { var r = {}, k; for (k in base) r[k] = base[k]; for (k in more) r[k] = more[k]; return r; }

  /* ---------- hook: 8 cm empty, 12 cm with 100 g, and 200 g = ? (1 cm = 10 units) ---------- */
  var figHook = (function () {
    var PX = 10, top = 40, s = beam(80, 380, top), i;
    s += rect(24, top, 28, 16 * PX, '#fde68a', '#b45309', 3);
    for (i = 0; i <= 16; i++) s += line(24, top + i * PX, 24 + (i % 4 ? 8 : 16), top + i * PX, '#78350f', i % 4 ? 1.5 : 2.5);
    for (i = 0; i <= 16; i += 4) s += '<text x="58" y="' + (top + i * PX + 6) + '" font-size="18" font-weight="700" fill="#78350f">' + i + '</text>';
    s += '<text x="38" y="' + (top - 18) + '" text-anchor="middle" font-size="18" font-weight="700" fill="#78350f">cm</text>';
    s += line(84, top + len(0) * PX, 130, top + len(0) * PX, MUTED, 2, ' stroke-dasharray="6 5"') + line(84, top + len(100) * PX, 246, top + len(100) * PX, RED, 2, ' stroke-dasharray="6 5"');
    s += springV(130, top, len(0), PX) + T(152, 116, '8 cm', '8 cm', o(L16, { anchor: 'start' })) + T(152, 70, 'chưa treo', 'empty', o(L16, { anchor: 'start' }));
    s += springV(250, top, len(100), PX) + '<path d="M250,' + (top + len(100) * PX) + ' L250,' + (top + len(100) * PX + 10) + '" stroke="#334155" stroke-width="3"/>' +
      rect(224, top + len(100) * PX + 10, 52, 30, '#fbbf24', '#b45309', 6) + T(250, top + len(100) * PX + 31, '100 g', '100 g', L16) + T(268, 150, '12 cm', '12 cm', o(L16, { anchor: 'start', fill: RED }));
    s += line(340, top, 340, 196, MUTED, 2, ' stroke-dasharray="4 6"') + T(340, 120, '?', '?', { size: 44, weight: 800, fill: BLUE }) +
      rect(312, 200, 56, 32, '#fbbf24', '#b45309', 6) + T(340, 222, '200 g', '200 g', L16);
    return pic(s, 250);
  })();

  /* ---------- chain 1: what a force is and what it does ---------- */
  var picPushPull = pic(
    line(200, 24, 200, 176, '#cbd5e1', 2) + line(10, 160, 190, 160, '#78716c', 3) + line(210, 168, 390, 168, '#78716c', 3) +
    rect(8, 122, 30, 16, SKIN, SKIN_EDGE, 6) + hand(30, 116, 32, 28) + box(60, 100, 80, 60) + scaledFree(62, 130, 180, BLUE) +
    T(100, 76, 'đẩy', 'push', o(L18, { fill: BLUE })) +
    rect(250, 106, 80, 44, '#93c5fd', '#1e40af', 6) + wheel(266, 158, 10) + wheel(314, 158, 10) + line(330, 138, 372, 138, BROWN, 4) + hand(370, 126, 26, 24) +
    force(330, 116, 392, 116, BLUE) + dot(330, 116) + T(300, 76, 'kéo', 'pull', o(L18, { fill: BLUE })) +
    T(200, 204, 'Đẩy hay kéo đều là lực', 'A push or a pull is a force', L18), 236);
  function scaledFree(x, y, x2, color) { return force(x, y, x2, y, color) + dot(x, y); }

  var picSpeed = pic(
    T(200, 36, 'Lực làm thay đổi tốc độ', 'A force changes the speed', { size: 20, weight: 800, fill: INK }) +
    line(10, 172, 390, 172, '#78716c', 3) +
    ball(90, 150, 22) + force(70, 150, 150, 150, RED) + dot(70, 150) + T(90, 100, 'đứng yên', 'at rest', L16) +
    line(236, 140, 270, 140, MUTED, 3) + line(226, 150, 270, 150, MUTED, 3) + line(236, 160, 270, 160, MUTED, 3) +
    ball(310, 150, 22) + force(292, 118, 372, 118, GREEN, 5) + T(330, 80, 'lăn đi', 'rolls away', o(L16, { fill: GREEN })), 220);

  var picDirection = pic(
    T(110, 44, 'Lực làm đổi hướng', 'A force changes direction', { size: 20, weight: 800, fill: INK }) +
    line(30, 170, 186, 170, '#94a3b8', 3, ' stroke-dasharray="8 6"') + line(212, 162, 350, 74, '#94a3b8', 3, ' stroke-dasharray="8 6"') +
    '<circle cx="70" cy="170" r="14" fill="#e2e8f0"/><circle cx="130" cy="170" r="14" fill="#e2e8f0"/><circle cx="328" cy="88" r="14" fill="#e2e8f0"/>' +
    ball(200, 170, 14) + force(200, 170, 200, 104, RED) + dot(200, 170) + T(186, 126, 'lực', 'force', o(L18, { fill: RED, anchor: 'end' })), 220);

  var picShape = pic(
    T(200, 34, 'Lực làm vật biến dạng', 'A force changes the shape', { size: 20, weight: 800, fill: INK }) +
    rect(18, 70, 12, 100, '#94a3b8', null, 2) + springH(30, 88, 140) + springH(30, 146, 70) + hand(100, 132, 40, 28) +
    line(200, 70, 200, 176, '#cbd5e1', 2) + line(215, 152, 390, 152, '#78716c', 3) +
    '<circle cx="255" cy="122" r="28" fill="#fca5a5" stroke="' + RED + '" stroke-width="3"/>' +
    '<ellipse cx="345" cy="138" rx="40" ry="14" fill="#fca5a5" stroke="' + RED + '" stroke-width="3"/>' + hand(322, 98, 46, 26) +
    T(100, 196, 'nén lò xo', 'squeeze a spring', L16) + T(300, 196, 'bóp quả bóng', 'squash a ball', L16), 230);

  var picContact = pic(
    line(200, 20, 200, 176, '#cbd5e1', 2) +
    T(100, 36, 'Lực tiếp xúc', 'Contact force', L18) + T(300, 36, 'Lực không tiếp xúc', 'Non-contact force', L18) +
    line(10, 150, 190, 150, '#78716c', 3) + rect(8, 116, 46, 14, SKIN, SKIN_EDGE, 6) + hand(50, 110, 30, 26) + box(80, 90, 80, 60) + force(82, 122, 150, 122, BLUE) + dot(82, 122) +
    magnet(214, 116, 80, 30) + clip(340, 122) + force(340, 131, 304, 131, RED) + dot(340, 131) +
    line(296, 160, 338, 160, MUTED, 2, ' stroke-dasharray="4 4"') + T(318, 98, 'không chạm', 'not touching', o(L16, { fill: MUTED })) +
    T(100, 192, 'tay chạm hộp', 'the hand touches the box', L16) + T(300, 192, 'nam châm hút kẹp giấy', 'a magnet pulls a paper clip', L16), 230);

  /* ---------- chain 2: drawing a force ---------- */
  /* point of application on the trolley handle; 30 N at 1 unit (60) = 10 N */
  var picPoint = pic(
    line(10, 190, 390, 190, '#78716c', 3) + rect(150, 120, 130, 48, '#93c5fd', '#1e40af', 6) + wheel(175, 178, 11) + wheel(255, 178, 11) +
    line(150, 124, 106, 80, '#334155', 5) + '<circle cx="106" cy="80" r="6" fill="#334155"/>' +
    scaled(122, 96, 30, 10, 60, BLUE) + T(316, 102, '30 N', '30 N', o(L18, { fill: BLUE, anchor: 'start' })) +
    line(92, 122, 116, 100, INK, 2) + T(70, 140, 'điểm đặt', 'point of application', L16) +
    T(212, 50, 'phương ngang, chiều sang phải', 'horizontal line, pointing right', L16) +
    scaleBar(250, 214, 60, '10 N', BLUE), 236);

  var picTug = pic(
    T(200, 44, 'cùng phương nằm ngang', 'the same horizontal line', L18) +
    line(36, 128, 364, 128, BROWN, 5) + rect(194, 116, 12, 24, RED, null, 2) + hand(14, 116, 26, 24) + hand(360, 116, 26, 24) +
    force(190, 100, 70, 100, BLUE) + dot(190, 100) + force(210, 100, 330, 100, RED) + dot(210, 100) +
    T(200, 186, 'ngược chiều', 'opposite directions', L18), 220);

  /* force meter: 0 at the top, 28 units per newton; reads 3 N */
  var picMeter = (function () {
    var y0 = 40, perN = 28, read = 3, yP = y0 + read * perN, s = '', i;
    s += '<circle cx="190" cy="12" r="8" fill="none" stroke="' + STEEL + '" stroke-width="3"/>' + rect(160, 20, 60, 180, '#e2e8f0', STEEL, 10);
    for (i = 0; i <= 5; i++) s += line(220, y0 + i * perN, 232, y0 + i * perN, INK, 2.5) + '<text x="240" y="' + (y0 + i * perN + 6) + '" font-size="18" font-weight="700" fill="' + INK + '">' + i + '</text>';
    s += '<path class="spring" data-reading="3" d="' + springD(186, 26, yP - 26, 7, 8) + '" fill="none" stroke="' + STEEL + '" stroke-width="2.5"/>';
    s += line(166, yP, 222, yP, RED, 4) + line(186, yP, 186, yP + 92, '#334155', 3) + '<path d="M186,' + (yP + 92) + ' q8,0 8,6" fill="none" stroke="#334155" stroke-width="3"/>' +
      rect(164, yP + 98, 48, 30, '#fbbf24', '#b45309', 6);
    s += T(266, yP + 6, 'chỉ 3 N', 'reads 3 N', o(L18, { fill: RED, anchor: 'start' })) + T(256, 24, 'N', 'N', o(L16, { anchor: 'start' })) +
      T(80, 80, 'lực kế', 'force meter', { size: 20, weight: 800, fill: INK }) + T(80, 140, 'đơn vị: N', 'unit: N', L18);
    return pic(s, 270);
  })();

  /* 1 square = 10 N, 1 square = 40 units: 20 N -> 2 squares, 50 N -> 5 squares */
  var picScale = (function () {
    var U = 40, s = rect(30, 24, U, U, '#dbeafe', BLUE, 0) + T(80, 50, '1 ô ứng với 10 N', '1 square = 10 N', o(L18, { anchor: 'start', fill: BLUE }));
    [[120, 20], [190, 50]].forEach(function (r) {
      for (var i = 0; i < r[1] / 10; i++) s += rect(60 + i * U, r[0] - U / 2, U, U, '#fff', null, 0, ' stroke="#cbd5e1" stroke-width="1.5"');
      s += scaled(60, r[0], r[1], 10, U, RED) + T(72 + r[1] / 10 * U, r[0] + 6, r[1] + ' N', r[1] + ' N', o(L18, { fill: RED, anchor: 'start' }));
    });
    return pic(s, 230);
  })();

  /* ---------- chain 3: the spring ---------- */
  var picStretch = pic(
    rect(14, 20, 12, 192, '#94a3b8', null, 2) + line(146, 26, 146, 206, '#94a3b8', 2, ' stroke-dasharray="5 5"') +
    springH(26, 52, 120) + T(166, 58, 'chưa kéo', 'not pulled', o(L16, { anchor: 'start' })) +
    springH(26, 122, 190) + force(216, 122, 276, 122, RED) + dot(216, 122) + T(288, 128, 'kéo: dãn ra', 'pulled: longer', o(L16, { anchor: 'start' })) +
    springH(26, 192, 120) + T(166, 198, 'thôi kéo: co lại', 'let go: back again', o(L16, { anchor: 'start' })), 230);

  /* l0 = 8 cm, l = 12 cm with 100 g (two 50 g masses); 1 cm = 14 units */
  var picDelta = (function () {
    var PX = 14, top = 36, yA = top + len(0) * PX, yB = top + len(100) * PX;
    return pic(beam(30, 370, top) + springV(80, top, len(0), PX) + springV(250, top, len(100), PX) + masses(250, yB, 2) + T(276, yB + 30, '100 g', '100 g', o(L16, { anchor: 'start' })) +
      line(60, yA, 240, yA, '#94a3b8', 2, ' stroke-dasharray="6 5"') +
      bracket(112, top, yA, INK) + T(122, 98, 'l₀ = 8 cm', 'l₀ = 8 cm', o(L18, { anchor: 'start' })) +
      bracket(292, top, yB, RED) + T(300, 126, 'l = 12 cm', 'l = 12 cm', o(L18, { anchor: 'start', fill: RED })) +
      bracket(222, yA, yB, BLUE) + T(212, 182, 'Δl = 4 cm', 'Δl = 4 cm', o(L18, { anchor: 'end', fill: BLUE })) +
      T(200, 276, 'Δl = l − l₀ = 12 − 8 = 4 cm', 'Δl = l − l₀ = 12 − 8 = 4 cm', L18), 290);
  })();

  /* 0, 1, 2, 3 masses of 50 g: l = 8, 10, 12, 14 cm; 1 cm = 10 units */
  var picSprings = (function () {
    var PX = 10, top = 40, yA = top + len(0) * PX, s = beam(20, 380, top) + line(36, yA, 372, yA, '#94a3b8', 2, ' stroke-dasharray="6 5"');
    [65, 155, 245, 335].forEach(function (x, n) {
      var m = n * 50, y = top + len(m) * PX;
      s += springV(x, top, len(m), PX) + masses(x, y, n);
      if (n) s += bracket(x + 26, yA, y, BLUE);
      s += T(x, 262, m + ' g', m + ' g', L18) + T(x, 288, 'Δl = ' + (n ? r3(K * m) + ' cm' : '0'), 'Δl = ' + (n ? r3(K * m) + ' cm' : '0'), o(L16, { fill: BLUE }));
    });
    return pic(s, 300);
  })();

  /* past the limit: 350 g overstretches it (drawn 25 cm), taken off it stays 11 cm instead of 8 cm; 1 cm = 7 units */
  var picLimit = (function () {
    var PX = 7, top = 36, yL = top + 25 * PX, yR = top + 11 * PX, y8 = top + 8 * PX;
    return pic(beam(30, 370, top) + line(200, 40, 200, 240, '#cbd5e1', 2) +
      springV(110, top, 25, PX, { uneven: true, color: RED, coils: 10 }) + '<path d="M110,' + yL + ' L110,' + (yL + 8) + '" stroke="#334155" stroke-width="3"/>' +
      rect(78, yL + 10, 64, 40, '#334155', INK, 6) + T(110, yL + 36, '350 g', '350 g', o(L16, { fill: '#fff' })) +
      T(110, 290, 'treo quá nặng', 'far too heavy', o(L16, { fill: RED })) +
      springV(290, top, 11, PX, { color: RED }) + line(250, y8, 330, y8, '#94a3b8', 2, ' stroke-dasharray="6 5"') + line(250, yR, 330, yR, RED, 2, ' stroke-dasharray="6 5"') +
      T(338, y8 + 6, '8 cm', '8 cm', o(L16, { anchor: 'start', fill: MUTED })) + T(338, yR + 6, '11 cm', '11 cm', o(L16, { anchor: 'start', fill: RED })) +
      T(290, 170, 'bỏ vật ra', 'weight taken off', L16) + T(290, 214, 'không co về 8 cm', 'does not go back to 8 cm', o(L16, { fill: RED })), 310);
  })();

  /* practice: one arrow on a box, 1 unit (50) = 10 N, 3 units = 30 N */
  var picQuiz = pic(line(10, 150, 390, 150, '#78716c', 3) + box(40, 100, 70, 50) + scaled(110, 125, 30, 10, 50, RED) + scaleBar(40, 46, 50, '10 N', INK), 180);

  /* apply: homemade spring scale. Empty cup: 10 cm; each 100 g: +3 cm; the apple (180 g): 15,4 cm. 1 cm = 12 units */
  var figApply = (function () {
    var PX = 12, top = 34, l = r3(10 + 0.03 * 180), yEnd = top + l * PX, s = beam(60, 236, top), i;
    s += rect(250, top, 28, 18 * PX, '#fde68a', '#b45309', 3);
    for (i = 0; i <= 18; i++) s += line(250, top + i * PX, 250 + (i % 2 ? 8 : 14), top + i * PX, '#78350f', i % 2 ? 1.5 : 2.5);
    for (i = 0; i <= 18; i += 2) s += '<text x="284" y="' + (top + i * PX + 6) + '" font-size="18" font-weight="700" fill="#78350f">' + i + '</text>';
    [[10, '0 g'], [13, '100 g'], [16, '200 g']].forEach(function (g) {
      s += line(104, top + g[0] * PX, 140, top + g[0] * PX, GREEN, 3) + T(96, top + g[0] * PX + 6, g[1], g[1], o(L16, { anchor: 'end', fill: GREEN }));
    });
    s += springV(170, top, l, PX, { coils: 10 }) + '<path d="M170,' + yEnd + ' L170,' + (yEnd + 8) + '" stroke="#334155" stroke-width="3"/>' +
      '<circle cx="170" cy="' + (yEnd + 26) + '" r="12" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>' +
      rect(146, yEnd + 10, 48, 34, '#e0f2fe', '#0369a1', 4, ' fill-opacity="0.6"') +
      line(184, yEnd, 250, yEnd, RED, 2, ' stroke-dasharray="6 4"') + T(312, yEnd + 6, '15,4 cm', '15.4 cm', o(L16, { anchor: 'start', fill: RED })) +
      T(264, 24, 'cm', 'cm', o(L16, { fill: '#78350f' }));
    return pic(s, 280);
  })();

  /* summary map (400 wide, text >= 16): FORCE at the top, a trunk with five picture rows */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 740" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="740" rx="16" fill="#f8fafc"/>';
    s += line(22, 46, 22, 96 + 4 * 128 + 56, '#94a3b8', 4) + line(22, 46, 120, 46, '#94a3b8', 4);
    s += rect(120, 10, 160, 72, '#dbeafe', BLUE, 16) + T(200, 42, 'LỰC (N)', 'FORCE (N)', { size: 24, weight: 800, fill: '#1e3a8a' });
    function row(i, inner, l1, l2, stroke) {
      var y = 96 + i * 128, out = line(22, y + 56, 36, y + 56, '#94a3b8', 4) + rect(36, y, 354, 112, '#fff', stroke, 14) + inner(y);
      out += l2 ? T(186, y + 40, l1[0], l1[1], o(L18, { anchor: 'start' })) + T(186, y + 84, l2[0], l2[1], o(L18, { anchor: 'start' }))
        : T(186, y + 62, l1[0], l1[1], o(L18, { anchor: 'start' }));
      return out;
    }
    s += row(0, function (y) { return line(46, y + 95, 172, y + 95, '#78716c', 3) + hand(48, y + 58, 28, 22) + box(76, y + 45, 50, 50) + force(78, y + 70, 168, y + 70, BLUE) + dot(78, y + 70); },
      ['Đẩy hoặc kéo', 'A push or a pull'], null, BLUE);
    s += row(1, function (y) { return line(46, y + 90, 98, y + 90, '#94a3b8', 3, ' stroke-dasharray="6 5"') + line(118, y + 84, 170, y + 30, '#94a3b8', 3, ' stroke-dasharray="6 5"') +
      ball(110, y + 90, 10) + force(110, y + 90, 110, y + 34, RED) + dot(110, y + 90); },
      ['Đổi tốc độ, hướng', 'Changes speed, direction'], ['hoặc hình dạng', 'or shape'], RED);
    s += row(2, function (y) { return magnet(46, y + 46, 60, 30) + clip(136, y + 52) + force(136, y + 61, 112, y + 61, RED) + dot(136, y + 61); },
      ['Tiếp xúc hoặc', 'Contact or'], ['không tiếp xúc', 'non-contact'], '#b45309');
    s += row(3, function (y) {
      var c = '';
      for (var i = 0; i < 3; i++) c += rect(46 + i * 36, y + 52, 36, 36, '#fff', null, 0, ' stroke="#cbd5e1" stroke-width="1.5"');
      return c + scaled(46, y + 70, 30, 10, 36, RED) + T(100, y + 36, '30 N', '30 N', o(L16, { fill: RED }));
    }, ['Mũi tên', 'Arrow'], ['theo tỉ xích', 'drawn to scale'], MUTED);
    s += row(4, function (y) {
      var sp = beam(46, 176, y + 20);
      [66, 111, 156].forEach(function (x, n) { sp += springV(x, y + 20, len(n * 50), 4, { coils: 5, amp: 6 }) + masses(x, y + 20 + len(n * 50) * 4, n, 20); });
      return sp;
    }, ['Δl tỉ lệ với m', 'Δl in proportion to m'], null, GREEN);
    return s + '</svg>';
  })();

  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function q(vi, en) { return { vi: vi, en: en }; }

  KL.registerLesson({
    id: 'p6-spring',
    version: 4,
    minutes: 35,
    summary: q('Lực là gì, vẽ một lực thế nào, và vì sao treo nặng gấp đôi thì lò xo không dài gấp đôi.', 'What a force is, how to draw one, and why double the weight does not make a spring twice as long.'),

    terms: [
      q('lực', 'force'),
      q('lực đẩy, lực kéo', 'push, pull'),
      q('lực tiếp xúc', 'contact force'),
      q('lực không tiếp xúc', 'non-contact force'),
      { vi: 'điểm đặt', en: 'point of application', note: q('chỗ lực tác dụng lên vật, là gốc của mũi tên lực', 'where the force acts on the object: the tail of the force arrow') },
      { vi: 'phương và chiều', en: 'line and direction', note: q('phương: đường thẳng của lực (ngang, thẳng đứng); chiều: lực hướng về phía nào trên đường đó', 'the line the force acts along (horizontal, vertical) and which way it points along that line') },
      q('độ lớn của lực', 'size (magnitude) of a force'),
      { vi: 'tỉ xích', en: 'scale', note: q('ví dụ 1 cm ứng với 10 N', 'for example 1 cm stands for 10 N') },
      q('niutơn (N)', 'newton (N)'),
      { vi: 'lực kế', en: 'force meter', note: q('lực kế lò xo, đo độ lớn của lực', 'a spring force meter (spring balance) that measures forces') },
      q('biến dạng của lò xo', 'deformation of a spring'),
      { vi: 'độ dãn của lò xo', en: 'extension of a spring', note: q('Δl = l − l₀: chiều dài khi treo vật trừ chiều dài ban đầu', 'Δl = l − l₀: the stretched length minus the original length') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Cấu tạo lực kế lò xo và thực hành đo lực theo niutơn', en: 'Spring scale structure and measuring force in newtons' },
        url: 'https://www.youtube.com/watch?v=Ej0GO8rKkaU' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Lực đẩy kéo, tác dụng lực, lực tiếp xúc và không tiếp xúc', en: 'Push, pull, force effects, contact vs non-contact forces' },
        url: 'https://www.youtube.com/watch?v=y51A-pIN1vI' },
      { kind: 'video', lang: 'vi', source: 'BÀI HỌC THÚ VỊ', verified: '2026-12-16',
        title: { vi: 'Cách vẽ mũi tên biểu diễn lực qua 5 ví dụ thực tế', en: 'Drawing force arrows through 5 everyday examples' },
        url: 'https://www.youtube.com/watch?v=KbQEOva7CEo' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Lò xo dãn khi treo quả nặng (tiếng Anh)', 'Stretching a spring with masses (English)'),
        url: search('spring extension masses experiment for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Vẽ mũi tên lực (tiếng Anh)', 'Drawing force arrows (English)'),
        url: search('force arrows drawing forces for kids') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Con treo một lò xo lên móc. Lúc chưa treo gì, lò xo dài 8 cm. Con móc thêm một túi kẹo 100 g, lò xo dãn ra và dài 12 cm.',
          'You hang a spring from a hook. With nothing on it, the spring is 8 cm long. You hang a 100 g bag of sweets on it and it stretches to 12 cm.'),
        figure: { svg: figHook, alt: q('Thước đo bên trái. Lò xo chưa treo gì dài 8 cm. Lò xo treo túi 100 g dài 12 cm. Bên phải là túi 200 g với dấu hỏi.', 'A ruler on the left. The empty spring is 8 cm long. With a 100 g bag it is 12 cm long. On the right, a 200 g bag and a question mark.') },
        prompt: q('Con thay túi 100 g bằng túi 200 g (nặng gấp đôi). Lò xo sẽ dài bao nhiêu?', 'You swap the 100 g bag for a 200 g bag (twice as heavy). How long will the spring be?'),
        options: [
          { text: q('24 cm, gấp đôi 12 cm', '24 cm, double 12 cm') },
          { text: q('16 cm', '16 cm') },
          { text: q('Vẫn 12 cm', 'Still 12 cm') }
        ],
        answer: 1,
        reveal: q('Lò xo dài 16 cm. Cái tăng gấp đôi là **độ dãn**, tức phần lò xo dài thêm ra. Túi 100 g làm lò xo dãn 12 − 8 = 4 cm, túi 200 g làm nó dãn 8 cm. Chiều dài là 8 + 8 = 16 cm, không phải 24 cm.',
          'The spring is 16 cm long. What doubles is the **extension**, the extra length. The 100 g bag stretches it 12 − 8 = 4 cm; the 200 g bag stretches it 8 cm. The length is 8 + 8 = 16 cm, not 24 cm.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Phòng thí nghiệm có một lò xo và các quả nặng 50 g giống nhau. Con treo từng quả, đọc chiều dài trên thước rồi xem bảng. Chế độ thứ hai cho con vẽ mũi tên lực theo tỉ xích. Đây là lò xo minh hoạ: mỗi quả 50 g làm nó dãn 2 cm, lò xo thật có thể khác.',
          'The lab has a spring and identical 50 g masses. Hang them one by one, read the length on the ruler and watch the table. The second mode lets you draw a force arrow to scale. This is an example spring: each 50 g stretches it 2 cm; a real spring may differ.'),
        widget: 'p6-spring/hang-lab',
        tasks: [
          { id: 'hang', auto: true, text: q('Treo 1 quả 50 g. Lò xo dài thêm bao nhiêu cm?', 'Hang one 50 g mass. How many cm longer is the spring?') },
          { id: 'double', auto: true, text: q('Treo 1 quả, rồi 2 quả. Độ dãn có gấp đôi không? Còn chiều dài thì sao?', 'Hang one mass, then two. Does the extension double? What about the length?') },
          { id: 'limit', auto: true, text: q('Treo tiếp đến quả thứ 7. Chuyện gì xảy ra? Bỏ quả nặng ra, lò xo có co về 8 cm không?', 'Keep adding up to the 7th mass. What happens? Take masses off: does the spring go back to 8 cm?') },
          { id: 'scale', auto: true, text: q('Chuyển sang "Vẽ mũi tên lực". Giữ nguyên độ lớn lực, đổi tỉ xích. Mũi tên dài mấy ô?', 'Switch to "Draw a force arrow". Keep the force, change the scale. How many squares long is the arrow?') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'chain', title: q('Lực là gì, lực làm được gì?', 'What is a force, and what can it do?'), items: [
            { svg: picPushPull,
              alt: q('Bên trái, tay đẩy một cái hộp. Bên phải, tay kéo một chiếc xe bằng dây. Mỗi bên có một mũi tên xanh, gốc đặt ở vật.', 'Left: a hand pushes a box. Right: a hand pulls a cart with a rope. Each has a blue arrow with its tail on the object.'),
              text: q('Tay đẩy cái hộp, tay kéo chiếc xe. Sự đẩy hoặc sự kéo của vật này lên vật khác gọi là **lực**.', 'A hand pushes a box; a hand pulls a cart. A push or a pull of one object on another is called a **force**.') },
            { svg: picSpeed,
              alt: q('Quả bóng đứng yên bị đá, mũi tên lực màu đỏ. Bên phải quả bóng lăn đi, mũi tên xanh lá chỉ hướng lăn.', 'A ball at rest is kicked: a red force arrow. On the right the ball rolls away: a green arrow shows where it goes.'),
              text: q('Đá vào quả bóng đang đứng yên, bóng lăn đi. Lực làm **thay đổi tốc độ**: nhanh lên, chậm lại hoặc dừng.', 'Kick a ball at rest and it rolls away. A force can **change the speed**: faster, slower or stopped.') },
            { svg: picDirection,
              alt: q('Quả bóng đang đi thẳng sang phải, bị một lực đỏ hướng lên, rồi đi chếch lên trên.', 'A ball moving straight to the right gets an upward red force and then moves off upward at a slant.'),
              text: q('Bóng đang đi thẳng, bị một lực đánh chệch. Lực làm **thay đổi hướng chuyển động**.', 'A ball going straight is knocked aside. A force can **change the direction of motion**.') },
            { svg: picShape,
              alt: q('Bên trái, tay nén lò xo ngắn lại. Bên phải, tay ép quả bóng cao su bẹp xuống.', 'Left: a hand squeezes a spring shorter. Right: a hand squashes a rubber ball flat.'),
              text: q('Nén lò xo hay bóp quả bóng thì chúng đổi hình dạng. Lực làm vật **biến dạng**.', 'Squeeze a spring or squash a ball and its shape changes. A force can **deform** an object.') }
          ] },
          { type: 'figure', svg: picContact,
            alt: q('Bên trái, tay chạm vào hộp và đẩy. Bên phải, nam châm hút kẹp giấy dù giữa chúng còn một khoảng trống.', 'Left: a hand touches a box and pushes. Right: a magnet pulls a paper clip across a gap.'),
            caption: q('Tay phải chạm vào hộp mới đẩy được, đó là lực tiếp xúc. Nam châm chưa chạm kẹp giấy đã hút nó, đó là lực không tiếp xúc.', 'The hand must touch the box to push it: a contact force. The magnet pulls the clip without touching it: a non-contact force.') },
          { type: 'check', question: { id: 'c-contact', type: 'mcq',
            prompt: q('Lực nào sau đây là lực không tiếp xúc?', 'Which of these is a non-contact force?'),
            options: [
              { text: q('Chân con đá vào quả bóng', 'Your foot kicks a ball'), feedback: q('Chân phải chạm vào bóng mới đá được, nên đây là lực tiếp xúc.', 'Your foot has to touch the ball to kick it, so this is a contact force.') },
              { text: q('Trái Đất hút quả táo rơi', 'The Earth pulls a falling apple'), correct: true, feedback: q('Quả táo đang rơi giữa không trung, chẳng chạm vào đất mà vẫn bị Trái Đất kéo xuống. Đó là lực không tiếp xúc.', 'The apple is falling through the air, touching nothing, yet the Earth pulls it down. That is a non-contact force.') },
              { text: q('Sợi dây kéo căng con diều', 'A string pulls a kite'), feedback: q('Sợi dây buộc vào diều, chạm vào diều, nên đây là lực tiếp xúc.', 'The string is tied to the kite and touches it, so this is a contact force.') }
            ],
            explain: q('Hỏi: vật gây ra lực có chạm vào vật chịu lực không? Có chạm là lực tiếp xúc, không chạm là lực không tiếp xúc.', 'Ask: does the object causing the force touch the object it acts on? Touching: contact force. Not touching: non-contact force.') } },
          { type: 'chain', title: q('Vẽ một lực bằng mũi tên', 'Drawing a force as an arrow'), items: [
            { svg: picPoint,
              alt: q('Xe đẩy hàng. Mũi tên xanh nằm ngang, gốc là chấm đen ở tay cầm của xe, chỉ sang phải, dài 3 đoạn, mỗi đoạn 10 N, tức 30 N.', 'A trolley. A blue horizontal arrow with its tail (a black dot) on the handle, pointing right, 3 segments long at 10 N each: 30 N.'),
              text: q('Gốc mũi tên nằm trên vật chịu lực, đúng chỗ tay đẩy vào. Đó là **điểm đặt** của lực.', 'The tail of the arrow sits on the object, right where the hand pushes. That is the force\'s **point of application**.') },
            { svg: picTug,
              alt: q('Sợi dây kéo co nằm ngang. Mũi tên xanh chỉ sang trái, mũi tên đỏ chỉ sang phải, dài bằng nhau.', 'A horizontal tug-of-war rope. A blue arrow points left and a red arrow points right; they are the same length.'),
              text: q('Hai đội cùng kéo theo **phương** nằm ngang nhưng **ngược chiều**, một đội sang trái, một đội sang phải.', 'Both teams pull along the same horizontal **line**, but in **opposite directions**: one to the left, one to the right.') },
            { svg: picMeter,
              alt: q('Lực kế có lò xo bên trong, thang chia từ 0 đến 5 N. Kim đỏ chỉ vạch 3 N khi treo một túi đồ.', 'A force meter with a spring inside and a scale from 0 to 5 N. The red pointer is at 3 N with a bag hanging on it.'),
              text: q('**Độ lớn** của lực đo bằng **lực kế**, đơn vị là **niutơn** (N). Lực kế này đang chỉ 3 N.', 'The **size** of a force is measured with a **force meter**, in **newtons** (N). This one reads 3 N.') },
            { svg: picScale,
              alt: q('Tỉ xích 1 ô ứng với 10 N. Mũi tên 20 N dài đúng 2 ô, mũi tên 50 N dài đúng 5 ô.', 'Scale: 1 square stands for 10 N. The 20 N arrow is exactly 2 squares long; the 50 N arrow is exactly 5 squares long.'),
              text: q('Chọn **tỉ xích**, ví dụ 1 ô ứng với 10 N. Lực 20 N vẽ dài 2 ô, lực 50 N dài 5 ô.', 'Pick a **scale**, such as 1 square for 10 N. A 20 N force is 2 squares long; 50 N is 5 squares.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**"Mũi tên lực vẽ dài ngắn thế nào cũng được."** Không đúng. Độ dài mũi tên phải theo tỉ xích đã chọn. Cùng một tỉ xích, lực gấp đôi thì mũi tên dài gấp đôi.',
            '**"A force arrow can be any length."** Not true. Its length must follow the chosen scale. With the same scale, twice the force means twice the length.') },
          { type: 'check', question: { id: 'c-scale', type: 'mcq',
            prompt: q('Tỉ xích 1 cm ứng với 5 N. Mũi tên biểu diễn lực 20 N dài bao nhiêu?', 'The scale is 1 cm for 5 N. How long is the arrow for a 20 N force?'),
            options: [
              { text: q('4 cm', '4 cm'), correct: true, feedback: q('Mỗi 5 N là 1 cm, mà 20 N có 4 lần 5 N, nên mũi tên dài 4 cm.', 'Each 5 N is 1 cm, and 20 N is four lots of 5 N, so the arrow is 4 cm.') },
              { text: q('20 cm', '20 cm'), feedback: q('Con đã lấy số niutơn làm số xăng-ti-mét. Theo tỉ xích, 1 cm chỉ ứng với 5 N, nên phải chia 20 cho 5.', 'You used the newtons as centimetres. On this scale 1 cm stands for 5 N, so divide 20 by 5.') },
              { text: q('2 cm', '2 cm'), feedback: q('Đó là độ dài nếu 1 cm ứng với 10 N. Tỉ xích ở đây là 5 N, nên mũi tên dài gấp đôi.', 'That would be right for 1 cm per 10 N. Here the scale is 5 N, so the arrow is twice as long.') }
            ],
            explain: q('Độ dài mũi tên = độ lớn của lực : số niutơn ứng với 1 cm. Ở đây 20 : 5 = 4 cm.', 'Arrow length = size of the force ÷ newtons per cm. Here 20 ÷ 5 = 4 cm.') } },
          { type: 'chain', title: q('Lò xo dãn ra thế nào?', 'How does a spring stretch?'), items: [
            { svg: picStretch,
              alt: q('Ba lò xo gắn vào tường. Chưa kéo: ngắn. Kéo: dài ra. Thôi kéo: ngắn lại đúng như lúc đầu.', 'Three springs fixed to a wall. Not pulled: short. Pulled: longer. Let go: back to the first length.'),
              text: q('Kéo đầu lò xo thì nó dãn ra. Thôi kéo, nó tự co lại như cũ. Đó là **biến dạng của lò xo**.', 'Pull the end of a spring and it stretches. Let go and it springs back by itself. That is **deformation of a spring**.') },
            { svg: picDelta,
              alt: q('Lò xo chưa treo dài 8 cm. Lò xo treo 100 g dài 12 cm. Đoạn dài thêm 4 cm tô xanh là độ dãn.', 'The empty spring is 8 cm. With 100 g it is 12 cm. The extra 4 cm, in blue, is the extension.'),
              text: q('Chưa treo gì, lò xo dài **l₀** (chiều dài ban đầu). Treo vật, nó dài **l**. Phần dài thêm là **độ dãn** Δl.', 'With nothing on it, the spring is **l₀** long (original length). With a load it is **l**. The extra length is the **extension** Δl = l − l₀.') },
            { svg: picSprings,
              alt: q('Bốn lò xo giống nhau treo 0, 1, 2, 3 quả nặng 50 g. Độ dãn là 0, 2, 4, 6 cm, tăng đều mỗi quả 2 cm.', 'Four identical springs with 0, 1, 2 and 3 masses of 50 g. The extensions are 0, 2, 4 and 6 cm: 2 cm more for each mass.'),
              text: q('Mỗi quả 50 g làm lò xo dãn thêm 2 cm. Khối lượng gấp đôi, gấp ba thì độ dãn cũng thế.', 'Each 50 g stretches the spring 2 cm more. Double or triple the mass and the extension doubles or triples too.') },
            { svg: picLimit,
              alt: q('Bên trái, lò xo treo 350 g bị kéo dài quá mức, các vòng giãn không đều. Bên phải, bỏ vật ra mà lò xo vẫn dài 11 cm thay vì 8 cm.', 'Left: with 350 g the spring is overstretched and its coils are uneven. Right: with the load taken off it is still 11 cm, not 8 cm.'),
              text: q('Nhưng treo quá nặng thì lò xo dãn quá mức. Bỏ vật ra, nó không co về như cũ nữa, tức là đã hỏng.', 'But hang far too much and the spring is overstretched. Take the load off and it no longer goes back: it is ruined.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Kết luận: **độ dãn của lò xo treo thẳng đứng tỉ lệ với khối lượng vật treo**, khi chưa treo quá nặng. Con số "50 g dãn 2 cm" chỉ là số minh hoạ, lò xo khác sẽ có số khác.',
            'Conclusion: **the extension of a hanging spring is proportional to the mass hung on it**, as long as the load is not too heavy. "50 g stretches it 2 cm" is only an example; another spring has other numbers.') },
          { type: 'callout', kind: 'myth', text: q('**"Độ dãn là chiều dài lò xo khi treo vật."** Sai. Lò xo dài 8 cm, treo vật thì dài 12 cm. Độ dãn là 12 − 8 = 4 cm, không phải 12 cm.',
            '**"The extension is the length of the loaded spring."** Wrong. A spring is 8 cm, and 12 cm with a load. The extension is 12 − 8 = 4 cm, not 12 cm.') },
          { type: 'callout', kind: 'myth', text: q('**"Treo nặng gấp đôi thì lò xo dài gấp đôi."** Sai. Cái gấp đôi là độ dãn, từ 4 cm thành 8 cm. Chiều dài chỉ từ 12 cm lên 16 cm, vì còn 8 cm ban đầu.',
            '**"Twice the load makes the spring twice as long."** Wrong. What doubles is the extension, from 4 cm to 8 cm. The length only goes from 12 cm to 16 cm, because the first 8 cm stay the same.') },
          { type: 'check', question: { id: 'c-dl', type: 'mcq',
            prompt: q('Một lò xo dài 15 cm khi chưa treo gì. Treo một hộp bút, lò xo dài 18 cm. Độ dãn của lò xo là bao nhiêu?', 'A spring is 15 cm long with nothing on it. With a pencil case hanging on it, it is 18 cm. What is its extension?'),
            options: [
              { text: q('3 cm', '3 cm'), correct: true, feedback: q('Độ dãn là phần dài thêm: 18 − 15 = 3 cm.', 'The extension is the extra length: 18 − 15 = 3 cm.') },
              { text: q('18 cm', '18 cm'), feedback: q('18 cm là chiều dài khi treo hộp bút. Độ dãn chỉ là phần dài thêm so với 15 cm.', '18 cm is the length with the case on. The extension is only the extra length beyond 15 cm.') },
              { text: q('33 cm', '33 cm'), feedback: q('Con đã cộng hai chiều dài. Lò xo dài thêm bao nhiêu thì phải lấy hiệu, không lấy tổng.', 'You added the two lengths. To find how much longer it got, subtract instead.') }
            ],
            explain: q('Độ dãn Δl = l − l₀: chiều dài khi treo vật trừ chiều dài ban đầu.', 'Extension Δl = l − l₀: the length with the load minus the original length.') } },
          { type: 'callout', kind: 'real', text: q('Bên trong lực kế và cân lò xo là một lò xo. Lò xo dãn càng nhiều thì kim chỉ số càng lớn. Trên dụng cụ có ghi số lớn nhất đo được (GHĐ). Kéo quá số đó, lò xo dãn quá mức và hỏng.',
            'Inside a force meter or a spring scale there is a spring. The more it stretches, the bigger the reading. The tool is marked with the largest value it can measure. Go past that and the spring is overstretched and ruined.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ: LỰC (đơn vị N) ở giữa. Năm nhánh: lực là đẩy hoặc kéo; lực làm đổi tốc độ, hướng, hình dạng; lực tiếp xúc hoặc không tiếp xúc; mũi tên lực vẽ theo tỉ xích (30 N dài 3 ô 10 N); độ dãn lò xo tỉ lệ với khối lượng vật treo.',
            'Diagram: FORCE (in N) in the middle. Five branches: a force is a push or a pull; it changes speed, direction or shape; contact or non-contact; force arrows drawn to scale (30 N is 3 squares of 10 N); a spring\'s extension is proportional to the mass hung on it.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picPushPull, alt: q('Tay đẩy hộp, tay kéo xe.', 'A hand pushes a box; a hand pulls a cart.'),
            text: q('Lực là sự đẩy hoặc kéo. Đơn vị lực là niutơn (N).', 'A force is a push or a pull, measured in newtons (N).') },
          { svg: picShape, alt: q('Lò xo bị nén, quả bóng bị bóp bẹp.', 'A squeezed spring and a squashed ball.'),
            text: q('Lực làm đổi tốc độ, đổi hướng chuyển động, hoặc làm vật biến dạng.', 'A force can change speed, change direction, or change shape.') },
          { svg: picContact, alt: q('Tay chạm hộp; nam châm hút kẹp giấy từ xa.', 'A hand touching a box; a magnet pulling a clip from a distance.'),
            text: q('Lực tiếp xúc cần chạm vào vật; lực không tiếp xúc thì không cần.', 'A contact force needs touching; a non-contact force does not.') },
          { svg: picScale, alt: q('Mũi tên 20 N dài 2 ô, 50 N dài 5 ô, 1 ô ứng với 10 N.', 'A 20 N arrow is 2 squares and a 50 N arrow 5 squares, at 10 N per square.'),
            text: q('Mũi tên lực: gốc ở điểm đặt, đúng phương chiều, dài theo tỉ xích.', 'Force arrow: tail at the point of application, right line and direction, length to scale.') },
          { svg: picSprings, alt: q('0, 1, 2, 3 quả 50 g làm lò xo dãn 0, 2, 4, 6 cm.', '0, 1, 2, 3 masses of 50 g stretch the spring 0, 2, 4, 6 cm.'),
            text: q('Độ dãn Δl = l − l₀ tỉ lệ với khối lượng vật treo.', 'The extension Δl = l − l₀ is proportional to the mass hung on it.') },
          { svg: picLimit, alt: q('Treo quá nặng, lò xo hỏng, không co về 8 cm.', 'Overloaded, the spring is ruined and does not return to 8 cm.'),
            text: q('Treo quá nặng, lò xo dãn quá mức và không co lại được.', 'Too heavy a load overstretches a spring for good.') }
        ],
        links: [
          { lesson: 'p7-friction', note: q('Lên lớp 7, con dùng lực kế lò xo để đo lực kéo và tìm lực ma sát.', 'In grade 7 you use a spring force meter to measure pulls and find friction.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-effect', type: 'classify', kind: 'real-world',
            prompt: q('Trong mỗi tình huống, lực chủ yếu đã làm gì?', 'In each case, what did the force mainly do?'),
            buckets: [ { id: 'speed', label: q('Đổi tốc độ', 'Changed the speed') }, { id: 'dir', label: q('Đổi hướng', 'Changed the direction') }, { id: 'shape', label: q('Biến dạng vật', 'Changed the shape') } ],
            items: [
              { text: q('Bóp phanh, xe đạp chậm dần rồi dừng', 'You brake and the bike slows down and stops'), bucket: 'speed', feedback: q('Xe vẫn đi thẳng, chỉ chậm lại rồi dừng: tốc độ thay đổi.', 'The bike keeps going straight, only slower until it stops: the speed changes.') },
              { text: q('Đẩy chiếc xe đồ chơi đang đứng yên cho nó chạy', 'You push a toy car at rest and it starts moving'), bucket: 'speed', feedback: q('Từ đứng yên thành chạy là tốc độ thay đổi.', 'Going from rest to moving is a change of speed.') },
              { text: q('Quả bóng bay tới, con đánh nó bật sang bên', 'A ball flies at you and you knock it aside'), bucket: 'dir', feedback: q('Bóng đổi sang đường đi khác: hướng chuyển động thay đổi.', 'The ball goes off on a new path: its direction of motion changes.') },
              { text: q('Nam châm làm viên bi sắt đang lăn đi cong', 'A magnet makes a rolling steel ball curve'), bucket: 'dir', feedback: q('Viên bi đang lăn thẳng bị nam châm kéo lệch, đường đi cong đi: hướng thay đổi.', 'The ball was rolling straight and the magnet pulls it aside, so its path bends: the direction changes.') },
              { text: q('Kéo dãn sợi dây chun', 'You stretch a rubber band'), bucket: 'shape', feedback: q('Dây chun dài ra, tức là nó biến dạng.', 'The band gets longer: it is deformed.') },
              { text: q('Ngồi lên đệm, đệm lún xuống', 'You sit on a cushion and it sinks in'), bucket: 'shape', feedback: q('Mặt đệm bị ép lõm xuống, tức là đệm biến dạng.', 'The cushion is pressed in: it is deformed.') }
            ],
            explain: q('Một lực có thể làm vật đổi tốc độ, đổi hướng chuyển động, hoặc biến dạng. Đôi khi nó làm cùng lúc nhiều việc, như cú đá làm quả bóng vừa bẹp vừa bay đi.', 'A force can change an object\'s speed, its direction, or its shape. Sometimes it does several at once, like a kick that squashes a ball and sends it flying.') },

          { id: 'p-contact', type: 'classify', kind: 'explain',
            prompt: q('Đây là lực tiếp xúc hay lực không tiếp xúc?', 'Is each one a contact force or a non-contact force?'),
            buckets: [ { id: 'touch', label: q('Lực tiếp xúc', 'Contact force') }, { id: 'far', label: q('Lực không tiếp xúc', 'Non-contact force') } ],
            items: [
              { text: q('Tay mở cánh cửa', 'A hand opening a door'), bucket: 'touch', feedback: q('Tay phải chạm vào cửa mới mở được.', 'The hand has to touch the door to open it.') },
              { text: q('Gió thổi căng cánh buồm', 'Wind filling a sail'), bucket: 'touch', feedback: q('Không khí chạm vào và đẩy cánh buồm. Không nhìn thấy gió nhưng gió vẫn chạm vào buồm.', 'The air touches the sail and pushes it. You cannot see the wind, but it still touches the sail.') },
              { text: q('Nam châm hút cây đinh sắt cách nó 1 cm', 'A magnet pulling an iron nail 1 cm away'), bucket: 'far', feedback: q('Nam châm và đinh chưa chạm nhau mà đinh vẫn bị hút.', 'The magnet and nail are not touching, yet the nail is pulled.') },
              { text: q('Trái Đất kéo quả bóng đang rơi', 'The Earth pulling a falling ball'), bucket: 'far', feedback: q('Quả bóng đang ở giữa không trung, chưa chạm đất mà vẫn bị kéo xuống.', 'The ball is in mid-air, not touching the ground, and is still pulled down.') },
              { text: q('Chân đá quả cầu', 'A foot kicking a shuttlecock'), bucket: 'touch', feedback: q('Chân phải chạm quả cầu mới đá được.', 'The foot has to touch the shuttlecock to kick it.') }
            ],
            explain: q('Có chạm vào vật chịu lực là lực tiếp xúc. Không chạm mà vẫn đẩy hoặc kéo được là lực không tiếp xúc, như lực của nam châm hay lực hút của Trái Đất.', 'Touching the object: a contact force. Pushing or pulling without touching: a non-contact force, like a magnet\'s force or the Earth\'s pull.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Minh đo một lò xo: chưa treo gì dài 10 cm, treo quả nặng dài 13 cm. Minh ghi "độ dãn là 13 cm". Minh sai ở đâu?', 'Minh measures a spring: 10 cm with nothing on it, 13 cm with a mass. He writes "the extension is 13 cm". What is his mistake?'),
            options: [
              { text: q('Minh ghi chiều dài, còn độ dãn phải là 13 − 10 = 3 cm', 'He wrote the length; the extension is 13 − 10 = 3 cm'), correct: true, feedback: q('Độ dãn là phần dài thêm ra, nên phải trừ đi chiều dài ban đầu 10 cm.', 'The extension is the extra length, so the original 10 cm must be subtracted.') },
              { text: q('Minh phải cộng lại, độ dãn là 13 + 10 = 23 cm', 'He should add them: the extension is 13 + 10 = 23 cm'), feedback: q('Lò xo chỉ dài 13 cm thì không thể dài thêm 23 cm được. Phần dài thêm phải tìm bằng phép trừ.', 'A spring that is only 13 cm long cannot have grown by 23 cm. The extra length comes from subtracting.') },
              { text: q('Minh không sai, vì độ dãn chính là chiều dài khi treo', 'Nothing is wrong: the extension is the loaded length'), feedback: q('Đây là ngộ nhận hay gặp. Lò xo chưa treo đã dài 10 cm rồi, chỉ có 3 cm là do quả nặng kéo ra.', 'This is a common mix-up. The spring was already 10 cm; only 3 cm came from the mass.') },
              { text: q('Minh phải lấy chiều dài lúc chưa treo, tức 10 cm', 'He should use the unloaded length, which is 10 cm'), feedback: q('10 cm là chiều dài ban đầu l₀, không phải độ dãn. Độ dãn là l − l₀.', '10 cm is the original length l₀, not the extension. The extension is l − l₀.') }
            ],
            explain: q('Có ba con số khác nhau: chiều dài ban đầu l₀, chiều dài khi treo l, và độ dãn Δl = l − l₀.', 'There are three different numbers: the original length l₀, the loaded length l, and the extension Δl = l − l₀.') },

          { id: 'p-three', type: 'mcq', kind: 'what-if',
            prompt: q('Một lò xo dài 20 cm. Treo 1 quả nặng, nó dài 23 cm. Nếu treo 3 quả nặng giống hệt thì lò xo dài bao nhiêu?', 'A spring is 20 cm long. With one mass it is 23 cm. With three identical masses, how long is it?'),
            options: [
              { text: q('29 cm', '29 cm'), correct: true, feedback: q('Mỗi quả làm lò xo dãn 3 cm. Ba quả dãn 9 cm, vậy lò xo dài 20 + 9 = 29 cm.', 'Each mass stretches it 3 cm. Three masses give 9 cm, so the spring is 20 + 9 = 29 cm.') },
              { text: q('69 cm', '69 cm'), feedback: q('Con đã nhân cả chiều dài 23 cm với 3. Chỉ độ dãn mới tăng gấp ba, còn 20 cm ban đầu giữ nguyên.', 'You tripled the whole 23 cm. Only the extension triples; the first 20 cm stay the same.') },
              { text: q('9 cm', '9 cm'), feedback: q('9 cm là độ dãn. Câu hỏi hỏi chiều dài, nên phải cộng thêm 20 cm ban đầu.', '9 cm is the extension. The question asks for the length, so add the original 20 cm.') }
            ],
            explain: q('Độ dãn tỉ lệ với khối lượng vật treo: 3 quả thì dãn gấp 3. Muốn biết chiều dài, lấy chiều dài ban đầu cộng độ dãn.', 'The extension is proportional to the mass: three masses, three times the stretch. For the length, add the extension to the original length.') },

          { id: 'p-read', type: 'mcq', kind: 'explain',
            figure: { svg: picQuiz, alt: q('Cái hộp trên sàn. Mũi tên đỏ có gốc ở mép phải hộp, nằm ngang, chỉ sang phải, dài 3 đoạn. Đoạn tỉ xích ở trên ghi 10 N.', 'A box on the floor. A red arrow with its tail on the right edge of the box, horizontal, pointing right, 3 segments long. The scale bar above says 10 N.') },
            prompt: q('Hình vẽ một lực tác dụng lên cái hộp, tỉ xích ghi ở trên. Câu nào mô tả đúng lực đó?', 'The picture shows a force on the box, with the scale above. Which description is right?'),
            options: [
              { text: q('Phương nằm ngang, chiều từ trái sang phải, độ lớn 30 N', 'Horizontal line, pointing left to right, 30 N'), correct: true, feedback: q('Mũi tên nằm ngang, đầu nhọn ở bên phải, dài 3 đoạn, mỗi đoạn 10 N.', 'The arrow is horizontal, its head is on the right, and it is 3 segments of 10 N long.') },
              { text: q('Phương nằm ngang, chiều từ phải sang trái, độ lớn 30 N', 'Horizontal line, pointing right to left, 30 N'), feedback: q('Chiều của lực là phía đầu nhọn mũi tên chỉ tới. Đầu nhọn ở bên phải, nên chiều là từ trái sang phải.', 'The direction is where the arrowhead points. The head is on the right, so it points left to right.') },
              { text: q('Phương nằm ngang, chiều từ trái sang phải, độ lớn 3 N', 'Horizontal line, pointing left to right, 3 N'), feedback: q('Mũi tên dài 3 đoạn, nhưng mỗi đoạn ứng với 10 N, không phải 1 N. Vậy lực là 30 N.', 'The arrow is 3 segments long, but each segment is 10 N, not 1 N. So the force is 30 N.') },
              { text: q('Phương từ trái sang phải, chiều nằm ngang, độ lớn 30 N', 'Line left to right, direction horizontal, 30 N'), feedback: q('Con đã đổi chỗ phương và chiều. Phương là đường nằm ngang hay thẳng đứng. Chiều là hướng về bên nào trên đường đó.', 'You swapped line and direction. The line is horizontal or vertical; the direction is which way along that line.') }
            ],
            explain: q('Đọc một mũi tên lực: gốc là điểm đặt, đường của mũi tên là phương, đầu nhọn chỉ chiều, số đoạn nhân với tỉ xích là độ lớn.', 'Reading a force arrow: the tail is the point of application, its line is the line of action, the head gives the direction, and segments × scale gives the size.') },

          { id: 'p-arrow', type: 'numeric', kind: 'compute',
            prompt: q('Với tỉ xích 1 cm ứng với 10 N, một mũi tên lực dài 4,5 cm. Lực đó có độ lớn bao nhiêu niutơn?', 'At a scale of 1 cm for 10 N, a force arrow is 4.5 cm long. How many newtons is the force?'),
            answer: 45, tolerance: 0, unit: q('N', 'N'),
            commonErrors: [
              { value: 4.5, feedback: q('4,5 là độ dài mũi tên tính bằng cm. Mỗi cm ứng với 10 N, nên phải nhân với 10.', '4.5 is the arrow length in cm. Each cm stands for 10 N, so multiply by 10.') },
              { value: 0.45, feedback: q('Con đã chia cho 10. Mũi tên càng dài thì lực càng lớn, nên phải nhân 4,5 với 10.', 'You divided by 10. A longer arrow means a bigger force, so multiply 4.5 by 10.') }
            ],
            wrongFeedback: q('Mỗi 1 cm của mũi tên ứng với 10 N. Mũi tên có 4,5 cm thì ứng với bao nhiêu niutơn?', 'Every 1 cm of arrow stands for 10 N. How many newtons do 4.5 cm stand for?'),
            explain: q('Độ lớn = độ dài × số niutơn của 1 cm = 4,5 × 10 = 45 N.', 'Size = length × newtons per cm = 4.5 × 10 = 45 N.') },

          { id: 'p-limit', type: 'mcq', kind: 'what-if',
            prompt: q('Một lực kế ghi số lớn nhất là 5 N. Hoa dùng nó để kéo một chiếc vali cần lực khoảng 50 N. Điều gì dễ xảy ra?', 'A force meter is marked 5 N as its largest value. Hoa uses it to pull a suitcase that needs about 50 N. What is likely to happen?'),
            options: [
              { text: q('Lò xo dãn quá mức, hỏng và đo sai từ đó', 'The spring is overstretched, ruined and reads wrong after'), correct: true, feedback: q('Lò xo trong lực kế chỉ chịu được tới giới hạn đo. Kéo quá xa, nó không co về như cũ nữa.', 'The spring inside only copes up to the largest marked value. Pulled too far, it never goes back.') },
              { text: q('Kim chỉ 50 N vì lò xo cứ dãn mãi theo tỉ lệ', 'It reads 50 N because the spring keeps stretching evenly'), feedback: q('Lò xo chỉ dãn tỉ lệ khi chưa quá giới hạn. Vả lại thang đo chỉ có tới 5 N.', 'A spring only stretches evenly up to its limit. Besides, the scale only goes up to 5 N.') },
              { text: q('Kim dừng ở 5 N và lò xo vẫn tốt như cũ', 'The pointer stops at 5 N and the spring stays fine'), feedback: q('Kim không tự dừng được. Lò xo vẫn bị kéo dãn thêm, quá mức chịu đựng, nên sẽ hỏng.', 'Nothing stops the pointer. The spring is still pulled further than it can take, so it gets ruined.') }
            ],
            explain: q('Trước khi đo, ước lượng độ lớn của lực rồi chọn lực kế có số lớn nhất (GHĐ) đủ lớn.', 'Before measuring, estimate the force and choose a force meter whose largest value is big enough.') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp các bước đo lực bằng lực kế cho đúng thứ tự.', 'Put the steps for measuring a force with a force meter in order.'),
            items: [
              { text: q('Ước lượng xem lực cần đo lớn cỡ nào', 'Estimate roughly how big the force is') },
              { text: q('Chọn lực kế có số lớn nhất phù hợp', 'Choose a force meter with a suitable largest value') },
              { text: q('Chỉnh kim lực kế về vạch 0', 'Set the pointer to the 0 mark') },
              { text: q('Móc vật vào, kéo lực kế theo phương của lực', 'Hook the object on and pull along the line of the force') },
              { text: q('Đọc số chỉ và ghi kết quả', 'Read the scale and write down the result') }
            ],
            wrongFeedback: q('Phải biết lực lớn cỡ nào mới chọn được lực kế. Chỉnh về 0 trước khi móc vật. Đọc số sau cùng.', 'You need to know roughly how big the force is before choosing the meter. Zero it before hooking on. Read it last.'),
            explain: q('Ước lượng, chọn lực kế, chỉnh về 0, móc vật và kéo đúng phương, rồi mới đọc và ghi.', 'Estimate, choose, zero, hook on and pull along the right line, then read and record.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Cân treo ở chợ, lực kế ở phòng thí nghiệm hay một cái cân con tự làm đều dựa vào cùng một điều: độ dãn của lò xo tỉ lệ với khối lượng vật treo.',
          'A hanging scale at the market, a force meter in the lab and a scale you make yourself all rely on the same idea: a spring\'s extension is proportional to the mass hung on it.'),
        figure: { svg: figApply,
          alt: q('Cân tự chế: lò xo treo một cốc nhựa, bên cạnh là thước. Vạch xanh: 0 g ở 10 cm, 100 g ở 13 cm, 200 g ở 16 cm. Có quả táo trong cốc, lò xo dài 15,4 cm.', 'A homemade scale: a spring holding a plastic cup, with a ruler beside it. Green marks: 0 g at 10 cm, 100 g at 13 cm, 200 g at 16 cm. With an apple in the cup the spring is 15.4 cm long.'),
          caption: q('Cốc rỗng: lò xo dài 10 cm. Mỗi 100 g làm nó dãn thêm 3 cm.', 'Empty cup: the spring is 10 cm. Each 100 g stretches it 3 cm more.') },
        questions: [
          { id: 'a-apple', type: 'numeric', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 421\" role=\"img\" aria-label=\"Sơ đồ nối độ giãn lò xo tỉ lệ với khối lượng với cân lực kế tự chế\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Độ giãn lò xo Δl</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Spring stretch Δl</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">Δl = l − l₀ (l₀ = 10 cm)</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"137\" font-size=\"22\">Treo thêm vật → giãn tỉ lệ</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"160\" font-size=\"18\">Stretch scales with weight</text></g><path d=\"M200,184 L200,212 M193,203 L200,212 L207,203\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"218\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"252\" font-size=\"22\">Đọc khối lượng vật</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"275\" font-size=\"18\">Find object mass</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"309\" font-size=\"24\">So Δl mới với Δl chuẩn</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"19\">Compare new Δl with the standard Δl</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"366\" font-size=\"22\">Từ chiều dài đo → tính ra gam</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"389\" font-size=\"18\">Use stretch ratio to find mass</text></g></svg>", alt: {"vi":"Trong giới hạn đàn hồi, độ giãn của lò xo tỉ lệ thuận với khối lượng vật treo nên tính được khối lượng quả táo.","en":"Within the elastic limit, spring stretch is proportional to hung mass, letting you calculate the apple’s mass."} },
            prompt: q('Ở cân tự chế trong hình, cốc rỗng thì lò xo dài 10 cm, bỏ 100 g gạo vào thì dài 13 cm. Bỏ quả táo vào cốc rỗng, lò xo dài 15,4 cm. Quả táo nặng bao nhiêu gam?', 'On the homemade scale, the spring is 10 cm with the cup empty and 13 cm with 100 g of rice. With an apple in the empty cup it is 15.4 cm. How many grams is the apple?'),
            answer: 180, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 154, feedback: q('15,4 là chiều dài lò xo, không phải số gam. Hãy tìm độ dãn trước: 15,4 − 10.', '15.4 is the length of the spring, not grams. Find the extension first: 15.4 − 10.') },
              { value: 5.4, feedback: q('5,4 cm là độ dãn. Mỗi 3 cm ứng với 100 g, vậy 5,4 cm ứng với bao nhiêu gam?', '5.4 cm is the extension. Each 3 cm stands for 100 g, so how many grams do 5.4 cm stand for?') }
            ],
            wrongFeedback: q('Tìm độ dãn khi bỏ táo vào, rồi so với độ dãn 3 cm của 100 g gạo.', 'Find the extension with the apple, then compare it with the 3 cm for 100 g of rice.'),
            explain: q('Độ dãn là 15,4 − 10 = 5,4 cm. Mỗi 3 cm ứng với 100 g, nên 5,4 cm ứng với 5,4 : 3 × 100 = 180 g.', 'The extension is 15.4 − 10 = 5.4 cm. Every 3 cm is 100 g, so 5.4 cm is 5.4 ÷ 3 × 100 = 180 g.') },

          { id: 'a-marks', type: 'mcq', kind: 'real-world',
            prompt: q('Vì sao trên cân lò xo, các vạch 100 g, 200 g, 300 g cách đều nhau?', 'Why are the 100 g, 200 g and 300 g marks on a spring scale evenly spaced?'),
            options: [
              { text: q('Vì độ dãn của lò xo tỉ lệ với khối lượng vật treo', 'Because the extension is proportional to the mass hung'), correct: true, feedback: q('Thêm mỗi 100 g thì lò xo dãn thêm một đoạn như nhau, nên các vạch cách đều.', 'Every extra 100 g stretches the spring by the same amount, so the marks are evenly spaced.') },
              { text: q('Vì người ta vẽ cách đều cho đẹp và dễ nhìn hơn', 'Because evenly spaced marks look neater and are easier'), feedback: q('Nếu vạch không theo đúng lò xo thì cân sẽ cân sai. Khoảng cách các vạch do cách lò xo dãn quyết định.', 'If the marks did not follow the spring, the scale would weigh wrongly. How the spring stretches decides the spacing.') },
              { text: q('Vì chiều dài lò xo tỉ lệ với khối lượng vật treo', 'Because the length is proportional to the mass hung'), feedback: q('Chiều dài không tỉ lệ: lúc 0 g lò xo vẫn dài l₀ chứ không bằng 0. Cái tỉ lệ là phần dài thêm, tức độ dãn.', 'The length is not proportional: at 0 g the spring is still l₀ long, not zero. What is proportional is the extra length, the extension.') }
            ],
            explain: q('Độ dãn tỉ lệ với khối lượng vật treo, nên mỗi 100 g ứng với một đoạn dài như nhau trên thang chia.', 'The extension is proportional to the mass, so each 100 g matches the same distance on the scale.') },

          { id: 'a-overload', type: 'mcq', kind: 'what-if',
            prompt: q('Một chiếc cân treo ghi "tối đa 10 kg". Người bán hàng treo lên một bao gạo 25 kg. Vì sao không nên làm vậy?', 'A hanging scale is marked "max 10 kg". A seller hangs a 25 kg sack of rice on it. Why should they not do that?'),
            options: [
              { text: q('Lò xo dãn quá mức, không co về được, cân hỏng', 'The spring overstretches, cannot go back, the scale breaks'), correct: true, feedback: q('25 kg vượt xa giới hạn 10 kg. Lò xo bị dãn quá mức nên không trở lại như cũ, từ đó cân sai.', '25 kg is far over the 10 kg limit. The spring is overstretched, never goes back, and the scale reads wrong after that.') },
              { text: q('Cân vẫn chỉ đúng 25 kg, chỉ là kim quay chậm hơn', 'It still shows 25 kg exactly, only the pointer is slower'), feedback: q('Quá giới hạn thì lò xo không còn dãn tỉ lệ nữa, và thang đo chỉ có tới 10 kg.', 'Past the limit the spring no longer stretches evenly, and the dial only goes to 10 kg.') },
              { text: q('Vật quá nặng sẽ làm lò xo co ngắn lại', 'Too heavy a load will make the spring shorter'), feedback: q('Vật treo kéo lò xo dài ra chứ không làm nó ngắn lại. Vật càng nặng, lò xo càng dãn.', 'A hanging load pulls the spring longer, never shorter. The heavier it is, the more it stretches.') }
            ],
            explain: q('Mỗi cân lò xo, lực kế chỉ dùng được tới số lớn nhất ghi trên nó. Vượt quá, lò xo mất khả năng co lại như cũ.', 'Every spring scale or force meter works only up to the largest value marked on it. Beyond that, the spring loses its springiness.') },

          { id: 'a-elastic', type: 'multi', kind: 'real-world',
            prompt: q('Những vật nào sau đây biến dạng giống lò xo, tức là thôi tác dụng lực thì tự trở lại hình dạng ban đầu?', 'Which of these deform like a spring, going back to their first shape when the force stops?'),
            options: [
              { text: q('Sợi dây chun', 'A rubber band'), correct: true, feedback: q('Kéo dãn rồi buông ra, dây chun tự co về như cũ.', 'Stretch it and let go: it goes back by itself.') },
              { text: q('Quả bóng cao su', 'A rubber ball'), correct: true, feedback: q('Bóp bẹp rồi thả tay, quả bóng tròn lại.', 'Squash it and let go: it becomes round again.') },
              { text: q('Lò xo trong bút bi bấm', 'The spring in a clicky pen'), correct: true, feedback: q('Bấm bút thì lò xo bị nén, thả ra thì nó đẩy ngòi lên lại.', 'Clicking squeezes the spring; let go and it pushes the tip back up.') },
              { text: q('Cục đất nặn', 'A lump of modelling clay'), feedback: q('Ấn lõm đất nặn thì nó giữ nguyên vết lõm, không tự trở lại.', 'Press a dent in clay and the dent stays; it does not go back.') },
              { text: q('Tờ giấy bị vò nhàu', 'A crumpled sheet of paper'), feedback: q('Giấy vò rồi thì vẫn nhàu, không tự phẳng lại.', 'Once crumpled, paper stays crumpled; it does not flatten itself.') }
            ],
            explain: q('Vật biến dạng giống lò xo thì tự lấy lại hình dạng khi thôi tác dụng lực, như dây chun, bóng cao su.', 'Things that deform like a spring get their shape back when the force stops, like rubber bands and rubber balls.') }
        ],
        mission: q('Làm cân dây chun: treo một cốc giấy bằng sợi dây chun lên móc, dán một cái thước dọc bên cạnh. Lần lượt bỏ 1, 2, 3, 4 đồng xu giống nhau vào cốc. Mỗi lần ghi chiều dài dây chun và tính độ dãn. Độ dãn có tăng đều không? Dây chun dãn kém đều hơn lò xo, nên số có thể lệch một chút.',
          'Make a rubber-band scale: hang a paper cup from a hook with a rubber band and tape a ruler beside it. Add 1, 2, 3, 4 identical coins one at a time. Each time write down the band\'s length and work out the extension. Does it grow evenly? A rubber band is less even than a spring, so the numbers may be a little off.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'force', front: q('Lực là gì? Cho một ví dụ.', 'What is a force? Give an example.'),
            back: q('Lực là sự đẩy hoặc sự kéo của vật này lên vật khác. Ví dụ, tay kéo ngăn bàn ra.', 'A force is a push or a pull of one object on another. For example, a hand pulling a drawer open.') },
          { id: 'effects', front: q('Lực có thể gây ra những tác dụng nào lên vật?', 'What can a force do to an object?'),
            back: q('Làm vật thay đổi tốc độ, thay đổi hướng chuyển động, hoặc biến dạng. Có khi gây nhiều tác dụng cùng lúc.', 'Change its speed, change its direction, or change its shape. Sometimes several at once.') },
          { id: 'contact', front: q('Lực tiếp xúc khác lực không tiếp xúc ở chỗ nào? Cho ví dụ mỗi loại.', 'How is a contact force different from a non-contact force? Give one example of each.'),
            back: q('Lực tiếp xúc cần chạm vào vật, như tay đẩy cửa. Lực không tiếp xúc thì không cần chạm, như nam châm hút đinh sắt.', 'A contact force needs touching, like a hand pushing a door. A non-contact force does not, like a magnet pulling a nail.') },
          { id: 'four', front: q('Một mũi tên lực cho biết bốn điều gì về lực?', 'What four things does a force arrow show?'),
            back: q('Điểm đặt (gốc mũi tên), phương, chiều và độ lớn (độ dài theo tỉ xích).', 'Point of application (the tail), line, direction and size (length to scale).') },
          { id: 'scale', front: q('Tỉ xích 1 cm ứng với 10 N. Lực 35 N vẽ dài bao nhiêu? Vì sao?', 'The scale is 1 cm for 10 N. How long is a 35 N arrow? Why?'),
            back: q('3,5 cm, vì mỗi 10 N là 1 cm, mà 35 : 10 = 3,5.', '3.5 cm, because each 10 N is 1 cm and 35 ÷ 10 = 3.5.'), figure: { svg: picScale, alt: q('1 ô ứng với 10 N: mũi tên 20 N dài 2 ô, 50 N dài 5 ô.', '1 square = 10 N: a 20 N arrow is 2 squares, 50 N is 5 squares.') } },
          { id: 'extension', front: q('Độ dãn của lò xo tính thế nào?', 'How do you work out a spring\'s extension?'),
            back: q('Δl = l − l₀, lấy chiều dài khi treo vật trừ chiều dài ban đầu.', 'Δl = l − l₀: the length with the load minus the original length.') },
          { id: 'double', front: q('Treo vật nặng gấp đôi thì lò xo thay đổi thế nào? Cái gì gấp đôi?', 'Hang twice the mass: what changes, and what doubles?'),
            back: q('Độ dãn gấp đôi. Chiều dài thì không gấp đôi, vì còn chiều dài ban đầu l₀ giữ nguyên.', 'The extension doubles. The length does not, because the original length l₀ stays the same.'),
            figure: { svg: picSprings, alt: q('0, 1, 2, 3 quả 50 g: độ dãn 0, 2, 4, 6 cm.', '0, 1, 2, 3 masses of 50 g: extensions 0, 2, 4, 6 cm.') } },
          { id: 'limit', front: q('Vì sao không được treo vật quá nặng vào lực kế hay cân lò xo?', 'Why must you not hang too much on a force meter or spring scale?'),
            back: q('Lò xo sẽ dãn quá mức và không co về như cũ, nên dụng cụ hỏng và đo sai.', 'The spring is overstretched and never goes back, so the tool is ruined and reads wrong.') },
          { id: 'friction-link', front: q('Lên lớp 7, lực kế lò xo giúp con đo được gì khi kéo khối hộp trên sàn?', 'In grade 7, what can a spring force meter tell you when you pull a block across the floor?'),
            back: q('Lực kế cho biết lực kéo. Khi hộp chưa trượt, lực ma sát nghỉ đúng bằng lực kéo ấy.', 'It shows the pull. While the block has not slid yet, static friction is exactly equal to that pull.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("p6-spring", [
 {
  "q": "c-dl",
  "img": "spring-pencil-case",
  "h": 225,
  "alt": {
   "vi": "Một lò xo kim loại màu bạc treo thẳng đứng trên giá gỗ thí nghiệm, đầu dưới móc treo một hộp bút vải màu xanh.",
   "en": "A coiled silver metal spring hanging vertically from a wooden lab stand with a small blue zippered pencil case suspended from its hook."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
