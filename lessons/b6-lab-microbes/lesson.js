/* b6-lab-microbes — Thực hành: vi khuẩn, nguyên sinh vật và nấm (v2)
 * Nguồn tham khảo (truy cập 2026-12-25):
 * - Chương trình GDPT 2018 môn KHTN 6; SGK KHTN 6 (Kết nối tri thức), các bài thực hành về vi khuẩn, nguyên sinh vật và nấm: nước pha sữa chua khoảng 50 °C, ủ 10–12 giờ,
 *   sữa tươi chỉ làm ấm chứ không đun sôi; soi sữa chua không đường pha với 10 mL nước cất; vài sợi bông giữ chậm trùng roi, trùng giày; mũ, phiến, cuống, sợi nấm.
 * All drawings and questions are self-made; the batches in the game and in p1 are made up ("giả sử"). Facts checked on 2026-12-25:
 * - Yoghurt cultures work best at 40–45 °C (https://dairyprocessinghandbook.tetrapak.com/chapter/cultures-and-starter-manufacture).
 * - Hold at about 43 °C; starter put into milk hotter than about 46 °C can be killed; chill once set; many extra hours make it sourer; throw away batches that
 *   do not set or show mould or off signs (https://ucfoodsafety.ucdavis.edu/sites/g/files/dgvnsk7366/files/inline-files/295482.pdf).
 *   That source sets yoghurt in about 4–7 hours: the time depends on the recipe, so the game's 10–14 hours follow the school recipe only.
 * - Mouldy bread is porous and can be contaminated below the surface, throw it away; do not sniff mouldy food (https://brunswick.ces.ncsu.edu/2024/09/moldy-foods-use-or-pitch;
 *   https://extension.uconn.edu/publication/handling-food-with-mold/). Mould can irritate nose, throat and skin (https://www.cdc.gov/mold-health/about/index.html).
 * - Gills under the cap spread the spores (https://en.wikipedia.org/wiki/Lamella_(mycology)).
 * - Food Safety Department warning on poisonous mushrooms, June 2023 (https://daidoanket.vn/bo-y-te-luu-y-tuyet-doi-khong-su-dung-nam-doc-con-trung-la-qua-la-10253618.html).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#475569', PAPER = '#f8fafc', LINE = '#334155';
  var BLUE = '#1d4ed8', GREEN = '#15803d', RUST = '#b45309', RED = '#b91c1c';

  function q(vi, en) { return { vi: vi, en: en }; }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function r1(v) { return Math.round(v * 10) / 10; }

  /* A label: Vietnamese 23, English 18 under it; the same text in both languages is written once. */
  function T(x, y, vi, en, o) {
    o = o || {};
    var at = '" text-anchor="' + (o.anchor || 'middle') + '" font-size="';
    if (!en || en === vi) return '<text x="' + r1(x) + '" y="' + r1(y) + at + '23" font-weight="700" fill="' + (o.fill || INK) + '">' + esc(vi) + '</text>';
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r1(x) + '" y="' + r1(y) + at + '23" font-weight="700" fill="' + (o.fill || INK) + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + r1(x) + '" y="' + r1(y + 25) + at + '18" font-weight="600" fill="' + MUTED + '">' + esc(en) + '</text></g>';
  }
  function svgWrap(h, body) {
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="14" fill="' + PAPER + '"/>' + body + '</svg>';
  }
  function dot(x, y, r, fill, stroke, w) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 1.5) + '"' : '') + '/>'; }
  function oval(x, y, rx, ry, fill, stroke, w) { return '<ellipse cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2) + '"' : '') + '/>'; }
  function box(x, y, w, h, fill, stroke, rx) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>'; }
  function curve(d, stroke, w) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function blob(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"' : '') + '/>'; }
  function arrow(x1, y1, x2, y2, col) {
    var a = Math.atan2(y2 - y1, x2 - x1);
    function p(t) { return r1(x2 - 12 * Math.cos(a + t)) + ' ' + r1(y2 - 12 * Math.sin(a + t)); }
    return curve('M ' + x1 + ' ' + y1 + ' L ' + x2 + ' ' + y2 + ' M ' + p(0.6) + ' L ' + x2 + ' ' + y2 + ' L ' + p(-0.6), col || MUTED, 3.5);
  }
  function at(x, y, k) { return function (a, b) { return r1(x + a * k) + ' ' + r1(y + b * k); }; }
  function seg(x1, y1, x2, y2, col, w) { return curve('M ' + r1(x1) + ' ' + r1(y1) + ' L ' + r1(x2) + ' ' + r1(y2), col || LINE, w || 3); }
  /* A number or letter in a white square. */
  function badge(x, y, n) { return box(x - 17, y - 17, 34, 34, '#ffffff', INK, 8) + T(x, y + 8, n); }
  function lens(x, y, r, a) { var c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return seg(x + r * c, y + r * s, x + r * 2.1 * c, y + r * 2.1 * s, '#475569', 9) + dot(x, y, r, 'rgba(224,242,254,0.12)', '#0284c7', 5); }
  function table(x, y, w, h) { return seg(x + 14, y + 8, x + 14, y + h, '#92400e', 8) + seg(x + w - 14, y + 8, x + w - 14, y + h, '#92400e', 8) + box(x, y, w, 11, '#d97706', LINE, 3); }
  var CURD = '#fef3c7';
  var BLU = '#475569';
  /* A glass jar, bottom middle at x, y; what: 'milk' (level surface), 'runny' (tilted, milk level), 'set' (tilted, white stays put). */
  function jar(x, y, k, what) {
    var tilt = what === 'milk' ? 0 : 24, p = at(0, 0, k);
    var glass = 'M ' + p(-30, -76) + ' L ' + p(30, -76) + ' L ' + p(32, -4) + ' Q ' + p(32, 0) + ' ' + p(26, 0) + ' L ' + p(-26, 0) + ' Q ' + p(-32, 0) + ' ' + p(-32, -4) + ' Z';
    var fill = what === 'runny' ? 'M ' + p(-30, -34) + ' L ' + p(30, -62) + ' L ' + p(31, -4) + ' L ' + p(26, -2) + ' L ' + p(-26, -2) + ' L ' + p(-31, -4) + ' Z' : 'M ' + p(-31, -50) + ' L ' + p(31, -50) + ' L ' + p(31, -4) + ' L ' + p(26, -2) + ' L ' + p(-26, -2) + ' L ' + p(-31, -4) + ' Z';
    return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ') rotate(' + tilt + ')">' + blob(glass, '#e0f2fe', BLU, 3) + blob(fill, what === 'set' ? CURD : '#ffffff', what === 'set' ? RUST : '#64748b', 2) + (what === 'set' ? curve('M ' + p(-12, -50) + ' L ' + p(-8, -36) + ' L ' + p(4, -40) + ' L ' + p(8, -50), RUST, 2) : '') + '</g>';
  }
  /* A thermometer, bulb at x, y; part = how full, 0..1. */
  function thermo(x, y, h, part, col) { return box(x - 7, y - h, 14, h, '#ffffff', BLU, 7) + box(x - 3, y - 6 - (h - 14) * part, 6, (h - 14) * part + 6, col) + dot(x, y, 12, col, BLU, 2.5); }
  function steam(x, y) { return [-16, 0, 16].map(function (d) { return curve('M ' + (x + d) + ' ' + y + ' q -7 -8 0 -15 q 7 -7 0 -15', '#64748b', 3); }).join(''); }
  function rod(x, y, a, k) { return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ') rotate(' + a + ')">' + box(-11 * k, -4 * k, 22 * k, 8 * k, '#60a5fa', BLUE, 4 * k) + '</g>'; }
  function beads(x, y, k, n) { var s = ''; for (var i = 0; i < n; i++) s += dot(x + i * 8 * k, y + (i % 2) * 3 * k, 4.5 * k, '#60a5fa', BLUE); return s; }
  function pot(x, y, k) { var p = at(x, y, k); return blob('M ' + p(-46, -44) + ' L ' + p(46, -44) + ' L ' + p(42, 0) + ' L ' + p(-42, 0) + ' Z', '#94a3b8', LINE, 2.5) + seg(x + 46 * k, y - 36 * k, x + 78 * k, y - 40 * k, LINE, 8 * k) + oval(x, y - 44 * k, 46 * k, 9 * k, '#ffffff', LINE, 2.5); }
  function carton(x, y, k) { var p = at(x, y, k); return blob('M ' + p(-20, -56) + ' L ' + p(-14, -72) + ' L ' + p(14, -72) + ' L ' + p(20, -56) + ' Z', '#bae6fd', LINE, 2) + box(x - 20 * k, y - 56 * k, 40 * k, 56 * k, '#ffffff', LINE, 2) + box(x - 20 * k, y - 40 * k, 40 * k, 14 * k, '#38bdf8'); }
  function flames(x, y) { return [-24, 0, 24].map(function (d) { return blob('M ' + (x + d - 8) + ' ' + y + ' Q ' + (x + d - 8) + ' ' + (y - 10) + ' ' + (x + d) + ' ' + (y - 18) + ' Q ' + (x + d + 8) + ' ' + (y - 10) + ' ' + (x + d + 8) + ' ' + y + ' Z', '#fb923c', '#c2410c', 1.5); }).join(''); }
  function chest(x, y, w, h) { return box(x, y, w, h, '#e2e8f0', BLU, 8) + box(x + 12, y + 12, w - 24, h - 12, '#f8fafc', '#94a3b8', 4) + box(x - 6, y - 12, w + 12, 16, '#cbd5e1', BLU, 5); }
  function sun(x, y, r) { var s = ''; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += seg(x + r * 1.35 * Math.cos(a), y + r * 1.35 * Math.sin(a), x + r * 1.8 * Math.cos(a), y + r * 1.8 * Math.sin(a), '#d97706', 3); } return s + dot(x, y, r, '#fde047', '#d97706', 2); }
  function shoe(x, y, k, a) {
    var hair = '', i, t; for (i = 0; i < 20; i++) { t = i * Math.PI / 10; hair += 'M ' + r1(32 * k * Math.cos(t)) + ' ' + r1(12 * k * Math.sin(t)) + ' L ' + r1(38 * k * Math.cos(t)) + ' ' + r1(17 * k * Math.sin(t)) + ' '; }
    return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ') rotate(' + (a || 0) + ')">' + curve(hair, INK, 1.5) + oval(0, 0, 32 * k, 12 * k, '#e0f2fe', LINE, 2) + dot(-3 * k, 2 * k, 5 * k, '#a78bfa', '#6d28d9') + '</g>';
  }
  function whip(x, y, k, a) { return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ') rotate(' + (a || 0) + ')">' + curve('M ' + r1(24 * k) + ' 0 q ' + r1(8 * k) + ' ' + r1(-10 * k) + ' ' + r1(14 * k) + ' 0 q ' + r1(6 * k) + ' ' + r1(9 * k) + ' ' + r1(14 * k) + ' 0', LINE, 2) + blob('M ' + r1(-28 * k) + ' 0 Q ' + r1(-6 * k) + ' ' + r1(-15 * k) + ' ' + r1(24 * k) + ' ' + r1(-4 * k) + ' L ' + r1(24 * k) + ' ' + r1(4 * k) + ' Q ' + r1(-6 * k) + ' ' + r1(15 * k) + ' ' + r1(-28 * k) + ' 0 Z', '#bbf7d0', GREEN, 2) + [-10, 0, 10].map(function (d) { return oval(d * k, 0, 3 * k, 5 * k, '#16a34a'); }).join('') + dot(17 * k, -2 * k, 2.4 * k, '#dc2626') + '</g>'; }
  function trail(d) { return '<path d="' + d + '" fill="none" stroke="' + RUST + '" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round"/>'; }
  /* A loaf cut open; mouldy = green spots on the left end. */
  function loaf(x, y, k, mouldy) {
    var p = at(x, y, k), s = blob('M ' + p(-90, 0) + ' L ' + p(-90, -34) + ' Q ' + p(-104, -62) + ' ' + p(-66, -66) + ' L ' + p(66, -66) + ' Q ' + p(104, -62) + ' ' + p(90, -34) + ' L ' + p(90, 0) + ' Z', '#fcd9a0', '#92400e', 3);
    [[-40, -20], [-10, -44], [14, -16], [40, -40], [66, -20], [-62, -14], [22, -52]].forEach(function (c) { s += oval(x + c[0] * k, y + c[1] * k, 6 * k, 4 * k, '#f5c27a'); });
    if (mouldy) [[-74, -48, 12], [-58, -54, 9], [-78, -30, 9], [-62, -38, 8]].forEach(function (c) { s += dot(x + c[0] * k, y + c[1] * k, c[2] * k, '#4d7c5f', '#14532d', 1.5) + dot(x + (c[0] + 2) * k, y + (c[1] - 1) * k, c[2] * 0.4 * k, '#a7c4b0'); });
    return s;
  }
  /* Mould threads with round spore heads. */
  function mould(x, y, k, n) { var s = ''; for (var i = 0; i < n; i++) { var a = (i - (n - 1) / 2) * 20, h = 30 + (i * 13) % 17; s += seg(x + a * k, y, x + a * k, y - h * k, '#475569', 2) + dot(x + a * k, y - h * k, 6 * k, '#4d7c5f', '#14532d'); } return s; }
  function spores(list) { return list.map(function (c) { return dot(c[0], c[1], 3, '#14532d'); }).join(''); }
  /* A closed clear box with a mouldy slice in it. */
  function sealed(x, y, k) { return box(x - 62 * k, y - 62 * k, 124 * k, 62 * k, '#f0f9ff', '#0284c7', 6) + box(x - 46 * k, y - 20 * k, 92 * k, 14 * k, '#fcd9a0', '#92400e', 4) + mould(x, y - 20 * k, 0.75 * k, 5) + box(x - 68 * k, y - 74 * k, 136 * k, 14 * k, '#38bdf8', '#0369a1', 4); }
  /* A mushroom cut in half from top to bottom; the middle of its foot is at x, y. */
  function halfMushroom(x, y, k) {
    var p = at(x, y, k), g = '', i;
    for (i = -9; i <= 9; i++) if (Math.abs(i) > 1) g += 'M ' + p(i * 8, -92 + Math.abs(i) * 0.6) + ' L ' + p(i * 7.4, -74 - Math.abs(i) * 0.8) + ' ';
    return blob('M ' + p(-13, 0) + ' L ' + p(-11, -92) + ' L ' + p(11, -92) + ' L ' + p(13, 0) + ' Z', '#fffbeb', RUST, 2.5) + blob('M ' + p(-82, -86) + ' Q ' + p(-72, -146) + ' ' + p(0, -148) + ' Q ' + p(72, -146) + ' ' + p(82, -86) + ' Q ' + p(40, -100) + ' ' + p(0, -98) + ' Q ' + p(-40, -100) + ' ' + p(-82, -86) + ' Z', '#d6a26a', '#78350f', 2.5) + curve(g, '#78350f', 3) +
      curve('M ' + p(-6, 0) + ' Q ' + p(-14, 12) + ' ' + p(-38, 14) + ' M ' + p(-22, 12) + ' L ' + p(-32, 26) + ' M ' + p(0, 0) + ' Q ' + p(2, 14) + ' ' + p(-6, 28) + ' M ' + p(6, 0) + ' Q ' + p(16, 12) + ' ' + p(40, 16) + ' M ' + p(22, 12) + ' L ' + p(30, 26), '#78716c', 2.5);
  }
  function wildMushroom(x, y, k, cap) { var p = at(x, y, k); return blob('M ' + p(-6, 0) + ' L ' + p(-5, -26) + ' L ' + p(5, -26) + ' L ' + p(6, 0) + ' Z', '#fffbeb', LINE, 2) + blob('M ' + p(-26, -22) + ' Q ' + p(0, -62) + ' ' + p(26, -22) + ' Z', cap || '#ef4444', LINE, 2) + dot(x - 8 * k, y - 32 * k, 3.5 * k, '#ffffff') + dot(x + 8 * k, y - 34 * k, 3 * k, '#ffffff'); }
  function rain(x, y, n) { var d = ''; for (var i = 0; i < n; i++) d += 'M ' + (x + i * 24) + ' ' + (y + (i % 2) * 14) + ' l -4 13 '; return curve(d, '#0284c7', 3); }
  function spoon(x, y) { return oval(x, y, 20, 10, '#ffffff', BLU, 2.5) + seg(x + 20, y - 2, x + 62, y - 14, BLU, 5); }
  function view(x, y, r, bg) { return dot(x, y, r, bg || '#f8fafc', LINE, 4); }
  function germs(x, y, k) { return beads(x - 34 * k, y - 26 * k, 0.8 * k, 4) + rod(x + 24 * k, y - 22 * k, 20, 0.8 * k) + rod(x - 28 * k, y + 14 * k, -35, 0.8 * k) + beads(x + 4 * k, y + 30 * k, 0.8 * k, 5) + rod(x + 34 * k, y + 14 * k, 70, 0.8 * k) + beads(x - 6 * k, y - 2 * k, 0.8 * k, 2); }

  function picHook() { return svgWrap(210, thermo(40, 128, 92, 0.96, '#dc2626') + steam(112, 44) + jar(112, 134, 0.95, 'runny') + thermo(238, 128, 92, 0.42, '#f59e0b') + jar(312, 134, 0.95, 'set') + seg(200, 16, 200, 194, '#cbd5e1', 2) + T(100, 170, 'Pha nước sôi', 'Boiling water') + T(300, 170, 'Pha nước ấm', 'Warm water')); }
  function picStarter() { return svgWrap(190, box(34, 74, 92, 80, '#ffffff', LINE, 10) + box(28, 60, 104, 16, '#38bdf8', LINE, 5) + box(35, 98, 90, 28, '#bae6fd') + arrow(142, 100, 198, 100) + view(292, 95, 80) + beads(236, 76, 1.2, 5) + rod(318, 62, 25, 1.3) + rod(262, 128, -30, 1.3) + beads(290, 116, 1.2, 6) + rod(286, 96, 80, 1.1)); }
  function picSour() { return svgWrap(212, jar(76, 146, 1.05, 'milk') + beads(56, 114, 0.8, 4) + rod(92, 126, 25, 0.8) + arrow(136, 104, 238, 104) + jar(304, 134, 1.05, 'set') + T(76, 178, 'Sữa', 'Milk') + T(290, 178, 'Chua và đông', 'Sour and set')); }
  function picKeep() { return svgWrap(180, chest(24, 34, 190, 118) + jar(78, 148, 0.9, 'milk') + jar(156, 148, 0.9, 'milk') + thermo(246, 140, 104, 0.45, '#f59e0b') + T(318, 90, '40–45 °C')); }
  function picFridge() { return svgWrap(196, box(96, 14, 208, 170, '#f1f5f9', LINE, 10) + box(110, 28, 146, 142, '#e0f2fe', '#64748b', 6) + seg(110, 104, 256, 104, '#64748b', 3) + seg(280, 60, 280, 130, '#64748b', 7) + [146, 184, 222].map(function (x) { return box(x - 15, 66, 30, 36, CURD, RUST, 5) + box(x - 17, 60, 34, 8, '#38bdf8', LINE, 2); }).join('') + [[140, 138], [184, 146], [228, 136]].map(function (c) { return curve('M ' + (c[0] - 11) + ' ' + c[1] + ' h 22 M ' + (c[0] - 6) + ' ' + (c[1] - 10) + ' l 12 20 M ' + (c[0] + 6) + ' ' + (c[1] - 10) + ' l -12 20', '#0284c7', 2.5); }).join('')); }
  function picDilute() { return svgWrap(196, spoon(56, 76) + oval(56, 72, 13, 6, CURD, RUST, 1.5) + arrow(84, 104, 126, 118) + blob('M 136 50 L 246 50 L 238 156 L 144 156 Z', '#f0f9ff', BLU, 3) + blob('M 140 92 L 242 92 L 237 153 L 146 153 Z', '#bae6fd') + T(191, 132, '10 mL') + arrow(252, 118, 284, 118) + box(288, 138, 96, 12, '#dbeafe', '#64748b', 2) + blob('M 312 138 Q 336 114 360 138 Z', '#e0f2fe', '#0284c7', 2)); }
  function picGerms() { return svgWrap(214, view(200, 82, 74) + germs(200, 82, 1) + T(200, 178, 'Chấm và que rất nhỏ', 'Tiny dots and rods')); }
  function picPond() { return svgWrap(204, shoe(108, 74, 1.7, -14) + whip(284, 76, 1.5, 12) + T(108, 150, 'Trùng giày', 'Paramecium') + T(290, 150, 'Trùng roi', 'Euglena')); }
  function drop1(x, cotton) {
    var s = dot(x, 88, 78, '#e0f2fe', '#0284c7', 3);
    if (cotton) return s + curve('M ' + (x - 60) + ' 42 Q ' + x + ' 70 ' + (x + 66) + ' 50 M ' + (x - 72) + ' 110 Q ' + x + ' 84 ' + (x + 70) + ' 122 M ' + (x - 40) + ' 22 Q ' + (x - 20) + ' 90 ' + (x - 44) + ' 150 M ' + (x + 34) + ' 20 Q ' + (x + 16) + ' 90 ' + (x + 42) + ' 152', '#94a3b8', 6) + shoe(x - 2, 76, 0.55, -10) + whip(x + 2, 120, 0.5, 20) + trail('M ' + (x - 24) + ' 80 L ' + (x - 36) + ' 82');
    return s + trail('M ' + (x - 58) + ' 120 Q ' + (x - 50) + ' 40 ' + (x + 6) + ' 58') + shoe(x + 26, 62, 0.55, 15) + trail('M ' + (x + 62) + ' 98 Q ' + (x + 20) + ' 150 ' + (x - 14) + ' 120') + whip(x - 32, 108, 0.5, 215);
  }
  function picCotton() { return svgWrap(230, drop1(100, false) + drop1(300, true) + T(100, 192, 'Trước', 'Before') + T(300, 192, 'Có sợi bông', 'With cotton')); }
  function picNet() { return svgWrap(176, drop1(200, true)); }
  function picSealed() { return svgWrap(188, sealed(180, 160, 1.4) + lens(236, 96, 32, 40)); }
  function picSpores() { return svgWrap(190, box(80, 146, 240, 26, '#fcd9a0', '#92400e', 6) + mould(200, 146, 1.4, 7) + spores([[124, 62], [150, 40], [182, 56], [208, 30], [238, 52], [268, 34], [292, 62], [320, 44], [96, 40], [166, 22], [250, 18], [340, 74]]) + arrow(330, 116, 356, 84)); }
  function picParts() { return svgWrap(262, halfMushroom(120, 202, 1.05) + T(316, 40, 'Mũ nấm', 'Cap') + seg(196, 76, 262, 38, MUTED, 2) + T(326, 100, 'Phiến', 'Gills') + seg(190, 122, 280, 98, MUTED, 2) + T(326, 160, 'Cuống', 'Stalk') + seg(136, 160, 280, 156, MUTED, 2) + T(316, 220, 'Sợi nấm', 'Threads') + seg(164, 218, 258, 216, MUTED, 2)); }
  function picPlain() {
    var s = view(100, 86, 78) + germs(100, 86, 1.05) + view(300, 86, 78, '#fde9d9') + '<g opacity="0.45">' + germs(300, 86, 1.05) + '</g>';
    [[262, 54, 17], [300, 40, 14], [336, 66, 19], [270, 102, 21], [312, 92, 16], [344, 112, 14], [298, 134, 19], [252, 78, 10], [324, 132, 11]].forEach(function (c) { s += dot(c[0], c[1], c[2], '#f0b98d', '#b45309', 2); });
    return svgWrap(230, s + T(100, 192, 'Không đường', 'Plain') + T(300, 192, 'Có đường', 'Sweetened'));
  }
  /* The table of three made-up batches. */
  var TRIAL = [[1, 24, 'runny'], [2, 41, 'set'], [3, 80, 'runny']];
  function picTrial() { return svgWrap(240, TRIAL.map(function (r, i) { var x = 70 + i * 130; return (i ? seg(x - 65, 20, x - 65, 220, '#cbd5e1', 2) : '') + badge(x, 34, String(r[0])) + T(x, 84, r[1] + ' °C') + jar(x, 168, 0.72, r[2]) + T(x, 200, r[2] === 'set' ? 'Đông' : 'Lỏng', r[2] === 'set' ? 'Set' : 'Runny'); }).join('')); }
  function picLeftOut() { return svgWrap(204, sun(346, 46, 20) + table(30, 124, 210, 66) + [90, 145, 200].map(function (x) { return box(x - 19, 78, 38, 46, CURD, RUST, 5) + box(x - 22, 70, 44, 10, '#38bdf8', LINE, 2); }).join('') + box(272, 96, 112, 88, '#ffffff', LINE, 6) + box(272, 96, 112, 20, '#ef4444', LINE, 4) + T(328, 144, '5 ngày', '5 days')); }
  function picRecipe() {
    return svgWrap(300, [[12, 12], [204, 12], [12, 156], [204, 156]].map(function (c) { return box(c[0], c[1], 184, 132, '#ffffff', '#94a3b8', 10); }).join('') + badge(36, 36, '1') + badge(228, 36, '2') + badge(36, 180, '3') + badge(228, 180, '4') +
      carton(112, 98, 0.9) + T(112, 116, 'Sữa hộp', 'Shelf milk') + steam(302, 44) + pot(296, 88, 0.78) + flames(296, 104) + T(296, 124, '100 °C') + blob('M 72 198 L 152 198 L 144 234 L 80 234 Z', '#ffffff', LINE, 2.5) + spoon(110, 186) + T(112, 256, 'Thêm giống', 'Add starter') + chest(262, 176, 76, 54) + jar(300, 228, 0.42, 'milk') + T(300, 256, 'Ủ ấm', 'Keep warm'));
  }
  function picDrop() { return svgWrap(244, halfMushroom(112, 182, 1) + badge(112, 24, '1') + badge(222, 96, '2') + seg(204, 98, 182, 100, MUTED, 2.5) + badge(64, 150, '3') + seg(82, 150, 100, 150, MUTED, 2.5) + badge(178, 206, '4') + seg(160, 204, 146, 200, MUTED, 2.5) + box(256, 66, 132, 116, '#ffffff', '#94a3b8', 4) + (function () { var d = ''; for (var i = 0; i < 24; i++) { var a = i * Math.PI / 12; d += 'M ' + r1(322 + 14 * Math.cos(a)) + ' ' + r1(124 + 14 * Math.sin(a)) + ' L ' + r1(322 + 48 * Math.cos(a)) + ' ' + r1(124 + 48 * Math.sin(a)) + ' '; } return curve(d, '#78350f', 3); })() + T(318, 206, 'Bột bào tử', 'Spore dust')); }
  /* A pupil with gloves, coat and tweezers; the face is bare. */
  function picGear() {
    return svgWrap(214, table(196, 158, 190, 50) + dot(110, 66, 36, '#fcd9b6', LINE, 2.5) + blob('M 74 66 Q 70 22 110 24 Q 150 22 146 66 Q 134 42 110 44 Q 86 42 74 66 Z', '#334155') + dot(97, 66, 3.5, INK) + dot(124, 66, 3.5, INK) + curve('M 112 70 L 116 78 L 110 79 M 100 88 Q 110 94 120 88', LINE, 2.5) + blob('M 58 206 L 64 128 Q 110 96 156 128 L 162 206 Z', '#ffffff', LINE, 2.5) + seg(110, 118, 110, 206, '#94a3b8', 2) +
      curve('M 152 136 Q 186 152 212 122', '#ffffff', 22) + curve('M 160 128 Q 186 138 204 114 M 146 150 Q 190 166 222 132', LINE, 2.5) + dot(218, 116, 13, '#38bdf8', '#0369a1', 2.5) + seg(224, 110, 282, 134, '#64748b', 4) + seg(222, 118, 282, 138, '#64748b', 4) + box(256, 142, 100, 15, '#fcd9a0', '#92400e', 4) + mould(306, 142, 0.85, 5) + spores([[250, 74], [276, 60], [300, 78], [322, 56], [226, 56], [200, 76], [180, 60], [344, 84]]));
  }
  function picRoles() { return svgWrap(222, seg(200, 14, 200, 208, '#cbd5e1', 2) + badge(30, 32, '1') + badge(230, 32, '2') + jar(58, 156, 0.66, 'milk') + arrow(92, 128, 118, 128) + jar(152, 156, 0.66, 'set') + loaf(300, 156, 0.72, true) + T(100, 186, 'Sữa đông lại', 'Milk sets') + T(300, 186, 'Bánh hỏng', 'Bread spoils')); }
  function picBowl() { return svgWrap(206, table(20, 158, 360, 40) + steam(146, 72) + blob('M 66 88 L 226 88 Q 220 158 176 158 L 116 158 Q 72 158 66 88 Z', '#e2e8f0', LINE, 3) + oval(146, 88, 80, 13, '#bae6fd', LINE, 3) + seg(180, 92, 222, 28, '#64748b', 7) + box(196, 8, 100, 38, '#ffffff', INK, 8) + T(246, 35, '78 °C') + box(292, 104, 58, 54, CURD, RUST, 6) + box(287, 94, 68, 12, '#38bdf8', LINE, 3)); }
  function picDeep() {
    var s = loaf(118, 176, 1, true) + seg(66, 122, 210, 62, MUTED, 2) + seg(66, 146, 236, 150, MUTED, 2) + dot(302, 98, 84, '#fcd9a0', LINE, 4);
    [[262, 132, 11, 7], [334, 74, 13, 8], [300, 150, 12, 7], [350, 118, 10, 7], [290, 92, 9, 6]].forEach(function (c) { s += oval(c[0], c[1], c[2], c[3], '#f5c27a', '#d97706', 1.5); });
    return svgWrap(196, s + dot(262, 46, 15, '#4d7c5f', '#14532d') + dot(290, 34, 13, '#4d7c5f', '#14532d') + dot(318, 38, 12, '#4d7c5f', '#14532d') + curve('M 262 58 Q 266 90 244 116 M 266 76 Q 292 104 276 146 M 290 46 Q 296 80 318 104 Q 332 126 322 164 M 306 90 Q 340 92 362 88 M 318 50 Q 332 64 356 62 M 320 124 L 298 134', '#475569', 3));
  }
  function picTwoFinds() { return svgWrap(196, seg(200, 14, 200, 182, '#cbd5e1', 2) + rain(40, 18, 7) + box(10, 150, 180, 34, '#86efac', null, 6) + wildMushroom(64, 154, 1.2) + wildMushroom(122, 154, 0.9, '#f8fafc') + wildMushroom(156, 156, 0.6) + table(214, 150, 172, 34) + loaf(300, 150, 0.78, true)); }
  function picMap() { return svgWrap(206, view(68, 76, 56) + germs(68, 76, 0.8) + dot(206, 76, 56, '#e0f2fe', '#0284c7', 4) + shoe(206, 76, 1.1, -14) + wildMushroom(334, 128, 1.7, '#d6a26a') + T(68, 162, 'Vi khuẩn', 'Bacteria') + T(206, 162, 'Trùng giày', 'Paramecium') + T(336, 162, 'Nấm', 'Fungi')); }

  KL.registerLesson({
    id: 'b6-lab-microbes',
    version: 2,
    minutes: 25,
    summary: q('Vì sao có mẻ sữa chua đông, có mẻ vẫn lỏng? Làm sao soi được những sinh vật nhỏ xíu mà vẫn an toàn?',
      'Why do some batches of yoghurt set while others stay runny? How can you look at tiny living things and stay safe?'),
    terms: [
      { vi: 'vi khuẩn lactic', en: 'lactic acid bacteria', note: q('vi khuẩn làm sữa thành sữa chua', 'the bacteria that turn milk into yoghurt') },
      { vi: 'sữa chua giống', en: 'yoghurt starter', note: q('sữa chua trộn vào để làm mẻ mới', 'yoghurt mixed in to start a new batch') },
      { vi: 'sợi bông', en: 'cotton fibres' },
      { vi: 'nấm mốc', en: 'mould' },
      { vi: 'bào tử', en: 'spore', note: q('hạt rất nhỏ để nấm sinh sản', 'a tiny grain that fungi use to reproduce') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'BÀI HỌC THÚ VỊ', verified: '2026-12-17', title: { vi: 'Quan sát vi khuẩn', en: 'Observing bacteria' }, url: 'https://www.youtube.com/watch?v=CRKwhJjc8QI' },
      { kind: 'video', lang: 'vi', source: 'Lớp Học Trực Quan', verified: '2026-12-17', title: { vi: 'Quan sát các loại nấm', en: 'Observing fungi' }, url: 'https://www.youtube.com/watch?v=muy7IOkFbIk' },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: { vi: 'Vi khuẩn sữa chua dưới kính hiển vi (tiếng Anh)', en: 'Yoghurt bacteria under the microscope' },
        url: 'https://www.youtube.com/results?search_query=yogurt+bacteria+under+microscope+school+lab'
      },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: { vi: 'Quan sát nấm mốc bánh mì dưới kính hiển vi (tiếng Anh)', en: 'Observing bread mould under a microscope' },
        url: 'https://www.youtube.com/results?search_query=observing+bread+mold+fungi+under+microscope'
      }
    ],
    steps: {
      hook: {
        scenario: q('Mẹ làm hai hũ sữa chua, cùng loại sữa và cùng một thìa giống. Chỉ khác là một hũ pha bằng nước sôi, một hũ pha bằng nước ấm.', 'Mum makes two jars of yoghurt with the same milk and one spoon of the same starter. One is mixed with boiling water, the other with warm water.'),
        figure: { svg: picHook(), alt: q('Hai hũ bị nghiêng. Hũ pha nước sôi: sữa chảy theo hũ. Hũ pha nước ấm: sữa đứng yên thành khối.', 'Two tilted jars. Boiling water: the milk runs to one side. Warm water: the yoghurt stays in one piece.') },
        prompt: q('Theo con, vì sao hũ pha nước sôi không đông?', 'Why do you think the jar with boiling water did not set?'),
        options: [
          { text: q('Vi khuẩn trong giống bị chết', 'The bacteria in the starter died') },
          { text: q('Chất béo trong sữa tan hết', 'All the fat in the milk melted') },
          { text: q('Vi khuẩn chỉ sống ở chỗ lạnh', 'Bacteria only live in the cold') }
        ],
        answer: 0,
        reveal: q('Nước sôi giết vi khuẩn lactic trong sữa chua giống. Không còn chúng thì sữa không thành sữa chua.',
          'Boiling water kills the lactic acid bacteria in the starter. Without them, milk does not turn into yoghurt.')
      },
      explore: {
        intro: q('Giả sử có sáu mẻ sữa đang ủ. Con đọc số liệu từng mẻ rồi đoán: mở nắp ra thì sữa đông hay lỏng, vì sao?', 'Suppose six batches are being kept warm. Read the numbers for each one and predict: will it be set or runny, and why?'),
        widget: 'b6-lab-microbes/yoghurt-lab',
        tasks: [
          { id: 'b6lm-t1', auto: true, text: q('Đoán đúng ngay lần đầu mẻ quá nóng và lí do của nó.', 'Get the overheated batch and its reason right on the first try.') },
          { id: 'b6lm-t2', auto: true, text: q('Đoán đúng ngay lần đầu cả hai mẻ sữa đông.', 'Get both batches that set right on the first try.') },
          { id: 'b6lm-t3', auto: true, text: q('Nhìn hình, chọn đúng ngay lần đầu lí do của ít nhất hai mẻ bị lỏng.', 'From the picture, pick the right reason on the first try for at least two runny batches.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vi khuẩn trong sữa chua', 'Bacteria in yoghurt'),
            items: [
              { svg: picStarter(), alt: q('Hộp sữa chua và hình phóng to có nhiều chấm, que nhỏ.', 'A pot of yoghurt and an enlarged view with many small dots and rods.'),
                text: q('Trong sữa chua giống có rất nhiều vi khuẩn lactic còn sống.', 'Yoghurt starter holds very many living lactic acid bacteria.') },
              { svg: picSour(), alt: q('Hũ sữa lỏng có vi khuẩn, sau đó sữa đông thành khối.', 'A jar of runny milk with bacteria; later the milk is one firm piece.'),
                text: q('Chúng biến đường trong sữa thành axit, làm sữa chua và đông lại.', 'They turn the sugar in milk into acid, which makes the milk sour and set.') },
              { svg: picKeep(), alt: q('Hai hũ sữa trong thùng xốp, nhiệt kế chỉ 40–45 °C.', 'Two jars in a foam box, with a thermometer at 40–45 °C.'),
                text: q('Khi ủ, con giữ các hũ ấm quanh 40–45 °C để vi khuẩn lactic làm việc tốt.', 'Keep the jars at about 40–45 °C so that the lactic acid bacteria work well.') },
              { svg: picFridge(), alt: q('Ba hũ sữa chua đã đông nằm trong tủ lạnh.', 'Three jars of set yoghurt in a fridge.'),
                text: q('Sữa đông rồi thì con cất vào ngăn mát tủ lạnh.', 'Once the yoghurt has set, put it in the fridge.') },
              { svg: picDilute(), alt: q('Một thìa sữa chua cho vào cốc 10 mL nước, rồi nhỏ một giọt lên lam kính.', 'A spoon of yoghurt goes into 10 mL of water, then a drop goes on a slide.'),
                text: q('Muốn soi, con khuấy ít sữa chua vào 10 mL nước cất rồi nhỏ một giọt lên lam kính.', 'To look closer, stir a little yoghurt into 10 mL of distilled water and put a drop on a slide.') },
              { svg: picGerms(), alt: q('Trong kính hiển vi có các chấm và que màu xanh rất nhỏ.', 'Very small blue dots and rods in the microscope.'),
                text: q('Kính hiển vi ở trường chỉ cho con thấy vi khuẩn như chấm và que rất nhỏ.', 'A school microscope shows bacteria only as very small dots and rods.') }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Nước sôi, nước ao và dao là việc của người lớn. Con không ăn mẫu trong phòng thực hành; sữa chua nhà làm có mùi lạ, đổi màu hay không đông thì bỏ, không nếm. Xong việc, con rửa tay bằng xà phòng.',
              'Boiling water, pond water and knives are jobs for adults. Never eat lab samples; throw away home-made yoghurt that smells odd, changes colour or does not set, without tasting it. Then wash your hands with soap.')
          },
          {
            type: 'check',
            question: {
              id: 'b6lm-c1',
              type: 'mcq',
              kind: 'explain',
              figure: { svg: picCotton(), alt: q('Hai giọt nước ao. Trước: hai con trùng để lại vệt đường đi dài. Có sợi bông: vệt đường đi rất ngắn.', 'Two drops of pond water. Before: two swimmers leave long tracks. With cotton: the track is very short.') },
              prompt: q('Cô thả vài sợi bông vào giọt nước ao. Con nhìn vệt đường đi trong hai hình: sợi bông có ích gì?', 'The teacher drops a few cotton fibres into pond water. Look at the tracks in both pictures: how do the fibres help?'),
              options: [
                { text: q('Cản bớt các con trùng bơi', 'They hold back the swimmers'), correct: true, feedback: q('Đúng rồi. Con trùng ở yên một chỗ lâu hơn.', 'Right. A swimmer stays in one spot for longer.') },
                { text: q('Giữ nước không chảy ra ngoài', 'They keep the water from spilling'), feedback: q('Mép giọt nước ở hai hình có khác nhau không?', 'Is the edge of the drop different in the two pictures?') },
                { text: q('Làm cho hình sáng hơn', 'They make the view brighter'), feedback: q('Con so độ sáng của hai hình xem.', 'Compare how bright the two pictures are.') },
                { text: q('Làm thức ăn cho con trùng', 'They are food for the swimmers'), feedback: q('Con so chiều dài hai vệt đường đi.', 'Compare how long the tracks are.') }
              ],
              explain: q('Các sợi bông đan thành những ô nhỏ. Nhờ vậy con kịp nhìn rõ từng con trùng.', 'The fibres cross and make small spaces. That gives you time to see each swimmer clearly.')
            }
          },
          {
            type: 'chain',
            title: q('Nguyên sinh vật và nấm', 'Protists and fungi'),
            items: [
              { svg: picPond(), alt: q('Trùng giày hình đế giày có lông bơi và trùng roi màu xanh có một roi dài.', 'A slipper-shaped paramecium with tiny hairs and a green euglena with one long whip.'),
                text: q('Trùng giày và trùng roi trong nước ao là nguyên sinh vật, không phải vi khuẩn.', 'The paramecium and euglena in pond water are protists, not bacteria.') },
              { svg: picSealed(), alt: q('Mẩu bánh mốc trong hộp trong suốt đậy kín, có kính lúp soi từ bên ngoài.', 'A mouldy piece of bread in a closed clear box, with a magnifier outside.'),
                text: q('Con soi nấm mốc bằng kính lúp qua hộp kín, không mở ra ngửi.', 'Look at mould with a magnifier through a closed box; do not open it to sniff.') },
              { svg: picSpores(), alt: q('Mốc trên bánh mì tung các hạt rất nhỏ vào không khí.', 'Mould on bread sends tiny grains into the air.'),
                text: q('Nấm mốc sinh sản bằng bào tử, những hạt rất nhẹ bay được trong không khí.', 'Mould reproduces with spores, very light grains that float in the air.') },
              { svg: picParts(), alt: q('Cây nấm bổ dọc có ghi tên: mũ nấm, phiến, cuống, sợi nấm.', 'A mushroom cut lengthwise with labels: cap, gills, stalk, threads.'),
                text: q('Nấm lớn được bổ dọc cho con thấy mũ, phiến, cuống và sợi nấm.', 'A big mushroom cut lengthwise shows its cap, gills, stalk and threads.') }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'b6lm-c2',
              type: 'mcq',
              kind: 'explain',
              figure: { svg: picPlain(), alt: q('Hai ảnh trong kính. Không đường: nền sáng, thấy từng chấm và que. Có đường: nhiều mảng màu cam che gần hết.', 'Two microscope views. Plain: a bright background, each dot and rod shows. Sweetened: orange patches cover most of it.') },
              prompt: q('Đây là hình vẽ lại hai mẫu sữa chua đã pha loãng. Vì sao cô chọn loại không đường để soi vi khuẩn?', 'These drawings show two diluted yoghurt samples. Why does the teacher pick the plain one for looking at bacteria?'),
              options: [
                { text: q('Nền ít cặn nên dễ thấy hơn', 'Less clutter, so easier to see'), correct: true, feedback: q('Đúng rồi. Không có gì che các chấm và que.', 'Right. Nothing covers the dots and rods.') },
                { text: q('Vi khuẩn ở đó to hơn nhiều', 'Its bacteria are much bigger'), feedback: q('Con so cỡ của các chấm trong hai hình.', 'Compare the size of the dots in the two pictures.') },
                { text: q('Loại có đường không có vi khuẩn', 'Sweetened yoghurt has no bacteria'), feedback: q('Con nhìn kĩ phía sau các mảng màu cam.', 'Look closely behind the orange patches.') },
                { text: q('Vi khuẩn ở đó có sẵn màu xanh', 'Its bacteria are already blue'), feedback: q('Màu ấy có ở cả hai hình không?', 'Is that colour in both pictures?') }
              ],
              explain: q('Đường và những thứ thêm vào để lại cặn, che mất vi khuẩn vốn đã rất nhỏ.', 'Sugar and other added things leave bits that hide bacteria, which are tiny already.')
            }
          }
        ]
      },
      summary: {
        figure: { svg: picMap(), alt: q('Ba nhóm sinh vật: vi khuẩn, trùng giày và nấm.', 'Three groups of living things: bacteria, a paramecium and fungi.') },
        keyPoints: [
          { svg: picSour(), alt: q('Sữa lỏng thành sữa chua đông.', 'Runny milk becomes set yoghurt.'), text: q('Vi khuẩn lactic biến sữa thành sữa chua.', 'Lactic acid bacteria turn milk into yoghurt.') },
          { svg: picGerms(), alt: q('Các chấm và que rất nhỏ.', 'Very small dots and rods.'), text: q('Vi khuẩn nhỏ đến mức chỉ hiện thành chấm, que.', 'Bacteria are so small that they show only as dots and rods.') },
          { svg: picNet(), alt: q('Sợi bông quanh hai con trùng.', 'Cotton fibres around two swimmers.'), text: q('Vài sợi bông giữ chậm trùng roi, trùng giày.', 'A few cotton fibres slow euglena and paramecia down.') },
          { svg: picSealed(), alt: q('Bánh mốc trong hộp kín.', 'Mouldy bread in a closed box.'), text: q('Nấm mốc luôn để trong hộp kín.', 'Mould always stays in a closed box.') }
        ],
        links: [
          { lesson: 'b6-bacteria', note: q('Ôn lại vi khuẩn sống ở đâu và có ích, có hại thế nào.', 'Review where bacteria live and how they help or harm.') },
          { lesson: 'b6-protists-fungi', note: q('Ôn lại nguyên sinh vật và các nhóm nấm.', 'Review protists and the groups of fungi.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b6lm-p1',
            type: 'mcq',
            kind: 'find-error',
            figure: { svg: picTrial(), alt: q('Ba mẻ sữa đánh số 1, 2, 3. Lần lượt: 24 °C, lỏng; 41 °C, đông; 80 °C, lỏng.', 'Three batches numbered 1, 2, 3. In order: 24 °C, runny; 41 °C, set; 80 °C, runny.') },
            prompt: q('Hùng nói: “Ủ càng nóng thì sữa càng mau đông.” Giả sử ba mẻ ủ lâu như nhau và có kết quả như hình. Mẻ nào cho thấy Hùng nói sai?', 'Hung says, “The hotter you keep it, the sooner it sets.” Suppose three batches had equal time and turned out as shown. Which batch shows that Hung is wrong?'),
            options: [
              { text: q('Mẻ 3', 'Batch 3'), correct: true, feedback: q('Đúng rồi. Nóng nhất mà sữa vẫn lỏng.', 'Right. It is the hottest, yet still runny.') },
              { text: q('Mẻ 1', 'Batch 1'), feedback: q('Mẻ này nguội hơn mẻ 2 và còn lỏng. Vậy là hợp hay trái với lời Hùng?', 'This one is cooler than batch 2 and runny. Does that fit what Hung says or not?') },
              { text: q('Mẻ 2', 'Batch 2'), feedback: q('Mẻ này nóng hơn mẻ 1 và đã đông. Vậy là hợp hay trái với lời Hùng?', 'This one is hotter than batch 1 and has set. Does that fit what Hung says or not?') },
              { text: q('Không mẻ nào', 'None of them'), feedback: q('Theo lời Hùng, mẻ nào phải đông trước tiên?', 'If Hung were right, which batch should set first?') }
            ],
            explain: q('Từ mẻ 1 sang mẻ 2 thì lời Hùng còn đúng, nhưng chỉ một mẻ trái lại là đủ để bác bỏ.', 'From batch 1 to batch 2 the claim holds, but one batch against it is enough to prove it wrong.')
          },
          {
            id: 'b6lm-p2',
            type: 'mcq',
            kind: 'what-if',
            figure: { svg: picLeftOut(), alt: q('Ba hũ sữa chua trên bàn, trời nắng, tờ lịch ghi 5 ngày.', 'Three jars of yoghurt on a table on a sunny day; the calendar says 5 days.') },
            prompt: q('Sữa chua đã đông nhưng cả nhà quên trên bàn 5 ngày. Các hũ này dễ bị làm sao?', 'The yoghurt had set, but the family forgot it on the table for 5 days. What has probably happened to it?'),
            options: [
              { text: q('Chua gắt và dễ bị hỏng', 'Very sour and likely spoiled'), correct: true, feedback: q('Đúng rồi.', 'Right.') },
              { text: q('Vẫn dịu như lúc mới làm', 'As mild as on the first day'), feedback: q('Trên bàn ấm hơn tủ lạnh. Vi khuẩn có nghỉ không?', 'A table is warmer than a fridge. Do the bacteria rest?') },
              { text: q('Đặc hơn và ngọt hơn', 'Thicker and sweeter'), feedback: q('Vi khuẩn dùng đường để tạo ra thứ gì?', 'What do the bacteria make out of sugar?') },
              { text: q('Trở lại thành sữa tươi', 'It turns back into fresh milk'), feedback: q('Axit đã có trong hũ có tự mất đi không?', 'Does the acid in the jar go away by itself?') }
            ],
            explain: q('Ở chỗ ấm, vi khuẩn vẫn tạo thêm axit và mốc cũng dễ mọc. Con không nếm thử, nhờ người lớn bỏ đi.', 'In a warm place the bacteria keep making acid, and mould can grow too. Do not taste it; ask an adult to throw it away.')
          },
          {
            id: 'b6lm-p3',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picRecipe(), alt: q('Phiếu bốn ô: 1 sữa hộp, 2 nồi sữa trên lửa ghi 100 °C, 3 thêm giống, 4 ủ ấm.', 'A sheet with four boxes: 1 shelf milk, 2 a pot on the flame at 100 °C, 3 add starter, 4 keep warm.') },
            prompt: q('Sữa hộp này đã được nhà máy tiệt trùng. Trong bốn ô của phiếu, con sửa ô thứ hai thế nào?', 'The factory has already sterilised this milk. How would you correct the second box of the sheet?'),
            options: [
              { text: q('Hâm sữa vừa đủ ấm', 'Heat the milk until just warm'), correct: true, feedback: q('Đúng rồi.', 'Right.') },
              { text: q('Đun sữa sôi lâu hơn', 'Let the milk boil for longer'), feedback: q('Nhà máy đã làm việc gì với sữa này rồi?', 'What has the factory already done to this milk?') },
              { text: q('Làm lạnh sữa trong ngăn đá', 'Chill the milk in the freezer'), feedback: q('Ngay sau đó là ô thêm giống. Vi khuẩn giống cần sữa thế nào để làm việc?', 'The starter goes in next. What kind of milk do the starter bacteria need?') },
              { text: q('Bỏ ô này, dùng sữa lạnh luôn', 'Skip it and use cold milk'), feedback: q('Sữa vừa lấy ở tủ lạnh ra có đủ ấm để thêm giống không?', 'Is milk straight from the fridge warm enough for the starter?') }
            ],
            explain: q('Sữa tiệt trùng không cần đun sôi lại. Người lớn hâm sữa, con đo nhiệt độ.', 'Sterilised milk does not need boiling again. An adult heats it and you read the thermometer.')
          },
          {
            id: 'b6lm-p4',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picDrop(), alt: q('Nấm bổ dọc đánh số từ 1 đến 4. Bên cạnh là tờ giấy có bột bào tử rơi thành nhiều vạch xếp vòng tròn.', 'A mushroom cut lengthwise, numbered 1 to 4. Beside it, paper with spore dust in many lines around a circle.') },
            prompt: q('Úp cây nấm lên giấy qua một đêm, bột bào tử rơi thành các vạch như hình. Bào tử rơi ra từ phần mang số nào?', 'A mushroom lies on paper overnight, and spore dust falls in lines as shown. Which numbered part do the spores fall from?'),
            options: [
              { text: q('Số 2', 'Number 2'), correct: true, feedback: q('Đúng rồi. Mỗi vạch bột ứng với một khe.', 'Right. Each line of dust matches a gap.') },
              { text: q('Số 1', 'Number 1'), feedback: q('Mặt trên của phần này nhẵn. Nó có tạo ra được nhiều vạch không?', 'The top of this part is smooth. Could it make many lines?') },
              { text: q('Số 3', 'Number 3'), feedback: q('Phần này chỉ có một và nằm giữa. Ở giữa tờ giấy có bột không?', 'There is just one of these, in the middle. Is there dust in the middle of the paper?') },
              { text: q('Số 4', 'Number 4'), feedback: q('Phần này nằm ở gốc cây. Phần nào nằm sát mặt giấy?', 'This part is at the foot. Which part lies close to the paper?') }
            ],
            explain: q('Đó là các phiến nấm, xếp toả tròn dưới mũ. Bào tử ở đây rơi xuống rồi bay đi.', 'Those are the gills, arranged like rays under the cap. Spores drop from here and drift away.')
          },
          {
            id: 'b6lm-p5',
            type: 'mcq',
            kind: 'find-error',
            figure: { svg: picGear(), alt: q('Lan mặc áo choàng, đeo găng tay, cầm panh gắp mẩu bánh mốc. Nhiều hạt nhỏ bay quanh mặt.', 'Lan wears a lab coat and gloves and holds tweezers over mouldy bread. Many tiny grains float around the face.') },
            prompt: q('Trong giờ thực hành có cô giáo, Lan sắp gắp mẫu bánh mốc. Lan còn quên thứ nào?', 'In a lab lesson with the teacher, Lan is about to pick up a mouldy sample. What has Lan forgotten?'),
            options: [
              { text: q('Khẩu trang', 'A face mask'), correct: true, feedback: q('Đúng rồi.', 'Right.') },
              { text: q('Găng tay', 'Gloves'), feedback: q('Con nhìn lại bàn tay của Lan.', 'Look at Lan\'s hand again.') },
              { text: q('Cái panh', 'Tweezers'), feedback: q('Lan đang cầm gì để gắp mẫu?', 'What is Lan holding to pick up the sample?') },
              { text: q('Áo choàng', 'A lab coat'), feedback: q('Con nhìn xem Lan đang mặc gì.', 'Look at what Lan is wearing.') }
            ],
            explain: q('Bào tử bay theo hơi thở vào mũi, có người bị ho hoặc dị ứng. Xong việc, Lan còn phải rửa tay bằng xà phòng.', 'Spores can be breathed in, and some people cough or have an allergy. Afterwards Lan must also wash hands with soap.')
          },
          {
            id: 'b6lm-p6',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picRoles(), alt: q('Hình 1: hũ sữa lỏng đông lại. Hình 2: ổ bánh mì có đốm xanh.', 'Picture 1: runny milk sets. Picture 2: a loaf with green spots.') },
            prompt: q('Trong bếp có hai chuyện như hình. Sinh vật nào gây ra mỗi chuyện?', 'Two things happen in a kitchen, as shown. Which living thing causes each one?'),
            options: [
              { text: q('1 là vi khuẩn, 2 là nấm mốc', '1 is bacteria, 2 is mould'), correct: true, feedback: q('Đúng rồi.', 'Right.') },
              { text: q('1 là nấm mốc, 2 là vi khuẩn', '1 is mould, 2 is bacteria'), feedback: q('Đốm trên bánh có sợi, nhìn bằng mắt cũng thấy. Vi khuẩn có như vậy không?', 'The spots have threads and can be seen by eye. Are bacteria like that?') },
              { text: q('Cả hai đều là vi khuẩn', 'Both are bacteria'), feedback: q('Con nhớ lại mẫu trong hộp kín ở phần trên.', 'Think back to the sample in the closed box.') },
              { text: q('Cả hai đều là nấm mốc', 'Both are mould'), feedback: q('Trong thìa sữa chua giống có gì còn sống?', 'What is alive in a spoon of starter?') }
            ],
            explain: q('Sinh vật nhỏ có loài giúp ta làm món ăn, có loài làm hỏng món ăn.', 'Some tiny living things help make food, others spoil it.')
          }
        ]
      },
      apply: {
        intro: q('Con dùng những điều vừa học trong bếp và ngoài vườn nhà mình.', 'Use what you have learned in your own kitchen and garden.'),
        questions: [
          {
            id: 'b6lm-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picBowl(), alt: q('Tô nước bốc hơi, nhiệt kế ghi 78 °C, bên cạnh là hộp sữa chua giống.', 'A steaming bowl with a thermometer at 78 °C, next to a pot of starter.') },
            prompt: q('Mẹ vừa rót nước nóng ra tô để pha sữa chua, con đọc nhiệt kế như hình. Hai mẹ con làm gì tiếp?', 'Mum has poured hot water into a bowl to mix yoghurt, and you read the thermometer. What do you two do next?'),
            options: [
              { text: q('Chờ nước nguội bớt rồi pha', 'Let the water cool, then mix'), correct: true, feedback: q('Đúng rồi.', 'Right.') },
              { text: q('Cho ngay sữa chua giống vào', 'Put the starter in right away'), feedback: q('Con so số trên nhiệt kế với các mẻ trong trò chơi.', 'Compare this reading with the batches in the game.') },
              { text: q('Rót thêm nước sôi vào tô', 'Pour in more boiling water'), feedback: q('Khi đó số trên nhiệt kế tăng hay giảm?', 'Would the reading go up or down?') },
              { text: q('Pha luôn rồi cất tủ lạnh', 'Mix it now, then chill it'), feedback: q('Lúc vừa pha, vi khuẩn gặp nước nóng cỡ nào?', 'How hot is the water the bacteria meet at that moment?') }
            ],
            explain: q('Theo công thức ở trường, nước khoảng 50 °C là vừa. Trộn thêm sữa và giống, hỗn hợp nguội xuống nữa.', 'In the school recipe, water at about 50 °C is right. Adding milk and starter cools the mix further.')
          },
          {
            id: 'b6lm-a2',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picDeep(), alt: q('Ổ bánh mì mềm có đốm mốc ở một góc. Hình phóng to: sợi mốc len sâu qua các lỗ nhỏ trong bánh.', 'A soft loaf with mould spots at one corner. Enlarged: threads run deep through the small holes in the bread.') },
            prompt: q('Ổ bánh mì mềm ở nhà có vài đốm mốc. Con xem hình phóng to rồi nói với mẹ nên làm gì?', 'A soft loaf at home has a few mould spots. Look at the enlarged picture: what do you tell your mum to do?'),
            options: [
              { text: q('Bọc kín rồi bỏ cả ổ bánh', 'Wrap up the whole loaf and bin it'), correct: true, feedback: q('Đúng rồi.', 'Right.') },
              { text: q('Cắt góc mốc, ăn phần còn lại', 'Cut off that corner, eat the rest'), feedback: q('Con dò theo các sợi: chúng dừng ở góc bánh không?', 'Follow the threads: do they stop at the corner?') },
              { text: q('Nướng thật giòn rồi mới ăn', 'Toast it until crisp, then eat'), feedback: q('Nướng xong, những sợi bên trong có biến khỏi bánh không?', 'After toasting, are the threads gone from the bread?') },
              { text: q('Lau sạch các đốm rồi ăn', 'Wipe off the spots, then eat'), feedback: q('Lau được mặt ngoài, còn bên trong thì sao?', 'That cleans the outside. What about the inside?') }
            ],
            explain: q('Bánh mềm có nhiều lỗ nên mốc lan sâu mà mắt không thấy. Con rửa tay sau khi chạm vào túi.', 'Soft bread is full of holes, so mould spreads deep where you cannot see it. Wash your hands after touching the bag.')
          },
          {
            id: 'b6lm-a3',
            type: 'open',
            kind: 'real-world',
            figure: { svg: picTwoFinds(), alt: q('Bên trái: ba cây nấm lạ mọc trên cỏ sau mưa. Bên phải: ổ bánh mốc trên bàn bếp.', 'Left: three unknown mushrooms on grass after rain. Right: a mouldy loaf on the kitchen table.') },
            prompt: q('Em nhỏ nhà con gặp hai thứ trong hình. Con dặn em điều gì với mỗi thứ?', 'A younger child at home finds the two things in the picture. What do you tell them about each one?'),
            points: [
              q('Nấm lạ: không hái, không ăn', 'Unknown mushrooms: do not pick or eat them'),
              q('Đồ mốc: không ngửi, không ăn, gọi người lớn bỏ đi', 'Mouldy food: do not sniff or eat it, call an adult to throw it away')
            ],
            model: q('Em không hái nấm lạ và không ăn, vì có loại rất độc. Thấy bánh mốc, em đừng ngửi hay ăn, hãy gọi người lớn bọc kín bỏ đi. Lỡ chạm vào thì em rửa tay bằng xà phòng.',
              'Do not pick or eat unknown mushrooms, because some are very poisonous. If you see mouldy bread, do not sniff or eat it; call an adult to wrap it up and bin it. If you touched it, wash your hands with soap.'),
            explain: q('Không ai nhìn màu sắc mà biết chắc nấm có độc hay không.', 'Nobody can tell for sure from its colour whether a mushroom is poisonous.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'b6lm-r1', front: q('Ủ sữa chua ở khoảng bao nhiêu độ? Đông rồi thì cất ở đâu?', 'At about what temperature do you keep yoghurt while it sets? Where does it go afterwards?'), back: q('Quanh 40–45 °C, rồi cất ngăn mát tủ lạnh.', 'About 40–45 °C, then into the fridge.') },
          { id: 'b6lm-r2', front: q('Soi vi khuẩn trong sữa chua, con chọn loại nào và thấy gì?', 'Which yoghurt do you pick for looking at bacteria, and what do you see?'), back: q('Loại không đường, pha loãng. Con thấy chấm và que rất nhỏ.', 'Plain, diluted yoghurt. You see very small dots and rods.') },
          { id: 'b6lm-r3', front: q('Trùng giày bơi nhanh quá, con làm gì để soi được?', 'A paramecium swims too fast. What can you do?'), back: q('Thả vài sợi bông vào giọt nước.', 'Drop a few cotton fibres into the water.') },
          { id: 'b6lm-r4', front: q('Sữa tiệt trùng cần đun sôi trước khi thêm giống không?', 'Does sterilised milk need boiling before you add starter?'), back: q('Không, chỉ hâm vừa ấm.', 'No, just warm it.') },
          { id: 'b6lm-r5', front: q('Bào tử của nấm rơm rơi ra từ phần nào?', 'Which part of a straw mushroom do spores fall from?'), back: q('Các phiến nấm dưới mũ.', 'The gills under the cap.') },
          { id: 'b6lm-r6', front: q('Gặp đồ ăn mốc, con làm gì?', 'What do you do with mouldy food?'), back: q('Không ngửi, không nếm. Gọi người lớn bọc kín bỏ đi, rồi rửa tay.', 'Do not sniff or taste it. Call an adult to wrap it up and bin it, then wash your hands.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
