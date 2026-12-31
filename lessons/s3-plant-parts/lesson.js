/* [rewrite-r2] s3-plant-parts - Cây cần gì? Các bộ phận của cây làm việc gì? (lớp 3, Tự nhiên và Xã hội).
 * Rewritten 30/11/2026 for an 8-9 year old: short sentences, Mekong Delta examples, a virtual two-plant test.
 * All text and drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  /* the shared label, with the English line at least 18 px and at least 1.1 x the font size below the Vietnamese one */
  function T(x, y, vi, en, opts) {
    var size = (opts && opts.size) || 16, more = Math.ceil(size * 1.1) - Math.round(size * 1.05);
    return KL.svg.t(x, y, vi, en, opts).replace(/(<text class="en"[^>]*? y=")([\d.]+)(" font-size=")([\d.]+)/, function (m, a, ty, b, fs) {
      return a + (+ty + more) + b + Math.max(18, +fs);
    });
  }
  var INK = '#1e293b', GREEN = '#15803d', MUTED = '#64748b';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }

  /* ---------- small SVG string helpers ---------- */
  var LEAF = 'M0,0 C-26,-28 -66,-30 -92,-10 C-68,16 -26,18 0,0 Z';
  function leafAt(x, y, side, s, fill, line) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (side * -14) + ') scale(' + (-side * s) + ' ' + s + ')"><path d="' + LEAF + '" fill="' + (fill || '#4ade80') + '" stroke="' + (line || '#15803d') + '" stroke-width="' + (3 / s).toFixed(1) + '" stroke-linejoin="round"/></g>';
  }
  function flowerAt(x, y, r) {
    var out = '';
    for (var k = 0; k < 6; k++) { var a = k * Math.PI / 3; out += '<circle cx="' + (x + Math.cos(a) * r * 1.4).toFixed(1) + '" cy="' + (y + Math.sin(a) * r * 1.4).toFixed(1) + '" r="' + r + '" fill="#f472b6" stroke="#be185d" stroke-width="2.5"/>'; }
    return out + '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.8) + '" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/>';
  }
  /** young bean plant standing at (x, y) = soil level, stem height h px */
  function seedling(x, y, h, opts) {
    opts = opts || {};
    var sw = opts.thin ? 4 : 8, fill = opts.fill || '#4ade80', line = opts.line || '#15803d', s = opts.leaf || 0.7;
    var out = '<path d="M' + x + ',' + y + ' L' + x + ',' + (y - h) + '" stroke="' + (opts.stem || '#4d7c0f') + '" stroke-width="' + sw + '" stroke-linecap="round"/>';
    out += leafAt(x, y - h, -1, s, fill, line) + leafAt(x, y - h, 1, s, fill, line);
    if (opts.pairs > 1) out += leafAt(x, y - h * 0.55, -1, s * 0.9, fill, line) + leafAt(x, y - h * 0.55, 1, s * 0.9, fill, line);
    return out;
  }
  function clearCup(x, y, soil) {   // y = soil level
    return '<path d="M' + (x - 54) + ',' + (y - 14) + ' L' + (x + 54) + ',' + (y - 14) + ' L' + (x + 42) + ',' + (y + 70) + ' L' + (x - 42) + ',' + (y + 70) + ' Z" fill="#e0f2fe" fill-opacity="0.6" stroke="#64748b" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M' + (x - 51) + ',' + y + ' L' + (x + 51) + ',' + y + ' L' + (x + 41) + ',' + (y + 68) + ' L' + (x - 41) + ',' + (y + 68) + ' Z" fill="' + (soil || '#7c4a1d') + '"/>';
  }
  function arrowDef(id, color) {
    return '<marker id="' + id + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + color + '"/></marker>';
  }
  function sunAt(x, y, r) {
    var out = '';
    for (var i = 0; i < 10; i++) { var a = i * Math.PI / 5; out += '<line x1="' + (x + Math.cos(a) * (r + 6)).toFixed(1) + '" y1="' + (y + Math.sin(a) * (r + 6)).toFixed(1) + '" x2="' + (x + Math.cos(a) * (r + 16)).toFixed(1) + '" y2="' + (y + Math.sin(a) * (r + 16)).toFixed(1) + '" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>'; }
    return out + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fbbf24" stroke="#f59e0b" stroke-width="3"/>';
  }
  function seeds(x, y) { return '<ellipse cx="' + (x - 14) + '" cy="' + (y + 8) + '" rx="7" ry="5" fill="#65a30d" stroke="#365314" stroke-width="2"/><ellipse cx="' + (x + 12) + '" cy="' + (y + 10) + '" rx="7" ry="5" fill="#65a30d" stroke="#365314" stroke-width="2"/><ellipse cx="' + x + '" cy="' + (y + 20) + '" rx="7" ry="5" fill="#65a30d" stroke="#365314" stroke-width="2"/>'; }
  function box(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>'; }

  /* Figure (hook): day 0 - two cups of mung beans, one by the window, one inside a dark box */
  var figHook = '<svg viewBox="0 0 400 272" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="272" rx="16" fill="#f8fafc"/>' +
    T(102, 26, 'Cốc A: cửa sổ', 'Cup A: window', { size: 22, weight: 800, fill: INK }) +
    T(298, 26, 'Cốc B: hộp tối', 'Cup B: dark box', { size: 22, weight: 800, fill: INK }) +
    '<rect x="34" y="66" width="136" height="86" rx="6" fill="#dbeafe" stroke="#64748b" stroke-width="3.5"/><line x1="102" y1="66" x2="102" y2="152" stroke="#64748b" stroke-width="3"/><line x1="34" y1="109" x2="170" y2="109" stroke="#64748b" stroke-width="3"/>' +
    '<g transform="translate(68 88) scale(0.72)">' + sunAt(0, 0, 16) + '</g>' +
    '<g transform="translate(102 164) scale(0.64)">' + clearCup(0, 0) + seeds(0, 0) + '</g>' +
    '<path d="M224,74 L372,74 L372,210 L224,210 Z" fill="#a16207" stroke="#713f12" stroke-width="3.5" stroke-linejoin="round"/>' +
    '<path d="M218,74 L378,74 L364,62 L232,62 Z" fill="#ca8a04" stroke="#713f12" stroke-width="3.5" stroke-linejoin="round"/>' +
    '<rect x="238" y="86" width="120" height="116" rx="6" fill="#1e293b"/>' +
    '<g transform="translate(298 152) scale(0.6)">' + clearCup(0, 0) + seeds(0, 0) + '</g>' +
    T(298, 122, '?', '', { size: 30, weight: 800, fill: '#fde68a' }) +
    T(200, 236, 'Tưới nước như nhau', 'Same water for both', { size: 22, weight: 800, fill: '#0369a1' }) +
    '</svg>';

  /* Figure (why): after one week */
  var figWeek = '<svg viewBox="0 0 400 298" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="298" rx="16" fill="#f8fafc"/>' +
    T(102, 26, 'A, sau 1 tuần', 'A, after 1 week', { size: 22, weight: 800, fill: '#14532d' }) +
    T(298, 26, 'B, sau 1 tuần', 'B, after 1 week', { size: 22, weight: 800, fill: '#7c2d12' }) +
    '<g transform="translate(102 184) scale(0.66)">' + clearCup(0, 0) + seedling(0, 0, 116, { pairs: 2, leaf: 0.75 }) + '</g>' +
    '<g transform="translate(298 184) scale(0.66)">' + clearCup(0, 0) + seedling(0, 0, 162, { thin: true, leaf: 0.42, fill: '#fde047', line: '#a16207', stem: '#d9d36a' }) + '</g>' +
    '<line x1="200" y1="64" x2="200" y2="234" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 6"/>' +
    T(102, 260, 'Thấp, xanh, chắc', 'Short, green, firm', { size: 22, weight: 800, fill: GREEN }) +
    T(298, 260, 'Cao, vàng, mảnh', 'Tall, yellow, thin', { size: 22, weight: 800, fill: '#b45309' }) +
    '</svg>';

  /* Figure (practice): white flower in clear water and in blue water, after about one day */
  var figCup = (function () {
    var s = '<svg viewBox="0 0 400 272" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="272" rx="16" fill="#f8fafc"/>' +
      T(102, 26, 'Cốc 1: nước lã', 'Cup 1: plain water', { size: 22, weight: 800, fill: INK }) +
      T(298, 26, 'Cốc 2: nước xanh', 'Cup 2: blue water', { size: 22, weight: 800, fill: INK });
    [102, 298].forEach(function (cx, i) {
      var petal = i ? '#93c5fd' : '#ffffff';
      s += '<g transform="translate(' + cx + ' 30) scale(0.64)">';
      s += '<path d="M0,262 L0,116" stroke="#4d7c0f" stroke-width="9" stroke-linecap="round"/>' + leafAt(0, 196, -1, 0.5) + leafAt(0, 196, 1, 0.5);
      for (var k = 0; k < 6; k++) { var a = k * Math.PI / 3; s += '<circle cx="' + (Math.cos(a) * 24).toFixed(1) + '" cy="' + (96 + Math.sin(a) * 24).toFixed(1) + '" r="17" fill="' + petal + '" stroke="' + (i ? '#1d4ed8' : '#64748b') + '" stroke-width="3"/>'; }
      s += '<circle cx="0" cy="96" r="12" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>';
      s += '<path d="M-44,206 L44,206 L36,286 L-36,286 Z" fill="#e0f2fe" fill-opacity="0.75" stroke="#0369a1" stroke-width="3"/>';
      s += '<path d="M-42,222 L42,222 L36,284 L-36,284 Z" fill="' + (i ? '#2563eb' : '#bae6fd') + '" fill-opacity="' + (i ? 0.7 : 0.5) + '"/></g>';
    });
    return s + T(200, 238, 'Sau khoảng một ngày', 'After about a day', { size: 22, weight: 800, fill: MUTED }) + '</svg>';
  })();

  /* ---------- Picture-first kit (SPEC §21): 400×220 cards, one idea per picture, labels of 1-3 words ---------- */
  var BLUE = '#0369a1', BROWN = '#7c2d12', AMBER = '#b45309', RED = '#dc2626', PURPLE = '#7e22ce';
  function pic(inner, h) { h = h || 220; return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  function arrow(x1, y1, x2, y2, color, dash) {
    var c = color || MUTED, a = Math.atan2(y2 - y1, x2 - x1), hx = x2 - 14 * Math.cos(a - 0.5), hy = y2 - 14 * Math.sin(a - 0.5), kx = x2 - 14 * Math.cos(a + 0.5), ky = y2 - 14 * Math.sin(a + 0.5);
    return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" fill="none" stroke="' + c + '" stroke-width="5" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>' +
      '<path d="M' + hx.toFixed(1) + ',' + hy.toFixed(1) + ' L' + x2 + ',' + y2 + ' L' + kx.toFixed(1) + ',' + ky.toFixed(1) + '" fill="none" stroke="' + c + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  /* soil from y down to the bottom of a 400×220 card (rounded bottom corners) */
  function soil(y) { return '<path d="M0,' + y + ' H400 V204 Q400,220 384,220 H16 Q0,220 0,204 Z" fill="#a9784a"/><line x1="0" y1="' + y + '" x2="400" y2="' + y + '" stroke="#4d7c0f" stroke-width="4"/>'; }
  function drop(x, y, r) { return '<path d="M' + x + ',' + (y - r * 1.7) + ' C' + (x + r) + ',' + (y - r * 0.4) + ' ' + (x + r) + ',' + (y + r) + ' ' + x + ',' + (y + r) + ' C' + (x - r) + ',' + (y + r) + ' ' + (x - r) + ',' + (y - r * 0.4) + ' ' + x + ',' + (y - r * 1.7) + ' Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5"/>'; }
  function minerals(x, y) { return '<circle cx="' + (x - 7) + '" cy="' + y + '" r="5" fill="#c084fc" stroke="' + PURPLE + '" stroke-width="2"/><circle cx="' + (x + 7) + '" cy="' + (y - 3) + '" r="5" fill="#c084fc" stroke="' + PURPLE + '" stroke-width="2"/><circle cx="' + x + '" cy="' + (y + 8) + '" r="5" fill="#c084fc" stroke="' + PURPLE + '" stroke-width="2"/>'; }
  function gas(x, y) { return '<g fill="#e2e8f0" stroke="#64748b" stroke-width="2"><circle cx="' + (x - 8) + '" cy="' + y + '" r="7"/><circle cx="' + (x + 7) + '" cy="' + (y - 5) + '" r="6"/><circle cx="' + (x + 4) + '" cy="' + (y + 9) + '" r="5"/></g>'; }
  function wind(x, y) { return '<g fill="none" stroke="#64748b" stroke-width="4" stroke-linecap="round"><path d="M' + (x - 26) + ',' + (y - 12) + ' H' + (x + 10) + ' q12,0 12,-10 q0,-10 -10,-10"/><path d="M' + (x - 30) + ',' + y + ' H' + (x + 22) + '"/><path d="M' + (x - 26) + ',' + (y + 12) + ' H' + (x + 6) + ' q12,0 12,10 q0,10 -10,10"/></g>'; }
  function cross(x, y, r) { return '<path d="M' + (x - r) + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r) + ' M' + (x + r) + ',' + (y - r) + ' L' + (x - r) + ',' + (y + r) + '" stroke="' + RED + '" stroke-width="7" stroke-linecap="round"/>'; }
  /* a big leaf around (0,0), about 210 × 110, drawn with transform */
  function bigLeaf(x, y, s, fill, line) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-90,30 C-60,-50 60,-70 120,-40 C100,40 -10,70 -90,30 Z" fill="' + (fill || '#4ade80') + '" stroke="' + (line || GREEN) + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M-90,30 Q20,0 120,-40 M-110,52 L-90,30" fill="none" stroke="' + (line || GREEN) + '" stroke-width="3" stroke-linecap="round"/></g>';
  }
  function fruitCut(x, y, r) {
    var s = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fb923c" stroke="#c2410c" stroke-width="3"/><circle cx="' + x + '" cy="' + y + '" r="' + (r - 9) + '" fill="#fed7aa"/>';
    [[-12, -10], [12, -10], [-12, 10], [12, 10]].forEach(function (p) { s += '<ellipse cx="' + (x + p[0]) + '" cy="' + (y + p[1]) + '" rx="5" ry="8" fill="#78350f"/>'; });
    return s + '<path d="M' + x + ',' + (y - r) + ' l3,-10" stroke="#4d7c0f" stroke-width="4" stroke-linecap="round"/>';
  }
  /* rice plant standing at (x, b): h tall, n grains on the drooping ear */
  function rice(x, b, h, leaf, n, grain) {
    var s = '', i, tx = x, ty = b - h;
    [[-38, 0.7], [-20, 0.9], [0, 1], [20, 0.88], [38, 0.68]].forEach(function (l) {
      s += '<path d="M' + x + ',' + b + ' Q' + (x + l[0] * 0.25) + ',' + (b - h * l[1] * 0.6) + ' ' + (x + l[0]) + ',' + (b - h * l[1]) + '" fill="none" stroke="' + leaf + '" stroke-width="5" stroke-linecap="round"/>';
    });
    s += '<path d="M' + tx + ',' + ty + ' Q' + (tx + 26) + ',' + (ty - 10) + ' ' + (tx + 36) + ',' + (ty + 28) + '" fill="none" stroke="#a16207" stroke-width="3"/>';
    for (i = 0; i < n; i++) {
      var t = (i + 1) / (n + 1), px = (1 - t) * (1 - t) * tx + 2 * (1 - t) * t * (tx + 26) + t * t * (tx + 36), py = (1 - t) * (1 - t) * ty + 2 * (1 - t) * t * (ty - 10) + t * t * (ty + 28);
      s += '<ellipse cx="' + (px + (i % 2 ? 6 : -6)).toFixed(1) + '" cy="' + py.toFixed(1) + '" rx="6" ry="4" fill="' + grain + '" stroke="#a16207" stroke-width="1.5"/>';
    }
    return s;
  }
  function pot(x, y) { return '<path d="M' + (x - 40) + ',' + y + ' L' + (x + 40) + ',' + y + ' L' + (x + 30) + ',' + (y + 50) + ' L' + (x - 30) + ',' + (y + 50) + ' Z" fill="#c2410c" stroke="#7c2d12" stroke-width="3" stroke-linejoin="round"/><rect x="' + (x - 44) + '" y="' + (y - 8) + '" width="88" height="12" rx="4" fill="#ea580c" stroke="#7c2d12" stroke-width="3"/>'; }
  var LBL = { size: 22, weight: 800, fill: INK };
  function lbl(color, size) { return { size: size || 22, weight: 800, fill: color || INK }; }

  /* why · chain 1: the plant in the dark */
  var picSeedFood = pic('<ellipse cx="130" cy="120" rx="96" ry="64" fill="#16a34a" stroke="#14532d" stroke-width="4"/>' +
    '<ellipse cx="134" cy="122" rx="80" ry="50" fill="#fde68a" stroke="#ca8a04" stroke-width="3"/>' +
    '<path d="M64,120 q-6,-18 10,-24" fill="none" stroke="#65a30d" stroke-width="6" stroke-linecap="round"/>' +
    T(300, 60, 'thức ăn để dành', 'stored food', lbl(AMBER, 22)) + arrow(282, 100, 196, 118, AMBER));
  var picStretch = pic('<rect x="40" y="18" width="190" height="190" rx="8" fill="#1e293b"/>' +
    '<g transform="translate(132 148) scale(0.62)">' + clearCup(0, 0) + seedling(0, 0, 172, { thin: true, leaf: 0.42, fill: '#fde047', line: '#a16207', stem: '#d9d36a' }) + '</g>' +
    arrow(194, 140, 194, 40, '#fde047', '10 8') + sunAt(312, 52, 18) + T(312, 118, 'tìm ánh sáng', 'looking for light', lbl(AMBER, 22)));
  var picNoLight = pic(sunAt(64, 64, 26) + cross(64, 64, 34) + arrow(120, 84, 158, 98) +
    bigLeaf(250, 98, 0.8, '#fde047', '#a16207') + T(200, 188, 'không có thức ăn mới', 'no new food', lbl(RED, 22)));
  var picWeak = pic('<path d="M74,118 q10,-22 36,-20 q26,-6 34,18 q4,20 -18,24 q-24,10 -40,-4 q-16,-6 -12,-18 Z" fill="#d6c7a1" stroke="#78350f" stroke-width="3" stroke-linejoin="round"/>' +
    T(110, 176, 'hết thức ăn', 'food used up', lbl(BROWN, 22)) +
    '<g transform="translate(285 132) scale(0.62)">' + clearCup(0, 0) + '</g>' +
    '<path d="M285,132 C285,50 340,30 356,86" fill="none" stroke="#d9d36a" stroke-width="5" stroke-linecap="round"/>' +
    leafAt(356, 86, -1, 0.36, '#fde047', '#a16207') + leafAt(356, 86, 1, 0.36, '#fde047', '#a16207'));

  /* why · chain 2: what each part does */
  var picRoot = pic(soil(70) + '<path d="M200,70 L200,22" stroke="#4d7c0f" stroke-width="10" stroke-linecap="round"/>' + leafAt(200, 28, -1, 0.42) + leafAt(200, 28, 1, 0.42) +
    '<g fill="none" stroke="#fde68a" stroke-width="6" stroke-linecap="round"><path d="M200,70 C198,110 180,140 150,170"/><path d="M200,70 C204,112 222,142 254,172"/><path d="M200,70 C200,120 200,160 202,198"/><path d="M190,120 L160,128"/><path d="M210,120 L240,126"/></g>' +
    drop(60, 120, 10) + drop(88, 168, 10) + arrow(80, 124, 140, 140, '#7dd3fc') + minerals(336, 120) + minerals(312, 172) + arrow(322, 128, 262, 146, '#e9d5ff') +
    T(70, 34, 'nước', 'water', lbl(BLUE, 22)) + T(322, 34, 'chất khoáng', 'minerals', lbl(PURPLE, 22)));
  var picStem = pic(soil(176) + '<g fill="none" stroke="#fde68a" stroke-width="5" stroke-linecap="round"><path d="M200,176 C198,192 186,202 170,210"/><path d="M200,176 C202,194 214,204 232,210"/></g>' +
    '<path d="M200,176 L200,40" stroke="#4d7c0f" stroke-width="14" stroke-linecap="round"/>' + leafAt(200, 96, -1, 0.6) + leafAt(200, 96, 1, 0.6) + leafAt(200, 52, -1, 0.5) + leafAt(200, 52, 1, 0.5) +
    arrow(200, 200, 200, 58, '#7dd3fc', '12 8') + T(82, 132, 'thân', 'stem', lbl(GREEN, 22)) + T(314, 140, 'dẫn nước lên', 'carries water up', lbl(BLUE, 22)));
  var picLeafIn = pic(sunAt(56, 46, 22) + T(58, 112, 'ánh sáng', 'light', lbl(AMBER, 22)) + arrow(84, 66, 158, 96, '#f59e0b', '10 8') +
    bigLeaf(220, 120, 0.9) + gas(352, 186) + arrow(334, 176, 292, 150, MUTED, '3 8') + T(362, 140, 'khí', 'a gas', lbl('#334155', 22)));
  var picLeafFood = pic(sunAt(200, 30, 12) + bigLeaf(200, 116, 0.5) +
    drop(20, 82, 8) + T(34, 88, 'nước', 'water', { size: 22, weight: 800, fill: BLUE, anchor: 'start' }) + arrow(104, 88, 142, 106, '#7dd3fc') +
    gas(18, 160) + T(40, 166, 'khí', 'gas', { size: 22, weight: 800, fill: '#334155', anchor: 'start' }) + arrow(94, 162, 142, 132, MUTED) +
    arrow(258, 104, 318, 86, GREEN) + T(390, 88, 'ô-xi', 'oxygen', { size: 22, weight: 800, fill: GREEN, anchor: 'end' }) +
    arrow(258, 130, 286, 150, AMBER) + '<g fill="#fbbf24" stroke="#b45309" stroke-width="2"><circle cx="378" cy="146" r="7"/><circle cx="366" cy="158" r="7"/><circle cx="382" cy="162" r="7"/></g>' +
    T(350, 172, 'thức ăn', 'food', { size: 22, weight: 800, fill: AMBER, anchor: 'end' }));
  var picFlowerFruit = pic('<path d="M66,140 L66,96" stroke="#4d7c0f" stroke-width="6" stroke-linecap="round"/>' + flowerAt(66, 80, 13) + arrow(112, 90, 148, 90) +
    fruitCut(206, 90, 42) + arrow(262, 90, 298, 90) + '<ellipse cx="340" cy="140" rx="40" ry="9" fill="#a9784a"/>' + seedling(340, 138, 54, { leaf: 0.42 }) +
    T(66, 178, 'hoa', 'flower', lbl('#be185d', 22)) + T(206, 178, 'quả, hạt', 'fruit, seeds', lbl('#c2410c', 22)) + T(340, 178, 'cây mới', 'new plant', lbl(GREEN, 22)));

  /* why · chain 3: minerals and fertiliser */
  var picMinerals = (function () {
    var s = soil(64), i;
    for (i = 0; i < 18; i++) s += '<circle cx="' + (20 + (i * 53) % 190) + '" cy="' + (84 + (i * 37) % 120) + '" r="4" fill="#c084fc" stroke="' + PURPLE + '" stroke-width="1.5"/>';
    s += '<circle cx="296" cy="132" r="66" fill="#e0f2fe" stroke="#334155" stroke-width="6"/><line x1="343" y1="179" x2="380" y2="212" stroke="#334155" stroke-width="12" stroke-linecap="round"/>';
    [[270, 112], [310, 104], [292, 140], [326, 150], [262, 158]].forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#c084fc" stroke="' + PURPLE + '" stroke-width="2" opacity="0.75"/>'; });
    return pic(s + T(96, 30, 'chất khoáng', 'minerals', lbl(PURPLE, 22)) + T(292, 30, 'tan trong nước', 'dissolved in water', lbl(BLUE, 22)));
  })();
  var picRiceTwo = pic(sunAt(170, 34, 12) + drop(232, 36, 9) + '<rect x="16" y="158" width="368" height="14" rx="7" fill="#a9784a"/>' +
    rice(104, 160, 112, '#16a34a', 10, '#facc15') + rice(296, 160, 66, '#d9d36a', 3, '#fef3c7') +
    T(110, 188, 'đủ khoáng', 'enough minerals', lbl(GREEN)) + T(296, 188, 'thiếu khoáng', 'too few minerals', lbl(RED)));
  var picHarvest = pic(soil(150) + minerals(60, 186) + minerals(200, 196) + minerals(330, 184) +
    [-14, -7, 0, 7, 14].map(function (d) { return '<path d="M' + (96 + d * 0.4) + ',140 L' + (96 + d * 1.5) + ',78" stroke="#ca8a04" stroke-width="4" stroke-linecap="round"/><ellipse cx="' + (96 + d * 1.5) + '" cy="72" rx="5" ry="9" fill="#facc15" stroke="#a16207" stroke-width="2"/>'; }).join('') + '<rect x="82" y="112" width="28" height="9" rx="3" fill="#92400e"/>' +
    arrow(150, 140, 150, 64, PURPLE) + minerals(166, 108) +
    '<g transform="translate(294 100) rotate(-28)"><rect x="-34" y="-26" width="68" height="56" rx="8" fill="#e9d5ff" stroke="' + PURPLE + '" stroke-width="3"/>' + minerals(0, 2) + '</g>' +
    arrow(322, 126, 322, 148, PURPLE) + T(110, 28, 'lúa lấy đi', 'the crop takes', lbl(BROWN)) + T(300, 28, 'bón phân', 'fertiliser', lbl(PURPLE)));
  var picJustRight = (function () {
    var s = pot(70, 112) + pot(200, 112) + pot(330, 112);
    s += seedling(70, 104, 34, { leaf: 0.34, fill: '#fde68a', line: '#a16207', stem: '#ca8a04' });
    s += seedling(200, 104, 76, { leaf: 0.5, pairs: 2 });
    s += '<path d="M330,104 C330,50 358,40 368,80" fill="none" stroke="#a16207" stroke-width="5" stroke-linecap="round"/>' + leafAt(368, 80, -1, 0.32, '#fde047', '#a16207') + leafAt(368, 80, 1, 0.32, '#fde047', '#a16207');
    s += '<path d="M248,40 l12,14 l22,-28" fill="none" stroke="' + GREEN + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>';
    return pic(s + T(70, 188, 'thiếu', 'too little', lbl(RED)) + T(200, 188, 'vừa đủ', 'just right', lbl(GREEN)) + T(330, 188, 'quá nhiều', 'too much', lbl(RED)));
  })();
  var picRoots = pic(soil(96) + '<path d="M100,96 L100,70" stroke="#4d7c0f" stroke-width="8" stroke-linecap="round"/>' + leafAt(100, 74, -1, 0.3) + leafAt(100, 74, 1, 0.3) +
    '<path d="M100,96 C102,140 100,180 100,208" fill="none" stroke="#fde68a" stroke-width="9" stroke-linecap="round"/>' +
    '<g fill="none" stroke="#fde68a" stroke-width="3" stroke-linecap="round"><path d="M101,120 L72,136"/><path d="M101,132 L132,150"/><path d="M100,152 L76,170"/><path d="M100,166 L126,186"/><path d="M100,186 L82,200"/></g>' +
    '<path d="M300,96 L300,70" stroke="#4d7c0f" stroke-width="8" stroke-linecap="round"/>' + leafAt(300, 74, -1, 0.3) + leafAt(300, 74, 1, 0.3) +
    '<g fill="none" stroke="#fde68a" stroke-width="3.5" stroke-linecap="round">' + [-52, -38, -24, -10, 4, 18, 32, 46].map(function (d) { return '<path d="M300,96 Q' + (300 + d * 0.5) + ',150 ' + (300 + d) + ',196"/>'; }).join('') + '</g>' +
    T(100, 26, 'rễ cọc', 'taproot', lbl(BROWN, 22)) + T(300, 26, 'rễ chùm', 'fibrous roots', lbl(BROWN, 22)));

  /* check c-roots: the plant is out of the wet soil, its broken roots stay behind */
  var picPulled = pic(soil(128) + '<path d="M150,126 Q200,186 250,126 Z" fill="#7c4a1d"/>' +
    '<g fill="none" stroke="#fde68a" stroke-width="5" stroke-linecap="round"><path d="M196,162 C194,176 188,188 180,200"/><path d="M206,162 C210,178 218,188 228,198"/><path d="M178,150 L162,166"/><path d="M224,150 L242,168"/></g>' +
    drop(70, 172, 10) + drop(118, 192, 9) + drop(290, 188, 9) + drop(338, 166, 10) +
    '<path d="M200,92 L200,40" stroke="#4d7c0f" stroke-width="12"/><path d="M193,92 l4,7 l4,-6 l4,6 l3,-7" fill="#fef3c7" stroke="#4d7c0f" stroke-width="2" stroke-linejoin="round"/>' +
    leafAt(200, 74, -1, 0.6) + leafAt(200, 74, 1, 0.6) + leafAt(200, 44, -1, 0.5) + leafAt(200, 44, 1, 0.5));

  /* summary cards */
  var picNeeds = pic('<path d="M200,14 V206 M14,110 H386" stroke="#cbd5e1" stroke-width="2"/>' +
    drop(44, 60, 14) + T(72, 60, 'nước', 'water', { size: 22, weight: 800, fill: BLUE, anchor: 'start' }) +
    sunAt(236, 56, 14) + T(276, 60, 'ánh sáng', 'light', { size: 22, weight: 800, fill: AMBER, anchor: 'start' }) +
    '<ellipse cx="36" cy="162" rx="22" ry="14" fill="#a9784a"/>' + minerals(36, 158) + T(64, 166, 'chất khoáng', 'minerals', { size: 22, weight: 800, fill: PURPLE, anchor: 'start' }) +
    wind(242, 160) + T(280, 166, 'không khí', 'air', { size: 22, weight: 800, fill: '#334155', anchor: 'start' }));
  var picFair = pic(T(200, 28, 'chỉ khác 1 thứ', 'only 1 thing differs', lbl(INK, 22)) + sunAt(40, 92, 16) +
    '<g transform="translate(110 150) scale(0.55)">' + clearCup(0, 0) + seeds(0, 0) + '</g>' + T(110, 108, 'A', 'A', lbl(INK, 26)) +
    '<rect x="220" y="62" width="150" height="148" rx="8" fill="#1e293b"/>' +
    '<g transform="translate(295 150) scale(0.55)">' + clearCup(0, 0) + seeds(0, 0) + '</g>' + T(295, 108, 'B', 'B', lbl('#fde68a', 26)));

  /* Summary map: 400px mobile-first layout — four plant parts + four plant needs */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 572" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="572" rx="16" fill="#f8fafc"/>';
    function cell(x, y, w, h, fill, stroke) { return box(x, y, w, h, fill, stroke); }
    s += T(200, 28, 'CÂY XANH & BỘ PHẬN', 'A PLANT & ITS PARTS', { size: 22, weight: 800, fill: '#14532d' });
    s += cell(14, 66, 180, 100, '#dcfce7', GREEN) + '<g transform="translate(104 94) scale(0.4)">' + sunAt(-52, -6, 14) + bigLeaf(30, 8, 0.55) + '</g>' +
      T(104, 130, 'Lá làm thức ăn', 'Leaves make food', { size: 22, weight: 800, fill: '#14532d' });
    s += cell(206, 66, 180, 100, '#ffffff', MUTED) + '<path d="M296,104 L296,76" stroke="#4d7c0f" stroke-width="7" stroke-linecap="round"/>' + arrow(274, 102, 274, 78, '#38bdf8') + arrow(318, 102, 318, 78, '#38bdf8') +
      T(296, 130, 'Thân dẫn nước', 'Stem moves water', { size: 22, weight: 800, fill: INK });
    s += cell(14, 178, 180, 100, '#fff7ed', AMBER) + '<rect x="54" y="188" width="100" height="26" rx="6" fill="#a9784a"/>' +
      '<g fill="none" stroke="#fde68a" stroke-width="3.5" stroke-linecap="round"><path d="M104,188 L90,210"/><path d="M104,188 L104,211"/><path d="M104,188 L118,210"/></g>' +
      T(104, 242, 'Rễ hút nước', 'Roots take water', { size: 22, weight: 800, fill: BROWN });
    s += cell(206, 178, 180, 100, '#fce7f3', '#be185d') + '<g transform="translate(262 200) scale(0.52)">' + flowerAt(0, 0, 10) + '</g>' + arrow(284, 200, 306, 200) + '<g transform="translate(332 200) scale(0.52)">' + fruitCut(0, 0, 24) + '</g>' +
      T(296, 242, 'Hoa → quả, hạt', '→ fruit, seeds', { size: 22, weight: 800, fill: '#831843' });
    s += cell(14, 290, 372, 268, '#f0f9ff', BLUE) + T(200, 318, 'CÂY CẦN 4 THỨ', 'A PLANT NEEDS 4 THINGS', { size: 22, weight: 800, fill: BLUE }) +
      '<g transform="translate(106 384) scale(0.78)">' + drop(0, 0, 14) + '</g>' + T(106, 424, 'nước', 'water', { size: 22, weight: 800, fill: BLUE }) +
      '<g transform="translate(294 377) scale(0.7)">' + sunAt(0, 0, 14) + '</g>' + T(294, 424, 'ánh sáng', 'light', { size: 22, weight: 800, fill: AMBER }) +
      '<g transform="translate(108 477) scale(0.68)">' + wind(0, 0) + '</g>' + T(106, 518, 'không khí', 'air', { size: 22, weight: 800, fill: '#334155' }) +
      '<g transform="translate(294 478) scale(0.75)"><ellipse cx="0" cy="0" rx="28" ry="16" fill="#a9784a"/>' + minerals(0, -3) + '</g>' + T(294, 518, 'chất khoáng', 'minerals', { size: 22, weight: 800, fill: PURPLE });
    return s + '</svg>';
  })();

  /* ---------- Added 12/12/2026 (Tự soạn theo SGK Tự nhiên và Xã hội 3 (Kết nối tri thức), chủ đề Thực vật và động vật; CẦN KIỂM SGK: số bài; words and picture our own) ---------- */
  /* practice, after p-roots: a white flower just put in blue water, a clock 2 minutes on, a "?" by the petals (petals stay white) */
  var figJustNow = (function () {
    var cx = 160, fy = 54, out = '';
    out += '<path class="stem" d="M' + cx + ',180 L' + cx + ',' + (fy + 14) + '" stroke="#4d7c0f" stroke-width="7" stroke-linecap="round"/>' + leafAt(cx, 104, -1, 0.42) + leafAt(cx, 104, 1, 0.42);
    for (var k = 0; k < 6; k++) {
      var a = k * Math.PI / 3;
      out += '<circle class="petal" cx="' + (cx + Math.cos(a) * 20).toFixed(1) + '" cy="' + (fy + Math.sin(a) * 20).toFixed(1) + '" r="14" fill="#ffffff" stroke="#64748b" stroke-width="3"/>';
    }
    out += '<circle cx="' + cx + '" cy="' + fy + '" r="10" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>';
    out += '<path class="cup" d="M112,112 L208,112 L198,190 L122,190 Z" fill="#e0f2fe" fill-opacity="0.75" stroke="#0369a1" stroke-width="3"/>' +
      '<path class="blue-water" d="M114,128 L206,128 L198,188 L122,188 Z" fill="#38bdf8" fill-opacity="0.85"/>';
    /* clock: minute hand 2 minutes past 12 (12 degrees), hour hand at 3 */
    var ox = 300, oy = 76, r = 34, m = 12 * Math.PI / 180;
    out += '<g class="clock"><circle cx="' + ox + '" cy="' + oy + '" r="' + r + '" fill="#ffffff" stroke="' + INK + '" stroke-width="3"/>';
    for (var h = 0; h < 12; h++) {
      var b = h * Math.PI / 6;
      out += '<line x1="' + (ox + Math.sin(b) * (r - 7)).toFixed(1) + '" y1="' + (oy - Math.cos(b) * (r - 7)).toFixed(1) + '" x2="' + (ox + Math.sin(b) * (r - 2)).toFixed(1) + '" y2="' + (oy - Math.cos(b) * (r - 2)).toFixed(1) + '" stroke="' + MUTED + '" stroke-width="2"/>';
    }
    out += '<path class="elapsed" d="M' + ox + ',' + oy + ' L' + ox + ',' + (oy - r + 4) + ' A' + (r - 4) + ',' + (r - 4) + ' 0 0 1 ' + (ox + Math.sin(m) * (r - 4)).toFixed(1) + ',' + (oy - Math.cos(m) * (r - 4)).toFixed(1) + ' Z" fill="#fdba74"/>' +
      '<line class="minute-hand" x1="' + ox + '" y1="' + oy + '" x2="' + (ox + Math.sin(m) * (r - 8)).toFixed(1) + '" y2="' + (oy - Math.cos(m) * (r - 8)).toFixed(1) + '" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
      '<line class="hour-hand" x1="' + ox + '" y1="' + oy + '" x2="' + (ox + 18) + '" y2="' + oy + '" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="' + ox + '" cy="' + oy + '" r="3" fill="' + INK + '"/></g>';
    out += '<circle cx="222" cy="40" r="20" fill="#ea580c"/>' + T(222, 49, '?', '?', lbl('#ffffff', 26));
    out += T(300, 146, 'Mới một lát', 'Just a moment', lbl(AMBER, 22));
    return pic(out, 220);
  })();

  KL.registerLesson({
    id: 's3-plant-parts',
    version: 10,
    minutes: 22,
    summary: q('Cốc đậu trong tối lại cao hơn cốc ngoài nắng. Vậy nó có khoẻ hơn không? Cây cần gì để sống?', 'The beans in the dark grow taller than the ones in the sun. Are they healthier? What does a plant need to live?'),

    terms: [
      { vi: 'rễ', en: 'root', note: q('bám đất, hút nước và chất khoáng', 'grips the soil, takes in water and minerals') },
      { vi: 'thân', en: 'stem', note: q('nâng cây, dẫn nước lên lá', 'holds the plant up, carries water to the leaves') },
      { vi: 'lá', en: 'leaf', note: q('làm ra thức ăn cho cây', 'makes food for the plant') },
      { vi: 'hoa', en: 'flower' },
      { vi: 'quả', en: 'fruit' },
      { vi: 'hạt', en: 'seed' },
      { vi: 'chất khoáng', en: 'minerals', note: q('chất rất nhỏ tan trong nước ở đất, cây cần đủ', 'tiny things dissolved in soil water; plants need enough') },
      { vi: 'phân bón', en: 'fertiliser', note: q('thêm chất khoáng cho đất', 'adds minerals to the soil') },
      { vi: 'khí ô-xi (oxygen)', en: 'oxygen', note: q('khí trong không khí mà người và vật cần để thở', 'the gas in the air that people and animals breathe') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'THẦY KIỆT', verified: '2026-11-30',
        title: { vi: 'Chức năng các bộ phận của cây', en: 'Functions of plant parts' },
        url: 'https://www.youtube.com/watch?v=hnMaLDm2tcA' },
      { kind: 'video', lang: 'vi', source: 'Bé Tò Mò', verified: '2026-11-30',
        title: { vi: 'Thí nghiệm hoa đổi màu', en: 'Colour-changing flower experiment' },
        url: 'https://www.youtube.com/watch?v=YHAaH0V_vko' },
      { kind: 'video', lang: 'en', source: 'SciShow Kids', verified: '2026-11-30',
        title: { vi: 'Cây có thể mọc khi thiếu đất không?', en: 'Can plants grow without soil?' },
        url: 'https://www.youtube.com/watch?v=TxMdMTzf2YU' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Hạt đậu nảy mầm trong tối và ngoài sáng (tiếng Anh)', 'Bean seedlings grown in the dark and in the light (English)'),
        url: searchUrl('bean plant grown in dark vs light time lapse') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Con gieo hạt đậu xanh vào hai cốc giống nhau. Cốc A để cạnh cửa sổ. Cốc B để trong thùng giấy tối. Ngày nào cũng tưới như nhau.',
          'You sow mung beans in two identical cups. Cup A sits by the window. Cup B sits in a dark cardboard box. Both get the same water every day.'),
        figure: { svg: figHook,
          alt: q('Hai cốc nhựa trong có hạt đậu xanh. Cốc A cạnh cửa sổ có nắng. Cốc B nằm trong một thùng giấy tối.', 'Two clear cups with mung beans. Cup A is by a sunny window. Cup B is inside a dark cardboard box.') },
        prompt: q('Một tuần sau, cây ở cốc nào cao hơn?', 'One week later, which cup has the taller plants?'),
        options: [
          { text: q('Cốc A, ngoài nắng', 'Cup A, in the sun') },
          { text: q('Cốc B, trong tối', 'Cup B, in the dark') },
          { text: q('Cao bằng nhau', 'The same height') }
        ],
        answer: 1,
        reveal: q('Cây trong tối cao hơn! Nhưng thân mảnh, lá vàng nhạt, rất yếu. Cây đang vươn đi tìm ánh sáng. Cao chưa chắc là khoẻ.',
          'The plants in the dark are taller! But their stems are thin and their leaves are pale yellow and weak. They are stretching to find light. Taller is not always healthier.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('**Trò 1:** ghép 5 bộ phận vào đúng chỗ trên cây. **Trò 2:** hai cây đậu. Cây A luôn đủ mọi thứ. Con đổi **một thứ** cho cây B, rồi cho qua từng ngày.',
          '**Game 1:** put the 5 parts in the right places. **Game 2:** two bean plants. Plant A always gets everything. You change **one thing** for plant B, then skip day by day.'),
        widget: 's3-plant-parts/plant-lab',
        tasks: [
          { id: 'build', auto: true, text: q('Ở trò 1, con ghép đủ rễ, thân, lá, hoa, quả. Đọc việc của từng bộ phận.', 'Game 1: place the root, stem, leaf, flower and fruit. Read what each part does.') },
          { id: 'dry', auto: true, text: q('Ở trò 2, chọn “Không tưới” cho cây B. Cho qua 3 ngày trở lên. Cây B thế nào?', 'Game 2: choose “No water” for plant B. Go to day 3 or later. What happens to B?') },
          { id: 'dark', auto: true, text: q('Cho B nước lại, rồi chọn “Trong tối”. Qua 7 ngày. Cây nào cao hơn? Lá màu gì?', 'Give B water again, then choose “Dark”. Go to day 7. Which plant is taller? What colour are the leaves?') },
          { id: 'minerals', auto: true, text: q('Cho B nắng lại, rồi chọn “Cát thiếu khoáng”. Ngày 3 có khác không? Ngày 10 thì sao?', 'Give B light again, then choose “Poor sand”. Is it different on day 3? And on day 10?') },
          { id: 'too-much', auto: true, text: q('Thử “Ngập úng” hoặc “Quá nhiều phân”. Qua 5 ngày. Nhiều quá có tốt không?', 'Try “Flooded” or “Too much fertiliser”. Go to day 5. Is more always better?') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Mỗi lần chỉ đổi **một thứ** cho cây B. Thiếu thứ nào, cây cũng yếu đi.',
            'Change only **one thing** for plant B each time. Whatever is missing, the plant gets weak.') },
          { type: 'figure', svg: picNeeds,
            alt: q('Bốn thứ cây cần: nước, ánh sáng, không khí, chất khoáng.', 'The four things a plant needs: water, light, air, minerals.'),
            caption: q('Cây cần đủ 4 thứ.', 'A plant needs all 4.') },
          { type: 'figure', svg: figWeek,
            alt: q('Sau một tuần. Cây A thấp hơn, lá xanh, thân chắc. Cây B trong tối cao hơn, thân mảnh, lá nhỏ màu vàng.', 'After one week. Plant A is shorter, green, with a strong stem. Plant B from the dark is taller, thin, with small yellow leaves.'),
            caption: q('Cao hơn chưa chắc khoẻ hơn.', 'Taller is not always healthier.') },
          { type: 'chain', title: q('Vì sao cây trong tối lại cao hơn?', 'Why does the plant in the dark grow taller?'), items: [
            { svg: picSeedFood, alt: q('Hạt đậu xanh bổ đôi: bên trong có phần thức ăn để dành.', 'A mung bean cut open: inside is its stored food.'),
              text: q('Hạt đậu có sẵn một ít thức ăn để dành.', 'A bean seed holds a little stored food.') },
            { svg: picStretch, alt: q('Trong thùng tối, cây đậu mảnh, vàng, vươn thật cao về phía ánh sáng bên ngoài.', 'In a dark box, a thin yellow bean plant stretches up high towards the light outside.'),
              text: q('Trong tối, cây dùng thức ăn đó để vươn thật nhanh, tìm ánh sáng.', 'In the dark, the plant uses that food to stretch fast, looking for light.') },
            { svg: picNoLight, alt: q('Mặt Trời bị gạch chéo. Lá màu vàng, không làm được thức ăn mới.', 'The Sun is crossed out. The leaf is yellow and makes no new food.'),
              text: q('Không có ánh sáng, lá không làm được thức ăn, không xanh được.', 'With no light, leaves cannot make food or turn green.') },
            { svg: picWeak, alt: q('Vỏ hạt đã teo vì hết thức ăn. Cây đậu gục xuống, lá vàng.', 'The seed has shrunk because its food is used up. The bean plant flops over, with yellow leaves.'),
              text: q('Hết thức ăn để dành, cây yếu dần rồi chết. Cây cần ánh sáng.', 'When the stored food runs out, the plant weakens and dies. Plants need light.') }
          ] },
          { type: 'callout', kind: 'real', text: q('Giá đỗ con ăn được ủ trong chỗ tối. Vì thế giá dài, trắng, mềm. Đó là cây đậu xanh còn non.',
            'The bean sprouts you eat are grown in the dark. That is why they are long, white and soft. They are young mung bean plants.') },
          { type: 'chain', title: q('Mỗi bộ phận làm việc gì?', 'What does each part do?'), items: [
            { svg: picRoot, alt: q('Rễ nằm trong đất. Nước và chất khoáng đi vào rễ.', 'Roots in the soil. Water and minerals go into the roots.'),
              text: q('**Rễ** bám chặt vào đất. Rễ hút nước và chất khoáng.', '**Roots** grip the soil. They take in water and minerals.') },
            { svg: picStem, alt: q('Mũi tên xanh đi từ rễ, theo thân, lên tới lá.', 'A blue arrow goes from the roots, up the stem, to the leaves.'),
              text: q('**Thân** nâng lá lên cao, dẫn nước từ rễ lên lá.', 'The **stem** holds the leaves up and carries water to them.') },
            { svg: picLeafIn, alt: q('Ánh sáng chiếu vào lá. Một loại khí từ không khí đi vào lá.', 'Light shines on a leaf. A gas from the air goes into the leaf.'),
              text: q('**Lá** đón ánh sáng và lấy một loại khí từ không khí.', '**Leaves** catch light and take in a gas from the air.') },
            { svg: picLeafFood, alt: q('Có nắng, lá dùng nước và khí để làm thức ăn. Lá nhả khí ô-xi ra.', 'With sunlight, the leaf uses water and the gas to make food. It gives off oxygen.'),
              text: q('Có ánh sáng, lá dùng nước và khí đó làm thức ăn, nhả ô-xi.', 'With light, leaves use water and that gas to make food, and give off oxygen.') },
            { svg: picFlowerFruit, alt: q('Hoa, rồi quả có hạt bên trong, rồi hạt mọc thành cây mới.', 'A flower, then a fruit with seeds inside, then a seed grows into a new plant.'),
              text: q('Thức ăn nuôi cả cây. **Hoa** thành **quả**, trong quả có **hạt**.', 'The food feeds the whole plant. A **flower** becomes a **fruit** with **seeds** inside.') }
          ] },
          { type: 'check', question: { id: 'c-roots', type: 'mcq',
            prompt: q('Nhổ cây rau lên, rễ đứt hết. Đất vẫn ướt. Vì sao rau héo?', 'You pull up a vegetable and all its roots break. The soil is still wet. Why does it wilt?'),
            figure: { svg: picPulled, alt: q('Cây rau đã bị nhổ lên khỏi đất ướt. Rễ đứt hết, nằm lại trong đất.', 'A vegetable plant pulled up out of the wet soil. All its roots broke off and stayed in the soil.') },
            options: [
              { text: q('Không còn rễ để hút nước', 'No roots left to take in water'), correct: true, feedback: q('Đúng. Nước vào cây qua rễ. Mất rễ thì nước trong đất không vào được.', 'Yes. Water gets into the plant through the roots. Without roots, the water in the soil cannot get in.') },
              { text: q('Lá bị mất hết ánh sáng nên héo', 'The leaves lost all their light'), feedback: q('Nắng vẫn chiếu vào lá. Cây héo vì thiếu nước, không phải vì thiếu nắng.', 'The sun still shines on the leaves. The plant wilts from lack of water, not lack of light.') },
              { text: q('Đất ướt quá làm thân bị úng', 'The wet soil drowned the stem'), feedback: q('Thân đã được nhổ khỏi đất rồi. Vấn đề là nước không vào được cây.', 'The stem is out of the soil now. The problem is that water cannot get into the plant.') }
            ],
            explain: q('Rễ là cửa cho nước đi vào cây.', 'Roots are the door that lets water into the plant.') } },
          { type: 'callout', kind: 'myth', text: q('**“Ban đêm cây cũng nhả khí ô-xi.”** Chưa đúng. Lá chỉ làm thức ăn và nhả ô-xi khi có ánh sáng. Cây thì thở cả ngày lẫn đêm, giống con.',
            '**“Plants give off oxygen at night too.”** Not true. Leaves make food and give off oxygen only when there is light. But plants breathe day and night, like you.') },
          { type: 'callout', kind: 'myth', text: q('**“Cây ăn đất.”** Chưa đúng. Đất giữ cây đứng vững và cho rễ nước, chất khoáng.',
            '**“Plants eat soil.”** Not true. Soil holds the plant up and gives its roots water and minerals.') },
          { type: 'chain', title: q('Vì sao người trồng lúa phải bón phân?', 'Why do rice farmers use fertiliser?'), items: [
            { svg: picMinerals, alt: q('Đất có rất nhiều hạt chất khoáng nhỏ. Kính lúp cho thấy chúng tan trong nước.', 'The soil holds many tiny bits of minerals. A magnifier shows them dissolved in water.'),
              text: q('Chất khoáng là những chất rất nhỏ trong đất. Chúng tan trong nước.', 'Minerals are tiny things in the soil. They dissolve in water.') },
            { svg: picRoot, alt: q('Nước và chất khoáng cùng đi vào rễ.', 'Water and minerals go into the roots together.'),
              text: q('Rễ hút chất khoáng cùng với nước. Cây cần **đủ** chất khoáng.', 'Roots take in minerals with the water. A plant needs **enough** minerals.') },
            { svg: picRiceTwo, alt: q('Hai cây lúa cùng có nắng và nước. Cây đủ khoáng cao, xanh, nhiều hạt. Cây thiếu khoáng còi, vàng, ít hạt.', 'Two rice plants, both with sun and water. With enough minerals: tall, green, many grains. With too few: small, yellow, few grains.'),
              text: q('Thiếu chất khoáng: cây còi, lá vàng, ít hạt, dù đủ nắng, nước.', 'Too few minerals: small, yellow, few grains, even with sun and water.') },
            { svg: picHarvest, alt: q('Lúa gặt mang chất khoáng ra khỏi ruộng. Bao phân bón đổ chất khoáng trở lại đất.', 'The harvested rice carries minerals out of the field. A bag of fertiliser puts minerals back into the soil.'),
              text: q('Mỗi vụ lúa lấy đi chất khoáng. Bón phân để trả lại cho đất.', 'Each rice crop takes minerals away. Fertiliser puts them back into the soil.') },
            { svg: picJustRight, alt: q('Ba chậu cây: thiếu thì còi, vừa đủ thì xanh tốt, quá nhiều thì héo.', 'Three pots: too little and the plant is small, just right and it is healthy, too much and it wilts.'),
              text: q('Thiếu thì cây còi. Bón quá nhiều sẽ hại rễ.', 'Too little and the plant stays small. Too much hurts the roots.') }
          ] },
          { type: 'check', question: { id: 'c-minerals', type: 'mcq',
            prompt: q('Cây B trồng trong cát thiếu khoáng. Đủ nước, đủ nắng. Sau 10 ngày, cây thế nào?', 'Plant B grows in poor sand, with enough water and sun. What is it like after 10 days?'),
            options: [
              { text: q('Còi hơn, lá vàng nhạt', 'Smaller, with pale yellow leaves'), correct: true, feedback: q('Đúng. Đủ nước và nắng vẫn chưa đủ. Cây còn cần chất khoáng.', 'Yes. Water and sun are not enough. A plant also needs minerals.') },
              { text: q('Khoẻ như cây A, vì đủ nước và nắng', 'As healthy as A, with water and sun'), feedback: q('Mấy ngày đầu thì giống. Nhưng ở trò 2, đến ngày 10 cây B còi và vàng. Cây còn cần chất khoáng.', 'For the first days, yes. But in game 2, by day 10 plant B was small and yellow. It needs minerals too.') },
              { text: q('Héo khô ngay hôm sau', 'Wilts and dries out the next day'), feedback: q('Cây vẫn có nước nên không héo ngay. Thiếu chất khoáng làm cây lớn chậm, lá vàng dần.', 'The plant still has water, so it does not wilt at once. Few minerals make it grow slowly and turn yellow.') }
            ],
            explain: q('Cây cần đủ cả nước, ánh sáng, không khí và chất khoáng.', 'A plant needs enough water, light, air and minerals, all together.') } },
          { type: 'callout', kind: 'myth', text: q('**“Rễ chỉ để giữ cây. Tưới càng nhiều càng tốt.”** Chưa đúng. Rễ còn hút nước. Con thử “Ngập úng” ở trò 2 nhé. Lúa, rau muống có cách riêng.',
            '**“Roots only hold the plant. More water is always better.”** Not true. Roots also take in water. Try “Flooded” in game 2. Rice and water spinach have their own ways.') },
          { type: 'figure', svg: picRoots,
            alt: q('Hai kiểu rễ. Rễ cọc: một rễ to và nhiều rễ con. Rễ chùm: nhiều rễ nhỏ dài gần bằng nhau.', 'Two kinds of roots. Taproot: one big root with small side roots. Fibrous roots: many thin roots of about the same size.'),
            caption: q('Rễ cọc: xoài, đậu. Rễ chùm: lúa, hành.', 'Taproot: mango, bean. Fibrous: rice, spring onion.') },
          { type: 'callout', kind: 'model', text: q('Trò chơi là hình vẽ đơn giản. Số ngày và số cm chỉ để so sánh. Cây thật lớn nhanh hay chậm còn tuỳ loại cây và thời tiết.',
            'The games are simple drawings. The days and centimetres are only for comparing. Real plants grow faster or slower depending on the kind of plant and the weather.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ cả bài. Bốn ô trên: lá làm thức ăn, thân dẫn nước, rễ hút nước, hoa thành quả và hạt. Ô dưới: cây cần nước, ánh sáng, không khí, chất khoáng.',
            'Map of the lesson. Four boxes: leaves make food, the stem carries water, roots take in water, flowers become fruit and seeds. Bottom box: a plant needs water, light, air and minerals.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picStem, alt: q('Nước đi từ rễ, theo thân lên lá.', 'Water goes from the roots up the stem to the leaves.'),
            text: q('Rễ hút nước. Thân dẫn nước lên.', 'Roots take in water. The stem carries it up.') },
          { svg: picLeafFood, alt: q('Lá dùng nắng, nước và khí để làm thức ăn, nhả ô-xi.', 'The leaf uses light, water and a gas to make food, and gives off oxygen.'),
            text: q('Lá đón nắng, làm thức ăn cho cây.', 'Leaves catch light and make the food.') },
          { svg: picFlowerFruit, alt: q('Hoa thành quả, hạt trong quả mọc thành cây mới.', 'A flower becomes a fruit; its seeds grow into new plants.'),
            text: q('Hoa thành quả. Hạt mọc cây mới.', 'Flowers become fruit. Seeds grow new plants.') },
          { svg: picNeeds, alt: q('Nước, ánh sáng, không khí, chất khoáng.', 'Water, light, air, minerals.'),
            text: q('Cần nước, nắng, không khí, chất khoáng.', 'It needs water, light, air and minerals.') },
          { svg: picJustRight, alt: q('Ba chậu: thiếu, vừa đủ, quá nhiều.', 'Three pots: too little, just right, too much.'),
            text: q('Nước, phân bón: thiếu hay thừa đều hại.', 'Water, fertiliser: too little or too much both hurt.') },
          { svg: picFair, alt: q('Hai cốc đậu giống nhau, chỉ khác là cốc B ở trong tối.', 'Two identical cups of beans; the only difference is that cup B is in the dark.'),
            text: q('Thử công bằng: mỗi lần đổi một thứ.', 'Fair test: change one thing at a time.') }
        ],
        links: [
          { lesson: 's3-day-night', note: q('Lá chỉ làm thức ăn khi có ánh sáng. Bài ngày và đêm cho biết vì sao có lúc sáng, lúc tối.', 'Leaves make food only in the light. The day and night lesson shows why it is light or dark.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-jobs', type: 'classify', kind: 'explain',
            prompt: q('Việc này là của bộ phận nào?', 'Which part does this job?'),
            buckets: [{ id: 'root', label: q('Rễ', 'Root') }, { id: 'stem', label: q('Thân', 'Stem') }, { id: 'leaf', label: q('Lá', 'Leaf') }, { id: 'flower', label: q('Hoa và quả', 'Flower and fruit') }],
            items: [
              { text: q('Hút nước từ đất', 'Takes in water from the soil'), bucket: 'root', feedback: q('Rễ nằm trong đất nên hút được nước ở đó.', 'Roots are in the soil, so they take in the water there.') },
              { text: q('Bám chặt đất cho cây khỏi đổ', 'Grips the soil so the plant does not fall'), bucket: 'root', feedback: q('Rễ bám đất như cái neo giữ thuyền.', 'Roots hold the soil like an anchor holds a boat.') },
              { text: q('Dẫn nước lên cao', 'Carries water up high'), bucket: 'stem', feedback: q('Thân nối rễ với lá. Nước đi theo thân lên lá.', 'The stem joins roots to leaves. Water travels up it to the leaves.') },
              { text: q('Nâng lá lên đón nắng', 'Lifts the leaves up to the sun'), bucket: 'stem', feedback: q('Thân đưa lá lên cao, chỗ có nhiều nắng.', 'The stem raises the leaves high, where there is more sun.') },
              { text: q('Làm ra thức ăn cho cây', 'Makes food for the plant'), bucket: 'leaf', feedback: q('Lá dùng ánh sáng để làm thức ăn.', 'Leaves use light to make food.') },
              { text: q('Nhả khí ô-xi khi có nắng', 'Gives off oxygen in sunlight'), bucket: 'leaf', feedback: q('Khi làm thức ăn, lá nhả khí ô-xi ra không khí.', 'While making food, leaves give off oxygen into the air.') },
              { text: q('Chứa hạt để mọc cây mới', 'Holds seeds for new plants'), bucket: 'flower', feedback: q('Hoa thành quả. Trong quả có hạt.', 'The flower becomes a fruit, with seeds inside.') }
            ],
            explain: q('Mỗi bộ phận có việc riêng. Cây cần tất cả cùng làm việc.', 'Each part has its own job. The plant needs them all working together.') },

          { id: 'p-water-path', type: 'order', kind: 'explain',
            prompt: q('Nước đi qua cây theo thứ tự nào? Xếp từ đầu đến cuối.', 'In what order does water travel through a plant? Put it from start to end.'),
            items: [
              { text: q('Nước ở trong đất', 'Water is in the soil') },
              { text: q('Rễ hút nước vào', 'Roots take the water in') },
              { text: q('Thân dẫn nước lên', 'The stem carries it up') },
              { text: q('Lá dùng nước làm thức ăn', 'Leaves use it to make food') }
            ],
            wrongFeedback: q('Con nghĩ xem, nước bắt đầu ở đâu? Ai hút nó vào? Ai đưa nó lên?', 'Think: where does the water start? Who takes it in? Who carries it up?'),
            explain: q('Đất, rễ, thân, lá. Nước luôn vào cây qua rễ trước.', 'Soil, root, stem, leaf. Water enters the plant through the roots first.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Tí nói: “Cây trong tối cao hơn. Vậy cây không cần ánh sáng.” Tí sai ở đâu?', 'Ti says: “The plant in the dark is taller. So plants do not need light.” What is wrong?'),
            options: [
              { text: q('Cao hơn nhưng yếu, rồi sẽ chết', 'Taller but weak, and it will die'), correct: true, feedback: q('Đúng. Cây vươn dài để tìm ánh sáng. Lá vàng nên không làm được thức ăn.', 'Yes. The plant stretches to find light. Its leaves are yellow and cannot make food.') },
              { text: q('Tí đúng, cây cao hơn là khoẻ hơn', 'Ti is right, taller means healthier'), feedback: q('Con nhìn lại cây B ở trò 2. Nó cao nhưng thân mảnh, lá vàng, và đến ngày 14 thì rũ xuống.', 'Look again at plant B in game 2: tall, but thin with yellow leaves. By day 14 it flops over.') },
              { text: q('Cây trong tối thấp hơn', 'The plant in the dark is shorter'), feedback: q('Cây trong tối đúng là cao hơn. Thước đo ở trò 2 cho thấy điều đó. Cái sai nằm ở chỗ khác.', 'The plant in the dark really is taller. The ruler in game 2 shows it. The mistake is somewhere else.') }
            ],
            explain: q('Phải xem cả màu lá và độ chắc của thân, không chỉ chiều cao.', 'Look at leaf colour and how strong the stem is, not only the height.') },

          { id: 'p-soil', type: 'mcq', kind: 'explain',
            prompt: q('Cây xoài con lớn lên nhiều. Đất trong chậu gần như không vơi. Vì sao?', 'A young mango tree grows a lot, but the soil in its pot hardly goes down. Why?'),
            options: [
              { text: q('Rễ ăn đất rồi mọc thêm đất mới', 'Roots eat soil and new soil grows back'), feedback: q('Đất không tự mọc thêm. Nếu cây ăn đất thì chậu phải vơi đi nhiều.', 'Soil does not grow back. If plants ate soil, the pot would go down a lot.') },
              { text: q('Lá làm thức ăn từ nước và khí', 'Leaves make food from water and a gas'), correct: true, feedback: q('Đúng. Cây không ăn đất. Lá làm thức ăn nhờ ánh sáng.', 'Yes. Plants do not eat soil. Leaves make food using light.') },
              { text: q('Cây chỉ ăn phân bón, không ăn đất', 'It eats only fertiliser, not soil'), feedback: q('Phân bón thêm chất khoáng cho đất. Cây cần chất khoáng, nhưng thức ăn chính vẫn do lá làm.', 'Fertiliser adds minerals to the soil. Plants need minerals, but the food itself is made by the leaves.') }
            ],
            explain: q('Thức ăn của cây do lá làm ra. Đất cho nước và chất khoáng.', 'A plant’s food is made by its leaves. Soil gives water and minerals.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Sâu ăn hết lá của cây rau. Cây vẫn có nắng và nước. Rồi sao?', 'Caterpillars eat all the leaves of a vegetable plant. It still has sun and water. What next?'),
            options: [
              { text: q('Rễ sẽ làm thức ăn thay cho lá', 'The roots will make the food instead'), feedback: q('Rễ nằm dưới đất tối. Rễ hút nước, không làm thức ăn nhờ nắng.', 'Roots are down in the dark soil. They take in water but do not make food with light.') },
              { text: q('Cây yếu dần vì không còn lá', 'It gets weak, because the leaves are gone'), correct: true, feedback: q('Đúng. Lá là nơi làm thức ăn. Mất lá thì cây đói dần.', 'Yes. Leaves are where food is made. Without them the plant slowly starves.') },
              { text: q('Cây lớn nhanh vì nhẹ hơn', 'It grows faster, being lighter'), feedback: q('Lá không làm cây nặng nề. Lá là nhà bếp, mất lá thì không có thức ăn.', 'Leaves are not a load. They are the kitchen; with no leaves there is no food.') }
            ],
            explain: q('Lá là nhà bếp của cây.', 'Leaves are the plant’s kitchen.') },

          { id: 'p-cup', type: 'mcq', kind: 'predict', figure: { svg: figCup,
              alt: q('Hai bông hoa trắng. Bông ở cốc nước lã vẫn trắng. Bông ở cốc nước pha màu xanh có cánh ngả xanh.', 'Two white flowers. The one in plain water stays white. The one in blue water has bluish petals.') },
            prompt: q('Sau một ngày, chỉ hoa ở cốc 2 ngả xanh. Điều này cho thấy gì?', 'After a day, only the flower in cup 2 turns blue. What does this show?'),
            options: [
              { text: q('Thân dẫn nước lên tới hoa', 'The stem carries water up to the flower'), correct: true, feedback: q('Đúng. Nước màu đi theo thân lên cánh hoa. Màu giúp ta thấy đường đi của nước.', 'Yes. The coloured water climbs the stem to the petals. The colour lets us see where water goes.') },
              { text: q('Nắng làm cánh hoa đổi màu', 'Sunlight changes the petal colour'), feedback: q('Hai cốc cùng nắng, mà hoa ở cốc 1 vẫn trắng. Vậy không phải do nắng.', 'Both cups get the same sun, but the flower in cup 1 stays white. So it is not the sun.') },
              { text: q('Cánh hoa hút màu từ không khí', 'The petals take colour from the air'), feedback: q('Hai cốc cùng không khí, mà chỉ một bông đổi màu. Màu chỉ có trong nước cốc 2.', 'Both cups share the same air, but only one flower changed. The colour is only in cup 2’s water.') }
            ],
            explain: q('Cốc 1 là cốc để so sánh. Chỉ khác nhau ở màu nước.', 'Cup 1 is there to compare. The only difference is the water colour.') },

          { id: 'p-roots', type: 'classify', kind: 'real-world',
            prompt: q('Cây này có rễ cọc hay rễ chùm?', 'Does this plant have a taproot or fibrous roots?'),
            buckets: [{ id: 'tap', label: q('Rễ cọc', 'Taproot') }, { id: 'fib', label: q('Rễ chùm', 'Fibrous roots') }],
            items: [
              { text: q('Cây lúa', 'Rice'), bucket: 'fib', feedback: q('Nhổ cây lúa lên, con thấy một chùm rễ nhỏ như râu.', 'Pull up a rice plant and you see a bunch of thin roots, like a beard.') },
              { text: q('Cây hành', 'Spring onion'), bucket: 'fib', feedback: q('Gốc hành có nhiều rễ trắng nhỏ bằng nhau.', 'The base of a spring onion has many small white roots of the same size.') },
              { text: q('Cây ngô (bắp)', 'Corn'), bucket: 'fib', feedback: q('Cây bắp có nhiều rễ to gần bằng nhau, không có một rễ chính.', 'Corn has many roots of about the same size, with no single main root.') },
              { text: q('Cây xoài', 'Mango tree'), bucket: 'tap', feedback: q('Cây xoài có một rễ cái to cắm sâu xuống đất.', 'A mango tree has one big main root that goes deep.') },
              { text: q('Cây đậu xanh', 'Mung bean'), bucket: 'tap', feedback: q('Cây đậu con có một rễ chính, mọc ra nhiều rễ con.', 'A young bean plant has one main root with many side roots.') },
              { text: q('Cây cải', 'Mustard greens'), bucket: 'tap', feedback: q('Cây cải có một rễ chính ở giữa.', 'Mustard greens have one main root in the middle.') }
            ],
            explain: q('Rễ cọc có một rễ to và nhiều rễ con. Rễ chùm có nhiều rễ nhỏ gần bằng nhau.', 'Taproot: one big root with small ones. Fibrous: many thin roots of about the same size.') },

          /* Added 12/12/2026 (Tự soạn theo SGK Tự nhiên và Xã hội 3 (Kết nối tri thức), chủ đề Thực vật và động vật; CẦN KIỂM SGK: số bài; words and picture our own). Đổi dữ kiện so với p-cup: "sau một ngày" thành "mới cắm được một lát". */
          { id: 's3-pp-whatif-soon', type: 'mcq', kind: 'what-if',
            figure: { svg: figJustNow, alt: q('Bông hoa trắng cắm trong cốc nước màu xanh dương cạnh đồng hồ nhỏ ghi Mới một lát và dấu hỏi ở gần cánh hoa.', 'A white flower in a cup of blue water beside a small clock labelled Just a moment and a question mark near the petals.') },
            prompt: q('Bông hoa trắng mới cắm vào cốc nước xanh được một lát. Cánh hoa thế nào?', 'A white flower was just placed in a cup of blue water a moment ago. How are the petals?'),
            options: [
              { text: q('Chưa ngả xanh vì nước lên từ từ', 'Not blue yet; water rises slowly'), correct: true, feedback: q('Đúng! Nước màu cần thời gian đi từ gốc dọc theo thân mới lên tới cánh hoa.', 'Right! Coloured water needs time to travel up the stem before reaching the petals.') },
              { text: q('Đã ngả xanh hết ngay sau khi cắm', 'Already completely blue right away'), feedback: q('Nước phải đi dọc thân cây rồi mới tới cánh hoa nên cần thời gian, không đổi màu ngay.', 'Water must travel up the stem to reach the petals, so it takes time and does not turn blue at once.') },
              { text: q('Sẽ không bao giờ ngả sang màu xanh', 'The petals will never turn blue at all'), feedback: q('Thân có dẫn nước màu lên hoa. Để lâu, như một ngày, cánh hoa sẽ ngả xanh.', 'The stem does carry coloured water up. After longer, like a day, the petals turn blue.') }
            ],
            explain: q('Thân cây dẫn nước từ cốc lên cánh hoa dần dần. Mới cắm một lát nước chưa lên kịp, để lâu hơn cánh hoa sẽ ngả xanh.', 'The stem carries water from the cup up to the petals slowly. A moment is too soon, but after longer the petals turn blue.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Nhà con có vài chậu cây trên ban công. Ngoài đồng, chú Tư đang trồng lúa. Con giúp mọi người nhé.', 'Your home has a few pots on the balcony. Out in the fields, Uncle Tu grows rice. Help everyone out.'),
        questions: [
          { id: 'a-balcony', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 333\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#2563eb\" font-weight=\"700\" y=\"46\" font-size=\"22\">Tưới ngày 3 lần</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#2563eb\" font-weight=\"700\" y=\"71\" font-size=\"18\">Water 3 times a day</text></g><path d=\"M200,95 L200,123 M193,114 L200,123 L207,114\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"129\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#f0fdfa\" stroke=\"#0f766e\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#0f766e\" font-weight=\"700\" y=\"161\" font-size=\"22\">Đất sũng nước</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#0f766e\" font-weight=\"700\" y=\"186\" font-size=\"18\">Soggy soil</text></g><path d=\"M200,210 L200,238 M193,229 L200,238 L207,229\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"244\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#fffbeb\" stroke=\"#d97706\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#d97706\" font-weight=\"700\" y=\"276\" font-size=\"22\">Lá vàng: vì sao?</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#d97706\" font-weight=\"700\" y=\"301\" font-size=\"18\">Yellow leaves: why?</text></g></svg>", alt: { vi: 'Sơ đồ: tưới ngày 3 lần, đất sũng nước, lá vàng kèm câu hỏi vì sao.', en: 'Diagram: watered 3 times a day, soggy soil, yellow leaves and the question why.' } },
            prompt: q('Chậu hoa trên ban công tưới ngày ba lần. Đất lúc nào cũng sũng nước. Lá vàng dần. Vì sao?', 'A flower pot on the balcony is watered three times a day. The soil is always soggy. The leaves slowly turn yellow. Why?'),
            options: [
              { text: q('Cây thiếu nước, cần tưới thêm', 'It still lacks water, so water it more'), feedback: q('Đất đã sũng nước rồi. Tưới thêm làm rễ càng thiếu không khí.', 'The soil is already soggy. More water leaves the roots even shorter of air.') },
              { text: q('Rễ ngập lâu nên thiếu không khí', 'The roots are flooded and lack air'), correct: true, feedback: q('Đúng. Rễ cũng cần không khí. Tưới ít lại, dùng chậu có lỗ thoát nước.', 'Yes. Roots need air too. Water less and use a pot with a drainage hole.') },
              { text: q('Ban công nhiều nắng quá nên lá vàng', 'The balcony is too sunny, so leaves yellow'), feedback: q('Lá cần ánh sáng để làm thức ăn. Ở đây đất sũng nước mới là điều lạ.', 'Leaves need light to make food. What is wrong here is the soggy soil.') }
            ],
            explain: q('Nước phải vừa đủ. Rễ cần cả nước và không khí.', 'Water must be just right. Roots need both water and air.') },

          { id: 'a-fert', type: 'mcq', kind: 'real-world',
            prompt: q('Ruộng chú Tư trồng nhiều vụ mà không bón phân. Lúa còi, lá vàng, dù đủ nước, đủ nắng. Chú nên làm gì?', 'Uncle Tu has grown many crops without fertiliser. The rice is small and yellow, with enough water and sun. What should he do?'),
            options: [
              { text: q('Bón phân vừa đủ, đúng loại lúa cần', 'Add the right fertiliser, just enough'), correct: true, feedback: q('Đúng. Các vụ lúa trước đã lấy đi chất khoáng. Bón phân đúng cách để bổ sung lại.', 'Yes. Earlier crops took minerals out of the soil. The right fertiliser puts them back.') },
              { text: q('Bón gấp ba lần cho lúa mau xanh', 'Use three times as much so it greens fast'), feedback: q('Nhiều quá sẽ hại rễ, như cây B ở trò 2. Như vậy còn tốn tiền và làm bẩn nước kênh.', 'Too much hurts the roots, like plant B in game 2. It also wastes money and dirties the canal water.') },
              { text: q('Không cần bón, vì cây tự ăn đất', 'No need, the plants eat the soil'), feedback: q('Cây không ăn đất. Đất ruộng đã nghèo chất khoáng sau nhiều vụ.', 'Plants do not eat soil. After many crops the field is low in minerals.') }
            ],
            explain: q('Cây cần đủ chất khoáng. Bón phân vừa đủ, đúng loại để bổ sung cho đất.', 'Plants need enough minerals. Add the right fertiliser, in the right amount, to refill the soil.') },

          { id: 'a-dark', type: 'mcq', kind: 'real-world',
            prompt: q('Chậu cây để góc phòng tối đã lâu. Thân dài ra, nghiêng về cửa sổ. Lá vàng nhạt. Con làm gì?', 'A pot has stood in a dark corner for a long time. Its stem grows long and leans to the window. The leaves are pale. What do you do?'),
            options: [
              { text: q('Bón thêm thật nhiều phân cho xanh lại', 'Add lots of fertiliser to make it green'), feedback: q('Phân không thay được ánh sáng. Cây nghiêng về cửa sổ vì đang tìm ánh sáng.', 'Fertiliser cannot replace light. The plant leans to the window because it is looking for light.') },
              { text: q('Đưa cây ra chỗ có ánh sáng', 'Move it to a place with light'), correct: true, feedback: q('Đúng. Thân dài, lá nhạt là dấu hiệu thiếu ánh sáng, như cây B trong tối.', 'Yes. A long stem and pale leaves show it lacks light, like plant B in the dark.') },
              { text: q('Tưới thêm nước mỗi ngày', 'Give it more water every day'), feedback: q('Nước đủ rồi mà cây vẫn vàng. Tưới nhiều còn làm rễ thiếu không khí.', 'It already has water and is still pale. Extra water can leave the roots short of air.') }
            ],
            explain: q('Nhìn dấu hiệu để đoán cây thiếu gì. Thân dài, lá nhạt là thiếu ánh sáng.', 'Read the signs to tell what is missing: a long stem and pale leaves mean too little light.') },

          { id: 'a-eat', type: 'classify', kind: 'real-world',
            prompt: q('Ở chợ, món này là bộ phận nào của cây?', 'At the market, which part of the plant is this food?'),
            buckets: [{ id: 'root', label: q('Rễ', 'Root') }, { id: 'stem', label: q('Thân', 'Stem') }, { id: 'leaf', label: q('Lá', 'Leaf') }, { id: 'fruit', label: q('Hoa hoặc quả', 'Flower or fruit') }],
            items: [
              { text: q('Củ cà rốt', 'Carrot'), bucket: 'root', feedback: q('Cà rốt là rễ phình to, chứa thức ăn để dành.', 'A carrot is a swollen root that stores food.') },
              { text: q('Củ khoai lang', 'Sweet potato'), bucket: 'root', feedback: q('Củ khoai lang là rễ phình to.', 'A sweet potato is a swollen root.') },
              { text: q('Cây mía', 'Sugarcane'), bucket: 'stem', feedback: q('Ta ép nước ngọt từ thân mía.', 'We press sweet juice from the cane, which is the stem.') },
              { text: q('Rau cải', 'Mustard greens'), bucket: 'leaf', feedback: q('Ta ăn lá của rau cải.', 'We eat the leaves of mustard greens.') },
              { text: q('Bông điên điển', 'Sesbania flowers'), bucket: 'fruit', feedback: q('Mùa nước nổi, bà con hái hoa điên điển vàng để nấu canh.', 'In the flood season, people pick yellow sesbania flowers for soup.') },
              { text: q('Trái xoài', 'Mango'), bucket: 'fruit', feedback: q('Xoài là quả, bên trong có hạt to.', 'A mango is a fruit with a big seed inside.') }
            ],
            explain: q('Ta ăn đủ các bộ phận của cây: rễ, thân, lá, hoa, quả.', 'We eat every part of plants: roots, stems, leaves, flowers and fruits.') }
        ],
        mission: q('**Thử ở nhà (nhờ người lớn giúp):**\n1. **Thân dẫn nước:** cắm cọng cần tây (hoặc hoa trắng) vào cốc nước có vài giọt màu thực phẩm. Cắm một cọng khác vào nước lã để so. Sau một ngày, xem lá và cánh hoa. Nhờ người lớn cắt ngang cọng để xem chấm màu.\n2. **Cây cần ánh sáng:** gieo đậu xanh vào hai cốc có bông gòn ẩm. Một cốc cạnh cửa sổ, một cốc úp thùng giấy. Tưới như nhau. Mỗi ngày đo chiều cao, ghi màu lá.\nMàu thực phẩm dễ dính áo, nhớ rửa tay. Không ăn cây thí nghiệm.',
          '**Try at home (ask an adult to help):**\n1. **The stem carries water:** stand a celery stick (or a white flower) in water with a few drops of food colouring. Put another in plain water to compare. After a day, look at the leaves and petals. Ask an adult to cut the stick across to see the coloured dots.\n2. **Plants need light:** sow mung beans in two cups with damp cotton wool. Put one by the window and cover the other with a box. Water them the same. Each day, measure the height and note the leaf colour.\nFood colouring can stain clothes, so wash your hands. Do not eat the test plants.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'root-job', front: q('Rễ làm những việc gì?', 'What do roots do?'),
            back: q('Rễ bám đất giữ cây. Rễ hút nước và chất khoáng.', 'Roots grip the soil to hold the plant. They take in water and minerals.') },
          { id: 'stem-job', front: q('Vì sao hoa trắng cắm nước màu lại đổi màu?', 'Why does a white flower in coloured water change colour?'),
            back: q('Vì nước màu theo thân đi lên tới cánh hoa.', 'Because the coloured water travels up through the stem into the petals.') },
          { id: 'leaf-job', front: q('Lá cần gì để làm thức ăn?', 'What do leaves need to make food?'),
            back: q('Ánh sáng, nước và một loại khí trong không khí. Khi làm thức ăn, lá nhả khí ô-xi.', 'Light, water and a gas from the air. While making food, leaves give off oxygen.') },
          { id: 'needs', front: q('Cây cần những gì để sống?', 'What does a plant need to live?'),
            back: q('Nước, ánh sáng, không khí và chất khoáng. Thiếu một thứ, cây yếu đi.', 'Water, light, air and minerals. Without one of them, it gets weak.') },
          { id: 'dark-tall', front: q('Cây trong tối cao hơn. Vì sao nó không khoẻ hơn?', 'The plant in the dark is taller. Why is it not healthier?'),
            back: q('Nó vươn dài để tìm ánh sáng, dùng hết thức ăn trong hạt. Lá vàng nên không làm được thức ăn mới.', 'It stretches to find light and uses up the food in the seed. Its yellow leaves cannot make new food.') },
          { id: 'no-soil', front: q('Cây có ăn đất không? Làm sao biết?', 'Do plants eat soil? How do we know?'),
            back: q('Không. Cây lớn nhiều mà đất trong chậu gần như không vơi. Thức ăn do lá làm.', 'No. A plant grows a lot, but the soil in its pot hardly goes down. Leaves make the food.') },
          { id: 'fertiliser', front: q('Vì sao người trồng lúa bón phân? Bón bao nhiêu?', 'Why do rice farmers add fertiliser? How much?'),
            back: q('Để bổ sung chất khoáng mà các vụ lúa đã lấy đi. Bón vừa đủ, đúng loại. Nhiều quá thì hại rễ.', 'To put back the minerals that earlier crops took away. Just enough, of the right kind; too much hurts the roots.') },
          { id: 'flood', front: q('Tưới thật nhiều có tốt cho cây không?', 'Is lots of water always good for a plant?'),
            back: q('Không. Đất ngập lâu thì rễ thiếu không khí và thối, lá vàng.', 'No. If the soil stays flooded, the roots lack air and rot, and the leaves turn yellow.') },
          { id: 'fair-test', front: q('Làm thí nghiệm với cây, vì sao chỉ đổi một thứ?', 'In a plant test, why change only one thing?'),
            back: q('Để biết chắc thứ nào làm cây thay đổi. Đổi hai thứ thì không biết do cái nào.', 'So we know for sure what made the change. Change two, and we cannot tell which.') },
          { id: 'day-night', front: q('Ban đêm lá có làm thức ăn không? Vì sao?', 'Do leaves make food at night? Why?'),
            back: q('Không, vì ban đêm không có ánh sáng Mặt Trời. Xem thêm bài ngày và đêm.', 'No, because there is no sunlight at night. See the day and night lesson.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("s3-plant-parts", {
 "figures": {
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 240\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"240\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"44\" cy=\"40\" r=\"16\" fill=\"#fde047\" stroke=\"#eab308\" stroke-width=\"2\"/><path d=\"M44,18V12\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M44,62V68\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M22,40H16\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M66,40H72\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M28.4,24.4L24.2,20.2\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M59.6,24.4L63.8,20.2\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M28.4,55.6L24.2,59.8\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M59.6,55.6L63.8,59.8\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polygon points=\"74,124 126,124 120,172 80,172\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/><polygon points=\"76,134 124,134 119,171 81,171\" fill=\"#7c4a1d\"/><line x1=\"100\" y1=\"134\" x2=\"100\" y2=\"82\" stroke=\"#16a34a\" stroke-width=\"6\" stroke-linecap=\"round\"/><ellipse cx=\"84\" cy=\"82\" rx=\"17\" ry=\"8\" transform=\"rotate(20 84 82)\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><ellipse cx=\"116\" cy=\"82\" rx=\"17\" ry=\"8\" transform=\"rotate(-20 116 82)\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><ellipse cx=\"86\" cy=\"106\" rx=\"14\" ry=\"7\" transform=\"rotate(20 86 106)\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><ellipse cx=\"114\" cy=\"106\" rx=\"14\" ry=\"7\" transform=\"rotate(-20 114 106)\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"205\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Cốc A (nắng)</text><text class=\"en\" x=\"100\" y=\"230\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Cup A (sun)</text></g><rect x=\"224\" y=\"14\" width=\"152\" height=\"164\" rx=\"8\" fill=\"#334155\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><polygon points=\"274,124 326,124 320,172 280,172\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/><polygon points=\"276,134 324,134 319,171 281,171\" fill=\"#7c4a1d\"/><line x1=\"300\" y1=\"134\" x2=\"300\" y2=\"38\" stroke=\"#d9d36a\" stroke-width=\"3\" stroke-linecap=\"round\"/><ellipse cx=\"290\" cy=\"38\" rx=\"10\" ry=\"5\" transform=\"rotate(20 290 38)\" fill=\"#fef08a\" stroke=\"#ca8a04\" stroke-width=\"1.5\"/><ellipse cx=\"310\" cy=\"38\" rx=\"10\" ry=\"5\" transform=\"rotate(-20 310 38)\" fill=\"#fef08a\" stroke=\"#ca8a04\" stroke-width=\"1.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"205\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Cốc B (hộp tối)</text><text class=\"en\" x=\"300\" y=\"230\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Cup B (dark box)</text></g></svg>",
   "alt": {
    "vi": "Hai cốc đậu. Cây ở cốc A ngoài nắng thấp, lá xanh. Cây ở cốc B trong hộp tối cao hơn, thân mảnh, lá vàng nhạt.",
    "en": "Two cups of beans. The plant in cup A in the sun is short and green. The plant in cup B in the dark box is taller, thin and pale yellow."
   }
  },
  "p-soil": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ecfdf5\"/><circle cx=\"64\" cy=\"48\" r=\"16\" fill=\"#facc15\" stroke=\"#d97706\" stroke-width=\"2\"/><line x1=\"84.0\" y1=\"48.0\" x2=\"91.0\" y2=\"48.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"78.1\" y1=\"62.1\" x2=\"83.1\" y2=\"67.1\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"64.0\" y1=\"68.0\" x2=\"64.0\" y2=\"75.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"49.9\" y1=\"62.1\" x2=\"44.9\" y2=\"67.1\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"44.0\" y1=\"48.0\" x2=\"37.0\" y2=\"48.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"49.9\" y1=\"33.9\" x2=\"44.9\" y2=\"28.9\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"64.0\" y1=\"28.0\" x2=\"64.0\" y2=\"21.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"78.1\" y1=\"33.9\" x2=\"83.1\" y2=\"28.9\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"88\" y1=\"62\" x2=\"150.4\" y2=\"83.4\" stroke=\"#d97706\" stroke-width=\"3\"/><polygon points=\"158,86 149.3,86.8 151.6,80\" fill=\"#d97706\"/><g transform=\"translate(194,128) scale(1.35)\"><polygon points=\"-22,6 22,6 16,34 -16,34\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"0\" y1=\"6\" x2=\"0\" y2=\"-28\" stroke=\"#15803d\" stroke-width=\"4\" stroke-linecap=\"round\"/><ellipse cx=\"-14\" cy=\"-14\" rx=\"13\" ry=\"7\" transform=\"rotate(-25 -14 -14)\" fill=\"#16a34a\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><ellipse cx=\"14\" cy=\"-18\" rx=\"13\" ry=\"7\" transform=\"rotate(25 14 -18)\" fill=\"#16a34a\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><ellipse cx=\"0\" cy=\"-32\" rx=\"10\" ry=\"7\" fill=\"#16a34a\" stroke=\"#1e293b\" stroke-width=\"1.8\"/></g><line x1=\"158\" y1=\"142\" x2=\"230\" y2=\"142\" stroke=\"#dc2626\" stroke-width=\"3\" stroke-dasharray=\"5,4\"/><circle cx=\"324\" cy=\"92\" r=\"26\" fill=\"#ea580c\"/><text x=\"324\" y=\"102\" text-anchor=\"middle\" font-size=\"33\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Chậu cây xoài con lớn xanh tốt nhưng mức đất giữ nguyên vạch cũ.",
    "en": "Growing mango sapling in a pot with unchanged soil level, arrows for sun, water, air, and a question mark."
   }
  },
  "p-whatif": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"52\" cy=\"40\" r=\"16\" fill=\"#facc15\" stroke=\"#d97706\" stroke-width=\"2\"/><path d=\"M52,18V12 M52,62V68 M30,40H24 M74,40H80 M36.4,24.4L32.2,20.2 M67.6,24.4L71.8,20.2 M36.4,55.6L32.2,59.8 M67.6,55.6L71.8,59.8\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><ellipse cx=\"190\" cy=\"146\" rx=\"96\" ry=\"10\" fill=\"#a9784a\"/><path d=\"M190,144 L190,34\" stroke=\"#4d7c0f\" stroke-linecap=\"round\" fill=\"none\" stroke-width=\"9\"/><path d=\"M190,122 L134,92 M190,86 L142,56 M190,104 L262,80 M190,64 L232,36 M190,34 L180,18\" stroke=\"#4d7c0f\" stroke-linecap=\"round\" fill=\"none\" stroke-width=\"5\"/><path d=\"M212,95 l1,-8 M226,90 l1,-8 M240,85 l1,-8\" stroke=\"#3f6212\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"212\" cy=\"82\" r=\"9\" fill=\"#84cc16\" stroke=\"#3f6212\" stroke-width=\"2\"/><circle cx=\"226\" cy=\"77\" r=\"9\" fill=\"#a3e635\" stroke=\"#3f6212\" stroke-width=\"2\"/><circle cx=\"240\" cy=\"72\" r=\"9\" fill=\"#84cc16\" stroke=\"#3f6212\" stroke-width=\"2\"/><circle cx=\"256\" cy=\"66\" r=\"11\" fill=\"#a3e635\" stroke=\"#3f6212\" stroke-width=\"2\"/><circle cx=\"260\" cy=\"63\" r=\"2.3\" fill=\"#1e293b\"/><path d=\"M258,71 Q262,73 264,69\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><path d=\"M252,56 L250,46 M259,55 L263,46\" stroke=\"#3f6212\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"348\" cy=\"48\" r=\"22\" fill=\"#ea580c\"/><text x=\"348\" y=\"57\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ffffff\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"181\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Sâu ăn hết lá</text><text class=\"en\" x=\"200\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">All leaves eaten</text></g></svg>",
   "alt": {
    "vi": "Cây rau có nắng, chỉ còn thân và cành trơ, không còn chiếc lá nào. Một con sâu bò trên cành, kèm dấu hỏi.",
    "en": "A vegetable plant in the sun with only a bare stem and stalks left, no leaves at all. A caterpillar crawls on a stalk, with a question mark."
   }
  },
  "p-roots": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><rect x=\"16\" y=\"20\" width=\"154\" height=\"180\" rx=\"12\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M93,48 L93,178 M93,84 L60,114 M93,102 L128,134 M93,130 L68,158\" stroke=\"#92400e\" stroke-width=\"6\" stroke-linecap=\"round\"/><rect x=\"230\" y=\"20\" width=\"154\" height=\"180\" rx=\"12\" fill=\"#fff\" stroke=\"#16a34a\" stroke-width=\"2\"/><path d=\"M307,52 L264,162 M307,52 L286,174 M307,52 L307,178 M307,52 L328,174 M307,52 L350,162\" stroke=\"#92400e\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><circle cx=\"200\" cy=\"110\" r=\"22\" fill=\"#ea580c\"/><text x=\"200\" y=\"118\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Chia đôi: trái là một rễ to có rễ con; phải là một chùm rễ nhỏ đều nhau, kèm dấu hỏi.",
    "en": "Split panel: left one thick main taproot with side roots; right a cluster of even fibrous roots, with question mark."
   }
  },
  "a-dark": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"16\" width=\"352\" height=\"140\" rx=\"12\" fill=\"#334155\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><polygon points=\"172,120 228,120 220,150 180,150\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"200\" y1=\"120\" x2=\"200\" y2=\"66\" stroke=\"#a3e635\" stroke-width=\"4\"/><ellipse cx=\"180\" cy=\"90\" rx=\"18\" ry=\"8\" fill=\"#fef08a\" stroke=\"#ca8a04\" stroke-width=\"1.5\"/><ellipse cx=\"220\" cy=\"80\" rx=\"18\" ry=\"8\" fill=\"#fef08a\" stroke=\"#ca8a04\" stroke-width=\"1.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"181\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Cây để phòng tối lâu ngày</text><text class=\"en\" x=\"200\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Plant in a dark room</text></g></svg>",
   "alt": {
    "vi": "Chậu cây trong góc phòng tối thân vươn dài nghiêng về phía cửa sổ, lá vàng nhạt kèm dấu hỏi.",
    "en": "Potted plant in dark corner leaning toward a bright window with pale yellow leaves and a question mark."
   }
  }
 },
 "prompts": {
  "p-error": "Nhìn hai cốc đậu. Tí nói cây trong tối cao hơn nên không cần nắng. Tí sai ở đâu?"
 },
 "optionPics": {
  "a-dark": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><g transform=\"translate(100,82) scale(0.9)\"><polygon points=\"-22,6 22,6 16,34 -16,34\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"0\" y1=\"6\" x2=\"0\" y2=\"-28\" stroke=\"#64748b\" stroke-width=\"4\" stroke-linecap=\"round\"/><ellipse cx=\"-14\" cy=\"-14\" rx=\"13\" ry=\"7\" transform=\"rotate(-25 -14 -14)\" fill=\"#fef08a\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><ellipse cx=\"14\" cy=\"-18\" rx=\"13\" ry=\"7\" transform=\"rotate(25 14 -18)\" fill=\"#fef08a\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><ellipse cx=\"0\" cy=\"-32\" rx=\"10\" ry=\"7\" fill=\"#fef08a\" stroke=\"#1e293b\" stroke-width=\"1.8\"/></g><circle cx=\"90\" cy=\"78\" r=\"5\" fill=\"#92400e\"/><circle cx=\"102\" cy=\"74\" r=\"5\" fill=\"#92400e\"/><circle cx=\"114\" cy=\"78\" r=\"5\" fill=\"#92400e\"/></svg>",
    "alt": {
     "vi": "Chậu cây lá vàng nhạt có mấy viên phân to ở gốc.",
     "en": "A pale plant in a pot with big lumps of fertiliser at its base."
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"44\" cy=\"34\" r=\"14\" fill=\"#facc15\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"62.0\" y1=\"34.0\" x2=\"69.0\" y2=\"34.0\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"56.7\" y1=\"46.7\" x2=\"61.7\" y2=\"51.7\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"44.0\" y1=\"52.0\" x2=\"44.0\" y2=\"59.0\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"31.3\" y1=\"46.7\" x2=\"26.3\" y2=\"51.7\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"26.0\" y1=\"34.0\" x2=\"19.0\" y2=\"34.0\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"31.3\" y1=\"21.3\" x2=\"26.3\" y2=\"16.3\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"44.0\" y1=\"16.0\" x2=\"44.0\" y2=\"9.0\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"56.7\" y1=\"21.3\" x2=\"61.7\" y2=\"16.3\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><g transform=\"translate(112,82) scale(1)\"><polygon points=\"-22,6 22,6 16,34 -16,34\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"0\" y1=\"6\" x2=\"0\" y2=\"-28\" stroke=\"#64748b\" stroke-width=\"4\" stroke-linecap=\"round\"/><ellipse cx=\"-14\" cy=\"-14\" rx=\"13\" ry=\"7\" transform=\"rotate(-25 -14 -14)\" fill=\"#fef08a\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><ellipse cx=\"14\" cy=\"-18\" rx=\"13\" ry=\"7\" transform=\"rotate(25 14 -18)\" fill=\"#fef08a\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><ellipse cx=\"0\" cy=\"-32\" rx=\"10\" ry=\"7\" fill=\"#fef08a\" stroke=\"#1e293b\" stroke-width=\"1.8\"/></g></svg>",
    "alt": {
     "vi": "Chậu cây lá vàng nhạt đặt dưới ánh nắng.",
     "en": "The pale plant in a pot under the sun."
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><g transform=\"translate(100,82) scale(1)\"><polygon points=\"-22,6 22,6 16,34 -16,34\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"-24\" y=\"0\" width=\"48\" height=\"10\" rx=\"3\" fill=\"#60a5fa\" opacity=\"0.85\"/><line x1=\"0\" y1=\"6\" x2=\"0\" y2=\"-28\" stroke=\"#64748b\" stroke-width=\"4\" stroke-linecap=\"round\"/><ellipse cx=\"-14\" cy=\"-14\" rx=\"13\" ry=\"7\" transform=\"rotate(-25 -14 -14)\" fill=\"#fef08a\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><ellipse cx=\"14\" cy=\"-18\" rx=\"13\" ry=\"7\" transform=\"rotate(25 14 -18)\" fill=\"#fef08a\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><ellipse cx=\"0\" cy=\"-32\" rx=\"10\" ry=\"7\" fill=\"#fef08a\" stroke=\"#1e293b\" stroke-width=\"1.8\"/></g></svg>",
    "alt": {
     "vi": "Chậu cây lá vàng nhạt có nước đầy tới miệng chậu.",
     "en": "The pale plant in a pot filled with water to the rim."
    }
   }
  ]
 },
 "cards": {
  "root-job": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"44\" y=\"96\" width=\"312\" height=\"54\" rx=\"8\" fill=\"#d97706\" opacity=\"0.3\"/><path d=\"M200,32 L200,98 M200,98 L142,140 M200,98 L200,144 M200,98 L258,140\" stroke=\"#92400e\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"156\" y1=\"134\" x2=\"181.8\" y2=\"92.8\" stroke=\"#94a3b8\" stroke-width=\"3.5\"/><polygon points=\"186,86 184.8,94.7 178.7,90.9\" fill=\"#2563eb\"/><line x1=\"244\" y1=\"134\" x2=\"218.2\" y2=\"92.8\" stroke=\"#94a3b8\" stroke-width=\"3.5\"/><polygon points=\"214,86 221.3,90.9 215.2,94.7\" fill=\"#2563eb\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"181\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Rễ: bám đất, hút nước</text><text class=\"en\" x=\"200\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Roots: anchor &amp; absorb</text></g></svg>",
   "alt": {
    "vi": "Bộ rễ cây bám chặt đất có mũi tên xanh hút nước và chất khoáng.",
    "en": "Plant roots gripping soil with blue arrows absorbing water, labelled Roots anchor & absorb water."
   }
  },
  "stem-job": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M166,94 L172,158 L228,158 L234,94 Z\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M168,112 L172,157 L228,157 L232,112 Z\" fill=\"#38bdf8\" opacity=\"0.8\"/><line x1=\"200\" y1=\"138\" x2=\"200\" y2=\"48\" stroke=\"#94a3b8\" stroke-width=\"6\"/><circle cx=\"200\" cy=\"42\" r=\"18\" fill=\"#bae6fd\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"234\" y1=\"118\" x2=\"234\" y2=\"64\" stroke=\"#94a3b8\" stroke-width=\"4\"/><polygon points=\"234,56 237.6,64 230.4,64\" fill=\"#2563eb\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"181\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Thân dẫn nước lên lá, hoa</text><text class=\"en\" x=\"200\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Stem carries water up</text></g></svg>",
   "alt": {
    "vi": "Bông hoa trắng cắm trong cốc nước xanh, mũi tên chạy dọc thân lên hoa, ghi Thân dẫn nước.",
    "en": "White flower in blue water with arrows going up the stem, labelled Stem carries water."
   }
  },
  "leaf-job": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"74\" cy=\"56\" r=\"18\" fill=\"#facc15\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"96.0\" y1=\"56.0\" x2=\"103.0\" y2=\"56.0\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"89.6\" y1=\"71.6\" x2=\"94.5\" y2=\"76.5\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"74.0\" y1=\"78.0\" x2=\"74.0\" y2=\"85.0\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"58.4\" y1=\"71.6\" x2=\"53.5\" y2=\"76.5\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"52.0\" y1=\"56.0\" x2=\"45.0\" y2=\"56.0\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"58.4\" y1=\"40.4\" x2=\"53.5\" y2=\"35.5\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"74.0\" y1=\"34.0\" x2=\"74.0\" y2=\"27.0\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"89.6\" y1=\"40.4\" x2=\"94.5\" y2=\"35.5\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"100\" y1=\"64\" x2=\"144.4\" y2=\"79.4\" stroke=\"#94a3b8\" stroke-width=\"3.5\"/><polygon points=\"152,82 143.3,82.8 145.6,76\" fill=\"#d97706\"/><ellipse cx=\"212\" cy=\"96\" rx=\"58\" ry=\"30\" fill=\"#22c55e\" stroke=\"#94a3b8\" stroke-width=\"3\"/><line x1=\"158\" y1=\"96\" x2=\"266\" y2=\"96\" stroke=\"#dcfce7\" stroke-width=\"3\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"181\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Lá làm thức ăn cho cây</text><text class=\"en\" x=\"200\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Leaves make plant food</text></g></svg>",
   "alt": {
    "vi": "Chiếc lá xanh đón tia nắng, giọt nước và khí trời, ghi Lá làm thức ăn cho cây.",
    "en": "Green leaf receiving sunlight, water, and air, labelled Leaves make food."
   }
  },
  "needs": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"178,130 222,130 214,168 186,168\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"2\"/><line x1=\"200\" y1=\"130\" x2=\"200\" y2=\"82\" stroke=\"#15803d\" stroke-width=\"5\"/><ellipse cx=\"182\" cy=\"100\" rx=\"18\" ry=\"9\" transform=\"rotate(-25 182 100)\" fill=\"#4ade80\" stroke=\"#15803d\" stroke-width=\"2\"/><ellipse cx=\"218\" cy=\"96\" rx=\"18\" ry=\"9\" transform=\"rotate(25 218 96)\" fill=\"#4ade80\" stroke=\"#15803d\" stroke-width=\"2\"/><circle cx=\"32\" cy=\"44\" r=\"11\" fill=\"#facc15\" stroke=\"#d97706\" stroke-width=\"2\"/><path d=\"M32,27V31 M32,57V61 M15,44H19 M45,44H49\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"114\" y=\"38\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Ánh sáng</text><text class=\"en\" x=\"114\" y=\"63\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Sunlight</text></g><path d=\"M234,36 Q246,28 258,36 M232,46 Q246,38 262,46 M236,56 Q246,48 256,56\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"332\" y=\"38\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Không khí</text><text class=\"en\" x=\"332\" y=\"63\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Air</text></g><path d=\"M42,144 Q54,162 42,172 Q30,162 42,144 Z\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"106\" y=\"156\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Nước</text><text class=\"en\" x=\"106\" y=\"181\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Water</text></g><path d=\"M290,148 Q312,124 334,148 Z\" fill=\"#92400e\" stroke=\"#451a03\" stroke-width=\"2\"/><circle cx=\"306\" cy=\"141\" r=\"2\" fill=\"#fde68a\"/><circle cx=\"318\" cy=\"143\" r=\"2\" fill=\"#fde68a\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"312\" y=\"178\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Đất, khoáng</text><text class=\"en\" x=\"312\" y=\"203\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Soil, minerals</text></g></svg>",
   "alt": {
    "vi": "Cây xanh khoẻ mạnh ở giữa cùng bốn nhãn Ánh sáng, Nước, Không khí và Chất khoáng.",
    "en": "Healthy green plant in the centre surrounded by Light, Water, Air, and Minerals."
   }
  },
  "flood": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><g transform=\"translate(200,96) scale(1.2)\"><polygon points=\"-22,6 22,6 16,34 -16,34\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"-24\" y=\"0\" width=\"48\" height=\"10\" rx=\"3\" fill=\"#60a5fa\" opacity=\"0.85\"/><line x1=\"0\" y1=\"6\" x2=\"0\" y2=\"-28\" stroke=\"#94a3b8\" stroke-width=\"4\" stroke-linecap=\"round\"/><ellipse cx=\"-14\" cy=\"-14\" rx=\"13\" ry=\"7\" transform=\"rotate(-25 -14 -14)\" fill=\"#eab308\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><ellipse cx=\"14\" cy=\"-18\" rx=\"13\" ry=\"7\" transform=\"rotate(25 14 -18)\" fill=\"#eab308\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><ellipse cx=\"0\" cy=\"-32\" rx=\"10\" ry=\"7\" fill=\"#eab308\" stroke=\"#1e293b\" stroke-width=\"1.8\"/></g><circle cx=\"286\" cy=\"62\" r=\"18\" fill=\"#dc2626\"/><line x1=\"279\" y1=\"55\" x2=\"293\" y2=\"69\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"293\" y1=\"55\" x2=\"279\" y2=\"69\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"181\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Ngập nước làm rễ thối</text><text class=\"en\" x=\"200\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Flooding rots roots</text></g></svg>",
   "alt": {
    "vi": "Chậu cây bị ngập nước úng rễ, lá rũ vàng với dấu X đỏ ghi Ngập nước làm rễ thối.",
    "en": "Flooded potted plant with drooping yellow leaves and red X labelled Flooding rots roots."
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Con chọn một món rau, củ hoặc quả nhà con hay ăn. Đó là bộ phận nào của cây? Muốn cây ấy khoẻ, con chăm cây thế nào?",
   "en": "Pick a vegetable or fruit your family often eats. Which part of the plant is it? How would you care for that plant to keep it healthy?"
  },
  "points": [
   {
    "vi": "Nói đúng bộ phận: rễ, thân, lá, hoa, quả hoặc hạt.",
    "en": "Names the right part: root, stem, leaf, flower, fruit or seed."
   },
   {
    "vi": "Nói được một việc chăm cây: cho đủ nắng, tưới hoặc bón phân vừa đủ.",
    "en": "Names one way to care for it: enough light, or the right amount of water or fertiliser."
   }
  ],
  "model": {
   "vi": "Nhà con hay ăn rau cải. Đó là lá. Con để chậu rau ở chỗ có nắng và tưới khi đất khô.",
   "en": "We often eat mustard greens. They are leaves. I keep the pot in a sunny place and water it when the soil is dry."
  },
  "explain": {
   "vi": "Rau, củ, quả đều là bộ phận của cây. Củ khoai tây hơi lạ: đó là thân mọc dưới đất. Cây khoẻ thì các bộ phận mới lớn tốt.",
   "en": "Vegetables and fruits are plant parts. A potato is a surprise: it is a stem that grows underground. The parts grow well only when the plant is healthy."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><ellipse cx=\"200\" cy=\"116\" rx=\"112\" ry=\"66\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"3\"/><ellipse cx=\"200\" cy=\"112\" rx=\"76\" ry=\"42\" fill=\"#f1f5f9\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M50,60 V96 M42,60 V80 Q42,92 50,92 Q58,92 58,80 V60 M50,96 V172\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"350\" cy=\"76\" rx=\"12\" ry=\"18\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"3\"/><path d=\"M350,94 V172\" stroke=\"#64748b\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"200\" cy=\"112\" r=\"26\" fill=\"#ea580c\"/><text x=\"200\" y=\"123\" text-anchor=\"middle\" font-size=\"33\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Một chiếc đĩa trống với dấu hỏi ở giữa, bên cạnh có nĩa và thìa.",
    "en": "An empty plate with a question mark in the middle, a fork and a spoon beside it."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("s3-plant-parts", [
 {
  "q": "c-minerals",
  "img": "seedling-in-sand",
  "h": 225,
  "alt": {
   "vi": "Một cây đậu nhỏ trồng trong chậu cát vàng đặt bên cửa sổ đầy nắng cạnh bình tưới nước.",
   "en": "A small green bean seedling in a clear pot of pale sand on a sunny windowsill beside a watering can."
  }
 },
 {
  "q": "p-soil",
  "img": "young-mango-potted",
  "h": 225,
  "alt": {
   "vi": "Một cây xoài con xanh tốt vươn cao trong chậu đất nung đầy ắp đất nâu trên hiên nắng.",
   "en": "A healthy young green mango sapling growing tall in a terracotta pot full of dark soil on a sunny porch."
  }
 },
 {
  "q": "a-fert",
  "img": "pale-rice-field",
  "h": 225,
  "alt": {
   "vi": "Một thửa ruộng lúa Việt Nam ngập nước dưới trời nắng nhưng lúa thấp còi và lá ngả vàng nhạt.",
   "en": "A sunny flooded Vietnamese rice paddy field where the rice plants look short and pale yellowish-green."
  }
 },
 {
  "q": "a-dark",
  "img": "tilted-plant-dark-corner",
  "h": 225,
  "alt": {
   "vi": "Một chậu cây đặt ở góc phòng tối có thân mảnh vươn dài nghiêng về phía cửa sổ sáng với lá vàng nhạt.",
   "en": "A potted houseplant in a dim room corner with a long thin stem leaning toward a bright window and pale leaves."
  }
 },
 {
  "at": "steps.hook.figure",
  "img": "two-bean-cups",
  "h": 225,
  "alt": {
   "vi": "Hai cốc nhựa trong có hạt đậu xanh trên bông ẩm: một cốc đặt cạnh cửa sổ nắng, một cốc đặt trong hộp giấy tối.",
   "en": "Two clear plastic cups with green bean seeds on damp cotton, one on a sunny windowsill and one inside a cardboard box."
  }
 },
 {
  "at": "steps.why.blocks.9.items.2",
  "img": "two-rice-plants-compare",
  "h": 225,
  "alt": {
   "vi": "Hai cây lúa đặt cạnh nhau dưới nắng: cây trái cao xanh tốt nhiều hạt, cây phải thấp vàng ít hạt.",
   "en": "Two potted rice plants side by side in sunlight, one tall and deep green with full grains, the other short and pale yellow."
  }
 },
 {
  "at": "steps.practice.questions.p-cup.figure",
  "img": "white-flowers-blue-water",
  "h": 225,
  "alt": {
   "vi": "Hai bông hoa trắng cắm trong hai cốc thuỷ tinh: bông bên trái trong nước lã vẫn trắng, bông bên phải trong nước xanh đã ngả xanh.",
   "en": "Two white flowers in clear glass cups, the left pure white in clear water and the right tinted blue in blue water."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
