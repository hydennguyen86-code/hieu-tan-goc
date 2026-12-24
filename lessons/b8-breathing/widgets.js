/* [Opus] b8-breathing widgets: "b8-breathing/chest-lab" (Science 8, the human respiratory system).
 * Four views, all driven by buttons (no dragging):
 *   chest    - front view of the chest: the diaphragm moves down (contracts) or up (relaxes) one step at a time;
 *              the ribs lift, the chest widens, the lungs follow and air goes in or out through the windpipe.
 *   jar      - the bell-jar model: pull the rubber sheet down and the balloons inflate (same levels as the chest).
 *   exchange - gas exchange in the lungs (alveolus <-> blood) and in the tissues (blood <-> body cell):
 *              dots show how much O2 / CO2 is on each side and every gas moves from the side with more to the side with less.
 *   air      - inhaled and exhaled air compared with bars (lengths from typical rounded values, no number is shown).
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
    s += '<path d="M' + (L - 24) + ',346 L' + (L - 24) + ',92 Q' + (L - 24) + ',40 ' + (L + 30) + ',36 L178,36 L178,-4 L222,-4 L222,36 L' + (R - 30) + ',36 Q' + (R + 24) + ',40 ' + (R + 24) + ',92 L' + (R + 24) + ',346 Z" fill="' + SKIN + '" stroke="' + SKIN_EDGE + '" stroke-width="3"/>';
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
      s += T(8, 24, 'phổi', 'lung', 22, LUNG_EDGE, 'start') + '<path d="M60,20 L' + (138 - 2 * g.level) + ',86" stroke="' + LUNG_EDGE + '" stroke-width="2"/>' +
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
   *  o: { labels: bool, gasLabels: bool (default true; false for small copies) } */
  function site(which, o) {
    o = o || {};
    var S = SITES[which], ex = model.exchange(which), s = '';
    if (!S) return '';
    if (which === 'lung') {
      s += '<rect x="189" y="-4" width="22" height="34" fill="' + TUBE + '" stroke="' + TUBE_EDGE + '" stroke-width="3"/>' +
        '<circle cx="200" cy="96" r="72" fill="' + TUBE + '" stroke="' + TUBE_EDGE + '" stroke-width="3"/><rect x="192" y="20" width="16" height="12" fill="' + TUBE + '"/>';
      s += vessel(24, 376, 172, 46, POOR, RICH);
      s += KL.svg.arrow(4, 195, 30, 195, '#7f1d1d', 4) + KL.svg.arrow(370, 195, 396, 195, '#7f1d1d', 4);
      s += dots('alveolus', 'alveolus', S.amounts.alveolus) + dots('blood', 'bloodLung', S.amounts.blood);
      s += flux('O2', ex.O2.from, ex.O2.to, 182, 118, 182, 204) + flux('CO2', ex.CO2.from, ex.CO2.to, 222, 204, 222, 118);
      if (o.gasLabels !== false) s += TH(143, 163, 'O₂', 'O₂', 22, O2C, 'end') + TH(257, 163, 'CO₂', 'CO₂', 22, CO2C, 'start');
      if (o.labels) {
        s += T(10, 56, 'phế nang', 'alveolus', 22, TUBE_EDGE, 'start') + T(390, 56, 'không khí', 'air', 22, TUBE_EDGE, 'end') +
          T(10, 240, 'máu nghèo O₂', 'blood low in O₂', 22, POOR, 'start') + T(390, 240, 'máu giàu O₂', 'blood rich in O₂', 22, RICH, 'end') +
          T(390, 134, 'mao mạch', 'capillary', 22, '#7f1d1d', 'end');
      }
    } else {
      s += vessel(24, 376, 14, 52, RICH, POOR);
      s += KL.svg.arrow(4, 40, 30, 40, '#7f1d1d', 4) + KL.svg.arrow(370, 40, 396, 40, '#7f1d1d', 4);
      s += '<rect x="60" y="116" width="280" height="106" rx="28" fill="#fef9c3" stroke="#ca8a04" stroke-width="3"/>' +
        '<circle cx="208" cy="196" r="17" fill="#e9d5ff" stroke="#7e22ce" stroke-width="2.5"/>';
      [[170, 140], [272, 178]].forEach(function (m) {
        s += '<ellipse cx="' + m[0] + '" cy="' + m[1] + '" rx="22" ry="11" fill="#fdba74" stroke="#c2410c" stroke-width="2.5"/>' +
          '<path d="M' + (m[0] - 14) + ',' + m[1] + ' q5,-7 9,0 t9,0 t9,0" fill="none" stroke="#c2410c" stroke-width="2"/>';
      });
      s += dots('blood', 'bloodTissue', S.amounts.blood) + dots('cell', 'cell', S.amounts.cell);
      s += flux('O2', ex.O2.from, ex.O2.to, 186, 40, 186, 132) + flux('CO2', ex.CO2.from, ex.CO2.to, 226, 132, 226, 40);
      if (o.gasLabels !== false) s += TH(172, 100, 'O₂', 'O₂', 22, O2C, 'end') + TH(240, 100, 'CO₂', 'CO₂', 22, CO2C, 'start');
      if (o.labels) {
        s += T(390, 88, 'mao mạch', 'capillary', 22, '#7f1d1d', 'end') +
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
    for (i = 0; i < 2; i++) s += drop(X0 + 16 + i * 22, 212, '#bae6fd', 'inhaled');
    for (i = 0; i < 5; i++) s += drop(X0 + 16 + i * 22, 238, AIR, 'exhaled');
    return s;
  }

  model.draw = { chest: chest, jar: jar, site: site, air: air, vessel: vessel, gas: gas, mix: mix };

  /* ------------------------------------------------------------------ the lab (DOM) ------------------------------------------------------------------ */
  function chestLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var st = { view: 'chest', level: 0, prev: null, last: null, site: 'lung', sample: 'inhaled', seenSite: {}, seenSample: {} };
    var reported = {};
    function markDone(id) { if (!reported[id]) { reported[id] = true; ctx.done(id); } }
    KL.ui.addStyle('b8-breathing', '.br8-lab .wk-seg button{min-height:46px}.br8-pane[hidden]{display:none}.br8-row{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}' +
      '.br8-row .wk-btn{min-height:48px;font-size:1rem}.br8-key{display:flex;flex-wrap:wrap;gap:.4rem 1rem;font-size:.85rem;font-weight:700;margin:.35rem 0 0;justify-content:center}' +
      '.br8-sw{display:inline-block;width:1.4rem;height:.75rem;border-radius:4px;margin-right:.35rem;vertical-align:middle}' +
      '.br8-lab .kl-svg{max-width:440px;display:block;margin:0 auto}');
    var wrap = h('div.br8-lab');
    host.appendChild(wrap);

    function seg(label, role, options, get, set) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': KL.i18n.plain(label) });
      /* the buttons stay in place (only aria-pressed changes), so the keyboard focus is kept */
      var bs = options.map(function (o) {
        return box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': o.value,
          onclick: function () { set(o.value); bs.forEach(function (b, i) { b.setAttribute('aria-pressed', get() === options[i].value ? 'true' : 'false'); }); } }, bi(o.label)));
      });
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
    }
    function btn(role, label, fn) { return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: fn }, bi(label)); }
    function g(markup) { var n = el('g'); n.innerHTML = markup; return n; }

    wrap.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn phần', en: 'Choose a part' }, 'view', [
      { value: 'chest', label: { vi: 'Lồng ngực', en: 'Chest' } },
      { value: 'jar', label: { vi: 'Bình chuông', en: 'Bell jar' } },
      { value: 'exchange', label: { vi: 'Trao đổi khí', en: 'Gas exchange' } },
      { value: 'air', label: { vi: 'Khí hít vào, thở ra', en: 'Air in, air out' } }
    ], function () { return st.view; }, function (v) { if (v !== st.view) { st.level = 0; st.prev = null; } st.view = v; st.last = null; show(); })]));

    /* ---------- chest and bell jar (same diaphragm level) ---------- */
    var movePane = h('div.br8-pane');
    var moveSvg = S.create(400, 340, { alt: { vi: 'Lồng ngực nhìn từ phía trước: phổi, xương sườn và cơ hoành', en: 'The chest seen from the front: lungs, ribs and diaphragm' } });
    var bIn = btn('inhale', { vi: 'Hít vào', en: 'Breathe in' }, function () { step(1); });
    var bOut = btn('exhale', { vi: 'Thở ra', en: 'Breathe out' }, function () { step(-1); });
    var moveOut = h('div.wk-readout', { 'data-role': 'readout' });
    var moveMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    movePane.appendChild(moveSvg);
    movePane.appendChild(h('div.br8-row', null, [bIn, bOut]));
    movePane.appendChild(moveOut); movePane.appendChild(moveMsg);

    function step(d) {
      var n = st.level + d;
      if (n < 0 || n >= LEVELS) return;
      st.prev = st.level; st.level = n;
      st.last = model.breathe(st.level, st.prev);
      drawMove();
      /* a task is done only by the button of its own view: the chest for breathing, the jar for the rubber sheet */
      if (st.view === 'chest' && d > 0 && st.level === LEVELS - 1) markDone('inhale');
      if (st.view === 'chest' && d < 0) markDone('exhale');
      if (st.view === 'jar' && d > 0) markDone('jar');
    }
    function drawMove() {
      var b = st.last || model.breathe(st.level), isJar = st.view === 'jar';
      var opts = { air: b.air === 'none' ? null : b.air, muscle: b.muscle === 'hold' ? null : b.muscle, labels: true };
      S.clear(moveSvg); moveSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 340, rx: 16, fill: '#f8fafc' }));
      moveSvg.appendChild(g(isJar ? jar(st.level, opts) : chest(st.level, opts)));
      moveSvg.setAttribute('aria-label', KL.i18n.plain(isJar ? { vi: 'Mô hình bình chuông: hai quả bóng trong bình, đáy là màng cao su', en: 'Bell-jar model: two balloons in a jar closed by a rubber sheet' }
        : { vi: 'Lồng ngực nhìn từ phía trước: phổi, xương sườn và cơ hoành', en: 'The chest seen from the front: lungs, ribs and diaphragm' }));
      KL.ui.clear(bIn).appendChild(bi(isJar ? { vi: 'Kéo màng cao su xuống', en: 'Pull the rubber sheet down' } : { vi: 'Hít vào', en: 'Breathe in' }));
      KL.ui.clear(bOut).appendChild(bi(isJar ? { vi: 'Thả màng cao su lên', en: 'Let the rubber sheet go back up' } : { vi: 'Thở ra', en: 'Breathe out' }));
      bIn.disabled = st.level >= LEVELS - 1; bOut.disabled = st.level <= 0;
      KL.ui.clear(moveOut);
      moveOut.appendChild(bi({ vi: (isJar ? 'Thể tích bóng: ' : 'Thể tích phổi: ') + b.volume + ' (đơn vị tương đối)', en: (isJar ? 'Balloon volume: ' : 'Lung volume: ') + b.volume + ' (relative units)' }, 'span', 'wk-value'));
      moveOut.appendChild(bi(b.air === 'in' ? { vi: 'Không khí: đi vào', en: 'Air: flows in' } : b.air === 'out' ? { vi: 'Không khí: đi ra', en: 'Air: flows out' } : { vi: 'Không khí: đứng yên', en: 'Air: not moving' }, 'span', 'wk-value'));
      var m;
      if (isJar) {
        if (b.air === 'in') m = { vi: 'Khi kéo màng cao su xuống, khoảng trống trong bình rộng ra. Không khí bên ngoài theo ống tràn vào làm hai quả bóng phồng lên. Màng cao su đóng vai cơ hoành, quả bóng đóng vai phổi.', en: 'Pulling the sheet down makes the space in the jar bigger. Outside air rushes down the tube and the balloons swell. The sheet plays the diaphragm; the balloons play the lungs.' };
        else if (b.air === 'out') m = { vi: 'Khi màng cao su nâng lên, khoảng trống trong bình nhỏ lại. Quả bóng bị ép xẹp bớt, đẩy không khí theo ống đi ra ngoài.', en: 'The sheet goes back up and the space in the jar shrinks. The balloons are squeezed smaller and air leaves through the tube.' };
        else m = { vi: 'Quả bóng không tự phồng được. Con kéo màng cao su ở đáy bình xuống xem sao.', en: 'The balloons cannot swell by themselves. Pull the rubber sheet at the bottom down and watch.' };
      } else {
        if (b.air === 'in') m = { vi: 'Cơ hoành co và hạ xuống, các xương sườn được nâng lên. Lồng ngực rộng ra, phổi nở theo, không khí tràn vào qua khí quản.' + (st.level === LEVELS - 1 ? ' Đây là lúc con hít vào thật sâu.' : ''), en: 'The diaphragm contracts and moves down, and the ribs lift. The chest gets bigger, the lungs follow and air rushes in through the windpipe.' + (st.level === LEVELS - 1 ? ' This is a really deep breath in.' : '') };
        else if (b.air === 'out') m = { vi: 'Cơ hoành dãn ra và nâng lên, xương sườn hạ xuống. Lồng ngực nhỏ lại, phổi bị ép, không khí đi ra ngoài.', en: 'The diaphragm relaxes and rises, and the ribs drop. The chest gets smaller, the lungs are squeezed and air goes out.' };
        else m = { vi: 'Con nhìn cơ hoành, xương sườn và mũi tên không khí.', en: 'Watch the diaphragm, the ribs and the air arrows.' };
      }
      KL.ui.clear(moveMsg).appendChild(bi(m));
    }

    /* ---------- gas exchange ---------- */
    var exPane = h('div.br8-pane');
    var exSvg = S.create(400, 270, { alt: { vi: 'Trao đổi khí (màu tím là màu quy ước cho máu nghèo O₂, máu thật màu đỏ sẫm)', en: 'Gas exchange (purple is a diagram code for O₂-poor blood; real blood is dark red)' } });
    var exKey = h('div.br8-key', null, [
      h('span', null, [h('span.br8-sw', { style: 'background:' + RICH }), bi({ vi: 'đỏ: máu giàu O₂', en: 'red: O₂-rich blood' }, 'span')]),
      h('span', null, [h('span.br8-sw', { style: 'background:' + POOR }), bi({ vi: 'tím (màu quy ước): máu nghèo O₂', en: 'purple (diagram code): O₂-poor blood' }, 'span')])]);
    var exSeg = h('div.wk-seg', { role: 'group', 'data-role': 'site', 'aria-label': KL.i18n.plain({ vi: 'Nơi trao đổi khí', en: 'Place of gas exchange' }) });
    var exBtns = [
      h('button', { type: 'button', 'data-role': 'site-lung', 'aria-pressed': 'true', onclick: function () { st.site = 'lung'; drawEx(); } }, bi({ vi: 'Ở phổi (phế nang)', en: 'In the lungs (alveolus)' })),
      h('button', { type: 'button', 'data-role': 'site-tissue', 'aria-pressed': 'false', onclick: function () { st.site = 'tissue'; drawEx(); } }, bi({ vi: 'Ở tế bào', en: 'In the body cells' }))
    ];
    exBtns.forEach(function (b) { exSeg.appendChild(b); });
    var exOut = h('div.wk-readout', { 'data-role': 'ex-out' });
    var exMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'ex-msg' });
    exPane.appendChild(exSvg); exPane.appendChild(exKey); exPane.appendChild(h('div.wk-controls', null, [exSeg])); exPane.appendChild(exOut); exPane.appendChild(exMsg);
    var NAMES = { alveolus: { vi: 'phế nang', en: 'alveolus' }, blood: { vi: 'máu', en: 'blood' }, cell: { vi: 'tế bào', en: 'cell' } };
    function drawEx() {
      var ex = model.exchange(st.site), A = SITES[st.site].amounts;
      st.seenSite[st.site] = true;
      S.clear(exSvg); exSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 270, rx: 16, fill: '#f8fafc' }));
      exSvg.appendChild(g(site(st.site, { labels: true })));
      exBtns[0].setAttribute('aria-pressed', st.site === 'lung' ? 'true' : 'false');
      exBtns[1].setAttribute('aria-pressed', st.site === 'tissue' ? 'true' : 'false');
      KL.ui.clear(exOut);
      ['O2', 'CO2'].forEach(function (g2) {
        var f = ex[g2], sym = g2 === 'O2' ? 'O₂' : 'CO₂';
        exOut.appendChild(bi({ vi: sym + ': ' + NAMES[f.from].vi + ' (' + A[f.from][g2] + ') → ' + NAMES[f.to].vi + ' (' + A[f.to][g2] + ')',
          en: sym + ': ' + NAMES[f.from].en + ' (' + A[f.from][g2] + ') → ' + NAMES[f.to].en + ' (' + A[f.to][g2] + ')' }, 'span', 'wk-value'));
      });
      KL.ui.clear(exMsg).appendChild(bi(st.site === 'lung'
        ? { vi: 'Trong phế nang có nhiều O₂, máu tới phổi có ít O₂, nên O₂ đi từ phế nang vào máu. CO₂ thì ngược lại, đi từ máu ra phế nang. Mỗi khí đi từ nơi nhiều sang nơi ít.', en: 'The alveolus has plenty of O₂ and the blood arriving has little, so O₂ moves from the alveolus into the blood. CO₂ goes the other way, from the blood into the alveolus. Each gas moves from where there is more to where there is less.' }
        : { vi: 'Máu tới tế bào giàu O₂, còn tế bào đã dùng gần hết O₂, nên O₂ đi từ máu vào tế bào. Tế bào tạo ra nhiều CO₂, nên CO₂ đi từ tế bào vào máu. Số trong ngoặc là số chấm trên hình.', en: 'The blood reaching the cell is rich in O₂ and the cell has used most of its O₂, so O₂ moves from the blood into the cell. The cell makes lots of CO₂, so CO₂ moves from the cell into the blood. The numbers in brackets count the dots.' }));
      if (st.seenSite.lung && st.seenSite.tissue) markDone('exchange');
    }

    /* ---------- inhaled and exhaled air ---------- */
    var airPane = h('div.br8-pane');
    var airSvg = S.create(400, 250, { alt: { vi: 'So sánh khí hít vào và khí thở ra: cột oxygen, cột carbon dioxide và giọt hơi nước', en: 'Inhaled and exhaled air compared: oxygen bars, carbon dioxide bars and water droplets' } });
    var airSeg = h('div.wk-seg', { role: 'group', 'data-role': 'sample', 'aria-label': KL.i18n.plain({ vi: 'Mẫu khí', en: 'Air sample' }) });
    var airBtns = [
      h('button', { type: 'button', 'data-role': 'sample-inhaled', 'aria-pressed': 'true', onclick: function () { st.sample = 'inhaled'; drawAir(); } }, bi({ vi: 'Khí hít vào', en: 'Inhaled air' })),
      h('button', { type: 'button', 'data-role': 'sample-exhaled', 'aria-pressed': 'false', onclick: function () { st.sample = 'exhaled'; drawAir(); } }, bi({ vi: 'Khí thở ra', en: 'Exhaled air' }))
    ];
    airBtns.forEach(function (b) { airSeg.appendChild(b); });
    var airOut = h('div.wk-readout', { 'data-role': 'air-out' });
    var airMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'air-msg' });
    airPane.appendChild(airSvg); airPane.appendChild(h('div.wk-controls', null, [airSeg])); airPane.appendChild(airOut); airPane.appendChild(airMsg);
    function drawAir() {
      st.seenSample[st.sample] = true;
      S.clear(airSvg); airSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 250, rx: 16, fill: '#f8fafc' }));
      airSvg.appendChild(g(air({ focus: st.sample })));
      airBtns[0].setAttribute('aria-pressed', st.sample === 'inhaled' ? 'true' : 'false');
      airBtns[1].setAttribute('aria-pressed', st.sample === 'exhaled' ? 'true' : 'false');
      KL.ui.clear(airOut);
      airOut.appendChild(bi({ vi: 'Cột dài hơn là nhiều hơn (chỉ để so sánh, không phải số đo)', en: 'A longer bar means more (for comparing only, not a measurement)' }, 'span', 'wk-value'));
      KL.ui.clear(airMsg).appendChild(bi(st.sample === 'inhaled'
        ? { vi: 'Khí hít vào có nhiều O₂, rất ít CO₂. Khí nitrogen chiếm phần lớn không khí và gần như không thay đổi khi thở, nên hình không vẽ.', en: 'Inhaled air has plenty of O₂ and very little CO₂. Nitrogen makes up most of the air and hardly changes when we breathe, so it is not drawn.' }
        : { vi: 'Khí thở ra có ít O₂ hơn nhưng vẫn còn khá nhiều, vì phổi chỉ lấy một phần. CO₂ và hơi nước thì nhiều hơn hẳn khí hít vào.', en: 'Exhaled air has less O₂, but still quite a lot, because the lungs take only part of it. It has much more CO₂ and water vapour than inhaled air.' }));
      if (st.seenSample.inhaled && st.seenSample.exhaled) markDone('air');
    }

    wrap.appendChild(movePane); wrap.appendChild(exPane); wrap.appendChild(airPane);
    function show() {
      movePane.hidden = st.view !== 'chest' && st.view !== 'jar';
      exPane.hidden = st.view !== 'exchange';
      airPane.hidden = st.view !== 'air';
      if (st.view === 'exchange') drawEx(); else if (st.view === 'air') drawAir(); else drawMove();
    }
    show();
    return { destroy: function () {} };
  }
  chestLab.model = model;

  KL.registerWidget('b8-breathing/chest-lab', chestLab);
})(typeof window !== 'undefined' ? window : globalThis);
