/* p6-magnifier-microscope — Kính lúp và Kính hiển vi quang học (v2)
 * Nguồn tham khảo (truy cập 2026-12-25):
 * - Chương trình GDPT 2018 môn KHTN 6; SGK KHTN 6 (Kết nối tri thức) trang 13–16: kính lúp rìa mỏng hơn giữa, phóng to khoảng 3–20 lần;
 *   kính hiển vi quang học theo sách phóng to khoảng 40–3 000 lần; năm bước dùng kính; bê kính, lau kính.
 * All drawings and questions are self-made. Facts checked on 2026-12-25:
 * - Total magnification = eyepiece x objective, eyepiece mostly 10x; compound microscope gives an inverted image (https://en.wikipedia.org/wiki/Optical_microscope).
 * - Eyepiece 10x with objectives 4x, 10x, 40x: 40, 100, 400 times (100x: 1 000 times, same rule); image inverted and reversed; carry with one hand on the arm, one under the base;
 *   clean lenses only with lens paper; at high power use only the fine knob (https://courses.lumenlearning.com/suny-biolabs1/chapter/microscope/).
 * - Look from the side while lowering the objective, then raise it while looking in; the objective can crash into the slide
 *   (https://assets.cambridge.org/97811084/36816/excerpt/9781108436816_excerpt.pdf).
 * - Sunlight and a magnifying glass set curtains on fire (https://www.essex-fire.gov.uk/incidents/sunlight-reflecting-magnifying-glass-causes-fire-2025-01-07-15-57);
 *   the Sun seen through optics injures the eye at once (https://science.nasa.gov/eclipses/safety/).
 * - Baker's yeast cells are 5–10 micrometres (https://en.wikipedia.org/wiki/Saccharomyces_cerevisiae). Sizes of the sand grain, leaf hair, ladybird spot and leaf cell are examples ("giả sử").
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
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
  /* A number or letter in a white square. */
  function badge(x, y, n) { return box(x - 17, y - 17, 34, 34, '#ffffff', INK, 8) + T(x, y + 8, n); }
  function eye(x, y) { return blob('M ' + (x - 18) + ' ' + y + ' Q ' + x + ' ' + (y - 18) + ' ' + (x + 18) + ' ' + y + ' Q ' + x + ' ' + (y + 14) + ' ' + (x - 18) + ' ' + y + ' Z', '#ffffff', INK) + dot(x, y - 1, 6, BLUE); }
  /* A microscope seen from the side, 180 x 252 times k. dy moves the tube (more = lower); lens 40 is longer than lens 10. */
  function scope(x, y, k, o) {
    o = o || {};
    var len = o.lens === 40 ? 34 : 22, bad = o.cracked;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + curve('M 128 240 C 184 205 182 100 108 72', '#475569', 18) +
      box(14, 236, 150, 16, '#334155', '', 7) + (o.light ? blob('M 82 214 L 108 214 L 101 178 L 89 178 Z', '#fde047') : '') + box(80, 214, 30, 22, o.light ? '#facc15' : '#cbd5e1', '#475569', 6) +
      box(46, 168, 116, 10, '#64748b', '', 3) + dot(160, 160, 14, '#f59e0b', '#92400e', 2.5) + dot(158, 200, 8, '#38bdf8', '#0369a1', 2.5) +
      (o.slide === false ? '' : bad ? blob('M 60 163 L 92 163 L 98 169 L 60 169 Z', '#bae6fd', RED, 2) + blob('M 102 163 L 130 160 L 131 166 L 106 169 Z', '#bae6fd', RED, 2) : box(60, 163, 70, 5, '#bae6fd', '#0284c7', 1)) +
      '<g transform="translate(0 ' + (o.dy || 0) + ')">' + blob('M 78 112 L 66 130 L 74 136 L 90 115 Z', '#cbd5e1', '#475569', 2) + blob('M 112 112 L 124 130 L 116 136 L 100 115 Z', '#cbd5e1', '#475569', 2) +
      (o.lens === 0 ? '' : box(87, 114, 16, len, '#38bdf8', '#0369a1', 2)) + blob('M 72 100 L 118 100 L 112 116 L 78 116 Z', '#1e293b') + box(78, 40, 34, 62, '#94a3b8', '#475569', 4) + box(84, 12, 22, 30, '#1e293b', '', 4) + '</g></g>';
  }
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
  function bug(x, y, k) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + curve('M -14 -4 L -24 -10 M -14 4 L -25 6 M -12 12 L -22 20 M 14 -4 L 24 -10 M 14 4 L 25 6 M 12 12 L 22 20', INK, 2.5) +
      dot(0, -18, 8, INK) + oval(0, 2, 16, 19, '#ef4444', '#7f1d1d', 2) + curve('M 0 -16 L 0 20', '#7f1d1d', 2) + dot(-7, -4, 3.5, INK) + dot(7, -4, 3.5, INK) + dot(-7, 9, 3.5, INK) + dot(7, 9, 3.5, INK) + '</g>';
  }
  /* A magnifier seen from the front (r = glass) and from the side (half width w). */
  function lens(x, y, r) { return curve('M ' + r1(x + r * 0.74) + ' ' + r1(y + r * 0.74) + ' L ' + r1(x + r * 1.5) + ' ' + r1(y + r * 1.5), '#92400e', 11) + dot(x, y, r, '#e0f2fe', '#475569', 5); }
  function lensSide(x, y, w) { return curve('M ' + (x + w) + ' ' + y + ' L ' + (x + w + 34) + ' ' + y, '#92400e', 7) + blob('M ' + (x - w) + ' ' + y + ' Q ' + x + ' ' + (y - 15) + ' ' + (x + w) + ' ' + y + ' Q ' + x + ' ' + (y + 15) + ' ' + (x - w) + ' ' + y + ' Z', '#bae6fd', '#0284c7'); }
  function bigLeaf(x, y, k) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + blob('M -80 0 Q -20 -58 80 0 Q -20 58 -80 0 Z', '#86efac', GREEN, 3) +
      curve('M -100 0 L 74 0 M -50 0 L -32 -26 M -50 0 L -32 26 M -20 0 L 0 -28 M -20 0 L 0 28 M 12 0 L 32 -20 M 12 0 L 32 20', GREEN, 3) + '</g>';
  }
  function picHook() {
    return svgWrap(236, bug(86, 92, 2.5) + curve('M 112 74 L 142 48', MUTED, 2.5) + dot(104, 82, 11, 'none', BLUE, 3) + T(160, 40, '1 mm') + T(86, 190, 'Bọ rùa', 'Ladybird') +
      bigLeaf(254, 96, 0.55) + curve('M 262 92 L 312 78 M 262 102 L 312 130', MUTED, 2.5) + leafCells(346, 104, 42) + T(306, 190, 'Tế bào lá', 'Leaf cells') + T(340, 26, '0,05 mm', '0.05 mm'));
  }
  function leafCells(x, y, r) { return cells(x, y, r, 20, 26, { line: GREEN, bg: '#dcfce7' }); }
  function picShape() {
    return svgWrap(204, '<g transform="translate(20 6)">' + lens(70, 62, 44) + '</g>' + blob('M 250 18 Q 294 96 250 174 Q 206 96 250 18 Z', '#bae6fd', '#0284c7', 3) + curve('M 230 96 L 270 96', RUST, 3.5) + curve('M 280 96 L 296 96', MUTED, 2.5) + curve('M 258 24 L 290 34', MUTED, 2.5) +
      T(342, 40, 'Mỏng', 'Thin') + T(342, 102, 'Dày', 'Thick') + T(100, 172, 'Nhìn ngang →', 'From the side →'));
  }
  function picVeins() {
    var v = curve('M 128 88 L 262 88', GREEN, 8) + curve('M 160 88 L 186 48 M 160 88 L 186 128 M 212 88 L 238 60 M 212 88 L 238 116', GREEN, 7) + curve('M 172 70 L 196 78 M 174 108 L 198 100', GREEN, 3);
    return svgWrap(184, bigLeaf(190, 88, 1.9) + lens(196, 88, 70) + dot(196, 88, 67, '#bbf7d0') + v);
  }
  function picLift() { return svgWrap(204, eye(150, 26) + bigLeaf(150, 176, 0.9) + '<g opacity="0.35">' + lensSide(150, 142, 56) + '</g>' + lensSide(150, 84, 56) + arrow(282, 142, 282, 84, BLUE) + T(338, 118, 'Từ từ', 'Slowly')); }
  function picParts() {
    var L = function (x1, y1, x2, y2) { return curve('M ' + x1 + ' ' + y1 + ' L ' + x2 + ' ' + y2, MUTED, 2.5); };
    return svgWrap(354, scope(90, 18, 1.24, { light: true }) + L(134, 46, 192, 50) + L(134, 122, 194, 174) + L(132, 206, 146, 230) + L(116, 292, 188, 298) + L(240, 148, 274, 134) + L(304, 217, 310, 217) + L(295, 272, 304, 282) +
      T(66, 48, 'Thị kính', 'Eyepiece') + T(66, 124, 'Vật kính', 'Objective') + T(66, 206, 'Bàn kính', 'Stage') + T(76, 294, 'Đèn', 'Lamp') + T(334, 110, 'Đĩa quay', 'Nosepiece') + T(356, 218, 'Ốc to', 'Coarse') + T(346, 308, 'Ốc nhỏ', 'Fine'));
  }
  function picCoarse() { return svgWrap(236, scope(20, 6, 0.88, { light: true }) + arrow(58, 74, 58, 30, RUST) + arrow(58, 84, 58, 128, RUST) + dot(290, 100, 60, '#f59e0b', '#92400e', 4) + [0, 1, 2, 3, 4, 5].map(function (i) { var a = i * Math.PI / 6; return curve('M ' + r1(290 - 52 * Math.cos(a)) + ' ' + r1(100 - 52 * Math.sin(a)) + ' L ' + r1(290 + 52 * Math.cos(a)) + ' ' + r1(100 + 52 * Math.sin(a)), '#b45309', 2); }).join('') + dot(290, 100, 36, '#fbbf24') + curve('M 176 146 L 226 112', MUTED, 2.5) + T(290, 192, 'Ốc to', 'Coarse knob')); }
  function picFine() { return svgWrap(214, cells(90, 84, 66, 28, 46, { blur: true }) + arrow(166, 84, 232, 84, BLUE) + dot(199, 46, 20, '#38bdf8', '#0369a1', 3) + dot(199, 46, 11, '#7dd3fc') + cells(310, 84, 66, 28, 46) + T(199, 182, 'Vặn ốc nhỏ', 'Turn the fine knob')); }
  /* The magnifier at three heights over one bug: low, a little higher, too high. The round pictures show what Mai sees. */
  function picHeights() {
    var s = '', H = [150, 116, 66];
    H.forEach(function (y, i) {
      var x = 66 + i * 134;
      s += box(x - 60, 6, 120, 256, '#ffffff', '#94a3b8', 10) + curve('M ' + (x - 48) + ' 172 L ' + (x + 48) + ' 172', '#92400e', 4) + bug(x - 14, 160, 0.5) + '<g data-lens="' + y + '">' + lensSide(x - 14, y, 28) + '</g>' +
        dot(x, 212, 32, '#fefce8', LINE, 3) + (i === 2 ? '<g opacity="0.3">' + dot(x - 3, 212, 23, '#ef4444') + dot(x + 6, 216, 21, '#ef4444') + '</g>' : bug(x, 212, i ? 0.92 : 0.55)) + T(x - 44, 32, String(i + 1));
    });
    return svgWrap(268, s);
  }
  function picRaise() { return svgWrap(256, eye(192, 18) + scope(98, 30, 0.86, { light: true, dy: 6 }) + arrow(146, 118, 146, 66, GREEN) + T(76, 98, 'Nâng lên', 'Raise') + arrow(272, 190, 272, 146, RUST) + T(326, 172, 'Ốc to', 'Coarse')); }
  function twoLenses(a, b) {
    return box(48, 18, 62, 76, '#1e293b', '', 8) + dot(79, 18, 0.1, INK) + oval(79, 20, 31, 8, '#7dd3fc', INK, 2) + box(48, 42, 62, 38, '#ffffff', INK, 4) + T(79, 69, a) +
      blob('M 48 122 L 110 122 L 104 184 L 54 184 Z', '#94a3b8', '#475569', 3) + oval(79, 184, 22, 6, '#7dd3fc', INK, 2) + box(48, 132, 62, 38, '#ffffff', INK, 4) + T(79, 159, b) +
      T(186, 56, 'Thị kính', 'Eyepiece') + T(186, 146, 'Vật kính', 'Objective');
  }
  function picTimes() { return svgWrap(208, twoLenses('10x', '10x') + T(318, 92, '10 · 10') + T(318, 128, '100 lần', '100 times')); }
  function picRange() {
    var ob = function (x, h, t) { return blob('M ' + (x - 38) + ' 20 L ' + (x + 38) + ' 20 L ' + (x + 38) + ' ' + (70 + h) + ' L ' + (x + 12) + ' ' + (90 + h) + ' L ' + (x - 12) + ' ' + (90 + h) + ' L ' + (x - 38) + ' ' + (70 + h) + ' Z', '#94a3b8', '#475569', 3) + box(x - 38, 30, 76, 36, '#ffffff', INK, 4) + T(x, 56, t); };
    return svgWrap(210, ob(90, 0, '4x') + ob(290, 46, '100x') + arrow(150, 70, 226, 70, BLUE) + T(90, 168, '40 lần', '40 times') + T(290, 168, '1 000 lần', '1,000 times'));
  }
  function letterF(x, y, k) { return curve('M ' + (x - 14 * k) + ' ' + (y + 30 * k) + ' L ' + (x - 14 * k) + ' ' + (y - 30 * k) + ' L ' + (x + 20 * k) + ' ' + (y - 30 * k) + ' M ' + (x - 14 * k) + ' ' + (y - 2 * k) + ' L ' + (x + 10 * k) + ' ' + (y - 2 * k), INK, 10); }
  function picFlip() { return svgWrap(214, box(34, 28, 116, 116, '#ffffff', '#64748b', 6) + letterF(90, 86, 1) + arrow(166, 86, 226, 86, BLUE) + dot(306, 86, 62, '#ffffff', LINE, 5) + letterF(306, 86, -1.05) + T(92, 180, 'Mẫu thật', 'Real sample') + T(306, 180, 'Trong kính', 'In the view')); }
  /* The stage from above: the slide lies askew, both clips are turned away from it. */
  function picSlip() {
    return svgWrap(214, box(50, 14, 300, 186, '#475569', INK, 12) + dot(200, 104, 34, '#fde047') + '<g transform="rotate(17 214 118)">' + box(130, 94, 176, 52, '#bae6fd', '#0284c7', 3) + box(196, 100, 44, 40, '#e0f2fe', '#0284c7', 2) + oval(218, 120, 14, 10, '#c4b5fd') + '</g>' +
      curve('M 84 40 L 84 178', '#e2e8f0', 9) + curve('M 324 40 L 324 90', '#e2e8f0', 9) + dot(84, 40, 9, '#94a3b8', INK, 2) + dot(324, 40, 9, '#94a3b8', INK, 2) + arrow(296, 178, 264, 170, RED));
  }
  function picLan() { return svgWrap(258, eye(128, 18) + scope(34, 30, 0.86, { light: true, dy: 20 }) + arrow(84, 66, 84, 118, RED) + curve('M 122 170 L 214 128', MUTED, 2.5) + dot(300, 110, 74, '#ffffff', LINE, 4) + box(272, 44, 56, 76, '#38bdf8', '#0369a1', 4) + box(240, 132, 120, 12, '#bae6fd', '#0284c7', 2) + curve('M 246 154 L 354 154', '#64748b', 12) + T(300, 216, 'Khe hở', 'The gap')); }
  function picHigh() {
    return svgWrap(236, blob('M 60 20 L 140 20 L 140 92 L 116 124 L 84 124 L 60 92 Z', '#94a3b8', '#475569', 3) + box(68, 40, 64, 36, '#ffffff', INK, 4) + T(100, 66, '40x') + box(30, 132, 140, 12, '#bae6fd', '#0284c7', 2) + box(16, 146, 168, 20, '#64748b', '', 4) +
      cells(300, 92, 74, 44, 76, { blur: true }) + T(100, 200, 'Rất gần', 'Very close') + T(300, 200, 'An nhìn thấy', 'An sees'));
  }
  function picHold() { return svgWrap(300, scope(92, 14, 1.08, {}) + curve('M 184 48 L 118 40 M 264 112 L 316 96 M 146 200 L 92 200 M 110 278 L 78 278', MUTED, 2.5) + badge(98, 38, '1') + badge(336, 92, '2') + badge(72, 198, '3') + badge(58, 276, '4')); }
  /* 300 px = 1 mm: sand 0.5 mm, leaf hair 0.2 mm, yeast 0.008 mm. */
  function picScale() {
    return svgWrap(286, curve('M 50 24 L 350 24 M 50 14 L 50 34 M 350 14 L 350 34', INK, 3) + T(200, 60, '1 mm') + '<ellipse class="sand" cx="86" cy="146" rx="75" ry="62" fill="#fcd34d" stroke="none"/>' + curve('M 50 130 L 72 116 M 96 170 L 122 160', '#d97706', 3) +
      '<rect class="hair" x="216" y="142" width="60" height="7" rx="3" fill="#16a34a"/>' + '<circle class="yeast" cx="334" cy="146" r="1.2" fill="#1d4ed8"/>' + curve('M 334 174 L 334 156 M 329 162 L 334 156 L 339 162', MUTED, 2) +
      T(76, 238, 'Hạt cát', 'Sand grain') + T(222, 238, 'Lông lá', 'Leaf hair') + T(334, 238, 'Nấm men', 'Yeast'));
  }
  function picRoom() {
    var W = box(28, 16, 112, 112, '#bae6fd', '#92400e', 4) + dot(108, 44, 15, '#facc15') + curve('M 84 16 L 84 128 M 28 72 L 140 72', '#92400e', 4);
    return svgWrap(250, blob('M 140 30 L 296 178 L 190 178 L 140 112 Z', '#fef9c3') + W + box(18, 128, 134, 12, '#d6a86a', '#92400e', 3) + box(150, 178, 240, 12, '#d6a86a', '#92400e', 3) + curve('M 164 190 L 164 240 M 376 190 L 376 240', '#92400e', 8) +
      box(200, 160, 62, 16, '#fda4af', '#be123c', 3) + box(312, 136, 62, 40, '#93c5fd', BLUE, 5) + curve('M 312 148 L 374 148', BLUE, 3) + [[44, 200], [66, 194], [88, 200], [56, 208], [78, 208]].map(function (p) { return dot(p[0], p[1], 13, '#ffffff', '#64748b', 2); }).join('') + blob('M 24 206 L 110 206 L 100 244 L 34 244 Z', '#d6a86a', '#92400e') + curve('M 46 206 L 50 244 M 67 206 L 67 244 M 88 206 L 84 244 M 28 224 L 106 224', '#92400e', 2) +
      badge(343, 112, '1') + badge(60, 106, '2') + badge(230, 132, '3') + badge(130, 222, '4'));
  }
  function picTools() {
    var p = function (x, y) { return box(x, y, 188, 132, '#ffffff', '#94a3b8', 10); };
    var face = function (x, y) { return dot(x, y, 30, '#fde2c4', '#92400e', 2.5) + blob('M ' + (x - 30) + ' ' + (y - 6) + ' Q ' + x + ' ' + (y - 62) + ' ' + (x + 30) + ' ' + (y - 6) + ' Q ' + x + ' ' + (y - 26) + ' ' + (x - 30) + ' ' + (y - 6) + ' Z', '#1e293b'); };
    return svgWrap(284, p(8, 6) + p(204, 6) + p(8, 146) + p(204, 146) + face(98, 52) + dot(86, 54, 4, INK) + curve('M 68 46 L 128 46', '#475569', 4) + box(100, 42, 20, 24, '#7dd3fc', '#475569', 4) + curve('M 90 70 Q 98 76 106 70', INK, 2.5) + T(102, 106, 'Đeo mắt', 'On the head') +
      lens(284, 40, 24) + T(298, 106, 'Cầm tay', 'Handheld') + scope(70, 150, 0.29, {}) + T(102, 246, 'Kính hiển vi', 'Microscope') +
      box(276, 154, 40, 64, '#1e293b', INK, 6) + box(281, 160, 30, 48, '#bae6fd') + curve('M 290 176 L 302 176 M 290 186 L 302 186', INK, 4) + T(298, 246, 'Điện thoại', 'Phone'));
  }
  /* Four things a child might wipe with, each surface enlarged. */
  function picWipes() {
    var c = function (x, y, fill) { return dot(x, y, 46, fill, LINE, 3); }, grid = function (x, y, col, w, g) { var d = ''; for (var i = -2; i <= 2; i++) { var e = r1(Math.sqrt(42 * 42 - i * i * g * g)); d += 'M ' + (x - e) + ' ' + (y + i * g) + ' L ' + (x + e) + ' ' + (y + i * g) + ' M ' + (x + i * g) + ' ' + (y - e) + ' L ' + (x + i * g) + ' ' + (y + e) + ' '; } return curve(d.trim(), col, w); };
    var grit = [[-22, -12], [10, -24], [22, 8], [-8, 18], [2, -2], [-26, 14]].map(function (p) { return blob('M ' + (102 + p[0] - 6) + ' ' + (54 + p[1] + 4) + ' L ' + (102 + p[0]) + ' ' + (54 + p[1] - 6) + ' L ' + (102 + p[0] + 6) + ' ' + (54 + p[1] + 3) + ' Z', '#78350f'); }).join('');
    return svgWrap(330, c(102, 54, '#bfdbfe') + grid(102, 54, '#60a5fa', 5, 17) + grit + T(102, 126, 'Vạt áo', 'Shirt') + c(298, 54, '#ffffff') + grid(298, 54, '#f1f5f9', 2, 12) + T(298, 126, 'Giấy lau kính', 'Lens paper') +
      c(102, 214, '#fde2c4') + curve('M 74 214 Q 102 176 130 214 M 80 228 Q 102 192 124 228 M 88 238 Q 102 212 116 238', '#c2410c', 3) + [[86, 192], [116, 200], [100, 236], [126, 224]].map(function (p) { return dot(p[0], p[1], 6, '#fef08a', '#ca8a04', 1.5); }).join('') + T(102, 286, 'Đầu ngón tay', 'Fingertip') +
      c(298, 214, '#e7e5e4') + curve('M 262 200 L 326 184 M 266 232 L 334 216 M 276 182 L 306 252 M 318 180 L 290 246 M 262 216 L 330 238', '#78716c', 6) + T(298, 286, 'Báo cũ', 'Old newspaper'));
  }
  function picNumbers() { return svgWrap(208, twoLenses('10x', '40x') + eye(320, 66) + T(320, 118, '? lần', '? times')); }
  function picMap() {
    return svgWrap(296, box(8, 8, 384, 134, '#ffffff', GREEN, 10) + box(8, 154, 384, 134, '#ffffff', BLUE, 10) + lens(58, 56, 32) + bug(58, 56, 0.9) + T(236, 60, 'Kính lúp: vật nhỏ', 'Magnifier: small things') +
      scope(24, 164, 0.44, { light: true }) + T(240, 206, 'Kính hiển vi: tế bào', 'Microscope: cells'));
  }

  KL.registerLesson({
    id: 'p6-magnifier-microscope',
    version: 2,
    minutes: 25,
    summary: q('Khi nào con dùng kính lúp, khi nào cần kính hiển vi, và dùng sao cho rõ mà không hỏng kính?',
      'When do you use a magnifier, when do you need a microscope, and how do you get a clear view without damage?'),
    terms: [
      { vi: 'kính lúp', en: 'magnifying glass' },
      { vi: 'kính hiển vi quang học', en: 'light microscope' },
      { vi: 'thị kính', en: 'eyepiece', note: q('kính ở đầu trên, chỗ con ghé mắt vào', 'the lens at the top, where you put your eye') },
      { vi: 'vật kính', en: 'objective lens', note: q('kính ở gần mẫu', 'the lens close to the sample') },
      { vi: 'ốc to, ốc nhỏ', en: 'coarse and fine focus knobs' },
      { vi: 'tiêu bản', en: 'prepared slide', note: q('tấm kính mỏng có gắn mẫu để soi', 'a thin piece of glass carrying the sample') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Sử dụng kính lúp', en: 'Using a magnifier' }, url: 'https://www.youtube.com/watch?v=BZKW9z2pwJk' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Sử dụng kính hiển vi quang học', en: 'Using a light microscope' }, url: 'https://www.youtube.com/watch?v=0SFBvX6Rlpo' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Các bước dùng kính hiển vi', en: 'Microscope steps' }, url: 'https://www.youtube.com/watch?v=RdG243UGCec' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Cách dùng kính hiển vi (tiếng Anh)', 'How to use a light microscope (English)'), url: search('how to use a light microscope steps for middle school') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('So sánh kính lúp và kính hiển vi (tiếng Anh)', 'Magnifier vs light microscope (English)'), url: search('magnifying glass vs compound light microscope') }
    ],
    steps: {
      hook: {
        scenario: q('Con có một chiếc kính lúp. Con muốn xem chấm đen trên cánh bọ rùa và tế bào của lá cây.', 'You have a magnifying glass. You want to look at a black spot on a ladybird and at the cells of a leaf.'),
        figure: { svg: picHook(), alt: q('Chấm đen trên cánh bọ rùa rộng khoảng 1 mi-li-mét. Tế bào lá rộng khoảng 0,05 mi-li-mét.', 'A black spot on a ladybird is about 1 millimetre wide. A leaf cell is about 0.05 millimetres wide.') },
        prompt: q('Theo con, kính lúp giúp con thấy rõ thứ nào?', 'Which one do you think the magnifier will show clearly?'),
        options: [
          { text: q('Chỉ chấm đen của bọ rùa', 'Only the ladybird’s black spot') },
          { text: q('Chỉ các tế bào của lá', 'Only the cells of the leaf') },
          { text: q('Cả hai thứ đều thấy rõ', 'Both of them, clearly') }
        ],
        answer: 0,
        reveal: q('Kính lúp chỉ làm vật trông to hơn vài lần đến vài chục lần. Tế bào lá quá nhỏ nên phải dùng kính hiển vi.',
          'A magnifier only makes things look a few times to about twenty times bigger. Leaf cells are too small, so they need a microscope.')
      },
      explore: {
        intro: q('Con điều khiển chiếc kính hiển vi này. Bấm từng việc theo thứ tự con nghĩ là đúng và xem hình thay đổi.', 'You are in charge of this microscope. Press the actions in the order you think is right and watch the picture change.'),
        widget: 'p6-magnifier-microscope/microscope-steps',
        tasks: [
          { id: 'p6mm-t1', auto: true, text: q('Chọn đủ cả 5 bước và bấm Kiểm tra thứ tự.', 'Choose all 5 steps and press Check order.') },
          { id: 'p6mm-t2', auto: true, text: q('Xếp đúng cả 5 bước mà không dùng gợi ý.', 'Get all 5 steps in the right order without hints.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Hai loại kính', 'Two kinds of instrument'),
            items: [
              { svg: picShape(), alt: q('Kính lúp nhìn thẳng và nhìn ngang: ở giữa phình ra, ở rìa nhọn lại.', 'A magnifier from the front and from the side: it bulges in the middle and narrows at the edge.'),
                text: q('Tấm kính của kính lúp có phần rìa mỏng hơn phần giữa.', 'The glass of a magnifier is thinner at the edge than in the middle.') },
              { svg: picVeins(), alt: q('Kính lúp đặt trên chiếc lá, gân lá trong kính trông to hơn.', 'A magnifier over a leaf; the veins inside it look bigger.'),
                text: q('Kính lúp làm vật trông to hơn khoảng 3 đến 20 lần.', 'A magnifier makes things look about 3 to 20 times bigger.') },
              { svg: picLift(), alt: q('Mắt nhìn qua kính lúp; mũi tên đi từ sát chiếc lá lên cao dần.', 'An eye looking through a magnifier; an arrow goes from close to the leaf upwards.'),
                text: q('Con đặt kính lúp gần sát vật rồi từ từ nhấc lên, đến khi thấy rõ thì dừng.', 'Hold the magnifier close to the object, lift it slowly, and stop when the view is clear.') },
              { svg: picParts(), alt: q('Kính hiển vi có ghi tên: thị kính, đĩa quay, vật kính, bàn kính, đèn, ốc to, ốc nhỏ.', 'A microscope with labels: eyepiece, nosepiece, objective, stage, lamp, coarse knob, fine knob.'),
                text: q('Ở kính hiển vi, mắt con ở thị kính, còn mẫu nằm trên bàn kính, dưới vật kính.', 'On a microscope, your eye is at the eyepiece and the sample lies on the stage, under the objective.') },
              { svg: picCoarse(), alt: q('Vặn ốc to, ống kính đi lên hoặc đi xuống một đoạn dài.', 'Turning the coarse knob moves the tube a long way up or down.'),
                text: q('Ốc to đưa vật kính lên xuống nhanh, dùng để tìm mẫu.', 'The coarse knob moves the objective up and down quickly, to find the sample.') },
              { svg: picFine(), alt: q('Trước và sau khi vặn ốc nhỏ: từ hình nhoè sang hình có đường nét.', 'Before and after turning the fine knob: from a blurred picture to one with crisp lines.'),
                text: q('Ốc nhỏ chỉ nhích vật kính một chút xíu, dùng để chỉnh ảnh cho nét.', 'The fine knob moves the objective only a tiny bit, to sharpen the picture.') }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'p6mm-c1',
              type: 'mcq',
              figure: { svg: picHeights(), alt: q('Ba lần nhấc kính lúp trên con bọ. Lần 1 kính sát con bọ, lần 2 cao hơn, lần 3 cao nhất. Vòng tròn bên dưới là điều Mai thấy, lần 3 bị nhoè.', 'Three heights of a magnifier over a beetle: 1 close to it, 2 higher, 3 the highest. The circle below shows what Mai sees; at 3 it is blurred.') },
              prompt: q('Mai nhấc kính lúp lên dần. Vòng tròn vẽ điều Mai thấy ở mỗi lần. Đang ở lần 3, Mai nên làm gì?', 'Mai lifts the magnifier little by little. The circles show what she sees each time. She is now at 3. What should she do?'),
              options: [
                { text: q('Hạ kính xuống một chút', 'Lower the magnifier a little'), correct: true, feedback: q('Đúng rồi. Con đã so lần 3 với lần 2.', 'Right. You compared 3 with 2.') },
                { text: q('Nhấc kính lên cao nữa', 'Lift the magnifier higher'), feedback: q('Từ lần 2 sang lần 3, ảnh thay đổi thế nào?', 'How did the picture change from 2 to 3?') },
                { text: q('Ép kính sát con bọ', 'Press it onto the beetle'), feedback: q('Con xem lần 1: con bọ trông có to không?', 'Look at 1: does the beetle look big?') },
                { text: q('Đổi sang kính hiển vi', 'Change to a microscope'), feedback: q('Con bọ này có lúc nào Mai đã thấy rõ chưa?', 'Has Mai already seen this beetle clearly at some point?') }
              ],
              explain: q('Quá một khoảng nào đó, ảnh qua kính lúp nhoè đi. Khi ấy con đưa kính trở lại gần vật hơn.', 'Beyond a certain distance the view through a magnifier blurs. Then you move it back closer to the object.')
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Không bao giờ nhìn Mặt Trời qua kính lúp hay kính hiển vi, vì mắt sẽ bị thương ngay. Kính lúp còn gom ánh nắng vào một điểm rất nóng.',
              'Never look at the Sun through a magnifier or a microscope: it injures your eyes at once. A magnifier also gathers sunlight into one very hot spot.')
          },
          {
            type: 'chain',
            title: q('Nhìn qua kính hiển vi', 'Looking through a microscope'),
            items: [
              { svg: picRaise(), alt: q('Mắt ở thị kính, ốc to đang vặn, ống kính đi lên.', 'An eye at the eyepiece, the coarse knob turning, the tube moving up.'),
                text: q('Khi mắt đang nhìn vào thị kính, con chỉ vặn ốc to để nâng vật kính lên.', 'While your eye is at the eyepiece, turn the coarse knob only to raise the objective.') },
              { svg: picTimes(), alt: q('Thị kính ghi 10x, vật kính ghi 10x; nhân lại được 100 lần.', 'The eyepiece says 10x and the objective says 10x; multiplied, that is 100 times.'),
                text: q('Hai kính cùng phóng to, nên con lấy hai số ghi trên kính nhân với nhau.', 'Both lenses magnify, so you multiply the two numbers written on them.') },
              { svg: picRange(), alt: q('Vật kính ngắn 4x cho 40 lần, vật kính dài 100x cho 1 000 lần, khi thị kính là 10x.', 'With a 10x eyepiece, the short 4x objective gives 40 times and the long 100x objective gives 1,000 times.'),
                text: q('Với thị kính 10x, đổi vật kính là con có thể phóng to từ 40 đến 1 000 lần.', 'With a 10x eyepiece, changing the objective takes you from 40 to 1,000 times.') },
              { svg: picFlip(), alt: q('Chữ F trên mẫu thật và chữ F trong kính quay ngược đầu xuống, đổi trái thành phải.', 'The letter F on the real sample, and in the view the same F turned upside down and left to right.'),
                text: q('Ảnh trong kính hiển vi bị lộn ngược so với mẫu thật.', 'The picture in a microscope is turned upside down compared with the real sample.') }
            ]
          }
        ]
      },
      summary: {
        figure: { svg: picMap(), alt: q('Kính lúp với con bọ rùa; kính hiển vi dùng cho tế bào.', 'A magnifier with a ladybird; a microscope for cells.') },
        keyPoints: [
          { svg: picShape(), alt: q('Hình ngang của kính lúp.', 'A magnifier from the side.'), text: q('Kính lúp phóng to khoảng 3 đến 20 lần.', 'A magnifier enlarges about 3 to 20 times.') },
          { svg: picRange(), alt: q('Hai vật kính dài ngắn khác nhau.', 'Two objectives of different length.'), text: q('Kính hiển vi phóng to nhiều hơn, đủ để thấy tế bào.', 'A microscope enlarges far more, enough to see cells.') },
          { svg: picTimes(), alt: q('Số trên thị kính và số trên vật kính.', 'The number on the eyepiece and on the objective.'), text: q('Nhân số trên thị kính với số trên vật kính.', 'Multiply the eyepiece number by the objective number.') },
          { svg: picFine(), alt: q('Từ hình nhoè sang hình có đường nét.', 'From a blurred picture to a crisp one.'), text: q('Ốc to để tìm mẫu, ốc nhỏ để ảnh nét.', 'Coarse knob to find, fine knob to sharpen.') }
        ],
        links: [
          { lesson: 'p6-intro-safety', note: q('Nhớ lại cách giữ an toàn khi dùng điện và đồ thuỷ tinh.', 'Recall how to stay safe with electricity and glass.') },
          { lesson: 'b6-cells', note: q('Xem bên trong tế bào có gì khi soi bằng kính hiển vi.', 'See what is inside a cell under a microscope.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p6mm-p1',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picSlip(), alt: q('Bàn kính nhìn từ trên xuống: tiêu bản nằm xiên, hai thanh kim loại ở hai bên không chạm vào nó.', 'The stage from above: the slide lies askew and the two metal bars at the sides do not touch it.') },
            prompt: q('Hình vẽ bàn kính nhìn từ trên xuống. Tiêu bản cứ bị xê dịch. Con cần chỉnh lại bộ phận nào?', 'This is the stage seen from above. The slide keeps moving. Which part do you need to adjust?'),
            options: [
              { text: q('Kẹp trên bàn kính', 'The clips on the stage'), correct: true, feedback: q('Đúng rồi. Con đã thấy hai thanh ấy chưa giữ gì cả.', 'Right. You saw that the two bars were holding nothing.') },
              { text: q('Đĩa quay vật kính', 'The nosepiece'), feedback: q('Đĩa quay ở phía trên, nó có chạm vào tiêu bản không?', 'The nosepiece is higher up. Does it touch the slide?') },
              { text: q('Ốc nhỏ ở thân kính', 'The fine knob'), feedback: q('Vặn ốc này thì vật kính nhích, hay tiêu bản được giữ?', 'Does this knob move the objective or hold the slide?') },
              { text: q('Đèn dưới bàn kính', 'The lamp under the stage'), feedback: q('Tiêu bản đang thiếu ánh sáng hay thiếu chỗ giữ?', 'Is the slide short of light or of something to hold it?') }
            ],
            explain: q('Hai thanh kẹp đè nhẹ lên hai đầu lam kính. Nhờ vậy mẫu nằm yên trên vùng sáng.', 'The two clips press lightly on both ends of the slide, so the sample stays over the light.')
          },
          {
            id: 'p6mm-p2',
            type: 'mcq',
            kind: 'find-error',
            figure: { svg: picLan(), alt: q('Mắt Lan ở thị kính, ống kính đang đi xuống. Hình phóng to: khe hở giữa vật kính và tiêu bản rất hẹp.', 'Lan’s eye is at the eyepiece while the tube goes down. Enlarged: the gap between objective and slide is very narrow.') },
            prompt: q('Lan vừa nhìn vào thị kính vừa vặn ốc to như hình. Lan làm tiếp thì chuyện gì dễ xảy ra?', 'Lan looks into the eyepiece while turning the coarse knob as shown. What is likely to happen if she goes on?'),
            options: [
              { text: q('Vật kính đè vỡ tiêu bản', 'The objective cracks the slide'), correct: true, feedback: q('Đúng rồi. Từ thị kính, Lan không thấy khe hở ấy.', 'Right. From the eyepiece Lan cannot see that gap.') },
              { text: q('Mẫu hiện ra ngày càng to', 'The sample looks ever bigger'), feedback: q('Độ phóng to nằm ở số ghi trên kính. Lan có đổi kính không?', 'Magnification depends on the numbers on the lenses. Did Lan change one?') },
              { text: q('Đèn tự sáng hơn trước', 'The lamp gets brighter by itself'), feedback: q('Ốc to điều khiển đèn hay ống kính?', 'Does the coarse knob control the lamp or the tube?') },
              { text: q('Ảnh lộn lại cho đúng chiều', 'The picture turns the right way up'), feedback: q('Con xem mũi tên: thứ gì đang di chuyển, và về phía nào?', 'Follow the arrow: what is moving, and which way?') }
            ],
            explain: q('Khi cần hạ vật kính, con nhìn từ bên cạnh để canh khe hở.', 'When you need to lower the objective, watch the gap from the side.')
          },
          {
            id: 'p6mm-p3',
            type: 'mcq',
            kind: 'what-if',
            figure: { svg: picHigh(), alt: q('Vật kính 40x ở rất gần tiêu bản. Bên cạnh là ảnh An thấy: có mẫu nhưng nhoè.', 'The 40x objective is very close to the slide. Beside it, what An sees: the sample is there but blurred.') },
            prompt: q('An vừa đổi sang vật kính 40x và thấy như hình. An nên làm gì tiếp?', 'An has just changed to the 40x objective and sees this. What should An do next?'),
            options: [
              { text: q('Vặn ốc nhỏ thật chậm', 'Turn the fine knob very slowly'), correct: true, feedback: q('Đúng rồi. Mẫu đã ở đó, chỉ cần nhích một chút.', 'Right. The sample is already there; it needs only a tiny move.') },
              { text: q('Vặn ốc to đi xuống', 'Turn the coarse knob down'), feedback: q('Con xem hình bên trái: vật kính còn cách tiêu bản bao nhiêu?', 'Look at the left picture: how much room is left above the slide?') },
              { text: q('Quay đĩa thêm một nấc', 'Turn the nosepiece one more click'), feedback: q('Làm vậy có phải là An lại đổi sang kính khác không?', 'Would that not change the lens yet again?') },
              { text: q('Tăng đèn sáng hết mức', 'Turn the lamp up fully'), feedback: q('Ảnh của An đang thiếu sáng hay thiếu nét?', 'Does An’s picture lack light or sharpness?') }
            ],
            explain: q('Vật kính 40x dài nên ở rất gần tiêu bản. Lúc này xoay mạnh là dễ chạm kính.', 'The 40x objective is long, so it sits very close to the slide. A big turn now could make them touch.')
          },
          {
            id: 'p6mm-p4',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picHold(), alt: q('Kính hiển vi có bốn chỗ đánh số: 1 ở thị kính, 2 ở thân kính, 3 ở bàn kính, 4 ở chân kính.', 'A microscope with four numbered places: 1 the eyepiece, 2 the arm, 3 the stage, 4 the base.') },
            prompt: q('Con giúp thầy cô bê kính sang bàn khác. Hai tay con nên đặt ở hai chỗ nào?', 'You help your teacher carry the microscope to another table. Which two places should your hands hold?'),
            options: [
              { text: q('Chỗ 2 và chỗ 4', 'Places 2 and 4'), correct: true, feedback: q('Đúng rồi. Một tay cầm chắc, một tay đỡ bên dưới.', 'Right. One hand grips, the other supports from below.') },
              { text: q('Chỗ 1 và chỗ 4', 'Places 1 and 4'), feedback: q('Bộ phận ở chỗ 1 có gắn chặt vào ống kính không?', 'Is the part at 1 fixed firmly to the tube?') },
              { text: q('Chỗ 1 và chỗ 3', 'Places 1 and 3'), feedback: q('Có tay nào đang đỡ phần nặng ở dưới cùng không?', 'Is either hand under the heavy bottom part?') },
              { text: q('Chỗ 2 và chỗ 3', 'Places 2 and 3'), feedback: q('Bàn kính để đặt tiêu bản. Nó có chịu được cả chiếc kính không?', 'The stage holds slides. Can it bear the whole microscope?') }
            ],
            explain: q('Thân kính cứng và dễ nắm, chân kính nặng nên cần tay đỡ. Thị kính có thể tuột ra khỏi ống.', 'The arm is stiff and easy to grip; the heavy base needs a hand under it. The eyepiece can slip out of the tube.')
          },
          {
            id: 'p6mm-p5',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picScale(), alt: q('Vẽ đúng tỉ lệ cạnh vạch 1 mi-li-mét: hạt cát rộng nửa vạch, sợi lông lá dài một phần năm vạch, tế bào nấm men chỉ là một chấm.', 'Drawn to scale beside a 1 millimetre bar: a sand grain half as wide, a leaf hair one fifth as long, a yeast cell just a dot.') },
            prompt: q('Giả sử ba mẫu có kích thước như hình, vẽ đúng tỉ lệ. Mẫu nào phải dùng kính hiển vi mới thấy rõ?', 'Suppose the three samples have the sizes shown, drawn to scale. Which one needs a microscope to be seen clearly?'),
            options: [
              { text: q('Tế bào nấm men', 'The yeast cell'), correct: true, feedback: q('Đúng rồi. Phóng to 20 lần, nó vẫn chỉ như một chấm nhỏ.', 'Right. Even 20 times bigger it is still a tiny dot.') },
              { text: q('Sợi lông trên lá', 'The leaf hair'), feedback: q('Con thử tưởng tượng nó dài gấp 10 lần thì so với vạch thế nào.', 'Imagine it 10 times longer. How would it compare with the bar?') },
              { text: q('Hạt cát', 'The sand grain'), feedback: q('Con có thấy từng hạt cát trên tay mình không?', 'Can you see single grains of sand on your hand?') },
              { text: q('Cả ba mẫu', 'All three samples'), feedback: q('Con so từng mẫu với vạch 1 mm xem.', 'Compare each sample with the 1 mm bar.') }
            ],
            explain: q('Tế bào nấm men chỉ rộng khoảng 0,008 mm. Xếp hơn một trăm tế bào mới dài bằng vạch.', 'A yeast cell is only about 0.008 mm wide. It takes more than a hundred in a row to match the bar.')
          },
          {
            id: 'p6mm-p6',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picRoom(), alt: q('Nắng chiếu qua cửa sổ xuống bàn. Số 1: hộp có nắp trên bàn, ngoài vệt nắng. Số 2: bệ cửa sổ. Số 3: quyển vở trong vệt nắng. Số 4: giỏ giấy vụn dưới cửa sổ.', 'Sunlight falls through a window onto a table. 1: a box with a lid on the table, out of the sunbeam. 2: the windowsill. 3: a notebook in the sunbeam. 4: a basket of waste paper under the window.') },
            prompt: q('Con soi lá xong, trong phòng có nắng như hình. Con cất kính lúp ở chỗ nào?', 'You have finished looking at a leaf, and the sun shines into the room as shown. Where do you put the magnifier?'),
            options: [
              { text: q('Chỗ số 1', 'Place 1'), correct: true, feedback: q('Đúng rồi. Ở đó nắng không chiếu tới kính.', 'Right. Sunlight cannot reach the glass there.') },
              { text: q('Chỗ số 2', 'Place 2'), feedback: q('Buổi trưa, nắng chiếu vào đâu trước tiên?', 'At noon, what does the sun hit first?') },
              { text: q('Chỗ số 3', 'Place 3'), feedback: q('Con nhớ xem kính lúp làm gì với ánh nắng, và bên dưới nó là gì.', 'Think what a magnifier does to sunlight, and what lies under it.') },
              { text: q('Chỗ số 4', 'Place 4'), feedback: q('Kính lẫn trong giấy vụn thì dễ xước, và vệt nắng còn di chuyển.', 'Among scraps of paper it gets scratched, and the sunbeam moves.') }
            ],
            explain: q('Điểm nóng dưới kính lúp có thể làm giấy hay rèm bốc cháy, kể cả vào mùa đông.', 'The hot spot under a magnifier can set paper or curtains on fire, even in winter.')
          }
        ]
      },
      apply: {
        intro: q('Con chọn kính và giữ gìn kính trong những việc có thật.', 'Choose and look after these instruments in real situations.'),
        questions: [
          {
            id: 'p6mm-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picTools(), alt: q('Bốn dụng cụ: kính lúp đeo mắt, kính lúp cầm tay, kính hiển vi, điện thoại.', 'Four tools: a head-worn magnifier, a handheld magnifier, a microscope, a phone.') },
            prompt: q('Bác thợ sửa đồng hồ cầm nhíp một tay, tua vít một tay. Bác nên dùng loại nào để nhìn các bánh răng nhỏ?', 'A watchmaker holds tweezers in one hand and a screwdriver in the other. Which tool should be used to see the small gears?'),
            options: [
              { text: q('Kính lúp đeo mắt', 'Head-worn magnifier'), correct: true, feedback: q('Đúng rồi. Con đã nghĩ tới hai bàn tay của bác.', 'Right. You thought about both hands.') },
              { text: q('Kính lúp cầm tay', 'Handheld magnifier'), feedback: q('Bác còn tay nào để cầm kính không?', 'Is there a hand left to hold it?') },
              { text: q('Kính hiển vi', 'Microscope'), feedback: q('Dưới vật kính có đủ chỗ cho cả nhíp và tua vít không?', 'Is there room for tweezers and a screwdriver under the objective?') },
              { text: q('Kính lúp trên điện thoại', 'Phone magnifier'), feedback: q('Ai sẽ giữ chiếc điện thoại trong lúc bác làm?', 'Who will hold the phone during the work?') }
            ],
            explain: q('Bánh răng đồng hồ nhỏ nhưng mắt vẫn thấy được, nên kính lúp là đủ. Loại đeo mắt để trống hai tay.', 'Watch gears are small but visible, so a magnifier is enough. The head-worn kind leaves both hands free.')
          },
          {
            id: 'p6mm-a2',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picWipes(), alt: q('Bề mặt phóng to của bốn thứ: vạt áo có hạt bụi nhọn, giấy lau kính trắng mịn, đầu ngón tay có giọt dầu, báo cũ có sợi thô.', 'Enlarged surfaces of four things: a shirt with sharp grit, smooth white lens paper, a fingertip with drops of oil, old newspaper with rough fibres.') },
            prompt: q('Vật kính bị bám bụi. Con xem hình phóng to của bốn thứ. Con dùng thứ nào để lau?', 'The objective is dusty. Look at the four things enlarged. Which one do you wipe it with?'),
            options: [
              { text: q('Giấy lau kính', 'Lens paper'), correct: true, feedback: q('Đúng rồi. Con đã xem kĩ từng bề mặt.', 'Right. You looked closely at each surface.') },
              { text: q('Vạt áo', 'A shirt'), feedback: q('Những hạt nâu có góc nhọn kia sẽ làm gì mặt kính?', 'What will those sharp brown grains do to the glass?') },
              { text: q('Đầu ngón tay', 'A fingertip'), feedback: q('Những giọt vàng trên da sẽ để lại gì trên kính?', 'What will the yellow drops on the skin leave on the glass?') },
              { text: q('Báo cũ', 'Old newspaper'), feedback: q('Con so các sợi giấy này với ô bên trên nó.', 'Compare these fibres with the picture above.') }
            ],
            explain: q('Bụi cứng và sợi thô làm xước kính, dầu trên da làm kính mờ. Tay con cũng cần sạch và khô.', 'Hard grit and rough fibres scratch glass, and skin oil smears it. Your hands should be clean and dry too.')
          },
          {
            id: 'p6mm-a3',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picNumbers(), alt: q('Thị kính ghi 10x, vật kính ghi 40x, mắt đang nhìn vào.', 'The eyepiece says 10x, the objective says 40x, and an eye is looking in.') },
            prompt: q('Con đọc hai số ghi trên kính ở hình. Mẫu trông to hơn bao nhiêu lần?', 'Read the two numbers on the lenses. How many times bigger does the sample look?'),
            options: [
              { text: q('400 lần', '400 times'), correct: true, feedback: q('Đúng rồi.', 'Right.') },
              { text: q('50 lần', '50 times'), feedback: q('Con đã làm phép tính nào với hai số ấy?', 'Which operation did you use on the two numbers?') },
              { text: q('40 lần', '40 times'), feedback: q('Ánh sáng còn đi qua một kính nữa trước khi tới mắt.', 'The light passes through one more lens before it reaches your eye.') },
              { text: q('30 lần', '30 times'), feedback: q('Thêm một kính thì ảnh to lên hay nhỏ đi?', 'Does adding a lens make the picture bigger or smaller?') }
            ],
            explain: q('Vật kính phóng to 40 lần, rồi thị kính phóng to ảnh đó thêm 10 lần: 40 · 10 = 400.', 'The objective enlarges 40 times, then the eyepiece enlarges that picture 10 times: 40 · 10 = 400.')
          },
          {
            id: 'p6mm-a4',
            type: 'open',
            kind: 'explain',
            prompt: q('Em của con hỏi: “Sao không dùng kính lúp cho mọi thứ?” Con so sánh kính lúp với kính hiển vi về độ phóng to và loại mẫu.', 'Your little brother or sister asks: “Why not use a magnifier for everything?” Compare a magnifier and a microscope: how much they enlarge and what you look at.'),
            points: [
              q('Kính lúp: khoảng 3 đến 20 lần, cho vật nhỏ mắt còn thấy như con kiến, gân lá', 'Magnifier: about 3 to 20 times, for small things you can still see, like an ant'),
              q('Kính hiển vi: vài chục đến hàng nghìn lần, cho thứ mắt không thấy như tế bào', 'Microscope: tens to thousands of times, for things you cannot see, like cells')
            ],
            model: q('Kính lúp chỉ phóng to khoảng 3 đến 20 lần, hợp với vật nhỏ như con kiến hay gân lá, lại dễ mang theo. Tế bào nhỏ hơn nhiều nên phải dùng kính hiển vi, loại kính phóng to từ vài chục đến hàng nghìn lần.',
              'A magnifier enlarges only about 3 to 20 times. It suits small things like an ant or leaf veins, and it is easy to carry. Cells are far smaller, so they need a microscope, which enlarges tens to thousands of times.'),
            explain: q('Chọn kính theo kích thước của mẫu.', 'Choose the instrument by the size of the sample.')
          }
        ],
        mission: q('Ở trong nhà, con dùng kính lúp xem gân của một chiếc lá, rồi vẽ lại điều con thấy. Xong con cất kính vào hộp.',
          'Indoors, look at the veins of a leaf with a magnifier and draw what you see. Then put the magnifier back in its box.')
      },
      review: {
        cards: [
          { id: 'p6mm-r1', front: q('Tấm kính của kính lúp có hình dạng thế nào, phóng to được bao nhiêu?', 'What shape is the glass of a magnifier, and how much does it enlarge?'), back: q('Rìa mỏng hơn giữa. Phóng to khoảng 3 đến 20 lần.', 'Thinner at the edge than in the middle. It enlarges about 3 to 20 times.') },
          { id: 'p6mm-r2', front: q('Kính hiển vi có thị kính 10x, vật kính 4x phóng to bao nhiêu lần?', 'How much does a microscope with a 10x eyepiece and a 4x objective enlarge?'), back: q('10 · 4 = 40 lần.', '10 · 4 = 40 times.') },
          { id: 'p6mm-r3', front: q('Con di chuyển kính lúp thế nào để nhìn rõ?', 'How do you move a magnifier to get a clear view?'), back: q('Đặt gần sát vật, nhấc lên từ từ, thấy rõ thì dừng.', 'Start close to the object, lift slowly, stop when it is clear.') },
          { id: 'p6mm-r4', front: q('Ốc to và ốc nhỏ khác nhau thế nào?', 'How do the coarse and fine knobs differ?'), back: q('Ốc to đi nhanh, để tìm mẫu. Ốc nhỏ nhích từng chút, để ảnh nét.', 'The coarse knob moves fast, to find the sample. The fine knob moves a tiny bit, to sharpen.') },
          { id: 'p6mm-r5', front: q('Vì sao không để kính lúp ngoài nắng?', 'Why should a magnifier not be left in the sun?'), back: q('Nó gom nắng vào một điểm rất nóng, có thể gây cháy.', 'It gathers sunlight into a very hot spot that can start a fire.') },
          { id: 'p6mm-r6', front: q('Trong kính hiển vi, chữ F trông thế nào?', 'How does a letter F look in a microscope?'), back: q('Lộn ngược: trên thành dưới, trái thành phải.', 'Turned over: top becomes bottom, left becomes right.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
