/* p6-friction-drag — Lực ma sát và lực cản của nước, không khí
 * (KHTN 6, Chương VIII Bài 44–45, Kết nối tri thức; trang 157–161).
 * Sources:
 *  - Chương trình GDPT 2018 môn KHTN lớp 6.
 *  - Note on Grade 6 simplification: friction between touching surfaces is explained as "phần lớn do sự gồ ghề của bề mặt" (at higher grades intermolecular adhesion also contributes).
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 * Facts checked on 2026-12-25:
 * - Drag grows with the area, with the speed and with the density of the fluid, and depends on the shape (NASA Glenn):
 *   https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/falling-object-with-air-resistance/ and
 *   https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/what-is-drag/ (opened)
 * - An upright rider has a larger front and more drag than a crouched one: https://link.springer.com/article/10.1007/s12283-017-0234-1 (read as a search extract)
 * - Water is about 800 times denser than air; streamlined bodies of fast fish cut the drag: https://www.elasmo-research.org/education/white_shark/hydrodynamics.htm (read as a search extract)
 * - Boards under the tyres of a stuck car can shoot out, people keep well clear; spinning wheels only dig deeper:
 *   https://www.roughcountry.com/blog/how-to-use-traction-boards-in-snow-mud-and-ice (read as a search extract)
 * - Worn or old bicycle tyres grip worse, most of all in the wet: https://bike.bikegremlin.com/9003/when-to-replace-bicycle-tyres/ (read as a search extract)
 * Numbers on the drawn spring scales are supposed ("giả sử"); arrows show direction, and size only where two are compared.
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
  function crate(w, h) { return P('M' + -w / 2 + ',0 L' + w / 2 + ',0 L' + w / 2 + ',' + -h + ' L' + -w / 2 + ',' + -h + ' Z', '#fdba74', '#9a3412') + P('M' + -w / 2 + ',' + -h / 2 + ' L' + w / 2 + ',' + -h / 2 + ' M' + (-w / 2 + 14) + ',0 L' + (-w / 2 + 14) + ',' + -h + ' M' + (w / 2 - 14) + ',0 L' + (w / 2 - 14) + ',' + -h, null, '#9a3412', 2); }
  function lens(x, y, r, inner) { return P('M' + (x + r * 0.72) + ',' + (y + r * 0.72) + ' L' + (x + r * 1.1) + ',' + (y + r * 1.1), null, '#334155', 11) + C(x, y, r, '#ffffff', '#334155', 5) + inner; }
  function shoe(grooves) { return P('M-56,-14 L-56,-62 Q-40,-54 -22,-64 L-4,-40 Q24,-34 48,-30 Q62,-26 60,-14 Z', '#93c5fd', BLUE) + P('M-8,-42 L-16,-34 M4,-37 L-4,-28', null, '#ffffff', 4) + (grooves ? P('M-56,-14 L60,-14 L60,0 L50,0 L50,-6 L42,-6 L42,0 L30,0 L30,-6 L22,-6 L22,0 L8,0 L8,-6 L0,-6 L0,0 L-14,0 L-14,-6 L-22,-6 L-22,0 L-36,0 L-36,-6 L-44,-6 L-44,0 L-56,0 Z', '#334155', INK, 2) : R(-56, -14, 116, 14, '#334155', INK, 3)); }
  function tyre(r, tread) { var s = '', i; for (i = 0; tread && i < 18; i++) s += '<g transform="rotate(' + i * 20 + ')">' + R(-4, -r - 5, 8, 9, '#334155', 'none', 1) + '</g>'; return s + C(0, 0, r - 5, '#ffffff', '#334155', 11) + C(0, 0, 6, '#64748b') + [0, 45, 90, 135].map(function (a) { return '<g transform="rotate(' + a + ')">' + P('M0,' + (12 - r) + ' L0,' + (r - 12), null, '#94a3b8', 1.5) + '</g>'; }).join(''); }
  function bike(rider) {   // wheels on y = 0, riding to the right
    return at(-46, -28, 1, tyre(26)) + at(46, -28, 1, tyre(26)) + P('M-46,-28 L-14,-66 L32,-66 L46,-28 M-14,-66 L0,-28 L32,-66 M-46,-28 L0,-28 M-14,-66 L-18,-78 M-28,-79 L-8,-79 M32,-66 L30,-80 L44,-80', null, '#be123c', 4.5) + rider;
  }
  function rider(back) {   // back: 'up' or 'down'
    var up = back === 'up', d = up ? 'M-16,-88 L-8,-134' : 'M-16,-88 L30,-108', hand = up ? 'M-8,-126 L16,-104 L40,-82' : 'M26,-106 L30,-92 L42,-82', head = up ? [-3, -156] : [50, -118];
    return P('M-14,-86 L14,-60 L2,-30', null, '#334155', 12) + P(d, null, BLUE, 20) + P(d, null, '#60a5fa', 14) + arm(hand) + C(head[0], head[1], 15, '#fde7d3', '#9a3412') + (up ? P('M-19,-158 Q-17,-176 -2,-176 Q13,-175 13,-160 Z', '#facc15', '#a16207') : P('M34,-120 Q36,-138 52,-137 Q66,-135 65,-121 Z', '#facc15', '#a16207'));
  }
  function water(x, y, w, h) { return R(x, y, w, h, '#bae6fd', 'none') + P('M' + x + ',' + y + ' L' + (x + w) + ',' + y, null, '#0284c7', 3); }
  function dry(y) { return P('M10,' + y + ' L190,' + y + ' M50,' + y + ' L50,' + (y + 22) + ' M100,' + y + ' L100,' + (y + 22) + ' M150,' + y + ' L150,' + (y + 22), null, '#a8a29e', 3); }
  var picHook = card(206, at(100, 128, 0.95, shoe(false)) + dry(130) + at(300, 124, 0.95, shoe(false)) + '<g transform="translate(200 0)">' + dry(130) + '</g>' + P('M222,130 Q232,122 252,125 Q300,119 344,125 Q372,122 380,130 Z', '#7dd3fc', '#0284c7', 2) + P('M218,100 L238,100 M214,84 L236,84', null, '#94a3b8', 4) + T(100, 174, 'gạch khô', 'dry tiles') + T(300, 174, 'gạch ướt', 'wet tiles'));
  var picTouch = card(176, floor(150) + at(120, 148, 1, crate(130, 84)) + P('M55,150 L185,150', null, RED, 7) + P('M296,98 Q240,104 198,142 M212,125 L197,143 L219,139', null, RED, 3.5) + T(296, 46, 'chỗ chạm nhau', 'where they touch'));
  var picRough = card(196, floor(164) + at(80, 162, 1, crate(110, 70)) + P('M128,160 L190,122', null, '#94a3b8', 3) + lens(268, 92, 78, P('M196,78 L208,92 L220,80 L232,98 L246,82 L258,94 L272,80 L284,97 L298,82 L312,95 L324,80 L338,88 Q330,28 268,20 Q208,26 196,78 Z', '#fdba74', '#9a3412') + P('M194,104 L206,112 L220,98 L232,110 L246,100 L258,110 L272,98 L286,111 L298,100 L312,110 L326,98 L341,106 Q332,158 268,165 Q206,160 194,104 Z', '#d6d3d1', '#57534e')));
  var picStill = card(200, floor(178) + at(104, 174, 1, kid(arm('M12,-84 L52,-74') + arm('M12,-74 L52,-62'))) + at(226, 176, 1, crate(130, 100)) + force(162, 108, 222, 108, BLUE) + force(290, 168, 230, 168, RED));
  var picSlide = card(186, floor(160) + at(180, 158, 1, crate(120, 80)) + P('M98,96 L64,96 M98,116 L50,116 M98,136 L64,136', null, '#94a3b8', 4) + force(268, 60, 336, 60, '#475569', 'move') + force(180, 150, 120, 150, RED) + T(320, 100, 'đang trượt', 'sliding'));
  var picTread = card(196, at(112, 150, 1.25, shoe(true)) + at(300, 88, 1, tyre(62, true)) + floor(156));
  var picOil = card(186, P('M30,10 L120,10 L120,176 L30,176 Z', '#fde68a', '#92400e') + P('M120,4 L142,4 L142,182 L120,182 Z', '#d6d3d1', '#78716c') + R(98, 62, 26, 50, '#cbd5e1', '#475569', 3) + R(136, 62, 24, 50, '#cbd5e1', '#475569', 3) + R(121, 56, 18, 62, '#94a3b8', '#334155', 6) + P('M232,72 L212,84 L176,58', null, '#475569', 5) + P('M232,56 Q264,34 296,56 L296,140 L232,140 Z', '#4ade80', GREEN) + P('M250,96 Q264,72 278,96 Q280,114 264,116 Q248,114 250,96 Z', '#fef08a', '#a16207', 2.5) + P('M166,70 Q160,82 166,84 Q172,82 166,70 Z', '#facc15', '#a16207', 2));
  var picWade = card(204, water(0, 112, 400, 92) + at(170, 196, 1, kid(arm('M-14,-86 L-44,-92') + arm('M14,-86 L48,-96'))) + '<g opacity="0.5">' + R(120, 113, 100, 85, '#bae6fd', 'none') + '</g>' + P('M212,124 Q226,130 224,150 M226,118 Q242,128 240,152', null, '#0284c7', 3) + force(300, 40, 360, 40, '#475569', 'move') + force(258, 160, 206, 160, RED));
  var picChute = card(224, P('M120,92 Q124,18 200,14 Q276,18 280,92 Q260,78 240,92 Q220,78 200,92 Q180,78 160,92 Q140,78 120,92 Z', '#fca5a5', '#b91c1c') + P('M120,92 L196,150 M160,92 L198,150 M240,92 L202,150 M280,92 L204,150', null, '#64748b', 2) + at(200, 212, 0.55, kid(arm('M-14,-86 L-10,-112') + arm('M14,-86 L10,-112'))) + force(200, 82, 200, 24, RED) + force(76, 84, 76, 150, '#475569', 'move'));
  function plate(x, h, len) { return P('M' + (x - 5) + ',' + (98 - h / 2) + ' h10 v' + h + ' h-10 Z', '#fbbf24', '#92400e') + force(x + 10 + len, 98, x + 10, 98, RED); }
  var picPlates = card(190, water(0, 34, 400, 156) + plate(56, 34, 40) + plate(250, 102, 110) + P('M44,86 L20,86 M44,110 L20,110 M238,72 L206,72 M238,98 L198,98 M238,124 L206,124', null, '#0284c7', 3.5));
  function boat(sharp) { return sharp ? P('M-70,-22 L40,-22 Q66,0 96,0 Q66,0 40,22 L-70,22 Z', '#fdba74', '#9a3412') + P('M-54,-12 L30,-12 Q44,0 56,0 Q44,0 30,12 L-54,12 Z', '#ffedd5', '#9a3412', 2) : P('M-70,-22 L60,-22 L60,22 L-70,22 Z', '#fdba74', '#9a3412') + P('M-54,-12 L44,-12 L44,12 L-54,12 Z', '#ffedd5', '#9a3412', 2); }
  var picShape = card(200, water(0, 6, 400, 188) + at(130, 54, 1, boat(false)) + force(276, 54, 196, 54, RED) + at(130, 146, 1, boat(true)) + force(276, 146, 234, 146, RED) + P('M50,40 L30,40 M50,66 L30,66 M50,132 L30,132 M50,158 L30,158', null, '#0284c7', 3.5));
  function chev(x, y, n) { var s = ''; for (var i = 0; i < n; i++) s += P('M' + (x - i * 16) + ',' + y + ' L' + (x - 24 - i * 16) + ',' + y, null, '#94a3b8', 4); return s; }
  var picFast = card(250, at(96, 176, 0.86, bike(rider('up'))) + at(296, 176, 0.86, bike(rider('up'))) + force(178, 74, 148, 74, RED) + force(392, 74, 326, 74, RED).replace('M392', 'M388') + P('M42,96 L26,96 M242,72 L212,72 M236,92 L204,92 M242,112 L212,112', null, '#94a3b8', 4) + floor(178) + T(96, 212, 'đi chậm', 'slow') + T(296, 212, 'đi nhanh', 'fast'));
  var picGrip = card(214, P('M0,96 L120,90 L172,84 L176,166 L120,164 L0,152 Z', '#fde7d3', '#9a3412') + P('M182,14 L218,14 L218,36 Q240,48 240,72 L240,190 Q240,202 228,202 L172,202 Q160,202 160,190 L160,72 Q160,48 182,36 Z', '#bae6fd', BLUE) + R(180, 6, 40, 14, BLUE, BLUE, 3) + R(150, 84, 80, 20, '#fde7d3', '#9a3412', 10) + R(150, 104, 84, 20, '#fde7d3', '#9a3412', 10) + R(150, 124, 80, 20, '#fde7d3', '#9a3412', 10) + R(150, 144, 70, 19, '#fde7d3', '#9a3412', 9) + P('M120,92 L160,86 L160,162 L120,162 Z', '#fde7d3') + P('M120,90 L160,85 M120,164 L160,163', null, '#9a3412', 3));
  var picFlick = card(172, P('M10,130 L390,130 L390,144 L10,144 Z M50,144 L50,168 M350,144 L350,168', '#fde68a', '#92400e') + P('M150,128 L222,128 L222,98 L150,98 Z', '#fdba74', '#9a3412') + P('M158,108 L212,108 M158,118 L206,118', null, '#9a3412', 1.5) + P('M232,104 L262,104 M232,118 L272,118', null, '#94a3b8', 4) + force(136, 110, 70, 110, '#475569', 'move') + P('M400,66 L346,86', null, '#9a3412', 24) + P('M400,66 L346,86', null, '#fde7d3', 18) + P('M344,88 L306,104', null, '#9a3412', 13) + P('M348,86 L306,104', null, '#fde7d3', 8) + T(170, 44, 'đang trượt sang trái', 'sliding to the left'));
  function rig(y, wet, n) {   // the cart runs on a rail above the tank; its plate hangs into the tank; the scale lies on the right, zero at its left end
    var s = R(12, y + 56, 210, 66, '#ffffff', '#64748b', 4) + (wet ? water(14, y + 68, 206, 52) : '') + P('M12,' + (y + 56) + ' L222,' + (y + 56), null, '#334155', 5) + R(74, y + 18, 68, 22, '#93c5fd', BLUE, 4) + C(88, y + 46, 7, '#334155') + C(128, y + 46, 7, '#334155') + P('M108,' + (y + 40) + ' L108,' + (y + 72), null, '#92400e', 5) + R(102, y + 72, 11, 40, '#fbbf24', '#92400e', 2), i;
    s += P('M142,' + (y + 29) + ' L250,' + (y + 29), null, '#475569', 3) + R(250, y + 6, 138, 62, '#ffffff', BLUE, 8) + P('M388,' + (y + 29) + ' L396,' + (y + 29), null, '#475569', 4);
    for (i = 0; i <= 5; i++) s += '<path class="tick" d="M' + (266 + i * 21) + ',' + (y + 12) + ' L' + (266 + i * 21) + ',' + (y + 28) + '" stroke="#475569" stroke-width="2"/>';
    return s + '<path class="pointer" data-newton="' + n + '" d="M' + (266 + n * 21) + ',' + (y + 9) + ' L' + (266 + n * 21) + ',' + (y + 34) + '" stroke="' + RED + '" stroke-width="5"/>' + T(272, y + 58, '0') + T(369, y + 58, '5');
  }
  var picRig = card(278, rig(4, false, 1) + rig(144, true, 3) + T(318, 104, 'hộp khô', 'dry tank') + T(318, 244, 'có nước', 'with water'));
  function wave(x0, y0, w, a, n) { var d = 'M' + x0 + ',' + y0, i; for (i = 1; i <= n; i++) d += ' L' + Math.round(x0 + w * i / n) + ',' + (y0 + (i % 2 ? -a : 0)); return d; }
  var picBoards = card(212, [[104, 'A', 20, 10], [296, 'B', 5, 12]].map(function (b) { return lens(b[0], 84, 72, P(wave(b[0] - 68, 84, 136, b[2], b[3]) + ' Q' + (b[0] + 60) + ',146 ' + b[0] + ',152 Q' + (b[0] - 60) + ',146 ' + (b[0] - 68) + ',84 Z', '#fdba74', '#9a3412')) + T(b[0], 196, b[1]); }).join(''));
  var picLan = card(214, at(0, 34, 1, floor(150) + at(180, 146, 1.4, shoe(true)) + force(170, 160, 80, 160, RED, 'lan').replace(/160/g, '162')) + force(286, 92, 366, 92, '#475569', 'move') + T(304, 44, 'người đi tới', 'walking on'));
  var picRiders = card(232, at(100, 194, 0.94, bike(rider('down'))) + at(300, 194, 0.94, bike(rider('up'))) + floor(196) + P('M184,60 L184,190', null, '#e2e8f0', 3));
  var picBearing = card(210, C(130, 104, 92, '#cbd5e1', '#334155') + C(130, 104, 68, '#ffffff', '#334155') + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return C(Math.round(130 + 51 * Math.cos(i * Math.PI / 4)), Math.round(104 + 51 * Math.sin(i * Math.PI / 4)), 16, '#e2e8f0', '#64748b'); }).join('') + C(130, 104, 34, '#94a3b8', '#334155') + C(130, 104, 18, '#475569', INK) + P('M184,64 L240,50 M148,104 L262,140', null, '#64748b', 2.5) + T(314, 52, 'viên bi', 'steel ball') + T(314, 142, 'trục', 'axle'));
  function robot() { return R(-34, -44, 68, 40, '#cbd5e1', '#334155', 4) + C(20, -28, 8, '#7dd3fc', BLUE) + P('M-10,-44 L-10,-58 M-16,-60 L-4,-60', null, '#334155', 3); }
  var picRobots = card(216, water(0, 40, 194, 112) + at(100, 120, 1, robot()) + P('M66,96 L48,86 M66,96 L48,106 M66,96 L52,96', null, '#334155', 4) + P('M204,146 L396,146', null, '#a8a29e', 5) + at(300, 134, 1, robot()) + C(282, 134, 10, '#334155', INK) + C(318, 134, 10, '#334155', INK) + T(100, 178, 'dưới nước', 'in water') + T(300, 178, 'trên sân', 'on the yard'));
  function safe(x, vi, en, inner) { return R(x - 59, 8, 118, 124, '#ffffff', '#94a3b8', 12, 'safety-card') + inner + T(x, 160, vi, en); }
  var picSafe = card(194, safe(72, 'khía rãnh', 'treads', at(72, 70, 1, tyre(42, true))) + safe(200, 'phanh', 'brakes', P('M156,120 A60,60 0 0 1 244,120', null, '#334155', 12) + P('M182,28 L182,62 L172,78 L172,92 M218,28 L218,62 L228,78 L228,92', null, '#64748b', 6) + R(160, 88, 22, 14, '#ef4444', '#7f1d1d', 2) + R(218, 88, 22, 14, '#ef4444', '#7f1d1d', 2)) + safe(328, 'đi chậm', 'go slowly', P('M284,118 L372,118', null, '#a8a29e', 4) + [[295, 24], [312, 40], [350, 24], [366, 38], [288, 54], [370, 66]].map(function (d) { return P('M' + d[0] + ',' + d[1] + ' l-4,12', null, '#0284c7', 3.5); }).join('') + at(328, 116, 0.5, bike(rider('up')))));
  var picWorn = card(196, at(110, 92, 1.05, tyre(70)) + P('M214,170 Q300,150 384,170 Z', '#7dd3fc', '#0284c7', 2) + [[226, 26], [262, 44], [300, 24], [340, 46], [376, 28], [240, 84], [288, 92], [330, 88], [368, 96]].map(function (d) { return P('M' + d[0] + ',' + d[1] + ' l-6,16', null, '#0284c7', 4); }).join('') + floor(172));
  var picMud = card(176, at(212, 134, 1.25, car()) + P('M0,120 Q60,108 110,122 Q140,140 176,126 Q214,114 250,126 Q280,140 306,122 Q350,108 400,120 L400,162 Q400,176 386,176 L14,176 Q0,176 0,162 Z', '#92400e', '#78350f') + P('M130,108 L104,86 M122,118 L92,104', null, '#92400e', 5) + C(92, 74, 5, '#92400e') + C(76, 92, 6, '#92400e'));
  var picSum = card(214, floor(140).replace('376', '190') + at(104, 138, 1, crate(90, 70)) + force(150, 131, 92, 131, RED) + P('M200,14 L200,200', null, '#cbd5e1', 4) + water(212, 34, 176, 106) + at(286, 88, 0.72, boat(true)) + force(384, 88, 358, 88, RED) + T(102, 176, 'ma sát', 'friction') + T(300, 176, 'lực cản', 'drag'));

  function o(vi, en, fvi, fen, ok) { var r = { text: q(vi, en), feedback: q(fvi, fen) }; if (ok) r.correct = true; return r; }

  KL.registerLesson({
    id: 'p6-friction-drag',
    version: 2,
    minutes: 30,
    summary: q('Vì sao nền gạch ướt làm con dễ ngã, còn cá mập thì có thân thuôn nhọn?', 'Why do wet tiles make you slip, and why do sharks have a streamlined body?'),

    terms: [
      { vi: 'lực ma sát', en: 'friction', note: q('lực xuất hiện ở chỗ hai vật chạm nhau, phần lớn do bề mặt gồ ghề', 'a force where two objects touch, largely caused by rough surfaces') },
      { vi: 'lực ma sát nghỉ', en: 'static friction', note: q('lực giữ cho vật không trượt khi nó bị kéo hoặc đẩy', 'the force that keeps an object from sliding when it is pulled or pushed') },
      { vi: 'lực ma sát trượt', en: 'sliding friction', note: q('lực xuất hiện khi vật trượt trên bề mặt của vật khác', 'the force that appears when an object slides over another surface') },
      { vi: 'lực cản của nước, không khí', en: 'drag of water and air', note: q('lực cản lại vật đang chuyển động trong nước hoặc trong không khí', 'the force that holds back an object moving through water or air') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Lực ma sát', en: 'Friction' }, url: 'https://www.youtube.com/watch?v=dV1YIWn1AEo' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Lực cản của nước', en: 'Water resistance' }, url: 'https://www.youtube.com/watch?v=e7RegaRUNL0' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Ma sát nghỉ, ma sát trượt', en: 'Static and sliding friction' }, url: 'https://www.youtube.com/watch?v=QBf13Gm3BoE' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Static and sliding friction for kids (tiếng Anh)', 'Friction for kids (English)'), url: search('static and sliding friction helpful harmful for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Water resistance and streamlined shapes kids (tiếng Anh)', 'Water resistance (English)'), url: search('water resistance air resistance streamlined shape for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Sáng nay con đi trên nền gạch khô, bước rất vững. Tối tắm xong, nền gạch ướt, con suýt trượt chân.', 'This morning you walked on dry tiles with firm steps. In the evening, after a bath, the tiles were wet and you nearly slipped.'),
        figure: { svg: picHook, alt: q('Một chiếc giày trên nền gạch khô, một chiếc giày đang trượt trên vũng nước.', 'One shoe on dry tiles, one shoe sliding on a puddle.') },
        text: q('Vẫn đôi chân ấy, nền gạch ấy. Nước làm lực ma sát giữa chân và nền giảm đi.', 'The same feet, the same tiles. Water makes the friction between feet and floor smaller.'),
        prompt: q('Nếu nền nhà không còn chút ma sát nào thì con đi lại ra sao?', 'If the floor had no friction at all, how would you walk?'),
        options: [
          { text: q('Đi nhanh và nhẹ hơn', 'Faster and more easily') },
          { text: q('Chân trượt, khó tiến lên', 'My feet slip in place') },
          { text: q('Đi được như mọi ngày', 'Just as on any other day') }
        ],
        answer: 1,
        reveal: q('Ma sát giữ cho chân không trượt thì con mới bước tới được. Gặp nền ướt, con đi chậm và nhờ lau khô.', 'You can step forward only because friction keeps your foot from sliding. On a wet floor, walk slowly and have it wiped dry.')
      },

      explore: {
        intro: q('Mỗi thử thách, con đoán trước rồi bấm Kiểm tra để xem mũi tên lực đẩy. Mỗi lần mở, mỗi thử thách chỉ kiểm tra một lần.', 'In each challenge, guess first, then tap Check to see the push arrows. Each time it is open, a challenge can be checked only once.'),
        widget: 'p6-friction-drag/push-box',
        tasks: [
          { id: 'try-two', auto: true, text: q('Làm đúng 2 thử thách.', 'Get 2 challenges right.') },
          { id: 'try-all', auto: true, text: q('Làm đúng cả 3 thử thách. Bài làm sai sẽ mở lại sau khi con làm đúng một bài khác.', 'Get all 3 challenges right. A missed one opens again after you get another one right.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Lực ma sát', 'Friction'),
            items: [
              { svg: picTouch, alt: q('Thùng gỗ đặt trên sàn, chỗ đáy thùng chạm sàn được tô đỏ.', 'A wooden crate on the floor; the place where it touches the floor is marked in red.'), text: q('Lực ma sát xuất hiện ở chỗ hai vật chạm nhau.', 'Friction appears where two objects touch each other.') },
              { svg: picRough, alt: q('Kính lúp soi chỗ thùng chạm sàn: hai mặt đều lởm chởm.', 'A magnifying glass over the contact: both surfaces are bumpy.'), text: q('Soi kính, hai mặt tưởng nhẵn đều gồ ghề. Ma sát phần lớn do chỗ gồ ghề ấy.', 'Under a lens, surfaces that seem smooth are bumpy. Friction largely comes from these bumps.') },
              { svg: picStill, alt: q('Bạn nhỏ đẩy thùng sang phải, ma sát của sàn hướng sang trái, hai mũi tên dài bằng nhau, thùng đứng yên.', 'A child pushes a crate to the right, friction from the floor points left, the arrows are equally long, the crate stays still.'), text: q('Đẩy mà thùng chưa trượt là nhờ **lực ma sát nghỉ** giữ lại.', 'When you push and the crate does not slide, **static friction** is holding it.') },
              { svg: picSlide, alt: q('Thùng đang trượt sang phải, mũi tên ma sát ở đáy thùng hướng sang trái.', 'A crate sliding to the right; the friction arrow at its base points left.'), text: q('Khi thùng trượt, **lực ma sát trượt** của sàn kéo ngược lại.', 'When the crate slides, **sliding friction** from the floor pulls the other way.') },
              { svg: picTread, alt: q('Chiếc giày và bánh xe đều có khía rãnh.', 'A shoe and a wheel, both with grooves.'), text: q('Có chỗ cần nhiều ma sát: đế giày và lốp xe có khía rãnh để bám đường.', 'Some places need a lot of friction: soles and tyres have grooves to grip the road.') },
              { svg: picOil, alt: q('Bình dầu đang nhỏ dầu vào bản lề cửa.', 'An oil can dripping oil on a door hinge.'), text: q('Có chỗ cần ít ma sát: bản lề cửa bị rít thì người lớn tra dầu.', 'Some places need little friction: an adult puts oil on a squeaky door hinge.') }
            ]
          },
          {
            type: 'chain',
            title: q('Nước và không khí cũng cản', 'Water and air hold things back too'),
            items: [
              { svg: picWade, alt: q('Bạn nhỏ lội trong nước tới ngang bụng, đi sang phải, mũi tên lực cản hướng sang trái.', 'A child wades waist-deep to the right; the drag arrow points left.'), text: q('Lội dưới nước thấy nặng chân, vì nước cản con lại.', 'Wading feels hard, because water holds you back.') },
              { svg: picChute, alt: q('Người nhảy dù rơi xuống, mũi tên lực cản của không khí hướng lên.', 'A parachutist comes down; the drag arrow of the air points up.'), text: q('Không khí cũng cản: nhờ chiếc dù, người nhảy rơi chậm lại.', 'Air does it too: the parachute makes the jumper fall more slowly.') },
              { svg: picPlates, alt: q('Tấm nhỏ và tấm lớn cùng chạy trong nước sang phải; tấm lớn có mũi tên lực cản dài hơn.', 'A small plate and a large plate moving through water; the large one has the longer drag arrow.'), text: q('Mặt cản càng lớn thì lực cản càng mạnh.', 'The larger the front, the stronger the drag.') },
              { svg: picShape, alt: q('Nhìn từ trên xuống: thuyền mũi phẳng có mũi tên lực cản dài, thuyền mũi nhọn có mũi tên ngắn.', 'Seen from above: the flat-nosed boat has a long drag arrow, the sharp-nosed boat a short one.'), text: q('Vật thuôn nhọn bị cản ít hơn vật có đầu phẳng.', 'A streamlined object meets less drag than one with a flat front.') },
              { svg: picFast, alt: q('Hai người đạp xe giống nhau, người đi nhanh có mũi tên lực cản dài hơn.', 'Two cyclists of the same kind; the faster one has the longer drag arrow.'), text: q('Đạp xe càng nhanh thì không khí cản càng mạnh.', 'The faster you ride, the stronger the drag of the air.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('**“Không khí nhẹ nên chẳng cản được gì.”** Chưa đúng. Con cầm tấm bìa to trước ngực rồi chạy trong sân: tấm bìa bị đẩy về phía con. Đứng lại thì hết.', '**“Air is light, so it cannot hold anything back.”** Not so. Hold a big sheet of card in front of you and run in the yard: the card is pushed towards you. Stop, and it is gone.') },
          {
            type: 'check',
            question: {
              id: 'p6fd-w1', type: 'mcq', kind: 'explain',
              figure: { svg: picGrip, alt: q('Một bàn tay đang cầm chai nước.', 'A hand holding a bottle of water.') },
              prompt: q('Con cầm chai nước đứng yên, chai không tuột khỏi tay. Giữa tay và chai có loại ma sát nào?', 'You hold a bottle still and it does not slip from your hand. Which kind of friction acts between hand and bottle?'),
              options: [
                o('Ma sát nghỉ', 'Static friction', 'Đúng rồi. Chai bị kéo xuống mà không trượt trong tay.', 'Right. The bottle is pulled down, yet it does not slide in your hand.', true),
                o('Ma sát trượt', 'Sliding friction', 'Con nhìn chỗ tay chạm chai: chai có đang trượt không?', 'Look where the hand touches the bottle: is the bottle sliding?'),
                o('Không có ma sát', 'No friction', 'Nếu tay dính đầy xà phòng thì chai sẽ ra sao?', 'What would happen to the bottle if your hand were full of soap?')
              ],
              explain: q('Chai không rơi vì có ma sát nghỉ ở chỗ tay chạm chai.', 'The bottle does not fall because of static friction where the hand touches it.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'p6fd-w2', type: 'mcq', kind: 'predict',
              figure: { svg: picFlick, alt: q('Bàn tay vừa búng miếng gỗ, miếng gỗ đang trượt sang trái trên mặt bàn.', 'A hand has just flicked a wooden block; the block is sliding to the left on the table.') },
              prompt: q('Con búng miếng gỗ, nó rời tay và trượt trên bàn như hình. Lực ma sát của mặt bàn lên nó hướng về phía nào?', 'You flick a wooden block. It leaves your hand and slides as in the picture. Which way does friction from the table act on it?'),
              options: [
                o('Về phía bàn tay', 'Towards the hand', 'Đúng rồi. Vì thế miếng gỗ chậm dần rồi dừng.', 'Right. That is why the block slows down and stops.', true),
                o('Ra xa bàn tay', 'Away from the hand', 'Nếu lực hướng về phía ấy thì miếng gỗ nhanh lên hay chậm đi?', 'If the force pointed that way, would the block speed up or slow down?'),
                o('Không có lực ấy', 'No such force', 'Tay đã rời ra, nhưng miếng gỗ còn chạm vào vật nào?', 'The hand has let go, but what is the block still touching?')
              ],
              explain: q('Miếng gỗ trượt ra xa bàn tay thì ma sát trượt kéo nó ngược lại.', 'The block slides away from the hand, so sliding friction pulls it back the other way.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picSum, alt: q('Thùng gỗ trên sàn ghi ma sát; chiếc thuyền trong nước ghi lực cản.', 'A crate on the floor marked friction; a boat in water marked drag.') },
        keyPoints: [
          { svg: picStill, alt: q('Bạn nhỏ đẩy thùng, thùng đứng yên.', 'A child pushing a crate that stays still.'), text: q('Vật chưa trượt có ma sát nghỉ; đang trượt có ma sát trượt.', 'Not sliding: static friction. Sliding: sliding friction.') },
          { svg: picTread, alt: q('Giày và bánh xe có khía rãnh.', 'A shoe and a wheel with grooves.'), text: q('Chỗ cần nhiều ma sát, chỗ cần ít ma sát.', 'Some places need more friction, some need less.') },
          { svg: picShape, alt: q('Thuyền mũi phẳng và thuyền mũi nhọn.', 'A flat-nosed boat and a sharp-nosed boat.'), text: q('Lực cản tuỳ vào mặt cản, hình dạng và tốc độ.', 'Drag depends on front area, shape and speed.') }
        ],
        links: [
          { lesson: 'p6-spring', note: q('Bài này chỉ cách đọc lực kế và vẽ mũi tên lực.', 'That lesson shows how to read a spring scale and draw force arrows.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p6fd-p1', type: 'mcq', kind: 'connect',
            figure: { svg: picRig, alt: q('Cùng một chiếc xe có gắn tấm cản, kéo bằng lực kế. Hộp khô: kim chỉ 1. Hộp có nước ngập tấm cản: kim chỉ 3.', 'The same cart with a plate, pulled with a spring scale. Dry tank: the pointer shows 1. Tank with water covering the plate: the pointer shows 3.') },
            prompt: q('Kéo cùng một chiếc xe với tốc độ như nhau (số giả sử). Bánh xe và lực kế đều không chạm nước. Vì sao kim ở hình dưới chỉ số lớn hơn?', 'The same cart is pulled at the same speed (made-up readings). Wheels and scale stay out of the water. Why does the lower pointer show more?'),
            options: [
              o('Nước cản tấm cản mạnh hơn', 'Water holds the plate back more', 'Đúng rồi. Hai lần kéo chỉ khác ở chỗ tấm cản chạy trong nước.', 'Right. The only difference is that the plate moves through water.', true),
              o('Nước làm chiếc xe nặng thêm', 'Water makes the cart heavier', 'Con nhìn hình: nước có tràn lên xe không?', 'Look at the picture: does the water reach the cart?'),
              o('Nước làm lò xo lực kế yếu đi', 'Water weakens the spring', 'Lực kế nằm ở đâu, có chạm vào nước không?', 'Where is the scale? Does it touch the water?'),
              o('Nước làm bánh xe khó quay', 'Water makes the wheels stick', 'Bánh xe chạy trên thanh ray. Thanh ray ướt hay khô?', 'The wheels run on the rail. Is the rail wet or dry?')
            ],
            explain: q('Tấm cản đi trong nước bị cản mạnh hơn đi trong không khí, nên phải kéo mạnh hơn.', 'A plate moving in water meets more drag than in air, so a stronger pull is needed.')
          },
          {
            id: 'p6fd-p2', type: 'mcq', kind: 'explain',
            figure: { svg: picBoards, alt: q('Hai vòng kính lúp. Vòng A: mặt gỗ lồi lõm nhiều. Vòng B: mặt gỗ chỉ gợn nhẹ.', 'Two magnified circles. A: the wood is very bumpy. B: the wood has only small ripples.') },
            prompt: q('Hai tấm gỗ nhìn bằng mắt đều phẳng, soi kính thì như hình. Kéo cùng một chiếc hộp trên từng tấm. Tấm nào cản hộp mạnh hơn?', 'Two boards both look flat to the eye; the picture shows them magnified. You drag the same box over each. Which board holds it back more?'),
            options: [
              o('Tấm A', 'Board A', 'Đúng rồi. Mặt tấm này gồ ghề hơn.', 'Right. Its surface is rougher.', true),
              o('Tấm B', 'Board B', 'Con so hai đường viền trong kính. Đường nào lởm chởm hơn?', 'Compare the two outlines in the lens. Which is bumpier?'),
              o('Hai tấm như nhau', 'Both the same', 'Mắt thường thấy như nhau, nhưng kính lúp cho thấy gì?', 'They look alike to the eye, but what does the lens show?'),
              o('Không tấm nào cản', 'Neither one', 'Hộp có chạm vào tấm gỗ không? Chỗ chạm sinh ra lực gì?', 'Does the box touch the board? What force appears there?')
            ],
            explain: q('Với cùng loại gỗ, mặt lồi lõm nhiều hơn thì ma sát lớn hơn.', 'For the same kind of wood, the bumpier surface gives more friction.')
          },
          {
            id: 'p6fd-p3', type: 'mcq', kind: 'find-error',
            figure: { svg: picLan, alt: q('Hình của Lan: người đi sang phải, mũi tên lực dưới đế giày hướng sang trái.', 'Lan’s drawing: the person walks to the right; the force arrow under the sole points left.') },
            prompt: q('Chân đạp ra sau và không trượt, người đi tới. Lan vẽ lực ma sát của mặt đường lên giày bằng mũi tên đỏ. Lan cần sửa gì?', 'The foot pushes back without slipping and the person moves on. Lan draws the friction from the road on the shoe as a red arrow. What must she change?'),
            options: [
              o('Quay mũi tên về phía trước', 'Turn the arrow forward', 'Đúng rồi. Ma sát này đẩy người đi tới.', 'Right. This friction pushes the person on.', true),
              o('Quay mũi tên xuống mặt đất', 'Turn the arrow to the ground', 'Lực kéo xuống đất là lực khác. Ma sát nằm dọc theo mặt đường.', 'The force toward the ground is another one. Friction lies along the road.'),
              o('Bỏ mũi tên vì giày không trượt', 'Remove it, as nothing slides', 'Khi vật không trượt vẫn có một loại ma sát. Con nhớ loại nào?', 'There is a kind of friction even without sliding. Which one?'),
              o('Không sửa gì, hình đã đúng', 'Nothing, it is right', 'Nếu mặt đường đẩy như thế thì người tiến lên hay lùi lại?', 'If the road pushed that way, would the person go on or go back?')
            ],
            explain: q('Chân đạp mặt đường ra sau, mặt đường đẩy chân ra trước. Ma sát nghỉ này giúp con đi.', 'The foot pushes the road back, and the road pushes the foot forward. This static friction helps you walk.')
          },
          {
            id: 'p6fd-p4', type: 'mcq', kind: 'what-if',
            figure: { svg: picRiders, alt: q('Cùng một người đi xe đạp: bên trái cúi gập người, bên phải ngồi thẳng lưng.', 'The same cyclist: bent low on the left, sitting upright on the right.') },
            prompt: q('Một vận động viên đang cúi người thì ngồi thẳng dậy. Nếu xe vẫn chạy nhanh như trước, lực cản của không khí thế nào?', 'A racing cyclist is bent low, then sits upright. If the bike keeps the same speed, what happens to the drag of the air?'),
            options: [
              o('Tăng lên', 'It grows', 'Đúng rồi. Ngồi thẳng thì mặt đón gió to hơn.', 'Right. Sitting upright gives the wind a larger front.', true),
              o('Giảm đi', 'It drops', 'Con nhìn từ phía trước xe: tư thế nào che gió nhiều hơn?', 'Imagine looking from the front: which position blocks more wind?'),
              o('Không đổi', 'It stays the same', 'Tốc độ thì như cũ. Còn thứ gì trong hình đã khác?', 'The speed is the same. What else has changed in the picture?'),
              o('Mất hẳn', 'It is gone', 'Xe còn chạy trong không khí thì gió có thôi thổi vào người không?', 'While the bike moves through air, does the wind stop hitting the rider?')
            ],
            explain: q('Vì thế vận động viên cúi thấp người khi muốn chạy nhanh.', 'That is why racers bend low when they want to go fast.')
          },
          {
            id: 'p6fd-p5', type: 'mcq', kind: 'explain',
            figure: { svg: picBearing, alt: q('Ổ bi cắt ngang: vòng ngoài, vòng trong ôm trục, ở giữa có tám viên bi tròn.', 'A bearing seen from the side: an outer ring, an inner ring around the axle, and eight round balls between them.') },
            prompt: q('Trong ổ bi, các viên bi lăn nên hai vòng thép không trượt lên nhau. Lắp ổ bi vào trục bánh xe đạp để làm gì?', 'In a bearing the balls roll, so the two steel rings do not slide on each other. Why put a bearing on a bicycle axle?'),
            options: [
              o('Để trục quay nhẹ hơn', 'To make the wheel turn easily', 'Đúng rồi. Ma sát ở trục nhỏ đi, trục cũng đỡ mòn.', 'Right. There is less friction at the axle, and less wear too.', true),
              o('Để xe dừng nhanh hơn', 'To make the bike stop sooner', 'Muốn dừng xe thì con bóp bộ phận nào?', 'Which part do you squeeze to stop the bike?'),
              o('Để lốp bám đường hơn', 'To give the tyre a better grip', 'Ổ bi nằm trong trục. Nó có chạm mặt đường không?', 'The bearing sits inside the axle. Does it touch the road?'),
              o('Để xe nặng và vững hơn', 'To make the bike heavy and steady', 'Lăn và trượt, kiểu nào bị cản ít hơn?', 'Rolling or sliding: which one is held back less?')
            ],
            explain: q('Bi lăn thay cho trượt nên ma sát ở trục giảm nhiều.', 'The balls roll instead of sliding, so friction at the axle drops a lot.')
          },
          {
            id: 'p6fd-p6', type: 'mcq', kind: 'predict',
            figure: { svg: picRobots, alt: q('Hai robot cùng thân hộp vuông: một con có chân vịt ở dưới nước, một con có bánh xe trên sân.', 'Two robots with the same boxy body: one with a propeller in water, one with wheels on a yard.') },
            prompt: q('Hai robot to bằng nhau, chạy nhanh như nhau. Con chỉ kịp làm thân thuôn nhọn cho một con. Con nên chọn robot nào?', 'Two robots have the same size and speed. You only have time to give one of them a streamlined body. Which one should you choose?'),
            options: [
              o('Robot dưới nước', 'The one in water', 'Đúng rồi. Cùng tốc độ, nước cản mạnh hơn không khí nhiều.', 'Right. At the same speed, water holds things back much more than air.', true),
              o('Robot trên sân', 'The one on the yard', 'Con nhớ lại hai lần kéo xe bằng lực kế: lần nào khó kéo hơn?', 'Think of the two pulls with the spring scale: which was harder?'),
              o('Con nào cũng được', 'Either one', 'Hai con chạy trong hai thứ khác nhau. Thứ nào cản mạnh hơn?', 'They move through different things. Which one holds back more?'),
              o('Không con nào cần', 'Neither needs it', 'Robot đang có đầu phẳng. Đầu phẳng bị cản nhiều hay ít?', 'The robots have flat fronts now. Is that more or less drag?')
            ],
            explain: q('Cá mập, cá ngừ bơi nhanh cũng có thân thuôn nhọn.', 'Sharks and tuna, which swim fast, have streamlined bodies too.')
          }
        ]
      },

      apply: {
        intro: q('Ma sát giúp con đi đường an toàn. Con xem lại những chỗ cần bám đường nhé.', 'Friction keeps you safe on the road. Look again at the places that need grip.'),
        figure: { svg: picSafe, alt: q('Ba thẻ: bánh xe có khía rãnh, má phanh kẹp hai bên vành, người đạp xe chậm dưới mưa.', 'Three cards: a wheel with treads, brake pads on both sides of the rim, a cyclist going slowly in the rain.') },
        mission: q('Cùng người lớn xem đế giày và lốp xe đạp của con: khía rãnh còn sâu hay đã mòn?', 'With an adult, check your soles and your bike tyres: are the grooves still deep, or worn away?'),
        questions: [
          {
            id: 'p6fd-a1', type: 'mcq', kind: 'real-world',
            figure: { svg: picWorn, alt: q('Bánh xe có lốp trơn, không còn khía rãnh, trên đường mưa có vũng nước.', 'A wheel with a smooth tyre, no grooves left, on a rainy road with a puddle.') },
            prompt: q('Mùa mưa, con thấy lốp xe đạp đã mòn nhẵn như hình. Việc nào giúp xe bám đường tốt hơn?', 'It is the rainy season and your bike tyre has worn smooth, as in the picture. What gives the bike a better grip?'),
            options: [
              o('Thay lốp có khía rãnh', 'A new tyre with grooves', 'Đúng rồi. Con nhờ người lớn thay giúp.', 'Right. Ask an adult to change it.', true),
              o('Bơm lốp thật căng', 'Pumping the tyre very hard', 'Bơm căng thì mặt lốp có mọc lại khía rãnh không?', 'Does pumping bring the grooves back?'),
              o('Lau lốp cho thật bóng', 'Polishing the tyre', 'Mặt bóng hơn thì bám hơn hay trơn hơn?', 'Does a shinier surface grip more or slip more?'),
              o('Đạp nhanh cho đỡ trượt', 'Riding faster to avoid slipping', 'Đi nhanh trên đường ướt thì dừng lại dễ hay khó?', 'Going fast on a wet road, is it easy or hard to stop?')
            ],
            explain: q('Lốp mòn bám kém, nhất là khi đường ướt. Chưa thay được thì con đừng đạp xe lúc mưa.', 'A worn tyre grips badly, most of all on wet roads. Until it is changed, do not ride in the rain.')
          },
          {
            id: 'p6fd-a2', type: 'mcq', kind: 'real-world',
            figure: { svg: picMud, alt: q('Ô tô sa lầy, hai bánh chìm trong bùn, bùn bắn ra sau.', 'A car stuck with both wheels in mud; mud flies out behind.') },
            prompt: q('Ô tô sa lầy, bánh quay tít mà xe không đi. Con đứng thật xa. Người lớn cho bánh dừng hẳn rồi nên làm gì?', 'A car is stuck in mud, its wheels spin but it does not move. You stand far away. Once the wheels have stopped, what should the adults do?'),
            options: [
              o('Lót ván nhám trước bánh', 'Lay rough boards by the wheels', 'Đúng rồi. Bánh xe bám vào ván tốt hơn bám vào bùn.', 'Right. The wheels grip the boards better than the mud.', true),
              o('Tưới nước cho bùn loãng', 'Pour water to thin the mud', 'Bùn loãng thì trơn hơn hay bám hơn?', 'Is thin mud more slippery or less?'),
              o('Lót tấm ni lông thật phẳng', 'Lay a flat plastic sheet', 'Mặt ni lông ướt có giữ được bánh xe không?', 'Can wet plastic hold a wheel?'),
              o('Nổ máy, nhấn ga mạnh hơn', 'Start up and press the gas harder', 'Lúc nãy bánh đã quay tít mà xe có đi đâu?', 'The wheels were already spinning. Did the car move?')
            ],
            explain: q('Ván nhám làm tăng ma sát. Chỉ người lớn làm việc này; ván có thể văng ra nên ai cũng phải đứng xa.', 'Rough boards add friction. Only adults do this; the boards may fly out, so everyone keeps well away.')
          },
          {
            id: 'p6fd-a3', type: 'open', kind: 'real-world',
            prompt: q('Tàu ngầm và máy bay đều có thân thuôn. Vì sao? Con nêu thêm một lí do khiến tàu ngầm đi chậm hơn máy bay nhiều.', 'Submarines and aeroplanes both have streamlined bodies. Why? Then give one reason why a submarine is much slower than an aeroplane.'),
            points: [
              q('Thân thuôn làm lực cản nhỏ đi', 'A streamlined body makes the drag smaller'),
              q('Nước cản mạnh hơn không khí nhiều', 'Water holds things back much more than air'),
              q('Đó là một lí do; còn những lí do khác, ví dụ sức đẩy của động cơ', 'That is one reason; there are others, such as the push of the engines')
            ],
            model: q('Thân thuôn giúp tàu ngầm và máy bay bị cản ít hơn. Tàu ngầm đi trong nước, mà nước cản mạnh hơn không khí nhiều, nên khó đi nhanh. Đây không phải lí do duy nhất: động cơ của hai loại cũng khác nhau.', 'A streamlined body gives both of them less drag. A submarine moves through water, which holds it back much more than air, so it is hard to go fast. This is not the only reason: their engines differ too.'),
            explain: q('Muốn đi nhanh trong nước hay trong không khí đều phải làm lực cản nhỏ đi.', 'To go fast in water or in air, you have to make the drag smaller.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-fd-def', front: q('Lực ma sát xuất hiện ở đâu, phần lớn do đâu?', 'Where does friction appear, and what largely causes it?'), back: q('Ở chỗ hai vật chạm nhau, phần lớn do hai bề mặt gồ ghề.', 'Where two objects touch, largely because both surfaces are rough.'), figure: { svg: picRough, alt: q('Kính lúp soi hai bề mặt gồ ghề.', 'A magnifying glass over two rough surfaces.') } },
          { id: 'r-fd-two', front: q('Ma sát nghỉ và ma sát trượt khác nhau thế nào?', 'How do static and sliding friction differ?'), back: q('Ma sát nghỉ giữ cho vật không trượt. Ma sát trượt có khi vật đang trượt, và kéo ngược chiều trượt.', 'Static friction keeps an object from sliding. Sliding friction acts while it slides, against the sliding.'), figure: { svg: picStill, alt: q('Bạn nhỏ đẩy thùng, thùng đứng yên.', 'A child pushing a crate that stays still.') } },
          { id: 'r-fd-role', front: q('Kể một chỗ cần nhiều ma sát và một chỗ cần ít ma sát.', 'Name one place that needs more friction and one that needs less.'), back: q('Cần nhiều: đế giày, lốp xe, phanh. Cần ít: trục bánh xe (lắp ổ bi), bản lề (tra dầu).', 'More: soles, tyres, brakes. Less: wheel axles (bearings), hinges (oil).'), figure: { svg: picTread, alt: q('Giày và bánh xe có khía rãnh.', 'A shoe and a wheel with grooves.') } },
          { id: 'r-fd-safe', front: q('Nền nhà ướt thì con làm gì? Lốp xe mòn thì sao?', 'What do you do on a wet floor? And with a worn tyre?'), back: q('Nền ướt: đi chậm, nhờ lau khô. Lốp mòn: nhờ người lớn thay.', 'Wet floor: walk slowly and have it wiped dry. Worn tyre: ask an adult to change it.'), figure: { svg: picHook, alt: q('Giày trên gạch khô và trên gạch ướt.', 'A shoe on dry tiles and on wet tiles.') } },
          { id: 'r-fd-drag', front: q('Lực cản của nước, không khí mạnh lên khi nào?', 'When does the drag of water or air get stronger?'), back: q('Khi mặt cản lớn hơn, đầu phẳng hơn hoặc đi nhanh hơn.', 'With a larger front, a flatter nose or a higher speed.'), figure: { svg: picShape, alt: q('Thuyền mũi phẳng và thuyền mũi nhọn.', 'A flat-nosed boat and a sharp-nosed boat.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
