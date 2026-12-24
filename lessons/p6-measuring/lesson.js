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

  /* ---------- picture kit ----------
   * Every label is 23 units (its English line 18) in a 400-wide picture. */
  var BIG = 23;
  function pic(inner, h) { return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  function lab(x, y, vi, en, fill, anchor) { return T(x, y, vi, en, { size: BIG, weight: 800, fill: fill || INK, anchor: anchor || 'middle' }); }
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
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (opts.anchor || 'middle') + '" font-size="' + (opts.size || BIG) + '" font-weight="800" fill="' + (opts.fill || INK) + '">' + s + '</text>';
  }
  function round(x, k) { var p = Math.pow(10, k == null ? 6 : k); return Math.round(x * p) / p; }
  function multiple(v, m) { return m > 0 && Math.abs(v / m - Math.round(v / m)) < 1e-6; }
  function minus(v) { return (v < 0 ? '−' : '') + String(Math.abs(v)).replace(/\B(?=(\d{3})+$)/g, ' '); }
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
      if (big) s += num(minus(v), x, o.y + (o.ly || 47));
    }
    if (o.unitX) s += num('cm', o.unitX, o.y + (o.unitY || o.ly || 47));
    return s;
  }
  /* Centre of a number written outside a dial of radius r, on the ray of its mark: as near as possible, but clear of the rim. */
  function outside(cx, cy, r, deg, s) {
    var hw = s.length * 0.62 * BIG / 2, hh = 0.47 * BIG, a = deg * Math.PI / 180, d, x, y;
    for (d = r; ; d++) {
      x = Math.sin(a) * d; y = -Math.cos(a) * d;
      if (Math.hypot(Math.max(0, Math.abs(x) - hw), Math.max(0, Math.abs(y) - hh)) >= r + 10) return { x: round(cx + x, 2), y: round(cy + y, 2) };
    }
  }
  /* Dial of a kitchen scale: marks from 0 (at −135°) to max (at +135°), numbers every `label` written outside the ring so the
   * needle never covers one, needle at `value`. */
  function dial(cx, cy, r, max, step, label, value, opts) {
    opts = opts || {};
    var n = Math.round(max / step), per = Math.round(label / step), half = per % 2 === 0 ? per / 2 : 0, s = '', i;
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 3) + '" fill="#fff" stroke="#475569" stroke-width="2.5" class="face"/>';
    for (i = 0; i <= n; i++) {
      var v = i * step, deg = -135 + 270 * i / n, big = i % per === 0, mid = !big && half && i % half === 0;
      var p1 = onCircle(cx, cy, r, deg), p2 = onCircle(cx, cy, r - (big ? 16 : mid ? 11 : 7), deg);
      s += line(p1.x, p1.y, p2.x, p2.y, INK, big ? 2 : 1.3, null, ' class="tick" data-v="' + v + '"');
      if (big && v !== opts.skip) { var t = minus(v), pl = outside(cx, cy, r, deg, t); s += num(t, pl.x, round(pl.y + 0.27 * BIG, 2)); }
    }
    s += num('g', cx, round(cy + r * 0.72), { fill: MUTED });
    var a = -135 + 270 * value / max, tip = onCircle(cx, cy, r - 4, a), tail = onCircle(cx, cy, Math.round(r * 0.16), a + 180);
    s += line(tail.x, tail.y, tip.x, tip.y, opts.needle || RED, 3, null, ' class="needle" data-v="' + value + '"');
    return s + '<circle cx="' + cx + '" cy="' + cy + '" r="6" fill="' + (opts.needle || RED) + '"/>';
  }
  /* Horizontal liquid thermometer. o = { x0 (x of min), px (per °C), min, max, step, label, mid, value, y (tube top), tubeL, tubeR } */
  function thermoH(o) {
    var n = Math.round((o.max - o.min) / o.step), s = '', i, xv = round(o.x0 + (o.value - o.min) * o.px, 2), ty = o.y + 6;
    s += rect(o.tubeL, o.y, o.tubeR - o.tubeL, 12, '#f1f5f9', '#64748b', 6);
    s += rect(o.tubeL, o.y + 3, round(xv - o.tubeL, 2), 6, LIQ, null, 0, ' class="liquid" data-v="' + o.value + '"');
    s += '<circle cx="' + o.tubeL + '" cy="' + ty + '" r="11" fill="' + LIQ + '" stroke="#64748b" stroke-width="2"/>';
    for (i = 0; i <= n; i++) {
      var v = round(o.min + i * o.step, 6), x = round(o.x0 + (v - o.min) * o.px, 2), big = multiple(v, o.label), mid = !big && o.mid && multiple(v, o.mid);
      s += line(x, o.y + 16, x, o.y + 16 + (big ? 20 : mid ? 14 : 8), INK, big ? 2 : 1.2, null, ' class="tick" data-v="' + v + '"');
      if (big) s += num(minus(v), x, o.y + 16 + 42);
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
  function scaleBody(cx, top, w, h) { return rect(cx - w / 2, top, w, h, '#f1f5f9', '#475569', 20); }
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
    lab(70, 40, 'tay trái', 'left hand') + lab(330, 40, 'tay phải', 'right hand') +
    num('?', 200, 76, { size: 30, fill: PURPLE }) +
    arr(102, 112, 168, 112, MUTED, 4) + arr(298, 112, 232, 112, MUTED, 4) +
    lab(70, 236, 'lạnh', 'cold', BLUE) + lab(200, 236, 'nguội', 'room temp') + lab(330, 236, 'ấm', 'warm', ORANGE), 274);

  /* Chain 1a: 1 m bar split into 10 equal parts of 1 dm (30 px each) */
  var figUnits = pic(
    lab(200, 32, 'Đơn vị đo độ dài: mét (m)', 'Unit of length: the metre (m)') +
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return rect(50 + i * 30, 74, 30, 26, i % 2 ? '#fcd34d' : WOOD, null, 0); }).join('') +
    rect(50, 74, 300, 26, 'none', WOOD_EDGE, 0) +
    num('0', 50, 126) + num('1 m', 350, 126) +
    lab(200, 158, '10 phần, mỗi phần 1 dm', '10 parts, 1 dm each', MUTED) +
    num('1 m = 10 dm = 100 cm = 1 000 mm', 200, 222, { fill: NAVY }) +
    num('1 km = 1 000 m', 200, 258, { fill: NAVY }), 276);

  /* Chain 1b: ruler 0–10 cm with 1 mm marks (31 px per cm, 0 at x = 26); the largest number, 10, is circled */
  var figGHD = pic(
    ruler({ x0: 26, px: 31, from: 0, to: 10, step: 0.1, label: 1, mid: 0.5, y: 32, left: 10, right: 396, unitX: 373, h: 72 }) +
    '<circle cx="336" cy="73" r="17" fill="none" stroke="' + RED + '" stroke-width="3"/>' +
    arr(330, 96, 280, 134, RED, 4) +
    lab(200, 160, 'GHĐ = 10 cm', 'max reading = 10 cm', RED), 202);

  /* Chain 1c: the piece of ruler from 2 cm to 4 cm, enlarged: 160 px per cm, a mark every 1 mm (16 px); the 10 gaps from 2 to 3 are shaded */
  var figDCNN = pic(
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return rect(41.5 + i * 16, 66, 13, 10, i % 2 ? '#2563eb' : '#60a5fa', null, 2); }).join('') +
    lab(120, 30, '10 khoảng', '10 gaps', BLUE) +
    ruler({ x0: 40, px: 160, from: 2, to: 4, step: 0.1, label: 1, mid: 0.5, y: 80, left: 20, right: 380 }) +
    lab(200, 178, 'Từ 2 đến 3 cm có 10 khoảng', 'From 2 to 3 cm: 10 gaps') +
    lab(200, 236, 'ĐCNN = 1 cm : 10 = 1 mm', 'division = 1 cm ÷ 10 = 1 mm', BLUE), 276);

  /* Check 1: ruler 0–20 cm, numbers every 2 cm, a mark every 0,5 cm (17,8 px per cm); the unit stands under the numbers, which need the whole width */
  var figCheckRuler = pic(
    ruler({ x0: 20, px: 17.8, from: 0, to: 20, step: 0.5, label: 2, mid: 1, y: 20, left: 4, right: 398, h: 90, unitX: 200, unitY: 77 }), 130);

  /* Chain 2a: desk about 120 cm; 1,6 px per cm: desk 192 px, ruler 30 cm = 48 px (4 times), tape 150 cm = 240 px (once) */
  var figChoose = pic(
    lab(200, 30, 'Bàn học dài khoảng 120 cm', 'The desk is about 120 cm long') +
    rect(20, 70, 192, 18, '#b45309', '#78350f', 3) + num('120 cm', 224, 87, { anchor: 'start', fill: '#78350f' }) +
    lab(20, 122, 'Thước GHĐ 30 cm: đặt 4 lần', 'Ruler, max 30 cm: 4 moves', RED, 'start') +
    [0, 1, 2, 3].map(function (i) { return rect(20 + i * 48, 158, 48, 16, i % 2 ? '#fcd34d' : WOOD, WOOD_EDGE, 2); }).join('') +
    noMark(360, 166) +
    lab(20, 208, 'Thước dây 150 cm: đo 1 lần', 'Tape, max 150 cm: 1 measurement', GREEN, 'start') +
    rect(20, 246, 240, 16, '#bbf7d0', GREEN, 2) + line(212, 242, 212, 268, '#78350f', 2.5, '4 3') +
    okMark(360, 254), 280);

  /* Chain 2b: pencil 7 cm long (203 px); ruler 29 px per cm, 0 at x = 50, the ruler's edge at x = 35,5 (0,5 cm before 0).
   * Top: pencil from the edge (x 35,5 to 238,5) -> its tip is at mark 6,5. Bottom: pencil from 0 (x 50 to 253) -> tip at 7. */
  function zeroPanel(dy, startX, ok) {
    var tip = startX + 203;
    return lab(14, dy + 28, ok ? 'Đúng: vạch 0 ngang đầu bút' : 'Sai: đặt đầu bút ở mép thước', ok ? 'Right: mark 0 at the pencil end' : 'Wrong: pencil end at the ruler edge', ok ? GREEN : RED, 'start') +
      pencil(startX, tip, dy + 86) +
      ruler({ x0: 50, px: 29, from: 0, to: 10, step: 0.5, label: 1, y: dy + 108, left: 35.5, right: 398, h: 58, unitX: 376 }) +
      line(tip, dy + 70, tip, dy + 134, ok ? GREEN : RED, 2.5, '5 4') +
      (ok ? num('7 cm', 328, dy + 92, { fill: GREEN }) : lab(328, dy + 76, 'đọc 6,5 cm', 'reads 6.5 cm', RED));
  }
  var figZero = pic(zeroPanel(0, 35.5, false) + zeroPanel(182, 50, true), 360);

  /* Chain 2c: eye position. Enlarged ruler 5–8 cm (100 px per cm, 5 at x = 50); the pencil tip P = (200, 110) is at 6,5 cm
   * but sits 40 px above the marks (y = 150; drawn larger than real). Straight eye (200, 30): reads 6,5.
   * Slanted eye (140, 30): the sight line through P has dx/dy = 60/80, so at y = 150 it is at x = 230, i.e. 6,8 cm. */
  var figEye = pic(
    pencil(20, 200, 110) +
    line(200, 44, 200, 150, GREEN, 2.5, '6 5') + line(147.5, 40, 230, 150, RED, 2.5, '6 5') +
    eye(200, 30, GREEN) + eye(140, 30, RED) +
    ruler({ x0: 50, px: 100, from: 5, to: 8, step: 0.1, label: 1, mid: 0.5, y: 150, left: 30, right: 372, h: 60 }) +
    '<circle cx="200" cy="150" r="5" fill="' + GREEN + '"/><circle cx="230" cy="150" r="5" fill="' + RED + '"/>' +
    lab(200, 240, 'nhìn thẳng: 6,5 cm', 'straight: 6.5 cm', GREEN) +
    lab(200, 294, 'nhìn xiên: 6,8 cm', 'slanted: 6.8 cm', RED), 332);

  /* Chain 2d: enlarged ruler 5,9–7,1 cm (250 px per cm, 6 at x = 75). The eraser ends at 6,37 cm (x = 167,5):
   * 7,5 px from mark 6,4 (x = 175) and 17,5 px from mark 6,3 (x = 150), so the nearest mark is 6,4. */
  var figRead = pic(
    rect(20, 32, 147.5, 46, '#f9a8d4', '#be185d', 4) +
    line(167.5, 24, 167.5, 94, MUTED, 2, '5 4') +
    ruler({ x0: 75, origin: 6, px: 250, from: 5.9, to: 7.1, step: 0.1, label: 1, mid: 0.5, y: 82, left: 30, right: 370, h: 64 }) +
    line(175, 82, 175, 104, GREEN, 4) + '<circle cx="175" cy="112" r="5" fill="' + GREEN + '"/>' +
    lab(200, 180, 'Gần vạch 6,4 hơn vạch 6,3', 'Closer to 6.4 than to 6.3') +
    lab(200, 236, 'Ghi: 6,4 cm', 'Write: 6.4 cm', GREEN), 274);

  /* Chain 3a: dial 0–1 000 g, a number every 200 g, a mark every 20 g (50 gaps over 270°), needle at 0. The check below uses another scale. */
  var figDial = pic(
    dial(200, 132, 88, 1000, 20, 200, 0) +
    lab(200, 266, 'GHĐ = 1 000 g', 'max = 1 000 g', RED) +
    lab(200, 322, 'ĐCNN = 200 g : 10 = 20 g', 'division = 200 g ÷ 10 = 20 g', BLUE), 360);

  /* Chain 3b: the same dial twice (r = 35; no room for the number 1 000). Empty pan: left needle at 40 g (not set), right needle at 0 after turning the knob */
  function smallScale(cx, value, ok) {
    return pan(cx, 12, 120) + scaleBody(cx, 30, 192, 172) + dial(cx, 112, 35, 1000, 20, 200, value, { skip: 1000, needle: ok ? GREEN : RED }) +
      '<circle cx="' + cx + '" cy="186" r="9" fill="#475569"/>' + line(cx - 5, 186, cx + 5, 186, '#fff', 2.5);
  }
  var figZeroScale = pic(
    smallScale(100, 40, false) + smallScale(300, 0, true) +
    lab(100, 232, 'đĩa trống: 40 g', 'empty pan: 40 g', RED) +
    lab(300, 232, 'vặn ốc: về 0', 'turn the knob: 0', GREEN), 270);

  /* Chain 3c: three apples on the pan, needle at 480 g = 400 g + 4 marks of 20 g */
  var figReadScale = pic(
    '<circle cx="176" cy="19" r="12" fill="#ef4444" stroke="#991b1b" stroke-width="2"/><circle cx="200" cy="19" r="12" fill="#f87171" stroke="#991b1b" stroke-width="2"/><circle cx="224" cy="19" r="12" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>' +
    pan(200, 31, 150) + scaleBody(200, 50, 312, 228) + dial(200, 176, 88, 1000, 20, 200, 480) +
    num('400 g + 4 × 20 g = 480 g', 200, 312, { fill: GREEN }) +
    eye(90, 350, GREEN) + lab(122, 350, 'nhìn vuông góc', 'look square on', GREEN, 'start'), 388);

  /* Check 2: another scale, 0–500 g with a mark every 10 g; needle at 260 g = 200 g + 6 marks of 10 g */
  var figCheckDial = pic(scaleBody(200, 12, 304, 230) + dial(200, 138, 88, 500, 10, 100, 260), 254);

  /* Chain 4a: one bowl of room-temperature water, two fingers in it; left feels warm, right feels cold */
  var figHands = pic(
    finger(170, 92, 170) + finger(230, 92, 170) + bowl(200, 140, 90, '#e2e8f0') +
    lab(100, 42, 'ngón trái: ấm', 'left: warm', ORANGE) + lab(300, 42, 'ngón phải: lạnh', 'right: cold', BLUE) +
    lab(200, 228, 'cùng một bát nước nguội', 'the same room-temp water'), 266);

  /* Chain 4b: Celsius scale on a vertical thermometer: 0 °C at y = 220, 100 °C at y = 60 (1,6 px per °C), a mark every 5 °C, numbers every 20 */
  var figCelsius = (function () {
    var s = rect(252, 36, 16, 196, '#f1f5f9', '#64748b', 8) + rect(256, 172, 8, 60, LIQ, null, 0) + '<circle cx="260" cy="246" r="16" fill="' + LIQ + '" stroke="#64748b" stroke-width="2"/>';
    for (var t = 0; t <= 100; t += 5) {
      var y = 220 - t * 1.6, big = t % 20 === 0;
      s += line(268, y, 268 + (t % 10 === 0 ? 12 : 7), y, INK, t % 10 === 0 ? 2 : 1.3, null, ' class="tick" data-v="' + t + '"');
      if (big) s += num(String(t), 288, round(y + 6.2, 2), { anchor: 'start' });
    }
    s += num('°C', 288, 32, { anchor: 'start', fill: MUTED });
    s += lab(110, 68, 'nước đang sôi', 'boiling water', RED) + arr(204, 60, 246, 60, RED, 4);
    s += num('100 °C', 110, 120, { fill: RED });
    s += num('0 °C', 110, 184, { fill: BLUE }) + lab(108, 228, 'nước đá đang tan', 'melting ice', BLUE) + arr(216, 220, 246, 220, BLUE, 4);
    s += lab(200, 296, 'chia 100 phần, mỗi phần 1 °C', '100 equal parts, 1 °C each', NAVY);
    return pic(s, 334);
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
    lab(100, 238, 'nước lạnh', 'cold water', BLUE) + lab(300, 238, 'nước nóng', 'hot water', RED), 276);

  /* Chain 4d: medical thermometer 35–42 °C, mark every 0,1 °C (42 px per °C), liquid at 37 °C;
   * room (alcohol) thermometer −10–50 °C, mark every 1 °C (4,9 px per °C), liquid at 25 °C */
  var figTypes = pic(
    lab(20, 32, 'Nhiệt kế y tế', 'Medical thermometer', INK, 'start') +
    lab(20, 88, 'GHĐ 42 °C, ĐCNN 0,1 °C', 'max 42 °C, division 0.1 °C', BLUE, 'start') +
    thermoH({ x0: 70, px: 42, min: 35, max: 42, step: 0.1, label: 1, mid: 0.5, value: 37, y: 128, tubeL: 40, tubeR: 380 }) +
    line(20, 204, 380, 204, '#cbd5e1', 2) +
    lab(20, 236, 'Nhiệt kế rượu', 'Alcohol thermometer', INK, 'start') +
    lab(20, 292, 'GHĐ 50 °C, ĐCNN 1 °C', 'max 50 °C, division 1 °C', BLUE, 'start') +
    thermoH({ x0: 70, px: 4.9, min: -10, max: 50, step: 1, label: 10, mid: 5, value: 25, y: 332, tubeL: 40, tubeR: 380 }), 406);

  /* Practice: piece of a thermometer from 20 to 30 °C, a mark every 2 °C (5 gaps, 28 px per °C), liquid at 26 °C */
  var figDcnnThermo = pic(
    rect(20, 38, 360, 12, '#f1f5f9', '#64748b', 6) + rect(20, 41, 208, 6, LIQ, null, 0, ' class="liquid" data-v="26"') +
    [20, 22, 24, 26, 28, 30].map(function (t) { var x = 60 + (t - 20) * 28, big = t % 10 === 0; return line(x, 54, x, 54 + (big ? 20 : 9), INK, big ? 2 : 1.4, null, ' class="tick" data-v="' + t + '"') + (big ? num(String(t), x, 97) : ''); }).join('') +
    num('°C', 378, 97, { fill: MUTED }) + line(14, 30, 14, 60, MUTED, 2, '3 3') + line(386, 30, 386, 60, MUTED, 2, '3 3'), 114);

  /* Practice p-hand: a steel and a wooden spoon, each beside the same thermometer; the two columns are equally high (top at y = 74) */
  function smallThermo(x) {
    return rect(x - 8, 20, 16, 96, '#fff', '#475569', 8) + rect(x - 4, 74, 8, 42, LIQ, null, 0, ' class="column" data-v="22"') +
      '<circle cx="' + x + '" cy="122" r="13" fill="' + LIQ + '" stroke="#475569" stroke-width="3"/>' + [34, 54, 74, 94].map(function (y) { return line(x + 12, y, x + 20, y, '#475569', 2); }).join('');
  }
  function spoon(x, fill, edge) {
    return '<ellipse cx="' + x + '" cy="46" rx="20" ry="28" fill="' + fill + '" stroke="' + edge + '" stroke-width="3"/>' + rect(x - 5, 74, 10, 70, fill, edge, 4);
  }
  var haiThia = pic(spoon(60, '#cbd5e1', '#475569') + smallThermo(122) + num('22 °C', 196, 158, { fill: RED, anchor: 'end' }) +
    spoon(256, '#d6a46b', '#92400e') + smallThermo(312) + num('22 °C', 390, 158, { fill: RED, anchor: 'end' }) +
    lab(98, 190, 'thìa inox', 'steel spoon', '#475569') + lab(298, 190, 'thìa gỗ', 'wooden spoon', '#92400e'), 228);

  /* Practice p-eye: ruler piece 4–8 (70 px per cm, 4 at x = 60), pencil tip (222, 110), eye (330, 38). The sight line stops at the tip:
   * the child extends it (it would meet the ruler edge y = 136 at x = 183, left of the tip). */
  var matPhai = pic(pencil(30, 222, 110) + ruler({ x0: 60, px: 70, from: 4, to: 8, step: 1, label: 1, y: 136, left: 20, right: 380, h: 60 }) +
    eye(330, 38, RED) + line(318, 46, 228, 106, RED, 3, '8 7') + lab(140, 40, 'nhìn từ bên phải', 'from the right', RED), 212);

  /* Apply a-egg: an egg and three different scales, nothing written about their range or division */
  function threeScales(x, w, fill) { return rect(x - w / 2, 98, w, 12, '#94a3b8', '#475569', 4) + rect(x - w / 2 + 8, 112, w - 16, 34, fill, '#475569', 8) + rect(x - 15, 119, 30, 20, '#fff', '#475569', 4); }
  var trungCan = pic('<ellipse cx="120" cy="48" rx="24" ry="31" fill="#fde7c7" stroke="#b45309" stroke-width="3"/>' + lab(250, 46, 'khoảng 60 g', 'about 60 g', ORANGE) +
    threeScales(70, 96, '#dbeafe') + threeScales(200, 120, '#dcfce7') + threeScales(330, 76, '#fef3c7') + lab(200, 184, 'Đặt lên cân nào?', 'Which scale?', PURPLE), 222);

  /* Units at a glance: ruler (m), dial scale (kg), thermometer (°C) */
  function rulerIcon(x, y) {
    return rect(x, y, 100, 22, WOOD, WOOD_EDGE, 3) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (i) { return line(x + 5 + i * 9, y, x + 5 + i * 9, y + (i % 5 ? 7 : 13), INK, 1.4); }).join('');
  }
  function scaleIcon(cx, top) {
    return scaleBody(cx, top, 64, 56) + '<circle cx="' + cx + '" cy="' + (top + 28) + '" r="21" fill="#fff" stroke="#475569" stroke-width="2"/>' + line(cx, top + 28, cx + 10, top + 14, RED, 3);
  }
  var figUnits3 = pic(rulerIcon(20, 44) + scaleIcon(200, 26) + thermoIcon(330, 16, 72, 44) +
    num('m', 70, 126, { size: 26, fill: NAVY }) + num('kg', 200, 126, { size: 26, fill: NAVY }) + num('°C', 330, 126, { size: 26, fill: NAVY }) +
    lab(70, 164, 'chiều dài', 'length') + lab(200, 164, 'khối lượng', 'mass') + lab(330, 164, 'nhiệt độ', 'temperature'), 202);

  /* Summary map: one column, so every label keeps its full size */
  var figMap = (function () {
    function cell(y, h, stroke) { return rect(10, y, 380, h, '#fff', stroke, 16); }
    function row(y, icon, vi, en, unit) { return cell(y, 70, BLUE) + icon + lab(212, y + 30, vi, en) + num(unit, 344, y + 45, { size: 26, fill: NAVY }); }
    var s = '<svg viewBox="0 0 400 800" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="800" fill="#f8fafc"/>' + line(200, 60, 200, 700, '#94a3b8', 4) +
      rect(60, 10, 280, 70, '#dbeafe', BLUE, 18) + T(200, 42, 'CÁC PHÉP ĐO', 'MEASURING', { size: 26, weight: 800, fill: NAVY });
    s += row(94, rulerIcon(24, 118), 'Chiều dài', 'Length', 'm') + row(176, scaleIcon(74, 183), 'Khối lượng', 'Mass', 'kg') + row(258, thermoIcon(70, 264, 306, 282), 'Nhiệt độ', 'Temperature', '°C');
    /* GHĐ and ĐCNN on one ruler 0–5 cm (64 px per cm, mark every 0,5 cm) */
    s += cell(342, 182, PURPLE) + ruler({ x0: 40, px: 64, from: 0, to: 5, step: 0.5, label: 1, y: 354, left: 22, right: 378, h: 62 }) +
      rect(168, 354, 32, 8, '#60a5fa', null, 0) + '<circle cx="360" cy="395" r="15" fill="none" stroke="' + RED + '" stroke-width="3"/>' +
      lab(200, 442, 'GHĐ: số lớn nhất', 'max: largest number', RED) + lab(200, 492, 'ĐCNN: một khoảng', 'division: one gap', BLUE);
    /* measure correctly */
    s += cell(536, 134, GREEN) +
      pencil(34, 124, 590) + line(34, 582, 34, 610, GREEN, 2, '4 3') + line(124, 576, 124, 610, GREEN, 2.5, '5 4') + eye(124, 560, GREEN) +
      ruler({ x0: 34, px: 18, from: 0, to: 8, step: 0.5, label: 2, y: 602, left: 19, right: 194, h: 58 }) +
      lab(292, 574, 'Đặt từ vạch 0', 'Start at mark 0') + lab(292, 628, 'Nhìn vuông góc', 'Look square on');
    /* do not trust your hand */
    s += cell(682, 106, GREEN) + finger(90, 692, 744) + finger(130, 692, 744) + bowl(110, 724, 64, '#e2e8f0') + num('?', 110, 712, { fill: PURPLE }) +
      lab(286, 732, 'Tay dễ nhầm', 'Hands can be fooled');
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'p6-measuring',
    version: 5,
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
        intro: q('Giác quan có thể đánh lừa ta, còn dụng cụ đo cho ta một con số. Muốn đọc đúng, con cần biết **GHĐ** (số lớn nhất ghi trên dụng cụ) và **ĐCNN** (một khoảng chia). Con chọn thước, cân hoặc nhiệt kế, nhập ba số rồi bấm Kiểm tra. Dụng cụ đã xem cách đọc thì không tính.',
          'Our senses can fool us, but a measuring tool gives a number. To read it correctly, you need the **maximum reading** (the largest number on the tool) and the **smallest division** (one gap). Pick a ruler, a scale or a thermometer, type the three numbers and press Check. A tool whose worked answer you have seen does not count.'),
        widget: 'p6-measuring/read-tool',
        tasks: [
          { id: 'ruler', auto: true, text: q('Đọc đúng GHĐ, ĐCNN và chiều dài băng giấy trên một cây thước.', 'Read the maximum reading, the smallest division and the strip length on a ruler.') },
          { id: 'scale', auto: true, text: q('Đọc đúng một cân đồng hồ: GHĐ, ĐCNN và khối lượng kim đang chỉ.', 'Read a dial scale correctly: its maximum, its smallest division and the mass shown.') },
          { id: 'thermo', auto: true, text: q('Đọc đúng một nhiệt kế: GHĐ, ĐCNN và nhiệt độ đang chỉ.', 'Read a thermometer correctly: its maximum, its smallest division and the temperature.') }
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
                feedback: q('2 cm là khoảng giữa hai số ghi. Giữa hai số ấy còn mấy khoảng nhỏ?', '2 cm is the gap between two numbers. How many small gaps are there inside it?') },
              { text: q('GHĐ 20 cm, ĐCNN 1 cm', 'Max 20 cm, division 1 cm'),
                feedback: q('Không phải thước nào cũng chia 1 cm. Con đếm số khoảng từ 0 đến 2 rồi chia.', 'Not every ruler is marked in 1 cm. Count the gaps from 0 to 2, then divide.') },
              { text: q('GHĐ 0,5 cm, ĐCNN 20 cm', 'Max 0.5 cm, division 20 cm'),
                feedback: q('Con đảo hai số rồi. Số nào là số lớn nhất ghi trên thước?', 'You swapped the two. Which one is the largest number on the ruler?') }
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
          { type: 'callout', kind: 'myth', text: q('**“GHĐ càng lớn thì thước đo càng chính xác.”** Sai. Muốn đọc kĩ hơn, cần ĐCNN nhỏ hơn. Thước cuộn 5 m chia từng 1 cm đọc kém kĩ hơn thước 30 cm chia từng 1 mm.',
            '**“A larger maximum makes a ruler more precise.”** Wrong. To read more finely you need a smaller division. A 5 m tape marked every 1 cm reads less finely than a 30 cm ruler marked every 1 mm.') },
          { type: 'chain', title: q('Đo khối lượng bằng cân đồng hồ', 'Measuring mass with a dial scale'), items: [
            { svg: figDial,
              alt: q('Mặt cân ghi 0, 200, 400, 600, 800, 1 000 g, giữa hai số có 10 khoảng. GHĐ = 1 000 g, ĐCNN = 200 g : 10 = 20 g.', 'A dial marked 0, 200, 400, 600, 800, 1 000 g, with 10 gaps between numbers. Maximum = 1 000 g, division = 200 g ÷ 10 = 20 g.'),
              text: q('**Khối lượng** là số đo lượng chất của vật, đơn vị **kilôgam (kg)**. Cân này: GHĐ 1 000 g, ĐCNN 20 g.', '**Mass** measures the amount of matter in an object, in **kilograms (kg)**. This scale: maximum 1 000 g, division 20 g.') },
            { svg: figZeroScale,
              alt: q('Hai cân đĩa trống. Cân trái kim chỉ 40 g vì chưa chỉnh. Cân phải đã vặn ốc, kim chỉ đúng 0.', 'Two scales with empty pans. On the left the needle shows 40 g because it has not been set. On the right the knob has been turned and the needle is on 0.'),
              text: q('Trước khi cân, vặn ốc cho kim chỉ đúng vạch 0. Kim lệch 40 g thì mọi lần cân đều thừa 40 g.', 'Before weighing, turn the knob so the needle is exactly on 0. A needle 40 g off makes every reading 40 g too big.') },
            { svg: figReadScale,
              alt: q('Ba quả táo trên đĩa cân. Kim qua số 400 thêm 4 vạch: 400 g + 4 × 20 g = 480 g. Mắt nhìn vuông góc với mặt cân.', 'Three apples on the pan. The needle is 4 marks past 400: 400 g + 4 × 20 g = 480 g. The eye looks square on to the dial.'),
              text: q('Đặt vật lên đĩa, nhìn vuông góc với mặt cân ở đầu kim. Kim qua số 400 thêm 4 vạch: 480 g.', 'Put the object on the pan and look square on at the needle tip. The needle is 4 marks past 400: 480 g.') }
          ] },
          { type: 'check', question: { id: 'c-dial', type: 'mcq', figure: { svg: figCheckDial,
              alt: q('Mặt cân 0 đến 500 g, mỗi vạch 10 g. Kim nằm sau số 200 sáu vạch.', 'A dial from 0 to 500 g, 10 g per mark. The needle is six marks after 200.') },
            prompt: q('Cân có GHĐ 500 g, ĐCNN 10 g. Kim đang chỉ bao nhiêu?', 'The scale has a maximum of 500 g and a division of 10 g. What does the needle show?'),
            options: [
              { text: q('260 g', '260 g'), correct: true,
                feedback: q('Đúng. Kim qua số 200 thêm 6 vạch, mỗi vạch 10 g: 200 + 60 = 260 g.', 'Right. The needle is 6 marks past 200, 10 g each: 200 + 60 = 260 g.') },
              { text: q('206 g', '206 g'),
                feedback: q('Mỗi vạch là bao nhiêu gam? Con xem lại ĐCNN của cân.', 'How many grams is each mark? Look at the division of the scale again.') },
              { text: q('320 g', '320 g'),
                feedback: q('Con tính mỗi vạch 20 g rồi. Từ 200 đến 300 có 10 khoảng, mỗi khoảng 10 g.', 'You counted 20 g per mark. From 200 to 300 there are 10 gaps, 10 g each.') },
              { text: q('300 g', '300 g'),
                feedback: q('Con đọc số ghi gần kim nhất. Kim đã tới 300 chưa? Con đếm vạch từ 200.', 'You read the nearest number. Has the needle reached 300? Count the marks from 200.') }
            ],
            explain: q('Đọc cân đồng hồ: lấy số ghi ngay trước đầu kim, cộng số vạch nhân với ĐCNN.', 'Reading a dial: take the number just before the needle and add (number of marks) × division.') } },
          { type: 'chain', title: q('Nhiệt độ và nhiệt kế', 'Temperature and thermometers'), items: [
            { svg: figHands,
              alt: q('Hai ngón tay trong cùng một bát nước nguội. Ngón trái thấy ấm, ngón phải thấy lạnh.', 'Two fingers in the same bowl of room-temperature water. The left feels warm, the right feels cold.'),
              text: q('Cùng một bát nước nguội mà ngón trái thấy ấm, ngón phải thấy lạnh. Cảm giác của tay không cho biết đúng nhiệt độ.', 'The same room-temperature water feels warm to the left finger and cold to the right. Your hand cannot tell the real temperature.') },
            { svg: figCelsius,
              alt: q('Nhiệt kế đứng có thang 0 đến 100 °C. Ở áp suất thường, nước đá đang tan ở mốc 0 °C, nước đang sôi ở mốc 100 °C, khoảng giữa chia 100 phần, mỗi phần 1 °C.', 'An upright thermometer with a 0 to 100 °C scale. At normal pressure, melting ice is at 0 °C and boiling water at 100 °C; the space between is split into 100 parts of 1 °C.'),
              text: q('**Nhiệt độ** là số đo độ nóng, lạnh. Thang Xen-xi-út (áp suất thường): nước đá đang tan 0 °C, nước đang sôi 100 °C.', '**Temperature** measures how hot or cold something is. Celsius scale (normal pressure): melting ice 0 °C, boiling water 100 °C.') },
            { svg: figExpand,
              alt: q('Hai bình nước màu có ống nhỏ. Bình đặt trong nước lạnh có cột nước màu thấp. Bình đặt trong nước nóng có cột dâng cao hơn.', 'Two flasks of coloured water with thin tubes. In cold water the column is low; in hot water it rises higher.'),
              text: q('Chất lỏng nóng lên thì nở ra, cột chất lỏng trong ống dâng lên. Nhiệt kế dựa vào sự nở vì nhiệt này.', 'A liquid expands when it warms up, so the column in the tube rises. Thermometers are based on this expansion.') },
            { svg: figTypes,
              alt: q('Nhiệt kế y tế: thang 35 đến 42 °C, mỗi vạch 0,1 °C, đang chỉ 37 °C. Nhiệt kế rượu: thang −10 đến 50 °C, mỗi vạch 1 °C, đang chỉ 25 °C.', 'Medical thermometer: 35 to 42 °C, 0.1 °C per mark, showing 37 °C. Alcohol thermometer: −10 to 50 °C, 1 °C per mark, showing 25 °C.'),
              text: q('Mỗi loại nhiệt kế có GHĐ và ĐCNN riêng. Nhiệt kế y tế đo thân nhiệt, nhiệt kế rượu đo nhiệt độ phòng.', 'Each kind of thermometer has its own maximum and division. A medical one measures body temperature, an alcohol one room temperature.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Nhúng tay vào là biết đúng nước nóng hay lạnh.”** Sai. Cảm giác của tay còn tuỳ tay vừa chạm vào gì trước đó, như thí nghiệm ba bát nước. Muốn biết đúng nhiệt độ, con phải dùng nhiệt kế.',
            '**"Dip your hand in and you know how hot the water is."** Wrong. What your hand feels depends on what it touched just before, as the three bowls show. To know the real temperature, use a thermometer.') },
          { type: 'callout', kind: 'warning', text: q('Thí nghiệm với nước ấm và nhiệt kế, con **làm cùng bố mẹ hoặc thầy cô**. Chỉ dùng nước ấm vừa tay, không tự đun nước. Nhiệt kế thuỷ tinh vỡ: tránh xa, không tự dọn, đừng chạm vào, báo ngay người lớn.',
            'Do warm-water and thermometer experiments **with a parent or teacher**. Use only pleasantly warm water and never boil water yourself. If a glass thermometer breaks, stay away, do not touch or clean it up, and tell an adult at once.') },
          { type: 'callout', kind: 'tip', text: q('Ở các nước nói tiếng Anh, người ta còn dùng độ Fa-ren-hai (°F). Trên thang này, ở áp suất thường, nước đá đang tan là 32 °F, nước đang sôi là 212 °F. Ở nước ta dùng °C.',
            'In English-speaking countries people also use degrees Fahrenheit (°F). On that scale, at normal pressure, melting ice is 32 °F and boiling water is 212 °F. In Vietnam we use °C.') },
          { type: 'check', question: { id: 'c-thermo', type: 'mcq',
            prompt: q('Nhiệt kế y tế có GHĐ 42 °C. Có dùng nó để đo nhiệt độ nước đang sôi được không?', 'A medical thermometer has a maximum of 42 °C. Can it measure the temperature of boiling water?'),
            options: [
              { text: q('Không, vì 100 °C vượt quá GHĐ 42 °C', 'No, 100 °C is above its 42 °C max'), correct: true,
                feedback: q('Đúng. Nước sôi ở áp suất thường khoảng 100 °C, cao hơn hẳn 42 °C. Đo quá GHĐ thì không đọc được và có thể làm hỏng nhiệt kế.', 'Right. Boiling water at normal pressure is about 100 °C, far above 42 °C. Beyond the maximum you cannot read it, and the thermometer may break.') },
              { text: q('Được, vì ĐCNN 0,1 °C rất chính xác', 'Yes, its 0.1 °C division is very precise'),
                feedback: q('ĐCNN nhỏ giúp đọc kỹ, nhưng thang chỉ tới 42 °C. Nước sôi nóng hơn nhiều nên không đo được.', 'A small division helps you read finely, but the scale stops at 42 °C. Boiling water is much hotter.') },
              { text: q('Được, đo vài lần rồi cộng lại như thước', 'Yes, measure a few times and add up'),
                feedback: q('Đo chiều dài thì nối được các đoạn. Nhiệt độ của nước có chia thành từng đoạn để cộng không?', 'Lengths can be joined piece by piece. Can the temperature of water be split into pieces and added?') }
            ],
            explain: q('Chọn nhiệt kế có GHĐ lớn hơn nhiệt độ cần đo, giống như chọn thước có GHĐ lớn hơn chiều dài cần đo.', 'Choose a thermometer whose maximum is above the temperature to be measured, just as you choose a ruler longer than the object.') } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ: CÁC PHÉP ĐO ở trên cùng. Ba dòng: chiều dài đo bằng thước, đơn vị m; khối lượng đo bằng cân, đơn vị kg; nhiệt độ đo bằng nhiệt kế, đơn vị °C. Ô giữa: một thước với GHĐ là số lớn nhất, ĐCNN là một khoảng. Hai ô dưới: đặt vạch 0 ngang đầu vật, mắt nhìn vuông góc; tay dễ nhầm.',
            'Diagram: MEASURING at the top. Three rows: length with a ruler, in m; mass with a scale, in kg; temperature with a thermometer, in °C. Middle box: a ruler where the maximum is the largest number and the division is one gap. Two bottom boxes: mark 0 at one end and eye square on; hands can be fooled.'),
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
              { text: q('Chiều cao cửa ra vào', 'The height of a door'), bucket: 'm', feedback: q('Cửa cao hơn người lớn một chút, dùng mét cho gọn.', 'A door is a bit taller than an adult; metres keep the number short.') },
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
                feedback: q('5 là số khoảng, không phải độ lớn của một khoảng.', '5 is the number of gaps, not the size of one.') },
              { text: q('10 °C', '10 °C'),
                feedback: q('10 °C là khoảng giữa hai số ghi. Bên trong còn các khoảng nhỏ hơn.', '10 °C is the gap between two numbers. There are smaller gaps inside it.') },
              { text: q('1 °C', '1 °C'),
                feedback: q('Không phải nhiệt kế nào cũng chia 1 °C. Con đếm số khoảng giữa 20 và 30 xem có đủ 10 khoảng không.', 'Not every thermometer is marked in 1 °C. Count the gaps between 20 and 30: are there 10?') }
            ],
            explain: q('ĐCNN = (hiệu hai số ghi liền nhau) : (số khoảng giữa chúng).', 'Smallest division = (difference of two numbers next to each other) ÷ (number of gaps between them).') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Vạch 0 bị mờ nên Lan đặt đầu bút chì ở vạch 0,5 cm, đầu kia ngang vạch 12 cm rồi ghi “bút dài 12 cm”. Lan sai ở đâu?',
              'Mark 0 is worn, so Lan puts one end of a pencil at 0.5 cm and the other at 12 cm, then writes "12 cm". What is her mistake?'),
            options: [
              { text: q('Chưa trừ 0,5 cm vì không đặt từ vạch 0', 'Forgot to subtract 0.5 cm past mark 0'), correct: true,
                feedback: q('Đúng. Bút nằm từ vạch 0,5 cm đến 12 cm nên chiều dài thật là 12 − 0,5 = 11,5 cm.', 'Right. The pencil runs from 0.5 cm to 12 cm, so its true length is 12 − 0.5 = 11.5 cm.') },
              { text: q('Phải cộng thêm 0,5 cm thành 12,5 cm', 'Should add 0.5 cm to get 12.5 cm'),
                feedback: q('Con đánh dấu hai đầu bút trên thước: từ 0,5 đến 12. Đoạn ấy dài hơn hay ngắn hơn 12 cm?', 'Mark both ends on the ruler: from 0.5 to 12. Is that longer or shorter than 12 cm?') },
              { text: q('Vạch 0 bị mờ thì thước không đo được', 'A ruler with worn mark 0 cannot work'),
                feedback: q('Các vạch khác vẫn rõ. Con đếm độ dài từ vạch 0,5 đến vạch 12 được không?', 'The other marks are still clear. Can you count the length from 0.5 to 12?') }
            ],
            explain: q('Khi không đặt từ vạch 0, chiều dài thật bằng số đọc ở đầu kia trừ số ở vạch bắt đầu.', 'When not starting at mark 0, the true length is the end reading minus the starting mark.') },

          { id: 'p-eye', type: 'mcq', kind: 'what-if', figure: { svg: matPhai,
              alt: q('Bút chì đặt trên thước. Mắt ở phía trên, bên phải đầu bút, nhìn xiên xuống đầu bút.', 'A pencil above a ruler. An eye, above and to the right of the tip, looks slantwise down at it.') },
            prompt: q('Hình ở phần học vẽ mắt nhìn xiên từ bên trái. Nếu Minh nhìn xiên từ bên phải đầu bút, số đọc sẽ thế nào? Số trên thước tăng dần sang phải.', 'The lesson picture shows an eye looking slantwise from the left. What if Minh looks slantwise from the right of the pencil tip? The numbers on the ruler grow to the right.'),
            options: [
              { text: q('Nhỏ hơn số đúng, vì tia nhìn lệch sang trái', 'Too small, as the line of sight lands to the left'), correct: true,
                feedback: q('Đúng. Mắt ở bên phải thì tia nhìn qua đầu bút đi chéo xuống bên trái, gặp một vạch nhỏ hơn.', 'Right. With the eye on the right, the line through the tip slants down to the left and meets a smaller mark.') },
              { text: q('Vẫn bằng số đúng, vì cây bút không hề dài ra', 'Still right, as the pencil has not grown longer'),
                feedback: q('Bút không đổi. Nhưng con kẻ thử đường thẳng từ mắt qua đầu bút: nó gặp thước ở đâu?', 'The pencil is the same. But draw a line from the eye through the tip: where does it meet the ruler?') },
              { text: q('Lớn hơn số đúng, giống khi nhìn từ bên trái', 'Too big, the same as when looking from the left'),
                feedback: q('Con kẻ tia nhìn từ bên phải qua đầu bút rồi kéo dài tới thước. Nó đi về phía số nào?', 'Draw the line of sight from the right through the tip and on to the ruler. Which way does it go?') }
            ],
            explain: q('Nhìn từ bên trái thì đọc thừa, nhìn từ bên phải thì đọc thiếu. Chỉ nhìn vuông góc mới đúng.', 'From the left you read too much; from the right, too little. Only looking square on is right.') },

          { id: 'p-zero', type: 'numeric', kind: 'compute',
            prompt: q('Cân đồng hồ chưa chỉnh: đĩa trống mà kim đã chỉ 30 g. Đặt túi đậu lên, kim chỉ 380 g. Túi đậu nặng bao nhiêu gam?',
              'A dial scale has not been set: with an empty pan the needle already shows 30 g. With a bag of beans on it, the needle shows 380 g. What is the mass of the beans in grams?'),
            answer: 350, unit: q('g', 'g'),
            commonErrors: [
              { value: 380, feedback: q('380 g là số kim chỉ. Lúc đĩa còn trống, kim đã chỉ mấy?', '380 g is what the needle shows. What did it show with the pan empty?') },
              { value: 410, feedback: q('Kim lệch sẵn 30 g làm số đọc lớn hơn hay nhỏ hơn khối lượng thật?', 'Does a needle that starts at 30 g make the reading bigger or smaller than the true mass?') }
            ],
            wrongFeedback: q('Con nghĩ xem: nếu không đặt gì lên đĩa thì cân này báo bao nhiêu?', 'Think: what does this scale show when nothing is on the pan?'),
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
            wrongFeedback: q('Con hỏi từng cặp: việc này có làm được khi chưa có việc kia không? Ví dụ, chỉnh kim khi trên đĩa đã có vật thì sao?', 'Check pairs: can this step be done before that one? For example, what if you set the needle with something already on the pan?'),
            explain: q('Ước lượng → chỉnh kim về 0 → đặt vật → nhìn vuông góc → đọc và ghi.', 'Estimate → set to 0 → put the object on → look square on → read and write.') },

          { id: 'p-hand', type: 'mcq', kind: 'explain', figure: { svg: haiThia,
              alt: q('Thìa inox và thìa gỗ, bên cạnh mỗi thìa có nhiệt kế chỉ 22 °C.', 'A steel spoon and a wooden spoon, each beside a thermometer reading 22 °C.') },
            prompt: q('Thìa inox và thìa gỗ để chung một phòng suốt đêm. Sáng ra con sờ, thấy thìa inox lạnh hơn. Nhiệt kế đo hai thìa đều chỉ 22 °C (giả sử). Con kết luận thế nào?',
              'A steel spoon and a wooden spoon stay in the same room overnight. In the morning the steel one feels colder. A thermometer reads 22 °C on both (assumed). What do you conclude?'),
            options: [
              { text: q('Hai thìa cùng nhiệt độ, chỉ cảm giác của tay khác', 'Same temperature, only the feeling differs'), correct: true,
                feedback: q('Đúng. Số đo nói về chiếc thìa, còn cảm giác nói về bàn tay. Inox lấy bớt ấm của tay nhanh hơn gỗ nên tay thấy lạnh hơn.', 'Right. The reading tells about the spoon; the feeling tells about your hand. Steel takes warmth from your hand faster than wood, so it feels colder.') },
              { text: q('Nhiệt kế đo sai, vì tay thấy rõ thìa inox lạnh hơn', 'The thermometer is wrong, as steel feels colder'),
                feedback: q('Tay so vật với chính bàn tay. Con thử nghĩ: nhiệt kế có "thấy lạnh" như tay không?', 'A hand compares things with itself. Think: does a thermometer "feel" cold the way a hand does?') },
              { text: q('Thìa inox lạnh hơn, nhưng quá ít nên không đo được', 'Steel is a bit colder, too little to be measured'),
                feedback: q('Tay thấy khác nhau rất rõ. Nếu nhiệt độ khác nhau rõ như vậy thì nhiệt kế có chỉ cùng một số không?', 'The feeling is clearly different. If the temperatures differed that clearly, would the thermometer show the same number?') }
            ],
            explain: q('Hai vật để lâu trong cùng phòng có cùng nhiệt độ. Khi tay và nhiệt kế nói khác nhau, tin số đo của nhiệt kế.', 'Things left for a long time in one room reach the same temperature. When hand and thermometer disagree, trust the measured value.') },

          { id: 'p-short-ruler', type: 'mcq', kind: 'what-if',
            prompt: q('Nam đo phòng học dài khoảng 8 m bằng thước 30 cm nên phải nối thước 26 lần. Giả sử lần nối nào cũng để hở 1 mm. Kết quả lệch khoảng bao nhiêu?', 'Nam measures a classroom about 8 m long with a 30 cm ruler, so the ruler is moved on 26 times. Suppose every join leaves a 1 mm gap. How far off is the result?'),
            options: [
              { text: q('Khoảng 2,6 cm, vì các lần lệch cộng lại', 'About 2.6 cm, as the errors add up'), correct: true,
                feedback: q('Đúng. 26 × 1 mm = 26 mm = 2,6 cm. Thước cuộn dài hơn 8 m chỉ đo một lần nên không có các chỗ hở ấy.', 'Right. 26 × 1 mm = 26 mm = 2.6 cm. A tape longer than 8 m measures in one go, so there are no such gaps.') },
              { text: q('Khoảng 1 mm, vì mỗi lần chỉ hở 1 mm', 'About 1 mm, as each join is off by 1 mm'),
                feedback: q('Một lần nối hở 1 mm. Nam đã nối bao nhiêu lần?', 'One join leaves 1 mm. How many joins did Nam make?') },
              { text: q('Không lệch, vì thước ngắn đọc rất kĩ', 'Not at all, a short ruler reads finely'),
                feedback: q('Vạch chia nhỏ giúp đọc kĩ, nhưng chỗ hở giữa hai lần đặt có được đo không?', 'Fine marks help reading, but are the gaps between two placings measured?') }
            ],
            explain: q('Nối thước nhiều lần thì lệch nhiều lần. Nên chọn thước có GHĐ lớn hơn vật để đo một lần.', 'Every join can add an error. Choose a tool whose maximum is above the length, so you measure once.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Ở nhà, ở chợ hay ở trạm y tế, người ta luôn phải chọn dụng cụ đo cho hợp. Con dùng GHĐ, ĐCNN và cách ước lượng để trả lời nhé.',
          'At home, at the market or at the clinic, people always have to pick the right measuring tool. Use the maximum reading, the smallest division and estimating to answer.'),
        questions: [
          { id: 'a-egg', type: 'mcq', kind: 'connect',
            figure: { svg: trungCan,
              alt: q('Một quả trứng khoảng 60 g và ba chiếc cân khác nhau, chưa ghi GHĐ và ĐCNN.', 'An egg of about 60 g and three different scales, with no maximum or division shown.') },
            prompt: q('Con muốn cân một quả trứng (khoảng 60 g). Nên dùng cân nào?', 'You want to weigh an egg (about 60 g). Which scale should you use?'),
            options: [
              { text: q('Cân nhà bếp: GHĐ 1 kg, ĐCNN 5 g', 'Kitchen scale: max 1 kg, division 5 g'), correct: true,
                feedback: q('Đúng. GHĐ 1 kg đủ lớn, ĐCNN 5 g đủ nhỏ để thấy được khối lượng quả trứng.', 'Right. 1 kg is enough, and a 5 g division is small enough to show the egg\'s mass.') },
              { text: q('Cân sức khoẻ: GHĐ 120 kg, ĐCNN 0,5 kg', 'Bathroom scale: max 120 kg, division 0.5 kg'),
                feedback: q('ĐCNN 0,5 kg = 500 g, lớn hơn cả quả trứng. Kim gần như không nhúc nhích.', 'A 0.5 kg division is 500 g, more than the whole egg. The needle would hardly move.') },
              { text: q('Cân bỏ túi: GHĐ 50 g, ĐCNN 0,1 g', 'Pocket scale: max 50 g, division 0.1 g'),
                feedback: q('ĐCNN rất nhỏ, tốt. Con so thêm GHĐ của cân này với khối lượng quả trứng.', 'A very small division is good. Now compare this scale\'s maximum with the mass of the egg.') }
            ],
            explain: q('Chọn cân có GHĐ lớn hơn khối lượng của vật và ĐCNN đủ nhỏ so với khối lượng ấy.', 'Pick a scale whose maximum is above the mass of the object and whose division is small compared with it.') },

          { id: 'a-fever', type: 'mcq', kind: 'real-world',
            prompt: q('Em con bị sốt. Nhà có nhiệt kế A đo từ 35 °C đến 42 °C, ĐCNN 0,1 °C, và nhiệt kế B đo từ 0 °C đến 100 °C, ĐCNN 1 °C. Bố mẹ nên dùng cái nào?',
              'Your little sibling has a fever. Thermometer A goes from 35 °C to 42 °C in steps of 0.1 °C; thermometer B goes from 0 °C to 100 °C in steps of 1 °C. Which should your parents use?'),
            options: [
              { text: q('Nhiệt kế A, vì thấy được mức tăng dưới 1 °C', 'Thermometer A, it shows rises under 1 °C'), correct: true,
                feedback: q('Đúng. 37 °C và 37,8 °C khác nhau chưa tới 1 °C, cần ĐCNN 0,1 °C mới thấy rõ. Thang tới 42 °C cũng đủ cho thân nhiệt.', 'Right. 37 °C and 37.8 °C differ by less than 1 °C, so you need 0.1 °C steps. A scale up to 42 °C is enough for the body.') },
              { text: q('Nhiệt kế B, vì đo được khoảng nhiệt độ rộng hơn', 'Thermometer B, as it covers a wider range'),
                feedback: q('Thân nhiệt có bao giờ gần 0 °C hay 100 °C không? Con so xem cái nào thấy được sốt nhẹ.', 'Is a body ever near 0 °C or 100 °C? Compare which one can show a mild fever.') },
              { text: q('Cái nào cũng được, vì đều có vạch 37 °C', 'Either one, as both have a mark at 37 °C'),
                feedback: q('Cả hai có vạch 37 °C thật. Nhưng nếu em sốt 37,8 °C thì mỗi cái chỉ ra sao?', 'Both do have a 37 °C mark. But what would each one show at 37.8 °C?') }
            ],
            explain: q('Chọn nhiệt kế theo việc cần đo: GHĐ đủ lớn, ĐCNN đủ nhỏ. Khi sốt cao, cần báo người lớn để đi khám.', 'Choose the thermometer for the job: enough range and a small division. With a high fever, tell an adult and see a doctor.') },

          { id: 'a-door', type: 'mcq', kind: 'predict',
            prompt: q('Không cần thước, so với chiều cao của con, con ước lượng cửa ra vào lớp học cao khoảng bao nhiêu?', 'Without a ruler, comparing with your own height, estimate how tall the classroom door is.'),
            options: [
              { text: q('Khoảng 2 m', 'About 2 m'), correct: true,
                feedback: q('Đúng. Cửa cao hơn người lớn một chút, khoảng 2 m. Ước lượng trước giúp chọn thước có GHĐ phù hợp.', 'Right. A door is a bit taller than an adult, about 2 m. Estimating first helps you pick a tool with a suitable maximum.') },
              { text: q('Khoảng 1 m', 'About 1 m'),
                feedback: q('1 m thấp hơn cả học sinh lớp 6 (khoảng 1,4 m đến 1,5 m), người lớn không đi qua nổi.', '1 m is shorter than a 6th-grader (about 1.4 m to 1.5 m), so an adult could not walk through.') },
              { text: q('Khoảng 5 m', 'About 5 m'),
                feedback: q('5 m cao gần bằng nhà hai tầng, cao hơn nhiều so với người lớn đi qua cửa.', '5 m is almost as tall as a two-storey house, far taller than an adult walking through.') }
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
            back: q('Ở áp suất thường, nước đá đang tan là 0 °C, nước đang sôi là 100 °C. Khoảng giữa chia 100 phần, mỗi phần 1 °C.', 'At normal pressure, melting ice is 0 °C and boiling water is 100 °C. The space between is split into 100 parts of 1 °C.') },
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
