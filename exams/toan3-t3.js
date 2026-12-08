/* Thi thử tháng 3 · Toán 3 (Kết nối tri thức, tập hai): Chủ đề 11 · Các số đến 100 000 (Bài 59–62) và
 * Chủ đề 12 · Cộng, trừ trong phạm vi 100 000 (Bài 63–65).
 * Câu viết riêng cho đề. Mỗi phương án sai là một lỗi hay gặp; phản hồi gọi đúng tên lỗi đó.
 * Hình: thẻ số vẽ đúng số thẻ, tia số chia vạch đều, sơ đồ đoạn thẳng đúng tỉ lệ (tests/exams-t3-5.test.js đếm và đo lại).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', RED = '#dc2626', BLUE = '#1d4ed8';
  var LBL = { size: 22, weight: 800, fill: INK };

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
  function fig(svg, altVi, altEn) { return { svg: svg, alt: { vi: altVi, en: altEn } }; }
  function r2(v) { return Math.round(v * 100) / 100; }

  /* ---------- hình ---------- */
  /** Thẻ số: hình chữ nhật bo góc, chữ số ở giữa (cỡ 22). */
  function numCard(x, y, w, label, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="44" rx="8" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>' +
      T(x + w / 2, y + 30, label, '', { size: 22, weight: 900, fill: INK });
  }
  /** 3 thẻ 10 000, 4 thẻ 1 000, 2 thẻ 100, 5 thẻ 1 = 34 205. */
  var CARDS = [['10 000', 3, 88, '#dbeafe', BLUE], ['1 000', 4, 74, '#dcfce7', '#15803d'], ['100', 2, 56, '#ffedd5', '#c2410c'], ['1', 5, 34, '#fce7f3', '#be185d']];
  var figCards = (function () {
    var s = '', rows = [[CARDS[0]], [CARDS[1]], [CARDS[2], CARDS[3]]];
    rows.forEach(function (row, r) {
      var list = [];
      row.forEach(function (c) { for (var i = 0; i < c[1]; i++) list.push(c); });
      var gap = 10, width = list.reduce(function (sum, c) { return sum + c[2]; }, 0) + gap * (list.length - 1), x = 200 - width / 2;
      list.forEach(function (c) { s += numCard(x, 18 + r * 62, c[2], c[0], c[3], c[4]); x += c[2] + gap; });
    });
    return card(s, 206);
  })();

  /** Tia số: n khoảng bằng nhau từ x = 50 đến x = 350, chỉ ghi số ở vạch đầu và vạch cuối; mũi tên đỏ chỉ vạch thứ `at`. */
  function numberLine(first, last, n, at) {
    var y = 100, step = 300 / n, s = '<line x1="40" y1="' + y + '" x2="372" y2="' + y + '" stroke="' + INK + '" stroke-width="3"/>' +
      '<path d="M372,' + (y - 7) + ' L384,' + y + ' L372,' + (y + 7) + ' Z" fill="' + INK + '"/>';
    for (var i = 0; i <= n; i++) s += '<line class="tick" x1="' + r2(50 + i * step) + '" y1="' + (y - 12) + '" x2="' + r2(50 + i * step) + '" y2="' + (y + 12) + '" stroke="' + INK + '" stroke-width="3"/>';
    s += T(50, y + 40, first, '', LBL) + T(350, y + 40, last, '', LBL);
    s += arrow(r2(50 + at * step), 30, r2(50 + at * step), y - 18, RED, 5) + T(r2(50 + at * step) + 24, 40, '?', '', { size: 30, weight: 900, fill: RED });
    return card(s, 160);
  }
  var figLine = numberLine('30 000', '36 000', 6, 4);

  /** Làm tròn: tia số từ `a` đến `b`, vạch giữa `mid`, điểm đỏ ở đúng vị trí của số `v` (ghi phía trên). */
  function roundLine(a, b, v, labels) {
    var y = 110, x = r2(50 + 300 * (v - a) / (b - a));
    var s = '<line x1="40" y1="' + y + '" x2="360" y2="' + y + '" stroke="' + INK + '" stroke-width="3"/>';
    [50, 200, 350].forEach(function (tx, i) { s += '<line x1="' + tx + '" y1="' + (y - 12) + '" x2="' + tx + '" y2="' + (y + 12) + '" stroke="' + INK + '" stroke-width="3"/>' + T(tx, y + 40, labels[i], '', LBL); });
    s += '<circle class="value" cx="' + x + '" cy="' + y + '" r="8" fill="' + RED + '"/>' + T(x, y - 26, labels[3], '', { size: 22, weight: 900, fill: RED });
    return card(s, 170);
  }
  var figRound1 = roundLine(38000, 39000, 38720, ['38 000', '38 500', '39 000', '38 720']);
  var figRound2 = roundLine(60000, 70000, 63800, ['60 000', '65 000', '70 000', '63 800']);

  /** Sơ đồ đoạn thẳng đúng tỉ lệ: tuần 1 = 12 500 áo, tuần 2 nhiều hơn 2 300 áo. 1 áo = K px. */
  var K = 200 / 12500;
  var figWeeks = (function () {
    var x0 = 96, w1 = 12500 * K, w2 = 2300 * K, s = '';
    s += T(48, 66, 'Tuần 1', 'Week 1', LBL) + T(48, 156, 'Tuần 2', 'Week 2', LBL);
    s += '<rect class="bar week1" x="' + x0 + '" y="40" width="' + r2(w1) + '" height="34" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="3"/>' + T(x0 + w1 / 2, 65, '12 500', '', LBL);
    s += '<rect class="bar week2" x="' + x0 + '" y="130" width="' + r2(w1) + '" height="34" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="3"/>';
    s += '<rect class="bar extra" x="' + r2(x0 + w1) + '" y="130" width="' + r2(w2) + '" height="34" fill="#fde68a" stroke="#b45309" stroke-width="3"/>';
    s += T(r2(x0 + w1 + w2 / 2), 120, '2 300', '', { size: 22, weight: 900, fill: '#b45309' });
    s += '<path d="M344,40 h10 v124 h-10" fill="none" stroke="' + RED + '" stroke-width="3"/>' + T(374, 112, '?', '', { size: 30, weight: 900, fill: RED });
    return card(s, 190);
  })();

  /** Ba kho hàng A, B, C, trên tường ghi số thùng hàng. */
  function store(x, letter, label) {
    return '<path d="M' + x + ',80 L' + (x + 55) + ',36 L' + (x + 110) + ',80 Z" fill="#fca5a5" stroke="#991b1b" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="' + (x + 8) + '" y="80" width="94" height="80" fill="#fef3c7" stroke="#92400e" stroke-width="3"/>' +
      T(x + 55, 72, letter, '', { size: 22, weight: 900, fill: '#7f1d1d' }) + T(x + 55, 130, label, '', { size: 22, weight: 900, fill: INK });
  }
  var figStores = card(store(14, 'A', '45 230') + store(145, 'B', '45 320') + store(276, 'C', '44 950'), 180);

  /** Kho thóc ghi 65 000 kg, mũi tên đưa ra xe ghi 28 500 kg. */
  var figRice = card('<path d="M30,90 L100,40 L170,90 Z" fill="#fca5a5" stroke="#991b1b" stroke-width="3"/><rect x="40" y="90" width="120" height="90" fill="#fef3c7" stroke="#92400e" stroke-width="3"/>' +
    T(100, 145, '65 000 kg', '', LBL) + arrow(176, 136, 218, 136, '#64748b', 5) +
    '<rect x="226" y="104" width="120" height="56" rx="6" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/><path d="M348,160 v-40 h20 l16,20 v20 Z" fill="#60a5fa" stroke="' + INK + '" stroke-width="3"/>' +
    '<circle cx="256" cy="168" r="10" fill="' + INK + '"/><circle cx="356" cy="168" r="10" fill="' + INK + '"/>' + T(286, 141, '28 500 kg', '', { size: 22, weight: 900, fill: INK }), 200);

  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Các số có năm chữ số (Bài 59)', en: 'Part 1 · Five-digit numbers (Lesson 59)' }, items: [
      q('t3-cards5', 'compute', 'Các thẻ số trong hình tạo thành số nào?', 'Which number do the cards make?', [
        o('34 205', '34,205', 'Đúng rồi. 3 chục nghìn, 4 nghìn, 2 trăm, 0 chục và 5 đơn vị.', 'Right. 3 ten-thousands, 4 thousands, 2 hundreds, 0 tens and 5 ones.', true),
        o('3 425', '3,425', 'Con quên viết số 0 ở hàng chục. Không có thẻ 10 nào thì hàng chục vẫn phải ghi 0, số có đủ năm chữ số.', 'You left out the 0 in the tens. With no tens cards, the tens place still needs a 0.'),
        o('34 250', '34,250', 'Con đổi chỗ hàng chục và hàng đơn vị. Có 5 thẻ 1 nên hàng đơn vị là 5, còn hàng chục là 0.', 'You swapped tens and ones. Five 1-cards make 5 ones; the tens digit is 0.')
      ], 'Đếm từng loại thẻ: 3 thẻ 10 000, 4 thẻ 1 000, 2 thẻ 100, 5 thẻ 1. Ta được 34 205.', 'Count each kind of card: 3 × 10,000, 4 × 1,000, 2 × 100, 5 × 1 = 34,205.',
        fig(figCards, 'Ba thẻ 10 000, bốn thẻ 1 000, hai thẻ 100 và năm thẻ 1.', 'Three 10,000 cards, four 1,000 cards, two 100 cards and five 1 cards.')),
      q('t3-write5', 'compute', 'Số "bốn mươi hai nghìn không trăm linh bảy" viết là gì?', 'How is "forty-two thousand and seven" written?', [
        o('42 007', '42,007', 'Đúng rồi. Không trăm, linh (không chục), bảy đơn vị.', 'Right. 0 hundreds, 0 tens, 7 ones.', true),
        o('42 070', '42,070', '"Linh bảy" là 0 chục và 7 đơn vị. Con viết 7 vào hàng chục, thành bảy mươi.', '"And seven" means 0 tens and 7 ones. You put 7 in the tens, which is seventy.'),
        o('4 207', '4,207', 'Con bỏ mất chữ số 0 ở hàng trăm nên số chỉ còn bốn chữ số. Bốn mươi hai nghìn phải có năm chữ số.', 'You dropped the 0 hundreds, so only four digits are left. Forty-two thousand needs five digits.'),
        o('42 700', '42,700', 'Con viết 7 vào hàng trăm. Đề nói "không trăm" nên hàng trăm là 0.', 'You put 7 in the hundreds. "No hundreds" means the hundreds digit is 0.')
      ], 'Bốn mươi hai nghìn là 42, không trăm là 0, linh bảy là 0 chục 7 đơn vị, viết là 42 007.', 'Forty-two thousand, 0 hundreds, 0 tens, 7 ones: 42,007.'),
      q('t3-digit', 'explain', 'Trong số 58 316, chữ số 8 có giá trị là bao nhiêu?', 'In 58,316, what is the value of the digit 8?', [
        o('8 000', '8,000', 'Đúng rồi. Chữ số 8 ở hàng nghìn nên có giá trị 8 000.', 'Right. The 8 is in the thousands place, so it is worth 8,000.', true),
        o('8', '8', 'Con chỉ đọc chữ số mà quên xem chữ số đó đứng ở hàng nào. Số 8 ở hàng nghìn.', 'You read the digit but not its place. The 8 is in the thousands.'),
        o('80 000', '80,000', 'Con đếm nhầm hàng. Hàng chục nghìn là chữ số 5, còn 8 ở hàng nghìn.', 'Wrong place. The ten-thousands digit is 5; the 8 is in the thousands.')
      ], 'Đếm hàng từ phải sang: đơn vị 6, chục 1, trăm 3, nghìn 8, chục nghìn 5. Chữ số 8 có giá trị 8 000.', 'From the right: ones 6, tens 1, hundreds 3, thousands 8, ten-thousands 5. So 8 is worth 8,000.'),
      q('t3-expand5', 'explain', 'Số 65 040 viết thành tổng nào?', 'Which sum equals 65,040?', [
        o('60 000 + 5 000 + 40', '60,000 + 5,000 + 40', 'Đúng rồi. 6 chục nghìn, 5 nghìn, 0 trăm, 4 chục, 0 đơn vị.', 'Right. 6 ten-thousands, 5 thousands, 0 hundreds, 4 tens, 0 ones.', true),
        o('60 000 + 5 000 + 400', '60,000 + 5,000 + 400', 'Chữ số 4 ở hàng chục, giá trị là 40. Con đặt nhầm vào hàng trăm.', 'The 4 is in the tens place, worth 40. You put it in the hundreds.'),
        o('6 000 + 500 + 40', '6,000 + 500 + 40', 'Con đọc số như có bốn chữ số. 65 040 có năm chữ số, chữ số 6 ở hàng chục nghìn.', 'You read it as a four-digit number. 65,040 has five digits; the 6 is ten-thousands.')
      ], '65 040 = 60 000 + 5 000 + 40 (hàng trăm và hàng đơn vị là 0).', '65,040 = 60,000 + 5,000 + 40 (0 hundreds and 0 ones).'),
      q('t3-line5', 'compute', 'Các vạch trên tia số cách đều nhau. Mũi tên đỏ chỉ số nào?', 'The marks on the number line are evenly spaced. Which number does the red arrow show?', [
        o('34 000', '34,000', 'Đúng rồi. Từ 30 000 đến 36 000 có 6 khoảng, mỗi khoảng 1 000. Mũi tên ở vạch thứ tư sau 30 000.', 'Right. 30,000 to 36,000 has 6 gaps of 1,000. The arrow is 4 marks after 30,000.', true),
        o('30 400', '30,400', 'Con nghĩ mỗi khoảng là 100. Có 6 khoảng chia đều từ 30 000 đến 36 000, nên mỗi khoảng là 1 000.', 'You took each gap as 100. Six equal gaps cover 30,000 to 36,000, so each gap is 1,000.'),
        o('35 000', '35,000', 'Con đếm cả vạch 30 000 là vạch thứ nhất. Phải đếm số khoảng, mũi tên cách 30 000 đúng 4 khoảng.', 'You counted the 30,000 mark as the first. Count gaps: the arrow is 4 gaps after 30,000.')
      ], 'Mỗi khoảng là (36 000 − 30 000) : 6 = 1 000. Mũi tên cách 30 000 bốn khoảng, nên chỉ 34 000.', 'Each gap is (36,000 − 30,000) ÷ 6 = 1,000. Four gaps after 30,000 is 34,000.',
        fig(figLine, 'Tia số có 7 vạch cách đều, vạch đầu ghi 30 000, vạch cuối ghi 36 000. Mũi tên đỏ có dấu hỏi chỉ vào vạch thứ năm tính từ trái.', 'A number line with 7 evenly spaced marks from 30,000 to 36,000. A red arrow with a question mark points at the fifth mark from the left.')),
      q('t3-next', 'compute', 'Số liền sau của 99 999 là số nào?', 'What number comes right after 99,999?', [
        o('100 000', '100,000', 'Đúng rồi. 99 999 thêm 1 được 100 000, một trăm nghìn.', 'Right. 99,999 plus 1 is 100,000, one hundred thousand.', true),
        o('99 998', '99,998', 'Đó là số liền trước (bớt 1). Số liền sau là thêm 1.', 'That is the number before (minus 1). The next number is plus 1.'),
        o('10 000', '10,000', 'Con viết thiếu một chữ số 0. Một trăm nghìn có sáu chữ số, viết là 100 000.', 'You are one 0 short. One hundred thousand has six digits: 100,000.')
      ], 'Số liền sau thì thêm 1, nên 99 999 + 1 = 100 000.', 'The next number is one more: 99,999 + 1 = 100,000.')
    ] },
    { title: { vi: 'Phần 2 · So sánh, làm tròn số (Bài 60–62)', en: 'Part 2 · Comparing and rounding (Lessons 60–62)' }, items: [
      q('t3-compare5', 'explain', 'Dấu nào điền vào chỗ chấm: 47 589 … 47 598?', 'Which sign goes in the gap: 47,589 … 47,598?', [
        o('<', '<', 'Đúng rồi. Hàng chục nghìn, nghìn, trăm bằng nhau; hàng chục 8 < 9.', 'Right. Ten-thousands, thousands and hundreds match; in the tens, 8 < 9.', true),
        o('>', '>', 'Con so hàng đơn vị trước (9 > 8). Phải so từ hàng cao nhất bên trái, tới hàng chục thì 8 < 9.', 'You compared the ones first (9 > 8). Compare from the left: at the tens, 8 < 9.'),
        o('=', '=', 'Hai số có cùng các chữ số nhưng xếp khác nhau nên không bằng nhau.', 'Same digits in a different order do not make equal numbers.')
      ], 'So từ trái sang phải. Chữ số đầu tiên khác nhau ở hàng chục, thấy 8 < 9 nên 47 589 < 47 598.', 'Compare left to right. The first different digit is in the tens: 8 < 9, so 47,589 < 47,598.'),
      q('t3-largest', 'explain', 'Số nào lớn nhất: 70 999; 79 009; 79 090; 9 999?', 'Which is the largest: 70,999; 79,009; 79,090; 9,999?', [
        o('79 090', '79,090', 'Đúng rồi. 79 090 và 79 009 hơn hai số kia; so tới hàng chục thì 9 > 0.', 'Right. 79,090 and 79,009 beat the others; at the tens, 9 > 0.', true),
        o('9 999', '9,999', 'Số này nhiều chữ số 9 nhất nhưng chỉ có bốn chữ số, nên bé hơn mọi số có năm chữ số.', 'It has the most 9s but only four digits, so it is less than any five-digit number.'),
        o('70 999', '70,999', 'Con nhìn ba chữ số 9 ở cuối. Phải so từ trái, hàng nghìn 0 < 9 nên 70 999 bé hơn 79 090.', 'You looked at the 9s at the end. Compare from the left: in the thousands, 0 < 9.'),
        o('79 009', '79,009', 'Con so hàng đơn vị (9 > 0). Phải so hàng chục trước, 79 009 có 0 chục còn 79 090 có 9 chục.', 'You compared the ones. Compare tens first: 79,009 has 0 tens, 79,090 has 9.')
      ], 'Số có nhiều chữ số hơn thì lớn hơn. Cùng năm chữ số thì so từ trái sang phải.', 'More digits means larger. With the same number of digits, compare from the left.'),
      q('t3-round1000', 'compute', 'Làm tròn số 38 720 đến hàng nghìn thì được số nào?', 'Round 38,720 to the nearest thousand.', [
        o('39 000', '39,000', 'Đúng rồi. Chữ số hàng trăm là 7 (lớn hơn 5) nên làm tròn lên 39 000.', 'Right. The hundreds digit is 7 (5 or more), so round up to 39,000.', true),
        o('38 000', '38,000', 'Con bỏ hết các chữ số sau hàng nghìn. Hàng trăm là 7, từ 5 trở lên thì phải làm tròn lên.', 'You just dropped the last digits. The hundreds digit is 7, so round up.'),
        o('38 700', '38,700', 'Con làm tròn đến hàng trăm. Đề hỏi làm tròn đến hàng nghìn.', 'You rounded to the nearest hundred. The question asks for the nearest thousand.'),
        o('40 000', '40,000', 'Con làm tròn đến hàng chục nghìn. Đề hỏi hàng nghìn.', 'You rounded to the nearest ten thousand. The question asks for thousands.')
      ], 'Xem chữ số hàng trăm: 7 ≥ 5 nên làm tròn lên, 38 720 ≈ 39 000. Trên tia số, 38 720 gần 39 000 hơn.', 'Look at the hundreds digit: 7 ≥ 5, so round up: 38,720 ≈ 39,000. On the line it is nearer 39,000.',
        fig(figRound1, 'Tia số có ba vạch 38 000, 38 500 và 39 000. Chấm đỏ ghi 38 720 nằm giữa 38 500 và 39 000.', 'A number line with marks 38,000, 38,500 and 39,000. A red dot labelled 38,720 lies between 38,500 and 39,000.')),
      q('t3-round10000', 'compute', 'Làm tròn số 63 800 đến hàng chục nghìn thì được số nào?', 'Round 63,800 to the nearest ten thousand.', [
        o('60 000', '60,000', 'Đúng rồi. Chữ số hàng nghìn là 3 (bé hơn 5) nên làm tròn xuống 60 000.', 'Right. The thousands digit is 3 (less than 5), so round down to 60,000.', true),
        o('64 000', '64,000', 'Con làm tròn đến hàng nghìn. Đề hỏi làm tròn đến hàng chục nghìn.', 'You rounded to the nearest thousand. The question asks for ten thousands.'),
        o('70 000', '70,000', 'Con luôn làm tròn lên. Chữ số hàng nghìn là 3, bé hơn 5, nên phải làm tròn xuống.', 'You always rounded up. The thousands digit is 3, less than 5, so round down.')
      ], 'Xem chữ số hàng nghìn: 3 < 5 nên làm tròn xuống, 63 800 ≈ 60 000. Trên tia số, 63 800 nằm bên trái vạch 65 000.', 'Look at the thousands digit: 3 < 5, so round down: 63,800 ≈ 60,000. It lies left of 65,000.',
        fig(figRound2, 'Tia số có ba vạch 60 000, 65 000 và 70 000. Chấm đỏ ghi 63 800 nằm giữa 60 000 và 65 000.', 'A number line with marks 60,000, 65,000 and 70,000. A red dot labelled 63,800 lies between 60,000 and 65,000.')),
      q('t3-stores', 'real-world', 'Ba kho hàng ghi số thùng hàng như hình. Kho nào có nhiều thùng hàng nhất?', 'Three stores show how many boxes they hold. Which store has the most boxes?', [
        o('Kho B', 'Store B', 'Đúng rồi. 45 320 > 45 230 > 44 950.', 'Right. 45,320 > 45,230 > 44,950.', true),
        o('Kho A', 'Store A', 'Kho A và kho B cùng 45 nghìn. So tiếp hàng trăm thấy 2 < 3 nên kho B nhiều hơn.', 'A and B both have 45 thousand. Next, the hundreds: 2 < 3, so B has more.'),
        o('Kho C', 'Store C', 'Con nhìn chữ số 9 và 5 ở cuối. Phải so từ hàng nghìn, 44 nghìn ít hơn 45 nghìn.', 'You looked at the 9 and 5. Compare from the left: 44 thousand is less than 45 thousand.')
      ], 'So từ hàng chục nghìn, rồi hàng nghìn, rồi hàng trăm: 45 320 là số lớn nhất.', 'Compare ten-thousands, then thousands, then hundreds: 45,320 is the largest.',
        fig(figStores, 'Ba kho hàng. Kho A ghi 45 230, kho B ghi 45 320, kho C ghi 44 950.', 'Three stores: A shows 45,230, B shows 45,320, C shows 44,950.'))
    ] },
    { title: { vi: 'Phần 3 · Cộng, trừ trong phạm vi 100 000 (Bài 63–65)', en: 'Part 3 · Adding and subtracting within 100,000 (Lessons 63–65)' }, items: [
      q('t3-add5', 'compute', '36 475 + 28 659 = ?', '36,475 + 28,659 = ?', [
        o('65 134', '65,134', 'Đúng rồi. Con nhớ đúng cả bốn lần.', 'Right. You carried all four times.', true),
        o('54 024', '54,024', 'Con không nhớ lần nào. 5 + 9 = 14, viết 4 nhớ 1 sang hàng chục.', 'You never carried. 5 + 9 = 14: write 4, carry 1 to the tens.'),
        o('65 124', '65,124', 'Con quên nhớ 1 từ hàng đơn vị (5 + 9 = 14) sang hàng chục.', 'You forgot to carry 1 from the ones (5 + 9 = 14) to the tens.')
      ], 'Cộng từ phải sang trái, mỗi lần được 10 trở lên thì nhớ 1 sang hàng bên trái: 36 475 + 28 659 = 65 134.', 'Add right to left, carrying 1 each time a place reaches 10: 36,475 + 28,659 = 65,134.'),
      q('t3-sub5', 'compute', '70 000 − 23 456 = ?', '70,000 − 23,456 = ?', [
        o('46 544', '46,544', 'Đúng rồi. Thử lại: 46 544 + 23 456 = 70 000.', 'Right. Check: 46,544 + 23,456 = 70,000.', true),
        o('53 456', '53,456', 'Con lấy chữ số lớn trừ chữ số bé ở mỗi hàng (6 − 0, 5 − 0…). 0 không trừ được 6 thì lấy 10 − 6, rồi nhớ 1.', 'You took the smaller digit from the bigger in each place. 0 − 6 does not work, so do 10 − 6 and borrow 1.'),
        o('57 654', '57,654', 'Con lấy 10 trừ ở mỗi hàng nhưng quên cộng 1 đã nhớ vào số trừ của hàng bên trái.', 'You did 10 minus each digit but never added the borrowed 1 to the next place.')
      ], '10 − 6 = 4, nhớ 1; 5 thêm 1 là 6, 10 − 6 = 4, nhớ 1; 4 thêm 1 là 5, 10 − 5 = 5, nhớ 1; 3 thêm 1 là 4, 10 − 4 = 6, nhớ 1; 2 thêm 1 là 3, 7 − 3 = 4. Kết quả 46 544.', 'Borrow at every place: 10 − 6 = 4, 10 − 6 = 4, 10 − 5 = 5, 10 − 4 = 6, 7 − 3 = 4: 46,544.'),
      q('t3-mental', 'compute', 'Tính nhẩm: 45 000 + 7 000 = ?', 'Mental maths: 45,000 + 7,000 = ?', [
        o('52 000', '52,000', 'Đúng rồi. 45 nghìn + 7 nghìn = 52 nghìn.', 'Right. 45 thousand + 7 thousand = 52 thousand.', true),
        o('45 700', '45,700', 'Con cộng 7 vào hàng trăm. 7 000 là 7 nghìn, phải cộng vào hàng nghìn.', 'You added 7 to the hundreds. 7,000 is 7 thousand: add it to the thousands.'),
        o('115 000', '115,000', 'Con lấy 45 + 70. 7 000 là 7 nghìn, không phải 70 nghìn.', 'You did 45 + 70. 7,000 is 7 thousand, not 70 thousand.')
      ], 'Nhẩm theo nghìn: 45 nghìn + 7 nghìn = 52 nghìn, viết 52 000.', 'Think in thousands: 45 + 7 = 52 thousand, so 52,000.'),
      q('t3-missing5', 'compute', '? + 15 300 = 42 800. Số ở dấu ? là số nào?', '? + 15,300 = 42,800. What is the question mark?', [
        o('27 500', '27,500', 'Đúng rồi. Số hạng chưa biết = tổng − số hạng kia = 42 800 − 15 300.', 'Right. The missing addend = total − the other addend = 42,800 − 15,300.', true),
        o('58 100', '58,100', 'Con cộng 42 800 + 15 300. Muốn tìm số hạng chưa biết, lấy tổng trừ đi số hạng đã biết.', 'You added. To find a missing addend, subtract the known addend from the total.'),
        o('37 500', '37,500', 'Ở hàng nghìn, 2 không trừ được 5, con lấy 12 − 5 nhưng quên nhớ 1 sang hàng chục nghìn.', 'In the thousands you did 12 − 5 but forgot to borrow 1 from the ten-thousands.')
      ], '42 800 − 15 300 = 27 500. Thử lại: 27 500 + 15 300 = 42 800.', '42,800 − 15,300 = 27,500. Check: 27,500 + 15,300 = 42,800.'),
      q('t3-weeks', 'real-world', 'Tuần 1 xưởng may được 12 500 cái áo. Tuần 2 may nhiều hơn tuần 1 là 2 300 cái áo. Cả hai tuần may được bao nhiêu cái áo?', 'In week 1 a workshop sews 12,500 shirts. In week 2 it sews 2,300 more than in week 1. How many shirts in both weeks?', [
        o('27 300 cái áo', '27,300 shirts', 'Đúng rồi. Tuần 2: 12 500 + 2 300 = 14 800. Cả hai tuần: 12 500 + 14 800 = 27 300.', 'Right. Week 2: 12,500 + 2,300 = 14,800. Both: 12,500 + 14,800 = 27,300.', true),
        o('14 800 cái áo', '14,800 shirts', 'Đó mới là số áo của tuần 2. Đề hỏi cả hai tuần, phải cộng thêm tuần 1.', 'That is only week 2. The question asks for both weeks.'),
        o('25 000 cái áo', '25,000 shirts', 'Con tính tuần 2 bằng tuần 1 mà quên phần nhiều hơn 2 300 cái áo.', 'You made week 2 the same as week 1 and forgot the extra 2,300.')
      ], 'Bài toán hai bước: tìm tuần 2 trước (14 800 cái áo), rồi cộng hai tuần: 12 500 + 14 800 = 27 300 (cái áo).', 'Two steps: week 2 is 14,800, then 12,500 + 14,800 = 27,300 shirts.',
        fig(figWeeks, 'Sơ đồ: đoạn tuần 1 ghi 12 500. Đoạn tuần 2 dài bằng tuần 1 và thêm một đoạn vàng ghi 2 300. Ngoặc đỏ gộp cả hai đoạn, có dấu hỏi.', 'Diagram: the week 1 bar shows 12,500. The week 2 bar is as long plus a yellow part marked 2,300. A red bracket joins both bars with a question mark.')),
      q('t3-rice', 'real-world', 'Kho có 65 000 kg thóc. Xe chở đi 28 500 kg. Kho còn lại bao nhiêu ki-lô-gam thóc?', 'A store has 65,000 kg of rice. A lorry takes 28,500 kg. How much rice is left?', [
        o('36 500 kg', '36,500 kg', 'Đúng rồi. 65 000 − 28 500 = 36 500.', 'Right. 65,000 − 28,500 = 36,500.', true),
        o('93 500 kg', '93,500 kg', 'Con làm phép cộng rồi. Xe chở thóc đi thì kho bớt đi, phải làm phép trừ.', 'You added. Rice taken away means subtract.'),
        o('47 500 kg', '47,500 kg', 'Con quên nhớ 1 hai lần: sau 10 − 5 ở hàng trăm và sau 15 − 8 ở hàng nghìn.', 'You forgot to borrow twice: after 10 − 5 in the hundreds and after 15 − 8 in the thousands.')
      ], 'Số thóc còn lại là 65 000 − 28 500 = 36 500 (kg). Thử lại: 36 500 + 28 500 = 65 000.', '65,000 − 28,500 = 36,500 kg. Check: 36,500 + 28,500 = 65,000.',
        fig(figRice, 'Kho thóc ghi 65 000 kg. Mũi tên chỉ sang xe tải ghi 28 500 kg.', 'A rice store marked 65,000 kg. An arrow points to a lorry marked 28,500 kg.')),
      q('t3-sign-sum', 'explain', 'Dấu nào điền vào chỗ chấm: 25 000 + 5 000 … 30 000?', 'Which sign goes in the gap: 25,000 + 5,000 … 30,000?', [
        o('=', '=', 'Đúng rồi. 25 000 + 5 000 = 30 000.', 'Right. 25,000 + 5,000 = 30,000.', true),
        o('>', '>', 'Con thấy bên trái có hai số nên nghĩ vế trái lớn hơn. Phải tính tổng trước rồi mới so.', 'Two numbers on the left does not make it bigger. Work out the sum first.'),
        o('<', '<', 'Con so 25 000 với 30 000 mà quên cộng thêm 5 000.', 'You compared 25,000 with 30,000 and forgot to add the 5,000.')
      ], 'Tính vế trái: 25 nghìn + 5 nghìn = 30 nghìn. Hai vế bằng nhau.', 'The left side is 30 thousand, the same as the right.'),
      /* ---- Câu đề của bài m3-mental-math (đề 1, mức nhận biết, kỹ năng mm-add-sub). Nguồn: Gemini soạn, Claude rà,
       * "Gemini sua tieng Viet/bai-thieu-cau-de/m3-mental-math.md" (ngoài repo). Từng bước: 6 nghìn + 3 nghìn = 9 nghìn = 9 000. ---- */
      q('t3-mm-add', 'compute', 'Kết quả của phép tính nhẩm 6 000 + 3 000 là bao nhiêu?', 'What is the result of 6,000 + 3,000 worked out mentally?', [
        o('900', '900', '900 là 9 trăm. Cộng 6 nghìn với 3 nghìn phải ra 9 000.', '900 is 9 hundreds. Adding 6 thousands and 3 thousands gives 9,000.'),   // lỗi: viết thiếu một chữ số 0
        o('9 000', '9,000', '6 nghìn + 3 nghìn = 9 nghìn, viết là 9 000.', '6 thousands + 3 thousands = 9 thousands, or 9,000.', true),
        o('90 000', '90,000', '90 000 là 9 chục nghìn, lớn gấp mười lần 9 000.', '90,000 is 90 thousands, ten times too big.'),   // lỗi: viết thừa một chữ số 0
        o('3 000', '3,000', 'Đề hỏi phép cộng 6 000 + 3 000, không phải phép trừ.', 'The question asks to add 6,000 + 3,000, not subtract.')   // lỗi: trừ thay vì cộng
      ], '6 nghìn + 3 nghìn = 9 nghìn, viết là 9 000.', '6 thousands + 3 thousands = 9 thousands, or 9,000.')
    ] }
  ];

  /* Xem lại bài: sau khi chấm, câu có link tới bài học dạy đúng phần đó (js/mock-exams.js, trường review).
   * Từ 12/2026 trỏ tới hai bài riêng của Chủ đề 11–12 (trước đó trỏ tạm tới bài đến 10 000). */
  var REVIEW = {
    'm3-numbers-100000': 't3-cards5 t3-write5 t3-digit t3-expand5 t3-line5 t3-next t3-compare5 t3-largest t3-round1000 t3-round10000 t3-stores',
    'm3-ops-100000': 't3-add5 t3-sub5 t3-mental t3-missing5 t3-weeks t3-rice t3-sign-sum',
    'm3-mental-math': 't3-mm-add'
  };
  Object.keys(REVIEW).forEach(function (lesson) {
    REVIEW[lesson].split(' ').forEach(function (qid) {
      var hit = null;
      groups.forEach(function (g) { g.items.forEach(function (it) { if (it.id === qid) hit = it; }); });
      if (!hit) throw new Error('toan3-t3: REVIEW names an unknown question ' + qid);
      hit.review = lesson;
    });
  });

  KL.mockExams.register({
    id: 'toan3-t3', course: 'toan3', grade: 3, month: 3, minutes: 30,
    title: { vi: 'Thi thử tháng 3 · Toán 3', en: 'March practice test · Grade 3 maths' },
    scope: { vi: 'Chủ đề 11 · Các số đến 100 000 (Bài 59–62) và Chủ đề 12 · Cộng, trừ trong phạm vi 100 000 (Bài 63–65)', en: 'Topic 11 · Numbers to 100,000 (Lessons 59–62) and Topic 12 · Adding and subtracting within 100,000 (63–65)' },
    intro: [{ vi: 'Con đọc số từ trái sang phải, nhớ xem mỗi chữ số đứng ở hàng nào. Tính ra giấy nháp rồi mới chọn.', en: 'Read numbers from the left and watch which place each digit is in. Work it out on paper, then choose.' }],
    groups: groups
  });
})(typeof window === 'undefined' ? globalThis : window);
