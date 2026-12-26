/* m9-sample-space — Phép thử ngẫu nhiên, không gian mẫu và xác suất của biến cố
 * (Toán 9 tập hai, Chương VIII Bài 25–26, Kết nối tri thức; trang 56–66).
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 * v2: new situations and number sets; every count and probability is recounted from the full sample space in tests/m9-sample-space.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1e3a8a', GREY = '#64748b';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function rect(cls, x, y, w, h, fill, line, more) { return '<rect class="' + cls + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + fill + '" stroke="' + line + '" stroke-width="2.5"' + (more || '') + '/>'; }
  function path(d, color, w, more) { return '<path d="' + d + '" fill="none" stroke="' + (color || INK) + '" stroke-width="' + (w || 2.5) + '" stroke-linecap="round" stroke-linejoin="round"' + (more || '') + '/>'; }
  function at(x, y, k, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + inner + '</g>'; }

  /* Things: a coin with its letter, a die, a shirt (plain, striped, dotted), long trousers or shorts */
  function coin(x, y, side, fill) { return '<circle class="coin" data-side="' + side + '" cx="' + x + '" cy="' + y + '" r="28" fill="' + (fill || '#fde68a') + '" stroke="#92400e" stroke-width="2.5"/>' + (side === 'S' ? lab(x, y - 4, 'S', 'H') : lab(x, y - 4, 'N', 'T')); }
  var PIPS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
  function die(x, y, n, fill, line) {
    return '<rect class="die" data-n="' + n + '" x="' + (x - 30) + '" y="' + (y - 30) + '" width="60" height="60" rx="12" fill="' + fill + '" stroke="' + line + '" stroke-width="3"/>' +
      PIPS[n].map(function (p) { return '<circle cx="' + (x + 16 * p[0]) + '" cy="' + (y + 16 * p[1]) + '" r="5.5" fill="' + line + '"/>'; }).join('');
  }
  function shirt(k) {
    var s = '<path class="shirt" data-k="' + k + '" d="M-12,-24 L-34,-12 L-26,4 L-18,0 V26 H18 V0 L26,4 L34,-12 L12,-24 Q0,-14 -12,-24 Z" fill="' + ['#fecaca', '#fde68a', '#bbf7d0'][k] + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>';
    if (k === 1) s += path('M-17,2 H17 M-17,10 H17 M-17,18 H17', '#92400e', 3);
    if (k === 2) s += [[-9, 0], [9, 0], [0, 9], [-9, 18], [9, 18]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3" fill="#166534"/>'; }).join('');
    return s;
  }
  function pants(k) { return k ? '<path class="pants" data-k="1" d="M-15,-14 H15 L21,10 H3 L0,-1 L-3,10 H-21 Z" fill="#bfdbfe" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' : '<path class="pants" data-k="0" d="M-15,-24 H15 L19,26 H5 L0,-6 L-5,26 H-19 Z" fill="#c7d2fe" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>'; }

  /* Hook: what An counted, not the answer */
  var picHook = card(lab(200, 32, 'An đếm được 3 loại', 'An counts 3 kinds') +
    [['S', 'S'], ['S', 'N'], ['N', 'N']].map(function (p, i) { var x = 8 + 130 * i; return rect('kind', x, 74, 124, 78, '#ffffff', GREY) + coin(x + 32, 113, p[0]) + coin(x + 92, 113, p[1]); }).join(''), 168);
  /* Card: coin one on top, coin two below, all four outcomes */
  var picCoins = card([['S', 'S'], ['S', 'N'], ['N', 'S'], ['N', 'N']].map(function (p, i) { var x = 14 + 95 * i; return rect('outcome', x, 14, 87, 152, '#ffffff', GREY) + coin(x + 43.5, 54, p[0]) + coin(x + 43.5, 124, p[1], '#e2e8f0'); }).join(''), 180);

  /* Reasoning 1 and 2: a dark wardrobe, then every shirt with every pair of trousers */
  var picCloset = card(rect('wardrobe', 50, 14, 300, 196, '#cbd5e1', INK) + path('M60,40 H340 M50,124 H350', INK, 4) +
    [0, 1, 2].map(function (k) { return at(110 + 90 * k, 82, 1.1, path('M0,-26 V-38', INK, 3) + shirt(k)); }).join('') + at(150, 168, 1.1, pants(0)) + at(250, 158, 1.1, pants(1)), 224);
  var picTree = card([0, 1, 2].map(function (i) {
    var y = 54 + 100 * i;
    return path('M24,154 L88,' + y, GREY) + at(126, y, 1, shirt(i)) + [0, 1].map(function (j) { var z = y - 24 + 48 * j; return path('M166,' + y + ' L226,' + z, GREY) + at(254, z, 0.8, pants(j)) + path('M282,' + z + ' H318', GREY) + same(342, z + 8, String(2 * i + j + 1), BLUE); }).join('');
  }).join('') + '<circle cx="24" cy="154" r="7" fill="' + INK + '"/>', 308);

  /* Reasoning 3: (2, 5) and (5, 2) on a red die and a blue die */
  function twoDice(x, a, b) { return die(x - 38, 100, a, '#fecaca', RED) + die(x + 38, 100, b, '#dbeafe', BLUE) + lab(x - 38, 32, 'đỏ', 'red', RED) + lab(x + 38, 32, 'xanh', 'blue', BLUE) + same(x, 164, '(' + a + ', ' + b + ')'); }
  var picOrder = card(twoDice(92, 2, 5) + twoDice(308, 5, 2) + same(200, 108, '≠', RED), 182);
  /* Reasoning 4: two cards taken together */
  function hand(x, a, b) { return '<circle cx="' + x + '" cy="82" r="72" fill="#ffffff" stroke="' + GREY + '" stroke-width="2.5" stroke-dasharray="7 5"/>' + [a, b].map(function (n, i) { return rect('card', x - 47 + 50 * i, 50, 44, 64, '#fef3c7', '#92400e') + same(x - 25 + 50 * i, 90, String(n)); }).join('') + same(x, 186, '{' + a + ', ' + b + '}'); }
  var picPair = card(hand(98, 1, 2) + hand(302, 2, 1) + same(200, 90, '=', GREEN), 204);

  /* Reasoning 5: the six outfits, those without the striped shirt are ticked */
  var picFav = card([0, 1, 2].map(function (i) {
    return [0, 1].map(function (j) {
      var x = 14 + 126 * i, y = 12 + 84 * j, ok = i !== 1;
      return rect('outfit' + (ok ? ' ok' : ''), x, y, 120, 78, ok ? '#dcfce7' : '#ffffff', ok ? GREEN : GREY, ok ? '' : ' stroke-dasharray="6 5"') + at(x + 32, y + 40, 0.75, shirt(i)) + at(x + 74, y + 40, 0.75, pants(j)) + (ok ? path('M' + (x + 95) + ',' + (y + 18) + ' l6,7 l11,-14', GREEN, 4) : '');
    }).join('');
  }).join('') + same(200, 212, 'n(A) = 4,  n(Ω) = 6', GREEN), 228);
  var picFormula = card('<rect x="40" y="14" width="320" height="112" rx="14" fill="#ffffff" stroke="' + BLUE + '" stroke-width="2.5"/>' + same(126, 78, 'P(A) =', BLUE) + same(240, 56, 'n(A)', GREEN) + path('M200,71 H280', INK) + same(240, 104, 'n(Ω)', BLUE) + same(200, 162, '0 ≤ P(A) ≤ 1'), 180);
  /* Reasoning 7: A takes a quarter of the spinner */
  var picSpinner = card('<circle cx="112" cy="110" r="88" fill="#dbeafe" stroke="' + INK + '" stroke-width="2.5"/><path class="part-a" d="M112,110 L112,22 A88,88 0 0 1 200,110 Z" fill="#fed7aa" stroke="' + INK + '" stroke-width="2.5"/>' +
    path('M24,110 H112 V198', GREY, 2.5, ' stroke-dasharray="7 6"') + same(142, 84, 'A', '#9a3412') + same(74, 80, 'B', BLUE) + same(306, 88, 'P(A) = 1/4', '#9a3412') + same(306, 146, 'P(B) = 3/4', BLUE), 220);

  /* Summary: three steps in order */
  function row(y, n, vi, en, line, fill) { return '<rect x="24" y="' + y + '" width="352" height="62" rx="12" fill="' + fill + '" stroke="' + line + '" stroke-width="2.5"/>' + same(50, y + 38, n, line) + (en ? lab(218, y + 27, vi, en, line) : same(218, y + 38, vi, line)); }
  var picMap = card(row(12, '1', 'Liệt kê đủ Ω', 'List all of Ω', BLUE, '#eff6ff') + S.arrow(200, 78, 200, 96) + row(102, '2', 'Đồng khả năng không?', 'Equally likely?', '#9a3412', '#fff7ed') + S.arrow(200, 168, 200, 186) + row(192, '3', 'P(A) = n(A) / n(Ω)', '', GREEN, '#f0fdf4'), 266);

  /* Practice: the 25 points (x; y), 1 to 5 on both axes, without the line */
  var G = { ox: 60, oy: 226, ux: 56, uy: 38 };
  var picGrid = (function () {
    var s = path('M44,226 H376 M366,220 L376,226 L366,232 M60,240 V14 M54,24 L60,14 L66,24', GREY), i, j;
    for (i = 1; i <= 5; i++) { s += same(G.ox + G.ux * i, 256, String(i)) + same(38, G.oy - G.uy * i + 8, String(i)); for (j = 1; j <= 5; j++) s += '<circle class="point" cx="' + (G.ox + G.ux * i) + '" cy="' + (G.oy - G.uy * j) + '" r="6" fill="' + BLUE + '"/>'; }
    return card(s + same(384, 256, 'x', RED) + same(82, 24, 'y', RED), 268);
  })();
  /* Apply: six batteries that look the same; a torch with two empty places */
  function battery(x, y) { return '<rect x="' + (x + 11) + '" y="' + (y - 7) + '" width="14" height="8" fill="#475569"/>' + '<rect class="battery" x="' + x + '" y="' + y + '" width="36" height="78" rx="6" fill="#fde68a" stroke="' + INK + '" stroke-width="2.5"/>' + path('M' + (x + 18) + ',' + (y + 12) + ' v12 m-6,-6 h12', INK, 3); }
  var picBattery = card([0, 1, 2, 3, 4, 5].map(function (i) { return battery(39 + 57 * i, 24); }).join('') + '<rect x="60" y="136" width="210" height="58" rx="10" fill="#94a3b8" stroke="' + INK + '" stroke-width="2.5"/><path d="M270,136 L320,120 V210 L270,194 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
    [72, 168].map(function (x) { return '<rect class="slot" x="' + x + '" y="146" width="88" height="38" rx="6" fill="#ffffff" stroke="' + INK + '" stroke-width="2" stroke-dasharray="6 5"/>'; }).join(''), 224);
  function lock(x, name, digits, list) {
    var w = 44 * digits.length + 24, l = x - w / 2;
    return '<path d="M' + (x - 34) + ',84 V62 A34,34 0 0 1 ' + (x + 34) + ',62 V84" fill="none" stroke="' + GREY + '" stroke-width="12"/>' + '<rect class="lock" x="' + l + '" y="84" width="' + w + '" height="76" rx="12" fill="#bfdbfe" stroke="' + INK + '" stroke-width="2.5"/>' +
      digits.map(function (d, i) { return '<rect class="wheel" x="' + (l + 14 + 44 * i) + '" y="100" width="40" height="44" rx="6" fill="#ffffff" stroke="' + INK + '" stroke-width="2"/>' + same(l + 34 + 44 * i, 130, d); }).join('') + lab(x, 192, 'Khoá ' + name, 'Lock ' + name, BLUE) + same(x, 246, list, GREY);
  }
  var picLocks = card(lock(100, 'A', ['2', '3'], '1, 2, 3') + lock(292, 'B', ['1', '0', '1'], '0, 1'), 262);
  var picApply = card(die(70, 76, 4, '#fecaca', RED) + die(112, 142, 1, '#dbeafe', BLUE) + battery(182, 48) + battery(228, 74) +
    '<path d="M306,92 V74 A24,24 0 0 1 354,74 V92" fill="none" stroke="' + GREY + '" stroke-width="10"/><rect x="288" y="92" width="84" height="72" rx="12" fill="#bfdbfe" stroke="' + INK + '" stroke-width="2.5"/>' + [298, 333].map(function (x) { return '<rect x="' + x + '" y="108" width="29" height="40" rx="5" fill="#ffffff" stroke="' + INK + '" stroke-width="2"/>'; }).join(''), 200);

  KL.registerLesson({
    id: 'm9-sample-space',
    version: 2,
    minutes: 30,
    summary: q('Đếm cho đủ mọi kết quả có thể của phép thử, kiểm tra xem chúng có đồng khả năng không, rồi mới tính xác suất.',
      'Count every possible outcome of an experiment, check that they are equally likely, and only then work out a probability.'),

    terms: [
      { vi: 'phép thử ngẫu nhiên', en: 'random experiment', note: q('hành động không biết trước kết quả nhưng biết tập mọi kết quả có thể xảy ra', 'an action whose outcome is unpredictable yet all possible outcomes are known') },
      { vi: 'không gian mẫu (Ω)', en: 'sample space (Ω)', note: q('tập hợp tất cả các kết quả có thể xảy ra của phép thử ngẫu nhiên', 'the set of all possible outcomes of a random experiment') },
      { vi: 'kết quả thuận lợi', en: 'favourable outcome', note: q('kết quả trong Ω làm cho biến cố A xảy ra', 'an outcome in Ω that makes event A occur') },
      { vi: 'đồng khả năng', en: 'equally likely', note: q('mọi phần tử của Ω có khả năng xảy ra như nhau', 'every element of Ω has the same chance of happening') },
      { vi: 'xác suất P(A)', en: 'probability P(A)', note: q('tỉ số n(A) / n(Ω) khi các kết quả trong Ω đồng khả năng', 'ratio n(A) / n(Ω) when outcomes in Ω are equally likely') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Phép thử và không gian mẫu', en: 'Experiments and sample spaces' }, url: 'https://www.youtube.com/watch?v=B9SdS833xuQ' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Xác suất của biến cố', en: 'Probability of an event' }, url: 'https://www.youtube.com/watch?v=7nVZYTKrJTc' },
      { kind: 'video', lang: 'vi', source: 'Học Toán Cùng Thầy Kenka - Tiến Sĩ Trần Hoan', verified: '2026-12-17', title: { vi: 'Không gian mẫu, xác suất', en: 'Sample space and probability' }, url: 'https://www.youtube.com/watch?v=1cVwKvd4ORU' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Sample space and tree diagrams (tiếng Anh)', 'Sample space and tree diagrams (English)'), url: search('sample space tree diagram two dice probability') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Equally likely outcomes probability (tiếng Anh)', 'Equally likely outcomes probability (English)'), url: search('equally likely outcomes probability explained') }
    ],

    steps: {
      hook: {
        scenario: q('An và Bình tung cùng lúc hai đồng xu cân đối. An đếm ba kết quả là hai sấp, hai ngửa, một sấp một ngửa, nên bảo xác suất ra một sấp một ngửa là 1/3. Bình bảo phải là 1/2.',
          'An and Binh flip two fair coins together. An counts three outcomes, two heads, two tails, one of each, and says one of each has probability 1/3. Binh says it is 1/2.'),
        figure: { svg: picHook, alt: q('Ba loại An đếm được, mỗi loại vẽ bằng hai đồng xu, S là sấp, N là ngửa.', 'The three kinds An counted, each drawn with two coins, H for heads and T for tails.') },
        prompt: q('Theo con, ai nói đúng?', 'Who do you think is right?'),
        options: [
          { text: q('An đúng, là 1/3', 'An is right, it is 1/3') },
          { text: q('Bình đúng, là 1/2', 'Binh is right, it is 1/2') },
          { text: q('Cả hai đều sai, là 1/4', 'Both are wrong, it is 1/4') }
        ],
        answer: 1,
        reveal: q('Bình đúng. Con thử tưởng tượng một đồng vàng, một đồng bạc. Vàng sấp bạc ngửa khác với vàng ngửa bạc sấp. Vậy có 4 kết quả dễ ra như nhau, trong đó 2 kết quả có một sấp một ngửa, nên xác suất là 2/4 = 1/2.',
          'Binh is right. Imagine one gold coin and one silver coin. Gold heads with silver tails is not the same as gold tails with silver heads. So there are 4 equally likely outcomes, 2 of them with one of each, and the probability is 2/4 = 1/2.')
      },

      explore: {
        intro: q('Có hai trò. **Đếm kết quả:** đọc cách rút, đoán có bao nhiêu kết quả. **Hai xúc xắc:** đoán xác suất. Con đoán xong bảng mới đánh dấu. Mỗi câu chỉ tính lần đoán đầu tiên.',
          'There are two games. **Count outcomes:** read how things are drawn and guess how many outcomes there are. **Two dice:** guess a probability. The table is marked after your guess. Only the first guess of each question counts.'),
        widget: 'm9-sample-space/two-dice',
        tasks: [
          { id: 'pick-sum7', auto: true, text: q('Mở **Đếm kết quả**. Đoán đúng ngay lần đầu ở 4 câu khác nhau.', 'Open **Count outcomes**. Guess 4 different questions right the first time.') },
          { id: 'pick-other', auto: true, text: q('Mở **Hai xúc xắc**. Đoán đúng ngay lần đầu ở 4 câu khác nhau.', 'Open **Two dice**. Guess 4 different questions right the first time.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Đếm cho đủ', 'Count them all'),
            items: [
              { svg: picCloset, alt: q('Tủ tối có ba áo khác nhau và hai quần, một dài một ngắn.', 'A dark wardrobe with three different shirts, one pair of trousers and one pair of shorts.'),
                text: q('Tủ tối, lấy đại một áo, một quần. Chưa biết ra bộ nào nhưng kể được hết, đó là **phép thử ngẫu nhiên**.', 'Grab a shirt and trousers in the dark. You cannot tell which outfit, but you can list them all. That is a **random experiment**.') },
              { svg: picTree, alt: q('Sơ đồ cây có ba nhánh áo, mỗi áo tách thành hai nhánh quần, được sáu bộ đánh số 1 đến 6.', 'A tree with three shirt branches, each splitting into two trouser branches, giving six outfits numbered 1 to 6.'),
                text: q('Sơ đồ cây giúp con không sót. Có 3 · 2 = 6 bộ, hợp lại thành **không gian mẫu** Ω.', 'A tree diagram keeps you from missing one. There are 3 · 2 = 6 outfits. Together they form the **sample space** Ω.') },
              { svg: picOrder, alt: q('Xúc xắc đỏ 2 chấm, xanh 5 chấm và xúc xắc đỏ 5 chấm, xanh 2 chấm là hai kết quả khác nhau.', 'Red 2 with blue 5, and red 5 with blue 2, are two different outcomes.'),
                text: q('Hai xúc xắc là hai vật khác nhau. Đỏ 2 xanh 5 không phải đỏ 5 xanh 2, nên đếm thành hai.', 'Two dice are two separate things. Red 2 with blue 5 is not red 5 with blue 2, so count both.') },
              { svg: picPair, alt: q('Lấy cùng lúc thẻ 1 và thẻ 2, hay thẻ 2 và thẻ 1, vẫn là một đôi.', 'Taking cards 1 and 2 together, or 2 and 1, gives the same pair.'),
                text: q('Lấy cùng lúc hai thẻ thì không có thẻ trước, thẻ sau. Đổi chỗ vẫn là đôi đó, chỉ đếm một lần.', 'Taken together, neither card is first. Swapped, they are still that pair, so count it once.') }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: q('Trước khi đếm, con tự hỏi hai câu. Có kể thứ tự không? Lấy ra rồi có trả lại không?', 'Before you count, ask two things. Does the order matter? Is the first one put back?')
          },
          {
            type: 'check',
            question: {
              id: 'm9ss-w1', type: 'mcq', kind: 'predict',
              prompt: q('Lớp có 5 bạn xin trực nhật. Cô bốc cùng lúc 2 phiếu tên trong 5 phiếu để chọn hai bạn cùng trực. Không gian mẫu có bao nhiêu kết quả?',
                'There are 5 friends who offer to clean the classroom. The teacher takes 2 of the 5 name slips at the same time to choose two cleaners. How many outcomes are in the sample space?'),
              options: [
                { text: q('10 kết quả', '10 outcomes'), correct: true, feedback: q('Mỗi đôi bạn chỉ được đếm một lần.', 'Each pair of friends is counted once.') },
                { text: q('20 kết quả', '20 outcomes'), feedback: q('Con đếm cả “An, Bình” lẫn “Bình, An”. Hai lần đó chọn ra hai nhóm khác nhau hay một nhóm?', 'You counted both “An, Binh” and “Binh, An”. Are those two different teams or one?') },
                { text: q('25 kết quả', '25 outcomes'), feedback: q('5 · 5 gồm cả “An, An”. Bốc cùng lúc có ra hai phiếu An được không?', '5 · 5 includes “An, An”. Can two slips taken together both say An?') },
                { text: q('7 kết quả', '7 outcomes'), feedback: q('Con đã cộng 5 với 2. Con thử viết các đôi có An rồi viết tiếp.', 'You added 5 and 2. Write the pairs with An, then go on.') }
              ],
              explain: q('Gọi 5 bạn là A, B, C, D, E. Có 4 đôi chứa A, thêm 3 đôi chứa B, 2 đôi chứa C và đôi DE. Tất cả là 4 + 3 + 2 + 1 = 10 đôi.', 'Call the 5 friends A, B, C, D, E. There are 4 pairs with A, 3 more with B, 2 more with C, and DE. That is 4 + 3 + 2 + 1 = 10 pairs.')
            }
          },
          {
            type: 'chain',
            title: q('Từ đếm đến xác suất', 'From counting to probability'),
            items: [
              { svg: picFav, alt: q('Sáu bộ quần áo, bốn bộ không có áo sọc được đánh dấu.', 'Six outfits; the four without the striped shirt are ticked.'),
                text: q('Biến cố A là “không lấy áo sọc”. Bốn bộ làm A xảy ra gọi là các **kết quả thuận lợi** cho A.', 'Event A is “no striped shirt”. The four outfits that make A happen are the **favourable outcomes** for A.') },
              { svg: picFormula, alt: q('P(A) bằng n(A) chia n(Ω), luôn từ 0 đến 1.', 'P(A) equals n(A) over n(Ω), always from 0 to 1.'),
                text: q('Sáu bộ dễ lấy như nhau nên chỉ cần chia số bộ thuận lợi cho tổng số bộ, P(A) = 4/6.', 'All six outfits are equally likely, so divide the favourable ones by the total, P(A) = 4/6.') },
              { svg: picSpinner, alt: q('Đĩa quay có phần A bằng một phần tư, phần B bằng ba phần tư.', 'A spinner with A one quarter and B three quarters.'),
                text: q('Đĩa có hai phần A, B nhưng P(A) không phải 1/2. Phần B rộng gấp ba nên kim dừng ở đó nhiều hơn.', 'The spinner has two parts, yet P(A) is not 1/2. Part B is three times as wide, so the pointer stops there more often.') }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('**“Có 3 kết quả thì mỗi kết quả là 1/3.”** Chưa chắc. Chỉ được chia khi các kết quả **đồng khả năng**, tức là dễ xảy ra như nhau.', '**“3 outcomes, so 1/3 each.”** Not always. Divide only when the outcomes are **equally likely**, each as easy to get as the next.')
          },
          {
            type: 'check',
            question: {
              id: 'm9ss-w2', type: 'mcq', kind: 'find-error',
              prompt: q('Gieo hai xúc xắc cân đối, tổng số chấm nhận 11 giá trị, từ 2 đến 12. Minh kết luận xác suất để tổng bằng 12 là 1/11. Minh sai ở đâu?',
                'Roll two fair dice. The sum takes 11 values, from 2 to 12. Minh concludes that the probability of a sum of 12 is 1/11. What is wrong?'),
              options: [
                { text: q('Có tổng dễ ra hơn các tổng khác', 'Some sums come up more than others'), correct: true, feedback: q('Tổng 12 chỉ có một cách ra, nhiều tổng khác có vài cách.', 'A sum of 12 has one way to happen; many other sums have several.') },
                { text: q('Phải có 12 tổng chứ không phải 11', 'There are 12 possible sums, not 11'), feedback: q('Gieo hai con thì mỗi con ra ít nhất 1 chấm. Tổng bằng 1 có được không?', 'Each die shows at least 1. Can the sum be 1?') },
                { text: q('Phải chia cho 6 vì xúc xắc có 6 mặt', 'Divide by 6, since a die has 6 faces'), feedback: q('Chia cho 6 là chỉ gieo một con. Ở đây có hai con cùng gieo.', 'Dividing by 6 fits a single die. Here two dice are rolled.') }
              ],
              explain: q('36 cặp (đỏ, xanh) mới đồng khả năng. Tổng 12 chỉ có cặp (6, 6) nên xác suất là 1/36, nhỏ hơn 1/11 nhiều.', 'It is the 36 pairs (red, blue) that are equally likely. Only (6, 6) gives 12, so the probability is 1/36, far less than 1/11.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap, alt: q('Ba bước: liệt kê đủ Ω, kiểm tra đồng khả năng, rồi tính P(A) = n(A) / n(Ω).', 'Three steps: list all of Ω, check equal likelihood, then P(A) = n(A) / n(Ω).') },
        keyPoints: [
          { svg: picTree, alt: q('Sơ đồ cây sáu bộ quần áo.', 'Tree diagram of six outfits.'), text: q('Không gian mẫu Ω là tập hợp mọi kết quả có thể.', 'The sample space Ω is the set of all possible outcomes.') },
          { svg: picPair, alt: q('Hai thẻ lấy cùng lúc, đổi chỗ vẫn là một đôi.', 'Two cards taken together; swapped, they are the same pair.'), text: q('Xem có kể thứ tự không, có trả lại không rồi mới đếm.', 'Check order and putting back before you count.') },
          { svg: picFormula, alt: q('Công thức xác suất.', 'The probability formula.'), text: q('Các kết quả đồng khả năng thì P(A) = n(A) / n(Ω).', 'With equally likely outcomes, P(A) = n(A) / n(Ω).') },
          { svg: picSpinner, alt: q('Đĩa quay có hai phần rộng khác nhau.', 'A spinner with two unequal parts.'), text: q('Không đồng khả năng thì đừng đếm rồi chia.', 'Not equally likely? Then do not count and divide.') }
        ],
        links: [
          { lesson: 'm8-probability', note: q('Ở lớp 8 con đã tính xác suất khi rút một thẻ, gieo một con xúc xắc. Bài này làm hai bước liền nhau.', 'In Grade 8 you worked with one card or one die. Here there are two steps in a row.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm9ss-p1', type: 'mcq', kind: 'compute',
            prompt: q('Lan gieo một con xúc xắc rồi quay một đĩa chia 4 phần đều ghi A, B, C, D. Phép thử này có bao nhiêu kết quả có thể?',
              'Lan rolls a die, then spins a spinner with 4 equal parts marked A, B, C, D. How many outcomes can this experiment have?'),
            options: [
              { text: q('24 kết quả', '24 outcomes'), correct: true, feedback: q('Mỗi mặt xúc xắc ghép được với đủ bốn chữ.', 'Each face of the die goes with all four letters.') },
              { text: q('10 kết quả', '10 outcomes'), feedback: q('Cộng 6 với 4 là đếm mặt và chữ riêng ra. Một kết quả phải gồm cả hai, như 3B.', 'Adding 6 and 4 counts faces and letters apart. One outcome needs both, like 3B.') },
              { text: q('36 kết quả', '36 outcomes'), feedback: q('36 là số kết quả khi gieo hai con xúc xắc. Bước thứ hai ở đây có mấy khả năng?', '36 is for two dice. How many possibilities does the second step have here?') },
              { text: q('16 kết quả', '16 outcomes'), feedback: q('4 · 4 là khi quay đĩa hai lần. Bước đầu ở đây là gieo xúc xắc.', '4 · 4 is for two spins. The first step here is a die.') }
            ],
            explain: q('Vẽ bảng 6 hàng cho sáu mặt, 4 cột cho bốn chữ. Bảng có 6 · 4 = 24 ô, mỗi ô là một kết quả.', 'Draw a table with 6 rows for the faces and 4 columns for the letters. It has 6 · 4 = 24 cells, one for each outcome.')
          },
          {
            id: 'm9ss-p2', type: 'mcq', kind: 'compute',
            prompt: q('Gieo cùng lúc một xúc xắc đỏ và một xúc xắc xanh, đều cân đối. Xác suất để tổng số chấm bằng 8 là bao nhiêu?',
              'Roll a fair red die and a fair blue die together. What is the probability that the sum is 8?'),
            options: [
              { text: q('5/36', '5/36'), correct: true, feedback: q('Con đã đếm đủ các cặp đổi chỗ, và chỉ đếm (4, 4) một lần.', 'You counted the swapped pairs too, and (4, 4) only once.') },
              { text: q('3/36', '3/36'), feedback: q('Con mới có 2 với 6, 3 với 5, 4 với 4. Con đỏ có thể ra 6 còn con xanh ra 2 không?', 'You have 2 with 6, 3 with 5, 4 with 4. Could the red die show 6 and the blue one 2?') },
              { text: q('6/36', '6/36'), feedback: q('Có một ô bị đếm hai lần. Con thử đổi chỗ (4, 4) xem có ra ô mới không.', 'One cell is counted twice. Swap (4, 4) and see whether you get a new cell.') },
              { text: q('8/36', '8/36'), feedback: q('8 là tổng số chấm. Tử số phải là số ô thuận lợi trong bảng.', '8 is the sum. The top number must be how many cells are favourable.') }
            ],
            explain: q('Có 36 cặp đồng khả năng. Các cặp có tổng 8 là (2, 6), (3, 5), (4, 4), (5, 3), (6, 2), nên xác suất là 5/36.', 'There are 36 equally likely pairs. Those with sum 8 are (2, 6), (3, 5), (4, 4), (5, 3), (6, 2), so the probability is 5/36.')
          },
          {
            id: 'm9ss-p3', type: 'mcq', kind: 'connect',
            figure: { svg: picGrid, alt: q('Mặt phẳng toạ độ có 25 điểm, x và y đều chạy từ 1 đến 5.', 'A coordinate plane with 25 points, x and y both from 1 to 5.') },
            prompt: q('Đĩa chia 5 phần đều ghi 1, 2, 3, 4, 5. Quay hai lần, lần đầu được x, lần sau được y. Xác suất để điểm (x; y) nằm trên đường thẳng y = x + 2 là bao nhiêu?',
              'A spinner has 5 equal parts marked 1, 2, 3, 4, 5. Spin twice: first x, then y. What is the probability that the point (x, y) lies on the line y = x + 2?'),
            options: [
              { text: q('3/25', '3/25'), correct: true, feedback: q('Con đã đếm đúng các điểm trong hình mà đường thẳng đi qua.', 'You counted just the points of the picture that the line meets.') },
              { text: q('5/25', '5/25'), feedback: q('Không phải x nào cũng có điểm. Con thử x = 4 xem y bằng mấy, đĩa có số đó không.', 'Not every x gives a point. Try x = 4. What is y, and is it on the spinner?') },
              { text: q('6/25', '6/25'), feedback: q('Con tính cả điểm (3; 1). Thay x = 3 vào y = x + 2 thì y có bằng 1 không?', 'You included (3, 1). Put x = 3 into y = x + 2. Is y equal to 1?') },
              { text: q('3/5', '3/5'), feedback: q('Mẫu số 5 mới tính một lần quay. Hình có bao nhiêu điểm tất cả?', 'A bottom number of 5 fits one spin. How many points does the picture have?') }
            ],
            explain: q('Có 25 điểm đồng khả năng. Đường thẳng y = x + 2 đi qua (1; 3), (2; 4), (3; 5), nên xác suất là 3/25.', 'There are 25 equally likely points. The line y = x + 2 meets (1, 3), (2, 4), (3, 5), so the probability is 3/25.')
          },
          {
            id: 'm9ss-p4', type: 'mcq', kind: 'find-error',
            prompt: q('Hai đĩa quay, mỗi đĩa chia 4 phần đều, chỉ một phần trúng quà. Quay mỗi đĩa một lần. Nam tính xác suất trúng ít nhất một quà là 1/4 + 1/4 = 1/2. Nam sai ở đâu?',
              'Two spinners each have 4 equal parts, and only one part wins. Spin each one once. Nam says the probability of winning at least one prize is 1/4 + 1/4 = 1/2. What is wrong?'),
            options: [
              { text: q('Nam đếm hai lần ô trúng cả hai đĩa', 'Nam counts the double win twice'), correct: true, feedback: q('Ô đó nằm cả ở hàng trúng lẫn cột trúng.', 'That cell lies both in the winning row and in the winning column.') },
              { text: q('Nam phải nhân 1/4 với 1/4, không cộng', 'Nam should multiply 1/4 by 1/4, not add'), feedback: q('Nhân như thế được 1/16, tức là trúng cả hai đĩa. Đề hỏi ít nhất một quà.', 'That gives 1/16, the chance of winning both. The question says at least one.') },
              { text: q('Hai đĩa có 8 phần nên phải lấy 1 chia 8', 'With 8 parts in all, it should be 1 over 8'), feedback: q('Một kết quả gồm phần của cả hai đĩa. Con thử kẻ bảng 4 hàng, 4 cột.', 'One outcome needs a part from each spinner. Try a table with 4 rows and 4 columns.') },
              { text: q('Nam không sai, hai lần quay thì gấp đôi', 'Nothing, since two spins double the chance'), feedback: q('Nếu cứ cộng thì quay 4 đĩa sẽ chắc chắn trúng. Con thấy có đúng không?', 'If you just add, 4 spinners would always win. Is that true?') }
            ],
            explain: q('Bảng có 4 · 4 = 16 ô. Hàng trúng có 4 ô, cột trúng có 4 ô nhưng chung nhau một ô, nên có 7 ô thuận lợi và xác suất là 7/16.', 'The table has 4 · 4 = 16 cells. The winning row has 4, the winning column has 4, and they share one, so 7 cells are favourable and the probability is 7/16.')
          },
          {
            id: 'm9ss-p5', type: 'mcq', kind: 'what-if',
            prompt: q('Hộp có 8 thẻ ghi từ 1 đến 8. Rút một thẻ, trả lại rồi rút thẻ nữa, có kể thứ tự, thì được 64 kết quả. Nếu không trả lại thẻ đầu, số kết quả thay đổi thế nào?',
              'A box has 8 cards numbered 1 to 8. Draw one, put it back, draw again, and note the order: 64 outcomes. If the first card is not put back, how does the number change?'),
            options: [
              { text: q('Bớt 8 kết quả, còn 56', 'It drops by 8, to 56'), correct: true, feedback: q('Mất đúng những cặp có hai thẻ giống nhau.', 'Only the pairs with the same card twice are lost.') },
              { text: q('Bớt 1 kết quả, còn 63', 'It drops by 1, to 63'), feedback: q('Lần sau hộp thiếu một thẻ, nhưng chuyện đó xảy ra với mọi thẻ rút đầu tiên.', 'The box lacks one card, but that happens for every possible first card.') },
              { text: q('Giảm một nửa, còn 32', 'It halves, to 32'), feedback: q('Con thử kể những cặp không còn rút được nữa. Có tới 32 cặp như thế không?', 'Try listing the pairs that can no longer come up. Are there really 32 of them?') },
              { text: q('Không đổi, vẫn là 64', 'No change, still 64'), feedback: q('Trong 64 kết quả có cặp rút thẻ số 1 cả hai lần. Bây giờ còn ra được cặp đó không?', 'One of the 64 is drawing card 1 both times. Can that still happen?') }
            ],
            explain: q('Không trả lại thì không thể rút trúng một thẻ hai lần, nên bỏ 8 cặp như (1, 1), (2, 2). Còn lại 8 · 7 = 56.', 'Without putting back, no card can come twice, so the 8 pairs like (1, 1), (2, 2) go. That leaves 8 · 7 = 56.')
          },
          {
            id: 'm9ss-p6', type: 'mcq', kind: 'explain',
            prompt: q('Tổ có 7 bạn. Cách một, bốc cùng lúc 2 phiếu chọn hai bạn quét lớp. Cách hai, bốc lần lượt, phiếu đầu làm tổ trưởng, phiếu sau làm tổ phó. Vì sao cách hai có số kết quả gấp đôi?',
              'A team has 7 members. Way one: take 2 slips together to pick two sweepers. Way two: draw one by one, first the leader, then the deputy. Why does way two have twice as many outcomes?'),
            options: [
              { text: q('Đổi vai hai bạn là ra kết quả khác', 'Swapping the two roles is a new outcome'), correct: true, feedback: q('Mỗi đôi ở cách một tách thành hai kết quả ở cách hai.', 'Each pair of way one splits into two outcomes of way two.') },
              { text: q('Phiếu đầu được trả lại trước khi bốc tiếp', 'The first slip goes back before the next draw'), feedback: q('Nếu trả lại thì một bạn có thể vừa là tổ trưởng vừa là tổ phó. Đề không nói thế.', 'Then one person could be both leader and deputy. The question does not say that.') },
              { text: q('Bốc hai lượt nên mỗi bạn có hai phiếu', 'Two draws mean two slips for each person'), feedback: q('Mỗi bạn vẫn chỉ có một phiếu. Con thử chọn An, Bình rồi xem mỗi cách có mấy khả năng.', 'Each person still has one slip. Take An and Binh and see what each way allows.') }
            ],
            explain: q('An và Bình cùng quét lớp là một kết quả. An tổ trưởng, Bình tổ phó khác với Bình tổ trưởng, An tổ phó, nên thành hai.', 'An and Binh sweeping together is one outcome. An leading with Binh as deputy differs from Binh leading with An as deputy, so that makes two.')
          }
        ]
      },

      apply: {
        intro: q('Giờ con dùng cách đếm đủ kết quả để đoán đèn có sáng không, chọn luật chơi và chọn khoá.', 'Now use careful counting to judge a torch, pick a game rule and choose a lock.'),
        figure: { svg: picApply, alt: q('Hai xúc xắc, hai cục pin và một ổ khoá số.', 'Two dice, two batteries and a number lock.') },
        mission: q('Bỏ 2 đôi tất khác màu vào túi. Con liệt kê các cặp, tính xác suất nhắm mắt lấy cùng lúc 2 chiếc mà trúng một đôi. Rồi con thử 30 lần, mỗi lần trả tất lại, xem có gần số đã tính không.',
          'Put 2 pairs of socks of different colours in a bag. List the possible pairs and work out the probability that 2 socks taken together with eyes closed match. Then try it 30 times, putting them back each time, and compare.'),
        questions: [
          {
            id: 'm9ss-a1', type: 'mcq', kind: 'real-world',
            figure: { svg: picBattery, alt: q('Sáu cục pin nhìn giống hệt nhau và một đèn pin có hai chỗ lắp pin.', 'Six batteries that look the same and a torch with two battery places.') },
            prompt: q('Có 6 cục pin giống hệt nhau, trong đó 2 cục đã hết điện. Con lấy ngẫu nhiên cùng lúc 2 cục lắp vào đèn. Đèn chỉ sáng khi cả hai cục còn điện. Xác suất đèn sáng là bao nhiêu?',
              'There are 6 batteries that look the same, but 2 of them are flat. You take 2 at random, together, for a torch. It lights only if both are good. What is the probability that it lights?'),
            options: [
              { text: q('2/5', '2/5'), correct: true, feedback: q('Con đã đếm theo từng đôi pin.', 'You counted by pairs of batteries.') },
              { text: q('2/3', '2/3'), feedback: q('4/6 là xác suất một cục còn điện. Đèn cần cả hai cục cùng tốt.', '4/6 is the chance that one battery is good. The torch needs both.') },
              { text: q('4/9', '4/9'), feedback: q('Đó là 16/36, khi lấy một cục, bỏ lại rồi lấy tiếp. Ở đây con cầm hai cục khác nhau.', 'That is 16/36, for taking one, putting it back and taking again. Here you hold two different ones.') },
              { text: q('1/3', '1/3'), feedback: q('Có 0, 1 hoặc 2 cục tốt, nhưng ba khả năng này không dễ ra như nhau.', 'You can get 0, 1 or 2 good ones, but these three are not equally likely.') }
            ],
            explain: q('Từ 6 cục có 5 + 4 + 3 + 2 + 1 = 15 đôi đồng khả năng. Từ 4 cục còn điện có 3 + 2 + 1 = 6 đôi. Xác suất là 6/15 = 2/5.', 'The 6 batteries make 5 + 4 + 3 + 2 + 1 = 15 equally likely pairs. The 4 good ones make 3 + 2 + 1 = 6 pairs. The probability is 6/15 = 2/5.')
          },
          {
            id: 'm9ss-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Con đặt luật cho trò cờ gieo hai xúc xắc cân đối, gặp điều gì thì được đi thêm lượt. Muốn được đi thêm nhiều nhất, con chọn điều nào?',
              'You are making a rule for a board game with two fair dice: something that gives an extra turn. Which one gives extra turns most often?'),
            options: [
              { text: q('Hai mặt hơn kém nhau 1 chấm', 'The two faces differ by 1'), correct: true, feedback: q('Các ô này nằm thành hai dãy chéo, ở hai bên đường chéo của bảng.', 'These cells form two slanted rows, one on each side of the diagonal of the table.') },
              { text: q('Tổng số chấm hai mặt bằng 7', 'The sum of the two faces is 7'), feedback: q('Tổng này dễ ra hơn các tổng khác, nhưng chỉ có 6 ô. Con đếm thử các điều còn lại.', 'It is the most common sum, but it has only 6 cells. Count the other choices too.') },
              { text: q('Hai mặt có cùng số chấm', 'The two faces are the same'), feedback: q('Chỉ có 6 ô, mỗi số một ô. Con đếm thử các điều còn lại.', 'Only 6 cells, one for each number. Count the other choices too.') },
              { text: q('Cả hai mặt đều ra số chẵn', 'Both faces show even numbers'), feedback: q('Có 3 · 3 = 9 ô. Con đã đếm điều hơn kém nhau chưa, nhớ kể cả các cặp đổi chỗ.', 'That is 3 · 3 = 9 cells. Did you count each of the others, swapped pairs included?') }
            ],
            explain: q('Trong 36 ô đồng khả năng, hơn kém 1 chấm có 10 ô, từ (1, 2) đến (5, 6) và các ô đổi chỗ. Cả hai chẵn có 9 ô. Tổng 7 và hai mặt giống nhau đều có 6 ô.', 'Of 36 equally likely cells, “differ by 1” has 10, from (1, 2) to (5, 6) and their swaps. “Both even” has 9. “Sum 7” and “the same” have 6 each.')
          },
          {
            id: 'm9ss-a3', type: 'open', kind: 'real-world',
            figure: { svg: picLocks, alt: q('Khoá A có hai vòng, mỗi vòng ghi 1, 2, 3. Khoá B có ba vòng, mỗi vòng ghi 0, 1.', 'Lock A has two wheels with 1, 2, 3. Lock B has three wheels with 0, 1.') },
            prompt: q('Khoá A có 2 vòng, mỗi vòng ghi 1, 2, 3. Khoá B có 3 vòng, mỗi vòng ghi 0, 1. Người lạ xoay đại một mã. Con mô tả không gian mẫu của từng khoá rồi chọn khoá khó mở trúng hơn.',
              'Lock A has 2 wheels, each with 1, 2, 3. Lock B has 3 wheels, each with 0 and 1. A stranger tries one random code. Describe the sample space of each lock, then choose the one that is harder to open by luck.'),
            points: [
              q('Khoá A có 9 mã, liệt kê đủ từ 11 đến 33', 'Lock A has 9 codes, all listed from 11 to 33'),
              q('Khoá B có 8 mã, liệt kê đủ từ 000 đến 111', 'Lock B has 8 codes, all listed from 000 to 111'),
              q('Các mã đồng khả năng, so sánh 1/9 với 1/8 rồi chọn khoá A', 'The codes are equally likely; compare 1/9 with 1/8 and choose lock A')
            ],
            model: q('Khoá A: Ω = {11, 12, 13, 21, 22, 23, 31, 32, 33}, có 9 mã. Khoá B: Ω = {000, 001, 010, 011, 100, 101, 110, 111}, có 8 mã. Xoay đại thì các mã đồng khả năng, nên xác suất mở trúng là 1/9 với khoá A và 1/8 với khoá B. Khoá A khó mở trúng hơn, dù ít vòng hơn.',
              'Lock A: Ω = {11, 12, 13, 21, 22, 23, 31, 32, 33}, 9 codes. Lock B: Ω = {000, 001, 010, 011, 100, 101, 110, 111}, 8 codes. Random codes are equally likely, so the chance of opening is 1/9 for lock A and 1/8 for lock B. Lock A is harder to open by luck, even with fewer wheels.'),
            explain: q('Có thứ tự và được lặp lại, nên khoá A có 3 · 3 = 9 mã, khoá B có 2 · 2 · 2 = 8 mã.', 'Order counts and digits may repeat, so lock A has 3 · 3 = 9 codes and lock B has 2 · 2 · 2 = 8.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-ss-omega', front: q('Không gian mẫu Ω là gì?', 'What is the sample space Ω?'), back: q('Là tập hợp tất cả các kết quả có thể xảy ra của một phép thử ngẫu nhiên.', 'The set of all possible outcomes of a random experiment.'), figure: { svg: picTree, alt: q('Sơ đồ cây có 6 kết quả.', 'A tree diagram with 6 outcomes.') } },
          { id: 'r-ss-formula', front: q('Công thức tính xác suất P(A) khi các kết quả đồng khả năng?', 'What is P(A) when all outcomes are equally likely?'), back: q('P(A) = n(A) / n(Ω), với n(A) là số kết quả thuận lợi cho A.', 'P(A) = n(A) / n(Ω), where n(A) counts favourable outcomes.'), figure: { svg: picFormula, alt: q('Công thức P(A).', 'Formula P(A).') } },
          { id: 'r-ss-order', front: q('Vì sao khi tung hai đồng xu ta tách SN và NS thành 2 kết quả?', 'Why separate HT and TH when flipping two coins?'), back: q('Để cả 4 kết quả SS, SN, NS, NN đồng khả năng (mỗi kết quả xác suất 1/4).', 'So all 4 outcomes HH, HT, TH, TT are equally likely (1/4 each).'), figure: { svg: picCoins, alt: q('Bốn kết quả khi tung hai đồng xu.', 'The four outcomes of two coins.') } },
          { id: 'r-ss-trap', front: q('Khi nào KHÔNG được dùng công thức P(A) = n(A) / n(Ω)?', 'When can you NOT use P(A) = n(A) / n(Ω)?'), back: q('Khi các phần tử trong Ω không đồng khả năng (ví dụ đĩa quay chia phần không đều).', 'When elements of Ω are not equally likely (e.g., unequal spinner sectors).'), figure: { svg: picSpinner, alt: q('Đĩa quay chia không đều.', 'A spinner with unequal parts.') } },
          { id: 'r-ss-unorder', front: q('Rút cùng lúc 2 thẻ khác gì rút lần lượt có thứ tự, không trả lại?', 'How does drawing 2 cards at once differ from ordered draws without putting back?'), back: q('Rút cùng lúc không kể thứ tự ({1, 2} trùng {2, 1}), nên số cặp giảm đi một nửa.', 'Simultaneous draws ignore order ({1, 2} = {2, 1}), halving the number of pairs.'), figure: { svg: picPair, alt: q('Hai thẻ 1 và 2 lấy cùng lúc.', 'Cards 1 and 2 taken together.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
