/* [Opus] b7-plant-transport - Trao đổi khí, nước và chất dinh dưỡng ở thực vật / Gas, water and nutrient exchange in plants
 * (KHTN 7 Kết nối tri thức, Bài 28 phần thực vật, Bài 29 phần thực vật, Bài 30, thí nghiệm Bài 32).
 * Content only; graph data lives in lessons/manifest.js. All text and figures are original.
 * Facts used (from the textbook): a stoma = two bean-shaped guard cells pressed together, thick inner wall, thin outer wall;
 *   photosynthesis: CO2 in, O2 out; respiration: O2 in, CO2 out; gases move by diffusion; stomata also let water vapour out;
 *   most plants open stomata in light with enough water; enough water -> guard cells swell, stomata open; too little -> limp, close;
 *   root hairs (modified root epidermis cells) take in water and dissolved minerals -> root cortex -> xylem of the root;
 *   xylem carries water and minerals up (upward stream); phloem carries organic matter from the leaves to where it is used
 *   or stored (seeds, tubers, fruits); transpiration is the pull at the top of the upward stream, cools the leaf, and open
 *   stomata let CO2 in; minerals are taken up only when dissolved in water; nitrogen (N) is needed for proteins and
 *   chlorophyll, lack of N gives yellow leaves; leafy vegetables need much N; celery in coloured water for 30-60 minutes;
 *   two pots in clear bags in the light for 15-30 minutes, the pot with leaves gets water drops on the inside of the bag.
 * Drawing rules: water and the xylem are blue, organic matter and the phloem orange, CO2 slate, O2 teal, vapour light blue.
 *   Xylem arrows always point UP (root -> leaf), phloem arrows point from the leaf towards the tuber (DOWN).
 *   Every stoma is drawn by stoma(): <path class="guard-cell"> x 2, and a <path class="pore"> only when open.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  function lab(x, y, vi, en, o) {
    o = o || {};
    var vs = Math.max(21, o.size || 21);
    var es = Math.max(18, Math.round(vs * 0.86));
    var gap = Math.round(vs * 1.15);
    var anc = o.anchor || 'middle';
    var w = o.weight ? ' font-weight="' + o.weight + '"' : '';
    var fill = o.fill || INK;
    /* same label in both languages (CO₂, O₂, ?): draw it once, without a language class */
    if (vi === en) return '<text x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + anc + '" font-size="' + vs + '"' + w + ' fill="' + fill + '">' + vi + '</text>';
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + anc + '" font-size="' + vs + '"' + w + ' fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + f1(x) + '" y="' + f1(y + gap) + '" text-anchor="' + anc + '" font-size="' + es + '" fill="' + fill + '">' + en + '</text></g>';
  }
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#2563eb', NAVY = '#1e3a8a', ORANGE = '#ea580c', BROWN = '#9a3412';
  var LEAF = '#22c55e', LEAF_D = '#15803d', STEM = '#16a34a', SOIL = '#d6b27c', SOIL_D = '#92400e';
  var CO2 = '#475569', O2 = '#0d9488', VAP = '#7dd3fc', VAP_D = '#0284c7', RED = '#dc2626', SUN = '#facc15', SUN_D = '#f59e0b';
  var XYL = '#bfdbfe', PHL = '#fed7aa', ROOT = '#f5deb3', ROOT_D = '#a16207', YEL = '#d9e35a', YEL_D = '#a16207';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* ---------- picture kit ---------- */
  function pic(inner, h) { return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  function f1(x) { return +(+x).toFixed(1); }
  function rect(x, y, w, h, fill, stroke, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + (extra || '') + '/>';
  }
  function line(x1, y1, x2, y2, color, w, dash, extra) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 3) + '"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"' + (extra || '') + '/>';
  }
  function circ(cx, cy, r, fill, stroke, w, extra) {
    return '<circle cx="' + f1(cx) + '" cy="' + f1(cy) + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2) + '"' : '') + (extra || '') + '/>';
  }
  function poly(pts, fill, stroke, w) {
    return '<polygon points="' + pts.map(function (p) { return f1(p[0]) + ',' + f1(p[1]); }).join(' ') + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2) + '" stroke-linejoin="round"' : '') + '/>';
  }
  function path(d, fill, stroke, w, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + (extra || '') + '/>';
  }
  /* straight arrow with a filled head ending at (x2, y2) */
  function arr(x1, y1, x2, y2, color, w, extra) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 13, hw = 7.5, bx = x2 - L * Math.cos(a), by = y2 - L * Math.sin(a), px = -Math.sin(a) * hw, py = Math.cos(a) * hw;
    return '<g' + (extra || '') + '><line x1="' + x1 + '" y1="' + y1 + '" x2="' + f1(bx) + '" y2="' + f1(by) + '" stroke="' + color + '" stroke-width="' + (w || 5) + '" stroke-linecap="round"/>' +
      '<path d="M' + x2 + ',' + y2 + ' L' + f1(bx + px) + ',' + f1(by + py) + ' L' + f1(bx - px) + ',' + f1(by - py) + ' Z" fill="' + color + '"/></g>';
  }
  /* a chevron inside a vessel: up (dir -1) or down (dir 1), centred on (x, y) */
  function chev(x, y, dir, color, s) {
    s = s || 6;
    return path('M' + (x - s) + ',' + (y - dir * s * 0.6) + ' L' + x + ',' + (y + dir * s * 0.6) + ' L' + (x + s) + ',' + (y - dir * s * 0.6), null, color, 3);
  }
  /* a leaf from base (x1,y1) to tip (x2,y2), half-width w */
  function leaf(x1, y1, x2, y2, w, fill, stroke, vein) {
    var mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L * w * 2, ny = dx / L * w * 2;
    return '<path class="leaf" d="M' + x1 + ',' + y1 + ' Q' + f1(mx + nx) + ',' + f1(my + ny) + ' ' + x2 + ',' + y2 + ' Q' + f1(mx - nx) + ',' + f1(my - ny) + ' ' + x1 + ',' + y1 +
      ' Z" fill="' + (fill || LEAF) + '" stroke="' + (stroke || LEAF_D) + '" stroke-width="2"/>' + line(x1, y1, x2, y2, vein || stroke || LEAF_D, 1.5);
  }
  /* a stoma: two guard cells around a pore. open = swollen cells, dark pore; closed = slack cells, pore shut. Thick inner wall. */
  function stoma(cx, cy, s, open) {
    var a = (open ? 30 : 25) * s, b = 46 * s, pb = 33 * s, w = open ? 13 * s : 0, out = '';
    function cell(side) {   // side -1 left, 1 right
      return 'M' + f1(cx) + ',' + f1(cy - b) + ' A' + f1(a) + ',' + f1(b) + ' 0 0 ' + (side < 0 ? 0 : 1) + ' ' + f1(cx) + ',' + f1(cy + b) + ' L' + f1(cx) + ',' + f1(cy + pb) +
        ' Q' + f1(cx + side * 2 * w) + ',' + f1(cy) + ' ' + f1(cx) + ',' + f1(cy - pb) + ' Z';
    }
    out += '<path class="guard-cell" d="' + cell(-1) + '" fill="' + (open ? '#86efac' : '#bbf7d0') + '" stroke="' + LEAF_D + '" stroke-width="2"/>';
    out += '<path class="guard-cell" d="' + cell(1) + '" fill="' + (open ? '#86efac' : '#bbf7d0') + '" stroke="' + LEAF_D + '" stroke-width="2"/>';
    if (open) out += '<path class="pore" d="M' + f1(cx) + ',' + f1(cy - pb) + ' Q' + f1(cx - 2 * w) + ',' + f1(cy) + ' ' + f1(cx) + ',' + f1(cy + pb) + ' Q' + f1(cx + 2 * w) + ',' + f1(cy) + ' ' + f1(cx) + ',' + f1(cy - pb) + ' Z" fill="#1e293b"/>';
    out += path('M' + f1(cx) + ',' + f1(cy - pb) + ' Q' + f1(cx - 2 * w) + ',' + f1(cy) + ' ' + f1(cx) + ',' + f1(cy + pb), null, '#14532d', f1(5 * s + 1));
    out += path('M' + f1(cx) + ',' + f1(cy - pb) + ' Q' + f1(cx + 2 * w) + ',' + f1(cy) + ' ' + f1(cx) + ',' + f1(cy + pb), null, '#14532d', f1(5 * s + 1));
    [[-0.45, 0.6], [0, 0.7], [0.45, 0.6]].forEach(function (k) { out += circ(cx - a * k[1], cy + k[0] * b, f1(3.2 * s + 1), LEAF_D) + circ(cx + a * k[1], cy + k[0] * b, f1(3.2 * s + 1), LEAF_D); });
    return out;
  }
  function sun(cx, cy, r) {
    var s = circ(cx, cy, r, SUN, SUN_D, 2);
    for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += line(f1(cx + (r + 5) * Math.cos(a)), f1(cy + (r + 5) * Math.sin(a)), f1(cx + (r + 13) * Math.cos(a)), f1(cy + (r + 13) * Math.sin(a)), SUN_D, 3.5); }
    return s;
  }
  function drop(cx, cy, s, fill) {   // a water drop, s = size
    return path('M' + cx + ',' + f1(cy - 14 * s) + ' Q' + f1(cx + 11 * s) + ',' + f1(cy - 1 * s) + ' ' + f1(cx + 8 * s) + ',' + f1(cy + 5 * s) + ' A' + f1(8.5 * s) + ',' + f1(8.5 * s) + ' 0 1 1 ' + f1(cx - 8 * s) + ',' + f1(cy + 5 * s) +
      ' Q' + f1(cx - 11 * s) + ',' + f1(cy - 1 * s) + ' ' + cx + ',' + f1(cy - 14 * s) + ' Z', fill || '#60a5fa', VAP_D, 1.5);
  }
  function pot(cx, top, w, h) {   // flower pot: top edge at y = top
    return poly([[cx - w / 2, top], [cx + w / 2, top], [cx + w / 2 - 10, top + h], [cx - w / 2 + 10, top + h]], '#c2410c', '#7c2d12', 2.5) + rect(cx - w / 2 - 4, top - 2, w + 8, 12, '#ea580c', '#7c2d12', 3) +
      rect(cx - w / 2 + 2, top - 6, w - 4, 6, '#78350f', null, 2);
  }
  function puff(cx, cy, r) { return circ(cx, cy, r, VAP, VAP_D, 1.5, ' opacity="0.9"'); }
  function heat(x, y) { return path('M' + x + ',' + y + ' q5,-6 0,-12 q-5,-6 0,-12', null, RED, 3); }

  /* ---------- figures ---------- */

  /* Hook: a leafy branch of a potted plant sealed in a clear bag, in the sun. What will the inside of the bag look like? */
  var figHook = pic(
    lab(200, 30, 'Trùm túi kín cành lá ngoài nắng', 'Leafy branch in a sealed bag, sun', { size: 21, weight: 800, fill: INK }) +
    sun(340, 102, 20) +
    pot(150, 206, 96, 44) +
    line(150, 200, 150, 80, STEM, 7) +
    leaf(150, 170, 98, 150, 11) + leaf(150, 160, 204, 138, 11) + leaf(150, 134, 100, 110, 11) + leaf(150, 124, 202, 102, 11) + leaf(150, 96, 128, 76, 8) + leaf(150, 96, 172, 76, 8) +
    '<ellipse cx="150" cy="124" rx="72" ry="56" fill="#e0f2fe" fill-opacity="0.35" stroke="#64748b" stroke-width="2"/>' +
    path('M138,178 L150,186 L162,178', null, '#334155', 3) + line(144, 184, 156, 184, '#334155', 4) +
    lab(300, 180, '30 phút sau', '30 minutes later', { size: 21, weight: 800, fill: INK }) +
    lab(300, 236, '?', '?', { size: 32, weight: 800, fill: RED }), 280);

  /* Chain A1: what water does for a plant: 4 rows, each a small picture + a short line */
  var picWaterRole = (function () {
    var s = lab(200, 30, 'Nước giúp cây sống', 'Water keeps a plant alive', { size: 21, weight: 800, fill: INK });
    var rows = [74, 140, 206, 272];
    /* 1 a cell full of water */
    s += rect(14, rows[0] - 4, 58, 42, '#dbeafe', LEAF_D, 10) + circ(32, rows[0] + 17, 8, '#a78bfa', '#6d28d9', 1.5) + circ(52, rows[0] + 9, 3, BLUE) + circ(60, rows[0] + 24, 3, BLUE) + circ(46, rows[0] + 28, 3, BLUE);
    s += lab(84, rows[0] + 14, 'tạo nên phần lớn tế bào', 'makes up most of a cell', { size: 21, weight: 800, fill: INK, anchor: 'start' });
    /* 2 leaf + sun: raw material of photosynthesis */
    s += leaf(16, rows[1] + 34, 58, rows[1] + 12, 9) + sun(58, rows[1] + 2, 5) + drop(24, rows[1] + 10, 0.6);
    s += lab(84, rows[1] + 14, 'nguyên liệu quang hợp', 'raw material for sugar', { size: 21, weight: 800, fill: INK, anchor: 'start' });
    /* 3 a drop with dissolved specks, carried along */
    s += drop(38, rows[2] + 18, 1.3) + circ(34, rows[2] + 22, 2.5, BROWN) + circ(44, rows[2] + 18, 2.5, ORANGE) + circ(38, rows[2] + 28, 2.5, BROWN) + arr(54, rows[2] + 18, 76, rows[2] + 18, BLUE, 3);
    s += lab(84, rows[2] + 14, 'hoà tan, chở các chất', 'dissolves, moves matter', { size: 21, weight: 800, fill: INK, anchor: 'start' });
    /* 4 a leaf giving off vapour that carries heat away */
    s += leaf(16, rows[3] + 30, 62, rows[3] + 14, 8) + puff(58, rows[3] + 2, 5) + puff(68, rows[3] - 6, 4) + heat(74, rows[3] + 24);
    s += lab(84, rows[3] + 14, 'giúp điều hoà nhiệt độ', 'keeps leaf temperature', { size: 21, weight: 800, fill: INK, anchor: 'start' });
    return pic(s, 332);
  })();

  /* Chain A2: two plants: all minerals (tall, green) and lacking nitrogen (small, yellow leaves) */
  function plantInPot(cx, height, fill, stroke, n) {
    var top = 192, s = pot(cx, top, 84, 40) + line(cx, top - 4, cx, top - height, STEM, 6), i;
    for (i = 0; i < n; i++) {
      var y = top - 24 - i * (height - 30) / n, w = 9 - i;
      s += leaf(cx, y, cx - 44 + i * 4, y - 16, w, fill, stroke) + leaf(cx, y - 8, cx + 44 - i * 4, y - 24, w, fill, stroke);
    }
    return s;
  }
  var picMinerals = pic(
    lab(200, 30, 'Cây cần chất khoáng', 'Plants need minerals', { size: 21, weight: 800, fill: INK }) +
    plantInPot(106, 122, LEAF, LEAF_D, 4) + plantInPot(294, 72, YEL, YEL_D, 2) +
    lab(106, 258, 'đủ chất khoáng', 'all minerals', { size: 21, weight: 800, fill: LEAF_D }) +
    lab(294, 258, 'thiếu đạm (N)', 'lacking N', { size: 21, weight: 800, fill: YEL_D }) +
    lab(200, 314, 'Phân bón: đạm, lân, kali', 'Fertilisers: N, P, K', { size: 21, weight: 700, fill: MUTED }), 350);

  /* Chain B1: the structure of one stoma, labelled */
  var picStoma = pic(
    lab(200, 28, 'Khí khổng dưới kính hiển vi', 'One stoma under a microscope', { size: 21, weight: 800, fill: INK }) +
    stoma(122, 154, 1.35, true) +
    line(156, 118, 198, 96, MUTED, 2) + lab(204, 100, 'tế bào khí khổng', 'guard cell', { size: 21, weight: 800, fill: LEAF_D, anchor: 'start' }) +
    line(142, 154, 198, 158, MUTED, 2) + lab(204, 162, 'thành trong dày', 'thick inner wall', { size: 21, weight: 800, fill: INK, anchor: 'start' }) +
    line(160, 188, 198, 218, MUTED, 2) + lab(204, 222, 'thành ngoài mỏng', 'thin outer wall', { size: 21, weight: 800, fill: INK, anchor: 'start' }) +
    line(118, 162, 68, 206, MUTED, 2) + lab(52, 226, 'lỗ khí', 'pore', { size: 21, weight: 800, fill: INK }), 268);

  /* Chain B2: gases through the stoma: photosynthesis (CO2 in, O2 out) and respiration (O2 in, CO2 out) */
  function gasPanel(cx, inGas, inColor, outGas, outColor) {
    return stoma(cx, 150, 0.8, true) +
      arr(cx - 56, 200, cx - 10, 160, inColor, 5) + lab(cx - 64, 224, inGas, inGas, { size: 21, weight: 800, fill: inColor }) +
      arr(cx + 10, 138, cx + 52, 102, outColor, 5) + lab(cx + 58, 94, outGas, outGas, { size: 21, weight: 800, fill: outColor });
  }
  var picGas = pic(
    line(200, 14, 200, 290, '#cbd5e1', 2) +
    lab(100, 32, 'Khi quang hợp', 'Photosynthesis', { size: 21, weight: 800, fill: LEAF_D }) +
    lab(300, 32, 'Khi hô hấp', 'Respiration', { size: 21, weight: 800, fill: ORANGE }) +
    gasPanel(100, 'CO₂', CO2, 'O₂', O2) + gasPanel(300, 'O₂', O2, 'CO₂', CO2) +
    lab(100, 272, 'cần ánh sáng', 'needs light', { size: 21, weight: 700, fill: MUTED }) +
    lab(300, 272, 'cả ngày lẫn đêm', 'day and night', { size: 21, weight: 700, fill: MUTED }), 308);

  /* Chain B3: open (swollen with water, in light) and closed (limp, short of water) */
  var picOpenClose = pic(
    lab(200, 28, 'Khí khổng mở và đóng', 'Stomata open and close', { size: 21, weight: 800, fill: INK }) +
    line(200, 68, 200, 304, '#cbd5e1', 2) +
    stoma(100, 132, 1, true) + drop(36, 100, 0.8) + drop(166, 100, 0.8) + drop(36, 166, 0.8) + drop(166, 166, 0.8) +
    stoma(300, 132, 1, false) +
    lab(100, 212, 'Đủ nước', 'Enough water', { size: 21, weight: 800, fill: LEAF_D }) +
    lab(100, 268, 'trương lên, mở', 'swollen, open', { size: 21, weight: 800, fill: INK }) +
    lab(300, 212, 'Thiếu nước', 'Short of water', { size: 21, weight: 800, fill: RED }) +
    lab(300, 268, 'xẹp xuống, đóng', 'limp, shut', { size: 21, weight: 800, fill: INK }), 310);

  /* Chain C1: from the soil into a root hair, across the root cortex, into the xylem; then up */
  var picRootHair = (function () {
    var s = rect(8, 68, 252, 168, SOIL, null, 10), i;
    /* soil grains with a film of water */
    [[30, 98, 13], [70, 84, 10], [40, 144, 11], [92, 124, 12], [30, 202, 12], [74, 188, 13], [118, 212, 10], [140, 94, 11], [124, 184, 9], [176, 86, 10], [176, 132, 9], [168, 218, 11], [214, 110, 9], [214, 190, 9]].forEach(function (g) {
      s += circ(g[0], g[1], g[2] + 3, '#bfdbfe') + circ(g[0], g[1], g[2], '#b45309', '#78350f', 1.5);
    });
    /* the root: epidermis on the left edge, cortex cells, xylem in the middle */
    s += rect(260, 68, 132, 168, '#fef3c7', ROOT_D, 0);
    for (i = 0; i < 4; i++) [276, 300].forEach(function (x) { s += '<ellipse cx="' + x + '" cy="' + (90 + i * 40) + '" rx="10" ry="17" fill="#fde68a" stroke="' + ROOT_D + '" stroke-width="1.5"/>'; });
    s += rect(320, 68, 26, 168, XYL, BLUE, 0);
    /* root hairs reaching into the soil */
    [[102, 196], [162, 150], [216, 190]].forEach(function (h) { s += line(262, h[0], h[1], h[0], ROOT_D, 9) + line(262, h[0], h[1] + 1, h[0], '#fef3c7', 5); });
    /* the way in, then up the xylem */
    s += arr(26, 162, 144, 162, BLUE, 5) + arr(270, 162, 330, 162, BLUE, 5);
    s += arr(333, 148, 333, 78, BLUE, 5);
    s += lab(110, 30, 'nước, chất khoáng', 'water, minerals', { size: 21, weight: 800, fill: BLUE });
    s += lab(196, 264, 'lông hút', 'root hair', { size: 21, weight: 800, fill: ROOT_D }) + line(196, 244, 196, 222, MUTED, 2);
    s += lab(316, 30, 'vỏ rễ', 'cortex', { size: 21, weight: 800, fill: ROOT_D });
    s += lab(346, 264, 'mạch gỗ', 'xylem', { size: 21, weight: 800, fill: BLUE }) + line(334, 244, 334, 238, MUTED, 2);
    return pic(s, 304);
  })();

  /* a whole plant: stem (x 190..210), ground at y = G, xylem drawn inside (blue, arrows up); optional phloem (orange, arrows down) and tuber */
  function plant(opts) {
    var G = opts.ground, top = opts.top, s = '', i;
    s += rect(0, G, 400, opts.h - G, '#e7c58f', null, 0) + line(0, G, 400, G, SOIL_D, 2.5);
    /* roots with hairs */
    s += path('M200,' + G + ' L200,' + (G + 58), null, ROOT, 9) + path('M200,' + (G + 16) + ' L160,' + (G + 50), null, ROOT, 6) + path('M200,' + (G + 22) + ' L242,' + (G + 54), null, ROOT, 6);
    [[168, G + 44], [176, G + 37], [232, G + 46], [224, G + 39], [200, G + 50]].forEach(function (p) { s += line(p[0], p[1], p[0] - 7, p[1] + 6, ROOT_D, 1.5) + line(p[0], p[1], p[0] + 7, p[1] + 6, ROOT_D, 1.5); });
    if (opts.tuber) s += '<ellipse cx="258" cy="' + (G + 62) + '" rx="30" ry="15" fill="#c2410c" stroke="#7c2d12" stroke-width="2" transform="rotate(30 258 ' + (G + 62) + ')"/>';
    /* leaves */
    s += leaf(190, top + 60, 96, top + 28, 18) + leaf(210, top + 34, 304, top + 6, 18) + leaf(200, top + 4, 176, top - 22, 8) + leaf(200, top + 4, 224, top - 22, 8);
    /* with the phloem: blue (water out of the xylem, left) into the left leaf, orange (organic matter) from the right leaf into the phloem (right) */
    s += opts.phloem ? arr(178, top + 56, 118, top + 36, BLUE, 3) : arr(222, top + 30, 282, top + 13, BLUE, 3);
    s += opts.phloem ? arr(282, top + 13, 222, top + 30, ORANGE, 3) : arr(178, top + 56, 118, top + 36, BLUE, 3);
    /* stem */
    s += rect(186, top, 28, G - top, STEM, LEAF_D, 6);
    if (opts.phloem) {
      s += rect(191, top + 8, 8, G - top + 46, XYL, null, 3) + rect(201, top + 8, 8, G - top + 46, PHL, null, 3);
      for (i = 0; i < 4; i++) s += chev(195, top + 34 + i * ((G - top) / 4), -1, BLUE, 4) + chev(205, top + 22 + i * ((G - top) / 4), 1, ORANGE, 4);
      s += line(200, G + 50, 246, G + 56, PHL, 6);
    } else {
      s += rect(195, top + 8, 10, G - top + 46, XYL, null, 3);
      for (i = 0; i < 4; i++) s += chev(200, top + 34 + i * ((G - top) / 4), -1, BLUE, 4);
    }
    return s;
  }

  /* Chain C2: the xylem runs from the root up the stem into the leaves: the upward stream */
  var picXylemUp = pic(
    plant({ ground: 204, top: 64, h: 286 }) +
    lab(314, 120, 'mạch gỗ', 'xylem', { size: 21, weight: 800, fill: BLUE }) + line(262, 116, 206, 122, MUTED, 2) +
    lab(314, 170, 'dòng đi lên', 'upward flow', { size: 21, weight: 800, fill: BLUE }) +
    lab(88, 244, 'rễ hút nước', 'roots absorb', { size: 21, weight: 800, fill: INK }), 286);

  /* Chain C3: water vapour leaving the leaf pulls the whole column of water up the xylem (like sucking a straw) */
  var picPull = (function () {
    var s = '', i;
    s += rect(0, 224, 400, 56, '#e7c58f', null, 0) + line(0, 224, 400, 224, SOIL_D, 2.5);
    s += leaf(206, 94, 316, 70, 20);
    s += rect(190, 70, 26, 194, '#dcfce7', LEAF_D, 6);
    for (i = 0; i < 9; i++) s += circ(203, 244 - i * 20, 8, '#60a5fa', VAP_D, 1.5) + (i < 8 ? line(203, 236 - i * 20, 203, 232 - i * 20, BLUE, 3) : '');
    s += circ(232, 90, 7, '#60a5fa', VAP_D, 1.5) + circ(258, 84, 7, '#60a5fa', VAP_D, 1.5);
    s += puff(306, 100, 8) + puff(326, 118, 9) + puff(350, 134, 10);
    s += lab(318, 178, 'hơi nước ra', 'vapour out', { size: 21, weight: 800, fill: VAP_D });
    s += arr(150, 218, 150, 92, RED, 6);
    s += lab(132, 150, 'kéo lên', 'pulled up', { size: 21, weight: 800, fill: RED, anchor: 'end' });
    s += lab(200, 30, 'cột nước trong mạch gỗ', 'water column in the xylem', { size: 21, weight: 800, fill: BLUE });
    return pic(s, 280);
  })();

  /* Chain D1: two streams in the stem: xylem (blue, up) and phloem (orange, down to the tuber) */
  var picTwoFlows = pic(
    plant({ ground: 250, top: 76, h: 352, phloem: true, tuber: true }) +
    lab(82, 166, 'mạch gỗ', 'xylem', { size: 21, weight: 800, fill: BLUE }) + line(130, 168, 190, 168, MUTED, 2) +
    lab(82, 216, 'nước đi lên', 'water up', { size: 21, weight: 800, fill: BLUE }) +
    lab(318, 166, 'mạch rây', 'phloem', { size: 21, weight: 800, fill: ORANGE }) + line(268, 168, 210, 168, MUTED, 2) +
    lab(318, 216, 'chất hữu cơ', 'organic food', { size: 21, weight: 800, fill: ORANGE }) +
    lab(336, 312, 'củ', 'tuber', { size: 21, weight: 800, fill: '#7c2d12' }), 352);

  /* Chain D2: celery in coloured water; the cut stalk shows coloured dots (xylem) */
  var picCelery = (function () {
    var s = lab(200, 28, 'Cần tây cắm nước pha màu', 'Celery in coloured water', { size: 21, weight: 800, fill: INK });
    s += poly([[48, 142], [132, 142], [124, 248], [56, 248]], '#f1f5f9', '#94a3b8', 2.5) + poly([[52, 182], [128, 182], [124, 246], [56, 246]], '#fca5a5');
    s += rect(84, 102, 12, 140, '#bbf7d0', LEAF_D, 4) + line(88, 106, 88, 238, RED, 2) + line(92, 106, 92, 238, RED, 2);
    s += leaf(90, 106, 52, 82, 12, '#86efac', LEAF_D, RED) + leaf(90, 106, 128, 82, 12, '#86efac', LEAF_D, RED) + leaf(90, 102, 90, 76, 8, '#86efac', LEAF_D, RED);
    s += arr(144, 178, 220, 178, MUTED, 4) + lab(182, 132, '30–60 phút', '30–60 min', { size: 21, weight: 800, fill: MUTED });
    /* the cut stalk: a U-shaped section with coloured dots near the outer edge */
    s += path('M250,126 Q240,174 268,206 Q300,226 332,206 Q360,174 350,126 Q330,144 300,144 Q270,144 250,126 Z', '#dcfce7', LEAF_D, 2.5);
    [[262, 152], [270, 180], [290, 198], [310, 198], [330, 180], [338, 152]].forEach(function (p) { s += circ(p[0], p[1], 6, RED, '#991b1b', 1.5); });
    s += lab(296, 250, 'mặt cắt: chấm đỏ', 'cut end: red dots', { size: 21, weight: 800, fill: RED });
    s += lab(308, 86, 'mạch gỗ', 'xylem', { size: 21, weight: 800, fill: BLUE }) + line(282, 118, 266, 144, MUTED, 2);
    return pic(s, 290);
  })();

  /* Chain E1: two pots in clear bags in the light: A has no leaves (bag nearly dry), B has leaves (drops inside) */
  function bagPot(cx, leaves) {
    var s = pot(cx, 206, 76, 36) + line(cx, 200, cx, 96, STEM, 6) + line(cx, 160, cx - 24, 138, STEM, 4) + line(cx, 134, cx + 24, 114, STEM, 4);
    if (leaves) s += leaf(cx, 170, cx - 46, 154, 10) + leaf(cx - 24, 138, cx - 60, 116, 10) + leaf(cx + 24, 114, cx + 58, 96, 10) + leaf(cx, 150, cx + 46, 136, 10) + leaf(cx, 100, cx - 22, 80, 8) + leaf(cx, 100, cx + 22, 80, 8);
    s += '<ellipse cx="' + cx + '" cy="' + 134 + '" rx="76" ry="62" fill="#e0f2fe" fill-opacity="0.3" stroke="#64748b" stroke-width="2"/>' + line(cx - 10, 196, cx + 10, 196, '#334155', 4);
    if (leaves) [[-56, 108], [-40, 90], [52, 120], [60, 150], [-62, 150], [40, 176], [-34, 182], [20, 80], [-14, 76]].forEach(function (p) { s += circ(cx + p[0], p[1], 4, '#93c5fd', VAP_D, 1.2); });
    return s;
  }
  var picBag = pic(
    sun(200, 40, 16) +
    bagPot(98, false) + bagPot(302, true) +
    lab(98, 268, 'A: ngắt hết lá', 'A: no leaves', { size: 21, weight: 800, fill: INK }) +
    lab(302, 268, 'B: còn lá', 'B: with leaves', { size: 21, weight: 800, fill: INK }) +
    lab(98, 322, 'túi gần như khô', 'bag nearly dry', { size: 21, weight: 800, fill: MUTED }) +
    lab(302, 322, 'túi đọng nước', 'drops in bag', { size: 21, weight: 800, fill: BLUE }), 360);

  /* Chain E2: an open stoma on a sunny leaf: vapour leaves carrying heat, CO2 comes in */
  var picCooling = pic(
    sun(40, 42, 16) +
    leaf(60, 214, 340, 130, 40) +
    circ(216, 170, 40, '#f0fdf4', '#475569', 2.5) + stoma(216, 170, 0.7, true) +
    puff(246, 126, 8) + puff(266, 108, 9) + puff(290, 92, 10) + heat(318, 118) + heat(336, 102) +
    arr(108, 150, 190, 166, CO2, 5) + lab(84, 112, 'CO₂ vào', 'CO₂ in', { size: 21, weight: 800, fill: CO2 }) +
    lab(246, 36, 'hơi nước mang nhiệt đi', 'vapour carries heat', { size: 21, weight: 800, fill: VAP_D }) +
    lab(200, 256, 'lá không bị quá nóng', 'leaf stays cool', { size: 21, weight: 800, fill: LEAF_D }), 296);

  /* Chain E3: what makes transpiration stronger: sun, dry air, wind; dark or dry soil closes the stomata */
  var picFactors = (function () {
    var s = lab(200, 30, 'Lá thoát hơi nước mạnh khi', 'Stronger vapour loss when', { size: 21, weight: 800, fill: INK });
    s += rect(10, 72, 120, 138, '#fff', '#cbd5e1', 14) + rect(140, 72, 120, 138, '#fff', '#cbd5e1', 14) + rect(270, 72, 120, 138, '#fff', '#cbd5e1', 14);
    s += sun(70, 114, 18) + lab(70, 172, 'nắng', 'sunny', { size: 21, weight: 800, fill: INK });
    /* dry air: cracked ground and a hot haze */
    s += line(166, 130, 234, 130, SOIL_D, 3) + path('M180,130 l6,8 l-3,7 M214,130 l-5,9 l4,6', null, SOIL_D, 2) + heat(186, 118) + heat(200, 114) + heat(214, 118);
    s += lab(200, 172, 'trời khô', 'dry air', { size: 21, weight: 800, fill: INK });
    s += path('M290,106 q25,-12 50,0 q20,10 34,-2', null, MUTED, 4) + path('M286,124 q30,-12 60,0 q16,8 26,-2', null, MUTED, 4) + path('M296,142 q22,-10 44,0', null, MUTED, 4);
    s += lab(330, 172, 'có gió', 'windy', { size: 21, weight: 800, fill: INK });
    s += rect(10, 224, 380, 124, '#fee2e2', RED, 14);
    s += lab(200, 254, 'Đa số cây: đêm hoặc đất khô', 'Most plants: night or dry soil', { size: 21, weight: 800, fill: RED });
    s += lab(200, 310, 'khí khổng thường đóng', 'stomata usually close', { size: 21, weight: 800, fill: RED });
    return pic(s, 360);
  })();

  /* Summary map: the whole lesson in one picture (400 wide so labels stay readable on a phone) */
  var figMap = (function () {
    function cell(x, y, w, h, inner, name, desc, color) {
      return rect(x, y, w, h, '#fff', color, 16) + inner +
        lab(x + w / 2, y + h - 92, name.vi, name.en, { size: 21, weight: 800, fill: color }) +
        lab(x + w / 2, y + h - 40, desc.vi, desc.en, { size: 21, weight: 700, fill: INK });
    }
    var s = '<svg viewBox="0 0 400 820" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="820" fill="#f8fafc"/>' +
      '<g stroke="#94a3b8" stroke-width="4" fill="none"><path d="M200,124 L100,142"/><path d="M200,124 L300,142"/><path d="M200,124 L200,626"/></g>';
    /* 1 stomata: CO2 in, O2 out */
    s += cell(8, 142, 184, 226, stoma(104, 196, 0.75, true) + arr(44, 232, 92, 204, CO2, 4) + arr(118, 188, 150, 168, O2, 4) +
      lab(32, 246, 'CO₂', 'CO₂', { size: 21, weight: 800, fill: CO2 }) + lab(152, 174, 'O₂', 'O₂', { size: 21, weight: 800, fill: O2, anchor: 'start' }),
      q('Khí khổng', 'Stomata'), q('CO₂ vào, O₂ ra', 'CO₂ in, O₂ out'), LEAF_D);
    /* 2 root hairs: water and minerals in */
    var rh = rect(216, 152, 96, 100, SOIL, null, 8) + rect(312, 152, 62, 100, '#fef3c7', ROOT_D, 0) + rect(344, 152, 14, 100, XYL, BLUE, 0);
    [170, 202, 234].forEach(function (y) { rh += line(314, y, 262, y, ROOT_D, 8) + line(314, y, 263, y, '#fef3c7', 4); });
    rh += arr(226, 202, 342, 202, BLUE, 4) + arr(351, 246, 351, 160, BLUE, 4);
    s += cell(208, 142, 184, 226, rh, q('Lông hút', 'Root hairs'), q('nước, khoáng', 'water, minerals'), ROOT_D);
    /* 3 xylem: water up */
    s += cell(8, 382, 184, 226, leaf(100, 408, 148, 398, 8) + leaf(100, 408, 52, 398, 8) + rect(88, 404, 24, 66, XYL, BLUE, 6) + arr(100, 464, 100, 412, BLUE, 6) +
      path('M100,470 L82,484 M100,470 L118,484 M100,470 L100,486', null, ROOT_D, 3),
      q('Mạch gỗ', 'Xylem'), q('nước đi lên', 'water goes up'), BLUE);
    /* 4 phloem: organic matter from the leaf to where it is used */
    s += cell(208, 382, 184, 226, leaf(300, 406, 246, 398, 9) + rect(288, 400, 24, 84, PHL, ORANGE, 6) + arr(300, 408, 300, 478, ORANGE, 6) +
      line(312, 474, 326, 474, ORANGE, 5) + '<ellipse cx="348" cy="474" rx="22" ry="12" fill="#c2410c" stroke="#7c2d12" stroke-width="2"/>',
      q('Mạch rây', 'Phloem'), q('chất hữu cơ', 'organic matter'), ORANGE);
    /* 5 transpiration: pull and cooling */
    s += cell(8, 622, 384, 186, leaf(60, 686, 190, 654, 14) + puff(206, 658, 7) + puff(226, 648, 8) + puff(248, 640, 9) + heat(272, 666) +
      arr(330, 700, 330, 636, RED, 5),
      q('Thoát hơi nước', 'Transpiration'), q('kéo nước lên, làm mát lá', 'pulls water up, cools leaf'), VAP_D);
    s += rect(46, 12, 308, 114, '#dcfce7', LEAF_D, 18) +
      lab(200, 44, 'CÂY TRAO ĐỔI CHẤT', 'EXCHANGE IN PLANTS', { size: 22, weight: 800, fill: LEAF_D }) +
      lab(200, 94, 'khí, nước, chất khoáng', 'gases, water, minerals', { size: 21, weight: 800, fill: INK });
    return s + '</svg>';
  })();

  /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.4 "Matter Cycling and Photosynthesis", CC BY-NC 4.0; words and pictures our own) */
  /* practice: two equal tubes, water at the same start level (y = 108); twig A keeps 6 leaves, twig B keeps 2 (two thirds cut: 4 stubs). */
  var TUBE = { top: 86, bottom: 204, water: 108 };
  var TWIG_LEAVES = [[38, -1], [46, 1], [56, -1], [64, 1], [74, -1], [82, 1]];   // [y of the leaf base, side]
  function twigTube(cx, keep) {
    var s = rect(cx - 20, TUBE.top, 40, TUBE.bottom - TUBE.top, '#f1f5f9', '#475569', 6) +
      '<rect class="tube-water" x="' + (cx - 18) + '" y="' + TUBE.water + '" width="36" height="' + (TUBE.bottom - 2 - TUBE.water) + '" rx="4" fill="' + XYL + '"/>' +
      line(cx - 18, TUBE.water, cx + 18, TUBE.water, VAP_D, 3);
    for (var y = TUBE.water + 16; y < TUBE.bottom; y += 16) s += line(cx - 20, y, cx - 12, y, '#475569', 2);
    s += line(cx, TUBE.bottom - 10, cx, 24, STEM, 5);
    TWIG_LEAVES.forEach(function (l, i) {
      s += i < TWIG_LEAVES.length - keep ? line(cx, l[0], cx + l[1] * 9, l[0] - 5, LEAF_D, 4) + '<circle class="cut" cx="' + (cx + l[1] * 9) + '" cy="' + (l[0] - 5) + '" r="2.5" fill="#fef3c7" stroke="' + LEAF_D + '" stroke-width="1.5"/>'
        : leaf(cx, l[0], cx + l[1] * 44, l[0] - 16, 9);
    });
    return s + lab(cx + 42, TUBE.water + 8, '?', '?', { size: 26, weight: 800, fill: RED });
  }
  var picCutLeaves = pic(
    twigTube(105, 6) + twigTube(295, 2) +
    lab(105, 240, 'Cành A: đủ lá', 'Twig A: all leaves', { size: 21, weight: 800, fill: INK }) +
    lab(295, 240, 'Cành B: ít lá', 'Twig B: few leaves', { size: 21, weight: 800, fill: INK }), 280);

  /* Added 11/12/2026 (Tự soạn theo nội dung bài; words and pictures our own) */
  /* apply: a sweet potato bed with most tips and leaves picked (stubs), a basket of picked tips, and a dashed tuber with "?" underground. */
  var picSweetPotato = pic(
    rect(0, 128, 400, 168, '#e7c58f', null, 0) + line(0, 128, 400, 128, SOIL_D, 2.5) +
    path('M30,126 Q70,116 110,124 Q150,132 190,122 Q230,114 270,124', null, '#65a30d', 5) +
    [60, 100, 150, 230, 255].map(function (x) { return line(x, 124, x + 4, 104, '#65a30d', 4) + circ(x + 4, 104, 3, '#fef3c7', LEAF_D, 1.5); }).join('') +
    leaf(126, 128, 118, 88, 13) + leaf(200, 122, 214, 86, 13) +
    path('M300,92 L380,92 L368,128 L312,128 Z', '#d97706', '#92400e', 2.5) + line(306, 104, 374, 104, '#92400e', 2) + line(309, 116, 371, 116, '#92400e', 2) +
    leaf(318, 92, 300, 60, 9) + leaf(336, 92, 338, 54, 9) + leaf(354, 92, 372, 62, 9) +
    lab(150, 32, 'Hái nhiều ngọn, lá', 'Many tips, leaves picked', { size: 21, weight: 800, fill: INK }) +
    path('M190,128 Q188,150 196,166', null, ROOT_D, 3) +
    '<ellipse class="tuber-unknown" cx="206" cy="190" rx="48" ry="22" transform="rotate(12 206 190)" fill="#fed7aa" fill-opacity="0.4" stroke="#7c2d12" stroke-width="2.5" stroke-dasharray="7 5"/>' +
    lab(206, 192, '?', '?', { size: 26, weight: 800, fill: RED }) +
    lab(200, 254, 'Củ dưới đất: ?', 'Underground tuber: ?', { size: 21, weight: 800, fill: '#7c2d12' }), 296);

  /* practice p-photo: a tomato greenhouse at midnight, lamp off, CO2 pumped in; no stomata and no result drawn */
  var picNightHouse = pic(
    rect(12, 12, 376, 196, '#1e293b', null, 12) + circ(350, 46, 16, '#fde047') + circ(358, 41, 14, '#1e293b') +
    path('M112,190 L112,98 L196,48 L280,98 L280,190 Z', '#334155', '#94a3b8', 3) + line(112, 98, 280, 98, '#94a3b8', 2) +
    line(196, 50, 196, 68, '#94a3b8', 2) + path('M182,82 A14,14 0 0 1 210,82 Z', '#64748b', '#94a3b8', 2) +
    [170, 236].map(function (x) { return line(x, 184, x, 118, STEM, 4) + leaf(x, 156, x - 24, 144, 6) + leaf(x, 146, x + 24, 134, 6) + leaf(x, 126, x - 20, 112, 5) + circ(x + 9, 166, 6, '#ef4444', '#991b1b', 1.5) + circ(x - 9, 172, 6, '#ef4444', '#991b1b', 1.5); }).join('') +
    line(112, 188, 280, 188, SOIL_D, 5) +
    line(24, 152, 88, 152, '#94a3b8', 9) + arr(96, 152, 140, 152, '#cbd5e1', 4) + lab(56, 134, 'CO₂', 'CO₂', { size: 22, weight: 800, fill: '#e2e8f0' }) +
    circ(336, 132, 24, '#ffedd5', '#ea580c', 2) + lab(336, 141, '?', '?', { size: 26, weight: 800, fill: ORANGE }) +
    lab(200, 236, 'Nửa đêm, đèn tắt', 'Midnight, lamps off', { size: 22, weight: 800, fill: INK }), 274);

  KL.registerLesson({
    id: 'b7-plant-transport',
    version: 8,
    minutes: 40,
    summary: q('Cây không có tim, vậy sao nước từ đất leo được lên tận ngọn? Lá “thở” qua đâu, và đường do lá làm ra đi xuống củ bằng cách nào?',
      'A plant has no heart, so how does water from the soil climb to the very top? How does a leaf "breathe", and how does the sugar it makes get down to a tuber?'),

    terms: [
      { vi: 'khí khổng', en: 'stoma (plural: stomata)', note: q('lỗ rất nhỏ ở lá, nằm giữa hai tế bào hình hạt đậu', 'a tiny opening in a leaf, between two bean-shaped cells') },
      { vi: 'tế bào khí khổng', en: 'guard cell', note: q('hai tế bào hình hạt đậu, trương nước thì khí khổng mở', 'the two bean-shaped cells; when they swell with water the stoma opens') },
      { vi: 'trao đổi khí', en: 'gas exchange', note: q('lấy O₂ hoặc CO₂ vào, thải CO₂ hoặc O₂ ra', 'taking in O₂ or CO₂ and giving out CO₂ or O₂') },
      { vi: 'khuếch tán', en: 'diffusion', note: q('chất tự đi từ nơi nhiều sang nơi ít', 'a substance spreading from where there is more to where there is less') },
      { vi: 'lông hút', en: 'root hair', note: q('tế bào biểu bì của rễ mọc dài ra, hút nước và chất khoáng', 'an outer root cell grown long; it takes in water and minerals') },
      { vi: 'mạch gỗ', en: 'xylem', note: q('dẫn nước và chất khoáng từ rễ lên thân, lá (dòng đi lên)', 'carries water and minerals from the root up to the stem and leaves (the upward stream)') },
      { vi: 'mạch rây', en: 'phloem', note: q('dẫn chất hữu cơ từ lá tới nơi cần dùng hoặc dự trữ (dòng đi xuống)', 'carries organic matter from the leaves to where it is used or stored (the downward stream)') },
      { vi: 'thoát hơi nước', en: 'transpiration', note: q('nước ra khỏi lá ở dạng hơi, chủ yếu qua khí khổng', 'water leaving the leaves as vapour, mostly through the stomata') },
      { vi: 'chất khoáng', en: 'mineral nutrients', note: q('như N, P, K, cây hút từ đất khi chất khoáng hoà tan trong nước', 'such as N, P, K; a plant takes them from the soil when they are dissolved in water') },
      { vi: 'chất hữu cơ', en: 'organic matter', note: q('chất do lá tạo ra khi quang hợp, như glucose', 'what the leaves make in photosynthesis, such as glucose') },
      { vi: 'trương nước', en: 'swollen with water (turgid)' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Lá thoát hơi nước; tưới nước, bón phân cho đúng', en: 'Leaves give off water; watering and fertilising well' },
        url: 'https://www.youtube.com/watch?v=8rUvSt-nslM' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Rễ hút nước, mạch gỗ đưa nước lên lá', en: 'Roots take up water, xylem carries it to the leaves' },
        url: 'https://www.youtube.com/watch?v=Tbqrfg4ujX0' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn ', verified: '2026-12-16',
        title: { vi: 'Tóm tắt: mạch gỗ, mạch rây và khí khổng', en: 'Summary: xylem, phloem and stomata' },
        url: 'https://www.youtube.com/watch?v=MRBzhqMFKsI' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Thoát hơi nước, mạch gỗ và mạch rây (tiếng Anh)', 'Transpiration, xylem and phloem (English)'),
        url: search('transpiration xylem phloem explained for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Khí khổng mở và đóng thế nào (tiếng Anh)', 'How stomata open and close (English)'),
        url: search('how stomata open and close guard cells') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Con lấy một túi nylon trong suốt, trùm kín một cành nhiều lá của chậu cây, buộc chặt miệng túi rồi để chậu cây ngoài nắng.',
          'You put a clear plastic bag over a leafy branch of a potted plant, tie the bag tightly shut and leave the plant in the sun.'),
        figure: { svg: figHook,
          alt: q('Chậu cây có một cành lá trùm kín trong túi nylon trong suốt, buộc chặt miệng túi dưới nắng. Bên cạnh ghi 30 phút sau và dấu hỏi.',
            'A potted plant with a leafy branch sealed inside a clear plastic bag, tied at the bottom. The sun is shining. Beside it: 30 minutes later, a question mark.') },
        prompt: q('Khoảng 30 phút sau, mặt trong của túi sẽ thế nào?', 'About 30 minutes later, what will the inside of the bag look like?'),
        options: [
          { text: q('Vẫn khô ráo, vì nước chỉ nằm ở rễ và thân', 'Still dry, because water stays in roots and stem') },
          { text: q('Mờ hơi nước và đọng nhiều giọt nước nhỏ', 'Misty inside, with many tiny water drops') },
          { text: q('Phồng căng lên vì lá thải rất nhiều khí', 'Puffed up tight as leaves give off lots of gas') }
        ],
        answer: 1,
        reveal: q('Mặt trong túi mờ đi và đọng nước. Nước ấy đi từ đất vào rễ, theo thân lên lá, rồi ra khỏi lá ở dạng hơi qua những lỗ rất nhỏ gọi là **khí khổng**. Hơi nước gặp túi thì ngưng tụ thành giọt.',
          'The inside of the bag turns misty and gets drops of water. That water went from the soil into the root, up the stem to the leaves, then left the leaves as vapour through tiny openings called **stomata**. The vapour turns back into drops on the bag.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Đây là một cây đang mọc. Vòng tròn bên phải phóng to một **khí khổng** trên lá. Con đổi ánh sáng, nước trong đất, không khí và gió, rồi xem khí khổng, dòng nước trong thân và hơi nước thoát ra thay đổi thế nào.',
          'Here is a growing plant. The circle on the right zooms in on one **stoma** of a leaf. Change the light, the water in the soil, the air and the wind, then watch how the stomata, the stream of water in the stem and the vapour leaving the leaf change.'),
        widget: 'b7-plant-transport/water-path',
        tasks: [
          { id: 'sun-open', auto: true, text: q('Cho trời nắng và tưới đủ nước. Khí khổng mở thế nào?', 'Make it sunny and water the soil well. How do the stomata open?') },
          { id: 'dark-close', auto: true, text: q('Chuyển sang ban đêm. Dòng nước trong thân thay đổi ra sao?', 'Switch to night. What happens to the stream of water in the stem?') },
          { id: 'dry-wilt', auto: true, text: q('Để đất khô. Khí khổng và lá thế nào? CO₂ còn vào được lá không?', 'Let the soil dry out. What happens to the stomata and the leaves? Can CO₂ still get in?') },
          { id: 'most', auto: true, text: q('Tìm điều kiện làm lá thoát hơi nước mạnh nhất.', 'Find the conditions that make the leaves give off the most vapour.') },
          { id: 'path', auto: true, text: q('Bấm “Theo một giọt nước” để đi hết các chặng, từ đất ra khỏi lá.', 'Tap "Follow one drop" to go through every stage, from the soil out of the leaf.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Ở bước 2, con thấy nước đi từ đất vào rễ, lên thân, tới lá rồi bay ra qua khí khổng. Bây giờ ta xem cây cần nước để làm gì và nước đi theo đường nào.',
            'In step 2 you saw water go from the soil into the root, up the stem to the leaf, then out through the stomata. Now let us see what a plant needs water for, and which way the water travels.') },
          { type: 'chain', title: q('Cây cần nước và chất khoáng để làm gì?', 'What does a plant need water and minerals for?'), items: [
            { svg: picWaterRole,
              alt: q('Bốn ô gồm tế bào chứa đầy nước, chiếc lá dưới nắng cần nước để quang hợp, giọt nước hoà tan rồi chở các hạt chất đi, và lá toả hơi nước mang nhiệt đi.',
                'Four rows: a cell full of water; a leaf in the sun that needs water for photosynthesis; a drop of water with dissolved specks being carried along; a leaf giving off vapour that carries heat away.'),
              text: q('Nước tạo nên phần lớn tế bào, là nguyên liệu quang hợp, hoà tan và chở các chất, giúp điều hoà nhiệt độ.',
                'Water makes up most of every cell, is a raw material of photosynthesis, dissolves and carries substances, and helps keep the temperature right.') },
            { svg: picMinerals,
              alt: q('Hai chậu cây. Cây đủ chất khoáng cao, lá xanh. Cây thiếu nitrogen thấp, lá vàng. Dưới ghi: phân bón đạm (N), lân (P), kali (K).',
                'Two potted plants. The one with all the minerals is tall with green leaves. The one lacking nitrogen is small with yellow leaves. Below: fertilisers give N, P and K.'),
              text: q('Cây lấy chất khoáng như N, P, K từ đất. Thiếu nitrogen, cây chậm lớn và lá vàng, nên người ta bón phân.',
                'A plant takes minerals such as N, P and K from the soil. Without enough nitrogen it grows slowly and its leaves turn yellow, so farmers add fertiliser.') }
          ] },
          { type: 'chain', title: q('Khí khổng là cửa ra vào của lá', 'Stomata: the doors of a leaf'), items: [
            { svg: picStoma,
              alt: q('Hình phóng to một khí khổng gồm hai tế bào hình hạt đậu áp sát nhau, ở giữa là lỗ khí. Thành trong dày, thành ngoài mỏng.',
                'One stoma, zoomed in: two bean-shaped guard cells pressed together with a pore between them. The inner wall is thick, the outer wall is thin.'),
              text: q('Khí khổng gồm hai tế bào hình hạt đậu nằm áp sát nhau. Thành trong dày, thành ngoài mỏng.',
                'A stoma is made of two bean-shaped guard cells pressed together. Their inner wall is thick and their outer wall is thin.') },
            { svg: picGas,
              alt: q('Hai khí khổng. Khi quang hợp (cần ánh sáng), CO₂ đi vào và O₂ đi ra. Khi hô hấp, O₂ đi vào và CO₂ đi ra. Cây hô hấp cả ngày lẫn đêm, nhưng ở đa số cây, khí khổng thường đóng vào ban đêm.',
                'Two stomata. In photosynthesis (needs light): CO₂ goes in, O₂ comes out. In respiration: O₂ goes in, CO₂ comes out. A plant respires day and night, but in most plants the stomata usually close at night.'),
              text: q('Khi quang hợp, CO₂ vào lá còn O₂ ra. Khi hô hấp thì ngược lại. Các khí đi qua khí khổng bằng khuếch tán.',
                'In photosynthesis CO₂ goes into the leaf and O₂ comes out. In respiration it is the other way round. The gases pass through the stomata by diffusion.') },
            { svg: picOpenClose,
              alt: q('Bên trái, khí khổng có nước bao quanh nên hai tế bào trương lên, lỗ khí mở. Bên phải, hai tế bào xẹp xuống nên lỗ khí khép lại.',
                'Left: a stoma with water drops around it; the two cells are swollen and the pore is open. Right: the two cells are limp and the pore is shut.'),
              text: q('Đủ nước và có ánh sáng, tế bào khí khổng trương lên, khí khổng mở. Thiếu nước, tế bào xẹp, khí khổng khép lại.',
                'With enough water and light, the guard cells swell and the stoma opens. Short of water, the cells go limp and the stoma closes.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Khí khổng lúc nào cũng mở.”** Sai. Ở đa số cây, khí khổng mở khi có ánh sáng và đủ nước, còn thiếu nước hoặc ban đêm thường đóng (riêng vài cây sa mạc như xương rồng mở vào ban đêm).',
            '**"Stomata are always open."** Wrong. In most plants stomata open in light with enough water and usually close when dry or at night (a few desert plants like cactus open at night).') },
          { type: 'check', question: { id: 'c-noon', type: 'mcq',
            prompt: q('Dưới kính hiển vi, khí khổng trên mảnh lá đang mở. Nhỏ nước muối đặc lên, nước trong tế bào khí khổng bị rút bớt ra ngoài. Khí khổng sẽ thế nào?', 'Under a microscope, the stomata on a piece of leaf are open. Strong salt water is added and draws water out of the guard cells. What will the stomata do?'),
            options: [
              { text: q('Mở rộng hơn, vì nước muối làm lỗ khí giãn ra', 'Open wider, as salt water stretches the pore'),
                feedback: q('Lỗ khí rộng hay hẹp là do hai tế bào bên cạnh trương hay xẹp.', 'The pore’s width depends on whether the two cells beside it swell or go limp.') },
              { text: q('Khép lại, vì hai tế bào hạt đậu bị xẹp xuống', 'Become closed, as the two guard cells go limp'), correct: true,
                feedback: q('Đúng. Giống khi cây thiếu nước, dù lá đang có đủ sáng.', 'Right. It is like a plant short of water, even in good light.') },
              { text: q('Giữ nguyên, vì vẫn còn ánh sáng chiếu vào lá', 'Stay the same, as light still shines on the leaf'),
                feedback: q('Có sáng vẫn chưa đủ, tế bào khí khổng còn phải giữ được nước.', 'Light is not enough; the guard cells must also keep their water.') }
            ],
            explain: q('Khí khổng mở nhờ hai tế bào căng nước. Mất nước vì đất khô hay vì nước muối thì kết quả như nhau.', 'Stomata open when the two cells are full of water. Losing it to dry soil or to salt water gives the same result.') } },
          { type: 'chain', title: q('Nước đi từ đất lên lá', 'Water travels from the soil to the leaves'), items: [
            { svg: picRootHair,
              alt: q('Đất có hạt đất bọc nước. Lông hút của rễ chìa vào đất. Mũi tên xanh đi từ đất vào lông hút, qua vỏ rễ, tới mạch gỗ rồi đi lên.',
                'Soil grains coated with water. Root hairs reach into the soil. A blue arrow goes from the soil into a root hair, across the root cortex, into the xylem and then up.'),
              text: q('Nước và chất khoáng hoà tan trong đất vào lông hút, qua vỏ rễ rồi tới mạch gỗ của rễ.',
                'Water and minerals dissolved in the soil go into the root hairs, across the root cortex and into the xylem of the root.') },
            { svg: picXylemUp,
              alt: q('Hình một cây có mạch gỗ màu xanh chạy liền từ rễ qua thân lên lá, các mũi tên bên trong đều chỉ lên.',
                'A plant: the blue xylem runs all the way from the root through the stem to the leaves, and the arrows inside it all point up.'),
              text: q('Mạch gỗ nối liền từ rễ qua thân lên lá. Nước và chất khoáng đi lên theo mạch gỗ, gọi là dòng đi lên.',
                'The xylem runs from the root through the stem to the leaves. Water and minerals go up it: this is the upward stream.') },
            { svg: picPull,
              alt: q('Cột giọt nước nối nhau trong mạch gỗ từ đất lên lá. Ở lá, hơi nước bay ra, còn mũi tên đỏ chỉ lên cho thấy nước bị kéo lên.',
                'A column of linked water drops in the xylem from the soil to a leaf. At the leaf, vapour floats away. A red arrow points up: pulled up.'),
              text: q('Cây không có tim. Hơi nước thoát ra ở lá kéo cột nước trong mạch gỗ đi lên, như khi con hút ống hút.',
                'A plant has no heart. Vapour leaving the leaves pulls the column of water up the xylem, like when you suck on a straw.') }
          ] },
          { type: 'chain', title: q('Hai dòng ngược chiều trong thân', 'Two streams going opposite ways in the stem'), items: [
            { svg: picTwoFlows,
              alt: q('Cây cắt dọc. Trong thân có mạch gỗ màu xanh với mũi tên đi lên và mạch rây màu cam với mũi tên đi xuống tới củ.',
                'A plant cut lengthwise. In the stem, the blue xylem has arrows going up and the orange phloem has arrows going down to a tuber.'),
              text: q('Chất hữu cơ do lá tạo ra đi theo mạch rây tới nơi cần dùng hay nơi dự trữ (củ, quả, hạt).',
                'The organic matter made by the leaves travels in the phloem to where it is used or stored (tubers, fruits, seeds).') },
            { svg: picCelery,
              alt: q('Cần tây cắm trong cốc nước pha màu đỏ khiến gân lá ngả đỏ. Sau 30–60 phút, mặt cắt ngang cuống hiện các chấm đỏ, đó là mạch gỗ.',
                'Celery standing in red-coloured water; the leaf veins turn red. After 30–60 minutes, the cut end of the stalk shows red dots: the xylem.'),
              text: q('Cắm cần tây vào nước pha màu. Sau 30–60 phút, lá ngả màu, mặt cắt có chấm màu, đó là mạch gỗ chở nước.',
                'Stand celery in coloured water. After 30–60 minutes the leaves change colour and the cut end shows coloured dots: the xylem carrying water.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Nước đi lên thân theo mạch rây.”** Sai. Nước và chất khoáng đi lên theo **mạch gỗ**. Mạch rây chở chất hữu cơ từ lá đi tới các bộ phận khác của cây.',
            '**"Water goes up the stem in the phloem."** Wrong. Water and minerals go up in the **xylem**. The phloem carries organic matter from the leaves to the other parts of the plant.') },
          { type: 'check', question: { id: 'c-tuber', type: 'mcq',
            prompt: q('Củ khoai lang chứa nhiều tinh bột. Chất hữu cơ để làm nên tinh bột ấy từ đâu tới củ, theo mạch nào?',
              'A sweet potato is full of starch. Where does the organic matter for that starch come from, and which vessel brings it?'),
            options: [
              { text: q('Từ đất, theo mạch gỗ đi vào củ', 'From the soil, along the xylem'),
                feedback: q('Đất chỉ cho nước và chất khoáng. Chất hữu cơ do lá tạo ra khi quang hợp.', 'The soil only gives water and minerals. Organic matter is made by the leaves in photosynthesis.') },
              { text: q('Từ lá, theo mạch rây xuống củ', 'From the leaves, down the phloem'), correct: true,
                feedback: q('Chính xác. Lá quang hợp tạo chất hữu cơ, mạch rây chở xuống củ để dự trữ.', 'Exactly. The leaves make organic matter in photosynthesis, and the phloem carries it down to the tuber to be stored.') },
              { text: q('Từ lá, theo mạch gỗ xuống củ', 'From the leaves, down the xylem'),
                feedback: q('Đúng là từ lá, nhưng mạch gỗ chỉ chở nước và chất khoáng đi lên. Con xem lại mạch đi xuống nhé.', 'From the leaves is right, but xylem only carries water and minerals upwards. Check which vessels transport downwards.') }
            ],
            explain: q('Mạch gỗ chở nước và chất khoáng đi lên. Mạch rây chở chất hữu cơ từ lá tới nơi dùng hoặc dự trữ.', 'Xylem: water and minerals going up. Phloem: organic matter from the leaves to where it is used or stored.') } },
          { type: 'chain', title: q('Thoát hơi nước có ích gì?', 'What is transpiration good for?'), items: [
            { svg: picBag,
              alt: q('Hai chậu cây trùm túi nylon ngoài nắng. Chậu A đã ngắt hết lá, túi gần như khô. Chậu B còn lá, túi đọng nhiều giọt nước.',
                'Two potted plants in clear bags in the sun. Pot A has had all its leaves removed and its bag stays nearly dry. Pot B still has its leaves and its bag is covered in drops.'),
              text: q('Hai chậu cây trùm túi nylon ngoài sáng. Chậu ngắt hết lá thì túi gần như khô, chậu còn lá thì túi đọng nước.',
                'Two potted plants in clear bags in the light. The one with no leaves keeps a nearly dry bag; the one with leaves gets drops in its bag.') },
            { svg: picCooling,
              alt: q('Chiếc lá dưới nắng, phóng to một khí khổng đang mở. Hơi nước bay ra mang theo nhiệt, CO₂ đi vào lá.',
                'A leaf in the sun with one open stoma zoomed in. Vapour floats out carrying heat away, and CO₂ goes into the leaf.'),
              text: q('Hơi nước thoát ra mang theo nhiệt, giúp lá không bị quá nóng trong ngày nắng. Khí khổng mở còn cho CO₂ vào lá.',
                'Vapour leaving the leaf carries heat away, so the leaf does not overheat on a sunny day. Open stomata also let CO₂ into the leaf.') },
            { svg: picFactors,
              alt: q('Ba ô nắng, không khí khô và có gió đều làm lá thoát hơi nước mạnh hơn. Ô đỏ dưới cùng cho thấy ở đa số cây, khí khổng thường đóng vào ban đêm hoặc khi đất khô.',
                'Three boxes: sunny, dry air and windy all make leaves give off more vapour. A red box below: in most plants the stomata usually close at night or in dry soil.'),
              text: q('Trời nắng, không khí khô, có gió thì lá thoát hơi nước mạnh, nên những ngày khô hanh cần tưới nhiều nước cho cây.',
                'Sun, dry air and wind make leaves give off a lot of vapour, so on hot, dry days plants need more water.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Thoát hơi nước là phí nước, cây không cần.”** Sai. Thoát hơi nước là lực kéo nước và chất khoáng từ rễ lên lá, giúp lá không quá nóng, và khi khí khổng mở thì CO₂ mới vào được lá.',
            '**"Transpiration wastes water; the plant does not need it."** Wrong. Transpiration is the pull that lifts water and minerals from the root to the leaves, it stops the leaves overheating, and only when the stomata are open can CO₂ get in.') },
          { type: 'callout', kind: 'warning', text: q('Làm thí nghiệm cần tây thì nhờ bố mẹ cắt bằng dao. Không nếm nước pha màu. Túi nylon chỉ trùm lên cây, không trùm lên đầu, và tháo túi ra sau khi xem xong.',
            'For the celery experiment, ask a parent to do the cutting with a knife. Do not taste the coloured water. Put plastic bags only over plants, never over your head, and take the bag off when you have finished looking.') },
          { type: 'callout', kind: 'model', text: q('Mô phỏng ở bước 2 đã đơn giản hoá. Số trong đó là đơn vị tương đối, khí khổng chỉ có ba mức: đóng, mở hé, mở rộng. Thật ra khi khí khổng đóng, vẫn có một ít hơi nước thoát qua mặt lá.',
            'The simulation in step 2 is simplified. Its numbers are relative units, and the stomata have just three settings: closed, partly open, wide open. In real leaves a little vapour still escapes through the leaf surface when the stomata are closed.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ: CÂY TRAO ĐỔI CHẤT (khí, nước, chất dinh dưỡng) ở trên cùng. Năm ô: khí khổng cho CO₂ vào, O₂ ra; lông hút hút nước và chất khoáng; mạch gỗ đưa nước đi lên; mạch rây đưa chất hữu cơ đi nuôi cây; thoát hơi nước kéo nước lên và làm mát lá.',
            'Diagram: EXCHANGE IN PLANTS (gases, water and nutrients) at the top. Five boxes: stomata let CO₂ in and O₂ out; root hairs take in water and minerals; the xylem carries water up; the phloem carries organic matter to feed the plant; transpiration pulls water up and cools the leaf.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picGas, alt: q('Quang hợp: CO₂ vào, O₂ ra. Hô hấp: O₂ vào, CO₂ ra.', 'Photosynthesis: CO₂ in, O₂ out. Respiration: O₂ in, CO₂ out.'),
            text: q('Khí khổng là cửa cho CO₂, O₂ và hơi nước ra vào lá.', 'Stomata are the doors for CO₂, O₂ and water vapour.') },
          { svg: picOpenClose, alt: q('Đủ nước thì khí khổng mở. Thiếu nước thì khí khổng đóng.', 'Enough water: stomata open. Too little water: stomata shut.'),
            text: q('Khí khổng mở khi có ánh sáng và đủ nước, đóng khi thiếu nước.', 'Stomata open with light and enough water, and close when water is short.') },
          { svg: picRootHair, alt: q('Đất → lông hút → vỏ rễ → mạch gỗ.', 'Soil → root hair → cortex → xylem.'),
            text: q('Lông hút hút nước và chất khoáng hoà tan từ đất vào rễ.', 'Root hairs take water and dissolved minerals from the soil into the root.') },
          { svg: picTwoFlows, alt: q('Mạch gỗ có mũi tên xanh đi lên. Mạch rây có mũi tên cam đi xuống củ.', 'Xylem: blue arrows going up. Phloem: orange arrows going down to the tuber.'),
            text: q('Mạch gỗ đưa nước lên, mạch rây đưa chất hữu cơ từ lá đi.', 'The xylem carries water up; the phloem carries organic matter from the leaves.') },
          { svg: picPull, alt: q('Hơi nước ra khỏi lá kéo cột nước đi lên.', 'Vapour leaving the leaf pulls the water column up.'),
            text: q('Thoát hơi nước kéo dòng nước đi lên và làm mát lá.', 'Transpiration pulls the water up and cools the leaves.') },
          { svg: picMinerals, alt: q('Cây đủ chất khoáng xanh tốt, cây thiếu nitrogen lá vàng.', 'With all minerals the plant is green; lacking nitrogen, its leaves are yellow.'),
            text: q('Cây cần chất khoáng từ đất; thiếu nitrogen thì lá vàng, chậm lớn.', 'Plants need minerals from the soil; without nitrogen, leaves yellow and growth slows.') }
        ],
        links: [
          { lesson: 'b7-photosynthesis', note: q('Ở bài Quang hợp, lá cần nước và carbon dioxide để tạo ra glucose và oxygen. Bài này cho thấy nước từ rễ theo mạch gỗ lên lá, CO₂ vào lá qua khí khổng, còn chất hữu cơ lá làm ra theo mạch rây đi nuôi cả cây.',
            'In the Photosynthesis lesson, a leaf needs water and carbon dioxide to make glucose and oxygen. This lesson shows how water comes up from the root in the xylem, CO₂ gets in through the stomata, and the organic matter the leaf makes travels in the phloem to feed the whole plant.') },
          { lesson: 'b7-respiration', note: q('Cây hô hấp cả ngày lẫn đêm, lấy O₂ vào và thải CO₂ ra. Ban ngày khí đi qua khí khổng. Ở đa số cây, khí khổng thường đóng vào ban đêm.',
            'A plant respires day and night, taking O₂ in and giving CO₂ out. By day the gases pass through the stomata. In most plants the stomata usually close at night.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-path', type: 'order', kind: 'explain',
            prompt: q('Phân đạm rải xuống ruộng lúa có chứa nitrogen. Ở lá, nitrogen góp phần tạo chất hữu cơ. Xếp 6 chặng nitrogen đi từ ruộng tới hạt lúa.', 'Nitrogen fertiliser is spread on a rice field. In the leaves, nitrogen helps make organic matter. Order the 6 stages nitrogen takes from the field to a rice grain.'),
            items: [
              { text: q('Nằm trong nước của đất ruộng', 'Sits in the water of the field soil') },
              { text: q('Vào lông hút của rễ', 'Enters a root hair') },
              { text: q('Theo mạch gỗ lên thân', 'Rises in the stem xylem') },
              { text: q('Tới lá, góp vào chất hữu cơ', 'Reaches a leaf, joins organic matter') },
              { text: q('Theo mạch rây rời khỏi lá', 'Leaves the leaf in the phloem') },
              { text: q('Nằm lại trong hạt lúa', 'Stays stored in a rice grain') }
            ],
            wrongFeedback: q('Con xét hai điều: chất trong đất vào cây qua bộ phận nào, và mạch nào đi lên, mạch nào rời lá?', 'Check two things: which part lets soil substances into the plant, and which vessel goes up, which one leaves the leaf?'),
            explain: q('Đi lên cùng nước theo mạch gỗ. Khi đã thành chất hữu cơ thì rời lá theo mạch rây.', 'It goes up with water in the xylem. Once in organic matter, it leaves the leaf in the phloem.') },

          { id: 'p-vessels', type: 'classify', kind: 'explain',
            prompt: q('Mỗi thứ sau đây đi theo mạch gỗ hay mạch rây?', 'Does each of these travel in the xylem or in the phloem?'),
            buckets: [
              { id: 'xylem', label: q('Mạch gỗ', 'Xylem') },
              { id: 'phloem', label: q('Mạch rây', 'Phloem') }
            ],
            items: [
              { text: q('Nước từ rễ lên lá', 'Water from the root to the leaves'), bucket: 'xylem', feedback: q('Nước đi lên theo mạch gỗ, đó là dòng đi lên.', 'Water goes up in the xylem: the upward stream.') },
              { text: q('Chất khoáng hoà tan trong nước', 'Minerals dissolved in water'), bucket: 'xylem', feedback: q('Chất khoáng hoà tan đi cùng nước, lên theo mạch gỗ.', 'Dissolved minerals travel with the water, up the xylem.') },
              { text: q('Chất hữu cơ từ lá xuống củ cà rốt', 'Organic matter from the leaves to a carrot root'), bucket: 'phloem', feedback: q('Chất hữu cơ do lá làm ra đi theo mạch rây xuống củ cà rốt để dự trữ.', 'Organic matter made by the leaves goes in the phloem to the carrot root to be stored.') },
              { text: q('Chất hữu cơ nuôi quả đang lớn', 'Organic matter feeding a growing fruit'), bucket: 'phloem', feedback: q('Quả cần chất hữu cơ để lớn, mạch rây chở tới từ lá.', 'A fruit needs organic matter to grow, and the phloem brings it from the leaves.') },
              { text: q('Nước màu ngấm lên cành cần tây', 'Coloured water rising in celery'), bucket: 'xylem', feedback: q('Nước màu đi lên cùng đường với nước, để lại các chấm màu ở mạch gỗ.', 'Coloured water takes the same way up as water and leaves coloured dots in the xylem.') },
              { text: q('Chất hữu cơ chuyển tới hạt để dự trữ', 'Organic matter sent to seeds to be stored'), bucket: 'phloem', feedback: q('Hạt là nơi dự trữ, chất hữu cơ tới đó theo mạch rây.', 'Seeds are a store, and organic matter reaches them through the phloem.') }
            ],
            explain: q('Mạch gỗ chở nước và chất khoáng đi lên. Mạch rây chở chất hữu cơ từ lá tới nơi cần dùng hoặc dự trữ.', 'The xylem carries water and minerals up. The phloem carries organic matter from the leaves to where it is used or stored.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Bóc một vòng vỏ quanh cành ổi: mạch rây ở vỏ đứt, mạch gỗ bên trong còn nguyên. Sau đó mép trên phình to. Nam nói: “Nước từ rễ ứ lại.” Nam sai ở đâu?', 'Cutting a ring of bark off a guava branch breaks the bark’s phloem but not the inner xylem. The upper edge then swells. Nam says: “Root water is piling up.” Where is Nam wrong?'),
            options: [
              { text: q('Chỗ phình là chất hữu cơ từ lá đi xuống bị chặn', 'The swelling is organic matter from the leaves, blocked'), correct: true,
                feedback: q('Đúng. Mạch rây đứt nên chất hữu cơ không xuống tiếp được.', 'Right. With the phloem cut, organic matter cannot go further down.') },
              { text: q('Chỗ phình là chất khoáng từ rễ đi lên bị chặn lại', 'The swelling is minerals rising from the roots, blocked'),
                feedback: q('Chất khoáng đi lên theo mạch gỗ, mà mạch gỗ còn nguyên.', 'Minerals rise in the xylem, and the xylem is intact.') },
              { text: q('Chỗ phình là nước từ lá chảy ngược xuống bị chặn', 'The swelling is water flowing back from leaves, blocked'),
                feedback: q('Nước theo mạch gỗ đi lên lá, không chảy ngược xuống.', 'Water goes up the xylem to the leaves; it does not flow back.') }
            ],
            explain: q('Mạch gỗ còn nguyên nên nước vẫn lên lá và lá vẫn xanh. Chỉ dòng chất hữu cơ đi xuống bị chặn.', 'The intact xylem still sends water up, so the leaves stay green. Only the downward stream is blocked.') },

          { id: 'p-night', type: 'mcq', kind: 'what-if',
            prompt: q('Sa mạc ban ngày nóng và khô, ban đêm mát hơn. Xương rồng mở khí khổng vào ban đêm. Nếu cây lại mở khí khổng suốt ban ngày thì điều gì dễ xảy ra?', 'Deserts are hot and dry by day and cooler at night. A cactus opens its stomata at night. If it opened them all day instead, what would probably happen?'),
            options: [
              { text: q('Cây hút thêm được hơi nước từ không khí nóng', 'It would take in extra vapour from the hot air'),
                feedback: q('Hơi nước đi từ trong cây ra không khí khô, không đi ngược vào.', 'Vapour goes out of the plant into dry air, not the other way.') },
              { text: q('Cây thoát nhiều hơi nước hơn nên dễ bị héo', 'It would lose much more vapour and might wilt'), correct: true,
                feedback: q('Đúng. Nắng nóng và không khí khô làm hơi nước thoát ra rất nhanh.', 'Right. Heat and dry air make vapour escape very fast.') },
              { text: q('Cây lấy được CO₂ mà không mất thêm nước', 'It would gain CO₂ without losing extra water'),
                feedback: q('CO₂ và hơi nước đi chung một cửa, nên mở cửa là mất nước.', 'CO₂ and vapour share one door, so opening it costs water.') }
            ],
            explain: q('Mở khí khổng ban đêm giúp xương rồng lấy CO₂ mà mất ít nước hơn. Đa số cây khác thì mở ban ngày.', 'Opening at night lets a cactus take in CO₂ with less water loss. Most other plants open by day.') },

          { id: 'p-waste', type: 'mcq', kind: 'explain',
            prompt: q('Hai lá xoài giống nhau: lá A bôi dầu kín mặt dưới, lá B bôi dầu kín mặt trên. Treo chỗ sáng vài giờ, lá B nhẹ đi nhiều hơn. Vì sao?', 'Two matching mango leaves: leaf A has oil sealing its underside, leaf B has oil sealing its top. After a few hours hanging in the light, B has lost more mass. Why?'),
            options: [
              { text: q('Lớp dầu ở mặt trên đã hút hết nước trong lá B', 'The oil on top soaked up all the water in leaf B'),
                feedback: q('Dầu không hút nước. Dầu chỉ bịt kín mặt lá được bôi.', 'Oil does not soak up water. It only seals the side it covers.') },
              { text: q('Mặt dưới lá B còn hở, nơi có nhiều khí khổng', 'The underside of B is free and has more stomata'), correct: true,
                feedback: q('Đúng. Hơi nước thoát ra chủ yếu qua khí khổng ở mặt dưới.', 'Right. Vapour leaves mostly through the stomata underneath.') },
              { text: q('Mặt trên lá A lấy thêm được nước từ không khí', 'The top of leaf A took in more water from the air'),
                feedback: q('Lá không lấy thêm nước từ không khí. Lá A chỉ mất nước chậm hơn.', 'Leaves do not gain water from the air. Leaf A just loses it more slowly.') }
            ],
            explain: q('Đa số cây có nhiều khí khổng ở mặt dưới lá, như con đã học ở bài Quang hợp.', 'Most plants have more stomata on the underside, as you learned in Photosynthesis.') },

          { id: 'p-weather', type: 'mcq', kind: 'predict',
            prompt: q('Giả sử ba chậu húng quế như nhau, đủ nắng, nước. Chậu 1 mất 30 g nước/giờ, chậu 2 có quạt mất 45 g. Chậu 3 trong lồng kính rất ẩm, lặng gió thì sao?', 'Three matching basil pots get ample sun and water. Pot 1 loses 30 g of water hourly; pot 2, with a fan, 45 g (assumed). What about pot 3 in a still, very humid glass case?'),
            options: [
              { text: q('Ít hơn 30 g, vì không khí quanh lá đã nhiều hơi nước', 'Under 30 g, as the air around it already holds much vapour'), correct: true,
                feedback: q('Đúng. Không khí quanh lá càng ẩm thì hơi nước thoát ra càng chậm.', 'Right. The more humid the air around the leaf, the slower vapour escapes.') },
              { text: q('Khoảng 45 g, vì lồng kính cũng cho nắng chiếu tới lá', 'About 45 g, as the glass case also lets sunlight reach it'),
                feedback: q('Chậu 1 cũng đủ nắng mà chỉ mất 30 g. Chậu 2 mất nhiều hơn là do gió.', 'Pot 1 also has sun but loses only 30 g. Pot 2 loses more because of the wind.') },
              { text: q('Đúng 30 g, vì đất trong chậu vẫn được tưới đủ nước', 'Exactly 30 g, as the soil in the pot is still well watered'),
                feedback: q('Ba chậu đều đủ nước. Con xem không khí quanh lá khác nhau thế nào.', 'All three have enough water. Look at how the air around the leaves differs.') }
            ],
            explain: q('Gió thổi hơi nước đi nên lá mất nước nhanh hơn. Không khí ẩm và lặng thì ngược lại.', 'Wind sweeps vapour away, so leaves lose water faster. Still, humid air does the opposite.') },

          /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.4 "Matter Cycling and Photosynthesis", CC BY-NC 4.0; words and pictures our own) */
          { id: 'b7-pt-whatif-cut-leaves', type: 'mcq', kind: 'what-if',
            figure: { svg: picCutLeaves, alt: q('Hai ống nước đặt cạnh nhau: ống A cắm cành dâu tằm đủ lá, ống B cắm cành đã cắt bớt phần lớn lá có dấu hỏi ở mực nước.', 'Two water tubes side by side: tube A holds a leafy mulberry twig, tube B holds a trimmed twig with a question mark at the water line.') },
            prompt: q('Hai cành dâu tằm giống nhau cắm vào hai ống nước bằng nhau (minh hoạ). Cắt bớt hai phần ba lá ở cành B thì sau một buổi ống nào hạ nước nhiều hơn?', 'Two matching mulberry twigs stand in identical water tubes side by side (illustrative). If two-thirds of the leaves are cut off twig B, which tube drops more after one afternoon?'),
            options: [
              { text: q('Ống A hạ nhiều hơn vì nhiều lá thoát hơi nước mạnh hơn', 'Tube A drops more because more leaves transpire faster'), correct: true,
                feedback: q('Đúng. Thoát hơi nước qua khí khổng ở lá tạo lực hút kéo nước lên; cành A còn nguyên lá nên thoát hơi nước nhiều và hút nước nhanh hơn.', 'Right. Transpiration through leaf stomata pulls water upward; intact twig A has more leaves, so it transpires and draws up water faster.') },
              { text: q('Ống B hạ nhiều hơn vì cắt lá làm cành rút nước nhanh hơn', 'Tube B drops more because cutting leaves leaks water faster'),
                feedback: q('Giảm số lá làm giảm tổng diện tích khí khổng thoát hơi nước, nên lực hút nước từ ống lên thân của cành B yếu hơn cành A.', 'Removing leaves cuts the total stomatal area for transpiration, making twig B pull less water up the stem than twig A.') },
              { text: q('Hai ống hạ bằng nhau vì hai cành đều cắm cùng độ sâu', 'Both tubes drop equally because both sit at the same depth'),
                feedback: q('Tốc độ hút nước phụ thuộc mạnh vào tốc độ thoát hơi nước qua lá, không chỉ phụ thuộc độ sâu cắm cành trong ống.', 'Water uptake speed depends strongly on transpiration rate through leaves, not merely on how deep the stem sits in water.') }
            ],
            explain: q('Càng nhiều lá thì tổng lượng hơi nước thoát qua khí khổng càng lớn, kéo dòng nước hút lên thân càng nhanh; cắt bớt lá làm nước hút lên chậm hơn.', 'More leaves mean greater total transpiration through stomata and faster upward water pull; cutting leaves slows water uptake.') },

          { id: 'p-photo', type: 'mcq', kind: 'connect',
            figure: {
              svg: picNightHouse,
              alt: q('Nhà kính cà chua lúc nửa đêm, đèn tắt, vòi bơm CO₂ vào và dấu hỏi.', 'A tomato greenhouse at midnight with the lamps off, CO₂ being pumped in, and a question mark.')
            },
            prompt: q('Ở bài Quang hợp, thêm CO₂ có thể giúp lá tạo nhiều glucose hơn. Một nhà kính cà chua bơm thêm CO₂ lúc nửa đêm, không bật đèn. Cách này có ích không?', 'In the Photosynthesis lesson, extra CO₂ can help leaves make more glucose. A tomato greenhouse pumps in CO₂ at midnight with the lamps off. Does this help?'),
            options: [
              { text: q('Không, vì trời tối và khí khổng thường khép lại', 'No, as it is dark and stomata are usually shut'), correct: true,
                feedback: q('Đúng. Không có sáng thì lá không quang hợp, mà CO₂ cũng khó vào.', 'Right. Without light there is no photosynthesis, and CO₂ can hardly get in.') },
              { text: q('Có, vì lá hút CO₂ vào rồi để dành cho sáng hôm sau', 'Yes, as leaves take in CO₂ and save it for morning'),
                feedback: q('Lá cà chua không để dành CO₂ qua đêm, và khí khổng của nó thường khép.', 'Tomato leaves do not store CO₂ overnight, and their stomata are usually shut.') },
              { text: q('Không, vì cà chua đã lấy đủ CO₂ từ đất qua rễ', 'No, as tomatoes get enough CO₂ from the soil'),
                feedback: q('Rễ hút nước và chất khoáng. CO₂ để quang hợp vào lá từ không khí.', 'Roots take in water and minerals. CO₂ for photosynthesis enters the leaves from the air.') }
            ],
            explain: q('Nên thêm CO₂ vào ban ngày, khi có sáng và khí khổng đang mở.', 'Extra CO₂ is best given by day, when there is light and the stomata are open.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Hiểu đường đi của nước và chất khoáng, con sẽ biết vì sao người ta tưới, bón phân và chăm cây như thế.',
          'Once you know how water and minerals travel, you can see why people water, feed and care for plants the way they do.'),
        questions: [
          { id: 'a-transplant', type: 'mcq', kind: 'real-world',
            prompt: q('Khi đem cây con đi trồng chỗ khác, người ta thường tỉa bớt lá và chọn ngày râm mát. Vì sao?', 'When a young plant is moved to a new place, people often trim some leaves and choose a cool, cloudy day. Why?'),
            options: [
              { text: q('Giảm thoát hơi nước lúc rễ hút còn yếu', 'To cut water loss while new roots are weak'), correct: true,
                feedback: q('Đúng. Rễ mới trồng hút nước còn kém. Ít lá, trời râm thì lá thoát ít hơi nước nên cây không bị héo.', 'Right. Freshly moved roots take in little water. Fewer leaves and a cloudy day mean less vapour lost, so the plant does not wilt.') },
              { text: q('Giúp cây nhẹ hơn, dễ mang đi trồng hơn', 'To make the sapling lighter and easy to carry'),
                feedback: q('Cây nhẹ hơn một chút thật, nhưng mục đích chính là giảm thoát hơi nước khi rễ chưa hút đủ nước.', 'It is a little lighter, but the main aim is to cut water loss while the roots cannot yet take in enough.') },
              { text: q('Giúp lá tạm ngừng quang hợp vài ngày đầu', 'To pause leaf photosynthesis for a few days'),
                feedback: q('Cây vẫn cần quang hợp. Tỉa lá và chọn ngày râm là để lá bớt mất nước, không phải để ngừng quang hợp.', 'The plant still needs to photosynthesise. Trimming and a cloudy day are about losing less water, not stopping photosynthesis.') }
            ],
            explain: q('Rễ hút vào bao nhiêu nước thì lá chỉ nên thoát ra chừng ấy. Rễ yếu thì phải giảm thoát hơi nước.', 'The leaves should not lose more water than the roots can take in. Weak roots mean transpiration must be cut down.') },

          { id: 'a-fertiliser', type: 'mcq', kind: 'real-world',
            prompt: q('Bác nông dân rải phân lên ruộng lúc đất khô nẻ và không tưới. Lúa hút được rất ít phân. Vì sao?', 'A farmer spreads fertiliser on a field while the soil is dry and cracked, and does not water it. The rice takes up very little of it. Why?'),
            options: [
              { text: q('Rễ chỉ hút được chất khoáng hoà tan trong nước', 'Roots only absorb minerals dissolved in water'), correct: true,
                feedback: q('Đúng. Chất khoáng phải hoà tan trong nước thì lông hút mới hút được. Đất khô thì phân nằm yên đó.', 'Right. Minerals must be dissolved in water before root hairs can take them in. In dry soil the fertiliser just sits there.') },
              { text: q('Phân phải rắc trực tiếp lên lá mới hút được', 'Fertiliser must sit on leaves to be absorbed'),
                feedback: q('Cây hút chất khoáng chủ yếu qua rễ, từ đất. Vấn đề ở đây là đất không có nước để hoà tan phân.', 'Plants take in minerals mainly through the roots, from the soil. The problem here is there is no water to dissolve the fertiliser.') },
              { text: q('Đất khô nẻ làm hạt phân bốc hơi bay hết lên trời', 'Dry cracked soil makes granules vanish into air'),
                feedback: q('Một ít đạm có thể bay mất, nhưng phần lớn phân còn nằm trên đất và chưa tan, nên rễ không hút được.', 'A little nitrogen can escape, but most of the fertiliser still lies undissolved, so roots cannot take it up.') }
            ],
            explain: q('Cây chỉ hút được chất khoáng đã hoà tan trong nước, nên bón phân phải kèm giữ đất đủ ẩm.', 'Plants can only take up minerals dissolved in water, so fertilising must go with keeping the soil damp.') },

          { id: 'a-shade', type: 'mcq', kind: 'real-world',
            prompt: q('Trưa hè, đo được mái tôn 55 °C, tán lá cây bàng 33 °C (giả sử). Nếu đất khô hạn nhiều ngày thì nhiệt độ tán lá buổi trưa sẽ thế nào?', 'On a summer noon a metal roof measures 55 °C and a shade tree’s leaves 33 °C (assumed). If the soil stays dry for many days, what happens to the leaf temperature at noon?'),
            options: [
              { text: q('Giảm đi, vì lá khô nhẹ hơn nên giữ ít nhiệt', 'It falls, as dry leaves are light and hold less heat'),
                feedback: q('Lá mát chủ yếu nhờ hơi nước mang nhiệt đi, không phải nhờ nhẹ.', 'Leaves stay cool mainly because vapour carries heat away, not because they are light.') },
              { text: q('Tăng lên, vì lá thoát được ít hơi nước hơn', 'It rises, as the leaves can now give off less vapour'), correct: true,
                feedback: q('Đúng. Đất khô thì khí khổng khép, nhiệt khó theo hơi nước ra ngoài.', 'Right. In dry soil the stomata close, so less heat leaves with vapour.') },
              { text: q('Vẫn 33 °C, vì tán cây vẫn rộng như trước', 'It stays 33 °C, as the crown is as wide as before'),
                feedback: q('Bóng cây vẫn che nắng, nhưng lá mất bớt cách tự làm mát.', 'The crown still gives shade, but the leaves lose part of their own cooling.') }
            ],
            explain: q('Cây được tưới đủ vừa che nắng vừa tự làm mát. Khô hạn thì phần tự làm mát giảm.', 'A well-watered tree gives shade and cools itself. In drought, the self-cooling drops.') },

          { id: 'a-greens', type: 'mcq', kind: 'real-world',
            prompt: q('Mẹ trồng rau cải, rau muống để ăn lá và thân. Nên bón nhiều loại phân nào nhất?', 'Mum grows mustard greens and water spinach to eat their leaves and stems. Which fertiliser should she use most?'),
            options: [
              { text: q('Phân kali, vì chứa nhiều potassium (K)', 'Potash fertiliser, rich in potassium (K)'),
                feedback: q('Cây cũng cần potassium, nhưng chất này không phải thành phần chính giúp rau ăn lá xanh tốt.', 'Plants need potassium too, but it is not the main nutrient that promotes leafy green growth.') },
              { text: q('Phân lân, vì chứa nhiều phosphorus (P)', 'Phosphate fertiliser, rich in phosphorus (P)'),
                feedback: q('Cây cũng cần phosphorus, nhưng rau ăn lá cần nhiều nhất là nhóm phân giúp tạo diệp lục và thân lá.', 'Plants need phosphorus too, but leafy vegetables mainly need the fertiliser that builds chlorophyll and foliage.') },
              { text: q('Phân đạm, vì chứa nhiều nitrogen (N)', 'Nitrogen fertiliser, rich in nitrogen (N)'), correct: true,
                feedback: q('Đúng. Nitrogen giúp cây tạo protein và diệp lục nên lá xanh, mau lớn. Thiếu nitrogen thì lá vàng.', 'Right. Nitrogen helps a plant make proteins and chlorophyll, so the leaves are green and grow fast. Without it, leaves turn yellow.') }
            ],
            explain: q('Rau ăn lá, ăn thân cần nhiều nitrogen (N). Bón phân phải hợp với loại cây và giai đoạn lớn.', 'Vegetables grown for their leaves and stems need a lot of nitrogen (N). Fertiliser should suit the plant and its stage of growth.') },

          /* Added 11/12/2026 (Tự soạn theo nội dung bài; words and pictures our own) */
          { id: 'b7-pt-apply-sweet-potato-tips', type: 'mcq', kind: 'real-world',
            figure: { svg: picSweetPotato, alt: q('Luống khoai lang bị hái bớt nhiều ngọn và lá trên mặt đất, phía dưới mặt đất có hình củ khoai kèm dấu hỏi.', 'A sweet potato bed with many shoots and leaves picked above ground, and an underground tuber marked with a question mark.') },
            prompt: q('Nhà bà trồng khoai lang, ngày nào cũng hái thật nhiều ngọn và lá để luộc. Củ khoai lang dưới đất sẽ thế nào?', 'Grandma grows sweet potatoes and picks lots of young shoots and leaves to boil every day. What happens to the tubers underground?'),
            options: [
              { text: q('Củ nhỏ hơn, vì ít lá tạo chất hữu cơ đưa xuống', 'Tubers stay smaller as fewer leaves send food down'), correct: true,
                feedback: q('Đúng. Lá quang hợp tạo chất hữu cơ rồi mạch rây chở xuống củ dự trữ; hái quá nhiều lá làm giảm lượng chất hữu cơ đưa xuống nên củ nhỏ hơn.', 'Right. Leaves make organic nutrients that phloem carries down to store in tubers; picking too many leaves reduces that supply, leaving smaller tubers.') },
              { text: q('Củ to hơn, vì lá không còn hút mất nước của củ', 'Tubers grow bigger as leaves take less water away'),
                feedback: q('Củ lớn lên chủ yếu nhờ chất hữu cơ do lá tạo ra chuyển xuống theo mạch rây, không phải nhờ giữ nước bằng cách hái hết lá.', 'Tubers grow mainly from organic nutrients made in leaves and carried down via phloem, not by stripping leaves to save water.') },
              { text: q('Củ vẫn thế, vì củ tự hút chất hữu cơ từ đất vườn', 'Tubers stay unchanged by taking food from the soil'),
                feedback: q('Rễ hút nước và chất khoáng từ đất, còn chất hữu cơ tích trữ trong củ khoai lang do lá xanh quang hợp tạo ra rồi chuyển xuống.', 'Roots absorb water and minerals from soil, whereas the organic matter stored in sweet potato tubers comes from photosynthesis in green leaves.') }
            ],
            explain: q('Củ khoai lang dự trữ chất hữu cơ do lá tạo ra và mạch rây vận chuyển xuống; hái quá nhiều lá làm củ nhận ít chất hữu cơ nên nhỏ hơn.', 'Sweet potato tubers store organic matter made by leaves and carried via phloem; picking too many leaves reduces that supply so tubers stay smaller.') }
        ],
        mission: q('Con làm cùng bố mẹ nhé. Chọn một chậu cây nhỏ nhiều lá. Trùm một túi nylon trong suốt kín một cành lá, buộc nhẹ miệng túi quanh cành rồi để chỗ có nắng. Trùm thêm một túi lên một cành đã rụng hết lá (hoặc một que gỗ cắm vào đất) để so sánh. Sau 30 phút, xem mặt trong hai túi, rồi tháo túi ra để cây không bị nóng.',
          'Do this with a parent. Choose a small potted plant with lots of leaves. Put a clear plastic bag over one leafy branch, tie it gently around the branch and leave it in the sun. Put a second bag over a bare branch with no leaves (or a wooden stick pushed into the soil) to compare. After 30 minutes, look at the inside of both bags, then take the bags off so the plant does not overheat.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'stoma', front: q('Khí khổng có cấu tạo thế nào?', 'What is a stoma made of?'),
            back: q('Gồm hai tế bào hình hạt đậu nằm áp sát nhau, thành trong dày, thành ngoài mỏng. Giữa hai tế bào là lỗ khí.', 'Two bean-shaped guard cells pressed together, with a thick inner wall and a thin outer wall. Between them is the pore.'),
            figure: { svg: picStoma, alt: q('Hai tế bào khí khổng và lỗ khí.', 'Two guard cells and the pore.') } },
          { id: 'gases', front: q('Khi quang hợp và khi hô hấp, khí nào vào lá, khí nào ra?', 'In photosynthesis and in respiration, which gas goes into the leaf and which comes out?'),
            back: q('Khi quang hợp, CO₂ vào và O₂ ra. Khi hô hấp thì ngược lại, O₂ vào và CO₂ ra. Cả hai đều qua khí khổng.', 'Photosynthesis: CO₂ in, O₂ out. Respiration is the other way round: O₂ in, CO₂ out. Both go through the stomata.') },
          { id: 'open-close', front: q('Vì sao khí khổng mở hay đóng?', 'Why do stomata open or close?'),
            back: q('Có ánh sáng và đủ nước, tế bào khí khổng trương lên, khí khổng mở. Thiếu nước, tế bào xẹp xuống, khí khổng khép lại.', 'With light and enough water, the guard cells swell and the stoma opens. Short of water, the cells go limp and the stoma closes.') },
          { id: 'path', front: q('Nước đi từ đất lên lá theo đường nào?', 'Which way does water travel from the soil to the leaves?'),
            back: q('Đất → lông hút → vỏ rễ → mạch gỗ của rễ → mạch gỗ của thân → lá, rồi ra ngoài thành hơi nước qua khí khổng.', 'Soil → root hairs → root cortex → xylem in the root → xylem in the stem → leaves, then out as vapour through the stomata.') },
          { id: 'vessels', front: q('Mạch gỗ và mạch rây khác nhau thế nào?', 'How are the xylem and the phloem different?'),
            back: q('Mạch gỗ chở nước, chất khoáng từ rễ lên (dòng đi lên). Mạch rây chở chất hữu cơ từ lá tới nơi cần dùng hoặc dự trữ (dòng đi xuống).', 'The xylem carries water and minerals up from the root (upward stream). The phloem carries organic matter from the leaves to where it is used or stored (downward stream).'),
            figure: { svg: picTwoFlows, alt: q('Mạch gỗ xanh đi lên, mạch rây cam đi xuống.', 'Blue xylem going up, orange phloem going down.') } },
          { id: 'myth-waste', front: q('Thoát hơi nước có phải là phí nước không? Vì sao?', 'Is transpiration a waste of water? Why?'),
            back: q('Không. Thoát hơi nước kéo nước và chất khoáng từ rễ lên lá, làm mát lá, và khí khổng mở thì CO₂ mới vào được.', 'No. Transpiration pulls water and minerals from the root to the leaves and cools the leaves, and only open stomata let CO₂ in.') },
          { id: 'factors', front: q('Kể những điều kiện làm lá thoát hơi nước mạnh hơn.', 'Name the conditions that make leaves give off more vapour.'),
            back: q('Nắng, đất đủ nước, không khí khô, có gió. Ở đa số cây, ban đêm hoặc khi đất khô, khí khổng thường đóng, thoát hơi nước giảm hẳn.', 'Sun, well-watered soil, dry air, wind. In most plants the stomata usually close at night or in dry soil, and transpiration drops sharply.') },
          { id: 'minerals', front: q('Vì sao bón phân xong cần giữ cho đất đủ ẩm?', 'Why must the soil stay damp after fertilising?'),
            back: q('Cây chỉ hút được chất khoáng đã hoà tan trong nước. Đất khô thì rễ hút được rất ít.', 'Plants can only take up minerals dissolved in water. In dry soil the roots take up very little.') },
          { id: 'link-photo', front: q('Bài này nối với bài Quang hợp thế nào?', 'How does this lesson link to Photosynthesis?'),
            back: q('Quang hợp cần nước và CO₂. Nước theo mạch gỗ lên lá, CO₂ vào qua khí khổng; chất hữu cơ làm ra theo mạch rây đi nuôi cây.', 'Photosynthesis needs water and CO₂. Water comes up the xylem, CO₂ enters through the stomata, and the organic matter made goes through the phloem to feed the plant.') },
          { id: 'bag', front: q('Thí nghiệm trùm túi nylon cho thấy điều gì?', 'What does the plastic bag experiment show?'),
            back: q('Túi trùm cây còn lá đọng nước, túi trùm cây đã ngắt lá gần như khô. Vậy lá là nơi thoát hơi nước.', 'The bag over the leafy plant gets drops of water; the bag over the plant with no leaves stays nearly dry. So the leaves give off the vapour.'),
            figure: { svg: picBag, alt: q('Chậu A không lá, túi gần như khô. Chậu B có lá, túi đọng nước.', 'Pot A, no leaves: bag nearly dry. Pot B, leaves: drops in the bag.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("b7-plant-transport", {
 "figures": {
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 240\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"240\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"74\" y=\"30\" width=\"40\" height=\"74\" rx=\"10\" fill=\"#a16207\" stroke=\"#78350f\" stroke-width=\"2\"/><ellipse cx=\"94\" cy=\"104\" rx=\"28\" ry=\"13\" fill=\"#b45309\" stroke=\"#78350f\" stroke-width=\"2\"/><rect x=\"82\" y=\"114\" width=\"24\" height=\"30\" fill=\"#fef3c7\" stroke=\"#92400e\" stroke-width=\"2\"/><rect x=\"74\" y=\"144\" width=\"40\" height=\"70\" rx=\"8\" fill=\"#a16207\" stroke=\"#78350f\" stroke-width=\"2\"/><ellipse cx=\"52\" cy=\"52\" rx=\"22\" ry=\"10\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\"/><ellipse cx=\"136\" cy=\"46\" rx=\"22\" ry=\"10\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\"/><line x1=\"126\" y1=\"104\" x2=\"172\" y2=\"84\" stroke=\"#64748b\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"282\" y=\"78\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#b45309\">Mép trên phình to</text><text class=\"en\" x=\"282\" y=\"102\" text-anchor=\"middle\" font-size=\"18\" fill=\"#b45309\">Upper edge swells</text></g><line x1=\"110\" y1=\"129\" x2=\"172\" y2=\"142\" stroke=\"#64748b\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"282\" y=\"144\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#78350f\">Vòng vỏ bị bóc</text><text class=\"en\" x=\"282\" y=\"168\" text-anchor=\"middle\" font-size=\"18\" fill=\"#78350f\">Ring of bark cut</text></g><circle cx=\"282\" cy=\"206\" r=\"20\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"282\" y=\"214\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Cành ổi có một vòng vỏ bị bóc, mép vỏ phía trên phình to trong khi lá vẫn xanh, kèm dấu hỏi.",
    "en": "A guava branch with a ring of bark removed, the upper edge swollen while the leaves stay green, with a question mark."
   }
  },
  "p-night": {
   "svg": "<svg viewBox=\"0 0 400 252\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"252\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M20,8 L200,8 L200,174 L8,174 L8,20 Q8,8 20,8 Z\" fill=\"#fef3c7\"/><path d=\"M200,8 L380,8 Q392,8 392,20 L392,174 L200,174 Z\" fill=\"#1e293b\"/><circle cx=\"40\" cy=\"40\" r=\"16\" fill=\"#facc15\" stroke=\"#f59e0b\" stroke-width=\"2\"/><line x1=\"61\" y1=\"40\" x2=\"67\" y2=\"40\" stroke=\"#f59e0b\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"54.8\" y1=\"54.8\" x2=\"59.1\" y2=\"59.1\" stroke=\"#f59e0b\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"40\" y1=\"61\" x2=\"40\" y2=\"67\" stroke=\"#f59e0b\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"25.2\" y1=\"54.8\" x2=\"20.9\" y2=\"59.1\" stroke=\"#f59e0b\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"19\" y1=\"40\" x2=\"13\" y2=\"40\" stroke=\"#f59e0b\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"25.2\" y1=\"25.2\" x2=\"20.9\" y2=\"20.9\" stroke=\"#f59e0b\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"40\" y1=\"19\" x2=\"40\" y2=\"13\" stroke=\"#f59e0b\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"54.8\" y1=\"25.2\" x2=\"59.1\" y2=\"20.9\" stroke=\"#f59e0b\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"358\" cy=\"40\" r=\"16\" fill=\"#fde047\"/><circle cx=\"366\" cy=\"35\" r=\"14\" fill=\"#1e293b\"/><rect x=\"8\" y=\"166\" width=\"192\" height=\"22\" rx=\"4\" fill=\"#e7c58f\"/><rect x=\"200\" y=\"166\" width=\"192\" height=\"22\" rx=\"4\" fill=\"#a16207\"/><path d=\"M50,108 L50,128 Q50,140 62,140 L84,140\" fill=\"none\" stroke=\"#15803d\" stroke-width=\"17\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M118,96 L118,116 Q118,128 106,128 L84,128\" fill=\"none\" stroke=\"#15803d\" stroke-width=\"17\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M50,108 L50,128 Q50,140 62,140 L84,140\" fill=\"none\" stroke=\"#22c55e\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M118,96 L118,116 Q118,128 106,128 L84,128\" fill=\"none\" stroke=\"#22c55e\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"70\" y=\"70\" width=\"28\" height=\"102\" rx=\"14\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\"/><line x1=\"80\" y1=\"86\" x2=\"80\" y2=\"160\" stroke=\"#15803d\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"89\" y1=\"86\" x2=\"89\" y2=\"160\" stroke=\"#15803d\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M282,108 L282,128 Q282,140 294,140 L316,140\" fill=\"none\" stroke=\"#052e16\" stroke-width=\"17\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M350,96 L350,116 Q350,128 338,128 L316,128\" fill=\"none\" stroke=\"#052e16\" stroke-width=\"17\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M282,108 L282,128 Q282,140 294,140 L316,140\" fill=\"none\" stroke=\"#15803d\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M350,96 L350,116 Q350,128 338,128 L316,128\" fill=\"none\" stroke=\"#15803d\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"302\" y=\"70\" width=\"28\" height=\"102\" rx=\"14\" fill=\"#15803d\" stroke=\"#052e16\" stroke-width=\"2\"/><line x1=\"312\" y1=\"86\" x2=\"312\" y2=\"160\" stroke=\"#052e16\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"321\" y1=\"86\" x2=\"321\" y2=\"160\" stroke=\"#052e16\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><circle cx=\"200\" cy=\"94\" r=\"42\" fill=\"#f0fdf4\" stroke=\"#475569\" stroke-width=\"3\"/><path d=\"M200,62 A20,32 0 0 0 200,126\" fill=\"#86efac\" stroke=\"#15803d\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M200,62 A20,32 0 0 1 200,126\" fill=\"#86efac\" stroke=\"#15803d\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"200\" cy=\"94\" r=\"14\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"200\" y=\"102\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"214\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#b45309\">Ban ngày</text><text class=\"en\" x=\"100\" y=\"239\" text-anchor=\"middle\" font-size=\"18\" fill=\"#b45309\">Day</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"214\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">Ban đêm</text><text class=\"en\" x=\"300\" y=\"239\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Night</text></g></svg>",
   "alt": {
    "vi": "Xương rồng ở sa mạc, bên trái ban ngày, bên phải ban đêm, khí khổng phóng to có dấu hỏi.",
    "en": "A desert cactus by day on the left and by night on the right, with an enlarged stoma marked ?."
   }
  },
  "p-waste": {
   "svg": "<svg viewBox=\"0 0 400 214\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"214\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"16\" y1=\"28\" x2=\"384\" y2=\"28\" stroke=\"#92400e\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"100\" y1=\"30\" x2=\"100\" y2=\"92\" stroke=\"#64748b\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"100\" cy=\"30\" r=\"4\" fill=\"#64748b\"/><path d=\"M28,116 Q100,74 172,116\" fill=\"none\" stroke=\"#15803d\" stroke-width=\"18\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M28,116 Q100,74 172,116\" fill=\"none\" stroke=\"#4ade80\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M28,129 Q100,87 172,129\" fill=\"none\" stroke=\"#ca8a04\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M28,129 Q100,87 172,129\" fill=\"none\" stroke=\"#facc15\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"300\" y1=\"30\" x2=\"300\" y2=\"92\" stroke=\"#64748b\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"300\" cy=\"30\" r=\"4\" fill=\"#64748b\"/><path d=\"M228,116 Q300,74 372,116\" fill=\"none\" stroke=\"#15803d\" stroke-width=\"18\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M228,116 Q300,74 372,116\" fill=\"none\" stroke=\"#4ade80\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M228,103 Q300,61 372,103\" fill=\"none\" stroke=\"#ca8a04\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M228,103 Q300,61 372,103\" fill=\"none\" stroke=\"#facc15\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"172\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">A: dầu mặt dưới</text><text class=\"en\" x=\"100\" y=\"197\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">A: oil below</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"172\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">B: dầu mặt trên</text><text class=\"en\" x=\"300\" y=\"197\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">B: oil on top</text></g></svg>",
   "alt": {
    "vi": "Hai lá xoài treo cạnh nhau, lớp dầu màu vàng: lá A bôi mặt dưới, lá B bôi mặt trên.",
    "en": "Two mango leaves hanging side by side with a yellow layer of oil: leaf A underneath, leaf B on top."
   }
  },
  "p-weather": {
   "svg": "<svg viewBox=\"0 0 400 260\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"260\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"8\" y=\"12\" width=\"120\" height=\"184\" rx=\"10\" fill=\"#fffbeb\" stroke=\"#ca8a04\" stroke-width=\"2\"/><rect x=\"140\" y=\"12\" width=\"120\" height=\"184\" rx=\"10\" fill=\"#fffbeb\" stroke=\"#ca8a04\" stroke-width=\"2\"/><rect x=\"272\" y=\"12\" width=\"120\" height=\"184\" rx=\"10\" fill=\"#fffbeb\" stroke=\"#ca8a04\" stroke-width=\"2\"/><line x1=\"60\" y1=\"146\" x2=\"60\" y2=\"92\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\"/><ellipse cx=\"46\" cy=\"128\" rx=\"14\" ry=\"8\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\" transform=\"rotate(-20 46 128)\"/><ellipse cx=\"74\" cy=\"120\" rx=\"14\" ry=\"8\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\" transform=\"rotate(20 74 120)\"/><ellipse cx=\"47\" cy=\"108\" rx=\"14\" ry=\"8\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\" transform=\"rotate(-20 47 108)\"/><ellipse cx=\"73\" cy=\"100\" rx=\"14\" ry=\"8\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\" transform=\"rotate(20 73 100)\"/><ellipse cx=\"60\" cy=\"86\" rx=\"14\" ry=\"8\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\" transform=\"rotate(90 60 86)\"/><path d=\"M38,146 L82,146 L76,176 L44,176 Z\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"92\" y=\"42\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#b91c1c\">30 g</text><line x1=\"180\" y1=\"146\" x2=\"180\" y2=\"92\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\"/><ellipse cx=\"166\" cy=\"128\" rx=\"14\" ry=\"8\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\" transform=\"rotate(-20 166 128)\"/><ellipse cx=\"194\" cy=\"120\" rx=\"14\" ry=\"8\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\" transform=\"rotate(20 194 120)\"/><ellipse cx=\"167\" cy=\"108\" rx=\"14\" ry=\"8\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\" transform=\"rotate(-20 167 108)\"/><ellipse cx=\"193\" cy=\"100\" rx=\"14\" ry=\"8\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\" transform=\"rotate(20 193 100)\"/><ellipse cx=\"180\" cy=\"86\" rx=\"14\" ry=\"8\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\" transform=\"rotate(90 180 86)\"/><path d=\"M158,146 L202,146 L196,176 L164,176 Z\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"226\" y=\"42\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#b91c1c\">45 g</text><circle cx=\"236\" cy=\"116\" r=\"18\" fill=\"#e0f2fe\" stroke=\"#475569\" stroke-width=\"2\"/><ellipse cx=\"236\" cy=\"107\" rx=\"5\" ry=\"9\" fill=\"#94a3b8\"/><ellipse cx=\"228\" cy=\"121\" rx=\"9\" ry=\"5\" fill=\"#94a3b8\" transform=\"rotate(-30 228 121)\"/><ellipse cx=\"244\" cy=\"121\" rx=\"9\" ry=\"5\" fill=\"#94a3b8\" transform=\"rotate(30 244 121)\"/><line x1=\"236\" y1=\"134\" x2=\"236\" y2=\"174\" stroke=\"#475569\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"224\" y1=\"176\" x2=\"248\" y2=\"176\" stroke=\"#475569\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M214,92 q-6,-5 -11,0\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M214,106 q-6,-5 -11,0\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M214,120 q-6,-5 -11,0\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"332\" y1=\"146\" x2=\"332\" y2=\"92\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\"/><ellipse cx=\"318\" cy=\"128\" rx=\"14\" ry=\"8\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\" transform=\"rotate(-20 318 128)\"/><ellipse cx=\"346\" cy=\"120\" rx=\"14\" ry=\"8\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\" transform=\"rotate(20 346 120)\"/><ellipse cx=\"319\" cy=\"108\" rx=\"14\" ry=\"8\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\" transform=\"rotate(-20 319 108)\"/><ellipse cx=\"345\" cy=\"100\" rx=\"14\" ry=\"8\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\" transform=\"rotate(20 345 100)\"/><ellipse cx=\"332\" cy=\"86\" rx=\"14\" ry=\"8\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\" transform=\"rotate(90 332 86)\"/><path d=\"M310,146 L354,146 L348,176 L316,176 Z\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M290,182 L290,98 A42,40 0 0 1 374,98 L374,182 Z\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"300\" cy=\"120\" r=\"3\" fill=\"#7dd3fc\" stroke=\"#0284c7\" stroke-width=\"1\"/><circle cx=\"364\" cy=\"132\" r=\"3\" fill=\"#7dd3fc\" stroke=\"#0284c7\" stroke-width=\"1\"/><circle cx=\"302\" cy=\"150\" r=\"3\" fill=\"#7dd3fc\" stroke=\"#0284c7\" stroke-width=\"1\"/><circle cx=\"362\" cy=\"96\" r=\"3\" fill=\"#7dd3fc\" stroke=\"#0284c7\" stroke-width=\"1\"/><circle cx=\"310\" cy=\"88\" r=\"3\" fill=\"#7dd3fc\" stroke=\"#0284c7\" stroke-width=\"1\"/><text x=\"332\" y=\"46\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"68\" y=\"222\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Chậu 1</text><text class=\"en\" x=\"68\" y=\"247\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Pot 1</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"222\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Chậu 2</text><text class=\"en\" x=\"200\" y=\"247\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Pot 2</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"332\" y=\"222\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Chậu 3</text><text class=\"en\" x=\"332\" y=\"247\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Pot 3</text></g></svg>",
   "alt": {
    "vi": "Ba chậu húng quế: chậu 1 ghi 30 g, chậu 2 cạnh quạt ghi 45 g, chậu 3 trong lồng kính có dấu hỏi.",
    "en": "Three basil pots: pot 1 marked 30 g, pot 2 by a fan marked 45 g, pot 3 in a glass case marked ?."
   }
  },
  "a-transplant": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><ellipse cx=\"140\" cy=\"172\" rx=\"44\" ry=\"20\" fill=\"#92400e\" stroke=\"#78350f\" stroke-width=\"2\"/><line x1=\"140\" y1=\"156\" x2=\"140\" y2=\"66\" stroke=\"#15803d\" stroke-width=\"5\"/><ellipse cx=\"114\" cy=\"108\" rx=\"20\" ry=\"9\" fill=\"#22c55e\"/><ellipse cx=\"166\" cy=\"96\" rx=\"20\" ry=\"9\" fill=\"#22c55e\"/><ellipse cx=\"118\" cy=\"78\" rx=\"16\" ry=\"8\" fill=\"#86efac\" stroke=\"#dc2626\" stroke-width=\"2\" stroke-dasharray=\"3 2\"/><line x1=\"100\" y1=\"68\" x2=\"136\" y2=\"88\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"296\" y=\"84\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#dc2626\">Tỉa bớt lá</text><text class=\"en\" x=\"296\" y=\"108\" text-anchor=\"middle\" font-size=\"18\" fill=\"#dc2626\">Prune leaves</text></g><circle cx=\"296\" cy=\"158\" r=\"22\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"296\" y=\"166\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Cây con mới bứng bầu đất được tỉa bớt lá dưới tán râm mát kèm dấu hỏi.",
    "en": "Transplanted sapling having some leaves pruned in the shade with a question mark."
   }
  },
  "a-fertiliser": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"128\" width=\"368\" height=\"76\" rx=\"8\" fill=\"#fde68a\" stroke=\"#d97706\" stroke-width=\"2\"/><path d=\"M54,128 L66,154 L58,176 M310,128 L296,158 L314,180\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"2\"/><line x1=\"176\" y1=\"128\" x2=\"176\" y2=\"48\" stroke=\"#16a34a\" stroke-width=\"5\"/><ellipse cx=\"154\" cy=\"84\" rx=\"18\" ry=\"8\" fill=\"#22c55e\"/><ellipse cx=\"198\" cy=\"74\" rx=\"18\" ry=\"8\" fill=\"#22c55e\"/><circle cx=\"122\" cy=\"122\" r=\"5\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.5\"/><circle cx=\"138\" cy=\"122\" r=\"5\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.5\"/><circle cx=\"222\" cy=\"122\" r=\"5\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.5\"/><line x1=\"130\" y1=\"134\" x2=\"157.6\" y2=\"159.9\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><polygon points=\"162,164 155.8,161.9 159.5,157.9\" fill=\"#94a3b8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"80\" y=\"60\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#b45309\">Đất khô</text><text class=\"en\" x=\"80\" y=\"84\" text-anchor=\"middle\" font-size=\"18\" fill=\"#b45309\">Dry soil</text></g><circle cx=\"316\" cy=\"78\" r=\"22\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"316\" y=\"86\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Gốc lúa trên đất khô có hạt phân bón nằm trên mặt, mũi tên vào rễ mờ.",
    "en": "Rice plant on dry cracked soil with fertiliser granules on top and a faint arrow into roots."
   }
  }
 },
 "cards": {
  "path": {
   "svg": "<svg viewBox=\"0 0 400 296\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"296\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"16\" width=\"170\" height=\"70\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"97\" y=\"46\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#92400e\">1. Đất</text><text class=\"en\" x=\"97\" y=\"71\" text-anchor=\"middle\" font-size=\"18\" fill=\"#92400e\">1. Soil</text></g><rect x=\"218\" y=\"16\" width=\"170\" height=\"70\" rx=\"10\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"303\" y=\"46\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#166534\">2. Lông hút</text><text class=\"en\" x=\"303\" y=\"71\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">2. Root hair</text></g><rect x=\"218\" y=\"112\" width=\"170\" height=\"70\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"303\" y=\"142\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">3. Mạch gỗ</text><text class=\"en\" x=\"303\" y=\"167\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">3. Xylem</text></g><rect x=\"12\" y=\"112\" width=\"170\" height=\"70\" rx=\"10\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"97\" y=\"142\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#0369a1\">4. Gân lá</text><text class=\"en\" x=\"97\" y=\"167\" text-anchor=\"middle\" font-size=\"18\" fill=\"#0369a1\">4. Leaf vein</text></g><rect x=\"12\" y=\"208\" width=\"170\" height=\"70\" rx=\"10\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"97\" y=\"238\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#9a3412\">5. Khí khổng</text><text class=\"en\" x=\"97\" y=\"263\" text-anchor=\"middle\" font-size=\"18\" fill=\"#9a3412\">5. Stomata</text></g><line x1=\"184\" y1=\"51\" x2=\"206\" y2=\"51\" stroke=\"#334155\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"216,51 206,57 206,45\" fill=\"#334155\"/><line x1=\"303\" y1=\"88\" x2=\"303\" y2=\"100\" stroke=\"#334155\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"303,110 297,100 309,100\" fill=\"#334155\"/><line x1=\"216\" y1=\"147\" x2=\"194\" y2=\"147\" stroke=\"#334155\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"184,147 194,141 194,153\" fill=\"#334155\"/><line x1=\"97\" y1=\"184\" x2=\"97\" y2=\"196\" stroke=\"#334155\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"97,206 91,196 103,196\" fill=\"#334155\"/></svg>",
   "alt": {
    "vi": "Sơ đồ dòng nước đi lên: đất, lông hút rễ, mạch gỗ thân, gân lá rồi ra khí khổng.",
    "en": "Upward water path: soil, root hairs, stem xylem, leaf veins, to stomata vapour."
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Chậu cà chua ngoài nắng bị héo rũ vì quên tưới. Sau khi tưới đủ nước, lá tươi trở lại và quang hợp tăng lên. Con giải thích từng bước, từ rễ lên lá.",
   "en": "A sunny potted tomato wilts when left unwatered. After watering, its leaves perk up and photosynthesis rises again. Explain it step by step, from roots to leaves."
  },
  "points": [
   {
    "vi": "Lông hút rễ hút nước từ đất, đưa theo mạch gỗ lên thân và lá.",
    "en": "Root hairs absorb water from soil and send it up the stem xylem to leaves."
   },
   {
    "vi": "Tế bào lá và tế bào khí khổng trương nước trở lại, giúp lá tươi và khí khổng mở.",
    "en": "Leaf cells and guard cells swell with water again, firming leaves and opening stomata."
   },
   {
    "vi": "Khí khổng mở đón CO₂ vào lá cùng với nước sẵn có, nên quang hợp tăng trở lại.",
    "en": "Open stomata let CO₂ enter alongside fresh water, so photosynthesis rises again."
   }
  ],
  "model": {
   "vi": "Lông hút rễ hút nước mới tưới rồi đưa theo mạch gỗ lên lá. Các tế bào lá và tế bào khí khổng trương nước trở lại làm lá tươi và khí khổng mở. Nhờ vừa có nước vừa đón được CO₂ qua khí khổng, lá quang hợp mạnh trở lại.",
   "en": "Root hairs absorb the fresh water and send it up the xylem to the leaves. Leaf cells and guard cells swell with water again, perking up the leaves and opening stomata. With both water and CO₂ entering through stomata, photosynthesis rises again."
  },
  "explain": {
   "vi": "Tưới nước nối liền ba khâu: lông hút đưa nước theo mạch gỗ lên lá, tế bào khí khổng trương nước mở ra, CO₂ vào lá giúp quang hợp hồi phục.",
   "en": "Watering links three steps: root hairs send water up the xylem, guard cells swell to open stomata, and CO₂ enters so photosynthesis recovers."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 240\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"240\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"16\" x2=\"200\" y2=\"224\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><rect x=\"72\" y=\"136\" width=\"56\" height=\"30\" rx=\"6\" fill=\"#c2410c\" stroke=\"#7c2d12\" stroke-width=\"2\"/><line x1=\"100\" y1=\"136\" x2=\"100\" y2=\"84\" stroke=\"#9aa33a\" stroke-width=\"5\"/><ellipse cx=\"76\" cy=\"114\" rx=\"18\" ry=\"8\" fill=\"#bcc24a\" transform=\"rotate(-35 76 114)\"/><ellipse cx=\"124\" cy=\"114\" rx=\"18\" ry=\"8\" fill=\"#bcc24a\" transform=\"rotate(35 124 114)\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"196\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#b45309\">Héo, đất khô</text><text class=\"en\" x=\"100\" y=\"220\" text-anchor=\"middle\" font-size=\"18\" fill=\"#b45309\">Wilted, dry</text></g><rect x=\"272\" y=\"136\" width=\"56\" height=\"30\" rx=\"6\" fill=\"#c2410c\" stroke=\"#7c2d12\" stroke-width=\"2\"/><line x1=\"300\" y1=\"136\" x2=\"300\" y2=\"72\" stroke=\"#16a34a\" stroke-width=\"5\"/><ellipse cx=\"276\" cy=\"94\" rx=\"20\" ry=\"9\" fill=\"#22c55e\" transform=\"rotate(18 276 94)\"/><ellipse cx=\"324\" cy=\"94\" rx=\"20\" ry=\"9\" fill=\"#22c55e\" transform=\"rotate(-18 324 94)\"/><circle cx=\"256\" cy=\"56\" r=\"6\" fill=\"#60a5fa\"/><circle cx=\"272\" cy=\"46\" r=\"5\" fill=\"#60a5fa\"/><circle cx=\"356\" cy=\"52\" r=\"18\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"356\" y=\"60\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"196\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#15803d\">Sau khi tưới</text><text class=\"en\" x=\"300\" y=\"220\" text-anchor=\"middle\" font-size=\"18\" fill=\"#15803d\">After watering</text></g></svg>",
   "alt": {
    "vi": "Trái: chậu cà chua héo rũ trên đất khô; phải: sau khi tưới nước lá tươi dựng lên kèm dấu hỏi về cơ chế.",
    "en": "Left: wilted potted tomato in dry soil; right: after watering leaves perk up with a question mark about the mechanism."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("b7-plant-transport", [
 {
  "q": "c-tuber",
  "img": "harvested-sweet-potato-plant",
  "h": 225,
  "alt": {
   "vi": "Một dây khoai lang mới nhổ đặt trên đất vườn, phía trên là lá xanh và phía dưới có hai củ khoai lang tím đỏ.",
   "en": "A freshly harvested sweet potato plant on brown soil showing green leaves above and two reddish-purple tubers below."
  }
 },
 {
  "q": "a-transplant",
  "img": "transplanting-trimmed-sapling",
  "h": 225,
  "alt": {
   "vi": "Một bàn tay đặt cây con ít lá, còn nguyên bầu đất, lên ụ đất nhỏ.",
   "en": "A hand setting a sapling with few leaves and its ball of soil on a small mound of earth."
  }
 },
 {
  "q": "a-fertiliser",
  "img": "dry-rice-field-fertiliser",
  "h": 225,
  "alt": {
   "vi": "Cận cảnh ruộng lúa non có mặt đất khô nẻ, các hạt phân trắng nằm rải rác trên bề mặt đất khô.",
   "en": "A close view of young green rice shoots in dry cracked soil with scattered white fertiliser granules on the surface."
  }
 },
 {
  "q": "a-shade",
  "img": "shade-under-schoolyard-tree",
  "h": 225,
  "alt": {
   "vi": "Hai bạn học sinh ngồi nghỉ dưới tán cây lớn.",
   "en": "Two students resting under a large tree."
  }
 },
 {
  "q": "a-greens",
  "img": "lush-leafy-vegetable-bed",
  "h": 225,
  "alt": {
   "vi": "Một luống rau ăn lá xanh mướt mọc dày trên đất nâu.",
   "en": "A bed of lush green leafy vegetables growing close together in brown soil."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
