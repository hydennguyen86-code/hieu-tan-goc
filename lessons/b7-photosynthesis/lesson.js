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
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK, anchor: anchor }); }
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
    lab(90, 210, 'cây con', 'young tree', '#78350f', 18) + lab(290, 210, 'vài năm sau', 'a few years later', '#78350f', 18), 250);

  /* ---------- why: chain 1 (what goes in, what comes out) ---------- */
  var picExchange = card(
    soil(186, 64) + sun(40, 40, 18, 10, 10) +
    plant(200, 186, 1) +
    arrow(66, 54, 150, 92, '#eab308', 3, '6 5') +
    co2(52, 128, 8) + arrow(78, 128, 112, 128, BLUE, 4) + lab(52, 160, 'CO₂', 'CO₂', BLUE, 18) +
    drop(150, 216, 7) + arrow(162, 212, 188, 200, BLUE, 4) + lab(100, 212, 'nước', 'water', '#78350f', 18) +
    arrow(288, 92, 322, 72, ORANGE, 4) + o2(350, 62, 9) + lab(350, 96, 'O₂', 'O₂', ORANGE, 18) +
    lab(130, 28, 'lấy vào', 'taken in', BLUE, 18) + lab(360, 26, 'thải ra', 'given out', ORANGE, 18), 250);

  var picEnergy = card(
    sun(56, 74, 26, 12, 12) +
    arrow(100, 74, 136, 74, '#eab308', 5) +
    leaf(144, 74, 120, 34) +
    arrow(270, 74, 300, 74, ORANGE, 5) +
    glucose(330, 62, 18) + glucose(354, 86, 14) +
    lab(56, 146, 'quang năng', 'light energy', '#a16207', 18) + lab(204, 146, 'lá', 'leaf', GREEN, 18) + lab(340, 146, 'hoá năng', 'chemical energy', ORANGE, 18) +
    lab(200, 200, 'năng lượng đổi dạng', 'energy changes form', INK, 18), 230);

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
      lab(334, 162, 'khí khổng', 'stoma', MUTED, 18), 250);
  })();

  var picOutputs = card(
    leaf(40, 92, 250, 52) +
    glucose(130, 92, 13) + glucose(180, 92, 13) + glucose(230, 92, 11) +
    arrow(150, 140, 150, 172, ORANGE, 5) + D.starch(100, 196, 5, 11) +
    lab(300, 196, 'tinh bột', 'starch', ORANGE, 18) + lab(66, 160, 'glucose', 'glucose', ORANGE, 18) +
    arrow(272, 62, 316, 40, BLUE, 4) + o2(346, 34, 10) + lab(350, 70, 'O₂', 'O₂', BLUE, 20), 230);

  var picEquation = card(
    lab(92, 22, 'nguyên liệu', 'raw materials', BLUE, 18) + lab(318, 22, 'sản phẩm', 'products', ORANGE, 18) +
    h2o(92, 58, 12) + lab(92, 100, 'Nước', 'Water', BLUE, 18) +
    lab(92, 154, '+', '+', INK, 24) +
    co2(92, 176, 9) + lab(92, 210, 'Carbon dioxide', 'Carbon dioxide', '#334155', 18) +
    arrow(172, 146, 244, 146, INK, 4) +
    lab(208, 118, 'ánh sáng', 'light', '#a16207', 18) + lab(208, 174, 'diệp lục', 'chlorophyll', GREEN, 18) +
    glucose(318, 60, 16) + lab(318, 102, 'Glucose', 'Glucose', ORANGE, 18) +
    lab(318, 154, '+', '+', INK, 24) +
    o2(318, 176, 10) + lab(318, 210, 'Oxygen', 'Oxygen', BLUE, 18), 226);

  var picWood = card(
    tree(80, 200, 1.6) +
    arrow(150, 110, 196, 110, MUTED, 4) +
    '<rect x="210" y="40" width="170" height="140" rx="14" fill="#fff" stroke="#cbd5e1" stroke-width="2.5"/>' +
    T(295, 120, '?', '?', { size: 64, weight: 800, fill: RED }) +
    lab(295, 210, 'gỗ, lá, quả', 'wood, leaves, fruit', INK, 18), 240);

  /* ---------- why: chain 2 (the leaf) ---------- */
  var picBlade = card(
    leaf(50, 120, 300, 70) + '<path d="M50,120 L18,150" stroke="' + GREEN + '" stroke-width="5" stroke-linecap="round"/>' +
    [100, 150, 200, 250, 300].map(function (x) { return arrow(x - 30, 10, x, n1(120 - D.leafW((x - 50) / 300, 70) - 6), '#eab308', 3, '6 5'); }).join('') +
    lab(200, 218, 'phiến lá rộng, mỏng', 'wide, thin leaf blade', GREEN, 18), 244);

  var picChloro = card(
    leaf(16, 112, 130, 36, { veins: false }) +
    '<circle cx="96" cy="108" r="13" fill="none" stroke="' + INK + '" stroke-width="3"/>' +
    '<path d="M104,98 L206,30 M104,118 L206,186" stroke="' + MUTED + '" stroke-width="2" stroke-dasharray="5 5"/>' +
    '<circle cx="280" cy="108" r="94" fill="#f0fdf4" stroke="' + INK + '" stroke-width="3"/>' +
    '<rect x="212" y="54" width="136" height="108" rx="16" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>' +
    [[236, 74, 0], [278, 70, 10], [322, 76, -10], [334, 112, 80], [322, 146, 10], [278, 148, -5], [234, 142, 15], [226, 108, 90]].map(function (p) { return chloro(p[0], p[1], 1, p[2]); }).join('') +
    '<circle cx="282" cy="110" r="16" fill="#c4b5fd" stroke="#6d28d9" stroke-width="2.5"/>' +
    lab(280, 226, 'lục lạp chứa diệp lục', 'chloroplasts with chlorophyll', GREEN, 18), 252);

  var picVeins = card(
    leaf(60, 104, 300, 66) + '<path d="M60,104 L44,160" stroke="' + GREEN + '" stroke-width="5" stroke-linecap="round"/>' +
    arrow(34, 92, 250, 92, BLUE, 5) + arrow(250, 116, 34, 116, ORANGE, 5) +
    lab(110, 200, 'nước đi vào', 'water comes in', BLUE, 18) + lab(296, 200, 'chất hữu cơ đi ra', 'food goes out', ORANGE, 18), 230);

  var picStoma = card(
    '<rect x="100" y="20" width="200" height="176" rx="20" fill="#f0fdf4" stroke="#86efac" stroke-width="2.5"/>' +
    stoma(200, 108, 2.2, 'open') +
    co2(52, 62, 9) + arrow(80, 72, 192, 102, '#334155', 4) + lab(52, 100, 'CO₂ vào', 'CO₂ in', '#334155', 18) +
    arrow(208, 116, 318, 150, BLUE, 4) + o2(348, 158, 10) + lab(348, 194, 'O₂ ra', 'O₂ out', BLUE, 18) +
    lab(200, 222, 'khí khổng', 'stoma', GREEN, 18), 246);

  /* ---------- why: chain 3 (factors) ---------- */
  var G = { x0: 50, y0: 170, w: 320, h: 112 };
  var lightFn = function (t) { return (1 - Math.exp(-5 * t)) / (1 - Math.exp(-4)); };
  var picLight = card(
    axes(G.x0, G.y0, G.w, G.h) +
    curve(G.x0, G.y0, G.w, G.h, function (t) { return Math.min(1, lightFn(t)); }, 0, 0.8) +
    curve(G.x0, G.y0, G.w, G.h, function (t) { return 1 - 1.6 * (t - 0.8) * (t - 0.8) / 0.04 * 0.1; }, 0.8, 1, RED, '7 6') +
    lab(58, 24, 'quang hợp', 'photosynthesis', GREEN, 18, 'start') +
    lab(232, 98, 'không tăng nữa', 'stops rising', GREEN, 18) + lab(348, 112, 'quá gắt', 'too strong', RED, 18) +
    lab(210, 196, 'ánh sáng mạnh dần', 'light gets stronger', INK, 18), 226);

  var picWater = card(
    '<line x1="200" y1="14" x2="200" y2="226" stroke="#cbd5e1" stroke-width="2.5" stroke-dasharray="6 6"/>' +
    lab(100, 28, 'đủ nước', 'enough water', BLUE, 18) + lab(300, 28, 'thiếu nước', 'short of water', ORANGE, 18) +
    drop(76, 70, 6) + drop(100, 70, 6) + drop(124, 70, 6) +
    stoma(100, 122, 1.15, 'open') + stoma(300, 122, 1.15, 'closed') +
    co2(100, 206, 8) + arrow(100, 192, 100, 158, '#334155', 4) +
    co2(300, 206, 8) + arrow(300, 194, 300, 180, '#334155', 4, '4 4') + D.cross(300, 166, 1) +
    lab(160, 122, 'mở', 'open', GREEN, 18) + lab(360, 122, 'đóng', 'closed', RED, 18), 236);

  var co2Fn = function (t) { return t < 0.1 ? 0 : (1 - Math.exp(-5 * (t - 0.1))) / (1 - Math.exp(-5 * 0.72)); };
  var picCO2 = card(
    '<rect x="' + n1(G.x0 + G.w * 0.82) + '" y="' + (G.y0 - G.h - 6) + '" width="' + n1(G.w * 0.18 + 8) + '" height="' + (G.h + 6) + '" fill="#fee2e2"/>' +
    axes(G.x0, G.y0, G.w, G.h) +
    curve(G.x0, G.y0, G.w, G.h, co2Fn, 0, 0.82) +
    curve(G.x0, G.y0, G.w, G.h, function (t) { return co2Fn(0.82) * (1 - (t - 0.82) / 0.18); }, 0.82, 1, RED, '7 6') +
    lab(58, 24, 'quang hợp', 'photosynthesis', GREEN, 18, 'start') +
    '<line x1="80" y1="104" x2="68" y2="162" stroke="' + MUTED + '" stroke-width="2"/>' +
    lab(86, 82, 'quá ít', 'too little', MUTED, 18) + lab(342, 34, 'ngộ độc', 'poisoned', RED, 18) +
    lab(210, 196, 'khí carbon dioxide tăng dần', 'more carbon dioxide', INK, 18), 226);

  var picTemp = (function () {
    var x = function (c) { return n1(G.x0 + G.w * c / 50); }, s = '';
    s += '<rect x="' + x(25) + '" y="' + (G.y0 - G.h - 6) + '" width="' + n1(x(35) - x(25)) + '" height="' + (G.h + 6) + '" fill="#dcfce7"/>';
    s += axes(G.x0, G.y0, G.w, G.h) + '<path class="curve" d="M' + [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50].map(function (c) { return n1(G.x0 + G.w * c / 50) + ',' + n1(G.y0 - G.h * M.tempFactor(c)); }).join(' L') + '" fill="none" stroke="' + GREEN + '" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>';
    [10, 25, 35, 40].forEach(function (c) {
      s += '<line x1="' + x(c) + '" y1="' + G.y0 + '" x2="' + x(c) + '" y2="' + (G.y0 + 7) + '" stroke="' + INK + '" stroke-width="2.5"/>' + T(x(c), G.y0 + 26, String(c), String(c), { size: 18, weight: 800, fill: INK });
    });
    s += T(388, G.y0 + 26, '°C', '°C', { size: 18, weight: 800, fill: INK, anchor: 'end' });
    s += lab(58, 24, 'quang hợp', 'photosynthesis', GREEN, 18, 'start') + lab(n1((+x(25) + +x(35)) / 2), 24, 'thuận lợi nhất', 'best range', GREEN, 18);
    s += lab(86, 120, 'quá lạnh', 'too cold', '#2563eb', 18) + lab(392, 96, 'quá nóng', 'too hot', RED, 18, 'end');
    return card(s, 206);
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
    s += lab(344, 210, 'tốc độ', 'rate', GREEN, 18);
    s += lab(192, 22, 'thiếu nhất', 'shortest', RED, 18);
    return card(s, 240);
  })();

  /* ---------- why: chain 4 (evidence from the practical) ---------- */
  var IL = { x0: 30, y0: 100, len: 340, half: 74, ta: D.IL.ta, tb: D.IL.tb };
  var picIodine = card(
    leaf(IL.x0, IL.y0, IL.len, IL.half, { fill: C.starch, stroke: '#78350f', veins: false, cls: 'leaf starch-blue' }) +
    D.band(IL.x0, IL.y0, IL.len, IL.half, IL.ta, IL.tb, C.pale, 'starch-pale') +
    D.veins(IL.x0, IL.y0, IL.len, IL.half, '#a5b4fc') +
    '<line x1="' + n1(IL.x0 + IL.len * 0.25) + '" y1="150" x2="96" y2="192" stroke="' + MUTED + '" stroke-width="2"/>' +
    '<line x1="' + n1(IL.x0 + IL.len * 0.51) + '" y1="160" x2="290" y2="192" stroke="' + MUTED + '" stroke-width="2"/>' +
    lab(96, 212, 'được chiếu sáng', 'got light', C.starch, 18) + lab(290, 212, 'bị bịt giấy đen', 'under black paper', '#a16207', 18), 240);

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
    beaker(100, false) + beaker(296, true) + sun(372, 24, 11, 8, 6) +
    '<line x1="312" y1="50" x2="342" y2="56" stroke="' + MUTED + '" stroke-width="2"/>' + lab(368, 66, 'oxygen', 'oxygen', BLUE, 18) +
    lab(100, 222, 'cốc A: trong tối', 'glass A: dark', INK, 18) + lab(296, 222, 'cốc B: ngoài nắng', 'glass B: in the sun', INK, 18), 250);

  /* ---------- summary ---------- */
  var picLeafParts = card(
    leaf(20, 120, 230, 66) + '<path d="M20,120 L4,140" stroke="' + GREEN + '" stroke-width="5" stroke-linecap="round"/>' +
    '<circle cx="150" cy="92" r="10" fill="none" stroke="' + INK + '" stroke-width="2.5"/><circle cx="170" cy="146" r="10" fill="none" stroke="' + INK + '" stroke-width="2.5"/>' +
    '<path d="M160,88 L292,58 M180,148 L292,186" stroke="' + MUTED + '" stroke-width="2" stroke-dasharray="4 4"/>' +
    '<circle cx="330" cy="58" r="38" fill="#f0fdf4" stroke="' + INK + '" stroke-width="2.5"/>' + chloro(318, 46, 0.9, 10) + chloro(342, 70, 0.9, -20) + chloro(316, 74, 0.9, 30) +
    '<circle cx="330" cy="188" r="38" fill="#f0fdf4" stroke="' + INK + '" stroke-width="2.5"/>' + stoma(330, 188, 0.95, 'open') +
    lab(330, 116, 'lục lạp', 'chloroplasts', GREEN, 18) + lab(330, 246, 'khí khổng', 'stomata', GREEN, 18) +
    lab(120, 214, 'phiến lá', 'leaf blade', GREEN, 18), 270);

  var picMeaning = card(
    soil(196, 34) + tree(90, 196, 1.9) + kid(300, 100) +
    arrow(150, 62, 266, 62, BLUE, 4) + o2(208, 40, 9) +
    '<circle cx="108" cy="104" r="9" fill="#f97316" stroke="#9a3412" stroke-width="2"/><circle cx="70" cy="120" r="9" fill="#f97316" stroke="#9a3412" stroke-width="2"/>' +
    arrow(150, 128, 266, 150, ORANGE, 4) +
    lab(208, 92, 'oxygen', 'oxygen', BLUE, 18) + lab(208, 166, 'thức ăn', 'food', ORANGE, 18), 230);

  var mapPic = (function () {
    var s = '<svg viewBox="0 0 400 494" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="494" rx="16" fill="#f8fafc"/>';
    function box(x, y, w, h, color) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="16" fill="#fff" stroke="' + color + '" stroke-width="3"/>'; }
    s += '<path d="M200,236 L200,414" stroke="#94a3b8" stroke-width="3"/>';
    s += '<path d="M130,236 L100,262 M270,236 L300,262" stroke="#94a3b8" stroke-width="3"/>';
    s += arrow(100, 150, 134, 176, BLUE, 4) + arrow(266, 176, 300, 150, ORANGE, 4);
    /* top left: raw materials */
    s += box(8, 10, 184, 140, '#93c5fd') + h2o(60, 56, 15) + T(100, 62, '+', '+', { size: 22, weight: 800, fill: INK }) + co2(146, 56, 11) +
      T(100, 100, 'H₂O + CO₂', 'H₂O + CO₂', { size: 18, weight: 800, fill: INK }) + lab(100, 128, 'Nguyên liệu', 'Raw materials', BLUE, 18);
    /* top right: products */
    s += box(208, 10, 184, 140, '#fdba74') + glucose(256, 56, 18) + T(300, 62, '+', '+', { size: 22, weight: 800, fill: INK }) + o2(346, 56, 12) +
      T(300, 100, 'glucose + O₂', 'glucose + O₂', { size: 18, weight: 800, fill: INK }) + lab(300, 128, 'Sản phẩm', 'Products', ORANGE, 18);
    /* centre: light energy in, chemical energy out */
    s += sun(40, 194, 14, 8, 7) + arrow(66, 200, 102, 200, '#eab308', 4) + lab(48, 238, 'quang năng', 'light energy', '#a16207', 18);
    s += '<rect x="108" y="178" width="184" height="58" rx="18" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="4"/>' +
      T(200, 203, 'QUANG HỢP', 'PHOTOSYNTHESIS', { size: 20, weight: 800, fill: '#14532d' });
    /* English on two lines: one line runs past the right edge */
    s += '<g class="bi-svg"><text class="vi" x="346" text-anchor="middle" fill="' + ORANGE + '" font-weight="800" y="204" font-size="18">hoá năng</text>' +
      '<text class="en" x="346" text-anchor="middle" fill="' + ORANGE + '" font-weight="800" y="223" font-size="14"><tspan x="346">chemical</tspan><tspan x="346" dy="16">energy</tspan></text></g>';
    /* bottom left: where */
    s += box(8, 262, 184, 140, '#86efac') + leaf(22, 312, 110, 34, { veins: false }) + chloro(158, 302, 1.1, 10) + chloro(160, 332, 1.1, -15) +
      lab(100, 370, 'Lá, lục lạp, diệp lục', 'Leaf, chlorophyll', GREEN, 18);
    /* bottom right: factors */
    s += box(208, 262, 184, 140, '#fca5a5') + sun(236, 312, 11, 8, 5) + drop(276, 316, 8) + co2(320, 312, 7) + D.thermo(366, 284, 30, 0.6, '#fb923c') +
      lab(300, 370, 'Yếu tố ảnh hưởng', 'What affects it', RED, 18);
    /* bottom: meaning */
    s += box(8, 414, 384, 70, '#c4b5fd') + glucose(32, 449, 13) + o2(70, 449, 9) + arrow(90, 449, 120, 449, '#6d28d9', 4) +
      lab(262, 446, 'Thức ăn, oxygen cho sinh vật', 'Food and oxygen for life', '#6d28d9', 18);
    return s + '</svg>';
  })();

  /* ---------- practice / apply ---------- */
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
    lab(100, 220, 'Có diệp lục', 'Has chlorophyll', GREEN, 18) + lab(290, 220, 'Viền trắng: ?', 'White edge: ?', ORANGE, 18), 256);
  var picVariegatedResult = card(
    vLeaf(C.pale, 'starch-pale', C.starch, 'starch-blue', '#a5b4fc') +
    '<rect x="24" y="200" width="22" height="22" rx="4" fill="' + C.starch + '"/>' +
    lab(56, 218, 'Xanh tím: có tinh bột', 'Blue-black: starch', C.starch, 18, 'start') +
    '<rect x="24" y="250" width="22" height="22" rx="4" fill="' + C.pale + '" stroke="#a16207" stroke-width="2"/>' +
    lab(56, 268, 'Vàng nhạt: không tinh bột', 'Pale yellow: no starch', '#a16207', 18, 'start'), 300);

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
    lab(103, 222, 'Giấy đen', 'Black paper', INK, 18) + lab(290, 222, 'Kính trong', 'Clear glass', BLUE, 18) +
    lab(366, 230, '?', '?', RED, 30), 256);

  KL.registerLesson({
    id: 'b7-photosynthesis',
    version: 7,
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
          { text: q('Từ đất, rễ hút dần đất lên thân', 'From the soil: the roots slowly suck soil up') },
          { text: q('Từ nước và khí carbon dioxide trong không khí', 'From water and carbon dioxide in the air') },
          { text: q('Từ phân bón người ta bón vào gốc', 'From the fertiliser people put on the roots') }
        ],
        answer: 1,
        reveal: q('Khoảng năm 1640, nhà khoa học Van Helmont trồng một cây liễu trong chậu đất đã cân. 5 năm sau, cây nặng thêm hơn 70 kg mà đất chỉ hụt chưa tới 100 g. Chất làm nên cây chủ yếu do **lá** tạo ra từ **nước** và **khí carbon dioxide**, nhờ ánh sáng. Đó là **quang hợp**. Đất chỉ cho cây nước và muối khoáng.',
          'Around 1640, the scientist Van Helmont grew a willow in a pot of weighed soil. After 5 years the tree was over 70 kg heavier, but the soil had lost less than 100 g. Most of a tree is made by its **leaves** from **water** and **carbon dioxide**, using light. That is **photosynthesis**. The soil only gives water and mineral salts.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('**Trò 1:** chiếc lá là một nhà máy. Con bấm nút đổi ánh sáng, nước, khí carbon dioxide, nhiệt độ rồi xem bọt oxygen và dòng glucose. Số trên màn hình là đơn vị tương đối, không phải số đo thật. **Trò 2:** con làm lại thí nghiệm thử tinh bột bằng iodine.',
          '**Game 1:** the leaf is a factory. Press the buttons to change light, water, carbon dioxide and temperature, and watch the oxygen bubbles and the glucose flow. The numbers are relative units, not real measurements. **Game 2:** redo the iodine starch test.'),
        widget: 'b7-photosynthesis/leaf-factory',
        tasks: [
          { id: 'dark', auto: true, text: q('Ở trò 1, con chọn ánh sáng **Tối**. Nhà máy lá còn chạy không?', 'In game 1, choose **Dark** light. Does the leaf factory still work?') },
          { id: 'saturate', auto: true, text: q('Từ ánh sáng **Vừa**, con tăng lên **Mạnh**. Tốc độ có tăng mãi không? Yếu tố nào đang thiếu nhất?', 'From **Medium** light, go up to **Strong**. Does the rate keep rising? Which factor is shortest?') },
          { id: 'dry', auto: true, text: q('Con chọn nước **Thiếu**. Khí khổng lúc này ra sao, khí carbon dioxide còn vào lá được không?', 'Choose **Short** of water. What happens to the stomata? Can carbon dioxide still get in?') },
          { id: 'temp', auto: true, text: q('Con hạ nhiệt độ xuống 10 °C, rồi tăng lên 40 °C. Quang hợp thay đổi thế nào?', 'Lower the temperature to 10 °C, then raise it to 40 °C. How does photosynthesis change?') },
          { id: 'iodine', auto: true, text: q('Ở trò 2, con chuẩn bị đủ ba bước rồi thử iodine. Phần lá nào có tinh bột?', 'In game 2, do all three steps, then the iodine test. Which part of the leaf has starch?') }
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
            prompt: q('Gỗ, lá, quả của cây chủ yếu do cây tạo ra từ những chất nào lấy vào?', 'The wood, leaves and fruit of a tree are mostly made from which substances it takes in?'),
            figure: { svg: picWood, alt: q('Một cái cây và một ô có dấu hỏi: gỗ, lá, quả làm từ gì?', 'A tree and a box with a question mark: what are wood, leaves and fruit made of?') },
            options: [
              { text: q('Nước và khí carbon dioxide', 'Water and carbon dioxide'), correct: true, feedback: q('Lá dùng nước và khí carbon dioxide, nhờ ánh sáng tạo ra glucose. Từ glucose, cây làm ra gỗ, lá, quả.', 'The leaf uses water and carbon dioxide and, with light, makes glucose. From glucose the tree builds wood, leaves and fruit.') },
              { text: q('Đất do rễ hút dần lên', 'Soil sucked up by the roots'), feedback: q('Nếu cây ăn đất thì đất trong chậu phải vơi đi nhiều. Thí nghiệm của Van Helmont cho thấy đất gần như không hụt.', 'If trees ate soil, the soil in the pot would go down a lot. Van Helmont found it hardly changed.') },
              { text: q('Oxygen mà lá hút từ không khí', 'Oxygen the leaves take from the air'), feedback: q('Oxygen là sản phẩm lá thải ra khi quang hợp, không phải nguyên liệu.', 'Oxygen is what the leaf gives out in photosynthesis, not what it uses.') },
              { text: q('Muối khoáng có trong phân bón', 'Minerals in the fertiliser'), feedback: q('Muối khoáng cần cho cây nhưng chỉ chiếm phần rất nhỏ. Phần lớn chất của cây là chất hữu cơ do lá tạo ra.', 'Minerals are needed, but only in tiny amounts. Most of a plant is organic matter made by its leaves.') }
            ],
            explain: q('Chất hữu cơ của cây do lá tạo ra bằng quang hợp, từ nước và khí carbon dioxide.', 'A plant\'s organic matter is made by its leaves through photosynthesis, from water and carbon dioxide.') } },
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
            prompt: q('Nhà kính đã có đèn sáng mạnh, đủ nước, 30 °C, nhưng khí carbon dioxide còn ít. Bật thêm đèn thì quang hợp sẽ thế nào?', 'A greenhouse already has strong light, enough water and 30 °C, but little carbon dioxide. What happens if more lamps are switched on?'),
            options: [
              { text: q('Hầu như không nhanh hơn', 'Hardly any faster'), correct: true, feedback: q('Khí carbon dioxide đang thiếu nhất nên quyết định tốc độ quang hợp. Phải thêm khí carbon dioxide thì quang hợp mới tăng.', 'Carbon dioxide is shortest, so it sets the rate. Only more carbon dioxide will speed things up.') },
              { text: q('Nhanh gấp đôi, vì thêm ánh sáng', 'Twice as fast, because of more light'), feedback: q('Ở nhà máy lá, dù ánh sáng mạnh nhưng tốc độ vẫn không tăng khi thiếu khí carbon dioxide. Ánh sáng không bù được nguyên liệu còn thiếu.', 'In the leaf factory, Strong light did not raise the rate while carbon dioxide was short. Light cannot make up for a missing raw material.') },
              { text: q('Dừng hẳn, vì đèn làm lá quá nóng', 'It stops, because the lamps overheat the leaves'), feedback: q('Nhà kính đang ở 30 °C, vẫn trong khoảng thuận lợi. Thêm đèn không làm quang hợp dừng hẳn.', 'The greenhouse is at 30 °C, still in the best range. More lamps do not stop photosynthesis.') }
            ],
            explain: q('Muốn quang hợp nhanh hơn, phải tăng đúng yếu tố đang thiếu nhất.', 'To speed photosynthesis up, raise the factor that is in shortest supply.') } },
          { type: 'callout', kind: 'myth', text: q('**“Ánh sáng càng mạnh, quang hợp càng tăng mãi.”** Không đúng. Tới một mức, quang hợp không tăng nữa vì yếu tố khác thiếu. Nắng quá gắt còn làm lá nóng, quang hợp giảm.',
            '**“The stronger the light, the more photosynthesis, for ever.”** Not true. At some point it stops rising because something else is short. Very harsh sun even overheats the leaf and lowers it.') },
          { type: 'chain', title: q('Bằng chứng từ phòng thí nghiệm', 'Evidence from the lab'), items: [
            { svg: picIodine, alt: q('Chiếc lá sau khi nhỏ iodine có phần được chiếu sáng chuyển màu xanh tím, còn dải bịt giấy đen có màu vàng nhạt.', 'The leaf after iodine: the part that got light is blue-black, the strip under black paper is pale yellow.'),
              text: q('Bịt giấy đen một phần lá rồi phơi nắng. Khi nhỏ iodine, phần có ánh sáng chứa tinh bột nên chuyển xanh tím.', 'Cover part of a leaf with black paper and put it in the sun. With iodine, the lit part has starch and turns blue-black.') },
            { svg: picPondweed, alt: q('Hai cốc nước có cành rong trong ống nghiệm úp ngược. Cốc A trong tối không có khí. Cốc B ngoài nắng có bọt khí và khí oxygen tụ ở đáy ống.', 'Two glasses with pondweed in upside-down test tubes. Glass A in the dark: no gas. Glass B in the sun: bubbles, and oxygen collects at the top of the tube.'),
              text: q('Cành rong đuôi chó ngoài nắng nhả bọt khí. Đưa que đóm tàn đỏ vào thì que bùng cháy, đó chính là **oxygen**.', 'Pondweed in the sun gives off bubbles. A glowing splint put into the gas bursts into flame: it is **oxygen**.') }
          ] },
          /* Added 11/12/2026 (Tự soạn theo nội dung bài; words and pictures our own): predict, then see the white-edged leaf after iodine */
          { type: 'check', question: { id: 'b7-pho-chk-predict-variegated', type: 'mcq', kind: 'predict',
            figure: { svg: picVariegated, alt: q('Chiếc lá cây cảnh ngoài nắng có phần ruột màu xanh ghi có diệp lục và phần viền trắng gắn dấu hỏi.', 'A sunlit variegated leaf with a green centre labelled chlorophyll and a white edge marked with a question mark.') },
            prompt: q('Lá cây cảnh có viền trắng, phần trắng không có diệp lục. Để cây trong tối 2 ngày, rồi phơi nắng cả lá. Thử iodine, viền trắng sẽ thế nào?', 'A houseplant leaf has a white edge with no chlorophyll. After 2 days in the dark and then sunlight on the whole leaf, how does the white edge react to iodine?'),
            options: [
              { text: q('Không xanh tím, vì thiếu diệp lục nên không tạo tinh bột', 'Does not turn blue-black, since lacking chlorophyll means no starch is made'), correct: true,
                feedback: q('Đúng. Quang hợp cần cả ánh sáng và diệp lục. Viền trắng không có diệp lục nên dù được phơi nắng cũng không tạo được tinh bột.', 'Right. Photosynthesis needs both light and chlorophyll. The white edge lacks chlorophyll, so it makes no starch even in sunlight.') },
              { text: q('Xanh tím như phần xanh, vì cũng được phơi nắng', 'Turns blue-black like the green part, because it also gets sunlight'),
                feedback: q('Có ánh sáng vẫn chưa đủ. Lá cần chất màu xanh diệp lục để hấp thụ ánh sáng; viền trắng thiếu diệp lục nên không tạo tinh bột.', 'Sunlight alone is not enough. Leaves need green chlorophyll to absorb light; the white edge lacks chlorophyll and makes no starch.') },
              { text: q('Không xanh tím, vì phần trắng không nhận được nước', 'Does not turn blue-black, because the white part receives no water'),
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
          { lesson: 'p7-light-shadow', note: q('Ánh sáng mang năng lượng. Chỗ bóng râm nhận ít ánh sáng, nên cây ưa bóng như lá lốt, trầu không sống tốt ở đó.', 'Light carries energy. Shady places get little light, so shade-loving plants such as wild betel live well there.') }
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
            prompt: q('Bạn Minh nói: “Cây lớn được là nhờ hút đất qua rễ, nên trồng lâu thì đất trong chậu vơi dần.” Minh sai ở đâu?', 'Minh says: “Plants grow by sucking up soil through their roots, so over time the soil in the pot goes down.” What is wrong?'),
            options: [
              { text: q('Rễ chỉ hút nước, muối khoáng; chất hữu cơ do lá tạo', 'Roots only take water and minerals; leaves make the food'), correct: true, feedback: q('Con chỉ đúng chỗ sai rồi. Chất làm nên cây chủ yếu do lá tạo ra từ nước và khí carbon dioxide, nên đất gần như không hụt.', 'Exactly. Most of the plant is made by the leaves from water and carbon dioxide, so the soil hardly goes down.') },
              { text: q('Rễ không hút gì, cây sống chỉ nhờ không khí thôi', 'Roots take nothing; plants live on air alone'), feedback: q('Rễ có hút nước và muối khoáng. Nước là nguyên liệu của quang hợp, thiếu nước cây héo.', 'Roots do take up water and minerals. Water is a raw material; without it the plant wilts.') },
              { text: q('Đất vơi đi thật, nhưng là do nước mưa cuốn đi', 'The soil does go down, but rain washes it away'), feedback: q('Trong thí nghiệm với chậu đất cân sẵn, đất gần như không hụt dù cây lớn hơn rất nhiều.', 'In the weighed-pot experiment the soil hardly changed, though the tree grew a lot.') },
              { text: q('Minh nói đúng, đất là thức ăn chính của cây', 'Minh is right: soil is the main food of plants'), feedback: q('Nếu vậy, chậu đất phải hụt đi gần bằng số cân cây nặng thêm. Thực tế không phải thế.', 'Then the soil would lose about as much as the tree gained. That is not what happens.') }
            ],
            explain: q('Đất cho cây nước và muối khoáng; chất hữu cơ làm nên cây do lá tạo ra bằng quang hợp.', 'Soil gives water and minerals; the organic matter of a plant is made by its leaves through photosynthesis.') },

          { id: 'p-lamp', type: 'mcq', kind: 'what-if',
            prompt: q('Đèn chiếu vào cành rong trong cốc nước, rong nhả bọt khí đều đều. Nếu dời đèn ra xa dần thì số bọt khí mỗi phút sẽ thế nào?', 'A lamp shines on pondweed in a glass of water and it gives off a steady stream of bubbles. If the lamp is moved further and further away, what happens to the bubbles per minute?'),
            options: [
              { text: q('Ít dần, vì lá nhận ít ánh sáng hơn', 'Fewer, because the leaves get less light'), correct: true, feedback: q('Đèn càng xa, ánh sáng tới lá càng yếu nên quang hợp chậm lại và ít oxygen hơn.', 'The further the lamp, the weaker the light on the leaves, so photosynthesis slows and less oxygen forms.') },
              { text: q('Nhiều hơn, vì rong không bị đèn làm nóng', 'More, because the lamp no longer heats it'), feedback: q('Cốc nước ở nhiệt độ phòng thì ánh sáng đang là yếu tố thiếu. Bớt ánh sáng thì quang hợp chậm lại.', 'At room temperature, light is the factor in short supply. Less light means slower photosynthesis.') },
              { text: q('Không đổi, vì rong vẫn có đủ nước', 'No change, because the pondweed still has water'), feedback: q('Chỉ đủ nước thôi chưa đủ. Ở nhà máy lá, giảm ánh sáng thì số bọt giảm ngay dù nước vẫn đủ.', 'Water alone is not enough. In the leaf factory, less light meant fewer bubbles even with enough water.') }
            ],
            explain: q('Khi ánh sáng là yếu tố thiếu nhất, ánh sáng càng yếu thì quang hợp càng chậm.', 'When light is the factor in shortest supply, weaker light means slower photosynthesis.') },

          /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.4 "Matter Cycling and Photosynthesis", CC BY-NC 4.0; words and pictures our own) */
          { id: 'b7-pho-whatif-glass-cover', type: 'mcq', kind: 'what-if',
            figure: { svg: picGlass, alt: q('So sánh hai lá ngoài nắng: bên trái bịt giấy đen chặn ánh sáng, bên phải áp miếng kính trong ở mặt trên cho ánh sáng xuyên qua và có dấu hỏi.', 'Comparison of two sunlit leaves: left covered with black paper blocking light, right with clear glass on top letting light through and marked ?.') },
            prompt: q('Làm lại thí nghiệm bịt giấy đen, nhưng thay giấy đen bằng miếng kính trong áp lên mặt trên lá. Thử iodine, phần lá dưới kính thế nào?', 'Repeat the black-paper leaf test, replacing black paper with clear glass pressed on the top surface of the leaf. After iodine, how does the part under glass look?'),
            options: [
              { text: q('Chuyển xanh tím, vì ánh sáng xuyên qua kính tới lá', 'Turns blue-black, because sunlight passes through the glass to the leaf'), correct: true,
                feedback: q('Đúng. Kính trong cho ánh sáng xuyên qua tới diệp lục, trong khi khí carbon dioxide vẫn vào qua khí khổng mặt dưới nên lá vẫn tạo tinh bột.', 'Right. Clear glass lets light reach chlorophyll, while carbon dioxide still enters through stomata on the underside, so starch is still made.') },
              { text: q('Không đổi màu, vì cứ bị che là lá ngừng quang hợp', 'Does not change colour, because anything covering a leaf stops photosynthesis'),
                feedback: q('Quang hợp chỉ ngừng khi thiếu ánh sáng, nước, khí carbon dioxide hoặc diệp lục, chứ không phải cứ có vật đặt lên trên. Kính trong không chặn ánh sáng.', 'Photosynthesis stops only when light, water, carbon dioxide, or chlorophyll is missing, not just from any cover. Clear glass lets light through.') },
              { text: q('Không đổi màu, vì kính chặn khí carbon dioxide vào lá', 'Does not change colour, because glass blocks carbon dioxide from entering'),
                feedback: q('Miếng kính chỉ áp lên mặt trên lá, còn đa số cây có nhiều khí khổng ở mặt dưới lá nên khí carbon dioxide vẫn đi vào bình thường.', 'The glass only covers the upper side, while most plants have more stomata on the lower surface, so carbon dioxide still enters normally.') }
            ],
            explain: q('Ánh sáng xuyên qua kính trong tới lá và khí carbon dioxide vẫn vào qua mặt dưới lá, nên phần lá dưới kính vẫn tạo tinh bột và chuyển xanh tím.', 'Light passes through clear glass and carbon dioxide still enters underneath, so the leaf area under glass makes starch and turns blue-black.') },

          { id: 'p-saturate', type: 'mcq', kind: 'what-if',
            prompt: q('Một chậu cây đủ nước, ở 30 °C, đặt ngoài nắng mạnh. Nếu tăng thêm khí carbon dioxide quanh lá (chưa tới mức gây ngộ độc) thì sao?', 'A well-watered plant at 30 °C stands in strong sun. What if more carbon dioxide is added around the leaves (not enough to poison it)?'),
            options: [
              { text: q('Quang hợp tăng, vì khí carbon dioxide đang thiếu', 'Photosynthesis rises: carbon dioxide was short'), correct: true, feedback: q('Ngoài trời, khi nắng đã mạnh thì khí carbon dioxide thường thiếu nhất. Thêm khí carbon dioxide thì quang hợp tăng.', 'Outdoors in strong sun, carbon dioxide is often the shortest factor. Adding it raises photosynthesis.') },
              { text: q('Cây ngộ độc ngay, vì khí đó là khí thải', 'The plant is poisoned at once, as it is a waste gas'), feedback: q('Khí carbon dioxide là nguyên liệu của quang hợp. Chỉ khi quá cao (khoảng 0,2%) cây mới bị ngộ độc.', 'Carbon dioxide is a raw material. Only at very high levels (about 0.2%) does it poison the plant.') },
              { text: q('Không đổi, vì cây chỉ cần ánh sáng là đủ', 'No change: light is all a plant needs'), feedback: q('Ánh sáng chỉ cho năng lượng. Lá phải tạo glucose từ nước và khí carbon dioxide.', 'Light only gives energy. Glucose must be built from water and carbon dioxide.') }
            ],
            explain: q('Người trồng rau trong nhà kính có thể tăng khí carbon dioxide vừa phải để cây quang hợp mạnh hơn.', 'Greenhouse growers can add a moderate amount of carbon dioxide so plants photosynthesise faster.') },

          { id: 'p-water-path', type: 'order', kind: 'explain',
            prompt: q('Xếp đường đi của nước từ ngoài đất tới nơi quang hợp trong lá.', 'Put in order the path of water from the soil to where photosynthesis happens.'),
            items: [
              { text: q('Đất', 'Soil') },
              { text: q('Rễ', 'Roots') },
              { text: q('Thân', 'Stem') },
              { text: q('Gân lá', 'Leaf veins') },
              { text: q('Lục lạp trong tế bào lá', 'Chloroplasts in leaf cells') }
            ],
            wrongFeedback: q('Nước luôn đi từ dưới lên, rễ hút từ đất rồi qua thân, theo gân lá tới tế bào lá.', 'Water always goes upwards: roots take it from the soil, up the stem, along the veins to the leaf cells.'),
            explain: q('Rễ hút nước, thân dẫn lên, gân lá chia nước tới từng tế bào có lục lạp.', 'Roots take water in, the stem carries it up, the veins share it out to cells with chloroplasts.') },

          { id: 'p-cactus', type: 'mcq', kind: 'predict',
            prompt: q('Lá xương rồng đã biến thành gai. Bộ phận nào của cây xương rồng quang hợp?', 'A cactus\'s leaves have turned into spines. Which part of the cactus does the photosynthesis?'),
            figure: { svg: picCactus, alt: q('Cây xương rồng thân xanh, mọng nước, có nhiều gai nhỏ, đứng dưới nắng.', 'A cactus with a fat green stem and many small spines, standing in the sun.') },
            options: [
              { text: q('Thân xanh, vì thân có diệp lục', 'The green stem, because it has chlorophyll'), correct: true, feedback: q('Thân xương rồng màu xanh vì có diệp lục, nên thân làm thay việc của lá.', 'The cactus stem is green because it has chlorophyll, so it does the leaf\'s job.') },
              { text: q('Các gai, vì gai vốn là lá biến đổi', 'The spines, because they used to be leaves'), feedback: q('Gai nhỏ, cứng, không màu xanh nên gần như không có diệp lục để quang hợp.', 'Spines are small, hard and not green, so they have almost no chlorophyll.') },
              { text: q('Rễ, vì rễ hút được nhiều nước', 'The roots, because they take up water'), feedback: q('Rễ nằm trong đất tối, không có ánh sáng nên không quang hợp được.', 'Roots are in the dark soil, with no light, so they cannot photosynthesise.') },
              { text: q('Không bộ phận nào, cây sống nhờ nước dự trữ', 'None: the plant lives on stored water'), feedback: q('Nước dự trữ không phải thức ăn. Cây vẫn phải tạo chất hữu cơ bằng quang hợp.', 'Stored water is not food. The plant must still make food by photosynthesis.') }
            ],
            explain: q('Bộ phận nào màu xanh, có diệp lục và nhận ánh sáng thì đều quang hợp được.', 'Any part that is green, has chlorophyll and gets light can photosynthesise.') },

          { id: 'p-stomata-count', type: 'numeric', kind: 'compute',
            prompt: q('Cứ 1 cm² mặt lá có khoảng 30 000 khí khổng. Một mảnh lá rộng 4 cm² có khoảng bao nhiêu khí khổng?', 'About 30 000 stomata are found on each 1 cm² of leaf surface. About how many stomata are on a piece of leaf 4 cm² in area?'),
            answer: 120000, tolerance: 0, unit: q('khí khổng', 'stomata'),
            commonErrors: [
              { value: 7500, feedback: q('Con đã chia 30 000 cho 4. Mảnh lá rộng hơn 1 cm² thì phải có nhiều khí khổng hơn, nên phải nhân.', 'You divided 30 000 by 4. A bigger piece has more stomata, so multiply.') },
              { value: 30004, feedback: q('Con đã cộng thêm 4. Mỗi cm² có 30 000, có 4 cm² thì lấy 30 000 nhân 4.', 'You added 4. Each cm² has 30 000; there are 4 cm², so multiply by 4.') },
              { value: 12000, feedback: q('Con nhân đúng nhưng thiếu một chữ số 0. Con kiểm tra lại 30 000 × 4 nhé.', 'Right idea, but a zero is missing. Check 30 000 × 4 again.') }
            ],
            wrongFeedback: q('Số khí khổng của 1 cm² nhân với số cm².', 'Stomata in 1 cm², times the number of cm².'),
            explain: q('30 000 × 4 = 120 000 khí khổng. Rất nhiều cửa nhỏ giúp khí đi vào, đi ra khắp lá.', '30 000 × 4 = 120 000 stomata. Lots of tiny doors let gases in and out all over the leaf.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Người trồng rau, người nuôi cá, người làm vườn đều dùng hiểu biết về quang hợp mỗi ngày.', 'Vegetable growers, fish keepers and gardeners all use what they know about photosynthesis every day.'),
        figure: { svg: picTank, alt: q('Bể cá cảnh có ba cành rong ngoài nắng, 6 bọt khí nhỏ bám quanh rong và hai con cá.', 'A fish tank in the sun with three sprigs of pondweed, 6 small bubbles around them, and two fish.') },
        questions: [
          { id: 'a-fishtank', type: 'mcq', kind: 'connect',
            figure: {
              svg: '<svg viewBox="0 0 400 356" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="356" rx="16" fill="#f8fafc"/>' +
                '<rect x="14" y="14" width="372" height="68" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
                KL.svg.t(200, 45, 'Ánh sáng (Vật lí 7)', 'Light (Physics 7)', { size: 22, weight: 700, fill: '#d97706' }) +
                KL.svg.arrow(200, 86, 200, 108, '#15803d', 4) +
                '<rect x="14" y="112" width="372" height="68" rx="14" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/>' +
                KL.svg.t(200, 143, 'Cành rong quang hợp', 'Pondweed photosynthesises', { size: 22, weight: 700, fill: '#15803d' }) +
                KL.svg.arrow(200, 184, 200, 206, '#0369a1', 4) +
                '<rect x="14" y="210" width="372" height="68" rx="14" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>' +
                KL.svg.t(200, 241, 'Khí O₂ cho cá hô hấp', 'O₂ for the fish to breathe', { size: 22, weight: 700, fill: '#0369a1' }) +
                KL.svg.t(200, 316, 'Có ánh sáng, rong nhả O₂', 'In light, pondweed gives off O₂', { size: 22, weight: 700, fill: '#1e293b' }) +
                '</svg>',
              alt: q('Sơ đồ nối Vật lí 7 (năng lượng ánh sáng) với Sinh 7: ánh sáng chiếu vào cành rong quang hợp nhả khí oxygen cho cá hô hấp.', 'Bridge diagram linking Physics 7 light energy to Biology 7: light powers pondweed photosynthesis to release oxygen for fish.')
            },
            prompt: q('Vì sao người nuôi cá cảnh thường thả rong vào bể kính để chỗ có ánh sáng?', 'Why do people often put pondweed in a fish tank kept in the light?'),
            options: [
              { text: q('Rong quang hợp, nhả oxygen vào nước cho cá', 'The weed photosynthesises and adds oxygen for the fish'), correct: true, feedback: q('Có ánh sáng, rong quang hợp và nhả oxygen hoà vào nước, cá dùng oxygen đó để thở.', 'In light, the weed photosynthesises and gives oxygen into the water; the fish breathe it.') },
              { text: q('Rong hút bớt oxygen để nước trong hơn', 'The weed takes oxygen out to clear the water'), feedback: q('Khi quang hợp, rong thải oxygen ra chứ không hút oxygen vào. Cá cần oxygen để thở.', 'When photosynthesising, the weed gives oxygen out, not in. Fish need that oxygen.') },
              { text: q('Rong chỉ để trang trí, không giúp gì cho cá', 'Only for decoration; it does nothing for the fish'), feedback: q('Rong còn nhả oxygen. Trong thí nghiệm của bài, cành rong ngoài nắng đã tạo ra khí oxygen.', 'The weed also gives off oxygen. In the practical, the pondweed in the sun collected oxygen.') }
            ],
            explain: q('Cây thuỷ sinh trong bể quang hợp khi có ánh sáng, bổ sung oxygen cho nước.', 'Water plants in a tank photosynthesise in light and add oxygen to the water.') },

          { id: 'a-shade', type: 'mcq', kind: 'real-world',
            prompt: q('Ngày nắng nóng, người làm vườn che lưới cho rau; ngày rét đậm thì ủ ấm gốc cây. Họ làm vậy để làm gì?', 'On scorching days gardeners shade their vegetables; on bitter cold days they cover the base of plants to keep them warm. What is the aim?'),
            options: [
              { text: q('Giữ nhiệt độ gần mức thuận lợi cho quang hợp', 'Keep the temperature near the best range'), correct: true, feedback: q('Trên 40 °C hay dưới 10 °C, quang hợp giảm hoặc ngừng. Che nắng, ủ ấm giúp cây ở gần mức 25–35 °C hơn.', 'Above 40 °C or below 10 °C photosynthesis slows or stops. Shading and warming keep plants closer to 25–35 °C.') },
              { text: q('Để cây bớt cần nước và khí carbon dioxide', 'So the plant needs less water and carbon dioxide'), feedback: q('Che lưới hay ủ gốc không làm cây bớt cần nguyên liệu, mà chỉ giúp giữ nhiệt độ phù hợp.', 'Shading or covering does not change what the plant needs. It adjusts the temperature.') },
              { text: q('Vì cây không cần ánh sáng, càng tối càng tốt', 'Plants do not need light; darker is better'), feedback: q('Không có ánh sáng thì không có quang hợp. Lưới chỉ làm dịu nắng gắt, không che tối hẳn.', 'No light, no photosynthesis. The net only softens harsh sun; it does not block it.') },
              { text: q('Để cây hút được nhiều đất hơn qua rễ', 'So the roots can suck up more soil'), feedback: q('Cây không ăn đất. Rễ lấy nước và muối khoáng, còn chất hữu cơ do lá tạo ra.', 'Plants do not eat soil. Roots take water and minerals; leaves make the food.') }
            ],
            explain: q('Nhiệt độ quá cao hay quá thấp làm quang hợp giảm, nên người trồng tìm cách giữ cây ở nhiệt độ vừa phải.', 'Too hot or too cold slows photosynthesis, so growers try to keep plants at a moderate temperature.') },

          { id: 'a-density', type: 'mcq', kind: 'real-world',
            prompt: q('Vì sao không nên gieo rau quá dày?', 'Why should vegetables not be sown too close together?'),
            options: [
              { text: q('Lá che lấp nhau nên lá dưới thiếu ánh sáng', 'Leaves shade each other, so lower ones lack light'), correct: true, feedback: q('Cây mọc dày, lá chồng lên nhau. Lá ở dưới bị che nên quang hợp kém, cây yếu.', 'Crowded plants overlap; the lower leaves are shaded, photosynthesise poorly, and the plants grow weak.') },
              { text: q('Cây ở gần nhau sẽ ăn hết đất của nhau', 'Close plants eat up each other\'s soil'), feedback: q('Cây không ăn đất. Gieo dày làm cây tranh nhau ánh sáng, nước và muối khoáng.', 'Plants do not eat soil. Crowding makes them compete for light, water and minerals.') },
              { text: q('Lá nhả quá nhiều oxygen làm cây bên cạnh chết', 'Too much oxygen from the leaves kills neighbours'), feedback: q('Oxygen do lá nhả ra không làm hại cây bên cạnh. Vấn đề là thiếu ánh sáng.', 'The oxygen leaves give off does not harm neighbours. The problem is too little light.') }
            ],
            explain: q('Trồng đúng mật độ giúp mọi lá đều nhận đủ ánh sáng để quang hợp.', 'Planting at the right spacing lets every leaf get enough light.') },

          { id: 'a-indoor', type: 'mcq', kind: 'real-world',
            prompt: q('Nhiều cây trồng trong phòng khách vẫn sống khoẻ dù không có nắng chiếu trực tiếp. Vì sao?', 'Many living-room plants stay healthy without direct sunlight. Why?'),
            options: [
              { text: q('Cây hút đủ thức ăn từ chậu đất', 'They get enough food from the potting soil'), feedback: q('Đất chỉ cho nước và muối khoáng. Không có chút ánh sáng nào thì cây vẫn chết đói.', 'Soil only gives water and minerals. With no light at all, the plant would starve.') },
              { text: q('Đó thường là cây ưa bóng, cần ít ánh sáng', 'They are usually shade plants that need little light'), correct: true, feedback: q('Cây ưa bóng quang hợp được với ánh sáng yếu từ cửa sổ hay bóng đèn.', 'Shade plants can photosynthesise with the weak light from a window or a lamp.') },
              { text: q('Cây trong nhà không cần quang hợp nữa', 'Indoor plants no longer need to photosynthesise'), feedback: q('Cây xanh nào cũng phải quang hợp để tạo chất hữu cơ, kể cả cây trong nhà.', 'Every green plant must photosynthesise to make food, indoors too.') }
            ],
            explain: q('Mỗi loài cây cần lượng ánh sáng khác nhau, cây ưa sáng cần nắng mạnh còn cây ưa bóng sống được nơi ít ánh sáng.', 'Each kind of plant needs a different amount of light: sun plants need strong sun, shade plants manage with little light.') },
          {
            id: "a-own",
            type: "open",
            kind: "real-world",
            prompt: {
              vi: "Minh để chậu cây ưa sáng trong góc phòng tối suốt ba tuần, cây yếu dần. Con giải thích vì sao và Minh nên làm gì.",
              en: "Minh kept a sun-loving potted plant in a dark corner for three weeks and it grew weak. Explain why and what Minh should do."
            },
            points: [
              {
                vi: "Cây cần ánh sáng để quang hợp",
                en: "The plant needs light for photosynthesis"
              },
              {
                vi: "Thiếu sáng, cây tạo ra ít chất hữu cơ (tinh bột) để nuôi cây",
                en: "With little light it makes little organic matter (starch) to feed itself"
              },
              {
                vi: "Đưa chậu ra chỗ có nhiều ánh sáng",
                en: "Move the pot to a brighter place"
              }
            ],
            model: {
              vi: "Cây ưa sáng cần nhiều ánh sáng để quang hợp. Trong góc tối, lá nhận ít ánh sáng nên tạo ra ít chất hữu cơ để nuôi cây, cây yếu dần. Minh nên đưa chậu ra gần cửa sổ hoặc chỗ có nắng.",
              en: "A sun-loving plant needs plenty of light for photosynthesis. In a dark corner the leaves get little light, so they make little organic matter to feed the plant and it grows weak. Minh should move the pot near a window or into the sun."
            },
            explain: {
              vi: "Ánh sáng là nguồn năng lượng của quang hợp; thiếu sáng thì cây thiếu chất hữu cơ để sống và lớn.",
              en: "Light is the energy source of photosynthesis; without enough light the plant lacks the organic matter it needs to live and grow."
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
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"73.3,146.8 110.69999999999999,146.8 105.6,174 78.39999999999999,174\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2\"/><rect x=\"70.75\" y=\"141.70000000000002\" width=\"42.5\" height=\"5.95\" rx=\"2\" fill=\"#b45309\"/><line x1=\"92\" y1=\"141.70000000000002\" x2=\"92\" y2=\"100.9\" stroke=\"#15803d\" stroke-width=\"2.975\"/><ellipse cx=\"78.4\" cy=\"117.9\" rx=\"12.75\" ry=\"6.8\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><ellipse cx=\"105.6\" cy=\"111.10000000000002\" rx=\"12.75\" ry=\"6.8\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><ellipse cx=\"92\" cy=\"95.80000000000001\" rx=\"9.35\" ry=\"11.9\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><text x=\"92\" y=\"198\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">5 kg</text><line x1=\"144\" y1=\"126\" x2=\"204\" y2=\"126\" stroke=\"#2563eb\" stroke-width=\"3\"/><polygon points=\"212,126 204,129.6 204,122.4\" fill=\"#2563eb\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"178\" y=\"94\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">+1 năm</text><text class=\"en\" x=\"178\" y=\"113\" text-anchor=\"middle\" font-size=\"14\" fill=\"#2563eb\">+1 year</text></g><polygon points=\"268.3,130.8 327.70000000000005,130.8 319.6,174 276.40000000000003,174\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2\"/><rect x=\"264.25\" y=\"122.70000000000002\" width=\"67.5\" height=\"9.450000000000001\" rx=\"2\" fill=\"#b45309\"/><line x1=\"298\" y1=\"122.70000000000002\" x2=\"298\" y2=\"57.900000000000006\" stroke=\"#15803d\" stroke-width=\"4.7250000000000005\"/><ellipse cx=\"276.4\" cy=\"84.9\" rx=\"20.25\" ry=\"10.8\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><ellipse cx=\"319.6\" cy=\"74.10000000000001\" rx=\"20.25\" ry=\"10.8\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><ellipse cx=\"298\" cy=\"49.80000000000001\" rx=\"14.850000000000001\" ry=\"18.900000000000002\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><text x=\"298\" y=\"198\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">≈ 5 kg</text><text x=\"360\" y=\"72\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#dc2626\">?</text></svg>",
   "alt": {
    "vi": "Cây nhỏ trong chậu 5 kg đất sau 1 năm lớn hơn nhiều nhưng đất hầu như giữ nguyên.",
    "en": "Small plant in 5 kg soil pot grows much larger after one year while soil mass stays nearly unchanged."
   }
  },
  "p-lamp": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"30\" y=\"158\" width=\"44\" height=\"10\" rx=\"3\" fill=\"#475569\"/><line x1=\"52\" y1=\"158\" x2=\"52\" y2=\"98\" stroke=\"#475569\" stroke-width=\"4\"/><polygon points=\"52,90 86,78 86,114 52,102\" fill=\"#fde047\" stroke=\"#ca8a04\" stroke-width=\"2\"/><line x1=\"94\" y1=\"54\" x2=\"34\" y2=\"54\" stroke=\"#dc2626\" stroke-width=\"3\"/><polygon points=\"26,54 36,59 36,49\" fill=\"#dc2626\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"110\" y=\"34\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Kéo đèn ra xa</text><text class=\"en\" x=\"110\" y=\"50\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Move lamp away</text></g><rect x=\"236\" y=\"52\" width=\"126\" height=\"114\" rx=\"8\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><path d=\"M298,160 L298,98 M298,136 L282,122 M298,122 L316,108\" stroke=\"#15803d\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><circle cx=\"292\" cy=\"84\" r=\"4\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><circle cx=\"308\" cy=\"72\" r=\"5\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"298\" y=\"194\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">Bọt khí: ?</text><text class=\"en\" x=\"298\" y=\"211\" text-anchor=\"middle\" font-size=\"14\" fill=\"#0369a1\">Bubbles: ?</text></g></svg>",
   "alt": {
    "vi": "Cốc nước có cành rong nổi bọt khí, bên trái là đèn bàn có mũi tên kéo ra xa dần.",
    "en": "Beaker with bubbling aquatic plant and a desk lamp on the left with an arrow pulling it farther away."
   }
  },
  "p-stomata-count": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"34\" width=\"152\" height=\"152\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"2.5\"/><line x1=\"100\" y1=\"34\" x2=\"100\" y2=\"186\" stroke=\"#15803d\" stroke-width=\"2\"/><line x1=\"24\" y1=\"110\" x2=\"176\" y2=\"110\" stroke=\"#15803d\" stroke-width=\"2\"/><text x=\"62\" y=\"78\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">1 cm²</text><text x=\"138\" y=\"78\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#64748b\">?</text><text x=\"62\" y=\"154\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#64748b\">?</text><text x=\"138\" y=\"154\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#64748b\">?</text><rect x=\"196\" y=\"40\" width=\"188\" height=\"64\" rx=\"10\" fill=\"#ffffff\" stroke=\"#15803d\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"290\" y=\"68\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">1 ô: 30 000</text><text class=\"en\" x=\"290\" y=\"86\" text-anchor=\"middle\" font-size=\"14\" fill=\"#166534\">1 sq: 30,000</text></g><rect x=\"196\" y=\"118\" width=\"188\" height=\"64\" rx=\"10\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"290\" y=\"146\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#9a3412\">4 ô: ? khí khổng</text><text class=\"en\" x=\"290\" y=\"164\" text-anchor=\"middle\" font-size=\"14\" fill=\"#9a3412\">4 sq: ? stomata</text></g></svg>",
   "alt": {
    "vi": "Mảnh lá 2 × 2 ô 1 cm², một ô 30 000 khí khổng, bốn ô dấu hỏi.",
    "en": "Leaf piece in a 2 by 2 grid of 1 cm² squares: one square has 30,000 stomata, four squares have ?."
   }
  }
 },
 "cards": {
  "soil-myth": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"110\" y=\"138\" width=\"180\" height=\"32\" rx=\"6\" fill=\"#d97706\" fill-opacity=\"0.3\" stroke=\"#92400e\" stroke-width=\"2\"/><path d=\"M200,138 L200,72\" stroke=\"#15803d\" stroke-width=\"5\"/><ellipse cx=\"176\" cy=\"96\" rx=\"22\" ry=\"10\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.8\"/><ellipse cx=\"224\" cy=\"86\" rx=\"22\" ry=\"10\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.8\"/><path d=\"M200,138 L184,158 M200,138 L200,162 M200,138 L216,158\" stroke=\"#78350f\" stroke-width=\"2.2\"/><line x1=\"104\" y1=\"74\" x2=\"152\" y2=\"86\" stroke=\"#2563eb\" stroke-width=\"3\"/><polygon points=\"158,88 148,89 151,81\" fill=\"#2563eb\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"62\" y=\"62\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">CO₂ khí trời</text><text class=\"en\" x=\"62\" y=\"79\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e40af\">Air CO₂</text></g><line x1=\"306\" y1=\"154\" x2=\"228\" y2=\"154\" stroke=\"#0284c7\" stroke-width=\"3\"/><polygon points=\"220,154 229,158 229,150\" fill=\"#0284c7\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"344\" y=\"146\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">Nước</text><text class=\"en\" x=\"344\" y=\"163\" text-anchor=\"middle\" font-size=\"14\" fill=\"#0369a1\">Water</text></g><circle cx=\"66\" cy=\"196\" r=\"12\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><line x1=\"58\" y1=\"188\" x2=\"74\" y2=\"204\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"215\" y=\"194\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#991b1b\">Không phải ăn đất để lớn</text><text class=\"en\" x=\"215\" y=\"210\" text-anchor=\"middle\" font-size=\"14\" fill=\"#991b1b\">Does not eat soil to grow</text></g></svg>",
   "alt": {
    "vi": "Cây lớn chủ yếu nhờ CO2 không khí và nước, gạch chéo ý nghĩ ăn đất để lớn.",
    "en": "Plant growing mainly from air CO2 and water, with eating soil crossed out."
   }
  },
  "leaf-parts": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M110,118 C140,42 260,42 292,110 C252,166 144,166 110,118 Z\" fill=\"#4ade80\" stroke=\"#15803d\" stroke-width=\"2.5\"/><line x1=\"110\" y1=\"118\" x2=\"286\" y2=\"110\" stroke=\"#166534\" stroke-width=\"3\"/><line x1=\"154\" y1=\"116\" x2=\"180\" y2=\"82\" stroke=\"#166534\" stroke-width=\"2\"/><line x1=\"196\" y1=\"114\" x2=\"224\" y2=\"80\" stroke=\"#166534\" stroke-width=\"2\"/><line x1=\"164\" y1=\"116\" x2=\"190\" y2=\"146\" stroke=\"#166534\" stroke-width=\"2\"/><line x1=\"210\" y1=\"113\" x2=\"236\" y2=\"142\" stroke=\"#166534\" stroke-width=\"2\"/><ellipse cx=\"242\" cy=\"96\" rx=\"7\" ry=\"4\" fill=\"#15803d\"/><ellipse cx=\"256\" cy=\"102\" rx=\"7\" ry=\"4\" fill=\"#15803d\"/><ellipse cx=\"182\" cy=\"154\" rx=\"8\" ry=\"4\" fill=\"#fef08a\" stroke=\"#166534\" stroke-width=\"1.5\"/><ellipse cx=\"204\" cy=\"154\" rx=\"8\" ry=\"4\" fill=\"#fef08a\" stroke=\"#166534\" stroke-width=\"1.5\"/><line x1=\"94\" y1=\"44\" x2=\"146\" y2=\"74\" stroke=\"#334155\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"54\" y=\"34\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Phiến lá</text><text class=\"en\" x=\"54\" y=\"50\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Blade</text></g><line x1=\"304\" y1=\"44\" x2=\"222\" y2=\"84\" stroke=\"#334155\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"342\" y=\"34\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Gân lá</text><text class=\"en\" x=\"342\" y=\"50\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Veins</text></g><line x1=\"312\" y1=\"176\" x2=\"256\" y2=\"102\" stroke=\"#334155\" stroke-width=\"1.8\"/><circle cx=\"256\" cy=\"102\" r=\"2.5\" fill=\"#334155\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"342\" y=\"188\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#15803d\">Lục lạp</text><text class=\"en\" x=\"342\" y=\"204\" text-anchor=\"middle\" font-size=\"14\" fill=\"#15803d\">Chloroplast</text></g><line x1=\"108\" y1=\"184\" x2=\"178\" y2=\"156\" stroke=\"#334155\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"70\" y=\"188\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Khí khổng</text><text class=\"en\" x=\"70\" y=\"204\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e40af\">Stomata</text></g></svg>",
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
       "vi": "Không gieo rau quá dày",
       "en": "Avoid sowing vegetables too densely"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"162\" cy=\"30\" r=\"12\" fill=\"#fde047\" stroke=\"#eab308\" stroke-width=\"2\"/><line x1=\"178\" y1=\"30\" x2=\"185\" y2=\"30\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"173\" y1=\"41\" x2=\"178\" y2=\"46\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"162\" y1=\"46\" x2=\"162\" y2=\"53\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"151\" y1=\"41\" x2=\"146\" y2=\"46\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"146\" y1=\"30\" x2=\"139\" y2=\"30\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"151\" y1=\"19\" x2=\"146\" y2=\"14\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"162\" y1=\"14\" x2=\"162\" y2=\"7\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"173\" y1=\"19\" x2=\"178\" y2=\"14\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><rect x=\"18\" y=\"96\" width=\"164\" height=\"24\" rx=\"6\" fill=\"#d97706\"/><circle cx=\"48\" cy=\"88\" r=\"14\" fill=\"#22c55e\"/><circle cx=\"100\" cy=\"88\" r=\"14\" fill=\"#22c55e\"/><circle cx=\"152\" cy=\"88\" r=\"14\" fill=\"#22c55e\"/></svg>",
      "alt": {
       "vi": "Luống rau trồng thưa đều để mọi lá đều đón ánh nắng.",
       "en": "Spaced vegetable rows so every leaf receives sunlight."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Trồng khoảng cách hợp lí giúp các lá không che khuất nhau, đón đủ ánh sáng để quang hợp.",
       "en": "Proper spacing keeps leaves from shading each other so they get enough light."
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
       "vi": "Ủ rơm giữ ấm gốc cây",
       "en": "Mulch roots with straw in cold"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"92\" y=\"40\" width=\"16\" height=\"68\" fill=\"#92400e\"/><circle cx=\"100\" cy=\"34\" r=\"22\" fill=\"#16a34a\"/><ellipse cx=\"100\" cy=\"108\" rx=\"46\" ry=\"14\" fill=\"#facc15\" stroke=\"#ca8a04\" stroke-width=\"2\"/></svg>",
      "alt": {
       "vi": "Gốc cây phủ lớp rơm vàng bảo vệ khỏi gió lạnh.",
       "en": "Tree base covered with golden straw mulch against cold wind."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Ủ ấm gốc cây giúp duy trì nhiệt độ phù hợp để quang hợp không bị ngừng trệ khi trời quá lạnh.",
       "en": "Mulching protects roots from cold so temperature stays suitable for photosynthesis."
      }
     },
     {
      "text": {
       "vi": "Che lưới đen ngày nắng gắt",
       "en": "Put shade netting in strong sun"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"162\" cy=\"26\" r=\"11\" fill=\"#fde047\" stroke=\"#eab308\" stroke-width=\"2\"/><line x1=\"177\" y1=\"26\" x2=\"184\" y2=\"26\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"173\" y1=\"37\" x2=\"178\" y2=\"42\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"162\" y1=\"41\" x2=\"162\" y2=\"48\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"151\" y1=\"37\" x2=\"146\" y2=\"42\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"147\" y1=\"26\" x2=\"140\" y2=\"26\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"151\" y1=\"15\" x2=\"146\" y2=\"10\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"162\" y1=\"11\" x2=\"162\" y2=\"4\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"173\" y1=\"15\" x2=\"178\" y2=\"10\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><rect x=\"26\" y=\"48\" width=\"148\" height=\"12\" rx=\"3\" fill=\"#334155\"/><line x1=\"34\" y1=\"60\" x2=\"34\" y2=\"116\" stroke=\"#475569\" stroke-width=\"3\"/><line x1=\"166\" y1=\"60\" x2=\"166\" y2=\"116\" stroke=\"#475569\" stroke-width=\"3\"/><circle cx=\"70\" cy=\"106\" r=\"12\" fill=\"#22c55e\"/><circle cx=\"100\" cy=\"106\" r=\"12\" fill=\"#22c55e\"/><circle cx=\"130\" cy=\"106\" r=\"12\" fill=\"#22c55e\"/></svg>",
      "alt": {
       "vi": "Giàn lưới đen che nắng gắt phía trên vườn rau.",
       "en": "Black shade net protecting a vegetable garden from harsh sun."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Che lưới giúp giảm cường độ ánh sáng quá mạnh làm cháy lá hoặc quá nóng.",
       "en": "Shade netting softens overly intense sunlight that can stress or scorch leaves."
      }
     },
     {
      "text": {
       "vi": "Đắp đất giữ ẩm mùa khô",
       "en": "Mound soil to hold moisture"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"100\" y1=\"98\" x2=\"100\" y2=\"38\" stroke=\"#15803d\" stroke-width=\"4\"/><ellipse cx=\"82\" cy=\"56\" rx=\"14\" ry=\"7\" fill=\"#22c55e\"/><ellipse cx=\"118\" cy=\"50\" rx=\"14\" ry=\"7\" fill=\"#22c55e\"/><path d=\"M36,118 Q100,74 164,118 Z\" fill=\"#92400e\" stroke=\"#78350f\" stroke-width=\"2\"/><circle cx=\"76\" cy=\"106\" r=\"4\" fill=\"#38bdf8\"/><circle cx=\"122\" cy=\"104\" r=\"4\" fill=\"#38bdf8\"/></svg>",
      "alt": {
       "vi": "Gốc cây được vun đất ẩm kín quanh rễ.",
       "en": "Plant base mounded with moist soil around the roots."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Giữ ẩm đất giúp rễ hút đủ nước liên tục cho quá trình quang hợp ở lá.",
       "en": "Keeping soil moist lets roots supply water steadily for photosynthesis."
      }
     },
     {
      "text": {
       "vi": "Làm nhà kính ấm mùa đông",
       "en": "Use warm greenhouses in winter"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"32,118 32,64 100,26 168,64 168,118\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><line x1=\"100\" y1=\"26\" x2=\"100\" y2=\"118\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/><circle cx=\"68\" cy=\"106\" r=\"11\" fill=\"#22c55e\"/><circle cx=\"100\" cy=\"106\" r=\"11\" fill=\"#22c55e\"/><circle cx=\"132\" cy=\"106\" r=\"11\" fill=\"#22c55e\"/></svg>",
      "alt": {
       "vi": "Nhà kính trồng rau xanh ấm áp giữa trời đông.",
       "en": "Greenhouse sheltering green vegetables during winter."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Nhà kính giữ nhiệt độ ổn định ấm áp giúp cây quang hợp tốt trong mùa đông.",
       "en": "Greenhouses maintain warm temperatures so crops photosynthesise well in winter."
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
   "vi": "Bên trong một nhà kính sáng rực với các luống rau xanh tốt nằm dưới dàn đèn chiếu sáng treo cao.",
   "en": "Inside a bright glass greenhouse with rows of green leafy vegetables growing under glowing overhead lamps."
  }
 },
 {
  "q": "p-soil-error",
  "img": "potted-sapling-full-soil",
  "h": 225,
  "alt": {
   "vi": "Một cây non tán lá xanh tốt trồng trong chậu đất nung đầy ắp đất nâu đặt ngoài sân nắng.",
   "en": "A lush green sapling growing in a terracotta pot filled to the rim with dark brown soil on a sunny terrace."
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
