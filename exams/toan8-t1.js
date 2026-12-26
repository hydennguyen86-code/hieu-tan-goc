/* Thi thử tháng 1 · Toán 8 (Kết nối tri thức, tập hai): Chương VI · Phân thức đại số (Bài 21–24).
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 45 phút.
 * Phạm vi và thuật ngữ đối chiếu SGK Toán 8 tập hai, bài m8-fractions-alg và m8-fractions-alg-ops; câu chữ, số liệu và hình đều tự soạn.
 * Dòng "lỗi" cạnh mỗi phương án sai ghi lỗi thật ứng với phương án đó; phản hồi chỉ ra chỗ cần xem lại, không đọc đáp số.
 * 4 hình (khung rộng 400, chữ cỡ 20 trở lên, đoạn thẳng vẽ đúng tỉ lệ): q04, q11, q22, tl2.
 * tests/exams-toan8-t1.test.js tính lại mọi đáp số, mọi phương án sai và đo lại các hình.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', SOFT = '#475569', GRID = '#e2e8f0', BLUE = '#1d4ed8', RED = '#dc2626', FILL = '#dbeafe';

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  /** review: bài học mở bằng link "Xem lại bài". */
  function q(id, kind, review, pVi, pEn, options, eVi, eEn, figure) {
    var x = { id: id, type: 'mcq', kind: kind, review: review, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }

  /* ---------- bộ vẽ ---------- */
  function f(n) { return String(Math.round(n * 100) / 100); }
  function fig(h, body, altVi, altEn) { return { svg: card(body, h), alt: { vi: altVi, en: altEn } }; }
  function line(A, B, opt) {
    opt = opt || {};
    return '<line' + (opt.cls ? ' class="' + opt.cls + '"' : '') + ' x1="' + f(A[0]) + '" y1="' + f(A[1]) + '" x2="' + f(B[0]) + '" y2="' + f(B[1]) + '" stroke="' + (opt.color || INK) + '" stroke-width="' + (opt.w || 3) + '"' +
      (opt.dash ? ' stroke-dasharray="7 6"' : '') + ' stroke-linecap="round"/>';
  }
  function poly(pts, cls, fill, stroke) {
    return '<polygon class="' + cls + '" points="' + pts.map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' ') + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="3" stroke-linejoin="round"/>';
  }
  /** Chữ có tâm (theo chiều dọc) tại P; en khác vi thì hai chữ nằm cùng một chỗ, chế độ nào hiện chữ ấy. */
  function label(P, vi, opt, en) {
    opt = opt || {};
    function one(s, cls) {
      return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + f(P[0]) + '" y="' + f(P[1] + 7) + '" text-anchor="' + (opt.anchor || 'middle') + '" font-size="' + (opt.size || 20) + '" font-weight="' + (opt.weight || 700) +
        '" fill="' + (opt.color || INK) + '"' + (opt.italic ? ' font-style="italic"' : '') + '>' + s + '</text>';
    }
    return en ? '<g class="bi-svg">' + one(vi, 'vi') + one(en, 'en en-swap') + '</g>' : one(vi);
  }
  function dot(P, color) { return '<circle cx="' + f(P[0]) + '" cy="' + f(P[1]) + '" r="5" fill="' + (color || INK) + '"/>'; }
  /** Đường ghi kích thước nằm ngang từ x1 đến x2. */
  function span(x1, x2, y) {
    return line([x1, y], [x2, y], { color: SOFT, w: 2 }) + line([x1, y - 7], [x1, y + 7], { color: SOFT, w: 2 }) + line([x2, y - 7], [x2, y + 7], { color: SOFT, w: 2 });
  }

  /* ---------- q04: bảng giá trị của P = (x + 2)/(x − 1) ---------- */
  var figTable = (function () {
    var x = [16, 84, 160, 236, 312, 384], y = [18, 66, 118], s = '';
    [['x', '−2', '0', '1', '3'], ['P', '0', '−2', null, '5/2']].forEach(function (row, r) {
      row.forEach(function (v, c) {
        var P = [(x[c] + x[c + 1]) / 2, (y[r] + y[r + 1]) / 2];
        s += '<rect x="' + x[c] + '" y="' + y[r] + '" width="' + (x[c + 1] - x[c]) + '" height="' + (y[r + 1] - y[r]) + '" fill="' + (c ? '#fff' : FILL) + '" stroke="' + SOFT + '" stroke-width="2"/>';
        if (v) s += label(P, v, { size: 24, italic: !c });
        else s += '<g class="undefined">' + line([P[0] - 9, P[1] - 9], [P[0] + 9, P[1] + 9], { color: RED, w: 4 }) + line([P[0] - 9, P[1] + 9], [P[0] + 9, P[1] - 9], { color: RED, w: 4 }) + '</g>';
      });
    });
    return fig(136, s, 'Bảng giá trị của phân thức P. Tại x = −2, P = 0. Tại x = 0, P = −2. Tại x = 1, ô của P có dấu gạch chéo. Tại x = 3, P = 5/2.',
      'A table of values of the fraction P. At x = −2, P = 0. At x = 0, P = −2. At x = 1 the P cell has a cross. At x = 3, P = 5/2.');
  })();

  /* ---------- q11: tấm bìa hình vuông cạnh 2x cắt đi hình vuông cạnh 6 ở góc; vẽ với x = 9 (cạnh 18), 1 cm = 10 đơn vị ---------- */
  var figCard = (function () {
    var k = 10, L = 120, T = 48, a = 18 * k, c = 6 * k, R = L + a, B = T + a, s = '';
    s += poly([[L, T], [R - c, T], [R - c, T + c], [R, T + c], [R, B], [L, B]], 'rest', FILL, BLUE);
    s += line([R - c, T], [R, T], { color: SOFT, w: 2, dash: true, cls: 'cut' }) + line([R, T], [R, T + c], { color: SOFT, w: 2, dash: true, cls: 'cut' });
    s += span(L, R, B + 20) + label([L + a / 2, B + 42], '2x (cm)') + label([L - 14, T + a / 2], '2x (cm)', { anchor: 'end' });
    s += label([R - c / 2, T - 16], '6 cm') + label([R + 12, T + c / 2], '6 cm', { anchor: 'start' });
    return fig(288, s, 'Tấm bìa hình vuông cạnh 2x (cm). Ở góc trên bên phải, một hình vuông cạnh 6 cm vẽ nét đứt đã bị cắt đi. Phần còn lại tô màu xanh.',
      'A square card with side 2x (cm). At the top right corner, a dashed square of side 6 cm has been cut away. The rest is shaded blue.');
  })();

  /* ---------- q22: nhà – trường, lúc đi 12 km/h, lúc về 8 km/h ---------- */
  function arrow(x1, x2, y, color, cls) {
    var d = x2 > x1 ? -12 : 12;
    return line([x1, y], [x2, y], { color: color, w: 4, cls: cls }) + line([x2, y], [x2 + d, y - 8], { color: color, w: 4 }) + line([x2, y], [x2 + d, y + 8], { color: color, w: 4 });
  }
  var figSchool = (function () {
    var A = [48, 102], B = [352, 102], s = '';
    s += label([200, 28], 'Lúc đi: 12 km/h', { color: BLUE }, 'Going: 12 km/h') + arrow(92, 300, 56, BLUE, 'go');
    s += line(A, B, { color: SOFT, w: 5 }) + dot(A) + dot(B) + label([48, 74], 'Nhà', {}, 'Home') + label([352, 74], 'Trường', {}, 'School');
    s += arrow(300, 92, 134, RED, 'back') + label([200, 164], 'Lúc về: 8 km/h', { color: RED }, 'Coming back: 8 km/h');
    return fig(186, s, 'Đoạn đường từ nhà đến trường. Mũi tên xanh từ nhà đến trường ghi 12 km/h, mũi tên đỏ từ trường về nhà ghi 8 km/h. Không ghi độ dài quãng đường.',
      'The road between home and school. A blue arrow from home to school is labelled 12 km/h; a red arrow from school to home is labelled 8 km/h. The distance is not given.');
  })();

  /* ---------- tl2: 24 km đường làng rồi 60 km quốc lộ, 1 km = 4 đơn vị ---------- */
  var figTrip = (function () {
    var k = 4, y = 88, A = [32, y], M = [32 + 24 * k, y], B = [M[0] + 60 * k, y], s = '';
    s += line(A, M, { color: '#b45309', w: 6, cls: 'village' }) + line(M, B, { color: BLUE, w: 6, cls: 'highway' }) + dot(A) + dot(M) + dot(B);
    s += label([20, 28], 'Trang trại', { anchor: 'start' }, 'Farm') + label([380, 28], 'Chợ', { anchor: 'end' }, 'Market');
    s += line([32, 48], [32, 76], { color: SOFT, w: 2, dash: true }) + line([368, 48], [368, 76], { color: SOFT, w: 2, dash: true });
    s += label([80, 62], 'x km/h', { color: '#b45309' }) + label([248, 62], '(x + 20) km/h', { color: BLUE });
    s += span(A[0], M[0], y + 24) + span(M[0], B[0], y + 24) + label([80, y + 46], '24 km') + label([248, y + 46], '60 km');
    return fig(156, s, 'Đường từ trang trại đến chợ gồm hai đoạn. Đoạn đầu dài 24 km, đi với vận tốc x km/h. Đoạn sau dài 60 km, đi với vận tốc x + 20 km/h.',
      'The road from the farm to the market has two parts. The first is 24 km at x km/h. The second is 60 km at x + 20 km/h.');
  })();

  /* ---------- câu hỏi ---------- */
  var FA = 'm8-fractions-alg', FO = 'm8-fractions-alg-ops';
  var groups = [
    { title: { vi: 'Phần 1 · Phân thức, điều kiện xác định, giá trị (Bài 21)', en: 'Part 1 · Fractions, where they are defined, their values (Lesson 21)' }, items: [
      // q01 · nhận biết · 4x − 9 = (4x − 9)/1.
      q('q01', 'explain', FA, 'Đa thức 4x − 9 cũng là một phân thức đại số. Mẫu thức của nó là gì?', 'The polynomial 4x − 9 is also an algebraic fraction. What is its denominator?', [
        o('Không có mẫu', 'None at all', 'Phân thức nào cũng có mẫu thức, chỉ là đôi khi mẫu không được viết ra. Con nghĩ xem chia một biểu thức cho số nào thì nó giữ nguyên.', 'Every fraction has a denominator, even when it is not written. Dividing by which number leaves an expression unchanged?'),   // lỗi: không thấy vạch phân số nên cho là không có mẫu
        o('Số 1', 'The number 1', 'Chia cho 1 thì đa thức không đổi, nên 4x − 9 = (4x − 9)/1.', 'Dividing by 1 changes nothing, so 4x − 9 = (4x − 9)/1.', true),
        o('Số 0', 'The number 0', 'Mẫu thức phải là đa thức khác 0, vì không chia được cho 0. Con tìm một số khác.', 'A denominator cannot be the zero polynomial, because you cannot divide by 0. Try another number.'),   // lỗi: nghĩ "không ghi" nghĩa là 0
        o('Số −9', 'The number −9', 'Số −9 là một hạng tử của tử thức. Con viết thêm vạch phân số dưới cả đa thức rồi xem mẫu là gì.', 'The −9 is a term of the numerator. Draw a fraction bar under the whole polynomial and see what goes below.')   // lỗi: lấy hạng tử tự do làm mẫu
      ], 'Mỗi đa thức được coi là một phân thức có mẫu thức bằng 1. Vì vậy 4x − 9 = (4x − 9)/1.', 'Every polynomial counts as a fraction with denominator 1. So 4x − 9 = (4x − 9)/1.'),
      // q02 · thông hiểu · (x + 6)(2x − 1) ≠ 0 ⇔ x ≠ −6 và x ≠ 1/2.
      q('q02', 'compute', FA, 'Điều kiện xác định của phân thức (2x − 3)/((x + 6)(2x − 1)) là gì?', 'For which x is the fraction (2x − 3)/((x + 6)(2x − 1)) defined?', [
        o('x ≠ 6 và x ≠ −1/2', 'x ≠ 6 and x ≠ −1/2', 'Hai số này bị ngược dấu. Con thay từng số vào mẫu thức xem mẫu có bằng 0 không.', 'Both signs are the wrong way round. Put each number into the denominator: does it give 0?'),   // lỗi: chuyển vế không đổi dấu
        o('x ≠ −6 và x ≠ 1', 'x ≠ −6 and x ≠ 1', 'Số thứ nhất đúng rồi. Với số thứ hai, từ 2x ≠ 1 con còn phải làm một bước nữa.', 'The first number is right. For the second, 2x ≠ 1 still needs one more step.'),   // lỗi: quên chia cho 2
        o('x ≠ −6 và x ≠ 1/2', 'x ≠ −6 and x ≠ 1/2', 'Tích ở mẫu khác 0 khi cả hai nhân tử x + 6 và 2x − 1 đều khác 0.', 'The product below is not 0 when both factors, x + 6 and 2x − 1, are not 0.', true),
        o('x ≠ 3/2', 'x ≠ 3/2', 'Số này làm tử thức bằng 0, và khi đó phân thức vẫn tính được. Con xét mẫu thức nhé.', 'This number makes the numerator 0, and the fraction still has a value there. Look at the denominator.')   // lỗi: đặt điều kiện cho tử thức
      ], 'Mẫu thức phải khác 0: (x + 6)(2x − 1) ≠ 0. Vậy x + 6 ≠ 0 và 2x − 1 ≠ 0, tức là x ≠ −6 và x ≠ 1/2.', 'The denominator must not be 0: (x + 6)(2x − 1) ≠ 0. So x + 6 ≠ 0 and 2x − 1 ≠ 0, that is x ≠ −6 and x ≠ 1/2.'),
      // q03 · đời sống · x − 3 = 0 ⇔ x = 3: không còn bạn nào.
      q('q03', 'real-world', FA, 'Giả sử nhóm có x bạn, hôm nay 3 bạn nghỉ. Chia đều 60 chiếc bánh cho các bạn có mặt, mỗi bạn được 60/(x − 3) chiếc. Phân thức này không xác định khi nào, và vì sao?', 'Suppose a group has x children and 3 are away today. Sharing 60 cakes equally among those present gives 60/(x − 3) each. When is this fraction undefined, and why?', [
        o('Khi x = 3, vì không còn bạn nào để chia bánh', 'When x = 3, as nobody is there to share', 'Có 3 bạn mà cả 3 bạn đều nghỉ thì số bạn có mặt là 0, không thể chia cho 0.', 'If all 3 children are away, nobody is present, and you cannot divide by 0.', true),
        o('Khi x = 0, vì cả nhóm không có một bạn nào', 'When x = 0, as the group has no children', 'Con thử thay x = 0 vào mẫu x − 3. Mẫu này có bằng 0 không?', 'Put x = 0 into the denominator x − 3. Is it 0?'),   // lỗi: chỉ xét x mà không xét cả mẫu x − 3
        o('Khi x = 63, vì mỗi bạn chỉ được một chiếc', 'When x = 63, as each child gets just one', 'Lúc đó phân thức vẫn có giá trị, vì chia được bình thường. Con tìm x làm phép chia không làm được.', 'The fraction still has a value then, because the division works. Find the x that makes the division impossible.'),   // lỗi: lẫn "không xác định" với "giá trị nhỏ"
        o('Khi x = 60, vì số bạn bằng đúng số bánh', 'When x = 60, as children and cakes are equal', 'Số bạn bằng số bánh không làm mẫu bằng 0. Con chỉ cần xét mẫu x − 3.', 'Having as many children as cakes does not make the denominator 0. Just look at x − 3.')   // lỗi: so tử với x
      ], 'Phân thức không xác định khi mẫu x − 3 = 0, tức là x = 3. Khi đó không có bạn nào có mặt nên không chia bánh được.', 'The fraction is undefined when x − 3 = 0, that is x = 3. Then nobody is present, so the cakes cannot be shared.'),
      // q04 · đọc bảng · P = (x + 2)/(x − 1): P(−2) = 0, P(0) = −2, P(3) = 5/2, x = 1 không xác định.
      q('q04', 'connect', FA, 'Trong bảng, dấu gạch chéo nghĩa là phân thức P không xác định tại giá trị đó của x. P là phân thức nào trong các phân thức sau?', 'In the table, the cross means that P is undefined at that value of x. Which of these fractions is P?', [
        o('(x − 1)/(x + 2)', '(x − 1)/(x + 2)', 'Phân thức này không xác định tại một số khác. Con xem ở cột có dấu gạch chéo, tử hay mẫu phải bằng 0.', 'This fraction is undefined at a different number. In the column with the cross, which part must be 0, top or bottom?'),   // lỗi: đổi chỗ tử và mẫu
        o('(x − 2)/(x + 1)', '(x − 2)/(x + 1)', 'Con thử thay x = 1 vào mẫu của phân thức này. Mẫu có bằng 0 như bảng cho biết không?', 'Put x = 1 into this denominator. Is it 0, as the table says?'),   // lỗi: nhầm dấu cả tử lẫn mẫu
        o('(x + 2)/(1 − x)', '(x + 2)/(1 − x)', 'Ô bằng 0 và ô gạch chéo thì khớp, nhưng chưa đủ để chọn. Con thử thêm x = 0 và để ý dấu của kết quả.', 'The zero and the cross both match, but that is not enough to decide. Also try x = 0 and watch the sign.'),   // lỗi: ngược dấu ở mẫu
        o('(x + 2)/(x − 1)', '(x + 2)/(x − 1)', 'Tử bằng 0 tại x = −2, mẫu bằng 0 tại x = 1, và hai giá trị còn lại cũng khớp.', 'The top is 0 at x = −2, the bottom is 0 at x = 1, and the other two values match too.', true)
      ], 'P không xác định tại x = 1 nên mẫu bằng 0 khi x = 1. P = 0 tại x = −2 nên tử bằng 0 khi x = −2. Thử lại (x + 2)/(x − 1): tại x = 0 được −2, tại x = 3 được 5/2.', 'P is undefined at x = 1, so the denominator is 0 there. P = 0 at x = −2, so the numerator is 0 there. Check (x + 2)/(x − 1): at x = 0 it is −2, at x = 3 it is 5/2.',
        figTable),
      // q05 · thông hiểu · (5 − 9)/(−6 + 1) = −4/−5 = 4/5.
      q('q05', 'compute', FA, 'Giá trị của phân thức (5 − x²)/(2x + 1) tại x = −3 bằng bao nhiêu?', 'What is the value of the fraction (5 − x²)/(2x + 1) at x = −3?', [
        o('−14/5', '−14/5', 'Con xem lại x² khi x = −3. Bình phương của một số âm là số dương hay số âm?', 'Check x² at x = −3. Is the square of a negative number positive or negative?'),   // lỗi: (−3)² = −9
        o('4/5', '4/5', 'Tử là 5 − 9 = −4, mẫu là −6 + 1 = −5, chia hai số âm được số dương.', 'The top is 5 − 9 = −4 and the bottom is −6 + 1 = −5; two negatives divide to a positive.', true),
        o('−4/5', '−4/5', 'Con tính lại dấu của mẫu, rồi nhớ xem một số âm chia cho một số âm thì mang dấu gì.', 'Check the sign of the denominator. What sign do you get when a negative is divided by a negative?'),   // lỗi: sai dấu khi chia hai số âm
        o('−4/7', '−4/7', 'Tử đúng rồi. Ở mẫu, con nhớ x đang là số âm khi tính 2x.', 'The top is right. In the denominator, remember that x is negative when you work out 2x.')   // lỗi: 2 · 3 + 1 = 7
      ], 'Tại x = −3, mẫu 2 · (−3) + 1 = −5 khác 0 nên tính được. Giá trị là (5 − (−3)²)/(−5) = (5 − 9)/(−5) = 4/5.', 'At x = −3 the denominator is 2 · (−3) + 1 = −5, not 0, so there is a value: (5 − (−3)²)/(−5) = (5 − 9)/(−5) = 4/5.')
    ] },
    { title: { vi: 'Phần 2 · Tính chất cơ bản, rút gọn, quy đồng (Bài 21–22)', en: 'Part 2 · Basic property, simplifying, common denominators (Lessons 21–22)' }, items: [
      // q06 · nhận biết · A/B = C/D ⇔ AD = BC.
      q('q06', 'explain', FA, 'Con muốn dùng định nghĩa để kiểm tra (x + 2)/(x − 5) và (x² + 2x)/(x² − 5x) có bằng nhau không. Con so sánh hai biểu thức nào?', 'You want to use the definition to check whether (x + 2)/(x − 5) equals (x² + 2x)/(x² − 5x). Which two expressions do you compare?', [
        o('(x + 2)(x² − 5x) và (x − 5)(x² + 2x)', '(x + 2)(x² − 5x) and (x − 5)(x² + 2x)', 'Đây là hai tích chéo: tử này nhân với mẫu kia.', 'These are the cross products: each numerator times the other denominator.', true),
        o('(x + 2)(x² + 2x) và (x − 5)(x² − 5x)', '(x + 2)(x² + 2x) and (x − 5)(x² − 5x)', 'Hai tích này là tử nhân tử, mẫu nhân mẫu, giống khi nhân hai phân thức. Kiểm tra bằng nhau thì phải nhân chéo.', 'These are top times top and bottom times bottom, as in multiplying fractions. To test equality, multiply across.'),   // lỗi: lẫn với quy tắc nhân
        o('(x + 2)(x − 5) và (x² + 2x)(x² − 5x)', '(x + 2)(x − 5) and (x² + 2x)(x² − 5x)', 'Mỗi tích này chỉ dùng tử và mẫu của cùng một phân thức. Con lấy tử của phân thức này nhân với mẫu của phân thức kia.', 'Each product uses the top and bottom of the same fraction. Take one numerator with the other denominator.'),   // lỗi: nhân tử với mẫu của cùng một phân thức
        o('x + 2 và x² + 2x', 'x + 2 and x² + 2x', 'Hai tử khác nhau thì hai phân thức vẫn có thể bằng nhau, như 1/2 và 3/6. Con phải dùng cả bốn đa thức.', 'Fractions can be equal even when their numerators differ, like 1/2 and 3/6. You need all four polynomials.')   // lỗi: chỉ so tử với tử
      ], 'A/B = C/D khi A · D = B · C. Ở đây cả hai tích đều bằng x(x + 2)(x − 5), nên hai phân thức bằng nhau (với x ≠ 0 và x ≠ 5).', 'A/B = C/D when A · D = B · C. Here both products equal x(x + 2)(x − 5), so the fractions are equal (for x ≠ 0 and x ≠ 5).'),
      // q07 · thông hiểu · −(x − 6)/(x + 1) = (6 − x)/(x + 1).
      q('q07', 'explain', FA, 'Với x ≠ −1, phân thức nào bằng −(x − 6)/(x + 1)?', 'For x ≠ −1, which fraction equals −(x − 6)/(x + 1)?', [
        o('(−x − 6)/(x + 1)', '(−x − 6)/(x + 1)', 'Ở đây mới đổi dấu hạng tử x. Muốn đổi dấu một đa thức thì phải đổi dấu mọi hạng tử của nó.', 'Only the x changed sign here. To change the sign of a polynomial, change every term.'),   // lỗi: chỉ đổi dấu hạng tử đầu
        o('(x + 6)/(x + 1)', '(x + 6)/(x + 1)', 'Ở đây mới đổi dấu số 6, còn x vẫn giữ nguyên. Con thử thay x = 0 vào cả hai biểu thức để so.', 'Only the 6 changed sign here; the x did not. Put x = 0 into both expressions and compare.'),   // lỗi: chỉ đổi dấu hạng tử sau
        o('(6 − x)/(x + 1)', '(6 − x)/(x + 1)', 'Dấu trừ đưa vào tử thức, nên cả x và −6 đều đổi dấu.', 'The minus goes into the numerator, so both x and −6 change sign.', true),
        o('(6 − x)/(−x − 1)', '(6 − x)/(−x − 1)', 'Đổi dấu cả tử lẫn mẫu thì phân thức không đổi, nên dấu trừ ban đầu chưa được dùng tới.', 'Changing the sign of both top and bottom leaves the fraction as it was, so the minus in front has not been used.')   // lỗi: đổi dấu cả tử và mẫu
      ], 'Đưa dấu trừ vào tử: −(x − 6) = −x + 6 = 6 − x, mẫu giữ nguyên. Vậy phân thức bằng (6 − x)/(x + 1).', 'Take the minus into the numerator: −(x − 6) = −x + 6 = 6 − x, and keep the denominator. So the fraction is (6 − x)/(x + 1).'),
      // q08 · vận dụng · x · A = 3(2x² + 10x) ⇒ A = 6x + 30.
      q('q08', 'compute', FA, 'Với x ≠ 0 và x ≠ −5, đa thức A nào thoả mãn (2x² + 10x)/A = x/3?', 'For x ≠ 0 and x ≠ −5, which polynomial A satisfies (2x² + 10x)/A = x/3?', [
        o('A = 2x + 10', 'A = 2x + 10', 'Tử đã được chia cho x. Con xem mẫu 3 phải nhân với gì thì mới được A.', 'The top was divided by x. What must the 3 below be multiplied by to give A?'),   // lỗi: quên nhân tử 3
        o('A = 6x + 10', 'A = 6x + 10', 'Khi nhân 3 với một tổng, con nhân 3 với từng hạng tử của tổng đó.', 'When you multiply a sum by 3, multiply every term of it by 3.'),   // lỗi: chỉ nhân 3 với hạng tử đầu
        o('A = 6x² + 30x', 'A = 6x² + 30x', 'Đây là tích 3 · (2x² + 10x), tức là x · A. Con còn một bước nữa để tìm A.', 'This is 3 · (2x² + 10x), which equals x · A. One more step gives A.'),   // lỗi: quên chia cho x
        o('A = 6x + 30', 'A = 6x + 30', 'Tử 2x² + 10x bằng x nhân với 2x + 10, nên mẫu A bằng 3 nhân với 2x + 10.', 'The top 2x² + 10x is x times 2x + 10, so A is 3 times 2x + 10.', true)
      ], 'Hai phân thức bằng nhau nên x · A = 3(2x² + 10x) = 6x² + 30x. Chia cho x được A = 6x + 30.', 'The fractions are equal, so x · A = 3(2x² + 10x) = 6x² + 30x. Dividing by x gives A = 6x + 30.'),
      // q09 · tìm lỗi · tử chia 2, mẫu chia 4; đúng: (2x + 6)/(4x − 8) = (x + 3)/(2x − 4).
      q('q09', 'find-error', FA, 'Với x ≠ 2, Long viết (2x + 6)/(4x − 8) = (x + 3)/(x − 2). Long sai ở đâu?', 'For x ≠ 2, Long writes (2x + 6)/(4x − 8) = (x + 3)/(x − 2). Where is the mistake?', [
        o('Tử chia cho 2 phải được x + 6', 'The top divided by 2 is x + 6', 'Chia một tổng cho 2 thì chia cả hai hạng tử. Tử của Long đúng rồi, con so số chia ở tử với số chia ở mẫu.', 'Dividing a sum by 2 divides both terms, so Long’s top is fine. Compare the number used above with the one used below.'),   // lỗi: chỉ chia hạng tử đầu
        o('Tử và mẫu bị chia cho hai số khác nhau', 'Top and bottom were divided by different numbers', 'Long chia tử cho 2 nhưng chia mẫu cho 4, nên phân thức mới không bằng phân thức cũ.', 'Long divided the top by 2 but the bottom by 4, so the new fraction is not equal to the old one.', true),
        o('Không được chia tử và mẫu cho một số', 'Top and bottom may not be divided by a number', 'Được chứ, miễn là cả tử và mẫu cùng chia hết cho số đó. Con xem Long chia có đúng điều kiện này không.', 'They may, as long as the same number divides both. Check whether Long kept to that.'),   // lỗi: tưởng nhân tử chung phải có chữ
        o('Long quên gạch x ở cả tử và mẫu', 'Long forgot to cross out x above and below', 'Trong x + 3 và x − 2, x là hạng tử chứ không phải nhân tử, nên không gạch được.', 'In x + 3 and x − 2, x is a term and not a factor, so it cannot be crossed out.')   // lỗi: rút gọn hạng tử
      ], 'Tử và mẫu phải chia cho cùng một nhân tử chung. Chia cả hai cho 2 thì (2x + 6)/(4x − 8) = (x + 3)/(2x − 4).', 'Top and bottom must be divided by the same common factor. Dividing both by 2 gives (2x + 6)/(4x − 8) = (x + 3)/(2x − 4).'),
      // q10 · thông hiểu · 3x(x − 9)/((9 − x)(9 + x)) = −3x/(x + 9).
      q('q10', 'compute', FA, 'Rút gọn phân thức (3x² − 27x)/(81 − x²), với x ≠ 9 và x ≠ −9.', 'Simplify the fraction (3x² − 27x)/(81 − x²), where x ≠ 9 and x ≠ −9.', [
        o('−3x/(x + 9)', '−3x/(x + 9)', 'Tử là 3x(x − 9), mẫu là (9 − x)(9 + x), mà x − 9 = −(9 − x).', 'The top is 3x(x − 9), the bottom is (9 − x)(9 + x), and x − 9 = −(9 − x).', true),
        o('3x/(x + 9)', '3x/(x + 9)', 'Hai nhân tử x − 9 và 9 − x chưa giống hệt nhau. Con xem chúng hơn kém nhau ở dấu thế nào.', 'The factors x − 9 and 9 − x are not quite the same. How do their signs differ?'),   // lỗi: coi x − 9 và 9 − x bằng nhau
        o('3x/(9 − x)', '3x/(9 − x)', 'Con xem lại nhân tử nào của mẫu bị rút gọn với x − 9, nhân tử nào được giữ lại.', 'Check which factor of the bottom cancels with x − 9 and which one stays.'),   // lỗi: rút gọn nhầm nhân tử của mẫu
        o('−3/(x + 9)', '−3/(x + 9)', 'Đặt nhân tử chung ở tử thì ra 3x, không chỉ ra 3. Con phân tích lại 3x² − 27x.', 'The common factor of the top is 3x, not just 3. Factor 3x² − 27x again.')   // lỗi: đặt thiếu nhân tử x
      ], '(3x² − 27x)/(81 − x²) = 3x(x − 9)/((9 − x)(9 + x)) = −3x(9 − x)/((9 − x)(9 + x)) = −3x/(x + 9).', '(3x² − 27x)/(81 − x²) = 3x(x − 9)/((9 − x)(9 + x)) = −3x(9 − x)/((9 − x)(9 + x)) = −3x/(x + 9).'),
      // q11 · vận dụng · (4x² − 36)/(x + 3) = 4(x − 3) = 4x − 12.
      q('q11', 'real-world', FA, 'Tấm bìa hình vuông cạnh 2x (cm), x > 3, bị cắt đi một hình vuông cạnh 6 cm như hình. Một hình chữ nhật có diện tích bằng phần bìa còn lại và có một cạnh dài x + 3 (cm). Cạnh kia dài bao nhiêu xăng-ti-mét?', 'A square card of side 2x (cm), x > 3, has a 6 cm square cut away as shown. A rectangle has the same area as the remaining card, and one side is x + 3 (cm). How many centimetres long is the other side?', [
        o('4x + 12', '4x + 12', 'Diện tích phần còn lại có hai nhân tử chứa x. Con xem nhân tử nào mất đi khi chia cho x + 3.', 'The remaining area has two factors with x. Which one goes away when you divide by x + 3?'),   // lỗi: rút gọn nhầm nhân tử x − 3
        o('2x − 6', '2x − 6', 'Đúng là (2x − 6)(2x + 6), nhưng 2x + 6 chia cho x + 3 chưa phải bằng 1. Con tính lại thương đó.', 'It is (2x − 6)(2x + 6), but 2x + 6 divided by x + 3 is not 1. Work out that quotient again.'),   // lỗi: coi 2x + 6 và x + 3 như nhau
        o('4x − 12', '4x − 12', 'Phần còn lại có diện tích 4x² − 36 = 4(x − 3)(x + 3), chia cho x + 3 là được.', 'The remaining area is 4x² − 36 = 4(x − 3)(x + 3); then divide by x + 3.', true),
        o('x − 3', 'x − 3', 'Con phân tích lại 4x² − 36. Ngoài hai nhân tử chứa x còn một nhân tử bằng số.', 'Factor 4x² − 36 again. Besides the two factors with x there is a number factor.')   // lỗi: bỏ quên nhân tử 4
      ], 'Diện tích còn lại là (2x)² − 6² = 4x² − 36 (cm²). Cạnh kia bằng (4x² − 36)/(x + 3) = 4(x − 3)(x + 3)/(x + 3) = 4x − 12 (cm).', 'The remaining area is (2x)² − 6² = 4x² − 36 (cm²). The other side is (4x² − 36)/(x + 3) = 4(x − 3)(x + 3)/(x + 3) = 4x − 12 (cm).',
        figCard),
      // q12 · thông hiểu · 4(x − 3) và (x − 3)² ⇒ MTC 4(x − 3)².
      q('q12', 'compute', FA, 'Mẫu thức chung gọn nhất của x/(4x − 12) và 5/(x² − 6x + 9) là gì?', 'What is the simplest common denominator of x/(4x − 12) and 5/(x² − 6x + 9)?', [
        o('4(x − 3)', '4(x − 3)', 'Con thử chia nó cho x² − 6x + 9 xem có chia hết không. Mỗi nhân tử phải lấy với số mũ cao nhất.', 'Try dividing it by x² − 6x + 9. Does it go exactly? Take each factor with its highest power.'),   // lỗi: lấy số mũ thấp nhất
        o('(x − 3)²', '(x − 3)²', 'Mẫu này chưa chia hết cho 4x − 12. Con xem lại nhân tử bằng số.', 'This is not divisible by 4x − 12. Check the number factor.'),   // lỗi: bỏ quên hệ số 4
        o('4(x − 3)³', '4(x − 3)³', 'Lấy tích hai mẫu thì vẫn quy đồng được nhưng chưa gọn nhất. Con xem hai mẫu có nhân tử nào chung.', 'The product of the two works, but it is not the simplest. Which factor do the two share?'),   // lỗi: nhân luôn hai mẫu với nhau
        o('4(x − 3)²', '4(x − 3)²', 'Hai mẫu là 4(x − 3) và (x − 3)², nên lấy số 4 và luỹ thừa bậc hai của x − 3.', 'The denominators are 4(x − 3) and (x − 3)², so take 4 and the second power of x − 3.', true)
      ], '4x − 12 = 4(x − 3) và x² − 6x + 9 = (x − 3)². Lấy nhân tử 4 và x − 3 với số mũ cao nhất là 2, được 4(x − 3)².', '4x − 12 = 4(x − 3) and x² − 6x + 9 = (x − 3)². Take 4, and x − 3 with its highest power 2, to get 4(x − 3)².')
    ] },
    { title: { vi: 'Phần 3 · Phép cộng và phép trừ phân thức (Bài 23)', en: 'Part 3 · Adding and subtracting fractions (Lesson 23)' }, items: [
      // q13 · thông hiểu · 7x/(x − 4) − 28/(x − 4) = 7.
      q('q13', 'compute', FO, 'Tính 7x/(x − 4) + 28/(4 − x), với x ≠ 4.', 'Work out 7x/(x − 4) + 28/(4 − x), where x ≠ 4.', [
        o('7', '7', 'Đổi 28/(4 − x) thành −28/(x − 4) thì tử là 7x − 28 = 7(x − 4).', 'Rewrite 28/(4 − x) as −28/(x − 4); the top becomes 7x − 28 = 7(x − 4).', true),
        o('(7x + 28)/(x − 4)', '(7x + 28)/(x − 4)', 'Hai mẫu x − 4 và 4 − x đối nhau, chưa phải cùng mẫu. Con đổi dấu một phân thức trước rồi hãy cộng.', 'The denominators x − 4 and 4 − x are opposites, not the same. Change the sign of one fraction before adding.'),   // lỗi: coi hai mẫu đối nhau là cùng mẫu
        o('7x − 28', '7x − 28', 'Đó mới là tử thức. Cộng phân thức cùng mẫu thì phải giữ lại mẫu, rồi rút gọn.', 'That is only the numerator. When adding, keep the common denominator, then simplify.'),   // lỗi: bỏ mất mẫu
        o('−7', '−7', 'Con xem lại phân thức nào phải đổi dấu để cả hai cùng có mẫu x − 4.', 'Check which fraction has to change sign so that both have the denominator x − 4.')   // lỗi: đổi dấu nhầm phân thức
      ], '28/(4 − x) = −28/(x − 4). Vậy tổng bằng (7x − 28)/(x − 4) = 7(x − 4)/(x − 4) = 7.', '28/(4 − x) = −28/(x − 4). So the sum is (7x − 28)/(x − 4) = 7(x − 4)/(x − 4) = 7.'),
      // q14 · thông hiểu · 14x/(12x²) − 15/(12x²).
      q('q14', 'compute', FO, 'Tính 7/(6x) − 5/(4x²), với x ≠ 0.', 'Work out 7/(6x) − 5/(4x²), where x ≠ 0.', [
        o('(14x − 5)/(12x²)', '(14x − 5)/(12x²)', 'Phân thức thứ nhất quy đồng đúng. Còn phân thức thứ hai, con đã nhân tử với nhân tử phụ chưa?', 'The first fraction is done correctly. Did the second numerator get multiplied by its extra factor?'),   // lỗi: quên nhân tử thứ hai với 3
        o('(14x − 15)/(12x²)', '(14x − 15)/(12x²)', 'Mẫu chung là 12x², hai nhân tử phụ lần lượt là 2x và 3.', 'The common denominator is 12x², and the extra factors are 2x and 3.', true),
        o('1/(6x²)', '1/(6x²)', 'Đổi mẫu thành 12x² thì tử cũng phải nhân theo, không thể lấy luôn 7 − 5.', 'When the denominator becomes 12x², the numerators must be multiplied too. You cannot just take 7 − 5.'),   // lỗi: (7 − 5)/(12x²)
        o('2/(6x − 4x²)', '2/(6x − 4x²)', 'Không được trừ tử với tử, mẫu với mẫu. Con tìm mẫu thức chung của 6x và 4x² trước.', 'You cannot subtract top from top and bottom from bottom. First find a common denominator of 6x and 4x².')   // lỗi: trừ cả tử lẫn mẫu
      ], 'Mẫu thức chung (MTC) là 12x². 7/(6x) = 14x/(12x²), 5/(4x²) = 15/(12x²), nên hiệu bằng (14x − 15)/(12x²).', 'The common denominator is 12x². 7/(6x) = 14x/(12x²) and 5/(4x²) = 15/(12x²), so the difference is (14x − 15)/(12x²).'),
      // q15 · tìm lỗi · đúng: (5x − 1 − 2x + 7)/(x + 3) = (3x + 6)/(x + 3).
      q('q15', 'find-error', FO, 'Với x ≠ −3, Trang viết (5x − 1)/(x + 3) − (2x − 7)/(x + 3) = (5x − 1 − 2x − 7)/(x + 3) = (3x − 8)/(x + 3). Trang sai ở đâu?', 'For x ≠ −3, Trang writes (5x − 1)/(x + 3) − (2x − 7)/(x + 3) = (5x − 1 − 2x − 7)/(x + 3) = (3x − 8)/(x + 3). Where is the mistake?', [
        o('Phải trừ cả hai mẫu cho nhau', 'The denominators should be subtracted too', 'Trừ hai phân thức cùng mẫu thì giữ nguyên mẫu, nên mẫu của Trang đúng. Con xem kĩ các dấu ở tử.', 'With equal denominators you keep the denominator, so that part is right. Look closely at the signs on top.'),   // lỗi: trừ cả mẫu
        o('Phải quy đồng mẫu thức trước khi trừ', 'A common denominator was needed first', 'Hai phân thức đã có sẵn cùng mẫu x + 3 rồi. Con xem kĩ các dấu ở tử.', 'Both already have the denominator x + 3. Look closely at the signs on top.'),   // lỗi: quy đồng cả khi đã cùng mẫu
        o('Chưa đổi dấu số 7 khi bỏ ngoặc', 'The sign of the 7 was not changed', 'Trừ cả 2x − 7 nên bỏ ngoặc phải ra −2x + 7.', 'All of 2x − 7 is subtracted, so removing the brackets gives −2x + 7.', true),
        o('Tính 5x − 2x sai, phải ra 7x', '5x − 2x is wrong and should be 7x', 'Phép tính 5x − 2x = 3x của Trang đúng. Con xem lại bước bỏ ngoặc ngay trước đó.', 'Trang’s 5x − 2x = 3x is right. Look at the step before it, where the brackets were removed.')   // lỗi: cộng thay vì trừ
      ], 'Trước ngoặc có dấu trừ thì mọi hạng tử trong ngoặc đều đổi dấu: 5x − 1 − (2x − 7) = 5x − 1 − 2x + 7 = 3x + 6. Kết quả đúng là (3x + 6)/(x + 3).', 'A minus in front of brackets changes the sign of every term inside: 5x − 1 − (2x − 7) = 5x − 1 − 2x + 7 = 3x + 6. The right result is (3x + 6)/(x + 3).'),
      // q16 · thông hiểu · A − (A − B) = B, A = 6/(x + 7), B = x/(x − 2).
      q('q16', 'compute', FO, 'Rút gọn 6/(x + 7) − [6/(x + 7) − x/(x − 2)], với x ≠ −7 và x ≠ 2.', 'Simplify 6/(x + 7) − [6/(x + 7) − x/(x − 2)], where x ≠ −7 and x ≠ 2.', [
        o('−x/(x − 2)', '−x/(x − 2)', 'Phân thức đầu triệt tiêu đúng rồi. Con xem lại dấu của phân thức cuối khi bỏ ngoặc vuông.', 'The first fraction cancels correctly. Check the sign of the last one when the brackets go.'),   // lỗi: không đổi dấu số hạng thứ hai trong ngoặc
        o('12/(x + 7) + x/(x − 2)', '12/(x + 7) + x/(x − 2)', 'Trước ngoặc vuông có dấu trừ, nên 6/(x + 7) ở trong ngoặc cũng phải đổi dấu.', 'There is a minus before the brackets, so the 6/(x + 7) inside must change sign too.'),   // lỗi: không đổi dấu số hạng thứ nhất trong ngoặc
        o('0', '0', 'Chỉ có hai phân thức 6/(x + 7) triệt tiêu nhau. Con xem còn lại gì.', 'Only the two copies of 6/(x + 7) cancel. See what is left.'),   // lỗi: cho rằng triệt tiêu hết
        o('x/(x − 2)', 'x/(x − 2)', 'Bỏ ngoặc và đổi dấu cả hai số hạng bên trong thì hai phân thức 6/(x + 7) triệt tiêu.', 'Removing the brackets changes both signs inside, and the two copies of 6/(x + 7) cancel.', true)
      ], 'Bỏ ngoặc có dấu trừ đứng trước: 6/(x + 7) − 6/(x + 7) + x/(x − 2) = x/(x − 2).', 'Remove the brackets that follow a minus: 6/(x + 7) − 6/(x + 7) + x/(x − 2) = x/(x − 2).'),
      // q17 · đời sống · 360/(x − 2) − 360/x = 720/(x(x − 2)).
      q('q17', 'real-world', FO, 'Giả sử một xưởng định đóng 360 thùng hàng trong x ngày (x > 2) nhưng làm xong sớm 2 ngày. Mỗi ngày xưởng đóng nhiều hơn dự định bao nhiêu thùng?', 'Suppose a workshop planned to pack 360 crates in x days (x > 2) but finished 2 days early. How many more crates than planned did it pack each day?', [
        o('360/(x − 2)', '360/(x − 2)', 'Đây là số thùng đóng được mỗi ngày trong thực tế. Đề hỏi nhiều hơn dự định bao nhiêu, nên còn một phép trừ.', 'This is how many were actually packed each day. The question asks how many more than planned, so one subtraction is left.'),   // lỗi: dừng ở năng suất thực tế
        o('720/(x(x − 2))', '720/(x(x − 2))', 'Lấy số thùng mỗi ngày thực tế 360/(x − 2) trừ đi số thùng mỗi ngày dự định 360/x.', 'Take the actual daily number 360/(x − 2) and subtract the planned daily number 360/x.', true),
        o('−720/(x(x − 2))', '−720/(x(x − 2))', 'Biểu thức này luôn âm khi x > 2. Con xem số nào lớn hơn, dự định hay thực tế, rồi đặt nó lên trước.', 'This is always negative when x > 2. Which is larger, the plan or the actual number? Put that one first.'),   // lỗi: trừ ngược
        o('180', '180', 'Con số này là 360 chia cho 2 ngày xong sớm, chưa dùng đến x. Con tính riêng số thùng mỗi ngày theo dự định và theo thực tế.', 'This is 360 divided by the 2 days saved, and x is not used. Find the planned and the actual daily numbers separately.')   // lỗi: 360 : 2
      ], 'Dự định mỗi ngày 360/x thùng, thực tế mỗi ngày 360/(x − 2) thùng. Hiệu là (360x − 360(x − 2))/(x(x − 2)) = 720/(x(x − 2)).', 'The plan was 360/x crates a day; the actual number was 360/(x − 2). The difference is (360x − 360(x − 2))/(x(x − 2)) = 720/(x(x − 2)).')
    ] },
    { title: { vi: 'Phần 4 · Phép nhân, phép chia và vận dụng (Bài 24)', en: 'Part 4 · Multiplying, dividing and applying (Lesson 24)' }, items: [
      // q18 · thông hiểu · 9x²(x + 4)/((x − 4)(x + 4) · 6x) = 3x/(2(x − 4)).
      q('q18', 'compute', FO, 'Rút gọn tích 9x²/(x² − 16) · (x + 4)/(6x), với x ≠ 0, x ≠ 4 và x ≠ −4.', 'Simplify the product 9x²/(x² − 16) · (x + 4)/(6x), where x ≠ 0, x ≠ 4 and x ≠ −4.', [
        o('3x/(2x − 8)', '3x/(2x − 8)', 'Rút gọn cho 3x và cho x + 4, mẫu còn lại 2(x − 4).', 'Cancel 3x and x + 4; the bottom that is left is 2(x − 4).', true),
        o('3x/(2x + 8)', '3x/(2x + 8)', 'Con xem lại nhân tử nào của x² − 16 bị rút gọn với x + 4.', 'Check which factor of x² − 16 cancels with x + 4.'),   // lỗi: giữ lại nhầm x + 4
        o('3x/(2x − 4)', '3x/(2x − 4)', 'Mẫu còn lại là số 2 nhân với cả một hiệu. Con nhân 2 với từng hạng tử.', 'The bottom is 2 times a whole difference. Multiply each term by 2.'),   // lỗi: chỉ nhân 2 với x
        o('3x²/(2x − 8)', '3x²/(2x − 8)', 'Con xem lại x² chia cho x còn gì. Mẫu 6x có một nhân tử x.', 'Check what x² divided by x leaves. The denominator 6x has a factor x.')   // lỗi: quên rút gọn x
      ], 'Tích bằng 9x²(x + 4)/((x − 4)(x + 4) · 6x) = 3x/(2(x − 4)) = 3x/(2x − 8).', 'The product is 9x²(x + 4)/((x − 4)(x + 4) · 6x) = 3x/(2(x − 4)) = 3x/(2x − 8).'),
      // q19 · vận dụng · (x − 6)/x² · 5x/(6 − x) = −5/x.
      q('q19', 'compute', FO, 'Tính [(x − 6)/x²] : [(6 − x)/(5x)], với x ≠ 0 và x ≠ 6.', 'Work out [(x − 6)/x²] : [(6 − x)/(5x)], where x ≠ 0 and x ≠ 6.', [
        o('5/x', '5/x', 'Con xem kĩ x − 6 và 6 − x. Hai đa thức này đối nhau, nên thương của chúng chưa phải là 1.', 'Look closely at x − 6 and 6 − x. They are opposites, so their quotient is not 1.'),   // lỗi: coi x − 6 và 6 − x bằng nhau
        o('−x/5', '−x/5', 'Con xem lại đã nghịch đảo phân thức nào. Giữ nguyên phân thức đứng trước, chỉ nghịch đảo phân thức chia.', 'Check which fraction was turned over. Keep the first one and flip only the divisor.'),   // lỗi: nghịch đảo số bị chia
        o('−(x − 6)²/(5x³)', '−(x − 6)²/(5x³)', 'Đây là kết quả của phép nhân. Muốn chia thì phải lấy nghịch đảo của phân thức thứ hai trước.', 'This is the result of multiplying. To divide, first turn the second fraction over.'),   // lỗi: nhân luôn, không nghịch đảo
        o('−5/x', '−5/x', 'Nhân với nghịch đảo 5x/(6 − x), rồi dùng x − 6 = −(6 − x).', 'Multiply by the reciprocal 5x/(6 − x), then use x − 6 = −(6 − x).', true)
      ], '[(x − 6)/x²] · [5x/(6 − x)] = −5x(6 − x)/(x²(6 − x)) = −5/x.', '[(x − 6)/x²] · [5x/(6 − x)] = −5x(6 − x)/(x²(6 − x)) = −5/x.'),
      // q20 · tìm lỗi · đúng: 8/x · x/(x + 1) · (x + 1)/2 = 4.
      q('q20', 'find-error', FO, 'Với x ≠ 0 và x ≠ −1, Quân viết: [8/x] : [(x + 1)/x] · [(x + 1)/2] = [8/x] : [(x + 1)²/(2x)] = 16/(x + 1)². Quân sai ở đâu?', 'For x ≠ 0 and x ≠ −1, Quan writes: [8/x] : [(x + 1)/x] · [(x + 1)/2] = [8/x] : [(x + 1)²/(2x)] = 16/(x + 1)². Where is the mistake?', [
        o('Chưa quy đồng mẫu thức của ba phân thức', 'The three fractions had no common denominator', 'Nhân, chia phân thức không cần quy đồng. Con xem Quân làm phép tính nào trước.', 'Multiplying and dividing need no common denominator. Which operation did Quan do first?'),   // lỗi: lẫn với phép cộng, trừ
        o('Phải nghịch đảo cả phân thức cuối cùng', 'The last fraction should be flipped as well', 'Phân thức cuối đứng sau dấu nhân nên giữ nguyên. Con xem Quân làm phép tính nào trước.', 'The last fraction follows a multiplication sign, so it stays as it is. Which operation did Quan do first?'),   // lỗi: nghịch đảo mọi phân thức đứng sau
        o('Làm phép nhân trước phép chia đứng bên trái', 'Multiplied before the division on its left', 'Chỉ có nhân và chia thì phải làm lần lượt từ trái sang phải.', 'With only multiplication and division, work from left to right.', true),
        o('Tính sai tích của hai phân thức cuối', 'The product of the last two is wrong', 'Tích (x + 1)/x · (x + 1)/2 đúng là (x + 1)²/(2x). Con xem có nên tính tích này trước hay không.', '(x + 1)/x · (x + 1)/2 really is (x + 1)²/(2x). But should this product come first?')   // lỗi: tưởng bước nhân bị sai
      ], 'Làm từ trái sang phải: [8/x] : [(x + 1)/x] = 8/(x + 1), rồi 8/(x + 1) · (x + 1)/2 = 4.', 'Go from left to right: [8/x] : [(x + 1)/x] = 8/(x + 1), then 8/(x + 1) · (x + 1)/2 = 4.'),
      // q21 · vận dụng · (x + 3)/2 − (x − 3)/2 = 3.
      q('q21', 'compute', FO, 'Rút gọn [1/(x − 3) − 1/(x + 3)] · (x² − 9)/2, với x ≠ 3 và x ≠ −3.', 'Simplify [1/(x − 3) − 1/(x + 3)] · (x² − 9)/2, where x ≠ 3 and x ≠ −3.', [
        o('3', '3', 'Nhân phân phối được (x + 3)/2 − (x − 3)/2, hai hạng tử chứa x triệt tiêu.', 'Multiplying out gives (x + 3)/2 − (x − 3)/2, and the x terms cancel.', true),
        o('0', '0', 'Con xem lại dấu ở tử khi trừ phân thức thứ hai. Các số hạng bằng số có triệt tiêu nhau không?', 'Check the signs on top when the second fraction is subtracted. Do the number terms really cancel?'),   // lỗi: x + 3 − x − 3 = 0
        o('x', 'x', 'Kết quả này ứng với phép cộng trong ngoặc. Con đọc lại dấu giữa hai phân thức.', 'This matches adding inside the brackets. Read the sign between the two fractions again.'),   // lỗi: cộng thay vì trừ
        o('6', '6', 'Gần xong rồi. Con xem mẫu số 2 ở phân thức cuối đã được dùng chưa.', 'Nearly there. Has the 2 under the last fraction been used?')   // lỗi: quên chia cho 2
      ], 'Trong ngoặc: (x + 3 − (x − 3))/((x − 3)(x + 3)) = 6/(x² − 9). Nhân với (x² − 9)/2 được 6/2 = 3.', 'Inside the brackets: (x + 3 − (x − 3))/((x − 3)(x + 3)) = 6/(x² − 9). Multiplying by (x² − 9)/2 gives 6/2 = 3.'),
      // q22 · tưởng thiếu dữ kiện · 2s : (s/12 + s/8) = 48/5 = 9,6.
      q('q22', 'what-if', FO, 'Giả sử An đạp xe từ nhà đến trường rồi về theo đường cũ với hai vận tốc như hình. Có tính được vận tốc trung bình cả đi lẫn về không?', 'Suppose An cycles from home to school and back along the same road at the two speeds shown. Can we find the average speed for the whole trip?', [
        o('Không, vì chưa biết quãng đường dài bao nhiêu', 'No, because the distance is not known', 'Con thử gọi quãng đường là s (km), viết tổng quãng đường chia cho tổng thời gian rồi rút gọn. Xem s có còn lại không.', 'Call the distance s (km), write total distance over total time, and simplify. Does s stay?'),   // lỗi: tưởng thiếu dữ kiện
        o('Có, 9,6 km/h, vì quãng đường rút gọn được', 'Yes, 9.6 km/h, because the distance cancels', 'Gọi quãng đường là s thì vận tốc trung bình là 2s : (s/12 + s/8), và s rút gọn hết.', 'With distance s, the average speed is 2s : (s/12 + s/8), and s cancels out.', true),
        o('Có, 10 km/h, vì đó là trung bình cộng', 'Yes, 10 km/h, because that is the mean', 'Lúc về đi chậm hơn nên mất nhiều thời gian hơn, hai vận tốc không đóng góp như nhau. Con lấy tổng quãng đường chia cho tổng thời gian.', 'The slower way back takes longer, so the two speeds do not count equally. Divide total distance by total time.'),   // lỗi: lấy trung bình cộng hai vận tốc
        o('Có, 4,8 km/h, vì chia cho tổng thời gian', 'Yes, 4.8 km/h, dividing by the total time', 'Chia cho tổng thời gian là đúng, nhưng con xem lại tổng quãng đường. An đi cả lượt đi và lượt về.', 'Dividing by total time is right, but check the total distance. An went there and came back.')   // lỗi: lấy s thay vì 2s
      ], 'Gọi quãng đường là s (km), s > 0. Tổng thời gian là s/12 + s/8 = 5s/24 (giờ). Vận tốc trung bình là 2s : (5s/24) = 48/5 = 9,6 (km/h), không phụ thuộc vào s.', 'Let the distance be s (km), s > 0. The total time is s/12 + s/8 = 5s/24 hours. The average speed is 2s : (5s/24) = 48/5 = 9.6 km/h, whatever s is.',
        figSchool)
    ] }
  ];

  /* ---------- tự luận: lời giải từng bước kèm điểm từng ý ---------- */
  var written = [
    // tl1 · P = 2x/(x + 4); P(6) = 6/5; P = 2 − 8/(x + 4) nguyên khi x thuộc {−12; −8; −6; −5; −3; −2}
    { id: 'tl1', points: 1.5, review: FO,
      prompt: { vi: '**Bài 1** (1,5 điểm). Cho biểu thức P = [(x + 4)/(x − 4) − (x − 4)/(x + 4)] : [8x/(x² − 4x)], với x ≠ 0, x ≠ 4 và x ≠ −4.\na) Rút gọn P.\nb) Tính giá trị của P tại x = 6.\nc) Tìm tất cả các số nguyên x để P nhận giá trị nguyên.',
        en: '**Problem 1** (1.5 points). Let P = [(x + 4)/(x − 4) − (x − 4)/(x + 4)] : [8x/(x² − 4x)], where x ≠ 0, x ≠ 4 and x ≠ −4.\na) Simplify P.\nb) Find the value of P at x = 6.\nc) Find all integers x for which P is an integer.' },
      solution: { vi: '• a) Quy đồng trong ngoặc, MTC là (x − 4)(x + 4): tử là (x + 4)² − (x − 4)² = 16x, nên trong ngoặc bằng 16x/((x − 4)(x + 4)) (0,25 điểm)\n• Rút gọn phân thức chia: 8x/(x² − 4x) = 8x/(x(x − 4)) = 8/(x − 4) (0,25 điểm)\n• Nhân với nghịch đảo: P = 16x/((x − 4)(x + 4)) · (x − 4)/8 = 2x/(x + 4) (0,25 điểm)\n• b) x = 6 thoả mãn điều kiện, P = 2 · 6/(6 + 4) = 12/10 = 6/5 (0,25 điểm)\n• c) P = (2(x + 4) − 8)/(x + 4) = 2 − 8/(x + 4). Với x nguyên, P nguyên khi x + 4 là ước của 8, tức là x + 4 bằng ±1, ±2, ±4 hoặc ±8 (0,25 điểm)\n• Khi đó x bằng −3, −5, −2, −6, 0, −8, 4, −12. Loại x = 0 và x = 4 vì trái điều kiện. Vậy x ∈ {−12; −8; −6; −5; −3; −2} (0,25 điểm)\n• Tự chấm: đủ cả ba câu là **Đúng hết**; rút gọn đúng nhưng thiếu câu c, hoặc quên loại x = 0 và x = 4, là **Đúng một phần**; chưa rút gọn được P là **Chưa đúng**.',
        en: '• a) Use the common denominator (x − 4)(x + 4) inside the brackets: the top is (x + 4)² − (x − 4)² = 16x, so the bracket equals 16x/((x − 4)(x + 4)) (0.25 pts)\n• Simplify the divisor: 8x/(x² − 4x) = 8x/(x(x − 4)) = 8/(x − 4) (0.25 pts)\n• Multiply by the reciprocal: P = 16x/((x − 4)(x + 4)) · (x − 4)/8 = 2x/(x + 4) (0.25 pts)\n• b) x = 6 is allowed, and P = 2 · 6/(6 + 4) = 12/10 = 6/5 (0.25 pts)\n• c) P = (2(x + 4) − 8)/(x + 4) = 2 − 8/(x + 4). For an integer x, P is an integer when x + 4 divides 8, so x + 4 is ±1, ±2, ±4 or ±8 (0.25 pts)\n• Then x is −3, −5, −2, −6, 0, −8, 4 or −12. Reject x = 0 and x = 4, which are not allowed. So x is −12, −8, −6, −5, −3 or −2 (0.25 pts)\n• Mark yourself: all three parts done is **All right**; a correct simplification without part c, or forgetting to reject x = 0 and x = 4, is **Partly right**; P not simplified is **Not yet right**.' } },
    // tl2 · 24/x + 60/(x + 20) = (84x + 480)/(x(x + 20)); x = 40: 1,6 giờ = 1 giờ 36 phút; 4 giờ 30 + 1 giờ 36 = 6 giờ 6 phút
    { id: 'tl2', points: 1.5, review: FO,
      prompt: { vi: '**Bài 2** (1,5 điểm). Giả sử bác Hải chở rau từ trang trại ra chợ. Bác đi 24 km đường làng với vận tốc x km/h (x > 0), rồi đi 60 km quốc lộ với vận tốc lớn hơn 20 km/h so với lúc đi đường làng (xem hình).\na) Viết phân thức biểu thị thời gian (giờ) bác đi trên mỗi đoạn đường.\nb) Viết tổng thời gian đi cả hai đoạn dưới dạng một phân thức.\nc) Bác xuất phát lúc 4 giờ 30 phút và đi đường làng với vận tốc 40 km/h. Bác đến chợ lúc mấy giờ?',
        en: '**Problem 2** (1.5 points). Suppose Mr Hai takes vegetables from his farm to the market. He drives 24 km of village road at x km/h (x > 0), then 60 km of highway at a speed 20 km/h higher than on the village road (see the picture).\na) Write a fraction for his time (in hours) on each part.\nb) Write the total time for both parts as a single fraction.\nc) He leaves at 4:30 and drives the village road at 40 km/h. At what time does he reach the market?' },
      solution: { vi: '• a) Thời gian đi đường làng là 24/x (giờ) (0,25 điểm)\n• Vận tốc trên quốc lộ là x + 20 (km/h), nên thời gian đi quốc lộ là 60/(x + 20) (giờ) (0,25 điểm)\n• b) Tổng thời gian: 24/x + 60/(x + 20) = (24(x + 20) + 60x)/(x(x + 20)) (0,25 điểm)\n• Thu gọn tử: 24x + 480 + 60x = 84x + 480, nên tổng thời gian là (84x + 480)/(x(x + 20)) (giờ) (0,25 điểm)\n• c) Tại x = 40, tổng thời gian là (84 · 40 + 480)/(40 · 60) = 3 840/2 400 = 1,6 (giờ) (0,25 điểm)\n• 1,6 giờ = 1 giờ 36 phút. Bác đến chợ lúc 4 giờ 30 phút + 1 giờ 36 phút = 6 giờ 6 phút (0,25 điểm)\n• Ở câu c, con tính riêng 24/40 + 60/60 = 0,6 + 1 = 1,6 thì cũng đúng.\n• Tự chấm: đủ cả ba câu là **Đúng hết**; viết đúng câu a, b nhưng đổi 1,6 giờ ra phút sai là **Đúng một phần**; chưa viết được phân thức nào là **Chưa đúng**.',
        en: '• a) The time on the village road is 24/x hours (0.25 pts)\n• The highway speed is x + 20 km/h, so the time there is 60/(x + 20) hours (0.25 pts)\n• b) Total time: 24/x + 60/(x + 20) = (24(x + 20) + 60x)/(x(x + 20)) (0.25 pts)\n• Simplify the top: 24x + 480 + 60x = 84x + 480, so the total time is (84x + 480)/(x(x + 20)) hours (0.25 pts)\n• c) At x = 40 the total time is (84 · 40 + 480)/(40 · 60) = 3 840/2 400 = 1.6 hours (0.25 pts)\n• 1.6 hours = 1 hour 36 minutes. He arrives at 4:30 + 1 hour 36 minutes = 6:06 (0.25 pts)\n• In part c, working out 24/40 + 60/60 = 0.6 + 1 = 1.6 is also right.\n• Mark yourself: all three parts done is **All right**; parts a and b right but a slip in changing 1.6 hours into minutes is **Partly right**; no fraction written is **Not yet right**.' },
      figure: figTrip }
  ];

  KL.mockExams.register({
    id: 'toan8-t1', course: 'toan8', grade: 8, month: 1, minutes: 45,
    title: { vi: 'Thi thử tháng 1 · Toán 8', en: 'January practice test · Grade 8 maths' },
    scope: { vi: 'Chương VI · Phân thức đại số (Bài 21–24)', en: 'Chapter VI · Algebraic fractions (Lessons 21–24)' },
    intro: [{ vi: 'Trắc nghiệm 7 điểm, tự luận 3 điểm. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'Multiple choice: 7 points. Written problems: 3 points. Do the written ones on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
