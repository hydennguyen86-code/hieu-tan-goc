/* Đề ôn học kỳ 1 · Toán 3 (Kết nối tri thức với cuộc sống, tập 1, NXB Giáo dục Việt Nam, GDPT 2018).
 * Nguồn đối chiếu: lessons/m3-* (13 bài học HK1 Toán 3) và khuôn mã js/semester-math7.js.
 * Bản quyền: Toàn bộ 20 câu hỏi song ngữ, 7 hình SVG và phần Ôn nhanh được biên soạn mới hoàn toàn cho Hiểu Tận Gốc,
 * không sao chép câu từ bài học hay đề tháng có sẵn.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, pVi, pEn, options, eVi, eEn, figure) {
    var item = { id: id, type: 'mcq', kind: kind, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (figure) item.figure = figure;
    return item;
  }

  var svgMental = '<svg viewBox="0 0 360 120" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="4" y="4" width="352" height="112" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>'
    + '<line x1="36" y1="82" x2="324" y2="82" stroke="#334155" stroke-width="3"/>'
    + '<circle cx="80" cy="82" r="6" fill="#2563eb"/>'
    + '<circle cx="280" cy="82" r="6" fill="#059669"/>'
    + '<path d="M80 74 Q180 18 280 74" fill="none" stroke="#f59e0b" stroke-width="3"/>'
    + '<text x="180" y="34" text-anchor="middle" font-size="19" font-weight="700" fill="#b45309">+ 400</text>'
    + '<text x="80" y="106" text-anchor="middle" font-size="19" font-weight="700" fill="#1d4ed8">300</text>'
    + '<text x="280" y="106" text-anchor="middle" font-size="19" font-weight="700" fill="#047857">?</text>'
    + '</svg>';

  var svgArray = '<svg viewBox="0 0 360 140" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="4" y="4" width="352" height="132" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>'
    + '<text x="180" y="28" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">4 × 7 = ?</text>'
    + '<g fill="#f59e0b" stroke="#b45309" stroke-width="1.5">'
    + '<circle cx="60" cy="48" r="8"/><circle cx="100" cy="48" r="8"/><circle cx="140" cy="48" r="8"/><circle cx="180" cy="48" r="8"/><circle cx="220" cy="48" r="8"/><circle cx="260" cy="48" r="8"/><circle cx="300" cy="48" r="8"/>'
    + '<circle cx="60" cy="72" r="8"/><circle cx="100" cy="72" r="8"/><circle cx="140" cy="72" r="8"/><circle cx="180" cy="72" r="8"/><circle cx="220" cy="72" r="8"/><circle cx="260" cy="72" r="8"/><circle cx="300" cy="72" r="8"/>'
    + '<circle cx="60" cy="96" r="8"/><circle cx="100" cy="96" r="8"/><circle cx="140" cy="96" r="8"/><circle cx="180" cy="96" r="8"/><circle cx="220" cy="96" r="8"/><circle cx="260" cy="96" r="8"/><circle cx="300" cy="96" r="8"/>'
    + '<circle cx="60" cy="120" r="8"/><circle cx="100" cy="120" r="8"/><circle cx="140" cy="120" r="8"/><circle cx="180" cy="120" r="8"/><circle cx="220" cy="120" r="8"/><circle cx="260" cy="120" r="8"/><circle cx="300" cy="120" r="8"/>'
    + '</g></svg>';

  var svgBars = '<svg viewBox="0 0 360 130" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="4" y="4" width="352" height="122" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>'
    + '<rect x="78" y="26" width="240" height="32" rx="6" fill="#fed7aa" stroke="#ea580c" stroke-width="2"/>'
    + '<text x="40" y="48" text-anchor="middle" font-size="18" font-weight="700" fill="#9a3412">Gà</text>'
    + '<text x="198" y="48" text-anchor="middle" font-size="19" font-weight="700" fill="#9a3412">24</text>'
    + '<rect x="78" y="76" width="60" height="32" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>'
    + '<text x="40" y="98" text-anchor="middle" font-size="18" font-weight="700" fill="#0369a1">Vịt</text>'
    + '<text x="108" y="98" text-anchor="middle" font-size="19" font-weight="700" fill="#0369a1">6</text>'
    + '</svg>';

  var svgMidpoint = '<svg viewBox="0 0 360 115" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="4" y="4" width="352" height="107" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>'
    + '<line x1="40" y1="64" x2="320" y2="64" stroke="#0f172a" stroke-width="3.5"/>'
    + '<circle cx="40" cy="64" r="6" fill="#2563eb"/>'
    + '<circle cx="180" cy="64" r="6" fill="#dc2626"/>'
    + '<circle cx="320" cy="64" r="6" fill="#2563eb"/>'
    + '<line x1="110" y1="56" x2="110" y2="72" stroke="#16a34a" stroke-width="3"/>'
    + '<line x1="250" y1="56" x2="250" y2="72" stroke="#16a34a" stroke-width="3"/>'
    + '<text x="40" y="96" text-anchor="middle" font-size="19" font-weight="700" fill="#1d4ed8">A</text>'
    + '<text x="180" y="96" text-anchor="middle" font-size="19" font-weight="700" fill="#b91c1c">M</text>'
    + '<text x="320" y="96" text-anchor="middle" font-size="19" font-weight="700" fill="#1d4ed8">B</text>'
    + '<text x="110" y="42" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">7 cm</text>'
    + '<text x="250" y="42" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">7 cm</text>'
    + '</svg>';

  var svgRightAngle = '<svg viewBox="0 0 360 140" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="4" y="4" width="352" height="132" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>'
    + '<polygon points="180,108 118,46 242,46" fill="#dbeafe" stroke="#2563eb" stroke-width="2" opacity="0.65"/>'
    + '<line x1="180" y1="108" x2="106" y2="34" stroke="#0f172a" stroke-width="4"/>'
    + '<line x1="180" y1="108" x2="254" y2="34" stroke="#0f172a" stroke-width="4"/>'
    + '<path d="M167 95 L180 82 L193 95" fill="none" stroke="#dc2626" stroke-width="2.5"/>'
    + '<text x="180" y="130" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">O</text>'
    + '<text x="92" y="34" text-anchor="middle" font-size="19" font-weight="700" fill="#1d4ed8">A</text>'
    + '<text x="268" y="34" text-anchor="middle" font-size="19" font-weight="700" fill="#1d4ed8">B</text>'
    + '</svg>';

  var svgCircle = '<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="4" y="4" width="352" height="142" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>'
    + '<circle cx="180" cy="76" r="56" fill="#ecfdf5" stroke="#059669" stroke-width="3"/>'
    + '<line x1="124" y1="76" x2="236" y2="76" stroke="#0f172a" stroke-width="2.5" stroke-dasharray="5 4"/>'
    + '<line x1="180" y1="76" x2="236" y2="76" stroke="#dc2626" stroke-width="4"/>'
    + '<circle cx="180" cy="76" r="5" fill="#dc2626"/>'
    + '<text x="180" y="102" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">O</text>'
    + '<text x="108" y="82" text-anchor="middle" font-size="19" font-weight="700" fill="#047857">A</text>'
    + '<text x="252" y="82" text-anchor="middle" font-size="19" font-weight="700" fill="#047857">B</text>'
    + '<text x="208" y="64" text-anchor="middle" font-size="18" font-weight="700" fill="#b91c1c">6 cm</text>'
    + '</svg>';

  var svgFraction = '<svg viewBox="0 0 360 110" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="4" y="4" width="352" height="102" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>'
    + '<rect x="30" y="28" width="75" height="54" fill="#fb923c" stroke="#0f172a" stroke-width="2.5"/>'
    + '<rect x="105" y="28" width="75" height="54" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>'
    + '<rect x="180" y="28" width="75" height="54" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>'
    + '<rect x="255" y="28" width="75" height="54" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>'
    + '</svg>';

  var groups = [
    {
      title: { vi: 'Phần 1 · Tìm thành phần chưa biết và tính nhẩm tròn trăm', en: 'Part 1 · Unknown numbers and mental maths' },
      recap: [
        { vi: 'Số bị trừ = Hiệu + Số trừ; Số chia = Số bị chia : Thương.', en: 'Minuend = Difference + Subtrahend; Divisor = Dividend ÷ Quotient.' },
        { vi: 'Cộng, trừ số tròn trăm: nhẩm theo trăm rồi giữ đủ hai chữ số 0.', en: 'Adding hundreds: add the hundreds digits and keep both zeros.' }
      ],
      items: [
        {
          review: 'm3-find-unknown',
          question: q('m3-p1-1', 'compute',
            'Tìm số bị trừ: ? − 125 = 240.',
            'Find the missing number: ? − 125 = 240.',
            [
              o('365', '365', 'Đúng rồi! 240 + 125 = 365.', 'Correct! 240 + 125 = 365.', true),
              o('115', '115', 'Con lấy 240 − 125 rồi. Muốn tìm số bị trừ phải cộng lại.', 'You subtracted. To find the starting number, add them.'),
              o('355', '355', 'Con cộng nhầm hàng chục: 4 chục + 2 chục = 6 chục.', 'Check the tens: 40 + 20 = 60, not 50.'),
              o('375', '375', 'Con cộng dư 1 chục rồi. 240 + 125 = 365.', 'You added an extra ten. 240 + 125 = 365.')
            ],
            'Số bị trừ = Hiệu + Số trừ = 240 + 125 = 365.',
            'Starting number = 240 + 125 = 365.')
        },
        {
          review: 'm3-find-unknown',
          question: q('m3-p1-2', 'compute',
            'Tìm số chia: 42 : ? = 6.',
            'Find the divisor: 42 ÷ ? = 6.',
            [
              o('36', '36', 'Con trừ 42 − 6 rồi. Tìm số chia phải dùng phép chia.', 'You subtracted 42 − 6. Use division to find the divisor.'),
              o('7', '7', 'Đúng rồi! 42 : 6 = 7.', 'Correct! 42 ÷ 6 = 7.', true),
              o('8', '8', 'Thử lại: 6 × 8 = 48, không phải 42.', 'Check: 6 × 8 = 48, not 42.'),
              o('48', '48', 'Con cộng 42 + 6 rồi. Số chia phải bé hơn 42.', 'You added 42 + 6. The divisor must be smaller.')
            ],
            'Số chia = Số bị chia : Thương = 42 : 6 = 7.',
            'Divisor = 42 ÷ 6 = 7.')
        },
        {
          review: 'm3-mental-math',
          question: q('m3-p1-3', 'compute',
            'Quan sát hình và tính nhẩm: 300 + 400 bằng bao nhiêu?',
            'Look at the picture and work out: 300 + 400 = ?',
            [
              o('70', '70', 'Con thiếu một chữ số 0 rồi. 3 trăm + 4 trăm = 7 trăm.', 'You dropped a zero. 300 + 400 is 700.'),
              o('700', '700', 'Chính xác! 3 trăm + 4 trăm = 7 trăm = 700.', 'Correct! 3 hundreds + 4 hundreds = 700.', true),
              o('100', '100', 'Đề là phép cộng, không phải phép trừ 400 − 300.', 'It is addition, not 400 − 300.'),
              o('7 000', '7,000', 'Con thêm dư một chữ số 0 rồi. Kết quả chỉ là 700.', 'You added an extra zero. The answer is 700.')
            ],
            'Nhẩm: 3 trăm + 4 trăm = 7 trăm, viết là 700.',
            '3 hundreds + 4 hundreds = 7 hundreds = 700.',
            { svg: svgMental, alt: { vi: 'Tia số nhảy từ 300 cộng thêm 400 đến dấu hỏi chấm.', en: 'Number line jumping from 300 by +400 to a question mark.' } })
        }
      ]
    },
    {
      title: { vi: 'Phần 2 · Bảng nhân, bảng chia; gấp, giảm một số lần', en: 'Part 2 · Multiplication, division, times more and less' },
      recap: [
        { vi: 'Trong phép chia có dư, số dư luôn **bé hơn** số chia.', en: 'In division with remainder, the remainder is always **less than** the divisor.' },
        { vi: 'Gấp lên n lần: nhân n. Giảm đi n lần: chia n. Gấp mấy lần: số lớn : số bé.', en: 'n times more: × n. n times less: ÷ n. How many times: big ÷ small.' }
      ],
      items: [
        {
          review: 'm3-mul-div',
          question: q('m3-p2-1', 'compute',
            'Có 4 hàng, mỗi hàng 7 chấm tròn. Có tất cả bao nhiêu chấm?',
            'There are 4 rows of 7 dots. How many dots are there in total?',
            [
              o('24', '24', '24 là 4 × 6. Mỗi hàng có 7 chấm cơ.', '24 is 4 × 6. Each row has 7 dots.'),
              o('11', '11', 'Con cộng 4 + 7 rồi. Phải dùng phép nhân 7 × 4.', 'You added 4 + 7. Use 7 × 4.'),
              o('28', '28', 'Chuẩn xác! 7 × 4 = 28 chấm tròn.', 'Correct! 7 × 4 = 28 dots.', true),
              o('32', '32', '32 là 4 × 8, nhiều hơn 4 chấm.', '32 is 4 × 8, four dots too many.')
            ],
            'Số chấm tròn là 7 × 4 = 28.',
            'Total dots: 7 × 4 = 28.',
            { svg: svgArray, alt: { vi: 'Bảng gồm 4 hàng, mỗi hàng có 7 chấm tròn.', en: 'Grid of 4 rows with 7 dots in each row.' } })
        },
        {
          review: 'm3-mul-div',
          question: q('m3-p2-2', 'find-error',
            'Nam viết: 29 : 4 = 6 (dư 5). Bạn Nam sai ở đâu?',
            'Nam wrote: 29 ÷ 4 = 6 (remainder 5). What is Nam\'s mistake?',
            [
              o('Số dư 5 lớn hơn số chia 4', 'Remainder 5 is bigger than divisor 4', 'Đúng rồi! Số dư luôn phải bé hơn số chia. Đúng là 7 (dư 1).', 'Correct! Remainder must be smaller than 4. Answer is 7 r 1.', true),
              o('Thương phải hạ xuống còn 5', 'Quotient should be lowered to 5', 'Hạ thương xuống thì số dư càng lớn hơn nữa.', 'Lowering the quotient makes the remainder even bigger.'),
              o('29 chia hết cho 4 không dư', '29 divides evenly by 4', '4 × 7 = 28, nên 29 : 4 vẫn dư 1.', '4 × 7 = 28, so 29 ÷ 4 leaves remainder 1.'),
              o('Nam làm đúng vì 4 × 6 + 5 = 29', 'Nam is right since 4 × 6 + 5 = 29', 'Thử lại bằng 29 nhưng số dư 5 vẫn chia tiếp cho 4 được.', '5 can still be divided by 4 once more.')
            ],
            'Số dư luôn bé hơn số chia. Vì 5 > 4 nên Nam chia thiếu; đúng là 29 : 4 = 7 (dư 1).',
            'The remainder must be less than 4. Since 5 > 4, the right answer is 7 remainder 1.')
        },
        {
          review: 'm3-times-more-less',
          question: q('m3-p2-3', 'compute',
            'Gấp 9 lên 6 lần thì được số nào?',
            'What number is 6 times 9?',
            [
              o('15', '15', '15 là 9 + 6. "Gấp 6 lần" là nhân với 6.', '15 is 9 + 6. "6 times" means multiply by 6.'),
              o('45', '45', '45 là 9 × 5, thiếu một lần 9.', '45 is 9 × 5, one 9 short.'),
              o('63', '63', '63 là 9 × 7, dư một lần 9.', '63 is 9 × 7, one 9 too many.'),
              o('54', '54', 'Đúng rồi! 9 × 6 = 54.', 'Correct! 9 × 6 = 54.', true)
            ],
            'Muốn gấp 9 lên 6 lần, con lấy 9 × 6 = 54.',
            'To make 9 six times bigger, compute 9 × 6 = 54.')
        },
        {
          review: 'm3-times-more-less',
          question: q('m3-p2-4', 'real-world',
            'Mẹ có sợi dây dài 36 cm, cắt giảm đi 4 lần để buộc bánh. Mỗi đoạn dài mấy xăng-ti-mét?',
            'Mum has a 36 cm string and cuts it 4 times shorter. How long is each piece?',
            [
              o('32 cm', '32 cm', '32 là 36 − 4. "Giảm 4 lần" là chia cho 4.', '32 is 36 − 4. "4 times shorter" means divide by 4.'),
              o('9 cm', '9 cm', 'Đúng rồi! 36 : 4 = 9 cm.', 'Correct! 36 ÷ 4 = 9 cm.', true),
              o('8 cm', '8 cm', '4 × 8 = 32, chưa đủ 36 cm.', '4 × 8 = 32, not 36.'),
              o('40 cm', '40 cm', 'Cắt giảm đi thì sợi dây phải ngắn hơn 36 cm.', 'Cutting it shorter makes it less than 36 cm.')
            ],
            'Giảm 36 cm đi 4 lần: 36 : 4 = 9 cm.',
            'Divide by 4: 36 ÷ 4 = 9 cm.')
        },
        {
          review: 'm3-times-more-less',
          question: q('m3-p2-5', 'real-world',
            'Nhà bà ngoại nuôi 24 con gà và 6 con vịt. Số gà gấp mấy lần số vịt?',
            'Grandma keeps 24 chickens and 6 ducks. How many times as many chickens as ducks?',
            [
              o('4 lần', '4 times', 'Chính xác! 24 : 6 = 4 lần.', 'Correct! 24 ÷ 6 = 4 times.', true),
              o('18 lần', '18 times', '18 là số gà nhiều hơn số vịt (24 − 6), không phải số lần.', '18 is 24 − 6 (how many more), not how many times.'),
              o('3 lần', '3 times', '6 × 3 = 18, chưa đủ 24 con gà.', '6 × 3 = 18, not 24.'),
              o('30 lần', '30 times', '30 là tổng số gà và vịt (24 + 6).', '30 is the total number of birds (24 + 6).')
            ],
            'Muốn biết số lớn gấp mấy lần số bé, con chia: 24 : 6 = 4 lần.',
            'Divide the bigger number by the smaller: 24 ÷ 6 = 4 times.',
            { svg: svgBars, alt: { vi: 'Sơ đồ thanh so sánh 24 con gà và 6 con vịt.', en: 'Bar diagram comparing 24 chickens and 6 ducks.' } })
        }
      ]
    },
    {
      title: { vi: 'Phần 3 · Trung điểm, góc vuông, hình phẳng và hình khối', en: 'Part 3 · Midpoints, right angles, 2D and 3D shapes' },
      recap: [
        { vi: 'Trung điểm M nằm giữa A, B và chia AB thành hai đoạn bằng nhau (AM = MB).', en: 'Midpoint M lies between A and B with AM = MB.' },
        { vi: 'Dùng ê ke kiểm tra góc vuông. Đường kính hình tròn gấp đôi bán kính.', en: 'Use a set square to check right angles. Diameter is twice the radius.' }
      ],
      items: [
        {
          review: 'm3-midpoint',
          question: q('m3-p3-1', 'compute',
            'M là trung điểm đoạn AB, biết AM = 7 cm. Đoạn thẳng AB dài bao nhiêu?',
            'M is the midpoint of AB, with AM = 7 cm. How long is AB?',
            [
              o('7 cm', '7 cm', '7 cm chỉ là nửa đoạn AM. Cả đoạn AB dài gấp đôi.', '7 cm is only half (AM). AB is twice as long.'),
              o('14 cm', '14 cm', 'Đúng rồi! AB = 7 × 2 = 14 cm.', 'Correct! AB = 7 × 2 = 14 cm.', true),
              o('9 cm', '9 cm', 'Con cộng 7 + 2 rồi. Phải nhân 7 × 2.', 'You added 7 + 2. Multiply 7 × 2 instead.'),
              o('21 cm', '21 cm', 'Trung điểm chia làm 2 phần bằng nhau, không phải 3 phần.', 'A midpoint makes 2 equal parts, not 3.')
            ],
            'Vì M là trung điểm nên AM = MB = 7 cm. Vậy AB = 7 + 7 = 14 cm.',
            'Since M is the midpoint, AM = MB = 7 cm, so AB = 14 cm.',
            { svg: svgMidpoint, alt: { vi: 'Đoạn thẳng AB có trung điểm M với hai nửa đều ghi 7 cm.', en: 'Segment AB with midpoint M and both halves labelled 7 cm.' } })
        },
        {
          review: 'm3-angles-shapes',
          question: q('m3-p3-2', 'explain',
            'Đặt ê ke khớp hai cạnh OA và OB như hình. Góc đỉnh O là góc gì?',
            'A set square fits sides OA and OB in the picture. What kind of angle is at O?',
            [
              o('Góc không vuông vì xoay nghiêng', 'Not a right angle because it is tilted', 'Xoay hình không làm đổi độ mở góc. Khớp ê ke là góc vuông.', 'Turning a shape does not change the angle. It is a right angle.'),
              o('Góc vuông', 'Right angle', 'Chính xác! Khớp góc vuông ê ke là góc vuông dù quay hướng nào.', 'Correct! Fitting the set square proves it is a right angle.', true),
              o('Không phải góc vì thiếu cạnh', 'Not an angle: missing a side', 'Có đủ đỉnh O và hai cạnh OA, OB nên là một góc.', 'It has vertex O and two sides OA, OB.'),
              o('Góc bé hơn góc vuông', 'Smaller than a right angle', 'Hai cạnh trùng khít hai cạnh ê ke nên đúng bằng góc vuông.', 'Both sides match the set square, so it equals a right angle.')
            ],
            'Hai cạnh OA, OB trùng khít góc vuông của ê ke nên góc đỉnh O là góc vuông.',
            'Both sides match the set square corner, so angle O is a right angle.',
            { svg: svgRightAngle, alt: { vi: 'Góc đỉnh O xoay nghiêng có góc vuông ê ke đặt vừa khít.', en: 'Tilted angle at O matching a set square corner.' } })
        },
        {
          review: 'm3-symmetry',
          question: q('m3-p3-3', 'explain',
            'Khối hình nào có 6 mặt đều là hình vuông bằng nhau?',
            'Which 3D shape has 6 equal square faces?',
            [
              o('Khối trụ', 'Cylinder', 'Khối trụ có hai đáy tròn và mặt cong, không có 6 mặt vuông.', 'A cylinder has two circular ends and a curved side.'),
              o('Khối cầu', 'Sphere', 'Khối cầu tròn đều như quả bóng, không có mặt phẳng vuông.', 'A sphere is round like a ball with no flat square faces.'),
              o('Khối lập phương', 'Cube', 'Đúng rồi! Khối lập phương có 6 mặt hình vuông bằng nhau.', 'Correct! A cube has 6 equal square faces.', true),
              o('Hình vuông', 'Square', 'Hình vuông là hình phẳng, không phải khối hình có 6 mặt.', 'A square is a flat 2D shape, not a 3D solid.')
            ],
            'Khối lập phương (như con xúc xắc) có 6 mặt đều là hình vuông bằng nhau.',
            'A cube (like a die) has 6 identical square faces.')
        },
        {
          review: 'm3-shapes-make',
          question: q('m3-p3-4', 'compute',
            'Hình tròn tâm O có bán kính OB = 6 cm. Đường kính AB dài bao nhiêu?',
            'Circle centre O has radius OB = 6 cm. How long is diameter AB?',
            [
              o('3 cm', '3 cm', 'Con chia đôi rồi. Đường kính dài gấp đôi bán kính.', 'You halved it. Diameter is twice the radius.'),
              o('6 cm', '6 cm', '6 cm là bán kính OB, chỉ đi từ tâm ra mép.', '6 cm is only the radius from centre to edge.'),
              o('8 cm', '8 cm', 'Con cộng 6 + 2 rồi. Gấp đôi là 6 × 2.', 'You added 6 + 2. Twice 6 is 6 × 2.'),
              o('12 cm', '12 cm', 'Chính xác! Đường kính = 6 × 2 = 12 cm.', 'Correct! Diameter = 6 × 2 = 12 cm.', true)
            ],
            'Đường kính gấp đôi bán kính: AB = 6 × 2 = 12 cm.',
            'Diameter is twice the radius: 6 × 2 = 12 cm.',
            { svg: svgCircle, alt: { vi: 'Hình tròn tâm O có bán kính OB ghi 6 cm và đường kính AB.', en: 'Circle centre O with radius OB = 6 cm and diameter AB.' } })
        }
      ]
    },
    {
      title: { vi: 'Phần 4 · Một phần mấy, nhân chia, biểu thức và toán hai bước', en: 'Part 4 · Unit fractions, expressions and two-step problems' },
      recap: [
        { vi: 'Chia đều thành n phần bằng nhau, lấy 1 phần là 1/n.', en: 'Split equally into n parts and take 1 part: that is 1/n.' },
        { vi: 'Biểu thức: tính trong ngoặc trước; không ngoặc thì nhân, chia trước, cộng, trừ sau.', en: 'Brackets first; otherwise multiply and divide before adding and subtracting.' }
      ],
      items: [
        {
          review: 'm3-fractions',
          question: q('m3-p4-1', 'explain',
            'Đã tô màu một phần mấy của thanh bánh trong hình bên?',
            'What fraction of the cake bar is shaded in the picture?',
            [
              o('1/3', '1/3', 'Con chỉ đếm 3 phần trắng rồi. Cả thanh có 4 phần bằng nhau.', 'You only counted 3 white parts. There are 4 equal parts total.'),
              o('1/4', '1/4', 'Đúng rồi! Thanh bánh chia 4 phần bằng nhau, tô 1 phần là 1/4.', 'Correct! 1 shaded out of 4 equal parts is 1/4.', true),
              o('1/2', '1/2', '1/2 là một nửa thanh (2 ô), ở đây chỉ tô 1 ô.', '1/2 would be 2 shaded blocks, not 1.'),
              o('1/5', '1/5', 'Con đếm lại nhé: thanh bánh chỉ có 4 ô bằng nhau.', 'Count again: the bar has 4 equal parts, not 5.')
            ],
            'Thanh bánh chia thành 4 phần bằng nhau, tô màu 1 phần nên là 1/4.',
            'The bar has 4 equal parts with 1 shaded, so it is 1/4.',
            { svg: svgFraction, alt: { vi: 'Thanh chữ nhật chia 4 ô bằng nhau, tô màu cam 1 ô đầu.', en: 'Bar split into 4 equal parts with 1 orange shaded part.' } })
        },
        {
          review: 'm3-mul-div',
          question: q('m3-p4-2', 'compute',
            'Tính kết quả của phép nhân: 124 × 3.',
            'Work out: 124 × 3.',
            [
              o('362', '362', 'Con quên nhớ 1 từ 4 × 3 = 12 sang hàng chục rồi.', 'You forgot to carry 1 from 4 × 3 = 12 into the tens.'),
              o('372', '372', 'Chính xác! 4 × 3 = 12 viết 2 nhớ 1; 2 × 3 + 1 = 7; 1 × 3 = 3.', 'Correct! 124 × 3 = 372.', true),
              o('127', '127', 'Con cộng 124 + 3 rồi. Đây là phép nhân.', 'You added 124 + 3. Use multiplication.'),
              o('3612', '3,612', '4 × 3 = 12 chỉ viết 2 rồi nhớ 1 sang hàng chục.', 'Write 2 and carry 1, do not write 12 at the end.')
            ],
            'Đặt tính nhân: 3 × 4 = 12 viết 2 nhớ 1; 3 × 2 = 6 thêm 1 bằng 7; 3 × 1 = 3. Kết quả 372.',
            'Multiply each place: 3 × 4 = 12 (carry 1), 3 × 2 + 1 = 7, 3 × 1 = 3 -> 372.')
        },
        {
          review: 'm3-expressions',
          question: q('m3-p4-3', 'find-error',
            'Lan tính: 20 + 15 × 2 = 70. Bạn Lan sai ở chỗ nào?',
            'Lan worked out: 20 + 15 × 2 = 70. What mistake did Lan make?',
            [
              o('Cộng trước rồi mới nhân', 'Added before multiplying', 'Đúng rồi! Phải nhân 15 × 2 = 30 trước, rồi 20 + 30 = 50.', 'Correct! Multiply 15 × 2 = 30 first, then 20 + 30 = 50.', true),
              o('Nhân 15 × 2 bị sai kết quả', 'Multiplied 15 × 2 wrongly', '15 × 2 = 30 là đúng, lỗi là Lan tính 20 + 15 trước.', 'Lan did 20 + 15 = 35 first, then × 2 = 70.'),
              o('Phải tính từ phải sang trái', 'Must work from right to left', 'Không phải cứ từ phải sang trái, mà nhân chia trước cộng trừ sau.', 'The rule is multiply/divide before add/subtract.'),
              o('Lan tính hoàn toàn chính xác', 'Lan is completely right', 'Kết quả đúng là 20 + 30 = 50, không phải 70.', 'The true value is 20 + 30 = 50, not 70.')
            ],
            'Biểu thức không ngoặc phải tính nhân trước: 15 × 2 = 30, rồi 20 + 30 = 50.',
            'Without brackets, multiply first: 15 × 2 = 30, then 20 + 30 = 50.')
        },
        {
          review: 'm3-expressions',
          question: q('m3-p4-4', 'compute',
            'Tính giá trị biểu thức: (36 − 12) : 4.',
            'Find the value of (36 − 12) ÷ 4.',
            [
              o('33', '33', 'Con chia 12 : 4 trước rồi. Có ngoặc phải tính trong ngoặc trước.', 'You divided first. Calculate inside the brackets first.'),
              o('9', '9', '9 là 36 : 4, con quên trừ 12 trong ngoặc.', '9 is 36 ÷ 4; you forgot to subtract 12.'),
              o('6', '6', 'Đúng rồi! 36 − 12 = 24; 24 : 4 = 6.', 'Correct! 36 − 12 = 24; 24 ÷ 4 = 6.', true),
              o('8', '8', '4 × 8 = 32, còn trong ngoặc chỉ bằng 24.', '4 × 8 = 32, while 36 − 12 is 24.')
            ],
            'Tính trong ngoặc trước: 36 − 12 = 24. Sau đó lấy 24 : 4 = 6.',
            'Brackets first: 36 − 12 = 24, then 24 ÷ 4 = 6.')
        },
        {
          review: 'm3-two-step',
          question: q('m3-p4-5', 'real-world',
            'Chợ sáng bán 25 quả bưởi, chiều bán gấp 2 lần buổi sáng. Cả ngày bán mấy quả?',
            'A stall sold 25 pomelos in the morning and twice as many in the afternoon. How many in total?',
            [
              o('50 quả', '50 pomelos', '50 quả mới là buổi chiều. Đề hỏi cả ngày cơ.', '50 is only the afternoon. Add the morning too.'),
              o('75 quả', '75 pomelos', 'Chính xác! Chiều 50 quả, cả ngày 25 + 50 = 75 quả.', 'Correct! Afternoon 50, total 25 + 50 = 75.', true),
              o('27 quả', '27 pomelos', 'Con cộng 25 + 2 rồi. "Gấp 2 lần" phải nhân 2.', 'You added 25 + 2. "Twice" means multiply by 2.'),
              o('52 quả', '52 pomelos', 'Kiểm tra lại bước 2: 25 + 50 = 75 quả.', 'Check step 2: 25 + 50 = 75.')
            ],
            'Bước 1: Chiều bán 25 × 2 = 50 quả. Bước 2: Cả ngày bán 25 + 50 = 75 quả.',
            'Step 1: Afternoon 25 × 2 = 50. Step 2: Total 25 + 50 = 75.')
        }
      ]
    },
    {
      title: { vi: 'Phần 5 · Đơn vị đo mm, g, ml, °C', en: 'Part 5 · Units mm, g, ml, and °C' },
      recap: [
        { vi: 'Đo độ dài nhỏ: mm (1 cm = 10 mm). Khối lượng nhỏ: g. Dung tích nhỏ: ml. Nhiệt độ: °C.', en: 'Small length: mm (1 cm = 10 mm). Mass: g. Capacity: ml. Temperature: °C.' },
        { vi: '1 kg = 1 000 g; 1 l = 1 000 ml; 1 m = 1 000 mm.', en: '1 kg = 1,000 g; 1 l = 1,000 ml; 1 m = 1,000 mm.' }
      ],
      items: [
        {
          review: 'm3-measure',
          question: q('m3-p5-1', 'explain',
            'Để đo lượng nước lọc trong một cốc nhỏ, con dùng đơn vị nào?',
            'Which unit measures the water in a small cup?',
            [
              o('Mi-li-lít (ml)', 'Millilitre (ml)', 'Đúng rồi! Lượng chất lỏng nhỏ đo bằng mi-li-lít (ml).', 'Correct! Small liquid volumes use millilitres (ml).', true),
              o('Gam (g)', 'Gram (g)', 'Gam dùng để đo khối lượng nặng nhẹ, không đo dung tích.', 'Grams measure mass, not liquid volume.'),
              o('Độ C (°C)', 'Degrees Celsius (°C)', 'Độ C dùng đo nhiệt độ nóng lạnh.', 'Degrees Celsius measure temperature.'),
              o('Mi-li-mét (mm)', 'Millimetre (mm)', 'Mi-li-mét dùng đo độ dài vật nhỏ.', 'Millimetres measure small lengths.')
            ],
            'Dung tích nước trong cốc nhỏ đo bằng đơn vị mi-li-lít (ml).',
            'Water capacity in a small cup is measured in millilitres (ml).')
        },
        {
          review: 'm3-measure',
          question: q('m3-p5-2', 'real-world',
            'Trên đĩa cân ở bếp có gói muối 500 g và gói đường 350 g. Cả hai gói nặng bao nhiêu?',
            'On a kitchen scale are 500 g of salt and 350 g of sugar. What is the total mass?',
            [
              o('150 g', '150 g', 'Con trừ 500 − 350 rồi. Hỏi cả hai gói phải cộng.', 'You subtracted. Add both packs for the total.'),
              o('750 g', '750 g', 'Con cộng nhầm hàng trăm: 500 + 300 = 800.', 'Check the hundreds: 500 + 300 = 800.'),
              o('850 g', '850 g', 'Chuẩn xác! 500 g + 350 g = 850 g.', 'Correct! 500 g + 350 g = 850 g.', true),
              o('950 g', '950 g', 'Con cộng dư 100 g rồi. 500 + 350 = 850 g.', 'That is 100 g too high. 500 + 350 = 850 g.')
            ],
            'Tổng khối lượng hai gói là: 500 g + 350 g = 850 g.',
            'Total mass: 500 g + 350 g = 850 g.')
        },
        {
          review: 'm3-km',
          question: q('m3-p5-3', 'compute',
            'Đổi 3 cm 5 mm ra đơn vị mi-li-mét.',
            'Convert 3 cm 5 mm into millimetres.',
            [
              o('8 mm', '8 mm', 'Con cộng 3 + 5 mà chưa đổi 3 cm = 30 mm.', 'Convert 3 cm = 30 mm before adding 5 mm.'),
              o('30 mm', '30 mm', '30 mm mới là 3 cm, con quên cộng thêm 5 mm.', '30 mm is just 3 cm; add the extra 5 mm.'),
              o('305 mm', '305 mm', '1 cm = 10 mm, không phải 100 mm.', '1 cm equals 10 mm, not 100 mm.'),
              o('35 mm', '35 mm', 'Đúng rồi! 30 mm + 5 mm = 35 mm.', 'Correct! 30 mm + 5 mm = 35 mm.', true)
            ],
            'Đổi 3 cm = 30 mm, rồi cộng 5 mm: 30 + 5 = 35 mm.',
            '3 cm = 30 mm, and 30 + 5 = 35 mm.')
        }
      ]
    }
  ];

  KL.semesterExams = KL.semesterExams || {};
  KL.semesterExams.math3 = {
    id: 'math3',
    grade: 3,
    groups: groups,
    written: [],
    title: { vi: 'Đề ôn học kỳ 1 · Toán 3', en: 'Semester 1 practice · Grade 3 maths' },
    entry: { vi: 'Làm đề ôn · 20 câu', en: 'Start practice · 20 questions' },
    intro: [
      { vi: '20 câu trắc nghiệm · khoảng 35 phút. Theo sách Toán 3 Kết nối tri thức, tập một (học kỳ 1).', en: '20 multiple-choice questions · about 35 minutes. Grade 3 maths (KNTT), book 1 (semester 1).' },
      { vi: 'Mỗi phần có mục **Ôn nhanh**, con đọc trước khi làm. Làm xong, con bấm xem lại bài ở những câu cần ôn.', en: 'Read **Quick recap** before each part. After submitting, review linked lessons for any tricky questions.' }
    ]
  };
})(typeof window === 'undefined' ? globalThis : window);
