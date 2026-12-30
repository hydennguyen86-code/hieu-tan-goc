/* [Sonnet-B] m3-mul-div - Nhân, chia và phép chia có dư (lớp 3). Original text and figures. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', PURPLE = '#7c3aed', PINK = '#f472b6', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d';

  function dot(x, y, fill, stroke, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 11) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>'; }
  function candy(x, y, left) { return dot(x, y, left ? '#fecaca' : PINK, left ? RED : '#9d174d', 9); }
  function box(x, y, w, h, fill, stroke, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 14) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>'; }
  function array(x0, y0, rows, cols, cell) {
    var s = '';
    for (var i = 0; i < rows; i++) for (var j = 0; j < cols; j++) s += dot(x0 + j * cell + cell / 2, y0 + i * cell + cell / 2, i % 2 ? '#a78bfa' : PURPLE, '#4c1d95', cell * 0.34);
    return s;
  }

  /* Figure: 3 rows of 4 (written 4 × 3: "4 taken 3 times", the Vietnamese textbook reading) and the turned array (3 × 4) */
  var figArray = '<svg viewBox="0 0 640 368" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="368" fill="#f8fafc"/>' +
    box(40, 48, 188, 148, '#f5f3ff', PURPLE) + array(52, 60, 3, 4, 44) +
    T(150, 248, '3 hàng, mỗi hàng 4', '3 rows, 4 in each', { size: 30, weight: 700, fill: INK }) +
    T(150, 326, '4 × 3 = 12', '4 × 3 = 12', { size: 32, weight: 800, fill: PURPLE }) +
    '<path d="M268,128 Q320,78 372,128" fill="none" stroke="' + MUTED + '" stroke-width="5" stroke-linecap="round"/><path d="M360,108 L374,130 L350,132" fill="none" stroke="' + MUTED + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
    T(320, 44, 'xoay', 'turn', { size: 30, weight: 700, fill: MUTED }) +
    box(412, 28, 148, 188, '#f5f3ff', PURPLE) + array(424, 40, 4, 3, 44) +
    T(486, 248, '4 hàng, mỗi hàng 3', '4 rows, 3 in each', { size: 30, weight: 700, fill: INK }) +
    T(486, 326, '3 × 4 = 12', '3 × 4 = 12', { size: 32, weight: 800, fill: PURPLE }) +
    '</svg>';

  /* Figure: 13 candies in bags of 4 -> 3 bags and 1 left */
  var figRemain = (function () {
    var s = '<svg viewBox="0 0 640 356" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="356" fill="#f8fafc"/>', i, j;
    for (i = 0; i < 3; i++) {
      s += box(30 + i * 140, 24, 124, 100, '#fde68a', '#b45309', 18);
      for (j = 0; j < 4; j++) s += candy(62 + i * 140 + (j % 2) * 56, 56 + Math.floor(j / 2) * 40, false);
    }
    s += box(470, 24, 100, 100, '#ffffff', RED, 18).replace('stroke-width="3"', 'stroke-width="3" stroke-dasharray="8 6"') + candy(520, 74, true);
    s += T(520, 162, 'dư 1', 'left over: 1', { size: 30, weight: 800, fill: RED });
    s += T(224, 162, '3 túi, mỗi túi 4 cái', '3 bags, 4 in each', { size: 30, weight: 700, fill: INK });
    s += T(320, 234, '13 : 4 = 3 (dư 1)', '13 ÷ 4 = 3 remainder 1', { size: 30, weight: 800, fill: PURPLE });
    s += T(320, 304, '1 bé hơn 4: hết vòng', '1 is less than 4: no more rounds', { size: 30, weight: 700, fill: RED });
    return s + '</svg>';
  })();

  /* ---------- Picture-first kit (grade 3 reads little): big objects, numbers, at most a few words ---------- */
  var pic = KL.svg.card, heap = KL.svg.heap, arrow = KL.svg.arrow;   // shared kit (js/svg.js)
  function plate(cx, cy, k, kind) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="44" ry="34" fill="#fff7ed" stroke="#c2410c" stroke-width="3"/>' +
      heap(cx, cy, k, function (x, y) { return kind === 'dot' ? dot(x, y, PURPLE, '#4c1d95', 9) : candy(x, y, false); });
  }
  function bag(cx, cy, k, empty) {
    return '<rect x="' + (cx - 40) + '" y="' + (cy - 36) + '" width="80" height="72" rx="14" fill="' + (empty ? '#fff' : '#fde68a') + '" stroke="#b45309" stroke-width="3"' + (empty ? ' stroke-dasharray="8 6"' : '') + '/>' +
      heap(cx, cy, k, function (x, y) { return candy(x, y, false); });
  }
  function arrow(x1, y1, x2, y2, color) {
    var a = Math.atan2(y2 - y1, x2 - x1), hx = x2 - 14 * Math.cos(a - 0.5), hy = y2 - 14 * Math.sin(a - 0.5), kx = x2 - 14 * Math.cos(a + 0.5), ky = y2 - 14 * Math.sin(a + 0.5);
    return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + ' M' + hx.toFixed(1) + ',' + hy.toFixed(1) + ' L' + x2 + ',' + y2 + ' L' + kx.toFixed(1) + ',' + ky.toFixed(1) + '" fill="none" stroke="' + (color || MUTED) + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  var BIG = { size: 30, weight: 800, fill: PURPLE };

  /* 4 plates with 3 dots: 3 + 3 + 3 + 3 = 3 × 4 */
  var picGroups = pic(plate(62, 80, 3, 'dot') + plate(154, 80, 3, 'dot') + plate(246, 80, 3, 'dot') + plate(338, 80, 3, 'dot') +
    T(200, 160, '3 + 3 + 3 + 3', '3 + 3 + 3 + 3', { size: 24, weight: 700, fill: INK }) + T(200, 200, '= 3 × 4 = 12', '= 3 × 4 = 12', BIG));
  var picRows = pic(array(112, 18, 3, 4, 44) + T(200, 196, '4 × 3 = 12', '4 × 3 = 12', BIG));
  var picTurn = pic(array(30, 52, 3, 4, 28) + '<path d="M172,70 Q200,24 228,70" fill="none" stroke="' + MUTED + '" stroke-width="5" stroke-linecap="round"/>' + arrow(212, 52, 230, 74) +
    T(200, 108, 'xoay', 'turn', { size: 22, weight: 800, fill: MUTED }) + array(270, 24, 4, 3, 28) +
    T(200, 186, 'không thêm, không bớt', 'nothing added, nothing taken', { size: 22, weight: 700, fill: INK }));
  var picCols = pic(array(134, 12, 4, 3, 44) + T(320, 110, '3 × 4', '3 × 4', BIG) + T(320, 150, '= 12', '= 12', BIG));
  var picShare = pic(heap(56, 100, 12, function (x, y) { return candy(x, y, false); }) + arrow(118, 100, 150, 100) +
    plate(205, 100, 4) + plate(300, 56, 4) + plate(300, 164, 4) +
    T(370, 112, '4', '4', { size: 30, weight: 800, fill: '#9d174d' }));
  var picBags = pic(heap(56, 100, 12, function (x, y) { return candy(x, y, false); }) + arrow(118, 100, 150, 100) +
    bag(200, 60, 3) + bag(300, 60, 3) + bag(200, 150, 3) + bag(300, 150, 3) + T(370, 112, '4', '4', { size: 30, weight: 800, fill: '#b45309' }));
  var picInverse = pic(T(200, 70, '3 × 4 = 12', '3 × 4 = 12', BIG) + T(200, 186, '12 : 3 = 4', '12 ÷ 3 = 4', { size: 30, weight: 800, fill: '#9d174d' }) +
    arrow(100, 92, 100, 150, MUTED) + arrow(300, 150, 300, 92, MUTED) + T(200, 126, 'ngược nhau', 'opposites', { size: 22, weight: 700, fill: MUTED }));
  var picRounds = pic([13, 9, 5, 1].map(function (n, i) {
    var x = 50 + i * 100;
    return '<circle cx="' + x + '" cy="100" r="36" fill="' + (n < 4 ? '#fee2e2' : '#fce7f3') + '" stroke="' + (n < 4 ? RED : '#9d174d') + '" stroke-width="3"/>' +
      T(x, 112, String(n), String(n), { size: 30, weight: 800, fill: n < 4 ? RED : INK }) +
      (i < 3 ? arrow(x + 40, 100, x + 60, 100) + T(x + 50, 162, '− 4', '− 4', { size: 22, weight: 800, fill: MUTED }) : '');
  }).join(''));
  var picFive = pic(bag(150, 100, 4) + candy(250, 100, false) + T(200, 190, 'còn 5: đủ 1 túi nữa', '5 left: one more bag', { size: 22, weight: 800, fill: GREEN }) +
    '<path d="M300,80 l14,16 l26,-32" fill="none" stroke="' + GREEN + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>');
  var picOne = pic(bag(150, 100, 0, true) + T(150, 104, 'cần 4', 'needs 4', { size: 22, weight: 700, fill: MUTED }) + candy(250, 100, true) +
    '<path d="M300,78 l40,40 M340,78 l-40,40" stroke="' + RED + '" stroke-width="7" stroke-linecap="round"/>' +
    T(200, 190, 'còn 1: dừng. Dư 1', '1 left: stop. Remainder 1', { size: 22, weight: 800, fill: RED }));
  var picRemain = pic(bag(70, 80, 4) + bag(170, 80, 4) + bag(270, 80, 4) + candy(352, 80, true) +
    T(200, 174, '13 : 4 = 3 (dư 1)', '13 ÷ 4 = 3 r 1', BIG) + T(352, 128, 'dư', 'left', { size: 22, weight: 800, fill: RED }));
  /* ---------- Added 10/12/2026 (idea only from Illustrative Mathematics K–5, Grade 3 Units 1 and 4, CC BY 4.0; words and pictures our own) ---------- */
  function orange(x, y) { return dot(x, y, '#fb923c', '#c2410c', 9); }
  function basket(cx, cy) { return '<rect x="' + (cx - 40) + '" y="' + (cy - 34) + '" width="80" height="68" rx="14" fill="#fef3c7" stroke="#b45309" stroke-width="3"/>' + heap(cx, cy, 4, orange); }
  /* why, after picRemain: 14 oranges = 3 baskets of 4 + 2 left */
  var picOranges = pic(basket(56, 62) + basket(146, 62) + basket(236, 62) +
    '<rect x="294" y="28" width="92" height="68" rx="14" fill="#fff" stroke="' + RED + '" stroke-width="3" stroke-dasharray="8 6"/>' + orange(326, 62) + orange(354, 62) +
    T(340, 124, 'dư 2', 'left: 2', { size: 22, weight: 800, fill: RED }) +
    T(150, 150, '14 : 4 = 3 (dư 2)', '14 ÷ 4 = 3 r 2', { size: 24, weight: 800, fill: PURPLE }) +
    T(200, 218, '4 × 3 + 2 = 14', '4 × 3 + 2 = 14', { size: 24, weight: 800, fill: GREEN }), 238);
  /* why check after c-rem: a-sort's 14 candies in bags of 5 (2 bags, 4 left), plus 1 */
  var picPlusOne = pic(bag(56, 70, 5) + bag(146, 70, 5) +
    '<rect x="196" y="34" width="100" height="72" rx="14" fill="#fff" stroke="' + RED + '" stroke-width="3" stroke-dasharray="8 6"/>' + heap(246, 70, 4, function (x, y) { return candy(x, y, true); }) +
    candy(356, 70, false) + arrow(342, 70, 304, 70) + T(356, 40, '+ 1', '+ 1', { size: 24, weight: 800, fill: INK }) +
    T(246, 160, 'Dư ?', 'Rem ?', { size: 22, weight: 800, fill: RED }), 216);
  /* apply: 24 loose pencils (2 rows of 12, no groups drawn) and one empty sample box of 5 */
  function pencil(x, y) { return '<g class="pencil"><rect x="' + x + '" y="' + y + '" width="10" height="44" rx="2" fill="#facc15" stroke="#a16207" stroke-width="2"/><path d="M' + x + ',' + (y + 44) + ' l5,10 l5,-10" fill="#fde68a" stroke="#a16207" stroke-width="2"/></g>'; }
  var picPencils = (function () {
    var s = '';
    for (var i = 0; i < 24; i++) s += pencil(14 + (i % 12) * 19, 20 + Math.floor(i / 12) * 66);
    s += '<rect x="270" y="30" width="114" height="80" rx="12" fill="#e0f2fe" stroke="#0369a1" stroke-width="3" stroke-dasharray="8 6"/>' +
      T(327, 66, '5 cây', '5 pencils', { size: 22, weight: 800, fill: '#0369a1' }) +
      T(200, 178, '24 : 5 = ?', '24 ÷ 5 = ?', { size: 26, weight: 800, fill: PURPLE });
    return pic(s, 228);
  })();

  var picCar = pic('<rect x="40" y="40" width="150" height="90" rx="20" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/>' + heap(115, 85, 4, function (x, y) { return dot(x, y, '#fdba74', '#9a3412', 9); }) +
    '<rect x="220" y="40" width="150" height="90" rx="20" fill="#fff" stroke="#1d4ed8" stroke-width="3" stroke-dasharray="8 6"/>' + dot(295, 85, '#fdba74', '#9a3412', 9) +
    T(295, 170, '+1 xe', '+1 car', { size: 26, weight: 800, fill: '#1d4ed8' }) + T(115, 170, 'đủ 4', 'full', { size: 22, weight: 700, fill: INK }));

  /* Summary map: the whole lesson in four stacked pictures */
  var figMap = (function () {
    function cell(x, y, inner, title, sum, fill, stroke, ink) {
      return '<rect x="' + x + '" y="' + y + '" width="368" height="204" rx="20" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>' + inner +
        T(x + 184, y + 138, title[0], title[1], { size: 22, weight: 800, fill: INK }) + T(x + 184, y + 184, sum[0], sum[1], { size: 22, weight: 800, fill: ink });
    }
    var s = '<svg viewBox="0 0 400 980" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="980" fill="#f8fafc"/>';
    s += '<circle cx="200" cy="52" r="36" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="4"/>' + T(200, 62, '× :', '× :', { size: 30, weight: 800, fill: '#4c1d95' });
    s += cell(16, 112, plate(90, 170, 3, 'dot') + plate(200, 170, 3, 'dot') + plate(310, 170, 3, 'dot'),
      ['NHÂN: nhóm bằng nhau', 'MULTIPLY: equal groups'], ['3 × 3 = 9', '3 × 3 = 9'], '#fff', PURPLE, PURPLE);
    s += cell(16, 328, array(62, 356, 2, 3, 28) + T(200, 394, '=', '=', { size: 32, weight: 800, fill: INK }) + array(254, 342, 3, 2, 28),
      ['Đổi chỗ vẫn bằng', 'Swap: same answer'], ['3 × 2 = 2 × 3', '3 × 2 = 2 × 3'], '#fff', PURPLE, PURPLE);
    s += cell(16, 544, plate(90, 602, 2) + plate(200, 602, 2) + plate(310, 602, 2),
      ['CHIA: chia đều', 'DIVIDE: share equally'], ['6 : 3 = 2', '6 ÷ 3 = 2'], '#fff', '#9d174d', '#9d174d');
    s += cell(16, 760, bag(108, 818, 4) + bag(212, 818, 4) + candy(308, 818, true),
      ['SỐ DƯ bé hơn số chia', 'REMAINDER < divisor'], ['9 : 4 = 2 (dư 1)', '9 ÷ 4 = 2 r 1'], '#fee2e2', RED, RED);
    return s + '</svg>';
  })();

  /* Figure (apply): 13 children, 4 cars of 4 seats */
  var figCars = (function () {
    var s = '<svg viewBox="0 0 640 284" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="284" fill="#f8fafc"/>', i, j, n = 0;
    for (i = 0; i < 4; i++) {
      s += box(24 + i * 152, 24, 136, 96, '#dbeafe', '#1d4ed8', 16);
      for (j = 0; j < 4; j++) { if (n < 13) { s += dot(52 + i * 152 + j * 28, 72, '#fdba74', '#9a3412', 10); n++; } else s += '<circle cx="' + (52 + i * 152 + j * 28) + '" cy="72" r="10" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="4 4"/>'; }
      s += T(92 + i * 152, 162, 'xe ' + (i + 1), 'car ' + (i + 1), { size: 30, weight: 700, fill: INK });
    }
    s += T(320, 232, '13 bạn, mỗi xe 4 chỗ', '13 children, 4 seats per car', { size: 30, weight: 800, fill: INK });
    return s + '</svg>';
  })();

  function q(s, en) { return { vi: s, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm3-mul-div',
    version: 10,
    minutes: 18,
    summary: q('Vì sao 13 bạn đi xe 4 chỗ lại cần 4 xe chứ không phải 3? Cùng tìm hiểu nhân, chia và số dư.', 'Why do 13 children in 4-seat cars need 4 cars, not 3? Let\'s explore multiplying, dividing and remainders.'),

    terms: [
      { vi: 'phép nhân', en: 'multiplication', note: q('gộp các nhóm bằng nhau', 'joining equal groups') },
      { vi: 'số chia', en: 'divisor', note: q('số ta chia cho', 'the number we divide by') },
      { vi: 'mảng (hàng và cột)', en: 'array (rows and columns)' },
      { vi: 'phép chia', en: 'division' },
      { vi: 'chia đều', en: 'sharing equally' },
      { vi: 'số dư', en: 'remainder', note: q('phần còn lại không đủ chia thêm', 'what is left and cannot be shared again') },
      { vi: 'chia hết', en: 'divides exactly', note: q('số dư bằng 0', 'the remainder is 0') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Lập bảng nhân 4', en: 'Building the four times table' },
        url: 'https://www.youtube.com/watch?v=GloMJ_LwzVA' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Phép chia hết và phép chia có dư', en: 'Exact division and division with remainders' },
        url: 'https://www.youtube.com/watch?v=BthpSkIUWzM' },
      { kind: 'video', lang: 'en', source: 'Khan Academy', verified: '2026-11-30',
        title: { vi: 'Nhóm bằng nhau trong phép nhân', en: 'Equal groups in multiplication' },
        url: 'https://www.youtube.com/watch?v=RNxwasijbAo' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Chia có dư cho trẻ em (tiếng Anh)', 'Division with remainders for kids (English)'),
        url: search('division with remainders for kids grade 3') }
    ],

    steps: {
      hook: {
        scenario: q('Lớp con đi tham quan. Có 13 bạn. Mỗi xe ngồi được 4 bạn.', 'Your class goes on a trip. There are 13 children. Each car seats 4.'),
        prompt: q('Cần mấy xe để chở hết các bạn?', 'How many cars do you need to take everyone?'),
        options: [
          { text: q('3 xe', '3 cars') },
          { text: q('4 xe', '4 cars') },
          { text: q('3 xe, mỗi xe cho 1 bạn ngồi chen', '3 cars, one child squeezes into each') }
        ],
        answer: 1,
        reveal: q('3 xe chỉ chở được 12 bạn. Xe 4 chỗ không chở được 5 bạn.\nCòn 1 bạn nữa nên phải thêm một xe. Bạn còn lại ấy gọi là số dư.', '3 cars carry only 12 children. A 4-seat car cannot carry 5.\nOne child is still waiting, so we need one more car. That child is the remainder.')
      },

      explore: {
        intro: q('Có hai chế độ. Chế độ thứ nhất xếp các chấm thành **hàng và cột**. Chế độ thứ hai là **chia kẹo**. Con bấm các nút to và nhìn kỹ nhé.', 'There are two views. One lines dots up in **rows and columns**. The other **shares candies**. Press the big buttons and look closely.'),
        widget: 'm3-mul-div/share-lab',
        tasks: [
          { id: 'array', auto: true, text: q('Ở chế độ “Hàng và cột”, chọn số hàng khác số chấm mỗi hàng rồi bấm “Xoay mảng”. Số chấm có đổi không?', 'In “Rows and columns”, set the number of rows different from the dots in each row, then press “Turn the array”. Does the number of dots change?') },
          { id: 'share', auto: true, text: q('Ở chế độ “Chia kẹo”, chia đều vào đĩa, ví dụ 12 kẹo cho 3 đĩa. Bấm “Chia một vòng” đến hết. Mỗi đĩa được mấy cái?', 'In “Share candies”, use plates (for example 12 candies, 3 plates). Press “One round” until done. How many on each plate?') },
          { id: 'bags', auto: true, text: q('Đổi sang “Chia theo túi” (ví dụ mỗi túi 3 cái). Được mấy túi?', 'Switch to “Fill bags” (for example 3 in each bag). How many bags can you fill?') },
          { id: 'remainder', auto: true, text: q('Chọn số kẹo chia có dư, ví dụ 13 kẹo và số 4. Chia đến hết. Còn mấy cái? Vì sao không chia thêm được?', 'Change to a number that leaves a remainder (for example 13 candies and the number 4). Share until done. How many are left? Why can we not share more?') }
        ],
        phet: {
          sim: 'arithmetic', locale: 'vi',
          title: q('Số học', 'Arithmetic'),
          task: q('Mở mô phỏng và thử vài bài nhân hoặc chia. Mỗi lần, con hãy nghĩ xem có mấy nhóm và mỗi nhóm có mấy cái.', 'Open the simulation and try a few multiplication or division tasks. Each time, think: how many groups, and how many in each?')
        }
      },

      why: {
        blocks: [
          { type: 'text', text: q('**Nhân** là gộp các nhóm **bằng nhau**.', '**Multiplying** joins **equal** groups.') },
          { type: 'figure', svg: picGroups,
            alt: q('4 đĩa, mỗi đĩa 3 chấm. 3 + 3 + 3 + 3 = 3 × 4 = 12.', '4 plates with 3 dots on each. 3 + 3 + 3 + 3 = 3 × 4 = 12.'),
            caption: q('3 được lấy 4 lần.', '3 taken 4 times.') },
          { type: 'chain', title: q('Vì sao 4 × 3 = 3 × 4?', 'Why is 4 × 3 = 3 × 4?'), items: [
            { svg: picRows, alt: q('3 hàng, mỗi hàng 4 chấm. 4 × 3 = 12.', '3 rows of 4 dots. 4 × 3 = 12.'),
              text: q('3 hàng, mỗi hàng 4 chấm.', '3 rows, 4 dots in each.') },
            { svg: picTurn, alt: q('Mảng chấm được xoay lại. Không thêm, không bớt chấm nào.', 'The dot array is turned. No dot is added or taken away.'),
              text: q('Xoay mảng chấm lại.', 'Turn the dot array.') },
            { svg: picCols, alt: q('4 hàng, mỗi hàng 3 chấm. 3 × 4 = 12.', '4 rows of 3 dots. 3 × 4 = 12.'),
              text: q('Vẫn 12 chấm. Vậy 4 × 3 = 3 × 4.', 'Still 12 dots. So 4 × 3 = 3 × 4.') }
          ] },
          { type: 'check', question: { id: 'c-turn', type: 'mcq',
            prompt: q('5 hàng, mỗi hàng 2 ghế. Xếp lại thành 2 hàng, mỗi hàng 5 ghế. Số ghế thế nào?', '5 rows of 2 chairs. Rearrange into 2 rows of 5 chairs. What happens to the number of chairs?'),
            options: [
              { text: q('Vẫn là 10 ghế', 'Still 10 chairs'), correct: true, feedback: q('Đúng! Ta chỉ xếp lại, không thêm ghế nào.', 'Yes! We only rearranged them. No chair was added.') },
              { text: q('Nhiều hơn 10 ghế', 'More than 10 chairs'), feedback: q('Xoay mảng chấm, chấm không tự sinh thêm. Ghế cũng vậy.', 'When you turned the dots, no new dots appeared. Chairs are the same.') },
              { text: q('Ít hơn 10 ghế', 'Fewer than 10 chairs'), feedback: q('Không ghế nào biến mất. Ta chỉ đổi cách xếp.', 'No chair disappeared. We only changed how they are arranged.') }
            ],
            explain: q('Đổi chỗ hai số trong phép nhân, kết quả không đổi.', 'Swapping the two numbers in a multiplication does not change the answer.') } },
          { type: 'callout', kind: 'myth', text: q('**“Nhân luôn làm số to lên.”** Chưa đúng: 5 × 1 = 5, còn 5 × 0 = 0.', '**“Multiplying always makes a number bigger.”** Not quite: 5 × 1 = 5, and 5 × 0 = 0.') },
          { type: 'chain', title: q('Chia có hai cách', 'Two ways to divide'), items: [
            { svg: picShare, alt: q('12 viên kẹo chia đều vào 3 đĩa. Mỗi đĩa 4 viên.', '12 candies shared equally on 3 plates. 4 on each plate.'),
              text: q('**Chia đều:** 12 kẹo cho 3 bạn. Mỗi bạn 4 cái.', '**Share equally:** 12 candies for 3 friends. 4 each.') },
            { svg: picBags, alt: q('12 viên kẹo xếp vào túi, mỗi túi 3 viên. Được 4 túi.', '12 candies put in bags of 3. That makes 4 bags.'),
              text: q('**Chia theo túi:** mỗi túi 3 cái. Được 4 túi.', '**Fill bags:** 3 in each bag. That makes 4 bags.') },
            { svg: picInverse, alt: q('3 × 4 = 12 và 12 : 3 = 4 là hai phép ngược nhau.', '3 × 4 = 12 and 12 ÷ 3 = 4 undo each other.'),
              text: q('Chia là **ngược** của nhân.', 'Dividing is the **opposite** of multiplying.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“12 : 3 và 3 : 12 như nhau.”** Không! 12 kẹo cho 3 bạn: mỗi bạn 4 cái. 3 kẹo cho 12 bạn: không đủ mỗi bạn 1 cái.', '**“12 ÷ 3 and 3 ÷ 12 are the same.”** No! 12 candies for 3 friends: 4 each. 3 candies for 12 friends: not even 1 each.') },
          { type: 'chain', title: q('Vì sao số dư luôn bé hơn số chia?', 'Why is the remainder always less than the divisor?'), items: [
            { svg: picRounds, alt: q('Chia 13 cho 4: mỗi vòng bớt 4. 13, rồi 9, rồi 5, rồi 1.', 'Divide 13 by 4: each round takes 4. 13, then 9, then 5, then 1.'),
              text: q('Mỗi vòng lấy 4 kẹo: 13 → 9 → 5 → 1.', 'Each round takes 4 candies: 13 → 9 → 5 → 1.') },
            { svg: picFive, alt: q('Còn 5 viên: đủ thêm một túi 4 viên.', '5 left: enough for one more bag of 4.'),
              text: q('Còn 5: vẫn đủ 4. Chia tiếp!', '5 left: still enough for 4. Keep going!') },
            { svg: picOne, alt: q('Còn 1 viên, túi cần 4 viên. Không đủ, dừng lại. Dư 1.', '1 left, but a bag needs 4. Not enough, so stop. Remainder 1.'),
              text: q('Còn 1: không đủ 4. Dừng. **Số dư luôn bé hơn số chia.**', '1 left: not enough for 4. Stop. **The remainder is always less than the divisor.**') }
          ] },
          { type: 'figure', svg: picRemain,
            alt: q('3 túi, mỗi túi 4 viên kẹo, và 1 viên dư. 13 : 4 = 3 (dư 1).', '3 bags of 4 candies and 1 candy left over. 13 ÷ 4 = 3 remainder 1.') },
          { type: 'figure', id: 'm3-md-fig-groups-rem', svg: picOranges,
            alt: q('Ba giỏ mỗi giỏ 4 quả cam và 2 quả cam lẻ trong khung nét đứt, kèm 14 : 4 = 3 dư 2 và 4 × 3 + 2 = 14.', 'Three baskets of 4 oranges and 2 leftover oranges in a dashed box, with 14 ÷ 4 = 3 r 2 and 4 × 3 + 2 = 14.'),
            caption: q('14 quả cam xếp 3 giỏ 4 quả, còn dư 2 quả lẻ.', '14 oranges make 3 baskets of 4, with 2 oranges left over.') },
          { type: 'check', question: { id: 'c-rem', type: 'mcq',
            prompt: q('Bạn Nam viết: “17 : 5 = 2 (dư 7)”. Đúng không?', 'Nam writes: “17 ÷ 5 = 2 remainder 7”. Is that right?'),
            options: [
              { text: q('Sai. Còn 7 thì chia tiếp được', 'Wrong. With 7 left we can keep going'), correct: true, feedback: q('Đúng! Còn 7 thì đủ thêm một nhóm 5 nữa, nên số dư phải bé hơn 5.', 'Yes! 7 is enough for one more group of 5, so the remainder must be less than 5.') },
              { text: q('Đúng. 5 × 2 + 7 = 17 mà', 'Right. 5 × 2 + 7 = 17'), feedback: q('Phép cộng đúng. Nhưng còn 7 thì đủ thêm một nhóm 5. Số dư phải bé hơn 5.', 'The adding is right. But 7 is enough for another group of 5. The remainder must be less than 5.') },
              { text: q('Sai. Số dư phải luôn bằng 0', 'Wrong. The remainder must always be 0'), feedback: q('Số dư không phải lúc nào cũng là 0. Nó chỉ cần bé hơn số chia.', 'A remainder is not always 0. It only needs to be less than the divisor.') }
            ],
            explain: q('Số dư luôn bé hơn số chia.', 'The remainder is always less than the divisor.') } },
          { type: 'check', question: { id: 'm3-md-check-whatif-plus1', type: 'mcq', kind: 'what-if',
            prompt: q('14 viên kẹo xếp túi 5 viên được 2 túi, dư 4. Thêm 1 viên nữa thì số dư bằng mấy?', '14 candies in bags of 5 make 2 bags, remainder 4. If we add 1 more candy, what is the new remainder?'),
            figure: { svg: picPlusOne, alt: q('Hai túi mỗi túi 5 viên kẹo, khung nét đứt có 4 viên dư và 1 viên mới bên ngoài có mũi tên cộng 1, hỏi số dư mới.', 'Two bags of 5 candies, a dashed box with 4 leftovers, and 1 new candy outside with a plus 1 arrow asking for the new remainder.') },
            options: [
              { text: q('Bằng 0, đủ thêm một túi 5', '0, enough for one more bag'), correct: true, feedback: q('Đúng rồi. 4 viên dư thêm 1 viên thành 5 viên, đóng vừa đủ thêm 1 túi mới nên không còn dư.', 'Right. 4 leftovers plus 1 make 5 candies, filling one more full bag with nothing left.') },
              { text: q('Bằng 5, vì 4 thêm 1 là 5', '5, because 4 plus 1 makes 5'), feedback: q('Chưa đúng. Số dư luôn bé hơn số chia 5. Đủ 5 viên thì đóng thêm 1 túi mới, không còn dư.', 'Not yet. The remainder is always less than 5. Five candies fill a new bag, leaving no remainder.') },
              { text: q('Vẫn dư 4, không đổi túi', 'Still 4, no change in bags'), feedback: q('Chưa đúng. Thêm 1 viên kẹo gộp với 4 viên dư thành 5 viên, đủ đóng thêm một túi mới.', 'Not yet. The extra candy joins the 4 leftovers to make 5 candies for one more bag.') }
            ],
            explain: q('Khi thêm 1 viên khiến phần dư vừa bằng số chia 5, ta đóng thêm 1 túi đầy và số dư về 0.', 'When adding 1 makes the leftovers reach the divisor 5, they fill one more bag and the remainder returns to 0.') } },
          { type: 'callout', kind: 'real', text: q('Bài toán thật, hãy hỏi: **số dư có cần không?** 13 bạn, xe 4 chỗ: bạn dư cần thêm 1 xe.', 'In real problems ask: **is the remainder needed?** 13 children, 4-seat cars: the extra child needs one more car.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ 4 hình quanh dấu nhân chia. Nhân: 3 đĩa, mỗi đĩa 3 chấm. Đổi chỗ: mảng 2 hàng 3 cột bằng mảng 3 hàng 2 cột. Chia: 6 kẹo chia đều 3 đĩa, mỗi đĩa 2. Số dư: 9 kẹo vào túi 4, được 2 túi, dư 1.', 'A map of 4 pictures around the multiply and divide signs. Multiply: 3 plates of 3 dots. Swap: a 2 by 3 array equals a 3 by 2 array. Divide: 6 candies shared on 3 plates, 2 each. Remainder: 9 candies in bags of 4 makes 2 bags with 1 left.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        links: [
          { lesson: 'm3-perimeter-area', note: q('Bài diện tích: ô vuông cũng xếp thành hàng và cột.', 'Area lesson: squares also line up in rows and columns.') }
        ],
        keyPoints: [
          { svg: picGroups, alt: q('4 đĩa, mỗi đĩa 3 chấm.', '4 plates with 3 dots each.'), text: q('Nhân: gộp nhóm bằng nhau.', 'Multiply: join equal groups.') },
          { svg: picTurn, alt: q('Xoay mảng chấm, số chấm không đổi.', 'Turning the dot array keeps the same number of dots.'), text: q('Đổi chỗ: kết quả không đổi.', 'Swap: same answer.') },
          { svg: picShare, alt: q('12 kẹo chia đều 3 đĩa.', '12 candies shared on 3 plates.'), text: q('Chia: ngược của nhân.', 'Divide: the opposite of multiply.') },
          { svg: picRemain, alt: q('13 kẹo vào túi 4, dư 1.', '13 candies in bags of 4, 1 left.'), text: q('Số dư bé hơn số chia.', 'Remainder is less than the divisor.') },
          { svg: picCar, alt: q('Một xe đủ 4 bạn, 1 bạn dư cần thêm 1 xe.', 'One full car of 4, and the extra child needs one more car.'), text: q('Số dư có cần thêm xe không?', 'Does the remainder need one more car?') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-array', type: 'mcq', kind: 'explain',
            prompt: q('Một mảng có 4 hàng, mỗi hàng 6 chấm. Phép nhân nào đúng?', 'An array has 4 rows with 6 dots in each. Which multiplication is right?'),
            options: [
              { text: q('6 × 4 = 24', '6 × 4 = 24'), correct: true, feedback: q('Đúng! 6 chấm được lấy 4 lần, vì có 4 hàng.', 'Right: 6 dots taken 4 times (4 rows).') },
              { text: q('4 + 6 = 10', '4 + 6 = 10'), feedback: q('Phép cộng chỉ gộp hai số. Ở đây có 4 nhóm, mỗi nhóm 6, nên là nhân.', 'Adding joins only two numbers. Here there are 4 groups of 6, so we multiply.') },
              { text: q('6 × 6 = 36', '6 × 6 = 36'), feedback: q('Chỉ có 4 hàng, không phải 6 hàng.', 'There are only 4 rows, not 6.') }
            ],
            explain: q('Lấy số chấm mỗi hàng nhân với số hàng, nên là 6 × 4.', 'Dots in each row, taken once for every row: 6 × 4.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Mai nói: “12 : 3 bằng 3 : 12, vì đổi chỗ không sao.” Mai sai ở đâu?', 'Mai says: “12 ÷ 3 equals 3 ÷ 12, because swapping is fine.” What is wrong?'),
            options: [
              { text: q('Nhân đổi chỗ được, còn chia thì không', 'Swapping works for multiplying, but not for dividing'), correct: true, feedback: q('Đúng! 12 kẹo cho 3 bạn được 4 cái. 3 kẹo cho 12 bạn thì chưa được cái nào.', 'Yes! 12 candies for 3 friends gives 4 each. 3 candies for 12 friends gives none each.') },
              { text: q('Không sai, hai phép chia này bằng nhau', 'Nothing is wrong, they are equal'), feedback: q('Thử với kẹo: 12 kẹo chia 3 bạn và 3 kẹo chia 12 bạn có giống nhau không?', 'Try with candies: is 12 candies for 3 friends like 3 candies for 12 friends?') },
              { text: q('Mai tính sai: 12 : 3 bằng 9, vì 12 − 3 = 9', 'Mai miscalculated: 12 ÷ 3 equals 9, because 12 − 3 = 9'), feedback: q('9 là 12 trừ 3. Chia không phải là trừ. Con nghĩ xem: 3 nhân mấy thì được 12?', '9 is 12 minus 3. Dividing is not subtracting. Think: 3 times what makes 12?') }
            ],
            explain: q('Nhân đổi chỗ được. Chia thì không.', 'You can swap in multiplying. You cannot swap in dividing.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('13 kẹo chia cho 4 bạn, mỗi bạn 3 cái, dư 1. Nếu có thêm 3 cái kẹo (tất cả 16) thì sao?', '13 candies shared among 4 friends: 3 each, 1 left. What if there are 3 more candies (16 in all)?'),
            options: [
              { text: q('Mỗi bạn 4 cái, không còn dư', 'Each friend gets 4, nothing left'), correct: true, feedback: q('Đúng! 1 cái dư góp với 3 cái mới vừa đủ chia thêm một vòng đều cho 4 bạn, không còn dư.', 'Yes! The 1 leftover plus 3 new candies make one more full round for all 4 friends, with nothing left.') },
              { text: q('Vẫn dư 1, vì kẹo mới không đủ chia', 'Still 1 left, because the new candies are not enough'), feedback: q('Có thêm kẹo thì số dư có thể đổi. Con cộng 1 cái dư với 3 cái mới xem có đủ một vòng không nhé.', 'More candies can change the remainder. Add the 1 leftover to the 3 new ones: is that enough for a round?') },
              { text: q('Mỗi bạn được 3 cái, còn dư 4 cái', 'Each gets 3, 4 candies left'), feedback: q('Dư 4 thì còn chia thêm được một vòng. Số dư phải bé hơn 4.', 'With 4 left we can share one more round. The remainder must be less than 4.') }
            ],
            explain: q('Khi số dư cộng với kẹo mới đủ bằng số chia, ta chia thêm được một vòng.', 'When the leftovers plus new ones reach the divisor, we get another round.') },

          { id: 'p-remsize', type: 'classify', kind: 'explain',
            prompt: q('Khi chia cho 4, số nào có thể là số dư?', 'When dividing by 4, which numbers can be the remainder?'),
            buckets: [ { id: 'yes', label: q('Có thể', 'Possible') }, { id: 'no', label: q('Không thể', 'Impossible') } ],
            items: [
              { text: q('1', '1'), bucket: 'yes', feedback: q('1 bé hơn 4 nên có thể.', '1 is less than 4. Possible.') },
              { text: q('2', '2'), bucket: 'yes', feedback: q('2 bé hơn 4 nên có thể.', '2 is less than 4. Possible.') },
              { text: q('3', '3'), bucket: 'yes', feedback: q('3 bé hơn 4, là số dư lớn nhất khi chia cho 4.', '3 is less than 4, the biggest remainder when dividing by 4.') },
              { text: q('4', '4'), bucket: 'no', feedback: q('Còn 4 thì chia thêm một vòng được, nên 4 không phải số dư.', 'With 4 left we can share one more round, so 4 is not a remainder.') },
              { text: q('5', '5'), bucket: 'no', feedback: q('5 lớn hơn 4. Còn chia thêm được.', '5 is bigger than 4. We can still share.') },
              { text: q('6', '6'), bucket: 'no', feedback: q('6 lớn hơn 4. Còn chia thêm được.', '6 is bigger than 4. We can still share.') }
            ],
            explain: q('Số dư khi chia cho 4 chỉ là 1, 2 hoặc 3 (hoặc 0 nếu chia hết).', 'The remainder when dividing by 4 is only 1, 2 or 3 (or 0 if it divides exactly).') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Con hãy xếp các phép chia theo số dư, từ bé đến lớn.', 'Put these divisions in order of the remainder, SMALLEST first:'),
            items: [
              { text: q('12 : 4', '12 ÷ 4') },
              { text: q('13 : 4', '13 ÷ 4') },
              { text: q('14 : 4', '14 ÷ 4') },
              { text: q('15 : 4', '15 ÷ 4') }
            ],
            wrongFeedback: q('Con tìm số dư của từng phép rồi xếp từ bé đến lớn. Phép chia hết có số dư 0.', 'Find the remainder of each one, then order them smallest first. An exact division has remainder 0.'),
            explain: q('Số dư là 0, 1, 2, 3. Thêm 1 kẹo thì số dư tăng thêm 1, cho tới khi đủ 4 thì dư về 0.', 'The remainders are 0, 1, 2, 3. Each extra candy adds 1 to the remainder, until it reaches 4 and goes back to 0.') },

          { id: 'p-twodiv', type: 'classify', kind: 'explain',
            prompt: q('Mỗi bài là kiểu chia nào? Xếp vào đúng ô.', 'Which kind of division is each problem? Put it in the right box.'),
            buckets: [ { id: 'share', label: q('Chia đều (mỗi bạn được mấy)', 'Sharing (how many each)') }, { id: 'group', label: q('Chia theo nhóm (được mấy túi)', 'Making groups (how many bags)') } ],
            items: [
              { text: q('24 cái kẹo chia đều cho 6 bạn. Mỗi bạn được mấy cái?', '24 candies shared equally among 6 friends. How many each?'), bucket: 'share', feedback: q('Biết số bạn và hỏi mỗi bạn được mấy, đó là chia đều. 24 : 6 = 4.', 'We know the number of friends and ask how many each: sharing. 24 ÷ 6 = 4.') },
              { text: q('24 cái kẹo, mỗi túi 6 cái. Được mấy túi?', '24 candies, 6 in each bag. How many bags?'), bucket: 'group', feedback: q('Biết mỗi túi mấy cái và hỏi được mấy túi, đó là chia theo nhóm. Vẫn là 24 : 6 = 4.', 'We know how many per bag and ask how many bags: making groups. Still 24 ÷ 6 = 4.') },
              { text: q('15 quả cam xếp vào các giỏ, mỗi giỏ 5 quả. Cần mấy giỏ?', '15 oranges go into baskets, 5 in each. How many baskets?'), bucket: 'group', feedback: q('Biết mỗi giỏ 5 quả và hỏi mấy giỏ, đó là chia theo nhóm. 15 : 5 = 3.', '5 in each basket, how many baskets: making groups. 15 ÷ 5 = 3.') },
              { text: q('15 quả cam chia đều cho 5 bạn. Mỗi bạn mấy quả?', '15 oranges shared equally among 5 friends. How many each?'), bucket: 'share', feedback: q('Chia cho 5 bạn và hỏi mỗi bạn mấy quả, đó là chia đều. 15 : 5 = 3.', 'Shared among 5 friends, asking how many each: sharing. 15 ÷ 5 = 3.') }
            ],
            explain: q('Hai kiểu đều ra cùng một phép chia. Chỉ khác ở chỗ ta biết gì và hỏi gì.', 'Both kinds give the same division. They differ only in what we know and what we ask.') },

          { id: 'p-quotient', type: 'numeric', kind: 'compute',
            prompt: q('17 : 5 bằng mấy (không tính số dư)?', 'What is 17 ÷ 5 (not counting the remainder)?'),
            answer: 3, tolerance: 0,
            commonErrors: [
              { value: 2, feedback: q('2 là số dư (17 − 15). Câu hỏi này hỏi số nhóm đầy được.', '2 is the remainder (17 − 15). The question asks how many full groups.') },
              { value: 4, feedback: q('4 nhóm cần 20. Chỉ có 17 nên chưa đủ 4 nhóm đầy.', '4 groups need 20. We only have 17, so 4 full groups is too many.') }
            ],
            wrongFeedback: q('Con hãy tự hỏi xem 5 nhân với mấy thì gần 17 nhất mà không vượt quá 17.', 'Ask yourself: 5 times what is closest to 17 without going over?'),
            explain: q('5 × 3 = 15, còn 2 cái. Vậy 17 : 5 = 3 (dư 2).', '5 × 3 = 15, with 2 left. So 17 ÷ 5 = 3 remainder 2.') },

          { id: 'p-inverse', type: 'mcq', kind: 'explain',
            prompt: q('Biết 4 × 5 = 20. Phép chia nào đúng?', 'We know 4 × 5 = 20. Which division is right?'),
            options: [
              { text: q('20 : 5 = 4', '20 ÷ 5 = 4'), correct: true, feedback: q('Đúng! Chia là ngược của nhân: 20 chia thành 5 nhóm thì mỗi nhóm 4.', 'Yes! Dividing is the opposite of multiplying: 20 in 5 groups gives 4 in each.') },
              { text: q('20 : 4 = 16', '20 ÷ 4 = 16'), feedback: q('16 là 20 trừ 4. Chia không phải là trừ. Con dùng phép nhân đã cho để kiểm tra lại nhé.', '16 is 20 minus 4. Dividing is not subtracting. Use the multiplication you were given to check.') },
              { text: q('5 : 20 = 4', '5 ÷ 20 = 4'), feedback: q('Không đổi chỗ như vậy được: 5 kẹo chia cho 20 bạn thì không đủ cái nào.', 'We cannot swap like that: 5 candies for 20 friends is not even one each.') }
            ],
            explain: q('Từ một phép nhân, ta viết được hai phép chia.', 'From one multiplication we can write two divisions.') }
        ]
      },

      apply: {
        intro: q('Phép chia có dư rất hay gặp. Mỗi lần, con hãy tự hỏi **số dư có cần không?**', 'Remainders are everywhere. Each time ask: **do we need the remainder?**'),
        figure: { svg: figCars,
          alt: q('Bốn chiếc xe, mỗi xe 4 chỗ. Ba xe đầy, xe thứ tư chỉ có 1 bạn.', 'Four cars with 4 seats each. Three are full and the fourth has only 1 child.'),
          caption: q('13 bạn đi xe 4 chỗ: bạn lẻ vẫn cần thêm một xe.', '13 children in 4-seat cars: the extra child still needs a car.') },
        questions: [
          { id: 'a-bus', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 421\" role=\"img\" aria-label=\"Sơ đồ nối phép chia có dư với số xe cần dùng\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Phép chia có dư</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Division with remainder</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">18 : 5 = 3 (dư 3)</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">18 : 5 = 3 (remainder 3)</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">3 xe đầy, còn 3 bạn lẻ</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"185\" font-size=\"18\">3 full cars, 3 kids left</text></g><path d=\"M200,209 L200,237 M193,228 L200,237 L207,228\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"243\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"22\">Bài toán thực tế</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"300\" font-size=\"18\">Real-world answer</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"24\">3 + 1 = ? xe</text><text class=\"en en-swap\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"24\">3 + 1 = ? cars</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"366\" font-size=\"22\">Thêm 1 xe cho 3 bạn lẻ</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"389\" font-size=\"18\">Add 1 car for the extra 3</text></g></svg>", alt: {"vi":"18 chia 5 được 3 dư 3 nên cần thêm 1 xe nữa để chở nốt 3 bạn còn lại.","en":"18 divided by 5 is 3 remainder 3, so one extra car is needed for the remaining 3 children."} },
            prompt: q('Có 18 bạn đi xe 5 chỗ. Cần ít nhất mấy xe?', '18 children ride in 5-seat cars. How many cars at least?'),
            options: [
              { text: q('4 xe', '4 cars'), correct: true, feedback: q('18 : 5 = 3 dư 3. 3 xe chở 15 bạn. 3 bạn còn lại cần thêm một xe. Vậy cần 4 xe.', '18 ÷ 5 = 3 remainder 3. 3 cars carry 15. The other 3 children need one more car: 4 cars.') },
              { text: q('3 xe', '3 cars'), feedback: q('3 xe chỉ có 15 chỗ. Còn 3 bạn đứng ngoài.', '3 cars have only 15 seats. 3 children would be left standing.') },
              { text: q('13 xe', '13 cars'), feedback: q('13 là 18 trừ 5. Ta không trừ, mà chia thành các nhóm 5.', '13 is 18 minus 5. We do not subtract. We make groups of 5.') }
            ],
            explain: q('Khi hỏi cần mấy xe để chở hết mà còn số dư, ta cần thêm một xe.', 'If we ask how many cars carry everyone and there is a remainder, we need one more car.') },

          { id: 'a-sort', type: 'classify', kind: 'real-world',
            prompt: q('Với số dư, ta phải làm gì? Xếp mỗi bài vào đúng ô.', 'What do we do with the remainder? Put each problem in the right box.'),
            buckets: [ { id: 'more', label: q('Thêm 1 (cần thêm một xe, hộp)', 'Add 1 (one more car or box)') }, { id: 'drop', label: q('Bỏ số dư', 'Leave the remainder out') } ],
            items: [
              { text: q('20 cái bánh, mỗi hộp 6 cái. Cần mấy hộp để đựng hết?', '20 cakes, 6 per box. How many boxes to hold them all?'), bucket: 'more', feedback: q('20 : 6 = 3 dư 2. 2 cái bánh cuối vẫn cần một hộp, nên cần 4 hộp.', '20 ÷ 6 = 3 remainder 2. The last 2 cakes still need a box: 4 boxes.') },
              { text: q('14 viên kẹo, mỗi túi 5 viên. Được mấy túi đầy?', '14 candies, 5 per bag. How many full bags?'), bucket: 'drop', feedback: q('Chỉ đếm túi đầy: 2 túi. 4 viên còn lại chưa đủ một túi.', 'We count only full bags: 2. The other 4 do not fill a bag.') },
              { text: q('17 bi chia đều cho 5 bạn. Mỗi bạn được mấy viên?', '17 marbles shared equally among 5 friends. How many each?'), bucket: 'drop', feedback: q('Mỗi bạn được 3 viên. 2 viên dư không chia đều được.', 'Each friend gets 3. The 2 left over cannot be shared equally.') },
              { text: q('25 bạn xếp bàn, mỗi bàn 4 bạn. Cần mấy bàn?', '25 children sit at tables of 4. How many tables?'), bucket: 'more', feedback: q('25 : 4 = 6 dư 1. Bạn dư vẫn cần một bàn, nên cần 7 bàn.', '25 ÷ 4 = 6 remainder 1. The extra child still needs a table: 7 tables.') }
            ],
            explain: q('Nếu bài hỏi cần mấy xe, mấy hộp để chở hết, và người hoặc đồ còn lại vẫn cần chỗ, thì thêm 1. Nếu bài hỏi “được mấy túi đầy” hoặc “mỗi người được mấy”, thì bỏ số dư.', 'Ask “is everyone covered?”: if the leftovers still need a place, add 1. If it asks “how many full” or “how many each”, leave the remainder out.') },

          { id: 'a-share', type: 'mcq', kind: 'real-world',
            prompt: q('20 viên bi chia đều cho 6 bạn. Mỗi bạn được mấy viên và còn dư mấy?', '20 marbles shared equally among 6 friends. How many each, and how many left?'),
            options: [
              { text: q('Mỗi bạn 3 viên, dư 2', '3 each, 2 left'), correct: true, feedback: q('Đúng! 3 × 6 = 18. 20 − 18 = 2. Số dư 2 bé hơn 6.', 'Yes! 3 × 6 = 18. 20 − 18 = 2. The remainder 2 is less than 6.') },
              { text: q('Mỗi bạn 4 viên, dư 2', '4 each, 2 left'), feedback: q('4 × 6 = 24, hơn 20. Không đủ bi để mỗi bạn được 4.', '4 × 6 = 24 is more than 20. There are not enough marbles for 4 each.') },
              { text: q('Mỗi bạn 3 viên, dư 8', '3 each, 8 left'), feedback: q('Dư 8 thì còn chia thêm một vòng nữa được, vì 8 lớn hơn 6.', 'With 8 left we could share another round, because 8 is bigger than 6.') }
            ],
            explain: q('Số dư luôn bé hơn số chia.', 'The remainder is always less than the divisor.') },

          { id: 'm3-md-apply-pencils-boxes', type: 'mcq', kind: 'real-world',
            prompt: q('24 cây bút chì xếp vào hộp, mỗi hộp 5 cây. Được mấy hộp đầy và dư mấy cây?', '24 pencils go into boxes of 5. How many full boxes and how many pencils are left?'),
            figure: { svg: picPencils, alt: q('24 cây bút chì để rời đặt cạnh một hộp mẫu rỗng chứa 5 cây, kèm phép tính 24 : 5 = ?.', '24 loose pencils beside one empty sample box holding 5 pencils, with 24 ÷ 5 = ?.') },
            options: [
              { text: q('4 hộp đầy, dư 4 cây', '4 full boxes, 4 left'), correct: true, feedback: q('Đúng rồi. 5 × 4 = 20 cây vào 4 hộp đầy, còn dư 24 − 20 = 4 cây.', 'Right. 5 × 4 = 20 pencils fill 4 boxes, leaving 24 − 20 = 4 pencils.') },
              { text: q('3 hộp đầy, dư 9 cây', '3 full boxes, 9 left'), feedback: q('Chưa đúng. Còn 9 cây thì xếp thêm được 1 hộp 5 cây nữa. Số dư phải bé hơn 5.', 'Not yet. 9 pencils can fill one more box of 5. The remainder must be less than 5.') },
              { text: q('5 hộp đầy, dư 0 cây', '5 full boxes, 0 left'), feedback: q('Chưa đúng. 5 hộp đầy cần 5 × 5 = 25 cây, mà ta chỉ có 24 cây bút chì.', 'Not yet. 5 full boxes need 5 × 5 = 25 pencils, but we only have 24 pencils.') }
            ],
            explain: q('Nhẩm bảng nhân 5: 5 × 4 = 20 gần 24 nhất. Vậy 24 : 5 = 4 hộp đầy, dư 4 cây.', 'Use the 5 times table: 5 × 4 = 20 is closest to 24. So 24 ÷ 5 = 4 full boxes, 4 left.') },
          {
            id: "a-own",
            type: "open",
            kind: "explain",
            prompt: {
              vi: "22 cái bánh xếp vào hộp, mỗi hộp 4 cái. Được mấy hộp đầy? Vì sao lần này không thêm 1 hộp như bài đi xe?",
              en: "22 cakes go into boxes of 4. How many full boxes? Why do we not add one more box, like in the car question?"
            },
            points: [
              {
                vi: "22 : 4 = 5 dư 2",
                en: "22 ÷ 4 = 5 remainder 2"
              },
              {
                vi: "Được 5 hộp đầy",
                en: "We get 5 full boxes"
              },
              {
                vi: "2 cái bánh còn lại không đủ một hộp đầy",
                en: "The 2 cakes left are not enough for a full box"
              }
            ],
            model: {
              vi: "22 : 4 = 5 dư 2. Được 5 hộp đầy. 2 cái bánh còn lại không đủ một hộp đầy, nên không tính thêm hộp. Đi xe thì khác: bạn nào cũng cần chỗ ngồi, nên phải thêm xe.",
              en: "22 ÷ 4 = 5 remainder 2. We get 5 full boxes. The 2 cakes left do not fill a box, so we do not count another one. Cars are different: every child needs a seat, so we add a car."
            },
            explain: {
              vi: "Đọc kĩ câu hỏi: cần đủ chỗ cho tất cả thì thêm 1; hỏi được mấy phần đầy thì bỏ số dư.",
              en: "Read the question: if everyone needs a place, add 1; if it asks for full groups, drop the remainder."
            }
          }
        ],
        mission: q('Con lấy 13 hạt đậu (hoặc cúc áo) rồi chia vào 4 cái chén. Mỗi chén có mấy hạt? Còn dư mấy hạt? Rồi thử lại với 17 hạt và 5 chén.', 'Take 13 beans (or buttons). Share them into 4 cups. How many in each cup? How many are left? Try again with 17 beans and 5 cups.')
      },

      review: {
        cards: [
          { id: 'mul', front: q('3 × 4 nghĩa là gì?', 'What does 3 × 4 mean?'),
            back: q('3 được lấy 4 lần: 3 + 3 + 3 + 3 = 12. Tức là 4 nhóm, mỗi nhóm 3.', '3 taken 4 times: 3 + 3 + 3 + 3 = 12. That is 4 groups of 3.'),
            figure: { svg: figArray, alt: q('Mảng 3 hàng 4 cột và mảng xoay lại.', 'A 3 by 4 array and the turned array.') } },
          { id: 'swap', front: q('Vì sao 3 × 4 = 4 × 3?', 'Why is 3 × 4 = 4 × 3?'),
            back: q('Xoay mảng thì hàng thành cột. Số chấm vẫn như cũ.', 'Turn the array and rows become columns. The number of dots stays the same.') },
          { id: 'two-div', front: q('Chia có hai nghĩa nào?', 'What are the two meanings of division?'),
            back: q('Chia đều (mỗi bạn được mấy) và chia theo nhóm (được mấy túi).', 'Sharing equally (how many each) and making groups (how many bags).') },
          { id: 'inverse', front: q('Biết 3 × 4 = 12, con hãy viết hai phép chia.', 'Knowing 3 × 4 = 12, write two divisions.'),
            back: q('12 : 3 = 4 và 12 : 4 = 3. Chia là ngược của nhân.', '12 ÷ 3 = 4 and 12 ÷ 4 = 3. Division is the opposite of multiplication.') },
          { id: 'rem-small', front: q('Vì sao số dư luôn bé hơn số chia?', 'Why is the remainder always less than the divisor?'),
            back: q('Nếu còn bằng hoặc hơn số chia thì chia thêm được một vòng nữa.', 'If it were equal or more, we could share one more round.') },
          { id: 'div-order', front: q('Có phải 12 : 3 = 3 : 12 không?', 'True or false: 12 ÷ 3 = 3 ÷ 12?'),
            back: q('Không. Phép nhân đổi chỗ được, phép chia thì không.', 'False. You can swap in multiplying, not in dividing.') },
          { id: 'real-rem', front: q('13 bạn, xe 4 chỗ: cần mấy xe? Vì sao?', '13 children, 4-seat cars: how many cars? Why?'),
            back: q('4 xe. 13 : 4 = 3 dư 1, bạn dư vẫn cần một xe.', '4 cars. 13 ÷ 4 = 3 remainder 1, and the extra child still needs a car.'),
            figure: { svg: figRemain, alt: q('13 viên kẹo vào 3 túi và dư 1.', '13 candies in 3 bags with 1 left.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m3-mul-div", {
 "hook": {
  "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"20\" y=\"46\" width=\"92\" height=\"68\" rx=\"12\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><g fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"><circle cx=\"37\" cy=\"80\" r=\"8\"/><circle cx=\"56\" cy=\"80\" r=\"8\"/><circle cx=\"76\" cy=\"80\" r=\"8\"/><circle cx=\"95\" cy=\"80\" r=\"8\"/></g><g class=\"bi-svg\"><text class=\"vi\" x=\"66\" y=\"138\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">Xe 1</text><text class=\"en\" x=\"66\" y=\"161\" text-anchor=\"middle\" font-size=\"18\" fill=\"#2563eb\">Car 1</text></g><rect x=\"122\" y=\"46\" width=\"92\" height=\"68\" rx=\"12\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><g fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"><circle cx=\"139\" cy=\"80\" r=\"8\"/><circle cx=\"158\" cy=\"80\" r=\"8\"/><circle cx=\"178\" cy=\"80\" r=\"8\"/><circle cx=\"197\" cy=\"80\" r=\"8\"/></g><g class=\"bi-svg\"><text class=\"vi\" x=\"168\" y=\"138\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">Xe 2</text><text class=\"en\" x=\"168\" y=\"161\" text-anchor=\"middle\" font-size=\"18\" fill=\"#2563eb\">Car 2</text></g><rect x=\"224\" y=\"46\" width=\"92\" height=\"68\" rx=\"12\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><g fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"><circle cx=\"241\" cy=\"80\" r=\"8\"/><circle cx=\"260\" cy=\"80\" r=\"8\"/><circle cx=\"280\" cy=\"80\" r=\"8\"/><circle cx=\"299\" cy=\"80\" r=\"8\"/></g><g class=\"bi-svg\"><text class=\"vi\" x=\"270\" y=\"138\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">Xe 3</text><text class=\"en\" x=\"270\" y=\"161\" text-anchor=\"middle\" font-size=\"18\" fill=\"#2563eb\">Car 3</text></g><circle cx=\"352\" cy=\"74\" r=\"14\" fill=\"#fde68a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"347.52\" cy=\"72\" r=\"2.2\" fill=\"#1e293b\"/><circle cx=\"356.48\" cy=\"72\" r=\"2.2\" fill=\"#1e293b\"/><path d=\"M347,79 Q352,84 357,79\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M339.4,102 Q352,86 364.6,102 Z\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"352\" cy=\"152\" r=\"22\" fill=\"#ea580c\"/><text x=\"352\" y=\"160\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#fff\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"190\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">13 bạn · 4 bạn/xe</text><text class=\"en\" x=\"200\" y=\"213\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">13 kids · 4 per car</text></g></svg>",
  "alt": {
   "vi": "13 bạn nhỏ và 3 xe 4 chỗ, còn 1 bạn đứng lẻ",
   "en": "13 kids and 3 cars of 4 seats, 1 kid left over"
  }
 },
 "figures": {
  "p-array": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><g fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"><circle cx=\"106\" cy=\"40\" r=\"10\"/><circle cx=\"130\" cy=\"40\" r=\"10\"/><circle cx=\"154\" cy=\"40\" r=\"10\"/><circle cx=\"178\" cy=\"40\" r=\"10\"/><circle cx=\"202\" cy=\"40\" r=\"10\"/><circle cx=\"226\" cy=\"40\" r=\"10\"/><circle cx=\"106\" cy=\"64\" r=\"10\"/><circle cx=\"130\" cy=\"64\" r=\"10\"/><circle cx=\"154\" cy=\"64\" r=\"10\"/><circle cx=\"178\" cy=\"64\" r=\"10\"/><circle cx=\"202\" cy=\"64\" r=\"10\"/><circle cx=\"226\" cy=\"64\" r=\"10\"/><circle cx=\"106\" cy=\"88\" r=\"10\"/><circle cx=\"130\" cy=\"88\" r=\"10\"/><circle cx=\"154\" cy=\"88\" r=\"10\"/><circle cx=\"178\" cy=\"88\" r=\"10\"/><circle cx=\"202\" cy=\"88\" r=\"10\"/><circle cx=\"226\" cy=\"88\" r=\"10\"/><circle cx=\"106\" cy=\"112\" r=\"10\"/><circle cx=\"130\" cy=\"112\" r=\"10\"/><circle cx=\"154\" cy=\"112\" r=\"10\"/><circle cx=\"178\" cy=\"112\" r=\"10\"/><circle cx=\"202\" cy=\"112\" r=\"10\"/><circle cx=\"226\" cy=\"112\" r=\"10\"/></g><rect x=\"290\" y=\"74\" width=\"86\" height=\"68\" rx=\"12\" fill=\"#fff\" stroke=\"#ea580c\" stroke-width=\"2.5\" stroke-dasharray=\"5,4\"/><text x=\"333\" y=\"118\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Mảng chấm 4 hàng, mỗi hàng 6 chấm xanh",
    "en": "Dot array with 4 rows of 6 blue dots"
   }
  },
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"26\" y=\"34\" width=\"290\" height=\"148\" rx=\"14\" fill=\"#ffffff\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"171\" y=\"90\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#dc2626\">12 : 3 = 3 : 12 ?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"171\" y=\"136\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Đổi chỗ được không?</text><text class=\"en\" x=\"171\" y=\"164\" text-anchor=\"middle\" font-size=\"17\" fill=\"#1e293b\">Swap ok?</text></g><circle cx=\"354\" cy=\"108\" r=\"24\" fill=\"#ea580c\"/><text x=\"354\" y=\"117\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#ffffff\">?</text></svg>",
   "alt": {
    "vi": "Lời Mai nói 12 : 3 = 3 : 12 kèm dấu hỏi",
    "en": "Mai claiming 12 ÷ 3 = 3 ÷ 12 with question mark"
   }
  },
  "p-whatif": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"150\" y=\"56\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#2563eb\">13 : 4 = 3 (dư 1)</text><text class=\"en en-swap\" x=\"150\" y=\"56\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">13 ÷ 4 = 3 remainder 1</text></g><line x1=\"150\" y1=\"72\" x2=\"150\" y2=\"110\" stroke=\"#ea580c\" stroke-width=\"3\"/><polygon points=\"150,118 146.4,110 153.6,110\" fill=\"#ea580c\"/><text x=\"214\" y=\"102\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">+ 3</text><rect x=\"46\" y=\"126\" width=\"212\" height=\"60\" rx=\"12\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><text x=\"152\" y=\"165\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#16a34a\">16 : 4 = ?</text><circle cx=\"334\" cy=\"112\" r=\"26\" fill=\"#ea580c\"/><text x=\"334\" y=\"122\" text-anchor=\"middle\" font-size=\"33\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "13 viên kẹo chia 4 bạn dư 1, thêm 3 kẹo hỏi kết quả",
    "en": "13 candies for 4 kids rem 1, adding 3 candies"
   }
  },
  "p-remsize": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ecfdf5\"/><rect x=\"28\" y=\"42\" width=\"344\" height=\"72\" rx=\"12\" fill=\"#fff\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"88\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">□ : 4 = □ (dư ?)</text><text class=\"en\" x=\"200\" y=\"115\" text-anchor=\"middle\" font-size=\"21\" fill=\"#1e293b\">□ ÷ 4 = □ remainder ?</text></g><g fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"><circle cx=\"77\" cy=\"166\" r=\"12\"/><circle cx=\"106\" cy=\"166\" r=\"12\"/><circle cx=\"134\" cy=\"166\" r=\"12\"/><circle cx=\"163\" cy=\"166\" r=\"12\"/></g><g class=\"bi-svg\"><text class=\"vi\" x=\"294\" y=\"158\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">Dư &lt; 4 ?</text><text class=\"en\" x=\"294\" y=\"179\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">Remainder &lt; 4 ?</text></g></svg>",
   "alt": {
    "vi": "Phép chia cho 4 hỏi số dư có thể là số nào",
    "en": "Division by 4 asking possible remainders"
   }
  },
  "p-quotient": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><rect x=\"22\" y=\"36\" width=\"84\" height=\"76\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"2\"/><g fill=\"#d97706\" stroke=\"#1e293b\" stroke-width=\"1.5\"><circle cx=\"47\" cy=\"62\" r=\"7\"/><circle cx=\"64\" cy=\"62\" r=\"7\"/><circle cx=\"81\" cy=\"62\" r=\"7\"/><circle cx=\"56\" cy=\"79\" r=\"7\"/><circle cx=\"72\" cy=\"79\" r=\"7\"/></g><rect x=\"118\" y=\"36\" width=\"84\" height=\"76\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"2\"/><g fill=\"#d97706\" stroke=\"#1e293b\" stroke-width=\"1.5\"><circle cx=\"143\" cy=\"62\" r=\"7\"/><circle cx=\"160\" cy=\"62\" r=\"7\"/><circle cx=\"177\" cy=\"62\" r=\"7\"/><circle cx=\"152\" cy=\"79\" r=\"7\"/><circle cx=\"168\" cy=\"79\" r=\"7\"/></g><rect x=\"214\" y=\"36\" width=\"84\" height=\"76\" rx=\"10\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"2\"/><g fill=\"#d97706\" stroke=\"#1e293b\" stroke-width=\"1.5\"><circle cx=\"239\" cy=\"62\" r=\"7\"/><circle cx=\"256\" cy=\"62\" r=\"7\"/><circle cx=\"273\" cy=\"62\" r=\"7\"/><circle cx=\"248\" cy=\"79\" r=\"7\"/><circle cx=\"264\" cy=\"79\" r=\"7\"/></g><g fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"1.5\"><circle cx=\"334\" cy=\"74\" r=\"8\"/><circle cx=\"354\" cy=\"74\" r=\"8\"/></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"170\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#2563eb\">17 : 5 = ? (dư 2)</text><text class=\"en\" x=\"200\" y=\"197\" text-anchor=\"middle\" font-size=\"21\" fill=\"#2563eb\">17 ÷ 5 = ? remainder 2</text></g></svg>",
   "alt": {
    "vi": "17 ngôi sao xếp 3 nhóm 5 và 2 lẻ hỏi 17 : 5",
    "en": "17 stars in 3 groups of 5 plus 2 extra asking 17 ÷ 5"
   }
  },
  "p-inverse": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><polygon points=\"200,26 106,154 294,154\" fill=\"#fff\" stroke=\"#d97706\" stroke-width=\"3\"/><text x=\"200\" y=\"68\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">20</text><text x=\"134\" y=\"144\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#2563eb\">4</text><text x=\"266\" y=\"144\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#16a34a\">5</text><text x=\"200\" y=\"198\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">4 × 5 = 20  →  ? : ? = ?</text></svg>",
   "alt": {
    "vi": "Tam giác gia đình phép tính 20, 4, 5",
    "en": "Fact family triangle 20, 4, 5"
   }
  },
  "a-share": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ecfdf5\"/><g fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"><circle cx=\"114\" cy=\"40\" r=\"8\"/><circle cx=\"133\" cy=\"40\" r=\"8\"/><circle cx=\"152\" cy=\"40\" r=\"8\"/><circle cx=\"171\" cy=\"40\" r=\"8\"/><circle cx=\"190\" cy=\"40\" r=\"8\"/><circle cx=\"210\" cy=\"40\" r=\"8\"/><circle cx=\"229\" cy=\"40\" r=\"8\"/><circle cx=\"248\" cy=\"40\" r=\"8\"/><circle cx=\"267\" cy=\"40\" r=\"8\"/><circle cx=\"286\" cy=\"40\" r=\"8\"/><circle cx=\"114\" cy=\"59\" r=\"8\"/><circle cx=\"133\" cy=\"59\" r=\"8\"/><circle cx=\"152\" cy=\"59\" r=\"8\"/><circle cx=\"171\" cy=\"59\" r=\"8\"/><circle cx=\"190\" cy=\"59\" r=\"8\"/><circle cx=\"210\" cy=\"59\" r=\"8\"/><circle cx=\"229\" cy=\"59\" r=\"8\"/><circle cx=\"248\" cy=\"59\" r=\"8\"/><circle cx=\"267\" cy=\"59\" r=\"8\"/><circle cx=\"286\" cy=\"59\" r=\"8\"/></g><rect x=\"20\" y=\"118\" width=\"52\" height=\"48\" rx=\"8\" fill=\"#fff\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"46\" y=\"150\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">?</text><rect x=\"80\" y=\"118\" width=\"52\" height=\"48\" rx=\"8\" fill=\"#fff\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"106\" y=\"150\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">?</text><rect x=\"140\" y=\"118\" width=\"52\" height=\"48\" rx=\"8\" fill=\"#fff\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"166\" y=\"150\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">?</text><rect x=\"200\" y=\"118\" width=\"52\" height=\"48\" rx=\"8\" fill=\"#fff\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"226\" y=\"150\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">?</text><rect x=\"260\" y=\"118\" width=\"52\" height=\"48\" rx=\"8\" fill=\"#fff\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"286\" y=\"150\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">?</text><rect x=\"320\" y=\"118\" width=\"52\" height=\"48\" rx=\"8\" fill=\"#fff\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"346\" y=\"150\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"190\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">20 : 6 = ? (dư ?)</text><text class=\"en\" x=\"200\" y=\"213\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">20 ÷ 6 = ? remainder ?</text></g></svg>",
   "alt": {
    "vi": "20 viên bi xanh chia đều 6 hộp kèm dấu hỏi",
    "en": "20 blue marbles shared into 6 empty boxes"
   }
  }
 },
 "prompts": {
  "p-error": "Mai nói 12 : 3 bằng 3 : 12 vì đổi chỗ không sao. Mai sai ở đâu?"
 },
 "optionPics": {
  "p-array": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"36\" width=\"168\" height=\"68\" rx=\"12\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">6 × 4 = 24</text></svg>",
    "alt": {
     "vi": "Thẻ phép nhân 6 × 4 = 24",
     "en": "Card 6 × 4 = 24"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"36\" width=\"168\" height=\"68\" rx=\"12\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">4 + 6 = 10</text></svg>",
    "alt": {
     "vi": "Thẻ phép cộng 4 + 6 = 10",
     "en": "Card 4 + 6 = 10"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"36\" width=\"168\" height=\"68\" rx=\"12\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">6 × 6 = 36</text></svg>",
    "alt": {
     "vi": "Thẻ phép nhân 6 × 6 = 36",
     "en": "Card 6 × 6 = 36"
    }
   }
  ]
 },
 "cards": {
  "swap": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><g fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"><circle cx=\"64\" cy=\"52\" r=\"9\"/><circle cx=\"85\" cy=\"52\" r=\"9\"/><circle cx=\"107\" cy=\"52\" r=\"9\"/><circle cx=\"128\" cy=\"52\" r=\"9\"/><circle cx=\"64\" cy=\"74\" r=\"9\"/><circle cx=\"85\" cy=\"74\" r=\"9\"/><circle cx=\"107\" cy=\"74\" r=\"9\"/><circle cx=\"128\" cy=\"74\" r=\"9\"/><circle cx=\"64\" cy=\"95\" r=\"9\"/><circle cx=\"85\" cy=\"95\" r=\"9\"/><circle cx=\"107\" cy=\"95\" r=\"9\"/><circle cx=\"128\" cy=\"95\" r=\"9\"/></g><text x=\"96\" y=\"176\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">3 × 4 = 12</text><line x1=\"168\" y1=\"92\" x2=\"222\" y2=\"92\" stroke=\"#64748b\" stroke-width=\"3\"/><polygon points=\"230,92 222,95.6 222,88.4\" fill=\"#ea580c\"/><g fill=\"#16a34a\" stroke=\"#1e293b\" stroke-width=\"1.5\"><circle cx=\"282\" cy=\"42\" r=\"9\"/><circle cx=\"304\" cy=\"42\" r=\"9\"/><circle cx=\"326\" cy=\"42\" r=\"9\"/><circle cx=\"282\" cy=\"64\" r=\"9\"/><circle cx=\"304\" cy=\"64\" r=\"9\"/><circle cx=\"326\" cy=\"64\" r=\"9\"/><circle cx=\"282\" cy=\"85\" r=\"9\"/><circle cx=\"304\" cy=\"85\" r=\"9\"/><circle cx=\"326\" cy=\"85\" r=\"9\"/><circle cx=\"282\" cy=\"107\" r=\"9\"/><circle cx=\"304\" cy=\"107\" r=\"9\"/><circle cx=\"326\" cy=\"107\" r=\"9\"/></g><text x=\"304\" y=\"176\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">4 × 3 = 12</text></svg>",
   "alt": {
    "vi": "Hai mảng chấm 3×4 và 4×3 đều bằng 12",
    "en": "Two dot arrays 3×4 and 4×3 both equal 12"
   }
  },
  "two-div": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><rect x=\"18\" y=\"28\" width=\"174\" height=\"164\" rx=\"12\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"105\" y=\"68\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Chia đều</text><text class=\"en\" x=\"105\" y=\"89\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Equal share</text></g><text x=\"105\" y=\"148\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">12 : 3 = 4</text><rect x=\"208\" y=\"28\" width=\"174\" height=\"164\" rx=\"12\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"295\" y=\"68\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Chia nhóm</text><text class=\"en\" x=\"295\" y=\"89\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">By groups</text></g><text x=\"295\" y=\"148\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">12 : 4 = 3</text></svg>",
   "alt": {
    "vi": "Hai nghĩa phép chia: chia đều và chia theo nhóm",
    "en": "Two meanings of division: equal share and grouping"
   }
  },
  "rem-small": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><rect x=\"26\" y=\"42\" width=\"224\" height=\"68\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"138\" y=\"86\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">Dư: 0, 1, 2, 3</text><text class=\"en\" x=\"138\" y=\"111\" text-anchor=\"middle\" font-size=\"19\" fill=\"#1e293b\">Remainder: 0, 1, 2, 3</text></g><rect x=\"274\" y=\"42\" width=\"100\" height=\"68\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"324\" y=\"86\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">4</text><circle cx=\"362\" cy=\"48\" r=\"14\" fill=\"#dc2626\"/><line x1=\"357\" y1=\"43\" x2=\"367\" y2=\"53\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"367\" y1=\"43\" x2=\"357\" y2=\"53\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"160\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Dư &lt; Số chia</text><text class=\"en\" x=\"200\" y=\"181\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Remainder &lt; Divisor</text></g></svg>",
   "alt": {
    "vi": "Số dư 0, 1, 2, 3 luôn bé hơn số chia 4",
    "en": "Remainders 0, 1, 2, 3 are always less than divisor 4"
   }
  }
 },
 "games": [
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-div-connect",
    "type": "classify",
    "kind": "connect",
    "prompt": {
     "vi": "Xếp mỗi bài toán chia có dư vào đúng cách xử lý phần dư.",
     "en": "Sort each division problem into the right way to handle the remainder."
    },
    "explain": {
     "vi": "Cần chở hết, đựng hết thì thêm 1 nhóm; chỉ tính hộp đầy hay áo hoàn chỉnh thì bỏ phần dư.",
     "en": "Add 1 group to fit everyone or everything; drop the remainder when counting only full boxes or items."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Thêm 1 nhóm",
       "en": "Add 1 more"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Bỏ phần dư",
       "en": "Drop remainder"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "13 bạn đi hết, xe 4",
       "en": "All 13 kids go, 4 per car"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M22,74 L34,44 L94,44 L108,74 Z\" fill=\"#dbeafe\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"14\" y=\"72\" width=\"104\" height=\"24\" rx=\"6\" fill=\"#93c5fd\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"38\" cy=\"96\" r=\"9\" fill=\"#334155\"/><circle cx=\"94\" cy=\"96\" r=\"9\" fill=\"#334155\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"64\" y=\"65\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">4 chỗ</text><text class=\"en en-swap\" x=\"64\" y=\"65\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">4 seats</text></g><circle cx=\"158\" cy=\"52\" r=\"11\" fill=\"#fde68a\" stroke=\"#475569\" stroke-width=\"1.8\"/><rect x=\"148\" y=\"64\" width=\"20\" height=\"24\" rx=\"6\" fill=\"#60a5fa\" stroke=\"#475569\" stroke-width=\"1.8\"/><line x1=\"153\" y1=\"88\" x2=\"153\" y2=\"100\" stroke=\"#475569\" stroke-width=\"2.5\"/><line x1=\"163\" y1=\"88\" x2=\"163\" y2=\"100\" stroke=\"#475569\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"128\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">13 bạn, xe 4 chỗ</text><text class=\"en en-swap\" x=\"100\" y=\"128\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">13 kids, 4 per car</text></g></svg>",
      "alt": {
       "vi": "Xe 4 chỗ và 1 bạn đứng lẻ",
       "en": "4-seat car and 1 extra kid"
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Không thể bỏ lại 1 bạn ở nhà nên phải gọi thêm 1 xe nữa.",
       "en": "You cannot leave 1 child behind, so you need 1 more car."
      }
     },
     {
      "text": {
       "vi": "22 bánh, đếm hộp đủ 4",
       "en": "22 cakes, full boxes of 4"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"28\" width=\"84\" height=\"68\" rx=\"8\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><circle cx=\"46\" cy=\"49\" r=\"10\" fill=\"#fb923c\" stroke=\"#9a3412\" stroke-width=\"1.5\"/><circle cx=\"78\" cy=\"49\" r=\"10\" fill=\"#fb923c\" stroke=\"#9a3412\" stroke-width=\"1.5\"/><circle cx=\"46\" cy=\"76\" r=\"10\" fill=\"#fb923c\" stroke=\"#9a3412\" stroke-width=\"1.5\"/><circle cx=\"78\" cy=\"76\" r=\"10\" fill=\"#fb923c\" stroke=\"#9a3412\" stroke-width=\"1.5\"/><circle cx=\"138\" cy=\"64\" r=\"10\" fill=\"#fb923c\" stroke=\"#9a3412\" stroke-width=\"1.5\"/><circle cx=\"166\" cy=\"64\" r=\"10\" fill=\"#fb923c\" stroke=\"#9a3412\" stroke-width=\"1.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"128\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">22 bánh, hộp 4</text><text class=\"en en-swap\" x=\"100\" y=\"128\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">22 cakes, 4 per box</text></g></svg>",
      "alt": {
       "vi": "Hộp 4 bánh và 2 bánh lẻ",
       "en": "Box of 4 cakes and 2 extra cakes"
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Hỏi số hộp đầy nên 2 cái bánh lẻ chưa đủ xếp thành 1 hộp đầy.",
       "en": "Asking for full boxes means 2 leftover cakes cannot make a full box."
      }
     },
     {
      "text": {
       "vi": "Rót hết 15 lít, can 4",
       "en": "Pour all 15 L, 4 L cans"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"44\" y=\"22\" width=\"20\" height=\"10\" rx=\"2\" fill=\"#475569\"/><rect x=\"30\" y=\"32\" width=\"56\" height=\"66\" rx=\"10\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2.2\"/><path d=\"M86,44 Q102,44 102,64 Q102,84 86,84\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"4\"/><text x=\"58\" y=\"72\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">4 l</text><rect x=\"120\" y=\"48\" width=\"56\" height=\"50\" rx=\"6\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"2\"/><rect x=\"122\" y=\"66\" width=\"52\" height=\"30\" rx=\"4\" fill=\"#bae6fd\"/><text x=\"148\" y=\"88\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">3 l</text><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"128\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">15 lít, can 4 lít</text><text class=\"en en-swap\" x=\"100\" y=\"128\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">15 L oil, 4 L cans</text></g></svg>",
      "alt": {
       "vi": "Can 4 lít và 3 lít dầu còn dư",
       "en": "4 L can and 3 L leftover oil"
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Muốn rót hết 3 lít dầu còn lại thì cần thêm 1 chiếc can nữa.",
       "en": "To pour all 3 leftover litres, you must use 1 more can."
      }
     },
     {
      "text": {
       "vi": "19m vải, áo 4m",
       "en": "19m cloth, 4m shirt"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"36,30 84,30 98,50 86,58 80,48 80,96 40,96 40,48 34,58 22,50\" fill=\"#dbeafe\" stroke=\"#475569\" stroke-width=\"2\"/><text x=\"60\" y=\"72\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">4 m</text><rect x=\"120\" y=\"48\" width=\"58\" height=\"44\" rx=\"5\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"149\" y=\"77\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">3 m</text><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"128\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">19 m vải, áo 4 m</text><text class=\"en en-swap\" x=\"100\" y=\"128\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">19 m cloth, 4 m shirt</text></g></svg>",
      "alt": {
       "vi": "Áo 4 m vải và mảnh thừa 3 m",
       "en": "4 m shirt and 3 m leftover cloth"
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Mảnh vải thừa 3 m không đủ 4 m nên không may thêm được áo nữa.",
       "en": "The 3 m leftover cloth is less than 4 m, so no extra shirt fits."
      }
     }
    ]
   }
  }
 ]
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
