/* [Opus] p9-mechanical-energy - Động năng, thế năng và cơ năng / Kinetic, potential and mechanical energy (KHTN 9, Chương I).
 * Content only; graph data lives in lessons/manifest.js. All text and figures are original.
 * Formulas (g = 10 N/kg, weight P = 10.m, zero level of potential energy = the ground unless stated):
 *   Wd = 1/2.m.v^2      Wt = P.h = 10.m.h      W = Wd + Wt   (English copy: KE, PE, W)
 * Numbers used in the pictures (every one is computed, see tests):
 *   cars:      1000 kg at 10 m/s -> 50 000 J; 2000 kg at 10 m/s -> 100 000 J; 1000 kg at 20 m/s -> 200 000 J   (bars 0,001 per J)
 *   ball:      0,5 kg dropped from 5 m: h 5 -> Wt 25, Wd 0; h 1,8 -> Wt 9, Wd 16 (v 8 m/s); h 0 -> Wt 0, Wd 25 (v 10 m/s)  (bars 6 per J)
 *   book:      1 kg on a 0,8 m table: Wt = 8 J (zero at the floor), 0 J (zero at the table top)
 *   pendulum:  1 kg, string 1 m, pulled 36,87 deg aside so it rises 0,2 m: Wt 2 J at each end, Wd 2 J (v 2 m/s) at the bottom (bars 40 per J)
 *   slide:     20 kg from 2 m: W = 400 J; no friction Wd = 400 J at the bottom; with friction Wd = 300 J + heat 100 J (bars 0,5 per J)
 *   hook:      20 kg and 40 kg from 2 m: v = sqrt(40) = 6,32 m/s for both; Wd 400 J and 800 J
 * Every energy bar is <rect class="ebar ebar-<kind>" data-j="<joules>" data-scale="<units per J>">, width = joules x scale.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', MUTED = '#64748b', EDGE = '#334155', NAVY = '#1e3a8a', PURPLE = '#7c3aed', GREEN = '#15803d';
  var C_WT = '#2563eb', C_WD = '#ea580c', C_HEAT = '#dc2626', C_HEAT_SOFT = '#fecaca';
  var SLIDE = '#f59e0b', SLIDE_EDGE = '#b45309', METAL = '#64748b', GROUND = '#d6d3d1', SOIL = '#a16207', WOOD = '#b7791f', SKIN = '#fcd9bd';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function r2(x) { return Math.round(x * 100) / 100; }
  function ke(m, v) { return 0.5 * m * v * v; }          // = widget model.kinetic
  function pe(m, h) { return r2(10 * m * h); }           // = widget model.potential

  /* ---------- picture kit ---------- */
  function pic(inner, h) { return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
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
  function txt(x, y, s, size, fill, anchor) {   // one-line label that reads the same in both languages (numbers, units)
    return '<text x="' + r2(x) + '" y="' + r2(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + size + '" font-weight="800" fill="' + fill + '">' + s + '</text>';
  }
  /* straight arrow with a filled head ending at (x2, y2) */
  function arr(x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 14, hw = 8, bx = x2 - L * Math.cos(a), by = y2 - L * Math.sin(a), px = -Math.sin(a) * hw, py = Math.cos(a) * hw;
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) + '" stroke="' + color + '" stroke-width="' + (w || 5) + '" stroke-linecap="round"/>' +
      '<path d="M' + x2 + ',' + y2 + ' L' + (bx + px).toFixed(1) + ',' + (by + py).toFixed(1) + ' L' + (bx - px).toFixed(1) + ',' + (by - py).toFixed(1) + ' Z" fill="' + color + '"/>';
  }
  /* an energy bar: J joules at `scale` drawing units per joule */
  var FILL = { wt: C_WT, wd: C_WD, heat: C_HEAT_SOFT };
  function ebar(kind, x, y, J, scale, h, label) {
    var w = r2(J * scale);
    return '<rect class="ebar ebar-' + kind + '" data-j="' + J + '" data-scale="' + scale + '" x="' + r2(x) + '" y="' + r2(y) + '" width="' + w + '" height="' + h + '" fill="' + FILL[kind] + '"' +
      (kind === 'heat' ? ' stroke="' + C_HEAT + '" stroke-width="2"' : '') + '/>' +
      (label ? txt(x + w / 2, y + h / 2 + 6, label, 18, kind === 'heat' ? C_HEAT : '#fff') : '');
  }
  function flame(cx, cy, k) {
    return '<g transform="translate(' + r2(cx) + ',' + r2(cy) + ') scale(' + k + ')"><path d="M0,-11 C6,-4 8,1 6,6 C4,10 -4,10 -6,6 C-8,1 -5,-3 -2,-6 C-2,-3 0,-2 1,-3 C2,-6 1,-9 0,-11 Z" fill="#f97316"/>' +
      '<path d="M0,-2 C3,1 3,5 0,7 C-3,5 -3,1 0,-2 Z" fill="#fde047"/></g>';
  }
  /* a car (len = body length) standing on the line y = gy; label written on the body */
  function car(x, gy, len, color, label) {
    var s = rect(x + len * 0.25, gy - 56, len * 0.46, 20, '#bfdbfe', color, 8) + rect(x, gy - 42, len, 30, color, null, 8) +
      circle(x + len * 0.18, gy - 8, 8, '#1e293b') + circle(x + len * 0.82, gy - 8, 8, '#1e293b') + circle(x + len * 0.18, gy - 8, 3, '#e2e8f0') + circle(x + len * 0.82, gy - 8, 3, '#e2e8f0');
    return s + (label ? txt(x + len / 2, gy - 21, label, 18, '#fff') : '');
  }
  function truck(x, gy, len, color, label) {
    var s = rect(x + len - 34, gy - 52, 34, 44, color, null, 6) + rect(x + len - 28, gy - 46, 20, 14, '#bfdbfe', null, 3) + rect(x, gy - 56, len - 38, 48, '#94a3b8', EDGE, 4) +
      circle(x + 18, gy - 9, 9, '#1e293b') + circle(x + len - 50, gy - 9, 9, '#1e293b') + circle(x + len - 17, gy - 9, 9, '#1e293b');
    return s + (label ? txt(x + (len - 38) / 2, gy - 27, label, 18, INK) : '');
  }
  /* a child sitting on a platform; (x, y) = the seat point; s = size factor */
  function kid(x, y, s) {
    return rect(x - 2 * s, y - 6 * s, 22 * s, 7 * s, NAVY, null, 3) + rect(x - 9 * s, y - 26 * s, 13 * s, 22 * s, PURPLE, null, 5) +
      circle(x - 2.5 * s, y - 33 * s, r2(7.5 * s), SKIN, '#c2410c');
  }
  /* a playground slide: ladder at x0, top at height hp (px), run = 1,25 x hp, ground line gy */
  function slide(x0, gy, hp) {
    var top = gy - hp, xs = x0 + 26, xe = xs + hp * 1.25, s = '';
    s += line(x0, gy, x0, top - 12, METAL, 4) + line(x0 + 18, gy, x0 + 18, top - 12, METAL, 4);
    for (var y = gy - 14; y > top + 4; y -= 14) s += line(x0, y, x0 + 18, y, METAL, 3);
    s += rect(x0 - 4, top - 4, 32, 8, SLIDE_EDGE, null, 3);
    s += line(xe - hp * 0.55, gy, xe - hp * 0.55, gy - hp * 0.45, METAL, 4);
    s += '<path d="M' + xs + ',' + top + ' L' + r2(xe) + ',' + gy + ' L' + r2(xe + 18) + ',' + gy + '" fill="none" stroke="' + SLIDE + '" stroke-width="8" stroke-linejoin="round"/>';
    return s;
  }

  /* ---------- figures ---------- */

  /* Hook: two identical 2 m slides (50 px per m), a 20 kg and a 40 kg child at the top */
  var figHook = pic(
    T(200, 28, 'Hai cầu trượt giống nhau, cùng cao 2 m', 'Two identical slides, both 2 m tall', { size: 18, weight: 800, fill: INK }) +
    rect(0, 232, 400, 16, GROUND, null, 0) +
    slide(22, 232, 100) + slide(207, 232, 100) +
    kid(56, 132, 0.85) + kid(241, 132, 1.15) +
    txt(54, 84, '20 kg', 18, PURPLE) + txt(240, 76, '40 kg', 18, PURPLE) +
    txt(168, 190, 'v = ?', 18, C_HEAT) + txt(353, 190, 'v = ?', 18, C_HEAT), 256);

  /* Kinetic chain 1: a rolling ball pushes a block of wood along the floor */
  var picPush = pic(
    T(200, 28, 'Quả bóng đang lăn tới khúc gỗ', 'A rolling ball hits a block of wood', { size: 18, weight: 800, fill: INK }) +
    rect(0, 170, 400, 14, GROUND, null, 0) +
    line(40, 136, 82, 136, MUTED, 3, '6 5') + line(30, 148, 82, 148, MUTED, 3, '6 5') + line(40, 160, 82, 160, MUTED, 3, '6 5') +
    circle(124, 147, 23, '#f472b6', '#be185d') + arr(110, 104, 166, 104, GREEN, 5) + txt(138, 92, 'v', 18, GREEN) +
    rect(148, 120, 60, 50, 'none', MUTED, 4, ' stroke-dasharray="6 5"') +
    rect(280, 120, 60, 50, WOOD, '#78350f', 4) + arr(214, 145, 274, 145, C_WD, 5) +
    T(250, 214, 'khúc gỗ bị đẩy đi', 'the block is pushed along', { size: 18, weight: 800, fill: C_WD }), 236);

  /* Kinetic chain 2: the formula */
  var picKE = pic(
    rect(40, 14, 320, 86, '#ffedd5', C_WD, 16) +
    T(200, 56, 'Wđ = ½·m·v²', 'KE = ½·m·v²', { size: 32, weight: 800, fill: '#9a3412' }) +
    T(36, 134, 'm: khối lượng (kg)', 'm: mass (kg)', { size: 18, weight: 800, fill: INK, anchor: 'start' }) +
    T(36, 178, 'v: tốc độ (m/s)', 'v: speed (m/s)', { size: 18, weight: 800, fill: INK, anchor: 'start' }) +
    T(36, 222, 'Wđ: động năng (J)', 'KE: kinetic energy (J)', { size: 18, weight: 800, fill: INK, anchor: 'start' }), 248);

  /* Kinetic chain 3 and 4: cars and bars to one scale, 0,001 units per J (200 000 J = 200 units); bars start at x = 170 */
  var KS = 0.001, BX = 170;
  function carRow(gy, vehicle, v, J) {
    return vehicle + arr(20, gy - 74, 20 + v * 3, gy - 74, GREEN, 5) + txt(28 + v * 3, gy - 68, v + ' m/s', 18, GREEN, 'start') +
      txt(BX, gy - 44, String(J).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' J', 18, C_WD, 'start') + ebar('wd', BX, gy - 34, J, KS, 24);
  }
  var picMass = pic(
    carRow(104, car(16, 104, 120, '#0ea5e9', '1000 kg'), 10, ke(1000, 10)) +
    carRow(204, truck(16, 204, 130, '#0ea5e9', '2000 kg'), 10, ke(2000, 10)) +
    rect(0, 104, 160, 6, GROUND, null, 0) + rect(0, 204, 160, 6, GROUND, null, 0) +
    T(200, 238, 'Cùng tốc độ, khối lượng gấp 2 → Wđ gấp 2', 'Same speed, mass × 2 → KE × 2', { size: 18, weight: 800, fill: INK }), 262);
  var picSpeed = pic(
    carRow(104, car(16, 104, 120, '#0ea5e9', '1000 kg'), 10, ke(1000, 10)) +
    carRow(204, car(16, 204, 120, '#0ea5e9', '1000 kg'), 20, ke(1000, 20)) +
    rect(0, 104, 160, 6, GROUND, null, 0) + rect(0, 204, 160, 6, GROUND, null, 0) +
    T(200, 238, 'Cùng khối lượng, tốc độ gấp 2 → Wđ gấp 4', 'Same mass, speed × 2 → KE × 4', { size: 18, weight: 800, fill: INK }), 262);

  /* Potential chain 1: a weight dropped from low and from high drives a stake into the soil */
  function stake(x, sunk) {   // stake 16 x 80; `sunk` px of it are below the ground line (y = 170)
    return rect(x - 8, 170 - 80 + sunk, 16, 80, WOOD, '#78350f', 2);
  }
  var picPile = pic(
    arr(66, 80, 66, 114, MUTED, 3) + arr(246, 48, 246, 142, MUTED, 3) +
    rect(0, 170, 400, 66, SOIL, null, 0) + rect(0, 166, 400, 8, '#65a30d', null, 0) +
    stake(110, 24) + stake(290, 52) +
    rect(86, 50, 48, 30, '#475569', '#1e293b', 4) +
    rect(266, 18, 48, 30, '#475569', '#1e293b', 4) +
    T(110, 260, 'thả thấp: lún ít', 'low drop: sinks a little', { size: 18, weight: 800, fill: INK }) +
    T(290, 260, 'thả cao: lún sâu', 'high drop: sinks deeper', { size: 18, weight: 800, fill: C_WT }), 284);

  /* Potential chain 2: the formula and an example */
  var picPE = pic(
    rect(30, 14, 340, 86, '#dbeafe', C_WT, 16) +
    T(200, 56, 'Wt = P·h = 10·m·h', 'PE = P·h = 10·m·h', { size: 30, weight: 800, fill: NAVY }) +
    T(36, 134, 'P: trọng lượng (N), P = 10·m', 'P: weight (N), P = 10·m', { size: 18, weight: 800, fill: INK, anchor: 'start' }) +
    T(36, 178, 'h: độ cao so với mốc (m)', 'h: height above the zero level (m)', { size: 18, weight: 800, fill: INK, anchor: 'start' }) +
    T(36, 222, 'Bóng 0,5 kg ở 5 m: 10 · 0,5 · 5 = ' + pe(0.5, 5) + ' J', '0.5 kg ball at 5 m: 10 × 0.5 × 5 = ' + pe(0.5, 5) + ' J', { size: 18, weight: 800, fill: C_WT, anchor: 'start' }), 248);

  /* Potential chain 3: a 1 kg book on a 0,8 m table (150 px per m: 120 px); zero at the floor or at the table top */
  var picDatum = pic(
    T(200, 28, 'Quyển sách 1 kg trên bàn cao 0,8 m', 'A 1 kg book on a 0.8 m table', { size: 18, weight: 800, fill: INK }) +
    rect(0, 230, 400, 14, GROUND, null, 0) +
    rect(140, 110, 120, 12, WOOD, '#78350f', 2) + rect(150, 122, 10, 108, WOOD, '#78350f', 2) + rect(240, 122, 10, 108, WOOD, '#78350f', 2) +
    rect(170, 94, 60, 16, '#16a34a', '#14532d', 3) +
    line(126, 110, 126, 230, PURPLE, 3) + line(118, 110, 134, 110, PURPLE, 3) + line(118, 230, 134, 230, PURPLE, 3) +
    line(260, 110, 392, 110, EDGE, 2, '6 5') +
    T(64, 100, 'h = 0,8 m', 'h = 0.8 m', { size: 18, weight: 800, fill: PURPLE }) +
    T(64, 150, 'mốc: sàn', 'zero: floor', { size: 18, weight: 800, fill: INK }) +
    T(64, 194, 'Wt = ' + pe(1, 0.8) + ' J', 'PE = ' + pe(1, 0.8) + ' J', { size: 18, weight: 800, fill: C_WT }) +
    T(330, 150, 'mốc: mặt bàn', 'zero: table top', { size: 18, weight: 800, fill: INK }) +
    T(330, 194, 'Wt = ' + pe(1, 0) + ' J', 'PE = ' + pe(1, 0) + ' J', { size: 18, weight: 800, fill: C_WT }), 256);

  /* Mechanical chain 1: a 0,5 kg ball at 5 m, 1,8 m and 0 m (34 px per m), one stacked bar per position (6 units per J) */
  var BALL = { m: 0.5, h0: 5 }, BS = 6, GY = 270, PXM = 34;
  function ballRow(hm, hvi, hen) {
    var y = hm === 0 ? GY - 11 : GY - hm * PXM, wt = pe(BALL.m, hm), wd = r2(pe(BALL.m, BALL.h0) - wt), x = 120;
    return (hm === BALL.h0 ? '' : circle(84, y, 11, '#f472b6', '#be185d')) +
      line(48, GY - hm * PXM, 64, GY - hm * PXM, EDGE, 2) +
      T(42, GY - hm * PXM + 6, hvi, hen, { size: 18, weight: 800, fill: EDGE, anchor: 'end' }) +
      (wt > 0 ? ebar('wt', x, y - 11, wt, BS, 22, wt + ' J') : '') + (wd > 0 ? ebar('wd', x + wt * BS, y - 11, wd, BS, 22, wd + ' J') : '') +
      txt(284, y + 6, 'W = ' + r2(wt + wd) + ' J', 18, PURPLE, 'start');
  }
  var picBall3 = pic(
    T(200, 26, 'Bóng 0,5 kg rơi từ 5 m', 'A 0.5 kg ball falls from 5 m', { size: 18, weight: 800, fill: INK }) +
    rect(110, 54, 16, 16, C_WT, null, 3) + T(132, 68, 'Wt', 'PE', { size: 18, weight: 800, fill: C_WT, anchor: 'start' }) +
    rect(220, 54, 16, 16, C_WD, null, 3) + T(242, 68, 'Wđ', 'KE', { size: 18, weight: 800, fill: C_WD, anchor: 'start' }) +
    rect(0, GY, 400, 16, GROUND, null, 0) + line(56, GY, 56, GY - 5 * PXM, EDGE, 2) +
    line(84, GY - 5 * PXM + 12, 84, GY - 24, MUTED, 2, '4 6') +
    circle(84, GY - 5 * PXM, 11, '#f472b6', '#be185d') +
    ballRow(5, '5 m', '5 m') + ballRow(1.8, '1,8 m', '1.8 m') + ballRow(0, '0', '0'), 300);

  /* Mechanical chain 2: a 1 kg pendulum, string 1 m = 150 px, pulled to 36,87 deg so it rises 0,2 m = 30 px; bars 40 units per J */
  var PIV = { x: 200, y: 24 }, LEN = 150, TH = Math.acos(0.8);
  var BOB_L = { x: r2(PIV.x - LEN * Math.sin(TH)), y: r2(PIV.y + LEN * Math.cos(TH)) }, BOB_R = { x: r2(PIV.x + LEN * Math.sin(TH)), y: BOB_L.y }, BOB_O = { x: PIV.x, y: PIV.y + LEN };
  var PS = 40, P_W = pe(1, 0.2);
  var picPendulum = pic(
    '<path d="M' + BOB_L.x + ',' + BOB_L.y + ' A' + LEN + ',' + LEN + ' 0 0 0 ' + BOB_R.x + ',' + BOB_R.y + '" fill="none" stroke="' + MUTED + '" stroke-width="2" stroke-dasharray="5 6"/>' +
    rect(170, 16, 60, 8, EDGE, null, 2) +
    line(PIV.x, PIV.y, BOB_L.x, BOB_L.y, '#94a3b8', 2) + line(PIV.x, PIV.y, BOB_R.x, BOB_R.y, '#94a3b8', 2) + line(PIV.x, PIV.y, BOB_O.x, BOB_O.y, EDGE, 2.5) +
    line(60, BOB_L.y, 334, BOB_L.y, EDGE, 1.5, '6 5') + line(160, BOB_O.y, 334, BOB_O.y, EDGE, 1.5, '6 5') +
    line(330, BOB_L.y, 330, BOB_O.y, PURPLE, 3, null, ' class="rise" data-m="0.2" data-px="' + r2(BOB_O.y - BOB_L.y) + '"') +
    T(338, BOB_L.y + 14, '0,2 m', '0.2 m', { size: 18, weight: 800, fill: PURPLE, anchor: 'start' }) +
    circle(BOB_L.x, BOB_L.y, 12, '#cbd5e1', EDGE) + circle(BOB_R.x, BOB_R.y, 12, '#cbd5e1', EDGE) + circle(BOB_O.x, BOB_O.y, 12, '#facc15', '#a16207') +
    T(BOB_L.x, 210, 'Wt = ' + P_W + ' J', 'PE = ' + P_W + ' J', { size: 18, weight: 800, fill: C_WT }) +
    T(BOB_O.x, 210, 'Wđ = ' + ke(1, 2) + ' J', 'KE = ' + ke(1, 2) + ' J', { size: 18, weight: 800, fill: C_WD }) +
    T(BOB_R.x, 210, 'Wt = ' + P_W + ' J', 'PE = ' + P_W + ' J', { size: 18, weight: 800, fill: C_WT }) +
    ebar('wt', BOB_L.x - P_W * PS / 2, 236, P_W, PS, 20) + ebar('wd', BOB_O.x - ke(1, 2) * PS / 2, 236, ke(1, 2), PS, 20) + ebar('wt', BOB_R.x - P_W * PS / 2, 236, P_W, PS, 20) +
    txt(BOB_L.x, 284, 'v = 0', 18, GREEN) + txt(BOB_O.x, 284, 'v = 2 m/s', 18, GREEN) + txt(BOB_R.x, 284, 'v = 0', 18, GREEN), 298);

  /* Mechanical chain 3: W = Wd + Wt, three splits of the same 25 J (the ball) */
  var picW = pic(
    rect(60, 12, 280, 84, '#ede9fe', PURPLE, 16) +
    T(200, 52, 'W = Wđ + Wt', 'W = KE + PE', { size: 32, weight: 800, fill: PURPLE }) +
    [5, 1.8, 0].map(function (hm, i) {
      var wt = pe(0.5, hm), wd = r2(25 - wt), y = 112 + i * 34;
      return (wt > 0 ? ebar('wt', 110, y, wt, BS, 24) : '') + (wd > 0 ? ebar('wd', 110 + wt * BS, y, wd, BS, 24) : '') + txt(272, y + 18, '= 25 J', 18, PURPLE, 'start');
    }).join('') +
    T(200, 236, 'Bỏ qua ma sát: W không đổi', 'No friction: W stays the same', { size: 18, weight: 800, fill: INK }), 262);

  /* Friction chain 1: a 20 kg child from 2 m: W = 400 J; bottom without friction 400 J of KE; with friction 300 J KE + 100 J heat (0,5 units per J) */
  var FS = 0.5, FX = 40, SL_W = pe(20, 2), SL_HEAT = r2(0.25 * SL_W), SL_WD = r2(SL_W - SL_HEAT);
  var picSlideFric = pic(
    T(200, 26, 'Bạn 20 kg trượt từ cầu cao 2 m', 'A 20 kg child slides from 2 m', { size: 18, weight: 800, fill: INK }) +
    T(FX, 66, 'Ở đỉnh', 'At the top', { size: 18, weight: 800, fill: INK, anchor: 'start' }) +
    ebar('wt', FX, 88, SL_W, FS, 26, SL_W + ' J') +
    T(FX, 140, 'Chân cầu, không ma sát', 'Bottom, no friction', { size: 18, weight: 800, fill: INK, anchor: 'start' }) +
    ebar('wd', FX, 164, SL_W, FS, 26, SL_W + ' J') +
    T(FX, 218, 'Chân cầu, có ma sát', 'Bottom, with friction', { size: 18, weight: 800, fill: INK, anchor: 'start' }) +
    ebar('wd', FX, 242, SL_WD, FS, 26, SL_WD + ' J') + ebar('heat', FX + SL_WD * FS, 242, SL_HEAT, FS, 26) + flame(FX + SL_WD * FS + SL_HEAT * FS / 2, 256, 1) +
    [88, 164, 242].map(function (y) { return line(FX + SL_W * FS, y - 5, FX + SL_W * FS, y + 31, PURPLE, 2, '4 4'); }).join('') +
    T(FX + SL_W * FS + 12, 262, 'nhiệt ' + SL_HEAT + ' J', 'heat ' + SL_HEAT + ' J', { size: 18, weight: 800, fill: C_HEAT, anchor: 'start' }), 290);

  /* Friction chain 2: a bouncing ball, every bounce lower than the last (no numbers: qualitative) */
  var picBounce = (function () {
    var s = T(200, 26, 'Quả bóng nảy thấp dần', 'The ball bounces lower each time', { size: 18, weight: 800, fill: INK }) +
      rect(0, 206, 400, 14, GROUND, null, 0) + line(20, 62, 380, 62, MUTED, 2, '6 5');
    var xs = [44, 120, 196, 262, 318, 364], peaks = [62, 96, 126, 150, 170], d = 'M44,62';
    d += ' Q82,62 120,196';
    for (var i = 1; i < 5; i++) { var x0 = xs[i], x1 = xs[i + 1], ctrlY = 2 * peaks[i] - 196; d += ' Q' + (x0 + x1) / 2 + ',' + ctrlY + ' ' + x1 + ',196'; }
    s += '<path d="' + d + '" fill="none" stroke="' + MUTED + '" stroke-width="2.5" stroke-dasharray="5 5"/>';
    s += circle(44, 62, 10, '#f472b6', '#be185d');
    for (i = 1; i < 5; i++) s += circle((xs[i] + xs[i + 1]) / 2, peaks[i], 10, '#f472b6', '#be185d', ' opacity="' + (0.95 - i * 0.12).toFixed(2) + '"');
    [120, 196, 262, 318].forEach(function (x) { s += flame(x, 194, 0.8); });
    s += T(200, 244, 'Mỗi lần chạm đất, một ít cơ năng thành nhiệt', 'Each bounce turns a little energy into heat', { size: 18, weight: 800, fill: C_HEAT });
    return pic(s, 268);
  })();

  /* Summary map */
  var figMap = (function () {
    function cell(x, y, w, h, inner, vi, en, stroke) {
      return rect(x, y, w, h, '#fff', stroke, 16) + inner + T(x + w / 2, y + h - 34, vi, en, { size: 18, weight: 800, fill: INK });
    }
    var s = '<svg viewBox="0 0 400 710" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="710" fill="#f8fafc"/>' +
      '<g stroke="#94a3b8" stroke-width="4" fill="none"><path d="M200,134 L100,152"/><path d="M200,134 L300,152"/><path d="M200,134 L200,540"/></g>';
    /* 1: kinetic energy: a car with a speed arrow */
    s += cell(8, 152, 184, 176, car(40, 250, 110, '#0ea5e9') + arr(40, 180, 140, 180, GREEN, 5) + txt(150, 186, 'v', 18, GREEN, 'start'),
      'Wđ = ½·m·v²', 'KE = ½·m·v²', C_WD);
    /* 2: potential energy: a ball on a shelf at height h */
    s += cell(208, 152, 184, 176, rect(232, 186, 70, 8, WOOD, '#78350f', 2) + circle(264, 174, 12, '#f472b6', '#be185d') + rect(222, 250, 150, 8, GROUND, null, 0) +
      line(330, 186, 330, 250, PURPLE, 3) + line(322, 186, 338, 186, PURPLE, 3) + line(322, 250, 338, 250, PURPLE, 3) + txt(346, 226, 'h', 18, PURPLE, 'start'),
      'Wt = 10·m·h', 'PE = 10·m·h', C_WT);
    /* 3: speed x 2 -> KE x 4 (bars 1 : 4) */
    s += cell(8, 346, 184, 176, txt(30, 392, 'v', 18, INK, 'start') + ebar('wd', 58, 378, ke(1000, 10), 0.0005, 20) + txt(30, 430, '2v', 18, INK, 'start') + ebar('wd', 58, 416, ke(1000, 20), 0.0005, 20),
      'v × 2 → Wđ × 4', 'v × 2 → KE × 4', C_WD);
    /* 4: no friction: the same W split three ways (the ball, 2,4 units per J) */
    s += cell(208, 346, 184, 176, T(300, 374, 'không ma sát', 'no friction', { size: 18, weight: 800, fill: MUTED }) + [5, 1.8, 0].map(function (hm, i) {
      var wt = pe(0.5, hm), wd = r2(25 - wt), y = 400 + i * 22;
      return (wt > 0 ? ebar('wt', 240, y, wt, 4.8, 16) : '') + (wd > 0 ? ebar('wd', 240 + wt * 4.8, y, wd, 4.8, 16) : '');
    }).join(''), 'W không đổi', 'W stays the same', PURPLE);
    /* 5: friction: part of W becomes heat (the 20 kg child, 0,5 units per J) */
    s += cell(8, 540, 384, 160, slide(40, 620, 56) + kid(70, 564, 0.7) + rect(30, 620, 160, 6, GROUND, null, 0) +
      ebar('wd', 176, 580, SL_WD, 0.5, 24) + ebar('heat', 176 + SL_WD * 0.5, 580, SL_HEAT, 0.5, 24) + flame(176 + SL_WD * 0.5 + SL_HEAT * 0.25, 593, 1),
      'Có ma sát: một phần W thành nhiệt', 'Friction: part of W becomes heat', C_HEAT);
    s += rect(50, 10, 300, 124, '#ede9fe', PURPLE, 18) +
      T(200, 42, 'CƠ NĂNG', 'MECHANICAL ENERGY', { size: 22, weight: 800, fill: PURPLE }) +
      T(200, 98, 'W = Wđ + Wt', 'W = KE + PE', { size: 22, weight: 800, fill: PURPLE });
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'p9-mechanical-energy',
    version: 5,
    minutes: 40,
    summary: q('Vì sao vật rơi từ trên cao nhanh dần, còn xe chạy nhanh gấp đôi lại nguy hiểm gấp bốn? Câu trả lời nằm ở động năng và thế năng.',
      'Why does a falling object speed up? Why is a car going twice as fast four times as dangerous? The answer lies in kinetic and potential energy.'),

    terms: [
      { vi: 'động năng (Wđ)', en: 'kinetic energy (KE)', note: q('năng lượng vật có do chuyển động, Wđ = ½·m·v²', 'the energy an object has because it moves, KE = ½·m·v²') },
      { vi: 'thế năng trọng trường (Wt)', en: 'gravitational potential energy (PE)', note: q('năng lượng vật có do ở độ cao h so với mốc, Wt = P·h', 'the energy an object has because it is at a height h above the zero level, PE = P·h') },
      { vi: 'cơ năng (W)', en: 'mechanical energy (W)', note: q('tổng động năng và thế năng, W = Wđ + Wt', 'kinetic plus potential energy, W = KE + PE') },
      { vi: 'bảo toàn cơ năng', en: 'conservation of mechanical energy', note: q('bỏ qua ma sát và sức cản thì cơ năng không đổi', 'with no friction or air resistance, the mechanical energy stays the same') },
      { vi: 'mốc thế năng', en: 'zero level of potential energy', note: q('chỗ chọn để tính độ cao h, thường là mặt đất', 'the place you measure the height h from, usually the ground') },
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
        scenario: q('Hai bạn nặng 20 kg và 40 kg ngồi ở đỉnh hai cầu trượt giống nhau, cùng cao 2 m. Hai bạn cùng buông tay trượt xuống. Coi như cầu trượt rất trơn, bỏ qua ma sát.',
          'Two children, 20 kg and 40 kg, sit at the top of two identical slides, both 2 m tall. They let go at the same moment. Treat the slides as very slippery, with no friction.'),
        figure: { svg: figHook,
          alt: q('Hai cầu trượt giống nhau cao 2 m. Bạn 20 kg ngồi ở đỉnh cầu bên trái, bạn 40 kg ở đỉnh cầu bên phải. Ở chân mỗi cầu có dấu hỏi v = ?',
            'Two identical slides, 2 m tall. A 20 kg child sits at the top of the left one, a 40 kg child at the top of the right one. At the bottom of each slide: v = ?') },
        prompt: q('Ở chân cầu trượt, bạn nào có tốc độ lớn hơn?', 'At the bottom of the slide, who is moving faster?'),
        options: [
          { text: q('Bạn 40 kg, vì nặng hơn nên trượt nhanh hơn', 'The 40 kg child: heavier, so faster') },
          { text: q('Bạn 20 kg, vì nhẹ hơn nên dễ tăng tốc', 'The 20 kg child: lighter, so easier to speed up') },
          { text: q('Như nhau, vì cùng trượt từ độ cao 2 m', 'Both the same, since both start from 2 m') }
        ],
        answer: 2,
        reveal: q('Hai bạn có tốc độ như nhau, khoảng 6,32 m/s. Ở đỉnh, bạn 40 kg có thế năng gấp đôi (800 J so với 400 J), nên ở chân cầu cũng có động năng gấp đôi. Nhưng động năng gấp đôi là do khối lượng gấp đôi, còn tốc độ thì bằng nhau. Trên đường trượt, **thế năng** đã chuyển hoá thành **động năng**.',
          'Both reach the same speed, about 6.32 m/s. At the top the 40 kg child has twice the potential energy (800 J against 400 J), so at the bottom they also have twice the kinetic energy. But the kinetic energy doubles because the mass doubles; the speed is the same. On the way down, **potential energy** turns into **kinetic energy**.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Cầu trượt năng lượng: con chọn khối lượng bạn nhỏ, độ cao cầu trượt, bật hoặc tắt ma sát, rồi bấm cho bạn nhỏ trượt xuống từng bước. Thanh xanh là thế năng Wt, thanh cam là động năng Wđ, thanh W là tổng hai thanh đó. Khung nét đứt là cơ năng lúc ở đỉnh.',
          'The energy slide: choose the child\'s mass, the height of the slide and friction on or off, then make the child slide down one step at a time. The blue bar is the potential energy PE, the orange bar the kinetic energy KE, and the W bar is their sum. The dashed frame is the mechanical energy at the top.'),
        widget: 'p9-mechanical-energy/slide',
        tasks: [
          { id: 'bottom', auto: true, text: q('Tắt ma sát, cho bạn nhỏ trượt từng bước tới chân cầu. Wt và Wđ đổi thế nào? Cơ năng W có đổi không?', 'With friction off, slide step by step to the bottom. How do PE and KE change? Does W change?') },
          { id: 'mass', auto: true, text: q('Giữ nguyên độ cao, đổi khối lượng rồi trượt tới chân cầu. Tốc độ ở chân cầu có đổi không? Động năng thì sao?', 'Keep the height, change the mass and slide to the bottom. Does the speed at the bottom change? And the kinetic energy?') },
          { id: 'double', auto: true, text: q('Giữ nguyên khối lượng, tìm hai độ cao cho tốc độ ở chân cầu gấp đôi nhau. Động năng gấp mấy lần?', 'Keep the mass, and find two heights where the speed at the bottom is doubled. How many times bigger is the kinetic energy?') },
          { id: 'friction', auto: true, text: q('Bật ma sát rồi trượt xuống. Phần cơ năng mất đi đã biến thành gì?', 'Turn friction on and slide down. What did the lost mechanical energy turn into?') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Ở bước 2, thanh Wt ngắn dần còn thanh Wđ dài dần. Ta cùng xem từng loại năng lượng: động năng, thế năng, rồi tới tổng của hai loại này là cơ năng.',
            'In step 2 the PE bar got shorter while the KE bar got longer. Let us look at each kind of energy: kinetic, potential, and then their sum, the mechanical energy.') },
          { type: 'chain', title: q('Động năng', 'Kinetic energy'), items: [
            { svg: picPush,
              alt: q('Quả bóng đang lăn sang phải, đập vào khúc gỗ. Khúc gỗ bị đẩy đi từ chỗ cũ (nét đứt) sang chỗ mới.', 'A ball rolls to the right and hits a block of wood. The block is pushed from its old place (dashed) to a new one.'),
              text: q('Quả bóng đang lăn đẩy được khúc gỗ đi. Vật đang chuyển động có năng lượng, gọi là **động năng**.', 'The rolling ball can push the block along. A moving object has energy, called **kinetic energy**.') },
            { svg: picKE,
              alt: q('Công thức Wđ = ½·m·v². m là khối lượng (kg), v là tốc độ (m/s), Wđ là động năng (J).', 'The formula KE = ½·m·v². m is the mass (kg), v the speed (m/s), KE the kinetic energy (J).'),
              text: q('Động năng tính bằng **Wđ = ½·m·v²**, với m đo bằng kg, v bằng m/s và Wđ bằng jun (J).', 'Kinetic energy is **KE = ½·m·v²**, with m in kg, v in m/s and KE in joules (J).') },
            { svg: picMass,
              alt: q('Ô tô 1000 kg và xe tải 2000 kg cùng chạy 10 m/s. Thanh động năng: 50 000 J và 100 000 J, thanh dưới dài gấp đôi.', 'A 1000 kg car and a 2000 kg truck, both at 10 m/s. Kinetic energy bars: 50 000 J and 100 000 J; the lower bar is twice as long.'),
              text: q('Cùng chạy 10 m/s, xe tải 2000 kg có động năng gấp đôi ô tô 1000 kg.', 'Both at 10 m/s, the 2000 kg truck has twice the kinetic energy of the 1000 kg car.') },
            { svg: picSpeed,
              alt: q('Hai ô tô cùng 1000 kg, một xe chạy 10 m/s, một xe chạy 20 m/s. Thanh động năng: 50 000 J và 200 000 J, thanh dưới dài gấp bốn.', 'Two 1000 kg cars, one at 10 m/s and one at 20 m/s. Kinetic energy bars: 50 000 J and 200 000 J; the lower bar is four times as long.'),
              text: q('Cùng khối lượng, xe chạy 20 m/s có động năng gấp **bốn** xe chạy 10 m/s, vì trong công thức có v bình phương.', 'With the same mass, the car at 20 m/s has **four** times the kinetic energy of the car at 10 m/s, because the speed is squared.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Tốc độ gấp đôi thì động năng gấp đôi.”** Sai. Trong Wđ = ½·m·v², ta bình phương tốc độ. Tốc độ gấp 2 thì v² gấp 2 · 2 = 4 lần, nên động năng gấp 4.',
            '**"Twice the speed means twice the kinetic energy."** Wrong. In KE = ½·m·v² the speed is squared. Double the speed and v² becomes 2 × 2 = 4 times bigger, so the kinetic energy is 4 times bigger.') },
          { type: 'check', question: { id: 'c-speed', type: 'mcq',
            prompt: q('Một xe máy đang chạy 10 m/s thì tăng tốc lên 30 m/s. Động năng của xe tăng lên bao nhiêu lần?', 'A motorbike speeds up from 10 m/s to 30 m/s. How many times bigger does its kinetic energy get?'),
            options: [
              { text: q('3 lần', '3 times'),
                feedback: q('Con đang nghĩ động năng tăng theo tốc độ. Nhưng ta phải bình phương v, nên tốc độ gấp 3 thì động năng gấp 3 · 3 = 9 lần.', 'You thought the energy grows like the speed. But v is squared, so 3 times the speed gives 3 × 3 = 9 times the energy.') },
              { text: q('6 lần', '6 times'),
                feedback: q('Con lấy 3 nhân 2 rồi. Bình phương là nhân một số với chính số đó, nên 3² = 3 · 3 = 9.', 'You did 3 × 2. Squaring means multiplying a number by itself: 3² = 3 × 3 = 9.') },
              { text: q('9 lần', '9 times'), correct: true,
                feedback: q('Chính xác. Khối lượng giữ nguyên, tốc độ gấp 3 nên v² gấp 9, động năng cũng gấp 9.', 'Exactly. The mass stays the same; the speed is 3 times bigger, so v² and the kinetic energy are 9 times bigger.') }
            ],
            explain: q('Cùng khối lượng, tốc độ gấp k lần thì động năng gấp k² lần.', 'With the same mass, k times the speed gives k² times the kinetic energy.') } },
          { type: 'chain', title: q('Thế năng trọng trường', 'Gravitational potential energy'), items: [
            { svg: picPile,
              alt: q('Hai quả nặng rơi xuống hai cái cọc. Quả thả thấp làm cọc lún ít, quả thả cao làm cọc lún sâu hơn.', 'Two weights fall onto two stakes. The one dropped from low drives its stake in a little; the one dropped from high drives it deeper.'),
              text: q('Quả nặng rơi từ trên cao đóng được cọc xuống đất. Vật ở trên cao có năng lượng, gọi là **thế năng trọng trường**.', 'A weight held up high can drive a stake into the ground when it falls. A raised object has energy, called **gravitational potential energy**.') },
            { svg: picPE,
              alt: q('Công thức Wt = P·h = 10·m·h. P là trọng lượng (N), h là độ cao so với mốc (m). Ví dụ bóng 0,5 kg ở độ cao 5 m: 10 · 0,5 · 5 = 25 J.', 'The formula PE = P·h = 10·m·h. P is the weight (N), h the height above the zero level (m). Example: a 0.5 kg ball at 5 m: 10 × 0.5 × 5 = 25 J.'),
              text: q('Chọn mốc ở mặt đất thì **Wt = P·h = 10·m·h**. Bóng 0,5 kg ở độ cao 5 m có Wt = 25 J.', 'With the ground as the zero level, **PE = P·h = 10·m·h**. A 0.5 kg ball 5 m up has PE = 25 J.') },
            { svg: picDatum,
              alt: q('Quyển sách 1 kg trên bàn cao 0,8 m. Chọn mốc ở sàn thì h = 0,8 m, Wt = 8 J. Chọn mốc ở mặt bàn thì h = 0, Wt = 0.', 'A 1 kg book on a 0.8 m table. With the floor as the zero level, h = 0.8 m and PE = 8 J. With the table top as the zero level, h = 0 and PE = 0.'),
              text: q('Thế năng phụ thuộc mốc. Mốc ở sàn thì sách có Wt = 8 J, mốc ở mặt bàn thì Wt = 0.', 'Potential energy depends on the zero level. From the floor the book has PE = 8 J; from the table top PE = 0.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Vật đứng yên thì không có năng lượng.”** Sai. Quyển sách nằm yên trên bàn vẫn có thế năng so với sàn. Khi sách rơi, thế năng ấy biến thành động năng.',
            '**"An object at rest has no energy."** Wrong. A book lying still on a table still has potential energy compared with the floor. When it falls, that energy turns into kinetic energy.') },
          { type: 'callout', kind: 'myth', text: q('**“Thế năng không phụ thuộc vào mốc.”** Sai. Độ cao h đo từ mốc, nên đổi mốc thì h đổi và Wt cũng đổi. Trong bài này, nếu không nói gì thêm, mốc là mặt đất.',
            '**"Potential energy does not depend on the zero level."** Wrong. The height h is measured from the zero level, so a new zero level changes h and PE. In this lesson the zero level is the ground unless we say otherwise.') },
          { type: 'chain', title: q('Cơ năng được bảo toàn', 'Mechanical energy is conserved'), items: [
            { svg: picBall3,
              alt: q('Bóng 0,5 kg ở ba độ cao. Ở 5 m: Wt = 25 J, Wđ = 0. Ở 1,8 m: Wt = 9 J, Wđ = 16 J. Ở mặt đất: Wt = 0, Wđ = 25 J. Thanh nào cũng dài bằng 25 J.',
                'A 0.5 kg ball at three heights. At 5 m: PE = 25 J, KE = 0. At 1.8 m: PE = 9 J, KE = 16 J. On the ground: PE = 0, KE = 25 J. Every bar is 25 J long.'),
              text: q('Bóng 0,5 kg rơi từ 5 m. Thế năng giảm bao nhiêu thì động năng tăng bấy nhiêu, tổng luôn là 25 J.', 'A 0.5 kg ball falls from 5 m. Whatever PE it loses, it gains as KE: the total is always 25 J.') },
            { svg: picPendulum,
              alt: q('Con lắc 1 kg, dây dài 1 m, kéo lệch để quả nặng cao hơn vị trí thấp nhất 0,2 m. Ở hai biên: Wt = 2 J, v = 0. Ở vị trí thấp nhất (chọn làm mốc): Wđ = 2 J, v = 2 m/s.',
                'A 1 kg pendulum on a 1 m string, pulled aside so the bob is 0.2 m above its lowest point. At both ends: PE = 2 J, v = 0. At the lowest point (the zero level): KE = 2 J, v = 2 m/s.'),
              text: q('Con lắc 1 kg: ở biên chỉ có Wt = 2 J; ở vị trí thấp nhất Wt thành Wđ = 2 J.', 'A 1 kg pendulum: at each end it has only PE = 2 J; at the lowest point that becomes KE = 2 J.') },
            { svg: picW,
              alt: q('Công thức W = Wđ + Wt. Ba thanh chia thế năng và động năng theo ba cách khác nhau nhưng cùng dài 25 J. Bỏ qua ma sát thì W không đổi.', 'The formula W = KE + PE. Three bars split PE and KE in three different ways but are all 25 J long. With no friction, W stays the same.'),
              text: q('**Cơ năng W = Wđ + Wt.** Bỏ qua ma sát và sức cản thì cơ năng được bảo toàn, tức là không đổi.', '**Mechanical energy W = KE + PE.** With no friction or air resistance, it is conserved: it stays the same.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Ở điểm thấp nhất, cơ năng bằng 0.”** Sai. Ở đó thế năng bằng 0 nhưng động năng lớn nhất. Bỏ qua ma sát thì cơ năng ở dưới vẫn bằng cơ năng lúc ở trên cao.',
            '**"At the lowest point the mechanical energy is 0."** Wrong. The potential energy is 0 there, but the kinetic energy is at its biggest. With no friction, W at the bottom equals W at the top.') },
          { type: 'check', question: { id: 'c-ball', type: 'mcq',
            prompt: q('Quả bóng 0,5 kg thả từ 5 m, bỏ qua sức cản. Ở độ cao 3,2 m, bóng có thế năng 16 J. Động năng của bóng lúc đó bằng bao nhiêu?',
              'A 0.5 kg ball is dropped from 5 m, with no air resistance. At 3.2 m it has 16 J of potential energy. How much kinetic energy does it have then?'),
            options: [
              { text: q('9 J', '9 J'), correct: true,
                feedback: q('Đúng. Cơ năng luôn là 25 J, nên Wđ = 25 − 16 = 9 J. Khi đó bóng có tốc độ 6 m/s.', 'Right. The mechanical energy is always 25 J, so KE = 25 − 16 = 9 J. The ball is moving at 6 m/s then.') },
              { text: q('16 J', '16 J'),
                feedback: q('Động năng không bằng thế năng. Hai phần cộng lại mới bằng cơ năng 25 J, nên Wđ = 25 − 16.', 'KE is not equal to PE. The two together make the 25 J of mechanical energy, so KE = 25 − 16.') },
              { text: q('25 J', '25 J'),
                feedback: q('25 J là cơ năng, tức là cả thế năng lẫn động năng. Bóng chưa chạm đất nên vẫn còn 16 J thế năng.', '25 J is the mechanical energy: potential and kinetic together. The ball has not landed yet, so 16 J is still potential energy.') },
              { text: q('41 J', '41 J'),
                feedback: q('Con cộng 25 với 16 rồi. Năng lượng không tự sinh thêm khi rơi, tổng Wđ + Wt vẫn là 25 J.', 'You added 25 and 16. Falling does not create extra energy: KE + PE is still 25 J.') }
            ],
            explain: q('Bỏ qua sức cản thì Wđ + Wt luôn bằng cơ năng lúc thả, nên Wđ = W − Wt.', 'With no air resistance KE + PE always equals the energy at the start, so KE = W − PE.') } },
          { type: 'chain', title: q('Khi có ma sát', 'When there is friction'), items: [
            { svg: picSlideFric,
              alt: q('Bạn 20 kg trượt từ cầu cao 2 m. Ở đỉnh: Wt = 400 J. Ở chân cầu không ma sát: Wđ = 400 J. Ở chân cầu có ma sát: Wđ = 300 J và 100 J thành nhiệt.', 'A 20 kg child slides from a 2 m slide. At the top: PE = 400 J. At the bottom with no friction: KE = 400 J. At the bottom with friction: KE = 300 J, and 100 J has become heat.'),
              text: q('Có ma sát, ở chân cầu chỉ còn 300 J động năng; 100 J đã thành nhiệt.', 'With friction, only 300 J of kinetic energy is left at the bottom; 100 J has become heat.') },
            { svg: picBounce,
              alt: q('Quả bóng thả từ độ cao đánh dấu bằng nét đứt, mỗi lần nảy lên lại thấp hơn lần trước. Ở mỗi chỗ chạm đất có hình ngọn lửa nhỏ chỉ nhiệt.', 'A ball dropped from a height marked with a dashed line bounces lower each time. Each landing spot has a small flame for heat.'),
              text: q('Mỗi lần chạm đất, một phần cơ năng của bóng thành nhiệt và âm thanh, nên bóng nảy thấp dần.', 'Each time it lands, part of the ball\'s mechanical energy becomes heat and sound, so it bounces lower and lower.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài này lấy P = 10·m (g = 10 N/kg) và chọn mốc thế năng ở mặt đất. Ở cầu trượt bước 2, khi bật ma sát, cứ 4 J thế năng mất đi thì 1 J thành nhiệt (số minh hoạ).',
            'This lesson takes the weight as P = 10·m (g = 10 N/kg) and the ground as the zero level. On the slide in step 2, with friction on, 1 J of every 4 J of potential energy lost becomes heat; that number is only an illustration.') },
          { type: 'callout', kind: 'warning', text: q('Thí nghiệm thả bóng ở nhà chỉ dùng bóng mềm. Không đứng lên ghế hay bàn để thả, không thả gần người hay đồ dễ vỡ. Nhờ bố mẹ đứng cạnh khi làm.',
            'For dropping balls at home, use only a soft ball. Do not stand on a chair or table to drop it, and keep away from people and things that break. Ask a parent to stay with you.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ: CƠ NĂNG W = Wđ + Wt ở trên cùng. Năm ô: Wđ = ½·m·v² (ô tô đang chạy); Wt = 10·m·h (quả bóng trên kệ cao h); v gấp 2 thì Wđ gấp 4 (hai thanh dài 1 và 4); không ma sát thì W giữ nguyên (ba thanh cùng dài); có ma sát thì một phần W thành nhiệt (cầu trượt và thanh có phần nhiệt).',
            'Diagram: MECHANICAL ENERGY W = KE + PE at the top. Five boxes: KE = ½·m·v² (a moving car); PE = 10·m·h (a ball on a shelf at height h); v × 2 gives KE × 4 (bars of length 1 and 4); no friction keeps W (three bars of equal length); friction turns part of W into heat (a slide and a bar with a heat part).'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picKE, alt: q('Wđ = ½·m·v².', 'KE = ½·m·v².'), text: q('Vật chuyển động có động năng Wđ = ½·m·v².', 'A moving object has kinetic energy KE = ½·m·v².') },
          { svg: picSpeed, alt: q('Tốc độ gấp 2 thì động năng gấp 4.', 'Twice the speed gives four times the kinetic energy.'), text: q('Tốc độ gấp đôi thì động năng gấp bốn.', 'Twice the speed gives four times the kinetic energy.') },
          { svg: picPE, alt: q('Wt = P·h = 10·m·h.', 'PE = P·h = 10·m·h.'), text: q('Vật ở độ cao h có thế năng trọng trường Wt = 10·m·h.', 'An object at height h has gravitational potential energy PE = 10·m·h.') },
          { svg: picBall3, alt: q('Bóng rơi: Wt giảm, Wđ tăng, tổng luôn 25 J.', 'Falling ball: PE drops, KE grows, the total stays 25 J.'), text: q('Bỏ qua ma sát, cơ năng W = Wđ + Wt không đổi.', 'With no friction, W = KE + PE stays the same.') },
          { svg: picSlideFric, alt: q('Có ma sát: 300 J động năng và 100 J nhiệt.', 'With friction: 300 J of kinetic energy and 100 J of heat.'), text: q('Có ma sát, một phần cơ năng biến thành nhiệt.', 'With friction, part of the mechanical energy becomes heat.') }
        ],
        links: [
          { lesson: 'p7-speed', note: q('Ở bài Tốc độ lớp 7, con đã tính v = s/t và đổi km/h ra m/s. Muốn tính động năng Wđ = ½·m·v², con phải đổi tốc độ ra m/s trước.',
            'In the grade 7 Speed lesson you worked out v = s/t and changed km/h into m/s. To work out KE = ½·m·v², change the speed into m/s first.') },
          { lesson: 'p7-friction', note: q('Ở bài Lực ma sát, xoa hai tay vào nhau thì tay nóng lên. Trên cầu trượt cũng vậy, ma sát biến một phần cơ năng thành nhiệt.',
            'In the Friction lesson, rubbing your hands together made them warm. The slide is the same: friction turns part of the mechanical energy into heat.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: q('Chọn mốc thế năng ở mặt đất. Mỗi vật sau có loại năng lượng nào?', 'Take the ground as the zero level. Which kind of energy does each object have?'),
            buckets: [
              { id: 'kinetic', label: q('Chỉ có động năng', 'Only kinetic energy') },
              { id: 'potential', label: q('Chỉ có thế năng', 'Only potential energy') },
              { id: 'both', label: q('Có cả hai', 'Both') },
              { id: 'none', label: q('Không có cả hai', 'Neither') }
            ],
            items: [
              { text: q('Xe đạp đang chạy trên đường bằng', 'A bike riding along a flat road'), bucket: 'kinetic', feedback: q('Xe đang chuyển động nên có động năng, nhưng nằm sát mặt đất nên h = 0, không có thế năng.', 'It is moving, so it has kinetic energy, but it is on the ground (h = 0), so it has no potential energy.') },
              { text: q('Quả bóng lăn trên sân', 'A ball rolling across the yard'), bucket: 'kinetic', feedback: q('Bóng đang lăn nên có động năng, còn nằm trên mặt đất nên thế năng bằng 0.', 'The ball is rolling, so it has kinetic energy; it is on the ground, so its potential energy is 0.') },
              { text: q('Quả táo treo trên cành', 'An apple hanging on a branch'), bucket: 'potential', feedback: q('Quả táo đứng yên nên không có động năng, nhưng ở trên cao nên có thế năng.', 'The apple is not moving, so no kinetic energy, but it is up high, so it has potential energy.') },
              { text: q('Nước đứng yên trong hồ trên núi', 'Still water in a lake up a mountain'), bucket: 'potential', feedback: q('Nước đứng yên nhưng ở trên cao, nên có thế năng. Nhà máy thuỷ điện dùng chính thế năng này.', 'The water is still but high up, so it has potential energy. Hydroelectric power stations use exactly this.') },
              { text: q('Máy bay đang bay', 'A plane in flight'), bucket: 'both', feedback: q('Máy bay vừa chuyển động vừa ở trên cao, nên có cả động năng lẫn thế năng.', 'The plane is moving and high up, so it has both kinetic and potential energy.') },
              { text: q('Quả bóng đang bay lên cao', 'A ball flying upwards'), bucket: 'both', feedback: q('Bóng vừa chuyển động vừa ở độ cao h > 0, nên có cả hai.', 'The ball is moving and its height is above 0, so it has both.') },
              { text: q('Quyển sách nằm yên trên sàn nhà', 'A book lying still on the floor'), bucket: 'none', feedback: q('Sách đứng yên nên Wđ = 0, nằm ở mốc nên h = 0 và Wt = 0.', 'The book is still, so KE = 0; it is at the zero level, so h = 0 and PE = 0.') }
            ],
            explain: q('Vật chuyển động thì có động năng. Vật ở trên mốc thì có thế năng. Một vật có thể có cả hai, hoặc không có loại nào.', 'A moving object has kinetic energy. An object above the zero level has potential energy. An object can have both, or neither.') },

          { id: 'p-slower', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu một ô tô giảm tốc độ từ 20 m/s xuống 10 m/s thì động năng của xe thay đổi thế nào?', 'If a car slows down from 20 m/s to 10 m/s, how does its kinetic energy change?'),
            options: [
              { text: q('Còn một phần tư', 'It drops to a quarter'), correct: true,
                feedback: q('Đúng. Tốc độ còn một nửa thì v² còn ½ · ½ = ¼, nên động năng còn một phần tư.', 'Right. Half the speed makes v² ½ × ½ = ¼ as big, so the kinetic energy drops to a quarter.') },
              { text: q('Còn một nửa', 'It drops to half'),
                feedback: q('Động năng không giảm theo đúng tỉ lệ tốc độ vì trong công thức có v². Tốc độ còn ½ thì động năng còn ¼.', 'Kinetic energy does not fall in step with the speed, because v is squared. Half the speed gives a quarter of the energy.') },
              { text: q('Không đổi, vì xe vẫn đang chạy', 'No change: the car is still moving'),
                feedback: q('Xe còn chạy thì còn động năng, nhưng động năng phụ thuộc tốc độ. Chạy chậm hơn thì động năng nhỏ hơn.', 'A moving car still has kinetic energy, but how much depends on the speed. Slower means less kinetic energy.') }
            ],
            explain: q('Cùng khối lượng, tốc độ giảm k lần thì động năng giảm k² lần.', 'With the same mass, dividing the speed by k divides the kinetic energy by k².') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Bình tính động năng của Bình và xe đạp (tổng 50 kg) đi với tốc độ 4 m/s: Wđ = ½ · 50 · 4 = 100 J. Bình sai ở đâu?',
              'Binh works out the kinetic energy of himself and his bike (50 kg in all) at 4 m/s: KE = ½ × 50 × 4 = 100 J. Where is Binh wrong?'),
            options: [
              { text: q('Quên bình phương v, đúng là 400 J', 'He forgot to square v: it is 400 J'), correct: true,
                feedback: q('Chính xác. Wđ = ½ · 50 · 4² = ½ · 50 · 16 = 400 J.', 'Exactly. KE = ½ × 50 × 4² = ½ × 50 × 16 = 400 J.') },
              { text: q('Thừa số ½, đúng phải là 200 J', 'The ½ is extra: it should be 200 J'),
                feedback: q('Số ½ có trong công thức Wđ = ½·m·v², không thừa. Chỗ sai là Bình chưa bình phương tốc độ.', 'The ½ belongs in KE = ½·m·v². The mistake is that Binh did not square the speed.') },
              { text: q('Phải nhân thêm 10, đúng là 1000 J', 'He must also multiply by 10: 1000 J'),
                feedback: q('Số 10 dùng để tính trọng lượng P = 10·m trong thế năng, không có trong công thức động năng.', 'The 10 is for the weight P = 10·m in potential energy. It is not in the kinetic energy formula.') }
            ],
            explain: q('Trong Wđ = ½·m·v², nhớ bình phương tốc độ trước rồi mới nhân.', 'In KE = ½·m·v², square the speed first, then multiply.') },

          { id: 'p-swing-up', type: 'mcq', kind: 'predict',
            prompt: q('Kéo quả nặng của con lắc lên rồi thả ra, bỏ qua ma sát và sức cản. Ở phía bên kia, quả nặng lên tới đâu?', 'You pull a pendulum bob up and let go, with no friction or air resistance. How high does it go on the other side?'),
            options: [
              { text: q('Cao bằng chỗ thả', 'As high as where it started'), correct: true,
                feedback: q('Đúng. Cơ năng không đổi. Ở chỗ cao nhất bên kia, động năng lại bằng 0 nên thế năng phải bằng lúc thả, tức là cùng độ cao.', 'Right. The mechanical energy is unchanged. At the top on the other side KE is 0 again, so PE must equal its starting value: the same height.') },
              { text: q('Thấp hơn chỗ thả một chút', 'A little lower than where it started'),
                feedback: q('Con lắc thật lên thấp hơn một chút vì có sức cản không khí. Đề đã bỏ qua sức cản, nên cơ năng giữ nguyên và quả nặng lên cao bằng chỗ thả.', 'A real pendulum goes a bit lower because of air resistance. Here there is none, so W is kept and the bob reaches the starting height.') },
              { text: q('Cao hơn chỗ thả, vì có đà', 'Higher, because of its momentum'),
                feedback: q('Muốn lên cao hơn thì thế năng phải lớn hơn lúc đầu, tức là năng lượng tự sinh thêm. Điều đó không xảy ra.', 'Going higher would need more PE than at the start: extra energy from nowhere. That does not happen.') }
            ],
            explain: q('Bỏ qua ma sát và sức cản, vật lên tới đúng độ cao ban đầu, vì cơ năng được bảo toàn.', 'With no friction or air resistance an object climbs back to its starting height, because mechanical energy is conserved.') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Xếp các vật sau theo động năng, từ nhỏ đến lớn.', 'Put these in order of kinetic energy, from smallest to biggest.'),
            items: [
              { text: q('Quả bóng 0,06 kg bay 20 m/s', 'A 0.06 kg ball flying at 20 m/s') },
              { text: q('Bạn 40 kg đi bộ 1 m/s', 'A 40 kg child walking at 1 m/s') },
              { text: q('Bạn 40 kg chạy 3 m/s', 'A 40 kg child running at 3 m/s') },
              { text: q('Xe máy và người 150 kg chạy 10 m/s', 'A motorbike and rider, 150 kg, at 10 m/s') }
            ],
            wrongFeedback: q('Con tính Wđ = ½·m·v² cho từng vật. Nhớ bình phương tốc độ.', 'Work out KE = ½·m·v² for each one. Remember to square the speed.'),
            explain: q('12 J < 20 J < 180 J < 7500 J. Quả bóng bay nhanh nhưng rất nhẹ nên có động năng nhỏ nhất.', '12 J < 20 J < 180 J < 7500 J. The ball is fast but very light, so it has the least kinetic energy.') },

          { id: 'p-coconut', type: 'numeric', kind: 'compute',
            prompt: q('Một quả dừa 2 kg rụng từ độ cao 8 m, bỏ qua sức cản không khí. Ngay trước khi chạm đất, động năng của quả dừa là bao nhiêu jun?',
              'A 2 kg coconut falls from 8 m up, with no air resistance. Just before it hits the ground, how many joules of kinetic energy does it have?'),
            answer: 160, tolerance: 0.5, unit: q('J', 'J'),
            commonErrors: [
              { value: 16, feedback: q('Con lấy m · h = 2 · 8 mà quên nhân 10. Thế năng là Wt = 10·m·h.', 'You did m × h = 2 × 8 and forgot the 10. Potential energy is PE = 10·m·h.') },
              { value: 80, feedback: q('Con lấy 10 · 8 mà quên khối lượng 2 kg.', 'You did 10 × 8 and forgot the 2 kg mass.') },
              { value: 8, feedback: q('Con dùng công thức động năng với h thay cho v. Hãy tính thế năng ở trên cao trước, rồi dùng bảo toàn cơ năng.', 'You put h into the kinetic energy formula in place of v. Work out the PE at the top first, then use conservation of energy.') },
              { value: 0, feedback: q('Ở mặt đất thế năng bằng 0, nhưng động năng thì lớn nhất. Toàn bộ thế năng ban đầu đã thành động năng.', 'On the ground the PE is 0, but the KE is at its biggest. All the PE from the top has become KE.') }
            ],
            wrongFeedback: q('Tính thế năng ở độ cao 8 m bằng Wt = 10·m·h. Bỏ qua sức cản thì khi chạm đất, toàn bộ thế năng đó thành động năng.', 'Work out the PE at 8 m with PE = 10·m·h. With no air resistance, all of it is kinetic energy when it lands.'),
            explain: q('Wt = 10 · 2 · 8 = 160 J. Khi chạm đất Wt = 0, nên Wđ = 160 J.', 'PE = 10 × 2 × 8 = 160 J. On landing PE = 0, so KE = 160 J.') },

          { id: 'p-heat', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 474\" role=\"img\" aria-label=\"Sơ đồ nối lực ma sát lớp 7 với chuyển hoá cơ năng thành nhiệt năng lớp 9\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Lớp 7: Lực ma sát</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Gr 7: Friction</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">Xoa hai tay vào nhau</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">Rub your hands together</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">Lực ma sát cản chuyển động</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"185\" font-size=\"18\">Friction opposes motion</text></g><path d=\"M200,209 L200,237 M193,228 L200,237 L207,228\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"243\" width=\"372\" height=\"217\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"22\">Chuyển hoá năng lượng</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"300\" font-size=\"18\">Energy transfer</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"24\">Cơ năng → Nhiệt năng</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"359\" font-size=\"19\">Mechanical energy → Heat</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"391\" font-size=\"22\">Tay ấm lên, tổng năng lượng bảo</text><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"419\" font-size=\"22\">toàn</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"442\" font-size=\"18\">Hands warm up; energy conserved</text></g></svg>", alt: {"vi":"Công của lực ma sát chuyển hoá cơ năng thành nhiệt năng làm hai bàn tay nóng lên.","en":"Work against friction transfers mechanical energy into thermal energy, warming the hands."} },
            prompt: q('Ở bài Lực ma sát, xoa hai tay vào nhau thì tay nóng lên. Khi bạn nhỏ trượt trên cầu trượt có ma sát, phần cơ năng mất đi đã đi đâu?',
              'In the Friction lesson, rubbing your hands made them warm. When a child goes down a slide with friction, where does the lost mechanical energy go?'),
            options: [
              { text: q('Thành nhiệt ở cầu và quần áo', 'Into heat in the slide and clothes'), correct: true,
                feedback: q('Đúng. Giống như xoa tay, ma sát làm mặt cầu trượt và quần áo nóng lên một chút. Năng lượng không mất đi mà đổi dạng.', 'Right. Like rubbing hands, friction warms the slide and clothes a little. The energy is not destroyed; it changes form.') },
              { text: q('Biến mất hoàn toàn, không còn đâu cả', 'It vanishes completely'),
                feedback: q('Năng lượng không tự mất đi. Cơ năng giảm bao nhiêu thì nhiệt tăng bấy nhiêu.', 'Energy does not just vanish. However much mechanical energy is lost, that much heat appears.') },
              { text: q('Thành thế năng ở chân cầu trượt', 'Into PE at the bottom of the slide'),
                feedback: q('Ở chân cầu h = 0 nên thế năng bằng 0. Phần mất đi đã thành nhiệt.', 'At the bottom h = 0, so the PE is 0. The lost part became heat.') }
            ],
            explain: q('Có ma sát thì cơ năng giảm, nhưng phần giảm đi biến thành nhiệt chứ không biến mất.', 'With friction the mechanical energy falls, but the lost part becomes heat; it does not disappear.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Động năng và thế năng có ở khắp nơi: trên đường, ở sân chơi, ở nhà máy thuỷ điện. Con dùng các công thức của bài để trả lời nhé.',
          'Kinetic and potential energy are everywhere: on the road, in the playground, at a hydroelectric power station. Use the formulas from this lesson to answer.'),
        questions: [
          { id: 'a-brake', type: 'mcq', kind: 'real-world',
            prompt: q('Vì sao xe chạy nhanh gấp đôi thì cần quãng đường phanh dài ra khoảng gấp bốn?', 'Why does a car going twice as fast need about four times the distance to brake?'),
            options: [
              { text: q('Vì động năng gấp bốn, phanh phải triệt tiêu hết', 'KE is four times bigger and the brakes must remove it all'), correct: true,
                feedback: q('Đúng. Lực phanh gần như không đổi, nên muốn triệt tiêu động năng gấp bốn thì xe phải đi quãng đường dài gấp bốn.', 'Right. The braking force is about the same, so removing four times the kinetic energy takes about four times the distance.') },
              { text: q('Vì khi chạy nhanh, khối lượng của xe tăng gấp bốn lần', 'When it goes fast, the car\'s mass becomes four times bigger'),
                feedback: q('Khối lượng của xe không đổi khi chạy nhanh. Động năng gấp bốn là vì trong công thức có v bình phương.', 'The car\'s mass does not change with speed. The kinetic energy is four times bigger because the speed is squared.') },
              { text: q('Vì khi xe chạy nhanh, phanh yếu đi chỉ còn một phần tư', 'At high speed the brakes get weaker, down to a quarter'),
                feedback: q('Phanh không yếu đi. Xe phải phanh lâu hơn vì có nhiều động năng hơn hẳn.', 'The brakes do not get weaker. The car brakes longer because it has much more kinetic energy.') }
            ],
            explain: q('Tốc độ gấp đôi thì động năng gấp bốn. Vì thế đi đúng tốc độ cho phép là cách giữ an toàn quan trọng.', 'Twice the speed means four times the kinetic energy. That is why keeping to the speed limit matters so much.') },

          { id: 'a-dam', type: 'mcq', kind: 'real-world',
            prompt: q('Nhà máy thuỷ điện xây đập để giữ nước ở trên cao rồi cho nước chảy xuống quay tua bin. Vì sao phải giữ nước ở trên cao?',
              'A hydroelectric power station builds a dam to hold water up high, then lets it flow down to turn turbines. Why hold the water up high?'),
            options: [
              { text: q('Nước càng cao thì thế năng càng lớn', 'The higher the water, the more PE it has'), correct: true,
                feedback: q('Đúng. Wt = 10·m·h, nên h lớn thì mỗi kg nước có nhiều thế năng hơn. Khi chảy xuống, thế năng thành động năng để quay tua bin.', 'Right. PE = 10·m·h, so a bigger h gives each kg of water more PE. Flowing down, it becomes kinetic energy that turns the turbines.') },
              { text: q('Nước ở trên cao thì lạnh hơn, chảy mạnh hơn', 'Water up high is colder, so it flows harder'),
                feedback: q('Nước lạnh hay không không liên quan. Nước chảy mạnh vì thế năng ở trên cao chuyển hoá thành động năng.', 'Coldness is not the reason. The water rushes down because its PE turns into kinetic energy.') },
              { text: q('Giữ nước đứng yên để nước có nhiều động năng', 'Keeping water still gives it more KE'),
                feedback: q('Nước đứng yên thì động năng bằng 0. Thứ nước tích được khi ở trên cao là thế năng.', 'Still water has zero kinetic energy. What the water stores up high is potential energy.') }
            ],
            explain: q('Thuỷ điện biến thế năng của nước ở trên cao thành động năng, rồi thành điện năng.', 'Hydroelectric power turns the potential energy of high water into kinetic energy, then into electricity.') },

          { id: 'a-slide', type: 'numeric', kind: 'compute',
            prompt: q('Bạn Lan nặng 30 kg trượt từ đỉnh cầu trượt cao 2 m, bắt đầu từ trạng thái đứng yên. Cầu có ma sát, nên ở chân cầu Lan chỉ có động năng 450 J. Bao nhiêu jun đã biến thành nhiệt?',
              'Lan, 30 kg, slides from rest at the top of a 2 m slide. There is friction, so at the bottom she has only 450 J of kinetic energy. How many joules became heat?'),
            answer: 150, tolerance: 0.5, unit: q('J', 'J'),
            commonErrors: [
              { value: 600, feedback: q('600 J là cơ năng ở đỉnh. Con còn phải trừ đi 450 J động năng ở chân cầu.', '600 J is the mechanical energy at the top. You still need to take away the 450 J of KE at the bottom.') },
              { value: 15, feedback: q('Nếu con chia kết quả cho 10, hãy kiểm tra đơn vị. 600 J − 450 J = 150 J, không cần đổi đơn vị.', 'If you divided by 10, check the units. Both energies are in joules, so 600 J − 450 J = 150 J.') },
              { value: 1050, feedback: q('Con cộng 600 với 450 rồi. Nhiệt là phần cơ năng mất đi, nên phải lấy 600 trừ 450.', 'You added 600 and 450. The heat is the mechanical energy lost, so take 450 away from 600.') },
              { value: 0, feedback: q('Nếu không có nhiệt thì Lan phải có đủ 600 J động năng. Lan chỉ có 450 J, nên một phần đã thành nhiệt.', 'With no heat Lan would have all 600 J as kinetic energy. She has only 450 J, so some became heat.') }
            ],
            wrongFeedback: q('Tính cơ năng ở đỉnh: Wt = 10·m·h. Ở chân cầu Wt = 0. Phần thiếu so với 450 J động năng là nhiệt.', 'Work out the energy at the top: PE = 10·m·h. At the bottom PE = 0. Whatever is missing from the 450 J of KE is heat.'),
            explain: q('Ở đỉnh W = 10 · 30 · 2 = 600 J. Ở chân cầu W = 450 J. Nhiệt = 600 − 450 = 150 J.', 'At the top W = 10 × 30 × 2 = 600 J. At the bottom W = 450 J. Heat = 600 − 450 = 150 J.') },

          { id: 'a-kmh', type: 'mcq', kind: 'connect',
            prompt: q('Ở bài Tốc độ, con đã đổi km/h ra m/s. Ô tô 1000 kg chạy 36 km/h có động năng bao nhiêu?', 'In the Speed lesson you changed km/h into m/s. What is the kinetic energy of a 1000 kg car at 36 km/h?'),
            options: [
              { text: q('648 000 J', '648 000 J'),
                feedback: q('Con dùng v = 36 mà chưa đổi ra m/s. 36 km/h = 36 000 m : 3600 s = 10 m/s.', 'You used v = 36 without changing it into m/s. 36 km/h = 36 000 m / 3600 s = 10 m/s.') },
              { text: q('50 000 J', '50 000 J'), correct: true,
                feedback: q('Đúng. 36 km/h = 10 m/s, nên Wđ = ½ · 1000 · 10² = 50 000 J.', 'Right. 36 km/h = 10 m/s, so KE = ½ × 1000 × 10² = 50 000 J.') },
              { text: q('18 000 J', '18 000 J'),
                feedback: q('Con lấy ½ · 1000 · 36 là vừa chưa đổi đơn vị, vừa quên bình phương tốc độ.', 'You did ½ × 1000 × 36: the speed is not in m/s and it is not squared.') }
            ],
            explain: q('Trước khi tính Wđ = ½·m·v², đổi tốc độ ra m/s (chia km/h cho 3,6).', 'Before using KE = ½·m·v², change the speed into m/s (divide km/h by 3.6).') },

          { id: 'a-swing', type: 'mcq', kind: 'real-world',
            prompt: q('Con ngồi trên xích đu, không ai đẩy. Xích đu đung đưa thấp dần rồi dừng hẳn. Vì sao?', 'You sit on a swing and nobody pushes. It swings lower and lower, then stops. Why?'),
            options: [
              { text: q('Ma sát, sức cản biến cơ năng thành nhiệt', 'Friction and drag turn W into heat'), correct: true,
                feedback: q('Đúng. Ở trục xích đu có ma sát, không khí cũng cản lại. Mỗi lần đung đưa, một ít cơ năng thành nhiệt nên xích đu lên thấp dần.', 'Right. The swing\'s pivot has friction and the air pushes back. Every swing turns a little W into heat, so it goes lower each time.') },
              { text: q('Thế năng tự mất dần theo thời gian', 'PE wears away by itself over time'),
                feedback: q('Thế năng không tự mất. Năng lượng chỉ đổi dạng, ở đây là thành nhiệt do ma sát và sức cản.', 'PE does not wear away on its own. Energy only changes form; here it becomes heat through friction and drag.') },
              { text: q('Trọng lượng người ngồi tăng dần lên', 'The rider\'s weight slowly grows'),
                feedback: q('Trọng lượng của con không đổi khi ngồi xích đu. Xích đu dừng vì cơ năng chuyển dần thành nhiệt.', 'Your weight does not change on a swing. It stops because its mechanical energy slowly turns into heat.') }
            ],
            explain: q('Trong thực tế luôn có ma sát và sức cản, nên cơ năng giảm dần. Muốn xích đu đung đưa mãi thì phải đẩy thêm để bổ sung năng lượng.', 'Real life always has friction and drag, so mechanical energy runs down. To keep a swing going, someone must add energy.') }
        ],
        mission: q('Con làm cùng bố mẹ nhé. Đứng trên sàn, thả một quả bóng mềm từ độ cao ngang vai xuống sàn cứng. Nhờ bố mẹ dán băng dính đánh dấu lên tường chỗ thả và chỗ bóng nảy lên cao nhất. Bóng có nảy lại tới chỗ thả không? Con giải thích bằng cơ năng và nhiệt.',
          'Do this with a parent. Standing on the floor, drop a soft ball from shoulder height onto a hard floor. Ask your parent to mark on the wall, with tape, where you let go and the highest point of the bounce. Does the ball come back up to where you let go? Explain using mechanical energy and heat.')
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
  "q": "p-swing-up",
  "img": "classroom-pendulum",
  "h": 225,
  "alt": {
   "vi": "Một con lắc đơn thí nghiệm gồm quả cầu kim loại nhỏ treo bằng sợi dây mảnh trên giá gỗ, đang được kéo lệch sang một bên.",
   "en": "A simple pendulum with a small silver metal ball hanging on a thin string from a wooden lab stand, pulled gently to one side."
  }
 },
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
