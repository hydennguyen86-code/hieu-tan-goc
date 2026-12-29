/* [Opus] b8-breathing widgets: "b8-breathing/chest-lab" (Science 8, the human respiratory system).
 * Version 7: five guessing games of four questions each (breathing in, breathing out, the bell jar, gas exchange, two kinds of air).
 * The child guesses first; the picture changes only after the guess. Three right first guesses in a game tick its task.
 * Not shown on purpose, because later questions ask it: the belly moving out (c-diaphragm), gas exchange at a body cell (c-tissue),
 * a hole in the jar (p-hole), a pause in breathing (p-hold), a blocked vessel (a-circulation).
 * Volumes and dot counts are RELATIVE units for the picture, not measurements.
 * The drawing functions are pure (they return SVG markup strings) and are reused by lesson.js, so pictures and lab match.
 * Classes for tests: <path class="diaphragm" data-apex>, <path class="lung" data-level>, <path class="rib">,
 *   <path class="air air-in|air-out">, <circle class="balloon" r>, <path class="sheet" data-sag>,
 *   <circle class="gas gas-O2|gas-CO2" data-where="alveolus|blood|cell">,
 *   <path class="flux flux-O2|flux-CO2" data-from data-to>, <rect class="bar bar-O2|bar-CO2" data-sample data-value>.
 * Pure model: KL.widgets['b8-breathing/chest-lab'].model (no DOM, unit-tested).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', MUTED = '#64748b', AIR = '#0284c7', O2C = '#16a34a', CO2C = '#d97706', RICH = '#dc2626', POOR = '#7c3aed',
    LUNG = '#fecdd3', LUNG_EDGE = '#e11d48', DIA = '#c2410c', SKIN = '#fde7d4', SKIN_EDGE = '#d6a77a', BONE = '#cbd5e1',
    TUBE = '#e0f2fe', TUBE_EDGE = '#0369a1';

  /* ------------------------------------------------------------------ pure model ------------------------------------------------------------------ */
  var LEVELS = 4;                  // diaphragm positions 0 (relaxed, dome high) .. 3 (contracted most, deep breath in)
  var VOL = [3, 4, 5, 6];          // lung volume at each level, relative units
  var PATH = [
    { id: 'nose', name: { vi: 'Mũi', en: 'Nose' } },
    { id: 'pharynx', name: { vi: 'Họng', en: 'Pharynx (throat)' } },
    { id: 'larynx', name: { vi: 'Thanh quản', en: 'Larynx' } },
    { id: 'trachea', name: { vi: 'Khí quản', en: 'Trachea (windpipe)' } },
    { id: 'bronchi', name: { vi: 'Phế quản', en: 'Bronchi' } },
    { id: 'alveoli', name: { vi: 'Phế nang', en: 'Alveoli' } }
  ];
  /* relative amounts (number of dots drawn) on the two sides of each exchange surface */
  var SITES = {
    lung: { sides: ['alveolus', 'blood'], amounts: { alveolus: { O2: 8, CO2: 2 }, blood: { O2: 3, CO2: 6 } } },
    tissue: { sides: ['blood', 'cell'], amounts: { blood: { O2: 8, CO2: 2 }, cell: { O2: 2, CO2: 7 } } }
  };
  /* typical rounded percentages, used ONLY as bar lengths (never printed) */
  var AIR_MIX = { inhaled: { O2: 21, CO2: 0.04 }, exhaled: { O2: 16, CO2: 4 } };

  function isLevel(n) { return typeof n === 'number' && n === Math.floor(n) && n >= 0 && n < LEVELS; }

  var model = {
    LEVELS: LEVELS, VOL: VOL, PATH: PATH, SITES: SITES, AIR_MIX: AIR_MIX,
    colors: { ink: INK, air: AIR, o2: O2C, co2: CO2C, rich: RICH, poor: POOR, lung: LUNG, lungEdge: LUNG_EDGE, diaphragm: DIA, skin: SKIN, skinEdge: SKIN_EDGE, bone: BONE, tube: TUBE, tubeEdge: TUBE_EDGE },
    /** Organs the air passes, in order: nose, pharynx, larynx, trachea, bronchi, alveoli. */
    path: function () { return PATH.map(function (p) { return p.id; }); },
    organ: function (id) { return PATH.filter(function (p) { return p.id === id; })[0] || null; },
    /** Lung volume (relative units) at a diaphragm level, null if the level is not 0..3. */
    volume: function (level) { return isLevel(level) ? VOL[level] : null; },
    /** Move the diaphragm from `prev` to `level` (0 = relaxed and high, 3 = contracted and lowest).
     *  -> { level, volume, air: 'in'|'out'|'none', muscle: 'contract'|'relax'|'hold', chest: 'bigger'|'smaller'|'same' }; null if invalid. */
    breathe: function (level, prev) {
      if (!isLevel(level)) return null;
      var p = isLevel(prev) ? prev : level, d = level - p;
      return { level: level, volume: VOL[level], air: d > 0 ? 'in' : d < 0 ? 'out' : 'none',
        muscle: d > 0 ? 'contract' : d < 0 ? 'relax' : 'hold', chest: d > 0 ? 'bigger' : d < 0 ? 'smaller' : 'same' };
    },
    /** Drawing geometry of the chest at a level: walls L/R, diaphragm edge and apex y (bigger y = lower), rib drop,
     *  balloon radius and rubber-sheet sag of the bell jar. */
    geom: function (level) {
      var n = isLevel(level) ? level : 0, edge = 236 + 8 * n, apex = 178 + 24 * n;
      return { level: n, L: 84 - 8 * n, R: 316 + 8 * n, edge: edge, apex: apex, ctrl: 2 * apex - edge, ribDrop: 28 - 8 * n,
        balloon: 20 + 5 * n, sag: 10 * n };
    },
    /** y of the diaphragm at x (quadratic dome between the two walls). */
    diaY: function (g, x) {
      var t = (x - g.L) / (g.R - g.L);
      return (1 - t) * (1 - t) * g.edge + 2 * t * (1 - t) * g.ctrl + t * t * g.edge;
    },
    /** Diffusion between two sides: 1 = from the first to the second, -1 = the other way, 0 = no net movement. */
    diffuse: function (a, b) { return a > b ? 1 : a < b ? -1 : 0; },
    /** Where O2 and CO2 go at a site ('lung' or 'tissue'): { O2: {from, to}, CO2: {from, to} }, worked out from the amounts.
     *  Without a site: { lung: ..., tissue: ... }. */
    exchange: function (site) {
      if (site == null) return { lung: model.exchange('lung'), tissue: model.exchange('tissue') };
      var S = SITES[site];
      if (!S) return null;
      var a = S.sides[0], b = S.sides[1], out = {};
      ['O2', 'CO2'].forEach(function (gas) {
        var d = model.diffuse(S.amounts[a][gas], S.amounts[b][gas]);
        out[gas] = d > 0 ? { from: a, to: b } : d < 0 ? { from: b, to: a } : null;
      });
      return out;
    },
    /** Exhaled air compared with inhaled air: 'less' | 'more' | 'same' for each gas. */
    compareAir: function () {
      function cmp(g) { var i = AIR_MIX.inhaled[g], e = AIR_MIX.exhaled[g]; return e < i ? 'less' : e > i ? 'more' : 'same'; }
      return { O2: cmp('O2'), CO2: cmp('CO2'), water: 'more', N2: 'same' };
    },
    /** Exhaled air still holds oxygen (most of the oxygen breathed in goes back out). */
    exhaledHasO2: function () { return AIR_MIX.exhaled.O2 > 0 && AIR_MIX.exhaled.O2 > AIR_MIX.exhaled.CO2; }
  };

  /* ------------------------------------------------------------------ drawing (pure strings) ------------------------------------------------------------------ */
  function T(x, y, vi, en, size, fill, anchor) { return KL.svg.t(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  /** label with a white halo so it reads on top of the drawing */
  function TH(x, y, vi, en, size, fill, anchor) { return '<g stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke">' + T(x, y, vi, en, size, fill, anchor) + '</g>'; }
  function carrow(cls, x1, y1, x2, y2, color, w, data) {
    return KL.svg.arrow(x1, y1, x2, y2, color, w).replace('<path ', '<path class="' + cls + '"' + (data || '') + ' ');
  }
  function r1(x) { return Math.round(x * 10) / 10; }
  function mix(c1, c2, t) {
    var a = parseInt(c1.slice(1), 16), b = parseInt(c2.slice(1), 16);
    var ch = [16, 8, 0].map(function (s) { var u = (a >> s) & 255, v = (b >> s) & 255; return Math.round(u + (v - u) * t); });
    return '#' + ch.map(function (c) { return (c < 16 ? '0' : '') + c.toString(16); }).join('');
  }
  function gas(g, where, x, y) {
    var c = g === 'O2' ? O2C : CO2C;
    return '<circle class="gas gas-' + g + '" data-where="' + where + '" cx="' + x + '" cy="' + y + '" r="' + (g === 'O2' ? 6 : 7) + '" fill="' + c + '" stroke="#fff" stroke-width="1.5"/>';
  }
  /* a blood vessel from x1 to x2 (y..y+h) whose colour changes from c1 to c2, in 8 bands */
  function vessel(x1, x2, y, h, c1, c2) {
    var s = '', n = 8, w = (x2 - x1) / n;
    for (var i = 0; i < n; i++) s += '<rect x="' + r1(x1 + i * w) + '" y="' + y + '" width="' + r1(w + 0.6) + '" height="' + h + '" fill="' + mix(c1, c2, i / (n - 1)) + '"/>';
    return s + '<path d="M' + x1 + ',' + y + ' L' + x2 + ',' + y + ' M' + x1 + ',' + (y + h) + ' L' + x2 + ',' + (y + h) + '" stroke="#7f1d1d" stroke-width="2.5"/>';
  }

  /** Front view of the chest, frame 400 x 340. o: { air: 'in'|'out', muscle: 'contract'|'relax', labels: bool } */
  function chest(level, o) {
    o = o || {};
    var g = model.geom(level), L = g.L, R = g.R, s = '', x;
    var dy = function (xx) { return model.diaY(g, xx); };
    s += '<path d="M' + (L - 24) + ',346 L' + (L - 24) + ',92 Q' + (L - 6) + ',42 ' + (L + 30) + ',36 L178,36 L178,-4 L222,-4 L222,36 L' + (R - 30) + ',36 Q' + (R + 6) + ',42 ' + (R + 24) + ',92 L' + (R + 24) + ',346 Z" fill="' + SKIN + '" stroke="' + SKIN_EDGE + '" stroke-width="3"/>';
    /* lungs: apex fixed, outer side follows the chest wall, bottom sits on the diaphragm */
    [-1, 1].forEach(function (side) {
      var apexX = 200 + side * 52, medial = 200 + side * 14, outer = side < 0 ? L + 10 : R - 10, pts = [], step = 10;
      for (x = outer + side * -step; side < 0 ? x < medial : x > medial; x += side * -step) pts.push(r1(x) + ',' + r1(dy(x) - 4));
      pts.push(medial + ',' + r1(dy(medial) - 4));
      s += '<path class="lung" data-level="' + g.level + '" d="M' + apexX + ',62 C' + (outer + side * -10) + ',64 ' + (outer + side * 2) + ',140 ' + outer + ',' + r1(dy(outer) - 4) +
        ' L' + pts.join(' L') + ' L' + medial + ',118 Q' + medial + ',66 ' + apexX + ',62 Z" fill="' + LUNG + '" stroke="' + LUNG_EDGE + '" stroke-width="3" stroke-linejoin="round"/>';
      /* small airways inside the lung */
      var hx = 200 + side * 18;
      s += '<path d="M' + hx + ',112 L' + (200 + side * 50) + ',150 M' + (200 + side * 36) + ',128 L' + (200 + side * 72) + ',150 M' + (200 + side * 40) + ',140 L' + (200 + side * 40) + ',170" stroke="' + LUNG_EDGE + '" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.55"/>';
    });
    /* windpipe and the two bronchi */
    s += '<path d="M200,92 L168,124 M200,92 L232,124" stroke="' + TUBE_EDGE + '" stroke-width="14" stroke-linecap="round" fill="none"/>' +
      '<path d="M200,92 L168,124 M200,92 L232,124" stroke="' + TUBE + '" stroke-width="8" stroke-linecap="round" fill="none"/>' +
      '<rect x="191" y="-4" width="18" height="98" fill="' + TUBE + '" stroke="' + TUBE_EDGE + '" stroke-width="3"/>';
    for (x = 8; x < 90; x += 12) s += '<path d="M191,' + x + ' L209,' + x + '" stroke="' + TUBE_EDGE + '" stroke-width="2"/>';
    /* breastbone and ribs: the ribs lift when the chest widens */
    s += '<path d="M200,104 L200,190" stroke="' + BONE + '" stroke-width="10" stroke-linecap="round" opacity="0.9"/>';
    for (var i = 0; i < 4; i++) {
      var y0 = 108 + i * 28;
      s += '<path class="rib" d="M190,' + y0 + ' Q' + (L + 40) + ',' + (y0 - 12) + ' ' + (L + 2) + ',' + (y0 + g.ribDrop) + '" fill="none" stroke="' + BONE + '" stroke-width="7" stroke-linecap="round" opacity="0.9"/>' +
        '<path class="rib" d="M210,' + y0 + ' Q' + (R - 40) + ',' + (y0 - 12) + ' ' + (R - 2) + ',' + (y0 + g.ribDrop) + '" fill="none" stroke="' + BONE + '" stroke-width="7" stroke-linecap="round" opacity="0.9"/>';
    }
    /* diaphragm: a dome, flatter and lower when it contracts */
    s += '<path class="diaphragm" data-apex="' + g.apex + '" d="M' + (L - 22) + ',' + (g.edge + 6) + ' L' + L + ',' + g.edge + ' Q200,' + g.ctrl + ' ' + R + ',' + g.edge + ' L' + (R + 22) + ',' + (g.edge + 6) + '" fill="none" stroke="' + DIA + '" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>';
    if (o.muscle === 'contract') s += carrow('move move-down', 200, g.apex + 12, 200, g.apex + 44, DIA, 5);
    if (o.muscle === 'relax') s += carrow('move move-up', 200, g.apex + 46, 200, g.apex + 14, DIA, 5);
    if (o.air === 'in') s += carrow('air air-in', 200, 2, 200, 78, AIR, 6) + carrow('air air-in', 184, 108, 160, 132, AIR, 4) + carrow('air air-in', 216, 108, 240, 132, AIR, 4);
    if (o.air === 'out') s += carrow('air air-out', 200, 78, 200, 6, AIR, 6) + carrow('air air-out', 160, 132, 184, 108, AIR, 4) + carrow('air air-out', 240, 132, 216, 108, AIR, 4);
    if (o.labels) {
      s += T(8, 24, 'phổi', 'lung', 22, LUNG_EDGE, 'start') + '<path d="M76,20 L' + (138 - 2 * g.level) + ',86" stroke="' + LUNG_EDGE + '" stroke-width="2"/>' +
        TH(L - 12, 306, 'cơ hoành', 'diaphragm', 22, DIA, 'start') +
        '<path d="M' + (R - 40) + ',288 L' + (R - 22) + ',' + (192 + g.ribDrop) + '" stroke="' + MUTED + '" stroke-width="2"/>' +
        TH(R + 12, 306, 'xương sườn', 'ribs', 22, MUTED, 'end');
    }
    return s;
  }

  /** The bell-jar model, frame 400 x 340. o: { air, muscle, labels } */
  function jar(level, o) {
    o = o || {};
    var g = model.geom(level), r = g.balloon, sag = g.sag, base = 272, s = '';
    s += '<path d="M118,' + base + ' L118,118 Q118,50 200,46 Q282,50 282,118 L282,' + base + ' Q200,' + (base + 2 * sag) + ' 118,' + base + ' Z" fill="#f0f9ff"/>' +
      '<path d="M118,' + base + ' L118,118 Q118,50 200,46 Q282,50 282,118 L282,' + base + '" fill="none" stroke="#64748b" stroke-width="4"/>';
    s += '<path d="M200,-4 L200,120 L160,148 M200,120 L240,148" fill="none" stroke="#94a3b8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<rect x="184" y="30" width="32" height="22" rx="4" fill="#92400e"/>';
    [160, 240].forEach(function (cx) {
      s += '<circle class="balloon" cx="' + cx + '" cy="' + (148 + r) + '" r="' + r + '" fill="' + LUNG + '" stroke="' + LUNG_EDGE + '" stroke-width="3"/>' +
        '<rect x="' + (cx - 5) + '" y="142" width="10" height="10" rx="2" fill="' + LUNG_EDGE + '"/>';
    });
    s += '<path class="sheet" data-sag="' + sag + '" d="M110,' + base + ' L118,' + base + ' Q200,' + (base + 2 * sag) + ' 282,' + base + ' L290,' + base + '" fill="none" stroke="' + DIA + '" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M200,' + (base + sag) + ' L200,' + (base + sag + 20) + '" stroke="' + INK + '" stroke-width="4"/><circle cx="200" cy="' + (base + sag + 26) + '" r="7" fill="' + INK + '"/>';
    if (o.muscle === 'contract') s += carrow('move move-down', 226, base + sag + 2, 226, base + sag + 30, DIA, 5);
    if (o.muscle === 'relax') s += carrow('move move-up', 226, base + sag + 30, 226, base + sag + 2, DIA, 5);
    if (o.air === 'in') s += carrow('air air-in', 226, 2, 226, 40, AIR, 6);
    if (o.air === 'out') s += carrow('air air-out', 226, 40, 226, 2, AIR, 6);
    if (o.labels) {
      s += T(8, 102, 'bình', 'jar', 22, MUTED, 'start') + T(8, 152, '= ngực', '= chest', 22, MUTED, 'start') +
        T(392, 102, 'bóng', 'balloons', 22, LUNG_EDGE, 'end') + T(392, 152, '= phổi', '= lungs', 22, LUNG_EDGE, 'end') +
        T(8, 240, 'màng', 'rubber', 22, DIA, 'start') + T(8, 308, '= cơ hoành', '= diaphragm', 22, DIA, 'start') +
        T(124, 24, 'ống', 'tube', 22, MUTED);
    }
    return s;
  }

  var DOTS = {
    alveolus: [[164, 56], [190, 46], [216, 52], [240, 64], [150, 84], [252, 92], [176, 76], [226, 82], [200, 66], [168, 104], [234, 108]],
    bloodLung: [[46, 184], [70, 198], [94, 184], [118, 198], [142, 184], [60, 210], [108, 210], [132, 212], [84, 172]],
    bloodTissue: [[46, 34], [70, 46], [94, 32], [118, 46], [142, 32], [58, 58], [106, 58], [130, 58], [82, 22], [150, 52]],
    cell: [[96, 150], [124, 136], [148, 164], [96, 188], [126, 204], [258, 140], [300, 138], [318, 160], [254, 206], [300, 204]]
  };
  function dots(where, slot, amounts) {
    var s = '', k = 0, list = DOTS[slot];
    ['O2', 'CO2'].forEach(function (g2) { for (var i = 0; i < amounts[g2]; i++, k++) s += gas(g2, where, list[k][0], list[k][1]); });
    return s;
  }
  function flux(g2, from, to, x1, y1, x2, y2) {
    return carrow('flux flux-' + g2, x1, y1, x2, y2, g2 === 'O2' ? O2C : CO2C, 6, ' data-from="' + from + '" data-to="' + to + '"');
  }

  /** Gas exchange at 'lung' (alveolus above, capillary below) or 'tissue' (capillary above, body cell below). Frame 400 x 270.
   *  o: { labels: bool, gasLabels: bool (default true; false for small copies) }. Lung only, for the game: amounts (dots on each side),
   *  flux: false (no arrows), names (just the two places), blood: [colour in, colour out]. */
  function site(which, o) {
    o = o || {};
    var S = SITES[which], ex = model.exchange(which), s = '';
    if (!S) return '';
    var A = o.amounts || S.amounts, tint = o.blood || [POOR, RICH];
    if (o.amounts) ['O2', 'CO2'].forEach(function (g2) { var d = model.diffuse(A.alveolus[g2], A.blood[g2]); ex[g2] = d ? { from: d > 0 ? 'alveolus' : 'blood', to: d > 0 ? 'blood' : 'alveolus' } : null; });
    if (which === 'lung') {
      s += '<rect x="189" y="-4" width="22" height="34" fill="' + TUBE + '" stroke="' + TUBE_EDGE + '" stroke-width="3"/>' +
        '<circle cx="200" cy="96" r="72" fill="' + TUBE + '" stroke="' + TUBE_EDGE + '" stroke-width="3"/><rect x="192" y="20" width="16" height="12" fill="' + TUBE + '"/>';
      s += vessel(24, 376, 172, 46, tint[0], tint[1]);
      s += KL.svg.arrow(4, 195, 30, 195, '#7f1d1d', 4) + KL.svg.arrow(370, 195, 396, 195, '#7f1d1d', 4);
      s += dots('alveolus', 'alveolus', A.alveolus) + dots('blood', 'bloodLung', A.blood);
      [['O2', 182], ['CO2', 222]].forEach(function (f) {
        var e = ex[f[0]]; if (!e || o.flux === false) return;
        s += e.from === 'alveolus' ? flux(f[0], e.from, e.to, f[1], 118, f[1], 204) : flux(f[0], e.from, e.to, f[1], 204, f[1], 118);
      });
      if (o.names) s += T(10, 56, 'phế nang', 'alveolus', 22, TUBE_EDGE, 'start') + T(10, 241, 'mao mạch', 'capillary', 22, '#7f1d1d', 'start');
      if (o.gasLabels !== false) s += TH(138, 164, 'O₂', 'O₂', 22, O2C, 'end') + TH(262, 164, 'CO₂', 'CO₂', 22, CO2C, 'start');
      if (o.labels) {
        s += T(10, 56, 'phế nang', 'alveolus', 22, TUBE_EDGE, 'start') + T(390, 56, 'khí', 'air', 22, TUBE_EDGE, 'end') +
          T(10, 240, 'máu nghèo O₂', 'blood low in O₂', 22, POOR, 'start') + T(390, 240, 'máu giàu O₂', 'blood rich in O₂', 22, RICH, 'end') +
          T(392, 120, 'mao mạch', 'capillary', 22, '#7f1d1d', 'end');
      }
    } else {
      s += vessel(24, 376, 14, 52, RICH, POOR);
      s += KL.svg.arrow(4, 40, 30, 40, '#7f1d1d', 4) + KL.svg.arrow(370, 40, 396, 40, '#7f1d1d', 4);
      s += '<rect x="60" y="116" width="280" height="106" rx="28" fill="#fef9c3" stroke="#ca8a04" stroke-width="3"/>' +
        '<circle cx="208" cy="196" r="17" fill="#e9d5ff" stroke="#7e22ce" stroke-width="2.5"/>';
      [[170, 140], [272, 178]].forEach(function (m) {
        s += '<ellipse cx="' + m[0] + '" cy="' + m[1] + '" rx="22" ry="11" fill="#fdba74" stroke="#c2410c" stroke-width="2.5"/>' +
          '<path d="M' + (m[0] - 14) + ',' + m[1] + ' q5,-7 9,0 q4,7 9,0 q5,-7 9,0" fill="none" stroke="#c2410c" stroke-width="2"/>';
      });
      s += dots('blood', 'bloodTissue', S.amounts.blood) + dots('cell', 'cell', S.amounts.cell);
      s += flux('O2', ex.O2.from, ex.O2.to, 186, 40, 186, 132) + flux('CO2', ex.CO2.from, ex.CO2.to, 226, 132, 226, 40);
      if (o.gasLabels !== false) s += TH(172, 100, 'O₂', 'O₂', 22, O2C, 'end') + TH(236, 100, 'CO₂', 'CO₂', 22, CO2C, 'start');
      if (o.labels) {
        s += T(8, 88, 'mao mạch', 'capillary', 22, '#7f1d1d', 'start') +
          T(200, 241, 'tế bào (ti thể dùng O₂)', 'body cell (mitochondria use O₂)', 22, '#a16207');
      }
    }
    return s;
  }

  /** Inhaled and exhaled air: bars for O2 and CO2, droplets for water vapour. Frame 400 x 250.
   *  o: { focus: 'inhaled'|'exhaled' } fades the other sample. */
  function air(o) {
    o = o || {};
    var X0 = 126, K = 12, s = '', light = { O2: '#86efac', CO2: '#fcd34d' }, dark = { O2: O2C, CO2: CO2C };
    function op(sample) { return o.focus && o.focus !== sample ? ' opacity="0.3"' : ''; }
    s += '<rect x="14" y="10" width="22" height="16" rx="4" fill="#cbd5e1"' + op('inhaled') + '/>' + T(44, 24, 'khí hít vào', 'inhaled air', 22, INK, 'start') +
      '<rect x="212" y="10" width="22" height="16" rx="4" fill="#475569"' + op('exhaled') + '/>' + T(242, 24, 'khí thở ra', 'exhaled air', 22, INK, 'start');
    [['O2', 'O₂', 66], ['CO2', 'CO₂', 136]].forEach(function (row) {
      var g2 = row[0], y = row[2];
      s += T(62, y + 30, row[1], row[1], 23, dark[g2]);
      ['inhaled', 'exhaled'].forEach(function (sample, k) {
        var v = AIR_MIX[sample][g2], w = Math.max(3, r1(v * K));
        s += '<rect class="bar bar-' + g2 + '" data-sample="' + sample + '" data-value="' + v + '" x="' + X0 + '" y="' + (y + k * 26) + '" width="' + w + '" height="20" rx="4" fill="' + (k ? dark[g2] : light[g2]) + '"' + op(sample) + '/>';
      });
    });
    s += T(10, 214, 'hơi nước', 'water vapour', 22, AIR, 'start');
    function drop(x, y, fill, sample) { return '<path class="drop" data-sample="' + sample + '" d="M' + x + ',' + (y - 10) + ' q8,10 0,16 q-8,-6 0,-16 z" fill="' + fill + '" stroke="' + TUBE_EDGE + '" stroke-width="1.5"' + op(sample) + '/>'; }
    var i;
    for (i = 0; i < 2; i++) s += drop(X0 + 38 + i * 22, 212, '#bae6fd', 'inhaled');
    for (i = 0; i < 5; i++) s += drop(X0 + 38 + i * 22, 238, AIR, 'exhaled');
    return s;
  }

  model.draw = { chest: chest, jar: jar, site: site, air: air, vessel: vessel, gas: gas, mix: mix };

  /* ------------------------------------------------------------------ five guessing games (DOM) ------------------------------------------------------------------ */
  var NEED = 3, NB = '\u00a0';
  function q(v, e) { return { vi: v, en: e }; }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
  function marks(ids) {
    var ok = {}, lock = {};
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) {
          ok[id] = true; out.freed = Object.keys(lock).length > 0;
          Object.keys(lock).forEach(function (k) { delete lock[k]; });
        } else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) {
            out.reopened = true;
            Object.keys(lock).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }

  /* `from` -> `to`: diaphragm level drawn before and after the guess; `ok`: place of the right option */
  var INHALE = [
    { id: 'flower', name: q('Ngửi hoa bưởi', 'Smelling a flower'), from: 0, to: 3, ok: 2,
      say: q('Con hít một hơi thật sâu để ngửi hoa bưởi. Cơ hoành nằm ngay dưới phổi làm gì?', 'You take a deep breath to smell a pomelo flower. What does the diaphragm, just below the lungs, do?'),
      options: [q('Nằm yên', 'It stays still'), q('Co lại, nâng lên', 'It contracts and rises'), q('Co lại, hạ xuống', 'It contracts and moves down'), q('Dãn ra, nâng lên', 'It relaxes and rises')],
      why: q('Cơ hoành cong như cái vòm. Nó co lại thì vòm dẹt xuống, lồng ngực có thêm chỗ ở phía dưới.', 'The diaphragm is curved like a dome. When it contracts, the dome flattens and the chest gains room at the bottom.') },
    { id: 'first', name: q('Việc nào trước?', 'Which comes first?'), from: 0, to: 2, ok: 0,
      say: q('Con bắt đầu hít vào. Việc nào xảy ra trước?', 'You start to breathe in. Which of these happens first?'),
      options: [q('Lồng ngực rộng ra', 'The chest gets bigger'), q('Không khí tràn vào', 'Air rushes in'), q('Phổi tự phồng lên', 'The lungs puff up'), q('Bụng hút khí xuống', 'The belly sucks air down')],
      why: q('Lồng ngực rộng ra thì phổi mới nở theo, rồi không khí mới tràn vào. Không phải khí vào làm ngực phồng lên.', 'The chest gets bigger, the lungs follow, and only then does air rush in. The air does not push the chest out.') },
    { id: 'shirt', name: q('Chiếc áo ôm', 'A snug shirt'), from: 0, to: 3, ok: 3,
      say: q('Mặc áo ôm, con hít sâu thì thấy ngực áo căng ra. Các xương sườn vừa làm gì?', 'In a snug shirt you breathe in deeply and feel it tighten across your chest. What did your ribs just do?'),
      options: [q('Hạ xuống, khép lại', 'They dropped and closed in'), q('Dài thêm một chút', 'They grew a little longer'), q('Không động đậy', 'They did not move'), q('Nâng lên, mở ra', 'They lifted and opened out')],
      why: q('Các cơ liên sườn co, kéo xương sườn lên và ra ngoài. Lồng ngực rộng thêm về phía trước và hai bên.', 'The intercostal muscles contract and pull the ribs up and outwards. The chest widens to the front and sides.') },
    { id: 'yawn', name: q('Ngáp dài', 'A long yawn'), from: 1, to: 3, ok: 1,
      say: q('Hình vẽ lúc con hít nhẹ. Giờ con ngáp một cái thật dài. Cơ hoành sẽ ở đâu?', 'The picture shows a light breath in. Now you take a long yawn. Where will the diaphragm be?'),
      options: [q('Vẫn chỗ cũ', 'In the same place'), q('Thấp hơn nữa', 'Even lower'), q('Cao hơn trước', 'Higher than before'), q('Không còn nhìn thấy', 'Nowhere to be seen')],
      why: q('Hít càng sâu, cơ hoành càng hạ thấp và phổi càng nở to. Lúc ngáp, con hít vào nhiều khí hơn hẳn.', 'The deeper the breath, the lower the diaphragm and the bigger the lungs. A yawn takes in much more air.') }
  ];
  var EXHALE = [
    { id: 'sleep', name: q('Em bé ngủ', 'A sleeping baby'), from: 2, to: 0, ok: 1,
      say: q('Em bé ngủ say, vừa hít vào xong và đang thở ra nhẹ. Các cơ đã giúp hít vào giờ làm gì?', 'A baby is fast asleep. It has breathed in and now breathes out gently. What do the breathing-in muscles do now?'),
      options: [q('Co mạnh hơn nữa', 'Contract even harder'), q('Chỉ cần dãn ra', 'Simply relax'), q('Vẫn co như lúc hít', 'Stay contracted'), q('Phồng lên đẩy khí', 'Swell to push the air')],
      why: q('Cơ dãn ra thì lồng ngực tự nhỏ lại và khí đi ra. Thở ra nhẹ gần như không tốn sức.', 'When the muscles relax, the chest shrinks back and air leaves. A gentle breath out takes almost no effort.') },
    { id: 'pinwheel', name: q('Thổi chong chóng', 'Blowing a pinwheel'), from: 3, to: 0, ok: 3,
      say: q('Con hít đầy hơi rồi thổi thật dài cho chong chóng quay. Trong lúc thổi, lồng ngực thế nào?', 'You fill your lungs, then blow a long breath to spin a pinwheel. What happens to your chest as you blow?'),
      options: [q('Rộng dần ra', 'It keeps widening'), q('Giữ nguyên cỡ cũ', 'It stays the same'), q('Phồng thêm rồi nổ', 'It swells and pops'), q('Nhỏ dần lại', 'It keeps shrinking')],
      why: q('Lồng ngực nhỏ lại, ép phổi nhỏ theo. Khí trong phổi bị đẩy ra, thành làn gió làm quay chong chóng.', 'The chest shrinks and squeezes the lungs. The air is pushed out and becomes the wind that spins the pinwheel.') },
    { id: 'dome', name: q('Cái vòm', 'The dome'), from: 3, to: 0, ok: 0,
      say: q('Hình vẽ lúc con hít đầy hơi, cơ hoành dẹt và thấp. Khi con thở ra, nó sẽ ra sao?', 'The picture shows a full breath, with the diaphragm flat and low. What will it do as you breathe out?'),
      options: [q('Nhô cao như cũ', 'Rise back into a dome'), q('Hạ thấp hơn nữa', 'Move even lower'), q('Dẹt và đứng yên', 'Stay flat and still'), q('Gập đôi ở giữa', 'Fold in the middle')],
      why: q('Cơ hoành dãn ra thì trở về hình vòm và nâng lên. Khoang ngực bớt chỗ ở phía dưới.', 'As it relaxes, the diaphragm goes back to its dome shape and rises. The chest loses room at the bottom.') },
    { id: 'empty', name: q('Thở ra hết sức', 'As far as you can'), from: 2, to: 0, ok: 2,
      say: q('Con thở ra hết sức, tới lúc không thở ra thêm được nữa. Trong phổi còn khí không?', 'You breathe out as far as you can, until no more air will come. Is there any air left in your lungs?'),
      options: [q('Hết sạch, phổi dẹt', 'None, the lungs are flat'), q('Hết, chờ hơi sau', 'None until the next breath'), q('Vẫn còn một phần', 'Yes, some still stays'), q('Nhiều hơn lúc đầu', 'More than at the start')],
      why: q('Luôn có một phần khí ở lại. Nhờ vậy các phế nang không xẹp hẳn và hơi thở sau dễ hơn.', 'Some air always stays. It keeps the alveoli from collapsing and makes the next breath easier.') }
  ];
  var JAR = [
    { id: 'pull', name: q('Kéo màng', 'Pull the sheet'), from: 0, to: 3, ok: 3,
      say: q('Con kéo màng cao su ở đáy bình xuống. Hai quả bóng trong bình thế nào?', 'You pull down the rubber sheet at the bottom of the jar. What happens to the two balloons inside?'),
      options: [q('Xẹp dẹt lại', 'They go flat'), q('Vẫn như cũ', 'They stay the same'), q('Bị kéo dài xuống', 'They stretch downwards'), q('Phồng to lên', 'They swell')],
      why: q('Trong bình rộng thêm chỗ, khí bên ngoài theo ống tràn vào bóng. Chẳng ai phải thổi.', 'There is more room in the jar, so outside air rushes down the tube into the balloons. Nobody has to blow.') },
    { id: 'let-go', name: q('Thả màng', 'Let it go'), from: 3, to: 0, ok: 0,
      say: q('Màng đang bị kéo xuống. Con thả tay cho màng trở về. Khí trong hai quả bóng đi đâu?', 'The sheet is pulled down. You let go and it moves back up. Where does the air in the balloons go?'),
      options: [q('Theo ống ra ngoài', 'Out through the tube'), q('Ở lại trong bóng', 'It stays in the balloons'), q('Tràn vào trong bình', 'It spills into the jar'), q('Chui qua màng cao su', 'Through the rubber sheet')],
      why: q('Trong bình hẹp lại, bóng bị ép nhỏ và đẩy khí theo ống ra ngoài, giống lúc con thở ra.', 'The jar has less room, so the balloons are squeezed and push air out of the tube, as when you breathe out.') },
    { id: 'half', name: q('Kéo một chút', 'Pull a little'), from: 0, to: 1, ok: 2,
      say: q('Lần này con chỉ kéo màng xuống một chút. So với lần kéo hết cỡ, hai quả bóng thế nào?', 'This time you pull the sheet down only a little. How do the balloons compare with a full pull?'),
      options: [q('Phồng to hơn', 'They swell more'), q('Phồng to bằng', 'They swell as much'), q('Phồng ít hơn', 'They swell less'), q('Xẹp hẳn đi', 'They collapse')],
      why: q('Bình rộng thêm ít thì khí vào ít. Con thở nhẹ hay hít sâu cũng khác nhau như vậy.', 'A little more room means a little more air. A light breath and a deep breath differ in the same way.') },
    { id: 'missing', name: q('Mô hình thiếu gì?', 'What is missing?'), from: 0, to: 3, body: true, ok: 1,
      say: q('Thành bình cứng, không động đậy. Việc nào của cơ thể thật mà mô hình này không làm được?', 'The wall of the jar is hard and cannot move. Which part of real breathing can this model not show?'),
      options: [q('Cơ hoành hạ xuống', 'The diaphragm going down'), q('Xương sườn nâng lên', 'The ribs lifting'), q('Khí đi vào ống', 'Air entering the tube'), q('Phổi nở to ra', 'The lungs swelling')],
      why: q('Màng cao su thay cho cơ hoành, bóng thay cho phổi, còn thành bình thì đứng yên. Hình này là lồng ngực thật.', 'The sheet stands for the diaphragm and the balloons for the lungs, but the wall stays still. This picture is a real chest.') }
  ];
  /* dots of ONE gas on each side of the wall of an alveolus; the way it goes is worked out from the numbers */
  var WAY = { 1: q('Phế nang → máu', 'Alveolus → blood'), '-1': q('Máu → phế nang', 'Blood → alveolus'), 0: q('Không bên nào thêm', 'Neither side gains'), x: q('Đổi thành khí khác', 'Turns into another gas') };
  var SWAP = [
    { id: 'o2', name: q('Oxygen', 'Oxygen'), gas: 'O2', air: 8, blood: 3, order: ['1', '0', '-1', 'x'],
      say: q('Con vừa hít vào. Đếm chấm O₂ ở hai bên thành phế nang. O₂ đi về phía nào nhiều hơn?', 'You have just breathed in. Count the O₂ dots on both sides of the alveolus wall. Which way does more O₂ move?'),
      why: q('Phế nang có 8 chấm, máu vừa tới chỉ có 3. Khí đi từ nơi nhiều sang nơi ít.', 'The alveolus has 8 dots and the arriving blood only 3. A gas moves from more to less.') },
    { id: 'co2', name: q('Carbon dioxide', 'Carbon dioxide'), gas: 'CO2', air: 2, blood: 6, order: ['1', 'x', '-1', '0'],
      say: q('Cũng chỗ ấy, giờ con đếm chấm CO₂. CO₂ đi về phía nào nhiều hơn?', 'Same place, but now count the CO₂ dots. Which way does more CO₂ move?'),
      why: q('Máu có 6 chấm, phế nang có 2. Vẫn một quy tắc ấy, nên CO₂ đi ngược chiều với O₂.', 'The blood has 6 dots and the alveolus 2. The rule is the same, so CO₂ goes the opposite way to O₂.') },
    { id: 'equal', name: q('Hai bên bằng nhau', 'Both sides equal'), gas: 'O2', air: 5, blood: 5, order: ['-1', '1', 'x', '0'],
      say: q('Giả sử hai bên có số chấm O₂ bằng nhau. Lúc ấy thế nào?', 'Suppose both sides hold the same number of O₂ dots. What happens then?'),
      why: q('Các hạt vẫn qua lại, nhưng số đi và số về ngang nhau. Muốn máu nhận thêm O₂ thì phải có chênh lệch.', 'Particles still cross, but as many come as go. For the blood to gain O₂, there has to be a difference.') },
    { id: 'thin', name: q('Khí quá ít oxygen', 'Air with too little oxygen'), gas: 'O2', air: 2, blood: 4, order: ['x', '-1', '0', '1'],
      say: q('Giả sử ai đó hít phải khí gần như không có oxygen. Con đếm chấm O₂. O₂ đi về phía nào nhiều hơn?', 'Suppose someone breathes in gas with almost no oxygen. Count the O₂ dots. Which way does more O₂ move?'),
      why: q('Lúc này máu mất bớt O₂. Vì thế không ai được chui vào hầm kín, giếng sâu khi chưa đo khí.', 'Now the blood loses O₂. That is why nobody may enter a closed pit or a deep well before the air has been tested.') }
  ];
  SWAP.forEach(function (c) { c.way = String(model.diffuse(c.air, c.blood)); c.ok = c.order.indexOf(c.way); c.options = c.order.map(function (k) { return WAY[k]; }); });
  var BREATH = [
    { id: 'o2', name: q('Cột oxygen', 'The oxygen bar'), gas: 'O2', ok: 3,
      say: q('Cột trên là oxygen trong khí hít vào. Cột oxygen của khí thở ra dài cỡ nào?', 'The top bar is the oxygen in inhaled air. How long is the oxygen bar for exhaled air?'),
      options: [q('Gần như không còn', 'Almost nothing left'), q('Dài hơn cột trên', 'Longer than the top bar'), q('Dài đúng bằng', 'Exactly as long'), q('Ngắn hơn một phần', 'Shorter by a part')],
      why: q('Mỗi hơi thở, máu chỉ kịp lấy một phần oxygen. Phần còn lại theo hơi thở ra ngoài.', 'In each breath the blood takes only part of the oxygen. The rest goes back out.') },
    { id: 'co2', name: q('Cột carbon dioxide', 'The carbon dioxide bar'), gas: 'CO2', ok: 1,
      say: q('Khí hít vào có rất ít carbon dioxide. Cột ấy ở khí thở ra thế nào?', 'Inhaled air has very little carbon dioxide. What about that bar for exhaled air?'),
      options: [q('Biến mất hẳn', 'Gone completely'), q('Dài hơn nhiều lần', 'Many times longer'), q('Vẫn ngắn như thế', 'Just as short'), q('Dài hơn cả oxygen', 'Longer than oxygen')],
      why: q('Tế bào thải carbon dioxide vào máu, máu mang tới phổi. Cột này dài ra nhiều nhưng vẫn ngắn hơn cột oxygen.', 'Cells release carbon dioxide into the blood, which brings it to the lungs. The bar grows a lot but is still shorter than the oxygen bar.') },
    { id: 'n2', name: q('Cột nitrogen', 'The nitrogen bar'), gas: 'N2', ok: 0,
      say: q('Nitrogen chiếm phần lớn không khí. Khi con thở ra, cột này thế nào?', 'Nitrogen makes up most of the air. What happens to its bar when you breathe out?'),
      options: [q('Gần như không đổi', 'It hardly changes'), q('Ngắn đi một nửa', 'It is half as long'), q('Không còn nữa', 'It is gone'), q('Dài gấp đôi', 'It is twice as long')],
      why: q('Cơ thể không dùng nitrogen trong không khí, nên vào bao nhiêu lại ra gần bấy nhiêu.', 'The body does not use the nitrogen in air, so about as much goes out as came in.') },
    { id: 'glasses', name: q('Kính bị mờ', 'Foggy glasses'), gas: 'H2O', ok: 2,
      say: q('Sáng lạnh, con đeo khẩu trang và hai mắt kính cứ mờ đi. Hơi thở ra mang theo thứ gì nhiều hơn khí hít vào?', 'On a cold morning you wear a mask and your glasses keep fogging up. What does your breath carry more of than the air you took in?'),
      options: [q('Bụi mịn', 'Fine dust'), q('Nitrogen', 'Nitrogen'), q('Hơi nước', 'Water vapour'), q('Oxygen', 'Oxygen')],
      why: q('Khí đi qua đường thở ẩm nên mang theo hơi nước. Gặp mắt kính lạnh, hơi nước đọng thành giọt li ti.', 'Air picks up water in the moist airways. On cold glasses, the vapour turns into tiny drops.') }
  ];

  /* ---------- pictures of the games ---------- */
  function back(h) { return '<rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>'; }
  function what(x, y) { return T(x, y, '?', '?', 40, MUTED); }
  function moves(a, b) { return b > a ? { air: 'in', muscle: 'contract', labels: true } : { air: 'out', muscle: 'relax', labels: true }; }
  function drawChest(c, open) { return back(340) + (open ? chest(c.to, moves(c.from, c.to)) : chest(c.from, { labels: true }) + what(372, 50)); }
  function drawJar(c, open) {
    if (open && c.body) return drawChest(c, true);
    return back(340) + (open ? jar(c.to, moves(c.from, c.to)) : jar(c.from, { labels: true }) + what(360, 50));
  }
  function drawSwap(c, open) {
    var a = { alveolus: { O2: 0, CO2: 0 }, blood: { O2: 0, CO2: 0 } };
    a.alveolus[c.gas] = c.air; a.blood[c.gas] = c.blood;
    return back(278) + site('lung', { amounts: a, flux: open, gasLabels: false, names: true, blood: [POOR, open && c.gas === 'O2' && c.way === '1' ? RICH : POOR] }) + (open ? '' : what(336, 100));
  }
  function drawBreath(c, open) {
    var K = 3.4, sym = { O2: 'O₂', CO2: 'CO₂', N2: 'N₂' }[c.gas], fill = { O2: O2C, CO2: CO2C, N2: '#64748b' }[c.gas], s = back(210);
    s += T(16, 40, 'khí hít vào', 'inhaled air', 22, INK, 'start') + T(16, 134, 'khí thở ra', 'exhaled air', 22, INK, 'start') + (sym ? T(376, 40, sym, sym, 24, fill, 'end') : T(384, 40, 'hơi nước', 'water vapour', 22, AIR, 'end'));
    [['inhaled', 68], ['exhaled', 162]].forEach(function (r) {
      if (r[0] === 'exhaled' && !open) { s += what(40, 194); return; }
      if (c.gas === 'H2O') { for (var i = 0; i < (r[0] === 'inhaled' ? 2 : 5); i++) s += '<path class="drop" data-sample="' + r[0] + '" d="M' + (32 + i * 26) + ',' + r[1] + ' q10,13 0,20 q-10,-7 0,-20 z" fill="' + AIR + '"/>'; return; }
      var v = (c.gas === 'N2' ? { inhaled: 78, exhaled: 78 } : { inhaled: AIR_MIX.inhaled[c.gas], exhaled: AIR_MIX.exhaled[c.gas] })[r[0]];
      s += '<rect class="bar" data-sample="' + r[0] + '" data-value="' + v + '" x="16" y="' + r[1] + '" width="' + Math.max(2, r1(v * K)) + '" height="26" fill="' + fill + '"/>';
    });
    return s;
  }

  var GAMES = {
    inhale: { list: INHALE, draw: drawChest, height: 340, tab: q('Hít vào', 'Breathe in'),
      note: q('Lồng ngực nhìn từ phía trước. Hình lúc đầu là trước khi con hít.', 'The chest from the front. The first picture is before the breath.'),
      alt: q('Lồng ngực nhìn từ phía trước: phổi, xương sườn, cơ hoành; đoán xong mới thấy chúng thay đổi', 'The chest from the front: lungs, ribs, diaphragm; the change shows only after the guess') },
    exhale: { list: EXHALE, draw: drawChest, height: 340, tab: q('Thở ra', 'Breathe out'),
      note: q('Hình lúc đầu là khi con đã hít vào, chưa thở ra.', 'The first picture shows air already breathed in, not yet out.'),
      alt: q('Lồng ngực đã hít vào; đoán xong mới thấy lúc thở ra', 'A chest after breathing in; the breath out shows only after the guess') },
    jar: { list: JAR, draw: drawJar, height: 340, tab: q('Bình chuông', 'Bell jar'),
      note: q('Bình kín, chỉ có một cái ống thông ra ngoài. Hai quả bóng gắn ở đầu ống.', 'The jar is sealed. One tube leads outside, with the two balloons at its ends.'),
      alt: q('Mô hình bình chuông: hai quả bóng trong bình, đáy là màng cao su; đoán xong mới thấy kết quả', 'Bell-jar model: two balloons in a jar closed by a rubber sheet; the result shows only after the guess') },
    exchange: { list: SWAP, draw: drawSwap, height: 278, tab: q('Trao đổi khí', 'Gas exchange'),
      note: q('Chấm xanh là O₂, chấm cam là CO₂; số chấm chỉ để so sánh. Màu tím là màu quy ước cho máu nghèo O₂.', 'Green dots are O₂, orange dots are CO₂; the numbers are only for comparing. Purple is a diagram code for O₂-poor blood.'),
      alt: q('Phế nang ở trên, mao mạch ở dưới, có các chấm khí ở hai bên; đoán xong mới hiện mũi tên', 'An alveolus above a capillary, with gas dots on both sides; the arrow shows only after the guess') },
    air: { list: BREATH, draw: drawBreath, height: 210, tab: q('Hai loại khí', 'Two kinds of air'),
      note: q('Các cột vẽ cùng một thước, từ số liệu đã làm tròn.', 'All bars use the same scale and rounded figures.'),
      alt: q('Cột của khí hít vào ở trên; đoán xong mới hiện cột của khí thở ra', 'The bar for inhaled air is on top; the bar for exhaled air shows only after the guess') }
  };

  function chestLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('b8-breathing', '.br8-lab .kl-svg{max-width:440px;display:block;margin:.6rem auto}.br8-lab .wk-seg{flex-wrap:wrap}.br8-lab .wk-seg button{min-height:46px;min-width:48px}.br8-lab .wk-group{margin-top:.6rem}');
    var wrap = h('div.br8-lab'), redraw = [], mode = 'inhale';
    host.appendChild(wrap);

    /* Buttons are built once; redraw only changes their state and words, so a keyboard user keeps the focus. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': label.vi + ' / ' + label.en }, btns.map(function (b) { return b.el; }))]);
    }

    wrap.appendChild(seg('mode', q('Con chơi trò nào?', 'Which game?'), Object.keys(GAMES), function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; }));
      function now() { return g.list[st.at]; }
      function full(c) { var l = c.options[c.ok]; return q(l.vi + '. ' + c.why.vi, l.en + '. ' + c.why.en); }
      var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      var pic = S.create(400, g.height, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', q('Chọn một câu', 'Pick a question'), g.list.map(function (_, i) { return i; }), function (i) {
          var c = g.list[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
          return { pressed: st.at === i, mark: m, label: q(c.name.vi + t, c.name.en + t) };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg(key + '-pick', q('Con đoán', 'Your guess'), [0, 1, 2, 3], function (i) { return { pressed: st.pick === i, label: now().options[i] }; }, function (i) {
          var c = now(), right = i === c.ok, res, f = full(c), tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = q('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? q(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
            : res.reopened ? q(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.') : q(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = q((right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en);
          if (b.count() >= NEED) ctx.done(key);
        }),
        msg, h('p.muted', { 'data-role': 'note-' + key }, [bi(g.note)])]);
      wrap.appendChild(panel);
      var was = '';
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(c.say)); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', 'Guess first, then see the result. Right so far: ' + b.count() + '.')));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }
  model.marks = marks; model.NEED = NEED;
  model.GAMES = { inhale: INHALE, exhale: EXHALE, jar: JAR, exchange: SWAP, air: BREATH };
  chestLab.model = model;

  KL.registerWidget('b8-breathing/chest-lab', chestLab);
})(typeof window !== 'undefined' ? window : globalThis);
