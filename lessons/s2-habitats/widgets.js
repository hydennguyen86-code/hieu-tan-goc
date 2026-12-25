/* [Claude] s2-habitats widgets (grade 2, Tự nhiên và Xã hội; docs/LOP1-LOP2.md §3.6).
 * "sort": ten animal and plant cards (cá, tôm, cua, vịt, gà, mèo, ếch, sen, bèo tây, cây bàng) and three homes:
 * "Trên cạn", "Dưới nước", "Cả hai". The child taps a card, then a home (tap-then-tap, no dragging needed).
 * Right: the card moves into that home and a big picture of the body part that suits the home appears, read aloud.
 * Wrong: a gentle spoken hint that names the mix-up (e.g. "tôm không phải cá, nhưng tôm cũng sống dưới nước").
 * Classification used (see the report / header of lesson.js): vịt = "cả hai" (swims with webbed feet, but walks, sleeps and
 * lays eggs on land); ếch = "cả hai"; cua (cua đồng) = "dưới nước"; sen and bèo tây = "dưới nước".
 * Idea from CK-12 2nd Grade for Utah SEEd, 2.2.1 Different Habitats and 2.2.2 Structure and Function (CC BY-NC; ideas only).
 * The drawings (DRAW, ZOOM) are shared with lesson.js so the lesson pictures and the widget look the same.
 * Pure model: KL.widgets['s2-habitats/sort'].model (tests/s2-habitats.test.js).
 * All text and drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b';

  function q(vi, en) { return { vi: vi, en: en }; }

  /* ---------- pure model ---------- */
  var ITEMS = [
    { id: 'fish', home: 'water', label: q('Cá', 'Fish'),
      reason: q('Cá có vây để bơi, có mang để thở dưới nước.', 'A fish has fins to swim and gills to breathe in water.'),
      hint: q('Cá chép thở bằng mang trong nước, không sống được trên cạn.', 'A carp breathes with gills in water, so it cannot live on land.') },
    { id: 'shrimp', home: 'water', label: q('Tôm', 'Shrimp'),
      reason: q('Tôm có nhiều chân bơi và vỏ cứng, thở dưới nước.', 'A shrimp has many swimming legs and a hard shell, breathing in water.'),
      hint: q('Tôm không phải cá, nhưng tôm chỉ sống dưới nước, con thử lại nhé.', 'A shrimp is not a fish, but it lives only in water. Try again.') },
    { id: 'crab', home: 'water', label: q('Cua', 'Crab'),
      reason: q('Cua có mai cứng và hai càng, sống dưới nước.', 'A crab has a hard shell and two claws, living in water.'),
      hint: q('Cua không phải cá, nhưng cua sống dưới ao và ruộng nước, con thử lại nhé.', 'A crab is not a fish, but it lives in ponds and wet fields. Try again.') },
    { id: 'duck', home: 'both', label: q('Vịt', 'Duck'),
      reason: q('Chân vịt có màng để bơi dưới ao, còn đi lại và ngủ trên bờ.', 'A duck has webbed feet to swim in ponds, and walks and sleeps on land.'),
      hint: q('Vịt bơi dưới ao, rồi lên bờ đi lại và ngủ, con chọn lại nhé.', 'A duck swims in the pond, then walks and sleeps on land. Try again.'),
      hints: {
        land: q('Vịt còn bơi giỏi dưới ao nhờ chân có màng, con thử ô khác nhé.', 'A duck also swims well with webbed feet. Try another box.'),
        water: q('Vịt còn lên bờ đi lại, ngủ và đẻ trứng, con thử ô khác nhé.', 'A duck also walks, sleeps and lays eggs on land. Try another box.')
      } },
    { id: 'hen', home: 'land', label: q('Gà', 'Hen'),
      reason: q('Chân gà có ngón rời, móng khoẻ để bới đất tìm mồi.', 'A hen has separate toes and strong claws to scratch the ground for food.'),
      hint: q('Chân gà không có màng nên gà không bơi được, con thử ô khác nhé.', 'A hen has no webbed feet and cannot swim. Try another box.') },
    { id: 'cat', home: 'land', label: q('Mèo', 'Cat'),
      reason: q('Chân mèo có đệm thịt, đi êm trên mặt đất.', 'A cat has soft paw pads to walk quietly on the ground.'),
      hint: q('Mèo đi trên mặt đất và không sống dưới nước, con thử ô khác nhé.', 'A cat walks on land and does not live in water. Try another box.') },
    { id: 'frog', home: 'both', label: q('Ếch', 'Frog'),
      reason: q('Chân sau của ếch dài, có màng, thích chỗ ẩm bên bờ ao.', 'A frog has long webbed back legs, and likes damp pond banks.'),
      hint: q('Ếch cần chỗ ẩm, vừa bơi dưới ao vừa nhảy trên bờ, con thử ô khác nhé.', 'A frog needs damp spots, swims in ponds and hops on banks. Try another box.') },
    { id: 'lotus', home: 'water', label: q('Sen', 'Lotus'),
      reason: q('Lá sen to nổi trên mặt nước, rễ sen bám trong bùn đáy ao.', 'Lotus leaves float on the water, and its roots hold the pond mud.'),
      hint: q('Không phải cây nào cũng ở trên cạn, sen mọc dưới ao, con thử lại nhé.', 'Not every plant lives on land, a lotus grows in ponds. Try again.') },
    { id: 'hyacinth', home: 'water', label: q('Bèo tây', 'Water hyacinth'),
      reason: q('Bèo tây có cuống phồng giúp nổi, rễ thả trong nước.', 'A water hyacinth has puffy stalks to float, with roots in water.'),
      hint: q('Không phải cây nào cũng ở trên cạn, bèo tây nổi trên mặt ao.', 'Not every plant lives on land, a water hyacinth floats on ponds.') },
    { id: 'tree', home: 'land', label: q('Cây bàng', 'Tropical almond tree'),
      reason: q('Cây bàng có rễ bám sâu vào đất để hút nước.', 'The tree has roots deep in the soil to take up water.'),
      hint: q('Cây bàng cần rễ bám sâu trong đất, con thử ô khác nhé.', 'This tree needs roots deep in the soil. Try another box.') }
  ];
  var BY = {};
  ITEMS.forEach(function (it) { BY[it.id] = it; });

  var model = {
    ITEMS: ITEMS,
    ZONES: ['land', 'water', 'both'],
    ZONE_LABEL: { land: q('Trên cạn', 'On land'), water: q('Dưới nước', 'In water'), both: q('Cả hai', 'Both') },
    /** explore tasks ticked by the widget: placing this item correctly ticks the task with the same id */
    TASKS: ['fish', 'lotus', 'frog'],
    /** 'land' | 'water' | 'both' (null for an unknown id) */
    habitatOf: function (id) { return BY[id] ? BY[id].home : null; },
    /** true only for the one right home */
    check: function (id, zone) { return !!BY[id] && model.ZONES.indexOf(zone) >= 0 && BY[id].home === zone; },
    /** the body part that suits its home (spoken when placed right) */
    reasonOf: function (id) { return BY[id] ? BY[id].reason : null; },
    /** gentle hint for a wrong home; names the mix-up */
    hintOf: function (id, zone) { var it = BY[id]; if (!it) return null; return (it.hints && it.hints[zone]) || it.hint; }
  };

  /* ---------- drawing kit (strings), every thing centred on (0,0), about 120 × 90 at scale 1 ---------- */
  function g(x, y, s, inner, cls) { return '<g' + (cls ? ' class="' + cls + '"' : '') + ' transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' + inner + '</g>'; }
  function eyeDot(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="2"/><circle cx="' + (x - r * 0.25) + '" cy="' + y + '" r="' + (r * 0.55) + '" fill="' + INK + '"/>'; }

  function fish(c, dark, mood) {
    c = c || '#38bdf8'; dark = dark || '#0369a1';
    var eye = mood === 'tired' ? '<path d="M-38,-5 Q-34,0 -30,-5" stroke="' + INK + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>' : eyeDot(-33, -5, 5);
    var mouth = mood === 'happy' ? '<path d="M-44,4 Q-38,10 -32,5" stroke="' + INK + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>' : '<path d="M-45,4 L-38,4" stroke="' + INK + '" stroke-width="2.5" stroke-linecap="round"/>';
    var body = '<path d="M30,0 L56,-22 L50,0 L56,22 Z" fill="' + c + '" stroke="' + dark + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M-16,-19 Q2,-42 20,-18 Z" fill="' + c + '" stroke="' + dark + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<ellipse cx="-4" cy="0" rx="42" ry="22" fill="' + c + '" stroke="' + dark + '" stroke-width="3"/>' +
      '<path d="M-14,8 Q6,8 16,22 Q-2,22 -14,8 Z" fill="' + c + '" stroke="' + dark + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M-22,-15 Q-13,0 -22,15" stroke="' + dark + '" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path d="M0,-8 q6,4 0,8 M12,-8 q6,4 0,8" stroke="' + dark + '" stroke-width="2" fill="none" opacity=".6"/>' + eye + mouth;
    return mood === 'tired' ? '<g transform="rotate(8) scale(1 0.88)">' + body + '</g>' : body;
  }
  function shrimp() {
    var C = '#fb923c', D = '#9a3412', s = '';
    s += '<path d="M-52,-14 Q-74,-40 -40,-46 M-50,-10 Q-80,-24 -62,-44" stroke="' + D + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
    [-26, -12, 2, 16].forEach(function (x) { s += '<path d="M' + x + ',-6 l-4,16" stroke="' + D + '" stroke-width="3" stroke-linecap="round"/>'; });
    s += '<path d="M-46,-4 C-26,-30 18,-28 34,-2 C42,12 36,26 22,30" stroke="' + D + '" stroke-width="26" stroke-linecap="round" fill="none"/>' +
      '<path d="M-46,-4 C-26,-30 18,-28 34,-2 C42,12 36,26 22,30" stroke="' + C + '" stroke-width="20" stroke-linecap="round" fill="none"/>';
    [[-24, -12], [-8, -16], [8, -15], [22, -8], [32, 6]].forEach(function (p) { s += '<path d="M' + p[0] + ',' + (p[1] - 10) + ' q4,10 0,20" stroke="' + D + '" stroke-width="2" fill="none"/>'; });
    s += '<path d="M22,30 L6,42 L18,46 L24,38 L30,48 L38,40 Z" fill="' + C + '" stroke="' + D + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M-56,-6 L-46,-2" stroke="' + D + '" stroke-width="3" stroke-linecap="round"/>' + eyeDot(-44, -12, 4);
    return s;
  }
  function crab() {
    var C = '#ef4444', D = '#7f1d1d', s = '';
    for (var k = 0; k < 3; k++) {
      [-1, 1].forEach(function (d) { s += '<path d="M' + (d * 26) + ',' + (8 + k * 6) + ' L' + (d * 46) + ',' + (12 + k * 9) + ' L' + (d * 52) + ',' + (26 + k * 8) + '" stroke="' + D + '" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; });
    }
    [-1, 1].forEach(function (d) {
      s += '<path d="M' + (d * 26) + ',-6 L' + (d * 40) + ',-22" stroke="' + D + '" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M' + (d * 40) + ',-22 m' + (-11) + ',0 a11,11 0 1,1 22,0 l-11,-2 z" fill="' + C + '" stroke="' + D + '" stroke-width="3" transform="rotate(' + (d * 20) + ' ' + (d * 40) + ' -22)"/>' +
        '<path d="M' + (d * 8) + ',-14 L' + (d * 10) + ',-26" stroke="' + D + '" stroke-width="3"/>' + eyeDot(d * 10, -28, 4);
    });
    s += '<ellipse cx="0" cy="4" rx="32" ry="20" fill="' + C + '" stroke="' + D + '" stroke-width="3"/><path d="M-14,14 Q0,20 14,14" stroke="' + D + '" stroke-width="2.5" fill="none"/>';
    return s;
  }
  function webFoot(c, d) { return '<path d="M0,0 L-14,12 Q-7,10 0,15 Q7,10 14,12 Z" fill="' + c + '" stroke="' + d + '" stroke-width="2" stroke-linejoin="round"/><path d="M0,0 L-14,12 M0,0 L0,15 M0,0 L14,12" stroke="' + d + '" stroke-width="2" stroke-linecap="round"/>'; }
  function duck() {
    var B = '#fde047', D = '#a16207', O = '#f97316', OD = '#9a3412';
    return '<path d="M2,26 L0,34 M18,26 L18,34" stroke="' + OD + '" stroke-width="4" stroke-linecap="round"/>' + g(0, 34, 1, webFoot(O, OD)) + g(18, 34, 1, webFoot(O, OD)) +
      '<path d="M40,0 L52,-12 L46,6 Z" fill="' + B + '" stroke="' + D + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<ellipse cx="10" cy="8" rx="36" ry="21" fill="' + B + '" stroke="' + D + '" stroke-width="3"/>' +
      '<path d="M0,2 Q16,-4 30,8 Q16,18 2,12 Z" fill="#facc15" stroke="' + D + '" stroke-width="2.5"/>' +
      '<circle cx="-24" cy="-20" r="16" fill="' + B + '" stroke="' + D + '" stroke-width="3"/>' +
      '<path d="M-38,-22 Q-60,-24 -60,-15 Q-58,-10 -38,-13 Z" fill="' + O + '" stroke="' + OD + '" stroke-width="2.5"/>' + eyeDot(-28, -24, 4);
  }
  function hen() {
    var B = '#c2410c', D = '#7c2d12', Y = '#f59e0b';
    var toes = function (x) { return '<path d="M' + x + ',26 L' + x + ',38 M' + x + ',38 l-9,6 M' + x + ',38 l0,8 M' + x + ',38 l9,6" stroke="' + Y + '" stroke-width="3.5" stroke-linecap="round" fill="none"/>'; };
    return toes(0) + toes(18) +
      '<path d="M34,-4 Q58,-30 50,4 Q60,-8 54,16 Z" fill="#7c2d12" stroke="' + D + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<ellipse cx="10" cy="6" rx="32" ry="23" fill="' + B + '" stroke="' + D + '" stroke-width="3"/>' +
      '<path d="M0,0 Q14,-6 26,6 Q14,16 2,10 Z" fill="#9a3412" stroke="' + D + '" stroke-width="2"/>' +
      '<circle cx="-22" cy="-18" r="14" fill="' + B + '" stroke="' + D + '" stroke-width="3"/>' +
      '<path d="M-32,-30 q3,-12 8,-3 q4,-12 9,-2 q5,-9 7,3 Z" fill="#dc2626" stroke="#991b1b" stroke-width="2"/>' +
      '<path d="M-35,-20 L-48,-15 L-35,-11 Z" fill="' + Y + '" stroke="#a16207" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M-34,-10 q-2,10 4,10 q4,-4 2,-10 Z" fill="#dc2626"/>' + eyeDot(-25, -21, 3.5);
  }
  function cat() {
    var C = '#fb923c', D = '#9a3412';
    return '<path d="M30,34 Q58,30 52,0 Q50,-12 42,-8" stroke="' + D + '" stroke-width="11" fill="none" stroke-linecap="round"/>' +
      '<path d="M30,34 Q58,30 52,0 Q50,-12 42,-8" stroke="' + C + '" stroke-width="6" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="8" cy="16" rx="28" ry="26" fill="' + C + '" stroke="' + D + '" stroke-width="3"/>' +
      '<ellipse cx="-4" cy="40" rx="9" ry="5" fill="' + C + '" stroke="' + D + '" stroke-width="2.5"/><ellipse cx="18" cy="40" rx="9" ry="5" fill="' + C + '" stroke="' + D + '" stroke-width="2.5"/>' +
      '<path d="M-26,-26 L-24,-48 L-10,-34 Z M10,-34 L24,-48 L26,-26 Z" fill="' + C + '" stroke="' + D + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<circle cx="0" cy="-20" r="22" fill="' + C + '" stroke="' + D + '" stroke-width="3"/>' +
      '<path d="M-6,-44 l2,8 M2,-44 l0,8" stroke="' + D + '" stroke-width="2.5"/>' +
      '<ellipse cx="-8" cy="-22" rx="3.5" ry="5" fill="' + INK + '"/><ellipse cx="8" cy="-22" rx="3.5" ry="5" fill="' + INK + '"/>' +
      '<path d="M-3,-13 L3,-13 L0,-9 Z" fill="#f472b6"/><path d="M0,-9 q-4,5 -8,2 M0,-9 q4,5 8,2" stroke="' + D + '" stroke-width="2" fill="none"/>' +
      '<path d="M-10,-11 L-34,-14 M-10,-8 L-34,-4 M10,-11 L34,-14 M10,-8 L34,-4" stroke="' + D + '" stroke-width="1.5"/>';
  }
  function frog() {
    var C = '#22c55e', D = '#166534';
    var foot = function (x, d) { return '<path d="M' + x + ',36 l' + (d * 6) + ',-6 l' + (d * 8) + ',4 l' + (d * 6) + ',-4 l' + (d * 4) + ',8 Z" fill="' + C + '" stroke="' + D + '" stroke-width="2.5" stroke-linejoin="round"/>'; };
    return '<ellipse cx="-34" cy="22" rx="16" ry="12" fill="' + C + '" stroke="' + D + '" stroke-width="3"/><ellipse cx="34" cy="22" rx="16" ry="12" fill="' + C + '" stroke="' + D + '" stroke-width="3"/>' +
      foot(-40, -1) + foot(40, 1) +
      '<ellipse cx="0" cy="10" rx="34" ry="26" fill="' + C + '" stroke="' + D + '" stroke-width="3"/>' +
      '<ellipse cx="0" cy="18" rx="20" ry="14" fill="#bbf7d0"/>' +
      '<path d="M-12,30 l-4,8 M12,30 l4,8" stroke="' + D + '" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="-16" cy="-14" r="11" fill="' + C + '" stroke="' + D + '" stroke-width="3"/><circle cx="16" cy="-14" r="11" fill="' + C + '" stroke="' + D + '" stroke-width="3"/>' +
      eyeDot(-16, -15, 6) + eyeDot(16, -15, 6) +
      '<path d="M-18,0 Q0,12 18,0" stroke="' + D + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
  }
  function lotusFlower(x, y, s) {
    var p = '';
    [-56, -28, 0, 28, 56].forEach(function (a) { p += '<path d="M0,0 Q-9,-14 0,-30 Q9,-14 0,0 Z" fill="#f472b6" stroke="#be185d" stroke-width="2.5" transform="rotate(' + a + ')"/>'; });
    return g(x, y, s, p + '<ellipse cx="0" cy="-2" rx="7" ry="4" fill="#facc15"/>');
  }
  function lotusPad(x, y, rx, ry) {
    return '<path d="M' + (x - rx) + ',' + y + ' A' + rx + ',' + ry + ' 0 1,0 ' + (x + rx) + ',' + y + ' A' + rx + ',' + ry + ' 0 0,0 ' + (x + 4) + ',' + (y - ry + 2) + ' L' + x + ',' + y + ' L' + (x - 4) + ',' + (y - ry + 2) + ' A' + rx + ',' + ry + ' 0 0,0 ' + (x - rx) + ',' + y + ' Z" fill="#4ade80" stroke="#166534" stroke-width="3" stroke-linejoin="round"/>';
  }
  function lotus() {
    return '<path d="M10,40 Q12,10 14,-4" stroke="#15803d" stroke-width="4" fill="none"/><path d="M-26,40 Q-28,20 -28,12" stroke="#15803d" stroke-width="4" fill="none"/>' +
      lotusPad(-28, 12, 30, 13) + lotusFlower(14, -4, 1.1);
  }
  function hyacinth() {
    var s = '', R = '#57534e';
    [-14, -6, 2, 10, 18].forEach(function (x, i) { s += '<path d="M' + (x - 2) + ',16 q' + (i % 2 ? 6 : -6) + ',12 0,26" stroke="' + R + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>'; });
    s += '<path d="M0,-12 L0,-36" stroke="#15803d" stroke-width="3"/>';
    [[-4, -40], [4, -38], [-3, -32], [5, -30], [0, -46]].forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="#a78bfa" stroke="#6d28d9" stroke-width="1.5"/>'; });
    [[-30, -10, -35], [30, -10, 35], [-14, -22, -15], [14, -22, 15]].forEach(function (l) { s += '<ellipse cx="' + l[0] + '" cy="' + l[1] + '" rx="14" ry="11" fill="#22c55e" stroke="#166534" stroke-width="2.5" transform="rotate(' + l[2] + ' ' + l[0] + ' ' + l[1] + ')"/>'; });
    [[-20, 4], [0, 8], [20, 4]].forEach(function (b) { s += '<ellipse cx="' + b[0] + '" cy="' + b[1] + '" rx="10" ry="12" fill="#86efac" stroke="#166534" stroke-width="2.5"/>'; });
    return s;
  }
  function tree() {
    var s = '<path d="M-6,44 L-4,-6 L4,-6 L6,44 Z" fill="#92400e" stroke="#78350f" stroke-width="2.5"/>' +
      '<path d="M-6,44 l-12,4 M6,44 l12,4 M0,44 l0,6" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M0,8 L-34,-2 M0,-8 L28,-18 M0,-22 L-20,-30" stroke="#78350f" stroke-width="3"/>';
    [[0, 0, 54, 11], [0, -18, 42, 10], [0, -34, 28, 9]].forEach(function (e) { s += '<ellipse cx="' + e[0] + '" cy="' + e[1] + '" rx="' + e[2] + '" ry="' + e[3] + '" fill="#16a34a" stroke="#14532d" stroke-width="2.5"/>'; });
    return s;
  }
  function mango() {
    var s = '<path d="M-6,44 L-4,0 L4,0 L6,44 Z" fill="#92400e" stroke="#78350f" stroke-width="2.5"/>' +
      '<ellipse cx="0" cy="-12" rx="46" ry="32" fill="#15803d" stroke="#14532d" stroke-width="3"/>';
    [[-24, 2], [-4, 10], [18, 4], [28, -14], [-30, -18]].forEach(function (m) { s += '<ellipse cx="' + m[0] + '" cy="' + m[1] + '" rx="6" ry="9" fill="#facc15" stroke="#a16207" stroke-width="2"/>'; });
    return s;
  }
  var DRAW = { fish: function () { return fish(); }, shrimp: shrimp, crab: crab, duck: duck, hen: hen, cat: cat, frog: frog, lotus: lotus, hyacinth: hyacinth, tree: tree, mango: mango };
  /** one thing at (x, y), scale s: DRAW markup wrapped in a group with class "thing-<id>" (tests count these) */
  function thing(id, x, y, s, extra) { return g(x, y, s, id === 'fish' && extra ? fish(extra.c, extra.d, extra.mood) : DRAW[id](), 'thing-' + id); }

  /* ---------- zoomed body parts, 400 × 220 frames (labels size 26, English line under) ---------- */
  function lab(x, y, vi, en, anchor) { return T(x, y, vi, en, { size: 26, weight: 800, fill: INK, anchor: anchor }); }
  function point(x1, y1, x2, y2) { return KL.svg.arrow(x1, y1, x2, y2, '#475569', 4); }
  var WATER = '#bae6fd', GRASS = '#bbf7d0', MUD = '#a8a29e', SOIL = '#d6a77a';
  function bigWebFoot(x, y, s) {
    return g(x, y, s, '<path d="M0,-40 L0,0" stroke="#9a3412" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M0,0 L-32,32 Q-16,28 0,40 Q16,28 32,32 Z" fill="#fdba74" stroke="#9a3412" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M0,0 L-32,32 M0,0 L0,40 M0,0 L32,32" stroke="#c2410c" stroke-width="6" stroke-linecap="round"/>');
  }
  function bigHenFoot(x, y, s) {
    return g(x, y, s, '<path d="M0,-40 L0,0 M0,0 L-30,30 M0,0 L0,40 M0,0 L30,30" stroke="#f59e0b" stroke-width="7" stroke-linecap="round" fill="none"/>' +
      '<path d="M-30,30 l-6,6 M0,40 l0,8 M30,30 l6,6" stroke="#57534e" stroke-width="4" stroke-linecap="round"/>');
  }
  var ZOOM = {
    fish: function () { return '<rect x="0" y="0" width="400" height="220" rx="16" fill="' + WATER + '"/>' + g(236, 140, 2.2, fish()) + lab(330, 40, 'vây', 'fin') + point(300, 44, 252, 70) + lab(80, 172, 'mang', 'gills') + point(118, 162, 186, 160); },
    shrimp: function () { return '<rect x="0" y="0" width="400" height="220" rx="16" fill="' + WATER + '"/>' + g(210, 100, 1.8, shrimp()) + lab(90, 178, 'chân bơi', 'swimming legs') + point(160, 160, 188, 124) + lab(330, 40, 'vỏ cứng', 'hard shell') + point(268, 30, 236, 54); },
    crab: function () { return '<rect x="0" y="0" width="400" height="220" rx="16" fill="' + WATER + '"/>' + g(232, 122, 1.6, crab()) + lab(60, 50, 'càng', 'claw') + point(96, 70, 148, 84) + lab(70, 166, 'mai cứng', 'hard shell') + point(132, 148, 198, 130); },
    duck: function () { return '<rect x="0" y="0" width="400" height="220" rx="16" fill="#e0f2fe"/><rect x="0" y="150" width="400" height="70" fill="' + WATER + '"/>' + bigWebFoot(110, 124, 1.5) + g(320, 130, 1.1, duck()) + lab(250, 40, 'màng chân', 'webbed feet') + point(196, 72, 124, 146); },
    hen: function () { return '<rect x="0" y="0" width="400" height="220" rx="16" fill="#fef3c7"/><rect x="0" y="176" width="400" height="44" fill="' + SOIL + '"/>' + bigHenFoot(110, 116, 1.5) + g(320, 128, 1.1, hen()) + lab(250, 36, 'móng bới đất', 'claws to scratch') + point(196, 72, 128, 150); },
    cat: function () {
      var paw = '<ellipse cx="0" cy="10" rx="34" ry="28" fill="#fed7aa" stroke="#9a3412" stroke-width="3"/><ellipse cx="0" cy="16" rx="15" ry="11" fill="#f9a8d4"/>' +
        [[-22, -16], [-8, -24], [8, -24], [22, -16]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="7" ry="8" fill="#f9a8d4"/>'; }).join('');
      return '<rect x="0" y="0" width="400" height="220" rx="16" fill="#fef3c7"/><rect x="0" y="176" width="400" height="44" fill="' + SOIL + '"/>' + g(120, 126, 1.7, paw) + g(310, 120, 1.1, cat()) + lab(130, 34, 'đệm chân', 'paw pads') + point(150, 70, 124, 140);
    },
    frog: function () {
      var leg = '<path d="M-40,-30 Q10,-40 20,0 Q0,10 -30,0 Z" fill="#22c55e" stroke="#166534" stroke-width="3"/>' +
        '<path d="M20,0 L-10,26 L50,30 Z" fill="#22c55e" stroke="#166534" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M-10,26 L60,10 L56,34 L64,48 L40,44 L22,54 Z" fill="#86efac" stroke="#166534" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M-10,26 L60,10 M-10,26 L64,48 M-10,26 L22,54" stroke="#166534" stroke-width="2.5"/>';
      return '<rect x="0" y="0" width="400" height="220" rx="16" fill="' + GRASS + '"/><path d="M200,0 L384,0 Q400,0 400,16 L400,204 Q400,220 384,220 L200,220 Z" fill="' + WATER + '"/>' +
        g(100, 128, 1.4, leg) + g(310, 150, 1.0, frog()) + lab(90, 40, 'màng chân', 'webbed feet') + point(120, 74, 160, 170) + lab(292, 40, 'chân sau dài', 'long back legs') + point(250, 76, 118, 108);
    },
    lotus: function () {
      return '<rect x="0" y="0" width="400" height="220" rx="16" fill="#e0f2fe"/><rect x="0" y="80" width="400" height="140" fill="' + WATER + '"/><path d="M0,190 L400,190 L400,204 Q400,220 384,220 L16,220 Q0,220 0,204 Z" fill="' + MUD + '"/>' +
        '<path d="M170,80 Q164,140 170,192 M206,72 Q214,140 202,192" stroke="#15803d" stroke-width="5" fill="none"/>' +
        '<path d="M170,192 l-14,12 M170,192 l12,14 M202,192 l-10,14 M202,192 l14,10" stroke="#57534e" stroke-width="3.5" stroke-linecap="round"/>' +
        lotusPad(170, 80, 56, 15) + lotusFlower(206, 70, 1.3) +
        lab(80, 40, 'lá nổi', 'floating leaf') + point(84, 74, 128, 84) + lab(296, 130, 'rễ trong bùn', 'roots in mud') + point(288, 160, 220, 196);
    },
    hyacinth: function () {
      return '<rect x="0" y="0" width="400" height="220" rx="16" fill="#e0f2fe"/><rect x="0" y="104" width="400" height="116" fill="' + WATER + '"/><path d="M0,104 L400,104 L400,204 Q400,220 384,220 L16,220 Q0,220 0,204 Z" fill="' + WATER + '"/>' +
        g(236, 96, 1.6, hyacinth()) + lab(96, 40, 'cuống phồng', 'puffy stalks') + point(156, 72, 196, 102) + lab(110, 178, 'rễ trong nước', 'roots in water') + point(196, 160, 220, 140);
    },
    tree: function () {
      return '<rect x="0" y="0" width="400" height="220" rx="16" fill="#e0f2fe"/><path d="M0,140 L400,140 L400,204 Q400,220 384,220 L16,220 Q0,220 0,204 Z" fill="' + SOIL + '"/>' +
        g(270, 70, 1.5, '<path d="M-6,44 L-4,-6 L4,-6 L6,44 Z" fill="#92400e" stroke="#78350f" stroke-width="2.5"/><path d="M0,8 L-34,-2 M0,-8 L28,-18 M0,-22 L-20,-30" stroke="#78350f" stroke-width="3"/>' +
          [[0, 0, 54, 11], [0, -18, 42, 10], [0, -34, 28, 9]].map(function (e) { return '<ellipse cx="' + e[0] + '" cy="' + e[1] + '" rx="' + e[2] + '" ry="' + e[3] + '" fill="#16a34a" stroke="#14532d" stroke-width="2.5"/>'; }).join('')) +
        '<path d="M270,136 L270,204 M270,150 L220,190 M270,150 L320,192 M270,170 L240,208 M270,170 L302,210 M220,190 L196,200 M320,192 L346,202" stroke="#78350f" stroke-width="5" stroke-linecap="round" fill="none"/>' +
        lab(90, 172, 'rễ bám đất', 'roots in soil') + point(162, 176, 212, 192);
    }
  };

  /* ---------- the widget ---------- */
  var ZONE_BG = {
    land: '<rect width="200" height="140" rx="14" fill="#fef3c7"/><rect y="96" width="200" height="44" fill="' + GRASS + '"/><path d="M0,96 L200,96" stroke="#16a34a" stroke-width="4"/>',
    water: '<rect width="200" height="140" rx="14" fill="' + WATER + '"/><path d="M10,24 q12,-8 24,0 t24,0 M120,24 q12,-8 24,0 t24,0" stroke="#0284c7" stroke-width="3" fill="none"/>',
    both: '<rect width="200" height="140" rx="14" fill="' + WATER + '"/><path d="M0,14 Q0,0 14,0 L90,0 Q110,70 80,140 L14,140 Q0,140 0,126 Z" fill="' + GRASS + '"/><path d="M90,0 Q110,70 80,140" stroke="#16a34a" stroke-width="4" fill="none"/>'
  };
  var SLOTS = [[40, 42], [100, 42], [160, 42], [40, 104], [100, 104], [160, 104]];

  function sort(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    KL.ui.addStyle('s2-habitats', '.hb{display:flex;flex-direction:column;gap:.7rem}' +
      '.hb-zones{display:grid;grid-template-columns:repeat(3,1fr);gap:.5rem}' +
      '.hb-zone{display:flex;flex-direction:column;align-items:stretch;gap:.25rem;padding:.3rem;min-height:56px;border:3px solid var(--line);border-radius:14px;background:#fff;cursor:pointer;font-weight:800;font-size:1.05rem}' +
      '.hb-zone svg,.hb-card svg,.hb-zoom svg{width:100%;height:auto;display:block}' +
      '.hb.picking .hb-zone{border-color:var(--primary)}' +
      '.hb-items{display:grid;grid-template-columns:repeat(5,1fr);gap:.4rem}' +
      '.hb-card{display:flex;flex-direction:column;align-items:center;gap:.1rem;padding:.2rem;min-height:56px;border:3px solid var(--line);border-radius:12px;background:#fff;cursor:pointer;font-weight:800;font-size:.95rem;line-height:1.2}' +
      '.hb-card[aria-pressed="true"]{border-color:var(--primary);background:var(--info-soft)}' +
      '.hb-card[data-placed]{display:none}' +
      '.hb .wk-btn{min-height:56px;font-size:1.05rem}' +
      '.hb-zoom[hidden]{display:none}' +
      '@media (max-width:520px){.hb-items{grid-template-columns:repeat(4,1fr)}.hb-card{font-size:.85rem}}');
    var st = { sel: null, placed: {} };
    var wrap = h('div.hb', { 'data-role': 'hb-board', 'data-placed': '', 'data-selected': '' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'hb-msg' });
    function say(b) { KL.ui.clear(msg).appendChild(bi(b)); if (KL.speak) KL.speak.say(b); }

    var zoneBtns = {}, zoneSvgs = {};
    var zones = h('div.hb-zones', { 'data-role': 'hb-zones' }, model.ZONES.map(function (z) {
      var b = h('button.hb-zone', { type: 'button', 'data-role': 'zone-' + z, 'data-zone': z });
      var pic = h('div'); b.appendChild(pic); b.appendChild(bi(model.ZONE_LABEL[z]));
      zoneSvgs[z] = pic; zoneBtns[z] = b;
      b.addEventListener('click', function () { drop(z); });
      return b;
    }));
    var cards = {};
    var items = h('div.hb-items', { 'data-role': 'hb-items' }, ITEMS.map(function (it) {
      var b = h('button.hb-card', { type: 'button', 'data-role': 'item-' + it.id, 'data-item': it.id, 'aria-pressed': 'false' });
      b.innerHTML = '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + thing(it.id, 80, 60, 1) + '</svg>';
      b.appendChild(bi(it.label));
      b.addEventListener('click', function () { pick(it.id); });
      cards[it.id] = b;
      return b;
    }));
    var zoom = h('div.hb-zoom', { 'data-role': 'hb-zoom', hidden: true });
    var reset = h('button.wk-btn', { type: 'button', 'data-role': 'reset' }, bi(q('Làm lại', 'Start again')));
    reset.addEventListener('click', function () { st.sel = null; st.placed = {}; zoom.hidden = true; KL.ui.clear(msg); draw(); });

    function draw() {
      model.ZONES.forEach(function (z) {
        var here = ITEMS.filter(function (it) { return st.placed[it.id] === z; }), s = ZONE_BG[z];
        here.forEach(function (it, i) { var p = SLOTS[i % SLOTS.length]; s += thing(it.id, p[0], p[1], 0.5); });
        zoneSvgs[z].innerHTML = '<svg viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + s + '</svg>';
        zoneBtns[z].setAttribute('data-count', String(here.length));
      });
      ITEMS.forEach(function (it) {
        var c = cards[it.id];
        if (st.placed[it.id]) { c.setAttribute('data-placed', st.placed[it.id]); c.disabled = true; } else { c.removeAttribute('data-placed'); c.disabled = false; }
        c.setAttribute('aria-pressed', st.sel === it.id ? 'true' : 'false');
      });
      wrap.setAttribute('data-placed', ITEMS.filter(function (it) { return st.placed[it.id]; }).map(function (it) { return it.id + ':' + st.placed[it.id]; }).join(','));
      wrap.setAttribute('data-selected', st.sel || '');
      wrap.classList.toggle('picking', !!st.sel);
    }
    function pick(id) {
      if (st.placed[id]) return;
      st.sel = id; draw();
      var it = BY[id];
      say({ vi: it.label.vi + ' sống ở đâu? Con chạm vào một ô ở trên.', en: 'Where does the ' + it.label.en.toLowerCase() + ' live? Tap a box above.' });
    }
    function drop(z) {
      if (!st.sel) { say(q('Con chạm chọn một con vật hay một cây trước nhé.', 'First tap an animal or a plant.')); return; }
      var id = st.sel;
      if (!model.check(id, z)) { wrap.setAttribute('data-last', 'wrong'); say(model.hintOf(id, z)); return; }
      st.placed[id] = z; st.sel = null;
      wrap.setAttribute('data-last', 'right');
      draw();
      zoom.innerHTML = '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" role="img" data-zoom="' + id + '">' + ZOOM[id]() + '</svg>';
      zoom.hidden = false;
      say(model.reasonOf(id));
      if (model.TASKS.indexOf(id) >= 0) ctx.done(id);
      if (ITEMS.every(function (it) { return st.placed[it.id]; })) wrap.setAttribute('data-all', 'true');
    }

    wrap.appendChild(zones); wrap.appendChild(items); wrap.appendChild(msg); wrap.appendChild(zoom); wrap.appendChild(reset);
    host.appendChild(wrap);
    draw();
    return { destroy: function () {} };
  }
  sort.model = model;
  sort.draw = { g: g, thing: thing, fish: fish, zoom: ZOOM, lotusPad: lotusPad, lotusFlower: lotusFlower, bigWebFoot: bigWebFoot, bigHenFoot: bigHenFoot };
  KL.registerWidget('s2-habitats/sort', sort);
})(typeof window !== 'undefined' ? window : globalThis);
