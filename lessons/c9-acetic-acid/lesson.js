/* Lesson: c9-acetic-acid, v2. Sources read 2026-12-25:
 * - PubChem (NIH), Acetic acid, CID 176: boiling point 118 °C, density 1.0446 g/cm³ at 25 °C, pKa 4.76 at 25 °C (CRC Handbook, HSDB):
 *   https://pubchem.ncbi.nlm.nih.gov/compound/176 . From pKa: in a 0.1 mol/L solution about 1.3% of the molecules are split into ions.
 * - PubChem (NIH), Ethyl acetate, CID 8857: density 0.90 g/cm³ at 20 °C, fruity smell: https://pubchem.ncbi.nlm.nih.gov/compound/8857
 * - NIOSH Pocket Guide, Ethyl acetate, class IB flammable liquid: https://www.cdc.gov/niosh/npg/npgd0260.html
 * - NIOSH Pocket Guide, Acetic acid, eye and skin burns, avoid skin contact above 10%: https://www.cdc.gov/niosh/npg/npgd0002.html
 * - Alabama Department of Public Health, Don't Mix Household Chemicals (30 Oct 2025), bleach + vinegar gives chlorine gas:
 *   https://www.alabamapublichealth.gov/blog/2025/10/chemicals.html ; McGill University OSS, The Art of Mixing Bleach and Acids (20 Mar 2017): https://www.mcgill.ca/oss/node/1900
 * - Bob Vila, How to Descale a Kettle: unplug, cool, vinegar and water, 30-60 minutes, rinse, boil and discard: https://www.bobvila.com/articles/how-to-descale-a-kettle/
 * - Exploratorium, Making Naked Eggs, two soaks of 24 hours with fresh vinegar: https://annex.exploratorium.edu/cooking/eggs/activity-naked.html
 * - Houzz, How to Clean Marble Countertops and Tile (9 Jul 2022), quoting the Marble Institute of America, no vinegar on marble:
 *   https://www.houzz.com/magazine/how-to-clean-marble-countertops-and-tile-stsetivw-vs~50954561
 * - LibreTexts, Acetic Acid Fermentation: acetic acid bacteria need oxygen to turn ethanol into acetic acid:
 *   https://chem.libretexts.org/Bookshelves/Biological_Chemistry/Fermentation_in_Food_Chemistry/01:_Modules/1.06:_Acetic_Acid_Fermentation
 * - VietNamNet (via Báo Mới), white vinegar made from acetic acid and water: industrial acid that is not food grade may hold impurities:
 *   https://baomoi.com/giam-trang-lam-tu-axit-acetic-voi-nuoc-co-doc-khong-c54709128.epi
 * - Wikipedia, Cellulose acetate: fibre made from natural cellulose with acetic acid and acetic anhydride, listed as semi-synthetic: https://en.wikipedia.org/wiki/Cellulose_acetate
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1e3a8a', VIOLET = '#5b21b6', AMBER = '#92400e', SKY = '#0369a1';
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function lab(x, y, vi, en, fill, size, anchor) { return S.t(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size, anchor) { return lab(x, y, s, s, fill, size, anchor); }
  function box(x, y, w, h, fill, line) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + fill + '" stroke="' + line + '" stroke-width="2.5"/>'; }
  function dots(list) { return list.map(function (b) { return '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" fill="#ffffff" stroke="#0369a1" stroke-width="2"/>'; }).join(''); }

  /* atoms: [symbol, x, y, ring?]; bonds: [from, to, double?]. A thick ring marks the –COOH group. */
  function molecule(list, bonds) {
    return bonds.map(function (b) {
      var p = list[b[0]], z = list[b[1]], l = Math.hypot(z[1] - p[1], z[2] - p[2]), ux = (z[1] - p[1]) / l, uy = (z[2] - p[2]) / l;
      return (b[2] ? [-5, 5] : [0]).map(function (o) {
        return '<line class="bond" x1="' + (p[1] + 18 * ux - o * uy).toFixed(1) + '" y1="' + (p[2] + 18 * uy + o * ux).toFixed(1) + '" x2="' + (z[1] - 18 * ux - o * uy).toFixed(1) + '" y2="' + (z[2] - 18 * uy + o * ux).toFixed(1) + '" stroke="#334155" stroke-width="3"/>';
      }).join('');
    }).join('') + list.map(function (a) {
      return '<circle class="atom ' + a[0] + '" cx="' + a[1] + '" cy="' + a[2] + '" r="18" fill="' + { C: '#e2e8f0', H: '#ffffff', O: '#fecaca' }[a[0]] + '" stroke="' + (a[3] ? '#b91c1c' : '#334155') + '" stroke-width="' + (a[3] ? 4 : 2) + '"/>' + same(a[1], a[2] + 8, a[0]);
    }).join('');
  }
  function bottle(x, y, w, h, fill, level) {
    return '<rect x="' + (x + w / 2 - 12) + '" y="' + (y - 26) + '" width="24" height="20" rx="4" fill="#475569"/><rect x="' + x + '" y="' + (y - 6) + '" width="' + w + '" height="' + (h + 6) + '" rx="12" fill="#ffffff" stroke="#334155" stroke-width="3"/>' +
      '<rect x="' + (x + 4) + '" y="' + (y + h - level - 4) + '" width="' + (w - 8) + '" height="' + level + '" rx="8" fill="' + fill + '"/>';
  }
  /* Test tube whose left wall is at x; inside = what lies at the bottom. */
  function tube(x, fill, inside) {
    return '<path d="M' + x + ',22 V122 A30,30 0 0 0 ' + (x + 60) + ',122 V22" fill="#ffffff" stroke="#334155" stroke-width="3"/><path d="M' + (x + 2) + ',62 V122 A28,28 0 0 0 ' + (x + 58) + ',122 V62 Z" fill="' + fill + '"/>' + inside;
  }
  function stones(x) { return [[14, 136], [34, 138], [46, 128], [24, 122]].map(function (p) { return '<circle cx="' + (x + p[0]) + '" cy="' + p[1] + '" r="8" fill="#e7e5e4" stroke="#78716c" stroke-width="2"/>'; }).join(''); }
  function rising(x) { return dots([[x + 16, 108, 5], [x + 38, 98, 6], [x + 22, 82, 7], [x + 42, 74, 6], [x + 24, 46, 8]]); }

  var picHook = card(bottle(28, 56, 110, 130, '#fef3c7', 104) + box(35, 100, 96, 60, '#ffffff', '#92400e') + lab(83, 126, 'Giấm', 'Vinegar', AMBER) +
    S.arrow(150, 124, 202, 124, '#64748b') +
    '<path d="M226,46 V196 H346 V46" fill="#ffffff" stroke="#334155" stroke-width="3"/><rect x="228" y="70" width="116" height="124" fill="#fef9c3"/><ellipse cx="286" cy="150" rx="32" ry="40" fill="#f5d0a9" stroke="#92400e" stroke-width="3"/>', 220);

  var picFormula = card(molecule([['C', 110, 106], ['C', 176, 106, 1], ['O', 176, 40, 1], ['O', 242, 106, 1], ['H', 308, 106, 1], ['H', 44, 106], ['H', 110, 54], ['H', 110, 158]],
    [[0, 1], [1, 2, 1], [1, 3], [3, 4], [0, 5], [0, 6], [0, 7]]) + box(120, 186, 160, 42, '#ffffff', '#64748b') + same(200, 215, 'CH₃–COOH', RED), 240);

  var picPhysical = card('<path d="M66,30 V66 L30,148 H146 L110,66 V30" fill="#ffffff" stroke="#334155" stroke-width="3"/><path d="M49,108 L33,146 H143 L127,108 Z" fill="#e0f2fe"/><rect x="82" y="16" width="12" height="118" rx="6" fill="#ffffff" stroke="#334155" stroke-width="2"/><rect x="86" y="58" width="4" height="72" fill="#dc2626"/>' +
    lab(96, 176, 'Sôi ở 118 °C', 'Boils at 118 °C', RED) + bottle(262, 42, 80, 106, '#fef3c7', 84) + lab(302, 176, 'Giấm ăn 2–5%', 'Vinegar 2–5%', AMBER) +
    lab(200, 226, '1 mL acid nặng 1,045 g', '1 mL of acid weighs 1.045 g', INK, 22), 260);

  /* 100 molecules in each box; a red one has split and given H⁺. 0.1 mol/L: HCl all, acetic acid about 1 in 100. */
  function crowd(x, split) {
    var s = box(x, 14, 168, 168, '#e0f2fe', '#0369a1');
    for (var i = 0; i < 100; i++) s += i < split ? '<circle class="split" cx="' + (x + 12 + 16 * ((i + (split < 100 ? 46 : 0)) % 10)) + '" cy="' + (26 + 16 * Math.floor((i + (split < 100 ? 46 : 0)) / 10)) + '" r="6.5" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>' : '';
    for (var k = 0; k < 100; k++) if (split < 100 && k !== 46) s += '<circle class="whole" cx="' + (x + 12 + 16 * (k % 10)) + '" cy="' + (26 + 16 * Math.floor(k / 10)) + '" r="5" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>';
    return s;
  }
  var picWeak = card(crowd(18, 100) + crowd(214, 1) + same(102, 212, 'HCl', RED) + same(298, 212, 'CH₃COOH', RED), 230);

  var picMetal = card(tube(60, '#e0f2fe', '<rect x="78" y="126" width="24" height="16" rx="3" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/>' + rising(60)) + same(150, 58, 'H₂↑', SKY, 22, 'start') + same(150, 140, 'Mg', INK, 22, 'start') +
    same(200, 190, '2CH₃COOH + Mg →') + same(200, 222, '(CH₃COO)₂Mg + H₂'), 240);
  var picBase = card(tube(30, '#7dd3fc', '') + same(104, 96, 'CuO', INK, 22, 'start') + tube(220, '#e0f2fe', '') + same(294, 96, 'NaOH', INK, 22, 'start') +
    same(200, 188, '2CH₃COOH + CuO →', SKY) + same(200, 218, '(CH₃COO)₂Cu + H₂O', SKY) + same(200, 258, 'CH₃COOH + NaOH →') + same(200, 288, 'CH₃COONa + H₂O'), 304);
  var picCarbonate = card(tube(60, '#e0f2fe', stones(60) + rising(60)) + same(150, 58, 'CO₂↑', SKY, 22, 'start') + same(150, 140, 'CaCO₃', INK, 22, 'start') +
    same(200, 190, '2CH₃COOH + CaCO₃ →') + same(200, 222, '(CH₃COO)₂Ca + CO₂ + H₂O'), 240);
  var picBurn = card('<path d="M200,14 C232,54 240,84 200,112 C160,84 168,54 200,14 Z" fill="#fdba74" stroke="#ea580c" stroke-width="3"/><path d="M140,112 H260 L244,146 H156 Z" fill="#ffffff" stroke="#334155" stroke-width="3"/>' +
    same(200, 186, 'CH₃COOH + 2O₂ →') + same(200, 218, '2CO₂ + 2H₂O'), 236);

  /* Building blocks of the ester; the dashed parts leave as water. */
  function part(x, y, w, s, kind) { return '<rect class="' + kind + '" x="' + x + '" y="' + y + '" width="' + w + '" height="44" rx="8" fill="' + { acid: '#fecaca', alc: '#ddd6fe', leave: '#ffffff' }[kind] + '" stroke="' + { acid: '#b91c1c', alc: '#6d28d9', leave: '#475569' }[kind] + '" stroke-width="2.5"' + (kind === 'leave' ? ' stroke-dasharray="6 5"' : '') + '/>' + same(x + w / 2, y + 30, s); }
  var picEster = card(part(22, 18, 96, 'CH₃CO', 'acid') + part(118, 18, 54, 'OH', 'leave') + same(196, 48, '+') + part(220, 18, 44, 'H', 'leave') + part(264, 18, 106, 'OC₂H₅', 'alc') +
    S.arrow(110, 70, 110, 110, '#64748b') + lab(130, 86, 'H₂SO₄ đặc, đun', 'conc. H₂SO₄, heat', RED, 22, 'start') + part(40, 118, 96, 'CH₃CO', 'acid') + part(136, 118, 106, 'OC₂H₅', 'alc') + same(264, 148, '+') + part(286, 118, 74, 'H₂O', 'leave'), 180);
  var picBack = card(box(18, 24, 164, 92, '#fee2e2', '#b91c1c') + same(100, 62, 'CH₃COOH', RED) + same(100, 98, 'C₂H₅OH', VIOLET) + box(230, 24, 156, 92, '#ede9fe', '#6d28d9') + same(308, 62, 'CH₃COOC₂H₅', VIOLET) + same(308, 98, 'H₂O', BLUE) +
    S.arrow(188, 56, 224, 56, '#334155') + S.arrow(224, 86, 188, 86, '#334155') + same(200, 154, 'CH₃COOH + C₂H₅OH ⇌') + same(200, 186, 'CH₃COOC₂H₅ + H₂O'), 204);

  var rods = '';
  [[92, 96], [122, 92], [152, 97], [182, 93], [108, 108], [140, 107], [170, 108]].forEach(function (p) { rods += '<rect class="germ" x="' + (p[0] - 9) + '" y="' + (p[1] - 4) + '" width="18" height="8" rx="4" fill="#86efac" stroke="#15803d" stroke-width="2"/>'; });
  var picMake = card('<path d="M74,44 V146 A14,14 0 0 0 88,160 H188 A14,14 0 0 0 202,146 V44" fill="#ffffff" stroke="#334155" stroke-width="3"/><path d="M76,90 V146 A12,12 0 0 0 88,158 H188 A12,12 0 0 0 200,146 V90 Z" fill="#fde68a"/>' + rods +
    S.arrow(110, 26, 110, 78, SKY) + S.arrow(166, 26, 166, 78, SKY) + same(138, 56, 'O₂', SKY) + lab(213, 90, 'Vi khuẩn giấm', 'Vinegar bacteria', GREEN, 22, 'start') + lab(213, 140, 'Rượu loãng', 'Weak alcohol', AMBER, 22, 'start') +
    same(200, 204, 'C₂H₅OH + O₂ → CH₃COOH + H₂O', INK, 21), 222);

  var picUses = card(bottle(72, 40, 52, 66, '#fef3c7', 48) + lab(98, 132, 'Giấm ăn', 'Vinegar', AMBER) +
    '<path d="M268,24 L238,42 L250,66 L262,58 V106 H338 V58 L350,66 L362,42 L332,24 Q300,44 268,24 Z" fill="#ddd6fe" stroke="#6d28d9" stroke-width="3"/>' + lab(300, 132, 'Tơ nhân tạo', 'Artificial fibre', VIOLET) +
    '<rect x="54" y="206" width="88" height="36" rx="18" fill="#ffffff" stroke="#b91c1c" stroke-width="3"/><path d="M98,206 H72 A18,18 0 0 0 72,242 H98 Z" fill="#fca5a5" stroke="#b91c1c" stroke-width="3"/>' + lab(98, 272, 'Thuốc', 'Medicine', RED) +
    '<path d="M270,246 V208 L294,184 H306 L330,208 V246 Z" fill="#bae6fd" stroke="#0369a1" stroke-width="3"/><path d="M296,184 V172 H304 V184 Z" fill="#0369a1"/>' + lab(300, 272, 'Keo, dung môi', 'Glue, solvent', SKY), 306);

  /* p3: wine-making tank with an airlock, and the vinegar tank still open to a choice. */
  function tank(x, fill) { return '<path d="M' + x + ',60 V160 H' + (x + 120) + ' V60" fill="#ffffff" stroke="#334155" stroke-width="3"/><rect x="' + (x + 2) + '" y="84" width="116" height="74" fill="' + fill + '"/>'; }
  var picTanks = card(tank(30, '#fed7aa') + '<rect x="24" y="46" width="132" height="14" rx="4" fill="#475569"/>' + lab(100, 188, 'Đường → rượu', 'Sugar → alcohol', AMBER) + S.arrow(166, 116, 222, 116, '#64748b') +
    tank(238, '#fde68a') + same(298, 40, '?', RED, 26) + lab(298, 188, 'Rượu → giấm', 'Alcohol → vinegar', AMBER), 224);

  /* Summary: where it comes from (top), what it is (middle), what it does (bottom). */
  function cell(x, w, line, meets, gives) {
    return box(x, 222, w, 122, '#ffffff', line) + same(x + w / 2, 252, meets) + '<line x1="' + (x + 12) + '" y1="264" x2="' + (x + w - 12) + '" y2="264" stroke="' + line + '" stroke-width="2"/>' +
      lab(x + w / 2, 290, 'Muối,', 'Salt,', AMBER) + same(x + w / 2, 334, gives, line);
  }
  var picSummary = card(box(8, 12, 174, 48, '#fef3c7', '#92400e') + same(95, 43, 'C₂H₅OH + O₂', AMBER) + S.arrow(150, 64, 180, 116, '#64748b') + lab(190, 86, 'vi khuẩn giấm', 'vinegar bacteria', GREEN, 22, 'start') +
    box(110, 122, 180, 50, '#fee2e2', '#b91c1c') + same(200, 155, 'CH₃–COOH', RED) +
    S.arrow(140, 176, 82, 216, '#64748b') + S.arrow(200, 176, 200, 216, '#64748b') + S.arrow(260, 176, 322, 216, '#64748b') +
    cell(10, 108, '#0369a1', 'Mg', 'H₂') + cell(128, 144, '#6d28d9', 'CuO, NaOH', 'H₂O') + cell(282, 108, '#0369a1', 'CaCO₃', 'CO₂') +
    box(10, 356, 380, 96, '#ede9fe', '#6d28d9') + same(200, 386, '+ C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O', VIOLET, 21) + lab(200, 416, 'H₂SO₄ đặc, đun nóng', 'conc. H₂SO₄, heat', RED), 464);

  KL.registerLesson({
    id: 'c9-acetic-acid',
    version: 2,
    minutes: 30,
    summary: q('Vì sao giấm nấu ăn được mà lại hoà tan được vỏ trứng, cặn ấm? Mùi trái cây nhân tạo làm từ đâu? Và vì sao không bao giờ được trộn giấm với nước tẩy Javel?', 'Why can vinegar, which we eat, dissolve eggshell and kettle scale? Where do bottled fruit smells come from? And why must vinegar never be mixed with bleach?'),
    terms: [
      { vi: 'acetic acid', en: 'acetic acid' },
      { vi: 'nhóm –COOH', en: 'carboxyl group (–COOH)' },
      { vi: 'giấm ăn', en: 'vinegar' },
      { vi: 'phản ứng ester hoá', en: 'esterification' },
      { vi: 'ethyl acetate', en: 'ethyl acetate' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Acetic acid', en: 'Acetic acid' }, url: 'https://www.youtube.com/watch?v=bBNUVqXdI90' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Tính chất acetic acid', en: 'Properties of acetic acid' }, url: 'https://www.youtube.com/watch?v=e5u0jZLEIl0' },
      { kind: 'video', lang: 'vi', source: 'Tuyensinh247 - Học trực tuyến', verified: '2026-12-17', title: { vi: 'Giấm ăn, ester hoá', en: 'Vinegar and esterification' }, url: 'https://www.youtube.com/watch?v=JFyNDIQ9c6A' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tính chất của acetic acid (tiếng Anh)', 'Properties of ethanoic acetic acid (English)'), url: search('ethanoic acetic acid reactions carbonate esterification chemistry') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Phản ứng ester hoá tạo mùi thơm (tiếng Anh)', 'Esterification ethyl acetate chemistry (English)'), url: search('esterification acetic acid ethanol ethyl acetate lab') }
    ],
    steps: {
      hook: {
        scenario: q('Con đặt một quả trứng gà sống, còn nguyên vỏ, vào cốc rồi đổ giấm ăn ngập trứng. Hôm sau con thay giấm mới và để thêm một ngày nữa.', 'You put a raw egg, shell and all, into a glass and cover it with vinegar. The next day you change the vinegar and leave it one more day.'),
        figure: { svg: picHook, alt: q('Chai giấm và quả trứng còn vỏ nằm chìm trong cốc giấm.', 'A bottle of vinegar, and an egg with its shell under vinegar in a glass.') },
        prompt: q('Sau hai ngày, vỏ quả trứng thế nào?', 'After two days, what is the eggshell like?'),
        options: [
          { text: q('Vỏ cứng biến mất, trứng mềm', 'The hard shell is gone, the egg is soft') },
          { text: q('Vỏ vẫn cứng, vì giấm là đồ ăn', 'Still hard, because vinegar is a food') },
          { text: q('Vỏ cứng hơn, vì ngấm giấm', 'Harder, because vinegar soaked in') }
        ],
        answer: 0,
        reveal: q('Vỏ trứng chủ yếu là CaCO₃. Giấm có acetic acid, chất này phản ứng với vỏ nên bọt khí bám đầy quả trứng và vỏ mỏng dần. Cuối cùng chỉ còn lớp màng mềm bọc bên ngoài. Giấm ăn được mà vẫn là một acid thật sự.', 'Eggshell is mostly CaCO₃. Vinegar holds acetic acid, which reacts with the shell, so bubbles cover the egg and the shell gets thinner. In the end only a soft skin is left around it. We can eat vinegar, yet it is a real acid.')
      },
      explore: {
        intro: q('**Thử tính acid:** đoán hiện tượng rồi mới nhỏ acid. **Ghép ester:** đoán chất tạo thành rồi mới đun. Mỗi câu chỉ tính lần đoán đầu. Đây là phòng thí nghiệm trên máy, con không làm thật ở nhà.', '**Test the acid:** guess what you will see, then add the acid. **Build an ester:** guess the product, then heat. Only the first guess of each case counts. This is a lab on screen, not something to try at home.'),
        widget: 'c9-acetic-acid/vinegar-lab',
        tasks: [
          { id: 'c9aa-t1', auto: true, text: q('Mở Thử tính acid. Đoán đúng ngay lần đầu với 4 chất khác nhau.', 'Open Test the acid. Guess right the first time for 4 different substances.') },
          { id: 'c9aa-t2', auto: true, text: q('Mở Ghép ester. Đoán đúng ngay lần đầu ở 4 câu khác nhau.', 'Open Build an ester. Guess right the first time in 4 different cases.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Acetic acid là chất thế nào?', 'What kind of substance is acetic acid?'),
            items: [
              { svg: picFormula, alt: q('Phân tử acetic acid có 2 C, 4 H, 2 O. Nhóm –COOH viền đậm: C nối đôi với một O và nối với nhóm –OH.', 'An acetic acid molecule with 2 C, 4 H and 2 O. The –COOH group has a thick outline: C double-bonded to one O and bonded to –OH.'),
                text: q('Acetic acid có công thức C₂H₄O₂. Nhóm –COOH gồm –OH nối với C=O, chính nhóm này tạo nên tính acid.', 'Acetic acid is C₂H₄O₂. The –COOH group is an –OH joined to C=O, and it makes the molecule an acid.') },
              { svg: picPhysical, alt: q('Bình chất lỏng không màu có nhiệt kế, ghi sôi ở 118 °C. Chai giấm ghi 2–5%. 1 mL acetic acid nặng 1,045 g ở 25 °C.', 'A flask of colourless liquid with a thermometer, boiling at 118 °C. A bottle of vinegar marked 2–5%. 1 mL of acetic acid weighs 1.045 g at 25 °C.'),
                text: q('Đó là chất lỏng không màu, vị chua, mùi hắc, tan trong nước theo mọi tỉ lệ. Giấm ăn chỉ chứa khoảng 2–5%.', 'It is a colourless, sour, sharp-smelling liquid that mixes with water in any proportion. Vinegar holds only about 2–5% of it.') },
              { svg: picWeak, alt: q('Hai ô cùng có 100 phân tử. Ô HCl cả 100 phân tử đã tách ra ion. Ô CH₃COOH chỉ 1 phân tử tách.', 'Two boxes of 100 molecules. In the HCl box all 100 have split into ions. In the CH₃COOH box only 1 has.'),
                text: q('Acetic acid là acid yếu. Trong dung dịch 0,1 mol/L, cứ khoảng 100 phân tử mới có 1 phân tử tách ra H⁺.', 'Acetic acid is a weak acid. In a 0.1 mol/L solution only about 1 molecule in 100 gives off H⁺.') }
            ]
          },
          {
            type: 'chain',
            title: q('Yếu nhưng vẫn làm đủ việc của một acid', 'Weak, but it does everything an acid does'),
            items: [
              { svg: picMetal, alt: q('Mảnh Mg trong ống nghiệm sủi bọt khí H₂. 2CH₃COOH + Mg → (CH₃COO)₂Mg + H₂.', 'A piece of Mg in a test tube with H₂ bubbles. 2CH₃COOH + Mg → (CH₃COO)₂Mg + H₂.'),
                text: q('Acid làm đỏ quỳ tím. Kim loại đứng trước hydrogen trong dãy hoạt động, như Mg, đẩy được H₂ ra khỏi acid.', 'It turns litmus red. Metals above hydrogen in the reactivity series, such as Mg, push H₂ out of the acid.') },
              { svg: picBase, alt: q('Ống CuO thành dung dịch xanh, ống NaOH không màu. 2CH₃COOH + CuO → (CH₃COO)₂Cu + H₂O và CH₃COOH + NaOH → CH₃COONa + H₂O.', 'The CuO tube holds a blue solution, the NaOH tube is colourless. 2CH₃COOH + CuO → (CH₃COO)₂Cu + H₂O and CH₃COOH + NaOH → CH₃COONa + H₂O.'),
                text: q('Với oxide kim loại và base, H của nhóm –COOH ghép vào O hay OH thành nước. Phần còn lại là muối acetate.', 'With metal oxides and bases, the H of –COOH joins O or OH to make water. What is left is an acetate salt.') },
              { svg: picCarbonate, alt: q('Đá vôi trong ống nghiệm sủi bọt khí CO₂. 2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂ + H₂O.', 'Limestone in a test tube with CO₂ bubbles. 2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂ + H₂O.'),
                text: q('Với muối carbonate thì có khí CO₂. CaCO₃ không tan trong nước đã thành muối tan, rửa là trôi.', 'With carbonates, CO₂ gas comes off. CaCO₃, which does not dissolve in water, becomes a soluble salt that rinses away.') },
              { svg: picBurn, alt: q('Acetic acid cháy. CH₃COOH + 2O₂ → 2CO₂ + 2H₂O.', 'Acetic acid burning. CH₃COOH + 2O₂ → 2CO₂ + 2H₂O.'),
                text: q('Là chất hữu cơ, acetic acid đặc cũng cháy được, tạo thành CO₂ và hơi nước.', 'As an organic substance, concentrated acetic acid can also burn, giving CO₂ and water vapour.') }
            ]
          },
          {
            type: 'chain',
            title: q('Từ rượu ra giấm, từ giấm ra mùi thơm', 'From alcohol to vinegar, from vinegar to fragrance'),
            items: [
              { svg: picEster, alt: q('CH₃CO–OH và H–OC₂H₅ bỏ OH và H thành nước, phần còn lại nối thành CH₃COOC₂H₅. Cần H₂SO₄ đặc và đun nóng.', 'CH₃CO–OH and H–OC₂H₅ lose OH and H as water; the rest joins into CH₃COOC₂H₅. It needs concentrated H₂SO₄ and heat.'),
                text: q('Đun acetic acid với ethylic alcohol, có H₂SO₄ đặc, ta được ethyl acetate. Đây là phản ứng ester hoá.', 'Heat acetic acid with ethanol and concentrated H₂SO₄ to get ethyl acetate. This is esterification.') },
              { svg: picBack, alt: q('Hai mũi tên ngược chiều giữa acid, alcohol và ester, nước. CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O.', 'Two opposite arrows between acid with alcohol and ester with water. CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O.'),
                text: q('Dấu ⇌ nghĩa là phản ứng thuận nghịch. Ester và nước cũng quay lại thành acid và alcohol.', 'The sign ⇌ means the reaction is reversible. Ester and water also turn back into acid and alcohol.') },
              { svg: picMake, alt: q('Lọ rượu loãng để hở, vi khuẩn giấm nổi trên mặt, khí O₂ đi vào. C₂H₅OH + O₂ → CH₃COOH + H₂O.', 'An open jar of weak alcohol, vinegar bacteria on the surface, O₂ going in. C₂H₅OH + O₂ → CH₃COOH + H₂O.'),
                text: q('Giấm làm từ rượu loãng. Vi khuẩn giấm (men giấm) lấy O₂ để biến ethylic alcohol thành acetic acid.', 'Vinegar is made from weak alcohol. Vinegar bacteria use O₂ to turn ethanol into acetic acid.') },
              { svg: picUses, alt: q('Bốn hình: chai giấm, áo bằng tơ nhân tạo, viên thuốc, lọ keo và dung môi.', 'Four pictures: a bottle of vinegar, a shirt of artificial fibre, a pill, a jar of glue and solvent.'),
                text: q('Nhà máy còn dùng acetic acid làm thuốc, phẩm nhuộm, keo, dung môi và tơ nhân tạo từ cellulose của gỗ, bông.', 'Factories also use acetic acid for medicines, dyes, glue, solvents and artificial (semi-synthetic) fibres from wood or cotton cellulose.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Không bao giờ trộn giấm với nước tẩy Javel, khí chlorine bay ra rất độc. Lỡ ngửi thấy mùi hắc thì ra ngay chỗ thoáng và gọi người lớn.', 'Never mix vinegar with bleach: poisonous chlorine gas comes off. If you smell something sharp, go out to fresh air at once and call an adult.') },
          { type: 'callout', kind: 'warning', text: q('Acetic acid đặc và H₂SO₄ đặc gây bỏng nặng. Phản ứng ester hoá chỉ làm trong phòng thí nghiệm có thầy cô.', 'Concentrated acetic acid and H₂SO₄ cause severe burns. Esterification is only for a school lab with a teacher.') },
          { type: 'callout', kind: 'myth', text: q('“Acid yếu nghĩa là acid loãng.” Sai. Yếu là ít phân tử tách ra H⁺. Acetic acid đặc vẫn là acid yếu mà làm bỏng da.', '“A weak acid is a dilute acid.” Wrong. Weak means few molecules give off H⁺. Concentrated acetic acid is still a weak acid, yet it burns skin.') },
          { type: 'callout', kind: 'myth', text: q('“Cứ có mùi trái cây là có trái cây thật.” Chưa chắc. Nhiều ester dễ bay hơi có mùi hoa quả nên được pha làm hương liệu.', '“A fruity smell means real fruit.” Not always. Many esters evaporate easily and smell of fruit or flowers, so they are used as flavourings.') },
          {
            type: 'check',
            question: {
              id: 'c9aa-c1', type: 'mcq',
              prompt: q('Bốn chất lỏng dưới đây, chất nào làm đá vôi sủi bọt khí giống như acetic acid?', 'Which of these four liquids makes limestone fizz the way acetic acid does?'),
              options: [
                { text: q('C₃H₇–COOH', 'C₃H₇–COOH'), correct: true, feedback: q('Có đủ C=O và –OH trên cùng một nguyên tử C.', 'It has both C=O and –OH on the same C atom.') },
                { text: q('C₃H₇–CH₂–OH', 'C₃H₇–CH₂–OH'), feedback: q('Chất này có –OH giống cồn. Cồn đổ lên đá vôi có sủi bọt không?', 'This one has –OH, like ethanol. Does ethanol fizz on limestone?') },
                { text: q('C₃H₇–CHO', 'C₃H₇–CHO'), feedback: q('Chất này có C=O nhưng H gắn thẳng vào C. Con tìm nhóm –OH xem.', 'This one has C=O, but its H is bonded straight to C. Look for an –OH group.') },
                { text: q('HCOO–C₃H₇', 'HCOO–C₃H₇'), feedback: q('Con vẽ ra xem sau hai nguyên tử O là H hay C₃H₇. Còn H nào gắn với O không?', 'Draw it: after the two O atoms, is there H or C₃H₇? Is any H still bonded to O?') }
              ],
              explain: q('Tính acid do nhóm –COOH tạo ra. Chỉ C₃H₇–COOH còn đủ nhóm này, nên nó phản ứng với CaCO₃ và cho khí CO₂.', 'The –COOH group makes the acid. Only C₃H₇–COOH has the whole group, so it reacts with CaCO₃ and gives CO₂.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: q('C₂H₅OH gặp O₂ nhờ vi khuẩn giấm thành CH₃–COOH. Chất này gặp Mg cho muối và H₂, gặp CuO hay NaOH cho muối và H₂O, gặp CaCO₃ cho muối, CO₂ và H₂O, gặp C₂H₅OH cho ester và nước.', 'C₂H₅OH and O₂ with vinegar bacteria give CH₃–COOH. It gives a salt and H₂ with Mg, a salt and H₂O with CuO or NaOH, a salt, CO₂ and H₂O with CaCO₃, and an ester and water with C₂H₅OH.'),
          caption: q('Đọc từ trên xuống: acetic acid làm từ đâu, rồi gặp chất nào thì thành gì.', 'Read from the top: what acetic acid is made from, then what it turns into with each substance.')
        },
        keyPoints: [
          { svg: picFormula, alt: q('Phân tử CH₃–COOH.', 'The molecule CH₃–COOH.'), text: q('Nhóm –COOH làm cho CH₃–COOH có tính acid.', 'The –COOH group makes CH₃–COOH an acid.') },
          { svg: picWeak, alt: q('100 phân tử acetic acid chỉ 1 phân tử tách ion.', 'Of 100 acetic acid molecules only 1 has split.'), text: q('Acid yếu: chỉ ít phân tử tách ra H⁺.', 'Weak acid: only a few molecules give off H⁺.') },
          { svg: picCarbonate, alt: q('Đá vôi sủi bọt trong acetic acid.', 'Limestone fizzing in acetic acid.'), text: q('Phản ứng với kim loại trước H, oxide, base và muối carbonate.', 'Reacts with metals above H, oxides, bases and carbonates.') },
          { svg: picEster, alt: q('Hai phần ghép thành ester, tách ra nước.', 'Two parts join into an ester and water leaves.'), text: q('Acid + alcohol ⇌ ester + nước, cần H₂SO₄ đặc và đun nóng.', 'Acid + alcohol ⇌ ester + water, with concentrated H₂SO₄ and heat.') },
          { svg: picMake, alt: q('Lọ rượu loãng đang thành giấm.', 'A jar of weak alcohol turning into vinegar.'), text: q('Vi khuẩn giấm và O₂ biến rượu loãng thành giấm.', 'Vinegar bacteria and O₂ turn weak alcohol into vinegar.') }
        ],
        links: [
          { lesson: 'c9-ethanol', note: q('Ethylic alcohol là nguyên liệu làm giấm. Nó cũng là chất ghép với acetic acid để thành ester, nhờ nhóm –OH.', 'Ethanol is the raw material of vinegar. It is also the partner that joins acetic acid to make an ester, thanks to its –OH group.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c9aa-p1', type: 'mcq', kind: 'find-error',
            prompt: q('Có người mua can acetic acid công nghiệp, pha với nước còn 4% rồi bảo: “Cùng một chất, cùng nồng độ, nên ăn được như giấm gạo.” Người ấy bỏ sót điều gì?', 'Someone buys industrial acetic acid, dilutes it with water to 4% and says: “Same substance, same strength, so it is as good to eat as rice vinegar.” What did they miss?'),
            options: [
              { text: q('Hoá chất công nghiệp có thể lẫn tạp chất độc', 'Industrial chemicals may contain toxic impurities'), correct: true, feedback: q('Pha thêm nước không lấy được chất lẫn bên trong ra.', 'Adding water does not take out what is mixed in.') },
              { text: q('Acetic acid công nghiệp có công thức khác giấm', 'Industrial acetic acid has a different formula'), feedback: q('Đã gọi là acetic acid thì phân tử nào cũng như nhau. Con nghĩ xem trong can còn gì khác.', 'Any acetic acid molecule is the same. Think about what else may be in the can.') },
              { text: q('Dung dịch 4% vẫn còn quá đặc để làm giấm ăn', 'A 4% solution is still too strong to be vinegar'), feedback: q('Con so 4% với nồng độ thường gặp của giấm ăn.', 'Compare 4% with the usual strength of vinegar.') },
              { text: q('Pha loãng với nước làm acid yếu thành acid mạnh', 'Diluting with water turns a weak acid into a strong one'), feedback: q('Mạnh hay yếu tuỳ vào loại acid. Thêm nước có đổi nó thành HCl được không?', 'Strong or weak depends on the kind of acid. Can water turn it into HCl?') }
            ],
            explain: q('Phân tử acetic acid ở đâu cũng giống nhau, nhưng hoá chất công nghiệp không được làm sạch theo chuẩn thực phẩm. Khi mua giấm, con xem nhãn có thành phần, nơi sản xuất và hạn dùng.', 'Acetic acid molecules are the same everywhere, but industrial chemicals are not purified to food standards. When buying vinegar, check the label for ingredients, maker and expiry date.')
          },
          {
            id: 'c9aa-p2', type: 'mcq', kind: 'what-if',
            prompt: q('Cô thả mẩu Mg vào HCl dư, Mg tan hết và sủi bọt rất mạnh. Nếu thay bằng CH₃COOH cùng thể tích, cùng nồng độ và vẫn dư, mẩu Mg y như trước, thì khí H₂ thế nào?', 'A piece of Mg dissolves fully in excess HCl, fizzing hard. Replace the HCl with CH₃COOH of the same volume and concentration, still in excess, with an identical piece of Mg. What about the H₂?'),
            options: [
              { text: q('Sủi chậm hơn, cuối cùng được lượng khí bằng nhau', 'It fizzes more slowly but gives the same amount in the end'), correct: true, feedback: q('H⁺ dùng đến đâu, các phân tử còn lại tách thêm đến đó.', 'As H⁺ is used up, more of the remaining molecules split.') },
              { text: q('Sủi chậm hơn, cuối cùng được ít khí hơn hẳn', 'It fizzes more slowly and gives much less in the end'), feedback: q('Acid đang dư, vậy lượng khí do chất nào quyết định? Con đếm số mol Mg ở hai ống.', 'The acid is in excess, so what sets the amount of gas? Count the moles of Mg in both tubes.') },
              { text: q('Sủi nhanh như nhau, vì hai acid cùng nồng độ', 'It fizzes just as fast, as the concentrations are equal'), feedback: q('Cùng nồng độ acid, nhưng số H⁺ có sẵn trong hai ống có bằng nhau không?', 'The acid concentrations match, but is the same amount of H⁺ ready in both tubes?') },
              { text: q('Không sủi bọt, vì acid yếu không phản ứng với Mg', 'No fizzing, as a weak acid does not react with Mg'), feedback: q('Con nhớ lại ống Mg trong phần Khám phá. Acid yếu có phản ứng không?', 'Remember the Mg tube in the lab on screen. Did the weak acid react?') }
            ],
            explain: q('Acid yếu có ít H⁺ sẵn nên phản ứng chậm hơn. Nhưng acid dư thì Mg vẫn tan hết, mà cứ 1 mol Mg cho 1 mol H₂, nên hai ống được lượng khí như nhau.', 'A weak acid has little H⁺ ready, so it reacts more slowly. With excess acid all the Mg still dissolves, and 1 mol of Mg gives 1 mol of H₂, so both tubes give the same amount of gas.')
          },
          {
            id: 'c9aa-p3', type: 'mcq', kind: 'connect',
            figure: { svg: picTanks, alt: q('Thùng thứ nhất đậy kín, đường thành rượu. Thùng thứ hai, rượu thành giấm, phía trên còn dấu hỏi.', 'The first tank is closed, sugar turns into alcohol. The second, where alcohol turns into vinegar, has a question mark above it.') },
            prompt: q('Khi ủ đường thành rượu, nhà máy đậy kín thùng. Sang thùng sau, rượu loãng phải thành giấm. Làm gì thì giấm lên men nhanh nhất?', 'To turn sugar into alcohol, a factory keeps the tank closed. In the next tank the weak alcohol must become vinegar. What makes this go fastest?'),
            options: [
              { text: q('Thổi không khí qua thùng rượu loãng', 'Blow air through the weak alcohol'), correct: true, feedback: q('Con đã nhìn đúng chất còn thiếu ở vế trái của phương trình.', 'You spotted what the left side of the equation needs.') },
              { text: q('Đậy thật kín như ở thùng ủ rượu', 'Close it tightly like the first tank'), feedback: q('Hai thùng có hai loại vi sinh vật khác nhau. Ở thùng này rượu phản ứng với chất nào?', 'The two tanks hold different microbes. What does the alcohol react with in this one?') },
              { text: q('Thổi khí CO₂ vào đầy thùng rượu', 'Fill the tank with CO₂ gas'), feedback: q('Con xem lại phương trình lên men giấm. CO₂ có mặt ở đó không?', 'Look at the vinegar equation again. Does CO₂ appear there?') },
              { text: q('Đun sôi thùng rượu trong nhiều giờ', 'Boil the alcohol for many hours'), feedback: q('Khi nước sôi, vi khuẩn giấm và ethylic alcohol sẽ ra sao?', 'What happens to the vinegar bacteria and the ethanol at boiling point?') }
            ],
            explain: q('C₂H₅OH + O₂ → CH₃COOH + H₂O. Vi khuẩn giấm cần nhiều O₂. Vì vậy chai rượu vang mở nắp để lâu cũng bị chua.', 'C₂H₅OH + O₂ → CH₃COOH + H₂O. Vinegar bacteria need plenty of O₂. That is also why an opened bottle of wine turns sour.')
          },
          {
            id: 'c9aa-p4', type: 'mcq', kind: 'explain',
            prompt: q('Cô đun CH₃COOH với C₂H₅OH và H₂SO₄ đặc, để nguội rồi rót vào nước muối bão hoà. Một lớp chất lỏng nổi lên trên. Vì sao biết lớp ấy không phải acid hay cồn còn dư?', 'A teacher heats CH₃COOH with C₂H₅OH and concentrated H₂SO₄, lets it cool and pours it into saturated salt water. A liquid layer floats on top. How do we know it is not leftover acid or ethanol?'),
            options: [
              { text: q('Acid và cồn tan vào nước, lớp này thì không', 'Acid and ethanol mix with water, this layer does not'), correct: true, feedback: q('Tách thành lớp riêng là dấu hiệu có chất mới, ít tan trong nước.', 'A separate layer shows a new substance that hardly dissolves in water.') },
              { text: q('Acid và cồn có màu, còn lớp này không màu', 'Acid and ethanol are coloured, this layer is colourless'), feedback: q('Con nhớ lại acetic acid và cồn nguyên chất màu gì.', 'Remember what colour pure acetic acid and pure ethanol are.') },
              { text: q('Acid và cồn nặng hơn nước, lớp này nhẹ hơn', 'Acid and ethanol are heavier than water, this is lighter'), feedback: q('1 mL cồn nặng 0,789 g. Cồn có nặng hơn nước không?', '1 mL of ethanol weighs 0.789 g. Is ethanol heavier than water?') },
              { text: q('Acid và cồn đã phản ứng hết, không còn dư', 'Acid and ethanol have fully reacted, none is left'), feedback: q('Con nhìn lại dấu ⇌. Phản ứng này có đi đến hết được không?', 'Look at the ⇌ sign again. Can this reaction go all the way?') }
            ],
            explain: q('Acid và cồn dư nằm lại trong lớp nước muối. Ethyl acetate ít tan, nhẹ hơn nước nên nổi thành lớp không màu, có mùi thơm nhẹ.', 'Leftover acid and ethanol stay in the salt water. Ethyl acetate hardly dissolves and is lighter than water, so it floats as a colourless layer with a light fruity smell.')
          },
          {
            id: 'c9aa-p5', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử trong một ống của nhà máy có 300 g cặn, coi như toàn CaCO₃ (M = 100 g/mol). Cần ít nhất bao nhiêu mol CH₃COOH để hoà tan hết?', 'Suppose a factory pipe holds 300 g of scale, all of it CaCO₃ (M = 100 g/mol). At least how many moles of CH₃COOH dissolve it completely?'),
            answer: 6,
            unit: q('mol', 'mol'),
            wrongFeedback: q('Con đổi 300 g ra số mol CaCO₃ trước. Rồi viết phương trình đã cân bằng, xem mỗi mol CaCO₃ cần mấy mol CH₃COOH.', 'First turn 300 g into moles of CaCO₃. Then write the balanced equation: how many moles of CH₃COOH does each mole of CaCO₃ need?'),
            explain: q('Số mol CaCO₃: 300 : 100 = 3. Theo 2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂ + H₂O, cứ 1 mol CaCO₃ cần 2 mol acid, nên cần 3 · 2 = 6 mol.', 'Moles of CaCO₃: 300 : 100 = 3. By 2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂ + H₂O, 1 mol of CaCO₃ needs 2 mol of acid, so 3 · 2 = 6 mol.')
          },
          {
            id: 'c9aa-p6', type: 'mcq', kind: 'explain',
            prompt: q('Cô trộn bột Zn, CuO và Cu trong ống nghiệm, cho acetic acid dư vào rồi đun nhẹ đến khi phản ứng xong. Chất rắn nào còn lại dưới đáy?', 'A teacher mixes powdered Zn, CuO and Cu in a test tube, adds excess acetic acid and warms it gently until the reactions finish. Which solid is left at the bottom?'),
            options: [
              { text: q('Chỉ còn Cu', 'Only Cu'), correct: true, feedback: q('Con đã xét riêng từng chất và nhớ dãy hoạt động hoá học.', 'You checked each substance and used the reactivity series.') },
              { text: q('Còn Cu và CuO', 'Cu and CuO'), feedback: q('CuO là oxide kim loại. Oxide kim loại gặp acid thì sao?', 'CuO is a metal oxide. What happens when a metal oxide meets an acid?') },
              { text: q('Còn Zn và Cu', 'Zn and Cu'), feedback: q('Con tìm Zn trong dãy hoạt động hoá học, xem nó đứng phía nào của hydrogen.', 'Find Zn in the reactivity series. Which side of hydrogen is it on?') },
              { text: q('Không còn gì', 'Nothing is left'), feedback: q('Không phải kim loại nào cũng đẩy được hydrogen ra khỏi acid. Con xét từng chất một.', 'Not every metal can push hydrogen out of an acid. Check the substances one by one.') }
            ],
            explain: q('Zn đứng trước H nên tan, cho khí H₂. CuO phản ứng thành muối và nước. Cu đứng sau H nên không phản ứng với acetic acid.', 'Zn is above H, so it dissolves and gives H₂. CuO turns into a salt and water. Cu is below H, so it does not react with acetic acid.')
          }
        ]
      },
      apply: {
        intro: q('Con dùng điều vừa học để chọn cách làm, chọn đồ vật và giữ an toàn trong nhà.', 'Use what you have learned to choose a method, choose an object and stay safe at home.'),
        questions: [
          {
            id: 'c9aa-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Ấm điện nhà con đóng một lớp cặn trắng chứa CaCO₃. Bố nhờ con chọn một trong bốn cách làm sạch. Con chọn cách nào?', 'Your electric kettle has a white layer of scale containing CaCO₃. Dad asks you to pick one of four cleaning plans. Which one?'),
            options: [
              { text: q('Rút điện, chờ nguội, ngâm giấm pha nước, rồi tráng sạch', 'Unplug, let it cool, soak in vinegar and water, then rinse'), correct: true, feedback: q('Vừa đúng chất tan được cặn, vừa an toàn từ đầu đến cuối.', 'The right substance for the scale, and safe from start to finish.') },
              { text: q('Rút điện, chờ nguội, ngâm nước muối đặc, rồi tráng sạch', 'Unplug, let it cool, soak in strong salt water, then rinse'), feedback: q('Các bước an toàn đều có. Nhưng NaCl có phản ứng với CaCO₃ không?', 'The safety steps are fine. But does NaCl react with CaCO₃?') },
              { text: q('Rút điện, chờ nguội, ngâm giấm pha nước, rồi đun nước uống', 'Unplug, let it cool, soak in vinegar and water, then make tea'), feedback: q('Cặn đã tan và giấm thừa đang ở đâu trong ấm? Còn thiếu một bước.', 'Where are the dissolved scale and leftover vinegar now? One step is missing.') },
              { text: q('Cắm điện sẵn, ngâm cả ấm lẫn đế vào chậu giấm pha nước', 'Leave it plugged in and soak kettle and base in a vinegar bath'), feedback: q('Đế ấm có mạch điện. Để nước ngấm vào khi còn cắm điện thì chuyện gì xảy ra?', 'The base has electric parts. What can happen if liquid gets in while it is plugged in?') }
            ],
            explain: q('Acetic acid biến CaCO₃ thành muối tan nên cặn trôi đi. Khi ngâm có khí CO₂, con đừng đậy kín. Con xem hướng dẫn của ấm và làm cùng người lớn.', 'Acetic acid turns CaCO₃ into a soluble salt, so the scale washes away. CO₂ forms during soaking, so leave the lid open. Check the kettle’s manual and do it with an adult.')
          },
          {
            id: 'c9aa-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Cả nhà dọn dẹp, mẹ pha một chai giấm loãng để lau vết ố. Món nào con phải dặn mẹ đừng lau bằng giấm?', 'The family is cleaning, and Mum has a spray bottle of diluted vinegar for stains. Which item should you tell her not to wipe with it?'),
            options: [
              { text: q('Mặt bàn đá marble (chủ yếu CaCO₃)', 'Marble table top (mostly CaCO₃)'), correct: true, feedback: q('Vết ố hết thì mặt đá bóng cũng mòn theo.', 'The stain may go, but so does the polish of the stone.') },
              { text: q('Tấm kính cửa sổ (chủ yếu là SiO₂)', 'Window glass (mostly SiO₂)'), feedback: q('Chai lọ đựng giấm làm bằng gì? Giấm có ăn mòn chai không?', 'What are vinegar bottles made of? Does vinegar eat through them?') },
              { text: q('Hộp nhựa đựng cơm (polyethylene)', 'Plastic lunch box (polyethylene)'), feedback: q('Polyethylene chỉ có liên kết C–C và C–H. Nó có gì để acid phản ứng không?', 'Polyethylene has only C–C and C–H bonds. Is there anything for the acid to react with?') },
              { text: q('Bồn rửa bằng sứ tráng men (silicate)', 'Glazed ceramic sink (silicate)'), feedback: q('Bát sứ vẫn đựng dưa muối, nước chấm có giấm. Bát có bị sao không?', 'Ceramic bowls hold pickles and vinegar sauces. Does that harm them?') }
            ],
            explain: q('Acid phản ứng với CaCO₃ làm mặt đá mờ và rỗ. Đá marble chỉ nên lau bằng nước với xà phòng dịu.', 'Acid reacts with CaCO₃ and leaves the stone dull and pitted. Clean marble with water and mild soap.')
          },
          {
            id: 'c9aa-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Chị con lau sơn móng tay bằng dung môi ethyl acetate, một ester làm từ acetic acid. Nhãn lọ có hình ngọn lửa. Chị nên ngồi ở đâu?', 'Your sister removes nail polish with ethyl acetate, an ester made from acetic acid. The label shows a flame symbol. Where should she sit?'),
            options: [
              { text: q('Cạnh cửa sổ mở, xa bếp và nến', 'By an open window, away from stove and candles'), correct: true, feedback: q('Hơi ester bay đi, không gom lại và không gặp lửa.', 'The vapour drifts away, does not build up and meets no flame.') },
              { text: q('Trong phòng đóng kín để mùi không lan ra', 'In a closed room, so that the smell stays in'), feedback: q('Ester bay hơi nhanh. Phòng kín thì hơi ấy đi đâu, và ai hít vào?', 'The ester evaporates fast. In a closed room, where does the vapour go, and who breathes it?') },
              { text: q('Cạnh bếp gas đang nấu cho mùi mau bay', 'Next to a lit gas stove, to dry it faster'), feedback: q('Con nhìn lại hình trên nhãn. Hơi dung môi gặp ngọn lửa thì sao?', 'Look at the symbol on the label. What if the vapour meets a flame?') },
              { text: q('Trong phòng kín, thắp nến thơm khử mùi', 'In a closed room with a scented candle lit'), feedback: q('Cách này gom hơi dung môi lại, rồi còn thêm gì nữa? Con xem nhãn lọ.', 'This traps the vapour and then adds something else. Check the label.') }
            ],
            explain: q('Ethyl acetate dễ bay hơi và rất dễ cháy. Mùi dễ chịu không có nghĩa là vô hại, hít nhiều vẫn chóng mặt.', 'Ethyl acetate evaporates easily and is highly flammable. A pleasant smell does not mean harmless: breathing a lot of it can make you dizzy.')
          },
          {
            id: 'c9aa-a4', type: 'open', kind: 'explain',
            prompt: q('Nhà tắm có vết cặn trắng (CaCO₃). Cô của con định trộn giấm với nước Javel “cho mạnh gấp đôi”. Con nói gì với cô? Giải thích, có kèm một phương trình.', 'The bathroom has white scale (CaCO₃). Your aunt wants to mix vinegar with bleach “to make it twice as strong”. What do you say? Explain, with one equation.'),
            points: [
              q('Bảo cô dừng lại, vì giấm gặp nước Javel sinh khí chlorine độc', 'Tell her to stop, because vinegar and bleach give off poisonous chlorine gas'),
              q('Chỉ cần giấm: 2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂ + H₂O, muối tan nên rửa trôi', 'Vinegar alone is enough: 2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂ + H₂O, and the soluble salt rinses away'),
              q('Tráng sạch bằng nước, mở cửa cho thoáng, không dùng hai thứ cùng lúc', 'Rinse with water, keep the room aired, and never use the two together')
            ],
            model: q('“Cô ơi, đừng trộn!” Giấm là acid, gặp nước Javel sinh khí chlorine rất độc. Muốn hết cặn thì chỉ cần giấm: 2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂ + H₂O. Muối tạo thành tan trong nước nên tráng là sạch. Nếu đã lỡ trộn và thấy mùi hắc, cả nhà ra ngay chỗ thoáng.', '“Please do not mix them!” Vinegar is an acid, and with bleach it gives off very poisonous chlorine gas, worst of all in a closed bathroom. For scale, vinegar alone is enough: 2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂ + H₂O. The salt dissolves, so it rinses away. If they are already mixed and smell sharp, everyone goes out to fresh air at once.'),
            explain: q('Trộn hai chất tẩy không làm chúng mạnh gấp đôi. Chúng có thể phản ứng với nhau thành chất độc.', 'Mixing two cleaners does not double their power. They may react with each other and make something poisonous.')
          }
        ],
        mission: q('Rửa sạch một mẩu vỏ trứng, thả vào cốc nhỏ có giấm ăn, đừng đậy nắp. Con nhìn bọt khí ngay lúc đầu, rồi hôm sau sờ xem vỏ còn cứng không. Xong thì đổ giấm đi, không nếm, không trộn với chất tẩy nào, và rửa tay bằng xà phòng.', 'Wash a piece of eggshell and drop it into a small cup of vinegar, without a lid. Watch the bubbles at the start, then feel the next day whether it is still hard. Pour the vinegar away, do not taste it or mix it with any cleaner, and wash your hands with soap.')
      },
      review: {
        cards: [
          { id: 'c9aa-r1', front: q('Công thức phân tử và công thức cấu tạo của acetic acid?', 'Molecular and structural formulas of acetic acid?'), back: q('CTPT: C₂H₄O₂; CTCT thu gọn: CH₃–COOH (có nhóm –COOH đặc trưng).', 'Molecular: C₂H₄O₂; Structural: CH₃–COOH (featuring the –COOH group).') },
          { id: 'c9aa-r2', front: q('Tính chất vật lí của acetic acid và nồng độ của giấm ăn?', 'Physical properties of acetic acid and vinegar concentration?'), back: q('Lỏng không màu, vị chua, mùi đặc trưng, sôi 118 °C, D = 1,045 g/mL (25 °C), tan vô hạn nước. Giấm ăn: 2%–5%.', 'Colorless sour liquid, b.p. 118 °C, D = 1.045 g/mL (25 °C), miscible in water. Vinegar: 2%–5%.') },
          { id: 'c9aa-r3', front: q('Kể 5 phản ứng thể hiện tính acid của acetic acid.', 'List 5 reactions showing acetic acid\'s acidic nature.'), back: q('Làm đỏ quỳ tím; tác dụng kim loại (Mg → H₂), oxide kim loại (CuO), base (NaOH), muối carbonate (CaCO₃ → CO₂).', 'Reddens litmus; reacts with metals (Mg → H₂), metal oxides (CuO), bases (NaOH), carbonates (CaCO₃ → CO₂).') },
          { id: 'c9aa-r4', front: q('Viết phương trình phản ứng ester hoá giữa acetic acid và ethylic alcohol.', 'Write the esterification equation of acetic acid and ethanol.'), back: q('CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (H₂SO₄ đặc, t°), tạo ethyl acetate có mùi thơm nhẹ.', 'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (conc. H₂SO₄, heat), forming fragrant ethyl acetate.') },
          { id: 'c9aa-r5', front: q('Viết phương trình cháy và phương trình lên men giấm.', 'Write the combustion and vinegar fermentation equations.'), back: q('Cháy: CH₃COOH + 2O₂ → 2CO₂ + 2H₂O (t°). Lên men giấm: C₂H₅OH + O₂ → CH₃COOH + H₂O (men giấm).', 'Combustion: CH₃COOH + 2O₂ → 2CO₂ + 2H₂O (heat). Vinegar making: C₂H₅OH + O₂ → CH₃COOH + H₂O (vinegar bacteria).') },
          { id: 'c9aa-r6', front: q('Nêu các ứng dụng chính của acetic acid trong đời sống và công nghiệp.', 'Main applications of acetic acid in life and industry?'), back: q('Sản xuất giấm ăn, dược phẩm, phẩm nhuộm, tơ nhân tạo, chất kết dính, dung môi và hoá chất.', 'Making vinegar, pharmaceuticals, dyes, artificial (semi-synthetic) fibres, adhesives, solvents, and chemicals.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
