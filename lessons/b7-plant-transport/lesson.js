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
    T(200, 30, 'Trùm túi kín một cành lá, để ngoài nắng', 'A leafy branch sealed in a clear bag, in the sun', { size: 18, weight: 800, fill: INK }) +
    sun(340, 92, 20) +
    pot(150, 196, 96, 44) +
    line(150, 190, 150, 70, STEM, 7) +
    leaf(150, 160, 98, 140, 11) + leaf(150, 150, 204, 128, 11) + leaf(150, 124, 100, 100, 11) + leaf(150, 114, 202, 92, 11) + leaf(150, 86, 128, 66, 8) + leaf(150, 86, 172, 66, 8) +
    '<ellipse cx="150" cy="114" rx="72" ry="56" fill="#e0f2fe" fill-opacity="0.35" stroke="#64748b" stroke-width="2"/>' +
    path('M138,168 L150,176 L162,168', null, '#334155', 3) + line(144, 174, 156, 174, '#334155', 4) +
    T(300, 176, '30 phút sau', '30 minutes later', { size: 18, weight: 800, fill: INK }) +
    T(300, 228, '?', '?', { size: 34, weight: 800, fill: RED }), 248);

  /* Chain A1: what water does for a plant: 4 rows, each a small picture + a short line */
  var picWaterRole = (function () {
    var s = T(200, 30, 'Nước giúp cây sống', 'Water keeps a plant alive', { size: 18, weight: 800, fill: INK });
    var rows = [62, 124, 186, 248];
    /* 1 a cell full of water */
    s += rect(22, rows[0] - 4, 62, 42, '#dbeafe', LEAF_D, 10) + circ(40, rows[0] + 17, 8, '#a78bfa', '#6d28d9', 1.5) + circ(62, rows[0] + 9, 3, BLUE) + circ(70, rows[0] + 24, 3, BLUE) + circ(56, rows[0] + 28, 3, BLUE);
    s += T(100, rows[0] + 16, 'tạo nên phần lớn tế bào', 'makes up most of every cell', { size: 18, weight: 800, fill: INK, anchor: 'start' });
    /* 2 leaf + sun: raw material of photosynthesis */
    s += leaf(22, rows[1] + 34, 66, rows[1] + 12, 9) + sun(76, rows[1] + 4, 5) + drop(30, rows[1] + 10, 0.6);
    s += T(100, rows[1] + 16, 'nguyên liệu của quang hợp', 'a raw material of photosynthesis', { size: 18, weight: 800, fill: INK, anchor: 'start' });
    /* 3 a drop with dissolved specks, carried along */
    s += drop(46, rows[2] + 18, 1.3) + circ(42, rows[2] + 22, 2.5, BROWN) + circ(52, rows[2] + 18, 2.5, ORANGE) + circ(46, rows[2] + 28, 2.5, BROWN) + arr(64, rows[2] + 18, 86, rows[2] + 18, BLUE, 3);
    s += T(100, rows[2] + 16, 'hoà tan, vận chuyển các chất', 'dissolves and carries substances', { size: 18, weight: 800, fill: INK, anchor: 'start' });
    /* 4 a leaf giving off vapour that carries heat away */
    s += leaf(24, rows[3] + 30, 70, rows[3] + 14, 8) + puff(66, rows[3] + 2, 5) + puff(78, rows[3] - 6, 4) + heat(84, rows[3] + 24);
    s += T(100, rows[3] + 16, 'giúp điều hoà nhiệt độ', 'helps keep the temperature right', { size: 18, weight: 800, fill: INK, anchor: 'start' });
    return pic(s, 300);
  })();

  /* Chain A2: two plants: all minerals (tall, green) and lacking nitrogen (small, yellow leaves) */
  function plantInPot(cx, height, fill, stroke, n) {
    var top = 182, s = pot(cx, top, 84, 40) + line(cx, top - 4, cx, top - height, STEM, 6), i;
    for (i = 0; i < n; i++) {
      var y = top - 24 - i * (height - 30) / n, w = 9 - i;
      s += leaf(cx, y, cx - 44 + i * 4, y - 16, w, fill, stroke) + leaf(cx, y - 8, cx + 44 - i * 4, y - 24, w, fill, stroke);
    }
    return s;
  }
  var picMinerals = pic(
    T(200, 30, 'Cây cần chất khoáng', 'Plants need minerals', { size: 18, weight: 800, fill: INK }) +
    plantInPot(110, 122, LEAF, LEAF_D, 4) + plantInPot(290, 72, YEL, YEL_D, 2) +
    T(110, 248, 'đủ chất khoáng', 'all the minerals', { size: 18, weight: 800, fill: LEAF_D }) +
    T(290, 248, 'thiếu nitrogen (N)', 'lacking nitrogen (N)', { size: 18, weight: 800, fill: YEL_D }) +
    T(200, 290, 'Phân bón: đạm (N), lân (P), kali (K)', 'Fertilisers: N, P, K', { size: 18, weight: 700, fill: MUTED }), 316);

  /* Chain B1: the structure of one stoma, labelled */
  var picStoma = pic(
    T(200, 28, 'Một khí khổng nhìn qua kính hiển vi', 'One stoma under a microscope', { size: 18, weight: 800, fill: INK }) +
    stoma(150, 142, 1.5, true) +
    line(186, 104, 238, 86, MUTED, 2) + T(244, 92, 'tế bào khí khổng', 'guard cell', { size: 18, weight: 800, fill: LEAF_D, anchor: 'start' }) +
    line(170, 142, 238, 146, MUTED, 2) + T(244, 152, 'thành trong dày', 'thick inner wall', { size: 18, weight: 800, fill: INK, anchor: 'start' }) +
    line(192, 178, 238, 204, MUTED, 2) + T(244, 210, 'thành ngoài mỏng', 'thin outer wall', { size: 18, weight: 800, fill: INK, anchor: 'start' }) +
    line(146, 150, 84, 196, MUTED, 2) + T(64, 216, 'lỗ khí', 'pore', { size: 18, weight: 800, fill: INK }), 244);

  /* Chain B2: gases through the stoma: photosynthesis (CO2 in, O2 out) and respiration (O2 in, CO2 out) */
  function gasPanel(cx, inGas, inColor, outGas, outColor) {
    return stoma(cx, 140, 0.8, true) +
      arr(cx - 66, 196, cx - 10, 150, inColor, 5) + T(cx - 70, 222, inGas, inGas, { size: 18, weight: 800, fill: inColor }) +
      arr(cx + 10, 128, cx + 54, 90, outColor, 5) + T(cx + 60, 80, outGas, outGas, { size: 18, weight: 800, fill: outColor });
  }
  var picGas = pic(
    line(200, 14, 200, 250, '#cbd5e1', 2) +
    T(100, 34, 'Khi quang hợp', 'In photosynthesis', { size: 18, weight: 800, fill: LEAF_D }) +
    T(300, 34, 'Khi hô hấp', 'In respiration', { size: 18, weight: 800, fill: ORANGE }) +
    gasPanel(100, 'CO₂', CO2, 'O₂', O2) + gasPanel(300, 'O₂', O2, 'CO₂', CO2) +
    T(100, 246, 'cần ánh sáng', 'needs light', { size: 18, weight: 700, fill: MUTED }) +
    T(300, 246, 'cả ngày lẫn đêm', 'day and night', { size: 18, weight: 700, fill: MUTED }), 272);

  /* Chain B3: open (swollen with water, in light) and closed (limp, short of water) */
  var picOpenClose = pic(
    T(200, 28, 'Khí khổng mở và đóng', 'Stomata open and close', { size: 18, weight: 800, fill: INK }) +
    line(200, 62, 200, 262, '#cbd5e1', 2) +
    stoma(100, 124, 1, true) + drop(36, 92, 0.8) + drop(166, 92, 0.8) + drop(36, 158, 0.8) + drop(166, 158, 0.8) +
    stoma(300, 124, 1, false) +
    T(100, 202, 'Đủ nước', 'Enough water', { size: 18, weight: 800, fill: LEAF_D }) +
    T(100, 242, 'trương lên, mở', 'swollen, open', { size: 18, weight: 800, fill: INK }) +
    T(300, 202, 'Thiếu nước', 'Too little water', { size: 18, weight: 800, fill: RED }) +
    T(300, 242, 'xẹp xuống, đóng', 'limp, shut', { size: 18, weight: 800, fill: INK }), 270);

  /* Chain C1: from the soil into a root hair, across the root cortex, into the xylem; then up */
  var picRootHair = (function () {
    var s = rect(8, 56, 252, 168, SOIL, null, 10), i;
    /* soil grains with a film of water */
    [[30, 86, 13], [70, 72, 10], [40, 132, 11], [92, 112, 12], [30, 190, 12], [74, 176, 13], [118, 200, 10], [140, 82, 11], [124, 172, 9], [176, 74, 10], [176, 120, 9], [168, 206, 11], [214, 98, 9], [214, 178, 9]].forEach(function (g) {
      s += circ(g[0], g[1], g[2] + 3, '#bfdbfe') + circ(g[0], g[1], g[2], '#b45309', '#78350f', 1.5);
    });
    /* the root: epidermis on the left edge, cortex cells, xylem in the middle */
    s += rect(260, 56, 132, 168, '#fef3c7', ROOT_D, 0);
    for (i = 0; i < 4; i++) [276, 300].forEach(function (x) { s += '<ellipse cx="' + x + '" cy="' + (78 + i * 40) + '" rx="10" ry="17" fill="#fde68a" stroke="' + ROOT_D + '" stroke-width="1.5"/>'; });
    s += rect(320, 56, 26, 168, XYL, BLUE, 0);
    /* root hairs reaching into the soil */
    [[90, 196], [150, 150], [204, 190]].forEach(function (h) { s += line(262, h[0], h[1], h[0], ROOT_D, 9) + line(262, h[0], h[1] + 1, h[0], '#fef3c7', 5); });
    /* the way in, then up the xylem */
    s += arr(26, 150, 144, 150, BLUE, 5) + arr(270, 150, 330, 150, BLUE, 5);
    s += arr(333, 136, 333, 66, BLUE, 5);
    s += T(76, 36, 'nước, chất khoáng', 'water, minerals', { size: 18, weight: 800, fill: BLUE });
    s += T(220, 248, 'lông hút', 'root hair', { size: 18, weight: 800, fill: ROOT_D }) + line(220, 232, 220, 210, MUTED, 2);
    s += T(288, 34, 'vỏ rễ', 'cortex', { size: 18, weight: 800, fill: ROOT_D });
    s += T(362, 248, 'mạch gỗ', 'xylem', { size: 18, weight: 800, fill: BLUE }) + line(334, 232, 334, 226, MUTED, 2);
    return pic(s, 272);
  })();

  /* a whole plant: stem (x 190..210), ground at y = G, xylem drawn inside (blue, arrows up); optional phloem (orange, arrows down) and tuber */
  function plant(opts) {
    var G = opts.ground, top = opts.top, cx = 200, s = '', i;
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
    plant({ ground: 196, top: 60, h: 262 }) +
    T(310, 120, 'mạch gỗ', 'xylem', { size: 18, weight: 800, fill: BLUE }) + line(266, 114, 206, 120, MUTED, 2) +
    T(310, 162, 'dòng đi lên', 'upward stream', { size: 18, weight: 800, fill: BLUE }) +
    T(80, 232, 'rễ hút nước', 'roots take in water', { size: 18, weight: 800, fill: INK }), 262);

  /* Chain C3: water vapour leaving the leaf pulls the whole column of water up the xylem (like sucking a straw) */
  var picPull = (function () {
    var s = '', i;
    s += rect(0, 216, 400, 44, '#e7c58f', null, 0) + line(0, 216, 400, 216, SOIL_D, 2.5);
    s += leaf(206, 84, 316, 60, 20);
    s += rect(190, 60, 26, 194, '#dcfce7', LEAF_D, 6);
    for (i = 0; i < 9; i++) s += circ(203, 236 - i * 20, 8, '#60a5fa', VAP_D, 1.5) + (i < 8 ? line(203, 228 - i * 20, 203, 224 - i * 20, BLUE, 3) : '');
    s += circ(232, 80, 7, '#60a5fa', VAP_D, 1.5) + circ(258, 74, 7, '#60a5fa', VAP_D, 1.5);
    s += puff(306, 90, 8) + puff(326, 108, 9) + puff(350, 124, 10);
    s += T(320, 166, 'hơi nước ra', 'vapour leaves', { size: 18, weight: 800, fill: VAP_D });
    s += arr(150, 210, 150, 84, RED, 6);
    s += T(126, 140, 'kéo lên', 'pulled up', { size: 18, weight: 800, fill: RED, anchor: 'end' });
    s += T(112, 34, 'cột nước trong mạch gỗ', 'the water column in the xylem', { size: 18, weight: 800, fill: BLUE });
    return pic(s, 260);
  })();

  /* Chain D1: two streams in the stem: xylem (blue, up) and phloem (orange, down to the tuber) */
  var picTwoFlows = pic(
    plant({ ground: 222, top: 72, h: 312, phloem: true, tuber: true }) +
    T(78, 146, 'mạch gỗ', 'xylem', { size: 18, weight: 800, fill: BLUE }) + line(118, 150, 190, 150, MUTED, 2) +
    T(78, 184, 'nước đi lên', 'water goes up', { size: 18, weight: 800, fill: BLUE }) +
    T(322, 146, 'mạch rây', 'phloem', { size: 18, weight: 800, fill: ORANGE }) + line(282, 150, 210, 150, MUTED, 2) +
    T(322, 184, 'chất hữu cơ', 'organic matter', { size: 18, weight: 800, fill: ORANGE }) +
    T(330, 284, 'củ', 'tuber', { size: 18, weight: 800, fill: '#7c2d12' }), 312);

  /* Chain D2: celery in coloured water; the cut stalk shows coloured dots (xylem) */
  var picCelery = (function () {
    var s = T(200, 28, 'Cần tây cắm vào nước pha màu', 'Celery in coloured water', { size: 18, weight: 800, fill: INK });
    s += poly([[48, 128], [132, 128], [124, 236], [56, 236]], '#f1f5f9', '#94a3b8', 2.5) + poly([[52, 168], [128, 168], [124, 234], [56, 234]], '#fca5a5');
    s += rect(84, 88, 12, 142, '#bbf7d0', LEAF_D, 4) + line(88, 92, 88, 226, RED, 2) + line(92, 92, 92, 226, RED, 2);
    s += leaf(90, 92, 52, 68, 12, '#86efac', LEAF_D, RED) + leaf(90, 92, 128, 68, 12, '#86efac', LEAF_D, RED) + leaf(90, 88, 90, 62, 8, '#86efac', LEAF_D, RED);
    s += arr(150, 150, 214, 150, MUTED, 4) + T(182, 116, '30–60 phút', '30–60 min', { size: 18, weight: 800, fill: MUTED });
    /* the cut stalk: a U-shaped section with coloured dots near the outer edge */
    s += path('M250,100 Q240,150 268,184 Q300,206 332,184 Q360,150 350,100 Q330,118 300,118 Q270,118 250,100 Z', '#dcfce7', LEAF_D, 2.5);
    [[262, 128], [270, 158], [290, 178], [310, 178], [330, 158], [338, 128]].forEach(function (p) { s += circ(p[0], p[1], 6, RED, '#991b1b', 1.5); });
    s += T(300, 228, 'mặt cắt: chấm màu', 'cut end: coloured dots', { size: 18, weight: 800, fill: RED });
    s += T(300, 76, 'mạch gỗ', 'xylem', { size: 18, weight: 800, fill: BLUE }) + line(278, 100, 266, 122, MUTED, 2);
    return pic(s, 252);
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
    T(98, 268, 'A: ngắt hết lá', 'A: leaves removed', { size: 18, weight: 800, fill: INK }) +
    T(302, 268, 'B: còn lá', 'B: leaves kept', { size: 18, weight: 800, fill: INK }) +
    T(98, 306, 'túi gần như khô', 'bag nearly dry', { size: 18, weight: 800, fill: MUTED }) +
    T(302, 306, 'túi đọng nước', 'drops in the bag', { size: 18, weight: 800, fill: BLUE }), 330);

  /* Chain E2: an open stoma on a sunny leaf: vapour leaves carrying heat, CO2 comes in */
  var picCooling = pic(
    sun(40, 42, 16) +
    leaf(60, 204, 340, 120, 40) +
    circ(216, 160, 40, '#f0fdf4', '#475569', 2.5) + stoma(216, 160, 0.7, true) +
    puff(246, 116, 8) + puff(266, 98, 9) + puff(290, 82, 10) + heat(318, 108) + heat(336, 92) +
    arr(108, 140, 190, 156, CO2, 5) + T(92, 112, 'CO₂ vào', 'CO₂ in', { size: 18, weight: 800, fill: CO2 }) +
    T(250, 36, 'hơi nước mang nhiệt đi', 'vapour carries heat away', { size: 18, weight: 800, fill: VAP_D }) +
    T(200, 240, 'lá không bị quá nóng', 'the leaf does not overheat', { size: 18, weight: 800, fill: LEAF_D }), 264);

  /* Chain E3: what makes transpiration stronger: sun, dry air, wind; dark or dry soil closes the stomata */
  var picFactors = (function () {
    var s = T(200, 30, 'Lá thoát hơi nước mạnh hơn khi', 'Leaves give off more vapour when it is', { size: 18, weight: 800, fill: INK });
    s += rect(10, 60, 120, 130, '#fff', '#cbd5e1', 14) + rect(140, 60, 120, 130, '#fff', '#cbd5e1', 14) + rect(270, 60, 120, 130, '#fff', '#cbd5e1', 14);
    s += sun(70, 104, 18) + T(70, 160, 'nắng', 'sunny', { size: 18, weight: 800, fill: INK });
    /* dry air: cracked ground and a hot haze */
    s += line(166, 120, 234, 120, SOIL_D, 3) + path('M180,120 l6,8 l-3,7 M214,120 l-5,9 l4,6', null, SOIL_D, 2) + heat(186, 108) + heat(200, 104) + heat(214, 108);
    s += T(200, 160, 'không khí khô', 'dry air', { size: 18, weight: 800, fill: INK });
    s += path('M290,96 q25,-12 50,0 q20,10 34,-2', null, MUTED, 4) + path('M286,114 q30,-12 60,0 q16,8 26,-2', null, MUTED, 4) + path('M296,132 q22,-10 44,0', null, MUTED, 4);
    s += T(330, 160, 'có gió', 'windy', { size: 18, weight: 800, fill: INK });
    s += rect(10, 204, 380, 108, '#fee2e2', RED, 14);
    s += T(200, 232, 'Đa số cây: ban đêm hoặc đất khô', 'Most plants: at night or in dry soil', { size: 18, weight: 800, fill: RED });
    s += T(200, 276, 'khí khổng thường đóng', 'the stomata usually close', { size: 18, weight: 800, fill: RED });
    return pic(s, 324);
  })();

  /* Summary map: the whole lesson in one picture (400 wide so labels stay readable on a phone) */
  var figMap = (function () {
    function cell(x, y, w, h, inner, name, desc, color) {
      return rect(x, y, w, h, '#fff', color, 16) + inner +
        T(x + w / 2, y + h - 62, name.vi, name.en, { size: 18, weight: 800, fill: color }) +
        T(x + w / 2, y + h - 22, desc.vi, desc.en, { size: 18, weight: 700, fill: INK });
    }
    var s = '<svg viewBox="0 0 400 720" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="720" fill="#f8fafc"/>' +
      '<g stroke="#94a3b8" stroke-width="4" fill="none"><path d="M200,124 L100,142"/><path d="M200,124 L300,142"/><path d="M200,124 L200,560"/></g>';
    /* 1 stomata: CO2 in, O2 out */
    s += cell(8, 142, 184, 196, stoma(104, 192, 0.8, true) + arr(44, 232, 92, 202, CO2, 4) + arr(118, 186, 150, 166, O2, 4) +
      T(30, 252, 'CO₂', 'CO₂', { size: 18, weight: 800, fill: CO2 }) + T(156, 172, 'O₂', 'O₂', { size: 18, weight: 800, fill: O2, anchor: 'start' }),
      q('Khí khổng', 'Stomata'), q('CO₂ vào, O₂ ra', 'CO₂ in, O₂ out'), LEAF_D);
    /* 2 root hairs: water and minerals in */
    var rh = rect(216, 152, 96, 106, SOIL, null, 8) + rect(312, 152, 62, 106, '#fef3c7', ROOT_D, 0) + rect(344, 152, 14, 106, XYL, BLUE, 0);
    [172, 206, 240].forEach(function (y) { rh += line(314, y, 262, y, ROOT_D, 8) + line(314, y, 263, y, '#fef3c7', 4); });
    rh += arr(226, 206, 342, 206, BLUE, 4) + arr(351, 250, 351, 160, BLUE, 4);
    s += cell(208, 142, 184, 196, rh, q('Lông hút', 'Root hairs'), q('hút nước, khoáng', 'take in water, minerals'), ROOT_D);
    /* 3 xylem: water up */
    s += cell(8, 354, 184, 196, leaf(100, 378, 148, 368, 8) + leaf(100, 378, 52, 368, 8) + rect(88, 374, 24, 74, XYL, BLUE, 6) + arr(100, 440, 100, 382, BLUE, 6) +
      path('M100,448 L82,462 M100,448 L118,462 M100,448 L100,464', null, ROOT_D, 3),
      q('Mạch gỗ', 'Xylem'), q('nước đi lên', 'water goes up'), BLUE);
    /* 4 phloem: organic matter from the leaf to where it is used */
    s += cell(208, 354, 184, 196, leaf(300, 372, 246, 360, 10) + rect(288, 370, 24, 92, PHL, ORANGE, 6) + arr(300, 380, 300, 456, ORANGE, 6) +
      line(312, 452, 326, 452, ORANGE, 5) + '<ellipse cx="348" cy="452" rx="22" ry="12" fill="#c2410c" stroke="#7c2d12" stroke-width="2"/>',
      q('Mạch rây', 'Phloem'), q('chở chất hữu cơ', 'carries organic matter'), ORANGE);
    /* 5 transpiration: pull and cooling */
    s += cell(8, 566, 384, 146, leaf(60, 640, 190, 604, 18) + puff(204, 598, 8) + puff(224, 584, 9) + puff(246, 572, 10) + heat(266, 600) +
      arr(320, 650, 320, 586, RED, 5),
      q('Thoát hơi nước', 'Transpiration'), q('kéo nước lên, làm mát lá', 'pulls water up, cools the leaf'), VAP_D);
    s += rect(60, 12, 280, 112, '#dcfce7', LEAF_D, 18) +
      T(200, 48, 'CÂY TRAO ĐỔI CHẤT', 'EXCHANGE IN PLANTS', { size: 20, weight: 800, fill: LEAF_D }) +
      T(200, 94, 'khí, nước, chất dinh dưỡng', 'gases, water, nutrients', { size: 18, weight: 800, fill: INK });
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
    return s + T(cx + 42, TUBE.water + 10, '?', '?', { size: 26, weight: 800, fill: RED });
  }
  var picCutLeaves = pic(
    twigTube(105, 6) + twigTube(295, 2) +
    T(105, 236, 'Cành A: đủ lá', 'Twig A: all leaves', { size: 18, weight: 800, fill: INK }) +
    T(295, 236, 'Cành B: ít lá', 'Twig B: few leaves', { size: 18, weight: 800, fill: INK }), 270);

  /* Added 11/12/2026 (Tự soạn theo nội dung bài; words and pictures our own) */
  /* apply: a sweet potato bed with most tips and leaves picked (stubs), a basket of picked tips, and a dashed tuber with "?" underground. */
  var picSweetPotato = pic(
    rect(0, 128, 400, 152, '#e7c58f', null, 0) + line(0, 128, 400, 128, SOIL_D, 2.5) +
    path('M30,126 Q70,116 110,124 Q150,132 190,122 Q230,114 270,124', null, '#65a30d', 5) +
    [60, 100, 150, 230, 255].map(function (x) { return line(x, 124, x + 4, 104, '#65a30d', 4) + circ(x + 4, 104, 3, '#fef3c7', LEAF_D, 1.5); }).join('') +
    leaf(126, 128, 118, 88, 13) + leaf(200, 122, 214, 86, 13) +
    path('M300,92 L380,92 L368,128 L312,128 Z', '#d97706', '#92400e', 2.5) + line(306, 104, 374, 104, '#92400e', 2) + line(309, 116, 371, 116, '#92400e', 2) +
    leaf(318, 92, 300, 60, 9) + leaf(336, 92, 338, 54, 9) + leaf(354, 92, 372, 62, 9) +
    T(150, 40, 'Hái nhiều ngọn, lá', 'Many tips and leaves picked', { size: 18, weight: 800, fill: INK }) +
    path('M190,128 Q188,150 196,166', null, ROOT_D, 3) +
    '<ellipse class="tuber-unknown" cx="206" cy="190" rx="48" ry="22" transform="rotate(12 206 190)" fill="#fed7aa" fill-opacity="0.4" stroke="#7c2d12" stroke-width="2.5" stroke-dasharray="7 5"/>' +
    T(206, 200, '?', '?', { size: 28, weight: 800, fill: RED }) +
    T(200, 244, 'Củ dưới đất: ?', 'Tuber underground: ?', { size: 18, weight: 800, fill: '#7c2d12' }), 280);

  KL.registerLesson({
    id: 'b7-plant-transport',
    version: 7,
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
          { text: q('Vẫn khô, vì nước chỉ có ở rễ và thân', 'Still dry, because water stays in the root and stem') },
          { text: q('Mờ đi và đọng nhiều giọt nước nhỏ', 'Misty, with lots of tiny drops of water') },
          { text: q('Phồng to lên vì lá thải ra rất nhiều khí', 'Puffed up, because the leaves give off lots of gas') }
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
          { type: 'callout', kind: 'myth', text: q('**“Khí khổng lúc nào cũng mở.”** Sai. Ở hầu hết các cây, khí khổng mở khi có ánh sáng và đủ nước. Thiếu nước thì khí khổng khép lại. Ở đa số cây, khí khổng thường đóng vào ban đêm.',
            '**"Stomata are always open."** Wrong. In most plants the stomata open in light when there is enough water. Short of water, they close. In most plants the stomata usually close at night.') },
          { type: 'check', question: { id: 'c-noon', type: 'mcq',
            prompt: q('Chậu cây để ngoài nắng nhưng ba ngày chưa tưới, đất khô nứt. Khí khổng ở lá cây lúc này thế nào?',
              'A potted plant stands in the sun but has not been watered for three days, and the soil is cracked. What are its stomata like?'),
            options: [
              { text: q('Mở rộng để lấy hơi nước từ không khí', 'Wide open, to take water vapour from the air'),
                feedback: q('Cây không lấy nước qua khí khổng. Nước vào cây qua rễ, còn khí khổng là nơi hơi nước đi ra.', 'Plants do not take in water through the stomata. Water comes in through the roots; the stomata are where vapour goes out.') },
              { text: q('Khép lại vì tế bào khí khổng xẹp', 'Closed, because the guard cells go limp'), correct: true,
                feedback: q('Đúng. Thiếu nước, tế bào khí khổng xẹp xuống nên khí khổng khép lại, giữ nước cho cây.', 'Right. Short of water, the guard cells go limp, so the stomata close and the plant keeps its water.') },
              { text: q('Mở rộng vì trời đang có nắng', 'Wide open, because it is sunny'),
                feedback: q('Ánh sáng giúp khí khổng mở, nhưng còn phải đủ nước. Đất khô thì tế bào khí khổng xẹp, khí khổng khép lại.', 'Light helps stomata open, but the plant also needs enough water. In dry soil the guard cells go limp and the stomata close.') }
            ],
            explain: q('Khí khổng mở khi có ánh sáng **và** đủ nước. Thiếu một trong hai thì khí khổng khép lại.', 'Stomata open when there is light **and** enough water. Without either one, they close.') } },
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
              { text: q('Từ đất, theo mạch gỗ đi vào củ', 'From the soil, through the xylem'),
                feedback: q('Đất chỉ cho nước và chất khoáng. Chất hữu cơ do lá tạo ra khi quang hợp.', 'The soil only gives water and minerals. Organic matter is made by the leaves in photosynthesis.') },
              { text: q('Từ lá, theo mạch rây xuống củ', 'From the leaves, through the phloem'), correct: true,
                feedback: q('Chính xác. Lá quang hợp tạo chất hữu cơ, mạch rây chở xuống củ để dự trữ.', 'Exactly. The leaves make organic matter in photosynthesis, and the phloem carries it down to the tuber to be stored.') },
              { text: q('Từ lá, theo mạch gỗ đi xuống củ', 'From the leaves, down through the xylem'),
                feedback: q('Đúng là từ lá, nhưng mạch gỗ chỉ chở nước và chất khoáng đi lên. Đi xuống là mạch rây.', 'It does come from the leaves, but the xylem only carries water and minerals up. Going down is the phloem.') }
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
            prompt: q('Xếp các chặng đường đi của nước trong cây theo đúng thứ tự, từ đất ra không khí.', 'Put the stages of water\'s journey through a plant in order, from the soil out into the air.'),
            items: [
              { text: q('Đất', 'Soil') },
              { text: q('Lông hút của rễ', 'Root hairs') },
              { text: q('Mạch gỗ của rễ', 'Xylem in the root') },
              { text: q('Mạch gỗ của thân', 'Xylem in the stem') },
              { text: q('Lá', 'Leaf') },
              { text: q('Khí khổng (ra ngoài thành hơi nước)', 'Stomata (out as water vapour)') }
            ],
            wrongFeedback: q('Nước vào rễ qua lông hút trước rồi mới tới mạch gỗ. Mạch gỗ nối từ rễ lên thân tới lá. Ra khỏi lá qua khí khổng là chặng cuối.',
              'Water enters the root through the root hairs before it reaches the xylem. The xylem runs from the root up the stem to the leaves. Leaving through the stomata comes last.'),
            explain: q('Đất → lông hút → mạch gỗ của rễ → mạch gỗ của thân → lá → khí khổng. Đó là dòng đi lên.', 'Soil → root hairs → xylem in the root → xylem in the stem → leaf → stomata. That is the upward stream.') },

          { id: 'p-vessels', type: 'classify', kind: 'explain',
            prompt: q('Mỗi thứ sau đây đi theo mạch gỗ hay mạch rây?', 'Does each of these travel in the xylem or in the phloem?'),
            buckets: [
              { id: 'xylem', label: q('Mạch gỗ', 'Xylem') },
              { id: 'phloem', label: q('Mạch rây', 'Phloem') }
            ],
            items: [
              { text: q('Nước từ rễ lên lá', 'Water from the root to the leaves'), bucket: 'xylem', feedback: q('Nước đi lên theo mạch gỗ, đó là dòng đi lên.', 'Water goes up in the xylem: the upward stream.') },
              { text: q('Chất khoáng hoà tan trong nước', 'Minerals dissolved in water'), bucket: 'xylem', feedback: q('Chất khoáng hoà tan đi cùng nước, lên theo mạch gỗ.', 'Dissolved minerals travel with the water, up the xylem.') },
              { text: q('Chất hữu cơ từ lá về củ khoai', 'Organic matter from the leaves to a potato'), bucket: 'phloem', feedback: q('Chất hữu cơ do lá làm ra đi theo mạch rây tới củ để dự trữ.', 'Organic matter made by the leaves goes in the phloem to the tuber to be stored.') },
              { text: q('Chất hữu cơ nuôi quả đang lớn', 'Organic matter feeding a growing fruit'), bucket: 'phloem', feedback: q('Quả cần chất hữu cơ để lớn, mạch rây chở tới từ lá.', 'A fruit needs organic matter to grow, and the phloem brings it from the leaves.') },
              { text: q('Dòng đi lên từ rễ', 'The upward stream from the root'), bucket: 'xylem', feedback: q('Dòng đi lên là nước và chất khoáng trong mạch gỗ.', 'The upward stream is water and minerals in the xylem.') },
              { text: q('Chất hữu cơ chuyển tới hạt để dự trữ', 'Organic matter sent to seeds to be stored'), bucket: 'phloem', feedback: q('Hạt là nơi dự trữ, chất hữu cơ tới đó theo mạch rây.', 'Seeds are a store, and organic matter reaches them through the phloem.') }
            ],
            explain: q('Mạch gỗ chở nước và chất khoáng đi lên. Mạch rây chở chất hữu cơ từ lá tới nơi cần dùng hoặc dự trữ.', 'The xylem carries water and minerals up. The phloem carries organic matter from the leaves to where it is used or stored.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Bạn Nam viết: “Nước và chất khoáng đi lên thân theo mạch rây, còn chất hữu cơ từ lá đi theo mạch gỗ.” Nam sai ở đâu?',
              'Nam wrote: "Water and minerals go up the stem in the phloem, and organic matter from the leaves travels in the xylem." Where is Nam wrong?'),
            options: [
              { text: q('Nam đổi chỗ hai loại mạch cho nhau', 'Nam swapped the two kinds of vessel'), correct: true,
                feedback: q('Đúng vậy. Nước và chất khoáng đi trong mạch gỗ, chất hữu cơ đi trong mạch rây. Nam viết ngược.', 'Yes. Water and minerals travel in the xylem, organic matter in the phloem. Nam has them the wrong way round.') },
              { text: q('Nước phải đi xuống, chất hữu cơ đi lên', 'Water should go down, organic matter up'),
                feedback: q('Nam viết đúng chiều đi là nước từ rễ đi lên, nhưng nhầm tên hai loại mạch dẫn.', 'Nam has the directions right: water goes up from the root. The mistake is the names of the vessels.') },
              { text: q('Chất khoáng không đi qua thân cây', 'Minerals do not go through the stem'),
                feedback: q('Chất khoáng hoà tan trong nước nên đi cùng nước lên thân, lên lá.', 'Minerals are dissolved in the water, so they go up the stem to the leaves with it.') }
            ],
            explain: q('Con nhớ cặp này nhé, mạch **gỗ** chở nước đi lên, còn mạch **rây** chở chất hữu cơ từ lá đi.', 'Remember the pairs: the **xylem** carries water up, the **phloem** carries organic matter from the leaves.') },

          { id: 'p-night', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu trời tối hẳn, ở hầu hết các cây, khí khổng và dòng nước đi lên trong thân sẽ thế nào?', 'If it gets fully dark, what happens to the stomata and the upward stream of water in most plants?'),
            options: [
              { text: q('Khí khổng mở to hơn để lấy CO₂', 'The stomata open wider to take in CO₂'),
                feedback: q('Không có ánh sáng thì lá không quang hợp, không cần lấy CO₂. Ở đa số cây, khí khổng thường đóng vào ban đêm.', 'Without light the leaf does not photosynthesise, so it does not need CO₂. In most plants the stomata usually close at night.') },
              { text: q('Khí khổng đóng, dòng nước chậm hẳn lại', 'The stomata close; the stream slows right down'), correct: true,
                feedback: q('Đúng. Khí khổng đóng thì hơi nước gần như không thoát ra, mất lực kéo ở lá nên dòng nước đi lên chậm hẳn.', 'Right. With the stomata shut, almost no vapour leaves, so the pull at the leaves is lost and the upward stream slows right down.') },
              { text: q('Không đổi, vì rễ vẫn đang hút nước', 'No change, because the roots still take in water'),
                feedback: q('Lực kéo chính của dòng nước là thoát hơi nước ở lá. Khí khổng đóng thì lực kéo ấy gần như mất.', 'The main pull on the stream is transpiration at the leaves. When the stomata close, that pull almost disappears.') }
            ],
            explain: q('Ánh sáng làm khí khổng mở. Thoát hơi nước qua khí khổng là lực kéo dòng nước đi lên.', 'Light opens the stomata. Transpiration through the stomata is the pull on the upward stream.') },

          { id: 'p-waste', type: 'mcq', kind: 'explain',
            prompt: q('Bạn Lan nói: “Cây thoát hơi nước chỉ làm phí nước, cây không cần việc đó.” Con thấy thế nào?', 'Lan says: "Transpiration just wastes water; the plant does not need it." What do you think?'),
            options: [
              { text: q('Đúng, cây nên giữ hết nước lại trong lá', 'Right, the plant should keep all its water in the leaves'),
                feedback: q('Nếu giữ hết nước, lá mất lực kéo, nước và chất khoáng khó lên lá, lá lại dễ bị nóng.', 'If it kept all its water, the leaves would lose their pull, water and minerals would struggle to get up, and the leaves would overheat.') },
              { text: q('Sai, thoát hơi nước kéo nước lên và làm mát lá', 'Wrong: it pulls water up and cools the leaves'), correct: true,
                feedback: q('Chính xác. Thoát hơi nước kéo nước, chất khoáng lên lá và làm mát lá. Khí khổng mở còn cho CO₂ vào.', 'Exactly. Transpiration pulls water and minerals up to the leaves and cools them. Open stomata also let CO₂ in.') },
              { text: q('Đúng, hơi nước chỉ thoát ra khi cây bị bệnh', 'Right, vapour only leaves when a plant is ill'),
                feedback: q('Cây khoẻ nào cũng thoát hơi nước mỗi ngày, như thí nghiệm túi nylon đã cho thấy.', 'Every healthy plant gives off vapour every day, as the plastic bag experiment showed.') }
            ],
            explain: q('Thoát hơi nước là lực kéo ở đầu trên của dòng đi lên và giúp điều hoà nhiệt độ của lá.', 'Transpiration is the pull at the top of the upward stream, and it helps keep the leaves at the right temperature.') },

          { id: 'p-weather', type: 'mcq', kind: 'predict',
            prompt: q('Cùng một chậu cây, đất luôn đủ nước. Lúc nào lá thoát hơi nước mạnh nhất?', 'The same potted plant, always well watered. When do its leaves give off the most vapour?'),
            options: [
              { text: q('Trưa nắng, hanh khô, có gió', 'A sunny, dry, windy noon'), correct: true,
                feedback: q('Đúng. Nắng làm khí khổng mở, không khí khô và gió đưa hơi nước đi nhanh, nên lá thoát hơi nước mạnh nhất.', 'Right. Sun opens the stomata, and dry air and wind carry the vapour away fast, so the leaves give off the most.') },
              { text: q('Sáng sớm nồm ẩm, lặng gió', 'A damp, still early morning'),
                feedback: q('Không khí ẩm đã nhiều hơi nước nên hơi nước từ lá thoát ra chậm. Lặng gió cũng làm chậm hơn.', 'Humid air already holds lots of vapour, so vapour leaves the leaf slowly. Still air slows it too.') },
              { text: q('Nửa đêm mát trời, lặng gió', 'A cool, still midnight'),
                feedback: q('Ở đa số cây, khí khổng thường đóng vào ban đêm nên hơi nước gần như không thoát ra.', 'In most plants the stomata usually close at night, so almost no vapour leaves.') }
            ],
            explain: q('Ánh sáng mở khí khổng. Không khí càng khô, gió càng mạnh thì thoát hơi nước càng mạnh.', 'Light opens the stomata. The drier the air and the stronger the wind, the more vapour leaves.') },

          /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.4 "Matter Cycling and Photosynthesis", CC BY-NC 4.0; words and pictures our own) */
          { id: 'b7-pt-whatif-cut-leaves', type: 'mcq', kind: 'what-if',
            figure: { svg: picCutLeaves, alt: q('Hai ống nước đặt cạnh nhau: ống A cắm cành dâu tằm đủ lá, ống B cắm cành đã cắt bớt phần lớn lá có dấu hỏi ở mực nước.', 'Two water tubes side by side: tube A holds a leafy mulberry twig, tube B holds a trimmed twig with a question mark at the water line.') },
            prompt: q('Hai cành dâu tằm giống nhau cắm vào hai ống nước bằng nhau (minh hoạ). Cắt bớt hai phần ba lá ở cành B thì sau một buổi ống nào hạ nước nhiều hơn?', 'Two matching mulberry twigs stand in identical water tubes side by side (illustrative). If two-thirds of the leaves are cut off twig B, which tube drops more after one afternoon?'),
            options: [
              { text: q('Ống A hạ nhiều hơn vì nhiều lá nên thoát hơi nước mạnh hơn', 'Tube A drops more because more leaves transpire more water'), correct: true,
                feedback: q('Đúng. Thoát hơi nước qua khí khổng ở lá tạo lực hút kéo nước lên; cành A còn nguyên lá nên thoát hơi nước nhiều và hút nước nhanh hơn.', 'Right. Transpiration through leaf stomata pulls water upward; intact twig A has more leaves, so it transpires and draws up water faster.') },
              { text: q('Ống B hạ nhiều hơn vì cắt lá làm cành chảy nước nhanh hơn', 'Tube B drops more because cutting leaves makes water leak faster'),
                feedback: q('Giảm số lá làm giảm tổng diện tích khí khổng thoát hơi nước, nên lực hút nước từ ống lên thân của cành B yếu hơn cành A.', 'Removing leaves cuts the total stomatal area for transpiration, making twig B pull less water up the stem than twig A.') },
              { text: q('Mực nước hai ống hạ bằng nhau vì hai cành đều cắm cùng độ sâu', 'Both water levels drop equally because both twigs sit at the same depth'),
                feedback: q('Tốc độ hút nước phụ thuộc mạnh vào tốc độ thoát hơi nước qua lá, không chỉ phụ thuộc độ sâu cắm cành trong ống.', 'Water uptake speed depends strongly on transpiration rate through leaves, not merely on how deep the stem sits in water.') }
            ],
            explain: q('Càng nhiều lá thì tổng lượng hơi nước thoát qua khí khổng càng lớn, kéo dòng nước hút lên thân càng nhanh; cắt bớt lá làm nước hút lên chậm hơn.', 'More leaves mean greater total transpiration through stomata and faster upward water pull; cutting leaves slows water uptake.') },

          { id: 'p-photo', type: 'mcq', kind: 'connect',
            figure: {
              svg: '<svg viewBox="0 0 400 356" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="356" rx="16" fill="#f8fafc"/>' +
                '<rect x="14" y="14" width="372" height="68" rx="14" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>' +
                KL.svg.t(200, 45, 'Đất khô: thiếu nước', 'Dry soil: little water', { size: 22, weight: 700, fill: '#b45309' }) +
                KL.svg.arrow(200, 86, 200, 108, '#dc2626', 4) +
                '<rect x="14" y="112" width="372" height="68" rx="14" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>' +
                KL.svg.t(200, 143, 'Khí khổng đóng lại', 'Stomata close', { size: 22, weight: 700, fill: '#dc2626' }) +
                KL.svg.arrow(200, 184, 200, 206, '#15803d', 4) +
                '<rect x="14" y="210" width="372" height="68" rx="14" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/>' +
                KL.svg.t(200, 241, 'Thiếu CO₂: quang hợp giảm', 'Less CO₂: photosynthesis slows', { size: 22, weight: 700, fill: '#15803d' }) +
                KL.svg.t(200, 316, 'Giữ được nước, nhưng thiếu CO₂', 'Water is saved, but CO₂ is cut off', { size: 22, weight: 700, fill: '#1e293b' }) +
                '</svg>',
              alt: q('Sơ đồ nối bài Quang hợp: đất khô làm khí khổng đóng chặt để giữ nước, nhưng chặn CO2 vào lá nên quang hợp giảm mạnh.', 'Bridge diagram to Photosynthesis: dry soil closes stomata to save water, blocking CO2 entry so photosynthesis drops.')
            },
            prompt: q('Ở bài Quang hợp, lá cần nước và CO₂ để tạo glucose. Nếu đất khô làm khí khổng đóng cả ngày, quang hợp sẽ thế nào?',
              'In the Photosynthesis lesson, a leaf needs water and CO₂ to make glucose. If dry soil keeps the stomata shut all day, what happens to photosynthesis?'),
            options: [
              { text: q('Giảm, vì CO₂ không vào được lá', 'It drops: CO₂ cannot get into the leaf'), correct: true,
                feedback: q('Chính xác. Khí khổng đóng thì CO₂ không vào được lá, lại thêm thiếu nước, nên quang hợp giảm mạnh.', 'Exactly. With the stomata shut, CO₂ cannot get in, and water is short too, so photosynthesis drops sharply.') },
              { text: q('Vẫn như cũ, vì lá vẫn nhận đủ ánh sáng', 'No change, because the leaf still gets light'),
                feedback: q('Ánh sáng chỉ là một điều kiện. Quang hợp còn cần CO₂ và nước, mà CO₂ phải vào qua khí khổng.', 'Light is only one condition. Photosynthesis also needs CO₂ and water, and CO₂ must come in through the stomata.') },
              { text: q('Tăng lên, vì lá giữ lại được nhiều nước', 'It rises, because the leaf keeps more water'),
                feedback: q('Lá bớt mất nước thật, nhưng CO₂ lại không vào được nên lá không tạo ra nhiều glucose.', 'The leaf loses less vapour, but CO₂ cannot get in, so it cannot make much glucose.') }
            ],
            explain: q('Nước (qua mạch gỗ) và CO₂ (qua khí khổng) đều là nguyên liệu quang hợp. Thiếu một thứ, quang hợp giảm.', 'Water (through the xylem) and CO₂ (through the stomata) are both raw materials of photosynthesis. Short of either, photosynthesis drops.') }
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
              { text: q('Để giảm thoát hơi nước khi rễ còn yếu', 'To cut water loss while the roots are weak'), correct: true,
                feedback: q('Đúng. Rễ mới trồng hút nước còn kém. Ít lá, trời râm thì lá thoát ít hơi nước nên cây không bị héo.', 'Right. Freshly moved roots take in little water. Fewer leaves and a cloudy day mean less vapour lost, so the plant does not wilt.') },
              { text: q('Để cây nhẹ hơn, mang đi trồng cho dễ', 'To make the plant lighter and easier to carry'),
                feedback: q('Cây nhẹ hơn một chút thật, nhưng mục đích chính là giảm thoát hơi nước khi rễ chưa hút đủ nước.', 'It is a little lighter, but the main aim is to cut water loss while the roots cannot yet take in enough.') },
              { text: q('Để lá ngừng quang hợp trong vài ngày đầu', 'So the leaves stop photosynthesising at first'),
                feedback: q('Cây vẫn cần quang hợp. Tỉa lá và chọn ngày râm là để lá bớt mất nước, không phải để ngừng quang hợp.', 'The plant still needs to photosynthesise. Trimming and a cloudy day are about losing less water, not stopping photosynthesis.') }
            ],
            explain: q('Rễ hút vào bao nhiêu nước thì lá chỉ nên thoát ra chừng ấy. Rễ yếu thì phải giảm thoát hơi nước.', 'The leaves should not lose more water than the roots can take in. Weak roots mean transpiration must be cut down.') },

          { id: 'a-fertiliser', type: 'mcq', kind: 'real-world',
            prompt: q('Bác nông dân rải phân lên ruộng lúc đất khô nẻ và không tưới. Lúa hút được rất ít phân. Vì sao?', 'A farmer spreads fertiliser on a field while the soil is dry and cracked, and does not water it. The rice takes up very little of it. Why?'),
            options: [
              { text: q('Rễ chỉ hút chất khoáng đã hoà tan trong nước', 'Roots only take up minerals dissolved in water'), correct: true,
                feedback: q('Đúng. Chất khoáng phải hoà tan trong nước thì lông hút mới hút được. Đất khô thì phân nằm yên đó.', 'Right. Minerals must be dissolved in water before root hairs can take them in. In dry soil the fertiliser just sits there.') },
              { text: q('Phân phải rắc lên lá thì cây mới hút được', 'Fertiliser must go on the leaves for the plant to use it'),
                feedback: q('Cây hút chất khoáng chủ yếu qua rễ, từ đất. Vấn đề ở đây là đất không có nước để hoà tan phân.', 'Plants take in minerals mainly through the roots, from the soil. The problem here is there is no water to dissolve the fertiliser.') },
              { text: q('Đất khô làm phân bay hết lên trời', 'Dry soil makes the fertiliser fly away into the air'),
                feedback: q('Phân không tự bay đi. Phân vẫn nằm trong đất nhưng chưa hoà tan nên rễ không hút được.', 'The fertiliser does not fly away. It is still in the soil, but it is not dissolved, so the roots cannot take it up.') }
            ],
            explain: q('Cây chỉ hút được chất khoáng đã hoà tan trong nước, nên bón phân phải kèm giữ đất đủ ẩm.', 'Plants can only take up minerals dissolved in water, so fertilising must go with keeping the soil damp.') },

          { id: 'a-shade', type: 'mcq', kind: 'real-world',
            prompt: q('Trưa hè, đứng dưới bóng cây thấy mát hơn đứng dưới mái tôn. Ngoài việc che nắng, cây còn làm mát nhờ đâu?', 'On a summer noon, standing under a tree feels cooler than under a metal roof. Apart from the shade, how else does the tree cool things?'),
            options: [
              { text: q('Lá hút hết hơi nóng vào trong thân cây', 'The leaves suck all the heat down into the trunk'),
                feedback: q('Cây không tích hơi nóng vào thân, mà hơi nước bay ra sẽ mang bớt nhiệt khỏi lá.', 'A tree does not store heat in its trunk. Heat is carried away from the leaves by water vapour.') },
              { text: q('Lá thoát hơi nước, mang bớt nhiệt đi', 'The leaves give off vapour that carries heat away'), correct: true,
                feedback: q('Đúng. Hơi nước thoát ra ở lá mang theo nhiệt, làm lá và không khí quanh cây mát hơn.', 'Right. Vapour leaving the leaves carries heat with it, cooling the leaves and the air around the tree.') },
              { text: q('Lá thải nhiều CO₂ làm không khí mát đi', 'The leaves give off lots of CO₂ that cools the air'),
                feedback: q('Ban ngày lá lấy CO₂ vào để quang hợp, và CO₂ không làm mát không khí. Mát là nhờ thoát hơi nước.', 'In the day leaves take CO₂ in for photosynthesis, and CO₂ does not cool the air. The cooling comes from transpiration.') }
            ],
            explain: q('Thoát hơi nước giúp điều hoà nhiệt độ của lá và làm mát môi trường quanh cây.', 'Transpiration helps keep the leaves at the right temperature and cools the area around the plant.') },

          { id: 'a-greens', type: 'mcq', kind: 'real-world',
            prompt: q('Mẹ trồng rau cải, rau muống để ăn lá và thân. Nên bón nhiều loại phân nào nhất?', 'Mum grows mustard greens and water spinach to eat their leaves and stems. Which fertiliser should she use most?'),
            options: [
              { text: q('Phân kali, vì có potassium (K)', 'Potash, because it has potassium (K)'),
                feedback: q('Cây cũng cần potassium, nhưng rau ăn lá cần nhiều nhất là nitrogen để tạo protein và diệp lục.', 'Plants need potassium too, but leafy vegetables need nitrogen most, to make proteins and chlorophyll.') },
              { text: q('Phân lân, vì có phosphorus (P)', 'Phosphate, because it has phosphorus (P)'),
                feedback: q('Cây cũng cần phosphorus, nhưng muốn lá xanh tốt thì cần nhiều nitrogen nhất.', 'Plants need phosphorus too, but for lush green leaves they need nitrogen most.') },
              { text: q('Phân đạm, vì có nitrogen (N)', 'Nitrogen fertiliser, because it has N'), correct: true,
                feedback: q('Đúng. Nitrogen giúp cây tạo protein và diệp lục nên lá xanh, mau lớn. Thiếu nitrogen thì lá vàng.', 'Right. Nitrogen helps a plant make proteins and chlorophyll, so the leaves are green and grow fast. Without it, leaves turn yellow.') }
            ],
            explain: q('Rau ăn lá, ăn thân cần nhiều nitrogen (N). Bón phân phải hợp với loại cây và giai đoạn lớn.', 'Vegetables grown for their leaves and stems need a lot of nitrogen (N). Fertiliser should suit the plant and its stage of growth.') },

          /* Added 11/12/2026 (Tự soạn theo nội dung bài; words and pictures our own) */
          { id: 'b7-pt-apply-sweet-potato-tips', type: 'mcq', kind: 'real-world',
            figure: { svg: picSweetPotato, alt: q('Luống khoai lang bị hái bớt nhiều ngọn và lá trên mặt đất, phía dưới mặt đất có hình củ khoai kèm dấu hỏi.', 'A sweet potato bed with many shoots and leaves picked above ground, and an underground tuber marked with a question mark.') },
            prompt: q('Nhà bà trồng khoai lang, ngày nào cũng hái thật nhiều ngọn và lá để luộc. Củ khoai lang dưới đất sẽ thế nào?', 'Grandma grows sweet potatoes and picks lots of young shoots and leaves to boil every day. What happens to the tubers underground?'),
            options: [
              { text: q('Củ nhỏ hơn, vì ít lá tạo chất hữu cơ chuyển xuống củ', 'Tubers stay smaller, because fewer leaves make organic matter to send down'), correct: true,
                feedback: q('Đúng. Lá quang hợp tạo chất hữu cơ rồi mạch rây chở xuống củ dự trữ; hái quá nhiều lá làm giảm lượng chất hữu cơ đưa xuống nên củ nhỏ hơn.', 'Right. Leaves make organic nutrients that phloem carries down to store in tubers; picking too many leaves reduces that supply, leaving smaller tubers.') },
              { text: q('Củ to hơn, vì lá không còn lấy mất nước của củ', 'Tubers grow bigger, because leaves no longer take water from tubers'),
                feedback: q('Củ lớn lên chủ yếu nhờ chất hữu cơ do lá tạo ra chuyển xuống theo mạch rây, không phải nhờ giữ nước bằng cách hái hết lá.', 'Tubers grow mainly from organic nutrients made in leaves and carried down via phloem, not by stripping leaves to save water.') },
              { text: q('Không đổi, vì củ lấy chất hữu cơ từ đất', 'Unchanged, because tubers absorb organic matter straight from the soil'),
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
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"34\" y=\"42\" width=\"110\" height=\"148\" rx=\"14\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"2.5\"/><rect x=\"54\" y=\"54\" width=\"24\" height=\"124\" rx=\"6\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/><rect x=\"98\" y=\"54\" width=\"24\" height=\"124\" rx=\"6\" fill=\"#fde68a\" stroke=\"#d97706\" stroke-width=\"2\"/><rect x=\"166\" y=\"46\" width=\"218\" height=\"64\" rx=\"12\" fill=\"#ffffff\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"275\" y=\"74\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Nước đi mạch rây?</text><text class=\"en\" x=\"275\" y=\"93\" text-anchor=\"middle\" font-size=\"14\" fill=\"#c2410c\">Water in phloem?</text></g><circle cx=\"275\" cy=\"152\" r=\"22\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"275\" y=\"160\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Lát cắt thân cây có hai ống mạch gỗ và mạch rây kèm bong bóng hỏi của Nam.",
    "en": "Stem cross-section with xylem and phloem vessels and Nam asking if water flows in phloem."
   }
  },
  "p-night": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"12\" width=\"376\" height=\"196\" rx=\"12\" fill=\"#1e293b\"/><circle cx=\"348\" cy=\"44\" r=\"16\" fill=\"#fde047\"/><circle cx=\"356\" cy=\"40\" r=\"14\" fill=\"#1e293b\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"88\" y=\"42\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#fde047\">Ban đêm</text><text class=\"en\" x=\"88\" y=\"62\" text-anchor=\"middle\" font-size=\"16\" fill=\"#fde047\">Night</text></g><line x1=\"92\" y1=\"154\" x2=\"92\" y2=\"82\" stroke=\"#22c55e\" stroke-width=\"5\"/><ellipse cx=\"68\" cy=\"108\" rx=\"20\" ry=\"9\" fill=\"#4ade80\"/><ellipse cx=\"116\" cy=\"100\" rx=\"20\" ry=\"9\" fill=\"#4ade80\"/><line x1=\"138\" y1=\"150\" x2=\"138\" y2=\"108\" stroke=\"#38bdf8\" stroke-width=\"3\"/><polygon points=\"138,100 142,108 134,108\" fill=\"#38bdf8\"/><text x=\"156\" y=\"134\" text-anchor=\"start\" font-size=\"22\" font-weight=\"700\" fill=\"#fde047\">?</text><circle cx=\"276\" cy=\"96\" r=\"38\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"2.5\"/><ellipse cx=\"276\" cy=\"96\" rx=\"20\" ry=\"9\" fill=\"#15803d\"/><text x=\"276\" y=\"104\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#fde047\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"108\" y=\"180\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#7dd3fc\">Dòng nước?</text><text class=\"en\" x=\"108\" y=\"200\" text-anchor=\"middle\" font-size=\"16\" fill=\"#7dd3fc\">Water flow?</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"284\" y=\"180\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#86efac\">Khí khổng?</text><text class=\"en\" x=\"284\" y=\"200\" text-anchor=\"middle\" font-size=\"16\" fill=\"#86efac\">Stomata?</text></g></svg>",
   "alt": {
    "vi": "Cây xanh dưới trời đêm có mặt trăng, phóng to khí khổng và mũi tên dọc thân gắn dấu hỏi.",
    "en": "Plant at night under a crescent moon with magnified stoma and stem arrow marked with question marks."
   }
  },
  "p-waste": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><ellipse cx=\"104\" cy=\"146\" rx=\"58\" ry=\"26\" fill=\"#4ade80\" stroke=\"#15803d\" stroke-width=\"2.5\"/><line x1=\"48\" y1=\"146\" x2=\"158\" y2=\"146\" stroke=\"#15803d\" stroke-width=\"2\"/><path d=\"M78,114 Q70,92 82,70\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"3\"/><path d=\"M104,112 Q112,90 100,66\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"3\"/><path d=\"M130,114 Q122,92 134,70\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"3\"/><rect x=\"180\" y=\"48\" width=\"204\" height=\"64\" rx=\"12\" fill=\"#ffffff\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"282\" y=\"74\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Thoát nước là phí?</text><text class=\"en\" x=\"282\" y=\"93\" text-anchor=\"middle\" font-size=\"14\" fill=\"#c2410c\">Is water loss waste?</text></g><circle cx=\"282\" cy=\"154\" r=\"22\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"282\" y=\"162\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Lá cây toả hơi nước lên trên kèm câu hỏi của Lan xem thoát hơi nước có phí không.",
    "en": "Leaf releasing water vapour upward with Lan asking if transpiration is wasteful."
   }
  },
  "p-weather": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"20\" width=\"118\" height=\"180\" rx=\"10\" fill=\"#fefce8\" stroke=\"#ca8a04\" stroke-width=\"2\"/><rect x=\"141\" y=\"20\" width=\"118\" height=\"180\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><rect x=\"270\" y=\"20\" width=\"118\" height=\"180\" rx=\"10\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"71\" cy=\"48\" r=\"12\" fill=\"#fde047\" stroke=\"#eab308\" stroke-width=\"2\"/><ellipse cx=\"200\" cy=\"48\" rx=\"22\" ry=\"12\" fill=\"#94a3b8\"/><circle cx=\"329\" cy=\"48\" r=\"12\" fill=\"#fde047\"/><circle cx=\"335\" cy=\"45\" r=\"10\" fill=\"#e2e8f0\"/><rect x=\"57\" y=\"114\" width=\"28\" height=\"22\" rx=\"4\" fill=\"#d97706\"/><circle cx=\"71\" cy=\"96\" r=\"16\" fill=\"#22c55e\"/><rect x=\"186\" y=\"114\" width=\"28\" height=\"22\" rx=\"4\" fill=\"#d97706\"/><circle cx=\"200\" cy=\"96\" r=\"16\" fill=\"#22c55e\"/><rect x=\"315\" y=\"114\" width=\"28\" height=\"22\" rx=\"4\" fill=\"#d97706\"/><circle cx=\"329\" cy=\"96\" r=\"16\" fill=\"#22c55e\"/><text x=\"114\" y=\"54\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">?</text><text x=\"244\" y=\"54\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">?</text><text x=\"372\" y=\"54\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"71\" y=\"166\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#854d0e\">Nắng gió</text><text class=\"en\" x=\"71\" y=\"185\" text-anchor=\"middle\" font-size=\"14\" fill=\"#854d0e\">Sunny</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"166\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Râm ẩm</text><text class=\"en\" x=\"200\" y=\"185\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e40af\">Humid</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"329\" y=\"166\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#334155\">Đêm lạnh</text><text class=\"en\" x=\"329\" y=\"185\" text-anchor=\"middle\" font-size=\"14\" fill=\"#334155\">Cold night</text></g></svg>",
   "alt": {
    "vi": "Ba khung thời tiết: nắng gió nhẹ, trời râm ẩm và ban đêm lạnh, mỗi khung có dấu hỏi.",
    "en": "Three weather panels for the same plant: sunny breeze, humid shade, and cold night, each with ?."
   }
  },
  "a-transplant": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><ellipse cx=\"140\" cy=\"172\" rx=\"44\" ry=\"20\" fill=\"#92400e\" stroke=\"#78350f\" stroke-width=\"2\"/><line x1=\"140\" y1=\"156\" x2=\"140\" y2=\"66\" stroke=\"#15803d\" stroke-width=\"5\"/><ellipse cx=\"114\" cy=\"108\" rx=\"20\" ry=\"9\" fill=\"#22c55e\"/><ellipse cx=\"166\" cy=\"96\" rx=\"20\" ry=\"9\" fill=\"#22c55e\"/><ellipse cx=\"118\" cy=\"78\" rx=\"16\" ry=\"8\" fill=\"#86efac\" stroke=\"#dc2626\" stroke-width=\"2\" stroke-dasharray=\"3 2\"/><line x1=\"100\" y1=\"68\" x2=\"136\" y2=\"88\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"296\" y=\"84\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Tỉa bớt lá</text><text class=\"en\" x=\"296\" y=\"103\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Prune leaves</text></g><circle cx=\"296\" cy=\"154\" r=\"22\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"296\" y=\"162\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Cây con mới bứng bầu đất được tỉa bớt lá dưới tán râm mát kèm dấu hỏi.",
    "en": "Transplanted sapling having some leaves pruned in the shade with a question mark."
   }
  },
  "a-fertiliser": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"128\" width=\"368\" height=\"76\" rx=\"8\" fill=\"#fde68a\" stroke=\"#d97706\" stroke-width=\"2\"/><path d=\"M54,128 L66,154 L58,176 M310,128 L296,158 L314,180\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"2\"/><line x1=\"176\" y1=\"128\" x2=\"176\" y2=\"48\" stroke=\"#16a34a\" stroke-width=\"5\"/><ellipse cx=\"154\" cy=\"84\" rx=\"18\" ry=\"8\" fill=\"#22c55e\"/><ellipse cx=\"198\" cy=\"74\" rx=\"18\" ry=\"8\" fill=\"#22c55e\"/><circle cx=\"122\" cy=\"122\" r=\"5\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.5\"/><circle cx=\"138\" cy=\"122\" r=\"5\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.5\"/><circle cx=\"222\" cy=\"122\" r=\"5\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.5\"/><line x1=\"130\" y1=\"134\" x2=\"157.6\" y2=\"159.9\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><polygon points=\"162,164 155.8,161.9 159.5,157.9\" fill=\"#94a3b8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"80\" y=\"62\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#b45309\">Đất khô</text><text class=\"en\" x=\"80\" y=\"81\" text-anchor=\"middle\" font-size=\"14\" fill=\"#b45309\">Dry soil</text></g><circle cx=\"316\" cy=\"78\" r=\"22\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"316\" y=\"86\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Gốc lúa trên đất khô có hạt phân bón nằm trên mặt, mũi tên vào rễ mờ.",
    "en": "Rice plant on dry cracked soil with fertiliser granules on top and a faint arrow into roots."
   }
  }
 },
 "cards": {
  "path": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"24\" width=\"110\" height=\"68\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><rect x=\"145\" y=\"24\" width=\"110\" height=\"68\" rx=\"10\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><rect x=\"276\" y=\"24\" width=\"110\" height=\"68\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><rect x=\"76\" y=\"128\" width=\"114\" height=\"68\" rx=\"10\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/><rect x=\"214\" y=\"128\" width=\"114\" height=\"68\" rx=\"10\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><line x1=\"124\" y1=\"58\" x2=\"137\" y2=\"58\" stroke=\"#334155\" stroke-width=\"2.5\"/><polygon points=\"144,58 137,62 137,54\" fill=\"#334155\"/><line x1=\"255\" y1=\"58\" x2=\"268\" y2=\"58\" stroke=\"#334155\" stroke-width=\"2.5\"/><polygon points=\"275,58 268,62 268,54\" fill=\"#334155\"/><path d=\"M331,92 L331,110 L133,110 L133,122\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2.5\"/><polygon points=\"133,128 129,121 137,121\" fill=\"#334155\"/><line x1=\"190\" y1=\"162\" x2=\"206\" y2=\"162\" stroke=\"#334155\" stroke-width=\"2.5\"/><polygon points=\"213,162 206,166 206,158\" fill=\"#334155\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"69\" y=\"54\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">1. Đất</text><text class=\"en\" x=\"69\" y=\"71\" text-anchor=\"middle\" font-size=\"14\" fill=\"#92400e\">1. Soil</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"54\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">2. Lông hút</text><text class=\"en\" x=\"200\" y=\"71\" text-anchor=\"middle\" font-size=\"14\" fill=\"#166534\">2. Root hair</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"331\" y=\"54\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">3. Mạch gỗ</text><text class=\"en\" x=\"331\" y=\"71\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e40af\">3. Xylem</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"133\" y=\"158\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">4. Gân lá</text><text class=\"en\" x=\"133\" y=\"175\" text-anchor=\"middle\" font-size=\"14\" fill=\"#0369a1\">4. Leaf vein</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"271\" y=\"158\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#9a3412\">5. Khí khổng</text><text class=\"en\" x=\"271\" y=\"175\" text-anchor=\"middle\" font-size=\"14\" fill=\"#9a3412\">5. Stomata</text></g></svg>",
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
   "vi": "Trưa hè nắng gắt, đứng dưới tán cây mát hơn đứng dưới mái tôn dù cả hai đều che nắng. Hiện tượng nào của lá tạo ra điều này và giúp gì cho cây?",
   "en": "On a hot summer noon, standing under a leafy tree feels much cooler than under a tin roof, even though both block sunlight. Which leaf process causes this, and how else does it help the plant?"
  },
  "points": [
   {
    "vi": "Lá cây thoát hơi nước qua khí khổng, hơi nước bay hơi mang theo nhiệt làm mát không khí.",
    "en": "Leaves transpire water vapour through stomata, carrying heat away and cooling the air."
   },
   {
    "vi": "Thoát hơi nước còn tạo lực hút kéo nước và chất khoáng từ rễ lên lá theo mạch gỗ.",
    "en": "Transpiration also creates a pulling force that draws water and minerals up through xylem."
   },
   {
    "vi": "Nhờ thoát hơi nước, khí khổng mở ra giúp lá lấy CO₂ cho quang hợp và hạ nhiệt bề mặt lá.",
    "en": "Opening stomata for transpiration also lets CO₂ enter for photosynthesis and cools leaves."
   }
  ],
  "model": {
   "vi": "Ngoài việc che nắng, lá cây liên tục thoát hơi nước qua khí khổng nên làm mát bề mặt lá và không khí xung quanh. Quá trình này còn tạo lực hút kéo nước cùng muối khoáng từ rễ lên theo mạch gỗ và giúp khí khổng mở đón CO₂ cho quang hợp.",
   "en": "Besides shading, leaves transpire water vapour through stomata, cooling the leaf surface and nearby air. Transpiration also creates suction to pull water and minerals up through xylem and lets CO₂ enter for photosynthesis."
  },
  "explain": {
   "vi": "Thoát hơi nước vừa hạ nhiệt cho lá, vừa tạo lực hút kéo nước lên và hỗ trợ trao đổi khí quang hợp.",
   "en": "Transpiration cools leaves, pulls water upward, and supports gas exchange for photosynthesis."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"16\" x2=\"200\" y2=\"204\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><rect x=\"48\" y=\"96\" width=\"16\" height=\"68\" fill=\"#92400e\"/><circle cx=\"76\" cy=\"70\" r=\"38\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\"/><circle cx=\"118\" cy=\"116\" r=\"11\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"1.5\"/><rect x=\"108\" y=\"128\" width=\"20\" height=\"34\" rx=\"6\" fill=\"#3b82f6\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"188\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#15803d\">Dưới tán cây</text><text class=\"en\" x=\"100\" y=\"207\" text-anchor=\"middle\" font-size=\"14\" fill=\"#15803d\">Under tree</text></g><circle cx=\"354\" cy=\"34\" r=\"12\" fill=\"#fde047\" stroke=\"#eab308\" stroke-width=\"2\"/><line x1=\"370\" y1=\"34\" x2=\"377\" y2=\"34\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"365\" y1=\"45\" x2=\"370\" y2=\"50\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"354\" y1=\"50\" x2=\"354\" y2=\"57\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"343\" y1=\"45\" x2=\"338\" y2=\"50\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"338\" y1=\"34\" x2=\"331\" y2=\"34\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"343\" y1=\"23\" x2=\"338\" y2=\"18\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"354\" y1=\"18\" x2=\"354\" y2=\"11\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"365\" y1=\"23\" x2=\"370\" y2=\"18\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polygon points=\"228,84 372,84 358,66 242,66\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"2\"/><line x1=\"242\" y1=\"84\" x2=\"242\" y2=\"164\" stroke=\"#475569\" stroke-width=\"3\"/><line x1=\"358\" y1=\"84\" x2=\"358\" y2=\"164\" stroke=\"#475569\" stroke-width=\"3\"/><circle cx=\"300\" cy=\"116\" r=\"11\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"1.5\"/><rect x=\"290\" y=\"128\" width=\"20\" height=\"34\" rx=\"6\" fill=\"#ef4444\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"188\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Dưới mái tôn</text><text class=\"en\" x=\"300\" y=\"207\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Under tin roof</text></g></svg>",
   "alt": {
    "vi": "Trái: người đứng dưới tán cây toả hơi mát; phải: người đứng dưới mái tôn nóng.",
    "en": "Left: person under a shady tree releasing cool vapour; right: person under a hot metal roof."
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
   "vi": "Đôi tay người làm vườn trồng một cây con đã tỉa thưa lá xuống hố đất trong ngày râm mát.",
   "en": "A gardener hands planting a young sapling with trimmed sparse leaves into a garden hole on an overcast day."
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
   "vi": "Hai bạn học sinh nghỉ mát dưới tán cây xanh rộng trong sân trường vào trưa nắng, gần đó có mái tôn.",
   "en": "Two Vietnamese middle school students resting in the shade of a leafy schoolyard tree at sunny midday near a metal roof."
  }
 },
 {
  "q": "a-greens",
  "img": "lush-leafy-vegetable-bed",
  "h": 225,
  "alt": {
   "vi": "Các luống rau cải và rau muống xanh mướt mọc dày trong vườn nhà Việt Nam đầy nắng.",
   "en": "Lush rows of green mustard greens and water spinach growing in dark soil beds in a sunny Vietnamese garden."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
