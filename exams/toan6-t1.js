/* Thi thử tháng 1 · Toán 6 (Kết nối tri thức, tập hai): Chương VI · Phân số (Bài 23–27).
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 45 phút.
 * Phạm vi và thuật ngữ theo hai bài m6-fractions, m6-fraction-ops; số Bài đối chiếu mục lục SGK. Câu chữ, số liệu và hình đều tự soạn.
 * Dòng "lỗi" cạnh mỗi phương án sai ghi lỗi ứng với phương án đó; phản hồi chỉ ra chỗ nhầm và việc nên làm tiếp, không đọc đáp số.
 * 9 hình (khung rộng 400, chữ cỡ 20 trở lên, vẽ theo toạ độ thật): q01, q05, q08, q11, q14, q18, q20, q22, tl2.
 * tests/exams-toan6-t1.test.js tính lại mọi đáp số, mọi phương án sai và đo lại các hình.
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

  /* ---------- q01: bốn băng giấy dài bằng nhau (300 đơn vị), [số ô, số ô tô] ---------- */
  var figStrips = (function () {
    var s = '';
    [['A', 10, 3], ['B', 10, 6], ['C', 5, 2], ['D', 8, 3]].forEach(function (b, i) {
      var y = 18 + i * 44, w = 300 / b[1];
      s += label([42, y + 15], b[0], { size: 24 });
      for (var k = 0; k < b[1]; k++) s += rect(70 + k * w, y, w, 30, k < b[2] ? MID : '#fff', (k < b[2] ? 'on' : 'off') + ' ' + b[0]);
    });
    return fig(198, s, 'Bốn băng giấy A, B, C, D dài bằng nhau, mỗi băng chia thành các ô bằng nhau và tô màu một số ô đầu.',
      'Four equal paper strips A, B, C and D. Each is split into equal boxes and the first few boxes are coloured.');
  })();

  /* ---------- q05: trục số từ 2 đến 4, mỗi đơn vị 8 khoảng, 1 đơn vị = 168; E = 3 + 3/8 ---------- */
  var figNumberLine = (function () {
    var X = 32, u = 168, y = 74, s = line([16, y], [384, y], { cls: 'axis' });
    for (var k = 0; k <= 16; k++) s += line([X + k * u / 8, y - (k % 8 ? 8 : 14)], [X + k * u / 8, y + (k % 8 ? 8 : 14)], { w: k % 8 ? 2 : 4, cls: 'tick' });
    [2, 3, 4].forEach(function (n) { s += label([X + (n - 2) * u, y + 34], String(n), { size: 24 }); });
    s += dot([X + 11 * u / 8, y], RED, 'E') + label([X + 11 * u / 8, y - 30], 'E', { size: 24, color: RED });
    return fig(126, s, 'Đoạn trục số từ 2 đến 4. Các vạch nhỏ chia mỗi đơn vị thành những khoảng bằng nhau. Điểm E nằm ở một vạch nhỏ giữa 3 và 4.',
      'A number line from 2 to 4. Small ticks split each unit into equal gaps. Point E is on a small tick between 3 and 4.');
  })();

  /* ---------- q08: phần hạt nảy mầm của ba bạn ---------- */
  var figSeeds = fig(196, table([30, 170, 370], [14, 56, 98, 140, 182], [
    [['Bạn', 'Name'], ['Phần nảy mầm', 'Sprouted']], [['An'], ['7/10']], [['Bình', 'Binh'], ['11/15']], [['Chi'], ['2/3']]]),
  'Bảng phần hạt nảy mầm. An: 7/10. Bình: 11/15. Chi: 2/3.', 'A table of the part of the seeds that sprouted. An: 7/10. Binh: 11/15. Chi: 2/3.');

  /* ---------- q11: băng 24 giờ, 1 giờ = 15 đơn vị; ngủ từ 0 đến 6 giờ và từ 21 đến 24 giờ ---------- */
  var figDay = (function () {
    var X = 20, u = 15, y = 40, s = rect(X, y, 24 * u, 44, '#fff', 'day') + rect(X, y, 6 * u, 44, MID, 'sleep') + rect(X + 21 * u, y, 3 * u, 44, MID, 'sleep');
    for (var h = 1; h < 24; h++) s += line([X + h * u, y + 44], [X + h * u, y + 44 + (h % 3 ? 7 : 13)], { w: 2, cls: 'hour' });
    [0, 6, 12, 18, 24].forEach(function (n) { s += label([X + n * u, y + 72], String(n)); });
    s += label([200, y - 20], 'Một ngày của Nam (giờ)', { weight: 600, color: SOFT }, 'One day for Nam (hours)') + label([X + 3 * u, y + 22], 'Ngủ', {}, 'Sleep') + label([X + 13.5 * u, y + 22], 'Thức', {}, 'Awake');
    return fig(134, s, 'Một băng dài biểu diễn 24 giờ, vạch nhỏ chia từng giờ. Phần tô màu là lúc Nam ngủ, từ 0 giờ đến 6 giờ và từ 21 giờ đến 24 giờ.',
      'A strip stands for 24 hours, with a small tick for each hour. The coloured parts are when Nam sleeps: from 0 to 6 and from 21 to 24.');
  })();

  /* ---------- q14: 5 hàng, 8 cột, ô 32; 2 hàng đầu và 3 cột đầu tô nhạt, phần chung tô đậm ---------- */
  var figGrid = (function () {
    var s = '';
    for (var r = 0; r < 5; r++) for (var c = 0; c < 8; c++) {
      var both = r < 2 && c < 3, any = r < 2 || c < 3;
      s += rect(72 + c * 32, 16 + r * 32, 32, 32, both ? BLUE : any ? FILL : '#fff', both ? 'both' : any ? 'any' : 'none');
    }
    return fig(192, s, 'Một hình chữ nhật chia thành các ô bằng nhau, 5 hàng và 8 cột. Hai hàng đầu và ba cột đầu tô nhạt, chỗ chung của chúng tô đậm.',
      'A rectangle split into equal boxes, 5 rows and 8 columns. The first two rows and the first three columns are lightly coloured; where they overlap is dark.');
  })();

  /* ---------- q18: 3 bánh cắt 4 miếng, 4 bánh cắt 3 miếng; phần của một bạn tô màu ---------- */
  var figCakes = (function () {
    var R = 36, s = '';
    function cake(cx, cy, n, on) {
      function at(k) { var a = 2 * Math.PI * k / n; return [cx + R * Math.sin(a), cy - R * Math.cos(a)]; }
      var t = '<circle class="cake" data-n="' + n + '" cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="' + CREAM + '" stroke="' + AMBER + '" stroke-width="3"/>';
      if (on) t += '<path class="slice" data-n="' + n + '" d="M' + cx + ',' + cy + ' L' + f(at(0)[0]) + ',' + f(at(0)[1]) + ' A' + R + ',' + R + ' 0 0 1 ' + f(at(1)[0]) + ',' + f(at(1)[1]) + ' Z" fill="' + MID + '"/>';
      for (var k = 0; k < n; k++) t += line([cx, cy], at(k), { color: AMBER, w: 2, cls: 'cut' });
      return t;
    }
    [110, 200, 290].forEach(function (x, i) { s += cake(x, 52, 4, !i); });
    [65, 155, 245, 335].forEach(function (x, i) { s += cake(x, 138, 3, !i); });
    return fig(190, s, 'Bảy chiếc bánh tròn to bằng nhau. Hàng trên có 3 chiếc, mỗi chiếc cắt thành 4 miếng bằng nhau. Hàng dưới có 4 chiếc, mỗi chiếc cắt thành 3 miếng bằng nhau. Mỗi hàng có một miếng tô xanh.',
      'Seven round cakes of the same size. Top row: 3 cakes, each cut into 4 equal slices. Bottom row: 4 cakes, each cut into 3 equal slices. One slice in each row is blue.');
  })();

  /* ---------- q20: thanh tải tệp 8 phần, 3 phần đầu đã tải 96 MB ---------- */
  var figDownload = (function () {
    var s = '';
    for (var k = 0; k < 8; k++) s += rect(32 + k * 42, 52, 42, 40, k < 3 ? MID : '#fff', k < 3 ? 'on' : 'off');
    s += span(32, 32 + 3 * 42, 38) + label([32 + 63, 18], '96 MB') + span(32, 368, 112) + label([200, 134], 'Cả tệp: ? MB', {}, 'Whole file: ? MB');
    return fig(156, s, 'Thanh tải tệp chia thành 8 phần bằng nhau, 3 phần đầu tô xanh là đã tải, ứng với 96 MB. Dung lượng cả tệp ghi dấu hỏi.',
      'A download bar split into 8 equal parts. The first 3 are blue: 96 MB downloaded. The size of the whole file is a question mark.');
  })();

  /* ---------- q22: tấm vải dài 3 m, 1 m = 110 đơn vị ---------- */
  var figCloth = (function () {
    var X = 34, u = 110, s = rect(X, 22, 3 * u, 50, '#fbcfe8', 'cloth');
    for (var k = 0; k <= 3; k++) s += line([X + k * u, 72], [X + k * u, 86], { w: 3, cls: 'metre' }) + label([X + k * u, 104], k ? k + ' m' : '0');
    s += label([200, 47], 'Tấm vải lúc đầu', {}, 'The cloth at first');
    return fig(128, s, 'Tấm vải lúc đầu dài 3 m, bên dưới có vạch 0, 1 m, 2 m, 3 m.', 'The cloth at first is 3 m long, with marks at 0, 1 m, 2 m and 3 m below it.');
  })();

  /* ---------- tl2: 270 chiếc đèn, 9 phần, lớp 6A 2 phần ---------- */
  var figLamps = (function () {
    var X = 29, w = 38, s = '';
    for (var k = 0; k < 9; k++) s += rect(X + k * w, 48, w, 40, k < 2 ? '#fcd34d' : '#fff', k < 2 ? 'on' : 'off');
    s += label([X + w, 24], '6A') + label([X + 5.5 * w, 24], '6B và 6C', {}, '6B and 6C') + span(X, X + 9 * w, 106) + label([200, 130], '270 chiếc đèn', {}, '270 lanterns');
    return fig(154, s, 'Thanh 9 phần bằng nhau biểu diễn 270 chiếc đèn. Hai phần đầu tô vàng là của lớp 6A, các phần còn lại là của lớp 6B và 6C.',
      'A bar of 9 equal parts stands for 270 lanterns. The first two, in yellow, are from class 6A; the rest are from classes 6B and 6C.');
  })();

  /* ---------- câu hỏi ---------- */
  var FR = 'm6-fractions', FO = 'm6-fraction-ops';
  var groups = [
    { title: { vi: 'Phần 1 · Phân số bằng nhau, rút gọn (Bài 23)', en: 'Part 1 · Equal fractions, simplifying (Lesson 23)' }, items: [
      // q01 · nhận biết, đọc hình · 6/10 = 3/5.
      q('q01', 'connect', FR, 'Bốn băng giấy dài bằng nhau. Băng nào có phần tô màu bằng 3/5 cả băng?', 'The four strips are equally long. Which strip has 3/5 of it coloured?', [
        o('Băng A', 'Strip A', 'Băng này có 3 ô tô, nhưng chia thành 10 ô chứ không phải 5. Muốn giữ phân số thì phải nhân cả tử và mẫu.', 'This strip has 3 coloured boxes, but 10 boxes in all, not 5. To keep the fraction, multiply top and bottom.'),   // lỗi: chỉ nhân mẫu
        o('Băng B', 'Strip B', 'Có 6 ô tô trong 10 ô, và 6/10 = 3/5.', '6 of the 10 boxes are coloured, and 6/10 = 3/5.', true),
        o('Băng C', 'Strip C', 'Ở băng này, 3/5 là phần để trắng. Con đếm lại số ô được tô.', 'On this strip, 3/5 is the white part. Count the coloured boxes again.'),   // lỗi: lấy phần không tô
        o('Băng D', 'Strip D', 'Số 3 và số 5 ở đây là số ô tô và số ô trắng. Mẫu số phải là số ô của cả băng.', 'Here 3 and 5 count coloured boxes and white boxes. The denominator must count all the boxes.')   // lỗi: so phần tô với phần trắng
      ], 'Nhân cả tử và mẫu của 3/5 với 2 thì được 6/10. Vậy cần tìm băng có 6 ô tô trong 10 ô.', 'Multiply the top and bottom of 3/5 by 2 to get 6/10. So look for 6 coloured boxes out of 10.', figStrips),
      // q02 · thông hiểu · ƯCLN(25, 36) = 1; 21/35 = 3/5; 17/51 = 1/3; 26/39 = 2/3.
      q('q02', 'explain', FR, 'Phân số nào đã tối giản?', 'Which fraction is already in simplest form?', [
        o('21/35', '21/35', 'Tử và mẫu đều có trong bảng nhân 7. Con chia thử cả hai cho 7.', 'Both numbers are in the 7 times table. Try dividing both by 7.'),   // lỗi: không thấy ước chung 7
        o('17/51', '17/51', 'Số 17 là số nguyên tố, nhưng mẫu vẫn có thể chia hết cho 17. Con thử lấy 51 chia cho 17.', '17 is prime, but the denominator may still be divisible by it. Try 51 divided by 17.'),   // lỗi: thấy tử nguyên tố là kết luận
        o('26/39', '26/39', 'Hai số này còn một ước chung lớn hơn 10. Con phân tích 26 và 39 ra thừa số nguyên tố.', 'These two still share a factor bigger than 10. Break 26 and 39 into prime factors.'),   // lỗi: chỉ thử các ước nhỏ
        o('25/36', '25/36', '25 = 5 · 5, còn 36 = 2 · 2 · 3 · 3, không có thừa số nguyên tố chung.', '25 = 5 · 5 and 36 = 2 · 2 · 3 · 3 share no prime factor.', true)
      ], '25 và 36 chỉ có ước chung là 1 và −1. Ba phân số kia rút gọn được: 21/35 = 3/5, 17/51 = 1/3, 26/39 = 2/3.', '25 and 36 share only the factors 1 and −1. The other three simplify: 21/35 = 3/5, 17/51 = 1/3, 26/39 = 2/3.'),
      // q03 · thông hiểu · 45/−63 = −5/7.
      q('q03', 'compute', FR, 'Viết 45/(−63) thành phân số tối giản có **mẫu dương** thì được phân số nào?', 'Write 45/(−63) in simplest form with a **positive denominator**. Which fraction do you get?', [
        o('−5/7', '−5/7', 'Chia cả tử và mẫu cho −9 thì vừa rút gọn vừa có mẫu dương.', 'Dividing top and bottom by −9 simplifies it and makes the denominator positive.', true),
        o('5/7', '5/7', 'Con xem lại dấu nhé. Một số dương chia cho một số âm thì ra số dương hay số âm?', 'Check the sign. Is a positive number divided by a negative one positive or negative?'),   // lỗi: bỏ mất dấu âm
        o('5/(−7)', '5/(−7)', 'Giá trị đúng rồi, nhưng mẫu vẫn còn âm. Con nhân cả tử và mẫu với −1.', 'The value is right, but the denominator is still negative. Multiply top and bottom by −1.'),   // lỗi: quên yêu cầu mẫu dương
        o('−15/21', '−15/21', 'Phân số này còn rút gọn được nữa. Con tìm thêm ước chung của 15 và 21.', 'This one can be simplified further. Find another common factor of 15 and 21.')   // lỗi: mới chia cho 3
      ], 'ƯCLN của 45 và 63 là 9. Chia cả tử và mẫu cho −9: 45 : (−9) = −5 và (−63) : (−9) = 7.', 'The greatest common factor of 45 and 63 is 9. Divide both by −9: 45 : (−9) = −5 and (−63) : (−9) = 7.'),
      // q04 · tìm lỗi · 16/19 đã tối giản; bỏ số hạng 10 không phải là chia.
      q('q04', 'find-error', FR, 'Bạn Long viết: 16/19 = (10 + 6)/(10 + 9) = 6/9 = 2/3. Nhận xét nào đúng?', 'Long writes: 16/19 = (10 + 6)/(10 + 9) = 6/9 = 2/3. Which comment is right?', [
        o('Long đúng, vì tử và mẫu cùng bớt 10', 'Long is right: both lose the same 10', 'Con thử với 11/12, bớt 10 ở cả tử và mẫu thì được 1/2. Hai phân số ấy có bằng nhau không?', 'Try 11/12: taking 10 from both gives 1/2. Are those two fractions equal?'),   // lỗi: cho rằng trừ cùng một số thì giữ phân số
        o('Long sai ở bước đầu, vì 19 không tách được', 'The first step is wrong: 19 cannot be split', '19 = 10 + 9 là đúng, tách như vậy vẫn được. Con xem bước tiếp theo.', '19 = 10 + 9 is true, so that split is fine. Look at the next step.'),   // lỗi: nhầm số nguyên tố với số không tách được thành tổng
        o('Long sai ở bước hai, vì đó không phải phép chia', 'The second step is wrong: it is not division', 'Rút gọn là chia cả tử và mẫu cho một ước chung, còn ở đây số hạng 10 bị bỏ đi.', 'Simplifying means dividing both by a common factor, but here the term 10 was just dropped.', true),
        o('Long sai ở bước cuối, vì 6/9 đã tối giản', 'The last step is wrong: 6/9 is simplest', '6 và 9 còn ước chung là 3, nên bước cuối làm được. Con xem các bước trước.', '6 and 9 still share the factor 3, so the last step is fine. Look at the earlier steps.')   // lỗi: không thấy ước chung 3
      ], 'Chỉ nhân hoặc chia cả tử và mẫu với cùng một số khác 0 mới giữ được phân số. Bỏ số hạng 10 là trừ. Nhân chéo: 16 · 3 = 48, còn 19 · 2 = 38, nên 16/19 khác 2/3.', 'Only multiplying or dividing both by the same non-zero number keeps the fraction. Dropping the 10 is subtracting. Cross products: 16 · 3 = 48 but 19 · 2 = 38, so 16/19 is not 2/3.')
    ] },
    { title: { vi: 'Phần 2 · So sánh phân số, hỗn số dương, vận dụng (Bài 24)', en: 'Part 2 · Comparing fractions, mixed numbers, using them (Lesson 24)' }, items: [
      // q05 · đọc trục số · E = 3 + 3/8.
      q('q05', 'connect', FR, 'Điểm E trên trục số biểu diễn hỗn số nào?', 'Which mixed number does point E show?', [
        o('2 3/8', '2 3/8', 'Con xem E nằm giữa hai số nguyên nào. Phần nguyên là số ở bên trái E.', 'Between which two whole numbers is E? The whole part is the one on its left.'),   // lỗi: lấy phần nguyên từ số đầu trục
        o('3 3/8', '3 3/8', 'Từ 3 đi thêm 3 khoảng, mỗi khoảng là 1/8.', 'From 3, go 3 more gaps of 1/8 each.', true),
        o('3 3/7', '3 3/7', 'Mẫu số là số khoảng trong một đơn vị, không phải số vạch nhỏ ở giữa. Con đếm lại các khoảng.', 'The denominator counts the gaps in one unit, not the small ticks between. Count the gaps again.'),   // lỗi: đếm 7 vạch thay vì 8 khoảng
        o('3 5/8', '3 5/8', 'Số khoảng này đếm ngược từ 4 về. Con đếm từ 3 sang phải.', 'This counts back from 4. Count to the right from 3.')   // lỗi: đếm từ bên phải
      ], 'Mỗi đơn vị chia thành 8 khoảng bằng nhau. E ở bên phải số 3 và cách số 3 đúng 3 khoảng, nên E biểu diễn 3 3/8.', 'Each unit is split into 8 equal gaps. E is 3 gaps to the right of 3, so it shows 3 3/8.', figNumberLine),
      // q06 · nhận biết · (5 · 9 + 2)/9 = 47/9.
      q('q06', 'compute', FR, 'Hỗn số 5 2/9 (năm và hai phần chín) bằng phân số nào?', 'Which fraction equals the mixed number 5 2/9 (five and two ninths)?', [
        o('47/9', '47/9', '5 đơn vị là 45 phần chín, thêm 2 phần chín nữa.', '5 units are 45 ninths, plus 2 more ninths.', true),
        o('52/9', '52/9', 'Tử số này chỉ ghép hai chữ số 5 và 2 cạnh nhau. Con tính xem 5 đơn vị là bao nhiêu phần chín.', 'This top just puts the digits 5 and 2 side by side. How many ninths are in 5 units?'),   // lỗi: ghép chữ số
        o('19/9', '19/9', 'Tử số này lấy 5 nhân 2 rồi cộng 9. Con đổi 5 đơn vị ra phần chín trước.', 'This top is 5 times 2 plus 9. First change 5 units into ninths.'),   // lỗi: 5 · 2 + 9
        o('7/9', '7/9', 'Phân số này bé hơn 1, còn hỗn số thì lớn hơn 5. Con nhớ mỗi đơn vị có 9 phần chín.', 'This is less than 1, but the mixed number is more than 5. Each unit has 9 ninths.')   // lỗi: 5 + 2
      ], '5 2/9 = (5 · 9 + 2)/9 = 47/9.', '5 2/9 = (5 · 9 + 2)/9 = 47/9.'),
      // q07 · vận dụng · −1/2 = −6/12 < −5/12 < −4/12 = −1/3.
      q('q07', 'compute', FR, 'Phân số nào lớn hơn −1/2 và nhỏ hơn −1/3?', 'Which fraction is greater than −1/2 and less than −1/3?', [
        o('−7/12', '−7/12', 'Với số âm, tử càng xa 0 thì phân số càng bé. Con so lại phân số này với −1/2.', 'With negatives, a top farther from 0 makes a smaller fraction. Compare this one with −1/2 again.'),   // lỗi: so sánh như số dương
        o('−1/4', '−1/4', 'Phân số này nằm bên phải −1/3 trên trục số. Con quy đồng mẫu 12 để thấy rõ.', 'This one is to the right of −1/3 on the number line. Use denominator 12 to see it.'),   // lỗi: thấy mẫu 4 lớn hơn 3 nên cho là bé hơn −1/3
        o('−5/12', '−5/12', '−1/2 = −6/12, −1/3 = −4/12, và −6 < −5 < −4.', '−1/2 = −6/12, −1/3 = −4/12, and −6 < −5 < −4.', true),
        o('5/12', '5/12', 'Số cần tìm nằm giữa hai số âm. Con xem lại dấu của phân số này.', 'The number lies between two negatives. Check the sign of this fraction.')   // lỗi: bỏ dấu âm
      ], 'Quy đồng mẫu 12: −1/2 = −6/12 và −1/3 = −4/12. Tử phải nằm giữa −6 và −4.', 'With denominator 12, −1/2 = −6/12 and −1/3 = −4/12. The top must be between −6 and −4.'),
      // q08 · đời sống, đọc bảng · 7/10 = 21/30; 11/15 = 22/30; 2/3 = 20/30.
      q('q08', 'real-world', FR, 'Ba bạn gieo **cùng số hạt** đậu như nhau. Giả sử phần hạt nảy mầm của mỗi bạn như trong bảng. Ai có nhiều hạt nảy mầm nhất?', 'Three friends sow the **same number** of beans. Suppose the table shows what part of each friend’s beans sprouted. Who has the most sprouts?', [
        o('Bạn An, 7/10', 'An, 7/10', 'Mỗi phần mười to hơn mỗi phần mười lăm, nhưng số phần cũng khác nhau. Con quy đồng mẫu 30.', 'A tenth is bigger than a fifteenth, but the numbers of parts differ too. Use denominator 30.'),   // lỗi: chỉ nhìn mẫu bé hơn
        o('Bạn Bình, 11/15', 'Binh, 11/15', 'Với mẫu 30, phần của bạn này có tử lớn nhất.', 'With denominator 30, this friend has the largest top.', true),
        o('Bạn Chi, 2/3', 'Chi, 2/3', 'Chỉ thiếu một phần là đủ cả, nhưng một phần ba thì khá to. Con quy đồng mẫu 30 rồi so tử.', 'Only one part is missing, but a third is a big part. Use denominator 30 and compare the tops.'),   // lỗi: so số phần còn thiếu
        o('Chưa biết, vì mẫu khác nhau', 'Unknown, the denominators differ', 'Mẫu khác nhau vẫn so được. Con đưa ba phân số về cùng một mẫu dương.', 'You can still compare them. Give all three the same positive denominator.')   // lỗi: tưởng khác mẫu thì không so được
      ], 'Mẫu chung là 30: 7/10 = 21/30, 11/15 = 22/30, 2/3 = 20/30. Vì 22 > 21 > 20 nên Bình có nhiều hạt nảy mầm nhất.', 'With denominator 30: 7/10 = 21/30, 11/15 = 22/30, 2/3 = 20/30. Since 22 > 21 > 20, Binh has the most sprouts.', figSeeds),
      // q09 · đời sống · 38 : 8 = 4 dư 6 ⇒ 5 thuyền.
      q('q09', 'real-world', FR, 'Đoàn tham quan có 38 người, mỗi thuyền chở nhiều nhất 8 người. Tính ra 38/8 = 4 3/4. Cần ít nhất bao nhiêu thuyền để chở hết mọi người trong một lượt?', 'A tour group has 38 people and each boat holds at most 8. We get 38/8 = 4 3/4. At least how many boats are needed to take everyone in one go?', [
        o('4 thuyền', '4 boats', 'Phần nguyên cho biết số thuyền chở đầy. Những người còn lại sẽ đi bằng gì?', 'The whole part is the number of full boats. How will the remaining people travel?'),   // lỗi: chỉ lấy phần nguyên
        o('4 3/4 thuyền', '4 3/4 boats', 'Thuyền phải là nguyên chiếc. Con nghĩ xem phần 3/4 kia cần thêm gì.', 'Boats come whole. What does the 3/4 tell you to add?'),   // lỗi: giữ nguyên hỗn số
        o('6 thuyền', '6 boats', 'Số 6 là số người còn lại sau khi các thuyền đã đầy. Con tìm số thuyền cho những người ấy.', 'The 6 is how many people are left after filling boats. Find how many boats those people need.'),   // lỗi: lấy số dư 38 − 32
        o('5 thuyền', '5 boats', 'Sau khi 4 thuyền đầy vẫn còn 6 người, nên cần thêm một thuyền.', 'After 4 full boats, 6 people are left, so one more boat is needed.', true)
      ], '4 thuyền chở được 32 người, còn 6 người. Phần 3/4 nghĩa là thuyền cuối chở 6 trong 8 chỗ, nên phải có thêm một thuyền nữa.', '4 boats take 32 people and 6 are left. The 3/4 means the last boat carries 6 out of 8, so one more boat is needed.'),
      // q10 · thông hiểu · 60 · 9/20 = 27.
      q('q10', 'real-world', FR, 'Giả sử một chuyến phà qua sông hết 9/20 giờ. Đó là bao nhiêu phút?', 'Suppose a ferry crossing takes 9/20 of an hour. How many minutes is that?', [
        o('27 phút', '27 minutes', '1/20 giờ là 3 phút, nên 9 phần như thế là 27 phút.', '1/20 of an hour is 3 minutes, so 9 of them make 27 minutes.', true),
        o('45 phút', '45 minutes', 'Kết quả này coi một giờ có 100 phút. Con đổi lại với số phút đúng của một giờ.', 'This treats an hour as 100 minutes. Use the real number of minutes in an hour.'),   // lỗi: 9/20 của 100
        o('9 phút', '9 minutes', 'Số 9 chỉ là số phần. Con tìm xem 1/20 giờ dài bao nhiêu phút.', 'The 9 only counts parts. How many minutes are in 1/20 of an hour?'),   // lỗi: coi tử là số phút
        o('33 phút', '33 minutes', 'Đây là phần còn lại của một giờ. Con đọc lại xem đề hỏi phần nào.', 'This is the rest of the hour. Read which part the question asks about.')   // lỗi: lấy 11/20
      ], 'Một giờ có 60 phút. 9/20 giờ = 27/60 giờ, tức là 27 phút.', 'An hour has 60 minutes. 9/20 of an hour = 27/60 of an hour, which is 27 minutes.'),
      // q11 · đọc hình · (6 + 3)/24 = 3/8.
      q('q11', 'connect', FR, 'Phần tô màu là lúc Nam ngủ. Nam ngủ bao nhiêu phần của một ngày?', 'The coloured parts show when Nam is asleep. What part of a day does Nam sleep?', [
        o('1/4', '1/4', 'Số này mới tính phần tô bên trái. Con xem buổi tối Nam đi ngủ lúc mấy giờ.', 'This counts only the coloured part on the left. When does Nam go to bed in the evening?'),   // lỗi: bỏ sót phần 21–24 giờ
        o('3/4', '3/4', 'Mẫu số ở đây ứng với 12 giờ. Con đếm xem cả băng có bao nhiêu giờ.', 'This denominator uses 12 hours. How many hours does the whole strip show?'),   // lỗi: coi một ngày 12 giờ
        o('3/8', '3/8', 'Nam ngủ 6 + 3 = 9 giờ trong 24 giờ.', 'Nam sleeps 6 + 3 = 9 hours out of 24.', true),
        o('5/8', '5/8', 'Đây là phần để trắng, lúc Nam thức. Con đọc lại câu hỏi.', 'This is the white part, when Nam is awake. Read the question again.')   // lỗi: lấy phần thức
      ], 'Từ 0 đến 6 giờ là 6 giờ, từ 21 đến 24 giờ là 3 giờ. Nam ngủ 9 giờ, bằng 9/24 = 3/8 ngày.', 'From 0 to 6 is 6 hours and from 21 to 24 is 3 hours. Nam sleeps 9 hours, which is 9/24 = 3/8 of a day.', figDay),
      // q12 · nếu… thì… · 3/5 = 9/15 < 10/15 = 4/6.
      q('q12', 'what-if', FR, 'Có 3 chiếc bánh to bằng nhau chia đều cho 5 bạn. Nếu thêm 1 chiếc bánh như thế và thêm 1 bạn nữa thì phần bánh của mỗi bạn thay đổi thế nào?', 'Three cakes of the same size are shared equally by 5 children. If one more such cake and one more child are added, how does each share change?', [
        o('Vẫn như cũ, vì cùng thêm 1', 'It stays the same: both go up by 1', 'Cộng cùng một số vào tử và mẫu không giữ được phân số. Con so hai phân số trước và sau.', 'Adding the same number to top and bottom does not keep a fraction. Compare the two fractions.'),   // lỗi: cộng cùng một số thì phân số không đổi
        o('Ít hơn, vì có thêm người chia', 'Smaller, as more children share', 'Có thêm người nhưng cũng có thêm bánh. Con viết phần bánh của mỗi bạn lúc sau rồi so.', 'There are more children, but also more cake. Write the new share and compare.'),   // lỗi: chỉ xét mẫu tăng
        o('Chưa biết, vì thiếu cỡ bánh', 'Unknown, as the cake size is missing', 'Các bánh to bằng nhau nên chỉ cần so số phần của một chiếc bánh.', 'The cakes are all the same size, so just compare the parts of one cake.'),   // lỗi: tưởng thiếu dữ kiện
        o('Nhiều hơn, vì 4/6 > 3/5', 'Bigger, because 4/6 > 3/5', 'Quy đồng mẫu 30 thì 4/6 = 20/30, còn 3/5 = 18/30.', 'With denominator 30, 4/6 = 20/30 and 3/5 = 18/30.', true)
      ], 'Lúc đầu mỗi bạn được 3/5 chiếc, lúc sau được 4/6 chiếc. 3/5 = 18/30 và 4/6 = 20/30, nên phần mỗi bạn tăng lên.', 'At first each child gets 3/5 of a cake, later 4/6. As 3/5 = 18/30 and 4/6 = 20/30, each share grows.')
    ] },
    { title: { vi: 'Phần 3 · Cộng, trừ, nhân, chia phân số (Bài 25–26)', en: 'Part 3 · Adding, subtracting, multiplying, dividing (Lessons 25–26)' }, items: [
      // q13 · thông hiểu · −14/30 + 9/30 = −5/30 = −1/6.
      q('q13', 'compute', FO, 'Kết quả của phép tính −7/15 + 3/10 là bao nhiêu?', 'What is −7/15 + 3/10?', [
        o('1/6', '1/6', 'Quy đồng đã đúng. Con xem lại dấu, phần âm và phần dương thì phần nào lớn hơn?', 'The common denominator is right. Check the sign: which is larger, the negative part or the positive part?'),   // lỗi: sai dấu
        o('−1/6', '−1/6', 'Mẫu chung là 30, và −14/30 + 9/30 = −5/30.', 'The common denominator is 30, and −14/30 + 9/30 = −5/30.', true),
        o('−4/25', '−4/25', 'Cách này cộng tử với tử, mẫu với mẫu. Con quy đồng mẫu trước đã.', 'This adds top to top and bottom to bottom. Find a common denominator first.'),   // lỗi: cộng tử, cộng mẫu
        o('−23/30', '−23/30', 'Hai phân số khác dấu mà ở đây lại cộng 14 với 9. Con nhớ quy tắc cộng hai số nguyên khác dấu.', 'The two fractions have different signs, but this adds 14 and 9. Recall how to add integers with different signs.')   // lỗi: cộng hai phần số rồi đặt dấu trừ
      ], 'Mẫu chung là 30: −7/15 = −14/30, 3/10 = 9/30. Tổng là (−14 + 9)/30 = −5/30 = −1/6.', 'The common denominator is 30: −7/15 = −14/30 and 3/10 = 9/30. The sum is (−14 + 9)/30 = −5/30 = −1/6.'),
      // q14 · đọc hình · 2/5 · 3/8 = 6/40.
      q('q14', 'connect', FO, 'Coi cả hình chữ nhật là 1. Diện tích phần **tô đậm** bằng kết quả của phép tính nào?', 'Take the whole rectangle as 1. Which calculation gives the area of the **dark** part?', [
        o('2/5 · 3/8', '2/5 · 3/8', 'Phần đậm là 2 trong 5 hàng của 3 trong 8 cột, tức là 6 ô trong 40 ô.', 'The dark part is 2 of the 5 rows across 3 of the 8 columns: 6 boxes out of 40.', true),
        o('2/5 + 3/8', '2/5 + 3/8', 'Tổng này lớn hơn cả phần 2 hàng. Phần đậm là chỗ chung của hàng và cột, con tìm phép tính cho chỗ chung.', 'This sum is larger than the 2 rows alone. The dark part is where rows and columns overlap.'),   // lỗi: cộng thay vì nhân
        o('3/5 · 5/8', '3/5 · 5/8', 'Đây là phần để trắng, gồm những hàng và cột không tô. Con đếm các hàng, các cột có tô.', 'This is the white part, from the rows and columns left blank. Count the coloured rows and columns.'),   // lỗi: lấy phần không tô
        o('2/3 · 3/5', '2/3 · 3/5', 'Hai mẫu số này là số hàng và số cột không tô. Mẫu phải là tất cả các hàng, tất cả các cột.', 'These denominators count the blank rows and columns. They must count all rows and all columns.')   // lỗi: so phần tô với phần không tô
      ], 'Có 2 trong 5 hàng và 3 trong 8 cột. Chỗ chung có 2 · 3 = 6 ô trong 5 · 8 = 40 ô, tức là 2/5 · 3/8 = 6/40.', 'There are 2 of 5 rows and 3 of 8 columns. They share 2 · 3 = 6 boxes out of 5 · 8 = 40, so 2/5 · 3/8 = 6/40.', figGrid),
      // q15 · thông hiểu · (−9/14) · (7/3) = −3/2.
      q('q15', 'compute', FO, 'Kết quả của phép tính (−9/14) : (3/7) là bao nhiêu?', 'What is (−9/14) : (3/7)? (“:” means “divided by”.)', [
        o('−27/98', '−27/98', 'Kết quả này là của phép nhân. Muốn chia, con đổi số chia thành phân số nghịch đảo trước.', 'This is the result of multiplying. To divide, first turn the divisor into its reciprocal.'),   // lỗi: nhân luôn
        o('−2/3', '−2/3', 'Phân số bị đảo ở đây là số bị chia. Con xem số nào đứng sau dấu chia.', 'Here the first number was turned over. Which number comes after the division sign?'),   // lỗi: đảo số bị chia
        o('−3/2', '−3/2', '(−9/14) · (7/3) = −63/42, rút gọn được −3/2.', '(−9/14) · (7/3) = −63/42, which simplifies to −3/2.', true),
        o('3/2', '3/2', 'Con xem lại dấu. Số âm chia cho số dương thì được số gì?', 'Check the sign. What do you get when a negative is divided by a positive?')   // lỗi: bỏ dấu âm
      ], 'Chia cho 3/7 là nhân với 7/3: (−9/14) · (7/3) = −63/42 = −3/2.', 'Dividing by 3/7 is multiplying by 7/3: (−9/14) · (7/3) = −63/42 = −3/2.'),
      // q16 · tìm lỗi · 4 : (2/3 + 1/6) = 4 : 5/6 = 24/5, không phải 30.
      q('q16', 'find-error', FO, 'Bạn Thu tính: 4 : (2/3 + 1/6) = 4 : 2/3 + 4 : 1/6 = 6 + 24 = 30. Nhận xét nào đúng?', 'Thu works out: 4 : (2/3 + 1/6) = 4 : 2/3 + 4 : 1/6 = 6 + 24 = 30. Which comment is right?', [
        o('Thu làm đúng, vì đã chia cho từng số hạng', 'Thu is right: each term was divided', 'Con thử với số nguyên: 12 : (2 + 4) và 12 : 2 + 12 : 4 có bằng nhau không?', 'Try whole numbers: are 12 : (2 + 4) and 12 : 2 + 12 : 4 equal?'),   // lỗi: tưởng chia có tính chất phân phối theo số chia
        o('Thu sai, vì 4 : 2/3 phải bằng 8/3', 'Thu is wrong: 4 : 2/3 should be 8/3', '8/3 là kết quả của 4 nhân 2/3. Phép chia này Thu tính đúng, con xem lại thứ tự các bước.', '8/3 is 4 times 2/3. Thu did this division correctly, so check the order of the steps.'),   // lỗi: nhân thay vì chia
        o('Thu sai, vì 4 : 1/6 phải bằng 4/6', 'Thu is wrong: 4 : 1/6 should be 4/6', 'Trong 4 đơn vị có rất nhiều phần 1/6, nên thương phải lớn. Con xem lại thứ tự các bước.', 'There are many sixths in 4 units, so that answer must be large. Check the order of the steps.'),   // lỗi: chia thành nhân
        o('Thu sai, vì phải tính trong ngoặc trước', 'Thu is wrong: do the brackets first', 'Trong ngoặc là 5/6, nên kết quả đúng là 4 : 5/6 = 24/5.', 'The brackets give 5/6, so the correct result is 4 : 5/6 = 24/5.', true)
      ], 'Tính trong ngoặc trước: 2/3 + 1/6 = 5/6. Sau đó 4 : 5/6 = 4 · 6/5 = 24/5. Tách phép chia theo từng số hạng của số chia là không được.', 'Work out the brackets first: 2/3 + 1/6 = 5/6. Then 4 : 5/6 = 4 · 6/5 = 24/5. You cannot split a division over the terms of the divisor.'),
      // q17 · vận dụng · a = −4/9, số đối là 4/9.
      q('q17', 'explain', FO, 'Phân số nghịch đảo của a là −9/4. **Số đối** của a là số nào?', 'The reciprocal of a is −9/4. What is the **opposite** of a?', [
        o('−4/9', '−4/9', 'Đây chính là số a. Con còn một bước nữa là tìm số đối của a.', 'This is a itself. One step is left: find its opposite.'),   // lỗi: dừng ở số a
        o('4/9', '4/9', 'a = −4/9, và −4/9 cộng với số này thì bằng 0.', 'a = −4/9, and adding this number to −4/9 gives 0.', true),
        o('9/4', '9/4', 'Đây là số đối của phân số đề cho. Con tìm số a trước đã.', 'This is the opposite of the given fraction. Find a first.'),   // lỗi: lấy số đối của số đã cho
        o('−9/4', '−9/4', 'Số này đề đã cho, đó là nghịch đảo của a. Con đổi chỗ tử và mẫu để tìm a.', 'This was given: it is the reciprocal of a. Swap top and bottom to find a.')   // lỗi: lẫn số đối với nghịch đảo
      ], 'Đổi chỗ tử và mẫu của −9/4 thì được a = −4/9. Hai số đối nhau có tổng bằng 0, nên số đối của a là 4/9.', 'Swapping top and bottom of −9/4 gives a = −4/9. Opposites add to 0, so the opposite of a is 4/9.'),
      // q18 · đời sống, đọc hình · 1/4 + 1/3 = 7/12.
      q('q18', 'real-world', FO, 'Bảy chiếc bánh to bằng nhau được cắt như hình để chia đều cho 12 bạn. Mỗi bạn nhận một miếng ở hàng trên và một miếng ở hàng dưới. Mỗi bạn được bao nhiêu phần của một chiếc bánh?', 'Seven cakes of the same size are cut as shown and shared equally by 12 children. Each child takes one slice from the top row and one from the bottom row. What part of a cake does each child get?', [
        o('7/12', '7/12', '7 chiếc chia cho 12 bạn là 7/12, và 1/4 + 1/3 cũng bằng 7/12.', '7 cakes for 12 children is 7/12, and 1/4 + 1/3 is also 7/12.', true),
        o('2/7', '2/7', 'Hai miếng to nhỏ khác nhau nên không cộng tử với tử, mẫu với mẫu được. Con quy đồng mẫu 12.', 'The two slices differ in size, so you cannot add tops and bottoms. Use denominator 12.'),   // lỗi: (1 + 1)/(4 + 3)
        o('1/6', '1/6', 'Số này coi hai miếng là 2 phần trong 12 phần bằng nhau. Con xem mỗi miếng là mấy phần của một chiếc.', 'This treats the two slices as 2 of 12 equal parts. What part of a cake is each slice?'),   // lỗi: 2/12
        o('12/7', '12/7', 'Phân số này lớn hơn 1, mà bánh lại ít hơn số bạn. Con xem lại số nào chia cho số nào.', 'This is more than 1, but there are fewer cakes than children. Which number is divided by which?')   // lỗi: đảo phép chia
      ], 'Miếng ở hàng trên là 1/4 chiếc, miếng ở hàng dưới là 1/3 chiếc. 1/4 + 1/3 = 3/12 + 4/12 = 7/12.', 'A top slice is 1/4 of a cake and a bottom slice is 1/3. 1/4 + 1/3 = 3/12 + 4/12 = 7/12.', figCakes)
    ] },
    { title: { vi: 'Phần 4 · Hai bài toán về phân số (Bài 27)', en: 'Part 4 · Two kinds of fraction problems (Lesson 27)' }, items: [
      // q19 · thông hiểu · 84 · 5/12 = 35.
      q('q19', 'compute', FO, 'Vườn hoa của trường có 84 khóm, trong đó 5/12 là hoa cúc. Có bao nhiêu khóm hoa cúc?', 'A school garden has 84 clumps of flowers, and 5/12 of them are daisies. How many clumps are daisies?', [
        o('7 khóm', '7 clumps', 'Đây mới là một phần trong 12 phần. Con xem hoa cúc chiếm mấy phần.', 'This is only one of the 12 parts. How many parts are daisies?'),   // lỗi: dừng ở 84 : 12
        o('49 khóm', '49 clumps', 'Đây là số khóm các loại hoa khác. Con đọc lại xem đề hỏi loại nào.', 'This is the number of other flowers. Read which kind the question asks for.'),   // lỗi: lấy phần còn lại
        o('35 khóm', '35 clumps', '84 : 12 = 7 khóm mỗi phần, hoa cúc có 5 phần.', '84 : 12 = 7 clumps in each part, and daisies take 5 parts.', true),
        o('79 khóm', '79 clumps', 'Cách này lấy 84 trừ 5. Số 5 là số phần, chưa phải số khóm hoa.', 'This takes 5 away from 84. The 5 counts parts, not clumps.')   // lỗi: 84 − 5
      ], 'Biết cả số, tìm một phần thì nhân: 84 · 5/12 = 35 (khóm).', 'You know the whole and want a part, so multiply: 84 · 5/12 = 35 clumps.'),
      // q20 · thông hiểu, đọc hình · 96 : 3/8 = 256.
      q('q20', 'connect', FO, 'Máy đang tải một tệp phim như hình. Cả tệp có dung lượng bao nhiêu MB?', 'A film file is downloading as shown. How many MB is the whole file?', [
        o('36 MB', '36 MB', 'Cả tệp không thể ít hơn phần đã tải. 96 MB là phần đã biết, con cần tìm cả.', 'The whole file cannot be smaller than the part downloaded. 96 MB is the part; find the whole.'),   // lỗi: 96 · 3/8
        o('160 MB', '160 MB', 'Số này là 5 phần chưa tải. Con tính thêm phần đã tải.', 'This is the 5 parts not yet downloaded. Add the part already done.'),   // lỗi: lấy phần còn lại
        o('768 MB', '768 MB', 'Cách này coi 96 MB là một phần. Con nhìn hình xem 96 MB ứng với mấy phần.', 'This treats 96 MB as one part. How many parts match 96 MB in the picture?'),   // lỗi: 96 · 8
        o('256 MB', '256 MB', '3 phần là 96 MB nên mỗi phần 32 MB, cả tệp có 8 phần.', '3 parts are 96 MB, so each part is 32 MB, and the file has 8 parts.', true)
      ], '96 MB là 3/8 của cả tệp. Biết một phần, tìm cả số thì chia: 96 : 3/8 = 96 · 8/3 = 256 (MB).', '96 MB is 3/8 of the file. You know a part and want the whole, so divide: 96 : 3/8 = 96 · 8/3 = 256 MB.', figDownload),
      // q21 · vận dụng · còn (1 − 1/3) · 1/2 = 1/3 ⇒ 8 : 1/3 = 24.
      q('q21', 'compute', FO, 'Buổi sáng, bà lấy 1/3 số quýt trong rổ. Buổi chiều, bà lấy 1/2 số quýt **còn lại** thì trong rổ còn 8 quả. Lúc đầu rổ có bao nhiêu quả quýt?', 'In the morning Grandma takes 1/3 of the tangerines in a basket. In the afternoon she takes 1/2 of **what is left**, and 8 remain. How many were there at first?', [
        o('48 quả', '48 tangerines', 'Cách này coi 1/2 là của cả rổ. Con đọc lại xem buổi chiều bà lấy một nửa của số nào.', 'This takes 1/2 of the whole basket. In the afternoon, half of what was taken?'),   // lỗi: 1 − 1/3 − 1/2 = 1/6
        o('24 quả', '24 tangerines', 'Trước buổi chiều còn 16 quả, bằng 2/3 số quýt lúc đầu.', 'Before the afternoon there were 16, which is 2/3 of the number at first.', true),
        o('16 quả', '16 tangerines', 'Đây là số quýt trước buổi chiều. Con tính ngược tiếp về trước buổi sáng.', 'This is the number before the afternoon. Work back one more step to before the morning.'),   // lỗi: mới tính ngược một bước
        o('12 quả', '12 tangerines', 'Cách này bỏ qua lần lấy buổi chiều. 8 quả là phần còn lại sau cả hai lần.', 'This skips the afternoon. The 8 are what is left after both times.')   // lỗi: 8 : 2/3
      ], 'Buổi chiều lấy một nửa thì còn 8 quả, nên trước đó có 8 : 1/2 = 16 quả. 16 quả là 2/3 số quýt lúc đầu, vậy lúc đầu có 16 : 2/3 = 24 quả.', 'Half were taken and 8 were left, so there were 8 : 1/2 = 16 before. 16 is 2/3 of the number at first, so there were 16 : 2/3 = 24.'),
      // q22 · giải thích · 2/5 của 3 m = 6/5 m > 2/5 m.
      q('q22', 'explain', FO, 'Từ tấm vải trong hình, cô cắt lần một 2/5 m, lần hai 2/5 **tấm vải lúc đầu**. Lần nào cắt nhiều vải hơn?', 'From the cloth shown, a tailor first cuts 2/5 m, then cuts 2/5 **of the cloth at first**. Which cut is longer?', [
        o('Lần hai, vì 2/5 của 3 m dài hơn 2/5 m', 'The second: 2/5 of 3 m is more than 2/5 m', '2/5 của 3 m là 3 · 2/5 = 6/5 (m), dài hơn 2/5 m.', '2/5 of 3 m is 3 · 2/5 = 6/5 m, longer than 2/5 m.', true),
        o('Bằng nhau, vì cả hai lần đều là 2/5', 'They are equal, as both cuts are 2/5', 'Con hỏi thêm “2/5 của cái gì”. Một lần là của 1 m, lần kia là của cả tấm vải.', 'Ask “2/5 of what?”. One is 2/5 of 1 m, the other is 2/5 of the whole cloth.'),   // lỗi: không xét đơn vị
        o('Lần một, vì có ghi đơn vị mét', 'The first, because it is given in metres', 'Có ghi mét không có nghĩa là dài hơn. Con đổi lần hai ra mét rồi so.', 'Being in metres does not make it longer. Change the second cut into metres and compare.'),   // lỗi: tin vào đơn vị
        o('Lần một, vì lúc đó tấm vải còn dài hơn', 'The first, as the cloth was longer then', 'Đề nói 2/5 tấm vải lúc đầu, không phải phần còn lại. Con tính từng lần cắt ra mét.', 'The question says 2/5 of the cloth at first, not of what is left. Work out each cut in metres.')   // lỗi: hiểu là 2/5 phần còn lại
      ], 'Lần một cắt 2/5 m. Lần hai cắt 3 · 2/5 = 6/5 (m). 6/5 > 2/5 nên lần hai cắt nhiều hơn.', 'The first cut is 2/5 m. The second is 3 · 2/5 = 6/5 m. As 6/5 > 2/5, the second is longer.', figCloth)
    ] }
  ];

  /* ---------- tự luận: lời giải từng bước kèm điểm từng ý ---------- */
  var written = [
    // tl1 · 7/12 − 5/18 = 11/36; 11/15 − (4/9 − 4/15) = 5/9; −13/20 < −5/8
    { id: 'tl1', points: 1.5, review: FO,
      prompt: { vi: '**Bài 1** (1,5 điểm).\na) Tính 7/12 − 5/18.\nb) Tính hợp lí: 11/15 − (4/9 − 4/15).\nc) So sánh −13/20 và −5/8.',
        en: '**Problem 1** (1.5 points).\na) Work out 7/12 − 5/18.\nb) Work out in a clever way: 11/15 − (4/9 − 4/15).\nc) Compare −13/20 and −5/8.' },
      solution: { vi: '• a) Mẫu chung là 36: 7/12 = 21/36 và 5/18 = 10/36 (0,25 điểm)\n• 7/12 − 5/18 = 21/36 − 10/36 = 11/36 (0,25 điểm)\n• b) Bỏ ngoặc có dấu trừ đằng trước, đổi dấu các số trong ngoặc: 11/15 − 4/9 + 4/15 = (11/15 + 4/15) − 4/9 (0,25 điểm)\n• = 1 − 4/9 = 5/9 (0,25 điểm)\n• c) Mẫu chung là 40: −13/20 = −26/40 và −5/8 = −25/40 (0,25 điểm)\n• Vì −26 < −25 nên −13/20 < −5/8 (0,25 điểm)\n• Tự chấm: đúng cả ba câu là **Đúng hết**; đúng một hoặc hai câu là **Đúng một phần**; chưa đúng câu nào là **Chưa đúng**.',
        en: '• a) The common denominator is 36: 7/12 = 21/36 and 5/18 = 10/36 (0.25 pts)\n• 7/12 − 5/18 = 21/36 − 10/36 = 11/36 (0.25 pts)\n• b) Remove the brackets after the minus sign and change the signs inside: 11/15 − 4/9 + 4/15 = (11/15 + 4/15) − 4/9 (0.25 pts)\n• = 1 − 4/9 = 5/9 (0.25 pts)\n• c) The common denominator is 40: −13/20 = −26/40 and −5/8 = −25/40 (0.25 pts)\n• As −26 < −25, −13/20 < −5/8 (0.25 pts)\n• Mark yourself: all three parts right is **All right**; one or two parts right is **Partly right**; none right is **Not yet right**.' } },
    // tl2 · 270 · 2/9 = 60; 210 · 3/7 = 90; 120/270 = 4/9; 120 : 4/5 = 150
    { id: 'tl2', points: 1.5, review: FO,
      prompt: { vi: '**Bài 2** (1,5 điểm). Giả sử ba lớp 6A, 6B, 6C làm được tất cả 270 chiếc đèn lồng. Lớp 6A làm 2/9 số đèn (xem hình). Lớp 6B làm 3/7 số đèn **còn lại**. Lớp 6C làm hết số đèn còn lại sau đó.\na) Lớp 6A làm bao nhiêu chiếc đèn?\nb) Lớp 6B làm bao nhiêu chiếc đèn?\nc) Số đèn lớp 6C làm bằng bao nhiêu phần của cả 270 chiếc? Viết phân số tối giản.\nd) Số đèn lớp 6C đã làm bằng 4/5 số đèn lớp ấy định làm. Lớp 6C định làm bao nhiêu chiếc đèn?',
        en: '**Problem 2** (1.5 points). Suppose classes 6A, 6B and 6C make 270 lanterns altogether. Class 6A makes 2/9 of them (see the picture). Class 6B makes 3/7 of **what is left**. Class 6C makes all the rest.\na) How many lanterns does 6A make?\nb) How many does 6B make?\nc) What part of the 270 lanterns does 6C make? Give a fraction in simplest form.\nd) The number 6C has made is 4/5 of the number they planned. How many did they plan to make?' },
      solution: { vi: '• a) Lớp 6A làm 270 · 2/9 = 60 (chiếc) (0,25 điểm)\n• b) Số đèn còn lại là 270 − 60 = 210 (chiếc) (0,25 điểm)\n• Lớp 6B làm 210 · 3/7 = 90 (chiếc) (0,25 điểm)\n• c) Lớp 6C làm 210 − 90 = 120 (chiếc) (0,25 điểm)\n• Số đèn lớp 6C làm bằng 120/270 = 4/9 của cả 270 chiếc (0,25 điểm)\n• d) Lớp 6C định làm 120 : 4/5 = 120 · 5/4 = 150 (chiếc) (0,25 điểm)\n• Tự chấm: đúng cả bốn câu là **Đúng hết**; đúng câu a nhưng câu b tính 3/7 của 270, hoặc thiếu câu c, d là **Đúng một phần**; chưa tính được số đèn của lớp 6A là **Chưa đúng**.',
        en: '• a) Class 6A makes 270 · 2/9 = 60 lanterns (0.25 pts)\n• b) What is left: 270 − 60 = 210 lanterns (0.25 pts)\n• Class 6B makes 210 · 3/7 = 90 lanterns (0.25 pts)\n• c) Class 6C makes 210 − 90 = 120 lanterns (0.25 pts)\n• That is 120/270 = 4/9 of the 270 lanterns (0.25 pts)\n• d) Class 6C planned 120 : 4/5 = 120 · 5/4 = 150 lanterns (0.25 pts)\n• Mark yourself: all four parts right is **All right**; part a right but 3/7 of 270 in part b, or parts c and d missing, is **Partly right**; not finding the number for 6A is **Not yet right**.' },
      figure: figLamps }
  ];

  KL.mockExams.register({
    id: 'toan6-t1', course: 'toan6', grade: 6, month: 1, minutes: 45,
    title: { vi: 'Thi thử tháng 1 · Toán 6', en: 'January practice test · Grade 6 maths' },
    scope: { vi: 'Chương VI · Phân số (Bài 23–27)', en: 'Chapter VI · Fractions (Lessons 23–27)' },
    intro: [{ vi: 'Trắc nghiệm 7 điểm, tự luận 3 điểm. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'Multiple choice: 7 points. Written problems: 3 points. Do the written ones on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
