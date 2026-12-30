/* [Claude] m7-algebraic-expressions - Lập biểu thức đại số từ lời văn và tình huống
 * (Toán 7 tập hai, Chương VII Bài 24 "Biểu thức đại số", Kết nối tri thức; SGK pages 22–24, pdf 23–25, only for scope and terms:
 * dùng chữ thay cho số, biến, quy ước viết gọn 2a, ab, xy, viết biểu thức từ tình huống).
 * m7-polynomial already teaches biểu thức số / biểu thức đại số and the value of an expression; this small lesson is the
 * other half of Bài 24: turning words, prices and shapes into an expression, and testing it with a few numbers.
 * Prices and situations are the author's own (illustrative).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m7-algebraic-expressions/expr-lab'].model;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', PURPLE = '#6d28d9', ORANGE = '#c2410c';
  var AMBER = '#92400e', LEAF = '#166534';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function F(x, y, s, size, fill, anchor) { return T(x, y, s, s, { size: size || 22, weight: 800, fill: fill || INK, anchor: anchor || 'middle' }); }
  function L(x, y, vi, en, size, fill, anchor) { return T(x, y, vi, en, { size: size || 20, weight: 800, fill: fill || INK, anchor: anchor || 'middle' }); }
  function box(x, y, w, h, stroke, fill, dash) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + (fill || '#fff') + '" stroke="' + stroke + '" stroke-width="3"' + (dash ? ' stroke-dasharray="7 5"' : '') + '/>';
  }
  function tick(x, y, k) { k = k || 1; return '<path d="M' + x + ',' + y + ' l' + 12 * k + ',' + 14 * k + ' l' + 24 * k + ',-' + 30 * k + '" fill="none" stroke="' + GREEN + '" stroke-width="' + 6 * k + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, k) { k = k || 1; var d = 26 * k; return '<path d="M' + x + ',' + y + ' l' + d + ',' + d + ' M' + (x + d) + ',' + y + ' l-' + d + ',' + d + '" stroke="' + RED + '" stroke-width="' + 6 * k + '" stroke-linecap="round"/>'; }
  function ticket(x, y, kind) {
    return '<rect class="ticket ' + kind + '" x="' + x + '" y="' + y + '" width="46" height="32" rx="6" fill="' + (kind === 'adult' ? '#fde68a' : '#bbf7d0') + '" stroke="' + (kind === 'adult' ? '#b45309' : '#15803d') + '" stroke-width="2.5"/>';
  }
  var money = M.money;

  /* ---------- hook: 2 adult + 1 child ticket, and Tuan's 80 000(x + y) ---------- */
  var picHook = (function () {
    var s = '', i;
    s += box(14, 16, 180, 120, '#b45309', '#fffbeb') + box(206, 16, 180, 120, '#15803d', '#f0fdf4');
    s += L(104, 44, 'Người lớn', 'Adult', 20, AMBER) + F(104, 120, '55 000 đ', 22, AMBER);
    s += L(296, 44, 'Trẻ em', 'Child', 20, LEAF) + F(296, 120, '25 000 đ', 22, LEAF);
    for (i = 0; i < 2; i++) s += ticket(54 + i * 52, 160, 'adult');
    s += ticket(272, 160, 'child');
    s += F(104, 222, 'x = 2', 22, AMBER) + F(296, 222, 'y = 1', 22, LEAF);
    s += F(200, 270, 'Tuấn: 80 000(x + y) ?', 24, RED);
    return card(s, 296);
  })();

  /* ---------- chain A: prices and counts ---------- */
  var picPerTicket = (function () {
    var s = '', i;
    for (i = 0; i < 3; i++) s += ticket(30 + i * 54, 30, 'adult');
    s += F(260, 54, '55 000 · 3', 24, AMBER);
    s += L(110, 118, 'x vé người lớn', 'x adult tickets', 20, MUTED) + arrow(210, 112, 250, 112, MUTED, 3) + F(320, 120, '55 000 · x', 24, AMBER);
    s += F(200, 192, '= 55 000x', 32, GREEN);
    return card(s + L(200, 230, 'không viết dấu nhân giữa số và chữ', 'no × sign between a number and a letter', 18, MUTED), 260);
  })();
  var picSum = (function () {
    var s = F(200, 40, '55 000x + 25 000y', 28, GREEN) + tick(338, 18, 0.6);
    s += F(200, 86, '80 000(x + y)', 26, RED) + cross(300, 66, 0.7);
    s += F(200, 130, 'x = 2, y = 1', 22, PURPLE);
    s += box(14, 148, 180, 74, GREEN, '#f0fdf4') + box(206, 148, 180, 74, RED, '#fef2f2');
    s += F(104, 180, '110 000 + 25 000', 18, INK) + F(104, 208, '= 135 000', 20, GREEN);
    s += F(296, 180, '80 000 · 3', 18, INK) + F(296, 208, '= 240 000', 20, RED);
    return card(s + L(200, 254, 'mỗi loại vé nhân với giá của nó', 'each kind times its own price', 20, MUTED), 284);
  })();
  var picShort = (function () {
    var rows = [['2 · a', '2a'], ['a · b', 'ab'], ['1 · x · y', 'xy'], ['(−1) · a · b', '−ab']], s = '';
    rows.forEach(function (r, i) {
      var y = 46 + i * 48;
      s += F(130, y, r[0], 24, MUTED) + arrow(200, y - 8, 240, y - 8, MUTED, 3) + F(300, y, r[1], 26, BLUE);
    });
    return card(s + L(200, 238, 'viết gọn: bỏ dấu nhân và thừa số 1', 'shorthand: drop × and the factor 1', 18, MUTED), 264);
  })();

  /* ---------- chain B: read the words in order ---------- */
  var picTree = (function () {
    var s = box(14, 20, 372, 56, PURPLE, '#faf5ff') + L(200, 46, 'tổng của x và lập phương của y', 'the sum of x and the cube of y', 20, PURPLE);
    s += box(24, 100, 214, 60, BLUE, '#eff6ff') + L(131, 126, 'lập phương của y', 'the cube of y', 20, BLUE) + F(326, 142, 'y³', 32, BLUE);
    s += arrow(248, 130, 294, 130, MUTED, 3);
    s += F(200, 210, 'x + y³', 34, GREEN);
    return card(s + L(200, 248, 'tìm phần nhỏ trước, ghép sau', 'find the small part first, then join', 18, MUTED), 276);
  })();
  var picCubeTest = (function () {
    var s = F(200, 36, 'x = 2, y = 2', 24, PURPLE);
    s += box(14, 56, 180, 110, GREEN, '#f0fdf4') + box(206, 56, 180, 110, RED, '#fef2f2');
    s += F(104, 96, 'x + y³', 24, GREEN) + F(104, 140, '2 + 8 = 10', 22, GREEN);
    s += F(296, 96, '(x + y)³', 24, RED) + F(296, 140, '4³ = 64', 22, RED);
    return card(s + L(200, 200, 'ngoặc làm đổi hẳn kết quả', 'brackets change the result', 20, MUTED), 228);
  })();
  var picHalf = (function () {
    var s = L(200, 36, 'nửa tổng của a và b', 'half the sum of a and b', 22, PURPLE);
    s += F(110, 104, '(a + b) : 2', 26, GREEN) + F(290, 104, 'a + b : 2', 26, RED);
    s += F(200, 150, 'a = 4, b = 6', 22, PURPLE);
    s += F(110, 196, '10 : 2 = 5', 22, GREEN) + F(290, 196, '4 + 3 = 7', 22, RED) + tick(80, 214, 0.6) + cross(276, 210, 0.6);
    return card(s + L(200, 262, 'tổng phải nằm trong ngoặc', 'the sum goes in brackets', 20, MUTED), 290);
  })();

  /* ---------- chain C: shapes ---------- */
  var picPerim = (function () {
    var s = '<rect x="90" y="40" width="220" height="110" fill="#dcfce7" stroke="' + ORANGE + '" stroke-width="6"/>';
    s += F(200, 30, 'a', 24, ORANGE) + F(200, 180, 'a', 24, ORANGE) + F(74, 104, 'b', 24, ORANGE, 'end') + F(326, 104, 'b', 24, ORANGE, 'start');
    s += F(200, 104, 'ab', 24, MUTED);
    s += F(200, 226, 'a + b + a + b = 2(a + b)', 24, GREEN);
    return card(s + L(200, 262, 'chu vi: đi một vòng; ab là diện tích', 'perimeter: walk round; ab is the area', 18, MUTED), 290);
  })();
  var picPerimX = (function () {
    var u = 24, s = '<rect x="80" y="40" width="' + 4 * u * 2 + '" height="' + 4 * u + '" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="5"/>';
    s += F(80 + 4 * u, 30, '2x', 24, BLUE) + F(66, 40 + 2 * u + 8, 'x', 24, BLUE, 'end');
    s += F(200, 184, '2(x + 2x) = 6x', 28, GREEN);
    return card(s + L(200, 222, 'dài gấp đôi rộng', 'length is twice the width', 20, MUTED), 250);
  })();

  /* ---------- question figures ---------- */
  var figBus = (function () {
    var s = box(14, 16, 180, 110, '#b45309', '#fffbeb') + box(206, 16, 180, 110, '#15803d', '#f0fdf4');
    s += L(104, 46, 'Người lớn', 'Adult', 20, AMBER) + F(104, 104, '7 000 đ', 22, AMBER);
    s += L(296, 46, 'Học sinh', 'Student', 20, LEAF) + F(296, 104, '3 000 đ', 22, LEAF);
    s += F(104, 162, '× m', 24, INK) + F(296, 162, '× n', 24, INK);
    return card(s, 188);
  })();
  var figFence = (function () {
    var s = '<rect x="20" y="50" width="360" height="14" fill="#94a3b8"/>' + L(200, 26, 'bức tường', 'wall', 18, MUTED);
    s += '<rect x="80" y="64" width="240" height="100" fill="#dcfce7" stroke="none"/>';
    s += '<path d="M80,64 L80,164 L320,164 L320,64" fill="none" stroke="' + ORANGE + '" stroke-width="6"/>';
    s += F(200, 194, 'x + 4', 24, ORANGE) + F(66, 122, 'x', 24, ORANGE, 'end') + F(334, 122, 'x', 24, ORANGE, 'start');
    return card(s + L(200, 230, 'rào ba cạnh, cạnh dài sát tường', 'fence on three sides, one long side on the wall', 18, MUTED), 262);
  })();


  /* ---------- Added 10/12/2026 (idea only from Illustrative Mathematics 6–8, grade 7 unit 6, CC BY 4.0; words and pictures our own) ---------- */
  function cellR(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>'; }
  function brace(x1, x2, y, up) { var d = up ? -10 : 10; return '<path d="M' + x1 + ',' + y + ' l0,' + d + ' L' + x2 + ',' + (y + d) + ' l0,' + (-d) + ' M' + ((x1 + x2) / 2) + ',' + (y + d) + ' l0,' + d + '" fill="none" stroke="' + MUTED + '" stroke-width="2.5"/>'; }
  /* practice what-if: "3 more" vs "3 times" as tape diagrams */
  var picWalkTimes = (function () {
    var s = L(30, 20, 'Thêm 3 km', '3 km more', 18, ORANGE, 'start');
    s += cellR(30, 44, 150, 42, '#dbeafe', BLUE) + F(105, 72, '12t', 20, BLUE) + cellR(180, 44, 52, 42, '#ffedd5', ORANGE) + F(206, 72, '3', 20, ORANGE) + F(315, 72, '12t + 3', 20, INK);
    s += L(30, 108, 'Gấp 3 lần', '3 times', 18, GREEN, 'start');
    [30, 126, 222].forEach(function (x) { s += cellR(x, 132, 96, 42, '#dcfce7', GREEN) + F(x + 48, 160, '12t', 20, GREEN); });
    s += brace(30, 318, 182, false) + F(174, 222, '?', 22, RED);
    return card(s, 232);
  })();
  /* practice find-error: two pen boxes, each x blue + 3 red */
  var picPenBoxes = (function () {
    var s = '';
    [24, 212].forEach(function (x, i) {
      s += L(x + 82, 34, 'Hộp ' + (i + 1), 'Box ' + (i + 1), 18, '#2563eb');
      s += cellR(x, 64, 104, 64, '#dbeafe', '#2563eb') + cellR(x + 104, 64, 60, 64, '#fee2e2', '#2563eb') + F(x + 52, 104, 'x', 22, BLUE) + F(x + 134, 104, '3', 22, RED);
    });
    return card(s + F(200, 176, '2x + 3 ?', 22, RED), 220);
  })();
  /* apply: 3 notebooks at p plus 1 ruler at 6 */
  var picNotebooks = (function () {
    var s = L(158, 30, '3 quyển vở', '3 notebooks', 18, BLUE) + L(332, 30, '1 thước', '1 ruler', 18, ORANGE);
    [26, 114, 202].forEach(function (x) { s += cellR(x, 66, 88, 54, '#dbeafe', BLUE) + F(x + 44, 101, 'p', 22, '#1d4ed8'); });
    s += cellR(290, 66, 84, 54, '#ffedd5', ORANGE) + F(332, 101, '6', 22, ORANGE);
    s += brace(26, 374, 128, false) + L(200, 182, '? nghìn đồng', '? thousand dong', 18, RED);
    return card(s, 220);
  })();
  /* apply: same garden as a-fence, drawn at x = 3 m (37 px/m), gate 2 m = 74 px in the middle of the bottom side */
  var picGate = (function () {
    var s = '<rect x="70" y="38" width="259" height="10" fill="#64748b"/>' + L(62, 30, 'Tường', 'Wall', 18, MUTED, 'end');
    s += '<rect x="70" y="48" width="259" height="111" fill="#dcfce7"/>';
    s += '<path d="M70,48 L70,159 L163,159 M237,159 L329,159 L329,48" fill="none" stroke="' + GREEN + '" stroke-width="6"/>';
    s += '<line x1="163" y1="159" x2="237" y2="159" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="6 5"/>';
    s += L(200, 124, 'Cổng 2 m', 'Gate 2 m', 18, ORANGE);
    s += F(56, 110, 'x', 20, GREEN, 'end') + F(344, 110, 'x', 20, GREEN, 'start');
    s += brace(70, 329, 170, false) + F(200, 208, 'x + 4', 20, GREEN);
    return card(s, 220);
  })();

  /* ---------- summary map ---------- */
  var figMap = (function () {
    function cell(x, y, stroke, title, l1, l2) {
      return box(x, y, 184, 150, stroke, '#fff') + L(x + 92, y + 32, title[0], title[1], 20, stroke) + F(x + 92, y + 96, l1, 20, INK) + F(x + 92, y + 132, l2, 20, stroke);
    }
    var s = '<svg viewBox="0 0 400 480" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="480" rx="16" fill="#f8fafc"/>';
    s += box(60, 14, 280, 70, PURPLE, '#faf5ff') + L(200, 44, 'chữ thay cho số', 'letters for numbers', 22, PURPLE);
    s += '<path d="M150,84 L104,160 M250,84 L296,160 M170,84 L104,318 M230,84 L296,318" stroke="#a78bfa" stroke-width="3" fill="none"/>';
    s += cell(10, 160, ORANGE, ['Giá × số lượng', 'Price × count'], '55 000x', '+ 25 000y');
    s += cell(206, 160, BLUE, ['Đọc lời', 'Read the words'], 'x + y³', '≠ (x + y)³');
    s += cell(10, 318, GREEN, ['Hình vẽ', 'Shapes'], 'a + b + a + b', '= 2(a + b)');
    s += cell(206, 318, RED, ['Thử bằng số', 'Test with numbers'], 'x = 2, y = 1', '135 000');
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'm7-algebraic-expressions',
    version: 3,
    minutes: 25,
    summary: q('Giá vé, chu vi, một câu lời văn đều viết được thành biểu thức có chữ. Con học cách đọc lời theo thứ tự và thử lại bằng vài con số.',
      'Ticket prices, a perimeter or a sentence can all become an expression with letters. Read the words in order, then test with a few numbers.'),

    terms: [
      { vi: 'biểu thức đại số', en: 'algebraic expression', note: q('biểu thức có thể chứa cả số và chữ', 'an expression that may contain numbers and letters') },
      { vi: 'biến', en: 'variable', note: q('chữ đứng thay cho một số chưa biết hoặc thay đổi được', 'a letter standing for a number that is unknown or can change') },
      { vi: 'bình phương, lập phương', en: 'square, cube', note: q('y² = y · y; y³ = y · y · y', 'y² = y · y; y³ = y · y · y') },
      { vi: 'tổng, hiệu, tích, thương', en: 'sum, difference, product, quotient', note: q('kết quả của cộng, trừ, nhân, chia', 'the results of adding, subtracting, multiplying, dividing') },
      { vi: 'nửa tổng', en: 'half the sum', note: q('(a + b) : 2, tổng phải trong ngoặc', '(a + b) : 2, with the sum in brackets') },
      { vi: 'chu vi', en: 'perimeter', note: q('độ dài một vòng quanh hình', 'the length all the way round a shape') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Lập biểu thức từ tình huống và tính giá trị', en: 'Writing an expression from a situation and evaluating it' },
        url: 'https://www.youtube.com/watch?v=7qs98v-TxSs' },
      { kind: 'video', lang: 'vi', source: 'VioEdu TV', verified: '2026-12-16',
        title: { vi: 'Hoạt hình: biến số và biểu thức đại số', en: 'Cartoon: variables and algebraic expressions' },
        url: 'https://www.youtube.com/watch?v=noO405rnR50' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Biểu thức số khác biểu thức đại số thế nào', en: 'Number expressions versus algebraic expressions' },
        url: 'https://www.youtube.com/watch?v=577CG4IdmnQ' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Viết biểu thức từ lời văn (tiếng Anh)', 'Writing expressions from words (English)'),
        url: search('writing algebraic expressions from words') }
    ],

    steps: {
      hook: {
        scenario: q('Mẹ mua vé sở thú cho x người lớn và y trẻ em. Vé người lớn 55 000 đồng, vé trẻ em 25 000 đồng. Tuấn viết số tiền là 80 000(x + y).',
          'Mum buys zoo tickets for x adults and y children. An adult ticket is 55,000 dong and a child ticket 25,000 dong. Tuan writes the cost as 80,000(x + y).'),
        figure: { svg: picHook, alt: q('Hai bảng giá: người lớn 55 000 đồng, trẻ em 25 000 đồng. Dưới là 2 vé vàng (x = 2) và 1 vé xanh (y = 1). Dòng đỏ: Tuấn viết 80 000(x + y).',
          'Two price boards: adult 55,000 dong, child 25,000 dong. Below, 2 yellow tickets (x = 2) and 1 green ticket (y = 1). Red line: Tuan writes 80,000(x + y).') },
        prompt: q('Biểu thức của Tuấn có đúng không?', 'Is Tuan\'s expression right?'),
        options: [
          { text: q('Sai, mỗi loại vé nhân với giá của nó', 'No, each kind of ticket has its own price') },
          { text: q('Đúng, vì 55 000 + 25 000 = 80 000', 'Yes, since 55,000 + 25,000 = 80,000') },
          { text: q('Chỉ đúng khi mua mỗi loại một vé', 'Only when buying one of each') }
        ],
        answer: 0,
        reveal: q('Tuấn sai. Với 2 người lớn và 1 trẻ em, mẹ trả 55 000 · 2 + 25 000 = 135 000 đồng, còn 80 000 · 3 = 240 000 đồng.\nBiểu thức đúng là 55 000x + 25 000y: mỗi loại vé nhân với giá riêng rồi mới cộng.',
          'Tuan is wrong. For 2 adults and 1 child Mum pays 55,000 · 2 + 25,000 = 135,000 dong, but 80,000 · 3 = 240,000.\nThe right expression is 55,000x + 25,000y: each kind times its own price, then add.')
      },

      explore: {
        intro: q('Mỗi tình huống, con **chọn trước** một biểu thức. Rồi bấm **+** và **−** để đổi các số. Máy tính thẳng từ tình huống và từ biểu thức của con, hai số phải khớp với mọi lựa chọn.',
          'In each situation, **choose** an expression first. Then press **+** and **−** to change the numbers. The widget works out the situation and your expression; they must agree every time.'),
        widget: 'm7-algebraic-expressions/expr-lab',
        tasks: [
          { id: 'perim', auto: true, text: q('Hàng rào: tìm biểu thức khớp với số mét đếm được ở hai cỡ vườn khác nhau.', 'Fence: find the expression that matches the counted metres for two garden sizes.') },
          { id: 'trap', auto: true, text: q('Vé sở thú: chọn 80 000(x + y) và tìm một lần mua mà nó tính sai tiền.', 'Zoo tickets: choose 80,000(x + y) and find a purchase where it gets the cost wrong.') },
          { id: 'tickets', auto: true, text: q('Vé sở thú: tìm biểu thức đúng, thử với hai cách mua khác nhau.', 'Zoo tickets: find the right expression and test two different purchases.') },
          { id: 'words', auto: true, text: q('Lời văn: biểu thức nào là “bình phương của tổng x và y”? Thử hai cặp số.', 'Words: which is “the square of the sum of x and y”? Test two pairs of numbers.') }
        ]
      },

      why: {
        blocks: [
          { type: 'chain', title: q('Giá tiền và số lượng', 'Price and how many'), items: [
            { svg: picPerTicket, alt: q('3 vé vàng cạnh 55 000 · 3; x vé người lớn thành 55 000 · x, viết gọn 55 000x.', '3 yellow tickets next to 55,000 · 3; x adult tickets give 55,000 · x, written 55,000x.'),
              text: q('3 vé thì 55 000 · 3. Chưa biết số vé thì gọi là x: 55 000x.', '3 tickets cost 55,000 · 3. With an unknown number x of tickets: 55,000x.') },
            { svg: picSum, alt: q('55 000x + 25 000y có dấu tích, 80 000(x + y) bị gạch. Với x = 2, y = 1: 135 000 so với 240 000.', '55,000x + 25,000y ticked, 80,000(x + y) crossed out. At x = 2, y = 1: 135,000 against 240,000.'),
              text: q('Mỗi loại vé một giá, nên cộng hai phần: 55 000x + 25 000y.', 'Each kind has its own price, so add two parts: 55,000x + 25,000y.') },
            { svg: picShort, alt: q('Bốn dòng viết gọn: 2 · a thành 2a, a · b thành ab, 1 · x · y thành xy, (−1) · a · b thành −ab.', 'Four shorthand lines: 2 · a becomes 2a, a · b becomes ab, 1 · x · y becomes xy, (−1) · a · b becomes −ab.'),
              text: q('Giữa số và chữ, giữa hai chữ, ta bỏ dấu nhân. Thừa số 1 cũng không viết.', 'Between a number and a letter, or two letters, drop the × sign. A factor 1 is not written.') }
          ] },
          { type: 'check', question: { id: 'c-tickets', type: 'mcq',
            prompt: q('Vé xe buýt: người lớn 7 000 đồng, học sinh 3 000 đồng. Biểu thức nào là tiền vé cho m người lớn và n học sinh?', 'Bus fares: adult 7,000 dong, student 3,000 dong. Which expression is the fare for m adults and n students?'),
            figure: { svg: figBus, alt: q('Hai bảng giá: người lớn 7 000 đồng nhân m, học sinh 3 000 đồng nhân n.', 'Two price boards: adult 7,000 dong times m, student 3,000 dong times n.') },
            options: [
              { text: q('7 000m + 3 000n', '7,000m + 3,000n'), correct: true, feedback: q('Đúng. Tiền người lớn 7 000m, tiền học sinh 3 000n, cộng lại.', 'Right. Adults cost 7,000m, students 3,000n; add them.') },
              { text: q('10 000(m + n)', '10,000(m + n)'), feedback: q('Con cộng hai giá rồi nhân cả số người. Thử m = 1, n = 0: phải trả 7 000, không phải 10 000.', 'You added the prices and multiplied by everyone. Try m = 1, n = 0: the fare is 7,000, not 10,000.') },
              { text: q('7 000n + 3 000m', '7,000n + 3,000m'), feedback: q('Con ghép nhầm giá: m người lớn mới đi với 7 000 đồng.', 'You swapped the prices: the m adults go with 7,000.') },
              { text: q('10 000mn', '10,000mn'), feedback: q('Con nhân hai số người với nhau. Tiền hai nhóm phải cộng lại.', 'You multiplied the two head counts. The two costs are added.') }
            ],
            explain: q('Mỗi nhóm: giá một vé × số vé. Các nhóm khác giá thì cộng riêng từng phần.', 'Each group: price of one ticket × number of tickets. Groups with different prices are added part by part.') } },
          { type: 'chain', title: q('Đọc lời văn theo thứ tự', 'Reading the words in order'), items: [
            { svg: picTree, alt: q('Cụm “tổng của x và lập phương của y”: phần nhỏ “lập phương của y” thành y³, rồi ghép thành x + y³.', 'The phrase “the sum of x and the cube of y”: the small part “the cube of y” becomes y³, then the whole is x + y³.'),
              text: q('Tìm phần nhỏ trước: lập phương của y là y³. Rồi ghép: tổng của x và y³ là x + y³.', 'Find the small part first: the cube of y is y³. Then join: the sum of x and y³ is x + y³.') },
            { svg: picCubeTest, alt: q('Với x = 2, y = 2: x + y³ = 2 + 8 = 10, còn (x + y)³ = 64.', 'At x = 2, y = 2: x + y³ = 2 + 8 = 10, but (x + y)³ = 64.'),
              text: q('Đặt ngoặc sai là ra biểu thức khác: thử x = 2, y = 2 được 10 và 64.', 'Misplaced brackets give a different expression: at x = 2, y = 2 you get 10 and 64.') },
            { svg: picHalf, alt: q('Nửa tổng của a và b: (a + b) : 2 đúng, a + b : 2 sai. Với a = 4, b = 6: 5 và 7.', 'Half the sum of a and b: (a + b) ÷ 2 right, a + b ÷ 2 wrong. At a = 4, b = 6: 5 and 7.'),
              text: q('“Nửa tổng” là chia cả tổng, nên tổng phải nằm trong ngoặc: (a + b) : 2.', '“Half the sum” halves the whole sum, so the sum needs brackets: (a + b) : 2.') }
          ] },
          { type: 'check', question: { id: 'c-words', type: 'mcq',
            prompt: q('Biểu thức nào biểu thị “hiệu của a và bình phương của b”?', 'Which expression means “the difference of a and the square of b”?'),
            options: [
              { text: q('a − b²', 'a − b²'), correct: true, feedback: q('Đúng. Bình phương của b là b², rồi lấy a trừ đi b².', 'Right. The square of b is b², then take it away from a.') },
              { text: q('(a − b)²', '(a − b)²'), feedback: q('Con bình phương cả hiệu. Đề chỉ bình phương b.', 'You squared the whole difference. Only b is squared.') },
              { text: q('a² − b', 'a² − b'), feedback: q('Con bình phương nhầm a. Đề nói bình phương của b.', 'You squared a. It says the square of b.') },
              { text: q('a − 2b', 'a − 2b'), feedback: q('Bình phương không phải nhân 2: b² = b · b. Thử b = 3: 9 khác 6.', 'Squaring is not doubling: b² = b · b. Try b = 3: 9, not 6.') }
            ],
            explain: q('Tìm phần nhỏ trước (b²), rồi mới ghép theo từ ngoài cùng (hiệu): a − b².', 'Find the small part first (b²), then join with the outer word (difference): a − b².') } },
          { type: 'chain', title: q('Từ hình vẽ đến biểu thức', 'From a shape to an expression'), items: [
            { svg: picPerim, alt: q('Hình chữ nhật dài a, rộng b, viền cam; bên trong ghi ab. Dưới: a + b + a + b = 2(a + b).', 'A rectangle a long and b wide with an orange border; inside, ab. Below: a + b + a + b = 2(a + b).'),
              text: q('Chu vi là đi hết một vòng: a + b + a + b = 2(a + b). Còn ab là diện tích.', 'The perimeter is one walk round: a + b + a + b = 2(a + b). ab is the area.') },
            { svg: picPerimX, alt: q('Hình chữ nhật rộng x, dài 2x; chu vi 2(x + 2x) = 6x.', 'A rectangle x wide and 2x long; perimeter 2(x + 2x) = 6x.'),
              text: q('Các cạnh cũng có thể là biểu thức: rộng x, dài 2x thì chu vi 6x.', 'Sides can be expressions too: width x, length 2x give perimeter 6x.') }
          ] },
          { type: 'check', question: { id: 'c-perim', type: 'mcq',
            prompt: q('Một hình vuông có cạnh a (cm). Biểu thức nào cho chu vi của nó?', 'A square has side a (cm). Which expression gives its perimeter?'),
            options: [
              { text: q('4a', '4a'), correct: true, feedback: q('Đúng. Bốn cạnh bằng nhau: a + a + a + a = 4a.', 'Right. Four equal sides: a + a + a + a = 4a.') },
              { text: q('a²', 'a²'), feedback: q('a² là diện tích hình vuông. Chu vi là tổng độ dài bốn cạnh.', 'a² is the area. The perimeter adds the four sides.') },
              { text: q('a + 4', 'a + 4'), feedback: q('Con cộng 4 thay vì nhân 4. Thử a = 3: chu vi là 12, không phải 7.', 'You added 4 instead of multiplying. Try a = 3: the perimeter is 12, not 7.') },
              { text: q('2a', '2a'), feedback: q('2a mới là hai cạnh. Hình vuông có bốn cạnh.', '2a is only two sides. A square has four.') }
            ],
            explain: q('Viết đúng cách đi một vòng quanh hình rồi viết gọn: a + a + a + a = 4a.', 'Write the walk round the shape, then shorten it: a + a + a + a = 4a.') } },
          { type: 'callout', kind: 'myth', text: q('**“Cộng hai giá rồi nhân với tổng số vé.”** Sai, vì mỗi loại vé có giá riêng. 80 000(x + y) chỉ đúng khi không mua vé nào. Phải nhân từng loại rồi cộng: 55 000x + 25 000y.',
            '**“Add the two prices and multiply by all the tickets.”** Wrong: each kind has its own price. 80,000(x + y) is only right when nothing is bought. Multiply each kind, then add: 55,000x + 25,000y.') },
          { type: 'callout', kind: 'myth', text: q('**“Đọc chữ nào viết ngay chữ đó.”** Viết “nửa tổng của a và b” thành a + b : 2 là sai, vì phép chia làm trước phép cộng. Phần nào cần làm trước thì đặt trong ngoặc.',
            '**“Write each word as you read it.”** Writing “half the sum of a and b” as a + b ÷ 2 is wrong, because division is done before addition. Put the part done first in brackets.') },
          { type: 'callout', kind: 'tip', text: q('Viết xong, thử ngay với một hai bộ số nhỏ: tính thẳng từ tình huống rồi so với biểu thức. Lệch một lần là biểu thức sai.',
            'When done, test with one or two small sets of numbers: work the situation out directly and compare. One mismatch means the expression is wrong.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ: giữa trên là “chữ thay cho số”, nối bốn ô: Giá × số lượng (55 000x + 25 000y), Đọc lời (x + y³ khác (x + y)³), Hình vẽ (a + b + a + b = 2(a + b)), Thử bằng số (x = 2, y = 1 được 135 000).',
            'Map: at the top “letters for numbers”, linked to four boxes: Price × count (55,000x + 25,000y), Read the words (x + y³ is not (x + y)³), Shapes (a + b + a + b = 2(a + b)), Test with numbers (x = 2, y = 1 gives 135,000).'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picPerTicket, alt: q('55 000 · x viết gọn 55 000x.', '55,000 · x written 55,000x.'), text: q('Giá một vé nhân số vé: 55 000x.', 'One ticket\'s price times the count: 55,000x.') },
          { svg: picSum, alt: q('55 000x + 25 000y, không phải 80 000(x + y).', '55,000x + 25,000y, not 80,000(x + y).'), text: q('Mỗi loại một giá thì nhân riêng rồi cộng.', 'Different prices: multiply each, then add.') },
          { svg: picTree, alt: q('Tổng của x và lập phương của y là x + y³.', 'The sum of x and the cube of y is x + y³.'), text: q('Đọc lời: tìm phần nhỏ trước, ghép sau.', 'Words: small part first, then join.') },
          { svg: picHalf, alt: q('(a + b) : 2 khác a + b : 2.', '(a + b) ÷ 2 is not a + b ÷ 2.'), text: q('Phần làm trước đặt trong ngoặc.', 'Brackets round what is done first.') },
          { svg: picPerim, alt: q('Chu vi 2(a + b), diện tích ab.', 'Perimeter 2(a + b), area ab.'), text: q('Chu vi là đi một vòng: 2(a + b).', 'Perimeter is one walk round: 2(a + b).') }
        ],
        links: [
          { lesson: 'm7-polynomial', note: q('Viết xong biểu thức thì bài Biểu thức đại số và đa thức một biến cho con tính giá trị của nó, thu gọn và sắp xếp nó.', 'Once the expression is written, the lesson on algebraic expressions and polynomials lets you evaluate, collect and sort it.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-half', type: 'mcq', kind: 'find-error',
            prompt: q('Lan viết “nửa hiệu của m và n” là m − n : 2. Lan sai ở đâu?', 'Lan writes “half the difference of m and n” as m − n ÷ 2. Where is her mistake?'),
            options: [
              { text: q('Thiếu ngoặc: phải là (m − n) : 2', 'Missing brackets: it should be (m − n) : 2'), correct: true, feedback: q('Đúng. Không có ngoặc thì chỉ n bị chia 2. Thử m = 10, n = 4: (10 − 4) : 2 = 3, còn 10 − 4 : 2 = 8.', 'Right. Without brackets only n is halved. Try m = 10, n = 4: (10 − 4) ÷ 2 = 3, but 10 − 4 ÷ 2 = 8.') },
              { text: q('Phải nhân đôi hiệu thành 2(m − n)', 'She must double the difference: 2(m − n)'), feedback: q('2(m − n) là gấp đôi hiệu. Nửa hiệu thì phải chia 2.', '2(m − n) doubles the difference. Half the difference divides by 2.') },
              { text: q('Lan viết đúng vì chia làm sau trừ', 'Lan is right: division comes after subtraction'), feedback: q('Chia làm trước trừ, nên m − n : 2 = m − (n : 2). Đó không phải nửa hiệu.', 'Division comes before subtraction, so m − n ÷ 2 = m − (n ÷ 2). That is not half the difference.') }
            ],
            explain: q('Cụm “nửa hiệu” tác động lên cả hiệu, nên hiệu phải được đặt trong ngoặc.', '“Half the difference” acts on the whole difference, so the difference goes in brackets.') },

          { id: 'p-price-up', type: 'mcq', kind: 'what-if',
            prompt: q('Tiền vé sở thú là 55 000x + 25 000y. Nếu vé trẻ em tăng thêm 10 000 đồng thì biểu thức mới là gì?', 'The zoo cost is 55,000x + 25,000y. If a child ticket goes up by 10,000 dong, what is the new expression?'),
            options: [
              { text: q('55 000x + 35 000y', '55,000x + 35,000y'), correct: true, feedback: q('Đúng. Giá mỗi vé trẻ em thành 35 000 đồng, nhân với y vé.', 'Right. Each child ticket is now 35,000, times y tickets.') },
              { text: q('55 000x + 25 000y + 10 000', '55,000x + 25,000y + 10,000'), feedback: q('Như vậy chỉ thêm 10 000 cho cả nhóm. Mỗi vé trẻ em đều tăng, nên thêm 10 000y.', 'That adds 10,000 once. Every child ticket rises, so it adds 10,000y.') },
              { text: q('65 000x + 35 000y', '65,000x + 35,000y'), feedback: q('Vé người lớn không đổi giá. Chỉ phần của y thay đổi.', 'Adult tickets keep their price. Only the y part changes.') }
            ],
            explain: q('Đổi giá một loại vé thì chỉ đổi hệ số đứng trước chữ của loại vé đó.', 'Changing one price changes only the number in front of that ticket\'s letter.') },

          { id: 'p-match', type: 'classify', kind: 'explain',
            prompt: q('Xếp mỗi câu vào biểu thức đúng của nó.', 'Match each phrase to its expression.'),
            buckets: [ { id: 'small', label: q('x + y²', 'x + y²') }, { id: 'big', label: q('(x + y)²', '(x + y)²') } ],
            items: [
              { text: q('bình phương của y, cộng thêm x', 'the square of y, plus x'), bucket: 'small', feedback: q('Chỉ y được bình phương, rồi cộng x: x + y².', 'Only y is squared, then x is added: x + y².') },
              { text: q('cộng x với y trước, rồi bình phương kết quả', 'add x and y first, then square the result'), bucket: 'big', feedback: q('Cộng trước rồi bình phương cả tổng: (x + y)².', 'Add first, then square the whole sum: (x + y)².') },
              { text: q('x cộng với tích y · y', 'x plus the product y · y'), bucket: 'small', feedback: q('y · y = y², cộng x được x + y².', 'y · y = y²; adding x gives x + y².') },
              { text: q('tổng x + y nhân với chính nó', 'the sum x + y times itself'), bucket: 'big', feedback: q('(x + y)(x + y) = (x + y)².', '(x + y)(x + y) = (x + y)².') }
            ],
            explain: q('Xem phép tính cuối cùng: cộng (x + y²) hay bình phương ((x + y)²).', 'Look at the last operation: an addition (x + y²) or a square ((x + y)²).') },

          { id: 'p-shorthand', type: 'mcq', kind: 'explain',
            prompt: q('Viết gọn 1 · x · y và 3 · a · b theo quy ước nào là đúng?', 'Which is the correct shorthand for 1 · x · y and 3 · a · b?'),
            options: [
              { text: q('xy và 3ab', 'xy and 3ab'), correct: true, feedback: q('Đúng. Bỏ dấu nhân và bỏ thừa số 1.', 'Right. Drop the × signs and the factor 1.') },
              { text: q('1xy và 3ab', '1xy and 3ab'), feedback: q('Thừa số 1 không cần viết ở đầu tích chữ. Con bỏ số 1 đi rồi chọn lại nhé.', 'A factor of 1 is not written in front of letters. Drop the 1 and try again.') },
              { text: q('xy và ab3', 'xy and ab3'), feedback: q('Số phải viết trước chữ; viết ab3 dễ đọc nhầm thành luỹ thừa. Con đổi thứ tự lại nhé.', 'The number goes before the letters; ab3 can look like a power. Swap the order.') }
            ],
            explain: q('Quy ước: số đứng trước, không viết dấu nhân giữa số và chữ, không viết thừa số 1.', 'Convention: number first, no × between numbers and letters, no factor 1.') },

          { id: 'p-walk', type: 'numeric', kind: 'compute',
            prompt: q('Bình đạp xe t giờ với tốc độ 12 km/h, rồi đi bộ thêm 3 km. Quãng đường là 12t + 3 (km). Tính quãng đường khi t = 2.', 'Binh cycles for t hours at 12 km/h, then walks 3 km more. The distance is 12t + 3 (km). Find it when t = 2.'),
            answer: 27, tolerance: 0, unit: q('km', 'km'),
            commonErrors: [
              { value: 17, feedback: q('Con viết 12t thành 12 + 2. Thực ra 12t = 12 · 2 = 24.', 'You read 12t as 12 + 2. In fact 12t = 12 · 2 = 24.') },
              { value: 30, feedback: q('Con nhân cả 3 km với 2. Chỉ phần đạp xe phụ thuộc t: 24 + 3.', 'You doubled the 3 km too. Only the cycling depends on t: 24 + 3.') }
            ],
            wrongFeedback: q('Thay t = 2 vào 12t + 3: nhân trước, cộng sau.', 'Put t = 2 into 12t + 3: multiply first, then add.'),
            explain: q('12 · 2 + 3 = 24 + 3 = 27 km.', '12 · 2 + 3 = 24 + 3 = 27 km.') },
          { id: 'm7-ae-whatif-walk', type: 'mcq', kind: 'what-if',
            prompt: q('Ở câu trước, Bình đi thêm 3 km nên tổng là 12t + 3 (km). Nếu tổng quãng đường gấp 3 lần quãng đường đạp xe, biểu thức mới là gì?', 'Earlier, Binh walked 3 km more, giving 12t + 3 (km). If the total distance is 3 times the cycling distance, what is the new expression?'),
            figure: { svg: picWalkTimes, alt: q('Hai sơ đồ thanh: hàng trên một thanh 12t nối thanh 3; hàng dưới ba thanh 12t bằng nhau kèm dấu hỏi.', 'Two tape diagrams: top row has one 12t bar plus a 3 bar; bottom row has three equal 12t bars with a question mark.') },
            options: [
              { text: q('3 · 12t = 36t (km)', '3 · 12t = 36t (km)'), correct: true, feedback: q('Đúng. Gấp 3 lần nghĩa là có 3 đoạn bằng nhau, mỗi đoạn 12t, nên tổng là 3 · 12t = 36t.', 'Right. Three times means 3 equal bars of 12t each, so the total is 3 · 12t = 36t.') },
              { text: q('12t + 3 (km)', '12t + 3 (km)'), feedback: q('Cộng 3 là nhiều hơn 3 km, không phải gấp 3 lần. Gấp 3 lần phải nhân với 3.', 'Adding 3 means 3 km more, not 3 times as far. Three times means multiplying by 3.') },
              { text: q('12(t + 3) = 12t + 36 (km)', '12(t + 3) = 12t + 36 (km)'), feedback: q('Biểu thức này là đạp xe thêm 3 giờ nữa, không phải tổng quãng đường gấp 3 lần.', 'That means cycling for 3 more hours, not tripling the cycling distance.') }
            ],
            explain: q('“Thêm 3” là phép cộng (+ 3), còn “gấp 3 lần” là phép nhân (· 3). Nhìn sơ đồ thanh sẽ phân biệt ngay.', '“3 more” is addition (+ 3), while “3 times” is multiplication (· 3). A tape diagram separates them at a glance.') },

          { id: 'm7-ae-err-bracket', type: 'mcq', kind: 'find-error',
            prompt: q('Hà mua 2 hộp bút giống nhau, mỗi hộp có x bút xanh và 3 bút đỏ. Hà viết tổng số bút là 2x + 3. Hà sai ở đâu?', 'Ha buys 2 identical pen boxes, each with x blue pens and 3 red pens. She writes 2x + 3 for the total. What is her mistake?'),
            figure: { svg: picPenBoxes, alt: q('Hai thanh hình chữ nhật là Hộp 1 và Hộp 2, mỗi hộp gồm hai ô ghi x và 3; bên dưới ghi 2x + 3 kèm dấu hỏi.', 'Two rectangular bars for Box 1 and Box 2, each split into x and 3; below is 2x + 3 with a question mark.') },
            options: [
              { text: q('Thiếu ngoặc: đúng là 2(x + 3) cho 2 hộp', 'Missing brackets: write 2(x + 3) for 2 boxes'), correct: true, feedback: q('Đúng. Hai hộp nghĩa là có 2 lần (x + 3), nên cả x bút xanh lẫn 3 bút đỏ đều được nhân 2.', 'Right. Two boxes mean 2 groups of (x + 3), so both x blue pens and 3 red pens are doubled.') },
              { text: q('Phải viết 2x + 6 chứ không phải 2(x + 3)', 'It must be 2x + 6 instead of writing 2(x + 3)'), feedback: q('Cả 2(x + 3) và 2x + 6 đều bằng nhau. Lỗi của Hà là viết 2x + 3 nên thiếu 3 bút đỏ của hộp thứ hai.', 'Both 2(x + 3) and 2x + 6 are equal. Ha\'s error is writing 2x + 3, missing 3 red pens from box 2.') },
              { text: q('Hà viết đúng, tổng hai hộp là 2x + 3 bút', 'Ha is right, the total is still 2x + 3 pens'), feedback: q('Thử x = 5: mỗi hộp có 8 bút, 2 hộp là 16 bút. Còn 2 · 5 + 3 chỉ ra 13 bút.', 'Try x = 5: each box has 8 pens, so 2 boxes have 16. Yet 2 · 5 + 3 gives only 13.') }
            ],
            explain: q('Khi cả một tổng (x + 3) lặp lại 2 lần, phải đặt ngoặc: 2(x + 3) = 2x + 6. Nếu bỏ ngoặc thành 2x + 3 thì thiếu 3 bút của hộp thứ hai.', 'When a whole sum (x + 3) repeats twice, use brackets: 2(x + 3) = 2x + 6. Without brackets, 2x + 3 leaves out 3 pens from the second box.') }
        ]
      },

      apply: {
        intro: q('Hoá đơn tiền điện thoại, hàng rào vườn, tuổi trong gia đình: chỗ nào có số chưa biết là có thể dùng chữ.', 'A phone bill, a garden fence, ages in a family: wherever a number is unknown, a letter can stand for it.'),
        questions: [
          { id: 'a-phone', type: 'numeric', kind: 'real-world',
            prompt: q('Một gói cước điện thoại thu 20 000 đồng mỗi tháng, cộng 2 000 đồng cho mỗi GB dùng thêm. Dùng thêm x GB thì trả 20 000 + 2 000x đồng. Tháng này dùng thêm 5 GB, phải trả bao nhiêu đồng?', 'A phone plan costs 20,000 dong a month plus 2,000 dong for each extra GB. With x extra GB you pay 20,000 + 2,000x dong. This month you used 5 extra GB. How much do you pay?'),
            answer: 30000, tolerance: 0, unit: q('đồng', 'dong'),
            commonErrors: [
              { value: 110000, feedback: q('Con lấy (20 000 + 2 000) · 5. Chỉ phần GB mới nhân 5: 2 000 · 5.', 'You did (20,000 + 2,000) · 5. Only the GB part is times 5: 2,000 · 5.') },
              { value: 10000, feedback: q('Đó mới là tiền 5 GB. Còn 20 000 đồng phí tháng.', 'That is only the 5 GB. Add the 20,000 monthly fee.') },
              { value: 22000, feedback: q('Con quên nhân với số GB: 2 000x với x = 5 là 10 000.', 'You forgot to multiply by the GB: 2,000x at x = 5 is 10,000.') }
            ],
            wrongFeedback: q('Thay x = 5 vào 20 000 + 2 000x, nhân trước cộng sau.', 'Put x = 5 into 20,000 + 2,000x: multiply first, then add.'),
            explain: q('20 000 + 2 000 · 5 = 20 000 + 10 000 = 30 000 đồng.', '20,000 + 2,000 · 5 = 20,000 + 10,000 = 30,000 dong.') },

          { id: 'a-fence', type: 'mcq', kind: 'real-world',
            prompt: q('Vườn hình chữ nhật dài x + 4 (m), rộng x (m), một cạnh dài sát tường nên chỉ rào ba cạnh. Biểu thức nào là độ dài hàng rào?', 'A rectangular garden is x + 4 m long and x m wide; one long side is against a wall, so only three sides are fenced. Which expression is the fence length?'),
            figure: { svg: figFence, alt: q('Vườn sát tường; hàng rào cam ở hai cạnh x và một cạnh x + 4.', 'A garden against a wall; the orange fence runs along two sides x and one side x + 4.') },
            options: [
              { text: q('3x + 4', '3x + 4'), correct: true, feedback: q('Đúng. x + (x + 4) + x = 3x + 4.', 'Right. x + (x + 4) + x = 3x + 4.') },
              { text: q('4x + 8', '4x + 8'), feedback: q('Đó là cả chu vi, 2(x + x + 4). Cạnh sát tường không cần rào.', 'That is the whole perimeter, 2(x + x + 4). The side on the wall needs no fence.') },
              { text: q('2x + 8', '2x + 8'), feedback: q('2x + 8 là 2(x + 4), mới tính hai cạnh dài. Hình vẽ rào một cạnh dài và hai cạnh rộng x.', '2x + 8 is 2(x + 4), just two long sides. The diagram fences one long side and two width sides x.') },
              { text: q('x(x + 4)', 'x(x + 4)'), feedback: q('Đó là diện tích vườn, không phải độ dài hàng rào.', 'That is the garden\'s area, not the fence length.') }
            ],
            explain: q('Đi dọc hàng rào: x, rồi x + 4, rồi x. Cộng lại được 3x + 4 (m).', 'Walk along the fence: x, then x + 4, then x. Together 3x + 4 (m).') },

          { id: 'a-age', type: 'mcq', kind: 'real-world',
            prompt: q('Năm nay con x tuổi, mẹ hơn con 25 tuổi. Biểu thức nào là tuổi mẹ sau 5 năm nữa?', 'You are x years old and Mum is 25 years older. Which expression is Mum\'s age in 5 years?'),
            options: [
              { text: q('x + 30', 'x + 30'), correct: true, feedback: q('Đúng. Mẹ nay x + 25 tuổi, sau 5 năm là x + 25 + 5 = x + 30.', 'Right. Mum is x + 25 now, and x + 25 + 5 = x + 30 in 5 years.') },
              { text: q('x + 25', 'x + 25'), feedback: q('Đó là tuổi mẹ năm nay. Sau 5 năm phải cộng thêm 5.', 'That is Mum\'s age now. Add 5 for five years later.') },
              { text: q('25x + 5', '25x + 5'), feedback: q('“Hơn 25 tuổi” là cộng 25, không phải nhân 25. Thử x = 10: sau 5 năm mẹ 40 tuổi, không phải 255.', '"25 years older" means adding 25, not multiplying by 25. At x = 10, Mum will be 40 in 5 years, not 255.') },
              { text: q('x + 20', 'x + 20'), feedback: q('Sau 5 năm tuổi tăng thêm 5, không giảm 5.', 'In 5 years the age goes up by 5, not down.') }
            ],
            explain: q('Tuổi mẹ nay: x + 25. Sau 5 năm: (x + 25) + 5 = x + 30.', 'Mum now: x + 25. In 5 years: (x + 25) + 5 = x + 30.') },

          { id: 'm7-ae-apply-notebook', type: 'mcq', kind: 'real-world',
            prompt: q('Nam mua 3 quyển vở giống nhau, mỗi quyển giá p nghìn đồng, và 1 chiếc thước giá 6 nghìn đồng (minh hoạ). Biểu thức nào cho tổng số tiền Nam phải trả (nghìn đồng)?', 'Nam buys 3 identical notebooks at p thousand dong each, plus 1 ruler for 6 thousand dong (illustrative). Which expression gives his total cost in thousand dong?'),
            figure: { svg: picNotebooks, alt: q('Sơ đồ thanh gồm 3 ô bằng nhau ghi p và 1 ô ghi 6, bên dưới có dấu hỏi cho tổng số tiền.', 'A tape diagram with 3 equal cells labelled p and 1 cell labelled 6, with a question mark below for the total.') },
            options: [
              { text: q('3p + 6', '3p + 6'), correct: true, feedback: q('Đúng. Tiền 3 quyển vở là 3p nghìn đồng, cộng thêm 6 nghìn đồng tiền thước thành 3p + 6.', 'Right. Three notebooks cost 3p thousand dong, plus 6 thousand dong for the ruler gives 3p + 6.') },
              { text: q('3(p + 6)', '3(p + 6)'), feedback: q('3(p + 6) nghĩa là mua 3 chiếc thước, nhưng Nam chỉ mua 1 chiếc thước thôi.', '3(p + 6) means buying 3 rulers, but Nam bought only 1 ruler.') },
              { text: q('p + 9', 'p + 9'), feedback: q('Con đang cộng 3 + 6 = 9. Số 3 là số quyển vở nên phải nhân với giá p.', 'You added 3 + 6 = 9. The 3 is the number of notebooks, so it multiplies the price p.') }
            ],
            explain: q('Phần lặp lại 3 lần là giá vở p, còn tiền thước 6 chỉ tính một lần, nên tổng là 3p + 6.', 'Only the notebook price p repeats 3 times; the 6 for the ruler is added once, giving 3p + 6.') },

          { id: 'm7-ae-apply-gate', type: 'mcq', kind: 'real-world',
            prompt: q('Vẫn mảnh vườn ở câu hàng rào: dài x + 4 (m), rộng x (m), rào ba cạnh. Nếu chừa cổng rộng 2 m không rào, cần mua bao nhiêu mét lưới?', 'Using the same garden (length x + 4 m, width x m, fenced on three sides), if you leave a 2 m gate unfenced, how many metres of fencing do you need?'),
            figure: { svg: picGate, alt: q('Mảnh vườn chữ nhật sát tường trên, hai cạnh bên ghi x, cạnh dưới dài x + 4 có chừa một cổng 2 m ở giữa đúng tỉ lệ.', 'A rectangular garden against a top wall, side lengths x, bottom length x + 4 with a proportionally drawn 2 m gate gap in the middle.') },
            options: [
              { text: q('3x + 2 (m)', '3x + 2 (m)'), correct: true, feedback: q('Đúng. Ba cạnh rào dài (x + 4) + x + x = 3x + 4, trừ đi cổng 2 m còn 3x + 2.', 'Right. The three sides total (x + 4) + x + x = 3x + 4; subtracting the 2 m gate leaves 3x + 2.') },
              { text: q('3x + 6 (m)', '3x + 6 (m)'), feedback: q('Con cộng thêm 2 m thay vì trừ đi. Chỗ cổng không rào nên phải bớt 2 m lưới.', 'You added 2 m instead of subtracting. The gate is left open, so subtract 2 m of fencing.') },
              { text: q('4x + 6 (m)', '4x + 6 (m)'), feedback: q('Con tính cả bốn cạnh (4x + 8) rồi trừ cổng 2 m. Một cạnh dài đã sát tường nên không rào.', 'You took all four sides (4x + 8) and subtracted the 2 m gate. One long side is against the wall, so it needs no fence.') }
            ],
            explain: q('Tổng ba cạnh cần rào là 3x + 4 (m). Bớt đoạn cổng 2 m thì phần lưới cần mua là (3x + 4) − 2 = 3x + 2 (m).', 'The three sides total 3x + 4 (m). Taking off the 2 m gate leaves (3x + 4) − 2 = 3x + 2 (m) of fencing.') }
        ],
        mission: q('Con chọn ba món đồ ở nhà có giá khác nhau, gọi số lượng mỗi món là a, b, c, rồi viết biểu thức tổng tiền. Thử lại với một bộ số do bố mẹ chọn.',
          'Pick three things at home with different prices, call how many of each a, b and c, and write the total cost as an expression. Test it with numbers a parent chooses.')
      },

      review: {
        cards: [
          { id: 'ae7-price', front: q('Vì sao tiền vé không phải 80 000(x + y)?', 'Why is the ticket cost not 80,000(x + y)?'),
            back: q('Vì vé người lớn và trẻ em giá khác nhau. Đúng là 55 000x + 25 000y.', 'Adult and child tickets cost different amounts. It is 55,000x + 25,000y.'),
            figure: { svg: picSum, alt: q('135 000 so với 240 000 khi x = 2, y = 1.', '135,000 against 240,000 when x = 2, y = 1.') } },
          { id: 'ae7-order', front: q('Đọc “tổng của x và lập phương của y” thế nào cho khỏi nhầm?', 'How do you read “the sum of x and the cube of y” without slipping?'),
            back: q('Tìm phần nhỏ trước: y³. Rồi ghép theo từ ngoài cùng: x + y³.', 'Find the small part first: y³. Then join with the outer word: x + y³.'),
            figure: { svg: picTree, alt: q('x + y³ dựng từ hai bước.', 'x + y³ built in two steps.') } },
          { id: 'ae7-half', front: q('Vì sao “nửa tổng của a và b” cần ngoặc?', 'Why does “half the sum of a and b” need brackets?'),
            back: q('Vì chia làm trước cộng. Không có ngoặc thì chỉ b bị chia đôi.', 'Division comes before addition. Without brackets only b is halved.') },
          { id: 'ae7-perim', front: q('Chu vi và diện tích hình chữ nhật dài a, rộng b khác nhau thế nào?', 'How do the perimeter and the area of an a by b rectangle differ?'),
            back: q('Chu vi 2(a + b) là độ dài một vòng. Diện tích ab là số ô vuông bên trong.', 'The perimeter 2(a + b) is the length round it. The area ab counts the squares inside.'),
            figure: { svg: picPerim, alt: q('Hình chữ nhật a × b.', 'An a by b rectangle.') } },
          { id: 'ae7-short', front: q('Viết gọn 1 · x · y và (−1) · a · b thế nào?', 'How do you shorten 1 · x · y and (−1) · a · b?'),
            back: q('xy và −ab: bỏ dấu nhân, không viết thừa số 1.', 'xy and −ab: drop × and do not write the factor 1.') },
          { id: 'ae7-test', front: q('Làm sao biết biểu thức mình viết có đúng tình huống không?', 'How can you tell your expression fits the situation?'),
            back: q('Thử một hai bộ số nhỏ: tính thẳng từ tình huống rồi so với biểu thức. Lệch là sai.', 'Try one or two small sets of numbers: work it out directly and compare. Any mismatch means it is wrong.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m7-algebraic-expressions", {
 "figures": {
  "p-half": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"34\" width=\"196\" height=\"36\" rx=\"6\" fill=\"#2563eb\" opacity=\"0.85\"/><text x=\"122\" y=\"59\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#ffffff\">m</text><rect x=\"24\" y=\"80\" width=\"110\" height=\"36\" rx=\"6\" fill=\"#ea580c\" opacity=\"0.85\"/><text x=\"79\" y=\"105\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#ffffff\">n</text><path d=\"M134,82 Q134,94 146,94 L165,94 Q177,94 177,106 Q177,94 189,94 L208,94 Q220,94 220,82\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\"/><text x=\"177\" y=\"134\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#475569\">m − n</text><g class=\"bi-svg\"><text class=\"vi\" x=\"122\" y=\"172\" text-anchor=\"middle\" font-size=\"18\" fill=\"#dc2626\">Chia đôi cả hiệu</text><text class=\"en\" x=\"122\" y=\"191\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Halve the whole difference</text></g><rect x=\"246\" y=\"34\" width=\"136\" height=\"106\" rx=\"10\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"314\" y=\"62\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">Lan viết:</text><text class=\"en\" x=\"314\" y=\"81\" text-anchor=\"middle\" font-size=\"14\" fill=\"#475569\">Lan writes:</text></g><text x=\"314\" y=\"114\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#dc2626\">m − n : 2</text></svg>",
   "alt": {
    "vi": "Thanh m dài hơn thanh n, phần chênh m − n cần chia đôi, cạnh bảng Lan ghi m − n : 2.",
    "en": "Bar m is longer than bar n; the gap m − n is to be halved, beside Lan writing m − n ÷ 2."
   }
  },
  "p-price-up": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"20\" y=\"16\" width=\"166\" height=\"188\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"103\" y=\"52\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Người lớn</text><text class=\"en\" x=\"103\" y=\"71\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Adult</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"103\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">55 000 đ × x</text><text class=\"en\" x=\"103\" y=\"143\" text-anchor=\"middle\" font-size=\"14\" fill=\"#2563eb\">55,000 VND × x</text></g><rect x=\"206\" y=\"16\" width=\"174\" height=\"188\" rx=\"12\" fill=\"#fff7ed\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"293\" y=\"44\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Trẻ em</text><text class=\"en\" x=\"293\" y=\"62\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Child</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"293\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">25 000 đ × y</text><text class=\"en\" x=\"293\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#ea580c\">25,000 VND × y</text></g><line x1=\"293\" y1=\"148\" x2=\"293\" y2=\"132\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><polygon points=\"293,125 296.2,132 289.8,132\" fill=\"#dc2626\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"293\" y=\"172\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">+10 000 đ</text><text class=\"en\" x=\"293\" y=\"191\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">+10,000 VND</text></g></svg>",
   "alt": {
    "vi": "Bảng giá vé sở thú: người lớn 55 000 đ và trẻ em tăng thêm 10 000 đ.",
    "en": "Zoo ticket board with adult 55,000 times x and child 25,000 times y plus 10,000."
   }
  },
  "p-match": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f0f9ff\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"95\" y=\"32\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">Lời văn</text><text class=\"en\" x=\"95\" y=\"51\" text-anchor=\"middle\" font-size=\"14\" fill=\"#2563eb\">Words</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"305\" y=\"32\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#059669\">Biểu thức</text><text class=\"en\" x=\"305\" y=\"51\" text-anchor=\"middle\" font-size=\"14\" fill=\"#059669\">Expression</text></g><rect x=\"26\" y=\"68\" width=\"138\" height=\"34\" rx=\"12\" fill=\"#ffffff\" stroke=\"#93c5fd\" stroke-width=\"2\"/><line x1=\"42\" y1=\"85\" x2=\"148\" y2=\"85\" stroke=\"#cbd5e1\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"26\" y=\"116\" width=\"138\" height=\"34\" rx=\"12\" fill=\"#ffffff\" stroke=\"#93c5fd\" stroke-width=\"2\"/><line x1=\"42\" y1=\"133\" x2=\"132\" y2=\"133\" stroke=\"#cbd5e1\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"26\" y=\"164\" width=\"138\" height=\"34\" rx=\"12\" fill=\"#ffffff\" stroke=\"#93c5fd\" stroke-width=\"2\"/><line x1=\"42\" y1=\"181\" x2=\"140\" y2=\"181\" stroke=\"#cbd5e1\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"236\" y=\"68\" width=\"138\" height=\"34\" rx=\"10\" fill=\"#ecfdf5\" stroke=\"#059669\" stroke-width=\"2\"/><text x=\"305\" y=\"92\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#059669\">2x + y</text><rect x=\"236\" y=\"116\" width=\"138\" height=\"34\" rx=\"10\" fill=\"#ecfdf5\" stroke=\"#059669\" stroke-width=\"2\"/><text x=\"305\" y=\"140\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#059669\">a − b</text><rect x=\"236\" y=\"164\" width=\"138\" height=\"34\" rx=\"10\" fill=\"#ecfdf5\" stroke=\"#059669\" stroke-width=\"2\"/><text x=\"305\" y=\"188\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#059669\">3a + 2b</text><line x1=\"168\" y1=\"85\" x2=\"226.3\" y2=\"126\" stroke=\"#ea580c\" stroke-width=\"2\" stroke-dasharray=\"5,4\"/><polygon points=\"232,130 224.5,128.6 228.1,123.4\" fill=\"#ea580c\"/><line x1=\"168\" y1=\"133\" x2=\"226.4\" y2=\"90.1\" stroke=\"#ea580c\" stroke-width=\"2\" stroke-dasharray=\"5,4\"/><polygon points=\"232,86 228.2,92.7 224.5,87.6\" fill=\"#ea580c\"/><line x1=\"168\" y1=\"181\" x2=\"225\" y2=\"181\" stroke=\"#ea580c\" stroke-width=\"2\" stroke-dasharray=\"5,4\"/><polygon points=\"232,181 225,184.2 225,177.9\" fill=\"#ea580c\"/><text x=\"200\" y=\"124\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">?</text></svg>",
   "alt": {
    "vi": "Hai cột lời văn và biểu thức đại số nối bằng mũi tên nét đứt chấm hỏi.",
    "en": "Two columns of word phrases and letter expressions joined by dashed question arrows."
   }
  },
  "p-shorthand": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"18\" width=\"360\" height=\"184\" rx=\"12\" fill=\"#064e3b\" stroke=\"#92400e\" stroke-width=\"6\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"48\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#fde68a\">Viết gọn</text><text class=\"en\" x=\"200\" y=\"69\" text-anchor=\"middle\" font-size=\"16\" fill=\"#fde68a\">Simplify</text></g><text x=\"115\" y=\"114\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ffffff\">1 · x · y</text><line x1=\"182\" y1=\"108\" x2=\"232\" y2=\"108\" stroke=\"#fde68a\" stroke-width=\"2.5\"/><polygon points=\"240,108 232,111.6 232,104.4\" fill=\"#fde68a\"/><rect x=\"252\" y=\"88\" width=\"90\" height=\"38\" rx=\"8\" fill=\"#065f46\" stroke=\"#fde68a\" stroke-width=\"2\" stroke-dasharray=\"5,3\"/><text x=\"297\" y=\"115\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#fde68a\">?</text><text x=\"115\" y=\"168\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ffffff\">3 · a · b</text><line x1=\"182\" y1=\"162\" x2=\"232\" y2=\"162\" stroke=\"#fde68a\" stroke-width=\"2.5\"/><polygon points=\"240,162 232,165.6 232,158.4\" fill=\"#fde68a\"/><rect x=\"252\" y=\"142\" width=\"90\" height=\"38\" rx=\"8\" fill=\"#065f46\" stroke=\"#fde68a\" stroke-width=\"2\" stroke-dasharray=\"5,3\"/><text x=\"297\" y=\"169\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#fde68a\">?</text></svg>",
   "alt": {
    "vi": "Bảng xanh ghi hai phép nhân 1·x·y và 3·a·b chỉ sang ô chấm hỏi.",
    "en": "Green board showing 1 times x times y and 3 times a times b pointing to question boxes."
   }
  },
  "p-walk": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f0fdf4\"/><line x1=\"30\" y1=\"126\" x2=\"250\" y2=\"126\" stroke=\"#2563eb\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"250\" y1=\"126\" x2=\"370\" y2=\"126\" stroke=\"#ea580c\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"30\" cy=\"126\" r=\"5\" fill=\"#1e293b\"/><circle cx=\"250\" cy=\"126\" r=\"5\" fill=\"#1e293b\"/><circle cx=\"370\" cy=\"126\" r=\"5\" fill=\"#1e293b\"/><circle cx=\"118\" cy=\"108\" r=\"9\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><circle cx=\"148\" cy=\"108\" r=\"9\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><path d=\"M118,108 L132,94 L148,108 M132,94 L126,88\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"140\" y=\"34\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">Đạp xe</text><text class=\"en\" x=\"140\" y=\"53\" text-anchor=\"middle\" font-size=\"14\" fill=\"#2563eb\">Bike</text></g><text x=\"140\" y=\"78\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">12 km/h, t</text><g class=\"bi-svg\"><text class=\"vi\" x=\"310\" y=\"34\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">Đi bộ</text><text class=\"en\" x=\"310\" y=\"53\" text-anchor=\"middle\" font-size=\"14\" fill=\"#ea580c\">Walk</text></g><text x=\"310\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">+ 3 km</text><path d=\"M30,144 Q30,156 44,156 L188,156 Q200,156 200,168 Q200,156 212,156 L356,156 Q370,156 370,144\" fill=\"none\" stroke=\"#059669\" stroke-width=\"2\"/><text x=\"200\" y=\"198\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#059669\">12t + 3 (km)</text></svg>",
   "alt": {
    "vi": "Đoạn đường hai chặng đạp xe và đi bộ, tổng quãng đường 12t + 3 km.",
    "en": "Two-part path: biking 12 km/h for t hours plus walking 3 km, total 12t + 3 km."
   }
  },
  "a-age": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff7ed\"/><rect x=\"18\" y=\"20\" width=\"160\" height=\"180\" rx=\"12\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"98\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">Năm nay</text><text class=\"en\" x=\"98\" y=\"65\" text-anchor=\"middle\" font-size=\"14\" fill=\"#2563eb\">This year</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"98\" y=\"104\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Con: x</text><text class=\"en\" x=\"98\" y=\"123\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Child: x</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"98\" y=\"156\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">Mẹ: +25</text><text class=\"en\" x=\"98\" y=\"175\" text-anchor=\"middle\" font-size=\"14\" fill=\"#ea580c\">Mom: +25</text></g><line x1=\"184\" y1=\"110\" x2=\"218\" y2=\"110\" stroke=\"#059669\" stroke-width=\"3\"/><polygon points=\"226,110 218,113.6 218,106.4\" fill=\"#059669\"/><text x=\"205\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#059669\">+5</text><rect x=\"232\" y=\"20\" width=\"150\" height=\"180\" rx=\"12\" fill=\"#ffffff\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"307\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#059669\">Sau 5 năm</text><text class=\"en\" x=\"307\" y=\"65\" text-anchor=\"middle\" font-size=\"14\" fill=\"#059669\">After 5 yr</text></g><text x=\"307\" y=\"114\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">x + 5</text><g class=\"bi-svg\"><text class=\"vi\" x=\"307\" y=\"156\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#dc2626\">Mẹ: ?</text><text class=\"en\" x=\"307\" y=\"176\" text-anchor=\"middle\" font-size=\"15\" fill=\"#dc2626\">Mom: ?</text></g></svg>",
   "alt": {
    "vi": "Bảng hai cột Năm nay và Sau 5 năm cho tuổi con x và tuổi mẹ hơn con 25 tuổi.",
    "en": "Two-column table for This year and After 5 years comparing child age x and mother age."
   }
  }
 },
 "cards": {
  "ae7-half": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"14\" width=\"180\" height=\"192\" rx=\"12\" fill=\"#fff1f2\"/><rect x=\"206\" y=\"14\" width=\"180\" height=\"192\" rx=\"12\" fill=\"#ecfdf5\"/><line x1=\"200\" y1=\"14\" x2=\"200\" y2=\"206\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"6,4\"/><text x=\"104\" y=\"44\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#dc2626\">a + b : 2</text><rect x=\"34\" y=\"70\" width=\"76\" height=\"34\" rx=\"5\" fill=\"#2563eb\"/><rect x=\"112\" y=\"70\" width=\"60\" height=\"34\" rx=\"5\" fill=\"#ea580c\"/><line x1=\"142\" y1=\"62\" x2=\"142\" y2=\"112\" stroke=\"#dc2626\" stroke-width=\"2.5\" stroke-dasharray=\"4,3\"/><text x=\"72\" y=\"94\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">a</text><text x=\"142\" y=\"132\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">b</text><g class=\"bi-svg\"><text class=\"vi\" x=\"104\" y=\"168\" text-anchor=\"middle\" font-size=\"18\" fill=\"#dc2626\">Chỉ chia b</text><text class=\"en\" x=\"104\" y=\"187\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Halve b only</text></g><text x=\"296\" y=\"44\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#059669\">(a + b) : 2</text><rect x=\"226\" y=\"70\" width=\"76\" height=\"34\" rx=\"5\" fill=\"#2563eb\"/><rect x=\"304\" y=\"70\" width=\"60\" height=\"34\" rx=\"5\" fill=\"#ea580c\"/><line x1=\"295\" y1=\"62\" x2=\"295\" y2=\"112\" stroke=\"#059669\" stroke-width=\"2.5\" stroke-dasharray=\"4,3\"/><text x=\"260\" y=\"94\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">a</text><text x=\"334\" y=\"94\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">b</text><g class=\"bi-svg\"><text class=\"vi\" x=\"296\" y=\"168\" text-anchor=\"middle\" font-size=\"18\" fill=\"#059669\">Chia cả tổng</text><text class=\"en\" x=\"296\" y=\"187\" text-anchor=\"middle\" font-size=\"14\" fill=\"#059669\">Halve whole sum</text></g></svg>",
   "alt": {
    "vi": "So sánh a + b : 2 chỉ chia b với (a + b) : 2 chia cả tổng.",
    "en": "Comparison of a + b ÷ 2 halving only b versus (a + b) ÷ 2 halving the entire sum."
   }
  }
 },
 "games": [
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-expr-order",
    "type": "order",
    "kind": "connect",
    "prompt": {
     "vi": "Xếp các bước lập và tính biểu thức tiền mua x quyển vở giá 8 000 đồng và 1 bút giá 5 000 đồng (nối với thứ tự phép tính).",
     "en": "Order the steps to write and evaluate the cost of x notebooks at 8,000 VND each plus a 5,000 VND pen."
    },
    "explain": {
     "vi": "Muốn lập và tính biểu thức, con đặt biến, ghép từng phép tính theo lời văn rồi mới thay số cụ thể.",
     "en": "To build and evaluate an expression, name the variable, translate each operation, then substitute a value."
    },
    "items": [
     {
      "text": {
       "vi": "Gọi số vở là biến x",
       "en": "Let x be notebook count"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"44\" y=\"24\" width=\"76\" height=\"16\" rx=\"4\" fill=\"#60a5fa\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"40\" y=\"42\" width=\"76\" height=\"16\" rx=\"4\" fill=\"#3b82f6\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"44\" y=\"60\" width=\"76\" height=\"16\" rx=\"4\" fill=\"#475569\" stroke=\"#64748b\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"104\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">x quyển</text><text class=\"en\" x=\"100\" y=\"123\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">x books</text></g></svg>",
      "alt": {
       "vi": "Chồng vở màu xanh kèm thẻ ghi x quyển.",
       "en": "Blue stack of notebooks with a tag reading x notebooks."
      }
     },
     {
      "text": {
       "vi": "Viết tiền vở là 8 000x",
       "en": "Write notebook cost 8,000x"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"10\" y=\"44\" width=\"104\" height=\"44\" rx=\"8\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"62\" y=\"63\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">8 000 đ</text><text class=\"en\" x=\"62\" y=\"80\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">8,000 VND</text></g><text x=\"126\" y=\"73\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">×</text><rect x=\"140\" y=\"44\" width=\"44\" height=\"44\" rx=\"8\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"162\" y=\"73\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">x</text></svg>",
      "alt": {
       "vi": "Nhãn giá 8 000 đ nhân với thẻ biến x.",
       "en": "Price tag 8,000 VND multiplied by variable card x."
      }
     },
     {
      "text": {
       "vi": "Cộng thêm 5 000 tiền bút",
       "en": "Add 5,000 for the pen"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"34,36 74,36 86,44 74,52 34,52\" fill=\"#475569\"/><rect x=\"26\" y=\"36\" width=\"8\" height=\"16\" rx=\"2\" fill=\"#fde68a\"/><text x=\"140\" y=\"50\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">+ 5 000</text><rect x=\"20\" y=\"76\" width=\"160\" height=\"40\" rx=\"8\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"100\" y=\"103\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">8 000x + 5 000</text></svg>",
      "alt": {
       "vi": "Cây bút kèm nhãn cộng 5 000 ghép vào 8 000x.",
       "en": "Pen labelled plus 5,000 added to 8,000x."
      }
     },
     {
      "text": {
       "vi": "Thay số x để tính tiền",
       "en": "Substitute x to compute"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"100\" cy=\"36\" r=\"18\" fill=\"#475569\"/><text x=\"100\" y=\"42\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">5</text><line x1=\"100\" y1=\"56\" x2=\"100\" y2=\"75\" stroke=\"#64748b\" stroke-width=\"2.5\"/><polygon points=\"100,82 96.9,75 103.2,75\" fill=\"#475569\"/><rect x=\"10\" y=\"86\" width=\"180\" height=\"38\" rx=\"8\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"100\" y=\"112\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">8 000·x + 5 000</text></svg>",
      "alt": {
       "vi": "Mũi tên thay số vào chữ x trong biểu thức.",
       "en": "Arrow substituting a number into variable x in the expression."
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Bước đầu tiên phải chọn chữ cái đại diện cho đại lượng chưa biết.",
     "en": "First, pick a letter to stand for the unknown quantity."
    }
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "find-error",
  "prompt": {
   "vi": "Lan nói hai biểu thức 5(x + 2) và 5x + 2 luôn cho cùng một kết quả với mọi số x. Lan đúng hay sai? Con giải thích bằng lời và thử một số nhỏ.",
   "en": "Lan says 5(x + 2) and 5x + 2 always give the same value for every x. Is Lan right? Explain in words and test one small number."
  },
  "points": [
   {
    "vi": "Dấu ngoặc khiến số 5 nhân với cả x và 2, thành 5x + 10",
    "en": "Parentheses make 5 multiply both x and 2, giving 5x + 10"
   },
   {
    "vi": "Thử x = 1: 5(1 + 2) = 15 còn 5 · 1 + 2 = 7, hai kết quả khác nhau",
    "en": "Test x = 1: 5(1 + 2) = 15 while 5 · 1 + 2 = 7, which differ"
   },
   {
    "vi": "Lan sai vì hai biểu thức lệch nhau 8 đơn vị",
    "en": "Lan is wrong because the two expressions differ by 8"
   }
  ],
  "model": {
   "vi": "Lan sai. Trong 5(x + 2), số 5 nhân với cả x lẫn 2 nên thành 5x + 10, còn 5x + 2 chỉ nhân 5 với x. Thử x = 1 thì 5(1 + 2) = 15, khác 5 · 1 + 2 = 7.",
   "en": "Lan is wrong. In 5(x + 2), 5 multiplies both x and 2 to give 5x + 10, while 5x + 2 only multiplies x by 5. For x = 1, 5(1 + 2) = 15, not 7."
  },
  "explain": {
   "vi": "Thay một số nhỏ là cách nhanh nhất để kiểm xem hai biểu thức đại số có thật sự giống nhau hay không.",
   "en": "Testing one small number is the fastest way to check whether two algebraic expressions are truly equal."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"34\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">Bằng nhau không?</text><text class=\"en\" x=\"200\" y=\"55\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">Are they equal?</text></g><line x1=\"80\" y1=\"154\" x2=\"320\" y2=\"154\" stroke=\"#475569\" stroke-width=\"4\"/><polygon points=\"200,154 184,196 216,196\" fill=\"#64748b\"/><rect x=\"44\" y=\"102\" width=\"112\" height=\"44\" rx=\"8\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"100\" y=\"131\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">5(x + 2)</text><rect x=\"244\" y=\"102\" width=\"112\" height=\"44\" rx=\"8\" fill=\"#fff7ed\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"300\" y=\"131\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#ea580c\">5x + 2</text><text x=\"200\" y=\"132\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#dc2626\">?</text></svg>",
   "alt": {
    "vi": "Hai thẻ 5(x + 2) và 5x + 2 đặt trên hai đĩa cân với dấu chấm hỏi ở giữa.",
    "en": "Two cards 5(x + 2) and 5x + 2 on balance pans with a question mark between them."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
