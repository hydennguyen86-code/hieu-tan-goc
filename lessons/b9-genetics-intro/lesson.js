/* Lesson: b9-genetics-intro — di truyền, biến dị, thuật ngữ và kí hiệu lai (KHTN 9). */
/* Nâng cấp v2, nguồn đã đối chiếu (đọc ngày 25/12/2026):
 * 1. Các tính trạng của đậu Hà Lan, dạng trội (hoa tím, quả xanh, quả căng, hoa dọc thân, thân cao), F₁ đồng đều, phép lai đổi vai bố mẹ cho kết quả như nhau:
 *    G. Mendel, Experiments in Plant Hybridization (1866), bản tiếng Anh, Universität Hamburg: https://www-archiv.fdm.uni-hamburg.de/b-online/e08_mend/mendel.htm
 * 2. Dái tai do nhiều gene quy định (49 vùng gene, 74 660 người): Shaffer và cs., Multiethnic GWAS Reveals Polygenic Architecture of Earlobe Attachment,
 *    Am J Hum Genet 2017 (PubMed 29198719): https://doi.org/10.1016/j.ajhg.2017.10.001
 * 3. Dáng tóc chịu ảnh hưởng lớn của gene, nhiều gene: MedlinePlus Genetics, Is hair texture determined by genetics?: https://medlineplus.gov/genetics/understanding/traits/hairtexture/
 * 4. Màu mắt do nhiều gene: MedlinePlus Genetics, Is eye color determined by genetics?: https://medlineplus.gov/genetics/understanding/traits/eyecolor
 * 5. Hạt giữ từ cây lai F₁ cho đời F₂ không đều: Illinois Extension, Open-pollinated vs. hybrid (10/10/2025):
 *    https://extension.illinois.edu/blogs/good-growing/2025-10-10-open-pollinated-vs-hybrid-important-distinction-when-saving-seeds
 * Màu quả ớt, màu lông chuột, màu quả cà chua trong câu hỏi là quy ước "giả sử". */
(function (root) {
  'use strict';
  var KL = root.KL;
  var S = KL.svg;

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function opt(vi, en, fvi, fen, ok) { var o = { text: q(vi, en), feedback: q(fvi, fen) }; if (ok) o.correct = true; return o; }

  /* ---------- drawing parts ---------- */
  var INK = '#0f172a', BLUE = '#1e3a8a', RED = '#b91c1c';
  function lab(x, y, vi, en, fill) { return S.t(x, y, vi, en || vi, { size: 22, weight: 700, fill: fill || INK }); }
  function flower(x, y, k, form) {
    var c = form === 'white' ? ['#ffffff', '#f1f5f9', '#64748b'] : ['#a855f7', '#7e22ce', '#4c1d95'];
    return '<g class="flower" data-form="' + form + '" transform="translate(' + x + ',' + y + ') scale(' + k + ')" stroke="' + c[2] + '" stroke-width="2"><path d="M0,14 Q2,34 -6,46" fill="none" stroke="#15803d" stroke-width="5"/><ellipse cx="-13" cy="-10" rx="20" ry="22" fill="' + c[0] + '"/><ellipse cx="13" cy="-10" rx="20" ry="22" fill="' + c[0] + '"/>' +
      '<ellipse cx="-8" cy="8" rx="10" ry="14" fill="' + c[1] + '"/><ellipse cx="8" cy="8" rx="10" ry="14" fill="' + c[1] + '"/><ellipse cx="0" cy="12" rx="5" ry="9" fill="#fef9c3"/></g>';
  }
  function allele(x, y, s, k) {
    var big = s === s.toUpperCase(), z = k || 1;
    return '<rect class="allele" data-a="' + s + '" x="' + (x - 18 * z) + '" y="' + (y - 25 * z) + '" width="' + 36 * z + '" height="' + 50 * z + '" rx="14" fill="' + (big ? '#bfdbfe' : '#fef3c7') + '" stroke="' + (big ? '#1d4ed8' : '#b45309') + '" stroke-width="3"/>' + lab(x, y + 8, s);
  }
  function cell(x, y, g) { return '<circle cx="' + x + '" cy="' + y + '" r="54" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' + allele(x - 21, y, g[0]) + allele(x + 21, y, g[1]); }
  function cat(x, y, k, coat) {
    var c = { tabby: ['#fbbf24', '#92400e'], black: ['#475569', '#0f172a'], grey: ['#cbd5e1', '#475569'] }[coat], st = 'stroke="' + c[1] + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
    return '<g class="cat" data-coat="' + coat + '" transform="translate(' + x + ',' + y + ') scale(' + k + ')"><path d="M-32,-12 L-30,-46 L-8,-31 Z M32,-12 L30,-46 L8,-31 Z" fill="' + c[0] + '" ' + st + '/><circle cx="0" cy="0" r="35" fill="' + c[0] + '" ' + st + '/>' +
      (coat === 'tabby' ? '<path d="M0,-33 V-16 M-12,-30 V-18 M12,-30 V-18 M-34,4 H-24 M34,4 H24" fill="none" ' + st + '/>' : '') +
      '<circle cx="-13" cy="-4" r="6" fill="#ffffff" stroke="#0f172a" stroke-width="2"/><circle cx="13" cy="-4" r="6" fill="#ffffff" stroke="#0f172a" stroke-width="2"/><circle cx="-13" cy="-4" r="2.5" fill="#0f172a"/><circle cx="13" cy="-4" r="2.5" fill="#0f172a"/><path d="M-5,9 H5 L0,15 Z" fill="#fda4af"/>' +
      '<path d="M-16,13 L-46,8 M-16,18 L-44,23 M16,13 L46,8 M16,18 L44,23" fill="none" stroke="#64748b" stroke-width="2"/></g>';
  }
  /** a gene pair of an animal: two short rods, colour + pattern tell where each comes from */
  function rods(x, y, a, c) {
    function one(px, n) { var f = { m1: ['#fecaca', '#b91c1c', 1], m2: ['#fecaca', '#b91c1c', 2], d1: ['#bfdbfe', '#1d4ed8', 1], d2: ['#bfdbfe', '#1d4ed8', 2] }[n], out = '<rect class="gene" data-g="' + n + '" x="' + (px - 9) + '" y="' + (y - 24) + '" width="18" height="48" rx="8" fill="' + f[0] + '" stroke="' + f[1] + '" stroke-width="2.5"/>';
      for (var i = 0; i < f[2]; i++) out += '<path d="M' + (px - 8) + ',' + (y - 5 + 11 * i) + ' h16" stroke="' + f[1] + '" stroke-width="4"/>'; return out; }
    return one(x - 13, a) + one(x + 13, c);
  }
  function arrow(x1, y1, x2, y2) { return S.arrow(x1, y1, x2, y2, '#64748b', 4); }

  /* ---------- figures ---------- */
  var figHook = S.card(flower(68, 88, 1.3, 'purple') + lab(68, 182, 'Tím', 'Purple') + lab(134, 94, '×') + flower(200, 88, 1.3, 'white') + lab(200, 182, 'Trắng', 'White') + arrow(248, 86, 282, 86) +
    '<circle cx="336" cy="86" r="44" fill="#ffffff" stroke="#64748b" stroke-width="3" stroke-dasharray="7 6"/>' + lab(336, 94, '?') + lab(336, 182, 'Cây con', 'Offspring'), 222);

  var figSame = S.card(cat(92, 90, 1.35, 'tabby') + lab(92, 180, 'Mèo mẹ', 'Mother') + arrow(172, 90, 226, 90) + cat(306, 98, 1, 'tabby') + lab(306, 180, 'Con thứ nhất', 'First kitten'), 222);
  var figOther = S.card(cat(92, 90, 1.35, 'tabby') + lab(92, 180, 'Mèo mẹ', 'Mother') + arrow(172, 90, 226, 90) + cat(306, 98, 1, 'black') + lab(306, 180, 'Con thứ hai', 'Second kitten'), 222);
  var figGene = S.card(lab(110, 34, 'Bố', 'Father') + rods(110, 96, 'd1', 'd2') + lab(290, 34, 'Mẹ', 'Mother') + rods(290, 96, 'm1', 'm2') + arrow(100, 130, 100, 174) + arrow(136, 130, 254, 176) + arrow(264, 130, 146, 176) + arrow(300, 130, 300, 174) +
    rods(110, 210, 'd1', 'm1') + rods(290, 210, 'd2', 'm1') + cat(110, 292, 0.85, 'tabby') + cat(290, 292, 0.85, 'black'), 336);

  var figContrast = S.card(flower(110, 88, 1.4, 'purple') + lab(110, 186, 'Hoa tím', 'Purple') + '<path d="M176,86 H224 M190,74 L176,86 L190,98 M210,74 L224,86 L210,98" fill="none" stroke="#64748b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' + flower(290, 88, 1.4, 'white') + lab(290, 186, 'Hoa trắng', 'White'), 226);
  var figLine = S.card([66, 200, 334].map(function (x, i) { return flower(x, 84, 1.2, 'purple') + lab(x, 176, 'Đời ' + (i + 1), 'Gen ' + (i + 1)) + (i < 2 ? arrow(x + 46, 84, x + 86, 84) : ''); }).join(''), 218);
  var figF1 = S.card(lab(34, 78, 'P') + flower(126, 66, 1.05, 'purple') + lab(200, 78, '×') + flower(274, 66, 1.05, 'white') + arrow(200, 114, 200, 150) + lab(34, 204, 'F₁') + [90, 164, 238, 312].map(function (x) { return flower(x, 192, 0.95, 'purple'); }).join(''), 250);
  var figF2 = S.card(lab(34, 78, 'F₁') + flower(200, 62, 1.05, 'purple') + arrow(200, 114, 200, 150) + lab(34, 204, 'F₂') + flower(140, 192, 1.05, 'purple') + lab(200, 204, '+') + flower(260, 192, 1.05, 'white'), 250);

  var figAllele = S.card(allele(100, 74, 'A', 1.3) + arrow(142, 74, 206, 74) + flower(280, 62, 1.05, 'purple') + allele(100, 184, 'a', 1.3) + arrow(142, 184, 206, 184) + flower(280, 172, 1.05, 'white'), 246);
  var figRead = S.card(cell(100, 84, 'aa') + lab(100, 178, 'Kiểu gene', 'Genotype') + arrow(172, 84, 224, 84) + flower(300, 76, 1.4, 'white') + lab(300, 178, 'Kiểu hình', 'Phenotype'), 218);
  var figPure = S.card(cell(70, 74, 'AA') + cell(192, 74, 'aa') + '<path d="M264,20 V206" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="7 6"/>' + cell(332, 74, 'Aa') + lab(131, 172, 'Thuần chủng', 'Purebred') + lab(332, 172, 'Dị hợp', 'Hybrid'), 214);
  /** P, G, F1 of a cross written out; the gametes under each parent */
  var figScheme = S.card([['P', 48], ['G', 124], ['F₁', 206]].map(function (r) { return '<rect x="16" y="' + (r[1] - 26) + '" width="368" height="58" rx="12" fill="' + (r[0] === 'G' ? '#ffffff' : '#e0f2fe') + '"/>' + lab(48, r[1] + 11, r[0], null, RED); }).join('') +
    lab(140, 59, 'AA', null, BLUE) + lab(210, 59, '×') + lab(280, 59, 'aa', null, BLUE) + lab(140, 135, 'A', null, BLUE) + lab(280, 135, 'a', null, BLUE) + lab(210, 217, 'Aa', null, BLUE), 254);

  var figSummary = S.card(lab(34, 64, 'P') + flower(104, 50, 0.95, 'purple') + lab(158, 64, 'AA', null, BLUE) + lab(210, 64, '×') + flower(268, 50, 0.95, 'white') + lab(322, 64, 'aa', null, BLUE) + arrow(200, 92, 200, 118) +
    lab(34, 166, 'F₁') + flower(184, 152, 0.95, 'purple') + lab(238, 166, 'Aa', null, BLUE) + arrow(200, 198, 200, 224) + lab(34, 272, 'F₂') + flower(144, 258, 0.95, 'purple') + lab(200, 272, '+') + flower(256, 258, 0.95, 'white'), 312);

  /* questions */
  var figPollen = S.card(flower(92, 96, 1.4, 'white') + lab(92, 194, 'Lấy phấn', 'Take pollen') + '<path d="M118,60 Q196,6 268,62" fill="none" stroke="#a16207" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"/><path d="M250,60 L269,64 L272,44" fill="none" stroke="#a16207" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    flower(300, 96, 1.4, 'purple') + lab(300, 194, 'Rắc lên nhuỵ', 'Put on pistil'), 234);
  var LINES = [['g', 'g', 'g'], ['g', 'm', 'm'], ['y', 'y', 'y']];
  var figLines = S.card(['Đời 1', 'Đời 2', 'Đời 3'].map(function (s, i) { return lab(148 + 100 * i, 34, s, 'Gen ' + (i + 1)); }).join('') + LINES.map(function (row, r) {
    var y = 70 + 66 * r;
    return lab(50, y + 27, 'Dòng ' + (r + 1), 'Line ' + (r + 1)) + row.map(function (k, i) {
      var c = { g: ['#dcfce7', '#166534', 'Xanh', 'Green'], y: ['#fef9c3', '#a16207', 'Vàng', 'Yellow'], m: ['#ffffff', '#475569', 'Lẫn', 'Mixed'] }[k];
      return '<rect class="gen" data-k="' + k + '" x="' + (102 + 100 * i) + '" y="' + y + '" width="92" height="56" rx="10" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.5"/>' + lab(148 + 100 * i, y + 25, c[2], c[3]);
    }).join('');
  }).join(''), 276);

  KL.registerLesson({
    id: 'b9-genetics-intro',
    version: 2,
    minutes: 30,
    summary: q(
      'Lai đậu hoa tím với đậu hoa trắng thì cây con ra hoa màu gì? Con tập đọc kiểu gene, kiểu hình và các kí hiệu P, G, F₁, F₂.',
      'Cross purple-flowered peas with white-flowered ones: what colour do the offspring have? Learn to read genotype, phenotype and the symbols P, G, F₁, F₂.'
    ),
    terms: [
      q('di truyền', 'heredity'),
      q('biến dị', 'variation'),
      q('tính trạng', 'trait'),
      q('allele', 'allele'),
      q('kiểu gene', 'genotype'),
      q('kiểu hình', 'phenotype'),
      q('dòng thuần', 'pure line')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Khái quát về di truyền học', en: 'An overview of genetics' }, url: 'https://www.youtube.com/watch?v=YLfkQUhOdWQ' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Thuật ngữ di truyền', en: 'Genetics terms' }, url: 'https://www.youtube.com/watch?v=4d0K_PhGAVI' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Phương pháp của Mendel', en: 'Mendel’s method' }, url: 'https://www.youtube.com/watch?v=88cun4RdL3U' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Xem thí nghiệm đậu hà lan của Mendel (EN)', 'Mendel pea plant experiment (EN)'), url: search('Gregor Mendel pea plant experiment alleles genotype phenotype') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Xem phân biệt kiểu gene và kiểu hình (EN)', 'Genotype vs phenotype explained (EN)'), url: search('genotype vs phenotype homozygous heterozygous explained') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Trong vườn tu viện, thầy tu Mendel lấy phấn của cây đậu hoa trắng rắc lên hoa của cây đậu hoa tím. Cả hai đều là giống trồng nhiều đời không đổi màu.',
          'In a monastery garden, the monk Mendel puts pollen from a white-flowered pea onto the flowers of a purple one. Both kinds have kept their colour for many generations.'
        ),
        prompt: q('Gieo hạt thu được, con đoán các cây con sẽ ra hoa màu gì?', 'He sows the seeds. What colour are the flowers of the young plants?'),
        figure: { svg: figHook, alt: q('Một cây đậu hoa tím lai với một cây đậu hoa trắng, cây con chưa biết màu hoa.', 'A purple-flowered pea crossed with a white-flowered pea; the colour of the offspring is not known yet.') },
        options: [
          { text: q('Tất cả đều hoa tím', 'All of them are purple') },
          { text: q('Tất cả đều tím nhạt', 'All of them are pale purple') },
          { text: q('Nửa số cây tím, nửa trắng', 'Half are purple, half white') }
        ],
        answer: 0,
        reveal: q(
          'Mọi cây con đều ra hoa tím, đậm như cây tím ban đầu. Mỗi cây mang Aa, một A từ bên tím và một a từ bên trắng. A trội nên hoa tím. Allele a vẫn còn nguyên và lộ ra ở đời sau.',
          'Every young plant has purple flowers, as deep as the first purple plant. Each is Aa: one A from the purple side, one a from the white side. A is dominant, so the flowers are purple. Allele a is still whole and shows up in the next generation.'
        )
      },

      explore: {
        intro: q(
          'Con chọn trò, chọn câu, bấm một lựa chọn ở mỗi dòng rồi bấm Kiểm tra. Chỉ lần kiểm tra đầu của mỗi câu được tính.',
          'Pick a game and a case, choose one option in each row, then press Check. Only the first check of each case counts.'
        ),
        widget: 'b9-genetics-intro/genotype-reader',
        tasks: [
          { id: 'b9gi-t1', auto: true, text: q('Mở Đọc kiểu gene. Từ cặp allele, đoán đúng ngay lần đầu ở 4 câu.', 'Open Read a genotype. From the pair of alleles, get 4 cases right on the first check.') },
          { id: 'b9gi-t2', auto: true, text: q('Mở Đọc phép lai. Tìm dạng trội và kiểu gene, đúng ngay lần đầu ở 4 câu.', 'Open Read a cross. Find the dominant form and the genotype, 4 cases right on the first check.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Giống mẹ, khác mẹ', 'Like the mother, unlike the mother'),
            items: [
              { svg: figSame, alt: q('Mèo mẹ lông vằn và mèo con thứ nhất cũng lông vằn.', 'A striped mother cat and her first kitten, also striped.'),
                text: q('Mèo mẹ lông vằn, con thứ nhất cũng lông vằn. Con giống bố mẹ, đó là **di truyền**.', 'The mother is striped and so is her first kitten. Young that resemble their parents show **heredity**.') },
              { svg: figOther, alt: q('Mèo mẹ lông vằn và mèo con thứ hai lông đen.', 'A striped mother cat and her second kitten, which is black.'),
                text: q('Cùng lứa ấy có con lông đen, khác mẹ và khác cả anh em. Đó là **biến dị**.', 'One kitten of the same litter is black, unlike its mother and its sibling. That is **variation**.') },
              { svg: figGene, alt: q('Bố và mẹ mỗi bên có hai thanh gene. Hai mèo con nhận hai cặp thanh khác nhau.', 'Father and mother each have two gene bars. The two kittens receive different pairs of bars.'),
                text: q('Mỗi con nhận từ bố và mẹ một bộ **gene** không giống nhau. Vì vậy gene quy định cả di truyền lẫn biến dị.', 'Each kitten gets genes from both parents, but not the same set. So **genes** control both heredity and variation.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Khác bố mẹ không có nghĩa là bị bệnh. Phần lớn biến dị chỉ làm mỗi con vật, mỗi người có nét riêng.', 'Being different from your parents does not mean being ill. Most variation just gives each animal or person their own look.') },
          {
            type: 'check',
            question: {
              id: 'b9gi-chk1', type: 'mcq', kind: 'explain',
              prompt: q('Hai cây đậu trồng chung một chậu, tưới và bón như nhau. Một cây ra hoa tím, một cây ra hoa trắng. Cách giải thích nào hợp lí nhất?',
                'Two peas grow in the same pot with the same water and fertiliser. One has purple flowers, the other white. Which explanation fits best?'),
              options: [
                opt('Hai cây mang gene màu hoa khác nhau', 'Their flower-colour genes are different', 'Đất, nước, phân đều như nhau, nên chỗ khác phải tìm ở bên trong cây.', 'Soil, water and fertiliser are the same, so the difference must be inside the plants.', true),
                opt('Chỉ cây hoa tím mới có gene màu hoa', 'Only the purple plant has a colour gene', 'Con thử nghĩ xem, nếu không có gene thì vì sao giống hoa trắng đời nào cũng ra hoa trắng?', 'Think again: without a gene, why does a white variety stay white in every generation?'),
                opt('Cây hoa trắng bị thiếu nước và phân bón', 'The white plant lacks water and fertiliser', 'Đề bài cho biết hai cây được chăm như nhau.', 'The question says both plants get the same care.'),
                opt('Gene chỉ lo chỗ giống, chỗ khác là tình cờ', 'Genes make likeness; differences are chance', 'Con xem lại lứa mèo: con lông vằn và con lông đen nhận gene có giống nhau không?', 'Look at the kittens again: did the striped one and the black one get the same genes?')
              ],
              explain: q('Khi điều kiện sống như nhau, chỗ khác nhau về màu hoa là do gene. Gene lo cả chỗ giống lẫn chỗ khác, nên được coi là trung tâm của di truyền học.', 'When living conditions are the same, a difference in flower colour comes from genes. Genes are behind both likeness and difference, so they are the centre of genetics.')
            }
          },
          {
            type: 'chain',
            title: q('Mendel đã thấy gì ở cây đậu?', 'What did Mendel see in his peas?'),
            items: [
              { svg: figContrast, alt: q('Hoa đậu tím và hoa đậu trắng đặt đối nhau.', 'A purple pea flower facing a white one.'),
                text: q('Màu hoa là một **tính trạng**. Tím và trắng là hai dạng trái ngược của nó, gọi là cặp **tính trạng tương phản**.', 'Flower colour is a **trait**. Purple and white are two opposite forms of it: a pair of **contrasting traits**.') },
              { svg: figLine, alt: q('Ba đời đậu nối tiếp, đời nào cũng hoa tím.', 'Three generations of peas in a row, all with purple flowers.'),
                text: q('Ông cho đậu tự thụ phấn nhiều đời. Giống nào đời sau luôn như đời trước thì gọi là **dòng thuần**.', 'He let peas pollinate themselves for generations. A variety whose offspring never change is a **pure line**.') },
              { svg: figF1, alt: q('P là cây hoa tím lai cây hoa trắng, F₁ gồm bốn cây đều hoa tím.', 'P is a purple plant crossed with a white one; the four F₁ plants are all purple.'),
                text: q('Lai hai dòng thuần, đời con F₁ toàn hoa tím. Dạng lộ ra ở F₁ là **trội**, dạng bị che là **lặn**.', 'Cross two pure lines: all the F₁ offspring are purple. The form that shows in F₁ is **dominant**, the hidden one is **recessive**.') },
              { svg: figF2, alt: q('Cây F₁ hoa tím tự thụ phấn, đời F₂ có cả hoa tím lẫn hoa trắng.', 'A purple F₁ plant pollinates itself; F₂ has both purple and white flowers.'),
                text: q('Cho F₁ tự thụ phấn, đời F₂ lại có hoa trắng tinh. Thứ quy định hoa trắng vẫn còn nguyên trong cây F₁.', 'Let F₁ pollinate itself, and pure white flowers come back in F₂. Whatever makes them white was still whole inside F₁.') }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'b9gi-chk2', type: 'mcq', kind: 'explain',
              prompt: q('Mendel cần hai cây đậu khác nhau ở một cặp tính trạng tương phản. Ông nên chọn cặp nào?', 'Mendel needs two pea plants that differ in one pair of contrasting traits. Which pair should he choose?'),
              options: [
                opt('Cây quả căng đều và cây quả thắt eo', 'A full-pod plant and a pinched-pod plant', 'Cả hai đều nói về dáng quả, và hai dạng trái ngược nhau.', 'Both are about pod shape, and the two forms are opposite.', true),
                opt('Cây có thân cao và cây có quả vàng', 'A tall plant and a yellow-pod plant', 'Một bên nói về thân, một bên nói về quả. Con kiểm tra xem hai bên có cùng một tính trạng không.', 'One is about the stem, the other about the pod. Check whether both sides are the same trait.'),
                opt('Cây có quả non và cây có quả già', 'A young-pod plant and an old-pod plant', 'Quả non rồi cũng thành quả già. Đó là tuổi của quả, không phải hai giống khác nhau.', 'A young pod turns into an old one. That is age, not two varieties.'),
                opt('Cây được tưới đủ và cây bị khô hạn', 'A well-watered plant and a dry plant', 'Tưới nước là do người trồng. Con hỏi thử: hạt của hai cây này có truyền chỗ khác đó cho đời sau không?', 'Watering is up to the grower. Ask yourself: would their seeds pass this difference on?')
              ],
              explain: q('Tính trạng tương phản là hai dạng trái ngược của cùng một tính trạng, và truyền được cho đời sau.', 'Contrasting traits are two opposite forms of one and the same trait, passed on to the offspring.')
            }
          },
          {
            type: 'chain',
            title: q('Viết lại bằng chữ', 'Writing it in letters'),
            items: [
              { svg: figAllele, alt: q('Allele A dẫn tới hoa tím, allele a dẫn tới hoa trắng.', 'Allele A leads to a purple flower, allele a to a white one.'),
                text: q('Nhân tố di truyền nay gọi là **gene**. Gene màu hoa có hai dạng A và a, mỗi dạng là một **allele**.', 'Mendel’s hereditary factor is now called a **gene**. The flower-colour gene has two forms, A and a. Each form is an **allele**.') },
              { svg: figRead, alt: q('Tế bào mang cặp allele aa là kiểu gene, hoa trắng là kiểu hình.', 'A cell with the allele pair aa is the genotype; the white flower is the phenotype.'),
                text: q('Cặp allele trong tế bào là **kiểu gene**. Đặc điểm biểu hiện ra ngoài là **kiểu hình**.', 'The pair of alleles inside the cells is the **genotype**. The feature that shows is the **phenotype**.') },
              { svg: figPure, alt: q('AA và aa nằm bên thuần chủng, Aa nằm bên dị hợp.', 'AA and aa are on the purebred side, Aa on the hybrid side.'),
                text: q('Hai allele giống nhau là đồng hợp, cây **thuần chủng** về tính trạng đó. Hai allele khác nhau là **dị hợp**.', 'Two alleles alike: homozygous, so the plant is **purebred** for that trait. Two different alleles: **heterozygous**, or hybrid.') },
              { svg: figScheme, alt: q('Sơ đồ lai ba dòng: P là AA × aa, G là A và a, F₁ là Aa.', 'A cross in three lines: P is AA × aa, G is A and a, F₁ is Aa.'),
                text: q('**P** là bố mẹ, **×** là lai, **G** là giao tử, **F₁** là đời con. F₁ tự thụ phấn sinh ra **F₂**.', '**P** is the parents, **×** the cross, **G** the gametes, **F₁** the offspring. F₁ pollinates itself to give **F₂**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Trội không có nghĩa là tốt hơn hay gặp nhiều hơn. Nó chỉ cho biết dạng nào lộ ra khi hai allele khác nhau.', 'Dominant does not mean better or more common. It only tells which form shows when the two alleles differ.') },
          { type: 'callout', kind: 'myth', text: q('Dái tai, màu mắt, dáng tóc ở người do nhiều gene cùng quy định. Đừng nhìn mấy nét này mà đoán ai là con ai.', 'In people, earlobes, eye colour and hair shape each depend on many genes. Never use them to guess who is whose child.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ: P hoa tím AA lai hoa trắng aa, F₁ hoa tím Aa, F₂ có cả hoa tím và hoa trắng.', 'Diagram: P purple AA crossed with white aa, F₁ purple Aa, F₂ both purple and white.') },
        keyPoints: [
          { svg: figGene, alt: q('Hai mèo con nhận gene từ bố và mẹ.', 'Two kittens get genes from father and mother.'), text: q('Gene quy định cả chỗ giống lẫn chỗ khác bố mẹ.', 'Genes control both likeness to and difference from parents.') },
          { svg: figF2, alt: q('Hoa trắng xuất hiện lại ở F₂.', 'White flowers come back in F₂.'), text: q('Hai allele không trộn vào nhau, allele lặn chỉ bị che.', 'Two alleles never blend; the recessive one is only hidden.') },
          { svg: figPure, alt: q('AA và aa thuần chủng, Aa dị hợp.', 'AA and aa are purebred, Aa is hybrid.'), text: q('AA, aa là thuần chủng. Aa là dị hợp, biểu hiện dạng trội.', 'AA and aa are purebred. Aa is hybrid and shows the dominant form.') },
          { svg: figScheme, alt: q('Sơ đồ lai có các dòng P, G, F₁.', 'A cross diagram with lines P, G, F₁.'), text: q('P là bố mẹ, G là giao tử, F₁ và F₂ là đời con.', 'P is parents, G gametes, F₁ and F₂ the offspring generations.') }
        ],
        links: [
          { lesson: 'b9-mendel', note: q('Biết đọc kiểu gene và sơ đồ lai rồi, con sẽ đếm được ở F₂ có bao nhiêu phần mang tính trạng lặn.', 'Now that you can read genotypes and crosses, you can work out what share of F₂ shows the recessive trait.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b9gi-p1', type: 'mcq', kind: 'explain',
            prompt: q('Giả sử ở ớt, H cho quả đỏ, trội hoàn toàn so với h cho quả vàng. Bốn cây có kiểu gene lần lượt là HH, Hh, hh, Hh. Những cây nào thuần chủng về màu quả?',
              'Suppose that in chillies H gives red fruit and is completely dominant over h, yellow fruit. Four plants, in order, are HH, Hh, hh, Hh. Which are purebred for fruit colour?'),
            options: [
              opt('Cây 1 và cây 3', 'Plants 1 and 3', 'Mỗi cây này mang hai allele giống nhau.', 'Each of these has two alleles alike.', true),
              opt('Cây 2 và cây 4', 'Plants 2 and 4', 'Hai cây này có cùng kiểu gene, nhưng con so hai chữ bên trong một cây xem.', 'These two share a genotype, but compare the two letters inside one plant.'),
              opt('Chỉ có cây 1', 'Only plant 1', 'Con đang chỉ nhận quả đỏ. Thuần chủng nói về hai allele, không nói về trội hay lặn.', 'You are accepting only red fruit. Purebred is about the two alleles, not about dominant or recessive.'),
              opt('Cây 1, 2 và 4', 'Plants 1, 2 and 4', 'Đó là các cây quả đỏ. Cùng màu quả chưa nói được bên trong có hai allele giống nhau.', 'Those are the red ones. The same colour does not tell you that the two alleles are alike.')
            ],
            explain: q('Thuần chủng về một tính trạng là có hai allele giống nhau. HH và hh đều thế, còn Hh là dị hợp.', 'Purebred for a trait means two alleles alike. HH and hh both fit; Hh is heterozygous.')
          },
          {
            id: 'b9gi-p2', type: 'mcq', kind: 'find-error',
            prompt: q('Giả sử ở chuột, N cho lông đen, trội hoàn toàn so với n cho lông nâu. Bạn Nam ghi bốn câu vào vở. Câu nào sai?', 'Suppose that in mice N gives black fur and is completely dominant over n, brown fur. Nam writes four sentences. Which one is wrong?'),
            options: [
              opt('Chuột lông đen nào cũng có kiểu gene NN', 'Every black mouse has the genotype NN', 'Chuột Nn cũng lông đen, vì một allele N đã đủ.', 'An Nn mouse is black too, because one N is enough.', true),
              opt('Chuột lông nâu nào cũng có kiểu gene nn', 'Every brown mouse has the genotype nn', 'Con thử tìm một kiểu gene khác mà vẫn cho lông nâu. Allele n có lộ ra khi đứng cạnh N không?', 'Try to find another genotype that gives brown fur. Does n show when it stands next to N?'),
              opt('Chuột NN và chuột Nn có màu lông như nhau', 'NN mice and Nn mice have the same fur colour', 'Con đọc lại chữ “trội hoàn toàn” ở đề bài rồi so hai chuột này.', 'Read “completely dominant” in the question again, then compare these two mice.'),
              opt('Chuột Nn mang hai allele khác nhau', 'An Nn mouse has two different alleles', 'Con nhìn hai chữ: một chữ hoa, một chữ thường.', 'Look at the two letters: one capital, one small.')
            ],
            explain: q('Nhìn lông đen chỉ biết chuột có ít nhất một allele N. Kiểu gene có thể là NN hoặc Nn.', 'Black fur only tells you there is at least one N. The genotype can be NN or Nn.')
          },
          {
            id: 'b9gi-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Thời Mendel, nhiều người tin vật chất di truyền của bố mẹ trộn lẫn như hai màu sơn, nên F₁ phải tím nhạt. Nếu điều đó đúng, cho F₁ tự thụ phấn thì F₂ thế nào?',
              'In Mendel’s time many believed that the parents’ hereditary material mixes like two paints, so F₁ must be pale purple. If that were true, what would F₂ look like after F₁ pollinates itself?'),
            options: [
              opt('Cây nào cũng tím nhạt giống F₁', 'Every plant is pale purple like F₁', 'Sơn đã trộn thì không tách ra được, nên đời sau vẫn một màu ấy.', 'Mixed paint cannot be unmixed, so the next generation keeps that one colour.', true),
              opt('Có cả cây tím đậm lẫn cây trắng tinh', 'Some are deep purple, some pure white', 'Hai màu sơn đã trộn rồi, con có lấy lại được từng màu ban đầu không?', 'Once two paints are mixed, can you get each first colour back?'),
              opt('Cây nào cũng trắng tinh như một cây P', 'Every plant is pure white like one P plant', 'Cây F₁ tím nhạt trộn với chính nó. Con nghĩ màu tím biến đi đâu được?', 'A pale purple F₁ mixes with itself. Where could the purple go?'),
              opt('Cây nào cũng tím đậm như một cây P', 'Every plant is deep purple like one P plant', 'Trộn hai phần sơn nhạt như nhau có ra sơn đậm hơn không?', 'Do two equal pale paints mix into a darker one?')
            ],
            explain: q('Theo ý tưởng pha trộn, F₂ chỉ có tím nhạt. Mendel lại thấy hoa trắng tinh trở lại ở F₂, nên ý tưởng này sai.', 'If blending were true, F₂ would be pale purple only. Mendel saw pure white flowers return in F₂, so the idea fails.')
          },
          {
            id: 'b9gi-p4', type: 'mcq', kind: 'explain',
            prompt: q('Một cây F₁ tự thụ phấn rồi ra quả. Phôi nằm trong những hạt của quả ấy thuộc thế hệ nào?', 'An F₁ plant pollinates itself and grows pods. Which generation do the embryos inside those seeds belong to?'),
            options: [
              opt('Thế hệ F₂', 'Generation F₂', 'Phôi là đời con của cây F₁, dù hạt còn nằm trên cây mẹ.', 'The embryos are the offspring of the F₁ plant, even while the seeds are still on it.', true),
              opt('Thế hệ F₁', 'Generation F₁', 'Cây mang quả là F₁. Còn phôi sinh ra sau thụ tinh, nó là con của ai?', 'The plant that carries the pod is F₁. The embryo forms after fertilisation: whose offspring is it?'),
              opt('Thế hệ P', 'Generation P', 'P là cặp bố mẹ đem lai lúc đầu, có trước cả cây F₁.', 'P is the pair crossed at the very start, before the F₁ plant existed.'),
              opt('Giao tử G', 'Gametes G', 'Giao tử là từng tế bào sinh dục riêng lẻ. Phôi chỉ có sau khi hai giao tử đã gặp nhau.', 'Gametes are the single sex cells. An embryo exists only after two of them have met.')
            ],
            explain: q('Mỗi lần sinh sản là sang một thế hệ mới. Hạt trên cây F₁ gieo xuống sẽ mọc thành cây F₂.', 'Each round of reproduction starts a new generation. Seeds from an F₁ plant grow into F₂ plants.')
          },
          {
            id: 'b9gi-p5', type: 'mcq', kind: 'connect',
            figure: { svg: figPollen, alt: q('Phấn của hoa trắng được chuyển sang nhuỵ của hoa tím.', 'Pollen from a white flower is moved onto the pistil of a purple flower.') },
            prompt: q('Nhớ lại chuyện thụ phấn ở lớp 7. Mendel rắc phấn hoa trắng lên nhuỵ hoa tím, F₁ toàn hoa tím. Bạn Bảo nói F₁ chỉ theo màu của cây mẹ. Nên làm phép lai nào để kiểm tra lời Bảo?',
              'Remember pollination from grade 7. Mendel put white-flower pollen on a purple flower’s pistil, and all F₁ were purple. Bao says F₁ just copies the mother plant. Which cross tests this?'),
            options: [
              opt('Rắc phấn hoa tím lên nhuỵ hoa trắng', 'Purple-flower pollen on a white flower', 'Lần này cây mẹ hoa trắng. Nếu F₁ vẫn toàn tím thì lời Bảo sai.', 'Now the mother is white. If F₁ is still all purple, Bao is wrong.', true),
              opt('Rắc phấn hoa tím lên nhuỵ hoa tím', 'Purple-flower pollen on a purple flower', 'Cả hai bên đều tím, nên F₁ tím thì cũng không biết theo bên nào.', 'Both sides are purple, so a purple F₁ would not tell which side it follows.'),
              opt('Rắc phấn hoa trắng lên nhuỵ hoa trắng', 'White-flower pollen on a white flower', 'Cả hai bên đều trắng, nên kết quả không tách được vai của cây mẹ.', 'Both sides are white, so the result cannot single out the mother’s part.'),
              opt('Làm lại phép lai cũ với thật nhiều cây', 'The same cross again with many more plants', 'Nhiều cây hơn thì chắc hơn, nhưng cây mẹ vẫn là cây tím như cũ.', 'More plants make you surer, but the mother is still the purple plant.')
            ],
            explain: q('Muốn biết có phải do cây mẹ không thì đổi vai bố mẹ. Mendel đã làm thế, và cả hai chiều đều cho F₁ như nhau.', 'To test the mother’s part, swap the parents. Mendel did, and both directions gave the same F₁.')
          },
          {
            id: 'b9gi-p6', type: 'mcq', kind: 'explain',
            figure: { svg: figLines, alt: q('Bảng màu quả của ba dòng đậu qua ba đời tự thụ phấn.', 'A table of pod colour in three pea lines over three self-pollinated generations.') },
            prompt: q('Ba dòng đậu được cho tự thụ phấn. Bảng ghi màu quả ở từng đời. Mendel cần hai dòng thuần có màu quả tương phản để lai. Ông nên lấy hai dòng nào?',
              'Three pea lines pollinate themselves. The table shows the pod colour in each generation. Mendel needs two pure lines with contrasting pod colours. Which two should he take?'),
            options: [
              opt('Dòng 1 và dòng 3', 'Lines 1 and 3', 'Mỗi dòng giữ nguyên một màu, và hai màu trái ngược nhau.', 'Each keeps one colour, and the two colours are opposite.', true),
              opt('Dòng 1 và dòng 2', 'Lines 1 and 2', 'Đời 1 của hai dòng này trông y như nhau. Con xem tiếp các đời sau.', 'Their first generations look the same. Read on along the rows.'),
              opt('Dòng 2 và dòng 3', 'Lines 2 and 3', 'Một trong hai dòng này không giữ được màu qua các đời.', 'One of these two does not keep its colour.'),
              opt('Hai dòng bất kì', 'Any two lines', 'Con kiểm tra hai điều cho từng cặp: có giữ màu không, và hai màu có khác nhau không.', 'Check two things for each pair: do they keep their colour, and are the colours different?')
            ],
            explain: q('Dòng 2 lúc đầu quả xanh nhưng đời sau có cả quả vàng, nên cây ban đầu là dị hợp. Tự thụ phấn nhiều đời giúp Mendel loại những dòng như thế.', 'Line 2 starts green, but yellow pods turn up later, so its first plant was a hybrid. Selfing for generations let Mendel drop such lines.')
          }
        ]
      },

      apply: {
        intro: q('Giờ con dùng các từ vừa học để xét chuyện trong nhà và ngoài vườn.', 'Now use these words on real cases at home and in the garden.'),
        mission: q(
          'Con tìm hai cây cùng loại hoặc một lứa mèo, gà con. Ghi một nét giống và một nét khác nhau. Khi đi cửa hàng hạt giống, con tìm chữ F₁ trên gói hạt.',
          'Find two plants of the same kind, or a litter of kittens or chicks. Note one thing alike and one thing different. In a garden shop, look for “F₁” on the seed packets.'
        ),
        questions: [
          {
            id: 'b9gi-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Bố mẹ Hà đều tóc xoăn, da sáng và không biết bơi. Hà khác bố mẹ ở bốn điểm dưới đây. Điểm nào là biến dị do gene?', 'Both of Ha’s parents have curly hair and fair skin, and cannot swim. Ha differs from them in the four ways below. Which one is variation caused by genes?'),
            options: [
              opt('Tóc Hà thẳng tự nhiên từ lúc nhỏ', 'Ha’s hair has always been naturally straight', 'Không ai làm tóc Hà thẳng ra, nét này có sẵn từ nhỏ.', 'Nobody straightened it; it has been that way since early childhood.', true),
              opt('Da Hà rám nắng sau một kì nghỉ hè', 'Ha’s skin got tanned over the summer', 'Con nghĩ xem vì sao da rám, và ở trong nhà vài tháng thì da thế nào.', 'Think about what tanned the skin, and what happens after some months indoors.'),
              opt('Đầu gối Hà có vết sẹo do ngã xe', 'Ha’s knee has a scar from a bike fall', 'Vết sẹo có trước hay sau cú ngã? Gene của Hà có đổi vì cú ngã đó không?', 'Did the scar come before or after the fall? Did the fall change Ha’s genes?'),
              opt('Hà bơi giỏi nhờ tập đều mỗi tuần', 'Ha swims well thanks to weekly practice', 'Con thử hỏi, nếu Hà không tập thì có bơi được không?', 'Ask yourself: could Ha swim without the practice?')
            ],
            explain: q('Dáng tóc chịu ảnh hưởng lớn của gene, do nhiều gene cùng quy định. Bố mẹ tóc xoăn vẫn có thể sinh con tóc thẳng. Da rám, sẹo, tài bơi có được trong đời sống.', 'Hair shape depends strongly on genes, and on many of them. Curly-haired parents can have a straight-haired child. A tan, a scar and swimming skill come from life.')
          },
          {
            id: 'b9gi-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Nhà Minh trồng cà chua, muốn vụ nào cũng tự giữ hạt gieo lại mà cây vẫn đều như vụ trước. Nên mua gói hạt nào?', 'Minh’s family grows tomatoes. They want to save their own seeds each season and still get plants as uniform as before. Which packet should they buy?'),
            options: [
              opt('Gói “giống thuần”, dù năm đầu quả nhỏ hơn', 'A “pure line” pack, even if the first fruit is small', 'Dòng thuần đồng hợp nên hạt giữ lại cho đời sau giống đời trước.', 'A pure line is homozygous, so saved seeds give plants like the last ones.', true),
              opt('Gói “giống lai F₁”, vì năm đầu cây rất đều', 'An “F₁ hybrid” pack, as the first crop is uniform', 'Vụ đầu đều thật. Con nghĩ tiếp: hạt lấy từ cây này là thế hệ nào, và cây này mang hai allele thế nào?', 'The first season is uniform. Think on: which generation are its seeds, and what are its two alleles like?'),
              opt('Gói nào cũng được, vì hạt luôn giống cây mẹ', 'Any pack, as seeds always match their mother', 'Con nhớ lại cây F₁ hoa tím của Mendel: hạt của nó có cho toàn hoa tím không?', 'Remember Mendel’s purple F₁ plants: did all their seeds give purple flowers?'),
              opt('Không gói nào, vì hạt tự giữ không nảy mầm', 'No pack, as home-saved seeds never sprout', 'Nông dân giữ hạt làm giống từ bao đời nay, hạt vẫn nảy mầm.', 'Farmers have saved seeds for ages, and those seeds do sprout.')
            ],
            explain: q('Cây lai F₁ dị hợp ở nhiều gene, nên hạt của nó cho đời F₂ mỗi cây một kiểu. Muốn tự giữ giống thì chọn dòng thuần, rồi lấy hạt ở cây khoẻ.', 'F₁ hybrids are heterozygous for many genes, so their seeds give a mixed F₂. To save seeds, choose a pure line and pick from healthy plants.')
          },
          {
            id: 'b9gi-a3', type: 'open', kind: 'explain',
            prompt: q('Giả sử ở cà chua, R cho quả đỏ, trội hoàn toàn so với r cho quả vàng. Hai cây cùng ra quả đỏ. Chúng có chắc cùng kiểu gene không? Con nêu một cách kiểm tra.',
              'Suppose that in tomatoes R gives red fruit and is completely dominant over r, yellow fruit. Two plants both have red fruit. Must their genotypes be the same? Describe one way to check.'),
            points: [
              q('Cùng kiểu hình quả đỏ, nhưng kiểu gene có thể là RR hoặc Rr.', 'Both show the red phenotype, but the genotype can be RR or Rr.'),
              q('Cho từng cây tự thụ phấn, gieo hạt riêng và xem màu quả đời sau.', 'Let each plant pollinate itself, sow the seeds apart and look at the next generation’s fruit.'),
              q('Cây nào cho đời sau có quả vàng thì cây đó là Rr.', 'A plant whose offspring include yellow fruit is Rr.')
            ],
            model: q('Chưa chắc. Kiểu hình là quả đỏ, còn kiểu gene có thể là RR hoặc Rr. Con cho từng cây tự thụ phấn rồi gieo thật nhiều hạt. Nếu đời sau có cây quả vàng (rr) thì cây ban đầu là Rr. Nếu rất nhiều cây con đều quả đỏ thì cây ban đầu nhiều khả năng là RR.',
              'Not for sure. The phenotype is red fruit, but the genotype can be RR or Rr. Let each plant pollinate itself and sow many seeds. If some offspring have yellow fruit (rr), the first plant is Rr. If a great many offspring are all red, it is most likely RR.'),
            explain: q('Kiểu gene là cặp allele bên trong, kiểu hình là nét biểu hiện. Muốn biết bên trong thì xem đời con.', 'The genotype is the pair of alleles inside, the phenotype is what shows. To learn what is inside, look at the offspring.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'b9gi-r1', front: q('Phân biệt di truyền và biến dị?', 'Distinguish heredity and variation?'), back: q('Di truyền: truyền đạt tính trạng từ bố mẹ sang con. Biến dị: con có đặc điểm khác nhau và khác bố mẹ.', 'Heredity: passing traits from parents to offspring. Variation: offspring differing from parents and each other.') },
          { id: 'b9gi-r2', front: q('Vì sao gene là trung tâm của di truyền học?', 'Why is the gene the center of genetics?'), back: q('Vì hiện tượng di truyền và biến dị ở sinh vật đều do gene (nhân tố di truyền) trong tế bào quy định.', 'Because both heredity and variation are controlled by genes (hereditary factors) in cells.') },
          { id: 'b9gi-r3', front: q('Ý tưởng cốt lõi của Mendel về nhân tố di truyền?', 'Mendel’s core idea about hereditary factors?'), back: q('Mỗi tính trạng do một cặp nhân tố di truyền (cặp gene/allele) quy định và chúng không hoà trộn nhau.', 'Each trait is determined by a pair of hereditary factors (alleles) that never blend.') },
          { id: 'b9gi-r4', front: q('Phân biệt tính trạng trội và tính trạng lặn?', 'Distinguish dominant and recessive traits?'), back: q('Trội biểu hiện ở đồng hợp trội (AA) và dị hợp (Aa); lặn chỉ biểu hiện ở đồng hợp lặn (aa).', 'Dominant appears in AA and Aa; recessive appears only in homozygous recessive aa.') },
          { id: 'b9gi-r5', front: q('Cơ thể thuần chủng và dòng thuần là gì?', 'What are purebred organisms and pure lines?'), back: q('Thuần chủng có cặp allele giống nhau (AA, aa); dòng thuần đồng hợp và di truyền ổn định qua các thế hệ.', 'Purebreds have matching alleles (AA, aa); pure lines are homozygous and breed true stably.') },
          { id: 'b9gi-r6', front: q('Ý nghĩa các kí hiệu P, ×, G, F₁, F₂?', 'Meaning of P, ×, G, F₁, F₂?'), back: q('P: bố mẹ xuất phát; ×: phép lai; G: giao tử; F₁, F₂: thế hệ con lai đời thứ nhất, thứ hai.', 'P: parents; ×: cross; G: gametes; F₁, F₂: first and second offspring generations.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
