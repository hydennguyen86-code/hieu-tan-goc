/* Thi thử tháng 3 · Toán 7 (Kết nối tri thức, tập hai): Chương VIII · Bài 29 Làm quen với biến cố, Bài 30 Làm quen với
 * xác suất của biến cố; Chương IX · Bài 31 Quan hệ giữa góc và cạnh đối diện trong một tam giác, Bài 32 Quan hệ giữa
 * đường vuông góc và đường xiên.
 * 22 câu trắc nghiệm (7 điểm) + 3 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước).
 * Thuật ngữ theo các bài "Biến cố và xác suất" và "Quan hệ giữa góc và cạnh, ba cạnh của một tam giác" của app:
 * biến cố chắc chắn / không thể / ngẫu nhiên, đồng khả năng, 1/k; góc đối diện, đường vuông góc, đường xiên.
 * Hình: tam giác vẽ đúng tỉ lệ ba cạnh, vòng quay chia đều, AH vuông góc với d (tests/exams-t3-5.test.js đo lại).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, onCircle = KL.svg.onCircle, arrow = KL.svg.arrow;
  var INK = '#1e293b', BLUE = '#1d4ed8', RED = '#dc2626';
  var LBL = { size: 20, weight: 800, fill: INK };

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, pVi, pEn, options, eVi, eEn, figure) {
    var x = { id: id, type: 'mcq', kind: kind, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }
  var OK = ['Đúng.', 'Correct.'];
  function ok(vi, en, fbVi, fbEn) { return o(vi, en, fbVi || OK[0], fbEn || OK[1], true); }
  function fig(svg, altVi, altEn) { return { svg: svg, alt: { vi: altVi, en: altEn } }; }
  function r2(v) { return Math.round(v * 100) / 100; }

  /* ---------- hình: vòng quay chia 5 phần bằng nhau, ghi 1–5 ---------- */
  var SPIN_N = 5, SPIN_FILL = ['#fca5a5', '#fde68a', '#bbf7d0', '#bfdbfe', '#ddd6fe'];
  var figSpinner = (function () {
    var cx = 200, cy = 112, r = 92, s = '';
    for (var i = 0; i < SPIN_N; i++) {
      var a = onCircle(cx, cy, r, i * 360 / SPIN_N), b = onCircle(cx, cy, r, (i + 1) * 360 / SPIN_N), m = onCircle(cx, cy, r * 0.62, (i + 0.5) * 360 / SPIN_N);
      s += '<path class="sector" d="M' + cx + ',' + cy + ' L' + a.x + ',' + a.y + ' A' + r + ',' + r + ' 0 0 1 ' + b.x + ',' + b.y + ' Z" fill="' + SPIN_FILL[i] + '" stroke="' + INK + '" stroke-width="2.5"/>' +
        T(m.x, m.y + 9, String(i + 1), '', { size: 26, weight: 900, fill: INK });
    }
    var tip = onCircle(cx, cy, r * 0.8, 230);   // kim chỉ vào giữa ô số 4 nhưng lệch khỏi chữ số, có đầu mũi tên
    s += arrow(cx, cy, tip.x, tip.y, INK, 6) + '<circle cx="' + cx + '" cy="' + cy + '" r="9" fill="' + INK + '"/>';
    return card(s, 224);
  })();
  var spinFig = fig(figSpinner, 'Vòng quay hình tròn chia 5 phần bằng nhau, ghi các số 1, 2, 3, 4, 5. Ở tâm có mũi tên quay được, đang chỉ vào ô số 4.', 'A spinner split into 5 equal parts numbered 1 to 5, with an arrow at the centre, now pointing into part 4.');

  /* ---------- hình: hộp 4 bi đỏ, 1 bi xanh ---------- */
  var MARBLES = ['red', 'red', 'blue', 'red', 'red'];
  var figMarbles = card('<path d="M90,50 V180 H310 V50" fill="#fef3c7" stroke="#92400e" stroke-width="5" stroke-linejoin="round"/>' +
    MARBLES.map(function (c, i) { var x = 120 + i * 40; return '<circle class="marble" data-color="' + c + '" cx="' + x + '" cy="156" r="17" fill="' + (c === 'red' ? '#ef4444' : '#3b82f6') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }).join(''), 200);

  /* ---------- hình: tam giác ABC vẽ đúng tỉ lệ AB = 5, BC = 8, CA = 6 (cm) ---------- */
  var TRI = (function () {
    var a = 8, c = 5, b = 6, k = 36, B = [200 - a * k / 2, 190], C = [200 + a * k / 2, 190];
    var x = (c * c - b * b + a * a) / (2 * a), h = Math.sqrt(c * c - x * x);
    return { A: [r2(B[0] + x * k), r2(190 - h * k)], B: B, C: C };
  })();
  var figTri = card('<polygon class="tri" points="' + [TRI.A, TRI.B, TRI.C].map(function (p) { return p.join(','); }).join(' ') + '" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3.5" stroke-linejoin="round"/>' +
    T(TRI.A[0], TRI.A[1] - 10, 'A', '', LBL) + T(TRI.B[0] - 14, 206, 'B', '', LBL) + T(TRI.C[0] + 14, 206, 'C', '', LBL) +
    T(200, 214, '8 cm', '', LBL) + T(r2((TRI.A[0] + TRI.B[0]) / 2) - 34, r2((TRI.A[1] + TRI.B[1]) / 2), '5 cm', '', LBL) + T(r2((TRI.A[0] + TRI.C[0]) / 2) + 36, r2((TRI.A[1] + TRI.C[1]) / 2), '6 cm', '', LBL), 226);

  /* ---------- hình: điểm A, đường thẳng d (bờ kênh), AH ⊥ d, hai đường xiên AM, AN ---------- */
  var PERP = { A: [130, 46], H: [130, 170], M: [236, 170], N: [340, 170] };
  var figPaths = card('<rect x="0" y="170" width="400" height="44" fill="#bfdbfe"/><line x1="16" y1="170" x2="384" y2="170" stroke="' + BLUE + '" stroke-width="3"/>' +
    '<line x1="' + PERP.A[0] + '" y1="' + PERP.A[1] + '" x2="' + PERP.H[0] + '" y2="' + PERP.H[1] + '" stroke="' + RED + '" stroke-width="3.5"/>' +
    '<line x1="' + PERP.A[0] + '" y1="' + PERP.A[1] + '" x2="' + PERP.M[0] + '" y2="' + PERP.M[1] + '" stroke="#15803d" stroke-width="3.5"/>' +
    '<line x1="' + PERP.A[0] + '" y1="' + PERP.A[1] + '" x2="' + PERP.N[0] + '" y2="' + PERP.N[1] + '" stroke="#7c3aed" stroke-width="3.5"/>' +
    '<path d="M' + (PERP.H[0] + 12) + ',170 v-12 h-12" fill="none" stroke="' + INK + '" stroke-width="2"/>' +
    '<circle cx="' + PERP.A[0] + '" cy="' + PERP.A[1] + '" r="5" fill="' + INK + '"/>' + T(PERP.A[0] - 18, PERP.A[1] + 4, 'A', '', LBL) +
    T(PERP.H[0], 196, 'H', '', LBL) + T(PERP.M[0], 196, 'M', '', LBL) + T(PERP.N[0], 196, 'N', '', LBL) + T(30, 160, 'd', '', { size: 20, weight: 800, fill: BLUE }), 214);

  /* ---------- hình m7-gr-perp: AH ⊥ d tại H, B trên d khác H (bài m7-geo-real) ---------- */
  var GRP = { A: [150, 46], H: [150, 166], B: [300, 166] };
  var figGrPerp = card('<line x1="16" y1="166" x2="384" y2="166" stroke="' + INK + '" stroke-width="3"/>' + T(30, 156, 'd', '', LBL) +
    '<line x1="150" y1="46" x2="150" y2="166" stroke="' + RED + '" stroke-width="3.5"/><line x1="150" y1="46" x2="300" y2="166" stroke="#15803d" stroke-width="3.5"/>' +
    '<path d="M162,166 v-12 h-12" fill="none" stroke="' + INK + '" stroke-width="2"/>' +
    '<circle cx="150" cy="46" r="5" fill="' + INK + '"/><circle cx="150" cy="166" r="4.5" fill="' + INK + '"/><circle cx="300" cy="166" r="4.5" fill="' + INK + '"/>' +
    T(132, 50, 'A', '', LBL) + T(150, 194, 'H', '', LBL) + T(300, 194, 'B', '', LBL), 214);

  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Làm quen với biến cố (Bài 29)', en: 'Part 1 · Events (Lesson 29)' },
      recap: [
        { vi: '**Biến cố chắc chắn** luôn xảy ra; **biến cố không thể** không bao giờ xảy ra; **biến cố ngẫu nhiên** có thể xảy ra, có thể không, không biết trước.', en: 'A **certain event** always happens; an **impossible event** never happens; a **random event** may or may not happen.' },
        { vi: 'Xét mọi kết quả có thể. Nếu tất cả làm biến cố xảy ra thì là chắc chắn, không kết quả nào thì không thể, còn lại là ngẫu nhiên.', en: 'Check every possible outcome: all of them → certain; none → impossible; some → random.' }
      ],
      items: [
        q('m7-ev-sure', 'explain', 'Hộp có 5 tấm thẻ ghi 2, 4, 6, 8, 10. Rút ngẫu nhiên một thẻ. Biến cố "Rút được thẻ ghi số chẵn" là biến cố gì?', 'A box has 5 cards: 2, 4, 6, 8, 10. One is drawn at random. What kind of event is "the card shows an even number"?', [
          ok('Biến cố chắc chắn', 'Certain'),
          o('Biến cố ngẫu nhiên', 'Random', 'Con nghĩ cứ rút ngẫu nhiên là biến cố ngẫu nhiên. Nhưng thẻ nào cũng ghi số chẵn, nên biến cố luôn xảy ra.', 'Drawing at random does not make every event random. Every card is even, so it always happens.'),
          o('Biến cố không thể', 'Impossible', 'Mọi thẻ đều là số chẵn, nên rút thẻ nào biến cố cũng xảy ra.', 'Every card is even, so the event happens whatever you draw.')
        ], 'Cả 5 kết quả đều làm biến cố xảy ra, nên đây là biến cố chắc chắn.', 'All 5 outcomes make it happen: a certain event.'),
        q('m7-ev-seven', 'explain', 'Gieo một con xúc xắc. Biến cố "Mặt xuất hiện có 7 chấm" là biến cố gì?', 'A dice is rolled. What kind of event is "the top face shows 7 dots"?', [
          ok('Biến cố không thể', 'Impossible'),
          o('Biến cố ngẫu nhiên', 'Random', 'Con nghĩ biến cố này chỉ hiếm. Thật ra xúc xắc chỉ có mặt 1 đến 6 chấm, nên nó không bao giờ xảy ra.', 'You thought it is just rare. A dice only has 1 to 6 dots, so it never happens.'),
          o('Biến cố chắc chắn', 'Certain', 'Không mặt nào có 7 chấm, nên biến cố không bao giờ xảy ra.', 'No face has 7 dots, so it never happens.')
        ], 'Không kết quả nào làm biến cố xảy ra, nên đây là biến cố không thể.', 'No outcome makes it happen: an impossible event.'),
        q('m7-ev-twelve', 'explain', 'Gieo hai con xúc xắc. Biến cố "Tổng số chấm bằng 12" là biến cố gì?', 'Two dice are rolled. What kind of event is "the total is 12"?', [
          ok('Biến cố ngẫu nhiên', 'Random'),
          o('Biến cố không thể', 'Impossible', 'Hiếm khi xảy ra không có nghĩa là không thể. Hai mặt 6 chấm cho tổng 12, vẫn có lúc xảy ra.', 'Rare is not impossible. Two sixes make 12, and that does happen sometimes.'),
          o('Biến cố chắc chắn', 'Certain', 'Tổng có thể là 2, 3, … chứ không phải lúc nào cũng 12.', 'The total can be 2, 3, … so it is not always 12.')
        ], 'Có kết quả cho tổng 12 (6 và 6), có kết quả không. Đó là biến cố ngẫu nhiên.', 'Some outcomes give 12 (6 and 6), others do not: a random event.'),
        q('m7-ev-which', 'explain', 'Biến cố nào dưới đây là biến cố ngẫu nhiên?', 'Which of these is a random event?', [
          ok('Tung đồng xu được mặt ngửa', 'A coin lands heads'),
          o('Gieo xúc xắc được số chấm nhỏ hơn 7', 'A dice shows fewer than 7 dots', 'Mặt nào cũng có ít hơn 7 chấm, nên biến cố này luôn xảy ra, tức là biến cố chắc chắn.', 'Every face has fewer than 7 dots, so it always happens: certain.'),
          o('Hộp toàn bi xanh, lấy được bi đỏ', 'From a box of only blue marbles, you get red', 'Hộp không có bi đỏ, nên biến cố này không bao giờ xảy ra, tức là biến cố không thể.', 'There is no red marble, so it never happens: impossible.')
        ], 'Tung đồng xu có thể ra ngửa, có thể ra sấp, không biết trước, nên đây là biến cố ngẫu nhiên.', 'A coin may land heads or tails, we cannot know: random.'),
        q('m7-ev-spinner', 'explain', 'Quay mũi tên của vòng quay trong hình. Biến cố "Mũi tên dừng ở ô ghi số lớn hơn 5" là biến cố gì?', 'Spin the arrow on the spinner shown. What kind of event is "it stops on a number greater than 5"?', [
          ok('Biến cố không thể', 'Impossible'),
          o('Biến cố ngẫu nhiên', 'Random', 'Vòng quay chỉ có các số 1 đến 5. Không ô nào lớn hơn 5, nên không bao giờ xảy ra.', 'The spinner only has 1 to 5. No part is greater than 5, so it never happens.'),
          o('Biến cố chắc chắn', 'Certain', 'Con nhầm "lớn hơn 5" với "không lớn hơn 5". Không ô nào ghi số lớn hơn 5.', 'You mixed up "greater than 5" with "not greater than 5". No part is greater than 5.')
        ], 'Các ô ghi 1, 2, 3, 4, 5, không ô nào lớn hơn 5, nên đây là biến cố không thể.', 'The parts are 1 to 5; none is greater than 5: impossible.', spinFig)
      ] },
    { title: { vi: 'Phần 2 · Làm quen với xác suất của biến cố (Bài 30)', en: 'Part 2 · Probability of an event (Lesson 30)' },
      recap: [
        { vi: '**Xác suất** là số từ 0 đến 1 đo khả năng xảy ra của biến cố. Biến cố chắc chắn có xác suất 1, biến cố không thể có xác suất 0.', en: '**Probability** is a number from 0 to 1. A certain event has probability 1, an impossible event 0.' },
        { vi: 'Có k biến cố **đồng khả năng** và luôn xảy ra đúng một biến cố trong số đó thì xác suất mỗi biến cố là 1/k.', en: 'If k events are **equally likely** and exactly one always happens, each has probability 1/k.' }
      ],
      items: [
        q('m7-p-die', 'compute', 'Gieo một con xúc xắc cân đối. Xác suất xuất hiện mặt 5 chấm là bao nhiêu?', 'A fair dice is rolled. What is the probability of 5 dots?', [
          ok('1/6', '1/6'),
          o('5/6', '5/6', 'Con lấy số chấm (5) làm tử số. Sáu mặt đồng khả năng, mặt 5 chấm chỉ là một trong sáu.', 'You used the number of dots as the top. Six faces are equally likely; 5 is one of six.'),
          o('1/5', '1/5', 'Con lấy số chấm làm mẫu số. Mẫu số là số mặt đồng khả năng, tức là 6.', 'You used the number of dots as the bottom. The bottom is the number of faces: 6.')
        ], 'Sáu mặt đồng khả năng, luôn xuất hiện đúng một mặt, nên mỗi mặt có xác suất 1/6.', 'Six equally likely faces, exactly one shows: each has 1/6.'),
        q('m7-p-spinner', 'compute', 'Vòng quay trong hình chia 5 phần bằng nhau. Xác suất mũi tên dừng ở ô số 2 là bao nhiêu?', 'The spinner has 5 equal parts. What is the probability that the arrow stops on 2?', [
          ok('1/5', '1/5'),
          o('2/5', '2/5', 'Con lấy số ghi trên ô (2) làm tử số. Ô số 2 chỉ là một trong 5 phần bằng nhau.', 'You used the number on the part as the top. Part 2 is just one of 5 equal parts.'),
          o('1/2', '1/2', 'Con nghĩ "dừng ở 2 hoặc không" nên là 1/2. Hai khả năng đó không đồng khả năng.', 'You thought "2 or not 2" gives 1/2. Those two are not equally likely.')
        ], 'Năm phần bằng nhau, đồng khả năng, nên mỗi phần có xác suất 1/5. Đừng dùng con số ghi trên ô.', 'Five equal parts, equally likely: 1/5 each. Ignore the number written on the part.', spinFig),
        q('m7-p-streak', 'what-if', 'Tung một đồng xu cân đối 3 lần liền đều được mặt sấp. Ở lần tung thứ tư, xác suất được mặt ngửa là bao nhiêu?', 'A fair coin lands tails 3 times in a row. On the fourth toss, what is the probability of heads?', [
          ok('1/2', '1/2'),
          o('Lớn hơn 1/2', 'More than 1/2', 'Con nghĩ mặt ngửa "đến lượt". Đồng xu không nhớ các lần trước; lần nào hai mặt cũng đồng khả năng.', 'You thought heads is "due". A coin has no memory; each toss is still 50–50.'),
          o('1/4', '1/4', 'Con chia cho 4 vì đây là lần tung thứ tư. Mỗi lần tung chỉ có 2 mặt đồng khả năng.', 'You divided by 4 for the fourth toss. Each toss has just 2 equally likely sides.')
        ], 'Mỗi lần tung là một phép thử mới. Hai mặt đồng khả năng nên xác suất mặt ngửa vẫn là 1/2.', 'Each toss is new: two equally likely sides, so heads is still 1/2.'),
        q('m7-p-not', 'explain', 'Số nào dưới đây **không thể** là xác suất của một biến cố?', 'Which number **cannot** be the probability of an event?', [
          ok('4/3', '4/3', 'Đúng. 4/3 lớn hơn 1, mà xác suất không bao giờ lớn hơn 1.', 'Correct. 4/3 is more than 1, and a probability is never more than 1.'),
          o('0', '0', 'Xác suất 0 là của biến cố không thể. Số 0 vẫn là một xác suất.', '0 is the probability of an impossible event. It is a valid probability.'),
          o('0,3', '0.3', '0,3 nằm giữa 0 và 1 nên có thể là xác suất.', '0.3 lies between 0 and 1, so it can be a probability.'),
          o('60%', '60%', '60% = 0,6, nằm giữa 0 và 1. Xác suất viết được dưới dạng phần trăm.', '60% = 0.6, between 0 and 1. Probabilities can be written as percentages.')
        ], 'Xác suất luôn nằm từ 0 đến 1 (từ 0% đến 100%).', 'A probability is always from 0 to 1 (0% to 100%).'),
        q('m7-p-even', 'compute', 'Gieo một con xúc xắc cân đối. Xác suất của biến cố "Số chấm xuất hiện là số chẵn" là bao nhiêu?', 'A fair dice is rolled. What is the probability that the number of dots is even?', [
          ok('1/2', '1/2'),
          o('1/6', '1/6', 'Con tính như cho một mặt. Biến cố này gồm ba mặt 2, 4, 6.', 'That is for one face. This event covers three faces: 2, 4, 6.'),
          o('1/3', '1/3', 'Con đếm được 3 mặt chẵn rồi lấy 1/3. Phải so "chẵn" với "lẻ", hai biến cố này đồng khả năng.', 'You counted 3 even faces and took 1/3. Compare "even" with "odd": two equally likely events.')
        ], '"Chẵn" và "lẻ" đồng khả năng (mỗi loại 3 mặt), luôn xảy ra đúng một. Vậy mỗi biến cố có xác suất 1/2.', '"Even" and "odd" are equally likely (3 faces each) and one always happens: 1/2 each.'),
        q('m7-p-marbles', 'explain', 'Hộp có các viên bi cùng cỡ như hình. Lấy ngẫu nhiên một viên. Biến cố nào có nhiều khả năng xảy ra hơn?', 'The box holds the same-sized marbles shown. One is taken at random. Which event is more likely?', [
          ok('Lấy được bi đỏ', 'Getting a red marble'),
          o('Lấy được bi xanh', 'Getting a blue marble', 'Chỉ có 1 bi xanh, mà có tới 4 bi đỏ. Bi xanh ít khả năng hơn.', 'There is 1 blue and 4 red. Blue is less likely.'),
          o('Hai biến cố đồng khả năng', 'They are equally likely', 'Con nghĩ có 2 màu nên mỗi màu 1/2. Chỉ dùng 1/k khi các biến cố đồng khả năng; ở đây đỏ nhiều hơn hẳn.', 'Two colours does not mean 1/2 each. 1/k only works for equally likely events; here red is far more common.')
        ], 'Có 4 bi đỏ và 1 bi xanh. Mỗi viên đồng khả năng, nên rút được bi đỏ có nhiều khả năng hơn.', 'There are 4 red and 1 blue. Each marble is equally likely, so red is more likely.',
          fig(figMarbles, 'Hộp có 5 viên bi cùng cỡ: 4 viên màu đỏ và 1 viên màu xanh.', 'A box with 5 same-sized marbles: 4 red and 1 blue.')),
        q('m7-p-groups', 'real-world', 'Cô làm 3 lá thăm giống nhau, mỗi lá ghi tên một tổ (Tổ 1, Tổ 2, Tổ 3), rồi rút ngẫu nhiên một lá để chọn tổ trực nhật. Xác suất Tổ 2 được chọn là bao nhiêu?', 'The teacher writes the names of 3 groups on 3 identical slips and draws one at random. What is the probability that Group 2 is chosen?', [
          ok('1/3', '1/3'),
          o('2/3', '2/3', 'Con lấy số thứ tự của tổ (2) làm tử số. Tổ 2 chỉ là một trong 3 lá thăm.', 'You used the group number 2 as the top. Group 2 is just one of 3 slips.'),
          o('1/2', '1/2', 'Con nghĩ "được chọn hoặc không" nên là 1/2. Hai khả năng đó không đồng khả năng.', '"Chosen or not" are not equally likely, so it is not 1/2.')
        ], 'Ba lá thăm giống nhau nên đồng khả năng, mỗi tổ có xác suất 1/3.', 'Three identical slips are equally likely: 1/3 each.'),
        q('m7-p-sure', 'explain', 'Xác suất của một biến cố chắc chắn bằng bao nhiêu?', 'What is the probability of a certain event?', [
          ok('1', '1'),
          o('0', '0', 'Xác suất 0 là của biến cố không thể. Biến cố chắc chắn có xác suất cao nhất là 1.', '0 is for an impossible event. A certain event has the highest value, 1.'),
          o('100', '100', 'Con nhầm với phần trăm. 100% = 1; xác suất không bao giờ lớn hơn 1.', 'You mixed it up with percent. 100% = 1; a probability is never more than 1.')
        ], 'Biến cố chắc chắn có xác suất 1 (100%), biến cố không thể có xác suất 0.', 'Certain: 1 (100%); impossible: 0.')
      ] },
    { title: { vi: 'Phần 3 · Góc và cạnh đối diện trong tam giác (Bài 31)', en: 'Part 3 · Angles and opposite sides in a triangle (Lesson 31)' },
      recap: [
        { vi: 'Trong một tam giác, góc đối diện với cạnh lớn hơn là góc lớn hơn; cạnh đối diện với góc lớn hơn là cạnh lớn hơn.', en: 'In a triangle, the larger side is opposite the larger angle, and the larger angle is opposite the larger side.' },
        { vi: '∠A đối diện cạnh BC, ∠B đối diện cạnh CA, ∠C đối diện cạnh AB.', en: '∠A is opposite BC, ∠B opposite CA, ∠C opposite AB.' }
      ],
      items: [
        q('m7-tri-angle', 'explain', 'Tam giác ABC trong hình có AB = 5 cm, BC = 8 cm, CA = 6 cm. Góc nào lớn nhất?', 'Triangle ABC has AB = 5 cm, BC = 8 cm, CA = 6 cm. Which angle is largest?', [
          ok('∠A', '∠A'),
          o('∠B', '∠B', 'Con chọn góc ở một đầu cạnh dài nhất BC. Góc lớn nhất là góc đối diện cạnh BC, tức ∠A.', 'You chose an angle at one end of the longest side BC. The largest angle is opposite BC: ∠A.'),
          o('∠C', '∠C', '∠C đối diện cạnh AB = 5 cm, cạnh nhỏ nhất, nên ∠C là góc nhỏ nhất.', '∠C is opposite AB = 5 cm, the shortest side, so ∠C is the smallest.')
        ], 'BC = 8 cm là cạnh lớn nhất, góc đối diện nó là ∠A, nên ∠A lớn nhất.', 'BC = 8 cm is the longest side; the angle opposite it, ∠A, is the largest.',
          fig(figTri, 'Tam giác ABC vẽ đúng tỉ lệ: đáy BC dài 8 cm, cạnh AB dài 5 cm, cạnh AC dài 6 cm.', 'Triangle ABC to scale: base BC 8 cm, AB 5 cm, AC 6 cm.')),
        q('m7-tri-side', 'compute', 'Tam giác MNP có ∠M = 50°, ∠N = 70°. Cạnh nào lớn nhất?', 'Triangle MNP has ∠M = 50° and ∠N = 70°. Which side is longest?', [
          ok('MP', 'MP'),
          o('NP', 'NP', 'NP đối diện ∠M = 50°, là góc nhỏ nhất, nên NP là cạnh nhỏ nhất.', 'NP is opposite ∠M = 50°, the smallest angle, so NP is the shortest.'),
          o('MN', 'MN', 'MN đối diện ∠P. Tính ∠P = 180° − 50° − 70° = 60°, nhỏ hơn ∠N, nên MN không lớn nhất.', 'MN is opposite ∠P = 180° − 50° − 70° = 60°, less than ∠N, so MN is not the longest.')
        ], '∠P = 60°. Góc lớn nhất là ∠N = 70°, cạnh đối diện ∠N là MP.', '∠P = 60°. The largest angle is ∠N = 70°; the side opposite it is MP.'),
        q('m7-tri-right', 'explain', 'Tam giác ABC vuông tại A. Cạnh nào lớn nhất?', 'Triangle ABC has a right angle at A. Which side is longest?', [
          ok('BC', 'BC'),
          o('AB', 'AB', 'AB là cạnh góc vuông, đối diện góc nhọn C. Cạnh lớn nhất đối diện góc vuông A.', 'AB is a leg, opposite the acute angle C. The longest side is opposite the right angle.'),
          o('AC', 'AC', 'AC là cạnh góc vuông, đối diện góc nhọn B. Cạnh lớn nhất là cạnh huyền BC.', 'AC is a leg, opposite the acute angle B. The longest side is the hypotenuse BC.')
        ], 'Góc vuông là góc lớn nhất (hai góc kia nhọn), nên cạnh huyền BC đối diện nó là cạnh lớn nhất.', 'The right angle is the largest (the others are acute), so the hypotenuse BC is the longest.'),
        q('m7-tri-order', 'compute', 'Tam giác DEF có DE = 7 cm, EF = 5 cm, DF = 9 cm. Dãy nào xếp ba góc từ bé đến lớn?', 'Triangle DEF has DE = 7 cm, EF = 5 cm, DF = 9 cm. Which list orders the angles from smallest to largest?', [
          ok('∠D < ∠F < ∠E', '∠D < ∠F < ∠E'),
          o('∠E < ∠F < ∠D', '∠E < ∠F < ∠D', 'Con xếp ngược rồi, góc đối diện cạnh lớn lại xếp là góc nhỏ. Cạnh lớn hơn thì góc đối diện lớn hơn.', 'Backwards: a longer side has a larger opposite angle, not a smaller one.'),
          o('∠F < ∠D < ∠E', '∠F < ∠D < ∠E', 'Con ghép nhầm góc với cạnh. ∠D đối diện EF = 5 cm, cạnh nhỏ nhất, nên ∠D nhỏ nhất.', 'You paired angles with the wrong sides. ∠D is opposite EF = 5 cm, the shortest, so ∠D is smallest.')
        ], '∠D đối diện EF = 5, ∠F đối diện DE = 7, ∠E đối diện DF = 9. Vì 5 < 7 < 9 nên ∠D < ∠F < ∠E.', '∠D faces 5, ∠F faces 7, ∠E faces 9; so ∠D < ∠F < ∠E.'),
        q('m7-tri-iso', 'compute', 'Tam giác ABC có ∠B = ∠C = 40°. So sánh AB và BC.', 'Triangle ABC has ∠B = ∠C = 40°. Compare AB and BC.', [
          ok('AB < BC', 'AB < BC'),
          o('AB = BC', 'AB = BC', 'Tam giác cân tại A nên AB = AC, chứ không phải AB = BC.', 'The triangle is isosceles at A, so AB = AC, not AB = BC.'),
          o('AB > BC', 'AB > BC', 'AB đối diện ∠C = 40°, còn BC đối diện ∠A = 100°. Góc lớn hơn thì cạnh đối diện lớn hơn.', 'AB faces ∠C = 40° and BC faces ∠A = 100°. The larger angle has the longer side.')
        ], '∠A = 180° − 40° − 40° = 100°. BC đối diện ∠A = 100°, AB đối diện ∠C = 40°, nên AB < BC.', '∠A = 100°. BC faces 100°, AB faces 40°, so AB < BC.')
      ] },
    { title: { vi: 'Phần 4 · Đường vuông góc và đường xiên (Bài 32)', en: 'Part 4 · Perpendiculars and obliques (Lesson 32)' },
      recap: [
        { vi: 'Từ điểm A nằm ngoài đường thẳng d, kẻ AH ⊥ d (H ∈ d) và đường xiên AM (M ∈ d, M ≠ H) thì AH < AM. Đường vuông góc ngắn hơn mọi đường xiên.', en: 'From A not on line d, with AH ⊥ d and any oblique AM (M ≠ H): AH < AM. The perpendicular is shorter than every oblique.' },
        { vi: 'Độ dài AH gọi là **khoảng cách** từ điểm A đến đường thẳng d.', en: 'The length AH is the **distance** from A to line d.' }
      ],
      items: [
        q('m7-perp', 'explain', 'Từ điểm A nằm ngoài đường thẳng d, kẻ AH vuông góc với d tại H. Lấy điểm M trên d, M khác H. So sánh AH và AM.', 'From A, not on line d, draw AH perpendicular to d at H. Take M on d, M ≠ H. Compare AH and AM.', [
          ok('AH < AM', 'AH < AM'),
          o('AH > AM', 'AH > AM', 'Tam giác AHM vuông tại H, góc vuông lớn nhất nên AM (đối diện góc vuông) là cạnh lớn nhất.', 'Triangle AHM has a right angle at H, the largest angle, so AM (opposite it) is the longest.'),
          o('AH = AM khi M rất gần H', 'AH = AM if M is very close to H', 'Dù M gần H đến đâu, miễn M khác H thì tam giác AHM vẫn vuông tại H và AM vẫn lớn hơn AH.', 'However close M is, as long as M ≠ H, AHM is right-angled at H and AM is still longer.')
        ], 'Trong tam giác AHM vuông tại H, cạnh huyền AM lớn nhất, nên AH < AM.', 'In right triangle AHM, the hypotenuse AM is longest, so AH < AM.'),
        q('m7-distance', 'explain', 'Khoảng cách từ điểm A đến đường thẳng d (A không nằm trên d) là gì?', 'What is the distance from a point A to a line d (A not on d)?', [
          ok('Độ dài đoạn vuông góc AH kẻ từ A đến d', 'The length of the perpendicular AH from A to d'),
          o('Độ dài một đường xiên bất kì kẻ từ A', 'The length of any oblique from A', 'Mỗi đường xiên dài một khác, nên không dùng làm khoảng cách được. Khoảng cách là độ dài đường vuông góc.', 'Obliques all have different lengths. The distance is the length of the perpendicular.'),
          o('Độ dài đường xiên ngắn nhất kẻ từ A', 'The length of the shortest oblique from A', 'Không có đường xiên nào ngắn nhất. Đường xiên nào cũng dài hơn đường vuông góc AH.', 'There is no shortest oblique: every oblique is longer than the perpendicular AH.')
        ], 'Đường vuông góc AH ngắn hơn mọi đường xiên; độ dài AH là khoảng cách từ A đến d.', 'AH is shorter than every oblique; its length is the distance from A to d.'),
        q('m7-canal', 'real-world', 'An đứng ở điểm A, muốn đi thẳng ra bờ kênh d theo đường ngắn nhất. An nên đi theo đường nào trong hình?', 'An stands at A and wants to walk straight to the canal bank d by the shortest path. Which path in the picture?', [
          ok('Đường AH', 'Path AH'),
          o('Đường AM', 'Path AM', 'AM là đường xiên, dài hơn đường vuông góc AH.', 'AM is an oblique, longer than the perpendicular AH.'),
          o('Đường AN', 'Path AN', 'AN là đường xiên xa nhất trong hình, càng dài hơn AH.', 'AN is the furthest oblique in the picture, even longer than AH.')
        ], 'AH vuông góc với d nên ngắn hơn mọi đường xiên AM, AN.', 'AH is perpendicular to d, so it is shorter than the obliques AM and AN.',
          fig(figPaths, 'Bờ kênh là đường thẳng d nằm ngang. Điểm A ở trên. Ba đoạn từ A xuống d: AH vuông góc với d (có kí hiệu góc vuông tại H), AM và AN xiên.', 'The canal bank is a horizontal line d. Point A is above it. Three segments from A to d: AH perpendicular (right-angle mark at H), AM and AN slanting.')),
        q('m7-oblique', 'compute', 'Từ điểm A kẻ AH vuông góc với đường thẳng d, AH = 4 cm, và kẻ đường xiên AB (B ∈ d). Độ dài AB có thể bằng bao nhiêu?', 'From A, AH ⊥ d with AH = 4 cm, and AB is an oblique (B on d). What could AB be?', [
          ok('5 cm', '5 cm'),
          o('3 cm', '3 cm', 'Đường xiên luôn dài hơn đường vuông góc, nên AB > 4 cm.', 'An oblique is always longer than the perpendicular, so AB > 4 cm.'),
          o('4 cm', '4 cm', 'AB = AH thì B trùng H, AB không còn là đường xiên. Đường xiên phải dài hơn hẳn 4 cm.', 'AB = AH means B is H, so AB is not an oblique. It must be longer than 4 cm.')
        ], 'Đường xiên AB > AH = 4 cm. Trong ba số chỉ có 5 cm thoả mãn.', 'AB > AH = 4 cm; only 5 cm works.'),
        q('m7-gr-perp', 'explain', 'Từ điểm A nằm ngoài đường thẳng d, kẻ AH vuông góc d tại H và lấy điểm B trên d (B khác H). Khẳng định nào đúng?', 'From point A outside line d, draw AH perpendicular to d at H and pick B on d (B ≠ H). Which statement is true?', [
          ok('AH < AB', 'AH < AB'),
          o('AH > AB', 'AH > AB', 'Đường vuông góc AH luôn là đoạn ngắn nhất, nên AH < AB.', 'The perpendicular AH is always shortest, so AH < AB.'),
          o('AH = AB', 'AH = AB', 'Vì B khác H nên AB là đường xiên, luôn dài hơn đường vuông góc AH.', 'Since B ≠ H, AB is an oblique and always longer than AH.'),
          o('Không so sánh được AH và AB', 'AH and AB cannot be compared', 'Không cần số đo: tính chất đường vuông góc luôn cho AH < AB.', 'No measurements are needed: the perpendicular property always gives AH < AB.')
        ], 'Đường vuông góc AH luôn ngắn hơn mọi đường xiên AB kẻ từ cùng điểm A đến đường thẳng d.', 'The perpendicular AH is always shorter than any oblique AB from A to d.',
          fig(figGrPerp, 'Đường thẳng d nằm ngang. Điểm A ở trên d. AH vuông góc với d tại H (có kí hiệu góc vuông), AB là đoạn xiên tới điểm B trên d.', 'Horizontal line d with point A above it. AH is perpendicular to d at H (right-angle mark); AB slants down to point B on d.'))
      ] }
  ];

  /* Xem lại bài: sau khi chấm, câu có link tới bài học dạy đúng phần đó (js/mock-exams.js, trường review). */
  var REVIEW = {
    'm7-probability': 'm7-ev-sure m7-ev-seven m7-ev-twelve m7-ev-which m7-ev-spinner m7-p-die m7-p-spinner m7-p-streak m7-p-not m7-p-even m7-p-marbles m7-p-groups m7-p-sure',
    'm7-triangle-sides': 'm7-tri-angle m7-tri-side m7-tri-right m7-tri-order m7-tri-iso m7-perp m7-distance m7-canal m7-oblique',
    'm7-geo-real': 'm7-gr-perp'
  };
  Object.keys(REVIEW).forEach(function (lesson) {
    REVIEW[lesson].split(' ').forEach(function (qid) {
      var hit = null;
      groups.forEach(function (g) { g.items.forEach(function (it) { if (it.id === qid) hit = it; }); });
      if (!hit) throw new Error('toan7-t3: REVIEW names an unknown question ' + qid);
      hit.review = lesson;
    });
  });

  var written = [
    { id: 'w1', points: 1,
      prompt: { vi: '**Bài 1** (1 điểm). Một hộp có 5 quả bóng cùng cỡ, mỗi quả một màu: xanh, đỏ, vàng, tím, trắng. Lấy ngẫu nhiên một quả.\na) Mỗi biến cố sau là biến cố chắc chắn, không thể hay ngẫu nhiên? A: "Lấy được bóng màu đen"; B: "Lấy được bóng màu đỏ"; C: "Lấy được bóng có màu trong năm màu trên".\nb) Tìm xác suất của mỗi biến cố A, B, C.', en: '**Problem 1** (1 point). A box has 5 same-sized balls, one each of blue, red, yellow, purple and white. One is taken at random.\na) Is each event certain, impossible or random? A: "a black ball"; B: "a red ball"; C: "a ball of one of the five colours".\nb) Find the probability of A, B and C.' },
      solution: { vi: 'a) A là biến cố không thể (hộp không có bóng đen). B là biến cố ngẫu nhiên (có thể ra bóng đỏ, có thể ra màu khác). C là biến cố chắc chắn (quả nào cũng là một trong năm màu).\nb) P(A) = **0**; P(C) = **1**. Năm quả cùng cỡ nên năm biến cố "lấy được bóng màu …" đồng khả năng, luôn xảy ra đúng một, nên P(B) = **1/5**.\nTự chấm:\n• Đúng hết: a) đúng cả ba loại và b) ra 0; 1/5; 1.\n• Đúng một phần: a) đúng nhưng b) sai một xác suất; hoặc b) đúng nhưng a) gọi sai tên một loại biến cố.\n• Chưa đúng: sai từ hai chỗ trở lên, ví dụ cho P(B) = 1/2 vì "được hoặc không".',
        en: 'a) A impossible (no black ball). B random. C certain (every ball is one of the five colours).\nb) P(A) = **0**, P(C) = **1**. The five colours are equally likely and exactly one comes out, so P(B) = **1/5**.\nSelf-marking:\n• All right: all three kinds right in a) and 0, 1/5, 1 in b).\n• Partly right: a) right but one probability wrong; or b) right but one kind named wrongly.\n• Not yet right: two or more mistakes, e.g. P(B) = 1/2 because "red or not".' } },
    { id: 'w2', points: 1,
      prompt: { vi: '**Bài 2** (1 điểm). Cho tam giác ABC có ∠A = 80°, ∠B = 45°.\na) Tính ∠C.\nb) So sánh ba cạnh của tam giác ABC.', en: '**Problem 2** (1 point). Triangle ABC has ∠A = 80° and ∠B = 45°.\na) Find ∠C.\nb) Compare the three sides.' },
      solution: { vi: 'a) Tổng ba góc của tam giác bằng 180°, nên ∠C = 180° − 80° − 45° = **55°**.\nb) Ta có ∠B < ∠C < ∠A (45° < 55° < 80°).\nCạnh đối diện ∠B là AC, đối diện ∠C là AB, đối diện ∠A là BC.\nGóc lớn hơn thì cạnh đối diện lớn hơn, nên **AC < AB < BC**.\nTự chấm:\n• Đúng hết: a) ra 55° và b) ra AC < AB < BC.\n• Đúng một phần: a) đúng nhưng b) ghép nhầm một cặp góc – cạnh đối diện; hoặc a) tính sai nhưng b) so sánh đúng theo số đo của mình.\n• Chưa đúng: không tính được ∠C và không so sánh được cạnh, hoặc so sánh theo cạnh kề thay vì cạnh đối diện.',
        en: 'a) Angles sum to 180°: ∠C = 180° − 80° − 45° = **55°**.\nb) ∠B < ∠C < ∠A. The sides opposite are AC, AB, BC, so **AC < AB < BC**.\nSelf-marking:\n• All right: 55° and AC < AB < BC.\n• Partly right: a) right but one angle–side pair mixed up in b); or a) wrong but b) correct from your own angles.\n• Not yet right: neither part done, or sides compared using adjacent instead of opposite angles.' } },
    { id: 'w3', points: 1,
      prompt: { vi: '**Bài 3** (1 điểm). Cho tam giác ABC vuông tại A. Lấy điểm M nằm giữa A và C.\na) So sánh BA và BM.\nb) Chứng minh BM < BC.', en: '**Problem 3** (1 point). Triangle ABC has a right angle at A. M lies between A and C.\na) Compare BA and BM.\nb) Prove that BM < BC.' },
      solution: { vi: 'a) BA ⊥ AC tại A, nên BA là đường vuông góc, BM là đường xiên kẻ từ B đến đường thẳng AC. Vậy **BA < BM**.\nb) Tam giác ABM vuông tại A nên ∠AMB là góc nhọn (∠AMB < 90°).\n∠BMC kề bù với ∠AMB, nên ∠BMC = 180° − ∠AMB > 90°, tức ∠BMC là góc tù.\nTrong tam giác BMC, góc tù ∠BMC là góc lớn nhất, nên cạnh đối diện nó là BC lớn nhất. Vậy **BM < BC**.\nTự chấm:\n• Đúng hết: a) đúng có nêu lí do đường vuông góc – đường xiên, và b) có đủ hai ý: ∠BMC tù và cạnh đối diện góc tù là cạnh lớn nhất.\n• Đúng một phần: a) đúng; b) có ý đúng nhưng thiếu lí do vì sao ∠BMC tù.\n• Chưa đúng: chỉ đo hình để kết luận, hoặc so sánh nhầm cạnh kề với cạnh đối diện.',
        en: 'a) BA ⊥ AC, so BA is the perpendicular and BM an oblique from B to line AC: **BA < BM**.\nb) Triangle ABM is right-angled at A, so ∠AMB is acute. ∠BMC is supplementary to it, so ∠BMC > 90°, obtuse. In triangle BMC the obtuse angle is the largest, so BC (opposite it) is the longest: **BM < BC**.\nSelf-marking:\n• All right: a) with the perpendicular–oblique reason and b) with both ideas: ∠BMC is obtuse and the side opposite it is longest.\n• Partly right: a) right; b) idea right but no reason why ∠BMC is obtuse.\n• Not yet right: you only measured the drawing, or used adjacent sides instead of opposite.' } }
  ];

  KL.mockExams.register({
    id: 'toan7-t3', course: 'toan7', grade: 7, month: 3, minutes: 45,
    title: { vi: 'Thi thử tháng 3 · Toán 7', en: 'March practice test · Grade 7 maths' },
    scope: { vi: 'Chương VIII · Biến cố và xác suất (Bài 29–30); Chương IX · Bài 31–32', en: 'Chapter VIII · Events and probability (Lessons 29–30); Chapter IX · Lessons 31–32' },
    intro: [{ vi: 'Mỗi phần có mục **Ôn nhanh**, con mở ra xem nếu cần. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải để tự chấm.', en: 'Each part has a **Quick recap** you can open. Do the written problems on paper and mark them after submitting.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
