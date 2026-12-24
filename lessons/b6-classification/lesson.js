/* [Opus] b6-classification - Phân loại sinh vật và khoá lưỡng phân (KHTN 6, Bài 25 Hệ thống phân loại sinh vật, Bài 26 Khoá lưỡng phân).
 * Original text and drawings (no textbook text or pictures). Terms as in SGK KHTN 6 Kết nối tri thức: phân loại sinh học, đơn vị phân loại
 * (giới, ngành, lớp, bộ, họ, chi (giống), loài, from largest to smallest), tên địa phương, tên khoa học, năm giới (Khởi sinh, Nguyên sinh,
 * Nấm, Thực vật, Động vật), khoá lưỡng phân. The lion's ranks follow SGK Hình 25.2.
 * Checked 2026-12-24: cyanobacteria are bacteria, "blue-green algae" are not true algae (https://algae.nku.edu/index.php/description-of-cyanobacteria);
 * Oryza sativa L. is the accepted name of rice (https://powo.science.kew.org/taxon/316812-2); golden jackal = Canis aureus, Canidae, Carnivora
 * (https://animaldiversity.org/accounts/Canis_aureus/); Channa striata: rounded tail fin (https://www.fishbase.se/summary/Channa-striata), long dorsal fin
 * (https://animaldiversity.org/accounts/Channa_striata).
 * Picture conventions (tests count them; drawings come from lessons/b6-classification/widgets.js, model.draw):
 *   class="animal animal-<cat|bird|fish|frog|butterfly|worm>"  one animal
 *   class="org org-<mushroom|plant|bacterium|paramecium|amoeba|cell>"  one other living thing / cell
 *   class="face face-<lion|tiger|cat|wolf|jackal|fox>"  one face        class="rank"  one box of the nested-ranks picture (data-rank)
 *   class="kq"  one question of a key     class="kleaf"  one animal at the end of a key     class="kgroup"  a group still to split
 *   class="badge-yes" / "badge-no"  the yes / no mark on a branch
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var M = KL.widgets['b6-classification/key-lab'].model, D = M.draw;
  var INK = '#1e293b', MUTED = '#64748b', GREEN = '#15803d', RED = '#dc2626', BLUE = '#1d4ed8', PURPLE = '#6d28d9';
  var animal = D.animal, mushroom = D.mushroom, plant = D.plant, bacterium = D.bacterium, paramecium = D.paramecium, amoeba = D.amoeba, cell = D.cell, face = D.face;

  function q(vi, en) { return { vi: vi, en: en }; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  /* Two-language SVG text (rule 91): VI 23, EN 18, EN one line (1.1 x size) below VI */
  function T(x, y, vi, en, opts) {
    opts = opts || {};
    var size = opts.size || 23;
    var enSize = opts.enSize || Math.max(18, Math.round(size * 0.78));
    var gap = Math.ceil(size * 1.1);
    var fill = opts.fill || INK;
    var anchor = opts.anchor || 'middle';
    var weight = opts.weight || 700;
    var base = ' x="' + x + '" text-anchor="' + anchor + '" font-weight="' + weight + '" fill="' + fill + '"';
    if (!en || en === vi) {
      return '<g class="bi-svg"><text' + base + ' y="' + y + '" font-size="' + size + '">' + esc(vi) + '</text></g>';
    }
    return '<g class="bi-svg"><text class="vi"' + base + ' y="' + y + '" font-size="' + size + '">' + esc(vi) + '</text>' +
      '<text class="en"' + base + ' y="' + (y + gap) + '" font-size="' + enSize + '">' + esc(en) + '</text></g>';
  }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 23, weight: 800, fill: color || INK, anchor: anchor }); }
  function same(x, y, s, color, anchor) { return italic(T(x, y, s, s, { weight: 800, fill: color, anchor: anchor })); }   // a Latin name: one text for both languages
  function italic(s) { return '<g font-style="italic">' + s + '</g>'; }
  function box(x, y, w, h, fill, stroke, dash) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"' + (dash ? ' stroke-dasharray="7 5"' : '') + '/>';
  }
  function svg(w, h, inner) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + w + '" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }

  /* ---------- hook: six animal cards, and "big or small?" ---------- */
  var figHook = svg(400, 356, M.ALL.map(function (id, i) {
    var o = M.organism(id), x = 72 + (i % 3) * 128, y = 38 + Math.floor(i / 3) * 112;
    return animal(id, x, y, 1.05) + lab(x, y + 48, o.vi, o.en);
  }).join('') +
    box(12, 256, 140, 84, '#fff', MUTED, true) + lab(82, 290, 'con to', 'big ones') +
    box(248, 256, 140, 84, '#fff', MUTED, true) + lab(318, 290, 'con nhỏ', 'small ones') +
    animal('cat', 200, 312, 1) + T(200, 276, '?', '?', { size: 30, weight: 800, fill: RED }));

  /* ---------- why: a jumble of 10 living things, then the same 10 sorted ---------- */
  var MESS = [
    ['cat', 50, 45], ['mushroom', 150, 45], ['fish', 250, 45], ['plant', 350, 45],
    ['bird', 100, 115], ['worm', 200, 115], ['mushroom2', 300, 115],
    ['frog', 50, 185], ['butterfly', 150, 185], ['plant2', 250, 185]
  ];
  function thing(kind, x, y, s) {
    if (kind === 'mushroom') return mushroom(x, y, s);
    if (kind === 'mushroom2') return mushroom(x, y, s, '#78716c');
    if (kind === 'plant') return plant(x, y, s);
    if (kind === 'plant2') return plant(x, y, s, true);
    return animal(kind, x, y, s);
  }
  var picMess = card(MESS.map(function (m) { return thing(m[0], m[1], m[2], 0.9); }).join('') +
    T(350, 200, '?', '?', { size: 44, weight: 800, fill: RED }));
  var picSorted = svg(400, 238,
    box(8, 10, 100, 160, '#fef3c7', '#a16207') + thing('mushroom', 58, 55, 0.9) + thing('mushroom2', 58, 125, 0.9) +
    box(116, 10, 100, 160, '#dcfce7', GREEN) + thing('plant', 166, 55, 0.9) + thing('plant2', 166, 125, 0.9) +
    box(224, 10, 168, 160, '#e0f2fe', '#0369a1') +
    ['cat', 'bird', 'fish', 'frog', 'butterfly', 'worm'].map(function (id, i) { return animal(id, 252 + (i % 3) * 56, 55 + Math.floor(i / 3) * 70, 0.8); }).join('') +
    lab(58, 198, 'Nấm', 'Fungi', '#a16207') + lab(166, 198, 'Thực vật', 'Plants', GREEN) + lab(308, 198, 'Động vật', 'Animals', '#0369a1'));

  /* ---------- the 7 ranks as nested boxes, with the lion (as in SGK Hình 25.2) ---------- */
  var LION = M.TAXA.lion, RANK_FILL = ['#fef3c7', '#fde68a', '#d9f99d', '#bbf7d0', '#a5f3fc', '#c7d2fe', '#fbcfe8'], RANK_LINE = ['#a16207', '#b45309', '#4d7c0f', GREEN, '#0e7490', '#4338ca', '#be185d'];
  var RANK_VI = ['Giới', 'Ngành', 'Lớp', 'Bộ', 'Họ', 'Giống', 'Loài'], RANK_EN = ['Kingdom', 'Phylum', 'Class', 'Order', 'Family', 'Genus', 'Species'];
  var picRanks = svg(400, 440, M.RANKS.map(function (r, i) {
    var x = 6 + i * 8, y = 6 + i * 57, w = 388 - 2 * i * 8, bottom = 434 - i * 5;
    var vi = RANK_VI[i] + ' ' + LION.viPath[i] + (i === 5 ? ' (' + LION.path[5] + ')' : '');
    return '<g class="rank" data-rank="' + r.id + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (bottom - y) + '" rx="14" fill="' + RANK_FILL[i] + '" stroke="' + RANK_LINE[i] + '" stroke-width="2.5"/>' +
      lab(x + 12, y + 23, vi, RANK_EN[i] + ' ' + LION.path[i], INK, 23, 'start') + '</g>';
  }).join('') + face('lion', 320, 376, 0.6));

  /* ---------- wolf, golden jackal, red fox: who shares the smaller rank? (distinct from p-related's lion/tiger/cat) ---------- */
  function latin(x, y, id) { var p = M.TAXA[id].path[6].split(' '); return same(x, y, p[0], PURPLE) + same(x, y + 27, p[1], PURPLE); }
  var picCanids = svg(400, 362,
    face('wolf', 66, 46, 1.4) + face('jackal', 200, 46, 1.4) + face('fox', 334, 46, 1.4) +
    lab(66, 104, 'sói xám', 'grey wolf') + lab(200, 104, 'chó rừng', 'golden jackal') + lab(334, 104, 'cáo đỏ', 'red fox') +
    latin(66, 164, 'wolf') + latin(200, 164, 'jackal') + latin(334, 164, 'fox') +
    '<path d="M18,204 L18,212 L256,212 L256,204" fill="none" stroke="' + BLUE + '" stroke-width="3"/>' + lab(137, 238, 'cùng giống Canis', 'same genus Canis', BLUE) +
    '<path d="M14,280 L14,288 L386,288 L386,280" fill="none" stroke="' + GREEN + '" stroke-width="3"/>' + lab(200, 316, 'cùng họ Chó (Canidae)', 'same family Canidae', GREEN));

  /* ---------- the scientific name: genus + species ---------- */
  var picSci = svg(400, 288, face('lion', 62, 44, 0.9) + lab(114, 40, 'sư tử', 'lion', INK, 23, 'start') +
    italic(T(116, 142, 'Panthera', 'Panthera', { size: 34, weight: 800, fill: BLUE }) + T(308, 142, 'leo', 'leo', { size: 34, weight: 800, fill: '#be185d' })) +
    '<path d="M36,154 L196,154" stroke="' + BLUE + '" stroke-width="4" stroke-linecap="round"/><path d="M272,154 L344,154" stroke="#be185d" stroke-width="4" stroke-linecap="round"/>' +
    lab(116, 184, 'chi (giống)', 'genus', BLUE) + lab(308, 184, 'loài', 'species', '#be185d') +
    lab(116, 246, 'P viết hoa', 'capital P', BLUE) + lab(308, 246, 'viết thường', 'lower case', '#be185d'));

  /* ---------- five kingdoms ---------- */
  var picProk = card('<path d="M200,20 L200,222" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="8 6"/>' +
    bacterium(94, 60, 1.6) + lab(100, 134, 'Khởi sinh', 'Monera', GREEN) + lab(100, 200, 'nhân sơ', 'prokaryotic') +
    cell(258, 60, 1.5) + '<path d="M264,56 L306,56" stroke="' + PURPLE + '" stroke-width="2.5"/>' + lab(350, 52, 'nhân', 'nucleus', PURPLE) +
    lab(300, 134, 'bốn giới kia', 'the other four') + lab(300, 200, 'nhân thực', 'eukaryotic', PURPLE), 242);
  var picProtist = card(paramecium(98, 64, 1.9) + amoeba(290, 64, 1.9) +
    lab(96, 138, 'trùng giày', 'paramecium') + lab(285, 138, 'trùng biến hình', 'amoeba') +
    lab(200, 206, 'phần lớn đơn bào', 'mostly one cell', '#0369a1'), 248);
  var picThree = svg(400, 288, mushroom(79, 58, 1.5) + plant(208, 58, 1.5, true) + animal('cat', 334, 60, 1.4) +
    lab(79, 128, 'Nấm', 'Fungi', '#a16207') + lab(208, 128, 'Thực vật', 'Plants', GREEN) + lab(334, 128, 'Động vật', 'Animals', '#0369a1') +
    lab(79, 192, 'đơn bào', 'one cell') + lab(79, 246, 'hay đa bào', 'or many') +
    lab(208, 192, 'phần lớn', 'mostly') + lab(208, 246, 'đa bào', 'many cells') +
    lab(334, 192, 'đa bào', 'many cells'));
  var KG_PIC = [function (x, y, s) { return bacterium(x, y, s); }, function (x, y, s) { return paramecium(x, y, s); }, function (x, y, s) { return mushroom(x, y, s); },
    function (x, y, s) { return plant(x, y, s, true); }, function (x, y, s) { return animal('cat', x, y, s); }];
  var KG_POS = [[72, 46], [222, 46], [345, 46], [130, 168], [274, 168]];
  var picFive = svg(400, 264, M.KINGDOMS.map(function (k, i) {
    var p = KG_POS[i];
    return KG_PIC[i](p[0], p[1], 1.15) + lab(p[0], p[1] + 58, k.vi, k.en);
  }).join(''));

  /* ---------- p-bacteria: a chain of cyanobacteria, green, sunlit, the genetic material without a membrane ---------- */
  var picCyano = card('<circle cx="40" cy="42" r="17" fill="#fde047" stroke="#ca8a04" stroke-width="3"/><path d="M61,50 L68,53 M53,61 L58,68 M40,66 L40,74 M66,36 L74,34" stroke="#ca8a04" stroke-width="3" stroke-linecap="round"/>' +
    [0, 1, 2, 3].map(function (i) { var x = 100 + i * 68; return '<circle class="cyano" cx="' + x + '" cy="106" r="34" fill="#5eead4" stroke="#0f766e" stroke-width="4"/><path class="dna" d="M' + (x - 14) + ',106 q7,-14 14,0 q7,14 14,0" fill="none" stroke="' + PURPLE + '" stroke-width="4" stroke-linecap="round"/>'; }).join('') +
    '<path d="M236,112 L236,158" stroke="' + PURPLE + '" stroke-width="3" stroke-linecap="round"/>' + lab(200, 184, 'không có màng nhân', 'no nuclear membrane', PURPLE) +
    lab(236, 32, 'màu xanh, quang hợp', 'green, photosynthesises', '#0f766e'), 224);

  /* ---------- c-split: a carp (scales drawn one by one) and a bare, ringed earthworm without eyes ---------- */
  var picCarpWorm = (function () {
    var scales = '', rings = '', x, y, i;
    for (i = 0; i < 6; i++) for (x = 74 + (i % 2) * 8; x <= 158; x += 16) {
      y = 58 + i * 12;
      if (Math.pow((x + 8 - 112) / 74, 2) + Math.pow((y + 5 - 90) / 37, 2) < 0.82) scales += '<path class="scale" d="M' + x + ',' + (y - 5) + ' q12,5 0,12" fill="none" stroke="#92400e" stroke-width="2"/>';
    }
    for (i = 1; i < 15; i++) { x = 232 + i * 10; y = 96 + 13 * Math.sin((x - 232) / 24); rings += '<path class="ring" d="M' + x + ',' + (+(y - 8).toFixed(1)) + ' q3,8 0,16" fill="none" stroke="#be185d" stroke-width="2"/>'; }
    var pts = []; for (x = 232; x <= 382; x += 6) pts.push((pts.length ? 'L' : 'M') + x + ',' + (+(96 + 13 * Math.sin((x - 232) / 24)).toFixed(1)));
    return svg(400, 210, '<g class="carp"><path d="M178,90 L212,58 Q202,90 212,122 Z" fill="#d97706" stroke="#92400e" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M80,58 Q104,28 152,64 Z" fill="#d97706" stroke="#92400e" stroke-width="2.5" stroke-linejoin="round"/><path d="M92,124 Q100,146 114,125 Z M140,118 Q150,136 158,110 Z" fill="#d97706" stroke="#92400e" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<ellipse cx="112" cy="90" rx="78" ry="38" fill="#fbbf24" stroke="#92400e" stroke-width="3"/><path d="M68,58 Q82,90 68,122" fill="none" stroke="#92400e" stroke-width="2.5"/>' + scales +
      '<circle cx="54" cy="80" r="6" fill="#fff" stroke="#92400e" stroke-width="2"/><circle cx="53" cy="80" r="3" fill="' + INK + '"/><path d="M35,96 L46,98" stroke="#92400e" stroke-width="2.5" stroke-linecap="round"/><path d="M40,102 L36,111" stroke="#92400e" stroke-width="2" stroke-linecap="round"/></g>' +
      '<g class="earthworm"><path d="' + pts.join(' ') + '" fill="none" stroke="#be185d" stroke-width="22" stroke-linecap="round"/><path d="' + pts.join(' ') + '" fill="none" stroke="#f9a8d4" stroke-width="17" stroke-linecap="round"/>' +
      '<path d="' + pts.slice(6, 10).join(' ').replace('L', 'M') + '" fill="none" stroke="#f472b6" stroke-width="19"/>' + rings + '</g>' +
      lab(112, 172, 'cá chép', 'carp') + lab(307, 172, 'giun đất', 'earthworm'));
  })();

  /* ---------- a-names: one snakehead (long dorsal and anal fins, rounded tail), two local names ---------- */
  var picSnakehead = (function () {
    var spots = [[126, 126], [160, 128], [194, 128], [228, 126], [262, 124], [294, 122]].map(function (p) { return '<path d="M' + p[0] + ',' + (p[1] - 18) + ' l12,16 l-8,16" fill="none" stroke="#44403c" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'; }).join('');
    return svg(400, 214, '<path class="dorsal" d="M112,104 Q120,82 150,82 L290,86 Q312,92 318,110 Z" fill="#78716c" stroke="#292524" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path class="anal" d="M184,146 Q196,166 220,164 L294,158 Q312,152 316,138 Z" fill="#78716c" stroke="#292524" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path class="tail" d="M318,112 C350,86 384,100 384,124 C384,148 350,162 318,136 Z" fill="#78716c" stroke="#292524" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M24,128 Q44,98 110,98 L250,98 Q306,102 326,114 L326,134 Q300,148 240,152 L110,154 Q50,152 24,128 Z" fill="#a8a29e" stroke="#292524" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M44,140 Q100,152 240,148 Q180,154 110,153 Q64,152 44,140 Z" fill="#e7e5e4"/>' + spots +
      '<path d="M96,104 Q108,126 96,148" fill="none" stroke="#292524" stroke-width="2.5"/><path d="M104,132 Q130,134 128,148 Q110,150 104,132 Z" fill="#78716c" stroke="#292524" stroke-width="2"/>' +
      '<circle cx="58" cy="116" r="6" fill="#fff" stroke="#292524" stroke-width="2"/><circle cx="57" cy="116" r="3" fill="' + INK + '"/><path d="M26,130 L56,134" stroke="#292524" stroke-width="2.5" stroke-linecap="round"/>' +
      lab(100, 30, '“cá quả”', 'northern name', BLUE) + lab(300, 30, '“cá lóc”', 'southern name', '#c2410c') + T(200, 200, '?', '?', { size: 34, weight: 800, fill: RED }));
  })();

  /* ---------- the dichotomous key, step by step (drawn by the lab's own key renderer) ---------- */
  var KEY_STEP1 = { q: 'legs', yes: { group: ['cat', 'bird', 'frog', 'butterfly'] }, no: { group: ['fish', 'worm'] } };
  var KEY_STEP2 = { q: 'legs', yes: { q: 'wings', yes: { group: ['bird', 'butterfly'] }, no: { group: ['cat', 'frog'] } }, no: { q: 'fins', yes: { org: 'fish' }, no: { org: 'worm' } } };
  var picStep1 = D.keySvg(KEY_STEP1, { legend: true });
  var picStep2 = D.keySvg(KEY_STEP2, { legend: true });
  var picKey = D.keySvg(M.KEY, { legend: true });
  var KEY_ALT = q('Khoá lưỡng phân cho 6 con vật. Có chân? Không: có vây? Có là cá, không là giun đất. Có chân: có cánh? Có cánh: có lông vũ? Có là chim, không là bướm. Không cánh: có lông mao? Có là mèo, không là ếch.',
    'A dichotomous key for 6 animals. Legs? No: fins? Yes is the fish, no is the earthworm. Legs: wings? With wings: feathers? Yes is the bird, no is the butterfly. No wings: fur? Yes is the cat, no is the frog.');

  /* ---------- summary map ---------- */
  var figMap = (function () {
    var bars = '';
    for (var i = 0; i < 7; i++) bars += '<rect x="' + (101 - (75 - i * 8)) + '" y="' + (86 + i * 14) + '" width="' + (150 - i * 16) + '" height="11" rx="5" fill="' + RANK_FILL[i] + '" stroke="' + RANK_LINE[i] + '" stroke-width="2"/>';
    var five = [[244, 108], [299, 108], [354, 108], [271, 160], [326, 160]].map(function (p, i) { return KG_PIC[i](p[0], p[1], 0.6); }).join('');
    var mini = '<path d="M80,374 L80,408 M38,408 L122,408 M38,408 L38,436 M122,408 L122,436" stroke="#94a3b8" stroke-width="3" fill="none"/>' +
      '<g class="en"><rect x="14" y="373" width="132" height="24" rx="9" fill="#e0e7ff"/></g><g class="vi"><rect x="14" y="342" width="132" height="32" rx="11" fill="#e0e7ff"/></g>' +
      T(80, 364, 'Có cánh?', 'Wings?', { weight: 800 }) + D.yes(38, 420) + D.no(122, 420) + animal('bird', 38, 456, 0.7) + animal('fish', 122, 456, 0.7);
    return svg(400, 612, lab(200, 30, 'Phân loại sinh vật', 'Classifying living things') +
      box(8, 72, 186, 250, '#fff', '#b45309') + bars + lab(101, 218, '7 đơn vị', '7 ranks', '#b45309') + lab(101, 280, 'lớn đến nhỏ', 'large to small') +
      box(206, 72, 186, 250, '#fff', GREEN) + five + lab(299, 218, '5 giới', '5 kingdoms', GREEN) + lab(299, 280, 'có giới Nấm', 'Fungi included') +
      box(8, 332, 384, 152, '#fff', BLUE) + mini + lab(268, 372, 'Khoá lưỡng phân', 'Dichotomous key', BLUE) + lab(268, 436, 'mỗi lần tách hai', 'split in two') +
      box(8, 494, 384, 108, '#fff', PURPLE) + face('lion', 56, 548, 0.95) + lab(240, 526, 'Tên khoa học', 'Scientific name', PURPLE) + same(240, 588, 'Panthera leo', PURPLE));
  })();

  KL.registerLesson({
    id: 'b6-classification',
    version: 5,
    minutes: 30,
    summary: q('Trên Trái Đất có hàng triệu loài sinh vật. Làm sao các nhà khoa học xếp chúng gọn gàng, và làm sao gọi đúng tên một con vật lạ?',
      'There are millions of kinds of living things on Earth. How do scientists sort them neatly, and how can you name an animal you have never seen?'),

    terms: [
      { vi: 'phân loại sinh học', en: 'biological classification', note: q('xếp sinh vật có đặc điểm chung vào từng nhóm, theo một thứ tự nhất định', 'putting living things with shared features into groups, in a set order') },
      { vi: 'đơn vị phân loại', en: 'taxonomic rank', note: q('giới, ngành, lớp, bộ, họ, chi (giống), loài', 'kingdom, phylum, class, order, family, genus, species') },
      { vi: 'giới', en: 'kingdom', note: q('đơn vị phân loại lớn nhất', 'the largest rank') },
      { vi: 'ngành', en: 'phylum' },
      { vi: 'lớp', en: 'class' },
      { vi: 'bộ', en: 'order' },
      { vi: 'họ', en: 'family' },
      { vi: 'chi (giống)', en: 'genus', note: q('ở thực vật gọi là chi, ở động vật gọi là giống', 'Vietnamese uses one word for plants and another for animals') },
      { vi: 'loài', en: 'species', note: q('đơn vị phân loại nhỏ nhất', 'the smallest rank') },
      { vi: 'tên khoa học', en: 'scientific name', note: q('tên kép viết nghiêng: tên giống (chi) rồi tên loài', 'a two-part name in italics: genus, then species') },
      { vi: 'tên địa phương', en: 'local name', note: q('tên người dân một vùng hay gọi', 'the name people use in one place') },
      { vi: 'khoá lưỡng phân', en: 'dichotomous key', note: q('mỗi bước tách một nhóm thành hai nhóm có đặc điểm đối lập', 'each step splits a group into two with opposite features') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Cách lập khóa lưỡng phân cho các sinh vật quen thuộc', en: 'Building a dichotomous key for everyday living organisms' },
        url: 'https://www.youtube.com/watch?v=66hQGsmq3iw' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16',
        title: { vi: 'Khóa lưỡng phân là gì và các bước xây dựng khóa', en: 'What a dichotomous key is and steps to build one' },
        url: 'https://www.youtube.com/watch?v=uslDN6fNvIg' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Bậc phân loại sinh vật, tên khoa học và năm giới', en: 'Taxonomic ranks, scientific names, and five kingdoms' },
        url: 'https://www.youtube.com/watch?v=NBHOsURV_AE' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Cách dùng khoá lưỡng phân (tiếng Anh)', 'How to use a dichotomous key (English)'),
        url: search('how to use a dichotomous key for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Năm giới sinh vật (tiếng Anh)', 'The five kingdoms of living things (English)'),
        url: search('five kingdoms of living things for kids') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Cô giáo đưa ra 6 tấm thẻ: mèo, chim sẻ, cá chép, ếch, bướm, giun đất. Bạn Lan muốn chia thẻ thành hai nhóm: “con to” và “con nhỏ”.',
          'The teacher shows 6 cards: a cat, a sparrow, a carp, a frog, a butterfly and an earthworm. Lan wants to sort them into two groups: “big ones” and “small ones”.'),
        figure: { svg: figHook, alt: q('Sáu con vật: mèo, chim, cá, ếch, bướm, giun. Bên dưới là hai ô “con to” và “con nhỏ”, con mèo đứng giữa với dấu hỏi.', 'Six animals: cat, bird, fish, frog, butterfly, worm. Below are two boxes, “big ones” and “small ones”, with the cat between them and a question mark.') },
        prompt: q('Cách chia của Lan có giúp mọi người xếp thẻ giống nhau không?', 'Will Lan\'s way make everyone sort the cards the same way?'),
        options: [
          { text: q('Có, vì ai cũng thấy con nào to, con nào nhỏ', 'Yes, everyone can see which ones are big or small') },
          { text: q('Không, vì to hay nhỏ còn tuỳ so với con nào', 'No, big or small depends on what you compare with') },
          { text: q('Có, miễn là mỗi nhóm đủ 3 con', 'Yes, as long as each group has 3 animals') }
        ],
        answer: 1,
        reveal: q('Không. Con mèo to hơn con bướm nhưng nhỏ hơn con chó, nên mỗi bạn có thể xếp mèo một kiểu. Muốn ai cũng xếp giống nhau, ta hỏi về **một đặc điểm có hoặc không**, ví dụ “có cánh hay không có cánh?”. Đó là cách lập **khoá lưỡng phân**.',
          'No. A cat is bigger than a butterfly but smaller than a dog, so people may put the cat in different groups. To make everyone sort the same way, ask about **one feature that is there or not**, like “wings or no wings?”. That is how a **dichotomous key** is built.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Có hai trò. Ở trò 1, con trả lời có hoặc không theo khoá để tìm tên một con vật. Ở trò 2, con tự chọn câu hỏi để lập khoá cho 6 con vật. Mỗi ca chỉ tính lần đoán đầu.',
          'There are two games. In game 1, answer yes or no along the key to find an animal\'s name. In game 2, choose your own questions to build a key for the 6 animals. Only your first guess counts each time.'),
        widget: 'b6-classification/key-lab',
        tasks: [
          { id: 'walk', auto: true, text: q('Trò 1: chọn một mẫu, nhìn hình rồi bấm “Có” hoặc “Không” để khoá gọi đúng tên ngay lần đầu. Chọn mẫu mà con phải bấm cả “Có” lẫn “Không”.', 'Game 1: pick a specimen and press “Yes” or “No” so the key names it on the first try. Pick one that needs both “Yes” and “No”.') },
          { id: 'three', auto: true, text: q('Trò 1: gọi đúng tên ngay lần đầu 3 mẫu khác nhau. Nếu sai một mẫu, con làm đúng một mẫu mới rồi hãy quay lại.', 'Game 1: name 3 different specimens on the first try. If you miss one, get a new specimen right before coming back.') },
          { id: 'vague', auto: true, text: q('Trò 2: thử cả hai câu “To hay nhỏ?” và “Có cánh hay to?”. Chọn đúng ngay lần đầu lí do mỗi câu không dùng được.', 'Game 2: try both “Big or small?” and “Has wings, or is big?”. On the first try, pick the right reason why each one cannot be used.') },
          { id: 'build', auto: true, text: q('Trò 2: tách đến khi mỗi nhóm còn một con. Mỗi lần, đoán mấy con trả lời “Có”. Khoá cần hai lần tách đoán đúng ngay lần đầu, với hai số khác nhau.', 'Game 2: split until each group has one animal. Each time, guess how many answer “Yes”. The key needs two splits guessed right on the first try, with different numbers.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('**Phân loại sinh học** là xếp các sinh vật có đặc điểm chung vào từng nhóm, theo một thứ tự nhất định.',
            '**Biological classification** means putting living things with shared features into groups, in a set order.') },
          { type: 'chain', title: q('Vì sao phải phân loại?', 'Why classify?'), items: [
            { svg: picMess, alt: q('Mười sinh vật nằm lộn xộn: mèo, chim, cá, ếch, bướm, giun, hai cây nấm, hai cây xanh, và một dấu hỏi.', 'Ten living things in a jumble: cat, bird, fish, frog, butterfly, worm, two mushrooms, two plants, and a question mark.'),
              text: q('Trái Đất có hàng triệu loài, gần 2 triệu loài đã được đặt tên. Để lộn xộn thì rất khó tìm.', 'Earth has millions of species. Scientists have named nearly 2 million of them. In a jumble, one is hard to find.') },
            { svg: picSorted, alt: q('Cũng mười sinh vật ấy, xếp vào ba ô: Nấm có 2, Thực vật có 2, Động vật có 6.', 'The same ten living things in three boxes: Fungi 2, Plants 2, Animals 6.'),
              text: q('Xếp sinh vật giống nhau vào cùng nhóm thì tìm nhanh hơn, và thấy rõ nhóm nào giống, nhóm nào khác.', 'Put similar living things in the same group: finding one is quicker, and you see which groups are alike or different.') }
          ] },
          { type: 'chain', title: q('Bảy đơn vị phân loại', 'Seven taxonomic ranks'), items: [
            { svg: picRanks, alt: q('Bảy hộp lồng nhau. Giới Động vật chứa ngành Dây sống, rồi lớp Động vật có vú, bộ Ăn thịt, họ Mèo, giống Báo (Panthera), trong cùng là loài sư tử.', 'Seven boxes inside each other. Kingdom Animalia holds phylum Chordata, then class Mammalia, order Carnivora, family Felidae, genus Panthera, and inside them all the species lion.'),
              text: q('Mỗi loài nằm trong 7 đơn vị lồng nhau, từ lớn đến nhỏ: giới, ngành, lớp, bộ, họ, chi (giống), loài.', 'Each species sits inside 7 nested ranks, largest to smallest: kingdom, phylum, class, order, family, genus, species.') },
            { svg: picCanids, alt: q('Đầu sói xám (Canis lupus), chó rừng lông vàng tai dựng nhọn (Canis aureus) và cáo đỏ (Vulpes vulpes). Sói xám và chó rừng cùng giống Canis; cả ba cùng họ Chó.', 'The heads of a grey wolf (Canis lupus), a golden jackal with pointed, upright ears (Canis aureus) and a red fox (Vulpes vulpes). The wolf and jackal share the genus Canis; all three share family Canidae.'),
              text: q('Sói xám và chó rừng lông vàng cùng giống Canis. Cáo đỏ khác giống, nhưng vẫn cùng họ Chó với chúng.', 'The grey wolf and golden jackal share the genus Canis. The red fox is in another genus but the same family, Canidae.') },
            { svg: picSci, alt: q('Mặt sư tử và tên địa phương “sư tử”. Tên Panthera leo: Panthera là chi, viết hoa chữ đầu; leo là loài, viết thường.', 'A lion\'s face and its local name, lion. The name Panthera leo: Panthera is the genus, starting with a capital; leo is the species, in lower case.'),
              text: q('Ngoài tên địa phương, mỗi loài có một tên khoa học riêng: tên giống viết hoa chữ đầu, rồi tên loài viết thường.', 'Besides a local name, each species has its own scientific name: the genus with a capital letter, then the species in lower case.') }
          ] },
          { type: 'callout', kind: 'tip', text: q('Đơn vị **chi** ở động vật thường gọi là **giống**. Hai tên này chỉ cùng một đơn vị. Tên khoa học in sách được viết nghiêng.',
            'In Vietnamese the genus has one name for plants and another for animals. Both mean the same rank. Scientific names are printed in italics.') },
          { type: 'check', question: { id: 'c-rank', type: 'mcq',
            prompt: q('Hai loài thú khác nhau được xếp vào cùng một họ. Chúng chắc chắn cùng đơn vị nào sau đây?', 'Two different mammals are placed in the same family. Which rank must they also share?'),
            options: [
              { text: q('Cùng một bộ', 'The same order'), correct: true,
                feedback: q('Đúng. Mỗi họ nằm trọn trong một bộ, nên cùng họ thì chắc chắn cùng bộ.', 'Right. Each family sits wholly inside one order, so sharing a family means sharing the order.') },
              { text: q('Cùng một giống', 'The same genus'), feedback: q('Giống nhỏ hơn họ. Một họ có thể gồm nhiều giống khác nhau, như họ Chó có giống Canis và giống Vulpes.', 'Genus is smaller than family. One family can hold several genera, such as Canis and Vulpes in Canidae.') },
              { text: q('Cùng một loài', 'The same species'), feedback: q('Đề đã cho là hai loài khác nhau, còn loài là đơn vị nhỏ nhất nằm bên trong họ.', 'The prompt states they are two different species, and species is the smallest rank inside a family.') }
            ],
            explain: q('Cùng một nhóm nhỏ thì cùng mọi nhóm lớn chứa nó. Chiều ngược lại thì chưa chắc.', 'Sharing a small group means sharing every bigger group around it. The reverse need not be true.') } },
          { type: 'chain', title: q('Năm giới sinh vật', 'The five kingdoms'), items: [
            { svg: picProk, alt: q('Bên trái là vi khuẩn, không có nhân: giới Khởi sinh, đơn bào, nhân sơ. Bên phải là tế bào có nhân: bốn giới còn lại, nhân thực.', 'Left: a bacterium with no nucleus, kingdom Monera, single-celled and prokaryotic. Right: a cell with a nucleus, the other four kingdoms, eukaryotic.'),
              text: q('Giới **Khởi sinh** (như vi khuẩn): cơ thể đơn bào, nhân sơ. Bốn giới còn lại đều nhân thực.', 'Kingdom **Monera** (like bacteria): single-celled, prokaryotic. The other four kingdoms are all eukaryotic.') },
            { svg: picProtist, alt: q('Trùng giày và trùng biến hình, mỗi con là một tế bào có nhân: giới Nguyên sinh.', 'A paramecium and an amoeba, each one cell with a nucleus: kingdom Protista.'),
              text: q('Giới **Nguyên sinh** (như trùng giày, trùng biến hình): phần lớn là cơ thể đơn bào, nhân thực.', 'Kingdom **Protista** (like paramecium, amoeba): mostly single-celled, eukaryotic.') },
            { svg: picThree, alt: q('Cây nấm: giới Nấm, đơn bào hoặc đa bào. Cây hoa: giới Thực vật, phần lớn đa bào. Con mèo: giới Động vật, đa bào.', 'A mushroom: kingdom Fungi, single-celled or many-celled. A flowering plant: kingdom Plantae, mostly many-celled. A cat: kingdom Animalia, many-celled.'),
              text: q('Giới **Nấm** có loài đơn bào hoặc đa bào. Giới **Thực vật** phần lớn đa bào; giới **Động vật** đa bào.', 'Kingdom **Fungi** has single- and many-celled species. **Plantae** is mostly many-celled; **Animalia** is many-celled.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Nấm là thực vật.”** Chưa đúng. Nấm không có màu xanh của diệp lục, không tự làm ra chất dinh dưỡng như cây. Nấm lấy chất dinh dưỡng từ gỗ mục, đất, thức ăn. Vì vậy nấm thuộc một giới riêng: **giới Nấm**.',
            '**“Mushrooms are plants.”** Not quite. Fungi have no green chlorophyll and cannot make their own food like plants. They take food from rotting wood, soil or leftovers. So fungi have a kingdom of their own: **Fungi**.') },
          { type: 'chain', title: q('Lập khoá lưỡng phân', 'Building a dichotomous key'), items: [
            { svg: picStep1, alt: q('Câu hỏi “Có chân?” tách 6 con vật: nhánh có là mèo, chim, ếch, bướm; nhánh không là cá và giun.', 'The question “Legs?” splits the 6 animals: yes is cat, bird, frog, butterfly; no is fish and worm.'),
              text: q('Bước 1: chọn **một** đặc điểm đối lập (có chân hay không có chân) để tách cả nhóm thành hai.', 'Step 1: choose **one** feature with two opposite answers (legs or no legs) to split the whole group in two.') },
            { svg: picStep2, alt: q('Nhóm có chân được tách bằng câu “Có cánh?”: chim, bướm và mèo, ếch. Nhóm không chân tách bằng “Có vây?”: cá và giun.', 'The legged group is split by “Wings?”: bird, butterfly and cat, frog. The legless group is split by “Fins?”: fish and worm.'),
              text: q('Bước 2: tách tiếp từng nhóm nhỏ, mỗi lần chỉ hỏi một đặc điểm.', 'Step 2: keep splitting each smaller group, asking about one feature each time.') },
            { svg: picKey, alt: KEY_ALT,
              text: q('Khi mỗi nhóm chỉ còn đúng một loài, ta hoàn thành khoá lưỡng phân để gọi tên từng loài.', 'When every group has just one species left, the dichotomous key is complete and names each species.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Câu hỏi nào cũng dùng được.”** Không. “Đẹp hay xấu?” tuỳ cảm nhận mỗi người. “Biết bơi hay sống lâu?” ghép hai đặc điểm không đối lập. Mỗi câu chỉ hỏi một đặc điểm: có hay không có.',
            '**“Any question will do.”** No. “Pretty or ugly?” is a matter of opinion. “Swims, or lives long?” joins two features that are not opposites. Each question asks about one feature: has it or not.') },
          { type: 'check', question: { id: 'c-split', type: 'mcq',
            figure: { svg: picCarpWorm, alt: q('Con cá chép vàng nằm ngang, mình phủ nhiều mảnh nhỏ xếp lớp, có vây và đuôi. Bên phải là con giun đất hồng, thân trần gồm nhiều đốt.', 'A golden carp side on, its body covered in small overlapping plates, with fins and a tail. On the right, a pink earthworm with a bare body made of many rings.') },
            prompt: q('Quan sát hình cá chép và giun đất. Câu hỏi nào tách được hai con vật này thành hai nhánh?', 'Look at the picture of the carp and the earthworm. Which question splits these two animals into two branches?'),
            options: [
              { text: q('Có vảy hay không có vảy?', 'Has scales or has no scales?'), correct: true,
                feedback: q('Đúng. Mình cá chép phủ vảy, giun đất da trần và ướt, nên mỗi nhánh có một con.', 'Right. The carp is covered in scales and the earthworm has bare, moist skin, so each branch gets one.') },
              { text: q('Sống lâu hay sống ngắn?', 'Lives long or lives briefly?'),
                feedback: q('Bao nhiêu năm thì gọi là lâu? Mỗi bạn có trả lời giống nhau không?', 'How many years is long? Would everyone give the same answer?') },
              { text: q('Có chân hay không có chân?', 'Has legs or has no legs?'),
                feedback: q('Con trả lời câu này cho từng con vật trong hình. Chúng có rẽ sang hai nhánh không?', 'Answer this for each animal in the picture. Do they go down different branches?') }
            ],
            explain: q('Câu hỏi tốt chia nhóm thành hai phần, mỗi phần có ít nhất một con, theo một đặc điểm ai nhìn cũng thấy.', 'A good question splits the group into two parts, each with at least one animal, using a feature anyone can see.') } },
          { type: 'callout', kind: 'model', text: q('Năm giới là cách xếp nhiều nhà khoa học dùng, do R.H. Whittaker đề xuất năm 1969. Trước đó người ta chỉ chia hai giới: Thực vật và Động vật. Nay có nhà khoa học còn chia theo ba lãnh giới.',
            'Five kingdoms is a system many scientists use, proposed by R.H. Whittaker in 1969. Before that, people used only two: plants and animals. Today some scientists use three domains instead.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ “Phân loại sinh vật” có bốn ô: bảy đơn vị phân loại từ lớn đến nhỏ; năm giới, có giới Nấm; khoá lưỡng phân với câu “Có cánh?” tách chim và cá; tên khoa học Panthera leo của sư tử.',
            'Map “Classifying living things” with four boxes: seven ranks from large to small; five kingdoms, Fungi included; a dichotomous key where “Wings?” splits a bird from a fish; the lion\'s scientific name, Panthera leo.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picSorted, alt: q('Mười sinh vật xếp vào ba nhóm Nấm, Thực vật, Động vật.', 'Ten living things sorted into Fungi, Plants and Animals.'),
            text: q('Phân loại: xếp sinh vật có đặc điểm chung vào cùng nhóm.', 'Classifying: put living things with shared features together.') },
          { svg: picRanks, alt: q('Bảy hộp lồng nhau từ giới đến loài, trong cùng là sư tử.', 'Seven nested boxes from kingdom to species, with the lion inside.'),
            text: q('Giới, ngành, lớp, bộ, họ, chi (giống), loài: từ lớn đến nhỏ.', 'Kingdom, phylum, class, order, family, genus, species: largest to smallest.') },
          { svg: picFive, alt: q('Năm giới: Khởi sinh, Nguyên sinh, Nấm, Thực vật, Động vật.', 'Five kingdoms: Monera, Protista, Fungi, Plantae, Animalia.'),
            text: q('Năm giới: Khởi sinh, Nguyên sinh, Nấm, Thực vật, Động vật.', 'Five kingdoms: Monera, Protista, Fungi, Plantae, Animalia.') },
          { svg: picSci, alt: q('Mặt sư tử và tên địa phương “sư tử”. Tên Panthera leo: Panthera là chi, viết hoa chữ đầu; leo là loài, viết thường.', 'A lion\'s face and its local name, lion. The name Panthera leo: Panthera is the genus, starting with a capital; leo is the species, in lower case.'),
            text: q('Tên khoa học: tên giống (chi) rồi tên loài.', 'Scientific name: genus, then species.') },
          { svg: picKey, alt: KEY_ALT,
            text: q('Khoá lưỡng phân: mỗi bước tách hai nhóm bằng một đặc điểm đối lập.', 'Dichotomous key: each step splits in two by one opposite feature.') }
        ],
        links: [
          { lesson: 'b6-cells', note: q('Phân biệt tế bào nhân sơ và nhân thực ở bài Tế bào giúp tách giới Khởi sinh khỏi bốn giới sinh vật còn lại.', 'Telling prokaryotic from eukaryotic cells in the Cells lesson separates Monera from the other four kingdoms.') },
          { lesson: 's3-animal-parts', note: q('Đặc điểm bên ngoài của động vật (chân, cánh, lông, vảy) là cơ sở để lập khoá lưỡng phân.', 'External animal traits (legs, wings, feathers, scales) are the basis for building a dichotomous key.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Mỗi nhóm dưới đây đều có sói xám và nằm trong một nhóm lớn hơn. Xếp từ nhóm nhiều loài nhất đến ít loài nhất.', 'Every group below includes the grey wolf and sits inside a bigger one. Order them from most species to fewest.'),
            items: [
              { text: q('Các con có dây sống: cá, ếch, chim, thú…', 'Animals of the chordate phylum: fish, frogs, birds, mammals…') }, { text: q('Các con thú: voi, dơi, gấu…', 'Mammals: elephants, bats, bears…') }, { text: q('Các thú trong bộ Ăn thịt: gấu, mèo, chó…', 'Mammals in the order Carnivora: bears, cats, dogs…') },
              { text: q('Các con họ Chó: cáo, chó rừng, sói…', 'The dog family: foxes, jackals, wolves…') }, { text: q('Các con giống Canis: chó rừng, sói', 'The genus Canis: jackals, wolves') }, { text: q('Riêng loài sói xám', 'Grey wolves only') }
            ],
            wrongFeedback: q('Với hai nhóm bất kì, con hỏi: mọi con trong nhóm này có nằm trong nhóm kia không?', 'For any two groups, ask: is every animal in this group also in that one?'),
            explain: q('Nhóm nào chứa trọn nhóm kia thì nhiều loài hơn. Đi từ ngành tới loài, số loài ít dần.', 'A group that holds all of another has more species. From phylum down to species, the number shrinks.') },

          { id: 'p-kingdom', type: 'classify', kind: 'explain',
            prompt: q('Xếp mỗi sinh vật vào đúng giới.', 'Put each living thing in the right kingdom.'),
            buckets: [ { id: 'fungi', label: q('Giới Nấm', 'Fungi') }, { id: 'plantae', label: q('Giới Thực vật', 'Plantae') }, { id: 'animalia', label: q('Giới Động vật', 'Animalia') } ],
            items: [
              { text: q('nấm rơm', 'straw mushroom'), bucket: 'fungi', feedback: q('Nấm rơm không có diệp lục, sống nhờ rơm mục, thuộc giới Nấm.', 'The straw mushroom has no chlorophyll and feeds on rotting straw: kingdom Fungi.') },
              { text: q('nấm men làm bánh mì', 'baker\'s yeast'), bucket: 'fungi', feedback: q('Nấm men là nấm đơn bào. Giới Nấm có cả loài đơn bào lẫn đa bào.', 'Yeast is a single-celled fungus. Fungi can be single-celled or many-celled.') },
              { text: q('mốc xanh trên bánh mì cũ', 'green mould on old bread'), bucket: 'fungi', feedback: q('Mốc là nấm. Nó lấy chất dinh dưỡng từ bánh mì chứ không tự làm ra.', 'Mould is a fungus. It takes food from the bread instead of making its own.') },
              { text: q('cây rêu', 'moss'), bucket: 'plantae', feedback: q('Rêu có màu xanh lục, tự quang hợp, là thực vật.', 'Moss is green and makes its own food: a plant.') },
              { text: q('cây lúa', 'rice plant'), bucket: 'plantae', feedback: q('Cây lúa là thực vật đa bào, tự làm ra chất dinh dưỡng nhờ ánh sáng.', 'Rice is a many-celled plant that makes its own food using light.') },
              { text: q('con ốc sên', 'snail'), bucket: 'animalia', feedback: q('Ốc sên tự di chuyển và ăn lá cây, là động vật.', 'A snail moves by itself and eats leaves: an animal.') },
              { text: q('con giun đất', 'earthworm'), bucket: 'animalia', feedback: q('Giun đất là động vật đa bào, ăn chất mùn trong đất.', 'An earthworm is a many-celled animal that eats bits of rotting matter in soil.') }
            ],
            explain: q('Nấm không tự làm ra chất dinh dưỡng như cây, nên nấm ở giới riêng.', 'Fungi cannot make their own food like plants, so they have their own kingdom.') },

          { id: 'p-bacteria', type: 'mcq', kind: 'connect',
            figure: {
              svg: picCyano,
              alt: q('Chuỗi bốn tế bào màu xanh dưới ánh nắng, bên trong không có màng nhân.', 'A chain of four green cells in sunlight, with no nuclear membrane inside.')
            },
            prompt: q('Vi khuẩn lam có màu xanh và tự quang hợp như cây, nhưng tế bào của nó không có màng nhân. Xếp nó vào giới nào?', 'Cyanobacteria are green and photosynthesise like plants, but their cells have no nuclear membrane. Which kingdom do they go in?'),
            options: [
              { text: q('Giới Khởi sinh', 'Kingdom Monera'), correct: true,
                feedback: q('Đúng. Có hay không có màng nhân là dấu hiệu tách giới này ra trước; màu xanh và quang hợp chưa đủ.', 'Right. Having no nuclear membrane sets this kingdom apart first; being green and photosynthesising is not enough.') },
              { text: q('Giới Nguyên sinh', 'Kingdom Protista'),
                feedback: q('Nhiều loài giới này cũng đơn bào, có loài màu xanh. Nhưng tế bào của chúng là nhân sơ hay nhân thực?', 'Many of these are single-celled too, and some are green. But are their cells prokaryotic or eukaryotic?') },
              { text: q('Giới Thực vật', 'Kingdom Plantae'),
                feedback: q('Quang hợp giống cây thật. Con so nhân của tế bào lá với tế bào này.', 'It does photosynthesise like a plant. Compare the nucleus of a leaf cell with this cell.') }
            ],
            explain: q('Khi hai dấu hiệu trái nhau, nhìn cấu tạo tế bào trước. Tên "tảo lam" hay gặp cũng là vi khuẩn này, không phải tảo thật.', 'When two clues disagree, look at the cell structure first. "Blue-green algae" is another name for these bacteria; they are not true algae.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Bạn Nam viết tên khoa học của cây lúa là “oryza Sativa”. Nam viết sai ở đâu?', 'Nam writes the scientific name of rice as “oryza Sativa”. What is wrong?'),
            options: [
              { text: q('Đảo viết hoa: phải là “Oryza sativa”', 'Swapped case: write “Oryza sativa”'), correct: true,
                feedback: q('Đúng. Phần đầu là tên chi, phần sau là tên loài, mỗi phần có quy tắc viết riêng.', 'Right. The first part is the genus and the second the species, each with its own writing rule.') },
              { text: q('Không sai, viết hoa tuỳ ý mỗi người', 'Not wrong: capitals are up to you'), feedback: q('Tên khoa học có quy tắc thống nhất toàn cầu, không thể viết hoa tuỳ ý.', 'Scientific names follow one global rule, so capitalisation is never a free choice.') },
              { text: q('Thiếu tên địa phương “lúa” ở phía sau', 'Missing the local name “rice” at the end'),
                feedback: q('Tên khoa học có mấy phần? Tên địa phương có phải một phần không?', 'How many parts does a scientific name have? Is the local name one of them?') }
            ],
            explain: q('Tên khoa học viết nghiêng theo hai quy tắc: (1) tên giống (chi) viết hoa chữ đầu, (2) tên loài viết thường hoàn toàn.', 'Scientific names are italicised with two rules: (1) capitalise the genus initial, (2) write the species all in lower case.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Thêm con chuồn chuồn (6 chân, 4 cánh, không có lông vũ) vào khoá 6 con vật. Đi theo khoá, chuồn chuồn đến ô nào?', 'Add a dragonfly (6 legs, 4 wings, no feathers) to the key for 6 animals. Following the key, where does it end up?'),
            figure: { svg: picKey, alt: KEY_ALT },
            options: [
              { text: q('Ô bướm, cần thêm câu hỏi tách tiếp', 'Butterfly box; needs a new split'), correct: true, feedback: q('Đúng. Có chân, có cánh, không lông vũ thì tới ô bướm. Cần thêm một câu để tách chuồn chuồn với bướm.', 'Right. Legs, wings, no feathers leads to the butterfly. One more question is needed to split the dragonfly from the butterfly.') },
              { text: q('Ô chim, vì cả hai đều có cánh', 'Bird box; both animals have wings'), feedback: q('Sau câu “Có cánh?” còn câu “Có lông vũ?”. Chuồn chuồn không có lông vũ.', 'After “Wings?” comes “Feathers?”. A dragonfly has no feathers.') },
              { text: q('Ô ếch, vì đều không có lông mao', 'Frog box; neither animal has fur'), feedback: q('Câu “Có lông mao?” chỉ dành cho nhánh không có cánh. Chuồn chuồn có cánh.', '“Fur?” is only asked on the branch without wings. A dragonfly has wings.') }
            ],
            explain: q('Khoá chỉ đúng cho nhóm sinh vật đã lập. Thêm một loài mới thì phải thêm câu hỏi.', 'A key only works for the group it was built for. A new species needs a new question.') },

          { id: 'p-split', type: 'mcq', kind: 'explain',
            prompt: q('Quan sát ảnh mèo và ếch. Câu hỏi nào tách được hai con vật này thành hai nhánh riêng?', 'Look at the cat and frog photo. Which question splits these two animals into separate branches?'),
            options: [
              { text: q('Có đuôi hay không có đuôi?', 'Has a tail or has no tail?'), correct: true,
                feedback: q('Đúng. Mèo có đuôi, ếch trưởng thành không có, nên mỗi nhánh một con.', 'Right. The cat has a tail and an adult frog has none, so each branch gets one animal.') },
              { text: q('Có 4 chân hay không có 4 chân?', 'Has 4 legs or not 4 legs?'),
                feedback: q('Con đếm chân của từng con trong ảnh. Chúng có rẽ sang hai nhánh không?', 'Count the legs of each animal in the photo. Do they take different branches?') },
              { text: q('Có xương sống hay không có?', 'Has a backbone or has none?'),
                feedback: q('Mèo và ếch đều có xương ở lưng. Câu này có tách được không?', 'Both the cat and the frog have bones along the back. Does this split them?') }
            ],
            explain: q('Câu hỏi tốt: một đặc điểm đối lập ai nhìn cũng thấy, chia nhóm thành hai nhánh đều có sinh vật.', 'A good question uses one observable opposite feature and puts at least one animal on each branch.') },

          { id: 'p-related', type: 'mcq', kind: 'explain',
            prompt: q('Sư tử (Panthera leo), hổ (Panthera tigris), mèo nhà (Felis catus). Sư tử gần với con nào hơn?', 'Lion (Panthera leo), tiger (Panthera tigris), house cat (Felis catus). Which is the lion closer to?'),
            options: [
              { text: q('Hổ, vì cùng giống Panthera', 'The tiger (same genus Panthera)'), correct: true, feedback: q('Đúng. Tên khoa học cho thấy ngay: sư tử và hổ chung tên giống Panthera.', 'Right. The names show it: the lion and tiger share the genus name Panthera.') },
              { text: q('Mèo nhà, vì cùng họ Felidae', 'The house cat (same family Felidae)'),
                feedback: q('Cả ba con đều cùng họ này. Con tìm tiếp một đơn vị nhỏ hơn họ trong tên khoa học.', 'All three share that family. Look in the scientific names for a rank smaller than family.') },
              { text: q('Gần cả hai con như nhau', 'Equally close to both animals'),
                feedback: q('Con so phần đầu của ba tên khoa học. Có tên nào giống nhau không?', 'Compare the first part of the three names. Are any of them the same?') }
            ],
            explain: q('Chung đơn vị phân loại càng nhỏ thì hai loài càng giống nhau.', 'The smaller the rank two species share, the more alike they are.') },

          { id: 'p-count', type: 'numeric', kind: 'compute',
            prompt: q('Lớp 6A lập khoá lưỡng phân cho 9 loài chim, mỗi loài một ô riêng. Các bạn đã viết 3 câu hỏi. Còn thiếu mấy câu hỏi nữa?', 'Class 6A is building a dichotomous key for 9 bird species, each in its own box. They have written 3 questions. How many more are needed?'),
            answer: 5, tolerance: 0,
            commonErrors: [
              { value: 6, feedback: q('Con lấy 9 trừ 3. Thử với khoá cho 2 loài: cần 2 câu hỏi hay ít hơn?', 'You took 3 from 9. Try a key for 2 species: does it need 2 questions, or fewer?') },
              { value: 3, feedback: q('Đó là số câu đã viết. Con tìm số câu của cả khoá trước.', 'That is how many are already written. First find how many the whole key needs.') }
            ],
            wrongFeedback: q('Vẽ thử khoá cho 2 loài, rồi 3 loài, rồi 4 loài. Mỗi lần đếm số câu hỏi, con thấy quy luật gì?', 'Sketch a key for 2 species, then 3, then 4. Count the questions each time. What rule do you see?'),
            explain: q('Mỗi câu hỏi thêm đúng một nhóm. Từ 1 nhóm lên 9 nhóm cần 8 câu, đã có 3 câu nên thiếu 5 câu.', 'Each question adds exactly one group. From 1 group to 9 takes 8 questions; 3 are done, so 5 are missing.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Phân loại có mặt cả ở chợ, trong vườn và trong bếp nhà con.', 'Classification is everywhere: at the market, in the garden and in your kitchen.'),
        figure: { svg: picKey, alt: KEY_ALT, caption: q('Khoá lưỡng phân cho 6 con vật.', 'A dichotomous key for 6 animals.') },
        questions: [
          { id: 'a-names', type: 'mcq', kind: 'real-world',
            figure: { svg: picSnakehead, alt: q('Một con cá thân dài màu nâu xám có vằn sẫm, vây lưng chạy dài, đuôi tròn. Phía trên ghi hai tên “cá quả” và “cá lóc”, phía dưới là dấu hỏi.', 'A long grey-brown fish with dark bars, a long fin along its back and a rounded tail. Above it are its two Vietnamese local names, below it a question mark.') },
            prompt: q('Miền Bắc gọi “cá quả”, miền Nam gọi “cá lóc”. Nhà khoa học khắp thế giới gọi loài cá này thế nào để khỏi nhầm?', 'This snakehead fish has one local name in northern Vietnam and another in the south. How do scientists everywhere name it to avoid mix-ups?'),
            options: [
              { text: q('Dùng chung một tên khoa học', 'Use one shared scientific name'), correct: true, feedback: q('Đúng. Loài cá này có tên khoa học Channa striata, nước nào cũng dùng tên đó.', 'Right. Its scientific name is Channa striata, and every country uses it.') },
              { text: q('Gọi “cá quả” vì quen ở miền Bắc', 'Use the northern name everywhere'), feedback: q('Tên địa phương nào cũng chỉ quen ở một vùng. Nhà khoa học cần một tên chung.', 'Any local name only works in one area. Scientists need one shared name.') },
              { text: q('Mỗi nước dùng một tên riêng', 'Each country picks a word'), feedback: q('Như vậy thì người nước này không biết người nước kia nói về loài nào.', 'Then people from different countries could not tell which species the others meant.') }
            ],
            explain: q('Mỗi loài có thể có nhiều tên địa phương nhưng chỉ có một tên khoa học.', 'A species may have many local names but only one scientific name.') },

          { id: 'a-walk', type: 'mcq', kind: 'real-world',
            prompt: q('Bình soi một con chim sẻ, đi theo khoá 6 con vật mà lại tới ô ếch. Bình trả lời sai ở câu hỏi nào đầu tiên?', 'Binh checks a sparrow with the 6-animal key but ends up at the frog box. Which question did Binh answer wrongly first?'),
            options: [
              { text: q('Câu “Có cánh?”', 'The question “Wings?”'), correct: true,
                feedback: q('Đúng. Bình trả lời "không" ở câu này nên rẽ khỏi nhánh của chim.', 'Right. Binh said "no" here and left the bird\'s branch.') },
              { text: q('Câu “Có chân?”', 'The question “Legs?”'),
                feedback: q('Con đi từ đầu khoá: ô ếch và ô chim cùng nằm ở nhánh nào của câu này?', 'Start at the top: on which branch of this question are the frog and the bird?') },
              { text: q('Câu “Có lông mao?”', 'The question “Fur?”'),
                feedback: q('Nếu đi đúng thì chim sẻ có gặp câu này không? Bình đã rẽ nhầm trước đó.', 'On the right path, would a sparrow ever meet this question? Binh went wrong earlier.') }
            ],
            explain: q('Khi khoá dẫn tới tên không khớp, lần ngược từng câu để tìm chỗ trả lời sai đầu tiên.', 'When a key leads to a name that does not fit, trace back question by question to the first wrong answer.') },

          { id: 'a-mushroom', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử trong một phòng tối, nấm hương trên khúc gỗ vẫn lớn, còn chậu rau thì héo dần. Nấm lấy chất dinh dưỡng từ đâu?', 'Suppose that in a dark room shiitake on a log keep growing while a pot of greens slowly wilts. Where do the mushrooms get their food?'),
            options: [
              { text: q('Từ khúc gỗ mà nấm mọc trên đó', 'From the log they are growing on'), correct: true,
                feedback: q('Đúng. Nấm hấp thụ chất có sẵn, không cần ánh sáng để làm ra chất dinh dưỡng như rau.', 'Right. Mushrooms absorb ready-made food; unlike greens they do not need light to make it.') },
              { text: q('Từ ánh sáng, như chậu rau xanh', 'From light, like the pot of greens'),
                feedback: q('Trong phòng tối, chậu rau đã ra sao? Nấm có như vậy không?', 'What happened to the greens in the dark? Did the mushrooms do the same?') },
              { text: q('Từ rễ hút khoáng, như chậu rau', 'From minerals through their roots'),
                feedback: q('Nấm không có rễ. Con nhìn xem nấm đang mọc trên vật gì.', 'Mushrooms have no roots. Look at what they are growing on.') }
            ],
            explain: q('Cách lấy chất dinh dưỡng là một lí do xếp nấm ngoài giới Thực vật. Không hái, không ăn nấm lạ ngoài tự nhiên.', 'How they feed is one reason fungi are not placed with plants. Never pick or eat unknown wild mushrooms.') }
        ],
        mission: q('Con lấy 6 đồ vật trong nhà (thìa, bút, cốc, sách…). Tự lập khoá lưỡng phân: mỗi bước một câu có hoặc không, đến khi mỗi nhóm còn một đồ vật. Vẽ sơ đồ ra giấy rồi nhờ bố mẹ thử đi theo khoá của con.',
          'Take 6 things at home (a spoon, a pen, a cup, a book…). Build a dichotomous key: one yes-or-no question at each step, until each group has one thing. Draw the chart on paper and ask a parent to follow your key.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'why-classify', front: q('Phân loại sinh vật giúp gì?', 'How does classifying living things help?'),
            back: q('Giúp tìm một loài nhanh hơn và thấy các nhóm sinh vật giống, khác nhau thế nào.', 'It makes a species quicker to find and shows how groups are alike or different.'),
            figure: { svg: picSorted, alt: q('Sinh vật xếp vào ba nhóm.', 'Living things sorted into three groups.') } },
          { id: 'ranks', front: q('Kể 7 đơn vị phân loại từ lớn đến nhỏ.', 'Name the 7 ranks from largest to smallest.'),
            back: q('Giới, ngành, lớp, bộ, họ, chi (giống), loài.', 'Kingdom, phylum, class, order, family, genus, species.'),
            figure: { svg: picRanks, alt: q('Bảy hộp lồng nhau từ giới đến loài.', 'Seven nested boxes from kingdom to species.') } },
          { id: 'genus-name', front: q('“Chi” và “giống” khác nhau không?', 'Do the two Vietnamese words for genus mean different ranks?'),
            back: q('Không. Cùng một đơn vị: ở thực vật gọi là chi, ở động vật gọi là giống.', 'No. Both mean the genus: one word is used for plants, the other for animals.') },
          { id: 'sci-name', front: q('Tên khoa học viết thế nào? Cho ví dụ.', 'How is a scientific name written? Give an example.'),
            back: q('Tên giống viết hoa chữ đầu, rồi tên loài viết thường, viết nghiêng: Panthera leo.', 'The genus with a capital letter, then the species in lower case, in italics: Panthera leo.') },
          { id: 'five-kingdoms', front: q('Năm giới là những giới nào?', 'What are the five kingdoms?'),
            back: q('Khởi sinh, Nguyên sinh, Nấm, Thực vật, Động vật.', 'Monera, Protista, Fungi, Plantae, Animalia.'),
            figure: { svg: picFive, alt: q('Năm giới sinh vật.', 'The five kingdoms.') } },
          { id: 'fungi-myth', front: q('Xếp nấm vào giới Thực vật có đúng không?', 'Is it right to place fungi in the plant kingdom?'),
            back: q('Không. Nấm thiếu diệp lục, phải hấp thụ chất hữu cơ có sẵn, nên được tách thành giới Nấm riêng.', 'No. Fungi lack chlorophyll and absorb ready-made organic matter, so they form their own kingdom, Fungi.') },
          { id: 'key-rule', front: q('Khoá lưỡng phân chia nhóm như thế nào?', 'How does a dichotomous key split a group?'),
            back: q('Mỗi bước tách một nhóm thành hai bằng một đặc điểm đối lập, đến khi mỗi nhóm còn một loài.', 'Each step splits a group in two by one opposite feature, until each group has one species.') },
          { id: 'big-small', front: q('Vì sao “to hay nhỏ?” không dùng được trong khoá?', 'Why can\'t “big or small?” be used in a key?'),
            back: q('Vì to hay nhỏ còn tuỳ so với con nào, mỗi người trả lời một kiểu.', 'Because big or small depends on what you compare with, so people answer differently.') },
          { id: 'animal-parts', front: q('Bộ phận con vật học ở lớp 3 giúp gì khi lập khoá?', 'How do the animal parts from grade 3 help build a key?'),
            back: q('Cánh, vây, chân, lông là đặc điểm dễ thấy, dùng làm câu hỏi có hoặc không.', 'Wings, fins, legs and fur are easy to see, so they make good yes-or-no questions.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("b6-classification", [
 {
  "q": "p-split",
  "img": "cat-and-frog",
  "h": 225,
  "alt": {
   "vi": "Con mèo mướp cam bốn chân, đuôi vằn cong lên, ngồi trên tảng đá. Cạnh nó là con ếch xanh bốn chân, không có đuôi.",
   "en": "A four-legged orange tabby cat with a striped tail curling up sits on a rock. Beside it is a green frog with four legs and no tail."
  }
 },
 {
  "q": "p-related",
  "img": "lion-tiger-housecat",
  "h": 225,
  "alt": {
   "vi": "Một con sư tử bờm vàng, một con hổ vằn cam và một con mèo nhà nhỏ ngồi cạnh nhau trên bãi cỏ xanh dưới nắng.",
   "en": "A golden lion, an orange striped tiger, and a small domestic tabby cat sitting side by side on sunny green grass."
  }
 },
 {
  "q": "a-mushroom",
  "img": "shiitake-at-vegetable-stall",
  "h": 225,
  "alt": {
   "vi": "Một rổ tre đan đựng đầy nấm hương tươi màu nâu đặt ngay cạnh các bó rau xanh tại một quầy rau ở chợ Việt Nam.",
   "en": "A woven bamboo basket of fresh brown shiitake mushrooms placed beside bundles of green leafy vegetables at a Vietnamese market stall."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
