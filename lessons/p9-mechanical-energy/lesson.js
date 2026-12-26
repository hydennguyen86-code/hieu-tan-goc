/* [Opus] p9-mechanical-energy - Động năng, thế năng và cơ năng / Kinetic, potential and mechanical energy (KHTN 9, Chương I).
 * Content only; graph data lives in lessons/manifest.js. All text and figures are original.
 * Formulas (g = 10 N/kg, weight P = 10.m, zero level of potential energy = the ground unless stated):
 *   Wd = 1/2.m.v^2      Wt = P.h = 10.m.h      W = Wd + Wt   (English copy: KE, PE, W)
 * Numbers used in the pictures (every one is computed, see tests):
 *   bikes:     100 kg (rider included) at 2 m/s -> 200 J; 200 kg at 2 m/s -> 400 J; 100 kg at 4 m/s -> 800 J   (bars 0,18 per J)
 *   mango:     0,5 kg on a branch 4 m up: Wt = 20 J
 *   book:      1 kg on a 0,8 m table: Wt = 8 J (zero at the floor), 0 J (zero at the table top)
 *   ball:      0,5 kg dropped from 5 m: h 5 -> Wt 25, Wd 0; h 1,8 -> Wt 9, Wd 16 (v 8 m/s); h 0 -> Wt 0, Wd 25 (v 10 m/s)  (bars 6,2 per J)
 *   slide:     20 kg from 2 m: W = 400 J; no friction Wd = 400 J at the bottom; with friction Wd = 300 J + heat 100 J (bars 0,5 per J)
 *   hook:      20 kg and 40 kg from 2 m: v = sqrt(40) = 6,3 m/s for both; Wd 400 J and 800 J
 * Every energy bar is <rect class="ebar ebar-<kind>" data-j="<joules>" data-scale="<units per J>">, width = joules x scale.
 * Braking (a-brake): with a constant braking force F, F.s = 1/2.m.v^2, so s grows with v^2 (invented numbers: 9 m at 30 km/h is 3,9 m/s^2).
 * Pendulum and peg (p-swing-up): Galileo's peg; the bob rises to the release level as long as the peg is above that level.
 * Some school books say "gốc thế năng" for "mốc thế năng": both names are given once, in the model callout and the term list.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', MUTED = '#64748b', EDGE = '#334155', NAVY = '#1e3a8a', PURPLE = '#7c3aed', GREEN = '#15803d';
  var C_WT = '#2563eb', C_WD = '#ea580c', C_HEAT = '#dc2626', C_HEAT_SOFT = '#fecaca';
  var SLIDE = '#f59e0b', SLIDE_EDGE = '#b45309', GROUND = '#d6d3d1', SOIL = '#a16207', WOOD = '#b7791f', SKIN = '#fcd9bd', PINK = '#f472b6', PINK_EDGE = '#be185d';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function r2(x) { return Math.round(x * 100) / 100; }
  function ke(m, v) { return 0.5 * m * v * v; }          // = widget model.kinetic
  function pe(m, h) { return r2(10 * m * h); }           // = widget model.potential

  /* ---------- picture kit: labels are 22 units (English 18) in a 400-wide card ---------- */
  function pic(inner, h) { return KL.svg.card(inner, h); }
  function L(x, y, vi, en, fill, anchor, size) { return T(r2(x), r2(y), vi, en, { size: size || 22, weight: 800, fill: fill || INK, anchor: anchor }); }
  function N(x, y, s, fill, anchor, size) { return L(x, y, s, s, fill, anchor, size); }   // reads the same in both languages
  function rect(x, y, w, h, fill, stroke, rx, extra) {
    return '<rect x="' + r2(x) + '" y="' + r2(y) + '" width="' + r2(w) + '" height="' + r2(h) + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + (extra || '') + '/>';
  }
  function line(x1, y1, x2, y2, color, w, dash, extra) {
    return '<line x1="' + r2(x1) + '" y1="' + r2(y1) + '" x2="' + r2(x2) + '" y2="' + r2(y2) + '" stroke="' + color + '" stroke-width="' + (w || 3) + '"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"' + (extra || '') + '/>';
  }
  function circle(cx, cy, r, fill, stroke, extra) {
    return '<circle cx="' + r2(cx) + '" cy="' + r2(cy) + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : '') + (extra || '') + '/>';
  }
  function arr(x1, y1, x2, y2, color, w) { return KL.svg.arrow(r2(x1), r2(y1), r2(x2), r2(y2), color, w || 5); }
  /* a height mark: vertical line with two short ends */
  function span(x, y1, y2, color, cls) { return line(x, y1, x, y2, color, 3, null, cls ? ' class="' + cls + '"' : '') + line(x - 7, y1, x + 7, y1, color, 3) + line(x - 7, y2, x + 7, y2, color, 3); }
  /* an energy bar: J joules at `scale` drawing units per joule */
  var FILL = { wt: C_WT, wd: C_WD, heat: C_HEAT_SOFT };
  function ebar(kind, x, y, J, scale, h, label) {
    var w = r2(J * scale);
    return '<rect class="ebar ebar-' + kind + '" data-j="' + J + '" data-scale="' + scale + '" x="' + r2(x) + '" y="' + r2(y) + '" width="' + w + '" height="' + h + '" fill="' + FILL[kind] + '"' +
      (kind === 'heat' ? ' stroke="' + C_HEAT + '" stroke-width="2"' : '') + '/>' + (label ? N(x + w / 2, y + h / 2 + 7, label, '#fff') : '');
  }
  function flame(cx, cy, k) {
    return '<g transform="translate(' + r2(cx) + ',' + r2(cy) + ') scale(' + k + ')"><path d="M0,-11 C6,-4 8,1 6,6 C4,10 -4,10 -6,6 C-8,1 -5,-3 -2,-6 C-2,-3 0,-2 1,-3 C2,-6 1,-9 0,-11 Z" fill="#f97316"/>' +
      '<path d="M0,-2 C3,1 3,5 0,7 C-3,5 -3,1 0,-2 Z" fill="#fde047"/></g>';
  }
  /* a bike and rider, wheels on (x, y); turn = slope in degrees; boxes = cargo behind the rider */
  function bike(x, y, k, turn, boxes) {
    return '<g transform="translate(' + r2(x) + ' ' + r2(y) + ') rotate(' + (turn || 0) + ') scale(' + k + ')">' +
      '<circle cx="-26" cy="-15" r="14" fill="none" stroke="' + INK + '" stroke-width="4"/><circle cx="26" cy="-15" r="14" fill="none" stroke="' + INK + '" stroke-width="4"/>' +
      '<path d="M-26,-15 L-10,-38 L16,-38 L2,-15 Z M2,-15 L-10,-38 M26,-15 L15,-46 L22,-48" fill="none" stroke="#0369a1" stroke-width="4"/>' +
      '<path d="M-10,-44 L6,-32 L2,-15" fill="none" stroke="' + NAVY + '" stroke-width="7"/><path d="M-8,-46 L0,-68 M-1,-64 L18,-50" fill="none" stroke="' + PURPLE + '" stroke-width="8"/>' +
      '<circle cx="4" cy="-79" r="9" fill="' + SKIN + '" stroke="#c2410c" stroke-width="2"/>' +
      (boxes ? '<rect x="-48" y="-58" width="32" height="24" fill="' + WOOD + '" stroke="#78350f" stroke-width="2"/><rect x="-46" y="-80" width="28" height="22" fill="#d97706" stroke="#78350f" stroke-width="2"/>' : '') + '</g>';
  }
  /* a child sitting; (x, y) = the seat point; s = size factor */
  function kid(x, y, s) {
    return rect(x - 2 * s, y - 6 * s, 22 * s, 7 * s, NAVY, null, 3) + rect(x - 9 * s, y - 26 * s, 13 * s, 22 * s, PURPLE, null, 5) + circle(x - 2.5 * s, y - 33 * s, r2(7.5 * s), SKIN, '#c2410c');
  }
  /* a playground slide: ladder at x0, top at height hp (px), run = 1,25 x hp, ground line gy */
  function slide(x0, gy, hp) {
    var top = gy - hp, xs = x0 + 26, xe = xs + hp * 1.25, s = '';
    s += line(x0, gy, x0, top - 12, MUTED, 4) + line(x0 + 18, gy, x0 + 18, top - 12, MUTED, 4);
    for (var y = gy - 14; y > top + 4; y -= 14) s += line(x0, y, x0 + 18, y, MUTED, 3);
    s += rect(x0 - 4, top - 4, 32, 8, SLIDE_EDGE, null, 3);
    return s + '<path d="M' + xs + ',' + top + ' L' + r2(xe) + ',' + gy + ' L' + r2(xe + 18) + ',' + gy + '" fill="none" stroke="' + SLIDE + '" stroke-width="8" stroke-linejoin="round"/>';
  }

  /* ---------- figures ---------- */

  /* Hook: two identical 2 m slides (50 px per m), a 20 kg and a 40 kg child at the top */
  var figHook = pic(rect(0, 176, 400, 14, GROUND, null, 0) + slide(40, 176, 100) + slide(224, 176, 100) + kid(74, 76, 0.85) + kid(258, 76, 1.15) +
    N(136, 50, '20 kg', PURPLE) + N(326, 50, '40 kg', PURPLE) + span(20, 76, 176, EDGE) + N(29, 58, '2 m', EDGE) +
    N(168, 118, 'v = ?', GREEN) + N(354, 118, 'v = ?', GREEN), 200);

  /* Kinetic chain 1: a rolling ball pushes a block of wood along the floor */
  var picPush = pic(rect(0, 150, 400, 12, GROUND, null, 0) + line(20, 118, 62, 118, MUTED, 3, '6 5') + line(10, 130, 62, 130, MUTED, 3, '6 5') +
    circle(104, 127, 23, PINK, PINK_EDGE) + arr(86, 86, 142, 86, GREEN) + N(114, 70, 'v', GREEN) +
    rect(130, 100, 60, 50, 'none', MUTED, 4, ' stroke-dasharray="6 5"') + rect(290, 100, 60, 50, WOOD, '#78350f') + arr(200, 125, 280, 125, C_WD), 176);

  /* Kinetic chain 2: the formula and the two quantities on a moving bike */
  var picKE = pic(rect(50, 12, 300, 80, '#ffedd5', C_WD, 14) + L(200, 46, 'Wđ = ½·m·v²', 'KE = ½·m·v²', '#9a3412', 'middle', 30) +
    rect(0, 206, 400, 12, GROUND, null, 0) + bike(120, 206, 1.1) + arr(176, 150, 256, 150, GREEN) + N(320, 166, 'v (m/s)', GREEN) + N(320, 199, 'm (kg)', PURPLE) + L(320, 116, 'Wđ (J)', 'KE (J)', C_WD), 226);

  /* Kinetic chain 3 and 4: bikes and bars to one scale, 0,18 units per J (800 J = 144 units); bars start at x = 165 */
  function bikeRow(gy, m, v, boxes) {
    var J = ke(m, v);
    return rect(0, gy, 400, 6, GROUND, null, 0) + bike(72, gy, 0.9, 0, boxes) + N(165, gy - 56, m + ' kg, ' + v + ' m/s', INK, 'start') + ebar('wd', 165, gy - 42, J, 0.18, 26) + N(177 + J * 0.18, gy - 21, J + ' J', C_WD, 'start');
  }
  var picMass = pic(bikeRow(94, 100, 2) + bikeRow(196, 200, 2, true) + L(200, 232, 'm gấp 2, Wđ gấp 2', 'm × 2, KE × 2'), 262);
  var picSpeed = pic(bikeRow(94, 100, 2) + bikeRow(196, 100, 4) + L(200, 232, 'v gấp 2, Wđ gấp 4', 'v × 2, KE × 4'), 262);

  /* Potential chain 1: a weight dropped from low and from high drives a stake into the soil (start dashed, end solid) */
  function pile(x, top, sunk) {
    var head = 170 - 80 + sunk;
    return rect(x - 8, head, 16, 80, WOOD, '#78350f', 2) + rect(x - 24, top, 48, 30, 'none', MUTED, 4, ' stroke-dasharray="6 5"') + rect(x - 24, head - 30, 48, 30, '#475569', INK) + arr(x + 40, top + 15, x + 40, head - 12, MUTED, 4);
  }
  var picPile = pic(rect(0, 170, 400, 66, SOIL, null, 0) + rect(0, 166, 400, 8, '#65a30d', null, 0) + pile(100, 44, 24) + pile(290, 8, 52) +
    L(100, 264, 'thả thấp', 'low drop') + L(290, 264, 'thả cao', 'high drop', C_WT), 294);

  /* Potential chain 2: the formula and a 0,5 kg mango 4 m above the ground (35 px per m) */
  var picPE = pic(rect(40, 12, 320, 76, '#dbeafe', C_WT, 14) + L(200, 46, 'Wt = P·h = 10·m·h', 'PE = P·h = 10·m·h', NAVY, 'middle', 27) +
    rect(0, 252, 400, 12, GROUND, null, 0) + rect(34, 104, 16, 148, WOOD, null, 0) + circle(42, 118, 30, '#4ade80') + line(44, 104, 122, 98, WOOD, 6) + circle(116, 100, 14, '#22c55e') +
    line(122, 100, 122, 106, '#166534', 3) + circle(122, 112, 9, '#fbbf24', '#b45309', ' class="mango"') + span(156, 112, 252, PURPLE, 'high') +
    N(172, 190, 'h = 4 m', PURPLE, 'start') + L(172, 124, 'm = 0,5 kg', 'm = 0.5 kg', INK, 'start') +
    L(200, 292, 'Wt = 10 · 0,5 · 4 = ' + pe(0.5, 4) + ' J', 'PE = 10 × 0.5 × 4 = ' + pe(0.5, 4) + ' J', C_WT), 322);

  /* Potential chain 3: a 1 kg book on a 0,8 m table (150 px per m: 120 px); zero at the floor or at the table top */
  var picDatum = pic(rect(0, 176, 400, 12, GROUND, null, 0) + rect(150, 56, 110, 10, WOOD, '#78350f', 2) + rect(158, 68, 10, 108, WOOD, null, 0) + rect(242, 68, 10, 108, WOOD, null, 0) + rect(176, 40, 58, 15, '#16a34a', '#14532d', 3) +
    span(140, 56, 176, PURPLE, 'high') + line(270, 56, 392, 56, EDGE, 2.5, '6 5') +
    L(69, 84, 'h = 0,8 m', 'h = 0.8 m', PURPLE) + L(69, 134, 'Wt = ' + pe(1, 0.8) + ' J', 'PE = ' + pe(1, 0.8) + ' J', C_WT) + L(69, 214, 'mốc ở sàn', 'zero: floor') +
    N(328, 96, 'h = 0', PURPLE) + L(328, 134, 'Wt = 0', 'PE = 0', C_WT) + L(328, 22, 'mốc ở bàn', 'zero: table'), 244);

  /* Mechanical chain 1: a 0,5 kg ball at 5 m, 1,8 m and 0 m (34 px per m), one stacked bar per position (6,2 units per J) */
  var BALL = { m: 0.5, h0: 5 }, BS = 6.2, GY = 264, PXM = 38;
  function split(hm, x, y, scale, h, words) {
    var wt = pe(BALL.m, hm), wd = r2(pe(BALL.m, BALL.h0) - wt);
    return (wt > 0 ? ebar('wt', x, y, wt, scale, h, words ? wt + ' J' : '') : '') + (wd > 0 ? ebar('wd', x + wt * scale, y, wd, scale, h, words ? wd + ' J' : '') : '');
  }
  function ballRow(hm, hvi, hen) {
    var y = GY - hm * PXM, on = hm === 0 ? GY - 16 : y;
    return line(88, y, 98, y, EDGE, 2.5) + L(79, on + 8, hvi, hen, EDGE, 'end') + circle(116, hm === 0 ? GY - 11 : y, 11, PINK, PINK_EDGE, ' class="ball"') + split(hm, 134, on - 15, BS, 30, true) + N(300, on + 8, '= 25 J', PURPLE, 'start');
  }
  var picBall3 = pic(rect(134, 8, 18, 18, C_WT, null, 3) + L(160, 24, 'Wt', 'PE', C_WT, 'start') + rect(234, 8, 18, 18, C_WD, null, 3) + L(260, 24, 'Wđ', 'KE', C_WD, 'start') +
    rect(0, GY, 400, 14, GROUND, null, 0) + line(93, GY, 93, GY - 5 * PXM, EDGE, 2.5) + ballRow(5, '5 m', '5 m') + ballRow(1.8, '1,8 m', '1.8 m') + ballRow(0, '0', '0'), 284);

  /* Mechanical chain 2: W = Wd + Wt, three splits of the same energy, high to low */
  var picW = pic(rect(70, 12, 260, 80, '#ede9fe', PURPLE, 14) + L(200, 46, 'W = Wđ + Wt', 'W = KE + PE', PURPLE, 'middle', 30) +
    [['trên cao', 'up high', 5], ['giữa đường', 'on the way', 1.8], ['dưới thấp', 'low down', 0]].map(function (p, i) { return L(150, 122 + i * 48, p[0], p[1], INK, 'end') + split(p[2], 172, 102 + i * 48, 8, 28); }).join('') +
    line(372, 98, 372, 232, PURPLE, 2.5, '5 5'), 252);

  /* Mechanical chain 3: why 20 kg and 40 kg reach the same speed (0,27 units per J) */
  var picSame = pic(rect(30, 12, 340, 60, '#ede9fe', PURPLE, 14) + N(200, 51, '10·m·h = ½·m·v²', PURPLE, 'middle', 28) +
    kid(40, 126, 0.85) + N(76, 124, '20 kg', INK, 'start') + ebar('wd', 162, 102, pe(20, 2), 0.27, 30, '400 J') + kid(40, 180, 1.15) + N(76, 178, '40 kg', INK, 'start') + ebar('wd', 162, 156, pe(40, 2), 0.27, 30, '800 J') +
    L(200, 218, 'm ở cả hai vế: v như nhau', 'm is on both sides: same v', GREEN), 250);

  /* Friction chain 1: a 20 kg child from 2 m: W = 400 J; bottom without friction 400 J of KE; with friction 300 J KE + 100 J heat (0,5 units per J) */
  var FS = 0.5, FX = 30, SL_W = pe(20, 2), SL_HEAT = r2(0.25 * SL_W), SL_WD = r2(SL_W - SL_HEAT);
  var picSlideFric = pic(L(FX, 30, 'Ở đỉnh', 'At the top', INK, 'start') + ebar('wt', FX, 58, SL_W, FS, 30, SL_W + ' J') +
    L(FX, 120, 'Chân cầu, không ma sát', 'Bottom, no friction', INK, 'start') + ebar('wd', FX, 148, SL_W, FS, 30, SL_W + ' J') +
    L(FX, 210, 'Chân cầu, có ma sát', 'Bottom, with friction', INK, 'start') + ebar('wd', FX, 238, SL_WD, FS, 30, SL_WD + ' J') + ebar('heat', FX + SL_WD * FS, 238, SL_HEAT, FS, 30) + flame(FX + SL_WD * FS + SL_HEAT * FS / 2, 254, 1.1) +
    L(FX + SL_W * FS + 12, 260, 'nhiệt ' + SL_HEAT + ' J', 'heat ' + SL_HEAT + ' J', C_HEAT, 'start'), 296);

  /* Friction chain 2: a bouncing ball, every bounce lower than the last (no numbers: qualitative) */
  var picBounce = (function () {
    var s = rect(0, 180, 400, 14, GROUND, null, 0) + line(20, 36, 380, 36, MUTED, 2, '6 5');
    var xs = [44, 120, 196, 262, 318, 364], peaks = [36, 70, 100, 124, 144], d = 'M44,36 Q82,36 120,170', i;
    for (i = 1; i < 5; i++) d += ' Q' + (xs[i] + xs[i + 1]) / 2 + ',' + (2 * peaks[i] - 170) + ' ' + xs[i + 1] + ',170';
    s += '<path d="' + d + '" fill="none" stroke="' + MUTED + '" stroke-width="2.5" stroke-dasharray="5 5"/>' + circle(44, 36, 10, PINK, PINK_EDGE);
    for (i = 1; i < 5; i++) s += circle((xs[i] + xs[i + 1]) / 2, peaks[i], 10, PINK, PINK_EDGE, ' class="peak"');
    [120, 196, 262, 318].forEach(function (x) { s += flame(x, 170, 1); });
    return pic(s, 200);
  })();

  /* Summary map: W on top, its two parts, then the two cases */
  var figMap = (function () {
    function cell(x, y, w, h, stroke) { return rect(x, y, w, h, '#fff', stroke, 14); }
    var s = line(100, 90, 100, 112, MUTED, 4) + line(300, 90, 300, 112, MUTED, 4) + line(100, 262, 100, 300, MUTED, 4) + line(300, 262, 300, 300, MUTED, 4) + line(100, 281, 300, 281, MUTED, 4);   // both parts together, then the two cases
    s += rect(30, 10, 340, 80, '#ede9fe', PURPLE, 16) + L(200, 42, 'Cơ năng W = Wđ + Wt', 'Mechanical energy W = KE + PE', PURPLE);
    s += cell(8, 112, 184, 150, C_WD) + bike(74, 206, 0.8) + arr(118, 170, 166, 170, GREEN) + N(144, 154, 'v', GREEN) + L(100, 232, 'Wđ = ½·m·v²', 'KE = ½·m·v²', C_WD);
    s += cell(208, 112, 184, 150, C_WT) + rect(222, 200, 150, 6, GROUND, null, 0) + rect(232, 146, 70, 7, WOOD, null, 0) + circle(264, 134, 12, PINK, PINK_EDGE) + span(322, 150, 200, PURPLE) + N(350, 182, 'h', PURPLE) + L(300, 232, 'Wt = 10·m·h', 'PE = 10·m·h', C_WT);
    s += cell(8, 300, 184, 176, GREEN) + L(100, 330, 'không ma sát', 'no friction', GREEN) + [5, 1.8, 0].map(function (hm, i) { return split(hm, 40, 362 + i * 24, 4.8, 17); }).join('') + L(100, 446, 'W giữ nguyên', 'W is unchanged');
    s += cell(208, 300, 184, 176, C_HEAT) + L(300, 330, 'có ma sát', 'with friction', C_HEAT) + ebar('wt', 230, 366, SL_W, 0.35, 20) + ebar('wd', 230, 400, SL_WD, 0.35, 20) + ebar('heat', 230 + SL_WD * 0.35, 400, SL_HEAT, 0.35, 20) + flame(230 + SL_WD * 0.35 + SL_HEAT * 0.175, 411, 0.8) +
      L(300, 446, 'W giảm', 'W goes down');
    return pic(s, 486);
  })();

  /* c-ball: a ball thrown straight up from a hand 1 m above the ground */
  var figThrow = pic(rect(0, 196, 400, 12, GROUND, null, 0) + line(200, 40, 200, 130, MUTED, 2.5, '5 6') + circle(200, 30, 12, 'none', MUTED, ' stroke-dasharray="4 4"') + circle(200, 146, 12, PINK, PINK_EDGE) +
    rect(172, 160, 56, 10, SKIN, '#c2410c', 5) + arr(226, 146, 226, 92, GREEN) + N(250, 116, 'v', GREEN) + span(120, 146, 196, PURPLE) + N(84, 180, '1 m', PURPLE) + L(308, 38, 'chỗ cao nhất', 'highest point'), 216);

  /* p-slower: a book falls from a 1,5 m shelf to a 0,7 m table (120 px per m) */
  var figShelf = pic(rect(0, 206, 400, 12, GROUND, null, 0) + rect(150, 26, 110, 8, WOOD, null, 0) + rect(180, 12, 50, 14, '#16a34a', '#14532d', 3) + rect(150, 122, 110, 8, WOOD, null, 0) + rect(158, 130, 9, 76, WOOD, null, 0) + rect(243, 130, 9, 76, WOOD, null, 0) +
    arr(205, 44, 205, 112, MUTED, 4) + span(130, 26, 206, PURPLE, 'high') + L(66, 116, '1,5 m', '1.5 m', PURPLE) + span(282, 122, 206, PURPLE, 'low') + L(334, 164, '0,7 m', '0.7 m', PURPLE), 226);

  /* p-error: a grass slope 12 m long, 3 m high (28 px per m) */
  var SL = { x: 24, y: 130, L: 336, H: 84 };
  SL.W = Math.sqrt(SL.L * SL.L - SL.H * SL.H);
  var figSlope = pic('<polygon class="hill" points="' + SL.x + ',' + SL.y + ' ' + r2(SL.x + SL.W) + ',' + (SL.y - SL.H) + ' ' + r2(SL.x + SL.W) + ',' + SL.y + '" fill="#bbf7d0" stroke="#15803d" stroke-width="3"/>' +
    rect(0, 130, 400, 10, GROUND, null, 0) + N(150, 74, '12 m', GREEN) + span(SL.x + SL.W + 12, SL.y - SL.H, SL.y, PURPLE) + N(SL.x + SL.W - 8, 166, 'h = 3 m', PURPLE, 'end') + kid(SL.x + SL.W - 14, SL.y - SL.H + 2, 0.9), 182);

  /* p-swing-up: a pendulum (150 px) let go 50 degrees aside; a peg half way down catches the string */
  var PV = { x: 200, y: 26, L: 150, a: 50 }, BOB = { x: r2(PV.x - PV.L * Math.sin(PV.a * Math.PI / 180)), y: r2(PV.y + PV.L * Math.cos(PV.a * Math.PI / 180)) };
  var figPeg = pic(line(160, PV.y, 240, PV.y, INK, 6) + line(PV.x, PV.y, BOB.x, BOB.y, INK, 3, null, ' class="string"') + line(PV.x, PV.y, PV.x, PV.y + PV.L, MUTED, 2.5, '6 6') +
    circle(BOB.x, BOB.y, 13, '#94a3b8', INK, ' class="bob"') + circle(PV.x, PV.y + PV.L, 13, 'none', MUTED, ' stroke-dasharray="4 4"') + circle(PV.x + 5, PV.y + PV.L / 2, 6, C_HEAT, INK, ' class="peg"') +
    L(240, 108, 'cái đinh', 'peg', C_HEAT, 'start') + L(BOB.x, BOB.y + 42, 'chỗ thả', 'release') + arr(228, 176, 276, 164, MUTED, 4) + N(310, 164, '?', INK, 'middle', 30), 214);

  /* p-order: a frictionless track; heights in m at 26 px per m; the points are lows, highs or the flat end */
  var TRACK = [[34, 6, ''], [112, 1, 'A'], [194, 4, 'B'], [276, 0, 'C'], [356, 2.5, 'D']], TY = 190, TM = 26;
  var figTrack = (function () {
    var p = [], i, u, s = rect(0, TY, 400, 8, GROUND, null, 0);
    for (i = 0; i + 1 < TRACK.length; i++) for (u = i ? 1 : 0; u <= 20; u++) p.push(r2(TRACK[i][0] + (TRACK[i + 1][0] - TRACK[i][0]) * u / 20) + ',' + r2(TY - TM * (TRACK[i][1] + (TRACK[i + 1][1] - TRACK[i][1]) * (1 - Math.cos(Math.PI * u / 20)) / 2)));
    s += '<polyline class="track" points="' + p.join(' ') + '" fill="none" stroke="' + SLIDE_EDGE + '" stroke-width="5" stroke-linejoin="round"/>' + rect(22, TY - 6 * TM - 20, 26, 15, C_WD, INK) + circle(28, TY - 6 * TM - 4, 4, INK) + circle(42, TY - 6 * TM - 4, 4, INK);
    s += N(82, 32, '6 m', PURPLE, 'start');
    TRACK.slice(1).forEach(function (t) { s += line(t[0], TY - TM * t[1], t[0], TY, MUTED, 2, '4 5') + circle(t[0], TY - TM * t[1], 6, '#fff', INK, ' class="pt" data-h="' + t[1] + '"') + N(t[0], TY + 34, t[2]) + L(t[0], TY + 62, String(t[1]).replace('.', ',') + ' m', t[1] + ' m', PURPLE); });
    return pic(s, 286);
  })();

  /* p-heat: a bike rolling down at a steady speed, brakes on */
  var figBrake = (function () {
    var a = Math.atan2(100, 400), deg = r2(a * 180 / Math.PI), y = function (x) { return 80 + x * 100 / 400; };
    function at(x) { var c = Math.cos(a), n = Math.sin(a); return bike(x, y(x), 0.75, deg) + arr(x + 40 * c + 24 * n, y(x) + 40 * n - 24 * c, x + 90 * c + 24 * n, y(x) + 90 * n - 24 * c, GREEN); }
    return pic('<polygon points="0,80 400,180 400,206 0,206" fill="#bbf7d0" stroke="#15803d" stroke-width="3"/>' + at(66) + at(270) + N(150, 56, '5 m/s', GREEN) + N(350, 104, '5 m/s', GREEN), 206);
  })();

  KL.registerLesson({
    id: 'p9-mechanical-energy',
    version: 6,
    minutes: 40,
    summary: q('Vật đang chạy và vật ở trên cao đều có năng lượng. Tính năng lượng ấy thế nào, và khi nào tổng của chúng giữ nguyên?',
      'Moving objects and raised objects both have energy. How do you work it out, and when does the total stay the same?'),

    terms: [
      { vi: 'động năng (Wđ)', en: 'kinetic energy (KE)', note: q('năng lượng vật có do chuyển động, Wđ = ½·m·v²', 'the energy an object has because it moves, KE = ½·m·v²') },
      { vi: 'thế năng trọng trường (Wt)', en: 'gravitational potential energy (PE)', note: q('năng lượng vật có do ở độ cao h so với mốc, Wt = P·h', 'the energy an object has because it is at a height h above the zero level, PE = P·h') },
      { vi: 'cơ năng (W)', en: 'mechanical energy (W)', note: q('tổng động năng và thế năng, W = Wđ + Wt', 'kinetic plus potential energy, W = KE + PE') },
      { vi: 'bảo toàn cơ năng', en: 'conservation of mechanical energy', note: q('bỏ qua ma sát và sức cản thì cơ năng không đổi', 'with no friction or air resistance, the mechanical energy stays the same') },
      { vi: 'mốc thế năng', en: 'zero level of potential energy', note: q('chỗ chọn để đo độ cao h, có sách gọi là gốc thế năng', 'the level you measure the height h from, usually the ground') },
      { vi: 'trọng lượng (P)', en: 'weight (P)', note: q('P = 10·m, với m tính bằng kg và P bằng N', 'P = 10·m, with m in kg and P in N') },
      { vi: 'tốc độ (v)', en: 'speed (v)', note: q('đo bằng m/s khi tính động năng', 'measured in m/s when you work out kinetic energy') },
      { vi: 'jun (J)', en: 'joule (J)', note: q('đơn vị đo năng lượng', 'the unit of energy') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'BÀI HỌC THÚ VỊ', verified: '2026-12-16',
        title: { vi: 'Ví dụ đời sống về động năng, thế năng và cơ năng', en: 'Everyday examples of kinetic and potential energy' },
        url: 'https://www.youtube.com/watch?v=lLybosotLTg' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Công thức tính động năng và thế năng trọng trường', en: 'Kinetic and gravitational potential energy formulas' },
        url: 'https://www.youtube.com/watch?v=5bYlFrS-xTw' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Tổng cơ năng và sự chuyển hóa động năng, thế năng', en: 'Mechanical energy and kinetic-potential conversion' },
        url: 'https://www.youtube.com/watch?v=jgAvivRrsxA' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Động năng và thế năng (tiếng Anh)', 'Kinetic and potential energy (English)'),
        url: search('kinetic and potential energy explained') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Bảo toàn cơ năng với con lắc (tiếng Anh)', 'Conservation of mechanical energy with a pendulum (English)'),
        url: search('conservation of mechanical energy pendulum demonstration') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Hai bạn nặng 20 kg và 40 kg ngồi ở đỉnh hai cầu trượt giống nhau, cùng cao 2 m. Hai bạn cùng buông tay trượt xuống. Coi như cầu rất trơn, bỏ qua ma sát.',
          'Two children, 20 kg and 40 kg, sit at the top of two identical slides, both 2 m high. They let go together. Treat the slides as so slippery that there is no friction.'),
        figure: { svg: figHook,
          alt: q('Hai cầu trượt giống nhau cao 2 m. Bạn 20 kg ngồi ở đỉnh cầu bên trái, bạn 40 kg ở đỉnh cầu bên phải. Cạnh mỗi cầu có dấu hỏi v = ?',
            'Two identical slides, 2 m high. A 20 kg child sits at the top of the left one, a 40 kg child at the top of the right one. Beside each slide: v = ?') },
        prompt: q('Tới chân cầu trượt, bạn nào nhanh hơn?', 'At the bottom of the slide, who is moving faster?'),
        options: [
          { text: q('Bạn 40 kg nhanh hơn', 'The 40 kg child is faster') },
          { text: q('Bạn 20 kg nhanh hơn', 'The 20 kg child is faster') },
          { text: q('Hai bạn nhanh như nhau', 'Both are equally fast') }
        ],
        answer: 2,
        reveal: q('Hai bạn nhanh như nhau, khoảng 6,3 m/s. Bạn 40 kg có năng lượng gấp đôi, nhưng cũng nặng gấp đôi nên không chạy nhanh hơn. Cầu trượt thật có ma sát nên cả hai chậm hơn nhiều.',
          'Both are equally fast, about 6.3 m/s. The 40 kg child has twice the energy but also twice the mass, so is no faster. A real slide has friction, so both would be much slower.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Wt là thế năng, nhiều hay ít tuỳ độ cao. Wđ là động năng, có khi vật chuyển động. W là tổng của hai loại. Con đoán trước, bạn nhỏ mới trượt và các thanh mới hiện ra. Mỗi câu chỉ tính lần đoán đầu tiên.',
          'PE is potential energy: it depends on the height. KE is kinetic energy: moving things have it. W is the total of the two. Guess first; then the child slides and the bars appear. Only your first guess counts.'),
        widget: 'p9-mechanical-energy/slide',
        tasks: [
          { id: 'bottom', auto: true, text: q('Ở trò Không ma sát, đoán đúng ngay lần đầu ở 3 câu.', 'In the No friction game, get 3 questions right on the first guess.') },
          { id: 'mass', auto: true, text: q('Ở trò Hai bạn, đoán đúng ngay lần đầu ở 3 câu.', 'In the Two children game, get 3 questions right on the first guess.') },
          { id: 'double', auto: true, text: q('Ở trò Chọn độ cao, đoán đúng ngay lần đầu ở 3 câu.', 'In the Pick a height game, get 3 questions right on the first guess.') },
          { id: 'friction', auto: true, text: q('Ở trò Có ma sát, đoán đúng ngay lần đầu ở 3 câu.', 'In the With friction game, get 3 questions right on the first guess.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'chain', title: q('Động năng', 'Kinetic energy'), items: [
            { svg: picPush,
              alt: q('Quả bóng đang lăn sang phải, đập vào khúc gỗ. Khúc gỗ bị đẩy từ chỗ cũ (nét đứt) sang chỗ mới.', 'A ball rolls to the right and hits a block of wood. The block is pushed from its old place (dashed) to a new one.'),
              text: q('Quả bóng đang lăn đẩy được khúc gỗ đi. Vật chuyển động thì có năng lượng, gọi là **động năng**.', 'The rolling ball can push the block along. A moving object has energy, called **kinetic energy**.') },
            { svg: picKE,
              alt: q('Công thức động năng Wđ = ½·m·v², bên dưới là người đi xe đạp với m tính bằng kg, v tính bằng m/s và Wđ tính bằng J.', 'The formula KE = ½·m·v² above a cyclist, with m in kg, v in m/s and KE in J.'),
              text: q('**Wđ = ½·m·v²**, với m tính bằng kg, v tính bằng m/s thì Wđ ra jun (J).', '**KE = ½·m·v²**. With m in kg and v in m/s, KE comes out in joules (J).') },
            { svg: picMass,
              alt: q('Hai xe đạp điện cùng chạy 2 m/s. Xe 100 kg có động năng 200 J, xe chở hàng 200 kg có động năng 400 J, thanh dài gấp đôi.', 'Two electric bikes at 2 m/s. The 100 kg one has 200 J of kinetic energy; the loaded 200 kg one has 400 J, a bar twice as long.'),
              text: q('Cùng tốc độ, xe chở hàng nặng gấp đôi thì động năng gấp đôi.', 'At the same speed, the loaded bike with twice the mass has twice the kinetic energy.') },
            { svg: picSpeed,
              alt: q('Hai xe đạp điện cùng 100 kg. Xe chạy 2 m/s có động năng 200 J, xe chạy 4 m/s có động năng 800 J, thanh dài gấp bốn.', 'Two 100 kg electric bikes. At 2 m/s the kinetic energy is 200 J; at 4 m/s it is 800 J, a bar four times as long.'),
              text: q('Cùng khối lượng, chạy nhanh gấp đôi thì động năng gấp **bốn**, vì công thức nhân v với chính v.', 'With the same mass, twice the speed gives **four** times the kinetic energy, because v is multiplied by itself.') }
          ] },
          { type: 'check', question: { id: 'c-speed', type: 'mcq',
            prompt: q('Một xe máy đang chạy 10 m/s thì tăng tốc lên 30 m/s. Động năng của xe gấp mấy lần lúc đầu?', 'A motorbike speeds up from 10 m/s to 30 m/s. How many times its first value is its kinetic energy now?'),
            options: [
              { text: q('3 lần', '3 times'),
                feedback: q('Đó là số lần tốc độ tăng. Con thử tính ½·m·v² với m = 2 kg ở cả hai tốc độ rồi so sánh.', 'That is how many times the speed grew. Work out ½·m·v² with m = 2 kg at both speeds and compare.') },
              { text: q('6 lần', '6 times'),
                feedback: q('Con đang nhân 3 với 2. Số mũ 2 bảo ta nhân v với chính v, không phải nhân với 2.', 'You multiplied 3 by 2. The small 2 tells you to multiply v by itself, not by 2.') },
              { text: q('9 lần', '9 times'), correct: true,
                feedback: q('Khối lượng giữ nguyên, tốc độ gấp 3 nên v² gấp 3 · 3.', 'The mass is the same and the speed is 3 times as big, so v² is 3 × 3 times as big.') }
            ],
            explain: q('Cùng khối lượng, tốc độ gấp k lần thì động năng gấp k · k lần.', 'With the same mass, k times the speed gives k × k times the kinetic energy.') } },
          { type: 'chain', title: q('Thế năng trọng trường', 'Gravitational potential energy'), items: [
            { svg: picPile,
              alt: q('Hai quả nặng rơi xuống hai cái cọc. Quả thả thấp làm cọc lún ít, quả thả cao làm cọc lún sâu hơn.', 'Two weights fall onto two stakes. The one dropped from low drives its stake in a little; the one dropped from high drives it deeper.'),
              text: q('Máy đóng cọc thả quả nặng càng cao, cọc lún càng sâu. Vật ở trên cao có **thế năng trọng trường**.', 'The higher a pile driver drops its weight, the deeper the stake goes. A raised object has **gravitational potential energy**.') },
            { svg: picPE,
              alt: q('Công thức thế năng Wt = P·h = 10·m·h. Bên dưới là quả xoài 0,5 kg trên cành cao 4 m, Wt = 10 · 0,5 · 4 = 20 J.', 'The formula PE = P·h = 10·m·h. Below it a 0.5 kg mango on a branch 4 m up: PE = 10 × 0.5 × 4 = 20 J.'),
              text: q('**Wt = P·h = 10·m·h**. P là trọng lượng tính bằng niutơn, h là độ cao so với **mốc thế năng**.', '**PE = P·h = 10·m·h**. P is the weight in newtons; h is the height above the **zero level**.') },
            { svg: picDatum,
              alt: q('Quyển sách 1 kg trên bàn cao 0,8 m. Chọn mốc ở sàn thì h = 0,8 m, Wt = 8 J. Chọn mốc ở mặt bàn thì h = 0, Wt = 0.', 'A 1 kg book on a 0.8 m table. With the floor as the zero level, h = 0.8 m and PE = 8 J. With the table top as the zero level, h = 0 and PE = 0.'),
              text: q('Phải nói rõ mốc. Sách 1 kg có Wt = 8 J nếu mốc ở sàn, nhưng bằng 0 nếu mốc ở mặt bàn.', 'Always name the zero level. This 1 kg book has PE = 8 J from the floor, but PE = 0 from the table top.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Vật đứng yên thì không có năng lượng”** là sai. Quả xoài nằm im trên cành vẫn có thế năng so với mặt đất.',
            '**"An object at rest has no energy"** is wrong. A mango hanging still on its branch has potential energy compared with the ground.') },
          { type: 'callout', kind: 'model', text: q('Bài này lấy P = 10·m. Nếu không nói gì thêm, mốc thế năng ở mặt đất. Có sách gọi mốc này là gốc thế năng.',
            'This lesson uses P = 10·m. Unless we say otherwise, the zero level is the ground.') },
          { type: 'chain', title: q('Cơ năng được bảo toàn', 'Mechanical energy is conserved'), items: [
            { svg: picBall3,
              alt: q('Bóng 0,5 kg ở ba độ cao. Ở 5 m: Wt = 25 J, Wđ = 0. Ở 1,8 m: Wt = 9 J, Wđ = 16 J. Sát mặt đất: Wt = 0, Wđ = 25 J. Ba thanh dài bằng nhau.',
                'A 0.5 kg ball at three heights. At 5 m: PE = 25 J, KE = 0. At 1.8 m: PE = 9 J, KE = 16 J. Just above the ground: PE = 0, KE = 25 J. The three bars are equally long.'),
              text: q('Bóng rơi từ 5 m, bỏ qua sức cản. Thế năng bớt bao nhiêu thì động năng thêm bấy nhiêu.', 'A ball falls from 5 m with no air resistance. Whatever PE it loses, it gains as KE.') },
            { svg: picW,
              alt: q('Công thức W = Wđ + Wt. Ba thanh ở trên cao, giữa đường và dưới thấp chia thế năng, động năng khác nhau nhưng dài bằng nhau.', 'The formula W = KE + PE. Three bars, up high, on the way and at the bottom, split PE and KE differently but are equally long.'),
              text: q('**Cơ năng W = Wđ + Wt.** Bỏ qua ma sát và sức cản thì W không đổi, tức là **được bảo toàn**.', '**Mechanical energy W = KE + PE.** With no friction or air resistance W does not change: it is **conserved**.') },
            { svg: picSame,
              alt: q('10·m·h = ½·m·v². Ở chân cầu, bạn 20 kg có 400 J, bạn 40 kg có 800 J. Khối lượng m có ở cả hai vế nên v bằng nhau.', '10·m·h = ½·m·v². At the bottom the 20 kg child has 400 J and the 40 kg child 800 J. The mass m is on both sides, so v is the same.'),
              text: q('Vì sao hai bạn nhanh như nhau? Thế năng ở đỉnh bằng động năng ở chân cầu, mà m có ở cả hai vế.', 'Why are the two children equally fast? PE at the top equals KE at the bottom, and m is on both sides.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Xuống tới chỗ thấp nhất là hết cơ năng”** là sai. Ở đó thế năng bằng 0, nhưng động năng lại lớn nhất.',
            '**"At the lowest point the mechanical energy is used up"** is wrong. The PE is 0 there, but the KE is at its biggest.') },
          { type: 'check', question: { id: 'c-ball', type: 'mcq',
            figure: { svg: figThrow, alt: q('Quả bóng vừa rời tay ở độ cao 1 m, đang bay thẳng lên. Chỗ cao nhất vẽ nét đứt.', 'A ball has just left a hand 1 m above the ground, flying straight up. Its highest point is dashed.') },
            prompt: q('Quả bóng 0,6 kg được tung thẳng lên, bỏ qua sức cản. Lúc rời tay, bóng có Wđ = 12 J, Wt = 6 J. Ở chỗ cao nhất, Wt bằng bao nhiêu?',
              'A 0.6 kg ball is tossed straight up, with no air resistance. Leaving the hand it has KE = 12 J and PE = 6 J. What is its PE at the highest point?'),
            options: [
              { text: q('18 J', '18 J'), correct: true,
                feedback: q('Ở chỗ cao nhất bóng dừng lại trong chốc lát, nên cả động năng ban đầu đã đổi thành thế năng.', 'At the highest point the ball stops for an instant, so all its first KE has become PE.') },
              { text: q('6 J', '6 J'),
                feedback: q('Con giữ nguyên thế năng lúc rời tay. Nhưng bóng đã lên cao hơn tay con rồi.', 'You kept the PE from the moment it left your hand. But the ball is now higher than your hand.') },
              { text: q('12 J', '12 J'),
                feedback: q('Con mới tính phần động năng đổi sang. Lúc rời tay, bóng đã có sẵn thế năng chưa?', 'You counted only the KE that was changed. Did the ball already have some PE when it left your hand?') },
              { text: q('0 J', '0 J'),
                feedback: q('Ở đó bóng dừng lại nên động năng bằng 0. Câu này hỏi thế năng, tức là phần tuỳ vào độ cao.', 'The ball stops there, so its KE is 0. The question asks for PE, the part that depends on height.') }
            ],
            explain: q('W = 12 + 6 = 18 J và không đổi. Ở chỗ cao nhất Wđ = 0 nên Wt = 18 J.', 'W = 12 + 6 = 18 J and does not change. At the highest point KE = 0, so PE = 18 J.') } },
          { type: 'chain', title: q('Khi có ma sát', 'When there is friction'), items: [
            { svg: picSlideFric,
              alt: q('Bạn 20 kg trượt từ cầu cao 2 m. Ở đỉnh Wt = 400 J. Ở chân cầu không ma sát Wđ = 400 J. Ở chân cầu có ma sát Wđ = 300 J và 100 J thành nhiệt.', 'A 20 kg child slides from a 2 m slide. At the top PE = 400 J. At the bottom with no friction KE = 400 J. At the bottom with friction KE = 300 J and 100 J has become heat.'),
              text: q('Cầu có ma sát thì cơ năng giảm. Phần giảm đi biến thành **nhiệt**, chứ không mất.', 'With friction the mechanical energy goes down. The part that is lost turns into **heat**; it does not vanish.') },
            { svg: picBounce,
              alt: q('Quả bóng thả từ độ cao đánh dấu bằng nét đứt, mỗi lần nảy lên lại thấp hơn lần trước. Ở mỗi chỗ chạm đất có ngọn lửa nhỏ chỉ nhiệt.', 'A ball dropped from a height marked with a dashed line bounces lower each time. Each landing spot has a small flame for heat.'),
              text: q('Mỗi lần chạm đất, một phần cơ năng của bóng thành nhiệt và âm thanh, nên bóng nảy thấp dần.', 'Each time it lands, part of the ball\'s mechanical energy becomes heat and sound, so it bounces lower and lower.') }
          ] },
          { type: 'callout', kind: 'warning', text: q('Khi thử, con đứng trên sàn và chỉ thả bóng mềm. Không trèo lên ghế, không thả đồ từ ban công hay cầu thang xuống.',
            'When you try this, stand on the floor and drop only a soft ball. Do not climb on a chair or drop things from a balcony or stairs.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ. Trên cùng là cơ năng W = Wđ + Wt. Nhánh trái Wđ = ½·m·v² với xe đạp đang chạy, nhánh phải Wt = 10·m·h với quả bóng trên kệ. Bên dưới, không ma sát thì ba thanh W dài bằng nhau, có ma sát thì W giảm và một phần thành nhiệt.',
            'Diagram. At the top, mechanical energy W = KE + PE. Left branch KE = ½·m·v² with a moving bike, right branch PE = 10·m·h with a ball on a shelf. Below, with no friction three W bars are equally long; with friction W goes down and part becomes heat.'),
          caption: q('Cơ năng gồm hai phần. Có ma sát hay không quyết định tổng ấy có giữ nguyên.', 'Mechanical energy has two parts. Friction decides whether the total stays the same.') },
        keyPoints: [
          { svg: picKE, alt: q('Công thức Wđ = ½·m·v² và người đi xe đạp.', 'The formula KE = ½·m·v² and a cyclist.'), text: q('Vật chuyển động có động năng Wđ = ½·m·v².', 'A moving object has kinetic energy KE = ½·m·v².') },
          { svg: picSpeed, alt: q('Tốc độ gấp 2, thanh động năng dài gấp 4.', 'Twice the speed, a kinetic energy bar 4 times as long.'), text: q('Tốc độ gấp đôi thì động năng gấp bốn.', 'Twice the speed gives four times the kinetic energy.') },
          { svg: picPE, alt: q('Công thức Wt = P·h = 10·m·h và quả xoài trên cành.', 'The formula PE = P·h = 10·m·h and a mango on a branch.'), text: q('Vật cao hơn mốc một đoạn h có thế năng Wt = 10·m·h.', 'An object h above the zero level has PE = 10·m·h.') },
          { svg: picBall3, alt: q('Bóng rơi, Wt giảm, Wđ tăng, tổng luôn 25 J.', 'Falling ball: PE drops, KE grows, the total stays 25 J.'), text: q('Không ma sát, không sức cản thì W = Wđ + Wt không đổi.', 'With no friction or air resistance, W = KE + PE stays the same.') },
          { svg: picSlideFric, alt: q('Có ma sát, 400 J chia thành 300 J động năng và 100 J nhiệt.', 'With friction, 400 J splits into 300 J of kinetic energy and 100 J of heat.'), text: q('Có ma sát, một phần cơ năng biến thành nhiệt.', 'With friction, part of the mechanical energy becomes heat.') }
        ],
        links: [
          { lesson: 'p7-speed', note: q('Ở bài Tốc độ lớp 7, con đã tính v = s/t và đổi km/h ra m/s. Công thức Wđ = ½·m·v² chỉ ra jun khi v tính bằng m/s.',
            'In the grade 7 Speed lesson you worked out v = s/t and changed km/h into m/s. KE = ½·m·v² gives joules only when v is in m/s.') },
          { lesson: 'p7-friction', note: q('Ở bài Lực ma sát, xoa hai tay vào nhau thì tay nóng lên. Trên cầu trượt cũng vậy, ma sát biến một phần cơ năng thành nhiệt.',
            'In the Friction lesson, rubbing your hands together made them warm. The slide is the same: friction turns part of the mechanical energy into heat.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: q('Chọn mốc thế năng ở mặt đất, coi vật nằm sát đất có h = 0. Mỗi vật sau có loại năng lượng nào?', 'Take the ground as the zero level, and h = 0 for anything resting on it. Which kind of energy does each object have?'),
            buckets: [
              { id: 'kinetic', label: q('Chỉ có động năng', 'Only kinetic energy') },
              { id: 'potential', label: q('Chỉ có thế năng', 'Only potential energy') },
              { id: 'both', label: q('Có cả hai', 'Both') },
              { id: 'none', label: q('Không có cả hai', 'Neither') }
            ],
            items: [
              { text: q('Xe đạp chạy trên đường bằng sát mặt đất', 'A bike riding along a flat road at ground level'), bucket: 'kinetic', feedback: q('Con hỏi hai điều. Xe có đang chạy không? Xe có cao hơn mốc không?', 'Ask two things. Is the bike moving? Is it above the zero level?') },
              { text: q('Quả bóng lăn trên sân', 'A ball rolling across the yard'), bucket: 'kinetic', feedback: q('Lăn cũng là chuyển động. Còn mặt sân thì cao hơn mốc bao nhiêu?', 'Rolling is moving too. And how far above the zero level is the yard?') },
              { text: q('Quả dừa treo im trên cây', 'A coconut hanging still on its tree'), bucket: 'potential', feedback: q('Quả dừa có tốc độ bao nhiêu? Nó cao hơn mặt đất không?', 'What is the coconut\'s speed? Is it above the ground?') },
              { text: q('Nước lặng trong bể trên mái nhà', 'Still water in a tank on the roof'), bucket: 'potential', feedback: q('Nước lặng thì v bằng bao nhiêu? Mái nhà có cao hơn mốc không?', 'What is v for still water? Is the roof above the zero level?') },
              { text: q('Máy bay đang bay', 'A plane in flight'), bucket: 'both', feedback: q('Con xem cả v lẫn h của máy bay. Đại lượng nào khác 0?', 'Look at both v and h for the plane. Which of them is not 0?') },
              { text: q('Con chim đang bay lên cao', 'A bird flying upwards'), bucket: 'both', feedback: q('Con xem cả v lẫn h của con chim. Đại lượng nào khác 0?', 'Look at both v and h for the bird. Which of them is not 0?') },
              { text: q('Xe máy đỗ trên sân', 'A motorbike parked in the yard'), bucket: 'none', feedback: q('Vật nặng chưa chắc đã có cơ năng. Xe đỗ thì v và h bằng bao nhiêu?', 'Being heavy is not enough. What are v and h for a parked bike?') }
            ],
            explain: q('Vật chuyển động thì có động năng. Vật cao hơn mốc thì có thế năng. Hai điều này xét riêng từng cái.', 'A moving object has kinetic energy. An object above the zero level has potential energy. Check the two separately.') },

          { id: 'p-slower', type: 'mcq', kind: 'what-if',
            figure: { svg: figShelf, alt: q('Cuốn sách rơi từ kệ cao 1,5 m xuống mặt bàn cao 0,7 m, đo từ sàn.', 'A book falls from a shelf 1.5 m high to a table top 0.7 m high, measured from the floor.') },
            prompt: q('Sách rơi từ kệ cao 1,5 m xuống mặt bàn cao 0,7 m. Con chọn mốc ở sàn và tính được phần thế năng đã giảm. Nếu chọn mốc ở mặt bàn thì phần giảm đó thế nào?',
              'A book falls from a shelf 1.5 m high to a table top 0.7 m high. With the floor as the zero level you work out how much PE it lost. What if the zero level is the table top?'),
            options: [
              { text: q('Phần giảm vẫn như trước', 'The loss is the same as before'), correct: true,
                feedback: q('Đổi mốc thì cả hai độ cao cùng bớt 0,7 m, nên khoảng cách giữa kệ và bàn không đổi.', 'Moving the zero level takes 0.7 m off both heights, so the distance from shelf to table does not change.') },
              { text: q('Phần giảm nhỏ hơn trước', 'The loss is smaller than before'),
                feedback: q('Ở kệ, thế năng đúng là nhỏ đi. Nhưng con tính lại cả thế năng ở mặt bàn rồi hãy trừ.', 'The PE on the shelf is indeed smaller. But work out the PE on the table again too, then subtract.') },
              { text: q('Phần giảm lớn hơn trước', 'The loss is larger than before'),
                feedback: q('Con thử với sách 1 kg. Tính Wt ở kệ và ở bàn theo từng mốc rồi lấy hiệu.', 'Try a 1 kg book. Work out PE on the shelf and on the table for each zero level, then subtract.') }
            ],
            explain: q('Sách rơi xuống 0,8 m dù mốc ở đâu. Mốc làm đổi từng giá trị Wt, nhưng không đổi hiệu của chúng.', 'The book drops 0.8 m wherever the zero level is. The zero level changes each value of PE, but not their difference.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            figure: { svg: figSlope, alt: q('Dốc cỏ dài 12 m, đỉnh dốc cao hơn chân dốc 3 m. Bình ngồi ở đỉnh dốc.', 'A grass slope 12 m long; its top is 3 m above its foot. Binh sits at the top.') },
            prompt: q('Bình nặng 40 kg ngồi ở đỉnh dốc cỏ dài 12 m, cao 3 m. Chọn mốc ở chân dốc, Bình tính Wt = 10 · 40 · 12 = 4800 J. Bình sai ở đâu?',
              'Binh, 40 kg, sits at the top of a grass slope 12 m long and 3 m high. With the foot of the slope as the zero level, he works out PE = 10 × 40 × 12 = 4800 J. Where is he wrong?'),
            options: [
              { text: q('Lấy nhầm chiều dài dốc làm h', 'He used the slope length as h'), correct: true,
                feedback: q('h đo thẳng đứng từ mốc lên, nên phải là 3 m.', 'h is measured straight up from the zero level, so it must be 3 m.') },
              { text: q('Thiếu số ½ ở đầu công thức', 'He left out the ½ at the start'),
                feedback: q('Số ½ nằm trong công thức động năng. Bình đang ngồi yên và tính thế năng.', 'The ½ belongs to kinetic energy. Binh is sitting still and working out potential energy.') },
              { text: q('Thừa số 10, chỉ cần m nhân h', 'The 10 is extra: m times h is enough'),
                feedback: q('Thế năng bằng trọng lượng nhân độ cao. Số 10 đổi khối lượng 40 kg ra trọng lượng.', 'PE is weight times height. The 10 changes the mass of 40 kg into a weight.') }
            ],
            explain: q('Wt = 10 · 40 · 3 = 1200 J. Đi dốc thoải hay dốc đứng, lên cao như nhau thì thế năng như nhau.', 'PE = 10 × 40 × 3 = 1200 J. Gentle slope or steep slope, the same height gives the same PE.') },

          { id: 'p-swing-up', type: 'mcq', kind: 'predict',
            figure: { svg: figPeg, alt: q('Con lắc được kéo lệch sang trái. Ngay dưới điểm treo, ở giữa chiều dài dây, có một cái đinh, cao hơn chỗ thả quả nặng.', 'A pendulum pulled to the left. Straight below the pivot, half way down the string, is a peg. The peg is higher than the release point.') },
            prompt: q('Thả nhẹ quả nặng, bỏ qua ma sát và sức cản. Khi đi qua chỗ thấp nhất, dây vướng vào đinh nên chỉ nửa dưới quay tiếp. Quả nặng lên cao tới đâu?', 'The bob is let go gently, with no friction or air resistance. At the lowest point the string catches on the peg, so only the lower half swings on. How high does the bob rise?'),
            options: [
              { text: q('Lên bằng độ cao chỗ thả', 'Level with the release point'), correct: true,
                feedback: q('Cái đinh không lấy bớt cơ năng. Quả nặng lên tới khi động năng đổi hết thành thế năng.', 'The peg takes no mechanical energy away. The bob rises until all its KE has become PE.') },
              { text: q('Thấp hơn vì dây ngắn lại', 'Lower: the string is shorter'),
                feedback: q('Dây ngắn thì đường đi cong gắt hơn. Nhưng Wt = 10·m·h có phụ thuộc chiều dài dây không?', 'A shorter string makes a tighter curve. But does PE = 10·m·h depend on the string?') },
              { text: q('Cao hơn vì quả nặng có đà', 'Higher: the bob has momentum'),
                feedback: q('Cao hơn nghĩa là có nhiều thế năng hơn lúc đầu. Phần thêm đó lấy từ đâu ra?', 'Higher means more PE than at the start. Where would the extra come from?') }
            ],
            explain: q('Lúc thả và lúc lên cao nhất, quả nặng đều đứng yên. Cơ năng không đổi nên hai độ cao bằng nhau.', 'At release and at its highest point the bob is at rest. The mechanical energy is the same, so the two heights are equal.') },

          { id: 'p-order', type: 'order', kind: 'explain',
            figure: { svg: figTrack, alt: q('Đường ray uốn lượn. Xe ở đầu ray cao 6 m, rồi lần lượt qua A cao 1 m, B cao 4 m, C ở sát đất, D cao 2,5 m.', 'A wavy track. The car starts 6 m up, then passes A at 1 m, B at 4 m, C at ground level and D at 2.5 m.') },
            prompt: q('Xe được thả nhẹ từ đầu ray cao 6 m, bỏ qua ma sát. Xếp bốn điểm theo động năng của xe lúc đi qua, từ nhỏ đến lớn.', 'The car is let go gently 6 m up, with no friction. Put the four points in order of the car\'s kinetic energy there, from smallest to biggest.'),
            items: [
              { text: q('Điểm B', 'Point B') },
              { text: q('Điểm D', 'Point D') },
              { text: q('Điểm A', 'Point A') },
              { text: q('Điểm C', 'Point C') }
            ],
            wrongFeedback: q('Đi qua trước hay sau không quan trọng. Con so xem từ đầu ray tới mỗi điểm, xe đã xuống thấp bao nhiêu.', 'It does not matter which point comes first. Compare how far below the start each point is.'),
            explain: q('Cơ năng ở mọi điểm như nhau. Điểm càng thấp thì thế năng càng ít, động năng càng nhiều.', 'The mechanical energy is the same at every point. The lower the point, the less PE and the more KE.') },

          { id: 'p-coconut', type: 'numeric', kind: 'compute',
            prompt: q('Một quả dừa 2 kg rụng từ độ cao 8 m, bỏ qua sức cản không khí. Ngay trước khi chạm đất, động năng của quả dừa là bao nhiêu jun?',
              'A 2 kg coconut falls from 8 m up, with no air resistance. Just before it hits the ground, how many joules of kinetic energy does it have?'),
            answer: 160, tolerance: 0.5, unit: q('J', 'J'),
            commonErrors: [
              { value: 16, feedback: q('Con lấy 2 · 8. Đó là khối lượng nhân độ cao, còn thế năng cần trọng lượng.', 'You did 2 × 8. That is mass times height, but PE needs the weight.') },
              { value: 80, feedback: q('Con lấy 10 · 8. Còn khối lượng của quả dừa thì sao?', 'You did 10 × 8. What about the mass of the coconut?') },
              { value: 64, feedback: q('Con đặt 8 vào chỗ của v trong ½·m·v². Nhưng 8 là độ cao tính bằng mét, không phải tốc độ.', 'You put 8 in place of v in ½·m·v². But 8 is a height in metres, not a speed.') },
              { value: 0, feedback: q('Ngay trước khi chạm đất, quả dừa vẫn đang lao xuống rất nhanh. Bằng 0 là thế năng.', 'Just before landing the coconut is still moving very fast. It is the PE that is 0.') }
            ],
            wrongFeedback: q('Đề không cho tốc độ. Con nghĩ xem động năng lúc sắp chạm đất lấy từ đâu ra.', 'You are not given the speed. Where does the kinetic energy just before landing come from?'),
            explain: q('Ở trên cây, Wt = 10 · 2 · 8 = 160 J. Sắp chạm đất, tất cả đã thành động năng. Vì vậy đừng đứng chơi dưới gốc dừa.', 'On the tree, PE = 10 × 2 × 8 = 160 J. Just before landing it is all KE. So never play under a coconut tree.') },

          { id: 'p-heat', type: 'mcq', kind: 'connect',
            figure: { svg: figBrake, alt: q('Người đi xe đạp xuống dốc ở hai chỗ, mũi tên tốc độ dài bằng nhau, đều 5 m/s.', 'A cyclist going downhill, shown at two places with equal speed arrows, both 5 m/s.') },
            prompt: q('Ở bài Lực ma sát, con xoa tay thì tay nóng lên. An đạp xe xuống dốc, bóp phanh để giữ tốc độ đều 5 m/s. Thế năng của An và xe giảm dần. Phần giảm đi đó đâu rồi?',
              'In the Friction lesson, rubbing your hands warmed them. An rides downhill, braking to keep a steady 5 m/s. The PE of An and the bike keeps falling. Where does the lost part go?'),
            options: [
              { text: q('Làm nóng má phanh và vành xe', 'It heats the brake pads and rims'), correct: true,
                feedback: q('Má phanh cọ vào vành xe như hai tay xoa vào nhau. Xuống dốc dài xong, đừng chạm tay vào vành hay đĩa phanh.', 'The pads rub the rims just as your hands rub each other. After a long descent, do not touch the rims or brake discs.') },
              { text: q('Đổi hết thành động năng của xe', 'It all becomes kinetic energy'),
                feedback: q('Nếu vậy xe phải chạy nhanh dần. Con đọc lại xem tốc độ của An thế nào.', 'Then the bike would get faster and faster. Read again what An\'s speed does.') },
              { text: q('Mất hẳn vì xe đã xuống thấp', 'It is gone, as the bike is lower'),
                feedback: q('Năng lượng không tự mất đi, chỉ đổi từ dạng này sang dạng khác. Con xem lúc này có gì đang cọ xát.', 'Energy never just vanishes; it changes form. Look for what is rubbing here.') }
            ],
            explain: q('Tốc độ đều thì động năng không đổi. Ma sát ở phanh biến gần hết phần thế năng giảm đi thành nhiệt.', 'At a steady speed the KE does not change. Friction in the brakes turns nearly all the lost PE into heat.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Con dùng động năng và thế năng để chọn cách làm an toàn hoặc hợp lí hơn trong các tình huống sau.',
          'Use kinetic and potential energy to pick the safer or better choice in these situations.'),
        questions: [
          { id: 'a-brake', type: 'mcq', kind: 'real-world',
            prompt: q('Chạy 30 km/h, một xe máy phanh 9 m thì dừng. Mỗi mét phanh lấy đi một lượng động năng như nhau. Khi chạy 60 km/h, người lái phải bóp phanh cách vật cản ít nhất bao xa?', 'At 30 km/h a motorbike brakes to a stop in 9 m. Every metre of braking takes away the same amount of kinetic energy. At 60 km/h, how far before an obstacle must the rider start braking?'),
            options: [
              { text: q('Khoảng 36 m', 'About 36 m'), correct: true,
                feedback: q('Động năng gấp 2 · 2 lần thì cần số mét phanh cũng gấp từng ấy lần.', 'With 2 × 2 times the kinetic energy, it takes that many times the metres.') },
              { text: q('Khoảng 18 m', 'About 18 m'),
                feedback: q('Con nhân quãng phanh theo tốc độ. Nhưng thứ phanh phải lấy đi là động năng.', 'You scaled the distance with the speed. But what the brakes must take away is kinetic energy.') },
              { text: q('Khoảng 9 m', 'About 9 m'),
                feedback: q('Cùng một chiếc phanh, nhưng xe chạy nhanh hơn có nhiều động năng hơn để lấy đi.', 'The brakes are the same, but the faster bike has more kinetic energy to take away.') }
            ],
            explain: q('Đó mới là quãng phanh trên đường khô. Xe còn chạy thêm một đoạn trước khi người lái kịp bóp phanh, nên phải giữ khoảng cách xa hơn.', 'That is braking on a dry road only. The bike also travels some way before the rider reacts, so keep an even bigger gap.') },

          { id: 'a-dam', type: 'mcq', kind: 'real-world',
            prompt: q('Hồ A trữ 2 triệu tấn nước, cao hơn tua bin 100 m. Hồ B trữ 3 triệu tấn, cao hơn tua bin 60 m. Chọn mốc ở tua bin. Muốn trữ được nhiều thế năng hơn thì chọn hồ nào?',
              'Lake A holds 2 million tonnes of water, 100 m above the turbines. Lake B holds 3 million tonnes, 60 m above them. Take the turbines as the zero level. Which lake stores more potential energy?'),
            options: [
              { text: q('Chọn hồ A', 'Choose lake A'), correct: true,
                feedback: q('Con so tích m · h. 2 · 100 = 200 lớn hơn 3 · 60 = 180.', 'Compare m × h: 2 × 100 = 200 is more than 3 × 60 = 180.') },
              { text: q('Chọn hồ B', 'Choose lake B'),
                feedback: q('Hồ B đúng là nhiều nước hơn. Nhưng thế năng còn phụ thuộc một đại lượng nữa.', 'Lake B does hold more water. But PE depends on one more quantity.') },
              { text: q('Hai hồ như nhau', 'Both are equal'),
                feedback: q('Hồ này nhiều nước hơn, hồ kia cao hơn, nhưng chưa chắc bù vừa đủ. Con tính m · h của từng hồ.', 'One has more water, the other is higher, but they need not balance. Work out m × h for each.') }
            ],
            explain: q('Nước chảy xuống, thế năng thành động năng làm quay tua bin. Độ cao quan trọng không kém lượng nước.', 'As water flows down, PE becomes KE that turns the turbines. Height matters as much as the amount of water.') },

          { id: 'a-slide', type: 'numeric', kind: 'compute',
            prompt: q('Bạn Lan nặng 30 kg trượt từ đỉnh cầu trượt cao 2 m, bắt đầu từ trạng thái đứng yên. Cầu có ma sát, nên ở chân cầu Lan chỉ có động năng 450 J. Bao nhiêu jun đã biến thành nhiệt?',
              'Lan, 30 kg, slides from rest at the top of a 2 m slide. There is friction, so at the bottom she has only 450 J of kinetic energy. How many joules became heat?'),
            answer: 150, tolerance: 0.5, unit: q('J', 'J'),
            commonErrors: [
              { value: 600, feedback: q('Đó là cơ năng ở đỉnh. Không phải tất cả đều thành nhiệt, vì Lan vẫn đang chuyển động.', 'That is the mechanical energy at the top. Not all of it became heat: Lan is still moving.') },
              { value: 390, feedback: q('Con lấy 30 · 2 = 60 làm thế năng. Khối lượng phải đổi ra trọng lượng trước.', 'You took 30 × 2 = 60 as the PE. The mass must first be changed into a weight.') },
              { value: 1050, feedback: q('Con cộng cơ năng ở đỉnh với động năng ở chân cầu. Nhưng phần sau lấy từ phần trước ra.', 'You added the energy at the top and the KE at the bottom. But the second comes out of the first.') },
              { value: 0, feedback: q('Nếu không có nhiệt thì động năng ở chân cầu phải bằng thế năng ở đỉnh. Con tính thử xem.', 'With no heat, KE at the bottom would equal PE at the top. Check whether it does.') }
            ],
            wrongFeedback: q('Con tính cơ năng ở đỉnh trước, rồi so với cơ năng còn lại ở chân cầu.', 'First work out the mechanical energy at the top, then compare it with what is left at the bottom.'),
            explain: q('Ở đỉnh W = 10 · 30 · 2 = 600 J. Ở chân cầu W = 450 J. Nhiệt = 600 − 450 = 150 J.', 'At the top W = 10 × 30 × 2 = 600 J. At the bottom W = 450 J. Heat = 600 − 450 = 150 J.') },

          { id: 'a-kmh', type: 'mcq', kind: 'connect',
            prompt: q('Ở bài Tốc độ, con đã đổi km/h ra m/s. Ô tô 1000 kg chạy 36 km/h có động năng bao nhiêu?', 'In the Speed lesson you changed km/h into m/s. What is the kinetic energy of a 1000 kg car at 36 km/h?'),
            options: [
              { text: q('648 000 J', '648,000 J'),
                feedback: q('Con đặt thẳng 36 vào chỗ của v. Công thức cần v tính bằng m/s.', 'You put 36 straight in for v. The formula needs v in m/s.') },
              { text: q('50 000 J', '50,000 J'), correct: true,
                feedback: q('36 km/h = 10 m/s, nên Wđ = ½ · 1000 · 10².', '36 km/h = 10 m/s, so KE = ½ × 1000 × 10².') },
              { text: q('18 000 J', '18,000 J'),
                feedback: q('Con lấy ½ · 1000 · 36. Tốc độ chưa đổi đơn vị và cũng chưa bình phương.', 'You did ½ × 1000 × 36. The speed is not in m/s and is not squared.') }
            ],
            explain: q('36 km = 36 000 m, 1 giờ = 3600 s, nên 36 km/h = 10 m/s. Đổi xong mới tính Wđ.', '36 km = 36,000 m and 1 hour = 3600 s, so 36 km/h = 10 m/s. Change the unit first, then work out KE.') },

          { id: 'a-swing', type: 'mcq', kind: 'real-world',
            prompt: q('Con đứng xa bên cạnh xích đu, chụp ảnh bạn đang đung đưa. Vật chuyển động càng chậm thì ảnh càng nét. Con nên bấm máy lúc nào?', 'You stand well to the side of a swing, taking a photo of a friend swinging. The slower something moves, the sharper the photo. When should you press the button?'),
            options: [
              { text: q('Lúc ghế lên tới chỗ cao nhất', 'When the seat is at its highest'), correct: true,
                feedback: q('Ở đó động năng đã đổi hết thành thế năng, ghế dừng lại trong chốc lát.', 'There all the KE has become PE, and the seat stops for an instant.') },
              { text: q('Lúc ghế đi qua chỗ thấp nhất', 'When the seat is at its lowest'),
                feedback: q('Nhìn thì tưởng ghế ổn định, nhưng ở đó thế năng nhỏ nhất. Vậy động năng thế nào?', 'The seat may look steady there, but its PE is at its smallest. So what about its KE?') },
              { text: q('Lúc nào cũng được, ghế đi đều', 'Any time: the seat moves evenly'),
                feedback: q('Độ cao của ghế thay đổi, nên thế năng thay đổi. Động năng có thể giữ nguyên không?', 'The seat changes height, so its PE changes. Can its KE stay the same?') }
            ],
            explain: q('Phía trước và phía sau xích đu là vùng nguy hiểm. Muốn xem hay chụp ảnh, con luôn đứng hẳn sang bên cạnh.', 'The areas in front of and behind a swing are dangerous. To watch or take photos, always stand well to the side.') }
        ],
        mission: q('Con đứng trên sàn, thả một quả bóng mềm từ ngang vai xuống sàn cứng. Nhờ người nhà dán băng dính lên tường, đánh dấu chỗ thả và chỗ bóng nảy lên cao nhất. Đo hai độ cao rồi lấy độ cao nảy chia cho độ cao thả. Con số đó cho biết bóng giữ lại được mấy phần cơ năng. Phần còn lại đi đâu?',
          'Stand on the floor and drop a soft ball from shoulder height onto a hard floor. Ask someone at home to mark on the wall, with tape, where you let go and the top of the first bounce. Measure both heights and divide the bounce height by the drop height. That tells you what part of its mechanical energy the ball kept. Where did the rest go?')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'kinetic', front: q('Động năng là gì? Tính bằng công thức nào?', 'What is kinetic energy? What is its formula?'),
            back: q('Động năng là năng lượng vật có do chuyển động. Wđ = ½·m·v², m đo bằng kg, v bằng m/s, Wđ bằng J.', 'Kinetic energy is the energy an object has because it moves. KE = ½·m·v², with m in kg, v in m/s, KE in J.') },
          { id: 'potential', front: q('Thế năng trọng trường là gì? Tính bằng công thức nào?', 'What is gravitational potential energy? What is its formula?'),
            back: q('Đó là năng lượng vật có do ở độ cao so với mốc. Wt = P·h = 10·m·h.', 'It is the energy an object has because it is above the zero level. PE = P·h = 10·m·h.') },
          { id: 'mechanical', front: q('Cơ năng là gì? Khi nào cơ năng được bảo toàn?', 'What is mechanical energy? When is it conserved?'),
            back: q('Cơ năng W = Wđ + Wt. Khi bỏ qua ma sát và sức cản, cơ năng không đổi.', 'Mechanical energy W = KE + PE. With no friction or air resistance, it stays the same.'),
            figure: { svg: picBall3, alt: q('Bóng rơi: thế năng thành động năng, tổng luôn 25 J.', 'Falling ball: PE becomes KE, the total stays 25 J.') } },
          { id: 'double-speed', front: q('Tốc độ gấp đôi thì động năng gấp mấy lần? Vì sao?', 'Twice the speed gives how many times the kinetic energy? Why?'),
            back: q('Gấp bốn lần, vì trong công thức có v², tức 2² = 4.', 'Four times, because the speed is squared: 2² = 4.') },
          { id: 'lowest', front: q('Ở điểm thấp nhất của con lắc, cơ năng có bằng 0 không?', 'At the lowest point of a pendulum, is the mechanical energy 0?'),
            back: q('Không. Ở đó thế năng bằng 0 nhưng động năng lớn nhất, nên cơ năng vẫn như lúc ở biên.', 'No. The PE is 0 there, but the KE is at its biggest, so W is the same as at the ends.') },
          { id: 'zero-level', front: q('Vì sao cùng một quyển sách lại có thể có thế năng 8 J hoặc 0 J?', 'Why can the same book have 8 J or 0 J of potential energy?'),
            back: q('Vì thế năng phụ thuộc mốc. Tính từ sàn thì h = 0,8 m, tính từ mặt bàn thì h = 0.', 'Because PE depends on the zero level. From the floor h = 0.8 m; from the table top h = 0.') },
          { id: 'friction-heat', front: q('Có ma sát thì cơ năng đi đâu? Cho ví dụ.', 'Where does mechanical energy go when there is friction? Give an example.'),
            back: q('Một phần cơ năng thành nhiệt. Ví dụ quả bóng nảy thấp dần, xích đu không đẩy thì dừng dần.', 'Part of it becomes heat. For example, a ball bounces lower each time and an unpushed swing slowly stops.') },
          { id: 'speed-units', front: q('Tính động năng của xe chạy 36 km/h thì dùng v bằng bao nhiêu?', 'To work out the KE of a car at 36 km/h, what value of v do you use?'),
            back: q('Đổi ra m/s như ở bài Tốc độ: 36 km/h = 10 m/s, nên dùng v = 10.', 'Change it into m/s as in the Speed lesson: 36 km/h = 10 m/s, so use v = 10.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("p9-mechanical-energy", [
 {
  "q": "p-coconut",
  "img": "tropical-coconut-palm",
  "h": 225,
  "alt": {
   "vi": "Một cây dừa cao ở Việt Nam với chùm quả dừa xanh tròn lớn treo trên cao dưới tán lá hướng lên bầu trời xanh.",
   "en": "A tall green coconut palm tree in Vietnam with large round green coconuts hanging high beneath wide fronds against a clear blue sky."
  }
 },
 {
  "q": "a-dam",
  "img": "hydroelectric-dam",
  "h": 225,
  "alt": {
   "vi": "Một con đập thuỷ điện bằng bê tông cao lớn giữ hồ nước xanh thẳm trên núi cao và dòng nước trắng xoá chảy xuống dòng sông bên dưới.",
   "en": "A tall concrete hydroelectric dam holding back a deep blue mountain reservoir with white water flowing down the spillway into a river below."
  }
 },
 {
  "q": "a-slide",
  "img": "playground-slide-top",
  "h": 225,
  "alt": {
   "vi": "Một nữ sinh THCS Việt Nam mỉm cười ngồi ngay tại đỉnh một chiếc cầu trượt kim loại nhẵn trong công viên xanh đầy nắng.",
   "en": "A smiling Vietnamese middle school girl sitting at the top of a smooth metal playground slide in a sunny green park."
  }
 },
 {
  "q": "a-swing",
  "img": "student-on-park-swing",
  "h": 225,
  "alt": {
   "vi": "Một học sinh THCS Việt Nam ngồi thoải mái trên chiếc xích đu gỗ treo bằng dây xích kim loại trong công viên nhiều cây xanh.",
   "en": "A Vietnamese middle school student sitting peacefully on a wooden swing hanging by metal chains in a sunny green park."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
