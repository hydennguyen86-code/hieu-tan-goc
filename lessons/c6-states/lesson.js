/* [Opus] c6-states - Các thể của chất và sự chuyển thể (KHTN 6 Bài 10, Chương II Chất quanh ta). Original text and drawings.
 * Picture conventions (tests can count them):
 *   class="particle p-solid|p-liquid|p-gas"  one particle of the particle model (drawn by the lab's draw.box)
 *   class="pbox"   one box of particles: every box in this lesson holds exactly 12 particles
 *   class="vessel" glass outline · class="water" liquid water · class="ice" ice · class="bubble" bubble in boiling water
 *   class="vap"    one dashed ring = water vapour (cannot be seen) · class="drop" one visible drop · class="mist" white mist
 *   class="cyc-arrow" data-from/data-to/data-name: one arrow of the change-of-state diagram
 * The particle boxes, the jar and the temperature graph reuse lessons/c6-states/widgets.js, so the lesson and the lab match.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var M = KL.widgets['c6-states/heat-lab'].model, D = M.draw;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', RED = '#b91c1c', TEAL = '#0d9488', PURPLE = '#7c3aed', AMBER = '#b45309', GLASS = '#475569';
  var WATER = '#7dd3fc', ICE = '#e0f2fe', ICE_LINE = '#38bdf8';

  function n1(v) { return +v.toFixed(1); }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function lab(x, y, vi, en, color, size, weight) { return T(x, y, vi, en, { size: size || 18, weight: weight || 700, fill: color || INK }); }
  function arrow(x1, y1, x2, y2, color, w) { return KL.svg.arrow(x1, y1, x2, y2, color || MUTED, w || 4); }
  function S(counts) { return { solid: counts[0], liquid: counts[1], gas: counts[2] }; }

  /* ---------- small drawings ---------- */
  function hotplate(cx, y, w) {
    var s = '<rect x="' + (cx - w / 2) + '" y="' + y + '" width="' + w + '" height="16" rx="4" fill="#334155"/>';
    for (var i = 0; i < 4; i++) s += '<line x1="' + n1(cx - w / 2 + 14 + i * (w - 28) / 3) + '" y1="' + (y + 5) + '" x2="' + n1(cx - w / 2 + 14 + i * (w - 28) / 3) + '" y2="' + (y + 11) + '" stroke="#f87171" stroke-width="4" stroke-linecap="round"/>';
    return s;
  }
  function beaker(x, b, w, h) {   // open straight beaker, bottom at b
    return '<path class="vessel" d="M' + (x - 4) + ',' + (b - h) + ' L' + x + ',' + (b - h + 4) + ' L' + x + ',' + b + ' L' + (x + w) + ',' + b + ' L' + (x + w) + ',' + (b - h + 4) + ' L' + (x + w + 4) + ',' + (b - h) + '" fill="none" stroke="' + GLASS + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>';
  }
  function water(x, b, w, level) {
    return '<rect class="water" x="' + (x + 2) + '" y="' + (b - level) + '" width="' + (w - 4) + '" height="' + (level - 2) + '" fill="' + WATER + '" fill-opacity="0.75"/>' +
      '<line x1="' + (x + 2) + '" y1="' + (b - level) + '" x2="' + (x + w - 2) + '" y2="' + (b - level) + '" stroke="#0369a1" stroke-width="3"/>';
  }
  function iceCube(x, y, s) {
    return '<rect class="ice" x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" rx="' + n1(s * 0.18) + '" fill="' + ICE + '" stroke="' + ICE_LINE + '" stroke-width="2.5"/>' +
      '<path d="M' + n1(x + s * 0.22) + ',' + n1(y + s * 0.62) + ' L' + n1(x + s * 0.22) + ',' + n1(y + s * 0.25) + ' L' + n1(x + s * 0.5) + ',' + n1(y + s * 0.25) + '" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function drop(x, y, r) {   // one visible drop, point up
    return '<path class="drop" d="M' + x + ',' + n1(y - r * 1.7) + ' C' + n1(x + r) + ',' + n1(y - r * 0.4) + ' ' + n1(x + r) + ',' + n1(y + r) + ' ' + x + ',' + n1(y + r) +
      ' C' + n1(x - r) + ',' + n1(y + r) + ' ' + n1(x - r) + ',' + n1(y - r * 0.4) + ' ' + x + ',' + n1(y - r * 1.7) + ' Z" fill="#38bdf8" stroke="#0369a1" stroke-width="1.5"/>';
  }
  function mist(cx, cy, k) {   // one white cloud of tiny drops
    var s = '<g class="mist">', P = [[-34, 6, 18], [-14, -6, 22], [10, -8, 22], [32, 4, 18], [0, 10, 20], [-24, 14, 14], [24, 14, 14]];
    P.forEach(function (p) { s += '<circle cx="' + n1(cx + p[0] * k) + '" cy="' + n1(cy + p[1] * k) + '" r="' + n1(p[2] * k) + '" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>'; });
    P.forEach(function (p) { s += '<circle cx="' + n1(cx + p[0] * k) + '" cy="' + n1(cy + p[1] * k) + '" r="' + n1(p[2] * k - 2) + '" fill="#ffffff"/>'; });
    return s + '</g>';
  }
  function sun(x, y, r) {
    var s = '';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      s += '<line x1="' + n1(x + Math.cos(a) * (r + 5)) + '" y1="' + n1(y + Math.sin(a) * (r + 5)) + '" x2="' + n1(x + Math.cos(a) * (r + 12)) + '" y2="' + n1(y + Math.sin(a) * (r + 12)) + '" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>';
    }
    return s + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fbbf24" stroke="#f59e0b" stroke-width="3"/>';
  }
  /** syringe standing on its sealed tip: barrel x..x+w, from y top to b; plunger face at py; fill 'water' | 'air' */
  function syringe(x, top, b, w, py, fill, oldPy) {
    var s = '';
    if (fill === 'water') s += '<rect class="water" x="' + (x + 3) + '" y="' + py + '" width="' + (w - 6) + '" height="' + (b - py) + '" fill="' + WATER + '" fill-opacity="0.8"/>';
    if (fill === 'air') {
      var rows = Math.max(2, Math.round((b - py) / 12));
      for (var i = 0; i < rows; i++) for (var j = 0; j < 3; j++) s += '<circle cx="' + n1(x + w * (0.25 + 0.25 * j) + (i % 2 ? 4 : -4)) + '" cy="' + n1(py + 7 + i * (b - py - 12) / Math.max(1, rows - 1)) + '" r="3" fill="#a78bfa"/>';
    }
    if (oldPy) s += '<line x1="' + (x - 8) + '" y1="' + oldPy + '" x2="' + (x + w + 8) + '" y2="' + oldPy + '" stroke="' + MUTED + '" stroke-width="2" stroke-dasharray="4 4"/>';
    s += '<rect x="' + x + '" y="' + top + '" width="' + w + '" height="' + (b - top) + '" rx="4" fill="none" stroke="' + GLASS + '" stroke-width="3.5"/>';
    s += '<rect x="' + (x + w / 2 - 6) + '" y="' + b + '" width="12" height="10" fill="' + GLASS + '"/>';   // the sealed tip
    s += '<rect x="' + (x + 3) + '" y="' + (py - 7) + '" width="' + (w - 6) + '" height="7" fill="#1e293b"/>';   // plunger face
    s += '<rect x="' + (x + w / 2 - 3) + '" y="' + (py - 34) + '" width="6" height="27" fill="#64748b"/>';
    s += '<rect x="' + (x + w / 2 - 20) + '" y="' + (py - 40) + '" width="40" height="7" rx="3" fill="#1e293b"/>';
    return s;
  }
  function particleRing(cx, cy, R, k, r) {
    var s = '';
    for (var i = 0; i < k; i++) {
      var a = i / k * Math.PI * 2;
      s += D.dot(cx + R * Math.cos(a), cy + R * Math.sin(a), r, 'liquid');
    }
    return s;
  }

  /* ---------- hook: crushed ice heated, the thermometer reads ? ---------- */
  var figHook = card(
    hotplate(150, 196, 170) +
    '<rect x="96" y="104" width="108" height="86" fill="' + WATER + '" fill-opacity="0.55"/>' +
    [[100, 112, 26], [128, 120, 24], [154, 110, 26], [178, 124, 22], [108, 146, 24], [140, 150, 26], [170, 154, 24], [116, 172, 16], [154, 176, 14]].map(function (c) { return iceCube(c[0], c[1], c[2]); }).join('') +
    beaker(94, 192, 112, 120) +
    '<rect x="178" y="22" width="14" height="150" rx="7" fill="#ffffff" stroke="' + GLASS + '" stroke-width="3"/>' +
    '<rect x="182" y="120" width="6" height="52" fill="#ef4444"/><circle cx="185" cy="172" r="10" fill="#ef4444" stroke="' + GLASS + '" stroke-width="3"/>' +
    '<rect x="252" y="56" width="120" height="70" rx="14" fill="#ffffff" stroke="' + INK + '" stroke-width="3"/>' +
    '<path d="M252,98 L196,112 L252,112 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/><rect x="253" y="99" width="8" height="12" fill="#ffffff"/>' +
    '<text x="312" y="104" text-anchor="middle" font-size="36" font-weight="900" fill="' + RED + '">? °C</text>' +
    lab(312, 166, 'đá đang tan', 'ice is melting', BLUE, 18), 230);

  /* ---------- chain A: the three states ---------- */
  var COLS = [70, 200, 330];
  function heads(names) {
    return names.map(function (n, i) { return lab(COLS[i], 28, n[0], n[1], n[2], 20, 800); }).join('');
  }
  var HEADS = [['Rắn', 'Solid', AMBER], ['Lỏng', 'Liquid', TEAL], ['Khí', 'Gas', PURPLE]];
  function closedJar(cx, b) {
    return '<path class="vessel" d="M' + (cx - 45) + ',' + (b - 96) + ' L' + (cx - 45) + ',' + b + ' L' + (cx + 45) + ',' + b + ' L' + (cx + 45) + ',' + (b - 96) + '" fill="none" stroke="' + GLASS + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<rect x="' + (cx - 51) + '" y="' + (b - 104) + '" width="102" height="9" rx="3" fill="' + GLASS + '"/>';
  }
  var GASDOTS = [[-32, -82], [-8, -86], [18, -80], [34, -88], [-24, -64], [4, -60], [28, -66], [-36, -44], [-12, -40], [14, -46], [36, -38], [-28, -20], [-2, -16], [22, -22], [-36, -8], [36, -10]];
  var figShape = card(heads(HEADS) +
    '<rect x="44" y="124" width="52" height="42" rx="3" fill="#d6a76c" stroke="#92400e" stroke-width="2.5"/>' + closedJar(70, 168) +
    '<rect class="water" x="157" y="128" width="86" height="38" fill="' + WATER + '" fill-opacity="0.8"/><line x1="157" y1="128" x2="243" y2="128" stroke="#0369a1" stroke-width="3"/>' + closedJar(200, 168) +
    GASDOTS.map(function (p) { return '<circle cx="' + (330 + p[0]) + '" cy="' + (168 + p[1]) + '" r="4" fill="#a78bfa"/>'; }).join('') + closedJar(330, 168) +
    lab(70, 192, 'giữ hình dạng', 'keeps its shape', INK, 18) + lab(200, 192, 'theo đáy bình', 'fills the bottom', INK, 18) + lab(330, 192, 'đầy cả bình', 'fills the jar', INK, 18), 220);

  var figSquash = card(heads(HEADS) +
    '<rect x="42" y="96" width="56" height="56" rx="4" fill="#d6a76c" stroke="#92400e" stroke-width="2.5"/>' +
    arrow(12, 124, 36, 124, RED, 4) + arrow(128, 124, 104, 124, RED, 4) +
    syringe(182, 96, 166, 36, 106, 'water') + arrow(236, 66, 236, 92, RED, 4) +
    syringe(312, 96, 166, 36, 138, 'air', 106) + arrow(366, 66, 366, 104, RED, 4) +
    lab(70, 192, 'rất khó nén', 'barely squashes', INK, 18) + lab(200, 192, 'khó nén', 'hard to squash', INK, 18) + lab(330, 192, 'dễ bị nén', 'easy to squash', INK, 18), 220);

  var figFlow = card(heads(HEADS) +
    '<line x1="10" y1="150" x2="390" y2="150" stroke="' + GLASS + '" stroke-width="3"/>' +
    '<path d="M44,150 C40,128 56,110 76,112 C96,112 104,130 98,150 Z" fill="#94a3b8" stroke="#475569" stroke-width="2.5"/>' +
    '<g transform="rotate(-50 182 92)"><path class="vessel" d="M164,70 L168,114 L196,114 L200,70" fill="#ffffff" stroke="' + GLASS + '" stroke-width="3.5" stroke-linejoin="round"/></g>' +
    '<path class="water" d="M198,96 C204,110 206,126 206,146 L196,146 C198,128 196,112 192,100 Z" fill="' + WATER + '"/>' +
    '<path class="water" d="M150,150 C150,143 178,141 206,141 C236,141 262,143 262,150 Z" fill="' + WATER + '" stroke="#0369a1" stroke-width="2"/>' +
    '<path d="M300,128 L360,128 C360,146 348,150 330,150 C312,150 300,146 300,128 Z" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/>' +
    [0, 1, 2].map(function (i) { var x = 314 + i * 16; return '<path d="M' + x + ',120 q-5,-8 0,-16 q5,-8 0,-16" fill="none" stroke="' + PURPLE + '" stroke-width="3" stroke-linecap="round"/>'; }).join('') +
    arrow(302, 92, 284, 74, PURPLE, 3) + arrow(330, 82, 330, 62, PURPLE, 3) + arrow(358, 92, 376, 74, PURPLE, 3) + arrow(366, 120, 388, 120, PURPLE, 3) + arrow(294, 120, 272, 120, PURPLE, 3) +
    lab(70, 192, 'không chảy', 'does not flow', INK, 18) + lab(200, 192, 'chảy tràn', 'pours and spreads', INK, 18) + lab(330, 192, 'lan mọi hướng', 'spreads every way', INK, 18), 220);

  /* ---------- chain B: the particle model (every box: exactly 12 particles) ---------- */
  var figBoxes = card(
    D.box(14, 20, 8, S([12, 0, 0])) + D.box(144, 20, 8, S([0, 12, 0])) + D.box(274, 20, 8, S([0, 0, 12])) +
    lab(70, 162, 'Rắn', 'Solid', AMBER, 20, 800) + lab(200, 162, 'Lỏng', 'Liquid', TEAL, 20, 800) + lab(330, 162, 'Khí', 'Gas', PURPLE, 20, 800) +
    lab(200, 208, 'mỗi ô 12 hạt', '12 particles in each box', MUTED, 18, 600), 230);
  function zoomCard(counts, color, a, b) {
    return card(D.box(18, 22, 12, S(counts), { motion: true }) +
      lab(296, 82, a[0], a[1], color, 19, 800) + lab(296, 152, b[0], b[1], color, 19, 800), 220);
  }
  var figSolidZoom = zoomCard([12, 0, 0], AMBER, ['xếp khít, trật tự', 'packed in order'], ['rung tại chỗ', 'shake in place']);
  var figLiquidZoom = zoomCard([0, 12, 0], TEAL, ['gần nhau, lộn xộn', 'close, no order'], ['trượt lên nhau', 'slide past each other']);
  var figGasZoom = zoomCard([0, 0, 12], PURPLE, ['rất xa nhau', 'far apart'], ['bay tự do', 'fly about freely']);

  /* ---------- chain C: changes of state ---------- */
  var figMeltFreeze = card(
    D.box(20, 24, 6, S([12, 0, 0])) + D.box(296, 24, 6, S([0, 12, 0])) +
    lab(200, 40, 'nóng chảy', 'melting', RED, 19, 800) +
    '<g class="cyc-arrow" data-from="solid" data-to="liquid" data-name="melting">' + arrow(118, 72, 282, 72, RED, 5) + '</g>' +
    '<g class="cyc-arrow" data-from="liquid" data-to="solid" data-name="freezing">' + arrow(282, 120, 118, 120, BLUE, 5) + '</g>' +
    lab(200, 103, '0 °C', '0 °C', INK, 20, 800) +
    lab(200, 146, 'đông đặc', 'freezing', BLUE, 19, 800) +
    lab(62, 132, 'rắn', 'solid', AMBER, 18, 800) + lab(338, 132, 'lỏng', 'liquid', TEAL, 18, 800) +
    iceCube(46, 168, 34) +
    '<path class="water" d="M296,198 C296,186 320,182 340,182 C362,182 384,186 384,198 Z" fill="' + WATER + '" stroke="#0369a1" stroke-width="2"/>', 220);

  var figEvaporate = card(
    sun(42, 44, 18) +
    '<ellipse class="water" cx="110" cy="160" rx="78" ry="14" fill="' + WATER + '" stroke="#0369a1" stroke-width="2"/>' +
    D.vap(84, 132) + D.vap(122, 114) + D.vap(98, 92) + D.vap(140, 80) +
    arrow(112, 66, 112, 40, MUTED, 3) +
    lab(110, 196, 'vũng nước khô dần', 'a puddle dries up', INK, 18) +
    D.box(262, 22, 9, S([0, 11, 1]), { motion: true }) +
    lab(325, 178, 'hạt rời mặt nước', 'leaving the surface', TEAL, 18, 700), 220);

  var BUB = [[66, 162, 7], [98, 150, 9], [130, 166, 6], [82, 128, 6], [118, 120, 8], [140, 140, 5], [60, 110, 5]];
  var figBoil = card(
    hotplate(100, 196, 150) +
    water(40, 192, 120, 100) +
    BUB.map(function (b) { return '<circle class="bubble" cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>'; }).join('') +
    beaker(40, 192, 120, 128) +
    D.vap(70, 76) + D.vap(104, 70) + D.vap(136, 78) +
    lab(100, 40, '100 °C', '100 °C', RED, 24, 900) +
    '<line x1="124" y1="118" x2="236" y2="102" stroke="' + INK + '" stroke-width="2" stroke-dasharray="5 4"/>' +
    '<circle cx="306" cy="104" r="78" fill="#bae6fd" stroke="' + INK + '" stroke-width="3"/>' +
    particleRing(306, 104, 60, 14, 8) +
    '<circle cx="306" cy="104" r="40" fill="#ffffff" stroke="#0369a1" stroke-width="3"/>' +
    D.dot(290, 90, 8, 'gas') + D.dot(322, 98, 8, 'gas') + D.dot(302, 122, 8, 'gas') +
    lab(306, 208, 'bọt chứa hơi nước', 'bubbles hold water vapour', BLUE, 18, 800), 236);

  var figCondense = card(
    '<path class="water" d="M38,96 L136,96 L130,172 L44,172 Z" fill="' + WATER + '" fill-opacity="0.75"/>' +
    iceCube(50, 90, 26) + iceCube(84, 88, 28) + iceCube(64, 120, 22) +
    '<path class="vessel" d="M30,60 L44,174 L130,174 L144,60" fill="none" stroke="' + GLASS + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>' +
    [[26, 92], [30, 122], [34, 150], [23, 70], [148, 84], [145, 112], [141, 140], [150, 62]].map(function (p) { return drop(p[0], p[1], 5); }).join('') +
    lab(88, 204, 'giọt đọng ngoài cốc', 'drops outside the glass', BLUE, 18, 800) +
    hotplate(300, 170, 140) +
    '<path class="vessel" d="M242,116 L246,166 L354,166 L358,116 Z" fill="#cbd5e1" stroke="' + GLASS + '" stroke-width="3.5" stroke-linejoin="round"/>' +
    '<line x1="232" y1="116" x2="368" y2="116" stroke="' + GLASS + '" stroke-width="5" stroke-linecap="round"/>' +
    D.vap(276, 102) + D.vap(304, 96) + D.vap(330, 104) +
    mist(302, 52, 0.95) +
    lab(300, 210, 'làn trắng: giọt nước', 'white mist: tiny drops', BLUE, 18, 800), 230);

  /* the change-of-state diagram: solid ⇄ liquid ⇄ gas with the four names */
  function cycle(opts) {
    opts = opts || {};
    var r = opts.r || 4, W = 14 * r, X = opts.x || [10, 172, 334], by = opts.by || 86, mid = by + W / 2;
    var top = by - 14, bot = by + W + 14, s = '';
    s += D.box(X[0], by, r, S([12, 0, 0])) + D.box(X[1], by, r, S([0, 12, 0])) + D.box(X[2], by, r, S([0, 0, 12]));
    var g1a = X[0] + W + 8, g1b = X[1] - 8, g2a = X[1] + W + 8, g2b = X[2] - 8, c1 = (g1a + g1b) / 2, c2 = (g2a + g2b) / 2;
    s += '<g class="cyc-arrow" data-from="solid" data-to="liquid" data-name="melting">' + arrow(g1a, top, g1b, top, RED, 5) + '</g>';
    s += '<g class="cyc-arrow" data-from="liquid" data-to="gas" data-name="vaporisation">' + arrow(g2a, top, g2b, top, RED, 5) + '</g>';
    s += '<g class="cyc-arrow" data-from="liquid" data-to="solid" data-name="freezing">' + arrow(g1b, bot, g1a, bot, BLUE, 5) + '</g>';
    s += '<g class="cyc-arrow" data-from="gas" data-to="liquid" data-name="condensation">' + arrow(g2b, bot, g2a, bot, BLUE, 5) + '</g>';
    s += lab(c1, top - 30, 'nóng chảy', 'melting', RED, 18, 800) + lab(c2, top - 30, 'hoá hơi', 'vaporisation', RED, 18, 800);
    s += lab(c1, bot + 26, 'đông đặc', 'freezing', BLUE, 18, 800) + lab(c2, bot + 26, 'ngưng tụ', 'condensation', BLUE, 18, 800);
    s += lab(c1, mid + 6, '0 °C', '0 °C', INK, 18, 800) + lab(c2, mid + 6, '100 °C', '100 °C', INK, 18, 800);
    return s;
  }
  var figCycle = card(
    cycle({ by: 70 }) +
    lab(38, 212, 'rắn', 'solid', AMBER, 18, 800) + lab(200, 212, 'lỏng', 'liquid', TEAL, 18, 800) + lab(362, 212, 'khí', 'gas', PURPLE, 18, 800), 240);

  /* heating curve, drawn from the lab's model (the same graph as in the lab) */
  var figCurve = M.graphSvg(M.heatingCurve(M.MAXQ), { labels: true, now: false });

  /* ---------- summary map ---------- */
  var mapPic = card(
    lab(200, 26, 'Ba thể của chất', 'Three states of matter', INK, 20, 800) +
    cycle({ r: 4.5, x: [28, 168, 308], by: 112 }) +
    '<line x1="20" y1="246" x2="380" y2="246" stroke="#cbd5e1" stroke-width="2"/>' +
    lab(59.5, 272, 'Rắn', 'Solid', AMBER, 20, 800) + lab(199.5, 272, 'Lỏng', 'Liquid', TEAL, 20, 800) + lab(339.5, 272, 'Khí', 'Gas', PURPLE, 20, 800) +
    lab(59.5, 314, 'giữ hình dạng', 'keeps its shape', INK, 18) + lab(59.5, 350, 'rất khó nén', 'barely squashes', INK, 18) +
    lab(199.5, 314, 'theo vật chứa', 'takes its shape', INK, 18) + lab(199.5, 350, 'khó nén', 'hard to squash', INK, 18) +
    lab(339.5, 314, 'đầy vật chứa', 'fills the jar', INK, 18) + lab(339.5, 350, 'dễ bị nén', 'easy to squash', INK, 18), 376);

  KL.registerLesson({
    id: 'c6-states',
    version: 5,
    minutes: 35,
    summary: { vi: 'Vì sao đá đang tan thì nhiệt độ đứng yên? Nhìn vào các hạt nhỏ xíu, con sẽ hiểu rắn, lỏng, khí và các lần nước đổi thể.', en: 'Why does the temperature stop rising while ice melts? Look at the tiny particles to understand solid, liquid, gas and how water changes state.' },

    terms: [
      { vi: 'thể rắn', en: 'solid' },
      { vi: 'thể lỏng', en: 'liquid' },
      { vi: 'thể khí (thể hơi)', en: 'gas (vapour)' },
      { vi: 'khả năng chịu nén', en: 'how easily it can be squashed (compressibility)' },
      { vi: 'sự nóng chảy', en: 'melting', note: { vi: 'rắn → lỏng', en: 'solid → liquid' } },
      { vi: 'sự đông đặc', en: 'freezing (solidifying)', note: { vi: 'lỏng → rắn', en: 'liquid → solid' } },
      { vi: 'sự hoá hơi', en: 'vaporisation', note: { vi: 'lỏng → hơi; gồm sự bay hơi và sự sôi', en: 'liquid → vapour; includes evaporation and boiling' } },
      { vi: 'sự bay hơi', en: 'evaporation', note: { vi: 'hoá hơi chỉ ở mặt chất lỏng, ở mọi nhiệt độ', en: 'vaporisation only at the surface, at any temperature' } },
      { vi: 'sự sôi', en: 'boiling', note: { vi: 'hoá hơi cả ở mặt và trong lòng chất lỏng', en: 'vaporisation at the surface and inside the liquid' } },
      { vi: 'sự ngưng tụ', en: 'condensation', note: { vi: 'hơi → lỏng', en: 'vapour → liquid' } },
      { vi: 'nhiệt độ nóng chảy', en: 'melting point' },
      { vi: 'nhiệt độ sôi', en: 'boiling point' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Lớp Học Trực Quan', verified: '2026-12-16',
        title: { vi: 'Giọt nước trên nắp nồi và 5 quá trình chuyển thể', en: 'Pot lid droplets and 5 phase changes of matter' },
        url: 'https://www.youtube.com/watch?v=AE_pcuCGSa4' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Đặc điểm ba thể rắn, lỏng, khí và mô hình hạt', en: 'Solid, liquid, gas properties and particle model' },
        url: 'https://www.youtube.com/watch?v=Usr28iz6p1M' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Nóng chảy, đông đặc, bay hơi, ngưng tụ và sự sôi', en: 'Melting, freezing, evaporation, condensation, boiling' },
        url: 'https://www.youtube.com/watch?v=B3V2X1k488A' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Video tiếng Anh: mô hình hạt của chất rắn, lỏng, khí', en: 'English videos: the particle model of solids, liquids and gases' },
        url: search('states of matter particle model solids liquids gases for kids') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Cùng bố mẹ, con bỏ nước đá đập nhỏ vào một cốc thuỷ tinh chịu nhiệt rồi đặt lên bếp điện đun nhỏ. Con cắm nhiệt kế vào giữa đá và nhìn số chỉ trong lúc đá tan dần.', en: 'With a parent, you put crushed ice in a heat-proof glass and warm it gently on an electric hot plate. You push a thermometer into the middle of the ice and watch it while the ice slowly melts.' },
        figure: { svg: figHook,
          alt: { vi: 'Cốc thuỷ tinh đầy đá vụn đặt trên bếp điện, có nhiệt kế cắm vào giữa. Bên cạnh là ô hỏi: bao nhiêu độ C?', en: 'A glass of crushed ice on an electric hot plate with a thermometer in the middle. A bubble asks: how many degrees C?' } },
        prompt: { vi: 'Trong lúc đá đang tan, nhiệt kế chỉ thế nào?', en: 'While the ice is melting, what does the thermometer show?' },
        options: [
          { text: { vi: 'Số chỉ tăng đều, vì bếp vẫn cấp nhiệt liên tục', en: 'It rises steadily, because the hot plate keeps giving heat' } },
          { text: { vi: 'Số chỉ đứng ở 0 °C cho tới khi đá tan hết', en: 'It stays at 0 °C until all the ice has melted' } },
          { text: { vi: 'Số chỉ giảm dần, vì đá tan lấy hết hơi ấm', en: 'It slowly falls, because melting ice soaks up all the warmth' } }
        ],
        answer: 1,
        reveal: { vi: 'Suốt lúc đá đang tan, nhiệt kế đứng ở **0 °C**, dù bếp vẫn đun. Nhiệt đun vào lúc này dùng để chuyển nước đá sang thể lỏng. Tan hết, nhiệt độ mới tăng tiếp. Khi nước sôi cũng vậy: nhiệt độ đứng ở **100 °C**.', en: 'All the time the ice is melting, the thermometer stays at **0 °C**, even though the plate keeps heating. The heat now goes into turning ice into liquid. Only when all of it has melted does the temperature rise again. Boiling water does the same: it stays at **100 °C**.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Đây là **lò nhiệt**. Trong bình kín có nước đá ở −20 °C; ô giữa vẽ nước thành 12 hạt. Bấm “Đun nóng” hoặc “Làm lạnh” từng lần một. Nhìn nhiệt kế, các hạt và đồ thị.', en: 'This is the **heat lab**. A closed jar holds ice at −20 °C; the middle box draws the water as 12 particles. Press “Heat” or “Cool” one step at a time. Watch the thermometer, the particles and the graph.' },
        widget: 'c6-states/heat-lab',
        tasks: [
          { id: 'plateau', auto: true, text: { vi: 'Đun nước đá tới khi nó nóng chảy. Trong lúc đá đang tan, con bấm đun mà nhiệt độ có tăng không?', en: 'Heat the ice until it melts. While it is melting, does pressing “Heat” raise the temperature?' } },
          { id: 'evaporate', auto: true, text: { vi: 'Đun nước lỏng tới 50 °C. Có hạt nào rời mặt nước khi nước chưa sôi không?', en: 'Heat the liquid to 50 °C. Does any particle leave the surface before the water boils?' } },
          { id: 'boil', auto: true, text: { vi: 'Đun tới khi nước sôi rồi đun thêm. Đồ thị lúc sôi trông thế nào?', en: 'Heat until the water boils, then keep heating. What does the graph look like while it boils?' } },
          { id: 'gas', auto: true, text: { vi: 'Đun tới khi cả 12 hạt thành hơi. So với lúc là nước đá, các hạt cách nhau thế nào?', en: 'Heat until all 12 particles are vapour. Compared with the ice, how far apart are they?' } },
          { id: 'cool', auto: true, text: { vi: 'Bây giờ bấm “Làm lạnh”. Hơi nước chuyển về thể gì? Lời nhắn gọi quá trình đó là gì?', en: 'Now press “Cool”. What state does the vapour turn into? What does the message call it?' } }
        ],
        phet: {
          sim: 'states-of-matter-basics', locale: 'vi',
          title: { vi: 'Các thể của chất: cơ bản', en: 'States of Matter: Basics' },
          task: { vi: 'Mở màn đầu tiên (các thể). Chọn nước, bấm lần lượt rắn, lỏng, khí và xem các hạt xếp thế nào. Rồi dùng cần đun nóng, làm lạnh ở dưới bình để nước tự chuyển thể.', en: 'Open the first screen (States). Choose water, press solid, liquid and gas in turn and see how the particles are arranged. Then use the heat/cool lever under the container to make the water change state.' }
        }
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Ở lò nhiệt, con thấy nhiệt độ đứng yên lúc đá tan và lúc nước sôi. Muốn hiểu vì sao, trước hết hãy xem ba thể rắn, lỏng, khí khác nhau thế nào.', en: 'In the lab you saw the temperature stand still while ice melted and while water boiled. To see why, first look at how solid, liquid and gas differ.' } },
          { type: 'chain', title: { vi: 'Ba thể của chất', en: 'The three states of matter' }, items: [
            { svg: figShape, alt: { vi: 'Ba bình kín giống nhau. Bình 1 có khối gỗ vuông nằm ở đáy. Bình 2 có nước phủ kín phần đáy. Bình 3 có chất khí (tô màu tím) chiếm đầy cả bình.', en: 'Three identical closed jars. Jar 1 has a square wooden block on the bottom. Jar 2 has water covering the bottom. Jar 3 has a gas (coloured purple) filling the whole jar.' },
              text: { vi: 'Chất rắn có hình dạng cố định. Chất lỏng có hình dạng của phần bình chứa nó. Chất khí chiếm đầy cả bình.', en: 'A solid has a fixed shape. A liquid takes the shape of the part of the jar it fills. A gas fills the whole jar.' } },
            { svg: figSquash, alt: { vi: 'Hai tay ép khối gỗ nhưng gỗ không lún. Xi-lanh bịt kín đựng nước: ấn pít-tông, pít-tông gần như không xuống. Xi-lanh bịt kín đựng không khí: pít-tông xuống thấp hơn hẳn vạch cũ.', en: 'Two hands squeeze a wooden block but it does not give. A sealed syringe of water: pushing the plunger, it hardly moves. A sealed syringe of air: the plunger goes well below its old mark.' },
              text: { vi: 'Bịt kín xi-lanh rồi ấn pít-tông: xi-lanh nước gần như không xuống, xi-lanh không khí xuống dễ dàng. Ép khối gỗ cũng không lún.', en: 'Seal a syringe and push: with water it hardly moves, with air it goes down easily. Squeezing a wooden block does nothing.' } },
            { svg: figFlow, alt: { vi: 'Hòn đá nằm yên trên bàn. Nước rót từ cốc nghiêng chảy tràn thành vũng trên bàn. Mùi thơm từ bát thức ăn lan ra mọi hướng.', en: 'A stone sits still on a table. Water poured from a tipped cup spreads into a puddle. The smell from a bowl of food spreads in every direction.' },
              text: { vi: 'Chất rắn không tự chảy. Chất lỏng rót được, chảy tràn trên bàn. Chất khí lan mọi hướng: mùi thức ăn bay khắp nhà.', en: 'A solid does not flow by itself. A liquid can be poured and spreads over the table. A gas spreads in every direction: the smell of food fills the house.' } }
          ] },
          { type: 'chain', title: { vi: 'Nhìn vào các hạt', en: 'Look at the particles' }, items: [
            { svg: figBoxes, alt: { vi: 'Ba ô, mỗi ô 12 hạt. Ô rắn: các hạt xếp khít thành hàng. Ô lỏng: các hạt gần nhau nhưng lộn xộn, nằm ở đáy. Ô khí: các hạt ở rất xa nhau, rải khắp ô.', en: 'Three boxes, 12 particles each. Solid: packed tightly in rows. Liquid: close together but jumbled, on the bottom. Gas: far apart, spread through the whole box.' },
              text: { vi: 'Mọi chất gồm những hạt vô cùng nhỏ, mắt không thấy. Vẽ mỗi hạt là một viên bi: mỗi ô đúng 12 hạt.', en: 'All matter is made of extremely tiny particles, too small to see. Draw each one as a ball: each box has exactly 12.' } },
            { svg: figSolidZoom, alt: { vi: 'Ô thể rắn phóng to: 12 hạt xếp khít thành hàng, hàng trên có dấu rung.', en: 'The solid box enlarged: 12 particles packed in rows; the top row has shake marks.' },
              text: { vi: 'Thể rắn: hạt xếp khít, trật tự, chỉ rung quanh chỗ cố định. Vì vậy vật rắn giữ hình dạng, rất khó nén.', en: 'Solid: particles packed in order, only shaking about fixed places. So a solid keeps its shape and is very hard to squash.' } },
            { svg: figLiquidZoom, alt: { vi: 'Ô thể lỏng phóng to: 12 hạt nằm sát nhau ở đáy nhưng không thành hàng, vài hạt có mũi tên trượt sang bên.', en: 'The liquid box enlarged: 12 particles close together on the bottom but not in rows; some have arrows sliding sideways.' },
              text: { vi: 'Thể lỏng: hạt vẫn gần nhau nhưng không ở chỗ cố định, trượt lên nhau được. Vì vậy chất lỏng chảy được.', en: 'Liquid: particles still close, but not in fixed places; they slide past each other. So a liquid can flow.' } },
            { svg: figGasZoom, alt: { vi: 'Ô thể khí phóng to: 12 hạt ở rất xa nhau, mỗi hạt có mũi tên bay về một hướng.', en: 'The gas box enlarged: 12 particles far apart, each with an arrow pointing a different way.' },
              text: { vi: 'Thể khí: hạt ở rất xa nhau, bay tự do khắp bình. Giữa các hạt nhiều khoảng trống nên khí dễ bị nén.', en: 'Gas: particles far apart, flying freely all over the jar. There is lots of empty space between them, so a gas is easy to squash.' } }
          ] },
          { type: 'callout', kind: 'model', text: { vi: 'Vẽ hạt thành viên bi và chỉ vẽ 12 hạt là **mô hình** đơn giản hoá: một giọt nước có vô số hạt. Khi chuyển thể, các hạt không đổi; chỉ cách xếp và cách chuyển động của chúng đổi.', en: 'Drawing particles as balls, and only 12 of them, is a simplified **model**: one drop of water has a huge number of particles. When the state changes, the particles stay the same; only how they are arranged and move changes.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**“Hạt nước đá lạnh và cứng hơn hạt nước lỏng.”** Sai. Nước đá, nước lỏng và hơi nước gồm cùng một loại hạt. Chúng chỉ khác nhau ở cách các hạt xếp và chuyển động.', en: '**“Particles of ice are colder and harder than particles of liquid water.”** Wrong. Ice, liquid water and water vapour are made of the same particles. They differ only in how those particles are arranged and move.' } },
          { type: 'check', question: { id: 'c-pump', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Con bịt đầu bơm xe đạp rồi ấn, tay cầm bơm vẫn xuống được một đoạn. Vì sao không khí trong bơm bị nén được?', en: 'You block the end of a bicycle pump and push: the handle still goes down a bit. Why can the air inside be squashed?' },
            options: [
              { text: { vi: 'Vì giữa các hạt khí có nhiều khoảng trống', en: 'Because there is lots of space between the gas particles' }, correct: true, feedback: { vi: 'Đúng vậy. Ấn xuống chỉ đẩy các hạt khí lại gần nhau hơn, số hạt không đổi.', en: 'Yes. Pushing only moves the gas particles closer together; their number stays the same.' } },
              { text: { vi: 'Vì mỗi hạt khí bị ép bẹp, nhỏ lại khi bị ấn', en: 'Because each gas particle is squashed smaller when pushed' }, feedback: { vi: 'Hạt không bị bẹp đi. Nước có các hạt nằm sát nhau nên gần như không nén được; khí nén được vì các hạt ở xa nhau.', en: 'Particles do not get squashed. Water hardly squashes because its particles touch; air squashes because its particles are far apart.' } },
              { text: { vi: 'Vì một số hạt khí biến mất khi bị ấn mạnh tay', en: 'Because some gas particles vanish when pushed hard' }, feedback: { vi: 'Hạt không biến mất. Thả tay ra, tay cầm bơm bật lên lại, vì vẫn đủ ngần ấy hạt khí trong bơm.', en: 'Particles do not vanish. Let go and the handle springs back up, because all the gas particles are still inside.' } }
            ],
            explain: { vi: 'Chất khí dễ bị nén vì các hạt ở xa nhau, còn nhiều khoảng trống.', en: 'A gas is easy to squash because its particles are far apart, with lots of empty space.' } } },
          { type: 'chain', title: { vi: 'Bốn sự chuyển thể', en: 'Four changes of state' }, items: [
            { svg: figMeltFreeze, alt: { vi: 'Ô rắn 12 hạt bên trái, ô lỏng 12 hạt bên phải. Mũi tên trên từ rắn sang lỏng: nóng chảy. Mũi tên dưới từ lỏng sang rắn: đông đặc. Ở giữa: nước 0 °C. Dưới là viên đá và vũng nước.', en: 'A solid box of 12 particles on the left, a liquid box of 12 on the right. Top arrow, solid to liquid: melting. Bottom arrow, liquid to solid: freezing. In the middle: water 0 °C. Below, an ice cube and a puddle.' },
              text: { vi: 'Rắn sang lỏng là **sự nóng chảy**, lỏng sang rắn là **sự đông đặc**. Nước nóng chảy và đông đặc cùng ở **0 °C**.', en: 'Solid to liquid is **melting**; liquid to solid is **freezing**. Ice melts and water freezes at the same **0 °C**.' } },
            { svg: figEvaporate, alt: { vi: 'Vũng nước dưới nắng, các vòng nét đứt (hơi nước) bay lên. Bên cạnh là ô 11 hạt lỏng và 1 hạt đã rời mặt nước.', en: 'A puddle in the sun with dashed rings (water vapour) rising. Next to it, a box with 11 liquid particles and 1 that has left the surface.' },
              text: { vi: 'Lỏng sang hơi là **sự hoá hơi**. Hoá hơi chỉ ở mặt chất lỏng là **sự bay hơi**, xảy ra ở mọi nhiệt độ.', en: 'Liquid to vapour is **vaporisation**. Vaporisation only at the surface is **evaporation**; it happens at any temperature.' } },
            { svg: figBoil, alt: { vi: 'Cốc nước sôi trên bếp điện, ghi 100 °C, có nhiều bọt trong lòng nước. Hình phóng to một bọt: bên trong có 3 hạt hơi nước ở xa nhau, bên ngoài là các hạt nước lỏng.', en: 'A glass of boiling water on a hot plate, labelled 100 °C, full of bubbles. A bubble enlarged: inside, 3 water vapour particles far apart; outside, liquid water particles.' },
              text: { vi: 'Hoá hơi cả ở mặt và trong lòng chất lỏng là **sự sôi**. Nước sôi ở **100 °C**; bọt to chứa hơi nước.', en: 'Vaporisation at the surface and inside the liquid is **boiling**. Water boils at **100 °C**; the big bubbles hold water vapour.' } },
            { svg: figCondense, alt: { vi: 'Cốc nước đá có giọt nước đọng bên ngoài thành cốc. Nồi nước sôi: ngay trên miệng nồi là hơi nước (vòng nét đứt, không thấy), cao hơn là làn trắng gồm các giọt nước li ti.', en: 'A glass of iced water with drops on the outside. A pot of boiling water: just above it is water vapour (dashed rings, invisible); higher up is a white mist of tiny drops.' },
              text: { vi: 'Hơi sang lỏng là **sự ngưng tụ**: hơi nước gặp cốc lạnh thành giọt. Làn trắng trên nồi cũng là giọt nước.', en: 'Vapour to liquid is **condensation**. Water vapour meets a cold glass and forms drops; the white mist over a pot is tiny drops too.' } },
            { svg: figCycle, alt: { vi: 'Sơ đồ: rắn, lỏng, khí. Rắn sang lỏng: nóng chảy; lỏng sang khí: hoá hơi; khí sang lỏng: ngưng tụ; lỏng sang rắn: đông đặc. Với nước: 0 °C giữa rắn và lỏng, 100 °C giữa lỏng và khí.', en: 'Diagram: solid, liquid, gas. Solid to liquid: melting; liquid to gas: vaporisation; gas to liquid: condensation; liquid to solid: freezing. For water: 0 °C between solid and liquid, 100 °C between liquid and gas.' },
              text: { vi: 'Bốn mũi tên, bốn tên gọi. Mũi tên đỏ cần đun nóng, mũi tên xanh là khi làm lạnh. Số ghi là của nước.', en: 'Four arrows, four names. Red arrows need heating; blue arrows happen on cooling. The numbers are for water.' } }
          ] },
          { type: 'figure', svg: figCurve,
            alt: { vi: 'Đồ thị nhiệt độ theo thời gian khi đun nước đá từ −20 °C: đi lên tới 0 °C, nằm ngang ở 0 °C (nóng chảy), đi lên tới 100 °C, nằm ngang ở 100 °C (sôi), rồi đi lên tiếp.', en: 'Graph of temperature against time while heating ice from −20 °C: up to 0 °C, flat at 0 °C (melting), up to 100 °C, flat at 100 °C (boiling), then up again.' },
            caption: { vi: 'Đồ thị của lò nhiệt. Hai đoạn nằm ngang: lúc nóng chảy và lúc sôi, nhiệt độ không đổi. Độ dài hai đoạn chỉ là minh hoạ.', en: 'The heat lab graph. Two flat parts: while melting and while boiling, the temperature does not change. Their lengths are only illustrative.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**“Nước chỉ bay hơi khi sôi.”** Sai. Bay hơi xảy ra ở mọi nhiệt độ: vũng nước sau mưa, quần áo phơi đều khô dần mà không cần sôi. Trời nắng, có gió thì bay hơi nhanh hơn.', en: '**“Water only evaporates when it boils.”** Wrong. Evaporation happens at any temperature: puddles after rain and washing on the line dry without boiling. Sun and wind make it faster.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**“Bọt to khi nước sôi là không khí.”** Không phải. Không khí tan trong nước chỉ tạo bọt li ti lúc mới đun. Bọt to khi sôi là hơi nước sinh ra ngay trong lòng nước.', en: '**“The big bubbles in boiling water are air.”** No. Air dissolved in water only makes tiny bubbles when heating starts. The big bubbles while boiling are water vapour formed inside the water.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**“Làn khói trắng trên nồi là hơi nước.”** Hơi nước không màu, mắt không thấy. Làn trắng là những giọt nước li ti: hơi nước gặp không khí mát hơn đã ngưng tụ lại.', en: '**“The white cloud over a pot is water vapour.”** Water vapour is colourless and invisible. The white cloud is tiny drops: vapour that met cooler air and condensed.' } },
          { type: 'callout', kind: 'warning', text: { vi: 'Thí nghiệm đun nước, dùng đèn cồn hay nước nóng chỉ **làm cùng bố mẹ hoặc thầy cô**. Ở nhà con không tự đốt lửa. Hơi nước bốc lên từ nồi sôi rất nóng, đừng đưa tay hay mặt lại gần.', en: 'Experiments with boiling water, a spirit lamp or hot water: only **with a parent or teacher**. Never light a flame on your own at home. The vapour rising from a boiling pot is very hot: keep your hands and face away.' } },
          { type: 'check', question: { id: 'c-boil-temp', type: 'mcq', kind: 'predict',
            prompt: { vi: 'Nồi nước đang sôi ở áp suất thường. Mẹ vặn bếp to hơn. Nhiệt độ của nước sẽ thế nào?', en: 'A pot of water is boiling at normal air pressure. Mum turns the heat up. What happens to the water temperature?' },
            options: [
              { text: { vi: 'Tăng lên quá 100 °C, vì bếp to hơn trước', en: 'It goes above 100 °C, because the heat is higher now' }, feedback: { vi: 'Ở lò nhiệt, đun thêm lúc sôi thì đồ thị vẫn nằm ngang. Nhiệt thêm vào làm nước hoá hơi nhanh hơn chứ không làm nó nóng hơn.', en: 'In the lab, extra heat while boiling kept the graph flat. The extra heat turns water into vapour faster; it does not make it hotter.' } },
              { text: { vi: 'Vẫn 100 °C, nhưng nước cạn nhanh hơn', en: 'Still 100 °C, but the water boils away faster' }, correct: true, feedback: { vi: 'Đúng. Khi sôi, nhiệt độ đứng ở 100 °C; bếp to hơn chỉ làm nước sôi mạnh và cạn nhanh.', en: 'Right. While boiling, the temperature stays at 100 °C; more heat only makes it boil harder and run dry sooner.' } },
              { text: { vi: 'Giảm đi, vì nước mất nhiều hơi hơn', en: 'It drops, because more vapour leaves' }, feedback: { vi: 'Nước vẫn đang được đun và vẫn sôi, nên nó giữ ở nhiệt độ sôi 100 °C chứ không nguội đi.', en: 'The water is still being heated and still boiling, so it stays at the boiling point, 100 °C; it does not cool.' } }
            ],
            explain: { vi: 'Sự sôi xảy ra ở một nhiệt độ xác định. Nước ở áp suất thường sôi ở 100 °C và giữ nguyên nhiệt độ đó khi đang sôi.', en: 'Boiling happens at a fixed temperature. Water at normal air pressure boils at 100 °C and stays there while it boils.' } } },
          { type: 'callout', kind: 'real', text: { vi: 'Vòng tuần hoàn của nước (lớp 4) chính là các sự chuyển thể: nước bay hơi, hơi nước lên cao ngưng tụ thành mây rồi rơi thành mưa. Ở vùng núi rất lạnh, nước đông đặc thành băng, ấm lên lại nóng chảy.', en: 'The water cycle (grade 4) is just changes of state: water evaporates, the vapour rises and condenses into clouds, then falls as rain. On very cold mountains water freezes to ice, and melts again when it warms up.' } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic,
          alt: { vi: 'Sơ đồ cả bài: ba ô hạt rắn, lỏng, khí. Mũi tên nóng chảy, hoá hơi đi sang phải; đông đặc, ngưng tụ đi sang trái; nước 0 °C và 100 °C. Dưới mỗi ô: rắn giữ hình dạng, rất khó nén; lỏng theo vật chứa, khó nén; khí đầy vật chứa, dễ bị nén.', en: 'Whole-lesson map: three particle boxes, solid, liquid, gas. Melting and vaporisation arrows go right; freezing and condensation go left; water 0 °C and 100 °C. Under each box: solid keeps its shape, very hard to squash; liquid takes the container\'s shape, hard to squash; gas fills the container, easy to squash.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: figShape, alt: { vi: 'Ba bình: khối rắn giữ hình dạng, nước phủ đáy bình, khí đầy cả bình.', en: 'Three jars: a solid keeps its shape, water covers the bottom, gas fills the jar.' },
            text: { vi: 'Rắn có hình dạng cố định; lỏng và khí lấy hình dạng vật chứa.', en: 'Solids have a fixed shape; liquids and gases take their container\'s shape.' } },
          { svg: figBoxes, alt: { vi: 'Ba ô, mỗi ô 12 hạt: rắn xếp khít, lỏng gần nhau lộn xộn, khí rất xa nhau.', en: 'Three boxes of 12 particles: solid packed, liquid close and jumbled, gas far apart.' },
            text: { vi: 'Rắn: hạt xếp khít, trật tự. Lỏng: gần nhau, trượt. Khí: rất xa nhau.', en: 'Solid: packed in order. Liquid: close, sliding. Gas: far apart.' } },
          { svg: figMeltFreeze, alt: { vi: 'Rắn sang lỏng là nóng chảy, lỏng sang rắn là đông đặc, nước ở 0 °C.', en: 'Solid to liquid is melting, liquid to solid is freezing; water at 0 °C.' },
            text: { vi: 'Nóng chảy và đông đặc của nước cùng ở 0 °C.', en: 'Water melts and freezes at the same 0 °C.' } },
          { svg: figBoil, alt: { vi: 'Nước sôi ở 100 °C, bọt trong lòng nước chứa hơi nước.', en: 'Water boils at 100 °C; the bubbles inside hold water vapour.' },
            text: { vi: 'Bay hơi xảy ra ở mọi nhiệt độ; nước sôi ở 100 °C.', en: 'Evaporation happens at any temperature; water boils at 100 °C.' } },
          { svg: figCondense, alt: { vi: 'Giọt nước đọng ngoài cốc nước đá; làn trắng trên nồi là giọt nước.', en: 'Drops form outside a glass of iced water; the white mist over a pot is drops.' },
            text: { vi: 'Ngưng tụ: hơi gặp lạnh thành giọt. Làn trắng là giọt nước.', en: 'Condensation: vapour meets cold and forms drops. White mist is drops.' } },
          { svg: figCurve, alt: { vi: 'Đồ thị đun nước đá có đoạn nằm ngang ở 0 °C và ở 100 °C.', en: 'The heating graph is flat at 0 °C and at 100 °C.' },
            text: { vi: 'Đang nóng chảy hay đang sôi, nhiệt độ đứng yên.', en: 'While melting or boiling, the temperature stays the same.' } }
        ],
        links: [
          { lesson: 's4-water-cycle', note: { vi: 'Bay hơi, ngưng tụ, đông đặc, nóng chảy là các bước của vòng tuần hoàn nước đã học ở lớp 4.', en: 'Evaporation, condensation, freezing and melting are the steps of the water cycle from grade 4.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-states', type: 'classify', kind: 'explain',
            prompt: { vi: 'Mỗi đặc điểm sau là của chất ở thể nào?', en: 'Which state does each description belong to?' },
            buckets: [ { id: 'solid', label: { vi: 'Thể rắn', en: 'Solid' } }, { id: 'liquid', label: { vi: 'Thể lỏng', en: 'Liquid' } }, { id: 'gas', label: { vi: 'Thể khí', en: 'Gas' } } ],
            items: [
              { text: { vi: 'Đặt vào bình nào cũng giữ nguyên hình dạng', en: 'Keeps the same shape in any container' }, bucket: 'solid', feedback: { vi: 'Chất rắn có hình dạng cố định vì các hạt chỉ rung tại chỗ.', en: 'A solid has a fixed shape because its particles only shake in place.' } },
              { text: { vi: 'Rót được, mặt trên phẳng, nằm ở phần đáy bình', en: 'Can be poured; flat top; sits in the bottom of the jar' }, bucket: 'liquid', feedback: { vi: 'Chất lỏng có hình dạng của phần bình chứa nó.', en: 'A liquid takes the shape of the part of the container it fills.' } },
              { text: { vi: 'Chiếm đầy cả căn phòng, lan ra mọi hướng', en: 'Fills a whole room, spreading every way' }, bucket: 'gas', feedback: { vi: 'Hạt khí bay tự do nên chất khí lan khắp chỗ chứa nó.', en: 'Gas particles fly freely, so a gas spreads through all the space it has.' } },
              { text: { vi: 'Trong xi-lanh bịt kín, ấn pít-tông xuống dễ dàng', en: 'In a sealed syringe, the plunger goes down easily' }, bucket: 'gas', feedback: { vi: 'Giữa các hạt khí có nhiều khoảng trống nên khí dễ bị nén.', en: 'There is lots of space between gas particles, so a gas is easy to squash.' } },
              { text: { vi: 'Các hạt xếp khít, trật tự, chỉ rung tại chỗ', en: 'Particles packed in order, only shaking in place' }, bucket: 'solid', feedback: { vi: 'Đó là mô hình hạt của thể rắn.', en: 'That is the particle model of a solid.' } },
              { text: { vi: 'Các hạt gần nhau nhưng trượt lên nhau được', en: 'Particles close together but able to slide past each other' }, bucket: 'liquid', feedback: { vi: 'Hạt trượt lên nhau được nên chất lỏng chảy được.', en: 'The particles slide past each other, so a liquid can flow.' } }
            ],
            explain: { vi: 'Rắn: hình dạng cố định, rất khó nén. Lỏng: theo hình vật chứa, khó nén. Khí: lan đầy vật chứa, dễ bị nén.', en: 'Solid: fixed shape, very hard to squash. Liquid: takes the container\'s shape, hard to squash. Gas: fills its container, easy to squash.' } },

          { id: 'p-bubbles', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Nam nói: “Nước sôi sủi bọt to là do không khí trong nước thoát ra. Hết không khí thì nước hết sôi.” Nam sai ở đâu?', en: 'Nam says: “Boiling water makes big bubbles because the air in it escapes. When the air runs out, it stops boiling.” Where is Nam wrong?' },
            options: [
              { text: { vi: 'Bọt to là hơi nước sinh ra trong lòng nước', en: 'The big bubbles are water vapour formed inside the water' }, correct: true, feedback: { vi: 'Đúng. Khi sôi, nước hoá hơi cả trong lòng nó. Còn đun thì còn sôi, cho tới khi nước cạn.', en: 'Right. When water boils it turns to vapour inside too. It keeps boiling as long as you heat it, until it runs dry.' } },
              { text: { vi: 'Nam đúng, bọt to là không khí có sẵn trong nước', en: 'Nam is right: the big bubbles are air already in the water' }, feedback: { vi: 'Nếu bọt là không khí, nước sẽ ngừng sôi sau ít phút. Thực tế nồi nước cứ sôi và cạn dần, vì chính nước đang thành hơi.', en: 'If the bubbles were air, the water would stop boiling after a few minutes. In fact it keeps boiling and runs low, because the water itself is turning to vapour.' } },
              { text: { vi: 'Bọt to là khí oxygen tách ra từ nước', en: 'The big bubbles are oxygen split off from the water' }, feedback: { vi: 'Đun sôi không làm nước thành chất khác. Bọt là nước ở thể hơi; để nguội, hơi nước ngưng tụ lại thành nước.', en: 'Boiling does not turn water into another substance. The bubbles are water as vapour; cool it and the vapour condenses back into water.' } }
            ],
            explain: { vi: 'Sôi là hoá hơi cả ở mặt và trong lòng chất lỏng. Bọt to khi sôi là hơi của chính chất lỏng đó.', en: 'Boiling is vaporisation at the surface and inside the liquid. The big bubbles are the liquid\'s own vapour.' } },

          { id: 'p-pond', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Một hồ nước ngoài trời lạnh dần, xuống dưới 0 °C nhiều ngày. Điều gì xảy ra với nước hồ?', en: 'An outdoor pond gets colder and stays below 0 °C for many days. What happens to the water?' },
            options: [
              { text: { vi: 'Nước đông đặc thành băng, các hạt xếp trật tự', en: 'It freezes into ice; the particles line up in order' }, correct: true, feedback: { vi: 'Đúng. Đến 0 °C nước bắt đầu đông đặc; các hạt chỉ còn rung quanh chỗ cố định.', en: 'Right. At 0 °C the water starts to freeze; the particles then only shake about fixed places.' } },
              { text: { vi: 'Nước ngưng tụ thành băng vì trời lạnh đi nhiều ngày', en: 'It condenses into ice because it is cold for many days' }, feedback: { vi: 'Ngưng tụ là hơi sang lỏng. Lỏng sang rắn phải gọi là đông đặc.', en: 'Condensation is vapour to liquid. Liquid to solid is called freezing.' } },
              { text: { vi: 'Hạt nước co lại, cứng ra thành hạt băng', en: 'Water particles shrink and harden into ice particles' }, feedback: { vi: 'Hạt không đổi khi chuyển thể. Băng và nước lỏng gồm cùng loại hạt, chỉ khác cách xếp.', en: 'Particles do not change in a change of state. Ice and liquid water have the same particles, just arranged differently.' } }
            ],
            explain: { vi: 'Lỏng sang rắn là sự đông đặc; nước đông đặc ở 0 °C. Hạt không đổi, chỉ cách xếp và chuyển động đổi.', en: 'Liquid to solid is freezing; water freezes at 0 °C. The particles stay the same; only their arrangement and motion change.' } },

          { id: 'p-heat-order', type: 'order', kind: 'predict',
            prompt: { vi: 'Đun nước đá từ −20 °C trong bình kín, đun mãi. Xếp các việc theo đúng thứ tự xảy ra.', en: 'Ice at −20 °C is heated in a closed jar, on and on. Put the stages in the order they happen.' },
            items: [
              { text: { vi: 'Nước đá ấm dần lên đến 0 °C', en: 'The ice warms up to 0 °C' } },
              { text: { vi: 'Nước đá nóng chảy, nhiệt độ đứng ở 0 °C', en: 'The ice melts; the temperature stays at 0 °C' } },
              { text: { vi: 'Nước lỏng nóng dần lên đến 100 °C', en: 'The liquid warms up to 100 °C' } },
              { text: { vi: 'Nước sôi, nhiệt độ đứng ở 100 °C', en: 'The water boils; the temperature stays at 100 °C' } },
              { text: { vi: 'Hơi nước nóng lên quá 100 °C', en: 'The vapour heats up above 100 °C' } }
            ],
            wrongFeedback: { vi: 'Nhìn lại đồ thị lò nhiệt: đi lên, nằm ngang ở 0 °C, đi lên, nằm ngang ở 100 °C, rồi đi lên.', en: 'Look at the lab graph again: up, flat at 0 °C, up, flat at 100 °C, then up.' },
            explain: { vi: 'Mỗi lần đổi thể, nhiệt độ đứng yên cho tới khi chuyển thể xong rồi mới tăng tiếp.', en: 'At each change of state the temperature stands still until the change is complete, then rises again.' } },

          { id: 'p-names', type: 'classify', kind: 'real-world',
            prompt: { vi: 'Mỗi hiện tượng sau là sự chuyển thể nào?', en: 'Which change of state is each event?' },
            buckets: [ { id: 'melt', label: { vi: 'Nóng chảy', en: 'Melting' } }, { id: 'freeze', label: { vi: 'Đông đặc', en: 'Freezing' } },
              { id: 'vapour', label: { vi: 'Hoá hơi', en: 'Vaporisation' } }, { id: 'condense', label: { vi: 'Ngưng tụ', en: 'Condensation' } } ],
            items: [
              { text: { vi: 'Que kem để ngoài tủ lạnh chảy nước', en: 'An ice lolly left out of the fridge drips' }, bucket: 'melt', feedback: { vi: 'Kem từ thể rắn sang thể lỏng: nóng chảy.', en: 'The ice lolly goes from solid to liquid: melting.' } },
              { text: { vi: 'Sáp nến gần ngọn lửa chảy thành giọt', en: 'Candle wax near the flame runs into drops' }, bucket: 'melt', feedback: { vi: 'Sáp rắn gặp nóng thành sáp lỏng: nóng chảy.', en: 'Solid wax gets hot and turns liquid: melting.' } },
              { text: { vi: 'Nước trong khay của ngăn đá thành đá viên', en: 'Water in a freezer tray turns into ice cubes' }, bucket: 'freeze', feedback: { vi: 'Lỏng sang rắn: đông đặc.', en: 'Liquid to solid: freezing.' } },
              { text: { vi: 'Mỡ nước để nguội đóng thành lớp trắng', en: 'Melted fat cools into a white layer' }, bucket: 'freeze', feedback: { vi: 'Mỡ lỏng nguội đi thành mỡ rắn: đông đặc.', en: 'Liquid fat cools into solid fat: freezing.' } },
              { text: { vi: 'Vũng nước trên sân khô dần sau cơn mưa', en: 'A puddle in the yard dries up after rain' }, bucket: 'vapour', feedback: { vi: 'Nước ở mặt vũng thành hơi: bay hơi, một kiểu hoá hơi.', en: 'Water at the surface turns to vapour: evaporation, one kind of vaporisation.' } },
              { text: { vi: 'Nồi canh đun lâu bị cạn bớt nước', en: 'A pot of soup boiled for a long time loses water' }, bucket: 'vapour', feedback: { vi: 'Nước trong canh sôi và thành hơi bay đi: hoá hơi.', en: 'Water in the soup boils and leaves as vapour: vaporisation.' } },
              { text: { vi: 'Gương nhà tắm mờ đi sau khi tắm nước nóng', en: 'The bathroom mirror mists up after a hot shower' }, bucket: 'condense', feedback: { vi: 'Hơi nước gặp gương mát hơn thành giọt li ti: ngưng tụ.', en: 'Water vapour meets the cooler mirror and forms tiny drops: condensation.' } },
              { text: { vi: 'Sáng sớm có giọt sương đọng trên lá', en: 'Early in the morning, dew drops sit on leaves' }, bucket: 'condense', feedback: { vi: 'Hơi nước trong không khí gặp lá lạnh về đêm thành giọt: ngưng tụ.', en: 'Water vapour in the air meets leaves cooled overnight and forms drops: condensation.' } }
            ],
            explain: { vi: 'Hỏi: chất đi từ thể nào sang thể nào? Rắn → lỏng: nóng chảy; lỏng → rắn: đông đặc; lỏng → hơi: hoá hơi; hơi → lỏng: ngưng tụ.', en: 'Ask: from which state to which? Solid → liquid: melting; liquid → solid: freezing; liquid → vapour: vaporisation; vapour → liquid: condensation.' } },

          { id: 'p-syringe', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Vì sao xi-lanh bịt kín chứa đầy nước thì ấn pít-tông gần như không xuống?', en: 'Why does the plunger hardly move in a sealed syringe full of water?' },
            options: [
              { text: { vi: 'Vì các hạt nước đã nằm sát nhau, gần như hết chỗ trống', en: 'Because water particles already touch, with almost no space left' }, correct: true, feedback: { vi: 'Đúng. Hạt chất lỏng ở gần nhau nên chất lỏng khó nén, khác hẳn chất khí.', en: 'Right. Liquid particles are close together, so a liquid is hard to squash, unlike a gas.' } },
              { text: { vi: 'Vì các hạt nước đứng yên, không chuyển động được', en: 'Because water particles are still and cannot move' }, feedback: { vi: 'Hạt nước luôn chuyển động và trượt lên nhau, nên nước mới chảy được. Lí do là chúng ở sát nhau.', en: 'Water particles always move and slide past each other; that is why water flows. The reason is that they are close together.' } },
              { text: { vi: 'Vì nước nặng hơn không khí nên nước đẩy pít-tông lên lại', en: 'Because water is heavier than air, so it pushes the plunger back up' }, feedback: { vi: 'Nặng nhẹ không quyết định nén được hay không. Khí nén được vì giữa các hạt có khoảng trống; nước thì gần như không có.', en: 'Weight does not decide whether something squashes. A gas squashes because there is space between particles; water has almost none.' } }
            ],
            explain: { vi: 'Chất lỏng khó nén vì các hạt ở gần nhau; chất khí dễ bị nén vì các hạt ở xa nhau.', en: 'A liquid is hard to squash because its particles are close; a gas is easy because its particles are far apart.' } },

          { id: 'p-warm-up', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Một cốc nước ở 25 °C được đun ở áp suất thường đến khi bắt đầu sôi. Nhiệt độ của nước đã tăng thêm bao nhiêu độ?', en: 'A glass of water at 25 °C is heated at normal air pressure until it starts to boil. By how many degrees has its temperature risen?' },
            answer: 75, tolerance: 0, unit: { vi: '°C', en: '°C' },
            commonErrors: [
              { value: 125, feedback: { vi: 'Con đã cộng 25 với 100. Nước đi từ 25 °C lên 100 °C, nên phải lấy 100 trừ 25.', en: 'You added 25 and 100. The water goes from 25 °C up to 100 °C, so take 25 away from 100.' } },
              { value: 100, feedback: { vi: '100 °C là nhiệt độ lúc sôi. Câu hỏi hỏi nhiệt độ đã tăng thêm bao nhiêu từ 25 °C.', en: '100 °C is the temperature when it boils. The question asks how much it rose from 25 °C.' } }
            ],
            wrongFeedback: { vi: 'Nước sôi ở bao nhiêu độ? Lúc đầu nước ở bao nhiêu độ?', en: 'At what temperature does water boil? What was it at the start?' },
            explain: { vi: 'Nước sôi ở 100 °C (áp suất thường): 100 − 25 = 75 °C.', en: 'Water boils at 100 °C (normal air pressure): 100 − 25 = 75 °C.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Sự chuyển thể diễn ra quanh con mỗi ngày: trong bếp, trong nhà tắm, trên dây phơi. Hãy dùng mô hình hạt để giải thích.', en: 'Changes of state happen around you every day: in the kitchen, in the bathroom, on the washing line. Use the particle model to explain them.' },
        figure: { svg: figCondense,
          alt: { vi: 'Cốc nước đá có giọt nước đọng bên ngoài; nồi nước sôi có làn trắng phía trên.', en: 'A glass of iced water with drops outside; a boiling pot with a white mist above it.' } },
        questions: [
          { id: 'a-glass', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Con rót nước đá vào một cốc khô. Vài phút sau, mặt ngoài cốc đầy giọt nước. Giọt nước đó từ đâu ra?', en: 'You pour iced water into a dry glass. A few minutes later the outside is covered in drops. Where do they come from?' },
            options: [
              { text: { vi: 'Hơi nước trong không khí gặp cốc lạnh, ngưng tụ lại', en: 'Water vapour in the air meets the cold glass and condenses' }, correct: true, feedback: { vi: 'Đúng. Không khí luôn có hơi nước. Chạm vào thành cốc lạnh, hơi nước ngưng tụ thành giọt.', en: 'Right. Air always holds some water vapour. Touching the cold glass, it condenses into drops.' } },
              { text: { vi: 'Nước trong cốc thấm dần qua thành cốc rồi ra mặt ngoài', en: 'Water inside slowly soaks through the glass to the outside' }, feedback: { vi: 'Thuỷ tinh không thấm nước. Rót nước ấm vào cũng cốc đó thì mặt ngoài vẫn khô; chỉ cốc lạnh mới đọng giọt.', en: 'Glass does not let water through. Pour warm water in the same glass and the outside stays dry; only a cold glass gets drops.' } },
              { text: { vi: 'Nước đá toả ra hơi lạnh, hơi lạnh biến thành nước', en: 'The ice gives off “cold”, and the cold turns into water' }, feedback: { vi: 'Lạnh không phải là một chất nên không biến thành nước được. Giọt nước phải đến từ nước có sẵn trong không khí.', en: '“Cold” is not a substance, so it cannot become water. The drops must come from water already in the air.' } }
            ],
            explain: { vi: 'Hơi nước trong không khí gặp vật lạnh thì ngưng tụ thành giọt nước.', en: 'Water vapour in the air condenses into drops on cold things.' } },

          { id: 'a-washing', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Mẹ phơi hai chiếc áo ướt giống nhau: một chiếc ngoài sân có nắng và gió, một chiếc trong phòng kín. Chiếc nào khô trước?', en: 'Mum hangs two identical wet shirts: one in the sunny, windy yard, one in a closed room. Which dries first?' },
            options: [
              { text: { vi: 'Chiếc ngoài sân, vì nắng và gió làm nước bay hơi nhanh', en: 'The one outside: sun and wind speed up evaporation' }, correct: true, feedback: { vi: 'Đúng. Nắng làm nước ấm hơn, gió mang hơi nước đi, nên nước ở áo bay hơi nhanh hơn.', en: 'Right. The sun warms the water and the wind carries the vapour away, so the water in the shirt evaporates faster.' } },
              { text: { vi: 'Chiếc trong phòng, vì không có gió thổi hơi ẩm vào áo', en: 'The one inside, because no wind blows damp air onto it' }, feedback: { vi: 'Gió không thổi hơi nước vào áo mà mang hơi nước đi chỗ khác. Áo trong phòng kín khô chậm hơn.', en: 'Wind does not blow vapour into the shirt; it carries the vapour away. The shirt in the closed room dries more slowly.' } },
              { text: { vi: 'Không chiếc nào khô, vì nước chỉ bay hơi khi sôi', en: 'Neither, because water only evaporates when it boils' }, feedback: { vi: 'Bay hơi xảy ra ở mọi nhiệt độ. Áo nào rồi cũng khô, chỉ nhanh hay chậm.', en: 'Evaporation happens at any temperature. Both shirts dry in the end, just at different speeds.' } }
            ],
            explain: { vi: 'Bay hơi xảy ra ở mọi nhiệt độ; nắng (nóng hơn) và gió làm bay hơi nhanh hơn.', en: 'Evaporation happens at any temperature; sun (more heat) and wind make it faster.' } },

          { id: 'a-clouds', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 446\" role=\"img\" aria-label=\"Sơ đồ nối vòng tuần hoàn nước lớp 4 với sự bay hơi và ngưng tụ lớp 6\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Lớp 4: Vòng tuần hoàn nước</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Gr 4: Water cycle</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">Nước lỏng → Hơi nước</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">Liquid water → Vapour</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">Bay hơi lên cao gặp lạnh</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"185\" font-size=\"18\">Evaporates and rises to cool air</text></g><path d=\"M200,209 L200,237 M193,228 L200,237 L207,228\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"243\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"22\">Lớp 6: Chuyển thể</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"300\" font-size=\"18\">Gr 6: State changes</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"24\">Hơi nước → Giọt nhỏ (mây)</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"359\" font-size=\"19\">Vapour → Tiny drops (clouds)</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"391\" font-size=\"22\">Quá trình ngưng tụ tạo mây</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"414\" font-size=\"18\">Condensation forms clouds</text></g></svg>", alt: {"vi":"Nối với vòng tuần hoàn nước lớp 4: hơi nước bay lên cao gặp lạnh ngưng tụ thành các giọt nhỏ tạo nên mây.","en":"Linking to the Grade 4 water cycle: rising water vapour cools and condenses into tiny droplets forming clouds."} },
            prompt: { vi: 'Ở lớp 4, con đã học vòng tuần hoàn của nước. Mây được tạo thành nhờ sự chuyển thể nào?', en: 'In grade 4 you learned the water cycle. Which change of state makes clouds?' },
            options: [
              { text: { vi: 'Ngưng tụ: hơi nước lên cao gặp lạnh thành giọt li ti', en: 'Condensation: vapour rises, meets cold air and forms tiny drops' }, correct: true, feedback: { vi: 'Đúng. Mây là vô số giọt nước li ti, nên ta mới nhìn thấy mây.', en: 'Right. A cloud is countless tiny drops; that is why we can see it.' } },
              { text: { vi: 'Bay hơi: mây chính là hơi nước bay lơ lửng', en: 'Evaporation: clouds are just floating water vapour' }, feedback: { vi: 'Hơi nước không màu, không nhìn thấy. Thấy được mây là vì hơi nước đã ngưng tụ thành giọt.', en: 'Water vapour is invisible. We see clouds because the vapour has condensed into drops.' } },
              { text: { vi: 'Nóng chảy: băng trên núi tan rồi bay lên trời', en: 'Melting: mountain ice melts and floats up to the sky' }, feedback: { vi: 'Nóng chảy chỉ biến băng thành nước lỏng, nước lỏng không tự bay lên. Mây do hơi nước ngưng tụ.', en: 'Melting only turns ice into liquid water, which does not float up. Clouds come from condensing vapour.' } }
            ],
            explain: { vi: 'Vòng tuần hoàn nước: bay hơi, ngưng tụ thành mây, mưa rơi. Mỗi bước là một sự chuyển thể.', en: 'Water cycle: evaporation, condensation into clouds, rain. Each step is a change of state.' } }
        ],
        mission: { vi: 'Cùng bố mẹ, lấy hai cốc thuỷ tinh khô: một cốc rót nước có đá, một cốc rót nước ở nhiệt độ phòng. Lau khô mặt ngoài, chờ 10 phút rồi so sánh. Cốc nào đọng giọt bên ngoài? Giải thích bằng sự ngưng tụ.', en: 'With a parent, take two dry glasses: fill one with iced water and one with room-temperature water. Wipe the outsides dry, wait 10 minutes and compare. Which one gets drops outside? Explain it with condensation.' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'three-states', front: { vi: 'Ba thể của chất khác nhau ở những tính chất nào?', en: 'In which properties do the three states differ?' },
            back: { vi: 'Hình dạng, khả năng chảy (lan truyền) và khả năng chịu nén. Rắn giữ hình dạng, rất khó nén; lỏng chảy được, khó nén; khí lan khắp nơi, dễ bị nén.', en: 'Shape, ability to flow (spread) and how easily they squash. Solids keep their shape, very hard to squash; liquids flow, hard to squash; gases spread everywhere, easy to squash.' },
            figure: { svg: figShape, alt: { vi: 'Ba bình: rắn, lỏng, khí.', en: 'Three jars: solid, liquid, gas.' } } },
          { id: 'particles', front: { vi: 'Các hạt ở thể rắn, lỏng, khí sắp xếp và chuyển động thế nào?', en: 'How are the particles arranged and how do they move in a solid, a liquid and a gas?' },
            back: { vi: 'Rắn: xếp khít, trật tự, rung tại chỗ. Lỏng: gần nhau, trượt lên nhau. Khí: rất xa nhau, bay tự do.', en: 'Solid: packed in order, shaking in place. Liquid: close, sliding past each other. Gas: far apart, flying freely.' } },
          { id: 'melt-freeze', front: { vi: 'Sự nóng chảy và sự đông đặc là gì? Với nước, chúng xảy ra ở bao nhiêu độ?', en: 'What are melting and freezing? At what temperature do they happen for water?' },
            back: { vi: 'Nóng chảy: rắn → lỏng. Đông đặc: lỏng → rắn. Nước nóng chảy và đông đặc cùng ở 0 °C.', en: 'Melting: solid → liquid. Freezing: liquid → solid. Water melts and freezes at the same 0 °C.' } },
          { id: 'evap-boil', front: { vi: 'Sự bay hơi và sự sôi giống và khác nhau thế nào?', en: 'How are evaporation and boiling alike, and how do they differ?' },
            back: { vi: 'Đều là hoá hơi (lỏng → hơi). Bay hơi chỉ ở mặt chất lỏng, ở mọi nhiệt độ; sôi xảy ra cả trong lòng chất lỏng, ở nhiệt độ sôi (nước: 100 °C).', en: 'Both are vaporisation (liquid → vapour). Evaporation is only at the surface, at any temperature; boiling also happens inside the liquid, at the boiling point (water: 100 °C).' } },
          { id: 'plateau', front: { vi: 'Đun tiếp một nồi nước đang sôi, nhiệt độ của nước thay đổi thế nào?', en: 'If you keep heating a pot of boiling water, how does its temperature change?' },
            back: { vi: 'Không đổi, vẫn 100 °C. Nhiệt đun thêm dùng để chuyển nước sang thể hơi, nên nước cạn nhanh hơn.', en: 'It does not change: still 100 °C. The extra heat turns water into vapour, so the pot runs dry faster.' } },
          { id: 'myth-mist', front: { vi: 'Làn trắng bốc lên trên nồi nước sôi có phải là hơi nước không? Vì sao?', en: 'Is the white cloud above a boiling pot water vapour? Why?' },
            back: { vi: 'Không. Hơi nước không nhìn thấy được. Làn trắng là những giọt nước li ti do hơi nước ngưng tụ.', en: 'No. Water vapour is invisible. The white cloud is tiny drops of condensed vapour.' } },
          { id: 'myth-bubbles', front: { vi: 'Bọt to trong nồi nước đang sôi chứa gì?', en: 'What is inside the big bubbles in boiling water?' },
            back: { vi: 'Hơi nước. Khi sôi, nước hoá hơi ngay trong lòng chất lỏng, tạo thành bọt.', en: 'Water vapour. When water boils, it turns to vapour inside the liquid, making bubbles.' } },
          { id: 'water-cycle', front: { vi: 'Vòng tuần hoàn của nước (lớp 4) có những sự chuyển thể nào? Cho ví dụ.', en: 'Which changes of state are in the water cycle (grade 4)? Give examples.' },
            back: { vi: 'Nước bay hơi; hơi nước ngưng tụ thành mây, mưa rơi. Ở nơi rất lạnh, nước đông đặc thành băng, ấm lên lại nóng chảy.', en: 'Water evaporates; the vapour condenses into clouds and falls as rain. Where it is very cold, water freezes to ice and melts again when it warms.' },
            figure: { svg: figCycle, alt: { vi: 'Sơ đồ bốn sự chuyển thể giữa rắn, lỏng, khí.', en: 'Diagram of the four changes of state between solid, liquid and gas.' } } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("c6-states", [
 {
  "q": "c-boil-temp",
  "img": "boiling-water-pot",
  "h": 225,
  "alt": {
   "vi": "Một chiếc nồi inox sáng mở nắp đựng nước trong đang sôi sủi bọt đều trên bếp, có làn hơi trắng nhẹ bay lên phía trên.",
   "en": "An uncovered stainless steel pot of clear water bubbling steadily at a boil on a kitchen stove with faint white steam rising."
  }
 },
 {
  "q": "p-pond",
  "img": "cold-winter-lake",
  "h": 225,
  "alt": {
   "vi": "Một hồ nước ngoài trời yên ả được bao quanh bởi rừng thông dưới bầu trời mùa đông lạnh giá.",
   "en": "A calm outdoor freshwater lake surrounded by evergreen pine trees under a pale frosty winter sky."
  }
 },
 {
  "q": "a-glass",
  "img": "iced-water-condensation",
  "h": 225,
  "alt": {
   "vi": "Một cốc thuỷ tinh đựng nước lạnh và đá viên đặt trên bàn gỗ, mặt ngoài thành cốc đọng nhiều giọt nước nhỏ trong suốt.",
   "en": "A clear glass filled with cold water and ice cubes on a wooden table, with tiny clear water droplets clinging to the outside surface."
  }
 },
 {
  "q": "a-washing",
  "img": "drying-two-shirts",
  "h": 225,
  "alt": {
   "vi": "Hai chiếc áo phông màu xanh ướt giống nhau: một chiếc phơi ngoài sân có nắng gió và một chiếc treo trong căn phòng kín yên tĩnh.",
   "en": "Two identical wet blue cotton shirts on hangers, one outdoors on a sunny breezy courtyard line and the other inside a quiet shaded room."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
