/* [Opus] b7-photosynthesis widgets (KHTN 7, Bài 21–24): "b7-photosynthesis/leaf-factory".
 *
 * Three views, all buttons (no dragging):
 *   1. "factory": a leaf on a stem, the sun (or the moon), soil, a thermometer. Buttons set light (dark/dim/medium/strong),
 *                 water (short/a little short/enough), carbon dioxide (low/like outdoor air/extra) and temperature (0..50 °C,
 *                 steps of 5). The leaf gives off oxygen bubbles and sends glucose down the stem; the rate is in RELATIVE
 *                 units (0..100), not a measurement. The factor in shortest supply sets the rate.
 *   2. "iodine":  the starch test of the textbook practical (Bài 24): keep the plant in the dark for 2 days or not,
 *                 cover part of a leaf with black paper or not, put it in the sun for 4–6 hours or not, then test with iodine.
 *   3. "claim":   An says a closer lamp is always faster. The child sets carbon dioxide and water (30 °C kept), measures at four lamp
 *                 positions, judges the claim for that test, and after one test of each kind picks a better rule.
 *
 * Pure model (no DOM, unit-tested): KL.widgets['b7-photosynthesis/leaf-factory'].model
 *   LIGHT = [0, 0.3, 0.7, 1]   factor for light level 0 dark, 1 dim, 2 medium, 3 strong
 *   WATER = [0.25, 0.65, 1]    factor for water level 0 short (stomata closed), 1 a little short (half open), 2 enough (open)
 *   CO2   = [0.2, 0.55, 1]     factor for CO2 level 0 low, 1 like outdoor air, 2 extra (greenhouse)
 *   TEMP_POINTS                piecewise-linear temperature factor: 0 °C 0, 10 °C 0.2, 25–35 °C 1, 40 °C 0.5, 45 °C 0.15, 50 °C 0
 *   DEFAULT = { light: 2, water: 2, co2: 1, temp: 30 }
 *   tempFactor(t)          -> 0..1, largest (1) exactly for 25 <= t <= 35
 *   factors(s)             -> { light, water, co2, temp } (each 0..1)
 *   rate(s)                -> 0..1 = min(light, water, co2) x temp, rounded to 2 decimals.
 *                             Never decreases when light, water or CO2 goes up; stops rising once another factor is shorter
 *                             (saturation). Light 0 gives 0.
 *   limiting(s)            -> 'light' | 'water' | 'co2' | 'temp' (the smallest factor; ties in that order) or null when rate is 1
 *   stomata(s)             -> 'closed' | 'half' | 'open' (from the water level)
 *   bubbles(s)             -> oxygen bubbles drawn = round(rate x 8)
 *   glucose(s, hours)      -> glucose made, relative units = round1(rate x 10 x hours)
 *   equation()             -> { inputs: ['water','carbon dioxide'], outputs: ['glucose','oxygen'], needs: ['light','chlorophyll'],
 *                               energy: { from: 'light', to: 'chemical' }, vi, en }
 *   lampRun({ co2, water }) -> four rates at 30 °C with the lamp off / far / middle / near (light 0..3)
 *   claimHolds(run)       -> true when every step closer is faster ("closer is always faster" holds in this test)
 *   lampSvg(run|null)     -> bar chart of one test ("?" before measuring)
 *   iodine({ dark, cover, sun }) -> { open, covered, proves } colours 'blue' (starch) or 'pale' (no starch) of the uncovered
 *                             and the covered part; proves = true only for the full experiment (dark first, part covered, sun)
 *   factorySvg(s), iodineSvg(st) -> SVG strings (also used by lesson.js, so the pictures match the lab)
 * Picture classes (tests count them): "bubble" one oxygen bubble, "glucose" one glucose unit (hexagon; starch = a chain of them),
 *   "atom atom-C|O|H" one atom in a ball model, "mol mol-co2|o2|h2o" one molecule, "chloro" one chloroplast, "stoma" one stoma
 *   (data-state open|half|closed), "drop" one drop of water, "leaf" one leaf, "arrow" one arrow, "sun" the sun, "moon" the moon,
 *   "starch-blue" / "starch-pale" leaf parts after the iodine test.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* ---------------------------------------------------------------- model */
  var LIGHT = [0, 0.3, 0.7, 1];
  var WATER = [0.25, 0.65, 1];
  var CO2 = [0.2, 0.55, 1];
  var TEMP_POINTS = [[0, 0], [10, 0.2], [25, 1], [35, 1], [40, 0.5], [45, 0.15], [50, 0]];
  var DEFAULT = { light: 2, water: 2, co2: 1, temp: 30 };
  var ORDER = ['light', 'water', 'co2', 'temp'];

  function lvl(v, n) { v = Math.round(+v || 0); return Math.max(0, Math.min(n - 1, v)); }
  function r2(v) { return Math.round(v * 100) / 100; }
  function norm(s) {
    s = s || {};
    return {
      light: lvl(s.light == null ? DEFAULT.light : s.light, LIGHT.length),
      water: lvl(s.water == null ? DEFAULT.water : s.water, WATER.length),
      co2: lvl(s.co2 == null ? DEFAULT.co2 : s.co2, CO2.length),
      temp: s.temp == null ? DEFAULT.temp : +s.temp
    };
  }

  var model = {
    LIGHT: LIGHT, WATER: WATER, CO2: CO2, TEMP_POINTS: TEMP_POINTS, DEFAULT: DEFAULT, ORDER: ORDER,
    norm: norm,
    tempFactor: function (t) {
      t = +t;
      if (!(t > 0) || t >= 50) return 0;
      for (var i = 1; i < TEMP_POINTS.length; i++) {
        var a = TEMP_POINTS[i - 1], b = TEMP_POINTS[i];
        if (t <= b[0]) return r2(a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]));
      }
      return 0;
    },
    factors: function (s) {
      s = norm(s);
      return { light: LIGHT[s.light], water: WATER[s.water], co2: CO2[s.co2], temp: model.tempFactor(s.temp) };
    },
    rate: function (s) {
      var f = model.factors(s);
      return r2(Math.min(f.light, f.water, f.co2) * f.temp);
    },
    limiting: function (s) {
      var f = model.factors(s), best = null;
      ORDER.forEach(function (k) { if (best === null || f[k] < f[best]) best = k; });
      return f[best] >= 1 ? null : best;
    },
    stomata: function (s) { return ['closed', 'half', 'open'][norm(s).water]; },
    bubbles: function (s) { return Math.round(model.rate(s) * 8); },
    glucose: function (s, hours) { return Math.round(model.rate(s) * 10 * (hours == null ? 1 : hours) * 10) / 10; },
    lampRun: function (s) {
      return LIGHT.map(function (_, i) { return model.rate({ light: i, co2: s && s.co2, water: s && s.water, temp: 30 }); });
    },
    claimHolds: function (run) { return run.every(function (v, i) { return i === 0 || v > run[i - 1]; }); },
    equation: function () {
      return { inputs: ['water', 'carbon dioxide'], outputs: ['glucose', 'oxygen'], needs: ['light', 'chlorophyll'],
        energy: { from: 'light', to: 'chemical' },
        vi: 'Nước + Carbon dioxide → Glucose + Oxygen', en: 'Water + Carbon dioxide → Glucose + Oxygen' };
    },
    /** Starch test. Without the 2 days in the dark the leaf still holds old starch everywhere. A part makes new starch
     *  only if it gets light. */
    iodine: function (st) {
      st = st || {};
      var old = !st.dark;
      var open = (old || st.sun) ? 'blue' : 'pale';
      var covered = (old || (st.sun && !st.cover)) ? 'blue' : 'pale';
      return { open: open, covered: covered, proves: !!(st.dark && st.cover && st.sun) };
    }
  };

  /* ---------------------------------------------------------------- drawing (strings, no DOM) */
  var INK = '#1e293b', MUTED = '#64748b', LEAF = '#4ade80', LEAF_D = '#15803d', BLUE = '#0369a1', WATERC = '#38bdf8',
    ORANGE = '#c2410c', RED = '#dc2626', SUNC = '#f59e0b', STARCH = '#3730a3', PALE = '#f3d58a';
  function n1(v) { return +(+v).toFixed(1); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  /** bilingual label, same markup as KL.svg.t (copied so the model needs no DOM helpers) */
  function T(x, y, vi, en, size, fill, anchor) {
    size = size || 18;
    var a = ' x="' + x + '" text-anchor="' + (anchor || 'middle') + '" fill="' + (fill || INK) + '" font-weight="800"';
    var out = '<g class="bi-svg"><text' + (en && en !== vi ? ' class="vi"' : '') + a + ' y="' + y + '" font-size="' + size + '">' + esc(vi) + '</text>';
    if (en && en !== vi) out += '<text class="en"' + a + ' y="' + (y + Math.round(size * 1.05)) + '" font-size="' + Math.round(size * 0.8) + '">' + esc(en) + '</text>';
    return out + '</g>';
  }
  function arrow(x1, y1, x2, y2, color, width, dash) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 10 + (width || 5);
    return '<path class="arrow" d="M' + n1(x1) + ',' + n1(y1) + ' L' + n1(x2) + ',' + n1(y2) + '" fill="none" stroke="' + color + '" stroke-width="' + (width || 5) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>' +
      '<path d="M' + n1(x2 - L * Math.cos(a - 0.5)) + ',' + n1(y2 - L * Math.sin(a - 0.5)) + ' L' + n1(x2) + ',' + n1(y2) +
      ' L' + n1(x2 - L * Math.cos(a + 0.5)) + ',' + n1(y2 - L * Math.sin(a + 0.5)) + '" fill="none" stroke="' + color + '" stroke-width="' + (width || 5) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function sun(x, y, r, rays, len) {
    rays = rays == null ? 10 : rays; len = len == null ? 12 : len;
    var s = '<g class="sun">';
    for (var i = 0; i < rays; i++) {
      var a = i * 2 * Math.PI / rays;
      s += '<line x1="' + n1(x + Math.cos(a) * (r + 5)) + '" y1="' + n1(y + Math.sin(a) * (r + 5)) + '" x2="' + n1(x + Math.cos(a) * (r + 5 + len)) + '" y2="' + n1(y + Math.sin(a) * (r + 5 + len)) + '" stroke="' + SUNC + '" stroke-width="4" stroke-linecap="round"/>';
    }
    return s + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fbbf24" stroke="' + SUNC + '" stroke-width="3"/></g>';
  }
  /** a crescent moon: a pale disc with a disc of the background colour bg cut out of it */
  function moon(x, y, r, bg) {
    return '<g class="moon"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fef3c7" stroke="#facc15" stroke-width="2.5"/>' +
      '<circle cx="' + n1(x + r * 0.5) + '" cy="' + n1(y - r * 0.25) + '" r="' + n1(r * 0.85) + '" fill="' + (bg || '#334155') + '"/></g>';
  }
  /** half width of a leaf at t (0 = base, 1 = tip) */
  function leafW(t, half) { return half * Math.pow(Math.sin(Math.PI * t), 0.85) * (1 - 0.35 * t); }
  function leafOutline(x0, y0, len, half, ta, tb) {
    ta = ta || 0; tb = tb == null ? 1 : tb;
    var N = 28, top = [], bot = [];
    for (var i = 0; i <= N; i++) {
      var t = ta + (tb - ta) * i / N, x = x0 + len * t, w = leafW(t, half);
      top.push(n1(x) + ',' + n1(y0 - w)); bot.unshift(n1(x) + ',' + n1(y0 + w));
    }
    return 'M' + top.join(' L') + ' L' + bot.join(' L') + ' Z';
  }
  /** a leaf lying left (base, x0) to right (tip). o.fill, o.veins (default true), o.cls */
  function leaf(x0, y0, len, half, o) {
    o = o || {};
    var s = '<path class="' + (o.cls || 'leaf') + '" d="' + leafOutline(x0, y0, len, half) + '" fill="' + (o.fill || LEAF) + '" stroke="' + (o.stroke || LEAF_D) + '" stroke-width="3" stroke-linejoin="round"/>';
    if (o.veins !== false) s += veins(x0, y0, len, half, o.veinColor);
    return s;
  }
  function veins(x0, y0, len, half, color) {
    var c = color || LEAF_D, s = '<path d="M' + x0 + ',' + y0 + ' L' + n1(x0 + len * 0.97) + ',' + y0 + '" stroke="' + c + '" stroke-width="3" fill="none"/>';
    [0.18, 0.36, 0.54, 0.72].forEach(function (t) {
      var x = x0 + len * t, t2 = t + 0.13, x2 = x0 + len * t2, w = leafW(t2, half) * 0.78;
      s += '<path d="M' + n1(x) + ',' + y0 + ' Q' + n1((x + x2) / 2) + ',' + n1(y0 - w * 0.35) + ' ' + n1(x2) + ',' + n1(y0 - w) +
        ' M' + n1(x) + ',' + y0 + ' Q' + n1((x + x2) / 2) + ',' + n1(y0 + w * 0.35) + ' ' + n1(x2) + ',' + n1(y0 + w) + '" stroke="' + c + '" stroke-width="2" fill="none" opacity="0.8"/>';
    });
    return s;
  }
  function band(x0, y0, len, half, ta, tb, fill, cls) {
    return '<path class="' + cls + '" d="' + leafOutline(x0, y0, len, half, ta, tb) + '" fill="' + fill + '"/>';
  }
  function drop(x, y, r) {
    return '<path class="drop" d="M' + n1(x) + ',' + n1(y - r * 1.7) + ' C' + n1(x + r) + ',' + n1(y - r * 0.4) + ' ' + n1(x + r) + ',' + n1(y + r) + ' ' + n1(x) + ',' + n1(y + r) +
      ' C' + n1(x - r) + ',' + n1(y + r) + ' ' + n1(x - r) + ',' + n1(y - r * 0.4) + ' ' + n1(x) + ',' + n1(y - r * 1.7) + ' Z" fill="' + WATERC + '" stroke="' + BLUE + '" stroke-width="2"/>';
  }
  var ATOM = { C: ['#cbd5e1', '#334155'], O: ['#fecaca', RED], H: ['#f8fafc', '#475569'] };
  function atom(x, y, r, el) {
    return '<circle class="atom atom-' + el + '" cx="' + n1(x) + '" cy="' + n1(y) + '" r="' + n1(r) + '" fill="' + ATOM[el][0] + '" stroke="' + ATOM[el][1] + '" stroke-width="2.5"/>';
  }
  /** ball models; k = size (radius of O) */
  function co2(x, y, k) { k = k || 10; return '<g class="mol mol-co2">' + atom(x - k * 1.55, y, k, 'O') + atom(x + k * 1.55, y, k, 'O') + atom(x, y, k * 0.95, 'C') + '</g>'; }
  function o2(x, y, k) { k = k || 10; return '<g class="mol mol-o2">' + atom(x - k * 0.8, y, k, 'O') + atom(x + k * 0.8, y, k, 'O') + '</g>'; }
  function h2o(x, y, k) {
    k = k || 10; var d = k * 1.15, a1 = (90 + 52.25) * Math.PI / 180, a2 = (90 - 52.25) * Math.PI / 180;
    return '<g class="mol mol-h2o">' + atom(x + d * Math.cos(a1), y + d * Math.sin(a1), k * 0.62, 'H') + atom(x + d * Math.cos(a2), y + d * Math.sin(a2), k * 0.62, 'H') + atom(x, y, k, 'O') + '</g>';
  }
  function hexPts(x, y, r) {
    var p = [];
    for (var i = 0; i < 6; i++) { var a = (i * 60 + 30) * Math.PI / 180; p.push(n1(x + r * Math.cos(a)) + ',' + n1(y + r * Math.sin(a))); }
    return p.join(' ');
  }
  function glucose(x, y, r) { return '<polygon class="glucose" points="' + hexPts(x, y, r || 14) + '" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/>'; }
  /** starch = n glucose units joined in a chain */
  function starch(x, y, n, r) {
    r = r || 11; var s = '', dx = r * Math.sqrt(3) + 4;
    for (var i = 0; i < n; i++) {
      var cx = x + i * dx, cy = y + (i % 2 ? r * 0.5 : -r * 0.5);
      if (i) s += '<line x1="' + n1(cx - dx + r * 0.8) + '" y1="' + n1(y + (i % 2 ? -r * 0.5 : r * 0.5)) + '" x2="' + n1(cx - r * 0.8) + '" y2="' + n1(cy) + '" stroke="#b45309" stroke-width="3"/>';
      s += glucose(cx, cy, r);
    }
    return s;
  }
  function bubble(x, y, r) { return '<circle class="bubble" cx="' + n1(x) + '" cy="' + n1(y) + '" r="' + (r || 9) + '" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2.5"/>'; }
  function chloro(x, y, k, rot) {
    k = k || 1;
    var s = '<g class="chloro" transform="rotate(' + (rot || 0) + ' ' + n1(x) + ' ' + n1(y) + ')"><ellipse cx="' + n1(x) + '" cy="' + n1(y) + '" rx="' + n1(15 * k) + '" ry="' + n1(8 * k) + '" fill="#16a34a" stroke="#14532d" stroke-width="2"/>';
    for (var i = -1; i <= 1; i++) s += '<rect x="' + n1(x + i * 7 * k - 2.5 * k) + '" y="' + n1(y - 4 * k) + '" width="' + n1(5 * k) + '" height="' + n1(8 * k) + '" rx="1" fill="#bbf7d0"/>';
    return s + '</g>';
  }
  /** a stoma seen from above: two bean-shaped guard cells around a pore. state 'open' | 'half' | 'closed' */
  function stoma(cx, cy, k, state) {
    k = k || 1;
    var gap = { open: 9, half: 5, closed: 1.5 }[state || 'open'] * k, rx = 10 * k, ry = 24 * k;
    var s = '<g class="stoma" data-state="' + (state || 'open') + '">';
    s += '<ellipse cx="' + n1(cx) + '" cy="' + n1(cy) + '" rx="' + n1(gap) + '" ry="' + n1(ry * 0.72) + '" fill="#334155"/>';
    [-1, 1].forEach(function (side) {
      var x = cx + side * (gap + rx * 0.85);
      s += '<ellipse cx="' + n1(x) + '" cy="' + n1(cy) + '" rx="' + n1(rx) + '" ry="' + n1(ry) + '" fill="#86efac" stroke="' + LEAF_D + '" stroke-width="2.5"/>';
      s += '<circle cx="' + n1(x) + '" cy="' + n1(cy - ry * 0.45) + '" r="' + n1(2.6 * k) + '" fill="' + LEAF_D + '"/><circle cx="' + n1(x) + '" cy="' + n1(cy + ry * 0.45) + '" r="' + n1(2.6 * k) + '" fill="' + LEAF_D + '"/>';
    });
    return s + '</g>';
  }
  function thermo(x, top, h, frac, color) {
    var lv = top + 6 + (h - 12) * (1 - Math.max(0, Math.min(1, frac)));
    return '<g class="thermo"><rect x="' + (x - 8) + '" y="' + top + '" width="16" height="' + h + '" rx="8" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect x="' + (x - 3.5) + '" y="' + n1(lv) + '" width="7" height="' + n1(top + h + 4 - lv) + '" fill="' + color + '"/>' +
      '<circle cx="' + x + '" cy="' + (top + h + 10) + '" r="13" fill="' + color + '" stroke="' + INK + '" stroke-width="2.5"/></g>';
  }
  function cross(x, y, k) { k = k || 1; var d = 9 * k; return '<path class="cross" d="M' + n1(x - d) + ',' + n1(y - d) + ' L' + n1(x + d) + ',' + n1(y + d) + ' M' + n1(x + d) + ',' + n1(y - d) + ' L' + n1(x - d) + ',' + n1(y + d) + '" stroke="' + RED + '" stroke-width="' + n1(4.5 * k) + '" stroke-linecap="round"/>'; }

  /* ---------- the leaf factory, viewBox 0 0 400 300 ----------
   * Sun (or moon) top left; a leaf from base (100,140) to tip (330,140); the stem goes down to the soil (y 262).
   * Water goes UP the stem (blue arrow, left of the stem); glucose goes DOWN (orange arrow, right of the stem);
   * CO2 comes in from below through a stoma on the underside (x 250); oxygen bubbles rise above the leaf;
   * a thermometer on the right; a zoomed stoma (open/half/closed) bottom right. */
  var FL = { x0: 100, y0: 140, len: 230, half: 58 };
  var BUB = [[204, 78], [234, 64], [262, 76], [290, 60], [216, 44], [248, 34], [276, 24], [306, 36]];
  var CO2X = 250;
  function underside(x) { var t = (x - FL.x0) / FL.len; return FL.y0 + leafW(t, FL.half); }
  function topside(x) { var t = (x - FL.x0) / FL.len; return FL.y0 - leafW(t, FL.half); }
  function factoryInner(st, o) {
    var s = norm(st), r = model.rate(s), L = s.light, stom = model.stomata(s), nb = model.bubbles(s);
    o = o || {};
    var out = '<rect width="400" height="300" rx="16" fill="' + ['#475569', '#e2e8f0', '#e0f2fe', '#fef9c3'][L] + '"/>';
    out += '<path class="soil" d="M0,262 H400 V284 Q400,300 384,300 H16 Q0,300 0,284 Z" fill="' + ['#e3c08d', '#c08a4a', '#8b5a2b'][s.water] + '"/>';
    for (var d = 0; d < [0, 2, 4][s.water]; d++) out += drop(30 + d * 40 + (d > 1 ? 180 : 0), 284, 5);
    out += L === 0 ? moon(44, 44, 20, '#475569') : sun(44, 44, 20, [0, 6, 10, 14][L], [0, 7, 11, 15][L]);
    [[180], [130, 230], [130, 180, 230]][L - 1] && [[180], [130, 230], [130, 180, 230]][L - 1].forEach(function (tx) {   // light reaching the leaf: 1, 2 or 3 rays
      var ty = topside(tx) - 6, dx = tx - 44, dy = ty - 44, d = Math.sqrt(dx * dx + dy * dy);
      out += arrow(n1(44 + dx / d * 34), n1(44 + dy / d * 34), tx, n1(ty), '#eab308', 3, '6 5');
    });
    out += '<path d="M100,140 L100,264" stroke="#65a30d" stroke-width="9" stroke-linecap="round"/>';
    out += '<path d="M100,262 L86,290 M100,262 L112,292 M100,262 L100,296" stroke="#a16207" stroke-width="3" stroke-linecap="round"/>';
    out += leaf(FL.x0, FL.y0, FL.len, FL.half);
    [[0.22, -0.4, 20], [0.3, 0.45, -15], [0.42, -0.5, 10], [0.5, 0.35, -25], [0.62, -0.3, 15], [0.7, 0.4, 0]].forEach(function (p) {
      var x = FL.x0 + FL.len * p[0]; out += chloro(x, FL.y0 + leafW(p[0], FL.half) * p[1], 0.8, p[2]);
    });
    /* water up, glucose down */
    var night = L === 0, cBlue = night ? '#bae6fd' : BLUE, cGrey = night ? '#e2e8f0' : '#334155', cOrange = night ? '#fed7aa' : ORANGE;
    out += arrow(84, 256, 84, 176, cBlue, [2.5, 4, 5][s.water], s.water === 0 ? '5 5' : null) + T(76, 222, 'H₂O', 'H₂O', 20, cBlue, 'end');
    if (r > 0) out += '<g class="glucose-flow">' + arrow(116, 176, 116, 254, ORANGE, n1(3 + 5 * r)) + '</g>' + T(126, 240, 'glucose', 'glucose', 18, cOrange, 'start');
    /* CO2 in through a stoma on the underside */
    var uy = underside(CO2X);
    out += co2(CO2X, 246, 9) + arrow(CO2X, 230, CO2X, n1(uy + 6), cGrey, 4, stom === 'closed' ? '5 5' : null) + T(CO2X + 26, 254, 'CO₂', 'CO₂', 20, cGrey, 'start');
    if (stom === 'closed') out += cross(CO2X, uy + 18, 1);
    if (o.inset !== false) {
      out += '<line x1="' + (CO2X + 6) + '" y1="' + n1(uy) + '" x2="328" y2="212" stroke="' + MUTED + '" stroke-width="2" stroke-dasharray="4 4"/>';
      out += '<circle cx="356" cy="230" r="34" fill="#f0fdf4" stroke="' + MUTED + '" stroke-width="2.5"/>' + stoma(356, 230, 0.95, stom);
    }
    /* oxygen bubbles */
    for (var b = 0; b < nb; b++) out += bubble(BUB[b][0], BUB[b][1], 9);
    if (nb > 0) out += T(326, 92, 'O₂', 'O₂', 20, BLUE, 'start');
    /* thermometer */
    var tc = s.temp >= 40 ? RED : s.temp <= 10 ? '#2563eb' : ORANGE;
    out += thermo(376, 16, 104, s.temp / 50, tc);
    return out;
  }
  function factorySvg(st, o) { return '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">' + factoryInner(st, o) + '</svg>'; }

  /* ---------- the iodine test, viewBox 0 0 400 230 ----------
   * A leaf from (40,124) to (360,124); the black paper strip covers t = 0.42..0.6 on both sides. */
  var IL = { x0: 40, y0: 124, len: 320, half: 86, ta: 0.42, tb: 0.6 };
  function iodineInner(st) {
    st = st || {};
    var out = '<rect width="400" height="230" rx="16" fill="#f8fafc"/>';
    if (st.tested) {
      var res = model.iodine(st), col = { blue: STARCH, pale: PALE };
      out += leaf(IL.x0, IL.y0, IL.len, IL.half, { fill: col[res.open], stroke: '#78350f', veins: false, cls: 'leaf starch-' + res.open });
      if (st.cover) out += band(IL.x0, IL.y0, IL.len, IL.half, IL.ta, IL.tb, col[res.covered], 'starch-' + res.covered);
      out += veins(IL.x0, IL.y0, IL.len, IL.half, res.open === 'blue' ? '#a5b4fc' : '#b45309');
    } else {
      out += leaf(IL.x0, IL.y0, IL.len, IL.half);
      if (st.cover) out += band(IL.x0, IL.y0, IL.len, IL.half, IL.ta, IL.tb, '#111827', 'paper');
      if (st.dark) out += moon(30, 30, 16, '#f8fafc');
      if (st.sun) out += sun(368, 32, 15, 8, 8);
    }
    out += '<path d="M40,124 L18,140" stroke="' + (st.tested ? '#78350f' : LEAF_D) + '" stroke-width="5" stroke-linecap="round"/>';
    return out;
  }
  function iodineSvg(st) { return '<svg viewBox="0 0 400 230" xmlns="http://www.w3.org/2000/svg">' + iodineInner(st) + '</svg>'; }

  /* one lamp test: four bars, 1.1 px per unit of rate (0..100); "?" while nothing is measured */
  function lampSvg(run) {
    var out = '<rect width="400" height="250" rx="16" fill="#f8fafc"/><line x1="24" y1="190" x2="376" y2="190" stroke="' + INK + '" stroke-width="3"/>';
    [['Tắt', 'Off'], ['Xa', 'Far'], ['Vừa', 'Middle'], ['Gần', 'Near']].forEach(function (name, i) {
      var x = 68 + i * 88, n = run ? Math.round(run[i] * 100) : 0, y = 190 - n * 1.1;
      out += '<circle cx="' + x + '" cy="28" r="13" fill="' + ['#cbd5e1', '#fef9c3', '#fde047', '#facc15'][i] + '" stroke="' + (i ? SUNC : MUTED) + '" stroke-width="' + (i + 2) + '"/>';
      if (n) out += '<rect class="run-bar" x="' + (x - 24) + '" y="' + n1(y) + '" width="48" height="' + n1(n * 1.1) + '" fill="' + LEAF + '" stroke="' + LEAF_D + '" stroke-width="2.5"/>';
      out += T(x, run ? n1(y - 8) : 150, run ? String(n) : '?', '', 24, run ? INK : MUTED) +
        '<g class="bi-svg" text-anchor="middle" font-weight="800" fill="' + INK + '"><text class="vi" x="' + x + '" y="215" text-anchor="middle" font-size="22">' + name[0] + '</text><text class="en" x="' + x + '" y="241" text-anchor="middle" font-size="18">' + name[1] + '</text></g>';
    });
    return '<svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg">' + out + '</svg>';
  }

  model.lampSvg = lampSvg;
  model.factorySvg = factorySvg;
  model.iodineSvg = iodineSvg;
  model.draw = { T: T, arrow: arrow, sun: sun, moon: moon, leaf: leaf, leafW: leafW, leafOutline: leafOutline, veins: veins, band: band,
    drop: drop, atom: atom, co2: co2, o2: o2, h2o: h2o, glucose: glucose, starch: starch, bubble: bubble, chloro: chloro, stoma: stoma,
    thermo: thermo, cross: cross, factoryInner: factoryInner, iodineInner: iodineInner, IL: IL, FL: FL,
    colors: { ink: INK, muted: MUTED, leaf: LEAF, leafDark: LEAF_D, blue: BLUE, water: WATERC, orange: ORANGE, red: RED, sun: SUNC, starch: STARCH, pale: PALE } };

  /* ---------------------------------------------------------------- widget */
  var NAME = {
    light: { vi: 'ánh sáng', en: 'light' }, water: { vi: 'nước', en: 'water' },
    co2: { vi: 'khí carbon dioxide', en: 'carbon dioxide' }, temp: { vi: 'nhiệt độ', en: 'temperature' }
  };
  var STOMA_NAME = { open: { vi: 'mở', en: 'open' }, half: { vi: 'hé mở', en: 'half open' }, closed: { vi: 'đóng', en: 'closed' } };

  function factoryMsg(s, prevLight) {
    var lim = model.limiting(s), r = model.rate(s);
    if (s.light === 0) return { vi: 'Trong tối, diệp lục không có ánh sáng để hấp thụ nên quang hợp dừng hẳn, không có bọt oxygen cũng không có glucose.', en: 'In the dark, chlorophyll has no light to absorb, so photosynthesis stops: no oxygen bubbles, no glucose.' };
    if (r === 0) return { vi: 'Ở nhiệt độ này cây không quang hợp được nữa.', en: 'At this temperature the plant cannot photosynthesise any more.' };
    var plateau = s.light === 3 && prevLight === 2 && model.rate(Object.assign({}, s, { light: 2 })) === r;
    var head = plateau ? { vi: 'Ánh sáng đã mạnh hơn mà tốc độ không tăng! ', en: 'More light, but the rate did not go up! ' } : { vi: '', en: '' };
    var body;
    if (lim === null) body = { vi: 'Mọi yếu tố đều đủ, nhà máy lá chạy nhanh nhất mà mô hình cho phép.', en: 'Every factor is enough: the leaf factory runs as fast as this model allows.' };
    else if (lim === 'temp' && s.temp >= 40) body = { vi: 'Nóng quá (từ 40 °C trở lên) nên quang hợp giảm mạnh; tới 50 °C thì ngừng hẳn.', en: 'Too hot (40 °C or more): photosynthesis drops sharply, and at 50 °C it stops.' };
    else if (lim === 'temp' && s.temp <= 10) body = { vi: 'Lạnh quá (10 °C trở xuống) nên quang hợp rất chậm hoặc ngừng.', en: 'Too cold (10 °C or less): photosynthesis is very slow or stops.' };
    else if (lim === 'temp') body = { vi: 'Nhiệt độ đang kìm tốc độ. Thuận lợi nhất là từ 25 °C đến 35 °C.', en: 'Temperature is holding the rate back. The best range is 25 °C to 35 °C.' };
    else if (lim === 'light') body = { vi: 'Ánh sáng đang là yếu tố thiếu nhất. Thêm ánh sáng thì lá quang hợp nhanh hơn.', en: 'Light is the factor in shortest supply. More light makes the leaf work faster.' };
    else if (lim === 'water') body = { vi: 'Thiếu nước nên khí khổng khép lại, carbon dioxide khó vào lá. Nước vừa là nguyên liệu, vừa giữ cho khí khổng mở.', en: 'Short of water, the stomata close and carbon dioxide can hardly get in. Water is a raw material and also keeps the stomata open.' };
    else body = { vi: 'Khí carbon dioxide đang thiếu nhất. Thêm ánh sáng cũng không nhanh hơn, con thử tăng khí carbon dioxide xem.', en: 'Carbon dioxide is in shortest supply. More light will not help; try adding carbon dioxide.' };
    return { vi: head.vi + body.vi, en: head.en + body.en };
  }
  function iodineMsg(st) {
    if (!st.tested) return { vi: 'Con chọn cách chuẩn bị chậu cây ở ba hàng trên, rồi bấm “Thử iodine”.', en: 'Choose how to prepare the plant in the three rows above, then press “Iodine test”.' };
    var r = model.iodine(st);
    if (r.proves) return { vi: 'Phần lá có ánh sáng chuyển màu xanh tím vì có tinh bột. Phần bịt giấy đen không đổi màu vì không có ánh sáng nên lá không tạo tinh bột.', en: 'The part of the leaf that got light turns blue-black: it has starch. The covered part does not: without light the leaf makes no starch.' };
    if (!st.dark) return { vi: 'Cả lá đều xanh tím, kể cả chỗ bịt giấy đen, vì cây chưa để trong tối nên lá vẫn còn tinh bột cũ. Con cần để cây trong tối 2 ngày cho hết tinh bột cũ trước.', en: 'The whole leaf turns blue-black, even under the paper. The plant was not kept in the dark, so the leaf still had old starch. Keep it in the dark for 2 days first.' };
    if (!st.sun) return { vi: 'Cả lá không đổi màu vì không có ánh sáng nên lá không tạo ra tinh bột.', en: 'No part of the leaf changes colour: without light the leaf makes no starch.' };
    return { vi: 'Cả lá đều xanh tím vì lá đã tạo tinh bột, nhưng lại không có phần nào để so sánh. Con bịt giấy đen một phần lá để thấy rõ vai trò của ánh sáng.', en: 'The whole leaf turns blue-black: it made starch. But there is nothing to compare with. Cover part of the leaf to see what light does.' };
  }

  function leafFactory(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var st = { view: 'factory', s: norm(DEFAULT), prevLight: DEFAULT.light, cl: { co2: 2, water: 2, run: null, msg: null, yes: null, no: null, rule: null }, io: { dark: false, cover: false, sun: false, tested: false } };
    KL.ui.addStyle('b7-photosynthesis', '.bps-lab .wk-btn,.bps-lab .wk-seg button{min-height:46px;font-size:.95rem;padding:.3rem .75rem}' +
      '.bps-pane[hidden]{display:none}.bps-row{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:.6rem;align-items:center}.bps-lab .wk-btn:disabled{opacity:.35;cursor:not-allowed}' +
      '.bps-fig{max-width:520px;margin:0 auto}.bps-meter{height:14px;border-radius:7px;background:#e2e8f0;overflow:hidden;margin-top:.5rem}' +
      '.bps-meter>div{height:100%;background:#16a34a;transition:width .3s}.bps-temp{font-weight:800;min-width:4.5rem;text-align:center}');
    var wrap = h('div.bps-lab'), redraws = [];
    host.appendChild(wrap);
    function redrawSegs() { redraws.forEach(function (f) { f(); }); }

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); draw(); } }, bi(o.label)));
        });
      }
      draw();
      redraws.push(draw);
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
    }
    function svgBox(markup, alt) {
      var div = h('div.bps-fig', { role: 'img', 'aria-label': KL.i18n.plain(alt) });
      div.innerHTML = markup;
      var svg = div.firstChild;
      if (svg && svg.setAttribute) { svg.setAttribute('class', 'kl-svg'); svg.setAttribute('aria-hidden', 'true'); }
      return div;
    }
    function btn(role, label, onclick) { return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: onclick }, bi(label)); }

    wrap.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn trò', en: 'Choose a game' }, [
      { value: 'factory', label: { vi: '1. Nhà máy lá', en: '1. Leaf factory' } },
      { value: 'iodine', label: { vi: '2. Thử tinh bột', en: '2. Starch test' } },
      { value: 'claim', label: { vi: '3. Kiểm lời An', en: '3. Check An' } }
    ], function () { return st.view; }, function (v) { st.view = v; show(); }, 'view')]));

    /* ---------- view 1: the leaf factory ---------- */
    var fPane = h('div.bps-pane'), fFig = h('div'), fOut = h('div.wk-readout', { 'data-role': 'factory-out' });
    var meter = h('div', { style: 'width:0%' }), fMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var tempVal = h('span.bps-temp', { 'data-role': 'temp' });
    function setF(key, v) { if (key === 'light') st.prevLight = st.s.light; else st.prevLight = null; st.s[key] = v; drawFactory(); }
    function stepTemp(d) { st.prevLight = null; st.s.temp = Math.max(0, Math.min(50, st.s.temp + d)); drawFactory(); }
    fPane.appendChild(fFig);
    fPane.appendChild(h('div.bps-meter', { 'aria-hidden': 'true' }, [meter]));
    fPane.appendChild(fOut);
    fPane.appendChild(fMsg);
    fPane.appendChild(h('div.wk-controls', null, [
      seg({ vi: 'Ánh sáng', en: 'Light' }, [
        { value: 0, label: { vi: 'Tối', en: 'Dark' } }, { value: 1, label: { vi: 'Yếu', en: 'Dim' } },
        { value: 2, label: { vi: 'Vừa', en: 'Medium' } }, { value: 3, label: { vi: 'Mạnh', en: 'Strong' } }
      ], function () { return st.s.light; }, function (v) { setF('light', v); }, 'light'),
      seg({ vi: 'Nước trong đất', en: 'Water in the soil' }, [
        { value: 0, label: { vi: 'Thiếu', en: 'Short' } }, { value: 1, label: { vi: 'Hơi thiếu', en: 'A little short' } }, { value: 2, label: { vi: 'Đủ', en: 'Enough' } }
      ], function () { return st.s.water; }, function (v) { setF('water', v); }, 'water'),
      seg({ vi: 'Khí carbon dioxide', en: 'Carbon dioxide' }, [
        { value: 0, label: { vi: 'Ít', en: 'Low' } }, { value: 1, label: { vi: 'Như ngoài trời', en: 'Like outdoor air' } }, { value: 2, label: { vi: 'Nhiều hơn', en: 'Extra' } }
      ], function () { return st.s.co2; }, function (v) { setF('co2', v); }, 'co2'),
      h('div.wk-group', null, [bi({ vi: 'Nhiệt độ', en: 'Temperature' }, 'span', 'wk-label'),
        h('div.bps-row', null, [btn('temp-down', { vi: '− 5 °C', en: '− 5 °C' }, function () { stepTemp(-5); }), tempVal,
          btn('temp-up', { vi: '+ 5 °C', en: '+ 5 °C' }, function () { stepTemp(5); })])]),
      h('div.bps-row', null, [btn('reset', { vi: 'Về ban đầu', en: 'Reset' }, function () { st.s = norm(DEFAULT); st.prevLight = null; redrawSegs(); drawFactory(); })])
    ]));
    function drawFactory() {
      var s = st.s, r = model.rate(s), lim = model.limiting(s), stom = model.stomata(s);
      KL.ui.clear(fFig).appendChild(svgBox(factorySvg(s), { vi: 'Chiếc lá như nhà máy: nước đi lên, carbon dioxide vào qua khí khổng, ' + model.bubbles(s) + ' bọt oxygen bay ra.', en: 'A leaf as a factory: water goes up, carbon dioxide comes in through a stoma, ' + model.bubbles(s) + ' oxygen bubbles rise.' }));
      meter.style.width = Math.round(r * 100) + '%';
      tempVal.textContent = s.temp + ' °C';
      KL.ui.clear(fOut);
      fOut.appendChild(bi({ vi: 'Tốc độ quang hợp: ' + Math.round(r * 100) + '/100 (đơn vị tương đối)', en: 'Photosynthesis rate: ' + Math.round(r * 100) + '/100 (relative units)' }, 'span', 'wk-value'));
      fOut.appendChild(bi({ vi: 'Bọt oxygen: ' + model.bubbles(s), en: 'Oxygen bubbles: ' + model.bubbles(s) }, 'span', 'wk-value'));
      fOut.appendChild(bi({ vi: 'Khí khổng: ' + STOMA_NAME[stom].vi, en: 'Stomata: ' + STOMA_NAME[stom].en }, 'span', 'wk-value'));
      fOut.appendChild(bi(lim ? { vi: 'Thiếu nhất: ' + NAME[lim].vi, en: 'Shortest supply: ' + NAME[lim].en } : { vi: 'Không thiếu yếu tố nào', en: 'Nothing is short' }, 'span', 'wk-value'));
      KL.ui.clear(fMsg).appendChild(bi(factoryMsg(s, st.prevLight)));
      if (s.water === 0 && s.light > 0) ctx.done('dry');
      if ((s.temp >= 40 || s.temp <= 10) && s.light > 0) ctx.done('temp');
    }

    /* ---------- view 2: the iodine test ---------- */
    var iPane = h('div.bps-pane'), iFig = h('div'), iMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'iodine-msg' });
    function setI(key, v) { st.io[key] = v; st.io.tested = false; drawIodine(); }
    var yesNo = function (vi, en) { return [{ value: true, label: { vi: vi, en: en } }, { value: false, label: { vi: 'Không', en: 'No' } }]; };
    iPane.appendChild(iFig);
    iPane.appendChild(h('div.wk-controls', null, [
      seg({ vi: 'Bước 1. Để chậu cây trong tối 2 ngày?', en: 'Step 1. Keep the plant in the dark for 2 days?' }, yesNo('Có', 'Yes'), function () { return st.io.dark; }, function (v) { setI('dark', v); }, 'dark'),
      seg({ vi: 'Bước 2. Bịt giấy đen một phần lá (cả hai mặt)?', en: 'Step 2. Cover part of a leaf with black paper (both sides)?' }, yesNo('Có', 'Yes'), function () { return st.io.cover; }, function (v) { setI('cover', v); }, 'cover'),
      seg({ vi: 'Bước 3. Để ra nắng 4–6 giờ?', en: 'Step 3. Put it in the sun for 4–6 hours?' }, yesNo('Có', 'Yes'), function () { return st.io.sun; }, function (v) { setI('sun', v); }, 'sun')
    ]));
    iPane.appendChild(h('div.bps-row', null, [
      btn('test', { vi: 'Thử iodine', en: 'Iodine test' }, function () { st.io.tested = true; drawIodine(); }),
      btn('iodine-reset', { vi: 'Làm lại', en: 'Start again' }, function () { st.io = { dark: false, cover: false, sun: false, tested: false }; redrawSegs(); show(); })
    ]));
    iPane.appendChild(iMsg);
    function drawIodine() {
      var io = st.io;
      KL.ui.clear(iFig).appendChild(svgBox(iodineSvg(io), io.tested
        ? { vi: 'Chiếc lá sau khi tẩy màu và nhỏ iodine.', en: 'The leaf after removing its colour and adding iodine.' }
        : { vi: 'Chiếc lá xanh' + (io.cover ? ' có dải giấy đen' : ''), en: 'A green leaf' + (io.cover ? ' with a black paper strip' : '') }));
      KL.ui.clear(iMsg).appendChild(bi(iodineMsg(io)));
      if (io.tested && model.iodine(io).proves) ctx.done('iodine');
    }

    /* ---------- view 3: is "a closer lamp is always faster" true? ---------- */
    var CO2_NAME = [{ vi: 'CO₂ ít', en: 'low CO₂' }, { vi: 'CO₂ như ngoài trời', en: 'outdoor CO₂' }, { vi: 'CO₂ nhiều hơn', en: 'extra CO₂' }];
    var WATER_NAME = [{ vi: 'thiếu nước', en: 'short of water' }, { vi: 'hơi thiếu nước', en: 'a little short of water' }, { vi: 'đủ nước', en: 'enough water' }];
    var RULES = [
      { id: 'enough-water', text: { vi: 'Thêm ánh sáng luôn có ích, miễn là cây đủ nước.', en: 'More light always helps, as long as the plant has enough water.' },
        msg: { vi: 'Con đo lại với đủ nước mà CO₂ ít xem, cột Gần có cao hơn cột Vừa không?', en: 'Test again with enough water but low CO₂: is the Near bar taller than the Middle bar?' } },
      { id: 'shortest', ok: true, text: { vi: 'Thêm ánh sáng chỉ có ích khi ánh sáng đang là thứ thiếu nhất.', en: 'More light helps only while light is in shortest supply.' },
        msg: { vi: 'Đúng! Khi thứ khác thiếu hơn, dời đèn lại gần nữa cũng không nhanh hơn.', en: 'Right! When something else is shorter, moving the lamp even closer does not help.' } },
      { id: 'never', text: { vi: 'Thêm ánh sáng không bao giờ có ích cho cây.', en: 'More light never helps a plant.' },
        msg: { vi: 'Con xem lại lần đo An nói đúng, ở đó ánh sáng có làm cây nhanh hơn không?', en: 'Look back at the test where An is right: did light speed the plant up there?' } }
    ];
    var cPane = h('div.bps-pane'), cFig = h('div'), cMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'claim-msg' }), cAct = h('div.bps-row'), cLog = h('div.wk-readout', { 'data-role': 'claim-log' }), cRule = h('div');
    function setC(key, v) { st.cl[key] = v; st.cl.run = null; st.cl.msg = null; drawClaim(); }
    cPane.appendChild(bi({ vi: 'An nói: “Cứ dời đèn lại gần thì cây luôn quang hợp nhanh hơn.” Con chọn CO₂ và nước, rồi đo để kiểm tra. Lá luôn giữ 30 °C.', en: 'An says: “Moving the lamp closer always makes a plant photosynthesise faster.” Choose the CO₂ and water, then measure to check. The leaf stays at 30 °C.' }, 'p'));
    cPane.appendChild(h('div.wk-controls', null, [
      seg({ vi: 'Khí carbon dioxide', en: 'Carbon dioxide' }, [
        { value: 0, label: { vi: 'Ít', en: 'Low' } }, { value: 1, label: { vi: 'Như ngoài trời', en: 'Like outdoor air' } }, { value: 2, label: { vi: 'Nhiều hơn', en: 'Extra' } }
      ], function () { return st.cl.co2; }, function (v) { setC('co2', v); }, 'claim-co2'),
      seg({ vi: 'Nước trong đất', en: 'Water in the soil' }, [
        { value: 0, label: { vi: 'Thiếu', en: 'Short' } }, { value: 1, label: { vi: 'Hơi thiếu', en: 'A little short' } }, { value: 2, label: { vi: 'Đủ', en: 'Enough' } }
      ], function () { return st.cl.water; }, function (v) { setC('water', v); }, 'claim-water')
    ]));
    [cFig, cAct, cMsg, cLog, cRule].forEach(function (n) { cPane.appendChild(n); });
    function judge(says) {
      var c = st.cl, holds = model.claimHolds(c.run);
      if (says !== holds) {
        c.msg = holds ? { vi: 'Con so lại từng cột từ trái sang phải. Có lần dời đèn nào mà cột không cao lên không?', en: 'Compare the bars from left to right again. Is there any move where the bar does not get taller?' }
          : { vi: 'Con so kĩ cột Vừa với cột Gần. An nói “luôn” nhanh hơn.', en: 'Compare the Middle bar with the Near bar carefully. An said “always” faster.' };
      } else {
        c[holds ? 'yes' : 'no'] = { co2: c.co2, water: c.water, run: c.run };
        c.msg = holds ? { vi: 'Đúng, lần này mỗi lần dời đèn lại gần, cây đều nhanh hơn.', en: 'Right: in this test every move closer made the plant faster.' }
          : { vi: 'Đúng, lần này dời đèn tới gần mà cây không nhanh hơn. Chữ “luôn” của An sai rồi.', en: 'Right: here the closer lamp did not make the plant faster. An’s “always” is wrong.' };
        if (!(c.yes && c.no)) c.msg = holds ? { vi: c.msg.vi + ' Giờ con đổi CO₂ hoặc nước để tìm lần An nói sai.', en: c.msg.en + ' Now change the CO₂ or water to find a test where An is wrong.' }
          : { vi: c.msg.vi + ' Giờ con tìm lần An nói đúng.', en: c.msg.en + ' Now find a test where An is right.' };
      }
      drawClaim();
    }
    function drawClaim() {
      var c = st.cl, r = c.run && c.run.map(function (v) { return Math.round(v * 100); });
      KL.ui.clear(cFig).appendChild(svgBox(lampSvg(c.run), r
        ? { vi: 'Tốc độ quang hợp khi đèn tắt, xa, vừa, gần: ' + r.join(', ') + '.', en: 'Photosynthesis rate with the lamp off, far, middle, near: ' + r.join(', ') + '.' }
        : { vi: 'Bốn vị trí đèn: tắt, xa, vừa, gần. Chưa đo.', en: 'Four lamp positions: off, far, middle, near. Not measured yet.' }));
      KL.ui.clear(cAct);
      if (!c.run) cAct.appendChild(btn('measure', { vi: 'Đo ở cả bốn vị trí đèn', en: 'Measure at all four lamp positions' }, function () { c.run = model.lampRun(c); c.msg = null; drawClaim(); }));
      else {
        cAct.appendChild(btn('says-yes', { vi: 'Lần này An nói đúng', en: 'An is right this time' }, function () { judge(true); }));
        cAct.appendChild(btn('says-no', { vi: 'Lần này An nói sai', en: 'An is wrong this time' }, function () { judge(false); }));
      }
      KL.ui.clear(cMsg).appendChild(bi(c.msg || (c.run ? { vi: 'Cột cao là quang hợp nhanh (đơn vị tương đối). Con thấy lần này An nói đúng hay sai?', en: 'A tall bar means fast photosynthesis (relative units). Is An right or wrong this time?' }
        : { vi: 'Con chọn điều kiện rồi bấm nút đo.', en: 'Choose the conditions, then press the measure button.' })));
      KL.ui.clear(cLog);
      [['yes', { vi: 'An đúng khi', en: 'An is right with' }], ['no', { vi: 'An sai khi', en: 'An is wrong with' }]].forEach(function (k) {
        var x = c[k[0]]; if (!x) return;
        cLog.appendChild(bi({ vi: k[1].vi + ' ' + CO2_NAME[x.co2].vi + ', ' + WATER_NAME[x.water].vi, en: k[1].en + ' ' + CO2_NAME[x.co2].en + ', ' + WATER_NAME[x.water].en }, 'span', 'wk-value'));
      });
      KL.ui.clear(cRule);
      if (!(c.yes && c.no)) return;
      ctx.done('claim');
      cRule.appendChild(bi({ vi: 'Vậy câu nào nói đúng hơn lời An?', en: 'So which statement is better than An’s?' }, 'p', 'wk-label'));
      RULES.forEach(function (x) {
        cRule.appendChild(h('div.bps-row', null, [h('button.wk-btn', { type: 'button', 'data-role': 'rule', 'data-value': x.id, 'aria-pressed': c.rule === x.id ? 'true' : 'false',
          onclick: function () { c.rule = x.id; drawClaim(); if (x.ok) ctx.done('rule'); } }, bi(x.text))]));
        if (c.rule === x.id) cRule.appendChild(h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'rule-msg' }, bi(x.msg)));
      });
    }

    wrap.appendChild(fPane); wrap.appendChild(iPane); wrap.appendChild(cPane);
    function show() {
      fPane.hidden = st.view !== 'factory'; iPane.hidden = st.view !== 'iodine'; cPane.hidden = st.view !== 'claim';
      if (st.view === 'factory') drawFactory(); else if (st.view === 'iodine') drawIodine(); else drawClaim();
    }
    show();
    return { destroy: function () {} };
  }
  leafFactory.model = model;

  KL.registerWidget('b7-photosynthesis/leaf-factory', leafFactory);
})(typeof window !== 'undefined' ? window : globalThis);
