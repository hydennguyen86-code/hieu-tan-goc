/* [Opus] s5-soil - Thành phần và vai trò của đất đối với cây trồng (Khoa học 5, Chủ đề Chất). Original text and figures.
 * The jar and the pots are drawn by the lab's own model (lessons/s5-soil/widgets.js), so pictures and lab match.
 * Layer thicknesses are illustrative (parts out of 20), never presented as measurements.
 * Counting classes: <rect class="layer gravel|sand|clay|humus" data-parts="n"> (from the model), <circle class="bubble">,
 * <path class="worm">, <g class="ant">, <rect class="bacteria">, <g class="tree">, <g class="plant fresh|wilted|yellow">,
 * <path class="mineral">, <path class="drop">, <path class="mud-stream">. tests/s5-soil.test.js can count them.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['s5-soil/soil-lab'].model;
  var INK = '#1e293b', MUTED = '#64748b', GREEN = '#15803d', RED = '#dc2626', BLUE = '#1d4ed8', BROWN = '#78350f', ORANGE = '#c2410c';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  /* draw `inner` (made for another frame) moved by (x, y) and scaled by k */
  function at(x, y, k, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + inner + '</g>'; }
  var L22 = function (fill, anchor) { return { size: 23, weight: 800, fill: fill || INK, anchor: anchor }; };
  /** the lab's jar (natural: centre x 200, bottom y 240, so it spans x 140..260, y 24..240) placed with its bottom centre at (cx, by), scale k */
  function jar(cx, by, k, sample, phase) { return at(cx - 200 * k, by - 240 * k, k, M.jarSvg(200, 240, sample, phase)); }
  /** the lab's pot (natural: centre x 100, base y 200; plant top near y 18) placed with its base centre at (cx, by), scale k */
  function pot(cx, by, k, needs, opts) { return at(cx - 100 * k, by - 200 * k, k, M.potSvg(100, 200, needs, opts)); }
  var ALL = { water: true, air: true, minerals: true }, FLOOD = { water: true, air: false, minerals: true };

  /* ---------- small drawings ---------- */
  function bubble(x, y, r) { return '<circle class="bubble" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#ffffff" fill-opacity="0.9" stroke="#2563eb" stroke-width="2.5"/>'; }
  function worm(x, y, k) {
    k = k || 1;
    return '<path class="worm" d="M' + x + ',' + y + ' c' + 10 * k + ',' + (-12 * k) + ' ' + 20 * k + ',' + 12 * k + ' ' + 30 * k + ',0 s' + 20 * k + ',' + 12 * k + ' ' + 30 * k + ',0 s' + 18 * k + ',' + 10 * k + ' ' + 24 * k + ',' + (-4 * k) +
      '" fill="none" stroke="#f472b6" stroke-width="' + 9 * k + '" stroke-linecap="round"/>' +
      '<circle cx="' + (x + 82 * k) + '" cy="' + (y - 5 * k) + '" r="' + 1.8 * k + '" fill="#1e293b"/>';
  }
  /** an ant seen from the side, facing right, standing on y */
  function ant(x, y) {
    var b = y - 9, s = '<g class="ant">';
    // six bent legs (three pairs, near and far side) and two feelers
    s += '<path d="M' + (x - 2) + ',' + b + ' l-9,5 l-3,8 M' + x + ',' + b + ' l0,7 l-2,6 M' + (x + 2) + ',' + b + ' l9,5 l3,8 M' + (x - 1) + ',' + b + ' l-5,6 l-1,7 M' + (x + 1) + ',' + b + ' l5,6 l1,7' +
      ' M' + (x + 18) + ',' + (b - 3) + ' q6,-10 12,-8 M' + (x + 17) + ',' + (b - 4) + ' q2,-11 8,-12" fill="none" stroke="#111827" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>';
    s += '<ellipse cx="' + (x - 14) + '" cy="' + (b - 1) + '" rx="9" ry="6.5" fill="#111827"/><ellipse cx="' + x + '" cy="' + b + '" rx="6" ry="3.6" fill="#111827"/><circle cx="' + (x + 14) + '" cy="' + (b - 2) + '" r="5" fill="#111827"/>';
    return s + '</g>';
  }
  function bacterium(x, y, deg) {
    return '<rect class="bacteria" x="' + (x - 9) + '" y="' + (y - 4) + '" width="18" height="8" rx="4" transform="rotate(' + deg + ' ' + x + ' ' + y + ')" fill="#a855f7" stroke="#6b21a8" stroke-width="1.5"/>';
  }
  function drop(x, y, k) {
    k = k || 1;
    return '<path class="drop" d="M' + x + ',' + (y - 9 * k) + ' q' + 7 * k + ',' + 9 * k + ' 0,' + 14 * k + ' q' + (-7 * k) + ',' + (-5 * k) + ' 0,' + (-14 * k) + ' Z" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.5"/>';
  }
  function mineral(x, y) { return '<path class="mineral" d="M' + x + ',' + (y - 6) + ' L' + (x + 6) + ',' + y + ' L' + x + ',' + (y + 6) + ' L' + (x - 6) + ',' + y + ' Z" fill="#f97316" stroke="#9a3412" stroke-width="1.5"/>'; }
  function grass(x1, x2, y) {
    var s = '<path d="M' + x1 + ',' + y + ' L' + x2 + ',' + y + '" stroke="#16a34a" stroke-width="4"/>';
    for (var x = x1 + 6; x < x2; x += 14) s += '<path d="M' + x + ',' + y + ' l-4,-12 M' + (x + 4) + ',' + y + ' l3,-14" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/>';
    return s;
  }
  /** a tree standing on (x, y): trunk, round crown, and roots under the ground; k scales it */
  function tree(x, y, k, roots) {
    k = k || 1;
    var s = '<g class="tree">';
    if (roots) {
      s += '<path class="root" d="M' + x + ',' + y + ' q' + (-8 * k) + ',' + 20 * k + ' ' + (-44 * k) + ',' + 34 * k + ' M' + x + ',' + y + ' q' + 8 * k + ',' + 20 * k + ' ' + 46 * k + ',' + 30 * k +
        ' M' + x + ',' + y + ' l0,' + 46 * k + ' M' + (x - 18 * k) + ',' + (y + 20 * k) + ' q-6,10 -6,22 M' + (x + 20 * k) + ',' + (y + 18 * k) + ' q8,10 6,22" fill="none" stroke="#d6c3a5" stroke-width="' + 4 * k + '" stroke-linecap="round"/>';
    }
    s += '<rect x="' + (x - 7 * k) + '" y="' + (y - 52 * k) + '" width="' + 14 * k + '" height="' + 52 * k + '" fill="#92400e"/>';
    s += '<circle cx="' + x + '" cy="' + (y - 74 * k) + '" r="' + 32 * k + '" fill="#22c55e" stroke="#15803d" stroke-width="' + 3 * k + '"/>' +
      '<circle cx="' + (x - 22 * k) + '" cy="' + (y - 58 * k) + '" r="' + 18 * k + '" fill="#22c55e" stroke="#15803d" stroke-width="' + 3 * k + '"/>' +
      '<circle cx="' + (x + 22 * k) + '" cy="' + (y - 58 * k) + '" r="' + 18 * k + '" fill="#22c55e" stroke="#15803d" stroke-width="' + 3 * k + '"/>';
    return s + '</g>';
  }
  function leafShape(x, y, deg, fill) {
    return '<ellipse cx="' + (x + 14) + '" cy="' + y + '" rx="14" ry="6" transform="rotate(' + deg + ' ' + x + ' ' + y + ')" fill="' + fill + '" stroke="#78350f" stroke-width="2"/>';
  }
  /** a glass of water standing on y = 200, x 140..260 (as in s4-air), with a lump of soil at the bottom */
  function soilGlass(dx) {
    dx = dx || 0;
    var s = '<path d="M' + (143 + dx) + ',72 L' + (154 + dx) + ',200 L' + (246 + dx) + ',200 L' + (257 + dx) + ',72 Z" fill="#bfdbfe"/><path d="M' + (143 + dx) + ',72 L' + (257 + dx) + ',72" stroke="#3b82f6" stroke-width="3"/>';
    s += '<path d="M' + (168 + dx) + ',196 Q' + (166 + dx) + ',170 ' + (186 + dx) + ',164 Q' + (204 + dx) + ',156 ' + (222 + dx) + ',168 Q' + (236 + dx) + ',182 ' + (232 + dx) + ',196 Z" fill="#78350f" stroke="#451a03" stroke-width="3"/>';
    [[190, 146, 6], [206, 124, 8], [184, 106, 6], [214, 92, 7], [198, 80, 5]].forEach(function (b) { s += bubble(b[0] + dx, b[1], b[2]); });
    s += '<path d="M' + (140 + dx) + ',40 L' + (154 + dx) + ',200 L' + (246 + dx) + ',200 L' + (260 + dx) + ',40" fill="none" stroke="#475569" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>';
    return s;
  }

  /* ---------- hook: a spoon of soil in a jar of water, shaken, then left alone ---------- */
  var picHook = (function () {
    var s = jar(70, 196, 0.72, 'garden', M.STILL) + jar(200, 196, 0.72, 'garden', 0) + jar(330, 196, 0.72, 'garden', M.STILL);
    // the third jar is hidden behind a question mark: what will it look like?
    s += '<rect x="288" y="40" width="84" height="152" rx="10" fill="#f8fafc"/><rect x="290" y="42" width="80" height="148" rx="10" fill="none" stroke="#94a3b8" stroke-width="4" stroke-dasharray="10 7"/>';
    s += T(330, 136, '?', '?', { size: 64, weight: 800, fill: '#7c3aed' });
    s += arrow(114, 120, 150, 120, MUTED, 5) + arrow(244, 120, 280, 120, MUTED, 5);
    s += T(70, 222, 'đất + nước', 'soil + water', L22(BROWN)) + T(200, 222, 'lắc kĩ', 'shake well', L22(INK)) + T(330, 222, 'để yên', 'leave it', L22(INK));
    return card(s, 256);
  })();

  /* ---------- what is in soil ---------- */
  var picBubbles = card(soilGlass(-40) + T(330, 82, 'bọt khí', 'bubbles', L22(BLUE)) + arrow(286, 86, 186, 104, MUTED, 4) +
    T(330, 168, 'đất khô', 'dry soil', L22(BROWN)) + arrow(286, 176, 200, 182, MUTED, 4), 220);
  /** two dry clods of the same size (one full of gaps, one packed) and a glass of water to drop them in */
  var picTwoClods = (function () {
    function clod(x, y, loose) {
      var s = '<path class="clod ' + (loose ? 'crumbly' : 'packed') + '" d="M' + (x - 34) + ',' + y + ' Q' + (x - 38) + ',' + (y - 26) + ' ' + (x - 14) + ',' + (y - 36) + ' Q' + (x + 8) + ',' + (y - 44) + ' ' + (x + 26) + ',' + (y - 28) +
        ' Q' + (x + 40) + ',' + (y - 12) + ' ' + (x + 34) + ',' + y + ' Z" fill="' + (loose ? '#7c4a25' : '#6b3f1f') + '" stroke="#3b1d0a" stroke-width="2.5"/>';
      if (!loose) return s + '<path d="M' + (x - 22) + ',' + (y - 12) + ' L' + (x + 22) + ',' + (y - 12) + ' M' + (x - 14) + ',' + (y - 24) + ' L' + (x + 16) + ',' + (y - 24) + '" stroke="#4a2a12" stroke-width="2"/>';
      [[-20, -10, 5], [-8, -24, 6], [8, -12, 6], [20, -20, 5], [-2, -6, 3.5], [24, -6, 4]].forEach(function (p) {
        s += '<circle class="gap" cx="' + (x + p[0]) + '" cy="' + (y + p[1]) + '" r="' + p[2] + '" fill="#fef3c7" stroke="#3b1d0a" stroke-width="1.5"/>';
      });
      return s;
    }
    var s = clod(100, 66, true) + clod(300, 66, false) + T(100, 96, 'đất tơi xốp', 'crumbly soil', L22(BROWN)) + T(300, 96, 'đất nén chặt', 'packed soil', L22(BROWN));
    s += arrow(110, 132, 146, 162, MUTED, 4) + arrow(290, 132, 254, 162, MUTED, 4);
    s += '<path d="M150,172 L156,262 L244,262 L250,172 Z" fill="#bfdbfe"/><path d="M146,146 L156,262 L244,262 L254,146" fill="none" stroke="#475569" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>';
    s += T(200, 226, '?', '?', { size: 32, weight: 800, fill: '#7c3aed' }) + T(320, 226, 'nước', 'water', L22(BLUE));
    return card(s, 276);
  })();
  var picWet = (function () {
    var s = '<path d="M40,196 L360,196" stroke="#92400e" stroke-width="6" stroke-linecap="round"/>';
    s += '<path d="M70,186 L300,186 L330,150 L100,150 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="3" stroke-linejoin="round"/>';   // a sheet of paper on the table
    s += '<ellipse cx="200" cy="168" rx="74" ry="14" fill="#94a3b8" fill-opacity="0.55"/>';                                         // the wet patch
    s += '<path d="M156,166 Q150,132 182,124 Q206,112 230,128 Q252,142 244,166 Z" fill="#4a2c17" stroke="#2a170b" stroke-width="3"/>'; // a moist lump of soil
    [[176, 140], [200, 132], [222, 146]].forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3" fill="#7c4a2a"/>'; });
    s += T(110, 70, 'đất ẩm', 'damp soil', L22(BROWN)) + arrow(130, 100, 166, 122, MUTED, 4);
    s += T(310, 70, 'giấy ướt', 'wet paper', L22(BLUE)) + arrow(300, 100, 264, 158, MUTED, 4);
    return card(s, 220);
  })();
  /** the settled garden-soil jar with its five layers named, bottom centre (200, 246); labels sit at fixed heights, leaders point at each layer */
  var picLayers = (function () {
    var by = 246, L = M.jarLayout(240, 'garden'), off = by - 240, s = jar(200, by, 1, 'garden', M.LAST);
    function y(id) { return L[id].mid + off; }
    function left(id, ly, vi, en, fill) { return '<path d="M112,' + (ly - 8) + ' L146,' + y(id) + '" stroke="' + MUTED + '" stroke-width="3"/>' + T(66, ly, vi, en, L22(fill)); }
    function right(id, ly, vi, en, fill) { return '<path d="M254,' + y(id) + ' L288,' + (ly - 8) + '" stroke="' + MUTED + '" stroke-width="3"/>' + T(334, ly, vi, en, L22(fill)); }
    s += left('humus', 100, 'mùn', 'humus', '#3f2d20') + right('water', 150, 'nước', 'water', BLUE) + left('clay', 178, 'sét', 'clay', '#9a5a32') +
      right('sand', 230, 'cát', 'sand', '#b45309') + left('gravel', 256, 'sỏi', 'gravel', '#57534e');
    return card(s, 290);
  })();
  var picSettledPlain = card(jar(200, 236, 1, 'garden', M.LAST), 250);
  var picLife = (function () {
    var s = '<rect x="0" y="96" width="400" height="56" fill="#3f2d20"/><path d="M0,152 L400,152 L400,220 Q400,236 384,236 L16,236 Q0,236 0,220 Z" fill="#a47c58"/>';
    s += grass(0, 400, 96);
    s += '<path d="M60,96 l0,40 M60,108 q-14,10 -22,30 M60,108 q14,10 20,30 M60,126 q-6,14 -4,30" fill="none" stroke="#d6c3a5" stroke-width="3" stroke-linecap="round"/>';   // roots of the grass
    s += worm(70, 196, 1.1) + at(200, 188, 1.6, ant(0, 0));
    // magnifying glass over a bit of soil with tiny bacteria
    s += '<circle cx="306" cy="160" r="50" fill="#fef3c7" stroke="#334155" stroke-width="7"/>';
    [[290, 142, 20], [320, 138, -30], [302, 170, 60], [330, 172, 10], [282, 180, -50]].forEach(function (b) { s += bacterium(b[0], b[1], b[2]); });
    s += '<path d="M342,196 L372,226" stroke="#334155" stroke-width="12" stroke-linecap="round"/>';
    s += T(110, 34, 'giun', 'earthworm', L22('#be185d')) + arrow(116, 66, 122, 180, MUTED, 4);
    s += T(306, 34, 'vi khuẩn', 'bacteria', L22('#7e22ce')) + arrow(306, 66, 306, 104, MUTED, 4);
    return card(s, 236);
  })();

  /* ---------- why the jar settles in layers (same jar, four moments) ---------- */
  function settleCard(phase, labels) {
    var by = 232, L = M.jarLayout(240, 'garden'), off = by - 240, s = jar(130, by, 1, 'garden', phase);
    if (phase === 0) {
      s += '<path d="M48,60 q-14,20 0,40 M36,50 q-20,30 0,60 M212,60 q14,20 0,40 M224,50 q20,30 0,60" fill="none" stroke="' + MUTED + '" stroke-width="4" stroke-linecap="round"/>';
    }
    labels.forEach(function (lb) {
      var y = lb.id === 'mud' ? 120 : L[lb.id].mid + off;
      s += '<path d="M184,' + y + ' L226,' + lb.y + '" stroke="' + MUTED + '" stroke-width="3"/>' + T(236, lb.y + 8, lb.vi, lb.en, L22(lb.fill, 'start'));
    });
    return card(s, 240);
  }
  var picShaken = settleCard(0, [{ id: 'mud', y: 120, vi: 'nước đục', en: 'muddy water', fill: BROWN }]);
  var picSettle1 = settleCard(1, [{ id: 'humus', y: 74, vi: 'mùn nổi', en: 'humus floats', fill: '#3f2d20' }, { id: 'gravel', y: 200, vi: 'sỏi', en: 'gravel', fill: '#57534e' }]);
  var picSettle2 = settleCard(2, [{ id: 'sand', y: 190, vi: 'cát', en: 'sand', fill: '#b45309' }]);
  var picSettle3 = settleCard(3, [{ id: 'water', y: 116, vi: 'nước trong', en: 'clear water', fill: BLUE }, { id: 'clay', y: 170, vi: 'sét', en: 'clay', fill: '#9a5a32' }]);

  /* ---------- humus ---------- */
  var picHumus = (function () {
    var s = '<rect x="0" y="150" width="400" height="70" fill="#a98467"/><path d="M0,204 L400,204 Q400,220 384,220 L16,220 Q0,220 0,204 Z" fill="#a98467"/>';
    s += leafShape(50, 140, -10, '#f59e0b') + leafShape(84, 146, 20, '#d97706') + leafShape(100, 132, -40, '#ca8a04') + leafShape(40, 120, 30, '#b45309');
    s += '<path d="M176,18 q10,20 -4,40" fill="none" stroke="' + MUTED + '" stroke-width="3" stroke-dasharray="6 6"/>' + leafShape(164, 66, 60, '#f59e0b');   // a leaf still falling
    s += arrow(160, 130, 236, 130, MUTED, 6);
    s += '<path d="M250,152 Q270,104 312,100 Q354,104 372,152 Z" fill="#3f2d20" stroke="#1c120b" stroke-width="3"/>';
    [[284, 132], [306, 118], [330, 126], [350, 140], [296, 146], [320, 142]].forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.5" fill="#6b4f3a"/>'; });
    s += worm(272, 186, 0.9) + bacterium(270, 166, 20) + bacterium(344, 170, -30);
    s += T(80, 64, 'lá rụng', 'fallen leaves', L22(ORANGE)) + T(312, 64, 'mùn', 'humus', L22('#3f2d20'));
    return card(s, 220);
  })();
  /** two heaps of soil: a dark crumbly one full of humus, and a pale packed one */
  function twoSoils(labA, labB) {
    var s = '<path d="M30,180 L370,180" stroke="#92400e" stroke-width="5" stroke-linecap="round"/>';
    s += '<path d="M30,180 Q50,92 110,88 Q170,92 190,180 Z" fill="#3f2d20"/>';
    [[60, 160, 9], [84, 140, 10], [110, 118, 9], [134, 140, 10], [158, 160, 9], [96, 164, 8], [124, 164, 8], [110, 98, 7], [72, 120, 6], [148, 120, 6]].forEach(function (c) {
      s += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="#5b3d27" stroke="#1c120b" stroke-width="2"/>';
    });
    s += '<path d="M210,180 Q230,106 290,104 Q350,106 370,180 Z" fill="#d6b98c" stroke="#a16207" stroke-width="3"/>';
    for (var i = 0; i < 26; i++) s += '<circle cx="' + (236 + (i * 37) % 110) + '" cy="' + (128 + (i * 23) % 46) + '" r="1.8" fill="#a16207"/>';
    return card(s + labA + labB, 220);
  }
  var picDarkPale = twoSoils(T(110, 40, 'nhiều mùn', 'lots of humus', L22('#3f2d20')), T(290, 40, 'ít mùn', 'little humus', L22('#a16207')));
  var picAB = twoSoils(T(110, 208, 'A', 'A', { size: 28, weight: 800, fill: INK }), T(290, 208, 'B', 'B', { size: 28, weight: 800, fill: INK }));

  /* ---------- what soil does for plants ---------- */
  var picAnchor = (function () {
    var s = '<rect x="0" y="150" width="400" height="70" fill="#8b6544"/><path d="M0,204 L400,204 Q400,220 384,220 L16,220 Q0,220 0,204 Z" fill="#8b6544"/>' + grass(0, 400, 150);
    s += tree(250, 150, 1.25, true);
    s += '<path d="M24,84 q40,-14 80,0 t70,0 M34,110 q36,-12 72,0 t64,0 M44,134 q30,-10 60,0" fill="none" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>' + arrow(150, 134, 186, 134, '#94a3b8', 4);
    s += T(70, 36, 'gió', 'wind', L22(MUTED));
    return card(s, 220);
  })();
  var picRootsTake = (function () {
    var g = 118, s = '<rect x="0" y="' + g + '" width="400" height="' + (220 - g - 16) + '" fill="#5b3d27"/><path d="M0,204 L400,204 Q400,220 384,220 L16,220 Q0,220 0,204 Z" fill="#5b3d27"/>' + grass(0, 400, g);
    s += M.plantSvg(200, g, {}, 0.7);
    s += '<path d="M200,' + g + ' L200,206 M200,130 q-24,14 -50,46 M200,130 q24,14 50,46 M200,156 q-14,10 -22,36 M200,156 q14,10 22,36" fill="none" stroke="#f5f5f4" stroke-width="4" stroke-linecap="round"/>';
    [[110, 146], [96, 182], [146, 200]].forEach(function (p) { s += drop(p[0], p[1], 1.2); });
    [[290, 146], [304, 182], [256, 198]].forEach(function (p) { s += mineral(p[0], p[1]); });
    s += arrow(212, 196, 212, 134, '#fde047', 5);
    s += T(80, 40, 'nước', 'water', L22(BLUE)) + T(316, 40, 'chất khoáng', 'minerals', L22(ORANGE));
    return card(s, 220);
  })();
  var picRootsAir = card(pot(104, 196, 0.82, ALL) + pot(296, 196, 0.82, FLOOD) +
    T(104, 222, 'đất tơi', 'loose soil', L22(GREEN)) + T(296, 222, 'ngập nước', 'flooded', L22(RED)), 256);
  var picFlood = card(pot(200, 214, 1, FLOOD), 230);
  var picSandPot = card(pot(104, 196, 0.82, ALL, { soil: 'sand' }) + pot(296, 196, 0.82, ALL) +
    T(104, 222, 'chỉ có cát', 'only sand', L22('#a16207')) + T(296, 222, 'đất mùn', 'humus-rich soil', L22(BROWN)), 256);

  /* ---------- protecting soil: a bare hill and a hill with trees in the rain ---------- */
  function hills(mud, streams) {
    var s = '';
    for (var i = 0; i < 14; i++) { var x = 20 + i * 27; s += '<path d="M' + x + ',' + (14 + (i % 3) * 8) + ' l-6,16" stroke="#60a5fa" stroke-width="3" stroke-linecap="round"/>'; }
    s += '<path d="M10,190 Q60,60 110,60 Q160,60 196,190 Z" fill="#b08968" stroke="#7c5a3e" stroke-width="3"/>';
    if (mud) s += '<path class="mud-stream" d="M98,74 q-10,40 -24,64 t-26,44" fill="none" stroke="#6b4423" stroke-width="5" stroke-linecap="round"/>' +
      '<path class="mud-stream" d="M126,76 q10,40 22,62 t20,46" fill="none" stroke="#6b4423" stroke-width="5" stroke-linecap="round"/>';
    if (mud) s += '<path d="M24,190 Q48,174 74,184 Q100,172 126,184 Q152,174 184,190 Z" fill="#6b4423"/>';     // mud washed down at the foot
    s += '<path d="M204,190 Q254,60 304,60 Q354,60 390,190 Z" fill="#86efac" stroke="#15803d" stroke-width="3"/>';
    s += tree(262, 140, 0.5) + tree(304, 100, 0.5) + tree(346, 140, 0.5) + tree(300, 170, 0.45);
    s += '<path d="M0,190 L400,190" stroke="#475569" stroke-width="3"/>';
    if (mud) s += '<ellipse class="mud-pool" cx="100" cy="191" rx="98" ry="7" fill="#6b4423"/>';
    if (streams) [100, 297].forEach(function (x) {   // the same clear stream at the foot of each hill
      s += '<path class="stream" d="M' + (x - 92) + ',184 L' + (x + 92) + ',184 L' + (x + 92) + ',198 L' + (x - 92) + ',198 Z" fill="#7dd3fc" stroke="#0284c7" stroke-width="2"/>';
    });
    s += T(104, 222, 'đồi trọc', 'bare hill', L22(BROWN)) + T(300, 222, 'đồi có cây', 'hill with trees', L22(GREEN));
    return card(s, 256);
  }
  var picHills = hills(true), picHillsRain = hills(false), picHillStreams = hills(false, true);

  /* ---------- summary: the whole lesson on one spine ---------- */
  var figMap = (function () {
    var rowH = 100, top = 84, s = '<svg viewBox="0 0 400 590" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="590" rx="16" fill="#f8fafc"/>';
    s += '<rect x="130" y="6" width="140" height="70" rx="22" fill="#fde7c7" stroke="' + BROWN + '" stroke-width="4"/>' + T(200, 40, 'Đất', 'Soil', { size: 28, weight: 800, fill: BROWN });
    s += '<path d="M24,66 L24,' + (top + 4 * rowH + 44) + '" stroke="' + BROWN + '" stroke-width="4"/><path d="M130,40 L24,40 L24,66" fill="none" stroke="' + BROWN + '" stroke-width="4"/>';
    var rows = [
      { pic: jar(96, 86, 0.36, 'garden', M.LAST), vi: 'Chất khoáng, mùn', en: 'Minerals, humus', fill: BROWN },
      { pic: at(96 - 200 * 0.44, 2 - 40 * 0.44, 0.44, soilGlass(0)), vi: 'Không khí, nước', en: 'Air, water', fill: BLUE },
      { pic: worm(56, 54, 0.9) + bacterium(70, 24, 20) + bacterium(112, 28, -30), vi: 'Giun, vi khuẩn', en: 'Worms, bacteria', fill: '#be185d' },
      { pic: tree(96, 55, 0.42, true), vi: 'Giữ cây đứng vững', en: 'Holds plants up', fill: GREEN },
      { pic: pot(96, 86, 0.4, ALL), vi: 'Nuôi rễ cây', en: 'Supplies the roots', fill: ORANGE }
    ];
    rows.forEach(function (r, i) {
      var y = top + i * rowH;
      s += '<path d="M24,' + (y + 44) + ' L44,' + (y + 44) + '" stroke="' + BROWN + '" stroke-width="4"/>';
      s += '<rect x="44" y="' + y + '" width="104" height="88" rx="12" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>';
      s += '<g transform="translate(0 ' + y + ')">' + r.pic + '</g>';
      s += T(160, y + 44, r.vi, r.en, { size: 23, weight: 800, fill: r.fill, anchor: 'start' });
    });
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 's5-soil',
    version: 4,
    minutes: 25,
    summary: q('Đất trông chỉ như bụi cát. Lắc đất với nước rồi để yên, con sẽ thấy đất có nhiều lớp.', 'Soil looks like plain dust. Shake it with water, leave it, and you will see it has layers.'),

    terms: [
      { vi: 'đất', en: 'soil', note: q('lớp trên cùng của mặt đất, nơi cây mọc', 'the top layer of the ground, where plants grow') },
      { vi: 'chất khoáng', en: 'minerals', note: q('sỏi, cát, sét trong đất; một ít tan trong nước để rễ hút', 'gravel, sand and clay in soil; some dissolve in water for roots to take up') },
      { vi: 'mùn', en: 'humus', note: q('xác lá, xác con vật đã phân huỷ, màu sẫm', 'dead leaves and animals that have broken down; dark in colour') },
      { vi: 'phân huỷ', en: 'break down (decompose)', note: q('bị giun, vi khuẩn làm vụn và biến đổi dần', 'slowly broken up and changed by worms and bacteria') },
      { vi: 'vi khuẩn', en: 'bacteria', note: q('sinh vật rất nhỏ, phải dùng kính hiển vi mới thấy', 'very tiny living things, seen only with a microscope') },
      { vi: 'tơi xốp', en: 'loose and crumbly', note: q('nhiều khe hở, chứa được nước và không khí', 'full of gaps that hold water and air') },
      { vi: 'lắng', en: 'settle', note: q('chìm dần xuống đáy khi để yên', 'sink slowly to the bottom when left still') },
      { vi: 'ngập úng', en: 'waterlogged', note: q('đất ngập nước lâu, hết chỗ cho không khí', 'soil flooded for a long time, with no room left for air') },
      { vi: 'xói mòn', en: 'erosion', note: q('mưa, gió cuốn trôi lớp đất mặt', 'rain or wind carrying away the top soil') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Giáo dục điện tử', verified: '2026-12-16',
        title: { vi: 'Thí nghiệm tìm khí, nước trong đất và cách chăm đất vườn', en: 'Soil air-water experiments and garden soil care' },
        url: 'https://www.youtube.com/watch?v=0l8a5m6lnCA' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Thành phần của đất và vai trò giữ cây, nuôi rễ', en: 'What soil contains and how it supports plants' },
        url: 'https://www.youtube.com/watch?v=mVJ4dlHrCEA' },
      { kind: 'video', lang: 'vi', source: 'Kênh Giáo Dục - Giáo viên Tiểu học', verified: '2026-12-16',
        title: { vi: 'Thí nghiệm thực tế quan sát thành phần có trong đất', en: 'Hands-on experiment exploring what is inside soil' },
        url: 'https://www.youtube.com/watch?v=Gl411PtRgVE' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Thí nghiệm lọ đất: lắc rồi để lắng (tiếng Anh)', 'Soil jar test: shake and let it settle (English)'),
        url: search('soil jar test layers experiment for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Đất gồm những gì? Cho trẻ em (tiếng Anh)', 'What is soil made of? For kids (English)'),
        url: search('what is soil made of for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Con cho một thìa đất vườn vào lọ nước, đậy nắp, lắc thật kĩ. Rồi con để lọ yên đến hôm sau.', 'You put a spoon of garden soil into a jar of water, close the lid and shake it hard. Then you leave the jar alone until the next day.'),
        figure: { svg: picHook, alt: q('Lọ nước có đất ở đáy, lọ đã lắc thành nước đục, và lọ thứ ba che bằng dấu hỏi.', 'A jar of water with soil at the bottom, the same jar shaken into muddy water, and a third jar hidden behind a question mark.') },
        prompt: q('Hôm sau, lọ đất trông thế nào?', 'What does the jar look like the next day?'),
        options: [
          { text: q('Nước vẫn đục đều mãi như lúc mới lắc xong', 'The water stays just as muddy as right after shaking') },
          { text: q('Đất tách thành nhiều lớp, có lớp nổi trên', 'The soil settles in layers, with one on top') },
          { text: q('Đất tan hết vào nước giống như hạt đường', 'The soil dissolves completely like sugar') }
        ],
        answer: 1,
        reveal: q('Đất xếp thành nhiều lớp, có lớp còn nổi trên mặt nước! Vậy đất không chỉ là một thứ bụi.\nLớp nào nằm sát đáy? Con thử lắc lọ đất trong phần thí nghiệm nhé.', 'The soil forms layers, and one of them even floats! So soil is not just one kind of dust.\nWhich layer lies at the very bottom? Try shaking the jar in the experiment.')
      },

      explore: {
        intro: q('Có hai thí nghiệm: **lọ đất** và **rễ cần gì**. Con đoán trước rồi mới xem. Mỗi ca chỉ tính lần đoán đầu.', 'Two experiments: the **soil jar** and **what roots need**. Predict first, then look. Only the first guess of each case counts.'),
        widget: 's5-soil/soil-lab',
        tasks: [
          { id: 'settle', auto: true, text: q('Chọn đất vườn, bấm “Lắc lọ”. Đoán đúng ngay lần đầu lớp nào nằm sát đáy, rồi bấm “Để lắng” đến khi nước trong.', 'Pick garden soil and press “Shake the jar”. Get the bottom layer right at the first guess, then press “Let it settle” until the water clears.') },
          { id: 'compare', auto: true, text: q('Đổi sang đất cát hoặc đất sét, lắc lọ. Đoán đúng ngay lần đầu lớp nào dày nhất. Con xem cả lọ đất vườn để so sánh.', 'Switch to sandy or clay soil and shake. Get the thickest layer right at the first guess. Watch the garden soil jar too, to compare.') },
          { id: 'fresh', auto: true, text: q('Sang “Rễ cần gì?”. Bật đủ nước, không khí, chất khoáng. Đoán đúng ngay lần đầu cây sẽ ra sao.', 'Go to “What do roots need?”. Turn on water, air and minerals. Get the plant right at the first guess.') },
          { id: 'no-air', auto: true, text: q('Chỉ tắt không khí, vẫn để nước và chất khoáng. Đoán đúng ngay lần đầu cây sẽ ra sao.', 'Turn off only the air; keep water and minerals on. Get the plant right at the first guess.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Đất trông như chỉ có bụi cát. Làm vài thí nghiệm nhỏ, con sẽ thấy trong đất có nhiều thứ.', 'Soil looks like plain dust. A few small experiments show that there is a lot in it.') },
          { type: 'chain', title: q('Trong đất có gì?', 'What is in soil?'), items: [
            { svg: picBubbles, alt: q('Hòn đất khô nằm ở đáy cốc nước, có 5 bọt khí nổi lên.', 'A lump of dry soil at the bottom of a glass of water, with 5 bubbles rising.'),
              text: q('Thả hòn đất khô vào nước, bọt khí nổi lên. Đất có không khí.', 'Drop dry soil into water and bubbles rise. Soil has air in it.') },
            { svg: picWet, alt: q('Nắm đất ẩm đặt trên tờ giấy, giấy quanh nắm đất bị ướt.', 'A lump of damp soil on a sheet of paper; the paper around it is wet.'),
              text: q('Đặt nắm đất ẩm lên giấy, giấy bị ướt. Đất có nước.', 'Put damp soil on paper and the paper gets wet. Soil has water in it.') },
            { svg: picLayers, alt: q('Lọ đất vườn đã lắng. Từ dưới lên: sỏi, cát, sét, nước, trên cùng là mùn.', 'A settled jar of garden soil. From the bottom up: gravel, sand, clay, water, and humus on top.'),
              text: q('Lắc với nước rồi để lắng, đất tách ra sỏi, cát, sét và mùn.', 'Shake it with water and let it settle: gravel, sand, clay and humus.') },
            { svg: picLife, alt: q('Lát cắt đất có cỏ, rễ cỏ, một con giun, một con kiến, và kính lúp soi thấy 5 vi khuẩn.', 'A slice of soil with grass, roots, an earthworm, an ant, and a magnifier showing 5 bacteria.'),
              text: q('Trong đất còn có giun, kiến và vi khuẩn rất nhỏ.', 'Soil is also home to earthworms, ants and tiny bacteria.') }
          ] },
          { type: 'check', question: { id: 'c-bubbles', type: 'mcq',
            prompt: q('Hai cục đất khô cùng cỡ: một tơi xốp, một nén chặt. Thả vào nước, cục nào sủi nhiều bọt hơn?', 'Two dry clods are the same size: one crumbly, one packed. Which one bubbles more in water?'),
            figure: { svg: picTwoClods, alt: q('Hai cục đất khô cùng cỡ, một cục nhiều khe, một cục nén chặt, và một cốc nước.', 'Two dry clods of the same size, one full of gaps and one packed, and a glass of water.') },
            options: [
              { text: q('Cục tơi xốp, vì có nhiều khe chứa không khí', 'The crumbly one, as more gaps hold air'), correct: true, feedback: q('Đúng rồi. Nước tràn vào khe, đẩy không khí ra thành bọt. Nhiều khe thì nhiều bọt.', 'Yes. Water fills the gaps and pushes the air out as bubbles. More gaps, more bubbles.') },
              { text: q('Cục nén chặt, vì chứa được nhiều đất hơn', 'The packed one, as it holds more soil in it'), feedback: q('Bọt không sinh ra từ hạt đất. Con nghĩ xem thứ gì nằm giữa các hạt đất.', 'The bubbles do not come from the grains. Think about what lies between them.') },
              { text: q('Hai cục như nhau, vì cùng cỡ và đều khô', 'Both the same, as they match in size'), feedback: q('Cùng cỡ nhưng bên trong không giống nhau. Con nhìn kĩ khe giữa các hạt.', 'They match in size but not inside. Look closely at the gaps between the grains.') }
            ],
            explain: q('Đất tơi xốp có nhiều khe hơn đất nén chặt, nên chứa nhiều không khí hơn.', 'Crumbly soil has more gaps than packed soil, so it holds more air.') } },
          { type: 'callout', kind: 'myth', text: q('**“Trong đất không có không khí.”** Chưa đúng. Khe giữa các hạt đất chứa không khí, nên hòn đất khô thả vào nước mới sủi bọt.', '**“There is no air in soil.”** Not true. The gaps between bits of soil hold air. That is why dry soil bubbles in water.') },
          { type: 'chain', title: q('Vì sao đất xếp thành lớp?', 'Why does soil settle in layers?'), items: [
            { svg: picShaken, alt: q('Lọ đất vừa lắc, nước đục ngầu, các hạt đất bay khắp lọ.', 'The jar just shaken: the water is muddy and bits of soil are everywhere.'),
              text: q('Lắc kĩ, đất và nước trộn đều. Nước đục ngầu.', 'Shake well and the soil mixes with the water. It turns muddy.') },
            { svg: picSettle1, alt: q('Một lúc sau, lớp sỏi đã nằm dưới đáy, mùn nổi lên trên, nước còn đục.', 'A little later: gravel lies on the bottom, humus floats on top, the water is still muddy.'),
              text: q('Sỏi to, nặng chìm xuống đáy trước. Mùn nhẹ nổi lên.', 'Big, heavy gravel sinks first. Light humus floats up.') },
            { svg: picSettle2, alt: q('Lớp cát nằm trên lớp sỏi, nước bớt đục.', 'Sand lies on the gravel; the water is less muddy.'),
              text: q('Tiếp theo, cát lắng xuống nằm trên lớp sỏi.', 'Next, sand settles on top of the gravel.') },
            { svg: picSettle3, alt: q('Lớp sét mịn nằm trên lớp cát, nước đã trong, mùn ở trên cùng.', 'Fine clay lies on the sand, the water is clear, humus is on top.'),
              text: q('Hạt sét mịn lắng chậm nhất. Nước trong dần.', 'Fine clay settles last. The water clears.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Lọ đất là một mô hình. Độ dày các lớp trong bài chỉ là số minh hoạ. Đất mỗi nơi có thành phần khác nhau.', 'The soil jar is a model. The layer sizes in this lesson are made-up numbers. Real soil is different from place to place.') },
          { type: 'chain', title: q('Mùn từ đâu ra?', 'Where does humus come from?'), items: [
            { svg: picHumus, alt: q('Lá rụng trên mặt đất, mũi tên chỉ sang đống mùn màu sẫm có giun và vi khuẩn.', 'Fallen leaves on the ground, an arrow to a dark heap of humus with an earthworm and bacteria.'),
              text: q('Giun và vi khuẩn phân huỷ lá rụng, xác con vật thành mùn.', 'Worms and bacteria break down dead leaves and animals into humus.') },
            { svg: picDarkPale, alt: q('Hai đống đất: đống bên trái màu sẫm, nhiều hạt vụn tơi; đống bên phải màu nhạt, chặt.', 'Two heaps of soil: the left one is dark and crumbly; the right one is pale and packed.'),
              text: q('Đất có nhiều mùn thường màu sẫm và tơi xốp hơn.', 'Soil with lots of humus is usually darker and more crumbly.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Đất chỉ là bụi cát, không có gì sống.”** Chưa đúng. Đất có mùn, nước, không khí và rất nhiều giun, vi khuẩn.', '**“Soil is just dusty sand, with nothing alive.”** Not true. Soil has humus, water, air and lots of worms and bacteria.') },
          { type: 'chain', title: q('Đất giúp cây thế nào?', 'How does soil help plants?'), items: [
            { svg: picAnchor, alt: q('Cây đứng trước gió, rễ cây bám sâu và toả rộng trong đất.', 'A tree in the wind, its roots spread deep and wide in the soil.'),
              text: q('Rễ bám chặt vào đất giúp cây đứng vững trước gió.', 'Roots grip the soil, so the plant stands firm in the wind.') },
            { svg: picRootsTake, alt: q('Rễ cây trong đất, xung quanh có giọt nước và hạt chất khoáng, mũi tên chỉ lên thân cây.', 'Roots in the soil with drops of water and bits of minerals around them, an arrow pointing up into the stem.'),
              text: q('Rễ hút nước và chất khoáng hoà tan trong nước để nuôi cây.', 'Roots take up water and the minerals dissolved in it to feed the plant.') },
            { svg: picRootsAir, alt: q('Hai chậu cây: chậu đất tơi có cây tươi; chậu ngập nước có cây héo.', 'Two pots: the one with loose soil has a fresh plant; the flooded one has a wilted plant.'),
              text: q('Rễ cũng cần không khí. Đất ngập nước lâu, cây héo.', 'Roots need air too. In soil flooded for long, the plant wilts.') },
            { svg: picSandPot, alt: q('Hai chậu cây tưới nước như nhau: chậu chỉ có cát thì cây nhỏ, lá vàng; chậu đất mùn thì cây xanh tốt.', 'Two pots watered the same: the sand-only pot has a small yellow plant; the humus-rich pot has a big green one.'),
              text: q('Cây ở chậu đất mùn tốt hơn ở chậu chỉ có cát.', 'A plant grows better in humus-rich soil than in sand alone.') }
          ] },
          { type: 'check', question: { id: 'c-flood', type: 'mcq',
            prompt: q('Chậu hoa ngập nước nhiều ngày nên cây rũ xuống. Việc nào giúp rễ có lại thứ đang thiếu?', 'A flowerpot has been flooded for days and the plant droops. What gives the roots what they lack?'),
            figure: { svg: picFlood, alt: q('Chậu cây ngập nước, các khe đất đầy nước, cây héo.', 'A flooded pot: every gap in the soil is full of water, and the plant is wilting.') },
            options: [
              { text: q('Đổ bớt nước để không khí vào khe đất', 'Drain water so air can fill the gaps'), correct: true, feedback: q('Chính xác. Nước rút đi, khe đất trống ra, rễ lại có không khí để thở.', 'Yes. As the water leaves, the gaps open and the roots can breathe again.') },
              { text: q('Tưới thêm nước mát để rễ hút cho khoẻ', 'Add cool water for the roots to drink'), feedback: q('Chậu đang đầy nước rồi. Con nghĩ xem nước đã chiếm chỗ của thứ gì.', 'The pot is already full. Think about what the water has pushed out.') },
              { text: q('Nén chặt đất lại để cây khỏi bị nghiêng', 'Press the soil hard so it stands up'), feedback: q('Nén chặt làm khe đất càng ít. Rễ càng khó thở.', 'Pressing leaves even fewer gaps, and the roots struggle more.') }
            ],
            explain: q('Nước chiếm hết khe đất thì rễ thiếu không khí. Chậu có lỗ thoát nước giúp cây khỏi ngập.', 'When water fills every gap the roots lack air. Drain holes keep a pot from flooding.') } },
          { type: 'callout', kind: 'myth', text: q('**“Cây ăn đất nên lớn lên.”** Chưa đúng. Rễ lấy nước và chất khoáng từ đất, chứ không ăn đất. Lá tự làm ra chất nuôi cây, lớp 7 con sẽ học.', '**“Plants eat soil to grow.”** Not true. Roots take water and minerals from soil, not the soil itself. Leaves make the plant\'s food; you will learn how in grade 7.') },
          { type: 'figure', svg: picHills,
            alt: q('Trời mưa trên hai quả đồi. Đồi trọc có dòng nước bùn chảy xuống, đất trôi xuống chân đồi. Đồi có cây không bị trôi đất.', 'Rain on two hills. On the bare hill, muddy streams carry soil down to the foot. The hill with trees keeps its soil.'),
            caption: q('Mưa làm trôi lớp đất mặt trên đồi trọc. Trồng cây giúp giữ đất.', 'Rain washes the top soil off a bare hill. Planting trees helps hold the soil.') },
          { type: 'callout', kind: 'warning', text: q('Đất có thể chứa mảnh sắc và vi khuẩn. Đeo găng, làm cùng người lớn. Không nếm, không ngửi sát đất. Làm xong phải rửa tay bằng xà phòng.', 'Soil can hide sharp bits and germs. Wear gloves and work with an adult. Never taste or sniff it closely. Always wash your hands with soap afterwards.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ đất có 5 nhánh. Chất khoáng và mùn: lọ đất đã lắng. Không khí và nước: hòn đất sủi bọt trong cốc nước. Giun, vi khuẩn: con giun. Giữ cây đứng vững: cái cây có rễ. Nuôi rễ cây: chậu cây có nước, không khí và chất khoáng.', 'A map of soil with 5 branches. Minerals and humus: a settled soil jar. Air and water: soil bubbling in a glass of water. Worms and bacteria: an earthworm. Holds plants up: a tree with roots. Supplies the roots: a pot with water, air and minerals.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picLayers, alt: q('Lọ đất đã lắng: sỏi, cát, sét, nước, mùn.', 'A settled soil jar: gravel, sand, clay, water, humus.'), text: q('Đất có chất khoáng, mùn, nước, không khí.', 'Soil has minerals, humus, water and air.') },
          { svg: picLife, alt: q('Lát cắt đất có giun, kiến, vi khuẩn.', 'A slice of soil with an earthworm, an ant and bacteria.'), text: q('Trong đất có giun, vi khuẩn sống.', 'Earthworms and bacteria live in soil.') },
          { svg: picDarkPale, alt: q('Đống đất nhiều mùn sẫm màu, đống đất ít mùn nhạt màu.', 'A heap of humus-rich soil is dark; a heap with little humus is pale.'), text: q('Đất nhiều mùn thường sẫm màu, tơi xốp.', 'Humus-rich soil is usually dark and crumbly.') },
          { svg: picAnchor, alt: q('Cây có rễ bám chặt vào đất, đứng vững trước gió.', 'A tree whose roots grip the soil stands firm in the wind.'), text: q('Đất giữ cho cây đứng vững.', 'Soil holds plants firmly in place.') },
          { svg: picRootsTake, alt: q('Rễ hút nước và chất khoáng từ đất.', 'Roots take up water and minerals from the soil.'), text: q('Rễ lấy nước, chất khoáng từ đất.', 'Roots take water and minerals from soil.') },
          { svg: picRootsAir, alt: q('Chậu đất tơi có cây tươi, chậu ngập nước có cây héo.', 'A pot of loose soil with a fresh plant, a flooded pot with a wilting plant.'), text: q('Rễ cũng cần không khí trong đất.', 'Roots also need air in the soil.') }
        ],
        links: [
          { lesson: 's3-plant-parts', note: q('Ở lớp 3 con đã học rễ hút nước và giữ cây. Bài này cho thấy rễ lấy những thứ ấy từ đất.', 'In grade 3 you learned that roots take in water and hold the plant. This lesson shows they get them from the soil.') },
          { lesson: 's4-air', note: q('Ở lớp 4 con thấy hòn đất sủi bọt trong bài về không khí, đó chính là không khí trong khe đất.', 'In grade 4 you saw soil bubbling in the lesson on air: that is the air in the gaps of the soil.') },
          { lesson: 's5-mixtures', note: q('Bài sau con học hỗn hợp. Lọ đất lắc với nước cũng là một hỗn hợp, để lắng thì tách ra.', 'Next you learn about mixtures. Soil shaken with water is a mixture too, and settling separates it.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-tests', type: 'classify', kind: 'explain',
            prompt: q('Mỗi quan sát sau cho biết trong đất có thành phần nào?', 'What soil component does each observation reveal?'),
            buckets: [ { id: 'air', label: q('Không khí', 'Air') }, { id: 'water', label: q('Nước', 'Water') }, { id: 'solid', label: q('Chất khoáng, mùn', 'Minerals, humus') } ],
            items: [
              { text: q('Tưới chậu đất khô, bọt li ti sủi lên mặt đất', 'Water a dry pot of soil and tiny bubbles come up'), bucket: 'air', feedback: q('Bọt là không khí trong khe đất do nước đẩy ra.', 'The bubbles are air pushed out of the gaps by water.') },
              { text: q('Úp cốc thuỷ tinh lên đất ngoài nắng, mặt trong cốc đọng giọt', 'A glass turned over on soil in the sun gets droplets inside'), bucket: 'water', feedback: q('Giọt nước đến từ hơi nước bốc lên từ đất ẩm.', 'The droplets come from water vapour rising from the damp soil.') },
              { text: q('Khuấy đất với nước rồi để yên, hạt to nằm dưới đáy', 'Stir soil in water and wait: coarse grains lie at the bottom'), bucket: 'solid', feedback: q('Sỏi, cát là chất khoáng nặng nên lắng sớm dưới đáy.', 'Gravel and sand are heavy minerals that settle early at the bottom.') },
              { text: q('Mảnh vụn nâu sẫm nhẹ nổi lên trên mặt nước sau khi lắc', 'Light dark-brown scraps float on top of the water after shaking'), bucket: 'solid', feedback: q('Vụn sẫm nổi lên là mùn, do xác lá và sinh vật phân huỷ tạo ra.', 'The dark floating scraps are humus, formed from broken-down leaves and organisms.') },
              { text: q('Hạt đất rất mịn lắng sau cùng tạo lớp trên cát', 'Very fine soil grains settle last in a layer above sand'), bucket: 'solid', feedback: q('Sét cũng là chất khoáng, hạt rất mịn nên lắng chậm nhất.', 'Clay is a mineral too; its grains are so fine that they settle last.') }
            ],
            explain: q('Đất gồm chất khoáng, mùn, nước và không khí, cùng nhiều sinh vật sống trong đó.', 'Soil is made of minerals, humus, water and air, with many living things in it.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Giả sử một cây nặng thêm 1 kg mà đất trong chậu gần như không vơi. Minh vẫn nói cây ăn đất. Điều nào cho thấy Minh nhầm?', 'Suppose a plant gains 1 kg while the soil in its pot hardly shrinks. Minh still says plants eat soil. What shows that Minh is wrong?'),
            options: [
              { text: q('Nếu cây ăn đất thì đất phải vơi đi khoảng 1 kg', 'If it ate soil, about 1 kg of soil would be gone'), correct: true, feedback: q('Đúng vậy. Đất gần như không vơi, nên đất không phải thức ăn của cây.', 'Right. The soil hardly shrinks, so soil is not the plant\'s food.') },
              { text: q('Cây có ăn đất, nhưng đất tự đầy trở lại ngay', 'It does eat soil, but the soil refills by itself'), feedback: q('Đất trong chậu không tự sinh thêm. Con so xem cây nặng thêm bao nhiêu, đất vơi bao nhiêu.', 'Soil in a pot does not make more of itself. Compare what the plant gained with what the soil lost.') },
              { text: q('Cây lớn lên mà không cần thứ gì từ đất trong chậu', 'It grows and needs nothing at all from the pot soil'), feedback: q('Không có nước trong đất thì cây sớm héo. Vậy cây vẫn cần thứ gì đó từ đất.', 'Without water in the soil the plant soon wilts. So it does need something from the soil.') }
            ],
            explain: q('Từ đất, rễ lấy nước và một ít chất khoáng. Còn chất nuôi cây do lá làm ra.', 'From the soil, roots take water and a little mineral matter. The leaves make the food.') },

          { id: 'p-sandy', type: 'mcq', kind: 'what-if',
            prompt: q('Khay đất này có cát, sét và ít mùn, không có sỏi. Lắc đất với nước rồi để lắng: lớp nào nằm sát đáy lọ?', 'This tray of soil has sand, clay and a little humus, but no gravel. Shake it with water and let it settle: which layer lies at the very bottom?'),
            options: [
              { text: q('Lớp cát', 'The sand layer'), correct: true, feedback: q('Chuẩn rồi. Không có sỏi thì cát là hạt to, nặng nhất nên lắng trước.', 'Yes. With no gravel, sand grains are the biggest and heaviest, so they settle first.') },
              { text: q('Lớp mùn', 'The humus layer'), feedback: q('Vụn mùn rất nhẹ. Con nhớ lại xem trong lọ đất nó ở đâu.', 'Bits of humus are very light. Remember where they went in the jar.') },
              { text: q('Lớp sét', 'The clay layer'), feedback: q('Hạt sét rất mịn nên lắng chậm. Có hạt nào to hơn lắng trước nó không?', 'Clay grains are very fine, so they settle slowly. Do any bigger grains get there first?') }
            ],
            explain: q('Đất mỗi nơi có thành phần khác nhau, nên các lớp trong lọ cũng khác nhau.', 'Soil differs from place to place, so the layers in the jar differ too.') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Sau một đêm để yên, lọ nước đất vườn đã trong lại. Con xếp năm phần từ đáy lọ lên mặt nước.', 'After sitting overnight, a jar of garden soil and water has cleared. Order the five parts from the bottom up.'),
            items: [
              { text: q('Sỏi', 'Gravel') },
              { text: q('Cát', 'Sand') },
              { text: q('Sét', 'Clay') },
              { text: q('Nước', 'Water') },
              { text: q('Mùn', 'Humus') }
            ],
            wrongFeedback: q('Con tự hỏi: hạt nào to, nặng nhất? Hạt nào mịn nhất? Thứ nào nhẹ hơn nước?', 'Ask yourself: which bits are biggest and heaviest? Which are finest? What is lighter than water?'),
            explain: q('Hạt càng to, càng nặng thì càng lắng nhanh và nằm càng thấp.', 'The bigger and heavier the bits, the faster they settle and the lower they lie.') },

          { id: 'p-count', type: 'numeric', kind: 'explain',
            prompt: q('Quan sát lọ đất vườn đã lắng qua đêm. Có bao nhiêu lớp đất rắn nằm phía dưới phần nước trong?', 'Look at the garden soil jar settled overnight. How many solid soil layers sit below the clear water?'),
            figure: { svg: picSettledPlain, alt: q('Lọ đất vườn đã lắng với các lớp chất rắn dưới đáy, phần nước trong ở giữa và lớp sẫm nổi trên mặt.', 'A settled jar of garden soil with solid layers at the bottom, clear water in the middle and a dark layer floating on top.') },
            answer: 3, tolerance: 0, unit: q('lớp', 'layers'),
            commonErrors: [
              { value: 4, feedback: q('Lớp sẫm trên cùng nổi trên mặt nước chứ không nằm ở đáy.', 'The dark top layer floats on the water; it is not at the bottom.') },
              { value: 5, feedback: q('Con không tính phần nước trong và lớp nổi trên mặt nước nhé.', 'Do not include the clear water or the layer floating on top.') }
            ],
            wrongFeedback: q('Con chỉ đếm những lớp chất rắn lắng dưới phần nước trong, không tính nước và lớp nổi trên.', 'Count only the solid layers settled below the clear water, not the water or the floating layer.'),
            explain: q('Ba lớp ở đáy là sỏi, cát, sét. Mùn nhẹ nên nổi trên mặt nước.', 'The three bottom layers are gravel, sand and clay. Humus is light, so it floats.') },

          { id: 'p-dark', type: 'mcq', kind: 'explain',
            prompt: q('Hai mẫu đất lấy ở hai góc vườn khác nhau. Mẫu nào thường chứa nhiều mùn hơn?', 'Two soil samples come from different garden corners. Which sample usually holds more humus?'),
            figure: { svg: picAB, alt: q('Mẫu đất A màu sẫm và tơi vụn; mẫu đất B màu nhạt và nén chặt.', 'Soil sample A is dark and crumbly; soil sample B is pale and packed.') },
            options: [
              { text: q('Mẫu A có màu nâu sẫm và tơi xốp hơn', 'Sample A, which is darker and more crumbly'), correct: true, feedback: q('Đúng đấy. Mùn màu sẫm, nên đất nhiều mùn thường sẫm và tơi xốp hơn.', 'Yes. Humus is dark, so humus-rich soil is usually darker and more crumbly.') },
              { text: q('Mẫu B có màu vàng nhạt và nén chặt hơn', 'Sample B, which looks paler and more packed'), feedback: q('Đất màu nhạt và chặt thường ít mùn hơn. Mùn có màu sẫm.', 'Paler, packed soil usually has less humus. Humus is dark in colour.') },
              { text: q('Cả hai mẫu có lượng mùn bằng nhau', 'Both samples hold the exact same humus'), feedback: q('Hai mẫu khác màu và độ tơi rõ rệt. Con nhớ lại đất nhiều mùn có đặc điểm gì.', 'The two samples clearly differ in colour and looseness. Remember what humus-rich soil looks like.') }
            ],
            explain: q('Đất nhiều mùn thường sẫm màu và tơi xốp hơn.', 'Soil with more humus is usually darker and more crumbly.') },

          { id: 'p-needs', type: 'multi', kind: 'explain',
            prompt: q('Có nơi trồng rau không cần đất, rễ thả trong thùng. Người trồng phải đưa tới rễ những gì? Chọn mọi ý đúng.', 'Some farms grow vegetables without soil, with roots hanging in a tank. What must reach the roots? Choose all that apply.'),
            options: [
              { text: q('Nước', 'Water'), correct: true, feedback: q('Đúng, rễ hút nước để nuôi cả cây.', 'Yes, roots take up water for the whole plant.') },
              { text: q('Chất khoáng', 'Minerals'), correct: true, feedback: q('Đúng. Không có đất thì phải hoà chất khoáng vào nước cho rễ.', 'Yes. Without soil, minerals must be dissolved in the water.') },
              { text: q('Không khí', 'Air'), correct: true, feedback: q('Đúng, rễ cũng cần không khí để thở, nên người ta thường sục khí vào thùng.', 'Yes, roots need air to breathe too, so air is often bubbled into the tank.') },
              { text: q('Ánh nắng', 'Sunlight'), feedback: q('Ánh nắng cần cho lá, không phải cho rễ.', 'Sunlight is for the leaves, not the roots.') },
              { text: q('Bùn đất để cây ăn', 'Mud for the plant to eat'), feedback: q('Rau này lớn được dù không có chút đất nào.', 'These plants grow without any soil at all.') }
            ],
            explain: q('Rễ cần nước, chất khoáng và không khí. Đất thường cho cây cả ba thứ ấy.', 'Roots need water, minerals and air. Soil usually supplies all three.') }
        ]
      },

      apply: {
        intro: q('Đất ở quanh con: trong vườn, trong chậu hoa, trên đồi. Con thử trả lời nhé.', 'Soil is all around you: in the garden, in flower pots, on hills. Try these.'),
        figure: { svg: picHillsRain,
          alt: q('Trời mưa to trên một đồi trọc và một đồi có cây.', 'Heavy rain on a bare hill and on a hill with trees.'),
          caption: q('Mưa to trên đồi trọc và đồi có cây.', 'Heavy rain on a bare hill and a hill with trees.') },
        questions: [
          { id: 'a-hill', type: 'mcq', kind: 'connect',
            figure: { svg: picHillStreams, alt: q('Mưa rơi trên hai quả đồi dốc như nhau, bên trái là đồi trọc, bên phải là đồi có cây. Dưới chân mỗi đồi có một con suối.', 'Rain falls on two equally steep hills, a bare one on the left and one with trees on the right. Each has a stream at its foot.') },
            prompt: q('Mưa to đổ xuống hai quả đồi dốc như nhau. Dưới chân mỗi đồi có một con suối. Suối nào đục hơn?', 'Heavy rain falls on two equally steep hills, each with a stream below. Which stream turns muddier?'),
            options: [
              { text: q('Suối dưới quả đồi trọc', 'The stream below the bare hill'), correct: true, feedback: q('Đúng rồi. Không có rễ giữ, đất mặt trôi xuống suối làm nước đục.', 'Yes. With no roots to hold it, top soil washes into the stream.') },
              { text: q('Suối dưới quả đồi có cây', 'The stream below the wooded hill'), feedback: q('Con nghĩ xem rễ và lá cây làm gì với đất khi trời mưa.', 'Think about what roots and leaves do for the soil in the rain.') },
              { text: q('Hai suối đục như nhau', 'Both streams, just the same'), feedback: q('Mưa như nhau, dốc như nhau, nhưng mặt đồi khác nhau.', 'The rain and slopes match, but the hillsides do not.') }
            ],
            explain: q('Đất trôi xuống suối làm nước đục. Cây trên đồi giữ đất lại nên suối trong hơn.', 'Soil washed into a stream makes it muddy. Trees hold the soil, so that stream stays clearer.') },

          { id: 'a-loosen', type: 'mcq', kind: 'real-world',
            prompt: q('Vì sao bố mẹ hay xới đất quanh gốc cây trong vườn?', 'Why do parents often loosen the soil around garden plants?'),
            options: [
              { text: q('Để đất tơi, có thêm không khí', 'To make it loose, with more air'), correct: true, feedback: q('Đúng rồi. Xới đất làm đất tơi xốp, có thêm khe chứa không khí và nước cho rễ.', 'Yes. Loosening makes the soil crumbly, with more gaps for air and water for the roots.') },
              { text: q('Để đất nén chặt, giữ cây hơn', 'To pack it hard, to hold the plant'), feedback: q('Xới đất không làm đất nén chặt lại. Con nghĩ xem xới đất giúp khe đất thay đổi thế nào.', 'Loosening soil does not pack it tight. Think about how it changes the spaces in the soil.') },
              { text: q('Để đất khô, bỏ bớt nước đi', 'To dry it out and remove water'), feedback: q('Rễ vẫn cần nước, không phải làm khô đất. Con nghĩ xem xới đất giúp rễ có thêm gì.', 'Roots still need water, not dry soil. Think about what loosening soil gives the roots.') }
            ],
            explain: q('Đất tơi xốp có nhiều khe chứa nước và không khí, rễ phát triển tốt.', 'Loose, crumbly soil has many gaps for water and air, so roots grow well.') },

          { id: 'a-compost', type: 'mcq', kind: 'real-world',
            prompt: q('Mẹ trộn lá rau đã ủ mục vào đất trồng rau. Vì sao?', 'Mum mixes rotted vegetable leaves into the vegetable bed. Why?'),
            options: [
              { text: q('Để bổ sung thêm mùn cho đất tơi xốp', 'To add humus and keep the soil crumbly'), correct: true, feedback: q('Đúng vậy. Lá ủ mục thành mùn, làm đất tơi xốp và có thêm chất khoáng cho cây.', 'Yes. Rotted leaves become humus, which makes the soil crumbly and adds minerals for the plants.') },
              { text: q('Để cây rau ăn trực tiếp lá mục mà lớn', 'So the vegetable plants eat rotted leaves'), feedback: q('Cây không ăn trực tiếp lá mục. Con nhớ lại lá ủ mục biến thành thành phần nào của đất.', 'Plants do not eat dead leaves directly. Remember which part of soil composted leaves become.') },
              { text: q('Để lớp lá chặn nước, giữ cho đất khô', 'To block water and keep the soil dry'), feedback: q('Ngược lại: đất nhiều mùn giữ nước tốt hơn, mà vẫn thoáng.', 'The opposite: humus helps soil hold water and stay airy.') }
            ],
            explain: q('Mùn làm đất màu mỡ và tơi xốp hơn, cây trồng tốt hơn.', 'Humus makes soil richer and more crumbly, so crops grow better.') }
        ],
        mission: q('Con cùng bố mẹ cho một thìa đất vườn vào lọ nhựa trong, đổ nước gần đầy, đậy chặt, lắc kĩ rồi để yên đến hôm sau. Con đếm xem có mấy lớp và lớp nào nổi trên. Đeo găng, và làm xong luôn rửa tay bằng xà phòng nhé.', 'With a parent, put a spoon of garden soil into a clear plastic jar, fill it nearly to the top with water, close it tight, shake it well and leave it until the next day. Count the layers and see what floats. Wear gloves, and always wash your hands with soap afterwards.')
      },

      review: {
        cards: [
          { id: 'soil-parts', front: q('Đất gồm những thành phần nào?', 'What is soil made of?'),
            back: q('Chất khoáng (sỏi, cát, sét), mùn, nước, không khí và các sinh vật sống trong đất.', 'Minerals (gravel, sand, clay), humus, water, air, and living things.'),
            figure: { svg: picLayers, alt: q('Lọ đất đã lắng: sỏi, cát, sét, nước, mùn.', 'A settled soil jar: gravel, sand, clay, water, humus.') } },
          { id: 'soil-bubbles', front: q('Vì sao hòn đất khô thả vào nước lại sủi bọt?', 'Why does dry soil bubble in water?'),
            back: q('Vì khe giữa các hạt đất có không khí. Nước chui vào đẩy không khí ra thành bọt.', 'The gaps in soil hold air. Water gets in and pushes the air out as bubbles.') },
          { id: 'soil-layers', front: q('Vì sao sỏi nằm dưới đáy lọ đất đã lắng?', 'Why is gravel at the bottom of a settled soil jar?'),
            back: q('Hạt sỏi to và nặng nên chìm xuống trước tiên. Sét mịn lắng sau cùng.', 'Gravel is big and heavy, so it sinks first. Fine clay settles last.'),
            figure: { svg: picSettle1, alt: q('Sỏi đã chìm xuống đáy, mùn nổi lên trên.', 'Gravel has sunk to the bottom; humus floats on top.') } },
          { id: 'soil-humus', front: q('Mùn từ đâu mà có?', 'Where does humus come from?'),
            back: q('Từ lá rụng, xác con vật do giun và vi khuẩn phân huỷ.', 'From dead leaves and animals broken down by worms and bacteria.') },
          { id: 'soil-dark', front: q('Nhìn đất, làm sao đoán đất nào nhiều mùn?', 'How can you guess which soil has more humus?'),
            back: q('Đất nhiều mùn thường màu sẫm và tơi xốp hơn.', 'Humus-rich soil is usually darker and more crumbly.') },
          { id: 'soil-roots', front: q('Ở lớp 3 con đã học rễ cây làm gì. Vậy đất giúp rễ thế nào?', 'In grade 3 you learned what roots do. How does soil help them?'),
            back: q('Đất cho rễ chỗ bám để cây đứng vững, và cho rễ nước, chất khoáng, không khí.', 'Soil gives roots something to grip, and gives them water, minerals and air.') },
          { id: 'soil-eat', front: q('Bạn nói: “Cây ăn đất nên lớn lên.” Đúng không?', 'A friend says: “Plants eat soil to grow.” Right?'),
            back: q('Chưa đúng. Rễ lấy nước và chất khoáng từ đất. Lá tự làm ra chất nuôi cây.', 'No. Roots take water and minerals from soil. Leaves make the plant\'s food.') },
          { id: 'soil-flood', front: q('Vì sao cây trong chậu ngập nước lâu ngày bị héo?', 'Why does a plant wilt in a pot flooded for days?'),
            back: q('Nước chiếm hết khe đất, rễ thiếu không khí để thở.', 'Water fills every gap, so the roots have no air to breathe.'),
            figure: { svg: picFlood, alt: q('Chậu cây ngập nước, cây héo.', 'A flooded pot with a wilting plant.') } },
          { id: 'soil-hill', front: q('Vì sao nên trồng cây trên đồi trọc?', 'Why plant trees on bare hills?'),
            back: q('Rễ cây giữ đất, để mưa không cuốn trôi lớp đất mặt.', 'Roots hold the soil, so rain does not wash the top soil away.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("s5-soil", [
 {
  "q": "p-error",
  "img": "potted-plant-dark-soil",
  "h": 225,
  "alt": {
   "vi": "Một cây xanh non khoẻ mạnh trồng trong chậu đất nung đầy đất vườn nâu sẫm đặt trên hiên nắng.",
   "en": "A healthy young green plant growing in a terracotta pot filled with rich dark brown garden soil on a sunny porch."
  }
 },
 {
  "q": "p-sandy",
  "img": "sandy-soil-and-water-jar",
  "h": 225,
  "alt": {
   "vi": "Một đống đất khô màu vàng nhạt trên khay, cạnh lọ thuỷ tinh đựng nước.",
   "en": "A mound of dry, pale yellow soil on a tray beside a glass jar of water."
  }
 },
 {
  "q": "a-loosen",
  "img": "loosening-soil-around-plant",
  "h": 225,
  "alt": {
   "vi": "Bàn tay người làm vườn dùng xẻng nhỏ xới tơi đất nâu quanh gốc một cây rau xanh trong vườn nhà nắng sáng.",
   "en": "A gardener hand using a small metal trowel to loosen dark brown soil around a green vegetable plant in a sunny garden."
  }
 },
 {
  "q": "a-compost",
  "img": "mixing-compost-into-soil",
  "h": 225,
  "alt": {
   "vi": "Đôi tay đang trộn lớp lá rau ủ mục màu nâu sẫm tơi xốp vào luống đất trồng rau trong vườn nhà nắng.",
   "en": "Two hands mixing dark crumbly composted vegetable leaves into a brown garden soil bed in a sunny backyard garden."
  }
 },
 {
  "at": "steps.why.blocks.4.items.0",
  "img": "freshly-shaken-muddy-jar",
  "h": 400,
  "alt": {
   "vi": "Một lọ thuỷ tinh đóng nắp đựng nước đất nâu đục ngầu vừa lắc đặt trên bàn gỗ.",
   "en": "A closed clear glass jar filled with freshly shaken cloudy brown muddy water resting on a wooden table."
  }
 },
 {
  "at": "steps.why.blocks.8.items.0",
  "img": "tree-roots-firm-in-wind",
  "h": 225,
  "alt": {
   "vi": "Một cây xanh vững chãi đứng trước gió trên sườn cỏ, bộ rễ nâu to khoẻ bám sâu chặt xuống đất.",
   "en": "A sturdy green tree standing firm in a breeze on a hillside with strong brown roots gripping deeply into the earth."
  }
 },
 {
  "at": "steps.why.blocks.9.c-flood.figure",
  "img": "waterlogged-wilting-potted-plant",
  "h": 400,
  "alt": {
   "vi": "Một chậu đất nung ngập đầy nước trên mặt đất, cây xanh nhỏ bên trong rũ héo lá.",
   "en": "A terracotta pot brimming with standing water over the soil surface while a small green plant inside droops with wilted leaves."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
