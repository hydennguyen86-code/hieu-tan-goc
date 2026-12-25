/* b6-bacteria — Vi khuẩn
 * (KHTN 6, Chương VII Bài 27, Kết nối tri thức; trang 92–97).
 * Sources: Chương trình GDPT 2018 môn KHTN lớp 6.
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 * Facts checked on 2026-12-25:
 * - Most microbes are harmless or helpful; gut bacteria help digest food and compete with harmful ones for space:
 *   https://www.nationalacademies.org/based-on-science/are-all-microbes-dangerous
 * - Cholera: unsafe food or water: https://www.who.int/news-room/fact-sheets/detail/cholera ;
 *   tuberculosis: through the air: https://www.who.int/news-room/fact-sheets/detail/tuberculosis , https://www.cdc.gov/tb/causes/index.html
 * - Antibiotics do not work on viruses; take them exactly as prescribed, never save leftovers: https://www.cdc.gov/antibiotic-use/about/index.html ;
 *   misuse helps bacteria become resistant: https://www.who.int/news-room/fact-sheets/detail/antimicrobial-resistance
 * - Hands: soap, at least 20 seconds: https://www.cdc.gov/clean-hands/about/index.html
 * - Food: bacteria multiply fast in the warm; chill leftovers soon: https://www.cdc.gov/food-safety/prevention/index.html ;
 *   cooking does not destroy every toxin left by bacteria: https://www.cdc.gov/staph-food-poisoning/about/index.html
 * - Yogurt needs a starter with live cultures; strong heat kills them: https://www.uaf.edu/ces/publications/database/food/making-yogurt.php
 * - A graze: clean hands, clean running water, cover it: https://www.nidirect.gov.uk/conditions/cuts-and-grazes
 * Drawings are sketches: sizes and numbers of bacteria are not real.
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
  function rod(x, y, k, turn, col) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (turn || 0) + ') scale(' + (k || 1) + ')">' + R(-20, -8, 40, 16, col || '#86efac', col ? '#9f1239' : GREEN, 8) + '</g>'; }
  function ball(x, y, r, col) { return C(x, y, r || 9, col || '#93c5fd', col ? '#9f1239' : BLUE); }
  function spiral(x, y, k) { return at(x, y, k || 1, P('M-34,0 q8.5,-20 17,0 q8.5,20 17,0 q8.5,-20 17,0 q8.5,20 17,0', null, '#a21caf', 8)); }
  function tub() { return P('M-46,-34 L46,-34 L36,40 L-36,40 Z', '#ffffff', '#475569') + P('M-43,-14 L43,-14 L38,22 L-38,22 Z', '#93c5fd') + E(0, -34, 46, 11, '#fefce8', '#475569') + P('M18,-34 L46,-78', null, '#94a3b8', 7); }
  function closedTub() { return P('M-40,-24 L40,-24 L32,40 L-32,40 Z', '#ffffff', '#475569') + P('M-37,-8 L37,-8 L34,22 L-34,22 Z', '#93c5fd') + R(-46, -36, 92, 13, '#e2e8f0', '#475569', 5); }
  function lens(x, y, r, inner) { return C(x, y, r, '#ffffff', '#475569', 5) + inner; }
  function pin(x1, y1, x2, y2) { return P('M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2, null, MUTED, 2.5); }
  function deadLeaf(x, y, turn, col) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + turn + ')">' + P('M-22,0 Q0,-18 24,0 Q0,18 -22,0 Z M-28,0 L16,0', col || '#d97706', '#92400e', 2.5) + '</g>'; }
  function shape(x, vi, en, inner) { return R(x, 10, 122, 134, '#ffffff', '#94a3b8', 12, 'shape-card') + inner + T(x + 61, 108, vi, en); }
  function pot(foam) { return P('M-62,-20 L62,-20 L54,50 L-54,50 Z', '#94a3b8', '#334155') + E(0, -20, 62, 14, '#d9a05b', '#334155') + P('M-64,2 L-78,2 M64,2 L78,2', null, '#334155', 7) + (foam ? [[-34, -20, 8], [-16, -25, 10], [6, -20, 9], [26, -23, 8], [42, -18, 6]].map(function (b) { return C(b[0], b[1], b[2], '#fefce8', '#a16207', 2); }).join('') + P('M-26,-44 q8,-9 0,-18 q-8,-9 0,-18 M8,-46 q8,-9 0,-18 q-8,-9 0,-18 M38,-44 q8,-9 0,-18 q-8,-9 0,-18', null, '#84cc16', 4) : ''); }

  /* ---------- pictures ---------- */
  var picHook = card(196, floor(158) + at(130, 118, 1, tub()) + P('M216,28 L380,28 L380,112 L240,112 L212,126 L216,100 Z', '#ffffff', '#475569') + T(298, 62, 'vi khuẩn', 'bacteria') + P('M176,134 L206,122', null, '#475569', 3));
  var picShapes = card(154, shape(8, 'que', 'rod', rod(48, 40, 0.9, -20) + rod(90, 62, 0.9, 25)) + shape(139, 'cầu', 'sphere', ball(178, 40, 11) + ball(212, 36, 11) + ball(198, 64, 11)) + shape(270, 'xoắn', 'spiral', spiral(331, 36, 0.9) + spiral(331, 66, 0.9)));
  function cell(x, y, k) { return at(x, y, k, R(-94, -40, 188, 80, '#bbf7d0', GREEN, 40) + R(-84, -30, 168, 60, '#f0fdf4', '#65a30d', 30) + P('M-40,2 q10,-22 22,-4 q12,18 22,-2 q10,-20 20,4 q10,24 18,-6 M-34,8 q14,14 28,2 q14,-12 30,2 q16,14 26,-4', null, '#7c3aed', 4) + [[-62, -8], [-58, 12], [60, -10], [64, 10], [0, -20], [18, 20]].map(function (d) { return C(d[0], d[1], 3, '#65a30d'); }).join('')); }
  var picCell = card(246, cell(200, 118, 1) + pin(108, 56, 124, 84) + pin(292, 56, 274, 92) + pin(130, 176, 184, 126) + pin(276, 176, 264, 130) + T(106, 26, 'thành tế bào', 'cell wall') + T(294, 26, 'màng tế bào', 'membrane') + T(106, 200, 'vùng nhân', 'nucleoid') + T(294, 200, 'tế bào chất', 'cytoplasm'));
  var picMove = card(202, R(8, 8, 384, 128, '#e0f2fe', '#7dd3fc', 12) + P('M16,120 L384,120 L384,134 L16,134 Z', '#a8a29e') + rod(136, 58, 1.5, -8) + P('M104,64 q-10,-14 -20,0 q-10,14 -20,2 q-10,-12 -20,2', null, GREEN, 5) + [272, 284, 296, 308, 320].map(function (x) { return P('M' + x + ',104 L' + (x - 2) + ',118', null, GREEN, 3); }).join('') + rod(296, 92, 1.5) + T(74, 166, 'roi', 'flagellum') + T(296, 166, 'lông', 'hairs'));
  var picSoil = card(200, P('M0,96 L400,96 L400,186 Q400,200 386,200 L14,200 Q0,200 0,186 Z', '#a16207') + deadLeaf(54, 84, -12) + deadLeaf(112, 88, 14, '#ea580c') + deadLeaf(164, 82, -6) + P('M44,130 l16,6 M92,150 l14,-6 M150,132 l18,4 M66,172 l14,2 M136,176 l16,-6', '#d97706', '#fbbf24', 5) + lens(292, 92, 78, deadLeaf(300, 90, -18) + rod(256, 62, 0.8, 30) + rod(326, 56, 0.8, -40) + ball(270, 122, 8) + ball(286, 128, 8) + rod(324, 126, 0.8, 10)));
  var picBean = card(230, P('M0,70 L400,70 L400,216 Q400,230 386,230 L14,230 Q0,230 0,216 Z', '#e7d3b8') + P('M104,70 L104,22', null, GREEN, 6) + P('M104,40 Q124,14 150,24 Q136,48 104,40 Z M104,48 Q84,22 58,32 Q72,56 104,48 Z', '#4ade80', GREEN) + P('M104,70 L104,150 M104,86 L60,122 M104,86 L148,122 M104,112 L76,152 M104,112 L134,154', null, '#92400e', 5) + [[84, 102], [70, 114], [126, 104], [140, 116], [90, 132], [118, 132], [104, 142]].map(function (d) { return C(d[0], d[1], 8, '#fda4af', '#9f1239', 2.5); }).join('') + pin(149, 114, 216, 100) + lens(284, 100, 66, C(284, 100, 50, '#fecdd3', '#9f1239') + rod(266, 82, 0.7, 20) + rod(302, 84, 0.7, -30) + rod(270, 116, 0.7, -10) + rod(304, 118, 0.7, 40)) + T(104, 188, 'nốt rễ', 'root nodules') + T(284, 194, 'vi khuẩn', 'bacteria'));
  var picYogurt = card(196, floor(134) + P('M44,40 L116,40 L108,132 L52,132 Z', '#ffffff', '#475569') + P('M47,60 L113,60 L108,130 L52,130 Z', '#f1f5f9') + arrow(146, 196, 92) + at(286, 92, 1, tub()) + T(80, 164, 'sữa', 'milk') + T(286, 164, 'sữa chua', 'yogurt'));
  var picGut = card(230, P('M44,14 L156,14 Q172,96 158,216 L42,216 Q28,96 44,14 Z', '#fde7d3', '#9a3412') + P('M70,96 Q100,74 130,96 Q138,112 110,112 Q76,110 72,126 Q74,142 104,136 Q136,132 130,150 Q122,168 78,160', null, '#fb7185', 13) + P('M100,24 L100,78', null, '#fb7185', 9) + pin(134, 104, 216, 90) + lens(284, 90, 70, P('M222,118 Q284,140 346,118', null, '#fb7185', 10) + rod(258, 60, 0.8, 30) + ball(290, 52, 8) + ball(306, 56, 8) + rod(318, 86, 0.8, -30) + rod(268, 98, 0.8, -8) + ball(240, 88, 8)) + T(284, 194, 'ruột', 'gut'));
  var picSpoil = card(212, floor(148) + at(120, 96, 1, pot(true)) + C(302, 88, 48, '#ffffff', '#475569') + C(302, 88, 36, '#f1f5f9', '#94a3b8', 2) + P('M274,88 Q300,62 324,84 L340,72 L340,104 L324,92 Q300,114 274,88 Z', '#cbd5e1', '#475569') + C(286, 86, 2.5, INK) + [[300, 84], [310, 92], [302, 98]].map(function (d) { return C(d[0], d[1], 5, '#84cc16', '#4d7c0f', 2); }).join('') + T(120, 176, 'canh ôi', 'spoiled soup') + T(302, 176, 'cá ôi', 'spoiled fish'));
  var picSpread = card(206, P('M60,34 L148,34 L138,140 L70,140 Z', '#ffffff', '#475569') + P('M64,58 L145,58 L138,138 L70,138 Z', '#bae6fd') + [[86, 80], [116, 76], [100, 104], [124, 112], [88, 122]].map(function (d, i) { return rod(d[0], d[1], 0.45, i * 40, '#fda4af'); }).join('') + P('M200,14 L200,190', null, '#cbd5e1', 4) + C(256, 62, 30, '#fde7d3', '#9a3412') + P('M226,58 Q228,28 258,31 Q284,34 284,52 Q256,40 226,58 Z', '#292524') + C(268, 58, 3, INK) + E(279, 76, 5, 7, '#9f1239') + P('M222,140 Q222,98 256,96 Q290,98 290,140 Z', '#60a5fa', BLUE) + [[302, 74], [318, 62], [322, 84], [340, 72], [346, 94], [362, 60]].map(function (d, i) { return rod(d[0], d[1], 0.32, i * 35, '#fda4af'); }).join('') + T(104, 172, 'nước bẩn', 'dirty water') + T(300, 172, 'ho', 'coughing'));
  var picChainQ = card(196, lens(200, 98, 90, [0, 1, 2, 3, 4, 5].map(function (i) { return ball(150 + i * 20, 72 + [0, 6, 4, -4, -6, 0][i], 10); }).join('') + rod(170, 122, 0.9, 20) + rod(226, 134, 0.9, -25) + rod(240, 104, 0.8, 60)));
  function soilBox(x, letter, vi, en) { return P('M' + (x - 66) + ',70 L' + (x + 66) + ',70 L' + (x + 58) + ',136 L' + (x - 58) + ',136 Z', '#a16207', '#78350f') + deadLeaf(x - 34, 60, -10) + deadLeaf(x + 8, 64, 12, '#ea580c') + deadLeaf(x + 40, 56, -20) + T(x, 34, letter) + T(x, 164, vi, en); }
  var picBoxes = card(196, soilBox(104, 'A', 'đất đã hấp', 'steamed soil') + soilBox(296, 'B', 'đất vườn', 'garden soil'));
  var picSwim = card(204, R(8, 8, 184, 134, '#e0f2fe', '#7dd3fc', 12) + R(208, 8, 184, 134, '#e0f2fe', '#7dd3fc', 12) + [[150, 36], [160, 50], [146, 56], [164, 32]].map(function (d) { return R(d[0], d[1], 9, 9, '#ffffff', '#64748b', 2); }).join('') + [[350, 36], [360, 50], [346, 56], [364, 32]].map(function (d) { return R(d[0], d[1], 9, 9, '#ffffff', '#64748b', 2); }).join('') + P('M44,112 Q90,104 122,68 M108,70 L123,67 L122,82', null, MUTED, 4) + P('M240,60 Q262,84 254,106 Q246,122 286,118 M274,110 L287,118 L276,127', null, MUTED, 4) + C(36, 114, 9, '#86efac', GREEN) + C(236, 50, 9, '#86efac', GREEN) + T(100, 170, 'loại A', 'kind A') + T(300, 170, 'loại B', 'kind B'));
  var picKingdom = card(206, at(104, 76, 1, P('M-78,6 Q-76,-34 -30,-40 Q30,-46 66,-22 Q88,-4 66,18 Q26,44 -36,38 Q-70,32 -78,6 Z', '#fde68a', '#a16207') + [[-60, -28], [-34, -42], [-6, -45], [22, -43], [48, -34], [72, -16], [76, 8], [54, 28], [28, 36], [0, 40], [-28, 40], [-56, 30]].map(function (d) { return P('M' + d[0] + ',' + d[1] + ' L' + d[0] * 1.14 + ',' + d[1] * 1.2, null, '#a16207', 2.5); }).join('') + C(-8, 0, 20, '#ddd6fe', '#6d28d9', 5) + P('M-18,0 q5,-10 10,-2 q5,8 10,0', null, '#6d28d9', 3)) + cell(298, 76, 0.86) + T(104, 160, 'trùng giày', 'paramecium') + T(298, 160, 'vi khuẩn', 'bacterium'));
  var picTubs = card(204, floor(140) + at(104, 98, 1, closedTub()) + P('M82,50 q8,-9 0,-18 q-8,-9 0,-16 M104,50 q8,-9 0,-18 q-8,-9 0,-16 M126,50 q8,-9 0,-18 q-8,-9 0,-16', null, '#ea580c', 4) + at(296, 98, 1, closedTub()) + P('M296,12 L296,50 M279,21 L313,41 M313,21 L279,41', null, '#0284c7', 4) + T(104, 168, 'hộp A', 'tub A') + T(296, 168, 'hộp B', 'tub B'));
  var picWash = card(196, P('M70,20 L70,52 M44,20 L96,20 M70,34 L148,34 L148,60', null, '#64748b', 12) + P('M148,68 L148,88', null, '#38bdf8', 9) + P('M22,120 L78,108 Q96,96 118,98 L166,104 Q176,108 168,114 L128,114 L178,118 Q186,124 176,128 L130,126 L172,132 Q178,138 168,141 L104,140 Q90,140 80,132 L22,148 Z', '#fde7d3', '#9a3412') + P('M272,112 L222,106 Q204,92 184,96 L136,88 Q124,92 132,99 L172,106 Q160,112 172,117 L190,122 Q212,136 226,130 L272,140 Z', '#fbd5b5', '#9a3412') + [[92, 92, 8], [108, 84, 6], [196, 84, 9], [214, 92, 6], [184, 146, 7], [118, 150, 6], [150, 150, 8]].map(function (b) { return C(b[0], b[1], b[2], '#ffffff', '#38bdf8', 2); }).join('') + P('M40,156 L250,156 Q244,184 200,184 L90,184 Q46,184 40,156 Z', '#e2e8f0', '#64748b') + R(300, 118, 78, 40, '#f9a8d4', '#be185d', 14) + P('M316,138 L362,138', null, '#be185d', 4) + P('M288,164 L390,164', null, '#64748b', 7) + C(324, 102, 9, '#ffffff', '#38bdf8', 2) + C(346, 92, 12, '#ffffff', '#38bdf8', 2));
  var picKnee = card(196, P('M20,38 Q120,20 196,46 Q232,62 224,104 L212,186 L146,186 L150,122 Q90,112 20,112 Z', '#fde7d3', '#9a3412') + P('M14,28 L92,24 L94,122 L14,122 Z', '#3b82f6', BLUE) + P('M178,66 L206,82 M170,76 L204,96 M172,90 L198,108', null, '#dc2626', 5) + [[166, 66], [212, 74], [186, 114], [166, 104], [210, 108]].map(function (d) { return C(d[0], d[1], 4, '#78350f'); }).join('') + pin(214, 88, 256, 66) + T(320, 62, 'dính đất', 'dirt'));
  function keep(x, vi, en, inner) { return R(x, 10, 122, 142, '#ffffff', '#94a3b8', 12) + inner + T(x + 61, 118, vi, en); }
  function fish(x, y, k) { return at(x, y, k, P('M-30,0 Q-4,-22 20,0 L36,-13 L36,13 L20,0 Q-4,22 -30,0 Z', '#cbd5e1', '#475569') + C(-17, -3, 2.5, INK)); }
  var picKeep = card(162, keep(8, 'lạnh', 'cold', R(44, 20, 50, 72, '#e0f2fe', '#475569', 6) + P('M44,46 L94,46 M52,30 L52,38 M52,54 L52,68', null, '#475569', 3)) + keep(139, 'khô', 'dry', P('M150,30 L250,30', null, '#92400e', 4) + '<g transform="translate(182 60) rotate(90)">' + fish(0, 0, 0.72) + '</g><g transform="translate(218 60) rotate(90)">' + fish(0, 0, 0.72) + '</g>') + keep(270, 'mặn', 'salty', P('M302,34 L360,34 L364,90 L298,90 Z', '#f8fafc', '#475569') + R(298, 22, 66, 12, '#a16207', '#78350f', 4) + fish(330, 66, 0.72) + [[310, 46], [326, 44], [342, 48], [354, 44], [308, 82], [322, 84], [340, 82], [354, 84]].map(function (d) { return R(d[0], d[1], 4, 4, '#ffffff', '#64748b', 1); }).join('')));
  var picSum = card(206, at(104, 96, 0.95, tub()) + P('M200,14 L200,192', null, '#cbd5e1', 4) + at(300, 100, 0.85, pot(true)) + T(104, 172, 'có ích', 'helpful', GREEN) + T(300, 172, 'có hại', 'harmful', RED));

  KL.registerLesson({
    id: 'b6-bacteria',
    version: 2,
    minutes: 30,
    summary: q('Vi khuẩn trông thế nào, giúp gì cho con người, và làm sao để loài có hại không gây chuyện?',
      'What do bacteria look like, how do they help us, and how do we keep the harmful ones in check?'),

    terms: [
      { vi: 'vi khuẩn', en: 'bacterium (bacteria)', note: q('sinh vật rất nhỏ, mỗi cơ thể chỉ có một tế bào nhân sơ', 'a tiny living thing made of a single prokaryotic cell') },
      { vi: 'vùng nhân', en: 'nucleoid', note: q('chỗ chứa vật chất di truyền của vi khuẩn, không có màng bao quanh', 'where a bacterium keeps its genetic material, with no membrane around it') },
      { vi: 'vi khuẩn lactic', en: 'lactic acid bacteria', note: q('nhóm vi khuẩn làm chua sữa và dưa muối', 'the bacteria that turn milk and pickles sour') },
      { vi: 'thuốc kháng sinh', en: 'antibiotic', note: q('thuốc chữa bệnh do vi khuẩn, không diệt được virus; dùng đúng lời bác sĩ dặn', 'a medicine for illness caused by bacteria, not viruses; taken just as the doctor says') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Vi khuẩn', en: 'Bacteria' }, url: 'https://www.youtube.com/watch?v=VK6SwhuxyzU' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Hình dạng, cấu tạo vi khuẩn', en: 'Bacterial shape and structure' }, url: 'https://www.youtube.com/watch?v=33MA2qYXWpE' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Vai trò của vi khuẩn', en: 'Roles of bacteria' }, url: 'https://www.youtube.com/watch?v=GvpHmSmcFCI' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Bacteria shapes helpful and harmful kids (tiếng Anh)', 'Bacteria for kids (English)'), url: search('bacteria shapes helpful harmful prokaryotic for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('How food preservation slows bacteria (tiếng Anh)', 'Food preservation and bacteria (English)'), url: search('how refrigeration drying salting preserve food bacteria kids') }
    ],

    steps: {
      hook: {
        scenario: q('Trên hộp sữa chua có dòng chữ “chứa vi khuẩn sống”. Em nhỏ đọc xong thì sợ, không dám ăn.', 'A yogurt tub says “contains live bacteria”. A younger child reads it, gets scared and will not eat.'),
        figure: { svg: picHook, alt: q('Hộp sữa chua có thìa, mũi tên chỉ dòng chữ về vi khuẩn.', 'A yogurt tub with a spoon and a note about live bacteria.') },
        text: q('Em hỏi con: “Vi khuẩn là thứ làm mình ốm mà?”', 'The child asks you: “Aren’t bacteria what make us ill?”'),
        prompt: q('Con trả lời em thế nào?', 'What do you answer?'),
        options: [
          { text: q('Đúng rồi, vi khuẩn nào cũng gây bệnh', 'Yes, every kind of bacteria makes us ill') },
          { text: q('Có loài gây bệnh, loài trong hộp thì không', 'Some kinds do, but not the kind in this tub') },
          { text: q('Không sao, vào hộp là vi khuẩn chết hết', 'It is fine, they all die inside the tub') }
        ],
        answer: 1,
        reveal: q('Phần lớn vi khuẩn không gây bệnh, và nhiều loài có ích. Vi khuẩn trong hộp còn sống, chính chúng đã làm chua sữa.', 'Most bacteria do not cause illness, and many are helpful. The ones in the tub are alive: they are what turned the milk sour.')
      },

      explore: {
        intro: q('Có năm món để qua một ngày. Với mỗi món, con đoán vi khuẩn sẽ thế nào, rồi chọn lí do. Chỉ lần đoán đầu được tính.', 'Five foods are left for a day. For each one, predict what happens to the bacteria, then choose the reason. Only your first guess counts.'),
        widget: 'b6-bacteria/preserve-food',
        tasks: [
          { id: 'try-preserve', auto: true, text: q('Làm đúng cả hai bước ngay lần đầu với một món mà vi khuẩn bị chậm lại.', 'Get both steps right at the first try for one food in which the bacteria are slowed down.') },
          { id: 'try-all-three', auto: true, text: q('Làm đúng cả hai bước ngay lần đầu với cả ba món: cá trong tủ lạnh, cá phơi khô, cá ướp muối.', 'Get both steps right at the first try for all three: fish in the fridge, dried fish, salted fish.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vi khuẩn trông thế nào?', 'What do bacteria look like?'),
            items: [
              { svg: picShapes, alt: q('Ba thẻ: vi khuẩn hình que, hình cầu, hình xoắn.', 'Three cards: rod-shaped, ball-shaped and spiral bacteria.'), text: q('Vi khuẩn nhỏ đến mức phải soi kính hiển vi, thường có hình que, hình cầu hoặc hình xoắn.', 'Bacteria are so small that you need a microscope; most are rods, balls or spirals.') },
              { svg: picCell, alt: q('Một tế bào vi khuẩn có thành, màng, tế bào chất và vùng nhân.', 'A bacterial cell with its wall, membrane, cytoplasm and nucleoid.'), text: q('Mỗi vi khuẩn là một tế bào. Vật chất di truyền nằm ở vùng nhân, không có màng bao quanh.', 'Each bacterium is one cell. Its genetic material lies in the nucleoid, with no membrane around it.') },
              { svg: picMove, alt: q('Trong nước, một vi khuẩn quay roi để bơi, một vi khuẩn bám vào đá bằng lông.', 'In water, one bacterium spins its flagellum to swim; another holds on to a stone with hairs.'), text: q('Nhiều loài có roi quay như chân vịt để bơi, hoặc có lông để bám.', 'Many kinds have a flagellum that spins like a propeller, or hairs for holding on.') }
            ]
          },
          {
            type: 'chain',
            title: q('Vi khuẩn làm gì quanh con?', 'What do bacteria do around you?'),
            items: [
              { svg: picSoil, alt: q('Lá rụng trên mặt đất và vòng kính cho thấy vi khuẩn quanh một chiếc lá.', 'Fallen leaves on the soil, and a lens showing bacteria around a leaf.'), text: q('Vi khuẩn trong đất phân huỷ xác cây và xác con vật thành chất nuôi cây.', 'Soil bacteria break down dead plants and animals into food for plants.') },
              { svg: picBean, alt: q('Rễ cây đậu có các nốt nhỏ, bên trong nốt có vi khuẩn.', 'Bean roots with small lumps that hold bacteria.'), text: q('Vi khuẩn trong nốt rễ cây đậu lấy khí nitrogen làm ra chất đạm cho cây.', 'Bacteria in the root lumps of beans turn nitrogen gas into plant food.') },
              { svg: picYogurt, alt: q('Cốc sữa, mũi tên, hộp sữa chua.', 'A glass of milk, an arrow, a tub of yogurt.'), text: q('Vi khuẩn lactic biến đường trong sữa thành acid, nên sữa chua và đặc lại.', 'Lactic bacteria turn milk sugar into acid, so the milk goes sour and thick.') },
              { svg: picGut, alt: q('Hình bụng có ruột, vòng kính cho thấy nhiều vi khuẩn trong ruột.', 'A belly with the gut, and a lens showing many bacteria inside.'), text: q('Nhiều vi khuẩn sống trong ruột và giúp con tiêu hoá thức ăn.', 'Many bacteria live in your gut and help you digest food.') },
              { svg: picSpoil, alt: q('Nồi canh sủi bọt và đĩa cá có đốm xanh.', 'A pot of bubbling soup and a plate of fish with green spots.'), text: q('Cũng có loài làm thức ăn ôi thiu, và có loài gây bệnh.', 'But some kinds spoil food, and some cause illness.') },
              { svg: picSpread, alt: q('Cốc nước có vi khuẩn và một người đang ho.', 'A glass of water with bacteria, and a person coughing.'), text: q('Loài gây bệnh tả theo nước bẩn vào người, còn loài gây bệnh lao bay trong không khí.', 'Cholera bacteria get in with dirty water; tuberculosis bacteria float in the air.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('**Rửa tay bằng xà phòng ít nhất 20 giây** trước khi ăn và sau khi đi vệ sinh. Nếu con sốt, hoặc vết thương sưng đỏ, con nói với người lớn để được đi khám.', '**Wash your hands with soap for at least 20 seconds** before eating and after using the toilet. If you have a fever or a wound turns red and swollen, tell a grown-up so a doctor can see you.') },
          {
            type: 'check',
            question: {
              id: 'b6ba-w1', type: 'mcq', kind: 'explain',
              figure: { svg: picChainQ, alt: q('Vòng kính hiển vi: sáu hạt tròn dính thành một chuỗi, bên dưới có ba que rời.', 'Microscope view: six balls stuck together in a string, with three separate rods below.') },
              prompt: q('Soi một giọt sữa chua, con thấy một chuỗi hạt tròn dính nhau. Chuỗi hạt này là gì?', 'In a drop of yogurt under the microscope you see a string of balls stuck together. What is this string?'),
              options: [
                { text: q('Sáu vi khuẩn dính nhau', 'Six bacteria side by side'), correct: true, feedback: q('Mỗi hạt tự sống được, chúng chỉ ở cạnh nhau sau khi sinh sôi.', 'Each ball can live by itself; they just stay together after multiplying.') },
                { text: q('Một vi khuẩn có sáu tế bào', 'One bacterium with six cells'), feedback: q('Con nhớ lại: cơ thể một vi khuẩn có mấy tế bào?', 'Think back: how many cells make up one bacterium?') },
                { text: q('Một vi khuẩn hình xoắn', 'One spiral bacterium'), feedback: q('Con nhìn kĩ từng hạt: hạt có hình gì, có vách ngăn với hạt bên cạnh không?', 'Look at each ball: what shape is it, and is it closed off from the next?') }
              ],
              explain: q('Vi khuẩn hình cầu hay đứng thành chuỗi hoặc thành cụm, nhưng mỗi hạt vẫn là một cơ thể.', 'Ball-shaped bacteria often sit in strings or clumps, yet each ball is still one organism.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'b6ba-w2', type: 'mcq', kind: 'predict',
              figure: { svg: picBoxes, alt: q('Hai hộp đất có lá khô bên trên: A là đất đã hấp, B là đất vườn.', 'Two boxes of soil topped with dry leaves: A steamed soil, B garden soil.') },
              prompt: q('Hai hộp có nắp, cùng ẩm, cùng số lá khô. Đất hộp A đã hấp thật nóng, lá cũng vậy. Sau vài tháng, hộp nào còn nhiều lá hơn?', 'Two lidded boxes are equally moist and hold the same number of dry leaves. The soil and leaves of box A were steamed very hot. Months later, which box has more leaves left?'),
              options: [
                { text: q('Hộp A', 'Box A'), correct: true, feedback: q('Hơi nóng đã giết các sinh vật nhỏ trong đất, nên lá lâu mục.', 'The heat killed the tiny living things in the soil, so the leaves rot slowly.') },
                { text: q('Hộp B', 'Box B'), feedback: q('Trong đất vườn có những sinh vật nào đang dùng lá làm thức ăn?', 'What living things in garden soil use leaves as food?') },
                { text: q('Hai hộp như nhau', 'Both the same'), feedback: q('Hấp thật nóng thì các sinh vật nhỏ trong đất sẽ ra sao?', 'What does strong heat do to the tiny living things in soil?') }
              ],
              explain: q('Lá không tự biến mất: vi khuẩn và nấm trong đất phân huỷ lá.', 'Leaves do not vanish by themselves: bacteria and fungi in the soil break them down.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picSum, alt: q('Bên trái: hộp sữa chua, có ích. Bên phải: nồi canh ôi, có hại.', 'Left: yogurt, helpful. Right: spoiled soup, harmful.') },
        keyPoints: [
          { svg: picCell, alt: q('Tế bào vi khuẩn.', 'A bacterial cell.'), text: q('Vi khuẩn chỉ có một tế bào, chưa có màng nhân.', 'A bacterium is one cell with no nuclear membrane.') },
          { svg: picSum, alt: q('Có ích và có hại.', 'Helpful and harmful.'), text: q('Phần lớn không gây bệnh; nhiều loài có ích, một số có hại.', 'Most cause no illness; many help, some harm.') },
          { svg: picKeep, alt: q('Tủ lạnh, cá khô, hũ cá muối.', 'A fridge, dried fish, a jar of salted fish.'), text: q('Giữ lạnh, phơi khô, ướp muối làm vi khuẩn chậm lại.', 'Chilling, drying and salting slow bacteria down.') }
        ],
        links: [
          { lesson: 'b6-classification', note: q('Bài Phân loại thế giới sống cho biết vi khuẩn đứng ở giới nào trong năm giới.', 'The lesson on classification shows where bacteria belong among the five kingdoms.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b6ba-p1', type: 'mcq', kind: 'explain',
            figure: { svg: picSwim, alt: q('Loại A đi thẳng tới các hạt đường. Loại B bị nước đưa đi vòng, không tới hạt đường.', 'Kind A goes straight to the sugar. Kind B is carried around by the water and misses the sugar.') },
            prompt: q('Hai loại vi khuẩn sống trong nước. Loại A tự tới chỗ có đường, loại B chỉ trôi theo dòng nước. Loại B thiếu bộ phận nào?', 'Two kinds of bacteria live in water. Kind A travels to the sugar by itself; kind B only drifts with the water. Which part does kind B lack?'),
            options: [
              { text: q('Chiếc roi', 'The flagellum'), correct: true, feedback: q('Không có roi thì vi khuẩn chỉ đi theo dòng nước.', 'Without a flagellum a bacterium goes where the water goes.') },
              { text: q('Lớp lông', 'The hairs'), feedback: q('Con nhớ lại xem lông dùng để bám hay để bơi.', 'Think back: are the hairs for holding on or for swimming?') },
              { text: q('Vùng nhân', 'The nucleoid'), feedback: q('Nếu thiếu vật chất di truyền, loại B có sống và sinh sôi được không?', 'Without genetic material, could kind B live and multiply?') },
              { text: q('Thành tế bào', 'The cell wall'), feedback: q('Thành tế bào che chở cho tế bào. Nó có đẩy tế bào đi được không?', 'The wall protects the cell. Can it push the cell along?') }
            ],
            explain: q('Không phải vi khuẩn nào cũng có roi. Loài không có roi vẫn sống được nhờ thức ăn trôi tới.', 'Not all bacteria have a flagellum. Those without one live on food that drifts to them.')
          },
          {
            id: 'b6ba-p2', type: 'mcq', kind: 'connect',
            figure: { svg: picKingdom, alt: q('Trùng giày có một nhân tròn viền đậm. Vi khuẩn có vật chất di truyền cuộn giữa tế bào, không có viền.', 'A paramecium with a round nucleus that has a thick edge. A bacterium with genetic material coiled in the middle and no edge around it.') },
            prompt: q('Trùng giày thuộc giới Nguyên sinh. Vi khuẩn cũng chỉ có một tế bào. Con so phần nhân trong hình rồi xếp vi khuẩn vào một giới.', 'A paramecium belongs to Kingdom Protista. A bacterium also has just one cell. Compare the nuclei in the picture, then place the bacterium in a kingdom.'),
            options: [
              { text: q('Giới Khởi sinh', 'Kingdom Monera'), correct: true, feedback: q('Chưa có màng nhân là dấu hiệu riêng của giới này.', 'Having no nuclear membrane is the mark of this kingdom.') },
              { text: q('Giới Nguyên sinh', 'Kingdom Protista'), feedback: q('Con nhìn viền quanh nhân của trùng giày. Vi khuẩn có viền ấy không?', 'Look at the edge around the paramecium’s nucleus. Does the bacterium have it?') },
              { text: q('Giới Nấm', 'Kingdom Fungi'), feedback: q('Tế bào nấm có nhân rõ như trùng giày. Con so lại với vi khuẩn.', 'Fungus cells have a clear nucleus like the paramecium. Compare again.') },
              { text: q('Giới Thực vật', 'Kingdom Plantae'), feedback: q('Cây có nhiều tế bào và có lục lạp. Vi khuẩn trong hình có không?', 'Plants have many cells and chloroplasts. Does this bacterium?') }
            ],
            explain: q('Cùng là đơn bào nhưng khác nhau ở nhân, nên hai sinh vật nằm ở hai giới.', 'Both are unicellular, but their nuclei differ, so they sit in two kingdoms.')
          },
          {
            id: 'b6ba-p3', type: 'mcq', kind: 'find-error',
            prompt: q('Nhà Bình còn mấy viên kháng sinh bác sĩ kê từ đợt ốm trước. Bình nói: “Con lại ho rồi, uống nốt chỗ này là khỏi.” Bình nhầm ở đâu?', 'Binh’s home has a few antibiotic pills left from an earlier illness. Binh says: “I am coughing again, finishing these will cure me.” Where is the mistake?'),
            options: [
              { text: q('Lần ho này có thể do virus', 'This cough may be due to a virus'), correct: true, feedback: q('Khi ấy kháng sinh không giúp được. Con nói với người lớn để đi khám.', 'Then antibiotics would not help. Tell a grown-up and see a doctor.') },
              { text: q('Phải uống gấp đôi mới khỏi ho', 'It takes twice as many pills'), feedback: q('Trước khi nghĩ tới số viên, con xem đã biết vì sao ho chưa.', 'Before counting pills, do we know what causes the cough?') },
              { text: q('Phải ho đủ một tuần mới uống', 'You must cough for a week first'), feedback: q('Số ngày ho có cho biết thứ gì gây ra cơn ho không?', 'Does the number of days tell you what causes the cough?') },
              { text: q('Kháng sinh không chữa bệnh nào', 'Antibiotics cure nothing at all'), feedback: q('Đợt trước bác sĩ đã kê thuốc này. Con nhớ lại kháng sinh chữa loại bệnh nào.', 'The doctor chose it last time. Recall which kind of illness antibiotics treat.') }
            ],
            explain: q('Chỉ bác sĩ mới biết khi nào cần kháng sinh. Dùng sai còn làm vi khuẩn quen thuốc, lần sau khó chữa.', 'Only a doctor can tell when antibiotics are needed. Misuse also helps bacteria resist the medicine.')
          },
          {
            id: 'b6ba-p4', type: 'mcq', kind: 'what-if',
            figure: { svg: picTubs, alt: q('Hai hộp sữa chua có nắp: hộp A có hơi nóng, hộp B có dấu bông tuyết.', 'Two lidded yogurt tubs: steam above tub A, a snowflake above tub B.') },
            prompt: q('Sữa chua hộp A được hấp nóng sau khi làm xong, hộp B chỉ giữ lạnh. Con lấy một thìa hộp A làm giống, ủ trong sữa ấm. Hôm sau mẻ sữa thế nào?', 'Yogurt A was steamed hot after it was made; yogurt B was only kept cold. You stir a spoonful of A into warm milk as a starter. What is the milk like the next day?'),
            options: [
              { text: q('Vẫn lỏng, gần như chưa chua', 'Still runny and hardly sour'), correct: true, feedback: q('Hấp nóng làm chết vi khuẩn lactic, nên không còn ai làm chua sữa.', 'The heat killed the lactic bacteria, so nothing was left to sour the milk.') },
              { text: q('Đặc và chua như dùng hộp B', 'Thick and sour, as with B'), feedback: q('Hai hộp được xử lí khác nhau. Vi khuẩn trong hộp nào còn sống?', 'The two tubs were treated differently. In which are the bacteria alive?') },
              { text: q('Đặc nhanh hơn khi dùng hộp B', 'Thick sooner than with B'), feedback: q('Con nghĩ xem hấp thật nóng thì vi khuẩn khoẻ hơn hay yếu đi.', 'Does strong heat make bacteria stronger or weaker?') },
              { text: q('Đặc lại nhưng không hề chua', 'Thick, yet not sour at all'), feedback: q('Sữa đặc lại là nhờ thứ gì do vi khuẩn làm ra?', 'What do the bacteria make that turns milk thick?') }
            ],
            explain: q('Giữ lạnh chỉ làm vi khuẩn chậm lại, nên hộp B dùng làm giống được. Mẻ sữa hỏng thì bỏ đi, không uống. Khi làm sữa chua, con làm cùng người lớn.', 'Cold only slows bacteria down, so B works as a starter. Throw a failed batch away; do not drink it. Make yogurt together with a grown-up.')
          },
          {
            id: 'b6ba-p5', type: 'mcq', kind: 'explain',
            prompt: q('Người thứ nhất uống nước giếng có vi khuẩn tả. Người thứ hai ngồi lâu trong phòng kín với người ho vì bệnh lao. Vi khuẩn vào cơ thể mỗi người bằng đường nào?', 'One person drinks well water with cholera bacteria. Another sits for hours in a closed room with someone coughing from tuberculosis. By which way do the bacteria enter each person?'),
            options: [
              { text: q('Đường ăn uống, rồi đường thở', 'By mouth, then by breathing'), correct: true, feedback: q('Con đã ghép đúng từng người với việc họ làm.', 'You matched each person with what they did.') },
              { text: q('Đường thở, rồi đường ăn uống', 'By breathing, then by mouth'), feedback: q('Con đọc lại: người thứ nhất làm gì, người thứ hai làm gì?', 'Read again: what did the first person do, and the second?') },
              { text: q('Cả hai đều qua đường ăn uống', 'By mouth for both of them'), feedback: q('Người thứ hai có ăn uống gì trong phòng ấy không?', 'Did the second person eat or drink anything in that room?') },
              { text: q('Cả hai đều qua đường thở', 'By breathing for both'), feedback: q('Vi khuẩn tả ở trong nước giếng. Người thứ nhất làm gì với nước ấy?', 'The cholera bacteria are in the well water. What did the first person do with it?') }
            ],
            explain: q('Biết đường vào thì biết cách chặn: đun sôi nước uống, mở cửa cho phòng thoáng.', 'Once you know the way in, you can block it: boil drinking water, open windows to air the room.')
          },
          {
            id: 'b6ba-p6', type: 'mcq', kind: 'predict',
            prompt: q('Giả sử ruột bạn A có rất đông vi khuẩn có ích, ruột bạn B có ít. Vài vi khuẩn gây bệnh cùng lọt vào cả hai. Trong ruột bạn A, chúng gặp chuyện gì?', 'Suppose child A’s gut is crowded with helpful bacteria and child B’s has few. A few harmful bacteria get into both. What do they meet in A’s gut?'),
            options: [
              { text: q('Khó tìm chỗ ở và thức ăn hơn', 'Less room and less food'), correct: true, feedback: q('Chỗ đã đông thì kẻ mới tới khó chen vào.', 'In a crowded place, newcomers find it hard to squeeze in.') },
              { text: q('Dễ tìm chỗ ở và thức ăn hơn', 'More room and more food'), feedback: q('Vi khuẩn có ích đang ở đâu và ăn gì? Con so với ruột bạn B.', 'Where do the helpful bacteria live and what do they eat? Compare with B.') },
              { text: q('Mọi thứ y như trong ruột bạn B', 'Just the same as in B’s gut'), feedback: q('Hai bạn khác nhau ở điểm nào? Điểm ấy có ảnh hưởng tới kẻ mới tới không?', 'What differs between A and B? Does that matter to a newcomer?') },
              { text: q('Bị đổi thành vi khuẩn có ích', 'They turn into helpful bacteria'), feedback: q('Loài này sống cạnh loài kia thì có biến thành loài kia không?', 'Does one kind turn into another just by living next to it?') }
            ],
            explain: q('Vi khuẩn có ích giành chỗ với loài gây bệnh, nhưng không chặn được hết. Con vẫn cần rửa tay và ăn chín.', 'Helpful bacteria compete with harmful ones but cannot stop them all. You still need clean hands and well-cooked food.')
          }
        ]
      },

      apply: {
        intro: q('Con dùng điều vừa học để giữ mình khoẻ và giữ thức ăn trong nhà.', 'Use what you have learned to stay well and to look after food at home.'),
        figure: { svg: picWash, alt: q('Hai bàn tay đầy bọt dưới vòi nước, bên cạnh có bánh xà phòng.', 'Soapy hands under a tap, with a bar of soap beside them.') },
        mission: q('Cùng người lớn xem gian bếp nhà con: tìm ba món được giữ lâu nhờ lạnh, khô, mặn hoặc ngọt, rồi ghi mỗi món nhờ cách nào.', 'Look around your kitchen with a grown-up: find three foods that keep well because they are cold, dry, salty or sweet, and note which way each one uses.'),
        questions: [
          {
            id: 'b6ba-a1', type: 'mcq', kind: 'real-world',
            figure: { svg: picKnee, alt: q('Đầu gối bị trầy, quanh vết trầy có đất.', 'A grazed knee with dirt around the graze.') },
            prompt: q('Con ngã ở sân, đầu gối trầy nhẹ và dính đất. Cách làm nào đúng cả ba việc?', 'You fall in the yard and graze your knee; there is dirt on it. Which plan gets all three things right?'),
            options: [
              { text: q('Rửa tay, rửa vết trầy bằng nước sạch, băng lại', 'Wash hands, rinse the graze with clean water, cover it'), correct: true, feedback: q('Tay sạch, vết trầy sạch, rồi mới che lại. Con nhớ báo người lớn.', 'Clean hands, clean graze, then a cover. Remember to tell a grown-up.') },
              { text: q('Phủi tay, rửa vết trầy bằng nước sạch, băng lại', 'Dust off hands, rinse the graze with clean water, cover it'), feedback: q('Hai việc sau ổn. Con xem lại đôi tay sắp chạm vào vết trầy.', 'The last two are fine. Look again at the hands that will touch the graze.') },
              { text: q('Rửa tay, rửa vết trầy bằng nước ao, băng lại', 'Wash hands, rinse the graze with pond water, cover it'), feedback: q('Con nghĩ xem trong nước ao có những gì.', 'Think about what lives in pond water.') },
              { text: q('Rửa tay, rửa vết trầy bằng nước sạch, chơi đất tiếp', 'Wash hands, rinse the graze with clean water, dig in soil'), feedback: q('Hai việc đầu ổn. Sau đó vết trầy sẽ chạm vào thứ gì?', 'The first two are fine. What will touch the graze after that?') }
            ],
            explain: q('Da lành ngăn được vi khuẩn, chỗ trầy thì không. Nếu vết trầy sưng đỏ hay đau hơn, con nói với người lớn ngay.', 'Whole skin keeps bacteria out; a graze does not. If it gets red, swollen or more painful, tell a grown-up at once.')
          },
          {
            id: 'b6ba-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Nồi canh thịt để quên trên bếp qua một đêm nóng. Sáng ra canh có mùi chua và sủi bọt. Con khuyên cả nhà làm gì?', 'A pot of meat soup was forgotten on the stove through a hot night. In the morning it smells sour and is bubbling. What do you advise your family?'),
            options: [
              { text: q('Đổ bỏ, không ai nếm thử', 'Throw it away untasted'), correct: true, feedback: q('Tiếc thật, nhưng canh đã hỏng thì không cứu được.', 'A pity, but spoiled soup cannot be saved.') },
              { text: q('Đun sôi thật lâu rồi ăn', 'Boil it long, then eat it'), feedback: q('Đun sôi diệt được vi khuẩn. Còn những chất chúng đã thải vào canh thì sao?', 'Boiling kills bacteria. What about the substances they have left in the soup?') },
              { text: q('Cất tủ lạnh, chiều ăn', 'Chill it and eat it later'), feedback: q('Tủ lạnh có làm canh hỏng trở lại thành canh tươi không?', 'Can a fridge turn spoiled soup back into fresh soup?') },
              { text: q('Hớt bọt, nếm thử một thìa', 'Skim it and taste a spoonful'), feedback: q('Bọt chỉ là phần con thấy được. Phần còn lại của nồi canh thì sao?', 'The foam is only the part you can see. What about the rest of the pot?') }
            ],
            explain: q('Vài loài vi khuẩn để lại chất độc mà đun sôi không phá được. Lần sau, ăn xong thì cất canh vào tủ lạnh sớm.', 'Some bacteria leave a poison that boiling does not destroy. Next time, put the soup in the fridge soon after the meal.')
          },
          {
            id: 'b6ba-a3', type: 'open', kind: 'real-world',
            prompt: q('Một bạn ước: “Giá mà mọi vi khuẩn trên đời biến mất!” Con có đồng ý không? Nêu hai điều con người sẽ mất và một cách tránh vi khuẩn có hại.', 'A friend wishes: “If only all bacteria on Earth would disappear!” Do you agree? Give two things people would lose and one way to avoid harmful bacteria.'),
            points: [
              q('Nêu một ích lợi trong thiên nhiên, ví dụ phân huỷ lá rụng, làm đạm cho cây đậu', 'Gives a benefit in nature, such as breaking down leaves or feeding bean plants'),
              q('Nêu một ích lợi cho con người, ví dụ làm sữa chua, muối dưa, giúp tiêu hoá', 'Gives a benefit for people, such as yogurt, pickles or help with digestion'),
              q('Nêu một cách tránh loài có hại, ví dụ rửa tay bằng xà phòng, ăn chín, cất thức ăn sớm', 'Gives a way to avoid harmful ones, such as soap, cooked food or chilling food early')
            ],
            model: q('Con không đồng ý. Không có vi khuẩn thì lá rụng lâu mục, đất nghèo đi, và cũng không còn sữa chua. Muốn tránh loài có hại, con rửa tay bằng xà phòng trước khi ăn.', 'I do not agree. Without bacteria, fallen leaves would rot slowly, the soil would get poor, and there would be no yogurt. To avoid harmful ones, I wash my hands with soap before eating.'),
            explain: q('Con người sống chung với vi khuẩn: nhờ loài có ích, và tránh loài có hại.', 'People live with bacteria: we rely on the helpful ones and avoid the harmful ones.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-ba-shape', front: q('Vi khuẩn thường có ba hình dạng nào?', 'Which three shapes do bacteria often have?'), back: q('Hình que, hình cầu và hình xoắn.', 'Rod, ball and spiral.'), figure: { svg: picShapes, alt: q('Ba hình dạng vi khuẩn.', 'Three shapes of bacteria.') } },
          { id: 'r-ba-cell', front: q('Tế bào vi khuẩn có những phần nào? Phần nào chưa có?', 'What parts does a bacterial cell have, and what is missing?'), back: q('Có thành, màng, tế bào chất và vùng nhân; chưa có màng nhân. Nhiều loài có thêm roi hoặc lông.', 'A wall, a membrane, cytoplasm and a nucleoid; no nuclear membrane. Many also have a flagellum or hairs.'), figure: { svg: picCell, alt: q('Tế bào vi khuẩn.', 'A bacterial cell.') } },
          { id: 'r-ba-good', front: q('Kể ba việc có ích của vi khuẩn.', 'Name three helpful things bacteria do.'), back: q('Phân huỷ xác sinh vật, làm đạm cho cây đậu, làm sữa chua. Trong ruột, chúng còn giúp tiêu hoá.', 'They break down dead things, feed bean plants and make yogurt. In the gut they also help digestion.'), figure: { svg: picBean, alt: q('Nốt rễ cây đậu có vi khuẩn.', 'Bean root nodules with bacteria.') } },
          { id: 'r-ba-bad', front: q('Bệnh tả và bệnh lao lây qua đường nào? Dùng kháng sinh thế nào cho đúng?', 'How do cholera and tuberculosis spread? How should antibiotics be used?'), back: q('Tả: đường ăn uống. Lao: đường thở. Kháng sinh chỉ dùng khi bác sĩ kê, đúng lời dặn; không diệt được virus.', 'Cholera: food and water. Tuberculosis: the air. Antibiotics: only when a doctor prescribes them, just as told; they do not kill viruses.'), figure: { svg: picSpread, alt: q('Nước bẩn và người đang ho.', 'Dirty water and a person coughing.') } },
          { id: 'r-ba-food', front: q('Vì sao cá để lạnh, phơi khô hay ướp muối thì lâu hỏng?', 'Why does chilled, dried or salted fish keep longer?'), back: q('Vì vi khuẩn tăng rất chậm khi lạnh hoặc thiếu nước. Chúng không chết hết, nên thức ăn vẫn có thể hỏng.', 'Bacteria grow very slowly when it is cold or when water is short. They do not all die, so the food can still spoil.'), figure: { svg: picKeep, alt: q('Tủ lạnh, cá khô, hũ cá muối.', 'A fridge, dried fish, a jar of salted fish.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
