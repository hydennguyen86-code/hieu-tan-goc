/* b6-organisms — Cơ thể sinh vật và tổ chức cơ thể đa bào
 * (KHTN 6, Chương VI Bài 22–23, Kết nối tri thức; trang 75–82).
 * Sources: Chương trình GDPT 2018 môn KHTN lớp 6.
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 * Facts checked on 2026-12-25:
 * - A cut white flower standing in coloured water takes the colour up through the xylem and shows it in the petals after a few hours:
 *   https://www.sciencebuddies.org/stem-activities/dyed-flowers-capillary-action (read as a search extract)
 * - Bare roots must not dry out in the sun; plant soon, into moist soil: https://extension.psu.edu/planting-bare-root-seedlings-in-spring ,
 *   https://dnr.maryland.gov/forests/Documents/Planting-Guide-Brochure.pdf (read as search extracts)
 * Drawings of cells and organs are sketches, not to scale.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#c2410c', RED = '#b91c1c';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* ---------- drawing helpers: every picture is 400 wide, VI letters 23, EN 18 ---------- */
  function P(d, fill, edge, sw) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (edge || 'none') + '" stroke-width="' + (sw || 3) + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
  function C(x, y, r, fill, edge, sw) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || 'none') + '" stroke="' + (edge || 'none') + '" stroke-width="' + (sw || 3) + '"/>'; }
  function E(x, y, a, b, fill, edge, sw) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + (fill || 'none') + '" stroke="' + (edge || 'none') + '" stroke-width="' + (sw || 3) + '"/>'; }
  function R(x, y, w, h, fill, edge, r, cls) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + fill + '" stroke="' + (edge || 'none') + '" stroke-width="3"/>'; }
  function T(x, y, vi, en, fill, gap) {   // gap = distance from the VI line down to the EN line
    function one(cls, dy, size, text, col) { return '<text' + cls + ' x="' + x + '" y="' + (y + dy) + '" text-anchor="middle" font-size="' + size + '" font-weight="800" fill="' + col + '">' + text + '</text>'; }
    if (!en) return one('', 0, 23, vi, fill || INK);
    return '<g class="bi-svg">' + one(' class="vi"', 0, 23, vi, fill || INK) + one(' class="en"', gap || 25, 18, en, MUTED) + '</g>';
  }
  function at(x, y, k, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + inner + '</g>'; }
  function card(h, inner, up) {   // up = how far the drawing is moved up
    if (up) { h -= up; inner = at(0, -up, 1, inner); }
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="14" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function arrow(x1, x2, y) { return P('M' + x1 + ',' + y + ' L' + x2 + ',' + y + ' M' + (x2 - 11) + ',' + (y - 9) + ' L' + x2 + ',' + y + ' L' + (x2 - 11) + ',' + (y + 9), null, MUTED, 5); }
  function floor(y) { return P('M24,' + y + ' L376,' + y, null, '#a8a29e', 4); }

  /* ---------- objects, each drawn around (0, 0) and placed with at() ---------- */
  function car() { return P('M-58,-18 L-42,-52 L30,-52 L52,-18 Z', '#bfdbfe', '#1e3a8a') + P('M-76,8 L-76,-10 Q-74,-20 -62,-20 L60,-20 Q76,-18 78,-4 L78,8 Z', '#ef4444', '#7f1d1d') + P('M-6,-50 L-6,-20', null, '#1e3a8a', 3) + C(-42, 10, 15, '#334155', INK) + C(-42, 10, 5, '#cbd5e1') + C(44, 10, 15, '#334155', INK) + C(44, 10, 5, '#cbd5e1') + C(-92, 2, 6, '#cbd5e1') + C(-106, -6, 9, '#cbd5e1') + C(-124, -18, 11, '#e2e8f0'); }
  function frog() { return E(-46, 4, 17, 28, '#22c55e', GREEN) + E(46, 4, 17, 28, '#22c55e', GREEN) + E(0, -8, 44, 38, '#4ade80', GREEN) + E(0, 6, 28, 22, '#dcfce7') + C(-20, -46, 13, '#4ade80', GREEN) + C(20, -46, 13, '#4ade80', GREEN) + C(-20, -47, 5, INK) + C(20, -47, 5, INK) + P('M-22,-20 Q0,-8 22,-20', null, GREEN, 3) + P('M-30,30 L-44,30 M-30,30 L-34,36 M-30,30 L-24,36 M30,30 L44,30 M30,30 L34,36 M30,30 L24,36', null, GREEN, 5); }
  function tadpole() { return P('M10,0 Q24,-10 34,0 Q44,10 54,0', null, '#334155', 5) + E(0, 0, 14, 10, '#475569', INK, 2) + C(-7, -3, 2, '#ffffff'); }
  function fly() { return E(-7, -8, 9, 5, '#e2e8f0', '#64748b', 2) + E(7, -8, 9, 5, '#e2e8f0', '#64748b', 2) + E(0, 0, 9, 6, '#334155', INK, 2); }
  function amoeba() { return P('M-60,6 Q-74,-18 -46,-22 Q-34,-50 -8,-34 Q12,-56 30,-32 Q66,-46 62,-20 Q58,-8 34,-6 Q26,4 38,12 Q70,16 58,34 Q38,44 20,30 Q0,54 -20,34 Q-58,42 -60,6 Z', '#bfdbfe', BLUE) + C(-16, -4, 12, '#2563eb', '#1e3a8a', 2) + C(10, 14, 4, '#93c5fd') + C(8, -20, 4, '#93c5fd') + C(-36, 14, 4, '#93c5fd') + C(-38, -8, 3, '#93c5fd'); }
  function rabbit() { return E(-12, -84, 9, 28, '#e7e5e4', '#57534e') + E(12, -84, 9, 28, '#e7e5e4', '#57534e') + E(0, -4, 36, 34, '#e7e5e4', '#57534e') + C(0, -46, 25, '#e7e5e4', '#57534e') + C(-9, -50, 3.5, INK) + C(9, -50, 3.5, INK) + E(0, -40, 4, 3, '#f472b6') + P('M0,-37 L0,-33 M-7,-30 Q0,-24 7,-30 M-12,-38 L-30,-42 M-12,-35 L-30,-32 M12,-38 L30,-42 M12,-35 L30,-32', null, '#57534e', 2) + E(-18, 28, 14, 7, '#fafaf9', '#57534e') + E(18, 28, 14, 7, '#fafaf9', '#57534e'); }
  function nerve(c) { return P('M0,0 L-24,-18 M-16,-12 L-28,-6 M0,0 L-22,18 M-13,11 L-14,24 M0,0 L-4,-28 M-3,-18 L9,-27 M0,0 L6,26 M0,0 L50,0 M50,0 L62,-10 M50,0 L64,1 M50,0 L62,11', null, c || '#7c3aed', 5) + C(0, 0, 13, '#c4b5fd', c || '#7c3aed') + C(0, 0, 5, '#6d28d9'); }
  function nerves() { return at(-46, -18, 0.8, nerve()) + at(26, -8, 0.8, nerve()) + at(-54, 32, 0.8, nerve()) + at(20, 38, 0.8, nerve()); }
  function brain() { return P('M-46,8 Q-60,-8 -46,-22 Q-44,-42 -22,-40 Q-6,-54 12,-42 Q36,-46 42,-24 Q60,-12 48,6 Q44,22 24,18 Q4,26 -12,18 Q-36,26 -46,8 Z', '#fda4af', '#9f1239') + P('M-30,-26 Q-16,-20 -22,-6 M-6,-40 Q-2,-24 -10,-12 M14,-30 Q28,-24 20,-10 M-32,6 Q-14,-2 -4,8 M10,4 Q24,-2 36,6', null, '#9f1239', 2.5) + P('M10,20 Q12,34 6,44', null, '#9f1239', 8); }
  function body(fill) { return C(0, -72, 20, fill || '#fde7d3', '#9a3412') + P('M-20,-48 L20,-48 Q30,-48 34,-36 L44,8 L34,12 L22,-16 L22,30 L18,86 L4,86 L0,36 L-4,86 L-18,86 L-22,30 L-22,-16 L-34,12 L-44,8 L-34,-36 Q-30,-48 -20,-48 Z', fill || '#fde7d3', '#9a3412'); }
  function nervousBody() { return body() + E(0, -76, 12, 9, '#7c3aed') + P('M0,-68 L0,20 M0,-38 L26,-32 L37,4 M0,-38 L-26,-32 L-37,4 M0,20 L10,34 L12,78 M0,20 L-10,34 L-12,78 M0,-18 L12,-12 M0,-18 L-12,-12', null, '#7c3aed', 3); }
  function child() { return C(0, -74, 20, '#fde7d3', '#9a3412') + P('M-20,-78 Q-18,-98 0,-97 Q18,-98 20,-78 Q0,-88 -20,-78 Z', '#292524', INK, 2) + C(-7, -73, 2.5, INK) + C(7, -73, 2.5, INK) + P('M-7,-65 Q0,-60 7,-65', null, '#9a3412', 2.5) + P('M-18,-50 L18,-50 L42,-22 L34,-12 L20,-24 L20,20 L-20,20 L-20,-24 L-34,-12 L-42,-22 Z', '#60a5fa', BLUE) + P('M-20,20 L20,20 L18,58 L4,58 L0,34 L-4,58 L-18,58 Z', '#475569', INK); }
  function leafy(x, y, k, flip) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -k : k) + ' ' + k + ')">' + P('M0,0 Q14,-26 46,-22 Q38,8 0,0 Z M0,0 Q20,-8 36,-16', '#4ade80', GREEN) + '</g>'; }
  function blossom(petal, edge, streak) { var s = ''; for (var i = 0; i < 6; i++) s += '<g transform="rotate(' + i * 60 + ')">' + E(0, -19, 10, 15, petal, edge, 2.5) + (streak ? P('M0,-10 L0,-30 M0,-18 L-5,-26 M0,-18 L5,-26', null, streak, 2.5) : '') + '</g>'; return s + C(0, 0, 9, '#facc15', '#a16207', 2.5); }
  function carrot() { return P('M-20,-2 Q0,-12 20,-2 Q14,40 0,74 Q-14,40 -20,-2 Z', '#fb923c', '#c2410c') + P('M-12,16 L-2,18 M2,34 L10,32 M-7,48 L0,50', null, '#c2410c', 2.5) + P('M0,-6 L0,-44 M-3,-6 L-20,-38 M3,-6 L20,-38', null, GREEN, 5); }
  function kohlrabi() { return P('M0,28 L0,60 M0,40 L-14,56 M0,40 L14,56', null, '#a16207', 5) + C(0, -2, 30, '#bbf7d0', GREEN) + P('M-14,-28 L-26,-40 M0,-32 L0,-38 M14,-28 L26,-40', null, GREEN, 5) + leafy(-24, -36, 0.7, true) + E(0, -42, 9, 13, '#4ade80', GREEN) + leafy(24, -36, 0.7); }
  function vase(x, y, water, flower) { return P('M' + (x - 24) + ',' + (y - 48) + ' L' + (x + 24) + ',' + (y - 48) + ' L' + (x + 20) + ',' + y + ' L' + (x - 20) + ',' + y + ' Z', water) + P('M' + x + ',' + (y - 6) + ' L' + x + ',' + (y - 104), null, GREEN, 6) + P('M' + (x - 28) + ',' + (y - 66) + ' L' + (x - 21) + ',' + y + ' L' + (x + 21) + ',' + y + ' L' + (x + 28) + ',' + (y - 66), null, '#475569', 4) + at(x, y - 128, 1, flower); }
  function lens(x, y, r, inner) { return C(x, y, r, '#ffffff', '#475569', 5) + inner; }
  function grid(x, y, n, m, w, h, fill, edge) { var s = ''; for (var i = 0; i < n; i++) for (var j = 0; j < m; j++) s += R(x + i * w, y + j * h, w, h, fill, edge, 4, 'cell') + C(x + i * w + w / 2, y + j * h + h / 2, 3.5, edge); return s; }
  function pin(x1, y1, x2, y2) { return P('M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2, null, MUTED, 2.5); }

  /* ---------- pictures ---------- */
  var picHook = card(206, floor(140) + at(136, 114, 1, car()) + at(312, 102, 1, frog()) + T(136, 168, 'ô tô', 'car') + T(312, 168, 'con ếch', 'frog'));
  var picLife = card(206, floor(146) + at(110, 108, 1, frog()) + at(196, 40, 1.2, fly()) + P('M240,146 Q232,96 300,92 Q372,90 374,146 Z', '#bae6fd', '#0284c7') + at(280, 116, 0.8, tadpole()) + at(312, 134, 0.7, tadpole()) + T(110, 174, 'con ếch', 'frog') + T(306, 174, 'nòng nọc', 'tadpoles'));
  var picAmoeba = card(214, lens(200, 82, 74, at(196, 84, 0.9, amoeba()) + E(256, 80, 8, 5, '#4ade80', GREEN, 2)) + T(200, 182, 'một tế bào', 'one cell'));
  var picRabbit = card(204, floor(140) + at(62, 108, 0.9, rabbit()) + lens(190, 70, 50, grid(158, 43, 4, 3, 16, 18, '#fed7aa', '#9a3412')) + lens(328, 70, 50, [48, 70, 92].map(function (y) { return P('M290,' + y + ' Q328,' + (y - 16) + ' 366,' + y + ' Q328,' + (y + 16) + ' 290,' + y + ' Z', '#fca5a5', '#b91c1c', 2.5) + E(328, y, 6, 3, '#7f1d1d'); }).join('')) + T(182, 170, 'tế bào da', 'skin cells') + T(321, 170, 'tế bào cơ', 'muscle cells'));
  var picTissue = card(206, R(88, 12, 224, 130, '#f5f3ff', '#7c3aed', 14) + at(200, 68, 1.12, nerves()) + T(200, 172, 'mô thần kinh', 'nervous tissue'));
  var picBrain = card(208, at(120, 82, 1.4, brain()) + pin(180, 74, 246, 74) + lens(302, 76, 56, at(300, 72, 0.6, nerves())) + T(120, 170, 'não', 'brain') + T(302, 162, 'mô', 'tissue'));
  var picSystem = card(226, at(96, 114, 1.05, nervousBody()) + pin(110, 34, 256, 47) + pin(100, 104, 222, 117) + pin(110, 172, 190, 185) + T(290, 42, 'não', 'brain') + T(300, 112, 'tuỷ sống', 'spinal cord') + T(294, 180, 'dây thần kinh', 'nerves'));
  function level(x, y, w, vi, en, inner) { return R(x, y, w, 126, '#ffffff', '#94a3b8', 12, 'lv-card') + inner + T(x + w / 2, y + 90, vi, en); }
  var picLevels = card(276, level(8, 8, 124, 'tế bào', 'cell', at(58, 44, 0.8, nerve())) + level(138, 8, 124, 'mô', 'tissue', at(198, 42, 0.55, nerves())) + level(268, 8, 124, 'cơ quan', 'organ', at(330, 46, 0.6, brain())) +
    level(20, 142, 176, 'hệ cơ quan', 'organ system', at(108, 178, 0.34, nervousBody())) + level(204, 142, 176, 'cơ thể', 'organism', at(292, 184, 0.38, child())));
  var picPlant = card(230, P('M0,124 L400,124 L400,216 Q400,230 386,230 L14,230 Q0,230 0,216 Z', '#e7d3b8') + P('M20,124 L190,124', null, '#92400e', 4) + P('M100,124 L98,160 L104,206 M99,140 L70,172 M99,140 L132,170 M84,157 L60,162 M116,155 L146,154 M101,176 L82,204 M102,184 L124,206', null, '#92400e', 5) + P('M100,124 L100,44', null, GREEN, 7) + leafy(100, 104, 1.1) + leafy(100, 92, 1.1, true) + leafy(100, 74, 0.9) + at(100, 38, 0.8, blossom('#f9a8d4', '#be185d')) +
    P('M176,20 L188,20 L188,116 L176,116 M176,132 L188,132 L188,212 L176,212', null, MUTED, 3) + T(296, 62, 'hệ chồi', 'shoot system', GREEN) + T(296, 166, 'hệ rễ', 'root system', '#78350f'));
  var picSlides = card(196, lens(108, 80, 68, grid(64, 44, 4, 3, 22, 24, '#fef08a', '#a16207')) + lens(292, 80, 68, grid(250, 32, 4, 1, 21, 13, '#e2e8f0', '#475569') + grid(250, 48, 6, 1, 14, 30, '#86efac', GREEN) + [[258, 90], [276, 96], [310, 92], [326, 98]].map(function (c) { return C(c[0], c[1], 8, '#bbf7d0', GREEN, 2); }).join('') + C(293, 96, 9, '#93c5fd', BLUE) + grid(250, 112, 4, 1, 21, 13, '#e2e8f0', '#475569')) + T(108, 180, 'A') + T(292, 180, 'B'));
  function skinCell(x, y) { return R(x - 34, y - 22, 68, 44, '#fed7aa', '#9a3412', 10) + C(x, y, 8, '#9a3412'); }
  var picSplit = card(256, at(80, 48, 0.62, amoeba()) + arrow(142, 194, 48) + at(248, 48, 0.5, amoeba()) + at(332, 48, 0.5, amoeba()) + T(118, 104, 'trùng biến hình', 'amoeba') + P('M14,138 L386,138', null, '#cbd5e1', 3) + skinCell(80, 174) + arrow(142, 194, 174) + T(290, 182, '?') + T(80, 220, 'tế bào da', 'skin cell'));
  var picDye = card(238, vase(104, 176, '#ef4444', blossom('#ffffff', '#64748b')) + arrow(176, 226, 90) + vase(300, 176, '#ef4444', blossom('#ffffff', '#64748b', '#ef4444')) + T(104, 206, 'lúc đầu', 'at first') + T(300, 206, 'vài giờ sau', 'hours later'));
  var picRoots = card(238, R(0, 92, 400, 86, '#d6b088') + at(108, 96, 1, carrot()) + at(292, 58, 1, kohlrabi()) + P('M10,92 L78,92 M140,92 L276,92 M308,92 L390,92', null, '#92400e', 4) + T(108, 206, 'cà rốt', 'carrot') + T(292, 206, 'su hào', 'kohlrabi'));
  var picAir = card(238, C(104, 56, 44, '#fde7d3', '#9a3412') + P('M84,98 L84,122 Q34,126 30,176 L30,224 L178,224 L178,176 Q174,126 124,122 L124,98', '#fde7d3', '#9a3412') + C(88, 46, 4, INK) + C(120, 46, 4, INK) + P('M104,48 L98,64 L110,64', null, '#9a3412', 3.5) + E(104, 80, 13, 6, '#be123c', '#881337') + P('M104,108 L104,154 M104,154 L84,166 M104,154 L124,166', null, '#64748b', 9) + P('M84,148 Q50,150 48,206 Q72,218 90,204 L90,172 Z M124,148 Q158,150 160,206 Q136,218 118,204 L118,172 Z', '#fda4af', '#be123c') +
    pin(114, 62, 252, 43) + pin(120, 80, 240, 97) + pin(110, 122, 218, 151) + pin(150, 186, 250, 205) + T(292, 36, 'mũi', 'nose') + T(292, 90, 'miệng', 'mouth') + T(292, 144, 'khí quản', 'trachea') + T(292, 198, 'phổi', 'lungs'));
  var picPot = card(196, floor(178) + P('M108,120 L200,120 L188,176 L120,176 Z', '#fb923c', '#9a3412') + P('M102,108 L206,108 L206,122 L102,122 Z', '#fdba74', '#9a3412') + P('M154,108 L154,46', null, GREEN, 7) + leafy(154, 96, 1.1) + leafy(154, 82, 1.1, true) + leafy(154, 66, 0.9) + at(154, 38, 0.75, blossom('#f9a8d4', '#be185d')) + P('M284,122 L352,122 L352,176 L284,176 Z M284,142 L250,112 L242,120 M352,130 Q386,134 352,166', '#60a5fa', BLUE, 5) + [[230, 124], [220, 138], [234, 142]].map(function (d) { return P('M' + d[0] + ',' + (d[1] - 6) + ' L' + (d[0] - 3) + ',' + (d[1] + 4), null, '#0284c7', 4); }).join(''));
  var picSum = card(212, lens(104, 78, 66, at(104, 80, 0.85, amoeba())) + P('M200,16 L200,196', null, '#cbd5e1', 4) + at(296, 114, 0.9, rabbit()) + T(100, 176, 'một tế bào', 'one cell', BLUE) + T(300, 176, 'nhiều tế bào', 'many cells', GREEN));

  KL.registerLesson({
    id: 'b6-organisms',
    version: 2,
    minutes: 30,
    summary: q('Vì sao con ếch là vật sống còn ô tô thì không, và nhiều tế bào ghép thành một cơ thể như thế nào?',
      'Why is a frog alive while a car is not, and how do many cells build one body?'),

    terms: [
      { vi: 'cơ thể đơn bào', en: 'unicellular organism', note: q('cơ thể chỉ có một tế bào, tế bào ấy tự làm mọi việc sống', 'a body of just one cell, which does every life task itself') },
      { vi: 'cơ thể đa bào', en: 'multicellular organism', note: q('cơ thể có nhiều tế bào, mỗi loại lo một việc và phối hợp với nhau', 'a body of many cells; each kind has its own job and they work together') },
      { vi: 'mô', en: 'tissue', note: q('nhóm tế bào liên kết với nhau, cùng làm một việc', 'a group of linked cells doing the same job') },
      { vi: 'cơ quan / hệ cơ quan', en: 'organ / organ system', note: q('nhiều mô họp thành cơ quan; nhiều cơ quan cùng lo một việc họp thành hệ cơ quan', 'tissues make up an organ; organs sharing one task make up an organ system') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Cơ thể sinh vật', en: 'Living organisms' }, url: 'https://www.youtube.com/watch?v=QGOPsdH9n6o' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Tổ chức cơ thể đa bào', en: 'Multicellular organisation' }, url: 'https://www.youtube.com/watch?v=kyojOod-DwY' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Từ tế bào đến cơ thể', en: 'From cells to organisms' }, url: 'https://www.youtube.com/watch?v=2IaFsUBn-kc' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Unicellular vs multicellular organisms kids (tiếng Anh)', 'Unicellular vs multicellular (English)'), url: search('unicellular vs multicellular organisms for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Levels of organization cells tissues organs (tiếng Anh)', 'Levels of organisation (English)'), url: search('levels of organization cell tissue organ system organism kids') }
    ],

    steps: {
      hook: {
        scenario: q('Ô tô chạy thì lấy oxygen vào để đốt xăng rồi thải khí ra. Con ếch cũng lấy oxygen vào và thải khí ra.', 'A running car takes in oxygen to burn petrol and lets out waste gas. A frog also takes in oxygen and lets out waste gas.'),
        figure: { svg: picHook, alt: q('Chiếc ô tô đang nhả khói đứng cạnh một con ếch.', 'A car puffing out exhaust next to a frog.') },
        text: q('Nghe thì giống nhau, vậy mà ai cũng biết chỉ con ếch là vật sống.', 'They sound alike, yet everybody knows that only the frog is alive.'),
        prompt: q('Điều gì có ở con ếch mà không có ở ô tô?', 'What does the frog have that the car does not?'),
        options: [
          { text: q('Con ếch di chuyển từ nơi này sang nơi khác', 'The frog moves from place to place') },
          { text: q('Con ếch lớn dần lên và sinh ra ếch con', 'The frog grows and has young frogs') },
          { text: q('Con ếch dùng oxygen lấy từ không khí', 'The frog uses oxygen from the air') }
        ],
        answer: 1,
        reveal: q('Ô tô cũng di chuyển và dùng oxygen, nhưng không tự lớn lên, không sinh ra ô tô con. Đốt xăng trong máy cũng không phải là hô hấp.', 'A car also moves and uses oxygen, but it never grows or has baby cars. And burning petrol in an engine is not respiration.')
      },

      explore: {
        intro: q('Mỗi bộ có năm thẻ hình lấy từ một cây. Con xếp từ phần nhỏ nhất đến cả cây rồi bấm Kiểm tra. Tên từng cấp sẽ hiện sau đó.', 'Each set has five picture cards from one plant. Put them in order from the smallest part to the whole plant, then tap Check. The name of each level appears afterwards.'),
        widget: 'b6-organisms/level-order',
        tasks: [
          { id: 'start-order', auto: true, text: q('Đặt đúng hai thẻ nhỏ nhất ngay lần Kiểm tra đầu của một bộ.', 'Place the two smallest cards correctly at the first Check of a set.') },
          { id: 'full-order', auto: true, text: q('Xếp đúng cả năm thẻ của một bộ mà không sai lần nào.', 'Order all five cards of one set without a single miss.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Một tế bào hay nhiều tế bào?', 'One cell or many?'),
            items: [
              { svg: picLife, alt: q('Con ếch nhìn con ruồi, bên cạnh là vũng nước có hai con nòng nọc.', 'A frog watching a fly, next to a pool with two tadpoles.'), text: q('Cơ thể sống biết lấy thức ăn, hô hấp, thải chất thải, lớn lên, phản ứng và sinh sản.', 'A living body feeds, respires, gets rid of waste, grows, responds and reproduces.') },
              { svg: picAmoeba, alt: q('Trùng biến hình nhìn qua kính hiển vi, đang vươn ra ôm một hạt thức ăn.', 'An amoeba under a microscope, reaching around a bit of food.'), text: q('Trùng biến hình chỉ có một tế bào, và tế bào ấy tự làm mọi việc sống.', 'An amoeba has only one cell, and that cell does every life task itself.') },
              { svg: picRabbit, alt: q('Con thỏ và hai vòng kính: một vòng có các tế bào da, một vòng có các tế bào cơ.', 'A rabbit and two lens circles: skin cells in one, muscle cells in the other.'), text: q('Con thỏ là cơ thể đa bào: nhiều loại tế bào, mỗi loại lo một việc.', 'A rabbit is multicellular: many kinds of cells, each with its own job.') }
            ]
          },
          {
            type: 'chain',
            title: q('Tế bào ghép thành cơ thể thế nào?', 'How do cells build a body?'),
            items: [
              { svg: picTissue, alt: q('Bốn tế bào thần kinh có nhiều nhánh nằm cạnh nhau.', 'Four nerve cells with many branches lying side by side.'), text: q('Nhóm tế bào liên kết với nhau, cùng làm một việc, gọi là mô.', 'A group of linked cells doing the same job is called a tissue.') },
              { svg: picBrain, alt: q('Bộ não và một vòng kính phóng to mô bên trong.', 'A brain and a lens circle showing the tissue inside.'), text: q('Nhiều mô họp lại thành một cơ quan, như não.', 'Several tissues make up an organ, such as the brain.') },
              { svg: picSystem, alt: q('Hình người có não, tuỷ sống và các dây thần kinh.', 'A human figure with the brain, spinal cord and nerves.'), text: q('Các cơ quan cùng lo một việc sống họp thành một hệ cơ quan, như hệ thần kinh.', 'Organs that share one life task make up an organ system, such as the nervous system.') },
              { svg: picLevels, alt: q('Năm thẻ: tế bào thần kinh, mô thần kinh, não, hệ thần kinh, một bạn nhỏ.', 'Five cards: a nerve cell, nervous tissue, the brain, the nervous system, a child.'), text: q('Đó là năm cấp tổ chức của cơ thể đa bào, cấp sau do cấp trước ghép lại.', 'These are the five levels of a multicellular body; each level is built from the one before.') },
              { svg: picPlant, alt: q('Cây hoa: phần trên mặt đất ghi hệ chồi, phần dưới ghi hệ rễ.', 'A flowering plant: the part above ground is marked shoot system, the part below root system.'), text: q('Cây có hệ rễ hút nước, và hệ chồi gồm thân, lá, hoa, quả.', 'A plant has a root system that takes in water, and a shoot system of stem, leaves, flowers and fruit.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('**“Con nào nhỏ thì là đơn bào.”** Chưa đúng. Con kiến nhỏ xíu vẫn có rất nhiều tế bào. Muốn biết thì xem cơ thể có mấy tế bào, đừng nhìn kích cỡ.', '**“Small animals are unicellular.”** Not so. A tiny ant still has a great many cells. Look at the number of cells, not at the size.') },
          {
            type: 'check',
            question: {
              id: 'b6or-w1', type: 'mcq', kind: 'explain',
              figure: { svg: picSlides, alt: q('A: các ô chữ nhật vàng xếp khít. B: hàng ô dẹt, hàng ô cao màu xanh, vài hạt tròn, rồi lại hàng ô dẹt.', 'A: yellow rectangles packed together. B: a row of flat boxes, a row of tall green ones, a few round ones, then flat boxes again.') },
              prompt: q('Hai tiêu bản lấy từ một cây hành: A là lớp vỏ mỏng, B là lát cắt ngang lá. Theo hình, tiêu bản nào chỉ có một loại mô?', 'Two slides from one onion plant: A is a thin skin, B is a slice across a leaf. Judging by the picture, which slide has only one kind of tissue?'),
              options: [
                { text: q('Tiêu bản A', 'Slide A'), correct: true, feedback: q('Con nhìn đúng: mọi tế bào ở đó cùng một kiểu và cùng che chở cho cây.', 'You saw it: all the cells there are of one kind and all cover the plant.') },
                { text: q('Tiêu bản B', 'Slide B'), feedback: q('Con đếm xem trong vòng tròn này có mấy kiểu tế bào khác nhau.', 'Count how many different kinds of cells there are in this circle.') },
                { text: q('Cả hai', 'Both slides'), feedback: q('Hai vòng tròn trông khác nhau ở chỗ nào? Con so các kiểu tế bào.', 'How do the two circles differ? Compare the kinds of cells.') }
              ],
              explain: q('Lát cắt ngang lá có nhiều mô xếp cùng nhau, vì lá là một cơ quan.', 'A slice across a leaf shows several tissues together, because a leaf is an organ.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'b6or-w2', type: 'mcq', kind: 'predict',
              prompt: q('Sâu ăn trụi lá trên một cây cam. Rễ vẫn lành, đất vẫn ẩm. Nếu lá không mọc lại, mấy tháng sau phần nào của cây yếu đi?', 'Caterpillars strip all the leaves off an orange tree. The roots are fine and the soil is moist. If no leaves grow back, which part is weaker months later?'),
              options: [
                { text: q('Cả cây, kể cả bộ rễ', 'The whole tree, roots too'), correct: true, feedback: q('Lá làm ra thức ăn cho cả cây. Mất lá thì rễ cũng thiếu ăn.', 'Leaves make food for the whole tree. Without them the roots go hungry too.') },
                { text: q('Chỉ những cành trụi lá', 'Only the bare branches'), feedback: q('Con nghĩ xem lá làm ra thứ gì, và những phần nào của cây cần thứ ấy.', 'Think of what leaves make, and which parts of the tree need it.') },
                { text: q('Không phần nào yếu đi', 'No part gets weaker'), feedback: q('Rễ cho cây nước và chất khoáng. Còn thức ăn thì cây lấy từ đâu?', 'Roots give water and minerals. Where does the tree get its food?') }
              ],
              explain: q('Các cơ quan của cây nuôi lẫn nhau: rễ gửi nước lên, lá gửi thức ăn xuống.', 'The organs of a plant feed one another: roots send water up, leaves send food down.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picSum, alt: q('Bên trái: trùng biến hình, một tế bào. Bên phải: con thỏ, nhiều tế bào.', 'Left: an amoeba, one cell. Right: a rabbit, many cells.') },
        keyPoints: [
          { svg: picSum, alt: q('Trùng biến hình và con thỏ.', 'An amoeba and a rabbit.'), text: q('Đơn bào: một tế bào làm hết. Đa bào: nhiều tế bào chia việc.', 'Unicellular: one cell does all. Multicellular: cells share the work.') },
          { svg: picLevels, alt: q('Năm thẻ cấp tổ chức.', 'Five cards of the levels.'), text: q('Tế bào → mô → cơ quan → hệ cơ quan → cơ thể.', 'Cell → tissue → organ → organ system → organism.') },
          { svg: picPlant, alt: q('Hệ rễ và hệ chồi của cây.', 'The root and shoot systems of a plant.'), text: q('Các cơ quan phối hợp: một phần hỏng, phần khác cũng bị ảnh hưởng.', 'Organs work together: when one fails, others suffer too.') }
        ],
        links: [
          { lesson: 'b6-cells', note: q('Ở bài Tế bào, con đã biết mọi cơ thể đều được xây từ tế bào.', 'In Cells you saw that every living body is built from cells.') },
          { lesson: 'b6-cell-division', note: q('Bài Sự lớn lên và sinh sản của tế bào cho biết các tế bào mới từ đâu mà có.', 'The lesson on cell growth and division tells where new cells come from.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b6or-p1', type: 'mcq', kind: 'explain',
            prompt: q('Rắc men nở vào nước đường ấm rồi soi kính. Các tế bào men sống rời nhau, tế bào nào cũng tự lấy đường và sinh tế bào mới. Hiểu thế nào là đúng?', 'Sprinkle baker’s yeast into warm sugar water and look through a microscope. The yeast cells live apart; each takes in sugar and makes new cells by itself. What does this mean?'),
            options: [
              { text: q('Mỗi tế bào men là một cơ thể', 'Each yeast cell is one organism'), correct: true, feedback: q('Một mình nó lo đủ mọi việc sống, nên men là sinh vật đơn bào.', 'It manages every life task alone, so yeast is unicellular.') },
              { text: q('Các tế bào men họp thành một mô', 'The yeast cells make up a tissue'), feedback: q('Tế bào trong một mô liên kết với nhau. Con đọc lại xem các tế bào men sống thế nào.', 'Cells of a tissue are linked. Read again how the yeast cells live.') },
              { text: q('Cả gói men là một cơ thể đa bào', 'The whole packet is one organism'), feedback: q('Nếu chia gói men làm đôi, mỗi nửa có còn sống tiếp được không?', 'If you split the packet in two, can each half go on living?') },
              { text: q('Men chỉ là bột khô, không sống', 'Yeast is dry powder, not alive'), feedback: q('Con xem các tế bào men làm được những việc gì trong nước đường.', 'Look at what the yeast cells can do in the sugar water.') }
            ],
            explain: q('Một tế bào tự sống được trọn vẹn thì tế bào ấy chính là cơ thể.', 'When one cell can live a full life by itself, that cell is the organism.')
          },
          {
            id: 'b6or-p2', type: 'mcq', kind: 'connect',
            figure: { svg: picSplit, alt: q('Trên: một trùng biến hình phân chia thành hai trùng biến hình. Dưới: một tế bào da, mũi tên và dấu hỏi.', 'Top: one amoeba divides into two amoebas. Bottom: a skin cell, an arrow and a question mark.') },
            prompt: q('Trùng biến hình phân chia thì có hai cơ thể mới. Một tế bào trên da tay con cũng phân chia thì được gì?', 'When an amoeba divides, there are two new organisms. A cell in the skin of your hand divides too. What do we get?'),
            options: [
              { text: q('Thêm một tế bào cho cơ thể con', 'One more cell for your body'), correct: true, feedback: q('Hai tế bào da vẫn cùng nằm trong một cơ thể, giúp da lớn lên hoặc liền lại.', 'Both skin cells stay in the same body and help the skin grow or heal.') },
              { text: q('Thêm một cơ thể mới, tí hon', 'One more organism, a tiny one'), feedback: q('Tế bào da tách riêng ra có tự kiếm ăn được như trùng biến hình không?', 'Could a skin cell on its own find food as an amoeba does?') },
              { text: q('Một tế bào da to gấp đôi', 'One skin cell twice the size'), feedback: q('Con nhớ lại bài về tế bào: phân chia xong thì số tế bào thay đổi ra sao?', 'Recall the lesson on cells: how does the number of cells change after division?') },
              { text: q('Hai nửa tế bào, rồi cùng chết', 'Two half cells that both die'), feedback: q('Mỗi tế bào con đều có đủ nhân và tế bào chất. Con nghĩ lại nhé.', 'Each new cell has its own nucleus and cytoplasm. Think again.') }
            ],
            explain: q('Với sinh vật đơn bào, phân chia là sinh sản. Với cơ thể đa bào, phân chia giúp cơ thể lớn lên và thay tế bào cũ.', 'For a unicellular organism, dividing is reproducing. In a multicellular body, it helps the body grow and replaces old cells.')
          },
          {
            id: 'b6or-p3', type: 'mcq', kind: 'find-error',
            prompt: q('An nói: “Dạ dày có nhiều tế bào cơ để co bóp. Vậy dạ dày là mô cơ.” An quên điều gì?', 'An says: “The stomach has many muscle cells to squeeze food. So the stomach is muscle tissue.” What did An forget?'),
            options: [
              { text: q('Dạ dày còn có những mô khác', 'The stomach has other tissues too'), correct: true, feedback: q('Ví dụ lớp lót trong lòng dạ dày tiết ra dịch tiêu hoá, không phải mô cơ.', 'For example, the inner lining makes digestive juice; it is not muscle tissue.') },
              { text: q('Dạ dày chỉ là một tế bào lớn', 'The stomach is just one big cell'), feedback: q('Chính An cũng nói trong đó có nhiều tế bào.', 'An already said it holds many cells.') },
              { text: q('Dạ dày là cả hệ tiêu hoá', 'The stomach is the digestive system'), feedback: q('Thức ăn còn đi qua những chỗ nào nữa, trước và sau dạ dày?', 'Which other places does food pass through before and after the stomach?') },
              { text: q('Dạ dày không hề có tế bào cơ', 'The stomach has no muscle cells'), feedback: q('Nếu vậy thì cái gì làm dạ dày co bóp?', 'Then what would make the stomach squeeze?') }
            ],
            explain: q('Dạ dày do nhiều mô họp lại nên là một cơ quan. Mô cơ chỉ là một phần của nó.', 'Several tissues make up the stomach, so it is an organ. Muscle tissue is only one part of it.')
          },
          {
            id: 'b6or-p4', type: 'mcq', kind: 'what-if',
            figure: { svg: picDye, alt: q('Lúc đầu: bông hoa trắng cắm trong cốc nước đỏ. Vài giờ sau: cánh hoa có những vệt đỏ.', 'At first: a white flower in a glass of red water. Hours later: red streaks on the petals.') },
            prompt: q('Trong cuống hoa có mô làm thành những ống nhỏ dẫn nước lên. Nếu các ống này bị bịt kín trước khi cắm vào nước đỏ thì vài hôm sau bông hoa thế nào?', 'The flower stalk has a tissue of tiny tubes that carry water up. If these tubes were blocked before the flower went into the red water, what would it be like a few days later?'),
            options: [
              { text: q('Cánh vẫn trắng, hoa héo sớm', 'Petals still white, soon wilted'), correct: true, feedback: q('Nước đỏ không lên được, nên cánh không đổi màu mà cũng thiếu nước.', 'The red water cannot rise, so the petals keep their colour but lack water.') },
              { text: q('Cánh vẫn trắng, hoa tươi lâu', 'Petals still white, fresh for long'), feedback: q('Con đoán đúng màu. Còn cánh hoa lấy nước từ đâu để tươi?', 'You have the colour right. Where would the petals get water to stay fresh?') },
              { text: q('Cánh đỏ dần, hoa vẫn tươi', 'Petals turn red and stay fresh'), feedback: q('Màu đỏ đi theo nước. Lúc này nước còn đường đi lên không?', 'The red travels with the water. Is there still a way up?') },
              { text: q('Cánh đỏ dần, rồi hoa héo', 'Petals turn red, then wilt'), feedback: q('Muốn cánh có màu đỏ thì phải có thứ gì chở màu lên tới đó?', 'What has to bring the red colour up to the petals?') }
            ],
            explain: q('Một mô ngừng làm việc thì cơ quan ở xa cũng bị ảnh hưởng.', 'When one tissue stops working, an organ far away suffers too.')
          },
          {
            id: 'b6or-p5', type: 'mcq', kind: 'explain',
            figure: { svg: picRoots, alt: q('Củ cà rốt nằm dưới mặt đất. Củ su hào nằm trên mặt đất, rễ nhỏ ở dưới.', 'A carrot sits below ground. A kohlrabi sits above ground, with thin roots below.') },
            prompt: q('Củ cà rốt là rễ phình to. Củ su hào là thân phình to. Hai củ lần lượt thuộc hệ cơ quan nào của cây?', 'A carrot is a swollen root. A kohlrabi is a swollen stem. Which organ system does each belong to, in that order?'),
            options: [
              { text: q('Hệ rễ, rồi hệ chồi', 'Root system, then shoot system'), correct: true, feedback: q('Con đã dựa vào cơ quan, không dựa vào cái tên “củ”.', 'You went by the organ, not by how we use it in the kitchen.') },
              { text: q('Hệ chồi, rồi hệ rễ', 'Shoot system, then root system'), feedback: q('Con đọc lại thứ tự: củ nào được nhắc trước?', 'Read the order again: which one comes first?') },
              { text: q('Cả hai đều thuộc hệ rễ', 'Both belong to the root system'), feedback: q('Con nhìn hình xem củ nào mang lá và nằm trên mặt đất.', 'Look at the picture: which one carries leaves above the ground?') },
              { text: q('Cả hai đều thuộc hệ chồi', 'Both belong to the shoot system'), feedback: q('Con nhìn hình xem củ nào cắm sâu trong đất để hút nước.', 'Look at the picture: which one goes deep into the soil and takes in water?') }
            ],
            explain: q('Hệ chồi gồm cả thân, dù thân có phình to thành củ.', 'The stem always belongs to the shoot system, even when it swells up.')
          },
          {
            id: 'b6or-p6', type: 'mcq', kind: 'predict',
            prompt: q('Khi con chạy, thay đổi lan từ cấp nhỏ lên. Con xếp: (1) tim bơm mạnh; (2) một tế bào cơ tim co mạnh; (3) máu đi khắp người nhanh hơn; (4) cả mảng cơ tim co mạnh.', 'When you run, a change spreads from the smallest level up. Put in order: (1) the heart pumps hard; (2) one heart muscle cell squeezes hard; (3) blood goes round faster; (4) a sheet of heart muscle squeezes hard.'),
            options: [
              { text: q('(2) → (4) → (1) → (3)', '(2) → (4) → (1) → (3)'), correct: true, feedback: q('Tế bào đổi, mô đổi theo, rồi tới cơ quan và cả hệ.', 'The cell changes, then the tissue, then the organ and the whole system.') },
              { text: q('(4) → (2) → (1) → (3)', '(4) → (2) → (1) → (3)'), feedback: q('Mảng cơ do những gì ghép lại? Con xem lại hai bước đầu.', 'What is a sheet of muscle made of? Check the first two steps.') },
              { text: q('(2) → (1) → (4) → (3)', '(2) → (1) → (4) → (3)'), feedback: q('Tim bơm được là nhờ phần nào của nó co lại? Con xem lại hai bước giữa.', 'Which part of the heart has to squeeze for it to pump? Check the two middle steps.') },
              { text: q('(3) → (1) → (4) → (2)', '(3) → (1) → (4) → (2)'), feedback: q('Con đang đi từ cấp lớn xuống. Đề bài đi theo chiều nào?', 'You are going down from the largest level. Which way does the question go?') }
            ],
            explain: q('Mỗi cấp do cấp nhỏ hơn ghép lại, nên thay đổi ở tế bào có thể lan ra cả cơ thể.', 'Each level is built from the smaller one, so a change in the cells can reach the whole body.')
          }
        ]
      },

      apply: {
        intro: q('Con dùng điều vừa học để hiểu cơ thể mình và chăm cây trong nhà.', 'Use what you have learned to understand your own body and to look after a plant at home.'),
        figure: { svg: picPot, alt: q('Chậu hoa và bình tưới nước.', 'A potted flower and a watering can.') },
        mission: q('Con chọn một chậu cây ở nhà, chỉ ra ba cơ quan của nó, rồi ghi hai việc con làm trong tuần này để cây sống khoẻ.', 'Choose a potted plant at home, point out three of its organs, and write down two things you will do this week to keep it healthy.'),
        questions: [
          {
            id: 'b6or-a1', type: 'mcq', kind: 'real-world',
            figure: { svg: picAir, alt: q('Hình người có ghi mũi, miệng, khí quản và phổi.', 'A human figure with the nose, mouth, trachea and lungs marked.') },
            prompt: q('Hôm bị nghẹt mũi, con ngậm miệng nhai cơm thì thấy thiếu hơi, phải ngừng nhai để thở. Vì sao?', 'On a day with a blocked nose, you chew with your mouth closed and run short of breath, so you stop chewing to breathe. Why?'),
            options: [
              { text: q('Miệng đang phải thở thay cho mũi', 'The mouth has to breathe for the nose'), correct: true, feedback: q('Miệng vừa lo việc ăn, vừa giúp việc thở, nên con không làm hai việc cùng lúc được.', 'The mouth is needed for eating and for breathing, so you cannot do both at once.') },
              { text: q('Phổi nghỉ làm việc trong lúc nhai', 'The lungs stop working while you chew'), feedback: q('Những hôm mũi thông, con vẫn vừa nhai vừa thở được mà.', 'On other days you can chew and breathe at the same time.') },
              { text: q('Cơm đi nhầm vào phổi nên bị đầy', 'Rice gets into the lungs, fills them'), feedback: q('Con thở lại được ngay khi mở miệng. Vậy phổi có bị đầy không?', 'You can breathe again as soon as you open your mouth. Are the lungs full, then?') },
              { text: q('Dạ dày lấy hết oxygen của phổi', 'The stomach takes the lungs’ oxygen'), feedback: q('Con nhìn hình xem không khí vào cơ thể bằng những lối nào.', 'Look at the picture: by which ways can air enter the body?') }
            ],
            explain: q('Các cơ quan giúp đỡ nhau, nên mũi gặp chuyện thì việc ăn cũng khó theo. Nếu khó thở, con nói với người lớn ngay.', 'Organs help one another, so trouble in the nose makes eating harder too. If it is ever hard to breathe, tell a grown-up at once.')
          },
          {
            id: 'b6or-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Em nhỏ vừa nhổ một cây hoa lên để xem rễ. Trời đang nắng gắt, cây vẫn còn tươi. Muốn cứu cây, con làm gì trước?', 'A younger child has just pulled up a flower to see its roots. The sun is hot and the plant is still fresh. What do you do first to save it?'),
            options: [
              { text: q('Trồng lại ngay rồi tưới nước', 'Replant it now and water it'), correct: true, feedback: q('Rễ được vùi trong đất ẩm sớm thì cây còn hút được nước. Che bớt nắng vài hôm thì càng tốt.', 'With its roots back in moist soil soon, the plant can still drink. Shade for a few days helps too.') },
              { text: q('Phơi rễ cho khô rồi trồng lại', 'Dry the roots, then replant it'), feedback: q('Rễ khô thì có còn hút được nước không?', 'Can dried-out roots still take in water?') },
              { text: q('Cắt hết rễ cho cây đỡ nặng', 'Cut the roots off to make it light'), feedback: q('Con nhớ xem rễ làm việc gì cho cả cây.', 'Remember what the roots do for the whole plant.') },
              { text: q('Để trên sân, chiều mát mới trồng', 'Leave it out and replant at dusk'), feedback: q('Từ giờ đến chiều, lá vẫn mất nước. Cây lấy nước ở đâu để bù?', 'Until dusk the leaves keep losing water. Where would the plant get more?') }
            ],
            explain: q('Cây là cơ thể sống. Rễ rời đất càng lâu thì cả cây càng thiếu nước.', 'A plant is a living body. The longer its roots are out of the soil, the thirstier the whole plant gets.')
          },
          {
            id: 'b6or-a3', type: 'open', kind: 'real-world',
            prompt: q('Con chọn một cơ thể đơn bào và một cơ thể đa bào. Nếu tách riêng một tế bào của mỗi bên, tế bào nào tự sống tiếp được? Vì sao?', 'Choose one unicellular and one multicellular organism. If you took a single cell of each, which one could go on living by itself? Why?'),
            points: [
              q('Nêu đúng một cơ thể đơn bào, ví dụ trùng biến hình, men nở, vi khuẩn', 'Names a real unicellular organism, such as an amoeba, yeast or a bacterium'),
              q('Nêu đúng một cơ thể đa bào, ví dụ con thỏ, cây cam, con người', 'Names a real multicellular organism, such as a rabbit, an orange tree or a human'),
              q('Giải thích: tế bào đơn bào tự làm mọi việc; tế bào của cơ thể đa bào cần nhau', 'Explains: the single cell does everything itself; a cell of a many-celled body needs the others')
            ],
            model: q('Con chọn trùng biến hình và con thỏ. Trùng biến hình vốn chỉ có một tế bào nên vẫn sống tiếp. Tế bào cơ của thỏ chỉ quen co lại, còn thức ăn và oxygen thì nhờ nơi khác đưa tới, nên tách ra là sớm chết.', 'I choose an amoeba and a rabbit. The amoeba is only one cell anyway, so it lives on. A rabbit’s muscle cell only squeezes; food and oxygen are brought to it, so on its own it soon dies.'),
            explain: q('Chia việc giúp cơ thể đa bào làm được nhiều hơn, nhưng các tế bào phải cần đến nhau.', 'Sharing the work lets a multicellular body do more, but its cells depend on one another.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-or-live', front: q('Kể những quá trình sống cơ bản của một cơ thể.', 'Name the basic life processes of a living body.'), back: q('Dinh dưỡng, hô hấp, bài tiết, sinh trưởng, cảm ứng và vận động, sinh sản.', 'Feeding, respiring, removing waste, growing, responding and moving, reproducing.'), figure: { svg: picLife, alt: q('Con ếch, con ruồi và nòng nọc.', 'A frog, a fly and tadpoles.') } },
          { id: 'r-or-uni', front: q('Cơ thể đơn bào khác cơ thể đa bào ở điểm nào?', 'How do unicellular and multicellular organisms differ?'), back: q('Đơn bào có một tế bào, tự làm mọi việc sống. Đa bào có nhiều tế bào, chia việc và phối hợp với nhau.', 'Unicellular: one cell that does everything. Multicellular: many cells that share the work.'), figure: { svg: picSum, alt: q('Trùng biến hình và con thỏ.', 'An amoeba and a rabbit.') } },
          { id: 'r-or-5lv', front: q('Kể năm cấp tổ chức của cơ thể đa bào, từ nhỏ đến lớn.', 'Name the five levels of a multicellular body, smallest first.'), back: q('Tế bào → mô → cơ quan → hệ cơ quan → cơ thể.', 'Cell → tissue → organ → organ system → organism.'), figure: { svg: picLevels, alt: q('Năm thẻ cấp tổ chức.', 'Five cards of the levels.') } },
          { id: 'r-or-plant', front: q('Cây có hoa có hai hệ cơ quan nào? Mỗi hệ gồm những gì?', 'Which two organ systems does a flowering plant have, and what is in each?'), back: q('Hệ rễ gồm các rễ. Hệ chồi gồm thân, lá, hoa, quả.', 'The root system: the roots. The shoot system: stem, leaves, flowers and fruit.'), figure: { svg: picPlant, alt: q('Hệ rễ và hệ chồi của cây.', 'The root and shoot systems of a plant.') } },
          { id: 'r-or-resp', front: q('Hệ hô hấp của người gồm những cơ quan chính nào, làm việc gì?', 'What are the main organs of the human respiratory system, and what is its job?'), back: q('Mũi, khí quản và phổi; lấy oxygen vào, thải carbon dioxide ra.', 'The nose, trachea and lungs; they take in oxygen and let out carbon dioxide.'), figure: { svg: picAir, alt: q('Mũi, miệng, khí quản và phổi.', 'The nose, mouth, trachea and lungs.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
