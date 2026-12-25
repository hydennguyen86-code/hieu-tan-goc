/* b6-lab-cells — Thực hành: Quan sát tế bào, cơ thể đơn bào và đa bào (v2)
 * Nguồn tham khảo (truy cập 2026-12-25):
 * - Chương trình GDPT 2018 môn KHTN 6; SGK KHTN 6 (Kết nối tri thức), hai bài thực hành quan sát tế bào và quan sát cơ thể đơn bào, đa bào:
 *   lột biểu bì vảy hành, đậy lamen từ một cạnh, thấm nước thừa; trứng cá trong đĩa petri, thêm nước và khoắng nhẹ; khuấy cốc nước ao trước khi hút.
 * All drawings and questions are self-made. Facts checked on 2026-12-25:
 * - Onion epidermis is a single layer of cells with a cell wall and no chloroplasts (https://en.wikipedia.org/wiki/Onion_epidermal_cell).
 * - Peel one thin layer, lower one edge of the coverslip first (https://www.wjec.co.uk/media/qyrbrvbt/tg-03-preparation-and-scientific-drawing-of-a-slide-of-living-cells.pdf);
 *   an over-filled slide lets the coverslip float and drift, water can reach the objective (https://kv5r.com/microscopy/wet-mounts-and-pond-critters/).
 * - Start with a low-power objective (https://courses.lumenlearning.com/suny-biolabs1/chapter/microscope/); methylene blue makes the nucleus dark blue
 *   (https://assets.cambridge.org/97811084/36816/excerpt/9781108436816_excerpt.pdf); air bubbles look like dark rings (https://assets.cambridge.org/97811087/97771/excerpt/9781108797771_excerpt.pdf).
 * - Paramecium 0.06–0.3 mm, one cell (https://en.wikipedia.org/wiki/Paramecium); Euglena: one cell with chloroplasts and a flagellum (https://en.wikipedia.org/wiki/Euglena);
 *   egg cell (https://en.wikipedia.org/wiki/Egg_cell); yeast is single-celled (https://en.wikipedia.org/wiki/Yeast). The 1 mm fish egg is an example ("giả sử").
 * - Wash hands with soap after touching fish or their water, wear gloves over cuts (https://www.cdc.gov/healthy-pets/about/fish.html);
 *   children near water need an adult watching (https://www.who.int/news-room/fact-sheets/detail/drowning).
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
  /* A leaf from (x, y), a = angle in degrees (0 = right, 90 = up). */
  function leaf(x, y, len, w, a, fill, stroke) {
    var c = Math.cos(a * Math.PI / 180), s = -Math.sin(a * Math.PI / 180);
    function p(u, v) { return r1(x + u * c - v * s) + ' ' + r1(y + u * s + v * c); }
    return blob('M ' + p(0, 0) + ' Q ' + p(len * 0.45, -w) + ' ' + p(len, 0) + ' Q ' + p(len * 0.45, w) + ' ' + p(0, 0) + ' Z', fill || '#4ade80', stroke || GREEN, 1.5);
  }
  function eye(x, y) { return blob('M ' + (x - 18) + ' ' + y + ' Q ' + x + ' ' + (y - 18) + ' ' + (x + 18) + ' ' + y + ' Q ' + x + ' ' + (y + 14) + ' ' + (x - 18) + ' ' + y + ' Z', '#ffffff', INK) + dot(x, y - 1, 6, BLUE); }
  /* What is seen in the eyepiece: long cells in rows, each with a nucleus. blur = out of focus. */
  function cells(cx, cy, r, h, w, o) {
    o = o || {};
    var col = o.line || '#7c3aed', body = '', dots = '', n = Math.floor((r - 4) / h);
    function half(i) { return Math.sqrt(Math.max(0, (r - 3) * (r - 3) - i * i * h * h)); }
    for (var i = -n; i <= n; i++) body += curve('M ' + r1(cx - half(i)) + ' ' + r1(cy + i * h) + ' L ' + r1(cx + half(i)) + ' ' + r1(cy + i * h), col, o.blur ? 9 : 2.5);
    for (i = -n; i < n; i++) {
      var lim = Math.min(half(i), half(i + 1));
      for (var j = -9; j <= 9; j++) {
        var x = (j + (i % 2 ? 0.5 : 0)) * w;
        if (Math.abs(x) < lim) body += curve('M ' + r1(cx + x) + ' ' + r1(cy + i * h) + ' L ' + r1(cx + x) + ' ' + r1(cy + i * h + h), col, o.blur ? 9 : 2.5);
        if (o.dots !== false && Math.abs(x + w / 2) + 6 < lim) dots += dot(cx + x + w / 2 + (j % 2 ? 5 : -4), cy + (i + 0.5) * h, o.blur ? 9 : h / 6, col);
      }
    }
    return dot(cx, cy, r, o.bg || '#faf5ff') + (o.blur ? '<g opacity="0.28">' + body + dots + '</g>' : body + dots) + dot(cx, cy, r, 'none', LINE, 4);
  }
  /* The thin peel of an onion scale held by tweezers, and the scale. */
  function scale(x, y) { return blob('M ' + (x - 80) + ' ' + (y + 40) + ' Q ' + x + ' ' + (y - 62) + ' ' + (x + 80) + ' ' + (y + 40) + ' Q ' + x + ' ' + (y - 12) + ' ' + (x - 80) + ' ' + (y + 40) + ' Z', '#f3e8ff', '#7c3aed'); }
  function onion(x, y, k) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + curve('M -4 -40 Q -8 -58 -16 -64 M 0 -40 Q 2 -58 0 -68 M 4 -40 Q 10 -56 18 -60', GREEN, 5) +
      blob('M 0 -44 C 14 -30 46 -22 46 10 C 46 34 20 40 0 40 C -20 40 -46 34 -46 10 C -46 -22 -14 -30 0 -44 Z', '#e9d5ff', '#7c3aed', 3) +
      curve('M 0 -40 C 10 -20 28 -12 26 12 C 24 28 10 34 0 36 M 0 -40 C -10 -20 -28 -12 -26 12 C -24 28 -10 34 0 36 M 0 -36 L 0 36', '#a78bfa', 2.5) + curve('M -10 42 L -14 50 M 0 42 L 0 52 M 10 42 L 14 50', '#92400e', 2.5) + '</g>';
  }
  function tweezers(x, y) { return curve('M ' + x + ' ' + y + ' L ' + (x + 86) + ' ' + (y - 42) + ' M ' + x + ' ' + (y + 5) + ' L ' + (x + 88) + ' ' + (y - 22), '#64748b', 5); }
  /* A glass slide seen from the side, with its drop of water. */
  function glass(x, y, w) { return box(x, y, w, 14, '#dbeafe', '#64748b', 2); }
  function drop(x, y, rx, ry) { return blob('M ' + (x - rx) + ' ' + y + ' Q ' + (x - rx * 0.8) + ' ' + (y - ry * 1.4) + ' ' + x + ' ' + (y - ry * 1.4) + ' Q ' + (x + rx * 0.8) + ' ' + (y - ry * 1.4) + ' ' + (x + rx) + ' ' + y + ' Z', '#7dd3fc', '#0284c7', 2); }
  function bubble(x, y, r) { return dot(x, y, r, '#ffffff', '#020617', r / 3.2) + curve('M ' + r1(x - r * 0.45) + ' ' + r1(y - r * 0.1) + ' Q ' + r1(x - r * 0.35) + ' ' + r1(y - r * 0.45) + ' ' + r1(x) + ' ' + r1(y - r * 0.48), '#cbd5e1', 3); }
  function egg(x, y, r) { return dot(x, y, r, '#fdba74', '#c2410c', 2.5) + dot(x + r * 0.2, y + r * 0.2, r * 0.42, '#fb923c') + (r > 30 ? oval(x - r * 0.4, y - r * 0.45, r * 0.18, r * 0.1, '#ffedd5') : ''); }
  /* Pond creatures around (0, 0), about 40 wide and 80 high at k = 1. */
  function creature(x, y, k, body) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + body + '</g>'; }
  function euglena(x, y, k) {
    var g = [[-7, -12], [6, -8], [-8, 2], [7, 6], [-3, 15], [5, 20], [-4, -2]];
    return creature(x, y, k, curve('M 0 -34 C 10 -44 -10 -52 4 -66', GREEN, 2.5) + blob('M 0 -34 C 14 -28 18 -6 14 12 Q 10 30 0 42 Q -10 30 -14 12 C -18 -6 -14 -28 0 -34 Z', '#dcfce7', GREEN, 2.5) +
      g.map(function (p) { return oval(p[0], p[1], 4.5, 3, '#16a34a'); }).join('') + dot(3, -25, 3, '#dc2626') + dot(1, 7, 4.5, '#64748b'));
  }
  function paramecium(x, y, k) {
    var c = '';
    for (var a = 0; a < 24; a++) { var t = a * Math.PI / 12, u = Math.cos(t), v = Math.sin(t); c += 'M ' + r1(17 * u) + ' ' + r1(39 * v) + ' L ' + r1(22 * u) + ' ' + r1(45 * v) + ' '; }
    return creature(x, y, k, curve(c.trim(), '#475569', 1.5) + oval(0, 0, 17, 39, '#f1f5f9', '#475569', 2.5) + curve('M 14 -16 Q 0 -8 2 6', '#64748b', 3) + oval(-4, 14, 6, 9, '#94a3b8') + dot(-2, -26, 4, '#ffffff', '#64748b', 1.5) + dot(4, 29, 4, '#ffffff', '#64748b', 1.5));
  }
  function amoeba(x, y, k) { return creature(x, y, k, blob('M -14 -30 Q -4 -40 0 -22 Q 8 -10 26 -22 Q 38 -22 26 -6 Q 14 6 30 20 Q 34 36 14 26 Q 0 20 -8 36 Q -22 42 -18 22 Q -18 10 -32 8 Q -42 -4 -24 -8 Q -12 -12 -14 -30 Z', '#f1f5f9', '#475569', 2.5) + dot(2, 2, 7, '#94a3b8') + dot(-10, 10, 4, '#ffffff', '#64748b', 1.5)); }
  function view(x, y, fill) { return dot(x, y, 66, fill, LINE, 4); }
  function thickPiece(x, y) { return blob('M ' + (x - 62) + ' ' + y + ' L ' + (x - 54) + ' ' + (y - 52) + ' Q ' + x + ' ' + (y - 74) + ' ' + (x + 54) + ' ' + (y - 52) + ' L ' + (x + 62) + ' ' + y + ' Z', '#d8b4fe', '#7c3aed', 3) + [16, 30, 44].map(function (d) { return curve('M ' + (x - 58) + ' ' + (y - d) + ' Q ' + x + ' ' + (y - d - 14) + ' ' + (x + 58) + ' ' + (y - d), '#7c3aed', 2); }).join(''); }
  /* Light from the lamp stops inside a thick piece; the picture in the eyepiece is black. */
  function picHook() {
    return svgWrap(258, thickPiece(104, 112) + glass(24, 114, 160) + blob('M 62 180 L 146 180 L 134 130 L 74 130 Z', '#fde047') + box(76, 178, 56, 18, '#facc15', '#92400e', 6) + arrow(200, 96, 226, 96, BLUE) + view(306, 88, '#020617') + T(108, 220, 'Miếng hành dày', 'Thick piece') + T(306, 186, 'An nhìn thấy', 'What An sees'));
  }
  function picPeel() {
    return svgWrap(196, onion(66, 104, 1.05) + arrow(122, 104, 156, 104, BLUE) + scale(248, 124) + curve('M 176 158 Q 226 74 286 84', '#7c3aed', 1.5) + blob('M 204 128 Q 244 96 292 112 L 330 74 Q 292 62 250 88 Z', '#faf5ff', '#a78bfa', 2) + tweezers(318, 84));
  }
  function picMount() {
    return svgWrap(182, glass(60, 134, 260) + drop(190, 134, 86, 24) + curve('M 128 128 Q 190 122 252 128', '#7c3aed', 4) + curve('M 336 28 L 290 74', '#475569', 9) + curve('M 290 74 L 276 88', '#94a3b8', 4) + dot(268, 97, 5, '#38bdf8'));
  }
  function picStain() { return svgWrap(212, cells(90, 82, 66, 36, 56, { line: '#a8a29e', bg: '#fafaf9', dots: false }) + arrow(166, 82, 232, 82, BLUE) + blob('M 199 26 Q 214 48 199 54 Q 184 48 199 26 Z', '#1d4ed8') + cells(310, 82, 66, 36, 56, { line: '#1d4ed8', bg: '#eff6ff' }) + T(90, 178, 'Chưa nhuộm', 'Not stained') + T(310, 178, 'Đã nhuộm', 'Stained')); }
  function picCover() {
    return svgWrap(182, glass(50, 134, 280) + drop(170, 134, 84, 26) + curve('M 116 128 L 222 128', '#7c3aed', 4) + curve('M 92 130 L 276 50', '#0369a1', 6) + arrow(300, 66, 306, 112, BLUE) + bubble(276, 104, 8) + arrow(236, 116, 262, 106, MUTED));
  }
  function wetSlide(x, y, w, wet) {   // coverslip on the drop, seen from the side
    return glass(x, y, w) + (wet ? blob('M ' + (x + 22) + ' ' + y + ' Q ' + (x + 30) + ' ' + (y - 17) + ' ' + (x + 58) + ' ' + (y - 15) + ' L ' + (x + w - 58) + ' ' + (y - 15) + ' Q ' + (x + w - 30) + ' ' + (y - 17) + ' ' + (x + w - 22) + ' ' + y + ' Z', '#7dd3fc', '#0284c7', 2) : box(x + 58, y - 10, w - 116, 10, '#bae6fd', '#0284c7', 1)) +
      curve('M ' + (x + 72) + ' ' + (y - 4) + ' L ' + (x + w - 72) + ' ' + (y - 4), '#7c3aed', 4) + curve('M ' + (x + 56) + ' ' + (y - (wet ? 18 : 13)) + ' L ' + (x + w - 56) + ' ' + (y - (wet ? 18 : 13)), '#0369a1', 5);
  }
  function picBlot() { return svgWrap(176, wetSlide(40, 130, 270, true) + blob('M 286 124 L 352 34 L 380 54 L 306 128 Z', '#ffffff', '#64748b', 2.5) + blob('M 286 124 L 312 88 L 336 90 L 306 128 Z', '#7dd3fc') + arrow(330, 104, 358, 66, BLUE)); }
  /* The sample on the slide, and how much of it each objective shows. */
  function picWide() { return svgWrap(228, cells(104, 88, 74, 16, 26) + cells(296, 88, 74, 64, 104) + T(104, 194, 'Kính 10x', '10x lens') + T(296, 194, 'Kính 40x', '40x lens')); }
  function picRings() { return svgWrap(206, cells(200, 102, 92, 32, 54) + bubble(168, 74, 25) + bubble(238, 112, 31) + bubble(178, 146, 17)); }
  function picEgg() { return svgWrap(186, oval(130, 112, 108, 54, '#e0f2fe', '#0284c7', 3) + egg(92, 108, 17) + egg(146, 90, 17) + egg(186, 124, 17) + egg(130, 136, 17) + eye(322, 62) + curve('M 300 72 L 214 104', MUTED, 2.5) + T(322, 134, 'Thấy được', 'Visible')); }
  function picOne() { return svgWrap(176, view(104, 88, '#f0f9ff') + paramecium(104, 88, 1.1) + arrow(182, 88, 232, 88, BLUE) + T(312, 84, '1 tế bào', '1 cell')); }
  function sprout(x, y, k) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + curve('M 0 60 Q -4 10 2 -46', GREEN, 6) + [[0, 34, 46, 20, 28], [-1, 20, 46, 20, 152], [-1, -4, 42, 18, 34], [-1, -14, 42, 18, 148], [2, -44, 34, 16, 80]].map(function (l) { return leaf(l[0], l[1], l[2], l[3], l[4]); }).join('') + '</g>'; }
  function picMany() { return svgWrap(196, sprout(84, 100, 1.2) + curve('M 118 70 L 170 60 M 118 84 L 172 116', MUTED, 2.5) + cells(236, 90, 66, 24, 32, { line: GREEN, bg: '#dcfce7' }) + T(346, 78, 'Rất', 'Very') + T(346, 136, 'nhiều', 'many')); }
  function torso(x, y) { return dot(x, y, 26, '#fde2c4', '#92400e', 2.5) + blob('M ' + (x - 12) + ' ' + (y + 24) + ' L ' + (x + 12) + ' ' + (y + 24) + ' Q ' + (x + 62) + ' ' + (y + 34) + ' ' + (x + 58) + ' ' + (y + 74) + ' L ' + (x + 50) + ' ' + (y + 176) + ' L ' + (x - 50) + ' ' + (y + 176) + ' L ' + (x - 58) + ' ' + (y + 74) + ' Q ' + (x - 62) + ' ' + (y + 34) + ' ' + (x - 12) + ' ' + (y + 24) + ' Z', '#fde2c4', '#92400e', 2.5); }
  function picSystem() {
    return svgWrap(236, torso(112, 38) + curve('M 112 48 L 112 104', '#ea580c', 7) + blob('M 106 102 Q 100 128 118 138 Q 142 136 138 108 Q 128 96 116 104 Z', '#fb923c', '#c2410c') + curve('M 116 138 Q 84 142 84 156 Q 110 168 136 156 Q 142 172 110 176 Q 86 178 90 190 L 118 196', '#ea580c', 8) +
      curve('M 124 60 L 218 50 M 142 118 L 218 122 M 140 168 L 218 190', MUTED, 2.5) + T(296, 56, 'Thực quản', 'Food pipe') + T(296, 122, 'Dạ dày', 'Stomach') + T(296, 188, 'Ruột', 'Intestines'));
  }
  function picGreen() {
    var g = [[-54, -30], [-22, -38], [16, -36], [52, -26], [-60, 6], [58, 10], [-42, 34], [-6, 40], [32, 36]];
    return svgWrap(196, dot(332, 40, 20, '#facc15') + arrow(306, 56, 272, 74, '#ca8a04') + box(74, 38, 184, 124, '#bbf7d0', GREEN, 14) + box(82, 46, 168, 108, '#f0fdf4', '#86efac', 10) + g.map(function (p) { return oval(166 + p[0], 100 + p[1], 13, 8, '#16a34a', GREEN); }).join('') + dot(166, 100, 14, '#94a3b8') + curve('M 226 134 L 262 138', MUTED, 2.5) + T(328, 140, 'Lục lạp', 'Chloroplast'));
  }
  function picTwoCells() {
    return svgWrap(232, box(36, 26, 142, 122, '#ddd6fe', '#6d28d9', 6) + box(50, 40, 114, 94, '#faf5ff', '#a78bfa', 10) + dot(132, 108, 13, '#6d28d9') + dot(300, 88, 62, '#ffedd5', '#c2410c', 3) + dot(318, 96, 24, '#fb923c') + dot(272, 66, 11, '#7c2d12') + T(106, 188, 'Vảy hành', 'Onion scale') + T(300, 188, 'Trứng cá', 'Fish egg'));
  }
  /* The slide from above. The small ring is what the 40x lens shows, the sample lies beside it. */
  function picMissed() { return svgWrap(222, box(30, 40, 180, 82, '#dbeafe', '#64748b', 6) + box(64, 46, 100, 70, '#eff6ff', '#64748b', 2) + blob('M 74 56 L 112 52 L 116 88 L 78 92 Z', '#c4b5fd', '#7c3aed', 2) + dot(144, 98, 9, '#fef9c3', INK, 3) + curve('M 154 94 L 238 72', MUTED, 2.5) + view(306, 82, '#fefce8') + T(110, 180, 'Tiêu bản', 'The slide') + T(306, 180, 'Kính 40x', '40x view')); }
  function picFlood() { return svgWrap(250, blob('M 160 14 L 240 14 L 240 82 L 218 110 L 182 110 L 160 82 Z', '#94a3b8', '#475569', 3) + box(168, 30, 64, 36, '#ffffff', INK, 4) + T(200, 56, '40x') + blob('M 58 150 Q 70 122 120 124 L 290 124 Q 330 124 342 150 L 356 164 L 344 166 L 330 152 Z', '#7dd3fc', '#0284c7', 2) + glass(50, 150, 300) + curve('M 136 146 L 266 146', '#7c3aed', 4) + '<g transform="rotate(-3 214 120)">' + curve('M 130 121 L 300 121', '#0369a1', 5) + '</g>' + box(20, 166, 360, 20, '#64748b', '', 4) + dot(364, 160, 5, '#38bdf8') + T(200, 214, 'Bàn kính', 'Stage')); }
  function dish(x, y, r, list) { return oval(x, y, r, r * 0.72, '#e0f2fe', '#0284c7', 3) + list.map(function (p) { return egg(x + p[0], y + p[1], 13); }).join(''); }
  function picClump() { return svgWrap(236, dish(200, 94, 116, [[-26, -12], [-4, -18], [18, -14], [-34, 8], [-13, 4], [9, 3], [30, 6], [-22, 24], [0, 22], [21, 24]]) + curve('M 378 20 L 306 64', '#475569', 5) + T(200, 200, 'Đĩa petri', 'Petri dish')); }
  function picPond() { return svgWrap(204, [66, 200, 334].map(function (x) { return dot(x, 76, 60, '#f0f9ff', LINE, 3); }).join('') + paramecium(66, 76, 1.05) + euglena(200, 84, 0.95) + amoeba(334, 76, 1.05) + T(66, 176, 'A') + T(200, 176, 'B') + T(334, 176, 'C')); }
  function rice(x, y) { return curve('M ' + x + ' ' + (y + 40) + ' Q ' + (x - 4) + ' ' + y + ' ' + (x + 6) + ' ' + (y - 36) + ' Q ' + (x + 16) + ' ' + (y - 48) + ' ' + (x + 26) + ' ' + (y - 30), GREEN, 3.5) + leaf(x - 1, y + 28, 44, 9, 124) + leaf(x - 1, y + 22, 46, 9, 52) + [[10, -42], [17, -43], [23, -38], [27, -31], [28, -23]].map(function (p) { return oval(x + p[0], y + p[1], 4.5, 6, '#facc15', '#a16207', 1.5); }).join(''); }
  function child(x, y) { return dot(x, y - 26, 13, '#fde2c4', '#92400e', 2) + blob('M ' + (x - 13) + ' ' + (y - 29) + ' Q ' + x + ' ' + (y - 50) + ' ' + (x + 13) + ' ' + (y - 29) + ' Z', '#1e293b') + curve('M ' + (x - 12) + ' ' + (y - 4) + ' L ' + (x - 24) + ' ' + (y + 14) + ' M ' + (x + 12) + ' ' + (y - 4) + ' L ' + (x + 24) + ' ' + (y + 14), '#fbcfa0', 6) + box(x - 13, y - 13, 26, 30, '#60a5fa', BLUE, 6) + curve('M ' + (x - 6) + ' ' + (y + 19) + ' L ' + (x - 6) + ' ' + (y + 38) + ' M ' + (x + 6) + ' ' + (y + 19) + ' L ' + (x + 6) + ' ' + (y + 38), '#1e3a8a', 7); }
  /* Each organism with a drop of it under the microscope: many cells side by side, or separate single cells. */
  function picFour() {
    var P = [[8, 6], [204, 6], [8, 160], [204, 160]], rod = function (x, y, a) { return '<g transform="rotate(' + a + ' ' + x + ' ' + y + ')">' + box(x - 13, y - 5, 26, 10, '#67e8f9', '#0e7490', 5) + '</g>'; }, y2 = function (x, y) { return oval(x, y, 11, 9, '#fef08a', '#a16207') + dot(x + 11, y - 8, 5, '#fef08a', '#a16207'); };
    var small = [box(26, 180, 50, 54, '#ecfeff', '#0e7490', 8) + curve('M 30 198 L 72 198', '#0e7490', 2), box(222, 186, 50, 46, '#fef3c7', '#a16207', 8) + dot(238, 204, 4, '#ca8a04') + dot(252, 214, 4, '#ca8a04') + dot(258, 200, 4, '#ca8a04')];
    return svgWrap(314, P.map(function (p) { return box(p[0], p[1], 188, 146, '#ffffff', '#94a3b8', 10); }).join('') + rice(50, 54) + cells(142, 52, 38, 18, 24, { line: GREEN, bg: '#dcfce7' }) + child(246, 56) + cells(338, 52, 38, 18, 20, { line: '#be185d', bg: '#fdf2f8' }) +
      small[0] + dot(142, 206, 38, '#ecfeff', LINE, 4) + rod(130, 190, 20) + rod(156, 204, -50) + rod(132, 220, -10) + small[1] + dot(338, 206, 38, '#fffbeb', LINE, 4) + y2(326, 192) + y2(350, 208) + y2(326, 222) + T(102, 116, 'Cây lúa', 'Rice') + T(298, 116, 'Người', 'Human') + T(102, 270, 'Trực khuẩn', 'Bacteria') + T(298, 270, 'Nấm men', 'Yeast'));
  }
  /* 150 px = 1 mm: the egg is 1 mm wide, the paramecium 0.2 mm long. */
  function picSizes() { return svgWrap(286, '<g class="egg">' + egg(110, 92, 75) + '</g>' + '<g class="shoe" transform="translate(300 92) rotate(70) scale(0.385)">' + paramecium(0, 0, 1) + '</g>' + curve('M 35 184 L 185 184 M 35 176 L 35 192 M 185 176 L 185 192', INK, 3) + T(110, 216, '1 mm') + T(300, 190, '0,2 mm', '0.2 mm') + T(110, 248, 'Trứng cá', 'Fish egg') + T(300, 248, 'Trùng giày', 'Paramecium')); }
  function picGlass() {
    var bits = [[-46, 0, 20], [-14, 6, 80], [16, -2, 40], [48, 4, 110]];
    return svgWrap(210, blob('M 104 40 L 122 184 L 278 184 L 296 40 Z', '#ecfeff', '#475569', 4) + blob('M 109 72 L 122 180 L 278 180 L 291 72 Z', '#cffafe') + blob('M 118 152 Q 160 140 200 150 Q 246 140 282 152 L 278 180 L 122 180 Z', '#a3a380') +
      bits.map(function (b) { return '<g transform="translate(' + (200 + b[0]) + ' ' + (142 + b[1]) + ') rotate(' + b[2] + ') scale(0.34)">' + (b[2] === 40 ? euglena(0, 0, 1) : paramecium(0, 0, 1)) + '</g>'; }).join('') + curve('M 348 26 L 340 128', '#0ea5e9', 9) + box(337, 12, 24, 30, '#f97316', '#9a3412', 8));
  }
  function picHeart() {
    return svgWrap(252, torso(112, 42) + curve('M 116 116 Q 116 90 106 72 M 122 116 Q 134 86 150 100 Q 160 130 156 190 M 108 120 Q 82 104 70 116 L 70 190 M 114 134 L 112 212', '#dc2626', 5) + curve('M 104 118 Q 100 90 98 72 M 104 132 Q 88 160 90 212', BLUE, 5) + blob('M 112 146 C 84 126 88 104 104 106 Q 112 108 114 114 Q 120 104 130 108 C 146 114 136 134 112 146 Z', '#ef4444', '#991b1b', 3) +
      curve('M 138 122 L 190 104', MUTED, 2.5) + dot(254, 92, 62, '#fef2f2', LINE, 4) + [-34, -12, 10, 32].map(function (d, i) { return curve('M ' + (i === 0 || i === 3 ? 212 : 198) + ' ' + (92 + d) + ' L ' + (i === 0 || i === 3 ? 296 : 310) + ' ' + (92 + d), '#fca5a5', 17) + dot(228 + i * 14, 92 + d, 5, '#991b1b') + dot(276 - i * 8, 92 + d, 5, '#991b1b'); }).join('') + T(288, 190, 'Tế bào cơ tim', 'Heart muscle cells'));
  }
  function picDarkRings() { return svgWrap(206, dot(200, 102, 92, '#3b3346') + '<g opacity="0.5">' + curve('M 118 74 L 282 74 M 112 118 L 288 118 M 150 74 L 150 118 M 222 74 L 222 118 M 180 118 L 180 176 M 254 118 L 254 160', '#1c1624', 9) + '</g>' + bubble(166, 76, 24) + bubble(236, 124, 29) + dot(200, 102, 92, 'none', LINE, 4)); }
  function picMap() {
    return svgWrap(250, box(8, 8, 384, 112, '#ffffff', BLUE, 10) + box(8, 130, 384, 112, '#ffffff', GREEN, 10) + dot(62, 64, 42, '#f0f9ff', LINE, 3) + paramecium(62, 64, 0.75) + T(240, 60, 'Đơn bào: 1 tế bào', 'Single-celled: 1 cell') + cells(62, 186, 42, 18, 24, { line: GREEN, bg: '#dcfce7' }) + T(246, 180, 'Đa bào: rất nhiều', 'Many-celled: very many'));
  }

  KL.registerLesson({
    id: 'b6-lab-cells',
    version: 2,
    minutes: 25,
    summary: q('Làm sao để nhìn rõ tế bào vảy hành? Sinh vật nào có cả cơ thể chỉ là một tế bào?',
      'How do you get a clear view of onion cells? Which living things have a body of just one cell?'),
    terms: [
      { vi: 'lam kính', en: 'glass slide', note: q('tấm kính dài để đặt mẫu', 'the long piece of glass that carries the sample') },
      { vi: 'lamen', en: 'coverslip', note: q('tấm kính rất mỏng đậy lên mẫu', 'the very thin glass laid over the sample') },
      { vi: 'biểu bì', en: 'epidermis', note: q('lớp màng mỏng phủ ngoài', 'the thin outer skin') },
      { vi: 'cơ thể đơn bào', en: 'single-celled organism' },
      { vi: 'cơ thể đa bào', en: 'many-celled organism' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Lời giải', verified: '2026-12-17', title: { vi: 'Quan sát và phân biệt tế bào', en: 'Observing cells' }, url: 'https://www.youtube.com/watch?v=IYN36OJlYW4' },
      { kind: 'video', lang: 'vi', source: 'PHC', verified: '2026-12-17', title: { vi: 'Tế bào vảy hành dưới kính hiển vi', en: 'Onion cells under a microscope' }, url: 'https://www.youtube.com/watch?v=DWvzw_P8aNI' },
      { kind: 'video', lang: 'vi', source: 'BÀI GIẢNG KHOA HỌC TỰ NHIÊN', verified: '2026-12-17', title: { vi: 'Cơ thể đơn bào, đa bào', en: 'Single-celled and multicellular' }, url: 'https://www.youtube.com/watch?v=kIWPeYMFq1g' },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: { vi: 'Cách làm tiêu bản vảy hành soi kính hiển vi (tiếng Anh)', en: 'How to prepare an onion epidermis wet mount slide' },
        url: 'https://www.youtube.com/results?search_query=how+to+prepare+onion+epidermis+wet+mount+slide+microscope'
      },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: { vi: 'Quan sát sinh vật đơn bào nước ao dưới kính hiển vi (tiếng Anh)', en: 'Pond water microorganisms under microscope' },
        url: 'https://www.youtube.com/results?search_query=pond+water+unicellular+organisms+under+microscope'
      }
    ],
    steps: {
      hook: {
        scenario: q('An đặt một miếng hành dày lên lam kính rồi bật đèn. Nhìn vào kính hiển vi, An chỉ thấy một màu đen.', 'An puts a thick piece of onion on a slide and turns on the lamp. Through the microscope An sees only black.'),
        figure: { svg: picHook(), alt: q('Đèn chiếu từ dưới lên một miếng hành dày nhiều lớp. Trong kính chỉ có một màu đen.', 'A lamp shines from below at a thick, many-layered piece of onion. The view is all black.') },
        prompt: q('Theo con, vì sao An không thấy tế bào nào?', 'Why do you think An sees no cells?'),
        options: [
          { text: q('Ánh sáng khó đi qua miếng dày', 'Light can hardly get through it') },
          { text: q('Miếng hành này không có tế bào', 'This piece of onion has no cells') },
          { text: q('Kính hiển vi không soi được cây', 'Microscopes cannot show plants') }
        ],
        answer: 0,
        reveal: q('Miếng hành dày có nhiều lớp tế bào chồng lên nhau nên chặn gần hết ánh sáng. Người ta chỉ soi một lớp thật mỏng.',
          'A thick piece has many layers of cells on top of each other, so it blocks nearly all the light. People look at one very thin layer.')
      },
      explore: {
        intro: q('Con xếp thứ tự các việc rồi cho làm thử, xem tiêu bản ra sao. Sau đó con tìm chỗ làm sai của vài tiêu bản khác.', 'Put the jobs in order, try them out and see how the slide turns out. Then find what went wrong with some other slides.'),
        widget: 'b6-lab-cells/slide-steps',
        tasks: [
          { id: 'b6lc-t1', auto: true, text: q('Di chuyển ít nhất một bước bằng nút Lên hoặc Xuống.', 'Move at least one step using Up or Down.') },
          { id: 'b6lc-t2', auto: true, text: q('Xếp đúng cả 5 bước rồi bấm Làm thử để có tiêu bản nhìn rõ.', 'Put all 5 steps in order, then press Try it to get a clear slide.') },
          { id: 'b6lc-t3', auto: true, text: q('Nhìn hình, đoán đúng ngay lần đầu lí do 3 tiêu bản bị lỗi.', 'From the pictures, get the reason right on the first try for 3 faulty slides.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Tiêu bản vảy hành', 'An onion slide'),
            items: [
              { svg: picPeel(), alt: q('Nhíp gỡ một lớp màng trong khỏi mặt trong của vảy hành.', 'Tweezers lift a clear skin off the inner side of an onion scale.'),
                text: q('Con dùng nhíp lột lớp màng mỏng, trong suốt ở mặt trong vảy hành.', 'With tweezers, peel the thin, clear skin off the inner side of an onion scale.') },
              { svg: picMount(), alt: q('Lớp màng nằm phẳng trong giọt nước trên lam kính.', 'The skin lies flat in a drop of water on the slide.'),
                text: q('Con trải màng ấy thật phẳng trong một giọt nước trên lam kính.', 'Spread this skin out flat in a drop of water on the slide.') },
              { svg: picStain(), alt: q('Trước khi nhuộm, tế bào nhạt màu. Sau khi nhuộm, mỗi tế bào hiện một nhân đậm.', 'Before staining the cells are pale. After staining each one shows a dark nucleus.'),
                text: q('Một giọt thuốc nhuộm làm nhân tế bào đậm màu lên, dễ thấy hơn.', 'A drop of stain darkens the cell nuclei, so they are easier to see.') },
              { svg: picCover(), alt: q('Lamen chạm giọt nước ở một cạnh rồi hạ dần xuống, không khí thoát ra ở phía còn mở.', 'The coverslip touches the drop at one edge and comes down slowly; air escapes at the open side.'),
                text: q('Con chạm một cạnh lamen vào nước rồi hạ dần, để không khí thoát ra phía bên kia.', 'Touch one edge of the coverslip to the water, then lower it slowly so air escapes at the other side.') },
              { svg: picBlot(), alt: q('Góc tờ giấy thấm chạm vào mép lamen và hút nước lên.', 'The corner of a paper towel touches the edge of the coverslip and soaks up water.'),
                text: q('Con chạm giấy thấm vào mép lamen để hút bớt nước thừa.', 'Touch paper to the edge of the coverslip to soak up the extra water.') },
              { svg: picWide(), alt: q('Kính 10x cho thấy nhiều tế bào nhỏ. Kính 40x cho thấy vài tế bào to.', 'The 10x lens shows many small cells. The 40x lens shows a few big ones.'),
                text: q('Vật kính 10x cho con thấy một vùng rộng, còn 40x chỉ thấy vài tế bào nhưng to hơn.', 'The 10x objective shows a wide area; the 40x shows only a few cells, but bigger.') }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Dùng dao và lấy nước ao là việc của người lớn, con không tự ra bờ ao. Tay có vết xước thì con đeo găng. Chạm vào trứng cá hay nước ao xong, con rửa tay bằng xà phòng.',
              'Using a knife and fetching pond water are jobs for adults; never go to the pond alone. Wear gloves if your hands have cuts. After touching fish eggs or pond water, wash your hands with soap.')
          },
          {
            type: 'check',
            question: {
              id: 'b6lc-c1',
              type: 'mcq',
              kind: 'explain',
              figure: { svg: picRings(), alt: q('Ảnh vảy hành trong kính: các tế bào xếp thành hàng, mỗi tế bào có một chấm đậm. Đè lên trên là ba vòng tròn to nhỏ khác nhau, viền đen dày, bên trong trống.', 'An onion slide in the microscope: cells in rows, each with a dark dot. On top lie three circles of different sizes with thick black rims, empty inside.') },
              prompt: q('Ba vòng tròn viền đen đậm trong hình là thứ gì?', 'What are the three circles with thick black rims?'),
              options: [
                { text: q('Bọt khí', 'Air bubbles'), correct: true, feedback: q('Đúng rồi. Chúng trống rỗng và nằm đè lên nhiều tế bào.', 'Right. They are empty and lie across many cells.') },
                { text: q('Nhân tế bào', 'Cell nuclei'), feedback: q('Con so vòng tròn với một tế bào: cái nào to hơn?', 'Compare a circle with one cell: which is bigger?') },
                { text: q('Tế bào hành', 'Onion cells'), feedback: q('Tế bào hành xếp sát nhau thành hàng. Ba vòng này có xếp như vậy không?', 'Onion cells sit side by side in rows. Do these circles do that?') },
                { text: q('Trùng giày', 'Paramecia'), feedback: q('Sinh vật thì bên trong phải có gì đó. Trong vòng tròn này có gì?', 'A living thing has something inside. What is inside these circles?') }
              ],
              explain: q('Khi lamen úp thẳng xuống, không khí bị nhốt lại bên dưới. Con làm lại và hạ lamen nghiêng từ một cạnh.', 'When the coverslip drops flat, air is trapped under it. Do it again and lower the coverslip at a slant.')
            }
          },
          {
            type: 'chain',
            title: q('Một tế bào hay nhiều tế bào?', 'One cell or many?'),
            items: [
              { svg: picEgg(), alt: q('Bốn trứng cá trong đĩa, một con mắt nhìn vào.', 'Four fish eggs in a dish, with an eye looking at them.'),
                text: q('Có tế bào to đến mức mắt con thấy được, ví dụ tế bào trứng cá.', 'Some cells are so big that you can see them, for example a fish egg cell.') },
              { svg: picOne(), alt: q('Một con trùng giày trong kính hiển vi.', 'A paramecium in the microscope.'),
                text: q('Trùng giày sống trong nước ao, cả cơ thể chỉ là một tế bào: đó là cơ thể đơn bào.', 'A paramecium lives in pond water and its whole body is one cell: it is single-celled.') },
              { svg: picMany(), alt: q('Một cây con và hình phóng to của lá: rất nhiều tế bào xếp cạnh nhau.', 'A young plant and an enlarged bit of leaf: very many cells side by side.'),
                text: q('Cây rau gồm rất nhiều tế bào cùng làm nên cơ thể: đó là cơ thể đa bào.', 'A vegetable plant has very many cells that make up its body: it is many-celled.') },
              { svg: picGreen(), alt: q('Một tế bào lá có nhiều hạt màu xanh, ánh nắng chiếu vào.', 'A leaf cell with many green grains, with sunlight falling on it.'),
                text: q('Hạt lục lạp màu xanh dùng ánh sáng để làm ra thức ăn cho tế bào.', 'Green grains called chloroplasts use light to make food for the cell.') },
              { svg: picSystem(), alt: q('Hình cơ thể người có thực quản, dạ dày và ruột nối nhau.', 'A human body with the food pipe, stomach and intestines joined together.'),
                text: q('Nhiều cơ quan cùng làm một việc tạo thành hệ cơ quan, ví dụ hệ tiêu hoá.', 'Organs that do one job together form an organ system, for example the digestive system.') }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'b6lc-c2',
              type: 'mcq',
              kind: 'explain',
              figure: { svg: picTwoCells(), alt: q('Tế bào vảy hành hình hộp, có hai lớp viền: lớp ngoài dày, lớp trong mỏng. Tế bào trứng cá tròn, chỉ có một lớp viền mỏng.', 'The onion cell is box-shaped with two outlines, a thick outer one and a thin inner one. The fish egg cell is round with just one thin outline.') },
              prompt: q('Con so hai tế bào trong hình. Tế bào vảy hành có phần nào mà tế bào trứng cá không có?', 'Compare the two cells. Which part does the onion cell have that the fish egg cell does not?'),
              options: [
                { text: q('Thành tế bào', 'A cell wall'), correct: true, feedback: q('Đúng rồi. Đó là lớp viền dày ở ngoài cùng.', 'Right. It is the thick outermost layer.') },
                { text: q('Màng tế bào', 'A cell membrane'), feedback: q('Con đếm số lớp viền của từng tế bào.', 'Count the outlines of each cell.') },
                { text: q('Tế bào chất', 'Cytoplasm'), feedback: q('Phần bên trong của trứng cá có bị bỏ trống không?', 'Is the inside of the fish egg cell empty?') },
                { text: q('Lục lạp', 'Chloroplasts'), feedback: q('Trong tế bào vảy hành ở hình có hạt màu xanh nào không?', 'Are there any green grains in this onion cell?') }
              ],
              explain: q('Lớp dày này giữ cho tế bào thực vật có hình hộp. Tế bào động vật không có nên thường tròn hoặc mềm.', 'This thick layer keeps a plant cell box-shaped. Animal cells lack it, so they are often round or soft.')
            }
          }
        ]
      },
      summary: {
        figure: { svg: picMap(), alt: q('Một con trùng giày và một mảnh lá có rất nhiều tế bào.', 'A paramecium and a bit of leaf with very many cells.') },
        keyPoints: [
          { svg: picPeel(), alt: q('Lột lớp màng mỏng của vảy hành.', 'Peeling the thin skin of an onion scale.'), text: q('Màng hành càng mỏng, ánh sáng càng dễ đi qua.', 'The thinner the onion skin, the more light gets through.') },
          { svg: picStain(), alt: q('Tế bào chưa nhuộm và tế bào đã nhuộm.', 'Cells before and after staining.'), text: q('Thuốc nhuộm giúp con thấy rõ nhân tế bào.', 'Stain helps you see the cell nuclei.') },
          { svg: picOne(), alt: q('Một con trùng giày.', 'A paramecium.'), text: q('Đơn bào: cả cơ thể là một tế bào.', 'Single-celled: the whole body is one cell.') },
          { svg: picMany(), alt: q('Cây con và các tế bào lá.', 'A young plant and its leaf cells.'), text: q('Đa bào: cơ thể gồm rất nhiều tế bào.', 'Many-celled: the body has very many cells.') }
        ],
        links: [
          { lesson: 'p6-magnifier-microscope', note: q('Ôn lại cách dùng kính lúp và chỉnh nét kính hiển vi.', 'Review how to use a magnifier and focus a microscope.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b6lc-p1',
            type: 'mcq',
            kind: 'find-error',
            figure: { svg: picMissed(), alt: q('Trên lam kính, mảnh hành nằm ở góc trái. Vòng tròn nhỏ là chỗ kính 40x nhìn tới, nằm ngoài mảnh hành. Trong kính trống trơn.', 'On the slide the onion skin lies to the left. The small ring marks the spot the 40x lens looks at, away from the skin. The view is empty.') },
            prompt: q('Minh đặt tiêu bản lên, quay ngay vật kính 40x vào rồi nhìn. Trong kính trống trơn như hình. Minh sai ở đâu?', 'Minh puts the slide on, turns straight to the 40x objective and looks. The view is empty. What was the mistake?'),
            options: [
              { text: q('Bỏ qua vật kính 10x', 'Skipping the 10x objective'), correct: true, feedback: q('Đúng rồi. Vòng nhỏ kia rất dễ trượt ra ngoài mẫu.', 'Right. That small ring easily misses the sample.') },
              { text: q('Quên nhỏ thêm nước', 'Not adding more water'), feedback: q('Thêm nước thì vòng tròn nhỏ có rơi trúng mảnh hành không?', 'Would more water bring the small ring onto the onion skin?') },
              { text: q('Để đèn chưa đủ sáng', 'Leaving the lamp too dim'), feedback: q('Trong kính đang tối, hay đang sáng mà trống?', 'Is the view dark, or bright but empty?') },
              { text: q('Chưa dùng vật kính 100x', 'Not using the 100x objective'), feedback: q('Kính mạnh hơn thì vòng tròn nhỏ sẽ rộng ra hay hẹp lại?', 'With a stronger lens, does the small ring get wider or narrower?') }
            ],
            explain: q('Con tìm mẫu ở vùng nhìn rộng trước, đưa nó vào giữa, rồi mới đổi sang kính mạnh.', 'Find the sample in the wide view first, move it to the middle, then change to the stronger lens.')
          },
          {
            id: 'b6lc-p2',
            type: 'mcq',
            kind: 'what-if',
            figure: { svg: picFlood(), alt: q('Nhìn ngang: nước tràn ra ngoài hai đầu lamen, chảy xuống bàn kính. Lamen nổi trên lớp nước, ngay dưới vật kính 40x.', 'From the side: water runs out past both ends of the coverslip and down to the stage. The coverslip floats on it, just under the 40x objective.') },
            prompt: q('Tiêu bản này chưa thấm nước thừa mà đã đặt lên bàn kính. Chuyện gì dễ xảy ra nhất?', 'This slide went onto the stage without soaking up the extra water. What is most likely to happen?'),
            options: [
              { text: q('Lamen trôi, vật kính bị ướt', 'The coverslip drifts, the lens gets wet'), correct: true, feedback: q('Đúng rồi. Con đã thấy lamen đang nổi trên nước.', 'Right. You saw the coverslip floating on the water.') },
              { text: q('Tế bào hành tan hết vào nước', 'The onion cells dissolve in the water'), feedback: q('Củ hành rửa dưới vòi nước có tan ra không?', 'Does an onion dissolve when you wash it under the tap?') },
              { text: q('Tế bào trông to gấp đôi', 'The cells look twice as big'), feedback: q('Độ phóng to đổi khi con đổi thứ gì trên kính?', 'What do you change on the microscope to change the magnification?') },
              { text: q('Nước chặn hết ánh sáng của đèn', 'The water blocks all the lamplight'), feedback: q('Nước trong thì ánh sáng có đi qua được không?', 'Can light pass through clear water?') }
            ],
            explain: q('Nước còn có thể chảy vào các bộ phận của kính. Thấm khô mép lamen thì mẫu nằm yên.', 'Water can also run into parts of the microscope. With the edge dry, the sample stays still.')
          },
          {
            id: 'b6lc-p3',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picClump(), alt: q('Mười trứng cá dồn thành một cụm, che lẫn nhau, trong đĩa petri. Một que đang chạm vào nước.', 'Ten fish eggs bunched together and hiding each other in a petri dish. A needle touches the water.') },
            prompt: q('Trứng cá trong đĩa đang như hình. Vì sao con cho thêm ít nước rồi khoắng nhẹ?', 'The fish eggs in the dish look like this. Why do you add a little water and stir gently?'),
            options: [
              { text: q('Để các trứng tách rời nhau', 'So that the eggs come apart'), correct: true, feedback: q('Đúng rồi. Khi ấy con nhìn được từng trứng.', 'Right. Then you can look at each egg.') },
              { text: q('Để các trứng phồng to lên', 'So that the eggs swell up'), feedback: q('Muốn nhìn to hơn thì con dùng dụng cụ nào?', 'Which tool do you use to see things bigger?') },
              { text: q('Để vỏ trứng mỏng đi', 'So that the egg skins get thinner'), feedback: q('Khoắng nhẹ có làm mòn vỏ trứng không?', 'Would gentle stirring wear the skins away?') },
              { text: q('Để các trứng chìm xuống', 'So that the eggs sink'), feedback: q('Con nhìn cụm trứng: điều gì làm con khó thấy một quả?', 'Look at the bunch: what makes one egg hard to see?') }
            ],
            explain: q('Con khoắng nhẹ tay thôi, vì lớp màng của trứng dễ rách.', 'Stir only gently, because the membrane of an egg tears easily.')
          },
          {
            id: 'b6lc-p4',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picPond(), alt: q('Ba sinh vật trong nước ao. A có nhiều sợi ngắn quanh thân. B có một sợi dài ở đầu và nhiều hạt màu xanh. C có hình dạng không đều.', 'Three pond organisms. A has many short hairs around its body. B has one long thread at its front end and many green grains. C has an uneven shape.') },
            prompt: q('Đây là ba sinh vật trong giọt nước ao. Sinh vật nào tự làm ra thức ăn nhờ ánh sáng?', 'These are three organisms in a drop of pond water. Which one makes its own food using light?'),
            options: [
              { text: q('Trùng roi xanh', 'Euglena'), correct: true, feedback: q('Đúng rồi. Con đã tìm ra các hạt màu trong hình B.', 'Right. You found the coloured grains in picture B.') },
              { text: q('Trùng giày', 'Paramecium'), feedback: q('Con tìm trong hình A xem có hạt nào giống ở tế bào lá không.', 'Look in picture A for grains like those in a leaf cell.') },
              { text: q('Trùng biến hình', 'Amoeba'), feedback: q('Bên trong hình C có màu gì?', 'What colour is the inside of picture C?') },
              { text: q('Cả ba sinh vật', 'All three organisms'), feedback: q('Con so màu bên trong của ba hình.', 'Compare the colours inside the three pictures.') }
            ],
            explain: q('Các hạt màu xanh ấy là lục lạp. Hai sinh vật kia phải bắt thức ăn từ bên ngoài.', 'Those green grains are chloroplasts. The other two have to take in food from outside.')
          },
          {
            id: 'b6lc-p5',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picFour(), alt: q('Bốn sinh vật, mỗi hình kèm một vòng tròn soi dưới kính. Người, cây lúa: các tế bào xếp sát nhau. Trực khuẩn và nấm men: vài tế bào nằm rời nhau.', 'Four organisms, each with a microscope view. Human, rice: cells packed side by side. Bacteria and yeast: a few cells lying apart.') },
            prompt: q('Vòng tròn bên cạnh mỗi hình là ảnh soi dưới kính. Cặp nào đều là cơ thể đa bào?', 'The circle in each picture is the view in a microscope. Which pair are both many-celled?'),
            options: [
              { text: q('Cây lúa và người', 'Rice and human'), correct: true, feedback: q('Đúng rồi. Con đã nhìn cách các tế bào xếp với nhau.', 'Right. You looked at how the cells fit together.') },
              { text: q('Trực khuẩn và nấm men', 'Bacteria and yeast'), feedback: q('Các tế bào ở hai hình này dính thành một khối hay nằm rời?', 'In these two, do the cells form one body or lie apart?') },
              { text: q('Cây lúa và nấm men', 'Rice and yeast'), feedback: q('Con xem lại vòng tròn của nấm men.', 'Look again at the circle for yeast.') },
              { text: q('Người và trực khuẩn', 'Human and bacteria'), feedback: q('Con xem lại vòng tròn của trực khuẩn.', 'Look again at the circle for bacteria.') }
            ],
            explain: q('Mỗi trực khuẩn, mỗi tế bào nấm men tự sống như một cơ thể riêng.', 'Each bacterium and each yeast cell lives as a body of its own.')
          },
          {
            id: 'b6lc-p6',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picSizes(), alt: q('Vẽ cùng tỉ lệ: trứng cá rộng 1 mi-li-mét, trùng giày dài 0,2 mi-li-mét.', 'Drawn to the same scale: a fish egg 1 millimetre wide, a paramecium 0.2 millimetres long.') },
            prompt: q('Giả sử hai mẫu có kích thước như hình. Con muốn xem hình dạng trứng cá và nhân của trùng giày. Con chọn kính nào?', 'Suppose the samples have the sizes shown. You want to see the shape of the egg and the nucleus of the paramecium. What do you choose?'),
            options: [
              { text: q('Kính lúp xem trứng cá, kính hiển vi xem trùng giày', 'Magnifier for the egg, microscope for the paramecium'), correct: true, feedback: q('Đúng rồi. Con đã chọn kính theo kích thước của mẫu.', 'Right. You chose by the size of each sample.') },
              { text: q('Kính hiển vi xem trứng cá, kính lúp xem trùng giày', 'Microscope for the egg, magnifier for the paramecium'), feedback: q('Mẫu nào nhỏ hơn thì cần loại kính mạnh hơn?', 'Which sample is smaller, and which tool is stronger?') },
              { text: q('Kính lúp cho cả trứng cá và trùng giày', 'Magnifier for both the egg and the paramecium'), feedback: q('Nhân chỉ là một phần nhỏ của con vật dài 0,2 mm. Phóng to 10 lần đã đủ chưa?', 'The nucleus is a small part of something 0.2 mm long. Is 10 times bigger enough?') },
              { text: q('Mắt thường cho cả trứng cá và trùng giày', 'Bare eyes for both the egg and the paramecium'), feedback: q('Con thử nhìn vạch 1 mm trên thước rồi tưởng tượng một phần nhỏ của nó.', 'Look at 1 mm on a ruler and imagine a small part of it.') }
            ],
            explain: q('Trứng cá to nên phóng to vài lần là đủ thấy hình dạng. Nhân trùng giày nhỏ hơn 0,1 mm nên cần phóng to hàng trăm lần.', 'The egg is large, so a few times bigger is enough to see its shape. The nucleus is under 0.1 mm and needs hundreds of times.')
          }
        ]
      },
      apply: {
        intro: q('Con dùng những điều đã học trong phòng thực hành và với chính cơ thể mình.', 'Use what you have learned in the lab and on your own body.'),
        questions: [
          {
            id: 'b6lc-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picGlass(), alt: q('Một cốc nước ao để yên: lớp cặn và nhiều sinh vật rất nhỏ nằm gần đáy, phần nước phía trên trong. Ống hút đang ở gần mặt nước.', 'A beaker of pond water left standing: sediment and many tiny organisms near the bottom, clear water above. A dropper is near the surface.') },
            prompt: q('Thầy cô đưa con cốc nước ao đã để yên một lúc. Muốn tìm sinh vật đơn bào, con làm gì trước khi hút một giọt?', 'Your teacher gives you a beaker of pond water that has stood for a while. To find single-celled organisms, what do you do before taking a drop?'),
            options: [
              { text: q('Khuấy nhẹ cốc nước', 'Stir the water gently'), correct: true, feedback: q('Đúng rồi. Con đã thấy sinh vật dồn ở gần đáy.', 'Right. You saw that the organisms gather near the bottom.') },
              { text: q('Đun sôi cốc nước', 'Boil the water'), feedback: q('Sau khi đun sôi, sinh vật trong nước còn sống không?', 'Would the organisms still be alive after boiling?') },
              { text: q('Lọc nước qua giấy', 'Filter the water through paper'), feedback: q('Thứ con muốn tìm sẽ ở lại trên giấy hay chảy qua?', 'Would what you want stay on the paper or pass through?') },
              { text: q('Để nước lắng thêm', 'Let the water settle longer'), feedback: q('Con nhìn hình: sinh vật đang ở đâu, đầu ống hút ở đâu?', 'Look at the picture: where are the organisms, and where is the dropper?') }
            ],
            explain: q('Khuấy nhẹ làm sinh vật phân bố đều, nên giọt nào cũng dễ có. Soi xong con nhớ rửa tay.', 'Gentle stirring spreads the organisms out, so any drop is likely to have some. Remember to wash your hands afterwards.')
          },
          {
            id: 'b6lc-a2',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picHeart(), alt: q('Hình cơ thể người có tim và mạch máu. Vòng tròn phóng to: rất nhiều tế bào cơ tim nằm sát nhau.', 'A human body with the heart and blood vessels. The enlarged circle shows very many heart muscle cells side by side.') },
            prompt: q('Tim gồm rất nhiều tế bào và cùng mạch máu đưa máu đi khắp cơ thể. Tim và mạch máu thuộc hệ cơ quan nào?', 'The heart has very many cells; with the blood vessels it moves blood around the body. Which organ system do they belong to?'),
            options: [
              { text: q('Hệ tuần hoàn', 'Circulatory system'), correct: true, feedback: q('Đúng rồi.', 'Right.') },
              { text: q('Hệ tiêu hoá', 'Digestive system'), feedback: q('Hệ này gồm dạ dày, ruột. Tim có làm việc với thức ăn không?', 'This one has the stomach and intestines. Does the heart handle food?') },
              { text: q('Hệ thần kinh', 'Nervous system'), feedback: q('Hệ này gồm não và dây thần kinh. Trong hình có chúng không?', 'This one has the brain and nerves. Are they in the picture?') },
              { text: q('Hệ hô hấp', 'Respiratory system'), feedback: q('Hệ này đưa khí ra vào phổi. Trong hình, thứ gì đang được đưa đi?', 'This one moves air in and out of the lungs. What is being moved here?') }
            ],
            explain: q('Trong cơ thể đa bào, tế bào làm nên cơ quan, các cơ quan phối hợp thành hệ cơ quan.', 'In a many-celled body, cells make up organs, and organs work together as systems.')
          },
          {
            id: 'b6lc-a3',
            type: 'open',
            kind: 'real-world',
            figure: { svg: picDarkRings(), alt: q('Ảnh vảy hành tối và mờ, có hai vòng tròn viền đen đậm.', 'A dark, blurred onion view with two thick black-rimmed circles.') },
            prompt: q('Con soi tiêu bản vảy hành vừa làm và thấy như hình. Khi làm lại, con sửa hai việc nào?', 'You look at the onion slide you have just made and see this. When you make it again, which two things do you change?'),
            points: [
              q('Có bọt khí: hạ lamen nghiêng từ một cạnh', 'Air bubbles: lower the coverslip at a slant from one edge'),
              q('Ảnh tối và mờ: lột màng mỏng hơn, rồi chỉnh nét lại từ kính nhỏ', 'Dark and blurred: peel a thinner skin, then focus again from low power')
            ],
            model: q('Vòng tròn viền đen là bọt khí, nên con chạm một cạnh lamen vào nước rồi hạ dần xuống. Ảnh tối vì miếng hành dày, nên con lột một lớp mỏng hơn, rồi chỉnh nét lại từ vật kính nhỏ.',
              'The black-rimmed circles are air bubbles, so I touch one edge of the coverslip to the water and lower it slowly. The view is dark because the piece is thick, so I peel a thinner layer and focus again from the low-power objective.'),
            explain: q('Mỗi lỗi trong ảnh cho con biết cần sửa việc nào.', 'Each fault in the picture tells you which job to change.')
          }
        ],
        mission: q('Khi người lớn đã cắt hành trong bếp, con xin một vảy hành, gỡ lớp màng mỏng ở mặt trong rồi soi lên bóng đèn. Xong con rửa tay, đừng dụi mắt.',
          'After an adult has cut an onion in the kitchen, ask for one scale, peel the thin skin off its inner side and hold it up to a lamp. Then wash your hands, and do not rub your eyes.')
      },
      review: {
        cards: [
          { id: 'b6lc-r1', front: q('Tế bào vảy hành khác tế bào trứng cá ở điểm nào?', 'How does an onion cell differ from a fish egg cell?'), back: q('Tế bào vảy hành có thành tế bào.', 'The onion cell has a cell wall.') },
          { id: 'b6lc-r2', front: q('Trong ảnh có vòng tròn viền đen, bên trong trống. Đó là gì, tránh bằng cách nào?', 'You see an empty circle with a black rim. What is it, and how do you avoid it?'), back: q('Bọt khí. Hạ lamen nghiêng từ một cạnh.', 'An air bubble. Lower the coverslip at a slant from one edge.') },
          { id: 'b6lc-r3', front: q('Vì sao xem được trứng cá mà không cần kính hiển vi?', 'Why can you see a fish egg without a microscope?'), back: q('Trứng cá là một tế bào rất to so với các tế bào khác.', 'It is a very big cell compared with others.') },
          { id: 'b6lc-r4', front: q('Ai lấy nước ao, và con làm gì trước khi hút một giọt?', 'Who fetches pond water, and what do you do before taking a drop?'), back: q('Người lớn lấy. Con khuấy nhẹ rồi mới hút.', 'An adult does. Stir gently, then take a drop.') },
          { id: 'b6lc-r5', front: q('Sinh vật đơn bào nào trong nước ao có lục lạp?', 'Which single-celled pond organism has chloroplasts?'), back: q('Trùng roi xanh.', 'Euglena.') },
          { id: 'b6lc-r6', front: q('Con giữ an toàn thế nào khi làm tiêu bản?', 'How do you stay safe when making slides?'), back: q('Để người lớn dùng dao, đeo găng nếu tay xước, rửa tay bằng xà phòng khi xong.', 'Leave the knife to an adult, wear gloves over cuts, wash hands with soap afterwards.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
