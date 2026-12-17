/* Ôn giữa học kỳ 2 · Toán 3 (Kết nối tri thức với cuộc sống, NXB Giáo dục Việt Nam, CT GDPT 2018).
 * Phạm vi: Nửa đầu học kỳ 2 — Chủ đề 8–10 (Bài 45–58): Các số đến 10 000, Số La Mã, Chu vi – diện tích,
 * Cộng – trừ – nhân – chia trong phạm vi 10 000, Tìm thành phần chưa biết, Bài toán hai bước tính.
 * Nguồn tham khảo: Nội dung 6 bài học Toán 3 trong lessons/ (m3-numbers-10000, m3-roman, m3-perimeter-area,
 * m3-ops-10000, m3-find-unknown, m3-two-step) và khuôn mã exams/toan3-hk2.js; đối chiếu ngày 17/12/2026.
 * Tính nguyên bản: Toàn bộ 20 câu trắc nghiệm song ngữ và 7 hình vẽ SVG đúng tỉ lệ được biên soạn mới hoàn toàn,
 * không sao chép câu hỏi từ đề tháng (toan3-t1..t5), đề ôn cuối năm (toan3-hk2), bài học hay nguồn bên ngoài.
 * Cấu trúc: 20 câu trắc nghiệm, không tự luận (lớp 3), 35 phút, final: 'mid', month: 3.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, onCircle = KL.svg.onCircle;
  var INK = '#1e293b', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', AMBER = '#b45309';
  var LBL = { size: 19, weight: 800, fill: INK };

  function card360(inner, h) {
    return '<svg viewBox="0 0 360 ' + (h || 190) + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="4" y="4" width="352" height="' + ((h || 190) - 8) + '" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
      inner + '</svg>';
  }
  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, review, pVi, pEn, options, eVi, eEn, figure) {
    var x = { id: id, type: 'mcq', kind: kind, review: review, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }
  function fig(svg, altVi, altEn) { return { svg: svg, alt: { vi: altVi, en: altEn } }; }

  /* ---------- Hình 1 (m3g-03): Tia số cách đều 100 đơn vị từ 5 200 đến 5 600 ---------- */
  var figNumberLine = (function () {
    var xs = [44, 112, 180, 248, 316];
    var labels = ['5200', '5300', '?', '5500', '5600'];
    var s = '<line x1="22" y1="80" x2="342" y2="80" stroke="' + INK + '" stroke-width="3"/>' +
      '<polygon points="346,80 334,73 334,87" fill="' + INK + '"/>';
    xs.forEach(function (x, i) {
      s += '<line x1="' + x + '" y1="70" x2="' + x + '" y2="90" stroke="' + INK + '" stroke-width="3"/>';
      if (i === 2) {
        s += '<line x1="' + x + '" y1="24" x2="' + x + '" y2="62" stroke="' + RED + '" stroke-width="3.5"/>' +
          '<polygon points="' + x + ',68 ' + (x - 7) + ',55 ' + (x + 7) + ',55" fill="' + RED + '"/>' +
          T(x, 116, '?', '', { size: 22, weight: 900, fill: RED });
      } else {
        s += T(x, 116, labels[i], '', { size: 18, weight: 800, fill: INK });
      }
    });
    return fig(card360(s, 134),
      'Tia số chia đều các vạch 5 200, 5 300, dấu hỏi có mũi tên đỏ chỉ vào, 5 500, 5 600.',
      'A number line with even ticks at 5200, 5300, a red arrow at ?, 5500, and 5600.');
  })();

  /* ---------- Hình 2 (m3g-05): Đồng hồ chữ số La Mã đủ 12 số (I–XII) chỉ 4 giờ đúng ---------- */
  var figRomanClock = (function () {
    var cx = 180, cy = 124, r = 104;
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="3.5"/>';
    for (var i = 0; i < 12; i++) {
      var a = onCircle(cx, cy, r - 2, i * 30), b = onCircle(cx, cy, r - 9, i * 30);
      s += '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' + INK + '" stroke-width="2.5"/>';
    }
    var romans = [[12, 'XII'], [1, 'I'], [2, 'II'], [3, 'III'], [4, 'IV'], [5, 'V'], [6, 'VI'], [7, 'VII'], [8, 'VIII'], [9, 'IX'], [10, 'X'], [11, 'XI']];
    romans.forEach(function (pair) {
      var p = onCircle(cx, cy, r - 24, pair[0] * 30);
      s += T(p.x, p.y + 6, pair[1], '', { size: 18, weight: 800, fill: INK });
    });
    var hp = onCircle(cx, cy, r * 0.44, 4 * 30), mp = onCircle(cx, cy, r * 0.61, 0);
    s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + hp.x + '" y2="' + hp.y + '" stroke="' + BLUE + '" stroke-width="7" stroke-linecap="round"/>' +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + mp.x + '" y2="' + mp.y + '" stroke="' + RED + '" stroke-width="4.5" stroke-linecap="round"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="' + INK + '"/>';
    return fig(card360(s, 248),
      'Mặt đồng hồ ghi đủ 12 chữ số La Mã từ I đến XII. Kim ngắn xanh chỉ đúng IV, kim dài đỏ chỉ đúng XII.',
      'A Roman numeral clock showing all 12 numerals from I to XII. The short blue hand points to IV and the long red hand points to XII.');
  })();

  /* ---------- Hình 3 (m3g-07): Hình vuông cạnh 7 cm (tỉ lệ 1 cm = 18 px => 126 × 126) ---------- */
  var figSquare7 = (function () {
    var side = 7 * 18, x = 117, y = 44;
    var s = '<rect x="' + x + '" y="' + y + '" width="' + side + '" height="' + side + '" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="3.5"/>' +
      T(x + side / 2, y - 12, '7 cm', '', LBL);
    return fig(card360(s, 192),
      'Hình vuông màu vàng nhạt có độ dài một cạnh ghi 7 cm.',
      'A light yellow square with one side labelled 7 cm.');
  })();

  /* ---------- Hình 4 (m3g-08): Lưới 1 cm² có hình tô xanh gồm 11 ô vuông ---------- */
  var figGrid11 = (function () {
    var u = 30, gx = 90, gy = 28, cols = 6, rows = 4;
    var cells = [
      [1, 0], [2, 0], [3, 0],
      [1, 1], [2, 1], [3, 1], [4, 1],
      [1, 2], [2, 2], [3, 2], [4, 2]
    ];
    var s = '';
    cells.forEach(function (c) {
      s += '<rect x="' + (gx + c[0] * u) + '" y="' + (gy + c[1] * u) + '" width="' + u + '" height="' + u + '" fill="#86efac"/>';
    });
    for (var i = 0; i <= cols; i++) {
      s += '<line x1="' + (gx + i * u) + '" y1="' + gy + '" x2="' + (gx + i * u) + '" y2="' + (gy + rows * u) + '" stroke="#64748b" stroke-width="1.5"/>';
    }
    for (var j = 0; j <= rows; j++) {
      s += '<line x1="' + gx + '" y1="' + (gy + j * u) + '" x2="' + (gx + cols * u) + '" y2="' + (gy + j * u) + '" stroke="#64748b" stroke-width="1.5"/>';
    }
    s += T(180, 174, '1 ô = 1 cm²', '1 square = 1 cm²', { size: 18, weight: 800, fill: GREEN });
    return fig(card360(s, 212),
      'Lưới ô vuông nhỏ, mỗi ô là 1 cm². Phần tô màu xanh lá gồm 3 ô ở hàng trên, 4 ô ở hàng giữa và 4 ô ở hàng dưới.',
      'A square grid where 1 square is 1 cm². The green shape has 3 squares in the top row, 4 in the middle row, and 4 in the bottom row.');
  })();

  /* ---------- Hình 5 (m3g-09): Hình chữ nhật 8 cm × 5 cm (tỉ lệ 1 cm = 22 px => 176 × 110) ---------- */
  var figRect8x5 = (function () {
    var w = 8 * 22, h = 5 * 22, x = 76, y = 44;
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3.5"/>' +
      T(x + w / 2, y - 12, '8 cm', '', LBL) +
      T(x + w + 38, y + h / 2 + 7, '5 cm', '', LBL);
    return fig(card360(s, 176),
      'Hình chữ nhật màu xanh nhạt, chiều dài ghi 8 cm, chiều rộng ghi 5 cm.',
      'A light blue rectangle labelled 8 cm long and 5 cm wide.');
  })();

  /* ---------- Hình 6 (m3g-12): Hai viên gạch vuông cạnh 5 cm ghép sát nhau (1 cm = 18 px => 90 + 90 × 90) ---------- */
  var figTwoTiles = (function () {
    var a = 5 * 18, x = 90, y = 48;
    var s = '<rect x="' + x + '" y="' + y + '" width="' + a + '" height="' + a + '" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3.5"/>' +
      '<rect x="' + (x + a) + '" y="' + y + '" width="' + a + '" height="' + a + '" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3.5"/>' +
      T(x + a / 2, y - 12, '5 cm', '', LBL) +
      T(x + a + a / 2, y - 12, '5 cm', '', LBL) +
      T(x - 34, y + a / 2 + 7, '5 cm', '', LBL);
    return fig(card360(s, 162),
      'Hai hình vuông cạnh 5 cm đặt sát cạnh nhau tạo thành một hình chữ nhật dài hơn.',
      'Two 5 cm squares placed side by side to form a rectangle.');
  })();

  /* ---------- Hình 7 (m3g-18): Ô dấu hỏi × 4 = 3 624 ---------- */
  var figUnknownMul = (function () {
    var s = '<rect x="36" y="34" width="64" height="52" rx="10" fill="#fee2e2" stroke="' + RED + '" stroke-width="3"/>' +
      T(68, 68, '?', '', { size: 26, weight: 900, fill: RED }) +
      T(124, 68, '×', '', { size: 26, weight: 900, fill: INK }) +
      T(160, 68, '4', '', { size: 26, weight: 900, fill: BLUE }) +
      T(202, 68, '=', '', { size: 26, weight: 900, fill: INK }) +
      T(276, 68, '3 624', '', { size: 26, weight: 900, fill: INK });
    return fig(card360(s, 120),
      'Phép tính có ô dấu hỏi màu đỏ nhân 4 bằng 3 624.',
      'An equation showing a red question-mark box times 4 equals 3 624.');
  })();

  var groups = [
    {
      title: { vi: 'Phần 1 · Các số đến 10 000 (Chủ đề 8)', en: 'Part 1 · Numbers to 10,000 (Topic 8)' },
      recap: [
        { vi: 'Số có 4 chữ số gồm hàng nghìn, trăm, chục, đơn vị.', en: 'A 4-digit number has thousands, hundreds, tens, and ones.' },
        { vi: 'Làm tròn: chữ số hàng kế sau từ 5 trở lên thì làm tròn lên.', en: 'Rounding: if the next digit is 5 or more, round up.' },
        { vi: 'Chữ số La Mã: I = 1, V = 5, X = 10; IV = 4, IX = 9.', en: 'Roman numerals: I = 1, V = 5, X = 10; IV = 4, IX = 9.' }
      ],
      items: [
        q('m3g-01', 'explain', 'm3-numbers-10000',
          'Số "bảy nghìn không trăm năm mươi tám" viết là số nào?',
          'How do you write "seven thousand and fifty-eight"?',
          [
            o('7 058', '7 058', '7 nghìn, 0 trăm, 5 chục, 8 đơn vị viết là 7 058.', '7 thousands, 0 hundreds, 5 tens, 8 ones is 7 058.', true),
            o('7 580', '7 580', '7 580 là bảy nghìn năm trăm tám mươi, bị lệch hàng trăm và chục.', '7 580 is seven thousand five hundred eighty.'),
            o('7 508', '7 508', '7 508 có 5 trăm, 0 chục. Đề bài là không trăm, năm mươi tám.', '7 508 has 5 hundreds. The number has 0 hundreds and 5 tens.'),
            o('758', '758', '758 chỉ có 3 chữ số (bảy trăm). Thiếu chữ số 0 ở hàng trăm.', '758 has only 3 digits. You missed 0 in the hundreds place.')
          ],
          'Hàng nghìn là 7, hàng trăm là 0, hàng chục là 5, hàng đơn vị là 8: viết 7 058.',
          'Thousands 7, hundreds 0, tens 5, ones 8: write 7 058.'),
        q('m3g-02', 'explain', 'm3-numbers-10000',
          'Trong số 6 394, chữ số 3 có giá trị bằng bao nhiêu?',
          'In 6 394, what is the value of the digit 3?',
          [
            o('300', '300', 'Chữ số 3 đứng ở hàng trăm nên có giá trị là 300.', 'The digit 3 is in the hundreds place, so its value is 300.', true),
            o('3', '3', '3 là tên chữ số, không phải giá trị ở hàng trăm.', '3 is just the digit, not its value in the hundreds place.'),
            o('30', '30', '30 là hàng chục. Ở đây chữ số 9 mới ở hàng chục.', '30 is for tens; here 9 is in the tens place.'),
            o('3 000', '3 000', 'Hàng nghìn là chữ số 6, còn chữ số 3 ở hàng trăm.', '6 is in the thousands place; 3 is in the hundreds place.')
          ],
          'Đếm từ phải sang: 4 đơn vị, 9 chục, 3 trăm, nên chữ số 3 có giá trị 300.',
          'From the right: 4 ones, 9 tens, 3 hundreds, so 3 is worth 300.'),
        q('m3g-03', 'compute', 'm3-numbers-10000',
          'Trên tia số ở hình, mũi tên đỏ chỉ vào số nào?',
          'On the number line, what number does the red arrow point to?',
          [
            o('5 400', '5 400', 'Mỗi vạch tăng thêm 100 đơn vị: 5 300 + 100 = 5 400.', 'Each tick adds 100: 5 300 + 100 = 5 400.', true),
            o('5 350', '5 350', 'Khoảng cách giữa hai vạch liền kề là 100, không phải 50.', 'The step between ticks is 100, not 50.'),
            o('5 310', '5 310', 'Từ 5 200 đến 5 300 tăng 100, nên sau 5 300 phải là 5 400.', 'From 5 200 to 5 300 adds 100, so next is 5 400.'),
            o('5 450', '5 450', '5 450 không cách đều 5 300 và 5 500. Số ở giữa là 5 400.', '5 450 is not halfway between 5 300 and 5 500; 5 400 is.')
          ],
          'Các vạch tăng đều 100 đơn vị: 5 200, 5 300, 5 400, 5 500, 5 600.',
          'Ticks go up by 100 each time: 5 200, 5 300, 5 400, 5 500, 5 600.',
          figNumberLine),
        q('m3g-04', 'real-world', 'm3-numbers-10000',
          'Vườn nhãn ở Hưng Yên thu 3 682 kg. Làm tròn đến hàng nghìn được khoảng mấy kg?',
          'An orchard in Hung Yen harvested 3 682 kg of longan. Rounded to the nearest thousand, about how many kg?',
          [
            o('4 000 kg', '4 000 kg', 'Hàng trăm là 6 (từ 5 trở lên) nên làm tròn lên thành 4 000 kg.', 'The hundreds digit is 6 (5 or more), so round up to 4 000 kg.', true),
            o('3 000 kg', '3 000 kg', 'Hàng trăm là 6 lớn hơn 5 nên phải làm tròn lên, không xuống.', 'The hundreds digit is 6, so round up, not down.'),
            o('3 700 kg', '3 700 kg', '3 700 là làm tròn đến hàng trăm. Đề hỏi làm tròn đến hàng nghìn.', '3 700 rounds to the nearest hundred, not thousand.'),
            o('3 680 kg', '3 680 kg', '3 680 là làm tròn đến hàng chục. Làm tròn hàng nghìn được 4 000.', '3 680 rounds to the nearest ten; nearest thousand is 4 000.')
          ],
          'Số 3 682 có chữ số hàng trăm là 6 ≥ 5 nên làm tròn đến hàng nghìn được 4 000 kg.',
          'In 3 682, the hundreds digit is 6 (5 or more), so it rounds to 4 000 kg.'),
        q('m3g-05', 'compute', 'm3-roman',
          'Đồng hồ chữ số La Mã trên hình đang chỉ mấy giờ?',
          'What time does the Roman numeral clock show?',
          [
            o('4 giờ', '4 o\'clock', 'Kim ngắn chỉ số IV (4) và kim dài chỉ XII (12) là 4 giờ đúng.', 'Short hand at IV (4) and long hand at XII (12) is 4 o\'clock.', true),
            o('6 giờ', '6 o\'clock', '6 là VI (I đứng sau V), còn IV là 4 (5 − 1 = 4).', '6 is VI (I after V), while IV is 4 (5 − 1).'),
            o('5 giờ', '5 o\'clock', '5 là V. Có chữ I đứng trước V thì bớt 1 thành 4 giờ.', '5 is V. With I before V, take away 1 to get 4 o\'clock.'),
            o('12 giờ', '12 o\'clock', '12 giờ thì cả hai kim cùng chỉ vào XII. Ở đây kim ngắn chỉ IV.', 'At 12 o\'clock both hands point to XII; here the short hand points to IV.')
          ],
          'Chữ số La Mã IV là 4; kim ngắn chỉ IV, kim dài chỉ XII nên là 4 giờ.',
          'Roman numeral IV is 4; the short hand at IV and long hand at XII show 4 o\'clock.',
          figRomanClock),
        q('m3g-06', 'find-error', 'm3-roman',
          'Nam viết số 19 bằng chữ số La Mã là XVIIII. Nam sai ở đâu?',
          'Nam writes 19 in Roman numerals as XVIIII. Where is Nam wrong?',
          [
            o('Đúng là XIX, không viết bốn chữ I liền nhau', 'It should be XIX; do not write four I\'s in a row', '9 viết là IX (10 − 1), nên 19 viết là XIX.', '9 is IX (10 − 1), so 19 is written XIX.', true),
            o('Đúng phải là XXI', 'It should be XXI', 'XXI là 21 (10 + 10 + 1). Số 19 là XIX.', 'XXI is 21 (10 + 10 + 1). Nineteen is XIX.'),
            o('Nam viết đúng vì 10 + 5 + 4 = 19', 'Nam is right because 10 + 5 + 4 = 19', 'Trong số La Mã không viết quá ba chữ I liền nhau; 9 là IX.', 'Roman numerals never put four I\'s together; 9 is IX.'),
            o('Đúng phải là XIV', 'It should be XIV', 'XIV là 14 (10 + 4), không phải 19.', 'XIV is 14 (10 + 4), not 19.')
          ],
          'Số La Mã không lặp chữ I bốn lần; 9 viết là IX nên 19 là XIX.',
          'Roman numerals never repeat I four times; 9 is IX, so 19 is XIX.')
      ]
    },
    {
      title: { vi: 'Phần 2 · Chu vi, diện tích (Chủ đề 9)', en: 'Part 2 · Perimeter and area (Topic 9)' },
      recap: [
        { vi: 'Chu vi hình chữ nhật = (dài + rộng) × 2; hình vuông = cạnh × 4.', en: 'Rectangle perimeter = (length + width) × 2; square = side × 4.' },
        { vi: 'Diện tích hình chữ nhật = dài × rộng; hình vuông = cạnh × cạnh.', en: 'Rectangle area = length × width; square = side × side.' },
        { vi: 'Nhớ đổi về cùng đơn vị đo trước khi tính.', en: 'Always convert to the same unit before calculating.' }
      ],
      items: [
        q('m3g-07', 'compute', 'm3-perimeter-area',
          'Chu vi hình vuông trong hình bằng bao nhiêu xăng-ti-mét?',
          'What is the perimeter of the square in centimetres?',
          [
            o('28 cm', '28 cm', 'Chu vi hình vuông bằng cạnh nhân 4: 7 × 4 = 28 cm.', 'Square perimeter is side times 4: 7 × 4 = 28 cm.', true),
            o('49 cm', '49 cm', '7 × 7 = 49 cm² là diện tích, không phải chu vi.', '7 × 7 = 49 cm² is the area, not the perimeter.'),
            o('14 cm', '14 cm', '7 × 2 = 14 cm mới là hai cạnh. Hình vuông có 4 cạnh bằng nhau.', '7 × 2 = 14 cm is only two sides; a square has 4 sides.'),
            o('21 cm', '21 cm', '7 × 3 = 21 cm mới tính ba cạnh. Phải nhân 4 để được 28 cm.', '7 × 3 = 21 cm is only three sides; multiply by 4 for 28 cm.')
          ],
          'Hình vuông có 4 cạnh bằng nhau, mỗi cạnh 7 cm, nên chu vi là 7 × 4 = 28 (cm).',
          'A square has 4 equal 7 cm sides, so its perimeter is 7 × 4 = 28 cm.',
          figSquare7),
        q('m3g-08', 'compute', 'm3-perimeter-area',
          'Mỗi ô vuông nhỏ có diện tích 1 cm². Hình tô xanh có diện tích bao nhiêu?',
          'Each small square has an area of 1 cm². What is the green shape\'s area?',
          [
            o('11 cm²', '11 cm²', 'Đếm theo hàng: 3 + 4 + 4 = 11 ô, nên diện tích là 11 cm².', 'Count by rows: 3 + 4 + 4 = 11 squares, so 11 cm².', true),
            o('9 cm²', '9 cm²', 'Con bỏ sót 2 ô tô xanh nhô ra ở cột bên phải.', 'You missed the 2 green squares sticking out on the right.'),
            o('12 cm²', '12 cm²', 'Góc trên bên phải không tô màu, nên ít hơn 12 ô một ô.', 'The top-right square is not shaded, so it is 1 less than 12.'),
            o('10 cm²', '10 cm²', 'Con đếm lại theo từng hàng: 3 + 4 + 4 = 11 ô vuông.', 'Count each row again: 3 + 4 + 4 = 11 squares.')
          ],
          'Hình tô xanh gồm 3 + 4 + 4 = 11 ô vuông 1 cm², nên diện tích là 11 cm².',
          'The green shape covers 3 + 4 + 4 = 11 unit squares, so its area is 11 cm².',
          figGrid11),
        q('m3g-09', 'compute', 'm3-perimeter-area',
          'Diện tích hình chữ nhật trong hình bằng bao nhiêu?',
          'What is the area of the rectangle in the picture?',
          [
            o('40 cm²', '40 cm²', 'Diện tích hình chữ nhật là dài nhân rộng: 8 × 5 = 40 cm².', 'Rectangle area is length times width: 8 × 5 = 40 cm².', true),
            o('26 cm²', '26 cm²', '(8 + 5) × 2 = 26 cm là chu vi, không phải diện tích.', '(8 + 5) × 2 = 26 cm is the perimeter, not the area.'),
            o('13 cm²', '13 cm²', '8 + 5 = 13 là tổng hai cạnh. Tính diện tích phải nhân hai cạnh.', '8 + 5 = 13 adds the sides. Multiply to find the area.'),
            o('35 cm²', '35 cm²', 'Con nhớ bảng nhân 8: 8 × 5 = 40, không phải 35.', 'Check your 8 times table: 8 × 5 = 40, not 35.')
          ],
          'Diện tích hình chữ nhật bằng chiều dài nhân chiều rộng: 8 × 5 = 40 (cm²).',
          'Rectangle area equals length times width: 8 × 5 = 40 cm².',
          figRect8x5),
        q('m3g-10', 'compute', 'm3-perimeter-area',
          'Bức tranh hình vuông có cạnh dài 9 cm. Diện tích bức tranh bằng bao nhiêu?',
          'A square picture has 9 cm sides. What is its area?',
          [
            o('81 cm²', '81 cm²', 'Diện tích hình vuông là cạnh nhân cạnh: 9 × 9 = 81 cm².', 'Square area is side times side: 9 × 9 = 81 cm².', true),
            o('36 cm²', '36 cm²', '9 × 4 = 36 cm là chu vi hình vuông, không phải diện tích.', '9 × 4 = 36 cm is the perimeter, not the area.'),
            o('18 cm²', '18 cm²', '9 + 9 = 18 là phép cộng. Tính diện tích phải lấy 9 × 9 = 81 cm².', '9 + 9 = 18 adds the sides; area needs 9 × 9 = 81 cm².'),
            o('72 cm²', '72 cm²', '9 × 8 mới bằng 72. Cạnh là 9 cm nên 9 × 9 = 81 cm².', '9 × 8 is 72. With 9 cm sides, 9 × 9 = 81 cm².')
          ],
          'Diện tích hình vuông bằng độ dài một cạnh nhân với chính nó: 9 × 9 = 81 (cm²).',
          'The area of a square is side times side: 9 × 9 = 81 cm².'),
        q('m3g-11', 'find-error', 'm3-perimeter-area',
          'Mặt hộp dài 1 dm, rộng 6 cm. Hà tính diện tích: 1 × 6 = 6 cm². Hà sai ở đâu?',
          'A box top is 1 dm long and 6 cm wide. Ha writes area = 1 × 6 = 6 cm². Where is Ha wrong?',
          [
            o('Chưa đổi 1 dm = 10 cm, đúng là 60 cm²', 'Did not convert 1 dm = 10 cm; the area is 60 cm²', 'Phải đổi 1 dm = 10 cm trước khi nhân: 10 × 6 = 60 cm².', 'Convert 1 dm = 10 cm first, then 10 × 6 = 60 cm².', true),
            o('Hà nhân nhầm, phải ra 16 cm²', 'Ha multiplied wrongly; it should be 16 cm²', '10 + 6 = 16 là phép cộng. Diện tích là 10 × 6 = 60 cm².', '10 + 6 = 16 adds them; area is 10 × 6 = 60 cm².'),
            o('Diện tích phải là 14 cm²', 'The area should be 14 cm²', 'Phải đổi 1 dm = 10 cm rồi lấy 10 × 6 = 60 cm².', 'Convert 1 dm = 10 cm and multiply 10 × 6 = 60 cm².'),
            o('Hà làm đúng rồi', 'Ha is correct', 'Hai số đo đang khác đơn vị (dm và cm), không thể nhân thẳng.', 'The two lengths have different units (dm and cm), so convert first.')
          ],
          'Đổi 1 dm = 10 cm. Diện tích mặt hộp là 10 × 6 = 60 (cm²).',
          'Convert 1 dm = 10 cm. Area: 10 × 6 = 60 cm².'),
        q('m3g-12', 'real-world', 'm3-perimeter-area',
          'Ghép hai viên gạch vuông cạnh 5 cm như hình. Chu vi hình chữ nhật mới là mấy cm?',
          'Two 5 cm square tiles are placed side by side. What is the new rectangle\'s perimeter?',
          [
            o('30 cm', '30 cm', 'Hình mới dài 10 cm, rộng 5 cm nên chu vi là (10 + 5) × 2 = 30 cm.', 'New length is 10 cm, width 5 cm, so perimeter is (10 + 5) × 2 = 30 cm.', true),
            o('40 cm', '40 cm', '40 cm là tổng chu vi hai viên tách rời. Hai cạnh ghép vào giữa không nằm ngoài viền.', '40 cm counts the inner joined edges, which are not on the outside.'),
            o('15 cm', '15 cm', '10 + 5 = 15 cm mới là nửa chu vi. Con nhớ nhân 2 để đủ bốn cạnh.', '10 + 5 = 15 cm is half the perimeter; multiply by 2.'),
            o('25 cm', '25 cm', '5 × 5 = 25 cm² là diện tích một viên gạch, không phải chu vi hình mới.', '5 × 5 = 25 cm² is one tile\'s area, not the new perimeter.')
          ],
          'Hình chữ nhật mới dài 5 + 5 = 10 (cm), rộng 5 cm. Chu vi là (10 + 5) × 2 = 30 (cm).',
          'New rectangle: length 10 cm, width 5 cm. Perimeter: (10 + 5) × 2 = 30 cm.',
          figTwoTiles),
        q('m3g-13', 'real-world', 'm3-perimeter-area',
          'Sân phơi thóc hình chữ nhật dài 9 m, rộng kém dài 3 m. Diện tích sân phơi là bao nhiêu?',
          'A rectangular rice-drying yard is 9 m long, and its width is 3 m less. What is its area?',
          [
            o('54 m²', '54 m²', 'Chiều rộng là 9 − 3 = 6 m. Diện tích là 9 × 6 = 54 m².', 'Width is 9 − 3 = 6 m. Area is 9 × 6 = 54 m².', true),
            o('27 m²', '27 m²', '3 m là phần kém hơn, không phải chiều rộng. Rộng là 9 − 3 = 6 m.', '3 m is how much shorter, not the width. Width is 9 − 3 = 6 m.'),
            o('30 m²', '30 m²', '(9 + 6) × 2 = 30 m là chu vi sân, không phải diện tích.', '(9 + 6) × 2 = 30 m is the perimeter, not the area.'),
            o('108 m²', '108 m²', 'Rộng kém dài nên phải trừ 9 − 3 = 6 m, không cộng 9 + 3.', 'Width is shorter, so subtract 9 − 3 = 6 m instead of adding.')
          ],
          'Chiều rộng sân là 9 − 3 = 6 (m). Diện tích sân phơi là 9 × 6 = 54 (m²).',
          'Width: 9 − 3 = 6 m. Area: 9 × 6 = 54 m².')
      ]
    },
    {
      title: { vi: 'Phần 3 · Cộng, trừ, nhân, chia trong phạm vi 10 000 (Chủ đề 10)', en: 'Part 3 · Operations within 10,000 (Topic 10)' },
      recap: [
        { vi: 'Đặt tính thẳng cột, tính từ phải sang trái và nhớ chính xác.', en: 'Line up digits, work right to left, and carry carefully.' },
        { vi: 'Muốn tìm thừa số chưa biết, lấy tích chia cho thừa số kia.', en: 'To find a missing factor, divide the product by the other factor.' },
        { vi: 'Bài toán hai bước: tính bước một trước rồi mới giải bước hai.', en: 'Two-step problems: find step one first, then answer the final question.' }
      ],
      items: [
        q('m3g-14', 'compute', 'm3-ops-10000',
          'Kết quả của phép cộng 4 638 + 2 594 là bao nhiêu?',
          'What is 4 638 + 2 594?',
          [
            o('7 232', '7 232', 'Cộng từ phải sang trái, nhớ đúng ở cả ba hàng, được 7 232.', 'Adding right to left with carries gives 7 232.', true),
            o('6 232', '6 232', 'Hàng trăm 6 + 5 + 1 = 12, phải nhớ 1 sang hàng nghìn: 4 + 2 + 1 = 7.', 'Hundreds give 12, so carry 1 to thousands: 4 + 2 + 1 = 7.'),
            o('7 132', '7 132', 'Hàng chục 3 + 9 + 1 = 13, nhớ 1 sang hàng trăm: 6 + 5 + 1 = 12.', 'Tens give 13, carrying 1 to hundreds: 6 + 5 + 1 = 12.'),
            o('7 222', '7 222', 'Hàng đơn vị 8 + 4 = 12 nhớ 1 sang hàng chục: 3 + 9 + 1 = 13.', 'Ones 8 + 4 = 12 carries 1 to tens: 3 + 9 + 1 = 13.')
          ],
          'Đặt tính cộng từ phải sang trái có nhớ: 4 638 + 2 594 = 7 232.',
          'Add right to left with carrying: 4 638 + 2 594 = 7 232.'),
        q('m3g-15', 'compute', 'm3-ops-10000',
          'Kết quả của phép trừ 8 304 − 3 758 là bao nhiêu?',
          'What is 8 304 − 3 758?',
          [
            o('4 546', '4 546', 'Trừ có nhớ từ phải sang trái. Thử lại: 4 546 + 3 758 = 8 304.', 'Borrowing right to left gives 4 546. Check: 4 546 + 3 758 = 8 304.', true),
            o('5 546', '5 546', 'Hàng trăm mượn 1 nên hàng nghìn phải là 8 − (3 + 1) = 4.', 'After borrowing for hundreds, thousands is 8 − 4 = 4.'),
            o('4 646', '4 646', 'Hàng chục mượn 1 nên hàng trăm là 13 − (7 + 1) = 5, không phải 6.', 'After borrowing for tens, hundreds is 13 − 8 = 5, not 6.'),
            o('4 556', '4 556', 'Hàng đơn vị mượn 1 nên hàng chục là 10 − (5 + 1) = 4.', 'After borrowing for ones, tens is 10 − 6 = 4.')
          ],
          'Đặt tính trừ có nhớ: 8 304 − 3 758 = 4 546 (thử lại: 4 546 + 3 758 = 8 304).',
          'Subtract with borrowing: 8 304 − 3 758 = 4 546.'),
        q('m3g-16', 'compute', 'm3-ops-10000',
          'Kết quả của phép nhân 1 408 × 6 là bao nhiêu?',
          'What is 1 408 × 6?',
          [
            o('8 448', '8 448', 'Nhân từ phải sang trái có nhớ 4 ở hàng chục và nhớ 2 ở hàng nghìn, được 8 448.', 'Multiply right to left with carries: 1 408 × 6 = 8 448.', true),
            o('8 408', '8 408', 'Con quên cộng số nhớ 4 vào 6 × 0 ở hàng chục. 0 + 4 = 4.', 'You forgot to add the carried 4 to 6 × 0 in the tens place.'),
            o('6 448', '6 448', '6 × 4 = 24 nhớ 2 sang hàng nghìn: 6 × 1 + 2 = 8, không phải 6.', '6 × 4 = 24 carries 2 to thousands: 6 × 1 + 2 = 8.'),
            o('8 048', '8 048', 'Ở hàng trăm, 6 × 4 = 24 viết 4 nhớ 2, không phải viết 0.', 'In the hundreds place, 6 × 4 = 24, so write 4 and carry 2.')
          ],
          'Nhân từng hàng từ phải sang trái: 1 408 × 6 = 8 448.',
          'Multiply digit by digit from right to left: 1 408 × 6 = 8 448.'),
        q('m3g-17', 'compute', 'm3-ops-10000',
          'Trong phép chia 4 827 : 6, thương và số dư lần lượt là bao nhiêu?',
          'In 4 827 : 6, what are the quotient and remainder?',
          [
            o('804 (dư 3)', '804 (remainder 3)', '48 : 6 = 8; hạ 2 chia 6 được 0; hạ 7 được 27 : 6 = 4 dư 3.', '48 : 6 = 8; 2 : 6 = 0; 27 : 6 = 4 remainder 3.', true),
            o('84 (dư 3)', '84 (remainder 3)', 'Hạ 2 không chia đủ cho 6 phải viết 0 ở thương. 84 × 6 chỉ bằng 504.', 'Write 0 in the quotient when 2 cannot divide by 6. 84 × 6 is only 504.'),
            o('804 (dư 0)', '804 (remainder 0)', '804 × 6 = 4 824, còn thiếu 3 đơn vị so với 4 827 nên dư 3.', '804 × 6 = 4 824, which leaves a remainder of 3.'),
            o('803 (dư 9)', '803 (remainder 9)', 'Số dư phải luôn bé hơn số chia 6. Vì 9 > 6 nên chia tiếp được.', 'A remainder must be less than 6; 9 can still be divided by 6.')
          ],
          '48 : 6 = 8; 2 : 6 = 0; 27 : 6 = 4 dư 3. Thử lại: 804 × 6 + 3 = 4 827.',
          '48 : 6 = 8; 2 : 6 = 0; 27 : 6 = 4 remainder 3. Check: 804 × 6 + 3 = 4 827.'),
        q('m3g-18', 'compute', 'm3-find-unknown',
          'Tìm số thích hợp thay vào ô dấu hỏi trong hình.',
          'Find the missing number in the question-mark box.',
          [
            o('906', '906', 'Lấy tích chia thừa số đã biết: 3 624 : 4 = 906.', 'Divide the product by the known factor: 3 624 : 4 = 906.', true),
            o('96', '96', 'Hạ 2 chia 4 được 0, con quên viết 0 ở hàng chục. 96 × 4 chỉ là 384.', '2 : 4 is 0 in the tens place; 96 × 4 is only 384.'),
            o('916', '916', 'Thử lại: 916 × 4 = 3 664, lớn hơn 3 624. Đúng là 906.', 'Check: 916 × 4 = 3 664, not 3 624. The answer is 906.'),
            o('3 620', '3 620', 'Đây là phép nhân, muốn tìm thừa số phải chia cho 4 chứ không trừ 4.', 'This is multiplication, so divide by 4 instead of subtracting 4.')
          ],
          'Muốn tìm thừa số chưa biết, lấy tích chia cho thừa số kia: 3 624 : 4 = 906.',
          'Divide the product by the known factor: 3 624 : 4 = 906.',
          figUnknownMul),
        q('m3g-19', 'real-world', 'm3-two-step',
          'Cửa hàng bán 1 350 kg gạo buổi sáng, chiều bán gấp 3 lần. Cả ngày bán mấy kg?',
          'A shop sells 1 350 kg of rice in the morning and 3 times as much in the afternoon. Total for the day?',
          [
            o('5 400 kg', '5 400 kg', 'Buổi chiều bán 1 350 × 3 = 4 050 kg. Cả ngày: 1 350 + 4 050 = 5 400 kg.', 'Afternoon: 1 350 × 3 = 4 050 kg. Total: 1 350 + 4 050 = 5 400 kg.', true),
            o('4 050 kg', '4 050 kg', '4 050 kg mới là số gạo buổi chiều. Cần cộng thêm 1 350 kg buổi sáng.', '4 050 kg is only the afternoon. Add 1 350 kg from the morning.'),
            o('1 353 kg', '1 353 kg', 'Gấp 3 lần là nhân 3, không phải cộng thêm 3.', '3 times as much means multiply by 3, not add 3.'),
            o('4 500 kg', '4 500 kg', 'Kiểm tra lại phép cộng: 1 350 + 4 050 = 5 400 kg.', 'Check the addition: 1 350 + 4 050 = 5 400 kg.')
          ],
          'Buổi chiều: 1 350 × 3 = 4 050 (kg). Cả ngày: 1 350 + 4 050 = 5 400 (kg).',
          'Afternoon: 1 350 × 3 = 4 050 kg. Total: 1 350 + 4 050 = 5 400 kg.'),
        q('m3g-20', 'real-world', 'm3-two-step',
          'Xe chở 4 800 quyển vở chia đều cho 4 trường. Hỏi 3 trường nhận mấy quyển vở?',
          'A truck splits 4 800 notebooks equally among 4 schools. How many notebooks do 3 schools get?',
          [
            o('3 600 quyển', '3 600 notebooks', 'Mỗi trường nhận 4 800 : 4 = 1 200 quyển. 3 trường nhận 1 200 × 3 = 3 600 quyển.', 'Each school gets 4 800 : 4 = 1 200. Three schools get 1 200 × 3 = 3 600.', true),
            o('1 200 quyển', '1 200 notebooks', '1 200 quyển là của 1 trường. Đề hỏi 3 trường nên phải nhân 3.', '1 200 is for 1 school. Multiply by 3 for 3 schools.'),
            o('1 600 quyển', '1 600 notebooks', 'Không chia 4 800 cho 3. Phải chia 4 để tìm 1 trường rồi nhân 3.', 'Do not divide by 3. Divide by 4 for 1 school, then multiply by 3.'),
            o('4 800 quyển', '4 800 notebooks', '4 800 quyển là của cả 4 trường, còn 3 trường chỉ nhận 3 600 quyển.', '4 800 is for all 4 schools; 3 schools receive 3 600 notebooks.')
          ],
          'Mỗi trường nhận 4 800 : 4 = 1 200 (quyển). 3 trường nhận 1 200 × 3 = 3 600 (quyển).',
          'One school: 4 800 : 4 = 1 200 notebooks. Three schools: 1 200 × 3 = 3 600 notebooks.')
      ]
    }
  ];

  KL.mockExams.register({
    id: 'toan3-ghk2',
    course: 'toan3',
    grade: 3,
    month: 3,
    final: 'mid',
    minutes: 35,
    title: { vi: 'Ôn giữa học kỳ 2 · Toán 3', en: 'Mid-semester 2 review · Grade 3 maths' },
    scope: { vi: 'Nửa đầu học kỳ 2: Chủ đề 8–10 (Bài 45–58)', en: 'First half of semester 2: Topics 8–10 (Lessons 45–58)' },
    intro: [{ vi: 'Đề ôn giữa học kỳ 2 gồm 20 câu trắc nghiệm. Con xem kĩ hình, đặt tính ra giấy nháp rồi mới chọn đáp án.', en: 'Mid-semester 2 review with 20 multiple-choice questions. Look at each picture, work it out on paper, then choose.' }],
    groups: groups
  });
})(typeof window === 'undefined' ? globalThis : window);
