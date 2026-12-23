/* [Opus] b7-respiration widgets (KHTN 7, Bài 25–26): "b7-respiration/resp-lab".
 *
 * Two views, all buttons (no dragging):
 *   1. "jar":   a glass bell jar with a dish and a cup of limewater (as in the SGK practical, Bài 27).
 *               Choose what is in the dish (sprouting seeds / boiled seeds / nothing) and the lamp (on / off),
 *               then press "Chờ 1 giờ". Only living (sprouting) seeds respire, give out CO2 and turn the limewater cloudy,
 *               with the lamp on or off alike.
 *   2. "store": a store for farm produce (hạt lúa, khoai tây, rau cải bắp). Fresh produce: choose the temperature;
 *               rice grains: choose their water content (SGK Bảng 26.1: 11–12 %, 14–15 %, 30–35 %). Both: normal air or
 *               a sealed store with a lot of CO2. Read the respiration rate and how long the produce keeps (relative units).
 *
 * Pure model (no DOM, unit-tested): KL.widgets['b7-respiration/resp-lab'].model
 *   CONTENTS = ['sprouting', 'boiled', 'empty'], PRODUCTS, TEMPS = [-18, 1, 4, 10, 20, 30], WATERS, AIRS = ['air', 'co2']
 *   equation()            -> respiration: { reactants: ['glucose','oxygen'], products: ['carbon-dioxide','water','energy'], where: 'mitochondrion', text: Bi }
 *   photosynthesis()      -> { reactants: ['water','carbon-dioxide'], products: ['glucose','oxygen'], conditions: ['light','chlorophyll'], where: 'chloroplast', text: Bi }
 *   compare()             -> rows [{ key, photo: Bi, resp: Bi }] (where, when, who, takes in, gives out, energy)
 *   tempFactor(t)         -> relative; doubles every 10 °C up to 35 °C, then falls to 0 at 50 °C
 *   rate({temp, water, o2, co2})  -> relative respiration rate (20 °C, dry, normal O2 and CO2 = 1)
 *                            water: 'dry' 1 | 'damp' 4.5 | 'wet' 1000 | 'fresh' 1 (SGK Bảng 26.1 ratios); o2 'low' (< 5 %) x0.6; co2 'high' x0.5
 *   productRate(product, state)   -> rate of one product in the store (rice is kept at room temperature, 30 °C)
 *   problem(product, state)       -> null | 'frozen' (fresh, below 0 °C) | 'chill' (fresh, colder than its best temperature) | 'wet-seed'
 *   keepDays(product, state)      -> relative keeping time (0 when frozen); keepScore(product, state) -> 0..1 of the best setting
 *   rateWord(r), keepWord(score)  -> Bi
 *   limewater(contents, hours, light) -> cloudiness 0..3 (light makes no difference); makesCO2(contents) -> boolean
 *   jarSvg(o), storeSvg(o)  -> SVG markup strings (lesson.js uses jarSvg and model.draw so the pictures match the lab)
 * Picture classes (tests count them): "co2" one CO2 molecule (C between two O), "o2" one O2 molecule, "seed seed-<kind>" one seed,
 *   "speck" one speck of chalk in the limewater, "limewater" (data-level), "ice" one ice crystal, "mito" one mitochondrion,
 *   "chip chip-<key>" one substance label (glucose, o2, co2, water, atp).
 * Simplifications (said in the lesson's "model" callout): numbers are relative units, not measurements; only the factors in
 * the SGK are modelled; real stores also control humidity.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* ---------------------------------------------------------------- data */
  var CONTENTS = ['sprouting', 'boiled', 'empty'];
  var CONTENT_NAME = {
    sprouting: { vi: 'hạt đang nảy mầm', en: 'sprouting seeds' },
    boiled: { vi: 'hạt đã luộc chín', en: 'boiled seeds' },
    empty: { vi: 'không có hạt', en: 'no seeds' }
  };
  var PRODUCTS = {
    rice: { kind: 'seed', factor: 1, roomTemp: 30, name: { vi: 'hạt lúa', en: 'rice grains' } },
    potato: { kind: 'fresh', factor: 8, best: 4, name: { vi: 'khoai tây', en: 'potatoes' } },
    cabbage: { kind: 'fresh', factor: 20, best: 1, name: { vi: 'rau cải bắp', en: 'cabbage' } }
  };
  var PRODUCT_IDS = ['rice', 'potato', 'cabbage'];
  var TEMPS = [-18, 1, 4, 10, 20, 30];
  var WATERS = {   // SGK Bảng 26.1: rice and wheat grains, respiration at 11–12 % water = 1; 14–15 % = 4 to 5 times; 30–35 % = thousands of times
    dry: { factor: 1, label: { vi: '11–12% nước', en: '11–12% water' } },
    damp: { factor: 4.5, label: { vi: '14–15% nước', en: '14–15% water' } },
    wet: { factor: 1000, label: { vi: '30–35% nước', en: '30–35% water' } },
    fresh: { factor: 1, label: { vi: 'tươi', en: 'fresh' } }
  };
  var WATER_IDS = ['dry', 'damp', 'wet'];
  var AIRS = ['air', 'co2'];
  var AIR_NAME = { air: { vi: 'không khí thường', en: 'normal air' }, co2: { vi: 'kho kín, nhiều CO₂', en: 'sealed store, lots of CO₂' } };

  /* ---------------------------------------------------------------- drawing (strings, no DOM) */
  var INK = '#1e293b', MUTED = '#64748b', GLASS = '#64748b';
  var CHIP = {
    glucose: { label: 'Glucose', fill: '#ffedd5', stroke: '#c2410c', ink: '#9a3412' },
    o2: { label: 'O₂', fill: '#dbeafe', stroke: '#2563eb', ink: '#1e40af' },
    co2: { label: 'CO₂', fill: '#e2e8f0', stroke: '#475569', ink: '#1e293b' },
    water: { label: 'H₂O', fill: '#cffafe', stroke: '#0891b2', ink: '#155e75' },
    atp: { label: 'ATP', fill: '#fef08a', stroke: '#ca8a04', ink: '#854d0e' }
  };
  function n1(v) { return +(+v).toFixed(1); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  /** bilingual label, like KL.svg.t but the English is at least 18 (own copy so the model needs no DOM helpers) */
  function T(x, y, vi, en, size, fill, anchor, weight) {
    var a = ' x="' + x + '" text-anchor="' + (anchor || 'middle') + '" fill="' + (fill || INK) + '" font-weight="' + (weight || 800) + '"';
    var out = '<g class="bi-svg"><text' + (en && en !== vi ? ' class="vi"' : '') + a + ' y="' + y + '" font-size="' + size + '">' + esc(vi) + '</text>';
    if (en && en !== vi) out += '<text class="en"' + a + ' y="' + (y + Math.ceil(size * 1.1)) + '" font-size="' + Math.max(18, Math.round(size * 0.8)) + '">' + esc(en) + '</text>';
    return out + '</g>';
  }
  /** straight arrow with a filled head ending at (x2, y2) */
  function arrow(x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 13, hw = 7.5, bx = x2 - L * Math.cos(a), by = y2 - L * Math.sin(a), px = -Math.sin(a) * hw, py = Math.cos(a) * hw;
    return '<line x1="' + n1(x1) + '" y1="' + n1(y1) + '" x2="' + n1(bx) + '" y2="' + n1(by) + '" stroke="' + color + '" stroke-width="' + (w || 5) + '" stroke-linecap="round"/>' +
      '<path d="M' + n1(x2) + ',' + n1(y2) + ' L' + n1(bx + px) + ',' + n1(by + py) + ' L' + n1(bx - px) + ',' + n1(by - py) + ' Z" fill="' + color + '"/>';
  }
  /** a rounded label for one substance, centred on (x, y). size = font size (default 18). */
  function chip(x, y, key, size) {
    var c = CHIP[key], s = Math.max(18, size || 18), w = Math.round(c.label.length * s * 0.62 + s * 1.1), h = Math.round(s * 1.75);
    return '<g class="chip chip-' + key + '"><rect x="' + n1(x - w / 2) + '" y="' + n1(y - h / 2) + '" width="' + w + '" height="' + h + '" rx="' + n1(h / 2) +
      '" fill="' + c.fill + '" stroke="' + c.stroke + '" stroke-width="2.5"/>' +
      '<text x="' + x + '" y="' + n1(y + s * 0.36) + '" text-anchor="middle" font-size="' + s + '" font-weight="800" fill="' + c.ink + '">' + c.label + '</text></g>';
  }
  function chipWidth(key, size) { var s = Math.max(18, size || 18); return Math.round(CHIP[key].label.length * s * 0.62 + s * 1.1); }
  /** a mitochondrion: bean-shaped, folded inner membrane. w x h, centred on (cx, cy) */
  function mito(cx, cy, w, h) {
    var rx = w / 2, ry = h / 2, s = '<g class="mito">';
    s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="#fdba74" stroke="#c2410c" stroke-width="3"/>';
    s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + n1(rx - 6) + '" ry="' + n1(ry - 5) + '" fill="#fed7aa"/>';
    var n = Math.max(3, Math.round(w / 22)), d = 'M' + n1(cx - rx + 10) + ',' + cy;
    for (var i = 0; i < n; i++) {
      var x0 = cx - rx + 10 + i * (w - 20) / n, x1 = x0 + (w - 20) / n, up = i % 2 ? 1 : -1;
      d += ' C' + n1(x0 + (x1 - x0) * 0.2) + ',' + n1(cy + up * (ry - 7)) + ' ' + n1(x0 + (x1 - x0) * 0.8) + ',' + n1(cy + up * (ry - 7)) + ' ' + n1(x1) + ',' + cy;
    }
    return s + '<path d="' + d + '" fill="none" stroke="#c2410c" stroke-width="2.5" stroke-linecap="round"/></g>';
  }
  /** molecules drawn as balls: O red, C dark grey */
  function o2Mol(x, y) {
    return '<g class="o2"><circle cx="' + n1(x - 5) + '" cy="' + n1(y) + '" r="6" fill="#ef4444" stroke="#991b1b" stroke-width="1.5"/>' +
      '<circle cx="' + n1(x + 5) + '" cy="' + n1(y) + '" r="6" fill="#ef4444" stroke="#991b1b" stroke-width="1.5"/></g>';
  }
  function co2Mol(x, y) {
    return '<g class="co2"><circle cx="' + n1(x - 10) + '" cy="' + n1(y) + '" r="5.5" fill="#ef4444" stroke="#991b1b" stroke-width="1.5"/>' +
      '<circle cx="' + n1(x + 10) + '" cy="' + n1(y) + '" r="5.5" fill="#ef4444" stroke="#991b1b" stroke-width="1.5"/>' +
      '<circle cx="' + n1(x) + '" cy="' + n1(y) + '" r="7" fill="#334155" stroke="#0f172a" stroke-width="1.5"/></g>';
  }
  /** a mung bean; kind 'sprouting' (green, white root), 'boiled' (pale, split), 'dry' (green, no root) */
  function seed(x, y, kind, rot) {
    var s = '<g class="seed seed-' + kind + '" transform="rotate(' + (rot || 0) + ' ' + n1(x) + ' ' + n1(y) + ')">';
    if (kind === 'sprouting') s += '<path d="M' + n1(x + 8) + ',' + n1(y + 1) + ' q7,1 9,7 q1,4 5,4" fill="none" stroke="#f8fafc" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M' + n1(x + 8) + ',' + n1(y + 1) + ' q7,1 9,7 q1,4 5,4" fill="none" stroke="#a8a29e" stroke-width="1" stroke-linecap="round"/>';
    var fill = kind === 'boiled' ? '#d6c48a' : '#4d7c0f', line = kind === 'boiled' ? '#a16207' : '#365314';
    s += '<ellipse cx="' + n1(x) + '" cy="' + n1(y) + '" rx="9" ry="6.5" fill="' + fill + '" stroke="' + line + '" stroke-width="1.5"/>';
    if (kind === 'boiled') s += '<path d="M' + n1(x - 7) + ',' + n1(y) + ' L' + n1(x + 7) + ',' + n1(y) + '" stroke="' + line + '" stroke-width="1.5"/>';
    else s += '<ellipse cx="' + n1(x - 3) + '" cy="' + n1(y - 2) + '" rx="3" ry="1.6" fill="#a3e635" opacity="0.7"/>';
    return s + '</g>';
  }
  function sun(x, y, r) {
    var s = '<g class="sun">';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      s += '<line x1="' + n1(x + Math.cos(a) * (r + 4)) + '" y1="' + n1(y + Math.sin(a) * (r + 4)) + '" x2="' + n1(x + Math.cos(a) * (r + 11)) + '" y2="' + n1(y + Math.sin(a) * (r + 11)) + '" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>';
    }
    return s + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fbbf24" stroke="#f59e0b" stroke-width="3"/></g>';
  }
  function moon(x, y, r, bg) {
    return '<g class="moon"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fde68a" stroke="#ca8a04" stroke-width="2"/>' +
      '<circle cx="' + n1(x + r * 0.5) + '" cy="' + n1(y - r * 0.3) + '" r="' + n1(r * 0.85) + '" fill="' + (bg || '#1e293b') + '"/></g>';
  }
  /** one ice crystal (six arms) */
  function ice(x, y, r) {
    var s = '<g class="ice" stroke="#0369a1" stroke-width="2.5" stroke-linecap="round">';
    for (var i = 0; i < 3; i++) {
      var a = i * Math.PI / 3 + Math.PI / 6, dx = Math.cos(a) * r, dy = Math.sin(a) * r;
      s += '<line x1="' + n1(x - dx) + '" y1="' + n1(y - dy) + '" x2="' + n1(x + dx) + '" y2="' + n1(y + dy) + '"/>';
    }
    return s + '</g>';
  }
  function flame(x, y, k) {
    k = k || 1;
    return '<path d="M' + x + ',' + y + ' C' + n1(x - 14 * k) + ',' + n1(y - 10 * k) + ' ' + n1(x - 9 * k) + ',' + n1(y - 26 * k) + ' ' + x + ',' + n1(y - 36 * k) +
      ' C' + n1(x + 9 * k) + ',' + n1(y - 26 * k) + ' ' + n1(x + 14 * k) + ',' + n1(y - 10 * k) + ' ' + x + ',' + y + ' Z" fill="#f97316" stroke="#c2410c" stroke-width="2"/>' +
      '<path d="M' + x + ',' + n1(y - 2) + ' C' + n1(x - 6 * k) + ',' + n1(y - 9 * k) + ' ' + n1(x - 4 * k) + ',' + n1(y - 16 * k) + ' ' + x + ',' + n1(y - 21 * k) +
      ' C' + n1(x + 4 * k) + ',' + n1(y - 16 * k) + ' ' + n1(x + 6 * k) + ',' + n1(y - 9 * k) + ' ' + x + ',' + n1(y - 2) + ' Z" fill="#fde047"/>';
  }
  /** a potato (wilted: wrinkles and sprouts) */
  function potato(cx, cy, k, wilted, tint) {
    k = k || 1;
    var s = '<g class="potato">';
    s += '<path d="M' + n1(cx - 34 * k) + ',' + n1(cy) + ' C' + n1(cx - 36 * k) + ',' + n1(cy - 24 * k) + ' ' + n1(cx + 10 * k) + ',' + n1(cy - 30 * k) + ' ' + n1(cx + 32 * k) + ',' + n1(cy - 14 * k) +
      ' C' + n1(cx + 46 * k) + ',' + n1(cy - 2 * k) + ' ' + n1(cx + 30 * k) + ',' + n1(cy + 24 * k) + ' ' + n1(cx) + ',' + n1(cy + 22 * k) + ' C' + n1(cx - 22 * k) + ',' + n1(cy + 21 * k) + ' ' + n1(cx - 33 * k) + ',' + n1(cy + 14 * k) + ' ' + n1(cx - 34 * k) + ',' + n1(cy) +
      ' Z" fill="' + (tint || (wilted ? '#c8a165' : '#e0b96b')) + '" stroke="#92400e" stroke-width="2.5"/>';
    [[-14, -8], [8, -12], [18, 6], [-6, 8]].forEach(function (p) { s += '<circle cx="' + n1(cx + p[0] * k) + '" cy="' + n1(cy + p[1] * k) + '" r="' + n1(2 * k) + '" fill="#92400e"/>'; });
    if (wilted) {
      s += '<path d="M' + n1(cx - 20 * k) + ',' + n1(cy + 2 * k) + ' q6,-4 12,0 M' + n1(cx + 4 * k) + ',' + n1(cy + 12 * k) + ' q6,-4 12,0" fill="none" stroke="#78350f" stroke-width="2"/>';
      s += '<path d="M' + n1(cx + 8 * k) + ',' + n1(cy - 13 * k) + ' q2,-12 10,-16 M' + n1(cx - 14 * k) + ',' + n1(cy - 9 * k) + ' q-4,-10 -12,-12" fill="none" stroke="#65a30d" stroke-width="3.5" stroke-linecap="round"/>';
    }
    return s + '</g>';
  }
  /** a head of cabbage (wilted: yellow-brown, drooping outer leaves) */
  function cabbage(cx, cy, k, wilted, tint) {
    k = k || 1;
    var outer = tint || (wilted ? '#bef264' : '#4ade80'), inner = tint ? '#bae6fd' : (wilted ? '#d9f99d' : '#bbf7d0'), line = wilted ? '#65a30d' : '#15803d';
    var s = '<g class="cabbage">';
    if (wilted) s += '<path d="M' + n1(cx - 38 * k) + ',' + n1(cy + 2 * k) + ' q-14,18 -4,30 q14,-4 22,-14 Z M' + n1(cx + 38 * k) + ',' + n1(cy + 2 * k) + ' q14,18 4,30 q-14,-4 -22,-14 Z" fill="#d9b44a" stroke="#a16207" stroke-width="2"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + n1(38 * k) + '" fill="' + outer + '" stroke="' + line + '" stroke-width="2.5"/>';
    s += '<circle cx="' + n1(cx + 4 * k) + '" cy="' + n1(cy - 2 * k) + '" r="' + n1(24 * k) + '" fill="' + inner + '" stroke="' + line + '" stroke-width="2"/>';
    s += '<path d="M' + n1(cx - 20 * k) + ',' + n1(cy + 26 * k) + ' Q' + n1(cx) + ',' + n1(cy) + ' ' + n1(cx - 4 * k) + ',' + n1(cy - 30 * k) + ' M' + n1(cx + 22 * k) + ',' + n1(cy + 24 * k) + ' Q' + n1(cx + 10 * k) + ',' + n1(cy + 4 * k) + ' ' + n1(cx + 16 * k) + ',' + n1(cy - 22 * k) +
      '" fill="none" stroke="' + line + '" stroke-width="2"/>';
    if (wilted) [[-18, -10], [14, 14], [-4, 20]].forEach(function (p) { s += '<circle cx="' + n1(cx + p[0] * k) + '" cy="' + n1(cy + p[1] * k) + '" r="' + n1(4 * k) + '" fill="#a16207" opacity="0.7"/>'; });
    return s + '</g>';
  }
  /** a heap of rice grains (n grains) on a mat; wet: some grains sprout and grey mould spots appear */
  function rice(cx, cy, k, wet) {
    k = k || 1;
    var s = '<g class="rice"><ellipse cx="' + cx + '" cy="' + n1(cy + 26 * k) + '" rx="' + n1(62 * k) + '" ry="' + n1(9 * k) + '" fill="#d6d3d1"/>';
    s += '<path d="M' + n1(cx - 58 * k) + ',' + n1(cy + 26 * k) + ' Q' + n1(cx) + ',' + n1(cy - 44 * k) + ' ' + n1(cx + 58 * k) + ',' + n1(cy + 26 * k) + ' Z" fill="' + (wet ? '#d4b46a' : '#eab308') + '" stroke="#a16207" stroke-width="2"/>';
    for (var i = 0; i < 16; i++) {
      var gx = cx + (((i * 37) % 80) - 40) * k, gy = cy + (4 + ((i * 23) % 20)) * k - Math.max(0, 30 - Math.abs(gx - cx) / k) * 0.5 * k;
      s += '<ellipse cx="' + n1(gx) + '" cy="' + n1(gy) + '" rx="' + n1(4.5 * k) + '" ry="' + n1(2.2 * k) + '" fill="#fde047" stroke="#a16207" stroke-width="1" transform="rotate(' + ((i * 47) % 180) + ' ' + n1(gx) + ' ' + n1(gy) + ')"/>';
    }
    if (wet) {
      [[-24, -2], [10, -12], [30, 8]].forEach(function (p) { s += '<path d="M' + n1(cx + p[0] * k) + ',' + n1(cy + p[1] * k) + ' q4,-12 12,-14" fill="none" stroke="#f8fafc" stroke-width="3" stroke-linecap="round"/><path d="M' + n1(cx + p[0] * k) + ',' + n1(cy + p[1] * k) + ' q4,-12 12,-14" fill="none" stroke="#84cc16" stroke-width="1.5" stroke-linecap="round"/>'; });
      [[-8, 6], [18, 14], [-34, 16], [40, 18]].forEach(function (p) { s += '<circle cx="' + n1(cx + p[0] * k) + '" cy="' + n1(cy + p[1] * k) + '" r="' + n1(4 * k) + '" fill="#64748b" opacity="0.75"/>'; });
    }
    return s + '</g>';
  }
  /** thermometer: tube from y0 to y1 (bulb under y1), scale -20..40 °C */
  function thermometer(x, y0, y1, t) {
    var frac = Math.max(0, Math.min(1, (t + 20) / 60)), top = y1 - frac * (y1 - y0), col = t < 0 ? '#2563eb' : '#dc2626';
    var zero = y1 - (20 / 60) * (y1 - y0);
    return '<g class="thermo" data-temp="' + t + '"><rect x="' + (x - 9) + '" y="' + (y0 - 9) + '" width="18" height="' + (y1 - y0 + 18) + '" rx="9" fill="#fff" stroke="#475569" stroke-width="2.5"/>' +
      '<rect x="' + (x - 4) + '" y="' + n1(top) + '" width="8" height="' + n1(y1 - top + 8) + '" fill="' + col + '"/>' +
      '<circle cx="' + x + '" cy="' + (y1 + 16) + '" r="14" fill="' + col + '" stroke="#475569" stroke-width="2.5"/>' +
      '<line x1="' + (x + 9) + '" y1="' + n1(zero) + '" x2="' + (x + 18) + '" y2="' + n1(zero) + '" stroke="#475569" stroke-width="2.5"/>' +
      '<text x="' + (x + 22) + '" y="' + n1(zero + 6) + '" font-size="18" font-weight="700" fill="' + MUTED + '">0 °C</text></g>';
  }

  /* ---------- the bell jar, viewBox 0 0 400 320 ----------
   * Lamp top left (40, 44). Glass bell x 70..330, top y 56, on a plate y 250..262.
   * Dish with wet cotton centred (150, 240); cup of limewater x 238..304, liquid y 196..246.
   * CO2 molecules drift from the dish to the cup (2 per hour). Labels under the plate at y 288 (vi) / 308 (en). */
  var CO2_PATH = [[138, 206], [168, 186], [150, 160], [186, 146], [214, 166], [200, 120]];
  var LIME = ['#bfdbfe', '#dbe4ee', '#e5e7eb', '#f1f5f9'];
  function jarInner(o) {
    o = o || {};
    var contents = o.contents || 'sprouting', hours = Math.max(0, Math.min(3, o.hours || 0)), on = o.light !== 'off';
    var level = model.limewater(contents, hours, o.light), s = '';
    s += '<rect width="400" height="320" rx="16" fill="' + (on ? '#f8fafc' : '#cbd5e1') + '"/>';
    /* lamp */
    if (on) s += sun(40, 44, 15); else s += moon(40, 44, 16, '#cbd5e1');
    /* plate and bell */
    s += '<rect x="52" y="250" width="296" height="12" rx="4" fill="#94a3b8" stroke="#475569" stroke-width="2"/>';
    s += '<path d="M72,250 L72,116 Q72,56 132,56 L268,56 Q328,56 328,116 L328,250 Z" fill="#e0f2fe" fill-opacity="0.45"/>';
    s += '<rect x="186" y="40" width="28" height="18" rx="6" fill="#cbd5e1" stroke="' + GLASS + '" stroke-width="3"/>';
    /* dish with wet cotton and seeds */
    s += '<ellipse cx="150" cy="242" rx="58" ry="11" fill="#e2e8f0" stroke="#64748b" stroke-width="2.5"/>';
    s += '<ellipse cx="150" cy="238" rx="50" ry="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>';
    if (contents !== 'empty') {
      var kind = contents === 'boiled' ? 'boiled' : 'sprouting';
      [[112, 236, -10], [132, 232, 20], [152, 237, -30], [172, 232, 10], [190, 236, 35], [124, 241, 5], [164, 242, -15]].forEach(function (p) { s += seed(p[0], p[1], kind, p[2]); });
    }
    /* CO2 drifting to the cup */
    var nCo2 = model.makesCO2(contents) ? Math.min(CO2_PATH.length, hours * 2) : 0;
    for (var i = 0; i < nCo2; i++) s += co2Mol(CO2_PATH[i][0], CO2_PATH[i][1]);
    /* cup of limewater */
    s += '<path class="limewater" data-level="' + level + '" d="M241,198 L301,198 L297,246 L245,246 Z" fill="' + LIME[level] + '"/>';
    for (var k = 0; k < level * 5; k++) s += '<circle class="speck" cx="' + (250 + (k * 13) % 44) + '" cy="' + (206 + ((k * 7) % 5) * 8) + '" r="2.6" fill="#94a3b8"/>';
    s += '<path d="M236,182 L241,248 L301,248 L306,182" fill="none" stroke="' + GLASS + '" stroke-width="3.5" stroke-linejoin="round"/>';
    s += '<line x1="241" y1="198" x2="301" y2="198" stroke="#60a5fa" stroke-width="2"/>';
    if (o.question) s += '<text x="271" y="176" text-anchor="middle" font-size="30" font-weight="800" fill="#dc2626">?</text>';
    /* bell outline on top */
    s += '<path d="M72,250 L72,116 Q72,56 132,56 L268,56 Q328,56 328,116 L328,250" fill="none" stroke="' + GLASS + '" stroke-width="4" stroke-linejoin="round"/>';
    s += '<path d="M88,230 L88,122 Q88,80 120,72" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.8"/>';
    /* labels */
    if (!o.noLabels) {
      s += T(124, 288, CONTENT_NAME[contents].vi, CONTENT_NAME[contents].en, 18, INK);
      s += T(294, 288, 'nước vôi trong', 'limewater', 18, '#1d4ed8');
      s += T(366, 32, hours + ' giờ', hours + ' h', 18, INK);
    }
    return s;
  }
  function jarSvg(o) { return '<svg viewBox="0 0 400 320" xmlns="http://www.w3.org/2000/svg">' + jarInner(o) + '</svg>'; }

  /* ---------- the store, viewBox 0 0 400 270 ----------
   * Left: a fridge (fresh produce) or a grain bin (rice) x 24..236, y 22..212, the produce centred (130, 128).
   * Right: thermometer x 300 (fresh) or a water drop with the grain water content (rice). Labels under, y 244 / 264. */
  function storeInner(o) {
    o = o || {};
    var pid = o.product || 'cabbage', p = PRODUCTS[pid], st = { temp: o.temp, water: o.water, co2: o.air === 'co2' ? 'high' : 'normal' };
    var prob = model.problem(pid, st), score = model.keepScore(pid, st), s = '';
    s += '<rect width="400" height="270" rx="16" fill="#f8fafc"/>';
    if (p.kind === 'fresh') {
      s += '<rect x="24" y="22" width="212" height="190" rx="14" fill="#f1f5f9" stroke="#475569" stroke-width="3"/>';
      s += '<rect x="36" y="34" width="188" height="166" rx="8" fill="' + (st.temp < 0 ? '#e0f2fe' : '#ffffff') + '" stroke="#94a3b8" stroke-width="2"/>';
      s += '<line x1="36" y1="176" x2="224" y2="176" stroke="#94a3b8" stroke-width="2"/>';
    } else {
      s += '<path d="M44,52 L216,52 L206,212 L54,212 Z" fill="#fef3c7" stroke="#92400e" stroke-width="3" stroke-linejoin="round"/>';
      s += '<rect x="36" y="40" width="188" height="14" rx="6" fill="#d97706" stroke="#92400e" stroke-width="2.5"/>';
    }
    var wilted = score < 0.1;
    if (pid === 'cabbage') s += cabbage(130, 122, 1.2, wilted && !prob, prob === 'frozen' ? '#93c5fd' : null);
    else if (pid === 'potato') s += potato(130, 128, 1.5, wilted && !prob, prob === 'frozen' ? '#93c5fd' : null);
    else s += rice(130, 134, 1.25, o.water === 'wet');
    if (prob === 'frozen') [[70, 70], [190, 70], [62, 156], [196, 150], [130, 64], [100, 168]].forEach(function (q) { s += ice(q[0], q[1], 10); });
    if (o.air === 'co2') [[60, 196], [116, 196], [172, 196]].forEach(function (q) { s += co2Mol(q[0], p.kind === 'fresh' ? q[1] - 8 : q[1] - 4); });
    if (p.kind === 'fresh') {
      s += thermometer(312, 44, 168, st.temp);
      var tl = (st.temp < 0 ? '−' + (-st.temp) : st.temp) + ' °C';
      s += T(312, 244, tl, tl, 22, st.temp < 0 ? '#1d4ed8' : '#b91c1c');
    } else {
      s += '<path d="M314,52 C334,80 346,96 346,116 A32,32 0 0 1 282,116 C282,96 294,80 314,52 Z" fill="#7dd3fc" stroke="#0369a1" stroke-width="3"/>';
      var w = WATERS[o.water || 'dry'];
      s += T(314, 186, w.label.vi.replace(' nước', ''), w.label.en.replace(' water', ''), 22, '#0369a1');
      s += T(314, 244, 'nước trong hạt', 'water in grains', 18, '#0369a1');
    }
    s += T(130, 244, p.name.vi, p.name.en, 18, INK);
    return s;
  }
  function storeSvg(o) { return '<svg viewBox="0 0 400 270" xmlns="http://www.w3.org/2000/svg">' + storeInner(o) + '</svg>'; }

  /* ---------------------------------------------------------------- model */
  function tempFactor(t) {
    if (t <= 35) return Math.pow(2, (t - 20) / 10);
    return Math.pow(2, 1.5) * Math.max(0, (50 - t) / 15);
  }
  function rate(state) {
    state = state || {};
    var t = state.temp == null ? 20 : state.temp, w = WATERS[state.water || 'dry'];
    if (!w) throw new Error('unknown water ' + state.water);
    return tempFactor(t) * w.factor * (state.o2 === 'low' ? 0.6 : 1) * (state.co2 === 'high' ? 0.5 : 1);
  }
  function settled(pid, state) {
    var p = PRODUCTS[pid];
    if (!p) throw new Error('unknown product ' + pid);
    return { temp: p.kind === 'seed' ? p.roomTemp : (state.temp == null ? 20 : state.temp), water: p.kind === 'seed' ? (state.water || 'dry') : 'fresh', o2: state.o2, co2: state.co2 };
  }
  var model = {
    CONTENTS: CONTENTS, CONTENT_NAME: CONTENT_NAME, PRODUCTS: PRODUCTS, PRODUCT_IDS: PRODUCT_IDS, TEMPS: TEMPS, WATERS: WATERS, WATER_IDS: WATER_IDS, AIRS: AIRS, AIR_NAME: AIR_NAME,
    equation: function () {
      return { reactants: ['glucose', 'oxygen'], products: ['carbon-dioxide', 'water', 'energy'], energy: 'ATP', where: 'mitochondrion',
        text: { vi: 'Glucose + Oxygen → Carbon dioxide + Nước + Năng lượng (ATP)', en: 'Glucose + Oxygen → Carbon dioxide + Water + Energy (ATP)' } };
    },
    photosynthesis: function () {
      return { reactants: ['water', 'carbon-dioxide'], products: ['glucose', 'oxygen'], conditions: ['light', 'chlorophyll'], where: 'chloroplast',
        text: { vi: 'Nước + Carbon dioxide → Glucose + Oxygen (ánh sáng, diệp lục)', en: 'Water + Carbon dioxide → Glucose + Oxygen (light, chlorophyll)' } };
    },
    compare: function () {
      return [
        { key: 'where', photo: { vi: 'lục lạp', en: 'chloroplasts' }, resp: { vi: 'ti thể', en: 'mitochondria' } },
        { key: 'who', photo: { vi: 'tế bào có diệp lục', en: 'cells with chlorophyll' }, resp: { vi: 'mọi tế bào sống', en: 'every living cell' } },
        { key: 'when', photo: { vi: 'khi có ánh sáng', en: 'when there is light' }, resp: { vi: 'cả ngày lẫn đêm', en: 'day and night' } },
        { key: 'in', photo: { vi: 'nước, carbon dioxide', en: 'water, carbon dioxide' }, resp: { vi: 'glucose, oxygen', en: 'glucose, oxygen' } },
        { key: 'out', photo: { vi: 'glucose, oxygen', en: 'glucose, oxygen' }, resp: { vi: 'carbon dioxide, nước, ATP', en: 'carbon dioxide, water, ATP' } },
        { key: 'energy', photo: { vi: 'tích luỹ năng lượng', en: 'stores energy' }, resp: { vi: 'giải phóng năng lượng', en: 'releases energy' } }
      ];
    },
    tempFactor: tempFactor,
    rate: rate,
    productRate: function (pid, state) { var st = settled(pid, state || {}); return PRODUCTS[pid].factor * rate(st); },
    problem: function (pid, state) {
      var p = PRODUCTS[pid]; state = state || {};
      if (!p) throw new Error('unknown product ' + pid);
      if (p.kind === 'fresh') {
        var t = state.temp == null ? 20 : state.temp;
        if (t < 0) return 'frozen';
        if (t < p.best) return 'chill';
        return null;
      }
      return state.water === 'wet' ? 'wet-seed' : null;
    },
    keepDays: function (pid, state) {
      state = state || {};
      var prob = model.problem(pid, state);
      if (prob === 'frozen') return 0;
      return 100 / model.productRate(pid, state) * (prob === 'chill' ? 0.5 : 1);
    },
    /** best keepDays over the settings the store offers for this product */
    bestKeep: function (pid) {
      var best = 0, p = PRODUCTS[pid];
      AIRS.forEach(function (a) {
        var co2 = a === 'co2' ? 'high' : 'normal';
        if (p.kind === 'fresh') TEMPS.forEach(function (t) { best = Math.max(best, model.keepDays(pid, { temp: t, co2: co2 })); });
        else WATER_IDS.forEach(function (w) { best = Math.max(best, model.keepDays(pid, { water: w, co2: co2 })); });
      });
      return best;
    },
    keepScore: function (pid, state) { return model.keepDays(pid, state) / model.bestKeep(pid); },
    rateWord: function (r) {
      var L = Math.log(r) / Math.LN10;
      if (L < 0.5) return { vi: 'rất chậm', en: 'very slow' };
      if (L < 1) return { vi: 'chậm', en: 'slow' };
      if (L < 1.4) return { vi: 'vừa', en: 'medium' };
      if (L < 2.2) return { vi: 'nhanh', en: 'fast' };
      return { vi: 'rất nhanh', en: 'very fast' };
    },
    rateBar: function (r) { return Math.max(0.04, Math.min(1, Math.log(r) / Math.LN10 / 3.5)); },
    keepWord: function (score) {
      if (score <= 0) return { vi: 'hỏng', en: 'spoiled' };
      if (score >= 0.95) return { vi: 'lâu nhất', en: 'longest' };
      if (score >= 0.4) return { vi: 'khá lâu', en: 'quite long' };
      if (score >= 0.1) return { vi: 'vừa', en: 'medium' };
      return { vi: 'nhanh hỏng', en: 'spoils fast' };
    },
    /** Only living seeds respire. Sprouting seeds give out CO2 day and night, so the lamp makes no difference. */
    makesCO2: function (contents) {
      if (CONTENTS.indexOf(contents) < 0) throw new Error('unknown contents ' + contents);
      return contents === 'sprouting';
    },
    limewater: function (contents, hours, light) {   // light is ignored on purpose: seeds have no leaves yet, they only respire
      return model.makesCO2(contents) ? Math.max(0, Math.min(3, Math.floor(hours || 0))) : 0;
    },
    jarSvg: jarSvg,
    storeSvg: storeSvg,
    draw: { T: T, arrow: arrow, chip: chip, chipWidth: chipWidth, mito: mito, o2Mol: o2Mol, co2Mol: co2Mol, seed: seed, sun: sun, moon: moon, ice: ice, flame: flame,
      potato: potato, cabbage: cabbage, rice: rice, thermometer: thermometer, jarInner: jarInner, storeInner: storeInner, CHIP: CHIP }
  };

  /* ---------------------------------------------------------------- widget */
  var LIME_NAME = [{ vi: 'trong', en: 'clear' }, { vi: 'hơi đục', en: 'a little cloudy' }, { vi: 'đục', en: 'cloudy' }, { vi: 'rất đục', en: 'very cloudy' }];
  var JAR_MSG = {
    start: { vi: 'Con chọn thứ đặt trong đĩa, rồi bấm “Chờ 1 giờ”.', en: 'Choose what goes in the dish, then press “Wait 1 hour”.' },
    sprouting: { vi: 'Nước vôi vẩn đục dần. Hạt đang nảy mầm là tế bào sống, chúng hô hấp và thải ra khí carbon dioxide.', en: 'The limewater turns cloudy. Sprouting seeds are living cells: they respire and give out carbon dioxide.' },
    sproutingDark: { vi: 'Tắt đèn mà nước vôi vẫn vẩn đục. Hạt hô hấp cả khi sáng lẫn khi tối.', en: 'The lamp is off, yet the limewater still turns cloudy. Seeds respire in light and in the dark.' },
    boiled: { vi: 'Nước vôi vẫn trong. Hạt luộc chín đã chết, tế bào chết không hô hấp nên không thải carbon dioxide.', en: 'The limewater stays clear. Boiled seeds are dead; dead cells do not respire, so no carbon dioxide comes out.' },
    empty: { vi: 'Nước vôi vẫn trong. Chuông này dùng để so sánh, không có hạt thì không có thêm carbon dioxide.', en: 'The limewater stays clear. This jar is for comparison: no seeds, no new carbon dioxide.' },
    full: { vi: 'Đã đủ 3 giờ. Con bấm “Làm lại” hoặc đổi thứ trong đĩa.', en: 'That is 3 hours. Press “Start again” or change what is in the dish.' }
  };
  function storeMsg(pid, st) {
    var prob = model.problem(pid, st), score = model.keepScore(pid, st), p = PRODUCTS[pid];
    if (prob === 'frozen') return { vi: 'Cẩn thận! Dưới 0 °C, nước trong tế bào rau củ đóng băng thành tinh thể đá làm rách tế bào. Rã đông ra, rau củ nhũn và hỏng.', en: 'Careful! Below 0 °C the water in the cells freezes into ice crystals that tear the cells. When it thaws, the produce goes mushy and spoils.' };
    if (prob === 'wet-seed') return { vi: 'Hạt đang ở mức 30–35% nước. Con chuyển sang mức 11–12% nước rồi so thanh tốc độ hô hấp: hai lần khác nhau thế nào?', en: 'The grains hold 30–35% water. Switch to 11–12% water and compare the respiration bar: how do the two differ?' };
    if (prob === 'chill') return { vi: 'Lạnh hơn mức hợp với ' + p.name.vi + '. Mỗi loại có nhiệt độ bảo quản riêng: khoai tây hợp 4 °C, bắp cải hợp 1 °C.', en: 'Colder than ' + p.name.en + ' like. Each kind has its own storage temperature: potatoes 4 °C, cabbage 1 °C.' };
    if (score >= 0.95) return { vi: 'Tốt nhất rồi! Hô hấp chậm mà tế bào vẫn sống, nên chất dinh dưỡng ít bị tiêu hao.', en: 'The best setting! Respiration is slow but the cells stay alive, so few nutrients are used up.' };
    if (p.kind === 'seed' && st.water === 'damp') return { vi: 'Hạt 14–15% nước hô hấp mạnh gấp 4 đến 5 lần hạt 11–12% nước. Phơi khô thêm thì giữ lâu hơn.', en: 'Grains with 14–15% water respire 4 to 5 times faster than at 11–12%. Dry them more and they keep longer.' };
    if (p.kind === 'fresh' && st.temp >= 20) return { vi: 'Ấm quá, hô hấp nhanh, rau củ tự “đốt” chất dinh dưỡng của mình nên mau héo.', en: 'Too warm: respiration is fast, the produce “burns” its own nutrients and wilts quickly.' };
    return { vi: 'Hô hấp đã chậm lại. Con thử đổi nhiệt độ hoặc thêm CO₂ xem có giữ lâu hơn không.', en: 'Respiration has slowed down. Try another temperature or more CO₂ to see if it keeps longer.' };
  }

  function respLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var st = { view: 'jar', contents: 'sprouting', light: 'on', hours: 0, jmsg: JAR_MSG.start, product: 'cabbage', temp: 20, water: 'dry', air: 'air' };
    KL.ui.addStyle('b7-respiration', '.brs-lab .wk-btn,.brs-lab .wk-seg button{min-height:48px;font-size:1rem;padding:.35rem .8rem}' +
      '.brs-pane[hidden]{display:none}.brs-row{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:.6rem}.brs-lab .wk-btn:disabled{opacity:.35;cursor:not-allowed}' +
      '.brs-fig{max-width:520px;margin:0 auto}.brs-meter{display:flex;align-items:center;gap:.5rem;flex-wrap:wrap;margin-top:.4rem}' +
      '.brs-track{flex:1 1 140px;min-width:120px;height:14px;border-radius:7px;background:#e2e8f0;overflow:hidden}.brs-fill{height:100%;border-radius:7px}' +
      '.brs-group[hidden]{display:none}');
    var wrap = h('div.brs-lab');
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
      var div = h('div.brs-fig', { role: 'img', 'aria-label': KL.i18n.plain(alt) });
      div.innerHTML = markup;
      var svg = div.firstChild;
      if (svg && svg.setAttribute) { svg.setAttribute('class', 'kl-svg'); svg.setAttribute('aria-hidden', 'true'); }
      return div;
    }
    function btn(role, label, onclick) { return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: onclick }, bi(label)); }
    function meter(label, frac, word, color) {
      var fill = h('div.brs-fill', { style: 'width:' + Math.round(frac * 100) + '%;background:' + color });
      return h('div.brs-meter', null, [bi(label, 'span', 'wk-label'), h('div.brs-track', null, [fill]), bi(word, 'span', 'wk-value')]);
    }

    wrap.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn thí nghiệm', en: 'Choose an experiment' }, [
      { value: 'jar', label: { vi: '1. Chuông thuỷ tinh', en: '1. Bell jar' } },
      { value: 'store', label: { vi: '2. Kho nông sản', en: '2. Produce store' } }
    ], function () { return st.view; }, function (v) { st.view = v; show(); }, 'view')]));

    /* ---------- view 1: bell jar ---------- */
    var jarPane = h('div.brs-pane'), jarFig = h('div'), jarOut = h('div.wk-readout', { 'data-role': 'jar-out' });
    var jarMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' }), waitBtn;
    function resetJar() { st.hours = 0; st.jmsg = JAR_MSG.start; }
    jarPane.appendChild(jarFig);
    jarPane.appendChild(h('div.wk-controls', null, [
      seg({ vi: 'Trong đĩa', en: 'In the dish' }, CONTENTS.map(function (c) { return { value: c, label: CONTENT_NAME[c] }; }),
        function () { return st.contents; }, function (v) { st.contents = v; resetJar(); drawJar(); }, 'contents'),
      seg({ vi: 'Đèn', en: 'Lamp' }, [{ value: 'on', label: { vi: 'bật', en: 'on' } }, { value: 'off', label: { vi: 'tắt', en: 'off' } }],
        function () { return st.light; }, function (v) { st.light = v; resetJar(); drawJar(); }, 'light')
    ]));
    waitBtn = btn('wait', { vi: 'Chờ 1 giờ', en: 'Wait 1 hour' }, function () {
      if (st.hours >= 3) { st.jmsg = JAR_MSG.full; drawJar(); return; }
      st.hours++;
      st.jmsg = st.contents === 'sprouting' ? (st.light === 'off' ? JAR_MSG.sproutingDark : JAR_MSG.sprouting) : JAR_MSG[st.contents];
      drawJar();
      if (st.contents === 'sprouting') { ctx.done('sprout'); if (st.light === 'off') ctx.done('dark'); } else ctx.done('control');
    });
    jarPane.appendChild(h('div.brs-row', null, [waitBtn, btn('jar-reset', { vi: 'Làm lại', en: 'Start again' }, function () { resetJar(); drawJar(); })]));
    jarPane.appendChild(jarOut); jarPane.appendChild(jarMsg);
    function drawJar() {
      var lvl = model.limewater(st.contents, st.hours, st.light);
      KL.ui.clear(jarFig).appendChild(svgBox(model.jarSvg({ contents: st.contents, hours: st.hours, light: st.light }),
        { vi: 'Chuông thuỷ tinh có đĩa ' + CONTENT_NAME[st.contents].vi + ' và cốc nước vôi trong, sau ' + st.hours + ' giờ: nước vôi ' + LIME_NAME[lvl].vi,
          en: 'A bell jar with a dish of ' + CONTENT_NAME[st.contents].en + ' and a cup of limewater, after ' + st.hours + ' h: the limewater is ' + LIME_NAME[lvl].en }));
      waitBtn.disabled = st.hours >= 3;
      KL.ui.clear(jarOut);
      jarOut.appendChild(bi({ vi: 'Thời gian: ' + st.hours + ' giờ', en: 'Time: ' + st.hours + ' h' }, 'span', 'wk-value'));
      jarOut.appendChild(bi({ vi: 'Nước vôi: ' + LIME_NAME[lvl].vi, en: 'Limewater: ' + LIME_NAME[lvl].en }, 'span', 'wk-value'));
      KL.ui.clear(jarMsg).appendChild(bi(st.jmsg));
    }

    /* ---------- view 2: produce store ---------- */
    var storePane = h('div.brs-pane'), storeFig = h('div'), storeOut = h('div', { 'data-role': 'store-out' });
    var storeMsgBox = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'store-msg' });
    var tempGroup = seg({ vi: 'Nhiệt độ', en: 'Temperature' }, TEMPS.map(function (t) { var l = (t < 0 ? '−' + (-t) : t) + ' °C'; return { value: t, label: { vi: l, en: l } }; }),
      function () { return st.temp; }, function (v) { st.temp = v; drawStore(); }, 'temp');
    var waterGroup = seg({ vi: 'Nước trong hạt', en: 'Water in the grains' }, WATER_IDS.map(function (w) { return { value: w, label: WATERS[w].label }; }),
      function () { return st.water; }, function (v) { st.water = v; drawStore(); }, 'water');
    tempGroup.classList.add('brs-group'); waterGroup.classList.add('brs-group');
    storePane.appendChild(storeFig);
    storePane.appendChild(h('div.wk-controls', null, [
      seg({ vi: 'Nông sản', en: 'Produce' }, PRODUCT_IDS.map(function (id) { return { value: id, label: PRODUCTS[id].name }; }),
        function () { return st.product; }, function (v) { st.product = v; drawStore(); }, 'product'),
      tempGroup, waterGroup,
      seg({ vi: 'Không khí trong kho', en: 'Air in the store' }, AIRS.map(function (a) { return { value: a, label: AIR_NAME[a] }; }),
        function () { return st.air; }, function (v) { st.air = v; drawStore(); }, 'air')
    ]));
    storePane.appendChild(storeOut); storePane.appendChild(storeMsgBox);
    function drawStore() {
      var pid = st.product, p = PRODUCTS[pid], state = { temp: st.temp, water: st.water, co2: st.air === 'co2' ? 'high' : 'normal' };
      var r = model.productRate(pid, state), score = model.keepScore(pid, state);
      tempGroup.hidden = p.kind !== 'fresh'; waterGroup.hidden = p.kind === 'fresh';
      KL.ui.clear(storeFig).appendChild(svgBox(model.storeSvg({ product: pid, temp: st.temp, water: st.water, air: st.air }),
        { vi: 'Kho chứa ' + p.name.vi, en: 'A store with ' + p.name.en }));
      KL.ui.clear(storeOut);
      storeOut.appendChild(meter({ vi: 'Tốc độ hô hấp (tương đối)', en: 'Respiration rate (relative)' }, model.rateBar(r), model.rateWord(r), '#ea580c'));
      storeOut.appendChild(meter({ vi: 'Giữ được (so với cách tốt nhất)', en: 'Keeps (compared with the best way)' }, Math.max(0.02, score), model.keepWord(score), '#16a34a'));
      KL.ui.clear(storeMsgBox).appendChild(bi(storeMsg(pid, state)));
      if (model.problem(pid, state) === 'frozen') ctx.done('freeze');
      if (pid === 'cabbage' && score >= 0.95) ctx.done('best');
    }

    wrap.appendChild(jarPane); wrap.appendChild(storePane);
    function show() {
      jarPane.hidden = st.view !== 'jar'; storePane.hidden = st.view !== 'store';
      if (st.view === 'jar') drawJar(); else drawStore();
    }
    show();
    return { destroy: function () {} };
  }
  respLab.model = model;

  KL.registerWidget('b7-respiration/resp-lab', respLab);
})(typeof window !== 'undefined' ? window : globalThis);
