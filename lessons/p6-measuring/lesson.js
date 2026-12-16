/* [Opus] p6-measuring - Đo chiều dài, khối lượng và nhiệt độ / Measuring length, mass and temperature (KHTN 6 Bài 5, 6, 8).
 * Content only; graph data lives in lessons/manifest.js. All text and figures are original (SGK used for scope and terms only).
 * Every ruler, dial and thermometer below is drawn by one helper from its numbers: mark i sits at x0 + (value − origin) × px,
 * dial marks at −135° + 270° × value / max, so the gaps are equal and the stated GHĐ, ĐCNN and readings are what is drawn.
 * Marks carry class="tick" data-v="<value>"; needles and liquid ends carry data-v too, for tests.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, onCircle = KL.svg.onCircle;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#2563eb', NAVY = '#1e3a8a', GREEN = '#15803d', RED = '#dc2626', ORANGE = '#c2410c', PURPLE = '#7c3aed';
  var WOOD = '#fde68a', WOOD_EDGE = '#a16207', SKIN = '#fcd9b6', SKIN_EDGE = '#c2410c', LIQ = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* ---------- picture kit ---------- */
  function pic(inner, h) { return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  function rect(x, y, w, h, fill, stroke, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + (extra || '') + '/>';
  }
  function line(x1, y1, x2, y2, color, w, dash, extra) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 3) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"' + (extra || '') + '/>';
  }
  function arr(x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 13, hw = 7, bx = x2 - L * Math.cos(a), by = y2 - L * Math.sin(a), px = -Math.sin(a) * hw, py = Math.cos(a) * hw;
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) + '" stroke="' + color + '" stroke-width="' + (w || 4) + '" stroke-linecap="round"/>' +
      '<path d="M' + x2 + ',' + y2 + ' L' + (bx + px).toFixed(1) + ',' + (by + py).toFixed(1) + ' L' + (bx - px).toFixed(1) + ',' + (by - py).toFixed(1) + ' Z" fill="' + color + '"/>';
  }
  function num(s, x, y, opts) {   /* a number or symbol that reads the same in both languages */
    opts = opts || {};
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (opts.anchor || 'middle') + '" font-size="' + (opts.size || 18) + '" font-weight="800" fill="' + (opts.fill || INK) + '"' + (opts.halo ? ' stroke="#fff" stroke-width="5" paint-order="stroke"' : '') + '>' + s + '</text>';
  }
  function round(x, k) { var p = Math.pow(10, k == null ? 6 : k); return Math.round(x * p) / p; }
  function multiple(v, m) { return m > 0 && Math.abs(v / m - Math.round(v / m)) < 1e-6; }
  function minus(v) { return v < 0 ? '−' + Math.abs(v) : String(v); }
  function okMark(cx, cy) { return '<path d="M' + (cx - 13) + ',' + cy + ' L' + (cx - 4) + ',' + (cy + 10) + ' L' + (cx + 14) + ',' + (cy - 11) + '" fill="none" stroke="' + GREEN + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function noMark(cx, cy) { return line(cx - 10, cy - 10, cx + 10, cy + 10, RED, 5) + line(cx + 10, cy - 10, cx - 10, cy + 10, RED, 5); }

  /* Ruler. o = { x0 (x of value `origin`), px (px per unit), from, to, step, label (numbers every), mid (half marks every, optional),
   * y (top edge, marks hang down from it), left, right (body), h (body height), ly (label baseline below top), unitX } */
  function ruler(o) {
    var k = 6, n = Math.round((o.to - o.from) / o.step), origin = o.origin == null ? o.from : o.origin, s = '', i;
    s += rect(o.left, o.y, o.right - o.left, o.h || 64, WOOD, WOOD_EDGE, 6);
    for (i = 0; i <= n; i++) {
      var v = round(o.from + i * o.step, k), x = round(o.x0 + (v - origin) * o.px, 2), big = multiple(v, o.label), mid = !big && o.mid && multiple(v, o.mid);
      s += line(x, o.y, x, o.y + (big ? 24 : mid ? 17 : 10), INK, big ? 2 : 1.4, null, ' class="tick" data-v="' + v + '"');
      if (big && !o.noNumbers) s += num(minus(v), x, o.y + (o.ly || 44));
    }
    if (o.unitX) s += num('cm', o.unitX, o.y + (o.ly || 44));
    return s;
  }
  /* Dial of a kitchen scale: marks from 0 (at −135°) to max (at +135°), numbers every `label`, needle at `value`. */
  function dial(cx, cy, r, max, step, label, value, opts) {
    opts = opts || {};
    var n = Math.round(max / step), per = Math.round(label / step), half = per % 2 === 0 ? per / 2 : 0, s = '', nums = '', i;
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 6) + '" fill="#fff" stroke="#475569" stroke-width="2.5"/>';
    for (i = 0; i <= n; i++) {
      var v = i * step, deg = -135 + 270 * i / n, big = i % per === 0, mid = !big && half && i % half === 0;
      var p1 = onCircle(cx, cy, r, deg), p2 = onCircle(cx, cy, r - (big ? 16 : mid ? 11 : 7), deg);
      s += line(p1.x, p1.y, p2.x, p2.y, INK, big ? 2 : 1.3, null, ' class="tick" data-v="' + v + '"');
      if (big && !opts.noNumbers) { var pl = onCircle(cx, cy, r - (opts.lr || 34), deg); nums += num(String(v), pl.x, pl.y + 6, { halo: true }); }
    }
    if (!opts.noUnit) s += num('g', cx, cy + Math.round(r * 0.55), { size: 18, fill: MUTED });
    var a = -135 + 270 * value / max, tip = onCircle(cx, cy, r - 4, a), tail = onCircle(cx, cy, Math.round(r * 0.16), a + 180);
    s += line(tail.x, tail.y, tip.x, tip.y, opts.needle || RED, 3, null, ' class="needle" data-v="' + value + '"');
    s += nums + '<circle cx="' + cx + '" cy="' + cy + '" r="6" fill="' + (opts.needle || RED) + '"/>';
    return s;
  }
  /* Horizontal liquid thermometer. o = { x0 (x of min), px (per °C), min, max, step, label, mid, value, y (tube top), tubeL, tubeR, noNumbers } */
  function thermoH(o) {
    var n = Math.round((o.max - o.min) / o.step), s = '', i, xv = round(o.x0 + (o.value - o.min) * o.px, 2), ty = o.y + 6;
    s += rect(o.tubeL, o.y, o.tubeR - o.tubeL, 12, '#f1f5f9', '#64748b', 6);
    s += rect(o.tubeL, o.y + 3, round(xv - o.tubeL, 2), 6, LIQ, null, 0, ' class="liquid" data-v="' + o.value + '"');
    s += '<circle cx="' + o.tubeL + '" cy="' + ty + '" r="11" fill="' + LIQ + '" stroke="#64748b" stroke-width="2"/>';
    for (i = 0; i <= n; i++) {
      var v = round(o.min + i * o.step, 6), x = round(o.x0 + (v - o.min) * o.px, 2), big = multiple(v, o.label), mid = !big && o.mid && multiple(v, o.mid);
      s += line(x, o.y + 16, x, o.y + 16 + (big ? 20 : mid ? 14 : 8), INK, big ? 2 : 1.2, null, ' class="tick" data-v="' + v + '"');
      if (big && !o.noNumbers) s += num(minus(v), x, o.y + 16 + 38);
    }
    return s;
  }
  /* A bowl seen from the side: water surface at y = top, half-width w; drawn over whatever stands in it. */
  function bowl(cx, top, w, fill) {
    return '<path d="M' + (cx - w) + ',' + top + ' Q' + (cx - w) + ',' + (top + 58) + ' ' + cx + ',' + (top + 58) + ' Q' + (cx + w) + ',' + (top + 58) + ' ' + (cx + w) + ',' + top + ' Z" fill="' + fill + '" fill-opacity="0.85" stroke="#475569" stroke-width="2.5"/>' +
      '<ellipse cx="' + cx + '" cy="' + top + '" rx="' + w + '" ry="7" fill="' + fill + '" stroke="#475569" stroke-width="2"/>';
  }
  function finger(cx, top, bottom, dashed) {
    return '<rect x="' + (cx - 9) + '" y="' + top + '" width="18" height="' + (bottom - top) + '" rx="9" fill="' + (dashed ? 'none' : SKIN) + '" stroke="' + SKIN_EDGE + '" stroke-width="2"' + (dashed ? ' stroke-dasharray="5 4"' : '') + '/>' +
      (dashed ? '' : '<rect x="' + (cx - 5) + '" y="' + (top + 4) + '" width="10" height="9" rx="4" fill="#fde7d4" stroke="' + SKIN_EDGE + '" stroke-width="1"/>');
  }
  function pencil(x1, x2, y) {   /* body from x1, sharpened tip ends exactly at x2 (y = axis) */
    return rect(x1, y - 8, x2 - 20 - x1, 16, '#facc15', '#a16207', 2) + '<path d="M' + (x2 - 20) + ',' + (y - 8) + ' L' + x2 + ',' + y + ' L' + (x2 - 20) + ',' + (y + 8) + ' Z" fill="#fde7c4" stroke="#a16207" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M' + (x2 - 6) + ',' + (y - 2.4) + ' L' + x2 + ',' + y + ' L' + (x2 - 6) + ',' + (y + 2.4) + ' Z" fill="#334155"/>';
  }
  function eye(cx, cy, color) {
    return '<path d="M' + (cx - 20) + ',' + cy + ' Q' + cx + ',' + (cy - 15) + ' ' + (cx + 20) + ',' + cy + ' Q' + cx + ',' + (cy + 15) + ' ' + (cx - 20) + ',' + cy + ' Z" fill="#fff" stroke="' + color + '" stroke-width="2.5"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="6" fill="' + color + '"/>';
  }
  function scaleBody(cx, top, w, h) { return rect(cx - w / 2, top, w, h, '#e2e8f0', '#475569', 20); }
  function pan(cx, y, w) { return rect(cx - w / 2, y, w, 9, '#94a3b8', '#475569', 4) + rect(cx - 7, y + 9, 14, 10, '#475569', null, 0); }
  /* vertical thermometer icon with a scale every 10 between y(min) and y(max) (only used as an icon) */
  function thermoIcon(cx, top, bottom, level) {
    return rect(cx - 6, top, 12, bottom - top, '#f1f5f9', '#64748b', 6) + rect(cx - 3, level, 6, bottom - level, LIQ, null, 0) +
      '<circle cx="' + cx + '" cy="' + (bottom + 8) + '" r="11" fill="' + LIQ + '" stroke="#64748b" stroke-width="2"/>' +
      [0, 1, 2, 3, 4].map(function (i) { var y = top + 10 + i * (bottom - top - 20) / 4; return line(cx + 8, y, cx + 16, y, INK, 1.6); }).join('');
  }

  /* ---------- figures ---------- */

  /* Hook: three bowls (cold with ice, room temperature, warm), left finger in the cold one, right finger in the warm one */
  var figHook = pic(
    finger(70, 92, 172) + finger(330, 92, 172) + finger(188, 92, 172, true) + finger(212, 92, 172, true) +
    bowl(70, 150, 55, '#bfdbfe') + rect(30, 158, 14, 14, '#eff6ff', BLUE, 2) + rect(94, 160, 14, 14, '#eff6ff', BLUE, 2) +
    bowl(200, 150, 55, '#e2e8f0') + bowl(330, 150, 55, '#fed7aa') +
    T(70, 40, 'tay trái', 'left hand', { size: 18, weight: 800, fill: INK }) +
    T(330, 40, 'tay phải', 'right hand', { size: 18, weight: 800, fill: INK }) +
    num('?', 200, 76, { size: 30, fill: PURPLE }) +
    arr(102, 112, 168, 112, MUTED, 4) + arr(298, 112, 232, 112, MUTED, 4) +
    T(70, 234, 'nước lạnh', 'cold water', { size: 18, weight: 800, fill: BLUE }) +
    T(200, 234, 'nước nguội', 'room-temp water', { size: 18, weight: 800, fill: INK }) +
    T(330, 234, 'nước ấm', 'warm water', { size: 18, weight: 800, fill: ORANGE }), 262);

  /* Chain 1a: 1 m bar split into 10 equal parts of 1 dm (30 px each) */
  var figUnits = pic(
    T(200, 30, 'Đơn vị đo độ dài: mét (m)', 'Unit of length: the metre (m)', { size: 18, weight: 800, fill: INK }) +
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return rect(50 + i * 30, 66, 30, 26, i % 2 ? '#fcd34d' : WOOD, null, 0); }).join('') +
    rect(50, 66, 300, 26, 'none', WOOD_EDGE, 0) +
    num('0', 50, 116) + num('1 m', 350, 116) +
    T(200, 116, '10 phần, mỗi phần 1 dm', '10 parts, 1 dm each', { size: 18, weight: 700, fill: MUTED }) +
    num('1 m = 10 dm = 100 cm = 1 000 mm', 200, 168, { size: 18, fill: NAVY }) +
    num('1 km = 1 000 m', 200, 200, { size: 18, fill: NAVY }), 216);

  /* Chain 1b: ruler 0–10 cm with 1 mm marks (32 px per cm, 0 at x = 26); the largest number, 10, is circled */
  var figGHD = pic(
    ruler({ x0: 26, px: 32, from: 0, to: 10, step: 0.1, label: 1, mid: 0.5, y: 40, left: 10, right: 394, unitX: 376 }) +
    '<circle cx="346" cy="78" r="17" fill="none" stroke="' + RED + '" stroke-width="3"/>' +
    arr(340, 100, 290, 134, RED, 4) +
    T(200, 156, 'GHĐ = 10 cm', 'max reading = 10 cm', { size: 22, weight: 800, fill: RED }), 196);

  /* Chain 1c: the piece of ruler from 2 cm to 4 cm, enlarged: 160 px per cm, a mark every 1 mm (16 px); the 10 gaps from 2 to 3 are shaded */
  var figDCNN = pic(
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return rect(41.5 + i * 16, 52, 13, 10, i % 2 ? '#2563eb' : '#60a5fa', null, 2); }).join('') +
    T(120, 32, '10 khoảng', '10 gaps', { size: 18, weight: 800, fill: BLUE }) +
    ruler({ x0: 40, px: 160, from: 2, to: 4, step: 0.1, label: 1, mid: 0.5, y: 64, left: 20, right: 380 }) +
    T(200, 166, 'Từ vạch 2 đến vạch 3 có 10 khoảng', 'From mark 2 to mark 3: 10 gaps', { size: 18, weight: 800, fill: INK }) +
    T(200, 218, 'ĐCNN = 1 cm : 10 = 0,1 cm = 1 mm', 'division = 1 cm ÷ 10 = 0.1 cm = 1 mm', { size: 18, weight: 800, fill: BLUE }), 252);

  /* Check 1: ruler 0–20 cm, numbers every 2 cm, a mark every 0,5 cm (16,5 px per cm) */
  var figCheckRuler = pic(
    ruler({ x0: 26, px: 16.5, from: 0, to: 20, step: 0.5, label: 2, mid: 1, y: 30, left: 10, right: 396, unitX: 380 }), 120);

  /* Chain 2a: desk about 120 cm; 1,6 px per cm: desk 192 px, ruler 30 cm = 48 px (4 times), tape 150 cm = 240 px (once) */
  var figChoose = pic(
    T(200, 28, 'Bàn học dài khoảng 120 cm', 'The desk is about 120 cm long', { size: 18, weight: 800, fill: INK }) +
    rect(20, 62, 192, 18, '#b45309', '#78350f', 3) + num('120 cm', 222, 77, { anchor: 'start', fill: '#78350f' }) +
    T(20, 106, 'Thước GHĐ 30 cm: đặt 4 lần', 'Ruler, max 30 cm: 4 moves', { size: 18, weight: 800, fill: RED, anchor: 'start' }) +
    [0, 1, 2, 3].map(function (i) { return rect(20 + i * 48, 132, 48, 16, i % 2 ? '#fcd34d' : WOOD, WOOD_EDGE, 2); }).join('') +
    noMark(360, 140) +
    T(20, 178, 'Thước dây GHĐ 150 cm: đo 1 lần', 'Tape, max 150 cm: 1 measurement', { size: 18, weight: 800, fill: GREEN, anchor: 'start' }) +
    rect(20, 204, 240, 16, '#bbf7d0', GREEN, 2) + line(212, 200, 212, 226, '#78350f', 2.5, '4 3') +
    okMark(360, 212), 240);

  /* Chain 2b: pencil 7 cm long (210 px); ruler 30 px per cm, 0 at x = 50, the ruler's edge at x = 35 (0,5 cm before 0).
   * Top: pencil from the edge (x 35 to 245) -> its tip is at mark 6,5. Bottom: pencil from 0 (x 50 to 260) -> tip at 7. */
  function zeroPanel(dy, startX, ok) {
    var tip = startX + 210;
    return T(20, dy + 22, ok ? 'Đúng: vạch 0 ngang đầu bút' : 'Sai: đặt đầu bút ở mép thước', ok ? 'Right: mark 0 at the end of the pencil' : 'Wrong: pencil end at the ruler edge',
      { size: 18, weight: 800, fill: ok ? GREEN : RED, anchor: 'start' }) +
      pencil(startX, tip, dy + 58) +
      ruler({ x0: 50, px: 30, from: 0, to: 10, step: 0.5, label: 1, y: dy + 74, left: 35, right: 390, h: 56, ly: 42, unitX: 374 }) +
      line(tip, dy + 46, tip, dy + 100, ok ? GREEN : RED, 2.5, '5 4') +
      (ok ? num('7 cm', 322, dy + 64, { size: 18, fill: GREEN }) : T(322, dy + 52, 'đọc 6,5 cm', 'reads 6.5 cm', { size: 18, weight: 800, fill: RED }));
  }
  var figZero = pic(zeroPanel(0, 35, false) + zeroPanel(134, 50, true), 270);

  /* Chain 2c: eye position. Enlarged ruler 5–8 cm (100 px per cm, 5 at x = 50); the pencil tip P = (200, 110) is at 6,5 cm
   * but sits 40 px above the marks (y = 150; drawn larger than real). Straight eye (200, 30): reads 6,5.
   * Slanted eye (140, 30): the sight line through P has dx/dy = 60/80, so at y = 150 it is at x = 230, i.e. 6,8 cm. */
  var figEye = pic(
    pencil(20, 200, 110) +
    line(200, 44, 200, 150, GREEN, 2.5, '6 5') + line(147.5, 40, 230, 150, RED, 2.5, '6 5') +
    eye(200, 30, GREEN) + eye(140, 30, RED) +
    ruler({ x0: 50, px: 100, from: 5, to: 8, step: 0.1, label: 1, mid: 0.5, y: 150, left: 30, right: 372, h: 58, ly: 44 }) +
    '<circle cx="200" cy="150" r="5" fill="' + GREEN + '"/><circle cx="230" cy="150" r="5" fill="' + RED + '"/>' +
    T(312, 62, 'nhìn xiên: 6,8 cm', 'slanted: 6.8 cm', { size: 18, weight: 800, fill: RED }) +
    T(312, 114, 'nhìn thẳng: 6,5 cm', 'straight: 6.5 cm', { size: 18, weight: 800, fill: GREEN }), 222);

  /* Chain 2d: enlarged ruler 5,9–7,1 cm (250 px per cm, 6 at x = 75). The eraser ends at 6,37 cm (x = 167,5):
   * 7,5 px from mark 6,4 (x = 175) and 17,5 px from mark 6,3 (x = 150), so the nearest mark is 6,4. */
  var figRead = pic(
    rect(20, 62, 147.5, 46, '#f9a8d4', '#be185d', 4) +
    line(167.5, 54, 167.5, 124, MUTED, 2, '5 4') +
    ruler({ x0: 75, origin: 6, px: 250, from: 5.9, to: 7.1, step: 0.1, label: 1, mid: 0.5, y: 112, left: 30, right: 370, h: 64, ly: 46 }) +
    line(175, 112, 175, 134, GREEN, 4) + '<circle cx="175" cy="142" r="5" fill="' + GREEN + '"/>' +
    T(200, 212, 'Đầu vật gần vạch 6,4 hơn vạch 6,3', 'The end is closer to 6.4 than to 6.3', { size: 18, weight: 800, fill: INK }) +
    T(200, 264, 'Ghi: 6,4 cm', 'Write: 6.4 cm', { size: 22, weight: 800, fill: GREEN }), 296);

  /* Chain 3a: dial 0–500 g, a number every 100 g, a mark every 10 g (50 gaps over 270°), needle at 0 */
  var figDial = pic(
    dial(120, 128, 100, 500, 10, 100, 0) +
    T(312, 70, 'GHĐ = 500 g', 'max = 500 g', { size: 19, weight: 800, fill: RED }) +
    T(312, 134, '100 g : 10 khoảng', '100 g ÷ 10 gaps', { size: 18, weight: 800, fill: INK }) +
    T(312, 196, 'ĐCNN = 10 g', 'division = 10 g', { size: 19, weight: 800, fill: BLUE }), 246);

  /* Chain 3b: the same dial twice (r = 72). Empty pan: left needle at 30 g (not set), right needle at 0 after turning the knob */
  function smallScale(cx, value, ok) {
    return pan(cx, 18, 120) + scaleBody(cx, 36, 172, 170) + dial(cx, 118, 72, 500, 10, 100, value, { lr: 30, noUnit: true, needle: ok ? GREEN : RED }) +
      '<circle cx="' + (cx + 68) + '" cy="' + 190 + '" r="8" fill="#475569"/>' + num('g', cx, 176, { size: 18, fill: MUTED });
  }
  var figZeroScale = pic(
    smallScale(100, 30, false) + smallScale(300, 0, true) +
    T(100, 228, 'đĩa trống, kim ở 30 g', 'empty pan: needle at 30 g', { size: 18, weight: 800, fill: RED }) +
    T(300, 228, 'vặn ốc: kim về 0', 'turn the knob: needle at 0', { size: 18, weight: 800, fill: GREEN }), 256);

  /* Chain 3c: three apples on the pan, needle at 340 g = 300 g + 4 marks of 10 g */
  var figReadScale = pic(
    '<circle cx="106" cy="15" r="12" fill="#ef4444" stroke="#991b1b" stroke-width="2"/><circle cx="130" cy="15" r="12" fill="#f87171" stroke="#991b1b" stroke-width="2"/><circle cx="154" cy="15" r="12" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>' +
    pan(130, 27, 150) + scaleBody(130, 46, 220, 218) + dial(130, 152, 96, 500, 10, 100, 340) +
    num('300 g + 4 × 10 g', 320, 92, { size: 18 }) + num('= 340 g', 320, 132, { size: 24, fill: GREEN }) +
    eye(320, 192, GREEN) +
    T(320, 230, 'nhìn vuông góc', 'look square on', { size: 18, weight: 800, fill: GREEN }), 270);

  /* Check 2: the same dial, needle at 260 g = 200 g + 6 marks of 10 g */
  var figCheckDial = pic(scaleBody(200, 12, 232, 212) + dial(200, 116, 92, 500, 10, 100, 260), 236);

  /* Chain 4a: one bowl of room-temperature water, two fingers in it; left feels warm, right feels cold */
  var figHands = pic(
    finger(170, 92, 170) + finger(230, 92, 170) + bowl(200, 140, 90, '#e2e8f0') +
    T(110, 52, 'ngón trái: thấy ấm', 'left: feels warm', { size: 18, weight: 800, fill: ORANGE }) +
    T(290, 52, 'ngón phải: thấy lạnh', 'right: feels cold', { size: 18, weight: 800, fill: BLUE }) +
    T(200, 222, 'cùng một bát nước nguội', 'the same bowl of room-temp water', { size: 18, weight: 800, fill: INK }), 252);

  /* Chain 4b: Celsius scale on a vertical thermometer: 0 °C at y = 220, 100 °C at y = 60 (1,6 px per °C), a mark every 5 °C, numbers every 20 */
  var figCelsius = (function () {
    var s = rect(192, 36, 16, 196, '#f1f5f9', '#64748b', 8) + rect(196, 172, 8, 60, LIQ, null, 0) + '<circle cx="200" cy="246" r="16" fill="' + LIQ + '" stroke="#64748b" stroke-width="2"/>';
    for (var t = 0; t <= 100; t += 5) {
      var y = 220 - t * 1.6, big = t % 20 === 0;
      s += line(208, y, 208 + (t % 10 === 0 ? 12 : 7), y, INK, t % 10 === 0 ? 2 : 1.3, null, ' class="tick" data-v="' + t + '"');
      if (big) s += num(String(t), 226, y + 6, { anchor: 'start' });
    }
    s += num('°C', 226, 34, { anchor: 'start', fill: MUTED });
    s += T(90, 56, 'hơi nước đang sôi', 'boiling water (steam)', { size: 18, weight: 800, fill: RED }) + arr(160, 60, 188, 60, RED, 3);
    s += T(90, 216, 'nước đá đang tan', 'melting ice', { size: 18, weight: 800, fill: BLUE }) + arr(160, 220, 188, 220, BLUE, 3);
    s += num('0 °C', 90, 258, { size: 18, fill: BLUE }) + num('100 °C', 90, 104, { size: 18, fill: RED });
    s += T(326, 140, 'chia 100 phần', '100 equal parts', { size: 18, weight: 800, fill: INK }) +
      T(326, 192, 'mỗi phần 1 °C', 'each part 1 °C', { size: 18, weight: 800, fill: NAVY });
    return pic(s, 272);
  })();

  /* Chain 4c: two flasks of coloured water with thin tubes, standing in cold and in hot water; the column is higher in the hot one */
  function flask(cx, level, waterFill) {
    return bowl(cx, 150, 78, waterFill) +
      rect(cx - 5, 40, 10, 106, '#f8fafc', '#64748b', 2) + rect(cx - 3, level, 6, 150 - level, '#a855f7', null, 0, ' class="column" data-v="' + level + '"') +
      '<circle cx="' + cx + '" cy="172" r="28" fill="#a855f7" stroke="#64748b" stroke-width="2.5"/>';
  }
  var figExpand = pic(
    flask(100, 120, '#bfdbfe') + flask(300, 70, '#fecaca') +
    line(100, 120, 300, 120, MUTED, 2, '5 4') + arr(330, 120, 330, 74, RED, 4) +
    T(100, 234, 'nước lạnh', 'cold water', { size: 18, weight: 800, fill: BLUE }) +
    T(300, 234, 'nước nóng', 'hot water', { size: 18, weight: 800, fill: RED }), 262);

  /* Chain 4d: medical thermometer 35–42 °C, mark every 0,1 °C (42 px per °C), liquid at 37 °C;
   * room (alcohol) thermometer −20–50 °C, mark every 1 °C (4,2 px per °C), liquid at 25 °C */
  var figTypes = pic(
    T(20, 28, 'Nhiệt kế y tế', 'Medical thermometer', { size: 18, weight: 800, fill: INK, anchor: 'start' }) +
    T(386, 28, 'GHĐ 42 °C, ĐCNN 0,1 °C', 'max 42 °C, division 0.1 °C', { size: 18, weight: 800, fill: BLUE, anchor: 'end' }) +
    thermoH({ x0: 70, px: 42, min: 35, max: 42, step: 0.1, label: 1, mid: 0.5, value: 37, y: 58, tubeL: 40, tubeR: 380 }) +
    T(20, 162, 'Nhiệt kế rượu', 'Alcohol thermometer', { size: 18, weight: 800, fill: INK, anchor: 'start' }) +
    T(386, 162, 'GHĐ 50 °C, ĐCNN 1 °C', 'max 50 °C, division 1 °C', { size: 18, weight: 800, fill: BLUE, anchor: 'end' }) +
    thermoH({ x0: 70, px: 4.2, min: -20, max: 50, step: 1, label: 10, mid: 5, value: 25, y: 192, tubeL: 40, tubeR: 380 }), 268);

  /* Practice: piece of a thermometer from 20 to 30 °C, a mark every 2 °C (5 gaps, 28 px per °C), liquid at 26 °C */
  var figDcnnThermo = pic(
    rect(20, 48, 360, 12, '#f1f5f9', '#64748b', 6) + rect(20, 51, 208, 6, LIQ, null, 0, ' class="liquid" data-v="26"') +
    [20, 22, 24, 26, 28, 30].map(function (t) { var x = 60 + (t - 20) * 28, big = t % 10 === 0; return line(x, 64, x, 64 + (big ? 20 : 9), INK, big ? 2 : 1.4, null, ' class="tick" data-v="' + t + '"') + (big ? num(String(t), x, 102) : ''); }).join('') +
    num('°C', 372, 102, { fill: MUTED }) + line(14, 40, 14, 70, MUTED, 2, '3 3') + line(386, 40, 386, 70, MUTED, 2, '3 3'), 124);

  /* Units at a glance: ruler (m), dial scale (kg), thermometer (°C) */
  function units3(top) {
    return rect(20, top + 26, 100, 22, WOOD, WOOD_EDGE, 3) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (i) { return line(25 + i * 9, top + 26, 25 + i * 9, top + 26 + (i % 5 ? 7 : 13), INK, 1.4); }).join('') +
      scaleBody(200, top + 4, 76, 70) + '<circle cx="200" cy="' + (top + 40) + '" r="26" fill="#fff" stroke="#475569" stroke-width="2"/>' +
      line(200, top + 40, 214, top + 24, RED, 3) +
      thermoIcon(330, top - 2, top + 64, top + 30) +
      num('m', 70, top + 108, { size: 26, fill: NAVY }) + num('kg', 200, top + 108, { size: 26, fill: NAVY }) + num('°C', 330, top + 108, { size: 26, fill: NAVY });
  }
  var figUnits3 = pic(units3(24) +
    T(70, 172, 'chiều dài', 'length', { size: 18, weight: 800, fill: INK }) +
    T(200, 172, 'khối lượng', 'mass', { size: 18, weight: 800, fill: INK }) +
    T(330, 172, 'nhiệt độ', 'temperature', { size: 18, weight: 800, fill: INK }), 204);

  /* Summary map */
  var figMap = (function () {
    function cell(x, y, w, h, inner, vi, en, stroke) {
      return rect(x, y, w, h, '#fff', stroke, 16) + inner + (vi ? T(x + w / 2, y + h - 34, vi, en, { size: 18, weight: 800, fill: INK }) : '');
    }
    var s = '<svg viewBox="0 0 400 648" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="648" fill="#f8fafc"/>' +
      '<g stroke="#94a3b8" stroke-width="4" fill="none"><path d="M200,96 L70,116"/><path d="M200,96 L330,116"/><path d="M200,96 L200,452"/></g>';
    /* row 1: the three quantities */
    s += cell(8, 116, 124, 160, rect(20, 140, 100, 22, WOOD, WOOD_EDGE, 3) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (i) { return line(25 + i * 9, 140, 25 + i * 9, 140 + (i % 5 ? 7 : 13), INK, 1.4); }).join('') +
      num('m', 70, 214, { size: 26, fill: NAVY }), 'Chiều dài', 'Length', BLUE);
    s += cell(138, 116, 124, 160, scaleBody(200, 128, 64, 56) + '<circle cx="200" cy="156" r="21" fill="#fff" stroke="#475569" stroke-width="2"/>' + line(200, 156, 210, 142, RED, 3) +
      num('kg', 200, 214, { size: 26, fill: NAVY }), 'Khối lượng', 'Mass', BLUE);
    s += cell(268, 116, 124, 160, thermoIcon(326, 126, 176, 150) + num('°C', 330, 214, { size: 26, fill: NAVY }), 'Nhiệt độ', 'Temperature', BLUE);
    /* row 2: GHĐ and ĐCNN on one ruler 0–5 cm (66 px per cm, mark every 0,5 cm) */
    s += cell(8, 292, 384, 144,
      ruler({ x0: 40, px: 66, from: 0, to: 5, step: 0.5, label: 1, y: 306, left: 22, right: 378, h: 50, ly: 40 }) +
      rect(172, 306, 33, 8, '#60a5fa', null, 0) + '<circle cx="370" cy="340" r="15" fill="none" stroke="' + RED + '" stroke-width="3"/>' +
      T(110, 388, 'GHĐ: số lớn nhất', 'max: largest number', { size: 18, weight: 800, fill: RED }) +
      T(290, 388, 'ĐCNN: một khoảng', 'division: one gap', { size: 18, weight: 800, fill: BLUE }), null, null, PURPLE);
    /* row 3: measure correctly / do not trust your hand */
    s += cell(8, 452, 184, 184,
      pencil(30, 120, 490) + line(30, 482, 30, 514, GREEN, 2, '4 3') + line(120, 470, 120, 512, GREEN, 2.5, '5 4') + eye(120, 466, GREEN) +
      ruler({ x0: 30, px: 18, from: 0, to: 8, step: 0.5, label: 2, y: 512, left: 18, right: 180, h: 46, ly: 38 }),
      'Vạch 0, mắt vuông góc', 'Mark 0, eye square on', GREEN);
    s += cell(208, 452, 184, 184, finger(280, 476, 540) + finger(320, 476, 540) + bowl(300, 520, 64, '#e2e8f0') +
      num('?', 300, 500, { size: 24, fill: PURPLE }), 'Tay dễ cảm nhận sai', 'Hands can be fooled', GREEN);
    s += rect(80, 12, 240, 84, '#dbeafe', BLUE, 18) +
      T(200, 44, 'CÁC PHÉP ĐO', 'MEASURING', { size: 22, weight: 800, fill: NAVY }) +
      num('m · kg · °C', 200, 87, { size: 18, fill: NAVY });
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'p6-measuring',
    version: 4,
    minutes: 35,
    summary: q('Cùng một bát nước mà ngón tay này thấy ấm, ngón kia thấy lạnh! Muốn biết đúng dài, nặng, nóng bao nhiêu, ta phải đo và đọc đúng dụng cụ.',
      'The same bowl of water feels warm to one finger and cold to the other! To know how long, heavy or hot something is, we must measure and read the tool correctly.'),

    terms: [
      { vi: 'giới hạn đo (GHĐ)', en: 'maximum reading (range)', note: q('số lớn nhất ghi trên dụng cụ đo', 'the largest number written on the measuring tool') },
      { vi: 'độ chia nhỏ nhất (ĐCNN)', en: 'smallest division', note: q('khoảng giữa hai vạch chia liên tiếp', 'the gap between two marks next to each other') },
      { vi: 'ước lượng', en: 'estimate' },
      { vi: 'mét (m)', en: 'metre (m)' },
      { vi: 'kilôgam (kg)', en: 'kilogram (kg)' },
      { vi: 'khối lượng', en: 'mass', note: q('số đo lượng chất của vật', 'the measure of the amount of matter in an object') },
      { vi: 'nhiệt độ', en: 'temperature', note: q('số đo độ nóng, lạnh của vật', 'the measure of how hot or cold an object is') },
      { vi: 'độ C (°C), thang Xen-xi-út', en: 'degree Celsius (°C), Celsius scale' },
      { vi: 'nhiệt kế', en: 'thermometer' },
      { vi: 'cân đồng hồ', en: 'dial scale' },
      { vi: 'thước dây, thước cuộn', en: 'tape measure, retractable tape' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn ', verified: '2026-12-16',
        title: { vi: 'Chọn thước theo GHĐ, ĐCNN và 5 bước đo chiều dài', en: 'Picking rulers by range, division, and 5 measuring steps' },
        url: 'https://www.youtube.com/watch?v=iQQWRRlTawc' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Đơn vị mét và cách chọn các loại thước đo chiều dài', en: 'Meter units and choosing rulers to measure length' },
        url: 'https://www.youtube.com/watch?v=COxcG7yWrnQ' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Đơn vị kilôgam và cách dùng cân đo khối lượng vật', en: 'Kilogram units and using scales to measure mass' },
        url: 'https://www.youtube.com/watch?v=rAbPdJDdVRg' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Cách đọc thước (tiếng Anh)', 'How to read a ruler (English)'),
        url: search('how to read a ruler cm mm for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Cách đọc nhiệt kế (tiếng Anh)', 'How to read a thermometer (English)'),
        url: search('how to read a thermometer celsius for kids') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Con chuẩn bị ba bát nước: lạnh, nguội và ấm (chỉ ấm vừa tay). Nhúng ngón tay trái vào bát lạnh, ngón tay phải vào bát ấm. Một phút sau, nhúng cả hai ngón vào bát nước nguội ở giữa.',
          'Get three bowls of water: cold, room temperature and warm (just pleasantly warm). Put your left finger in the cold bowl and your right finger in the warm bowl. After a minute, put both fingers in the room-temperature bowl in the middle.'),
        figure: { svg: figHook,
          alt: q('Ba bát nước: bát trái nước lạnh có đá, bát giữa nước nguội, bát phải nước ấm. Ngón tay trái nhúng bát lạnh, ngón tay phải nhúng bát ấm, rồi cùng chuyển sang bát giữa.',
            'Three bowls: cold water with ice on the left, room-temperature water in the middle, warm water on the right. The left finger is in the cold bowl, the right finger in the warm one; then both move to the middle bowl.') },
        prompt: q('Hai ngón tay sẽ thấy bát nước nguội thế nào?', 'How will the room-temperature water feel to the two fingers?'),
        options: [
          { text: q('Cả hai ngón thấy nước như nhau', 'Both fingers feel the same') },
          { text: q('Ngón trái thấy ấm, ngón phải thấy lạnh', 'The left one feels warm, the right one feels cold') },
          { text: q('Ngón trái thấy lạnh, ngón phải thấy ấm', 'The left one feels cold, the right one feels warm') }
        ],
        answer: 1,
        reveal: q('Ngón trái vừa ở nước lạnh nên thấy nước nguội **ấm**, ngón phải vừa ở nước ấm nên thấy nó **lạnh**. Cùng một bát nước mà hai cảm giác ngược nhau. Vì thế muốn biết đúng nóng hay lạnh, dài hay ngắn, nặng hay nhẹ, ta phải **đo** bằng dụng cụ.',
          'The left finger has just been in cold water, so the room-temperature water feels **warm**; the right finger has just been in warm water, so it feels **cold**. One bowl, two opposite feelings. That is why, to know how hot, how long or how heavy something really is, we **measure** it with a tool.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Giác quan có thể đánh lừa ta, còn dụng cụ đo cho ta một con số. Muốn đọc đúng, con cần biết **GHĐ** (số lớn nhất ghi trên dụng cụ) và **ĐCNN** (một khoảng chia). Con chọn thước, cân hoặc nhiệt kế, nhập ba số rồi bấm Kiểm tra.',
          'Our senses can fool us, but a measuring tool gives a number. To read it correctly, you need the **maximum reading** (the largest number on the tool) and the **smallest division** (one gap). Pick a ruler, a scale or a thermometer, type the three numbers and press Check.'),
        widget: 'p6-measuring/read-tool',
        tasks: [
          { id: 'ruler', auto: true, text: q('Đọc đúng GHĐ, ĐCNN và chiều dài băng giấy trên một cây thước.', 'Read the maximum reading, the smallest division and the strip length on a ruler.') },
          { id: 'scale', auto: true, text: q('Đọc đúng một cân đồng hồ. Kim chỉ vào vạch thứ mấy sau số ghi gần nhất?', 'Read a dial scale correctly. How many marks after the nearest number is the needle?') },
          { id: 'thermo', auto: true, text: q('Đọc đúng một nhiệt kế. Bấm “Dụng cụ khác” để gặp cả nhiệt kế có vạch dưới 0 °C.', 'Read a thermometer correctly. Press "Another tool" to meet one with marks below 0 °C too.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Ở bước 2, mỗi dụng cụ có số ghi khác nhau và vạch chia khác nhau. Muốn đọc đúng, con cần biết dụng cụ đo được tới đâu và mỗi khoảng chia ứng với bao nhiêu.',
            'In step 2 every tool had different numbers and different marks. To read it correctly you need to know how far the tool can measure and how much each gap stands for.') },
          { type: 'chain', title: q('Thước: GHĐ và ĐCNN', 'A ruler: maximum reading and smallest division'), items: [
            { svg: figUnits,
              alt: q('Một thanh dài 1 m chia 10 phần bằng nhau, mỗi phần 1 dm. 1 m = 10 dm = 100 cm = 1 000 mm. 1 km = 1 000 m.', 'A 1 m bar split into 10 equal parts of 1 dm. 1 m = 10 dm = 100 cm = 1 000 mm. 1 km = 1 000 m.'),
              text: q('Đơn vị đo độ dài là **mét (m)**. Ta còn dùng milimét, xentimét, đềximét và kilômét.', 'The unit of length is the **metre (m)**. We also use millimetres, centimetres, decimetres and kilometres.') },
            { svg: figGHD,
              alt: q('Thước có các số từ 0 đến 10, đơn vị cm, mỗi milimét một vạch. Số lớn nhất là 10 được khoanh đỏ: GHĐ = 10 cm.', 'A ruler numbered 0 to 10 in cm with a mark every millimetre. The largest number, 10, is circled: maximum reading = 10 cm.'),
              text: q('**Giới hạn đo (GHĐ)** của thước là độ dài lớn nhất ghi trên thước. Thước này có GHĐ 10 cm.', 'The **maximum reading** of a ruler is the largest length written on it. This ruler goes up to 10 cm.') },
            { svg: figDCNN,
              alt: q('Đoạn thước từ 2 cm đến 4 cm phóng to. Từ vạch 2 đến vạch 3 có 10 khoảng bằng nhau, nên ĐCNN = 1 cm : 10 = 0,1 cm = 1 mm.', 'The piece of ruler from 2 cm to 4 cm, enlarged. From mark 2 to mark 3 there are 10 equal gaps, so the smallest division = 1 cm ÷ 10 = 0.1 cm = 1 mm.'),
              text: q('**Độ chia nhỏ nhất (ĐCNN)** là độ dài giữa hai vạch chia liên tiếp. Lấy khoảng giữa hai số ghi chia cho số khoảng.', 'The **smallest division** is the length between two marks next to each other. Divide the gap between two numbers by the number of small gaps.') }
          ] },
          { type: 'check', question: { id: 'c-ruler', type: 'mcq', figure: { svg: figCheckRuler,
              alt: q('Thước ghi các số 0, 2, 4, …, 20 (cm). Giữa hai số liền nhau có 4 khoảng nhỏ bằng nhau.', 'A ruler marked 0, 2, 4, …, 20 (cm). Between two numbers next to each other there are 4 equal small gaps.') },
            prompt: q('Thước trong hình có GHĐ và ĐCNN là bao nhiêu?', 'What are the maximum reading and the smallest division of this ruler?'),
            options: [
              { text: q('GHĐ 20 cm, ĐCNN 0,5 cm', 'Max 20 cm, division 0.5 cm'), correct: true,
                feedback: q('Đúng. Số lớn nhất là 20. Từ 0 đến 2 có 4 khoảng, nên mỗi khoảng là 2 cm : 4 = 0,5 cm.', 'Right. The largest number is 20. From 0 to 2 there are 4 gaps, so each gap is 2 cm ÷ 4 = 0.5 cm.') },
              { text: q('GHĐ 20 cm, ĐCNN 2 cm', 'Max 20 cm, division 2 cm'),
                feedback: q('2 cm là khoảng giữa hai số ghi. Giữa hai số đó còn 4 khoảng nhỏ, nên ĐCNN là 2 cm : 4 = 0,5 cm.', '2 cm is the gap between two numbers. There are 4 small gaps inside it, so the division is 2 cm ÷ 4 = 0.5 cm.') },
              { text: q('GHĐ 20 cm, ĐCNN 1 cm', 'Max 20 cm, division 1 cm'),
                feedback: q('Không phải thước nào cũng chia 1 cm. Con đếm thử: từ 0 đến 2 có 4 khoảng, mỗi khoảng 0,5 cm.', 'Not every ruler is marked in 1 cm. Count: from 0 to 2 there are 4 gaps, each 0.5 cm.') },
              { text: q('GHĐ 0,5 cm, ĐCNN 20 cm', 'Max 0.5 cm, division 20 cm'),
                feedback: q('Con đảo ngược hai số rồi. GHĐ là số lớn nhất ghi trên thước (20 cm), còn ĐCNN là một khoảng nhỏ (0,5 cm).', 'You swapped them. The maximum reading is the largest number on the ruler (20 cm); the division is one small gap (0.5 cm).') }
            ],
            explain: q('GHĐ là số lớn nhất ghi trên thước. ĐCNN bằng khoảng giữa hai số ghi liền nhau chia cho số khoảng nhỏ giữa chúng.', 'The maximum reading is the largest number on the ruler. The smallest division is the gap between two numbers divided by the number of small gaps between them.') } },
          { type: 'chain', title: q('Đo chiều dài đúng cách', 'Measuring length the right way'), items: [
            { svg: figChoose,
              alt: q('Bàn dài khoảng 120 cm. Thước GHĐ 30 cm phải đặt 4 lần nối nhau (dấu sai). Thước dây GHĐ 150 cm chỉ đo 1 lần (dấu đúng).', 'A desk about 120 cm long. A 30 cm ruler must be laid down 4 times (cross). A 150 cm tape measures it in one go (tick).'),
              text: q('Bước 1: ước lượng chiều dài để chọn thước có GHĐ lớn hơn một chút, đo một lần là xong.', 'Step 1: estimate the length, then pick a tool whose maximum is a bit bigger, so one measurement is enough.') },
            { svg: figZero,
              alt: q('Trên: bút chì đặt từ mép thước, vạch 0 cách mép 0,5 cm, đầu bút chỉ vạch 6,5 cm: sai. Dưới: đầu bút ngang vạch 0, đầu kia ở vạch 7: bút dài 7 cm.', 'Top: the pencil starts at the ruler edge, 0.5 cm before mark 0, and its tip reads 6.5 cm: wrong. Bottom: the pencil starts at mark 0 and its tip is at 7: the pencil is 7 cm long.'),
              text: q('Bước 2: đặt thước dọc theo vật, **vạch số 0** ngang với một đầu của vật, không phải mép thước.', 'Step 2: lay the ruler along the object with **mark 0** level with one end, not the edge of the ruler.') },
            { svg: figEye,
              alt: q('Đoạn thước từ 5 đến 8 cm phóng to. Mắt xanh nhìn thẳng xuống đầu bút đọc 6,5 cm. Mắt đỏ nhìn xiên từ bên trái, tia nhìn qua đầu bút cắt thước ở 6,8 cm.', 'Ruler from 5 to 8 cm, enlarged. The green eye looks straight down at the pencil tip and reads 6.5 cm. The red eye looks slantwise from the left; its line of sight through the tip meets the ruler at 6.8 cm.'),
              text: q('Bước 3: mắt nhìn theo hướng **vuông góc** với cạnh thước ở đầu kia của vật. Nhìn xiên sẽ đọc sai.', 'Step 3: look **square on** to the ruler at the other end of the object. Looking slantwise gives a wrong reading.') },
            { svg: figRead,
              alt: q('Cục tẩy có đầu nằm giữa vạch 6,3 và 6,4 cm, gần vạch 6,4 hơn. Ghi kết quả 6,4 cm.', 'An eraser whose end lies between 6.3 and 6.4 cm, closer to 6.4. Write 6.4 cm.'),
              text: q('Bước 4 và 5: đọc theo vạch chia gần nhất với đầu kia của vật, rồi ghi kết quả theo ĐCNN.', 'Steps 4 and 5: read the mark nearest to the other end of the object, then write the result to the smallest division.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Đặt đầu vật ở mép thước là được.”** Sai. Nhiều thước có vạch 0 cách mép một đoạn, nên đo từ mép sẽ ra số nhỏ hơn thật. Luôn đặt vạch 0 ngang với một đầu của vật.',
            '**"Starting at the edge of the ruler is fine."** Wrong. On many rulers mark 0 is a little way in from the edge, so starting at the edge gives too small a number. Always put mark 0 level with one end.') },
          { type: 'chain', title: q('Đo khối lượng bằng cân đồng hồ', 'Measuring mass with a dial scale'), items: [
            { svg: figDial,
              alt: q('Mặt cân ghi 0, 100, 200, 300, 400, 500 g, giữa hai số có 10 khoảng. GHĐ = 500 g, ĐCNN = 100 g : 10 = 10 g.', 'A dial marked 0, 100, 200, 300, 400, 500 g, with 10 gaps between numbers. Maximum = 500 g, division = 100 g ÷ 10 = 10 g.'),
              text: q('**Khối lượng** là số đo lượng chất của vật, đơn vị **kilôgam (kg)**. Cân này có GHĐ 500 g, ĐCNN 10 g.', '**Mass** is the measure of the amount of matter in an object; its unit is the **kilogram (kg)**. This scale has a maximum of 500 g and a division of 10 g.') },
            { svg: figZeroScale,
              alt: q('Hai cân đĩa trống. Cân trái kim chỉ 30 g vì chưa chỉnh. Cân phải đã vặn ốc, kim chỉ đúng 0.', 'Two scales with empty pans. On the left the needle shows 30 g because it has not been set. On the right the knob has been turned and the needle is on 0.'),
              text: q('Trước khi cân, vặn ốc cho kim chỉ đúng vạch 0. Kim lệch 30 g thì mọi lần cân đều thừa 30 g.', 'Before weighing, turn the knob so the needle is exactly on 0. A needle 30 g off makes every reading 30 g too big.') },
            { svg: figReadScale,
              alt: q('Ba quả táo trên đĩa cân. Kim qua số 300 thêm 4 vạch: 300 g + 4 × 10 g = 340 g. Mắt nhìn vuông góc với mặt cân.', 'Three apples on the pan. The needle is 4 marks past 300: 300 g + 4 × 10 g = 340 g. The eye looks square on to the dial.'),
              text: q('Đặt vật lên đĩa, nhìn vuông góc với mặt cân ở đầu kim. Kim qua số 300 thêm 4 vạch: 340 g.', 'Put the object on the pan and look square on at the needle tip. The needle is 4 marks past 300: 340 g.') }
          ] },
          { type: 'check', question: { id: 'c-dial', type: 'mcq', figure: { svg: figCheckDial,
              alt: q('Mặt cân 0 đến 500 g, mỗi vạch 10 g. Kim nằm sau số 200 sáu vạch.', 'A dial from 0 to 500 g, 10 g per mark. The needle is six marks after 200.') },
            prompt: q('Cân có GHĐ 500 g, ĐCNN 10 g. Kim đang chỉ bao nhiêu?', 'The scale has a maximum of 500 g and a division of 10 g. What does the needle show?'),
            options: [
              { text: q('260 g', '260 g'), correct: true,
                feedback: q('Đúng. Kim qua số 200 thêm 6 vạch, mỗi vạch 10 g: 200 + 60 = 260 g.', 'Right. The needle is 6 marks past 200, 10 g each: 200 + 60 = 260 g.') },
              { text: q('206 g', '206 g'),
                feedback: q('Mỗi vạch là 10 g chứ không phải 1 g. 6 vạch là 60 g, nên kim chỉ 260 g.', 'Each mark is 10 g, not 1 g. 6 marks are 60 g, so the needle shows 260 g.') },
              { text: q('320 g', '320 g'),
                feedback: q('Con tính mỗi vạch 20 g rồi. Từ 200 đến 300 có 10 khoảng, mỗi khoảng 10 g.', 'You counted 20 g per mark. From 200 to 300 there are 10 gaps, 10 g each.') },
              { text: q('300 g', '300 g'),
                feedback: q('Con đọc số ghi gần kim nhất. Kim chưa tới 300, phải đếm vạch từ 200: 260 g.', 'You read the nearest number. The needle has not reached 300; count marks from 200: 260 g.') }
            ],
            explain: q('Đọc cân đồng hồ: lấy số ghi ngay trước đầu kim, cộng số vạch nhân với ĐCNN.', 'Reading a dial: take the number just before the needle and add (number of marks) × division.') } },
          { type: 'chain', title: q('Nhiệt độ và nhiệt kế', 'Temperature and thermometers'), items: [
            { svg: figHands,
              alt: q('Hai ngón tay trong cùng một bát nước nguội. Ngón trái thấy ấm, ngón phải thấy lạnh.', 'Two fingers in the same bowl of room-temperature water. The left feels warm, the right feels cold.'),
              text: q('Cùng một bát nước nguội mà ngón trái thấy ấm, ngón phải thấy lạnh. Cảm giác của tay không cho biết đúng nhiệt độ.', 'The same room-temperature water feels warm to the left finger and cold to the right. Your hand cannot tell the real temperature.') },
            { svg: figCelsius,
              alt: q('Nhiệt kế đứng có thang 0 đến 100 °C. Nước đá đang tan ở mốc 0 °C, hơi nước đang sôi ở mốc 100 °C, khoảng giữa chia 100 phần, mỗi phần 1 °C.', 'An upright thermometer with a 0 to 100 °C scale. Melting ice is at 0 °C, boiling water (steam) at 100 °C; the space between is split into 100 parts of 1 °C.'),
              text: q('**Nhiệt độ** là số đo độ nóng, lạnh của vật. Thang Xen-xi-út: nước đá đang tan 0 °C, hơi nước đang sôi 100 °C.', '**Temperature** measures how hot or cold an object is. On the Celsius scale, melting ice is 0 °C and boiling water is 100 °C.') },
            { svg: figExpand,
              alt: q('Hai bình nước màu có ống nhỏ. Bình đặt trong nước lạnh có cột nước màu thấp. Bình đặt trong nước nóng có cột dâng cao hơn.', 'Two flasks of coloured water with thin tubes. In cold water the column is low; in hot water it rises higher.'),
              text: q('Chất lỏng nóng lên thì nở ra, cột chất lỏng trong ống dâng lên. Nhiệt kế dựa vào sự nở vì nhiệt này.', 'A liquid expands when it warms up, so the column in the tube rises. Thermometers are based on this expansion.') },
            { svg: figTypes,
              alt: q('Nhiệt kế y tế: thang 35 đến 42 °C, mỗi vạch 0,1 °C, đang chỉ 37 °C. Nhiệt kế rượu: thang −20 đến 50 °C, mỗi vạch 1 °C, đang chỉ 25 °C.', 'Medical thermometer: 35 to 42 °C, 0.1 °C per mark, showing 37 °C. Alcohol thermometer: −20 to 50 °C, 1 °C per mark, showing 25 °C.'),
              text: q('Mỗi loại nhiệt kế có GHĐ và ĐCNN riêng. Nhiệt kế y tế đo thân nhiệt, nhiệt kế rượu đo nhiệt độ phòng.', 'Each kind of thermometer has its own maximum and division. A medical one measures body temperature, an alcohol one room temperature.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Nhúng tay vào là biết đúng nước nóng hay lạnh.”** Sai. Cảm giác của tay còn tuỳ tay vừa chạm vào gì trước đó, như thí nghiệm ba bát nước. Muốn biết đúng nhiệt độ, con phải dùng nhiệt kế.',
            '**"Dip your hand in and you know how hot the water is."** Wrong. What your hand feels depends on what it touched just before, as the three bowls show. To know the real temperature, use a thermometer.') },
          { type: 'callout', kind: 'warning', text: q('Thí nghiệm với nước ấm và nhiệt kế, con **làm cùng bố mẹ hoặc thầy cô**. Chỉ dùng nước ấm vừa tay, không tự đun nước. Nhiệt kế thuỷ tinh dễ vỡ: nếu vỡ, đừng chạm vào, báo ngay người lớn.',
            'Do experiments with warm water and thermometers **together with a parent or teacher**. Use only pleasantly warm water and never boil water yourself. Glass thermometers break easily: if one breaks, do not touch it and tell an adult at once.') },
          { type: 'callout', kind: 'tip', text: q('Ở các nước nói tiếng Anh, người ta còn dùng độ Fa-ren-hai (°F). Trên thang này, nước đá đang tan là 32 °F, hơi nước đang sôi là 212 °F. Ở nước ta dùng °C.',
            'In English-speaking countries people also use degrees Fahrenheit (°F). On that scale melting ice is 32 °F and boiling water is 212 °F. In Vietnam we use °C.') },
          { type: 'check', question: { id: 'c-thermo', type: 'mcq',
            prompt: q('Nhiệt kế y tế có GHĐ 42 °C. Có dùng nó để đo nhiệt độ nước đang sôi được không?', 'A medical thermometer has a maximum of 42 °C. Can it measure the temperature of boiling water?'),
            options: [
              { text: q('Không, vì 100 °C vượt quá GHĐ', 'No, 100 °C is above its maximum'), correct: true,
                feedback: q('Đúng. Nước sôi khoảng 100 °C, cao hơn hẳn 42 °C. Đo quá GHĐ thì không đọc được và có thể làm hỏng nhiệt kế.', 'Right. Boiling water is about 100 °C, far above 42 °C. Beyond the maximum you cannot read it, and the thermometer may break.') },
              { text: q('Được, vì ĐCNN 0,1 °C rất chính xác', 'Yes, its 0.1 °C division is very precise'),
                feedback: q('ĐCNN nhỏ giúp đọc kỹ, nhưng thang chỉ tới 42 °C. Nước sôi nóng hơn nhiều nên không đo được.', 'A small division helps you read finely, but the scale stops at 42 °C. Boiling water is much hotter.') },
              { text: q('Được, nếu đọc kết quả thật nhanh', 'Yes, if you read it very quickly'),
                feedback: q('Đọc nhanh hay chậm thì thang vẫn chỉ tới 42 °C. Vật nóng quá GHĐ thì nhiệt kế không đo được.', 'Fast or slow, the scale still stops at 42 °C. A thermometer cannot measure beyond its maximum.') }
            ],
            explain: q('Chọn nhiệt kế có GHĐ lớn hơn nhiệt độ cần đo, giống như chọn thước có GHĐ lớn hơn chiều dài cần đo.', 'Choose a thermometer whose maximum is above the temperature to be measured, just as you choose a ruler longer than the object.') } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ: CÁC PHÉP ĐO ở trên cùng. Ba ô: chiều dài đo bằng thước, đơn vị m; khối lượng đo bằng cân, đơn vị kg; nhiệt độ đo bằng nhiệt kế, đơn vị °C. Ô giữa: một thước với GHĐ là số lớn nhất, ĐCNN là một khoảng. Hai ô dưới: đặt vạch 0 ngang đầu vật, mắt nhìn vuông góc; tay có thể cảm nhận sai.',
            'Diagram: MEASURING at the top. Three boxes: length with a ruler, in m; mass with a scale, in kg; temperature with a thermometer, in °C. Middle box: a ruler where the maximum is the largest number and the division is one gap. Two bottom boxes: mark 0 at one end and eye square on; hands can be fooled.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: figUnits3, alt: q('Thước với đơn vị m, cân với đơn vị kg, nhiệt kế với đơn vị °C.', 'A ruler with m, a scale with kg, a thermometer with °C.'),
            text: q('Đơn vị thường dùng: mét (m), kilôgam (kg), độ C (°C).', 'Common units: metre (m), kilogram (kg), degree Celsius (°C).') },
          { svg: figGHD, alt: q('Thước 0 đến 10 cm, số 10 được khoanh: GHĐ = 10 cm.', 'Ruler 0 to 10 cm, 10 circled: maximum = 10 cm.'),
            text: q('GHĐ là số lớn nhất ghi trên dụng cụ đo.', 'The maximum reading is the largest number on the tool.') },
          { svg: figDCNN, alt: q('Từ 2 đến 3 cm có 10 khoảng: ĐCNN = 1 mm.', 'From 2 to 3 cm there are 10 gaps: division = 1 mm.'),
            text: q('ĐCNN là khoảng giữa hai vạch chia liên tiếp.', 'The smallest division is the gap between two marks next to each other.') },
          { svg: figEye, alt: q('Nhìn thẳng đọc 6,5 cm, nhìn xiên đọc sai 6,8 cm.', 'Looking straight reads 6.5 cm; looking slantwise wrongly reads 6.8 cm.'),
            text: q('Đặt vạch 0 ngang một đầu vật, mắt nhìn vuông góc khi đọc.', 'Put mark 0 at one end and look square on when reading.') },
          { svg: figHands, alt: q('Cùng bát nước nguội, ngón trái thấy ấm, ngón phải thấy lạnh.', 'The same water feels warm to the left finger and cold to the right.'),
            text: q('Cảm giác của tay có thể sai, nên phải dùng nhiệt kế.', 'Your hand can be fooled, so use a thermometer.') }
        ]
      ,
        links: [{"lesson":"m3-measure","note":{"vi":"Ở lớp 3 con đã quen với mm, g, mL. Lớp 6 học chọn dụng cụ có giới hạn đo và độ chia nhỏ nhất phù hợp.","en":"Grade 3 introduced mm, g and mL; Grade 6 adds choosing tools by range and smallest division."}},{"lesson":"p7-methods","note":{"vi":"Đọc đúng số đo và ghi ĐCNN là bước bắt buộc khi làm thí nghiệm ở Vật lí 7.","en":"Reading scales accurately and recording precision are essential in Grade 7 experiments."}}]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-units', type: 'classify', kind: 'explain',
            prompt: q('Đo các độ dài sau, người ta thường dùng đơn vị nào?', 'Which unit is usually used for each length?'),
            buckets: [
              { id: 'mm', label: q('milimét (mm)', 'millimetre (mm)') },
              { id: 'cm', label: q('xentimét (cm)', 'centimetre (cm)') },
              { id: 'm', label: q('mét (m)', 'metre (m)') },
              { id: 'km', label: q('kilômét (km)', 'kilometre (km)') }
            ],
            items: [
              { text: q('Độ dày một đồng xu', 'The thickness of a coin'), bucket: 'mm', feedback: q('Đồng xu chỉ dày vài milimét, dùng cm thì ra số rất nhỏ.', 'A coin is only a few millimetres thick; in cm the number would be tiny.') },
              { text: q('Chiều dài cục tẩy', 'The length of an eraser'), bucket: 'cm', feedback: q('Cục tẩy dài vài xentimét, đo bằng cm là vừa.', 'An eraser is a few centimetres long, so cm fits well.') },
              { text: q('Chiều cao cửa ra vào', 'The height of a door'), bucket: 'm', feedback: q('Cửa cao khoảng 2 m, dùng mét cho gọn.', 'A door is about 2 m high; metres keep the number short.') },
              { text: q('Chiều dài sân trường', 'The length of the schoolyard'), bucket: 'm', feedback: q('Sân trường dài vài chục mét, dùng mét là hợp.', 'A schoolyard is tens of metres long, so metres fit.') },
              { text: q('Quãng đường đi ô tô về quê', 'The road trip to your home town'), bucket: 'km', feedback: q('Đường xa hàng chục, hàng trăm kilômét, dùng km cho gọn.', 'Long roads are tens or hundreds of kilometres; km keeps it short.') }
            ],
            explain: q('Chọn đơn vị sao cho con số gọn, dễ đọc: vật nhỏ dùng mm, cm; vật lớn dùng m; đường xa dùng km.', 'Pick the unit that keeps the number short: small things in mm or cm, big things in m, long roads in km.') },

          { id: 'p-dcnn', type: 'mcq', kind: 'explain', figure: { svg: figDcnnThermo,
              alt: q('Một đoạn nhiệt kế từ 20 °C đến 30 °C, giữa hai số có 5 khoảng bằng nhau.', 'A piece of thermometer from 20 °C to 30 °C, with 5 equal gaps between the numbers.') },
            prompt: q('Giữa vạch 20 °C và 30 °C của nhiệt kế này có 5 khoảng. ĐCNN là bao nhiêu?', 'There are 5 gaps between 20 °C and 30 °C on this thermometer. What is the smallest division?'),
            options: [
              { text: q('2 °C', '2 °C'), correct: true,
                feedback: q('Đúng. 10 °C : 5 = 2 °C, mỗi khoảng nhỏ ứng với 2 °C.', 'Right. 10 °C ÷ 5 = 2 °C, so each small gap is 2 °C.') },
              { text: q('5 °C', '5 °C'),
                feedback: q('5 là số khoảng, không phải độ lớn một khoảng. Lấy 10 °C chia cho 5.', '5 is the number of gaps, not the size of one. Divide 10 °C by 5.') },
              { text: q('10 °C', '10 °C'),
                feedback: q('10 °C là khoảng giữa hai số ghi. Còn phải chia cho 5 khoảng nhỏ.', '10 °C is the gap between two numbers. You still have to divide by the 5 small gaps.') },
              { text: q('1 °C', '1 °C'),
                feedback: q('Không phải nhiệt kế nào cũng chia 1 °C. Ở đây 10 °C chia 5 khoảng, mỗi khoảng 2 °C.', 'Not every thermometer is marked in 1 °C. Here 10 °C is split into 5 gaps of 2 °C.') }
            ],
            explain: q('ĐCNN = (hiệu hai số ghi liền nhau) : (số khoảng giữa chúng).', 'Smallest division = (difference of two numbers next to each other) ÷ (number of gaps between them).') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Lan đặt một đầu bút chì ở mép thước, đầu kia ngang vạch 12 cm, rồi ghi “bút dài 12 cm”. Vạch 0 cách mép thước 0,5 cm. Lan sai ở đâu?',
              'Lan puts one end of a pencil at the edge of the ruler; the other end is at 12 cm, so she writes "12 cm". Mark 0 is 0.5 cm from the edge. What is her mistake?'),
            options: [
              { text: q('Đầu bút không ngang vạch 0', 'The pencil end is not at mark 0'), correct: true,
                feedback: q('Đúng. Bút bắt đầu từ mép, trước vạch 0 một đoạn 0,5 cm, nên bút thật dài 12,5 cm.', 'Right. The pencil starts at the edge, 0.5 cm before mark 0, so it is really 12.5 cm long.') },
              { text: q('Lan phải đọc vạch ở đầu bên trái', 'She should read the mark at the left end'),
                feedback: q('Đầu bên trái nằm ở mép, không có vạch nào để đọc. Lỗi là đầu bút không đặt ngang vạch 0.', 'The left end is at the edge, where there is no mark to read. The mistake is that the end is not at mark 0.') },
              { text: q('Lan không sai, mép thước là vạch 0', 'No mistake, the edge is mark 0'),
                feedback: q('Nhiều thước có vạch 0 cách mép một đoạn, như thước này cách 0,5 cm. Vì vậy đo từ mép sẽ thiếu.', 'On many rulers mark 0 is set in from the edge, here by 0.5 cm. Measuring from the edge comes out short.') }
            ],
            explain: q('Luôn đặt vạch 0 ngang với một đầu của vật. Nếu vạch 0 bị mòn, đặt đầu vật ở một vạch khác rồi lấy hiệu hai số.', 'Always put mark 0 level with one end. If mark 0 is worn away, start at another mark and subtract the two readings.') },

          { id: 'p-eye', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu Minh đọc thước khi mắt nhìn xiên từ bên trái đầu vật thì sao?', 'What happens if Minh reads the ruler looking slantwise from the left of the object\'s end?'),
            options: [
              { text: q('Số đọc lệch khỏi vạch đúng', 'The reading lands on the wrong mark'), correct: true,
                feedback: q('Đúng. Tia nhìn xiên cắt thước ở một vạch khác, như mắt đỏ ở bước 3 đọc 6,8 cm thay vì 6,5 cm.', 'Right. A slanted line of sight meets the ruler at another mark, like the red eye in step 3 reading 6.8 cm instead of 6.5 cm.') },
              { text: q('Vẫn đúng, vì vật không đổi', 'Still right, the object is the same'),
                feedback: q('Vật không đổi nhưng chỗ con nhìn thấy trên thước thì đổi. Nhìn xiên là đọc nhầm sang vạch khác.', 'The object is the same, but the spot you see on the ruler moves. Looking slantwise reads the wrong mark.') },
              { text: q('Vẫn đúng, nếu nhìn thật lâu', 'Still right, if you look for long'),
                feedback: q('Nhìn lâu không sửa được hướng nhìn. Phải đưa mắt tới ngay trên đầu vật, nhìn vuông góc với thước.', 'Looking longer does not fix the angle. Move your eye right above the end and look square on.') }
            ],
            explain: q('Khi đọc thước, cân hay nhiệt kế, mắt luôn nhìn vuông góc với vạch chia ở chỗ cần đọc.', 'When reading a ruler, a scale or a thermometer, always look square on to the marks where you read.') },

          { id: 'p-zero', type: 'numeric', kind: 'compute',
            prompt: q('Cân đồng hồ chưa chỉnh: đĩa trống mà kim đã chỉ 30 g. Đặt túi đậu lên, kim chỉ 380 g. Túi đậu nặng bao nhiêu gam?',
              'A dial scale has not been set: with an empty pan the needle already shows 30 g. With a bag of beans on it, the needle shows 380 g. What is the mass of the beans in grams?'),
            answer: 350, unit: q('g', 'g'),
            commonErrors: [
              { value: 380, feedback: q('380 g còn gồm cả 30 g kim lệch sẵn. Phải trừ đi 30 g.', '380 g includes the 30 g the needle was already off. Take away 30 g.') },
              { value: 410, feedback: q('Con cộng thêm 30 g rồi. Kim đã lệch lên 30 g, nên phải trừ chứ không cộng.', 'You added 30 g. The needle was already 30 g too high, so subtract it.') }
            ],
            wrongFeedback: q('Kim lệch sẵn 30 g khi đĩa trống, nên số chỉ thừa đúng 30 g.', 'The needle was 30 g off with an empty pan, so every reading is 30 g too big.'),
            explain: q('380 − 30 = 350 g. Tốt nhất là vặn ốc cho kim về 0 trước khi cân.', '380 − 30 = 350 g. Better still, turn the knob to put the needle on 0 before weighing.') },

          { id: 'p-steps', type: 'order', kind: 'explain',
            prompt: q('Xếp các bước cân bằng cân đồng hồ theo đúng thứ tự.', 'Put the steps for weighing with a dial scale in order.'),
            items: [
              { text: q('Ước lượng khối lượng để chọn cân phù hợp', 'Estimate the mass to choose a suitable scale') },
              { text: q('Vặn ốc cho kim chỉ đúng vạch 0', 'Turn the knob so the needle is on 0') },
              { text: q('Đặt vật lên đĩa cân', 'Put the object on the pan') },
              { text: q('Mắt nhìn vuông góc với mặt cân ở đầu kim', 'Look square on to the dial at the needle tip') },
              { text: q('Đọc và ghi kết quả', 'Read and write down the result') }
            ],
            wrongFeedback: q('Phải ước lượng để chọn cân trước, rồi chỉnh kim về 0 khi đĩa còn trống. Có vật trên đĩa rồi mới nhìn và đọc.', 'First estimate to choose the scale, then set the needle to 0 while the pan is empty. Only with the object on the pan do you look and read.'),
            explain: q('Ước lượng → chỉnh kim về 0 → đặt vật → nhìn vuông góc → đọc và ghi.', 'Estimate → set to 0 → put the object on → look square on → read and write.') },

          { id: 'p-hand', type: 'mcq', kind: 'explain',
            prompt: q('Trong thí nghiệm ba bát nước, vì sao ngón trái thấy bát nước nguội là ấm?', 'In the three-bowl experiment, why does the left finger feel the room-temperature water as warm?'),
            options: [
              { text: q('Vì ngón trái vừa ở trong nước lạnh', 'It has just been in cold water'), correct: true,
                feedback: q('Đúng. Tay so với cái nó vừa chạm. Vừa ở nước lạnh ra thì nước nguội thấy ấm hơn.', 'Right. A hand compares with what it touched just before. After cold water, room-temperature water feels warmer.') },
              { text: q('Vì nước nguội bên trái ấm hơn bên phải', 'The left side of the bowl is warmer'),
                feedback: q('Cả bát nước nguội có cùng nhiệt độ. Nhiệt kế đặt ở hai bên sẽ chỉ cùng một số.', 'The whole bowl is at one temperature. A thermometer on either side shows the same number.') },
              { text: q('Vì tay trái nhạy hơn tay phải', 'The left hand is more sensitive'),
                feedback: q('Đổi tay làm lại thì kết quả đổi theo: tay nào vừa ở nước lạnh thì thấy ấm. Không phải do tay trái.', 'Swap hands and the result swaps too: whichever hand was in cold water feels warm. It is not about the left hand.') }
            ],
            explain: q('Cảm giác nóng lạnh của tay còn tuỳ tay vừa chạm vào gì, nên không dùng để đo nhiệt độ được.', 'How hot or cold something feels depends on what your hand touched before, so a hand cannot measure temperature.') },

          { id: 'p-short-ruler', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu dùng thước kẻ GHĐ 30 cm để đo chiều dài phòng học khoảng 8 m thì sao?', 'What if you use a 30 cm ruler to measure a classroom about 8 m long?'),
            options: [
              { text: q('Phải đặt thước nhiều lần, dễ sai', 'Many moves, easy to go wrong'), correct: true,
                feedback: q('Đúng. 8 m = 800 cm, phải đặt thước khoảng 27 lần, mỗi lần nối lại có thể lệch. Nên chọn thước cuộn có GHĐ lớn hơn 8 m.', 'Right. 8 m = 800 cm, so about 27 moves, and each join can slip. Choose a tape longer than 8 m.') },
              { text: q('Không sao, thước ngắn đo chính xác hơn', 'Fine, a short ruler is more precise'),
                feedback: q('Thước ngắn không làm phép đo chính xác hơn. Đặt nhiều lần nối nhau thì sai số còn cộng dồn.', 'A short ruler is not more precise here. Many joins add up their small errors.') },
              { text: q('Không đo được, vì 8 m lớn hơn GHĐ', 'Impossible, 8 m is above the maximum'),
                feedback: q('Vẫn đo được bằng cách đặt nhiều lần, nhưng mất công và dễ sai. Chọn thước có GHĐ lớn hơn thì đo một lần là xong.', 'You can still do it in many moves, but it is slow and error-prone. A longer tape does it in one go.') }
            ],
            explain: q('Nên chọn dụng cụ đo có GHĐ lớn hơn giá trị cần đo một chút để chỉ đo một lần.', 'Choose a tool whose maximum is a bit bigger than what you measure, so you measure only once.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Ở nhà, ở chợ hay ở trạm y tế, người ta luôn phải chọn dụng cụ đo cho hợp. Con dùng GHĐ, ĐCNN và cách ước lượng để trả lời nhé.',
          'At home, at the market or at the clinic, people always have to pick the right measuring tool. Use the maximum reading, the smallest division and estimating to answer.'),
        questions: [
          { id: 'a-egg', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 446\" role=\"img\" aria-label=\"Sơ đồ nối đơn vị gam lớp 3 với chọn giới hạn đo và ĐCNN của cân lớp 6\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Lớp 3: Ước lượng gam</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Gr 3: Estimating grams</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">Quả trứng ≈ 60 g</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">An egg ≈ 60 g</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">Vật nhẹ, cần cân nhạy</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"185\" font-size=\"18\">Light object needs fine scale</text></g><path d=\"M200,209 L200,237 M193,228 L200,237 L207,228\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"243\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"22\">Lớp 6: Chọn dụng cụ đo</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"300\" font-size=\"18\">Gr 6: Choosing a scale</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"24\">GHĐ &gt; 60 g, ĐCNN nhỏ</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"359\" font-size=\"19\">Max reading &gt; 60 g, small step</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"391\" font-size=\"22\">Tránh cân tạ quá lớn, khó đọc</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"414\" font-size=\"18\">Pick suitable range &amp; precision</text></g></svg>", alt: {"vi":"Quả trứng nặng khoảng 60 g nên cần chọn cân có giới hạn đo vừa đủ và độ chia nhỏ nhất nhỏ.","en":"An egg weighs around 60 g, so choose a scale with a suitable range and small division."} },
            prompt: q('Con muốn cân một quả trứng (khoảng 60 g). Nên dùng cân nào?', 'You want to weigh an egg (about 60 g). Which scale should you use?'),
            options: [
              { text: q('Cân nhà bếp: GHĐ 1 kg, ĐCNN 5 g', 'Kitchen scale: max 1 kg, division 5 g'), correct: true,
                feedback: q('Đúng. GHĐ 1 kg đủ lớn, ĐCNN 5 g đủ nhỏ để thấy được khối lượng quả trứng.', 'Right. 1 kg is enough, and a 5 g division is small enough to show the egg\'s mass.') },
              { text: q('Cân sức khoẻ: GHĐ 120 kg, ĐCNN 0,5 kg', 'Bathroom scale: max 120 kg, division 0.5 kg'),
                feedback: q('ĐCNN 0,5 kg = 500 g, lớn hơn cả quả trứng. Kim gần như không nhúc nhích.', 'A 0.5 kg division is 500 g, more than the whole egg. The needle would hardly move.') },
              { text: q('Cân ô tô: GHĐ 30 tấn, ĐCNN 10 kg', 'Truck scale: max 30 t, division 10 kg'),
                feedback: q('GHĐ lớn quá mà ĐCNN 10 kg thì quả trứng không làm cân thay đổi chút nào.', 'Far too big: with a 10 kg division the egg would not change the reading at all.') }
            ],
            explain: q('Chọn cân có GHĐ lớn hơn vật một chút và ĐCNN đủ nhỏ so với khối lượng cần đo.', 'Pick a scale whose maximum is a bit above the object and whose division is small compared with the mass.') },

          { id: 'a-fever', type: 'mcq', kind: 'real-world',
            prompt: q('Em con bị sốt. Nhà có nhiệt kế y tế (GHĐ 42 °C, ĐCNN 0,1 °C) và nhiệt kế treo tường (GHĐ 50 °C, ĐCNN 1 °C). Bố mẹ nên dùng cái nào?',
              'Your little sibling has a fever. At home there is a medical thermometer (max 42 °C, division 0.1 °C) and a wall thermometer (max 50 °C, division 1 °C). Which should your parents use?'),
            options: [
              { text: q('Nhiệt kế y tế, vì ĐCNN 0,1 °C', 'The medical one: 0.1 °C division'), correct: true,
                feedback: q('Đúng. Thân nhiệt 37 °C hay 37,8 °C chỉ khác nhau chưa tới 1 °C, cần ĐCNN 0,1 °C mới thấy rõ.', 'Right. 37 °C and 37.8 °C differ by less than 1 °C; you need a 0.1 °C division to see it.') },
              { text: q('Nhiệt kế treo tường, vì GHĐ lớn hơn', 'The wall one: it has a bigger maximum'),
                feedback: q('GHĐ 42 °C đã đủ cho thân nhiệt. Nhiệt kế treo tường chia 1 °C, khó thấy sốt nhẹ.', '42 °C is already enough for body temperature. The wall one is marked in 1 °C, too coarse for a mild fever.') },
              { text: q('Cái nào cũng được, cùng là nhiệt kế', 'Either, they are both thermometers'),
                feedback: q('Mỗi loại nhiệt kế làm cho một việc. Đo thân nhiệt cần thang 35 đến 42 °C, chia tới 0,1 °C.', 'Each thermometer has its job. Body temperature needs a 35 to 42 °C scale marked in 0.1 °C.') }
            ],
            explain: q('Chọn nhiệt kế theo việc cần đo: GHĐ đủ lớn, ĐCNN đủ nhỏ.', 'Choose the thermometer for the job: a big enough maximum and a small enough division.') },

          { id: 'a-door', type: 'mcq', kind: 'predict',
            prompt: q('Không cần thước, con ước lượng chiều cao cửa ra vào lớp học khoảng bao nhiêu?', 'Without a ruler, estimate the height of the classroom door.'),
            options: [
              { text: q('Khoảng 2 m', 'About 2 m'), correct: true,
                feedback: q('Đúng. Cửa cao hơn người lớn một chút, khoảng 2 m. Ước lượng trước giúp chọn thước có GHĐ phù hợp.', 'Right. A door is a bit taller than an adult, about 2 m. Estimating first helps you pick a tool with a suitable maximum.') },
              { text: q('Khoảng 20 cm', 'About 20 cm'),
                feedback: q('20 cm chỉ dài cỡ một gang tay người lớn. Cửa phải cao hơn cả người lớn.', '20 cm is about one adult hand span. A door must be taller than an adult.') },
              { text: q('Khoảng 20 m', 'About 20 m'),
                feedback: q('20 m cao cỡ một ngôi nhà sáu, bảy tầng. Cửa lớp chỉ cao hơn người lớn một chút.', '20 m is as tall as a six- or seven-storey house. A classroom door is just a bit taller than an adult.') }
            ],
            explain: q('Ước lượng bằng cách so với thứ quen thuộc, như chiều cao của con hay của người lớn.', 'Estimate by comparing with something familiar, such as your own height or an adult\'s.') },

          { id: 'a-tape', type: 'mcq', kind: 'real-world',
            prompt: q('Mẹ cần đo vòng đầu của con để mua mũ. Nên dùng loại thước nào?', 'Mum needs to measure around your head to buy a hat. Which tool should she use?'),
            options: [
              { text: q('Thước dây', 'A tape measure'), correct: true,
                feedback: q('Đúng. Thước dây mềm nên uốn được quanh đầu.', 'Right. A tape measure is soft, so it bends around your head.') },
              { text: q('Thước kẻ thẳng', 'A straight ruler'),
                feedback: q('Thước kẻ cứng và thẳng, không uốn quanh đầu được.', 'A ruler is stiff and straight; it cannot go around a head.') },
              { text: q('Thước kẹp', 'Calipers'),
                feedback: q('Thước kẹp dùng đo đường kính vật nhỏ như ống nhựa, không quấn quanh đầu được.', 'Calipers measure the diameter of small things like a plastic pipe; they cannot wrap around a head.') }
            ],
            explain: q('Chọn dụng cụ đo phù hợp với hình dạng của vật: vật cong thì dùng thước dây.', 'Match the tool to the shape of the object: for curved things use a tape measure.') }
        ],
        mission: q('Con chọn một đồ vật trong nhà, như bàn học hay cửa sổ. **Ước lượng** chiều dài trước, rồi đo bằng thước dây hay thước cuộn: vạch 0 ngang một đầu, mắt nhìn vuông góc. Ước lượng của con lệch bao nhiêu? Nếu muốn đo thân nhiệt, con làm cùng bố mẹ bằng nhiệt kế điện tử.',
          'Pick something at home, such as your desk or a window. **Estimate** its length first, then measure it with a tape: mark 0 at one end, eye square on. How far off was your estimate? If you want to take your temperature, do it with a parent using an electronic thermometer.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'ghd', front: q('GHĐ của một dụng cụ đo là gì? Cho ví dụ.', 'What is the maximum reading of a measuring tool? Give an example.'),
            back: q('Là số lớn nhất ghi trên dụng cụ. Thước có số lớn nhất là 30 cm thì GHĐ là 30 cm.', 'The largest number written on the tool. A ruler whose largest number is 30 cm has a maximum reading of 30 cm.') },
          { id: 'dcnn', front: q('Làm thế nào tìm ĐCNN của một thước?', 'How do you find the smallest division of a ruler?'),
            back: q('Lấy khoảng giữa hai số ghi liền nhau chia cho số khoảng nhỏ giữa chúng. Ví dụ 1 cm chia 10 khoảng thì ĐCNN là 1 mm.', 'Divide the gap between two numbers next to each other by the number of small gaps between them. For example 1 cm in 10 gaps gives 1 mm.'),
            figure: { svg: figDCNN, alt: q('Từ 2 đến 3 cm có 10 khoảng: ĐCNN = 1 mm.', 'From 2 to 3 cm there are 10 gaps: division = 1 mm.') } },
          { id: 'edge', front: q('Vì sao không được đo từ mép thước?', 'Why should you not measure from the edge of the ruler?'),
            back: q('Vì nhiều thước có vạch 0 cách mép một đoạn. Phải đặt vạch 0 ngang với một đầu của vật.', 'On many rulers mark 0 is set in from the edge. Put mark 0 level with one end of the object.') },
          { id: 'eye', front: q('Khi đọc thước, cân hay nhiệt kế, mắt đặt thế nào? Vì sao?', 'Where should your eye be when reading a ruler, scale or thermometer? Why?'),
            back: q('Nhìn vuông góc với vạch chia ở chỗ cần đọc. Nhìn xiên thì tia nhìn cắt sang vạch khác, đọc sai.', 'Square on to the marks where you read. A slanted line of sight meets another mark, so the reading is wrong.') },
          { id: 'zero-scale', front: q('Trước khi cân bằng cân đồng hồ, cần làm gì?', 'What must you do before weighing with a dial scale?'),
            back: q('Vặn ốc điều chỉnh cho kim chỉ đúng vạch 0. Kim lệch sẵn bao nhiêu thì kết quả sai bấy nhiêu.', 'Turn the knob so the needle is exactly on 0. However far off the needle is, the result is off by the same amount.') },
          { id: 'hands', front: q('Câu “nhúng tay vào nước là biết đúng nhiệt độ” đúng hay sai?', 'True or false: "dip your hand in and you know the water\'s temperature"?'),
            back: q('Sai. Cùng bát nước nguội, ngón vừa ở nước lạnh thấy ấm, ngón vừa ở nước ấm thấy lạnh. Phải dùng nhiệt kế.', 'False. In the same water, a finger from cold water feels warm and one from warm water feels cold. Use a thermometer.') },
          { id: 'celsius', front: q('Thang nhiệt độ Xen-xi-út lấy hai mốc nào?', 'Which two fixed points does the Celsius scale use?'),
            back: q('Nước đá đang tan là 0 °C, hơi nước đang sôi là 100 °C. Khoảng giữa chia 100 phần, mỗi phần 1 °C.', 'Melting ice is 0 °C and boiling water is 100 °C. The space between is split into 100 parts of 1 °C.') },
          { id: 'units', front: q('Đơn vị đo độ dài, khối lượng và nhiệt độ thường dùng ở nước ta là gì?', 'What are the usual units of length, mass and temperature in Vietnam?'),
            back: q('Mét (m), kilôgam (kg) và độ C (°C).', 'The metre (m), the kilogram (kg) and the degree Celsius (°C).') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("p6-measuring", [
 {
  "q": "c-thermo",
  "img": "thermometer-and-boiling-pot",
  "h": 225,
  "alt": {
   "vi": "Một chiếc nhiệt kế y tế thuỷ tinh thon nhỏ nằm trên bàn gỗ, bên cạnh là nồi inox đựng nước đang sôi bốc hơi.",
   "en": "A slim clear glass clinical thermometer lying on a wooden table next to a steaming stainless steel pot of boiling water."
  }
 },
 {
  "q": "p-hand",
  "img": "three-water-bowls",
  "h": 225,
  "alt": {
   "vi": "Ba bát sứ trắng giống nhau đựng nước đặt thành một hàng trên bàn gỗ: bát trái có đá viên, bát giữa nước thường và bát phải bốc hơi ấm.",
   "en": "Three identical white ceramic bowls of water in a row on a wooden table, with ice cubes in the left bowl and gentle steam rising from the right bowl."
  }
 },
 {
  "q": "a-door",
  "img": "classroom-wooden-door",
  "h": 225,
  "alt": {
   "vi": "Một cánh cửa gỗ màu nâu đóng kín của lớp học nằm trên bức tường hành lang sáng trong một trường THCS Việt Nam.",
   "en": "A closed brown wooden classroom door set into a pale cream hallway wall inside a bright Vietnamese middle school."
  }
 },
 {
  "q": "a-tape",
  "img": "mother-child-sunhat",
  "h": 225,
  "alt": {
   "vi": "Một người mẹ Việt Nam mỉm cười cầm chiếc mũ rộng vành đan cói đưa lại gần con trong phòng khách sáng sủa.",
   "en": "A smiling Vietnamese mother holding a round woven straw sun hat near her smiling child in a bright living room."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
