/* [Gemini] m1-numbers-100 · Các số đến 100 (grade 1, Toán).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT). Tên bài, số bài và cách diễn đạt
 * chi tiết chưa đối chiếu với sách giáo khoa Toán 1 (Kết nối tri thức với cuộc sống).
 * Viết cho học sinh 6–7 tuổi chưa đọc trôi: máy đọc to mọi màn hình, mỗi câu có đúng 2 thẻ đáp án có hình.
 * Không dùng chữ "hàng chục", "giá trị theo vị trí", không phép cộng trừ có nhớ, không vượt quá 100.
 * Quy ước đếm trong test: mỗi bó chục có class obj-bundle gồm đúng 10 que obj-stick; que rời có class obj-loose;
 * hộp bút có class obj-box; bút lẻ có class obj-pencil.
 * Toàn bộ lời văn, câu hỏi, mô phỏng và hình vẽ SVG đều tự soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var A = KL.widgets['m1-numbers-100/sticks'].art;
  var INK = '#1e293b', GREY = '#475569', BLUE = '#2563eb', RED = '#dc2626', ORANGE = '#ea580c';

  function q(vi, en, say) {
    var o = { vi: vi, en: en };
    if (say) o.say = say;
    return o;
  }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }
  function num(x, y, s, size, fill) { return T(x, y, String(s), String(s), { size: size || 38, weight: 800, fill: fill || INK }); }
  function numCard(n) {
    return pic('<rect x="18" y="18" width="124" height="84" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' +
      num(80, 76, n, 44, INK));
  }
  function kidCard(name, count) {
    return pic('<rect x="18" y="18" width="124" height="84" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' +
      T(80, 56, name, name, { size: 26, weight: 800, fill: INK }) +
      num(80, 92, count, 30, BLUE));
  }
  function pencilBox(x, y) {
    return '<g class="obj-box"><rect x="' + x + '" y="' + y + '" width="50" height="36" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
      '<text x="' + (x + 25) + '" y="' + (y + 26) + '" text-anchor="middle" font-size="22" font-weight="800" fill="#92400e">10</text></g>';
  }
  function pencil(x, y) {
    return '<g class="obj-pencil"><rect x="' + x + '" y="' + y + '" width="10" height="44" rx="2" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2"/>' +
      '<polygon points="' + x + ',' + y + ' ' + (x + 5) + ',' + (y - 12) + ' ' + (x + 10) + ',' + y + '" fill="#fde68a" stroke="#92400e" stroke-width="1.5"/></g>';
  }

  /* ---------- Figures (400 x H) ---------- */
  // Hook: 2 bundles + 5 loose sticks (25)
  var figHook = card(
    A.bundle(66, 62, 1.3) + A.bundle(132, 62, 1.3) +
    '<line x1="202" y1="30" x2="202" y2="176" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="6 5"/>' +
    A.loose(228, 66, 1.2) + A.loose(256, 66, 1.2) + A.loose(284, 66, 1.2) + A.loose(312, 66, 1.2) + A.loose(340, 66, 1.2), 206);

  // Why chain 1: 10 loose -> 1 bundle; 3 bundles + 4 loose = 34; 34 vs 43
  var chainTen = (function () {
    var s = '';
    for (var i = 0; i < 10; i++) s += A.loose(20 + i * 16, 46, 1.05);
    s += arrow(194, 74, 248, 74, GREY, 5) + A.bundle(276, 44, 1.15);
    s += T(200, 152, '10 que = 1 chục', '10 sticks = 1 ten', { size: 26, weight: 800, fill: INK });
    return card(s, 198);
  })();

  var chain34 = (function () {
    var s = A.bundle(26, 36, 1.1) + A.bundle(76, 36, 1.1) + A.bundle(126, 36, 1.1);
    for (var i = 0; i < 4; i++) s += A.loose(190 + i * 20, 40, 1.05);
    s += num(336, 86, 34, 52, BLUE);
    s += T(200, 152, '3 chục và 4 đơn vị', '3 tens and 4 ones', { size: 26, weight: 800, fill: INK });
    return card(s, 198);
  })();

  var chainSwap = (function () {
    var s = '<rect x="16" y="18" width="174" height="164" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="2.5"/>';
    s += '<rect x="210" y="18" width="174" height="164" rx="12" fill="#fff7ed" stroke="#fdba74" stroke-width="2.5"/>';
    s += A.bundle(26, 32, 0.85) + A.bundle(62, 32, 0.85) + A.bundle(98, 32, 0.85);
    for (var i = 0; i < 4; i++) s += A.loose(136 + i * 12, 34, 0.8);
    s += num(103, 154, 34, 44, BLUE);
    s += A.bundle(218, 32, 0.78) + A.bundle(250, 32, 0.78) + A.bundle(282, 32, 0.78) + A.bundle(314, 32, 0.78);
    for (var j = 0; j < 3; j++) s += A.loose(348 + j * 11, 34, 0.78);
    s += num(297, 154, 43, 44, ORANGE);
    return card(s, 200);
  })();

  // Check 1: 5 bundles + 4 loose sticks (54)
  var figCheck54 = (function () {
    var s = '';
    for (var i = 0; i < 5; i++) s += A.bundle(18 + i * 44, 58, 1.05);
    s += '<line x1="252" y1="26" x2="252" y2="168" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="6 5"/>';
    for (var j = 0; j < 4; j++) s += A.loose(276 + j * 26, 62, 1.05);
    return card(s, 198);
  })();

  // Why chain 2: 10 bundles -> 100; compare 41 vs 29
  var chain100 = (function () {
    var s = '';
    for (var i = 0; i < 10; i++) {
      var c = i % 5, r = Math.floor(i / 5);
      s += A.bundle(20 + c * 42, 22 + r * 66, 0.9);
    }
    s += arrow(236, 86, 272, 86, GREY, 5);
    s += '<rect x="284" y="44" width="98" height="84" rx="14" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/>';
    s += num(333, 102, 100, 42, BLUE);
    s += T(200, 180, '10 chục = 100', '10 tens = 100', { size: 26, weight: 800, fill: INK });
    return card(s, 220);
  })();

  var chainCompare = (function () {
    var s = '<rect x="16" y="18" width="154" height="128" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>';
    s += '<rect x="230" y="18" width="154" height="128" rx="12" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5"/>';
    s += num(93, 98, 41, 52, BLUE) + num(200, 96, '>', 44, RED) + num(307, 98, 29, 52, INK);
    s += T(200, 178, '4 chục lớn hơn 2 chục', '4 tens beat 2 tens', { size: 26, weight: 800, fill: INK });
    return card(s, 218);
  })();

  // Check 2: 19 vs 21 (neutral cards, bundles + loose shown)
  var figCheck21 = (function () {
    var s = '<rect x="16" y="18" width="158" height="164" rx="12" fill="#ffffff" stroke="#64748b" stroke-width="2.5"/>';
    s += '<rect x="226" y="18" width="158" height="164" rx="12" fill="#ffffff" stroke="#64748b" stroke-width="2.5"/>';
    s += A.bundle(26, 30, 0.8) + num(95, 160, 19, 44, INK);
    for (var i = 0; i < 9; i++) s += A.loose(64 + i * 11, 34, 0.72);
    s += A.bundle(246, 30, 0.8) + A.bundle(284, 30, 0.8) + A.loose(336, 34, 0.78) + num(305, 160, 21, 44, INK);
    s += num(200, 108, '?', 40, BLUE);
    return card(s, 200);
  })();

  // Summary (4 boxes) & 4 keyPoints
  var figSummary = (function () {
    var b = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="176" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>'; };
    var s = b(14, 14) + A.bundle(84, 34, 1.1) + T(104, 138, '1 chục = 10', '1 ten = 10', { size: 22, weight: 800, fill: INK });
    s += b(206, 14) + num(254, 86, 34, 38, BLUE) + num(338, 86, 43, 38, ORANGE) + T(296, 138, 'chục trước', 'tens first', { size: 22, weight: 800, fill: INK });
    s += b(14, 204) + num(104, 280, 100, 44, BLUE) + T(104, 334, '10 chục: 100', '10 tens: 100', { size: 22, weight: 800, fill: INK });
    s += b(206, 204) + num(296, 280, '41 > 29', 36, RED) + T(296, 334, 'so số chục', 'check tens', { size: 22, weight: 800, fill: INK });
    return card(s, 396);
  })();

  var kpTen = card(A.bundle(180, 28, 1.25) + T(200, 134, '10 que: 1 chục', '10 sticks: 1 ten', { size: 26, weight: 800, fill: INK }), 176);
  var kpOrder = card(num(130, 82, 34, 46, BLUE) + num(270, 82, 43, 46, ORANGE) + T(200, 134, '34 khác 43', '34 is not 43', { size: 26, weight: 800, fill: INK }), 176);
  var kp100 = card(num(200, 82, 100, 52, BLUE) + T(200, 134, '10 chục là 100', '10 tens = 100', { size: 26, weight: 800, fill: INK }), 176);
  var kpCmp = card(num(200, 82, '41 > 29', 44, RED) + T(200, 134, 'xem chục trước', 'check tens first', { size: 26, weight: 800, fill: INK }), 176);

  // Practice 1: 6 bundles + 7 loose (67)
  var fig67 = (function () {
    var s = '';
    for (var i = 0; i < 6; i++) {
      var c = i % 3, r = Math.floor(i / 3);
      s += A.bundle(26 + c * 56, 24 + r * 78, 1.0);
    }
    s += '<line x1="208" y1="20" x2="208" y2="174" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="6 5"/>';
    for (var j = 0; j < 7; j++) {
      var c2 = j % 4, r2 = Math.floor(j / 4);
      s += A.loose(236 + c2 * 34, 24 + r2 * 78, 1.0);
    }
    return card(s, 198);
  })();

  // Practice 2 (find-error): slate 705 + bubble "bảy mươi lăm"
  var fig705 = card(
    '<rect x="26" y="42" width="160" height="110" rx="12" fill="#14532d" stroke="#78350f" stroke-width="7"/>' +
    T(106, 114, '705', '705', { size: 46, weight: 800, fill: '#f8fafc' }) +
    '<rect x="206" y="28" width="170" height="146" rx="16" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/>' +
    T(291, 76, ['bảy mươi', 'lăm'], ['seventy-', 'five'], { size: 26, weight: 800, fill: BLUE }), 196);

  // Practice 3 (what-if): 8 bundles + arrow adding 1 bundle -> 90
  var figAddTen = (function () {
    var s = '';
    for (var i = 0; i < 8; i++) {
      var c = i % 4, r = Math.floor(i / 4);
      s += A.bundle(24 + c * 50, 26 + r * 76, 0.95);
    }
    s += arrow(240, 96, 286, 96, BLUE, 5);
    s += '<rect x="302" y="48" width="68" height="94" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="3" stroke-dasharray="6 5"/>';
    s += A.bundle(318, 66, 0.98);
    return card(s, 196);
  })();

  // Practice 4 (connect): 58 vs 62 (neutral)
  var fig58v62 = card(
    '<rect x="32" y="46" width="136" height="96" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' +
    '<rect x="232" y="46" width="136" height="96" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' +
    num(100, 110, 58, 48, INK) + num(200, 108, '?', 42, BLUE) + num(300, 110, 62, 48, INK), 188);

  // Apply 1: 7 boxes of 10 pencils + 3 loose pencils (73)
  var figPencils = (function () {
    var s = '';
    for (var i = 0; i < 7; i++) {
      var c = i % 4, r = Math.floor(i / 4);
      s += pencilBox(20 + c * 60, 38 + r * 62);
    }
    s += '<line x1="274" y1="24" x2="274" y2="168" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="6 5"/>';
    for (var j = 0; j < 3; j++) s += pencil(298 + j * 28, 76);
    return card(s, 192);
  })();

  // Apply 2: Na 49 vs Bi 51 (neutral)
  var figStickers = card(
    '<rect x="26" y="32" width="154" height="128" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' +
    '<rect x="220" y="32" width="154" height="128" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' +
    T(103, 72, 'Na', 'Na', { size: 28, weight: 800, fill: INK }) + num(103, 134, 49, 44, BLUE) +
    T(297, 72, 'Bi', 'Bi', { size: 28, weight: 800, fill: INK }) + num(297, 134, 51, 44, BLUE), 192);

  var lesson = {
    id: 'm1-numbers-100',
    version: 1,
    minutes: 15,
    summary: q('Bó 10 que thành 1 chục để đếm và so sánh số đến 100.', 'Bundle 10 sticks into 1 ten to count and compare numbers to 100.'),
    terms: [
      { vi: 'chục', en: 'ten', note: q('Một bó gồm 10 que tính.', 'One bundle of 10 sticks.') },
      { vi: 'đơn vị', en: 'one', note: q('Từng que tính để rời.', 'Single loose sticks.') },
      { vi: 'một trăm', en: 'one hundred', note: q('Gồm 10 bó chục gộp lại.', 'Ten bundles of ten together.') }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Các số đến 100 toán lớp 1', 'Numbers to 100 Grade 1 (Vietnamese)'), url: searchUrl('toán lớp 1 các số đến 100 chục và đơn vị') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Chục và đơn vị đến 100 (tiếng Anh)', 'Tens and ones to 100 for kids'), url: searchUrl('tens and ones to 100 for kids grade 1') }
    ],
    steps: {
      hook: {
        scenario: q('An xếp 2 bó chục và 5 que rời.', 'An puts 2 bundles of ten and 5 loose sticks.'),
        figure: { svg: figHook, alt: q('Hai bó 10 que bên trái và năm que rời bên phải.', 'Two bundles of 10 sticks on the left and five loose sticks on the right.') },
        prompt: q('Có 2 bó chục và 5 que rời. Là số nào?', 'There are 2 tens and 5 ones. Which number?'),
        options: [
          { text: q('Số 25', 'Number 25'), svg: numCard(25), alt: q('Thẻ số 25.', 'Card with number 25.') },
          { text: q('Số 52', 'Number 52'), svg: numCard(52), alt: q('Thẻ số 52.', 'Card with number 52.') }
        ],
        answer: 0,
        reveal: q('Là số 25. Chữ số 2 đứng trước chỉ 2 chục, chữ số 5 chỉ 5 que rời.', 'It is 25. The first digit 2 shows 2 tens; 5 shows 5 ones.')
      },
      explore: {
        intro: q('Con thêm que rồi bó thành chục, xếp số và đoán số nhé.', 'Add sticks to bundle tens, build a number and guess a number.'),
        widget: 'm1-numbers-100/sticks',
        tasks: [
          { id: 'bundle-ten', text: q('Thêm que đủ 10 rồi bấm Bó lại.', 'Add sticks to 10, then tap Bundle.'), auto: true },
          { id: 'build-36', text: q('Xếp đúng số 36 trên bảng.', 'Build the number 36 on the board.'), auto: true },
          { id: 'guess-42', text: q('Mục Đoán số: chọn số rồi bấm Xem đáp án.', 'Guess tab: pick the number, then tap Show.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Bó chục và que rời', 'Tens and loose sticks'), items: [
            { text: q('10 que bó lại thành 1 chục.', '10 sticks bundle into 1 ten.'), svg: chainTen, alt: q('Mười que rời, mũi tên chỉ sang một bó chục.', 'Ten loose sticks with an arrow to one bundle of ten.') },
            { text: q('3 bó và 4 que là số 34.', '3 bundles and 4 sticks make 34.'), svg: chain34, alt: q('Ba bó chục, bốn que rời và số 34.', 'Three bundles of ten, four loose sticks and 34.') },
            { text: q('34 khác 43 vì khác số chục.', '34 is not 43: different tens.'), svg: chainSwap, alt: q('Bên trái 3 bó 4 que ghi 34; bên phải 4 bó 3 que ghi 43.', 'Left: 3 tens 4 ones is 34; right: 4 tens 3 ones is 43.') }
          ] },
          { type: 'check', question: {
            id: 'w-bundle', type: 'mcq',
            prompt: q('Có 5 bó chục và 4 que rời. Là số nào?', 'There are 5 tens and 4 ones. Which number?'),
            figure: { svg: figCheck54, alt: q('Năm bó chục bên trái và bốn que rời bên phải.', 'Five bundles of ten on the left and four loose sticks on the right.') },
            options: [
              { text: q('Số 45', 'Number 45'), svg: numCard(45), alt: q('Thẻ số 45.', 'Card with number 45.'), feedback: q('Con đếm lại số bó chục bên trái rồi đặt số đó đứng trước nhé.', 'Count the bundles on the left and put that digit first.') },
              { text: q('Số 54', 'Number 54'), svg: numCard(54), alt: q('Thẻ số 54.', 'Card with number 54.'), correct: true, feedback: q('Đúng rồi. 5 chục đứng trước, 4 đơn vị đứng sau là 54.', 'Right. 5 tens first and 4 ones after make 54.') }
            ],
            explain: q('5 bó chục và 4 que rời viết là 54.', '5 bundles of ten and 4 loose sticks make 54.')
          } },
          { type: 'callout', kind: 'myth', text: q('Đừng viết ba mươi tư là 304. Ba chục và bốn đơn vị chỉ có hai chữ số.', 'Do not write thirty-four as 304. Three tens and four ones have two digits.') },
          { type: 'chain', title: q('Đến 100 và so sánh số', 'Up to 100 and comparing'), items: [
            { text: q('10 bó chục gộp lại thành 100.', '10 bundles of ten make 100.'), svg: chain100, alt: q('Mười bó chục, mũi tên chỉ sang số 100.', 'Ten bundles of ten with an arrow to 100.') },
            { text: q('So sánh hai số, xem số chục trước.', 'To compare, check the tens first.'), svg: chainCompare, alt: q('41 lớn hơn 29 vì 4 chục lớn hơn 2 chục.', '41 is greater than 29 because 4 tens beat 2 tens.') }
          ] },
          { type: 'check', question: {
            id: 'w-compare', type: 'mcq',
            prompt: q('19 và 21: thẻ nào nhiều que hơn?', '19 or 21: which card has more sticks?'),
            figure: { svg: figCheck21, alt: q('Thẻ 19 có 1 bó 9 que và thẻ 21 có 2 bó 1 que.', 'Card 19 with 1 ten 9 ones and card 21 with 2 tens 1 one.') },
            options: [
              { text: q('Số 19', 'Number 19'), svg: numCard(19), alt: q('Thẻ số 19.', 'Card with number 19.'), feedback: q('Con đừng nhìn số 9 trước. Hãy đếm xem bên nào nhiều bó chục hơn.', 'Do not check 9 first. Count which card has more bundles of ten.') },
              { text: q('Số 21', 'Number 21'), svg: numCard(21), alt: q('Thẻ số 21.', 'Card with number 21.'), correct: true, feedback: q('Đúng rồi. 21 có 2 chục, nhiều hơn 1 chục của 19.', 'Right. 21 has 2 tens, more than 1 ten in 19.') }
            ],
            explain: q('So số chục trước: 2 chục lớn hơn 1 chục nên 21 lớn hơn 19.', 'Check tens first: 2 tens beat 1 ten, so 21 is bigger.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: 10 que là 1 chục, 34 khác 43, 10 chục là 100, so sánh xem chục trước.', 'Four boxes: 10 sticks make 1 ten, 34 is not 43, 10 tens make 100, check tens first.') },
        keyPoints: [
          { text: q('10 que là 1 chục.', '10 sticks make 1 ten.'), svg: kpTen, alt: q('Một bó chục ghi 10 que: 1 chục.', 'One bundle labelled 10 sticks: 1 ten.') },
          { text: q('Số trước chỉ số chục.', 'First digit shows tens.'), svg: kpOrder, alt: q('Số 34 và số 43 khác nhau.', 'Numbers 34 and 43 are different.') },
          { text: q('10 chục là số 100.', '10 tens make 100.'), svg: kp100, alt: q('Số 100 ghi 10 chục là 100.', '100 labelled 10 tens is 100.') },
          { text: q('So sánh, xem chục trước.', 'Compare tens first.'), svg: kpCmp, alt: q('41 lớn hơn 29, xem chục trước.', '41 is greater than 29, check tens first.') }
        ],
        links: [
          { lesson: 'm1-numbers-10', note: q('Ôn đếm đến 10 để bó que chục thật nhanh.', 'Review counting to 10 to bundle tens quickly.') },
          { lesson: 'm1-compare', note: q('Ôn so sánh hai số một chữ số trước khi so số chục.', 'Review comparing single digits before comparing tens.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-read', type: 'mcq', kind: 'compute',
            prompt: q('Có 6 bó chục và 7 que rời. Là số nào?', 'There are 6 tens and 7 ones. Which number?'),
            figure: { svg: fig67, alt: q('Sáu bó chục bên trái và bảy que rời bên phải.', 'Six bundles of ten on the left and seven loose sticks on the right.') },
            options: [
              { text: q('Số 67', 'Number 67'), svg: numCard(67), alt: q('Thẻ số 67.', 'Card with number 67.'), correct: true, feedback: q('Đúng rồi. 6 chục đứng trước, 7 đơn vị đứng sau là 67.', 'Right. 6 tens first and 7 ones after make 67.') },
              { text: q('Số 76', 'Number 76'), svg: numCard(76), alt: q('Thẻ số 76.', 'Card with number 76.'), feedback: q('Con đếm lại số bó chục bên trái xem có mấy bó nhé.', 'Count the bundles of ten on the left again.') }
            ],
            explain: q('6 bó chục và 7 que rời viết là 67.', '6 tens and 7 ones are written as 67.') },
          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Bi viết bảy mươi lăm là 705. Bi viết đúng chưa?', 'Bi wrote seventy-five as 705. Is Bi right?'),
            figure: { svg: fig705, alt: q('Bảng con ghi 705 bên cạnh khung chữ bảy mươi lăm.', 'Slate showing 705 beside a box saying seventy-five.') },
            options: [
              { text: q('Đúng, 705', 'Yes, 705'), svg: numCard(705), alt: q('Thẻ số 705.', 'Card with number 705.'), feedback: q('Con đếm xem 705 có mấy chữ số. Bảy mươi lăm chỉ có 7 chục và 5 đơn vị.', 'Count the digits in 705. Seventy-five has 7 tens and 5 ones.') },
              { text: q('Sai, là 75', 'No, it is 75'), svg: numCard(75), alt: q('Thẻ số 75.', 'Card with number 75.'), correct: true, feedback: q('Đúng rồi. Bảy mươi lăm gồm 7 chục và 5 đơn vị, viết là 75.', 'Right. Seventy-five has 7 tens and 5 ones, written 75.') }
            ],
            explain: q('Bảy mươi lăm chỉ có hai chữ số: 7 chục và 5 đơn vị là 75.', 'Seventy-five has two digits: 7 tens and 5 ones make 75.') },
          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Đang có 8 bó chục. Thêm 1 bó nữa là mấy?', 'You have 8 tens. Add 1 more ten: how many?'),
            figure: { svg: figAddTen, alt: q('Tám bó chục và mũi tên thêm một bó chục nữa.', 'Eight bundles of ten with an arrow adding one more bundle.') },
            options: [
              { text: q('Số 90', 'Number 90'), svg: numCard(90), alt: q('Thẻ số 90.', 'Card with number 90.'), correct: true, feedback: q('Đúng rồi. 8 bó chục thêm 1 bó chục là 9 bó chục, tức 90.', 'Right. 8 tens plus 1 ten make 9 tens, which is 90.') },
              { text: q('Số 81', 'Number 81'), svg: numCard(81), alt: q('Thẻ số 81.', 'Card with number 81.'), feedback: q('Con nhìn kĩ phần thêm vào: đó là 1 bó chục hay 1 que rời?', 'Look closely at what is added: is it 1 bundle or 1 stick?') }
            ],
            explain: q('Thêm 1 bó chục là tăng thêm 10 que, từ 80 lên 90.', 'Adding 1 bundle adds 10 sticks, going from 80 to 90.') },
          { id: 'p-compare-big', type: 'mcq', kind: 'connect',
            prompt: q('Giữa 58 và 62, chọn thẻ bé hơn.', 'Between 58 and 62, pick the smaller.'),
            figure: { svg: fig58v62, alt: q('Thẻ số 58 và thẻ số 62 đặt cạnh nhau, giữa có dấu hỏi.', 'Cards 58 and 62 side by side with a question mark.') },
            options: [
              { text: q('Số 58', 'Number 58'), svg: numCard(58), alt: q('Thẻ số 58.', 'Card with number 58.'), correct: true, feedback: q('Đúng rồi. 58 có 5 chục, bé hơn 6 chục của 62.', 'Right. 58 has 5 tens, less than 6 tens in 62.') },
              { text: q('Số 62', 'Number 62'), svg: numCard(62), alt: q('Thẻ số 62.', 'Card with number 62.'), feedback: q('Con đừng chỉ nhìn số 2. Hãy so chữ số đứng trước của hai số nhé.', 'Do not look only at 2. Compare the first digit of each number.') }
            ],
            explain: q('5 chục bé hơn 6 chục nên 58 bé hơn 62.', '5 tens are less than 6 tens, so 58 is smaller than 62.') }
        ]
      },
      apply: {
        intro: q('Dùng bó chục để đếm và so đồ vật quanh con.', 'Use tens to count and compare everyday things.'),
        questions: [
          { id: 'a-pencils', type: 'mcq', kind: 'real-world',
            prompt: q('7 hộp 10 bút và 3 bút lẻ. Có mấy bút?', '7 boxes of 10 pencils and 3 loose. How many?'),
            figure: { svg: figPencils, alt: q('Bảy hộp bút ghi số 10 và ba cây bút lẻ.', 'Seven boxes marked 10 and three loose pencils.') },
            options: [
              { text: q('73 cây', '73 pencils'), svg: numCard(73), alt: q('Thẻ số 73.', 'Card with number 73.'), correct: true, feedback: q('Đúng rồi. 7 hộp chục và 3 cây lẻ là 73 cây bút.', 'Right. 7 boxes of ten and 3 loose make 73 pencils.') },
              { text: q('10 cây', '10 pencils'), svg: numCard(10), alt: q('Thẻ số 10.', 'Card with number 10.'), feedback: q('Mỗi hộp có tới 10 cây bút. Con đừng đếm mỗi hộp như 1 cây nhé.', 'Each box holds 10 pencils. Do not count each box as 1 pencil.') }
            ],
            explain: q('7 hộp chục là 70 cây, thêm 3 cây lẻ là 73 cây bút.', '7 boxes of ten make 70, plus 3 loose make 73 pencils.') },
          { id: 'a-stickers', type: 'mcq', kind: 'real-world',
            prompt: q('Na có 49 nhãn, Bi có 51 nhãn. Ai nhiều hơn?', 'Na has 49 stickers, Bi has 51. Who has more?'),
            figure: { svg: figStickers, alt: q('Thẻ của Na ghi 49 và thẻ của Bi ghi 51.', 'Na card showing 49 and Bi card showing 51.') },
            options: [
              { text: q('Bạn Na', 'Na has more'), svg: kidCard('Na', 49), alt: q('Thẻ bạn Na ghi 49.', 'Card for Na with 49.'), feedback: q('Con so số chục đứng trước của 49 và 51 xem số nào lớn hơn.', 'Compare the first digit of 49 and 51 to see which is bigger.') },
              { text: q('Bạn Bi', 'Bi has more'), svg: kidCard('Bi', 51), alt: q('Thẻ bạn Bi ghi 51.', 'Card for Bi with 51.'), correct: true, feedback: q('Đúng rồi. 51 có 5 chục, lớn hơn 4 chục của 49.', 'Right. 51 has 5 tens, more than 4 tens in 49.') }
            ],
            explain: q('So số chục trước: 5 chục lớn hơn 4 chục nên Bi nhiều hơn.', 'Check tens first: 5 tens beat 4 tens, so Bi has more.') }
        ],
        mission: q('Con thử đếm 10 chiếc đũa rồi bó lại thành 1 chục cùng bố mẹ nhé.', 'Count 10 chopsticks and bundle them into 1 ten with your parents.')
      },
      review: {
        cards: [
          { id: 'c-ten', front: q('Mấy que tính bó thành 1 chục?', 'How many sticks bundle into 1 ten?'), back: q('10 que tính.', '10 sticks.'), figure: { svg: kpTen, alt: q('Một bó chục gồm 10 que.', 'One bundle of 10 sticks.') } },
          { id: 'c-place', front: q('Trong số 34, chữ số 3 đứng trước chỉ gì?', 'In 34, what does the first digit 3 show?'), back: q('Chỉ 3 chục.', 'It shows 3 tens.'), figure: { svg: kpOrder, alt: q('Số 34 và số 43.', 'Numbers 34 and 43.') } },
          { id: 'c-swap', front: q('Số 34 và số 43 có bằng nhau không?', 'Are 34 and 43 the same number?'), back: q('Không, vì số chục khác nhau.', 'No, because they have different tens.') },
          { id: 'c-100', front: q('10 bó chục gộp lại là số mấy?', 'What number do 10 tens make?'), back: q('Là số 100.', 'They make 100.'), figure: { svg: kp100, alt: q('Số 100.', 'Number 100.') } },
          { id: 'c-cmp', front: q('So sánh hai số hai chữ số, xem gì trước?', 'To compare two-digit numbers, check what first?'), back: q('Xem chữ số chỉ chục đứng trước.', 'Check the tens digit first.'), figure: { svg: kpCmp, alt: q('41 lớn hơn 29.', '41 is greater than 29.') } }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
