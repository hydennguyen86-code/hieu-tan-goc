/* Lesson: b9-sex-linkage — Nhiễm sắc thể giới tính và di truyền liên kết (KHTN 9, Bài 44–45). */
/* Sources, looked up 25/12/2026 (Caltech and MedlinePlus pages opened; the others read as search extracts, not in full):
 * - Shrimp (penaeid) are ZW/ZZ, so they are not an XO example: Genetics 2008, https://pmc.ncbi.nlm.nih.gov/articles/PMC2429885 ; PeerJ 2022, https://peerj.com/articles/12980
 * - Grasshoppers normally XX/X0: Genome Research 2024, https://genome.cshlp.org/content/34/7/997
 * - Black body / vestigial wings, no crossing over in the male, about 22 % in the female: Morgan, Science 1912 (36: 719), quoted in
 *   Morgan, Biological Bulletin 1914, https://authors.library.caltech.edu/59387 . The lesson gives no year: the school book writes 1910.
 * - Green turtles, half male and half female at 27.6 °C (Heron Island, southern Great Barrier Reef) and 29.3 °C (northern): https://pmc.ncbi.nlm.nih.gov/articles/PMC7288305
 *   The school book gives 28.5 °C and 30.3 °C for all green turtles; the value changes with the population.
 * - Goldfish, methyltestosterone, male XY: Yamamoto & Kajishima 1969, abstract at https://bvbvf1.bib-bvb.de/vufind/PrimoRecord/cdi_proquest_miscellaneous_84968310
 * - Silkworm ZW female, ZZ male, males give more silk: https://pmc.ncbi.nlm.nih.gov/articles/PMC2691758 ; https://www.scientificamerican.com/article/silkworm-sex-factor-is-no-ordinary-gene/
 * - Honey bee, drone 16 and queen 32 chromosomes: Penn State Extension, https://extension.psu.edu/honey-bee-genetics-basics
 * - Colour vision genes on the X: MedlinePlus Genetics, https://medlineplus.gov/genetics/condition/color-vision-deficiency/
 * - About 105 boys per 100 girls at birth without selection: https://ourworldindata.org/sex-ratio-at-birth
 * - Choosing the sex of a baby is forbidden: Luật Dân số 113/2025/QH15, Điều 6, https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/01/luat113-2025.pdf */
(function (root) {
  'use strict';
  var S = root.KL.svg, card = S.card, INK = '#0f172a';
  function q(vi, en) { return { vi: vi, en: en }; }
  function lab(x, y, vi, en, fill) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK }); }
  function same(x, y, s) { return lab(x, y, s, s); }

  /* ---------- drawing kit ---------- */
  var COL = { X: ['#fed7aa', '#c2410c'], Y: ['#99f6e4', '#0f766e'], Z: ['#ddd6fe', '#6d28d9'], W: ['#bbf7d0', '#15803d'], B: ['#bfdbfe', '#1d4ed8'], b: ['#e9d5ff', '#7e22ce'], n: ['#fde68a', '#92400e'] };
  /** one chromosome, centre (x, y); Y and W are the short ones */
  function rod(x, y, letters) {
    var c = COL[letters[0]], h = letters.length > 1 ? 80 : /[YW]/.test(letters) ? 32 : 46;
    return '<rect class="chr" data-g="' + letters + '" x="' + (x - 15) + '" y="' + (y - h / 2) + '" width="30" height="' + h + '" rx="13" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.5"/>' +
      letters.split('').map(function (s, i) { return same(x, y + 8 + (letters.length > 1 ? (i ? 20 : -20) : 0), s); }).join('');
  }
  function rods(x, y, list) { return list.map(function (r, i) { return rod(x + (i - (list.length - 1) / 2) * 34, y, r); }).join(''); }
  function round(x, y, r, list) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' + rods(x, y, list || []); }
  function sperm(x, y, list, ry) {
    ry = ry || 36;
    return '<path d="M' + x + ',' + (y + ry) + ' q 12,8 0,16 q -12,8 0,16" fill="none" stroke="#64748b" stroke-width="3"/><ellipse class="sperm" cx="' + x + '" cy="' + y + '" rx="26" ry="' + ry + '" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' + rods(x, y, list);
  }
  function person(x, y, k, fill) {
    return '<circle cx="' + x + '" cy="' + (y - 26 * k) + '" r="' + 14 * k + '" fill="#fcd9b6" stroke="#475569" stroke-width="2.5"/><path d="M' + (x - 22 * k) + ',' + (y + 34 * k) + ' v' + -20 * k + ' q0,' + -22 * k + ' ' + 22 * k + ',' + -22 * k + ' q' + 22 * k + ',0 ' + 22 * k + ',' + 22 * k + ' v' + 20 * k + ' z" fill="' + fill + '" stroke="#475569" stroke-width="2.5"/>';
  }
  function wing(x, y, side, k) { return '<path class="wing" d="M' + x + ',' + y + ' q' + 30 * side * k + ',' + 6 * k + ' ' + 22 * side * k + ',' + 52 * k + ' q' + -18 * side * k + ',' + -10 * k + ' ' + -22 * side * k + ',' + -52 * k + ' z" fill="#e0f2fe" fill-opacity="0.85" stroke="#475569" stroke-width="2"/>'; }
  /** a fruit fly from above, 80 high: body grey or black, wings long or short */
  function fly(x, y, grey, long) {
    return '<g class="fly" data-kind="' + (grey ? 'B' : 'b') + (long ? 'V' : 'v') + '"><ellipse cx="' + x + '" cy="' + y + '" rx="13" ry="28" fill="' + (grey ? '#c4b5a0' : '#1c1917') + '" stroke="#1c1917" stroke-width="2.5"/><circle cx="' + (x - 8) + '" cy="' + (y - 30) + '" r="6" fill="#dc2626"/><circle cx="' + (x + 8) + '" cy="' + (y - 30) + '" r="6" fill="#dc2626"/>' +
      wing(x + 7, y - 14, 1, long ? 1 : 0.36) + wing(x - 7, y - 14, -1, long ? 1 : 0.36) + '</g>';
  }
  function bee(x, y) {
    return '<ellipse cx="' + (x - 12) + '" cy="' + (y - 24) + '" rx="11" ry="19" fill="#e0f2fe" stroke="#64748b" stroke-width="2"/><ellipse cx="' + (x + 10) + '" cy="' + (y - 24) + '" rx="11" ry="19" fill="#e0f2fe" stroke="#64748b" stroke-width="2"/><ellipse cx="' + x + '" cy="' + y + '" rx="36" ry="19" fill="#fbbf24" stroke="#1c1917" stroke-width="3"/>' +
      '<path d="M' + (x - 8) + ',' + (y - 17) + ' v34 M' + (x + 6) + ',' + (y - 18) + ' v36 M' + (x + 20) + ',' + (y - 14) + ' v28" stroke="#1c1917" stroke-width="5"/><circle cx="' + (x - 24) + '" cy="' + (y - 4) + '" r="3.5" fill="#1c1917"/>';
  }
  function hopper(x, y) {
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="52" ry="13" fill="#86efac" stroke="#166534" stroke-width="3"/><circle cx="' + (x - 54) + '" cy="' + (y - 4) + '" r="14" fill="#86efac" stroke="#166534" stroke-width="3"/><circle cx="' + (x - 58) + '" cy="' + (y - 7) + '" r="3.5" fill="#14532d"/>' +
      '<path d="M' + (x + 4) + ',' + (y + 4) + ' L' + (x + 36) + ',' + (y - 30) + ' L' + (x + 50) + ',' + (y + 32) + ' M' + (x - 26) + ',' + (y + 11) + ' l-8,20 M' + (x - 8) + ',' + (y + 13) + ' l-2,18 M' + (x - 60) + ',' + (y - 17) + ' q 2,-18 22,-22" fill="none" stroke="#166534" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function hen(x, y, cock) {
    var c = cock ? '#fdba74' : '#fde68a';
    return (cock ? '<path d="M' + (x + 30) + ',' + (y + 4) + ' q 34,-6 30,-56 q -22,6 -40,40 z" fill="#166534" stroke="#14532d" stroke-width="2.5"/>' : '<path d="M' + (x + 28) + ',' + (y + 2) + ' q 20,-6 24,-26 q -18,0 -34,14 z" fill="#d97706" stroke="#92400e" stroke-width="2.5"/>') +
      '<path d="M' + (x - 6) + ',' + (y + 22) + ' v20 M' + (x + 10) + ',' + (y + 22) + ' v20" stroke="#b45309" stroke-width="4"/><ellipse cx="' + x + '" cy="' + y + '" rx="38" ry="26" fill="' + c + '" stroke="#92400e" stroke-width="3"/><circle cx="' + (x - 34) + '" cy="' + (y - 30) + '" r="16" fill="' + c + '" stroke="#92400e" stroke-width="3"/>' +
      '<polygon points="' + (x - 49) + ',' + (y - 34) + ' ' + (x - 62) + ',' + (y - 28) + ' ' + (x - 49) + ',' + (y - 24) + '" fill="#f59e0b"/><circle cx="' + (x - 38) + '" cy="' + (y - 33) + '" r="3" fill="#1c1917"/>' +
      (cock ? '<path d="M' + (x - 46) + ',' + (y - 44) + ' l4,-16 l7,10 l5,-12 l5,12 l8,-6 l-3,16 z" fill="#dc2626"/>' : '<path d="M' + (x - 40) + ',' + (y - 45) + ' l5,-8 l5,8 z" fill="#dc2626"/>');
  }
  function fish(x, y) {
    return '<path d="M' + (x + 34) + ',' + y + ' L' + (x + 62) + ',' + (y - 22) + ' L' + (x + 56) + ',' + y + ' L' + (x + 62) + ',' + (y + 22) + ' z" fill="#fb923c" stroke="#c2410c" stroke-width="2.5"/><ellipse cx="' + x + '" cy="' + y + '" rx="42" ry="24" fill="#fdba74" stroke="#c2410c" stroke-width="3"/><path d="M' + (x - 8) + ',' + (y - 22) + ' q 12,-20 28,-14 l-4,18" fill="#fb923c" stroke="#c2410c" stroke-width="2.5"/><circle cx="' + (x - 25) + '" cy="' + (y - 5) + '" r="4" fill="#1c1917"/>';
  }
  function turtle(x, y) {
    return '<path d="M' + (x - 16) + ',' + (y - 8) + ' l-16,-12 M' + (x + 14) + ',' + (y - 9) + ' l12,-12 M' + (x - 16) + ',' + (y + 8) + ' l-16,12 M' + (x + 14) + ',' + (y + 9) + ' l12,12" stroke="#4d7c0f" stroke-width="8" stroke-linecap="round"/><circle cx="' + (x - 30) + '" cy="' + y + '" r="9" fill="#a3e635" stroke="#3f6212" stroke-width="2.5"/><ellipse cx="' + x + '" cy="' + y + '" rx="24" ry="17" fill="#65a30d" stroke="#3f6212" stroke-width="3"/>';
  }
  /** nest: eggs under the sand and a thermometer; level = height of the red column */
  function nest(x, level) {
    return '<path d="M' + (x - 86) + ',150 q 86,-62 172,0 z" fill="#fde68a" stroke="#ca8a04" stroke-width="2.5"/>' + [-26, 0, 26].map(function (d) { return '<circle cx="' + (x - 14 + d) + '" cy="136" r="11" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>'; }).join('') +
      '<rect x="' + (x + 42) + '" y="66" width="12" height="70" rx="6" fill="#ffffff" stroke="#475569" stroke-width="2.5"/><rect class="level" x="' + (x + 45) + '" y="' + (133 - level) + '" width="6" height="' + level + '" fill="#dc2626"/>';
  }

  /* ---------- pictures ---------- */
  var picHook = card(lab(104, 30, 'Mẹ', 'Mom') + lab(300, 30, 'Bố', 'Dad') + person(58, 104, 1, '#cbd5e1') + rods(122, 100, ['X', 'X']) + person(258, 104, 1, '#cbd5e1') + rods(322, 100, ['X', 'Y']) +
    S.arrow(200, 146, 200, 180, '#64748b', 4) + [120, 200, 280].map(function (x) { return person(x, 220, 0.62, '#fde68a'); }).join(''), 256);

  /** 22 pairs of autosomes in rows of 8, 8 and 6, longest first */
  function autos(x0, y0) {
    var s = '';
    for (var i = 0; i < 22; i++) { var x = x0 + 21 * (i % 8), y = y0 + 27 * Math.floor(i / 8), h = 20 - 0.5 * i; [0, 7].forEach(function (d) { s += '<line class="auto" x1="' + (x + d) + '" y1="' + y + '" x2="' + (x + d) + '" y2="' + (y + h) + '" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>'; }); }
    return s;
  }
  var picSet = card(lab(101, 28, 'Nữ', 'Female') + autos(24, 66) + rods(101, 172, ['X', 'X']) + same(101, 224, '44A + XX') + lab(299, 28, 'Nam', 'Male') + autos(222, 66) + rods(299, 172, ['X', 'Y']) + same(299, 224, '44A + XY') +
    '<line x1="200" y1="16" x2="200" y2="226" stroke="#cbd5e1" stroke-width="2"/>', 240);

  var picSplit = card(lab(28, 56, 'Bố', 'Dad') + round(106, 62, 44, ['X', 'Y']) + S.arrow(106, 114, 106, 142, '#64748b', 4) + sperm(66, 188, ['X']) + sperm(146, 188, ['Y']) +
    lab(222, 56, 'Mẹ', 'Mom') + round(304, 62, 44, ['X', 'X']) + S.arrow(304, 114, 304, 142, '#64748b', 4) + round(262, 190, 36, ['X']) + round(346, 190, 36, ['X']), 268);

  function meet(y, letter, vi, en) { return sperm(44, y, [letter]) + same(92, y + 8, '+') + round(142, y, 36, ['X']) + S.arrow(188, y, 214, y, '#64748b', 4) + round(268, y, 44, ['X', letter]) + lab(354, y + 2, vi, en); }
  var picMeet = card(meet(58, 'X', 'Gái', 'Girl') + meet(180, 'Y', 'Trai', 'Boy'), 262);

  var picBird = card(hen(100, 84, true) + hen(304, 84, false) + rods(100, 162, ['Z', 'Z']) + rods(304, 162, ['Z', 'W']) + lab(100, 212, 'Gà trống', 'Rooster') + lab(304, 212, 'Gà mái', 'Hen'), 246);
  var picBee = card(round(96, 52, 38, ['n']) + round(304, 52, 38, ['n', 'n']) + S.arrow(96, 98, 96, 124, '#64748b', 4) + S.arrow(304, 98, 304, 124, '#64748b', 4) + bee(96, 178) + bee(304, 178) + lab(96, 226, 'Ong đực: n', 'Male: n') + lab(304, 226, 'Ong cái: 2n', 'Female: 2n'), 260);
  var picHopper = card(hopper(108, 58) + hopper(312, 58) + rods(100, 130, ['X', 'X']) + rods(304, 130, ['X']) + lab(100, 182, 'Con cái', 'Female') + lab(304, 182, 'Con đực', 'Male'), 216);
  var picNest = card(lab(102, 28, 'Ổ mát', 'Cool nest') + lab(298, 28, 'Ổ nóng', 'Warm nest') + nest(102, 22) + nest(298, 56) + turtle(102, 186) + turtle(298, 186) + lab(102, 232, 'Nhiều đực', 'Mostly male') + lab(298, 232, 'Nhiều cái', 'Mostly female'), 268);
  var picHormone = card(lab(200, 28, 'Thêm hormone', 'Add hormone') + S.arrow(174, 96, 226, 96, '#64748b', 4) + fish(84, 96) + fish(300, 96) + rods(84, 158, ['X', 'X']) + rods(300, 158, ['X', 'X']) + lab(84, 208, 'Cá cái', 'Female') + lab(300, 208, 'Cá đực', 'Male'), 242);

  var picF1 = card(fly(92, 48, true, true) + same(200, 58, '×') + fly(308, 48, false, false) + lab(92, 112, 'Xám, dài', 'Grey, long') + lab(308, 112, 'Đen, cụt', 'Black, short') + S.arrow(200, 126, 200, 156, '#64748b', 4) + fly(200, 204, true, true) + lab(200, 268, 'F₁: xám, dài', 'F₁: grey, long'), 302);
  var picTest = card(fly(92, 48, true, true) + same(200, 58, '×') + fly(308, 48, false, false) + lab(92, 112, 'Con đực F₁', 'F₁ male') + lab(308, 112, 'Con cái', 'Female') + S.arrow(200, 126, 200, 156, '#64748b', 4) + fly(92, 190, true, true) + fly(308, 190, false, false) + lab(92, 254, 'Một nửa', 'One half') + lab(308, 254, 'Một nửa', 'One half'), 288);
  var picLinked = card(round(92, 86, 62, ['BV', 'bv']) + S.arrow(164, 86, 206, 86, '#64748b', 4) + sperm(256, 78, ['BV'], 54) + sperm(336, 78, ['bv'], 54), 176);
  /* a rice plant: stem, two leaves, an ear with grains */
  function rice(x) { return '<path d="M' + x + ',206 q 2,-50 14,-74 M' + (x + 1) + ',196 q -20,-12 -26,-36 M' + (x + 2) + ',186 q 20,-6 28,-26" fill="none" stroke="#15803d" stroke-width="4" stroke-linecap="round"/>' + [0, 1, 2, 3].map(function (i) { return '<circle cx="' + (x + 13 + 5 * i) + '" cy="' + (128 + 7 * i - 4) + '" r="5" fill="#fbbf24" stroke="#b45309" stroke-width="1.5"/>'; }).join('') + '<path d="M' + (x - 34) + ',206 H' + (x + 34) + '" stroke="#92400e" stroke-width="5" stroke-linecap="round"/>'; }
  var picBreed = card('<rect class="chr" x="40" y="58" width="320" height="26" rx="13" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="3"/><circle cx="126" cy="71" r="9" fill="#fbbf24" stroke="#92400e" stroke-width="2.5"/><rect x="265" y="62" width="18" height="18" fill="#f87171" stroke="#7f1d1d" stroke-width="2.5"/>' +
    lab(116, 26, 'Gạo thơm', 'Fragrant') + lab(278, 26, 'Kháng bệnh', 'Resistant') + S.arrow(200, 90, 200, 114, '#64748b', 4) + [80, 192, 304].map(rice).join(''), 222);

  var picSum = card(round(84, 66, 44, ['X', 'Y']) + S.arrow(136, 66, 164, 66, '#64748b', 4) + sperm(200, 56, ['X']) + sperm(262, 56, ['Y']) + same(340, 64, '1 : 1') + '<line x1="20" y1="140" x2="380" y2="140" stroke="#cbd5e1" stroke-width="2"/>' +
    round(84, 210, 56, ['BV', 'bv']) + lab(272, 204, 'Đi cùng nhau', 'Travel together'), 280);

  var picP1 = card(round(70, 104, 46, ['X', 'Y']) + S.arrow(126, 104, 164, 104, '#64748b', 4) + [0, 1, 2, 3].map(function (i) { var x = i % 2 ? 320 : 230, y = i < 2 ? 46 : 154; return sperm(x, y, []) + same(x, y + 8, '?'); }).join(''), 232);
  var picP4 = card(fly(92, 48, true, false) + same(200, 58, '×') + fly(308, 48, false, true) + lab(92, 112, 'Xám, cụt', 'Grey, short') + lab(308, 112, 'Đen, dài', 'Black, long'), 146);

  root.KL.registerLesson({
    id: 'b9-sex-linkage',
    version: 2,
    minutes: 30,
    summary: q(
      'Vì sao cặp nhiễm sắc thể của bố và mẹ cho ra con trai hay con gái? Vì sao có những tính trạng hay đi cùng nhau?',
      'How do the chromosomes of a mother and a father lead to a boy or a girl? Why do some traits tend to travel together?'
    ),
    terms: [
      q('NST thường', 'Autosome'),
      q('NST giới tính', 'Sex chromosome'),
      q('Cơ chế xác định giới tính', 'Sex determination'),
      q('Di truyền liên kết', 'Genetic linkage'),
      q('Lai phân tích', 'Testcross')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'NST giới tính, xác định giới tính', en: 'Sex chromosomes' }, url: 'https://www.youtube.com/watch?v=e3KfSys7AdI' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Di truyền liên kết', en: 'Genetic linkage' }, url: 'https://www.youtube.com/watch?v=M1ImY5oylGQ' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Cơ chế xác định giới tính', en: 'Sex determination' }, url: 'https://www.youtube.com/watch?v=tVzqGJj2NQs' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Cơ chế xác định giới tính XX và XY', 'XX and XY sex determination explained'),
        url: 'https://www.youtube.com/results?search_query=XX+XY+sex+determination+biology+middle+school'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Thí nghiệm ruồi giấm của Morgan về liên kết gene', 'Thomas Hunt Morgan fruit fly genetic linkage'),
        url: 'https://www.youtube.com/results?search_query=Thomas+Hunt+Morgan+genetic+linkage+fruit+flies'
      }
    ],
    steps: {
      hook: {
        scenario: q('Cô Hoa sinh ba con gái. Có người trách cô "không biết đẻ con trai". Con nhìn cặp nhiễm sắc thể (NST) giới tính của mẹ và của bố trong hình.',
          'Ms. Hoa has three daughters. Someone blames her for "not knowing how to have a son". Look at the sex chromosomes of the mother and the father in the picture.'),
        prompt: q('Giao tử của ai làm cho hợp tử là XX hay XY?', 'Whose gamete makes the zygote XX or XY?'),
        figure: { svg: picHook, alt: q('Mẹ có hai NST X, bố có một X và một Y; bên dưới là ba người con', 'The mother has two X chromosomes, the father has an X and a Y; three children below') },
        options: [
          { text: q('Của mẹ, vì mẹ là người mang thai', 'The mother’s, because she carries the baby') },
          { text: q('Của bố, vì giao tử của bố có hai loại', 'The father’s, because he makes two kinds') },
          { text: q('Của cả hai như nhau, vì mỗi người góp một nửa', 'Both equally, because each gives one half') }
        ],
        answer: 1,
        reveal: q('Trứng nào cũng mang X. Tinh trùng thì có loại mang X, có loại mang Y, nên tinh trùng nào gặp trứng sẽ tạo ra khác biệt. Nhưng bố không chọn được tinh trùng. Sinh con gái không phải lỗi của ai cả.',
          'Every egg carries an X. Sperm come in two kinds, X and Y, so the sperm that meets the egg makes the difference. But the father cannot choose the sperm. Having daughters is nobody’s fault.')
      },
      explore: {
        intro: q('Con chọn nhóm, chọn câu, nhìn hình rồi đoán. Đoán xong hình mới hiện kết quả. Mỗi câu chỉ tính lần đoán đầu tiên.',
          'Choose a group and a case, look at the picture, then guess. The result shows only after your guess. Only the first guess of each case counts.'),
        widget: 'b9-sex-linkage/sex-determiner',
        tasks: [
          { id: 'b9sl-t1', auto: true, text: q('Ở nhóm Người, đoán đúng ngay lần đầu 3 câu.', 'In Humans, guess 3 cases right the first time.') },
          { id: 'b9sl-t2', auto: true, text: q('Ở nhóm Loài khác, đoán đúng ngay lần đầu 3 câu.', 'In Other animals, guess 3 cases right the first time.') },
          { id: 'b9sl-t3', auto: true, text: q('Ở nhóm Hai cặp gene, đoán đúng ngay lần đầu 3 câu.', 'In Two gene pairs, guess 3 cases right the first time.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('1. Con trai hay con gái?', '1. A boy or a girl?'), items: [
            { svg: picSet, alt: q('Bộ NST của nữ và nam: 22 cặp giống nhau, cặp cuối là XX hoặc XY', 'Chromosome sets of a female and a male: 22 matching pairs, the last pair is XX or XY'),
              text: q('Người có 46 NST. 44 chiếc là NST thường (44A), nam và nữ như nhau. Hai chiếc còn lại là NST giới tính.', 'Humans have 46 chromosomes. 44 are autosomes (44A), alike in both sexes. The other two are sex chromosomes.') },
            { svg: picSplit, alt: q('Cặp XY tách thành tinh trùng X và tinh trùng Y; cặp XX chỉ cho trứng X', 'The XY pair splits into X sperm and Y sperm; the XX pair gives only X eggs'),
              text: q('Giảm phân tách đôi từng cặp NST. Vì thế tinh trùng có hai loại, nhiều ngang nhau. Trứng chỉ có một loại.', 'Meiosis splits every pair. So sperm come in two kinds, equally many. Eggs come in one kind.') },
            { svg: picMeet, alt: q('Tinh trùng X gặp trứng X thành XX; tinh trùng Y gặp trứng X thành XY', 'X sperm and X egg make XX; Y sperm and X egg make XY'),
              text: q('Loại nào gặp trứng là do ngẫu nhiên. Tính trên rất nhiều trẻ, số bé trai và bé gái xấp xỉ 1 : 1.', 'Which kind meets the egg is chance. Over very many babies, boys and girls are close to 1 : 1.') }
          ] },
          { type: 'callout', kind: 'warning', text: q('Pháp luật Việt Nam cấm lựa chọn giới tính thai nhi. Con trai hay con gái đều quý như nhau.', 'Vietnamese law forbids choosing the sex of a baby. Boys and girls are equally precious.') },
          { type: 'check', question: {
            id: 'b9sl-c1', type: 'mcq', kind: 'explain',
            prompt: q('Bạn Minh là con trai. NST X trong tế bào của Minh là do ai truyền cho?', 'Minh is a boy. Who passed on the X chromosome in Minh’s cells?'),
            options: [
              { text: q('Bố của Minh', 'His father'), feedback: q('Nếu bố đã cho X thì NST Y của Minh lấy ở đâu ra?', 'If his father gave the X, where did Minh’s Y come from?') },
              { text: q('Mẹ của Minh', 'His mother'), correct: true, feedback: q('Đúng. Minh là XY, mà chỉ bố mới có Y để cho.', 'Right. Minh is XY, and only his father has a Y to give.') },
              { text: q('Bố hoặc mẹ, tuỳ may rủi', 'Either one, by chance'), feedback: q('Con viết cặp NST giới tính của Minh ra, rồi xem từng chiếc có thể đến từ ai.', 'Write down Minh’s sex chromosomes, then see who could have given each one.') },
              { text: q('Con trai không có NST X', 'Boys have no X'), feedback: q('Con nhìn lại cặp NST giới tính của nam: có mấy chiếc, là những chiếc nào?', 'Look again at the male pair: how many are there, and which ones?') }
            ],
            explain: q('Minh có cặp XY. Y chỉ có thể đến từ bố, nên X phải đến từ mẹ. Con gái thì nhận mỗi người một X.', 'Minh has the pair XY. The Y can only come from his father, so the X must come from his mother. A girl gets one X from each parent.')
          } },
          { type: 'chain', title: q('2. Loài khác, cách khác', '2. Other species, other ways'), items: [
            { svg: picBird, alt: q('Gà trống có cặp ZZ, gà mái có cặp ZW', 'A rooster has the pair ZZ, a hen has ZW'),
              text: q('Ở chim thì ngược với người: con trống có hai chiếc giống nhau (ZZ), con mái có hai chiếc khác nhau (ZW).', 'Birds are the reverse of humans: males have two alike (ZZ), females have two different ones (ZW).') },
            { svg: picBee, alt: q('Trứng một bộ NST nở thành ong đực, trứng hai bộ NST nở thành ong cái', 'An egg with one set becomes a male bee, an egg with two sets becomes a female bee'),
              text: q('Ở ong và kiến, số bộ NST quyết định: một bộ (n) thành con đực, hai bộ (2n) thành con cái.', 'In bees and ants the number of sets decides: one set (n) gives a male, two sets (2n) give a female.') },
            { svg: picHopper, alt: q('Châu chấu cái có hai X, châu chấu đực có một X', 'A female grasshopper has two X, a male has one X'),
              text: q('Châu chấu không có Y. Con cái là XX, con đực chỉ có một X, viết là XO.', 'Grasshoppers have no Y. Females are XX, males have a single X, written XO.') },
            { svg: picNest, alt: q('Ổ trứng rùa mát nở nhiều con đực, ổ nóng nở nhiều con cái', 'A cool turtle nest gives mostly males, a warm nest mostly females'),
              text: q('Ở rùa biển, nhiệt độ ấp trứng quyết định. Mốc nửa đực nửa cái khác nhau tuỳ từng vùng.', 'In sea turtles, the nest temperature decides. The half-and-half point differs from place to place.') },
            { svg: picHormone, alt: q('Cá vàng cái nhận hormone đực thì lớn lên thành cá đực, cặp NST vẫn là XX', 'A female goldfish given a male hormone grows into a male, its pair is still XX'),
              text: q('Hormone tác động lúc cá còn rất nhỏ có thể đổi giới tính của cá vàng. Cặp NST thì vẫn như cũ.', 'A hormone given very early can change the sex of a goldfish. Its chromosomes stay as they were.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Tưởng NST giới tính chỉ lo chuyện giới tính? NST X còn mang nhiều gene khác, như gene giúp mắt phân biệt màu.', 'Think sex chromosomes only deal with sex? The X carries many other genes too, such as genes for seeing colours.') },
          { type: 'chain', title: q('3. Hai gene trên một NST', '3. Two genes on one chromosome'), items: [
            { svg: picF1, alt: q('Ruồi xám cánh dài lai với ruồi đen cánh cụt, F₁ đều xám, cánh dài', 'A grey long-winged fly crossed with a black short-winged fly; all F₁ are grey with long wings'),
              text: q('Morgan lai ruồi giấm thuần chủng. F₁ đều thân xám, cánh dài, nên xám (B) và dài (V) là trội.', 'Morgan crossed pure-bred fruit flies. All F₁ were grey with long wings, so grey (B) and long (V) are dominant.') },
            { svg: picTest, alt: q('Ruồi đực F₁ lai với ruồi cái đen cánh cụt, đời con chỉ có hai kiểu', 'An F₁ male crossed with a black short-winged female gives only two types'),
              text: q('Cho con đực F₁ lai phân tích. Hai cặp gene phân li độc lập sẽ cho 4 kiểu con. Ở đây chỉ có 2.', 'He testcrossed the F₁ male. Independent gene pairs would give 4 types of young. Here there are only 2.') },
            { svg: picLinked, alt: q('B và V trên một NST, b và v trên chiếc kia; mỗi tinh trùng nhận trọn một chiếc', 'B and V on one chromosome, b and v on the other; each sperm gets one whole chromosome'),
              text: q('B và V nằm chung một chiếc NST, b và v chung chiếc kia. Tinh trùng nhận cả chiếc, nên hai gene đi cùng.', 'B and V share one chromosome, b and v share the other. A sperm gets a whole chromosome, so the genes go together.') },
            { svg: picBreed, alt: q('Một NST mang gene gạo thơm và gene kháng bệnh, cả ba cây con đều nhận cả hai', 'One chromosome with a fragrance gene and a resistance gene; three young plants get both'),
              text: q('Gene tốt nằm gần nhau thường được truyền cả nhóm. Người chọn giống nhờ thế giữ được nhiều tính trạng tốt.', 'Good genes lying close together are usually passed on as a group. This helps breeders keep several good traits.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Chung một NST thì mãi không tách? Ở ruồi cái, hai NST có thể đổi đoạn cho nhau, nên vẫn có ít con kiểu mới. Ruồi đực thì không.', 'Stuck together forever? In female flies the two chromosomes can swap pieces, so a few new types appear. In male flies they do not.') },
          { type: 'check', question: {
            id: 'b9sl-c2', type: 'mcq', kind: 'explain',
            prompt: q('Ruồi giấm đực dị hợp ba cặp gene đem lai phân tích. Xét D, E: đời con có 4 kiểu bằng nhau. Xét D, G: chỉ 2 kiểu. Gene E và G nằm ở đâu?',
              'A male fruit fly with three heterozygous gene pairs is testcrossed. For D, E: 4 equal types of young. For D, G: only 2 types. Where are genes E and G?'),
            options: [
              { text: q('Trên cùng một cặp NST', 'On the same chromosome pair'), feedback: q('Nếu vậy thì D đi với G, G lại đi với E. Lúc đó D và E cho mấy kiểu con?', 'Then D goes with G, and G goes with E. How many types would D and E give?') },
              { text: q('Trên hai cặp NST khác nhau', 'On two different pairs'), correct: true, feedback: q('Đúng. D cùng cặp với G nhưng không cùng cặp với E.', 'Right. D shares a pair with G but not with E.') },
              { text: q('Cùng nằm trên NST Y', 'Both on the Y'), feedback: q('Gene chỉ có trên Y thì con đực có mấy allele? Đề nói cặp nào cũng dị hợp.', 'How many alleles would a male have for a gene found only on the Y? Here every pair is heterozygous.') },
              { text: q('Chưa đủ dữ kiện để kết luận', 'There is not enough information'), feedback: q('Con xét riêng từng dữ kiện: gene D chung cặp NST với gene nào, không chung với gene nào?', 'Take the facts one by one: which gene shares a pair with D, and which does not?') }
            ],
            explain: q('4 kiểu bằng nhau nghĩa là D và E phân li độc lập. 2 kiểu nghĩa là D và G liên kết. Vậy G ở cặp NST của D, còn E ở cặp khác.', '4 equal types mean D and E assort independently. 2 types mean D and G are linked. So G is on D’s pair and E is on another pair.')
          } }
        ]
      },
      summary: {
        figure: { svg: picSum, alt: q('Trên: cặp XY cho tinh trùng X và Y, 1 : 1. Dưới: B, V chung một NST, b, v chung chiếc kia', 'Top: the XY pair gives X and Y sperm, 1 : 1. Bottom: B, V share one chromosome, b, v share the other') },
        keyPoints: [
          { svg: picSet, alt: q('Bộ NST của nữ và nam', 'Chromosome sets of a female and a male'), text: q('Người có 46 NST. Cặp giới tính: nữ XX, nam XY.', 'Humans have 46 chromosomes. The sex pair is XX in females, XY in males.') },
          { svg: picMeet, alt: q('Tinh trùng X hoặc Y gặp trứng X', 'An X or a Y sperm meets an X egg'), text: q('Tinh trùng X, Y gặp trứng ngẫu nhiên: trai, gái xấp xỉ ngang nhau.', 'X or Y sperm meet the egg by chance, so boys and girls are about equal.') },
          { svg: picNest, alt: q('Ổ trứng rùa mát và ổ nóng', 'A cool and a warm turtle nest'), text: q('Hormone và nhiệt độ cũng ảnh hưởng đến giới tính ở một số loài.', 'Hormones and temperature also affect sex in some species.') },
          { svg: picLinked, alt: q('Mỗi tinh trùng nhận trọn một chiếc NST', 'Each sperm gets one whole chromosome'), text: q('Các gene trên cùng một NST có xu hướng di truyền cùng nhau.', 'Genes on the same chromosome tend to be inherited together.') }
        ],
        links: [{ lesson: 'b9-chromosomes-division', note: q('Cặp NST giới tính cũng tách đôi trong giảm phân và ghép lại khi thụ tinh, giống các cặp NST khác.', 'The sex chromosomes also separate in meiosis and pair up again at fertilisation, like all other pairs.') }]
      },
      practice: {
        questions: [
          {
            id: 'b9sl-p1', type: 'mcq', kind: 'connect',
            figure: { svg: picP1, alt: q('Một tế bào có cặp XY, mũi tên chỉ sang bốn tinh trùng chưa biết mang gì', 'A cell with the pair XY, an arrow to four sperm with unknown content') },
            prompt: q('Con nhớ lại bài giảm phân. Một tế bào sinh tinh của người giảm phân bình thường tạo 4 tinh trùng. Chúng mang gì?', 'Think back to meiosis. One human sperm-making cell goes through normal meiosis and makes 4 sperm. What do they carry?'),
            options: [
              { text: q('1 mang Y, 3 mang X', '1 carries Y, 3 carry X'), feedback: q('Tế bào chỉ có một Y, nhưng trước giảm phân mỗi NST đã làm gì?', 'The cell has only one Y, but what did every chromosome do before meiosis?') },
              { text: q('2 mang Y, 2 mang X', '2 carry Y, 2 carry X'), correct: true, feedback: q('Đúng. X và Y đều đã nhân đôi trước khi chia.', 'Right. Both X and Y were copied before dividing.') },
              { text: q('Cả 4 đều mang XY', 'All 4 carry XY'), feedback: q('Nếu vậy, thụ tinh xong hợp tử có mấy NST giới tính?', 'If so, how many sex chromosomes would the zygote have?') },
              { text: q('Mỗi lần mỗi khác, tuỳ may rủi', 'It changes each time, by chance'), feedback: q('May rủi nằm ở lúc tinh trùng gặp trứng. Còn lúc chia tế bào thì NST tách ra thế nào?', 'Chance comes in when a sperm meets the egg. How do chromosomes separate when the cell divides?') }
            ],
            explain: q('NST nhân đôi một lần rồi chia hai lần. Lần đầu X và Y tách về hai tế bào, lần sau mỗi tế bào chia thành hai tinh trùng giống nhau.', 'Chromosomes are copied once and divided twice. First X and Y go to two cells, then each cell makes two sperm of the same kind.')
          },
          {
            id: 'b9sl-p2', type: 'mcq', kind: 'find-error',
            prompt: q('Ong mật cái có 2n = 32. Nam viết: "Ong đực nở từ trứng không thụ tinh, nên tế bào của nó có 16 cặp NST." Nam sai ở đâu?', 'Female honey bees have 2n = 32. Nam writes: "A male bee hatches from an unfertilised egg, so its cells have 16 pairs of chromosomes." Where is the mistake?'),
            options: [
              { text: q('Ong đực có 16 chiếc, không thành cặp', 'It has 16 single chromosomes, not pairs'), correct: true, feedback: q('Đúng. Nó không nhận bộ NST thứ hai để ghép cặp.', 'Right. It gets no second set to pair up with.') },
              { text: q('Ong đực cũng phải có 32 chiếc như ong cái', 'It must have 32 chromosomes like a female'), feedback: q('Ong cái có hai bộ, một từ trứng và một từ tinh trùng. Ong đực thì sao?', 'A female has two sets, one from the egg and one from a sperm. What about a male?') },
              { text: q('Trứng không thụ tinh thì không nở được', 'An unfertilised egg cannot hatch'), feedback: q('Ở nhiều loài thì đúng, nhưng con nhớ lại ong chúa trong trò đoán xem.', 'True for many species, but think of the queen bee in the guessing game.') },
              { text: q('Ong cái mới là con nở từ trứng không thụ tinh', 'Females are the ones from unfertilised eggs'), feedback: q('Con so số bộ NST: ong cái là 2n. Một trứng tự nó có mấy bộ?', 'Compare the sets: a female is 2n. How many sets does an egg have on its own?') }
            ],
            explain: q('Ong đực là cơ thể đơn bội, n = 16. Mười sáu cặp là 32 chiếc, tức là bộ NST của ong cái.', 'A male bee is haploid, n = 16. Sixteen pairs would be 32 chromosomes, the set of a female.')
          },
          {
            id: 'b9sl-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Ở Úc, trứng rùa xanh nở nửa đực nửa cái khi ấp ở khoảng 27,6 °C (đàn phía nam) và 29,3 °C (đàn phía bắc). Nếu hai ổ cùng ấp ở 28,4 °C thì sao?', 'In Australia, green turtle eggs give half males and half females at about 27.6 °C (southern group) and 29.3 °C (northern group). What if both nests stay at 28.4 °C?'),
            options: [
              { text: q('Cả hai ổ đều nửa đực, nửa cái', 'Both nests give half males, half females'), feedback: q('Con so 28,4 °C với mốc của từng đàn: có trùng mốc nào không?', 'Compare 28.4 °C with each group’s point: does it match either one?') },
              { text: q('Ổ phía nam nhiều cái, ổ phía bắc nhiều đực', 'More females in the south, more males in the north'), correct: true, feedback: q('Đúng. Cùng một nhiệt độ mà nóng với đàn này, mát với đàn kia.', 'Right. The same temperature is warm for one group and cool for the other.') },
              { text: q('Ổ phía nam nhiều đực, ổ phía bắc nhiều cái', 'More males in the south, more females in the north'), feedback: q('Ổ nóng hơn mốc thì nghiêng về đực hay về cái? Con xem lại hình hai ổ trứng.', 'Does a nest above the point lean to males or to females? Look at the two nests again.') },
              { text: q('Hai ổ giống nhau, vì giới tính đã định lúc thụ tinh', 'Both the same, since sex is set at fertilisation'), feedback: q('Điều đó đúng với người. Ở rùa biển thì cái gì quyết định?', 'That is true for humans. What decides it in sea turtles?') }
            ],
            explain: q('28,4 °C cao hơn mốc của đàn phía nam và thấp hơn mốc của đàn phía bắc. Vì thế cát nóng lên có thể làm một đàn rùa thiếu con đực.', '28.4 °C is above the southern point and below the northern one. This is why warmer sand can leave a turtle group short of males.')
          },
          {
            id: 'b9sl-p4', type: 'mcq', kind: 'compute',
            figure: { svg: picP4, alt: q('Ruồi thân xám cánh cụt lai với ruồi thân đen cánh dài', 'A grey short-winged fly crossed with a black long-winged fly') },
            prompt: q('Hai dòng ruồi thuần chủng trong hình lai với nhau được F₁. Cho con đực F₁ lai phân tích thì đời con có những kiểu nào?', 'The two pure-bred lines in the picture are crossed to give F₁. The F₁ male is testcrossed. Which types of young appear?'),
            options: [
              { text: q('Một nửa xám, dài và một nửa đen, cụt', 'Half grey, long and half black, short'), feedback: q('Đó là kết quả của Morgan. Nhưng ở đây B nằm chung chiếc NST với allele nào?', 'That was Morgan’s result. But here, which allele shares a chromosome with B?') },
              { text: q('Một nửa xám, cụt và một nửa đen, dài', 'Half grey, short and half black, long'), correct: true, feedback: q('Đúng. B đi với v, b đi với V.', 'Right. B goes with v, and b goes with V.') },
              { text: q('Cả bốn kiểu, nhiều ngang nhau', 'All four types, equally many'), feedback: q('Muốn đủ bốn kiểu thì con đực phải có mấy loại tinh trùng? Nó có mấy chiếc NST mang hai gene này?', 'Four types need how many kinds of sperm? How many chromosomes with these two genes does the male have?') },
              { text: q('Tất cả đều xám, dài như F₁', 'All grey, long like F₁'), feedback: q('Con đực F₁ dị hợp cả hai cặp gene. Tinh trùng của nó có giống nhau hết không?', 'The F₁ male is heterozygous for both pairs. Are all its sperm the same?') }
            ],
            explain: q('F₁ nhận một chiếc NST mang B, v và một chiếc mang b, V. Con đực chỉ tạo hai loại tinh trùng đó, nên đời con giống hai dòng ban đầu.', 'F₁ gets one chromosome with B, v and one with b, V. The male makes only those two kinds of sperm, so the young look like the two starting lines.')
          },
          {
            id: 'b9sl-p5', type: 'mcq', kind: 'explain',
            prompt: q('Ở một giống cà chua (giả sử), hầu hết cây thân tím đều kháng bệnh, cây thân xanh thì không. Khi gene màu tím bị hỏng, cây vẫn kháng bệnh. Vì sao hai tính trạng hay đi cùng nhau?', 'In a made-up tomato variety, most purple-stemmed plants resist a disease and green ones do not. When the purple gene is broken, the plant still resists. Why do the two traits go together?'),
            options: [
              { text: q('Màu tím giúp cây chống lại bệnh', 'The purple colour protects the plant'), feedback: q('Mất màu tím rồi mà cây vẫn kháng bệnh. Vậy màu tím có phải nguyên nhân không?', 'Without the purple colour the plant still resists. Is the colour the cause?') },
              { text: q('Hai gene ở gần nhau trên NST', 'The two genes lie close together'), correct: true, feedback: q('Đúng. Hai gene khác nhau nhưng hay được truyền cùng lúc.', 'Right. They are different genes, but usually passed on at once.') },
              { text: q('Một gene làm ra cả hai tính trạng', 'One gene makes both traits'), feedback: q('Nếu chỉ có một gene thì gene đó hỏng sẽ mất mấy tính trạng?', 'If there were only one gene, how many traits would be lost when it breaks?') },
              { text: q('Hai gene ở hai cặp NST khác nhau', 'The genes lie on two different pairs'), feedback: q('Khi đó cây thân tím không kháng bệnh có hiếm không?', 'Would purple plants without resistance then be rare?') }
            ],
            explain: q('Hai gene liên kết. Nhờ vậy người chọn giống nhìn màu thân cây con là đoán được cây nào có khả năng kháng bệnh, chưa cần đợi bệnh đến.', 'The two genes are linked. So a breeder can look at the stem colour of a seedling and guess which plants are likely to resist, before any disease comes.')
          },
          {
            id: 'b9sl-p6', type: 'mcq', kind: 'what-if',
            prompt: q('Nhà bác Tư đã có hai con trai và sắp sinh bé thứ ba. Khả năng bé là con gái khoảng bao nhiêu?', 'A family has two sons and a third baby on the way. About how likely is it to be a girl?'),
            options: [
              { text: q('Khoảng 90%, vì phải bù cho hai lần trước', 'About 90%, to make up for the first two'), feedback: q('Tinh trùng gặp trứng lần này có biết hai lần trước ra sao không?', 'Does the sperm meeting the egg this time know what happened before?') },
              { text: q('Khoảng 25%, vì nhà này hay sinh con trai', 'About 25%, since this family tends to have boys'), feedback: q('Cơ thể bác vẫn tạo hai loại tinh trùng. Loại mang X có ít đi sau mỗi lần sinh không?', 'The father still makes two kinds of sperm. Do X sperm become fewer after each birth?') },
              { text: q('Khoảng 50%, như mọi lần sinh khác', 'About 50%, like any other birth'), correct: true, feedback: q('Đúng. Lần sinh trước không ảnh hưởng đến lần sau.', 'Right. Earlier births do not affect the next one.') },
              { text: q('Khoảng 12,5%, vì tính cả ba lần sinh', 'About 12.5%, counting all three births'), feedback: q('Con đang tính cho cả chuỗi trai, trai, gái từ đầu. Ở đây hai lần đầu đã xong rồi.', 'That is for the whole run boy, boy, girl from the start. Here the first two are already done.') }
            ],
            explain: q('Mỗi lần thụ tinh là một lần ngẫu nhiên mới. Tỉ lệ 1 : 1 chỉ thấy rõ khi đếm rất nhiều trẻ, còn trong một nhà thì toàn trai hay toàn gái đều bình thường.', 'Every fertilisation is a fresh chance event. The 1 : 1 ratio only shows over very many babies; in one family, all boys or all girls is quite normal.')
          }
        ]
      },
      apply: {
        intro: q('Bây giờ con dùng những điều vừa học để chọn giống vật nuôi và trả lời người lớn.', 'Now use what you have learned to breed animals and to answer a grown-up.'),
        mission: q('Tung một đồng xu 40 lần. Mặt ngửa là tinh trùng X, mặt sấp là tinh trùng Y. Con ghi lại từng lần, đếm số X, số Y, rồi tìm xem có chỗ nào ba lần liền giống nhau.', 'Toss a coin 40 times. Heads is an X sperm, tails is a Y sperm. Write down each toss, count the X and the Y, then look for places where three in a row are the same.'),
        questions: [
          {
            id: 'b9sl-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Ở tằm, con đực là ZZ, con cái là ZW. Tằm đực cho nhiều tơ hơn. Muốn lứa sau toàn tằm đực, trại nên giữ lại những trứng nào của tằm cái?', 'In silkworms, males are ZZ and females are ZW. Males give more silk. To get only males in the next batch, which eggs of the female should the farm keep?'),
            options: [
              { text: q('Trứng mang Z', 'Eggs with a Z'), correct: true, feedback: q('Đúng. Tinh trùng tằm nào cũng góp thêm một Z.', 'Right. Every silkworm sperm adds another Z.') },
              { text: q('Trứng mang W', 'Eggs with a W'), feedback: q('Con ghép W của trứng với NST của tinh trùng xem ra cặp gì.', 'Put the egg’s W together with the sperm’s chromosome. Which pair do you get?') },
              { text: q('Trứng nào cũng được, chỉ cần chọn tinh trùng', 'Any egg, just choose the right sperm'), feedback: q('Cách đó đúng nếu tinh trùng có hai loại. Tằm đực là ZZ thì sao?', 'That works if sperm come in two kinds. What about a ZZ male?') },
              { text: q('Trứng không được thụ tinh', 'Eggs that are not fertilised'), feedback: q('Đó là cách của ong. Tằm đực cần mấy NST Z?', 'That is how bees do it. How many Z chromosomes does a male silkworm need?') }
            ],
            explain: q('Ở tằm, trứng mới có hai loại, nên trứng quyết định đực hay cái. Trong chăn nuôi người ta cũng chọn nhiều bê cái để lấy sữa, bê đực để lấy thịt.', 'In silkworms the eggs come in two kinds, so the egg decides the sex. Farmers also choose more female calves for milk and male calves for meat.')
          },
          {
            id: 'b9sl-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Cá vàng đực là XY, cá cái là XX. Trong phòng nghiên cứu, một con cá XX nhận hormone nên lớn thành cá đực. Cho nó ghép với một cá cái thường thì đời con thế nào?', 'Male goldfish are XY, females are XX. In a laboratory, an XX fish was given a hormone and grew into a male. It mates with a normal female. What will the young be?'),
            options: [
              { text: q('Toàn cá đực', 'All males'), feedback: q('Con non có nhận hormone như bố nó không? Hay chỉ nhận NST?', 'Do the young get the hormone too, or only chromosomes?') },
              { text: q('Toàn cá cái', 'All females'), correct: true, feedback: q('Đúng. Cả bố lẫn mẹ đều chỉ có X để truyền.', 'Right. Both parents have only X to pass on.') },
              { text: q('Nửa đực, nửa cái', 'Half males, half females'), feedback: q('Muốn vậy phải có tinh trùng mang Y. Con cá bố này lấy Y ở đâu?', 'That needs sperm with a Y. Where would this father get a Y?') },
              { text: q('Không có con', 'No young at all'), feedback: q('Nó đã phát triển thành cá đực và có tinh trùng. Vậy tinh trùng đó mang gì?', 'It has developed into a male and makes sperm. So what do those sperm carry?') }
            ],
            explain: q('Hormone đổi giới tính của con cá, không đổi NST. Hormone là thuốc, chỉ người có chuyên môn mới được dùng, không tự cho cá hay cho người dùng.', 'The hormone changed the fish’s sex, not its chromosomes. Hormones are medicines for trained people only; never give them to fish or people yourself.')
          },
          {
            id: 'b9sl-a3', type: 'open', kind: 'real-world',
            prompt: q('Nghe chuyện nhà cô Hoa, một chú nói: "Vậy là lỗi tại bố, vì tinh trùng của bố quyết định." Con viết 2–3 câu trả lời chú.', 'Hearing about Ms. Hoa’s family, an uncle says: "Then it is the father’s fault, because his sperm decides." Write 2–3 sentences to answer him.'),
            points: [
              q('Bố tạo tinh trùng X và tinh trùng Y nhiều ngang nhau.', 'The father makes X sperm and Y sperm in equal numbers.'),
              q('Tinh trùng nào gặp trứng là ngẫu nhiên, không ai chọn được.', 'Which sperm meets the egg is chance; nobody can choose.'),
              q('Vì vậy không ai có lỗi, và con trai hay con gái đều quý.', 'So nobody is to blame, and boys and girls are equally precious.')
            ],
            model: q('Chú ơi, tinh trùng mang X và tinh trùng mang Y nhiều ngang nhau. Loại nào gặp trứng trước là do may rủi, bố không chọn được. Vì thế không phải lỗi của bố hay của mẹ, và con gái cũng quý như con trai.', 'Uncle, there are as many X sperm as Y sperm. Which one reaches the egg is chance, and the father cannot choose. So it is not the fault of the father or the mother, and a girl is as precious as a boy.'),
            explain: q('Tinh trùng làm nên khác biệt, đó chỉ là cơ chế, không phải lỗi. Sinh con gái cũng không phải chuyện xấu mà phải đi tìm người có lỗi.', 'The sperm makes the difference: that is how it works, not a fault. And having daughters is not a bad thing that needs someone to blame.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'b9sl-r1', front: q('Bộ NST của nam và nữ ở người khác nhau ở cặp nào?', 'Which chromosome pair differs between human males and females?'), back: q('22 cặp NST thường giống nhau; khác ở 1 cặp NST giới tính: nữ 44A + XX, nam 44A + XY.', '22 autosome pairs match; 1 sex pair differs: female 44A + XX, male 44A + XY.') },
          { id: 'b9sl-r2', front: q('Vì sao tỉ lệ con trai : con gái ở người xấp xỉ 1 : 1?', 'Why is the human boy : girl ratio roughly 1 : 1?'), back: q('Bố tạo tinh trùng X và tinh trùng Y nhiều ngang nhau, mẹ chỉ tạo trứng X. Tinh trùng nào gặp trứng là ngẫu nhiên.', 'The father makes X and Y sperm in equal numbers, the mother makes only X eggs. Which sperm meets the egg is chance.') },
          { id: 'b9sl-r3', front: q('Kể 3 kiểu xác định giới tính ngoài kiểu XY/XX.', 'Name 3 sex-determination systems besides XY/XX.'), back: q('ZZ đực / ZW cái (chim, tằm); n đực / 2n cái (ong, kiến); XO đực / XX cái (châu chấu).', 'ZZ male / ZW female (birds, silkworms); n male / 2n female (bees, ants); XO male / XX female (grasshoppers).') },
          { id: 'b9sl-r4', front: q('Nhiệt độ ấp trứng ảnh hưởng đến rùa xanh như thế nào?', 'How does incubation temperature affect green turtles?'), back: q('Ổ mát nở nhiều con đực, ổ nóng nở nhiều con cái. Sách học của con có thể ghi mốc 28,5 °C và 30,3 °C; mốc thật khác nhau tuỳ đàn rùa.', 'Cool nests give mostly males, warm nests mostly females. Your school book may give 28.5 °C and 30.3 °C; the real points differ between turtle groups.') },
          { id: 'b9sl-r5', front: q('Di truyền liên kết là gì?', 'What is genetic linkage?'), back: q('Các gene cùng nằm trên một NST có xu hướng di truyền cùng nhau trong giảm phân.', 'Genes on the same chromosome tend to be inherited together through meiosis.') },
          { id: 'b9sl-r6', front: q('Ruồi giấm đực F₁ có B, V trên một NST và b, v trên chiếc kia. Lai phân tích cho tỉ lệ nào?', 'A male F₁ fruit fly has B, V on one chromosome and b, v on the other. What does its testcross give?'), back: q('1 xám, dài : 1 đen, cụt. Nếu hai cặp gene phân li độc lập thì phải là 1 : 1 : 1 : 1.', '1 grey, long : 1 black, short. With independent assortment it would be 1 : 1 : 1 : 1.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
