/* [Opus] c8-mole - The mole and relative density of gases (Science 8, Chapter I).
 * All words, questions and pictures are original (no textbook text or figures).
 * Pictures reuse the drawing kit of the widget (KL.widgets['c8-mole/mole-scale'].model.draw), same atom-ball colours as
 * c8-reactions: every atom is a <circle class="atom atom-X">, every scale display a <text class="reading">,
 * every egg an <ellipse class="egg">, every packet a <rect class="packet">, every balloon an <ellipse class="balloon">.
 * Numbers: N_A = 6,022 x 10^23; standard conditions 25 °C, 1 bar: 24,79 L/mol; air 29 g/mol.
 * Atomic masses: H 1, C 12, N 14, O 16, Na 23, S 32, Cl 35,5, Ca 40, Fe 56 (the games also use Au 197).
 * Version 8: four guess-first games; Why in 14 short lines, one picture each.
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
  /* Labels: Vietnamese and shared text at least 21, English at least 18 (KL.svg.t draws English at 0.8, so a two-language label is 23). */
  function lab(x, y, vi, en, color, size) { return T(x, y, vi, en, { size: size || 23, weight: 700, fill: color || INK }); }
  /** Text that is the same in both languages. */
  function one(x, y, s, color, size, anchor) { return T(x, y, s, s, { size: size || 21, weight: 800, fill: color || INK, anchor: anchor }); }
  function box(x, y, w, h, stroke, fill) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + (fill || '#fff') + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  /** Egg tray with exactly 12 eggs (2 rows of 6), top-left corner (x, y), 264 x 76. */
  /** A molecule with big balls, each letter clear of every outline (the ball touches or just overlaps its neighbour). */
  function big(formula, cx, cy) {
    function at(sym, dx, dy) { return ball(cx + dx, cy + dy, sym, true, 18); }
    if (formula === 'H2O') return at('H', -28, 20) + at('H', 28, 20) + at('O', 0, -4);
    if (formula === 'CO2') return at('O', -36, 0) + at('O', 36, 0) + at('C', 0, 0);
    if (formula === 'O2') return at('O', -18, 0) + at('O', 18, 0);
    return at('H', -27, -27) + at('H', 27, -27) + at('H', -27, 27) + at('H', 27, 27) + at('C', 0, 0);   // CH4
  }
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
  /* four molecules of one gas, staggered inside a 110 x 110 box centred on (cx, cy), scale 0.6, never touching each other */
  function four(formula, cx, cy) {
    return [[-24, -38], [24, -13], [-24, 13], [24, 38]].map(function (p) { return molAt(formula, cx + p[0], cy + p[1], 0.6, false); }).join('');
  }

  /* ---------------- hook: 12 g of carbon and 56 g of iron ---------------- */
  var picHook = pic(
    lab(100, 32, 'Than (C)', 'Charcoal (C)') + lab(300, 32, 'Bột sắt (Fe)', 'Iron powder (Fe)') +
    D.coal(100, 150, 1.5) + D.filings(300, 150, 96, 30) +
    scale(100, 150, '12 g', 140) + scale(300, 150, '56 g', 140) +
    one(200, 128, '?', PURPLE, 40), 212);

  /* ---------------- why: chain 1 (counting in packets) ---------------- */
  var picDozen = pic(tray(68, 30) +
    lab(200, 146, '1 tá trứng = 12 quả', '1 dozen eggs = 12 eggs') +
    lab(200, 204, 'Đếm theo gói thì nhanh hơn', 'Counting in groups is quicker', TEAL), 240);

  var picPackets = pic(
    '<g transform="translate(8 60) scale(0.41)">' + tray(0, 0) + '</g>' +
    ream(178, 98) + D.sack(305, 112, 92, 92, '#fde68a', '#a16207') +
    lab(62, 146, '1 tá', '1 dozen') + lab(178, 146, '1 ram giấy', '1 ream') + one(305, 146, '1 mol', PURPLE, 23) +
    lab(62, 204, '12 quả', '12 eggs', TEAL) + lab(178, 204, '500 tờ', '500 sheets', TEAL) +
    lab(305, 176, '6,022 × 10²³', '6.022 × 10²³', PURPLE) + lab(305, 228, 'hạt', 'particles', PURPLE), 264);

  var picSacks = pic(
    D.sack(103, 162, 176, 146, '#fef3c7', '#a16207') + D.sack(297, 162, 176, 146, '#fef3c7', '#a16207') +
    ball(76, 106, 'C', false) + ball(118, 84, 'C', false) + ball(126, 130, 'C', false) +
    mol('H2O', 284, 82, false) + mol('H2O', 302, 129, false) +
    one(103, 194, '1 mol') + one(297, 194, '1 mol') +
    lab(103, 224, 'nguyên tử C', 'C atoms') + lab(297, 224, 'phân tử H₂O', 'H₂O molecules') +
    lab(200, 278, 'Mỗi bao: 6,022 × 10²³ hạt', 'Each sack: 6.022 × 10²³ particles', PURPLE), 314);

  /* ---------------- why: chain 2 (molar mass) ---------------- */
  var picPans = pic(
    one(70, 36, '1 mol C') + one(200, 36, '1 mol H₂O') + one(330, 36, '1 mol Fe') +
    D.coal(70, 144, 1.15) + D.glass(200, 84, 144, 102, '#bfdbfe', INK, 28) + D.filings(330, 144, 84, 26) +
    scale(70, 144, '12 g', 116) + scale(200, 144, '18 g', 116) + scale(330, 144, '56 g', 116) +
    lab(200, 228, 'Cùng số hạt, khác số gam', 'Same count, different mass', PURPLE), 264);

  var picMcalc = pic(
    big('H2O', 72, 62) + big('CO2', 72, 156) +
    one(156, 58, 'M = 2 × 1 + 16', INK, 22, 'start') + one(156, 90, '= 18 g/mol', TEAL, 22, 'start') +
    one(156, 150, 'M = 12 + 2 × 16', INK, 22, 'start') + one(156, 182, '= 44 g/mol', TEAL, 22, 'start') +
    lab(200, 226, 'Cùng số với amu', 'Same number as in amu', TEAL), 262);

  var picNmM = pic(
    packets(110, 140, 'H2O', 3) + scale(110, 140, '54 g', 170) +
    one(300, 62, 'n = m / M', PURPLE, 26) + one(300, 116, 'n = 54 / 18', INK, 22) + one(300, 168, '= 3 mol', TEAL, 24), 202);

  /* ---------------- why: chain 3 (molar volume of gases) ---------------- */
  var picSameV = pic(
    ['H2', 'O2', 'CO2'].map(function (f, i) {
      var cx = 73 + i * 127;
      return one(cx, 34, ['1 mol H₂', '1 mol O₂', '1 mol CO₂'][i]) +
        '<rect class="gas-box" x="' + (cx - 56) + '" y="46" width="112" height="112" rx="6" fill="#f0f9ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
        four(f, cx, 102) + lab(cx, 186, '24,79 L', '24.79 L', BLUE);
    }).join('') +
    lab(200, 242, 'Cùng 1 mol, cùng thể tích', '1 mol each, same volume', TEAL), 278);

  var picStd = pic(
    thermometer(48, 160) + gauge(140, 104) +
    one(48, 196, '25 °C', RED) + one(140, 196, '1 bar') +
    D.cube(222, 62, 122) + lab(283, 116, '24,79 L', '24.79 L', BLUE) +
    lab(290, 212, 'cạnh ≈ 29 cm', 'side ≈ 29 cm'), 248);

  var picNV = pic(
    lab(200, 34, '74,37 L khí O₂', '74.37 L of O₂') +
    [100, 200, 300].map(function (x) { return D.cube(x - 31, 102, 46) + one(x - 3, 178, '1 mol', BLUE); }).join('') +
    lab(200, 222, 'n = 74,37 / 24,79 = 3 mol', 'n = 74.37 / 24.79 = 3 mol', PURPLE), 258);

  /* to scale: 24 790 mL / 18 mL = 1377 = 11.1^3, so the water cube side is 132 / 11.1 = 12 px */
  var picLiquid = pic(
    D.cube(30, 60, 132) + lab(96, 126, '24,79 L', '24.79 L', BLUE) +
    '<rect class="water-cube" x="294" y="180" width="12" height="12" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="1.5"/>' +
    arrow(300, 122, 300, 170, MUTED, 3) + one(300, 108, '18 mL', BLUE) +
    lab(96, 224, '1 mol khí', '1 mol of gas') + lab(300, 224, 'nước lỏng', 'liquid water'), 260);

  /* ---------------- why: chain 4 (relative density) ---------------- */
  var picFlasks = pic(
    one(110, 32, '1 mol O₂') + one(290, 32, '1 mol CO₂') + D.flask(110, 146) + D.flask(290, 146) +
    molAt('O2', 104, 101, 0.42, false) + molAt('O2', 116, 123, 0.42, false) +
    molAt('CO2', 285, 101, 0.42, false) + molAt('CO2', 295, 123, 0.42, false) +
    scale(110, 146, '32 g', 140) + scale(290, 146, '44 g', 140) +
    lab(200, 230, 'd = 44 / 32 = 1,375', 'd = 44 / 32 = 1.375', PURPLE), 266);

  var picAir = pic(
    lab(200, 32, 'Không khí: M ≈ 29 g/mol', 'Air: M ≈ 29 g/mol') +
    '<rect x="50" y="70" width="300" height="112" rx="10" fill="#f0f9ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    [[100, 98], [262, 94], [134, 154], [300, 152]].map(function (p) { return mol('N2', p[0], p[1], false); }).join('') + mol('O2', 196, 126, false) +
    lab(110, 214, '4 N₂ (28)', '4 of N₂ (28)', '#1d4ed8') + lab(290, 214, '1 O₂ (32)', '1 of O₂ (32)', RED), 250);

  var picBalloons = pic(
    '<rect x="16" y="20" width="368" height="206" fill="#fff" stroke="#94a3b8" stroke-width="2"/><rect x="16" y="226" width="368" height="8" fill="#d6d3d1"/>' +
    D.balloon(80, 64, 'H2', D.GAS_COLOR.H2[0], D.GAS_COLOR.H2[1], 56) + D.balloon(200, 64, 'CH4', D.GAS_COLOR.CH4[0], D.GAS_COLOR.CH4[1], 56) +
    D.balloon(310, 180, 'CO2', D.GAS_COLOR.CO2[0], D.GAS_COLOR.CO2[1], -1) +
    arrow(126, 110, 126, 58, GREEN, 4) + arrow(246, 110, 246, 58, GREEN, 4) + arrow(362, 128, 362, 180, RED, 4) +
    one(80, 206, 'M = 2') + one(200, 206, 'M = 16') + one(300, 124, 'M = 44'), 244);

  /* the myth: CH4 has 5 atoms (16 amu), O2 has 2 atoms (32 amu); the beam tips towards O2 */
  var picMyth = pic(
    D.balance(200, 36, 120, 10, function (x, y) { return mol('CH4', x, y - 36, false); }, function (x, y) { return mol('O2', x, y - 17, false); }, 110) +
    lab(90, 212, '5 nguyên tử', '5 atoms') + one(90, 266, 'CH₄: 16 amu') +
    lab(300, 212, '2 nguyên tử', '2 atoms', RED) + one(300, 266, 'O₂: 32 amu', RED), 286);

  /* ---------------- summary map ---------------- */
  var mapPic = (function () {
    var s = '<svg viewBox="0 0 400 638" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="638" rx="16" fill="#f8fafc"/>' +
      '<g stroke="#94a3b8" stroke-width="4"><path d="M102,262 L140,284 M298,262 L260,284 M140,334 L102,356 M260,334 L298,356"/></g>';
    s += box(4, 8, 192, 254, PURPLE) + D.sack(100, 116, 96, 96, '#fde68a', '#a16207') +
      one(100, 146, '1 mol', PURPLE, 23) + lab(100, 176, '6,022 × 10²³', '6.022 × 10²³', PURPLE) + lab(100, 228, 'hạt', 'particles', PURPLE);
    s += box(204, 8, 192, 254, TEAL) + packet(300, 130, 'H2O') + scale(300, 130, '18 g', 130) + one(300, 226, 'n = m / M', TEAL, 24);
    s += '<rect x="80" y="284" width="240" height="50" rx="18" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="4"/>' + one(200, 318, 'MOL', '#4c1d95', 26);
    s += box(4, 356, 192, 274, BLUE) + D.cube(54, 398, 72) + lab(100, 508, '24,79 L', '24.79 L', BLUE) + lab(100, 564, 'n = V / 24,79', 'n = V / 24.79', BLUE, 22);
    s += box(204, 356, 192, 274, ORANGE) +
      D.balloon(252, 404, 'H2', D.GAS_COLOR.H2[0], D.GAS_COLOR.H2[1], 24) + D.balloon(342, 440, 'CO2', D.GAS_COLOR.CO2[0], D.GAS_COLOR.CO2[1], -1) +
      one(300, 514, 'd(A/B) =', ORANGE) + one(300, 540, 'M(A) / M(B)', ORANGE) + lab(300, 570, 'Với không khí', 'Against air', ORANGE, 22) + one(300, 617, 'd = M / 29', ORANGE);
    return s + '</svg>';
  })();

  /* ---------------- apply: a gas bottle and a deep well; what lies at the bottom of the well is the question ---------------- */
  var picApply = pic(
    lab(100, 30, 'Bình gas', 'Gas bottle') + lab(300, 30, 'Giếng sâu', 'Deep well') +
    '<line x1="200" y1="14" x2="200" y2="240" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 6"/>' +
    '<rect x="60" y="90" width="80" height="112" rx="24" fill="#93c5fd" stroke="' + INK + '" stroke-width="2.5"/><rect x="88" y="74" width="24" height="18" rx="3" fill="' + INK + '"/>' +
    '<path d="M70,128 L130,128" stroke="#fff" stroke-width="3"/>' + one(100, 230, 'C₄H₁₀: M = 58') +
    '<path d="M214,96 L266,96 M334,96 L386,96" stroke="#78716c" stroke-width="5"/>' +
    '<rect x="268" y="96" width="64" height="132" fill="#e7e5e4"/>' +
    '<path d="M268,96 L268,228 L332,228 L332,96" fill="none" stroke="#78716c" stroke-width="4"/>' +
    one(300, 212, '?', PURPLE, 34), 254);

  /* a-water-mol: from the equation to moles; the mass of the water is what the question asks */
  var picWaterMol = pic(
    lab(200, 34, 'Bài trước: Phản ứng → Mol', 'Earlier: Reactions → Moles', PURPLE) +
    box(14, 76, 372, 88, TEAL, '#f0fdfa') + one(200, 112, '2H₂ + O₂', INK, 26) + one(200, 146, '2 mol (4 g) + 1 mol (32 g)', TEAL, 22) +
    arrow(200, 172, 200, 204, INK, 4) +
    box(14, 212, 372, 88, GREEN, '#f0fdf4') + one(200, 248, '2H₂O', GREEN, 26) + one(200, 284, '? g', PURPLE, 26) +
    lab(200, 334, 'Hệ số = tỉ lệ số mol', 'Coefficients = mole ratio'), 370);

  KL.registerLesson({
    id: 'c8-mole',
    version: 8,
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
        scenario: { vi: 'Con cân 12 g than (carbon) và 56 g bột sắt. Đống sắt nặng gần gấp 5 lần đống than.', en: 'You weigh 12 g of charcoal (carbon) and 56 g of iron powder. The iron is almost 5 times heavier than the charcoal.' },
        figure: { svg: picHook, alt: { vi: 'Hai cân điện tử. Cân trái có cục than, chỉ 12 g. Cân phải có đống bột sắt, chỉ 56 g. Ở giữa có dấu hỏi.', en: 'Two electronic scales. The left one holds a lump of charcoal and reads 12 g. The right one holds a heap of iron powder and reads 56 g. A question mark in between.' } },
        prompt: { vi: 'Đống nào có nhiều nguyên tử hơn?', en: 'Which heap has more atoms?' },
        options: [
          { text: { vi: 'Đống sắt, vì sắt nặng hơn', en: 'The iron, because it is heavier' } },
          { text: { vi: 'Đống than, vì nguyên tử C nhẹ hơn', en: 'The charcoal, as C atoms are lighter' } },
          { text: { vi: 'Hai đống có cùng số nguyên tử', en: 'Both have the same number of atoms' } },
          { text: { vi: 'Không biết được vì không đếm được', en: 'Impossible to know without counting' } }
        ],
        answer: 2,
        reveal: { vi: 'Một nguyên tử Fe nặng 56 amu, một nguyên tử C nặng 12 amu, đúng tỉ lệ 56 : 12 như hai đống. Vậy hai đống có **cùng số nguyên tử**, khoảng 6,022 × 10²³. Lượng chất ấy gọi là **1 mol**. Không đếm được từng hạt thì ta đem cân.', en: 'One Fe atom is 56 amu and one C atom is 12 amu, the same ratio 56 : 12 as the two heaps. So both heaps hold **the same number of atoms**, about 6.022 × 10²³. That amount is called **1 mole**. We cannot count the atoms one by one, so we weigh them.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Có bốn trò. Con đoán trước rồi mới thấy kết quả, và chỉ lần đoán đầu của mỗi câu được tính. Mỗi gói vàng trên hình là 1 mol: một gói để đếm hạt, giống như một tá để đếm trứng. Con đoán sai thì câu ấy chờ tới khi con đúng một câu mới.', en: 'There are four games. Guess first, then see the result; only your first guess on each case counts. Each yellow packet in the pictures is 1 mol: a packet for counting particles, as a dozen is for counting eggs. A case you miss waits until you get a new one right.' },
        widget: 'c8-mole/mole-scale',
        tasks: [
          { id: 'one-mol', auto: true, text: { vi: 'Trò **Đếm hạt**: bên nào nhiều hạt hơn? Con đoán đúng ngay lần đầu 4 câu.', en: '**Count**: which side has more particles? Get 4 cases right on the first guess.' } },
          { id: 'double', auto: true, text: { vi: 'Trò **Nặng nhẹ**: bên nào nặng hơn? Con đoán đúng ngay lần đầu 4 câu.', en: '**Weigh**: which side is heavier? Get 4 cases right on the first guess.' } },
          { id: 'gas', auto: true, text: { vi: 'Trò **Chiếm chỗ**: bên nào có thể tích lớn hơn? Con đoán đúng ngay lần đầu 4 câu.', en: '**Room**: which side takes up more volume? Get 4 cases right on the first guess.' } },
          { id: 'balloon', auto: true, text: { vi: 'Trò **Bóng bay**: bóng bay lên, lơ lửng hay chìm? Con đoán đúng ngay lần đầu 4 câu.', en: '**Balloons**: does it rise, float or sink? Get 4 cases right on the first guess.' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'chain', title: { vi: 'Mol là một gói hạt', en: 'A mole is a packet of particles' }, items: [
            { svg: picDozen, alt: { vi: 'Một khay trứng có 2 hàng, mỗi hàng 6 quả, tất cả 12 quả, tức là một tá.', en: 'An egg tray with 2 rows of 6 eggs, 12 eggs in all: one dozen.' },
              text: { vi: 'Trứng được đếm theo tá, mỗi tá 12 quả. Mua 5 tá là biết có 60 quả, khỏi đếm từng quả.', en: 'Eggs are counted by the dozen, 12 in each. Buy 5 dozen and you know there are 60, without counting.' } },
            { svg: picPackets, alt: { vi: 'Ba gói: một tá trứng có 12 quả, một ram giấy có 500 tờ, một mol có 6,022 × 10²³ hạt.', en: 'Three packets: a dozen eggs holds 12, a ream of paper holds 500 sheets, a mole holds 6.022 × 10²³ particles.' },
              text: { vi: 'Hạt quá nhỏ nên phải đếm bằng gói rất lớn: **1 mol** có **6,022 × 10²³** hạt. Số này gọi là **số Avogadro**.', en: 'Particles are so tiny that we need a huge packet: **1 mole** holds **6.022 × 10²³** particles. This number is the **Avogadro constant**.' } },
            { svg: picSacks, alt: { vi: 'Hai bao. Bao trái là 1 mol nguyên tử carbon, bao phải là 1 mol phân tử nước. Vài quả cầu trong bao chỉ để tượng trưng. Mỗi bao có 6,022 × 10²³ hạt.', en: 'Two sacks. The left one is 1 mol of carbon atoms, the right one 1 mol of water molecules. The few balls inside only stand for the particles. Each sack holds 6.022 × 10²³ particles.' },
              text: { vi: 'Hạt có thể là nguyên tử hoặc phân tử. 1 mol C gồm nguyên tử C, 1 mol H₂O gồm phân tử H₂O.', en: 'A particle can be an atom or a molecule: 1 mol of C is made of C atoms, 1 mol of H₂O of H₂O molecules.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Mol là đơn vị khối lượng."** Không phải. Mol đếm số hạt, giống như "tá" đếm trứng. Khối lượng thì đo bằng gam.', en: '**"The mole is a unit of mass."** No. The mole counts particles, as "dozen" counts eggs. Mass is measured in grams.' } },
          { type: 'chain', title: { vi: 'Khối lượng mol', en: 'Molar mass' }, items: [
            { svg: picPans, alt: { vi: 'Ba cân điện tử, mỗi cân 1 mol một chất: than chỉ 12 g, cốc nước chỉ 18 g, bột sắt chỉ 56 g.', en: 'Three electronic scales, each holding 1 mol of a substance: charcoal reads 12 g, a glass of water 18 g, iron powder 56 g.' },
              text: { vi: 'Khối lượng của 1 mol chất gọi là **khối lượng mol** (kí hiệu M). Mỗi chất một khác, vì hạt nặng nhẹ khác nhau.', en: 'The mass of 1 mol of a substance is its **molar mass** (symbol M). It differs because particles have different masses.' } },
            { svg: picMcalc, alt: { vi: 'Phân tử H₂O: M = 2 × 1 + 16 = 18 g/mol. Phân tử CO₂: M = 12 + 2 × 16 = 44 g/mol.', en: 'H₂O molecule: M = 2 × 1 + 16 = 18 g/mol. CO₂ molecule: M = 12 + 2 × 16 = 44 g/mol.' },
              text: { vi: 'M tính bằng **g/mol**, có cùng con số với khối lượng một hạt tính bằng amu mà con đã học ở lớp 7.', en: 'M is in **g/mol** and has the same number as the mass of one particle in amu, from grade 7.' } },
            { svg: picNmM, alt: { vi: 'Cân chỉ 54 g với 3 gói H₂O. Bên cạnh: n = m / M, n = 54 / 18 = 3 mol.', en: 'The scale reads 54 g with 3 packets of H₂O. Beside it: n = m / M, n = 54 / 18 = 3 mol.' },
              text: { vi: 'Muốn biết có mấy gói, đem cân rồi chia: **n = m / M** (n là số mol, m là số gam).', en: 'To find how many packets you have, weigh and divide: **n = m / M** (n is the moles, m the grams).' } }
          ] },
          { type: 'check', question: { id: 'c-o2-mass', type: 'mcq', kind: 'compute',
            prompt: { vi: 'Nước oxy già chứa hydrogen peroxide H₂O₂. Khối lượng của 1 mol H₂O₂ là bao nhiêu (H = 1, O = 16)?', en: 'Antiseptic peroxide solution contains hydrogen peroxide, H₂O₂. What is the mass of 1 mol of H₂O₂ (H = 1, O = 16)?' },
            options: [
              { text: { vi: '34 g', en: '34 g' }, correct: true,
                feedback: { vi: 'Phân tử H₂O₂ có 2 nguyên tử H và 2 nguyên tử O: 2 × 1 + 2 × 16 = 34 amu, vậy M = 34 g/mol.', en: 'An H₂O₂ molecule has 2 H atoms and 2 O atoms: 2 × 1 + 2 × 16 = 34 amu, so M = 34 g/mol.' } },
              { text: { vi: '17 g', en: '17 g' },
                feedback: { vi: 'Con mới tính một nguyên tử H và một nguyên tử O. Con xem lại chỉ số trong công thức.', en: 'You counted one H atom and one O atom. Look at the subscripts in the formula again.' } },
              { text: { vi: '18 g', en: '18 g' },
                feedback: { vi: '18 g là 1 mol nước H₂O. Phân tử H₂O₂ có thêm một nguyên tử O.', en: '18 g is 1 mol of water, H₂O. An H₂O₂ molecule has one more O atom.' } }
            ],
            explain: { vi: 'Khối lượng mol bằng tổng khối lượng các nguyên tử trong một phân tử, viết với đơn vị g/mol.', en: 'The molar mass is the sum of the atomic masses in one molecule, written in g/mol.' } } },
          { type: 'callout', kind: 'myth', text: { vi: '**"1 mol chất nào cũng nặng như nhau."** Số hạt thì bằng nhau, nhưng hạt Fe nặng hơn hạt C: 1 mol sắt 56 g, 1 mol than chỉ 12 g.', en: '**"1 mol of anything weighs the same."** The counts match, but an Fe atom is heavier than a C atom: 1 mol of iron is 56 g, 1 mol of charcoal only 12 g.' } },
          { type: 'chain', title: { vi: 'Thể tích mol của chất khí', en: 'Molar volume of gases' }, items: [
            { svg: picSameV, alt: { vi: 'Ba hộp bằng nhau: 1 mol H₂, 1 mol O₂, 1 mol CO₂. Mỗi hộp vẽ 4 phân tử nằm cách xa nhau. Hộp nào cũng là 24,79 L.', en: 'Three equal boxes: 1 mol of H₂, 1 mol of O₂, 1 mol of CO₂. Each box shows 4 molecules far apart. Every box is 24.79 L.' },
              text: { vi: 'Phân tử khí ở rất xa nhau. Cùng nhiệt độ và áp suất, 1 mol khí nào cũng chiếm thể tích gần như nhau.', en: 'Gas molecules are very far apart. At the same temperature and pressure, 1 mol of any gas takes up nearly the same volume.' } },
            { svg: picStd, alt: { vi: 'Nhiệt kế chỉ 25 °C, đồng hồ áp suất chỉ 1 bar. Một khối hộp 24,79 L, cạnh khoảng 29 cm.', en: 'A thermometer at 25 °C and a pressure gauge at 1 bar. A cube of 24.79 L, each side about 29 cm.' },
              text: { vi: 'Ở **điều kiện chuẩn** (25 °C, 1 bar), 1 mol chất khí chiếm **24,79 L**, cỡ một khối lập phương cạnh 29 cm.', en: 'At **standard conditions** (25 °C, 1 bar), 1 mol of gas takes up **24.79 L**, about a cube with 29 cm sides.' } },
            { svg: picNV, alt: { vi: '74,37 L khí O₂ ở 25 °C, 1 bar là ba khối, mỗi khối 1 mol. n = V / 24,79 = 74,37 / 24,79 = 3 mol.', en: '74.37 L of O₂ at 25 °C, 1 bar is three cubes, each 1 mol. n = V / 24.79 = 74.37 / 24.79 = 3 mol.' },
              text: { vi: 'Khí khó cân thì đo thể tích. Ở 25 °C, 1 bar: **n = V / 24,79** (V là số lít khí).', en: 'A gas is hard to weigh, so measure its volume. At 25 °C, 1 bar: **n = V / 24.79** (V is the litres of gas).' } },
            { svg: picLiquid, alt: { vi: 'Vẽ đúng tỉ lệ: 1 mol khí là khối lớn 24,79 L, còn 1 mol nước lỏng chỉ là khối nhỏ xíu 18 mL.', en: 'Drawn to scale: 1 mol of gas is a big 24.79 L cube; 1 mol of liquid water is a tiny 18 mL cube.' },
              text: { vi: 'Đừng dùng 24,79 L cho nước lỏng. Phân tử nước lỏng nằm sát nhau, nên 1 mol chỉ chiếm khoảng 18 mL.', en: 'Do not use 24.79 L for liquid water. Its molecules sit close together, so 1 mol takes up only about 18 mL.' } }
          ] },
          { type: 'check', question: { id: 'c-n2-volume', type: 'mcq', kind: 'compute',
            prompt: { vi: 'Ở điều kiện chuẩn (25 °C, 1 bar), 5 mol khí nitrogen N₂ chiếm thể tích bao nhiêu?', en: 'At standard conditions (25 °C, 1 bar), what volume do 5 mol of nitrogen gas, N₂, take up?' },
            options: [
              { text: { vi: '123,95 L', en: '123.95 L' }, correct: true,
                feedback: { vi: 'Mỗi mol chất khí ở 25 °C, 1 bar chiếm 24,79 L, nên 5 mol chiếm 5 × 24,79 = 123,95 L.', en: 'Each mole of gas at 25 °C, 1 bar takes 24.79 L, so 5 mol take 5 × 24.79 = 123.95 L.' } },
              { text: { vi: '24,79 L', en: '24.79 L' },
                feedback: { vi: 'Đó là thể tích của 1 mol khí ở 25 °C, 1 bar. Ở đây có 5 mol.', en: 'That is the volume of 1 mol of gas at 25 °C, 1 bar. Here there are 5 mol.' } },
              { text: { vi: '140 L', en: '140 L' },
                feedback: { vi: '5 × 28 = 140 là số gam, không phải số lít.', en: '5 × 28 = 140 is the mass in grams, not a volume in litres.' } }
            ],
            explain: { vi: 'Với chất khí ở điều kiện chuẩn (25 °C, 1 bar), V = n × 24,79 (lít), dù đó là khí gì.', en: 'For a gas at standard conditions (25 °C, 1 bar), V = n × 24.79 (litres), whatever the gas.' } } },
          { type: 'chain', title: { vi: 'Tỉ khối của chất khí', en: 'Relative density of gases' }, items: [
            { svg: picFlasks, alt: { vi: 'Hai bình bằng nhau, một bình 1 mol O₂, một bình 1 mol CO₂, trên hai cân. Phần khí cân được 32 g và 44 g. d = 44 / 32 = 1,375.', en: 'Two equal flasks on two scales, one with 1 mol of O₂, one with 1 mol of CO₂. The gas weighs 32 g and 44 g. d = 44 / 32 = 1.375.' },
              text: { vi: 'Hai bình khí cùng cỡ có cùng số mol, nên so M là đủ: **d(A/B) = M(A) / M(B)**, gọi là **tỉ khối**.', en: 'Two equal flasks of gas hold equal moles, so just compare M: **d(A/B) = M(A) / M(B)**, the **relative density** of A to B.' } },
            { svg: picAir, alt: { vi: 'Hộp không khí có 4 phân tử N₂ và 1 phân tử O₂. Khối lượng mol trung bình của không khí khoảng 29 g/mol.', en: 'A box of air with 4 N₂ molecules and 1 O₂ molecule. The average molar mass of air is about 29 g/mol.' },
              text: { vi: 'Không khí chủ yếu là N₂ và O₂, tính trung bình M ≈ 29 g/mol. So với không khí: **d = M / 29**.', en: 'Air is mostly N₂ and O₂, with an average M ≈ 29 g/mol. Against air: **d = M / 29**.' } },
            { svg: picBalloons, alt: { vi: 'Ba quả bóng cùng cỡ trên hình vẽ minh hoạ. Bóng H₂ (M = 2) và bóng CH₄ (M = 16) bay lên trần. Bóng CO₂ (M = 44) nằm dưới sàn.', en: 'Three same-sized balloons in a drawing. The H₂ (M = 2) and CH₄ (M = 16) balloons rise to the ceiling. The CO₂ balloon (M = 44) lies on the floor.' },
              text: { vi: 'd < 1: khí nhẹ hơn không khí, như H₂ (d ≈ 0,07). d > 1: nặng hơn, như CO₂ (d ≈ 1,52).', en: 'd < 1: lighter than air, like H₂ (d ≈ 0.07). d > 1: heavier than air, like CO₂ (d ≈ 1.52).' } },
            { svg: picMyth, alt: { vi: 'Cân đĩa: bên trái phân tử CH₄ có 5 nguyên tử, 16 amu; bên phải phân tử O₂ có 2 nguyên tử, 32 amu. Đĩa O₂ thấp hơn.', en: 'A balance: on the left a CH₄ molecule with 5 atoms, 16 amu; on the right an O₂ molecule with 2 atoms, 32 amu. The O₂ pan is lower.' },
              text: { vi: 'Đừng đếm nguyên tử để đoán nặng nhẹ. CH₄ có 5 nguyên tử mà vẫn nhẹ hơn O₂, vì M nhỏ hơn.', en: 'Do not count atoms to judge the weight. CH₄ has 5 atoms yet is lighter than O₂, because its M is smaller.' } }
          ] },
          { type: 'check', question: { id: 'c-ch4-air', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Khí acetylene C₂H₂ (M = 26 g/mol) dùng để hàn kim loại. Khí này nặng hơn hay nhẹ hơn không khí?', en: 'Acetylene gas, C₂H₂ (M = 26 g/mol), is used for welding metal. Is it heavier or lighter than air?' },
            options: [
              { text: { vi: 'Nhẹ hơn, d = 26 / 29 ≈ 0,90', en: 'Lighter, d = 26 / 29 ≈ 0.90' }, correct: true,
                feedback: { vi: 'd nhỏ hơn 1 nên acetylene nhẹ hơn không khí một chút.', en: 'd is less than 1, so acetylene is slightly lighter than air.' } },
              { text: { vi: 'Nặng hơn, vì có 4 nguyên tử', en: 'Heavier, as it has 4 atoms' },
                feedback: { vi: 'Số nguyên tử không quyết định nặng nhẹ. Con so M của khí này với M của không khí.', en: 'The number of atoms does not decide it. Compare the M of this gas with the M of air.' } },
              { text: { vi: 'Nặng hơn, d = 29 / 26 ≈ 1,12', en: 'Heavier, d = 29 / 26 ≈ 1.12' },
                feedback: { vi: 'Con chia ngược rồi. Khí cần so ở trên, không khí ở dưới.', en: 'You divided the wrong way round. The gas being compared goes on top, air below.' } }
            ],
            explain: { vi: 'd(A/B) = M(A) / M(B), trong đó khí cần so ở trên, khí làm mốc ở dưới. d < 1 là nhẹ hơn, d > 1 là nặng hơn.', en: 'd(A/B) = M(A) / M(B): the gas being compared goes on top, the reference gas below. d < 1 means lighter, d > 1 heavier.' } } },
          { type: 'callout', kind: 'warning', text: { vi: 'Bóng khí H₂, CH₄ chỉ là hình vẽ: tuyệt đối không làm thật, vì hai khí này rất dễ cháy nổ.', en: 'H₂ and CH₄ balloons are drawings only: never make them, as both gases catch fire and explode.' } },
          { type: 'callout', kind: 'warning', text: { vi: 'Ngửi thấy mùi gas: không châm lửa, không bật hay tắt công tắc điện, ra ngoài và báo người lớn ngay.', en: 'If you smell cooking gas: light nothing, touch no switch, go outside and tell an adult at once.' } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic,
          alt: { vi: 'Bản đồ: ở giữa là MOL. Trên trái: 1 mol là 6,022 × 10²³ hạt. Trên phải: cân 1 mol H₂O chỉ 18 g, n = m / M. Dưới trái: 1 mol khí ở điều kiện chuẩn (25 °C, 1 bar) là 24,79 L, n = V / 24,79. Dưới phải: bóng H₂ bay lên, bóng CO₂ nằm dưới, d(A/B) = M(A) / M(B), so với không khí lấy M chia 29.', en: 'Map: MOLE in the centre. Top left: 1 mol is 6.022 × 10²³ particles. Top right: a scale with 1 mol of H₂O reads 18 g, n = m / M. Bottom left: 1 mol of gas at standard conditions (25 °C, 1 bar) is 24.79 L, n = V / 24.79. Bottom right: an H₂ balloon rises, a CO₂ balloon lies low, d(A/B) = M(A) / M(B), against air divide M by 29.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: picPackets, alt: { vi: 'Một tá có 12 quả, một ram có 500 tờ, một mol có 6,022 × 10²³ hạt.', en: 'A dozen is 12, a ream is 500, a mole is 6.022 × 10²³ particles.' },
            text: { vi: '1 mol là 6,022 × 10²³ hạt, như 1 tá là 12 quả.', en: '1 mol is 6.022 × 10²³ particles, as 1 dozen is 12.' } },
          { svg: picPans, alt: { vi: '1 mol C nặng 12 g, 1 mol H₂O nặng 18 g, 1 mol Fe nặng 56 g.', en: '1 mol of C is 12 g, of H₂O 18 g, of Fe 56 g.' },
            text: { vi: 'M (g/mol) có cùng con số với khối lượng phân tử (amu).', en: 'M (g/mol) has the same number as the molecular mass (amu).' } },
          { svg: picNmM, alt: { vi: '54 g nước: n = 54 / 18 = 3 mol.', en: '54 g of water: n = 54 / 18 = 3 mol.' },
            text: { vi: 'Đổi khối lượng ra số mol: n = m / M.', en: 'From mass to moles: n = m / M.' } },
          { svg: picSameV, alt: { vi: '1 mol H₂, O₂ hay CO₂ ở 25 °C, 1 bar đều chiếm 24,79 L.', en: '1 mol of H₂, O₂ or CO₂ at 25 °C, 1 bar each takes up 24.79 L.' },
            text: { vi: 'Ở 25 °C, 1 bar, 1 mol chất khí nào cũng chiếm 24,79 L.', en: 'At 25 °C, 1 bar, 1 mol of any gas takes up 24.79 L.' } },
          { svg: picBalloons, alt: { vi: 'Bóng H₂ và CH₄ bay lên, bóng CO₂ nằm dưới sàn trên hình minh hoạ.', en: 'In the drawing, H₂ and CH₄ balloons rise; the CO₂ balloon lies on the floor.' },
            text: { vi: 'Tỉ khối d(A/B) = M(A) / M(B); so với không khí thì chia 29.', en: 'Relative density d(A/B) = M(A) / M(B); against air, divide by 29.' } }
        ],
        links: [
          { lesson: 'c7-molecules', note: { vi: 'Lớp 7 con đã tính khối lượng phân tử theo amu, như H₂O = 18 amu. Khối lượng mol có cùng con số đó, chỉ đổi đơn vị thành g/mol.', en: 'In grade 7 you worked out molecular masses in amu, such as H₂O = 18 amu. The molar mass has the same number, only the unit becomes g/mol.' } },
          { lesson: 'c8-reactions', note: { vi: 'Hệ số trong phương trình hoá học ở bài Phản ứng hoá học còn cho biết tỉ lệ số mol giữa các chất tham gia và sản phẩm.', en: 'The coefficients in a chemical equation from the Chemical Reactions lesson also give the mole ratio between reactants and products.' } }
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
              { text: { vi: '12 g than', en: '12 g of charcoal' }, bucket: 'mass', feedback: { vi: 'Gam (g) là đơn vị khối lượng. 12 g than cũng vừa đúng bằng 1 mol carbon.', en: 'Grams (g) measure mass. 12 g of charcoal happens to be 1 mol of carbon.' } },
              { text: { vi: '3 mol nước', en: '3 mol of water' }, bucket: 'amount', feedback: { vi: 'Mol dùng để đếm số hạt, nên 3 mol nước là 3 × 6,022 × 10²³ phân tử.', en: 'The mole counts particles: 3 mol of water is 3 × 6.022 × 10²³ molecules.' } },
              { text: { vi: '24,79 L khí oxygen', en: '24.79 L of oxygen' }, bucket: 'volume', feedback: { vi: 'Lít (L) là đơn vị thể tích. Ở 25 °C, 1 bar, đó là 1 mol chất khí.', en: 'Litres (L) measure volume. At 25 °C, 1 bar, that is 1 mol of gas.' } },
              { text: { vi: '1,5 mol sắt', en: '1.5 mol of iron' }, bucket: 'amount', feedback: { vi: '1,5 mol là một gói rưỡi, tức là 9,033 × 10²³ nguyên tử sắt.', en: '1.5 mol is one and a half packets: 9.033 × 10²³ iron atoms.' } },
              { text: { vi: '56 g sắt', en: '56 g of iron' }, bucket: 'mass', feedback: { vi: 'Đây là khối lượng, đo bằng gam. Đổi ra số mol thì được n = 56 / 56 = 1 mol.', en: 'This is a mass in grams. As moles: n = 56 / 56 = 1 mol.' } },
              { text: { vi: '40 L khí nitrogen', en: '40 L of nitrogen' }, bucket: 'volume', feedback: { vi: 'Lít là đơn vị thể tích.', en: 'Litres measure volume.' } }
            ],
            explain: { vi: 'Gam đo khối lượng, lít đo thể tích, còn mol đếm số hạt. Ba đại lượng nối với nhau qua n = m / M và n = V / 24,79 (chất khí, 25 °C, 1 bar).', en: 'Grams measure mass, litres measure volume, and moles count particles. They are linked by n = m / M and n = V / 24.79 (gas, 25 °C, 1 bar).' } },

          { id: 'p-liquid-error', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Ở 25 °C, 1 bar, Nam ghi: 0,1 mol khí methane chiếm 2,479 L và 0,1 mol cồn lỏng cũng chiếm 2,479 L. Nam ghi sai ở đâu?', en: 'At 25 °C, 1 bar, Nam writes: 0.1 mol of methane gas takes up 2.479 L, and 0.1 mol of liquid alcohol also takes up 2.479 L. What is wrong?' },
            options: [
              { text: { vi: 'Sai ở thể tích của cồn lỏng', en: 'The volume of the liquid alcohol' }, correct: true,
                feedback: { vi: '24,79 L/mol chỉ dùng cho chất khí. 0,1 mol cồn lỏng (4,6 g) chỉ chiếm khoảng 6 mL.', en: '24.79 L/mol works only for gases. 0.1 mol of liquid alcohol (4.6 g) takes up only about 6 mL.' } },
              { text: { vi: 'Sai ở thể tích của khí methane', en: 'The volume of the methane gas' },
                feedback: { vi: 'Methane là chất khí ở 25 °C, 1 bar, nên 0,1 × 24,79 = 2,479 L là đúng.', en: 'Methane is a gas at 25 °C, 1 bar, so 0.1 × 24.79 = 2.479 L is right.' } },
              { text: { vi: 'Sai cả hai, vì M khác nhau', en: 'Both volumes, because M differs' },
                feedback: { vi: 'M khác nhau làm khối lượng khác nhau. Thể tích của chất khí không phụ thuộc M.', en: 'A different M gives a different mass. The volume of a gas does not depend on M.' } },
              { text: { vi: 'Không sai, vì số mol bằng nhau', en: 'Nothing, because the moles match' },
                feedback: { vi: 'Cùng số mol thì cùng số phân tử. Thể tích chỉ bằng nhau khi cả hai đều là chất khí.', en: 'Equal moles mean equal numbers of molecules. Volumes match only if both are gases.' } }
            ],
            explain: { vi: 'Phân tử khí ở rất xa nhau nên khí nào cũng chiếm chỗ như nhau. Phân tử chất lỏng nằm sát nhau, muốn biết thể tích phải đo hoặc dùng khối lượng riêng.', en: 'Gas molecules are very far apart, so every gas takes the same room. Molecules in a liquid sit close together: measure the volume or use the density.' } },

          { id: 'p-swap', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Trên cân có 192 g lưu huỳnh (S = 32). Nếu thay bằng 192 g đồng (Cu = 64) thì số nguyên tử trên cân thay đổi thế nào?', en: 'The scale holds 192 g of sulfur (S = 32). If you swap it for 192 g of copper (Cu = 64), how does the number of atoms on the scale change?' },
            options: [
              { text: { vi: 'Còn một nửa', en: 'Half as many' }, correct: true,
                feedback: { vi: 'Cùng khối lượng mà nguyên tử Cu nặng gấp đôi nguyên tử S, nên số nguyên tử ít đi: từ 6 mol còn 3 mol.', en: 'Same mass, but each Cu atom is twice as heavy as an S atom, so there are fewer atoms: 6 mol becomes 3 mol.' } },
              { text: { vi: 'Giữ nguyên', en: 'The same number' },
                feedback: { vi: 'Cùng khối lượng chưa chắc cùng số nguyên tử. Con chia cho M của từng chất.', en: 'The same mass need not mean the same number of atoms. Divide by each M.' } },
              { text: { vi: 'Tăng gấp đôi', en: 'Twice as many' },
                feedback: { vi: 'Con thử nghĩ: mỗi hạt nặng gấp đôi thì trong 192 g có xếp được nhiều hạt hơn không?', en: 'Think: if each atom is twice as heavy, can 192 g hold more of them?' } }
            ],
            explain: { vi: 'n = m / M: 192 / 32 = 6 mol S, còn 192 / 64 = 3 mol Cu. Khối lượng như nhau, M lớn hơn thì số mol nhỏ hơn.', en: 'n = m / M: 192 / 32 = 6 mol of S, but 192 / 64 = 3 mol of Cu. For the same mass, a bigger M means fewer moles.' } },

          { id: 'p-moles-co2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Có 88 g khí carbon dioxide CO₂. Đó là bao nhiêu mol (C = 12, O = 16)?', en: 'You have 88 g of carbon dioxide, CO₂. How many moles is that (C = 12, O = 16)?' },
            answer: 2, tolerance: 0, unit: { vi: 'mol', en: 'mol' },
            commonErrors: [
              { value: 3872, feedback: { vi: 'Con đã nhân m với M rồi. Số mol là n = m / M, tức là phải chia.', en: 'You multiplied m by M. Moles are n = m / M: divide.' } },
              { value: 0.5, feedback: { vi: 'Con chia ngược rồi. Lấy số gam chia cho số gam của mỗi mol.', en: 'You divided the wrong way round. Divide the grams by the grams in each mole.' } },
              { value: 3.142857, feedback: { vi: 'Con mới tính M = 12 + 16 = 28. CO₂ có 2 nguyên tử O nên M = 12 + 2 × 16 = 44.', en: 'You used M = 12 + 16 = 28. CO₂ has 2 O atoms, so M = 12 + 2 × 16 = 44.' } }
            ],
            wrongFeedback: { vi: 'Con tính M(CO₂) trước, rồi lấy khối lượng chia cho M.', en: 'Work out M(CO₂) first, then divide the mass by M.' },
            explain: { vi: 'M(CO₂) = 12 + 2 × 16 = 44 g/mol, nên n = 88 / 44 = 2 mol.', en: 'M(CO₂) = 12 + 2 × 16 = 44 g/mol, so n = 88 / 44 = 2 mol.' } },

          { id: 'p-particles', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Một bình chứa 3,011 × 10²³ phân tử khí oxygen O₂. Bình có bao nhiêu mol O₂?', en: 'A flask holds 3.011 × 10²³ molecules of oxygen, O₂. How many moles of O₂ is that?' },
            answer: 0.5, tolerance: 0, unit: { vi: 'mol', en: 'mol' },
            commonErrors: [
              { value: 2, feedback: { vi: 'Con chia ngược rồi. Số mol = số hạt chia cho 6,022 × 10²³, không phải ngược lại.', en: 'You divided the wrong way round. Moles = particles divided by 6.022 × 10²³, not the other way round.' } },
              { value: 1, feedback: { vi: '1 mol phải có 6,022 × 10²³ phân tử. Con so số phân tử trong đề với số này nhé.', en: '1 mol would be 6.022 × 10²³ molecules. Compare that with the number in the question.' } },
              { value: 16, feedback: { vi: 'Con đang tính ra số gam. Câu này hỏi số mol.', en: 'That is a mass in grams. The question asks for moles.' } }
            ],
            wrongFeedback: { vi: 'Con so số phân tử với số Avogadro 6,022 × 10²³ xem bằng bao nhiêu phần.', en: 'Compare the number of molecules with the Avogadro constant, 6.022 × 10²³: what fraction is it?' },
            explain: { vi: 'n = 3,011 × 10²³ / (6,022 × 10²³) = 0,5 mol. Số hạt chỉ bằng một nửa số Avogadro.', en: 'n = 3.011 × 10²³ / (6.022 × 10²³) = 0.5 mol. It is half the Avogadro constant.' } },

          { id: 'p-same-volume', type: 'mcq', kind: 'predict',
            prompt: { vi: 'Hai quả bóng cùng thể tích, nhiệt độ và áp suất. Quả xanh chứa 7 g khí N₂ (M = 28), quả vàng chứa khí CO₂ (M = 44). Khí CO₂ nặng bao nhiêu?', en: 'Two balloons have the same volume, temperature and pressure. The blue one holds 7 g of N₂ (M = 28), the yellow one CO₂ (M = 44). What does the CO₂ weigh?' },
            options: [
              { text: { vi: '11 g', en: '11 g' }, correct: true,
                feedback: { vi: 'Cùng thể tích nên cùng số mol: 7 / 28 = 0,25 mol. Vậy CO₂ nặng 0,25 × 44 = 11 g.', en: 'Same volume, so the same moles: 7 / 28 = 0.25 mol. The CO₂ is 0.25 × 44 = 11 g.' } },
              { text: { vi: '7 g', en: '7 g' },
                feedback: { vi: 'Cùng thể tích thì cùng số phân tử, nhưng phân tử CO₂ nặng hơn phân tử N₂.', en: 'Same volume means the same number of molecules, but a CO₂ molecule is heavier than an N₂ molecule.' } },
              { text: { vi: '4,5 g', en: '4.5 g' },
                feedback: { vi: 'Con nhân ngược tỉ số rồi. Con so xem phân tử khí nào nặng hơn.', en: 'You used the ratio upside down. Check which gas has the heavier molecules.' } }
            ],
            explain: { vi: 'Cùng nhiệt độ và áp suất, hai thể tích khí bằng nhau có cùng số mol. Khối lượng khi đó tỉ lệ với M: 7 × 44 / 28 = 11 g.', en: 'At the same temperature and pressure, equal gas volumes hold equal moles. The masses then follow M: 7 × 44 / 28 = 11 g.' } },

          { id: 'p-steps', type: 'order', kind: 'explain',
            prompt: { vi: 'Con hãy xếp các bước tính thể tích của 40 g khí methane CH₄ ở điều kiện chuẩn (25 °C, 1 bar) theo đúng thứ tự.', en: 'Put the steps for finding the volume of 40 g of methane, CH₄, at standard conditions (25 °C, 1 bar) in order.' },
            items: [
              { text: { vi: 'Đọc công thức CH₄: 1 nguyên tử C và 4 nguyên tử H', en: 'Read the formula CH₄: 1 C atom and 4 H atoms' } },
              { text: { vi: 'Tính M(CH₄) = 12 + 4 × 1 = 16 g/mol', en: 'Work out M(CH₄) = 12 + 4 × 1 = 16 g/mol' } },
              { text: { vi: 'Tính n = 40 / 16 = 2,5 mol', en: 'Work out n = 40 / 16 = 2.5 mol' } },
              { text: { vi: 'Tính V = 2,5 × 24,79 = 61,975 L', en: 'Work out V = 2.5 × 24.79 = 61.975 L' } }
            ],
            wrongFeedback: { vi: 'Khối lượng không đổi thẳng ra thể tích được. Con phải đi qua số mol, từ m tìm n rồi từ n tìm V.', en: 'Mass does not turn straight into volume. Go through moles: from m find n, then from n find V.' },
            explain: { vi: 'Số mol là cây cầu nối khối lượng với thể tích chất khí ở 25 °C, 1 bar: m → n = m / M → V = n × 24,79.', en: 'Moles are the bridge between mass and gas volume at 25 °C, 1 bar: m → n = m / M → V = n × 24.79.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Biết khí nào nặng hơn hay nhẹ hơn không khí giúp con nhận ra nguy hiểm trong bếp và ở những chỗ sâu, kín.', en: 'Knowing which gases are heavier or lighter than air helps you spot dangers in the kitchen and in deep, closed places.' },
        figure: { svg: picApply, alt: { vi: 'Bên trái: bình gas đun bếp chứa butane C₄H₁₀ (M = 58). Bên phải: một giếng sâu, dưới đáy có dấu hỏi.', en: 'Left: a cooking gas bottle with butane, C₄H₁₀ (M = 58). Right: a deep well with a question mark at the bottom.' } },
        questions: [
          { id: 'a-gas-leak', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Khí gas đun bếp có butane C₄H₁₀ (M = 58 g/mol). Khi bình gas mới rò rỉ, khí này dồn nhiều nhất ở đâu?', en: 'Cooking gas contains butane, C₄H₁₀ (M = 58 g/mol). When a gas bottle first leaks, where does most of it collect?' },
            options: [
              { text: { vi: 'Thấp, sát sàn nhà bếp', en: 'Low down, near the floor' }, correct: true,
                feedback: { vi: 'Butane nặng gấp đôi không khí nên lúc mới rò sẽ dồn sát sàn và góc bếp, sau đó mới trộn dần vào phòng.', en: 'Butane is twice as heavy as air, so when it first leaks it pools near the floor and corners before gradually mixing.' } },
              { text: { vi: 'Cao, sát trần nhà bếp', en: 'High up, near the ceiling' },
                feedback: { vi: 'Chỉ khí có d < 1 mới bay lên. Con tính d của butane so với không khí xem.', en: 'Only gases with d < 1 rise. Work out d for butane against air.' } },
              { text: { vi: 'Đều khắp cả gian bếp', en: 'Evenly across the kitchen' },
                feedback: { vi: 'Khí có trộn dần thật, nhưng cần thời gian. Câu này hỏi lúc khí mới rò.', en: 'Gases do mix, but it takes time. The question is about the first moments of the leak.' } }
            ],
            explain: { vi: 'd = 58 / 29 = 2 nên lúc mới rò, butane dồn xuống thấp, sau đó trộn dần khắp phòng. Ngửi thấy mùi gas: không châm lửa, không bật hay tắt công tắc điện. Con ra ngoài ngay, chỉ mở cửa nếu cửa ở trên đường đi ra, báo người lớn và chỉ gọi điện khi đã ở ngoài.', en: 'd = 58 / 29 = 2, so butane first pools low down, then slowly mixes through the room. If you smell gas, do not light anything and do not flip any switch on or off. Go outside at once, open a door only if it is on your way out, tell an adult, and phone only from outside.' } },

          { id: 'a-well', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Máy đo đặt ở miệng một giếng sâu báo không khí bình thường. Có người định trèo xuống. Nhận xét nào đúng?', en: 'A gas meter held at the mouth of a deep well shows normal air. Someone wants to climb down. Which statement is right?' },
            options: [
              { text: { vi: 'Vẫn nguy hiểm, vì CO₂ nặng có thể tụ ở đáy giếng', en: 'Still dangerous: heavy CO₂ may lie at the bottom' }, correct: true,
                feedback: { vi: 'CO₂ có d ≈ 1,52 nên có thể tụ ở đáy mà miệng giếng không đo thấy. Không ai được xuống, kể cả khi có người đứng trên.', en: 'CO₂ has d ≈ 1.52, so it can collect at the bottom where a meter at the top misses it. Nobody goes down, even with someone waiting above.' } },
              { text: { vi: 'An toàn, không khí trong giếng chỗ nào cũng như nhau', en: 'Safe: the air is the same everywhere in the well' },
                feedback: { vi: 'Giếng sâu ít gió, không khí dưới đáy có thể khác hẳn trên miệng. Số đo ở miệng không nói gì về đáy.', en: 'A deep well has little moving air, so the bottom can be quite different from the top. A reading at the top says nothing about the bottom.' } },
              { text: { vi: 'An toàn, miễn là thả nến xuống mà nến vẫn cháy', en: 'Safe, as long as a lowered candle keeps burning' },
                feedback: { vi: 'Nến còn cháy không chứng minh được gì: vẫn có thể có khí độc khác hoặc thiếu oxygen. Gặp khí cháy, ngọn nến còn gây nổ.', en: 'A burning candle proves nothing: there may still be other toxic gases or too little oxygen for a person. With flammable gas it can cause an explosion.' } }
            ],
            explain: { vi: 'Không ai được xuống giếng: dù có người đi cùng, dù nến vẫn cháy, dù để cứu người. Thấy người bị ngạt dưới giếng, con báo người lớn và gọi 114 ngay. Chỉ đội cứu hộ có máy đo khí đưa xuống tận đáy và thiết bị thở mới được xuống.', en: 'Nobody may go down a well: not with others there, not with a candle still burning, not to save someone. If someone has collapsed in a well, tell an adult and call 114 (rescue in Vietnam) at once. Only a rescue team with a gas detector that reaches the bottom and breathing equipment may enter.' } },

          { id: 'a-co2-mass', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Một bình chứa 4,958 L khí CO₂ ở điều kiện chuẩn (25 °C, 1 bar). Khí trong bình nặng bao nhiêu gam (C = 12, O = 16)?', en: 'A flask holds 4.958 L of CO₂ at standard conditions (25 °C, 1 bar). What is the mass of the gas in grams (C = 12, O = 16)?' },
            answer: 8.8, tolerance: 0.01, unit: { vi: 'g', en: 'g' },
            commonErrors: [
              { value: 0.2, feedback: { vi: '0,2 là số mol. Con còn phải nhân với M = 44 để ra khối lượng.', en: '0.2 is the number of moles. Multiply by M = 44 to get the mass.' } },
              { value: 218.152, feedback: { vi: 'Con đã nhân thẳng thể tích với M. Phải đổi thể tích ra số mol trước: n = 4,958 / 24,79.', en: 'You multiplied the volume by M. First turn the volume into moles: n = 4.958 / 24.79.' } }
            ],
            wrongFeedback: { vi: 'Con làm hai bước: từ V tìm n = V / 24,79 (chất khí, 25 °C, 1 bar), rồi từ n tìm m = n × M.', en: 'Two steps: from V find n = V / 24.79 (gas, 25 °C, 1 bar), then from n find m = n × M.' },
            explain: { vi: 'n = 4,958 / 24,79 = 0,2 mol; m = 0,2 × 44 = 8,8 g.', en: 'n = 4.958 / 24.79 = 0.2 mol; m = 0.2 × 44 = 8.8 g.' } },

          { id: 'a-water-mol', type: 'mcq', kind: 'connect',
            figure: {
              svg: picWaterMol,
              alt: { vi: 'Sơ đồ nối phương trình 2H₂ + O₂ → 2H₂O với khối lượng mol: 2 mol H₂ (4 g) + 1 mol O₂ (32 g) tạo ra 2H₂O, dấu hỏi ở chỗ số gam nước.', en: 'Diagram linking 2H₂ + O₂ → 2H₂O to molar mass: 2 mol H₂ (4 g) + 1 mol O₂ (32 g) give 2H₂O, with a question mark for its grams.' }
            },
            prompt: { vi: 'Ở bài trước con đã gặp 2H₂ + O₂ → 2H₂O. Nếu 2 mol H₂ (4 g) phản ứng hết với 1 mol O₂ (32 g), con thu được bao nhiêu gam nước?', en: 'In the last lesson you met 2H₂ + O₂ → 2H₂O. If 2 mol of H₂ (4 g) react fully with 1 mol of O₂ (32 g), how many grams of water do you get?' },
            options: [
              { text: { vi: '36 g', en: '36 g' }, correct: true,
                feedback: { vi: '2 mol H₂O nặng 2 × 18 = 36 g, đúng bằng 4 + 32. Nguyên tử không mất đi nên khối lượng cũng không mất.', en: '2 mol of H₂O is 2 × 18 = 36 g, exactly 4 + 32. No atoms are lost, so no mass is lost.' } },
              { text: { vi: '18 g', en: '18 g' },
                feedback: { vi: '18 g chỉ là 1 mol nước. Con nhìn lại hệ số đứng trước H₂O.', en: '18 g is only 1 mol of water. Look again at the coefficient in front of H₂O.' } },
              { text: { vi: '54 g', en: '54 g' },
                feedback: { vi: 'Số mol chất phản ứng không cộng thẳng thành số mol sản phẩm. Con đọc số mol nước từ hệ số.', en: 'Moles of reactants do not simply add up to moles of product. Read the moles of water from the coefficient.' } }
            ],
            explain: { vi: 'Hệ số trong phương trình cho biết tỉ lệ số mol: 2 mol H₂ : 1 mol O₂ : 2 mol H₂O. Đổi ra gam thì hai vế cùng là 36 g.', en: 'The coefficients give the mole ratio: 2 mol H₂ : 1 mol O₂ : 2 mol H₂O. In grams both sides are 36 g.' } },

          { id: 'a-nh3', type: 'mcq', kind: 'connect',
            prompt: { vi: 'Ở lớp 7 con đã tính một phân tử NH₃ nặng 17 amu. Một xưởng phân đạm cần 1 000 mol NH₃. Lượng khí đó nặng bao nhiêu?', en: 'In grade 7 you found that one NH₃ molecule is 17 amu. A fertiliser workshop needs 1,000 mol of NH₃. How much does that weigh?' },
            options: [
              { text: { vi: '17 kg', en: '17 kg' }, correct: true,
                feedback: { vi: 'M(NH₃) = 17 g/mol, nên 1 000 mol nặng 17 000 g = 17 kg.', en: 'M(NH₃) = 17 g/mol, so 1,000 mol weigh 17,000 g = 17 kg.' } },
              { text: { vi: '17 g', en: '17 g' },
                feedback: { vi: '17 g mới là 1 mol. Xưởng cần 1 000 mol.', en: '17 g is only 1 mol. The workshop needs 1,000 mol.' } },
              { text: { vi: '1 kg', en: '1 kg' },
                feedback: { vi: 'Con đang coi 1 mol nặng 1 g. Mỗi chất có khối lượng mol riêng.', en: 'You took 1 mol as 1 g. Each substance has its own molar mass.' } }
            ],
            explain: { vi: '17 amu cho một phân tử, 17 g cho 1 mol phân tử, vậy 17 kg cho 1 000 mol. Nhờ mol, người ta đếm phân tử bằng cân.', en: '17 amu for one molecule, 17 g for 1 mol of molecules, so 17 kg for 1,000 mol. The mole lets people count molecules with a scale.' } }
        ],
        mission: { vi: 'Con cùng bố mẹ dùng cân nhà bếp cân 18 g nước, chỉ hơn một thìa canh một chút. Đó là 1 mol nước, có tới 6,022 × 10²³ phân tử. Cân thêm 58,5 g muối ăn (1 mol NaCl). Con thấy lượng nước và lượng muối nhiều ít khác nhau ra sao?', en: 'With a parent: use a kitchen scale to weigh 18 g of water, just over a tablespoon. That is 1 mol of water, 6.022 × 10²³ molecules. Then weigh 58.5 g of table salt (1 mol of NaCl). How big does each heap look?' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'what-mol', front: { vi: 'Mol là gì?', en: 'What is a mole?' },
            back: { vi: 'Mol là lượng chất có chứa 6,022 × 10²³ hạt (nguyên tử hoặc phân tử) của chất đó. Mol đếm số hạt, giống như "tá" đếm trứng.', en: 'A mole is the amount of a substance that holds 6.022 × 10²³ of its particles (atoms or molecules). It counts particles, like a dozen counts eggs.' },
            figure: { svg: picPackets, alt: { vi: '1 tá = 12 quả, 1 ram = 500 tờ, 1 mol = 6,022 × 10²³ hạt.', en: '1 dozen = 12, 1 ream = 500, 1 mol = 6.022 × 10²³ particles.' } } },
          { id: 'avogadro', front: { vi: 'Số Avogadro bằng bao nhiêu?', en: 'What is the Avogadro constant?' },
            back: { vi: 'Khoảng 6,022 × 10²³. Đó là số hạt có trong 1 mol chất.', en: 'About 6.022 × 10²³. It is the number of particles in 1 mol of a substance.' } },
          { id: 'molar-mass', front: { vi: 'Khối lượng mol M là gì? M của NaCl bằng bao nhiêu?', en: 'What is molar mass M? What is M for NaCl?' },
            back: { vi: 'M là khối lượng của 1 mol chất, tính bằng g/mol, có cùng con số với khối lượng phân tử theo amu. M(NaCl) = 23 + 35,5 = 58,5 g/mol.', en: 'M is the mass of 1 mol of a substance in g/mol, the same number as its formula mass in amu. M(NaCl) = 23 + 35.5 = 58.5 g/mol.' } },
          { id: 'n-from-mass', front: { vi: 'Có 72 g nước. Đó là bao nhiêu mol?', en: 'You have 72 g of water. How many moles is that?' },
            back: { vi: 'n = m / M = 72 / 18 = 4 mol.', en: 'n = m / M = 72 / 18 = 4 mol.' } },
          { id: 'same-mass-myth', front: { vi: '1 mol than và 1 mol sắt có nặng bằng nhau không?', en: 'Do 1 mol of charcoal and 1 mol of iron weigh the same?' },
            back: { vi: 'Không. Hai bên có cùng số hạt nhưng nguyên tử Fe nặng hơn: 1 mol C nặng 12 g, 1 mol Fe nặng 56 g.', en: 'No. They have the same number of particles, but Fe atoms are heavier: 1 mol of C is 12 g, 1 mol of Fe is 56 g.' } },
          { id: 'molar-volume', front: { vi: 'Ở điều kiện chuẩn, 1 mol chất khí chiếm bao nhiêu lít? Điều kiện chuẩn là gì?', en: 'At standard conditions, how many litres does 1 mol of gas take up? What are standard conditions?' },
            back: { vi: '24,79 L, chỉ cho chất khí. Điều kiện chuẩn là 25 °C và 1 bar. Khi đó n = V / 24,79.', en: '24.79 L, for gases only. Standard conditions are 25 °C and 1 bar. Then n = V / 24.79.' } },
          { id: 'liquid-myth', front: { vi: '1 mol nước lỏng có chiếm 24,79 L không?', en: 'Does 1 mol of liquid water take up 24.79 L?' },
            back: { vi: 'Không. 24,79 L chỉ dùng cho chất khí ở 25 °C, 1 bar. 1 mol nước lỏng (18 g) chỉ chiếm khoảng 18 mL.', en: 'No. 24.79 L is for gases at 25 °C, 1 bar only. 1 mol of liquid water (18 g) takes up only about 18 mL.' },
            figure: { svg: picLiquid, alt: { vi: 'Khối 24,79 L của 1 mol khí bên cạnh khối 18 mL nhỏ xíu của 1 mol nước lỏng.', en: 'The 24.79 L cube of 1 mol of gas beside the tiny 18 mL cube of 1 mol of liquid water.' } } },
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
   "vi": "Một miệng giếng tròn có thành xây màu xám, trên thành đặt một cuộn dây thừng.",
   "en": "A round well with a grey wall and a coil of rope on its rim."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
