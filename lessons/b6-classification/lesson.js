/* [Opus] b6-classification - Phân loại sinh vật và khoá lưỡng phân (KHTN 6, Bài 25 Hệ thống phân loại sinh vật, Bài 26 Khoá lưỡng phân).
 * Original text and drawings (no textbook text or pictures). Terms as in SGK KHTN 6 Kết nối tri thức: phân loại sinh học, đơn vị phân loại
 * (giới, ngành, lớp, bộ, họ, chi (giống), loài, from largest to smallest), tên địa phương, tên khoa học, năm giới (Khởi sinh, Nguyên sinh,
 * Nấm, Thực vật, Động vật), khoá lưỡng phân. The lion's ranks follow SGK Hình 25.2.
 * Picture conventions (tests count them; drawings come from lessons/b6-classification/widgets.js, model.draw):
 *   class="animal animal-<cat|bird|fish|frog|butterfly|worm>"  one animal
 *   class="org org-<mushroom|plant|bacterium|paramecium|amoeba|cell>"  one other living thing / cell
 *   class="face face-<lion|tiger|cat>"  one face        class="rank"  one box of the nested-ranks picture (data-rank)
 *   class="kq"  one question of a key     class="kleaf"  one animal at the end of a key     class="kgroup"  a group still to split
 *   class="badge-yes" / "badge-no"  the yes / no mark on a branch
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var M = KL.widgets['b6-classification/key-lab'].model, D = M.draw;
  var INK = '#1e293b', MUTED = '#64748b', GREEN = '#15803d', RED = '#dc2626', BLUE = '#1d4ed8', PURPLE = '#6d28d9';
  var animal = D.animal, mushroom = D.mushroom, plant = D.plant, bacterium = D.bacterium, paramecium = D.paramecium, amoeba = D.amoeba, cell = D.cell, face = D.face;

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK, anchor: anchor }); }
  function italic(s) { return '<g font-style="italic">' + s + '</g>'; }
  function box(x, y, w, h, fill, stroke, dash) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"' + (dash ? ' stroke-dasharray="7 5"' : '') + '/>';
  }
  function svg(w, h, inner) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + w + '" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }

  /* ---------- hook: six animal cards, and "big or small?" ---------- */
  var figHook = svg(400, 236, M.ALL.map(function (id, i) {
    var o = M.organism(id), x = 40 + i * 64;
    return animal(id, x, 46, 0.95) + lab(x, 98, o.vi, o.en);
  }).join('') +
    box(16, 150, 140, 70, '#fff', MUTED, true) + lab(86, 182, 'con to', 'big ones', INK, 18) +
    box(244, 150, 140, 70, '#fff', MUTED, true) + lab(314, 182, 'con nhỏ', 'small ones', INK, 18) +
    animal('cat', 200, 196, 0.9) + T(200, 158, '?', '?', { size: 28, weight: 800, fill: RED }));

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
  var picSorted = svg(400, 230,
    box(8, 10, 100, 160, '#fef3c7', '#a16207') + thing('mushroom', 58, 55, 0.9) + thing('mushroom2', 58, 125, 0.9) +
    box(116, 10, 100, 160, '#dcfce7', GREEN) + thing('plant', 166, 55, 0.9) + thing('plant2', 166, 125, 0.9) +
    box(224, 10, 168, 160, '#e0f2fe', '#0369a1') +
    ['cat', 'bird', 'fish', 'frog', 'butterfly', 'worm'].map(function (id, i) { return animal(id, 252 + (i % 3) * 56, 55 + Math.floor(i / 3) * 70, 0.8); }).join('') +
    lab(58, 198, 'Nấm', 'Fungi', '#a16207', 18) + lab(166, 198, 'Thực vật', 'Plants', GREEN, 18) + lab(308, 198, 'Động vật', 'Animals', '#0369a1', 18));

  /* ---------- the 7 ranks as nested boxes, with the lion (as in SGK Hình 25.2) ---------- */
  var LION = M.TAXA.lion, RANK_FILL = ['#fef3c7', '#fde68a', '#d9f99d', '#bbf7d0', '#a5f3fc', '#c7d2fe', '#fbcfe8'], RANK_LINE = ['#a16207', '#b45309', '#4d7c0f', GREEN, '#0e7490', '#4338ca', '#be185d'];
  var RANK_VI = ['Giới', 'Ngành', 'Lớp', 'Bộ', 'Họ', 'Giống', 'Loài'], RANK_EN = ['Kingdom', 'Phylum', 'Class', 'Order', 'Family', 'Genus', 'Species'];
  var picRanks = svg(400, 370, M.RANKS.map(function (r, i) {
    var x = 6 + i * 13, y = 6 + i * 42, w = 388 - 2 * i * 13, bottom = 364 - i * 4;
    var vi = RANK_VI[i] + ' ' + LION.viPath[i] + (i === 5 ? ' (' + LION.path[5] + ')' : '');
    return '<g class="rank" data-rank="' + r.id + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (bottom - y) + '" rx="14" fill="' + RANK_FILL[i] + '" stroke="' + RANK_LINE[i] + '" stroke-width="2.5"/>' +
      lab(x + 12, y + 22, vi, RANK_EN[i] + ' ' + LION.path[i], INK, 18, 'start') + '</g>';
  }).join('') + face('lion', 286, 304, 0.95));

  /* ---------- lion, tiger, house cat: who shares the smaller rank? ---------- */
  var picCats = svg(400, 270,
    face('lion', 70, 56, 1.05) + face('tiger', 200, 58, 1.05) + face('cat', 330, 64, 1) +
    lab(70, 116, 'sư tử', 'lion') + lab(200, 116, 'hổ', 'tiger') + lab(330, 116, 'mèo nhà', 'house cat') +
    italic(T(70, 158, 'Panthera leo', 'Panthera leo', { size: 18, weight: 700, fill: PURPLE }) + T(200, 158, 'Panthera tigris', 'Panthera tigris', { size: 18, weight: 700, fill: PURPLE }) +
      T(330, 158, 'Felis catus', 'Felis catus', { size: 18, weight: 700, fill: PURPLE })) +
    '<path d="M22,168 L22,176 L248,176 L248,168" fill="none" stroke="' + BLUE + '" stroke-width="3"/>' + lab(135, 198, 'cùng giống Panthera', 'same genus Panthera', BLUE) +
    '<path d="M14,214 L14,222 L386,222 L386,214" fill="none" stroke="' + GREEN + '" stroke-width="3"/>' + lab(200, 244, 'cùng họ Mèo (Felidae)', 'same family Felidae', GREEN));

  /* ---------- the scientific name: genus + species ---------- */
  var picSci = card(face('lion', 46, 48, 0.75) + lab(84, 42, 'Tên địa phương: sư tử', 'Local name: lion', INK, 18, 'start') +
    italic(T(228, 104, 'Panthera', 'Panthera', { size: 34, weight: 800, fill: PURPLE, anchor: 'end' }) + T(244, 104, 'leo', 'leo', { size: 34, weight: 800, fill: '#be185d', anchor: 'start' })) +
    '<path d="M82,112 L82,120 L226,120 L226,112 M246,112 L246,120 L300,120 L300,112" fill="none" stroke="' + MUTED + '" stroke-width="3"/>' +
    lab(150, 146, 'tên giống (chi)', 'genus name', PURPLE) + lab(150, 186, 'viết hoa chữ đầu', 'capital first letter', PURPLE) +
    lab(292, 146, 'tên loài', 'species name', '#be185d') + lab(292, 186, 'viết thường', 'lower case', '#be185d'), 220);

  /* ---------- five kingdoms ---------- */
  var picProk = card('<path d="M200,20 L200,200" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="8 6"/>' +
    bacterium(100, 66, 1.6) + lab(100, 136, 'Khởi sinh', 'Monera', GREEN, 18) + lab(100, 176, 'đơn bào, nhân sơ', 'one cell, prokaryotic', INK) +
    cell(300, 66, 1.5) + '<path d="M310,66 L338,84" stroke="' + PURPLE + '" stroke-width="2"/>' + lab(366, 98, 'nhân', 'nucleus', PURPLE, 18) +
    lab(300, 136, 'Bốn giới còn lại', 'The other four kingdoms', INK, 18) + lab(300, 176, 'nhân thực', 'eukaryotic', PURPLE), 220);
  var picProtist = card(paramecium(105, 70, 1.8) + amoeba(295, 70, 1.7) +
    lab(105, 136, 'trùng giày', 'paramecium') + lab(295, 136, 'trùng biến hình', 'amoeba') +
    lab(200, 188, 'Nguyên sinh: phần lớn đơn bào', 'Protista: mostly one cell', '#0369a1', 18), 220);
  var picThree = svg(400, 240, mushroom(70, 58, 1.4) + plant(200, 58, 1.4, true) + animal('cat', 330, 60, 1.3) +
    lab(70, 128, 'Nấm', 'Fungi', '#a16207', 18) + lab(200, 128, 'Thực vật', 'Plants', GREEN, 18) + lab(330, 128, 'Động vật', 'Animals', '#0369a1', 18) +
    lab(70, 172, 'đơn bào', 'single-celled', INK) + lab(70, 208, 'hoặc đa bào', 'or many-celled', INK) +
    lab(200, 172, 'đa bào', 'many-celled', INK) + lab(330, 172, 'đa bào', 'many-celled', INK));
  var KG_PIC = [function (x, y, s) { return bacterium(x, y, s); }, function (x, y, s) { return paramecium(x, y, s); }, function (x, y, s) { return mushroom(x, y, s); },
    function (x, y, s) { return plant(x, y, s, true); }, function (x, y, s) { return animal('cat', x, y, s); }];
  var KG_POS = [[70, 46], [200, 46], [330, 46], [135, 160], [265, 160]];
  var picFive = svg(400, 240, M.KINGDOMS.map(function (k, i) {
    var p = KG_POS[i];
    return KG_PIC[i](p[0], p[1], 1.05) + lab(p[0], p[1] + 54, k.vi, k.en, INK, 18);
  }).join(''));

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
    function cellBox(x, y, inner, t1, t2, color) {
      return box(x, y, 186, 210, '#fff', color) + inner + lab(x + 93, y + 150, t1[0], t1[1], color, 18) + lab(x + 93, y + 186, t2[0], t2[1], INK, 18);
    }
    var bars = '';
    for (var i = 0; i < 7; i++) bars += '<rect x="' + (101 - (75 - i * 8)) + '" y="' + (92 + i * 15) + '" width="' + (150 - i * 16) + '" height="12" rx="5" fill="' + RANK_FILL[i] + '" stroke="' + RANK_LINE[i] + '" stroke-width="2"/>';
    var five = [[244, 110], [299, 110], [354, 110], [271, 162], [326, 162]].map(function (p, i) { return KG_PIC[i](p[0], p[1], 0.6); }).join('');
    var mini = '<path d="M101,346 L101,356 M56,356 L146,356 M56,356 L56,384 M146,356 L146,384" stroke="#94a3b8" stroke-width="3" fill="none"/>' +
      '<g class="en"><rect x="56" y="320" width="90" height="26" rx="10" fill="#e0e7ff"/></g><rect x="56" y="302" width="90" height="27" rx="12" fill="#e0e7ff"/>' +
      T(101, 321, 'Có cánh?', 'Wings?', { size: 18, weight: 800, fill: INK }) +
      D.yes(56, 370) + D.no(146, 370) + animal('bird', 56, 406, 0.72) + animal('fish', 146, 406, 0.72);
    return svg(400, 510, lab(200, 34, 'Phân loại sinh vật', 'Classifying living things', INK, 22) +
      cellBox(8, 72, bars, ['Giới → … → loài', 'Kingdom → … → species'], ['7 đơn vị phân loại', '7 ranks'], '#b45309') +
      cellBox(206, 72, five, ['5 giới', '5 kingdoms'], ['Nấm là giới riêng', 'Fungi: own kingdom'], GREEN) +
      cellBox(8, 292, mini, ['Khoá lưỡng phân', 'Dichotomous key'], ['mỗi bước tách đôi', 'split in two each step'], BLUE) +
      cellBox(206, 292, face('lion', 299, 330, 0.7) + italic(T(299, 396, 'Panthera leo', 'Panthera leo', { size: 22, weight: 800, fill: PURPLE })),
        ['Tên khoa học', 'Scientific name'], ['tên giống + tên loài', 'genus + species'], PURPLE));
  })();

  KL.registerLesson({
    id: 'b6-classification',
    version: 4,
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
        intro: q('Có hai trò. Ở trò 1, con chọn một con vật rồi trả lời các câu có hoặc không theo khoá để tìm tên nó. Ở trò 2, con tự chọn câu hỏi để lập khoá cho 6 con vật.',
          'There are two games. In game 1, pick an animal and answer the yes-or-no questions of the key to find its name. In game 2, choose your own questions to build a key for the 6 animals.'),
        widget: 'b6-classification/key-lab',
        tasks: [
          { id: 'walk', auto: true, text: q('Trò 1: chọn một con vật, nhìn kĩ hình rồi bấm “Có” hoặc “Không” đến khi khoá gọi đúng tên nó.', 'Game 1: pick an animal, look closely, and press “Yes” or “No” until the key names it correctly.') },
          { id: 'three', auto: true, text: q('Trò 1: tìm đúng ít nhất 3 con vật khác nhau. Mỗi con cần mấy câu hỏi?', 'Game 1: find at least 3 different animals correctly. How many questions does each one need?') },
          { id: 'vague', auto: true, text: q('Trò 2: thử bấm câu “To hay nhỏ?” hoặc “Có cánh hay to?”. Vì sao máy không nhận?', 'Game 2: try “Big or small?” or “Has wings, or is big?”. Why does the machine refuse it?') },
          { id: 'build', auto: true, text: q('Trò 2: tách tiếp đến khi mỗi nhóm chỉ còn một con vật. Khoá của con có mấy câu hỏi?', 'Game 2: keep splitting until every group has one animal. How many questions does your key have?') }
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
            { svg: picCats, alt: q('Sư tử, hổ và mèo nhà. Sư tử và hổ cùng giống Panthera. Cả ba cùng họ Mèo.', 'A lion, a tiger and a house cat. The lion and tiger share the genus Panthera. All three share the family Felidae.'),
              text: q('Sư tử và hổ cùng giống Panthera. Mèo nhà chỉ cùng họ Mèo. Chung đơn vị càng nhỏ thì càng giống nhau.', 'The lion and tiger share the genus Panthera. The house cat only shares the cat family. The smaller the shared rank, the more alike.') },
            { svg: picSci, alt: q('Tên địa phương là sư tử. Tên khoa học là Panthera leo: Panthera là tên giống, viết hoa chữ đầu; leo là tên loài, viết thường.', 'The local name is lion. The scientific name is Panthera leo: Panthera is the genus, with a capital letter; leo is the species, in lower case.'),
              text: q('Ngoài tên địa phương, mỗi loài có một tên khoa học riêng: tên giống viết hoa chữ đầu, rồi tên loài viết thường.', 'Besides a local name, each species has its own scientific name: the genus with a capital letter, then the species in lower case.') }
          ] },
          { type: 'callout', kind: 'tip', text: q('Đơn vị **chi** ở động vật thường gọi là **giống**. Hai tên này chỉ cùng một đơn vị. Tên khoa học in sách được viết nghiêng.',
            'In Vietnamese the genus has one name for plants and another for animals. Both mean the same rank. Scientific names are printed in italics.') },
          { type: 'check', question: { id: 'c-rank', type: 'mcq',
            prompt: q('Bộ Ăn thịt và họ Mèo, đơn vị nào chứa đơn vị kia?', 'Order Carnivora and family Felidae: which one contains the other?'),
            options: [
              { text: q('Bộ chứa họ', 'The order contains the family'), correct: true, feedback: q('Đúng. Thứ tự từ lớn đến nhỏ là giới, ngành, lớp, bộ, họ, chi (giống), loài, nên bộ lớn hơn họ.', 'Right. From largest to smallest: kingdom, phylum, class, order, family, genus, species. The order is bigger than the family.') },
              { text: q('Họ chứa bộ', 'The family contains the order'), feedback: q('Đảo ngược rồi. Bộ Ăn thịt còn có họ Chó, họ Gấu… nên bộ phải lớn hơn họ Mèo.', 'That is backwards. Carnivora also holds the dog family, the bear family… so the order is bigger than the cat family.') },
              { text: q('Hai đơn vị bằng nhau', 'They are the same size'), feedback: q('Mỗi đơn vị nằm trong đơn vị lớn hơn nó một bậc. Họ nằm trong bộ.', 'Each rank sits inside the one above it. A family sits inside an order.') }
            ],
            explain: q('Bảy đơn vị từ lớn đến nhỏ: giới, ngành, lớp, bộ, họ, chi (giống), loài.', 'The seven ranks from largest to smallest: kingdom, phylum, class, order, family, genus, species.') } },
          { type: 'chain', title: q('Năm giới sinh vật', 'The five kingdoms'), items: [
            { svg: picProk, alt: q('Bên trái là vi khuẩn, không có nhân: giới Khởi sinh, đơn bào, nhân sơ. Bên phải là tế bào có nhân: bốn giới còn lại, nhân thực.', 'Left: a bacterium with no nucleus, kingdom Monera, single-celled and prokaryotic. Right: a cell with a nucleus, the other four kingdoms, eukaryotic.'),
              text: q('Giới **Khởi sinh** (như vi khuẩn): cơ thể đơn bào, nhân sơ. Bốn giới còn lại đều nhân thực.', 'Kingdom **Monera** (like bacteria): single-celled, prokaryotic. The other four kingdoms are all eukaryotic.') },
            { svg: picProtist, alt: q('Trùng giày và trùng biến hình, mỗi con là một tế bào có nhân: giới Nguyên sinh.', 'A paramecium and an amoeba, each one cell with a nucleus: kingdom Protista.'),
              text: q('Giới **Nguyên sinh** (như trùng giày, trùng biến hình): phần lớn là cơ thể đơn bào, nhân thực.', 'Kingdom **Protista** (like paramecium, amoeba): mostly single-celled, eukaryotic.') },
            { svg: picThree, alt: q('Cây nấm: giới Nấm, đơn bào hoặc đa bào. Cây hoa: giới Thực vật, đa bào. Con mèo: giới Động vật, đa bào.', 'A mushroom: kingdom Fungi, single-celled or many-celled. A flowering plant: kingdom Plantae, many-celled. A cat: kingdom Animalia, many-celled.'),
              text: q('Giới **Nấm** có loài đơn bào, có loài đa bào. Giới **Thực vật** và giới **Động vật** là cơ thể đa bào.', 'Kingdom **Fungi** has single-celled and many-celled members. Kingdoms **Plantae** and **Animalia** are many-celled.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Nấm là thực vật.”** Chưa đúng. Nấm không có màu xanh của diệp lục, không tự làm ra chất dinh dưỡng như cây. Nấm lấy chất dinh dưỡng từ gỗ mục, đất, thức ăn. Vì vậy nấm thuộc một giới riêng: **giới Nấm**.',
            '**“Mushrooms are plants.”** Not quite. Fungi have no green chlorophyll and cannot make their own food like plants. They take food from rotting wood, soil or leftovers. So fungi have a kingdom of their own: **Fungi**.') },
          { type: 'chain', title: q('Lập khoá lưỡng phân', 'Building a dichotomous key'), items: [
            { svg: picStep1, alt: q('Câu hỏi “Có chân?” tách 6 con vật: nhánh có là mèo, chim, ếch, bướm; nhánh không là cá và giun.', 'The question “Legs?” splits the 6 animals: yes is cat, bird, frog, butterfly; no is fish and worm.'),
              text: q('Bước 1: chọn **một** đặc điểm đối lập (có chân hay không có chân) để tách cả nhóm thành hai.', 'Step 1: choose **one** feature with two opposite answers (legs or no legs) to split the whole group in two.') },
            { svg: picStep2, alt: q('Nhóm có chân được tách bằng câu “Có cánh?”: chim, bướm và mèo, ếch. Nhóm không chân tách bằng “Có vây?”: cá và giun.', 'The legged group is split by “Wings?”: bird, butterfly and cat, frog. The legless group is split by “Fins?”: fish and worm.'),
              text: q('Bước 2: tách tiếp từng nhóm nhỏ, mỗi lần chỉ hỏi một đặc điểm.', 'Step 2: keep splitting each smaller group, asking about one feature each time.') },
            { svg: picKey, alt: KEY_ALT,
              text: q('Khi mỗi nhóm chỉ còn một loài, ta có khoá lưỡng phân: 6 con vật cần 5 câu hỏi.', 'When each group has one species left, the dichotomous key is done: 6 animals need 5 questions.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Câu hỏi nào cũng dùng được.”** Không. “To hay nhỏ?” không có câu trả lời chắc chắn. “Có cánh hay to?” ghép hai đặc điểm không đối lập. Mỗi câu chỉ hỏi một đặc điểm: có hay không có.',
            '**“Any question will do.”** No. “Big or small?” has no fixed answer. “Wings, or big?” joins two features that are not opposites. Each question asks about one feature: has it or not.') },
          { type: 'check', question: { id: 'c-split', type: 'mcq',
            prompt: q('Câu hỏi nào tách được cá chép và giun đất thành hai nhóm?', 'Which question splits the carp and the earthworm into two groups?'),
            options: [
              { text: q('Có vây hay không có vây?', 'Fins or no fins?'), correct: true, feedback: q('Đúng. Cá chép có vây, giun đất không có vây, nên mỗi nhánh có đúng một con.', 'Right. The carp has fins and the earthworm does not, so each branch gets exactly one animal.') },
              { text: q('Con nào to hơn con nào?', 'Which one is bigger?'), feedback: q('Có con giun dài hơn con cá nhỏ. Câu “to hơn” không có câu trả lời chắc chắn.', 'Some worms are longer than a small fish. “Bigger” has no fixed answer.') },
              { text: q('Có cánh hay không có cánh?', 'Wings or no wings?'), feedback: q('Cả hai đều không có cánh, nên cả hai rơi vào cùng một nhánh. Nhóm không tách được.', 'Neither has wings, so both fall into the same branch. The group does not split.') }
            ],
            explain: q('Câu hỏi tốt chia nhóm thành hai phần, mỗi phần có ít nhất một con, theo một đặc điểm ai nhìn cũng thấy.', 'A good question splits the group into two parts, each with at least one animal, using a feature anyone can see.') } },
          { type: 'callout', kind: 'model', text: q('Năm giới là cách xếp nhiều nhà khoa học dùng, do R.H. Whittaker đề xuất năm 1969. Trước đó người ta chỉ chia hai giới: Thực vật và Động vật. Nay có nhà khoa học còn chia theo ba lãnh giới.',
            'Five kingdoms is a system many scientists use, proposed by R.H. Whittaker in 1969. Before that, people used only two: plants and animals. Today some scientists use three domains instead.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ “Phân loại sinh vật” có bốn ô: bảy đơn vị phân loại từ giới đến loài; năm giới; khoá lưỡng phân với câu “Có cánh?” tách chim và cá; tên khoa học Panthera leo gồm tên giống và tên loài.',
            'Map “Classifying living things” with four boxes: seven ranks from kingdom to species; five kingdoms; a dichotomous key where “Wings?” splits a bird from a fish; the scientific name Panthera leo, genus plus species.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picSorted, alt: q('Mười sinh vật xếp vào ba nhóm Nấm, Thực vật, Động vật.', 'Ten living things sorted into Fungi, Plants and Animals.'),
            text: q('Phân loại: xếp sinh vật có đặc điểm chung vào cùng nhóm.', 'Classifying: put living things with shared features together.') },
          { svg: picRanks, alt: q('Bảy hộp lồng nhau từ giới đến loài, trong cùng là sư tử.', 'Seven nested boxes from kingdom to species, with the lion inside.'),
            text: q('Giới, ngành, lớp, bộ, họ, chi (giống), loài: từ lớn đến nhỏ.', 'Kingdom, phylum, class, order, family, genus, species: largest to smallest.') },
          { svg: picFive, alt: q('Năm giới: Khởi sinh, Nguyên sinh, Nấm, Thực vật, Động vật.', 'Five kingdoms: Monera, Protista, Fungi, Plantae, Animalia.'),
            text: q('Năm giới: Khởi sinh, Nguyên sinh, Nấm, Thực vật, Động vật.', 'Five kingdoms: Monera, Protista, Fungi, Plantae, Animalia.') },
          { svg: picSci, alt: q('Panthera leo: tên giống viết hoa chữ đầu, tên loài viết thường.', 'Panthera leo: genus with a capital letter, species in lower case.'),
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
            prompt: q('Xếp các đơn vị phân loại từ lớn đến nhỏ.', 'Put these ranks in order from largest to smallest.'),
            items: [
              { text: q('ngành', 'phylum') }, { text: q('lớp', 'class') }, { text: q('bộ', 'order') },
              { text: q('họ', 'family') }, { text: q('chi (giống)', 'genus') }, { text: q('loài', 'species') }
            ],
            wrongFeedback: q('Nhớ hình các hộp lồng nhau: hộp ngoài cùng lớn nhất, loài nằm trong cùng.', 'Think of the nested boxes: the outer box is largest, the species is innermost.'),
            explain: q('Thứ tự đầy đủ: giới, ngành, lớp, bộ, họ, chi (giống), loài.', 'The full order: kingdom, phylum, class, order, family, genus, species.') },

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
              svg: '<svg viewBox="0 0 400 356" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="356" rx="16" fill="#f8fafc"/>' +
                '<rect x="14" y="14" width="372" height="68" rx="14" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>' +
                KL.svg.t(200, 45, 'Tế bào nhân sơ (bài Tế bào)', 'Prokaryotic cell (Cells)', { size: 22, weight: 700, fill: '#b45309' }) +
                KL.svg.arrow(200, 86, 200, 108, '#15803d', 4) +
                '<rect x="14" y="112" width="372" height="68" rx="14" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/>' +
                KL.svg.t(200, 143, 'Vi khuẩn: đơn bào', 'Bacteria: one cell', { size: 22, weight: 700, fill: '#15803d' }) +
                KL.svg.arrow(200, 184, 200, 206, '#0369a1', 4) +
                '<rect x="14" y="210" width="372" height="68" rx="14" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>' +
                KL.svg.t(200, 241, 'Giới Khởi sinh (5 giới)', 'Kingdom Monera (5 kingdoms)', { size: 22, weight: 700, fill: '#0369a1' }) +
                KL.svg.t(200, 316, 'Nhân sơ → giới Khởi sinh', 'Prokaryote → kingdom Monera', { size: 22, weight: 700, fill: '#1e293b' }) +
                '</svg>',
              alt: q('Sơ đồ nối bài Tế bào: đặc điểm tế bào nhân sơ và đơn bào giúp xếp vi khuẩn vào giới Khởi sinh trong 5 giới sinh vật.', 'Bridge diagram to Cells: prokaryotic single-celled structure places bacteria in kingdom Monera among the 5 kingdoms.')
            },
            prompt: q('Vi khuẩn là cơ thể đơn bào, nhân sơ. Vi khuẩn thuộc giới nào?', 'A bacterium is single-celled and prokaryotic. Which kingdom is it in?'),
            options: [
              { text: q('Giới Khởi sinh', 'Monera'), correct: true, feedback: q('Đúng. Chỉ giới Khởi sinh có tế bào nhân sơ (chưa có nhân hoàn chỉnh).', 'Right. Only Monera has prokaryotic cells (no true nucleus).') },
              { text: q('Giới Nguyên sinh, vì cũng đơn bào', 'Protista, since it is also one cell'), feedback: q('Nguyên sinh phần lớn đơn bào nhưng nhân thực, có nhân rõ ràng. Vi khuẩn thì nhân sơ.', 'Protists are mostly single-celled but eukaryotic, with a real nucleus. Bacteria are prokaryotic.') },
              { text: q('Giới Nấm, vì cũng rất nhỏ', 'Fungi, since it is also tiny'), feedback: q('Nhỏ không phải là đặc điểm để xếp giới. Nấm có tế bào nhân thực.', 'Size is not how kingdoms are decided. Fungi have eukaryotic cells.') }
            ],
            explain: q('Nhân sơ hay nhân thực tách giới Khởi sinh khỏi bốn giới còn lại.', 'Prokaryotic or eukaryotic separates Monera from the other four kingdoms.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Bạn Nam viết tên khoa học của sư tử là “panthera Leo”. Nam viết sai ở đâu?', 'Nam writes the lion\'s scientific name as “panthera Leo”. What is wrong?'),
            options: [
              { text: q('Đảo chỗ viết hoa: phải là “Panthera leo”', 'Capitals swapped: it should be “Panthera leo”'), correct: true, feedback: q('Đúng. Tên giống viết hoa chữ đầu, tên loài viết thường.', 'Right. The genus starts with a capital letter, the species is all lower case.') },
              { text: q('Không sai, tên khoa học viết hoa tuỳ ý', 'Nothing, capitals are up to you'), feedback: q('Tên khoa học có quy tắc chung cho cả thế giới, nên không viết tuỳ ý được.', 'Scientific names follow one rule for the whole world, so capitals are not a free choice.') },
              { text: q('Phải dùng tên địa phương “sư tử” cho đúng', 'He must use the local name “lion”'), feedback: q('Tên địa phương mỗi nơi một khác. Tên khoa học mới là tên chung cho mọi nước.', 'Local names change from place to place. The scientific name is the one shared by every country.') }
            ],
            explain: q('Tên khoa học: tên giống (chi) viết hoa chữ đầu, tên loài viết thường, cả hai viết nghiêng.', 'A scientific name: the genus with a capital letter, the species in lower case, both in italics.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Thêm con chuồn chuồn (6 chân, 4 cánh, không có lông vũ) vào khoá 6 con vật. Đi theo khoá, chuồn chuồn đến ô nào?', 'Add a dragonfly (6 legs, 4 wings, no feathers) to the key for 6 animals. Following the key, where does it end up?'),
            figure: { svg: picKey, alt: KEY_ALT },
            options: [
              { text: q('Ô bướm, cần thêm câu hỏi', 'The butterfly box: add a question'), correct: true, feedback: q('Đúng. Có chân, có cánh, không lông vũ thì tới ô bướm. Cần thêm một câu để tách chuồn chuồn với bướm.', 'Right. Legs, wings, no feathers leads to the butterfly. One more question is needed to split the dragonfly from the butterfly.') },
              { text: q('Ô chim, vì chim cũng có cánh', 'The bird box, birds have wings too'), feedback: q('Sau câu “Có cánh?” còn câu “Có lông vũ?”. Chuồn chuồn không có lông vũ.', 'After “Wings?” comes “Feathers?”. A dragonfly has no feathers.') },
              { text: q('Ô ếch, vì không có lông mao', 'The frog box, it has no fur'), feedback: q('Câu “Có lông mao?” chỉ dành cho nhánh không có cánh. Chuồn chuồn có cánh.', '“Fur?” is only asked on the branch without wings. A dragonfly has wings.') }
            ],
            explain: q('Khoá chỉ đúng cho nhóm sinh vật đã lập. Thêm một loài mới thì phải thêm câu hỏi.', 'A key only works for the group it was built for. A new species needs a new question.') },

          { id: 'p-split', type: 'mcq', kind: 'explain',
            prompt: q('Nhóm chỉ còn mèo và ếch. Câu hỏi nào tách được hai con này?', 'Only the cat and the frog are left. Which question splits them?'),
            options: [
              { text: q('Có lông mao hay không có lông mao?', 'Fur or no fur?'), correct: true, feedback: q('Đúng. Mèo có lông mao, ếch có da trần, nên mỗi nhánh một con.', 'Right. The cat has fur, the frog has bare skin, so one animal per branch.') },
              { text: q('Có 4 chân hay không có 4 chân?', 'Four legs or not four legs?'), feedback: q('Mèo và ếch đều có 4 chân, nên cả hai vào cùng một nhánh.', 'The cat and the frog both have 4 legs, so they go down the same branch.') },
              { text: q('Con nào trông dễ thương hơn con nào?', 'Which one looks cuter?'), feedback: q('Mỗi người trả lời một kiểu. Khoá cần đặc điểm ai nhìn cũng thấy giống nhau.', 'Everyone answers differently. A key needs a feature everyone sees the same way.') }
            ],
            explain: q('Câu hỏi tốt: một đặc điểm, hai câu trả lời đối lập, mỗi nhánh có ít nhất một con.', 'A good question: one feature, two opposite answers, at least one animal on each branch.') },

          { id: 'p-related', type: 'mcq', kind: 'explain',
            prompt: q('Sư tử (Panthera leo), hổ (Panthera tigris), mèo nhà (Felis catus). Sư tử gần với con nào hơn?', 'Lion (Panthera leo), tiger (Panthera tigris), house cat (Felis catus). Which is the lion closer to?'),
            options: [
              { text: q('Hổ, vì cùng giống Panthera', 'The tiger: same genus Panthera'), correct: true, feedback: q('Đúng. Tên khoa học cho thấy ngay: sư tử và hổ chung tên giống Panthera.', 'Right. The names show it: the lion and tiger share the genus name Panthera.') },
              { text: q('Mèo nhà, vì cùng họ Mèo', 'The house cat: same cat family'), feedback: q('Cả ba đều cùng họ Mèo. Sư tử và hổ còn chung cả giống, là đơn vị nhỏ hơn họ.', 'All three share the cat family. The lion and tiger also share the genus, which is smaller than the family.') },
              { text: q('Gần cả hai như nhau', 'Equally close to both'), feedback: q('Hãy nhìn phần đầu tên khoa học: hai con chung “Panthera”, con còn lại là “Felis”.', 'Look at the first part of the names: two share “Panthera”, the other is “Felis”.') }
            ],
            explain: q('Chung đơn vị phân loại càng nhỏ thì hai loài càng giống nhau.', 'The smaller the rank two species share, the more alike they are.') },

          { id: 'p-count', type: 'numeric', kind: 'compute',
            prompt: q('Lập khoá lưỡng phân cho 6 con vật đến khi mỗi nhóm còn một con. Khoá có mấy câu hỏi?', 'A dichotomous key splits 6 animals until each group has one. How many questions does it have?'),
            answer: 5, tolerance: 0,
            commonErrors: [
              { value: 6, feedback: q('Mỗi câu hỏi tách một nhóm thành hai, tức là thêm đúng một nhóm. Từ 1 nhóm lên 6 nhóm chỉ cần thêm 5 lần.', 'Each question splits one group into two, adding exactly one group. Going from 1 group to 6 takes 5 splits.') },
              { value: 3, feedback: q('3 là số câu dài nhất trên một đường đi, không phải số câu của cả khoá. Hãy đếm mọi câu hỏi trên sơ đồ.', '3 is the most questions on one path, not the number in the whole key. Count every question on the chart.') }
            ],
            wrongFeedback: q('Bắt đầu với 1 nhóm. Mỗi câu hỏi làm số nhóm tăng thêm 1. Cần mấy câu để có 6 nhóm?', 'Start with 1 group. Each question adds 1 group. How many questions to reach 6 groups?'),
            explain: q('Mỗi câu hỏi thêm một nhóm: 1 nhóm thành 6 nhóm cần 6 − 1 = 5 câu.', 'Each question adds one group: from 1 to 6 groups takes 6 − 1 = 5 questions.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Phân loại có mặt cả ở chợ, trong vườn và trong bếp nhà con.', 'Classification is everywhere: at the market, in the garden and in your kitchen.'),
        figure: { svg: picKey, alt: KEY_ALT, caption: q('Khoá lưỡng phân cho 6 con vật.', 'A dichotomous key for 6 animals.') },
        questions: [
          { id: 'a-names', type: 'mcq', kind: 'real-world',
            prompt: q('Miền Bắc gọi “cá quả”, miền Nam gọi “cá lóc”. Nhà khoa học khắp thế giới gọi loài cá này thế nào để khỏi nhầm?', 'This snakehead fish has one local name in northern Vietnam and another in the south. How do scientists everywhere name it to avoid mix-ups?'),
            options: [
              { text: q('Dùng chung một tên khoa học', 'One shared scientific name'), correct: true, feedback: q('Đúng. Loài cá này có tên khoa học Channa striata, nước nào cũng dùng tên đó.', 'Right. Its scientific name is Channa striata, and every country uses it.') },
              { text: q('Gọi “cá quả” vì tên đó có trước', 'The northern name, as it came first'), feedback: q('Tên địa phương nào cũng chỉ đúng ở một vùng. Nhà khoa học cần một tên chung.', 'Any local name only works in one area. Scientists need one shared name.') },
              { text: q('Mỗi nước gọi theo tiếng của mình', 'Each country uses its own word'), feedback: q('Như vậy thì người nước này không biết người nước kia nói về loài nào.', 'Then people from different countries could not tell which species the others meant.') }
            ],
            explain: q('Mỗi loài có thể có nhiều tên địa phương nhưng chỉ có một tên khoa học.', 'A species may have many local names but only one scientific name.') },

          { id: 'a-walk', type: 'mcq', kind: 'real-world',
            prompt: q('Trong vườn, con gặp một con vật có 4 chân, không có cánh, người phủ lông mao. Đi theo khoá, con đến ô nào?', 'In the garden you meet an animal with 4 legs, no wings and a body covered in fur. Following the key, where do you end up?'),
            options: [
              { text: q('Ô mèo', 'The cat box'), correct: true, feedback: q('Đúng. Có chân, không có cánh, có lông mao thì tới ô mèo.', 'Right. Legs, no wings, fur: the cat box.') },
              { text: q('Ô ếch', 'The frog box'), feedback: q('Ếch cũng 4 chân, nhưng ếch có da trần, không có lông mao. Ở câu “Có lông mao?” con phải chọn “có”.', 'A frog has 4 legs too, but bare skin, no fur. At “Fur?” the answer is “yes”.') },
              { text: q('Ô chim', 'The bird box'), feedback: q('Con vật này không có cánh, nên ngay câu “Có cánh?” đã rẽ sang nhánh khác với chim.', 'This animal has no wings, so at “Wings?” it already goes a different way from the bird.') }
            ],
            explain: q('Đi theo khoá: trả lời từng câu đúng với đặc điểm thật của con vật.', 'Follow the key by answering each question with the animal\'s real features.') },

          { id: 'a-mushroom', type: 'mcq', kind: 'real-world',
            prompt: q('Mẹ mua nấm hương ở quầy rau. Theo khoa học, nấm hương thuộc giới nào?', 'Mum buys shiitake mushrooms at the vegetable stall. Scientifically, which kingdom are they in?'),
            options: [
              { text: q('Giới Nấm', 'Fungi'), correct: true, feedback: q('Đúng. Chợ bán nấm cùng rau cho tiện, nhưng nấm không có diệp lục và thuộc giới Nấm.', 'Right. Markets sell mushrooms next to vegetables for convenience, but fungi have no chlorophyll and form their own kingdom.') },
              { text: q('Giới Thực vật, vì bán cùng rau', 'Plantae, since they are sold with vegetables'), feedback: q('Cách chợ xếp hàng không phải cách khoa học phân loại. Nấm không tự làm ra chất dinh dưỡng như rau.', 'How a market arranges food is not how science classifies. Mushrooms cannot make their own food like vegetables.') },
              { text: q('Giới Động vật, vì không màu xanh', 'Animalia, since they are not green'), feedback: q('Không màu xanh chưa đủ để là động vật. Nấm không tự di chuyển, không ăn mồi như động vật.', 'Not being green does not make something an animal. Mushrooms do not move about or catch food like animals.') }
            ],
            explain: q('Nấm có giới riêng: giới Nấm, khác cả thực vật lẫn động vật.', 'Fungi have their own kingdom, different from both plants and animals.') }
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
          { id: 'fungi-myth', front: q('Vì sao nấm không phải thực vật?', 'Why are mushrooms not plants?'),
            back: q('Nấm không có diệp lục, không tự làm ra chất dinh dưỡng. Nấm thuộc giới Nấm.', 'Fungi have no chlorophyll and cannot make their own food. They belong to kingdom Fungi.') },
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
  "q": "c-split",
  "img": "carp-and-earthworm",
  "h": 225,
  "alt": {
   "vi": "Một con cá chép màu bạc bơi sát mép ao nước trong, bên bờ đất ẩm ngay cạnh có một con giun đất màu nâu đang bò.",
   "en": "A silver common carp swimming near the edge of a clear pond with a brown earthworm crawling on damp soil along the bank."
  }
 },
 {
  "q": "p-split",
  "img": "cat-and-frog",
  "h": 225,
  "alt": {
   "vi": "Một con mèo mướp lông cam ngồi yên trên phiến đá trong vườn, bên cạnh là một con ếch nhỏ màu xanh trên thảm cỏ.",
   "en": "An orange tabby cat sitting on a garden stone next to a small green frog resting on green grass."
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
  "q": "a-names",
  "img": "snakehead-fish-pond",
  "h": 225,
  "alt": {
   "vi": "Một con cá lóc thân có đốm sẫm đang bơi ngang trong làn nước ngọt trong xanh có rong cỏ ở Việt Nam.",
   "en": "A single dark spotted snakehead fish swimming in clear shallow freshwater among green aquatic plants in Vietnam."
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
