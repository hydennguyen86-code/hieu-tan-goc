/* [Opus] p6-spring: Lực là gì, biểu diễn lực, biến dạng của lò xo (KHTN 6 Bài 40–42, Kết nối tri thức).
 * Content only: graph data lives in lessons/manifest.js. Words and pictures are original (no textbook text or pictures).
 * The widget's spring (illustrative numbers): l0 = 9 cm, each 50 g stretches it 2.5 cm, limit 300 g; the hook has its own spring (8 cm, 12 cm).
 * Safety, read 24/12/2026: https://www.preproom.org/practicals/pr.aspx?prID=1030 (eye protection, falling weights);
 *   https://www.sciencebuddies.org/science-fair-projects/project-ideas/ApMech_p027/mechanical-engineering/hookes-law-make-your-own-spring-scale
 *   (a spring stretched past its elastic limit does not go back to its first length).
 * Force arrows marked class="force" are drawn exactly (newtons / scale) x unit length.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', BLUE = '#2563eb', RED = '#dc2626', GREEN = '#15803d', MUTED = '#64748b', STEEL = '#475569';
  var ORANGE = '#fb923c', BROWN = '#9a3412', SKIN = '#f5c9a6', SKIN_EDGE = '#b7791f', GROUND = '#d6d3d1';
  var L0 = 9, K = 0.05;   // cm, cm per g: same spring as the widget p6-spring/hang-lab

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  /* label: type 23 (EN 18, 24 lower); the same text in both languages is one line without a class */
  function T(x, y, vi, en, opts) {
    opts = opts || {};
    return KL.svg.t(x, y, vi, en, { size: opts.size || 23, weight: 800, fill: opts.fill || INK, anchor: opts.anchor || 'middle' });
  }

  function r3(x) { return Math.round(x * 1000) / 1000; }
  function len(massG) { return r3(L0 + K * massG); }
  function pic(inner, h, w) { h = h || 220; w = w || 400; return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + w + '" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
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
      T(x + unitPx + 12, y + 8, label, label, { fill: color, anchor: 'start' });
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
  function masses(x, yEnd, n, w, h) {
    w = w || 30; h = h || 12;
    var s = '<path d="M' + x + ',' + yEnd + ' L' + x + ',' + (yEnd + 8) + '" stroke="#334155" stroke-width="3"/>';
    for (var i = 0; i < n; i++) s += rect(x - w / 2, yEnd + 10 + i * (h + 1), w, h, MUTED, INK, 3, ' class="mass"');
    return s;
  }
  /* a weight with its label, top edge at y */
  function weight(x, y, label) { return rect(x - 44, y, 88, 34, '#fda4af', '#b91c1c', 6) + T(x, y + 25, label, label); }
  function beam(x1, x2, y) { return rect(x1, y - 14, x2 - x1, 14, '#94a3b8', null, 4); }
  function hand(x, y, w, h) { return rect(x, y, w || 30, h || 24, SKIN, SKIN_EDGE, 10); }
  function box(x, y, w, h) { return rect(x, y, w, h, ORANGE, BROWN, 6); }
  function bracket(x, y1, y2, color) { return line(x, y1, x, y2, color, 3) + line(x - 6, y1, x + 6, y1, color, 3) + line(x - 6, y2, x + 6, y2, color, 3); }
  /* a football: a five-sided panel and five seams, no dot in the middle */
  function ball(cx, cy, r) {
    var p = '', seams = '', i;
    for (i = 0; i < 5; i++) {
      var a = (-90 + 72 * i) * Math.PI / 180, c = Math.cos(a), d = Math.sin(a);
      p += (i ? ' L' : 'M') + r3(cx + r * 0.45 * c) + ',' + r3(cy + r * 0.45 * d);
      seams += line(r3(cx + r * 0.45 * c), r3(cy + r * 0.45 * d), r3(cx + r * c), r3(cy + r * d), INK, 1.5);
    }
    return '<circle class="ball" cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + seams + '<path d="' + p + ' Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="1.5"/>';
  }
  function wheel(cx, cy, r) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#334155"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (r / 3).toFixed(1) + '" fill="#cbd5e1"/>'; }
  function magnet(x, y, w, h) {
    return rect(x, y, w / 2, h, RED, null, 3) + rect(x + w / 2, y, w / 2, h, BLUE, null, 3) +
      T(x + w / 4, y + h / 2 + 8, 'N', 'N', { fill: '#fff' }) + T(x + 3 * w / 4, y + h / 2 + 8, 'S', 'S', { fill: '#fff' });
  }
  function clip(x, y) { return '<path d="M' + (x + 30) + ',' + (y + 4) + ' L' + (x + 4) + ',' + (y + 4) + ' Q' + x + ',' + (y + 4) + ' ' + x + ',' + (y + 9) + ' Q' + x + ',' + (y + 14) + ' ' + (x + 4) + ',' + (y + 14) + ' L' + (x + 26) + ',' + (y + 14) + '" fill="none" stroke="#475569" stroke-width="3"/>' +
    '<path d="M' + (x + 8) + ',' + (y + 9) + ' L' + (x + 32) + ',' + (y + 9) + ' Q' + (x + 36) + ',' + (y + 9) + ' ' + (x + 36) + ',' + (y + 4) + ' Q' + (x + 36) + ',' + y + ' ' + (x + 32) + ',' + y + ' L' + (x + 6) + ',' + y + '" fill="none" stroke="#475569" stroke-width="3"/>'; }
  /* ---------- hook: 8 cm empty, 12 cm with 100 g, and 200 g = ? (1 cm = 10 units); the 200 g bag hangs on nothing ---------- */
  var figHook = (function () {
    var PX = 10, top = 46, s = beam(96, 384, top), i;
    s += rect(26, top, 28, 18 * PX, '#fde68a', '#b45309', 3);
    for (i = 0; i <= 18; i++) s += line(26, top + i * PX, 26 + (i % 2 ? 8 : 16), top + i * PX, '#78350f', i % 2 ? 1.5 : 2.5);
    s += T(40, 34, 'cm', 'cm', { fill: '#78350f' });
    s += springV(140, top, 8, PX) + springV(238, top, 12, PX);
    s += line(56, top + 8 * PX, 124, top + 8 * PX, BLUE, 2, ' stroke-dasharray="6 5"') + line(56, top + 12 * PX, 194, top + 12 * PX, RED, 2, ' stroke-dasharray="6 5"');
    s += T(140, 154, '8 cm', '8 cm', { fill: BLUE }) + T(288, 158, '12 cm', '12 cm', { fill: RED, anchor: 'start' });
    s += weight(238, top + 12 * PX, '100 g') + weight(340, 186, '200 g') + T(340, 96, '?', '?', { size: 44, fill: '#6d28d9' });
    return pic(s, 244);
  })();

  /* ---------- chain 1: what a force is and what it does ---------- */
  var picPushPull = pic(
    line(200, 24, 200, 176, '#cbd5e1', 2) + line(10, 170, 186, 170, '#78716c', 3) + line(214, 170, 390, 170, '#78716c', 3) +
    rect(8, 132, 30, 16, SKIN, SKIN_EDGE, 6) + hand(30, 126, 32, 28) + box(60, 110, 80, 60) + force(62, 140, 182, 140, BLUE) + dot(62, 140) +
    T(100, 50, 'đẩy', 'push', { fill: BLUE }) +
    rect(250, 108, 80, 44, '#93c5fd', '#1e40af', 6) + wheel(266, 160, 10) + wheel(314, 160, 10) + line(330, 140, 366, 140, BROWN, 4) + hand(364, 128, 26, 24) +
    force(330, 118, 390, 118, BLUE) + dot(330, 118) + T(300, 50, 'kéo', 'pull', { fill: BLUE }), 188);

  /* the kick: the point of application is on the left edge of the ball */
  var picSpeed = pic(
    T(200, 32, 'Lực làm thay đổi tốc độ', 'A force changes the speed') +
    line(10, 172, 390, 172, '#78716c', 3) +
    ball(100, 150, 22) + force(78, 150, 160, 150, RED) + dot(78, 150) + T(100, 96, 'đứng yên', 'at rest') +
    line(236, 140, 270, 140, MUTED, 3) + line(226, 150, 270, 150, MUTED, 3) + line(236, 160, 270, 160, MUTED, 3) +
    ball(310, 150, 22) + force(276, 118, 372, 118, GREEN, 5) + T(316, 82, 'lăn đi', 'rolls away', { fill: GREEN }), 188);

  var picDirection = pic(
    T(200, 32, 'Lực làm đổi hướng', 'A force changes direction') +
    line(30, 170, 180, 170, '#94a3b8', 3, ' stroke-dasharray="8 6"') + line(222, 158, 350, 82, '#94a3b8', 3, ' stroke-dasharray="8 6"') +
    ball(70, 170, 14) + ball(130, 170, 14) + ball(328, 95, 14) +
    ball(200, 170, 14) + force(200, 184, 200, 104, RED) + dot(200, 184) + T(182, 118, 'lực', 'force', { fill: RED, anchor: 'end' }), 208);

  var picShape = pic(
    T(200, 32, 'Lực làm vật biến dạng', 'A force changes the shape') +
    rect(18, 76, 12, 100, '#94a3b8', null, 2) + springH(30, 94, 140) + springH(30, 152, 70) + hand(100, 138, 40, 28) +
    line(200, 76, 200, 180, '#cbd5e1', 2) + line(215, 162, 390, 162, '#78716c', 3) +
    '<circle cx="255" cy="132" r="28" fill="#fca5a5" stroke="' + RED + '" stroke-width="3"/>' +
    '<ellipse cx="345" cy="148" rx="40" ry="14" fill="#fca5a5" stroke="' + RED + '" stroke-width="3"/>' + hand(322, 108, 46, 26) +
    T(100, 206, 'nén lò xo', 'squeeze a spring') + T(300, 206, 'bóp quả bóng', 'squash a ball'), 246);

  /* two rows: the hand touches the box; the dashed segment lies in the gap between the magnet and the clip */
  var picContact = pic(
    line(12, 112, 166, 112, '#78716c', 3) + rect(12, 76, 40, 14, SKIN, SKIN_EDGE, 6) + hand(46, 70, 28, 26) + box(74, 52, 64, 60) + force(76, 83, 160, 83, BLUE) + dot(76, 83) +
    T(184, 48, 'Lực tiếp xúc', 'Contact force', { anchor: 'start', fill: BLUE }) + T(184, 100, 'tay chạm hộp', 'hand on the box', { anchor: 'start' }) +
    line(16, 138, 384, 138, '#cbd5e1', 2) +
    magnet(12, 176, 70, 34) + clip(132, 184) + force(132, 193, 96, 193, RED) + dot(132, 193) +
    '<g class="gap">' + line(83, 224, 131, 224, INK, 2.5, ' stroke-dasharray="5 4"') + line(83, 216, 83, 232, INK, 2.5) + line(131, 216, 131, 232, INK, 2.5) + '</g>' +
    T(184, 172, 'Không tiếp xúc', 'Non-contact force', { anchor: 'start', fill: RED }) + T(184, 224, 'có khoảng hở', 'a gap between', { anchor: 'start' }), 262);

  /* ---------- chain 2: drawing a force ---------- */
  /* point of application on the trolley handle; 30 N at 1 unit (60) = 10 N */
  var picPoint = pic(
    line(10, 190, 390, 190, '#78716c', 3) + rect(150, 120, 130, 48, '#93c5fd', '#1e40af', 6) + wheel(175, 178, 11) + wheel(255, 178, 11) +
    line(150, 124, 106, 80, '#334155', 5) + '<circle cx="106" cy="80" r="6" fill="#334155"/>' +
    scaled(122, 96, 30, 10, 60, BLUE) + T(316, 104, '30 N', '30 N', { fill: BLUE, anchor: 'start' }) +
    line(92, 122, 116, 100, INK, 2) + T(72, 142, 'điểm đặt', 'tail') +
    T(200, 36, 'ngang, sang phải', 'horizontal, to the right') +
    scaleBar(250, 220, 60, '10 N', BLUE), 246);

  var picTug = pic(
    T(200, 36, 'cùng phương nằm ngang', 'the same horizontal line') +
    line(36, 128, 364, 128, BROWN, 5) + rect(194, 116, 12, 24, RED, null, 2) + hand(14, 116, 26, 24) + hand(360, 116, 26, 24) +
    force(190, 100, 70, 100, BLUE) + dot(190, 100) + force(210, 100, 330, 100, RED) + dot(210, 100) +
    T(200, 180, 'ngược chiều', 'opposite directions'), 222);

  /* force meter: 0 at the top, 28 units per newton; reads 3 N */
  var picMeter = (function () {
    var y0 = 50, perN = 28, read = 3, yP = y0 + read * perN, s = '', i;
    s += '<circle cx="190" cy="18" r="8" fill="none" stroke="' + STEEL + '" stroke-width="3"/>' + rect(160, 28, 60, 180, '#e2e8f0', STEEL, 10);
    for (i = 0; i <= 5; i++) s += line(220, y0 + i * perN, 232, y0 + i * perN, INK, 2.5) + T(242, y0 + i * perN + 8, String(i), String(i), { anchor: 'start' });
    s += '<path class="spring" data-reading="3" d="' + springD(186, 34, yP - 34, 7, 8) + '" fill="none" stroke="' + STEEL + '" stroke-width="2.5"/>';
    s += line(166, yP, 222, yP, RED, 4) + line(186, yP, 186, yP + 88, '#334155', 3) + '<path d="M186,' + (yP + 88) + ' q8,0 8,6" fill="none" stroke="#334155" stroke-width="3"/>' +
      rect(164, yP + 94, 48, 30, '#fbbf24', '#b45309', 6);
    s += T(274, yP + 8, 'chỉ 3 N', 'reads 3 N', { fill: RED, anchor: 'start' }) + T(249, 28, 'N', 'N') +
      T(80, 84, 'lực kế', 'force meter') + T(80, 160, 'đơn vị: N', 'unit: N');
    return pic(s, 270);
  })();

  /* 1 square = 10 N, 1 square = 40 units: 20 N -> 2 squares, 50 N -> 5 squares */
  var picScale = (function () {
    var U = 40, s = rect(30, 24, U, U, '#dbeafe', BLUE, 0) + T(84, 42, '1 ô ứng với 10 N', '1 square = 10 N', { anchor: 'start', fill: BLUE });
    [[120, 20], [190, 50]].forEach(function (r) {
      for (var i = 0; i < r[1] / 10; i++) s += rect(60 + i * U, r[0] - U / 2, U, U, '#fff', null, 0, ' stroke="#cbd5e1" stroke-width="1.5"');
      s += scaled(60, r[0], r[1], 10, U, RED) + T(72 + r[1] / 10 * U, r[0] + 8, r[1] + ' N', r[1] + ' N', { fill: RED, anchor: 'start' });
    });
    return pic(s, 230);
  })();

  /* c-scale: An drew only 2 segments of 6 N for a 24 N push (1 cm = 46 units) */
  var picScaleErr = (function () {
    var U = 46;
    return pic(scaleBar(30, 40, U, '1 cm = 6 N', BLUE) + line(12, 150, 388, 150, '#78716c', 3) + box(30, 98, 72, 52) +
      '<g class="bad-arrow">' + force(102, 122, 102 + 2 * U, 122, RED) + line(102 + U, 113, 102 + U, 131, RED, 3) + dot(102, 122) + '</g>' +
      T(208, 130, '24 N', '24 N', { fill: RED, anchor: 'start' }) + T(200, 184, 'Hình An vẽ', 'An\'s drawing', { fill: STEEL }), 224);
  })();

  /* ---------- chain 3: the spring ---------- */
  var picStretch = pic(
    rect(14, 20, 12, 192, '#94a3b8', null, 2) + line(146, 26, 146, 212, '#94a3b8', 2, ' stroke-dasharray="5 5"') +
    springH(26, 52, 120) + T(166, 48, 'chưa kéo', 'not pulled', { anchor: 'start' }) +
    springH(26, 122, 190) + force(216, 122, 276, 122, RED) + dot(216, 122) + T(290, 118, 'kéo', 'pulled', { anchor: 'start', fill: RED }) +
    springH(26, 192, 120) + T(166, 188, 'thả tay', 'let go', { anchor: 'start' }), 232);

  /* l0 = 9 cm, l = 14 cm with a mass m, so the extension is 5 cm; 1 cm = 10 units; not the numbers of the hook */
  var picDelta = (function () {
    var PX = 10, top = 34, yA = top + 9 * PX, yB = top + 14 * PX;
    return pic(beam(20, 300, top) + springV(80, top, 9, PX) + springV(200, top, 14, PX, { coils: 9 }) + weight(200, yB, 'm') +
      line(50, yA, 256, yA, '#94a3b8', 2, ' stroke-dasharray="6 5"') + line(222, yB, 256, yB, '#94a3b8', 2, ' stroke-dasharray="6 5"') +
      bracket(250, yA, yB, BLUE) + T(80, yA + 28, 'l₀ = 9 cm', 'l₀ = 9 cm') + T(80, yB + 24, 'l = 14 cm', 'l = 14 cm') +
      T(262, yA + 33, 'Δl = 5 cm', 'Δl = 5 cm', { fill: BLUE, anchor: 'start' }), 226);
  })();

  /* 0, 1, 2, 3 masses of 50 g on the widget's spring: l = 9, 11.5, 14, 16.5 cm; 1 cm = 8 units */
  var picSprings = (function () {
    var PX = 8, top = 34, yA = top + len(0) * PX, s = beam(16, 384, top) + line(28, yA, 384, yA, '#94a3b8', 2, ' stroke-dasharray="6 5"');
    [50, 150, 250, 350].forEach(function (x, n) {
      var m = n * 50, y = top + len(m) * PX, d = String(r3(K * m));
      s += springV(x, top, len(m), PX) + masses(x, y, n);
      if (n) s += bracket(x + 26, yA, y, BLUE);
      s += T(x, 246, m + ' g', m + ' g') + T(x, 276, d.replace('.', ',') + ' cm', d + ' cm', { fill: BLUE });
    });
    return pic(s + T(200, 332, 'xanh: phần dài thêm', 'blue: the extra length', { fill: BLUE }), 370);
  })();

  /* past the limit: 350 g overstretches it (29.5 cm = 26.5 + 3), taken off it stays 12 cm instead of 9 cm; 1 cm = 7 units */
  var picLimit = (function () {
    var PX = 7, top = 36, yL = top + r3(len(350) + 3) * PX, yR = top + 12 * PX, y9 = top + 9 * PX;
    return pic(beam(30, 384, top) + line(188, 40, 188, 330, '#cbd5e1', 2) +
      springV(100, top, r3(len(350) + 3), PX, { uneven: true, color: RED, coils: 10 }) + rect(56, yL, 88, 40, '#334155', INK, 6) + T(100, yL + 28, '350 g', '350 g', { fill: '#fff' }) +
      T(100, 316, 'quá nặng', 'too heavy', { fill: RED }) +
      springV(252, top, 12, PX, { color: RED }) + line(214, y9, 300, y9, '#94a3b8', 2, ' stroke-dasharray="6 5"') + line(214, yR, 300, yR, RED, 2, ' stroke-dasharray="6 5"') +
      T(308, y9 + 2, '9 cm', '9 cm', { anchor: 'start', fill: MUTED }) + T(308, yR + 12, '12 cm', '12 cm', { anchor: 'start', fill: RED }) +
      T(292, 180, 'bỏ vật ra', 'load taken off') + T(292, 240, 'không về 9 cm', 'stays over 9 cm', { fill: RED }), 352);
  })();

  /* c-dl: the loaded length (18 cm) and the extension (3 cm) only; 1 cm = 8 units */
  var picCase = (function () {
    var PX = 8, top = 40, yE = top + 18 * PX, x = 170;
    return pic(rect(22, 20, 12, 250, '#b45309', null, 3) + rect(12, 262, 230, 14, '#b45309', null, 5) + beam(22, 250, top) +
      springV(x, top, 18, PX, { coils: 11 }) + bracket(130, top, yE, INK) + T(120, 120, '18 cm', '18 cm', { anchor: 'end' }) +
      line(x - 14, yE - 3 * PX, 212, yE - 3 * PX, '#94a3b8', 2, ' stroke-dasharray="5 4"') + bracket(206, yE - 3 * PX, yE, BLUE) + T(242, yE - 10, 'dãn 3 cm', 'stretch 3 cm', { anchor: 'start', fill: BLUE }) +
      '<g class="case"><path d="M' + x + ',' + yE + ' v10" stroke="#334155" stroke-width="3" fill="none"/>' +
      '<path d="M108,204 Q110,194 122,195 L216,193 Q228,193 230,203 Q235,224 231,242 Q229,252 217,251 Q170,256 122,252 Q110,252 108,242 Q104,222 108,204 Z" fill="#0ea5e9" stroke="#075985" stroke-width="3"/>' +
      '<path d="M116,210 Q170,215 223,209" fill="none" stroke="#0c4a6e" stroke-width="7"/><path d="M118,210 Q170,215 221,209" fill="none" stroke="#e2e8f0" stroke-width="3" stroke-dasharray="3 3"/>' +
      '<path d="M128,211 l-3,16 l9,1 l1,-16 Z" fill="#fbbf24" stroke="#92400e" stroke-width="2"/><path d="M126,238 Q170,243 214,237" fill="none" stroke="#bae6fd" stroke-width="2" stroke-dasharray="6 5"/></g>', 290);
  })();

  /* p-read: a rope pulls a crate straight up, 1 segment (32) = 20 N, 4 segments, tail on the lid */
  var picQuiz = pic(scaleBar(30, 38, 32, '20 N', BLUE) + line(12, 230, 388, 230, '#78716c', 3) + box(170, 170, 90, 60) + line(170, 190, 260, 190, BROWN, 2) + line(170, 210, 260, 210, BROWN, 2) +
    line(215, 170, 215, 10, '#a16207', 3) + '<g class="lift" data-unit-px="32">' + force(215, 170, 215, 42, RED) + [1, 2, 3].map(function (k) { return line(206, 170 - 32 * k, 224, 170 - 32 * k, RED, 2.5); }).join('') + dot(215, 170) + '</g>', 246);

  /* apply: homemade spring scale. Empty cup: 10 cm; each 100 g: +3 cm; the apple (180 g): 15,4 cm. 1 cm = 12 units */
  var figApply = (function () {
    var PX = 12, top = 40, l = r3(10 + 0.03 * 180), yEnd = top + l * PX, s = beam(60, 236, top), i;
    s += rect(250, top, 28, 18 * PX, '#fde68a', '#b45309', 3);
    for (i = 0; i <= 18; i++) s += line(250, top + i * PX, 250 + (i % 3 ? 8 : 14), top + i * PX, '#78350f', i % 3 ? 1.5 : 2.5);
    for (i = 0; i <= 18; i += 3) s += T(288, top + i * PX + 8, String(i), String(i), { anchor: 'start', fill: '#78350f' });
    [[10, '0 g'], [13, '100 g'], [16, '200 g']].forEach(function (g) {
      s += line(104, top + g[0] * PX, 140, top + g[0] * PX, GREEN, 3) + T(94, top + g[0] * PX + 8, g[1], g[1], { anchor: 'end', fill: GREEN });
    });
    s += springV(170, top, l, PX, { coils: 10 }) + '<path d="M170,' + yEnd + ' L170,' + (yEnd + 8) + '" stroke="#334155" stroke-width="3"/>' +
      '<circle cx="170" cy="' + (yEnd + 26) + '" r="12" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>' +
      rect(146, yEnd + 10, 48, 34, '#e0f2fe', '#0369a1', 4, ' fill-opacity="0.6"') +
      line(184, yEnd, 250, yEnd, RED, 2, ' stroke-dasharray="6 4"') + T(326, yEnd + 8, '15,4', '15.4', { anchor: 'start', fill: RED }) +
      T(264, 28, 'cm', 'cm', { fill: '#78350f' });
    return pic(s, 286);
  })();

  /* a-apple: empty cup (10 cm), 100 g rice (13 cm), apple (15,4 cm, ? g); 1 cm = 8 units */
  var picAppleReal = (function () {
    var PX = 8, top = 34, y0 = top + 10 * PX, s = beam(24, 376, top) + line(36, y0, 372, y0, '#94a3b8', 2, ' stroke-dasharray="5 5"');
    function cup(x, cm, inside, m, l, lEn, color) {
      var y = top + cm * PX;
      s += '<path d="' + springD(x, top, r3(cm * PX), 7, 8) + '" fill="none" stroke="' + STEEL + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M' + x + ',' + y + ' L' + x + ',' + (y + 8) + '" stroke="#334155" stroke-width="3"/>' + inside(x, y) +
        rect(x - 22, y + 8, 44, 30, '#e0f2fe', '#0369a1', 4, ' fill-opacity="0.55"') + (cm > 10 ? bracket(x + 32, y0, y, color) : '') +
        T(x, 222, m, m, { fill: color }) + T(x, 252, l, lEn, { fill: color });
    }
    cup(80, 10, function () { return ''; }, '0 g', '10 cm', '10 cm', MUTED);
    cup(200, 13, function (x, y) { return rect(x - 18, y + 14, 36, 22, '#fef3c7', '#b45309', 6); }, '100 g', '13 cm', '13 cm', GREEN);
    cup(320, 15.4, function (x, y) { return '<circle cx="' + x + '" cy="' + (y + 23) + '" r="11" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>'; }, '? g', '15,4 cm', '15.4 cm', RED);
    return pic(s, 286);
  })();

  /* summary map: FORCE at the top, a trunk with five picture rows; short labels, type 23 */
  var figMap = (function () {
    var H = [84, 162, 114, 114, 114], y = 90, s = '', last = 0;
    function row(i, inner, lines, stroke) {
      var h = H[i], out = line(22, y + h / 2, 36, y + h / 2, '#94a3b8', 4) + rect(36, y, 354, h, '#fff', stroke, 14) + inner(y + (h - 112) / 2);
      lines.forEach(function (l, k) { out += T(180, y + (h - 52 * lines.length) / 2 + 22 + 52 * k, l[0], l[1], { anchor: 'start' }); });
      last = y + h / 2; y += h + 12; return out;
    }
    s += row(0, function (y) { return line(46, y + 91, 168, y + 91, '#78716c', 3) + hand(48, y + 54, 28, 22) + box(76, y + 41, 50, 50) + force(78, y + 66, 166, y + 66, BLUE) + dot(78, y + 66); },
      [['Đẩy hoặc kéo', 'A push or a pull']], BLUE);
    s += row(1, function (y) { return line(46, y + 90, 96, y + 90, '#94a3b8', 3, ' stroke-dasharray="6 5"') + line(122, y + 78, 166, y + 34, '#94a3b8', 3, ' stroke-dasharray="6 5"') +
      ball(110, y + 90, 12) + force(110, y + 102, 110, y + 34, RED) + dot(110, y + 102); },
      [['Đổi tốc độ', 'Changes speed'], ['Đổi hướng', 'Changes direction'], ['Biến dạng', 'Changes shape']], RED);
    s += row(2, function (y) { return magnet(46, y + 40, 60, 34) + clip(134, y + 48) + force(134, y + 57, 110, y + 57, RED) + dot(134, y + 57); },
      [['Tiếp xúc hoặc', 'Contact or'], ['không tiếp xúc', 'non-contact']], '#b45309');
    s += row(3, function (y) {
      var c = '';
      for (var i = 0; i < 3; i++) c += rect(46 + i * 36, y + 52, 36, 36, '#fff', null, 0, ' stroke="#cbd5e1" stroke-width="1.5"');
      return c + scaled(46, y + 70, 30, 10, 36, RED) + T(100, y + 40, '30 N', '30 N', { fill: RED });
    }, [['Mũi tên lực', 'Force arrow'], ['theo tỉ xích', 'drawn to scale']], MUTED);
    s += row(4, function (y) {
      var sp = beam(46, 168, y + 24);
      [66, 107, 148].forEach(function (x, n) { sp += springV(x, y + 24, len(n * 50), 4, { coils: 5, amp: 6 }) + masses(x, y + 24 + len(n * 50) * 4, n, 20, 5); });
      return sp;
    }, [['Δl tỉ lệ với m', 'Δl scales with m'], ['trong giới hạn', 'within the limit']], GREEN);
    return pic(line(22, 44, 22, last, '#94a3b8', 4) + line(22, 44, 120, 44, '#94a3b8', 4) + rect(120, 10, 160, 66, '#dbeafe', BLUE, 16) + T(200, 38, 'LỰC (N)', 'FORCE (N)', { fill: '#1e3a8a' }) + s, y);
  })();

  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function q(vi, en) { return { vi: vi, en: en }; }

  KL.registerLesson({
    id: 'p6-spring',
    version: 5,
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
        reveal: q('Lò xo dài 16 cm. Cái tăng gấp đôi là **độ dãn**, tức phần lò xo dài thêm ra. Túi 200 g nặng gấp đôi túi 100 g nên phần dài thêm tăng gấp đôi thành 8 cm; cộng với 8 cm ban đầu được 16 cm, không phải 24 cm.',
          'The spring is 16 cm long. What doubles is the **extension**, the extra length. The 200 g bag is twice as heavy as 100 g, so the extra stretch doubles to 8 cm; adding the original 8 cm gives 16 cm, not 24 cm.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Một lò xo minh hoạ: giả sử mỗi quả 50 g làm nó dãn 2,5 cm (lò xo thật có thể khác). Con đoán trước, rồi mới treo quả nặng hoặc vẽ mũi tên.',
          'An example spring: suppose each 50 g mass stretches it 2.5 cm (a real spring may differ). Predict first, then hang a mass or draw an arrow.'),
        widget: 'p6-spring/hang-lab',
        tasks: [
          { id: 'hang', auto: true, text: q('Treo từng quả 50 g. Đoán đúng ngay lần đầu chiều dài lò xo ở hai mức liền nhau, ví dụ 50 g và 100 g.', 'Hang the 50 g masses one by one. Predict the spring\'s length right on the first try at two neighbouring masses, such as 50 g and 100 g.') },
          { id: 'double', auto: true, text: q('Đoán đúng ngay lần đầu ở một mức và ở mức nặng gấp đôi, ví dụ 100 g và 200 g. Độ dãn và chiều dài đổi ra sao?', 'Predict right on the first try at one mass and at double that mass, such as 100 g and 200 g. How do the extension and the length change?') },
          { id: 'limit', auto: true, text: q('Treo tới 350 g và đoán đúng chuyện xảy ra. Rồi đoán đúng chiều dài lúc bỏ hết quả ra: lò xo có co về 9 cm không?', 'Hang up to 350 g and predict rightly what happens. Then predict the length rightly with all masses off: does it go back to 9 cm?') },
          { id: 'scale', auto: true, text: q('Sang "Vẽ mũi tên lực". Giữ nguyên một lực, đoán đúng số ô ngay lần đầu ở hai tỉ xích khác nhau.', 'Go to "Draw a force arrow". Keep the same force and predict the squares right on the first try at two different scales.') }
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
              alt: q('Quả bóng đá đứng yên bị đá, mũi tên lực màu đỏ đặt ở mép bóng. Bên phải quả bóng lăn đi, mũi tên xanh lá chỉ hướng lăn.', 'A football at rest is kicked: a red force arrow with its tail on the edge of the ball. On the right the ball rolls away: a green arrow shows where it goes.'),
              text: q('Đá vào quả bóng đang đứng yên, bóng lăn đi. Lực làm **thay đổi tốc độ**: nhanh lên, chậm lại hoặc dừng.', 'Kick a ball at rest and it rolls away. A force can **change the speed**: faster, slower or stopped.') },
            { svg: picDirection,
              alt: q('Quả bóng đang đi thẳng sang phải, bị một lực đỏ hướng lên, rồi đi chếch lên trên.', 'A ball moving straight to the right gets an upward red force and then moves off upward at a slant.'),
              text: q('Bóng đang đi thẳng, bị một lực đánh chệch. Lực làm **thay đổi hướng chuyển động**.', 'A ball going straight is knocked aside. A force can **change the direction of motion**.') },
            { svg: picShape,
              alt: q('Bên trái, tay nén lò xo ngắn lại. Bên phải, tay ép quả bóng cao su bẹp xuống.', 'Left: a hand squeezes a spring shorter. Right: a hand squashes a rubber ball flat.'),
              text: q('Nén lò xo hay bóp quả bóng thì chúng đổi hình dạng. Lực làm vật **biến dạng**.', 'Squeeze a spring or squash a ball and its shape changes. A force can **deform** an object.') }
          ] },
          { type: 'figure', svg: picContact,
            alt: q('Ở trên, tay chạm vào hộp và đẩy. Ở dưới, nam châm hút kẹp giấy, nét đứt chỉ khoảng hở giữa chúng.', 'Top: a hand touches a box and pushes. Bottom: a magnet pulls a paper clip; a dashed line marks the gap between them.'),
            caption: q('Tay phải chạm vào hộp mới đẩy được, đó là lực tiếp xúc. Nam châm chưa chạm kẹp giấy đã hút nó, đó là lực không tiếp xúc.', 'The hand must touch the box to push it: a contact force. The magnet pulls the clip without touching it: a non-contact force.') },
          { type: 'check', question: { id: 'c-contact', type: 'mcq',
            prompt: q('Lực nào sau đây là lực không tiếp xúc?', 'Which of these is a non-contact force?'),
            options: [
              { text: q('Chân con đá vào quả bóng', 'Your foot kicks a soccer ball'), feedback: q('Chân phải chạm vào bóng mới đá được, nên đây là lực tiếp xúc.', 'Your foot has to touch the ball to kick it, so this is a contact force.') },
              { text: q('Lược vừa chải tóc hút giấy vụn', 'A comb rubbed on hair lifts paper'), correct: true, feedback: q('Mẩu giấy bay lên khi lược còn ở cách nó một khoảng.', 'The paper bits jump up while the comb is still a gap away.') },
              { text: q('Sợi dây kéo căng con diều', 'A string pulls a flying kite'), feedback: q('Sợi dây buộc vào diều, chạm vào diều, nên đây là lực tiếp xúc.', 'The string is tied to the kite and touches it, so this is a contact force.') }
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
          { type: 'callout', kind: 'myth', text: q('**"Mũi tên lực vẽ dài ngắn thế nào cũng được."** Không đúng. Độ dài mũi tên phải theo tỉ xích đã chọn. Cùng một tỉ xích, lực càng lớn thì mũi tên càng dài.',
            '**"A force arrow can be any length."** Not true. Its length must follow the chosen scale. With the same scale, a bigger force gets a longer arrow.') },
          { type: 'check', question: { id: 'c-scale', type: 'mcq',
            figure: { svg: picScaleErr, alt: q('Hình An vẽ: cái hộp trên sàn, mũi tên đỏ ghi 24 N chỉ sang phải, dài 2 đoạn. Tỉ xích 1 cm ứng với 6 N.', 'An\'s drawing: a box on the floor and a red arrow labelled 24 N, pointing right, 2 segments long. The scale is 1 cm for 6 N.') },
            prompt: q('Tỉ xích là 1 cm ứng với 6 N. An vẽ lực 24 N đẩy hộp sang phải như hình. An phải sửa gì?', 'The scale is 1 cm for 6 N. An draws a 24 N push to the right as shown. What must An fix?'),
            options: [
              { text: q('Vẽ mũi tên dài gấp đôi', 'Make the arrow twice as long'), correct: true, feedback: q('Mũi tên của An mới ứng với 12 N, bằng một nửa của 24 N.', 'An\'s arrow stands for only 12 N, half of 24 N.') },
              { text: q('Vẽ mũi tên ngắn đi một nửa', 'Make the arrow half as long'), feedback: q('Mỗi đoạn trong hình ứng với bao nhiêu niutơn? Cộng lại thì thừa hay thiếu so với 24 N?', 'How many newtons does each segment stand for? Is the total too much or too little for 24 N?') },
              { text: q('Quay mũi tên sang bên trái', 'Turn the arrow to the left'), feedback: q('Mũi tên chỉ về phía lực đẩy. Đề nói hộp bị đẩy sang bên nào?', 'The arrow points the way the force pushes. Which way is the box pushed?') }
            ],
            explain: q('Mỗi đoạn 1 cm ứng với 6 N. Lực 24 N cần 4 đoạn, An mới vẽ 2 đoạn.', 'Each 1 cm segment stands for 6 N. A 24 N force needs 4 segments; An drew only 2.') } },
          { type: 'chain', title: q('Lò xo dãn ra thế nào?', 'How does a spring stretch?'), items: [
            { svg: picStretch,
              alt: q('Ba lò xo gắn vào tường. Chưa kéo: ngắn. Kéo: dài ra. Thôi kéo: ngắn lại đúng như lúc đầu.', 'Three springs fixed to a wall. Not pulled: short. Pulled: longer. Let go: back to the first length.'),
              text: q('Kéo đầu lò xo thì nó dãn ra. Thôi kéo, nó tự co lại như cũ. Đó là **biến dạng của lò xo**.', 'Pull the end of a spring and it stretches. Let go and it springs back by itself. That is **deformation of a spring**.') },
            { svg: picDelta,
              alt: q('Lò xo chưa treo dài 9 cm. Treo vật m, nó dài 14 cm. Đoạn xanh 5 cm là độ dãn.', 'The empty spring is 9 cm. With a mass m it is 14 cm. The blue 5 cm segment is the extension.'),
              text: q('Chưa treo gì, lò xo dài **l₀** (chiều dài ban đầu). Treo vật, nó dài **l**. Phần dài thêm là **độ dãn** Δl.', 'With nothing on it, the spring is **l₀** long (original length). With a load it is **l**. The extra length is the **extension** Δl.') },
            { svg: picSprings,
              alt: q('Bốn lò xo giống nhau treo từ 0 đến 3 quả nặng 50 g, thêm mỗi quả thì dãn thêm 2,5 cm.', 'Four identical springs with 0 to 3 masses of 50 g; each extra mass stretches it 2.5 cm more.'),
              text: q('Chưa treo quá nặng (còn trong **giới hạn đàn hồi**) thì vật nặng gấp đôi, gấp ba, độ dãn cũng gấp đôi, gấp ba.', 'While the load is not too big (within the **elastic limit**), double or triple the mass gives double or triple the extension.') },
            { svg: picLimit,
              alt: q('Bên trái, lò xo treo 350 g bị kéo dài quá mức, các vòng giãn không đều. Bên phải, bỏ vật ra mà lò xo vẫn dài 12 cm thay vì 9 cm.', 'Left: with 350 g the spring is overstretched and its coils are uneven. Right: with the load taken off it is still 12 cm, not 9 cm.'),
              text: q('Nhưng treo quá nặng thì lò xo dãn quá mức. Bỏ vật ra, nó không co về như cũ nữa, tức là đã hỏng.', 'But hang far too much and the spring is overstretched. Take the load off and it no longer goes back: it is ruined.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Kết luận: trong giới hạn đàn hồi, **độ dãn của lò xo tỉ lệ với khối lượng vật treo**. Khối lượng đo bằng gam hoặc kilôgam, còn lực đo bằng niutơn.',
            'Conclusion: within the elastic limit, **a spring\'s extension is proportional to the hung mass**. Mass is in grams or kilograms; force is in newtons.') },
          { type: 'callout', kind: 'myth', text: q('**"Độ dãn là chiều dài lò xo khi treo vật."** Sai. Một lò xo ban đầu dài 10 cm, treo vật thì dài 17 cm. Độ dãn là 17 − 10 = 7 cm, không phải 17 cm.',
            '**"The extension is the length of the loaded spring."** Wrong. A spring starts at 10 cm and reaches 17 cm with a load. The extension is 17 − 10 = 7 cm, not 17 cm.') },
          { type: 'callout', kind: 'myth', text: q('**"Buông lò xo đang căng thì không sao."** Sai. Nó bật lại rất mạnh, có thể trúng mắt. Đừng ghé mặt gần, hãy thả từ từ. Khi treo vật nặng, không để chân ở phía dưới.',
            '**"Letting go of a stretched spring is harmless."** Wrong. It snaps back hard and can hit your eye. Keep your face away and release it slowly. Keep your feet out from under hanging weights.') },
          { type: 'check', question: { id: 'c-dl', type: 'mcq',
            figure: { svg: picCase, alt: q('Lò xo treo trên giá, dưới móc một hộp bút vải có khoá kéo. Cả lò xo dài 18 cm; đoạn xanh ở cuối là phần dãn, 3 cm.', 'A spring on a stand with a zipped cloth pencil case hanging from it. The whole spring is 18 cm long; the blue part at the end is the stretch, 3 cm.') },
            prompt: q('Treo hộp bút, lò xo dài 18 cm và độ dãn là 3 cm. Lúc chưa treo gì, lò xo dài bao nhiêu?', 'With a pencil case on it, a spring is 18 cm long and its extension is 3 cm. How long is it with nothing on it?'),
            options: [
              { text: q('15 cm', '15 cm'), correct: true, feedback: q('Bỏ phần dãn thêm đi: 18 − 3 = 15 cm.', 'Take away the extra stretch: 18 − 3 = 15 cm.') },
              { text: q('21 cm', '21 cm'), feedback: q('Chưa treo gì thì lò xo dài hơn hay ngắn hơn lúc có hộp bút?', 'With nothing on it, is the spring longer or shorter than with the case?') },
              { text: q('18 cm', '18 cm'), feedback: q('18 cm đã gồm cả phần dãn do hộp bút.', '18 cm already includes the stretch from the case.') }
            ],
            explain: q('l = l₀ + Δl, nên l₀ = l − Δl.', 'l = l₀ + Δl, so l₀ = l − Δl.') } },
          { type: 'callout', kind: 'real', text: q('Bên trong lực kế và cân lò xo là một lò xo. Lò xo dãn càng nhiều thì kim chỉ số càng lớn. Trên dụng cụ có ghi giới hạn đo (GHĐ) để người dùng chọn đúng cỡ, tránh làm hỏng lò xo.',
            'Inside a force meter or a spring scale there is a spring. The more it stretches, the bigger the reading. The tool is marked with its measuring limit so you can pick the right size and keep the spring safe.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ: LỰC (đơn vị N) ở trên cùng. Năm nhánh: lực là đẩy hoặc kéo; lực làm đổi tốc độ, đổi hướng, biến dạng; lực tiếp xúc hoặc không tiếp xúc; mũi tên lực vẽ theo tỉ xích (30 N dài 3 ô 10 N); trong giới hạn, độ dãn lò xo tỉ lệ với khối lượng vật treo.',
            'Diagram: FORCE (in N) at the top. Five branches: a force is a push or a pull; it changes speed, direction or shape; contact or non-contact; force arrows drawn to scale (30 N is 3 squares of 10 N); within the limit, a spring\'s extension is proportional to the mass hung on it.'),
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
          { svg: picSprings, alt: q('Bốn lò xo treo từ 0 đến 3 quả 50 g dãn đều nhau.', 'Four springs with 0 to 3 masses of 50 g stretch evenly.'),
            text: q('Trong giới hạn đàn hồi, độ dãn tỉ lệ với khối lượng treo.', 'Within the elastic limit, extension is proportional to the hung mass.') },
          { svg: picLimit, alt: q('Treo quá nặng, lò xo hỏng, không co về 9 cm.', 'Overloaded, the spring is ruined and does not return to 9 cm.'),
            text: q('Treo quá nặng, lò xo hỏng, không co về như cũ.', 'Overloaded, a spring is ruined and will not go back.') }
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
              { text: q('Dòng nước đẩy chiếc lá trôi đi', 'Flowing water carrying a leaf along'), bucket: 'touch', feedback: q('Nước chạm vào lá và đẩy nó đi.', 'The water touches the leaf and pushes it along.') }
            ],
            explain: q('Có chạm vào vật chịu lực là lực tiếp xúc. Không chạm mà vẫn đẩy hoặc kéo được là lực không tiếp xúc, như lực của nam châm hay lực hút của Trái Đất.', 'Touching the object: a contact force. Pushing or pulling without touching: a non-contact force, like a magnet\'s force or the Earth\'s pull.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Hoa treo dần các quả nặng giống nhau, chưa quá giới hạn. Lò xo dài 10 cm, rồi 12, 14, 17, 18 cm. Hoa nên đo lại số nào?', 'Hoa adds identical masses one by one, within the limit. The spring is 10 cm long, then 12, 14, 17 and 18 cm. Which number should she measure again?'),
            options: [
              { text: q('17 cm, lúc treo 3 quả', '17 cm, with 3 masses'), correct: true, feedback: q('Mỗi quả làm lò xo dài thêm 2 cm. Riêng số này lệch 1 cm so với các số kia.', 'Each mass adds 2 cm. Only this number is 1 cm off the pattern.') },
              { text: q('10 cm, lúc chưa treo', '10 cm, with no mass'), feedback: q('Lấy 10 cm làm mốc thì hai số tiếp theo tăng có đều không?', 'Starting from 10 cm, do the next two numbers grow evenly?') },
              { text: q('14 cm, lúc treo 2 quả', '14 cm, with 2 masses'), feedback: q('Từ 10 lên 12 rồi lên 14: mỗi bước tăng bao nhiêu?', 'From 10 to 12 to 14: how much does each step add?') },
              { text: q('18 cm, lúc treo 4 quả', '18 cm, with 4 masses'), feedback: q('Bốn quả thì độ dãn phải gấp mấy lần độ dãn của một quả?', 'With four masses, how many times the stretch of one mass should you get?') }
            ],
            explain: q('Độ dãn phải là 0, 2, 4, 6, 8 cm. Với 3 quả, lò xo phải dài khoảng 16 cm.', 'The extensions should be 0, 2, 4, 6, 8 cm. With 3 masses the spring should be about 16 cm long.') },

          { id: 'p-three', type: 'mcq', kind: 'what-if',
            prompt: q('Một lò xo dài 20 cm. Treo 1 quả nặng, nó dài 23 cm. Nếu treo 3 quả nặng giống hệt (vẫn trong giới hạn đàn hồi) thì lò xo dài bao nhiêu?', 'A spring is 20 cm long. With one mass it is 23 cm. With three identical masses (still within the elastic limit), how long is it?'),
            options: [
              { text: q('29 cm', '29 cm'), correct: true, feedback: q('Mỗi quả làm lò xo dãn 3 cm. Ba quả dãn 9 cm, vậy lò xo dài 20 + 9 = 29 cm.', 'Each mass stretches it 3 cm. Three masses give 9 cm, so the spring is 20 + 9 = 29 cm.') },
              { text: q('69 cm', '69 cm'), feedback: q('Con đã nhân cả chiều dài 23 cm với 3. Chỉ độ dãn mới tăng gấp ba, còn 20 cm ban đầu giữ nguyên.', 'You tripled the whole 23 cm. Only the extension triples; the first 20 cm stay the same.') },
              { text: q('9 cm', '9 cm'), feedback: q('9 cm là độ dãn. Câu hỏi hỏi chiều dài, nên phải cộng thêm 20 cm ban đầu.', '9 cm is the extension. The question asks for the length, so add the original 20 cm.') }
            ],
            explain: q('Trong giới hạn đàn hồi, độ dãn tỉ lệ với khối lượng vật treo: 3 quả thì dãn gấp 3. Muốn biết chiều dài, lấy chiều dài ban đầu cộng độ dãn.', 'Within the elastic limit, the extension is proportional to the mass: three masses, three times the stretch. Add it to the original length.') },

          { id: 'p-read', type: 'mcq', kind: 'explain',
            figure: { svg: picQuiz, alt: q('Cái thùng trên sàn, sợi dây buộc ở nắp. Mũi tên đỏ có gốc ở nắp thùng, đầu nhọn ở đầu trên của dây, dài 4 đoạn. Đoạn tỉ xích ghi 20 N.', 'A crate on the floor with a rope tied to its lid. The red arrow has its tail on the lid and its head at the top of the rope, 4 segments long. The scale bar says 20 N.') },
            prompt: q('Dây kéo cái thùng như hình. Câu nào tả đúng lực kéo?', 'A rope pulls a crate as shown. Which description of the pull is right?'),
            options: [
              { text: q('Phương thẳng đứng, chiều từ dưới lên, độ lớn 80 N', 'Vertical line, pointing up, 80 N'), correct: true, feedback: q('Mũi tên thẳng đứng, đầu nhọn ở trên, dài 4 đoạn, mỗi đoạn 20 N.', 'The arrow is vertical, its head is at the top, and it is 4 segments of 20 N long.') },
              { text: q('Phương thẳng đứng, chiều từ trên xuống, độ lớn 80 N', 'Vertical line, pointing down, 80 N'), feedback: q('Chiều của lực là phía đầu nhọn chỉ tới. Đầu nhọn ở đâu?', 'The direction is where the arrowhead points. Where is the head?') },
              { text: q('Phương thẳng đứng, chiều từ dưới lên, độ lớn 4 N', 'Vertical line, pointing up, 4 N'), feedback: q('4 là số đoạn. Mỗi đoạn ứng với bao nhiêu niutơn?', '4 is the number of segments. How many newtons is each one?') },
              { text: q('Phương từ dưới lên, chiều thẳng đứng, độ lớn 80 N', 'Upward line, vertical direction, 80 N'), feedback: q('Đường nằm ngang hay thẳng đứng gọi là gì? Đi về phía nào trên đường ấy gọi là gì?', 'What do we call the horizontal or vertical line? And the way along that line?') }
            ],
            explain: q('Gốc là điểm đặt, đường của mũi tên là phương, đầu nhọn chỉ chiều, số đoạn nhân tỉ xích là độ lớn.', 'The tail is the point of application, the arrow lies along its line, the head shows the direction, and segments × scale give the size.') },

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
            prompt: q('Lực kế có số lớn nhất là 5 N. Móc túi đồ vào, kim xuống tới vạch 5 N thì bị chặn lại. Lực kéo của túi lớn cỡ nào?', 'A force meter goes up to 5 N. With a bag on it, the pointer drops to the 5 N mark and is stopped there. How big is the bag\'s pull?'),
            options: [
              { text: q('Có thể hơn 5 N, chưa biết chắc', 'Maybe over 5 N, not known yet'), correct: true, feedback: q('Kim đã bị chặn nên không cho biết lực còn lớn tới đâu. Phải tháo túi ra và đo bằng lực kế có số lớn hơn.', 'The pointer is blocked, so it cannot show how much bigger the pull is. Take the bag off and use a meter with a larger range.') },
              { text: q('Đúng 5 N, vì kim chỉ vạch 5 N', 'Exactly 5 N, as the pointer says'), feedback: q('Nếu móc thêm một túi nữa, kim có xuống thêm được không?', 'If you add another bag, can the pointer go any lower?') },
              { text: q('Dưới 5 N, vì kim chưa vượt vạch', 'Under 5 N, as it is not past the mark'), feedback: q('Lực dưới 5 N thì kim dừng ở đâu trên thang đo?', 'Where would the pointer stop if the pull were under 5 N?') }
            ],
            explain: q('Kim ở vạch cuối chỉ cho biết lực ít nhất khoảng 5 N. Để lâu, lò xo còn có thể hỏng.', 'A pointer at the last mark only says the pull is at least about 5 N. Left there, the spring may also be ruined.') },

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
        intro: q('Cân treo ở chợ, lực kế phòng thí nghiệm hay chiếc cân tự chế đều dựa trên đặc tính đàn hồi của lò xo khi chưa vượt giới hạn.',
          'Market hanging scales, lab force meters and homemade scales all rely on how a spring stretches within its elastic limit.'),
        figure: { svg: figApply,
          alt: q('Cân tự chế: lò xo treo một cốc nhựa, bên cạnh là thước. Vạch xanh: 0 g ở 10 cm, 100 g ở 13 cm, 200 g ở 16 cm. Có quả táo trong cốc, lò xo dài 15,4 cm.', 'A homemade scale: a spring holding a plastic cup, with a ruler beside it. Green marks: 0 g at 10 cm, 100 g at 13 cm, 200 g at 16 cm. With an apple in the cup the spring is 15.4 cm long.'),
          caption: q('Cốc rỗng: lò xo dài 10 cm. Mỗi 100 g làm nó dãn thêm 3 cm.', 'Empty cup: the spring is 10 cm. Each 100 g stretches it 3 cm more.') },
        questions: [
          { id: 'a-apple', type: 'numeric', kind: 'connect',
            figure: { svg: picAppleReal, alt: q('Ba lò xo giống nhau treo cốc nhựa: cốc rỗng 0 g dài 10 cm, cốc đựng 100 g gạo dài 13 cm, cốc đựng quả táo dài 15,4 cm kèm dấu hỏi gam.', 'Three identical springs holding plastic cups: empty cup 0 g at 10 cm, 100 g rice at 13 cm, and an apple at 15.4 cm with a question mark for grams.') },
            prompt: q('Cân tự chế: cốc rỗng thì lò xo dài 10 cm, bỏ 100 g gạo vào thì dài 13 cm. Thay gạo bằng quả táo, lò xo dài 15,4 cm. Quả táo bao nhiêu gam?', 'On a homemade scale, the spring is 10 cm long with an empty cup and 13 cm with 100 g of rice. Swap the rice for an apple and it is 15.4 cm. How many grams is the apple?'),
            answer: 180, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 154, feedback: q('15,4 là chiều dài lò xo, không phải số gam. Hãy tìm độ dãn trước: 15,4 − 10.', '15.4 is the length of the spring, not grams. Find the extension first: 15.4 − 10.') },
              { value: 5.4, feedback: q('5,4 cm là độ dãn. Mỗi 3 cm ứng với 100 g, vậy 5,4 cm ứng với bao nhiêu gam?', '5.4 cm is the extension. Each 3 cm stands for 100 g, so how many grams do 5.4 cm stand for?') }
            ],
            wrongFeedback: q('Tìm độ dãn khi bỏ táo vào, rồi so với độ dãn 3 cm của 100 g gạo.', 'Find the extension with the apple, then compare it with the 3 cm for 100 g of rice.'),
            explain: q('Độ dãn là 15,4 − 10 = 5,4 cm. Mỗi 3 cm ứng với 100 g, nên 5,4 cm ứng với 5,4 : 3 × 100 = 180 g.', 'The extension is 15.4 − 10 = 5.4 cm. Every 3 cm is 100 g, so 5.4 cm is 5.4 ÷ 3 × 100 = 180 g.') },

          { id: 'a-marks', type: 'mcq', kind: 'real-world',
            prompt: q('Cân tự chế ở hình đầu bước chỉ dãn đều tới 300 g (giả sử). Lan tính rồi kẻ thêm ba vạch. Vạch nào không tin được?', 'The homemade scale in the first picture stretches evenly only up to 300 g (suppose). Lan works out three more marks. Which one cannot be trusted?'),
            options: [
              { text: q('400 g ở 22 cm', '400 g at 22 cm'), correct: true, feedback: q('400 g đã quá 300 g. Từ đó lò xo không còn dãn đều nên không suy ra được.', '400 g is past 300 g. Beyond that the spring no longer stretches evenly, so the mark is a guess.') },
              { text: q('150 g ở 14,5 cm', '150 g at 14.5 cm'), feedback: q('100 g làm lò xo dãn 3 cm. Treo thêm một nửa số ấy thì sao?', '100 g stretches it 3 cm. What if you add half as much again?') },
              { text: q('300 g ở 19 cm', '300 g at 19 cm'), feedback: q('Con so 300 g với giới hạn ghi trong đề, rồi tính độ dãn.', 'Compare 300 g with the limit in the question, then work out the stretch.') }
            ],
            explain: q('Chỉ kẻ vạch bằng cách tính trong khoảng lò xo dãn đều. Ngoài khoảng đó phải thử thật với vật đã biết khối lượng, và không treo quá nặng.', 'Work out marks only where the spring stretches evenly. Beyond that you must test with known masses, and never overload it.') },

          { id: 'a-overload', type: 'mcq', kind: 'what-if',
            prompt: q('Cân treo để trống mà kim chỉ 1,5 kg. Cô bán hàng chỉnh kim về 0 rồi treo túi gạo đúng 2 kg, kim chỉ 2,6 kg. Nên làm gì?', 'An empty hanging scale reads 1.5 kg. The seller sets it to 0, then hangs a bag of exactly 2 kg of rice. It reads 2.6 kg. What should she do?'),
            options: [
              { text: q('Đổi cân khác, vì chỉnh về 0 rồi vẫn sai', 'Change scales: set to 0, it is still wrong'), correct: true, feedback: q('Kim đã về 0 mà vật 2 kg vẫn ra 2,6 kg, vậy cân không đo đúng.', 'The pointer was at 0, yet a 2 kg bag reads 2.6 kg, so the scale does not measure right.') },
              { text: q('Dùng tiếp, vì trước khi cân kim đã chỉ số 0', 'Keep using it: the pointer was at 0 before weighing'), feedback: q('Về 0 mới là bước đầu. Con so 2,6 kg với khối lượng thật của túi gạo.', 'Zero is only the first step. Compare 2.6 kg with the bag\'s real mass.') },
              { text: q('Dùng tiếp, mỗi lần cân đều bớt đi 0,6 kg', 'Keep using it and take off 0.6 kg each time'), feedback: q('Mới thử một túi 2 kg. Với túi 1 kg hay 5 kg, có chắc cân vẫn thừa đúng 0,6 kg không?', 'Only one 2 kg bag was tested. Are you sure it is also 0.6 kg off for 1 kg or 5 kg?') }
            ],
            explain: q('Muốn tin một cái cân: chỉnh về 0, rồi thử với vật đã biết khối lượng. Hai số này chưa cho biết vì sao cân sai.', 'To trust a scale, set it to 0, then test it with a known mass. These two readings do not tell us why it is wrong.') },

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
        mission: q('Làm cân dây chun: treo một cốc giấy bằng sợi dây chun lên móc, dán một cái thước dọc bên cạnh. Lần lượt bỏ 1, 2, 3, 4 đồng xu giống nhau vào cốc. Mỗi lần ghi chiều dài dây chun và tính độ dãn. Độ dãn có tăng đều không? Dây chun dãn kém đều hơn lò xo, nên số có thể lệch một chút. Đừng kéo căng dây chun gần mặt.',
          'Make a rubber-band scale: hang a paper cup from a hook with a rubber band and tape a ruler beside it. Add 1, 2, 3, 4 identical coins one at a time. Each time write down the band\'s length and work out the extension. Does it grow evenly? A rubber band is less even than a spring, so the numbers may be a little off. Never stretch the band near your face.')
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
            back: q('Độ dãn gấp đôi (trong giới hạn đàn hồi). Chiều dài thì không gấp đôi, vì còn chiều dài ban đầu l₀ giữ nguyên.', 'The extension doubles (within the elastic limit). The length does not, because the original length l₀ stays the same.'),
            figure: { svg: figHook, alt: q('Lò xo chưa treo dài 8 cm, treo 100 g dài 12 cm, treo 200 g cần tính chiều dài.', 'Empty spring 8 cm, 100 g at 12 cm, and 200 g to find the new length.') } },
          { id: 'limit', front: q('Vì sao không được treo vật quá nặng vào lực kế hay cân lò xo?', 'Why must you not hang too much on a force meter or spring scale?'),
            back: q('Lò xo sẽ dãn quá mức và không co về như cũ, nên dụng cụ hỏng và đo sai.', 'The spring is overstretched and never goes back, so the tool is ruined and reads wrong.') },
          { id: 'friction-link', front: q('Lên lớp 7, lực kế lò xo giúp con đo được gì khi kéo khối hộp trên sàn?', 'In grade 7, what can a spring force meter tell you when you pull a block across the floor?'),
            back: q('Lực kế cho biết lực kéo lớn bao nhiêu niutơn.', 'It shows how many newtons the pull is.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
