/* [Opus] c8-mole widgets: "c8-mole/mole-scale" (cân mol). Bản 8: bốn trò đoán trước rồi mới thấy kết quả.
 *
 * Mode "count": which side has more particles? Mode "mass": which side is heavier? Mode "gas": which gas takes more room?
 * Mode "balloon": does a balloon of this gas rise, float or sink in air (1 mol of gas against 29 g, 1 mol of air)?
 * Only the first guess of a case counts; a missed case waits until a NEW case is right the first time. NEED right first guesses tick the task.
 *
 * Pure model (no DOM): KL.widgets['c8-mole/mole-scale'].model
 *   parse(formula) -> { H: 2, O: 1 }   (copied from c8-reactions, not called across lessons)
 *   molarMass(formula) -> g/mol, from the atomic masses H 1, C 12, N 14, O 16, Na 23, S 32, Cl 35.5, Ca 40, Fe 56
 *   moles(m, M), mass(n, M), particles(n), particles23(n), gasVolume(n), molesFromVolume(V)
 *   relDensity(A, B), vsAir(A), floatOf(A) -> 'up' | 'about' | 'down'
 *   (M, A, B may be a formula string such as 'CO2' or a number in g/mol)
 *   reading(id, n) -> everything the scale mode shows; num(x, lang) -> '24,79' (vi) / '24.79' (en)
 * model.draw holds SVG STRING helpers (atom balls, scales, packets, balloons...) that lesson.js reuses so pictures match.
 * model.GAMES holds the cases of the four games (with .result, worked out from the numbers), model.marks the first-guess rule.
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
      readText(cx, top + 34.5, reading);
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

  /* ------------------------------------------------------------------ the four games */
  var NEED = 4, NB = '\u00a0';
  function q(vi, en) { return { vi: vi, en: en }; }
  /** Text in both languages: decimal comma in Vietnamese, a no-break space between a number and its unit. */
  function say(vi, en) {
    return q(vi.replace(/(\d)\.(\d)/g, '$1,$2').replace(/(\d) (?=(?:g|mL|L|mol|°C|bar)(?![\wÀ-ỹ]))/g, '$1' + NB), en);
  }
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
  function compare(a, b) { return Math.abs(a - b) < 1e-9 ? 'same' : a > b ? 'a' : 'b'; }

  /* a, b: one side each. n = mol, M = g/mol, t = the title over the picture, tag = what is written on one packet */
  function side(n, M, vi, en, tag) { return { n: n, M: M, t: q(vi.replace('.', ','), en), tag: tag }; }
  var WATER = q('H₂O', 'H₂O'), IRON = q('Fe', 'Fe'), COAL = q('C', 'C');
  var COUNT = [
    { id: 'water-sugar', name: q('Nước, đường', 'Water, sugar'), a: side(1, 18, '1 mol nước', '1 mol water', WATER), b: side(1, 342, '1 mol đường', '1 mol sugar', q('đường', 'sugar')), order: ['same', 'a', 'b'],
      say: say('A: 1 mol nước, nặng 18 g. B: 1 mol đường ăn, nặng 342 g.', 'A: 1 mol of water, 18 g. B: 1 mol of table sugar, 342 g.'),
      why: say('Mol là một gói đếm hạt. Cùng 1 gói thì cùng số hạt, dù đường nặng gấp 19 lần.', 'A mole is a packet for counting. One packet each means the same count, although the sugar is 19 times heavier.') },
    { id: 'coal-iron', name: q('Than, sắt', 'Charcoal, iron'), a: side(4, 12, '48 g than', '48 g charcoal', COAL), b: side(1, 56, '56 g sắt', '56 g iron', IRON), order: ['b', 'same', 'a'],
      say: say('A: 48 g than. B: 56 g sắt. 1 mol than nặng 12 g, 1 mol sắt nặng 56 g.', 'A: 48 g of charcoal. B: 56 g of iron. 1 mol of charcoal is 12 g, 1 mol of iron is 56 g.'),
      why: say('48 g than chia được 4 gói 12 g, còn 56 g sắt chỉ được 1 gói. Bên nhẹ hơn lại nhiều hạt hơn.', '48 g of charcoal makes 4 packets of 12 g, but 56 g of iron makes only 1. The lighter side has more particles.') },
    { id: 'iron-water', name: q('Sắt, nước', 'Iron, water'), a: side(1, 56, '1 mol sắt', '1 mol iron', IRON), b: side(1.5, 18, '1.5 mol nước', '1.5 mol water', WATER), order: ['a', 'same', 'b'],
      say: say('A: 1 mol sắt, nặng 56 g. B: 1.5 mol nước, nặng 27 g.', 'A: 1 mol of iron, 56 g. B: 1.5 mol of water, 27 g.'),
      why: say('Đếm hạt thì nhìn số mol: một gói rưỡi nhiều hơn một gói.', 'To compare counts, look at the moles: one and a half packets is more than one.') },
    { id: 'one-each', name: q('12 g và 18 g', '12 g and 18 g'), a: side(1, 12, '12 g than', '12 g charcoal', COAL), b: side(1, 18, '18 g nước', '18 g water', WATER), order: ['b', 'same', 'a'],
      say: say('A: 12 g than. B: 18 g nước. 1 mol than nặng 12 g, 1 mol nước nặng 18 g.', 'A: 12 g of charcoal. B: 18 g of water. 1 mol of charcoal is 12 g, 1 mol of water is 18 g.'),
      why: say('Bên nào cũng vừa đúng 1 mol.', 'Each side is exactly 1 mol.') },
    { id: 'four-three', name: q('4 mol, 3 mol', '4 mol, 3 mol'), a: side(4, 18, '4 mol nước', '4 mol water', WATER), b: side(3, 56, '3 mol sắt', '3 mol iron', IRON), order: ['same', 'a', 'b'],
      say: say('A: 4 mol nước, nặng 72 g. B: 3 mol sắt, nặng 168 g.', 'A: 4 mol of water, 72 g. B: 3 mol of iron, 168 g.'),
      why: say('Sắt nặng hơn nhiều, nhưng 4 gói vẫn nhiều hạt hơn 3 gói.', 'The iron is much heavier, but 4 packets still hold more particles than 3.') },
    { id: 'gold-water', name: q('Vàng, nước', 'Gold, water'), a: side(1, 197, '197 g vàng', '197 g gold', q('Au', 'Au')), b: side(3, 18, '54 g nước', '54 g water', WATER), order: ['b', 'a', 'same'],
      say: say('A: 197 g vàng. B: 54 g nước. 1 mol vàng nặng 197 g, 1 mol nước nặng 18 g.', 'A: 197 g of gold. B: 54 g of water. 1 mol of gold is 197 g, 1 mol of water is 18 g.'),
      why: say('Vàng chỉ có 1 gói. Nước có 3 gói, mỗi gói 18 g.', 'The gold is only 1 packet. The water is 3 packets of 18 g each.') }
  ];
  COUNT.forEach(function (c) { c.result = compare(c.a.n, c.b.n); });

  var SCALE = [
    { id: 'iron-water', name: q('Sắt, nước', 'Iron, water'), a: side(1, 56, '1 mol sắt', '1 mol iron', IRON), b: side(1, 18, '1 mol nước', '1 mol water', WATER), order: ['b', 'a', 'same'],
      say: say('A: 1 mol sắt. B: 1 mol nước. Một nguyên tử Fe nặng 56 amu, một phân tử H₂O nặng 18 amu.', 'A: 1 mol of iron. B: 1 mol of water. One Fe atom is 56 amu, one H₂O molecule is 18 amu.'),
      why: say('Hai bên cùng số hạt, mà mỗi hạt sắt nặng hơn.', 'Both sides have the same number of particles, and each iron particle is heavier.') },
    { id: 'water-stone', name: q('Nước, đá vôi', 'Water, limestone'), a: side(4, 18, '4 mol nước', '4 mol water', WATER), b: side(1, 100, '1 mol đá vôi', '1 mol limestone', q('CaCO₃', 'CaCO₃')), order: ['b', 'same', 'a'],
      say: say('A: 4 mol nước, mỗi mol 18 g. B: 1 mol đá vôi, mỗi mol 100 g.', 'A: 4 mol of water, 18 g each. B: 1 mol of limestone, 100 g each.'),
      why: say('4 gói nước mới được 72 g, chưa bằng 1 gói đá vôi.', '4 packets of water make only 72 g, less than 1 packet of limestone.') },
    { id: 'methane-coal', name: q('Methane, than', 'Methane, charcoal'), a: side(3, 16, '3 mol CH₄', '3 mol of CH₄', q('CH₄', 'CH₄')), b: side(4, 12, '4 mol than', '4 mol charcoal', COAL), order: ['same', 'b', 'a'],
      say: say('A: 3 mol khí CH₄, mỗi mol 16 g (cân đã trừ vỏ bình). B: 4 mol than, mỗi mol 12 g.', 'A: 3 mol of CH₄ gas, 16 g each (the scale leaves out the flask). B: 4 mol of charcoal, 12 g each.'),
      why: say('3 × 16 và 4 × 12 đều là 48 g. Nặng bằng nhau mà số hạt khác nhau.', '3 × 16 and 4 × 12 are both 48 g. The masses match but the counts differ.') },
    { id: 'water-iron', name: q('3 gói, 1 gói', '3 packets, 1 packet'), a: side(3, 18, '3 mol nước', '3 mol water', WATER), b: side(1, 56, '1 mol sắt', '1 mol iron', IRON), order: ['a', 'same', 'b'],
      say: say('A: 3 mol nước, mỗi mol 18 g. B: 1 mol sắt, mỗi mol 56 g.', 'A: 3 mol of water, 18 g each. B: 1 mol of iron, 56 g each.'),
      why: say('3 gói nước nặng 54 g, vẫn nhẹ hơn 1 gói sắt một chút.', '3 packets of water weigh 54 g, still a little less than 1 packet of iron.') },
    { id: 'sulfur-oxygen', name: q('Lưu huỳnh, oxygen', 'Sulfur, oxygen'), a: side(1, 32, '1 mol S', '1 mol of S', q('S', 'S')), b: side(1, 32, '1 mol O₂', '1 mol of O₂', q('O₂', 'O₂')), order: ['b', 'a', 'same'],
      say: say('A: 1 mol lưu huỳnh S. B: 1 mol khí O₂ (cân đã trừ vỏ bình). Nguyên tử S nặng 32 amu, nguyên tử O nặng 16 amu.', 'A: 1 mol of sulfur, S. B: 1 mol of O₂ gas (the scale leaves out the flask). An S atom is 32 amu, an O atom is 16 amu.'),
      why: say('Phân tử O₂ có hai nguyên tử O nên cũng nặng 32 amu.', 'An O₂ molecule has two O atoms, so it is 32 amu too.') },
    { id: 'iron-iron', name: q('Sắt, sắt', 'Iron, iron'), a: side(1.5, 56, '1.5 mol sắt', '1.5 mol iron', IRON), b: side(1, 56, '1 mol sắt', '1 mol iron', IRON), order: ['same', 'a', 'b'],
      say: say('A: 1.5 mol sắt. B: 1 mol sắt.', 'A: 1.5 mol of iron. B: 1 mol of iron.'),
      why: say('Cùng một chất thì số mol tăng bao nhiêu lần, khối lượng tăng bấy nhiêu lần.', 'For one substance, the mass grows as many times as the moles do.') }
  ];
  SCALE.forEach(function (c) { c.result = compare(round(c.a.n * c.a.M), round(c.b.n * c.b.M)); });

  /* V in litres; the hot gas: 24.79 L x (273 + 100) / (273 + 25) at the same pressure, about 31 L */
  function room(V, vi, en, shown) { return { V: V, t: q(vi, en), shown: shown }; }
  function litres(V) { return q(num(V, 'vi') + ' L', num(V, 'en') + ' L'); }
  var STD = say('Cả hai ở 25 °C, 1 bar. ', 'Both at 25 °C, 1 bar. ');
  var ROOM = [
    { id: 'light-heavy', name: q('H₂ và CO₂', 'H₂ and CO₂'), a: room(VM, '1 mol H₂', '1 mol of H₂'), b: room(VM, '1 mol CO₂', '1 mol of CO₂'), order: ['b', 'a', 'same'],
      say: say('A: 1 mol khí H₂, nặng 2 g. B: 1 mol khí CO₂, nặng 44 g.', 'A: 1 mol of H₂ gas, 2 g. B: 1 mol of CO₂ gas, 44 g.'), std: true,
      why: say('Phân tử khí ở rất xa nhau. Chỗ chiếm tuỳ vào số phân tử, gần như không tuỳ phân tử nặng hay nhẹ.', 'Gas molecules are very far apart. The room depends on how many there are, hardly at all on how heavy they are.') },
    { id: 'liquid-gas', name: q('Nước và N₂', 'Water and N₂'), a: room(0.018, 'nước lỏng', 'liquid water', q('18 mL', '18 mL')), b: room(VM, 'khí N₂', 'N₂ gas'), order: ['b', 'same', 'a'],
      say: say('A: 1 mol nước lỏng. B: 1 mol khí N₂.', 'A: 1 mol of liquid water. B: 1 mol of N₂ gas.'), std: true,
      why: say('Trong nước lỏng, các phân tử nằm sát nhau nên cả gói chỉ hơn một thìa canh.', 'In liquid water the molecules sit close together, so the whole packet is just over a tablespoon.') },
    { id: 'three-one', name: q('3 mol, 1 mol', '3 mol, 1 mol'), a: room(3 * VM, '3 mol H₂', '3 mol of H₂'), b: room(VM, '1 mol CO₂', '1 mol of CO₂'), order: ['a', 'b', 'same'],
      say: say('A: 3 mol khí H₂, nặng 6 g. B: 1 mol khí CO₂, nặng 44 g.', 'A: 3 mol of H₂ gas, 6 g. B: 1 mol of CO₂ gas, 44 g.'), std: true,
      why: say('H₂ nhẹ hơn nhưng nhiều phân tử gấp 3 lần, nên cần chỗ gấp 3 lần.', 'The H₂ is lighter but has 3 times as many molecules, so it needs 3 times the room.') },
    { id: 'grams', name: q('28 g và 32 g', '28 g and 32 g'), a: room(VM, '28 g N₂', '28 g of N₂'), b: room(VM, '32 g O₂', '32 g of O₂'), order: ['a', 'same', 'b'],
      say: say('A: 28 g khí N₂. B: 32 g khí O₂. 1 mol N₂ nặng 28 g, 1 mol O₂ nặng 32 g.', 'A: 28 g of N₂ gas. B: 32 g of O₂ gas. 1 mol of N₂ is 28 g, 1 mol of O₂ is 32 g.'), std: true,
      why: say('Bên nào cũng là 1 mol khí.', 'Each side is 1 mol of gas.') },
    { id: 'packets', name: q('44 g và 48 g', '44 g and 48 g'), a: room(VM, '44 g CO₂', '44 g of CO₂'), b: room(3 * VM, '48 g CH₄', '48 g of CH₄'), order: ['a', 'b', 'same'],
      say: say('A: 44 g khí CO₂. B: 48 g khí CH₄. 1 mol CO₂ nặng 44 g, 1 mol CH₄ nặng 16 g.', 'A: 44 g of CO₂ gas. B: 48 g of CH₄ gas. 1 mol of CO₂ is 44 g, 1 mol of CH₄ is 16 g.'), std: true,
      why: say('CO₂ là 1 gói, còn CH₄ là 3 gói 16 g.', 'The CO₂ is 1 packet, but the CH₄ is 3 packets of 16 g.') },
    { id: 'hot', name: q('Nóng và mát', 'Hot and cool'), a: room(round(VM * 373 / 298, 0), 'O₂ ở 100 °C', 'O₂ at 100 °C', q('≈ 31 L', '≈ 31 L')), b: room(VM, 'O₂ ở 25 °C', 'O₂ at 25 °C'), order: ['same', 'b', 'a'],
      say: say('A: 1 mol khí O₂ ở 100 °C. B: 1 mol khí O₂ ở 25 °C. Áp suất đều là 1 bar.', 'A: 1 mol of O₂ gas at 100 °C. B: 1 mol of O₂ gas at 25 °C. The pressure is 1 bar for both.'),
      why: say('Khí nóng nở ra. Vì vậy nói thể tích 1 mol khí thì phải kèm nhiệt độ và áp suất.', 'A gas expands when hot. So the volume of 1 mol of gas always goes with a temperature and a pressure.') }
  ];
  ROOM.forEach(function (c) { c.result = compare(c.a.V, c.b.V); if (c.std) c.say = q(STD.vi + c.say.vi, STD.en + c.say.en); });

  function gasCase(id, M, vi, en, order, fire, why) {
    var f = id === 'air' ? '' : pretty(id), who = id === 'air' ? q('không khí', 'air') : q('khí ' + f, f);
    return { id: id, M: M, f: f, fire: fire, name: q(vi, en), order: order, result: Math.abs(M - AIR) <= 1 ? 'about' : M < AIR ? 'up' : 'down',
      say: say('Bóng chứa ' + who.vi + ', 1 mol nặng ' + (id === 'air' ? 'khoảng ' : '') + M + ' g. 1 mol không khí bên ngoài nặng khoảng 29 g. Coi vỏ bóng không nặng gì, chênh 1 g thì coi như bằng.',
        'The balloon holds ' + who.en + ': 1 mol is ' + (id === 'air' ? 'about ' : '') + M + ' g. 1 mol of the air outside is about 29 g. Take the skin as weightless, and count a gap of 1 g as equal.'),
      why: why };
  }
  var FIRE = q(' Khí này dễ cháy nổ, tuyệt đối không làm bóng thật.', ' This gas can catch fire or explode: never make a real balloon with it.');
  var AIRY = [
    gasCase('H2', 2, 'H₂', 'H₂', ['up', 'about', 'down'], true, say('Cùng cỡ thì cùng số mol, mà mỗi mol H₂ nhẹ hơn không khí nhiều.', 'The same size means the same moles, and each mole of H₂ is far lighter than air.')),
    gasCase('CO2', 44, 'CO₂', 'CO₂', ['about', 'down', 'up'], false, say('Mỗi mol CO₂ nặng hơn một mol không khí.', 'Each mole of CO₂ is heavier than a mole of air.')),
    gasCase('air', 29, 'Không khí', 'Air', ['up', 'about', 'down'], false, say('Bên trong và bên ngoài nặng như nhau. Ngoài đời, vỏ bóng cũng nặng một chút nên bóng thổi bằng không khí rơi từ từ.', 'Inside and outside weigh the same. In real life the skin weighs a little, so a balloon filled with air sinks slowly.')),
    gasCase('CH4', 16, 'CH₄', 'CH₄', ['down', 'about', 'up'], true, say('Phân tử CH₄ có tới 5 nguyên tử, nhưng một mol vẫn nhẹ hơn không khí.', 'A CH₄ molecule has 5 atoms, yet a mole of it is still lighter than air.')),
    gasCase('O2', 32, 'O₂', 'O₂', ['about', 'up', 'down'], false, say('Mỗi mol O₂ nặng hơn một mol không khí vài gam, thế là đủ để chìm.', 'Each mole of O₂ is a few grams heavier than a mole of air, and that is enough to sink.')),
    gasCase('N2', 28, 'N₂', 'N₂', ['about', 'down', 'up'], false, say('Phần lớn không khí là N₂, nên hai bên nặng gần như nhau.', 'Most of the air is N₂, so the two weigh nearly the same.'))
  ];

  /* ------------------------------------------------------------------ pictures of the games (400 x 262) */
  var LEFT = 103, RIGHT = 297, BASE = 196;
  function txt(x, y, t, size, color) { return KL.svg.t(x, y, t.vi, t.en, { size: size || 22.5, weight: 700, fill: color || INK }); }
  function sheet(inner) { return '<rect width="400" height="262" rx="16" fill="#f8fafc"/>' + inner; }
  function heads(c) {
    return [['A', c.a, LEFT], ['B', c.b, RIGHT]].map(function (r) { return txt(r[2], 28, q(r[0], r[0]), 22, MUTED) + txt(r[2], 56, r[1].t); }).join('');
  }
  /** Packets of one side: one packet = 1 mol, a half packet = 0.5 mol, two in a row, standing on y = base. */
  function stack(cx, base, s) {
    var full = Math.floor(s.n), k = full + (s.n > full ? 1 : 0), out = '', i, row, inRow, hh, x, y;
    for (i = 0; i < k; i++) {
      row = Math.floor(i / 2); inRow = Math.min(2, k - row * 2); hh = i === full ? 28 : 50;
      x = cx + (i % 2 - (inRow - 1) / 2) * 88; y = base - row * 52 - hh;
      out += '<rect class="packet' + (i === full ? ' half' : '') + '" x="' + (x - 42) + '" y="' + y + '" width="84" height="' + hh + '" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>' +
        txt(x, y + (s.tag.vi === s.tag.en ? hh / 2 + 6 : 19.9), s.tag, 22, '#78350f');
    }
    return out;
  }
  function ground(cx) { return '<path d="M' + (cx - 88) + ',' + (BASE + 2) + ' H' + (cx + 88) + '" stroke="' + MUTED + '" stroke-width="4" stroke-linecap="round"/>'; }
  function unknown(x, y) { return txt(x, y, q('?', '?'), 34, '#7c3aed'); }
  function drawCount(c, open) {
    return sheet(heads(c) + [[c.a, LEFT], [c.b, RIGHT]].map(function (r) {
      return ground(r[1]) + (open ? stack(r[1], BASE, r[0]) + txt(r[1], 226, q(model.sci(r[0].n, 'vi'), model.sci(r[0].n, 'en')), 22.5, '#6d28d9') : sack(r[1], BASE, 110, 96) + unknown(r[1], 164));
    }).join(''));
  }
  function drawScale(c, open) {
    return sheet(heads(c) + [[c.a, LEFT], [c.b, RIGHT]].map(function (r) {
      var g = round(r[0].n * r[0].M);
      return stack(r[1], BASE, r[0]) + scale(r[1], BASE, open ? { vi: num(g, 'vi') + ' g', en: num(g, 'en') + ' g' } : '? g', 176);
    }).join(''));
  }
  /** Boxes drawn to scale: side = 54 px for 24.79 L, growing with the cube root of the volume. */
  function drawRoom(c, open) {
    return sheet(heads(c) + [[c.a, LEFT], [c.b, RIGHT]].map(function (r) {
      var sz = round(54 * Math.cbrt(r[0].V / VM), 1);
      return ground(r[1]) + (open ? cube(round(r[1] - sz * 0.675, 1), round(BASE - sz, 1), sz, sz < 10 ? BLUE : '', BLUE, 'room') + txt(r[1], 226, r[0].shown || litres(r[0].V), 22.5, '#1d4ed8') : unknown(r[1], 164));
    }).join(''));
  }
  function drawAiry(c, open) {
    var fl = open ? c.result : 'tied', cy = fl === 'up' ? 66 : fl === 'down' ? 186 : 118, col = GAS_COLOR[c.id] || ['#f1f5f9', '#475569'];
    var g = '<rect x="16" y="20" width="368" height="212" fill="#fff" stroke="#94a3b8" stroke-width="2"/><rect x="16" y="232" width="368" height="10" fill="#d6d3d1"/>';
    g += '<g data-role="gas-balloon" data-float="' + fl + '">' + balloon(90, cy, c.f, col[0], col[1], fl === 'down' ? -1 : fl === 'tied' ? 66 : 46) + '</g>';
    if (fl === 'tied') g += '<rect x="76" y="222" width="28" height="10" rx="2" fill="' + INK + '"/>' + unknown(268, 66);
    if (fl === 'up') g += arrow(140, 116, 140, 62, '#15803d', 5);
    if (fl === 'down') g += arrow(140, 132, 140, 186, RED, 5);
    if (fl === 'about') g += '<path d="M128,112 H152 M128,124 H152" stroke="' + MUTED + '" stroke-width="4" stroke-linecap="round"/>';
    g += txt(268, 112, c.f ? q(c.f + ': ' + c.M + ' g', c.f + ': ' + c.M + ' g') : q('trong: 29 g', 'inside: 29 g'), 22.5) + txt(268, 162, q('ngoài: 29 g', 'outside: 29 g'), 22.5, MUTED);
    return sheet(g);
  }

  var GAMES = {
    count: { task: 'one-mol', list: COUNT, draw: drawCount, tab: q('Đếm hạt', 'Count'), pickCase: q('Con chọn hai bên', 'Pick a pair'),
      ask: q('Bên nào nhiều hạt hơn?', 'Which side has more particles?'),
      labels: { a: q('A nhiều hạt hơn', 'A has more'), b: q('B nhiều hạt hơn', 'B has more'), same: q('Số hạt bằng nhau', 'The same number') },
      alt: q('Hai bên A và B; đoán xong mới hiện số gói, mỗi gói là 1 mol, và số hạt', 'Sides A and B; the packets, 1 mol each, and the number of particles show only after the guess') },
    mass: { task: 'double', list: SCALE, draw: drawScale, tab: q('Nặng nhẹ', 'Weigh'), pickCase: q('Con chọn hai bên', 'Pick a pair'),
      ask: q('Bên nào nặng hơn?', 'Which side is heavier?'),
      labels: { a: q('A nặng hơn', 'A is heavier'), b: q('B nặng hơn', 'B is heavier'), same: q('Nặng bằng nhau', 'The same mass') },
      alt: q('Hai cân A và B, mỗi gói trên cân là 1 mol; đoán xong mới hiện số gam', 'Scales A and B, each packet is 1 mol; the grams show only after the guess') },
    gas: { task: 'gas', list: ROOM, draw: drawRoom, tab: q('Chiếm chỗ', 'Room'), pickCase: q('Con chọn hai bên', 'Pick a pair'),
      ask: q('Bên nào chiếm thể tích lớn hơn?', 'Which side takes up more volume?'),
      labels: { a: q('A lớn hơn', 'A is bigger'), b: q('B lớn hơn', 'B is bigger'), same: q('Thể tích bằng nhau', 'The same volume') },
      alt: q('Hai bên A và B; đoán xong mới hiện hai khối thể tích vẽ theo tỉ lệ', 'Sides A and B; two boxes drawn to scale show the volumes only after the guess') },
    balloon: { task: 'balloon', list: AIRY, draw: drawAiry, tab: q('Bóng bay', 'Balloons'), pickCase: q('Khí trong bóng (chỉ là hình vẽ)', 'Gas in the balloon (a drawing only)'),
      ask: q('Thả dây thì bóng thế nào?', 'What happens when the string is let go?'),
      labels: { up: q('Bay lên trần', 'Rises to the ceiling'), about: q('Gần như lơ lửng', 'Nearly floats'), down: q('Chìm xuống sàn', 'Sinks to the floor') },
      alt: q('Một quả bóng buộc dây trong phòng; đoán xong mới thấy bóng bay lên, lơ lửng hay chìm', 'A tied balloon in a room; whether it rises, floats or sinks shows only after the guess') }
  };
  model.GAMES = GAMES; model.NEED = NEED; model.marks = marks;

  /* ------------------------------------------------------------------ widget */
  function moleScale(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, mode = 'count', redraw = [];
    KL.ui.addStyle('c8-mole', '.c8m .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8m .wk-seg{flex-wrap:wrap}.c8m .wk-seg button{min-height:46px;min-width:48px}.c8m .wk-group{margin-top:.6rem}' +
      'html[data-lang="both"] .c8m svg text.reading.en{display:none}');
    var wrap = h('div.c8m');
    host.appendChild(wrap);

    /** Buttons are built once and only updated, so the one in use keeps the keyboard focus. */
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
      function full(c) { var f = c.fire ? FIRE : q('', ''); return q(g.labels[c.result].vi + '. ' + c.why.vi + f.vi, g.labels[c.result].en + '. ' + c.why.en + f.en); }
      var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      var pic = KL.svg.create(400, 262, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', g.pickCase, g.list.map(function (_, i) { return i; }), function (i) {
          var c = g.list[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
          return { pressed: st.at === i, mark: m, label: q(c.name.vi + t, c.name.en + t) };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg(key + '-pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.labels[now().order[i]] }; }, function (i) {
          var c = now(), right = c.order[i] === c.result, res, f = full(c), tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = q('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? q(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
            : res.reopened ? q(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.') : q(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = q((right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en);
          if (b.count() >= NEED) ctx.done(g.task);
        }),
        msg]);
      wrap.appendChild(panel);
      var was = '';
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(q(c.say.vi + ' ' + g.ask.vi, c.say.en + ' ' + g.ask.en))); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', 'Guess first, then see the result. Right so far: ' + b.count() + '.')));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }
  moleScale.model = model;

  KL.registerWidget('c8-mole/mole-scale', moleScale);
})(typeof window !== 'undefined' ? window : globalThis);
