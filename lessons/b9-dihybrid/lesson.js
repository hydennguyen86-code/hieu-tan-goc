/* Lesson: b9-dihybrid (lai hai cặp tính trạng, phân li độc lập, KHTN 9). Nâng cấp v2: đối chiếu Chương trình GDPT 2018 môn KHTN 9.
 * Sources, all read 2026-12-25:
 * - G. Mendel, Experiments in Plant Hybridization (1865), English text on MendelWeb, first experiment with two characters: 15 plants, 556 seeds,
 *   315 round yellow, 101 wrinkled yellow, 108 round green, 32 wrinkled green; the four sorts were often in one pod. http://www.mendelweb.org/Mendel.html
 *   School books may print 108 yellow wrinkled and 101 green round (the two middle numbers swapped). No question here depends on those two numbers.
 * - Four equal gametes of YyRr, 3/4 · 3/4 = 9/16, 9 : 3 : 3 : 1, genes close together on one chromosome are more often inherited together:
 *   OpenStax, Biology 2e, 12.3 Laws of Inheritance, https://openstax.org/books/biology-2e/pages/12-3-laws-of-inheritance
 * - Pea seed colour (gene I) and seed shape (gene R) are on different chromosomes: marker i on linkage group I in "A consensus linkage map for Pisum sativum",
 *   Pisum Genetics 30 (1998), https://pisum.bionet.nsc.ru/pg/30/1.htm ; R on chromosome V, https://www.mun.ca/biology/scarr/Pisum_linkage_map.html
 * Tomato and chilli crosses in the questions are invented ("giả sử"). */
(function (root) {
  'use strict';
  var KL = root.KL;
  var S = KL.svg, card = S.card, INK = '#0f172a', BLUE = '#1e3a8a', RED = '#b91c1c', GREY = '#64748b';

  function q(vi, en) { return { vi: vi, en: en }; }
  function opt(vi, en, fvi, fen, ok) { var o = { text: q(vi, en), feedback: q(fvi, fen) }; if (ok) o.correct = true; return o; }
  function item(vi, en, avi, aen, svg) { return { text: q(vi, en), alt: q(avi, aen), svg: svg }; }

  /* ---------- drawing parts ---------- */
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en || vi, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function arrow(x1, y1, x2, y2) { return S.arrow(x1, y1, x2, y2, GREY, 4); }
  function n1(v) { return Math.round(v * 10) / 10; }
  var NAME = { YR: ['Vàng, trơn', 'Yellow, round'], YW: ['Vàng, nhăn', 'Yellow, wrinkled'], GR: ['Xanh, trơn', 'Green, round'], GW: ['Xanh, nhăn', 'Green, wrinkled'] };
  function name(x, y, k, anchor) { return lab(x, y, NAME[k][0], NAME[k][1], INK, anchor); }
  /** A pea seed: round = smooth circle, wrinkled = wavy outline with folds. k = colour (Y, G) + shape (R, W). */
  function seed(x, y, r, k) {
    var c = k[0] === 'Y' ? ['#fde047', '#a16207'] : ['#4ade80', '#166534'], st = ' fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.5" stroke-linejoin="round"', s;
    if (k[1] === 'R') s = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"' + st + '/>';
    else {
      for (var i = 0, p = []; i < 48; i++) { var a = i * Math.PI / 24, w = r * (0.95 + 0.07 * Math.cos(8 * a)); p.push(n1(x + w * Math.cos(a)) + ',' + n1(y + w * Math.sin(a))); }
      s = '<polygon points="' + p.join(' ') + '"' + st + '/><path d="M' + n1(x - 0.5 * r) + ',' + n1(y - 0.2 * r) + ' q' + n1(0.25 * r) + ',' + n1(0.3 * r) + ' ' + n1(0.5 * r) + ',0 M' + x + ',' + n1(y + 0.35 * r) + ' q' + n1(0.25 * r) + ',' + n1(-0.3 * r) + ' ' + n1(0.5 * r) + ',0" fill="none" stroke="' + c[1] + '" stroke-width="2"/>';
    }
    return '<g class="seed" data-p="' + k + '">' + s + '</g>';
  }
  function pod(y) { return '<path class="pod" d="M148,' + y + ' Q176,' + (y - 42) + ' 268,' + (y - 42) + ' Q360,' + (y - 42) + ' 392,' + (y - 12) + ' Q372,' + (y + 42) + ' 268,' + (y + 42) + ' Q176,' + (y + 42) + ' 148,' + y + ' Z" fill="#dcfce7" stroke="#15803d" stroke-width="3.5"/>'; }
  function kindOf(g) { return (g.indexOf('A') >= 0 ? 'Y' : 'G') + (g.indexOf('B') >= 0 ? 'R' : 'W'); }
  /** One chromosome with its allele: gene A/a on the long pair, B/b on the short pair. */
  function rod(x, y, s) {
    var big = s === s.toUpperCase(), h = s.toUpperCase() === 'A' ? 52 : 36;
    return '<rect class="rod" data-a="' + s + '" x="' + (x - 15) + '" y="' + (y - h / 2) + '" width="30" height="' + h + '" rx="11" fill="' + (big ? '#bfdbfe' : '#fef3c7') + '" stroke="' + (big ? '#1d4ed8' : '#b45309') + '" stroke-width="2.5"/>' + lab(x, y + 8, s);
  }
  function gamete(x, y, g) { return '<g class="gamete" data-g="' + g + '"><circle cx="' + x + '" cy="' + y + '" r="45" fill="#ffffff" stroke="' + GREY + '" stroke-width="3"/>' + rod(x - 17, y, g[0]) + rod(x + 17, y, g[1]) + '</g>'; }
  function join2(a, b) { return [0, 1].map(function (i) { return [a[i], b[i]].sort().join(''); }).join(''); }   // capital letters sort first
  var G4 = ['AB', 'Ab', 'aB', 'ab'];

  /* ---------- figures ---------- */
  var figHook = card(lab(28, 58, 'P') + seed(116, 48, 24, 'YR') + lab(204, 56, '×') + seed(300, 48, 24, 'GW') + name(116, 100, 'YR') + name(300, 100, 'GW') +
    arrow(204, 128, 106, 180) + lab(28, 208, 'F₁') + seed(76, 200, 24, 'YR') + arrow(108, 200, 138, 200) + pod(200) +
    [204, 249, 294, 339].map(function (x) { return '<circle cx="' + x + '" cy="200" r="18" fill="#ffffff" stroke="' + GREY + '" stroke-width="2.5" stroke-dasharray="5 4"/>' + lab(x, 208, '?'); }).join(''), 256);

  var figF1 = card(lab(28, 58, 'P') + seed(116, 48, 24, 'YR') + lab(204, 56, '×') + seed(292, 48, 24, 'GW') + lab(116, 100, 'AABB', null, BLUE) + lab(292, 100, 'aabb', null, BLUE) +
    arrow(204, 112, 204, 142) + lab(28, 186, 'F₁') + [116, 174, 234, 292].map(function (x) { return seed(x, 178, 24, 'YR'); }).join('') + lab(204, 230, 'AaBb', null, BLUE), 246);

  var COUNTS = [['YR', 315], ['YW', 101], ['GR', 108], ['GW', 32]];
  var figCount = card(COUNTS.map(function (c, i) {
    var y = 16 + 56 * i, w = n1(0.29 * c[1]);
    return seed(32, y + 20, 17, c[0]) + name(60, y + 22, c[0], 'start') + '<rect class="bar" data-n="' + c[1] + '" x="248" y="' + (y + 4) + '" width="' + w + '" height="30" fill="' + (c[0][0] === 'Y' ? '#fde047' : '#4ade80') + '" stroke="#475569" stroke-width="2"/>' + lab(n1(248 + w + 10), y + 27, String(c[1]), null, INK, 'start');
  }).join(''), 242);

  /** A strip cut in two parts to scale (360 wide), a seed in each part, the counts below. */
  function strip(y, a, b, title) {
    var w = n1(360 * a[1] / (a[1] + b[1]));
    function part(x, z, k) { return '<rect class="part" data-n="' + k[1] + '" x="' + x + '" y="' + y + '" width="' + z + '" height="46" fill="' + k[4] + '" stroke="#475569" stroke-width="2"/>'; }
    return part(20, w, a) + part(n1(20 + w), n1(360 - w), b) + seed(n1(20 + w / 2), y + 23, 16, a[0]) + seed(n1(200 + w / 2), y + 23, 16, b[0]) +
      lab(20, y + 74, a[1] + ' ' + a[2], a[1] + ' ' + a[3], INK, 'start') + lab(380, y + 74, b[1] + ' ' + b[2], b[1] + ' ' + b[3], INK, 'end') + (title ? lab(200, y + 74, title[0], title[1], BLUE) : '');
  }
  var figSingle = card(strip(16, ['YR', 416, 'vàng', 'yellow', '#fef9c3'], ['GR', 140, 'xanh', 'green', '#dcfce7']) + strip(134, ['YR', 423, 'trơn', 'round', '#e0f2fe'], ['YW', 133, 'nhăn', 'wrinkled', '#fae8ff']), 246);
  var figWithin = card(strip(16, ['YR', 315, 'trơn', 'round', '#fef9c3'], ['YW', 101, 'nhăn', 'wrinkled', '#fef9c3'], ['Hạt vàng', 'Yellow']) + strip(134, ['GR', 108, 'trơn', 'round', '#dcfce7'], ['GW', 32, 'nhăn', 'wrinkled', '#dcfce7'], ['Hạt xanh', 'Green']), 246);

  /** The area model: 4 columns (3 yellow, 1 green) by 4 rows (3 round, 1 wrinkled). */
  function area(x, y, c, hit) {
    for (var s = '', i = 0; i < 4; i++) for (var j = 0; j < 4; j++) s += '<rect class="unit' + (hit && i < 3 && j < 3 ? ' hit' : '') + '" x="' + (x + c * j) + '" y="' + (y + c * i) + '" width="' + c + '" height="' + c + '" fill="' + (j < 3 ? '#fef08a' : '#bbf7d0') + '" stroke="#94a3b8" stroke-width="1.5"/>';
    return s;
  }
  function frame(x, y, w, h, color) { return '<rect class="frame" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="none" stroke="' + color + '" stroke-width="4"/>'; }
  var figArea = card(lab(224, 32, '3/4 vàng', '3/4 yellow') + area(140, 66, 56, true) + frame(140, 66, 168, 168, RED) + lab(68, 146, '3/4 trơn', '3/4 round') +
    [[168, 94], [224, 94], [280, 94], [168, 150], [224, 150], [280, 150], [168, 206], [224, 206], [280, 206]].map(function (p) { return seed(p[0], p[1], 15, 'YR'); }).join(''), 306);
  var figAll = card(area(56, 14, 72) + frame(56, 14, 216, 216, INK) + frame(272, 14, 72, 216, INK) + frame(56, 230, 216, 72, INK) + frame(272, 230, 72, 72, INK) +
    [[164, 92, 26, 'YR', '9/16', 152], [308, 92, 20, 'GR', '3/16', 142], [116, 266, 20, 'YW', '3/16', 0], [308, 252, 13, 'GW', '1/16', 292]].map(function (a) {
      return seed(a[0], a[1], a[2], a[3]) + '<rect x="' + (a[5] ? a[0] - 35 : 160) + '" y="' + (a[5] ? a[5] - 23 : 251) + '" width="70" height="32" fill="' + (a[3][0] === 'Y' ? '#fef08a' : '#bbf7d0') + '"/>' + lab(a[5] ? a[0] : 195, a[5] || 274, a[4]);
    }).join(''), 316);

  /** Two equally likely ways for the pairs to separate: which of B, b goes up with A does not depend on A. */
  function way(x, up, down) {
    return '<rect x="' + (x - 62) + '" y="14" width="124" height="150" rx="34" fill="#ffffff" stroke="' + GREY + '" stroke-width="3"/><path d="M' + (x - 54) + ',89 h108" stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="7 5"/>' +
      rod(x - 22, 52, up[0]) + rod(x + 22, 52, up[1]) + rod(x - 22, 126, down[0]) + rod(x + 22, 126, down[1]) + arrow(x - 48, 170, x - 48, 192) + arrow(x + 48, 170, x + 48, 192) + gamete(x - 48, 242, up) + gamete(x + 48, 242, down);
  }
  var figGametes = card(way(102, 'AB', 'ab') + way(298, 'Ab', 'aB'), 300);

  function square() {
    var s = '';
    G4.forEach(function (g, j) { s += lab(103 + 82 * j, 34, g, null, BLUE) + lab(34, 74 + 42 * j, g, null, BLUE); });
    G4.forEach(function (a, i) { G4.forEach(function (b, j) {
      var g = join2(a, b), k = kindOf(g), f = { YR: ['#fef08a', '#a16207', ''], YW: ['#fed7aa', '#c2410c', ''], GR: ['#bbf7d0', '#15803d', ''], GW: ['#bae6fd', '#0369a1', ''] }[k];
      s += '<rect class="box" data-p="' + k + '" x="' + (62 + 82 * j) + '" y="' + (46 + 42 * i) + '" width="82" height="42" fill="' + f[0] + '" stroke="' + f[1] + '" stroke-width="2"/>' + lab(103 + 82 * j, 74 + 42 * i, g);
    }); });
    return s;
  }
  var figSquare = card(square(), 228);

  var figTest = card(lab(200, 36, 'AaBb × aabb', null, BLUE) + G4.map(function (g, i) {
    var x = 56 + 96 * i, z = join2(g, 'ab');
    return lab(x, 78, g) + lab(x, 110, '+ ab', null, GREY) + arrow(x, 122, x, 146) + seed(x, 174, 21, kindOf(z)) + lab(x, 226, z);
  }).join(''), 244);

  var figNew = card(lab(28, 56, 'P') + seed(112, 48, 24, 'YR') + seed(292, 48, 24, 'GW') + name(112, 100, 'YR') + name(292, 100, 'GW') +
    arrow(112, 134, 112, 180) + arrow(272, 134, 142, 186) + arrow(132, 134, 262, 186) + arrow(292, 134, 292, 180) + lab(28, 220, 'F₂') + seed(112, 212, 24, 'YW') + seed(292, 212, 24, 'GR') + name(112, 264, 'YW') + name(292, 264, 'GR'), 302);

  var figDouble = card(lab(60, 40, '1 cặp', '1 pair') + lab(60, 112, '2 cặp', '2 pairs') + lab(180, 40, 'A') + lab(320, 40, 'a') +
    [[180, 145, 'AB'], [180, 215, 'Ab'], [320, 285, 'aB'], [320, 355, 'ab']].map(function (a) { return '<path class="branch" d="M' + a[0] + ',50 L' + a[1] + ',88" stroke="' + GREY + '" stroke-width="3"/>' + lab(a[1], 112, a[2], null, BLUE); }).join('') +
    pod(190) + ['YR', 'GR', 'YW', 'GW'].map(function (k, i) { return seed(204 + 45 * i, 190, 18, k); }).join(''), 250);

  var figSummary = card(lab(28, 44, 'P') + lab(116, 44, 'AABB', null, BLUE) + lab(204, 44, '×') + lab(292, 44, 'aabb', null, BLUE) + arrow(204, 56, 204, 82) + lab(28, 112, 'F₁') + lab(204, 112, 'AaBb', null, BLUE) +
    G4.map(function (g, i) { return arrow(204, 122, 76 + 86 * i, 148) + lab(76 + 86 * i, 174, g); }).join('') + arrow(204, 184, 204, 208) + lab(28, 246, 'F₂') +
    ['YR', 'YW', 'GR', 'GW'].map(function (k, i) { return seed(76 + 86 * i, 238, 20, k) + lab(76 + 86 * i, 290, String([9, 3, 3, 1][i])) + (i ? lab(33 + 86 * i, 289, ':') : ''); }).join(''), 308);

  /* questions */
  var figPairs = card('<rect x="14" y="14" width="180" height="100" rx="12" fill="#fef9c3" stroke="#a16207" stroke-width="2.5"/>' + lab(104, 42, 'Màu', 'Colour') + lab(104, 98, 'Aa × Aa') +
    '<rect x="206" y="14" width="180" height="100" rx="12" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>' + lab(296, 42, 'Dạng', 'Shape') + lab(296, 98, 'Bb × bb') + arrow(104, 120, 104, 146) + arrow(296, 120, 296, 146) +
    '<rect x="40" y="156" width="320" height="50" rx="12" fill="#ffffff" stroke="' + GREY + '" stroke-width="2.5" stroke-dasharray="7 5"/>' + lab(200, 189, '? : ? : ? : ?'), 222);

  function plant(x, y, tall) {
    var h = tall ? 62 : 32, s = '<g class="plant" data-tall="' + (tall ? 1 : 0) + '"><path d="M' + x + ',' + y + ' v' + -h + '" stroke="#15803d" stroke-width="5" stroke-linecap="round"/>';
    for (var i = 1; i <= (tall ? 3 : 2); i++) s += '<path d="M' + x + ',' + (y - 17 * i + 6) + ' q-8,-14 -20,-10 q4,12 20,10 q8,-14 20,-10 q-4,12 -20,10" fill="#4ade80" stroke="#15803d" stroke-width="2"/>';
    return s + '<path d="M' + (x - 22) + ',' + y + ' h44" stroke="#92400e" stroke-width="5"/></g>';
  }
  var figLines = card([['Giống 1', 'Line 1', 'cao, kháng bệnh', 'tall, resists disease', 1], ['Giống 2', 'Line 2', 'lùn, dễ bệnh', 'dwarf, gets ill easily', 0], ['Giống 3', 'Line 3', 'cao, dễ bệnh', 'tall, gets ill easily', 1]].map(function (r, i) {
    var y = 88 + 94 * i;
    return plant(48, y, r[4]) + lab(92, y - 54, r[0], r[1], BLUE, 'start') + lab(380, y - 24, r[2], r[3], INK, 'end') + (i < 2 ? '<path d="M14,' + (y + 13) + ' H386" stroke="#cbd5e1" stroke-width="2"/>' : '');
  }).join(''), 296);

  KL.registerLesson({
    id: 'b9-dihybrid',
    version: 2,
    minutes: 25,
    summary: q('Lai hai giống đậu khác nhau cả màu hạt lẫn dạng hạt, đời F₂ có những kiểu hạt mới. Con tìm hiểu vì sao và tính tỉ lệ từng kiểu.', 'Cross two peas that differ in seed colour and in seed shape, and new kinds of seed appear in F₂. Find out why, and work out the share of each kind.'),
    terms: [
      { vi: 'phân li độc lập', en: 'independent assortment' },
      { vi: 'biến dị tổ hợp', en: 'recombinant variation' },
      { vi: 'bảng tổ hợp giao tử', en: 'Punnett square' },
      { vi: 'lai phân tích', en: 'testcross' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Các quy luật di truyền của Mendel', en: 'Mendel laws' }, url: 'https://www.youtube.com/watch?v=yaeSvElLOMk' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Lai hai cặp tính trạng', en: 'Dihybrid cross' }, url: 'https://www.youtube.com/watch?v=i5-3UuPYMdA' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Phân li độc lập', en: 'Independent assortment' }, url: 'https://www.youtube.com/watch?v=JnDNZo7qKvc' },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: { vi: 'Bảng Punnett 4×4 và phân li độc lập (tiếng Anh)', en: 'Dihybrid cross and law of independent assortment' },
        url: 'https://www.youtube.com/results?search_query=dihybrid+cross+Punnett+square+law+of+independent+assortment'
      },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: { vi: 'Thí nghiệm đậu hà lan 9 : 3 : 3 : 1 (tiếng Anh)', en: 'Mendel dihybrid cross 9:3:3:1 pea plants' },
        url: 'https://www.youtube.com/results?search_query=Mendel+dihybrid+cross+9+3+3+1+pea+plants'
      }
    ],
    steps: {
      hook: {
        scenario: q('Mendel lai đậu hạt vàng, trơn với đậu hạt xanh, nhăn, cả hai đều thuần chủng. F₁ chỉ có hạt vàng, trơn. Ông gieo hạt F₁ rồi để cây tự thụ phấn.',
          'Mendel crossed peas with yellow, round seeds and peas with green, wrinkled seeds. Both were purebred. F₁ had only yellow, round seeds. He sowed them and let the plants self-pollinate.'),
        prompt: q('Tách một quả đậu trên cây F₁, con có thể gặp những hạt nào?', 'You open a pod from an F₁ plant. Which seeds might you find?'),
        figure: { svg: figHook, alt: q('Hạt vàng, trơn lai với hạt xanh, nhăn cho F₁ vàng, trơn. Quả trên cây F₁ có bốn hạt chưa biết.', 'Yellow, round crossed with green, wrinkled gives yellow, round F₁. A pod on the F₁ plant holds four unknown seeds.') },
        options: [
          { text: q('Có cả hạt vàng, nhăn và hạt xanh, trơn', 'Even yellow, wrinkled and green, round ones') },
          { text: q('Chỉ có hạt vàng, trơn và hạt xanh, nhăn', 'Only yellow, round and green, wrinkled ones') },
          { text: q('Chỉ có hạt vàng, trơn như F₁', 'Only yellow, round ones like F₁') }
        ],
        answer: 0,
        reveal: q('Cả bốn kiểu hạt đều có thể gặp, có khi ngay trong một quả. Màu hạt và dạng hạt không đi thành cặp cố định, nên có những hạt không giống hạt nào đã đem lai.',
          'All four kinds of seed are possible, sometimes in a single pod. Colour and shape are not tied together, so some seeds look like neither of the two parents.')
      },

      explore: {
        intro: q('A cho hạt vàng, a cho hạt xanh, B cho hạt trơn, b cho hạt nhăn. Con đoán trước, rồi hình mới hiện kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'A gives yellow, a gives green, B gives round, b gives wrinkled. Guess first, then the picture shows the result. Only your first guess counts.'),
        widget: 'b9-dihybrid/punnett-4x4',
        tasks: [
          { id: 'b9dh-t1', auto: true, text: q('Ở trò “Giao tử”, con đoán đúng ngay lần đầu ở 4 câu.', 'In “Gametes”, get 4 questions right on your first guess.') },
          { id: 'b9dh-t2', auto: true, text: q('Ở trò “Đếm ô”, con đoán đúng ngay lần đầu ở 4 câu.', 'In “Count boxes”, get 4 questions right on your first guess.') },
          { id: 'b9dh-t3', text: q('Ở trò “Tô bảng”, con chọn đủ các ô vàng, nhăn rồi các ô xanh, trơn. Bấm Kiểm tra, khi bảng báo đủ cả hai kiểu thì con đánh dấu.',
            'In “Colour the table”, choose all yellow, wrinkled boxes, then all green, round ones. Press Check. When both kinds are complete, tick this task.') }
        ]
      },

      why: {
        blocks: [
          { type: 'chain', items: [
            item('F₁ chỉ có hạt vàng, trơn. Vậy vàng trội hơn xanh, trơn trội hơn nhăn. F₁ mang cả bốn allele, viết là AaBb.', 'F₁ has only yellow, round seeds. So yellow is dominant over green, and round over wrinkled. F₁ carries all four alleles, AaBb.',
              'AABB lai với aabb cho F₁ toàn hạt vàng, trơn, kiểu gene AaBb.', 'AABB crossed with aabb gives only yellow, round F₁ seeds, genotype AaBb.', figF1),
            item('Mendel để 15 cây F₁ tự thụ phấn và đếm được 556 hạt F₂. Hạt có bốn kiểu, nhiều ít rất khác nhau.', 'Mendel let 15 F₁ plants self-pollinate and counted 556 F₂ seeds. There were four kinds, in very different numbers.',
              'Bốn thanh dài theo số hạt: 315 vàng trơn, 101 vàng nhăn, 108 xanh trơn, 32 xanh nhăn.', 'Four bars to scale: 315 yellow round, 101 yellow wrinkled, 108 green round, 32 green wrinkled.', figCount)
          ] },
          { type: 'callout', kind: 'tip', text: q('Sách học của con có thể ghi 108 hạt vàng, nhăn và 101 hạt xanh, trơn. Bài báo gốc của Mendel ghi 101 vàng, nhăn và 108 xanh, trơn.',
            'Your school book may say 108 yellow, wrinkled and 101 green, round. Mendel’s own paper says 101 yellow, wrinkled and 108 green, round.') },
          { type: 'chain', items: [
            item('Đếm riêng màu, rồi đếm riêng dạng. Lần nào cũng gần 3 trội : 1 lặn, như lai một cặp tính trạng.', 'Count colour alone, then shape alone. Each time it is close to 3 dominant : 1 recessive, as in a cross with one trait.',
              'Hai dải chia theo số hạt: 416 vàng và 140 xanh; 423 trơn và 133 nhăn.', 'Two strips cut to scale: 416 yellow and 140 green; 423 round and 133 wrinkled.', figSingle),
            item('Chỉ nhìn hạt vàng, cứ khoảng 3 trơn có 1 nhăn. Chỉ nhìn hạt xanh cũng vậy. Biết màu không giúp đoán dạng hạt.', 'Look only at yellow seeds: about 3 round to 1 wrinkled. Green seeds are the same. Knowing the colour does not help you guess the shape.',
              'Nhóm hạt vàng và nhóm hạt xanh đều chia thành phần trơn lớn và phần nhăn nhỏ theo cùng tỉ lệ.', 'The yellow group and the green group are both cut into a large round part and a small wrinkled part, in the same ratio.', figWithin)
          ] },
          { type: 'chain', items: [
            item('3/4 số hạt là vàng, trong đó 3/4 lại là hạt trơn. Vậy hạt vàng, trơn chiếm 3/4 · 3/4 = 9/16.', '3/4 of the seeds are yellow. Of those, 3/4 are round. So yellow, round seeds make up 3/4 · 3/4 = 9/16.',
              'Hình vuông chia 16 ô. Ba cột vàng và ba hàng trơn chung nhau 9 ô.', 'A square of 16 cells. Three yellow columns and three round rows share 9 cells.', figArea),
            item('Các kiểu kia cũng nhân như vậy, được 3/16, 3/16 và 1/16. Viết gọn thành tỉ lệ 9 : 3 : 3 : 1.', 'Multiply the same way for the other kinds: 3/16, 3/16 and 1/16. In short, the ratio is 9 : 3 : 3 : 1.',
              'Hình vuông 16 ô chia thành bốn vùng 9/16, 3/16, 3/16 và 1/16.', 'The square of 16 cells is split into four regions: 9/16, 3/16, 3/16 and 1/16.', figAll)
          ] },
          { type: 'callout', kind: 'myth', text: q('Cứ 16 hạt là có đúng 9 hạt vàng, trơn? Không. Đó là tỉ lệ dự kiến. Đếm càng nhiều hạt thì kết quả thường càng gần.', 'Do any 16 seeds include exactly 9 yellow, round ones? No. The ratio is what we expect. The more seeds you count, the closer you usually get.') },
          { type: 'check', question: {
            id: 'b9dh-c1', type: 'mcq', kind: 'compute',
            prompt: q('Cà chua F₁ dị hợp hai cặp gene phân li độc lập, tự thụ phấn cho 320 cây F₂. Giả sử cao trội hơn lùn, đỏ trội hơn vàng. Khoảng bao nhiêu cây lùn, quả đỏ?',
              'An F₁ tomato, heterozygous for two independent genes, selfs and gives 320 F₂ plants. Suppose tall is dominant over dwarf, and red over yellow. About how many are dwarf with red fruit?'),
            options: [
              opt('60 cây', '60 plants', 'Lùn chiếm 1/4, quả đỏ chiếm 3/4. Nhân lại rồi nhân với 320.', 'Dwarf is 1/4 and red is 3/4. Multiply them, then multiply by 320.', true),
              opt('180 cây', '180 plants', 'Đó là số cây trội ở cả hai tính trạng. Cây lùn thì mang tính trạng lặn về chiều cao.', 'That is the number with both dominant traits. A dwarf plant shows the recessive trait for height.'),
              opt('80 cây', '80 plants', 'Con mới tính số cây lùn. Trong số đó còn có cây quả vàng.', 'You only counted the dwarf plants. Some of those have yellow fruit.'),
              opt('20 cây', '20 plants', 'Đó là số cây lặn ở cả hai tính trạng. Con xem lại quả đỏ là trội hay lặn.', 'That is the number with both recessive traits. Check whether red is dominant or recessive.')
            ],
            explain: q('Cây lùn chiếm 1/4, trong đó 3/4 có quả đỏ. 1/4 · 3/4 = 3/16, và 3/16 · 320 = 60.', 'Dwarf plants make up 1/4, and 3/4 of them have red fruit. 1/4 · 3/4 = 3/16, and 3/16 · 320 = 60.')
          } },
          { type: 'chain', items: [
            item('Gene A, gene B ở hai cặp nhiễm sắc thể khác nhau, nên A đi với B hay b đều dễ như nhau.', 'Gene A and gene B sit on two different chromosome pairs, so A is just as likely to go with B as with b.',
              'Hai cách tách của hai cặp nhiễm sắc thể: một cách cho AB và ab, cách kia cho Ab và aB.', 'Two ways for the two chromosome pairs to separate: one gives AB and ab, the other gives Ab and aB.', figGametes),
            item('Đó là **phân li độc lập**, nên F₁ tạo bốn loại giao tử nhiều ngang nhau. Đực gặp cái ngẫu nhiên, thành 16 ô.', 'This is **independent assortment**. F₁ makes four gamete types in equal numbers. Male meets female at random, which gives 16 boxes.',
              'Bảng 4 hàng 4 cột của phép lai AaBb × AaBb, mỗi ô ghi kiểu gene, tô theo bốn kiểu hình.', 'A table of 4 rows and 4 columns for AaBb × AaBb. Each box shows a genotype, coloured by four phenotypes.', figSquare),
            item('Mendel kiểm tra bằng lai phân tích với cây aabb. Cây ấy chỉ góp ab, nên nhìn hạt con là biết giao tử F₁.', 'Mendel checked with a testcross to an aabb plant. That plant only gives ab, so the seeds reveal the gametes of F₁.',
              'Bốn loại giao tử của F₁ lần lượt gặp ab, cho bốn kiểu hạt nhiều ngang nhau.', 'The four F₁ gamete types each meet ab and give four kinds of seed in equal numbers.', figTest)
          ] },
          { type: 'callout', kind: 'myth', text: q('Hai gene nào cũng cho 9 : 3 : 3 : 1? Không. F₁ phải dị hợp cả hai cặp, trội hoàn toàn, và hai cặp gene phải phân li độc lập.', 'Do any two genes give 9 : 3 : 3 : 1? No. F₁ must be heterozygous for both, dominance must be complete, and the genes must assort independently.') },
          { type: 'chain', items: [
            item('Hạt vàng, nhăn lấy màu của một bên P, lấy dạng của bên kia. Kiểu ghép mới ấy là **biến dị tổ hợp**.', 'A yellow, wrinkled seed takes its colour from one P parent and its shape from the other. A new mix, unlike P, is recombinant variation.',
              'Hạt vàng nhăn và hạt xanh trơn ở F₂, mỗi hạt có mũi tên từ cả hai hạt P.', 'Yellow wrinkled and green round seeds in F₂, each with arrows from both P seeds.', figNew),
            item('Thêm một cặp dị hợp phân li độc lập, số loại giao tử lại gấp đôi. Nên anh em ít khi giống hệt nhau.', 'Each extra heterozygous pair that assorts independently doubles the number of gamete types. So siblings are rarely exactly alike.',
              'Một cặp gene cho hai nhánh A, a. Thêm cặp thứ hai, mỗi nhánh tách đôi thành AB, Ab, aB, ab.', 'One gene pair gives two branches, A and a. With a second pair each branch splits into two: AB, Ab, aB, ab.', figDouble)
          ] },
          { type: 'check', question: {
            id: 'b9dh-c2', type: 'mcq', kind: 'explain',
            prompt: q('Giả sử ở ngô, tím trội hơn trắng, trơn trội hơn nhăn, hai gene phân li độc lập. P thuần chủng tím, nhăn và trắng, trơn. Kiểu F₂ nào là biến dị tổ hợp?',
              'Suppose in corn purple is dominant over white, smooth over wrinkled, and the genes assort independently. Purebred P plants are purple, wrinkled and white, smooth. Which F₂ kinds are recombinant?'),
            options: [
              opt('Tím, trơn và trắng, nhăn', 'Purple, smooth and white, wrinkled', 'Hai kiểu này đều ghép màu của một bên P với dạng của bên kia.', 'Both mix the colour of one P plant with the shape of the other.', true),
              opt('Tím, nhăn và trắng, trơn', 'Purple, wrinkled and white, smooth', 'Con so lại với hai cây P. Hai kiểu này đã có sẵn từ đầu.', 'Compare with the two P plants. These two kinds were there from the start.'),
              opt('Chỉ có kiểu trắng, nhăn', 'Only white, wrinkled', 'Con đang chọn kiểu lặn nhất. Biến dị tổ hợp là so với P, không phải so trội với lặn.', 'You picked the most recessive kind. Recombinant means different from P, not recessive.'),
              opt('Cả bốn kiểu hình ở F₂', 'All four F₂ phenotypes', 'Trong bốn kiểu có những kiểu giống hệt cây P.', 'Some of the four look exactly like the P plants.')
            ],
            explain: q('Kiểu nào là mới thì tuỳ vào P. Ở đây P là tím, nhăn và trắng, trơn, nên hai kiểu còn lại là biến dị tổ hợp.', 'Which kinds are new depends on P. Here P is purple, wrinkled and white, smooth, so the other two kinds are recombinant.')
          } }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ từ P qua F₁, bốn loại giao tử, đến bốn kiểu hạt F₂ theo tỉ lệ 9 : 3 : 3 : 1.', 'Diagram from P through F₁ and four gamete types to four kinds of F₂ seed in the ratio 9 : 3 : 3 : 1.') },
        keyPoints: [
          item('Phân li độc lập cho AaBb bốn loại giao tử bằng nhau.', 'Independent assortment gives AaBb four equal gamete types.', 'Hai cách tách của hai cặp nhiễm sắc thể.', 'Two ways for the chromosome pairs to separate.', figGametes),
          item('Tính riêng từng tính trạng rồi nhân lại.', 'Work out each trait alone, then multiply.', 'Ba cột vàng và ba hàng trơn chung nhau 9 ô.', 'Three yellow columns and three round rows share 9 cells.', figArea),
          item('F₂ có 16 ô, 9 kiểu gene, 4 kiểu hình.', 'F₂ has 16 boxes, 9 genotypes, 4 phenotypes.', 'Bảng 16 ô của phép lai AaBb × AaBb.', 'The 16 boxes of the cross AaBb × AaBb.', figSquare),
          item('Tính trạng của P ghép lại theo cách mới là biến dị tổ hợp.', 'Traits of P mixed in a new way are recombinant variation.', 'Hạt vàng nhăn và xanh trơn ghép tính trạng của hai hạt P.', 'Yellow wrinkled and green round seeds mix traits of the two P seeds.', figNew)
        ],
        links: [
          { lesson: 'b9-mendel', note: q('Xét riêng từng tính trạng thì vẫn đúng quy luật phân li. Lai hai cặp tính trạng là hai phép lai như thế diễn ra cùng lúc.', 'Taken alone, each trait still follows the law of segregation. A dihybrid cross is two such crosses at the same time.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b9dh-p1', type: 'mcq', kind: 'connect',
            figure: { svg: figPairs, alt: q('Tách phép lai thành hai phần, màu hạt Aa × Aa và dạng hạt Bb × bb, tỉ lệ chung chưa biết.', 'The cross split in two parts, colour Aa × Aa and shape Bb × bb, with the combined ratio unknown.') },
            prompt: q('Lai cây AaBb với cây Aabb. Con tính riêng màu và dạng hạt như khi lai một cặp tính trạng, rồi ghép lại. Tỉ lệ vàng trơn : vàng nhăn : xanh trơn : xanh nhăn là bao nhiêu?',
              'Cross AaBb with Aabb. Work out colour and shape alone, as in a cross with one trait, then combine them. What is the ratio yellow round : yellow wrinkled : green round : green wrinkled?'),
            options: [
              opt('3 : 3 : 1 : 1', '3 : 3 : 1 : 1', 'Màu là 3 vàng : 1 xanh, còn dạng là 1 trơn : 1 nhăn.', 'Colour gives 3 yellow : 1 green, and shape gives 1 round : 1 wrinkled.', true),
              opt('9 : 3 : 3 : 1', '9 : 3 : 3 : 1', 'Tỉ lệ này cần Bb × Bb. Cây thứ hai ở đây có bb.', 'That ratio needs Bb × Bb. The second plant here is bb.'),
              opt('3 : 1 : 3 : 1', '3 : 1 : 3 : 1', 'Con đang gán nhầm. Hãy xem cặp nào là dị hợp ở cả hai cây.', 'You mixed up the two traits. Check which pair is heterozygous in both plants.'),
              opt('1 : 1 : 1 : 1', '1 : 1 : 1 : 1', 'Muốn vậy cây thứ hai phải là aabb. Cây này còn có một allele A.', 'For that the second plant must be aabb. This one still has an A allele.')
            ],
            explain: q('Màu Aa × Aa cho 3 vàng : 1 xanh. Dạng Bb × bb cho 1 trơn : 1 nhăn. Nhân lại, vàng trơn 3/8, vàng nhăn 3/8, xanh trơn 1/8, xanh nhăn 1/8.', 'Colour, Aa × Aa, gives 3 yellow : 1 green. Shape, Bb × bb, gives 1 round : 1 wrinkled. Multiply: 3/8, 3/8, 1/8 and 1/8.')
          },
          {
            id: 'b9dh-p2', type: 'mcq', kind: 'find-error',
            prompt: q('Một cây có R và S nằm sát nhau trên một nhiễm sắc thể, r và s nằm trên chiếc tương đồng. Nam viết: “Cây RrSs tạo RS, Rs, rS, rs nhiều ngang nhau.” Nam sai ở đâu?',
              'In a plant, R and S sit close together on one chromosome, and r and s sit on its partner. Nam writes: “The RrSs plant makes RS, Rs, rS and rs in equal numbers.” What is Nam’s mistake?'),
            options: [
              opt('Hai gene này thường được truyền cùng nhau', 'These two genes are usually passed on together', 'Chúng không ở hai cặp nhiễm sắc thể riêng, nên không phân li độc lập.', 'They are not on separate chromosome pairs, so they do not assort independently.', true),
              opt('Mỗi giao tử phải mang đủ cả R lẫn r', 'Each gamete must carry both R and r', 'R và r ở hai chiếc tương đồng, hai chiếc này rời nhau khi giảm phân.', 'R and r are on partner chromosomes, and partners separate in meiosis.'),
              opt('Loại RS phải nhiều nhất vì toàn allele trội', 'RS must be the most common as both are dominant', 'Trội chỉ nói về kiểu hình, không làm giao tử nhiều lên.', 'Dominance is about the phenotype. It does not make a gamete more common.'),
              opt('Cây dị hợp hai cặp chỉ có một loại giao tử', 'A plant heterozygous for both has one gamete type', 'Con thử xét riêng cặp Rr. Nó đã cho hai loại rồi.', 'Look at pair Rr alone. It already gives two types.')
            ],
            explain: q('Phân li độc lập cần hai cặp gene ở hai cặp nhiễm sắc thể khác nhau. Ở đây R và S sát nhau nên phần lớn giao tử là RS và rs.', 'Independent assortment needs the genes on two different chromosome pairs. Here R and S are close together, so most gametes are RS and rs.')
          },
          {
            id: 'b9dh-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Con có một cây đậu mọc từ hạt vàng, trơn, chưa rõ kiểu gene, và đem lai với cây aabb. Nếu hạt con một nửa vàng, trơn, một nửa vàng, nhăn thì cây ấy thế nào?',
              'You have a pea plant grown from a yellow, round seed. Its genotype is unknown, so you cross it with aabb. If half the seeds are yellow, round and half yellow, wrinkled, what is the plant like?'),
            options: [
              opt('Đồng hợp về màu, dị hợp về dạng hạt', 'Homozygous for colour, heterozygous for shape', 'Hạt nào cũng vàng nên cây chỉ có A. Có hạt nhăn nên cây mang b.', 'All the seeds are yellow, so the plant has only A. Some are wrinkled, so it has b.', true),
              opt('Dị hợp về màu, đồng hợp về dạng hạt', 'Heterozygous for colour, homozygous for shape', 'Nếu dị hợp về màu thì phải có hạt con màu xanh.', 'If it were heterozygous for colour, some seeds would be green.'),
              opt('Dị hợp về cả màu lẫn dạng hạt', 'Heterozygous for both colour and shape', 'Cây như thế sẽ cho bốn kiểu hạt. Ở đây chỉ có hai.', 'Such a plant would give four kinds of seed. Here there are only two.'),
              opt('Đồng hợp về cả màu lẫn dạng hạt', 'Homozygous for both colour and shape', 'Cây trội đồng hợp cả hai cặp sẽ cho hạt con giống hệt nhau.', 'A plant with both dominant pairs homozygous would give seeds that all look the same.')
            ],
            explain: q('Cây aabb chỉ góp ab. Hạt con nào cũng vàng nên cây kia là AA. Hạt con có cả trơn lẫn nhăn nên cây kia là Bb.', 'The aabb plant only gives ab. Every seed is yellow, so the other plant is AA. Seeds are both round and wrinkled, so it is Bb.')
          },
          {
            id: 'b9dh-p4', type: 'mcq', kind: 'compute',
            prompt: q('Cây F₁ có kiểu gene AaBb tự thụ phấn. Trong số hạt F₂, hạt có kiểu gene giống hệt F₁ chiếm bao nhiêu phần?', 'An F₁ plant with genotype AaBb self-pollinates. What fraction of the F₂ seeds have exactly the same genotype as F₁?'),
            options: [
              opt('4/16', '4/16', 'Aa chiếm 1/2, Bb chiếm 1/2, nhân lại được một phần tư.', 'Aa is 1/2 and Bb is 1/2. Multiplied, that is one quarter.', true),
              opt('9/16', '9/16', 'Đó là phần hạt trông giống F₁. Nhiều hạt trong đó có AA hoặc BB.', 'That is the share that looks like F₁. Many of those have AA or BB.'),
              opt('1/16', '1/16', 'Con mới tính một ô. AB gặp ab đã cho AaBb, mà còn cặp giao tử khác nữa.', 'You only counted one box. AB with ab gives AaBb, but other pairs of gametes do too.'),
              opt('2/16', '2/16', 'Con mới tính AB gặp ab theo hai chiều. Thử xem Ab gặp loại nào cũng ra AaBb.', 'You counted AB with ab both ways. See which gamete Ab can meet to give AaBb too.')
            ],
            explain: q('Aa × Aa cho Aa với phần 1/2, Bb × Bb cho Bb với phần 1/2. 1/2 · 1/2 = 1/4, tức là 4 ô trong 16 ô.', 'Aa × Aa gives Aa in 1/2 of cases, and Bb × Bb gives Bb in 1/2. 1/2 · 1/2 = 1/4, which is 4 of the 16 boxes.')
          },
          {
            id: 'b9dh-p5', type: 'mcq', kind: 'predict',
            prompt: q('Cây AaBbDDEe có bốn cặp gene nằm trên bốn cặp nhiễm sắc thể khác nhau. Con đoán cây này tạo mấy loại giao tử?', 'A plant AaBbDDEe has four gene pairs on four different chromosome pairs. How many gamete types do you expect?'),
            options: [
              opt('8 loại', '8 types', 'Có ba cặp dị hợp. Cặp DD chỉ cho D nên không làm số loại tăng.', 'Three pairs are heterozygous. DD only gives D, so it adds no new type.', true),
              opt('16 loại', '16 types', 'Con đã gấp đôi cho cả cặp DD. Cặp ấy cho được mấy loại allele?', 'You doubled for pair DD too. How many different alleles can that pair give?'),
              opt('6 loại', '6 types', 'Con đang cộng. Mỗi loại của cặp này ghép được với mọi loại của cặp kia.', 'You added. Each type from one pair can go with every type from another.'),
              opt('4 loại', '4 types', 'Bốn là số cặp gene. Con thử liệt kê giao tử của riêng Aa và Bb trước.', 'Four is the number of gene pairs. List the gametes of Aa and Bb alone first.')
            ],
            explain: q('Aa, Bb, Ee mỗi cặp cho 2 loại, DD chỉ cho 1. 2 · 2 · 1 · 2 = 8.', 'Aa, Bb and Ee give 2 types each, DD gives only 1. 2 · 2 · 1 · 2 = 8.')
          },
          {
            id: 'b9dh-p6', type: 'mcq', kind: 'find-error',
            prompt: q('Bốn bạn nói về biến dị tổ hợp. Câu nào sai?', 'Four friends talk about recombinant variation. Which statement is wrong?'),
            options: [
              opt('Phải có allele mới do đột biến thì mới có nó', 'It needs a new allele made by mutation', 'F₂ của Mendel có kiểu hạt mới mà vẫn chỉ dùng các allele của P.', 'Mendel’s F₂ had new kinds of seed, made only from the alleles of P.', true),
              opt('Cây mọc từ cành giâm hầu như không có nó', 'Plants grown from cuttings hardly ever show it', 'Câu này đúng. Cành giâm lớn lên nhờ nguyên phân, không có giao tử gặp nhau.', 'This is true. A cutting grows by mitosis, with no gametes meeting.'),
              opt('Nhờ nó, hai hạt cùng một quả có thể khác nhau', 'It can make two seeds in one pod different', 'Câu này đúng. Mỗi hạt sinh ra từ một cặp giao tử riêng.', 'This is true. Each seed comes from its own pair of gametes.'),
              opt('Người chọn giống dùng nó để ghép các nét tốt', 'Plant breeders use it to combine good traits', 'Câu này đúng. Lai hai giống rồi chọn ở đời sau là cách làm thường gặp.', 'This is true. Crossing two lines and choosing among the offspring is common.')
            ],
            explain: q('Biến dị tổ hợp xếp lại những allele đã có, nhờ giảm phân và thụ tinh. Tạo ra allele mới là đột biến gene.', 'Recombinant variation rearranges alleles that already exist, through meiosis and fertilisation. Making a new allele is gene mutation.')
          }
        ]
      },

      apply: {
        intro: q('Giờ con làm việc của người chọn giống cây.', 'Now do the work of a plant breeder.'),
        questions: [
          {
            id: 'b9dh-a1', type: 'mcq', kind: 'real-world',
            figure: { svg: figLines, alt: q('Ba giống cà chua: giống 1 cao, kháng bệnh; giống 2 lùn, dễ bệnh; giống 3 cao, dễ bệnh.', 'Three tomato lines: line 1 tall, resists disease; line 2 dwarf, gets ill easily; line 3 tall, gets ill easily.') },
            prompt: q('Hình là ba giống cà chua thuần chủng. Giả sử cao trội hơn lùn, kháng bệnh trội hơn dễ bệnh, hai cặp gene phân li độc lập. Muốn có cây lùn mà kháng bệnh thì nên làm gì?',
              'The picture shows three purebred tomato lines. Suppose tall is dominant over dwarf, resistance is dominant, and the genes assort independently. How can you get a dwarf plant that resists disease?'),
            options: [
              opt('Lai giống 1 với giống 2, rồi tìm ở F₂', 'Cross lines 1 and 2, then look in F₂', 'Giống 1 góp allele kháng bệnh, giống 2 góp allele lùn. Hai nét ghép lại ở F₂.', 'Line 1 gives resistance and line 2 gives dwarf. The two meet in F₂.', true),
              opt('Lai giống 1 với giống 2, rồi chọn ở F₁', 'Cross lines 1 and 2, then choose in F₁', 'Cả F₁ đều dị hợp về chiều cao. Con nghĩ xem chúng cao hay lùn.', 'Every F₁ plant is heterozygous for height. Are they tall or dwarf?'),
              opt('Lai giống 1 với giống 3, rồi tìm ở F₂', 'Cross lines 1 and 3, then look in F₂', 'Cả hai giống này đều cao và thuần chủng, nên không có allele lùn.', 'Both lines are tall and purebred, so neither has the dwarf allele.'),
              opt('Lai giống 2 với giống 3, rồi tìm ở F₂', 'Cross lines 2 and 3, then look in F₂', 'Cả hai giống này đều dễ bệnh. Allele kháng bệnh lấy từ đâu?', 'Both lines get ill easily. Where would the resistance allele come from?')
            ],
            explain: q('F₁ toàn cây cao, kháng bệnh. F₁ tự thụ phấn thì F₂ có khoảng 3/16 cây lùn, kháng bệnh, là biến dị tổ hợp.', 'F₁ plants are all tall and resistant. When F₁ selfs, about 3/16 of F₂ are dwarf and resistant, a recombinant kind.')
          },
          {
            id: 'b9dh-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử nhà vườn có cây ớt cảnh F₁ dị hợp hai cặp gene phân li độc lập. Khách thích cây lùn, quả vàng, lặn cả hai tính trạng. Muốn có khoảng 15 cây như thế, nên gieo bao nhiêu hạt F₂?',
              'Suppose a nursery has F₁ chilli plants heterozygous for two independent genes. Buyers like dwarf plants with yellow fruit, both recessive. To get about 15 such plants, how many F₂ seeds should be sown?'),
            options: [
              opt('240 hạt', '240 seeds', 'Cứ khoảng 16 cây mới có một cây như vậy.', 'Only about one plant in 16 is like that.', true),
              opt('60 hạt', '60 seeds', 'Con lấy 1/4, tức là mới xét một tính trạng. Cây lùn vẫn có thể có quả không vàng.', 'You used 1/4, which covers one trait only. A dwarf plant can still have fruit that is not yellow.'),
              opt('80 hạt', '80 seeds', 'Con lấy 3/16, là phần của cây lặn một tính trạng và trội tính trạng kia.', 'You used 3/16, the share of plants recessive for one trait and dominant for the other.'),
              opt('135 hạt', '135 seeds', 'Con lấy 15 nhân 9. Số 9 là phần của cây trội cả hai tính trạng.', 'You multiplied 15 by 9. The 9 belongs to plants with both dominant traits.')
            ],
            explain: q('Cây lặn cả hai tính trạng chiếm 1/4 · 1/4 = 1/16. Cần 15 · 16 = 240 hạt, nếu hạt nào cũng nảy mầm. Thực tế nên gieo dư một chút.', 'Plants recessive for both traits make up 1/4 · 1/4 = 1/16. That needs 15 · 16 = 240 seeds if every seed grows. In practice, sow a few more.')
          },
          {
            id: 'b9dh-a3', type: 'open', kind: 'real-world',
            prompt: q('Một cây dưa F₁ dị hợp ở nhiều cặp gene. Bạn con lấy hạt trong một quả của cây đó đem gieo, tin rằng các cây mọc lên sẽ giống hệt nhau. Con giải thích cho bạn vì sao không phải vậy.',
              'An F₁ melon plant is heterozygous for many genes. A friend sows seeds from one of its fruits and believes that all the new plants will be identical. Explain why they will not be.'),
            points: [
              q('Khi giảm phân, các cặp gene phân li độc lập nên cây tạo ra rất nhiều loại giao tử.', 'In meiosis the gene pairs assort independently, so the plant makes many gamete types.'),
              q('Mỗi hạt là một lần thụ tinh ngẫu nhiên riêng, nên có nhiều biến dị tổ hợp.', 'Each seed comes from its own fertilisation, and gametes meet at random, so there are many recombinants.')
            ],
            model: q('Cây F₁ dị hợp nhiều cặp gene. Khi giảm phân, các cặp phân li độc lập nên có rất nhiều loại giao tử, chẳng hạn 10 cặp cho 1 024 loại. Mỗi hạt là một lần thụ tinh riêng, giao tử nào gặp nhau là ngẫu nhiên. Vì vậy các hạt mang tổ hợp gene khác nhau, cây mọc lên cũng khác nhau.',
              'The F₁ plant is heterozygous for many genes. In meiosis the pairs assort independently, so there are very many gamete types; 10 pairs give 1,024. Each seed in the fruit comes from its own fertilisation, and which pollen meets which ovule is random. So the seeds carry different combinations of genes, and the plants differ.'),
            explain: q('Hai chỗ ngẫu nhiên là lúc giảm phân và lúc thụ tinh. Muốn cây giống hệt nhau thì phải nhân giống vô tính.', 'Chance acts twice, in meiosis and at fertilisation. To get identical plants you need asexual propagation.')
          }
        ]
      },

      review: {
        cards: [
          {
            id: 'b9dh-r1',
            front: { vi: 'Kết quả F2 của Mendel (556 hạt)', en: 'Mendel’s F2 counts (556 seeds)' },
            back: { vi: '315 vàng trơn : 101 vàng nhăn : 108 xanh trơn : 32 xanh nhăn (≈ 9 : 3 : 3 : 1).', en: '315 Y-round : 101 Y-wrinkled : 108 G-round : 32 G-wrinkled (≈ 9 : 3 : 3 : 1).' }
          },
          {
            id: 'b9dh-r2',
            front: { vi: 'Giao tử của F1 (AaBb)', en: 'Gametes of F1 (AaBb)' },
            back: { vi: '4 loại bằng nhau (mỗi loại 25%): AB, Ab, aB, ab.', en: '4 equal types (25% each): AB, Ab, aB, ab.' }
          },
          {
            id: 'b9dh-r3',
            front: { vi: 'Tích tỉ lệ hai cặp tính trạng', en: 'Product of two single ratios' },
            back: { vi: '(3 : 1) × (3 : 1) = 9 : 3 : 3 : 1.', en: '(3 : 1) × (3 : 1) = 9 : 3 : 3 : 1.' }
          },
          {
            id: 'b9dh-r4',
            front: { vi: 'Bảng Punnett 4×4 của AaBb × AaBb', en: '4×4 Punnett square (AaBb × AaBb)' },
            back: { vi: '16 kiểu tổ hợp, 9 kiểu gene, 4 kiểu hình (9 : 3 : 3 : 1).', en: '16 combinations, 9 genotypes, 4 phenotypes (9 : 3 : 3 : 1).' }
          },
          {
            id: 'b9dh-r5',
            front: { vi: 'Lai phân tích AaBb × aabb', en: 'Testcross AaBb × aabb' },
            back: { vi: 'Cho 4 kiểu hình với tỉ lệ bằng nhau 1 : 1 : 1 : 1.', en: 'Produces 4 phenotypes in an equal 1 : 1 : 1 : 1 ratio.' }
          },
          {
            id: 'b9dh-r6',
            front: { vi: 'Biến dị tổ hợp', en: 'Recombinant variation' },
            back: { vi: 'Kiểu hình mới khác bố mẹ (vàng nhăn, xanh trơn), tạo đa dạng sinh vật.', en: 'New non-parental phenotypes (Y-wrinkled, G-round) creating diversity.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
