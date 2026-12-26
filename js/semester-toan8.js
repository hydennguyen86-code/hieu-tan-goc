/* ==========================================================================
   Đề ôn cuối học kỳ 1 · Toán 8 (Kết nối tri thức, Tập 1, Chương I–V)
   24 câu trắc nghiệm + 3 bài tự luận · khoảng 60 phút.
   Nguồn tham khảo: SGK Toán 8 Tập 1, bộ Kết nối tri thức với cuộc sống
   (NXB Giáo dục Việt Nam, CT GDPT 2018), chỉ đối chiếu phạm vi và thuật ngữ,
   cùng 12 bài học m8-* trong lessons/. Định lí Pythagore thuộc Tập 2 nên không dùng.
   Khuôn mã theo js/semester-toan9.js.
   Câu hỏi, bài tự luận và 6 hình SVG đều tự soạn; số liệu thống kê là số giả sử.
   tests/semester-toan8.test.js tính lại mọi đáp số và đo lại các hình.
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
  /* Khung hình rộng 360, chữ cỡ 19 trở lên. */
  function frame(height, inner) {
    return '<svg viewBox="0 0 360 ' + height + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="4" y="4" width="352" height="' + (height - 8) + '" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' + inner + '</svg>';
  }
  function tx(x, y, s, fill, anchor, cls) {
    return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="19" font-weight="700" fill="' + (fill || '#0f172a') + '">' + s + '</text>';
  }
  /* Nhãn song ngữ: dòng tiếng Anh ở (x2, y2). */
  function tx2(x, y, vi, en, x2, y2, anchor) {
    return '<g class="bi-svg">' + tx(x, y, vi, '#0f172a', anchor, 'vi') + tx(x2, y2, en, '#475569', anchor, 'en') + '</g>';
  }

  /* Hình 1 (m8-p1-4): bìa (3x + 2) × 2x, cắt ô vuông cạnh x. Vẽ với x = 4 cm, 1 cm = 15 đơn vị. */
  var figCutCorner = fig(
    frame(204,
      '<polygon data-part="rest" points="60,44 210,44 210,104 270,104 270,164 60,164" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.5"/>' +
      '<polygon data-part="cut" points="210,44 270,44 270,104 210,104" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 4"/>' +
      tx(240, 34, 'x', '#b91c1c') + tx(286, 80, 'x', '#b91c1c') + tx(38, 110, '2x', '#1d4ed8') + tx(165, 188, '3x + 2', '#1d4ed8')),
    'Tấm bìa hình chữ nhật có hai cạnh 3x + 2 và 2x, góc trên bên phải bị cắt mất một hình vuông cạnh x.',
    'A rectangular card with sides 3x + 2 and 2x; a square of side x is cut from the top right corner.'
  );

  /* Hình 2 (m8-p3-2): hình thang cân ABCD, IA : IC = AB : CD = 3 : 7. */
  var figTrapezoid = fig(
    frame(212,
      '<polygon data-part="abcd" points="135,40 225,40 285,180 75,180" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/>' +
      '<line data-part="ac" x1="135" y1="40" x2="285" y2="180" stroke="#0f172a" stroke-width="2"/>' +
      '<line data-part="bd" x1="225" y1="40" x2="75" y2="180" stroke="#0f172a" stroke-width="2"/>' +
      '<circle data-part="i" cx="180" cy="82" r="4" fill="#0f172a"/>' +
      tx(120, 40, 'A') + tx(240, 40, 'B') + tx(302, 188, 'C') + tx(58, 188, 'D') + tx(180, 68, 'I') +
      tx(144, 82, '3', '#b91c1c') + tx(244, 124, '7', '#b91c1c')),
    'Hình thang cân ABCD có hai đường chéo cắt nhau tại I. Đoạn IA ghi 3, đoạn IC ghi 7.',
    'Isosceles trapezoid ABCD whose diagonals meet at I. IA is marked 3 and IC is marked 7.'
  );

  /* Hình 3 (m8-p3-4): hình chữ nhật 200 × 140, góc AOB = 2 · arctan(100/70) ≈ 110°. */
  var figRectangle = fig(
    frame(212,
      '<polygon data-part="abcd" points="80,36 280,36 280,176 80,176" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>' +
      '<line data-part="ac" x1="80" y1="36" x2="280" y2="176" stroke="#0f172a" stroke-width="2"/>' +
      '<line data-part="bd" x1="280" y1="36" x2="80" y2="176" stroke="#0f172a" stroke-width="2"/>' +
      '<path d="M163.6,94.5 A20,20 0 0 1 196.4,94.5" fill="none" stroke="#b91c1c" stroke-width="2.5"/>' +
      '<path d="M112,36 A32,32 0 0 1 106.2,54.3" fill="none" stroke="#1d4ed8" stroke-width="2.5"/>' +
      tx(62, 40, 'A') + tx(298, 40, 'B') + tx(298, 188, 'C') + tx(62, 188, 'D') + tx(180, 132, 'O') +
      tx(180, 80, '110°', '#b91c1c') + tx(126, 58, '?', '#1d4ed8')),
    'Hình chữ nhật ABCD có hai đường chéo cắt nhau tại O. Góc AOB ghi 110°, góc OAB có dấu hỏi.',
    'Rectangle ABCD whose diagonals meet at O. Angle AOB is marked 110° and angle OAB has a question mark.'
  );

  /* Hình 4 (m8-p4-1): AM : MB = 8 : 6 = 4 : 3, MN // BC, AB = 14 và AC = 21 vẽ cùng tỉ lệ 11 đơn vị / 1 cm. */
  var figThales = fig(
    frame(212,
      '<polygon data-part="abc" points="114.2,40 50,180 297.9,180" fill="#ede9fe" stroke="#6d28d9" stroke-width="2.5"/>' +
      '<line data-part="mn" x1="77.5" y1="120" x2="219.2" y2="120" stroke="#b91c1c" stroke-width="2.5"/>' +
      tx(114, 30, 'A') + tx(34, 188, 'B') + tx(314, 188, 'C') + tx(60, 124, 'M') + tx(236, 118, 'N') +
      tx(82, 78, '8') + tx(48, 154, '6') + tx(182, 78, '12') + tx(278, 150, '?', '#1d4ed8')),
    'Tam giác ABC có M trên AB, N trên AC, MN song song với BC. Các đoạn AM, MB, AN ghi 8, 6, 12, đoạn NC có dấu hỏi.',
    'Triangle ABC with M on AB, N on AC and MN parallel to BC. AM, MB, AN are marked 8, 6, 12 and NC has a question mark.'
  );

  /* Hình 5 (m8-p5-3): hình quạt tròn 40% · 35% · 25%, bắt đầu từ đỉnh, theo chiều kim đồng hồ. */
  var figPie = fig(
    frame(220,
      '<path data-part="pie" data-pct="40" d="M110,110 L110,22 A88,88 0 0 1 161.7,181.2 Z" fill="#bfdbfe" stroke="#1e293b" stroke-width="2"/>' +
      '<path data-part="pie" data-pct="35" d="M110,110 L161.7,181.2 A88,88 0 0 1 22,110 Z" fill="#bbf7d0" stroke="#1e293b" stroke-width="2"/>' +
      '<path data-part="pie" data-pct="25" d="M110,110 L22,110 A88,88 0 0 1 110,22 Z" fill="#fde68a" stroke="#1e293b" stroke-width="2"/>' +
      tx(160, 101, '40%') + tx(88, 163, '35%') + tx(74, 82, '25%') +
      '<rect x="220" y="36" width="18" height="18" fill="#bfdbfe" stroke="#1e293b"/>' + tx2(248, 52, 'Sách', 'Books', 248, 73, 'start') +
      '<rect x="220" y="92" width="18" height="18" fill="#bbf7d0" stroke="#1e293b"/>' + tx2(248, 108, 'Cây xanh', 'Plants', 248, 129, 'start') +
      '<rect x="220" y="148" width="18" height="18" fill="#fde68a" stroke="#1e293b"/>' + tx2(248, 164, 'Quà', 'Gifts', 248, 185, 'start')),
    'Biểu đồ hình quạt tròn: sách 40%, cây xanh 35%, quà 25%.',
    'Pie chart: books 40%, plants 35%, gifts 25%.'
  );

  /* Hình 6 (m8-p5-4): biểu đồ đoạn thẳng, 1 cây = 2,4 đơn vị, trục đứng từ 0; ba mốc tháng 1, 2, 6 đặt cách đều. */
  var figLineChart = fig(
    frame(256,
      '<path d="M66,46 H330 M66,94 H330 M66,142 H330" fill="none" stroke="#cbd5e1" stroke-width="1.5"/>' +
      '<path d="M66,34 V190 H330" fill="none" stroke="#334155" stroke-width="2.5"/>' +
      '<polyline data-part="line" points="110,142 200,118 290,46" fill="none" stroke="#1d4ed8" stroke-width="3"/>' +
      '<circle cx="110" cy="142" r="5" fill="#1d4ed8"/><circle cx="200" cy="118" r="5" fill="#1d4ed8"/><circle cx="290" cy="46" r="5" fill="#1d4ed8"/>' +
      tx(56, 197, '0', '#334155', 'end') + tx(56, 149, '20', '#334155', 'end') + tx(56, 101, '40', '#334155', 'end') + tx(56, 53, '60', '#334155', 'end') +
      tx(110, 131, '20', '#1d4ed8') + tx(192, 109, '30', '#1d4ed8') + tx(290, 35, '60', '#1d4ed8') +
      tx2(80, 30, 'Số cây', 'Trees', 160, 30, 'start') +
      tx2(110, 214, 'Tháng 1', 'Month 1', 110, 238) + tx2(200, 214, 'Tháng 2', 'Month 2', 200, 238) + tx2(290, 214, 'Tháng 6', 'Month 6', 290, 238)),
    'Biểu đồ số cây trong vườn trường, ba điểm được nối lại: tháng 1 có 20 cây, tháng 2 có 30 cây, tháng 6 có 60 cây. Ba mốc đặt cách đều nhau.',
    'Chart of trees in the school garden with three joined points: 20 in month 1, 30 in month 2, 60 in month 6. The three marks are equally spaced.'
  );

  var groups = [
    /* ══════════ PHẦN 1: ĐA THỨC (5 câu) ══════════ */
    {
      title: { vi: 'Phần 1 · Đa thức (Chương I)', en: 'Part 1 · Polynomials (Chapter I)' },
      recap: [
        { vi: 'Hai đơn thức đồng dạng có hệ số khác 0 và **cùng phần biến**. Chỉ cộng, trừ được các hạng tử đồng dạng.', en: 'Like terms have nonzero coefficients and **the same variable part**. Only like terms can be added or subtracted.' },
        { vi: 'Nhân hai đa thức thì nhân mỗi hạng tử của đa thức này với từng hạng tử của đa thức kia, giữ đúng dấu.', en: 'To multiply polynomials, multiply each term of one by every term of the other, keeping the signs.' }
      ],
      items: [
        {
          review: 'm8-polynomials',
          question: q('m8-p1-1', 'explain',
            'Đơn thức nào đồng dạng với −3x²y³?',
            'Which monomial is a like term of −3x²y³?',
            [
              o('−3x³y²', '−3x³y²', 'Hệ số giống nhau chưa đủ. Con so lại số mũ của từng biến, x với x, y với y.', 'Equal coefficients are not enough. Compare the exponent of each variable separately.'),
              o('7x²y', '7x²y', 'Con mới so phần x. Hãy so thêm số mũ của y.', 'You only compared the x part. Compare the exponents of y too.'),
              o('7y³x²', '7y³x²', 'Đổi thứ tự hai thừa số thì phần biến vẫn là x²y³.', 'Swapping the factors still gives the variable part x²y³.', true),
              o('−3x⁵', '−3x⁵', 'Bậc cùng bằng 5 nhưng ở đây thiếu biến y. Con so phần biến, đừng chỉ so bậc.', 'The degree is also 5, but y is missing. Compare the variable parts, not just the degree.')
            ],
            'Phần biến của 7y³x² là x²y³, giống hệt phần biến của −3x²y³, và hai hệ số đều khác 0.',
            'The variable part of 7y³x² is x²y³, the same as in −3x²y³, and both coefficients are nonzero.')
        },
        {
          review: 'm8-polynomials',
          question: q('m8-p1-2', 'compute',
            'Giá trị của đa thức 2x²y − xy + 3 tại x = −2, y = 5 là bao nhiêu?',
            'What is the value of 2x²y − xy + 3 at x = −2, y = 5?',
            [
              o('53', '53', '2 · 4 · 5 − (−2) · 5 + 3 = 40 + 10 + 3.', '2 · 4 · 5 − (−2) · 5 + 3 = 40 + 10 + 3.', true),
              o('33', '33', 'Con xem lại dấu của −xy khi x là số âm.', 'Check the sign of −xy when x is negative.'),
              o('−27', '−27', 'Bình phương của một số âm là số dương. Con tính lại (−2)².', 'The square of a negative number is positive. Work out (−2)² again.'),
              o('93', '93', 'Con đã bình phương cả hệ số 2. Trong 2x² chỉ có x được bình phương.', 'You squared the coefficient 2 as well. In 2x² only x is squared.')
            ],
            'Thay số, nhớ đặt −2 trong ngoặc: 2 · (−2)² · 5 − (−2) · 5 + 3 = 40 + 10 + 3 = 53.',
            'Substitute with −2 in brackets: 2 · (−2)² · 5 − (−2) · 5 + 3 = 40 + 10 + 3 = 53.')
        },
        {
          review: 'm8-poly-ops',
          question: q('m8-p1-3', 'compute',
            'Tích (2x − 3)(x + 4) bằng đa thức nào?',
            'Which polynomial equals (2x − 3)(x + 4)?',
            [
              o('2x² − 12', '2x² − 12', 'Con mới nhân đầu với đầu, cuối với cuối. Hãy nhân thêm hai cặp chéo.', 'You only multiplied first by first and last by last. Multiply the two cross pairs too.'),
              o('2x² + 5x − 12', '2x² + 5x − 12', 'Hai tích chéo là 8x và −3x, gộp lại được 5x.', 'The two cross products are 8x and −3x, which combine to 5x.', true),
              o('2x² + 11x − 12', '2x² + 11x − 12', 'Con xem lại dấu của tích −3 · x rồi gộp với 8x.', 'Check the sign of −3 · x, then combine it with 8x.'),
              o('2x² + 5x + 12', '2x² + 5x + 12', 'Con xem lại dấu khi nhân −3 với 4.', 'Check the sign when multiplying −3 by 4.')
            ],
            '(2x − 3)(x + 4) = 2x² + 8x − 3x − 12 = 2x² + 5x − 12.',
            '(2x − 3)(x + 4) = 2x² + 8x − 3x − 12 = 2x² + 5x − 12.')
        },
        {
          review: 'm8-poly-ops',
          question: q('m8-p1-4', 'compute',
            'Tấm bìa hình chữ nhật có hai cạnh 3x + 2 (cm) và 2x (cm), với x > 0. Con cắt bỏ ở góc một hình vuông cạnh x (cm). Diện tích phần còn lại là bao nhiêu xăng-ti-mét vuông?',
            'A rectangular card has sides 3x + 2 (cm) and 2x (cm), with x > 0. You cut a square of side x (cm) from one corner. What area is left, in square centimetres?',
            [
              o('6x² + 4x', '6x² + 4x', 'Đây là diện tích cả tấm bìa. Con còn một bước nữa với hình vuông bị cắt.', 'This is the area of the whole card. There is one more step for the cut square.'),
              o('5x² + 2', '5x² + 2', 'Khi nhân 2x với ngoặc, con quên nhân 2x với số 2.', 'When multiplying 2x by the bracket, you forgot to multiply 2x by 2.'),
              o('7x² + 4x', '7x² + 4x', 'Con đã cộng diện tích hình vuông. Phần bị cắt đi thì phải làm phép tính nào?', 'You added the square. Which operation fits a piece that is cut away?'),
              o('5x² + 4x', '5x² + 4x', 'Lấy cả tấm bìa trừ hình vuông: 6x² + 4x − x².', 'Whole card minus the square: 6x² + 4x − x².', true)
            ],
            'Diện tích còn lại là 2x(3x + 2) − x² = 6x² + 4x − x² = 5x² + 4x (cm²).',
            'The area left is 2x(3x + 2) − x² = 6x² + 4x − x² = 5x² + 4x (cm²).',
            figCutCorner)
        },
        {
          review: 'm8-poly-ops',
          question: q('m8-p1-5', 'find-error',
            'Với x, y khác 0, Bình viết (12x³y² − 8x²y + 4xy) : 4xy = 3x²y − 2x. Bình sai ở đâu?',
            'For nonzero x and y, Binh writes (12x³y² − 8x²y + 4xy) : 4xy = 3x²y − 2x. Where is the mistake?',
            [
              o('Hạng tử 3x²y sai số mũ', 'The term 3x²y has a wrong exponent', 'Con nhân thử 3x²y với 4xy rồi so với hạng tử đầu của đa thức.', 'Multiply 3x²y by 4xy and compare with the first term.'),
              o('Hạng tử −2x bị sai dấu', 'The term −2x has a wrong sign', 'Con nhân thử −2x với 4xy rồi so với hạng tử thứ hai.', 'Multiply −2x by 4xy and compare with the second term.'),
              o('Thương bị thiếu một hạng tử', 'The quotient is missing a term', 'Đa thức có ba hạng tử nên thương cũng phải có ba hạng tử.', 'There are three terms to divide, so the quotient needs three terms.', true),
              o('Bình không sai ở chỗ nào cả', 'There is no mistake anywhere here', 'Con nhân ngược thương với 4xy xem có đủ lại đa thức ban đầu không.', 'Multiply the quotient by 4xy and see if you get the whole polynomial back.')
            ],
            'Bình quên chia hạng tử cuối: 4xy : 4xy = 1. Thương đúng là 3x²y − 2x + 1.',
            'The last term was not divided: 4xy : 4xy = 1. The correct quotient is 3x²y − 2x + 1.')
        }
      ]
    },

    /* ══════════ PHẦN 2: HẰNG ĐẲNG THỨC ĐÁNG NHỚ VÀ ỨNG DỤNG (5 câu) ══════════ */
    {
      title: { vi: 'Phần 2 · Hằng đẳng thức đáng nhớ và ứng dụng (Chương II)', en: 'Part 2 · Algebraic identities and their uses (Chapter II)' },
      recap: [
        { vi: '(A ± B)² = A² ± 2AB + B²; A² − B² = (A − B)(A + B); A³ ± B³ = (A ± B)(A² ∓ AB + B²).', en: '(A ± B)² = A² ± 2AB + B²; A² − B² = (A − B)(A + B); A³ ± B³ = (A ± B)(A² ∓ AB + B²).' },
        { vi: 'Phân tích thành nhân tử bằng cách đặt nhân tử chung, nhóm hạng tử hoặc dùng hằng đẳng thức. Xong thì nhân lại để thử.', en: 'Factor by taking out a common factor, grouping, or using an identity. Then multiply back to check.' }
      ],
      items: [
        {
          review: 'm8-identities',
          question: q('m8-p2-1', 'explain',
            'Tích (x − 5y)(x + 5y) bằng biểu thức nào?',
            'Which expression equals (x − 5y)(x + 5y)?',
            [
              o('x² − 5y²', 'x² − 5y²', 'Con phải bình phương cả 5y, gồm số 5 và biến y.', 'Square the whole of 5y, both the 5 and the y.'),
              o('x² − 25y²', 'x² − 25y²', 'Đây là hiệu hai bình phương với A = x, B = 5y.', 'This is a difference of two squares with A = x, B = 5y.', true),
              o('x² + 25y²', 'x² + 25y²', 'Con xem lại dấu của tích (−5y) · 5y.', 'Check the sign of (−5y) · 5y.'),
              o('x² − 10xy + 25y²', 'x² − 10xy + 25y²', 'Đó là khai triển của (x − 5y)². Hai ngoặc trong đề có dấu khác nhau.', 'That is the expansion of (x − 5y)². The two brackets here have different signs.')
            ],
            '(x − 5y)(x + 5y) = x² − (5y)² = x² − 25y².',
            '(x − 5y)(x + 5y) = x² − (5y)² = x² − 25y².')
        },
        {
          review: 'm8-identities',
          question: q('m8-p2-2', 'explain',
            'Điền đơn thức nào vào ô trống để có x² − □ + 49y² = (x − 7y)²?',
            'Which monomial goes in the box so that x² − □ + 49y² = (x − 7y)²?',
            [
              o('7xy', '7xy', 'Con mới lấy tích của x và 7y. Hạng tử giữa của bình phương một hiệu là 2AB.', 'You took the product of x and 7y only. The middle term of a squared difference is 2AB.'),
              o('14y', '14y', 'Hạng tử giữa có cả hai biến. Con còn thiếu một thừa số.', 'The middle term contains both variables. One factor is missing.'),
              o('49xy', '49xy', '49 là bình phương của 7, đã nằm ở hạng tử cuối. Con tính lại 2AB với A = x, B = 7y.', '49 is 7 squared and belongs to the last term. Work out 2AB with A = x, B = 7y.'),
              o('14xy', '14xy', 'Hạng tử giữa là 2 · x · 7y.', 'The middle term is 2 · x · 7y.', true)
            ],
            '(x − 7y)² = x² − 2 · x · 7y + (7y)² = x² − 14xy + 49y².',
            '(x − 7y)² = x² − 2 · x · 7y + (7y)² = x² − 14xy + 49y².')
        },
        {
          review: 'm8-cubes',
          question: q('m8-p2-3', 'compute',
            'Thu gọn (3x + 1)(9x² − 3x + 1), con được biểu thức nào?',
            'Simplify (3x + 1)(9x² − 3x + 1). Which expression do you get?',
            [
              o('27x³ + 1', '27x³ + 1', 'Đây là tổng hai lập phương với A = 3x, B = 1.', 'This is a sum of two cubes with A = 3x, B = 1.', true),
              o('27x³ − 1', '27x³ − 1', 'Con xem lại dấu trong ngoặc thứ nhất để chọn tổng hay hiệu hai lập phương.', 'Look at the sign in the first bracket to choose a sum or a difference of cubes.'),
              o('3x³ + 1', '3x³ + 1', 'Con phải lập phương cả hệ số 3 của 3x.', 'Cube the coefficient 3 in 3x as well.'),
              o('(3x + 1)³', '(3x + 1)³', 'Muốn là lập phương của một tổng thì ngoặc sau phải là (3x + 1)². Con so lại hạng tử giữa.', 'For the cube of a sum, the second bracket must be (3x + 1)². Compare the middle terms.')
            ],
            '(3x + 1)[(3x)² − 3x · 1 + 1²] = (3x)³ + 1³ = 27x³ + 1.',
            '(3x + 1)[(3x)² − 3x · 1 + 1²] = (3x)³ + 1³ = 27x³ + 1.')
        },
        {
          review: 'm8-factoring',
          question: q('m8-p2-4', 'compute',
            'Tìm tất cả các số x thoả mãn 3x² = 12x.',
            'Find all numbers x such that 3x² = 12x.',
            [
              o('Chỉ có x = 4', 'Only x = 4', 'Con đã chia hai vế cho x. Phép chia đó cần điều kiện gì? Hãy chuyển vế rồi đặt nhân tử chung.', 'You divided both sides by x. What condition does that need? Move everything to one side and factor.'),
              o('x = 0 hoặc x = −4', 'x = 0 or x = −4', 'Con thay số âm này vào hai vế để thử, rồi xem lại dấu khi chuyển vế.', 'Test the negative number in both sides, then check the sign when you moved the constant across.'),
              o('x = 0 hoặc x = 4', 'x = 0 or x = 4', '3x(x − 4) = 0 nên một trong hai thừa số bằng 0.', '3x(x − 4) = 0, so one of the factors is 0.', true),
              o('x = 2 hoặc x = −2', 'x = 2 or x = −2', 'Con đã giải 3x² = 12. Vế phải trong đề còn có thừa số x.', 'You solved 3x² = 12. The right side also has a factor x.')
            ],
            '3x² − 12x = 0 nên 3x(x − 4) = 0. Vậy x = 0 hoặc x = 4.',
            '3x² − 12x = 0, so 3x(x − 4) = 0. Hence x = 0 or x = 4.')
        },
        {
          review: 'm8-factoring',
          question: q('m8-p2-5', 'find-error',
            'Mai phân tích x² − xy − 4x + 4y như sau: (x² − xy) − (4x + 4y) = x(x − y) − 4(x + y). Chỗ sai đầu tiên là gì?',
            'Mai factors x² − xy − 4x + 4y like this: (x² − xy) − (4x + 4y) = x(x − y) − 4(x + y). What is the first mistake?',
            [
              o('Nhóm x² với −xy', 'Grouping x² with −xy', 'Hai hạng tử này có nhân tử chung x nên nhóm được. Con xem tiếp nhóm sau.', 'These two terms share the factor x, so the grouping works. Look at the next group.'),
              o('Dấu của 4y trong ngoặc', 'The sign of 4y in brackets', 'Trước ngoặc có dấu trừ nên hạng tử +4y phải đổi dấu khi đưa vào ngoặc.', 'There is a minus sign before the bracket, so +4y must change sign inside it.', true),
              o('Rút x khỏi x² − xy', 'Taking x out of x² − xy', 'Con nhân lại x(x − y) để thử, sẽ thấy bước này khớp.', 'Multiply x(x − y) back and you will see this step fits.'),
              o('Rút 4 khỏi 4x + 4y', 'Taking 4 out of 4x + 4y', 'Riêng bước rút 4 thì khớp. Chỗ sai nằm ở trước đó, con bỏ ngoặc ra để thử.', 'Taking out 4 is fine by itself. The mistake comes earlier, so remove the brackets to test.')
            ],
            'Phải viết (x² − xy) − (4x − 4y) = x(x − y) − 4(x − y) = (x − y)(x − 4). Mai giữ +4y trong ngoặc nên sai dấu.',
            'It should be (x² − xy) − (4x − 4y) = x(x − y) − 4(x − y) = (x − y)(x − 4). Mai kept +4y inside the bracket.')
        }
      ]
    },

    /* ══════════ PHẦN 3: TỨ GIÁC (5 câu) ══════════ */
    {
      title: { vi: 'Phần 3 · Tứ giác (Chương III)', en: 'Part 3 · Quadrilaterals (Chapter III)' },
      recap: [
        { vi: 'Tổng các góc của một tứ giác bằng 360°. Hai góc kề một cạnh bên của hình thang bù nhau.', en: 'The angles of a quadrilateral add up to 360°. In a trapezoid, the two angles next to a leg add up to 180°.' },
        { vi: 'Muốn kết luận tên một hình, con phải có đủ **dấu hiệu nhận biết**, không đoán theo hình vẽ.', en: 'To name a shape, you need a full **set of conditions**, not a guess from the drawing.' }
      ],
      items: [
        {
          review: 'm8-quadrilaterals',
          question: q('m8-p3-1', 'compute',
            'Tứ giác lồi ABCD có Â = 80°, B̂ = 110° và Ĉ = D̂. Số đo góc D bằng bao nhiêu?',
            'Convex quadrilateral ABCD has ∠A = 80°, ∠B = 110° and ∠C = ∠D. What is the size of angle D?',
            [
              o('85°', '85°', 'Hai góc còn lại có tổng 170° và bằng nhau.', 'The two remaining angles are equal and add up to 170°.', true),
              o('170°', '170°', 'Đây là tổng của hai góc C và D. Đề cho hai góc này bằng nhau.', 'This is the sum of angles C and D. The problem says they are equal.'),
              o('100°', '100°', 'Con lấy 180° − 80°, tức là coi AB song song với DC. Đề không cho điều đó.', 'You took 180° − 80°, which assumes AB is parallel to DC. That is not given.'),
              o('90°', '90°', 'Hai góc bằng nhau chưa chắc là góc vuông. Con dùng tổng bốn góc.', 'Equal angles need not be right angles. Use the sum of all four angles.')
            ],
            'Ĉ + D̂ = 360° − 80° − 110° = 170°. Hai góc bằng nhau nên D̂ = 170° : 2 = 85°.',
            '∠C + ∠D = 360° − 80° − 110° = 170°. They are equal, so ∠D = 170° : 2 = 85°.')
        },
        {
          review: 'm8-quadrilaterals',
          question: q('m8-p3-2', 'explain',
            'Hình thang cân ABCD (AB // CD) có hai đường chéo cắt nhau tại I. Biết IA = 3 cm, IC = 7 cm. Độ dài BD bằng bao nhiêu?',
            'In isosceles trapezoid ABCD (AB // CD), the diagonals meet at I. Given IA = 3 cm and IC = 7 cm, how long is BD?',
            [
              o('4 cm', '4 cm', 'Con đã lấy hiệu hai đoạn. I nằm giữa A và C, vậy AC gồm những đoạn nào?', 'You subtracted the two lengths. I lies between A and C, so which parts make up AC?'),
              o('14 cm', '14 cm', 'Con đã coi I là trung điểm của đường chéo. Điều này không đúng với hình thang trong đề.', 'You treated I as the midpoint of the diagonal. That is not true in this trapezoid.'),
              o('10 cm', '10 cm', 'AC = 3 + 7, và hai đường chéo của hình thang cân bằng nhau.', 'AC = 3 + 7, and the diagonals of an isosceles trapezoid are equal.', true),
              o('7 cm', '7 cm', 'IC chỉ là một phần của đường chéo. Con tìm cả AC trước rồi so với BD.', 'IC is only part of a diagonal. Find the whole of AC first, then compare with BD.')
            ],
            'AC = IA + IC = 3 + 7 = 10 (cm). Hình thang cân có hai đường chéo bằng nhau nên BD = AC = 10 cm.',
            'AC = IA + IC = 3 + 7 = 10 (cm). The diagonals of an isosceles trapezoid are equal, so BD = AC = 10 cm.',
            figTrapezoid)
        },
        {
          review: 'm8-parallelogram',
          question: q('m8-p3-3', 'what-if',
            'Tứ giác lồi ABCD có AB // CD. Thêm điều kiện nào thì ABCD chắc chắn là hình bình hành?',
            'Convex quadrilateral ABCD has AB // CD. Which extra condition makes ABCD certain to be a parallelogram?',
            [
              o('AD = BC', 'AD = BC', 'Hình thang cân cũng có hai cạnh bên bằng nhau. Con cần một điều kiện mà hình thang cân không có.', 'An isosceles trapezoid also has equal legs. You need a condition that it does not satisfy.'),
              o('AC = BD', 'AC = BD', 'Hình thang cân cũng có hai đường chéo bằng nhau. Con vẽ thử một hình như thế.', 'An isosceles trapezoid also has equal diagonals. Try drawing one.'),
              o('Â = B̂', '∠A = ∠B', 'Hai góc này cùng kề đáy AB, hình thang cân cũng có. Con thử với các cặp cạnh đối.', 'Both angles lie on base AB, and an isosceles trapezoid has this too. Think about opposite sides.'),
              o('AB = CD', 'AB = CD', 'Một cặp cạnh đối vừa song song vừa bằng nhau.', 'One pair of opposite sides is both parallel and equal.', true)
            ],
            'Tứ giác có một cặp cạnh đối song song và bằng nhau là hình bình hành. Ba điều kiện kia đều có ở hình thang cân.',
            'A quadrilateral with one pair of opposite sides parallel and equal is a parallelogram. An isosceles trapezoid satisfies the other three.')
        },
        {
          review: 'm8-rect-rhombus-square',
          question: q('m8-p3-4', 'compute',
            'Hình chữ nhật ABCD có hai đường chéo cắt nhau tại O và góc AOB bằng 110°. Số đo góc OAB bằng bao nhiêu?',
            'The diagonals of rectangle ABCD meet at O, and angle AOB is 110°. What is the size of angle OAB?',
            [
              o('45°', '45°', 'Con đã coi đường chéo chia đôi góc vuông. Hình chữ nhật này không phải hình vuông.', 'You assumed the diagonal halves the right angle. This rectangle is not a square.'),
              o('35°', '35°', 'OA = OB nên tam giác OAB cân tại O.', 'OA = OB, so triangle OAB is isosceles at O.', true),
              o('70°', '70°', 'Đây là tổng hai góc ở A và B của tam giác OAB. Con xem tam giác này có gì đặc biệt.', 'This is the sum of the angles at A and B in triangle OAB. What is special about this triangle?'),
              o('55°', '55°', 'Đây là góc OAD, phần còn lại của góc vuông A. Con tính trong tam giác OAB.', 'This is angle OAD, the rest of the right angle at A. Work in triangle OAB.')
            ],
            'Hai đường chéo bằng nhau và cắt nhau tại trung điểm nên OA = OB. Góc OAB = (180° − 110°) : 2 = 35°.',
            'The diagonals are equal and bisect each other, so OA = OB. Angle OAB = (180° − 110°) : 2 = 35°.',
            figRectangle)
        },
        {
          review: 'm8-rect-rhombus-square',
          question: q('m8-p3-5', 'real-world',
            'Bác Tư cưa một tấm ván phẳng hình tứ giác lồi, đo thấy cả bốn cạnh đều dài 60 cm. Chỉ có thước dây, bác đo thêm gì thì kết luận được tấm ván là hình vuông?',
            'Carpenter Tu saws a flat board shaped like a convex quadrilateral. All four sides measure 60 cm. With only a tape measure, what else should be measured to conclude that the board is a square?',
            [
              o('Hai đường chéo, thấy dài bằng nhau', 'The two diagonals, which turn out equal', 'Hình thoi có thêm hai đường chéo bằng nhau là hình vuông.', 'A rhombus whose diagonals are equal is a square.', true),
              o('Chu vi tấm ván, thấy đúng bằng 240 cm', 'The perimeter, which is exactly 240 cm', 'Chu vi 240 cm thì đã suy ra được từ bốn cạnh, không cho biết gì về góc.', 'The perimeter already follows from the four sides. It says nothing about the angles.'),
              o('Không cần đo gì thêm, thế là đủ rồi', 'Nothing more, this is already enough', 'Bốn cạnh bằng nhau mới cho hình thoi. Con thử xô nghiêng một khung bốn thanh bằng nhau.', 'Four equal sides only give a rhombus. Imagine pushing a frame of four equal bars sideways.'),
              o('Giao điểm hai đường chéo, thấy là trung điểm', 'Where the diagonals cross, which is their midpoint', 'Hình thoi nào cũng có tính chất này, kể cả hình thoi bị nghiêng.', 'Every rhombus has this property, even a slanted one.')
            ],
            'Bốn cạnh bằng nhau nên tấm ván là hình thoi. Hình thoi có hai đường chéo bằng nhau là hình vuông.',
            'Four equal sides make the board a rhombus. A rhombus with equal diagonals is a square.')
        }
      ]
    },

    /* ══════════ PHẦN 4: ĐỊNH LÍ THALÈS (5 câu) ══════════ */
    {
      title: { vi: 'Phần 4 · Định lí Thalès (Chương IV)', en: 'Part 4 · Thales’ theorem (Chapter IV)' },
      recap: [
        { vi: 'Đường thẳng song song với một cạnh và cắt hai cạnh còn lại của tam giác thì định ra trên hai cạnh đó những đoạn thẳng tương ứng tỉ lệ.', en: 'A line parallel to one side of a triangle and crossing the other two sides cuts them into proportional corresponding segments.' },
        { vi: 'Nếu AD là đường phân giác của tam giác ABC (D thuộc BC) thì DB / DC = AB / AC.', en: 'If AD is an angle bisector of triangle ABC (D on BC), then DB / DC = AB / AC.' }
      ],
      items: [
        {
          review: 'm8-thales',
          question: q('m8-p4-1', 'compute',
            'Tam giác ABC có M thuộc AB, N thuộc AC và MN // BC. Biết AM = 8 cm, MB = 6 cm, AN = 12 cm. Độ dài NC bằng bao nhiêu?',
            'In triangle ABC, M is on AB, N is on AC and MN // BC. Given AM = 8 cm, MB = 6 cm and AN = 12 cm, how long is NC?',
            [
              o('10 cm', '10 cm', 'Con đã trừ 2 vì MB kém AM 2 cm. Định lí Thalès cho tỉ số bằng nhau, không cho hiệu bằng nhau.', 'You subtracted 2 because MB is 2 cm shorter than AM. Thales gives equal ratios, not equal differences.'),
              o('16 cm', '16 cm', 'Con đã lật ngược một tỉ số. MB ngắn hơn AM thì NC so với AN thế nào?', 'One ratio is upside down. MB is shorter than AM, so how should NC compare with AN?'),
              o('21 cm', '21 cm', 'Đây là độ dài cả cạnh AC. Đề hỏi đoạn NC.', 'This is the whole side AC. The question asks for NC.'),
              o('9 cm', '9 cm', 'AM / MB = AN / NC nên NC = 12 · 6 : 8.', 'AM / MB = AN / NC, so NC = 12 · 6 : 8.', true)
            ],
            'Vì MN // BC nên AM / MB = AN / NC, tức là 8 / 6 = 12 / NC. Vậy NC = 12 · 6 : 8 = 9 (cm).',
            'Since MN // BC, AM / MB = AN / NC, that is 8 / 6 = 12 / NC. So NC = 12 · 6 : 8 = 9 (cm).',
            figThales)
        },
        {
          review: 'm8-midline',
          question: q('m8-p4-2', 'explain',
            'Tam giác ABC có P, Q lần lượt là trung điểm của AB, AC và PQ = 8,5 cm. Độ dài BC bằng bao nhiêu?',
            'In triangle ABC, P and Q are the midpoints of AB and AC, and PQ = 8.5 cm. How long is BC?',
            [
              o('4,25 cm', '4.25 cm', 'Con đã chia đôi PQ. Trong hai đoạn PQ và BC, đoạn nào dài hơn?', 'You halved PQ. Which is longer, PQ or BC?'),
              o('8,5 cm', '8.5 cm', 'PQ song song với BC nhưng không dài bằng BC. Con nhớ lại tính chất về độ dài của đường trung bình.', 'PQ is parallel to BC but not equal to it. Recall the length property of a midline.'),
              o('17 cm', '17 cm', 'PQ là đường trung bình nên BC dài gấp đôi PQ.', 'PQ is a midline, so BC is twice as long as PQ.', true),
              o('Chưa tính được', 'Cannot be found', 'Dữ kiện đã đủ, không cần biết AB và AC. Con xem PQ có tên gọi là gì trong tam giác.', 'There is enough information without AB and AC. What is PQ called in this triangle?')
            ],
            'PQ là đường trung bình của tam giác ABC nên PQ = BC : 2. Vậy BC = 2 · 8,5 = 17 (cm).',
            'PQ is a midline of triangle ABC, so PQ = BC : 2. Hence BC = 2 · 8.5 = 17 (cm).')
        },
        {
          review: 'm8-angle-bisector',
          question: q('m8-p4-3', 'compute',
            'Tam giác ABC có AB = 9 cm, AC = 15 cm, đường phân giác AD (D thuộc BC). Biết DC dài hơn DB 4 cm. Độ dài BC bằng bao nhiêu?',
            'Triangle ABC has AB = 9 cm, AC = 15 cm and angle bisector AD (D on BC). DC is 4 cm longer than DB. How long is BC?',
            [
              o('10 cm', '10 cm', 'Đây mới là đoạn DC. Cạnh BC gồm cả DB và DC.', 'This is only DC. Side BC is made of both DB and DC.'),
              o('16 cm', '16 cm', 'DB : DC = 3 : 5, hơn nhau 2 phần ứng với 4 cm, nên cả BC là 8 phần.', 'DB : DC = 3 : 5. The 2-part difference is 4 cm, and BC is 8 parts.', true),
              o('32 cm', '32 cm', 'Con đã coi một phần dài 4 cm. Hiệu 4 cm ứng với mấy phần?', 'You took one part as 4 cm. How many parts does the 4 cm difference stand for?'),
              o('6 cm', '6 cm', 'Đây mới là đoạn DB. Con tính thêm đoạn còn lại của BC.', 'This is only DB. Find the other part of BC too.')
            ],
            'DB / DC = AB / AC = 9 / 15 = 3 / 5. Hiệu 2 phần là 4 cm nên một phần là 2 cm, DB = 6 cm, DC = 10 cm, BC = 16 cm.',
            'DB / DC = AB / AC = 9 / 15 = 3 / 5. Two parts make 4 cm, so one part is 2 cm: DB = 6 cm, DC = 10 cm, BC = 16 cm.')
        },
        {
          review: 'm8-thales',
          question: q('m8-p4-4', 'find-error',
            'Tam giác ABC có M thuộc AB, N thuộc AC, AM = 6 cm, AB = 15 cm, AN = 8 cm, NC = 12 cm. Khoa viết: “AM / AB = 2 / 5, AN / NC = 2 / 3. Hai tỉ số khác nhau nên MN không song song với BC.” Khoa sai ở đâu?',
            'In triangle ABC, M is on AB, N is on AC, AM = 6 cm, AB = 15 cm, AN = 8 cm, NC = 12 cm. Khoa writes: “AM / AB = 2 / 5 and AN / NC = 2 / 3. The ratios differ, so MN is not parallel to BC.” What is the mistake?',
            [
              o('Hai tỉ số ghép không tương ứng', 'The two ratios do not correspond', 'Một bên so với cả cạnh, một bên so với đoạn còn lại, nên không so sánh được.', 'One compares a part with the whole side, the other compares two parts, so they do not match.', true),
              o('Rút gọn sai tỉ số AN / NC', 'The ratio AN / NC is simplified wrongly', 'Con chia cả 8 và 12 cho 4 để thử lại, sẽ thấy phần rút gọn khớp.', 'Divide both 8 and 12 by 4 and you will see the simplified ratio fits.'),
              o('Phải so sánh AM với AN mới đúng', 'AM and AN should be compared instead', 'Hai đoạn này nằm trên hai cạnh khác nhau. Định lí Thalès đảo cần các tỉ số, không cần hai đoạn bằng nhau.', 'These lie on two different sides. The converse of Thales needs ratios, not equal lengths.'),
              o('Khoa không sai, MN cắt đường thẳng BC', 'Nothing is wrong, line MN does meet line BC', 'Con xem AB là cả cạnh, còn NC chỉ là một phần của AC. Hãy tính AC rồi lập lại tỉ số.', 'AB is a whole side, but NC is only part of AC. Find AC and set up the ratio again.')
            ],
            'AC = 8 + 12 = 20 (cm) nên AN / AC = 8 / 20 = 2 / 5 = AM / AB. Theo định lí Thalès đảo, MN // BC.',
            'AC = 8 + 12 = 20 (cm), so AN / AC = 8 / 20 = 2 / 5 = AM / AB. By the converse of Thales’ theorem, MN // BC.')
        },
        {
          review: 'm8-midline',
          question: q('m8-p4-5', 'real-world',
            'Hai trạm B và C nằm ở hai bên một quả đồi. Nhóm khảo sát chọn điểm A, lấy D là trung điểm của AB, lấy E trên đoạn AC rồi đo được DE = 140 m. Cần thêm dữ kiện nào thì chắc chắn tính được BC?',
            'Stations B and C are on opposite sides of a hill. A survey team picks a point A, takes D as the midpoint of AB and E on segment AC, and measures DE = 140 m. Which extra fact makes it certain that BC can be found?',
            [
              o('Không cần thêm, BC = 280 m', 'None, BC is 280 m already', 'Con đã coi DE là đường trung bình. Đề mới nói gì về điểm D, còn điểm E thì sao?', 'You treated DE as a midline. The problem describes D, but what does it say about E?'),
              o('Biết độ dài của đoạn AB', 'The length of segment AB', 'Có AB thì biết AD, nhưng vẫn chưa biết E nằm ở đâu trên AC.', 'AB gives you AD, but you still do not know where E lies on AC.'),
              o('Biết số đo của góc BAC', 'The size of angle BAC', 'Chỉ thêm góc A thì điểm E vẫn có thể ở nhiều vị trí, BC chưa xác định.', 'With only angle A added, E could still be in many places, so BC is not fixed.'),
              o('E là trung điểm của AC', 'E is the midpoint of AC', 'Khi đó DE là đường trung bình của tam giác ABC.', 'Then DE is a midline of triangle ABC.', true)
            ],
            'Đề chưa cho vị trí của E. Nếu E là trung điểm của AC thì DE là đường trung bình, BC = 2 · 140 = 280 (m).',
            'The position of E is not given. If E is the midpoint of AC, then DE is a midline and BC = 2 · 140 = 280 (m).')
        }
      ]
    },

    /* ══════════ PHẦN 5: DỮ LIỆU VÀ BIỂU ĐỒ (4 câu) ══════════ */
    {
      title: { vi: 'Phần 5 · Dữ liệu và biểu đồ (Chương V)', en: 'Part 5 · Data and charts (Chapter V)' },
      recap: [
        { vi: 'Trước khi chọn biểu đồ, con hỏi mình muốn cho người xem thấy điều gì: so sánh, tỉ lệ trong tổng thể hay sự thay đổi.', en: 'Before choosing a chart, ask what you want to show: a comparison, shares of a whole, or a change.' },
        { vi: 'Đọc biểu đồ thì xem tên trục, đơn vị và các mốc ghi trên trục trước, rồi mới nhìn hình.', en: 'When reading a chart, check the axis names, units and marks first, then look at the shape.' }
      ],
      items: [
        {
          review: 'm8-data-charts',
          question: q('m8-p5-1', 'explain',
            'Dữ liệu nào dưới đây là số liệu rời rạc?',
            'Which of these is discrete numerical data?',
            [
              o('Thời gian chạy 60 m của mỗi bạn (giây)', 'Each student\'s 60 m running time (seconds)', 'Thời gian có thể nhận mọi giá trị trong một khoảng, ví dụ 9,8 giây hay 9,85 giây.', 'Time can take any value in an interval, such as 9.8 or 9.85 seconds.'),
              o('Môn thể thao mỗi bạn thích nhất', 'Each student\'s favourite sport', 'Tên môn thể thao không phải là số. Con tìm dữ liệu ghi bằng số trước đã.', 'Names of sports are not numbers. Look for numerical data first.'),
              o('Số trang sách mỗi bạn đọc trong tuần', 'Whole pages each student read this week', 'Số trang đếm được từng trang một.', 'Pages are counted one by one.', true),
              o('Khối lượng cặp sách của mỗi bạn (kg)', 'The mass of each student\'s schoolbag (kg)', 'Khối lượng là số đo, có thể lẻ tuỳ độ chính xác của cân. Con tìm dữ liệu có được nhờ đếm.', 'Mass is measured and can take any value in an interval. Look for data obtained by counting.')
            ],
            'Số trang sách có được nhờ đếm nên là số liệu rời rạc. Thời gian và khối lượng là số liệu liên tục, môn thể thao không phải là số liệu.',
            'Page counts come from counting, so they are discrete. Time and mass are continuous, and a favourite sport is not numerical.')
        },
        {
          review: 'm8-data-charts',
          question: q('m8-p5-2', 'explain',
            'Lan đo chiều cao một cây đậu vào mỗi sáng thứ Hai, liền trong 10 tuần. Muốn người xem thấy rõ cây cao lên thế nào theo thời gian, Lan nên vẽ biểu đồ nào?',
            'Lan measures a bean plant every Monday morning for 10 weeks. Which chart best shows how the height changes over time?',
            [
              o('Biểu đồ đoạn thẳng', 'A line chart', 'Đường gấp khúc cho thấy chiều cao thay đổi qua từng tuần.', 'The joined points show how the height changes from week to week.', true),
              o('Biểu đồ hình quạt tròn', 'A pie chart', 'Biểu đồ này cho thấy tỉ lệ các phần trong một tổng thể. Mười chiều cao không ghép thành một tổng thể.', 'This chart shows shares of a whole. Ten heights do not make up a whole.'),
              o('Biểu đồ tranh', 'A pictogram', 'Biểu đồ này hợp với số đếm nhỏ. Chiều cao đo được là số lẻ nên khó vẽ bằng biểu tượng.', 'This chart suits small counts. Measured heights are hard to show with whole symbols.'),
              o('Biểu đồ cột kép', 'A double bar chart', 'Biểu đồ này dùng để so sánh hai dãy số liệu. Ở đây chỉ có một cây.', 'This chart compares two data sets. There is only one plant here.')
            ],
            'Biểu đồ đoạn thẳng hợp nhất khi muốn biểu diễn sự thay đổi của một đại lượng theo thời gian.',
            'A line chart is the best choice for showing how a quantity changes over time.')
        },
        {
          review: 'm8-data-charts',
          question: q('m8-p5-3', 'compute',
            'Giả sử lớp 8B chi hết 800 nghìn đồng quỹ lớp theo biểu đồ dưới đây. Tiền mua sách nhiều hơn tiền mua quà bao nhiêu?',
            'Suppose class 8B spent its whole 800,000 VND fund as shown in the chart. How much more was spent on books than on gifts?',
            [
              o('15 nghìn đồng', '15,000 VND', 'Con mới trừ hai tỉ lệ phần trăm. Hãy đổi phần chênh lệch đó ra tiền.', 'You only subtracted the percentages. Turn that difference into money.'),
              o('320 nghìn đồng', '320,000 VND', 'Đây là toàn bộ tiền mua sách. Con còn phải so với tiền mua quà.', 'This is all the money for books. You still need to compare it with gifts.'),
              o('40 nghìn đồng', '40,000 VND', 'Con so sách với cây xanh rồi. Hãy xem lại màu nào ứng với quà.', 'You compared books with plants. Check which colour stands for gifts.'),
              o('120 nghìn đồng', '120,000 VND', 'Chênh lệch 40% − 25% = 15% của 800 nghìn đồng.', 'The difference is 40% − 25% = 15% of 800,000 VND.', true)
            ],
            'Sách hơn quà 40% − 25% = 15%. Số tiền là 800 · 15% = 120 (nghìn đồng).',
            'Books exceed gifts by 40% − 25% = 15%. In money, 800,000 · 15% = 120,000 VND.',
            figPie)
        },
        {
          review: 'm8-data-charts',
          question: q('m8-p5-4', 'find-error',
            'Biểu đồ ghi số cây trong vườn trường (số liệu giả sử). Hà nói: “Từ tháng 2 đến tháng 6, trung bình mỗi tháng số cây tăng nhanh hơn giai đoạn từ tháng 1 đến tháng 2.” Nhận xét nào đúng?',
            'The chart shows the number of trees in the school garden (made-up data). Ha says: “From month 2 to month 6, the average increase per month is greater than from month 1 to month 2.” Which comment is right?',
            [
              o('Hà đúng, vì đoạn sau dốc hơn đoạn trước', 'Ha is right, the second part is steeper', 'Độ dốc chỉ so được khi các mốc thời gian cách đều. Con đọc lại ba mốc dưới trục ngang.', 'Steepness can be compared only when the time gaps are equal. Read the three marks on the horizontal axis.'),
              o('Hà sai, vì hai giai đoạn dài khác nhau', 'Ha is wrong, the two periods differ in length', 'Một giai đoạn dài 1 tháng, giai đoạn kia dài 4 tháng.', 'One period lasts 1 month and the other lasts 4 months.', true),
              o('Hà đúng, vì tăng 30 cây nhiều hơn 10 cây', 'Ha is right, 30 more trees beats 10 more trees', 'Con mới so tổng số cây tăng. Hãy chia cho số tháng của từng giai đoạn.', 'You compared total increases. Divide each by the number of months.'),
              o('Hà sai, vì trục đứng không bắt đầu từ 0', 'Ha is wrong, the vertical axis does not start at 0', 'Con nhìn lại mốc thấp nhất trên trục đứng. Chỗ gây nhầm nằm ở trục kia.', 'Look at the lowest mark on the vertical axis. The trap is on the other axis.')
            ],
            'Từ tháng 1 đến tháng 2 tăng 10 cây trong 1 tháng. Từ tháng 2 đến tháng 6 tăng 30 cây trong 4 tháng, trung bình 7,5 cây mỗi tháng, chậm hơn. Ba mốc vẽ cách đều nên dễ nhìn nhầm.',
            'Month 1 to 2 adds 10 trees in 1 month. Month 2 to 6 adds 30 trees in 4 months, or 7.5 per month, which is slower. The equal spacing of the marks is misleading.',
            figLineChart)
        }
      ]
    }
  ];

  var written = [
    {
      id: 'w1',
      prompt: {
        vi: '**Bài 1** (1 điểm). Cho biểu thức A = (2x + 3)² − (2x − 1)(2x + 1).\na) Thu gọn A rồi tính giá trị của A tại x = −1/2.\nb) Phân tích đa thức x² + 10x + 25 − 4y² thành nhân tử.',
        en: '**Problem 1** (1 pt). Let A = (2x + 3)² − (2x − 1)(2x + 1).\na) Simplify A, then find its value at x = −1/2.\nb) Factor the polynomial x² + 10x + 25 − 4y².'
      },
      solution: {
        vi: '• a) Khai triển đúng hai hằng đẳng thức: A = (4x² + 12x + 9) − (4x² − 1) (0,25 điểm)\n' +
            '• Bỏ ngoặc, nhớ đổi dấu: A = 4x² + 12x + 9 − 4x² + 1 = **12x + 10**. Tại x = −1/2 thì A = −6 + 10 = **4** (0,25 điểm)\n' +
            '• b) Nhóm ba hạng tử đầu: x² + 10x + 25 − 4y² = (x + 5)² − (2y)² (0,25 điểm)\n' +
            '• Dùng hiệu hai bình phương được **(x + 5 − 2y)(x + 5 + 2y)** (0,25 điểm)',
        en: '• a) Expand both identities: A = (4x² + 12x + 9) − (4x² − 1) (0.25 pts)\n' +
            '• Remove the brackets and change signs: A = 4x² + 12x + 9 − 4x² + 1 = **12x + 10**. At x = −1/2, A = −6 + 10 = **4** (0.25 pts)\n' +
            '• b) Group the first three terms: x² + 10x + 25 − 4y² = (x + 5)² − (2y)² (0.25 pts)\n' +
            '• Use the difference of two squares: **(x + 5 − 2y)(x + 5 + 2y)** (0.25 pts)'
      }
    },
    {
      id: 'w2',
      prompt: {
        vi: '**Bài 2** (1 điểm). Cho tam giác ABC có AB = 12 cm, AC = 18 cm, BC = 20 cm, đường phân giác AD (D thuộc BC). Qua D kẻ đường thẳng song song với AB, cắt AC tại E. Qua D kẻ đường thẳng song song với AC, cắt AB tại F.\na) Tính DB và DC.\nb) Tính AE.\nc) Tứ giác AEDF là hình gì? Vì sao? Từ đó suy ra độ dài DE.',
        en: '**Problem 2** (1 pt). Triangle ABC has AB = 12 cm, AC = 18 cm, BC = 20 cm and angle bisector AD (D on BC). The line through D parallel to AB meets AC at E. The line through D parallel to AC meets AB at F.\na) Find DB and DC.\nb) Find AE.\nc) What kind of quadrilateral is AEDF? Why? Hence find DE.'
      },
      solution: {
        vi: '• a) AD là đường phân giác nên DB / DC = AB / AC = 12 / 18 = 2 / 3. Mà DB + DC = 20 cm nên **DB = 8 cm, DC = 12 cm** (0,25 điểm)\n' +
            '• b) Vì DE // AB nên theo định lí Thalès, AE / AC = BD / BC = 8 / 20 = 2 / 5. Vậy **AE = 18 · 2 / 5 = 7,2 cm** (0,25 điểm)\n' +
            '• c) DE // AF và DF // AE nên AEDF là hình bình hành (0,25 điểm)\n' +
            '• Hình bình hành AEDF có đường chéo AD là đường phân giác của góc A nên là **hình thoi**. Suy ra **DE = AE = 7,2 cm** (0,25 điểm)',
        en: '• a) AD is an angle bisector, so DB / DC = AB / AC = 12 / 18 = 2 / 3. Since DB + DC = 20 cm, **DB = 8 cm, DC = 12 cm** (0.25 pts)\n' +
            '• b) Since DE // AB, Thales’ theorem gives AE / AC = BD / BC = 8 / 20 = 2 / 5. So **AE = 18 · 2 / 5 = 7.2 cm** (0.25 pts)\n' +
            '• c) DE // AF and DF // AE, so AEDF is a parallelogram (0.25 pts)\n' +
            '• Diagonal AD of this parallelogram bisects angle A, so AEDF is a **rhombus**. Hence **DE = AE = 7.2 cm** (0.25 pts)'
      }
    },
    {
      id: 'w3',
      prompt: {
        vi: '**Bài 3** (1 điểm). Giả sử một trường có 900 học sinh. Nhóm của Minh bốc thăm 180 bạn từ danh sách toàn trường và hỏi món sáng yêu thích, mỗi bạn chọn đúng một món. Kết quả là xôi 72 bạn, bánh mì 54 bạn, phở 36 bạn, cháo 18 bạn.\na) Tính tỉ lệ phần trăm của mỗi món.\nb) Muốn vẽ biểu đồ hình quạt tròn thì hình quạt của món xôi có góc ở tâm bao nhiêu độ?\nc) Ước lượng số học sinh toàn trường thích xôi nhất. Nếu nhóm chỉ hỏi các bạn đang xếp hàng mua xôi thì kết quả còn đáng tin không? Vì sao?',
        en: '**Problem 3** (1 pt). Suppose a school has 900 students. Minh\'s group draws 180 names by lot from the whole school list and asks for each student\'s one favourite breakfast. The results are sticky rice 72, banh mi 54, pho 36, rice porridge 18.\na) Find the percentage for each dish.\nb) In a pie chart, what is the central angle of the sector for sticky rice?\nc) Estimate how many students in the whole school like sticky rice best. If the group only asked students queuing for sticky rice, would the result still be reliable? Why?'
      },
      solution: {
        vi: '• a) Xôi 72 : 180 = **40%**, bánh mì 54 : 180 = **30%**, phở 36 : 180 = **20%**, cháo 18 : 180 = **10%**. Thử lại tổng bằng 100% (0,25 điểm)\n' +
            '• b) Góc ở tâm của hình quạt món xôi là 360° · 40% = **144°** (0,25 điểm)\n' +
            '• c) Cả trường có khoảng 900 · 40% = **360 học sinh** thích xôi nhất (0,25 điểm)\n' +
            '• Nếu chỉ hỏi các bạn đang xếp hàng mua xôi thì **không đáng tin**, vì mẫu không đại diện cho toàn trường. Tỉ lệ thích xôi dễ bị cao hơn thực tế (0,25 điểm)',
        en: '• a) Sticky rice 72 : 180 = **40%**, banh mi 54 : 180 = **30%**, pho 36 : 180 = **20%**, porridge 18 : 180 = **10%**. Check: they add up to 100% (0.25 pts)\n' +
            '• b) The central angle for sticky rice is 360° · 40% = **144°** (0.25 pts)\n' +
            '• c) About 900 · 40% = **360 students** in the school like sticky rice best (0.25 pts)\n' +
            '• Asking only students in the sticky rice queue is **not reliable**, because the sample does not represent the whole school. The share for sticky rice is likely to be too high (0.25 pts)'
      }
    }
  ];

  KL.semesterExams = KL.semesterExams || {};
  KL.semesterExams.math8 = {
    id: 'math8',
    grade: 8,
    groups: groups,
    written: written,
    title: { vi: 'Đề ôn học kỳ 1 · Toán 8', en: 'Semester 1 practice · Grade 8 maths' },
    entry: { vi: 'Làm đề ôn · 24 câu', en: 'Start practice · 24 questions' },
    intro: [
      { vi: '24 câu trắc nghiệm + 3 bài tự luận · khoảng 60 phút. Theo sách Toán 8 Kết nối tri thức, tập một (Chương I–V).', en: '24 multiple-choice questions + 3 written problems · about 60 minutes. Grade 8 maths (KNTT), book 1 (Chapters I–V).' },
      { vi: 'Mỗi phần có mục **Ôn nhanh**, con đọc trước khi làm. Bài tự luận con làm ra giấy, nộp xong mới xem lời giải có điểm từng ý để tự chấm.', en: 'Read **Quick recap** before each part. Solve the written problems on paper and check the step-by-step solutions after submitting.' }
    ]
  };
})(typeof window === 'undefined' ? globalThis : window);
