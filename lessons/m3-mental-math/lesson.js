/* [Claude] m3-mental-math - Tính nhẩm số tròn chục, tròn trăm, tròn nghìn (Toán 3). Yêu cầu cần đạt T3-PT-3 (Tính nhẩm).
 * Nội dung: Gemini soạn, Claude rà ("Gemini sua tieng Viet/bai-thieu-cau-de/m3-mental-math.md", ngoài repo; bản "Sửa lần 1").
 * Tham chiếu SGK: CẦN KIỂM SGK (Chủ đề Các số đến 10 000 và Các số đến 100 000, phần tính nhẩm trong Toán 3 KNTT tập hai).
 *   Chưa đối chiếu tên và số bài cụ thể (Chủ đề 10, 12, 14); không đoán số bài.
 * Nguồn ý tưởng: Illustrative Mathematics K–5 lớp 3 (tách số theo hàng, đếm theo nghìn trên tia số), tự viết lại, không chép.
 * Hình tự vẽ. Đếm được trong test (tests/m3-mental-math.test.js): <g class="th"> (thẻ "1 000"), <path class="hop"> (bước nhảy),
 * <g class="th" data-crossed="true"> (thẻ bị gạch), <rect class="frame"> (khung nhóm). Giá tiền là giá minh hoạ. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow, esc = KL.svg.esc;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', ORANGE = '#ea580c', BLUE = '#2563eb';
  var LBL = { size: 22, weight: 800, fill: INK };

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  /** numbers and signs: the same in both languages, one line */
  function num(x, y, s, size, fill) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 22) + '" font-weight="800" fill="' + (fill || INK) + '">' + esc(s) + '</text>';
  }
  /** a number line of text pieces with their own colours: [['4 ', INK], ['0', ORANGE], ...] */
  function spans(x, y, parts, size) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 22) + '" font-weight="800">' +
      parts.map(function (p) { return '<tspan fill="' + p[1] + '">' + esc(p[0]) + '</tspan>'; }).join('') + '</text>';
  }
  function opt(s, fbVi, fbEn, correct) { var o = { text: Array.isArray(s) ? q(s[0], s[1]) : q(s, s), feedback: q(fbVi, fbEn) }; if (correct) o.correct = true; return o; }
  function mcq(id, kind, pVi, pEn, options, eVi, eEn, figure) {
    var x = { id: id, type: 'mcq', kind: kind, prompt: q(pVi, pEn), options: options, explain: q(eVi, eEn) };
    if (figure) x.figure = figure;
    return x;
  }

  /* ---------- "1 000" cards ---------- */
  function oneCard(x, y, color, crossed) {
    var s = '<g class="th"' + (crossed ? ' data-crossed="true"' : '') + '><rect x="' + x + '" y="' + y + '" width="74" height="40" rx="7" fill="#fff" stroke="' + color + '" stroke-width="3"/>' +
      num(x + 37, y + 28, '1 000', 20, color) + '</g>';
    if (crossed) s += '<path d="M' + (x + 4) + ',' + (y + 4) + ' L' + (x + 70) + ',' + (y + 36) + '" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>';
    return s;
  }
  /** n cards in a grid, `cols` wide, from (x0, y0); crossed(j) marks card j */
  function cards(n, cols, x0, y0, color, crossed) {
    var s = '';
    for (var j = 0; j < n; j++) s += oneCard(x0 + (j % cols) * 76, y0 + Math.floor(j / cols) * 46, color, crossed && crossed(j));
    return s;
  }

  /* hook: 3 blue cards + 4 orange cards = ? */
  var figHook = card(cards(3, 1, 30, 14, BLUE) + num(138, 92, '+', 34) + cards(4, 2, 176, 14, ORANGE) + num(362, 92, '= ?', 30, ORANGE) +
    T(65, 176, '3 nghìn', '3 thousands', LBL) + T(249, 176, '4 nghìn', '4 thousands', LBL), 220);

  /* why 1: number line 0..8 000, blue arc 0 -> 3 000, then 4 orange hops to 7 000 */
  var figLine = (function () {
    var x0 = 30, u = 42, y = 110, s = '<line x1="' + x0 + '" y1="' + y + '" x2="' + (x0 + 8 * u + 6) + '" y2="' + y + '" stroke="' + INK + '" stroke-width="3"/>';
    for (var i = 0; i <= 8; i++) s += '<line class="tick" x1="' + (x0 + i * u) + '" y1="' + (y - 8) + '" x2="' + (x0 + i * u) + '" y2="' + (y + 8) + '" stroke="' + INK + '" stroke-width="2"/>';
    function hop(a, b, color, top) { var xa = x0 + a * u, xb = x0 + b * u; return '<path class="hop" data-from="' + a + '" data-to="' + b + '" d="M' + xa + ',' + (y - 4) + ' Q' + ((xa + xb) / 2) + ',' + top + ' ' + xb + ',' + (y - 4) + '" fill="none" stroke="' + color + '" stroke-width="4"/>'; }
    s += hop(0, 3, BLUE, 30);
    for (var k = 3; k < 7; k++) s += hop(k, k + 1, ORANGE, 70);
    s += num(x0, y + 34, '0') + num(x0 + 3 * u, y + 34, '3 000', 22, BLUE) + num(x0 + 7 * u, y + 34, '7 000', 22, ORANGE);
    s += T(200, 184, '3 nghìn + 4 nghìn = 7 nghìn', '3 thousands + 4 thousands = 7 thousands', LBL);
    return card(s, 220);
  })();

  /* why 2: 9 cards: 4 kept (top row, ringed green), 5 taken away (bottom row, crossed red) */
  var figTake = card('<rect class="ring" x="6" y="6" width="318" height="52" rx="12" fill="none" stroke="' + GREEN + '" stroke-width="4"/>' +
    cards(4, 4, 12, 12, BLUE) + cards(5, 5, 12, 74, BLUE, function () { return true; }) +
    T(200, 160, '9 nghìn − 5 nghìn = 4 nghìn', '9 thousands − 5 thousands = 4 thousands', LBL), 210);

  /* why 4: three frames of 2 cards -> 6 cards */
  var figDouble = card([10, 72, 134].map(function (y) {
      return '<rect class="frame" x="10" y="' + y + '" width="164" height="54" rx="10" fill="none" stroke="' + MUTED + '" stroke-width="2" stroke-dasharray="6 5"/>' +
        cards(2, 2, 16, y + 7, ORANGE);
    }).join('') +
    arrow(184, 108, 222, 108, MUTED) +
    '<g class="joined">' + cards(6, 2, 234, 39, ORANGE) + '</g>' +
    T(200, 236, '2 nghìn × 3 = 6 nghìn', '2 thousands × 3 = 6 thousands', LBL), 280);

  /* why 6: 4 hundreds × 5 = 20 hundreds = 2 000 (the 0 of 20 orange, the two zeros of the hundreds blue) */
  var figHundreds = card(spans(200, 50, [['4', INK], ['00', BLUE], [' × 5', INK]], 30) +
    T(200, 102, '4 trăm × 5 = 20 trăm', '4 hundreds × 5 = 20 hundreds', LBL) +
    spans(200, 180, [['= 2 ', INK], ['0', ORANGE], ['00', BLUE]], 40), 220);

  /* summary: centre idea + four rows (label, then the sum) */
  var figMap = (function () {
    var s = '<rect x="70" y="12" width="260" height="62" rx="31" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="3"/>' +
      T(200, 40, 'Tính nhẩm theo hàng', 'Mental maths by place', { size: 22, weight: 800, fill: '#9a3412' });
    var rows = [
      ['Cộng theo hàng', 'Add by place', '3 000 + 4 000 = 7 000', '3 000 + 4 000 = 7 000'],
      ['Trừ theo hàng', 'Subtract by place', '8 000 − 2 000 = 6 000', '8 000 − 2 000 = 6 000'],
      ['Nhân giữ đúng số 0', 'Keep the right zeros', '3 000 × 3 = 9 000', '3 000 × 3 = 9 000'],
      ['Chia theo hàng', 'Divide by place', '9 000 : 3 = 3 000', '9 000 ÷ 3 = 3 000']
    ];
    rows.forEach(function (r, i) {
      var y = 90 + i * 112;
      s += '<line x1="200" y1="' + (y - 16) + '" x2="200" y2="' + y + '" stroke="' + MUTED + '" stroke-width="2"/>';
      s += '<rect class="box" x="14" y="' + y + '" width="372" height="102" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2"/>';
      s += T(200, y + 26, r[0], r[1], { size: 22, weight: 800, fill: BLUE });
      s += T(200, y + 74, r[2], r[3], { size: 22, weight: 800, fill: INK });
    });
    return card(s, 90 + 4 * 112);
  })();

  /* key points (small cards) */
  var kpRead = card(num(100, 82, '4 000', 34) + arrow(160, 72, 226, 72, MUTED) + T(300, 82, '4 nghìn', '4 thousands', { size: 30, weight: 800, fill: ORANGE }), 150);
  var kpZeros = card(spans(200, 88, [['3 ', INK], ['000', BLUE], [' × 3 = 9 ', INK], ['000', BLUE]], 32), 150);
  var kpForty = card(spans(200, 88, [['400 × 5 = 2 ', INK], ['0', ORANGE], ['00', INK]], 32), 150);
  var kpDiv = card(T(200, 80, '6 000 : 3 = 2 000', '6 000 ÷ 3 = 2 000', { size: 32, weight: 800, fill: INK }), 150);

  /* practice: An's board (no mark on the wrong zero: the picture must not give the answer away) */
  var figAn = card(T(200, 36, 'An viết:', 'An writes:', { size: 22, weight: 800, fill: INK }) +
    '<rect x="30" y="74" width="340" height="110" rx="10" fill="#14532d" stroke="#854d0e" stroke-width="8"/>' +
    num(200, 141, '300 × 3 = 9 000', 30, '#fff'), 200);

  /* p-hundreds (connect): the 5 times table from the earlier lesson -> 800 × 5 here (the answer is not shown) */
  var figBridge = card('<rect x="14" y="14" width="372" height="120" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>' +
    T(200, 48, 'Bài trước: bảng nhân 5', 'Earlier: the 5 times table', { size: 22, weight: 800, fill: '#1d4ed8' }) +
    num(200, 112, '8 × 5 = 40', 28, '#1e3a8a') +
    arrow(200, 142, 200, 172, MUTED) +
    '<rect x="14" y="180" width="372" height="120" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>' +
    T(200, 214, 'Bài này: số tròn trăm', 'Now: round hundreds', { size: 22, weight: 800, fill: '#047857' }) +
    num(200, 278, '800 × 5 = ?', 28, '#065f46'), 314);

  /* apply: a pencil and an eraser with price tags; three notebooks at 6 000 */
  function tag(x, y, vi, en) { return '<rect x="' + (x - 62) + '" y="' + (y - 26) + '" width="124" height="54" rx="8" fill="#fff" stroke="' + MUTED + '" stroke-width="2"/>' + T(x, y, vi, en, { size: 20, weight: 800, fill: INK }); }
  var figShop = card(
    '<g class="pencil"><polygon points="40,90 170,90 196,104 170,118 40,118" fill="#facc15" stroke="' + INK + '" stroke-width="2"/><polygon points="170,90 196,104 170,118" fill="#fde68a" stroke="' + INK + '" stroke-width="2"/><rect x="28" y="90" width="14" height="28" fill="#f472b6" stroke="' + INK + '" stroke-width="2"/></g>' +
    '<g class="eraser"><rect x="250" y="84" width="110" height="42" rx="8" fill="#f9a8d4" stroke="' + INK + '" stroke-width="2"/><rect x="250" y="84" width="40" height="42" rx="8" fill="#93c5fd" stroke="' + INK + '" stroke-width="2"/></g>' +
    tag(112, 176, '2 000 đ', '2 000 dong') + tag(305, 176, '3 000 đ', '3 000 dong'), 220);
  var figBooks = card([0, 1, 2].map(function (i) {
    var x = 17 + i * 124;
    return '<g class="notebook"><rect x="' + x + '" y="18" width="110" height="140" rx="8" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="3"/><line x1="' + (x + 14) + '" y1="18" x2="' + (x + 14) + '" y2="158" stroke="' + BLUE + '" stroke-width="3"/></g>' +
      T(x + 55, 192, '6 000 đ', '6 000 dong', { size: 22, weight: 800, fill: INK });
  }).join(''), 230);

  /* ---------- Added 11/12/2026 (idea only from Illustrative Mathematics K–5, Grade 3 Unit 3, CC BY 4.0; words and pictures our own) ---------- */
  /* why, after the division text: 1 400 + 600, split 1 400 into 1 000 and 400, pair 400 + 600 = 1 000, then 1 000 + 1 000 = 2 000 */
  var figSplit = card(
    num(135, 42, '1 400', 24) + num(205, 42, '+', 24) + num(275, 42, '600', 24, ORANGE) +
    '<path class="branch" d="M128,50 L88,82 M142,50 L182,82" stroke="' + MUTED + '" stroke-width="3" fill="none"/>' +
    num(85, 104, '1 000', 22, BLUE) + num(185, 104, '400', 22, ORANGE) +
    '<path d="M275,50 Q290,100 262,122 M196,110 Q206,118 212,122" stroke="' + ORANGE + '" stroke-width="3" fill="none"/>' +
    '<rect class="pair" x="110" y="122" width="240" height="38" rx="10" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="3"/>' +
    num(230, 148, '400 + 600 = 1 000', 22, ORANGE) +
    num(200, 196, '1 000 + 1 000 = 2 000', 22, GREEN), 220);
  /* apply, after a-share: two shelves, 2 700 storybooks + 300 magazines, total = ? (the total is not drawn) */
  var figShelves = (function () {
    /* one book stands for 300 quyển: 9 books for 2 700, 1 book for 300 */
    function shelf(x, fill, n, color) {
      var s = '<rect x="' + x + '" y="20" width="155" height="100" rx="8" fill="' + fill + '" stroke="' + MUTED + '" stroke-width="2"/>' +
        '<line x1="' + x + '" y1="76" x2="' + (x + 155) + '" y2="76" stroke="' + MUTED + '" stroke-width="2"/>';
      for (var i = 0; i < n; i++) s += '<rect class="book" x="' + (x + 14 + i * 15) + '" y="30" width="12" height="44" rx="2" fill="' + color + '"/>';
      return s;
    }
    return card(shelf(30, '#eff6ff', 9, BLUE) + shelf(215, '#fef3c7', 1, ORANGE) +
      T(107, 152, 'Truyện: 2 700', 'Stories: 2 700', { size: 22, weight: 800, fill: INK }) +
      T(292, 152, 'Báo: 300', 'Magazines: 300', { size: 22, weight: 800, fill: INK }) +
      num(200, 80, '+', 30) + T(200, 214, 'Tổng = ?', 'Total = ?', { size: 22, weight: 800, fill: ORANGE }), 250);
  })();

  KL.registerLesson({
    id: 'm3-mental-math',
    version: 4,
    minutes: 20,
    summary: q('3 000 + 4 000 bằng bao nhiêu? Đọc số theo hàng nghìn, hàng trăm để tính nhẩm thật nhanh và đúng số chữ số 0.', 'What is 3 000 + 4 000? Read numbers as thousands or hundreds to work them out in your head, with the right zeros.'),

    terms: [
      { vi: 'tính nhẩm', en: 'mental maths', note: q('tính nhanh trong đầu mà không cần đặt tính trên giấy', 'working out an answer in your head without written columns') },
      { vi: 'số tròn chục', en: 'multiple of ten', note: q('số có chữ số hàng đơn vị là 0, như 20, 50', 'a number ending in 0, such as 20 or 50') },
      { vi: 'số tròn trăm', en: 'multiple of a hundred', note: q('số có hai chữ số cuối là 0, như 300, 800', 'a number ending in two zeros, such as 300 or 800') },
      { vi: 'số tròn nghìn', en: 'multiple of a thousand', note: q('số có ba chữ số cuối là 0, như 4 000, 7 000', 'a number ending in three zeros, such as 4 000 or 7 000') },
      { vi: 'tia số', en: 'number line', note: q('đường thẳng có vạch chia đều để biểu diễn các số', 'a straight line with evenly spaced marks showing numbers') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Cộng nhẩm, trừ nhẩm số tròn chục, tròn trăm', en: 'Adding and subtracting round tens and hundreds in your head' },
        url: 'https://www.youtube.com/watch?v=Spn28n6ca38' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Nhân nhẩm số tròn chục, giữ đúng chữ số 0', en: 'Multiplying round tens in your head, keeping the zero' },
        url: 'https://www.youtube.com/watch?v=HXLTy78XXJE' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Chia nhẩm số tròn chục, tròn trăm', en: 'Dividing round tens and hundreds in your head' },
        url: 'https://www.youtube.com/watch?v=rPq9bBqYc8Y' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Cộng, trừ nhẩm số tròn nghìn (tiếng Anh)', 'Adding and subtracting multiples of 1000 mentally'),
        url: search('mental math adding multiples of 1000 grade 3') }
    ],

    steps: {
      hook: {
        scenario: q('Con cần cộng 3 000 + 4 000 thật nhanh mà không đặt tính.', 'You want to add 3 000 + 4 000 quickly without writing columns.'),
        figure: { svg: figHook, alt: q('Bên trái 3 thẻ xanh ghi 1 000 (3 nghìn), dấu cộng, bên phải 4 thẻ cam ghi 1 000 (4 nghìn), rồi dấu bằng và dấu hỏi.', 'On the left 3 blue cards marked 1 000 (3 thousands), a plus sign, on the right 4 orange cards marked 1 000 (4 thousands), then equals and a question mark.') },
        prompt: q('Kết quả bằng bao nhiêu?', 'What is the result?'),
        options: [
          { text: q('7 000', '7 000') },
          { text: q('700', '700') },
          { text: q('70 000', '70 000') },
          { text: q('34 000', '34 000') }
        ],
        answer: 0,
        reveal: q('Kết quả là 7 000. Hai số đều tròn nghìn, con chỉ cần nhẩm 3 + 4 = 7 rồi thêm chữ nghìn: 7 nghìn, viết là 7 000.\n700 mới là 7 trăm, 70 000 là 7 chục nghìn. Còn 34 000 là ghép chữ số 3 cạnh 4, không phải cộng.', 'The answer is 7 000. Both numbers are round thousands, so add 3 + 4 = 7 and keep the thousands: 7 thousands, written 7 000.\n700 is only 7 hundreds and 70 000 is 70 thousands. 34 000 puts 3 next to 4 instead of adding.')
      },

      explore: {
        intro: q('Chọn phép tính và số nghìn. Xem bước nhảy trên **tia số** hoặc các **bó thẻ 1 000**, rồi chọn kết quả có đúng số chữ số 0.', 'Pick an operation and the thousands. Watch the jumps on the **number line** or the **1 000 cards**, then pick the answer with the right number of zeros.'),
        widget: 'm3-mental-math/place-lab',
        tasks: [
          { id: 'add', auto: true, text: q('Xem tia số, tính 2 000 + 5 000: đếm từng bước nhảy 1 000 rồi chọn kết quả.', 'On the number line, work out 2 000 + 5 000: count each jump of 1 000, then pick the answer.') },
          { id: 'mul', auto: true, text: q('Đổi sang phép nhân: 3 nhóm, mỗi nhóm 2 000. Tính 2 000 × 3.', 'Switch to multiplying: 3 groups of 2 000. Work out 2 000 × 3.') },
          { id: 'div', auto: true, text: q('Chia đều 8 000 thành 4 phần bằng nhau: tính 8 000 : 4.', 'Share 8 000 equally into 4 parts: work out 8 000 ÷ 4.') }
        ]
      },

      why: {
        blocks: [
          { type: 'chain', title: q('Cộng, trừ theo hàng nghìn', 'Adding and subtracting in thousands'), items: [
            { svg: figLine, alt: q('Tia số chia vạch từ 0 đến 8 000. Cung xanh nhảy từ 0 tới 3 000, rồi 4 bước cam, mỗi bước 1 000, tới 7 000.', 'A number line marked from 0 to 8 000. A blue arc jumps from 0 to 3 000, then 4 orange hops of 1 000 each reach 7 000.'),
              text: q('Đổi 3 000 thành 3 nghìn để cộng nhanh như 3 + 4.', 'Calling 3 000 "3 thousands" lets you add it just like 3 + 4.') },
            { svg: figTake, alt: q('9 thẻ 1 000. 5 thẻ hàng dưới bị gạch chéo đỏ, 4 thẻ còn lại ở hàng trên được khoanh xanh.', '9 cards of 1 000. The 5 in the bottom row are crossed out in red; the 4 left in the top row are ringed in green.'),
              text: q('Phép trừ cũng vậy: 9 nghìn bớt 5 nghìn còn 4 nghìn.', 'Subtraction works the same way: 9 thousands minus 5 thousands leaves 4 thousands.') }
          ] },
          { type: 'check', question: mcq('c-sub', 'compute', 'Tính nhẩm 9 000 − 5 000 bằng bao nhiêu?', 'What is 9 000 − 5 000 in your head?', [
            opt('4 000', 'Đúng! 9 nghìn trừ 5 nghìn bằng 4 nghìn, viết là 4 000.', 'Yes! 9 thousands minus 5 thousands is 4 thousands, written 4 000.', true),
            opt('400', 'Con nhẩm 9 − 5 = 4 đúng rồi nhưng thiếu một chữ số 0 ở hàng nghìn.', '9 − 5 = 4 is right, but you missed one zero in the thousands.'),
            opt('14 000', 'Đề hỏi phép trừ, không phải cộng. Con lấy 9 nghìn bớt 5 nghìn nhé.', 'This is subtraction, not addition. Take 5 thousand away from 9 thousand.')
          ], '9 nghìn trừ 5 nghìn bằng 4 nghìn, viết là 4 000.', '9 thousands minus 5 thousands equals 4 thousands, or 4 000.') },
          { type: 'chain', title: q('Nhân, chia theo hàng', 'Multiplying and dividing by place'), items: [
            { svg: figDouble, alt: q('Ba khung, mỗi khung 2 thẻ 1 000. Mũi tên gộp sang phải thành 6 thẻ 1 000.', 'Three frames, each with 2 cards of 1 000. An arrow joins them into 6 cards of 1 000 on the right.'),
              text: q('2 000 × 3 là 3 lần 2 nghìn, bằng 6 nghìn.', 'For 2 000 × 3, take 2 thousands 3 times to get 6 thousands.') },
            { svg: figHundreds, alt: q('400 × 5. 4 trăm × 5 = 20 trăm = 2 000. Chữ số 0 của 20 tô cam, hai chữ số 0 của hàng trăm tô xanh.', '400 × 5. 4 hundreds × 5 = 20 hundreds = 2 000. The 0 from 20 is orange; the two zeros of the hundreds are blue.'),
              text: q('400 × 5 ra 20 trăm, tức 2 000, thêm một số 0.', '400 × 5 makes 20 hundreds, which is 2 000: one extra zero.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Nhân 2 000 × 3 phải thêm một số 0 thành 60 000.”** Sai rồi, không phải 60 000. Số 3 không có số 0, nên tích là 6 000.', '**“2 000 × 3 adds an extra zero to make 60 000.”** Wrong, not 60 000. The number 3 has no zero, so the product is 6 000.') },
          { type: 'check', question: mcq('c-double', 'compute', 'Tính nhẩm 4 000 × 2 bằng bao nhiêu?', 'What is 4 000 × 2 in your head?', [
            opt('80 000', 'Con thêm thừa một chữ số 0 rồi. Hàng nghìn chỉ có ba chữ số 0 thôi.', 'You added one zero too many. Thousands only have three zeros.'),
            opt('8 000', 'Đúng! 4 nghìn × 2 = 8 nghìn, viết là 8 000.', 'Yes! 4 thousands × 2 = 8 thousands, written 8 000.', true),
            opt('6 000', 'Con đã cộng 4 + 2 rồi. Đây là phép nhân, con tính lại 4 × 2 nhé.', 'You added 4 + 2 by mistake. This is multiplication, so work out 4 × 2.')
          ], '4 nghìn × 2 = 8 nghìn, viết là 8 000.', '4 thousands × 2 = 8 thousands, written 8 000.') },
          { type: 'text', text: q('Chia nhẩm cũng dùng tên hàng. Ví dụ 6 000 : 3 là 6 nghìn chia 3, bằng 2 nghìn.', 'Mental division also uses place names. For example, 6 000 ÷ 3 is 6 thousands divided by 3, giving 2 thousands.') },
          /* Added 11/12/2026 (idea only from Illustrative Mathematics K–5, Grade 3 Unit 3, CC BY 4.0; words and pictures our own) */
          { type: 'figure', id: 'm3-mm-chain-split', svg: figSplit,
            alt: q('Sơ đồ tách số tính 1 400 + 600: tách 1 400 thành 1 000 và 400, gộp 400 + 600 = 1 000, rồi cộng 1 000 + 1 000 = 2 000.', 'Number-splitting diagram for 1 400 + 600: split 1 400 into 1 000 and 400, pair 400 + 600 = 1 000, then add 1 000 + 1 000 = 2 000.'),
            caption: q('Tách 1 400 thành 1 000 và 400 để gộp tròn 1 000.', 'Split 1 400 into 1 000 and 400 to make a round 1 000.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Ý giữa: Tính nhẩm theo hàng. Bốn ô: cộng 3 000 + 4 000 = 7 000; trừ 8 000 − 2 000 = 6 000; nhân 3 000 × 3 = 9 000; chia 9 000 : 3 = 3 000.', 'Centre: mental maths by place. Four boxes: add 3 000 + 4 000 = 7 000; subtract 8 000 − 2 000 = 6 000; multiply 3 000 × 3 = 9 000; divide 9 000 ÷ 3 = 3 000.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        links: [
          { lesson: 'm3-ops-10000', note: q('Ở bài cộng, trừ, nhân, chia trong phạm vi 10 000, con đã đặt tính. Với số tròn nghìn, con nhẩm luôn theo hàng nghìn.', 'In operations within 10 000 you wrote the sums in columns. With round thousands you can work in thousands in your head.') },
          { lesson: 'm3-ops-100000', note: q('Ở bài cộng, trừ trong phạm vi 100 000, con gặp số tròn chục nghìn. Cách nhẩm theo hàng vẫn dùng được.', 'In adding and subtracting within 100 000 you met round ten-thousands. Thinking by place still works.') }
        ],
        keyPoints: [
          { svg: kpRead, alt: q('4 000, mũi tên, 4 nghìn.', '4 000, an arrow, 4 thousands.'), text: q('Đọc số theo trăm, nghìn để nhẩm.', 'Read numbers in hundreds or thousands.') },
          { svg: kpZeros, alt: q('3 000 × 3 = 9 000, ba chữ số 0 tô xanh ở cả hai số.', '3 000 × 3 = 9 000, the three zeros blue in both numbers.'), text: q('Giữ đúng số chữ số 0.', 'Keep the exact number of zeros.') },
          { svg: kpForty, alt: q('400 × 5 = 2 000, chữ số 0 đầu tiên của 2 000 tô cam vì nó đến từ 20.', '400 × 5 = 2 000, the first zero of 2 000 orange because it comes from 20.'), text: q('Chú ý tích tạo thêm số 0.', 'Watch products that make a new zero.') },
          { svg: kpDiv, alt: q('6 000 : 3 = 2 000.', '6 000 ÷ 3 = 2 000.'), text: q('Chia số tròn nghìn vẫn ra nghìn.', 'Dividing round thousands keeps the place.') }
        ]
      },

      practice: {
        questions: [
          mcq('p-add', 'compute', 'Tính nhẩm 50 000 + 30 000 bằng bao nhiêu?', 'What is 50 000 + 30 000 in your head?', [
            opt('8 000', '50 000 là 5 chục nghìn, không phải 5 nghìn. Kết quả phải có bốn chữ số 0.', '50 000 is 5 ten-thousands, not 5 thousands. The answer needs four zeros.'),
            opt('80 000', 'Đúng! 5 chục nghìn cộng 3 chục nghìn bằng 8 chục nghìn.', 'Yes! 5 ten-thousands plus 3 ten-thousands is 8 ten-thousands.', true),
            opt('20 000', 'Con đã trừ 5 − 3 rồi. Đề là phép cộng, con cộng 5 chục nghìn với 3 chục nghìn.', 'You subtracted 5 − 3 by mistake. Add 5 ten-thousands and 3 ten-thousands.'),
            opt('53 000', 'Không ghép 5 và 3 thành 53. Con cộng 5 chục nghìn với 3 chục nghìn nhé.', 'Do not join 5 and 3 into 53. Add 5 ten-thousands and 3 ten-thousands.')
          ], '5 chục nghìn cộng 3 chục nghìn bằng 8 chục nghìn, viết là 80 000.', '5 ten-thousands plus 3 ten-thousands equals 8 ten-thousands, written 80 000.'),

          mcq('p-error', 'find-error', 'An nhẩm 300 × 3 = 9 000. An đã làm sai ở chỗ nào?', 'An works out 300 × 3 = 9 000 in his head. What mistake did An make?', [
            opt(['An nhân sai phép 3 × 3', 'An multiplied 3 × 3 wrongly'], '3 × 3 = 9 là đúng rồi. An chỉ viết sai số lượng chữ số 0.', '3 × 3 = 9 is right. An only wrote the wrong number of zeros.'),
            opt(['An phải làm phép cộng 300 + 3', 'An should add 300 + 3'], 'Đề là phép nhân, không phải phép cộng.', 'The problem asks to multiply, not add.'),
            opt(['An viết thừa một chữ số 0', 'An wrote one extra zero'], 'Đúng! 3 trăm × 3 = 9 trăm, tức là 900.', 'Yes! 3 hundreds × 3 = 9 hundreds, which is 900.', true),
            opt(['An tính đúng hoàn toàn', 'An is completely right'], '3 trăm nhân 3 bằng 9 trăm, tức là 900 chứ không phải 9 000.', '3 hundreds times 3 is 9 hundreds, which is 900, not 9 000.')
          ], '300 là 3 trăm, có hai chữ số 0. 3 × 3 = 9 không sinh thêm số 0, nên tích là 9 trăm, viết 900.', '300 is 3 hundreds, with two zeros. 3 × 3 = 9 makes no extra zero, so the product is 9 hundreds, or 900.',
            { svg: figAn, alt: q('Bảng đen ghi: An viết: 300 × 3 = 9 000.', 'A blackboard: An writes: 300 × 3 = 9 000.') }),

          mcq('p-whatif-div', 'what-if', 'Đang có 6 000 : 3 = 2 000. Nếu đổi 6 000 thành 60 000 thì thương mới là bao nhiêu?', 'We know 6 000 ÷ 3 = 2 000. If 6 000 becomes 60 000, what is the new quotient?', [
            opt('2 000', 'Số bị chia tăng thêm một chữ số 0 nên thương cũng tăng thêm một chữ số 0.', 'The dividend gained one zero, so the quotient also gains one zero.'),
            opt('200', '60 000 lớn hơn 6 000 nên thương phải lớn hơn 2 000, không thể bé đi.', '60 000 is larger than 6 000, so the quotient must be larger than 2 000.'),
            opt('20 000', 'Đúng! 6 chục nghìn chia 3 được 2 chục nghìn.', 'Yes! 6 ten-thousands divided by 3 is 2 ten-thousands.', true),
            opt('60 000', 'Con mới đổi 6 000 lên 60 000 mà quên chia cho 3. Con chia 60 000 cho 3 nhé.', 'You changed 6 000 to 60 000 but forgot to divide by 3. Work out 60 000 ÷ 3.')
          ], '60 000 là 6 chục nghìn. Chia cho 3 được 2 chục nghìn, viết là 20 000.', '60 000 is 6 ten-thousands. Divided by 3, it gives 2 ten-thousands, or 20 000.'),

          mcq('p-hundreds', 'connect', 'Tính nhẩm 800 × 5 bằng bao nhiêu?', 'What is 800 × 5 in your head?', [
            opt('400', '8 × 5 = 40 nên 8 trăm nhân 5 là 40 trăm. Con đổi 40 trăm ra số nhé.', '8 × 5 = 40, so 8 hundreds times 5 is 40 hundreds. Write 40 hundreds as a number.'),
            opt('4 000', 'Đúng! 8 × 5 = 40 (bảng nhân 5), nên 8 trăm × 5 = 40 trăm = 4 000.', 'Yes! 8 × 5 = 40 (the 5 times table), so 8 hundreds × 5 = 40 hundreds = 4 000.', true),
            opt('40 000', '800 là 8 trăm, không phải 8 nghìn. Con đổi lại 40 trăm xem có mấy số 0.', '800 is 8 hundreds, not 8 thousands. Check how many zeros 40 hundreds has.'),
            opt('1 300', 'Con đã cộng 8 + 5 = 13. Phải nhân 8 × 5 = 40 trăm.', 'You added 8 + 5 = 13. Multiply 8 × 5 = 40 hundreds instead.')
          ], '8 trăm × 5 = 40 trăm. Vì 10 trăm bằng 1 nghìn, 40 trăm bằng 4 000.', '8 hundreds × 5 = 40 hundreds, which equals 4 000.',
            { svg: figBridge, alt: q('Trên: bài trước, bảng nhân 5, 8 × 5 = 40. Mũi tên xuống. Dưới: bài này, 800 × 5 = ?', 'Top: earlier, the 5 times table, 8 × 5 = 40. An arrow down. Bottom: now, 800 × 5 = ?') }),

          mcq('p-why', 'explain', 'Vì sao 7 000 + 5 000 bằng 12 000 chứ không phải 1 200?', 'Why does 7 000 + 5 000 equal 12 000 instead of 1 200?', [
            opt(['Vì 7 nghìn thêm 5 nghìn là 12 nghìn', 'Because 7 + 5 is 12 in the thousands'], 'Đúng! 12 nghìn viết là 12 000, còn 1 200 chỉ là 12 trăm.', 'Yes! 12 thousands is 12 000, while 1 200 is only 12 hundreds.', true),
            opt(['Vì tổng số tròn nghìn luôn có bốn số 0', 'Because every thousand sum has four zeros'], '12 000 chỉ có ba chữ số 0 ở cuối, giống 7 000 và 5 000.', '12 000 only has three zeros at the end, just like 7 000 and 5 000.'),
            opt(['Vì 7 cộng 5 bằng 120 khi tính nhẩm', 'Because 7 plus 5 makes 120 here'], '7 + 5 = 12. Khi gắn thêm hàng nghìn thì 12 nghìn viết là 12 000.', '7 + 5 = 12. With the thousands place, 12 thousands is 12 000.')
          ], '7 nghìn + 5 nghìn = 12 nghìn. 12 nghìn viết là 12 000, còn 1 200 chỉ là 12 trăm.', '7 thousands + 5 thousands = 12 thousands (12 000), while 1 200 is only 12 hundreds.'),

          mcq('p-whatif-zero', 'what-if', 'Biết 12 000 : 4 = 3 000. Bớt một số 0 ở 12 000 thành 1 200, thương mới là mấy?', 'Given 12 000 ÷ 4 = 3 000, if 12 000 loses one zero to become 1 200, what is the new quotient?', [
            opt('3 000', 'Số bị chia giảm 10 lần từ nghìn xuống trăm, nên thương cũng giảm 10 lần.', 'The dividend became 10 times smaller, so the quotient also shrinks 10 times.'),
            opt('30', '1 200 là 12 trăm. Con chia 12 trăm cho 4 rồi viết đủ chữ số 0 nhé.', '1 200 is 12 hundreds. Divide 12 hundreds by 4 and write all the zeros.'),
            opt('300', 'Đúng! 12 trăm chia 4 bằng 3 trăm.', 'Yes! 12 hundreds divided by 4 is 3 hundreds.', true),
            opt('30 000', '1 200 nhỏ hơn 12 000 nên thương phải nhỏ hơn 3 000.', '1 200 is smaller than 12 000, so the quotient must be smaller than 3 000.')
          ], '1 200 là 12 trăm. 12 trăm chia 4 bằng 3 trăm, viết là 300.', '1 200 is 12 hundreds. 12 hundreds divided by 4 is 3 hundreds, or 300.')
        ]
      },

      apply: {
        intro: q('Đi mua đồ là lúc con hay tính nhẩm tiền. Đọc giá theo nghìn cho nhanh.', 'Shopping is when you often do money sums in your head. Read prices in thousands to be quick.'),
        questions: [
          mcq('a-shop', 'real-world', 'Con mua bút chì giá 2 000 đồng và cục tẩy giá 3 000 đồng. Con trả tất cả bao nhiêu tiền?', 'You buy a pencil for 2 000 dong and an eraser for 3 000 dong. How much do you pay in all?', [
            opt(['5 000 đồng', '5 000 dong'], 'Đúng! 2 nghìn cộng 3 nghìn bằng 5 nghìn đồng.', 'Yes! 2 thousands plus 3 thousands is 5 thousand dong.', true),
            opt(['500 đồng', '500 dong'], '500 đồng thiếu một chữ số 0 ở hàng nghìn. Con viết lại số tiền nhé.', '500 dong is missing a zero in the thousands. Write the amount again.'),
            opt(['6 000 đồng', '6 000 dong'], 'Mua hai món thì cộng giá tiền lại, không nhân 2 với 3.', 'Add the two prices together instead of multiplying 2 by 3.'),
            opt(['1 000 đồng', '1 000 dong'], 'Muốn tìm tổng số tiền phải trả, con cộng 2 000 + 3 000.', 'To find the total cost, add 2 000 + 3 000.')
          ], '2 nghìn đồng + 3 nghìn đồng = 5 nghìn đồng, tức 5 000 đồng.', '2 000 dong + 3 000 dong = 5 000 dong.',
            { svg: figShop, alt: q('Cây bút chì gắn thẻ giá 2 000 đ và cục tẩy gắn thẻ giá 3 000 đ.', 'A pencil with a 2 000 dong price tag and an eraser with a 3 000 dong price tag.'), caption: q('Giá minh hoạ.', 'Made-up prices.') }),

          mcq('a-notebooks', 'real-world', 'Mẹ mua 3 quyển vở, mỗi quyển giá 6 000 đồng. Mẹ phải trả bao nhiêu tiền?', 'Mum buys 3 notebooks at 6 000 dong each. How much does she pay?', [
            opt(['9 000 đồng', '9 000 dong'], 'Có 3 quyển cùng giá 6 000 đồng, con phải nhân 6 000 × 3, không cộng 6 + 3.', 'There are 3 notebooks at 6 000 dong each, so multiply 6 000 × 3, do not add 6 + 3.'),
            opt(['18 000 đồng', '18 000 dong'], 'Đúng! 6 nghìn × 3 = 18 nghìn đồng.', 'Yes! 6 thousands × 3 = 18 thousand dong.', true),
            opt(['1 800 đồng', '1 800 dong'], '1 800 đồng thiếu một chữ số 0. Hàng nghìn có ba chữ số 0 ở cuối nhé.', '1 800 dong is missing a zero. Thousands end with three zeros.')
          ], '6 nghìn đồng × 3 = 18 nghìn đồng, viết là 18 000 đồng.', '6 000 dong × 3 = 18 000 dong.',
            { svg: figBooks, alt: q('3 quyển vở giống nhau, dưới mỗi quyển ghi 6 000 đ.', '3 identical notebooks, each labelled 6 000 dong.'), caption: q('Giá minh hoạ.', 'Made-up prices.') }),

          mcq('a-share', 'real-world', 'Bố chia đều 12 000 đồng cho 3 anh em mua kem. Mỗi người nhận được bao nhiêu tiền?', 'Dad shares 12 000 dong equally among 3 siblings for ice cream. How much does each get?', [
            opt(['400 đồng', '400 dong'], '400 đồng thiếu một chữ số 0. Hàng nghìn có ba chữ số 0 ở cuối nhé.', '400 dong is missing a zero. Thousands end with three zeros.'),
            opt(['9 000 đồng', '9 000 dong'], 'Chia đều cho 3 người thì làm phép chia 12 000 : 3.', 'Sharing equally among 3 people means dividing: 12 000 ÷ 3.'),
            opt(['4 000 đồng', '4 000 dong'], 'Đúng! 12 nghìn đồng : 3 = 4 nghìn đồng.', 'Yes! 12 thousand dong ÷ 3 = 4 thousand dong.', true),
            opt(['36 000 đồng', '36 000 dong'], 'Chia đều thì phần mỗi người phải ít hơn 12 000 đồng.', 'Sharing equally means each person gets less than 12 000 dong.')
          ], '12 nghìn đồng : 3 = 4 nghìn đồng, viết là 4 000 đồng.', '12 000 dong ÷ 3 = 4 000 dong.'),

          /* Added 11/12/2026 (idea only from Illustrative Mathematics K–5, Grade 3 Unit 3, CC BY 4.0; words and pictures our own) */
          mcq('m3-mm-apply-way', 'real-world', 'Thư viện xếp 2 700 quyển truyện và 300 quyển báo. Cách tính nhẩm tổng nào nhanh và đúng?', 'A library shelves 2 700 storybooks and 300 magazines. Which mental way to find the total is fast and right?', [
            opt(['Gộp 700 với 300 thành tròn nghìn, ra 3 000', 'Pair 700 and 300 into a thousand: 3 000'], 'Đúng! Tách 2 700 = 2 000 + 700, gộp 700 + 300 = 1 000, nên tổng là 3 000 quyển.', 'Right! Split 2 700 into 2 000 + 700, pair 700 + 300 = 1 000, giving 3 000 books.', true),
            opt(['Đếm thêm từng quyển một từ 2 700 tới hết', 'Count on by ones from 2 700 to the end'], 'Đếm từng quyển tới 300 lần rất lâu và dễ nhầm. Gộp số tròn trăm nhanh hơn nhiều.', 'Counting 300 times by ones is slow and easy to miss. Pairing hundreds is much faster.'),
            opt(['Lấy 27 + 3 = 30 rồi viết thành 300', 'Add 27 + 3 = 30, then write 300'], '30 trăm phải có ba chữ số 0 là 3 000, viết 300 bị thiếu một số 0.', '30 hundreds needs three zeros as 3 000; writing 300 misses a zero.')
          ], 'Tách 2 700 = 2 000 + 700, gộp 700 + 300 = 1 000, rồi 2 000 + 1 000 = 3 000 quyển.', 'Split 2 700 into 2 000 and 700, pair 700 + 300 = 1 000, then add 2 000 + 1 000 = 3 000 books quickly and accurately.',
            { svg: figShelves, alt: q('Kệ trái 9 quyển, ghi Truyện 2 700 quyển; kệ phải 1 quyển, ghi Báo 300 quyển (mỗi quyển vẽ là 300 quyển). Giữa có dấu cộng, bên dưới ghi Tổng = ?.', 'Left shelf with 9 books, labelled Stories 2 700; right shelf with 1 book, labelled Magazines 300 (each drawn book stands for 300). A plus sign between them, and Total = ? below.') })
        ],
        mission: q('Khi đi chợ cùng bố mẹ, con chọn hai món có giá tròn nghìn và nhẩm tổng tiền trước khi trả.', 'When you go shopping with your parents, pick two things with round-thousand prices and work out the total in your head before paying.')
      },

      review: {
        cards: [
          { id: 'add', front: q('Mẹo cộng nhẩm 3 000 + 4 000 là gì?', 'What is the trick for 3 000 + 4 000?'),
            back: q('Đọc là 3 nghìn + 4 nghìn = 7 nghìn, viết 7 000.', 'Read it as 3 thousands + 4 thousands = 7 thousands (7 000).') },
          { id: 'sub', front: q('Tính nhẩm 9 000 − 5 000 như thế nào?', 'How do you find 9 000 − 5 000 in your head?'),
            back: q('9 nghìn trừ 5 nghìn bằng 4 nghìn, viết 4 000.', '9 thousands minus 5 thousands is 4 thousands (4 000).'),
            figure: { svg: figTake, alt: q('9 thẻ 1 000, gạch 5 thẻ, còn 4 thẻ.', '9 cards of 1 000, 5 crossed out, 4 left.') } },
          { id: 'double', front: q('4 000 × 2 bằng 8 000 hay 80 000?', 'Is 4 000 × 2 equal to 8 000 or 80 000?'),
            back: q('Bằng 8 000, vì 4 nghìn × 2 = 8 nghìn.', '8 000, because 4 thousands × 2 = 8 thousands.') },
          { id: 'forty', front: q('Vì sao 400 × 5 có tới ba chữ số 0?', 'Why does 400 × 5 have three zeros?'),
            back: q('Vì 4 × 5 = 20 có sẵn một số 0, ghép với hàng trăm thành 2 000.', 'Because 4 × 5 = 20 adds one zero to the two zeros of the hundreds, giving 2 000.'),
            figure: { svg: kpForty, alt: q('400 × 5 = 2 000.', '400 × 5 = 2 000.') } },
          { id: 'divide', front: q('Tính nhẩm 60 000 : 3 như thế nào?', 'How do you work out 60 000 ÷ 3 in your head?'),
            back: q('6 chục nghìn chia 3 bằng 2 chục nghìn, viết 20 000.', '6 ten-thousands ÷ 3 = 2 ten-thousands, written 20 000.') },
          { id: 'zeros', front: q('Lỗi hay gặp nhất khi tính nhẩm số tròn nghìn là gì?', 'What is the most common mistake with round thousands?'),
            back: q('Viết thiếu hoặc thừa một chữ số 0. Luôn đọc tên hàng để kiểm lại.', 'Writing too few or too many zeros. Always name the place to check.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m3-mental-math", {
 "figures": {
  "p-add": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"12\" width=\"352\" height=\"46\" rx=\"10\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"200\" y=\"43\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">50 000 + 30 000 = ?</text><rect x=\"6\" y=\"72\" width=\"90\" height=\"38\" rx=\"7\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"51\" y=\"99\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">10 000</text><rect x=\"100\" y=\"72\" width=\"90\" height=\"38\" rx=\"7\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"145\" y=\"99\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">10 000</text><rect x=\"6\" y=\"118\" width=\"90\" height=\"38\" rx=\"7\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"51\" y=\"145\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">10 000</text><rect x=\"100\" y=\"118\" width=\"90\" height=\"38\" rx=\"7\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"145\" y=\"145\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">10 000</text><rect x=\"53\" y=\"164\" width=\"90\" height=\"38\" rx=\"7\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"98\" y=\"191\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">10 000</text><text x=\"200\" y=\"148\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#1e293b\">+</text><rect x=\"210\" y=\"72\" width=\"90\" height=\"38\" rx=\"7\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"255\" y=\"99\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">10 000</text><rect x=\"304\" y=\"72\" width=\"90\" height=\"38\" rx=\"7\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"349\" y=\"99\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">10 000</text><rect x=\"257\" y=\"118\" width=\"90\" height=\"38\" rx=\"7\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"302\" y=\"145\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">10 000</text></svg>",
   "alt": {
    "vi": "Phép nhẩm 50 000 + 30 000 = ?",
    "en": "Mental maths 50 000 + 30 000 = ?"
   }
  },
  "p-whatif-div": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"34\" y=\"36\" width=\"332\" height=\"62\" rx=\"12\" fill=\"#fff\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><text x=\"200\" y=\"76\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#16a34a\">6 000 : 3 = 2 000</text><rect x=\"34\" y=\"120\" width=\"332\" height=\"62\" rx=\"12\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"200\" y=\"160\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">60 000 : 3 = ?</text></svg>",
   "alt": {
    "vi": "So sánh 6 000 : 3 = 2 000 với 60 000 : 3 = ?",
    "en": "Comparing 6 000 ÷ 3 = 2 000 with 60 000 ÷ 3 = ?"
   }
  },
  "p-why": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ecfdf5\"/><text x=\"200\" y=\"56\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">7 000 + 5 000</text><line x1=\"200\" y1=\"68\" x2=\"200\" y2=\"94\" stroke=\"#16a34a\" stroke-width=\"3\"/><polygon points=\"200,102 196.4,94 203.6,94\" fill=\"#16a34a\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"128\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#16a34a\">12 nghìn</text><text class=\"en\" x=\"200\" y=\"149\" text-anchor=\"middle\" font-size=\"18\" fill=\"#16a34a\">12 thousand</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"180\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">12 000 hay 1 200 ?</text><text class=\"en\" x=\"200\" y=\"205\" text-anchor=\"middle\" font-size=\"19\" fill=\"#ea580c\">12 000 or 1 200?</text></g></svg>",
   "alt": {
    "vi": "7 000 + 5 000 là 12 nghìn: 12 000 hay 1 200?",
    "en": "7 000 + 5 000 is 12 thousand: 12 000 or 1 200?"
   }
  },
  "a-share": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"132\" y=\"22\" width=\"136\" height=\"50\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"200\" y=\"54\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">12 000 đ</text><line x1=\"170\" y1=\"76\" x2=\"93.2\" y2=\"114.4\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"86,118 91.5,111.2 94.8,117.6\" fill=\"#2563eb\"/><line x1=\"200\" y1=\"76\" x2=\"200\" y2=\"110\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"200,118 196.4,110 203.6,110\" fill=\"#2563eb\"/><line x1=\"230\" y1=\"76\" x2=\"306.8\" y2=\"114.4\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"314,118 305.2,117.6 308.5,111.2\" fill=\"#2563eb\"/><circle cx=\"86\" cy=\"144\" r=\"16\" fill=\"#fde68a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"80.88\" cy=\"142\" r=\"2.2\" fill=\"#1e293b\"/><circle cx=\"91.12\" cy=\"142\" r=\"2.2\" fill=\"#1e293b\"/><path d=\"M81,149 Q86,154 91,149\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M71.6,174 Q86,158 100.4,174 Z\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"200\" cy=\"144\" r=\"16\" fill=\"#fde68a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"194.88\" cy=\"142\" r=\"2.2\" fill=\"#1e293b\"/><circle cx=\"205.12\" cy=\"142\" r=\"2.2\" fill=\"#1e293b\"/><path d=\"M195,149 Q200,154 205,149\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M185.6,174 Q200,158 214.4,174 Z\" fill=\"#16a34a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"314\" cy=\"144\" r=\"16\" fill=\"#fde68a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"308.88\" cy=\"142\" r=\"2.2\" fill=\"#1e293b\"/><circle cx=\"319.12\" cy=\"142\" r=\"2.2\" fill=\"#1e293b\"/><path d=\"M309,149 Q314,154 319,149\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M299.6,174 Q314,158 328.4,174 Z\" fill=\"#7c3aed\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"86\" y=\"204\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">?</text><text x=\"200\" y=\"204\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">?</text><text x=\"314\" y=\"204\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "12 000 đồng chia đều cho 3 bạn nhỏ",
    "en": "12 000 dong shared equally by 3 kids"
   }
  }
 },
 "optionPics": {
  "p-add": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"34\" width=\"152\" height=\"72\" rx=\"12\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"80\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">8 000</text></svg>",
    "alt": {
     "vi": "Bảng số 8 000",
     "en": "Number card 8 000"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"34\" width=\"152\" height=\"72\" rx=\"12\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"80\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">80 000</text></svg>",
    "alt": {
     "vi": "Bảng số 80 000",
     "en": "Number card 80 000"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"34\" width=\"152\" height=\"72\" rx=\"12\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"80\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">20 000</text></svg>",
    "alt": {
     "vi": "Bảng số 20 000",
     "en": "Number card 20 000"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"34\" width=\"152\" height=\"72\" rx=\"12\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"80\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">53 000</text></svg>",
    "alt": {
     "vi": "Bảng số 53 000",
     "en": "Number card 53 000"
    }
   }
  ]
 },
 "cards": {
  "add": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><text x=\"200\" y=\"48\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">3 000 + 4 000</text><line x1=\"200\" y1=\"60\" x2=\"200\" y2=\"86\" stroke=\"#64748b\" stroke-width=\"3\"/><polygon points=\"200,94 195,84 205,84\" fill=\"#64748b\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"124\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">3 nghìn + 4 nghìn = 7 nghìn</text><text class=\"en\" x=\"200\" y=\"150\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">3 thousand + 4 thousand = 7 thousand</text></g><text x=\"200\" y=\"196\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#166534\">= 7 000</text></svg>",
   "alt": {
    "vi": "Sơ đồ nhẩm 3 000 + 4 000 = 7 000",
    "en": "Mental maths 3 000 + 4 000 = 7 000"
   }
  },
  "double": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><rect x=\"26\" y=\"36\" width=\"156\" height=\"88\" rx=\"12\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><text x=\"104\" y=\"88\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">4 × 1 000</text><rect x=\"218\" y=\"36\" width=\"156\" height=\"88\" rx=\"12\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><text x=\"296\" y=\"88\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">4 × 1 000</text><text x=\"200\" y=\"178\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">4 000 × 2 = 8 000</text></svg>",
   "alt": {
    "vi": "2 nhóm 4 thẻ 1 000 bằng 8 000",
    "en": "2 groups of 4 thousand cards equal 8 000"
   }
  },
  "divide": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><rect x=\"26\" y=\"38\" width=\"104\" height=\"84\" rx=\"12\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><text x=\"78\" y=\"88\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">20 000</text><rect x=\"148\" y=\"38\" width=\"104\" height=\"84\" rx=\"12\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><text x=\"200\" y=\"88\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">20 000</text><rect x=\"270\" y=\"38\" width=\"104\" height=\"84\" rx=\"12\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><text x=\"322\" y=\"88\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">20 000</text><text x=\"200\" y=\"178\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">60 000 : 3 = 20 000</text></svg>",
   "alt": {
    "vi": "6 thẻ 10 000 chia 3 ô bằng 20 000 mỗi ô",
    "en": "6 ten-thousand cards split into 3 boxes = 20 000 each"
   }
  }
 },
 "games": [
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-zero-sort",
    "type": "classify",
    "kind": "explain",
    "prompt": {
     "vi": "Xếp mỗi phép tính nhẩm vào đúng nhóm kết quả của nó.",
     "en": "Sort each mental-maths expression into its matching result group."
    },
    "explain": {
     "vi": "Đọc tên hàng (nghìn hay chục nghìn) khi nhẩm giúp con không bao giờ viết thừa hay thiếu chữ số 0.",
     "en": "Reading the place name (thousands or ten-thousands) keeps you from dropping or adding zeros."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Kết quả 8 000",
       "en": "Equals 8 000"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Kết quả 80 000",
       "en": "Equals 80 000"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "5 000 + 3 000",
       "en": "5 000 + 3 000"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"4\" y=\"36\" width=\"192\" height=\"68\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">5 000 + 3 000</text></svg>",
      "alt": {
       "vi": "Thẻ nhẩm 5 000 + 3 000",
       "en": "Card 5 000 + 3 000"
      },
      "bucket": "b1",
      "feedback": {
       "vi": "5 nghìn cộng 3 nghìn bằng 8 nghìn, viết là 8 000 (ba chữ số 0).",
       "en": "5 thousand plus 3 thousand is 8 thousand, written 8 000."
      }
     },
     {
      "text": {
       "vi": "40 000 × 2",
       "en": "40 000 × 2"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"36\" width=\"176\" height=\"68\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">40 000 × 2</text></svg>",
      "alt": {
       "vi": "Thẻ nhẩm 40 000 × 2",
       "en": "Card 40 000 × 2"
      },
      "bucket": "b2",
      "feedback": {
       "vi": "4 chục nghìn nhân 2 bằng 8 chục nghìn, viết là 80 000.",
       "en": "4 ten-thousands times 2 is 8 ten-thousands, or 80 000."
      }
     },
     {
      "text": {
       "vi": "16 000 : 2",
       "en": "16 000 ÷ 2"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"36\" width=\"176\" height=\"68\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">16 000 : 2</text></svg>",
      "alt": {
       "vi": "Thẻ nhẩm 16 000 : 2",
       "en": "Card 16 000 ÷ 2"
      },
      "bucket": "b1",
      "feedback": {
       "vi": "16 nghìn chia 2 bằng 8 nghìn, giữ đúng ba chữ số 0 thành 8 000.",
       "en": "16 thousand divided by 2 is 8 thousand, keeping three zeros: 8 000."
      }
     },
     {
      "text": {
       "vi": "50 000 + 30 000",
       "en": "50 000 + 30 000"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"4\" y=\"36\" width=\"192\" height=\"68\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"77\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">50 000 + 30 000</text></svg>",
      "alt": {
       "vi": "Thẻ nhẩm 50 000 + 30 000",
       "en": "Card 50 000 + 30 000"
      },
      "bucket": "b2",
      "feedback": {
       "vi": "5 chục nghìn cộng 3 chục nghìn bằng 8 chục nghìn, tức 80 000.",
       "en": "5 ten-thousands plus 3 ten-thousands equals 80 000."
      }
     }
    ]
   }
  },
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-mental-order",
    "type": "order",
    "kind": "connect",
    "prompt": {
     "vi": "Tính nhẩm rồi xếp bốn thẻ tiền từ ít nhất đến nhiều nhất.",
     "en": "Calculate mentally and order the four money cards from least to most."
    },
    "explain": {
     "vi": "Nhẩm từng thẻ: 3 000 < 8 000 < 20 000 < 40 000 rồi xếp tăng dần.",
     "en": "Compute each card first: 3 000 < 8 000 < 20 000 < 40 000, then order upward."
    },
    "items": [
     {
      "text": {
       "vi": "12 000 : 4",
       "en": "12 000 ÷ 4"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"36\" width=\"168\" height=\"68\" rx=\"8\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"100\" y=\"77\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">12 000 : 4</text></svg>",
      "alt": {
       "vi": "Thẻ tiền 12 000 : 4",
       "en": "Money card 12 000 ÷ 4"
      }
     },
     {
      "text": {
       "vi": "2 000 × 4",
       "en": "2 000 × 4"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"36\" width=\"168\" height=\"68\" rx=\"8\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"100\" y=\"77\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">2 000 × 4</text></svg>",
      "alt": {
       "vi": "Thẻ tiền 2 000 × 4",
       "en": "Money card 2 000 × 4"
      }
     },
     {
      "text": {
       "vi": "60 000 : 3",
       "en": "60 000 ÷ 3"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"36\" width=\"168\" height=\"68\" rx=\"8\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"100\" y=\"77\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">60 000 : 3</text></svg>",
      "alt": {
       "vi": "Thẻ tiền 60 000 : 3",
       "en": "Money card 60 000 ÷ 3"
      }
     },
     {
      "text": {
       "vi": "20 000 × 2",
       "en": "20 000 × 2"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"36\" width=\"168\" height=\"68\" rx=\"8\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"100\" y=\"77\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">20 000 × 2</text></svg>",
      "alt": {
       "vi": "Thẻ tiền 20 000 × 2",
       "en": "Money card 20 000 × 2"
      }
     }
    ],
    "wrongFeedback": {
     "vi": "12 nghìn chia 4 bằng 3 nghìn (3 000), là giá trị bé nhất.",
     "en": "12 thousand divided by 4 is 3 000, the smallest value."
    }
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "find-error",
  "prompt": {
   "vi": "Lan tính nhẩm 5 000 × 2 = 1 000. Con chỉ ra chỗ sai và tính lại giúp Lan.",
   "en": "Lan computes 5 000 × 2 = 1 000 in her head. Show her mistake and help her fix it."
  },
  "points": [
   {
    "vi": "5 nghìn nhân 2 bằng 10 nghìn, tức 10 000.",
    "en": "5 thousand times 2 equals 10 thousand, which is 10 000."
   },
   {
    "vi": "Lan quên rằng số 10 đã có sẵn một chữ số 0 rồi thêm 000.",
    "en": "Lan forgot that 10 already has one zero before adding 000."
   }
  ],
  "model": {
   "vi": "Lan tính sai. 5 nghìn nhân 2 bằng 10 nghìn. Viết 10 rồi thêm ba chữ số 0 được 10 000.",
   "en": "Lan is wrong because 5 thousand times 2 is 10 thousand. Write 10 and add three zeros for thousands to get 10 000, not 1 000."
  },
  "explain": {
   "vi": "Khi kết quả phép nhân cơ bản có tận cùng là 0, con vẫn phải viết đủ các chữ số 0 của hàng nghìn.",
   "en": "Even when the basic product ends in 0, still keep all the zeros of the thousand place."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><rect x=\"16\" y=\"52\" width=\"320\" height=\"114\" rx=\"14\" fill=\"#fff\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"176\" y=\"118\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#dc2626\">5 000 × 2 = 1 000 ?</text><circle cx=\"364\" cy=\"62\" r=\"22\" fill=\"#ea580c\"/><text x=\"364\" y=\"70\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Bài tính sai của Lan 5 000 × 2 = 1 000 ?",
    "en": "Lan wrong maths 5 000 × 2 = 1 000 ?"
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
