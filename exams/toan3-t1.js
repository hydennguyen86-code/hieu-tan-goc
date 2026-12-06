/* Thi thử tháng 1 · Toán 3 (Kết nối tri thức, tập hai): Chủ đề 8 · Các số đến 10 000 (Bài 45–49).
 * Câu viết riêng cho đề. Mỗi phương án sai là một lỗi hay gặp; phản hồi gọi đúng tên lỗi đó.
 * Hình: khối lập phương, trục số, đồng hồ số La Mã, tờ tiền, cân đĩa đều vẽ đúng số lượng (tests/exams-t1.test.js đếm lại).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, onCircle = KL.svg.onCircle;
  var INK = '#1e293b', RED = '#dc2626', BLUE = '#2563eb', MUTED = '#64748b';
  var BIG = { size: 24, weight: 800, fill: INK };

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

  /* ---------- hình ---------- */
  /** Khối 1000: lập phương 10 × 10 × 10 vẽ phối cảnh, mỗi mặt kẻ 10 × 10 ô. */
  function thousand(x, y, s) {
    var d = s * 0.32, out = '', i, k = s / 10, dk = d / 10;
    out += '<path d="M' + x + ',' + y + ' l' + d + ',' + (-d) + ' h' + s + ' l' + (-d) + ',' + d + ' Z" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/>';
    out += '<path d="M' + (x + s) + ',' + y + ' l' + d + ',' + (-d) + ' v' + s + ' l' + (-d) + ',' + d + ' Z" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>';
    out += '<rect x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>';
    var g = '';
    for (i = 1; i < 10; i++) {
      g += 'M' + (x + i * k) + ',' + y + ' v' + s + ' M' + x + ',' + (y + i * k) + ' h' + s;                              // mặt trước
      g += ' M' + (x + i * k) + ',' + y + ' l' + d + ',' + (-d) + ' M' + (x + i * dk) + ',' + (y - i * dk) + ' h' + s;       // mặt trên
      g += ' M' + (x + s + i * dk) + ',' + (y - i * dk) + ' v' + s + ' M' + (x + s) + ',' + (y + i * k) + ' l' + d + ',' + (-d) + ' '; // mặt bên
    }
    return out + '<path d="' + g + '" stroke="#1d4ed8" stroke-width="0.7" fill="none"/>';
  }
  /** Tấm 100: hình vuông kẻ 10 × 10 ô. */
  function hundred(x, y, s) {
    var g = '', k = s / 10;
    for (var i = 1; i < 10; i++) g += 'M' + (x + i * k) + ',' + y + ' v' + s + ' M' + x + ',' + (y + i * k) + ' h' + s + ' ';
    return '<rect x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" fill="#fde68a" stroke="#b45309" stroke-width="2"/><path d="' + g + '" stroke="#b45309" stroke-width="0.8" fill="none"/>';
  }
  function unit(x, y) { return '<rect x="' + x + '" y="' + y + '" width="14" height="14" fill="#bbf7d0" stroke="#15803d" stroke-width="2"/>'; }
  var figBlocks = card(
    thousand(12, 70, 52) + thousand(92, 70, 52) +
    hundred(176, 58, 50) + hundred(234, 58, 50) + hundred(292, 58, 50) +
    [0, 1, 2, 3, 4].map(function (i) { return unit(360, 34 + i * 20); }).join('') +
    T(46, 166, '1000', '', BIG) + T(126, 166, '1000', '', BIG) +
    T(201, 146, '100', '', BIG) + T(259, 146, '100', '', BIG) + T(317, 146, '100', '', BIG) + T(367, 166, '1', '', BIG), 190);

  function numberLine(labels, from, to, mark) {   // labels: [{ x, text, color }]
    var s = '<line x1="' + from + '" y1="96" x2="' + to + '" y2="96" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>';
    labels.forEach(function (l) {
      s += '<line x1="' + l.x + '" y1="' + (l.small ? 88 : 82) + '" x2="' + l.x + '" y2="' + (l.small ? 104 : 110) + '" stroke="' + INK + '" stroke-width="' + (l.small ? 2 : 4) + '"/>';
      if (l.text) s += T(l.x, 142, l.text, '', { size: 23, weight: 800, fill: l.color || INK });
    });
    return s + (mark || '');
  }
  var figNext = card(numberLine([{ x: 50, text: '9 997' }, { x: 150, text: '9 998' }, { x: 250, text: '9 999' }, { x: 350, text: '?', color: RED }], 20, 380) +
    '<rect x="326" y="118" width="48" height="34" rx="8" fill="none" stroke="' + RED + '" stroke-width="3"/>', 180);

  var figRound = (function () {
    var ticks = [];
    for (var i = 0; i <= 10; i++) ticks.push({ x: 50 + i * 30, small: i % 5 !== 0, text: i === 0 ? '1 230' : i === 10 ? '1 240' : '' });
    var px = 50 + 6 * 30;   // 1 236
    var mark = '<circle cx="' + px + '" cy="96" r="9" fill="' + RED + '"/>' + T(px, 62, '1 236', '', { size: 23, weight: 800, fill: RED });
    return card(numberLine(ticks, 30, 370, mark), 170);
  })();

  var ROMAN = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  /** Mặt đồng hồ số La Mã; kim tính bằng góc (độ, chiều kim đồng hồ từ số XII). */
  function romanClock(hourDeg, minuteDeg) {
    var cx = 200, cy = 118, s = '<circle cx="' + cx + '" cy="' + cy + '" r="104" fill="#fff" stroke="' + INK + '" stroke-width="5"/>';
    for (var m = 0; m < 60; m++) {
      var a = onCircle(cx, cy, 98, m * 6), b = onCircle(cx, cy, m % 5 ? 93 : 88, m * 6);
      s += '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' + MUTED + '" stroke-width="' + (m % 5 ? 1.5 : 3) + '"/>';
    }
    ROMAN.forEach(function (r, i) { var p = onCircle(cx, cy, 76, i * 30); s += T(p.x, p.y + 8, r, '', { size: 22, weight: 800, fill: INK }); });
    var hEnd = onCircle(cx, cy, 38, hourDeg), mEnd = onCircle(cx, cy, 58, minuteDeg);   // hai kim ngắn hơn vòng số, không che số
    s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + hEnd.x + '" y2="' + hEnd.y + '" stroke="' + INK + '" stroke-width="9" stroke-linecap="round"/>';
    s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + mEnd.x + '" y2="' + mEnd.y + '" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round"/>';
    return card(s + '<circle cx="' + cx + '" cy="' + cy + '" r="7" fill="' + INK + '"/>', 236);
  }
  var figNine = romanClock(270, 0);          // 9 giờ: kim ngắn chỉ IX, kim dài chỉ XII
  var figHalfFour = romanClock(135, 180);    // 4 giờ 30 phút: kim ngắn ở giữa IV và V, kim dài chỉ VI

  function note(x, y, value, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="150" height="70" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>' +
      '<rect x="' + (x + 8) + '" y="' + (y + 8) + '" width="134" height="54" rx="6" fill="none" stroke="' + stroke + '" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      T(x + 75, y + 45, value, '', { size: 28, weight: 900, fill: stroke });
  }
  var figMoney = card(note(30, 30, '5 000', '#e9d5ff', '#6b21a8') + note(220, 30, '2 000', '#fed7aa', '#9a3412') + note(125, 118, '2 000', '#fed7aa', '#9a3412'), 210);

  var figCards = card([['0', 30], ['3', 120], ['7', 210], ['9', 300]].map(function (c) {
    return '<rect x="' + c[1] + '" y="40" width="70" height="96" rx="12" fill="#fff" stroke="#7c3aed" stroke-width="4"/>' + T(c[1] + 35, 104, c[0], '', { size: 44, weight: 900, fill: '#6d28d9' });
  }).join(''), 176);

  /** Cân đĩa kiểu Roberval: hai đĩa đặt trên hai trụ, không có dây treo, để nhãn quả cân nằm thoáng phía trên. */
  var figScale = (function () {
    var s = '<rect x="150" y="196" width="100" height="14" rx="6" fill="#64748b"/><rect x="192" y="150" width="16" height="48" fill="#94a3b8"/>';
    s += '<line x1="70" y1="150" x2="330" y2="150" stroke="' + INK + '" stroke-width="8" stroke-linecap="round"/><circle cx="200" cy="150" r="9" fill="' + INK + '"/>';
    function pan(cx) {
      return '<rect x="' + (cx - 4) + '" y="128" width="8" height="22" fill="' + INK + '"/>' +
        '<path d="M' + (cx - 80) + ',128 h160 l-14,14 h-132 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
    }
    s += pan(98) + pan(302);
    s += '<ellipse cx="98" cy="104" rx="48" ry="24" fill="#4ade80" stroke="#166534" stroke-width="3"/><path d="M60,96 q38,-12 76,0 M56,108 q42,-8 84,0" stroke="#166534" stroke-width="2.5" fill="none"/>';
    /** quả cân hình thang: 1 kg to hơn 500 g; nhãn chữ tối đặt ngay trên quả cân */
    function weight(x, w, hgt, label) {
      return '<path d="M' + (x - w / 2) + ',128 l7,' + (-hgt) + ' h' + (w - 14) + ' l7,' + hgt + ' Z" fill="#475569" stroke="' + INK + '" stroke-width="2"/>' +
        '<rect x="' + (x - 6) + '" y="' + (128 - hgt - 8) + '" width="12" height="8" rx="3" fill="#475569" stroke="' + INK + '" stroke-width="2"/>' +
        T(x, 128 - hgt - 16, label, '', { size: 22, weight: 900, fill: INK });
    }
    s += weight(248, 50, 50, '1 kg') + weight(300, 50, 50, '1 kg') + weight(358, 38, 32, '500 g');
    return card(s, 220);
  })();

  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Đọc, viết số có bốn chữ số', en: 'Part 1 · Reading and writing four-digit numbers' }, items: [
      q('t3-blocks', 'compute', 'Trong hình có tất cả bao nhiêu khối lập phương nhỏ?', 'How many small cubes are there in all?', [
        o('2 305', '2,305', 'Đúng rồi. 2 nghìn, 3 trăm, 0 chục, 5 đơn vị.', 'Right: 2 thousands, 3 hundreds, 0 tens, 5 ones.', true),
        o('235', '235', 'Con quên hàng nghìn và hàng chục. Không có thanh chục nào thì vẫn phải viết chữ số 0.', 'You lost the thousands and tens. No tens means writing a 0.'),
        o('2 350', '2,350', 'Con đặt 5 vào hàng chục. Năm khối lẻ là 5 đơn vị.', 'You put the 5 in the tens place. Five single cubes are 5 ones.')
      ], 'Có hai khối 1000, ba tấm 100, không có thanh 10 và năm khối lẻ. Ta được số 2 305.', 'Two 1000-cubes, three 100-flats, no tens, five ones: 2,305.',
        fig(figBlocks, 'Hai khối lập phương lớn ghi 1000, ba tấm vuông ghi 100 và năm khối nhỏ ghi 1.', 'Two big cubes marked 1000, three square flats marked 100 and five small cubes marked 1.')),
      q('t3-read', 'explain', 'Số 4 072 đọc là gì?', 'How do we read 4,072?', [
        o('Bốn nghìn không trăm bảy mươi hai', 'Four thousand and seventy-two', 'Đúng rồi. Hàng trăm là 0 nên đọc "không trăm".', 'Right. In Vietnamese the 0 hundreds is read aloud as "zero hundred".', true),
        o('Bốn trăm bảy mươi hai', 'Four hundred and seventy-two', 'Đó là số 472. Con đọc thiếu hàng nghìn.', 'That is 472. You left out the thousands.'),
        o('Bốn nghìn bảy trăm hai mươi', 'Four thousand seven hundred and twenty', 'Đó là số 4 720. Chữ số 7 ở hàng chục, không phải hàng trăm.', 'That is 4,720. The 7 is in the tens place, not the hundreds.')
      ], 'Đọc từ hàng nghìn sang phải. Số này có 4 nghìn, 0 trăm, 7 chục, 2 đơn vị.', 'Read from the thousands: 4 thousands, 0 hundreds, 7 tens, 2 ones.'),
      q('t3-write', 'compute', 'Số gồm 5 nghìn, 6 chục và 3 đơn vị viết là gì?', 'Which number has 5 thousands, 6 tens and 3 ones?', [
        o('5 063', '5,063', 'Đúng rồi. Không có trăm nên hàng trăm viết 0.', 'Right. No hundreds, so the hundreds digit is 0.', true),
        o('563', '563', 'Con quên viết chữ số 0 ở hàng trăm. Số viết ra chỉ còn 3 chữ số.', 'You dropped the 0 in the hundreds place, so it has only 3 digits.'),
        o('5 603', '5,603', 'Con đặt 6 vào hàng trăm rồi. Đề bài cho 6 chục.', 'You put the 6 in the hundreds place. It is 6 tens.')
      ], 'Viết lần lượt từ hàng nghìn đến đơn vị là 5, 0, 6, 3.', 'Write thousands, hundreds, tens, ones: 5, 0, 6, 3.'),
      q('t3-expand', 'compute', '8 000 + 400 + 9 = ?', '8,000 + 400 + 9 = ?', [
        o('8 409', '8,409', 'Đúng rồi. Không có chục nên hàng chục là 0.', 'Right. No tens, so the tens digit is 0.', true),
        o('8 490', '8,490', 'Con đặt 9 vào hàng chục. Số 9 ở đây là 9 đơn vị.', 'You put the 9 in the tens place. It is 9 ones.'),
        o('849', '849', 'Con bỏ mất chữ số 0 ở hàng chục nên số chỉ còn ba chữ số. 849 chỉ có 8 trăm, không phải 8 nghìn.', 'You dropped the 0 in the tens place, so only three digits are left. 849 has 8 hundreds, not 8 thousands.')
      ], '8 nghìn, 4 trăm, 0 chục, 9 đơn vị viết là 8 409.', '8 thousands, 4 hundreds, 0 tens, 9 ones: 8,409.'),
      q('t3-next', 'predict', 'Trên tia số, số nào ở chỗ dấu hỏi?', 'Which number goes where the question mark is?', [
        o('10 000', '10,000', 'Đúng rồi. 9 999 thêm 1 là 10 000, đọc là mười nghìn.', 'Right. 9,999 plus 1 is 10,000.', true),
        o('1 000', '1,000', '1 000 nhỏ hơn 9 999 nhiều. Đi sang phải thì số lớn dần, không quay lại.', '1,000 is much smaller. Numbers grow to the right; they do not go back.'),
        o('9 998', '9,998', '9 998 đứng trước 9 999. Ô dấu hỏi đứng sau.', '9,998 comes before 9,999. The box comes after it.')
      ], 'Mỗi vạch sau hơn vạch trước 1. Sau 9 999 là 10 000.', 'Each mark is 1 more. After 9,999 comes 10,000.',
        fig(figNext, 'Tia số có các vạch 9 997, 9 998, 9 999 và một ô dấu hỏi ở vạch tiếp theo.', 'A number line with 9,997, 9,998, 9,999 and a question mark at the next mark.'))
    ] },
    { title: { vi: 'Phần 2 · So sánh số', en: 'Part 2 · Comparing numbers' }, items: [
      q('t3-compare', 'compute', '6 890 ... 6 908, con chọn dấu nào?', 'Pick the right sign: 6,890 ... 6,908', [
        o('<', '<', 'Đúng rồi. Hàng nghìn bằng nhau, hàng trăm thì 8 < 9.', 'Right. Same thousands; hundreds 8 < 9.', true),
        o('>', '>', 'Con so hàng chục (9 và 0) trước. Phải so từ hàng nghìn rồi đến hàng trăm.', 'You compared the tens first. Start from thousands, then hundreds.'),
        o('=', '=', 'Hai số có các chữ số giống nhau nhưng đứng khác hàng. Vì thế chúng không bằng nhau.', 'Same digits in different places, so they are not equal.')
      ], 'So từ trái sang phải, ta thấy 6 = 6 rồi 8 < 9. Vậy 6 890 < 6 908.', 'Left to right: 6 = 6, then 8 < 9. So 6,890 < 6,908.'),
      q('t3-biggest', 'compute', 'Số nào lớn nhất?', 'Which number is the greatest?', [
        o('3 910', '3,910', 'Đúng rồi. Số này có hàng trăm là 9, lớn nhất.', 'Right. Its hundreds digit, 9, is the biggest.', true),
        o('3 099', '3,099', 'Con thấy nhiều chữ số 9 nên tưởng lớn. Số này có hàng trăm là 0 thôi.', 'Lots of 9s does not make it big. Its hundreds digit is 0.'),
        o('3 190', '3,190', 'Con so hàng chục (9) trước rồi. Phải so hàng trăm trước vì 1 < 9.', 'You compared tens first. Compare hundreds first: 1 < 9.')
      ], 'Ba số đều có 3 nghìn. So hàng trăm thì 9 > 1 > 0.', 'All have 3 thousands. Hundreds: 9 > 1 > 0.'),
      q('t3-order', 'compute', 'Xếp 2 506, 2 065, 2 650 theo thứ tự từ bé đến lớn.', 'Order 2,506, 2,065, 2,650 from smallest to greatest.', [
        o('2 065; 2 506; 2 650', '2,065; 2,506; 2,650', 'Đúng rồi. So hàng trăm thì 0 < 5 < 6.', 'Right. Hundreds: 0 < 5 < 6.', true),
        o('2 650; 2 065; 2 506', '2,650; 2,065; 2,506', 'Con xếp theo chữ số cuối (0, 5, 6). Phải so từ hàng nghìn rồi đến hàng trăm.', 'You ordered by the last digit. Compare from the left.'),
        o('2 650; 2 506; 2 065', '2,650; 2,506; 2,065', 'Con xếp từ lớn đến bé rồi. Đề bài hỏi từ bé đến lớn.', 'That is greatest to smallest. The question asks smallest first.')
      ], 'Ba số cùng có 2 nghìn. So hàng trăm thì 2 065 < 2 506 < 2 650.', 'Same thousands; hundreds give 2,065 < 2,506 < 2,650.'),
      q('t3-digits', 'compute', 'Dùng cả bốn thẻ, xếp được số lớn nhất là số nào?', 'Using all four cards, what is the greatest number?', [
        o('9 730', '9,730', 'Đúng rồi. Con xếp chữ số lớn nhất đứng đầu, rồi nhỏ dần.', 'Right. Biggest digit first, then smaller ones.', true),
        o('3 079', '3,079', 'Đó là số bé nhất xếp được. Đề bài hỏi số lớn nhất.', 'That is the smallest one. The question asks for the greatest.'),
        o('9 703', '9,703', 'Con đổi nhầm hai chữ số cuối. Hàng chục phải là 3 vì lớn hơn 0.', 'Close, but the tens digit should be 3, which beats 0.')
      ], 'Xếp các chữ số từ lớn đến bé, ta được 9, 7, 3, 0.', 'Digits from biggest to smallest: 9, 7, 3, 0.',
        fig(figCards, 'Bốn thẻ ghi các số 0, 3, 7, 9.', 'Four number cards: 0, 3, 7, 9.'))
    ] },
    { title: { vi: 'Phần 3 · Chữ số La Mã', en: 'Part 3 · Roman numerals' }, items: [
      q('t3-roman-clock', 'compute', 'Đồng hồ chỉ mấy giờ?', 'What time does the clock show?', [
        o('9 giờ', '9 o’clock', 'Đúng rồi. Kim ngắn chỉ IX là 9, kim dài chỉ XII.', 'Right. The short hand points to IX, which is 9.', true),
        o('11 giờ', '11 o’clock', 'Con đọc nhầm IX thành 11. Chữ I đứng trước X nghĩa là bớt 1, còn 9.', 'IX is 9, not 11. I before X means one less.'),
        o('12 giờ', '12 o’clock', 'Con đọc nhầm kim dài rồi. Giờ phải nhìn kim ngắn, kim ngắn chỉ IX.', 'You read the long hand. The short hand shows the hour.')
      ], 'Kim ngắn chỉ IX (9), kim dài chỉ XII là 9 giờ đúng.', 'Short hand at IX (9), long hand at XII: 9 o’clock.',
        fig(figNine, 'Đồng hồ số La Mã, kim ngắn chỉ IX, kim dài chỉ XII.', 'A clock with Roman numerals; the short hand points to IX, the long hand to XII.')),
      q('t3-roman-half', 'compute', 'Đồng hồ chỉ mấy giờ?', 'What time does the clock show?', [
        o('4 giờ 30 phút', '4:30', 'Đúng rồi. Kim ngắn qua IV, kim dài chỉ VI.', 'Right. The short hand is past IV; the long hand is at VI.', true),
        o('5 giờ 30 phút', '5:30', 'Kim ngắn chưa tới V. Kim ngắn ở giữa hai số thì con lấy số kim vừa đi qua.', 'The short hand has not reached V. Between two numbers, take the one it has just passed.'),
        o('6 giờ 20 phút', '6:20', 'Con đọc nhầm hai kim, lấy kim dài làm giờ, kim ngắn làm phút. Kim ngắn mới chỉ giờ.', 'You swapped the hands: the long hand was read as hours. The short hand shows the hour.')
      ], 'Kim ngắn ở giữa IV và V là 4 giờ. Kim dài chỉ VI là 30 phút.', 'Short hand between IV and V: 4. Long hand at VI: 30 minutes.',
        fig(figHalfFour, 'Đồng hồ số La Mã, kim ngắn ở giữa IV và V, kim dài chỉ VI.', 'A clock with Roman numerals; the short hand is between IV and V, the long hand at VI.')),
      q('t3-roman-read', 'explain', 'Số La Mã XIV là số mấy?', 'Which number is the Roman numeral XIV?', [
        o('14', '14', 'Đúng rồi. X là 10, IV là 4.', 'Right. X is 10, IV is 4.', true),
        o('16', '16', 'Con cộng thêm chữ I rồi. Chữ I đứng trước V thì bớt 1 nên IV là 4.', 'You added the I. I before V means one less: IV is 4.'),
        o('104', '104', 'Con ghép 10 với 4 thành một số. Phải cộng lại là 10 + 4.', 'You wrote 10 and then 4 next to it. Add them: 10 + 4.')
      ], 'XIV = X + IV = 10 + 4 = 14.', 'XIV = X + IV = 10 + 4 = 14.'),
      q('t3-roman-write', 'explain', 'Số 19 viết bằng chữ số La Mã là gì?', 'How do we write 19 in Roman numerals?', [
        o('XIX', 'XIX', 'Đúng rồi. X là 10, IX là 9.', 'Right. X is 10, IX is 9.', true),
        o('XVIIII', 'XVIIII', 'Con viết bốn chữ I liền nhau là sai. Số 9 viết là IX.', 'Never four I’s in a row. 9 is written IX.'),
        o('IXX', 'IXX', 'Con đặt chữ I lên đầu rồi. Phải viết 10 trước rồi đến 9, tức là X rồi IX.', 'You put the I first. Write 10, then 9: X then IX.')
      ], 'Vì 19 = 10 + 9 nên viết X rồi IX, thành XIX.', '19 = 10 + 9: X then IX, XIX.')
    ] },
    { title: { vi: 'Phần 4 · Làm tròn số', en: 'Part 4 · Rounding' }, items: [
      q('t3-round-ten', 'compute', 'Làm tròn 1 236 đến hàng chục được số nào?', 'Round 1,236 to the nearest ten.', [
        o('1 240', '1,240', 'Đúng rồi. Chữ số hàng đơn vị là 6. Từ 5 trở lên thì làm tròn lên.', 'Right. The ones digit is 6; 5 or more rounds up.', true),
        o('1 230', '1,230', 'Con làm tròn xuống rồi. Hàng đơn vị là 6 nên phải làm tròn lên.', 'You rounded down. The ones digit is 6, so round up.'),
        o('1 200', '1,200', 'Con làm tròn đến hàng trăm rồi. Đề bài hỏi hàng chục.', 'That is rounding to hundreds. The question asks for tens.')
      ], 'Trên tia số, 1 236 gần 1 240 hơn 1 230.', 'On the line, 1,236 is nearer 1,240 than 1,230.',
        fig(figRound, 'Tia số từ 1 230 đến 1 240, chấm đỏ ở 1 236.', 'A number line from 1,230 to 1,240 with a red dot at 1,236.')),
      q('t3-round-half', 'compute', 'Làm tròn 4 350 đến hàng trăm được số nào?', 'Round 4,350 to the nearest hundred.', [
        o('4 400', '4,400', 'Đúng rồi. Chữ số hàng chục là 5 thì làm tròn lên.', 'Right. A tens digit of 5 rounds up.', true),
        o('4 300', '4,300', 'Con làm tròn xuống với chữ số 5 rồi. Từ 5 trở lên phải làm tròn lên.', 'You rounded 5 down. 5 or more rounds up.'),
        o('4 000', '4,000', 'Con làm tròn đến hàng nghìn rồi. Đề bài hỏi hàng trăm.', 'That is rounding to thousands. The question asks for hundreds.')
      ], 'Làm tròn đến hàng trăm thì nhìn hàng chục. Chữ số đó là 5 nên làm tròn lên 4 400.', 'Look at the tens digit: 5, so round up to 4,400.'),
      q('t3-round-farm', 'real-world', 'Trang trại có 2 847 con gà. Làm tròn đến hàng trăm thì khoảng bao nhiêu con?', 'A farm has 2,847 hens. Rounded to the nearest hundred, about how many?', [
        o('2 800 con', '2,800 hens', 'Đúng rồi. Hàng chục là 4, nhỏ hơn 5 nên làm tròn xuống.', 'Right. The tens digit 4 is less than 5, so round down.', true),
        o('2 900 con', '2,900 hens', 'Con nhìn nhầm chữ số 7 ở hàng đơn vị. Làm tròn đến hàng trăm thì nhìn hàng chục.', 'You looked at the 7 in the ones. For hundreds, look at the tens.'),
        o('2 850 con', '2,850 hens', 'Con làm tròn đến hàng chục rồi. Đề bài hỏi hàng trăm.', 'That is rounding to tens. The question asks for hundreds.')
      ], '2 847 nằm giữa 2 800 và 2 900, gần 2 800 hơn.', '2,847 is between 2,800 and 2,900, nearer 2,800.')
    ] },
    { title: { vi: 'Phần 5 · Luyện tập chung', en: 'Part 5 · Mixed practice' }, items: [
      q('t3-money', 'real-world', 'Mẹ đưa con các tờ tiền như hình. Con có bao nhiêu tiền?', 'Mum gives you these notes. How much money do you have?', [
        o('9 000 đồng', '9,000 dong', 'Đúng rồi. 5 000 + 2 000 + 2 000 = 9 000.', 'Right. 5,000 + 2,000 + 2,000 = 9,000.', true),
        o('3 000 đồng', '3,000 dong', 'Con chỉ đếm số tờ (3 tờ). Phải cộng số tiền ghi trên mỗi tờ.', 'You counted the notes. Add the values on them.'),
        o('7 000 đồng', '7,000 dong', 'Con chỉ tính mỗi loại một tờ. Có hai tờ 2 000 đồng.', 'You counted each kind once. There are two 2,000 notes.')
      ], 'Cộng số tiền trên từng tờ, ta có 5 000 + 2 000 + 2 000 = 9 000 đồng.', 'Add every note: 5,000 + 2,000 + 2,000 = 9,000 dong.',
        fig(figMoney, 'Một tờ 5 000 đồng và hai tờ 2 000 đồng.', 'One 5,000 dong note and two 2,000 dong notes.')),
      q('t3-scale', 'real-world', 'Cân thăng bằng. Quả dưa nặng bao nhiêu gam?', 'The scale is balanced. How many grams does the melon weigh?', [
        o('2 500 g', '2,500 g', 'Đúng rồi. Vì 1 kg = 1 000 g nên 1 000 + 1 000 + 500 = 2 500.', 'Right. 1 kg = 1,000 g, so 1,000 + 1,000 + 500 = 2,500.', true),
        o('502 g', '502 g', 'Con cộng 1 + 1 + 500 rồi. Con quên đổi 1 kg thành 1 000 g.', 'You added 1 + 1 + 500 and forgot 1 kg is 1,000 g.'),
        o('2 050 g', '2,050 g', 'Con viết 5 vào hàng chục. 500 g là 5 trăm.', 'You put the 5 in the tens place. 500 g is 5 hundreds.')
      ], 'Đổi ra gam rồi cộng lại, ta được 1 000 g + 1 000 g + 500 g = 2 500 g.', 'Change to grams, then add: 1,000 + 1,000 + 500 = 2,500 g.',
        fig(figScale, 'Cân đĩa đang thăng bằng. Một bên là quả dưa, bên kia có hai quả cân 1 kg và một quả cân 500 g.', 'A balanced scale: a melon on one side, two 1 kg weights and one 500 g weight on the other.'))
    ] }
  ];

  KL.mockExams.register({
    id: 'toan3-t1', course: 'toan3', grade: 3, month: 1, minutes: 30,
    title: { vi: 'Thi thử tháng 1 · Toán 3', en: 'January practice test · Grade 3 maths' },
    scope: { vi: 'Chủ đề 8 · Các số đến 10 000 (Bài 45–49)', en: 'Topic 8 · Numbers to 10,000 (Lessons 45–49)' },
    intro: [{ vi: 'Con đọc kĩ từng câu, nhìn hình rồi mới chọn.', en: 'Read each question and look at the picture before you choose.' }],
    groups: groups
  });
})(typeof window === 'undefined' ? globalThis : window);
