/* [Opus] p9-refraction - Khúc xạ ánh sáng / Refraction of light (KHTN 9, Chương II Ánh sáng).
 * Content only; graph data lives in lessons/manifest.js. All words and figures are original.
 * Every ray is computed with the widget model (KL.widgets['p9-refraction/ray-table'].model): n1 sin i = n2 sin r,
 * angles measured from the NORMAL. Indices: air 1, water 1.33, glass 1.5.
 *   air -> water: i = 20 -> r 14.9; i = 45 -> r 32.1; i = 70 -> r 45.0; i = 40 -> r 28.9.  air -> glass: i = 30 -> r 19.5; i = 45 -> r 28.1.
 *   water -> air: i = 32.1 -> r 45 (the same path backwards). Critical angle water -> air 48.8, glass -> air 41.8.
 * Each drawn ray is a <line class="ray" data-kind="incident|refracted" data-deg="..." data-n1 data-n2>.
 * The image of a point under water lies on the backward extension of the ray into the eye, on the vertical through the point.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, ARC = KL.svg.arcPath, P = KL.svg.polar;
  var M = KL.widgets['p9-refraction/ray-table'].model;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', BLUE = '#1d4ed8', NORMAL = '#475569', ORANGE = '#ea580c', YELLOW = '#d97706',
    GREEN = '#15803d', PURPLE = '#7c3aed', TEAL = '#0f766e';
  var WATER = '#cfe8fc', WATER_EDGE = '#3b82f6', GLASS = '#d5f5ef', GLASS_EDGE = '#0f766e';
  var NW = 1.33, NG = 1.5;

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function f1(n) { return String(Math.round(n * 10) / 10); }
  function r1(n) { return Math.round(n * 1000) / 1000; }

  /* ---------- picture kit ---------- */
  function pic(inner, h) { return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  function lb(color, size, anchor) { return { size: size || 18, weight: 800, fill: color || INK, anchor: anchor }; }
  function grp(x, y, s, inner) { return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' + inner + '</g>'; }
  function ln(a, b, color, w, extra) {
    return '<line x1="' + f1(a.x) + '" y1="' + f1(a.y) + '" x2="' + f1(b.x) + '" y2="' + f1(b.y) + '" stroke="' + color + '" stroke-width="' + (w || 4) + '" stroke-linecap="round"' + (extra || '') + '/>';
  }
  function dashed(a, b, color, w) { return ln(a, b, color || NORMAL, w || 2.5, ' stroke-dasharray="7 6"'); }
  /* a light ray from a to b with an open arrowhead part way along (direction of travel) */
  function rl(a, b, color, w, extra, at) {
    var ang = Math.atan2(b.y - a.y, b.x - a.x), t = at || 0.55, m = { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }, k = 12, sw = w || 4;
    return ln(a, b, color, sw, extra) + '<path d="M' + f1(m.x - k * Math.cos(ang - 0.5)) + ',' + f1(m.y - k * Math.sin(ang - 0.5)) + ' L' + f1(m.x) + ',' + f1(m.y) +
      ' L' + f1(m.x - k * Math.cos(ang + 0.5)) + ',' + f1(m.y - k * Math.sin(ang + 0.5)) + '" fill="none" stroke="' + color + '" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function arc(cx, cy, r, a0, a1, color, dash) { return '<path d="' + ARC(cx, cy, r, a0, a1) + '" fill="none" stroke="' + color + '" stroke-width="3.5"' + (dash ? ' stroke-dasharray="4 4"' : '') + '/>'; }
  function letter(x, y, s, color, size) { return '<text x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="middle" font-size="' + (size || 22) + '" font-weight="800" font-style="italic" fill="' + color + '">' + s + '</text>'; }
  function dot(p, color, r) { return '<circle cx="' + f1(p.x) + '" cy="' + f1(p.y) + '" r="' + (r || 5) + '" fill="' + (color || INK) + '"/>'; }
  function rayData(kind, deg, n1, n2) { return ' class="ray" data-kind="' + kind + '" data-deg="' + r1(deg) + '" data-n1="' + n1 + '" data-n2="' + n2 + '"'; }

  /* the lower medium (water by default) from y = iy down to y = bot, across x0..x1, with the boundary line */
  function medium(x0, x1, iy, bot, kind) {
    var fill = kind === 'glass' ? GLASS : WATER, edge = kind === 'glass' ? GLASS_EDGE : WATER_EDGE;
    return '<rect x="' + x0 + '" y="' + iy + '" width="' + (x1 - x0) + '" height="' + (bot - iy) + '" fill="' + fill + '"/>' + ln({ x: x0, y: iy }, { x: x1, y: iy }, edge, 3);
  }

  /* One incident + refracted pair at the point of incidence (ix, iy), drawn from the law.
   * o: { i, n1, n2, up: incident comes from above (air side) or below, la, lb: lengths, cIn, cOut, arcs, w } */
  function pair(ix, iy, o) {
    var r = M.refract(o.i, o.n1, o.n2), up = o.up !== false;
    var A = M.rayPoint(ix, iy, o.la || 140, o.i, up ? 'up' : 'down', 'left');
    var B = M.rayPoint(ix, iy, o.lb || 115, r, up ? 'down' : 'up', 'right');
    var I = { x: ix, y: iy }, s = rl(A, I, o.cIn || RED, o.w || 4.5, rayData('incident', o.i, o.n1, o.n2)) + rl(I, B, o.cOut || BLUE, o.w || 4.5, rayData('refracted', r, o.n1, o.n2), 0.78);
    if (o.arcs) {
      s += up ? arc(ix, iy, o.ra || 56, 90, 90 + o.i, o.cIn || RED) : arc(ix, iy, o.ra || 56, 270 - o.i, 270, o.cIn || RED);
      s += up ? arc(ix, iy, o.rb || 44, 270, 270 + r, o.cOut || BLUE) : arc(ix, iy, o.rb || 44, 90 - r, 90, o.cOut || BLUE);
      var pi = P(ix, iy, o.ta || 78, up ? 90 + o.i / 2 : 270 - o.i / 2), pr = P(ix, iy, o.tb || 62, up ? 270 + r / 2 : 90 - r / 2);
      s += letter(pi.x, pi.y + 8, 'i', o.cIn || RED) + letter(pr.x, pr.y + 8, 'r', o.cOut || BLUE);
    }
    return { svg: s, A: A, B: B, r: r };
  }
  function normalLine(ix, y0, y1) { return dashed({ x: ix, y: y0 }, { x: ix, y: y1 }, NORMAL, 3); }

  function eye(x, y, flip) {
    var k = flip ? -1 : 1;
    return '<path d="M' + (x - 24 * k) + ',' + y + ' Q' + x + ',' + (y - 20) + ' ' + (x + 24 * k) + ',' + y + ' Q' + x + ',' + (y + 20) + ' ' + (x - 24 * k) + ',' + y + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
      '<circle cx="' + (x + 7 * k) + '" cy="' + y + '" r="7.5" fill="#1d4ed8"/><circle cx="' + (x + 9 * k) + '" cy="' + y + '" r="3.5" fill="#0f172a"/>';
  }
  /* a torch (flashlight) whose lens is at point p, pointing along the angle `deg` (screen degrees, atan2 of the beam) */
  function torch(p, deg) {
    return '<g transform="translate(' + f1(p.x) + ',' + f1(p.y) + ') rotate(' + f1(deg) + ')">' +
      '<rect x="-52" y="-9" width="38" height="18" rx="4" fill="#334155"/><path d="M-16,-9 L0,-15 L0,15 L-16,9 Z" fill="#475569"/>' +
      '<rect x="-2" y="-15" width="4" height="30" rx="1" fill="#fde68a" stroke="' + YELLOW + '" stroke-width="1.5"/></g>';
  }
  function beamDeg(a, b) { return Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI; }
  function coin(cx, cy, dash) {
    return '<rect x="' + f1(cx - 18) + '" y="' + f1(cy - 4) + '" width="36" height="8" rx="3" fill="' + (dash ? 'none' : '#f59e0b') + '" stroke="' + (dash ? PURPLE : '#92400e') + '" stroke-width="' + (dash ? 3 : 2) + '"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>';
  }

  /* ---------- the coin in a bowl (hook and chain D): eye, bowl rim and coin chosen so that the rim hides the coin
   * when the bowl is empty, and the refracted ray clears the rim when it is full (checked: the ray passes x = 100 at y < 104). */
  var EYE = { x: 34, y: 80 }, RIM_L = { x: 100, y: 104 }, RIM_R = { x: 340, y: 104 }, BOT_L = { x: 130, y: 200 }, BOT_R = { x: 310, y: 200 };
  var COIN = { x: 242, y: 192 }, YS = 112;
  var COIN_P = M.surfacePoint(COIN, EYE, YS, NW), COIN_IMG = M.apparentPoint(COIN, EYE, YS, NW);
  function bowl(full) {
    var s = '';
    if (full) {
      var xl = RIM_L.x + (BOT_L.x - RIM_L.x) * (YS - RIM_L.y) / (BOT_L.y - RIM_L.y), xr = RIM_R.x + (BOT_R.x - RIM_R.x) * (YS - RIM_R.y) / (BOT_R.y - RIM_R.y);
      s += '<polygon points="' + f1(xl) + ',' + YS + ' ' + f1(xr) + ',' + YS + ' ' + BOT_R.x + ',' + BOT_R.y + ' ' + BOT_L.x + ',' + BOT_L.y + '" fill="' + WATER + '"/>' +
        ln({ x: xl, y: YS }, { x: xr, y: YS }, WATER_EDGE, 3);
    }
    return s + '<path d="M' + RIM_L.x + ',' + RIM_L.y + ' L' + BOT_L.x + ',' + BOT_L.y + ' L' + BOT_R.x + ',' + BOT_R.y + ' L' + RIM_R.x + ',' + RIM_R.y + '" fill="none" stroke="#78350f" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>' +
      coin(COIN.x, COIN.y + 4);
  }

  /* ---------- figures ---------- */

  /* Hook: the empty bowl hides the coin; what happens when water is poured in? */
  var figHook = (function () {
    /* where the line eye -> near rim meets the far wall of the bowl (it passes above the whole bottom, so the coin is hidden) */
    var d = { x: RIM_L.x - EYE.x, y: RIM_L.y - EYE.y }, w = { x: BOT_R.x - RIM_R.x, y: BOT_R.y - RIM_R.y };
    var t = ((RIM_R.x - EYE.x) * w.y - (RIM_R.y - EYE.y) * w.x) / (d.x * w.y - d.y * w.x), far = { x: EYE.x + t * d.x, y: EYE.y + t * d.y };
    var jug = '<path d="M312,22 L366,22 L360,74 L318,74 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M312,26 L296,34" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M366,32 Q384,42 364,60" fill="none" stroke="' + INK + '" stroke-width="3"/>' +
      [52, 70, 88].map(function (y) { return '<ellipse cx="292" cy="' + y + '" rx="3" ry="5" fill="' + WATER_EDGE + '"/>'; }).join('');
    return pic(bowl(false) + dashed(EYE, far, MUTED, 2.5) + eye(EYE.x, EYE.y, false) + jug +
      T(200, 232, 'Rót nước vào bát thì sao?', 'What if water is poured in?', lb(INK, 18)) +
      T(COIN.x, 180, '?', '?', lb(RED, 30)), 256);
  })();

  /* Chain A1: in air a torch beam goes in a straight line */
  var picAir = pic(torch({ x: 96, y: 96 }, 0) + rl({ x: 98, y: 96 }, { x: 326, y: 96 }, YELLOW, 5) +
    '<rect x="330" y="40" width="16" height="112" rx="3" fill="#e2e8f0" stroke="' + MUTED + '" stroke-width="2.5"/>' + '<circle cx="330" cy="96" r="9" fill="#fde68a"/>' +
    T(200, 186, 'trong không khí: đi thẳng', 'in air: a straight line', lb(INK, 18)), 220);

  /* Chain A2: from air into water at a slant, the ray bends at the surface (i = 45, r = 32.1) */
  var picBend = (function () {
    var I = { x: 200, y: 120 }, p = pair(200, 120, { i: 45, n1: 1, n2: NW, la: 104, lb: 120, cIn: YELLOW, cOut: YELLOW, w: 5 });
    var ghost = M.rayPoint(200, 120, 96, 45, 'down', 'right');
    return pic(medium(0, 400, 120, 240) + dashed(I, ghost, '#94a3b8', 2.5) + p.svg + torch(M.rayPoint(200, 120, 106, 45, 'up', 'left'), 45) +
      T(392, 40, 'không khí', 'air', lb(INK, 18, 'end')) + T(16, 200, 'nước', 'water', lb(WATER_EDGE, 18, 'start')) +
      T(392, 196, 'nếu đi thẳng', 'if it went straight', lb('#94a3b8', 18, 'end')), 240);
  })();

  /* Chain A3: straight down (i = 0): no bending */
  var picPerp = (function () {
    var top = { x: 200, y: 64 }, I = { x: 200, y: 120 }, bot = { x: 200, y: 226 };
    return pic(medium(0, 400, 120, 240) + rl(top, I, YELLOW, 5, rayData('incident', 0, 1, NW)) + rl(I, bot, YELLOW, 5, rayData('refracted', 0, 1, NW)) + torch(top, 90) +
      T(392, 40, 'không khí', 'air', lb(INK, 18, 'end')) + T(16, 200, 'nước', 'water', lb(WATER_EDGE, 18, 'start')) +
      T(120, 90, 'i = 0°', 'i = 0°', lb(RED, 20)) + T(120, 178, 'r = 0°', 'r = 0°', lb(BLUE, 20)) +
      T(300, 178, 'không gãy', 'no bending', lb(INK, 18)), 240);
  })();

  /* Chain B: names and angles. Air above y = 125, water below; I = (200, 125); i = 45, r = 32.1 */
  var BX = 200, BY = 125;
  var picNames = (function () {
    var p = pair(BX, BY, { i: 45, n1: 1, n2: NW });
    return pic(medium(0, 400, BY, 250) + normalLine(BX, 42, 246) + p.svg + dot({ x: BX, y: BY }) +
      T(BX, 24, 'pháp tuyến', 'normal', lb(NORMAL, 18)) +
      T(56, 72, 'tia tới', 'incident ray', lb(RED, 18)) +
      T(326, 196, 'tia khúc xạ', 'refracted ray', lb(BLUE, 18)) +
      T(214, 96, 'I (điểm tới)', 'I (point of incidence)', lb(INK, 18, 'start')) +
      T(14, 156, 'mặt phân cách', 'boundary', lb(WATER_EDGE, 18, 'start')), 250);
  })();
  function artAngles(withValues) {
    var p = pair(BX, BY, { i: 45, n1: 1, n2: NW, arcs: true });
    return medium(0, 400, BY, 250) + normalLine(BX, 30, 246) + p.svg + dot({ x: BX, y: BY }) +
      (withValues ? T(16, 34, 'i = 45°', 'i = 45°', lb(RED, 22, 'start')) + T(16, 232, 'r ≈ 32°', 'r ≈ 32°', lb(BLUE, 22, 'start')) : '');
  }
  var picAngles = pic(artAngles(true) + T(392, 34, 'đo từ pháp tuyến', 'from the normal', lb(NORMAL, 18, 'end')), 250);
  var COMPARE = [{ i: 20, c: PURPLE }, { i: 45, c: RED }, { i: 70, c: TEAL }];
  function artCompare() {
    return medium(0, 400, BY, 250) + normalLine(BX, 40, 246) +
      COMPARE.map(function (k) { return pair(BX, BY, { i: k.i, n1: 1, n2: NW, cIn: k.c, cOut: k.c, w: 3.5, la: 118 }).svg; }).join('') + dot({ x: BX, y: BY });
  }
  var picCompare = pic(artCompare() + T(330, 30, 'i → r', 'i → r', lb(INK, 18)) +
    COMPARE.map(function (k, j) { return T(330, 58 + j * 24, k.i + '° → ' + Math.round(M.refract(k.i, 1, NW)) + '°', k.i + '° → ' + Math.round(M.refract(k.i, 1, NW)) + '°', lb(k.c, 18)); }).join(''), 250);
  var I_BACK = M.refract(45, 1, NW);   // 32.1: going back from water into air along the old refracted ray
  function artReverse() {
    var p = pair(BX, BY, { i: I_BACK, n1: NW, n2: 1, up: false, arcs: true, la: 120, lb: 140 });
    return medium(0, 400, BY, 250) + normalLine(BX, 30, 246) + p.svg + dot({ x: BX, y: BY });
  }
  var picReverse = pic(artReverse() + T(16, 232, 'i ≈ 32°', 'i ≈ 32°', lb(RED, 22, 'start')) + T(392, 34, 'r = 45°', 'r = 45°', lb(BLUE, 22, 'end')) +
    T(16, 34, 'không khí', 'air', lb(INK, 18, 'start')) + T(392, 214, 'nước', 'water', lb(WATER_EDGE, 18, 'end')), 250);

  /* Check: the ray makes 50 deg with the water SURFACE, so i = 40 (r = 28.9) */
  var figSurface = (function () {
    var p = pair(BX, BY, { i: 40, n1: 1, n2: NW });
    var lab = P(BX, BY, 92, 180 - 25);
    return pic(medium(0, 400, BY, 250) + normalLine(BX, 30, 246) + p.svg + arc(BX, BY, 70, 90 + 40, 180, MUTED, true) + dot({ x: BX, y: BY }) +
      T(lab.x - 18, lab.y + 4, '50°', '50°', lb(MUTED, 20)) + T(244, 62, 'i = ?', 'i = ?', lb(RED, 22, 'start')) +
      T(392, 232, 'nước', 'water', lb(WATER_EDGE, 18, 'end')), 250);
  })();

  /* Chain C1: speed of light, bars to scale (0.9 px per 1000 km/s): 300 000, 225 600 (= 300 000 / 1.33), 200 000 km/s */
  var picSpeed = (function () {
    var rows = [
      { vi: 'không khí', en: 'air', v: M.speed(1), c: '#94a3b8', t: '≈ 300 000 km/s' },
      { vi: 'nước', en: 'water', v: M.speed(NW), c: WATER_EDGE, t: '≈ 225 000 km/s' },
      { vi: 'thuỷ tinh', en: 'glass', v: M.speed(NG), c: GLASS_EDGE, t: '≈ 200 000 km/s' }];
    return pic(rows.map(function (r, k) {
      var y = 26 + k * 64, w = r.v / 1000 * 0.9;
      return T(100, y + 20, r.vi, r.en, lb(INK, 18, 'end')) +
        '<rect class="speed-bar" data-kms="' + Math.round(r.v) + '" x="110" y="' + y + '" width="' + f1(w) + '" height="30" rx="6" fill="' + r.c + '"/>' +
        T(104 + w, y + 21, r.t, r.t, { size: 18, weight: 800, fill: '#fff', anchor: 'end' });
    }).join(''), 220);
  })();

  /* Chain C2: a toy cart rolls at a slant from a smooth floor onto a carpet. The wheel that reaches the carpet first slows
   * down, so the cart turns towards the normal. Path drawn with the same angles (45 -> 32.1). */
  var picCart = (function () {
    var I = { x: 200, y: 120 }, r = M.refract(45, 1, NW), half = 30;
    function cart(c, dir, lastSlow) {   // dir: angle of travel from the vertical (deg), towards the lower right
      var ax = { x: Math.cos(dir * Math.PI / 180), y: -Math.sin(dir * Math.PI / 180) };   // axle, at right angles to the travel
      var L = { x: c.x - ax.x * half, y: c.y - ax.y * half }, R = { x: c.x + ax.x * half, y: c.y + ax.y * half };
      function wheel(p, slow) {
        return '<rect x="' + f1(p.x - 8) + '" y="' + f1(p.y - 13) + '" width="16" height="26" rx="5" fill="' + (slow ? ORANGE : '#334155') + '" transform="rotate(' + f1(-dir) + ' ' + f1(p.x) + ' ' + f1(p.y) + ')"/>';
      }
      return ln(L, R, '#334155', 5) + wheel(L, lastSlow === 'both' || lastSlow === 'left') + wheel(R, lastSlow === 'both');
    }
    var carpet = '<rect x="0" y="120" width="400" height="120" fill="#bbf7d0"/>' + [140, 165, 190, 215].map(function (y) { return ln({ x: 0, y: y }, { x: 400, y: y }, '#86efac', 2, ' stroke-dasharray="3 7"'); }).join('') + ln({ x: 0, y: 120 }, { x: 400, y: 120 }, GREEN, 3);
    var a = M.rayPoint(200, 120, 150, 45, 'up', 'left'), b = M.rayPoint(200, 120, 125, r, 'down', 'right');
    return pic(carpet + normalLine(200, 20, 236) + dashed(a, I, MUTED, 3) + dashed(I, b, MUTED, 3) +
      cart(M.rayPoint(200, 120, 92, 45, 'up', 'left'), 45, null) + cart(I, (45 + r) / 2, 'left') + cart(M.rayPoint(200, 120, 86, r, 'down', 'right'), r, 'both') +
      T(392, 40, 'sàn nhẵn: nhanh', 'smooth floor: fast', lb(INK, 18, 'end')) + T(14, 204, 'thảm: chậm', 'carpet: slow', lb(GREEN, 18, 'start')), 240);
  })();

  /* Chain C3: refractive index */
  var picIndex = pic(T(200, 46, 'n = c / v', 'n = c / v', lb(INK, 32)) +
    T(200, 80, 'c: trong chân không, v: trong môi trường', 'c: in a vacuum, v: in the material', { size: 18, weight: 700, fill: MUTED }) +
    [{ c: '#e2e8f0', e: '#94a3b8', n: 1, vi: 'không khí: n ≈ 1', en: 'air: n ≈ 1' },
      { c: WATER, e: WATER_EDGE, n: NW, vi: 'nước: n ≈ 1,33', en: 'water: n ≈ 1.33' },
      { c: GLASS, e: GLASS_EDGE, n: NG, vi: 'thuỷ tinh: n ≈ 1,5', en: 'glass: n ≈ 1.5' }].map(function (r, k) {
      var y = 122 + k * 40;
      return '<rect x="96" y="' + (y - 18) + '" width="26" height="26" rx="5" fill="' + r.c + '" stroke="' + r.e + '" stroke-width="2.5"/>' + T(134, y, r.vi, r.en, lb(INK, 18, 'start'));
    }).join(''), 240);

  /* Chain C4: sin i / sin r stays 1.33 for every angle (computed from the law, as in the ray table) */
  var picRatio = (function () {
    var s = T(80, 36, 'i', 'i', lb(RED, 20)) + T(180, 36, 'r', 'r', lb(BLUE, 20)) + T(300, 36, 'sin i / sin r', 'sin i / sin r', lb(INK, 20)) +
      ln({ x: 30, y: 48 }, { x: 370, y: 48 }, '#cbd5e1', 2.5);
    [20, 45, 70].forEach(function (i, k) {
      var r = M.refract(i, 1, NW), y = 84 + k * 48, rr = M.num(r, 1, true), q2 = M.num(M.ratio(i, r), 2, true);
      s += T(80, y, i + '°', i + '°', lb(RED, 20)) + T(180, y, rr.vi + '°', rr.en + '°', lb(BLUE, 20)) + T(300, y, q2.vi, q2.en, lb(INK, 20));
    });
    return pic(s, 240);
  })();

  /* Chain C5: the law, with the fraction drawn as a fraction */
  function artLaw(ix, iy) {
    var p = pair(ix, iy, { i: 45, n1: 1, n2: NW, arcs: true, la: 112, lb: 100, ra: 46, rb: 38, ta: 66, tb: 56 });
    return normalLine(ix, iy - 110, iy + 105) + p.svg + dot({ x: ix, y: iy });
  }
  var picLaw = pic(medium(0, 400, 130, 260) + artLaw(110, 130) +
    letter(270, 62, 'sin i', INK, 22) + ln({ x: 226, y: 72 }, { x: 314, y: 72 }, INK, 3) + letter(270, 98, 'sin r', INK, 22) +
    '<text x="322" y="80" font-size="26" font-weight="800" fill="' + INK + '">= n</text>' +
    T(300, 172, 'từ không khí', 'from air', lb(INK, 18)) + T(300, 214, 'vào môi trường n', 'into a material of index n', lb(INK, 18)), 260);

  /* Chain D: coin in a bowl full of water */
  var COIN_RAY = rl(COIN, COIN_P, ORANGE, 3.5) + rl(COIN_P, { x: EYE.x + 22, y: COIN_P.y + (EYE.y - COIN_P.y) * (COIN_P.x - EYE.x - 22) / (COIN_P.x - EYE.x) }, ORANGE, 3.5, null, 0.5);
  var picCoinRay = pic(bowl(true) + dashed({ x: COIN_P.x, y: YS - 46 }, { x: COIN_P.x, y: YS + 44 }, NORMAL, 2.5) + COIN_RAY + eye(EYE.x, EYE.y, false) +
    T(COIN.x, 226, 'đồng xu', 'coin', lb('#92400e', 18)) + T(EYE.x + 6, 128, 'mắt', 'eye', lb(INK, 18)) +
    T(392, 40, 'lệch xa pháp tuyến', 'bends away from the normal', lb(ORANGE, 18, 'end')), 252);
  function artCoinImage() {
    return bowl(true) + COIN_RAY + dashed(COIN_P, COIN_IMG, PURPLE, 3) + coin(COIN_IMG.x, COIN_IMG.y, true) + eye(EYE.x, EYE.y, false);
  }
  var picCoinImage = pic(artCoinImage() + T(COIN.x + 24, COIN_IMG.y + 6, 'ảnh', 'image', lb(PURPLE, 18, 'start')) +
    T(COIN.x, 226, 'vật (chỗ thật)', 'object (where it really is)', lb('#92400e', 18)), 252);

  /* Chain D3: a chopstick in a tank of water, seen from the upper right. Each point of the underwater part is seen
   * higher (on the vertical through it), so the chopstick looks bent at the surface. */
  var STICK = { top: { x: 70, y: 30 }, A: null, B: null }, TY = 120, TEYE = { x: 368, y: 52 };
  (function () {
    var dir = { x: 0.5736, y: 0.8192 };   // 35 deg from the vertical
    var tA = (TY - STICK.top.y) / dir.y;
    STICK.A = { x: STICK.top.x + dir.x * tA, y: TY };
    STICK.B = { x: STICK.A.x + dir.x * 110, y: TY + dir.y * 110 };
  })();
  var STICK_IMG = M.apparentPoint(STICK.B, TEYE, TY, NW), STICK_P = M.surfacePoint(STICK.B, TEYE, TY, NW);
  var picStick = pic('<rect x="30" y="' + TY + '" width="300" height="' + (226 - TY) + '" fill="' + WATER + '"/>' +
    '<path d="M30,60 L30,226 L330,226 L330,60" fill="none" stroke="#94a3b8" stroke-width="4" stroke-linejoin="round"/>' + ln({ x: 30, y: TY }, { x: 330, y: TY }, WATER_EDGE, 3) +
    ln(STICK.A, STICK.B, '#b45309', 9, ' opacity="0.3" stroke-dasharray="10 7"') +
    ln(STICK.top, STICK.A, '#b45309', 9) + ln(STICK.A, STICK_IMG, '#b45309', 9, ' class="stick-image"') +
    rl(STICK.B, STICK_P, ORANGE, 2.5) + rl(STICK_P, { x: TEYE.x - 20, y: STICK_P.y + (TEYE.y - STICK_P.y) * (TEYE.x - 20 - STICK_P.x) / (TEYE.x - STICK_P.x) }, ORANGE, 2.5, null, 0.5) +
    dashed(STICK_P, STICK_IMG, PURPLE, 2.5) + eye(TEYE.x, TEYE.y, true) +
    T(STICK.B.x - 34, 192, 'chỗ thật', 'real position', lb(MUTED, 18, 'end')) + T(130, 248, 'đũa trông như gãy ở mặt nước', 'the chopstick looks bent at the surface', lb(INK, 18)), 272);

  /* Chain D4: a pool 2 m deep looks about 1.5 m deep from straight above (2 / 1.33 = 1.50). 60 px per metre. */
  var picPool = (function () {
    var top = 70, k = 60, real = top + 2 * k, seen = top + M.apparentDepth(2, NW) * k;
    return pic('<rect x="40" y="' + top + '" width="170" height="' + (real - top) + '" fill="' + WATER + '"/>' + ln({ x: 40, y: top }, { x: 210, y: top }, WATER_EDGE, 3) +
      '<path d="M40,' + (top - 16) + ' L40,' + real + ' L210,' + real + ' L210,' + (top - 16) + '" fill="none" stroke="#64748b" stroke-width="5" stroke-linejoin="round"/>' +
      ln({ x: 44, y: seen }, { x: 206, y: seen }, PURPLE, 3, ' stroke-dasharray="8 6" class="seen-bottom" data-m="' + r1(M.apparentDepth(2, NW)) + '"') +
      eye(125, 30, false) + rl({ x: 125, y: real - 4 }, { x: 125, y: 48 }, ORANGE, 3, null, 0.5) +
      ln({ x: 232, y: top }, { x: 232, y: real }, BLUE, 3) + ln({ x: 226, y: real }, { x: 238, y: real }, BLUE, 3) + ln({ x: 226, y: top }, { x: 238, y: top }, BLUE, 3) +
      ln({ x: 262, y: top }, { x: 262, y: seen }, PURPLE, 3) + ln({ x: 256, y: seen }, { x: 268, y: seen }, PURPLE, 3) + ln({ x: 256, y: top }, { x: 268, y: top }, PURPLE, 3) +
      T(272, 132, 'trông: ≈ 1,5 m', 'looks: ≈ 1.5 m', lb(PURPLE, 18, 'start')) + T(244, 210, 'thật: 2 m', 'real: 2 m', lb(BLUE, 18, 'start')), 240);
  })();

  /* Summary: the whole lesson as a picture map */
  var figMap = (function () {
    function panel(y, art, l) {
      return '<rect x="12" y="' + y + '" width="376" height="248" rx="16" fill="#ffffff" stroke="#94a3b8" stroke-width="2.5"/>' +
        grp(36, y + 8, 0.82, '<rect width="400" height="250" rx="12" fill="#f8fafc"/>' + art) +
        T(200, y + 230, l[0], l[1], lb(l[2] || INK, 18));
    }
    var perp = medium(0, 400, BY, 250) + normalLine(BX, 30, 246) + rl({ x: BX, y: 40 }, { x: BX, y: BY }, RED, 5) + rl({ x: BX, y: BY }, { x: BX, y: 236 }, BLUE, 5) +
      T(110, 92, 'i = 0°', 'i = 0°', lb(RED, 26)) + T(110, 200, 'r = 0°', 'r = 0°', lb(BLUE, 26));
    return '<svg viewBox="0 0 400 1160" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="1160" fill="#f8fafc"/>' +
      '<rect x="12" y="10" width="376" height="96" rx="18" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
      T(200, 42, 'Khúc xạ ánh sáng', 'Refraction of light', lb('#1e3a8a', 22)) +
      T(200, 88, 'n = c / v  ·  sin i / sin r = n', 'n = c / v  ·  sin i / sin r = n', lb(INK, 18)) +
      panel(120, artAngles(false), ['Không khí → nước: r < i', 'Air → water: r < i', BLUE]) +
      panel(380, artReverse(), ['Nước → không khí: r > i', 'Water → air: r > i', RED]) +
      panel(640, perp, ['Chiếu vuông góc: không gãy', 'Straight in: no bending']) +
      panel(900, artCoinImage(), ['Ảnh nằm cao hơn vật', 'The image is higher', PURPLE]) +
      '</svg>';
  })();

  /* Added 12/12/2026 (idea only from PhET Interactive Simulations "Bending Light", University of Colorado Boulder, CC BY-NC 4.0, https://phet.colorado.edu: changing the angle of incidence; words and pictures our own) */
  /* What-if on c-glass: the old pair (i = 30°, r = 19.5°) drawn faint; the new incident ray at 60° drawn bold; its refracted ray is NOT drawn ("r = ?"). */
  var picAngle60Q = (function () {
    var I = { x: 200, y: 110 };
    var oldA = M.rayPoint(I.x, I.y, 92, 30, 'up', 'left'), oldB = M.rayPoint(I.x, I.y, 100, M.refract(30, 1, NG), 'down', 'right');
    var newA = M.rayPoint(I.x, I.y, 160, 60, 'up', 'left');
    return pic(medium(14, 386, I.y, 214, 'glass') + normalLine(I.x, 18, 210) +
      ln(oldA, I, '#94a3b8', 3, rayData('incident', 30, 1, NG) + ' stroke-dasharray="8 6"') +
      ln(I, oldB, '#94a3b8', 3, rayData('refracted', M.refract(30, 1, NG), 1, NG) + ' stroke-dasharray="8 6"') +
      rl(newA, I, RED, 4.5, ' class="ray-new" data-deg="60"') +
      dot(I, INK, 5) +
      T(162, 24, '30°', '30°', lb('#64748b', 18)) + T(92, 96, 'i = 60°', 'i = 60°', lb(RED, 19)) +
      T(330, 44, 'Không khí', 'Air', lb(INK, 18)) +
      T(110, 186, 'Thuỷ tinh, n = 1,5', 'Glass, n = 1.5', lb(GLASS_EDGE, 18)) +
      T(300, 170, 'r = ?', 'r = ?', lb(ORANGE, 20)), 220);
  })();

  KL.registerLesson({
    id: 'p9-refraction',
    version: 5,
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
        scenario: q('Con đặt một đồng xu dưới đáy cái bát, rồi lùi dần ra sau cho tới khi thành bát vừa che khuất đồng xu. Con giữ yên đầu. Bây giờ một bạn rót nước từ từ vào bát.',
          'You put a coin at the bottom of a bowl, then step back until the side of the bowl just hides it. You keep your head still. Now a friend slowly pours water into the bowl.'),
        figure: { svg: figHook, alt: q('Cái bát cắt ngang, đồng xu nằm dưới đáy. Đường nhìn từ mắt đi sát miệng bát và chạm vào thành bát bên kia, không tới được đồng xu. Một cái bình đang rót nước.',
          'A bowl seen in cross-section with a coin on the bottom. The line of sight from the eye skims the rim and hits the far side, missing the coin. A jug is pouring water.') },
        prompt: q('Khi bát đầy nước, con có nhìn thấy đồng xu không?', 'When the bowl is full of water, can you see the coin?'),
        options: [
          { text: q('Không thấy, vì thành bát vẫn che đồng xu như cũ.', 'No: the side of the bowl still hides the coin as before.') },
          { text: q('Thấy lại đồng xu, dù con và cái bát không dịch chuyển.', 'Yes, the coin comes into view, though you and the bowl have not moved.') },
          { text: q('Không thấy, vì nước làm ánh sáng yếu đi nên đồng xu càng khuất.', 'No: water weakens the light, so the coin is even harder to see.') }
        ],
        answer: 1,
        reveal: q('Đồng xu hiện ra. Ánh sáng từ đồng xu đi lên, tới mặt nước thì gãy khúc, ngả thấp xuống, vượt qua miệng bát rồi vào mắt con. Mắt tưởng ánh sáng đi thẳng, nên thấy đồng xu như nổi cao lên. Tia sáng gãy khúc ở mặt nước như vậy gọi là **hiện tượng khúc xạ ánh sáng**.',
          'The coin appears. Light from the coin travels up, bends at the water surface, tilts lower, clears the rim and enters your eye. Your eye assumes light travels straight, so the coin seems to be lifted up. A ray bending at the water surface like this is called **refraction of light**.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Bàn tia sáng: không khí ở trên, nước hoặc thuỷ tinh ở dưới. Nét đứt dọc là **pháp tuyến**. Con bấm nút để đổi góc tới, đổi môi trường và đổi chiều ánh sáng, rồi so sánh góc tới i với góc khúc xạ r.',
          'The ray table: air on top, water or glass below. The dashed upright line is the **normal**. Press the buttons to change the angle of incidence, the material and the direction of the light, then compare the angle of incidence i with the angle of refraction r.'),
        widget: 'p9-refraction/ray-table',
        tasks: [
          { id: 'less', auto: true, text: q('Chiếu từ không khí vào nước. Thử ít nhất ba góc tới khác nhau. Góc khúc xạ r lớn hơn hay nhỏ hơn góc tới i?', 'Shine from air into water. Try at least three different angles of incidence. Is r bigger or smaller than i?') },
          { id: 'zero', auto: true, text: q('Đưa góc tới về 0°, tức là chiếu vuông góc với mặt nước. Tia sáng có bị gãy không?', 'Bring the angle of incidence down to 0°, shining at right angles to the water. Does the ray bend?') },
          { id: 'glass', auto: true, text: q('Đổi nước thành thuỷ tinh, giữ nguyên góc tới. Tia khúc xạ lệch lại gần pháp tuyến nhiều hơn hay ít hơn?', 'Swap the water for glass, keeping the same angle of incidence. Does the refracted ray bend more or less towards the normal?') },
          { id: 'reverse', auto: true, text: q('Đổi chiều cho ánh sáng đi từ dưới ra không khí. Bây giờ r lớn hơn hay nhỏ hơn i?', 'Reverse the light so it goes from below out into air. Is r bigger or smaller than i now?') },
          { id: 'tir', auto: true, text: q('Vẫn cho ánh sáng đi từ dưới ra, con tăng góc tới thật lớn. Tới một lúc tia khúc xạ biến mất. Con ghi lại góc tới lúc đó.', 'Still going from below, make the angle of incidence very large. At some point the refracted ray disappears. Note the angle when that happens.') }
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
          { type: 'text', text: q('Ở lớp 7, con đã biết ánh sáng đi thẳng trong không khí và bị hắt lại ở mặt gương. Bài này xem điều gì xảy ra khi ánh sáng **đi qua** mặt nước.',
            'In grade 7 you learned that light travels straight in air and bounces off a mirror. This lesson looks at what happens when light **goes through** a water surface.') },
          { type: 'chain', title: q('Ánh sáng đi qua mặt nước', 'Light crossing a water surface'), items: [
            { svg: picAir, alt: q('Đèn pin chiếu một tia sáng thẳng tới bức tường.', 'A torch shines a straight ray onto a wall.'),
              text: q('Trong không khí, ánh sáng đi theo đường thẳng. Con đã học điều này ở lớp 7.', 'In air, light travels in a straight line. You learned this in grade 7.') },
            { svg: picBend, alt: q('Đèn pin chiếu xiên xuống mặt nước. Tia sáng gãy khúc tại mặt nước; nét đứt xám chỉ đường tia sẽ đi nếu không gãy.', 'A torch shines at a slant onto water. The ray bends at the surface; a grey dashed line shows where it would go if it did not bend.'),
              text: q('Chiếu xiên từ không khí vào nước, tia sáng **gãy khúc** ngay tại mặt nước, rồi lại đi thẳng trong nước.', 'Shining at a slant from air into water, the ray **bends** right at the surface, then goes straight again in the water.') },
            { svg: picPerp, alt: q('Đèn pin chiếu thẳng đứng xuống nước. Tia sáng đi thẳng, không gãy: góc tới 0°, góc khúc xạ 0°.', 'A torch shines straight down into water. The ray goes straight on: angle of incidence 0°, angle of refraction 0°.'),
              text: q('Tia gãy khúc ở mặt phân cách gọi là **hiện tượng khúc xạ ánh sáng**. Chiếu vuông góc thì tia đi thẳng, không gãy.', 'A ray bending at the boundary is called **refraction of light**. Shine straight in, at right angles, and the ray does not bend.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**"Ánh sáng lúc nào cũng đi thẳng."** Điều này chỉ đúng khi ánh sáng đi trong một môi trường trong suốt và đồng tính, như không khí hay nước. Đi xiên qua mặt phân cách thì tia bị gãy.',
            '**"Light always goes in a straight line."** That is only true inside one clear, uniform material such as air or water. Crossing a boundary at a slant, the ray bends.') },
          { type: 'chain', title: q('Gọi tên và đo góc', 'Names and angles'), items: [
            { svg: picNames, alt: q('Tia tới màu đỏ gặp mặt nước tại điểm tới I. Pháp tuyến nét đứt vuông góc với mặt nước. Tia khúc xạ màu xanh đi xuống trong nước.', 'A red incident ray meets the water at the point of incidence I. The dashed normal is at right angles to the surface. The blue refracted ray goes down into the water.'),
              text: q('Tia tới gặp mặt phân cách tại **điểm tới I**, đi tiếp thành **tia khúc xạ**. **Pháp tuyến** vuông góc với mặt phân cách.', 'The incident ray meets the boundary at the **point of incidence I** and goes on as the **refracted ray**. The **normal** is at right angles to the boundary.') },
            { svg: picAngles, alt: q('Góc i giữa tia tới và pháp tuyến bằng 45°. Góc r giữa tia khúc xạ và pháp tuyến khoảng 32°.', 'Angle i between the incident ray and the normal is 45°. Angle r between the refracted ray and the normal is about 32°.'),
              text: q('**Góc tới** i nằm giữa tia tới và pháp tuyến. **Góc khúc xạ** r nằm giữa tia khúc xạ và pháp tuyến.', 'The **angle of incidence** i is between the incident ray and the normal. The **angle of refraction** r is between the refracted ray and the normal.') },
            { svg: picCompare, alt: q('Ba tia tới 20°, 45°, 70° cho ba tia khúc xạ khoảng 15°, 32°, 45°, đều gần pháp tuyến hơn tia tới.', 'Incident rays at 20°, 45° and 70° give refracted rays at about 15°, 32° and 45°, all closer to the normal.'),
              text: q('Từ không khí vào nước, r luôn nhỏ hơn i, tia khúc xạ lệch gần pháp tuyến. i tăng thì r cũng tăng.', 'From air into water, r is always smaller than i: the refracted ray bends towards the normal. When i grows, r grows too.') },
            { svg: picReverse, alt: q('Tia sáng đi từ nước ra không khí với góc tới khoảng 32°, ló ra với góc khúc xạ 45°, lệch xa pháp tuyến.', 'A ray goes from water into air with an angle of incidence of about 32° and leaves at 45°, bending away from the normal.'),
              text: q('Cho ánh sáng đi ngược từ nước ra không khí, tia đi đúng đường cũ. Lúc này r lớn hơn i.', 'Send the light back from water into air and it follows the same path. Now r is bigger than i.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**"Góc tới là góc giữa tia sáng và mặt nước."** Sai. Góc tới và góc khúc xạ đều đo từ **pháp tuyến**. Góc với mặt nước cộng với góc tới luôn bằng 90°.',
            '**"The angle of incidence is between the ray and the water surface."** Wrong. Both angles are measured from the **normal**. The angle with the surface plus the angle of incidence always make 90°.') },
          { type: 'check', question: { id: 'c-surface', type: 'mcq',
            figure: { svg: figSurface, alt: q('Tia sáng chiếu xuống mặt nước, hợp với mặt nước một góc 50° (cung xám). Góc tới i chưa biết.', 'A ray strikes the water making 50° with the surface (grey arc). The angle of incidence i is unknown.') },
            prompt: q('Tia sáng hợp với mặt nước một góc 50°. Góc tới i bằng bao nhiêu?', 'A ray makes 50° with the water surface. What is the angle of incidence i?'),
            options: [
              { text: q('40°', '40°'), correct: true, feedback: q('Góc tới đo từ pháp tuyến, mà pháp tuyến vuông góc với mặt nước, nên i = 90° − 50° = 40°.', 'The angle of incidence is measured from the normal, which is at right angles to the surface: i = 90° − 50° = 40°.') },
              { text: q('50°', '50°'), feedback: q('50° là góc với mặt nước. Góc tới phải đo từ pháp tuyến (nét đứt dọc).', '50° is the angle with the surface. The angle of incidence is measured from the normal (the dashed upright line).') },
              { text: q('≈ 29°', '≈ 29°'), feedback: q('Khoảng 29° là góc khúc xạ r trong nước. Đề hỏi góc tới i ở phía không khí.', 'About 29° is the angle of refraction r in the water. The question asks for the angle of incidence i, on the air side.') }
            ],
            explain: q('Luôn tìm pháp tuyến trước, rồi mới đo góc tới và góc khúc xạ.', 'Always find the normal first, then measure the angles of incidence and refraction.') } },
          { type: 'chain', title: q('Vì sao tia sáng bị gãy?', 'Why does the ray bend?'), items: [
            { svg: picSpeed, alt: q('Ba thanh dài theo tỉ lệ: tốc độ ánh sáng trong không khí khoảng 300 000 km/s, trong nước khoảng 225 000 km/s, trong thuỷ tinh khoảng 200 000 km/s.', 'Three bars to scale: light travels at about 300,000 km/s in air, 225,000 km/s in water and 200,000 km/s in glass.'),
              text: q('Ánh sáng đi trong nước và thuỷ tinh chậm hơn trong không khí. Tốc độ thay đổi ngay ở mặt phân cách.', 'Light travels more slowly in water and glass than in air. The speed changes right at the boundary.') },
            { svg: picCart, alt: q('Xe đồ chơi lăn xiên từ sàn nhẵn vào thảm. Bánh bên trái chạm thảm trước, chậm lại, nên xe quay về phía pháp tuyến.', 'A toy cart rolls at a slant from a smooth floor onto a carpet. The left wheel reaches the carpet first and slows down, so the cart turns towards the normal.'),
              text: q('Giống xe đồ chơi lăn xiên từ sàn nhẵn vào thảm, bánh chạm thảm trước chậm lại nên xe đổi hướng.', 'Like a toy cart rolling at a slant from a smooth floor onto a carpet: the wheel that reaches the carpet first slows down, so the cart turns.') },
            { svg: picIndex, alt: q('Công thức n = c / v. Không khí n khoảng 1, nước khoảng 1,33, thuỷ tinh khoảng 1,5.', 'The formula n = c / v. Air n is about 1, water about 1.33, glass about 1.5.'),
              text: q('**Chiết suất** n = c/v cho biết ánh sáng chậm đi mấy lần. n càng lớn, tia càng lệch gần pháp tuyến.', 'The **refractive index** n = c/v tells how many times slower light goes. The bigger n, the more the ray bends towards the normal.') },
            { svg: picRatio, alt: q('Bảng: góc tới 20°, 45°, 70° cho góc khúc xạ 14,9°, 32,1°, 45,0°; sin i / sin r đều bằng 1,33.', 'Table: angles of incidence 20°, 45°, 70° give angles of refraction 14.9°, 32.1°, 45.0°; sin i / sin r is 1.33 every time.'),
              text: q('Ở bàn tia sáng, đổi góc tới mấy lần thì sin i / sin r vẫn ≈ 1,33, đúng chiết suất của nước.', 'On the ray table, however often you change the angle, sin i / sin r stays about 1.33, the refractive index of water.') },
            { svg: picLaw, alt: q('Tia tới, pháp tuyến và tia khúc xạ với góc i, r; bên cạnh là công thức sin i chia sin r bằng n, khi ánh sáng đi từ không khí vào môi trường có chiết suất n.', 'An incident ray, the normal and a refracted ray with angles i and r; next to them, sin i over sin r equals n, for light going from air into a material of index n.'),
              text: q('**Định luật khúc xạ**: tia khúc xạ nằm trong mặt phẳng tới, bên kia pháp tuyến; sin i / sin r không đổi.', '**Law of refraction**: the refracted ray lies in the plane of incidence, on the other side of the normal; sin i / sin r stays the same.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Xe đồ chơi chỉ là hình ảnh so sánh, ánh sáng không có bánh xe. Chiết suất ở đây đã làm tròn: không khí ≈ 1, nước ≈ 1,33, thuỷ tinh ≈ 1,5 (tuỳ loại thuỷ tinh).',
            'The toy cart is only a comparison: light has no wheels. The indices here are rounded: air ≈ 1, water ≈ 1.33, glass ≈ 1.5 (it depends on the kind of glass).') },
          { type: 'check', question: { id: 'c-glass', type: 'mcq',
            prompt: q('Tia sáng đi từ không khí vào thuỷ tinh (n = 1,5) với góc tới 30°. Góc khúc xạ gần nhất với số nào?', 'A ray goes from air into glass (n = 1.5) with an angle of incidence of 30°. Which is closest to the angle of refraction?'),
            options: [
              { text: q('19°', '19°'), correct: true, feedback: q('sin r = sin 30° : 1,5 = 0,5 : 1,5 ≈ 0,33, nên r ≈ 19°. Vào thuỷ tinh thì r < i.', 'sin r = sin 30° / 1.5 = 0.5 / 1.5 ≈ 0.33, so r ≈ 19°. Going into glass, r < i.') },
              { text: q('30°', '30°'), feedback: q('30° là khi tia không gãy. Chỉ chiếu vuông góc (i = 0°) thì tia mới không gãy.', '30° would mean no bending. A ray goes straight on only when it comes in at right angles (i = 0°).') },
              { text: q('49°', '49°'), feedback: q('49° lớn hơn góc tới, tức là tia lệch xa pháp tuyến. Điều đó xảy ra khi đi từ thuỷ tinh ra không khí, không phải đi vào.', '49° is bigger than i, so the ray would bend away from the normal. That happens going OUT of glass into air, not in.') }
            ],
            explain: q('Từ không khí vào môi trường có chiết suất n: sin r = sin i : n, nên r luôn nhỏ hơn i.', 'From air into a material of index n: sin r = sin i / n, so r is always smaller than i.') } },
          { type: 'chain', title: q('Đồng xu "nổi lên", đũa "gãy"', 'A coin that "rises", a chopstick that "bends"'), items: [
            { svg: picCoinRay, alt: q('Bát đầy nước. Tia sáng từ đồng xu đi lên, tới mặt nước thì lệch xa pháp tuyến, vượt qua miệng bát và vào mắt.', 'A bowl full of water. A ray from the coin travels up, bends away from the normal at the surface, clears the rim and enters the eye.'),
              text: q('Ánh sáng từ đồng xu đi lên. Ra khỏi mặt nước, tia lệch xa pháp tuyến, vượt qua miệng bát rồi vào mắt.', 'Light from the coin travels up. Leaving the water it bends away from the normal, clears the rim and enters the eye.') },
            { svg: picCoinImage, alt: q('Đường kéo dài nét đứt của tia vào mắt đi ngược vào trong nước, tới ảnh của đồng xu nằm cao hơn đồng xu thật.', 'The dashed backward extension of the ray into the eye goes back into the water, to the image of the coin, higher than the real coin.'),
              text: q('Mắt tưởng ánh sáng luôn đi thẳng nên lần ngược theo nét đứt, thấy đồng xu ở chỗ cao hơn chỗ thật.', 'The eye assumes light always goes straight, so it traces back along the dashed line and sees the coin higher than it really is.') },
            { svg: picStick, alt: q('Chiếc đũa cắm xiên vào bể nước. Phần đũa trong nước trông cao lên so với chỗ thật (nét mờ), nên đũa trông như gãy ở mặt nước.', 'A chopstick dipped at a slant into a tank of water. The part under water looks higher than where it really is (faint), so the chopstick looks bent at the surface.'),
              text: q('Mọi điểm của phần đũa trong nước đều trông cao lên. Vì thế đũa trông như gãy ở mặt nước.', 'Every point of the part under water looks higher. So the chopstick looks bent at the surface.') },
            { svg: picPool, alt: q('Bể nước sâu 2 m. Nhìn thẳng từ trên xuống, đáy bể trông chỉ sâu khoảng 1,5 m.', 'A pool 2 m deep. Looking straight down, the bottom seems only about 1.5 m deep.'),
              text: q('Nhìn thẳng xuống, đáy bể sâu 2 m trông chỉ sâu khoảng 1,5 m, vì 2 : 1,33 ≈ 1,5.', 'Looking straight down, a pool 2 m deep looks only about 1.5 m deep, because 2 / 1.33 ≈ 1.5.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**"Cái đũa bị nước làm gãy thật."** Rút đũa ra thì đũa vẫn thẳng. Chỉ có ánh sáng từ phần đũa trong nước bị gãy khúc ở mặt nước, nên mắt thấy đũa gãy.',
            '**"The water really bends the chopstick."** Pull it out and it is still straight. Only the light from the underwater part bends at the surface, so the eye sees a bent chopstick.') },
          { type: 'callout', kind: 'warning', text: q('Làm thí nghiệm cùng bố mẹ. Dùng **đèn pin**, không dùng bút laser. Không chiếu đèn vào mắt ai. Lau khô nước đổ ra sàn để khỏi trơn ngã.',
            'Do the experiments with a parent. Use a **torch**, not a laser pointer. Never shine light into anyone\'s eyes. Wipe up spilt water so nobody slips.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ: ở giữa là Khúc xạ ánh sáng với n = c/v và sin i / sin r. Bốn nhánh: từ không khí vào nước r nhỏ hơn i; từ nước ra không khí r lớn hơn i; chiếu vuông góc thì không gãy; ảnh của đồng xu trong nước nằm cao hơn đồng xu thật.',
            'Diagram: Refraction of light in the centre with n = c/v and sin i / sin r. Four branches: from air into water r is smaller than i; from water into air r is bigger than i; straight in there is no bending; the image of a coin under water is higher than the real coin.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picBend, alt: q('Tia sáng gãy khúc tại mặt nước.', 'A ray bends at the water surface.'),
            text: q('Đi xiên qua mặt phân cách, tia sáng bị gãy, đó là khúc xạ.', 'Crossing a boundary at a slant, a ray bends: that is refraction.') },
          { svg: picAngles, alt: q('Góc i và góc r đo từ pháp tuyến.', 'Angles i and r are measured from the normal.'),
            text: q('Góc tới i và góc khúc xạ r đều đo từ pháp tuyến.', 'Both i and r are measured from the normal.') },
          { svg: picCompare, alt: q('Ba tia từ không khí vào nước, tia khúc xạ gần pháp tuyến hơn.', 'Three rays from air into water; the refracted rays are closer to the normal.'),
            text: q('Không khí vào nước: r < i. Nước ra không khí: r > i.', 'Air into water: r < i. Water into air: r > i.') },
          { svg: picPerp, alt: q('Tia chiếu vuông góc đi thẳng.', 'A ray coming straight in goes straight on.'),
            text: q('Chiếu vuông góc (i = 0°) thì tia đi thẳng, không gãy.', 'Straight in (i = 0°): the ray does not bend.') },
          { svg: picLaw, alt: q('Định luật khúc xạ: sin i / sin r = n.', 'The law of refraction: sin i / sin r = n.'),
            text: q('n = c/v. Từ không khí vào: sin i / sin r = n.', 'n = c/v. From air: sin i / sin r = n.') },
          { svg: picCoinImage, alt: q('Ảnh của đồng xu cao hơn đồng xu thật.', 'The image of the coin is higher than the real coin.'),
            text: q('Vật trong nước trông cao hơn chỗ thật, nên đũa trông như gãy.', 'Things under water look higher, so a chopstick looks bent.') }
        ],
        links: [
          { lesson: 'p7-reflection', note: q('Pháp tuyến và cách đo góc giống hệt bài phản xạ. Khác ở chỗ phản xạ thì góc phản xạ bằng góc tới, còn khúc xạ thì r khác i (trừ khi i = 0°).',
            'The normal and the way we measure angles are exactly as in the reflection lesson. The difference: in reflection the two angles are equal, in refraction r differs from i (unless i = 0°).') },
          { lesson: 'p7-light-shadow', note: q('Ánh sáng đi thẳng trong một môi trường đồng tính, như ở bài tia sáng và vùng tối. Tia sáng chỉ gãy khi đi xiên qua mặt phân cách.',
            'Light travels straight inside one uniform material, as in the lesson on rays and shadows. It only bends when it crosses a boundary at a slant.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-measure', type: 'mcq', kind: 'find-error',
            prompt: q('Chiếu đèn từ không khí vào nước với góc tới 45°. Minh đo góc giữa tia khúc xạ và **mặt nước** được 58°, rồi ghi "góc khúc xạ r = 58°". Minh sai ở đâu?',
              'Light goes from air into water with an angle of incidence of 45°. Minh measures 58° between the refracted ray and the **water surface**, and writes "angle of refraction r = 58°". What is wrong?'),
            options: [
              { text: q('Phải đo từ pháp tuyến, nên r = 90° − 58° = 32°', 'It must be measured from the normal: r = 90° − 58° = 32°'), correct: true,
                feedback: q('Góc khúc xạ nằm giữa tia khúc xạ và pháp tuyến. Pháp tuyến vuông góc với mặt nước, nên r = 90° − 58° = 32°, nhỏ hơn 45° như bàn tia sáng cho thấy.', 'The angle of refraction is between the refracted ray and the normal. The normal is at right angles to the surface, so r = 90° − 58° = 32°, smaller than 45° as the ray table showed.') },
              { text: q('Không sai, vì góc khúc xạ đo từ mặt nước là đúng cách', 'Nothing: measuring the angle of refraction from the surface is right'),
                feedback: q('Nếu đo từ mặt nước thì r = 58° lớn hơn i = 45°, tức là tia lệch xa pháp tuyến. Nhưng từ không khí vào nước, tia luôn lệch lại gần pháp tuyến.', 'Measured from the surface, r = 58° would be bigger than i = 45°, bending away from the normal. But from air into water, the ray always bends towards the normal.') },
              { text: q('Sai vì r phải bằng góc tới, giống như phản xạ: 45°', 'Wrong because r must equal i, as in reflection: 45°'),
                feedback: q('Góc bằng nhau là luật của phản xạ. Khi khúc xạ, tia đổi hướng, nên r khác i (trừ khi i = 0°).', 'Equal angles is the law of reflection. In refraction the ray changes direction, so r differs from i (unless i = 0°).') }
            ],
            explain: q('Góc tới và góc khúc xạ đều đo từ pháp tuyến. Góc với mặt nước = 90° − góc đo từ pháp tuyến.', 'Both angles are measured from the normal. The angle with the surface = 90° minus the angle from the normal.') },

          { id: 'p-perp', type: 'mcq', kind: 'predict',
            prompt: q('Con chiếu đèn pin thẳng đứng từ trên xuống mặt nước trong chậu, vuông góc với mặt nước. Tia sáng trong nước đi thế nào?', 'You shine a torch straight down onto the water in a basin, at right angles to the surface. How does the ray go in the water?'),
            options: [
              { text: q('Đi thẳng xuống đáy, không đổi hướng', 'Straight down to the bottom, no change of direction'), correct: true,
                feedback: q('Góc tới bằng 0° thì góc khúc xạ cũng bằng 0°. Ở bàn tia sáng, đưa góc tới về 0° thì tia không gãy.', 'With i = 0°, r = 0° too. On the ray table, at 0° the ray did not bend.') },
              { text: q('Gãy lệch sang một bên, vì đi vào môi trường mới', 'It bends to one side, because it enters a new material'),
                feedback: q('Vào môi trường mới thì tốc độ đổi, nhưng tia chỉ gãy khi đi xiên. Chiếu vuông góc thì cả "hai bánh xe" chạm thảm cùng lúc, nên không rẽ.', 'The speed changes, but the ray only bends when it comes in at a slant. Straight in, both "wheels" reach the carpet together, so there is no turn.') },
              { text: q('Bị hắt ngược lên hết, không đi vào nước được', 'It all bounces back up and cannot enter the water'),
                feedback: q('Chỉ một phần nhỏ ánh sáng bị phản xạ. Phần lớn vẫn đi vào nước, nên đáy chậu được chiếu sáng.', 'Only a little of the light is reflected. Most of it enters the water, which is why the bottom of the basin is lit.') }
            ],
            explain: q('Tia sáng chiếu vuông góc với mặt phân cách thì truyền thẳng, không bị khúc xạ.', 'A ray that meets the boundary at right angles goes straight on without refracting.') },

          { id: 'p-glass', type: 'mcq', kind: 'what-if',
            prompt: q('Góc tới vẫn là 45°, nhưng con đổi nước (n = 1,33) thành thuỷ tinh (n = 1,5). Góc khúc xạ thay đổi thế nào?', 'The angle of incidence stays at 45°, but you swap the water (n = 1.33) for glass (n = 1.5). How does the angle of refraction change?'),
            options: [
              { text: q('Nhỏ hơn: khoảng 28° thay vì 32°', 'Smaller: about 28° instead of 32°'), correct: true,
                feedback: q('Thuỷ tinh có chiết suất lớn hơn, ánh sáng đi chậm hơn nữa, nên tia lệch gần pháp tuyến hơn: sin r = 0,707 : 1,5 ≈ 0,47, r ≈ 28°.', 'Glass has a bigger index and slows light more, so the ray bends closer to the normal: sin r = 0.707 / 1.5 ≈ 0.47, r ≈ 28°.') },
              { text: q('Lớn hơn, vì thuỷ tinh đặc hơn nên đẩy tia ra xa', 'Bigger, because glass is denser and pushes the ray away'),
                feedback: q('Chiết suất lớn hơn làm tia lệch **lại gần** pháp tuyến, không phải ra xa. Con thử ở bàn tia sáng, đổi sang thuỷ tinh sẽ thấy r giảm.', 'A bigger index bends the ray **towards** the normal, not away. Try it on the ray table: switch to glass and r goes down.') },
              { text: q('Không đổi, vì góc tới vẫn là 45°', 'No change, because i is still 45°'),
                feedback: q('Góc khúc xạ phụ thuộc cả góc tới lẫn chiết suất. Đổi môi trường là đổi n, nên r đổi.', 'The angle of refraction depends on both i and the index. A new material means a new n, so r changes.') }
            ],
            explain: q('Cùng góc tới, môi trường có chiết suất càng lớn thì góc khúc xạ càng nhỏ.', 'For the same angle of incidence, the bigger the index, the smaller the angle of refraction.') },

          { id: 'p-index', type: 'numeric', kind: 'compute',
            prompt: q('Ánh sáng đi trong một loại thuỷ tinh với tốc độ khoảng 200 000 km/s. Trong chân không, tốc độ ánh sáng là c = 300 000 km/s. Chiết suất của loại thuỷ tinh này bằng bao nhiêu?',
              'Light travels through a kind of glass at about 200,000 km/s. In a vacuum its speed is c = 300,000 km/s. What is the refractive index of this glass?'),
            answer: 1.5, tolerance: 0.01,
            commonErrors: [
              { value: 0.67, feedback: q('0,67 là v : c, con chia ngược rồi. Chiết suất n = c : v, luôn lớn hơn 1 vì ánh sáng trong môi trường đi chậm hơn trong chân không.', '0.67 is v / c, upside down. n = c / v, always more than 1, because light is slower in a material than in a vacuum.') },
              { value: 100000, feedback: q('100 000 là hiệu hai tốc độ. Chiết suất phải là thương của c chia cho v.', '100,000 is the difference of the two speeds. The index is a quotient: c divided by v.') }
            ],
            wrongFeedback: q('Dùng n = c : v với c = 300 000 km/s và v = 200 000 km/s.', 'Use n = c / v with c = 300,000 km/s and v = 200,000 km/s.'),
            explain: q('n = c : v = 300 000 : 200 000 = 1,5. Ánh sáng trong thuỷ tinh này chậm hơn trong chân không 1,5 lần.', 'n = c / v = 300,000 / 200,000 = 1.5. Light in this glass is 1.5 times slower than in a vacuum.') },

          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: q('Mỗi trường hợp sau, tia khúc xạ lệch thế nào so với tia tới?', 'In each case, how does the refracted ray turn compared with the incident ray?'),
            buckets: [
              { id: 'toward', label: q('r < i: lệch gần pháp tuyến', 'r < i: towards the normal') },
              { id: 'away', label: q('r > i: lệch xa pháp tuyến', 'r > i: away from the normal') },
              { id: 'none', label: q('Không gãy', 'No bending') }
            ],
            items: [
              { text: q('Từ không khí vào nước, i = 40°', 'Air into water, i = 40°'), bucket: 'toward', feedback: q('Vào môi trường ánh sáng đi chậm hơn thì tia lệch gần pháp tuyến, r ≈ 29°.', 'Into a slower material, the ray bends towards the normal: r ≈ 29°.') },
              { text: q('Từ không khí vào thuỷ tinh, i = 60°', 'Air into glass, i = 60°'), bucket: 'toward', feedback: q('Thuỷ tinh có chiết suất n = 1,5 lớn hơn không khí nên r ≈ 35°.', 'Glass has n = 1.5, more than air: r ≈ 35°.') },
              { text: q('Từ nước ra không khí, i = 30°', 'Water into air, i = 30°'), bucket: 'away', feedback: q('Ra môi trường ánh sáng đi nhanh hơn thì tia lệch xa pháp tuyến, r ≈ 42°.', 'Into a faster material, the ray bends away from the normal: r ≈ 42°.') },
              { text: q('Từ thuỷ tinh ra không khí, i = 20°', 'Glass into air, i = 20°'), bucket: 'away', feedback: q('Ra không khí thì r > i, tính được r ≈ 31°.', 'Out into air, r > i: r ≈ 31°.') },
              { text: q('Từ không khí vào nước, i = 0°', 'Air into water, i = 0°'), bucket: 'none', feedback: q('Chiếu vuông góc thì r = 0°, tia đi thẳng.', 'Straight in, r = 0°: the ray goes straight on.') },
              { text: q('Từ nước vào thuỷ tinh, i = 40°', 'Water into glass, i = 40°'), bucket: 'toward', feedback: q('Thuỷ tinh (1,5) có chiết suất lớn hơn nước (1,33), nên tia vẫn lệch gần pháp tuyến, r ≈ 35°.', 'Glass (1.5) has a bigger index than water (1.33), so the ray still bends towards the normal: r ≈ 35°.') }
            ],
            explain: q('Đi vào môi trường có chiết suất lớn hơn thì r < i; vào môi trường có chiết suất nhỏ hơn thì r > i; i = 0° thì không gãy.', 'Into a material with a bigger index, r < i; into a smaller index, r > i; at i = 0° there is no bending.') },

          { id: 'p-why', type: 'mcq', kind: 'explain',
            prompt: q('Vì sao tia sáng bị gãy khúc khi đi xiên từ không khí vào nước?', 'Why does a ray bend when it goes at a slant from air into water?'),
            options: [
              { text: q('Vì tốc độ ánh sáng trong nước nhỏ hơn trong không khí', 'Because light travels more slowly in water than in air'), correct: true,
                feedback: q('Tốc độ đổi ở mặt phân cách. Phần chùm sáng vào nước trước bị chậm lại trước, nên cả chùm đổi hướng, như xe đồ chơi lăn vào thảm.', 'The speed changes at the boundary. The side of the beam that enters first slows first, so the whole beam turns, like the toy cart on the carpet.') },
              { text: q('Vì nước nặng hơn không khí nên kéo tia sáng chúi xuống', 'Because water is heavier than air and pulls the ray down'),
                feedback: q('Nếu nước kéo tia xuống thì tia đi từ nước ra không khí cũng phải chúi xuống. Thực tế tia đó lại lệch xa pháp tuyến, đi theo đúng đường cũ.', 'If water pulled rays down, a ray leaving water would also dip. In fact it bends away from the normal, back along the old path.') },
              { text: q('Vì mặt nước hút tia sáng lại gần như nam châm', 'Because the water surface attracts the ray like a magnet'),
                feedback: q('Nếu mặt nước hút tia thì tia phải lệch về phía mặt nước, tức xa pháp tuyến. Thực tế từ không khí vào nước, tia lệch lại gần pháp tuyến.', 'If the surface attracted the ray, it would bend towards the surface, away from the normal. In fact from air into water it bends towards the normal.') }
            ],
            explain: q('Ánh sáng bị khúc xạ vì tốc độ ánh sáng thay đổi khi đi từ môi trường này sang môi trường khác.', 'Light refracts because its speed changes as it passes from one material into another.') },

          { id: 'p-reverse', type: 'mcq', kind: 'what-if',
            prompt: q('Từ không khí vào nước, tia tới 45° cho tia khúc xạ khoảng 32°. Nếu chiếu ngược từ trong nước, góc tới 32°, thì tia ló ra không khí thế nào?',
              'From air into water, an incident ray at 45° gives a refracted ray at about 32°. If light goes the other way, from the water at 32°, how does it leave into air?'),
            options: [
              { text: q('Đi đúng đường tia tới cũ, r ≈ 45°', 'Back along the old incident ray, r ≈ 45°'), correct: true,
                feedback: q('Đường đi của ánh sáng đảo chiều được, đi ngược lại thì tia theo đúng đường cũ. Ở bàn tia sáng, chiều từ dưới ra cho r > i.', 'Light paths can be reversed: going back, the ray follows the same path. On the ray table, from below gave r > i.') },
              { text: q('Vẫn lệch gần pháp tuyến, r ≈ 24°', 'Still towards the normal, r ≈ 24°'),
                feedback: q('Lệch gần pháp tuyến chỉ xảy ra khi đi vào môi trường có chiết suất lớn hơn. Ra không khí thì ngược lại.', 'Bending towards the normal only happens going into a bigger index. Out into air it is the other way.') },
              { text: q('Không gãy nữa, vẫn đi tiếp với r = 32°', 'No bending this time, still at r = 32°'),
                feedback: q('Tia vẫn đi xiên qua mặt phân cách nên vẫn bị khúc xạ. Chỉ khi i = 0° thì tia mới không gãy.', 'The ray still crosses the boundary at a slant, so it still refracts. Only at i = 0° is there no bending.') }
            ],
            explain: q('Khi đổi chiều, ánh sáng đi đúng đường cũ, nên từ nước ra không khí thì r > i.', 'Reversed, light retraces its path: from water into air, r > i.') },

          { id: 'p9-ref-whatif-change-angle', type: 'mcq', kind: 'what-if',
            prompt: q('Chiếu tia sáng từ không khí vào thuỷ tinh (n = 1,5) với góc tới 30° thì góc khúc xạ khoảng 19,5°. Nếu tăng góc tới lên 60°, góc khúc xạ mới thế nào?',
              'Shining light from air into glass (n = 1.5) at 30° gives a 19.5° refracted angle. If you raise the angle of incidence to 60°, what happens to r?'),
            figure: { svg: picAngle60Q, alt: q('Tia sáng chiếu từ không khí vào thuỷ tinh n = 1,5 với góc tới tăng từ 30° lên 60°, kèm dấu hỏi cho góc khúc xạ mới.', 'Light ray entering glass (n = 1.5) from air with incidence angle raised from 30° to 60°, with a question mark for the new refracted angle.') },
            options: [
              { text: q('Tăng lên khoảng 35°, nhưng vẫn nhỏ hơn 60°', 'Increases to about 35°, still smaller than 60°'), correct: true,
                feedback: q('Đúng! Theo định luật khúc xạ, sin r = sin 60° / 1,5 ≈ 0,577 nên r ≈ 35,3° (lớn hơn 19,5° nhưng vẫn nhỏ hơn i = 60°).', 'Right! By Snell\'s law, sin r = sin 60° / 1.5 ≈ 0.577, so r ≈ 35.3° (larger than 19.5° but still less than 60°).') },
              { text: q('Giữ nguyên 19,5° vì chiết suất thuỷ tinh không đổi', 'Stays 19.5° because glass keeps the same index'),
                feedback: q('Tỉ số sin i / sin r không đổi bằng 1,5, nên khi góc tới i tăng thì góc khúc xạ r cũng phải tăng theo.', 'The ratio sin i / sin r stays 1.5, so when angle i increases, refracted angle r must also increase.') },
              { text: q('Tăng gấp đôi lên đúng 39° vì góc tới tăng gấp đôi', 'Exactly doubles to 39° because i doubled'),
                feedback: q('Định luật khúc xạ tỉ lệ theo sin i và sin r chứ không tỉ lệ thẳng theo số đo góc, nên r ≈ 35,3° chứ không phải 39°.', 'Refraction relates sin i and sin r, not the raw angles directly, so r ≈ 35.3° rather than 39°.') }
            ],
            explain: q('Vì sin i / sin r = 1,5 nên khi i = 60° ta có sin r = sin 60° / 1,5 ≈ 0,577 ⇒ r ≈ 35,3°.', 'Since sin i / sin r = 1.5, at i = 60° we get sin r = sin 60° / 1.5 ≈ 0.577, giving r ≈ 35.3°.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Khúc xạ có ở quanh con: bể cá, bể bơi, cốc nước trên bàn. Biết vật trong nước trông cao hơn chỗ thật giúp con khỏi nhầm, và giữ an toàn khi ở gần nước.',
          'Refraction is all around you: fish tanks, swimming pools, a glass of water on the table. Knowing that things under water look higher than they are keeps you from being fooled, and keeps you safe near water.'),
        questions: [
          { id: 'a-pool', type: 'numeric', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 497\" role=\"img\" aria-label=\"Sơ đồ nối truyền thẳng ánh sáng lớp 7 với khúc xạ ánh sáng làm đáy bể trông nông hơn\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"217\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Lớp 7: Truyền thẳng trong 1</text><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"76\" font-size=\"22\">môi trường</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"99\" font-size=\"18\">Gr 7: Straight line in 1 medium</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"133\" font-size=\"24\">Nước → Không khí</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"158\" font-size=\"19\">Water → Air</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"190\" font-size=\"22\">Tia sáng bị gãy xa pháp tuyến</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"213\" font-size=\"18\">Ray bends away from normal</text></g><path d=\"M200,237 L200,265 M193,256 L200,265 L207,256\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"271\" width=\"372\" height=\"212\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"305\" font-size=\"22\">Mắt nhìn đáy bể</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"328\" font-size=\"18\">Apparent depth</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"362\" font-size=\"24\">Ảnh ảo cao hơn đáy thật</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"387\" font-size=\"19\">The image looks higher than the</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"410\" font-size=\"19\">real bottom</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"442\" font-size=\"22\">Đáy bể trông nông hơn 2 m</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"465\" font-size=\"18\">Bottom looks shallower than 2 m</text></g></svg>", alt: {"vi":"Tia sáng từ đáy bể khúc xạ khi đi từ nước ra không khí nên mắt thấy ảnh đáy bể nông hơn độ sâu thật.","en":"Light from the pool floor refracts leaving water into air, making the floor appear shallower."} },
            figure: { svg: picPool, alt: q('Bể nước sâu 2 m, nhìn thẳng từ trên xuống thì đáy trông nông hơn.', 'A pool 2 m deep; looking straight down, the bottom seems shallower.') },
            prompt: q('Một bể bơi sâu 2 m. Nhìn thẳng từ trên xuống, đáy bể trông chỉ sâu khoảng bao nhiêu mét? (Chiết suất của nước là 1,33; làm tròn tới 0,1 m.)',
              'A swimming pool is 2 m deep. Looking straight down, about how deep does the bottom seem? (The refractive index of water is 1.33; round to 0.1 m.)'),
            answer: 1.5, tolerance: 0.05, unit: q('m', 'm'),
            commonErrors: [
              { value: 2.7, feedback: q('2 × 1,33 ≈ 2,7 m là nhân. Đáy bể trông **nông hơn**, nên phải chia: 2 : 1,33.', '2 × 1.33 ≈ 2.7 m is multiplying. The bottom looks **shallower**, so divide: 2 / 1.33.') },
              { value: 2, feedback: q('2 m là độ sâu thật. Ánh sáng từ đáy bị khúc xạ ở mặt nước nên đáy trông cao lên.', '2 m is the real depth. Light from the bottom refracts at the surface, so the bottom seems raised.') }
            ],
            wrongFeedback: q('Nhìn thẳng xuống, độ sâu trông thấy bằng độ sâu thật chia cho chiết suất.', 'Looking straight down, the depth you see is the real depth divided by the index.'),
            explain: q('2 : 1,33 ≈ 1,5 m. Bể trông nông hơn thật, nên đừng bao giờ nhảy xuống chỗ chưa biết sâu bao nhiêu.', '2 / 1.33 ≈ 1.5 m. A pool looks shallower than it is, so never jump into water when you do not know how deep it is.') },

          { id: 'a-pebble', type: 'mcq', kind: 'real-world',
            prompt: q('Con muốn dùng que chạm vào một viên sỏi dưới đáy chậu nước, nhìn xiên từ bên cạnh. Con nên chọc que tới chỗ nào?', 'You want to touch a pebble at the bottom of a basin of water with a stick, looking in at a slant. Where should you aim the stick?'),
            options: [
              { text: q('Thấp hơn chỗ con nhìn thấy viên sỏi một chút', 'A little lower than where you see the pebble'), correct: true,
                feedback: q('Ảnh của viên sỏi nằm cao hơn viên sỏi thật, như ảnh đồng xu trong bát. Vì thế phải nhắm thấp hơn chỗ mình thấy.', 'The image of the pebble is higher than the real pebble, like the coin in the bowl. So aim below where you see it.') },
              { text: q('Đúng chỗ con nhìn thấy viên sỏi, vì mắt không lừa', 'Exactly where you see it, because eyes do not lie'),
                feedback: q('Mắt lần ngược theo đường thẳng, nhưng ánh sáng đã gãy ở mặt nước. Chỗ con thấy là ảnh, cao hơn viên sỏi thật.', 'The eye traces back in a straight line, but the light bent at the surface. What you see is the image, higher than the real pebble.') },
              { text: q('Cao hơn chỗ con thấy, vì nước đẩy viên sỏi nổi lên', 'Higher than where you see it, because water lifts the pebble'),
                feedback: q('Viên sỏi vẫn nằm ở đáy. Chỉ có ảnh của viên sỏi mới trông cao lên, nên que phải chọc thấp hơn chứ không cao hơn.', 'The pebble is still on the bottom. Only its image looks raised, so the stick must go lower, not higher.') }
            ],
            explain: q('Vật trong nước trông cao hơn chỗ thật, nên phải nhắm thấp hơn chỗ mình nhìn thấy.', 'Things under water look higher than they are, so aim lower than where you see them.') },

          { id: 'a-legs', type: 'mcq', kind: 'real-world',
            prompt: q('Đứng trong bể bơi và nhìn xuống, con thấy chân mình trông ngắn hơn bình thường. Vì sao?', 'Standing in a pool and looking down, your legs look shorter than usual. Why?'),
            options: [
              { text: q('Ánh sáng từ chân gãy ở mặt nước nên chân trông nâng lên', 'Light from the legs bends at the surface, so they look raised'), correct: true,
                feedback: q('Mỗi điểm của chân trong nước đều trông cao lên, bàn chân ở sâu nhất trông nâng lên nhiều nhất, nên cả chân trông ngắn lại.', 'Every point of the legs under water looks raised, the deepest (the feet) most of all, so the legs look shorter.') },
              { text: q('Nước lạnh làm chân co lại thật, lên bờ mới dài ra', 'Cold water really shrinks your legs until you get out'),
                feedback: q('Chân không co lại, giống cái đũa rút khỏi nước vẫn thẳng. Chỉ có hình ảnh mắt nhìn thấy bị thay đổi.', 'Your legs do not shrink, just as a chopstick out of the water is still straight. Only what the eye sees changes.') },
              { text: q('Mặt nước phản xạ như gương nên con chỉ thấy ảnh của chân', 'The surface reflects like a mirror, so you see a reflection'),
                feedback: q('Ánh sáng từ chân đi **xuyên qua** mặt nước lên mắt con, đó là khúc xạ. Ảnh phản xạ trên mặt nước thì nằm ở phía trên, không phải chân con.', 'Light from your legs goes **through** the surface up to your eyes: that is refraction. A reflection in the surface would show what is above the water, not your legs.') }
            ],
            explain: q('Khúc xạ ở mặt nước làm vật trong nước trông cao hơn và gần hơn so với thật.', 'Refraction at the surface makes things under water look higher and closer than they really are.') }
        ],
        mission: q('Cùng bố mẹ, con làm lại thí nghiệm đồng xu: đặt đồng xu dưới đáy một cái bát không trong suốt, lùi lại tới khi vừa khuất, rồi nhờ bố mẹ rót nước từ từ vào bát. Sau đó cắm một chiếc đũa xiên vào cốc nước và nhìn từ bên cạnh. Chỉ dùng nước thường và đèn pin, không dùng bút laser, không chiếu đèn vào mắt.',
          'With a parent, redo the coin experiment: put a coin at the bottom of a bowl you cannot see through, step back until it just disappears, then ask your parent to pour water in slowly. Then dip a chopstick at a slant into a glass of water and look from the side. Use only tap water and a torch, never a laser pointer, and do not shine light into anyone\'s eyes.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'what', front: q('Hiện tượng khúc xạ ánh sáng là gì?', 'What is refraction of light?'),
            back: q('Tia sáng truyền xiên góc từ môi trường trong suốt này sang môi trường trong suốt khác thì bị gãy khúc tại mặt phân cách.', 'A ray going at a slant from one clear material into another bends at the boundary between them.') },
          { id: 'measure', front: q('Góc tới và góc khúc xạ đo từ đâu? Vì sao không đo từ mặt nước?', 'What are the angles of incidence and refraction measured from? Why not from the surface?'),
            back: q('Đo từ pháp tuyến tại điểm tới. Góc với mặt nước bằng 90° trừ góc tới, đó là một góc khác.', 'From the normal at the point of incidence. The angle with the surface is 90° minus the angle of incidence: a different angle.'),
            figure: { svg: picAngles, alt: q('Góc i và góc r đo từ pháp tuyến.', 'Angles i and r measured from the normal.') } },
          { id: 'in-out', front: q('Từ không khí vào nước thì r so với i thế nào? Ngược lại thì sao?', 'From air into water, how does r compare with i? And the other way?'),
            back: q('Không khí vào nước: r < i, tia lệch gần pháp tuyến. Nước ra không khí: r > i, tia lệch xa pháp tuyến.', 'Air into water: r < i, towards the normal. Water into air: r > i, away from the normal.') },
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
            back: q('Phản xạ: tia hắt trở lại môi trường cũ, góc phản xạ bằng góc tới (gương). Khúc xạ: tia đi sang môi trường mới, r khác i (đũa trong cốc nước).', 'Reflection: the ray bounces back into the same material, equal angles (a mirror). Refraction: the ray goes into the new material, r differs from i (a chopstick in water).') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("p9-refraction", [
 {
  "q": "a-pebble",
  "img": "pebble-in-water-basin",
  "h": 225,
  "alt": {
   "vi": "Một chậu nhựa trong suốt chứa đầy nước tĩnh đặt trên sân nắng, dưới đáy có một viên sỏi xám nhẵn và phía trên có chiếc que gỗ mảnh.",
   "en": "A clear plastic basin of clean still water on a sunny courtyard floor with a smooth gray pebble at the bottom and a thin wooden stick held above."
  }
 },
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
