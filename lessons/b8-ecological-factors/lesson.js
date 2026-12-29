/* Lesson: b8-ecological-factors — Môi trường và các nhân tố sinh thái (KHTN 8 KNTT · Bài 41). */
/* Nguồn đọc thêm (24/12/2026):
 * - Cá rô phi: 5,6 / 30 / 42 °C là số trong SGK. FAO ghi cá rô phi vằn có thể chết khi nước lạnh tới 11–12 °C, nóng tới 42 °C:
 *   https://www.fao.org/fishery/docs/CDrom/aquaculture/I1129m/file/en/en_niletilapia.htm
 *   Vì vậy bài luôn ghi "theo SGK" và không coi nước lạnh là an toàn cho cá thật.
 * - Sán lá gan (sống trong ống mật, trứng theo phân ra ngoài, nở trong nước): https://www.cdc.gov/dpdx/fascioliasis/index.html
 * Bản 3, đọc 26/12/2026:
 * - Vải cần vài tuần mát lạnh mùa đông để ra hoa (dưới 20 °C); ở TP Hồ Chí Minh nhiệt độ thấp nhất không xuống dưới 20 °C, năng suất rất thất thường:
 *   FAO, Lychee production in the Asia-Pacific region, https://www.fao.org/4/ac681e/ac681e05.htm
 * - Enzyme làm việc tốt nhất trong một khoảng nhiệt hẹp, nóng quá thì biến tính: OpenStax Biology 2e, 6.5 và 44.2,
 *   https://openstax.org/books/biology-2e/pages/6-5-enzymes ; https://openstax.org/books/biology-2e/pages/44-2-biogeography
 * - Vô sinh, hữu sinh: https://openstax.org/books/biology-2e/pages/44-1-the-scope-of-ecology
 * - Nguồn của các cảnh trong trò chơi ghi ở đầu widgets.js.
 * - Gừng hợp chỗ bóng nhẹ: chưa mở được nguồn, nên câu b8ef-p4 ghi "giả sử".
 * Các loài A, C, D, K, M và phần trăm ánh nắng là số giả sử.
 */
(function (root) {
  'use strict';
  var S = root.KL.svg;
  var T = S.t;
  var card = S.card;

  var K = '#334155', INK = '#0f172a', BLUE = '#0369a1', GREEN = '#15803d', BROWN = '#92400e', ORANGE = '#c2410c', VIOLET = '#7c3aed', RED = '#b91c1c';
  function label(x, y, vi, en, fill, anchor, size) { return T(x, y, vi, en, { size: size || 23, weight: 800, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size, anchor) { return label(x, y, s, s, fill, anchor, size || 22); }   // one text for both languages
  function path(d, fill, stroke, w, extra) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 0) + '" stroke-linejoin="round" stroke-linecap="round"' + (extra ? ' ' + extra : '') + '/>'; }
  function line(x1, y1, x2, y2, stroke, w, extra) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round"' + (extra ? ' ' + extra : '') + '/>'; }
  function rect(x, y, w, h, fill, stroke, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 12 : r) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>'; }
  function circle(x, y, r, fill, stroke, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 1.5) + '"' : '') + '/>'; }
  function oval(x, y, a, b, fill, stroke, w) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 1.5) + '"' : '') + '/>'; }
  function at(x, y, k, inner, flip) { return '<g transform="translate(' + x + ',' + y + ') scale(' + (flip ? -k : k) + ',' + k + ')">' + inner + '</g>'; }
  function tree(c) { c = c || '#16a34a'; return rect(-5, -30, 10, 30, BROWN, null, 2) + circle(0, -48, 24, c, '#14532d', 2) + circle(-16, -38, 15, c) + circle(16, -38, 15, c); }
  function fish(c, mark) { c = c || '#0284c7'; return path('M18,0L32,-10V10Z', c, K, 1.5) + oval(0, 0, 21, 11, c, K) + circle(-12, -3, 2.4, '#fff') + (mark ? circle(4, -1, 6, '#f97316', '#fff', 2) : ''); }
  function worm() { return path('M-34,4Q-22,-10 -10,2Q2,14 14,2Q26,-10 36,-4', 'none', '#be5b50', 8) + circle(34, -5, 1.6, INK); }
  function sun() { var s = ''; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += line((Math.cos(a) * 19).toFixed(1), (Math.sin(a) * 19).toFixed(1), (Math.cos(a) * 26).toFixed(1), (Math.sin(a) * 26).toFixed(1), '#f59e0b', 3); } return s + circle(0, 0, 15, '#facc15', '#d97706', 2); }
  function thermo(top) { return rect(-5, -30, 10, 40, '#fff', '#64748b', 5) + rect(-2.5, top, 5, 12 - top, '#dc2626', null, 1) + circle(0, 14, 9, '#dc2626', '#64748b', 2); }
  function cow() { return rect(-30, -32, 56, 24, '#b45309', '#78350f', 10) + line(-22, -8, -22, 4, '#78350f', 6) + line(18, -8, 18, 4, '#78350f', 6) + oval(34, -34, 12, 9, '#b45309', '#78350f', 2) + path('M28,-42Q24,-52 32,-50M40,-42Q44,-52 38,-50', 'none', '#78350f', 3) + circle(38, -36, 1.8, INK); }
  function snail() { return path('M-20,8Q0,14 24,8L28,-6', 'none', '#a16207', 7) + circle(0, -4, 13, '#d97706', '#78350f', 2) + path('M-6,-4Q-6,-11 1,-10Q8,-8 5,-1Q1,4 -1,-3', 'none', '#78350f', 2); }
  function rice() { return path('M0,0Q-3,-24 -16,-40M0,0Q0,-28 2,-46M0,0Q4,-22 16,-34', 'none', GREEN, 4) + path('M2,-46Q14,-54 20,-38', 'none', '#ca8a04', 6); }
  function bird() { return oval(0, 0, 16, 10, '#38bdf8', K) + circle(-14, -8, 7, '#38bdf8', K) + path('M-20,-8L-30,-5L-20,-4Z', '#f59e0b') + circle(-16, -10, 1.6, INK) + path('M-2,-2Q8,-16 20,-10Q12,2 0,4Z', '#1d4ed8', K, 1.2); }
  function mushroom() { return rect(-5, -16, 10, 16, '#fef3c7', BROWN, 3) + path('M-20,-14Q0,-42 20,-14Z', '#b45309', '#78350f', 2); }
  function farmer() { return circle(0, -46, 9, '#fcd9b6', '#9a3412') + path('M-18,-50L0,-64L18,-50Z', '#fde68a', '#a16207', 2) + rect(-10, -36, 20, 24, '#2563eb', null, 5) + line(-5, -12, -5, 0, K, 5) + line(5, -12, 5, 0, K, 5); }
  function grub() { return [-20, -10, 0, 10].map(function (x, i) { return circle(x, i % 2 ? 0 : 3, 8, '#84cc16', '#3f6212'); }).join('') + circle(20, -2, 9, '#4d7c0f', '#365314') + circle(22, -4, 1.7, '#fff'); }
  function kingfisher() { return oval(0, 0, 15, 11, '#0ea5e9', K) + circle(-13, -10, 9, '#0ea5e9', K) + path('M-21,-11L-44,-6L-20,-6Z', '#1f2937') + oval(-2, 4, 9, 6, '#fb923c') + circle(-15, -12, 1.8, '#fff'); }
  function larva() { return path('M0,-10Q6,0 0,12', 'none', '#57534e', 4) + circle(0, -12, 4.5, '#57534e') + line(-6, 2, 6, 0, '#57534e', 2); }
  function raindrop() { return path('M0,-18C10,-4 12,2 12,6C12,22 -12,22 -12,6C-12,2 -10,-4 0,-18Z', '#38bdf8', BLUE, 2); }

  /* Four habitats, each drawn as a real place with a living thing in it */
  function place(x, y, fill, color, inner, vi, en) { return rect(x, y, 178, 112, fill, color) + inner + label(x + 89, y + 134, vi, en, color); }
  var mistletoe = path('M0,0Q-10,-20 -24,-26M0,0Q2,-24 0,-36M0,0Q12,-18 26,-22', 'none', '#4d7c0f', 3) +
    [[-24, -28], [0, -40], [26, -24]].map(function (p) { return oval(p[0], p[1], 10, 5, '#84cc16', '#3f6212'); }).join('') + circle(-8, -14, 4, '#fde047', '#a16207', 1) + circle(10, -12, 4, '#fde047', '#a16207', 1);
  var picPlaces = card(
    place(14, 12, '#ecfccb', GREEN, rect(17, 92, 172, 29, '#86efac', null, 8) + at(66, 96, 1, tree()) + at(140, 98, 1, cow()), 'Trên cạn', 'On land') +
    place(208, 12, '#e0f2fe', BLUE, rect(211, 44, 172, 77, '#7dd3fc', null, 8) + at(272, 84, 1.2, fish()) + at(346, 66, 0.8, fish('#64748b')), 'Dưới nước', 'In water') +
    place(14, 184, '#fef3c7', BROWN, rect(17, 212, 172, 81, '#d6a77a', null, 8) + line(20, 212, 186, 212, '#16a34a', 5) + at(100, 252, 1.3, worm()), 'Trong đất', 'In soil') +
    place(208, 184, '#fae8ff', '#86198f', path('M218,268Q290,238 376,262', 'none', BROWN, 12) + at(296, 250, 1.1, mistletoe), 'Trên vật chủ', 'On a host'), 354);

  /* Hook: the same kind of tree in two places, one with fruit, one with leaves only. */
  function lychee(fruit) {
    return rect(-7, -44, 14, 44, BROWN, null, 2) + circle(0, -78, 38, '#16a34a', '#14532d', 2) + circle(-34, -60, 24, '#16a34a') + circle(34, -60, 24, '#16a34a') +
      (fruit ? [[-40, -56], [-26, -66], [-12, -92], [0, -62], [14, -84], [28, -58], [42, -64], [-4, -106]].map(function (p) { return circle(p[0], p[1], 6, '#dc2626', '#7f1d1d', 1); }).join('') : '');
  }
  var picHook = card(rect(14, 14, 178, 166, '#e0f2fe', '#0369a1') + rect(208, 14, 178, 166, '#fff7ed', ORANGE) +
    rect(17, 150, 172, 27, '#86efac', null, 8) + rect(211, 150, 172, 27, '#86efac', null, 8) + at(103, 156, 1, lychee(true)) + at(297, 156, 1, lychee(false)) +
    label(103, 208, 'Bắc Giang', 'Bac Giang', BLUE) + label(297, 208, 'TP Hồ Chí Minh', 'Ho Chi Minh City', ORANGE, null, 22), 246);

  /* Non-living things around a rice plant; living things around it; both side by side for the summary */
  function wind() { return path('M0,0H52Q66,0 60,-12M0,14H78Q92,14 86,26', 'none', '#64748b', 4); }
  var picFactors = card(line(200, 16, 200, 206, '#cbd5e1', 2.5) + at(40, 64, 1, sun()) + at(100, 64, 1.2, raindrop()) + at(152, 60, 1.1, thermo(-10)) + at(24, 124, 1, wind()) +
    path('M140,142L150,128L166,130L176,144Z', '#a8a29e', '#57534e', 2) +
    at(246, 84, 1.1, rice()) + at(330, 62, 1.1, bird()) + at(250, 134, 1, grub()) + at(338, 134, 1, fish()) +
    label(100, 186, 'Vô sinh', 'Abiotic', BLUE) + label(300, 186, 'Hữu sinh', 'Biotic', GREEN), 230);
  var soil = rect(10, 170, 380, 26, '#d6a77a', null, 8);
  var picAbiotic = card(soil + at(200, 172, 2, rice()) + at(56, 56, 1.3, sun()) + at(104, 134, 1.2, raindrop()) + at(286, 62, 1, wind()) +
    S.arrow(88, 70, 150, 96, '#d97706', 4) + S.arrow(284, 108, 248, 120, '#64748b', 4) + label(200, 224, 'Nắng, nước, gió: vô sinh', 'Sunlight, water, wind: abiotic', BLUE), 258);
  var weed = path('M0,0Q-14,-18 -26,-20M0,0Q-4,-24 -10,-36M0,0Q6,-24 12,-34M0,0Q14,-16 28,-18', 'none', '#65a30d', 5);
  var picBiotic = card(soil + at(200, 172, 2, rice()) + at(112, 100, 1.1, grub()) + at(316, 72, 1.5, bird()) + at(300, 172, 1.2, weed) + at(76, 172, 1.2, weed) +
    label(200, 224, 'Sâu, chim, cỏ: hữu sinh', 'Caterpillar, bird, weeds: biotic', GREEN), 258);
  function stump() { return path('M-14,0V-18H14V0Z', '#b45309', '#78350f', 2) + oval(0, -18, 14, 5, '#fcd34d', '#78350f', 2); }
  var sapling = path('M0,0V-34', 'none', BROWN, 4) + oval(-9, -32, 10, 6, '#22c55e', '#14532d') + oval(9, -40, 10, 6, '#22c55e', '#14532d');
  var picHumans = card(rect(14, 14, 178, 140, '#fef2f2', RED) + rect(208, 14, 178, 140, '#ecfdf5', GREEN) +
    [44, 88].map(function (x) { return at(x, 138, 1, stump()); }).join('') + at(146, 138, 1.2, farmer()) + line(132, 112, 112, 84, BROWN, 4) + path('M104,88L112,76L122,82L114,94Z', '#94a3b8', K, 2) +
    [232, 276, 360].map(function (x) { return at(x, 138, 1, sapling); }).join('') + at(320, 138, 1.2, farmer()) +
    label(103, 184, 'Phá rừng', 'Cutting forest', RED) + label(297, 184, 'Trồng rừng', 'Planting forest', GREEN), 220);

  /* Enzyme: a body with a notch that fits a small round piece. Too cold: far apart; best: joined; too hot: the body has lost its shape. */
  function enzyme(c) { return path('M24,-15A28,28 0 1 0 24,15L6,0Z', c, K, 2.5); }
  var picEnzyme = card([['#dbeafe', BLUE], ['#dcfce7', GREEN], ['#fee2e2', RED]].map(function (c, i) { return rect(10 + i * 130, 12, 120, 152, c[0], c[1]); }).join('') +
    at(34, 52, 0.9, thermo(4)) + at(164, 52, 0.9, thermo(-12)) + at(294, 52, 0.9, thermo(-26)) +
    at(58, 116, 0.9, enzyme('#93c5fd')) + circle(112, 82, 9, '#facc15', K, 2) + at(186, 116, 0.9, enzyme('#86efac')) + circle(204, 116, 9, '#facc15', K, 2) +
    path('M286,128Q294,98 306,112Q318,132 330,114Q342,98 350,118Q358,138 368,106', 'none', '#ef4444', 9) + circle(344, 72, 9, '#facc15', K, 2) +
    label(70, 194, 'Chậm', 'Slow', BLUE) + label(200, 194, 'Tốt nhất', 'Best', GREEN) + label(330, 194, 'Hỏng', 'Damaged', RED), 230);

  /* The weather of a place (short bar) fits inside what the plant can stand (long bar) */
  var picFit = card(at(46, 84, 1.3, sapling) + label(230, 40, 'Cây chịu được', 'What the plant can stand', GREEN) + rect(92, 74, 276, 22, '#86efac', GREEN, 6) +
    at(46, 150, 1, sun()) + label(230, 134, 'Thời tiết ở đây', 'The weather here', BLUE) + rect(150, 168, 150, 22, '#7dd3fc', BLUE, 6), 208);

  /* Tolerance curve. Axis x = 60 + 6.4 × T; the curve is the same function as act() in widgets.js (the test compares them). */
  function act(T) { if (T <= 5.6 || T >= 42) return 0; var u = T <= 30 ? (T - 5.6) / 24.4 : (42 - T) / 12; return u * u * (3 - 2 * u); }
  function tx(T) { return +(60 + T * 6.4).toFixed(2); }
  var curve = ''; for (var i = 0; i <= 91; i++) curve += (i ? 'L' : 'M') + tx(5.6 + i * 0.4) + ',' + (238 - 120 * act(5.6 + i * 0.4)).toFixed(1);
  var picTolerance = card(
    rect(60, 118, 35.84, 120, '#fee2e2', null, 0) + rect(tx(42), 118, 51.2, 120, '#fee2e2', null, 0) +
    line(60, 238, 392, 238, K, 3) + line(60, 238, 60, 62, K, 3) + path('M54,72L60,60L66,72', 'none', K, 3) +
    [0, 10, 20, 30, 40, 50].map(function (T) { return line(tx(T), 238, tx(T), 244, K, 2, 'class="tick-' + T + '"') + (T < 50 ? same(tx(T), 266, String(T), K, 21) : ''); }).join('') +
    path(curve, 'none', '#1d4ed8', 4, 'class="tol-curve"') +
    line(tx(5.6), 118, tx(5.6), 238, RED, 2, 'class="tol-min" stroke-dasharray="5 5"') + line(tx(30), 118, tx(30), 238, GREEN, 2, 'class="tol-opt" stroke-dasharray="5 5"') + line(tx(42), 118, tx(42), 238, RED, 2, 'class="tol-max" stroke-dasharray="5 5"') +
    label(tx(5.6) + 4, 80, '5,6', '5.6', RED) + label(tx(30) - 10, 80, 'Cực thuận', 'Optimum', GREEN) + same(tx(42), 80, '42', RED, 23) +
    label(24, 28, 'Mức sống khoẻ của cá', 'How well the fish live', K, 'start') + label(226, 294, 'Nhiệt độ nước (°C)', 'Water temperature (°C)', K), 332);

  /* The same curve with its zones coloured; 20 and 35 °C as in the game's model are not printed. */
  function band(a, b, fill, cls) { return '<rect class="' + cls + '" x="' + tx(a) + '" y="118" width="' + (tx(b) - tx(a)).toFixed(2) + '" height="120" fill="' + fill + '"/>'; }
  var picZones = card(band(5.6, 20, '#fde68a', 'stress') + band(20, 35, '#86efac', 'optimal') + band(35, 42, '#fde68a', 'stress') +
    line(60, 238, 392, 238, K, 3) + path(curve, 'none', '#1d4ed8', 4) + line(tx(30), 118, tx(30), 238, GREEN, 2, 'stroke-dasharray="5 5"') +
    label(tx(27.5), 34, 'Thuận lợi', 'Optimal range', GREEN) + S.arrow(tx(27.5), 68, tx(27.5), 104, GREEN, 4) +
    S.arrow(150, 278, 142, 246, '#92400e', 4) + S.arrow(286, 278, 306, 246, '#92400e', 4) + label(218, 304, 'Chống chịu', 'Stress zone', '#92400e'), 338);

  /* b8ef-p5: who eats whom around the lake (arrows go from the eaten to the eater). It does not show what happens next. */
  var picConnect = card(rect(8, 104, 384, 128, '#bae6fd', null, 10) + path('M8,104Q50,96 100,104Q150,112 200,104Q250,96 300,104Q350,112 392,104', 'none', BLUE, 3) +
    at(40, 50, 1, sun()) + at(96, 56, 1.1, thermo(-26)) + at(200, 150, 1.3, fish('#0e7490')) + [[84, 134], [104, 146], [66, 154]].map(function (p) { return at(p[0], p[1], 1, larva()); }).join('') +
    at(328, 72, 1.1, kingfisher()) + line(300, 86, 372, 86, BROWN, 6) + S.arrow(118, 148, 164, 150, ORANGE, 4) + S.arrow(230, 132, 292, 96, ORANGE, 4) +
    label(204, 194, 'Cá K', 'Fish K', INK) + label(80, 196, 'Ấu trùng', 'Larvae', INK) + label(262, 26, 'Bói cá', 'Kingfisher', INK, 'end'), 240);

  var picSummary = card(at(44, 86, 0.9, tree()) + at(118, 60, 1, fish()) + at(48, 132, 0.9, worm()) + at(120, 134, 1, grub()) + label(84, 172, '4 nơi sống', '4 habitats', GREEN) + line(172, 20, 172, 200, '#cbd5e1', 2.5) +
    line(200, 130, 384, 130, K, 3) + path('M214,130C250,130 270,48 304,48C334,48 344,130 368,130', 'none', '#1d4ed8', 4) + line(214, 130, 214, 142, RED, 3) + line(368, 130, 368, 142, RED, 3) +
    label(290, 172, 'Giới hạn', 'Tolerance range', BLUE), 212);

  root.KL.registerLesson({
    id: 'b8-ecological-factors',
    version: 3,
    minutes: 30,
    summary: {
      vi: 'Vì sao mỗi loài chỉ sống tốt ở một số nơi, và nhiệt độ nước ảnh hưởng tới cá rô phi thế nào?',
      en: 'Why does each species live well only in certain places, and how does water temperature affect tilapia?'
    },
    terms: [
      { vi: 'môi trường sống', en: 'habitat' },
      { vi: 'nhân tố vô sinh và nhân tố hữu sinh', en: 'abiotic and biotic factors' },
      { vi: 'giới hạn sinh thái', en: 'ecological tolerance range' },
      { vi: 'điểm cực thuận và khoảng chống chịu', en: 'optimum point and stress zone' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Cô Định', verified: '2026-12-17', title: { vi: 'Nhân tố sinh thái và giới hạn sinh thái', en: 'Ecological factors and tolerance' }, url: 'https://www.youtube.com/watch?v=gXC8eimM9gM' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Môi trường sống của sinh vật', en: 'Where living things live' }, url: 'https://www.youtube.com/watch?v=_bcEjtyowUs' },
      { kind: 'video', lang: 'vi', source: 'Bùi Loan_Khoa học tự nhiên', verified: '2026-12-17', title: { vi: 'Bài giảng nhân tố sinh thái', en: 'Lesson on ecological factors' }, url: 'https://www.youtube.com/watch?v=gLDNyahGb1M' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Abiotic and biotic factors in ecosystems', en: 'Abiotic and biotic factors in ecosystems' },
        url: 'https://www.youtube.com/results?search_query=abiotic+and+biotic+factors+middle+school+biology'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Ecological tolerance curve explained', en: 'Ecological tolerance curve explained' },
        url: 'https://www.youtube.com/results?search_query=ecological+tolerance+curve+optimal+stress+zone'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Nhà Nam đem cây vải từ Bắc Giang vào trồng ở TP Hồ Chí Minh. Cây lớn nhanh, lá xanh tốt. Vậy mà năm nào nó cũng hầu như không ra hoa.',
          en: 'Nam’s family took a lychee tree from Bac Giang in the north and planted it in Ho Chi Minh City. It grows fast and its leaves are green. Yet every year it has almost no flowers.'
        },
        prompt: {
          vi: 'Theo con, vì sao cây vải ấy khó ra hoa?',
          en: 'Why do you think this lychee tree hardly flowers?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Cây vải ở Bắc Giang sai quả đỏ; cây vải ở TP Hồ Chí Minh chỉ có lá xanh.',
            en: 'The lychee tree in Bac Giang is full of red fruit; the one in Ho Chi Minh City has only green leaves.'
          }
        },
        options: [
          { text: { vi: 'Vì ở đó thiếu những tuần lạnh mà cây vải cần', en: 'Because it misses the cool weeks that lychee trees need' } },
          { text: { vi: 'Vì ở đó ít nắng hơn nên cây không đủ sức ra hoa', en: 'Because there is less sun, so the tree is too weak to flower' } },
          { text: { vi: 'Vì cây đã đổi chỗ một lần thì không bao giờ ra hoa nữa', en: 'Because a tree that has been moved once never flowers again' } },
          { text: { vi: 'Vì lá nhiều quá, phải cắt hết lá thì cây mới có hoa', en: 'Because it has too many leaves; cut them all and it will flower' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Cây vải thường cần vài tuần mát lạnh mùa đông thì mới ra hoa. TP Hồ Chí Minh ấm quanh năm nên cây chủ yếu ra lá. Sống được ở một nơi chưa chắc đã sống tốt ở đó.',
          en: 'Lychee trees usually need a few cool weeks in winter before they flower. Ho Chi Minh City is warm all year, so the tree mostly makes leaves. Being able to live in a place does not mean living well there.'
        }
      },
      explore: {
        intro: {
          vi: 'Có ba trò. Con chọn một câu, đoán trước, rồi mới thấy kết quả. Chỉ lần đoán đầu của mỗi câu được tính.',
          en: 'There are three games. Pick a case, guess first, and only then see the result. Only the first guess of each case counts.'
        },
        widget: 'b8-ecological-factors/tolerance-curve',
        tasks: [
          {
            id: 'optimal',
            text: { vi: 'Ở trò “Sống khoẻ hay yếu?”, con đoán đúng ngay lần đầu 4 câu.', en: 'In “Healthy or weak?”, get 4 cases right on the first guess.' },
            auto: true
          },
          {
            id: 'stress',
            text: { vi: 'Ở trò “Do đâu?”, con đoán đúng ngay lần đầu 4 câu.', en: 'In “What caused it?”, get 4 cases right on the first guess.' },
            auto: true
          },
          {
            id: 'lethal',
            text: { vi: 'Ở trò “Loài nào trụ được?”, con đoán đúng ngay lần đầu 4 câu.', en: 'In “Which one survives?”, get 4 cases right on the first guess.' },
            auto: true
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: '**Môi trường sống** là nơi sinh vật sống. Có bốn loại: trên cạn, dưới nước, trong đất và cơ thể sinh vật khác.', en: 'A **habitat** is where a living thing lives. There are four kinds: on land, in water, in soil, and on or in another organism.' },
                svg: picPlaces,
                alt: { vi: 'Bò và cây trên cạn, cá dưới nước, giun trong đất, tầm gửi trên cành cây.', en: 'A cow and a tree on land, fish in water, a worm in soil, mistletoe on a branch.' }
              },
              {
                text: { vi: 'Mọi thứ ảnh hưởng tới sinh vật là **nhân tố sinh thái**. Thứ không sống như nắng, nước, gió là **nhân tố vô sinh**.', en: 'Anything that affects a living thing is an **ecological factor**. Non-living ones, such as sunlight, water and wind, are **abiotic factors**.' },
                svg: picAbiotic,
                alt: { vi: 'Khóm lúa ở giữa, quanh nó có nắng, giọt nước và gió.', en: 'A rice plant with sunlight, a drop of water and wind around it.' }
              },
              {
                text: { vi: 'Sinh vật khác cũng ảnh hưởng tới cây lúa: sâu ăn lá, chim bắt sâu, cỏ tranh nước. Đó là **nhân tố hữu sinh**.', en: 'Other living things affect the rice too: caterpillars eat leaves, birds catch caterpillars, weeds take water. These are **biotic factors**.' },
                svg: picBiotic,
                alt: { vi: 'Khóm lúa ở giữa, quanh nó có con sâu, con chim và hai bụi cỏ.', en: 'A rice plant with a caterpillar, a bird and two clumps of weeds around it.' }
              },
              {
                text: { vi: 'Con người cũng là nhân tố hữu sinh, ảnh hưởng mạnh nhất: có thể phá rừng, cũng có thể trồng lại rừng.', en: 'Humans are a biotic factor too, the one with the strongest effect: they can cut down a forest, and they can replant one.' },
                svg: picHumans,
                alt: { vi: 'Bên trái là gốc cây bị chặt; bên phải là người trồng cây non.', en: 'Left: stumps of cut trees. Right: a person planting young trees.' }
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'b8ef-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Trong sổ ghi chép khảo sát vườn rau của lớp, dòng nào chỉ liệt kê các nhân tố sinh thái vô sinh?',
                en: 'In a class garden survey notebook, which line lists ONLY abiotic ecological factors?'
              },
              explain: {
                vi: 'Độ ẩm đất, nhiệt độ buổi trưa, lượng mưa và hướng gió đều là các điều kiện không sống nên thuộc nhóm nhân tố vô sinh.',
                en: 'Soil moisture, midday temperature, rainfall, and wind direction are all non-living conditions, making them abiotic factors.'
              },
              options: [
                {
                  text: { vi: 'Ánh nắng buổi sáng, giun đất tơi đất và nấm rễ cây', en: 'Morning sunlight, earthworms that loosen soil, and root fungi' },
                  feedback: { vi: 'Giun đất và nấm rễ là sinh vật sống nên thuộc nhân tố hữu sinh.', en: 'Earthworms and root fungi are living biotic factors.' }
                },
                {
                  text: { vi: 'Độ ẩm đất, nhiệt độ buổi trưa, lượng mưa và hướng gió', en: 'Soil moisture, midday temperature, rainfall, and wind direction' },
                  correct: true,
                  feedback: { vi: 'Cả bốn yếu tố đều không phải là sinh vật.', en: 'None of the four is a living thing.' }
                },
                {
                  text: { vi: 'Nhiệt độ không khí, sâu ăn lá và cỏ dại quanh vườn rau', en: 'Air temperature, leaf-eating caterpillars, and weeds around the garden' },
                  feedback: { vi: 'Sâu ăn lá và cỏ dại là sinh vật sống (hữu sinh).', en: 'Caterpillars and weeds are living biotic factors.' }
                }
              ]
            }
          },
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Theo SGK, cá rô phi Việt Nam sống được từ 5,6 °C đến 42 °C. Đó là **giới hạn sinh thái** về nhiệt độ.', en: 'According to the textbook, Vietnam tilapia can live from 5.6 °C to 42 °C. That is their **tolerance range** for temperature.' },
                svg: picTolerance,
                alt: { vi: 'Đường cong đi lên từ 5,6 °C, cao nhất ở 30 °C rồi xuống tới 42 °C.', en: 'The curve rises from 5.6 °C, peaks at 30 °C and falls to 42 °C.' }
              },
              {
                text: { vi: 'Quanh **điểm cực thuận** 30 °C là **khoảng thuận lợi**: cá khoẻ, lớn nhanh. Xa hơn là **khoảng chống chịu**: cá yếu, lớn chậm.', en: 'Around the **optimum**, 30 °C, is the **optimal range**: fish are healthy and grow fast. Further out is the **stress zone**: weak, slow-growing fish.' },
                svg: picZones,
                alt: { vi: 'Dưới đỉnh đường cong là khoảng thuận lợi; hai bên là khoảng chống chịu.', en: 'The optimal range lies under the top of the curve; the stress zone lies on both sides.' }
              },
              {
                text: { vi: 'Vì sao? Enzyme trong cơ thể làm việc tốt nhất trong một khoảng nhiệt hẹp. Lạnh quá thì chậm, nóng quá thì hỏng.', en: 'Why? Enzymes in the body work best within a narrow range of temperatures. Too cold and they slow down; too hot and they are damaged.' },
                svg: picEnzyme,
                alt: { vi: 'Ba ô: lạnh thì enzyme ở xa chất cần xử lí, vừa thì khớp nhau, nóng quá thì enzyme mất hình dạng.', en: 'Three boxes: cold, the enzyme is far from its target; just right, they fit; too hot, the enzyme loses its shape.' }
              },
              {
                text: { vi: 'Trước khi trồng giống mới, người ta so thời tiết với giới hạn của cây. Vải hợp nơi có mùa đông lạnh.', en: 'Before planting a new crop, people compare the weather with what the plant can stand. Lychee suits places with a cool winter.' },
                svg: picFit,
                alt: { vi: 'Thanh thời tiết ngắn hơn và nằm trọn trong thanh mức cây chịu được.', en: 'The weather bar is shorter and lies fully inside the bar of what the plant can stand.' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: 'Lạnh hơn mức cực thuận chưa phải là chết. Càng xa mức đó, sinh vật càng lớn chậm. Ra ngoài giới hạn lâu thì có thể chết.',
              en: 'Colder than the optimum does not mean death. The further away, the slower the growth. Staying beyond the limits may cause death.'
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Bên trái: cây, cá, giun và sâu. Bên phải: đường cong có hai vạch giới hạn.', en: 'Left: a tree, a fish, a worm and a caterpillar. Right: a curve with two limit marks.' }
        },
        keyPoints: [
          {
            text: { vi: 'Bốn môi trường sống: cạn, nước, đất và trên cơ thể vật chủ.', en: 'Four habitats: terrestrial, aquatic, soil, and host organisms.' },
            svg: picPlaces,
            alt: { vi: 'Bốn nơi sống: trên cạn, dưới nước, trong đất, trên cành cây chủ.', en: 'Four habitats: on land, in water, in soil, on a host branch.' }
          },
          {
            text: { vi: 'Vô sinh là phần không sống; hữu sinh gồm sinh vật và con người.', en: 'Abiotic factors are non-living; biotic factors include organisms and humans.' },
            svg: picFactors,
            alt: { vi: 'Hai nhóm: nắng, nước, nhiệt độ, gió, đá và lúa, chim, sâu, cá.', en: 'Two groups: sun, water, temperature, wind, stone, and rice, bird, caterpillar, fish.' }
          },
          {
            text: { vi: 'Theo SGK, cá rô phi: giới hạn 5,6–42 °C, cực thuận 30 °C.', en: 'Textbook tilapia limits: 5.6–42 °C, with an optimum at 30 °C.' },
            svg: picTolerance,
            alt: { vi: 'Đường cong có hai vạch giới hạn và vạch cực thuận.', en: 'A curve with two limit lines and an optimum line.' }
          }
        ],
        links: [
          {
            lesson: 'b8-populations-communities',
            note: {
              vi: 'Khám phá cách các cá thể cùng loài hợp thành quần thể và nhiều loài tạo nên quần xã sinh vật.',
              en: 'See how individuals form populations and how species interact inside biological communities.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8ef-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: { vi: 'Sán lá gan trưởng thành sống trong ống mật của bò. Trứng sán theo phân ra ngoài và nở trong nước. Lúc trưởng thành, sán sống ở môi trường nào?', en: 'Adult liver flukes live in the bile ducts of cattle. Their eggs leave with the dung and hatch in water. Which habitat do the adults live in?' },
            explain: { vi: 'Một loài có thể đổi môi trường sống theo từng giai đoạn. Sán trưởng thành sống trong cơ thể vật chủ.', en: 'A species can change habitat from stage to stage. Adult flukes live inside the body of a host.' },
            options: [
              {
                text: { vi: 'Môi trường trong đất, vì trứng theo phân rơi xuống đất', en: 'Soil, because the eggs fall to the ground with dung' },
                feedback: { vi: 'Đề hỏi sán trưởng thành. Trứng rơi xuống đất là một giai đoạn khác.', en: 'The question is about adult flukes. Eggs on the ground are another stage.' }
              },
              {
                text: { vi: 'Môi trường sinh vật, vì sán ở trong cơ thể con bò', en: 'Living organisms, because the flukes are inside cattle' },
                correct: true,
                feedback: { vi: 'Cơ thể bò là nơi sống của sán trưởng thành.', en: 'The body of the cow is where adult flukes live.' }
              },
              {
                text: { vi: 'Môi trường dưới nước, vì trứng sán nở ở trong nước', en: 'Water, because the eggs of the flukes hatch in water' },
                feedback: { vi: 'Nước là nơi trứng nở. Con đọc lại xem đề hỏi sán ở giai đoạn nào.', en: 'Water is where the eggs hatch. Read again which stage the question asks about.' }
              }
            ]
          },
          {
            id: 'b8ef-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: { vi: 'Giả sử cá A chịu được nhiệt độ 8–38 °C. Nước ao đang 26 °C nhưng rất ít oxygen. Minh nói: "26 °C nằm trong giới hạn nên cá chắc chắn khoẻ." Minh nhầm ở đâu?', en: 'Suppose fish A tolerates 8–38 °C. The pond is at 26 °C but has very little oxygen. Minh says: "26 °C is within the limits, so the fish must be healthy." Where is Minh wrong?' },
            explain: { vi: 'Giới hạn sinh thái được xét cho từng nhân tố. Nhiệt độ phù hợp chưa đủ, nước còn phải có đủ oxygen.', en: 'Tolerance limits apply to each factor separately. A suitable temperature is not enough; the water also needs enough oxygen.' },
            options: [
              {
                text: { vi: 'Nhiệt độ chỉ là một nhân tố, thiếu oxygen vẫn hại cá', en: 'Temperature is only one factor; low oxygen still harms fish' },
                correct: true,
                feedback: { vi: 'Cá chịu tác động của nhiều nhân tố cùng lúc. Một nhân tố vượt giới hạn là cá đã gặp nguy.', en: 'Many factors act on the fish at once. One factor beyond its limit is enough to put fish in danger.' }
              },
              {
                text: { vi: 'Nhiệt độ 26 °C nằm ngoài giới hạn mà cá A chịu được', en: 'At 26 °C the water is outside the limits of fish A' },
                feedback: { vi: '26 nằm giữa 8 và 38 nên nhiệt độ này vẫn trong giới hạn.', en: '26 lies between 8 and 38, so this temperature is within the limits.' }
              },
              {
                text: { vi: 'Cá A chỉ khoẻ khi nước giữ đúng một mức nhiệt độ', en: 'Fish A is healthy only at one exact water temperature' },
                feedback: { vi: 'Cá sống được trong cả một khoảng nhiệt độ, không chỉ ở một mức.', en: 'The fish can live over a whole range of temperatures, not at just one.' }
              }
            ]
          },
          {
            id: 'b8ef-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: { vi: 'Giả sử tôm M chịu được nhiệt độ 10–36 °C. Nước nuôi hạ còn 7 °C trong nhiều ngày. Điều gì có thể xảy ra?', en: 'Suppose shrimp M tolerates 10–36 °C. The water stays at 7 °C for many days. What may happen?' },
            explain: { vi: '7 < 10 nên nhiệt độ đã ra ngoài giới hạn sinh thái của tôm M. Lạnh càng lâu thì nguy cơ chết càng cao.', en: '7 < 10, so the temperature is outside the tolerance range of shrimp M. The longer the cold lasts, the higher the risk of death.' },
            options: [
              {
                text: { vi: 'Tôm vẫn lớn bình thường, vì 7 °C khá gần với 10 °C', en: 'Shrimp grow normally, because 7 °C is quite close to 10 °C' },
                feedback: { vi: '“Gần” chưa đủ. Con đặt 7 lên trục số, xem nó rơi vào phía nào của 10.', en: '“Close” is not enough. Put 7 on a number line and see on which side of 10 it falls.' }
              },
              {
                text: { vi: 'Nhiều tôm có thể chết, vì 7 °C đã thấp hơn giới hạn dưới', en: 'Many shrimp may die, because 7 °C is below the lower limit' },
                correct: true,
                feedback: { vi: 'Nước lạnh dưới giới hạn và kéo dài nhiều ngày thì tôm có thể chết.', en: 'When water stays below the limit for days, shrimp may die.' }
              },
              {
                text: { vi: 'Tôm chỉ lớn chậm lại, vì 7 °C thuộc khoảng chống chịu', en: 'Shrimp only grow slowly, because 7 °C is in the stress zone' },
                feedback: { vi: 'Khoảng chống chịu vẫn nằm trong giới hạn 10–36 °C. Con xem 7 có nằm trong đó không.', en: 'The stress zone is still inside the 10–36 °C limits. Check whether 7 is in there.' }
              }
            ]
          },
          {
            id: 'b8ef-p4',
            type: 'mcq',
            kind: 'real-world',
            prompt: { vi: 'Giả sử dưới tán nhãn còn 70% ánh nắng. Ngô cần ít nhất 90%, gừng hợp với 60–80%, lúa cần ít nhất 85%. Nên trồng xen cây nào dưới tán?', en: 'Suppose 70% of the sunlight remains under longan trees. Maize needs at least 90%, ginger suits 60–80%, rice needs at least 85%. Which crop should grow there?' },
            explain: { vi: 'Mỗi loài cây có giới hạn riêng về ánh sáng. Trồng xen cây chịu bóng dưới cây cao giúp dùng được cả hai lớp ánh sáng.', en: 'Each plant has its own limits for light. Growing shade-tolerant crops under tall trees uses both layers of light.' },
            options: [
              {
                text: { vi: 'Cây ngô', en: 'Maize' },
                feedback: { vi: '70% ít hơn mức 90% mà ngô cần, nên ngô sẽ mọc yếu.', en: '70% is less than the 90% maize needs, so maize would grow weakly.' }
              },
              {
                text: { vi: 'Cây gừng', en: 'Ginger' },
                correct: true,
                feedback: { vi: '70% nằm trong khoảng 60–80% hợp với gừng.', en: '70% lies within the 60–80% that suits ginger.' }
              },
              {
                text: { vi: 'Cây lúa', en: 'Rice' },
                feedback: { vi: '70% ít hơn mức 85% mà lúa cần, nên lúa sẽ mọc yếu.', en: '70% is less than the 85% rice needs, so rice would grow weakly.' }
              }
            ]
          },
          {
            id: 'b8ef-p5',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Nắng chiếu xuống hồ nước nóng. Mũi tên từ ấu trùng sang cá K, từ cá K sang chim bói cá.', en: 'Sun over a warm lake. Arrows go from larvae to fish K and from fish K to a kingfisher.' }
            },
            prompt: { vi: 'Giả sử cá K ăn ấu trùng muỗi và là mồi của chim bói cá. Hồ nóng lâu ngày, vượt giới hạn trên của cá K. Lúc đầu điều gì có thể xảy ra?', en: 'Suppose fish K eats mosquito larvae and is prey for kingfishers. The lake stays hotter than fish K’s upper limit. What may happen at first?' },
            explain: { vi: 'Nhiệt độ tác động lên quần thể cá K trước. Sau đó con mồi và loài ăn cá K có thể thay đổi, tức là cả quần xã bị ảnh hưởng.', en: 'Temperature acts on the fish K population first. Then its prey and its predator may change, so the whole community is affected.' },
            options: [
              {
                text: { vi: 'Cá K giảm; ấu trùng muỗi có thể tăng, bói cá có thể thiếu mồi', en: 'Fish K falls; larvae may rise and kingfishers may lack food' },
                correct: true,
                feedback: { vi: 'Nhân tố vô sinh làm quần thể cá K giảm, rồi các loài nối với cá K trong quần xã cũng đổi theo.', en: 'An abiotic factor shrinks the fish K population, and species linked to fish K in the community change too.' }
              },
              {
                text: { vi: 'Cá K giảm; ấu trùng muỗi cũng giảm theo vì chúng là mồi của cá', en: 'Fish K falls; larvae fall as well because they are its prey' },
                feedback: { vi: 'Ít cá K thì ít con ăn ấu trùng hơn, nên lúc đầu ấu trùng khó giảm vì lí do này.', en: 'Fewer fish K means fewer larvae get eaten, so this is no reason for larvae to fall.' }
              },
              {
                text: { vi: 'Chỉ cá K giảm; ấu trùng muỗi và bói cá không bị ảnh hưởng gì', en: 'Only fish K falls; larvae and kingfishers are not affected' },
                feedback: { vi: 'Hai loài này nối với cá K qua thức ăn nên có thể bị ảnh hưởng.', en: 'Both species are linked to fish K through food, so they may be affected.' }
              }
            ]
          },
          {
            id: 'b8ef-p6',
            type: 'mcq',
            kind: 'predict',
            prompt: { vi: 'Giả sử cá C chịu được 18–28 °C, cá D chịu được 9–39 °C. Nếu chỉ xét nhiệt độ, loài nào có thể sống ở nhiều vùng hơn?', en: 'Suppose fish C tolerates 18–28 °C and fish D tolerates 9–39 °C. Looking at temperature alone, which could live in more regions?' },
            explain: { vi: 'Khoảng của cá D rộng 39 − 9 = 30 °C, của cá C rộng 28 − 18 = 10 °C. Ngoài thực tế, nơi sống còn phụ thuộc thức ăn, độ mặn và kẻ thù.', en: 'The range of fish D is 39 − 9 = 30 °C, that of fish C is 28 − 18 = 10 °C. In nature, food, salinity and enemies matter too.' },
            options: [
              {
                text: { vi: 'Cá C, vì giới hạn hẹp nghĩa là cá thích nghi tốt hơn', en: 'Fish C, because a narrow range means it is better adapted' },
                feedback: { vi: 'Giới hạn hẹp nghĩa là ít vùng có nhiệt độ hợp với cá C hơn.', en: 'A narrow range means fewer regions have a temperature that suits fish C.' }
              },
              {
                text: { vi: 'Cá D, vì cá chịu được nhiều mức nhiệt độ hơn cá C', en: 'Fish D, because it can stand more temperatures than fish C' },
                correct: true,
                feedback: { vi: 'Khoảng của cá D rộng 30 °C, của cá C chỉ rộng 10 °C.', en: 'The range of fish D spans 30 °C, that of fish C only 10 °C.' }
              },
              {
                text: { vi: 'Bằng nhau, vì cả hai loài đều sống được ở 18–28 °C', en: 'The same regions, as both species can live at 18–28 °C' },
                feedback: { vi: '18–28 °C chỉ là đoạn chung. Con xem mỗi loài còn sống được ở đâu ngoài đoạn ấy.', en: '18–28 °C is only the shared part. Look at where else each species can live.' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Con dùng những điều vừa học để chăm cá, xem việc người ta làm với dòng sông và đầm sen.',
          en: 'Use what you have learned to look after fish, and to look at what people do to a river and a lotus pond.'
        },
        questions: [
          {
            id: 'b8ef-a1',
            type: 'open',
            kind: 'real-world',
            prompt: { vi: 'Mùa đông, nước ao miền Bắc có thể xuống dưới 10 °C, trong khi cá rô phi khoẻ nhất quanh 30 °C. Người lớn có thể làm 2 việc gì để cá đỡ lạnh? Vì sao?', en: 'In winter, ponds in northern Vietnam can fall below 10 °C, while tilapia do best near 30 °C. Which 2 things can adults do to keep the fish less cold? Why?' },
            explain: { vi: 'Nước càng lạnh, cá càng ăn ít và yếu đi. Theo FAO, cá rô phi vằn có thể chết khi nước lạnh tới 11–12 °C, nên đừng coi 5,6 °C trong sách là mức an toàn. Trẻ em không ra bờ ao một mình.', en: 'The colder the water, the less fish eat and the weaker they get. FAO reports that Nile tilapia can die when water cools to 11–12 °C, so never treat the textbook’s 5.6 °C as a safe level. Children never go to a pond alone.' },
            model: { vi: 'Người lớn giữ ao đủ sâu vì lớp nước sâu nguội chậm hơn lớp mặt. Họ che gió lạnh cho ao để nước mất nhiệt chậm hơn. Họ làm việc này trước khi rét, vì nước quá lạnh làm cá yếu và có thể chết.', en: 'Adults keep the pond deep enough because deep water cools more slowly than the surface. They shelter it from cold wind so the water loses heat more slowly. They do this before the cold comes, because very cold water weakens fish and may kill them.' },
            points: [
              { vi: 'Giữ ao đủ sâu, vì lớp nước sâu nguội chậm hơn lớp mặt.', en: 'Keep the pond deep enough, because deep water cools more slowly than the surface.' },
              { vi: 'Che chắn gió lạnh cho ao, để nước mất nhiệt chậm hơn.', en: 'Shelter the pond from cold wind so that the water loses heat more slowly.' },
              { vi: 'Làm trước khi rét, vì càng gần giới hạn dưới thì cá càng yếu và có thể chết.', en: 'Do this before the cold comes, because near the lower limit fish weaken and may die.' }
            ]
          },
          {
            id: 'b8ef-a2',
            type: 'mcq',
            kind: 'explain',
            prompt: { vi: 'Người ta đắp đập làm khúc sông chảy chậm lại. Nhiều năm sau, họ làm lối đi cho cá di cư. Việc này cho thấy điều gì về con người?', en: 'People build a dam that slows a stretch of river. Years later they add a passage for migrating fish. What does this show about humans?' },
            explain: { vi: 'Con người thuộc nhóm nhân tố hữu sinh nhưng rất đặc biệt, vì có thể thay đổi môi trường rất nhiều, theo cả hướng có hại và có lợi.', en: 'Humans belong to the biotic factors but are a special one, because they can change the environment greatly, for harm or for good.' },
            options: [
              {
                text: { vi: 'Con người là nhân tố vô sinh, vì cái đập không phải vật sống', en: 'Humans are an abiotic factor, because a dam is not alive' },
                feedback: { vi: 'Cái đập không sống, nhưng người xây đập là sinh vật.', en: 'The dam is not alive, but the people who build it are living things.' }
              },
              {
                text: { vi: 'Con người là nhân tố hữu sinh, có thể làm đổi cả nhân tố vô sinh', en: 'Humans are a biotic factor that can also change abiotic factors' },
                correct: true,
                feedback: { vi: 'Người là sinh vật, và việc đắp đập làm đổi dòng chảy, một nhân tố vô sinh.', en: 'Humans are living things, and a dam changes the water flow, an abiotic factor.' }
              },
              {
                text: { vi: 'Con người đứng ngoài, vì chỉ sinh vật hoang dã mới là nhân tố sinh thái', en: 'Humans stand outside, because only wild organisms count as factors' },
                feedback: { vi: 'Việc làm của người có ảnh hưởng tới cá và sông, nên người cũng là nhân tố sinh thái.', en: 'Human actions affect the fish and the river, so humans are an ecological factor too.' }
              }
            ]
          },
          {
            id: 'b8ef-a3',
            type: 'mcq',
            kind: 'explain',
            prompt: { vi: 'Bộ ba nhân tố nào tác động lên cây sen trong đầm đều là nhân tố hữu sinh?', en: 'Which set of three factors acting on lotus plants in a pond is all biotic?' },
            explain: { vi: 'Nhân tố hữu sinh là các sinh vật khác và con người. Mực nước, bùn và mưa thuộc nhóm vô sinh.', en: 'Biotic factors are other organisms and humans. Water level, mud and rain are abiotic.' },
            options: [
              {
                text: { vi: 'Ốc ăn lá, nấm gây bệnh và người chăm sóc sen', en: 'Leaf-eating snails, disease fungi and the lotus grower' },
                correct: true,
                feedback: { vi: 'Ốc, nấm và người đều là sinh vật.', en: 'Snails, fungi and people are all living things.' }
              },
              {
                text: { vi: 'Ốc ăn lá, mực nước đầm và lớp bùn dưới đáy', en: 'Leaf-eating snails, the water level and the bottom mud' },
                feedback: { vi: 'Ốc là hữu sinh, còn mực nước và lớp bùn là vô sinh.', en: 'Snails are biotic, but the water level and the mud are abiotic.' }
              },
              {
                text: { vi: 'Nấm gây bệnh, cỏ mọc chen và lượng mưa trong tháng', en: 'Disease fungi, competing weeds and the monthly rainfall' },
                feedback: { vi: 'Nấm và cỏ là hữu sinh, còn lượng mưa là vô sinh.', en: 'Fungi and weeds are biotic, but rainfall is abiotic.' }
              }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'b8ef-r1',
            front: { vi: 'Kể tên 4 loại môi trường sống chủ yếu của sinh vật?', en: 'Name the 4 main habitats of living organisms.' },
            back: { vi: 'Trên cạn, dưới nước, trong đất và cơ thể vật chủ (kí sinh, cộng sinh).', en: 'Terrestrial, aquatic, soil, and host bodies (parasitic or symbiotic).' }
          },
          {
            id: 'b8ef-r2',
            front: { vi: 'Phân biệt nhân tố vô sinh và nhân tố hữu sinh?', en: 'Distinguish abiotic vs biotic ecological factors.' },
            back: { vi: 'Vô sinh là yếu tố không sống (ánh sáng, nhiệt độ, nước, gió); hữu sinh là sinh vật khác và con người.', en: 'Abiotic are non-living (light, temp, water, wind); biotic are other organisms and humans.' }
          },
          {
            id: 'b8ef-r3',
            front: { vi: 'Giới hạn sinh thái là gì?', en: 'What is an ecological tolerance range?' },
            back: { vi: 'Khoảng giá trị của một nhân tố sinh thái mà sinh vật có thể tồn tại và phát triển ổn định.', en: 'The range of a factor within which a species can survive and develop steadily.' }
          },
          {
            id: 'b8ef-r4',
            front: { vi: 'Theo SGK, ba mốc nhiệt độ của cá rô phi Việt Nam là gì?', en: 'What are the three temperature points for Vietnam tilapia in the textbook?' },
            back: { vi: 'Giới hạn dưới: 5,6 °C; điểm cực thuận: 30 °C; giới hạn trên: 42 °C.', en: 'Lower limit: 5.6 °C; optimum: 30 °C; upper limit: 42 °C.' }
          },
          {
            id: 'b8ef-r5',
            front: { vi: 'Ngoài khoảng thuận lợi nhưng vẫn trong giới hạn sinh thái là khoảng nào?', en: 'What zone lies outside the optimal range but still inside the limits?' },
            back: { vi: 'Khoảng chống chịu: sinh vật còn sống nhưng yếu đi và lớn chậm hơn.', en: 'The stress zone: organisms still survive but are weaker and grow more slowly.' }
          },
          {
            id: 'b8ef-r6',
            front: { vi: 'Vì sao con người là nhân tố hữu sinh đặc biệt?', en: 'Why are humans a special biotic factor?' },
            back: { vi: 'Con người là sinh vật nhưng có thể làm đổi môi trường rất nhiều, theo hướng có hại hoặc có lợi.', en: 'Humans are organisms but can change the environment greatly, for harm or for good.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
