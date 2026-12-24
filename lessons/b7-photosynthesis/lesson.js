/* [Opus] b7-photosynthesis - Quang hợp ở thực vật (KHTN 7, Bài 21–24). Original text and drawings (no textbook text or pictures).
 * Scope follows SGK KHTN 7 Kết nối tri thức: Bài 21 (trao đổi chất, chuyển hoá năng lượng, short), Bài 22 (quang hợp, vai trò của lá),
 * Bài 23 (yếu tố ảnh hưởng, vận dụng), Bài 24 (thực hành: tinh bột, oxygen).
 * Picture conventions (tests count them; most come from the lab's helpers in lessons/b7-photosynthesis/widgets.js):
 *   class="atom atom-C|O|H"  one atom          class="mol mol-co2|o2|h2o"  one molecule
 *   class="glucose"  one glucose unit (hexagon; starch = a chain of them)   class="bubble"  one oxygen bubble
 *   class="chloro"   one chloroplast            class="stoma"  one stoma (data-state open|half|closed)
 *   class="drop"     one drop of water          class="leaf"   one leaf      class="arrow"  one arrow
 *   class="starch-blue" / "starch-pale"  leaf part after the iodine test     class="curve"  the line of a graph
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var M = KL.widgets['b7-photosynthesis/leaf-factory'].model, D = M.draw, C = D.colors;
  var INK = '#1e293b', MUTED = '#64748b', GREEN = '#15803d', BLUE = '#0369a1', ORANGE = '#c2410c', RED = '#dc2626', SOIL = '#a16207';
  var arrow = D.arrow, leaf = D.leaf, glucose = D.glucose, co2 = D.co2, o2 = D.o2, h2o = D.h2o, drop = D.drop, sun = D.sun, chloro = D.chloro, stoma = D.stoma;

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function lab(x, y, vi, en, color, size, anchor) {
    var vs = Math.max(21, size || 21), es = Math.max(18, Math.round(vs * 0.85));
    var anc = anchor || 'middle', fill = color || INK;
    var a = ' x="' + x + '" text-anchor="' + anc + '" fill="' + fill + '" font-weight="800"';
    var esc = function (s) { return String(s).replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
    var lines = function (s, px) { return Array.isArray(s) ? s.map(function (ln, i) { return '<tspan x="' + x + '"' + (i ? ' dy="' + Math.round(px * 1.15) + '"' : '') + '>' + esc(ln) + '</tspan>'; }).join('') : esc(s); };
    var two = !!en && en !== vi;
    var below = Array.isArray(vi) ? (vi.length - 1) * Math.round(vs * 1.15) : 0;
    var out = '<g class="bi-svg"><text' + (two ? ' class="vi"' : '') + a + ' y="' + y + '" font-size="' + vs + '">' + lines(vi, vs) + '</text>';
    if (two) out += '<text class="en"' + a + ' y="' + (y + below + Math.round(vs * 1.15)) + '" font-size="' + es + '">' + lines(en, es) + '</text>';
    return out + '</g>';
  }
  function n1(v) { return +(+v).toFixed(1); }
  function mirror(cx, inner) { return '<g transform="translate(' + (2 * cx) + ',0) scale(-1,1)">' + inner + '</g>'; }

  /* ---------- small drawing helpers ---------- */
  function soil(y, h, w) {
    w = w || 400;
    return '<path d="M0,' + y + ' H' + w + ' V' + (y + h - 16) + ' Q' + w + ',' + (y + h) + ' ' + (w - 16) + ',' + (y + h) + ' H16 Q0,' + (y + h) + ' 0,' + (y + h - 16) + ' Z" fill="#ead6ae"/>' +
      '<line x1="0" y1="' + y + '" x2="' + w + '" y2="' + y + '" stroke="' + SOIL + '" stroke-width="3"/>';
  }
  function tree(x, ground, k) {
    var s = '<rect x="' + n1(x - 5 * k) + '" y="' + n1(ground - 52 * k) + '" width="' + n1(10 * k) + '" height="' + n1(52 * k) + '" fill="#92400e"/>';
    [[-14, -56, 18], [14, -56, 18], [0, -72, 20], [0, -50, 16]].forEach(function (c) {
      s += '<circle cx="' + n1(x + c[0] * k) + '" cy="' + n1(ground + c[1] * k) + '" r="' + n1(c[2] * k) + '" fill="#22c55e" stroke="' + GREEN + '" stroke-width="2.5"/>';
    });
    return s;
  }
  function plant(x, ground, k) {   // a small plant: stem, two leaves, roots
    k = k || 1;
    return '<path d="M' + x + ',' + ground + ' L' + x + ',' + n1(ground - 110 * k) + '" stroke="#65a30d" stroke-width="' + n1(7 * k) + '" stroke-linecap="round"/>' +
      leaf(x, n1(ground - 92 * k), n1(84 * k), n1(24 * k), { veins: false }) + mirror(x, leaf(x, n1(ground - 62 * k), n1(84 * k), n1(24 * k), { veins: false })) +
      '<path d="M' + x + ',' + ground + ' l-16,24 M' + x + ',' + ground + ' l14,26 M' + x + ',' + ground + ' l0,30" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>';
  }
  function kid(cx, cy) {
    return '<path d="M' + (cx - 28) + ',' + (cy + 88) + ' Q' + (cx - 28) + ',' + (cy + 30) + ' ' + cx + ',' + (cy + 30) + ' Q' + (cx + 28) + ',' + (cy + 30) + ' ' + (cx + 28) + ',' + (cy + 88) + ' Z" fill="#60a5fa" stroke="' + INK + '" stroke-width="3"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="24" fill="#fcd9b6" stroke="' + INK + '" stroke-width="3"/>' +
      '<path d="M' + (cx - 24) + ',' + (cy - 4) + ' Q' + (cx - 20) + ',' + (cy - 28) + ' ' + cx + ',' + (cy - 25) + ' Q' + (cx + 22) + ',' + (cy - 28) + ' ' + (cx + 24) + ',' + (cy - 4) + ' Q' + cx + ',' + (cy - 15) + ' ' + (cx - 24) + ',' + (cy - 4) + ' Z" fill="' + INK + '"/>' +
      '<circle cx="' + (cx - 8) + '" cy="' + (cy + 2) + '" r="3" fill="' + INK + '"/><circle cx="' + (cx + 8) + '" cy="' + (cy + 2) + '" r="3" fill="' + INK + '"/>' +
      '<path d="M' + (cx - 8) + ',' + (cy + 10) + ' Q' + cx + ',' + (cy + 17) + ' ' + (cx + 8) + ',' + (cy + 10) + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
  }
  function miniThermo(x, y) {
    return '<g class="thermo"><rect x="' + (x - 6) + '" y="' + (y - 24) + '" width="12" height="28" rx="6" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect x="' + (x - 2) + '" y="' + (y - 14) + '" width="4" height="16" fill="#fb923c"/><circle cx="' + x + '" cy="' + (y + 8) + '" r="8" fill="#fb923c" stroke="' + INK + '" stroke-width="2.5"/></g>';
  }
  /* graph: axes with origin (x0,y0), width w, height h; curve(fn) samples fn(t) for t in [a,b] (0..1 each) */
  function axes(x0, y0, w, h) {
    return '<path d="M' + x0 + ',' + (y0 - h - 10) + ' L' + x0 + ',' + y0 + ' L' + (x0 + w + 10) + ',' + y0 + '" fill="none" stroke="' + INK + '" stroke-width="3"/>' +
      '<path d="M' + (x0 - 6) + ',' + (y0 - h - 2) + ' L' + x0 + ',' + (y0 - h - 12) + ' L' + (x0 + 6) + ',' + (y0 - h - 2) + ' M' + (x0 + w + 2) + ',' + (y0 - 6) + ' L' + (x0 + w + 12) + ',' + y0 + ' L' + (x0 + w + 2) + ',' + (y0 + 6) + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
  }
  function curve(x0, y0, w, h, fn, a, b, color, dash) {
    var p = [], N = 60;
    for (var i = 0; i <= N; i++) { var t = a + (b - a) * i / N; p.push(n1(x0 + w * t) + ',' + n1(y0 - h * fn(t))); }
    return '<path class="curve" d="M' + p.join(' L') + '" fill="none" stroke="' + (color || GREEN) + '" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }

  /* ---------- hook ---------- */
  var figHook = card(
    soil(178, 72) +
    tree(90, 178, 0.75) + tree(290, 178, 1.7) +
    arrow(140, 120, 196, 120, MUTED, 4) + T(168, 100, '?', '?', { size: 34, weight: 800, fill: RED }) +
    lab(90, 206, 'cây con', 'young tree', '#78350f', 21) + lab(290, 206, 'vài năm sau', 'years later', '#78350f', 21), 250);

  /* ---------- why: chain 1 (what goes in, what comes out) ---------- */
  var picExchange = card(
    soil(186, 64) + sun(40, 40, 18, 10, 10) +
    plant(200, 186, 1) +
    arrow(66, 54, 150, 92, '#eab308', 3, '6 5') +
    co2(52, 128, 8) + arrow(78, 128, 112, 128, BLUE, 4) + lab(52, 160, 'CO₂', 'CO₂', BLUE, 18) +
    drop(150, 216, 7) + arrow(162, 212, 188, 200, BLUE, 4) + lab(100, 212, 'nước', 'water', '#78350f', 18) +
    arrow(290, 94, 324, 86, ORANGE, 4) + o2(350, 82, 9) + lab(350, 116, 'O₂', 'O₂', ORANGE, 18) +
    lab(130, 28, 'lấy vào', 'taken in', BLUE, 21) + lab(346, 28, 'thải ra', 'given out', ORANGE, 21), 250);

  var picEnergy = card(
    sun(56, 74, 26, 12, 12) +
    arrow(100, 74, 136, 74, '#eab308', 5) +
    leaf(144, 74, 120, 34) +
    arrow(270, 74, 300, 74, ORANGE, 5) +
    glucose(330, 62, 18) + glucose(354, 86, 14) +
    lab(72, 138, 'quang năng', 'light energy', '#a16207', 21) + lab(204, 138, 'lá', 'leaf', GREEN, 21) + lab(326, 138, 'hoá năng', 'chem. energy', ORANGE, 21) +
    lab(200, 198, 'năng lượng đổi dạng', 'energy changes form', INK, 21), 236);

  var picInputs = (function () {
    var L = { x0: 120, y0: 78, len: 240, half: 44 }, ux = 236, uy = L.y0 + D.leafW((ux - L.x0) / L.len, L.half);
    return card(
      soil(200, 50) +
      '<path d="M120,78 L120,204" stroke="#65a30d" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M120,204 l-16,26 M120,204 l14,28 M120,204 l0,32" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>' +
      leaf(L.x0, L.y0, L.len, L.half) +
      drop(60, 226, 7) + drop(176, 228, 7) +
      arrow(104, 196, 104, 104, BLUE, 5) + arrow(140, 70, 236, 70, BLUE, 4) +
      lab(66, 150, 'nước', 'water', BLUE, 18) +
      co2(ux, 172, 9) + arrow(ux, 156, ux, n1(uy + 6), '#334155', 4) + lab(ux - 30, 180, 'CO₂', 'CO₂', '#334155', 20, 'end') +
      '<line x1="' + (ux + 6) + '" y1="' + n1(uy + 2) + '" x2="300" y2="144" stroke="' + MUTED + '" stroke-width="2"/>' +
      lab(330, 162, 'khí khổng', 'stoma', MUTED, 21), 250);
  })();

  var picOutputs = card(
    leaf(40, 92, 250, 52) +
    glucose(130, 92, 13) + glucose(180, 92, 13) + glucose(230, 92, 11) +
    arrow(150, 140, 150, 172, ORANGE, 5) + D.starch(100, 196, 5, 11) +
    lab(300, 196, 'tinh bột', 'starch', ORANGE, 18) + lab(66, 160, 'glucose', 'glucose', ORANGE, 18) +
    arrow(272, 62, 316, 40, BLUE, 4) + o2(346, 34, 10) + lab(350, 70, 'O₂', 'O₂', BLUE, 20), 230);

  var picEquation = card(
    lab(92, 22, 'nguyên liệu', 'raw materials', BLUE, 21) + lab(318, 22, 'sản phẩm', 'products', ORANGE, 21) +
    h2o(92, 66, 12) + lab(92, 106, 'Nước', 'Water', BLUE, 21) +
    lab(92, 156, '+', '+', INK, 24) +
    co2(92, 182, 9) + lab(92, 218, 'Carbon dioxide', 'Carbon dioxide', '#334155', 21) +
    arrow(172, 146, 244, 146, INK, 4) +
    lab(208, 110, 'ánh sáng', 'light', '#a16207', 21) + lab(208, 174, 'diệp lục', 'chlorophyll', GREEN, 21) +
    glucose(318, 68, 16) + lab(318, 106, 'Glucose', 'Glucose', ORANGE, 21) +
    lab(318, 156, '+', '+', INK, 24) +
    o2(318, 182, 10) + lab(318, 218, 'Oxygen', 'Oxygen', BLUE, 21), 252);

  /* a potted plant standing on y = ground: pot, stem, 4 leaves */
  function potted(x, ground, k) {
    var top = ground - 34 * k, s = '<path d="M' + x + ',' + n1(top) + ' L' + x + ',' + n1(top - 66 * k) + '" stroke="#65a30d" stroke-width="' + n1(6 * k) + '" stroke-linecap="round"/>';
    [26, 52].forEach(function (d) { var l = leaf(x, n1(top - d * k), n1(46 * k), n1(14 * k), { veins: false }); s += l + mirror(x, l); });
    return s + '<path d="M' + n1(x - 26 * k) + ',' + n1(top) + ' H' + n1(x + 26 * k) + ' L' + n1(x + 19 * k) + ',' + ground + ' H' + n1(x - 19 * k) + ' Z" fill="#c2703d" stroke="#92400e" stroke-width="2.5" stroke-linejoin="round"/>';
  }
  function glassBox(x, y, w, h) {
    return '<rect class="glass-box" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>' +
      '<path d="M' + (x + 12) + ',' + (y + 34) + ' L' + (x + 34) + ',' + (y + 12) + '" stroke="#fff" stroke-width="4" stroke-linecap="round"/>';
  }
  var picWood = card(
    '<rect x="0" y="208" width="400" height="16" fill="#ead6ae"/>' + sun(200, 36, 16, 10, 9) +
    glassBox(24, 72, 160, 136) + glassBox(216, 72, 160, 136) + potted(88, 206, 1.05) +
    T(156, 118, '?', '?', { size: 38, weight: 800, fill: RED }) + T(296, 154, '?', '?', { size: 38, weight: 800, fill: RED }), 240);

  /* ---------- why: chain 2 (the leaf) ---------- */
  var picBlade = card(
    leaf(50, 120, 300, 70) + '<path d="M50,120 L18,150" stroke="' + GREEN + '" stroke-width="5" stroke-linecap="round"/>' +
    [100, 150, 200, 250, 300].map(function (x) { return arrow(x - 30, 10, x, n1(120 - D.leafW((x - 50) / 300, 70) - 6), '#eab308', 3, '6 5'); }).join('') +
    lab(200, 218, 'phiến lá rộng, mỏng', 'wide, thin leaf blade', GREEN, 18), 256);

  var picChloro = card(
    leaf(16, 112, 130, 36, { veins: false }) +
    '<circle cx="96" cy="108" r="13" fill="none" stroke="' + INK + '" stroke-width="3"/>' +
    '<path d="M104,98 L206,30 M104,118 L206,186" stroke="' + MUTED + '" stroke-width="2" stroke-dasharray="5 5"/>' +
    '<circle cx="280" cy="108" r="94" fill="#f0fdf4" stroke="' + INK + '" stroke-width="3"/>' +
    '<rect x="212" y="54" width="136" height="108" rx="16" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>' +
    [[236, 74, 0], [278, 70, 10], [322, 76, -10], [334, 112, 80], [322, 146, 10], [278, 148, -5], [234, 142, 15], [226, 108, 90]].map(function (p) { return chloro(p[0], p[1], 1, p[2]); }).join('') +
    '<circle cx="282" cy="110" r="16" fill="#c4b5fd" stroke="#6d28d9" stroke-width="2.5"/>' +
    lab(200, 226, 'lục lạp chứa diệp lục', 'chloroplasts & chlorophyll'.replace('&', 'with'), GREEN, 21), 264);

  var picVeins = card(
    leaf(60, 104, 300, 66) + '<path d="M60,104 L44,160" stroke="' + GREEN + '" stroke-width="5" stroke-linecap="round"/>' +
    arrow(34, 92, 250, 92, BLUE, 5) + arrow(250, 116, 34, 116, ORANGE, 5) +
    lab(100, 198, 'nước đi vào', 'water in', BLUE, 21) + lab(294, 198, 'chất hữu cơ ra', 'food goes out', ORANGE, 21), 236);

  var picStoma = card(
    '<rect x="100" y="20" width="200" height="176" rx="20" fill="#f0fdf4" stroke="#86efac" stroke-width="2.5"/>' +
    stoma(200, 108, 2.2, 'open') +
    co2(52, 62, 9) + arrow(80, 72, 192, 102, '#334155', 4) + lab(52, 100, 'CO₂ vào', 'CO₂ in', '#334155', 18) +
    arrow(208, 116, 318, 150, BLUE, 4) + o2(348, 158, 10) + lab(348, 194, 'O₂ ra', 'O₂ out', BLUE, 18) +
    lab(200, 222, 'khí khổng', 'stoma', GREEN, 18), 258);

  /* ---------- why: chain 3 (factors) ---------- */
  var G = { x0: 50, y0: 170, w: 320, h: 112 };
  var lightFn = function (t) { return (1 - Math.exp(-5 * t)) / (1 - Math.exp(-4)); };
  var picLight = card(
    axes(G.x0, G.y0, G.w, G.h) +
    curve(G.x0, G.y0, G.w, G.h, function (t) { return Math.min(1, lightFn(t)); }, 0, 0.8) +
    curve(G.x0, G.y0, G.w, G.h, function (t) { return 1 - 1.6 * (t - 0.8) * (t - 0.8) / 0.04 * 0.1; }, 0.8, 1, RED, '7 6') +
    lab(58, 24, 'quang hợp', 'photosynthesis', GREEN, 18, 'start') +
    lab(220, 112, 'không tăng nữa', 'stops rising', GREEN, 21) + lab(346, 112, 'quá gắt', 'too strong', RED, 21) +
    lab(210, 198, 'ánh sáng mạnh dần', 'stronger light', INK, 21), 234);

  var picWater = card(
    '<line x1="200" y1="14" x2="200" y2="226" stroke="#cbd5e1" stroke-width="2.5" stroke-dasharray="6 6"/>' +
    lab(100, 28, 'đủ nước', 'enough water', BLUE, 18) + lab(300, 28, 'thiếu nước', 'short of water', ORANGE, 18) +
    drop(76, 70, 6) + drop(100, 70, 6) + drop(124, 70, 6) +
    stoma(100, 122, 1.15, 'open') + stoma(300, 122, 1.15, 'closed') +
    co2(100, 206, 8) + arrow(100, 192, 100, 158, '#334155', 4) +
    co2(300, 206, 8) + arrow(300, 194, 300, 180, '#334155', 4, '4 4') + D.cross(300, 166, 1) +
    lab(160, 122, 'mở', 'open', GREEN, 21) + lab(360, 122, 'đóng', 'closed', RED, 21), 240);

  var co2Fn = function (t) { return t < 0.1 ? 0 : (1 - Math.exp(-5 * (t - 0.1))) / (1 - Math.exp(-5 * 0.72)); };
  var picCO2 = card(
    '<rect x="' + n1(G.x0 + G.w * 0.82) + '" y="' + (G.y0 - G.h - 6) + '" width="' + n1(G.w * 0.18 + 8) + '" height="' + (G.h + 6) + '" fill="#fee2e2"/>' +
    axes(G.x0, G.y0, G.w, G.h) +
    curve(G.x0, G.y0, G.w, G.h, co2Fn, 0, 0.82) +
    curve(G.x0, G.y0, G.w, G.h, function (t) { return co2Fn(0.82) * (1 - (t - 0.82) / 0.18); }, 0.82, 1, RED, '7 6') +
    lab(58, 24, 'quang hợp', 'photosynthesis', GREEN, 18, 'start') +
    '<line x1="76" y1="106" x2="66" y2="162" stroke="' + MUTED + '" stroke-width="2"/>' +
    lab(88, 76, 'quá ít', 'too little', MUTED, 21) + lab(340, 22, 'ngộ độc', 'poisoned', RED, 21) +
    lab(210, 198, 'khí CO₂ tăng dần', 'more carbon dioxide', INK, 21), 234);

  var picTemp = (function () {
    var x = function (c) { return n1(G.x0 + G.w * c / 50); }, s = '';
    s += '<rect x="' + x(25) + '" y="' + (G.y0 - G.h - 6) + '" width="' + n1(x(35) - x(25)) + '" height="' + (G.h + 6) + '" fill="#dcfce7"/>';
    s += axes(G.x0, G.y0, G.w, G.h) + '<path class="curve" d="M' + [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50].map(function (c) { return n1(G.x0 + G.w * c / 50) + ',' + n1(G.y0 - G.h * M.tempFactor(c)); }).join(' L') + '" fill="none" stroke="' + GREEN + '" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>';
    [10, 25, 35, 40].forEach(function (c) {
      s += '<line x1="' + x(c) + '" y1="' + G.y0 + '" x2="' + x(c) + '" y2="' + (G.y0 + 7) + '" stroke="' + INK + '" stroke-width="2.5"/>' + T(x(c), G.y0 + 26, String(c), String(c), { size: 21, weight: 800, fill: INK });
    });
    s += T(392, G.y0 + 26, '°C', '°C', { size: 21, weight: 800, fill: INK, anchor: 'end' });
    s += lab(58, 24, 'quang hợp', 'photosynthesis', GREEN, 21, 'start') + lab(n1((+x(25) + +x(35)) / 2), 24, 'tốt nhất', 'best', GREEN, 21);
    s += lab(102, 84, 'quá lạnh', 'too cold', '#2563eb', 21) + lab(394, 82, 'quá nóng', 'too hot', RED, 21, 'end');
    return card(s, 210);
  })();

  /* the factor in shortest supply sets the rate: strong light, enough water, outdoor-air CO2, 30 °C */
  var LIM = { light: 3, water: 2, co2: 1, temp: 30 };
  var picLimit = (function () {
    var f = M.factors(LIM), r = M.rate(LIM), base = 170, H = 130, s = '';
    var cols = [['light', 52, '#facc15'], ['water', 122, '#38bdf8'], ['co2', 192, '#94a3b8'], ['temp', 262, '#fb923c']];
    cols.forEach(function (c) {
      var v = f[c[0]], hgt = n1(v * H), low = c[0] === M.limiting(LIM);
      s += '<rect class="bar bar-' + c[0] + '" x="' + (c[1] - 20) + '" y="' + n1(base - hgt) + '" width="40" height="' + hgt + '" rx="6" fill="' + c[2] + '" stroke="' + (low ? RED : INK) + '" stroke-width="' + (low ? 4 : 2) + '"/>';
    });
    s += sun(52, 204, 10, 8, 5) + drop(122, 210, 7) + co2(192, 204, 7) + miniThermo(262, 206);
    s += '<line x1="20" y1="' + base + '" x2="380" y2="' + base + '" stroke="' + INK + '" stroke-width="2.5"/>';
    var rh = n1(r * H);
    s += '<line x1="212" y1="' + n1(base - rh) + '" x2="320" y2="' + n1(base - rh) + '" stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="6 5"/>';
    s += '<rect class="bar bar-rate" x="320" y="' + n1(base - rh) + '" width="48" height="' + rh + '" rx="6" fill="#16a34a" stroke="' + INK + '" stroke-width="2"/>';
    s += lab(344, 206, 'tốc độ', 'rate', GREEN, 21);
    s += lab(192, 24, 'thiếu nhất', 'shortest', RED, 21);
    return card(s, 244);
  })();

  /* ---------- why: chain 4 (evidence from the practical) ---------- */
  var IL = { x0: 30, y0: 100, len: 340, half: 74, ta: D.IL.ta, tb: D.IL.tb };
  var picIodine = card(
    leaf(IL.x0, IL.y0, IL.len, IL.half, { fill: C.starch, stroke: '#78350f', veins: false, cls: 'leaf starch-blue' }) +
    D.band(IL.x0, IL.y0, IL.len, IL.half, IL.ta, IL.tb, C.pale, 'starch-pale') +
    D.veins(IL.x0, IL.y0, IL.len, IL.half, '#a5b4fc') +
    '<line x1="' + n1(IL.x0 + IL.len * 0.25) + '" y1="150" x2="96" y2="192" stroke="' + MUTED + '" stroke-width="2"/>' +
    '<line x1="' + n1(IL.x0 + IL.len * 0.51) + '" y1="160" x2="290" y2="192" stroke="' + MUTED + '" stroke-width="2"/>' +
    lab(98, 210, 'được chiếu sáng', 'got light', C.starch, 21) + lab(294, 210, 'bị bịt giấy đen', 'under black paper', '#a16207', 21), 248);

  function beaker(cx, lit) {
    var s = '';
    s += '<rect x="' + (cx - 62) + '" y="78" width="124" height="112" rx="6" fill="#e0f2fe" stroke="#475569" stroke-width="3"/>';
    s += '<rect x="' + (cx - 59) + '" y="78" width="118" height="12" fill="#f8fafc"/>';
    s += '<rect x="' + (cx - 15) + '" y="36" width="30" height="140" rx="12" fill="#bae6fd" stroke="#475569" stroke-width="3"/>';
    if (lit) s += '<rect class="gas" x="' + (cx - 12) + '" y="39" width="24" height="36" rx="10" fill="#f8fafc"/>';
    s += '<path d="M' + cx + ',170 Q' + (cx - 8) + ',150 ' + cx + ',132 Q' + (cx + 8) + ',114 ' + cx + ',96" fill="none" stroke="#15803d" stroke-width="4"/>';
    [[-7, 160], [7, 146], [-7, 128], [7, 112]].forEach(function (p) { s += '<ellipse cx="' + (cx + p[0]) + '" cy="' + p[1] + '" rx="7" ry="3.5" fill="#22c55e"/>'; });
    if (lit) [[cx - 4, 104], [cx + 5, 90], [cx - 3, 80]].forEach(function (p) { s += D.bubble(p[0], p[1], 3.5); });
    return s;
  }
  var picPondweed = card(
    '<rect x="14" y="14" width="172" height="186" rx="14" fill="#334155"/>' + D.moon(36, 36, 13) +
    beaker(100, false) + beaker(296, true) + sun(228, 34, 12, 8, 6) +
    '<line x1="306" y1="50" x2="316" y2="50" stroke="' + MUTED + '" stroke-width="2"/>' + lab(355, 57, 'oxygen', 'oxygen', BLUE, 21) +
    lab(98, 220, 'cốc A: trong tối', 'glass A: dark', INK, 21) + lab(296, 220, 'cốc B: ngoài nắng', 'glass B: in sun', INK, 21), 256);

  /* ---------- summary ---------- */
  var picLeafParts = card(
    leaf(20, 120, 230, 66) + '<path d="M20,120 L4,140" stroke="' + GREEN + '" stroke-width="5" stroke-linecap="round"/>' +
    '<circle cx="150" cy="92" r="10" fill="none" stroke="' + INK + '" stroke-width="2.5"/><circle cx="170" cy="146" r="10" fill="none" stroke="' + INK + '" stroke-width="2.5"/>' +
    '<path d="M160,88 L292,58 M180,148 L292,186" stroke="' + MUTED + '" stroke-width="2" stroke-dasharray="4 4"/>' +
    '<circle cx="330" cy="58" r="38" fill="#f0fdf4" stroke="' + INK + '" stroke-width="2.5"/>' + chloro(318, 46, 0.9, 10) + chloro(342, 70, 0.9, -20) + chloro(316, 74, 0.9, 30) +
    '<circle cx="330" cy="188" r="38" fill="#f0fdf4" stroke="' + INK + '" stroke-width="2.5"/>' + stoma(330, 188, 0.95, 'open') +
    lab(330, 118, 'lục lạp', 'chloroplasts', GREEN, 21) + lab(330, 250, 'khí khổng', 'stomata', GREEN, 21) +
    lab(120, 214, 'phiến lá', 'leaf blade', GREEN, 21), 284);

  var picMeaning = card(
    soil(196, 34) + tree(90, 196, 1.9) + kid(300, 100) +
    arrow(150, 62, 266, 62, BLUE, 4) + o2(208, 40, 9) +
    '<circle cx="108" cy="104" r="9" fill="#f97316" stroke="#9a3412" stroke-width="2"/><circle cx="70" cy="120" r="9" fill="#f97316" stroke="#9a3412" stroke-width="2"/>' +
    arrow(150, 128, 266, 150, ORANGE, 4) +
    lab(208, 92, 'oxygen', 'oxygen', BLUE, 18) + lab(208, 166, 'thức ăn', 'food', ORANGE, 18), 230);

  var mapPic = (function () {
    var s = '<svg viewBox="0 0 400 528" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="528" rx="16" fill="#f8fafc"/>';
    function box(x, y, w, h, color) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="16" fill="#fff" stroke="' + color + '" stroke-width="3"/>'; }
    s += '<path d="M200,236 L200,448" stroke="#94a3b8" stroke-width="3"/>';
    s += '<path d="M150,236 L150,300 M250,236 L250,300" stroke="#94a3b8" stroke-width="3"/>';
    s += arrow(100, 150, 134, 176, BLUE, 4) + arrow(266, 176, 300, 150, ORANGE, 4);
    /* top left: raw materials */
    s += box(8, 10, 186, 140, '#93c5fd') + h2o(60, 52, 15) + T(100, 58, '+', '+', { size: 22, weight: 800, fill: INK }) + co2(146, 52, 11) +
      T(100, 92, 'H₂O + CO₂', 'H₂O + CO₂', { size: 21, weight: 800, fill: INK }) + lab(100, 118, 'Nguyên liệu', 'Raw materials', BLUE, 21);
    /* top right: products */
    s += box(206, 10, 186, 140, '#fdba74') + glucose(256, 52, 18) + T(300, 58, '+', '+', { size: 22, weight: 800, fill: INK }) + o2(346, 52, 12) +
      T(300, 92, 'glucose + O₂', 'glucose + O₂', { size: 21, weight: 800, fill: INK }) + lab(300, 118, 'Sản phẩm', 'Products', ORANGE, 21);
    /* centre: light energy in, chemical energy out */
    s += sun(38, 190, 13, 8, 6) + arrow(60, 196, 98, 196, '#eab308', 4) + lab(70, 260, 'quang năng', 'light energy', '#a16207', 21);
    s += '<rect x="104" y="176" width="192" height="60" rx="18" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="4"/>' +
      lab(200, 200, 'QUANG HỢP', 'PHOTOSYNTHESIS', '#14532d', 21);
    s += arrow(302, 206, 344, 206, ORANGE, 4) + lab(328, 260, 'hoá năng', 'chem. energy', ORANGE, 21);
    /* bottom left: where */
    s += box(8, 300, 186, 136, '#86efac') + leaf(22, 346, 110, 32, { veins: false }) + chloro(158, 336, 1.1, 10) + chloro(160, 364, 1.1, -15) +
      lab(101, 400, 'Lá, lục lạp', 'Leaf, chloroplast', GREEN, 21);
    /* bottom right: factors */
    s += box(206, 300, 186, 136, '#fca5a5') + sun(236, 346, 11, 8, 5) + drop(276, 350, 8) + co2(320, 346, 7) + D.thermo(366, 318, 30, 0.6, '#fb923c') +
      lab(299, 400, 'Các yếu tố', 'Factors', RED, 21);
    /* bottom: meaning */
    s += box(8, 448, 384, 70, '#c4b5fd') + glucose(32, 483, 13) + o2(70, 483, 9) + arrow(90, 483, 120, 483, '#6d28d9', 4) +
      lab(254, 476, 'Thức ăn và O₂ cho đời', 'Food and O₂ for life', '#6d28d9', 21);
    return s + '</svg>';
  })();

  /* ---------- practice / apply ---------- */
  /* An's claim: bubbles per minute at three lamp distances (assumed data). 4 px per bubble, all bars alike. */
  var picClaim = card(
    lab(200, 34, 'Bọt khí mỗi phút (giả sử)', 'Bubbles per minute (assumed)', INK, 21) +
    '<line x1="30" y1="190" x2="370" y2="190" stroke="' + INK + '" stroke-width="3"/>' +
    [[60, 10], [40, 22], [20, 22]].map(function (d, i) {
      var x = 85 + i * 115, h = d[1] * 4;
      return '<rect class="claim-bar" data-n="' + d[1] + '" x="' + (x - 26) + '" y="' + (190 - h) + '" width="52" height="' + h + '" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2.5"/>' +
        lab(x, 190 - h - 10, String(d[1]), '', INK, 24) + lab(x, 216, d[0] + ' cm', '', INK, 22);
    }).join('') +
    lab(200, 246, 'Khoảng cách từ đèn tới cây rong', 'Distance from lamp to pondweed', MUTED, 21), 282);

  var picCactus = card(
    soil(196, 34) +
    '<path d="M180,198 L180,70 Q180,46 200,46 Q220,46 220,70 L220,198 Z" fill="#4ade80" stroke="' + GREEN + '" stroke-width="3"/>' +
    '<path d="M180,140 L148,140 Q134,140 134,126 L134,96 Q134,84 146,84 Q158,84 158,96 L158,118 L180,118 Z" fill="#4ade80" stroke="' + GREEN + '" stroke-width="3"/>' +
    '<path d="M220,124 L250,124 Q264,124 264,110 L264,84 Q264,72 252,72 Q240,72 240,84 L240,102 L220,102 Z" fill="#4ade80" stroke="' + GREEN + '" stroke-width="3"/>' +
    [[180, 90], [180, 130], [180, 170], [220, 80], [220, 150], [220, 182], [134, 104], [264, 92], [200, 46]].map(function (p) {
      var dx = p[0] === 180 || p[0] === 134 ? -10 : p[0] === 200 ? 0 : 10, dy = p[0] === 200 ? -10 : -3;
      return '<path d="M' + p[0] + ',' + p[1] + ' l' + dx + ',' + dy + ' M' + p[0] + ',' + p[1] + ' l' + dx + ',' + (dy + 7) + '" stroke="#a16207" stroke-width="2" stroke-linecap="round"/>';
    }).join('') + sun(52, 50, 18, 10, 9), 230);

  var picTank = (function () {
    var s = '<rect x="24" y="40" width="304" height="160" rx="10" fill="#bae6fd" stroke="#475569" stroke-width="4"/>' +
      '<rect x="28" y="42" width="296" height="16" fill="#f8fafc"/>' + '<rect x="28" y="182" width="296" height="14" fill="#d6b36a"/>' + sun(366, 36, 14, 8, 7);
    [[100, 182], [150, 182], [270, 182]].forEach(function (b) {
      s += '<path d="M' + b[0] + ',' + b[1] + ' Q' + (b[0] - 10) + ',' + (b[1] - 30) + ' ' + b[0] + ',' + (b[1] - 60) + ' Q' + (b[0] + 10) + ',' + (b[1] - 90) + ' ' + b[0] + ',' + (b[1] - 110) + '" fill="none" stroke="#15803d" stroke-width="4"/>';
      for (var i = 0; i < 4; i++) s += '<ellipse cx="' + (b[0] + (i % 2 ? 8 : -8)) + '" cy="' + (b[1] - 20 - i * 24) + '" rx="9" ry="4" fill="#22c55e"/>';
    });
    [[108, 60], [114, 84], [158, 66], [278, 62], [272, 90], [150, 96]].forEach(function (p) { s += D.bubble(p[0], p[1], 5); });
    s += '<path d="M206,120 q20,-16 40,0 q-20,16 -40,0 Z M246,120 l12,-9 l0,18 Z" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>';
    s += '<path d="M182,156 q18,-14 36,0 q-18,14 -36,0 Z M218,156 l11,-8 l0,16 Z" fill="#facc15" stroke="#a16207" stroke-width="2"/>';
    return card(s, 220);
  })();

  /* a-fishtank: the same kind of tank at night, lamp off, two fish gasping at the surface; no bubbles, no answer drawn */
  var picTankNight = (function () {
    var s = '<rect x="14" y="14" width="372" height="66" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' + lab(200, 42, 'Ánh sáng (Vật lí 7)', 'Light (Physics 7)', '#a16207', 22) +
      '<rect x="14" y="92" width="372" height="186" rx="14" fill="#334155"/>' + D.moon(48, 126, 15, '#334155') +
      '<path class="lamp-off" d="M200,96 V108 M160,120 Q160,108 172,108 H228 Q240,108 240,120 Z" fill="#94a3b8" stroke="#cbd5e1" stroke-width="2.5"/>' +
      '<rect x="80" y="136" width="240" height="128" rx="8" fill="#7dabc9" stroke="#cbd5e1" stroke-width="4"/><rect x="82" y="138" width="236" height="12" fill="#e2e8f0"/><rect x="82" y="250" width="236" height="12" fill="#a78b52"/>';
    [[112, 250], [288, 250]].forEach(function (b) {
      s += '<path class="weed" d="M' + b[0] + ',' + b[1] + ' q-10,-24 0,-44 q10,-20 0,-40" fill="none" stroke="#14532d" stroke-width="4"/>';
      for (var i = 0; i < 4; i++) s += '<ellipse cx="' + (b[0] + (i % 2 ? 9 : -9)) + '" cy="' + (b[1] - 14 - i * 18) + '" rx="9" ry="4" fill="#15803d"/>';
    });
    [[170, '#fb923c', '#9a3412'], [226, '#facc15', '#a16207']].forEach(function (f) {   // mouth up at the surface
      s += '<g transform="translate(' + f[0] + ',152) rotate(60)"><path class="fish" d="M0,0 q20,-15 40,0 q-20,15 -40,0 Z M40,0 l12,-9 l0,18 Z" fill="' + f[1] + '" stroke="' + f[2] + '" stroke-width="2"/><circle cx="10" cy="-2" r="2.2" fill="' + INK + '"/></g>';
    });
    return card(s + lab(200, 304, 'Ban đêm: oxygen ?', 'At night: oxygen ?', INK, 22), 340);
  })();

  /* Added 11/12/2026 (Tự soạn theo nội dung bài; words and pictures our own) */
  /* why: a leaf with a white edge (no chlorophyll), before and after the iodine test. Same leaf shape in both pictures. */
  var VL = { x0: 50, y0: 122, len: 300, half: 64, inX: 0.08, inLen: 0.84, inHalf: 0.6 };
  function vLeaf(edgeFill, edgeCls, midFill, midCls, veinColor) {
    var ix = n1(VL.x0 + VL.len * VL.inX), il = n1(VL.len * VL.inLen), ih = n1(VL.half * VL.inHalf);
    return leaf(VL.x0, VL.y0, VL.len, VL.half, { fill: edgeFill, stroke: C.leafDark, veins: false, cls: 'leaf ' + edgeCls }) +
      '<path class="' + midCls + '" d="' + D.leafOutline(ix, VL.y0, il, ih) + '" fill="' + midFill + '"/>' +
      D.veins(VL.x0, VL.y0, VL.len, VL.half, veinColor);
  }
  function vEdgeY(t) {   // middle of the white edge on the lower side, at t along the leaf
    var outer = D.leafW(t, VL.half), inner = D.leafW((t - VL.inX) / VL.inLen, VL.half * VL.inHalf);
    return n1(VL.y0 + (outer + inner) / 2);
  }
  var picVariegated = card(
    sun(34, 30, 14, 8, 8) +
    [130, 190, 250, 310].map(function (x) { return arrow(x - 20, 8, x, n1(VL.y0 - D.leafW((x - VL.x0) / VL.len, VL.half) - 6), '#eab308', 3, '6 5'); }).join('') +
    vLeaf('#fefce8', 'leaf-edge', C.leaf, 'leaf-green', C.leafDark) +
    '<line x1="140" y1="' + (VL.y0 + 14) + '" x2="100" y2="200" stroke="' + MUTED + '" stroke-width="2"/>' +
    '<line x1="' + n1(VL.x0 + VL.len * 0.6) + '" y1="' + vEdgeY(0.6) + '" x2="290" y2="200" stroke="' + MUTED + '" stroke-width="2"/>' +
    '<circle cx="' + n1(VL.x0 + VL.len * 0.6) + '" cy="' + vEdgeY(0.6) + '" r="3.5" fill="' + MUTED + '"/>' +
    lab(100, 218, 'Ruột xanh', 'Green centre', GREEN, 21) + lab(296, 218, 'Viền trắng: ?', 'White edge: ?', ORANGE, 21), 258);
  var picVariegatedResult = card(
    vLeaf(C.pale, 'starch-pale', C.starch, 'starch-blue', '#a5b4fc') +
    '<rect x="20" y="200" width="22" height="22" rx="4" fill="' + C.starch + '"/>' +
    lab(52, 218, 'Xanh tím: có tinh bột', 'Blue-black: starch', C.starch, 21, 'start') +
    '<rect x="20" y="256" width="22" height="22" rx="4" fill="' + C.pale + '" stroke="#a16207" stroke-width="2"/>' +
    lab(52, 274, 'Vàng nhạt: không tinh bột', 'Pale yellow: no starch', '#a16207', 21, 'start'), 312);

  /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.4 "Matter Cycling and Photosynthesis", CC BY-NC 4.0; words and pictures our own) */
  /* practice: the same strip of the leaf under black paper (left) or under clear glass (right). Plain green leaves: no result shown. */
  var GL = { y0: 142, len: 170, half: 46, ta: 0.4, tb: 0.62 };
  var picGlass = card(
    sun(200, 34, 16, 10, 9) +
    leaf(18, GL.y0, GL.len, GL.half, { cls: 'leaf' }) + D.band(18, GL.y0, GL.len, GL.half, GL.ta, GL.tb, '#111827', 'paper') +
    leaf(212, GL.y0, GL.len, GL.half, { cls: 'leaf' }) +
    '<rect class="glass" x="' + n1(212 + GL.len * GL.ta - 4) + '" y="' + (GL.y0 - GL.half - 4) + '" width="' + n1(GL.len * (GL.tb - GL.ta) + 8) + '" height="' + (2 * GL.half + 8) + '" rx="4" fill="#e0f2fe" fill-opacity="0.6" stroke="#38bdf8" stroke-width="2.5"/>' +
    arrow(176, 50, n1(18 + GL.len * 0.51), n1(GL.y0 - D.leafW(0.51, GL.half) - 4), '#eab308', 3, '6 5') +
    arrow(224, 50, n1(212 + GL.len * 0.51), n1(GL.y0 - D.leafW(0.51, GL.half) - 4), '#eab308', 3, '6 5') +
    lab(103, 218, 'Giấy đen', 'Black paper', INK, 21) + lab(282, 218, 'Kính trong', 'Clear glass', BLUE, 21) +
    lab(368, 228, '?', '?', RED, 30), 258);

  KL.registerLesson({
    id: 'b7-photosynthesis',
    version: 10,
    minutes: 35,
    summary: q('Cây xoài lớn thành cây to mà đất quanh gốc không vơi đi. Vậy chất làm nên cây từ đâu ra?',
      'A mango tree grows huge, yet the soil around it does not go down. So where does the stuff of a tree come from?'),

    terms: [
      { vi: 'quang hợp', en: 'photosynthesis', note: q('lá dùng nước và khí carbon dioxide, nhờ ánh sáng tạo ra chất hữu cơ và oxygen', 'leaves use water and carbon dioxide and, with light, make food and oxygen') },
      { vi: 'trao đổi chất', en: 'metabolism (exchange of substances)', note: q('lấy chất từ môi trường, biến đổi rồi thải bỏ chất thừa ra ngoài', 'taking substances in, changing them, giving waste out') },
      { vi: 'chuyển hoá năng lượng', en: 'energy conversion', note: q('năng lượng đổi từ dạng này sang dạng khác', 'energy changing from one form to another') },
      { vi: 'quang năng / hoá năng', en: 'light energy / chemical energy' },
      { vi: 'lục lạp', en: 'chloroplast', note: q('bào quan trong tế bào lá, nơi tạo ra chất hữu cơ', 'the part of a leaf cell where food is made') },
      { vi: 'diệp lục', en: 'chlorophyll', note: q('chất màu xanh hấp thụ ánh sáng', 'the green substance that absorbs light') },
      { vi: 'khí khổng', en: 'stoma (plural: stomata)', note: q('lỗ nhỏ trên mặt lá, cho khí đi vào và đi ra', 'a tiny opening in the leaf surface for gases') },
      { vi: 'phiến lá / gân lá', en: 'leaf blade / leaf vein' },
      { vi: 'glucose / tinh bột', en: 'glucose / starch', note: q('tinh bột gồm nhiều phân tử glucose nối lại', 'starch is many glucose units joined together') },
      { vi: 'chất hữu cơ', en: 'organic matter (food made by the plant)' },
      { vi: 'cây ưa sáng / cây ưa bóng', en: 'sun-loving plant / shade-loving plant' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Ánh sáng, nước, khí CO₂ ảnh hưởng quang hợp: áp dụng khi trồng cây', en: 'Light, water and CO₂ affect photosynthesis: using it in growing plants' },
        url: 'https://www.youtube.com/watch?v=kKrZe_qNcH0' },
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-16',
        title: { vi: 'Thí nghiệm: lá tạo tinh bột và nhả khí oxygen', en: 'Experiment: leaves make starch and give off oxygen' },
        url: 'https://www.youtube.com/watch?v=7oLtQ1opL_k' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Quang hợp: nguyên liệu, sản phẩm và vai trò của lá', en: 'Photosynthesis: inputs, outputs and the leaf\'s role' },
        url: 'https://www.youtube.com/watch?v=_nmB096nlcM' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Quang hợp (tiếng Anh)', 'Photosynthesis explained (English)'),
        url: search('photosynthesis explained for students') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Rong nhả bọt oxygen dưới ánh đèn (tiếng Anh)', 'Pondweed oxygen bubbles and light (English)'),
        url: search('elodea pondweed oxygen bubbles light intensity experiment') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Cây xoài con trồng trong sân, vài năm sau đã thành cây to, nặng hơn trước rất nhiều. Vậy mà đất quanh gốc không hề lõm xuống thành hố.',
          'A young mango tree is planted in the yard. A few years later it is a big tree, far heavier than before. Yet the soil around it has not sunk into a hole.'),
        figure: { svg: figHook, alt: q('Bên trái là cây xoài con, bên phải là cây xoài to vài năm sau. Mặt đất ở hai bên vẫn bằng nhau. Ở giữa có dấu hỏi.', 'Left: a young mango tree. Right: the same tree, big, a few years later. The ground is at the same level. A question mark in between.') },
        prompt: q('Chất làm nên thân, cành, lá của cây chủ yếu lấy từ đâu?', 'Where does most of the stuff in the trunk, branches and leaves come from?'),
        options: [
          { text: q('Từ đất ẩm, rễ cây hút dần đất lên thân cây', 'From moist soil that roots slowly suck up') },
          { text: q('Từ nước và khí carbon dioxide ngoài trời', 'From water and carbon dioxide in the air') },
          { text: q('Từ phân bón người ta rải quanh gốc mỗi năm', 'From fertiliser spread around the roots') }
        ],
        answer: 1,
        reveal: q('Khoảng năm 1640, nhà khoa học Van Helmont trồng một cây liễu trong chậu đất đã cân. 5 năm sau, cây nặng thêm hơn 70 kg mà đất chỉ hụt chưa tới 100 g. Chất làm nên cây chủ yếu do **lá** tạo ra từ **nước** và **khí carbon dioxide**, nhờ ánh sáng. Đó là **quang hợp**. Đất chỉ cho cây nước và muối khoáng.',
          'Around 1640, the scientist Van Helmont grew a willow in a pot of weighed soil. After 5 years the tree was over 70 kg heavier, but the soil had lost less than 100 g. Most of a tree is made by its **leaves** from **water** and **carbon dioxide**, using light. That is **photosynthesis**. The soil only gives water and mineral salts.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('**Trò 1:** chiếc lá là một nhà máy. Con bấm nút đổi ánh sáng, nước, khí carbon dioxide, nhiệt độ rồi xem bọt oxygen và dòng glucose. Số trên màn hình là đơn vị tương đối, không phải số đo thật. **Trò 2:** con làm lại thí nghiệm thử tinh bột bằng iodine. **Trò 3:** con tự đo để kiểm lời bạn An.',
          '**Game 1:** the leaf is a factory. Press the buttons to change light, water, carbon dioxide and temperature, and watch the oxygen bubbles and the glucose flow. The numbers are relative units, not real measurements. **Game 2:** redo the iodine starch test. **Game 3:** run your own tests to check what An says.'),
        widget: 'b7-photosynthesis/leaf-factory',
        tasks: [
          { id: 'dry', auto: true, text: q('Con chọn nước **Thiếu**. Khí khổng lúc này ra sao, khí carbon dioxide còn vào lá được không?', 'Choose **Short** of water. What happens to the stomata? Can carbon dioxide still get in?') },
          { id: 'temp', auto: true, text: q('Con hạ nhiệt độ xuống 10 °C, rồi tăng lên 40 °C. Quang hợp thay đổi thế nào?', 'Lower the temperature to 10 °C, then raise it to 40 °C. How does photosynthesis change?') },
          { id: 'iodine', auto: true, text: q('Ở trò 2, con chuẩn bị đủ ba bước rồi thử iodine. Phần lá nào có tinh bột?', 'In game 2, do all three steps, then the iodine test. Which part of the leaf has starch?') },
          { id: 'claim', auto: true, text: q('Ở trò 3, An nói: “Cứ dời đèn lại gần thì cây luôn quang hợp nhanh hơn.” Con tìm một lần đo An nói đúng và một lần An nói sai.', 'In game 3, An says: “Moving the lamp closer always makes a plant photosynthesise faster.” Find one test where An is right and one where An is wrong.') },
          { id: 'rule', auto: true, text: q('Nhìn các lần con đã đo, con chọn câu nói đúng hơn lời An.', 'Look at your own tests, then choose a statement that is better than An’s.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Ở nhà máy lá, tắt ánh sáng là lá ngừng nhả oxygen và ngừng tạo glucose. Vậy lá lấy gì vào, làm ra gì, và vì sao cần ánh sáng?',
            'In the leaf factory, with no light the leaf stops giving off oxygen and stops making glucose. So what does the leaf take in, what does it make, and why does it need light?') },
          { type: 'chain', title: q('Lá lấy gì vào, làm ra gì?', 'What goes in, what comes out?'), items: [
            { svg: picExchange, alt: q('Hình một cây nhỏ có khí carbon dioxide từ không khí vào lá, nước từ đất vào rễ, ánh sáng chiếu lên lá và oxygen từ lá thoát ra.', 'A small plant: carbon dioxide from the air goes into a leaf, water from the soil into the roots, light falls on the leaf, oxygen comes out of the leaf.'),
              text: q('Cây lấy chất từ môi trường, biến đổi thành chất cần cho cơ thể, rồi thải chất khác ra. Đó là **trao đổi chất**.', 'A plant takes substances from its surroundings, turns them into what its body needs and gives other substances out. That is **metabolism**.') },
            { svg: picEnergy, alt: q('Mặt trời (quang năng) chiếu vào lá, lá tạo ra glucose chứa hoá năng.', 'The sun (light energy) shines on a leaf; the leaf makes glucose that holds chemical energy.'),
              text: q('Năng lượng cũng đổi dạng, lá biến **quang năng** thành **hoá năng** tích trong glucose. Đó là chuyển hoá năng lượng.', 'Energy changes form too: the leaf turns **light energy** into **chemical energy** stored in glucose. That is energy conversion.') },
            { svg: picInputs, alt: q('Nước từ đất đi lên thân rồi vào lá. Khí carbon dioxide từ không khí đi vào lá qua khí khổng ở mặt dưới lá.', 'Water goes from the soil up the stem into the leaf. Carbon dioxide from the air enters through a stoma on the underside of the leaf.'),
              text: q('Nguyên liệu gồm **nước** do rễ hút từ đất đưa lên lá và **khí carbon dioxide** từ không khí vào lá qua khí khổng.', 'Raw materials: **water**, taken up by the roots and carried to the leaf, and **carbon dioxide** from the air, entering through the stomata.') },
            { svg: picOutputs, alt: q('Trong lá có các phân tử glucose. Glucose nối với nhau thành chuỗi tinh bột. Oxygen thoát ra khỏi lá.', 'Glucose units in the leaf join into a chain of starch. Oxygen leaves the leaf.'),
              text: q('Sản phẩm gồm **glucose** nuôi cây (nhiều glucose nối thành **tinh bột** dự trữ) và **oxygen** thoát ra không khí.', 'Products: **glucose**, which feeds the plant (many glucose units join into **starch** for storage), and **oxygen**, which goes into the air.') },
            { svg: picEquation, alt: q('Nước cộng carbon dioxide, mũi tên có ghi ánh sáng và diệp lục, ra glucose cộng oxygen.', 'Water plus carbon dioxide, an arrow marked light and chlorophyll, gives glucose plus oxygen.'),
              text: q('Phương trình chữ là **Nước + Carbon dioxide → Glucose + Oxygen**, cần ánh sáng và diệp lục.', 'Word equation: **Water + Carbon dioxide → Glucose + Oxygen**, with light and chlorophyll.') }
          ] },
          { type: 'check', question: { id: 'c-wood', type: 'mcq',
            figure: { svg: picWood, alt: q('Hai hộp kính kín ngoài nắng, một hộp có chậu cây, một hộp trống, mỗi hộp có dấu hỏi.', 'Two sealed glass boxes in the sun, one with a potted plant and one empty, each with a question mark.') },
            prompt: q('Hai hộp kính kín giống nhau đặt ngoài nắng, một hộp có chậu cây xanh. Sau vài giờ, không khí trong hộp có cây khác hộp không cây thế nào?', 'Two identical sealed glass boxes stand in the sun; one holds a green potted plant. After a few hours, how does the air in the box with the plant differ?'),
            options: [
              { text: q('Ít CO₂ hơn và nhiều O₂ hơn', 'Less CO₂ and more O₂'), correct: true, feedback: q('Đúng. Ngoài nắng, lá lấy CO₂ làm nguyên liệu và thải O₂.', 'Right. In sunlight, leaves take in CO₂ as a raw material and give out O₂.') },
              { text: q('Nhiều CO₂ hơn và ít O₂ hơn', 'More CO₂ and less O₂'), feedback: q('Con đổi chỗ nguyên liệu và sản phẩm rồi.', 'You swapped the raw material and the product.') },
              { text: q('Ít hơn cả CO₂ và cả O₂', 'Less of both CO₂ and O₂'), feedback: q('Lá lấy bớt một khí nhưng lại thải ra khí kia.', 'Leaves take in one gas but give out the other.') },
              { text: q('Nhiều hơn cả CO₂ và cả O₂', 'More of both CO₂ and O₂'), feedback: q('Lá dùng CO₂ để tạo glucose, nên khí này không tăng khi có nắng.', 'Leaves use CO₂ to make glucose, so it does not rise in sunlight.') }
            ],
            explain: q('Hộp kín giữ lại mọi thay đổi: nguyên liệu CO₂ vơi đi, sản phẩm O₂ tăng lên.', 'The sealed box keeps every change: the raw material CO₂ goes down, the product O₂ goes up.') } },
          { type: 'callout', kind: 'myth', text: q('**“Cây lấy thức ăn từ đất.”** Rễ chỉ hút nước và muối khoáng. Chất hữu cơ làm nên thân, lá, quả là do lá tự tạo ra bằng quang hợp.',
            '**“Plants get their food from the soil.”** Roots only take up water and mineral salts. The organic matter of stems, leaves and fruit is made by the leaves themselves, by photosynthesis.') },
          { type: 'chain', title: q('Vì sao lá làm được việc này?', 'Why can leaves do this?'), items: [
            { svg: picBlade, alt: q('Một phiến lá rộng, mỏng, nhiều tia nắng chiếu xuống.', 'A wide, thin leaf blade with many rays of sunlight falling on it.'),
              text: q('**Phiến lá** rộng và mỏng nên hứng được nhiều ánh sáng; khí cũng dễ đi tới từng tế bào bên trong.', 'The **leaf blade** is wide and thin, so it catches a lot of light, and gases easily reach every cell inside.') },
            { svg: picChloro, alt: q('Phóng to một chỗ trên lá: một tế bào có 8 lục lạp màu xanh nằm quanh nhân.', 'Zooming into the leaf: one cell with 8 green chloroplasts around the nucleus.'),
              text: q('Tế bào lá có nhiều **lục lạp**. **Diệp lục** trong lục lạp hấp thụ ánh sáng, giúp lá tạo chất hữu cơ tại đó.', 'Leaf cells have many **chloroplasts**. The **chlorophyll** inside them absorbs light, and organic matter is made there.') },
            { svg: picVeins, alt: q('Lá có gân: mũi tên xanh dương đưa nước vào lá, mũi tên cam đưa chất hữu cơ ra khỏi lá.', 'A leaf with veins: a blue arrow brings water in, an orange arrow carries organic matter out.'),
              text: q('**Gân lá** dẫn nước tới các tế bào và đưa chất hữu cơ đi nuôi các bộ phận khác.', '**Leaf veins** bring water to the cells and carry organic matter away to other parts.') },
            { svg: picStoma, alt: q('Một khí khổng phóng to gồm hai tế bào hình hạt đậu. Khí carbon dioxide đi vào, oxygen đi ra.', 'A zoomed-in stoma made of two bean-shaped cells. Carbon dioxide goes in, oxygen comes out.'),
              text: q('**Khí khổng** là cửa cho khí carbon dioxide vào, oxygen ra. Đa số cây có nhiều khí khổng ở mặt dưới lá hơn.', '**Stomata** are the doors: carbon dioxide goes in, oxygen comes out. Most plants have more of them on the underside of the leaf.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Hình lục lạp, khí khổng là sơ đồ phóng to, không đúng tỉ lệ. Phương trình chữ chỉ ghi chất đầu và chất cuối; trong lục lạp, quá trình diễn ra qua nhiều bước.',
            'The chloroplasts and stomata are enlarged sketches, not to scale. The word equation only shows the start and end substances; inside the chloroplast it happens in many steps.') },
          { type: 'chain', title: q('Điều gì làm quang hợp nhanh hay chậm?', 'What makes photosynthesis faster or slower?'), items: [
            { svg: picLight, alt: q('Đồ thị cho thấy ánh sáng mạnh dần thì quang hợp tăng, rồi không tăng nữa. Đoạn cuối nét đứt đỏ đi xuống vì nắng quá gắt.', 'Graph: as light gets stronger, photosynthesis rises, then stops rising. A red dashed end goes down: light too strong.'),
              text: q('Ánh sáng mạnh dần thì quang hợp tăng, tới một mức thì không tăng nữa. Nắng quá gắt làm lá nóng, quang hợp giảm.', 'Stronger light raises photosynthesis, but only up to a point. Very harsh sun overheats the leaf and photosynthesis drops.') },
            { svg: picWater, alt: q('Bên trái đủ nước nên khí khổng mở, khí carbon dioxide đi vào. Bên phải thiếu nước nên khí khổng đóng, chặn khí carbon dioxide lại.', 'Left: enough water, the stoma is open and carbon dioxide gets in. Right: short of water, the stoma is closed and carbon dioxide is blocked.'),
              text: q('Nước vừa là nguyên liệu vừa giữ khí khổng mở. Thiếu nước, khí khổng đóng, khí carbon dioxide khó vào lá.', 'Water is a raw material and also keeps the stomata open. Short of water, they close and carbon dioxide can hardly get in.') },
            { svg: picCO2, alt: q('Đồ thị cho thấy quá ít khí carbon dioxide thì cây không quang hợp, thêm khí thì quang hợp tăng, còn vùng đỏ ở cuối là quá nhiều khiến cây ngộ độc.', 'Graph: too little carbon dioxide, no photosynthesis; more carbon dioxide, more photosynthesis; the red zone at the end is too much, the plant is poisoned.'),
              text: q('Thêm khí carbon dioxide thì quang hợp tăng. Quá ít thì cây không quang hợp được; quá nhiều (khoảng 0,2%) cây bị ngộ độc.', 'More carbon dioxide raises photosynthesis. Too little and it cannot happen; too much (about 0.2%) poisons the plant.') },
            { svg: picTemp, alt: q('Đồ thị nhiệt độ cho thấy quang hợp mạnh nhất từ 25 °C đến 35 °C, rồi giảm mạnh dưới 10 °C và trên 40 °C.', 'Temperature graph: photosynthesis is highest from 25 °C to 35 °C and drops sharply below 10 °C and above 40 °C.'),
              text: q('Hầu hết cây quang hợp tốt nhất ở 25–35 °C. Dưới 10 °C hay trên 40 °C, quang hợp giảm hoặc ngừng hẳn.', 'Most plants work best at 25–35 °C. Below 10 °C or above 40 °C, photosynthesis slows down or stops.') },
            { svg: picLimit, alt: q('Trong bốn cột, ánh sáng, nước và nhiệt độ đều đủ, chỉ cột khí carbon dioxide thấp nhất và có viền đỏ. Cột tốc độ cao đúng bằng cột thấp nhất.', 'Four bars: light, water and temperature are all full; the carbon dioxide bar is lowest, outlined in red. The rate bar is exactly as high as the lowest bar.'),
              text: q('Yếu tố thiếu nhất quyết định tốc độ. Lúc đó thêm các yếu tố khác cũng không làm quang hợp nhanh hơn.', 'The factor in shortest supply sets the rate. Adding more of the others then does not speed it up.') }
          ] },
          { type: 'check', question: { id: 'c-greenhouse', type: 'mcq',
            prompt: q('Nhà kính mùa đông: nhiệt kế ghi 12 °C, đèn sáng mạnh, đất đủ ẩm, CO₂ vừa đủ. Nếu chỉ làm một việc, việc nào giúp rau quang hợp nhanh hơn rõ nhất?', 'In a winter greenhouse the thermometer reads 12 °C, the lamps are strong, the soil is moist and there is enough CO₂. If only one thing can be done, which speeds up photosynthesis most?'),
            options: [
              { text: q('Sưởi nhà kính lên khoảng 28 °C', 'Heat the greenhouse to about 28 °C'), correct: true, feedback: q('Đúng. Ba yếu tố kia đã đủ, nhiệt độ đang kém thuận lợi nhất.', 'Right. The other three are already enough; temperature is the weakest factor.') },
              { text: q('Bật thêm một dàn đèn sáng nữa', 'Switch on one more row of lamps'), feedback: q('Đèn đã sáng mạnh. Thêm sáng không bù được cái lạnh.', 'The lamps are already strong. More light cannot make up for the cold.') },
              { text: q('Tưới thêm nước cho các luống rau', 'Give the vegetable beds more water'), feedback: q('Đất đã đủ ẩm, thêm nước không làm lá ấm lên.', 'The soil is already moist; more water does not warm the leaves.') }
            ],
            explain: q('Con so từng yếu tố với mức cần, rồi sửa đúng yếu tố kém nhất.', 'Compare each factor with what is needed, then fix the weakest one.') } },
          { type: 'check', question: { id: 'b7-pho-chk-claim', type: 'mcq', kind: 'find-error',
            figure: { svg: picClaim, alt: q('Ba cột số bọt khí mỗi phút: đèn cách 60 cm được 10, cách 40 cm được 22, cách 20 cm được 22.', 'Three bars of bubbles per minute: lamp at 60 cm gives 10, at 40 cm gives 22, at 20 cm gives 22.') },
            prompt: q('An nói: “Dời đèn lại gần thì rong luôn quang hợp nhanh hơn.” Nước luôn giữ 28 °C. Số đo này có ủng hộ lời An không?', 'An says: “Moving the lamp closer always makes pondweed photosynthesise faster.” The water stays at 28 °C. Do these results support An?'),
            options: [
              { text: q('Không, vì từ 40 cm về 20 cm số bọt không tăng', 'No, as from 40 cm to 20 cm the bubbles do not rise'), correct: true, feedback: q('Đúng. Đã nói “luôn” thì chỉ một lần không tăng là đủ thấy câu ấy sai.', 'Right. With the word “always”, a single case without a rise is enough to show it is wrong.') },
              { text: q('Có, vì từ 60 cm về 40 cm số bọt tăng hơn hai lần', 'Yes, as from 60 cm to 40 cm the bubbles more than double'), feedback: q('Lần dời ấy số bọt có tăng. Nhưng An nói “luôn”, con xem tiếp hai cột cuối.', 'That move did raise the bubbles. But An said “always”, so check the last two bars.') },
              { text: q('Có, vì đèn càng gần thì ánh sáng tới lá càng mạnh', 'Yes, as a closer lamp gives the leaves stronger light'), feedback: q('Ánh sáng mạnh hơn là đúng. Nhưng số bọt có tăng theo ở lần dời cuối không?', 'The light does get stronger. But did the bubbles rise on the last move?') }
            ],
            explain: q('Lúc đầu ánh sáng là thứ thiếu nhất nên thêm sáng có ích. Từ 40 cm trở vào, thứ khác mới là thứ kìm tốc độ lại.', 'At first light is in shortest supply, so more light helps. From 40 cm inwards, something else holds the rate back.') } },
          { type: 'chain', title: q('Bằng chứng từ phòng thí nghiệm', 'Evidence from the lab'), items: [
            { svg: picIodine, alt: q('Chiếc lá sau khi nhỏ iodine có phần được chiếu sáng chuyển màu xanh tím, còn dải bịt giấy đen có màu vàng nhạt.', 'The leaf after iodine: the part that got light is blue-black, the strip under black paper is pale yellow.'),
              text: q('Bịt giấy đen một phần lá rồi phơi nắng. Khi nhỏ iodine, phần có ánh sáng chứa tinh bột nên chuyển xanh tím.', 'Cover part of a leaf with black paper and put it in the sun. With iodine, the lit part has starch and turns blue-black.') },
            { svg: picPondweed, alt: q('Hai cốc nước có cành rong trong ống nghiệm úp ngược. Cốc A trong tối không có khí. Cốc B ngoài nắng có bọt khí và khí oxygen tụ ở đáy ống.', 'Two glasses with pondweed in upside-down test tubes. Glass A in the dark: no gas. Glass B in the sun: bubbles, and oxygen collects at the top of the tube.'),
              text: q('Cành rong đuôi chó ngoài nắng nhả bọt khí. Đưa que đóm tàn đỏ vào thì que bùng cháy, đó chính là **oxygen**.', 'Pondweed in the sun gives off bubbles. A glowing splint put into the gas bursts into flame: it is **oxygen**.') }
          ] },
          /* Added 11/12/2026 (Tự soạn theo nội dung bài; words and pictures our own): predict, then see the white-edged leaf after iodine */
          { type: 'check', question: { id: 'b7-pho-chk-predict-variegated', type: 'mcq', kind: 'predict',
            figure: { svg: picVariegated, alt: q('Chiếc lá cây cảnh ngoài nắng có phần ruột màu xanh và phần viền trắng gắn dấu hỏi.', 'A sunlit variegated leaf with a green centre and a white edge marked with a question mark.') },
            prompt: q('Lá cây cảnh có ruột xanh, viền trắng. Để cây trong tối 2 ngày, rồi phơi nắng cả lá. Thử iodine, viền trắng sẽ thế nào?', 'A houseplant leaf has a green centre and a white edge. After 2 days in the dark and then sunlight on the whole leaf, how does the white edge react to iodine?'),
            options: [
              { text: q('Không xanh tím, vì thiếu diệp lục nên không tạo tinh bột', 'Does not turn blue-black, as lacking chlorophyll means no starch'), correct: true,
                feedback: q('Quang hợp cần cả ánh sáng và diệp lục. Viền trắng không có diệp lục nên dù được phơi nắng cũng không tạo được tinh bột.', 'Photosynthesis needs both light and chlorophyll. The white edge lacks chlorophyll, so it makes no starch even in sunlight.') },
              { text: q('Xanh tím như phần xanh, vì viền trắng cũng được phơi nắng', 'Turns blue-black like the green centre, as it also gets sunlight'),
                feedback: q('Có ánh sáng vẫn chưa đủ. Lá cần chất màu xanh diệp lục để hấp thụ ánh sáng; viền trắng thiếu diệp lục nên không tạo tinh bột.', 'Sunlight alone is not enough. Leaves need green chlorophyll to absorb light; the white edge lacks chlorophyll and makes no starch.') },
              { text: q('Không xanh tím, vì phần viền trắng không nhận được nước', 'Does not turn blue-black, because water cannot reach the white edge'),
                feedback: q('Gân lá vẫn đưa nước tới khắp phiến lá kể cả phần viền. Viền trắng không tạo tinh bột là do không có diệp lục hấp thụ ánh sáng.', 'Leaf veins carry water across the whole blade including the edge. The white edge makes no starch because it lacks chlorophyll.') }
            ],
            explain: q('Dự đoán trước khi xem kết quả: thiếu diệp lục, phần viền trắng không hấp thụ được ánh sáng nên không quang hợp tạo tinh bột.', 'Predict before checking: without chlorophyll, the white edge cannot absorb light, so it cannot photosynthesise or make starch.') } },
          { type: 'figure', svg: picVariegatedResult,
            alt: q('Chiếc lá viền trắng sau khi thử iodine: phần ruột chuyển xanh tím do có tinh bột, phần viền chỉ có màu vàng nhạt.', 'The variegated leaf after iodine testing: the centre turns blue-black showing starch, while the edge stays pale yellow.'),
            caption: q('Kết quả (minh hoạ): phần xanh chuyển xanh tím, viền trắng chỉ vàng nhạt. Thiếu diệp lục, lá không tạo được tinh bột.', 'Result (illustrative): the green part turns blue-black while the white edge stays pale yellow. Without chlorophyll, leaves make no starch.') },
          { type: 'callout', kind: 'warning', text: q('Thí nghiệm thật dùng đèn công suất lớn, cồn đun sôi và que đóm có lửa. Con chỉ làm ở lớp, cùng thầy cô. Ở nhà không đun cồn, không nếm hay nghịch dung dịch iodine.',
            'The real practical uses a powerful lamp, boiling alcohol and a glowing splint. Do it only at school, with your teacher. At home, never heat alcohol, and never taste or play with iodine solution.') },
          { type: 'callout', kind: 'model', text: q('Cây cũng hô hấp suốt ngày đêm và thải ra khí carbon dioxide. Ban ngày quang hợp mạnh hơn nên cây nhả ra nhiều oxygen hơn. Con sẽ học ở bài Hô hấp tế bào.',
            'Plants also respire day and night, giving out carbon dioxide. In daylight photosynthesis is stronger, so the plant gives out more oxygen. You will learn this in Cellular respiration.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic,
          alt: q('Sơ đồ: ở giữa là quang hợp, có mặt trời chiếu vào. Trên trái: nguyên liệu H₂O và CO₂. Trên phải: sản phẩm glucose và O₂. Bên phải: quang năng thành hoá năng. Dưới trái: lá, lục lạp, diệp lục. Dưới phải: ánh sáng, nước, CO₂, nhiệt độ. Dưới cùng: thức ăn và oxygen cho sinh vật.',
            'Map: photosynthesis in the centre, with the sun shining on it. Top left: raw materials H₂O and CO₂. Top right: products glucose and O₂. Right: light energy to chemical energy. Bottom left: leaf, chloroplasts, chlorophyll. Bottom right: light, water, CO₂, temperature. Bottom: food and oxygen for living things.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picEquation, alt: q('Nước + Carbon dioxide → Glucose + Oxygen, cần ánh sáng và diệp lục.', 'Water + Carbon dioxide → Glucose + Oxygen, with light and chlorophyll.'),
            text: q('Nước + carbon dioxide → glucose + oxygen, cần ánh sáng, diệp lục.', 'Water + carbon dioxide → glucose + oxygen, with light and chlorophyll.') },
          { svg: picEnergy, alt: q('Quang năng của mặt trời thành hoá năng trong glucose.', 'Light energy from the sun becomes chemical energy in glucose.'),
            text: q('Quang hợp biến quang năng thành hoá năng cất trong chất hữu cơ.', 'Photosynthesis turns light energy into chemical energy stored in food.') },
          { svg: picLeafParts, alt: q('Chiếc lá với hai chỗ phóng to: lục lạp và khí khổng.', 'A leaf with two close-ups: chloroplasts and a stoma.'),
            text: q('Lá quang hợp chính nhờ phiến rộng, nhiều lục lạp, có khí khổng.', 'Leaves do most photosynthesis: wide blades, many chloroplasts, stomata.') },
          { svg: picLimit, alt: q('Bốn cột yếu tố, cột thấp nhất quyết định chiều cao cột tốc độ.', 'Four factor bars; the lowest one sets the height of the rate bar.'),
            text: q('Ánh sáng, nước, CO₂, nhiệt độ, yếu tố thiếu nhất quyết định tốc độ.', 'Light, water, CO₂, temperature: the one in shortest supply sets the rate.') },
          { svg: picMeaning, alt: q('Cái cây cho một bạn nhỏ oxygen và quả để ăn.', 'A tree gives a child oxygen and fruit to eat.'),
            text: q('Quang hợp tạo thức ăn và oxygen cho con người và nhiều sinh vật.', 'Photosynthesis makes food and oxygen for people and many other living things.') }
        ],
        links: [
          { lesson: 'p7-light-shadow', note: q('Ánh sáng mang năng lượng. Chỗ bóng râm nhận ít ánh sáng, cây ưa bóng như lá lốt sống tốt ở đó.', 'Light carries energy. Shady places get little light, and shade-loving plants such as wild betel live well there.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: q('Xếp mỗi thứ vào đúng nhóm của quá trình quang hợp.', 'Put each item in the right group for photosynthesis.'),
            buckets: [
              { id: 'in', label: q('Nguyên liệu', 'Raw material') },
              { id: 'out', label: q('Sản phẩm', 'Product') },
              { id: 'need', label: q('Điều kiện', 'Condition') }
            ],
            items: [
              { text: q('Nước', 'Water'), bucket: 'in', feedback: q('Rễ hút nước từ đất, nước đi lên lá làm nguyên liệu.', 'Roots take up water; it goes up to the leaf as a raw material.') },
              { text: q('Khí carbon dioxide', 'Carbon dioxide'), bucket: 'in', feedback: q('Khí carbon dioxide đi vào lá qua khí khổng.', 'Carbon dioxide enters the leaf through the stomata.') },
              { text: q('Glucose', 'Glucose'), bucket: 'out', feedback: q('Glucose là chất hữu cơ lá tạo ra, sau đó ghép lại thành tinh bột.', 'Glucose is the food the leaf makes; it then joins into starch.') },
              { text: q('Oxygen', 'Oxygen'), bucket: 'out', feedback: q('Lá tạo ra oxygen, rồi khí này thoát ra ngoài qua khí khổng.', 'Oxygen is made and leaves through the stomata.') },
              { text: q('Ánh sáng', 'Light'), bucket: 'need', feedback: q('Ánh sáng cung cấp năng lượng, không phải chất mà cây lấy vào.', 'Light gives the energy; it is not a substance taken in.') },
              { text: q('Diệp lục', 'Chlorophyll'), bucket: 'need', feedback: q('Diệp lục hấp thụ ánh sáng và không bị dùng hết như nguyên liệu.', 'Chlorophyll absorbs the light; it is not used up like a raw material.') }
            ],
            explain: q('Nguyên liệu là chất cây lấy vào, sản phẩm là chất lá tạo ra. Ánh sáng và diệp lục là điều kiện, ghi trên mũi tên.', 'Raw materials are taken in, products are made. Light and chlorophyll are conditions, written on the arrow.') },

          { id: 'p-soil-error', type: 'mcq', kind: 'find-error',
            prompt: q('Minh đặt chậu cây ngoài nắng, tưới đủ nước, trong tủ kính kín có chất hút hết khí CO₂. Minh nói: “Đủ nước và nắng thì lá vẫn tạo tinh bột.” Minh sai ở đâu?', 'Minh keeps a watered potted plant in the sun inside a sealed glass case with a substance that removes all CO₂. Minh says: “With water and sun, the leaves still make starch.” What is wrong?'),
            options: [
              { text: q('CO₂ là nguyên liệu, hết CO₂ thì lá không tạo được tinh bột', 'CO₂ is a raw material; without it leaves cannot make starch'), correct: true, feedback: q('Đúng. Nước và CO₂ đều là nguyên liệu, thiếu một thứ là không làm được.', 'Right. Water and CO₂ are both raw materials; without one, it cannot work.') },
              { text: q('CO₂ là sản phẩm, hết CO₂ thì lá tạo tinh bột nhanh hơn', 'CO₂ is a product; without it leaves make starch faster'), feedback: q('Con xem lại phương trình chữ: CO₂ đứng trước mũi tên, là chất lá lấy vào.', 'Check the word equation: CO₂ stands before the arrow, so leaves take it in.') },
              { text: q('CO₂ giữ ấm cho lá, hết CO₂ thì lá quá lạnh để làm việc', 'CO₂ keeps leaves warm; without it they are too cold to work'), feedback: q('Chậu cây ở ngoài nắng nên lá không lạnh. Lá dùng CO₂ để làm ra glucose.', 'The plant is in the sun, so the leaves are not cold. They use CO₂ to make glucose.') },
              { text: q('CO₂ cho năng lượng, hết CO₂ thì lá không hứng được nắng', 'CO₂ supplies energy; without it leaves cannot catch sunlight'), feedback: q('Năng lượng đến từ ánh sáng, do diệp lục hấp thụ. CO₂ là một chất lá lấy vào.', 'Energy comes from light, absorbed by chlorophyll. CO₂ is a substance leaves take in.') }
            ],
            explain: q('Trong thí nghiệm của bài, lá thiếu sáng thì không có tinh bột. Ở đây lá đủ sáng nhưng thiếu nguyên liệu CO₂, kết quả cũng vậy.', 'In the practical, a leaf without light made no starch. Here there is light but no CO₂, and the result is the same.') },

          { id: 'p-lamp', type: 'mcq', kind: 'what-if',
            prompt: q('Đèn chiếu vào cành rong, rong nhả bọt khí đều đều. Nước giữ nguyên nhiệt độ và đủ CO₂, chỉ ánh sáng còn thiếu. Dời đèn ra xa dần thì số bọt khí mỗi phút thế nào?', 'A lamp shines on pondweed, which bubbles steadily. The water stays at the same temperature with enough CO₂; only light is in short supply. As the lamp moves away, what happens to the bubbles per minute?'),
            options: [
              { text: q('Ít dần đi, vì lá nhận ít ánh sáng hơn', 'Fewer bubbles, as leaves receive less light'), correct: true, feedback: q('Đèn càng xa, ánh sáng tới lá càng yếu nên quang hợp chậm lại và ít oxygen hơn.', 'The further the lamp, the weaker the light on the leaves, so photosynthesis slows and less oxygen forms.') },
              { text: q('Nhiều lên, vì rong không bị đèn làm nóng', 'More bubbles, as the lamp heats water less'), feedback: q('Đề cho nhiệt độ nước giữ nguyên và ánh sáng đang thiếu. Bớt ánh sáng nữa thì quang hợp chậm lại.', 'The water temperature stays the same and light is already short. Even less light means slower photosynthesis.') },
              { text: q('Giữ nguyên, vì cành rong vẫn ngập đủ nước', 'No change, as pondweed still has enough water'), feedback: q('Chỉ đủ nước thôi chưa đủ. Ở nhà máy lá, giảm ánh sáng thì số bọt giảm ngay dù nước vẫn đủ.', 'Water alone is not enough. In the leaf factory, less light meant fewer bubbles even with enough water.') }
            ],
            explain: q('Khi ánh sáng là yếu tố thiếu nhất, ánh sáng càng yếu thì quang hợp càng chậm. Nếu CO₂ mới là thứ thiếu nhất, dời đèn một chút có thể chưa làm số bọt đổi.', 'When light is the factor in shortest supply, weaker light means slower photosynthesis. If CO₂ were the shortest instead, moving the lamp a little might not change the bubbles.') },

          /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.4 "Matter Cycling and Photosynthesis", CC BY-NC 4.0; words and pictures our own) */
          { id: 'b7-pho-whatif-glass-cover', type: 'mcq', kind: 'what-if',
            figure: { svg: picGlass, alt: q('So sánh hai lá ngoài nắng: bên trái bịt giấy đen chặn ánh sáng, bên phải áp miếng kính trong ở mặt trên cho ánh sáng xuyên qua và có dấu hỏi.', 'Comparison of two sunlit leaves: left covered with black paper blocking light, right with clear glass on top letting light through and marked ?.') },
            prompt: q('Làm lại thí nghiệm bịt giấy đen, nhưng thay giấy đen bằng miếng kính trong áp lên mặt trên lá. Thử iodine, phần lá dưới kính thế nào?', 'Repeat the black-paper leaf test, replacing black paper with clear glass pressed on the top surface of the leaf. After iodine, how does the part under glass look?'),
            options: [
              { text: q('Chuyển xanh tím, vì ánh sáng xuyên qua kính tới lá', 'Turns blue-black, as sunlight passes through glass to the leaf'), correct: true,
                feedback: q('Kính trong cho ánh sáng xuyên qua tới diệp lục, còn khí carbon dioxide vẫn vào qua khí khổng mặt dưới nên lá vẫn tạo tinh bột.', 'Clear glass lets light reach chlorophyll, while carbon dioxide still enters through stomata underneath, so starch is still made.') },
              { text: q('Không đổi màu, vì cứ bị vật che là lá ngừng quang hợp', 'Stays pale yellow, as anything covering a leaf stops photosynthesis'),
                feedback: q('Quang hợp chỉ ngừng khi thiếu ánh sáng, nước, khí carbon dioxide hoặc diệp lục, chứ không phải cứ có vật đặt lên trên. Kính trong không chặn ánh sáng.', 'Photosynthesis stops only when light, water, carbon dioxide, or chlorophyll is missing, not just from any cover. Clear glass lets light through.') },
              { text: q('Không đổi màu, vì kính chặn hết khí carbon dioxide vào lá', 'Stays pale yellow, as glass blocks all carbon dioxide from entering'),
                feedback: q('Miếng kính chỉ áp lên mặt trên lá, còn đa số cây có nhiều khí khổng ở mặt dưới lá nên khí carbon dioxide vẫn đi vào bình thường.', 'The glass only covers the upper side, while most plants have more stomata on the lower surface, so carbon dioxide still enters normally.') }
            ],
            explain: q('Ánh sáng xuyên qua kính trong tới lá và khí carbon dioxide vẫn vào qua mặt dưới lá, nên phần lá dưới kính vẫn tạo tinh bột và chuyển xanh tím.', 'Light passes through clear glass and carbon dioxide still enters underneath, so the leaf area under glass makes starch and turns blue-black.') },

          { id: 'p-saturate', type: 'mcq', kind: 'what-if',
            prompt: q('Giả sử nhà cà chua đủ nước, 28 °C. Sáng yếu: tốc độ quang hợp 20, thêm CO₂ vẫn 20. Sáng mạnh: 40, thêm CO₂ lên 60. Trời âm u thì làm gì trước?', 'Suppose a well-watered tomato house at 28 °C. Weak light: photosynthesis rate 20, still 20 with extra CO₂. Strong light: 40, or 60 with extra CO₂. What comes first under dark clouds?'),
            options: [
              { text: q('Bật đèn, vì lúc này ánh sáng thiếu nhất', 'Turn on lamps, as light is shortest now'), correct: true, feedback: q('Đúng. Lúc sáng yếu, thêm CO₂ vẫn 20, còn sáng mạnh lên thì tốc độ tăng.', 'Right. In weak light extra CO₂ leaves it at 20, while stronger light raises it.') },
              { text: q('Thêm CO₂, vì CO₂ đưa tốc độ lên tới 60', 'Add CO₂, as it brings the rate up to 60'), feedback: q('Số 60 chỉ có khi sáng mạnh. Con xem lại số lúc sáng yếu.', 'The 60 only happens in strong light. Check the weak-light numbers.') },
              { text: q('Tưới nước, vì trời âm u làm đất mau khô', 'Add water, as cloudy skies dry the soil'), feedback: q('Vườn đã đủ nước, và trời âm u không làm đất khô nhanh hơn.', 'There is enough water, and cloudy skies do not dry soil faster.') }
            ],
            explain: q('Yếu tố thiếu nhất có thể đổi theo thời tiết: trời âm u thiếu sáng, nắng mạnh lại thiếu CO₂.', 'The shortest factor can change with the weather: light under clouds, CO₂ in strong sun.') },

          { id: 'b7-pho-same-idea', type: 'mcq', kind: 'connect',
            prompt: q('Đèn đã sáng mạnh, thêm một đèn nữa mà rong vẫn nhả bọt như cũ. Chuyện nào dưới đây xảy ra vì cùng một lí do?', 'The lamp is already strong; with one more lamp the pondweed bubbles just as before. Which story below happens for the same reason?'),
            options: [
              { text: q('Nan tre đã hết, mua thêm giấy lớp vẫn không làm thêm được đèn lồng', 'With no bamboo strips left, buying more paper gives the class no more lanterns'), correct: true, feedback: q('Đúng. Nan tre mới là thứ thiếu nhất, nên thêm giấy không có ích.', 'Right. Bamboo is in shortest supply, so more paper does not help.') },
              { text: q('Đường đang bằng phẳng, đạp mạnh hơn thì chiếc xe đạp chạy nhanh hơn', 'On a flat road, pedalling harder makes the bicycle go faster'), feedback: q('Ở đây thêm lực thì xe nhanh hơn thật. Còn ở cành rong, thêm sáng mà không đổi gì.', 'Here more push really does help. With the pondweed, more light changed nothing.') },
              { text: q('Bếp vẫn cháy như cũ, nồi nhiều nước hơn thì phải đun lâu hơn mới sôi', 'On the same stove, a pot with more water takes longer to boil'), feedback: q('Thêm nước thì thời gian sôi thay đổi. Con tìm chuyện thêm một thứ mà kết quả không đổi.', 'Adding water changes the boiling time. Look for a story where adding something changes nothing.') }
            ],
            explain: q('Muốn làm được nhiều hơn thì phải thêm đúng thứ đang thiếu nhất, dù là làm đèn lồng hay quang hợp.', 'To make more, add the thing in shortest supply, whether for lanterns or for photosynthesis.') },

          { id: 'p-cactus', type: 'mcq', kind: 'predict',
            prompt: q('Lá xương rồng đã biến thành gai. Bộ phận nào của cây xương rồng quang hợp?', 'A cactus\'s leaves have turned into spines. Which part of the cactus does the photosynthesis?'),
            figure: { svg: picCactus, alt: q('Cây xương rồng thân xanh, mọng nước, có nhiều gai nhỏ, đứng dưới nắng.', 'A cactus with a fat green stem and many small spines, standing in the sun.') },
            options: [
              { text: q('Thân màu xanh, vì thân có chứa diệp lục', 'The green stem, because it has chlorophyll'), correct: true, feedback: q('Thân xương rồng màu xanh vì có diệp lục, nên thân quang hợp thay cho lá.', 'The cactus stem is green because it has chlorophyll, so it photosynthesises for the plant.') },
              { text: q('Các gai nhọn, vì gai vốn là lá biến đổi', 'The sharp spines, as they were once leaves'), feedback: q('Gai nhỏ, cứng, không màu xanh nên gần như không có diệp lục để quang hợp.', 'Spines are small, hard and not green, so they have almost no chlorophyll.') },
              { text: q('Bộ rễ dưới đất, vì rễ hút được nhiều nước', 'The roots underground, as they absorb water'), feedback: q('Rễ nằm trong đất tối, không có ánh sáng nên không quang hợp được.', 'Roots sit in dark soil with no light, so they cannot photosynthesise.') },
              { text: q('Không nơi nào, cây chỉ sống nhờ nước dự trữ', 'No part at all; it lives on stored water'), feedback: q('Nước dự trữ không phải thức ăn. Cây vẫn phải tạo chất hữu cơ bằng quang hợp.', 'Stored water is not food. The plant must still make organic matter by photosynthesis.') }
            ],
            explain: q('Bộ phận nào màu xanh, có diệp lục và nhận ánh sáng thì đều quang hợp được.', 'Any part that is green, has chlorophyll and gets light can photosynthesise.') },

          { id: 'b7-pho-led-conclude', type: 'mcq', kind: 'explain',
            prompt: q('Bảo trồng rau dưới đèn LED. Bảo tăng ánh sáng gấp đôi mà rau vẫn lớn chậm như cũ, rồi nói: “Vậy là rau thiếu CO₂.” Bảo chưa đo nước và nhiệt độ. Kết luận ấy đã chắc chưa?', 'Bao grows vegetables under LED lamps. Doubling the light leaves them growing as slowly as before, so Bao says: “They must lack CO₂.” Bao has not measured the water or temperature. Is that conclusion certain?'),
            options: [
              { text: q('Chưa chắc, vì có thể nước hoặc nhiệt độ mới là thứ kìm lại', 'Not yet, as water or temperature may be holding them back'), correct: true, feedback: q('Đúng. Kết quả chỉ cho biết ánh sáng không phải thứ thiếu nhất, chưa chỉ ra thứ nào thiếu.', 'Right. The result only says light is not the shortest factor; it does not say which one is.') },
              { text: q('Chắc rồi, vì thêm sáng không có ích thì chỉ còn thiếu CO₂', 'Yes, as when more light does not help, only CO₂ is left'), feedback: q('Ngoài ánh sáng và CO₂ còn những yếu tố nào nữa? Bảo đã kiểm tra hết chưa?', 'Besides light and CO₂, what other factors are there? Has Bao checked them all?') },
              { text: q('Chưa chắc, vì có thể ánh sáng vẫn là thứ rau thiếu nhất', 'Not yet, as light may still be what they lack most'), feedback: q('Nếu ánh sáng thiếu nhất thì tăng gấp đôi, rau phải lớn nhanh hơn.', 'If light were the shortest, doubling it should have made them grow faster.') }
            ],
            explain: q('Muốn tìm đúng, Bảo đổi từng yếu tố một và giữ nguyên các yếu tố khác, rồi so tốc độ lớn của rau.', 'To find out, change one factor at a time, keep the others the same, and compare the growth.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Người trồng rau, người nuôi cá, người làm vườn đều dùng hiểu biết về quang hợp mỗi ngày.', 'Vegetable growers, fish keepers and gardeners all use what they know about photosynthesis every day.'),
        figure: { svg: picTank, alt: q('Bể cá cảnh có ba cành rong ngoài nắng, 6 bọt khí nhỏ bám quanh rong và hai con cá.', 'A fish tank in the sun with three sprigs of pondweed, 6 small bubbles around them, and two fish.') },
        questions: [
          { id: 'a-fishtank', type: 'mcq', kind: 'connect',
            figure: { svg: picTankNight, alt: q('Bể cá có rong lúc ban đêm, đèn tắt, có dấu hỏi về oxygen trong nước.', 'A fish tank with pondweed at night, lamp off, with a question mark about oxygen in the water.') },
            prompt: q('Bể cá có rong, đêm tắt đèn. Sáng sớm cá nổi lên ngớp, đến trưa có nắng lại bơi bình thường. Vì sao?', 'A fish tank has pondweed and the lamp is off at night. At dawn the fish gasp at the surface; by sunny noon they swim normally. Why?'),
            options: [
              { text: q('Đêm không có sáng nên rong ngừng nhả oxygen', 'With no light at night, pondweed stops releasing oxygen'), correct: true, feedback: q('Đúng. Đêm, cá và rong đều hô hấp nên oxygen trong nước vơi dần.', 'Right. At night both fish and pondweed respire, so oxygen in the water runs down.') },
              { text: q('Đêm rong nhả quá nhiều oxygen làm cá bị ngạt', 'At night pondweed releases too much oxygen for the fish'), feedback: q('Rong chỉ nhả oxygen khi quang hợp, mà quang hợp cần ánh sáng.', 'Pondweed releases oxygen only in photosynthesis, which needs light.') },
              { text: q('Đêm rong lấy oxygen trong nước để tạo glucose', 'At night pondweed uses oxygen in the water to make glucose'), feedback: q('Để tạo glucose, rong cần nước, CO₂ và ánh sáng. Oxygen là sản phẩm, không phải nguyên liệu.', 'To make glucose, pondweed needs water, CO₂ and light. Oxygen is a product, not a raw material.') }
            ],
            explain: q('Trong thí nghiệm của bài, cành rong để trong tối không có bọt khí. Bể đông cá nên có máy sục khí ban đêm.', 'In the practical, pondweed in the dark gave no bubbles. A crowded tank needs an air pump at night.') },

          { id: 'a-shade', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử vườn dưa đủ nước: 8 giờ, 28 °C, tốc độ quang hợp 50; 12 giờ, nắng mạnh gấp ba, 41 °C, tốc độ 20. Làm gì để buổi trưa quang hợp tốt hơn?', 'Suppose a well-watered melon field: at 8 a.m., 28 °C, photosynthesis rate 50; at noon, sunlight three times as strong, 41 °C, rate 20. What would improve photosynthesis at noon?'),
            options: [
              { text: q('Căng lưới che bớt nắng cho luống dưa', 'Put up netting to shade the melon beds'), correct: true, feedback: q('Đúng. Bớt nắng gắt thì lá bớt nóng, quang hợp khá lên.', 'Right. Less harsh sun means cooler leaves and better photosynthesis.') },
              { text: q('Bật thêm đèn chiếu vào các luống dưa', 'Shine extra lamps onto the melon beds'), feedback: q('Buổi trưa đã thừa sáng. Lúc 8 giờ nắng yếu hơn mà tốc độ còn cao hơn.', 'Noon already has plenty of light. At 8 a.m. the sun was weaker, yet the rate was higher.') },
              { text: q('Phủ nylon kín để giữ hơi ấm cho dưa', 'Cover the beds in plastic to hold heat'), feedback: q('Lá đang quá nóng, phủ kín sẽ càng nóng thêm.', 'The leaves are already too hot; sealing them makes it worse.') },
              { text: q('Bón thêm phân quanh tất cả gốc dưa', 'Spread more fertiliser around the roots'), feedback: q('Phân cho muối khoáng, không làm lá bớt nóng.', 'Fertiliser gives minerals; it does not cool the leaves.') }
            ],
            explain: q('Nắng quá gắt làm lá nóng nên quang hợp giảm. Che bớt nắng giúp lá về mức nhiệt thuận lợi.', 'Very harsh sun overheats leaves and slows photosynthesis. Shade brings them back to a better temperature.') },

          { id: 'a-density', type: 'mcq', kind: 'real-world',
            prompt: q('Vì sao không nên gieo rau quá dày?', 'Why should vegetables not be sown too close together?'),
            options: [
              { text: q('Lá che khuất nhau nên lá dưới thiếu sáng', 'Leaves shade each other so lower ones lack light'), correct: true, feedback: q('Cây mọc dày, lá chồng lên nhau. Lá ở dưới bị che nên quang hợp kém, cây yếu.', 'Crowded plants overlap; the lower leaves are shaded, photosynthesise poorly, and the plants grow weak.') },
              { text: q('Rễ gần nhau sẽ ăn hết đất trồng của nhau', 'Close roots quickly eat up each other\'s soil'), feedback: q('Cây không ăn đất. Gieo dày làm cây tranh nhau ánh sáng, nước và muối khoáng.', 'Plants do not eat soil. Crowding makes them compete for light, water and minerals.') },
              { text: q('Lá nhả nhiều oxygen làm cây cạnh bên chết', 'Extra oxygen from leaves kills nearby plants'), feedback: q('Oxygen do lá nhả ra không làm hại cây bên cạnh. Vấn đề là thiếu ánh sáng.', 'The oxygen leaves give off does not harm neighbours. The problem is too little light.') }
            ],
            explain: q('Trồng đúng mật độ giúp mọi lá đều nhận đủ ánh sáng để quang hợp.', 'Planting at the right spacing lets every leaf get enough light.') },

          { id: 'a-indoor', type: 'mcq', kind: 'real-world',
            prompt: q('Nhiều cây trồng trong phòng khách vẫn sống khoẻ dù không có nắng chiếu trực tiếp. Vì sao?', 'Many living-room plants stay healthy without direct sunlight. Why?'),
            options: [
              { text: q('Cây hút đủ chất hữu cơ từ chậu đất', 'They absorb enough food from the potting soil'), feedback: q('Đất chỉ cho nước và muối khoáng. Không có chút ánh sáng nào thì cây vẫn chết đói.', 'Soil only gives water and minerals. With no light at all, the plant would starve.') },
              { text: q('Chúng là cây ưa bóng, cần ít ánh sáng', 'They are shade plants that need little light'), correct: true, feedback: q('Cây ưa bóng quang hợp được với ánh sáng yếu từ cửa sổ hay bóng đèn.', 'Shade plants can photosynthesise with the weak light from a window or a lamp.') },
              { text: q('Cây trong nhà không cần quang hợp nữa', 'Indoor plants do not need to photosynthesise'), feedback: q('Cây xanh nào cũng phải quang hợp để tạo chất hữu cơ, kể cả cây trong nhà.', 'Every green plant must photosynthesise to make food, indoors too.') }
            ],
            explain: q('Mỗi loài cây cần lượng ánh sáng khác nhau, cây ưa sáng cần nắng mạnh còn cây ưa bóng sống được nơi ít ánh sáng.', 'Each kind of plant needs a different amount of light: sun plants need strong sun, shade plants manage with little light.') },
          {
            id: "a-own",
            type: "open",
            kind: "real-world",
            prompt: {
              vi: "Chậu húng quế để góc tối ba tuần, lá nhạt màu, rũ xuống dù đất vẫn ẩm. An định bón thêm phân. Cách đó có ổn không, vì sao? Nên chăm lại cây thế nào?",
              en: "After three weeks in a dark corner, a potted basil has pale, drooping leaves, though the soil is moist. An plans to add fertiliser. Is that wise, and why? How should An care for it?"
            },
            points: [
              {
                vi: "Thiếu ánh sáng nên lá không quang hợp đủ, cây dùng cạn tinh bột dự trữ",
                en: "Without enough light the leaves cannot photosynthesise enough and use up stored starch"
              },
              {
                vi: "Phân bón chỉ thêm muối khoáng, không thay thế được ánh sáng và chất hữu cơ",
                en: "Fertiliser only adds minerals and cannot replace light or organic matter"
              },
              {
                vi: "Đưa chậu ra chỗ sáng dần rồi ra nắng nhẹ, giữ đất ẩm vừa phải",
                en: "Move the pot to brighter light gradually, then gentle sun, keeping soil moderately moist"
              }
            ],
            model: {
              vi: "Húng quế là cây ưa sáng nên trong góc tối không đủ sáng để quang hợp, dùng cạn tinh bột dự trữ nên lá nhạt và rũ. Phân bón chỉ thêm muối khoáng chứ không tạo chất hữu cơ. An nên đưa chậu ra cửa sổ sáng rồi ra nắng nhẹ, tưới ẩm vừa phải.",
              en: "Basil is a sun-loving plant, so in a dark corner it barely photosynthesises and uses up its stored starch, leaving pale drooping leaves. Adding fertiliser only supplies minerals, not organic food. An should move the pot near a bright window for a few days, then into gentle sun, with moderate watering."
            },
            explain: {
              vi: "Thiếu ánh sáng làm cạn nguồn chất hữu cơ dự trữ; phân bón không thay được quang hợp nên cần đưa cây trở lại nơi đủ sáng.",
              en: "Lack of light drains stored organic matter; fertiliser cannot replace photosynthesis, so the plant must return to adequate light."
            }
          }
        ],
        mission: q('Xin bố mẹ một cành rong ở bể cá (hoặc ở cửa hàng cá cảnh), thả vào cốc nước trong. Để cốc chỗ có nắng khoảng 30 phút, nhìn kĩ mặt lá rong xem có bọt khí nhỏ không. Rồi đem cốc vào góc tối và so sánh số bọt. Không cần đun hay dùng hoá chất gì.',
          'Ask a parent for a sprig of pondweed from a fish tank (or a fish shop) and put it in a glass of clear water. Leave it in the sun for about 30 minutes and look closely for tiny bubbles on the leaves. Then move it to a dark corner and compare the bubbles. No heating or chemicals needed.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'equation', front: q('Viết phương trình chữ của quang hợp. Điều kiện ghi ở đâu?', 'Write the word equation for photosynthesis. Where do the conditions go?'),
            back: q('Nước + Carbon dioxide → Glucose + Oxygen. Ánh sáng và diệp lục ghi trên, dưới mũi tên.', 'Water + Carbon dioxide → Glucose + Oxygen. Light and chlorophyll go above and below the arrow.'),
            figure: { svg: picEquation, alt: q('Phương trình chữ của quang hợp.', 'The word equation for photosynthesis.') } },
          { id: 'soil-myth', front: q('Vì sao nói “cây lấy thức ăn từ đất” là sai?', 'Why is “plants get their food from the soil” wrong?'),
            back: q('Rễ chỉ hút nước và muối khoáng. Chất hữu cơ của cây do lá tạo ra bằng quang hợp.', 'Roots only take up water and minerals. A plant\'s organic matter is made by its leaves through photosynthesis.') },
          { id: 'energy', front: q('Trong quang hợp, năng lượng chuyển từ dạng nào sang dạng nào?', 'In photosynthesis, energy changes from which form to which?'),
            back: q('Từ quang năng của ánh sáng sang hoá năng tích trong chất hữu cơ như glucose, tinh bột.', 'From light energy to chemical energy stored in food such as glucose and starch.') },
          { id: 'leaf-parts', front: q('Phiến lá, lục lạp, khí khổng giúp lá quang hợp như thế nào?', 'How do the blade, chloroplasts and stomata help a leaf photosynthesise?'),
            back: q('Phiến rộng, mỏng hứng nhiều ánh sáng; lục lạp có diệp lục hấp thụ ánh sáng; khí khổng cho CO₂ vào, O₂ ra.', 'The wide, thin blade catches light; chloroplasts hold chlorophyll that absorbs it; stomata let CO₂ in and O₂ out.') },
          { id: 'limiting', front: q('Đủ nắng, đủ nước, 30 °C mà quang hợp vẫn chậm. Vì sao có thể như vậy?', 'Plenty of sun, enough water, 30 °C, yet photosynthesis is slow. How can that be?'),
            back: q('Có thể khí carbon dioxide đang thiếu. Yếu tố thiếu nhất quyết định tốc độ quang hợp.', 'Carbon dioxide may be short. The factor in shortest supply sets the rate.'),
            figure: { svg: picLimit, alt: q('Bốn cột yếu tố, cột khí carbon dioxide thấp nhất.', 'Four factor bars; the carbon dioxide bar is lowest.') } },
          { id: 'light-myth', front: q('Ánh sáng càng mạnh thì quang hợp có càng tăng mãi không?', 'Does photosynthesis keep rising as light gets stronger?'),
            back: q('Không. Tới một mức thì không tăng nữa; nắng quá gắt còn làm lá nóng, quang hợp giảm.', 'No. It stops rising at some point; very harsh sun even overheats the leaf and lowers it.') },
          { id: 'iodine-dark', front: q('Vì sao phải để chậu cây trong tối 2 ngày trước khi làm thí nghiệm tinh bột?', 'Why keep the plant in the dark for 2 days before the starch test?'),
            back: q('Để lá dùng hết tinh bột cũ. Nhờ vậy, tinh bột thấy được sau đó chắc chắn là mới tạo ra khi có ánh sáng.', 'So the leaf uses up its old starch. Then any starch found must have been made in the light.') },
          { id: 'to-respiration', front: q('Cây có bao giờ thải khí carbon dioxide không? Bài học tiếp theo là bài nào?', 'Do plants ever give out carbon dioxide? Which lesson comes next?'),
            back: q('Có. Cây hô hấp suốt ngày đêm và thải khí carbon dioxide; con học ở bài Hô hấp tế bào.', 'Yes. Plants respire day and night and give out carbon dioxide; you learn this in Cellular respiration.') },
          { id: 'shade-plants', front: q('Cho ví dụ cây ưa sáng và cây ưa bóng.', 'Give examples of sun-loving and shade-loving plants.'),
            back: q('Ưa sáng: phi lao, thông, ngô, dừa. Ưa bóng: lá lốt, trầu không.', 'Sun-loving: casuarina, pine, maize, coconut. Shade-loving: wild betel, betel.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("b7-photosynthesis", {
 "figures": {
  "p-soil-error": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"352\" cy=\"42\" r=\"15\" fill=\"#fde047\" stroke=\"#eab308\" stroke-width=\"2\"/><line x1=\"371\" y1=\"42\" x2=\"378\" y2=\"42\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"365.4\" y1=\"55.4\" x2=\"370.4\" y2=\"60.4\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"352\" y1=\"61\" x2=\"352\" y2=\"68\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"338.6\" y1=\"55.4\" x2=\"333.6\" y2=\"60.4\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"333\" y1=\"42\" x2=\"326\" y2=\"42\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"338.6\" y1=\"28.6\" x2=\"333.6\" y2=\"23.6\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"352\" y1=\"23\" x2=\"352\" y2=\"16\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"365.4\" y1=\"28.6\" x2=\"370.4\" y2=\"23.6\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><rect x=\"96\" y=\"30\" width=\"190\" height=\"160\" rx=\"6\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"3\"/><path d=\"M108,64 L132,42\" stroke=\"#ffffff\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"80\" y=\"190\" width=\"222\" height=\"12\" rx=\"3\" fill=\"#92400e\"/><path d=\"M166,150 V86\" stroke=\"#15803d\" stroke-width=\"5\" stroke-linecap=\"round\"/><ellipse cx=\"146\" cy=\"118\" rx=\"20\" ry=\"10\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.8\"/><ellipse cx=\"186\" cy=\"104\" rx=\"20\" ry=\"10\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.8\"/><path d=\"M138,148 H194 L186,188 H146 Z\" fill=\"#c2703d\" stroke=\"#92400e\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M220,174 H270 L264,188 H226 Z\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M226,174 Q245,158 264,174 Z\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2\"/><text x=\"244\" y=\"92\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"700\" fill=\"#dc2626\">?</text></svg>",
   "alt": {
    "vi": "Chậu cây trong tủ kính kín đặt ngoài nắng, cạnh chậu có đĩa chất hút khí và một dấu hỏi.",
    "en": "A potted plant in a sealed glass case in the sun, with a dish of gas-absorbing substance beside it and a question mark."
   }
  },
  "p-lamp": {
   "svg": "<svg viewBox=\"0 0 400 226\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"226\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"30\" y=\"158\" width=\"44\" height=\"10\" rx=\"3\" fill=\"#475569\"/><line x1=\"52\" y1=\"158\" x2=\"52\" y2=\"98\" stroke=\"#475569\" stroke-width=\"4\"/><polygon points=\"52,90 86,78 86,114 52,102\" fill=\"#fde047\" stroke=\"#ca8a04\" stroke-width=\"2\"/><line x1=\"94\" y1=\"68\" x2=\"34\" y2=\"68\" stroke=\"#dc2626\" stroke-width=\"3\"/><polygon points=\"26,68 36,73 36,63\" fill=\"#dc2626\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"108\" y=\"30\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#dc2626\">Kéo đèn ra xa</text><text class=\"en\" x=\"108\" y=\"54\" text-anchor=\"middle\" font-size=\"18\" fill=\"#dc2626\">Move lamp away</text></g><rect x=\"236\" y=\"52\" width=\"126\" height=\"114\" rx=\"8\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><path d=\"M298,160 L298,98 M298,136 L282,122 M298,122 L316,108\" stroke=\"#15803d\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><circle cx=\"292\" cy=\"84\" r=\"4\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><circle cx=\"308\" cy=\"72\" r=\"5\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"298\" y=\"192\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#0369a1\">Bọt khí: ?</text><text class=\"en\" x=\"298\" y=\"216\" text-anchor=\"middle\" font-size=\"18\" fill=\"#0369a1\">Bubbles: ?</text></g></svg>",
   "alt": {
    "vi": "Cốc nước có cành rong nổi bọt khí, bên trái là đèn bàn có mũi tên kéo ra xa dần.",
    "en": "Beaker with bubbling aquatic plant and a desk lamp on the left with an arrow pulling it farther away."
   }
  }
 },
 "cards": {
  "soil-myth": {
   "svg": "<svg viewBox=\"0 0 400 232\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"232\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"120\" y=\"132\" width=\"160\" height=\"32\" rx=\"6\" fill=\"#d97706\" fill-opacity=\"0.3\" stroke=\"#92400e\" stroke-width=\"2\"/><path d=\"M200,132 L200,66\" stroke=\"#15803d\" stroke-width=\"5\"/><ellipse cx=\"176\" cy=\"90\" rx=\"22\" ry=\"10\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.8\"/><ellipse cx=\"224\" cy=\"80\" rx=\"22\" ry=\"10\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.8\"/><path d=\"M200,132 L184,152 M200,132 L200,156 M200,132 L216,152\" stroke=\"#78350f\" stroke-width=\"2.2\"/><line x1=\"114\" y1=\"72\" x2=\"152\" y2=\"82\" stroke=\"#2563eb\" stroke-width=\"3\"/><polygon points=\"158,84 148,85 151,77\" fill=\"#2563eb\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"64\" y=\"54\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#1e40af\">CO₂ khí</text><text class=\"en\" x=\"64\" y=\"78\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Air CO₂</text></g><line x1=\"300\" y1=\"148\" x2=\"228\" y2=\"148\" stroke=\"#0284c7\" stroke-width=\"3\"/><polygon points=\"220,148 229,152 229,144\" fill=\"#0284c7\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"346\" y=\"140\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#0369a1\">Nước</text><text class=\"en\" x=\"346\" y=\"164\" text-anchor=\"middle\" font-size=\"18\" fill=\"#0369a1\">Water</text></g><circle cx=\"40\" cy=\"198\" r=\"12\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><line x1=\"32\" y1=\"190\" x2=\"48\" y2=\"206\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"222\" y=\"196\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#991b1b\">Không ăn đất để lớn</text><text class=\"en\" x=\"222\" y=\"220\" text-anchor=\"middle\" font-size=\"18\" fill=\"#991b1b\">Does not eat soil</text></g></svg>",
   "alt": {
    "vi": "Cây lớn chủ yếu nhờ CO2 không khí và nước, gạch chéo ý nghĩ ăn đất để lớn.",
    "en": "Plant growing mainly from air CO2 and water, with eating soil crossed out."
   }
  },
  "leaf-parts": {
   "svg": "<svg viewBox=\"0 0 400 232\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"232\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M110,118 C140,42 260,42 292,110 C252,166 144,166 110,118 Z\" fill=\"#4ade80\" stroke=\"#15803d\" stroke-width=\"2.5\"/><line x1=\"110\" y1=\"118\" x2=\"286\" y2=\"110\" stroke=\"#166534\" stroke-width=\"3\"/><line x1=\"154\" y1=\"116\" x2=\"180\" y2=\"82\" stroke=\"#166534\" stroke-width=\"2\"/><line x1=\"196\" y1=\"114\" x2=\"224\" y2=\"80\" stroke=\"#166534\" stroke-width=\"2\"/><line x1=\"164\" y1=\"116\" x2=\"190\" y2=\"146\" stroke=\"#166534\" stroke-width=\"2\"/><line x1=\"210\" y1=\"113\" x2=\"236\" y2=\"142\" stroke=\"#166534\" stroke-width=\"2\"/><ellipse cx=\"242\" cy=\"96\" rx=\"7\" ry=\"4\" fill=\"#15803d\"/><ellipse cx=\"256\" cy=\"102\" rx=\"7\" ry=\"4\" fill=\"#15803d\"/><ellipse cx=\"182\" cy=\"154\" rx=\"8\" ry=\"4\" fill=\"#fef08a\" stroke=\"#166534\" stroke-width=\"1.5\"/><ellipse cx=\"204\" cy=\"154\" rx=\"8\" ry=\"4\" fill=\"#fef08a\" stroke=\"#166534\" stroke-width=\"1.5\"/><line x1=\"106\" y1=\"48\" x2=\"146\" y2=\"74\" stroke=\"#334155\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"58\" y=\"30\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#1e293b\">Phiến lá</text><text class=\"en\" x=\"58\" y=\"54\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Blade</text></g><line x1=\"300\" y1=\"48\" x2=\"222\" y2=\"84\" stroke=\"#334155\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"342\" y=\"30\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#1e293b\">Gân lá</text><text class=\"en\" x=\"342\" y=\"54\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Veins</text></g><line x1=\"306\" y1=\"176\" x2=\"256\" y2=\"102\" stroke=\"#334155\" stroke-width=\"1.8\"/><circle cx=\"256\" cy=\"102\" r=\"2.5\" fill=\"#334155\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"334\" y=\"194\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#15803d\">Lục lạp</text><text class=\"en\" x=\"334\" y=\"218\" text-anchor=\"middle\" font-size=\"18\" fill=\"#15803d\">Chloroplast</text></g><line x1=\"114\" y1=\"184\" x2=\"178\" y2=\"156\" stroke=\"#334155\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"72\" y=\"194\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#1e40af\">Khí khổng</text><text class=\"en\" x=\"72\" y=\"218\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Stomata</text></g></svg>",
   "alt": {
    "vi": "Lát cắt lá cây chỉ phiến lá, gân lá dẫn nước, khí khổng lấy CO2 và lục lạp xanh.",
    "en": "Leaf cross-section labelling blade, veins, stomata for CO2, and green chloroplasts."
   }
  }
 },
 "games": [
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-ps-garden-sort",
    "type": "classify",
    "kind": "connect",
    "prompt": {
     "vi": "Xếp mỗi biện pháp trồng trọt vào đúng yếu tố quang hợp mà người nông dân đang điều chỉnh.",
     "en": "Sort each farming practice under the photosynthesis factor that farmers are adjusting."
    },
    "explain": {
     "vi": "Quang hợp phụ thuộc mạnh vào ánh sáng, nước, nhiệt độ và CO₂; mọi biện pháp trồng trọt đều nhằm giữ các yếu tố này ở mức thuận lợi nhất.",
     "en": "Photosynthesis depends on light, water, temperature, and CO₂; farming practices aim to keep each factor in its best range."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Ánh sáng",
       "en": "Light"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Nước",
       "en": "Water"
      }
     },
     {
      "id": "b3",
      "label": {
       "vi": "Nhiệt độ",
       "en": "Temperature"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Tỉa bớt cành rậm",
       "en": "Thin out crowded branches"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"168\" cy=\"28\" r=\"11\" fill=\"#fde047\" stroke=\"#eab308\" stroke-width=\"2\"/><line x1=\"183\" y1=\"28\" x2=\"190\" y2=\"28\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"178.6\" y1=\"38.6\" x2=\"183.6\" y2=\"43.6\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"168\" y1=\"43\" x2=\"168\" y2=\"50\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"157.4\" y1=\"38.6\" x2=\"152.4\" y2=\"43.6\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"153\" y1=\"28\" x2=\"146\" y2=\"28\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"157.4\" y1=\"17.4\" x2=\"152.4\" y2=\"12.4\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"168\" y1=\"13\" x2=\"168\" y2=\"6\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"178.6\" y1=\"17.4\" x2=\"183.6\" y2=\"12.4\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><rect x=\"16\" y=\"120\" width=\"168\" height=\"8\" rx=\"4\" fill=\"#a16207\"/><path d=\"M84,120 V58 M84,92 L52,66 M84,84 L118,58 M84,70 L82,34\" stroke=\"#92400e\" stroke-width=\"7\" stroke-linecap=\"round\" fill=\"none\"/><circle cx=\"46\" cy=\"58\" r=\"17\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\"/><circle cx=\"84\" cy=\"30\" r=\"17\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\"/><circle cx=\"124\" cy=\"52\" r=\"17\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\"/><path d=\"M84,102 L100,96\" stroke=\"#92400e\" stroke-width=\"7\"/><path d=\"M104,86 L112,106\" stroke=\"#dc2626\" stroke-width=\"3\" stroke-dasharray=\"5 4\"/><path d=\"M124,114 L156,108\" stroke=\"#92400e\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"164\" cy=\"105\" r=\"13\" fill=\"#86efac\" stroke=\"#15803d\" stroke-width=\"2\"/></svg>",
      "alt": {
       "vi": "Cây có tán thưa dưới nắng, một cành vừa cắt nằm dưới gốc.",
       "en": "A tree with an open crown in the sun, a freshly cut branch lying at its base."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Tán thưa hơn thì lá bên dưới nhận thêm ánh sáng.",
       "en": "A thinner crown lets light reach the lower leaves."
      }
     },
     {
      "text": {
       "vi": "Tưới ẩm luống rau sáng sớm",
       "en": "Water vegetable beds early morning"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"30\" y=\"34\" width=\"44\" height=\"34\" rx=\"6\" fill=\"#3b82f6\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><line x1=\"74\" y1=\"48\" x2=\"112\" y2=\"38\" stroke=\"#1d4ed8\" stroke-width=\"5\"/><line x1=\"116\" y1=\"46\" x2=\"128\" y2=\"82\" stroke=\"#38bdf8\" stroke-width=\"2.5\" stroke-dasharray=\"4 4\"/><line x1=\"124\" y1=\"42\" x2=\"146\" y2=\"82\" stroke=\"#38bdf8\" stroke-width=\"2.5\" stroke-dasharray=\"4 4\"/><circle cx=\"122\" cy=\"102\" r=\"14\" fill=\"#22c55e\"/><circle cx=\"152\" cy=\"102\" r=\"14\" fill=\"#22c55e\"/></svg>",
      "alt": {
       "vi": "Bình tưới phun nước đều lên luống rau xanh.",
       "en": "Watering can spraying water evenly onto green vegetables."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Tưới nước cung cấp nguyên liệu cho quang hợp và giúp khí khổng mở ra đón CO₂.",
       "en": "Watering supplies raw material for photosynthesis and helps stomata stay open."
      }
     },
     {
      "text": {
       "vi": "Quây nylon chắn gió rét",
       "en": "Put up plastic against cold wind"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"116\" width=\"176\" height=\"10\" rx=\"4\" fill=\"#a16207\"/><path d=\"M14,46 H44 q12,0 12,-10 q0,-9 -10,-8 M14,66 H52 M14,86 H46 q10,0 10,9 q0,8 -9,7\" stroke=\"#64748b\" stroke-width=\"3.5\" fill=\"none\" stroke-linecap=\"round\"/><rect x=\"74\" y=\"34\" width=\"12\" height=\"82\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/><path d=\"M80,34 H176 M176,34 V116\" stroke=\"#0284c7\" stroke-width=\"3\" fill=\"none\"/><rect x=\"86\" y=\"35\" width=\"89\" height=\"81\" fill=\"#bae6fd\" fill-opacity=\"0.45\"/><path d=\"M106,116 V92\" stroke=\"#15803d\" stroke-width=\"4\"/><ellipse cx=\"99\" cy=\"96\" rx=\"8\" ry=\"5\" fill=\"#22c55e\"/><ellipse cx=\"113\" cy=\"89\" rx=\"8\" ry=\"5\" fill=\"#22c55e\"/><path d=\"M132,116 V92\" stroke=\"#15803d\" stroke-width=\"4\"/><ellipse cx=\"125\" cy=\"96\" rx=\"8\" ry=\"5\" fill=\"#22c55e\"/><ellipse cx=\"139\" cy=\"89\" rx=\"8\" ry=\"5\" fill=\"#22c55e\"/><path d=\"M158,116 V92\" stroke=\"#15803d\" stroke-width=\"4\"/><ellipse cx=\"151\" cy=\"96\" rx=\"8\" ry=\"5\" fill=\"#22c55e\"/><ellipse cx=\"165\" cy=\"89\" rx=\"8\" ry=\"5\" fill=\"#22c55e\"/></svg>",
      "alt": {
       "vi": "Luống cây đứng sau tấm nylon, gió thổi từ bên trái bị chặn lại.",
       "en": "A row of plants behind a plastic sheet that stops the wind from the left."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Chắn gió rét giúp cây khỏi bị lạnh quá.",
       "en": "Blocking cold wind keeps plants from getting too cold."
      }
     },
     {
      "text": {
       "vi": "Quay chậu ra phía cửa sổ",
       "en": "Turn the pot towards the window"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"112\" y=\"16\" width=\"72\" height=\"80\" rx=\"4\" fill=\"#e0f2fe\" stroke=\"#92400e\" stroke-width=\"5\"/><circle cx=\"148\" cy=\"46\" r=\"10\" fill=\"#fde047\" stroke=\"#eab308\" stroke-width=\"2\"/><line x1=\"162\" y1=\"46\" x2=\"169\" y2=\"46\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"157.9\" y1=\"55.9\" x2=\"162.8\" y2=\"60.8\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"148\" y1=\"60\" x2=\"148\" y2=\"67\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"138.1\" y1=\"55.9\" x2=\"133.2\" y2=\"60.8\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"134\" y1=\"46\" x2=\"127\" y2=\"46\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"138.1\" y1=\"36.1\" x2=\"133.2\" y2=\"31.2\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"148\" y1=\"32\" x2=\"148\" y2=\"25\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"157.9\" y1=\"36.1\" x2=\"162.8\" y2=\"31.2\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M112,72 H184\" stroke=\"#92400e\" stroke-width=\"3\"/><rect x=\"14\" y=\"120\" width=\"172\" height=\"8\" rx=\"3\" fill=\"#a16207\"/><path d=\"M58,94 V54\" stroke=\"#15803d\" stroke-width=\"4\" stroke-linecap=\"round\"/><ellipse cx=\"45\" cy=\"74\" rx=\"13\" ry=\"7\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><ellipse cx=\"71\" cy=\"64\" rx=\"13\" ry=\"7\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><path d=\"M39,92 H77 L72,120 H44 Z\" fill=\"#c2703d\" stroke=\"#92400e\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M30,38 Q58,18 86,38\" stroke=\"#ea580c\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M74,36 L87,39 L86,25\" stroke=\"#ea580c\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>",
      "alt": {
       "vi": "Chậu cây cạnh cửa sổ, mũi tên cong chỉ chiều xoay về phía cửa.",
       "en": "A potted plant near a window, a curved arrow showing it turning towards the window."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Gần cửa sổ, lá nhận được nhiều ánh sáng hơn.",
       "en": "Near a window, leaves get more light."
      }
     },
     {
      "text": {
       "vi": "Vun đất kín rễ mùa khô",
       "en": "Mound soil over the roots in the dry season"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"100\" y1=\"98\" x2=\"100\" y2=\"38\" stroke=\"#15803d\" stroke-width=\"4\"/><ellipse cx=\"82\" cy=\"56\" rx=\"14\" ry=\"7\" fill=\"#22c55e\"/><ellipse cx=\"118\" cy=\"50\" rx=\"14\" ry=\"7\" fill=\"#22c55e\"/><path d=\"M36,118 Q100,74 164,118 Z\" fill=\"#92400e\" stroke=\"#78350f\" stroke-width=\"2\"/><circle cx=\"76\" cy=\"106\" r=\"4\" fill=\"#b45309\"/><circle cx=\"122\" cy=\"104\" r=\"4\" fill=\"#b45309\"/></svg>",
      "alt": {
       "vi": "Gốc cây được vun đất kín quanh rễ.",
       "en": "A plant base with soil mounded over the roots."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Giữ ẩm đất giúp rễ hút đủ nước liên tục cho quá trình quang hợp ở lá.",
       "en": "Keeping soil moist lets roots supply water steadily for photosynthesis."
      }
     },
     {
      "text": {
       "vi": "Đưa chậu vào nhà đêm rét",
       "en": "Bring pots indoors on cold nights"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M30,19 A13,13 0 1 0 42,37 A11,11 0 0 1 30,19 Z\" fill=\"#facc15\" stroke=\"#ca8a04\" stroke-width=\"1.5\"/><circle cx=\"62\" cy=\"22\" r=\"2.5\" fill=\"#ca8a04\"/><circle cx=\"54\" cy=\"50\" r=\"2.5\" fill=\"#ca8a04\"/><path d=\"M92,58 L138,20 L184,58 Z\" fill=\"#fca5a5\" stroke=\"#b91c1c\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><rect x=\"98\" y=\"58\" width=\"80\" height=\"62\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2.5\"/><rect x=\"12\" y=\"120\" width=\"176\" height=\"8\" rx=\"3\" fill=\"#a16207\"/><g transform=\"translate(138,120) scale(0.8) translate(-138,-120)\"><path d=\"M138,94 V54\" stroke=\"#15803d\" stroke-width=\"4\" stroke-linecap=\"round\"/><ellipse cx=\"125\" cy=\"74\" rx=\"13\" ry=\"7\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><ellipse cx=\"151\" cy=\"64\" rx=\"13\" ry=\"7\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><path d=\"M119,92 H157 L152,120 H124 Z\" fill=\"#c2703d\" stroke=\"#92400e\" stroke-width=\"2\" stroke-linejoin=\"round\"/></g><path d=\"M36,98 H80 M68,87 L81,98 L68,109\" stroke=\"#ea580c\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>",
      "alt": {
       "vi": "Ban đêm có trăng, mũi tên chỉ từ ngoài sân vào ngôi nhà, trong nhà có chậu cây.",
       "en": "A moonlit night, an arrow pointing from the yard into a house with a potted plant inside."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Trong nhà ấm hơn nên cây không bị rét hại.",
       "en": "Indoors is warmer, so the cold does not harm the plant."
      }
     }
    ]
   }
  }
 ]
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("b7-photosynthesis", [
 {
  "q": "c-greenhouse",
  "img": "bright-greenhouse-lamps",
  "h": 225,
  "alt": {
   "vi": "Một nhà kính trồng rau xanh nhìn từ ngoài, dàn đèn treo cao đang sáng.",
   "en": "A greenhouse of green vegetables seen from outside, with lamps glowing overhead."
  }
 },
 {
  "q": "p-soil-error",
  "img": "potted-sapling-full-soil",
  "h": 225,
  "alt": {
   "vi": "Chậu cây non xanh tốt của Minh trước khi đặt vào tủ kính.",
   "en": "Minh’s healthy young potted plant before it goes into the glass case."
  }
 },
 {
  "q": "p-lamp",
  "img": "waterweed-lamp-experiment",
  "h": 225,
  "alt": {
   "vi": "Một cốc thuỷ tinh đựng nước có cành rong xanh đặt trên bàn gỗ, bên cạnh là chiếc đèn bàn đang bật sáng chiếu vào.",
   "en": "A clear glass beaker of water holding a green waterweed sprig on a wooden table illuminated by a white desk lamp."
  }
 },
 {
  "q": "a-indoor",
  "img": "indoor-pothos-living-room",
  "h": 225,
  "alt": {
   "vi": "Một chậu cây trầu bà xanh mướt đặt trên bàn gỗ trong phòng khách có ánh sáng dịu từ cửa sổ xa.",
   "en": "A healthy green pothos plant in a white ceramic pot on a wooden table inside a living room with soft indirect light."
  }
 },
 {
  "q": "a-own",
  "img": "weak-plant-dark-corner",
  "h": 225,
  "alt": {
   "vi": "Một chậu cây nhỏ có lá rũ nhạt màu và thân mảnh đặt trong góc phòng tối xa cửa sổ.",
   "en": "A small potted plant with drooping pale leaves sitting alone in a dimly lit room corner."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
