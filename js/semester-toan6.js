/* ==========================================================================
   Đề ôn cuối học kỳ 1 · Toán 6 (Kết nối tri thức, Tập 1, Chương I–V)
   24 câu trắc nghiệm + 3 bài tự luận · khoảng 60 phút.
   Nguồn tham khảo: SGK Toán 6 Tập 1 — Bộ Kết nối tri thức với cuộc sống
   (NXB Giáo dục Việt Nam, CT GDPT 2018), đối chiếu trực tiếp từ SGK-OCR/t6a
   (trang 005–096) và các bài học m6-* trong lessons/.
   Khuôn mã theo js/semester-math7.js và js/semester-toan3.js.
   Bản quyền nội dung: 100% câu hỏi song ngữ, 3 bài tự luận và 4 hình SVG
   tự biên soạn mới cho lô LO-39, không sao chép từ bài học hay nguồn bên ngoài.
   ========================================================================== */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, pVi, pEn, options, eVi, eEn, figure) {
    var item = {
      id: id,
      type: 'mcq',
      kind: kind,
      prompt: { vi: pVi, en: pEn },
      options: options,
      explain: { vi: eVi, en: eEn }
    };
    if (figure) item.figure = figure;
    return item;
  }
  function fig(svg, altVi, altEn) {
    return { svg: svg, alt: { vi: altVi, en: altEn } };
  }

  /* Hình 1 (m6-p3-1): Nhiệt kế buổi sáng ở Sa Pa chỉ −5 °C, trưa tăng 8 °C */
  var figThermometer = fig(
    '<svg viewBox="0 0 360 156" xmlns="http://www.w3.org/2000/svg">' +
    '<rect x="4" y="4" width="352" height="148" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
    '<text x="180" y="30" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">Nhiệt độ đỉnh Fansipan (Sa Pa)</text>' +
    '<line x1="40" y1="86" x2="320" y2="86" stroke="#475569" stroke-width="3"/>' +
    '<line x1="100" y1="74" x2="100" y2="98" stroke="#2563eb" stroke-width="3"/>' +
    '<line x1="180" y1="74" x2="180" y2="98" stroke="#0f172a" stroke-width="3"/>' +
    '<line x1="260" y1="74" x2="260" y2="98" stroke="#dc2626" stroke-width="3"/>' +
    '<text x="100" y="122" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">−5 °C</text>' +
    '<text x="180" y="122" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">0 °C</text>' +
    '<text x="260" y="122" text-anchor="middle" font-size="18" font-weight="700" fill="#dc2626">? °C</text>' +
    '<path d="M104 68 Q180 38 254 68" fill="none" stroke="#ea580c" stroke-width="2.5"/>' +
    '<polygon points="260,70 248,62 252,74" fill="#ea580c"/>' +
    '<text x="180" y="58" text-anchor="middle" font-size="18" font-weight="700" fill="#c2410c">+8 °C</text>' +
    '</svg>',
    'Trục nhiệt độ ghi mốc −5 °C bên trái, mốc 0 °C ở giữa, mũi tên tăng thêm 8 °C chỉ sang mốc hỏi chấm bên phải.',
    'Temperature line showing −5 °C on the left, 0 °C in the middle, and a +8 °C arrow pointing to a question mark.'
  );

  /* Hình 2 (m6-p4-2): Hình bình hành đáy 12 cm, chiều cao 5 cm */
  var figParallelogram = fig(
    '<svg viewBox="0 0 360 176" xmlns="http://www.w3.org/2000/svg">' +
    '<rect x="4" y="4" width="352" height="168" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
    '<polygon points="96,42 296,42 256,132 56,132" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.5"/>' +
    '<line x1="96" y1="42" x2="96" y2="132" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="6 4"/>' +
    '<path d="M96,120 h12 v12" fill="none" stroke="#dc2626" stroke-width="2"/>' +
    '<text x="140" y="96" text-anchor="middle" font-size="18" font-weight="700" fill="#dc2626">5 cm</text>' +
    '<text x="156" y="158" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">12 cm</text>' +
    '</svg>',
    'Hình bình hành có cạnh đáy 12 cm và đường cao nét đứt vuông góc với đáy dài 5 cm.',
    'A parallelogram with base 12 cm and a dashed perpendicular height of 5 cm.'
  );

  /* Hình 3 (m6-p4-3): Hình thoi hai đường chéo 10 cm và 6 cm */
  var figRhombus = fig(
    '<svg viewBox="0 0 360 176" xmlns="http://www.w3.org/2000/svg">' +
    '<rect x="4" y="4" width="352" height="168" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
    '<polygon points="180,26 296,88 180,150 64,88" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/>' +
    '<line x1="64" y1="88" x2="296" y2="88" stroke="#0f172a" stroke-width="2" stroke-dasharray="6 4"/>' +
    '<line x1="180" y1="26" x2="180" y2="150" stroke="#0f172a" stroke-width="2" stroke-dasharray="6 4"/>' +
    '<text x="234" y="80" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">10 cm</text>' +
    '<text x="148" y="64" text-anchor="middle" font-size="18" font-weight="700" fill="#166534">6 cm</text>' +
    '</svg>',
    'Hình thoi màu xanh lá có hai đường chéo nét đứt dài 10 cm và 6 cm.',
    'A green rhombus with two dashed diagonals measuring 10 cm and 6 cm.'
  );

  /* Hình 4 (m6-p4-5): Hình chữ nhật (không phải hình vuông) */
  var figRectSym = fig(
    '<svg viewBox="0 0 360 166" xmlns="http://www.w3.org/2000/svg">' +
    '<rect x="4" y="4" width="352" height="158" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
    '<rect x="76" y="34" width="208" height="96" rx="3" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>' +
    '<text x="180" y="90" text-anchor="middle" font-size="19" font-weight="700" fill="#92400e">Hình chữ nhật</text>' +
    '<text x="180" y="152" text-anchor="middle" font-size="18" fill="#334155">Số trục đối xứng = ?</text>' +
    '</svg>',
    'Hình chữ nhật màu vàng nhạt có chiều dài lớn hơn chiều rộng, hỏi số trục đối xứng.',
    'A yellow rectangle longer than it is wide, asking for its number of axes of symmetry.'
  );

  var groups = [
    /* ══════════════════════════════════════════════════════════════════
       PHẦN 1: TẬP HỢP, SỐ TỰ NHIÊN, LUỸ THỪA, THỨ TỰ PHÉP TÍNH (6 câu)
       ══════════════════════════════════════════════════════════════════ */
    {
      title: { vi: 'Phần 1 · Tập hợp, số tự nhiên và luỹ thừa (Chương I)', en: 'Part 1 · Sets, natural numbers, and powers (Chapter I)' },
      recap: [
        { vi: 'Kí hiệu ∈ (thuộc) và ∉ (không thuộc) dùng cho phần tử và tập hợp.', en: 'Symbols ∈ (belongs to) and ∉ (does not belong to) link elements to sets.' },
        { vi: 'Nhân, chia luỹ thừa cùng cơ số: aᵐ · aⁿ = aᵐ⁺ⁿ; aᵐ : aⁿ = aᵐ⁻ⁿ (a ≠ 0, m ≥ n).', en: 'Same base: aᵐ · aⁿ = aᵐ⁺ⁿ; aᵐ : aⁿ = aᵐ⁻ⁿ (a ≠ 0, m ≥ n).' },
        { vi: 'Thứ tự tính: ngoặc → luỹ thừa → nhân, chia → cộng, trừ.', en: 'Order of operations: brackets → powers → multiply/divide → add/subtract.' }
      ],
      items: [
        {
          review: 'm6-sets',
          question: q('m6-p1-1', 'explain',
            'Cho tập hợp A = {2; 4; 6; 8}. Khẳng định nào dưới đây đúng?',
            'Given set A = {2; 4; 6; 8}, which statement below is true?',
            [
              o('6 ∈ A', '6 ∈ A', 'Số 6 là một phần tử nằm trong tập hợp A.', '6 is an element of set A.', true),
              o('5 ∈ A', '5 ∈ A', 'Số 5 không có trong danh sách phần tử của A nên 5 ∉ A.', '5 is not listed in A, so 5 ∉ A.'),
              o('8 ∉ A', '8 ∉ A', 'Số 8 có trong tập hợp A nên phải viết 8 ∈ A.', '8 is in A, so write 8 ∈ A.'),
              o('2 ∉ A', '2 ∉ A', 'Số 2 là phần tử đầu tiên của tập hợp A nên 2 ∈ A.', '2 is in A, so write 2 ∈ A.')
            ],
            'Tập hợp A gồm các phần tử 2; 4; 6; 8 nên 6 ∈ A là khẳng định đúng.',
            'Set A contains 2, 4, 6, and 8, so 6 ∈ A is true.')
        },
        {
          review: 'm6-sets',
          question: q('m6-p1-2', 'explain',
            'Số La Mã XIV biểu diễn số tự nhiên nào trong hệ thập phân?',
            'Which natural number does the Roman numeral XIV represent?',
            [
              o('14', '14', 'X = 10 và IV = 4, nên XIV = 10 + 4 = 14.', 'X = 10 and IV = 4, so XIV = 14.', true),
              o('16', '16', '16 viết là XVI; còn IV đặt I trước V nên bằng 5 − 1 = 4.', '16 is XVI; IV means 5 − 1 = 4.'),
              o('24', '24', '24 phải có hai chữ X (XXIV), ở đây chỉ có một chữ X.', '24 needs two Xs (XXIV); here there is only one X.'),
              o('15', '15', '15 viết là XV, còn XIV là 10 + 4 = 14 con nhé.', '15 is XV, while XIV equals 14.')
            ],
            'Trong hệ số La Mã, X = 10 và IV = 4, do đó XIV = 14.',
            'In Roman numerals, X = 10 and IV = 4, so XIV = 14.')
        },
        {
          review: 'm6-whole-ops',
          question: q('m6-p1-3', 'real-world',
            'Một xe tải giao 35 thùng sữa cho trường học, mỗi thùng có 24 hộp. Tổng số hộp sữa trên xe là bao nhiêu?',
            'A truck delivers 35 cartons of milk to a school, with 24 packs per carton. How many packs in total?',
            [
              o('840 hộp', '840 packs', 'Tính nhanh: 35 · 24 = (35 · 4) · 6 = 140 · 6 = 840 hộp.', '35 · 24 = (35 · 4) · 6 = 140 · 6 = 840 packs.', true),
              o('740 hộp', '740 packs', 'Con nhớ cộng phần nhớ: 35 · 20 = 700, 35 · 4 = 140, tổng là 840.', 'Check carrying: 35 · 20 = 700 and 35 · 4 = 140, total 840.'),
              o('59 hộp', '59 packs', 'Con cộng 35 + 24 thay vì nhân số thùng với số hộp mỗi thùng.', 'You added 35 + 24 instead of multiplying.'),
              o('820 hộp', '820 packs', 'Kiểm tra lại tích 35 · 4 = 140, cộng 700 được 840 hộp con nhé.', 'Recheck: 35 · 4 = 140, plus 700 equals 840.')
            ],
            'Tổng số hộp sữa là 35 · 24 = 840 hộp.',
            'Total milk packs: 35 · 24 = 840.')
        },
        {
          review: 'm6-powers',
          question: q('m6-p1-4', 'compute',
            'Viết tích 5³ · 5⁴ dưới dạng một luỹ thừa của 5.',
            'Write the product 5³ · 5⁴ as a single power of 5.',
            [
              o('5⁷', '5⁷', 'Giữ nguyên cơ số 5 và cộng số mũ: 3 + 4 = 7.', 'Keep base 5 and add exponents: 3 + 4 = 7.', true),
              o('5¹²', '5¹²', 'Nhân hai luỹ thừa cùng cơ số thì cộng số mũ, không nhân 3 · 4.', 'Multiply same-base powers by adding exponents, not 3 · 4.'),
              o('25⁷', '25⁷', 'Cơ số giữ nguyên là 5, không nhân 5 · 5 thành 25.', 'Keep the base as 5 instead of multiplying 5 · 5.'),
              o('5¹', '5¹', 'Trừ số mũ chỉ dùng cho phép chia, không phải phép nhân.', 'Subtracting exponents is for division, not multiplication.')
            ],
            'Áp dụng quy tắc aᵐ · aⁿ = aᵐ⁺ⁿ ta có 5³ · 5⁴ = 5³⁺⁴ = 5⁷.',
            'Using aᵐ · aⁿ = aᵐ⁺ⁿ gives 5³ · 5⁴ = 5⁷.')
        },
        {
          review: 'm6-powers',
          question: q('m6-p1-5', 'find-error',
            'Bạn Minh tính 2 + 3 · 4² = 5 · 16 = 80. Bạn Minh sai ở bước nào?',
            'Minh calculates 2 + 3 · 4² = 5 · 16 = 80. Where is Minh wrong?',
            [
              o('Cộng 2 + 3 trước khi nhân', 'Added 2 + 3 before multiplying', 'Phải tính luỹ thừa 4² = 16, rồi nhân 3 · 16 = 48, cuối cùng cộng 2 được 50.', 'Evaluate 4² = 16, multiply 3 · 16 = 48, then add 2 to get 50.', true),
              o('Tính sai luỹ thừa 4² thành số 16', 'Computed the power 4² as 16 wrongly', '4² = 4 · 4 = 16 là đúng; lỗi của Minh là cộng trước nhân.', '4² = 16 is right; Minh wrongly added before multiplying.'),
              o('Không được nhân số tự nhiên với luỹ thừa', 'Cannot multiply a whole number by a power', 'Hoàn toàn nhân được, miễn làm phép nhân trước phép cộng.', 'You can multiply them as long as multiplication comes before addition.'),
              o('Bạn Minh tính hoàn toàn đúng bằng 80', 'Minh calculated everything right as 80', 'Thứ tự đúng là nhân trước cộng sau: 2 + 48 = 50, không phải 80.', 'Multiply before adding: 2 + 48 = 50, not 80.')
            ],
            'Thứ tự thực hiện phép tính: 2 + 3 · 4² = 2 + 3 · 16 = 2 + 48 = 50.',
            'Order of operations: 2 + 3 · 4² = 2 + 3 · 16 = 2 + 48 = 50.')
        },
        {
          review: 'm6-powers',
          question: q('m6-p1-6', 'compute',
            'Tìm số tự nhiên x thoả mãn 3ˣ⁻¹ = 27.',
            'Find the natural number x such that 3ˣ⁻¹ = 27.',
            [
              o('x = 4', 'x = 4', 'Vì 27 = 3³ nên x − 1 = 3, suy ra x = 4.', 'Since 27 = 3³, we have x − 1 = 3, so x = 4.', true),
              o('x = 3', 'x = 3', 'Nếu x = 3 thì 3³⁻¹ = 3² = 9, chưa bằng 27 con nhé.', 'If x = 3, then 3² = 9 ≠ 27.'),
              o('x = 2', 'x = 2', 'Con lấy 3 − 1 = 2; khi chuyển −1 sang vế phải phải cộng thêm 1.', 'Moving −1 across gives 3 + 1 = 4, not 3 − 1.'),
              o('x = 10', 'x = 10', 'Con lấy 27 : 3 = 9 rồi cộng 1; đây là luỹ thừa 3³ = 27 chứ không phải 3 · 9.', '27 = 3³, not 3 · 9; compare exponents instead.')
            ],
            'Ta có 27 = 3³, nên 3ˣ⁻¹ = 3³, suy ra x − 1 = 3 hay x = 4.',
            'Since 27 = 3³, we get x − 1 = 3, so x = 4.')
        }
      ]
    },

    /* ══════════════════════════════════════════════════════════════════
       PHẦN 2: CHIA HẾT, SỐ NGUYÊN TỐ, ƯCLN, BCNN (6 câu)
       ══════════════════════════════════════════════════════════════════ */
    {
      title: { vi: 'Phần 2 · Chia hết, số nguyên tố, ƯCLN và BCNN (Chương II)', en: 'Part 2 · Divisibility, primes, GCD, and LCM (Chapter II)' },
      recap: [
        { vi: 'Số tận cùng là 0 chia hết cho cả 2 và 5; tổng các chữ số chia hết cho 9 thì số đó chia hết cho 9.', en: 'Numbers ending in 0 are divisible by 2 and 5; digit sum divisible by 9 means divisible by 9.' },
        { vi: 'Số nguyên tố là số tự nhiên lớn hơn 1, chỉ có hai ước là 1 và chính nó.', en: 'A prime number is greater than 1 and has only two factors: 1 and itself.' },
        { vi: 'ƯCLN lấy thừa số chung với số mũ nhỏ nhất; BCNN lấy chung và riêng với số mũ lớn nhất.', en: 'GCD uses common primes with lowest powers; LCM uses all primes with highest powers.' }
      ],
      items: [
        {
          review: 'm6-divisibility',
          question: q('m6-p2-1', 'explain',
            'Trong các số sau, số nào chia hết cho cả 2 và 5?',
            'Which number below is divisible by both 2 and 5?',
            [
              o('470', '470', 'Số 470 có chữ số tận cùng là 0 nên chia hết cho cả 2 và 5.', '470 ends in 0, so it is divisible by both 2 and 5.', true),
              o('475', '475', '475 tận cùng là 5 nên chia hết cho 5 nhưng không chia hết cho 2.', '475 is divisible by 5 but not by 2.'),
              o('472', '472', '472 tận cùng là 2 nên chia hết cho 2 nhưng không chia hết cho 5.', '472 is divisible by 2 but not by 5.'),
              o('479', '479', '479 tận cùng là 9 nên không chia hết cho cả 2 lẫn 5.', '479 ends in 9, so it is divisible by neither 2 nor 5.')
            ],
            'Số chia hết cho cả 2 và 5 phải có chữ số tận cùng là 0, nên chọn 470.',
            'A number divisible by both 2 and 5 must end in 0, which is 470.')
        },
        {
          review: 'm6-divisibility',
          question: q('m6-p2-2', 'compute',
            'Tìm chữ số a để số có ba chữ số 23a chia hết cho 9.',
            'Find the digit a so that the 3-digit number 23a is divisible by 9.',
            [
              o('a = 4', 'a = 4', 'Tổng các chữ số là 2 + 3 + 4 = 9, chia hết cho 9.', 'Digit sum is 2 + 3 + 4 = 9, divisible by 9.', true),
              o('a = 3', 'a = 3', 'Tổng 2 + 3 + 3 = 8 không chia hết cho 9 con nhé.', '2 + 3 + 3 = 8 is not divisible by 9.'),
              o('a = 9', 'a = 9', 'Tổng 2 + 3 + 9 = 14 không chia hết cho 9.', '2 + 3 + 9 = 14 is not divisible by 9.'),
              o('a = 1', 'a = 1', 'Tổng 2 + 3 + 1 = 6 chỉ chia hết cho 3, chưa chia hết cho 9.', '2 + 3 + 1 = 6 is divisible by 3, not 9.')
            ],
            'Để 23a chia hết cho 9 thì 2 + 3 + a = 5 + a chia hết cho 9, suy ra a = 4.',
            'For 23a to be divisible by 9, 5 + a must be divisible by 9, giving a = 4.')
        },
        {
          review: 'm6-primes',
          question: q('m6-p2-3', 'explain',
            'Trong các số tự nhiên dưới đây, số nào là số nguyên tố?',
            'Which natural number below is a prime number?',
            [
              o('17', '17', '17 > 1 và chỉ có đúng hai ước là 1 và 17.', '17 > 1 and has only two factors: 1 and 17.', true),
              o('15', '15', '15 chia hết cho 3 và 5 nên là hợp số.', '15 = 3 · 5, so it is composite.'),
              o('21', '21', '21 = 3 · 7 có nhiều hơn hai ước nên là hợp số.', '21 = 3 · 7, so it is composite.'),
              o('27', '27', '27 = 3³ chia hết cho 3 và 9 nên là hợp số.', '27 = 3³, so it is composite.')
            ],
            'Số 17 chỉ có hai ước là 1 và 17 nên là số nguyên tố; 15, 21, 27 đều chia hết cho 3.',
            '17 has only factors 1 and 17; 15, 21, and 27 are all divisible by 3.')
        },
        {
          review: 'm6-primes',
          question: q('m6-p2-4', 'compute',
            'Phân tích số 60 ra thừa số nguyên tố ta được kết quả nào?',
            'What is the prime factorisation of 60?',
            [
              o('2² · 3 · 5', '2² · 3 · 5', 'Kiểm tra: 4 · 3 · 5 = 60 và 2, 3, 5 đều là số nguyên tố.', 'Check: 4 · 3 · 5 = 60 and 2, 3, 5 are all prime.', true),
              o('4 · 3 · 5', '4 · 3 · 5', '4 là hợp số (4 = 2²), chưa phân tích hết ra thừa số nguyên tố.', '4 is composite (2²), so it is not fully factored into primes.'),
              o('2 · 3 · 10', '2 · 3 · 10', '10 là hợp số (10 = 2 · 5), chưa phải thừa số nguyên tố.', '10 is composite (2 · 5), not a prime factor.'),
              o('2³ · 3 · 5', '2³ · 3 · 5', '2³ · 3 · 5 = 8 · 15 = 120, gấp đôi 60 con nhé.', '2³ · 3 · 5 = 120, which is twice 60.')
            ],
            '60 = 4 · 15 = 2² · 3 · 5.',
            '60 = 4 · 15 = 2² · 3 · 5.')
        },
        {
          review: 'm6-gcd-lcm',
          question: q('m6-p2-5', 'compute',
            'Ước chung lớn nhất của 24 và 36 là bao nhiêu?',
            'What is the greatest common divisor (GCD) of 24 and 36?',
            [
              o('12', '12', '24 = 2³ · 3 và 36 = 2² · 3², nên ƯCLN(24, 36) = 2² · 3 = 12.', '24 = 2³ · 3 and 36 = 2² · 3², so GCD = 2² · 3 = 12.', true),
              o('6', '6', '6 là ước chung nhưng chưa phải lớn nhất; cả 24 và 36 đều chia hết cho 12.', '6 is a common divisor, but 12 is greater.'),
              o('72', '72', '72 là bội chung nhỏ nhất (BCNN), không phải ƯCLN con nhé.', '72 is the LCM, not the GCD.'),
              o('24', '24', '36 không chia hết cho 24 nên 24 không phải ước chung.', '36 is not divisible by 24.')
            ],
            '24 = 2³ · 3; 36 = 2² · 3² ⇒ ƯCLN(24, 36) = 2² · 3 = 12.',
            '24 = 2³ · 3 and 36 = 2² · 3², giving GCD(24, 36) = 2² · 3 = 12.')
        },
        {
          review: 'm6-gcd-lcm',
          question: q('m6-p2-6', 'real-world',
            'Hai tuyến xe buýt ở Cần Thơ cùng khởi hành lúc 6 giờ; tuyến A cứ 15 phút có một chuyến, tuyến B cứ 20 phút có một chuyến. Ít nhất sau bao lâu hai tuyến lại cùng khởi hành?',
            'Two buses in Can Tho depart together at 6:00; line A leaves every 15 min, line B every 20 min. After how many minutes do they next depart together?',
            [
              o('60 phút', '60 minutes', 'Thời gian ít nhất là BCNN(15, 20) = 60 phút.', 'The shortest wait is LCM(15, 20) = 60 minutes.', true),
              o('35 phút', '35 minutes', 'Con cộng 15 + 20 = 35; 35 không chia hết cho 15 hay 20.', 'You added 15 + 20 = 35, which is divisible by neither 15 nor 20.'),
              o('5 phút', '5 minutes', '5 là ƯCLN(15, 20); tìm thời điểm gặp lại phải dùng BCNN.', '5 is the GCD; meeting again requires the LCM.'),
              o('300 phút', '300 minutes', '300 là bội chung (15 · 20) nhưng chưa phải nhỏ nhất; BCNN là 60.', '300 is a common multiple, but the least one is 60.')
            ],
            '15 = 3 · 5 và 20 = 2² · 5, nên BCNN(15, 20) = 2² · 3 · 5 = 60 phút.',
            '15 = 3 · 5 and 20 = 2² · 5, so LCM(15, 20) = 60 minutes.')
        }
      ]
    },

    /* ══════════════════════════════════════════════════════════════════
       PHẦN 3: SỐ NGUYÊN (6 câu)
       ══════════════════════════════════════════════════════════════════ */
    {
      title: { vi: 'Phần 3 · Số nguyên và các phép tính (Chương III)', en: 'Part 3 · Integers and operations (Chapter III)' },
      recap: [
        { vi: 'Trên trục số nằm ngang, điểm a nằm bên trái điểm b thì a < b; mọi số âm đều nhỏ hơn 0.', en: 'On a number line, left means smaller (a < b); every negative number is less than 0.' },
        { vi: 'Trừ số nguyên: a − b = a + (−b); bỏ ngoặc sau dấu "−" thì đổi dấu mọi số hạng trong ngoặc.', en: 'Subtracting: a − b = a + (−b); removing brackets after a minus flips every sign inside.' },
        { vi: 'Nhân hai số nguyên cùng dấu ra số dương, khác dấu ra số âm.', en: 'Multiplying same signs gives positive; different signs give negative.' }
      ],
      items: [
        {
          review: 'm6-integers',
          question: q('m6-p3-1', 'real-world',
            'Nhiệt độ buổi sáng trên đỉnh Fansipan (Sa Pa) là −5 °C, đến trưa tăng thêm 8 °C. Nhiệt độ buổi trưa là bao nhiêu?',
            'Morning temperature on Fansipan (Sa Pa) is −5 °C and rises by 8 °C by noon. What is the noon temperature?',
            [
              o('3 °C', '3 °C', 'Tăng thêm 8 °C nghĩa là cộng 8: (−5) + 8 = 3 °C.', 'Rising 8 °C means adding 8: (−5) + 8 = 3 °C.', true),
              o('−13 °C', '−13 °C', 'Con trừ 8 thay vì cộng 8; tăng nhiệt độ thì số phải đi về phía phải trục số.', 'You subtracted 8 instead of adding 8.'),
              o('−3 °C', '−3 °C', 'Vì 8 > 5 nên tổng (−5) + 8 mang dấu dương là +3 °C.', 'Since 8 > 5, (−5) + 8 is positive +3 °C.'),
              o('13 °C', '13 °C', 'Con bỏ quên dấu trừ ở −5 °C nên tính thành 5 + 8 = 13.', 'You dropped the minus sign on −5 °C.')
            ],
            'Nhiệt độ buổi trưa là (−5) + 8 = 3 (°C).',
            'Noon temperature is (−5) + 8 = 3 °C.',
            figThermometer)
        },
        {
          review: 'm6-integers',
          question: q('m6-p3-2', 'explain',
            'Số đối của số nguyên −19 là số nào?',
            'What is the opposite of the integer −19?',
            [
              o('19', '19', 'Hai số đối nhau có tổng bằng 0: (−19) + 19 = 0.', 'Opposites sum to 0: (−19) + 19 = 0.', true),
              o('−19', '−19', '−19 là chính nó, không phải số đối của −19.', '−19 is the number itself, not its opposite.'),
              o('0', '0', 'Số đối của 0 mới là 0; số đối của −19 là 19.', '0 is its own opposite; the opposite of −19 is 19.'),
              o('91', '91', 'Số đối chỉ đổi dấu, không đảo vị trí hai chữ số con nhé.', 'The opposite changes the sign, not the digit order.')
            ],
            'Số đối của −19 là 19 vì (−19) + 19 = 0.',
            'The opposite of −19 is 19 because (−19) + 19 = 0.')
        },
        {
          review: 'm6-integers',
          question: q('m6-p3-3', 'compute',
            'Sắp xếp các số nguyên −6; 2; −1; 0 theo thứ tự tăng dần.',
            'Arrange the integers −6, 2, −1, 0 in ascending order.',
            [
              o('−6; −1; 0; 2', '−6; −1; 0; 2', 'Trên trục số, −6 nằm xa 0 về bên trái hơn −1, nên −6 < −1 < 0 < 2.', 'On the number line, −6 < −1 < 0 < 2.', true),
              o('−1; −6; 0; 2', '−1; −6; 0; 2', 'Với số âm, −6 nhỏ hơn −1 (ngược với 6 > 1).', 'Among negatives, −6 is smaller than −1.'),
              o('0; −1; 2; −6', '0; −1; 2; −6', 'Mọi số nguyên âm đều nhỏ hơn 0 nên phải đứng trước 0.', 'All negative integers are less than 0.'),
              o('2; 0; −1; −6', '2; 0; −1; −6', 'Đây là thứ tự giảm dần, đề yêu cầu tăng dần con nhé.', 'That is descending order; the question asks for ascending.')
            ],
            'Thứ tự tăng dần (từ bé đến lớn) là −6; −1; 0; 2.',
            'In ascending order: −6, −1, 0, 2.')
        },
        {
          review: 'm6-integer-ops',
          question: q('m6-p3-4', 'compute',
            'Kết quả của phép tính (−12) − (−7) là bao nhiêu?',
            'What is the value of (−12) − (−7)?',
            [
              o('−5', '−5', 'Trừ (−7) thành cộng 7: (−12) + 7 = −5.', 'Subtracting −7 means adding 7: (−12) + 7 = −5.', true),
              o('−19', '−19', 'Con tính thành (−12) + (−7); trừ một số âm phải đổi thành cộng số dương.', 'You computed (−12) + (−7); subtracting −7 adds +7.'),
              o('5', '5', 'Trong (−12) + 7, phần âm (12) lớn hơn phần dương (7) nên kết quả là −5.', 'In (−12) + 7, the negative part is larger, so the answer is −5.'),
              o('19', '19', 'Con bỏ cả hai dấu trừ thành 12 + 7 = 19 là chưa đúng.', 'Dropping both minus signs gives 19, which is wrong.')
            ],
            '(−12) − (−7) = (−12) + 7 = −(12 − 7) = −5.',
            '(−12) − (−7) = (−12) + 7 = −5.')
        },
        {
          review: 'm6-integer-ops',
          question: q('m6-p3-5', 'find-error',
            'Bạn Hà tính (−4) · (−9) = −36. Bạn Hà mắc lỗi sai nào?',
            'Ha calculates (−4) · (−9) = −36. What mistake did Ha make?',
            [
              o('Tích hai số âm phải dương: 36', 'Product of two negatives is +36', 'Nhân hai số nguyên cùng dấu (cùng âm) cho kết quả dương bằng 36.', 'Multiplying two negatives gives a positive result: +36.', true),
              o('Nhân nhầm bảng cửu chương 4 · 9 = 36', 'Multiplied 4 · 9 = 36 incorrectly', '4 · 9 = 36 là đúng; bạn Hà chỉ sai dấu của tích.', '4 · 9 = 36 is right; Ha only got the sign wrong.'),
              o('Hai số nguyên âm không thể nhân với nhau', 'Two negative integers cannot be multiplied', 'Hai số nguyên bất kỳ đều nhân được theo quy tắc dấu.', 'Any two integers can be multiplied using sign rules.'),
              o('Bạn Hà tính hoàn toàn đúng bằng −36', 'Ha calculated everything right as −36', 'Cùng dấu nhân nhau ra dương; chỉ khác dấu mới ra âm.', 'Same signs multiply to positive; opposite signs give negative.')
            ],
            'Tích hai số nguyên cùng dấu luôn là số nguyên dương: (−4) · (−9) = 36.',
            'The product of two negative integers is positive: (−4) · (−9) = 36.')
        },
        {
          review: 'm6-integer-ops',
          question: q('m6-p3-6', 'compute',
            'Tìm số nguyên x thoả mãn 2x + 5 = −11.',
            'Find the integer x satisfying 2x + 5 = −11.',
            [
              o('x = −8', 'x = −8', '2x = −11 − 5 = −16, suy ra x = −16 : 2 = −8.', '2x = −11 − 5 = −16, so x = −8.', true),
              o('x = −3', 'x = −3', 'Con tính nhầm −11 + 5 = −6; chuyển +5 sang phải phải đổi thành −5.', 'Moving +5 across gives −11 − 5 = −16, not −6.'),
              o('x = 8', 'x = 8', 'Thử lại: 2 · 8 + 5 = 21 ≠ −11; con quên dấu trừ khi chia −16 cho 2.', 'Check: 2 · 8 + 5 = 21 ≠ −11; keep the minus sign.'),
              o('x = −16', 'x = −16', '−16 mới là giá trị của 2x, còn phải chia cho 2 để tìm x.', '−16 is 2x; divide by 2 to find x.')
            ],
            'Ta có 2x = −11 − 5 = −16, suy ra x = (−16) : 2 = −8.',
            '2x = −11 − 5 = −16, so x = −8.')
        }
      ]
    },

    /* ══════════════════════════════════════════════════════════════════
       PHẦN 4: HÌNH PHẲNG TRONG THỰC TIỄN, ĐỐI XỨNG (6 câu)
       ══════════════════════════════════════════════════════════════════ */
    {
      title: { vi: 'Phần 4 · Hình phẳng và tính đối xứng (Chương IV–V)', en: 'Part 4 · Plane shapes and symmetry (Chapters IV–V)' },
      recap: [
        { vi: 'Diện tích: hình bình hành S = a · h; hình thoi S = (m · n)/2; hình thang S = (a + b) · h / 2.', en: 'Areas: parallelogram S = a · h; rhombus S = (m · n)/2; trapezoid S = (a + b) · h / 2.' },
        { vi: 'Hình vuông, hình chữ nhật, hình thoi, lục giác đều vừa có trục đối xứng vừa có tâm đối xứng.', en: 'Squares, rectangles, rhombuses, and regular hexagons have both line and point symmetry.' }
      ],
      items: [
        {
          review: 'm6-shapes',
          question: q('m6-p4-1', 'explain',
            'Hình lục giác đều có bao nhiêu cạnh bằng nhau?',
            'How many equal sides does a regular hexagon have?',
            [
              o('6 cạnh', '6 sides', 'Hình lục giác đều có 6 cạnh bằng nhau và 6 góc bằng nhau.', 'A regular hexagon has 6 equal sides and 6 equal angles.', true),
              o('5 cạnh', '5 sides', '5 cạnh là ngũ giác; "lục" nghĩa là sáu con nhé.', '5 sides is a pentagon; a hexagon has 6 sides.'),
              o('8 cạnh', '8 sides', '8 cạnh là bát giác, còn lục giác đều có 6 cạnh.', '8 sides is an octagon, not a hexagon.'),
              o('4 cạnh', '4 sides', '4 cạnh bằng nhau là hình vuông hoặc hình thoi.', '4 equal sides form a square or rhombus.')
            ],
            'Hình lục giác đều có 6 cạnh bằng nhau và 6 góc bằng nhau.',
            'A regular hexagon has 6 equal sides.')
        },
        {
          review: 'm6-shapes',
          question: q('m6-p4-2', 'compute',
            'Quan sát hình bình hành có cạnh đáy 12 cm và chiều cao tương ứng 5 cm. Diện tích hình bình hành là bao nhiêu?',
            'Look at the parallelogram with base 12 cm and height 5 cm. What is its area?',
            [
              o('60 cm²', '60 cm²', 'Diện tích hình bình hành bằng đáy nhân chiều cao: 12 · 5 = 60 cm².', 'Area = base × height = 12 · 5 = 60 cm².', true),
              o('30 cm²', '30 cm²', 'Con chia đôi nhầm như diện tích tam giác hoặc hình thoi.', 'Do not halve it; parallelogram area is just base × height.'),
              o('34 cm²', '34 cm²', '2 · (12 + 5) = 34 là cách tính chu vi hình chữ nhật, không phải diện tích.', '2 · (12 + 5) = 34 is not the area formula.'),
              o('17 cm²', '17 cm²', 'Con cộng 12 + 5 thay vì nhân đáy với chiều cao.', 'You added 12 + 5 instead of multiplying.')
            ],
            'Diện tích hình bình hành là S = 12 · 5 = 60 (cm²).',
            'Parallelogram area is S = 12 · 5 = 60 cm².',
            figParallelogram)
        },
        {
          review: 'm6-shapes',
          question: q('m6-p4-3', 'compute',
            'Tính diện tích hình thoi có độ dài hai đường chéo là 10 cm và 6 cm.',
            'Find the area of a rhombus whose diagonals are 10 cm and 6 cm.',
            [
              o('30 cm²', '30 cm²', 'Diện tích hình thoi bằng nửa tích hai đường chéo: (10 · 6) : 2 = 30 cm².', 'Rhombus area = (10 · 6) / 2 = 30 cm².', true),
              o('60 cm²', '60 cm²', 'Con quên chia cho 2 sau khi nhân hai đường chéo 10 · 6.', 'You forgot to divide 10 · 6 by 2.'),
              o('16 cm²', '16 cm²', 'Con cộng hai đường chéo 10 + 6 thay vì lấy nửa tích.', 'You added the diagonals instead of taking half their product.'),
              o('32 cm²', '32 cm²', 'Thử lại công thức: (10 · 6) : 2 = 60 : 2 = 30 cm².', 'Recheck: (10 · 6) / 2 = 30 cm².')
            ],
            'Diện tích hình thoi là S = (10 · 6) : 2 = 30 (cm²).',
            'Rhombus area is S = (10 · 6) / 2 = 30 cm².',
            figRhombus)
        },
        {
          review: 'm6-symmetry',
          question: q('m6-p4-4', 'explain',
            'Trong các hình dưới đây, hình nào KHÔNG có tâm đối xứng?',
            'Which shape below does NOT have point symmetry (a centre of symmetry)?',
            [
              o('Tam giác đều', 'Equilateral triangle', 'Tam giác đều có 3 trục đối xứng nhưng không có tâm đối xứng.', 'An equilateral triangle has 3 lines of symmetry but no centre of symmetry.', true),
              o('Hình vuông', 'Square', 'Hình vuông có tâm đối xứng là giao điểm hai đường chéo.', 'A square has point symmetry at its centre.'),
              o('Hình bình hành', 'Parallelogram', 'Hình bình hành có tâm đối xứng là giao điểm hai đường chéo.', 'A parallelogram has point symmetry at its diagonal intersection.'),
              o('Hình thoi', 'Rhombus', 'Hình thoi có tâm đối xứng là giao điểm hai đường chéo.', 'A rhombus has point symmetry at its centre.')
            ],
            'Tam giác đều không có tâm đối xứng (quay 180° quanh tâm sẽ bị lật ngược đỉnh).',
            'An equilateral triangle has no point symmetry; rotating it 180° turns it upside down.')
        },
        {
          review: 'm6-symmetry',
          question: q('m6-p4-5', 'explain',
            'Hình chữ nhật (không phải hình vuông) có bao nhiêu trục đối xứng?',
            'How many axes of symmetry does a non-square rectangle have?',
            [
              o('2 trục đối xứng', '2 axes of symmetry', 'Hai đường thẳng đi qua trung điểm hai cặp cạnh đối diện là 2 trục đối xứng.', 'The two midlines joining midpoints of opposite sides are its 2 axes.', true),
              o('4 trục đối xứng', '4 axes of symmetry', 'Chỉ hình vuông mới có 4 trục đối xứng; đường chéo hình chữ nhật không phải trục đối xứng.', 'Only a square has 4 axes; a rectangle\'s diagonals are not symmetry axes.'),
              o('1 trục đối xứng', '1 axis of symmetry', 'Hình chữ nhật có cả trục ngang và trục dọc, tức là 2 trục.', 'A rectangle has both a horizontal and a vertical axis, making 2.'),
              o('0 trục đối xứng', '0 axes of symmetry', 'Hình bình hành thường mới không có trục đối xứng; hình chữ nhật có 2 trục.', 'A general parallelogram has 0 axes, but a rectangle has 2.')
            ],
            'Hình chữ nhật (không phải hình vuông) có đúng 2 trục đối xứng đi qua trung điểm các cạnh đối.',
            'A non-square rectangle has exactly 2 axes of symmetry.',
            figRectSym)
        },
        {
          review: 'm6-shapes',
          question: q('m6-p4-6', 'real-world',
            'Một mảnh vườn hình thang cân ở Đồng Tháp có hai đáy 14 m và 10 m, chiều cao 6 m. Diện tích mảnh vườn là bao nhiêu?',
            'An isosceles-trapezoid garden in Dong Thap has bases 14 m and 10 m and height 6 m. What is its area?',
            [
              o('72 m²', '72 m²', 'Diện tích hình thang là (14 + 10) · 6 : 2 = 24 · 3 = 72 m².', 'Trapezoid area = (14 + 10) · 6 / 2 = 72 m².', true),
              o('144 m²', '144 m²', 'Con quên chia cho 2 trong công thức diện tích hình thang.', 'You forgot to divide by 2 in the trapezoid area formula.'),
              o('30 m²', '30 m²', 'Con cộng cả ba số 14 + 10 + 6 = 30 thay vì áp dụng công thức diện tích.', 'You added 14 + 10 + 6 instead of using the area formula.'),
              o('84 m²', '84 m²', '84 m² là 14 · 6 (chỉ lấy đáy lớn nhân chiều cao), chưa tính đúng hình thang.', '14 · 6 = 84 uses only the longer base, not the average base.')
            ],
            'Diện tích mảnh vườn hình thang là S = (14 + 10) · 6 : 2 = 72 (m²).',
            'Garden area: S = (14 + 10) · 6 / 2 = 72 m².')
        }
      ]
    }
  ];

  var written = [
    {
      id: 'w1',
      prompt: {
        vi: '**Bài 1** (1 điểm). Tính hợp lí: (−25) · 37 + (−25) · 63 + 500.',
        en: '**Problem 1** (1 pt). Compute cleverly: (−25) · 37 + (−25) · 63 + 500.'
      },
      solution: {
        vi: '• Áp dụng tính chất phân phối, đặt thừa số chung (−25): (−25) · (37 + 63) + 500 (0,25 điểm)\n' +
            '• Tính trong ngoặc: (−25) · 100 + 500 (0,25 điểm)\n' +
            '• Nhân trước: −2 500 + 500 (0,25 điểm)\n' +
            '• Kết quả: **−2 000** (0,25 điểm)',
        en: '• Factor out (−25): (−25) · (37 + 63) + 500 (0.25 pts)\n' +
            '• Add inside brackets: (−25) · 100 + 500 (0.25 pts)\n' +
            '• Multiply first: −2,500 + 500 (0.25 pts)\n' +
            '• Result: **−2,000** (0.25 pts)'
      }
    },
    {
      id: 'w2',
      prompt: {
        vi: '**Bài 2** (1 điểm). Một trường ở Đà Nẵng chuẩn bị 72 quyển vở và 48 chiếc bút bi để chia đều vào các phần quà tặng học sinh vùng cao sao cho số vở và số bút ở mỗi phần như nhau. Hỏi chia được nhiều nhất bao nhiêu phần quà? Khi đó mỗi phần có mấy quyển vở, mấy chiếc bút?',
        en: '**Problem 2** (1 pt). A school in Da Nang has 72 notebooks and 48 pens to split into identical gift packs. What is the greatest number of packs possible, and how many notebooks and pens are in each pack?'
      },
      solution: {
        vi: '• Gọi x là số phần quà nhiều nhất có thể chia được. Vì 72 và 48 đều chia hết cho x nên x = ƯCLN(72, 48) (0,25 điểm)\n' +
            '• Phân tích ra thừa số nguyên tố: 72 = 2³ · 3² và 48 = 2⁴ · 3 (0,25 điểm)\n' +
            '• Suy ra ƯCLN(72, 48) = 2³ · 3 = **24** (phần quà) (0,25 điểm)\n' +
            '• Mỗi phần có 72 : 24 = **3 quyển vở** và 48 : 24 = **2 chiếc bút bi** (0,25 điểm)',
        en: '• The greatest number of packs is x = GCD(72, 48) (0.25 pts)\n' +
            '• Prime factorisation: 72 = 2³ · 3² and 48 = 2⁴ · 3 (0.25 pts)\n' +
            '• GCD(72, 48) = 2³ · 3 = **24 packs** (0.25 pts)\n' +
            '• Each pack has 72 / 24 = **3 notebooks** and 48 / 24 = **2 pens** (0.25 pts)'
      }
    },
    {
      id: 'w3',
      prompt: {
        vi: '**Bài 3** (1 điểm). Một khu vườn hình bình hành có cạnh đáy 18 m, cạnh bên 10 m và chiều cao ứng với cạnh đáy là 8 m.\na) Tính chu vi khu vườn.\nb) Tính diện tích khu vườn.',
        en: '**Problem 3** (1 pt). A parallelogram-shaped garden has base 18 m, side 10 m, and height 8 m to the base.\na) Find the perimeter.\nb) Find the area.'
      },
      solution: {
        vi: '• a) Chu vi khu vườn hình bình hành: C = 2 · (18 + 10) = 2 · 28 = **56 m** (0,5 điểm)\n' +
            '• b) Diện tích khu vườn hình bình hành: S = 18 · 8 = **144 m²** (0,5 điểm)',
        en: '• a) Perimeter: C = 2 · (18 + 10) = **56 m** (0.5 pts)\n' +
            '• b) Area: S = 18 · 8 = **144 m²** (0.5 pts)'
      }
    }
  ];

  KL.semesterExams = KL.semesterExams || {};
  KL.semesterExams.math6 = {
    id: 'math6',
    grade: 6,
    groups: groups,
    written: written,
    title: { vi: 'Đề ôn học kỳ 1 · Toán 6', en: 'Semester 1 practice · Grade 6 maths' },
    entry: { vi: 'Làm đề ôn · 24 câu', en: 'Start practice · 24 questions' },
    intro: [
      { vi: '24 câu trắc nghiệm + 3 bài tự luận · khoảng 60 phút. Theo sách Toán 6 Kết nối tri thức, tập một (Chương I–V).', en: '24 multiple-choice questions + 3 written problems · about 60 minutes. Grade 6 maths (KNTT), book 1 (Chapters I–V).' },
      { vi: 'Mỗi phần có mục **Ôn nhanh**, con đọc trước khi làm. Bài tự luận con làm ra giấy, nộp xong mới xem lời giải có điểm từng ý để tự chấm.', en: 'Read **Quick recap** before each part. Solve the written problems on paper and check the step-by-step solutions after submitting.' }
    ]
  };
})(typeof window === 'undefined' ? globalThis : window);
