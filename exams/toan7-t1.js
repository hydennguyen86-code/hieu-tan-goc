/* Thi thử tháng 1 · Toán 7 (Kết nối tri thức, tập hai): Chương VI · Tỉ lệ thức và đại lượng tỉ lệ (Bài 20–23).
 * 23 câu trắc nghiệm (7 điểm) + 3 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước).
 * Mọi phép tính trong đề được tests/exams-t1.test.js tính lại.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b';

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

  /* ---------- hình ---------- */
  var figTable = (function () {
    var s = '', xs = [40, 140, 240, 340], rows = [['x', '2', '5'], ['y', '−6', '?']];
    s += '<rect x="40" y="50" width="300" height="120" fill="#fff" stroke="' + INK + '" stroke-width="3"/>';
    s += '<line x1="40" y1="110" x2="340" y2="110" stroke="' + INK + '" stroke-width="3"/>';
    s += '<line x1="140" y1="50" x2="140" y2="170" stroke="' + INK + '" stroke-width="3"/><line x1="240" y1="50" x2="240" y2="170" stroke="' + INK + '" stroke-width="3"/>';
    rows.forEach(function (r, i) { r.forEach(function (c, j) { s += T(xs[j] + 50, 92 + i * 60, c, '', { size: 28, weight: 800, fill: c === '?' ? '#dc2626' : INK }); }); });
    return card(s, 220);
  })();
  /** Bánh răng có đúng n răng (vẽ từng răng). */
  function gear(cx, cy, r, n, fill, label) {
    var s = '';
    for (var i = 0; i < n; i++) {
      var a = 360 * i / n;
      s += '<rect x="' + (cx - 4.5) + '" y="' + (cy - r - 9) + '" width="9" height="12" rx="2" fill="' + fill + '" stroke="' + INK + '" stroke-width="1.5" transform="rotate(' + a.toFixed(2) + ' ' + cx + ' ' + cy + ')"/>';
    }
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="3"/><circle cx="' + cx + '" cy="' + cy + '" r="8" fill="#fff" stroke="' + INK + '" stroke-width="3"/>';
    return s + T(cx, cy - r * 0.35, label, '', { size: 26, weight: 900, fill: INK });
  }
  var figGears = card(gear(110, 120, 44, 20, '#fde68a', 'A') + gear(252, 120, 88, 40, '#bfdbfe', 'B'), 230);

  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Tỉ lệ thức (Bài 20)', en: 'Part 1 · Proportions (Lesson 20)' },
      recap: [
        { vi: 'Tỉ lệ thức là đẳng thức của hai tỉ số a/b = c/d.', en: 'A proportion is an equality of two ratios: a/b = c/d.' },
        { vi: 'Nếu a/b = c/d thì **a · d = b · c** (tích hai số ngoài bằng tích hai số trong).', en: 'If a/b = c/d then **a · d = b · c**.' },
        { vi: 'Ngược lại, từ a · d = b · c (các số khác 0), ta lập được bốn tỉ lệ thức: a/b = c/d, a/c = b/d, d/b = c/a, d/c = b/a.', en: 'From a · d = b · c (non-zero) we get four proportions: a/b = c/d, a/c = b/d, d/b = c/a, d/c = b/a.' }
      ],
      items: [
        q('m7-is-prop', 'explain', 'Cặp tỉ số nào lập được một tỉ lệ thức?', 'Which pair of ratios forms a proportion?', [
          ok('6/9 và 10/15', '6/9 and 10/15'),
          o('2/3 và 3/4', '2/3 and 3/4', 'Con cộng 1 vào cả tử và mẫu nên tỉ số bị đổi, vì 2/3 ≈ 0,67 còn 3/4 = 0,75.', 'Adding 1 to top and bottom changes the ratio: 2/3 ≈ 0.67 but 3/4 = 0.75.'),
          o('4/6 và 6/4', '4/6 and 6/4', 'Con đảo tử và mẫu thì được số nghịch đảo, không bằng số cũ (trừ khi bằng 1).', 'Flipping a fraction gives its reciprocal, which is a different number.'),
          o('3/5 và 9/25', '3/5 and 9/25', 'Con nhân tử với 3 nhưng nhân mẫu với 5. Phải nhân cả tử và mẫu với cùng một số.', 'You multiplied the top by 3 and the bottom by 5. Use the same number.')
        ], '6/9 = 2/3 và 10/15 = 2/3, nên 6/9 = 10/15. Kiểm tra lại, ta thấy 6 · 15 = 90 = 9 · 10.', '6/9 = 2/3 and 10/15 = 2/3. Check: 6 · 15 = 90 = 9 · 10.'),
        q('m7-find-x', 'compute', 'Tìm x, biết x/4 = 9/6.', 'Find x if x/4 = 9/6.', [
          ok('x = 6', 'x = 6'),
          o('x = 8/3', 'x = 8/3', 'Con nhân chéo sai cặp (x · 9 = 4 · 6). Đúng là x · 6 = 4 · 9.', 'Wrong cross pair (x · 9 = 4 · 6). It is x · 6 = 4 · 9.'),
          o('x = 7', 'x = 7', 'Con lấy hiệu bằng nhau (x − 4 = 9 − 6). Tỉ lệ thức là hai **thương** bằng nhau.', 'You set the differences equal. A proportion has equal **quotients**.'),
          o('x = 13,5', 'x = 13.5', 'Con nhân 9 với 6 rồi chia 4, tức là nhân hai số của cùng một tỉ số. Phải nhân chéo là x · 6 = 4 · 9.', 'You multiplied 9 by 6 and divided by 4, using two numbers of the same ratio. Cross-multiply: x · 6 = 4 · 9.')
        ], 'x · 6 = 4 · 9 = 36, nên x = 36 : 6 = 6. Thử lại, ta thấy 6/4 = 1,5 = 9/6.', 'x · 6 = 36, so x = 6. Check: 6/4 = 1.5 = 9/6.'),
        q('m7-from-product', 'explain', 'Từ đẳng thức 2 · 15 = 5 · 6, tỉ lệ thức nào đúng?', 'From 2 · 15 = 5 · 6, which proportion is correct?', [
          ok('2/5 = 6/15', '2/5 = 6/15'),
          o('2/5 = 15/6', '2/5 = 15/6', 'Con xếp nhầm cặp. Hai thừa số 2 và 15 của cùng một tích phải cùng là hai số ngoài, hoặc cùng là hai số trong.', '2 and 15 come from the same product, so they must both be outer terms or both inner terms.'),
          o('2/15 = 5/6', '2/15 = 5/6', 'Con đặt hai thừa số của cùng một tích (2 và 15) vào cùng một tỉ số.', 'You put both factors of one product (2 and 15) into the same ratio.'),
          o('2/6 = 15/5', '2/6 = 15/5', 'Con ghép nhầm 2 và 5 thành hai số ngoài, nhưng 2 · 5 không bằng 6 · 15.', 'Here the outer terms are 2 and 5, but 2 · 5 is not 6 · 15.')
        ], 'Với a = 2, d = 15, b = 5, c = 6, từ a · d = b · c ta được a/b = c/d. Tức là 2/5 = 6/15 (cùng bằng 0,4).', 'With a = 2, d = 15, b = 5, c = 6: 2/5 = 6/15 (both 0.4).'),
        q('m7-solve-dec', 'compute', 'Tìm x, biết x : 0,4 = 5 : 2.', 'Find x if x : 0.4 = 5 : 2.', [
          ok('x = 1', 'x = 1'),
          o('x = 0,16', 'x = 0.16', 'Con nhân chéo sai cặp (x · 5 = 0,4 · 2). Đúng là x · 2 = 0,4 · 5.', 'Wrong cross pair. It is x · 2 = 0.4 · 5.'),
          o('x = 4', 'x = 4', 'Con nhân cả ba số 0,4 · 5 · 2. Đáng lẽ con phải chia cho 2.', 'You multiplied all three numbers. Divide by 2 instead.'),
          o('x = 6,25', 'x = 6.25', 'Con lấy 5 : (0,4 · 2). x nằm cùng tỉ số với 0,4, nên x = 0,4 · 5 : 2.', 'You did 5 : (0.4 · 2). x = 0.4 · 5 : 2.')
        ], 'x · 2 = 0,4 · 5 = 2, nên x = 1. Thử lại, ta thấy 1 : 0,4 = 2,5 = 5 : 2.', 'x · 2 = 2, so x = 1. Check: 1 : 0.4 = 2.5 = 5 : 2.'),
        q('m7-lemonade', 'real-world', 'Pha nước chanh theo tỉ lệ 2 thìa đường cho 5 cốc nước. Với 15 cốc nước cần mấy thìa đường?', 'Lemonade uses 2 spoons of sugar for 5 cups of water. How many spoons for 15 cups?', [
          ok('6 thìa', '6 spoons'),
          o('12 thìa', '12 spoons', 'Con cộng thêm 10 như số cốc (2 + 10). Tỉ lệ giữ nguyên khi **nhân** cùng một số.', 'You added 10 like the cups. A ratio stays the same when you **multiply**.'),
          o('37,5 thìa', '37.5 spoons', 'Con đảo tỉ số (15 · 5 : 2). Số thìa/số cốc = 2/5, không phải 5/2.', 'You flipped the ratio. Spoons per cup is 2/5, not 5/2.'),
          o('3 thìa', '3 spoons', 'Con chỉ lấy 15 : 5 = 3 (số lần gấp lên) mà quên nhân với 2 thìa.', 'You found 15 : 5 = 3 times but forgot to multiply by 2 spoons.')
        ], '15 cốc gấp 3 lần 5 cốc nên lượng đường cũng gấp 3, tức là 2 · 3 = 6 thìa. Con cũng có thể giải x/15 = 2/5.', '15 cups is 3 times 5 cups, so 2 · 3 = 6 spoons.'),
        q('m7-swap', 'explain', 'Biết a/b = c/d (a, b, c, d khác 0). Khẳng định nào chắc chắn đúng?', 'If a/b = c/d (all non-zero), which statement must be true?', [
          ok('a/c = b/d', 'a/c = b/d'),
          o('a/d = c/b', 'a/d = c/b', 'Con chọn nhầm cặp nhân chéo. Đẳng thức này cho a · b = c · d, khác với a · d = b · c.', 'This gives a · b = c · d, not a · d = b · c.'),
          o('a + d = b + c', 'a + d = b + c', 'Con nhầm sang cộng. Tỉ lệ thức cho **tích** bằng nhau, không cho tổng bằng nhau.', 'A proportion gives equal **products**, not equal sums.'),
          o('a/b = d/c', 'a/b = d/c', 'Con đổi chỗ c và d nên tỉ số c/d thành d/c, hai tỉ số này thường không bằng nhau.', 'Swapping c and d turns c/d into d/c, which is usually different.')
        ], 'Từ a/b = c/d ta có a · d = b · c. Chia cả hai vế cho c · d, ta được a/c = b/d.', 'a/b = c/d gives ad = bc; divide by cd to get a/c = b/d.')
      ] },
    { title: { vi: 'Phần 2 · Tính chất của dãy tỉ số bằng nhau (Bài 21)', en: 'Part 2 · Equal ratios (Lesson 21)' },
      recap: [
        { vi: 'Nếu a/b = c/d thì a/b = c/d = (a + c)/(b + d) = (a − c)/(b − d) (các mẫu khác 0).', en: 'If a/b = c/d then a/b = c/d = (a + c)/(b + d) = (a − c)/(b − d).' },
        { vi: 'Dãy a/b = c/d = e/f cũng vậy, khi cộng (hoặc trừ) các tử thì phải cộng (hoặc trừ) **đúng các mẫu tương ứng**.', en: 'Same for a/b = c/d = e/f: add (or subtract) the tops and **the matching bottoms**.' }
      ],
      items: [
        q('m7-sum', 'compute', 'Tìm x, y biết x/3 = y/5 và x + y = 32.', 'Find x, y if x/3 = y/5 and x + y = 32.', [
          ok('x = 12, y = 20', 'x = 12, y = 20'),
          o('x = 20, y = 12', 'x = 20, y = 12', 'Con đổi chỗ hai số. x đi với 3 nên x là phần nhỏ hơn.', 'You swapped them. x goes with 3, so x is the smaller part.'),
          o('x = 16, y = 16', 'x = 16, y = 16', 'Con chia đều 32. Phải chia theo tỉ lệ 3 : 5.', 'You split 32 equally. Split it in the ratio 3 : 5.'),
          o('x = 96, y = 160', 'x = 96, y = 160', 'Con nhân 32 với 3 và 5. Phải lấy 32 : (3 + 5) = 4 trước.', 'You multiplied 32 by 3 and 5. First find 32 : 8 = 4.')
        ], 'x/3 = y/5 = (x + y)/(3 + 5) = 32/8 = 4. Vậy x = 12, y = 20. Thử lại, ta thấy 12 + 20 = 32.', 'x/3 = y/5 = 32/8 = 4, so x = 12, y = 20.'),
        q('m7-diff', 'compute', 'Tìm x, y biết x/7 = y/4 và x − y = 9.', 'Find x, y if x/7 = y/4 and x − y = 9.', [
          ok('x = 21, y = 12', 'x = 21, y = 12'),
          o('x = 63/11, y = 36/11', 'x = 63/11, y = 36/11', 'Con dùng 7 + 4 = 11. Đề cho **hiệu** x − y nên mẫu là 7 − 4 = 3.', 'You used 7 + 4. The question gives a **difference**, so use 7 − 4 = 3.'),
          o('x = 12, y = 21', 'x = 12, y = 21', 'Con đổi chỗ x và y. Khi đó x − y = −9, không phải 9.', 'You swapped them; then x − y = −9.'),
          o('x = 16, y = 7', 'x = 16, y = 7', 'Con chọn cặp số có hiệu bằng 9 nhưng 16/7 khác 7/4, chưa giữ đúng tỉ lệ.', 'The difference is 9 but 16/7 is not 7/4. The ratio must hold.')
        ], 'x/7 = y/4 = (x − y)/(7 − 4) = 9/3 = 3. Vậy x = 21, y = 12.', 'x/7 = y/4 = 9/3 = 3, so x = 21, y = 12.'),
        q('m7-books', 'real-world', 'Chia 150 quyển vở cho ba lớp 7A, 7B, 7C theo tỉ lệ 4 : 5 : 6. Mỗi lớp được bao nhiêu quyển?', 'Share 150 notebooks among classes 7A, 7B, 7C in the ratio 4 : 5 : 6. How many each?', [
          ok('40; 50; 60', '40; 50; 60'),
          o('50; 50; 50', '50; 50; 50', 'Con chia đều. Đề yêu cầu chia theo tỉ lệ 4 : 5 : 6.', 'You shared equally. Share in the ratio 4 : 5 : 6.'),
          o('60; 50; 40', '60; 50; 40', 'Con ghép ngược thứ tự rồi, vì lớp 7A ứng với 4 phần nên phải được ít nhất.', 'You matched them backwards: 7A has 4 parts, the fewest.'),
          o('600; 750; 900', '600; 750; 900', 'Con nhân 150 với 4, 5, 6. Phải tìm một phần trước bằng cách lấy 150 : 15 = 10.', 'You multiplied 150 by 4, 5, 6. First find one part: 150 : 15 = 10.')
        ], 'a/4 = b/5 = c/6 = 150/15 = 10, nên a = 40, b = 50, c = 60. Tổng đúng bằng 150.', 'a/4 = b/5 = c/6 = 150/15 = 10: 40, 50, 60.'),
        q('m7-chain', 'find-error', 'Cho x/2 = y/3 = z/4. Khẳng định nào đúng?', 'Given x/2 = y/3 = z/4, which statement is right?', [
          ok('x/2 = (x + y + z)/9', 'x/2 = (x + y + z)/9'),
          o('x/2 = (x + y + z)/24', 'x/2 = (x + y + z)/24', 'Con đã nhân các mẫu (2 · 3 · 4). Cộng tử thì phải **cộng** mẫu là 2 + 3 + 4 = 9.', 'You multiplied the bottoms. Adding tops means **adding** bottoms: 9.'),
          o('x/2 = (x · y · z)/24', 'x/2 = (x · y · z)/24', 'Con nhân các tử với nhau. Tính chất dãy tỉ số chỉ dùng cho cộng, trừ chứ không dùng cho phép nhân.', 'The rule is for adding and subtracting. Multiplying the tops breaks it.'),
          o('x/2 = (x − y + z)/9', 'x/2 = (x − y + z)/9', 'Con cộng sai dấu ở mẫu. Tử là x − y + z thì mẫu phải là 2 − 3 + 4 = 3, không phải 9.', 'With x − y + z on top, the bottom is 2 − 3 + 4 = 3.')
        ], 'Đặt x = 2k, y = 3k, z = 4k thì x + y + z = 9k, nên (x + y + z)/9 = k = x/2.', 'Let x = 2k, y = 3k, z = 4k; then x + y + z = 9k.'),
        q('m7-ages', 'real-world', 'Tuổi anh và tuổi em tỉ lệ với 5 và 3. Anh hơn em 6 tuổi. Anh bao nhiêu tuổi?', 'The brothers’ ages are in the ratio 5 : 3. The older is 6 years older. How old is he?', [
          ok('15 tuổi', '15'),
          o('9 tuổi', '9', 'Con tìm nhầm sang tuổi em. Đề hỏi tuổi anh.', 'That is the younger brother’s age.'),
          o('30 tuổi', '30', 'Con lấy 6 · 5 là sai. Phải tìm một phần trước, lấy 6 : (5 − 3) = 3.', 'You did 6 · 5. First find one part: 6 : 2 = 3.'),
          o('3,75 tuổi', '3.75', 'Con chia 6 cho 5 + 3. Đề cho **hiệu** nên chia cho 5 − 3.', 'You divided by 5 + 3. A **difference** means divide by 5 − 3.')
        ], 'a/5 = e/3 = (a − e)/(5 − 3) = 6/2 = 3. Vậy anh 3 · 5 = 15 tuổi, còn em 9 tuổi.', 'a/5 = e/3 = 6/2 = 3: 15 and 9.')
      ] },
    { title: { vi: 'Phần 3 · Đại lượng tỉ lệ thuận (Bài 22)', en: 'Part 3 · Direct proportion (Lesson 22)' },
      recap: [
        { vi: 'y tỉ lệ thuận với x theo hệ số k (k ≠ 0) khi **y = k · x**. Khi đó x tỉ lệ thuận với y theo hệ số 1/k.', en: 'y is directly proportional to x with constant k when **y = k · x**; then x = (1/k) · y.' },
        { vi: 'Tỉ số hai giá trị tương ứng luôn bằng k, tức là y₁/x₁ = y₂/x₂ = k. Hệ số k có thể là số âm.', en: 'y₁/x₁ = y₂/x₂ = k. The constant may be negative.' }
      ],
      items: [
        q('m7-k-direct', 'compute', 'y tỉ lệ thuận với x. Khi x = 4 thì y = 10. Hệ số tỉ lệ của y đối với x là bao nhiêu?', 'y is directly proportional to x; when x = 4, y = 10. What is the constant of y with respect to x?', [
          ok('2,5', '2.5'),
          o('0,4', '0.4', 'Con tính ngược thành x/y, là hệ số của x đối với y. Hệ số của y đối với x là y/x.', 'That is x/y, the constant of x with respect to y.'),
          o('40', '40', 'Con nhân x · y. Hệ số tỉ lệ thuận là thương y : x.', 'You multiplied. For direct proportion, divide y by x.'),
          o('6', '6', 'Con lấy hiệu y − x. Tỉ lệ thuận dùng thương, không dùng hiệu.', 'You subtracted. Direct proportion uses a quotient.')
        ], 'k = y : x = 10 : 4 = 2,5. Kiểm tra lại, ta có y = 2,5 · 4 = 10.', 'k = 10 : 4 = 2.5.'),
        q('m7-table', 'compute', 'x và y là hai đại lượng tỉ lệ thuận, có bảng giá trị như hình. Số ở ô dấu hỏi là bao nhiêu?', 'x and y are directly proportional, as in the table. What number goes in the "?" box?', [
          ok('−15', '−15'),
          o('15', '15', 'Con làm mất dấu trừ. k = −6 : 2 = −3 là số âm.', 'You lost the minus sign: k = −3.'),
          o('−9', '−9', 'Con nghĩ x tăng 3 thì y giảm 3. Tỉ lệ thuận là **nhân** với k, không phải cộng trừ.', 'You thought y drops by 3 as x grows by 3. Direct proportion **multiplies** by k.'),
          o('−2,4', '−2.4', 'Con tính như tỉ lệ nghịch (−6 · 2 : 5). Ở đây y = k · x.', 'You treated it as inverse proportion. Here y = k · x.')
        ], 'k = −6 : 2 = −3, nên khi x = 5 thì y = −3 · 5 = −15.', 'k = −3, so y = −3 · 5 = −15.',
          { svg: figTable, alt: { vi: 'Bảng có hai dòng, dòng x ghi 2 và 5, dòng y ghi −6 và dấu hỏi.', en: 'Two-row table: x is 2 and 5; y is −6 and a question mark.' } }),
        q('m7-which-direct', 'explain', 'Công thức nào cho biết y tỉ lệ thuận với x?', 'Which formula says y is directly proportional to x?', [
          ok('y = −2x', 'y = −2x'),
          o('y = x + 2', 'y = x + 2', 'Con thấy y tăng theo x nhưng chưa tỉ lệ thuận. Khi x = 1 thì y = 3, còn x = 2 thì y = 4 (không gấp đôi).', 'y grows with x but not in proportion: x = 1 gives 3, x = 2 gives 4.'),
          o('y = 2/x', 'y = 2/x', 'Con nhầm sang tỉ lệ nghịch, vì x · y = 2 không đổi.', 'This is inverse proportion: x · y = 2 stays fixed.')
        ], 'Tỉ lệ thuận có dạng y = k · x. Ở đây k = −2, và hệ số âm vẫn là tỉ lệ thuận.', 'Direct proportion is y = kx; k = −2 is allowed.'),
        q('m7-oranges', 'real-world', 'Mua 3 kg cam hết 75 000 đồng. Mua 5 kg cam cùng loại hết bao nhiêu tiền?', '3 kg of oranges cost 75,000 dong. How much do 5 kg cost?', [
          ok('125 000 đồng', '125,000 dong'),
          o('45 000 đồng', '45,000 dong', 'Con đảo tỉ số (75 000 · 3 : 5). Nhiều cam hơn thì phải trả nhiều tiền hơn.', 'You flipped the ratio. More oranges cost more.'),
          o('150 000 đồng', '150,000 dong', 'Con nghĩ 5 kg gấp đôi 3 kg. Thật ra 5 kg gấp 5/3 lần.', 'You doubled it. 5 kg is 5/3 of 3 kg, not twice.'),
          o('375 000 đồng', '375,000 dong', 'Con nhân 75 000 với 5 mà quên chia cho 3. Con hãy tìm giá 1 kg trước.', 'You multiplied by 5 and forgot to divide by 3.')
        ], 'Giá 1 kg là 75 000 : 3 = 25 000 đồng. Vậy 5 kg hết 25 000 · 5 = 125 000 đồng.', '1 kg costs 25,000 dong; 5 kg cost 125,000 dong.'),
        q('m7-cakes', 'real-world', 'Ba bạn góp 20 000, 30 000 và 50 000 đồng để mua chung 30 cái bánh. Bánh chia tỉ lệ thuận với số tiền góp. Bạn góp 50 000 đồng được mấy cái?', 'Three friends pay 20,000, 30,000 and 50,000 dong for 30 cakes, shared in proportion to what they paid. How many for the one who paid 50,000?', [
          ok('15 cái', '15 cakes'),
          o('10 cái', '10 cakes', 'Con chia đều 30 cho 3 bạn. Đề yêu cầu chia theo số tiền góp.', 'You shared equally. Share by the money paid.'),
          o('5 cái', '5 cakes', 'Con lấy số 5 trong tỉ số 2 : 3 : 5 mà quên nhân với 3 cái mỗi phần.', 'You took the 5 from 2 : 3 : 5 but forgot each part is 3 cakes.'),
          o('6 cái', '6 cakes', 'Con tính nhầm phần của bạn góp ít nhất (2 · 3). Đề hỏi bạn góp 50 000 đồng.', 'That is the share of the one who paid least.')
        ], 'Tỉ lệ góp là 2 : 3 : 5, tổng 10 phần. Mỗi phần có 30 : 10 = 3 cái. Bạn góp nhiều nhất được 5 · 3 = 15 cái.', 'Ratio 2 : 3 : 5, 10 parts, 3 cakes each: 15 cakes.'),
        q('m7-iron', 'real-world', 'Thanh sắt dài 2 m nặng 15 kg. Một thanh cùng loại dài 5 m nặng bao nhiêu?', 'A 2 m iron bar weighs 15 kg. How heavy is a 5 m bar of the same kind?', [
          ok('37,5 kg', '37.5 kg'),
          o('6 kg', '6 kg', 'Con đảo tỉ số (15 · 2 : 5). Thanh dài hơn thì nặng hơn.', 'You flipped the ratio. A longer bar is heavier.'),
          o('18 kg', '18 kg', 'Con cộng thêm 3 vì dài hơn 3 m. Khối lượng tỉ lệ thuận với chiều dài, phải nhân.', 'You added 3. Mass is proportional to length: multiply.'),
          o('75 kg', '75 kg', 'Con nhân 15 với 5 mà quên chia cho 2 m.', 'You multiplied 15 by 5 and forgot to divide by 2.')
        ], 'Mỗi mét nặng 15 : 2 = 7,5 kg. Vậy thanh 5 m nặng 7,5 · 5 = 37,5 kg.', '7.5 kg per metre, so 37.5 kg.')
      ] },
    { title: { vi: 'Phần 4 · Đại lượng tỉ lệ nghịch (Bài 23)', en: 'Part 4 · Inverse proportion (Lesson 23)' },
      recap: [
        { vi: 'y tỉ lệ nghịch với x theo hệ số a (a ≠ 0) khi **x · y = a**, tức y = a/x.', en: 'y is inversely proportional to x with constant a when **x · y = a**.' },
        { vi: 'Khi đó x₁ · y₁ = x₂ · y₂ = a, hay x₁/x₂ = y₂/y₁. Nếu x gấp đôi thì y giảm một nửa.', en: 'x₁y₁ = x₂y₂ = a: doubling x halves y.' }
      ],
      items: [
        q('m7-k-inverse', 'compute', 'y tỉ lệ nghịch với x. Khi x = 3 thì y = 8. Hệ số tỉ lệ là bao nhiêu?', 'y is inversely proportional to x; when x = 3, y = 8. What is the constant?', [
          ok('24', '24'),
          o('8/3', '8/3', 'Con lấy y : x như tỉ lệ thuận. Tỉ lệ nghịch thì hệ số là tích x · y.', 'You divided as for direct proportion. Inverse uses the product.'),
          o('3/8', '3/8', 'Con lấy x : y. Hệ số tỉ lệ nghịch là x · y.', 'You divided x by y. The constant is x · y.'),
          o('11', '11', 'Con cộng x + y. Hệ số tỉ lệ nghịch là tích, không phải tổng.', 'You added. It is the product, not the sum.')
        ], 'a = x · y = 3 · 8 = 24.', 'a = 3 · 8 = 24.'),
        q('m7-inverse-y', 'compute', 'x và y tỉ lệ nghịch. Khi x = 4 thì y = 15. Khi x = 6 thì y bằng bao nhiêu?', 'x and y are inversely proportional; x = 4 gives y = 15. What is y when x = 6?', [
          ok('10', '10'),
          o('22,5', '22.5', 'Con tính như tỉ lệ thuận (15 · 6 : 4). Tỉ lệ nghịch thì x tăng, y giảm.', 'You used direct proportion. Here y goes down as x goes up.'),
          o('13', '13', 'Con nghĩ x tăng 2 thì y giảm 2. Phải giữ tích x · y = 60.', 'You took 2 away. Keep x · y = 60.'),
          o('90', '90', 'Con nhân 15 · 6. Phải lấy tích 60 chia cho 6.', 'You multiplied 15 · 6. Divide 60 by 6.')
        ], 'a = 4 · 15 = 60, nên y = 60 : 6 = 10.', 'a = 60, so y = 60 : 6 = 10.'),
        q('m7-workers', 'real-world', '6 công nhân làm xong một việc trong 10 ngày. Nếu có 15 công nhân (năng suất như nhau) thì làm xong trong mấy ngày?', '6 workers finish a job in 10 days. How many days for 15 workers at the same rate?', [
          ok('4 ngày', '4 days'),
          o('25 ngày', '25 days', 'Con tính như tỉ lệ thuận. Nhiều người hơn thì xong **sớm** hơn.', 'You used direct proportion. More workers finish **sooner**.'),
          o('1 ngày', '1 day', 'Con nghĩ thêm 9 người thì bớt 9 ngày. Phải giữ tích số người · số ngày = 60.', 'You took 9 days off for 9 more workers. Keep workers · days = 60.')
        ], 'Số người và số ngày tỉ lệ nghịch nên 6 · 10 = 60, suy ra 60 : 15 = 4 ngày.', 'Workers · days = 60, so 60 : 15 = 4 days.'),
        q('m7-car', 'real-world', 'Ô tô đi từ A đến B với vận tốc 40 km/h hết 3 giờ. Nếu đi với vận tốc 60 km/h thì hết bao lâu?', 'A car takes 3 hours from A to B at 40 km/h. How long at 60 km/h?', [
          ok('2 giờ', '2 hours'),
          o('4,5 giờ', '4.5 hours', 'Con tính như tỉ lệ thuận. Đi nhanh hơn thì đến **sớm** hơn.', 'You used direct proportion. Faster means **less** time.'),
          o('3 giờ, vì quãng đường không đổi', '3 hours: the distance is the same', 'Con tưởng thời gian giữ nguyên. Quãng đường không đổi nên vận tốc tăng thì thời gian giảm.', 'The distance is fixed, so more speed means less time.'),
          o('1 giờ', '1 hour', 'Con nghĩ vận tốc tăng 20 km/h thì bớt 2 giờ. Phải giữ tích vận tốc · thời gian = 120.', 'You took off 2 hours for 20 km/h more. Keep speed · time = 120.')
        ], 'Quãng đường AB = 40 · 3 = 120 km. Thời gian đi là 120 : 60 = 2 giờ.', 'AB = 120 km, so 120 : 60 = 2 hours.'),
        q('m7-which-inverse', 'explain', 'Hai đại lượng nào tỉ lệ nghịch với nhau?', 'Which two quantities are inversely proportional?', [
          ok('Số máy cày và số ngày cày xong cánh đồng', 'Number of ploughs and days to plough a field'),
          o('Số quyển vở và số tiền mua vở', 'Number of notebooks and their total cost', 'Con chọn nhầm tỉ lệ thuận, vì mua nhiều vở thì trả nhiều tiền hơn.', 'More notebooks cost more: that is direct proportion.'),
          o('Chu vi và độ dài cạnh hình vuông', 'Perimeter and side of a square', 'Con chọn nhầm tỉ lệ thuận, vì chu vi = 4 · cạnh.', 'Perimeter = 4 · side: direct proportion.'),
          o('Tuổi và chiều cao của một bạn', 'A child’s age and height', 'Con nhầm rồi. Lớn tuổi thì thường cao hơn, nhưng không theo công thức tỉ lệ nào.', 'Height grows with age, but not by any proportion rule.')
        ], 'Cùng năng suất, số máy · số ngày không đổi, nên hai đại lượng tỉ lệ nghịch.', 'Ploughs · days stays fixed: inverse proportion.'),
        q('m7-gears', 'real-world', 'Bánh răng A có 20 răng, ăn khớp với bánh răng B có 40 răng (như hình). A quay 10 vòng thì B quay mấy vòng?', 'Gear A (20 teeth) meshes with gear B (40 teeth). If A turns 10 times, how many times does B turn?', [
          ok('5 vòng', '5 turns'),
          o('20 vòng', '20 turns', 'Con tính như tỉ lệ thuận. Bánh nhiều răng hơn thì quay **ít** vòng hơn.', 'You used direct proportion. The bigger gear turns **fewer** times.'),
          o('10 vòng', '10 turns', 'Con tưởng số vòng bằng nhau. Hai bánh ăn khớp thì số răng đi qua mới bằng nhau.', 'Meshing gears pass the same number of teeth, not the same number of turns.')
        ], 'Số răng đi qua chỗ ăn khớp bằng nhau nên 20 · 10 = 40 · x, suy ra x = 5 vòng.', '20 · 10 = 40 · x, so x = 5.',
          { svg: figGears, alt: { vi: 'Hai bánh răng ăn khớp nhau, bánh A nhỏ có 20 răng và bánh B lớn có 40 răng.', en: 'Two meshing gears: small A with 20 teeth, big B with 40 teeth.' } })
      ] }
  ];

  var written = [
    { id: 'w1', points: 1,
      prompt: { vi: '**Bài 1** (1 điểm). Tìm x trong tỉ lệ thức 3,6 : x = 2,4 : 5.', en: '**Problem 1** (1 point). Find x if 3.6 : x = 2.4 : 5.' },
      solution: { vi: 'Tích hai số ngoài bằng tích hai số trong:\nx · 2,4 = 3,6 · 5\nx · 2,4 = 18\nx = 18 : 2,4 = **7,5**.\nThử lại, ta thấy 3,6 : 7,5 = 0,48 và 2,4 : 5 = 0,48. Đúng.\nTự chấm: Đúng hết khi ra x = 7,5. Đúng một phần khi viết đúng x · 2,4 = 3,6 · 5 nhưng tính sai.',
        en: 'Outer product = inner product: x · 2.4 = 3.6 · 5 = 18, so x = 18 : 2.4 = **7.5**. Check: 3.6 : 7.5 = 0.48 = 2.4 : 5.\nSelf-marking: all right if x = 7.5; partly right if x · 2.4 = 3.6 · 5 is set up but the arithmetic is wrong.' } },
    { id: 'w2', points: 1,
      prompt: { vi: '**Bài 2** (1 điểm). Ba lớp 7A, 7B, 7C trồng được tất cả 180 cây. Số cây của ba lớp tỉ lệ với 3; 4; 5. Tính số cây mỗi lớp trồng được.', en: '**Problem 2** (1 point). Classes 7A, 7B, 7C planted 180 trees, in the ratio 3 : 4 : 5. How many trees did each class plant?' },
      solution: { vi: 'Gọi số cây của 7A, 7B, 7C lần lượt là a, b, c.\nTa có a/3 = b/4 = c/5 và a + b + c = 180.\nTheo tính chất dãy tỉ số bằng nhau:\na/3 = b/4 = c/5 = (a + b + c)/(3 + 4 + 5) = 180/12 = 15.\nVậy a = 3 · 15 = **45**, b = 4 · 15 = **60**, c = 5 · 15 = **75** (cây).\nThử lại, ta thấy 45 + 60 + 75 = 180. Đúng.\nTự chấm: Đúng hết khi đủ cả ba số. Đúng một phần khi lập đúng dãy tỉ số và tìm được 15 nhưng sai hoặc thiếu một lớp.',
        en: 'a/3 = b/4 = c/5 = 180/12 = 15, so a = **45**, b = **60**, c = **75**. Check: 45 + 60 + 75 = 180.\nSelf-marking: all right with all three numbers; partly right if you found 15 but one class is wrong or missing.' } },
    { id: 'w3', points: 1,
      prompt: { vi: '**Bài 3** (1 điểm). Một đội 12 người sửa xong một đoạn đường trong 15 ngày. Muốn sửa xong trong 9 ngày thì đội cần **thêm** bao nhiêu người (năng suất mỗi người như nhau)?', en: '**Problem 3** (1 point). A team of 12 people repairs a road in 15 days. How many **more** people are needed to finish in 9 days (same rate)?' },
      solution: { vi: 'Cùng một công việc, số người và số ngày là hai đại lượng tỉ lệ nghịch.\nGọi x là số người cần có. Ta có 12 · 15 = x · 9.\nx = 180 : 9 = 20 (người).\nSố người cần thêm là 20 − 12 = **8 người**.\nCon chú ý, đề hỏi số người **thêm**, nên đáp số là 8, không phải 20.\nTự chấm: Đúng hết khi ra 8 người. Đúng một phần khi ra 20 người mà quên trừ 12.',
        en: 'People and days are inversely proportional: 12 · 15 = x · 9, so x = 20. Extra people: 20 − 12 = **8**.\nSelf-marking: all right with 8; partly right if you stopped at 20 people.' } }
  ];

  KL.mockExams.register({
    id: 'toan7-t1', course: 'toan7', grade: 7, month: 1, minutes: 45,
    title: { vi: 'Thi thử tháng 1 · Toán 7', en: 'January practice test · Grade 7 maths' },
    scope: { vi: 'Chương VI · Tỉ lệ thức và đại lượng tỉ lệ (Bài 20–23)', en: 'Chapter VI · Proportions and proportional quantities (Lessons 20–23)' },
    intro: [{ vi: 'Mỗi phần có mục **Ôn nhanh**, con mở ra xem nếu cần. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải để tự chấm.', en: 'Each part has a **Quick recap** you can open. Do the written problems on paper and mark them after submitting.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
