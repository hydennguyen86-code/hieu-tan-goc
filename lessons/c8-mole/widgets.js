/* [Opus] c8-mole widgets: "c8-mole/mole-scale" (cân mol).
 *
 * Mode "scale": pick a substance and an amount (1 / 1,5 / 3 / 4 mol). The electronic scale shows the mass, packets on the
 *   pan show the moles (one packet = 1 mol = 6,022 x 10^23 particles, a half packet = 0,5 mol). If the substance is a gas,
 *   boxes on the right show its volume at standard conditions (25 °C, 1 bar): 24,79 L per mol. Solids and liquids get a
 *   crossed-out box: the molar volume of gases does not apply to them.
 * Mode "balloon": pick a gas; a balloon of that gas rises, floats or sinks in air according to d = M / 29.
 *
 * Pure model (no DOM): KL.widgets['c8-mole/mole-scale'].model
 *   parse(formula) -> { H: 2, O: 1 }   (copied from c8-reactions, not called across lessons)
 *   molarMass(formula) -> g/mol, from the atomic masses H 1, C 12, N 14, O 16, Na 23, S 32, Cl 35.5, Ca 40, Fe 56
 *   moles(m, M), mass(n, M), particles(n), particles23(n), gasVolume(n), molesFromVolume(V)
 *   relDensity(A, B), vsAir(A), floatOf(A) -> 'up' | 'about' | 'down'
 *   (M, A, B may be a formula string such as 'CO2' or a number in g/mol)
 *   reading(id, n) -> everything the scale mode shows; num(x, lang) -> '24,79' (vi) / '24.79' (en)
 * model.draw holds SVG STRING helpers (atom balls, scales, packets, balloons...) that lesson.js reuses so pictures match.
 * Every atom ball is <circle class="atom atom-X">, every scale display is <text class="reading">, every egg is
 * <ellipse class="egg">, every packet is <rect class="packet">, every balloon is <ellipse class="balloon">.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', BLUE = '#2563eb';

  /* ------------------------------------------------------------------ constants (SGK KHTN 8) */
  var NA23 = 6.022;              // N_A = 6,022 x 10^23
  var NA = NA23 * 1e23;
  var VM = 24.79;                // L/mol, standard conditions 25 °C, 1 bar
  var AIR = 29;                  // g/mol, mean molar mass of air
  var MASS = { H: 1, C: 12, N: 14, O: 16, Na: 23, S: 32, Cl: 35.5, Ca: 40, Fe: 56 };

  /* ------------------------------------------------------------------ formulas (copied from c8-reactions/widgets.js) */
  var SUB = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9' };
  var TO_SUB = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' };
  function plain(s) { return String(s).replace(/[₀-₉]/g, function (c) { return SUB[c]; }).replace(/\s+/g, ''); }
  /** 'H2O' -> 'H₂O' (digits after a symbol become subscripts; a leading coefficient stays normal). */
  function pretty(f) {
    var p = plain(f), m = /^(\d*)(.*)$/.exec(p);
    return m[1] + m[2].replace(/\d/g, function (d) { return TO_SUB[d]; });
  }
  /** Atoms in ONE molecule: 'H2O' -> { H: 2, O: 1 }. */
  function parse(formula) {
    var out = {}, re = /([A-Z][a-z]?)(\d*)/g, m, f = plain(formula), seen = '';
    while ((m = re.exec(f))) { out[m[1]] = (out[m[1]] || 0) + (m[2] ? +m[2] : 1); seen += m[0]; }
    if (!seen || seen !== f) throw new Error('bad formula: ' + formula);
    return out;
  }

  function round(x, k) { var p = Math.pow(10, k == null ? 6 : k); return Math.round(x * p) / p; }
  function molarMass(formula) {
    var a = parse(formula), s = 0;
    Object.keys(a).forEach(function (e) {
      if (!(e in MASS)) throw new Error('no atomic mass for ' + e);
      s += MASS[e] * a[e];
    });
    return round(s);
  }
  function Mof(x) { return typeof x === 'number' ? x : molarMass(x); }

  /* ------------------------------------------------------------------ substances */
  var SUBSTANCES = [
    { id: 'C', state: 'solid', particle: 'atom', name: { vi: 'Carbon (than)', en: 'Carbon (charcoal)' } },
    { id: 'H2O', state: 'liquid', particle: 'molecule', name: { vi: 'Nước', en: 'Water' } },
    { id: 'Fe', state: 'solid', particle: 'atom', name: { vi: 'Sắt', en: 'Iron' } },
    { id: 'NaCl', state: 'solid', particle: 'unit', name: { vi: 'Muối ăn', en: 'Table salt' } },
    { id: 'CaCO3', state: 'solid', particle: 'unit', name: { vi: 'Đá vôi', en: 'Limestone' } },
    { id: 'H2', state: 'gas', particle: 'molecule', flammable: true, name: { vi: 'Khí hydrogen', en: 'Hydrogen' } },
    { id: 'CH4', state: 'gas', particle: 'molecule', flammable: true, name: { vi: 'Khí methane', en: 'Methane' } },
    { id: 'N2', state: 'gas', particle: 'molecule', name: { vi: 'Khí nitrogen', en: 'Nitrogen' } },
    { id: 'O2', state: 'gas', particle: 'molecule', name: { vi: 'Khí oxygen', en: 'Oxygen' } },
    { id: 'CO2', state: 'gas', particle: 'molecule', name: { vi: 'Khí carbon dioxide', en: 'Carbon dioxide' } }
  ];
  var GASES = ['H2', 'CH4', 'N2', 'O2', 'CO2'];
  var AMOUNTS = [1, 1.5, 3, 4];
  function substance(id) { return SUBSTANCES.filter(function (s) { return s.id === id; })[0] || null; }

  /** Number text: Vietnamese decimal comma, English decimal point. */
  function num(x, lang, k) {
    var s = String(round(x, k == null ? 6 : k));
    return lang === 'en' ? s : s.replace('.', ',');
  }

  var model = {
    NA: NA, NA23: NA23, VM: VM, AIR: AIR, MASS: MASS, SUBSTANCES: SUBSTANCES, GASES: GASES, AMOUNTS: AMOUNTS,
    parse: parse, pretty: pretty, molarMass: molarMass, substance: substance, num: num, round: round,
    /** n = m / M (mol). M may be a formula or a number. NaN when M <= 0. */
    moles: function (m, M) { var mm = Mof(M); return mm > 0 ? round(m / mm) : NaN; },
    /** m = n x M (g). */
    mass: function (n, M) { return round(n * Mof(M)); },
    /** Number of particles in n mol: n x 6,022 x 10^23. */
    particles: function (n) { return n * NA; },
    /** Same, as the factor in front of 10^23: 2 mol -> 12.044 (i.e. 12,044 x 10^23). */
    particles23: function (n) { return round(n * NA23); },
    /** Volume of n mol of a GAS at standard conditions (25 °C, 1 bar), in litres: n x 24,79. */
    gasVolume: function (n) { return round(n * VM); },
    /** n = V / 24,79 for a gas at standard conditions. */
    molesFromVolume: function (V) { return round(V / VM); },
    /** d_A/B = M_A / M_B. */
    relDensity: function (A, B) { return round(Mof(A) / Mof(B)); },
    /** d_A/air = M_A / 29. */
    vsAir: function (A) { return round(Mof(A) / AIR); },
    /** A balloon of gas A in air (the rubber skin ignored): 'up' if d < 1, 'down' if d > 1, 'about' if d is within 5 % of 1. */
    floatOf: function (A) { var d = Mof(A) / AIR; return Math.abs(d - 1) < 0.05 ? 'about' : d < 1 ? 'up' : 'down'; },
    isGas: function (id) { var s = substance(id); return !!s && s.state === 'gas'; },
    /** Everything the scale shows for n mol of substance id. V is null for solids and liquids. */
    reading: function (id, n) {
      var s = substance(id); if (!s) return null;
      var M = molarMass(id);
      return { id: id, formula: pretty(id), state: s.state, particle: s.particle, n: n, M: M, m: model.mass(n, M),
        p23: model.particles23(n), V: s.state === 'gas' ? model.gasVolume(n) : null };
    },
    /** '6,022 × 10²³' style text of n x N_A. */
    sci: function (n, lang) { return num(model.particles23(n), lang) + ' × 10²³'; }
  };

  /* ------------------------------------------------------------------ SVG string kit (shared with lesson.js) */
  function f1(v) { return String(round(+v, 1)); }
  var BALL = { H: { r: 13, fill: '#f8fafc', stroke: '#475569' }, O: { r: 16, fill: '#fecaca', stroke: RED },
    C: { r: 15, fill: '#cbd5e1', stroke: INK }, N: { r: 15, fill: '#bfdbfe', stroke: '#1d4ed8' },
    Cl: { r: 18, fill: '#bbf7d0', stroke: '#15803d' } };
  /** One atom: <circle class="atom atom-X">; label = draw the symbol (font 21); label false = ball only. */
  function ball(x, y, sym, label, r) {
    var b = BALL[sym], rr = r || b.r;
    return '<circle class="atom atom-' + sym + '" cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + rr + '" fill="' + b.fill + '" stroke="' + b.stroke + '" stroke-width="2.5"/>' +
      (label === false ? '' : '<text x="' + f1(x) + '" y="' + f1(y + 7.5) + '" text-anchor="middle" font-size="21" font-weight="800" fill="' + b.stroke + '">' + sym + '</text>');
  }
  function polar(cx, cy, r, deg) { var a = deg * Math.PI / 180; return { x: cx + r * Math.cos(a), y: cy - r * Math.sin(a) }; }
  /** Space-filling molecule centred near (cx, cy), same geometry as c8-reactions. Supported: H2 O2 N2 Cl2 C H2O CO2 CH4. */
  function mol(formula, cx, cy, label) {
    var f = plain(formula), s = '';
    if (f === 'H2') return ball(cx - 12, cy, 'H', label) + ball(cx + 12, cy, 'H', label);
    if (f === 'O2') return ball(cx - 14, cy, 'O', label) + ball(cx + 14, cy, 'O', label);
    if (f === 'N2') return ball(cx - 13, cy, 'N', label) + ball(cx + 13, cy, 'N', label);
    if (f === 'Cl2') return ball(cx - 15, cy, 'Cl', label) + ball(cx + 15, cy, 'Cl', label);
    if (f === 'C') return ball(cx, cy, 'C', label);
    if (f === 'H2O') {
      var a = polar(cx, cy - 4, 27, 217.75), b = polar(cx, cy - 4, 27, 322.25);
      return ball(a.x, a.y, 'H', label) + ball(b.x, b.y, 'H', label) + ball(cx, cy - 4, 'O', label);
    }
    if (f === 'CO2') return ball(cx - 29, cy, 'O', label) + ball(cx + 29, cy, 'O', label) + ball(cx, cy, 'C', label);
    if (f === 'CH4') {
      [45, 135, 225, 315].forEach(function (d) { var p = polar(cx, cy, 27, d); s += ball(p.x, p.y, 'H', label); });
      return s + ball(cx, cy, 'C', label);
    }
    throw new Error('no drawing for ' + formula);
  }
  /** The same molecule shrunk by k around (cx, cy) (atoms still counted by class). */
  function molAt(formula, cx, cy, k, label) {
    return '<g transform="translate(' + f1(cx) + ' ' + f1(cy) + ') scale(' + k + ')">' + mol(formula, 0, 0, label) + '</g>';
  }
  function arrow(x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 13;
    return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + ' M' + f1(x2 - L * Math.cos(a - 0.5)) + ',' + f1(y2 - L * Math.sin(a - 0.5)) + ' L' + x2 + ',' + y2 +
      ' L' + f1(x2 - L * Math.cos(a + 0.5)) + ',' + f1(y2 - L * Math.sin(a + 0.5)) + '" fill="none" stroke="' + (color || MUTED) + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  /** Electronic scale: platform top at y = top, centred on cx; the display shows `reading` in <text class="reading">. */
  function scale(cx, top, reading, w) {
    w = w || 120;
    return '<rect x="' + (cx - w / 2) + '" y="' + top + '" width="' + w + '" height="8" rx="3" fill="#64748b"/>' +
      '<rect x="' + (cx - w / 2 + 8) + '" y="' + (top + 8) + '" width="' + (w - 16) + '" height="40" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="2.5"/>' +
      '<rect x="' + (cx - 46) + '" y="' + (top + 14) + '" width="92" height="28" rx="5" fill="#0f172a"/>' +
      readText(cx, top + 35, reading);
  }
  /** Display text: a string, or { vi, en } when the decimal mark differs (the widget hides .en in VI+EN mode). */
  function readText(x, y, r) {
    var a = ' x="' + x + '" y="' + y + '" text-anchor="middle" font-size="21" font-weight="800" fill="#4ade80">';
    if (typeof r === 'string' || r.vi === r.en) return '<text class="reading"' + a + (typeof r === 'string' ? r : r.vi) + '</text>';
    return '<text class="reading vi"' + a + r.vi + '</text><text class="reading en"' + a + r.en + '</text>';
  }
  /** Packet = 1 mol (half height = 0,5 mol), standing on y = bottom, centred on cx, with the formula written on it. */
  function packet(cx, bottom, formula, half) {
    var h = half ? 24 : 46;
    return '<rect class="packet' + (half ? ' half' : '') + '" x="' + (cx - 38) + '" y="' + (bottom - h) + '" width="76" height="' + h + '" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>' +
      '<text x="' + cx + '" y="' + (bottom - h / 2 + 7) + '" text-anchor="middle" font-size="21" font-weight="800" fill="#78350f">' + pretty(formula) + '</text>';
  }
  /** Packets for n mol (whole packets + one half packet for the .5), two in a row, stacked on y = bottom, centred on cx. */
  function packets(cx, bottom, formula, n) {
    var full = Math.floor(n), k = full + (n - full > 0 ? 1 : 0), s = '';
    for (var i = 0; i < k; i++) {
      var row = Math.floor(i / 2), inRow = Math.min(2, k - row * 2);
      s += packet(cx + (i % 2 - (inRow - 1) / 2) * 80, bottom - row * 48, formula, i === full);
    }
    return s;
  }
  function glass(cx, top, bottom, level, water, stroke, w) {
    w = w || 36; var n = 6;
    var lx = cx - w + n * (level - top) / (bottom - top), rx = cx + w - n * (level - top) / (bottom - top);
    return '<path d="M' + f1(lx) + ',' + level + ' L' + f1(rx) + ',' + level + ' L' + (cx + w - n) + ',' + bottom + ' L' + (cx - w + n) + ',' + bottom + ' Z" fill="' + (water || '#bfdbfe') + '"/>' +
      '<path d="M' + (cx - w) + ',' + top + ' L' + (cx - w + n) + ',' + bottom + ' L' + (cx + w - n) + ',' + bottom + ' L' + (cx + w) + ',' + top + '" fill="none" stroke="' + (stroke || INK) + '" stroke-width="3" stroke-linejoin="round"/>';
  }
  /** A lump of charcoal sitting on y = base. */
  function coal(cx, base, k) {
    k = k || 1;
    return '<path d="M' + f1(cx - 34 * k) + ',' + base + ' L' + f1(cx - 26 * k) + ',' + f1(base - 20 * k) + ' L' + f1(cx - 8 * k) + ',' + f1(base - 26 * k) + ' L' + f1(cx + 6 * k) + ',' + f1(base - 16 * k) +
      ' L' + f1(cx + 22 * k) + ',' + f1(base - 24 * k) + ' L' + f1(cx + 34 * k) + ',' + base + ' Z" fill="#1f2937" stroke="#000" stroke-width="2"/>';
  }
  /** A small heap of grey iron powder on y = base. */
  function filings(cx, base, w, h, fill, stroke) {
    var s = '<path d="M' + (cx - w / 2) + ',' + base + ' Q' + cx + ',' + (base - h * 2) + ' ' + (cx + w / 2) + ',' + base + ' Z" fill="' + (fill || '#9ca3af') + '" stroke="' + (stroke || '#4b5563') + '" stroke-width="2"/>';
    [[-14, -6], [-4, -14], [8, -8], [16, -4], [0, -4], [-20, -2]].forEach(function (p) {
      if (Math.abs(p[0]) < w / 2 - 4) s += '<circle cx="' + (cx + p[0]) + '" cy="' + (base + p[1] * h / 20) + '" r="1.8" fill="' + (stroke || '#4b5563') + '"/>';
    });
    return s;
  }
  function egg(x, y) { return '<ellipse class="egg" cx="' + f1(x) + '" cy="' + f1(y) + '" rx="11" ry="14" fill="#fef3c7" stroke="#a16207" stroke-width="2"/>'; }
  /** A tied sack standing on y = base. */
  function sack(cx, base, w, h, fill, stroke) {
    var top = base - h;
    return '<path d="M' + (cx - 10) + ',' + (top + 14) + ' C' + (cx - w / 2 - 6) + ',' + (top + 30) + ' ' + (cx - w / 2 - 4) + ',' + base + ' ' + cx + ',' + base +
      ' C' + (cx + w / 2 + 4) + ',' + base + ' ' + (cx + w / 2 + 6) + ',' + (top + 30) + ' ' + (cx + 10) + ',' + (top + 14) + ' Z" fill="' + (fill || '#fde68a') + '" stroke="' + (stroke || '#a16207') + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M' + (cx - 12) + ',' + (top + 2) + ' L' + cx + ',' + (top + 12) + ' L' + (cx + 12) + ',' + (top + 2) + '" fill="none" stroke="' + (stroke || '#a16207') + '" stroke-width="3" stroke-linecap="round"/>' +
      '<rect x="' + (cx - 12) + '" y="' + (top + 10) + '" width="24" height="6" rx="3" fill="' + (stroke || '#a16207') + '"/>';
  }
  /** A cube drawn in cabinet view: front square x, y (top-left), side s. */
  function cube(x, y, s, fill, stroke, cls) {
    var d = s * 0.35;
    return '<path d="M' + x + ',' + y + ' L' + f1(x + d) + ',' + f1(y - d) + ' L' + f1(x + s + d) + ',' + f1(y - d) + ' L' + (x + s) + ',' + y + ' Z" fill="#e0f2fe" stroke="' + (stroke || BLUE) + '" stroke-width="2"/>' +
      '<path d="M' + (x + s) + ',' + y + ' L' + f1(x + s + d) + ',' + f1(y - d) + ' L' + f1(x + s + d) + ',' + f1(y + s - d) + ' L' + (x + s) + ',' + (y + s) + ' Z" fill="#bae6fd" stroke="' + (stroke || BLUE) + '" stroke-width="2"/>' +
      '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" fill="' + (fill || '#f0f9ff') + '" stroke="' + (stroke || BLUE) + '" stroke-width="2.5"/>';
  }
  /** Balloon centred on (cx, cy) with the gas formula on it; string hangs `str` px (or lies on the floor if str < 0). */
  function balloon(cx, cy, formula, fill, stroke, str) {
    var s = '';
    if (str == null || str >= 0) s += '<path d="M' + cx + ',' + (cy + 44) + ' q-10,' + f1((str || 50) / 3) + ' 0,' + f1((str || 50) * 2 / 3) + ' q8,' + f1((str || 50) / 6) + ' 0,' + f1((str || 50) / 3) + '" fill="none" stroke="' + MUTED + '" stroke-width="2"/>';
    else s += '<path d="M' + cx + ',' + (cy + 44) + ' q16,4 40,0" fill="none" stroke="' + MUTED + '" stroke-width="2"/>';
    return s + '<path d="M' + (cx - 6) + ',' + (cy + 45) + ' L' + cx + ',' + (cy + 37) + ' L' + (cx + 6) + ',' + (cy + 45) + ' Z" fill="' + (stroke || BLUE) + '"/>' +
      '<ellipse class="balloon" data-gas="' + plain(formula) + '" cx="' + cx + '" cy="' + cy + '" rx="30" ry="38" fill="' + (fill || '#bfdbfe') + '" stroke="' + (stroke || BLUE) + '" stroke-width="3"/>' +
      '<ellipse cx="' + (cx - 11) + '" cy="' + (cy - 21) + '" rx="6" ry="8" fill="#fff" fill-opacity="0.6"/>' +
      '<text x="' + cx + '" y="' + (cy + 7) + '" text-anchor="middle" font-size="21" font-weight="800" fill="' + INK + '">' + pretty(formula) + '</text>';
  }
  var GAS_COLOR = { H2: ['#e0f2fe', '#0284c7'], CH4: ['#dcfce7', '#15803d'], N2: ['#dbeafe', '#1d4ed8'], O2: ['#fee2e2', RED], CO2: ['#e5e7eb', '#374151'] };
  /** Two-pan balance. tilt in degrees, positive = right pan lower. left(x, y) / right(x, y) draw what sits on each pan (y = pan top). hang = string length. */
  function balance(cx, pivotY, half, tilt, left, right, hang) {
    var t = tilt * Math.PI / 180, ca = Math.cos(t), sa = Math.sin(t);
    var L = { x: cx - half * ca, y: pivotY - half * sa }, R = { x: cx + half * ca, y: pivotY + half * sa }, HANG = hang || 62, s = '';
    s += '<path d="M' + cx + ',' + (pivotY + 4) + ' L' + (cx - 26) + ',' + (pivotY + 116) + ' L' + (cx + 26) + ',' + (pivotY + 116) + ' Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>';
    s += '<rect x="' + (cx - 60) + '" y="' + (pivotY + 116) + '" width="120" height="10" rx="4" fill="' + INK + '"/>';
    s += '<path d="M' + f1(L.x) + ',' + f1(L.y) + ' L' + f1(R.x) + ',' + f1(R.y) + '" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>';
    s += '<circle cx="' + cx + '" cy="' + pivotY + '" r="6" fill="' + INK + '"/>';
    [L, R].forEach(function (p, i) {
      var py = p.y + HANG;
      s += '<path d="M' + f1(p.x) + ',' + f1(p.y) + ' L' + f1(p.x - 40) + ',' + f1(py) + ' M' + f1(p.x) + ',' + f1(p.y) + ' L' + f1(p.x + 40) + ',' + f1(py) + '" stroke="' + MUTED + '" stroke-width="2"/>';
      s += '<path d="M' + f1(p.x - 48) + ',' + f1(py) + ' Q' + f1(p.x) + ',' + f1(py + 18) + ' ' + f1(p.x + 48) + ',' + f1(py) + ' Z" fill="#e2e8f0" stroke="' + INK + '" stroke-width="2.5"/>';
      s += (i === 0 ? left : right)(p.x, py);
    });
    return s;
  }
  /** Closed flask (round-bottomed, stoppered) standing on y = base, centred on cx. */
  function flask(cx, base, fill) {
    return '<path d="M' + (cx - 9) + ',' + (base - 92) + ' L' + (cx - 9) + ',' + (base - 64) + ' C' + (cx - 44) + ',' + (base - 56) + ' ' + (cx - 44) + ',' + base + ' ' + cx + ',' + base +
      ' C' + (cx + 44) + ',' + base + ' ' + (cx + 44) + ',' + (base - 56) + ' ' + (cx + 9) + ',' + (base - 64) + ' L' + (cx + 9) + ',' + (base - 92) + ' Z" fill="' + (fill || '#f0f9ff') + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<rect x="' + (cx - 11) + '" y="' + (base - 100) + '" width="22" height="12" rx="3" fill="#92400e"/>';
  }

  model.draw = { ball: ball, mol: mol, molAt: molAt, arrow: arrow, scale: scale, packet: packet, packets: packets, glass: glass, coal: coal,
    filings: filings, egg: egg, sack: sack, cube: cube, balloon: balloon, balance: balance, flask: flask, polar: polar, BALL: BALL, GAS_COLOR: GAS_COLOR };

  /* ------------------------------------------------------------------ widget */
  function moleScale(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi, T = S.t;
    var props = ctx.props || {};
    var st = { mode: props.mode === 'balloon' ? 'balloon' : 'scale', id: 'CaCO3', n: 1, gas: 'N2', seen: {}, from1: true, tried: {}, reported: {} };
    function markDone(id) {
      if (st.reported[id]) return;
      st.reported[id] = true;
      ctx.done(id);
    }
    KL.ui.addStyle('c8-mole', '.c8m .wk-seg button{min-height:46px;min-width:46px}.c8m-pane[hidden]{display:none}' +
      '.c8m .kl-svg{max-width:460px;display:block;margin:0 auto}.c8m .wk-controls{margin-top:.6rem}' +
      'html[data-lang="both"] .c8m svg text.reading.en{display:none}');
    var wrap = h('div.c8m');
    host.appendChild(wrap);

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': label.vi + ' / ' + label.en });
      var buttons = options.map(function (o) {   // built once, so the button in use keeps the keyboard focus
        var b = h('button', { type: 'button', 'data-value': String(o.value), onclick: function () { set(o.value); draw(); } }, bi(o.label));
        box.appendChild(b);
        return b;
      });
      function draw() { buttons.forEach(function (b, i) { b.setAttribute('aria-pressed', get() === options[i].value ? 'true' : 'false'); }); }
      draw();
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
    }
    function say(node, text) { KL.ui.clear(node).appendChild(bi(text)); }
    function val(node, text, role) { node.appendChild(bi(text, 'span', 'wk-value')); if (role) node.lastChild.setAttribute('data-role', role); }

    wrap.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn trò chơi', en: 'Choose a game' }, [
      { value: 'scale', label: { vi: 'Cân mol', en: 'Mole scale' } },
      { value: 'balloon', label: { vi: 'Bóng bay', en: 'Balloons' } }
    ], function () { return st.mode; }, function (v) { st.mode = v; show(false); }, 'mode')]));

    /* ---------- SCALE ---------- */
    var W = 400, H = 250, PLAT = 176;
    var scalePane = h('div.c8m-pane', { 'data-role': 'scale' });
    var sSvg = S.create(W, H, { alt: { vi: 'Cân điện tử với các gói chất, mỗi gói là 1 mol; bên phải là thể tích nếu chất là khí', en: 'An electronic scale with packets of a substance, each packet 1 mol; on the right, the volume if it is a gas' } });
    var sG = S.el('g');
    sSvg.appendChild(sG);
    var sRead = h('div.wk-readout', { 'data-role': 'readout' });
    var sMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    scalePane.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn chất', en: 'Choose a substance' }, SUBSTANCES.map(function (s) {
      return { value: s.id, label: { vi: pretty(s.id) + ' · ' + s.name.vi.toLowerCase(), en: pretty(s.id) + ' · ' + s.name.en.toLowerCase() } };
    }), function () { return st.id; }, function (v) { st.id = v; st.from1 = st.n === 1; renderScale(true); }, 'substance')]));
    scalePane.appendChild(h('div.wk-controls', null, [seg({ vi: 'Số mol', en: 'Number of moles' }, AMOUNTS.map(function (n) {
      return { value: n, label: { vi: num(n, 'vi') + ' mol', en: num(n, 'en') + ' mol' } };
    }), function () { return st.n; }, setAmount, 'amount')]));
    scalePane.appendChild(sSvg);
    scalePane.appendChild(sRead);
    scalePane.appendChild(sMsg);
    wrap.appendChild(scalePane);

    /** Task 'double': the same substance goes UP to 3 mol after it was shown at 1 mol; 3 down to 1, or a new substance, does not count. */
    function setAmount(v) {
      var up = v === 3 && st.n < 3 && st.from1;
      st.n = v;
      if (v === 1) st.from1 = true;
      renderScale(true);
      if (up) markDone('double');
    }
    function gasBoxes(n) {
      var full = Math.floor(n), half = n - full > 0 ? 1 : 0, k = full + half, s = '', B = k > 3 ? 36 : 46;
      for (var i = 0; i < k; i++) {
        var x = 305 + (i - (k - 1) / 2) * (B + 8) - B / 2, hh = i === full ? B / 2 : B;
        s += '<rect class="gas-box' + (i === full ? ' half' : '') + '" x="' + f1(x) + '" y="' + (PLAT - hh) + '" width="' + B + '" height="' + hh + '" rx="4" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2.5"/>';
        [[0.25, 0.3], [0.7, 0.25], [0.45, 0.7], [0.8, 0.75]].forEach(function (p) {
          if (hh === B || p[1] > 0.5) s += '<circle cx="' + f1(x + p[0] * B) + '" cy="' + f1(PLAT - hh + (hh === B ? p[1] : (p[1] - 0.5) * 2) * hh) + '" r="3" fill="' + BLUE + '"/>';
        });
      }
      return s;
    }
    function renderScale(fromUser) {
      var r = model.reading(st.id, st.n), s = substance(st.id);
      if (fromUser) st.seen[st.id + '@' + st.n] = true;
      var g = '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#f8fafc"/>' +
        '<line x1="210" y1="20" x2="210" y2="236" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 6"/>' +
        T(105, 30, 'Khối lượng', 'Mass', { size: 23, weight: 800, fill: INK }) +
        T(305, 30, 'Thể tích khí', 'Gas volume', { size: 23, weight: 800, fill: INK }) +
        scale(105, PLAT, { vi: num(r.m, 'vi') + ' g', en: num(r.m, 'en') + ' g' }, 160) +
        packets(105, PLAT, st.id, st.n);
      if (r.V != null) g += gasBoxes(st.n);
      else g += '<g data-role="no-gas-volume"><rect x="270" y="' + (PLAT - 60) + '" width="60" height="60" rx="4" fill="none" stroke="' + MUTED + '" stroke-width="2.5" stroke-dasharray="6 5"/>' +
        '<path d="M276,' + (PLAT - 54) + ' L324,' + (PLAT - 6) + ' M324,' + (PLAT - 54) + ' L276,' + (PLAT - 6) + '" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/></g>';
      sG.innerHTML = g;
      var pw = r.particle === 'atom' ? { vi: 'nguyên tử', en: 'atoms' } : r.particle === 'unit' ? { vi: 'hạt', en: 'particles' } : { vi: 'phân tử', en: 'molecules' };
      KL.ui.clear(sRead);
      val(sRead, { vi: 'M = ' + num(r.M, 'vi') + ' g/mol', en: 'M = ' + num(r.M, 'en') + ' g/mol' }, 'M');
      val(sRead, { vi: 'm = ' + num(st.n, 'vi') + ' × ' + num(r.M, 'vi') + ' = ' + num(r.m, 'vi') + ' g', en: 'm = ' + num(st.n, 'en') + ' × ' + num(r.M, 'en') + ' = ' + num(r.m, 'en') + ' g' }, 'm');
      val(sRead, { vi: 'Số ' + pw.vi + ' = ' + num(st.n, 'vi') + ' × 6,022 × 10²³ = ' + model.sci(st.n, 'vi'), en: 'Number of ' + pw.en + ' = ' + num(st.n, 'en') + ' × 6.022 × 10²³ = ' + model.sci(st.n, 'en') }, 'particles');
      if (r.V != null) val(sRead, { vi: 'V = ' + num(st.n, 'vi') + ' × 24,79 = ' + num(r.V, 'vi') + ' L', en: 'V = ' + num(st.n, 'en') + ' × 24.79 = ' + num(r.V, 'en') + ' L' }, 'V');
      else val(sRead, { vi: 'V: không dùng 24,79 L', en: 'V: 24.79 L does not apply' }, 'V');
      var m = { vi: num(st.n, 'vi') + ' mol ' + s.name.vi.toLowerCase() + ' nặng ' + num(r.m, 'vi') + ' g.', en: num(st.n, 'en') + ' mol of ' + s.name.en.toLowerCase() + ' weighs ' + num(r.m, 'en') + ' g.' };
      if (r.V != null) {
        m.vi += ' Ở điều kiện chuẩn (25 °C, 1 bar), lượng khí này chiếm ' + num(r.V, 'vi') + ' L. Chất khí nào cũng vậy nếu cùng số mol.';
        m.en += ' At standard conditions (25 °C, 1 bar) this gas takes up ' + num(r.V, 'en') + ' L. Any gas does, for the same number of moles.';
        if (s.flammable) { m.vi += ' Hình vẽ chỉ minh hoạ: khí này dễ cháy nổ, không tự làm thật.'; m.en += ' Drawing only: this gas catches fire easily; never try it for real.'; }
      } else if (st.id === 'H2O') {
        m.vi += ' Nước lỏng không dùng 24,79 L (chỉ cho chất khí ở 25 °C, 1 bar): 1 mol nước lỏng chỉ chiếm khoảng 18 mL.';
        m.en += ' Liquid water does not use 24.79 L (gases at 25 °C, 1 bar only): 1 mol of liquid water is only about 18 mL.';
      } else {
        m.vi += ' Đây là chất rắn, nên không dùng thể tích mol 24,79 L của chất khí ở 25 °C, 1 bar.';
        m.en += ' This is a solid, so the 24.79 L molar volume of gases at 25 °C, 1 bar does not apply.';
      }
      say(sMsg, m);
      if (fromUser) {
        if (st.seen['C@1'] && st.seen['H2O@1'] && st.seen['Fe@1']) markDone('one-mol');
        if (AMOUNTS.some(function (n) { return GASES.filter(function (gid) { return st.seen[gid + '@' + n]; }).length >= 2; })) markDone('gas');
      }
    }

    /* ---------- BALLOON ---------- */
    var bPane = h('div.c8m-pane', { 'data-role': 'balloon' });
    var bSvg = S.create(W, H, { alt: { vi: 'Một quả bóng bay trong phòng đầy không khí', en: 'A balloon in a room full of air' } });
    var bG = S.el('g');
    bSvg.appendChild(bG);
    var bRead = h('div.wk-readout', { 'data-role': 'breadout' });
    var bMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'bmsg' });
    bPane.appendChild(h('div.wk-controls', null, [seg({ vi: 'Khí trong bóng (chỉ là hình vẽ)', en: 'Gas in the balloon (a drawing only)' }, GASES.map(function (gid) {
      var s = substance(gid);
      return { value: gid, label: { vi: pretty(gid) + ' · ' + s.name.vi.toLowerCase().replace('khí ', ''), en: pretty(gid) + ' · ' + s.name.en.toLowerCase() } };
    }), function () { return st.gas; }, function (v) { st.gas = v; renderBalloon(true); }, 'gas')]));
    bPane.appendChild(bSvg);
    bPane.appendChild(bRead);
    bPane.appendChild(bMsg);
    wrap.appendChild(bPane);

    var CEIL = 24, FLOOR = 232;
    function renderBalloon(fromUser) {
      var gid = st.gas, s = substance(gid), M = molarMass(gid), d = M / AIR, fl = model.floatOf(gid), c = GAS_COLOR[gid];
      if (fromUser) st.tried[gid] = true;
      var cy = fl === 'up' ? CEIL + 40 : fl === 'down' ? FLOOR - 46 : 118;
      var g = '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="14" fill="#f8fafc"/>' +
        '<rect x="16" y="' + CEIL + '" width="368" height="' + (FLOOR - CEIL) + '" fill="#fff" stroke="#94a3b8" stroke-width="2"/>' +
        '<rect x="16" y="' + FLOOR + '" width="368" height="10" fill="#d6d3d1"/>';
      [[50, 60], [90, 140], [60, 200], [130, 90], [120, 190], [300, 70], [340, 150], [320, 210], [270, 120], [360, 100], [80, 100], [300, 190]].forEach(function (p) {
        g += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3" fill="#cbd5e1"/>';
      });
      g += '<g data-role="gas-balloon" data-float="' + fl + '">' + balloon(200, cy, gid, c[0], c[1], fl === 'down' ? -1 : fl === 'up' ? 60 : 50) + '</g>';
      if (fl === 'up') g += arrow(262, cy + 30, 262, cy - 20, '#15803d', 5);
      else if (fl === 'down') g += arrow(262, cy - 40, 262, cy + 10, RED, 5);
      else g += '<path d="M248,' + (cy - 4) + ' L280,' + (cy - 4) + ' M248,' + (cy + 6) + ' L280,' + (cy + 6) + '" stroke="' + MUTED + '" stroke-width="4" stroke-linecap="round"/>';
      bG.innerHTML = g;
      var dv = { vi: num(d, 'vi', 2), en: num(d, 'en', 2) }, eq = round(d, 2) === round(d, 6) ? ' = ' : ' ≈ ';
      KL.ui.clear(bRead);
      val(bRead, { vi: 'M = ' + num(M, 'vi') + ' g/mol', en: 'M = ' + num(M, 'en') + ' g/mol' }, 'M');
      val(bRead, { vi: 'Không khí: M ≈ 29 g/mol', en: 'Air: M ≈ 29 g/mol' }, 'air');
      val(bRead, { vi: 'd = ' + num(M, 'vi') + ' / 29' + eq + dv.vi, en: 'd = ' + num(M, 'en') + ' / 29' + eq + dv.en }, 'd');
      var m;
      if (fl === 'up') m = { vi: s.name.vi + ' nhẹ hơn không khí (d < 1) nên bóng bay lên trần.', en: s.name.en + ' is lighter than air (d < 1), so the balloon rises to the ceiling.' };
      else if (fl === 'down') m = { vi: s.name.vi + ' nặng hơn không khí (d > 1) nên bóng rơi xuống sàn.', en: s.name.en + ' is heavier than air (d > 1), so the balloon sinks to the floor.' };
      else m = { vi: s.name.vi + ' nặng gần bằng không khí (d ≈ ' + dv.vi + '), bóng gần như lơ lửng. Thật ra vỏ bóng có khối lượng nên bóng sẽ rơi từ từ.', en: s.name.en + ' weighs almost the same as air (d ≈ ' + dv.en + '), so the balloon nearly floats. In real life the rubber has mass, so it sinks slowly.' };
      if (s.flammable) { m.vi += ' Hình vẽ chỉ minh hoạ: khí này dễ cháy nổ, tuyệt đối không làm bóng thật.'; m.en += ' Drawing only: this gas can catch fire or explode; never make a real balloon with it.'; }
      say(bMsg, m);
      if (fromUser && st.tried.H2 && st.tried.CO2) markDone('balloon');
    }

    function show(fromUser) {
      scalePane.hidden = st.mode !== 'scale';
      bPane.hidden = st.mode !== 'balloon';
      if (st.mode === 'scale') renderScale(!!fromUser); else renderBalloon(!!fromUser);
    }
    show(false);
    return { destroy: function () {} };
  }
  moleScale.model = model;

  KL.registerWidget('c8-mole/mole-scale', moleScale);
})(typeof window !== 'undefined' ? window : globalThis);
