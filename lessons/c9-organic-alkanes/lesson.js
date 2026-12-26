/* Lesson: c9-organic-alkanes, v2. Sources read 2026-12-25:
 * - NIST Chemistry WebBook, boiling points (Mask=4): propane 231.1 K (−42 °C), butane 273 ± 1 K (−0.5 °C in tables), isobutane 262 ± 2 K:
 *   https://webbook.nist.gov/cgi/cbook.cgi?ID=C74986&Mask=4 (C106978, C75285). C₁₈H₃₈ melts at 301 K (28 °C), C₂₅H₅₂ at 327 K (54 °C), so long
 *   alkanes are solid in a warm room: C593453, C629992. Enthalpy of combustion of the gases (to liquid water): methane 890.7 kJ/mol,
 *   butane 2877.5 kJ/mol; a3 rounds them to 890 and 2 880.
 * - Memorial University (Canada), Wöhler made urea in the laboratory in 1828: https://www.mun.ca/biology/scarr/4270_Wohler_Synthesis_of_Urea.html
 *   (search summary only). Historians add that this alone did not end the "vital force" idea, so the lesson only says that he made it.
 * - Cold weather, butane stops turning into gas near −0.5 °C while propane still does (search summary only): https://outdoors.org/?p=135878
 * - GE Appliances, yellow or sooty flames come from an air-flow or gas-pressure problem, call a technician:
 *   https://products.geappliances.com/appliance/gea-support-search-content?contentId=16965
 * - Vietnam Fire and Rescue Police advice for a gas smell (open doors, no switches, go outside, call):
 *   https://lsvn.vn/cuc-canh-sat-pccc-va-cnch-khuyen-cao-an-toan-trong-su-dung-gas-a183076.html (read for lesson c9-fuels)
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* ---------- pictures ---------- */
  var INK = '#0f172a', GREY = '#334155', BLUE = '#1d4ed8', RED = '#b91c1c', AMBER = '#92400e', GREEN = '#065f46';
  function lab(x, y, vi, en, fill, size, anchor) { return S.t(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor || 'middle' }); }
  function same(x, y, s, fill, size, anchor) { return lab(x, y, s, s, fill, size, anchor); }
  function rect(x, y, w, h, fill, line, rx, cls) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (line ? ' stroke="' + line + '" stroke-width="2.5"' : '') + '/>'; }
  function circle(x, y, r, fill, line, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (line ? ' stroke="' + line + '" stroke-width="2"' : '') + '/>'; }
  function path(d, fill, line, w) { return '<path d="' + d + '" fill="' + (fill || 'none') + '"' + (line ? ' stroke="' + line + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + '/>'; }
  function flame(x, y, w, h, fill, line) { return path('M' + x + ',' + (y - h) + ' C' + (x + w * 0.7) + ',' + (y - h * 0.5) + ' ' + (x + w * 0.6) + ',' + y + ' ' + x + ',' + y + ' C' + (x - w * 0.6) + ',' + y + ' ' + (x - w * 0.7) + ',' + (y - h * 0.5) + ' ' + x + ',' + (y - h) + ' Z', fill, line, 2); }
  /** Structural formula: atoms [symbol, x, y], bonds [from, to]. Lines stop before the letters. */
  function molecule(atoms, bonds) {
    var s = '';
    bonds.forEach(function (b) {
      var a = atoms[b[0]], c = atoms[b[1]], d = Math.hypot(c[1] - a[1], c[2] - a[2]), ux = (c[1] - a[1]) / d, uy = (c[2] - a[2]) / d, p = a[0].length > 1 ? 23 : 17, r = c[0].length > 1 ? 23 : 17;
      s += '<line class="bd" x1="' + (a[1] + ux * p).toFixed(1) + '" y1="' + (a[2] + uy * p).toFixed(1) + '" x2="' + (c[1] - ux * r).toFixed(1) + '" y2="' + (c[2] - uy * r).toFixed(1) + '" stroke="' + INK + '" stroke-width="3"/>';
    });
    atoms.forEach(function (a) { s += same(a[1], a[2] + 8, a[0], a[0] === 'H' ? BLUE : a[0] === 'O' ? RED : INK); });
    return s;
  }
  /** Open chain with every H drawn. heavy = symbols from left to right, first one at (x, y); C gets H above and below, the ends get H too. */
  function chain(heavy, x, y, sx, sy, tailH) {
    var atoms = heavy.map(function (e, i) { return [e, x + i * sx, y]; }), bonds = heavy.slice(1).map(function (_, i) { return [i, i + 1]; });
    function H(i, dx, dy) { bonds.push([i, atoms.push(['H', atoms[i][1] + dx, y + dy]) - 1]); }
    H(0, -sx, 0);
    heavy.forEach(function (e, i) { if (e === 'C') { H(i, 0, -sy); H(i, 0, sy); } });
    if (tailH !== false) H(heavy.length - 1, sx, 0);
    return molecule(atoms, bonds);
  }
  function flaskUp(x, y, liquid) {   // conical flask standing, mouth on top at (x, y), 130 high
    return path('M' + (x - 14) + ',' + y + ' V' + (y + 40) + ' L' + (x - 52) + ',' + (y + 124) + ' H' + (x + 52) + ' L' + (x + 14) + ',' + (y + 40) + ' V' + y, '#ffffff', GREY, 3) +
      (liquid ? path('M' + (x - 37) + ',' + (y + 92) + ' L' + (x - 50) + ',' + (y + 121) + ' H' + (x + 50) + ' L' + (x + 37) + ',' + (y + 92) + ' Z', liquid, GREY, 2) : '');
  }
  function candle(x, y) { return rect(x - 14, y - 60, 28, 60, '#fef3c7', AMBER, 3) + path('M' + x + ',' + (y - 60) + ' V' + (y - 70), null, INK, 3) + flame(x, y - 70, 20, 30, '#fbbf24', AMBER); }

  var picHook = card(rect(150, 74, 100, 176, '#e0f2fe', GREY, 12) + rect(154, 128, 92, 118, '#bae6fd', null, 8) + path('M154,128 H246', null, '#0369a1', 3) + rect(158, 44, 84, 30, '#cbd5e1', GREY, 4) + circle(172, 38, 13, '#94a3b8', GREY) + rect(206, 28, 34, 16, '#dc2626', GREY, 4) +
    same(200, 202, '?', RED, 34), 266);

  var picOrganic = card(rect(12, 12, 182, 216, '#ecfdf5', '#047857', 12) + rect(206, 12, 182, 216, '#f1f5f9', GREY, 12) + lab(103, 46, 'Hữu cơ', 'Organic', GREEN) + lab(297, 46, 'Vô cơ', 'Inorganic') +
    path('M44,112 H76 V124 Q84,130 84,140 V176 H36 V140 Q36,130 44,124 Z', '#fde68a', AMBER, 3) + same(60, 212, 'C₄H₁₀', INK, 21) + candle(145, 176) + same(145, 212, 'C₂₅H₅₂', INK, 21) +
    '<ellipse cx="250" cy="142" rx="27" ry="35" fill="#fef3c7" stroke="#92400e" stroke-width="3"/>' + same(255, 212, 'CaCO₃', INK, 21) +
    path('M322,104 L328,176 H364 L370,104', '#e0f2fe', GREY, 3) + circle(338, 160, 5, '#fff', GREY) + circle(352, 146, 5, '#fff', GREY) + circle(340, 130, 5, '#fff', GREY) + circle(354, 118, 5, '#fff', GREY) + same(345, 212, 'CO₂', INK, 21), 240);

  /* symbol, then one stub for each valence */
  function stubs(e, x, y, n, fill) {
    var dir = { 1: [180], 2: [180, 0], 3: [180, 0, 90], 4: [180, 0, 90, 270] }[n];
    return dir.map(function (g) { var a = g * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return '<line class="stub ' + e + '" x1="' + (x + 17 * c).toFixed(1) + '" y1="' + (y + 17 * s).toFixed(1) + '" x2="' + (x + 38 * c).toFixed(1) + '" y2="' + (y + 38 * s).toFixed(1) + '" stroke="' + INK + '" stroke-width="4"/>'; }).join('') + same(x, y + 8, e, fill, 24);
  }
  var picValence = card(stubs('C', 58, 70, 4, INK) + stubs('N', 156, 70, 3, GREEN) + stubs('O', 252, 70, 2, RED) + stubs('H', 352, 70, 1, BLUE) + same(58, 150, 'IV') + same(156, 150, 'III') + same(252, 150, 'II') + same(352, 150, 'I'), 172);

  var picChains = card(molecule([['C', 90, 44], ['C', 160, 44], ['C', 230, 44], ['C', 300, 44]], [[0, 1], [1, 2], [2, 3]]) +
    molecule([['C', 40, 124], ['C', 104, 124], ['C', 168, 124], ['C', 104, 188]], [[0, 1], [1, 2], [1, 3]]) +
    molecule([['C', 270, 124], ['C', 334, 124], ['C', 334, 188], ['C', 270, 188]], [[0, 1], [1, 2], [2, 3], [3, 0]]), 216);

  var picIsomers = card(chain(['C', 'C', 'O'], 78, 72, 54, 46) + path('M294,36 L302,112 H350 L358,36', '#ffffff', GREY, 3) + path('M298,70 L302,110 H350 L354,70 Z', '#bae6fd', '#0369a1', 2) +
    '<line x1="16" y1="142" x2="384" y2="142" stroke="#94a3b8" stroke-width="2"/>' +
    molecule([['C', 78, 212], ['O', 132, 212], ['C', 186, 212], ['H', 24, 212], ['H', 78, 166], ['H', 78, 258], ['H', 186, 166], ['H', 186, 258], ['H', 240, 212]], [[0, 1], [1, 2], [3, 0], [4, 0], [5, 0], [6, 2], [7, 2], [2, 8]]) +
    rect(288, 172, 76, 80, '#ffffff', GREY, 8) + [[304, 188], [334, 196], [350, 216], [310, 218], [332, 238], [302, 240]].map(function (p) { return circle(p[0], p[1], 6, '#fdba74', GREY); }).join(''), 284);

  var picFamily = card(rect(10, 12, 184, 200, '#eff6ff', BLUE, 12) + rect(206, 12, 184, 200, '#fff7ed', AMBER, 12) + lab(102, 46, 'Chỉ có C, H', 'Only C and H', BLUE) + lab(298, 46, 'Có O, N, Cl', 'Also O, N, Cl', AMBER) +
    ['CH₄', 'C₂H₄', 'C₆H₆'].map(function (f, i) { return same(102, 104 + 42 * i, f); }).join('') + ['CH₃–Cl', 'C₂H₅–OH', 'CH₃–NH₂'].map(function (f, i) { return same(298, 104 + 42 * i, f); }).join(''), 224);

  var picFour = card(['CH₄', 'CH₃–CH₃', 'CH₃–CH₂–CH₃', 'CH₃–CH₂–CH₂–CH₃'].map(function (f, i) {
    var y = 14 + 50 * i; return rect(12, y, 376, 42, i % 2 ? '#eff6ff' : '#ffffff', '#93c5fd', 8) + same(62, y + 29, ['CH₄', 'C₂H₆', 'C₃H₈', 'C₄H₁₀'][i], BLUE) + same(258, y + 29, f);
  }).join(''), 222);

  /* butane: 4 C, a pair of H on each, one more H at each end */
  var picFormula = card([0, 1, 2, 3].map(function (i) { return rect(92 + 60 * i, 26, 36, 144, '#dbeafe', null, 8, 'pair'); }).join('') + rect(32, 78, 36, 40, '#fde68a', null, 8, 'end') + rect(332, 78, 36, 40, '#fde68a', null, 8, 'end') +
    chain(['C', 'C', 'C', 'C'], 110, 98, 60, 52) + same(200, 208, '2 · 4 + 2 = 10 H'), 226);

  var picTest = card('<g transform="translate(96 160) scale(1 -1)">' + flaskUp(0, 0) + '</g>' + [[70, 54], [84, 66], [110, 58], [124, 72], [76, 82], [104, 86], [96, 46]].map(function (p) { return circle(p[0], p[1], 4, '#7dd3fc', '#0369a1', 'dew'); }).join('') +
    flame(96, 158, 14, 26, '#fbbf24', AMBER) + rect(91, 162, 10, 34, '#94a3b8', GREY, 3) + rect(84, 196, 24, 34, '#dc2626', GREY, 5) + S.arrow(176, 110, 222, 110, GREY, 5) + flaskUp(304, 36, '#e2e8f0') +
    [[274, 140], [290, 148], [304, 138], [318, 149], [332, 141]].map(function (p) { return circle(p[0], p[1], 3, '#ffffff', GREY, 'cloud'); }).join('') + lab(280, 196, 'Nước vôi vẩn đục', 'Cloudy limewater', INK, 22), 240);

  var EQ = '2C₄H₁₀ + 13O₂ → 8CO₂ + 10H₂O';
  var picBurn = card(same(200, 44, EQ, INK, 21) + path('M140,96 H260 V134 Q260,146 248,146 H152 Q140,146 140,134 Z', '#cbd5e1', GREY, 3) + path('M260,106 H304', null, GREY, 7) + [158, 186, 214, 242].map(function (x) { return flame(x, 186, 18, 32, '#60a5fa', BLUE); }).join('') + rect(130, 188, 140, 12, '#475569', GREY, 4) +
    path('M168,86 q-7,-8 0,-15 M200,86 q-7,-8 0,-15 M232,86 q-7,-8 0,-15', null, '#64748b', 3), 214);

  function pot(x, dirty) { return path('M' + (x - 52) + ',74 H' + (x + 52) + ' V106 Q' + (x + 52) + ',118 ' + (x + 40) + ',118 H' + (x - 40) + ' Q' + (x - 52) + ',118 ' + (x - 52) + ',106 Z', '#e2e8f0', GREY, 3) + (dirty ? path('M' + (x - 50) + ',108 Q' + (x - 48) + ',116 ' + (x - 40) + ',116 H' + (x + 40) + ' Q' + (x + 48) + ',116 ' + (x + 50) + ',108 Z', '#111827', '#111827', 4) : ''); }
  var picPoor = card(lab(102, 28, 'Đủ oxygen', 'Enough O₂') + lab(298, 28, 'Thiếu oxygen', 'Too little O₂') + pot(102) + pot(298, true) + [66, 90, 114, 138].map(function (x) { return flame(x, 166, 18, 34, '#60a5fa', BLUE); }).join('') + [262, 286, 310, 334].map(function (x) { return flame(x, 166, 20, 40, '#fbbf24', AMBER); }).join('') +
    rect(42, 168, 120, 10, '#475569', GREY, 3) + rect(238, 168, 120, 10, '#475569', GREY, 3) + same(102, 214, 'CO₂, H₂O') + lab(298, 214, 'Muội than, CO', 'Soot, CO', RED), 250);

  function tube(x, color) { return path('M' + (x - 30) + ',26 V128 A30,30 0 0 0 ' + (x + 30) + ',128 V26', '#ffffff', GREY, 3) + path('M' + (x - 28) + ',66 V128 A28,28 0 0 0 ' + (x + 28) + ',128 V66 Z', color, null) + rect(x - 14, 62, 28, 22, '#fef3c7', AMBER, 3, 'wax'); }
  var picInert = card(tube(110, '#fce7f3') + tube(290, '#dbeafe') + lab(110, 196, 'Acid loãng', 'Dilute acid') + lab(290, 196, 'Base loãng', 'Dilute base'), 232);

  var picStates = card(path('M42,66 H90 V84 Q112,92 112,112 V156 H20 V112 Q20,92 42,84 Z', '#fca5a5', RED, 3) + rect(54, 48, 24, 18, '#94a3b8', GREY, 3) + path('M162,74 H216 L236,94 V156 H162 Z', '#fde68a', AMBER, 3) + rect(172, 58, 26, 16, '#475569', GREY, 3) + rect(178, 104, 42, 34, '#fffbeb', AMBER, 4) + candle(334, 156) +
    same(66, 190, 'C₃H₈', INK, 21) + same(200, 190, 'C₈H₁₈', INK, 21) + same(334, 190, 'C₂₅H₅₂', INK, 21) + lab(66, 222, 'Khí', 'Gas') + lab(200, 222, 'Lỏng', 'Liquid') + lab(334, 222, 'Rắn', 'Solid'), 252);

  var picSalt = card(rect(10, 12, 184, 170, '#ffffff', GREY, 12) + rect(206, 12, 184, 170, '#ffffff', GREY, 12) + circle(66, 98, 34, '#e9d5ff', '#6b21a8') + circle(138, 98, 34, '#bbf7d0', '#047857') + same(66, 106, 'Na⁺') + same(138, 106, 'Cl⁻') +
    molecule([['C', 292, 98], ['H', 240, 98], ['H', 292, 50], ['H', 292, 146]], [[0, 1], [0, 2], [0, 3]]) + same(320, 107, '?', RED, 24) + same(358, 106, 'Cl', '#047857'), 194);

  var picSummary = card(rect(110, 8, 180, 56, '#ecfdf5', '#047857', 10) + lab(200, 32, 'Hữu cơ', 'Organic', GREEN) + path('M150,64 L102,88 M250,64 L298,88', null, GREY, 3) + rect(12, 90, 182, 56, '#eff6ff', BLUE, 10) + lab(103, 114, 'Hydrocarbon', 'Hydrocarbons', BLUE, 22) + rect(206, 90, 182, 56, '#fff7ed', AMBER, 10) + lab(297, 114, 'Dẫn xuất', 'Derivatives', AMBER) +
    path('M103,146 V170', null, GREY, 3) + rect(12, 172, 182, 58, '#dbeafe', BLUE, 10) + lab(103, 197, 'Alkane', 'Alkanes', BLUE) + S.arrow(200, 197, 232, 197, GREY, 4) + same(310, 190, 'CO₂ + H₂O') + lab(310, 218, 'Toả nhiệt', 'Heat', RED), 252);

  KL.registerLesson({
    id: 'c9-organic-alkanes',
    version: 2,
    minutes: 30,
    summary: q(
      'Vỏ trứng có carbon mà không phải chất hữu cơ, xăng lại là chất hữu cơ. Vì sao? Và vì sao gas, xăng, nến cùng một họ alkane?',
      'Eggshell contains carbon yet is not organic, while petrol is. Why? And why do cooking gas, petrol and candles belong to one family, the alkanes?'
    ),
    terms: [
      { vi: 'hợp chất hữu cơ', en: 'organic compound' },
      { vi: 'công thức phân tử', en: 'molecular formula' },
      { vi: 'công thức cấu tạo', en: 'structural formula' },
      { vi: 'hydrocarbon', en: 'hydrocarbon' },
      { vi: 'alkane', en: 'alkane' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Giới thiệu hợp chất hữu cơ', en: 'Organic compounds' }, url: 'https://www.youtube.com/watch?v=hEm6Tew46mA' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Alkane', en: 'Alkanes' }, url: 'https://www.youtube.com/watch?v=thDcSdqDd38' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Tính chất, ứng dụng alkane', en: 'Alkane properties and uses' }, url: 'https://www.youtube.com/watch?v=VbA41p0KVds' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Công thức cấu tạo và alkane C1–C4 (tiếng Anh)', 'Structural formulas and C1–C4 alkanes (English)'), url: search('alkanes methane ethane propane butane structural formula') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Phản ứng cháy của hydrocarbon (tiếng Anh)', 'Combustion of alkanes chemistry (English)'), url: search('combustion of alkanes butane propane products chemistry') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Con nhìn chiếc bật lửa trong suốt mà người lớn hay dùng để châm bếp. Bên trong có chất lỏng trong veo như nước.',
          'Look at the clear lighter that grown-ups use to light a stove. Inside there is a liquid as clear as water.'
        ),
        figure: { svg: picHook, alt: q('Chiếc bật lửa trong suốt có chất lỏng bên trong, trên chất lỏng là dấu hỏi.', 'A clear lighter with a liquid inside, marked with a question mark.') },
        prompt: q('Con đoán chất lỏng đó là gì?', 'What do you think the liquid is?'),
        options: [
          { text: q('Butane, bình thường là chất khí', 'Butane, normally a gas') },
          { text: q('Xăng, giống xăng của xe máy', 'Petrol, as used in motorbikes') },
          { text: q('Cồn, giống cồn sát khuẩn tay', 'Alcohol, as in hand sanitiser') }
        ],
        answer: 0,
        reveal: q(
          'Đó là butane, C₄H₁₀. Trong phòng ấm, butane là chất khí. Ở trong bật lửa, butane bị nén chặt nên thành chất lỏng. Butane thuộc họ alkane. Con chỉ nhìn thôi, đừng nghịch bật lửa nhé.',
          'It is butane, C₄H₁₀. In a warm room butane is a gas. Inside the lighter it is squeezed so tightly that it becomes a liquid. Butane belongs to the alkane family. Just look, and never play with a lighter.'
        )
      },
      explore: {
        intro: q(
          '**Gắn H:** đoán xem khung phân tử cần thêm mấy nguyên tử H. **Xếp nhóm:** đoán xem chất thuộc nhóm nào. Mỗi câu chỉ tính lần đoán đầu.',
          '**Add the H:** guess how many H atoms a skeleton needs. **Sort:** guess which group a substance belongs to. Only your first guess counts.'
        ),
        widget: 'c9-organic-alkanes/alkane-builder',
        tasks: [
          { id: 'c9oa-t1', auto: true, text: q('Mở Gắn H. Đoán đúng ngay lần đầu ở 4 câu khác nhau.', 'Open Add the H. Guess right the first time in 4 different cases.') },
          { id: 'c9oa-t2', auto: true, text: q('Mở Xếp nhóm. Đoán đúng ngay lần đầu ở 4 chất khác nhau.', 'Open Sort. Guess right the first time for 4 different substances.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Hợp chất hữu cơ là gì?', 'What is an organic compound?'),
            items: [
              { svg: picOrganic, alt: q('Hữu cơ: gas C₄H₁₀, nến C₂₅H₅₂. Vô cơ: vỏ trứng CaCO₃, khí CO₂ trong nước ngọt.', 'Organic: cooking gas C₄H₁₀, candle wax C₂₅H₅₂. Inorganic: eggshell CaCO₃, CO₂ gas in fizzy drinks.'),
                text: q('Hợp chất hữu cơ là hợp chất của carbon. Một số ít ngoại lệ được xếp vào vô cơ, như CO, CO₂, muối carbonate.', 'Organic compounds are compounds of carbon. A few exceptions count as inorganic, such as CO, CO₂ and carbonate salts.') },
              { svg: picValence, alt: q('C có bốn gạch nối, N ba gạch, O hai gạch, H một gạch.', 'C has four bonds, N three, O two, H one.'),
                text: q('Trong chất hữu cơ, carbon luôn có hoá trị IV. Mỗi gạch là một cặp electron góp chung: liên kết cộng hoá trị.', 'In organic compounds carbon always has valence IV. Each line is a shared pair of electrons, called a covalent bond.') },
              { svg: picChains, alt: q('Bốn nguyên tử C nối thành mạch không nhánh, mạch có nhánh và mạch vòng. Hình không vẽ các nguyên tử H.', 'Four C atoms joined as an unbranched chain, a branched chain and a ring. The H atoms are not drawn.'),
                text: q('Các C nối được với nhau thành mạch không nhánh, có nhánh hoặc vòng. Vì thế có rất nhiều chất hữu cơ.', 'C atoms can join into unbranched chains, branched chains or rings. That is why there are so many organic compounds.') },
              { svg: picIsomers, alt: q('Hai cách nối của C₂H₆O. Cách trên là cồn, chất lỏng. Cách dưới là dimethyl ether, chất khí.', 'Two ways to join C₂H₆O. The upper one is ethanol, a liquid. The lower one is dimethyl ether, a gas.'),
                text: q('Cùng là C₂H₆O mà nối theo hai trật tự thì ra hai chất khác hẳn. Công thức cấu tạo cho thấy trật tự ấy.', 'Both are C₂H₆O, but two bonding orders give two quite different substances. A structural formula shows that order.') }
            ]
          },
          { type: 'text', text: q('**Công thức phân tử** cho biết có những nguyên tử nào, mỗi loại mấy nguyên tử. **Công thức cấu tạo** cho biết thêm nguyên tử nào nối với nguyên tử nào, bằng liên kết đơn hay đôi.', 'A **molecular formula** tells which atoms there are and how many of each. A **structural formula** also tells which atom is joined to which, by a single or a double bond.') },
          {
            type: 'chain',
            title: q('Họ alkane', 'The alkane family'),
            items: [
              { svg: picFamily, alt: q('Hydrocarbon: CH₄, C₂H₄, C₆H₆. Dẫn xuất: CH₃Cl, C₂H₅OH, CH₃NH₂.', 'Hydrocarbons: CH₄, C₂H₄, C₆H₆. Derivatives: CH₃Cl, C₂H₅OH, CH₃NH₂.'),
                text: q('Hydrocarbon chỉ gồm C và H. Có thêm O, N, Cl… thì gọi là dẫn xuất của hydrocarbon.', 'Hydrocarbons have only C and H. With O, N, Cl… as well, a compound is called a hydrocarbon derivative.') },
              { svg: picFour, alt: q('CH₄; C₂H₆ là CH₃–CH₃; C₃H₈ là CH₃–CH₂–CH₃; C₄H₁₀ là CH₃–CH₂–CH₂–CH₃.', 'CH₄; C₂H₆ is CH₃–CH₃; C₃H₈ is CH₃–CH₂–CH₃; C₄H₁₀ is CH₃–CH₂–CH₂–CH₃.'),
                text: q('Alkane là hydrocarbon mạch hở, chỉ có liên kết đơn. Bốn chất đầu tiên là methane, ethane, propane, butane.', 'Alkanes are open-chain hydrocarbons with single bonds only. The first four are methane, ethane, propane and butane.') },
              { svg: picFormula, alt: q('Phân tử butane: bốn C, mỗi C giữ một cặp H, hai đầu mạch thêm hai H.', 'A butane molecule: four C atoms, a pair of H on each, and one more H at each end.'),
                text: q('Mỗi C giữ hai H, hai đầu mạch thêm hai H nữa. Vì vậy alkane có công thức chung CₙH₂ₙ₊₂.', 'Each C holds two H, and the two chain ends add two more. So the general formula of alkanes is CₙH₂ₙ₊₂.') }
            ]
          },
          {
            type: 'chain',
            title: q('Alkane cháy và được dùng làm gì?', 'How alkanes burn and what they are for'),
            items: [
              { svg: picTest, alt: q('Đốt butane dưới bình khô úp ngược, thành bình đọng hơi nước. Rót nước vôi trong vào bình thì nước vôi vẩn đục.', 'Butane burns under a dry upturned flask and water mist forms inside. Limewater poured into the flask turns cloudy.'),
                text: q('Thầy cô đốt butane dưới bình khô, thành bình mờ hơi nước. Rót nước vôi trong vào, nước vôi vẩn đục vì có CO₂.', 'A teacher burns butane under a dry flask and water mist forms inside. Limewater poured in turns cloudy because of CO₂.') },
              { svg: picBurn, alt: q('Bếp gas đun nồi. ' + EQ + '.', 'A gas stove heating a pot. ' + EQ + '.'),
                text: q('Đủ oxygen, alkane cháy hoàn toàn thành CO₂ và nước, toả nhiều nhiệt. Nhờ vậy ta dùng alkane làm nhiên liệu.', 'With enough oxygen, alkanes burn completely to CO₂ and water and give off much heat. That is why we use them as fuels.') },
              { svg: picPoor, alt: q('Đủ oxygen thì lửa xanh, đáy nồi sạch. Thiếu oxygen thì lửa vàng, đáy nồi bám muội than và có khí CO.', 'With enough oxygen the flame is blue and the pot stays clean. With too little, the flame is yellow, soot sticks to the pot and CO forms.'),
                text: q('Thiếu oxygen, một phần alkane cháy dở thành muội than và khí CO rất độc, không màu, không mùi.', 'With too little oxygen, part of the alkane burns only halfway to soot and CO, a very toxic gas with no colour or smell.') },
              { svg: picInert, alt: q('Mẩu nến nằm trong ống acid loãng và ống base loãng, không có gì xảy ra.', 'Pieces of candle wax in dilute acid and in dilute base. Nothing happens.'),
                text: q('Ở nhiệt độ thường, alkane khá trơ. Alkane không phản ứng với acid, base và nhiều chất khác.', 'At room temperature alkanes are rather unreactive. They do not react with acids, bases and many other substances.') },
              { svg: picStates, alt: q('Bình gas chứa C₃H₈ ở thể khí khi thoát ra, can xăng có C₈H₁₈ lỏng, cây nến có C₂₅H₅₂ rắn.', 'A gas bottle with C₃H₈, a gas once let out; a petrol can with liquid C₈H₁₈; a candle with solid C₂₅H₅₂.'),
                text: q('Phân tử càng dài càng hút nhau mạnh. Mạch ngắn là khí, dài hơn là xăng dầu lỏng, dài nữa là nến rắn.', 'Longer molecules attract each other more. Short chains are gases, longer ones are liquid petrol and diesel, still longer ones solid wax.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Con không tự châm bếp gas, bật lửa hay xăng. Nếu ngửi thấy mùi gas, đừng chạm vào công tắc điện. Con mở cửa, ra ngoài rồi báo người lớn.', 'Never light a gas stove, a lighter or petrol yourself. If you smell gas, do not touch any electric switch. Open the door, go outside and tell an adult.') },
          { type: 'callout', kind: 'myth', text: q('“Hữu cơ nghĩa là sạch.” Trên nhãn rau, chữ này nói về cách trồng. Trong hoá học, xăng và nhựa cũng là chất hữu cơ.', '“Organic means clean.” On a vegetable label the word is about farming. In chemistry, petrol and plastics are organic too.') },
          { type: 'callout', kind: 'myth', text: q('“Chỉ cơ thể sống mới tạo ra chất hữu cơ.” Không phải. Năm 1828, nhà hoá học Wöhler đã làm ra urea trong phòng thí nghiệm.', '“Only living things can make organic compounds.” Not so. In 1828 the chemist Wöhler made urea in his laboratory.') },
          {
            type: 'check',
            question: {
              id: 'c9oa-c1', type: 'mcq',
              prompt: q('Cặp nào là hai chất khác nhau nhưng có cùng công thức phân tử?', 'Which pair shows two different substances with the same molecular formula?'),
              options: [
                { text: q('CH₃–\u2060CH₂–\u2060CH₂–\u2060OH và CH₃–\u2060CH₂–\u2060O–\u2060CH₃', 'CH₃–\u2060CH₂–\u2060CH₂–\u2060OH and CH₃–\u2060CH₂–\u2060O–\u2060CH₃'), correct: true, feedback: q('Cùng là C₃H₈O, nhưng O nằm ở hai chỗ khác nhau trong mạch.', 'Both are C₃H₈O, but O sits in different places in the chain.') },
                { text: q('CH₃–\u2060CH₂–\u2060CH₂–\u2060OH và HO–\u2060CH₂–\u2060CH₂–\u2060CH₃', 'CH₃–\u2060CH₂–\u2060CH₂–\u2060OH and HO–\u2060CH₂–\u2060CH₂–\u2060CH₃'), feedback: q('Con thử đọc công thức thứ hai từ phải sang trái xem trật tự nối có đổi không.', 'Read the second formula from right to left. Has the order of the atoms changed?') },
                { text: q('CH₃–\u2060CH₂–\u2060CH₃ và CH₃–\u2060CH₂–\u2060CH₂–\u2060CH₃', 'CH₃–\u2060CH₂–\u2060CH₃ and CH₃–\u2060CH₂–\u2060CH₂–\u2060CH₃'), feedback: q('Đây là hai chất khác nhau. Con đếm lại số C ở mỗi bên nhé.', 'These are different substances. Count the C atoms on each side.') },
                { text: q('CH₃–\u2060CH₃ và CH₂=CH₂', 'CH₃–\u2060CH₃ and CH₂=CH₂'), feedback: q('Số C bằng nhau rồi. Con đếm tiếp số H.', 'The numbers of C match. Now count the H atoms.') }
              ],
              explain: q('Muốn biết có cùng công thức phân tử không thì đếm từng loại nguyên tử. Muốn biết có phải hai chất không thì xem nguyên tử nào nối với nguyên tử nào. Viết ngược lại vẫn là một chất.', 'To compare molecular formulas, count each kind of atom. To see if there are two substances, look at which atom is joined to which. Writing a formula backwards does not make a new substance.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: q('Hữu cơ chia thành hydrocarbon và dẫn xuất. Alkane thuộc hydrocarbon, cháy cho CO₂, H₂O và toả nhiệt.', 'Organic compounds split into hydrocarbons and derivatives. Alkanes are hydrocarbons; they burn to CO₂ and H₂O and give off heat.'),
          caption: q('Alkane đứng ở đâu trong thế giới chất hữu cơ.', 'Where alkanes sit in the organic world.')
        },
        keyPoints: [
          { svg: picOrganic, alt: q('Hai nhóm hữu cơ và vô cơ.', 'The organic and inorganic groups.'), text: q('Hữu cơ là hợp chất của carbon, trừ CO, CO₂, muối carbonate…', 'Organic: compounds of carbon, except CO, CO₂, carbonates…') },
          { svg: picChains, alt: q('Mạch không nhánh, có nhánh, vòng.', 'Unbranched, branched and ring chains.'), text: q('Carbon hoá trị IV. Trật tự nối khác nhau thì ra chất khác nhau.', 'Carbon has valence IV. A different bonding order gives a different substance.') },
          { svg: picFormula, alt: q('Butane với bốn cặp H và hai H ở đầu mạch.', 'Butane with four pairs of H and two H at the ends.'), text: q('Alkane mạch hở, chỉ có liên kết đơn, công thức CₙH₂ₙ₊₂.', 'Alkanes: open chain, single bonds only, formula CₙH₂ₙ₊₂.') },
          { svg: picPoor, alt: q('Lửa xanh khi đủ oxygen, lửa vàng khi thiếu.', 'A blue flame with enough oxygen, a yellow one without.'), text: q('Alkane cháy toả nhiệt, cho CO₂ và nước. Thiếu oxygen sinh CO độc.', 'Alkanes burn to CO₂ and water. Too little oxygen gives toxic CO.') }
        ],
        links: [
          {
            lesson: 'c9-nonmetals',
            note: q(
              'Hợp chất hữu cơ được tạo thành chủ yếu từ các nguyên tố phi kim (C, H, O, N, Cl…) nên liên kết chủ yếu là liên kết cộng hoá trị.',
              'Organic compounds are built mainly from non-metals (C, H, O, N, Cl…), so their bonds are predominantly covalent.'
            )
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c9oa-p1', type: 'mcq', kind: 'find-error',
            prompt: q('Minh viết công thức cấu tạo của propane là CH₃–CH₃–CH₃. Minh sai ở đâu?', 'Minh writes the structural formula of propane as CH₃–CH₃–CH₃. What is wrong?'),
            options: [
              { text: q('C ở giữa có tới năm liên kết', 'The middle C has five bonds'), correct: true, feedback: q('Ba liên kết với H và hai liên kết với C, vượt quá hoá trị IV.', 'Three bonds to H and two to C, more than valence IV allows.') },
              { text: q('Hai C ở đầu còn thiếu một H', 'The two end C atoms lack one H'), feedback: q('Mỗi C ở đầu nối với một C và ba H. Con cộng lại xem đã đủ bốn chưa.', 'Each end C is joined to one C and three H. Does that make four?') },
              { text: q('Phải có một liên kết đôi giữa hai C', 'Two C atoms need a double bond'), feedback: q('Tên propane có đuôi -ane, thuộc họ alkane. Con nhớ lại họ này dùng loại liên kết nào.', 'Propane ends in -ane, so it is an alkane. Recall which kind of bond this family uses.') },
              { text: q('Ba C phải nối khép thành vòng', 'The three C atoms must form a ring'), feedback: q('Alkane là họ mạch hở. Con đếm số liên kết của từng C xem.', 'Alkanes have open chains. Try counting the bonds of each C.') }
            ],
            explain: q('Viết đúng phải là CH₃–CH₂–CH₃. Viết xong công thức nào, con đếm liên kết của từng C, đủ bốn mới đúng.', 'It should be CH₃–CH₂–CH₃. After writing any formula, count the bonds of each C. There must be exactly four.')
          },
          {
            id: 'c9oa-p2', type: 'numeric', kind: 'compute',
            prompt: q('Trong dầu hoả có một alkane mà mỗi phân tử chứa 26 nguyên tử hydrogen. Phân tử ấy có bao nhiêu nguyên tử carbon?', 'Kerosene contains an alkane with 26 hydrogen atoms in each molecule. How many carbon atoms does that molecule have?'),
            answer: 12,
            unit: q('nguyên tử C', 'C atoms'),
            wrongFeedback: q('Con bớt hai H ở hai đầu mạch trước, rồi chia đều số H còn lại cho các C.', 'First take away the two H at the chain ends, then share the rest among the C atoms.'),
            explain: q('2n + 2 = 26 nên n = 12, công thức phân tử là C₁₂H₂₆.', '2n + 2 = 26, so n = 12 and the molecular formula is C₁₂H₂₆.')
          },
          {
            id: 'c9oa-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Có hai bình khí mất nhãn, một bình methane, một bình hydrogen H₂. Nếu cô giáo đốt từng khí dưới một bình khô rồi rót nước vôi trong vào, dấu hiệu nào chỉ ra methane?', 'Two gas bottles lost their labels: one is methane, one is hydrogen, H₂. If the teacher burns each gas under a dry flask and then pours in limewater, which sign points to methane?'),
            options: [
              { text: q('Nước vôi trong bị vẩn đục', 'The limewater turns cloudy'), correct: true, feedback: q('Chỉ methane có carbon, nên chỉ methane cháy ra CO₂.', 'Only methane contains carbon, so only methane burns to CO₂.') },
              { text: q('Thành bình mờ hơi nước', 'Water mist forms on the glass'), feedback: q('Hai khí đều có hydrogen. Vậy dấu hiệu này xuất hiện ở mấy bình?', 'Both gases contain hydrogen. So in how many flasks will this appear?') },
              { text: q('Bình nóng lên khi khí cháy', 'The flask warms as the gas burns'), feedback: q('Khí nào trong hai khí này cháy cũng toả nhiệt, nên chưa phân biệt được.', 'Both gases give off heat when they burn, so this does not tell them apart.') },
              { text: q('Nước vôi trong vẫn trong suốt', 'The limewater stays clear'), feedback: q('Nước vôi không đổi nghĩa là không có CO₂. Khí nào cháy mà không ra CO₂?', 'Unchanged limewater means no CO₂. Which gas burns without making CO₂?') }
            ],
            explain: q('CH₄ + 2O₂ → CO₂ + 2H₂O, còn 2H₂ + O₂ → 2H₂O. Hai bình đều mờ hơi nước, nhưng chỉ một bình có CO₂.', 'CH₄ + 2O₂ → CO₂ + 2H₂O, while 2H₂ + O₂ → 2H₂O. Both flasks get water mist, but only one has CO₂.')
          },
          {
            id: 'c9oa-p4', type: 'mcq', kind: 'connect',
            figure: { svg: picSalt, alt: q('Bên trái là ion Na⁺ và Cl⁻ của muối ăn. Bên phải là phân tử CH₃Cl, chỗ nối giữa C và Cl để dấu hỏi.', 'Left: the ions Na⁺ and Cl⁻ of table salt. Right: a CH₃Cl molecule with a question mark between C and Cl.') },
            prompt: q('Trong muối ăn, chlorine nhận hẳn một electron của kim loại sodium. Còn trong CH₃Cl, chlorine liên kết với carbon thế nào?', 'In table salt, chlorine takes one electron completely from the metal sodium. How is chlorine bonded to carbon in CH₃Cl?'),
            options: [
              { text: q('Hai bên góp chung một cặp electron', 'The two share one pair of electrons'), correct: true, feedback: q('C và Cl đều là phi kim, và chlorine ở đây có hoá trị I.', 'C and Cl are both non-metals, and chlorine has valence I here.') },
              { text: q('Hai bên góp chung hai cặp electron', 'The two share two pairs of electrons'), feedback: q('Khi đó C có ba gạch với H và hai gạch với Cl. Con đếm xem có quá không.', 'Then C would have three lines to H and two to Cl. Count whether that is too many.') },
              { text: q('Chlorine lấy hẳn một electron của carbon', 'Chlorine takes one electron from carbon'), feedback: q('Sodium là kim loại nên dễ nhường electron. Con xem carbon là kim loại hay phi kim.', 'Sodium is a metal, so it gives up an electron easily. Is carbon a metal or a non-metal?') },
              { text: q('Carbon lấy hẳn một electron của chlorine', 'Carbon takes one electron from chlorine'), feedback: q('Chlorine rất khó nhường electron. Hai phi kim gặp nhau thì thường làm cách khác.', 'Chlorine hardly ever gives up an electron. Two non-metals usually do something else.') }
            ],
            explain: q('Chất hữu cơ chủ yếu gồm phi kim như C, H, O, N, Cl, nên liên kết trong phân tử chủ yếu là liên kết cộng hoá trị.', 'Organic compounds are mostly made of non-metals such as C, H, O, N, Cl, so the bonds in their molecules are mainly covalent.')
          },
          {
            id: 'c9oa-p5', type: 'numeric', kind: 'compute',
            prompt: q('Đốt cháy hoàn toàn 2 mol propane C₃H₈. Con tự cân bằng phương trình rồi tính số mol CO₂ thu được.', 'Burn 2 mol of propane, C₃H₈, completely. Balance the equation yourself, then find how many moles of CO₂ form.'),
            answer: 6,
            unit: q('mol', 'mol'),
            wrongFeedback: q('Mọi nguyên tử C của propane đều đi vào CO₂. Con xem một phân tử C₃H₈ cho được mấy phân tử CO₂.', 'Every C atom of propane ends up in CO₂. How many CO₂ molecules can one C₃H₈ molecule give?'),
            explain: q('C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. 1 mol propane cho 3 mol CO₂, nên 2 mol cho 2 · 3 = 6 mol CO₂.', 'C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. 1 mol of propane gives 3 mol of CO₂, so 2 mol give 2 · 3 = 6 mol of CO₂.')
          },
          {
            id: 'c9oa-p6', type: 'mcq', kind: 'explain',
            prompt: q('Chất hữu cơ X cháy hoàn toàn trong oxygen, chỉ sinh ra CO₂ và H₂O. Lan nói: “Vậy X chắc chắn là hydrocarbon.” Con thấy sao?', 'Organic compound X burns completely in oxygen and gives only CO₂ and H₂O. Lan says, “Then X must be a hydrocarbon.” What do you think?'),
            options: [
              { text: q('Chưa chắc, X có thể có cả oxygen', 'Not certain, X may contain oxygen too'), correct: true, feedback: q('O trong sản phẩm có thể đến từ X hoặc từ khí oxygen.', 'The O in the products may come from X or from the oxygen gas.') },
              { text: q('Chưa chắc, X có thể có cả nitrogen', 'Not certain, X may contain nitrogen too'), feedback: q('Nếu vậy thì sản phẩm phải có thêm chất chứa N. Đề bài chỉ có CO₂ và H₂O.', 'Then some product would contain N. Here there are only CO₂ and H₂O.') },
              { text: q('Lan đúng, vì chỉ hydrocarbon mới cháy', 'Lan is right, only hydrocarbons burn'), feedback: q('Cồn C₂H₅OH cũng cháy được. Con xem cồn có phải hydrocarbon không.', 'Ethanol, C₂H₅OH, burns as well. Is it a hydrocarbon?') },
              { text: q('Lan đúng, vì CO₂ và H₂O chỉ có C và H', 'Lan is right, CO₂ and H₂O have only C and H'), feedback: q('Con đọc lại hai công thức ấy, còn một nguyên tố nữa.', 'Read the two formulas again. There is one more element.') }
            ],
            explain: q('Có CO₂ thì X có C, có H₂O thì X có H. Ví dụ cồn C₂H₅OH cũng chỉ cháy ra CO₂ và H₂O nhưng lại là dẫn xuất của hydrocarbon.', 'CO₂ shows that X has C, and H₂O shows that X has H. Ethanol, C₂H₅OH, also burns to just CO₂ and H₂O, yet it is a hydrocarbon derivative.')
          }
        ]
      },
      apply: {
        intro: q('Con chọn bình gas cho chuyến đi lạnh, giúp cả nhà nấu ăn an toàn và so lượng CO₂ thải ra.', 'Choose a gas bottle for a cold trip, help your family cook safely and compare how much CO₂ is released.'),
        questions: [
          {
            id: 'c9oa-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Nhà An cắm trại trên núi, trời lạnh −5 °C, nấu ăn ngoài trời. Propane sôi ở −42 °C, butane sôi ở khoảng −0,5 °C. Nên mang bình gas nào?', 'An’s family is camping on a mountain at −5 °C and cooking in the open air. Propane boils at −42 °C, butane at about −0.5 °C. Which gas bottle should they take?'),
            options: [
              { text: q('Bình chứa nhiều propane', 'One with plenty of propane'), correct: true, feedback: q('Ở −5 °C, propane vẫn hoá hơi và phun ra bếp được.', 'At −5 °C propane still turns to gas and reaches the burner.') },
              { text: q('Bình chỉ chứa butane', 'One with butane only'), feedback: q('Con so −5 °C với nhiệt độ sôi của butane. Lúc này butane là lỏng hay khí?', 'Compare −5 °C with the boiling point of butane. Is it a liquid or a gas now?') },
              { text: q('Bình nào cũng như nhau', 'Either one works just as well'), feedback: q('Hai chất đều cháy tốt, nhưng phải thành khí thì mới ra tới bếp.', 'Both burn well, but they must turn into gas to reach the burner.') },
              { text: q('Bình butane đem hơ nóng trước', 'Butane, heated over a fire first'), feedback: q('Hơ nóng bình gas rất nguy hiểm. Áp suất tăng, bình có thể nổ.', 'Heating a gas bottle is very dangerous. The pressure rises and it may explode.') }
            ],
            explain: q('Gas trong bình ở thể lỏng, phải hoá hơi mới cháy được ở bếp. Trời lạnh hơn nhiệt độ sôi thì butane gần như nằm yên trong bình. Bếp gas chỉ dùng ngoài trời, không mang vào lều.', 'The fuel in the bottle is liquid and must turn into gas to burn at the stove. Below its boiling point, butane mostly stays in the bottle. Use a gas stove outdoors only, never inside a tent.')
          },
          {
            id: 'c9oa-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Bếp gas nhà Bình cháy lửa vàng, đáy nồi ngày càng đen. Cách nào giúp gas cháy hết hơn?', 'The gas stove at Binh’s home burns yellow and the pots get blacker. What would help the gas burn more completely?'),
            options: [
              { text: q('Nhờ người lớn gọi thợ thông lỗ khí', 'Ask an adult to have the air holes cleaned'), correct: true, feedback: q('Không khí vào đủ thì gas cháy hết, lửa xanh trở lại.', 'With enough air the gas burns fully and the flame turns blue again.') },
              { text: q('Nhờ người lớn vặn lửa to hết cỡ', 'Ask an adult to turn the flame up fully'), feedback: q('Gas ra nhiều hơn mà không khí vẫn thiếu thì muội còn nhiều hơn.', 'More gas with the same lack of air makes even more soot.') },
              { text: q('Đóng hết cửa bếp cho lửa khỏi tạt', 'Close every window to steady the flame'), feedback: q('Bếp càng kín càng thiếu oxygen, khí CO càng dễ tích lại.', 'A closed kitchen has even less oxygen, and CO can build up.') },
              { text: q('Mua nồi có đáy dày hơn để đun', 'Buy pots with a thicker base'), feedback: q('Nồi nào cũng sẽ đen, vì muội sinh ra từ ngọn lửa.', 'Any pot will turn black, because the soot comes from the flame.') }
            ],
            explain: q('Muội than là dấu hiệu gas cháy dở vì thiếu oxygen, và lúc đó có thể sinh cả CO. Trong khi chờ sửa, cả nhà tắt bếp và mở cửa cho thoáng.', 'Soot is a sign that gas is burning only partly for lack of oxygen, and CO may form as well. Until it is fixed, keep the stove off and the windows open.')
          },
          {
            id: 'c9oa-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Đốt 1 mol methane CH₄ toả khoảng 890 kJ, đốt 1 mol butane C₄H₁₀ toả khoảng 2 880 kJ. Để có cùng một lượng nhiệt, đốt chất nào thải ra ít CO₂ hơn?', 'Burning 1 mol of methane, CH₄, gives about 890 kJ; 1 mol of butane, C₄H₁₀, gives about 2,880 kJ. For the same amount of heat, which one releases less CO₂?'),
            options: [
              { text: q('Đốt methane', 'Burning methane'), correct: true, feedback: q('Mỗi mol CO₂ đi kèm 890 kJ, còn butane là 2 880 : 4 = 720 kJ.', 'Each mole of CO₂ comes with 890 kJ; for butane it is 2,880 : 4 = 720 kJ.') },
              { text: q('Đốt butane', 'Burning butane'), feedback: q('Một mol butane toả nhiều nhiệt hơn thật, nhưng cũng sinh nhiều CO₂ hơn. Con chia nhiệt cho số mol CO₂.', 'One mole of butane does give more heat, but also more CO₂. Divide the heat by the moles of CO₂.') },
              { text: q('Hai chất bằng nhau', 'Both the same'), feedback: q('Con tính xem với mỗi chất, ứng với 1 mol CO₂ thì có bao nhiêu kJ.', 'For each fuel, work out how many kJ come with 1 mol of CO₂.') },
              { text: q('Không chất nào có CO₂', 'Neither makes CO₂'), feedback: q('Cả hai đều chứa carbon. Khi cháy hoàn toàn, carbon ấy đi đâu?', 'Both contain carbon. Where does it go when they burn completely?') }
            ],
            explain: q('1 mol CH₄ cho 1 mol CO₂, 1 mol C₄H₁₀ cho 4 mol CO₂. Methane thải ít CO₂ hơn, nhưng vẫn có thải. Methane rò ra cũng làm Trái Đất nóng lên, nên phải giữ đường ống thật kín.', '1 mol of CH₄ gives 1 mol of CO₂; 1 mol of C₄H₁₀ gives 4 mol. Methane releases less CO₂, but not none. Leaked methane also warms the Earth, so pipes must be kept tight.')
          },
          {
            id: 'c9oa-a4', type: 'open', kind: 'explain',
            prompt: q('Em con hỏi: “Gas trong bếp, xăng, cây nến trông khác hẳn nhau, sao lại cùng họ alkane?” Con giải thích cho em và dặn em một điều để an toàn.', 'A younger child asks, “Cooking gas, petrol and candles look so different. How can they all be alkanes?” Explain, and give one safety rule.'),
            points: [
              q('Giống nhau: chỉ có C và H, mạch hở, liên kết đơn, cháy toả nhiệt nên đều làm nhiên liệu.', 'Alike: only C and H, open chains, single bonds; they burn and give off heat, so all are fuels.'),
              q('Khác nhau: mạch ngắn thì là khí, dài hơn là chất lỏng, dài nữa là chất rắn.', 'Different: short chains are gases, longer ones liquids, still longer ones solids.'),
              q('An toàn: không nghịch lửa gần gas, xăng. Có mùi gas thì ra ngoài và báo người lớn.', 'Safety: no playing with fire near gas or petrol. If you smell gas, go outside and tell an adult.')
            ],
            model: q(
              'Ba thứ này chủ yếu gồm các alkane, phân tử chỉ có C và H nối nhau bằng liên kết đơn. Gas bếp có mạch 3 đến 4 C nên là khí. Xăng có mạch dài hơn nên là chất lỏng. Nến có mạch rất dài nên rắn. Cả ba đều cháy và toả nhiệt. Em đừng nghịch lửa, nhất là gần xăng và bình gas.',
              'All three are mostly alkanes, molecules with only C and H joined by single bonds. Cooking gas has chains of 3 to 4 C, so it is a gas. Petrol has longer chains, so it is liquid. Candle wax has very long chains, so it is solid. All of them burn and give off heat. Never play with fire, above all near petrol or a gas bottle.'
            ),
            explain: q('Cùng kiểu cấu tạo thì cháy giống nhau. Khác độ dài mạch thì khác thể khí, lỏng, rắn.', 'The same kind of structure means they burn alike. Different chain lengths make them gas, liquid or solid.')
          }
        ],
        mission: q(
          'Dùng đất nặn hoặc giấy vo viên làm “nguyên tử” và que tăm làm liên kết. Con lắp propane, rồi thử lắp hai chất cùng công thức C₄H₁₀. Nhớ đếm đủ bốn que quanh mỗi C.',
          'Use modelling clay or paper balls as atoms and toothpicks as bonds. Build propane, then try two substances with the formula C₄H₁₀. Check that every C has four sticks.'
        )
      },
      review: {
        cards: [
          { id: 'c9oa-r1', front: q('Hợp chất hữu cơ là gì? Ngoại lệ nào tuy có carbon vẫn là vô cơ?', 'What is an organic compound, and which carbon exceptions are inorganic?'), back: q('Hợp chất của carbon là hợp chất hữu cơ, trừ CO, CO₂, H₂CO₃ và các muối carbonate (CaCO₃…).', 'Carbon compounds are organic, except CO, CO₂, H₂CO₃, and carbonate salts (like CaCO₃).') },
          { id: 'c9oa-r2', front: q('Phân biệt hydrocarbon và dẫn xuất của hydrocarbon?', 'Distinguish hydrocarbons from hydrocarbon derivatives?'), back: q('Hydrocarbon chỉ gồm C và H; dẫn xuất ngoài C (và thường H) còn có nguyên tố khác như O, N, Cl…', 'Hydrocarbons contain only C and H; derivatives also contain elements like O, N, or Cl.') },
          { id: 'c9oa-r3', front: q('Công thức phân tử và công thức cấu tạo khác nhau thế nào?', 'How do molecular and structural formulas differ?'), back: q('CTPT cho biết thành phần và số nguyên tử mỗi nguyên tố; CTCT cho biết thêm trật tự và cách thức liên kết.', 'Molecular formula gives atom counts; structural formula also shows bonding order and bond types.') },
          { id: 'c9oa-r4', front: q('Alkane là gì? Viết công thức chung và tên 4 alkane đầu tiên.', 'What is an alkane? Give the general formula and first 4 names.'), back: q('Hydrocarbon mạch hở chỉ có liên kết đơn, CₙH₂ₙ₊₂ (n ≥ 1): CH₄ methane, C₂H₆ ethane, C₃H₈ propane, C₄H₁₀ butane.', 'Open-chain single-bond hydrocarbons, CₙH₂ₙ₊₂ (n ≥ 1): methane, ethane, propane, butane.') },
          { id: 'c9oa-r5', front: q('Sản phẩm chính của phản ứng cháy hoàn toàn alkane là gì?', 'Main products of complete alkane combustion?'), back: q('Khí CO₂ và hơi nước H₂O, toả nhiều nhiệt. VD: C₃H₈ + 5O₂ → 3CO₂ + 4H₂O (t°).', 'CO₂ gas and H₂O vapor with strong heat release. Ex: C₃H₈ + 5O₂ → 3CO₂ + 4H₂O.') },
          { id: 'c9oa-r6', front: q('Nêu ba dạng nhiên liệu ứng dụng từ alkane?', 'Name the three fuel forms of alkanes?'), back: q('Khí hoá lỏng (propane, butane trong bếp gas), nhiên liệu lỏng (xăng, dầu diesel) và nhiên liệu rắn (nến paraffin).', 'Liquefied gas (LPG propane/butane), liquid fuels (petrol, diesel), and solid fuel (paraffin wax).') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
