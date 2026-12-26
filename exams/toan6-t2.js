/* Thi thử tháng 2 · Toán 6 (Kết nối tri thức, tập hai): Chương VII · Số thập phân (Bài 28–31).
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 45 phút.
 * Phạm vi và thuật ngữ theo hai bài m6-decimals, m6-percent; số Bài đối chiếu mục lục SGK. Câu chữ, số liệu và hình đều tự soạn.
 * Dòng "lỗi" cạnh mỗi phương án sai ghi lỗi ứng với phương án đó; phản hồi chỉ ra chỗ nhầm và việc nên làm tiếp, không đọc đáp số.
 * 9 hình (khung rộng 400, chữ cỡ 20 trở lên, vẽ theo toạ độ thật): q05, q07, q12, q15, q16, q19, q20, q21, tl2.
 * tests/exams-toan6-t2.test.js tính lại mọi đáp số, mọi phương án sai và đo lại các hình.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', SOFT = '#475569', BLUE = '#1d4ed8', RED = '#dc2626', FILL = '#dbeafe', MID = '#60a5fa', AMBER = '#b45309', CREAM = '#fef3c7';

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
  function rect(x, y, w, h, fill, cls) {
    return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" fill="' + fill + '" stroke="' + SOFT + '" stroke-width="2"/>';
  }
  /** Chữ có tâm (theo chiều dọc) tại P; en khác vi thì hai chữ nằm cùng một chỗ, chế độ nào hiện chữ ấy. */
  function label(P, vi, opt, en) {
    opt = opt || {};
    function one(s, cls) {
      return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + f(P[0]) + '" y="' + f(P[1] + 7) + '" text-anchor="' + (opt.anchor || 'middle') + '" font-size="' + (opt.size || 20) + '" font-weight="' + (opt.weight || 700) +
        '" fill="' + (opt.color || INK) + '">' + s + '</text>';
    }
    return en ? '<g class="bi-svg">' + one(vi, 'vi') + one(en, 'en en-swap') + '</g>' : one(vi);
  }
  function dot(P, color, name) { return '<circle' + (name ? ' class="pt" data-name="' + name + '"' : '') + ' cx="' + f(P[0]) + '" cy="' + f(P[1]) + '" r="5" fill="' + (color || INK) + '"/>'; }
  /** Đường ghi kích thước nằm ngang từ x1 đến x2. */
  function span(x1, x2, y) {
    return line([x1, y], [x2, y], { color: SOFT, w: 2, cls: 'span' }) + line([x1, y - 7], [x1, y + 7], { color: SOFT, w: 2 }) + line([x2, y - 7], [x2, y + 7], { color: SOFT, w: 2 });
  }
  /** Bảng: x, y là các vạch kẻ; mỗi ô là [vi, en] hoặc [chung]; hàng đầu và cột đầu tô nền. */
  function table(x, y, cells) {
    return cells.map(function (row, r) {
      return row.map(function (v, c) {
        return rect(x[c], y[r], x[c + 1] - x[c], y[r + 1] - y[r], r && c ? '#fff' : FILL, 'cell') + label([(x[c] + x[c + 1]) / 2, (y[r] + y[r + 1]) / 2], v[0], { size: r && c ? 22 : 20 }, v[1]);
      }).join('');
    }).join('');
  }
  /** Mũi tên nằm ngang chỉ sang phải, từ x1 đến x2. */
  function arrow(x1, x2, y, color) { return line([x1, y], [x2, y], { color: color, w: 4, cls: 'arrow' }) + line([x2, y], [x2 - 10, y - 7], { color: color, w: 4 }) + line([x2, y], [x2 - 10, y + 7], { color: color, w: 4 }); }

  /* ---------- q05: tấm gỗ 2,4 m × 1,5 m, cắt đi hình vuông 0,6 m ở góc; 1 m = 105 đơn vị ---------- */
  var figBoard = (function () {
    var k = 105, L = 74, T = 40, R = L + 2.4 * k, B = T + 1.5 * k, c = 0.6 * k;
    var s = '<polygon class="board" points="' + [[L, T], [R - c, T], [R - c, T + c], [R, T + c], [R, B], [L, B]].map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' ') + '" fill="' + CREAM + '" stroke="' + AMBER + '" stroke-width="3"/>';
    s += line([R - c, T], [R, T], { color: SOFT, w: 2, dash: true, cls: 'cut' }) + line([R, T], [R, T + c], { color: SOFT, w: 2, dash: true, cls: 'cut' });
    s += span(L, R, B + 18) + label([(L + R) / 2, B + 40], '2,4 m', {}, '2.4 m') + label([L - 8, (T + B) / 2], '1,5 m', { anchor: 'end' }, '1.5 m');
    s += label([R - c / 2, T - 18], '0,6 m', {}, '0.6 m') + label([R + 8, T + c / 2], '0,6 m', { anchor: 'start' }, '0.6 m');
    return fig(256, s, 'Tấm gỗ hình chữ nhật dài 2,4 m, rộng 1,5 m. Ở góc trên bên phải, một hình vuông cạnh 0,6 m vẽ nét đứt đã bị cắt đi.',
      'A rectangular board 2.4 m long and 1.5 m wide. At the top right corner, a dashed square of side 0.6 m has been cut away.');
  })();

  /* ---------- q07: trục số từ −8,7 đến −8,6, 10 khoảng, mỗi khoảng 30 đơn vị; P = −8,66 ---------- */
  var figRound = (function () {
    var X = 50, y = 74, s = line([20, y], [380, y], { cls: 'axis' });
    for (var k = 0; k <= 10; k++) s += line([X + k * 30, y - (k % 10 ? 8 : 14)], [X + k * 30, y + (k % 10 ? 8 : 14)], { w: k % 10 ? 2 : 4, cls: 'tick' });
    s += label([X, y + 34], '−8,7', { size: 22 }, '−8.7') + label([X + 300, y + 34], '−8,6', { size: 22 }, '−8.6') + dot([X + 4 * 30, y], RED, 'P') + label([X + 120, y - 30], 'P', { size: 24, color: RED });
    return fig(126, s, 'Đoạn trục số từ −8,7 đến −8,6 chia thành các khoảng bằng nhau. Điểm P nằm ở một vạch nhỏ giữa hai số ấy.',
      'Part of a number line from −8.7 to −8.6, split into equal gaps. Point P is on a small tick between the two numbers.');
  })();

  /* ---------- q12: số bạn ở ba câu lạc bộ ---------- */
  var figClubs = fig(196, table([30, 200, 370], [14, 56, 98, 140, 182], [
    [['Câu lạc bộ', 'Club'], ['Số bạn', 'Members']], [['Cờ vua', 'Chess'], ['18']], [['Vẽ', 'Drawing'], ['27']], [['Hát', 'Singing'], ['15']]]),
  'Bảng số bạn ở ba câu lạc bộ. Cờ vua: 18 bạn. Vẽ: 27 bạn. Hát: 15 bạn.', 'A table of members in three clubs. Chess: 18. Drawing: 27. Singing: 15.');

  /* ---------- q15: thanh kế hoạch trồng cây, 52% đã trồng ---------- */
  var figTrees = (function () {
    var X = 32, w = 336, s = rect(X, 46, w, 44, '#fff', 'whole') + rect(X, 46, w * 0.52, 44, '#86efac', 'done');
    s += label([X + w * 0.26, 24], '78 cây', {}, '78 trees') + label([X + w * 0.26, 68], '52%') + span(X, X + w, 110) + label([200, 134], 'Kế hoạch: ? cây', {}, 'Plan: ? trees');
    return fig(156, s, 'Thanh biểu diễn kế hoạch trồng cây. Phần tô xanh là 52%, ứng với 78 cây đã trồng. Số cây của cả kế hoạch ghi dấu hỏi.',
      'A bar for a tree-planting plan. The green part is 52%, the 78 trees already planted. The number of trees in the whole plan is a question mark.');
  })();

  /* ---------- q16: trục số đôi, 240 trang là 100%, dấu hỏi ở 35%; 1% = 3 đơn vị ---------- */
  var figDouble = (function () {
    var X = 60, u = 3, a = 56, b = 112, s = line([X, a], [X + 100 * u, a], { cls: 'pages', color: BLUE }) + line([X, b], [X + 100 * u, b], { cls: 'percent', color: AMBER });
    [[0, '0', '0%'], [35, '?', '35%'], [100, '240', '100%']].forEach(function (m) {
      var x = X + m[0] * u;
      s += line([x, a - 8], [x, a + 8], { w: 3, cls: 'mark' }) + line([x, b - 8], [x, b + 8], { w: 3, cls: 'mark' }) + line([x, a + 12], [x, b - 12], { color: SOFT, w: 2, dash: true });
      s += label([x, a - 28], m[1], { size: 22, color: m[1] === '?' ? RED : INK }) + label([x, b + 28], m[2], { size: 22 });
    });
    return fig(158, s, 'Trục số đôi. Tia trên ghi số trang: 0, dấu hỏi, 240. Tia dưới ghi 0%, 35%, 100%. Dấu hỏi thẳng với 35%, còn 240 thẳng với 100%.',
      'A double number line. The top one shows pages: 0, a question mark, 240. The bottom one shows 0%, 35%, 100%. The question mark lines up with 35% and 240 with 100%.');
  })();

  /* ---------- q19: hai lần giảm giá ---------- */
  var figSale = (function () {
    var s = label([200, 22], 'Giá ba lô (đồng)', { weight: 600, color: SOFT }, 'Backpack price (dong)');
    [[14, '300 000'], [154, '?'], [294, '?']].forEach(function (b, i) { s += rect(b[0], 76, 92, 48, i ? '#fff' : CREAM, 'price') + label([b[0] + 46, 100], b[1], { size: i ? 24 : 20 }); });
    s += arrow(110, 150, 100, RED) + arrow(250, 290, 100, RED) + label([130, 56], '−20%', { color: RED }) + label([270, 56], '−10%', { color: RED });
    return fig(142, s, 'Ba ô giá ba lô. Ô đầu ghi 300 000 đồng, mũi tên giảm 20% đến ô thứ hai, mũi tên giảm 10% đến ô thứ ba. Hai ô sau ghi dấu hỏi.',
      'Three price boxes for a backpack. The first says 300 000 dong. An arrow marked minus 20% leads to the second, and one marked minus 10% to the third. The last two show question marks.');
  })();

  /* ---------- q20: lượt mượn sách, 1 lượt = 0,5 đơn vị ---------- */
  var figLibrary = (function () {
    var base = 190, s = line([70, base], [340, base], { w: 3, cls: 'axis' });
    [[110, 250, 'Tháng 3', 'March', '#93c5fd'], [230, 290, 'Tháng 4', 'April', MID]].forEach(function (b) {
      s += rect(b[0], base - b[1] / 2, 70, b[1] / 2, b[4], 'bar') + label([b[0] + 35, base - b[1] / 2 - 16], String(b[1]), { size: 22 }) + label([b[0] + 35, base + 20], b[2], {}, b[3]);
    });
    return fig(224, s, 'Hai cột cho biết số lượt mượn sách. Tháng 3: 250 lượt. Tháng 4: 290 lượt.', 'Two bars show book loans. March: 250. April: 290.');
  })();

  /* ---------- q21: bốn hộp sữa, một hộp được tặng ---------- */
  var figMilk = (function () {
    var s = '';
    for (var k = 0; k < 4; k++) {
      var x = 40 + k * 84, free = k === 3;
      s += '<polygon class="roof" points="' + f(x) + ',54 ' + f(x + 14) + ',30 ' + f(x + 54) + ',30 ' + f(x + 68) + ',54" fill="' + (free ? '#fca5a5' : '#93c5fd') + '" stroke="' + SOFT + '" stroke-width="2"/>' + rect(x, 54, 68, 84, free ? '#fee2e2' : FILL, free ? 'free' : 'paid');
      s += free ? label([x + 34, 96], 'Tặng', { color: RED }, 'Free') : label([x + 34, 96], 'Mua', { color: BLUE }, 'Buy');
    }
    return fig(156, s, 'Bốn hộp sữa giống nhau. Ba hộp ghi chữ mua, hộp thứ tư ghi chữ tặng.', 'Four identical milk cartons. Three are marked buy and the fourth is marked free.');
  })();

  /* ---------- tl2: mỗi thanh là một chai (100%), phần tô là nước cam ép ---------- */
  var figJuice = (function () {
    var X = 50, w = 300, s = '';
    [[24, 0.24, '24%', 'Chai A: 1,5 lít', 'Bottle A: 1.5 litres'], [118, 0.36, '36%', 'Chai B: ? lít', 'Bottle B: ? litres']].forEach(function (b) {
      s += label([200, b[0]], b[3], {}, b[4]) + rect(X, b[0] + 18, w, 40, '#fff', 'bottle') + rect(X, b[0] + 18, w * b[1], 40, '#fdba74', 'juice') + label([X + w * b[1] / 2, b[0] + 38], b[2]);
    });
    s += label([X + w * 0.18, 198], '450 ml');
    return fig(220, s, 'Hai thanh dài bằng nhau, mỗi thanh là cả chai, phần tô cam là nước cam ép. Chai A có 1,5 lít, nước cam ép chiếm 24%. Chai B chưa biết dung tích, nước cam ép chiếm 36%, ứng với 450 ml.',
      'Two bars of equal length, each standing for a whole bottle; the orange part is pure juice. Bottle A holds 1.5 litres, 24% juice. Bottle B has an unknown volume, 36% juice, which is 450 ml.');
  })();

  /* ---------- câu hỏi ---------- */
  var DE = 'm6-decimals', PC = 'm6-percent';
  var groups = [
    { title: { vi: 'Phần 1 · Số thập phân và phép tính (Bài 28–29)', en: 'Part 1 · Decimals and calculations (Lessons 28–29)' }, items: [
      // q01 · nhận biết · −37/1000 = −0,037.
      q('q01', 'compute', DE, 'Phân số thập phân −37/1 000 viết thành số thập phân nào?', 'Which decimal is the decimal fraction −37/1 000?', [
        o('−0,37', '−0.37', 'Số này ứng với mẫu 100. Con đếm số chữ số 0 của mẫu rồi đếm số chữ số sau dấu phẩy.', 'This matches denominator 100. Count the zeros below, then the digits after the decimal point.'),   // lỗi: thiếu một chữ số 0
        o('0,037', '0.037', 'Các chữ số đúng chỗ rồi. Con xem lại dấu của phân số.', 'The digits are in the right places. Check the sign of the fraction.'),   // lỗi: bỏ dấu âm
        o('−0,037', '−0.037', 'Mẫu có 3 chữ số 0 nên có 3 chữ số sau dấu phẩy.', 'The denominator has 3 zeros, so there are 3 digits after the decimal point.', true),
        o('−37,000', '−37.000', 'Số này vẫn bằng −37. Chia cho 1 000 thì phần số phải bé đi, con chuyển dấu phẩy sang trái.', 'This still equals −37. Dividing by 1 000 makes the number part smaller: move the decimal point left.')   // lỗi: viết thêm ba chữ số 0 vào sau
      ], '37 : 1 000 = 0,037. Phân số mang dấu âm nên −37/1 000 = −0,037.', '37 : 1 000 = 0.037. The fraction is negative, so −37/1 000 = −0.037.'),
      // q02 · thông hiểu · −6,4□ < −6,47 ⇔ 6,4□ > 6,47 ⇔ □ = 8 hoặc 9.
      q('q02', 'what-if', DE, 'Điền chữ số nào vào ô □ thì −6,4□ < −6,47 là đúng?', 'Which digit in the box □ makes −6.4□ < −6.47 true?', [
        o('Chữ số 0', 'The digit 0', 'Con đang so như số dương. Với hai số âm, số có phần số lớn hơn thì bé hơn.', 'This compares them as positive numbers. For two negatives, the larger number part means the smaller number.'),   // lỗi: quên quy tắc số âm
        o('Chữ số 6', 'The digit 6', 'Con thử đặt hai số lên trục số. Số này nằm bên trái hay bên phải −6,47?', 'Place both on a number line. Is this one to the left or to the right of −6.47?'),   // lỗi: so 6 < 7 như số dương
        o('Chữ số 7', 'The digit 7', 'Khi đó hai số bằng nhau. Dấu < cần một số bé hơn hẳn.', 'Then the two numbers are equal. The sign < needs a number that is truly smaller.'),   // lỗi: nhận cả trường hợp bằng nhau
        o('Chữ số 8', 'The digit 8', '6,48 > 6,47 nên −6,48 < −6,47.', '6.48 > 6.47, so −6.48 < −6.47.', true)
      ], 'Với hai số âm, số nào có phần số lớn hơn thì bé hơn. Cần 6,4□ > 6,47 nên chữ số ở hàng phần trăm phải lớn hơn 7.', 'For two negatives, the one with the larger number part is smaller. We need 6.4□ > 6.47, so the hundredths digit must be more than 7.'),
      // q03 · thông hiểu · −(3,45 − 1,80) = −1,65.
      q('q03', 'compute', DE, 'Kết quả của phép tính (−3,45) + 1,8 là bao nhiêu?', 'What is (−3.45) + 1.8?', [
        o('−1,65', '−1.65', '3,45 − 1,80 = 1,65, và số âm có phần số lớn hơn.', '3.45 − 1.80 = 1.65, and the negative number has the larger number part.', true),
        o('−5,25', '−5.25', 'Cách này cộng hai phần số. Hai số khác dấu thì phải lấy phần số lớn trừ phần số bé.', 'This adds the two number parts. With different signs, subtract the smaller from the larger.'),   // lỗi: cộng hai phần số
        o('1,65', '1.65', 'Con xem lại dấu. Từ −3,45 đi sang phải 1,8 đơn vị thì đã qua số 0 chưa?', 'Check the sign. Going 1.8 to the right from −3.45, do you pass 0?'),   // lỗi: sai dấu
        o('−3,27', '−3.27', 'Khi đặt tính, số 8 bị lệch sang hàng phần trăm. Con viết 1,8 thành 1,80 rồi làm lại.', 'The 8 slipped into the hundredths column. Write 1.8 as 1.80 and try again.')   // lỗi: 3,45 − 0,18
      ], 'Hai số khác dấu: lấy 3,45 − 1,80 = 1,65, rồi viết dấu trừ vì 3,45 > 1,80. Kết quả là −1,65.', 'The signs differ: 3.45 − 1.80 = 1.65, and the result is negative because 3.45 > 1.80. The answer is −1.65.'),
      // q04 · tìm lỗi · 7 − 2,36 = 4,64, không phải 5,36.
      q('q04', 'find-error', DE, 'Bạn Sơn tính 7 − 2,36 = 5,36. Nhận xét nào đúng?', 'Son works out 7 − 2.36 = 5.36. Which comment is right?', [
        o('Sơn đúng, vì 7 − 2 = 5 rồi viết thêm 0,36', 'Son is right: 7 − 2 = 5, then add on 0.36', 'Con thử lại bằng phép cộng: 5,36 + 2,36 có bằng 7 không?', 'Check by adding: does 5.36 + 2.36 make 7?'),   // lỗi: giữ nguyên phần thập phân
        o('Sơn sai, vì chưa trừ đi phần 0,36', 'Son is wrong: 0.36 was not taken away', 'Lấy 7 trừ 2 được 5, còn phải trừ tiếp 0,36 nữa: 5 − 0,36 = 4,64.', '7 minus 2 is 5, and 0.36 must still be taken away: 5 − 0.36 = 4.64.', true),
        o('Sơn sai, vì số 7 phải thẳng cột với số 6', 'Son is wrong: 7 must line up with the 6', 'Số 7 là 7 đơn vị nên phải thẳng cột với chữ số hàng đơn vị. Con viết 7 thành 7,00.', 'The 7 is 7 units, so it lines up with the units digit. Write 7 as 7.00.'),   // lỗi: đặt tính thẳng cột bên phải
        o('Sơn sai, vì 7 không trừ được số có dấu phẩy', 'Son is wrong: 7 cannot minus a decimal', 'Vẫn trừ được. Con viết 7 thành 7,00 rồi đặt các dấu phẩy thẳng một cột.', 'It can be done. Write 7 as 7.00 and line up the decimal points.')   // lỗi: tưởng số nguyên không trừ được số thập phân
      ], 'Viết 7 thành 7,00 rồi đặt tính: 7,00 − 2,36 = 4,64. Thử lại: 4,64 + 2,36 = 7.', 'Write 7 as 7.00 and subtract: 7.00 − 2.36 = 4.64. Check: 4.64 + 2.36 = 7.'),
      // q05 · vận dụng, đọc hình · 2,4 · 1,5 − 0,6 · 0,6 = 3,24.
      q('q05', 'connect', DE, 'Bác thợ cắt đi một hình vuông ở góc tấm gỗ như hình. Phần gỗ còn lại có diện tích bao nhiêu mét vuông?', 'A carpenter cuts a square off the corner of a board, as shown. What is the area of the board that is left, in square metres?', [
        o('3,6 m²', '3.6 m²', 'Đây là diện tích tấm gỗ lúc chưa cắt. Con còn phải bớt phần đã cắt.', 'This is the area before cutting. Now take away the piece that was cut.'),   // lỗi: dừng ở 2,4 · 1,5
        o('2,4 m²', '2.4 m²', 'Phần cắt đi ở đây tính là 0,6 · 2. Diện tích hình vuông là cạnh nhân cạnh.', 'Here the cut piece was found as 0.6 · 2. The area of a square is side times side.'),   // lỗi: 3,6 − 1,2
        o('3,96 m²', '3.96 m²', 'Số này lớn hơn cả tấm gỗ lúc đầu. Con xem phải cộng hay trừ phần đã cắt.', 'This is more than the whole board. Should the cut piece be added or subtracted?'),   // lỗi: cộng
        o('3,24 m²', '3.24 m²', '2,4 · 1,5 = 3,6 và 0,6 · 0,6 = 0,36, rồi trừ.', '2.4 · 1.5 = 3.6 and 0.6 · 0.6 = 0.36, then subtract.', true)
      ], 'Tấm gỗ lúc đầu: 2,4 · 1,5 = 3,6 (m²). Phần cắt đi: 0,6 · 0,6 = 0,36 (m²). Còn lại: 3,60 − 0,36 = 3,24 (m²).', 'The board at first: 2.4 · 1.5 = 3.6 m². The cut piece: 0.6 · 0.6 = 0.36 m². What is left: 3.60 − 0.36 = 3.24 m².', figBoard)
    ] },
    { title: { vi: 'Phần 2 · Làm tròn và ước lượng (Bài 30)', en: 'Part 2 · Rounding and estimating (Lesson 30)' }, items: [
      // q06 · thông hiểu · 3,498 → 3,50.
      q('q06', 'compute', DE, 'Làm tròn 3,498 đến hàng phần trăm thì được số nào?', 'Round 3.498 to the nearest hundredth. What do you get?', [
        o('3,49', '3.49', 'Con xem chữ số ngay bên phải hàng phần trăm. Chữ số ấy từ 5 trở lên thì làm gì?', 'Look at the digit just right of the hundredths. What do you do when it is 5 or more?'),   // lỗi: bỏ chữ số cuối, không tăng
        o('3,50', '3.50', 'Chữ số 8 lớn hơn 5 nên 3,49 tăng thêm 0,01.', 'The 8 is more than 5, so 3.49 goes up by 0.01.', true),
        o('3,40', '3.40', 'Chữ số 9 tăng 1 thành 10, nên còn phải nhớ 1 sang hàng bên trái.', 'The 9 goes up to 10, so 1 must be carried to the place on its left.'),   // lỗi: quên nhớ 1
        o('3,00', '3.00', 'Đây là kết quả khi làm tròn đến hàng đơn vị. Hàng phần trăm là chữ số thứ hai sau dấu phẩy.', 'This is rounded to the nearest unit. The hundredths place is the second digit after the point.')   // lỗi: làm tròn sai hàng
      ], 'Hàng phần trăm là chữ số 9, bên phải là 8 nên tăng 1: 3,49 + 0,01 = 3,50.', 'The hundredths digit is 9 and the next digit is 8, so go up by 1: 3.49 + 0.01 = 3.50.'),
      // q07 · đọc trục số · P = −8,66 → −8,7.
      q('q07', 'connect', DE, 'Điểm P biểu diễn một số thập phân. Làm tròn số đó đến hàng phần mười thì được số nào?', 'Point P shows a decimal. What do you get when you round it to the nearest tenth?', [
        o('−8,7', '−8.7', 'P là −8,66, nằm gần đầu bên trái hơn.', 'P is −8.66, which is nearer the left end.', true),
        o('−8,6', '−8.6', 'Con đếm số khoảng từ P đến hai đầu. P ở gần đầu nào hơn?', 'Count the gaps from P to each end. Which end is nearer?'),   // lỗi: đếm 4 khoảng rồi cho là −8,64
        o('−8,66', '−8.66', 'Đây là số ở điểm P, chưa làm tròn. Hàng phần mười là chữ số đầu tiên sau dấu phẩy.', 'This is the number at P, not rounded yet. The tenths place is the first digit after the point.'),   // lỗi: chưa làm tròn
        o('−9,0', '−9.0', 'Số này làm tròn đến hàng đơn vị. Con xem lại đề hỏi hàng nào.', 'This is rounded to the nearest unit. Which place does the question ask for?')   // lỗi: làm tròn đến hàng đơn vị
      ], 'Mỗi khoảng là 0,01. P cách −8,7 bốn khoảng và cách −8,6 sáu khoảng, nên P là −8,66 và làm tròn thành −8,7.', 'Each gap is 0.01. P is 4 gaps from −8.7 and 6 gaps from −8.6, so P is −8.66 and rounds to −8.7.', figRound),
      // q08 · đời sống · 6 · 3,2 = 19,2 > 18.
      q('q08', 'real-world', DE, 'May một bộ quần áo hết 3,2 m vải. Cô Lan làm tròn 3,2 thành 3 rồi mua 6 · 3 = 18 (m) vải để may 6 bộ. Cô có đủ vải không?', 'One outfit takes 3.2 m of cloth. Ms Lan rounds 3.2 to 3 and buys 6 · 3 = 18 m for 6 outfits. Is that enough?', [
        o('Đủ, vì 3,2 làm tròn thành 3', 'Yes, because 3.2 rounds to 3', 'Làm tròn đúng, nhưng 3 bé hơn 3,2. Con xem mỗi bộ bị tính thiếu hay thừa.', 'The rounding is right, but 3 is less than 3.2. Is each outfit given too little or too much?'),   // lỗi: coi số làm tròn là số thật
        o('Đủ, vì làm tròn thì luôn dư ra', 'Yes, because rounding leaves extra', 'Chỉ khi làm tròn lên mới dư ra. Ở đây 3,2 được làm tròn lên hay xuống?', 'Only rounding up leaves extra. Was 3.2 rounded up or down here?'),   // lỗi: tưởng làm tròn luôn lên
        o('Thiếu, vì mỗi bộ cần hơn 3 m', 'No, each outfit needs over 3 m', 'Mỗi bộ thiếu 0,2 m, nên 6 bộ thiếu 1,2 m.', 'Each outfit is 0.2 m short, so 6 outfits are 1.2 m short.', true),
        o('Thiếu, vì phải mua 6 · 4 = 24 (m)', 'No, she must buy 6 · 4 = 24 m', 'Con tính đúng số vải cần dùng cho 6 bộ rồi so. Có cần tới từng ấy mét không?', 'Work out the exact cloth for 6 outfits and compare. Is that much really needed?')   // lỗi: cho rằng bắt buộc làm tròn lên 4
      ], '6 bộ cần 6 · 3,2 = 19,2 (m), nhiều hơn 18 m. Cô làm tròn xuống nên số vải mua bị thiếu.', '6 outfits need 6 · 3.2 = 19.2 m, more than 18 m. Rounding down made the amount too small.'),
      // q09 · vận dụng · làm tròn đến hàng nghìn được 8 000: từ 7 500 đến 8 499.
      q('q09', 'explain', DE, 'Số vé bán được làm tròn đến hàng nghìn là 8 000. Số vé thật **nhiều nhất** có thể là bao nhiêu?', 'The number of tickets sold, rounded to the nearest thousand, is 8 000. What is the **largest** the real number could be?', [
        o('8 999 vé', '8 999 tickets', 'Con thử làm tròn số này đến hàng nghìn. Chữ số hàng trăm là 9 thì hàng nghìn có tăng không?', 'Round this number to the nearest thousand. With 9 hundreds, does the thousands digit go up?'),   // lỗi: tưởng cứ có chữ số 8 đứng đầu là được
        o('8 499 vé', '8 499 tickets', 'Chữ số hàng trăm là 4 nên vẫn làm tròn xuống, còn thêm 1 vé nữa thì làm tròn lên.', 'The hundreds digit is 4, so it still rounds down; one more ticket would round up.', true),
        o('8 500 vé', '8 500 tickets', 'Chữ số hàng trăm là 5 thì làm tròn lên hay giữ nguyên? Con đọc lại quy tắc.', 'With 5 hundreds, do you round up or keep it? Recall the rule.'),   // lỗi: lấy cả mốc 500
        o('8 049 vé', '8 049 tickets', 'Số này làm tròn đến hàng trăm. Với hàng nghìn, số vé còn có thể nhiều hơn.', 'This fits rounding to the nearest hundred. For thousands, the number can be larger.')   // lỗi: nhầm sang hàng trăm
      ], 'Số nào có hàng nghìn là 8 và chữ số hàng trăm bé hơn 5 thì làm tròn thành 8 000. Số lớn nhất như thế là 8 499.', 'A number with 8 thousands and a hundreds digit below 5 rounds to 8 000. The largest such number is 8 499.')
    ] },
    { title: { vi: 'Phần 3 · Tỉ số và tỉ số phần trăm (Bài 31)', en: 'Part 3 · Ratios and percentages (Lesson 31)' }, items: [
      // q10 · thông hiểu · 400 : 2 500 = 4/25.
      q('q10', 'compute', PC, 'Gói muối nặng 400 g, túi gạo nặng 2,5 kg. Tỉ số giữa khối lượng gói muối và khối lượng túi gạo là bao nhiêu?', 'A pack of salt weighs 400 g and a bag of rice weighs 2.5 kg. What is the ratio of the mass of the salt to the mass of the rice?', [
        o('160', '160', 'Tỉ số này nói muối nặng gấp 160 lần gạo. Con đổi hai khối lượng về cùng đơn vị trước.', 'This says the salt is 160 times as heavy as the rice. Change both to the same unit first.'),   // lỗi: 400 : 2,5
        o('25/4', '25/4', 'Đây là tỉ số của gạo và muối. Con giữ đúng thứ tự trong đề.', 'This is rice to salt. Keep the order given in the question.'),   // lỗi: đảo thứ tự
        o('4/25', '4/25', '2,5 kg = 2 500 g, và 400 : 2 500 = 4/25.', '2.5 kg = 2 500 g, and 400 : 2 500 = 4/25.', true),
        o('4/29', '4/29', 'Mẫu số ở đây là cả muối và gạo cộng lại. Đề chỉ so muối với gạo.', 'This denominator is salt and rice together. The question compares salt with rice only.')   // lỗi: so với tổng
      ], 'Đổi 2,5 kg = 2 500 g. Tỉ số là 400 : 2 500 = 400/2 500 = 4/25.', 'Change 2.5 kg to 2 500 g. The ratio is 400 : 2 500 = 400/2 500 = 4/25.'),
      // q11 · nhận biết · 0,35 = 35/100 = 7/20 = 35%; 3,5% = 0,035.
      q('q11', 'connect', PC, 'Ba trong bốn số sau bằng nhau. Số nào **khác** ba số kia?', 'Three of these four numbers are equal. Which one is **different**?', [
        o('0,35', '0.35', 'Con viết số này thành phân số có mẫu 100 rồi so với các số còn lại.', 'Write this one as a fraction with denominator 100, then compare it with the others.'),   // lỗi: không đổi được thập phân ra phần trăm
        o('35%', '35%', 'Kí hiệu % nghĩa là phần trăm. Con viết số này thành phân số có mẫu 100.', 'The sign % means “out of 100”. Write this one as a fraction with denominator 100.'),   // lỗi: coi 35% khác loại với các số kia
        o('7/20', '7/20', 'Con nhân cả tử và mẫu với 5 để có mẫu 100.', 'Multiply top and bottom by 5 to get denominator 100.'),   // lỗi: không quy về mẫu 100
        o('3,5%', '3.5%', '3,5% = 3,5/100 = 0,035, chỉ bằng một phần mười của ba số kia.', '3.5% = 3.5/100 = 0.035, only a tenth of the other three.', true)
      ], '0,35 = 35/100 = 35% và 7/20 = 35/100. Còn 3,5% = 0,035.', '0.35 = 35/100 = 35% and 7/20 = 35/100. But 3.5% = 0.035.'),
      // q12 · đọc bảng · 27/60 = 45%.
      q('q12', 'connect', PC, 'Mỗi bạn chỉ vào một câu lạc bộ trong bảng. Số bạn ở câu lạc bộ Vẽ chiếm bao nhiêu phần trăm số bạn của cả ba câu lạc bộ?', 'Each child joins just one of the clubs in the table. What percentage of all the members of the three clubs are in the Drawing club?', [
        o('45%', '45%', 'Có tất cả 60 bạn, và 27/60 · 100% = 45%.', 'There are 60 members in all, and 27/60 · 100% = 45%.', true),
        o('27%', '27%', '27 là số bạn, chưa phải phần trăm. Con chia cho tổng số bạn rồi nhân với 100%.', '27 is a number of children, not a percentage. Divide by the total, then multiply by 100%.'),   // lỗi: lấy số bạn làm phần trăm
        o('55%', '55%', 'Đây là phần của hai câu lạc bộ kia. Con đọc lại xem đề hỏi câu lạc bộ nào.', 'This is the part for the other two clubs. Which club is the question about?'),   // lỗi: lấy phần còn lại
        o('150%', '150%', 'Số này so câu lạc bộ Vẽ với câu lạc bộ Cờ vua. Phần của cả thì không thể vượt quá 100%.', 'This compares Drawing with Chess. A part of the whole cannot be more than 100%.')   // lỗi: 27/18
      ], 'Tổng số bạn là 18 + 27 + 15 = 60. Câu lạc bộ Vẽ chiếm 27/60 · 100% = 45%.', 'The total is 18 + 27 + 15 = 60. The Drawing club makes up 27/60 · 100% = 45%.', figClubs),
      // q13 · tìm lỗi · 20/(20 + 180) = 10%.
      q('q13', 'find-error', PC, 'Hoà tan hết 20 g đường vào 180 g nước. Bạn Duy viết: “Đường chiếm 20/180 · 100%, khoảng 11,1% khối lượng cốc nước đường.” Nhận xét nào đúng?', '20 g of sugar is fully dissolved in 180 g of water. Duy writes: “Sugar makes up 20/180 · 100%, about 11.1% of the sugar water by mass.” Which comment is right?', [
        o('Duy đúng, vì đã chia đường cho nước', 'Duy is right: sugar divided by water', 'Đề so đường với cả cốc nước đường. Trong cốc có những gì?', 'The sugar is compared with all the sugar water. What is in the glass?'),   // lỗi: so phần với phần
        o('Duy sai, phải chia cho 200 g', 'Duy is wrong: divide by 200 g', 'Cốc nước đường nặng 20 + 180 = 200 (g), nên đường chiếm 10%.', 'The sugar water weighs 20 + 180 = 200 g, so sugar is 10% of it.', true),
        o('Duy sai, phải lấy 180 chia cho 20', 'Duy is wrong: divide 180 by 20', 'Phép chia này cho biết nước nặng gấp mấy lần đường. Con xem đề hỏi phần nào của cả cốc.', 'That tells how many times as heavy the water is. Which part of the whole is asked for?'),   // lỗi: đảo thứ tự
        o('Duy sai, vì 20 g nghĩa là 20%', 'Duy is wrong: 20 g means 20%', '20 g là khối lượng, chưa phải phần trăm. Nó chỉ là 20% khi cả cốc nặng 100 g.', '20 g is a mass, not a percentage. It would be 20% only if the whole were 100 g.')   // lỗi: lẫn số đo với phần trăm
      ], 'Cả cốc gồm đường và nước: 20 + 180 = 200 (g). Đường chiếm 20/200 · 100% = 10%.', 'The whole is sugar and water: 20 + 180 = 200 g. Sugar makes up 20/200 · 100% = 10%.'),
      // q14 · thông hiểu · 350 · 12/100 = 42.
      q('q14', 'compute', PC, 'Giả sử một tuyến đường dài 350 km, trong đó 12% là đường đèo. Có bao nhiêu ki-lô-mét đường đèo?', 'Suppose a route is 350 km long and 12% of it is mountain road. How many kilometres are mountain road?', [
        o('338 km', '338 km', 'Cách này lấy 350 trừ 12. 12% là 12 phần trong 100 phần, chưa phải 12 km.', 'This takes 12 away from 350. 12% means 12 parts out of 100, not 12 km.'),   // lỗi: 350 − 12
        o('308 km', '308 km', 'Đây là phần không phải đường đèo. Con đọc lại câu hỏi.', 'This is the part that is not mountain road. Read the question again.'),   // lỗi: lấy 88%
        o('4,2 km', '4.2 km', 'Con xem lại bước chia. Tính phần trăm thì chia cho 100.', 'Check the division step. For a percentage, divide by 100.'),   // lỗi: chia cho 1 000
        o('42 km', '42 km', '350 · 12/100 = 4 200/100 = 42.', '350 · 12/100 = 4 200/100 = 42.', true)
      ], '12% của 350 là 350 · 12/100 = 42 (km).', '12% of 350 is 350 · 12/100 = 42 km.'),
      // q15 · thông hiểu, đọc hình · 78 : 52/100 = 150.
      q('q15', 'connect', PC, 'Nhìn hình, cả kế hoạch là trồng bao nhiêu cây?', 'Look at the picture. How many trees are in the whole plan?', [
        o('130 cây', '130 trees', 'Cách này cộng 78 với 52. Số cây và số phần trăm không cộng với nhau được.', 'This adds 78 and 52. You cannot add trees and percentages.'),   // lỗi: 78 + 52
        o('72 cây', '72 trees', 'Đây là số cây còn phải trồng. Con tính thêm số cây đã trồng.', 'This is how many are still to be planted. Add the trees already planted.'),   // lỗi: lấy phần còn lại
        o('150 cây', '150 trees', '78 : 52/100 = 78 · 100 : 52 = 150.', '78 : 52/100 = 78 · 100 : 52 = 150.', true),
        o('Khoảng 41 cây', 'About 41 trees', 'Số này còn ít hơn số cây đã trồng. 78 là phần đã biết, con cần tìm cả.', 'This is fewer than the trees already planted. 78 is the part; find the whole.')   // lỗi: 78 · 52/100
      ], '52% của kế hoạch là 78 cây, nên cả kế hoạch là 78 : 52/100 = 150 (cây).', '52% of the plan is 78 trees, so the whole plan is 78 : 52/100 = 150 trees.', figTrees),
      // q16 · đọc hình · 240 · 35/100 = 84.
      q('q16', 'connect', PC, 'Cuốn sách có 240 trang. Số ở dấu hỏi trên trục số đôi là bao nhiêu?', 'A book has 240 pages. What number goes at the question mark on the double number line?', [
        o('84', '84', '35% của 240 là 240 · 35/100 = 84.', '35% of 240 is 240 · 35/100 = 84.', true),
        o('35', '35', 'Số này nằm ở tia phần trăm. Tia trên ghi số trang, mà 100% là 240 trang.', 'This belongs on the percentage line. The top line shows pages, and 100% is 240 pages.'),   // lỗi: chép số phần trăm
        o('205', '205', 'Cách này lấy 240 trừ 35. Con tìm 35 phần trong 100 phần của 240.', 'This takes 35 away from 240. Find 35 parts out of 100 of 240.'),   // lỗi: 240 − 35
        o('156', '156', 'Đây là số trang ứng với phần còn lại, từ dấu hỏi đến hết sách. Con tính từ 0.', 'This is the number of pages from the question mark to the end. Count from 0.')   // lỗi: lấy 65%
      ], 'Dấu hỏi thẳng với 35%. 35% của 240 trang là 240 · 35/100 = 84 (trang).', 'The question mark lines up with 35%. 35% of 240 pages is 240 · 35/100 = 84 pages.', figDouble),
      // q17 · vận dụng · 21 : 3 = 7.
      q('q17', 'what-if', PC, 'Biết 15% của một số là 21. Vậy 5% của số đó là bao nhiêu?', '15% of a number is 21. What is 5% of that number?', [
        o('11', '11', 'Cách này bớt 10 vì 15 bớt 10 còn 5. Nhưng 10% của số đó không phải là 10.', 'This takes away 10 because 15 minus 10 is 5. But 10% of the number is not 10.'),   // lỗi: 21 − 10
        o('7', '7', '15% gấp 3 lần 5%, nên lấy 21 : 3.', '15% is 3 times 5%, so divide 21 by 3.', true),
        o('63', '63', '5% ít hơn 15% nên kết quả phải bé hơn 21. Con xem nên nhân hay chia cho 3.', '5% is less than 15%, so the result must be below 21. Should you multiply or divide by 3?'),   // lỗi: nhân 3
        o('1,05', '1.05', 'Đây là 5% của 21. Đề hỏi 5% của số ban đầu, còn 21 mới là 15% của số ấy.', 'This is 5% of 21. The question asks about the first number, and 21 is only 15% of it.')   // lỗi: 5% của 21
      ], '15% gồm 3 lần 5%, nên 5% của số đó là 21 : 3 = 7. Thử lại: số đó là 21 : 15/100 = 140, và 5% của 140 là 7.', '15% is 3 times 5%, so 5% of the number is 21 : 3 = 7. Check: the number is 21 : 15/100 = 140, and 5% of 140 is 7.')
    ] },
    { title: { vi: 'Phần 4 · Phần trăm trong đời sống (Bài 31)', en: 'Part 4 · Percentages in daily life (Lesson 31)' }, items: [
      // q18 · đời sống · 540 000 : 4,5/100 = 12 000 000.
      q('q18', 'real-world', PC, 'Giả sử ngân hàng có lãi suất 4,5% một năm. Sau một năm, bác Tâm nhận 540 000 đồng tiền lãi. Lúc đầu bác gửi bao nhiêu tiền?', 'Suppose a bank pays 4.5% interest a year. After one year, Tam receives 540 000 dong in interest. How much was deposited at first?', [
        o('24 300 đồng', '24 300 dong', 'Đây là 4,5% của tiền lãi. Tiền gửi phải nhiều hơn tiền lãi, con xem 540 000 là phần hay là cả.', 'This is 4.5% of the interest. The deposit must be more than the interest: is 540 000 the part or the whole?'),   // lỗi: 540 000 · 4,5/100
        o('120 000 đồng', '120 000 dong', 'Đây mới là 1% số tiền gửi. Con còn phải tìm 100%.', 'This is only 1% of the deposit. You still need 100%.'),   // lỗi: 540 000 : 4,5
        o('2 430 000 đồng', '2 430 000 dong', 'Cách này lấy tiền lãi nhân với 4,5. Biết phần, tìm cả thì con phải chia cho 4,5/100.', 'This multiplies the interest by 4.5. To go from part to whole, divide by 4.5/100.'),   // lỗi: 540 000 · 4,5
        o('12 000 000 đồng', '12 000 000 dong', '540 000 : 4,5/100 = 12 000 000, và 4,5% của số này đúng là 540 000.', '540 000 : 4.5/100 = 12 000 000, and 4.5% of it is 540 000.', true)
      ], 'Tiền lãi bằng 4,5% tiền gửi. Tiền gửi là 540 000 : 4,5/100 = 540 000 · 100 : 4,5 = 12 000 000 (đồng).', 'The interest is 4.5% of the deposit. The deposit is 540 000 : 4.5/100 = 540 000 · 100 : 4.5 = 12 000 000 dong.'),
      // q19 · vận dụng, đọc hình · 300 000 → 240 000 → 216 000.
      q('q19', 'real-world', PC, 'Giả sử ba lô giá 300 000 đồng được giảm 20%. Có thẻ thành viên thì giảm thêm 10% **của giá đã giảm**. Người có thẻ phải trả bao nhiêu tiền?', 'Suppose a backpack costs 300 000 dong and is 20% off. A member’s card takes off another 10% **of the reduced price**. How much does a member pay?', [
        o('216 000 đồng', '216 000 dong', 'Lần đầu còn 240 000 đồng, lần sau giảm 24 000 đồng nữa.', 'After the first cut it is 240 000 dong, then another 24 000 comes off.', true),
        o('210 000 đồng', '210 000 dong', 'Cách này gộp thành giảm 30% của giá đầu. Lần giảm thứ hai tính trên giá nào?', 'This joins them into 30% off the first price. Which price is the second cut taken from?'),   // lỗi: cộng hai phần trăm
        o('240 000 đồng', '240 000 dong', 'Đây là giá sau lần giảm đầu. Con tính tiếp phần giảm cho người có thẻ.', 'This is the price after the first cut. Now take off the member’s part.'),   // lỗi: dừng sau lần đầu
        o('84 000 đồng', '84 000 dong', 'Đây là số tiền được bớt. Đề hỏi số tiền phải trả.', 'This is the money saved. The question asks how much is paid.')   // lỗi: lấy số tiền được giảm
      ], 'Giảm 20%: 300 000 − 60 000 = 240 000 (đồng). Giảm tiếp 10% của 240 000 là 24 000 đồng: 240 000 − 24 000 = 216 000 (đồng).', '20% off: 300 000 − 60 000 = 240 000 dong. Then 10% of 240 000 is 24 000: 240 000 − 24 000 = 216 000 dong.', figSale),
      // q20 · vận dụng, đọc hình · (290 − 250)/250 = 16%.
      q('q20', 'connect', PC, 'Giả sử biểu đồ cho biết số lượt mượn sách ở thư viện trường. So với tháng 3, số lượt mượn tháng 4 tăng bao nhiêu phần trăm?', 'Suppose the chart shows book loans at a school library. By what percentage did loans go up from March to April?', [
        o('40%', '40%', '40 là số lượt tăng thêm, chưa phải phần trăm. Con so 40 với số lượt của tháng 3.', '40 is the number of extra loans, not a percentage. Compare 40 with the loans in March.'),   // lỗi: lấy hiệu làm phần trăm
        o('116%', '116%', 'Đây là tháng 4 so với tháng 3. Đề chỉ hỏi phần tăng thêm.', 'This is April compared with March. The question asks only about the increase.'),   // lỗi: 290/250
        o('16%', '16%', 'Tăng 290 − 250 = 40 lượt, và 40/250 · 100% = 16%.', 'The rise is 290 − 250 = 40 loans, and 40/250 · 100% = 16%.', true),
        o('Khoảng 13,8%', 'About 13.8%', 'Cách này so phần tăng với tháng 4. Đề nói so với tháng 3.', 'This compares the rise with April. The question compares with March.')   // lỗi: 40/290
      ], 'Tháng 4 nhiều hơn tháng 3 là 290 − 250 = 40 lượt. So với tháng 3, phần tăng là 40/250 · 100% = 16%.', 'April has 290 − 250 = 40 more loans. Compared with March, the rise is 40/250 · 100% = 16%.', figLibrary),
      // q21 · đời sống, đọc hình · trả 3 hộp, nhận 4 hộp: bớt 1/4 = 25%.
      q('q21', 'real-world', PC, 'Quầy sữa ghi “Mua 3 tặng 1”. Bác Hà lấy đúng 4 hộp cùng giá. So với mua lẻ 4 hộp, bác được bớt bao nhiêu phần trăm số tiền?', 'A milk stand says “Buy 3, get 1 free”. Ms Ha takes exactly 4 cartons of the same price. Compared with buying 4 singly, what percentage does she save?', [
        o('Khoảng 33,3%', 'About 33.3%', 'Cách này so 1 hộp tặng với 3 hộp phải trả. Đề so với tiền mua lẻ cả 4 hộp.', 'This compares 1 free carton with the 3 paid for. The question compares with the price of all 4.'),   // lỗi: 1/3
        o('25%', '25%', 'Bác được bớt tiền 1 hộp trong 4 hộp: 1/4 = 25%.', 'She saves the price of 1 carton out of 4: 1/4 = 25%.', true),
        o('75%', '75%', 'Đây là phần tiền bác phải trả. Con tìm phần được bớt.', 'This is the part she pays. Find the part she saves.'),   // lỗi: lấy phần phải trả
        o('10%', '10%', 'Tặng 1 hộp không có nghĩa là bớt 10%. Con tính số hộp tặng so với số hộp lấy về.', 'One free carton does not mean 10% off. Compare the free cartons with all the cartons taken.')   // lỗi: đoán 1 hộp là 10%
      ], 'Mua lẻ 4 hộp phải trả tiền 4 hộp, ở đây chỉ trả tiền 3 hộp. Số tiền được bớt là 1/4 · 100% = 25%.', 'Buying 4 singly means paying for 4; here she pays for 3. The saving is 1/4 · 100% = 25%.', figMilk),
      // q22 · vận dụng · 400 000 − 180 000 = 220 000; − 66 000 = 154 000.
      q('q22', 'real-world', PC, 'Mẹ có 400 000 đồng. Mẹ mua thức ăn hết 45% số tiền, rồi mua sách hết 30% số tiền **còn lại**. Mẹ còn bao nhiêu tiền?', 'Mum has 400 000 dong. She spends 45% of it on food, then 30% of **what is left** on books. How much does she still have?', [
        o('154 000 đồng', '154 000 dong', 'Sau khi mua thức ăn còn 220 000 đồng, mua sách hết 66 000 đồng.', 'After the food she has 220 000 dong left, and the books cost 66 000.', true),
        o('100 000 đồng', '100 000 dong', 'Cách này tính 30% của cả 400 000 đồng. Con đọc lại xem 30% là của số tiền nào.', 'This takes 30% of the whole 400 000. Read again: 30% of what?'),   // lỗi: 100% − 45% − 30%
        o('220 000 đồng', '220 000 dong', 'Đây là số tiền còn lại trước khi mua sách. Con tính tiếp bước sau.', 'This is what was left before the books. Go on to the next step.'),   // lỗi: dừng sau bước một
        o('66 000 đồng', '66 000 dong', 'Đây là tiền mua sách. Đề hỏi số tiền mẹ còn.', 'This is the cost of the books. The question asks what she still has.')   // lỗi: lấy tiền mua sách
      ], 'Tiền thức ăn: 400 000 · 45/100 = 180 000 (đồng), còn 220 000 đồng. Tiền sách: 220 000 · 30/100 = 66 000 (đồng). Mẹ còn 220 000 − 66 000 = 154 000 (đồng).', 'Food: 400 000 · 45/100 = 180 000 dong, leaving 220 000. Books: 220 000 · 30/100 = 66 000. She still has 220 000 − 66 000 = 154 000 dong.')
    ] }
  ];

  /* ---------- tự luận: lời giải từng bước kèm điểm từng ý ---------- */
  var written = [
    // tl1 · −3 + 4,2 = 1,2; 68 − 50 = 18; 25 : 6 = 4,1666… ≈ 4,17
    { id: 'tl1', points: 1.5, review: DE,
      prompt: { vi: '**Bài 1** (1,5 điểm).\na) Tính (−7,5) · 0,4 + 4,2.\nb) Tính hợp lí: 6,8 · 3,7 + 6,8 · 6,3 − 0,5 : 0,01.\nc) Sợi dây dài 25 m được cắt thành 6 đoạn bằng nhau. Mỗi đoạn dài bao nhiêu mét? Làm tròn kết quả đến hàng phần trăm.',
        en: '**Problem 1** (1.5 points).\na) Work out (−7.5) · 0.4 + 4.2.\nb) Work out in a clever way: 6.8 · 3.7 + 6.8 · 6.3 − 0.5 : 0.01.\nc) A 25 m rope is cut into 6 equal pieces. How long is each piece, in metres? Round to the nearest hundredth.' },
      solution: { vi: '• a) Nhân trước: (−7,5) · 0,4 = −3 (0,25 điểm)\n• −3 + 4,2 = 1,2 (0,25 điểm)\n• b) Đặt thừa số chung: 6,8 · (3,7 + 6,3) = 6,8 · 10 = 68 (0,25 điểm)\n• 0,5 : 0,01 = 50, nên kết quả là 68 − 50 = 18 (0,25 điểm)\n• c) Mỗi đoạn dài 25 : 6 = 4,166… (m) (0,25 điểm)\n• Chữ số ở hàng phần nghìn là 6 nên hàng phần trăm tăng 1: mỗi đoạn dài khoảng 4,17 m (0,25 điểm)\n• Tự chấm: đúng cả ba câu là **Đúng hết**; đúng một hoặc hai câu là **Đúng một phần**; chưa đúng câu nào là **Chưa đúng**.',
        en: '• a) Multiply first: (−7.5) · 0.4 = −3 (0.25 pts)\n• −3 + 4.2 = 1.2 (0.25 pts)\n• b) Take out the common factor: 6.8 · (3.7 + 6.3) = 6.8 · 10 = 68 (0.25 pts)\n• 0.5 : 0.01 = 50, so the result is 68 − 50 = 18 (0.25 pts)\n• c) Each piece is 25 : 6 = 4.166… m (0.25 pts)\n• The thousandths digit is 6, so the hundredths digit goes up by 1: each piece is about 4.17 m (0.25 pts)\n• Mark yourself: all three parts right is **All right**; one or two parts right is **Partly right**; none right is **Not yet right**.' } },
    // tl2 · 1 500 · 24% = 360; 450 : 36% = 1 250; 810/2 750 ≈ 29,5%
    { id: 'tl2', points: 1.5, review: PC,
      prompt: { vi: '**Bài 2** (1,5 điểm). Giả sử có hai chai nước cam pha sẵn (xem hình, phần tô cam là nước cam ép). Chai A có 1,5 lít, trong đó nước cam ép chiếm 24%. Chai B có 450 ml nước cam ép, chiếm 36% cả chai.\na) Chai A có bao nhiêu mi-li-lít nước cam ép?\nb) Chai B có tất cả bao nhiêu lít?\nc) Đổ hết hai chai vào một bình. Nước cam ép chiếm bao nhiêu phần trăm cả bình? Làm tròn kết quả đến hàng phần mười.',
        en: '**Problem 2** (1.5 points). Suppose there are two bottles of mixed orange drink (see the picture; the orange part is pure juice). Bottle A holds 1.5 litres, and 24% of it is pure juice. Bottle B has 450 ml of pure juice, which is 36% of the bottle.\na) How many millilitres of pure juice are in bottle A?\nb) How many litres are in bottle B altogether?\nc) Both bottles are poured into one jug. What percentage of the jug is pure juice? Round to the nearest tenth.' },
      solution: { vi: '• a) Đổi 1,5 lít = 1 500 ml (0,25 điểm)\n• Chai A có 1 500 · 24/100 = 360 (ml) nước cam ép (0,25 điểm)\n• b) Chai B có tất cả 450 : 36/100 = 450 · 100 : 36 = 1 250 (ml) (0,25 điểm)\n• 1 250 ml = 1,25 lít (0,25 điểm)\n• c) Cả bình có 360 + 450 = 810 (ml) nước cam ép trong 1 500 + 1 250 = 2 750 (ml) (0,25 điểm)\n• Nước cam ép chiếm 810/2 750 · 100% = 29,45…%, làm tròn thành 29,5% (0,25 điểm)\n• Tự chấm: đúng cả ba câu là **Đúng hết**; đúng câu a, b nhưng ở câu c lấy trung bình của 24% và 36% là **Đúng một phần**; chưa làm được câu nào là **Chưa đúng**.',
        en: '• a) Change 1.5 litres to 1 500 ml (0.25 pts)\n• Bottle A has 1 500 · 24/100 = 360 ml of pure juice (0.25 pts)\n• b) Bottle B holds 450 : 36/100 = 450 · 100 : 36 = 1 250 ml (0.25 pts)\n• 1 250 ml = 1.25 litres (0.25 pts)\n• c) The jug has 360 + 450 = 810 ml of pure juice in 1 500 + 1 250 = 2 750 ml (0.25 pts)\n• Pure juice makes up 810/2 750 · 100% = 29.45…%, which rounds to 29.5% (0.25 pts)\n• Mark yourself: all three parts right is **All right**; parts a and b right but averaging 24% and 36% in part c is **Partly right**; no part done is **Not yet right**.' },
      figure: figJuice }
  ];

  KL.mockExams.register({
    id: 'toan6-t2', course: 'toan6', grade: 6, month: 2, minutes: 45,
    title: { vi: 'Thi thử tháng 2 · Toán 6', en: 'February practice test · Grade 6 maths' },
    scope: { vi: 'Chương VII · Số thập phân (Bài 28–31)', en: 'Chapter VII · Decimals (Lessons 28–31)' },
    intro: [{ vi: 'Trắc nghiệm 7 điểm, tự luận 3 điểm. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'Multiple choice: 7 points. Written problems: 3 points. Do the written ones on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
