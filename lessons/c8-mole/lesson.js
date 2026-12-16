/* [Opus] c8-mole - The mole and relative density of gases (Science 8, Chapter I).
 * All words, questions and pictures are original (no textbook text or figures).
 * Pictures reuse the drawing kit of the widget (KL.widgets['c8-mole/mole-scale'].model.draw), same atom-ball colours as
 * c8-reactions: every atom is a <circle class="atom atom-X">, every scale display a <text class="reading">,
 * every egg an <ellipse class="egg">, every packet a <rect class="packet">, every balloon an <ellipse class="balloon">.
 * Numbers: N_A = 6,022 x 10^23; standard conditions 25 °C, 1 bar: 24,79 L/mol; air 29 g/mol.
 * Atomic masses: H 1, C 12, N 14, O 16, Na 23, S 32, Cl 35,5, Ca 40, Fe 56.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var D = KL.widgets['c8-mole/mole-scale'].model.draw;
  var mol = D.mol, molAt = D.molAt, ball = D.ball, arrow = D.arrow, scale = D.scale, packet = D.packet, packets = D.packets;
  var INK = '#1e293b', MUTED = '#64748b', TEAL = '#0f766e', GREEN = '#15803d', RED = '#dc2626', ORANGE = '#c2410c', BLUE = '#2563eb', PURPLE = '#7c3aed';

  function pic(inner, h) {
    h = h || 220;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function lab(x, y, vi, en, color, size) { return T(x, y, vi, en, { size: size || 18, weight: 700, fill: color || INK }); }
  function box(x, y, w, h, stroke, fill) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + (fill || '#fff') + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  /** Egg tray with exactly 12 eggs (2 rows of 6), top-left corner (x, y), 264 x 76. */
  function tray(x, y) {
    var s = '<rect x="' + x + '" y="' + y + '" width="264" height="76" rx="10" fill="#e7e5e4" stroke="#78716c" stroke-width="2.5"/>';
    for (var r = 0; r < 2; r++) for (var c = 0; c < 6; c++) s += D.egg(x + 27 + c * 42, y + 21 + r * 34);
    return s;
  }
  function ream(cx, base) {
    var s = '';
    for (var i = 0; i < 5; i++) s += '<rect x="' + (cx - 44) + '" y="' + (base - 12 - i * 10) + '" width="88" height="12" fill="#fff" stroke="#94a3b8" stroke-width="1.5"/>';
    return s + '<rect x="' + (cx - 44) + '" y="' + (base - 38) + '" width="88" height="16" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="2"/>';
  }
  /** d with subscripts, drawn with tspans (same in both languages). parts = [[text, isSub], ...] */
  function subText(x, y, parts, size, color, anchor) {
    var s = '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + size + '" font-weight="800" fill="' + (color || INK) + '">', down = false;
    parts.forEach(function (p) {
      var dy = p[1] && !down ? ' dy="5"' : !p[1] && down ? ' dy="-5"' : '';
      s += '<tspan' + dy + (p[1] ? ' font-size="' + Math.round(size * 0.7) + '"' : '') + '>' + p[0] + '</tspan>';
      down = !!p[1];
    });
    return s + '</text>';
  }
  var dFormula = [['d', false], ['A/B', true], [' = M', false], ['A', true], [' / M', false], ['B', true]];
  function thermometer(cx, base) {
    return '<rect x="' + (cx - 7) + '" y="' + (base - 120) + '" width="14" height="104" rx="7" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect x="' + (cx - 3) + '" y="' + (base - 70) + '" width="6" height="60" fill="' + RED + '"/>' +
      '<circle cx="' + cx + '" cy="' + (base - 8) + '" r="13" fill="' + RED + '" stroke="' + INK + '" stroke-width="2.5"/>';
  }
  function gauge(cx, cy) {
    var p = D.polar(cx, cy, 26, 60);
    return '<circle cx="' + cx + '" cy="' + cy + '" r="36" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
      '<path d="M' + (cx - 26) + ',' + (cy + 12) + ' A28,28 0 1,1 ' + (cx + 26) + ',' + (cy + 12) + '" fill="none" stroke="#cbd5e1" stroke-width="4"/>' +
      '<path d="M' + cx + ',' + cy + ' L' + p.x.toFixed(1) + ',' + p.y.toFixed(1) + '" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/><circle cx="' + cx + '" cy="' + cy + '" r="5" fill="' + INK + '"/>' +
      '<rect x="' + (cx - 6) + '" y="' + (cy + 36) + '" width="12" height="20" fill="#94a3b8"/>';
  }
  function candleFlame(cx, base) {
    return '<rect x="' + (cx - 7) + '" y="' + (base - 24) + '" width="14" height="24" rx="2" fill="#fef3c7" stroke="' + INK + '" stroke-width="2"/>' +
      '<path d="M' + cx + ',' + (base - 44) + ' C' + (cx + 8) + ',' + (base - 34) + ' ' + (cx + 7) + ',' + (base - 26) + ' ' + cx + ',' + (base - 26) + ' C' + (cx - 7) + ',' + (base - 26) + ' ' + (cx - 8) + ',' + (base - 34) + ' ' + cx + ',' + (base - 44) + ' Z" fill="#fb923c" stroke="#c2410c" stroke-width="1.5"/>';
  }
  /* four molecules of one gas, staggered inside a box centred on (cx, cy), scale 0.6 */
  function four(formula, cx, cy) {
    return [[-22, -30], [22, -10], [-22, 10], [22, 30]].map(function (p) { return molAt(formula, cx + p[0], cy + p[1], 0.6, false); }).join('');
  }

  /* ---------------- hook: 12 g of carbon and 56 g of iron ---------------- */
  var picHook = pic(
    lab(100, 34, '12 g than (C)', '12 g of charcoal (C)', INK, 18) + lab(300, 34, '56 g bột sắt (Fe)', '56 g of iron powder (Fe)', INK, 18) +
    D.coal(100, 150, 1.5) + D.filings(300, 150, 96, 30) +
    scale(100, 150, '12 g', 140) + scale(300, 150, '56 g', 140) +
    T(200, 120, '?', '?', { size: 40, weight: 800, fill: PURPLE }), 212);

  /* ---------------- why: chain 1 (counting in packets) ---------------- */
  var picDozen = pic(tray(68, 40) +
    lab(200, 160, '1 tá trứng = 12 quả', '1 dozen eggs = 12 eggs', INK, 22) +
    lab(200, 206, 'Đếm theo gói thì nhanh hơn', 'Counting in groups is quicker', TEAL, 18), 236);

  var picPackets = pic(
    '<g transform="translate(13 60) scale(0.43)">' + tray(0, 0) + '</g>' +
    ream(200, 98) +
    D.sack(330, 112, 84, 92, '#fde68a', '#a16207') + subText(330, 92, [['N', false], ['A', true]], 22, '#78350f') +
    lab(70, 148, '1 tá', '1 dozen', INK, 19) + lab(200, 148, '1 ram giấy', '1 ream', INK, 19) + lab(330, 148, '1 mol', '1 mol', PURPLE, 19) +
    lab(70, 196, '12 quả', '12 eggs', TEAL, 18) + lab(200, 196, '500 tờ', '500 sheets', TEAL, 18) +
    /* English on two lines: one line runs past the right edge */
    '<g class="bi-svg"><text class="vi" x="330" text-anchor="middle" fill="' + PURPLE + '" font-weight="700" y="196" font-size="18">6,022 × 10²³ hạt</text>' +
    '<text class="en" x="330" text-anchor="middle" fill="' + PURPLE + '" font-weight="700" y="215" font-size="14"><tspan x="330">6.022 × 10²³</tspan><tspan x="330" dy="16">particles</tspan></text></g>', 244);

  var picSacks = pic(
    D.sack(105, 150, 140, 116, '#fef3c7', '#a16207') + D.sack(295, 150, 140, 116, '#fef3c7', '#a16207') +
    ball(80, 110, 'C') + ball(112, 96, 'C') + ball(126, 126, 'C') +
    molAt('H2O', 272, 108, 0.8) + molAt('H2O', 318, 124, 0.8) +
    lab(105, 180, '1 mol nguyên tử C', '1 mol of C atoms', INK, 18) + lab(295, 180, '1 mol phân tử H₂O', '1 mol of H₂O molecules', INK, 18) +
    lab(200, 226, 'Mỗi bao: 6,022 × 10²³ hạt', 'Each sack: 6.022 × 10²³ particles', PURPLE, 18), 256);

  var picBig = pic(
    D.glass(70, 40, 120, 70, '#bfdbfe') +
    lab(70, 146, '18 g nước', '18 g of water', INK, 18) +
    lab(255, 62, '6,022 × 10²³', '6.022 × 10²³', PURPLE, 26) +
    lab(255, 128, 'phân tử H₂O', 'H₂O molecules', INK, 19) +
    T(200, 200, '602 200 000 000 000 000 000 000', '602 200 000 000 000 000 000 000', { size: 18, weight: 800, fill: TEAL }), 222);

  /* ---------------- why: chain 2 (molar mass) ---------------- */
  var picAmu = pic(
    ball(100, 84, 'C', true, 22) + mol('H2O', 300, 92) +
    T(100, 150, 'C: 12 amu', 'C: 12 amu', { size: 22, weight: 800, fill: TEAL }) +
    T(300, 150, 'H₂O: 18 amu', 'H₂O: 18 amu', { size: 22, weight: 800, fill: TEAL }) +
    lab(200, 198, 'Lớp 7: khối lượng một hạt, tính bằng amu', 'Grade 7: the mass of one particle, in amu', INK, 18), 228);

  var picPans = pic(
    T(70, 40, '1 mol C', '1 mol C', { size: 20, weight: 800, fill: INK }) + T(200, 40, '1 mol H₂O', '1 mol H₂O', { size: 20, weight: 800, fill: INK }) +
    T(330, 40, '1 mol Fe', '1 mol Fe', { size: 20, weight: 800, fill: INK }) +
    D.coal(70, 160, 1.15) + D.glass(200, 100, 160, 118, '#bfdbfe', INK, 28) + D.filings(330, 160, 84, 26) +
    scale(70, 160, '12 g', 116) + scale(200, 160, '18 g', 116) + scale(330, 160, '56 g', 116) +
    lab(200, 240, 'Cùng 6,022 × 10²³ hạt, khối lượng khác nhau', 'Same 6.022 × 10²³ particles, different masses', PURPLE, 18), 270);

  var picMcalc = pic(
    mol('H2O', 52, 66) + T(98, 72, 'M = 2 × 1 + 16 = 18 g/mol', 'M = 2 × 1 + 16 = 18 g/mol', { size: 19, weight: 800, fill: INK, anchor: 'start' }) +
    mol('CO2', 56, 134) + T(110, 140, 'M = 12 + 2 × 16 = 44 g/mol', 'M = 12 + 2 × 16 = 44 g/mol', { size: 18, weight: 800, fill: INK, anchor: 'start' }) +
    lab(200, 196, 'Cùng con số với amu, đơn vị là g/mol', 'Same number as in amu, unit g/mol', TEAL, 18), 230);

  var picNmM = pic(
    packets(110, 160, 'H2O', 2) + scale(110, 160, '36 g', 170) +
    T(295, 64, 'n = m / M', 'n = m / M', { size: 26, weight: 800, fill: PURPLE }) +
    T(295, 120, 'n = 36 / 18', 'n = 36 / 18', { size: 22, weight: 800, fill: INK }) +
    T(295, 172, '= 2 mol', '= 2 mol', { size: 24, weight: 800, fill: TEAL }), 222);

  /* ---------------- why: chain 3 (molar volume of gases) ---------------- */
  var picSameV = pic(
    ['H2', 'O2', 'CO2'].map(function (f, i) {
      var cx = 73 + i * 127, name = ['1 mol H₂', '1 mol O₂', '1 mol CO₂'][i];
      return T(cx, 36, name, name, { size: 19, weight: 800, fill: INK }) +
        '<rect class="gas-box" x="' + (cx - 55) + '" y="50" width="110" height="110" rx="6" fill="#f0f9ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
        four(f, cx, 105) + lab(cx, 188, '24,79 L', '24.79 L', BLUE, 20);
    }).join('') +
    lab(200, 240, 'Cùng số phân tử, cùng thể tích', 'Same number of molecules, same volume', TEAL, 18), 268);

  var picStd = pic(
    thermometer(48, 160) + gauge(140, 104) +
    T(48, 196, '25 °C', '25 °C', { size: 20, weight: 800, fill: RED }) + T(140, 196, '1 bar', '1 bar', { size: 20, weight: 800, fill: INK }) +
    D.cube(232, 72, 108) + lab(286, 128, '24,79 L', '24.79 L', BLUE, 22) +
    lab(300, 204, 'cạnh ≈ 29 cm', 'side ≈ 29 cm', INK, 18), 236);

  var picNV = pic(
    lab(116, 34, '49,58 L khí CO₂', '49.58 L of CO₂', INK, 18) +
    D.cube(26, 96, 70) + D.cube(118, 96, 70) +
    lab(61, 196, '1 mol', '1 mol', BLUE, 18) + lab(153, 196, '1 mol', '1 mol', BLUE, 18) +
    lab(306, 68, 'n = V / 24,79', 'n = V / 24.79', PURPLE, 20) +
    lab(306, 128, '49,58 / 24,79', '49.58 / 24.79', INK, 18) +
    T(306, 192, '= 2 mol', '= 2 mol', { size: 24, weight: 800, fill: TEAL }), 226);

  /* to scale: 24 790 mL / 18 mL = 1377 = 11.1^3, so the water cube side is 132 / 11.1 = 12 px */
  var picLiquid = pic(
    D.cube(30, 70, 132) + lab(96, 142, '24,79 L', '24.79 L', BLUE, 22) +
    '<rect class="water-cube" x="300" y="190" width="12" height="12" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="1.5"/>' +
    arrow(306, 132, 306, 180, MUTED, 3) + T(306, 118, '18 mL', '18 mL', { size: 20, weight: 800, fill: BLUE }) +
    lab(96, 230, '1 mol khí', '1 mol of gas', INK, 18) + lab(306, 230, '1 mol nước lỏng', '1 mol of liquid water', INK, 18), 256);

  /* ---------------- why: chain 4 (relative density) ---------------- */
  var picFlasks = pic(
    T(110, 30, '1 mol O₂', '1 mol O₂', { size: 20, weight: 800, fill: INK }) + T(290, 30, '1 mol CO₂', '1 mol CO₂', { size: 20, weight: 800, fill: INK }) +
    D.flask(110, 150) + D.flask(290, 150) +
    molAt('O2', 102, 110, 0.55, false) + molAt('O2', 118, 132, 0.55, false) +
    molAt('CO2', 282, 110, 0.55, false) + molAt('CO2', 298, 132, 0.55, false) +
    scale(110, 150, '32 g', 140) + scale(290, 150, '44 g', 140) +
    lab(200, 232, 'd = 44 / 32 = 1,375', 'd = 44 / 32 = 1.375', PURPLE, 20), 262);

  var picAir = pic(
    lab(200, 30, 'Không khí: M ≈ 29 g/mol', 'Air: M ≈ 29 g/mol', INK, 19) +
    '<rect x="50" y="60" width="300" height="112" rx="10" fill="#f0f9ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    mol('N2', 100, 92) + mol('N2', 250, 88) + mol('N2', 140, 146) + mol('N2', 296, 144) + mol('O2', 196, 118) +
    lab(200, 204, '4 phần N₂ (28) + 1 phần O₂ (32)', '4 parts N₂ (28) + 1 part O₂ (32)', TEAL, 18), 232);

  var picBalloons = pic(
    '<rect x="16" y="20" width="368" height="206" fill="#fff" stroke="#94a3b8" stroke-width="2"/><rect x="16" y="226" width="368" height="8" fill="#d6d3d1"/>' +
    D.balloon(80, 64, 'H2', D.GAS_COLOR.H2[0], D.GAS_COLOR.H2[1], 56) + D.balloon(200, 64, 'CH4', D.GAS_COLOR.CH4[0], D.GAS_COLOR.CH4[1], 56) +
    D.balloon(310, 180, 'CO2', D.GAS_COLOR.CO2[0], D.GAS_COLOR.CO2[1], -1) +
    arrow(126, 110, 126, 58, GREEN, 4) + arrow(246, 110, 246, 58, GREEN, 4) + arrow(362, 128, 362, 180, RED, 4) +
    T(80, 206, 'M = 2', 'M = 2', { size: 19, weight: 800, fill: INK }) + T(200, 206, 'M = 16', 'M = 16', { size: 19, weight: 800, fill: INK }) +
    T(300, 124, 'M = 44', 'M = 44', { size: 19, weight: 800, fill: INK }), 244);

  /* the myth: CH4 has 5 atoms (16 amu), O2 has 2 atoms (32 amu); the beam tips towards O2 */
  var picMyth = pic(
    D.balance(200, 36, 120, 10, function (x, y) { return mol('CH4', x, y - 26); }, function (x, y) { return mol('O2', x, y - 17); }, 110) +
    lab(96, 222, '5 nguyên tử · 16 amu', '5 atoms · 16 amu', INK, 18) + lab(304, 222, '2 nguyên tử · 32 amu', '2 atoms · 32 amu', RED, 18), 252);

  /* ---------------- summary map ---------------- */
  var mapPic = (function () {
    var s = '<svg viewBox="0 0 400 560" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="560" rx="16" fill="#f8fafc"/>' +
      '<g stroke="#94a3b8" stroke-width="4"><path d="M102,228 L140,250 M298,228 L260,250 M140,300 L102,322 M260,300 L298,322"/></g>';
    s += box(8, 8, 188, 220, PURPLE) + D.sack(102, 120, 90, 90, '#fde68a', '#a16207') +
      lab(102, 160, '1 mol', '1 mol', PURPLE, 20) + lab(102, 194, '6,022 × 10²³ hạt', '6.022 × 10²³ particles', PURPLE, 18);
    s += box(204, 8, 188, 220, TEAL) + packet(298, 110, 'H2O') + scale(298, 110, '18 g', 130) +
      T(298, 196, 'n = m / M', 'n = m / M', { size: 22, weight: 800, fill: TEAL });
    s += '<rect x="80" y="250" width="240" height="50" rx="18" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="4"/>' +
      T(200, 284, 'MOL', 'MOL', { size: 26, weight: 800, fill: '#4c1d95' });
    s += box(8, 322, 188, 230, BLUE) + D.cube(58, 345, 70) + lab(102, 446, 'cạnh ≈ 29 cm', 'side ≈ 29 cm', BLUE, 18) +
      lab(102, 486, '24,79 L / mol', '24.79 L / mol', BLUE, 18) +
      lab(102, 524, 'n = V / 24,79', 'n = V / 24.79', BLUE, 18);
    s += box(204, 322, 188, 230, ORANGE) +
      D.balloon(250, 372, 'H2', D.GAS_COLOR.H2[0], D.GAS_COLOR.H2[1], 36) + D.balloon(340, 410, 'CO2', D.GAS_COLOR.CO2[0], D.GAS_COLOR.CO2[1], -1) +
      subText(298, 488, dFormula, 20, ORANGE) + lab(298, 524, 'không khí: M / 29', 'air: M / 29', ORANGE, 18);
    return s + '</svg>';
  })();

  /* ---------------- apply ---------------- */
  var picApply = pic(
    lab(100, 30, 'Bình gas: C₄H₁₀', 'Gas bottle: C₄H₁₀', INK, 18) + lab(300, 30, 'Giếng sâu: CO₂', 'Deep well: CO₂', INK, 18) +
    '<line x1="200" y1="14" x2="200" y2="226" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 6"/>' +
    '<rect x="60" y="82" width="80" height="118" rx="24" fill="#93c5fd" stroke="' + INK + '" stroke-width="2.5"/><rect x="88" y="66" width="24" height="18" rx="3" fill="' + INK + '"/>' +
    '<path d="M70,120 L130,120" stroke="#fff" stroke-width="3"/>' +
    '<path d="M118,78 c8,-6 14,2 22,-4 M124,68 c8,-6 14,2 22,-4" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="4 4"/>' +
    '<path d="M214,96 L270,96 M330,96 L386,96" stroke="#78716c" stroke-width="5"/>' +
    '<rect x="270" y="96" width="60" height="110" fill="#e7e5e4"/><path d="M270,96 L270,206 L330,206 L330,96" fill="none" stroke="#78716c" stroke-width="4"/>' +
    '<path d="M260,62 L340,62 M300,62 L300,150" stroke="' + INK + '" stroke-width="2.5"/>' + candleFlame(300, 176) +
    T(100, 222, 'M = 58', 'M = 58', { size: 19, weight: 800, fill: INK }) + T(300, 232, 'M = 44', 'M = 44', { size: 19, weight: 800, fill: INK }), 246);

  KL.registerLesson({
    id: 'c8-mole',
    version: 6,
    minutes: 40,
    summary: { vi: 'Nguyên tử nhỏ đến mức không ai đếm từng hạt được. Nhà hoá học đếm theo từng "gói" rất lớn gọi là mol, rồi cân và đo thể tích.', en: 'Atoms are far too small to count one by one. Chemists count them in huge "packets" called moles, then weigh them and measure volumes.' },

    terms: [
      { vi: 'mol', en: 'mole (mol)', note: { vi: 'lượng chất chứa 6,022 × 10²³ hạt', en: 'the amount of substance holding 6.022 × 10²³ particles' } },
      { vi: 'số Avogadro', en: 'Avogadro constant', note: { vi: 'khoảng 6,022 × 10²³', en: 'about 6.022 × 10²³' } },
      { vi: 'số mol (n)', en: 'amount of substance, number of moles (n)' },
      { vi: 'khối lượng mol (M)', en: 'molar mass (M)', note: { vi: 'đơn vị g/mol', en: 'unit: g/mol' } },
      { vi: 'thể tích mol của chất khí', en: 'molar volume of a gas' },
      { vi: 'điều kiện chuẩn', en: 'standard conditions', note: { vi: '25 °C và 1 bar', en: '25 °C and 1 bar' } },
      { vi: 'tỉ khối của chất khí (d)', en: 'relative density of a gas (d)' },
      { vi: 'amu', en: 'amu (atomic mass unit)', note: { vi: 'đơn vị khối lượng nguyên tử', en: 'unit for the mass of atoms and molecules' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Thể tích mol khí và tỉ khối khí trong thực tế', en: 'Molar gas volume and relative gas density in practice' },
        url: 'https://www.youtube.com/watch?v=tQGhKi0YWiE' },
      { kind: 'video', lang: 'vi', source: 'BÀI HỌC THÚ VỊ', verified: '2026-12-16',
        title: { vi: 'Hình dung số Avogadro, khối lượng mol và tỉ khối khí', en: 'Visualizing Avogadro\'s number, molar mass, gas density' },
        url: 'https://www.youtube.com/watch?v=I41i7-l-aEQ' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Khái niệm mol, khối lượng mol và đổi số mol sang gam', en: 'Mole concept, molar mass, and mole-mass conversion' },
        url: 'https://www.youtube.com/watch?v=a2_NM-cjybA' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Mol là gì? (tiếng Anh)', en: 'What is a mole? Explained' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('what is a mole chemistry explained for students') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Con cân 12 g than (carbon) và 56 g bột sắt. Đống sắt nặng gần gấp 5 lần đống than.', en: 'You weigh 12 g of charcoal (carbon) and 56 g of iron powder. The iron is almost 5 times heavier than the charcoal.' },
        figure: { svg: picHook, alt: { vi: 'Hai cân điện tử. Cân trái có cục than, chỉ 12 g. Cân phải có đống bột sắt, chỉ 56 g. Ở giữa có dấu hỏi.', en: 'Two electronic scales. The left one holds a lump of charcoal and reads 12 g. The right one holds a heap of iron powder and reads 56 g. A question mark in between.' } },
        prompt: { vi: 'Đống nào có nhiều nguyên tử hơn?', en: 'Which heap has more atoms?' },
        options: [
          { text: { vi: 'Đống sắt, vì sắt nặng hơn', en: 'The iron, because it is heavier' } },
          { text: { vi: 'Đống than, vì nguyên tử C nhẹ nên cần nhiều hạt hơn', en: 'The charcoal, because C atoms are light so there must be more' } },
          { text: { vi: 'Hai đống có số nguyên tử bằng nhau', en: 'Both heaps have the same number of atoms' } },
          { text: { vi: 'Không thể biết, vì không ai đếm được nguyên tử', en: 'Impossible to know: nobody can count atoms' } }
        ],
        answer: 2,
        reveal: { vi: 'Một nguyên tử Fe nặng 56 amu, một nguyên tử C nặng 12 amu, tức là Fe nặng hơn C đúng theo tỉ lệ 56 : 12. Vì vậy 56 g sắt và 12 g than có **cùng số nguyên tử**, khoảng 6,022 × 10²³ nguyên tử. Lượng chất ấy gọi là **1 mol**. Không cần đếm từng hạt, chỉ cần cân là biết số hạt.', en: 'One Fe atom has a mass of 56 amu and one C atom 12 amu, so iron atoms are heavier exactly in the ratio 56 : 12. That is why 56 g of iron and 12 g of charcoal hold **the same number of atoms**, about 6.022 × 10²³. That amount is **1 mole**. You do not count the atoms one by one: weighing tells you how many there are.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Ở đây có hai trò. Với **Cân mol**, con chọn chất và số mol để xem khối lượng, số hạt và thể tích (nếu là chất khí). Với **Bóng bay**, con bơm bóng bằng các khí khác nhau rồi xem bóng bay lên hay rơi xuống.', en: 'The lab has two games. In **Mole scale**, choose a substance and a number of moles to see the mass, the number of particles and, for a gas, the volume. In **Balloons**, fill a balloon with different gases and see whether it rises or sinks.' },
        widget: 'c8-mole/mole-scale',
        tasks: [
          { id: 'one-mol', auto: true, text: { vi: 'Con thử cân lần lượt 1 mol C, 1 mol H₂O và 1 mol Fe. Số hạt có bằng nhau không? Khối lượng thì sao?', en: 'Weigh 1 mol of C, then 1 mol of H₂O, then 1 mol of Fe. Is the number of particles the same? And the mass?' } },
          { id: 'double', auto: true, text: { vi: 'Giữ nguyên một chất, tăng từ 1 mol lên 2 mol. Khối lượng thay đổi thế nào?', en: 'Keep one substance and go from 1 mol to 2 mol. How does the mass change?' } },
          { id: 'gas', auto: true, text: { vi: 'Chọn hai chất khí khác nhau nhưng cùng số mol. Thể tích của chúng có bằng nhau không?', en: 'Pick two different gases with the same number of moles. Are their volumes equal?' } },
          { id: 'balloon', auto: true, text: { vi: 'Ở trò **Bóng bay**, con bơm bóng bằng H₂ rồi bằng CO₂. Bóng nào bay lên, bóng nào rơi xuống?', en: 'In **Balloons**, fill the balloon with H₂, then with CO₂. Which one rises and which one sinks?' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Ở chợ, người ta không đếm từng hạt gạo mà đem cân. Nguyên tử còn nhỏ hơn hạt gạo rất nhiều, nên nhà hoá học đếm chúng theo những gói rất lớn gọi là **mol**.', en: 'At the market nobody counts rice grain by grain; they weigh it. Atoms are far smaller than rice, so chemists count them in huge packets called **moles**.' } },
          { type: 'chain', title: { vi: 'Mol là một gói hạt', en: 'A mole is a packet of particles' }, items: [
            { svg: picDozen, alt: { vi: 'Một khay trứng có 2 hàng, mỗi hàng 6 quả, tất cả 12 quả, tức là một tá.', en: 'An egg tray with 2 rows of 6 eggs, 12 eggs in all: one dozen.' },
              text: { vi: 'Người ta hay đếm theo gói, như 1 tá trứng là 12 quả. Nói "2 tá" là biết ngay có 24 quả.', en: 'People often count in groups: 1 dozen eggs is 12 eggs. Say "2 dozen" and you know there are 24.' } },
            { svg: picPackets, alt: { vi: 'Ba gói: một tá trứng có 12 quả, một ram giấy có 500 tờ, một mol có 6,022 × 10²³ hạt.', en: 'Three packets: a dozen eggs holds 12, a ream of paper holds 500 sheets, a mole holds 6.022 × 10²³ particles.' },
              text: { vi: '**Mol** cũng là một gói rất lớn, 1 mol có tới **6,022 × 10²³** hạt. Số này gọi là **số Avogadro**.', en: 'A **mole** is a packet too, but a huge one: 1 mol holds **6.022 × 10²³** particles. This number is the **Avogadro constant**.' } },
            { svg: picSacks, alt: { vi: 'Hai bao. Bao trái là 1 mol nguyên tử carbon, bao phải là 1 mol phân tử nước. Vài quả cầu trong bao chỉ để tượng trưng. Mỗi bao có 6,022 × 10²³ hạt.', en: 'Two sacks. The left one is 1 mol of carbon atoms, the right one 1 mol of water molecules. The few balls inside only stand for the particles. Each sack holds 6.022 × 10²³ particles.' },
              text: { vi: 'Hạt có thể là nguyên tử hoặc phân tử. 1 mol C gồm nguyên tử C, 1 mol H₂O gồm phân tử H₂O.', en: 'A particle can be an atom or a molecule: 1 mol of C is made of C atoms, 1 mol of H₂O of H₂O molecules.' } },
            { svg: picBig, alt: { vi: 'Một cốc nhỏ chứa 18 g nước có 6,022 × 10²³ phân tử nước, tức là 602 200 000 000 000 000 000 000 phân tử.', en: 'A small glass holding 18 g of water contains 6.022 × 10²³ water molecules, that is 602 200 000 000 000 000 000 000 molecules.' },
              text: { vi: 'Số Avogadro lớn khủng khiếp. Chỉ 18 g nước, chưa đầy hai thìa canh, đã có chừng ấy phân tử.', en: 'The Avogadro constant is enormous: just 18 g of water, less than two tablespoons, already holds that many molecules.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Mol là đơn vị khối lượng."** Không phải. Mol dùng để đếm số hạt, giống như "tá" hay "chục". Khối lượng đo bằng gam, và 1 mol của mỗi chất có khối lượng khác nhau.', en: '**"The mole is a unit of mass."** No. The mole counts particles, like "dozen". Mass is measured in grams, and 1 mol of each substance has a different mass.' } },
          { type: 'chain', title: { vi: 'Khối lượng mol', en: 'Molar mass' }, items: [
            { svg: picAmu, alt: { vi: 'Một nguyên tử C nặng 12 amu. Một phân tử H₂O nặng 18 amu.', en: 'One C atom has a mass of 12 amu. One H₂O molecule has a mass of 18 amu.' },
              text: { vi: 'Ở lớp 7, con đã biết một nguyên tử C nặng 12 amu, một phân tử H₂O nặng 18 amu.', en: 'In grade 7 you learned that one C atom has a mass of 12 amu and one H₂O molecule 18 amu.' } },
            { svg: picPans, alt: { vi: 'Ba cân điện tử, mỗi cân 1 mol một chất: than chỉ 12 g, cốc nước chỉ 18 g, bột sắt chỉ 56 g.', en: 'Three electronic scales, each holding 1 mol of a substance: charcoal reads 12 g, a glass of water 18 g, iron powder 56 g.' },
              text: { vi: 'Cân 1 mol mỗi chất được C 12 g, H₂O 18 g, Fe 56 g. Đó là **khối lượng mol**, kí hiệu M.', en: 'Weigh 1 mol of each: C is 12 g, H₂O 18 g, Fe 56 g. This is the **molar mass**, M.' } },
            { svg: picMcalc, alt: { vi: 'Phân tử H₂O: M = 2 × 1 + 16 = 18 g/mol. Phân tử CO₂: M = 12 + 2 × 16 = 44 g/mol.', en: 'H₂O molecule: M = 2 × 1 + 16 = 18 g/mol. CO₂ molecule: M = 12 + 2 × 16 = 44 g/mol.' },
              text: { vi: 'M tính bằng **g/mol** và có cùng con số với khối lượng nguyên tử hay phân tử tính theo amu.', en: 'M is in **g/mol** and has the same number as the atomic or molecular mass in amu.' } },
            { svg: picNmM, alt: { vi: 'Cân chỉ 36 g với 2 gói H₂O. Bên cạnh: n = m / M, n = 36 / 18 = 2 mol.', en: 'The scale reads 36 g with 2 packets of H₂O. Beside it: n = m / M, n = 36 / 18 = 2 mol.' },
              text: { vi: 'Biết khối lượng m thì tìm được số mol: **n = m / M**. 36 g nước là 36 / 18 = 2 mol.', en: 'From the mass m you get the number of moles: **n = m / M**. 36 g of water is 36 / 18 = 2 mol.' } }
          ] },
          { type: 'check', question: { id: 'c-o2-mass', type: 'mcq', kind: 'compute',
            prompt: { vi: 'Khối lượng của 1 mol khí oxygen O₂ là bao nhiêu (O = 16)?', en: 'What is the mass of 1 mol of oxygen gas, O₂ (O = 16)?' },
            options: [
              { text: { vi: '32 g, vì M(O₂) = 2 × 16', en: '32 g, because M(O₂) = 2 × 16' }, correct: true, feedback: { vi: 'Phân tử O₂ có 2 nguyên tử O nên nặng 32 amu, vậy M = 32 g/mol.', en: 'An O₂ molecule has 2 O atoms, so it is 32 amu and M = 32 g/mol.' } },
              { text: { vi: '16 g, vì khối lượng của O là 16', en: '16 g, because the mass of O is 16' }, feedback: { vi: '16 chỉ là khối lượng của một nguyên tử O. Phân tử O₂ có 2 nguyên tử nên phải nhân 2.', en: '16 is for one O atom. The O₂ molecule has 2 atoms, so multiply by 2.' } },
              { text: { vi: '6,022 × 10²³ g, vì có ngần ấy hạt', en: '6.022 × 10²³ g, because there are that many particles' }, feedback: { vi: '6,022 × 10²³ là số hạt, không phải số gam. Con đang nhầm mol với đơn vị khối lượng.', en: '6.022 × 10²³ is a number of particles, not grams. You are mixing up the mole with a unit of mass.' } }
            ],
            explain: { vi: 'Khối lượng mol bằng tổng khối lượng các nguyên tử trong một phân tử, viết với đơn vị g/mol.', en: 'The molar mass is the sum of the atomic masses in one molecule, written in g/mol.' } } },
          { type: 'callout', kind: 'myth', text: { vi: '**"1 mol chất nào cũng nặng như nhau."** Số hạt thì bằng nhau, nhưng mỗi loại hạt nặng khác nhau. Nguyên tử Fe nặng gần gấp 5 lần nguyên tử C, nên 1 mol sắt (56 g) nặng hơn 1 mol than (12 g).', en: '**"1 mol of anything weighs the same."** The number of particles is the same, but the particles weigh differently. An Fe atom is nearly 5 times heavier than a C atom, so 1 mol of iron (56 g) outweighs 1 mol of charcoal (12 g).' } },
          { type: 'chain', title: { vi: 'Thể tích mol của chất khí', en: 'Molar volume of gases' }, items: [
            { svg: picSameV, alt: { vi: 'Ba hộp bằng nhau: 1 mol H₂, 1 mol O₂, 1 mol CO₂. Mỗi hộp vẽ 4 phân tử nằm cách xa nhau. Hộp nào cũng là 24,79 L.', en: 'Three equal boxes: 1 mol of H₂, 1 mol of O₂, 1 mol of CO₂. Each box shows 4 molecules far apart. Every box is 24.79 L.' },
              text: { vi: 'Phân tử khí ở rất xa nhau. Cùng nhiệt độ và áp suất, 1 mol khí nào cũng chiếm thể tích như nhau.', en: 'In a gas the molecules are very far apart. At the same temperature and pressure, 1 mol of any gas takes up the same volume.' } },
            { svg: picStd, alt: { vi: 'Nhiệt kế chỉ 25 °C, đồng hồ áp suất chỉ 1 bar. Một khối hộp 24,79 L, cạnh khoảng 29 cm.', en: 'A thermometer at 25 °C and a pressure gauge at 1 bar. A cube of 24.79 L, each side about 29 cm.' },
              text: { vi: 'Ở **điều kiện chuẩn** (25 °C, 1 bar), 1 mol khí chiếm **24,79 L**, cỡ một thùng hình lập phương cạnh 29 cm.', en: 'At **standard conditions** (25 °C, 1 bar), 1 mol of gas takes up **24.79 L**, about a cube with 29 cm sides.' } },
            { svg: picNV, alt: { vi: '49,58 L khí CO₂ là hai khối, mỗi khối 1 mol. n = V / 24,79 = 49,58 / 24,79 = 2 mol.', en: '49.58 L of CO₂ is two cubes, each 1 mol. n = V / 24.79 = 49.58 / 24.79 = 2 mol.' },
              text: { vi: 'Biết thể tích khí V (lít) ở điều kiện chuẩn thì **n = V / 24,79**. 49,58 L khí CO₂ là 2 mol.', en: 'From a gas volume V (litres) at standard conditions, **n = V / 24.79**. 49.58 L of CO₂ is 2 mol.' } },
            { svg: picLiquid, alt: { vi: 'Vẽ đúng tỉ lệ: 1 mol khí là khối lớn 24,79 L, còn 1 mol nước lỏng chỉ là khối nhỏ xíu 18 mL.', en: 'Drawn to scale: 1 mol of gas is a big 24.79 L cube; 1 mol of liquid water is a tiny 18 mL cube.' },
              text: { vi: '24,79 L chỉ dùng cho chất khí. 1 mol nước lỏng chỉ chiếm khoảng 18 mL vì phân tử nằm sát nhau.', en: 'The 24.79 L is for gases only. 1 mol of liquid water takes up only about 18 mL, as its molecules are packed close.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Thể tích mol khí dùng được cho cả nước lỏng."** Không được. Phân tử khí ở rất xa nhau nên khí nào cũng chiếm 24,79 L mỗi mol. Chất lỏng và chất rắn thì không như vậy.', en: '**"The molar volume of gases works for liquid water too."** No. Gas molecules are far apart, so every gas takes up 24.79 L per mole. Liquids and solids do not behave like that.' } },
          { type: 'check', question: { id: 'c-n2-volume', type: 'mcq', kind: 'compute',
            prompt: { vi: 'Ở điều kiện chuẩn, 2 mol khí nitrogen N₂ chiếm thể tích bao nhiêu?', en: 'At standard conditions, what volume do 2 mol of nitrogen gas, N₂, take up?' },
            options: [
              { text: { vi: '49,58 L, vì 2 × 24,79', en: '49.58 L, because 2 × 24.79' }, correct: true, feedback: { vi: 'Mỗi mol khí chiếm 24,79 L, nên 2 mol chiếm 2 × 24,79 = 49,58 L.', en: 'Each mole of gas takes 24.79 L, so 2 mol take 2 × 24.79 = 49.58 L.' } },
              { text: { vi: '24,79 L, vì khí nào cũng chiếm chừng ấy', en: '24.79 L, because every gas takes that much' }, feedback: { vi: '24,79 L là thể tích của 1 mol. Ở đây có 2 mol nên phải nhân 2.', en: '24.79 L is the volume of 1 mol. Here there are 2 mol, so multiply by 2.' } },
              { text: { vi: '56 L, vì 2 × 28 = 56', en: '56 L, because 2 × 28 = 56' }, feedback: { vi: '2 × 28 = 56 là khối lượng tính bằng gam, không phải thể tích. Thể tích khí phải tính theo 24,79 L cho mỗi mol.', en: '2 × 28 = 56 is the mass in grams, not a volume. Gas volume uses 24.79 L per mole.' } }
            ],
            explain: { vi: 'Ở điều kiện chuẩn, V = n × 24,79 (lít), dù đó là khí gì.', en: 'At standard conditions, V = n × 24.79 (litres), whatever the gas.' } } },
          { type: 'chain', title: { vi: 'Tỉ khối của chất khí', en: 'Relative density of gases' }, items: [
            { svg: picFlasks, alt: { vi: 'Hai bình bằng nhau, một bình 1 mol O₂, một bình 1 mol CO₂, trên hai cân. Phần khí cân được 32 g và 44 g. d = 44 / 32 = 1,375.', en: 'Two equal flasks on two scales, one with 1 mol of O₂, one with 1 mol of CO₂. The gas weighs 32 g and 44 g. d = 44 / 32 = 1.375.' },
              text: { vi: 'Hai bình khí cùng thể tích có cùng số phân tử. Khí CO₂ nặng hơn O₂ là 44 / 32 = 1,375 lần.', en: 'Two flasks of gas with the same volume hold the same number of molecules. CO₂ is 44 / 32 = 1.375 times heavier than O₂.' } },
            { svg: picAir, alt: { vi: 'Hộp không khí có 4 phân tử N₂ và 1 phân tử O₂. Khối lượng mol trung bình của không khí khoảng 29 g/mol.', en: 'A box of air with 4 N₂ molecules and 1 O₂ molecule. The average molar mass of air is about 29 g/mol.' },
              text: { vi: '**Tỉ khối** của khí A so với khí B là **d(A/B) = M(A) / M(B)**. Không khí lấy M ≈ 29 g/mol.', en: 'The **relative density** of gas A to gas B: **d(A/B) = M(A) / M(B)**. For air, take M ≈ 29 g/mol.' } },
            { svg: picBalloons, alt: { vi: 'Ba quả bóng cùng cỡ trong phòng. Bóng H₂ (M = 2) và bóng CH₄ (M = 16) bay lên trần. Bóng CO₂ (M = 44) nằm dưới sàn.', en: 'Three balloons of the same size in a room. The H₂ balloon (M = 2) and the CH₄ balloon (M = 16) rise to the ceiling. The CO₂ balloon (M = 44) lies on the floor.' },
              text: { vi: 'So với không khí, **d = M / 29**. H₂ (d ≈ 0,07) bay lên, CO₂ (d ≈ 1,52) rơi xuống.', en: 'Against air, **d = M / 29**. H₂ (d ≈ 0.07) rises; CO₂ (d ≈ 1.52) sinks.' } },
            { svg: picMyth, alt: { vi: 'Cân đĩa: bên trái phân tử CH₄ có 5 nguyên tử, 16 amu; bên phải phân tử O₂ có 2 nguyên tử, 32 amu. Đĩa O₂ thấp hơn.', en: 'A balance: on the left a CH₄ molecule with 5 atoms, 16 amu; on the right an O₂ molecule with 2 atoms, 32 amu. The O₂ pan is lower.' },
              text: { vi: 'Nặng nhẹ do M quyết định, chứ không phải số nguyên tử. CH₄ có 5 nguyên tử nhưng vẫn nhẹ hơn O₂.', en: 'Heavy or light depends on M, not on the number of atoms. CH₄ has 5 atoms but is still lighter than O₂.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Khí nhẹ là khí có ít nguyên tử."** Phân tử CH₄ có 5 nguyên tử mà chỉ nặng 16 amu, còn O₂ có 2 nguyên tử lại nặng 32 amu. Muốn biết khí nặng hay nhẹ, con hãy so M.', en: '**"A light gas is one with few atoms."** A CH₄ molecule has 5 atoms but only 16 amu, while O₂ has 2 atoms and 32 amu. To know if a gas is heavy or light, compare M.' } },
          { type: 'check', question: { id: 'c-ch4-air', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Khí methane CH₄ (M = 16 g/mol) nặng hơn hay nhẹ hơn không khí?', en: 'Is methane, CH₄ (M = 16 g/mol), heavier or lighter than air?' },
            options: [
              { text: { vi: 'Nhẹ hơn, vì d = 16 / 29 ≈ 0,55', en: 'Lighter, because d = 16 / 29 ≈ 0.55' }, correct: true, feedback: { vi: 'd nhỏ hơn 1 nên methane nhẹ hơn không khí, chỉ bằng khoảng một nửa.', en: 'd is less than 1, so methane is lighter than air, only about half as heavy.' } },
              { text: { vi: 'Nặng hơn, vì CH₄ có tới 5 nguyên tử', en: 'Heavier, because CH₄ has as many as 5 atoms' }, feedback: { vi: 'Số nguyên tử không quyết định nặng nhẹ, mà phải so M. Ta thấy 16 nhỏ hơn 29.', en: 'The number of atoms does not decide it. Compare M: 16 is less than 29.' } },
              { text: { vi: 'Nặng hơn, vì d = 29 / 16 ≈ 1,81', en: 'Heavier, because d = 29 / 16 ≈ 1.81' }, feedback: { vi: 'Con chia ngược rồi. Tỉ khối của CH₄ so với không khí là M của CH₄ chia cho 29.', en: 'You divided the wrong way round. CH₄ against air is M of CH₄ divided by 29.' } }
            ],
            explain: { vi: 'd(A/B) = M(A) / M(B), trong đó khí cần so ở trên, khí làm mốc ở dưới. d < 1 là nhẹ hơn, d > 1 là nặng hơn.', en: 'd(A/B) = M(A) / M(B): the gas being compared goes on top, the reference gas below. d < 1 means lighter, d > 1 heavier.' } } },
          { type: 'callout', kind: 'warning', text: { vi: 'Khí hydrogen và khí methane rất dễ cháy nổ, không được dùng để bơm bóng bay chơi. Nếu ngửi thấy mùi gas thì mở cửa, không bật lửa hay công tắc điện, và gọi người lớn ngay.', en: 'Hydrogen and methane catch fire and explode easily: never use them in toy balloons. If you smell cooking gas, open the doors, do not light anything or touch switches, and call an adult.' } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic,
          alt: { vi: 'Bản đồ: ở giữa là MOL. Trên trái: 1 mol là 6,022 × 10²³ hạt. Trên phải: cân 1 mol H₂O chỉ 18 g, n = m / M. Dưới trái: 1 mol khí ở điều kiện chuẩn là 24,79 L, n = V / 24,79. Dưới phải: bóng H₂ bay lên, bóng CO₂ nằm dưới, d(A/B) = M(A) / M(B), so với không khí lấy M chia 29.', en: 'Map: MOLE in the centre. Top left: 1 mol is 6.022 × 10²³ particles. Top right: a scale with 1 mol of H₂O reads 18 g, n = m / M. Bottom left: 1 mol of gas at standard conditions is 24.79 L, n = V / 24.79. Bottom right: an H₂ balloon rises, a CO₂ balloon lies low, d(A/B) = M(A) / M(B), against air divide M by 29.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: picPackets, alt: { vi: 'Một tá có 12 quả, một ram có 500 tờ, một mol có 6,022 × 10²³ hạt.', en: 'A dozen is 12, a ream is 500, a mole is 6.022 × 10²³ particles.' },
            text: { vi: '1 mol là 6,022 × 10²³ hạt, như 1 tá là 12 quả.', en: '1 mol is 6.022 × 10²³ particles, as 1 dozen is 12.' } },
          { svg: picPans, alt: { vi: '1 mol C nặng 12 g, 1 mol H₂O nặng 18 g, 1 mol Fe nặng 56 g.', en: '1 mol of C is 12 g, of H₂O 18 g, of Fe 56 g.' },
            text: { vi: 'M (g/mol) có cùng con số với khối lượng phân tử (amu).', en: 'M (g/mol) has the same number as the molecular mass (amu).' } },
          { svg: picNmM, alt: { vi: '36 g nước: n = 36 / 18 = 2 mol.', en: '36 g of water: n = 36 / 18 = 2 mol.' },
            text: { vi: 'Đổi khối lượng ra số mol: n = m / M.', en: 'From mass to moles: n = m / M.' } },
          { svg: picSameV, alt: { vi: '1 mol H₂, O₂ hay CO₂ đều chiếm 24,79 L.', en: '1 mol of H₂, O₂ or CO₂ each takes up 24.79 L.' },
            text: { vi: 'Ở điều kiện chuẩn, 1 mol khí nào cũng chiếm 24,79 L.', en: 'At standard conditions, 1 mol of any gas takes up 24.79 L.' } },
          { svg: picBalloons, alt: { vi: 'Bóng H₂ và CH₄ bay lên, bóng CO₂ nằm dưới sàn.', en: 'The H₂ and CH₄ balloons rise; the CO₂ balloon lies on the floor.' },
            text: { vi: 'Tỉ khối d(A/B) = M(A) / M(B); so với không khí thì chia 29.', en: 'Relative density d(A/B) = M(A) / M(B); against air, divide by 29.' } }
        ],
        links: [
          { lesson: 'c7-molecules', note: { vi: 'Lớp 7 con đã tính khối lượng phân tử theo amu, như H₂O = 18 amu. Khối lượng mol có cùng con số đó, chỉ đổi đơn vị thành g/mol.', en: 'In grade 7 you worked out molecular masses in amu, such as H₂O = 18 amu. The molar mass has the same number, only the unit becomes g/mol.' } },
          { lesson: 'c8-reactions', note: { vi: 'Phương trình 2H₂ + O₂ → 2H₂O còn đọc được theo mol, tức là 2 mol H₂ phản ứng với 1 mol O₂ tạo ra 2 mol H₂O.', en: 'The equation 2H₂ + O₂ → 2H₂O can also be read in moles: 2 mol of H₂ react with 1 mol of O₂ to give 2 mol of H₂O.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-units', type: 'classify', kind: 'explain',
            prompt: { vi: 'Mỗi số đo dưới đây cho biết điều gì? Con hãy xếp vào đúng nhóm nhé.', en: 'What does each measurement tell you? Put it in the right group.' },
            buckets: [
              { id: 'mass', label: { vi: 'Khối lượng', en: 'Mass' } },
              { id: 'amount', label: { vi: 'Số mol', en: 'Number of moles' } },
              { id: 'volume', label: { vi: 'Thể tích khí', en: 'Gas volume' } }
            ],
            items: [
              { text: { vi: '12 g than', en: '12 g of charcoal' }, bucket: 'mass', feedback: { vi: 'Gam (g) là đơn vị khối lượng. 12 g than cũng vừa đúng bằng 1 mol carbon.', en: 'Grams (g) measure mass. 12 g of charcoal happens to be 1 mol of carbon.' } },
              { text: { vi: '2 mol nước', en: '2 mol of water' }, bucket: 'amount', feedback: { vi: 'Mol dùng để đếm số hạt, nên 2 mol nước là 2 × 6,022 × 10²³ phân tử.', en: 'The mole counts particles: 2 mol of water is 2 × 6.022 × 10²³ molecules.' } },
              { text: { vi: '24,79 L khí oxygen', en: '24.79 L of oxygen' }, bucket: 'volume', feedback: { vi: 'Lít (L) là đơn vị thể tích. Ở điều kiện chuẩn, đó là 1 mol khí.', en: 'Litres (L) measure volume. At standard conditions that is 1 mol of gas.' } },
              { text: { vi: '0,5 mol sắt', en: '0.5 mol of iron' }, bucket: 'amount', feedback: { vi: '0,5 mol là nửa gói, tức là 3,011 × 10²³ nguyên tử sắt.', en: '0.5 mol is half a packet: 3.011 × 10²³ iron atoms.' } },
              { text: { vi: '56 g sắt', en: '56 g of iron' }, bucket: 'mass', feedback: { vi: 'Đây là khối lượng, đo bằng gam. Đổi ra số mol thì được n = 56 / 56 = 1 mol.', en: 'This is a mass in grams. As moles: n = 56 / 56 = 1 mol.' } },
              { text: { vi: '49,58 L khí nitrogen', en: '49.58 L of nitrogen' }, bucket: 'volume', feedback: { vi: 'Lít là đơn vị thể tích. Ở điều kiện chuẩn, 49,58 L khí là 2 mol.', en: 'Litres are a volume. At standard conditions 49.58 L of gas is 2 mol.' } }
            ],
            explain: { vi: 'Gam đo khối lượng, lít đo thể tích, còn mol đếm số hạt. Ba đại lượng nối với nhau qua n = m / M và n = V / 24,79.', en: 'Grams measure mass, litres measure volume, and moles count particles. They are linked by n = m / M and n = V / 24.79.' } },

          { id: 'p-liquid-error', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Nam tính: "2 mol nước lỏng chiếm 2 × 24,79 = 49,58 L." Nam sai ở đâu?', en: 'Nam works out: "2 mol of liquid water take up 2 × 24.79 = 49.58 L." Where is Nam wrong?' },
            options: [
              { text: { vi: 'Đó là nước lỏng, không phải chất khí', en: 'It is liquid water, not a gas' }, correct: true, feedback: { vi: '24,79 L chỉ dùng cho chất khí. 2 mol nước lỏng (36 g) chỉ chiếm khoảng 36 mL.', en: '24.79 L is for gases only. 2 mol of liquid water (36 g) take up only about 36 mL.' } },
              { text: { vi: 'Nam nhân sai, 2 × 24,79 không bằng 49,58', en: 'Nam multiplied wrongly: 2 × 24.79 is not 49.58' }, feedback: { vi: 'Nam nhân đúng rồi, 2 × 24,79 = 49,58. Lỗi nằm ở chỗ chọn sai công thức.', en: 'The multiplication is right: 2 × 24.79 = 49.58. The mistake is in choosing the formula.' } },
              { text: { vi: 'Phải chia cho 2 chứ không nhân với 2', en: 'He should divide by 2, not multiply' }, feedback: { vi: 'Nhiều mol hơn thì thể tích lớn hơn, nên nhân là hợp lí. Chỗ sai là chất này không phải khí.', en: 'More moles means more volume, so multiplying makes sense. The problem is that this is not a gas.' } },
              { text: { vi: 'Nam đúng, chất nào 1 mol cũng chiếm 24,79 L', en: 'Nam is right: 1 mol of anything takes 24.79 L' }, feedback: { vi: 'Chỉ chất khí mới vậy, vì phân tử khí ở rất xa nhau. Phân tử nước lỏng nằm sát nhau.', en: 'Only gases do, because gas molecules are far apart. Liquid water molecules are packed close.' } }
            ],
            explain: { vi: 'Thể tích mol 24,79 L chỉ áp dụng cho chất khí ở điều kiện chuẩn. Với chất lỏng hay chất rắn, phải đo thể tích hoặc dùng khối lượng riêng.', en: 'The molar volume 24.79 L only applies to gases at standard conditions. For liquids and solids, measure the volume or use the density.' } },

          { id: 'p-swap', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Trên cân có 1 mol nước (18 g). Nếu thay bằng 1 mol sắt thì sao?', en: 'The scale holds 1 mol of water (18 g). What if you swap it for 1 mol of iron?' },
            options: [
              { text: { vi: 'Số hạt giữ nguyên, cân chỉ 56 g', en: 'Same number of particles; the scale reads 56 g' }, correct: true, feedback: { vi: 'Vẫn là 1 mol nên vẫn có 6,022 × 10²³ hạt. Nguyên tử Fe nặng hơn nên cân chỉ 56 g.', en: 'Still 1 mol, so still 6.022 × 10²³ particles. Fe atoms are heavier, so the scale reads 56 g.' } },
              { text: { vi: 'Cân vẫn chỉ 18 g, vì vẫn là 1 mol', en: 'Still 18 g, because it is still 1 mol' }, feedback: { vi: '1 mol mỗi chất nặng khác nhau. 1 mol sắt nặng 56 g, không phải 18 g.', en: '1 mol of each substance weighs differently. 1 mol of iron is 56 g, not 18 g.' } },
              { text: { vi: 'Số hạt tăng lên, vì sắt nặng hơn nước', en: 'More particles, because iron is heavier' }, feedback: { vi: 'Khối lượng tăng vì mỗi hạt nặng hơn, còn số hạt vẫn là 6,022 × 10²³.', en: 'The mass goes up because each particle is heavier; the number is still 6.022 × 10²³.' } }
            ],
            explain: { vi: 'Cùng số mol thì cùng số hạt. Khối lượng còn phụ thuộc vào M của từng chất.', en: 'The same number of moles means the same number of particles. The mass also depends on each substance\'s M.' } },

          { id: 'p-moles-co2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Có 88 g khí carbon dioxide CO₂. Đó là bao nhiêu mol (C = 12, O = 16)?', en: 'You have 88 g of carbon dioxide, CO₂. How many moles is that (C = 12, O = 16)?' },
            answer: 2, tolerance: 0, unit: { vi: 'mol', en: 'mol' },
            commonErrors: [
              { value: 3872, feedback: { vi: 'Con đã nhân m với M rồi. Số mol là n = m / M, tức là phải chia.', en: 'You multiplied m by M. Moles are n = m / M: divide.' } },
              { value: 0.5, feedback: { vi: 'Con chia ngược rồi, phải lấy khối lượng chia cho M, tức là 88 / 44.', en: 'You divided the wrong way round: mass divided by M, 88 / 44.' } },
              { value: 3.142857, feedback: { vi: 'Con mới tính M = 12 + 16 = 28. CO₂ có 2 nguyên tử O nên M = 12 + 2 × 16 = 44.', en: 'You used M = 12 + 16 = 28. CO₂ has 2 O atoms, so M = 12 + 2 × 16 = 44.' } }
            ],
            wrongFeedback: { vi: 'Con tính M(CO₂) trước, rồi lấy khối lượng chia cho M.', en: 'Work out M(CO₂) first, then divide the mass by M.' },
            explain: { vi: 'M(CO₂) = 12 + 2 × 16 = 44 g/mol, nên n = 88 / 44 = 2 mol.', en: 'M(CO₂) = 12 + 2 × 16 = 44 g/mol, so n = 88 / 44 = 2 mol.' } },

          { id: 'p-particles', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Một bình chứa 3,011 × 10²³ phân tử khí oxygen O₂. Bình có bao nhiêu mol O₂?', en: 'A flask holds 3.011 × 10²³ molecules of oxygen, O₂. How many moles of O₂ is that?' },
            answer: 0.5, tolerance: 0, unit: { vi: 'mol', en: 'mol' },
            commonErrors: [
              { value: 2, feedback: { vi: 'Con chia ngược rồi. Số mol = số hạt chia cho 6,022 × 10²³, không phải ngược lại.', en: 'You divided the wrong way round. Moles = particles divided by 6.022 × 10²³, not the other way round.' } },
              { value: 1, feedback: { vi: '1 mol phải có 6,022 × 10²³ phân tử. Ở đây chỉ có một nửa số đó.', en: '1 mol would be 6.022 × 10²³ molecules. Here there are only half as many.' } },
              { value: 16, feedback: { vi: 'Con đang tính khối lượng (0,5 × 32 = 16 g). Câu này hỏi số mol.', en: 'That is the mass (0.5 × 32 = 16 g). The question asks for moles.' } }
            ],
            wrongFeedback: { vi: 'Con so số phân tử với số Avogadro 6,022 × 10²³ xem bằng bao nhiêu phần.', en: 'Compare the number of molecules with the Avogadro constant, 6.022 × 10²³: what fraction is it?' },
            explain: { vi: 'n = 3,011 × 10²³ / (6,022 × 10²³) = 0,5 mol. Số hạt chỉ bằng một nửa số Avogadro.', en: 'n = 3.011 × 10²³ / (6.022 × 10²³) = 0.5 mol. It is half the Avogadro constant.' } },

          { id: 'p-same-volume', type: 'mcq', kind: 'predict',
            prompt: { vi: 'Hai quả bóng cùng thể tích, cùng nhiệt độ và áp suất. Một quả chứa khí H₂, một quả chứa khí CO₂. Quả nào có nhiều phân tử hơn?', en: 'Two balloons have the same volume, temperature and pressure. One holds H₂, the other CO₂. Which has more molecules?' },
            options: [
              { text: { vi: 'Bằng nhau, vì cùng thể tích', en: 'The same, because the volumes are equal' }, correct: true, feedback: { vi: 'Cùng nhiệt độ và áp suất, cùng thể tích khí thì cùng số mol, nên cùng số phân tử.', en: 'At the same temperature and pressure, equal gas volumes hold equal moles, so equal numbers of molecules.' } },
              { text: { vi: 'Bóng CO₂, vì CO₂ nặng hơn', en: 'The CO₂ one, because CO₂ is heavier' }, feedback: { vi: 'Bóng CO₂ nặng hơn vì mỗi phân tử nặng hơn, chứ không phải vì có nhiều phân tử hơn.', en: 'The CO₂ balloon is heavier because each molecule is heavier, not because there are more.' } },
              { text: { vi: 'Bóng H₂, vì phân tử H₂ nhỏ hơn', en: 'The H₂ one, because H₂ molecules are smaller' }, feedback: { vi: 'Trong chất khí, các phân tử ở rất xa nhau nên kích thước phân tử gần như không ảnh hưởng tới thể tích.', en: 'In a gas the molecules are very far apart, so their size hardly affects the volume.' } }
            ],
            explain: { vi: 'Ở cùng nhiệt độ và áp suất, thể tích khí chỉ phụ thuộc vào số mol, không phụ thuộc vào đó là khí gì.', en: 'At the same temperature and pressure, a gas volume depends only on the number of moles, not on which gas it is.' } },

          { id: 'p-steps', type: 'order', kind: 'explain',
            prompt: { vi: 'Con hãy xếp các bước tính thể tích của 64 g khí oxygen O₂ ở điều kiện chuẩn theo đúng thứ tự.', en: 'Put the steps for finding the volume of 64 g of oxygen, O₂, at standard conditions in order.' },
            items: [
              { text: { vi: 'Đọc công thức O₂: phân tử có 2 nguyên tử O, mỗi nguyên tử 16 amu', en: 'Read the formula O₂: 2 O atoms, 16 amu each' } },
              { text: { vi: 'Tính M(O₂) = 2 × 16 = 32 g/mol', en: 'Work out M(O₂) = 2 × 16 = 32 g/mol' } },
              { text: { vi: 'Tính n = 64 / 32 = 2 mol', en: 'Work out n = 64 / 32 = 2 mol' } },
              { text: { vi: 'Tính V = 2 × 24,79 = 49,58 L', en: 'Work out V = 2 × 24.79 = 49.58 L' } }
            ],
            wrongFeedback: { vi: 'Khối lượng không đổi thẳng ra thể tích được. Con phải đi qua số mol, từ m tìm n rồi từ n tìm V.', en: 'Mass does not turn straight into volume. Go through moles: from m find n, then from n find V.' },
            explain: { vi: 'Số mol là cây cầu nối khối lượng với thể tích: m → n = m / M → V = n × 24,79.', en: 'Moles are the bridge between mass and volume: m → n = m / M → V = n × 24.79.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Biết khí nào nặng hơn hay nhẹ hơn không khí giúp con giữ an toàn trong bếp và khi xuống những chỗ sâu, kín.', en: 'Knowing which gases are heavier or lighter than air keeps you safe in the kitchen and in deep, closed places.' },
        figure: { svg: picApply, alt: { vi: 'Bên trái: bình gas đun bếp chứa butane C₄H₁₀ (M = 58). Bên phải: một ngọn nến được thả bằng dây xuống giếng sâu, nơi có thể có khí CO₂ (M = 44).', en: 'Left: a cooking gas bottle with butane, C₄H₁₀ (M = 58). Right: a candle lowered on a string into a deep well, where there may be CO₂ (M = 44).' } },
        questions: [
          { id: 'a-gas-leak', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Khí gas đun bếp có butane C₄H₁₀ (M = 58 g/mol). Nếu bình gas bị rò, khí này dồn nhiều nhất ở đâu?', en: 'Cooking gas contains butane, C₄H₁₀ (M = 58 g/mol). If the gas bottle leaks, where does most of it collect?' },
            options: [
              { text: { vi: 'Sát sàn nhà, vì d = 58 / 29 = 2', en: 'Near the floor, because d = 58 / 29 = 2' }, correct: true, feedback: { vi: 'Butane nặng gấp đôi không khí nên chìm xuống, dồn ở sát sàn và góc bếp.', en: 'Butane is twice as heavy as air, so it sinks and collects near the floor and in corners.' } },
              { text: { vi: 'Sát trần nhà, vì khí nào cũng bay lên', en: 'Near the ceiling, because all gases rise' }, feedback: { vi: 'Chỉ khí nhẹ hơn không khí (d < 1) mới bay lên. Butane có d = 2.', en: 'Only gases lighter than air (d < 1) rise. Butane has d = 2.' } },
              { text: { vi: 'Đều khắp phòng ngay, vì khí luôn trộn đều', en: 'Evenly through the room at once' }, feedback: { vi: 'Khí có trộn dần, nhưng khí nặng hơn không khí sẽ dồn ở dưới thấp trước.', en: 'Gases do mix slowly, but a gas heavier than air collects low down first.' } }
            ],
            explain: { vi: 'Vì khí gas nặng hơn không khí, khi rò cần mở cửa cho khí thoát ra theo lối thấp, và tuyệt đối không bật lửa hay công tắc điện.', en: 'Because cooking gas is heavier than air, open the doors so it can flow out low down, and never light a flame or flip a switch.' } },

          { id: 'a-well', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Trước khi xuống giếng sâu, người ta thường thả một ngọn nến đang cháy xuống trước để làm gì?', en: 'Before climbing down a deep well, people first lower a burning candle. What is it for?' },
            options: [
              { text: { vi: 'Xem khí CO₂ nặng có tụ ở đáy không', en: 'To check whether heavy CO₂ has collected at the bottom' }, correct: true, feedback: { vi: 'CO₂ có d ≈ 1,52 nên dễ tụ ở đáy giếng. Nến tắt nghĩa là dưới đó thiếu oxygen, người xuống sẽ rất nguy hiểm.', en: 'CO₂ has d ≈ 1.52, so it collects at the bottom of wells. If the candle goes out there is too little oxygen: very dangerous for a person.' } },
              { text: { vi: 'Xem khí H₂ nhẹ có tụ ở đáy không', en: 'To check whether light H₂ has collected at the bottom' }, feedback: { vi: 'Khí nhẹ như H₂ (d ≈ 0,07) sẽ bay lên chứ không tụ ở đáy. Khí đáng lo ở đây là CO₂.', en: 'A light gas like H₂ (d ≈ 0.07) rises; it does not collect at the bottom. The worry here is CO₂.' } },
              { text: { vi: 'Để soi xem đáy giếng có nước hay không', en: 'To see whether there is water at the bottom' }, feedback: { vi: 'Soi thì dùng đèn pin là đủ. Người ta dùng nến vì nến sẽ tắt khi thiếu oxygen.', en: 'A torch would do for looking. A candle is used because it goes out when there is too little oxygen.' } }
            ],
            explain: { vi: 'Khí nặng hơn không khí, như CO₂, dồn xuống chỗ trũng và kín. Nến cháy cần oxygen, nên nến tắt là lời cảnh báo.', en: 'Gases heavier than air, like CO₂, sink into low, closed places. A candle needs oxygen to burn, so if it goes out, that is a warning.' } },

          { id: 'a-co2-mass', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Một bình chứa 4,958 L khí CO₂ ở điều kiện chuẩn. Khí trong bình nặng bao nhiêu gam (C = 12, O = 16)?', en: 'A flask holds 4.958 L of CO₂ at standard conditions. What is the mass of the gas in grams (C = 12, O = 16)?' },
            answer: 8.8, tolerance: 0.01, unit: { vi: 'g', en: 'g' },
            commonErrors: [
              { value: 0.2, feedback: { vi: '0,2 là số mol. Con còn phải nhân với M = 44 để ra khối lượng.', en: '0.2 is the number of moles. Multiply by M = 44 to get the mass.' } },
              { value: 218.152, feedback: { vi: 'Con đã nhân thẳng thể tích với M. Phải đổi thể tích ra số mol trước: n = 4,958 / 24,79.', en: 'You multiplied the volume by M. First turn the volume into moles: n = 4.958 / 24.79.' } }
            ],
            wrongFeedback: { vi: 'Con làm hai bước: từ V tìm n = V / 24,79, rồi từ n tìm m = n × M.', en: 'Two steps: from V find n = V / 24.79, then from n find m = n × M.' },
            explain: { vi: 'n = 4,958 / 24,79 = 0,2 mol; m = 0,2 × 44 = 8,8 g.', en: 'n = 4.958 / 24.79 = 0.2 mol; m = 0.2 × 44 = 8.8 g.' } },

          { id: 'a-water-mol', type: 'mcq', kind: 'connect',
            figure: {
              svg: pic(
                lab(200, 36, 'Bài trước: Phản ứng → Mol', 'Earlier: Reactions → Moles', PURPLE, 22) +
                box(14, 74, 372, 140, TEAL, '#f0fdfa') +
                T(200, 112, '2H₂ + O₂', '2H₂ + O₂', { size: 26, weight: 800, fill: INK }) +
                lab(200, 148, '2 mol (4 g) + 1 mol (32 g)', '2 mol (4 g) + 1 mol (32 g)', TEAL, 22) +
                lab(200, 180, 'Tổng: 36 g', 'Total: 36 g', INK, 22) +
                arrow(200, 220, 200, 250, INK, 4) +
                box(14, 256, 372, 124, GREEN, '#f0fdf4') +
                T(200, 294, '2H₂O', '2H₂O', { size: 26, weight: 800, fill: GREEN }) +
                lab(200, 330, '2 mol × 18 g/mol', '2 mol × 18 g/mol', GREEN, 22) +
                lab(200, 364, '= ? g', '= ? g', PURPLE, 24) +
                lab(200, 418, 'Hệ số = tỉ lệ số mol', 'Coefficients = mole ratio', INK, 22), 456),
              alt: { vi: 'Sơ đồ nối phương trình 2H₂ + O₂ → 2H₂O với khối lượng mol: 2 mol H₂ (4 g) + 1 mol O₂ (32 g) tạo 2 mol H₂O.', en: 'Diagram linking 2H₂ + O₂ → 2H₂O to molar mass: 2 mol H₂ (4 g) + 1 mol O₂ (32 g) yields 2 mol H₂O.' }
            },
            prompt: { vi: 'Ở bài trước con đã gặp 2H₂ + O₂ → 2H₂O. Nếu 2 mol H₂ (4 g) phản ứng hết với 1 mol O₂ (32 g), con thu được bao nhiêu gam nước?', en: 'In the last lesson you met 2H₂ + O₂ → 2H₂O. If 2 mol of H₂ (4 g) react fully with 1 mol of O₂ (32 g), how many grams of water do you get?' },
            options: [
              { text: { vi: '36 g, tức 2 mol H₂O', en: '36 g, which is 2 mol of H₂O' }, correct: true, feedback: { vi: '2 mol H₂O nặng 2 × 18 = 36 g, đúng bằng 4 + 32. Nguyên tử không mất đi nên khối lượng cũng không mất.', en: '2 mol of H₂O is 2 × 18 = 36 g, exactly 4 + 32. No atoms are lost, so no mass is lost.' } },
              { text: { vi: '18 g, vì M của nước là 18', en: '18 g, because water has M = 18' }, feedback: { vi: '18 g chỉ là 1 mol nước. Phương trình tạo ra 2 mol H₂O, ứng với hệ số 2.', en: '18 g is only 1 mol of water. The equation gives 2 mol of H₂O: the coefficient 2.' } },
              { text: { vi: '54 g, vì có 2 + 1 = 3 mol', en: '54 g, because there are 2 + 1 = 3 mol' }, feedback: { vi: 'Số mol chất phản ứng không cộng thẳng thành số mol sản phẩm. Theo phương trình chỉ có 2 mol H₂O.', en: 'Moles of reactants do not simply add up to moles of product. The equation gives only 2 mol of H₂O.' } }
            ],
            explain: { vi: 'Hệ số trong phương trình cho biết tỉ lệ số mol: 2 mol H₂ : 1 mol O₂ : 2 mol H₂O. Đổi ra gam thì hai vế cùng là 36 g.', en: 'The coefficients give the mole ratio: 2 mol H₂ : 1 mol O₂ : 2 mol H₂O. In grams both sides are 36 g.' } },

          { id: 'a-nh3', type: 'mcq', kind: 'connect',
            prompt: { vi: 'Ở lớp 7, con đã tính khối lượng phân tử NH₃ là 17 amu. Vậy 1 mol khí NH₃ nặng bao nhiêu?', en: 'In grade 7 you found that the molecular mass of NH₃ is 17 amu. So what is the mass of 1 mol of NH₃?' },
            options: [
              { text: { vi: '17 g', en: '17 g' }, correct: true, feedback: { vi: 'Khối lượng mol có cùng con số với khối lượng phân tử: M(NH₃) = 17 g/mol.', en: 'The molar mass has the same number as the molecular mass: M(NH₃) = 17 g/mol.' } },
              { text: { vi: '17 amu', en: '17 amu' }, feedback: { vi: '17 amu là khối lượng của một phân tử thôi. 1 mol có 6,022 × 10²³ phân tử, nặng 17 g.', en: '17 amu is the mass of one molecule only. 1 mol has 6.022 × 10²³ molecules and weighs 17 g.' } },
              { text: { vi: '4 g, vì NH₃ có 4 nguyên tử', en: '4 g, because NH₃ has 4 atoms' }, feedback: { vi: 'Không đếm số nguyên tử mà cộng khối lượng nguyên tử: 14 + 3 × 1 = 17.', en: 'Do not count the atoms; add their masses: 14 + 3 × 1 = 17.' } }
            ],
            explain: { vi: 'Khối lượng phân tử tính bằng amu cho một hạt. Khối lượng mol cùng con số nhưng tính bằng g/mol, cho 6,022 × 10²³ hạt.', en: 'Molecular mass in amu is for one particle. Molar mass has the same number but in g/mol, for 6.022 × 10²³ particles.' } }
        ],
        mission: { vi: 'Con cùng bố mẹ dùng cân nhà bếp cân 18 g nước, chỉ hơn một thìa canh một chút. Đó là 1 mol nước, có tới 6,022 × 10²³ phân tử. Cân thêm 58,5 g muối ăn (1 mol NaCl). Con thấy lượng nước và lượng muối nhiều ít khác nhau ra sao?', en: 'With a parent: use a kitchen scale to weigh 18 g of water, just over a tablespoon. That is 1 mol of water, 6.022 × 10²³ molecules. Then weigh 58.5 g of table salt (1 mol of NaCl). How big does each heap look?' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'what-mol', front: { vi: 'Mol là gì?', en: 'What is a mole?' },
            back: { vi: 'Mol là lượng chất có chứa 6,022 × 10²³ hạt (nguyên tử hoặc phân tử) của chất đó. Mol đếm số hạt, giống như "tá" đếm trứng.', en: 'A mole is the amount of a substance that holds 6.022 × 10²³ of its particles (atoms or molecules). It counts particles, like a dozen counts eggs.' },
            figure: { svg: picPackets, alt: { vi: '1 tá = 12 quả, 1 ram = 500 tờ, 1 mol = 6,022 × 10²³ hạt.', en: '1 dozen = 12, 1 ream = 500, 1 mol = 6.022 × 10²³ particles.' } } },
          { id: 'avogadro', front: { vi: 'Số Avogadro bằng bao nhiêu?', en: 'What is the Avogadro constant?' },
            back: { vi: 'Khoảng 6,022 × 10²³. Đó là số hạt có trong 1 mol chất.', en: 'About 6.022 × 10²³. It is the number of particles in 1 mol of a substance.' } },
          { id: 'molar-mass', front: { vi: 'Khối lượng mol M là gì? M của H₂O bằng bao nhiêu?', en: 'What is molar mass M? What is M for H₂O?' },
            back: { vi: 'M là khối lượng của 1 mol chất, tính bằng g/mol, có cùng con số với khối lượng phân tử theo amu. M(H₂O) = 2 × 1 + 16 = 18 g/mol.', en: 'M is the mass of 1 mol of a substance in g/mol, the same number as its molecular mass in amu. M(H₂O) = 2 × 1 + 16 = 18 g/mol.' } },
          { id: 'n-from-mass', front: { vi: 'Có 36 g nước. Đó là bao nhiêu mol?', en: 'You have 36 g of water. How many moles is that?' },
            back: { vi: 'n = m / M = 36 / 18 = 2 mol.', en: 'n = m / M = 36 / 18 = 2 mol.' } },
          { id: 'same-mass-myth', front: { vi: '1 mol than và 1 mol sắt có nặng bằng nhau không?', en: 'Do 1 mol of charcoal and 1 mol of iron weigh the same?' },
            back: { vi: 'Không. Hai bên có cùng số hạt nhưng nguyên tử Fe nặng hơn: 1 mol C nặng 12 g, 1 mol Fe nặng 56 g.', en: 'No. They have the same number of particles, but Fe atoms are heavier: 1 mol of C is 12 g, 1 mol of Fe is 56 g.' } },
          { id: 'molar-volume', front: { vi: 'Ở điều kiện chuẩn, 1 mol chất khí chiếm bao nhiêu lít? Điều kiện chuẩn là gì?', en: 'At standard conditions, how many litres does 1 mol of gas take up? What are standard conditions?' },
            back: { vi: '24,79 L, khí nào cũng vậy. Điều kiện chuẩn là 25 °C và 1 bar. Khi đó n = V / 24,79.', en: '24.79 L, for any gas. Standard conditions are 25 °C and 1 bar. Then n = V / 24.79.' } },
          { id: 'liquid-myth', front: { vi: '1 mol nước lỏng có chiếm 24,79 L không?', en: 'Does 1 mol of liquid water take up 24.79 L?' },
            back: { vi: 'Không. 24,79 L chỉ dùng cho chất khí. 1 mol nước lỏng (18 g) chỉ chiếm khoảng 18 mL.', en: 'No. 24.79 L is for gases only. 1 mol of liquid water (18 g) takes up only about 18 mL.' },
            figure: { svg: picLiquid, alt: { vi: 'Khối 24,79 L của 1 mol khí bên cạnh khối 18 mL nhỏ xíu của 1 mol nước lỏng.', en: 'The 24.79 L cube of 1 mol of gas beside the tiny 18 mL cube of 1 mol of liquid water.' } } },
          { id: 'rel-density', front: { vi: 'Tính tỉ khối của khí A so với khí B, và so với không khí thế nào?', en: 'How do you find the relative density of gas A to gas B, and to air?' },
            back: { vi: 'd(A/B) = M(A) / M(B). So với không khí: d = M(A) / 29. d > 1 thì khí A nặng hơn, d < 1 thì nhẹ hơn.', en: 'd(A/B) = M(A) / M(B). Against air: d = M(A) / 29. If d > 1 gas A is heavier; if d < 1 it is lighter.' } },
          { id: 'atoms-myth', front: { vi: 'CH₄ có 5 nguyên tử, O₂ có 2 nguyên tử. Khí nào nhẹ hơn?', en: 'CH₄ has 5 atoms, O₂ has 2. Which gas is lighter?' },
            back: { vi: 'CH₄ nhẹ hơn, vì M(CH₄) = 16 còn M(O₂) = 32. Nặng nhẹ do M quyết định, chứ không phải số nguyên tử.', en: 'CH₄ is lighter: M(CH₄) = 16 but M(O₂) = 32. M decides, not the number of atoms.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("c8-mole", [
 {
  "q": "p-same-volume",
  "img": "two-equal-balloons",
  "h": 225,
  "alt": {
   "vi": "Hai quả bóng bay tròn có kích thước bằng hệt nhau, một quả xanh nhạt và một quả vàng nhạt, đặt cạnh nhau trên bàn thí nghiệm.",
   "en": "Two identical smooth round inflated balloons of the same size, one light blue and one pale yellow, resting side by side on a lab table."
  }
 },
 {
  "q": "a-gas-leak",
  "img": "kitchen-gas-cylinder",
  "h": 225,
  "alt": {
   "vi": "Một bình gas nấu ăn bằng kim loại màu xanh dương nhạt đứng thẳng trên nền gạch cạnh bếp gas inox trong phòng bếp.",
   "en": "A smooth light blue metal cooking gas cylinder standing upright on a tiled kitchen floor beside a stainless steel gas stove."
  }
 },
 {
  "q": "a-well",
  "img": "village-deep-well",
  "h": 225,
  "alt": {
   "vi": "Một chiếc giếng sâu xây thành đá tròn truyền thống ở sân quê Việt Nam, trên thành giếng đặt một cuộn dây thừng gọn gàng.",
   "en": "A traditional round stone-rimmed deep village well in a quiet Vietnamese courtyard with a coiled rope resting on the stone edge."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
