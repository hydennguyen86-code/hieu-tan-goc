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
    s += L(104, 44, 'Người lớn', 'Adult', 20, AMBER) + F(104, 120, '50 000 đ', 22, AMBER);
    s += L(296, 44, 'Trẻ em', 'Child', 20, LEAF) + F(296, 120, '30 000 đ', 22, LEAF);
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
    s += F(260, 54, '50 000 · 3', 24, AMBER);
    s += L(110, 118, 'x vé người lớn', 'x adult tickets', 20, MUTED) + arrow(210, 112, 250, 112, MUTED, 3) + F(320, 120, '50 000 · x', 24, AMBER);
    s += F(200, 192, '= 50 000x', 32, GREEN);
    return card(s + L(200, 230, 'không viết dấu nhân giữa số và chữ', 'no × sign between a number and a letter', 18, MUTED), 260);
  })();
  var picSum = (function () {
    var s = F(200, 40, '50 000x + 30 000y', 28, GREEN) + tick(338, 18, 0.6);
    s += F(200, 86, '80 000(x + y)', 26, RED) + cross(300, 66, 0.7);
    s += F(200, 130, 'x = 2, y = 1', 22, PURPLE);
    s += box(14, 148, 180, 74, GREEN, '#f0fdf4') + box(206, 148, 180, 74, RED, '#fef2f2');
    s += F(104, 180, '100 000 + 30 000', 18, INK) + F(104, 208, '= 130 000', 20, GREEN);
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
    var s = F(200, 36, 'x = 1, y = 2', 24, PURPLE);
    s += box(14, 56, 180, 110, GREEN, '#f0fdf4') + box(206, 56, 180, 110, RED, '#fef2f2');
    s += F(104, 96, 'x + y³', 24, GREEN) + F(104, 140, '1 + 8 = 9', 22, GREEN);
    s += F(296, 96, '(x + y)³', 24, RED) + F(296, 140, '3³ = 27', 22, RED);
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

  /* ---------- summary map ---------- */
  var figMap = (function () {
    function cell(x, y, stroke, title, l1, l2) {
      return box(x, y, 184, 150, stroke, '#fff') + L(x + 92, y + 32, title[0], title[1], 20, stroke) + F(x + 92, y + 96, l1, 20, INK) + F(x + 92, y + 132, l2, 20, stroke);
    }
    var s = '<svg viewBox="0 0 400 480" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="480" rx="16" fill="#f8fafc"/>';
    s += box(60, 14, 280, 70, PURPLE, '#faf5ff') + L(200, 44, 'chữ thay cho số', 'letters for numbers', 22, PURPLE);
    s += '<path d="M150,84 L104,160 M250,84 L296,160 M170,84 L104,318 M230,84 L296,318" stroke="#a78bfa" stroke-width="3" fill="none"/>';
    s += cell(10, 160, ORANGE, ['Giá × số lượng', 'Price × count'], '50 000x', '+ 30 000y');
    s += cell(206, 160, BLUE, ['Đọc lời', 'Read the words'], 'x + y³', '≠ (x + y)³');
    s += cell(10, 318, GREEN, ['Hình vẽ', 'Shapes'], 'a + b + a + b', '= 2(a + b)');
    s += cell(206, 318, RED, ['Thử bằng số', 'Test with numbers'], 'x = 2, y = 1', '130 000');
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'm7-algebraic-expressions',
    version: 1,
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
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Biểu thức đại số, viết biểu thức từ bài toán (Toán 7 Kết nối tri thức)', 'Algebraic expressions from word problems (Grade 7, Vietnamese)'),
        url: search('biểu thức đại số toán 7 kết nối tri thức viết biểu thức') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Viết biểu thức từ lời văn (tiếng Anh)', 'Writing expressions from words (English)'),
        url: search('writing algebraic expressions from words') }
    ],

    steps: {
      hook: {
        scenario: q('Mẹ mua vé sở thú cho x người lớn và y trẻ em. Vé người lớn 50 000 đồng, vé trẻ em 30 000 đồng. Tuấn viết số tiền là 80 000(x + y).',
          'Mum buys zoo tickets for x adults and y children. An adult ticket is 50,000 dong and a child ticket 30,000 dong. Tuan writes the cost as 80,000(x + y).'),
        figure: { svg: picHook, alt: q('Hai bảng giá: người lớn 50 000 đồng, trẻ em 30 000 đồng. Dưới là 2 vé vàng (x = 2) và 1 vé xanh (y = 1). Dòng đỏ: Tuấn viết 80 000(x + y).',
          'Two price boards: adult 50,000 dong, child 30,000 dong. Below, 2 yellow tickets (x = 2) and 1 green ticket (y = 1). Red line: Tuan writes 80,000(x + y).') },
        prompt: q('Biểu thức của Tuấn có đúng không?', 'Is Tuan\'s expression right?'),
        options: [
          { text: q('Sai, mỗi loại vé nhân với giá của nó', 'No, each kind of ticket has its own price') },
          { text: q('Đúng, vì 50 000 + 30 000 = 80 000', 'Yes, since 50,000 + 30,000 = 80,000') },
          { text: q('Chỉ đúng khi mua mỗi loại một vé', 'Only when buying one of each') }
        ],
        answer: 0,
        reveal: q('Tuấn sai. Với 2 người lớn và 1 trẻ em, mẹ trả 50 000 · 2 + 30 000 = 130 000 đồng, còn 80 000 · 3 = 240 000 đồng.\nBiểu thức đúng là 50 000x + 30 000y: mỗi loại vé nhân với giá riêng rồi mới cộng.',
          'Tuan is wrong. For 2 adults and 1 child Mum pays 50,000 · 2 + 30,000 = 130,000 dong, but 80,000 · 3 = 240,000.\nThe right expression is 50,000x + 30,000y: each kind times its own price, then add.')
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
            { svg: picPerTicket, alt: q('3 vé vàng cạnh 50 000 · 3; x vé người lớn thành 50 000 · x, viết gọn 50 000x.', '3 yellow tickets next to 50,000 · 3; x adult tickets give 50,000 · x, written 50,000x.'),
              text: q('3 vé thì 50 000 · 3. Chưa biết số vé thì gọi là x: 50 000x.', '3 tickets cost 50,000 · 3. With an unknown number x of tickets: 50,000x.') },
            { svg: picSum, alt: q('50 000x + 30 000y có dấu tích, 80 000(x + y) bị gạch. Với x = 2, y = 1: 130 000 so với 240 000.', '50,000x + 30,000y ticked, 80,000(x + y) crossed out. At x = 2, y = 1: 130,000 against 240,000.'),
              text: q('Mỗi loại vé một giá, nên cộng hai phần: 50 000x + 30 000y.', 'Each kind has its own price, so add two parts: 50,000x + 30,000y.') },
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
            { svg: picCubeTest, alt: q('Với x = 1, y = 2: x + y³ = 1 + 8 = 9, còn (x + y)³ = 27.', 'At x = 1, y = 2: x + y³ = 1 + 8 = 9, but (x + y)³ = 27.'),
              text: q('Đặt ngoặc sai là ra biểu thức khác: thử x = 1, y = 2 được 9 và 27.', 'Misplaced brackets give a different expression: at x = 1, y = 2 you get 9 and 27.') },
            { svg: picHalf, alt: q('Nửa tổng của a và b: (a + b) : 2 đúng, a + b : 2 sai. Với a = 4, b = 6: 5 và 7.', 'Half the sum of a and b: (a + b) : 2 right, a + b : 2 wrong. At a = 4, b = 6: 5 and 7.'),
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
          { type: 'callout', kind: 'myth', text: q('**“Cộng hai giá rồi nhân với tổng số vé.”** Sai, vì mỗi loại vé có giá riêng. 80 000(x + y) chỉ đúng khi không mua vé nào. Phải nhân từng loại rồi cộng: 50 000x + 30 000y.',
            '**“Add the two prices and multiply by all the tickets.”** Wrong: each kind has its own price. 80,000(x + y) is only right when nothing is bought. Multiply each kind, then add: 50,000x + 30,000y.') },
          { type: 'callout', kind: 'myth', text: q('**“Đọc chữ nào viết ngay chữ đó.”** Viết “nửa tổng của a và b” thành a + b : 2 là sai, vì phép chia làm trước phép cộng. Phần nào cần làm trước thì đặt trong ngoặc.',
            '**“Write each word as you read it.”** Writing “half the sum of a and b” as a + b : 2 is wrong, because division is done before addition. Put the part done first in brackets.') },
          { type: 'callout', kind: 'tip', text: q('Viết xong, thử ngay với một hai bộ số nhỏ: tính thẳng từ tình huống rồi so với biểu thức. Lệch một lần là biểu thức sai.',
            'When done, test with one or two small sets of numbers: work the situation out directly and compare. One mismatch means the expression is wrong.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ: giữa trên là “chữ thay cho số”, nối bốn ô: Giá × số lượng (50 000x + 30 000y), Đọc lời (x + y³ khác (x + y)³), Hình vẽ (a + b + a + b = 2(a + b)), Thử bằng số (x = 2, y = 1 được 130 000).',
            'Map: at the top “letters for numbers”, linked to four boxes: Price × count (50,000x + 30,000y), Read the words (x + y³ is not (x + y)³), Shapes (a + b + a + b = 2(a + b)), Test with numbers (x = 2, y = 1 gives 130,000).'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picPerTicket, alt: q('50 000 · x viết gọn 50 000x.', '50,000 · x written 50,000x.'), text: q('Giá một vé nhân số vé: 50 000x.', 'One ticket\'s price times the count: 50,000x.') },
          { svg: picSum, alt: q('50 000x + 30 000y, không phải 80 000(x + y).', '50,000x + 30,000y, not 80,000(x + y).'), text: q('Mỗi loại một giá thì nhân riêng rồi cộng.', 'Different prices: multiply each, then add.') },
          { svg: picTree, alt: q('Tổng của x và lập phương của y là x + y³.', 'The sum of x and the cube of y is x + y³.'), text: q('Đọc lời: tìm phần nhỏ trước, ghép sau.', 'Words: small part first, then join.') },
          { svg: picHalf, alt: q('(a + b) : 2 khác a + b : 2.', '(a + b) : 2 is not a + b : 2.'), text: q('Phần làm trước đặt trong ngoặc.', 'Brackets round what is done first.') },
          { svg: picPerim, alt: q('Chu vi 2(a + b), diện tích ab.', 'Perimeter 2(a + b), area ab.'), text: q('Chu vi là đi một vòng: 2(a + b).', 'Perimeter is one walk round: 2(a + b).') }
        ],
        links: [
          { lesson: 'm7-polynomial', note: q('Viết xong biểu thức thì bài Biểu thức đại số và đa thức một biến cho con tính giá trị của nó, thu gọn và sắp xếp nó.', 'Once the expression is written, the lesson on algebraic expressions and polynomials lets you evaluate, collect and sort it.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-half', type: 'mcq', kind: 'find-error',
            prompt: q('Lan viết “nửa tổng của a và b” là a + b : 2. Lan sai ở đâu?', 'Lan writes “half the sum of a and b” as a + b : 2. Where is her mistake?'),
            options: [
              { text: q('Thiếu ngoặc: phải là (a + b) : 2', 'Missing brackets: it should be (a + b) : 2'), correct: true, feedback: q('Đúng. Không có ngoặc thì chỉ b bị chia 2. Thử a = 4, b = 6: 7 chứ không phải 5.', 'Right. Without brackets only b is halved. Try a = 4, b = 6: 7 instead of 5.') },
              { text: q('Phải là 2(a + b)', 'It should be 2(a + b)'), feedback: q('2(a + b) là gấp đôi tổng. Nửa tổng thì chia 2.', '2(a + b) doubles the sum. Half the sum divides by 2.') },
              { text: q('Lan viết đúng', 'Lan is right'), feedback: q('Chia làm trước cộng, nên a + b : 2 = a + (b : 2). Đó không phải nửa tổng.', 'Division comes before addition, so a + b : 2 = a + (b : 2). That is not half the sum.') }
            ],
            explain: q('Cụm “nửa tổng” tác động lên cả tổng, nên tổng phải được đặt trong ngoặc.', '“Half the sum” acts on the whole sum, so the sum goes in brackets.') },

          { id: 'p-price-up', type: 'mcq', kind: 'what-if',
            prompt: q('Tiền vé sở thú là 50 000x + 30 000y. Nếu vé trẻ em tăng thêm 5 000 đồng thì biểu thức mới là gì?', 'The zoo cost is 50,000x + 30,000y. If a child ticket goes up by 5,000 dong, what is the new expression?'),
            options: [
              { text: q('50 000x + 35 000y', '50,000x + 35,000y'), correct: true, feedback: q('Đúng. Giá mỗi vé trẻ em thành 35 000 đồng, nhân với y vé.', 'Right. Each child ticket is now 35,000, times y tickets.') },
              { text: q('50 000x + 30 000y + 5 000', '50,000x + 30,000y + 5,000'), feedback: q('Như vậy chỉ thêm 5 000 cho cả nhóm. Mỗi vé trẻ em đều tăng, nên thêm 5 000y.', 'That adds 5,000 once. Every child ticket rises, so it adds 5,000y.') },
              { text: q('55 000x + 35 000y', '55,000x + 35,000y'), feedback: q('Vé người lớn không đổi giá. Chỉ phần của y thay đổi.', 'Adult tickets keep their price. Only the y part changes.') }
            ],
            explain: q('Đổi giá một loại vé thì chỉ đổi hệ số đứng trước chữ của loại vé đó.', 'Changing one price changes only the number in front of that ticket\'s letter.') },

          { id: 'p-match', type: 'classify', kind: 'explain',
            prompt: q('Xếp mỗi câu vào biểu thức đúng của nó.', 'Match each phrase to its expression.'),
            buckets: [ { id: 'small', label: q('x + y²', 'x + y²') }, { id: 'big', label: q('(x + y)²', '(x + y)²') } ],
            items: [
              { text: q('bình phương của y, cộng thêm x', 'the square of y, plus x'), bucket: 'small', feedback: q('Chỉ y được bình phương, rồi cộng x: x + y².', 'Only y is squared, then x is added: x + y².') },
              { text: q('bình phương của tổng x và y', 'the square of the sum of x and y'), bucket: 'big', feedback: q('Cộng trước rồi bình phương cả tổng: (x + y)².', 'Add first, then square the whole sum: (x + y)².') },
              { text: q('x cộng với tích y · y', 'x plus the product y · y'), bucket: 'small', feedback: q('y · y = y², cộng x được x + y².', 'y · y = y²; adding x gives x + y².') },
              { text: q('tổng x + y nhân với chính nó', 'the sum x + y times itself'), bucket: 'big', feedback: q('(x + y)(x + y) = (x + y)².', '(x + y)(x + y) = (x + y)².') }
            ],
            explain: q('Xem phép tính cuối cùng: cộng (x + y²) hay bình phương ((x + y)²).', 'Look at the last operation: an addition (x + y²) or a square ((x + y)²).') },

          { id: 'p-shorthand', type: 'mcq', kind: 'explain',
            prompt: q('Viết gọn 1 · x · y và 3 · a · b theo quy ước nào là đúng?', 'Which is the correct shorthand for 1 · x · y and 3 · a · b?'),
            options: [
              { text: q('xy và 3ab', 'xy and 3ab'), correct: true, feedback: q('Đúng. Bỏ dấu nhân và bỏ thừa số 1.', 'Right. Drop the × signs and the factor 1.') },
              { text: q('1xy và 3ab', '1xy and 3ab'), feedback: q('Thừa số 1 không cần viết: 1xy viết là xy.', 'The factor 1 is not written: 1xy is just xy.') },
              { text: q('xy và ab3', 'xy and ab3'), feedback: q('Số viết trước chữ: 3ab. Viết ab3 dễ đọc nhầm thành luỹ thừa.', 'The number goes before the letters: 3ab. ab3 is easily misread.') }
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
            explain: q('12 · 2 + 3 = 24 + 3 = 27 km.', '12 · 2 + 3 = 24 + 3 = 27 km.') }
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
              { text: q('2x + 8', '2x + 8'), feedback: q('Con rào hai cạnh dài và một cạnh rộng. Hình vẽ cho thấy rào hai cạnh rộng x.', 'You fenced two long sides and one short. The picture shows two short sides x.') },
              { text: q('x(x + 4)', 'x(x + 4)'), feedback: q('Đó là diện tích vườn, không phải độ dài hàng rào.', 'That is the garden\'s area, not the fence length.') }
            ],
            explain: q('Đi dọc hàng rào: x, rồi x + 4, rồi x. Cộng lại được 3x + 4 (m).', 'Walk along the fence: x, then x + 4, then x. Together 3x + 4 (m).') },

          { id: 'a-age', type: 'mcq', kind: 'real-world',
            prompt: q('Năm nay con x tuổi, mẹ hơn con 25 tuổi. Biểu thức nào là tuổi mẹ sau 5 năm nữa?', 'You are x years old and Mum is 25 years older. Which expression is Mum\'s age in 5 years?'),
            options: [
              { text: q('x + 30', 'x + 30'), correct: true, feedback: q('Đúng. Mẹ nay x + 25 tuổi, sau 5 năm là x + 25 + 5 = x + 30.', 'Right. Mum is x + 25 now, and x + 25 + 5 = x + 30 in 5 years.') },
              { text: q('x + 25', 'x + 25'), feedback: q('Đó là tuổi mẹ năm nay. Sau 5 năm phải cộng thêm 5.', 'That is Mum\'s age now. Add 5 for five years later.') },
              { text: q('25x + 5', '25x + 5'), feedback: q('“Hơn 25 tuổi” là cộng 25, không phải nhân 25. Thử x = 10: mẹ 35 tuổi chứ không phải 250.', '“25 years older” means add 25, not times 25. Try x = 10: Mum is 35, not 250.') },
              { text: q('x + 20', 'x + 20'), feedback: q('Sau 5 năm tuổi tăng thêm 5, không giảm 5.', 'In 5 years the age goes up by 5, not down.') }
            ],
            explain: q('Tuổi mẹ nay: x + 25. Sau 5 năm: (x + 25) + 5 = x + 30.', 'Mum now: x + 25. In 5 years: (x + 25) + 5 = x + 30.') }
        ],
        mission: q('Con chọn ba món đồ ở nhà có giá khác nhau, gọi số lượng mỗi món là a, b, c, rồi viết biểu thức tổng tiền. Thử lại với một bộ số do bố mẹ chọn.',
          'Pick three things at home with different prices, call how many of each a, b and c, and write the total cost as an expression. Test it with numbers a parent chooses.')
      },

      review: {
        cards: [
          { id: 'ae7-price', front: q('Vì sao tiền vé không phải 80 000(x + y)?', 'Why is the ticket cost not 80,000(x + y)?'),
            back: q('Vì vé người lớn và trẻ em giá khác nhau. Đúng là 50 000x + 30 000y.', 'Adult and child tickets cost different amounts. It is 50,000x + 30,000y.'),
            figure: { svg: picSum, alt: q('130 000 so với 240 000 khi x = 2, y = 1.', '130,000 against 240,000 when x = 2, y = 1.') } },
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
