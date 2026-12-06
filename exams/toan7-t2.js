/* Thi thử tháng 2 · Toán 7 (Kết nối tri thức, tập hai): Chương VII · Biểu thức đại số và đa thức một biến (Bài 24–28).
 * 22 câu trắc nghiệm (7 điểm) + 3 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước).
 * Mọi phép tính trong đề được tests/exams-t2.test.js tính lại.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', BLUE = '#1d4ed8';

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
  function ok(vi, en) { return o(vi, en, OK[0], OK[1], true); }

  /* ---------- hình: hình chữ nhật có cạnh là biểu thức ---------- */
  function rect(lenLabel, widLabel, unit, fill) {
    var s = '<rect x="110" y="30" width="240" height="120" fill="' + fill + '" stroke="' + BLUE + '" stroke-width="4"/>';
    return card(s + T(230, 184, lenLabel + unit, '', { size: 24, weight: 800, fill: INK }) + T(62, 98, widLabel + unit, '', { size: 24, weight: 800, fill: INK }), 206);
  }
  var figAB = rect('a', 'b', ' (cm)', '#dbeafe');
  var figPoly = (function () {
    var s = '<rect x="120" y="30" width="250" height="110" fill="#fef3c7" stroke="' + BLUE + '" stroke-width="4"/>';
    return card(s + T(245, 176, '2x + 1', '', { size: 24, weight: 800, fill: INK }) + T(64, 92, 'x − 1', '', { size: 24, weight: 800, fill: INK }), 200);
  })();
  var figTickets = card(
    '<rect x="30" y="20" width="150" height="130" rx="10" fill="#fde68a" stroke="#b45309" stroke-width="3"/><rect x="220" y="20" width="150" height="130" rx="10" fill="#bbf7d0" stroke="#15803d" stroke-width="3"/>' +
    T(105, 52, 'Người lớn', 'Adult', { size: 18, weight: 800, fill: '#92400e' }) + T(105, 108, '60 000 đ', '60,000 VND', { size: 20, weight: 900, fill: '#92400e' }) +
    T(295, 52, 'Trẻ em', 'Child', { size: 18, weight: 800, fill: '#166534' }) + T(295, 108, '40 000 đ', '40,000 VND', { size: 20, weight: 900, fill: '#166534' }) +
    T(105, 180, '× x vé', '× x tickets', { size: 20, weight: 800, fill: INK }) + T(295, 180, '× y vé', '× y tickets', { size: 20, weight: 800, fill: INK }), 216);

  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Biểu thức đại số (Bài 24)', en: 'Part 1 · Algebraic expressions (Lesson 24)' },
      recap: [
        { vi: 'Biểu thức đại số gồm các số và chữ (biến), nối với nhau bởi phép cộng, trừ, nhân, chia, nâng lên luỹ thừa.', en: 'An algebraic expression is built from numbers and letters (variables) with +, −, ×, ÷ and powers.' },
        { vi: 'Muốn tính giá trị, con thay chữ bằng số rồi tính. Số âm thay vào thì đặt trong ngoặc, ví dụ x = −2 thì x² = (−2)² = 4.', en: 'To evaluate, replace each letter by its value. Put negatives in brackets: if x = −2 then x² = (−2)² = 4.' }
      ],
      items: [
        q('m7-perimeter-expr', 'explain', 'Biểu thức nào biểu thị chu vi của hình chữ nhật trong hình?', 'Which expression gives the perimeter of the rectangle?', [
          ok('2(a + b)', '2(a + b)'),
          o('a · b', 'a · b', 'Con viết biểu thức tính diện tích. Chu vi là tổng độ dài bốn cạnh.', 'That is the area. The perimeter is the total length of the four sides.'),
          o('a + b', 'a + b', 'Con mới cộng hai cạnh, tức là nửa chu vi. Phải nhân 2.', 'That is half the perimeter. Multiply by 2.'),
          o('2a + b', '2a + b', 'Con quên nhân 2 cho chiều rộng b. Hình chữ nhật có hai chiều rộng.', 'You forgot to double the width b. A rectangle has two widths.')
        ], 'Chu vi bằng a + b + a + b = 2(a + b).', 'Perimeter = a + b + a + b = 2(a + b).',
          { svg: figAB, alt: { vi: 'Hình chữ nhật có chiều dài a (cm), chiều rộng b (cm).', en: 'A rectangle with length a (cm) and width b (cm).' } }),
        q('m7-words-expr', 'explain', 'Biểu thức nào biểu thị "tổng của x và bình phương của y"?', 'Which expression means "the sum of x and the square of y"?', [
          ok('x + y²', 'x + y²'),
          o('(x + y)²', '(x + y)²', 'Con bình phương cả tổng. Đề chỉ bình phương y rồi mới cộng với x.', 'You squared the whole sum. Only y is squared, then added to x.'),
          o('x² + y', 'x² + y', 'Con bình phương nhầm x. Đề nói bình phương của y.', 'You squared x. It says the square of y.'),
          o('x + 2y', 'x + 2y', 'Con nhầm bình phương với nhân 2. Bình phương của y là y · y = y².', 'You doubled y. The square of y is y · y = y².')
        ], 'Bình phương của y là y². Cộng với x, ta được x + y².', 'The square of y is y²; add x: x + y².'),
        q('m7-value', 'compute', 'Tính giá trị của biểu thức 3x² − 2x + 1 tại x = −2.', 'Evaluate 3x² − 2x + 1 at x = −2.', [
          ok('17', '17'),
          o('9', '9', 'Con tính −2x thành −4. Với x = −2 thì −2 · (−2) = +4.', 'You got −2x = −4. With x = −2, −2 · (−2) = +4.'),
          o('−7', '−7', 'Con tính (−2)² = −4. Bình phương của số âm là số dương, (−2)² = 4.', 'You took (−2)² as −4. A negative squared is positive: 4.'),
          o('41', '41', 'Con bình phương cả 3x, tức là (3x)² = 36. Trong 3x² chỉ có x được bình phương.', 'You squared 3x: (3x)² = 36. In 3x² only x is squared.')
        ], '3 · (−2)² − 2 · (−2) + 1 = 3 · 4 + 4 + 1 = 17.', '3 · 4 + 4 + 1 = 17.'),
        q('m7-value-two', 'compute', 'Tính giá trị của biểu thức x²y − 2xy tại x = 3 và y = −1.', 'Evaluate x²y − 2xy at x = 3, y = −1.', [
          ok('−3', '−3'),
          o('−15', '−15', 'Con tính sai dấu ở hạng tử sau. −2 · 3 · (−1) = +6, không phải −6.', 'Sign slip in the second term: −2 · 3 · (−1) = +6, not −6.'),
          o('15', '15', 'Con quên dấu âm của y ở hạng tử đầu. 3² · (−1) = −9, không phải 9.', 'You lost the minus of y in the first term: 3² · (−1) = −9, not 9.'),
          o('3', '3', 'Con thay y = 1 thay vì y = −1, nên cả hai hạng tử đều sai dấu.', 'You used y = 1 instead of −1, so both terms have the wrong sign.')
        ], '3² · (−1) − 2 · 3 · (−1) = −9 + 6 = −3.', '9 · (−1) − 2 · 3 · (−1) = −9 + 6 = −3.'),
        q('m7-tickets', 'real-world', 'Giá vé xem phim ghi trong hình. Biểu thức nào biểu thị số tiền (đồng) để mua x vé người lớn và y vé trẻ em?', 'Ticket prices are shown. Which expression gives the cost (dong) of x adult and y child tickets?', [
          ok('60 000x + 40 000y', '60,000x + 40,000y'),
          o('100 000(x + y)', '100,000(x + y)', 'Con cộng hai giá vé rồi nhân với tổng số vé. Mỗi loại vé có giá riêng nên phải nhân riêng.', 'You added the prices and multiplied by all tickets. Each kind has its own price.'),
          o('60 000y + 40 000x', '60,000y + 40,000x', 'Con ghép nhầm giá. Vé người lớn (x vé) giá 60 000 đồng.', 'You swapped the prices. The x adult tickets cost 60,000 each.'),
          o('100 000xy', '100,000xy', 'Con nhân số vé người lớn với số vé trẻ em. Phải cộng tiền hai loại vé.', 'You multiplied the two numbers of tickets. Add the two costs.')
        ], 'Tiền vé người lớn là 60 000x, tiền vé trẻ em là 40 000y. Tổng là 60 000x + 40 000y.', 'Adults cost 60,000x, children 40,000y; total 60,000x + 40,000y.',
          { svg: figTickets, alt: { vi: 'Vé người lớn 60 000 đồng, mua x vé. Vé trẻ em 40 000 đồng, mua y vé.', en: 'Adult ticket 60,000 dong, x tickets; child ticket 40,000 dong, y tickets.' } })
      ] },
    { title: { vi: 'Phần 2 · Đa thức một biến (Bài 25)', en: 'Part 2 · Polynomials in one variable (Lesson 25)' },
      recap: [
        { vi: 'Đa thức một biến là tổng của những đơn thức của cùng một biến, ví dụ 2x³ − x + 5.', en: 'A polynomial in one variable is a sum of monomials in that variable, e.g. 2x³ − x + 5.' },
        { vi: 'Thu gọn rồi sắp xếp theo luỹ thừa giảm của biến. **Bậc** là số mũ cao nhất, **hệ số cao nhất** là hệ số của hạng tử đó, **hệ số tự do** là hạng tử không chứa biến.', en: 'Collect like terms, then order by decreasing powers. The **degree** is the highest power, the **leading coefficient** belongs to that term, the **constant term** has no variable.' },
        { vi: 'x = a là **nghiệm** của P(x) nếu P(a) = 0.', en: 'x = a is a **root** of P(x) if P(a) = 0.' }
      ],
      items: [
        q('m7-is-poly', 'explain', 'Biểu thức nào là đa thức một biến?', 'Which is a polynomial in one variable?', [
          ok('2x³ − x + 5', '2x³ − x + 5'),
          o('x + 1/x', 'x + 1/x', 'Biểu thức này có biến ở mẫu (1/x) nên không phải đa thức.', 'It has the variable in a denominator (1/x), so it is not a polynomial.'),
          o('x²y + 3', 'x²y + 3', 'Biểu thức này có hai biến x và y, không phải đa thức **một** biến.', 'It has two variables, x and y: not a polynomial in **one** variable.')
        ], 'Đa thức một biến chỉ có một chữ, không có chữ ở mẫu.', 'One letter only, and no letter in a denominator.'),
        q('m7-degree', 'compute', 'Thu gọn rồi tìm bậc của P(x) = 2x³ − x² + 4 − 2x³ + 3x.', 'Simplify, then find the degree of P(x) = 2x³ − x² + 4 − 2x³ + 3x.', [
          ok('Bậc 2', 'Degree 2'),
          o('Bậc 3', 'Degree 3', 'Con tìm bậc khi chưa thu gọn. 2x³ − 2x³ = 0 nên x³ không còn.', 'You did not simplify first. 2x³ − 2x³ = 0, so x³ is gone.'),
          o('Bậc 4', 'Degree 4', 'Con lấy hệ số tự do 4 làm bậc. Bậc là số mũ cao nhất của biến.', 'You took the constant 4 as the degree. The degree is the highest power.')
        ], 'P(x) = −x² + 3x + 4. Số mũ cao nhất là 2, nên P(x) có bậc 2.', 'P(x) = −x² + 3x + 4, so the degree is 2.'),
        q('m7-coefficients', 'explain', 'Đa thức Q(x) = 5 − 3x² + x⁴ − 2x có hệ số cao nhất và hệ số tự do lần lượt là bao nhiêu?', 'For Q(x) = 5 − 3x² + x⁴ − 2x, what are the leading coefficient and the constant term?', [
          ok('1 và 5', '1 and 5'),
          o('4 và 5', '4 and 5', 'Con lấy số mũ 4 làm hệ số. Hệ số của x⁴ là 1.', 'You took the power 4 as the coefficient. The coefficient of x⁴ is 1.'),
          o('5 và 1', '5 and 1', 'Con lấy số đứng đầu (5) làm hệ số cao nhất. Phải sắp xếp trước, x⁴ đứng đầu.', 'You took the first number written, 5. Order the terms first: x⁴ comes first.'),
          o('1 và −2', '1 and −2', 'Con lấy hạng tử viết cuối (−2x) làm hệ số tự do. Hệ số tự do là hạng tử không có x, tức là 5.', 'You took the last term written (−2x). The constant term has no x: it is 5.')
        ], 'Sắp xếp lại, ta được Q(x) = x⁴ − 3x² − 2x + 5. Hệ số cao nhất là 1, hệ số tự do là 5.', 'Q(x) = x⁴ − 3x² − 2x + 5: leading coefficient 1, constant term 5.'),
        q('m7-arrange', 'explain', 'Sắp xếp 3x − 7 + x³ − 2x² theo luỹ thừa giảm của biến.', 'Write 3x − 7 + x³ − 2x² in decreasing powers of x.', [
          ok('x³ − 2x² + 3x − 7', 'x³ − 2x² + 3x − 7'),
          o('x³ + 2x² + 3x − 7', 'x³ + 2x² + 3x − 7', 'Con làm mất dấu trừ của −2x² khi chuyển chỗ. Khi đổi chỗ, mỗi hạng tử mang theo dấu đứng trước nó.', 'You lost the minus of −2x². A term keeps its sign when it moves.'),
          o('−7 + 3x − 2x² + x³', '−7 + 3x − 2x² + x³', 'Con xếp theo luỹ thừa tăng. Đề hỏi luỹ thừa giảm, số mũ lớn đứng trước.', 'That is increasing order. Decreasing means the biggest power first.')
        ], 'Xếp theo số mũ giảm dần 3, 2, 1, 0, ta được x³ − 2x² + 3x − 7.', 'Powers 3, 2, 1, 0: x³ − 2x² + 3x − 7.'),
        q('m7-root', 'compute', 'x = 2 là nghiệm của đa thức nào?', 'x = 2 is a root of which polynomial?', [
          ok('3x − 6', '3x − 6'),
          o('x + 2', 'x + 2', 'Thay x = 2 được 4, khác 0. Đa thức x + 2 có nghiệm là −2.', 'At x = 2 it is 4, not 0. The root of x + 2 is −2.'),
          o('6x − 3', '6x − 3', 'Con lấy 6 : 3 = 2. Đa thức 6x − 3 có nghiệm là 3/6 = 1/2, thay x = 2 được 9.', 'You did 6 : 3 = 2. The root of 6x − 3 is 3/6 = 1/2; at x = 2 it is 9.')
        ], 'Thay x = 2, ta được 3 · 2 − 6 = 0. Vậy 2 là nghiệm của 3x − 6.', '3 · 2 − 6 = 0, so 2 is a root of 3x − 6.'),
        q('m7-no-root', 'explain', 'Đa thức x² + 1 có nghiệm nào?', 'What are the roots of x² + 1?', [
          ok('Không có nghiệm', 'It has no root'),
          o('x = −1', 'x = −1', 'Con tính (−1)² = −1. Thực ra (−1)² + 1 = 2, khác 0.', 'You took (−1)² as −1. In fact (−1)² + 1 = 2.'),
          o('x = 1 và x = −1', 'x = 1 and x = −1', 'Con nhầm với x² − 1. Với x² + 1, thay ±1 đều được 2.', 'You mixed it up with x² − 1. For x² + 1, ±1 both give 2.')
        ], 'x² ≥ 0 với mọi x, nên x² + 1 ≥ 1 > 0. Đa thức không có nghiệm.', 'x² ≥ 0, so x² + 1 ≥ 1: never 0. No root.')
      ] },
    { title: { vi: 'Phần 3 · Cộng, trừ đa thức một biến (Bài 26)', en: 'Part 3 · Adding and subtracting polynomials (Lesson 26)' },
      recap: [
        { vi: 'Khi cộng, trừ đa thức, con nhóm các hạng tử cùng số mũ rồi cộng, trừ hệ số. Trừ đa thức thì **đổi dấu mọi hạng tử** của đa thức bị trừ.', en: 'Group terms with the same power and add or subtract their coefficients. When subtracting, **change the sign of every term** being subtracted.' }
      ],
      items: [
        q('m7-add', 'compute', 'Cho P(x) = 2x² − 3x + 1 và Q(x) = −x² + 5x − 4. Tính P(x) + Q(x).', 'P(x) = 2x² − 3x + 1, Q(x) = −x² + 5x − 4. Find P(x) + Q(x).', [
          ok('x² + 2x − 3', 'x² + 2x − 3'),
          o('3x² − 8x + 5', '3x² − 8x + 5', 'Con làm phép trừ P(x) − Q(x). Đề hỏi tổng.', 'That is P(x) − Q(x). The question asks for the sum.'),
          o('x² + 8x − 3', 'x² + 8x − 3', 'Con cộng −3x với 5x thành 8x vì bỏ dấu. −3x + 5x = 2x.', 'You dropped the sign: −3x + 5x = 2x, not 8x.')
        ], '(2 − 1)x² + (−3 + 5)x + (1 − 4) = x² + 2x − 3.', '(2 − 1)x² + (−3 + 5)x + (1 − 4) = x² + 2x − 3.'),
        q('m7-sub', 'compute', 'Cho P(x) = 2x² − 3x + 1 và Q(x) = −x² + 5x − 4. Tính P(x) − Q(x).', 'P(x) = 2x² − 3x + 1, Q(x) = −x² + 5x − 4. Find P(x) − Q(x).', [
          ok('3x² − 8x + 5', '3x² − 8x + 5'),
          o('3x² + 2x − 3', '3x² + 2x − 3', 'Con chỉ đổi dấu hạng tử đầu của Q(x). Phải đổi dấu cả ba hạng tử.', 'You changed only the first sign of Q(x). Change all three.'),
          o('x² + 2x − 3', 'x² + 2x − 3', 'Con làm phép cộng. Đề hỏi hiệu P(x) − Q(x).', 'That is the sum. The question asks for the difference.'),
          o('3x² − 8x − 3', '3x² − 8x − 3', 'Con quên đổi dấu hạng tử cuối. 1 − (−4) = 5.', 'You forgot the last sign: 1 − (−4) = 5.')
        ], 'P(x) − Q(x) = 2x² − 3x + 1 + x² − 5x + 4 = 3x² − 8x + 5.', '2x² − 3x + 1 + x² − 5x + 4 = 3x² − 8x + 5.'),
        q('m7-find-r', 'compute', 'Tìm đa thức R(x), biết R(x) + (x² − 2x) = 3x² + x − 1.', 'Find R(x) if R(x) + (x² − 2x) = 3x² + x − 1.', [
          ok('2x² + 3x − 1', '2x² + 3x − 1'),
          o('4x² − x − 1', '4x² − x − 1', 'Con cộng thêm x² − 2x. Muốn tìm R(x) phải trừ đi.', 'You added x² − 2x. To find R(x), subtract it.'),
          o('2x² − x − 1', '2x² − x − 1', 'Con quên đổi dấu −2x khi trừ. x − (−2x) = 3x.', 'You forgot to change the sign of −2x: x − (−2x) = 3x.')
        ], 'R(x) = 3x² + x − 1 − (x² − 2x) = 3x² + x − 1 − x² + 2x = 2x² + 3x − 1.', 'R(x) = 3x² + x − 1 − x² + 2x = 2x² + 3x − 1.')
      ] },
    { title: { vi: 'Phần 4 · Nhân đa thức một biến (Bài 27)', en: 'Part 4 · Multiplying polynomials (Lesson 27)' },
      recap: [
        { vi: 'Với axᵐ · bxⁿ = (a · b)xᵐ⁺ⁿ, con nhân hệ số và **cộng** số mũ.', en: 'axᵐ · bxⁿ = (a · b)xᵐ⁺ⁿ: multiply the coefficients, **add** the powers.' },
        { vi: 'Khi nhân hai đa thức, con nhân mỗi hạng tử của đa thức này với từng hạng tử của đa thức kia, rồi cộng lại và thu gọn.', en: 'Multiply every term of one polynomial by every term of the other, then add and simplify.' }
      ],
      items: [
        q('m7-mono-mul', 'compute', '2x³ · (−3x²) = ?', '2x³ · (−3x²) = ?', [
          ok('−6x⁵', '−6x⁵'),
          o('−6x⁶', '−6x⁶', 'Con nhân hai số mũ (3 · 2). Khi nhân hai luỹ thừa cùng cơ số thì **cộng** số mũ.', 'You multiplied the powers. When multiplying, **add** the powers.'),
          o('−x⁵', '−x⁵', 'Con cộng hai hệ số 2 + (−3). Hệ số phải nhân với nhau, được 2 · (−3) = −6.', 'You added the coefficients. Multiply them: 2 · (−3) = −6.'),
          o('6x⁵', '6x⁵', 'Con quên dấu. Số dương nhân số âm ra số âm.', 'You lost the sign. Positive times negative is negative.')
        ], '2 · (−3) = −6 và x³ · x² = x⁵, nên kết quả là −6x⁵.', '2 · (−3) = −6 and x³ · x² = x⁵: −6x⁵.'),
        q('m7-distribute', 'compute', '−2x(x² − 3x + 1) = ?', '−2x(x² − 3x + 1) = ?', [
          ok('−2x³ + 6x² − 2x', '−2x³ + 6x² − 2x'),
          o('−2x³ − 6x² − 2x', '−2x³ − 6x² − 2x', 'Con sai dấu ở hạng tử giữa. (−2x) · (−3x) = +6x².', 'Sign slip in the middle: (−2x) · (−3x) = +6x².'),
          o('−2x³ − 3x + 1', '−2x³ − 3x + 1', 'Con chỉ nhân −2x với hạng tử đầu. Phải nhân với cả ba hạng tử.', 'You multiplied only the first term. Multiply all three.')
        ], '(−2x) · x² = −2x³, (−2x) · (−3x) = 6x², (−2x) · 1 = −2x.', '(−2x)x² = −2x³, (−2x)(−3x) = 6x², (−2x)(1) = −2x.'),
        q('m7-binomial', 'compute', '(x − 2)(x + 3) = ?', '(x − 2)(x + 3) = ?', [
          ok('x² + x − 6', 'x² + x − 6'),
          o('x² − 6', 'x² − 6', 'Con chỉ nhân đầu với đầu, cuối với cuối. Còn thiếu 3x và −2x.', 'You multiplied only first × first and last × last. 3x and −2x are missing.'),
          o('x² + 5x − 6', 'x² + 5x − 6', 'Con cộng 3x với 2x mà bỏ dấu trừ. 3x − 2x = x.', 'You dropped the minus: 3x − 2x = x.'),
          o('x² + x + 6', 'x² + x + 6', 'Con sai dấu ở hạng tử cuối. (−2) · 3 = −6.', 'Sign slip at the end: (−2) · 3 = −6.')
        ], 'x · x + x · 3 − 2 · x − 2 · 3 = x² + 3x − 2x − 6 = x² + x − 6.', 'x² + 3x − 2x − 6 = x² + x − 6.'),
        q('m7-area-expr', 'real-world', 'Hình chữ nhật có chiều dài 2x + 1 và chiều rộng x − 1 (x > 1). Biểu thức nào là diện tích?', 'A rectangle has length 2x + 1 and width x − 1 (x > 1). Which expression is its area?', [
          ok('2x² − x − 1', '2x² − x − 1'),
          o('2x² − 1', '2x² − 1', 'Con chỉ nhân đầu với đầu, cuối với cuối. Còn thiếu −2x và x.', 'You multiplied only first × first and last × last. −2x and x are missing.'),
          o('6x', '6x', 'Con tính chu vi 2(2x + 1 + x − 1) = 6x. Diện tích là dài nhân rộng.', 'That is the perimeter. Area is length times width.'),
          o('3x', '3x', 'Con cộng chiều dài với chiều rộng. Diện tích phải nhân.', 'You added length and width. Area needs multiplying.')
        ], '(2x + 1)(x − 1) = 2x² − 2x + x − 1 = 2x² − x − 1.', '(2x + 1)(x − 1) = 2x² − 2x + x − 1 = 2x² − x − 1.',
          { svg: figPoly, alt: { vi: 'Hình chữ nhật có chiều dài 2x + 1, chiều rộng x − 1.', en: 'A rectangle with length 2x + 1 and width x − 1.' } })
      ] },
    { title: { vi: 'Phần 5 · Chia đa thức một biến (Bài 28)', en: 'Part 5 · Dividing polynomials (Lesson 28)' },
      recap: [
        { vi: 'Với axᵐ : bxⁿ = (a : b)xᵐ⁻ⁿ (m ≥ n), con chia hệ số và **trừ** số mũ.', en: 'axᵐ : bxⁿ = (a : b)xᵐ⁻ⁿ (m ≥ n): divide the coefficients, **subtract** the powers.' },
        { vi: 'Chia A cho B được thương Q và dư R thì A = B · Q + R, bậc của R nhỏ hơn bậc của B. R = 0 thì A chia hết cho B.', en: 'Dividing A by B gives quotient Q and remainder R with A = B · Q + R, deg R < deg B. If R = 0, B divides A exactly.' }
      ],
      items: [
        q('m7-mono-div', 'compute', '12x⁵ : 4x² = ?', '12x⁵ : 4x² = ?', [
          ok('3x³', '3x³'),
          o('3x⁷', '3x⁷', 'Con cộng số mũ. Khi chia thì **trừ** số mũ, được 5 − 2 = 3.', 'You added the powers. When dividing, **subtract**: 5 − 2 = 3.'),
          o('8x³', '8x³', 'Con trừ hệ số 12 − 4. Hệ số phải chia, được 12 : 4 = 3.', 'You subtracted 12 − 4. Divide: 12 : 4 = 3.')
        ], '12 : 4 = 3 và x⁵ : x² = x³, nên kết quả là 3x³.', '12 : 4 = 3 and x⁵ : x² = x³: 3x³.'),
        q('m7-poly-div-mono', 'compute', '(6x⁴ − 9x³ + 3x²) : 3x² = ?', '(6x⁴ − 9x³ + 3x²) : 3x² = ?', [
          ok('2x² − 3x + 1', '2x² − 3x + 1'),
          o('2x² − 3x', '2x² − 3x', 'Con bỏ sót hạng tử cuối. 3x² : 3x² = 1, không phải 0.', 'You left out the last term: 3x² : 3x² = 1, not 0.'),
          o('2x² + 3x + 1', '2x² + 3x + 1', 'Con làm mất dấu trừ. −9x³ : 3x² = −3x.', 'You lost the minus: −9x³ : 3x² = −3x.')
        ], 'Chia từng hạng tử cho 3x², ta được 2x² − 3x + 1.', 'Divide each term by 3x²: 2x² − 3x + 1.'),
        q('m7-long-div', 'compute', 'Chia 2x² + 3x − 4 cho x + 2. Thương và dư là gì?', 'Divide 2x² + 3x − 4 by x + 2. What are the quotient and remainder?', [
          ok('2x − 1, dư −2', '2x − 1, r −2'),
          o('2x + 7, dư 10', '2x + 7, r 10', 'Con cộng thay vì trừ ở mỗi bước. Lấy 3x − 4x được −x, rồi −4 − (−2) = −2.', 'You added instead of subtracting at each step: 3x − 4x = −x, then −4 − (−2) = −2.'),
          o('2x − 1, dư 2', '2x − 1, r 2', 'Con sai dấu ở bước trừ cuối. −4 − (−2) = −2.', 'Sign slip in the last subtraction: −4 − (−2) = −2.'),
          o('2x − 1, dư 0', '2x − 1, r 0', 'Con dừng ở thương mà chưa tính dư. Thử lại thấy (x + 2)(2x − 1) = 2x² + 3x − 2, còn thiếu −2.', 'You stopped without the remainder. (x + 2)(2x − 1) = 2x² + 3x − 2, so −2 is left.')
        ], '2x² + 3x − 4 = (x + 2)(2x − 1) − 2. Thương là 2x − 1, dư là −2.', '2x² + 3x − 4 = (x + 2)(2x − 1) − 2.'),
        q('m7-divisible', 'compute', 'Tìm a để x² − 3x + a chia hết cho x − 1.', 'Find a so that x − 1 divides x² − 3x + a exactly.', [
          ok('a = 2', 'a = 2'),
          o('a = −2', 'a = −2', 'Phép chia dư a − 2. Con giải a − 2 = 0 bị sai dấu, đúng là a = 2.', 'The remainder is a − 2. Solving a − 2 = 0 gives a = 2, not −2.'),
          o('a = 0', 'a = 0', 'Con nghĩ hạng tử tự do bằng 0 thì chia hết. Thử lại thấy x² − 3x chia x − 1 còn dư −2.', 'A zero constant does not make it divide: x² − 3x by x − 1 leaves −2.')
        ], 'Chia x² − 3x + a cho x − 1 được thương x − 2, dư a − 2. Chia hết khi a − 2 = 0, tức là a = 2.', 'Quotient x − 2, remainder a − 2; it divides exactly when a = 2.')
      ] }
  ];

  var written = [
    { id: 'w1', points: 1,
      prompt: { vi: '**Bài 1** (1 điểm). Cho P(x) = 3x³ − 2x² + x − 5 và Q(x) = −3x³ + 4x² − 2.\na) Tính P(x) + Q(x).\nb) Tính giá trị của P(x) + Q(x) tại x = 2.', en: '**Problem 1** (1 point). P(x) = 3x³ − 2x² + x − 5 and Q(x) = −3x³ + 4x² − 2.\na) Find P(x) + Q(x).\nb) Evaluate P(x) + Q(x) at x = 2.' },
      solution: { vi: 'a) Nhóm các hạng tử cùng số mũ:\nP(x) + Q(x) = (3x³ − 3x³) + (−2x² + 4x²) + x + (−5 − 2)\n= 0 + 2x² + x − 7 = **2x² + x − 7**.\nb) Tại x = 2: 2 · 2² + 2 − 7 = 8 + 2 − 7 = **3**.\nTự chấm:\n• Đúng hết: a) ra 2x² + x − 7 và b) ra 3.\n• Đúng một phần: a) đúng nhưng b) tính sai; hoặc a) chỉ sai một hệ số hay một dấu, còn b) con tính đúng theo kết quả a) của mình.\n• Chưa đúng: không nhóm được các hạng tử cùng số mũ, hoặc sai từ hai chỗ trở lên.',
        en: 'a) Group like terms: (3x³ − 3x³) + (−2x² + 4x²) + x + (−5 − 2) = **2x² + x − 7**.\nb) At x = 2: 8 + 2 − 7 = **3**.\nSelf-marking:\n• All right: a) 2x² + x − 7 and b) 3.\n• Partly right: a) right but b) wrong; or a) has one wrong coefficient or sign but b) is worked correctly from your own a).\n• Not yet right: like terms not grouped, or two or more mistakes.' } },
    { id: 'w2', points: 1,
      prompt: { vi: '**Bài 2** (1 điểm). Thực hiện phép nhân (x + 3)(2x² − x + 1).', en: '**Problem 2** (1 point). Multiply (x + 3)(2x² − x + 1).' },
      solution: { vi: 'Nhân x với từng hạng tử: x · (2x² − x + 1) = 2x³ − x² + x.\nNhân 3 với từng hạng tử: 3 · (2x² − x + 1) = 6x² − 3x + 3.\nCộng lại và thu gọn:\n2x³ + (−x² + 6x²) + (x − 3x) + 3 = **2x³ + 5x² − 2x + 3**.\nThử lại với x = 1: vế trái (1 + 3)(2 − 1 + 1) = 8, vế phải 2 + 5 − 2 + 3 = 8. Đúng.\nTự chấm:\n• Đúng hết: ra 2x³ + 5x² − 2x + 3.\n• Đúng một phần: nhân đủ sáu tích nhưng thu gọn sai một hệ số hay một dấu.\n• Chưa đúng: thiếu tích (ví dụ chỉ nhân x với 2x² và 3 với 1), hoặc sai từ hai chỗ trở lên.',
        en: 'x(2x² − x + 1) = 2x³ − x² + x; 3(2x² − x + 1) = 6x² − 3x + 3. Add and simplify: **2x³ + 5x² − 2x + 3**. Check at x = 1: 4 · 2 = 8 and 2 + 5 − 2 + 3 = 8.\nSelf-marking:\n• All right: 2x³ + 5x² − 2x + 3.\n• Partly right: all six products made, but one coefficient or sign wrong when simplifying.\n• Not yet right: products missing, or two or more mistakes.' } },
    { id: 'w3', points: 1,
      prompt: { vi: '**Bài 3** (1 điểm). Một hình chữ nhật có diện tích (2x² + 7x + 3) cm² và chiều rộng (x + 3) cm.\na) Tìm biểu thức biểu thị chiều dài.\nb) Tính chiều dài khi x = 4.', en: '**Problem 3** (1 point). A rectangle has area (2x² + 7x + 3) cm² and width (x + 3) cm.\na) Find an expression for its length.\nb) Find the length when x = 4.' },
      solution: { vi: 'a) Chiều dài = diện tích : chiều rộng. Chia 2x² + 7x + 3 cho x + 3:\n• 2x² : x = 2x; 2x · (x + 3) = 2x² + 6x; lấy 2x² + 7x + 3 trừ đi 2x² + 6x, còn x + 3.\n• x : x = 1; 1 · (x + 3) = x + 3; trừ đi được dư 0.\nVậy chiều dài là **2x + 1** (cm).\nThử lại: (x + 3)(2x + 1) = 2x² + x + 6x + 3 = 2x² + 7x + 3. Đúng.\nb) Khi x = 4, chiều dài là 2 · 4 + 1 = **9** (cm).\nTự chấm:\n• Đúng hết: a) ra 2x + 1 và b) ra 9 cm.\n• Đúng một phần: a) đúng nhưng b) sai; hoặc đặt đúng phép chia, làm đúng bước đầu nhưng sai ở bước sau.\n• Chưa đúng: không nhận ra phải chia diện tích cho chiều rộng, hoặc nhân thay vì chia.',
        en: 'a) Length = area ÷ width. 2x² : x = 2x, 2x(x + 3) = 2x² + 6x, leaving x + 3; x : x = 1, leaving 0. Length = **2x + 1** cm. Check: (x + 3)(2x + 1) = 2x² + 7x + 3.\nb) At x = 4: 2 · 4 + 1 = **9** cm.\nSelf-marking:\n• All right: a) 2x + 1 and b) 9 cm.\n• Partly right: a) right but b) wrong; or the division is set up and the first step is right but a later step is wrong.\n• Not yet right: you did not divide area by width, or multiplied instead.' } }
  ];

  KL.mockExams.register({
    id: 'toan7-t2', course: 'toan7', grade: 7, month: 2, minutes: 45,
    title: { vi: 'Thi thử tháng 2 · Toán 7', en: 'February practice test · Grade 7 maths' },
    scope: { vi: 'Chương VII · Biểu thức đại số và đa thức một biến (Bài 24–28)', en: 'Chapter VII · Algebraic expressions and polynomials in one variable (Lessons 24–28)' },
    intro: [{ vi: 'Mỗi phần có mục **Ôn nhanh**, con mở ra xem nếu cần. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải để tự chấm.', en: 'Each part has a **Quick recap** you can open. Do the written problems on paper and mark them after submitting.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
