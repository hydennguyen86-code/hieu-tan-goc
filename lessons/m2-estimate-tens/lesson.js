/* [Gemini] m2-estimate-tens · Ước lượng số đồ vật theo nhóm chục (grade 2, Toán).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT), mạch "Số và phép tính" Toán lớp 2.
 * Tên bài, số bài và cách diễn đạt chi tiết chưa đối chiếu với sách giáo khoa Toán 2 (Kết nối tri thức).
 * Dùng chung hàm vẽ phân bố cố định từ KL.widgets['m2-estimate-tens/jar'].art; mọi hình đếm được đều gắn class obj-*.
 * Toàn bộ lời bài, câu hỏi, mô phỏng và hình vẽ SVG tự biên soạn mới 100%.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var A = KL.widgets['m2-estimate-tens/jar'].art;
  var INK = '#1e293b', BLUE = '#2563eb', GREEN = '#15803d', GREY = '#475569';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) {
    return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function numCard(val) {
    return pic(T(80, 76, String(val), String(val), { size: 46, weight: 800, fill: INK }));
  }

  /* ---------- Main Figures (400 x H) ---------- */
  // Hook: 31 shells scattered on a table, no loop yet
  var figHook = card(
    '<rect x="14" y="12" width="372" height="196" rx="16" fill="#fffbeb" stroke="#fcd34d" stroke-width="2.5"/>' +
    A.scatter(31, { kind: 'shell', fill: '#f59e0b', stroke: '#92400e', cls: 'obj-shell', loopCount: 0, showLoop: false }), 220);

  // Why Chain 1: 19 pebbles -> step 1 circle 10, step 2 see about 2 tens (20)
  var chainLoop = card(
    '<rect x="14" y="12" width="372" height="196" rx="16" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>' +
    A.scatter(19, { kind: 'bead', fill: '#0ea5e9', stroke: '#0369a1', cls: 'obj-pebble', loopCount: 10, showLoop: true }) +
    T(200, 232, 'Trong vòng: 1 chục', 'In the loop: 1 ten', { size: 24, weight: 800, fill: BLUE }), 268);

  var chainTwoTens = card(
    '<rect x="14" y="12" width="372" height="170" rx="16" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>' +
    '<rect x="30" y="34" width="152" height="122" rx="14" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="6 4"/>' +
    '<rect x="214" y="34" width="152" height="122" rx="14" fill="#f0fdf4" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="6 4"/>' +
    T(106, 98, '10', '10', { size: 38, weight: 800, fill: BLUE }) +
    T(290, 98, 'gần 10', 'near 10', { size: 24, weight: 800, fill: GREEN }) +
    T(200, 212, 'Khoảng 2 chục (20)', 'About 2 tens (20)', { size: 24, weight: 800, fill: INK }), 246);

  // Check 1 (w-shells): 41 shells, 10 inside sample loop -> about 40
  var figCheckShells = card(
    '<rect x="14" y="12" width="372" height="196" rx="16" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>' +
    A.scatter(41, { kind: 'shell', fill: '#f97316', stroke: '#9a3412', cls: 'obj-shell', loopCount: 10, showLoop: true }), 220);

  // Why Chain 2: guide group must be 10; big/spaced is not always more
  var chainTenRule = card(
    '<rect x="18" y="16" width="174" height="156" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>' +
    '<rect x="208" y="16" width="174" height="156" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>' +
    '<ellipse cx="105" cy="92" rx="58" ry="48" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="6 4"/>' +
    T(105, 102, '10', '10', { size: 40, weight: 800, fill: BLUE }) +
    '<ellipse cx="295" cy="92" rx="58" ry="48" fill="#f8fafc" stroke="#64748b" stroke-width="2.5" stroke-dasharray="6 4"/>' +
    T(295, 102, '6', '6', { size: 40, weight: 800, fill: GREY }) +
    T(105, 198, 'Đủ 1 chục', 'Exact ten', { size: 24, weight: 800, fill: BLUE }) +
    T(295, 198, 'Chưa đủ chục', 'Not a ten', { size: 24, weight: 800, fill: GREY }), 234);

  var chainSameCount = card(
    '<rect x="18" y="16" width="174" height="150" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>' +
    '<rect x="208" y="16" width="174" height="150" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>' +
    '<circle cx="58" cy="60" r="14" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>' +
    '<circle cx="105" cy="54" r="14" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>' +
    '<circle cx="152" cy="64" r="14" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>' +
    '<circle cx="76" cy="118" r="14" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>' +
    '<circle cx="132" cy="122" r="14" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>' +
    '<circle cx="268" cy="76" r="8" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>' +
    '<circle cx="295" cy="74" r="8" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>' +
    '<circle cx="322" cy="76" r="8" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>' +
    '<circle cx="281" cy="102" r="8" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>' +
    '<circle cx="309" cy="102" r="8" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>' +
    T(105, 194, '5 hạt to', '5 big beads', { size: 22, weight: 800, fill: INK }) +
    T(295, 194, '5 hạt nhỏ', '5 small beads', { size: 22, weight: 800, fill: INK }), 228);

  // Check 2 (w-buttons): 29 buttons already lined up in tens
  var figCheckButtons = card(
    '<rect x="14" y="12" width="372" height="196" rx="16" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>' +
    A.lineUp(29, { kind: 'button', fill: '#38bdf8', stroke: '#0369a1', cls: 'obj-button' }), 220);

  // Summary (4 boxes) & 4 keyPoints
  var figSummary = (function () {
    var b = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="176" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.4"/>'; };
    var s = b(14, 14) + '<ellipse cx="104" cy="74" rx="52" ry="38" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="6 4"/>' +
      T(104, 84, '10', '10', { size: 36, weight: 800, fill: BLUE }) + T(104, 144, 'Khoanh 1 chục', 'Circle 1 ten', { size: 22, weight: 800, fill: INK });
    s += b(206, 14) + T(296, 82, '20', '20', { size: 42, weight: 800, fill: GREEN }) + T(296, 144, 'Số tròn chục', 'Round ten', { size: 22, weight: 800, fill: INK });
    s += b(14, 204) + '<circle cx="64" cy="264" r="14" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>' +
      '<circle cx="144" cy="264" r="8" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>' +
      T(104, 274, '=', '=', { size: 34, weight: 800, fill: INK }) + T(104, 316, ['To, thưa chưa', 'chắc nhiều hơn'], 'Big is not more', { size: 22, weight: 800, fill: INK });
    s += b(206, 204) + T(296, 272, '1, 2, 3...', '1, 2, 3...', { size: 34, weight: 800, fill: BLUE }) + T(296, 334, 'Cần đúng: đếm', 'Exact: count', { size: 22, weight: 800, fill: INK });
    return card(s, 396);
  })();

  var kpCircle = card('<ellipse cx="100" cy="95" rx="62" ry="48" fill="#eff6ff" stroke="#2563eb" stroke-width="3" stroke-dasharray="7 5"/>' +
    T(100, 108, '10', '10', { size: 44, weight: 800, fill: BLUE }) + T(282, 92, 'Khoanh 1 chục', 'Circle 1 ten', { size: 26, weight: 800, fill: INK }), 190);
  var kpTen = card(T(100, 108, '20', '20', { size: 48, weight: 800, fill: GREEN }) + T(282, 92, 'Nói số tròn chục', 'Use a round ten', { size: 26, weight: 800, fill: INK }), 190);
  var kpSize = card('<circle cx="72" cy="95" r="22" fill="#fb923c" stroke="#9a3412" stroke-width="2.5"/>' +
    '<circle cx="148" cy="95" r="12" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5"/>' +
    T(284, 78, ['Thưa chưa chắc', 'nhiều hơn'], 'Spaced is not more', { size: 24, weight: 800, fill: INK }), 190);
  var kpCount = card(T(100, 108, '1, 2, 3...', '1, 2, 3...', { size: 36, weight: 800, fill: BLUE }) + T(284, 78, ['Cần chính xác', 'thì đếm'], 'Need exact: count', { size: 24, weight: 800, fill: INK }), 190);

  // Practice 1 (find-error): 31 green beans, sample loop has ONLY 6 beans
  var figP1 = card(
    '<rect x="14" y="12" width="372" height="196" rx="16" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>' +
    A.scatter(31, { kind: 'bead', fill: '#22c55e', stroke: '#14532d', cls: 'obj-bean', loopCount: 6, showLoop: true }), 220);

  // Practice 2 (what-if): a tray of about 30 beads, then a cup of about 10 more
  var figP2 = (function () {
    var s = '<rect x="16" y="24" width="196" height="146" rx="16" fill="#f1f5f9" stroke="#64748b" stroke-width="2.5"/>';
    for (var i = 0; i < 29; i++) s += A.drawItem('bead', 38 + (i % 6) * 30 + (i % 3) * 2, 46 + Math.floor(i / 6) * 25 + (i % 2) * 3, 8, '#a855f7', '#581c87', 'obj-tray');
    s += arrow(282, 96, 226, 96, GREY, 5);
    s += '<path d="M290,46 L300,166 H368 L378,46 Z" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5" stroke-linejoin="round"/>';
    for (var j = 0; j < 10; j++) s += A.drawItem('bead', 314 + (j % 3) * 20, 152 - Math.floor(j / 3) * 21, 8, '#a855f7', '#581c87', 'obj-cup');
    s += T(114, 200, 'khoảng 30', 'about 30', { size: 24, weight: 800, fill: INK }) + T(328, 200, 'khoảng 10', 'about 10', { size: 24, weight: 800, fill: INK });
    return card(s, 238);
  })();

  // Practice 3 (connect): 58 sticks with 10 in sample loop -> about 60
  var figP3 = card(
    '<rect x="14" y="12" width="372" height="196" rx="16" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>' +
    A.scatter(58, { kind: 'stick', fill: '#eab308', stroke: '#854d0e', cls: 'obj-stick', loopCount: 10, showLoop: true }), 220);

  // Practice 4 (compute): five shelves, the top one has 10 books, the others nearly the same (50 in all)
  var figP4 = (function () {
    var tint = ['#60a5fa', '#f59e0b', '#34d399', '#f472b6'], s = '<rect x="24" y="10" width="296" height="204" rx="8" fill="#fef3c7" stroke="#92400e" stroke-width="4"/>';
    [10, 9, 10, 11, 10].forEach(function (k, r) {
      for (var i = 0; i < k; i++) s += '<rect class="obj-book" x="' + (34 + i * 25) + '" y="' + (18 + r * 40 + (i % 3) * 2) + '" width="20" height="' + (30 - (i % 3) * 2) + '" rx="2" fill="' + tint[(i + r) % 4] + '" stroke="#1e293b" stroke-width="1.6"/>';
      s += '<line x1="24" y1="' + (50 + r * 40) + '" x2="320" y2="' + (50 + r * 40) + '" stroke="#92400e" stroke-width="4"/>';
    });
    return card(s + T(358, 42, '10', '10', { size: 30, weight: 800, fill: BLUE }), 224);
  })();

  // Apply 1 (real-world): Stack of notebooks and class list -> need exact count
  var figA1 = card(
    '<rect x="34" y="34" width="146" height="136" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2.8"/>' +
    '<rect x="48" y="48" width="118" height="24" rx="4" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>' +
    '<rect x="48" y="80" width="118" height="24" rx="4" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/>' +
    '<rect x="48" y="112" width="118" height="24" rx="4" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>' +
    '<rect x="220" y="34" width="146" height="136" rx="12" fill="#ffffff" stroke="#64748b" stroke-width="2.8"/>' +
    '<line x1="242" y1="68" x2="344" y2="68" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>' +
    '<line x1="242" y1="98" x2="344" y2="98" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>' +
    '<line x1="242" y1="128" x2="314" y2="128" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>' +
    T(107, 198, 'Chồng vở mới', 'New books', { size: 22, weight: 800, fill: INK }) +
    T(293, 198, 'Mỗi bạn 1 quyển', '1 book each', { size: 22, weight: 800, fill: INK }), 232);

  /* ---------- Option Pictures (160 x 120) ---------- */
  var optOneByOne = pic(T(80, 74, '1, 2, 3...', '1, 2, 3...', { size: 32, weight: 800, fill: INK }));
  var optLoopTen = pic('<ellipse cx="80" cy="60" rx="46" ry="34" fill="#eff6ff" stroke="#2563eb" stroke-width="3" stroke-dasharray="6 4"/>' + T(80, 72, '10', '10', { size: 36, weight: 800, fill: BLUE }));
  var optBigShell = pic(A.drawItem('shell', 80, 60, 38, '#f59e0b', '#92400e', 'obj-big'));
  var optTall = pic([0, 1, 2, 3].map(function (i) { return '<rect x="36" y="' + (20 + i * 20) + '" width="64" height="17" rx="3" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>'; }).join('') + arrow(126, 96, 126, 22, INK, 4) );
  var optBirds = pic([[30, 34], [58, 24], [88, 34], [118, 26], [40, 58], [70, 50], [100, 58], [130, 52], [28, 84], [56, 78], [86, 86], [116, 80]].map(function (p) {
    return '<path d="M' + (p[0] - 11) + ',' + (p[1] - 5) + ' q7,-6 11,5 q4,-11 11,-5" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>';
  }).join(''));
  var optPay = pic('<rect x="22" y="34" width="86" height="50" rx="6" fill="#bbf7d0" stroke="#15803d" stroke-width="3"/><circle cx="65" cy="59" r="14" fill="#fff" stroke="#15803d" stroke-width="3"/><rect x="104" y="22" width="38" height="52" rx="4" fill="#93c5fd" stroke="#1d4ed8" stroke-width="3"/><line x1="112" y1="22" x2="112" y2="74" stroke="#1d4ed8" stroke-width="2.5"/>');
  var optBowls = pic([[46, 42], [114, 42], [46, 88], [114, 88]].map(function (p) {
    return '<path d="M' + (p[0] - 24) + ',' + (p[1] - 8) + ' H' + (p[0] + 24) + ' Q' + (p[0] + 20) + ',' + (p[1] + 18) + ' ' + p[0] + ',' + (p[1] + 18) + ' Q' + (p[0] - 20) + ',' + (p[1] + 18) + ' ' + (p[0] - 24) + ',' + (p[1] - 8) + ' Z" fill="#fff" stroke="#2563eb" stroke-width="3"/>';
  }).join(''));

  var optRowLine = pic('<line x1="28" y1="44" x2="132" y2="44" stroke="#64748b" stroke-width="4" stroke-linecap="round"/><line x1="28" y1="76" x2="132" y2="76" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>');
  var optLoopSix = pic('<ellipse cx="80" cy="60" rx="46" ry="34" fill="#f8fafc" stroke="#475569" stroke-width="3" stroke-dasharray="6 4"/>' + T(80, 72, '6', '6', { size: 38, weight: 800, fill: INK }));
  var optCountAll = pic(T(80, 74, '1 → 31', '1 → 31', { size: 32, weight: 800, fill: INK }));

  var lesson = {
    id: 'm2-estimate-tens',
    version: 1,
    minutes: 15,
    summary: q('Khoanh một nhóm đúng 1 chục làm mẫu, nhắm xem có mấy nhóm như thế rồi ước lượng theo số tròn chục.', 'Circle one group of 10 as a guide, judge how many groups fit, and estimate to the nearest ten.'),
    terms: [
      { vi: 'ước lượng', en: 'estimate', note: q('Tìm nhanh số gần đúng mà chưa cần đếm hết từng vật.', 'Find a quick close number without counting every single item.') },
      { vi: 'nhóm chục', en: 'group of ten', note: q('Một nhóm có đúng 10 đồ vật dùng làm mẫu để ước lượng.', 'A group of exactly 10 items used as a guide.') },
      { vi: 'số tròn chục', en: 'round ten', note: q('Các số 10, 20, 30, 40, 50, 60, 70, 80.', 'Numbers like 10, 20, 30, 40, 50, 60, 70, 80.') }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Ước lượng số đồ vật theo nhóm chục Toán lớp 2', 'Estimating objects by tens Grade 2 (Vietnamese)'), url: searchUrl('toán lớp 2 ước lượng số đồ vật theo nhóm chục') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Ước lượng theo nhóm mười cho bé (tiếng Anh)', 'Estimating objects in groups of ten for kids'), url: searchUrl('estimating objects groups of ten grade 2 maths') }
    ],
    steps: {
      hook: {
        scenario: q('Bàn có rất nhiều vỏ ốc. Con cần biết nhanh chừng mấy chục cái.', 'There are many shells on the table. You want a quick idea of how many tens.'),
        figure: { svg: figHook, alt: q('Nhiều vỏ ốc màu vàng cam xếp rải trên bàn gỗ.', 'Many orange-yellow shells scattered on a wooden table.') },
        prompt: q('Cách nào giúp con biết nhanh khoảng mấy chục vỏ ốc?', 'Which way helps you tell roughly how many tens quickly?'),
        options: [
          { text: q('Đếm hết từng cái một', 'Count every single one'), svg: optOneByOne, alt: q('Đếm từng số 1, 2, 3.', 'Counting 1, 2, 3.') },
          { text: q('Khoanh 1 chục làm mẫu', 'Circle 1 ten as guide'), svg: optLoopTen, alt: q('Vòng khoanh một nhóm 10.', 'A loop around a group of 10.') },
          { text: q('Nhìn xem vỏ ốc to không', 'See if the shells are big'), svg: optBigShell, alt: q('Một vỏ ốc to.', 'One big shell.') }
        ],
        answer: 1,
        reveal: q('Khoanh 1 nhóm đúng 1 chục làm mẫu rồi nhắm xem có mấy nhóm như thế. Ta ước lượng nhanh mà vẫn gần đúng.', 'Circle one group of 10 as a guide and see how many groups fit. You get a fast, close estimate.')
      },
      explore: {
        intro: q('Con khoanh 1 chục trong rổ hạt, đoán chừng mấy chục rồi xếp ra đếm.', 'Circle 1 ten in the bead basket, guess how many tens, then line them up.'),
        widget: 'm2-estimate-tens/jar',
        tasks: [
          { id: 'circle', text: q('Bấm Khoanh 1 chục rồi đoán chừng mấy chục.', 'Tap Circle 1 ten, then guess how many tens.'), auto: true },
          { id: 'count', text: q('Bấm Xếp ra đếm với ít nhất hai rổ khác nhau.', 'Tap Line up to count on at least two baskets.'), auto: true },
          { id: 'predict', text: q('Mở Đoán trước: đoán rổ nào nhiều hạt hơn rồi bấm Xếp ra đếm.', 'Open Predict: guess which basket has more beads, then tap Line up.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ước lượng theo nhóm chục', 'Estimate by groups of ten'), items: [
            { text: q('Khoanh một nhóm đúng 10 vật làm mẫu.', 'Circle one group of 10 as a guide.'), svg: chainLoop, alt: q('Khay hạt xanh có một vòng khoanh đúng 10 hạt ở bên trái.', 'A tray of blue beads with a loop around 10 beads on the left.') },
            { text: q('Nhắm số nhóm như thế rồi nói số tròn chục.', 'Count how many groups fit and say a round ten.'), svg: chainTwoTens, alt: q('Khung trái 10 hạt, khung phải gần 10 hạt, cả khay có khoảng 2 chục tức 20 hạt.', 'Left box has 10 beads, right box nearly 10: about 2 tens, or 20 beads.') }
          ] },
          { type: 'check', question: {
            id: 'w-shells', type: 'mcq',
            prompt: q('Nhìn vòng mẫu 10 vỏ ốc. Cả khay có khoảng mấy chục vỏ ốc?', 'Look at the 10-shell guide. About how many shells are on the tray?'),
            figure: { svg: figCheckShells, alt: q('Khay vỏ ốc cam có vòng khoanh đúng 10 vỏ ốc.', 'A tray of orange shells with a loop around 10 shells on the left.') },
            options: [
              { text: q('Khoảng 40 vỏ ốc', 'About 40 shells'), svg: numCard(40), alt: q('Thẻ số 40.', 'Number card 40.'), correct: true, feedback: q('Đúng rồi. Nhắm theo vòng 10 thì cả khay có khoảng 4 nhóm chục, tức khoảng 40 vỏ ốc.', 'Right. Comparing with the 10-loop gives about 4 groups of ten, so about 40 shells.') },
              { text: q('Khoảng 20 vỏ ốc', 'About 20 shells'), svg: numCard(20), alt: q('Thẻ số 20.', 'Number card 20.'), feedback: q('20 chỉ bằng 2 vòng mẫu thôi. Phần ngoài vòng còn lớn hơn 1 vòng nhiều lắm, con nhắm lại nhé.', '20 is only 2 guide loops. The rest of the tray is much larger than 1 loop; look again.') },
              { text: q('Khoảng 60 vỏ ốc', 'About 60 shells'), svg: numCard(60), alt: q('Thẻ số 60.', 'Number card 60.'), feedback: q('60 cần tới 6 vòng mẫu lận. Con ướm xem cả khay chứa được mấy vòng như thế?', '60 needs 6 guide loops. How many loops of that size fill the tray?') }
            ],
            explain: q('Phần còn lại rộng bằng khoảng 3 vòng mẫu nữa nên cả khay có khoảng 4 chục (40 vỏ ốc; đếm thật là 41).', 'The rest holds about 3 more guide loops, making about 4 tens (40 shells; exact count is 41).')
          } },
          { type: 'callout', kind: 'myth', text: q('Ước lượng không phải đoán bừa. Lệch vài cái so với số đếm thật vẫn là ước lượng tốt.', 'Estimating is not wild guessing. Being a few off from the exact count is still a good estimate.') },
          { type: 'chain', title: q('Lưu ý khi ước lượng', 'Tips for good estimates'), items: [
            { text: q('Nhóm mẫu phải đủ đúng 10 vật.', 'The guide group must hold exactly 10.'), svg: chainTenRule, alt: q('Bên trái khoanh đủ 10 vật, bên phải chỉ khoanh 6 vật nên chưa đủ chục.', 'Left loop holds 10 items; right loop holds only 6, too few.') },
            { text: q('Vật to hay xếp thưa chưa chắc nhiều hơn.', 'Bigger or spaced out is not always more.'), svg: chainSameCount, alt: q('Bên trái 5 hạt to xếp thưa, bên phải 5 hạt nhỏ xếp sít, hai bên bằng nhau.', 'Left has 5 big spaced beads, right has 5 small packed beads; both are equal.') }
          ] },
          { type: 'check', question: {
            id: 'w-buttons', type: 'mcq',
            prompt: q('Cúc áo đã xếp thành hàng 10. Nói gọn là khoảng bao nhiêu chiếc?', 'The buttons are in rows of 10. Roughly how many is that?'),
            figure: { svg: figCheckButtons, alt: q('Hai hàng, mỗi hàng 10 chiếc cúc, và một hàng có 9 chiếc.', 'Two rows of 10 buttons and one row of 9.') },
            options: [
              { text: q('Khoảng 20 chiếc cúc', 'About 20 buttons'), svg: numCard(20), alt: q('Thẻ số 20.', 'Number card 20.'), feedback: q('20 mới tính hai hàng đầy. Hàng cuối gần đầy hay gần trống con?', '20 only counts the two full rows. Is the last row nearly full or nearly empty?') },
              { text: q('Khoảng 40 chiếc cúc', 'About 40 buttons'), svg: numCard(40), alt: q('Thẻ số 40.', 'Number card 40.'), feedback: q('40 chiếc thì phải có 4 hàng đầy. Con đếm lại số hàng nhé.', '40 buttons would need 4 full rows. Count the rows again.') },
              { text: q('Khoảng 30 chiếc cúc', 'About 30 buttons'), svg: numCard(30), alt: q('Thẻ số 30.', 'Number card 30.'), correct: true, feedback: q('Đúng rồi. Hàng cuối chỉ thiếu 1 chiếc là đầy, nên gần 3 chục.', 'Right. The last row is just 1 short of full, so it is close to 3 tens.') }
            ],
            explain: q('Có 29 chiếc cúc, chỉ thiếu 1 là tròn 30, nên nói khoảng 30.', 'There are 29 buttons, just 1 short of 30, so we say about 30.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: khoanh đúng 1 chục, nói số tròn chục, vật to không chắc nhiều hơn, cần chính xác thì đếm.', 'Four boxes: circle 1 ten, say a round ten, size can trick, count when exact is needed.') },
        keyPoints: [
          { text: q('Khoanh đúng 1 chục làm mẫu.', 'Circle 1 ten as a guide.'), svg: kpCircle, alt: q('Vòng khoanh 10 vật.', 'A loop of 10.') },
          { text: q('Ước lượng theo số tròn chục.', 'Estimate to a round ten.'), svg: kpTen, alt: q('Số tròn chục 20.', 'Round ten 20.') },
          { text: q('Xếp thưa chưa chắc nhiều hơn.', 'Spaced out is not more.'), svg: kpSize, alt: q('Hạt to và hạt nhỏ.', 'Big and small beads.') },
          { text: q('Cần chính xác thì phải đếm.', 'Count when exact is needed.'), svg: kpCount, alt: q('Đếm 1, 2, 3.', 'Counting 1, 2, 3.') }
        ],
        links: [
          { lesson: 'm2-add-sub-100', note: q('Ước lượng theo nhóm chục dùng đúng ý gộp 10 đơn vị thành 1 chục như khi cộng, trừ đến 100.', 'Estimating by tens uses grouping 10 ones into 1 ten, just like adding within 100.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-sample-err', type: 'mcq', kind: 'find-error',
            prompt: q('An khoanh nhóm mẫu như hình để ước lượng cả khay. An sai ở đâu?', 'An circled a guide group as shown to estimate the tray. What went wrong?'),
            figure: { svg: figP1, alt: q('Khay hạt xanh có một vòng khoanh ở bên trái chỉ chứa 6 hạt đậu.', 'A tray of green beans with a loop on the left containing only 6 beans.') },
            options: [
              { text: q('Xếp hạt chưa thẳng hàng', 'Beans are not in straight rows'), svg: optRowLine, alt: q('Hai đường thẳng song song.', 'Two straight lines.'), feedback: q('Ước lượng không bắt buộc xếp thẳng hàng. Con đếm thử trong vòng khoanh của An có mấy hạt?', 'Estimating does not need straight rows. Count how many beans are inside An\'s loop.') },
              { text: q('Nhóm mẫu mới có 6 hạt', 'The guide group has only 6'), svg: optLoopSix, alt: q('Vòng khoanh có 6 hạt.', 'A loop showing 6.'), correct: true, feedback: q('Đúng rồi. Nhóm mẫu phải có đúng 10 hạt thì mới nhắm theo từng chục được.', 'Right. The guide group must have 10 beans before you can estimate by tens.') },
              { text: q('Chưa đếm hết cả khay', 'Did not count every bean'), svg: optCountAll, alt: q('Đếm từ 1 đến 31.', 'Counting from 1 to 31.'), feedback: q('Ước lượng không cần đếm hết cả khay. Con kiểm tra lại số hạt bên trong vòng khoanh nhé.', 'Estimating does not require counting every bean. Check the number of beans inside the loop.') }
            ],
            explain: q('Vòng mẫu của An chỉ có 6 hạt, thiếu 4 hạt nữa mới đủ 1 chục làm mẫu.', 'An\'s loop only has 6 beans; it needs 4 more to make a true group of 10.') },
          {
            id: 'p-add-ten', kind: 'what-if', type: 'mcq',
            prompt: q('Khay có khoảng 30 hạt. Đổ thêm khoảng 10 hạt. Giờ khoảng mấy hạt?', 'A tray has about 30 beads. Tip in a cup of about 10. About how many now?'),
            figure: { svg: figP2, alt: q('Khay ghi khoảng 30 hạt, cốc ghi khoảng 10 hạt, mũi tên chỉ từ cốc vào khay.', 'A tray labelled about 30, a cup labelled about 10, an arrow from the cup to the tray.') },
            options: [
              { text: q('Khoảng 40 hạt', 'About 40 beads'), svg: numCard(40), alt: q('Thẻ số 40.', 'Number card 40.'), correct: true, feedback: q('Đúng rồi. 3 chục thêm 1 chục là 4 chục, nên khoảng 40 hạt.', 'Right. 3 tens and 1 more ten make 4 tens, so about 40 beads.') },
              { text: q('Khoảng 31 hạt', 'About 31 beads'), svg: numCard(31), alt: q('Thẻ số 31.', 'Number card 31.'), feedback: q('31 là chỉ thêm 1 hạt. Trong cốc có khoảng bao nhiêu hạt con?', '31 means adding just 1 bead. About how many beads are in the cup?') },
              { text: q('Vẫn khoảng 30 hạt', 'Still about 30 beads'), svg: numCard(30), alt: q('Thẻ số 30.', 'Number card 30.'), feedback: q('Đã đổ thêm cả cốc vào khay rồi. Số hạt trong khay tăng lên hay giữ nguyên?', 'A whole cup went into the tray. Does the number of beads grow or stay the same?') }
            ],
            explain: q('Thêm khoảng 1 chục thì ước lượng cũng tăng 1 chục: 30 + 10 = 40.', 'Adding about 1 ten raises the estimate by 1 ten: 30 + 10 = 40.')
          },
          { id: 'p-connect-tens', type: 'mcq', kind: 'connect',
            prompt: q('Nhìn nhóm mẫu 10 que tính. Cả bàn có khoảng bao nhiêu que?', 'Look at the 10-stick guide. About how many sticks are on the table?'),
            figure: { svg: figP3, alt: q('Trên bàn có nhiều que tính vàng và một vòng khoanh đúng 10 que tính bên trái.', 'Many yellow counting sticks on a table with a loop around 10 sticks on the left.') },
            options: [
              { text: q('Khoảng 40 que', 'About 40 sticks'), svg: numCard(40), alt: q('Thẻ số 40.', 'Number card 40.'), feedback: q('40 que thì ngoài vòng chỉ còn 3 nhóm mẫu. Con ướm lại xem phần ngoài có rộng hơn thế không?', '40 would leave only 3 groups outside the loop. Is the rest of the table bigger than that?') },
              { text: q('Khoảng 80 que', 'About 80 sticks'), svg: numCard(80), alt: q('Thẻ số 80.', 'Number card 80.'), feedback: q('80 que cần tới 8 vòng mẫu. Con so lại xem cả bàn có vừa 8 vòng như thế không?', '80 needs 8 guide loops. Could 8 loops of that size fit on the table?') },
              { text: q('Khoảng 60 que', 'About 60 sticks'), svg: numCard(60), alt: q('Thẻ số 60.', 'Number card 60.'), correct: true, feedback: q('Đúng rồi. Có 1 chục trong vòng và khoảng 5 chục ở ngoài, cả bàn khoảng 60 que.', 'Right. 1 ten in the loop and about 5 tens outside make about 60 sticks.') }
            ],
            explain: q('Gộp theo từng nhóm 1 chục: cả bàn có khoảng 6 chục, tức khoảng 60 que tính (đếm thật là 58).', 'Grouping by tens gives about 6 tens, or about 60 sticks (exact count is 58).') },
          {
            id: 'p-shelves', kind: 'compute', type: 'mcq',
            prompt: q('Ngăn trên cùng có 10 quyển sách. Cả kệ có khoảng bao nhiêu quyển?', 'The top shelf has 10 books, the others nearly the same. About how many books in all?'),
            figure: { svg: figP4, alt: q('Kệ sách có 5 ngăn, ngăn trên cùng ghi số 10.', 'A bookcase with 5 shelves; the top one is marked 10.') },
            options: [
              { text: q('Khoảng 15 quyển', 'About 15 books'), svg: numCard(15), alt: q('Thẻ số 15.', 'Number card 15.'), feedback: q('Con lấy 10 cộng 5 rồi. Mỗi ngăn có khoảng 1 chục quyển, không phải 1 quyển.', 'You did 10 plus 5. Each shelf holds about 1 ten, not 1 book.') },
              { text: q('Khoảng 50 quyển', 'About 50 books'), svg: numCard(50), alt: q('Thẻ số 50.', 'Number card 50.'), correct: true, feedback: q('Đúng rồi. 5 ngăn, mỗi ngăn khoảng 1 chục, là khoảng 5 chục quyển.', 'Right. 5 shelves with about 1 ten each make about 5 tens.') },
              { text: q('Khoảng 30 quyển', 'About 30 books'), svg: numCard(30), alt: q('Thẻ số 30.', 'Number card 30.'), feedback: q('30 quyển là 3 ngăn thôi. Con đếm lại xem kệ có mấy ngăn nhé.', '30 books is only 3 shelves. Count the shelves again.') }
            ],
            explain: q('Mỗi ngăn là một nhóm khoảng 1 chục. 5 ngăn là khoảng 5 chục, tức 50 quyển.', 'Each shelf is a group of about 1 ten. 5 shelves make about 5 tens, or 50 books.')
          }
        ]
      },
      apply: {
        intro: q('Dùng ước lượng và đếm đúng lúc trong cuộc sống quanh con.', 'Use estimating and exact counting at the right times in daily life.'),
        questions: [
          { id: 'a-exact-or-est', type: 'mcq', kind: 'real-world',
            prompt: q('Lớp phát mỗi bạn đúng 1 quyển vở mới. Con cần làm cách nào?', 'The class gives each pupil 1 new notebook. Which way should you use?'),
            figure: { svg: figA1, alt: q('Chồng vở mới bên trái và danh sách lớp bên phải, ghi mỗi bạn 1 quyển.', 'A stack of new notebooks on the left and a class list on the right: 1 book each.') },
            options: [
              { text: q('Đếm từng quyển cho đủ', 'Count each book carefully'), svg: optOneByOne, alt: q('Đếm từng quyển 1, 2, 3.', 'Counting 1, 2, 3.'), correct: true, feedback: q('Đúng rồi. Chia cho từng bạn cần số chính xác để không bạn nào bị thiếu vở.', 'Right. Sharing one per pupil needs an exact count so nobody misses out.') },
              { text: q('Ước lượng khoảng mấy chục', 'Estimate to the nearest ten'), svg: optLoopTen, alt: q('Vòng khoanh ước lượng 10.', 'A loop estimating 10.'), feedback: q('Nếu ước lượng lệch đi vài quyển thì có thể thiếu vở cho bạn. Việc này cần gì nhỉ?', 'An estimate off by a few could leave someone short. What does this job need?') },
              { text: q('Xem chồng vở cao hay thấp', 'See how tall the stack is'), svg: optTall, alt: q('Chồng vở và mũi tên chỉ chiều cao.', 'A stack of books with an arrow for its height.'), feedback: q('Chồng cao hay thấp chưa cho biết có bao nhiêu quyển. Mỗi bạn một quyển thì cần biết điều gì?', 'Tall or short does not tell how many. If each pupil gets one, what do you need to know?') }
            ],
            explain: q('Ước lượng chỉ cho số gần đúng; khi cần chia đủ cho từng người thì phải đếm chính xác.', 'Estimating gives a rough count; when every person needs one, you must count exactly.') },
          {
            id: 'a-say-about', kind: 'real-world', type: 'mcq',
            prompt: q('Việc nào chỉ cần nói khoảng mấy chục là đủ?', 'For which job is about how many tens good enough?'),
            options: [
              { text: q('Trả tiền mua quyển vở', 'Paying for a notebook'), svg: optPay, alt: q('Tờ tiền và quyển vở.', 'A banknote and a notebook.'), feedback: q('Trả thiếu hay thừa đều không ổn. Trả tiền cần số thế nào con?', 'Paying too little or too much is a problem. What kind of number do you need?') },
              { text: q('Bày bát cho cả nhà', 'Setting bowls for the family'), svg: optBowls, alt: q('Bốn cái bát.', 'Four bowls.'), feedback: q('Mỗi người cần một cái bát. Nếu thiếu một cái thì sao con?', 'Each person needs a bowl. What if one is missing?') },
              { text: q('Kể về đàn chim bay', 'Telling about a flying flock'), svg: optBirds, alt: q('Một đàn chim đang bay.', 'A flock of birds flying.'), correct: true, feedback: q('Đúng rồi. Chim bay nhanh, khó đếm từng con, nói khoảng mấy chục là đủ hiểu.', 'Right. Birds fly fast and are hard to count one by one; about how many tens is enough.') }
            ],
            explain: q('Kể chuyện thì nói khoảng được. Trả tiền, chia bát thì phải đúng từng cái.', 'Telling a story can use about. Paying and sharing bowls must be exact.')
          }
        ],
        mission: q('Con lấy một nắm hạt đậu hoặc nút áo, khoanh 1 chục để ước lượng trước rồi xếp từng hàng 10 đếm lại nhé.', 'Take a handful of beans or buttons, circle 1 ten to estimate first, then line up in tens to check.')
      },
      review: {
        cards: [
          { id: 'c-how', front: q('Làm sao ước lượng nhanh một rổ đồ vật?', 'How do you estimate a basket of items quickly?'), back: q('Khoanh 1 nhóm đúng 10 vật rồi nhắm xem có mấy nhóm như thế.', 'Circle 1 group of 10, then judge how many such groups fit.'), figure: { svg: kpCircle, alt: q('Vòng khoanh 1 chục.', 'A loop of 10.') } },
          { id: 'c-round', front: q('Kết quả ước lượng theo nhóm chục thường nói thế nào?', 'How do we say an estimate by groups of ten?'), back: q('Nói bằng số tròn chục kèm chữ khoảng, như khoảng 20, khoảng 40.', 'Use a round ten with about, such as about 20 or about 40.'), figure: { svg: kpTen, alt: q('Số tròn chục.', 'Round ten.') } },
          { id: 'c-diff', front: q('Ước lượng khác số đếm thật 1 hoặc 2 cái thì có sai không?', 'If an estimate is 1 or 2 off the exact count, is it wrong?'), back: q('Không sai. Ước lượng chỉ cần gần đúng và nhanh.', 'No. An estimate only needs to be close and quick.') },
          { id: 'c-spread', front: q('Vật to hoặc xếp thưa có chắc chắn nhiều hơn không?', 'Are bigger or spread-out items always more in number?'), back: q('Không chắc. Số lượng không đổi khi xếp thưa hay xếp sít.', 'Not always. The count stays the same whether spread out or close.'), figure: { svg: kpSize, alt: q('Hạt to và hạt nhỏ.', 'Big and small beads.') } },
          { id: 'c-when', front: q('Khi nào cần đếm chính xác thay vì ước lượng?', 'When must you count exactly instead of estimating?'), back: q('Khi cần chia đủ cho từng người hoặc biết đúng từng cái một.', 'When everyone needs an exact share or you need the exact number.'), figure: { svg: kpCount, alt: q('Đếm từng số.', 'Counting one by one.') } }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
