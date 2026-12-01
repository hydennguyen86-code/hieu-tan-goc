/* Đề ôn học kỳ 1 · Toán 7 (Kết nối tri thức, tập 1). Câu hỏi viết riêng cho đề, vì app mới có bài học của chương III.
 * Mỗi phần có "Ôn nhanh" (quy tắc cần nhớ). Mọi phương án sai bắt đúng một lỗi hay gặp; lời giải ghi từng bước.
 * Dạng dữ liệu: KL.semesterExams.math7 = { id, grade, title, intro[], groups[{ title, recap[], optional?, items[{ lesson?, question }] }], written[] }.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, pVi, pEn, options, eVi, eEn) {
    return { id: id, type: 'mcq', kind: kind, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
  }

  var groups = [
    { title: { vi: 'Phần 1 · Số hữu tỉ (Chương I)', en: 'Part 1 · Rational numbers (Chapter I)' },
      recap: [
        { vi: 'Khi cộng, trừ phân số, con **quy đồng mẫu trước**, rồi cộng hoặc trừ tử số. Đừng cộng tử với tử, mẫu với mẫu.', en: 'Adding or subtracting fractions: **use a common denominator first**, then combine numerators.' },
        { vi: 'Lũy thừa cùng cơ số: aᵐ · aⁿ = aᵐ⁺ⁿ; aᵐ : aⁿ = aᵐ⁻ⁿ (a ≠ 0, m ≥ n); (aᵐ)ⁿ = aᵐ·ⁿ.', en: 'Same base: aᵐ · aⁿ = aᵐ⁺ⁿ; aᵐ : aⁿ = aᵐ⁻ⁿ (a ≠ 0, m ≥ n); (aᵐ)ⁿ = aᵐ·ⁿ.' },
        { vi: 'Số âm nâng lên mũ **chẵn** thì ra số dương, mũ **lẻ** thì ra số âm. Ví dụ (−2)² = 4, (−2)³ = −8.', en: 'A negative number to an **even** power is positive, to an **odd** power is negative.' },
        { vi: 'Khi **chuyển vế phải đổi dấu**, tức là x − a = b thì x = b + a. Làm xong con luôn thử lại.', en: '**Moving a term across the equals sign flips its sign**. Always check your answer.' },
        { vi: 'Thứ tự tính là ngoặc → lũy thừa → nhân, chia → cộng, trừ (từ trái sang phải).', en: 'Order: brackets → powers → multiply/divide → add/subtract (left to right).' }
      ],
      items: [
        q('m1-compare', 'explain', 'So sánh −3/4 và −4/5.', 'Compare −3/4 and −4/5.', [
          o('−3/4 > −4/5', '−3/4 > −4/5', 'Đúng.', 'Correct.', true),
          o('−3/4 < −4/5, vì 3/4 < 4/5', '−3/4 < −4/5, because 3/4 < 4/5', 'Con so như với số dương. Với số âm thì ngược lại, số nào xa 0 hơn thì nhỏ hơn.', 'That is how positive numbers compare. For negatives it flips: further from 0 means smaller.'),
          o('−3/4 = −4/5, vì đều thiếu 1 phần', '−3/4 = −4/5, both are "one part short"', 'Thiếu 1/4 và thiếu 1/5 là hai lượng khác nhau. Quy đồng thì được −15/20 và −16/20, hai số này khác nhau.', 'One quarter short and one fifth short are different amounts: −15/20 vs −16/20.'),
          o('Không so sánh được vì khác mẫu', 'Cannot compare: different denominators', 'Khác mẫu vẫn so sánh được, bằng cách quy đồng mẫu hoặc đổi ra số thập phân.', 'Different denominators can still be compared: use a common denominator or decimals.')
        ], 'Quy đồng mẫu 20 thì −3/4 = −15/20 và −4/5 = −16/20. Vì −15 > −16 nên −3/4 > −4/5. Con kiểm tra bằng số thập phân: −0,75 nằm gần 0 hơn −0,8 trên trục số.',
           'Common denominator 20: −3/4 = −15/20 and −4/5 = −16/20. Since −15 > −16, −3/4 > −4/5. Check: −0.75 is closer to 0 than −0.8.'),
        q('m1-add', 'compute', 'Tính −2/3 + 5/6.', 'Work out −2/3 + 5/6.', [
          o('1/6', '1/6', 'Đúng.', 'Correct.', true),
          o('3/9', '3/9', 'Con đã cộng tử với tử (−2 + 5), mẫu với mẫu (3 + 6). Phải quy đồng mẫu trước.', 'You added tops and bottoms separately. Find a common denominator first.'),
          o('−1/6', '−1/6', 'Con sai dấu rồi. Trong −4/6 + 5/6, phần dương lớn hơn nên kết quả dương.', 'Sign slip: in −4/6 + 5/6 the positive part is bigger, so the answer is positive.'),
          o('3/2', '3/2', 'Con đã bỏ dấu trừ. 2/3 + 5/6 mới bằng 3/2.', 'You dropped the minus sign: 2/3 + 5/6 is 3/2.')
        ], 'Mẫu chung là 6 nên −2/3 = −4/6. Vậy −4/6 + 5/6 = 1/6.', 'Common denominator 6: −2/3 = −4/6, so −4/6 + 5/6 = 1/6.'),
        q('m1-power', 'compute', 'Tính (−2)³ · (−2)².', 'Work out (−2)³ · (−2)².', [
          o('(−2)⁵ = −32', '(−2)⁵ = −32', 'Đúng.', 'Correct.', true),
          o('(−2)⁶ = 64', '(−2)⁶ = 64', 'Nhân hai lũy thừa cùng cơ số thì **cộng** số mũ (3 + 2), không nhân số mũ.', 'Multiplying powers with the same base **adds** the exponents, it does not multiply them.'),
          o('4⁵ = 1024', '4⁵ = 1024', 'Cơ số giữ nguyên là −2, không nhân hai cơ số với nhau.', 'The base stays −2; you do not multiply the bases.'),
          o('(−2)⁵ = 32', '(−2)⁵ = 32', 'Số mũ 5 là số lẻ nên kết quả mang dấu âm.', 'The exponent 5 is odd, so the result is negative.')
        ], 'Giữ cơ số, cộng số mũ: (−2)³ · (−2)² = (−2)³⁺² = (−2)⁵. Số mũ lẻ nên kết quả âm: −32. Thử lại: (−8) · 4 = −32.',
           'Keep the base, add the exponents: (−2)⁵. Odd exponent, so negative: −32. Check: (−8) · 4 = −32.'),
        q('m1-divide', 'compute', 'Viết 3⁸ : 3² dưới dạng một lũy thừa của 3.', 'Write 3⁸ : 3² as a single power of 3.', [
          o('3⁶', '3⁶', 'Đúng.', 'Correct.', true),
          o('3⁴', '3⁴', 'Chia hai lũy thừa cùng cơ số thì **trừ** số mũ (8 − 2), không chia số mũ.', 'Dividing powers with the same base **subtracts** the exponents.'),
          o('1⁶', '1⁶', 'Cơ số giữ nguyên là 3, không chia hai cơ số cho nhau.', 'The base stays 3; you do not divide the bases.'),
          o('3¹⁰', '3¹⁰', 'Cộng số mũ là quy tắc của phép **nhân**, không phải phép chia.', 'Adding exponents is the rule for **multiplying**, not dividing.')
        ], 'Giữ cơ số, trừ số mũ: 3⁸ : 3² = 3⁸⁻² = 3⁶ (= 729). Vì sao vậy? 3⁸ có 8 thừa số 3, chia cho 3² là bớt đi 2 thừa số nên còn 6 thừa số.',
           'Keep the base, subtract exponents: 3⁶. Why: 3⁸ is eight factors of 3; dividing by 3² removes two of them.'),
        q('m1-solve', 'compute', 'Tìm x, biết x − 2/5 = −1/2.', 'Find x if x − 2/5 = −1/2.', [
          o('x = −1/10', 'x = −1/10', 'Đúng.', 'Correct.', true),
          o('x = −9/10', 'x = −9/10', 'Con chuyển −2/5 sang vế phải mà không đổi dấu. Chuyển vế thì −2/5 thành +2/5.', 'You moved −2/5 across without flipping its sign; it becomes +2/5.'),
          o('x = 1/10', 'x = 1/10', 'Con sai dấu khi cộng. −5/10 + 4/10 = −1/10, vì phần âm lớn hơn.', 'Sign slip: −5/10 + 4/10 = −1/10 because the negative part is larger.'),
          o('x = 9/10', 'x = 9/10', 'Con đã bỏ dấu trừ của −1/2. Con thử lại sẽ thấy 9/10 − 2/5 = 1/2, không phải −1/2.', 'You lost the minus on −1/2. Check: 9/10 − 2/5 = 1/2, not −1/2.')
        ], 'x = −1/2 + 2/5 = −5/10 + 4/10 = −1/10. Thử lại: −1/10 − 4/10 = −5/10 = −1/2. Đúng.',
           'x = −1/2 + 2/5 = −5/10 + 4/10 = −1/10. Check: −1/10 − 4/10 = −1/2.'),
        q('m1-sugar', 'real-world', 'Mẹ có 2½ kg đường. Mẹ dùng 3/4 kg làm bánh flan và 1/2 kg pha nước chanh. Mẹ còn lại bao nhiêu ki-lô-gam đường?',
          'Mum has 2½ kg of sugar. She uses 3/4 kg for flan and 1/2 kg for lemonade. How much sugar is left?', [
          o('5/4 kg', '5/4 kg', 'Đúng.', 'Correct.', true),
          o('7/4 kg', '7/4 kg', 'Con mới trừ phần làm bánh, quên trừ 1/2 kg pha nước chanh.', 'You only took away the flan sugar and forgot the 1/2 kg for lemonade.'),
          o('9/4 kg', '9/4 kg', 'Cả hai lần dùng đường đều phải trừ, tức là 5/2 − 3/4 − 1/2. Con đã cộng 1/2 vào thay vì trừ.', 'Both uses must be subtracted; you added the 1/2 instead.'),
          o('15/4 kg', '15/4 kg', 'Đường đã dùng thì phải bớt đi. Con đã cộng cả hai lượng vào.', 'Sugar that was used must be taken away; you added both amounts.')
        ], 'Đổi 2½ = 5/2 = 10/4 và 1/2 = 2/4. Còn lại 10/4 − 3/4 − 2/4 = 5/4 kg = 1,25 kg. Con kiểm tra xem có hợp lí không: mẹ dùng chưa tới 1,5 kg trong 2,5 kg, nên còn khoảng 1 kg là hợp lí.',
           '2½ = 10/4 and 1/2 = 2/4. Left: 10/4 − 3/4 − 2/4 = 5/4 kg = 1.25 kg. Sense check: about 1 kg of 2.5 kg remains.')
      ] },

    { title: { vi: 'Phần 2 · Số thực (Chương II)', en: 'Part 2 · Real numbers (Chapter II)' },
      recap: [
        { vi: 'Phân số tối giản có mẫu dương mà mẫu **không có ước nguyên tố nào khác 2 và 5** thì viết được thành số thập phân hữu hạn. Nếu mẫu có ước nguyên tố khác 2 và 5 thì viết thành số thập phân vô hạn tuần hoàn (vẫn là số hữu tỉ).', en: 'A fraction in lowest terms whose positive denominator has **no prime factor other than 2 and 5** is a terminating decimal; otherwise it is a repeating decimal (still rational).' },
        { vi: 'Số vô tỉ là số thập phân vô hạn **không** tuần hoàn, như √2, π. Số hữu tỉ và số vô tỉ gọi chung là số thực.', en: 'Irrational: an infinite decimal that does **not** repeat, like √2 or π. Rationals and irrationals together are the real numbers.' },
        { vi: '**Căn bậc hai số học** của số a không âm, kí hiệu √a, là số x **không âm** sao cho x² = a. Ví dụ √49 = 7, không phải −7.', en: 'The **arithmetic square root** of a ≥ 0, written √a, is the **non-negative** x with x² = a: √49 = 7, not −7.' },
        { vi: '|x| là khoảng cách từ x đến 0 nên |x| ≥ 0. Nếu |x| = a với a > 0 thì x = a hoặc x = −a.', en: '|x| is the distance from x to 0, so |x| ≥ 0. If |x| = a with a > 0, then x = a or x = −a.' }
      ],
      items: [
        q('r2-terminate', 'explain', 'Phân số nào viết được thành số thập phân hữu hạn?', 'Which fraction is a terminating decimal?', [
          o('3/8', '3/8', 'Đúng.', 'Correct.', true),
          o('1/6', '1/6', 'Mẫu chẵn chưa đủ. 6 = 2 · 3 có thừa số 3, nên 1/6 = 0,1(6) là số thập phân vô hạn tuần hoàn.', 'An even denominator is not enough: 6 = 2 · 3 has a factor 3, so 1/6 = 0.1(6) repeats.'),
          o('2/15', '2/15', '15 = 3 · 5 có thừa số 3, nên 2/15 = 0,1(3) là vô hạn tuần hoàn.', '15 = 3 · 5 has a factor 3, so 2/15 = 0.1(3) repeats.'),
          o('5/12', '5/12', '12 = 2² · 3 có thừa số 3, nên 5/12 = 0,41(6) là vô hạn tuần hoàn.', '12 = 2² · 3 has a factor 3, so 5/12 = 0.41(6) repeats.')
        ], '3/8 đã tối giản và 8 = 2³ chỉ có thừa số 2, nên 3/8 = 0,375. Ba phân số còn lại có mẫu chứa thừa số 3, chia mãi không hết.',
           '3/8 is in lowest terms and 8 = 2³, so 3/8 = 0.375. The others have a factor 3 in the denominator, so the division never ends.'),
        q('r2-sqrt', 'explain', 'Khẳng định nào đúng?', 'Which statement is true?', [
          o('√49 = 7', '√49 = 7', 'Đúng.', 'Correct.', true),
          o('√49 = −7', '√49 = −7', '(−7)² cũng bằng 49, nhưng √49 là **căn bậc hai số học** nên phải không âm, vì vậy √49 = 7.', '(−7)² is 49 too, but √ means the **non-negative** root, so √49 = 7.'),
          o('√49 = 24,5', '√49 = 24.5', 'Căn bậc hai không phải là chia đôi. Ta cần tìm số mà nhân với chính nó thì ra 49.', 'A square root is not halving. Look for the number that times itself gives 49.'),
          o('√(−49) = −7', '√(−49) = −7', '(−7)² = 49 chứ không bằng −49. Số âm không có căn bậc hai số học.', '(−7)² is 49, not −49. A negative number has no square root.')
        ], 'Vì 7 ≥ 0 và 7² = 49 nên √49 = 7. Không có số nào bình phương lên ra số âm, nên √(−49) không xác định.',
           '7 ≥ 0 and 7² = 49, so √49 = 7. No number squared is negative, so √(−49) is undefined.'),
        q('r2-irrational', 'explain', 'Số nào là số vô tỉ?', 'Which number is irrational?', [
          o('√2', '√2', 'Đúng.', 'Correct.', true),
          o('√9', '√9', '√9 = 3 là số nguyên, nên là số hữu tỉ.', '√9 = 3 is a whole number, so it is rational.'),
          o('0,(12)', '0.(12)', 'Số thập phân vô hạn **tuần hoàn** là số hữu tỉ, ví dụ 0,(12) = 12/99 = 4/33.', 'A **repeating** decimal is rational: 0.(12) = 12/99 = 4/33.'),
          o('−22/7', '−22/7', 'Đây là một phân số nên là số hữu tỉ. Nó chỉ gần bằng −π thôi.', 'It is a fraction, so it is rational. It is only close to −π.')
        ], 'Số vô tỉ là số thập phân vô hạn không tuần hoàn. √2 = 1,41421356… không lặp lại, nên √2 là số vô tỉ. Số nào viết được thành phân số a/b (a, b nguyên, b ≠ 0) thì là số hữu tỉ.',
           'Irrational numbers are non-repeating infinite decimals. √2 = 1.41421356… never repeats. Anything written as a fraction is rational.'),
        q('r2-abs', 'explain', 'Tìm x, biết |x| = 5.', 'Find x if |x| = 5.', [
          o('x = 5 hoặc x = −5', 'x = 5 or x = −5', 'Đúng.', 'Correct.', true),
          o('Chỉ có x = 5', 'Only x = 5', '|x| luôn không âm, nhưng x thì có thể âm: |−5| = 5.', '|x| is never negative, but x can be: |−5| = 5.'),
          o('Chỉ có x = −5', 'Only x = −5', '|5| = 5 cũng đúng, nên con bỏ sót x = 5.', '|5| = 5 as well, so you missed x = 5.'),
          o('Không có giá trị nào', 'No value works', 'Có hai số cách 0 đúng 5 đơn vị: 5 và −5.', 'Two numbers are exactly 5 away from 0: 5 and −5.')
        ], '|x| là khoảng cách từ x đến 0 trên trục số. Hai điểm cách 0 đúng 5 đơn vị là 5 và −5, nên x = 5 hoặc x = −5.',
           '|x| is the distance from x to 0. The two points 5 away from 0 are 5 and −5.'),
        q('r2-garden', 'real-world', 'Một mảnh vườn hình vuông có diện tích 2 m². Cạnh mảnh vườn dài bao nhiêu?', 'A square garden has an area of 2 m². How long is each side?', [
          o('√2 m ≈ 1,41 m', '√2 m ≈ 1.41 m', 'Đúng.', 'Correct.', true),
          o('1 m, vì 2 : 2 = 1', '1 m, because 2 : 2 = 1', 'Diện tích hình vuông là cạnh **nhân** cạnh: 1 · 1 = 1 m², chưa đủ 2 m².', 'Area is side **times** side: 1 · 1 = 1 m², not 2 m².'),
          o('1,5 m, vì 1,5 · 1,5 = 2', '1.5 m, since 1.5 · 1.5 = 2', 'Thử lại: 1,5 · 1,5 = 2,25, lớn hơn 2. Cạnh phải ngắn hơn 1,5 m.', 'Check: 1.5 · 1.5 = 2.25, more than 2. The side is shorter.'),
          o('4 m, vì 2² = 4', '4 m, because 2² = 4', 'Đề cho diện tích và cần tìm cạnh, nên phải lấy căn bậc hai chứ không bình phương.', 'You are given the area and need the side: take the square root, not the square.')
        ], 'Gọi cạnh là a thì a · a = 2, nên a = √2 ≈ 1,41 m. Kiểm tra: 1,41 · 1,41 ≈ 1,99, gần bằng 2.',
           'The side a satisfies a · a = 2, so a = √2 ≈ 1.41 m. Check: 1.41 · 1.41 ≈ 1.99.'),
        q('r2-order', 'compute', 'Sắp xếp các số −1,5; √3; 0; −√2 theo thứ tự tăng dần.', 'Order −1.5, √3, 0, −√2 from smallest to largest.', [
          o('−1,5 < −√2 < 0 < √3', '−1.5 < −√2 < 0 < √3', 'Đúng.', 'Correct.', true),
          o('−√2 < −1,5 < 0 < √3', '−√2 < −1.5 < 0 < √3', '√2 ≈ 1,41 nhỏ hơn 1,5, nên −√2 nằm gần 0 hơn −1,5, tức là −√2 lớn hơn.', '√2 ≈ 1.41 < 1.5, so −√2 is closer to 0 and therefore larger than −1.5.'),
          o('0 < −1,5 < −√2 < √3', '0 < −1.5 < −√2 < √3', 'Số âm luôn nhỏ hơn 0, nên 0 không thể đứng đầu.', 'Negative numbers are always less than 0, so 0 cannot come first.'),
          o('−1,5 < 0 < −√2 < √3', '−1.5 < 0 < −√2 < √3', '−√2 là số âm nên phải nhỏ hơn 0.', '−√2 is negative, so it must be less than 0.')
        ], 'Ước lượng: √2 ≈ 1,41 và √3 ≈ 1,73. Trên trục số: −1,5 < −1,41 < 0 < 1,73.',
           'Estimate √2 ≈ 1.41 and √3 ≈ 1.73. On the number line: −1.5 < −1.41 < 0 < 1.73.')
      ] },

    { title: { vi: 'Phần 3 · Góc và đường thẳng song song (Chương III)', en: 'Part 3 · Angles and parallel lines (Chapter III)' },
      recap: [
        { vi: 'Hai góc **kề bù** có tổng 180°. Hai góc **đối đỉnh** thì bằng nhau.', en: '**Supplementary adjacent** angles add to 180°. **Vertical** angles are equal.' },
        { vi: 'Tia phân giác chia một góc thành hai góc bằng nhau, mỗi góc bằng **một nửa** góc ban đầu.', en: 'An angle bisector splits an angle into two equal halves.' },
        { vi: 'Nếu a // b và có một đường thẳng cắt cả hai, thì góc so le trong bằng nhau, góc đồng vị bằng nhau, và hai góc trong cùng phía **bù nhau** (tổng 180°).', en: 'If a ∥ b and a line crosses them: alternate interior angles are equal, corresponding angles are equal, co-interior angles add to 180°.' },
        { vi: 'Theo tiên đề Euclid, qua một điểm ở ngoài một đường thẳng chỉ có **một** đường thẳng song song với nó.', en: "Euclid's axiom: through a point not on a line there is exactly **one** parallel line." },
        { vi: 'Định lí có dạng "Nếu (giả thiết) thì (kết luận)". **Câu đảo chưa chắc đúng**, nên con phải kiểm tra.', en: 'A theorem says "If (hypothesis) then (conclusion)". **Its converse is not automatically true.**' }
      ],
      items: [
        q('g3-supp', 'compute', 'Hai góc kề bù, một góc bằng 65°. Góc còn lại bằng bao nhiêu?', 'Two adjacent supplementary angles: one is 65°. What is the other?', [
          o('115°', '115°', 'Đúng.', 'Correct.', true, null),
          o('25°', '25°', '25° chỉ đúng khi hai góc **phụ nhau** (tổng 90°). Hai góc kề bù thì tổng là 180°.', '25° would be for **complementary** angles (90°). Supplementary means 180°.'),
          o('65°', '65°', 'Bằng nhau là tính chất của hai góc **đối đỉnh**, không phải kề bù.', 'Being equal is the property of **vertical** angles, not supplementary ones.'),
          o('295°', '295°', '360° là cả vòng quanh một điểm. Hai góc kề bù chỉ ghép thành một đường thẳng, tức 180°.', '360° is a full turn. Two supplementary angles make a straight line: 180°.')
        ], '180° − 65° = 115°. Hai góc kề bù ghép lại thành một góc bẹt (đường thẳng), nên tổng là 180°.', '180° − 65° = 115°: together they make a straight angle.'),
        q('g3-cross', 'explain', 'Hai đường thẳng cắt nhau tạo thành bốn góc. Một góc bằng 40°. Ba góc còn lại bằng bao nhiêu?', 'Two lines cross making four angles. One is 40°. What are the other three?', [
          o('40°, 140°, 140°', '40°, 140°, 140°', 'Đúng.', 'Correct.', true),
          o('140°, 140°, 140°', '140°, 140°, 140°', 'Góc đối đỉnh với góc 40° cũng bằng 40°, không phải 140°.', 'The angle vertically opposite 40° is also 40°.'),
          o('40°, 40°, 40°', '40°, 40°, 40°', 'Bốn góc 40° chỉ cộng được 160°. Bốn góc quanh một điểm phải đủ 360°.', 'Four 40° angles make only 160°; angles around a point total 360°.'),
          o('50°, 50°, 130°', '50°, 50°, 130°', '50° là góc phụ với 40°. Ở đây hai góc cạnh nhau là kề bù (tổng 180°).', '50° is the complement of 40°; neighbouring angles here are supplementary (180°).')
        ], 'Góc đối đỉnh với góc 40° bằng 40°. Hai góc kề với nó đều kề bù với nó, nên mỗi góc bằng 180° − 40° = 140°. Kiểm tra: 40 + 140 + 40 + 140 = 360.',
           'The opposite angle is 40°; each neighbour is 180° − 40° = 140°. Check: total 360°.'),
        q('g3-bisector', 'compute', 'Góc xOy = 80°. Tia Ot là tia phân giác của góc xOy. Góc xOt bằng bao nhiêu?', 'Angle xOy = 80° and Ot bisects it. What is angle xOt?', [
          o('40°', '40°', 'Đúng.', 'Correct.', true),
          o('80°', '80°', '80° là cả góc xOy. Tia phân giác chia góc ra hai phần bằng nhau.', '80° is the whole angle; the bisector splits it into two equal parts.'),
          o('160°', '160°', 'Tia phân giác chia đôi góc chứ không nhân đôi.', 'A bisector halves the angle, it does not double it.'),
          o('20°', '20°', 'Con đã chia làm bốn. Tia phân giác chỉ chia làm hai phần.', 'You split it into four; a bisector makes two parts.')
        ], 'Tia phân giác tạo hai góc bằng nhau: xOt = tOy = 80° : 2 = 40°.', 'The bisector makes two equal angles: 80° : 2 = 40°.'),
        q('g3-parallel', 'what-if', 'Hai đường thẳng a // b. Đường thẳng c cắt a tại A và cắt b tại B, tạo một góc so le trong bằng 70°. Hai góc **trong cùng phía** ở A và B có số đo là bao nhiêu?',
          'Lines a ∥ b. Line c meets a at A and b at B, making an alternate interior angle of 70°. What is the sum of the two **co-interior** angles, and what is each one?', [
          o('70° và 110°, tổng 180°', '70° and 110°, total 180°', 'Đúng.', 'Correct.', true),
          o('70° và 70°, vì bằng nhau', '70° and 70°, equal', 'Cặp bằng nhau là cặp **so le trong** hoặc **đồng vị**. Cặp trong cùng phía thì bù nhau.', '**Alternate** or **corresponding** angles are equal; co-interior angles are supplementary.'),
          o('70° và 20°, tổng 90°', '70° and 20°, total 90°', 'Tổng 90° là phụ nhau. Hai góc trong cùng phía của hai đường song song có tổng 180°.', '90° means complementary; co-interior angles between parallels total 180°.'),
          o('Chưa biết, cần đo thêm', 'Unknown, must measure', 'Vì a // b nên tính được ngay từ góc 70°, không cần đo.', 'Because a ∥ b, they follow from the 70° angle without measuring.')
        ], 'Vì a // b nên hai góc so le trong bằng nhau, nên góc so le trong ở B cũng bằng 70°. Góc ở B nằm cùng phía với góc 70° ở A thì kề bù với góc 70° ở B, nên bằng 180° − 70° = 110°. Vậy cặp góc trong cùng phía là 70° và 110°, tổng 180°.',
           'The neighbour of the 70° angle is 110°; the co-interior pair is 70° and 110°, total 180°. Only true because a ∥ b.'),
        q('g3-euclid', 'explain', 'Qua điểm M nằm ngoài đường thẳng a, vẽ được bao nhiêu đường thẳng song song với a?', 'Through a point M not on line a, how many lines parallel to a can be drawn?', [
          o('Đúng một đường thẳng', 'Exactly one line', 'Đúng.', 'Correct.', true),
          o('Vô số đường thẳng', 'Infinitely many lines', 'Qua M có vô số đường thẳng, nhưng chỉ một đường không bao giờ cắt a. Các đường khác nghiêng đi sẽ cắt a.', 'Many lines pass through M, but only one never meets a; any tilt makes it cross a.'),
          o('Hai đường, mỗi bên một đường', 'Two, one on each side', 'Hai "bên" của M thực ra cùng nằm trên một đường thẳng duy nhất.', 'The two "sides" through M lie on one and the same line.'),
          o('Không vẽ được đường nào', 'None can be drawn', 'Luôn vẽ được, ví dụ bằng thước và êke dời song song.', 'One can always be drawn, for example with a set square.')
        ], 'Đây là tiên đề Euclid. Qua một điểm ở ngoài một đường thẳng chỉ có một đường thẳng song song với đường thẳng đó.', "This is Euclid's axiom: exactly one parallel through a point not on the line."),
        q('g3-converse', 'find-error', 'Định lí: "Hai góc đối đỉnh thì bằng nhau." Câu đảo "Hai góc bằng nhau thì đối đỉnh" có đúng không?', 'Theorem: "Vertical angles are equal." Is the converse "Equal angles are vertical" true?', [
          o('Sai, có góc bằng nhau mà không đối đỉnh', 'False: some equal angles are not vertical', 'Đúng.', 'Correct.', true),
          o('Đúng, vì định lí đúng thì câu đảo cũng đúng', 'True: if a theorem holds, so does its converse', 'Câu đảo chưa chắc đúng. Phải kiểm tra riêng, chỉ cần một ví dụ sai là đủ bác bỏ.', 'A converse must be checked separately; one counterexample disproves it.'),
          o('Đúng, nếu hai góc đó cùng chung một đỉnh', 'True, if the two angles share a vertex', 'Hai góc chung đỉnh vẫn có thể bằng nhau mà không đối đỉnh, ví dụ hai nửa của một góc vuông.', 'Equal angles at the same vertex need not be vertical, e.g. the two halves of a right angle.'),
          o('Chỉ đúng khi hai góc là góc vuông', 'Only true for right angles', 'Hai góc vuông ở hai góc của quyển vở bằng nhau nhưng không đối đỉnh.', 'Two right angles at two corners of a notebook are equal but not vertical.')
        ], 'Ví dụ, hai góc ở hai góc bàn đều bằng 90° nhưng không đối đỉnh, nên câu đảo sai. Ở định lí này, giả thiết là hai góc đối đỉnh, còn kết luận là hai góc bằng nhau.',
           'Counterexample: two 90° corners of a desk are equal but not vertical. Hypothesis: vertical angles; conclusion: equal.')
      ] },

    { title: { vi: 'Phần 4 · Tam giác bằng nhau (Chương IV)', en: 'Part 4 · Congruent triangles (Chapter IV)' },
      recap: [
        { vi: 'Tổng ba góc của một tam giác bằng **180°**. Trong tam giác vuông, hai góc nhọn **phụ nhau** (tổng 90°).', en: 'The angles of a triangle add to **180°**. In a right triangle the two acute angles add to 90°.' },
        { vi: 'Khi viết ΔABC = ΔDEF, các đỉnh phải **viết đúng thứ tự** tương ứng A↔D, B↔E, C↔F, nên AB = DE, BC = EF, AC = DF, ∠A = ∠D…', en: 'ΔABC = ΔDEF: vertices **in matching order** A↔D, B↔E, C↔F, so AB = DE, BC = EF, AC = DF, ∠A = ∠D…' },
        { vi: 'Có ba trường hợp bằng nhau của tam giác. Trường hợp c.c.c là ba cạnh bằng nhau. Trường hợp c.g.c cần góc **xen giữa** hai cạnh. Trường hợp g.c.g cần cạnh **xen giữa** hai góc. Hai cạnh và một góc không xen giữa thì **chưa đủ**. Riêng với tam giác vuông, chỉ cần cạnh huyền và một cạnh góc vuông bằng nhau, hoặc cạnh huyền và một góc nhọn bằng nhau.', en: 'Three tests: SSS; SAS (the angle **between** the sides); ASA (the side **between** the angles). Two sides and a non-included angle are **not enough** (except right triangles: hypotenuse–leg, hypotenuse–acute angle).' },
        { vi: 'Trong tam giác cân, hai góc ở đáy bằng nhau. Trong tam giác đều, mỗi góc bằng 60°.', en: 'Isosceles: the base angles are equal. Equilateral: each angle is 60°.' },
        { vi: 'Mọi điểm trên **đường trung trực** của đoạn AB đều cách đều A và B. Ngược lại, điểm nào cách đều A và B thì nằm trên đường trung trực của AB.', en: 'Every point on the **perpendicular bisector** of AB is equidistant from A and B, and every point equidistant from A and B lies on it.' }
      ],
      items: [
        q('t4-sum', 'compute', 'Tam giác ABC có ∠A = 50°, ∠B = 70°. Tính ∠C.', 'Triangle ABC has ∠A = 50°, ∠B = 70°. Find ∠C.', [
          o('60°', '60°', 'Đúng.', 'Correct.', true),
          o('120°', '120°', '120° là tổng ∠A + ∠B. Còn phải lấy 180° trừ đi tổng này.', '120° is ∠A + ∠B; you still need 180° minus that.'),
          o('90°', '90°', 'Không phải tam giác nào cũng có góc vuông. Hãy dùng tổng ba góc bằng 180°.', 'Not every triangle has a right angle; use the 180° sum.'),
          o('240°', '240°', 'Tổng ba góc tam giác là 180°, không phải 360°.', 'A triangle’s angles add to 180°, not 360°.')
        ], '∠C = 180° − (50° + 70°) = 60°.', '∠C = 180° − (50° + 70°) = 60°.'),
        q('t4-right', 'compute', 'Một tam giác vuông có một góc nhọn bằng 35°. Góc nhọn còn lại bằng bao nhiêu?', 'A right triangle has an acute angle of 35°. What is the other acute angle?', [
          o('55°', '55°', 'Đúng.', 'Correct.', true),
          o('145°', '145°', 'Con lấy 180° − 35° mà quên góc vuông 90°. Góc nhọn không thể lớn hơn 90°.', 'You did 180° − 35° and forgot the 90° angle; an acute angle is under 90°.'),
          o('35°', '35°', 'Hai góc nhọn chỉ bằng nhau khi tam giác vuông cân. Ở đây tổng của chúng là 90°.', 'They are equal only in an isosceles right triangle; here they add to 90°.'),
          o('65°', '65°', 'Thử lại: 35° + 65° = 100°, không bằng 90°.', 'Check: 35° + 65° = 100°, not 90°.')
        ], 'Hai góc nhọn của tam giác vuông phụ nhau: 90° − 35° = 55°. Kiểm tra: 90 + 35 + 55 = 180.', 'The acute angles add to 90°: 90° − 35° = 55°.'),
        q('t4-match', 'explain', 'Biết ΔABC = ΔDEF, AB = 5 cm và ∠C = 40°. Khẳng định nào đúng?', 'Given ΔABC = ΔDEF, AB = 5 cm and ∠C = 40°. Which is true?', [
          o('DE = 5 cm và ∠F = 40°', 'DE = 5 cm and ∠F = 40°', 'Đúng.', 'Correct.', true),
          o('EF = 5 cm và ∠F = 40°', 'EF = 5 cm and ∠F = 40°', 'AB ứng với DE (A↔D, B↔E), không phải EF.', 'AB matches DE (A↔D, B↔E), not EF.'),
          o('DE = 5 cm và ∠D = 40°', 'DE = 5 cm and ∠D = 40°', 'Đỉnh C ứng với đỉnh F (vị trí thứ ba), nên ∠C = ∠F, không phải ∠D.', 'C is third, so it matches F: ∠C = ∠F, not ∠D.'),
          o('DF = 5 cm và ∠E = 40°', 'DF = 5 cm and ∠E = 40°', 'Đọc theo thứ tự: A↔D, B↔E, C↔F. Vậy AB↔DE và ∠C↔∠F.', 'Read in order: A↔D, B↔E, C↔F, so AB↔DE and ∠C↔∠F.')
        ], 'Thứ tự chữ cho biết đỉnh tương ứng: A↔D, B↔E, C↔F. Nên AB = DE = 5 cm và ∠C = ∠F = 40°.', 'Letter order gives the matching: AB = DE = 5 cm and ∠C = ∠F = 40°.'),
        q('t4-ssa', 'find-error', 'ΔABC và ΔDEF có AB = DE, AC = DF, ∠B = ∠E. Kết luận được hai tam giác bằng nhau không?', 'ΔABC and ΔDEF have AB = DE, AC = DF and ∠B = ∠E. Are they congruent?', [
          o('Chưa chắc, ∠B không xen giữa AB và AC', 'Not necessarily: ∠B is not between AB and AC', 'Đúng.', 'Correct.', true),
          o('Có, theo trường hợp cạnh – góc – cạnh', 'Yes, by side–angle–side', 'Trường hợp c.g.c cần góc **xen giữa** hai cạnh. Góc xen giữa AB và AC là ∠A, không phải ∠B.', 'SAS needs the angle **between** the sides; between AB and AC is ∠A, not ∠B.'),
          o('Có, theo trường hợp cạnh – cạnh – cạnh', 'Yes, by side–side–side', 'Mới biết hai cặp cạnh bằng nhau, chưa biết cặp cạnh thứ ba BC và EF.', 'Only two pairs of sides are known, not the third pair BC and EF.'),
          o('Có, theo trường hợp góc – cạnh – góc', 'Yes, by angle–side–angle', 'Trường hợp g.c.g cần hai cặp góc. Ở đây mới có một cặp góc.', 'ASA needs two pairs of angles; only one is known.')
        ], 'Hai cạnh và một góc **không xen giữa** thì chưa đủ, vì có thể vẽ được hai tam giác khác nhau cùng thoả điều kiện này. Muốn dùng c.g.c thì phải biết ∠A = ∠D. Riêng khi ∠B = ∠E = 90° thì hai tam giác bằng nhau (cạnh huyền – cạnh góc vuông). Đề không cho điều này nên chưa kết luận được.',
           'Two sides and a non-included angle are not enough: two different triangles can fit. SAS would need ∠A = ∠D.'),
        q('t4-isosceles', 'compute', 'Tam giác ABC cân tại A có ∠B = 65°. Tính ∠A.', 'Triangle ABC is isosceles at A with ∠B = 65°. Find ∠A.', [
          o('50°', '50°', 'Đúng.', 'Correct.', true),
          o('65°', '65°', '∠C mới bằng ∠B (hai góc ở đáy). ∠A là góc ở đỉnh, phải tính.', '∠C equals ∠B (base angles); ∠A is the apex and must be worked out.'),
          o('115°', '115°', 'Con lấy 180° − 65° mà quên ∠C cũng bằng 65°.', 'You did 180° − 65° and forgot that ∠C is also 65°.'),
          o('130°', '130°', '130° là tổng hai góc đáy. Còn phải lấy 180° trừ đi.', '130° is the sum of the base angles; subtract it from 180°.')
        ], 'Cân tại A nên ∠C = ∠B = 65°. ∠A = 180° − 65° − 65° = 50°.', 'Isosceles at A, so ∠C = 65°. ∠A = 180° − 130° = 50°.'),
        q('t4-bisector', 'real-world', 'Hai nhà ở vị trí A và B. Xã muốn đặt một vòi nước công cộng cách đều hai nhà. Có thể đặt vòi ở đâu?', 'Two houses are at A and B. The village wants a public tap the same distance from both. Where can it go?', [
          o('Mọi điểm trên đường trung trực của AB', 'Anywhere on the perpendicular bisector of AB', 'Đúng.', 'Correct.', true),
          o('Chỉ một chỗ: trung điểm của AB', 'Only one place: the midpoint of AB', 'Trung điểm cách đều A và B, nhưng nó chỉ là một trong vô số điểm như vậy.', 'The midpoint works, but it is only one of infinitely many such points.'),
          o('Mọi điểm trên đường thẳng AB', 'Anywhere on line AB', 'Trên đường thẳng AB, chỉ có trung điểm cách đều hai nhà. Các điểm khác gần nhà này hơn.', 'On line AB only the midpoint is equidistant; other points are nearer one house.'),
          o('Ở đâu cũng được, miễn gần hai nhà', 'Anywhere close to both houses', '"Gần" chưa chắc "cách đều". Cần khoảng cách tới A bằng khoảng cách tới B.', '"Close" is not "equal distance"; the two distances must match.')
        ], 'Tập hợp các điểm cách đều A và B là đường trung trực của AB (đường vuông góc với AB tại trung điểm). Xã có thể chọn chỗ nào thuận tiện trên đường đó.',
           'The points equidistant from A and B form the perpendicular bisector of AB; any convenient point on it works.')
      ] },

    { optional: true, title: { vi: 'Ôn thêm · Thu thập và biểu diễn dữ liệu (Chương V)', en: 'Extra · Collecting and showing data (Chapter V)' },
      recap: [
        { vi: 'Dữ liệu **số** (định lượng) là dữ liệu đo hoặc đếm được, như chiều cao, điểm số. Dữ liệu **không phải số** (định tính) là màu, tên, sở thích.', en: '**Numerical** data can be measured or counted; **categorical** data are names, colours, preferences.' },
        { vi: 'Trong biểu đồ quạt tròn, cả hình tròn là 100%, và 25% là một phần tư hình tròn.', en: 'Pie chart: the whole circle is 100%; 25% is a quarter.' },
        { vi: 'Để kiểm tra tính hợp lí, con nhớ rằng nếu mỗi người chỉ chọn một mục thì tổng các phần trăm phải bằng 100%.', en: 'Sense check: if each person picks one option, the percentages must total 100%.' }
      ],
      items: [
        q('d5-type', 'explain', 'Dữ liệu nào là dữ liệu số?', 'Which data are numerical?', [
          o('Chiều cao các bạn trong lớp (cm)', "Classmates' heights (cm)", 'Đúng.', 'Correct.', true),
          o('Màu áo các bạn trong lớp thích', "Classmates' favourite shirt colours", 'Màu sắc là tên gọi, không đo hay đếm ra số được.', 'Colours are names, not measurements.'),
          o('Món ăn sáng các bạn hay chọn', "Classmates' usual breakfast", 'Tên món ăn là dữ liệu không phải số.', 'Dish names are categorical data.'),
          o('Môn thể thao các bạn yêu thích', "Classmates' favourite sports", 'Tên môn thể thao là dữ liệu không phải số.', 'Sport names are categorical data.')
        ], 'Chiều cao đo bằng xăng-ti-mét nên là dữ liệu số. Ba dữ liệu kia là tên gọi.', 'Height is measured in cm, so it is numerical.'),
        q('d5-pie', 'compute', 'Lớp có 40 bạn. Biểu đồ quạt tròn cho thấy 25% số bạn thích bóng đá. Có bao nhiêu bạn thích bóng đá?', 'A class has 40 students. A pie chart shows 25% like football. How many is that?', [
          o('10 bạn', '10 students', 'Đúng.', 'Correct.', true),
          o('25 bạn', '25 students', '25% là phần trăm, không phải số bạn. Phải tính 25% của 40.', '25% is a percentage, not a head count; find 25% of 40.'),
          o('15 bạn', '15 students', 'Con đã lấy 40 − 25. Phần trăm phải tính bằng phép nhân.', 'You did 40 − 25; a percentage needs multiplication.'),
          o('4 bạn', '4 students', '4 bạn chỉ là 10% của 40.', '4 is only 10% of 40.')
        ], '25% = 1/4. 40 · 1/4 = 10 bạn.', '25% = 1/4, and 40 · 1/4 = 10.'),
        q('d5-sense', 'find-error', 'Một bảng ghi môn thể thao yêu thích (mỗi bạn chọn đúng một môn): Bóng đá 45%, Cầu lông 30%, Bơi 35%. Nhận xét nào đúng?', 'A table of favourite sports (one choice each): football 45%, badminton 30%, swimming 35%. Which comment is right?', [
          o('Chưa hợp lí vì tổng là 110%', 'Not sensible: the total is 110%', 'Đúng.', 'Correct.', true),
          o('Hợp lí vì mỗi số đều dưới 100%', 'Sensible: each value is under 100%', 'Từng số nhỏ hơn 100% chưa đủ. Mỗi bạn chọn một môn thì tổng phải đúng 100%.', 'Each being under 100% is not enough; the total must be exactly 100%.'),
          o('Hợp lí, bóng đá được thích nhất', 'Sensible: football is most popular', 'Bóng đá lớn nhất là đúng, nhưng bảng có lỗi vì tổng vượt 100%.', 'Football is largest, but the table is wrong because it totals over 100%.'),
          o('Chưa hợp lí vì còn thiếu 10%', 'Not sensible: 10% is missing', 'Tổng là 110%, tức là **thừa** 10%, không phải thiếu.', 'The total is 110%: 10% **too much**, not missing.')
        ], '45 + 30 + 35 = 110 (%). Mỗi bạn chọn đúng một môn thì tổng phải là 100%, nên bảng có số liệu sai.', '45 + 30 + 35 = 110%. With one choice each, it must be 100%.')
      ] }
  ];

  var written = [
    { id: 'w1', prompt: { vi: '**Bài 1** (tính hợp lí). Tính: (−3/4 + 2/3) : 5/11 + (−1/4 + 1/3) : 5/11.', en: '**Problem 1**. Work out cleverly: (−3/4 + 2/3) : 5/11 + (−1/4 + 1/3) : 5/11.' },
      solution: { vi: 'Hai số hạng cùng chia cho 5/11, nên gom lại:\n[(−3/4 + 2/3) + (−1/4 + 1/3)] : 5/11\n= [(−3/4 − 1/4) + (2/3 + 1/3)] : 5/11\n= (−1 + 1) : 5/11 = 0 : 5/11 = **0**.\nMẹo nhỏ: khi thấy các số hạng cùng "chia cho 5/11" thì con gom lại trước, đỡ phải quy đồng nhiều lần.',
        en: 'Both terms are divided by 5/11, so group them: [(−3/4 − 1/4) + (2/3 + 1/3)] : 5/11 = (−1 + 1) : 5/11 = **0**.' } },
    { id: 'w2', prompt: { vi: '**Bài 2**. Tìm x, biết 2x + 1/3 = −5/6.', en: '**Problem 2**. Find x if 2x + 1/3 = −5/6.' },
      solution: { vi: '2x = −5/6 − 1/3 (chuyển vế, đổi dấu)\n2x = −5/6 − 2/6 = −7/6\nx = −7/6 : 2 = **−7/12**.\nThử lại: 2 · (−7/12) + 1/3 = −14/12 + 4/12 = −10/12 = −5/6. Đúng.',
        en: '2x = −5/6 − 1/3 = −7/6, so x = −7/12. Check: −14/12 + 4/12 = −10/12 = −5/6.' } },
    { id: 'w3', prompt: { vi: '**Bài 3**. Cho tam giác ABC cân tại A. Gọi M là trung điểm của BC.\na) Chứng minh ΔABM = ΔACM.\nb) Chứng minh AM vuông góc với BC.', en: '**Problem 3**. Triangle ABC is isosceles at A; M is the midpoint of BC.\na) Prove ΔABM = ΔACM.\nb) Prove AM ⊥ BC.' },
      solution: { vi: 'a) Xét ΔABM và ΔACM có:\n• AB = AC (tam giác ABC cân tại A)\n• BM = CM (M là trung điểm BC)\n• AM là cạnh chung\nNên ΔABM = ΔACM (c.c.c).\nb) Từ câu a, ta có ∠AMB = ∠AMC (hai góc tương ứng).\nMà ∠AMB + ∠AMC = 180° (hai góc kề bù).\nNên ∠AMB = ∠AMC = 90°, tức là **AM ⊥ BC**.\nKhi trình bày, con luôn ghi lí do trong ngoặc cho từng dòng.',
        en: 'a) AB = AC (isosceles), BM = CM (midpoint), AM common, so ΔABM = ΔACM (SSS).\nb) ∠AMB = ∠AMC (matching angles of congruent triangles) and they add to 180°, so each is 90°: AM ⊥ BC.' } },
    { id: 'w4', prompt: { vi: '**Bài 4** (thực tế). Một mảnh vườn hình vuông có diện tích 50 m². Bố muốn rào xung quanh vườn.\na) Tính độ dài cạnh vườn (làm tròn đến hàng phần mười).\nb) Cần khoảng bao nhiêu mét lưới rào (làm tròn kết quả đến hàng phần mười)?', en: '**Problem 4**. A square garden has an area of 50 m². Dad wants to fence it.\na) Find the side (to one decimal place).\nb) About how many metres of fence are needed (to one decimal place)?' },
      solution: { vi: 'a) Cạnh = √50 ≈ 7,07 m ≈ **7,1 m**.\nb) Chu vi = 4 · √50 ≈ 4 · 7,071 ≈ 28,28 m ≈ **28,3 m**.\nChú ý: nếu lấy 4 · 7,1 = 28,4 m thì vẫn chấp nhận được, nhưng kém chính xác hơn vì đã làm tròn từ câu a. Con nên tính với số chính xác rồi mới làm tròn kết quả cuối cùng. Khi mua lưới thật, nên mua dư một chút (khoảng 29 m).',
        en: 'a) Side = √50 ≈ 7.07 ≈ **7.1 m**. b) Perimeter = 4√50 ≈ 28.28 ≈ **28.3 m**. Rounding too early (4 · 7.1 = 28.4) gives a worse answer; buy a little extra in real life.' } }
  ];

  KL.semesterExams = KL.semesterExams || {};
  KL.semesterExams.math7 = {
    id: 'math', grade: 7, groups: groups, written: written,
    title: { vi: 'Đề ôn học kỳ 1 · Toán 7', en: 'Semester 1 practice · Grade 7 maths' },
    entry: { vi: 'Làm đề ôn Toán · 24 câu', en: 'Start maths practice · 24 questions' },
    intro: [
      { vi: '24 câu trắc nghiệm + 4 bài tự luận · khoảng 45 phút. Theo sách Toán 7 Kết nối tri thức, tập 1, chương I–IV.', en: '24 multiple-choice questions + 4 written problems · about 45 minutes. Grade 7 maths (KNTT), book 1, chapters I–IV.' },
      { vi: 'Mỗi phần có mục **Ôn nhanh**, con đọc trước khi làm. Bài tự luận con làm ra giấy, nộp xong mới xem lời giải để tự chấm.', en: 'Each part has a **Quick recap**: read it first. Do the written problems on paper and check the solutions after submitting.' }
    ],
    optionalLabel: { vi: 'Thêm 3 câu Chương V (thống kê) nếu có trong đề cương', en: 'Add 3 Chapter V (data) questions if on your syllabus' }
  };
})(typeof window === 'undefined' ? globalThis : window);
