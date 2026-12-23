/* [Opus] s4-water-cycle widgets (Khoa học 4): "s4-water-cycle/cycle-lab".
 *
 * Two views, all buttons (no dragging):
 *   1. "cycle":  sea, sun, mountain, river. "Nắng chiếu" makes water vapour rise from the sea (3 units of vapour);
 *                "Lên cao, gặp lạnh" turns one unit of vapour into cloud each press (the cloud gets thicker: 1, 2, 3);
 *                when the cloud is heavy (3) "Mưa" makes it rain on the mountain; "Chảy về biển" sends the rain water
 *                down the river into the sea, and the loop can start again.
 *   2. "filter": a plastic bottle cut in half, the top turned upside down into the bottom. Fill the gravel, sand and
 *                charcoal layers (cotton is always at the neck), pour dirty water, watch how cloudy the water that comes
 *                out is (3 = very cloudy ... 0 = clear). Then "Uống được chưa?": clear water still has germs, so it must be boiled.
 *
 * Pure model (no DOM, unit-tested): KL.widgets['s4-water-cycle/cycle-lab'].model
 *   STAGES = ['evaporation', 'condensation', 'rain', 'flow'], LAYERS = ['gravel', 'sand', 'charcoal'], CLOUD_MAX = 3, VAPOUR_MAX = 3
 *   next(stage)            -> the stage after `stage` ('start' -> 'evaporation', 'flow' -> 'evaporation': the cycle repeats)
 *   start()                -> { stage: 'start', vapour: 0, cloud: 0, loops: 0 }
 *   check(s, action)       -> null when the action can happen now, else a reason code
 *                             ('flow-first' | 'vapour-up' | 'cloud-heavy' | 'no-vapour' | 'no-cloud' | 'cloud-thin' | 'no-rain')
 *   act(s, action)         -> new state (actions 'sun' | 'cool' | 'rain' | 'flow'); an action that cannot happen returns s unchanged
 *   canRain(cloud)         -> cloud >= CLOUD_MAX
 *   filter(layers)         -> { layers, turbidity: 3 - number of different layers, boiled: false, germs: true, safeToDrink: false }
 *   boil(state)            -> same state with boiled: true, germs: false, safeToDrink: turbidity === 0
 *   sceneSvg(o), filterSvg(fs) -> SVG markup strings (also used by lesson.js, so the pictures match the lab)
 * Picture classes (tests count them): class="vap" one dashed ring of water vapour, "cloud" one cloud (data-level 1..3),
 *   "rain" one falling rain drop, "drop" one small drop of water, "germ" one germ (bacterium), "mud" one speck of mud,
 *   "layer layer-<name>" one filter layer, "slot" one empty layer place, "sea", "land", "river", "out-water" (data-turbidity).
 * Simplifications (said in the lesson's "model" callout): evaporation from soil and leaves, rain soaking into the ground
 *   and snow are left out; one press = one step.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var STAGES = ['evaporation', 'condensation', 'rain', 'flow'];
  var LAYERS = ['gravel', 'sand', 'charcoal'];
  var CLOUD_MAX = 3, VAPOUR_MAX = 3;
  var STAGE_NAME = {
    start: { vi: 'chưa bắt đầu', en: 'not started' },
    evaporation: { vi: 'bay hơi', en: 'evaporation' },
    condensation: { vi: 'ngưng tụ', en: 'condensation' },
    rain: { vi: 'mưa', en: 'rain' },
    flow: { vi: 'chảy về biển', en: 'flowing to the sea' }
  };
  var LAYER_NAME = {
    gravel: { vi: 'sỏi', en: 'gravel' }, sand: { vi: 'cát', en: 'sand' },
    charcoal: { vi: 'than', en: 'charcoal' }, cotton: { vi: 'bông', en: 'cotton' }
  };

  /* ---------------------------------------------------------------- drawing (strings, no DOM) */
  var WATER = '#7dd3fc', BLUE = '#0369a1', GLASS = '#475569', INK = '#1e293b', VAP = '#64748b';
  var C_EVAP = '#c2410c', C_COND = '#2563eb', C_RAIN = '#0369a1', C_FLOW = '#0e7490';
  function n1(v) { return +(+v).toFixed(1); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  /** bilingual label (Rule 91: Grade 4 VI >= 21, EN >= 18, gap >= 1.15 * fs; plain <text> when VI === EN) */
  function T(x, y, vi, en, size, fill, anchor) {
    var fs = Math.max(21, size || 21);
    var a = ' x="' + x + '" text-anchor="' + (anchor || 'middle') + '" fill="' + (fill || INK) + '" font-weight="800"';
    if (!en || en === vi) {
      return '<text' + a + ' y="' + y + '" font-size="' + fs + '">' + esc(vi) + '</text>';
    }
    var enFs = Math.max(18, Math.round(fs * 0.82));
    var gap = Math.ceil(fs * 1.15);
    return '<g class="bi-svg"><text class="vi"' + a + ' y="' + y + '" font-size="' + fs + '">' + esc(vi) + '</text>' +
      '<text class="en"' + a + ' y="' + (y + gap) + '" font-size="' + enFs + '">' + esc(en) + '</text></g>';
  }
  function arrow(x1, y1, x2, y2, color, width) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 15;
    return '<path class="arrow" d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + ' M' + n1(x2 - L * Math.cos(a - 0.5)) + ',' + n1(y2 - L * Math.sin(a - 0.5)) + ' L' + x2 + ',' + y2 +
      ' L' + n1(x2 - L * Math.cos(a + 0.5)) + ',' + n1(y2 - L * Math.sin(a + 0.5)) + '" fill="none" stroke="' + color + '" stroke-width="' + (width || 6) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  /** dashed ring = water vapour (it cannot be seen); one class="vap" per ring */
  function vap(x, y, r) { return '<circle class="vap" cx="' + n1(x) + '" cy="' + n1(y) + '" r="' + (r || 6) + '" fill="none" stroke="' + VAP + '" stroke-width="2.5" stroke-dasharray="4 3"/>'; }
  /** one drop of liquid water (teardrop, point up); cls 'drop' or 'rain' */
  function drop(x, y, r, fill, cls) {
    return '<path class="' + (cls || 'drop') + '" d="M' + n1(x) + ',' + n1(y - r * 1.7) + ' C' + n1(x + r) + ',' + n1(y - r * 0.4) + ' ' + n1(x + r) + ',' + n1(y + r) + ' ' + n1(x) + ',' + n1(y + r) +
      ' C' + n1(x - r) + ',' + n1(y + r) + ' ' + n1(x - r) + ',' + n1(y - r * 0.4) + ' ' + n1(x) + ',' + n1(y - r * 1.7) + ' Z" fill="' + (fill || '#38bdf8') + '" stroke="' + BLUE + '" stroke-width="2"/>';
  }
  /** a cloud, w wide; heavy clouds are grey. One class="cloud" group. */
  function cloud(cx, cy, w, heavy, level) {
    var k = w / 100, fill = heavy ? '#cbd5e1' : '#ffffff', line = heavy ? '#64748b' : '#94a3b8';
    var s = '<g class="cloud"' + (level ? ' data-level="' + level + '"' : '') + '>';
    var P = [[-34, 6, 18], [-14, -6, 22], [10, -8, 22], [32, 4, 18], [0, 10, 20], [-24, 14, 14], [24, 14, 14]];
    P.forEach(function (p) { s += '<circle cx="' + n1(cx + p[0] * k) + '" cy="' + n1(cy + p[1] * k) + '" r="' + n1(p[2] * k) + '" fill="' + fill + '" stroke="' + line + '" stroke-width="2.5"/>'; });
    P.forEach(function (p) { s += '<circle cx="' + n1(cx + p[0] * k) + '" cy="' + n1(cy + p[1] * k) + '" r="' + n1(p[2] * k - 2) + '" fill="' + fill + '"/>'; });
    return s + '</g>';
  }
  function sun(x, y, r) {
    var s = '<g class="sun">';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      s += '<line x1="' + n1(x + Math.cos(a) * (r + 5)) + '" y1="' + n1(y + Math.sin(a) * (r + 5)) + '" x2="' + n1(x + Math.cos(a) * (r + 13)) + '" y2="' + n1(y + Math.sin(a) * (r + 13)) + '" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>';
    }
    return s + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fbbf24" stroke="#f59e0b" stroke-width="3"/></g>';
  }
  function snowflake(x, y, r) {
    var s = '<g class="snow" stroke="#2563eb" stroke-width="3" stroke-linecap="round">';
    for (var i = 0; i < 3; i++) {
      var a = i * Math.PI / 3, dx = Math.cos(a) * r, dy = Math.sin(a) * r;
      s += '<line x1="' + n1(x - dx) + '" y1="' + n1(y - dy) + '" x2="' + n1(x + dx) + '" y2="' + n1(y + dy) + '"/>';
    }
    return s + '</g>';
  }
  function flame(x, y, s) {
    s = s || 1;
    return '<path d="M' + x + ',' + y + ' C' + n1(x - 12 * s) + ',' + n1(y - 10 * s) + ' ' + n1(x - 8 * s) + ',' + n1(y - 22 * s) + ' ' + x + ',' + n1(y - 30 * s) +
      ' C' + n1(x + 8 * s) + ',' + n1(y - 22 * s) + ' ' + n1(x + 12 * s) + ',' + n1(y - 10 * s) + ' ' + x + ',' + y + ' Z" fill="#f97316" stroke="#c2410c" stroke-width="2"/>' +
      '<path d="M' + x + ',' + n1(y - 2) + ' C' + n1(x - 5 * s) + ',' + n1(y - 8 * s) + ' ' + n1(x - 3 * s) + ',' + n1(y - 14 * s) + ' ' + x + ',' + n1(y - 18 * s) +
      ' C' + n1(x + 3 * s) + ',' + n1(y - 14 * s) + ' ' + n1(x + 5 * s) + ',' + n1(y - 8 * s) + ' ' + x + ',' + n1(y - 2) + ' Z" fill="#fde047"/>';
  }
  /** one germ (bacterium), seen through a magnifier */
  function germ(x, y, rot) {
    return '<g class="germ" transform="rotate(' + (rot || 0) + ' ' + n1(x) + ' ' + n1(y) + ')">' +
      '<path d="M' + n1(x + 10) + ',' + n1(y) + ' q6,-5 12,0 t10,0" fill="none" stroke="#3f6212" stroke-width="2" stroke-linecap="round"/>' +
      '<ellipse cx="' + n1(x) + '" cy="' + n1(y) + '" rx="11" ry="6" fill="#a3e635" stroke="#3f6212" stroke-width="2.5"/>' +
      '<circle cx="' + n1(x - 3) + '" cy="' + n1(y - 1) + '" r="1.8" fill="#3f6212"/><circle cx="' + n1(x + 4) + '" cy="' + n1(y + 1) + '" r="1.8" fill="#3f6212"/></g>';
  }
  function mud(x, y, r) { return '<circle class="mud" cx="' + n1(x) + '" cy="' + n1(y) + '" r="' + (r || 3.5) + '" fill="#78350f"/>'; }
  /** magnifier lens centred (cx,cy), radius r, handle to the bottom right; inner = what is seen through it */
  function magnifier(cx, cy, r, inner, tint) {
    var h1 = { x: cx + r * 0.72, y: cy + r * 0.72 };
    return '<line x1="' + n1(h1.x) + '" y1="' + n1(h1.y) + '" x2="' + n1(h1.x + r * 0.5) + '" y2="' + n1(h1.y + r * 0.5) + '" stroke="#334155" stroke-width="9" stroke-linecap="round"/>' +
      '<circle class="lens" cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (tint || '#f0f9ff') + '" stroke="#334155" stroke-width="5"/>' + (inner || '');
  }
  function tick(x, y, k) { k = k || 1; return '<path class="tick" d="M' + x + ',' + y + ' l' + 10 * k + ',' + 12 * k + ' l' + 20 * k + ',-' + 26 * k + '" fill="none" stroke="#15803d" stroke-width="' + 6 * k + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, k) { k = k || 1; var d = 22 * k; return '<path class="cross" d="M' + x + ',' + y + ' l' + d + ',' + d + ' M' + (x + d) + ',' + y + ' l-' + d + ',' + d + '" stroke="#dc2626" stroke-width="' + 6 * k + '" stroke-linecap="round"/>'; }
  /** a glass with sloping sides: top width wt, bottom width wb, height h, bottom at y = b */
  function vessel(cx, b, wt, wb, h) {
    return {
      half: function (y) { return wb / 2 + (wt - wb) / 2 * (y / h); },
      body: function (y0, y1, fill, opacity, cls) {
        var a = this.half(y0) - 3, c = this.half(y1) - 3;
        return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="M' + n1(cx - a) + ',' + n1(b - y0) + ' L' + n1(cx + a) + ',' + n1(b - y0) + ' L' + n1(cx + c) + ',' + n1(b - y1) +
          ' L' + n1(cx - c) + ',' + n1(b - y1) + ' Z" fill="' + fill + '"' + (opacity != null ? ' fill-opacity="' + opacity + '"' : '') + '/>';
      },
      outline: function () {
        return '<path class="vessel" d="M' + n1(cx - wt / 2 - 4) + ',' + (b - h) + ' L' + n1(cx - wt / 2) + ',' + (b - h + 4) + ' L' + n1(cx - wb / 2) + ',' + b + ' L' + n1(cx + wb / 2) + ',' + b +
          ' L' + n1(cx + wt / 2) + ',' + (b - h + 4) + ' L' + n1(cx + wt / 2 + 4) + ',' + (b - h) + '" fill="none" stroke="' + GLASS + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>';
      }
    };
  }

  /* ---------- the landscape, viewBox 0 0 400 300 ---------- */
  var VAP_POS = [[156, 206], [182, 190], [144, 184], [170, 166], [154, 148], [184, 140], [146, 124], [174, 112], [158, 96]];
  var RAIN_POS = [[236, 118], [262, 130], [288, 116], [314, 128], [248, 150], [274, 158], [300, 146], [326, 152], [224, 142]];
  var CLOUD_W = [0, 72, 100, 128];
  var SC = { cloud: { x: 280, y: 66 } };
  function sceneInner(o) {
    o = o || {};
    var s = '<rect width="400" height="300" rx="16" fill="#f0f9ff"/>';
    s += sun(44, 44, 20);
    s += '<path class="land" d="M200,232 Q232,214 262,190 L318,150 L362,176 L400,164 V284 Q400,300 384,300 H200 Z" fill="#86efac" stroke="#16a34a" stroke-width="2.5" stroke-linejoin="round"/>';
    s += '<rect x="371" y="200" width="7" height="22" fill="#92400e"/><circle cx="374" cy="194" r="14" fill="#22c55e" stroke="#15803d" stroke-width="2"/>';
    var rw = o.flow ? 12 : 9;
    s += '<path class="river" d="M326,166 C304,196 276,212 248,222 S212,236 194,240" fill="none" stroke="#38bdf8" stroke-width="' + rw + '" stroke-linecap="round"/>';
    s += '<path class="sea" d="M0,228 H202 V300 H16 Q0,300 0,284 Z" fill="' + WATER + '"/>';
    var wave = 'M0,228';
    for (var i = 0; i < 8; i++) wave += ' q12.5,-6 25,0';
    s += '<path d="' + wave + '" fill="none" stroke="' + BLUE + '" stroke-width="3"/>';
    var nv = Math.max(0, Math.min(VAPOUR_MAX, o.vapour || 0)) * 3;
    for (var v = 0; v < nv; v++) s += vap(VAP_POS[v][0], VAP_POS[v][1]);
    if (o.cold) s += snowflake(236, 26, 11);
    var cl = Math.max(0, Math.min(CLOUD_MAX, o.cloud || 0));
    if (cl > 0) s += cloud(SC.cloud.x, SC.cloud.y, CLOUD_W[cl], cl >= CLOUD_MAX, cl);
    if (o.rain) {
      if (!cl) s += cloud(SC.cloud.x, SC.cloud.y, CLOUD_W[2], true, 0);
      RAIN_POS.forEach(function (p) { s += drop(p[0], p[1], 5, '#38bdf8', 'rain'); });
    }
    var A = o.arrows || {}, L = o.labels;
    if (A.evap) s += arrow(128, 222, 128, 124, C_EVAP) + (L ? T(8, 150, 'bay hơi', 'evaporation', 21, C_EVAP, 'start') : '');
    if (A.cond) s += arrow(178, 96, 220, 80, C_COND) + (L ? T(150, 30, 'ngưng tụ', 'condensation', 21, C_COND) : '');
    if (A.rain) s += arrow(370, 102, 370, 150, C_RAIN) + (L ? T(370, 62, 'mưa', 'rain', 21, C_RAIN) : '');
    if (A.flow) s += arrow(268, 244, 214, 260, C_FLOW) + (L ? T(322, 250, 'chảy', 'flows', 21, C_FLOW) : '');
    return s;
  }
  function sceneSvg(o) { return '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">' + sceneInner(o) + '</svg>'; }

  /* ---------- the bottle filter, viewBox 0 0 400 330 ---------- */
  var FB = { cx: 170, half: 72, yTop: 30, yStraight: 196, yNeck: 234, yEnd: 252, neckHalf: 10 };
  var SLOT = { gravel: [58, 104], sand: [104, 150], charcoal: [150, 196] };
  var TURB = [
    ['#bae6fd', 0.85], ['#d6b36a', 0.55], ['#b45309', 0.6], ['#92400e', 0.8]
  ];
  function fHalf(y) {
    if (y <= FB.yStraight) return FB.half;
    if (y >= FB.yNeck) return FB.neckHalf;
    return FB.half - (FB.half - FB.neckHalf) * (y - FB.yStraight) / (FB.yNeck - FB.yStraight);
  }
  function band(y0, y1, fill, cls, extra) {
    var a = fHalf(y0) - 3, b = fHalf(y1) - 3, cx = FB.cx;
    return '<path class="' + cls + '" d="M' + n1(cx - a) + ',' + y0 + ' L' + n1(cx + a) + ',' + y0 + ' L' + n1(cx + b) + ',' + y1 + ' L' + n1(cx - b) + ',' + y1 + ' Z" fill="' + fill + '"' + (extra || '') + '/>';
  }
  function layerSvg(name) {
    var y0 = SLOT[name][0], y1 = SLOT[name][1], s = '', x, y, i;
    if (name === 'gravel') {
      s += band(y0, y1, '#e2e8f0', 'layer layer-gravel');
      for (i = 0; i < 18; i++) {
        x = 112 + (i % 6) * 21 + (Math.floor(i / 6) % 2) * 7; y = y0 + 9 + Math.floor(i / 6) * 14;
        s += '<ellipse cx="' + x + '" cy="' + y + '" rx="10" ry="7" fill="#94a3b8" stroke="#475569" stroke-width="1.5"/>';
      }
    } else if (name === 'sand') {
      s += band(y0, y1, '#fcd34d', 'layer layer-sand');
      for (i = 0; i < 30; i++) { x = 106 + (i % 10) * 13.5 + (Math.floor(i / 10) % 2) * 6; y = y0 + 10 + Math.floor(i / 10) * 13; s += '<circle cx="' + n1(x) + '" cy="' + y + '" r="2" fill="#b45309"/>'; }
    } else {
      s += band(y0, y1, '#1f2937', 'layer layer-charcoal');
      for (i = 0; i < 12; i++) { x = 108 + (i % 6) * 21 + (Math.floor(i / 6) % 2) * 8; y = y0 + 13 + Math.floor(i / 6) * 18; s += '<rect x="' + x + '" y="' + y + '" width="9" height="7" rx="2" fill="#4b5563"/>'; }
    }
    return s;
  }
  function filterInner(fs) {
    fs = fs || {};
    var layers = fs.layers || [], res = model.filter(layers), tb = res.turbidity, boiled = !!fs.boiled, s = '';
    s += '<rect width="400" height="330" rx="16" fill="#f8fafc"/>';
    if (fs.poured) {
      s += '<path class="out-water" data-turbidity="' + tb + '" d="M95,284 H245 V314 Q245,319 240,319 H100 Q95,319 95,314 Z" fill="' + TURB[tb][0] + '" fill-opacity="' + TURB[tb][1] + '"/>';
      s += '<line x1="95" y1="284" x2="245" y2="284" stroke="' + (tb ? '#78350f' : BLUE) + '" stroke-width="2.5"/>';
      s += drop(170, 266, 4, TURB[tb][0]) + drop(170, 278, 3, TURB[tb][0]);
    }
    s += '<path d="M92,226 V314 Q92,322 100,322 H240 Q248,322 248,314 V226" fill="none" stroke="' + GLASS + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>';
    s += '<rect x="98" y="30" width="144" height="166" fill="#ffffff"/>' + band(196, 234, '#ffffff', 'neck-bg');
    LAYERS.forEach(function (name) {
      if (layers.indexOf(name) >= 0) s += layerSvg(name);
      else s += '<rect class="slot" x="104" y="' + (SLOT[name][0] + 4) + '" width="132" height="' + (SLOT[name][1] - SLOT[name][0] - 8) + '" rx="6" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 5"/>';
    });
    s += band(198, 232, '#ffffff', 'layer layer-cotton', ' stroke="#94a3b8" stroke-width="2"');
    s += '<path d="M128,206 q8,-6 16,0 t16,0 t16,0 t16,0 t16,0 M146,220 q8,-6 16,0 t16,0 t16,0" fill="none" stroke="#cbd5e1" stroke-width="2"/>';
    if (fs.poured) {
      s += '<rect class="dirty" x="101" y="36" width="138" height="22" fill="#92400e" fill-opacity="0.75"/>';
      s += '<ellipse cx="130" cy="44" rx="9" ry="4" fill="#65a30d" transform="rotate(-20 130 44)"/><ellipse cx="200" cy="46" rx="8" ry="4" fill="#65a30d" transform="rotate(25 200 46)"/>';
      s += mud(160, 50) + mud(176, 42) + mud(218, 52);
    }
    s += '<path class="vessel" d="M94,30 L98,34 L98,196 L160,234 L160,252 M246,30 L242,34 L242,196 L180,234 L180,252" fill="none" stroke="' + GLASS + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>';
    LAYERS.concat(['cotton']).forEach(function (name, i) {
      var on = name === 'cotton' || layers.indexOf(name) >= 0;
      s += T(48, 82 + i * 48, LAYER_NAME[name].vi, LAYER_NAME[name].en, 21, on ? INK : '#94a3b8');
    });
    if (fs.poured) s += T(326, 34, 'nước bẩn', 'dirty water', 21, '#92400e') + arrow(284, 78, 250, 56, '#92400e', 5);
    if (fs.poured) {
      var mx = 330, my = 190, inner = '';
      for (var m = 0; m < tb * 3; m++) inner += mud(mx - 26 + (m % 4) * 17, my - 18 + Math.floor(m / 4) * 15 + (m % 2) * 4, 3.5);
      if (!boiled) inner += germ(mx - 16, my + 18, -20) + germ(mx + 16, my - 22, 15) + germ(mx + 20, my + 14, 40) + germ(mx - 18, my - 10, 70);
      else inner += tick(mx - 15, my + 2, 1);
      s += '<line x1="246" y1="294" x2="298" y2="226" stroke="' + INK + '" stroke-width="2" stroke-dasharray="4 4"/>';
      s += magnifier(mx, my, 44, inner, tb ? '#fef3c7' : '#f0f9ff');
      s += boiled ? T(338, 274, 'đã đun sôi', 'boiled', 21, '#15803d') : T(338, 274, 'vi khuẩn', 'germs', 21, '#3f6212');
    }
    return s;
  }
  function filterSvg(fs) { return '<svg viewBox="0 0 400 330" xmlns="http://www.w3.org/2000/svg">' + filterInner(fs) + '</svg>'; }

  /* ---------------------------------------------------------------- model */
  function copy(s, patch) { var o = { stage: s.stage, vapour: s.vapour, cloud: s.cloud, loops: s.loops }; for (var k in patch) o[k] = patch[k]; return o; }
  var model = {
    STAGES: STAGES, LAYERS: LAYERS, CLOUD_MAX: CLOUD_MAX, VAPOUR_MAX: VAPOUR_MAX, STAGE_NAME: STAGE_NAME, LAYER_NAME: LAYER_NAME,
    next: function (stage) {
      if (stage === 'start') return STAGES[0];
      var i = STAGES.indexOf(stage);
      if (i < 0) throw new Error('unknown stage ' + stage);
      return STAGES[(i + 1) % STAGES.length];
    },
    start: function () { return { stage: 'start', vapour: 0, cloud: 0, loops: 0 }; },
    canRain: function (c) { return c >= CLOUD_MAX; },
    check: function (s, action) {
      if (action === 'sun') {
        if (s.stage === 'rain') return 'flow-first';
        if (s.vapour > 0) return 'vapour-up';
        if (s.cloud >= CLOUD_MAX) return 'cloud-heavy';
        return null;
      }
      if (action === 'cool') {
        if (s.vapour > 0) return null;
        if (s.cloud >= CLOUD_MAX) return 'cloud-heavy';
        if (s.stage === 'rain') return 'flow-first';
        return 'no-vapour';
      }
      if (action === 'rain') {
        if (s.cloud <= 0) return 'no-cloud';
        if (!model.canRain(s.cloud)) return 'cloud-thin';
        return null;
      }
      if (action === 'flow') return s.stage === 'rain' ? null : 'no-rain';
      throw new Error('unknown action ' + action);
    },
    act: function (s, action) {
      if (model.check(s, action)) return s;
      if (action === 'sun') return copy(s, { stage: 'evaporation', vapour: VAPOUR_MAX, cloud: 0 });
      if (action === 'cool') return copy(s, { stage: 'condensation', vapour: s.vapour - 1, cloud: s.cloud + 1 });
      if (action === 'rain') return copy(s, { stage: 'rain', vapour: 0, cloud: 0 });
      return copy(s, { stage: 'flow', vapour: 0, cloud: 0, loops: s.loops + 1 });
    },
    filter: function (layers) {
      var seen = [];
      (layers || []).forEach(function (l) {
        if (LAYERS.indexOf(l) < 0) throw new Error('unknown layer ' + l);
        if (seen.indexOf(l) < 0) seen.push(l);
      });
      seen.sort(function (a, b) { return LAYERS.indexOf(a) - LAYERS.indexOf(b); });
      return { layers: seen, turbidity: LAYERS.length - seen.length, boiled: false, germs: true, safeToDrink: false };
    },
    boil: function (st) {
      return { layers: (st.layers || []).slice(), turbidity: st.turbidity, boiled: true, germs: false, safeToDrink: st.turbidity === 0 };
    },
    sceneSvg: sceneSvg,
    filterSvg: filterSvg,
    draw: { T: T, arrow: arrow, vap: vap, drop: drop, cloud: cloud, sun: sun, snowflake: snowflake, flame: flame, germ: germ, mud: mud, magnifier: magnifier,
      tick: tick, cross: cross, vessel: vessel, sceneInner: sceneInner, filterInner: filterInner, layerSvg: layerSvg, TURB: TURB,
      colors: { evap: C_EVAP, cond: C_COND, rain: C_RAIN, flow: C_FLOW, water: WATER, blue: BLUE, glass: GLASS, ink: INK } }
  };

  /* ---------------------------------------------------------------- widget */
  var CYCLE_MSG = {
    start: { vi: 'Con bấm “Nắng chiếu” để bắt đầu quan sát.', en: 'Press “Sunshine” to start observing.' },
    sun: { vi: 'Nắng sưởi ấm mặt biển, nước bay hơi lên cao. Vòng nét đứt biểu diễn hơi nước vô hình.', en: 'Sunlight warms the sea and water evaporates upwards. Dashed rings stand for invisible vapour.' },
    cool1: { vi: 'Lên cao gặp lạnh, một phần hơi nước ngưng tụ tạo đám mây mỏng.', en: 'In cold air high up, part of the vapour condenses into a thin cloud.' },
    cool2: { vi: 'Thêm hơi nước ngưng tụ nên đám mây dày hơn, nhưng hạt nước chưa đủ nặng.', en: 'More vapour condenses so the cloud grows thicker, yet the droplets are still light.' },
    cool3: { vi: 'Hơi nước đã ngưng tụ thành rất nhiều giọt nhỏ. Đó là đám mây, giờ đã nặng. Con bấm “Mưa”.', en: 'The vapour has condensed into lots of tiny drops. That is a cloud, and it is heavy now. Press “Rain”.' },
    rain: { vi: 'Nước từ đám mây nặng rơi xuống sườn núi thành cơn mưa.', en: 'Water falls from the heavy cloud onto the mountainside as rain.' },
    flow: { vi: 'Nước mưa đổ theo dòng sông về lại biển. Con có thể bấm “Nắng chiếu” để chạy vòng mới.', en: 'Rain water runs along the river back to the sea. Press “Sunshine” to start a new loop.' },
    'flow-first': { vi: 'Nước mưa còn ở trên núi. Con bấm “Chảy về biển” trước đã.', en: 'The rain water is still on the mountain. Press “Flow to the sea” first.' },
    'vapour-up': { vi: 'Hơi nước đang bay lên rồi. Giờ con bấm “Lên cao, gặp lạnh”.', en: 'The vapour is already rising. Now press “Up high, cold air”.' },
    'cloud-heavy': { vi: 'Mây đã đủ nặng rồi. Con bấm “Mưa” xem sao.', en: 'The cloud is heavy enough. Press “Rain” and see.' },
    'no-vapour': { vi: 'Chưa có hơi nước bay lên. Con bấm “Nắng chiếu” trước đã.', en: 'There is no vapour rising yet. Press “Sunshine” first.' },
    'no-cloud': { vi: 'Chưa có mây thì chưa có mưa.', en: 'No cloud, no rain.' },
    'cloud-thin': { vi: 'Mây còn mỏng nên chưa mưa được. Con bấm thêm “Lên cao, gặp lạnh”.', en: 'The cloud is still thin, so it cannot rain yet. Press “Up high, cold air” again.' },
    'no-rain': { vi: 'Chưa có mưa thì chưa có nước chảy về biển.', en: 'No rain yet, so no water flows to the sea.' }
  };
  var CLOUD_NAME = [{ vi: 'chưa có', en: 'none' }, { vi: 'mỏng', en: 'thin' }, { vi: 'dày hơn', en: 'thicker' }, { vi: 'dày, nặng', en: 'thick and heavy' }];
  var TURB_NAME = [{ vi: 'trong', en: 'clear' }, { vi: 'hơi đục', en: 'a little cloudy' }, { vi: 'đục', en: 'cloudy' }, { vi: 'rất đục', en: 'very cloudy' }];

  function cycleLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var st = { view: 'cycle', c: model.start(), msg: CYCLE_MSG.start, f: { layers: [], poured: false, boiled: false }, fmsg: null, done: {} };
    KL.ui.addStyle('s4-water-cycle', '.swc-lab .wk-btn,.swc-lab .wk-seg button{min-height:48px;font-size:1rem;padding:.35rem .9rem}' +
      '.swc-pane[hidden]{display:none}.swc-row{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:.6rem}.swc-lab .wk-btn:disabled{opacity:.35;cursor:not-allowed}' +
      '.swc-lab .swc-fig{max-width:520px;margin:0 auto}');
    var wrap = h('div.swc-lab');
    host.appendChild(wrap);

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
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
    }
    function svgBox(markup, alt) {
      var div = h('div.swc-fig', { role: 'img', 'aria-label': KL.i18n.plain(alt) });
      div.innerHTML = markup;
      var svg = div.firstChild;
      if (svg && svg.setAttribute) { svg.setAttribute('class', 'kl-svg'); svg.setAttribute('aria-hidden', 'true'); }
      return div;
    }
    function btn(role, label, onclick) { return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: onclick }, bi(label)); }

    wrap.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn trò', en: 'Choose a game' }, [
      { value: 'cycle', label: { vi: '1. Vòng tuần hoàn', en: '1. The water cycle' } },
      { value: 'filter', label: { vi: '2. Lọc nước', en: '2. Filter water' } }
    ], function () { return st.view; }, function (v) { st.view = v; show(); }, 'view')]));

    /* ---------- view 1: the water cycle ---------- */
    var cyclePane = h('div.swc-pane'), cycleFig = h('div'), cycleOut = h('div.wk-readout', { 'data-role': 'cycle-out' });
    var cycleMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    function doAct(action) {
      var why = model.check(st.c, action);
      if (why) { st.msg = CYCLE_MSG[why]; drawCycle(); return; }
      st.c = model.act(st.c, action);
      st.msg = action === 'cool' ? CYCLE_MSG['cool' + st.c.cloud] : CYCLE_MSG[action];
      drawCycle();
      if (action === 'sun' && !st.done.evaporate) { st.done.evaporate = true; ctx.done('evaporate'); }
      if (action === 'cool' && st.c.cloud >= CLOUD_MAX && !st.done.cloud) { st.done.cloud = true; ctx.done('cloud'); }
      if (action === 'flow' && !st.done.loop) { st.done.loop = true; ctx.done('loop'); }
    }
    cyclePane.appendChild(cycleFig);
    cyclePane.appendChild(h('div.swc-row', null, [
      btn('sun', { vi: 'Nắng chiếu', en: 'Sunshine' }, function () { doAct('sun'); }),
      btn('cool', { vi: 'Lên cao, gặp lạnh', en: 'Up high, cold air' }, function () { doAct('cool'); }),
      btn('rain', { vi: 'Mưa', en: 'Rain' }, function () { doAct('rain'); }),
      btn('flow', { vi: 'Chảy về biển', en: 'Flow to the sea' }, function () { doAct('flow'); }),
      btn('reset', { vi: 'Làm lại', en: 'Start again' }, function () { st.c = model.start(); st.msg = CYCLE_MSG.start; drawCycle(); })
    ]));
    cyclePane.appendChild(cycleOut); cyclePane.appendChild(cycleMsg);
    function drawCycle() {
      var c = st.c, stage = c.stage;
      var o = { vapour: c.vapour, cloud: c.cloud, rain: stage === 'rain', flow: stage === 'flow', cold: stage === 'condensation', labels: true, arrows: {} };
      if (stage === 'evaporation') o.arrows.evap = true;
      if (stage === 'condensation') o.arrows.cond = true;
      if (stage === 'rain') o.arrows.rain = true;
      if (stage === 'flow') o.arrows.flow = true;
      KL.ui.clear(cycleFig).appendChild(svgBox(model.sceneSvg(o), { vi: 'Biển, núi, dòng sông. Đang ở bước: ' + STAGE_NAME[stage].vi, en: 'Sea, mountain and river. Now: ' + STAGE_NAME[stage].en }));
      KL.ui.clear(cycleOut);
      cycleOut.appendChild(bi({ vi: 'Bước: ' + STAGE_NAME[stage].vi, en: 'Step: ' + STAGE_NAME[stage].en }, 'span', 'wk-value'));
      cycleOut.appendChild(bi({ vi: 'Mây: ' + CLOUD_NAME[c.cloud].vi, en: 'Cloud: ' + CLOUD_NAME[c.cloud].en }, 'span', 'wk-value'));
      cycleOut.appendChild(bi({ vi: 'Số vòng: ' + c.loops, en: 'Loops: ' + c.loops }, 'span', 'wk-value'));
      KL.ui.clear(cycleMsg).appendChild(bi(st.msg));
    }

    /* ---------- view 2: the bottle filter ---------- */
    var filterPane = h('div.swc-pane'), filterFig = h('div'), filterOut = h('div.wk-readout', { 'data-role': 'filter-out' });
    var filterMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'filter-msg' });
    var layerBtns = {}, askRow = h('div.swc-row', { 'data-role': 'ask' });
    var LAYER_MSG = {
      gravel: { vi: 'Đã có lớp sỏi. Sỏi giữ lại rác to, lá cây.', en: 'Gravel is in. It holds back big bits of rubbish and leaves.' },
      sand: { vi: 'Đã có lớp cát. Cát giữ lại đất, cặn nhỏ làm nước đục.', en: 'Sand is in. It holds back the mud and small bits that make water cloudy.' },
      charcoal: { vi: 'Đã có lớp than hoạt tính. Than giữ lại màu và mùi hôi.', en: 'Activated charcoal is in. It holds back colour and bad smells.' }
    };
    function addLayer(name) {
      if (st.f.layers.indexOf(name) >= 0) return;
      st.f.layers.push(name); st.f.boiled = false;
      st.fmsg = st.f.poured ? pourMsg() : LAYER_MSG[name];
      drawFilter();
    }
    function pourMsg() {
      var tb = model.filter(st.f.layers).turbidity;
      if (tb === 3) return { vi: 'Chưa có lớp lọc nào, nước chảy ra vẫn đục ngầu.', en: 'No filter layers yet: the water comes out just as muddy.' };
      if (tb === 2) return { vi: 'Nước bớt đục một chút. Con thêm lớp khác xem.', en: 'The water is a bit less cloudy. Add another layer.' };
      if (tb === 1) return { vi: 'Nước gần trong rồi. Còn thiếu một lớp.', en: 'Almost clear. One layer is still missing.' };
      return { vi: 'Nước chảy ra đã trong. Con nhìn kính lúp rồi chọn bước tiếp theo.', en: 'The water comes out clear. Check the magnifier and pick the next step.' };
    }
    function drink() {
      var tb = model.filter(st.f.layers).turbidity;
      st.fmsg = st.f.boiled && tb === 0
        ? { vi: 'Trong trò chơi, nước đã lọc và đun sôi thì hết vi khuẩn. Ngoài đời, con không uống nước tự lọc, hãy hỏi bố mẹ.', en: 'In this game, filtered and boiled water has no germs left. In real life, do not drink water you filtered yourself. Ask your parents.' }
        : tb > 0 ? { vi: 'Chưa được! Nước còn đục cặn bẩn. Con lọc cho trong trước đã.', en: 'Not yet! The water is still muddy. Filter it clear first.' }
          : { vi: 'Chưa được! Nhìn qua kính lúp vẫn thấy vi khuẩn trong nước trong.', en: 'Not yet! Through the magnifier you can still see germs in the clear water.' };
      drawFilter();
    }
    function boilIt() {
      st.f.boiled = true;
      var r = model.boil(model.filter(st.f.layers));
      st.fmsg = r.safeToDrink
        ? { vi: 'Đun sôi diệt được vi khuẩn, nhưng không loại được hoá chất. Đây là trò chơi: ngoài đời, con không uống nước tự lọc.', en: 'Boiling kills germs, but it cannot remove chemicals. This is a game: in real life, do not drink water you filtered yourself.' }
        : { vi: 'Đun sôi diệt được vi khuẩn, nhưng nước vẫn còn cặn đất cát. Phải lọc cho trong trước đã.', en: 'Boiling kills germs, yet the water still has mud. Filter it clear first.' };
      drawFilter();
      if (r.safeToDrink && !st.done.boil) { st.done.boil = true; ctx.done('boil'); }
    }
    LAYERS.forEach(function (name) {
      layerBtns[name] = btn('layer-' + name, { vi: 'Thêm lớp ' + LAYER_NAME[name].vi, en: 'Add ' + LAYER_NAME[name].en }, function () { addLayer(name); });
    });
    var pourBtn = btn('pour', { vi: 'Đổ nước bẩn', en: 'Pour dirty water' }, function () { st.f.poured = true; st.f.boiled = false; st.fmsg = pourMsg(); drawFilter(); });
    var drinkBtn = btn('drink', { vi: 'Uống được rồi', en: 'Drink it now' }, drink);
    var boilBtn = btn('boil', { vi: 'Phải đun sôi', en: 'Boil it first' }, boilIt);
    var resetF = btn('filter-reset', { vi: 'Làm lại', en: 'Start again' }, function () { st.f = { layers: [], poured: false, boiled: false }; st.fmsg = null; drawFilter(); });
    askRow.appendChild(bi({ vi: 'Uống được chưa?', en: 'Can you drink it?' }, 'span', 'wk-label'));
    askRow.appendChild(drinkBtn); askRow.appendChild(boilBtn);
    filterPane.appendChild(filterFig);
    filterPane.appendChild(h('div.swc-row', null, LAYERS.map(function (n) { return layerBtns[n]; }).concat([pourBtn, resetF])));
    filterPane.appendChild(askRow);
    filterPane.appendChild(filterOut); filterPane.appendChild(filterMsg);
    function drawFilter() {
      var f = st.f, r = model.filter(f.layers);
      KL.ui.clear(filterFig).appendChild(svgBox(model.filterSvg(f), { vi: 'Bộ lọc nước làm từ chai nhựa cắt đôi', en: 'A water filter made from a plastic bottle cut in half' }));
      LAYERS.forEach(function (n) { layerBtns[n].disabled = f.layers.indexOf(n) >= 0; });
      askRow.hidden = !f.poured;
      drinkBtn.disabled = !f.poured; boilBtn.disabled = !f.poured || f.boiled;
      KL.ui.clear(filterOut);
      filterOut.appendChild(bi({ vi: 'Số lớp lọc: ' + r.layers.length + '/3', en: 'Filter layers: ' + r.layers.length + '/3' }, 'span', 'wk-value'));
      if (f.poured) filterOut.appendChild(bi({ vi: 'Nước chảy ra: ' + TURB_NAME[r.turbidity].vi, en: 'Water out: ' + TURB_NAME[r.turbidity].en }, 'span', 'wk-value'));
      KL.ui.clear(filterMsg).appendChild(bi(st.fmsg || { vi: 'Con bấm thêm từng lớp sỏi, cát, than, rồi bấm “Đổ nước bẩn”.', en: 'Add the layers one by one: gravel, sand, charcoal. Then press “Pour dirty water”.' }));
      if (f.poured && r.turbidity === 0 && !st.done.filter) { st.done.filter = true; ctx.done('filter'); }
    }

    wrap.appendChild(cyclePane); wrap.appendChild(filterPane);
    function show() {
      cyclePane.hidden = st.view !== 'cycle'; filterPane.hidden = st.view !== 'filter';
      if (st.view === 'cycle') drawCycle(); else drawFilter();
    }
    show();
    return { destroy: function () {} };
  }
  cycleLab.model = model;

  KL.registerWidget('s4-water-cycle/cycle-lab', cycleLab);
})(typeof window !== 'undefined' ? window : globalThis);
