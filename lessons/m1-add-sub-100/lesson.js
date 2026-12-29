/* [Gemini] m1-add-sub-100 · Cộng, trừ trong phạm vi 100 (grade 1, Toán).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT). Tên bài, số bài và cách diễn đạt
 * chi tiết chưa đối chiếu với sách giáo khoa Toán 1 (Kết nối tri thức với cuộc sống).
 * Viết cho học sinh 6–7 tuổi chưa đọc trôi: máy đọc to mọi màn hình, mỗi câu có đúng 2 thẻ đáp án có hình.
 * Phạm vi: cộng, trừ KHÔNG NHỚ trong phạm vi 100 (mọi số 0..99, tổng đơn vị <= 9, hiệu đơn vị >= 0).
 * Không dùng chữ "hàng chục", "có nhớ", "giá trị theo vị trí"; không đặt tính dọc phức tạp.
 * Quy ước đếm trong test: obj-bundle (mỗi bó 10 que obj-stick), obj-loose (que rời obj-stick),
 * obj-box (hộp 10 bút), obj-crayon (bút lẻ), obj-stack (chồng 10 sách), obj-book (sách lẻ).
 * Toàn bộ lời văn, câu hỏi, mô phỏng và hình vẽ SVG đều tự soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var A = KL.widgets['m1-add-sub-100/bundles'].art;
  var INK = '#1e293b', GREY = '#475569', BLUE = '#2563eb', RED = '#dc2626', ORANGE = '#ea580c', GREEN = '#15803d';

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
  function crayonBox(x, y) {
    return '<g class="obj-box"><rect x="' + x + '" y="' + y + '" width="44" height="34" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
      '<text x="' + (x + 22) + '" y="' + (y + 24) + '" text-anchor="middle" font-size="22" font-weight="800" fill="#92400e">10</text></g>';
  }
  function crayon(x, y, col) {
    return '<g class="obj-crayon"><rect x="' + x + '" y="' + y + '" width="10" height="36" rx="2" fill="' + (col || '#60a5fa') + '" stroke="#1e3a8a" stroke-width="1.8"/>' +
      '<polygon points="' + x + ',' + y + ' ' + (x + 5) + ',' + (y - 10) + ' ' + (x + 10) + ',' + y + '" fill="#fde68a" stroke="#92400e" stroke-width="1.4"/></g>';
  }
  function bookStack(x, y) {
    return '<g class="obj-stack"><rect x="' + x + '" y="' + y + '" width="42" height="34" rx="5" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/>' +
      '<line x1="' + (x + 5) + '" y1="' + (y + 11) + '" x2="' + (x + 37) + '" y2="' + (y + 11) + '" stroke="#93c5fd" stroke-width="2"/>' +
      '<text x="' + (x + 21) + '" y="' + (y + 28) + '" text-anchor="middle" font-size="22" font-weight="800" fill="#1e3a8a">10</text></g>';
  }
  function bookSingle(x, y) {
    return '<g class="obj-book"><rect x="' + x + '" y="' + y + '" width="12" height="34" rx="2" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.8"/>' +
      '<line x1="' + (x + 3) + '" y1="' + (y + 8) + '" x2="' + (x + 9) + '" y2="' + (y + 8) + '" stroke="#ffffff" stroke-width="2"/></g>';
  }

  /* ---------- Figures (400 x H) ---------- */
  // Hook: 23 (2 bundles, 3 loose) + 4 loose (no result drawn!)
  var figHook = (function () {
    var s = '<rect x="14" y="20" width="174" height="122" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>';
    s += A.bundle(26, 36, 0.95) + A.bundle(68, 36, 0.95);
    for (var i = 0; i < 3; i++) s += A.loose(118 + i * 20, 38, 0.95);
    s += num(101, 132, 23, 34, INK);
    s += num(212, 92, '+', 40, BLUE);
    s += '<rect x="236" y="20" width="150" height="122" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="2.5"/>';
    for (var j = 0; j < 4; j++) s += A.loose(266 + j * 24, 38, 0.95);
    s += num(311, 132, 4, 34, BLUE);
    s += T(200, 178, '23 thêm 4 que', '23 plus 4 sticks', { size: 26, weight: 800, fill: INK });
    return card(s, 212);
  })();

  // Why chain 1: 32 + 5 = 37; 32 + 20 = 52; 32 + 25 = 57
  var chainAddOnes = (function () {
    var s = A.bundle(18, 24, 0.9) + A.bundle(56, 24, 0.9) + A.bundle(94, 24, 0.9);
    s += A.loose(142, 26, 0.9) + A.loose(158, 26, 0.9);
    s += num(192, 62, '+', 34, BLUE);
    for (var i = 0; i < 5; i++) s += A.loose(214 + i * 16, 26, 0.9);
    s += arrow(304, 52, 330, 52, GREY, 4) + num(362, 66, 37, 40, GREEN);
    s += T(200, 140, '32 + 5 = 37 (chỉ đổi que)', '32 + 5 = 37 (ones change)', { size: 26, weight: 800, fill: INK });
    return card(s, 184);
  })();

  var chainAddTens = (function () {
    var s = A.bundle(14, 24, 0.85) + A.bundle(48, 24, 0.85) + A.bundle(82, 24, 0.85);
    s += A.loose(122, 26, 0.85) + A.loose(136, 26, 0.85);
    s += num(166, 62, '+', 34, BLUE);
    s += A.bundle(186, 24, 0.85) + A.bundle(222, 24, 0.85);
    s += arrow(268, 52, 304, 52, GREY, 4) + num(348, 66, 52, 42, GREEN);
    s += T(200, 140, '32 + 20 = 52 (chỉ đổi bó)', '32 + 20 = 52 (tens change)', { size: 26, weight: 800, fill: INK });
    return card(s, 184);
  })();

  var chainAddBoth = (function () {
    var s = '<rect x="14" y="14" width="176" height="104" rx="12" fill="#fff7ed" stroke="#fdba74" stroke-width="2.5"/>';
    s += '<rect x="210" y="14" width="176" height="104" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="2.5"/>';
    s += num(102, 50, '3 + 2 = 5', 28, ORANGE) + T(102, 82, '5 bó chục', '5 tens', { size: 22, weight: 800, fill: ORANGE });
    s += num(298, 50, '2 + 5 = 7', 28, BLUE) + T(298, 82, '7 que rời', '7 ones', { size: 22, weight: 800, fill: BLUE });
    s += T(200, 160, '32 + 25 = 57', '32 + 25 = 57', { size: 34, weight: 800, fill: GREEN });
    return card(s, 180);
  })();

  // Check 1 (w-add-ones): 41 + 5 = ? (4 bundles + 1 loose, plus 5 loose)
  var figCheck46 = (function () {
    var s = '<rect x="14" y="22" width="194" height="120" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>';
    for (var i = 0; i < 4; i++) s += A.bundle(22 + i * 38, 36, 0.88);
    s += A.loose(182, 38, 0.88);
    s += num(110, 130, 41, 34, INK);
    s += num(228, 90, '+', 38, BLUE);
    s += '<rect x="248" y="22" width="138" height="120" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="2.5"/>';
    for (var j = 0; j < 5; j++) s += A.loose(266 + j * 22, 38, 0.88);
    s += num(317, 130, 5, 34, BLUE);
    s += num(200, 180, '41 + 5 = ?', 34, INK);
    return card(s, 200);
  })();

  // Why chain 2: 58 − 3 = 55; 58 − 20 = 38; 58 − 23 = 35
  var chainSubOnes = (function () {
    var s = '';
    for (var i = 0; i < 5; i++) s += A.bundle(14 + i * 36, 22, 0.82);
    for (var j = 0; j < 8; j++) s += A.loose(204 + j * 14 + (j > 4 ? 8 : 0), 24, 0.82);
    s += '<rect x="275" y="18" width="46" height="58" rx="6" fill="none" stroke="' + RED + '" stroke-width="3" stroke-dasharray="5 4"/>';
    s += arrow(324, 48, 344, 48, RED, 4) + num(368, 60, '−3', 30, RED);
    s += T(200, 136, '58 − 3 = 55 (bớt que)', '58 − 3 = 55 (take ones)', { size: 26, weight: 800, fill: INK });
    return card(s, 180);
  })();

  var chainSubTens = (function () {
    var s = '';
    for (var i = 0; i < 5; i++) s += A.bundle(16 + i * 38, 22, 0.84);
    s += '<rect x="125" y="16" width="78" height="60" rx="8" fill="none" stroke="' + RED + '" stroke-width="3" stroke-dasharray="5 4"/>';
    for (var j = 0; j < 8; j++) s += A.loose(220 + j * 14, 24, 0.82);
    s += T(200, 136, '58 − 20 = 38 (bớt bó)', '58 − 20 = 38 (take tens)', { size: 26, weight: 800, fill: INK });
    return card(s, 180);
  })();

  var chainSubBoth = (function () {
    var s = '<rect x="14" y="14" width="176" height="104" rx="12" fill="#fff7ed" stroke="#fdba74" stroke-width="2.5"/>';
    s += '<rect x="210" y="14" width="176" height="104" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="2.5"/>';
    s += num(102, 50, '5 − 2 = 3', 28, ORANGE) + T(102, 82, 'còn 3 bó', '3 tens left', { size: 22, weight: 800, fill: ORANGE });
    s += num(298, 50, '8 − 3 = 5', 28, BLUE) + T(298, 82, 'còn 5 que', '5 ones left', { size: 22, weight: 800, fill: BLUE });
    s += T(200, 160, '58 − 23 = 35', '58 − 23 = 35', { size: 34, weight: 800, fill: GREEN });
    return card(s, 180);
  })();

  // Check 2 (w-sub-tens): 64 − 20 = ? (6 bundles + 4 loose, take 2 bundles)
  var figCheck44 = (function () {
    var s = '<rect x="14" y="20" width="234" height="122" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>';
    for (var i = 0; i < 6; i++) s += A.bundle(22 + (i % 3) * 42, 28 + Math.floor(i / 3) * 52, 0.8);
    for (var j = 0; j < 4; j++) s += A.loose(160 + j * 18, 44, 0.85);
    s += num(268, 90, '−', 42, RED);
    s += '<rect x="288" y="20" width="98" height="122" rx="12" fill="#fef2f2" stroke="#fca5a5" stroke-width="2.5"/>';
    s += A.bundle(298, 36, 0.85) + A.bundle(338, 36, 0.85);
    s += num(337, 130, 20, 34, RED);
    s += num(200, 180, '64 − 20 = ?', 34, INK);
    return card(s, 200);
  })();

  // Summary (4 boxes) & 4 keyPoints
  var figSummary = (function () {
    var b = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="176" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>'; };
    var s = b(14, 14) + num(104, 82, '32 + 5', 34, BLUE) + T(104, 136, 'đổi số que', 'ones change', { size: 22, weight: 800, fill: INK });
    s += b(206, 14) + num(296, 82, '32 + 20', 34, ORANGE) + T(296, 136, 'đổi số bó', 'tens change', { size: 22, weight: 800, fill: INK });
    s += b(14, 204) + num(104, 272, '32 + 25', 34, GREEN) + T(104, 326, 'bó cộng bó', 'tens + tens', { size: 22, weight: 800, fill: INK });
    s += b(206, 204) + num(296, 272, '58 − 23', 34, RED) + T(296, 326, 'trừ là bớt', 'take away', { size: 22, weight: 800, fill: INK });
    return card(s, 396);
  })();

  var kpOnes = card(num(200, 78, '32 + 5 = 37', 42, BLUE) + T(200, 134, 'chỉ đổi số que', 'only ones change', { size: 26, weight: 800, fill: INK }), 176);
  var kpTens = card(num(200, 78, '32 + 20 = 52', 42, ORANGE) + T(200, 134, 'chỉ đổi số bó', 'only tens change', { size: 26, weight: 800, fill: INK }), 176);
  var kpAdd = card(num(200, 78, '32 + 25 = 57', 42, GREEN) + T(200, 134, 'bó cộng bó', 'tens with tens', { size: 26, weight: 800, fill: INK }), 176);
  var kpSub = card(num(200, 78, '58 − 23 = 35', 42, RED) + T(200, 134, 'bớt bó, bớt que', 'take tens, ones', { size: 26, weight: 800, fill: INK }), 176);

  // Practice 1 (compute): 23 + 41 = ? (2 bundles 3 loose + 4 bundles 1 loose)
  var figP1 = (function () {
    var s = '<rect x="14" y="20" width="154" height="122" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>';
    s += A.bundle(22, 34, 0.85) + A.bundle(60, 34, 0.85);
    for (var i = 0; i < 3; i++) s += A.loose(106 + i * 18, 36, 0.85);
    s += num(91, 130, 23, 34, INK);
    s += num(186, 88, '+', 38, BLUE);
    s += '<rect x="204" y="20" width="182" height="122" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="2.5"/>';
    for (var j = 0; j < 4; j++) s += A.bundle(212 + j * 36, 34, 0.82);
    s += A.loose(364, 36, 0.85);
    s += num(295, 130, 41, 34, BLUE);
    s += num(200, 180, '23 + 41 = ?', 34, INK);
    return card(s, 200);
  })();

  // Practice 2 (find-error): Bin wrote 42 + 30 = 45 (slate + neutral bundles)
  var figP2 = (function () {
    var s = '<rect x="28" y="18" width="344" height="86" rx="12" fill="#14532d" stroke="#78350f" stroke-width="7"/>';
    s += T(200, 78, '42 + 30 = 45', '42 + 30 = 45', { size: 42, weight: 800, fill: '#f8fafc' });
    for (var i = 0; i < 4; i++) s += A.bundle(24 + i * 38, 122, 0.82);
    s += A.loose(180, 124, 0.82) + A.loose(196, 124, 0.82);
    s += num(230, 158, '+', 34, BLUE);
    for (var j = 0; j < 3; j++) s += A.bundle(254 + j * 38, 122, 0.82);
    return card(s, 198);
  })();

  // Practice 3 (what-if): 56 sticks, take away 1 bundle and 4 loose -> 42
  var figP3 = (function () {
    var s = '<rect x="14" y="20" width="214" height="122" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>';
    for (var i = 0; i < 5; i++) s += A.bundle(22 + (i % 3) * 38, 28 + Math.floor(i / 3) * 52, 0.78);
    for (var j = 0; j < 6; j++) s += A.loose(144 + (j % 3) * 20, 28 + Math.floor(j / 3) * 52, 0.78);
    s += num(246, 88, '−', 40, RED);
    s += '<rect x="264" y="20" width="122" height="122" rx="12" fill="#fef2f2" stroke="#fca5a5" stroke-width="2.5"/>';
    s += A.bundle(274, 34, 0.82);
    for (var k = 0; k < 4; k++) s += A.loose(314 + k * 16, 36, 0.82);
    s += num(325, 130, 14, 34, RED);
    s += num(200, 180, '56 − 14 = ?', 34, INK);
    return card(s, 200);
  })();

  // Practice 4 (connect): 78 − 35 = ? (7 bundles + 8 loose, minus 35)
  var figP4 = (function () {
    var s = '<rect x="14" y="20" width="246" height="122" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>';
    for (var i = 0; i < 7; i++) s += A.bundle(22 + (i % 4) * 34, 28 + Math.floor(i / 4) * 52, 0.75);
    for (var j = 0; j < 8; j++) s += A.loose(166 + (j % 4) * 20, 28 + Math.floor(j / 4) * 52, 0.75);
    s += num(278, 88, '−', 40, RED);
    s += '<rect x="296" y="34" width="90" height="90" rx="12" fill="#fef2f2" stroke="#fca5a5" stroke-width="2.5"/>';
    s += num(341, 96, 35, 42, RED);
    s += num(200, 180, '78 − 35 = ?', 34, INK);
    return card(s, 200);
  })();

  // Apply 1 (crayons): 3 boxes of 10 + 4 crayons AND 2 boxes of 10 + 5 crayons (34 + 25 = 59)
  var figA1 = (function () {
    var s = '<rect x="14" y="18" width="166" height="132" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>';
    for (var i = 0; i < 3; i++) s += crayonBox(22 + i * 50, 28);
    for (var j = 0; j < 4; j++) s += crayon(34 + j * 30, 96, '#3b82f6');
    s += num(200, 90, '+', 38, BLUE);
    s += '<rect x="220" y="18" width="166" height="132" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="2.5"/>';
    for (var k = 0; k < 2; k++) s += crayonBox(246 + k * 60, 28);
    for (var m = 0; m < 5; m++) s += crayon(234 + m * 28, 96, '#f97316');
    s += num(200, 186, '34 + 25 = ?', 34, INK);
    return card(s, 206);
  })();

  // Apply 2 (books): 8 stacks of 10 + 7 single books, lend 24 (87 − 24 = 63)
  var figA2 = (function () {
    var s = '<rect x="14" y="18" width="248" height="134" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>';
    for (var i = 0; i < 8; i++) s += bookStack(22 + (i % 4) * 48, 26 + Math.floor(i / 4) * 42);
    for (var j = 0; j < 7; j++) s += bookSingle(28 + j * 28, 112);
    s += num(280, 90, '−', 40, RED);
    s += '<rect x="298" y="34" width="88" height="96" rx="12" fill="#fef2f2" stroke="#fca5a5" stroke-width="2.5"/>';
    s += num(342, 98, 24, 42, RED);
    s += num(200, 188, '87 − 24 = ?', 34, INK);
    return card(s, 208);
  })();

  var lesson = {
    id: 'm1-add-sub-100',
    version: 1,
    minutes: 15,
    summary: q('Cộng, trừ không nhớ trong phạm vi 100 bằng bó chục và que rời.', 'Add and subtract within 100 without regrouping using tens and ones.'),
    terms: [
      { vi: 'cộng không nhớ', en: 'adding without regrouping', note: q('Gộp bó với bó, que rời với que rời.', 'Add tens with tens, and ones with ones.') },
      { vi: 'trừ không nhớ', en: 'subtracting without regrouping', note: q('Bớt bó từ bó, bớt que rời từ que rời.', 'Take tens from tens, and ones from ones.') },
      { vi: 'bó chục', en: 'bundle of ten', note: q('Một bó gồm 10 que tính.', 'One bundle of 10 sticks.') }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Cộng trừ không nhớ phạm vi 100 toán lớp 1', 'Add and subtract within 100 Grade 1 (Vietnamese)'), url: searchUrl('toán lớp 1 cộng trừ không nhớ trong phạm vi 100') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Cộng trừ không nhớ bằng bó que (tiếng Anh)', 'Two-digit addition without regrouping for kids'), url: searchUrl('two digit addition subtraction without regrouping grade 1') }
    ],
    steps: {
      hook: {
        scenario: q('An có 23 que tính, thêm 4 que rời nữa.', 'An has 23 sticks and adds 4 loose sticks.'),
        figure: { svg: figHook, alt: q('Bên trái hai bó chục và ba que rời, bên phải bốn que rời.', 'Left: two tens and three loose sticks; right: four loose sticks.') },
        prompt: q('Có 23 que, thêm 4 que rời. Là mấy que?', '23 sticks plus 4 loose sticks. How many?'),
        options: [
          { text: q('63 que', '63 sticks'), svg: numCard(63), alt: q('Thẻ số 63.', 'Card with number 63.') },
          { text: q('27 que', '27 sticks'), svg: numCard(27), alt: q('Thẻ số 27.', 'Card with number 27.') }
        ],
        answer: 1,
        reveal: q('Là 27 que. 4 que rời gộp với 3 que rời thành 7 que, 2 bó chục giữ nguyên.', '27 sticks. 4 ones join 3 ones to make 7 ones; 2 tens stay the same.')
      },
      explore: {
        intro: q('Con thêm bớt bó chục, que rời và đoán xem số nào đổi nhé.', 'Add or take bundles and sticks, then predict which digit changes.'),
        widget: 'm1-add-sub-100/bundles',
        tasks: [
          { id: 'add-sticks', text: q('Từ 22, thêm 3 que rời để được 25.', 'From 22, add 3 loose sticks to make 25.'), auto: true },
          { id: 'sub-tens', text: q('Từ 25, bớt 1 bó chục để còn 15.', 'From 25, take 1 bundle away to leave 15.'), auto: true },
          { id: 'predict-tens', text: q('Mục Đoán trước: đoán số đổi rồi bấm Xem thử.', 'Predict tab: guess which digit changes, then tap Show.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Cộng thêm que, cộng thêm bó', 'Adding ones and adding tens'), items: [
            { text: q('32 cộng 5: chỉ số que rời đổi.', '32 plus 5: only the ones change.'), svg: chainAddOnes, alt: q('Ba bó hai que cộng năm que rời bằng 37.', 'Three tens and two ones plus five ones make 37.') },
            { text: q('32 cộng 20: chỉ số bó chục đổi.', '32 plus 20: only the tens change.'), svg: chainAddTens, alt: q('Ba bó hai que cộng hai bó chục bằng 52.', 'Three tens and two ones plus two tens make 52.') },
            { text: q('32 cộng 25: cộng bó, rồi cộng que.', '32 plus 25: add tens, then add ones.'), svg: chainAddBoth, alt: q('Ba cộng hai bằng năm bó, hai cộng năm bằng bảy que, được 57.', '3 plus 2 makes 5 tens, 2 plus 5 makes 7 ones, giving 57.') }
          ] },
          { type: 'check', question: {
            id: 'w-add-ones', type: 'mcq',
            prompt: q('41 que thêm 5 que rời. Là mấy que?', '41 sticks plus 5 loose sticks. How many?'),
            figure: { svg: figCheck46, alt: q('Bốn bó một que cộng thêm năm que rời, hỏi bằng mấy.', 'Four tens and one stick plus five loose sticks.') },
            options: [
              { text: q('Số 46', 'Number 46'), svg: numCard(46), alt: q('Thẻ số 46.', 'Card with number 46.'), correct: true, feedback: q('Đúng rồi. 1 que thêm 5 que là 6 que, 4 bó giữ nguyên nên là 46.', 'Right. 1 stick plus 5 sticks is 6; 4 tens stay, making 46.') },
              { text: q('Số 91', 'Number 91'), svg: numCard(91), alt: q('Thẻ số 91.', 'Card with number 91.'), feedback: q('5 là 5 que rời, không phải 5 bó. Con gộp 5 que vào số que rời nhé.', '5 is 5 loose sticks, not 5 tens. Add 5 to the loose sticks.') }
            ],
            explain: q('41 cộng 5: giữ 4 bó chục, cộng 1 và 5 que rời được 46.', '41 plus 5: keep 4 tens, add 1 and 5 ones to get 46.')
          } },
          { type: 'callout', kind: 'myth', text: q('Tính 32 cộng 5, đừng cộng 5 vào 3 bó. 5 là 5 que rời, chỉ đổi số que.', 'For 32 plus 5, do not add 5 to 3 tens. 5 is loose sticks, so only ones change.') },
          { type: 'chain', title: q('Trừ là lấy bớt đi', 'Subtracting takes sticks away'), items: [
            { text: q('58 trừ 3: bớt 3 que, còn 55.', '58 minus 3: take 3 ones, leaving 55.'), svg: chainSubOnes, alt: q('Năm bó tám que, khoanh bớt ba que rời còn 55.', 'Five tens and eight ones, taking three ones leaves 55.') },
            { text: q('58 trừ 20: bớt 2 bó, còn 38.', '58 minus 20: take 2 tens, leaving 38.'), svg: chainSubTens, alt: q('Năm bó tám que, khoanh bớt hai bó chục còn 38.', 'Five tens and eight ones, taking two tens leaves 38.') },
            { text: q('58 trừ 23: bớt 2 bó, 3 que.', '58 minus 23: take 2 tens and 3 ones.'), svg: chainSubBoth, alt: q('Năm trừ hai còn ba bó, tám trừ ba còn năm que, được 35.', '5 minus 2 leaves 3 tens, 8 minus 3 leaves 5 ones, giving 35.') }
          ] },
          { type: 'check', question: {
            id: 'w-sub-tens', type: 'mcq',
            prompt: q('Có 64 que, bớt đi 20 que. Còn mấy?', '64 sticks, take away 20 sticks. How many left?'),
            figure: { svg: figCheck44, alt: q('Sáu bó bốn que trừ đi hai bó chục, hỏi bằng mấy.', 'Six tens and four ones minus two tens.') },
            options: [
              { text: q('Số 62', 'Number 62'), svg: numCard(62), alt: q('Thẻ số 62.', 'Card with number 62.'), feedback: q('20 là 2 bó chục, không phải 2 que rời. Con bớt ở phần bó chục nhé.', '20 is 2 bundles, not 2 loose sticks. Take away from the bundles.') },
              { text: q('Số 44', 'Number 44'), svg: numCard(44), alt: q('Thẻ số 44.', 'Card with number 44.'), correct: true, feedback: q('Đúng rồi. 6 bó bớt 2 bó còn 4 bó, 4 que giữ nguyên là 44.', 'Right. 6 tens minus 2 tens leave 4 tens; 4 ones stay, making 44.') }
            ],
            explain: q('64 trừ 20: bớt 2 bó từ 6 bó còn 4 bó, giữ 4 que nên còn 44.', '64 minus 20: take 2 tens from 6 tens for 4 tens; keep 4 ones for 44.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: 32 cộng 5 đổi que, 32 cộng 20 đổi bó, 32 cộng 25 bó cộng bó, 58 trừ 23 là bớt đi.', 'Four boxes: 32 plus 5 changes ones, 32 plus 20 changes tens, 32 plus 25 adds tens with tens, 58 minus 23 takes away.') },
        keyPoints: [
          { text: q('Thêm que, đổi số sau.', 'Add ones, last digit changes.'), svg: kpOnes, alt: q('32 cộng 5 bằng 37, chỉ đổi số que.', '32 plus 5 is 37, only ones change.') },
          { text: q('Thêm bó, đổi số trước.', 'Add tens, first digit changes.'), svg: kpTens, alt: q('32 cộng 20 bằng 52, chỉ đổi số bó.', '32 plus 20 is 52, only tens change.') },
          { text: q('Cộng bó với bó.', 'Add tens with tens.'), svg: kpAdd, alt: q('32 cộng 25 bằng 57, bó cộng bó.', '32 plus 25 is 57, tens with tens.') },
          { text: q('Trừ là lấy bớt đi.', 'Subtracting takes sticks away.'), svg: kpSub, alt: q('58 trừ 23 bằng 35, bớt bó và que.', '58 minus 23 is 35, take tens and ones.') }
        ],
        links: [
          { lesson: 'm1-numbers-10', note: q('Ôn đếm trong phạm vi 10 để gộp và bớt que thật nhanh.', 'Review numbers to 10 to add and take sticks quickly.') },
          { lesson: 'm1-add-sub-10', note: q('Cộng trừ từng phần chục và đơn vị giống phép tính trong phạm vi 10.', 'Adding and subtracting tens or ones works just like within 10.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-add-two', type: 'mcq', kind: 'compute',
            prompt: q('23 que gộp với 41 que. Có mấy que?', '23 sticks joined with 41 sticks. How many?'),
            figure: { svg: figP1, alt: q('Hai bó ba que cộng với bốn bó một que, hỏi bằng mấy.', 'Two tens three ones plus four tens one stick.') },
            options: [
              { text: q('Số 64', 'Number 64'), svg: numCard(64), alt: q('Thẻ số 64.', 'Card with number 64.'), correct: true, feedback: q('Đúng rồi. 2 bó cộng 4 bó là 6 bó; 3 que cộng 1 que là 4 que.', 'Right. 2 tens plus 4 tens make 6 tens; 3 ones plus 1 make 4.') },
              { text: q('Số 46', 'Number 46'), svg: numCard(46), alt: q('Thẻ số 46.', 'Card with number 46.'), feedback: q('Con đếm lại tổng số bó chục rồi đặt số bó đứng trước nhé.', 'Count the total bundles of ten and put that digit first.') }
            ],
            explain: q('Cộng bó với bó (2 và 4 là 6), que với que (3 và 1 là 4), được 64.', 'Add tens (2 and 4 make 6) and ones (3 and 1 make 4) to get 64.') },
          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Bin tính 42 cộng 30 bằng 45. Bin đúng chưa?', 'Bin wrote 42 plus 30 equals 45. Is Bin right?'),
            figure: { svg: figP2, alt: q('Bảng con ghi 42 cộng 30 bằng 45; bên dưới là bốn bó hai que cộng ba bó chục.', 'Slate showing 42 plus 30 equals 45; below are four tens two ones plus three tens.') },
            options: [
              { text: q('Đúng, là 45', 'Yes, 45'), svg: numCard(45), alt: q('Thẻ số 45.', 'Card with number 45.'), feedback: q('Con nhìn 30 bên dưới: đó là 3 bó chục hay 3 que rời?', 'Look at 30 below: is it 3 bundles of ten or 3 loose sticks?') },
              { text: q('Sai, là 72', 'No, 72'), svg: numCard(72), alt: q('Thẻ số 72.', 'Card with number 72.'), correct: true, feedback: q('Đúng rồi. 30 là 3 bó chục, 4 bó thêm 3 bó là 7 bó, giữ 2 que là 72.', 'Right. 30 is 3 tens, so 4 tens plus 3 tens make 7 tens; 72.') }
            ],
            explain: q('30 là 3 bó chục nên cộng vào 4 bó được 7 bó, kết quả là 72.', '30 is 3 tens, so add to 4 tens for 7 tens, giving 72.') },
          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Có 56 que. Bớt 1 bó và 4 que, còn mấy?', '56 sticks. Take away 1 ten and 4 ones. How many?'),
            figure: { svg: figP3, alt: q('Năm bó sáu que trừ đi một bó bốn que, hỏi bằng mấy.', 'Five tens six ones minus one ten four ones.') },
            options: [
              { text: q('Số 52', 'Number 52'), svg: numCard(52), alt: q('Thẻ số 52.', 'Card with number 52.'), feedback: q('Con đã bớt 4 que rồi, nhớ bớt thêm 1 bó chục nữa nhé.', 'You took 4 ones; remember to take away 1 bundle of ten too.') },
              { text: q('Số 42', 'Number 42'), svg: numCard(42), alt: q('Thẻ số 42.', 'Card with number 42.'), correct: true, feedback: q('Đúng rồi. 5 bó bớt 1 bó còn 4 bó; 6 que bớt 4 que còn 2 que.', 'Right. 5 tens minus 1 ten leave 4 tens; 6 ones minus 4 leave 2.') }
            ],
            explain: q('Bớt 1 bó còn 4 bó, bớt 4 que còn 2 que, nên còn 42 que.', 'Taking 1 ten leaves 4 tens and taking 4 ones leaves 2 ones: 42.') },
          { id: 'p-connect', type: 'mcq', kind: 'connect',
            prompt: q('Có 78 que, bớt đi 35 que. Còn mấy?', '78 sticks, take away 35 sticks. How many left?'),
            figure: { svg: figP4, alt: q('Bảy bó tám que trừ đi 35, hỏi còn mấy.', 'Seven tens eight ones minus 35.') },
            options: [
              { text: q('Số 43', 'Number 43'), svg: numCard(43), alt: q('Thẻ số 43.', 'Card with number 43.'), correct: true, feedback: q('Đúng rồi. 7 bó trừ 3 bó còn 4 bó; 8 que trừ 5 que còn 3 que.', 'Right. 7 tens minus 3 leave 4 tens; 8 ones minus 5 leave 3.') },
              { text: q('Số 34', 'Number 34'), svg: numCard(34), alt: q('Thẻ số 34.', 'Card with number 34.'), feedback: q('Con kiểm tra lại số bó chục còn lại đứng trước hay đứng sau nhé.', 'Check which digit goes first: the remaining tens or ones.') }
            ],
            explain: q('Trừ bó với bó (7 trừ 3 còn 4), que với que (8 trừ 5 còn 3), được 43.', 'Subtract tens (7 minus 3 is 4) and ones (8 minus 5 is 3) to get 43.') }
        ]
      },
      apply: {
        intro: q('Dùng cộng, trừ không nhớ với đồ dùng ở lớp và ở nhà.', 'Use adding and subtracting with things at school and home.'),
        questions: [
          { id: 'a-crayons', type: 'mcq', kind: 'real-world',
            prompt: q('Có 34 bút màu, thêm 25 bút nữa. Có mấy bút?', '34 crayons, add 25 more crayons. How many now?'),
            figure: { svg: figA1, alt: q('Ba hộp mười bút bốn bút lẻ cộng hai hộp mười bút năm bút lẻ.', 'Three boxes of ten and four crayons plus two boxes of ten and five crayons.') },
            options: [
              { text: q('39 bút', '39 crayons'), svg: numCard(39), alt: q('Thẻ số 39.', 'Card with number 39.'), feedback: q('Con đừng quên cộng thêm 2 hộp mười bút bên phải nhé.', 'Do not forget to add the 2 boxes of ten on the right.') },
              { text: q('59 bút', '59 crayons'), svg: numCard(59), alt: q('Thẻ số 59.', 'Card with number 59.'), correct: true, feedback: q('Đúng rồi. 3 hộp thêm 2 hộp là 5 hộp; 4 bút thêm 5 bút là 9 bút.', 'Right. 3 boxes plus 2 make 5 boxes; 4 crayons plus 5 make 9.') }
            ],
            explain: q('34 cộng 25 bằng 59 bút màu.', '34 plus 25 equals 59 crayons.') },
          { id: 'a-books', type: 'mcq', kind: 'real-world',
            prompt: q('Kệ có 87 quyển sách, cho mượn 24 quyển. Còn mấy?', '87 books on a shelf, lend 24 books. How many left?'),
            figure: { svg: figA2, alt: q('Tám chồng mười quyển sách và bảy quyển lẻ trừ đi 24.', 'Eight stacks of ten books and seven single books minus 24.') },
            options: [
              { text: q('63 quyển', '63 books'), svg: numCard(63), alt: q('Thẻ số 63.', 'Card with number 63.'), correct: true, feedback: q('Đúng rồi. 8 chồng bớt 2 chồng còn 6 chồng; 7 quyển bớt 4 còn 3 quyển.', 'Right. 8 stacks minus 2 leave 6 stacks; 7 books minus 4 leave 3.') },
              { text: q('83 quyển', '83 books'), svg: numCard(83), alt: q('Thẻ số 83.', 'Card with number 83.'), feedback: q('Cho mượn 24 quyển là bớt cả 2 chồng chục nữa. Con đếm lại số chồng nhé.', 'Lending 24 also takes away 2 stacks of ten. Count the stacks again.') }
            ],
            explain: q('87 trừ 24: còn 6 chồng chục và 3 quyển lẻ, tức 63 quyển sách.', '87 minus 24 leaves 6 stacks of ten and 3 single books: 63 books.') }
        ],
        mission: q('Con cùng người lớn bó 10 ống hút rồi thử cộng, trừ nhé.', 'Make bundles of 10 straws with a grown-up, then try adding and subtracting.')
      },
      review: {
        cards: [
          { id: 'c-ones', front: q('32 cộng 5 thì số bó hay số que đổi?', 'In 32 plus 5, do tens or ones change?'), back: q('Chỉ số que rời đổi, được 37.', 'Only the ones change, making 37.'), figure: { svg: kpOnes, alt: q('32 cộng 5 bằng 37.', '32 plus 5 is 37.') } },
          { id: 'c-tens', front: q('32 cộng 20 thì số bó hay số que đổi?', 'In 32 plus 20, do tens or ones change?'), back: q('Chỉ số bó chục đổi, được 52.', 'Only the tens change, making 52.'), figure: { svg: kpTens, alt: q('32 cộng 20 bằng 52.', '32 plus 20 is 52.') } },
          { id: 'c-both', front: q('Cộng 32 và 25 làm thế nào?', 'How do you add 32 and 25?'), back: q('Cộng bó với bó, que rời với que rời: 57.', 'Add tens with tens and ones with ones: 57.'), figure: { svg: kpAdd, alt: q('32 cộng 25 bằng 57.', '32 plus 25 is 57.') } },
          { id: 'c-sub', front: q('Trừ 58 cho 23 làm thế nào?', 'How do you subtract 23 from 58?'), back: q('Bớt 2 bó từ 5 bó, bớt 3 que từ 8 que: 35.', 'Take 2 tens from 5 tens and 3 ones from 8 ones: 35.'), figure: { svg: kpSub, alt: q('58 trừ 23 bằng 35.', '58 minus 23 is 35.') } },
          { id: 'c-myth', front: q('Tính 32 cộng 5, có cộng 5 vào 3 bó không?', 'For 32 plus 5, do you add 5 to 3 tens?'), back: q('Không, 5 là 5 que rời nên cộng vào 2 que rời.', 'No, 5 is loose sticks so add it to the 2 ones.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
