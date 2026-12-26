/* p6-weight-gravity — Khối lượng, trọng lượng và lực hấp dẫn
 * (KHTN 6, Chương VIII Bài 43, Kết nối tri thức; trang 154–156).
 * Sources:
 *  - Chương trình GDPT 2018 môn KHTN lớp 6.
 *  - NASA Planetary Fact Sheet - Metric (https://nssdc.gsfc.nasa.gov/planetary/factsheet/), accessed 2026-12-25.
 *  - NASA Mars & Moon Fact Sheets (https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html, https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html), accessed 2026-12-25.
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 * Facts checked on 2026-12-25: the three NASA pages above were opened again. Gravity: Earth 9.8, Mars 3.7 (3.73), Moon 1.6 (1.62) m/s²,
 *  so a 1 kg object is pulled with 9.8 N, 3.7 N and 1.6 N. The textbook table has 3.6 N for Mars and 1.7 N for the Moon; this lesson keeps NASA's numbers.
 * The mass of the space suit (50 kg) is a supposed number ("giả sử").
 * Arrow lengths are to scale wherever two forces are compared.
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
  /* A spring scale hanging from (x, y): max newtons, k px for each newton, lab = numbers written on it.
   * N = reading (null: the window is covered). The hook comes out as far as the pointer goes down. Gives the drawing and the hook height. */
  function spring(x, y, N, max, k, lab) {
    var zero = y + 34, low = zero + max * k + 18, hook = low + 14 + (N || 0) * k, s = C(x, y + 8, 7, 'none', '#475569', 3), i;
    s += P('M' + x + ',' + low + ' L' + x + ',' + hook, null, '#475569', 4) + R(x - 38, y + 16, 76, low - y - 16, '#ffffff', BLUE, 10);
    if (N === null) return { s: s + T(x, zero + max * k / 2 + 8, '?'), hook: hook };
    for (i = 0; i <= max; i++) s += '<path class="tick" d="M' + (x + (i % 5 ? 18 : 10)) + ',' + (zero + i * k) + ' L' + (x + 28) + ',' + (zero + i * k) + '" stroke="#475569" stroke-width="' + (i % 5 ? 1.5 : 2.5) + '"/>';
    lab.forEach(function (v) { s += T(x - 16, zero + v * k + 8, String(v)); });
    s += '<path class="pointer" data-newton="' + N + '" d="M' + (x + 8) + ',' + (zero + N * k) + ' L' + (x + 34) + ',' + (zero + N * k) + '" stroke="' + RED + '" stroke-width="4.5"/>';
    return { s: s, hook: hook };
  }
  /* ---------- things; those that hang have their hook at (0, 0), those that stand have their foot at (0, 0) ---------- */
  function force(x1, y1, x2, y2, col, cls) {   // one arrow; its whole length from tail to tip is the size of the force
    var d = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / d, v = (y2 - y1) / d, h = Math.min(12, d * 0.6), r = function (n) { return Math.round(n * 10) / 10; };
    return '<path class="' + (cls || 'force') + '" d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + ' M' + r(x2 - u * h - v * h * 0.7) + ',' + r(y2 - v * h + u * h * 0.7) + ' L' + x2 + ',' + y2 + ' L' + r(x2 - u * h + v * h * 0.7) + ',' + r(y2 - v * h - u * h * 0.7) + '" fill="none" stroke="' + (col || RED) + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function apple() { return P('M0,0 L0,14', null, '#78350f', 4) + P('M0,16 Q-22,4 -24,26 Q-22,50 -8,50 Q0,46 8,50 Q22,50 24,26 Q22,4 0,16 Z', '#ef4444', '#991b1b') + P('M2,10 Q12,-2 22,4 Q14,14 2,10 Z', '#4ade80', GREEN, 2); }
  function kid(arms) { return C(0, -118, 20, '#fde7d3', '#9a3412') + P('M-20,-122 Q-18,-142 0,-141 Q18,-142 20,-122 Q0,-132 -20,-122 Z', '#292524', INK, 2) + C(-7, -117, 2.5, INK) + C(7, -117, 2.5, INK) + P('M-7,-109 Q0,-104 7,-109', null, '#9a3412', 2.5) + arms + P('M-18,-94 L18,-94 L20,-44 L-20,-44 Z', '#60a5fa', BLUE) + P('M-20,-44 L20,-44 L18,-4 L4,-4 L0,-30 L-4,-4 L-18,-4 Z', '#475569', INK) + P('M-20,0 L-2,0 M4,0 L22,0', null, INK, 7); }
  function arm(d) { return P(d, null, '#9a3412', 13) + P(d, null, '#fde7d3', 8); }
  function car() { return P('M-58,-43 L-42,-77 L30,-77 L52,-43 Z', '#bfdbfe', '#1e3a8a') + P('M-76,-17 L-76,-35 Q-74,-45 -62,-45 L60,-45 Q76,-43 78,-29 L78,-17 Z', '#f59e0b', '#92400e') + P('M-6,-75 L-6,-45', null, '#1e3a8a', 3) + C(-42, -15, 15, '#334155', INK) + C(-42, -15, 5, '#cbd5e1') + C(44, -15, 15, '#334155', INK) + C(44, -15, 5, '#cbd5e1'); }
  function sack(w, h, fill, edge) { return P('M0,0 L0,12 M' + (-w * 0.2) + ',12 L' + w * 0.2 + ',12 Q' + w * 0.62 + ',' + h * 0.3 + ' ' + w * 0.5 + ',' + h + ' L' + -w * 0.5 + ',' + h + ' Q' + -w * 0.62 + ',' + h * 0.3 + ' ' + -w * 0.2 + ',12 Z', fill, edge); }
  function astronaut() {
    return R(-28, -66, 14, 40, '#cbd5e1', '#475569', 5) + P('M14,-54 L36,-42 M-10,-54 L-34,-36', null, '#475569', 16) + P('M14,-54 L36,-42 M-10,-54 L-34,-36', null, '#ffffff', 10) + P('M-9,-24 L-12,-4 M9,-24 L14,-4', null, '#475569', 18) + P('M-9,-24 L-12,-4 M9,-24 L14,-4', null, '#ffffff', 12) + R(-18, -62, 36, 42, '#ffffff', '#475569', 9) + R(-9, -48, 18, 10, '#93c5fd', BLUE, 3) + C(0, -78, 19, '#ffffff', '#475569') + E(3, -78, 12, 10, '#1e3a8a', '#64748b', 2);
  }
  var BRICKS = P('M-20,0 L20,0 L20,-26 L-20,-26 Z M-6,-26 L-6,-34 L6,-34 L6,-26', '#94a3b8', '#334155');
  function balance(x, y, left, right) {   // a level beam; pans hang at x - 62 and x + 62
    return P('M' + x + ',' + (y + 112) + ' L' + x + ',' + y + ' M' + (x - 40) + ',' + (y + 112) + ' L' + (x + 40) + ',' + (y + 112), null, '#475569', 6) + P('M' + (x - 62) + ',' + y + ' L' + (x + 62) + ',' + y, null, '#475569', 6) + C(x, y, 6, '#facc15', '#a16207') +
      [-62, 62].map(function (d) { return P('M' + (x + d) + ',' + y + ' L' + (x + d - 34) + ',' + (y + 78) + ' M' + (x + d) + ',' + y + ' L' + (x + d + 34) + ',' + (y + 78), null, '#64748b', 2) + P('M' + (x + d - 40) + ',' + (y + 78) + ' L' + (x + d + 40) + ',' + (y + 78) + ' Q' + (x + d) + ',' + (y + 98) + ' ' + (x + d - 40) + ',' + (y + 78) + ' Z', '#dbeafe', BLUE); }).join('') + at(x - 62, y + 78, 1, left) + at(x + 62, y + 78, 1, right);
  }
  var APPLE = at(0, -50, 1, apple());
  var picHook = card(228, R(8, 8, 188, 166, '#dbeafe', '#93c5fd', 12) + P('M10,146 L194,146 L194,164 Q194,172 186,172 L18,172 Q10,172 10,164 Z', '#86efac') + P('M150,146 L150,112', null, '#78350f', 7) + C(150, 92, 24, '#4ade80', GREEN) + at(80, 146, 1, astronaut()) +
    R(204, 8, 188, 166, '#1e293b', '#475569', 12) + P('M206,146 L390,146 L390,164 Q390,172 382,172 L214,172 Q206,172 206,164 Z', '#cbd5e1') + E(240, 158, 16, 5, '#94a3b8') + E(350, 162, 20, 5, '#94a3b8') + C(364, 34, 12, '#60a5fa', '#bfdbfe', 2) + [[222, 28], [250, 52], [330, 60], [376, 88], [218, 98]].map(function (d) { return C(d[0], d[1], 2, '#ffffff'); }).join('') + at(292, 112, 1, astronaut()) + P('M236,140 Q250,108 262,96', null, '#ffffff', 2.5) + E(300, 146, 26, 4, '#94a3b8') +
    T(102, 196, 'Trái Đất', 'Earth', null, 23) + T(298, 196, 'Mặt Trăng', 'the Moon', null, 23));
  var picBalance = card(176, balance(200, 34, APPLE, at(-12, 0, 0.8, BRICKS) + at(20, 0, 0.55, BRICKS)));
  var picDrop = card(200, P('M20,34 L206,22', null, '#78350f', 9) + E(70, 28, 34, 14, '#4ade80', GREEN) + E(140, 24, 22, 11, '#4ade80', GREEN) + E(214, 20, 16, 8, '#4ade80', GREEN) + '<g opacity="0.3">' + at(200, 24, 0.8, apple()) + '</g><g opacity="0.55">' + at(200, 68, 0.8, apple()) + '</g>' + at(200, 116, 1, apple()) + P('M176,38 L176,104 M224,38 L224,104', null, '#94a3b8', 3) + floor(182) + P('M290,182 L296,168 M300,182 L300,164 M310,182 L304,168', null, GREEN, 3));
  var picDir = card(206, floor(18) + P('M120,18 L120,74', null, '#475569', 4) + P('M120,72 L86,108 L154,108 Z', '#fde68a', '#a16207') + C(120, 114, 9, '#facc15', '#a16207') + force(120, 98, 120, 176) + P('M280,30 L280,186', null, '#94a3b8', 3).replace('/>', ' stroke-dasharray="8 8"/>') + force(280, 84, 280, 132) + floor(194));
  function hung(x, N, max, k, lab, inner) { var s = spring(x, 6, N, max, k, lab); return s.s + at(x, s.hook, 1, inner); }
  var picWeigh = card(258, hung(200, 2, 10, 9, [0, 5, 10], apple()) + force(200, 212, 200, 250));
  var picTen = card(362, hung(200, 20, 20, 5, [0, 10, 20], sack(84, 74, '#fef3c7', '#a16207')) + T(200, 326, '2 kg'));
  var W3 = [{ id: 'earth', n: 9.8, vi: 'Trái Đất', en: 'Earth', fill: '#60a5fa', edge: BLUE, r: 24 }, { id: 'mars', n: 3.7, vi: 'Hoả tinh', en: 'Mars', fill: '#fb923c', edge: '#9a3412', r: 17 }, { id: 'moon', n: 1.6, vi: 'Mặt Trăng', en: 'Moon', fill: '#e2e8f0', edge: '#64748b', r: 11 }];
  function newton(x, y, n, col) { var t = String(n); return T(x, y, t.replace('.', ',') + ' N', t + ' N', col, 23); }
  function mass(x, y, n) { var t = String(n); return T(x, y, t.replace('.', ',') + ' kg', t + ' kg', INK, 23); }
  var picWorlds = card(300, W3.map(function (w, i) {   // arrows: 10 px for each newton
    var m = [66, 194, 326][i];
    return R(m - 60, 8, 120, 186, '#ffffff', '#94a3b8', 12, 'planet-card') + C(m, 38, w.r, w.fill, w.edge) + '<g opacity="0.55">' + at(m, 98, 0.8, BRICKS) + '</g>' + force(m, 88, m, 88 + w.n * 10, RED) + T(m, 218, w.vi, w.en, null, 23) + newton(m, 268, w.n, RED);
  }).join(''));
  var picPull = card(150, C(96, 74, 46, '#1e3a8a', INK) + C(82, 56, 4, '#0f172a') + C(98, 52, 4, '#0f172a') + C(92, 68, 4, '#0f172a') + C(310, 74, 34, '#fef3c7', '#a16207') + P('M288,50 Q304,74 288,98 M332,50 Q316,74 332,98', null, '#a16207', 2.5) + force(142, 74, 190, 74) + force(276, 74, 228, 74));
  var picTwoSacks = card(328, (function () {   // same kind of scale; the bag of cotton wool is bigger, the bag of rice pulls more
    var a = hung(104, 2, 10, 9, [0, 5, 10], sack(100, 92, '#ffffff', '#64748b')), b = hung(296, 6, 10, 9, [0, 5, 10], sack(56, 54, '#fef3c7', '#a16207'));
    return a + b + T(104, 292, 'bông', 'cotton') + T(296, 292, 'gạo', 'rice');
  })());
  var picSlope = card(196, P('M20,176 L380,96 L380,182 L20,182 Z', '#d6d3d1', '#78716c') + '<g transform="translate(200 136) rotate(-12.5)">' + P('M-96,-26 L-96,-96 Q-94,-106 -84,-106 L50,-106 Q66,-104 74,-84 L84,-62 Q100,-58 100,-42 L100,-26 Z', '#fbbf24', '#92400e') + R(-80, -94, 118, 56, '#e0f2fe', '#1e3a8a', 6) + C(-56, -20, 18, '#334155', INK) + C(-56, -20, 6, '#cbd5e1') + C(62, -20, 18, '#334155', INK) + C(62, -20, 6, '#cbd5e1') + '</g>' + C(166, 52, 4, INK) + T(166, 88, '?'));
  function slip(x, text, en) { return R(x, 22, 124, 88, '#fefce8', '#a16207', 6) + P('M' + (x + 14) + ',96 L' + (x + 110) + ',96', null, '#d6d3d1', 2) + T(x + 62, 56, text, en, INK, 24); }
  var picSlips = card(130, slip(10, '0,15', '0.15') + at(200, 34, 1.15, apple()) + slip(266, '1,5', '1.5'));
  function parcel(w, h, fill, edge) { return P('M0,0 L0,14 M' + -w / 2 + ',14 L' + w / 2 + ',14 L' + w / 2 + ',' + h + ' L' + -w / 2 + ',' + h + ' Z', fill, edge) + P('M' + (-w / 2) + ',28 L' + w / 2 + ',28', null, edge, 3); }
  var picTwoPacks = card(292, (function () {
    var s = spring(200, 6, null, 12, 7, []);
    return s.s + P('M200,' + s.hook + ' L104,' + (s.hook + 26) + ' M200,' + s.hook + ' L296,' + (s.hook + 26), null, '#475569', 3) + at(104, s.hook + 26, 1, parcel(110, 96, '#dbeafe', BLUE)) + at(296, s.hook + 26, 1, parcel(110, 96, '#dcfce7', GREEN)) + mass(104, s.hook + 80, 0.6) + mass(296, s.hook + 80, 0.9);
  })());
  function tome(x, y, rot, op) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')"' + (op ? ' opacity="' + op + '"' : '') + '>' + P('M-34,-9 L34,-9 L34,9 L-34,9 Z', '#f87171', '#991b1b') + P('M-30,-4 L30,-4 M-30,3 L30,3', null, '#ffffff', 2) + '</g>'; }
  var picTome = card(214, P('M20,40 L160,40 M36,40 L36,64 M144,40 L144,64', null, '#92400e', 7) + tome(66, 26, 0) + tome(186, 60, 25, 0.4) + tome(208, 118, 55) + P('M176,96 L170,76 M196,86 L190,66', null, '#94a3b8', 3) + tome(316, 170, 0) + floor(182) + T(120, 120, 'đang rơi', 'falling') + T(316, 126, 'nằm yên', 'at rest'));
  var picGrapes = card(222, [[-28, -92], [-10, -96], [10, -94], [28, -90], [-20, -78], [0, -80], [20, -76]].map(function (d) { return C(108 + d[0], 214 - 28 + d[1] + 10, 12, '#a78bfa', '#5b21b6', 2); }).join('') + P('M108,92 L112,74', null, GREEN, 4) + P('M54,128 L162,128 L150,140 L66,140 Z', '#cbd5e1', '#475569') + R(48, 140, 120, 62, '#e2e8f0', '#475569', 10) + R(62, 150, 92, 40, '#ffffff', '#64748b', 5) + T(108, 178, '300 g') + R(214, 40, 170, 130, '#fefce8', '#a16207', 6) + T(299, 78, 'gói nho', 'bag of grapes') + T(299, 144, '3 000 N'));
  var picThree = card(196, P('M0,150 Q200,122 400,150 L400,182 Q400,196 386,196 L14,196 Q0,196 0,182 Z', '#86efac', GREEN) + at(200, 138, 0.9, car()) + at(56, 40, 0.8, apple()) + P('M56,100 L56,122', null, '#94a3b8', 3) + P('M330,96 Q318,56 350,32 Q366,60 340,96 L332,112 M346,46 L334,98', '#f1f5f9', '#64748b', 2.5) + P('M362,100 Q352,110 362,120', null, '#94a3b8', 3));
  var picFive = card(300, (function () {   // a scale that ends at 5 N and four things from the shop
    var s = spring(62, 40, 0, 5, 20, [0, 5]);
    function thing(x, y, art, t) { return at(x, y, 1, art) + T(x, y + 26, t); }
    return s.s + thing(200, 112, P('M-9,-100 L9,-100 L9,-86 Q24,-78 24,-62 L24,0 L-24,0 L-24,-62 Q-24,-78 -9,-86 Z', '#bae6fd', BLUE) + R(-10, -106, 20, 9, BLUE, BLUE, 2) + P('M-24,-46 L24,-46 M-24,-22 L24,-22', null, BLUE, 2), '1 kg') + thing(320, 112, C(0, -30, 30, '#fb923c', '#c2410c') + P('M0,-60 L6,-68', null, GREEN, 4), '250 g') +
      thing(200, 250, P('M-26,-58 Q-36,-52 -34,-40 L-32,0 L32,0 L34,-40 Q36,-52 26,-58 Z', '#f8fafc', '#475569') + R(-28, -72, 56, 15, '#64748b', '#334155', 4) + C(0, -26, 14, '#dbeafe', BLUE, 2), '400 g') + thing(320, 250, P('M-20,-60 L20,-60 L20,0 L-20,0 Z M-20,-60 L-8,-78 L8,-78 L20,-60 M8,-72 L16,-94', '#fbcfe8', '#be185d') + C(0, -28, 9, '#ffffff', '#be185d', 2), '180 g');
  })());
  var picToss = card(214, at(112, 200, 1, kid(arm('M-14,-86 L-34,-56') + arm('M14,-86 L44,-106'))) + floor(204) + C(210, 42, 15, '#f97316', '#9a3412') + P('M198,34 Q210,44 222,34 M210,27 L210,57', null, '#9a3412', 2) + P('M196,76 L190,92 M210,76 L210,96 M224,76 L230,92', null, '#94a3b8', 3.5));
  var picSum = card(250, at(14, 8, 0.86, balance(102, 24, APPLE, at(0, 0, 0.8, BRICKS))) + P('M200,14 L200,236', null, '#cbd5e1', 4) + (function () { var s = spring(300, 0, 2, 10, 5, [0, 10]); return s.s + at(300, s.hook, 1, apple()); })() + T(102, 206, 'khối lượng', 'mass', BLUE) + T(300, 210, 'trọng lượng', 'weight', RED));

  function o(vi, en, fvi, fen, ok) { var r = { text: q(vi, en), feedback: q(fvi, fen) }; if (ok) r.correct = true; return r; }

  KL.registerLesson({
    id: 'p6-weight-gravity',
    version: 2,
    minutes: 30,
    summary: q('Vì sao nhà du hành mặc bộ đồ 50 kg (giả sử) mà vẫn nhảy được trên Mặt Trăng?',
      'How can an astronaut in a 50 kg suit (a supposed number) still jump on the Moon?'),

    terms: [
      { vi: 'khối lượng', en: 'mass', note: q('số đo lượng chất của vật; đo bằng cân, đơn vị kilôgam (kg)', 'how much matter an object has; measured with a balance, in kilograms (kg)') },
      { vi: 'lực hấp dẫn', en: 'gravitational force', note: q('lực hút giữa mọi vật có khối lượng', 'the pull between all objects that have mass') },
      { vi: 'trọng lượng', en: 'weight', note: q('độ lớn lực hút của Trái Đất lên vật, kí hiệu P; đo bằng lực kế, đơn vị niutơn (N)', 'the size of Earth’s pull on an object, symbol P; measured with a spring scale, in newtons (N)') },
      { vi: 'lực hút của Trái Đất', en: 'Earth’s pull', note: q('lực kéo mọi vật theo phương thẳng đứng, chiều từ trên xuống', 'the force that pulls everything vertically downward') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Trọng lượng, lực hấp dẫn', en: 'Weight and gravity' }, url: 'https://www.youtube.com/watch?v=Pn5RoxtrmkI' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Khối lượng và trọng lượng', en: 'Mass and weight' }, url: 'https://www.youtube.com/watch?v=KGFOkIWiqro' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Lực hấp dẫn', en: 'Gravity' }, url: 'https://www.youtube.com/watch?v=voNLYr2HN2Q' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Mass vs weight on Earth and Moon for kids (tiếng Anh)', 'Mass vs weight (English)'), url: search('mass vs weight gravity Earth and Moon for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Measuring weight with a spring scale (tiếng Anh)', 'Spring scale weight (English)'), url: search('measuring weight in newtons spring scale kids') }
    ],

    steps: {
      hook: {
        scenario: q('Giả sử bộ đồ du hành có khối lượng 50 kg. Trên Trái Đất, mặc vào là khó bước. Lên Mặt Trăng, nhà du hành lại nhảy được.', 'Suppose a space suit has a mass of 50 kg. On Earth it is hard to walk in. On the Moon, the astronaut can jump in it.'),
        figure: { svg: picHook, alt: q('Bên trái, nhà du hành đứng trên cỏ ở Trái Đất. Bên phải, nhà du hành ấy nhảy lên khỏi mặt đất ở Mặt Trăng.', 'On the left an astronaut stands on grass on Earth. On the right the same astronaut jumps off the ground on the Moon.') },
        text: q('Vẫn là bộ đồ ấy, không bớt đi thứ gì.', 'It is the same suit, with nothing taken off.'),
        prompt: q('Lên Mặt Trăng thì điều gì đã thay đổi?', 'What has changed on the Moon?'),
        options: [
          { text: q('Khối lượng của bộ đồ giảm đi', 'The mass of the suit is smaller') },
          { text: q('Lực hút lên bộ đồ yếu đi', 'The pull on the suit is weaker') },
          { text: q('Lực hút lên bộ đồ không còn', 'The pull on the suit is gone') }
        ],
        answer: 1,
        reveal: q('Bộ đồ vẫn đủ chừng ấy chất nên khối lượng vẫn là 50 kg. Mặt Trăng cũng hút nó, nhưng yếu hơn Trái Đất nhiều.', 'The suit still has all its matter, so its mass is still 50 kg. The Moon pulls it too, but much less than Earth does.')
      },

      explore: {
        intro: q('Hộp mẫu 0,5 kg làm kim chỉ gần 5 N. Con chọn một vật, đoán số rồi xem kim. Mỗi vật chỉ được đoán một lần.', 'The sample box of 0.5 kg makes the pointer show nearly 5 N. Pick an object, guess the number, then watch the pointer. You get one guess for each object.'),
        widget: 'p6-weight-gravity/spring-scale',
        tasks: [
          { id: 'try-two', auto: true, text: q('Đoán đúng 2 vật.', 'Guess 2 objects right.') },
          { id: 'try-all', auto: true, text: q('Đoán đúng cả 4 vật, kể cả hộp bí mật. Vật đoán sai sẽ mở lại sau khi con đoán đúng một vật khác.', 'Guess all 4 objects right, the mystery box too. A missed object opens again after you get another one right.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Khối lượng và trọng lượng', 'Mass and weight'),
            items: [
              { svg: picBalance, alt: q('Cân đĩa thăng bằng: một bên là quả táo, một bên là hai quả cân.', 'A level balance: an apple on one side, two weights on the other.'), text: q('Khối lượng là số đo lượng chất của vật, đo bằng cân, đơn vị kilôgam (kg).', 'Mass tells how much matter an object has. We measure it with a balance, in kilograms (kg).') },
              { svg: picDrop, alt: q('Quả táo rời cành và rơi xuống đất.', 'An apple leaves the branch and falls to the ground.'), text: q('Quả táo rời cành thì rơi xuống, vì Trái Đất hút nó.', 'An apple that leaves the branch falls, because Earth pulls it.') },
              { svg: picDir, alt: q('Chiếc đèn treo trên trần, mũi tên từ bóng đèn chỉ thẳng xuống sàn.', 'A lamp hanging from the ceiling; an arrow from the bulb points straight down to the floor.'), text: q('Lực hút của Trái Đất có phương thẳng đứng, chiều từ trên xuống.', 'Earth’s pull acts along a vertical line, from top to bottom.') },
              { svg: picWeigh, alt: q('Quả táo treo dưới lực kế, kim chỉ 2 N, mũi tên từ quả táo hướng xuống.', 'An apple hanging from a spring scale that shows 2 N; an arrow from the apple points down.'), text: q('Độ lớn của lực hút ấy là trọng lượng, đo bằng lực kế, đơn vị niutơn (N).', 'The size of that pull is the weight. We measure it with a spring scale, in newtons (N).') },
              { svg: picTen, alt: q('Túi 2 kg treo dưới lực kế, kim chỉ gần 20 N.', 'A 2 kg bag hanging from a spring scale that shows nearly 20 N.'), text: q('Trên Trái Đất, số niutơn của trọng lượng gần bằng 10 lần số kilôgam của khối lượng.', 'On Earth, the weight in newtons is nearly 10 times the mass in kilograms.') }
            ]
          },
          {
            type: 'chain',
            title: q('Không chỉ Trái Đất biết hút', 'Not only Earth pulls'),
            items: [
              { svg: picPull, alt: q('Quả bóng nặng và quả bóng nhẹ, hai mũi tên dài bằng nhau hướng vào nhau.', 'A heavy ball and a light ball with two arrows of the same length pointing at each other.'), text: q('Hai vật có khối lượng thì hút lẫn nhau. Đó là lực hấp dẫn.', 'Two objects that have mass pull each other. This is the gravitational force.') },
              { svg: picWorlds, alt: q('Quả cân 1 kg ở ba nơi, mũi tên lực hút dài ngắn khác nhau: Trái Đất 9,8 N, Hoả tinh 3,7 N, Mặt Trăng 1,6 N.', 'A 1 kg weight in three places with pull arrows of different lengths: Earth 9.8 N, Mars 3.7 N, the Moon 1.6 N.'), text: q('Cùng một quả cân 1 kg, mỗi nơi hút nó mạnh yếu khác nhau.', 'The same 1 kg weight is pulled more or less strongly in each place.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('**“Bao gạo nặng 10 kg.”** Hằng ngày ai cũng nói vậy. Trong bài khoa học, 10 kg là khối lượng của bao gạo; còn trọng lượng của nó phải tính bằng niutơn.', '**“The rice weighs 10 kg.”** People say so every day. In science, 10 kg is the mass of the rice; its weight must be given in newtons.') },
          {
            type: 'check',
            question: {
              id: 'p6wg-w1', type: 'mcq', kind: 'explain',
              figure: { svg: picTwoSacks, alt: q('Hai lực kế giống nhau. Túi bông to, kim chỉ 2. Túi gạo nhỏ, kim chỉ 6.', 'Two spring scales of the same kind. The bag of cotton wool is big and its pointer shows 2. The bag of rice is small and its pointer shows 6.') },
              prompt: q('Trái Đất hút túi nào mạnh hơn?', 'Which bag does Earth pull more strongly?'),
              options: [
                o('Túi gạo', 'The bag of rice', 'Đúng rồi. Kim của túi ấy chỉ số lớn hơn.', 'Right. Its pointer shows the larger number.', true),
                o('Túi bông', 'The bag of cotton wool', 'Con so hai cây kim, đừng so hai túi to nhỏ.', 'Compare the two pointers, not the sizes of the bags.'),
                o('Hai túi như nhau', 'Both the same', 'Nếu bị hút như nhau thì hai cây kim phải chỉ thế nào?', 'If the pulls were the same, what would the two pointers show?')
              ],
              explain: q('Số chỉ của lực kế cho biết lực hút của Trái Đất lên vật. Túi to chưa chắc bị hút mạnh.', 'A spring scale shows how strongly Earth pulls an object. A big bag is not always pulled more.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'p6wg-w2', type: 'mcq', kind: 'predict',
              figure: { svg: picSlope, alt: q('Ô tô đỗ trên dốc, thân xe nghiêng theo dốc. Trong xe có một cái móc trên trần, dưới móc là dấu hỏi.', 'A car parked on a slope, tilted with the slope. Inside there is a hook on the roof with a question mark under it.') },
              prompt: q('Xe đỗ yên trên dốc. Trong xe có con gấu nhỏ treo bằng sợi dây. Sợi dây nằm theo hướng nào?', 'A car stands still on a slope. A little bear hangs inside on a string. Which way does the string point?'),
              options: [
                o('Thẳng đứng, xuống dưới', 'Vertically, downward', 'Đúng rồi. Xe nghiêng nhưng lực hút của Trái Đất không nghiêng theo.', 'Right. The car is tilted, but Earth’s pull is not.', true),
                o('Vuông góc với mặt dốc', 'At a right angle to the slope', 'Sợi dây không biết xe đang nghiêng. Lực nào đang kéo con gấu?', 'The string cannot tell that the car is tilted. Which force pulls the bear?'),
                o('Song song với mặt dốc', 'Along the slope', 'Con nghĩ đến chiếc đèn treo trần. Lực nào giữ dây của nó căng?', 'Think of the hanging lamp. Which force keeps its cord tight?')
              ],
              explain: q('Trái Đất kéo con gấu thẳng xuống, dù xe đỗ nghiêng hay phẳng.', 'Earth pulls the bear straight down whether the car is tilted or level.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picSum, alt: q('Quả táo trên cân đĩa ghi khối lượng; quả táo treo dưới lực kế ghi trọng lượng.', 'An apple on a balance marked mass; an apple hanging from a spring scale marked weight.') },
        keyPoints: [
          { svg: picBalance, alt: q('Quả táo trên cân đĩa.', 'An apple on a balance.'), text: q('Khối lượng: đo bằng cân, đơn vị kg.', 'Mass: use a balance, in kg.') },
          { svg: picWeigh, alt: q('Quả táo treo dưới lực kế.', 'An apple hanging from a spring scale.'), text: q('Trọng lượng: đo bằng lực kế, đơn vị N.', 'Weight: use a spring scale, in N.') },
          { svg: picPull, alt: q('Hai quả bóng hút nhau.', 'Two balls pulling each other.'), text: q('Lực hấp dẫn là lực hút giữa các vật có khối lượng.', 'Gravity is the pull between objects that have mass.') }
        ],
        links: [
          { lesson: 'p6-spring', note: q('Bên trong lực kế là một lò xo. Bài này chỉ cách đọc kim lực kế.', 'Inside a spring scale there is a spring. That lesson shows how to read the pointer.') },
          { lesson: 'p6-measuring', note: q('Bài này có cách đo khối lượng bằng cân và cách đổi gam ra kilôgam.', 'That lesson covers measuring mass with a balance and changing grams into kilograms.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p6wg-p1', type: 'mcq', kind: 'connect',
            figure: { svg: picSlips, alt: q('Quả táo ở giữa hai tờ giấy: một tờ ghi 0,15, một tờ ghi 1,5, đều thiếu đơn vị.', 'An apple between two slips of paper: one says 0.15, the other 1.5, both without a unit.') },
            prompt: q('Bạn Hà đo cùng một quả táo bằng cân và bằng lực kế, nhưng quên ghi đơn vị. Số 1,5 là số nào?', 'Ha measured one apple with a balance and with a spring scale but forgot the units. Which reading is 1.5?'),
            options: [
              o('Số niutơn trên lực kế', 'Newtons on the spring scale', 'Đúng rồi. Số niutơn lớn hơn số kilôgam khoảng 10 lần.', 'Right. The number of newtons is about 10 times the number of kilograms.', true),
              o('Số kilôgam trên lực kế', 'Kilograms on the spring scale', 'Dụng cụ này đo lực. Lực tính bằng đơn vị nào?', 'This tool measures a force. Which unit is used for a force?'),
              o('Số niutơn trên cân đĩa', 'Newtons on the balance', 'Cân đĩa đo lượng chất. Con xem lại đơn vị của nó.', 'A balance measures the amount of matter. Check its unit again.'),
              o('Số kilôgam trên cân đĩa', 'Kilograms on the balance', 'Nếu vậy thì số còn lại, 0,15, phải là gì?', 'Then what would the other number, 0.15, have to be?')
            ],
            explain: q('Quả táo có khối lượng 0,15 kg. Trái Đất hút nó với lực gần 1,5 N.', 'The apple has a mass of 0.15 kg. Earth pulls it with nearly 1.5 N.')
          },
          {
            id: 'p6wg-p2', type: 'mcq', kind: 'compute',
            figure: { svg: picTwoPacks, alt: q('Hai gói 0,6 kg và 0,9 kg cùng treo dưới một lực kế, mặt số bị che.', 'Two packs of 0.6 kg and 0.9 kg hang together under one spring scale with its window covered.') },
            prompt: q('Con treo cả hai gói sách trong hình vào một lực kế. Kim chỉ gần bằng bao nhiêu?', 'You hang both packs of books in the picture on one spring scale. What does the pointer show, roughly?'),
            options: [
              o('15 N', '15 N', 'Đúng rồi. Lực kế chịu cả hai gói.', 'Right. The scale carries both packs.', true),
              o('1,5 N', '1.5 N', 'Con đã cộng đúng hai số trong hình. Số ấy đang là kilôgam hay niutơn?', 'You added the two numbers well. Is that number in kilograms or in newtons?'),
              o('150 N', '150 N', 'Lực này đủ để giữ một bao gạo to. Con xem lại phép nhân.', 'That would hold a big sack of rice. Check your multiplication.'),
              o('9 N', '9 N', 'Con nhìn lại xem móc lực kế đang giữ mấy gói.', 'Look again: how many packs does the hook hold?')
            ],
            explain: q('Khối lượng cả hai gói là 0,6 + 0,9 = 1,5 (kg). Nhân với 10 được khoảng 15 N.', 'The two packs together have a mass of 0.6 + 0.9 = 1.5 (kg). Ten times that gives about 15 N.')
          },
          {
            id: 'p6wg-p3', type: 'mcq', kind: 'find-error',
            figure: { svg: picTome, alt: q('Quyển sách rơi từ trên giá xuống, rồi nằm yên trên sàn.', 'A book falls off a shelf, then lies still on the floor.') },
            prompt: q('Sách rơi từ giá xuống rồi nằm yên. Minh nói: “Hết rơi là Trái Đất thôi hút.” Lúc nằm yên, lực hút lên sách ra sao so với lúc rơi?', 'A book falls off a shelf, then lies still. Minh says: “It stopped falling, so Earth stopped pulling.” How does the pull at rest compare with the pull while falling?'),
            options: [
              o('Vẫn như lúc đang rơi', 'The same as while falling', 'Đúng rồi. Sách không rơi tiếp vì có sàn nhà đỡ.', 'Right. It does not fall further because the floor holds it up.', true),
              o('Nhỏ hơn lúc đang rơi', 'Smaller than while falling', 'Quyển sách có mất bớt chất khi chạm sàn không?', 'Did the book lose any matter when it touched the floor?'),
              o('Lớn hơn lúc đang rơi', 'Larger than while falling', 'Sách chạm sàn kêu to, nhưng khối lượng của nó có tăng không?', 'It lands with a bang, but did its mass grow?'),
              o('Không còn chút nào nữa', 'No longer there at all', 'Con thử đặt sách lên lòng bàn tay. Tay có thấy bị đè không?', 'Rest a book on your palm. Do you feel it press down?')
            ],
            explain: q('Trái Đất hút sách mọi lúc, rơi hay nằm yên cũng vậy. Vật nằm yên là nhờ có vật khác đỡ.', 'Earth pulls the book all the time, falling or not. It lies still because something holds it up.')
          },
          {
            id: 'p6wg-p4', type: 'mcq', kind: 'compute',
            figure: { svg: picGrapes, alt: q('Chùm nho trên cân, mặt cân hiện 300 g. Tờ giấy bên cạnh ghi 3 000 N.', 'Grapes on a scale that shows 300 g. The paper beside it says 3 000 N.') },
            prompt: q('Lan cân gói nho được 300 g rồi ghi trọng lượng là 3 000 N. Cô bảo số ấy sai. Trọng lượng gói nho gần bằng bao nhiêu?', 'Lan’s bag of grapes has a mass of 300 g. She writes its weight as 3 000 N. The teacher says that is wrong. What is the weight, roughly?'),
            options: [
              o('3 N', '3 N', 'Đúng rồi. Lan quên đổi đơn vị trước khi nhân.', 'Right. Lan forgot to change the unit before multiplying.', true),
              o('30 N', '30 N', 'Con đổi lại xem: 1 kg bằng bao nhiêu gam?', 'Check the change of units: how many grams make 1 kg?'),
              o('0,3 N', '0.3 N', 'Con đổi đơn vị đúng rồi. Còn một bước nữa mới ra niutơn.', 'You changed the unit well. One more step gives newtons.'),
              o('300 N', '300 N', 'Con đang dùng số gam làm số niutơn. Lan sai ở bước nào trước đó?', 'You used the number of grams as newtons. Which earlier step did Lan miss?')
            ],
            explain: q('300 g = 0,3 kg. Nhân với 10 được khoảng 3 N.', '300 g = 0.3 kg. Ten times that gives about 3 N.')
          },
          {
            id: 'p6wg-p5', type: 'mcq', kind: 'what-if',
            figure: { svg: picWorlds, alt: q('Lực hút lên vật 1 kg: Trái Đất 9,8 N, Hoả tinh 3,7 N, Mặt Trăng 1,6 N.', 'Pull on a 1 kg object: Earth 9.8 N, Mars 3.7 N, the Moon 1.6 N.') },
            prompt: q('Hình cho biết lực hút lên vật 1 kg. Một xe tự hành treo hộp 2 kg vào lực kế, kim chỉ 7,4 N. Xe đang ở đâu?', 'The picture gives the pull on a 1 kg object. A rover hangs a 2 kg box on a spring scale and reads 7.4 N. Where is the rover?'),
            options: [
              o('Trên Hoả tinh', 'On Mars', 'Đúng rồi. Mỗi kilôgam của hộp bị hút 3,7 N.', 'Right. Each kilogram of the box is pulled with 3.7 N.', true),
              o('Trên Trái Đất', 'On Earth', 'Ở đây riêng 1 kg đã bị hút bao nhiêu niutơn rồi?', 'How many newtons does 1 kg alone get here?'),
              o('Trên Mặt Trăng', 'On the Moon', 'Con tính xem hộp 2 kg ở nơi này bị hút bao nhiêu.', 'Work out the pull on a 2 kg box here.'),
              o('Ở một nơi khác', 'Somewhere else', 'Con nhớ số trong hình là của vật 1 kg, còn hộp này thì sao?', 'The numbers in the picture are for 1 kg. What about this box?')
            ],
            explain: q('7,4 : 2 = 3,7 (N) cho mỗi kilôgam. Đó là số của Hoả tinh.', '7.4 ÷ 2 = 3.7 (N) for each kilogram. That is the number for Mars.')
          },
          {
            id: 'p6wg-p6', type: 'mcq', kind: 'explain',
            figure: { svg: picThree, alt: q('Trên mặt đất có chiếc ô tô đang đỗ; quả táo và chiếc lông chim đang rơi xuống.', 'A car is parked on the ground; an apple and a feather are falling.') },
            prompt: q('Trái Đất hút cả ba vật trong hình. Những vật nào cũng hút Trái Đất?', 'Earth pulls all three things in the picture. Which of them also pull Earth?'),
            options: [
              o('Cả ba vật', 'All three of them', 'Đúng rồi. Vật nào có khối lượng cũng hút vật khác.', 'Right. Anything that has mass pulls other things.', true),
              o('Chỉ ô tô', 'Only the car', 'Quả táo nhẹ hơn, nhưng nó có khối lượng không?', 'The apple is lighter, but does it have mass?'),
              o('Ô tô và táo', 'The car and the apple', 'Lông chim rất nhẹ. Nhẹ có phải là không có khối lượng?', 'A feather is very light. Does light mean no mass at all?'),
              o('Không vật nào', 'None of them', 'Con xem lại hình hai quả bóng: có mấy mũi tên?', 'Look back at the two balls: how many arrows are there?')
            ],
            explain: q('Lực hấp dẫn luôn có ở cả hai phía. Trái Đất quá lớn nên con không thấy nó nhúc nhích.', 'Gravity always works both ways. Earth is so huge that you cannot see it move.')
          }
        ]
      },

      apply: {
        intro: q('Giờ con dùng số kilôgam và số niutơn vào việc thật.', 'Now use kilograms and newtons for real things.'),
        figure: { svg: picFive, alt: q('Lực kế đo đến 5 N. Bên cạnh là nước uống, cam, muối và sữa, món nào cũng ghi số kilôgam hoặc số gam.', 'A spring scale that goes up to 5 N. Beside it: water, an orange, salt and milk, each marked in kilograms or grams.') },
        mission: q('Con tìm khối lượng ghi trên hai món đồ trong bếp, rồi ước lượng trọng lượng của chúng ra niutơn.', 'Find the mass printed on two things in the kitchen, then estimate their weight in newtons.'),
        questions: [
          {
            id: 'p6wg-a1', type: 'mcq', kind: 'real-world',
            figure: { svg: picFive, alt: q('Lực kế đo đến 5 N và bốn món: chai nước 1 kg, quả cam 250 g, hũ muối 400 g, hộp sữa 180 g.', 'A spring scale that goes up to 5 N and four things: a 1 kg bottle of water, a 250 g orange, a 400 g jar of salt, a 180 g box of milk.') },
            prompt: q('Lực kế này chỉ đo đến 5 N. Treo quá mức ấy thì lò xo có thể hỏng. Con không được treo món nào?', 'This spring scale only goes up to 5 N. More than that may ruin the spring. Which thing must you not hang on it?'),
            options: [
              o('Chai nước 1 kg', 'The 1 kg bottle of water', 'Đúng rồi. Chai này kéo lực kế gần 10 N.', 'Right. This bottle pulls the scale with nearly 10 N.', true),
              o('Quả cam 250 g', 'The 250 g orange', 'Con đổi số gam ra kilôgam rồi so với chai nước.', 'Change the grams into kilograms, then compare with the bottle.'),
              o('Hũ muối 400 g', 'The 400 g jar of salt', 'Số 400 trông to, nhưng nó đi với đơn vị nào?', 'The number 400 looks big, but which unit goes with it?'),
              o('Hộp sữa 180 g', 'The 180 g box of milk', 'Con đổi 180 g ra kilôgam xem được bao nhiêu.', 'Change 180 g into kilograms and see what you get.')
            ],
            explain: q('Ba món kia đều dưới 0,5 kg nên kéo chưa tới 5 N.', 'The other three are all under 0.5 kg, so they pull with less than 5 N.')
          },
          {
            id: 'p6wg-a2', type: 'mcq', kind: 'real-world',
            figure: { svg: picToss, alt: q('Một bạn nhỏ vừa tung quả bóng, bóng đang bay lên trên cao.', 'A child has just tossed a ball and it is going up.') },
            prompt: q('Con tung bóng lên. Bóng đã rời tay. Vì sao nó bay chậm dần rồi rơi xuống?', 'You toss a ball up. It has left your hand. Why does it slow down and then fall?'),
            options: [
              o('Trái Đất đang hút nó', 'Earth keeps pulling it', 'Đúng rồi. Trái Đất kéo bóng xuống cả lúc bóng đang bay lên.', 'Right. Earth pulls the ball down even while the ball is going up.', true),
              o('Tay con vẫn đẩy nó đi', 'Your hand still pushes it', 'Bóng đã rời tay rồi. Tay còn chạm vào nó không?', 'The ball has left your hand. Is the hand still touching it?'),
              o('Không khí ép xuống', 'Air presses it down', 'Lúc bóng đang rơi, không khí giúp nó rơi hay cản nó lại?', 'While the ball falls, does the air help it or hold it back?'),
              o('Mặt Trăng đang hút nó', 'The Moon keeps pulling it', 'Mặt Trăng ở rất xa. Vật nào ở ngay dưới chân con?', 'The Moon is very far away. What is right under your feet?')
            ],
            explain: q('Vì luôn bị Trái Đất kéo xuống nên bóng bay chậm dần, dừng lại rồi rơi.', 'Earth pulls it down all the time, so the ball slows, stops and falls.')
          },
          {
            id: 'p6wg-a3', type: 'open', kind: 'real-world',
            prompt: q('Trên Mặt Trăng, Nam nhấc bộ đồ 50 kg thấy nhẹ tay (giả sử). Nam nói: “Bộ đồ mất bớt chất rồi.” Con giải thích cho Nam, dùng hai từ khối lượng và trọng lượng.', 'On the Moon, Nam lifts the 50 kg suit and it feels light (just suppose). He says: “The suit has lost some matter.” Explain it to him, using the words mass and weight.'),
            points: [
              q('Khối lượng là lượng chất, nên bộ đồ vẫn là 50 kg', 'Mass is the amount of matter, so the suit is still 50 kg'),
              q('Trọng lượng là độ lớn lực hút lên bộ đồ, đo bằng niutơn', 'Weight is the size of the pull on the suit, in newtons'),
              q('Mặt Trăng hút yếu hơn Trái Đất nên trọng lượng nhỏ đi', 'The Moon pulls less than Earth, so the weight is smaller')
            ],
            model: q('Bộ đồ không mất gì cả, khối lượng của nó vẫn là 50 kg. Cái thay đổi là trọng lượng, tức là lực hút lên bộ đồ. Mặt Trăng hút yếu hơn Trái Đất nên Nam thấy nhẹ tay.', 'The suit has lost nothing: its mass is still 50 kg. What changed is its weight, the pull on the suit. The Moon pulls less than Earth, so it feels light.'),
            explain: q('Đổi chỗ thì lực hút đổi, còn lượng chất thì không.', 'In a new place the pull changes, but the amount of matter does not.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-wg-mass', front: q('Khối lượng là gì, đo bằng gì?', 'What is mass, and how do we measure it?'), back: q('Là số đo lượng chất của vật. Đo bằng cân, đơn vị kilôgam (kg).', 'The amount of matter in an object. Use a balance; the unit is the kilogram (kg).'), figure: { svg: picBalance, alt: q('Quả táo trên cân đĩa.', 'An apple on a balance.') } },
          { id: 'r-wg-wgt', front: q('Trọng lượng là gì, đo bằng gì?', 'What is weight, and how do we measure it?'), back: q('Là độ lớn lực hút của Trái Đất lên vật, kí hiệu P. Đo bằng lực kế, đơn vị niutơn (N).', 'The size of Earth’s pull on an object, symbol P. Use a spring scale; the unit is the newton (N).'), figure: { svg: picWeigh, alt: q('Quả táo treo dưới lực kế.', 'An apple hanging from a spring scale.') } },
          { id: 'r-wg-dir', front: q('Lực hút của Trái Đất có phương và chiều thế nào?', 'Along which line, and which way, does Earth pull?'), back: q('Phương thẳng đứng, chiều từ trên xuống. Dây treo đèn luôn căng theo phương ấy.', 'Along a vertical line, downward. The cord of a hanging lamp always lies along it.'), figure: { svg: picDir, alt: q('Đèn treo và mũi tên chỉ xuống.', 'A hanging lamp with an arrow pointing down.') } },
          { id: 'r-wg-rel', front: q('Trên Trái Đất, biết số kilôgam thì ước lượng số niutơn thế nào?', 'On Earth, how do you get newtons from kilograms?'), back: q('Nhân số kilôgam với 10. Ví dụ 2 kg thì gần 20 N. Đang là gam thì đổi ra kilôgam trước.', 'Multiply the kilograms by 10. For example, 2 kg gives nearly 20 N. Change grams into kilograms first.'), figure: { svg: picTen, alt: q('Túi 2 kg treo dưới lực kế.', 'A 2 kg bag under a spring scale.') } },
          { id: 'r-wg-grav', front: q('Lực hấp dẫn là gì?', 'What is the gravitational force?'), back: q('Là lực hút giữa mọi vật có khối lượng. Mỗi nơi hút mạnh yếu khác nhau: Trái Đất hút mạnh hơn Mặt Trăng.', 'The pull between all objects that have mass. It differs from place to place: Earth pulls more than the Moon.'), figure: { svg: picWorlds, alt: q('Lực hút lên vật 1 kg ở ba nơi.', 'The pull on a 1 kg object in three places.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
