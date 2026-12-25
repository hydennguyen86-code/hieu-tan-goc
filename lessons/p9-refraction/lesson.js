/* [Opus] p9-refraction - Khúc xạ ánh sáng / Refraction of light (KHTN 9, Chương II Ánh sáng).
 * All words and figures are original. Every ray is computed with the widget model: n1 sin i = n2 sin r, angles from the NORMAL.
 * Each drawn ray is a <line class="ray" data-kind="incident|refracted" data-deg data-n1 data-n2>.
 * Indices (light of wavelength 589 nm, 20 °C): fresh water 1.333, crown glass 1.52, flint glass 1.66, glycerine 1.473, diamond 2.419,
 *   ice (0 °C) 1.309, air (0 °C, 1 atm) 1.000293; c = 2.998 x 10^8 m/s. The lesson rounds them to 1.33, 1.52, 1.66, 1.47, 2.42, 1.31, 1.
 *   Source: OpenStax, University Physics Volume 3, section 1.1 "The Propagation of Light", Table 1.1,
 *   https://openstax.org/books/university-physics-volume-3/pages/1-1-the-propagation-of-light, read 2026-12-25.
 *   Speeds: 300 000 / 1.333 = 225 000 km/s; 300 000 / 1.52 = 197 000 km/s (rounded).
 *   "Giả sử" values, not data of one real material: blocks X and Y (p-glass), clear plastic (p-index), glass n = 1.6 (angle question).
 * The image of a point under water lies on the backward extension of the ray into the eye, on the vertical through the point;
 *   straight from above its depth is d / n (model.apparentPoint, model.apparentDepth).
 * The idea of raising the angle of incidence step by step comes from PhET Interactive Simulations "Bending Light", University of
 *   Colorado Boulder, CC BY-NC 4.0, https://phet.colorado.edu (idea only, 12/12/2026).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, ARC = KL.svg.arcPath, polar = KL.svg.polar;
  var M = KL.widgets['p9-refraction/ray-table'].model;
  var INK = '#0f172a', RED = '#b91c1c', BLUE = '#1d4ed8', GREY = '#64748b', ORANGE = '#c2410c', PURPLE = '#7c3aed', TEAL = '#0f766e', BROWN = '#92400e', LAMP = '#d97706';
  var WATER = '#cfe8fc', GLASS = '#d5f5ef', NW = 1.33, NG = 1.52;

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function o(vi, en, fvi, fen, ok) { var x = { text: q(vi, en), feedback: q(fvi, fen) }; if (ok) x.correct = true; return x; }
  function f(v) { return Math.round(v * 100) / 100; }
  function pt(x, y) { return { x: x, y: y }; }

  /* ---------- picture kit ---------- */
  function lab(x, y, vi, en, fill, anchor, size) { return T(f(x), f(y), vi, en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor, size) { return lab(x, y, s, s, fill, anchor, size); }
  function line(a, b, color, w, extra) { return '<line x1="' + f(a.x) + '" y1="' + f(a.y) + '" x2="' + f(b.x) + '" y2="' + f(b.y) + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (extra || '') + '/>'; }
  function dash(a, b, color, w, extra) { return line(a, b, color, w || 3, ' stroke-dasharray="8 7"' + (extra || '')); }
  function head(a, b, color, at) {
    var u = Math.atan2(b.y - a.y, b.x - a.x), k = at || 0.55, x = a.x + (b.x - a.x) * k, y = a.y + (b.y - a.y) * k;
    return '<polygon points="' + [[12, 0], [-6, 9], [-6, -9]].map(function (p) { return f(x + p[0] * Math.cos(u) - p[1] * Math.sin(u)) + ',' + f(y + p[0] * Math.sin(u) + p[1] * Math.cos(u)); }).join(' ') + '" fill="' + color + '"/>';
  }
  function go(a, b, color, w, at, extra) { return line(a, b, color, w || 5, extra) + head(a, b, color, at); }
  function arc(I, r, a0, a1, color) { return '<path d="' + ARC(I.x, I.y, r, a0, a1) + '" fill="none" stroke="' + color + '" stroke-width="3.5"/>'; }
  function dot(p, r, color) { return '<circle cx="' + f(p.x) + '" cy="' + f(p.y) + '" r="' + (r || 5) + '" fill="' + (color || INK) + '"/>'; }
  function box(x, y, w, h, fill, stroke, rx) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="3"' : '') + '/>'; }
  function below(y, h, fill, x, w) { return box(x || 0, y, w || 400, h - y, fill || WATER) + line(pt(x || 0, y), pt((x || 0) + (w || 400), y), '#334155', 3); }
  function normal(x, y0, y1) { return dash(pt(x, y0), pt(x, y1), '#475569', 2.5, ' class="normal"'); }
  function data(kind, deg, n1, n2) { return ' class="ray" data-kind="' + kind + '" data-deg="' + Math.round(deg * 1000) / 1000 + '" data-n1="' + n1 + '" data-n2="' + n2 + '"'; }
  /** Incident + refracted ray at I, level boundary. o: i, n1, n2, up (light from below), la, lb, cIn, cOut, w, arcs */
  function pair(I, k) {
    var r = M.refract(k.i, k.n1, k.n2), A = M.rayPoint(I.x, I.y, k.la || 105, k.i, k.up ? 'down' : 'up', 'left'), B = M.rayPoint(I.x, I.y, k.lb || 105, r, k.up ? 'up' : 'down', 'right');
    var s = go(A, I, k.cIn || RED, k.w, 0.5, data('incident', k.i, k.n1, k.n2)) + go(I, B, k.cOut || BLUE, k.w, 0.66, data('refracted', r, k.n1, k.n2));
    if (k.arcs) s += k.up ? arc(I, 44, 270 - k.i, 270, RED) + arc(I, 36, 90 - r, 90, BLUE) : arc(I, 44, 90, 90 + k.i, RED) + arc(I, 36, 270, 270 + r, BLUE);
    return s;
  }
  function eye(x, y, flip) {
    var k = flip ? -1 : 1;
    return '<path d="M' + (x - 24 * k) + ',' + y + ' Q' + x + ',' + (y - 20) + ' ' + (x + 24 * k) + ',' + y + ' Q' + x + ',' + (y + 20) + ' ' + (x - 24 * k) + ',' + y + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + dot(pt(x + 7 * k, y), 7.5, BLUE);
  }
  /** A torch whose front is at p, shining along the angle deg on the screen. */
  function torch(p, deg) {
    return '<g transform="translate(' + f(p.x) + ' ' + f(p.y) + ') rotate(' + f(deg) + ')"><rect x="-52" y="-9" width="38" height="18" rx="4" fill="#334155"/><path d="M-16,-9 L0,-15 L0,15 L-16,9 Z" fill="#475569"/><rect x="-2" y="-15" width="4" height="30" fill="#fde68a" stroke="' + LAMP + '" stroke-width="1.5"/></g>';
  }
  function coin(p, ghost) { return '<rect x="' + f(p.x - 18) + '" y="' + f(p.y - 4) + '" width="36" height="8" rx="3" fill="' + (ghost ? 'none' : '#f59e0b') + '" stroke="' + (ghost ? PURPLE : BROWN) + '" stroke-width="' + (ghost ? 3 : 2) + '"' + (ghost ? ' stroke-dasharray="5 4"' : '') + '/>'; }

  /* ---------- the coin in a bowl: the rim hides the coin when the bowl is empty; the bent ray clears the rim when it is full ---------- */
  var EYE = pt(34, 80), RL = pt(100, 104), RR = pt(340, 104), BL = pt(130, 200), BR = pt(310, 200), COIN = pt(242, 192), YS = 112;
  var COIN_P = M.surfacePoint(COIN, EYE, YS, NW), COIN_IMG = M.apparentPoint(COIN, EYE, YS, NW);
  function bowl(full) {
    var k = (YS - RL.y) / (BL.y - RL.y), xl = RL.x + (BL.x - RL.x) * k, xr = RR.x + (BR.x - RR.x) * k, s = '';
    if (full) s = '<polygon points="' + f(xl) + ',' + YS + ' ' + f(xr) + ',' + YS + ' ' + BR.x + ',' + BR.y + ' ' + BL.x + ',' + BL.y + '" fill="' + WATER + '"/>' + line(pt(xl, YS), pt(xr, YS), '#3b82f6', 3);
    return s + '<path d="M' + RL.x + ',' + RL.y + ' L' + BL.x + ',' + BL.y + ' L' + BR.x + ',' + BR.y + ' L' + RR.x + ',' + RR.y + '" fill="none" stroke="#78350f" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>' + coin(pt(COIN.x, COIN.y + 1));
  }
  var TO_EYE = pt(EYE.x + 22, COIN_P.y + (EYE.y - COIN_P.y) * (COIN_P.x - EYE.x - 22) / (COIN_P.x - EYE.x));
  var COIN_RAY = go(COIN, COIN_P, ORANGE, 4) + go(COIN_P, TO_EYE, ORANGE, 4, 0.5);

  var figHook = (function () {
    /* the line eye -> near rim, carried on to the far wall: it passes above the bottom, so the coin is hidden */
    var d = pt(RL.x - EYE.x, RL.y - EYE.y), w = pt(BR.x - RR.x, BR.y - RR.y), t = ((RR.x - EYE.x) * w.y - (RR.y - EYE.y) * w.x) / (d.x * w.y - d.y * w.x);
    var jug = '<path d="M312,22 L366,22 L360,74 L318,74 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/><path d="M312,26 L296,34" stroke="' + INK + '" stroke-width="3"/><path d="M366,32 Q384,42 364,60" fill="none" stroke="' + INK + '" stroke-width="3"/>' +
      [52, 70, 88].map(function (y) { return '<ellipse cx="292" cy="' + y + '" rx="3" ry="5" fill="#3b82f6"/>'; }).join('');
    return card(bowl(false) + dash(EYE, pt(EYE.x + t * d.x, EYE.y + t * d.y), GREY, 2.5) + eye(EYE.x, EYE.y) + jug + same(188, 184, '?', RED, 'middle', 30) + lab(200, 236, 'Rót nước vào thì sao?', 'What if water is poured in?'), 270);
  })();

  /* ---------- chain A ---------- */
  var picAir = card(torch(pt(92, 90), 0) + go(pt(96, 90), pt(326, 90), LAMP, 6) + box(330, 36, 16, 112, '#e2e8f0', GREY) + lab(200, 188, 'không khí: đi thẳng', 'air: straight on'), 224);
  var picBend = card(below(125, 256) + dash(pt(200, 125), M.rayPoint(200, 125, 104, 45, 'down', 'right'), '#94a3b8', 3) + pair(pt(200, 125), { i: 45, n1: 1, n2: NW, la: 96, lb: 120, cIn: LAMP, cOut: LAMP, w: 6 }) +
    torch(M.rayPoint(200, 125, 98, 45, 'up', 'left'), 45) + lab(388, 32, 'không khí', 'air', INK, 'end') + lab(16, 222, 'nước', 'water', INK, 'start'), 256);
  var picPerp = card(below(125, 256) + go(pt(200, 66), pt(200, 125), LAMP, 6, 0.5, data('incident', 0, 1, NW)) + go(pt(200, 125), pt(200, 238), LAMP, 6, 0.6, data('refracted', 0, 1, NW)) + torch(pt(200, 66), 90) +
    lab(388, 32, 'không khí', 'air', INK, 'end') + lab(16, 222, 'nước', 'water', INK, 'start') + same(120, 100, 'i = 0°', RED) + same(280, 190, 'r = 0°', BLUE), 256);

  /* ---------- chain B ---------- */
  var I0 = pt(200, 135);
  var picNames = card(below(135, 290) + normal(200, 58, 276) + pair(I0, { i: 45, n1: 1, n2: NW }) + dot(I0, 6) + lab(200, 26, 'pháp tuyến', 'normal') + lab(16, 34, 'tia tới', 'incident ray', RED, 'start') +
    lab(384, 246, 'tia khúc xạ', 'refracted ray', BLUE, 'end') + same(222, 122, 'I', INK) + lab(16, 170, 'mặt nước', 'water surface', INK, 'start'), 290);
  function anglePic(extra) { return below(135, 262) + normal(200, 12, 250) + pair(I0, { i: 45, n1: 1, n2: NW, arcs: true }) + dot(I0) + (extra || ''); }
  var picAngles = card(anglePic(same(16, 34, 'i = 45°', RED, 'start') + same(16, 236, 'r ≈ 32°', BLUE, 'start')), 262);
  var COMPARE = [[20, PURPLE], [45, RED], [70, TEAL]];
  var picCompare = card(below(135, 262) + normal(200, 12, 250) + COMPARE.map(function (k) { return pair(I0, { i: k[0], n1: 1, n2: NW, cIn: k[1], cOut: k[1], w: 4, la: 112, lb: 112 }); }).join('') + dot(I0) +
    same(320, 30, 'i → r') + COMPARE.map(function (k, j) { var s = k[0] + '° → ' + Math.round(M.refract(k[0], 1, NW)) + '°'; return same(320, 58 + j * 28, s, k[1]); }).join(''), 262);
  var picReverse = card(below(135, 262) + normal(200, 12, 250) + pair(I0, { i: M.refract(45, 1, NW), n1: NW, n2: 1, up: true, arcs: true }) + dot(I0) + same(16, 236, 'i ≈ 32°', RED, 'start') + same(388, 34, 'r = 45°', BLUE, 'end') +
    lab(16, 34, 'không khí', 'air', INK, 'start') + lab(388, 214, 'nước', 'water', INK, 'end'), 262);
  /* Check c-surface: 50 deg with the SURFACE, so i = 40 */
  var figSurface = card(below(135, 262) + normal(200, 12, 250) + pair(I0, { i: 40, n1: 1, n2: NW }) + arc(I0, 62, 130, 180, GREY) + dot(I0) + same(110, 104, '50°', GREY) + same(222, 60, 'i = ?', RED, 'start') + lab(388, 214, 'nước', 'water', INK, 'end'), 262);

  /* ---------- chain C ---------- */
  /* bars to scale: 1.2 px for 1 000 km/s */
  var picSpeed = card([['không khí: 300 000 km/s', 'air: 300,000 km/s', 300000, '#94a3b8'], ['nước: 225 000 km/s', 'water: 225,000 km/s', 225000, '#3b82f6'], ['thuỷ tinh: 197 000 km/s', 'glass: 197,000 km/s', 197000, TEAL]].map(function (r, k) {
    return lab(20, 34 + k * 88, r[0], r[1], INK, 'start') + '<rect class="speed-bar" data-kms="' + r[2] + '" x="20" y="' + (70 + k * 88) + '" width="' + f(r[2] / 1000 * 1.2) + '" height="18" rx="6" fill="' + r[3] + '"/>';
  }).join(''), 282);
  /* a toy cart rolls at a slant onto a carpet: the wheel that touches the carpet first slows down, the cart turns towards the normal */
  var picCart = (function () {
    var I = pt(200, 120), r = M.refract(45, 1, NW), half = 28;
    function cart(c, dir, slow) {   // dir: direction of travel, degrees from straight down, towards the right; slow: how many wheels are on the carpet
      var u = dir * Math.PI / 180, ax = pt(Math.cos(u), -Math.sin(u)), L = pt(c.x - ax.x * half, c.y - ax.y * half), R = pt(c.x + ax.x * half, c.y + ax.y * half);
      function wheel(p, on) { return '<g transform="translate(' + f(p.x) + ' ' + f(p.y) + ') rotate(' + f(-dir) + ')"><rect x="-8" y="-13" width="16" height="26" rx="5" fill="' + (on ? '#ea580c' : '#334155') + '"/></g>'; }
      return line(L, R, '#334155', 5) + wheel(L, slow > 0) + wheel(R, slow > 1);
    }
    var A = M.rayPoint(200, 120, 128, 45, 'up', 'left'), B = M.rayPoint(200, 120, 118, r, 'down', 'right');
    return card(below(120, 254, '#bbf7d0') + normal(200, 14, 242) + dash(A, I, GREY, 3) + dash(I, B, GREY, 3) + cart(M.rayPoint(200, 120, 84, 45, 'up', 'left'), 45, 0) + cart(I, (45 + r) / 2, 1) + cart(M.rayPoint(200, 120, 84, r, 'down', 'right'), r, 2) +
      lab(388, 34, 'sàn: nhanh', 'floor: fast', INK, 'end') + lab(16, 218, 'thảm: chậm', 'carpet: slow', INK, 'start'), 254);
  })();
  var picIndex = card(same(200, 44, 'n = c / v', INK, 'middle', 32) + [['#e2e8f0', 'không khí: n ≈ 1', 'air: n ≈ 1'], [WATER, 'nước: n ≈ 1,33', 'water: n ≈ 1.33'], [GLASS, 'thuỷ tinh: n ≈ 1,52', 'glass: n ≈ 1.52']].map(function (r, k) {
    return box(40, 74 + k * 62, 40, 40, r[0], GREY, 8) + lab(98, 96 + k * 62, r[1], r[2], INK, 'start');
  }).join(''), 262);
  var picRatio = card(same(70, 38, 'i', RED) + same(180, 38, 'r', BLUE) + same(298, 38, 'sin i / sin r') + line(pt(24, 54), pt(376, 54), '#94a3b8', 2.5) + [20, 45, 70].map(function (i, k) {
    var r = M.refract(i, 1, NW), y = 86 + k * 58, a = M.num(r, 1, true), b = M.num(M.ratio(i, r), 2, true);
    return same(70, y, i + '°', RED) + lab(180, y, a.vi + '°', a.en + '°', BLUE) + lab(298, y, b.vi, b.en);
  }).join(''), 240);
  function frac(x, y, a, b) { return same(x, y - 10, a) + line(pt(x - 36, y), pt(x + 36, y), INK, 3) + same(x, y + 24, b); }
  var picLaw = card(below(135, 270, '#dbeafe', 14, 190) + normal(108, 22, 254) + pair(pt(108, 135), { i: 45, n1: 1, n2: NW, arcs: true, la: 88, lb: 100 }) + dot(pt(108, 135)) +
    frac(272, 92, 'sin i', 'sin r') + same(318, 100, '= n', INK, 'start') + lab(300, 184, 'từ không khí', 'from air') + lab(300, 234, 'vào chất có n', 'into index n'), 270);
  var picRelative = card(box(14, 14, 190, 116, '#f1f5f9') + below(130, 256, '#dbeafe', 14, 190) + normal(108, 22, 246) + pair(pt(108, 130), { i: 50, n1: NW, n2: NG, la: 82, lb: 82 }) + dot(pt(108, 130)) + same(180, 42, 'n1') + same(40, 240, 'n2') +
    frac(250, 116, 'sin i', 'sin r') + same(306, 124, '=') + frac(356, 116, 'n2', 'n1'), 268);

  /* ---------- chain D ---------- */
  var picCoinRay = card(bowl(true) + dash(pt(COIN_P.x, YS - 52), pt(COIN_P.x, YS + 46), '#475569', 2.5) + COIN_RAY + eye(EYE.x, EYE.y) + lab(COIN.x, 232, 'đồng xu', 'coin', BROWN) + lab(388, 34, 'lệch xa pháp tuyến', 'away from the normal', ORANGE, 'end'), 268);
  var picCoinImage = card(bowl(true) + COIN_RAY + dash(COIN_P, COIN_IMG, PURPLE, 3) + coin(COIN_IMG, true) + eye(EYE.x, EYE.y) + lab(388, 34, 'chỗ mắt thấy', 'where it seems to be', PURPLE, 'end') + line(pt(318, 66), pt(COIN_IMG.x + 24, COIN_IMG.y - 6), PURPLE, 2) + lab(COIN.x, 232, 'chỗ thật', 'where it really is', BROWN), 268);
  /* a straight chopstick in a tank, seen from the upper right: each point under water seems higher (on the vertical through it) */
  var SEYE = pt(368, 52), TY = 120, SU = pt(Math.sin(35 * Math.PI / 180), Math.cos(35 * Math.PI / 180)), STOP = pt(70, 30), SA = pt(70 + SU.x * 90 / SU.y, TY), SB = pt(SA.x + SU.x * 110, TY + SU.y * 110);
  var SIMG = M.apparentPoint(SB, SEYE, TY, NW), SP = M.surfacePoint(SB, SEYE, TY, NW);
  var picStick = card(box(30, TY, 300, 226 - TY, WATER) + '<path d="M30,60 L30,226 L330,226 L330,60" fill="none" stroke="#94a3b8" stroke-width="4"/>' + line(pt(30, TY), pt(330, TY), '#3b82f6', 3) +
    line(SA, SB, '#b45309', 9, ' class="stick-real" opacity="0.3" stroke-dasharray="10 9"') + line(STOP, SA, '#b45309', 9) + line(SA, SIMG, '#b45309', 9, ' class="stick-image"') +
    go(SB, SP, ORANGE, 3) + go(SP, pt(SEYE.x - 20, SP.y + (SEYE.y - SP.y) * (SEYE.x - 20 - SP.x) / (SEYE.x - SP.x)), ORANGE, 3, 0.5) + dash(SP, SIMG, PURPLE, 2.5) + eye(SEYE.x, SEYE.y, true) + lab(200, 256, 'nét mờ: chỗ thật', 'faint: where it really is'), 290);
  /* a basin 12 cm deep, looked at from straight above: 12 px for 1 cm */
  var picDepth = (function () {
    var top = 80, k = 12, real = top + 12 * k, seen = top + M.apparentDepth(12, NW) * k;
    function dim(x, y1, color) { return line(pt(x, top), pt(x, y1), color, 3) + line(pt(x - 6, top), pt(x + 6, top), color, 3) + line(pt(x - 6, y1), pt(x + 6, y1), color, 3); }
    return card(box(20, top, 120, real - top, WATER) + line(pt(20, top), pt(140, top), '#3b82f6', 3) + '<path d="M20,62 L20,' + real + ' L140,' + real + ' L140,62" fill="none" stroke="' + GREY + '" stroke-width="5"/>' +
      line(pt(26, seen), pt(134, seen), PURPLE, 3, ' stroke-dasharray="8 6" class="seen-bottom" data-cm="' + f(M.apparentDepth(12, NW)) + '"') + eye(80, 32) + go(pt(80, real - 4), pt(80, 54), ORANGE, 4) +
      dim(162, real, BLUE) + dim(188, seen, PURPLE) + lab(206, 126, 'trông: ≈ 9 cm', 'looks: ≈ 9 cm', PURPLE, 'start') + lab(162, 256, 'thật: 12 cm', 'real: 12 cm', BLUE, 'start'), 288);
  })();

  /* ---------- summary map: question -> compare the indices -> three cases -> what the eye sees ---------- */
  var figMap = (function () {
    function down(y) { return go(pt(200, y), pt(200, y + 26), GREY, 4, 0.7); }
    function row(y, art, a, b, c, color) {
      return box(12, y, 376, 152, '#ffffff', color, 14) + art + lab(172, y + 34, a[0], a[1], INK, 'start') + same(172, y + 87, b, color, 'start', 24) + lab(172, y + 114, c[0], c[1], INK, 'start');
    }
    function art(y, n1, n2, i) {
      var I = pt(90, y + 73), s = box(24, y + 12, 132, 61, n1 > n2 ? WATER : '#f1f5f9') + box(24, y + 73, 132, 61, n1 > n2 ? '#f1f5f9' : WATER) + line(pt(24, y + 73), pt(156, y + 73), '#334155', 2.5) + normal(90, y + 16, y + 130);
      return i ? s + pair(I, { i: i, n1: n1, n2: n2, la: 58, lb: 58 }) : s + go(pt(90, y + 16), I, RED, 5, 0.5, data('incident', 0, n1, n2)) + go(I, pt(90, y + 130), BLUE, 5, 0.6, data('refracted', 0, n1, n2));
    }
    var s = box(12, 10, 376, 66, '#dbeafe', BLUE, 16) + lab(200, 38, 'Tia sáng gãy về phía nào?', 'Which way does the ray bend?', '#1e3a8a') + down(80);
    s += lab(200, 136, 'So chiết suất hai bên', 'Compare the two indices') + same(200, 190, 'sin i / sin r = n2 / n1') + down(202);
    s += row(236, art(236, 1, NW, 45), ['n2 lớn hơn n1', 'n2 larger than n1'], 'r < i', ['gần pháp tuyến', 'toward normal'], BLUE);
    s += row(396, art(396, NW, 1, 32), ['n2 nhỏ hơn n1', 'n2 smaller than n1'], 'r > i', ['xa pháp tuyến', 'away from normal'], RED);
    s += row(556, art(556, 1, NW, 0), ['chiếu vuông góc', 'straight in'], 'i = r = 0°', ['không gãy', 'no bending'], TEAL);
    s += down(714) + lab(200, 768, 'Nước ra không khí, tới mắt', 'From water into air, to the eye') + '<g transform="translate(0 756)">' + bowl(true) + COIN_RAY + dash(COIN_P, COIN_IMG, PURPLE, 3) + coin(COIN_IMG, true) + eye(EYE.x, EYE.y) + '</g>' + lab(200, 994, 'ảnh cao hơn vật thật', 'image above the real thing', PURPLE);
    return '<svg viewBox="0 0 400 1030" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="1030" fill="#f8fafc"/>' + s + '</svg>';
  })();

  /* ---------- pictures of the questions (never the answer) ---------- */
  /* p-measure: glass face tilted 20 deg; true i = 40, r = 25.0 from the true normal; Minh's "normal" is upright */
  var figTilt = (function () {
    var I = pt(200, 140), t = Math.tan(20 * Math.PI / 180), r = M.refract(40, 1, NG);
    var A = polar(I.x, I.y, 118, 150), B = polar(I.x, I.y, 118, 290 + r);
    return card('<polygon class="block" points="0,' + f(140 + 200 * t) + ' 400,' + f(140 - 200 * t) + ' 400,270 0,270" fill="' + GLASS + '"/>' + line(pt(0, 140 + 200 * t), pt(400, 140 - 200 * t), '#334155', 3, ' class="face"') +
      dash(pt(200, 16), pt(200, 256), '#475569', 2.5, ' class="minh"') + go(A, I, RED, 5, 0.5, ' class="tilted" data-kind="incident"') + go(I, B, BLUE, 5, 0.66, ' class="tilted" data-kind="refracted"') +
      arc(I, 46, 90, 150, RED) + arc(I, 38, 270, 290 + r, BLUE) + dot(I) + same(164, 76, 'i', RED) + same(224, 216, 'r', BLUE) + lab(16, 34, 'không khí', 'air', INK, 'start') + lab(16, 240, 'thuỷ tinh', 'glass', INK, 'start'), 270);
  })();
  /* p-perp: half cylinder of glass, the ray aims at the centre O */
  var figHalf = (function () {
    var O = pt(236, 130), A = polar(O.x, O.y, 200, 155), F = polar(O.x, O.y, 100, 155);
    return card('<path class="half" d="M236,30 A100,100 0 0 0 236,230 Z" fill="' + GLASS + '" stroke="' + TEAL + '" stroke-width="3"/>' + go(A, F, RED, 5, 0.5, ' class="aim"') + dot(O, 6) + same(260, 138, 'O') + same(182, 130, '?', ORANGE, 'middle', 30) + line(pt(254, 58), pt(212, 66), INK, 2) + lab(388, 64, 'thuỷ tinh', 'glass', INK, 'end') + lab(16, 236, 'không khí', 'air', INK, 'start'), 270);
  })();
  var figBlocks = card(below(120, 270, GLASS, 14, 178) + below(120, 270, '#e0e7ff', 208, 178) + normal(103, 16, 214) + normal(297, 16, 214) + pair(pt(103, 120), { i: 50, n1: 1, n2: 1.33, la: 92, lb: 92 }) + pair(pt(297, 120), { i: 50, n1: 1, n2: 1.66, la: 92, lb: 92 }) +
    lab(103, 238, 'khối X', 'block X') + lab(297, 238, 'khối Y', 'block Y'), 270);
  /* p-reverse: 1 = the true path, 2 = straight, 3 = bends at the mirror point of 1 */
  var FE = pt(52, 40), FF = pt(330, 236), FP = M.surfacePoint(FF, FE, 140, NW), FS = FE.x + (FF.x - FE.x) * 100 / 196, FQ = pt(2 * FS - FP.x, 140);
  var figFish = card(below(140, 290) + go(FF, FP, RED, 4, 0.55, ' class="way" data-way="1"') + go(FP, FE, RED, 4, 0.5, ' class="way" data-way="1"') + dash(FF, FE, INK, 3, ' class="way" data-way="2"') + line(FF, FQ, PURPLE, 3.5, ' class="way" data-way="3" stroke-dasharray="1 8"') + line(FQ, FE, PURPLE, 3.5, ' class="way" data-way="3" stroke-dasharray="1 8"') +
    eye(FE.x - 6, FE.y) + '<ellipse cx="350" cy="236" rx="26" ry="14" fill="#fb923c"/><polygon points="372,236 390,222 390,250" fill="#fb923c"/>' + dot(pt(336, 233), 3.5) + [[FP.x, '1', RED], [FS, '2', INK], [FQ.x, '3', PURPLE]].map(function (k) { return box(k[0] - 15, 125, 30, 30, '#ffffff', k[2], 8) + same(k[0], 147, k[1], k[2]); }).join('') + lab(16, 256, 'nước', 'water', INK, 'start'), 290);
  /* the angle question: the old pair faint, the new incident ray bold, its refracted ray not drawn */
  var figRaise = card(below(130, 262, GLASS) + normal(200, 12, 250) + line(M.rayPoint(200, 130, 100, 35, 'up', 'left'), pt(200, 130), '#94a3b8', 4, data('incident', 35, 1, 1.6)) + line(pt(200, 130), M.rayPoint(200, 130, 105, M.refract(35, 1, 1.6), 'down', 'right'), '#94a3b8', 4, data('refracted', M.refract(35, 1, 1.6), 1, 1.6)) +
    go(M.rayPoint(200, 130, 130, 70, 'up', 'left'), pt(200, 130), RED, 5, 0.5, ' class="ray-new" data-deg="70"') + dot(pt(200, 130)) + same(104, 34, '35°', GREY) + same(44, 72, '70°', RED) + same(284, 206, 'r = ?', BLUE, 'start') + lab(16, 214, 'thuỷ tinh', 'glass', INK, 'start'), 262);
  /* a-pool: camera above a tank 2 m deep */
  var figTank = card(box(40, 100, 180, 140, WATER) + line(pt(40, 100), pt(220, 100), '#3b82f6', 3) + '<path d="M40,80 L40,240 L220,240 L220,80" fill="none" stroke="' + GREY + '" stroke-width="5"/>' + box(104, 20, 52, 30, '#334155', null, 6) + box(118, 50, 24, 12, '#0f172a') +
    dash(pt(130, 68), pt(130, 230), ORANGE, 3) + line(pt(250, 100), pt(250, 240), BLUE, 3) + line(pt(243, 100), pt(257, 100), BLUE, 3) + line(pt(243, 240), pt(257, 240), BLUE, 3) + same(270, 178, '2 m', BLUE, 'start') + lab(176, 38, 'máy ảnh', 'camera', INK, 'start'), 262);
  /* a-pebble: only the place where the eye sees the pebble is marked */
  var PE = pt(40, 44), PB = pt(270, 214), PIMG = M.apparentPoint(PB, PE, 110, NW), PP = M.surfacePoint(PB, PE, 110, NW);
  var figPebble = card('<polygon points="96,110 344,110 326,224 114,224" fill="' + WATER + '"/>' + '<path d="M90,84 L114,224 L326,224 L350,84" fill="none" stroke="' + GREY + '" stroke-width="5" stroke-linejoin="round"/>' + line(pt(95, 110), pt(345, 110), '#3b82f6', 3) + dash(pt(PE.x + 22, PE.y + 22 * (PP.y - PE.y) / (PP.x - PE.x)), pt(PIMG.x - 13, PIMG.y - 13 * (PP.y - PE.y) / (PP.x - PE.x)), GREY, 3) +
    '<ellipse class="seen-pebble" cx="' + f(PIMG.x) + '" cy="' + f(PIMG.y) + '" rx="13" ry="9" fill="#e2e8f0" stroke="' + PURPLE + '" stroke-width="3" stroke-dasharray="5 4"/>' + eye(PE.x, PE.y) + lab(384, 34, 'chỗ con thấy', 'where you see it', PURPLE, 'end') + line(pt(312, 64), pt(PIMG.x + 9, PIMG.y - 12), PURPLE, 2), 244);

  KL.registerLesson({
    id: 'p9-refraction',
    version: 6,
    minutes: 35,
    summary: q('Đồng xu khuất sau thành bát bỗng hiện ra khi rót nước vào. Ánh sáng đã đi đường nào?', 'A coin hidden by the side of a bowl comes into view when water is poured in. Which way did the light go?'),

    terms: [
      q('hiện tượng khúc xạ ánh sáng', 'refraction of light'),
      q('mặt phân cách', 'boundary (between two materials)'),
      q('tia tới', 'incident ray'),
      q('tia khúc xạ', 'refracted ray'),
      q('điểm tới', 'point of incidence'),
      { vi: 'pháp tuyến', en: 'normal', note: q('đường vuông góc với mặt phân cách tại điểm tới', 'the line at right angles to the boundary at the point of incidence') },
      q('góc tới (i)', 'angle of incidence (i)'),
      q('góc khúc xạ (r)', 'angle of refraction (r)'),
      q('mặt phẳng tới', 'plane of incidence'),
      { vi: 'chiết suất', en: 'refractive index', note: q('n = c/v: tốc độ ánh sáng trong chân không chia cho tốc độ trong môi trường', 'n = c/v: the speed of light in a vacuum divided by its speed in the material') },
      q('định luật khúc xạ ánh sáng', 'law of refraction')
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'BÀI HỌC THÚ VỊ', verified: '2026-12-16',
        title: { vi: 'Thí nghiệm khúc xạ ánh sáng với ống hút và cốc nước', en: 'Light refraction experiment with straw in water' },
        url: 'https://www.youtube.com/watch?v=PG3q3lcEbOA' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Tia sáng gãy khúc ở mặt phân cách và định luật khúc xạ', en: 'Light bending at an interface and refraction law' },
        url: 'https://www.youtube.com/watch?v=f3L8xXvAthY' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Tia sáng truyền giữa không khí, nước và vận dụng', en: 'Light refraction between air and water with examples' },
        url: 'https://www.youtube.com/watch?v=yY0V9lnqWdA' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Khúc xạ ánh sáng (tiếng Anh)', 'Refraction of light explained (English)'),
        url: search('refraction of light explained Khan Academy') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Vì sao chiếc bút trong cốc nước trông như gãy (tiếng Anh)', 'Why a pencil in water looks bent (English)'),
        url: search('why does a pencil look bent in water refraction') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Con đặt một đồng xu dưới đáy bát rồi lùi dần, tới khi thành bát vừa che khuất đồng xu. Con giữ yên đầu. Một bạn rót nước từ từ vào bát.',
          'You put a coin at the bottom of a bowl and step back until the side of the bowl just hides it. You keep your head still. A friend slowly pours water into the bowl.'),
        figure: { svg: figHook, alt: q('Cái bát cắt ngang, đồng xu nằm dưới đáy. Đường nhìn từ mắt đi sát miệng bát rồi chạm thành bát bên kia, không tới được đồng xu. Một cái bình đang rót nước.',
          'A bowl seen in cross-section with a coin on the bottom. The line of sight from the eye skims the rim and hits the far side, missing the coin. A jug is pouring water.') },
        prompt: q('Khi bát đầy nước, con có nhìn thấy đồng xu không?', 'When the bowl is full of water, can you see the coin?'),
        options: [
          { text: q('Không, vì thành bát vẫn che đồng xu như cũ', 'No, the side of the bowl still hides the coin') },
          { text: q('Có, dù mắt con và cái bát vẫn đứng yên', 'Yes, though your eye and the bowl stay still') },
          { text: q('Không, vì nước làm đồng xu mờ hẳn đi', 'No, because the water makes the coin too faint') }
        ],
        answer: 1,
        reveal: q('Đồng xu hiện ra. Ánh sáng từ đồng xu lên tới mặt nước thì gãy khúc, ngả thấp xuống, vượt qua miệng bát rồi vào mắt con. Tia sáng gãy khúc như vậy gọi là **khúc xạ ánh sáng**.',
          'The coin comes into view. Light from the coin bends at the water surface, tilts lower, clears the rim and enters your eye. This bending is called **refraction of light**.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Không khí ở trên, nước hoặc thuỷ tinh ở dưới. Nét đứt dọc là **pháp tuyến**. Góc tới i và góc khúc xạ r đều đo từ nét này. Con chọn một trường hợp, đoán, rồi xem tia sáng. Chỉ lần đoán đầu được tính.',
          'Air is above, water or glass below. The dashed upright line is the **normal**. The angle of incidence i and the angle of refraction r are both measured from it. Pick a case, guess, then see the ray. Only the first guess counts.'),
        widget: 'p9-refraction/ray-table',
        tasks: [
          { id: 'less', auto: true, text: q('Phần **Đi xuống**: đoán đúng ngay lần đầu 4 trường hợp. Khi chiếu xiên, r lớn hơn hay nhỏ hơn i?', '**Going down**: get 4 cases right on the first guess. At a slant, is r larger or smaller than i?') },
          { id: 'zero', auto: true, text: q('Vẫn phần **Đi xuống**: trong các trường hợp đúng có đủ số 2 và số 5, hai lần chiếu vuông góc.', 'Still **Going down**: your right cases include 2 and 5, the two with light at right angles.') },
          { id: 'glass', auto: true, text: q('Vẫn phần **Đi xuống**: trong các trường hợp đúng có đủ số 3 và số 6, hai lần chiếu xiên vào thuỷ tinh.', 'Still **Going down**: your right cases include 3 and 6, the two with light slanting into glass.') },
          { id: 'reverse', auto: true, text: q('Phần **Đi lên**: đoán đúng ngay lần đầu 4 trường hợp. Bây giờ r lớn hơn hay nhỏ hơn i?', '**Going up**: get 4 cases right on the first guess. Is r larger or smaller than i now?') },
          { id: 'tir', auto: true, text: q('Vẫn phần **Đi lên**: trong các trường hợp đúng có đủ số 2 và số 5. Hai lần đó có gì lạ?', 'Still **Going up**: your right cases include 2 and 5. What is strange about those two?') }
        ],
        phet: {
          sim: 'bending-light', locale: 'vi',
          title: q('Bẻ cong ánh sáng (PhET)', 'Bending Light (PhET)'),
          task: q('Mở màn đầu tiên (Intro) và bật đèn. Kéo thước đo góc tới điểm tới, đo góc tới và góc khúc xạ, cả hai đều đo từ pháp tuyến. Đổi môi trường bên dưới từ nước sang thuỷ tinh rồi so sánh góc khúc xạ.',
            'Open the first screen (Intro) and switch the light on. Drag the protractor to the point of incidence and measure the angles of incidence and refraction, both from the normal. Change the lower material from water to glass and compare the angle of refraction.')
        }
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'chain', title: q('Ánh sáng đi qua mặt nước', 'Light crossing a water surface'), items: [
            { svg: picAir, alt: q('Đèn pin chiếu một tia sáng thẳng tới bức tường.', 'A torch shines a straight ray onto a wall.'),
              text: q('Trong không khí, ánh sáng đi theo đường thẳng, như con đã học ở lớp 7.', 'In air, light travels in a straight line, as you learned in grade 7.') },
            { svg: picBend, alt: q('Đèn pin chiếu xiên xuống mặt nước. Tia sáng gãy khúc tại mặt nước; nét đứt xám chỉ đường đi nếu không gãy.', 'A torch shines at a slant onto water. The ray bends at the surface; a grey dashed line shows the way without bending.'),
              text: q('Chiếu xiên vào nước, tia sáng **gãy khúc** ngay tại mặt nước rồi lại đi thẳng. Đó là **khúc xạ ánh sáng**.', 'Shining at a slant into water, the ray **bends** right at the surface, then goes straight again. This is **refraction of light**.') },
            { svg: picPerp, alt: q('Đèn pin chiếu thẳng đứng xuống nước. Tia sáng đi thẳng: góc tới 0°, góc khúc xạ 0°.', 'A torch shines straight down into water. The ray goes straight on: angle of incidence 0°, angle of refraction 0°.'),
              text: q('Chiếu vuông góc với mặt nước thì tia sáng đi thẳng, không gãy.', 'When the light comes in at right angles to the surface, the ray does not bend.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Ánh sáng lúc nào cũng đi thẳng.”** Chỉ đúng trong một chất trong suốt và đồng đều. Đi xiên sang chất khác, tia có thể gãy.',
            '**“Light always goes straight.”** That holds only inside one clear, uniform material. Crossing into another at a slant, the ray can bend.') },
          { type: 'chain', title: q('Gọi tên và đo góc', 'Names and angles'), items: [
            { svg: picNames, alt: q('Tia tới màu đỏ gặp mặt nước tại điểm tới I. Pháp tuyến nét đứt vuông góc với mặt nước. Tia khúc xạ màu xanh đi xuống trong nước.', 'A red incident ray meets the water at the point of incidence I. The dashed normal is at right angles to the surface. The blue refracted ray goes down into the water.'),
              text: q('**Tia tới** gặp mặt nước tại **điểm tới I** rồi thành **tia khúc xạ**. **Pháp tuyến** qua I, vuông góc với mặt nước.', 'The **incident ray** meets the water at the **point of incidence I** and becomes the **refracted ray**. The **normal** is perpendicular to the surface at I.') },
            { svg: picAngles, alt: q('Góc i giữa tia tới và pháp tuyến bằng 45°. Góc r giữa tia khúc xạ và pháp tuyến khoảng 32°.', 'Angle i between the incident ray and the normal is 45°. Angle r between the refracted ray and the normal is about 32°.'),
              text: q('**Góc tới** i nằm giữa tia tới và pháp tuyến. **Góc khúc xạ** r nằm giữa tia khúc xạ và pháp tuyến.', 'The **angle of incidence** i is between the incident ray and the normal. The **angle of refraction** r is between the refracted ray and the normal.') },
            { svg: picCompare, alt: q('Ba tia tới 20°, 45°, 70° cho ba tia khúc xạ khoảng 15°, 32°, 45°.', 'Incident rays at 20°, 45° and 70° give refracted rays at about 15°, 32° and 45°.'),
              text: q('Chiếu xiên từ không khí vào nước, r luôn nhỏ hơn i: tia lệch gần pháp tuyến. i tăng thì r cũng tăng.', 'Slanting from air into water, r is always smaller than i: the ray bends toward the normal. When i grows, r grows too.') },
            { svg: picReverse, alt: q('Tia sáng đi từ nước ra không khí với góc tới khoảng 32°, ló ra với góc khúc xạ 45°.', 'A ray goes from water into air with an angle of incidence of about 32° and leaves at 45°.'),
              text: q('Chiếu ngược từ nước ra, ánh sáng theo đúng đường cũ. Lúc này r lớn hơn i: tia lệch xa pháp tuyến.', 'Send the light back out of the water and it follows the same path. Now r is larger than i: away from the normal.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Góc tới là góc giữa tia sáng và mặt nước.”** Không phải. Cả i và r đều đo từ **pháp tuyến**.',
            '**“The angle of incidence is between the ray and the water surface.”** It is not. Both i and r are measured from the **normal**.') },
          { type: 'check', question: { id: 'c-surface', type: 'mcq',
            figure: { svg: figSurface, alt: q('Tia sáng chiếu xuống mặt nước, hợp với mặt nước một góc 50° (cung xám). Góc tới i chưa biết.', 'A ray strikes the water making 50° with the surface (grey arc). The angle of incidence i is unknown.') },
            prompt: q('Tia sáng hợp với mặt nước một góc 50°. Góc tới i bằng bao nhiêu?', 'A ray makes 50° with the water surface. What is the angle of incidence i?'),
            options: [
              o('40°', '40°', 'Pháp tuyến vuông góc với mặt nước, nên i = 90° − 50° = 40°.', 'The normal is at right angles to the surface, so i = 90° − 50° = 40°.', true),
              o('50°', '50°', '50° là góc với mặt nước. Con tìm pháp tuyến trong hình rồi đo lại từ đó.', '50° is the angle with the surface. Find the normal in the picture and measure from there.'),
              o('29°', '29°', 'Con đang tìm góc ở phía trong nước. Góc tới nằm ở phía không khí.', 'That is the angle on the water side. The angle of incidence is on the air side.')
            ],
            explain: q('Con tìm pháp tuyến trước, rồi mới đo góc.', 'Find the normal first, then measure the angle.') } },
          { type: 'chain', title: q('Vì sao tia sáng bị gãy?', 'Why does the ray bend?'), items: [
            { svg: picSpeed, alt: q('Ba thanh dài theo tỉ lệ: ánh sáng đi trong không khí khoảng 300 000 km/s, trong nước khoảng 225 000 km/s, trong thuỷ tinh khoảng 197 000 km/s.', 'Three bars to scale: light travels at about 300,000 km/s in air, 225,000 km/s in water and 197,000 km/s in glass.'),
              text: q('Ánh sáng đi trong nước và thuỷ tinh chậm hơn trong không khí. Tốc độ đổi ngay ở mặt phân cách.', 'Light travels more slowly in water and glass than in air. The speed changes right at the boundary.') },
            { svg: picCart, alt: q('Xe đồ chơi lăn xiên từ sàn vào thảm. Bánh chạm thảm trước chậm lại, nên xe quay về phía pháp tuyến.', 'A toy cart rolls at a slant from the floor onto a carpet. The wheel that touches the carpet first slows down, so the cart turns toward the normal.'),
              text: q('Giống chiếc xe lăn xiên vào thảm. Bánh chạm thảm trước chậm lại trước, nên xe đổi hướng.', 'It is like a cart rolling at a slant onto a carpet. The wheel that touches first slows down first, so the cart turns.') },
            { svg: picIndex, alt: q('Công thức n = c / v. Không khí n khoảng 1, nước khoảng 1,33, thuỷ tinh khoảng 1,52.', 'The formula n = c / v. Air n is about 1, water about 1.33, glass about 1.52.'),
              text: q('**Chiết suất** n = c / v, với c là tốc độ ánh sáng trong chân không, v là tốc độ trong chất đó.', 'The **refractive index** is n = c / v: c is the speed of light in a vacuum, v its speed in the material.') },
            { svg: picRatio, alt: q('Bảng: góc tới 20°, 45°, 70° cho góc khúc xạ 14,9°, 32,1°, 45,0°; sin i / sin r đều bằng 1,33.', 'Table: angles of incidence 20°, 45°, 70° give angles of refraction 14.9°, 32.1°, 45.0°; sin i / sin r is 1.33 every time.'),
              text: q('Từ không khí vào nước, dù góc tới nào thì sin i / sin r cũng ≈ 1,33, bằng chiết suất của nước.', 'From air into water, sin i / sin r stays about 1.33 for every angle. That is the refractive index of water.') },
            { svg: picLaw, alt: q('Tia tới, pháp tuyến và tia khúc xạ; bên cạnh là công thức sin i chia sin r bằng n, khi ánh sáng đi từ không khí vào chất có chiết suất n.', 'An incident ray, the normal and a refracted ray; next to them, sin i over sin r equals n, for light going from air into a material of index n.'),
              text: q('**Định luật khúc xạ**: tia khúc xạ nằm trong mặt phẳng tới, ở bên kia pháp tuyến; sin i / sin r không đổi.', '**Law of refraction**: the refracted ray is in the plane of incidence, across the normal from the incident ray; sin i / sin r is constant.') },
            { svg: picRelative, alt: q('Tia sáng đi từ chất có chiết suất n1 sang chất có chiết suất n2. Công thức sin i chia sin r bằng n2 chia n1.', 'A ray goes from a material of index n1 into one of index n2. The formula: sin i over sin r equals n2 over n1.'),
              text: q('Tổng quát, sin i / sin r = n2 / n1, gọi là **chiết suất tỉ đối**. n2 > n1: lệch gần pháp tuyến.', 'In general, sin i / sin r = n2 / n1, the **relative index**. If n2 > n1, the ray bends toward the normal.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Xe đồ chơi chỉ là hình ảnh so sánh. Chiết suất ở đây đã làm tròn, và mỗi loại thuỷ tinh có một chiết suất khác nhau.',
            'The toy cart is only a comparison. The indices here are rounded, and each kind of glass has its own index.') },
          { type: 'check', question: { id: 'c-glass', type: 'mcq',
            prompt: q('Tia sáng đi từ không khí vào một loại thuỷ tinh nặng có n = 1,66, góc tới 64°. Góc khúc xạ gần nhất với số nào? Cho sin 64° ≈ 0,9.', 'A ray goes from air into a heavy glass with n = 1.66, angle of incidence 64°. Which is closest to the angle of refraction? Use sin 64° ≈ 0.9.'),
            options: [
              o('33°', '33°', 'sin r = 0,9 : 1,66 ≈ 0,54, bấm máy được r ≈ 33°.', 'sin r = 0.9 / 1.66 ≈ 0.54, and the calculator gives r ≈ 33°.', true),
              o('39°', '39°', 'Con đã lấy 64° chia cho 1,66. Định luật nói về sin của góc, không phải số đo góc.', 'You divided 64° by 1.66. The law is about the sines of the angles, not the angles themselves.'),
              o('64°', '64°', 'Góc giữ nguyên nghĩa là tia không gãy. Ở đây tia đi xiên và tốc độ ánh sáng có thay đổi.', 'An unchanged angle means no bending. Here the ray is slanted and the speed of light changes.')
            ],
            explain: q('Từ không khí vào chất có chiết suất n: sin r = sin i : n. Tìm sin r trước, rồi mới tìm r.', 'From air into a material of index n: sin r = sin i / n. Find sin r first, then r.') } },
          { type: 'chain', title: q('Đồng xu “nổi lên”, đũa “gãy”', 'A coin that “rises”, a chopstick that “breaks”'), items: [
            { svg: picCoinRay, alt: q('Bát đầy nước. Tia sáng từ đồng xu đi lên, tới mặt nước thì lệch xa pháp tuyến, vượt qua miệng bát và vào mắt.', 'A bowl full of water. A ray from the coin travels up, bends away from the normal at the surface, clears the rim and enters the eye.'),
              text: q('Ánh sáng từ đồng xu ra khỏi nước thì lệch xa pháp tuyến, vượt qua miệng bát rồi vào mắt.', 'Leaving the water, light from the coin bends away from the normal, clears the rim and enters the eye.') },
            { svg: picCoinImage, alt: q('Nét đứt kéo dài ngược tia vào mắt, đi tới ảnh của đồng xu nằm cao hơn đồng xu thật.', 'A dashed line carries the ray into the eye backward, to the image of the coin, higher than the real coin.'),
              text: q('Mắt lần ngược theo đường thẳng, nên thấy đồng xu ở chỗ cao hơn chỗ thật.', 'The eye traces back along a straight line, so it sees the coin higher than it really is.') },
            { svg: picStick, alt: q('Chiếc đũa cắm xiên vào bể nước. Phần dưới nước trông cao hơn chỗ thật (nét mờ), nên đũa trông như gãy ở mặt nước.', 'A chopstick slants into a tank of water. The part under water looks higher than where it really is (faint), so the chopstick looks broken at the surface.'),
              text: q('Mọi điểm của phần đũa dưới nước đều trông cao lên, nên đũa trông như gãy ở mặt nước.', 'Every point under water looks higher, so the chopstick looks broken at the surface.') },
            { svg: picDepth, alt: q('Chậu nước sâu 12 cm. Nhìn thẳng từ trên xuống, đáy chậu trông chỉ sâu khoảng 9 cm.', 'A basin of water 12 cm deep. From straight above, the bottom looks only about 9 cm deep.'),
              text: q('Nhìn thẳng từ trên xuống, độ sâu trông thấy = độ sâu thật : n. Chậu nước 12 cm trông chỉ khoảng 9 cm.', 'From straight above, the depth you see = the real depth / n. A 12 cm basin of water looks only about 9 cm deep.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Nước làm cái đũa gãy thật.”** Rút ra thì đũa vẫn thẳng. Chỉ có ánh sáng gãy khúc ở mặt nước.',
            '**“The water really breaks the chopstick.”** Pull it out and it is still straight. Only the light bends at the surface.') },
          { type: 'callout', kind: 'warning', text: q('Nước luôn sâu hơn con thấy. Đừng nhìn đáy mà đoán nông rồi nhảy xuống. Không chiếu đèn pin hay bút laser vào mắt ai.',
            'Water is always deeper than it looks. Never judge it shallow by eye and jump in. Never shine a torch or a laser pointer into anyone’s eyes.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ bắt đầu từ câu hỏi: tia sáng gãy về phía nào? So chiết suất hai bên, sin i / sin r = n2 / n1. Nếu n2 lớn hơn n1 thì r < i, gần pháp tuyến. Nếu n2 nhỏ hơn n1 thì r > i, xa pháp tuyến. Chiếu vuông góc thì không gãy. Ánh sáng từ nước ra không khí tới mắt nên ảnh đồng xu cao hơn đồng xu thật.',
            'The map starts from a question: which way does the ray bend? Compare the two indices, sin i / sin r = n2 / n1. If n2 is larger than n1, r < i, toward the normal. If n2 is smaller than n1, r > i, away from the normal. Straight in: no bending. Light goes from water into air to the eye, so the image of the coin is above the real coin.'),
          caption: q('Đọc từ trên xuống: so chiết suất hai bên trước, rồi mới biết tia gãy về phía nào.', 'Read from the top: compare the two indices first, then you know which way the ray bends.') },
        keyPoints: [
          { svg: picBend, alt: q('Tia sáng gãy khúc tại mặt nước.', 'A ray bends at the water surface.'),
            text: q('Đi xiên sang chất khác, tia sáng gãy khúc ở mặt phân cách.', 'Slanting into another material, a ray bends at the boundary.') },
          { svg: picAngles, alt: q('Góc i và góc r đo từ pháp tuyến.', 'Angles i and r are measured from the normal.'),
            text: q('Góc tới i và góc khúc xạ r đều đo từ pháp tuyến.', 'Both i and r are measured from the normal.') },
          { svg: picCompare, alt: q('Ba tia từ không khí vào nước, tia khúc xạ gần pháp tuyến hơn.', 'Three rays from air into water; the refracted rays are closer to the normal.'),
            text: q('Không khí vào nước: r < i. Nước ra không khí: r > i.', 'Air into water: r < i. Water into air: r > i.') },
          { svg: picPerp, alt: q('Tia chiếu vuông góc đi thẳng.', 'A ray coming straight in goes straight on.'),
            text: q('Chiếu vuông góc thì tia không gãy.', 'Straight in, the ray does not bend.') },
          { svg: picLaw, alt: q('Định luật khúc xạ: sin i / sin r = n.', 'The law of refraction: sin i / sin r = n.'),
            text: q('Từ không khí: sin i / sin r = n = c / v.', 'From air: sin i / sin r = n = c / v.') },
          { svg: picCoinImage, alt: q('Ảnh của đồng xu cao hơn đồng xu thật.', 'The image of the coin is higher than the real coin.'),
            text: q('Vật dưới nước trông cao hơn chỗ thật.', 'Things under water look higher than they are.') }
        ],
        links: [
          { lesson: 'p7-reflection', note: q('Pháp tuyến và cách đo góc giống hệt bài phản xạ. Khác ở chỗ góc phản xạ luôn bằng góc tới, còn khi khúc xạ, r thường khác i.',
            'The normal and the way we measure angles are the same as in the reflection lesson. The difference: the angle of reflection always equals i, but in refraction r usually differs from i.') },
          { lesson: 'p7-light-shadow', note: q('Trong một chất đồng đều, ánh sáng đi thẳng, như ở bài tia sáng và vùng tối. Tia chỉ gãy ở chỗ đổi chất.',
            'Inside one uniform material light goes straight, as in the lesson on rays and shadows. It bends only where the material changes.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-measure', type: 'mcq', kind: 'find-error',
            figure: { svg: figTilt, alt: q('Mặt trên của khối thuỷ tinh nằm nghiêng. Tia tới và tia khúc xạ gặp nhau trên mặt đó. Nét đứt Minh kẻ thẳng đứng; góc i và góc r đều đo từ nét đứt.', 'The top face of the glass block is tilted. The incident and refracted rays meet on it. Minh’s dashed line is upright; angles i and r are measured from the dashed line.') },
            prompt: q('Khối thuỷ tinh đặt nghiêng. Hai tia sáng vẽ đúng. Nét đứt là pháp tuyến do Minh kẻ, rồi Minh đánh dấu góc i và góc r. Minh sai ở đâu?', 'The glass block is tilted. The two rays are right. The dashed line is the normal Minh drew, and then Minh marked angles i and r. What is wrong?'),
            options: [
              o('Pháp tuyến phải vuông góc với mặt nghiêng', 'The normal must be perpendicular to the face', 'Pháp tuyến đi theo mặt phân cách, mặt nghiêng thì pháp tuyến cũng nghiêng.', 'The normal goes with the boundary: when the face tilts, the normal tilts too.', true),
              o('Góc i phải đo từ mặt thuỷ tinh tới tia tới', 'Angle i must be measured from the glass face', 'Góc với mặt phân cách không phải là góc tới. Con xem lại góc tới nằm giữa hai đường nào.', 'The angle with the boundary is not the angle of incidence. Check which two lines it lies between.'),
              o('Tia khúc xạ phải cùng phía nét đứt với tia tới', 'The refracted ray must stay on the incident side', 'Nếu cùng phía thì tia đã quay ngược lại. Con nhìn hai tia ở hình đồng xu trong bát.', 'On the same side the ray would turn back on itself. Look at the two rays of the coin in the bowl.')
            ],
            explain: q('Con tìm mặt phân cách trước. Pháp tuyến luôn vuông góc với mặt đó, dù mặt nằm ngang, thẳng đứng hay nghiêng.', 'Find the boundary first. The normal is always at right angles to it, whether it is level, upright or tilted.') },

          { id: 'p-perp', type: 'mcq', kind: 'predict',
            figure: { svg: figHalf, alt: q('Khối thuỷ tinh hình nửa đường tròn, tâm O nằm giữa mặt phẳng. Tia sáng từ không khí tới mặt cong, hướng đúng vào O. Trong thuỷ tinh có dấu hỏi.', 'A half-round glass block with centre O in the middle of the flat side. A ray in air reaches the curved face, aimed exactly at O. There is a question mark inside the glass.') },
            prompt: q('Con chiếu một tia sáng vào mặt cong của khối thuỷ tinh nửa hình tròn, hướng đúng vào tâm O. Qua mặt cong, tia sáng đi thế nào?', 'You shine a ray at the curved face of a half-round glass block, aimed exactly at the centre O. How does the ray go after the curved face?'),
            options: [
              o('Đi thẳng tiếp tới O', 'It goes straight to O', 'Bán kính vuông góc với đường tròn, nên tia này trùng với pháp tuyến và i = 0°.', 'A radius is at right angles to the circle, so this ray lies on the normal and i = 0°.', true),
              o('Gãy lên phía trên O', 'It bends up, above O', 'Con thử kẻ pháp tuyến của mặt cong tại điểm tới, rồi đo góc tới xem được mấy độ.', 'Draw the normal of the curved face at the point of incidence, then measure the angle of incidence.'),
              o('Gãy xuống phía dưới O', 'It bends down, below O', 'Vào thuỷ tinh, tia lệch gần pháp tuyến. Nhưng ở mặt cong, pháp tuyến tại điểm tới đi qua đâu?', 'Going into glass, a ray bends toward the normal. But where does the normal of the curved face go here?')
            ],
            explain: q('Vì vậy trong phòng thí nghiệm người ta hay dùng khối nửa hình tròn: tia chỉ còn gãy ở mặt phẳng, dễ đo góc.', 'That is why school labs use a half-round block: the ray bends only at the flat side, which makes the angles easy to measure.') },

          { id: 'p-glass', type: 'mcq', kind: 'what-if',
            figure: { svg: figBlocks, alt: q('Hai khối trong suốt X và Y. Tia tới hai bên như nhau. Tia khúc xạ trong Y nằm gần pháp tuyến hơn trong X.', 'Two clear blocks X and Y with the same incident ray. The refracted ray in Y is closer to the normal than in X.') },
            prompt: q('Hai khối trong suốt X và Y, cùng góc tới 50°. Trong X, r ≈ 35°. Thay X bằng Y thì r chỉ còn ≈ 27°. Ánh sáng đi trong Y so với trong X thế nào?', 'Two clear blocks X and Y, the same angle of incidence, 50°. In X, r ≈ 35°. With Y in place of X, r is only ≈ 27°. How fast is light in Y compared with X?'),
            options: [
              o('Trong Y chậm hơn', 'It is slower in Y', 'r nhỏ hơn nên sin i / sin r lớn hơn, tức là n của Y lớn hơn. Mà n = c / v.', 'A smaller r gives a larger sin i / sin r, so Y has the larger n. And n = c / v.', true),
              o('Trong Y nhanh hơn', 'It is faster in Y', 'Con so n của hai khối bằng sin i / sin r trước. Rồi xem trong n = c / v, n tăng thì v thế nào.', 'First compare the two values of n with sin i / sin r. Then see what happens to v in n = c / v when n grows.'),
              o('Hai khối như nhau', 'It is the same in both', 'Góc tới như nhau nhưng góc khúc xạ khác nhau. Nếu tốc độ như nhau thì hai tia khúc xạ phải giống hệt.', 'The angles of incidence match but the angles of refraction do not. With equal speeds the two refracted rays would be identical.')
            ],
            explain: q('Tia càng gãy gần pháp tuyến thì n càng lớn, ánh sáng trong chất đó đi càng chậm.', 'The closer the ray bends to the normal, the larger n is and the slower light travels in that material.') },

          { id: 'p-index', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử trong cùng một khoảng thời gian rất ngắn, ánh sáng đi được 15 cm trong chân không, nhưng chỉ đi được 10 cm trong một loại nhựa trong. Chiết suất của loại nhựa này là bao nhiêu?',
              'Suppose that in the same very short time, light travels 15 cm in a vacuum but only 10 cm in a clear plastic. What is the refractive index of this plastic?'),
            answer: 1.5, tolerance: 0.01,
            commonErrors: [
              { value: 0.67, feedback: q('0,67 là v : c, con chia ngược rồi. Chiết suất của nhựa hay nước đều lớn hơn 1.', '0.67 is v / c, upside down. Plastics and water all have an index above 1.') },
              { value: 5, feedback: q('5 là hiệu hai quãng đường. Chiết suất cho biết ánh sáng chậm đi mấy lần.', '5 is the difference of the two distances. The index tells how many times slower light goes.') }
            ],
            wrongFeedback: q('Cùng thời gian thì quãng đường tỉ lệ với tốc độ. Con dùng n = c : v.', 'In the same time, distance is in proportion to speed. Use n = c / v.'),
            explain: q('Cùng thời gian nên c : v = 15 : 10. Trong chân không, ánh sáng đi nhanh gấp rưỡi trong nhựa.', 'The time is the same, so c / v = 15 / 10. In a vacuum light goes one and a half times as fast as in the plastic.') },

          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: q('Con so chiết suất hai bên rồi xếp. Không khí có n ≈ 1.', 'Compare the two indices, then sort. Air has n ≈ 1.'),
            buckets: [
              { id: 'toward', label: q('Lệch gần pháp tuyến', 'Toward the normal') },
              { id: 'away', label: q('Lệch xa pháp tuyến', 'Away from the normal') },
              { id: 'none', label: q('Không gãy', 'No bending') }
            ],
            items: [
              { text: q('Không khí → nước đá (1,31), i = 25°', 'Air → ice (1.31), i = 25°'), bucket: 'toward', feedback: q('n tăng từ 1 lên 1,31 nên r < i, r ≈ 19°.', 'n goes up from 1 to 1.31, so r < i: r ≈ 19°.') },
              { text: q('Nước (1,33) → kim cương (2,42), i = 60°', 'Water (1.33) → diamond (2.42), i = 60°'), bucket: 'toward', feedback: q('n tăng nên r < i, r ≈ 28°.', 'n goes up, so r < i: r ≈ 28°.') },
              { text: q('Nước (1,33) → nước đá (1,31), i = 30°', 'Water (1.33) → ice (1.31), i = 30°'), bucket: 'away', feedback: q('n giảm một chút nên r lớn hơn i một chút, r ≈ 31°.', 'n goes down a little, so r is a little larger than i: r ≈ 31°.') },
              { text: q('Kim cương (2,42) → nước (1,33), i = 20°', 'Diamond (2.42) → water (1.33), i = 20°'), bucket: 'away', feedback: q('n giảm nên r > i, r ≈ 38°.', 'n goes down, so r > i: r ≈ 38°.') },
              { text: q('Không khí → kim cương (2,42), i = 0°', 'Air → diamond (2.42), i = 0°'), bucket: 'none', feedback: q('Chiếu vuông góc thì r = 0°, dù n khác nhau nhiều.', 'Straight in, r = 0°, however different the indices are.') },
              { text: q('Glycerine (1,47) → thuỷ tinh nặng (1,66), i = 45°', 'Glycerine (1.47) → heavy glass (1.66), i = 45°'), bucket: 'toward', feedback: q('n tăng nên r < i, r ≈ 39°.', 'n goes up, so r < i: r ≈ 39°.') }
            ],
            explain: q('Sang chất có n lớn hơn thì r < i. Sang chất có n nhỏ hơn thì r > i. Khi i = 0° thì không gãy.', 'Into a larger n, r < i. Into a smaller n, r > i. At i = 0° there is no bending.') },

          { id: 'p-why', type: 'mcq', kind: 'explain',
            prompt: q('Trong cốc có hai lớp chất lỏng trong suốt khác nhau, không trộn lẫn. Tia sáng đi xiên qua mặt phân cách mà không gãy chút nào. Cách giải thích nào hợp lí nhất?', 'A glass holds two different clear liquids in layers that do not mix. A ray crosses their boundary at a slant and does not bend at all. Which explanation fits best?'),
            options: [
              o('Ánh sáng đi trong hai chất nhanh như nhau', 'Light is equally fast in both liquids', 'Tốc độ không đổi thì chiết suất hai bên bằng nhau và tia không có lí do gì để gãy.', 'With no change of speed the two indices are equal, and nothing makes the ray bend.', true),
              o('Hai chất lỏng có khối lượng riêng bằng nhau', 'The two liquids have equal densities', 'Hai chất nặng như nhau vẫn có thể làm tia gãy. Mà nếu nặng bằng nhau thì chúng đã không nằm thành hai lớp.', 'Equal densities would not stop the bending. And with equal densities they would not settle in two layers.'),
              o('Hai chất lỏng đều trong suốt và không màu', 'The two liquids are both clear and colourless', 'Không khí và nước cũng trong suốt, không màu, vậy mà tia vẫn gãy ở mặt nước.', 'Air and water are clear and colourless too, yet a ray bends at the water surface.')
            ],
            explain: q('Tia gãy vì tốc độ ánh sáng thay đổi, không phải vì chất nặng hay nhẹ. Hai chất cùng chiết suất thì mặt phân cách gần như không nhìn thấy.', 'A ray bends because the speed of light changes, not because a material is heavy or light. With equal indices, the boundary almost disappears from view.') },

          { id: 'p-reverse', type: 'mcq', kind: 'what-if',
            figure: { svg: figFish, alt: q('Mắt ở trên mặt nước, con cá ở dưới nước. Ba đường nối cá với mắt: đường 1 gãy ở chỗ gần cá hơn, đường 2 thẳng, đường 3 gãy ở chỗ gần mắt hơn.', 'An eye above the water and a fish below it. Three paths join them: path 1 bends nearer the fish, path 2 is straight, path 3 bends nearer the eye.') },
            prompt: q('Ánh sáng từ con cá tới mắt con theo đường 1. Còn ánh sáng từ mặt con xuống tới mắt cá thì đi theo đường nào?', 'Light from the fish reaches your eye along path 1. Which path does light from your face take down to the fish’s eye?'),
            options: [
              o('Vẫn là đường 1, đi ngược lại', 'Path 1 again, the other way', 'Đổi chiều, ánh sáng đi lại đúng đường cũ, nên con thấy cá thì cá cũng thấy con.', 'Reversed, light retraces its path. So if you can see the fish, the fish can see you.', true),
              o('Đường 2, thẳng một mạch', 'Path 2, straight down to it', 'Tia này vẫn đi xiên qua mặt nước, nơi tốc độ ánh sáng thay đổi.', 'This ray still crosses the surface at a slant, where the speed of light changes.'),
              o('Đường 3, gãy gần mắt con', 'Path 3, bending near you', 'Con kẻ pháp tuyến ở chỗ gãy của đường 3. Vào nước mà tia lại lệch xa pháp tuyến.', 'Draw the normal where path 3 bends. Going into water, that ray would turn away from the normal.')
            ],
            explain: q('Từ nước ra không khí, r > i. Đi ngược lại vào nước, r < i. Hai góc chỉ đổi vai cho nhau, đường đi không đổi.', 'From water into air, r > i. Going back into the water, r < i. The two angles swap roles; the path stays the same.') },

          { id: 'p9-ref-whatif-change-angle', type: 'mcq', kind: 'what-if',
            figure: { svg: figRaise, alt: q('Tia cũ màu xám có góc tới 35°. Tia mới màu đỏ có góc tới 70°. Góc khúc xạ mới chưa biết.', 'The old grey ray has an angle of incidence of 35°. The new red ray has 70°. The new angle of refraction is unknown.') },
            prompt: q('Chiếu từ không khí vào một loại thuỷ tinh có n = 1,6. Khi i = 35° thì r ≈ 21°. Tăng i gấp đôi, thành 70°, thì r bằng bao nhiêu?', 'Light goes from air into a glass with n = 1.6. At i = 35°, r ≈ 21°. Double i to 70°. What is r now?'),
            options: [
              o('Lớn hơn 21°, nhỏ hơn 42°', 'More than 21°, less than 42°', 'sin 70° chưa gấp đôi sin 35°, nên r cũng chưa gấp đôi. Bấm máy được r ≈ 36°.', 'sin 70° is less than twice sin 35°, so r less than doubles. The calculator gives r ≈ 36°.', true),
              o('Đúng 42°, vì i gấp đôi', 'Exactly 42°, as i doubled', 'Tỉ số không đổi là sin i / sin r, không phải i / r. Con thử tính sin 70° : sin 35°.', 'The constant ratio is sin i / sin r, not i / r. Try working out sin 70° / sin 35°.'),
              o('Vẫn 21°, vì n không đổi', 'Still 21°, as n is the same', 'n không đổi nghĩa là sin i / sin r không đổi. Khi sin i lớn lên thì sin r phải thế nào?', 'The same n means the same sin i / sin r. If sin i grows, what must sin r do?')
            ],
            explain: q('i tăng thì r tăng, nhưng không tỉ lệ thuận. sin r = sin 70° : 1,6 ≈ 0,587.', 'When i grows, r grows, but not in proportion. sin r = sin 70° / 1.6 ≈ 0.587.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Con đã biết vật dưới nước trông không đúng chỗ thật. Bây giờ con dùng điều đó để quyết định.',
          'You know that things under water are not where they seem to be. Now use that to decide.'),
        questions: [
          { id: 'a-pool', type: 'numeric', kind: 'connect',
            figure: { svg: figTank, alt: q('Máy ảnh treo phía trên bể cá, chụp thẳng xuống. Nước sâu 2 m.', 'A camera hangs above a fish tank, pointing straight down. The water is 2 m deep.') },
            prompt: q('Ở thuỷ cung, máy ảnh treo trên cao chụp thẳng xuống đáy một bể sâu 2 m. Muốn đáy bể rõ nét, phải chỉnh máy như chụp vật ở dưới mặt nước bao nhiêu mét? (n = 1,33; làm tròn tới 0,1 m)',
              'At an aquarium, a camera hangs above a tank 2 m deep and points straight down. To get the bottom sharp, it must be set as for an object how far below the surface? (n = 1.33; round to 0.1 m)'),
            answer: 1.5, tolerance: 0.05, unit: q('m', 'm'),
            commonErrors: [
              { value: 2.7, feedback: q('Con đã nhân với 1,33. Đáy bể trông nông hơn hay sâu hơn thật?', 'You multiplied by 1.33. Does the bottom look shallower or deeper than it is?') },
              { value: 2, feedback: q('2 m là độ sâu thật. Ánh sáng vào máy ảnh đã gãy ở mặt nước, nên máy “thấy” đáy ở chỗ khác.', '2 m is the real depth. The light entering the camera bent at the surface, so the camera “sees” the bottom somewhere else.') }
            ],
            wrongFeedback: q('Máy ảnh cũng như mắt: nó thấy ảnh của đáy bể. Con xem lại độ sâu trông thấy của chậu nước.', 'A camera is like an eye: it sees the image of the bottom. Look again at how deep the basin of water looked.'),
            explain: q('2 : 1,33 ≈ 1,5 m. Bể trông nông hơn thật tới nửa mét, nên không bao giờ nhìn đáy mà đoán độ sâu để nhảy xuống.', '2 / 1.33 ≈ 1.5 m. The tank looks half a metre shallower than it is, so never judge depth by eye and jump in.') },

          { id: 'a-pebble', type: 'mcq', kind: 'real-world',
            figure: { svg: figPebble, alt: q('Mắt nhìn chếch xuống chậu nước. Nét đứt nối mắt với chỗ con thấy viên sỏi trong nước.', 'An eye looks down at a slant into a basin of water. A dashed line joins the eye to the place where you see the pebble.') },
            prompt: q('Con nhìn chếch vào chậu nước và muốn chạm đầu que vào viên sỏi dưới đáy ngay lần đầu. Con đưa đầu que tới đâu?', 'You look at a slant into a basin of water and want to touch a pebble on the bottom with a stick at the first try. Where do you put the tip?'),
            options: [
              o('Thấp hơn chỗ con thấy', 'Lower than where you see it', 'Cái con thấy là ảnh. Viên sỏi thật nằm sâu hơn ảnh.', 'What you see is the image. The real pebble is deeper than its image.', true),
              o('Đúng chỗ con nhìn thấy', 'Exactly where you see it', 'Mắt lần ngược theo đường thẳng, còn ánh sáng thì đã gãy ở mặt nước.', 'The eye traces back in a straight line, but the light has bent at the surface.'),
              o('Cao hơn chỗ con thấy', 'Higher than where you see it', 'Con nhớ lại đồng xu trong bát: ảnh và đồng xu, cái nào ở gần mặt nước hơn?', 'Think of the coin in the bowl: which was nearer the surface, the image or the coin?')
            ],
            explain: q('Một số loài chim bắt cá từ trên cao cũng phải nhắm lệch như vậy.', 'Birds that catch fish from above have to correct their aim in the same way.') },

          { id: 'a-legs', type: 'mcq', kind: 'real-world',
            prompt: q('Đứng trong bể nước ngang hông, con cúi nhìn thẳng xuống thì thấy chân mình ngắn đi. Phần nào của chân trông bị nâng lên nhiều nhất?', 'Standing waist-deep in a pool, you look straight down and your legs look shorter. Which part of your legs looks raised the most?'),
            options: [
              o('Bàn chân', 'The feet', 'Độ sâu trông thấy = độ sâu thật : n, nên chỗ càng sâu thì phần bị nâng lên càng nhiều.', 'The depth you see = the real depth / n, so the deeper the point, the more it is raised.', true),
              o('Đầu gối', 'The knees', 'Con tính thử cho đầu gối sâu 40 cm và một điểm khác sâu 80 cm: mỗi chỗ trông nâng lên bao nhiêu?', 'Try a knee 40 cm deep and another point 80 cm deep: how much does each one seem to rise?'),
              o('Mọi phần như nhau', 'All parts equally', 'Nếu chỗ nào cũng nâng lên bằng nhau thì cả chân chỉ dời lên, đâu có ngắn đi.', 'If every part rose by the same amount, the whole leg would just shift up, not get shorter.')
            ],
            explain: q('Chỗ sát mặt nước hầu như không đổi, còn chỗ sâu nhất nâng lên nhiều nhất. Vì vậy chân trông ngắn lại.', 'Points near the surface hardly move, while the deepest point rises the most. That is why the legs look shorter.') }
        ],
        mission: q('Cùng bố mẹ, con đặt đồng xu dưới đáy một cái bát không trong suốt, lùi lại tới khi vừa khuất, rồi nhờ bố mẹ rót nước từ từ. Sau đó cắm xiên chiếc đũa vào cốc nước, nhìn từ trên rồi nhìn từ bên cạnh. Xong thì lau khô nước trên sàn.',
          'With a parent, put a coin at the bottom of a bowl you cannot see through. Step back until it just disappears, then ask your parent to pour water in slowly. Next, stand a chopstick at a slant in a glass of water and look from above, then from the side. Wipe up any water on the floor.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'what', front: q('Hiện tượng khúc xạ ánh sáng là gì?', 'What is refraction of light?'),
            back: q('Tia sáng truyền xiên góc từ môi trường trong suốt này sang môi trường trong suốt khác thì bị gãy khúc tại mặt phân cách.', 'A ray going at a slant from one clear material into another bends at the boundary between them.') },
          { id: 'measure', front: q('Góc tới và góc khúc xạ đo từ đâu? Vì sao không đo từ mặt nước?', 'What are the angles of incidence and refraction measured from? Why not from the surface?'),
            back: q('Đo từ pháp tuyến tại điểm tới. Góc với mặt nước bằng 90° trừ góc tới, đó là một góc khác.', 'From the normal at the point of incidence. The angle with the surface is 90° minus the angle of incidence: a different angle.'),
            figure: { svg: picAngles, alt: q('Góc i và góc r đo từ pháp tuyến.', 'Angles i and r measured from the normal.') } },
          { id: 'in-out', front: q('Chiếu xiên từ không khí vào nước thì r so với i thế nào? Ngược lại thì sao?', 'At a slant from air into water, how does r compare with i? And the other way?'),
            back: q('Không khí vào nước: r < i, tia lệch gần pháp tuyến. Nước ra không khí: r > i, tia lệch xa pháp tuyến.', 'Air into water: r < i, toward the normal. Water into air: r > i, away from the normal.') },
          { id: 'straight-in', front: q('Chiếu ánh sáng vuông góc với mặt nước thì tia có bị gãy không? Vì sao?', 'If light hits the water at right angles, does it bend? Why?'),
            back: q('Không. Góc tới 0° thì góc khúc xạ cũng 0°, tia đi thẳng.', 'No. With i = 0°, r = 0° too: the ray goes straight on.') },
          { id: 'index', front: q('Chiết suất của nước khoảng 1,33 nghĩa là gì?', 'What does a refractive index of about 1.33 for water mean?'),
            back: q('Vì n = c/v nên ánh sáng trong nước chậm hơn trong chân không khoảng 1,33 lần, chỉ còn khoảng 225 000 km/s.', 'n = c/v: light in water is about 1.33 times slower than in a vacuum, only about 225,000 km/s.') },
          { id: 'law', front: q('Phát biểu định luật khúc xạ ánh sáng.', 'State the law of refraction.'),
            back: q('Tia khúc xạ nằm trong mặt phẳng tới, ở bên kia pháp tuyến so với tia tới. Với hai môi trường nhất định, sin i / sin r luôn không đổi.', 'The refracted ray lies in the plane of incidence, on the other side of the normal from the incident ray. For two given materials, sin i / sin r is always the same.'),
            figure: { svg: picLaw, alt: q('Tia tới, pháp tuyến, tia khúc xạ và công thức sin i / sin r = n.', 'Incident ray, normal, refracted ray and the formula sin i / sin r = n.') } },
          { id: 'chopstick', front: q('Đũa cắm xiên vào cốc nước trông như gãy. Đũa có gãy thật không? Vì sao?', 'A chopstick dipped at a slant into water looks bent. Is it really bent? Why?'),
            back: q('Không. Ánh sáng từ phần đũa trong nước gãy khúc ở mặt nước, nên mắt thấy phần đó cao hơn chỗ thật.', 'No. Light from the underwater part bends at the surface, so the eye sees that part higher than it really is.') },
          { id: 'vs-reflection', front: q('Phản xạ và khúc xạ ánh sáng khác nhau thế nào? Cho ví dụ.', 'How do reflection and refraction differ? Give examples.'),
            back: q('Phản xạ: tia hắt trở lại môi trường cũ, góc phản xạ bằng góc tới (gương). Khúc xạ: tia đi sang môi trường mới, chiếu xiên thì r khác i (đũa trong cốc nước).', 'Reflection: the ray bounces back into the same material, equal angles (a mirror). Refraction: the ray goes into the new material, and at a slant r differs from i (a chopstick in water).') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("p9-refraction", [
 {
  "q": "a-legs",
  "img": "child-standing-in-pool",
  "h": 225,
  "alt": {
   "vi": "Một học sinh Việt Nam mỉm cười đứng ngập ngang hông trong làn nước xanh trong của bể bơi ngoài trời đầy nắng và nhìn xuống mặt nước.",
   "en": "A smiling Vietnamese student standing waist-deep in the clear blue water of a sunny outdoor swimming pool looking down at the surface."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
