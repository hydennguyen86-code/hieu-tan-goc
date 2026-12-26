/* Thi thử tháng 1 · Toán 9 (Kết nối tri thức, tập hai): Chương VI · Hàm số y = ax² và phương trình bậc hai một ẩn (Bài 18–19).
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 45 phút.
 * Phạm vi và thuật ngữ đối chiếu mục lục SGK và hai bài m9-parabola, m9-quadratic; câu chữ, số liệu và hình đều tự soạn.
 * Dòng "lỗi" cạnh mỗi phương án sai ghi lỗi ứng với phương án đó; phản hồi chỉ ra chỗ nhầm và việc nên làm tiếp, không đọc đáp số.
 * 8 hình (khung rộng 400, chữ cỡ 20 trở lên, toạ độ tính bằng công thức): q02, q04, q06, q08, q09, q16, q20, tl2.
 * tests/exams-toan9-t1.test.js tính lại mọi đáp số, mọi phương án sai và đo lại các hình.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', SOFT = '#475569', GRID = '#dbe3ec', BLUE = '#1d4ed8', RED = '#dc2626', FILL = '#dbeafe', AMBER = '#b45309', CREAM = '#fef3c7';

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
        '" fill="' + (opt.color || INK) + '">' + s + '</text>';
    }
    return en ? '<g class="bi-svg">' + one(vi, 'vi') + one(en, 'en en-swap') + '</g>' : one(vi);
  }
  function dot(P, color, cls) { return '<circle class="' + (cls || 'dot') + '" cx="' + f(P[0]) + '" cy="' + f(P[1]) + '" r="5" fill="' + (color || INK) + '"/>'; }
  /** Bảng: x, y là các vạch kẻ; mỗi ô là chuỗi chung hoặc [vi, en]; hàng đầu (head) và cột đầu tô nền. */
  function table(x, y, rows, head) {
    var s = '';
    rows.forEach(function (row, r) {
      row.forEach(function (v, c) {
        var P = [(x[c] + x[c + 1]) / 2, (y[r] + y[r + 1]) / 2];
        s += '<rect x="' + x[c] + '" y="' + y[r] + '" width="' + (x[c + 1] - x[c]) + '" height="' + (y[r + 1] - y[r]) + '" fill="' + (c && !(head && !r) ? '#fff' : FILL) + '" stroke="' + SOFT + '" stroke-width="2"/>';
        if (Array.isArray(v)) s += label(P, v[0], {}, v[1]); else if (v) s += label(P, v, v === '?' ? { color: RED, size: 24 } : {});
      });
    });
    return s;
  }
  function arrowHead(P, dx, dy) { return '<path d="M' + f(P[0] - 10 * dx - 6 * dy) + ',' + f(P[1] - 10 * dy - 6 * dx) + ' L' + f(P[0]) + ',' + f(P[1]) + ' L' + f(P[0] - 10 * dx + 6 * dy) + ',' + f(P[1] - 10 * dy + 6 * dx) + '" fill="none" stroke="' + INK + '" stroke-width="2.5"/>'; }
  /** Mặt phẳng toạ độ: gốc (ox, oy), 1 đơn vị là u theo Ox và v theo Oy; x0..x1, y0..y1 là vùng kẻ lưới. */
  function plane(g) {
    var s = '', i;
    g.at = function (x, y) { return [g.ox + x * g.u, g.oy - y * g.v]; };
    if (g.grid) {
      for (i = g.x0; i <= g.x1; i++) s += line(g.at(i, g.y0), g.at(i, g.y1), { color: GRID, w: 1.5 });
      for (i = g.y0; i <= g.y1; i++) s += line(g.at(g.x0, i), g.at(g.x1, i), { color: GRID, w: 1.5 });
    }
    var X = [g.at(g.x1, 0)[0] + 18, g.oy], Y = [g.ox, g.at(0, g.y1)[1] - 16];
    return s + line([g.at(g.x0, 0)[0] - 6, g.oy], X, { w: 2.5, cls: 'axis' }) + line([g.ox, g.at(0, g.y0)[1] + 6], Y, { w: 2.5, cls: 'axis' }) + arrowHead(X, 1, 0) + arrowHead(Y, 0, -1);
  }
  /** Đồ thị y = fn(x) lấy 60 đoạn trên [a; b]. */
  function curve(g, fn, a, b, color, cls) {
    var p = [], i, x;
    for (i = 0; i <= 60; i++) { x = a + (b - a) * i / 60; p.push(g.at(x, fn(x)).map(f).join(',')); }
    return '<polyline class="' + (cls || 'curve') + '" points="' + p.join(' ') + '" fill="none" stroke="' + (color || BLUE) + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>';
  }

  /* ---------- q02: bảng giá trị của y = (3/4)x², ô x = −2 ghi sai dấu ---------- */
  var figTable = fig(136, table([16, 84, 160, 236, 312, 384], [18, 68, 118], [['x', '−4', '−2', '1', '6'], ['y', '12', '−3', ['0,75', '0.75'], '27']]),
    'Bảng giá trị. x = −4 thì y = 12; x = −2 thì y = −3; x = 1 thì y = 0,75; x = 6 thì y = 27.',
    'A table of values. x = −4 gives y = 12; x = −2 gives y = −3; x = 1 gives y = 0.75; x = 6 gives y = 27.');

  /* ---------- q04: s = 3t², điểm (2; 12); 1 giây = 80, 1 cm = 5 đơn vị ---------- */
  var figMarble = (function () {
    var g = { ox: 74, oy: 222, u: 80, v: 5, x0: 0, x1: 3.5, y0: 0, y1: 34 }, s = plane(g), P = g.at(2, 12);
    s += line(P, g.at(2, 0), { color: SOFT, w: 2, dash: true }) + line(P, g.at(0, 12), { color: SOFT, w: 2, dash: true }) + curve(g, function (x) { return 3 * x * x; }, 0, 3.3) + dot(P, RED, 'mark');
    s += label([P[0], g.oy + 20], '2') + label([g.ox - 10, P[1]], '12', { anchor: 'end' }) + label([g.ox - 12, g.oy + 18], 'O') + label([350, g.oy + 20], 't (giây)', {}, 't (s)') + label([g.ox + 14, 40], 's (cm)', { anchor: 'start' });
    return fig(262, s, 'Đồ thị quãng đường s theo thời gian t là nhánh bên phải của một parabol, bắt đầu từ O và đi qua điểm ứng với t = 2, s = 12.',
      'The graph of distance s against time t is the right half of a parabola. It starts at O and passes through t = 2, s = 12.');
  })();

  /* ---------- q06: y = x²/3, điểm (3; 3); 1 đơn vị = 34 ---------- */
  var figRead = (function () {
    var g = { ox: 194, oy: 262, u: 34, v: 34, x0: -5, x1: 5, y0: 0, y1: 6, grid: true }, s = plane(g), P = g.at(3, 3);
    s += line(P, g.at(3, 0), { color: SOFT, w: 2, dash: true }) + line(P, g.at(0, 3), { color: SOFT, w: 2, dash: true }) + curve(g, function (x) { return x * x / 3; }, -4.3, 4.3) + dot(P, RED, 'mark');
    s += label([P[0], g.oy + 19], '3') + label([g.ox - 9, P[1] - 1], '3', { anchor: 'end' }) + label([g.ox - 14, g.oy + 19], 'O') + label([384, g.oy + 19], 'x') + label([g.ox + 16, 48], 'y');
    return fig(296, s, 'Parabol đỉnh O nằm phía trên trục Ox, vẽ trên lưới ô vuông. Một chấm đỏ trên parabol có hoành độ 3 và tung độ 3.',
      'A parabola with vertex O lies above the x-axis on a square grid. A red dot on it has x = 3 and y = 3.');
  })();

  /* ---------- q08: hình Khải vẽ cho y = 0,25x²: nhánh trái bị lật xuống; 1 đơn vị = 32 ---------- */
  var figFlip = (function () {
    var g = { ox: 194, oy: 172, u: 32, v: 32, x0: -5, x1: 5, y0: -4, y1: 4, grid: true }, s = plane(g);
    s += curve(g, function (x) { return (x < 0 ? -1 : 1) * x * x / 4; }, -4, 4) + dot(g.at(4, 4), RED, 'mark') + dot(g.at(-4, -4), RED, 'mark');
    s += label([g.at(4, 0)[0], g.oy + 19], '4') + label([g.at(-4, 0)[0], g.oy - 17], '−4') + label([g.ox - 9, g.at(0, 4)[1] + 2], '4', { anchor: 'end' }) + label([g.ox + 9, g.at(0, -4)[1] - 2], '−4', { anchor: 'start' });
    s += label([g.ox + 14, g.oy + 19], 'O') + label([376, g.oy + 19], 'x') + label([g.ox + 18, 34], 'y');
    return fig(322, s, 'Đường cong Khải vẽ đi từ điểm (−4; −4) lên qua O rồi tới điểm (4; 4).', 'Khai’s curve goes from (−4, −4) up through O to (4, 4).');
  })();

  /* ---------- q09: y = (2/3)x², A(−3; 6), B(3; 6); 1 đơn vị = 30 ---------- */
  var figOAB = (function () {
    var g = { ox: 194, oy: 244, u: 30, v: 30, x0: -5, x1: 5, y0: 0, y1: 6.8 }, axes = plane(g), s = '', A = g.at(-3, 6), B = g.at(3, 6), O = g.at(0, 0);
    s += poly([O, A, B], 'tri', CREAM, AMBER) + axes + curve(g, function (x) { return 2 * x * x / 3; }, -3.18, 3.18) + dot(A) + dot(B);
    s += label([A[0] - 18, A[1]], 'A') + label([B[0] + 18, B[1]], 'B') + label([g.ox - 14, g.oy + 19], 'O') + label([368, g.oy + 19], 'x') + label([g.ox + 16, 32], 'y');
    return fig(278, s, 'Parabol đỉnh O. Hai điểm A, B nằm trên parabol, ở hai bên trục Oy, đoạn AB song song với trục Ox. Tam giác OAB tô màu.',
      'A parabola with vertex O. Points A and B lie on it on either side of the y-axis, with AB parallel to the x-axis. Triangle OAB is shaded.');
  })();

  /* ---------- q16: bốn parabol; 1 đơn vị = 22 ---------- */
  var figFour = (function () {
    var s = line([200, 14], [200, 266], { color: GRID, w: 2 }) + line([14, 140], [386, 140], { color: GRID, w: 2 });
    [[1, -1.4], [-1, 0], [-1, 1.4], [-1, -0.9]].forEach(function (k, i) {
      var c = i % 2 ? 318 : 132, y = (i < 2 ? 0 : 126) + [92, 58, 62, 46][i], g = { ox: c, oy: y, u: 22, v: 22 }, r = 1.8;
      g.at = function (a, b) { return [c + a * 22, y - b * 22]; };
      s += line([c - 62, y], [c + 60, y], { w: 2.5, cls: 'ox' }) + arrowHead([c + 62, y], 1, 0);
      if (i === 0) r = 2.05; if (i === 2) r = 2.05;
      s += curve(g, function (x) { return k[0] * x * x + k[1]; }, -r, r, BLUE, 'para') + label([i % 2 ? 212 : 18, (i < 2 ? 0 : 126) + 32], 'Hình ' + (i + 1), { anchor: 'start', weight: 600, color: SOFT }, 'Fig. ' + (i + 1));
    });
    return fig(280, s, 'Bốn hình, mỗi hình có trục Ox nằm ngang và một parabol. Hình 1: parabol quay lên, gặp Ox tại hai điểm. Hình 2: parabol quay xuống, đỉnh nằm trên Ox. Hình 3: parabol quay xuống, gặp Ox tại hai điểm. Hình 4: parabol quay xuống, đỉnh nằm dưới Ox.',
      'Four pictures, each with a horizontal x-axis and a parabola. Fig. 1 opens up and meets the axis at two points. Fig. 2 opens down with its vertex on the axis. Fig. 3 opens down and meets the axis at two points. Fig. 4 opens down with its vertex below the axis.');
  })();

  /* ---------- q20: hình vuông cạnh x và hai hình chữ nhật 3 × x; vẽ với x = 5, 1 cm = 22 đơn vị ---------- */
  var figCard = (function () {
    var k = 22, L = 118, B = 206, x = 5 * k, w = 3 * k, s = '';
    s += poly([[L, B - x], [L + x, B - x], [L + x, B], [L, B]], 'sq', FILL, BLUE) + poly([[L + x, B - x], [L + x + w, B - x], [L + x + w, B], [L + x, B]], 'strip', CREAM, AMBER) + poly([[L, B - x - w], [L + x, B - x - w], [L + x, B - x], [L, B - x]], 'strip', CREAM, AMBER);
    s += label([L + x / 2, B + 20], 'x') + label([L + x + w / 2, B + 20], '3') + label([L - 16, B - x / 2], 'x') + label([L - 16, B - x - w / 2], '3');
    return fig(244, s, 'Tấm bìa gồm một hình vuông cạnh x và hai hình chữ nhật cạnh 3 và x, một ở bên phải, một ở phía trên hình vuông.',
      'A card made of a square of side x and two rectangles with sides 3 and x, one on the right of the square and one above it.');
  })();

  /* ---------- tl2: hình thứ n có n hàng, mỗi hàng n + 2 ô ---------- */
  var figPattern = (function () {
    var k = 24, s = '', left = 30;
    [1, 2, 3].forEach(function (n) {
      for (var r = 0; r < n; r++) for (var c = 0; c < n + 2; c++) s += '<rect class="cell n' + n + '" x="' + (left + c * k) + '" y="' + (96 - (n - r) * k) + '" width="' + k + '" height="' + k + '" fill="' + FILL + '" stroke="' + BLUE + '" stroke-width="2"/>';
      s += label([left + (n + 2) * k / 2, 118], 'Hình ' + n, {}, 'Figure ' + n);
      left += (n + 2) * k + 26;
    });
    return fig(140, s, 'Hình 1 có 1 hàng 3 ô vuông. Hình 2 có 2 hàng, mỗi hàng 4 ô. Hình 3 có 3 hàng, mỗi hàng 5 ô.',
      'Figure 1 is 1 row of 3 squares. Figure 2 is 2 rows of 4 squares. Figure 3 is 3 rows of 5 squares.');
  })();

  /* ---------- câu hỏi ---------- */
  var PB = 'm9-parabola', QD = 'm9-quadratic';
  var groups = [
    { title: { vi: 'Phần 1 · Hàm số y = ax²: giá trị và hệ số (Bài 18)', en: 'Part 1 · The function y = ax²: values and coefficient (Lesson 18)' }, items: [
      // q01 · nhận biết · x²/2 có dạng ax²; 4x, x³, x² + 3x thì không.
      q('q01', 'explain', PB, 'Đại lượng nào tính được bằng một công thức có dạng y = ax² (a ≠ 0)?', 'Which quantity is given by a formula of the form y = ax² (a ≠ 0)?', [
        o('Chu vi của hình vuông có cạnh x', 'The perimeter of a square of side x', 'Chu vi hình vuông là 4x. Trong công thức này x có được bình phương không?', 'That perimeter is 4x. Is x squared in this formula?'),   // lỗi: thấy hình vuông thì nghĩ đến bình phương
        o('Thể tích của hình lập phương có cạnh x', 'The volume of a cube with edge x', 'Thể tích hình lập phương là x · x · x. Con đếm lại xem x có số mũ mấy.', 'That volume is x · x · x. Check which power of x this is.'),   // lỗi: lẫn x³ với x²
        o('Diện tích tam giác vuông cân có cạnh góc vuông x', 'The area of a right isosceles triangle with legs x', 'Diện tích là x · x : 2, tức là y = 0,5x².', 'The area is x · x : 2, that is y = 0.5x².', true),
        o('Diện tích hình chữ nhật có hai cạnh x và x + 3', 'The area of a rectangle with sides x and x + 3', 'Nhân ra được x² + 3x. Công thức này còn thừa một số hạng so với dạng cần tìm.', 'Multiplying out gives x² + 3x. That has one term too many for the form we want.')   // lỗi: thấy có x² là chọn
      ], 'Tam giác vuông cân có hai cạnh góc vuông bằng x nên diện tích là y = 0,5x², có dạng y = ax² với a = 0,5. Ba công thức kia là 4x, x³ và x² + 3x.', 'The right isosceles triangle has two legs x, so its area is y = 0.5x², which is y = ax² with a = 0.5. The other formulas are 4x, x³ and x² + 3x.'),
      // q02 · tìm lỗi trong bảng · 3/4 · 4 = 3, không phải −3.
      q('q02', 'find-error', PB, 'Ngân lập bảng giá trị của hàm số y = (3/4)x² như hình. Có đúng một ô của y bị sai. Ô sai nằm ở cột nào?', 'Ngan makes a table of values for y = (3/4)x². Exactly one y value is wrong. Which column is it in?', [
        o('Cột x = −4', 'Column x = −4', 'Con bình phương −4 trước, rồi mới nhân với 3/4. Kết quả có khớp với bảng không?', 'Square −4 first, then multiply by 3/4. Does that match the table?'),   // lỗi: tính (3/4 · (−4))² = 9
        o('Cột x = −2', 'Column x = −2', '(−2)² = 4 là số dương, nên y = (3/4) · 4 = 3.', '(−2)² = 4 is positive, so y = (3/4) · 4 = 3.', true),
        o('Cột x = 1', 'Column x = 1', '1² = 1, nên y bằng đúng hệ số của x². Con đổi 3/4 ra số thập phân rồi so.', '1² = 1, so y equals the coefficient of x². Write 3/4 as a decimal and compare.'),   // lỗi: nghĩ y phải là số nguyên hay bằng x
        o('Cột x = 6', 'Column x = 6', 'Có phải con lấy 6 · 2 thay cho 6²? Tính lại 6 · 6 rồi nhân với 3/4.', 'Did you use 6 · 2 in place of 6²? Work out 6 · 6, then multiply by 3/4.')   // lỗi: 3/4 · 12 = 9
      ], 'Vì x² không âm và 3/4 > 0 nên y không thể âm. Tại x = −2 thì y = (3/4) · (−2)² = 3. Các ô còn lại đúng: (3/4) · 16 = 12, (3/4) · 1 = 0,75, (3/4) · 36 = 27.', 'Since x² is never negative and 3/4 > 0, y cannot be negative. At x = −2, y = (3/4) · (−2)² = 3. The others are right: (3/4) · 16 = 12, (3/4) · 1 = 0.75, (3/4) · 36 = 27.', figTable),
      // q03 · thông hiểu · −5x² = −80 ⇔ x² = 16.
      q('q03', 'compute', PB, 'Với giá trị nào của x thì hàm số y = −5x² nhận giá trị y = −80?', 'For which x does the function y = −5x² take the value y = −80?', [
        o('x = 4 hoặc x = −4', 'x = 4 or x = −4', '−5x² = −80 nên x² = 16, và cả hai số đều có bình phương bằng 16.', '−5x² = −80 gives x² = 16, and both numbers have square 16.', true),
        o('Chỉ x = 4', 'Only x = 4', 'Số này đúng nhưng chưa đủ. Con nghĩ xem số đối của nó có bình phương bằng bao nhiêu.', 'This works, but it is not the whole answer. What is the square of the opposite number?'),   // lỗi: bỏ sót nghiệm âm
        o('x = 16 hoặc x = −16', 'x = 16 or x = −16', 'Số 16 ở đây mới là x². Con còn phải tìm x.', 'Here 16 is x². You still have to find x.'),   // lỗi: quên lấy căn bậc hai
        o('Không có x nào', 'There is no such x', 'Hệ số −5 âm nên y được phép âm. Con chia hai vế cho −5 rồi xem x² bằng số nào.', 'The coefficient −5 is negative, so y may be negative. Divide both sides by −5 and see what x² is.')   // lỗi: nghĩ bình phương thì y không thể âm
      ], '−5x² = −80 nên x² = 16. Có hai số có bình phương bằng 16 là 4 và −4.', '−5x² = −80, so x² = 16. Two numbers have square 16: 4 and −4.'),
      // q04 · đời sống, đọc đồ thị · 12 = a · 2² ⇒ a = 3; s(5) = 75.
      q('q04', 'real-world', PB, 'Giả sử một viên bi lăn trên máng nghiêng, sau t giây đi được s = at² (cm). Đồ thị ghi lại những giây đầu. Nếu máng đủ dài thì sau 5 giây viên bi đi được bao nhiêu xăng-ti-mét?', 'Suppose a marble rolls down a sloping track and covers s = at² (cm) in t seconds. The graph shows the first few seconds. If the track is long enough, how many centimetres does it cover in 5 seconds?', [
        o('30', '30', 'Cách này coi s tăng đều theo t. Ở đây s tỉ lệ với t², nên con tìm a trước đã.', 'This treats s as growing steadily with t. Here s goes with t², so find a first.'),   // lỗi: tỉ lệ thuận 12 · 5 : 2
        o('60', '60', 'Có phải con lấy 12 nhân 5? Số 12 là quãng đường sau 2 giây, chưa phải hệ số a.', 'Did you multiply 12 by 5? The 12 is the distance after 2 seconds, not the coefficient a.'),   // lỗi: lấy 12 · 5
        o('225', '225', 'Hệ số a đã tìm đúng, nhưng dấu ² chỉ áp vào t. Con bình phương 5 trước rồi mới nhân.', 'The value of a is right, but the ² belongs to t only. Square 5 first, then multiply.'),   // lỗi: (3 · 5)²
        o('75', '75', 'Từ điểm (2; 12) tìm được a = 3, rồi s = 3 · 5².', 'The point (2, 12) gives a = 3, then s = 3 · 5².', true)
      ], 'Đồ thị đi qua điểm (2; 12) nên 12 = a · 2², suy ra a = 3. Sau 5 giây, s = 3 · 5² = 75 (cm).', 'The graph passes through (2, 12), so 12 = a · 2² and a = 3. After 5 seconds, s = 3 · 5² = 75 (cm).', figMarble),
      // q05 · đổi dữ kiện · (1,5)² = 2,25: tăng thêm 125%.
      q('q05', 'what-if', PB, 'Cho hàm số y = ax² với a > 0. Khi một số x dương tăng thêm 50% thì y tăng thêm bao nhiêu phần trăm?', 'Take y = ax² with a > 0. When a positive x goes up by 50%, by what percentage does y go up?', [
        o('50%', '50%', 'Nếu y = ax thì đúng như vậy. Ở đây x được bình phương, con thử x = 2 rồi x = 3 xem.', 'That would be true for y = ax. Here x is squared; try x = 2 and then x = 3.'),   // lỗi: coi y tỉ lệ thuận với x
        o('125%', '125%', 'x gấp 1,5 lần thì y gấp 1,5² = 2,25 lần.', 'x becomes 1.5 times as big, so y becomes 1.5² = 2.25 times as big.', true),
        o('225%', '225%', 'Con số này là y mới so với y cũ. Đề hỏi phần tăng thêm, nên phải bớt đi phần ban đầu.', 'This compares the new y with the old y. The question asks for the increase, so take away the original part.'),   // lỗi: lẫn "gấp" với "tăng thêm"
        o('100%', '100%', 'Cộng 50% hai lần là bỏ sót một phần. Con thử x = 2 rồi x = 3 với a = 1.', 'Adding 50% twice leaves a part out. Try x = 2 and then x = 3 with a = 1.')   // lỗi: 50% + 50%
      ], 'x mới bằng 1,5x nên y mới bằng a · (1,5x)² = 2,25 · ax². y mới gấp 2,25 lần y cũ, tức là tăng thêm 1,25 lần, hay 125%.', 'The new x is 1.5x, so the new y is a · (1.5x)² = 2.25 · ax². It is 2.25 times the old y, an increase of 1.25 times, or 125%.')
    ] },
    { title: { vi: 'Phần 2 · Đồ thị của hàm số y = ax² (Bài 18)', en: 'Part 2 · The graph of y = ax² (Lesson 18)' }, items: [
      // q06 · nhận biết · 3 = a · 9.
      q('q06', 'connect', PB, 'Parabol trong hình là đồ thị của hàm số y = ax². Hệ số a bằng bao nhiêu?', 'The parabola in the picture is the graph of y = ax². What is a?', [
        o('1/3', '1/3', 'Thay điểm (3; 3) vào được 3 = 9a.', 'Putting (3, 3) into the formula gives 3 = 9a.', true),
        o('1', '1', 'Con vừa chia 3 cho 3. Trong công thức, a nhân với x hay với x²?', 'This divides 3 by 3. In the formula, is a multiplied by x or by x²?'),   // lỗi: chia cho x thay vì x²
        o('3', '3', 'Con thay lại x = 3 vào công thức xem y có bằng 3 không. Số nào chia cho số nào?', 'Put x = 3 back into the formula. Is y equal to 3? Check which number is divided by which.'),   // lỗi: đảo thương 9 : 3
        o('−1/3', '−1/3', 'Parabol nằm phía trên trục Ox. Vậy a mang dấu gì?', 'The parabola lies above the x-axis. So what is the sign of a?')   // lỗi: sai dấu của a
      ], 'Chấm đỏ là điểm (3; 3). Thay vào y = ax² được 3 = a · 3², nên a = 3 : 9 = 1/3.', 'The red dot is (3, 3). Putting it into y = ax² gives 3 = a · 3², so a = 3 : 9 = 1/3.', figRead),
      // q07 · thông hiểu · −2 · (−1)² = −2 ≠ 2.
      q('q07', 'compute', PB, 'Điểm nào **không** thuộc đồ thị của hàm số y = −2x²?', 'Which point is **not** on the graph of y = −2x²?', [
        o('(1; −2)', '(1, −2)', 'Con thay x = 1 vào công thức. x dương nhưng hệ số lại âm, vậy y mang dấu gì?', 'Put x = 1 into the formula. x is positive but the coefficient is negative, so what sign does y have?'),   // lỗi: x dương thì y dương
        o('(−2; −8)', '(−2, −8)', 'Con tính (−2)² trước. Số này dương, rồi mới nhân với −2.', 'Work out (−2)² first. It is positive; then multiply by −2.'),   // lỗi: (−2)² = −4 nên y = 8
        o('(3; −18)', '(3, −18)', 'Dấu ² chỉ áp vào x. Con tính 3² rồi mới nhân với −2.', 'The ² belongs to x only. Work out 3², then multiply by −2.'),   // lỗi: (−2 · 3)² = 36
        o('(−1; 2)', '(−1, 2)', 'Tại x = −1 thì y = −2 · 1 = −2, không phải 2.', 'At x = −1, y = −2 · 1 = −2, not 2.', true)
      ], 'Vì −2 < 0 nên đồ thị nằm phía dưới trục Ox, không thể có điểm mang tung độ dương. Ba điểm kia đều thoả mãn y = −2x².', 'Since −2 < 0, the graph lies below the x-axis, so no point on it has a positive y. The other three points satisfy y = −2x².'),
      // q08 · tìm lỗi trên hình · y(−4) = 0,25 · 16 = 4.
      q('q08', 'find-error', PB, 'Khải vẽ đồ thị của hàm số y = 0,25x² như hình. Khải sai ở đâu?', 'Khai draws the graph of y = 0.25x² as shown. What is wrong?', [
        o('Nhánh phải đáng lẽ nằm dưới trục Ox', 'The right half should be below the x-axis', 'Con thay x = 4 vào công thức xem y dương hay âm, rồi so với hình.', 'Put x = 4 into the formula. Is y positive or negative? Compare with the picture.'),   // lỗi: nhầm chiều của a > 0
        o('Đỉnh đáng lẽ nằm tại điểm (0; 0,25)', 'The vertex should be at (0, 0.25)', 'Con thay x = 0 vào công thức. Số 0,25 nhân với 0 thì được bao nhiêu?', 'Put x = 0 into the formula. What is 0.25 times 0?'),   // lỗi: coi a là tung độ của đỉnh
        o('Nhánh trái đáng lẽ nằm trên trục Ox', 'The left half should be above the x-axis', 'Tại x = −4 thì y = 0,25 · 16 = 4, một số dương.', 'At x = −4, y = 0.25 · 16 = 4, which is positive.', true),
        o('Đường cong đáng lẽ là một đường thẳng', 'The curve should be a straight line', 'Đường thẳng là đồ thị của y = ax + b. Ở đây công thức có x².', 'A straight line is the graph of y = ax + b. This formula has x².')   // lỗi: lẫn với hàm số bậc nhất
      ], 'Hai số đối nhau có cùng bình phương, nên tại x = −4 và x = 4 đều có y = 4. Đồ thị đúng đối xứng qua trục Oy và nằm phía trên trục Ox.', 'Opposite numbers have the same square, so y = 4 at both x = −4 and x = 4. The correct graph is symmetric about the y-axis and lies above the x-axis.', figFlip),
      // q09 · vận dụng · x = ±3, y = 6, diện tích 6 · 6 : 2 = 18.
      q('q09', 'compute', PB, 'Hai điểm A, B thuộc parabol y = (2/3)x², AB song song với trục Ox và AB = 6 (xem hình). Diện tích tam giác OAB bằng bao nhiêu (đơn vị diện tích)?', 'Points A and B lie on the parabola y = (2/3)x². AB is parallel to the x-axis and AB = 6 (see the picture). What is the area of triangle OAB, in square units?', [
        o('72', '72', 'Cách này lấy hoành độ của B bằng 6. Trục Oy chia đôi đoạn AB, vậy B cách trục Oy bao nhiêu?', 'This takes 6 as the x of B. The y-axis cuts AB in half, so how far is B from the y-axis?'),   // lỗi: x = 6, y = 24, 6 · 24 : 2
        o('18', '18', 'B có hoành độ 3, tung độ 6, nên tam giác có đáy 6 và chiều cao 6.', 'B has x = 3 and y = 6, so the triangle has base 6 and height 6.', true),
        o('36', '36', 'Đây là đáy nhân với chiều cao. Con nhớ lại công thức diện tích tam giác.', 'This is base times height. Recall the formula for the area of a triangle.'),   // lỗi: quên chia 2
        o('9', '9', 'Đây mới là diện tích phần nằm ở một bên trục Oy. Con xem cả đáy AB dài bao nhiêu.', 'This is only the part on one side of the y-axis. How long is the whole base AB?')   // lỗi: đáy lấy 3
      ], 'A và B đối xứng nhau qua trục Oy nên có hoành độ −3 và 3. Tung độ là (2/3) · 9 = 6. Diện tích tam giác OAB là 6 · 6 : 2 = 18.', 'A and B are mirror images in the y-axis, so their x values are −3 and 3. Their y value is (2/3) · 9 = 6. The area of triangle OAB is 6 · 6 : 2 = 18.', figOAB),
      // q10 · thông hiểu · −4x² = m có hai nghiệm phân biệt khi m < 0.
      q('q10', 'explain', PB, 'Khi nào thì đường thẳng y = m cắt đồ thị của hàm số y = −4x² tại hai điểm phân biệt?', 'When does the line y = m cut the graph of y = −4x² at two different points?', [
        o('Khi m < 0', 'When m < 0', 'Đồ thị nằm phía dưới trục Ox, nên đường ngang phải nằm dưới Ox mới cắt cả hai nhánh.', 'The graph lies below the x-axis, so a horizontal line must be below that axis to cut both halves.', true),
        o('Khi m > 0', 'When m > 0', 'Đường thẳng này nằm phía trên trục Ox. Con xem parabol nằm ở phía nào.', 'That line is above the x-axis. On which side of it is the parabola?'),   // lỗi: nghĩ mọi parabol quay lên
        o('Khi m ≤ 0', 'When m ≤ 0', 'Gần đúng rồi. Con thử riêng m = 0 xem đường thẳng gặp parabol ở mấy điểm.', 'Nearly. Test m = 0 on its own: how many points do the line and the parabola share?'),   // lỗi: không loại m = 0
        o('Với mọi m', 'For every m', 'Con thử m = 4. Có số x nào làm cho −4x² bằng 4 không?', 'Try m = 4. Is there an x that makes −4x² equal to 4?')   // lỗi: nghĩ đường ngang nào cũng cắt hai nhánh
      ], 'Vì −4 < 0 nên parabol nằm phía dưới trục Ox và O là điểm cao nhất. Với m < 0 có hai điểm chung, với m = 0 chỉ có điểm O, với m > 0 không có điểm chung.', 'Since −4 < 0, the parabola lies below the x-axis and O is its highest point. For m < 0 there are two common points, for m = 0 only O, and for m > 0 none.'),
      // q11 · thông hiểu · a < 0 và |a| > 0,6.
      q('q11', 'connect', PB, 'Đồ thị của hàm số nào nằm phía dưới trục Ox và hẹp hơn parabol y = 0,6x²?', 'Which function has a graph that lies below the x-axis and is narrower than the parabola y = 0.6x²?', [
        o('y = −0,4x²', 'y = −0.4x²', 'Đồ thị này nằm đúng phía rồi. Con so |−0,4| với 0,6 xem parabol nào hẹp hơn.', 'This graph is on the correct side. Compare |−0.4| with 0.6 to see which parabola is narrower.'),   // lỗi: nghĩ |a| nhỏ thì hẹp
        o('y = 0,9x²', 'y = 0.9x²', 'Đồ thị này hẹp hơn thật, nhưng con xem dấu của hệ số để biết nó nằm phía nào.', 'This graph is narrower, but check the sign of the coefficient to see which side it is on.'),   // lỗi: quên điều kiện về dấu
        o('y = −0,9x²', 'y = −0.9x²', 'Hệ số âm nên đồ thị nằm dưới Ox, và |−0,9| lớn hơn 0,6 nên hẹp hơn.', 'The coefficient is negative, so the graph is below the axis, and |−0.9| is more than 0.6, so it is narrower.', true),
        o('y = −0,6x²', 'y = −0.6x²', 'Đồ thị này là hình lật của y = 0,6x² qua trục Ox. Lật hình có làm nó hẹp lại không?', 'This is y = 0.6x² flipped over the x-axis. Does a flip make it narrower?')   // lỗi: nghĩ hệ số âm thì hẹp hơn
      ], 'Đồ thị nằm dưới Ox khi a < 0. Parabol hẹp hơn khi |a| lớn hơn 0,6. Chỉ có a = −0,9 thoả mãn cả hai.', 'The graph is below the x-axis when a < 0. It is narrower when |a| is greater than 0.6. Only a = −0.9 meets both conditions.')
    ] },
    { title: { vi: 'Phần 3 · Phương trình bậc hai, biệt thức và số nghiệm (Bài 19)', en: 'Part 3 · Quadratic equations, the discriminant and number of roots (Lesson 19)' }, items: [
      // q12 · nhận biết · 7 − 2x² = 0 có a = −2, b = 0, c = 7.
      q('q12', 'explain', QD, 'Phương trình nào là phương trình bậc hai một ẩn?', 'Which of these is a quadratic equation in one unknown?', [
        o('0x² + 5x − 1 = 0', '0x² + 5x − 1 = 0', 'Hệ số của x² ở đây là 0 nên số hạng đó mất đi. Con xem lại điều kiện của a.', 'The coefficient of x² is 0, so that term disappears. Check the condition on a.'),   // lỗi: thấy viết x² là chọn
        o('x² + y − 4 = 0', 'x² + y − 4 = 0', 'Con đếm xem phương trình này có mấy chữ chỉ số chưa biết.', 'Count how many unknown letters this equation has.'),   // lỗi: không để ý số ẩn
        o('x³ + x² − 6 = 0', 'x³ + x² − 6 = 0', 'Có x² nhưng con nhìn thêm số mũ lớn nhất của x.', 'It has x², but look at the highest power of x.'),   // lỗi: chỉ tìm x² mà bỏ qua x³
        o('7 − 2x² = 0', '7 − 2x² = 0', 'Đây là dạng khuyết b, với a = −2, b = 0, c = 7.', 'Here the x term is missing: a = −2, b = 0, c = 7.', true)
      ], 'Phương trình bậc hai một ẩn có dạng ax² + bx + c = 0 với a ≠ 0. Hệ số b hoặc c được phép bằng 0, như −2x² + 7 = 0.', 'A quadratic equation in one unknown has the form ax² + bx + c = 0 with a ≠ 0. The numbers b or c may be 0, as in −2x² + 7 = 0.'),
      // q13 · thông hiểu · 25 − 12 = 13.
      q('q13', 'compute', QD, 'Biệt thức Δ của phương trình 3x² − 5x + 1 = 0 bằng bao nhiêu?', 'What is the discriminant Δ of 3x² − 5x + 1 = 0?', [
        o('−37', '−37', 'Con tính lại b² với b = −5. Tích của hai số âm mang dấu gì?', 'Work out b² again with b = −5. What sign does the product of two negatives have?'),   // lỗi: −25 − 12
        o('13', '13', 'Δ = (−5)² − 4 · 3 · 1 = 25 − 12.', 'Δ = (−5)² − 4 · 3 · 1 = 25 − 12.', true),
        o('37', '37', 'Con xem lại dấu đứng trước 4ac. Ở đây a và c đều dương.', 'Check the sign in front of 4ac. Here a and c are both positive.'),   // lỗi: 25 + 12
        o('22', '22', 'Số này là b² − ac. Trong công thức của Δ, tích ac còn nhân với một số nữa.', 'This is b² − ac. In the formula for Δ, the product ac is multiplied by another number.')   // lỗi: quên số 4
      ], 'a = 3, b = −5, c = 1. Δ = b² − 4ac = (−5)² − 4 · 3 · 1 = 25 − 12 = 13.', 'a = 3, b = −5, c = 1. Δ = b² − 4ac = (−5)² − 4 · 3 · 1 = 25 − 12 = 13.'),
      // q14 · tìm lỗi · Δ′ = 25 − 7 = 18 > 0.
      q('q14', 'find-error', QD, 'Để giải x² − 10x + 7 = 0, Thảo đặt b′ = −5 rồi tính Δ′ = (−5)² − 4 · 1 · 7 = −3 và kết luận phương trình vô nghiệm. Thảo sai ở đâu?', 'To solve x² − 10x + 7 = 0, Thao takes b′ = −5, works out Δ′ = (−5)² − 4 · 1 · 7 = −3 and says there are no roots. Where is the mistake?', [
        o('Công thức tính Δ′ không có số 4', 'The formula for Δ′ has no 4 in it', 'Δ′ = b′² − ac, nên ở đây Δ′ = 25 − 7 = 18.', 'Δ′ = b′² − ac, so here Δ′ = 25 − 7 = 18.', true),
        o('Số b′ phải lấy bằng −10', 'The number b′ should be −10', 'Số −10 là b. Con nhớ lại quan hệ b = 2b′.', 'The −10 is b. Remember that b = 2b′.'),   // lỗi: lẫn b với b′
        o('(−5)² phải bằng −25', '(−5)² should be −25', 'Bình phương của một số âm là số dương, nên bước này Thảo làm đúng.', 'The square of a negative number is positive, so that step is right.'),   // lỗi: bình phương số âm ra số âm
        o('Δ′ âm thì có nghiệm kép', 'A negative Δ′ means a double root', 'Nghiệm kép ứng với Δ′ = 0. Con soát lại công thức Thảo dùng để tính Δ′.', 'A double root goes with Δ′ = 0. Check the formula Thao used for Δ′.')   // lỗi: lẫn Δ′ < 0 với Δ′ = 0
      ], 'Với b = 2b′ thì Δ′ = b′² − ac. Ở đây Δ′ = 25 − 7 = 18 > 0 nên phương trình có hai nghiệm phân biệt. Số 4 chỉ có trong Δ = b² − 4ac.', 'With b = 2b′, Δ′ = b′² − ac. Here Δ′ = 25 − 7 = 18 > 0, so there are two different roots. The 4 belongs only in Δ = b² − 4ac.'),
      // q15 · vận dụng · 144 − 8m = 0.
      q('q15', 'compute', QD, 'Với giá trị nào của m thì phương trình 2x² + 12x + m = 0 có nghiệm kép?', 'For which value of m does 2x² + 12x + m = 0 have a double root?', [
        o('m = 36', 'm = 36', 'Cách này tính như thể a = 1. Con viết lại 4ac với a = 2.', 'This works as if a = 1. Write 4ac again with a = 2.'),   // lỗi: 144 : 4
        o('m = 72', 'm = 72', 'Con xem lại phép 144 : 8. Trong Δ, m nhân với cả 4 lẫn 2.', 'Check 144 : 8. In Δ, m is multiplied by both 4 and 2.'),   // lỗi: 144 : 2
        o('m = 18', 'm = 18', 'Δ = 144 − 8m, và nghiệm kép cần Δ = 0.', 'Δ = 144 − 8m, and a double root needs Δ = 0.', true),
        o('m = −18', 'm = −18', 'Con thay số này vào Δ = 144 − 8m xem Δ có bằng 0 không, nhớ để ý dấu.', 'Put this into Δ = 144 − 8m. Is Δ equal to 0? Watch the sign.')   // lỗi: chuyển vế sai dấu
      ], 'Phương trình có nghiệm kép khi Δ = 12² − 4 · 2 · m = 144 − 8m = 0. Vậy m = 18, và nghiệm kép là x = −12/(2 · 2) = −3.', 'There is a double root when Δ = 12² − 4 · 2 · m = 144 − 8m = 0. So m = 18, and the double root is x = −12/(2 · 2) = −3.'),
      // q16 · đọc hình · không gặp trục Ox ⇔ Δ < 0.
      q('q16', 'connect', QD, 'Mỗi hình vẽ đồ thị của một hàm số y = ax² + bx + c và trục Ox. Ở hình nào thì phương trình ax² + bx + c = 0 có Δ < 0?', 'Each picture shows the graph of a function y = ax² + bx + c and the x-axis. In which picture does ax² + bx + c = 0 have Δ < 0?', [
        o('Hình 1', 'Fig. 1', 'Đỉnh nằm dưới Ox nhưng hai nhánh có gặp Ox không? Dấu của Δ theo số điểm chung với Ox.', 'The vertex is below the axis, but do the two halves meet it? The sign of Δ goes with the number of common points.'),   // lỗi: thấy đỉnh ở dưới Ox thì cho là Δ âm
        o('Hình 2', 'Fig. 2', 'Parabol này chạm Ox tại đúng một điểm. Lúc đó Δ bằng bao nhiêu?', 'This parabola touches the axis at exactly one point. What is Δ then?'),   // lỗi: lẫn Δ = 0 với Δ < 0
        o('Hình 3', 'Fig. 3', 'Parabol quay xuống cho biết dấu của a. Còn Δ thì con đếm điểm chung với Ox.', 'Opening downward tells you the sign of a. For Δ, count the points shared with the axis.'),   // lỗi: lẫn dấu của a với dấu của Δ
        o('Hình 4', 'Fig. 4', 'Parabol không gặp trục Ox nên phương trình vô nghiệm.', 'The parabola never meets the x-axis, so the equation has no roots.', true)
      ], 'Hoành độ điểm chung của parabol với trục Ox là nghiệm của phương trình. Không có điểm chung thì phương trình vô nghiệm, tức là Δ < 0. Hình 1 và 3 có Δ > 0, hình 2 có Δ = 0.', 'The x values where the parabola meets the x-axis are the roots. No common point means no roots, so Δ < 0. Figures 1 and 3 have Δ > 0, and figure 2 has Δ = 0.', figFour),
      // q17 · đổi dữ kiện · Δ = b² + 84 > 0.
      q('q17', 'what-if', QD, 'Trong phương trình 3x² + bx − 7 = 0, ta thay b bằng nhiều số khác nhau. Số nghiệm của phương trình thế nào?', 'In the equation 3x² + bx − 7 = 0 we try many different numbers for b. What can we say about the number of roots?', [
        o('Không nói được gì vì chưa biết b', 'Nothing, because b is not known', 'Con viết Δ theo b rồi xem hai phần của tổng đó mang dấu gì.', 'Write Δ in terms of b, then look at the signs of the two parts.'),   // lỗi: nghĩ phải biết b mới xét được
        o('Luôn có hai nghiệm phân biệt', 'There are always two different roots', 'Δ = b² + 84 luôn dương dù b là số nào.', 'Δ = b² + 84 is positive whatever b is.', true),
        o('Vô nghiệm khi b là số âm', 'There are none when b is negative', 'Con thử b = −4. Phần b² trong Δ là số dương hay số âm?', 'Try b = −4. Is the b² part of Δ positive or negative?'),   // lỗi: b âm thì b² âm
        o('Có nghiệm kép khi b = 0', 'There is a double root when b = 0', 'Con thay b = 0 rồi giải 3x² = 7 xem được mấy nghiệm.', 'Put b = 0 and solve 3x² = 7. How many roots are there?')   // lỗi: b = 0 thì Δ = 0
      ], 'Δ = b² − 4 · 3 · (−7) = b² + 84. Vì b² ≥ 0 nên Δ > 0 với mọi b, phương trình luôn có hai nghiệm phân biệt.', 'Δ = b² − 4 · 3 · (−7) = b² + 84. Since b² ≥ 0, Δ > 0 for every b, so there are always two different roots.')
    ] },
    { title: { vi: 'Phần 4 · Giải phương trình bậc hai và vận dụng (Bài 19)', en: 'Part 4 · Solving quadratic equations and using them (Lesson 19)' }, items: [
      // q18 · thông hiểu · Δ = 49 − 48 = 1; (7 ± 1)/12.
      q('q18', 'compute', QD, 'Hai nghiệm của phương trình 6x² − 7x + 2 = 0 là gì?', 'What are the two roots of 6x² − 7x + 2 = 0?', [
        o('2/3 và 1/2', '2/3 and 1/2', 'Δ = 1 nên x = (7 ± 1)/12.', 'Δ = 1, so x = (7 ± 1)/12.', true),
        o('−2/3 và −1/2', '−2/3 and −1/2', 'Ở đây b = −7. Con xem lại −b bằng số nào.', 'Here b = −7. Check what −b is.'),   // lỗi: lấy b thay cho −b
        o('4/3 và 1', '4/3 and 1', 'Con xem lại mẫu số của công thức nghiệm. Mẫu là a hay 2a?', 'Check the denominator in the formula. Is it a or 2a?'),   // lỗi: chia cho a
        o('4 và 3', '4 and 3', 'Tử số chia cho 2 rồi, nhưng trong mẫu 2a còn có a = 6.', 'The top has been divided by 2, but the denominator 2a also contains a = 6.')   // lỗi: chỉ chia cho 2
      ], 'Δ = (−7)² − 4 · 6 · 2 = 49 − 48 = 1. Vậy x = (7 + 1)/12 = 2/3 hoặc x = (7 − 1)/12 = 1/2.', 'Δ = (−7)² − 4 · 6 · 2 = 49 − 48 = 1. So x = (7 + 1)/12 = 2/3 or x = (7 − 1)/12 = 1/2.'),
      // q19 · thông hiểu · 5x(x − 4) = 0.
      q('q19', 'compute', QD, 'Phương trình 5x² = 20x có những nghiệm nào?', 'What are the roots of 5x² = 20x?', [
        o('Chỉ có 4', 'Only 4', 'Chia cả hai vế cho x là đã bỏ qua trường hợp x = 0. Con chuyển vế rồi đặt nhân tử chung.', 'Dividing both sides by x skips the case x = 0. Move everything to one side and take out a common factor.'),   // lỗi: chia hai vế cho x
        o('0 và −4', '0 and −4', 'Con thay −4 vào hai vế xem có bằng nhau không.', 'Put −4 into both sides. Are they equal?'),   // lỗi: sai dấu ở x − 4 = 0
        o('0 và 4', '0 and 4', 'Chuyển vế được 5x(x − 4) = 0.', 'Moving terms gives 5x(x − 4) = 0.', true),
        o('2 và −2', '2 and −2', 'Kết quả này ứng với 5x² = 20. Vế phải của đề còn có x.', 'This solves 5x² = 20. The right side in the question also has an x.')   // lỗi: bỏ sót x ở vế phải
      ], '5x² − 20x = 0 nên 5x(x − 4) = 0. Vậy x = 0 hoặc x = 4.', '5x² − 20x = 0, so 5x(x − 4) = 0. Hence x = 0 or x = 4.'),
      // q20 · vận dụng, đọc hình · x² + 6x − 55 = 0 ⇒ 5 (loại −11).
      q('q20', 'real-world', QD, 'Tấm bìa trong hình có diện tích x² + 6x (cm²). Biết diện tích đó là 55 cm², x bằng bao nhiêu xăng-ti-mét?', 'The card in the picture has area x² + 6x (cm²). Its area is 55 cm². How many centimetres is x?', [
        o('5 hoặc −11', '5 or −11', 'Giải phương trình thì đúng. Con xem x là gì trong hình, số nào không dùng được?', 'The equation is solved correctly. What does x stand for in the picture? Which number cannot be used?'),   // lỗi: không loại nghiệm âm
        o('5', '5', 'x² + 6x − 55 = 0 có hai nghiệm 5 và −11, mà độ dài phải dương.', 'x² + 6x − 55 = 0 has roots 5 and −11, and a length must be positive.', true),
        o('11', '11', 'Con thay lại vào x² + 6x xem có ra 55 không. Dấu của nghiệm không được bỏ đi.', 'Put it back into x² + 6x. Do you get 55? You cannot just drop the sign of a root.'),   // lỗi: bỏ dấu của −11
        o('10', '10', 'Con xem lại công thức nghiệm, tử số còn phải chia cho 2a.', 'Check the formula: the top still has to be divided by 2a.')   // lỗi: quên chia 2: −6 + 16
      ], 'x² + 6x = 55 nên x² + 6x − 55 = 0. Δ′ = 3² + 55 = 64, x = −3 + 8 = 5 hoặc x = −3 − 8 = −11. Vì x > 0 nên x = 5 (cm). Thử lại: 25 + 30 = 55.', 'x² + 6x = 55, so x² + 6x − 55 = 0. Δ′ = 3² + 55 = 64, x = −3 + 8 = 5 or x = −3 − 8 = −11. Since x > 0, x = 5 (cm). Check: 25 + 30 = 55.', figCard),
      // q21 · vận dụng · 0,5x² − 30x + 250 = 0 ⇒ 10 (loại 50 vì x ≤ 30).
      q('q21', 'real-world', QD, 'Giả sử một bể chứa 450 lít nước. Mở van x phút (0 ≤ x ≤ 30) thì trong bể còn 0,5x² − 30x + 450 (lít), đến phút thứ 30 thì bể cạn. Sau bao nhiêu phút thì bể còn 200 lít?', 'Suppose a tank holds 450 litres of water. After the valve has been open for x minutes (0 ≤ x ≤ 30), 0.5x² − 30x + 450 litres are left, and the tank is empty at minute 30. After how many minutes are 200 litres left?', [
        o('10', '10', 'Phương trình có nghiệm 10 và 50, chỉ số 10 nằm trong khoảng từ 0 đến 30.', 'The equation has roots 10 and 50, and only 10 is between 0 and 30.', true),
        o('50', '50', 'Con xem lúc nào thì bể đã cạn. Sau lúc đó công thức có còn dùng được không?', 'When is the tank already empty? Can the formula still be used after that?'),   // lỗi: lấy nghiệm ngoài điều kiện
        o('20', '20', 'Số 20 mới là √Δ. Con còn phải thay vào công thức nghiệm.', 'The 20 is only √Δ. It still has to go into the formula for the roots.'),   // lỗi: dừng ở √Δ
        o('10 hoặc 50', '10 or 50', 'Hai số đều thoả mãn phương trình. Con đối chiếu từng số với điều kiện của x.', 'Both numbers satisfy the equation. Check each one against the condition on x.')   // lỗi: không đối chiếu điều kiện
      ], '0,5x² − 30x + 450 = 200 nên 0,5x² − 30x + 250 = 0. Δ = 900 − 500 = 400, x = 30 ± 20, tức là 10 hoặc 50. Vì 0 ≤ x ≤ 30 nên x = 10 (phút).', '0.5x² − 30x + 450 = 200, so 0.5x² − 30x + 250 = 0. Δ = 900 − 500 = 400, x = 30 ± 20, that is 10 or 50. Since 0 ≤ x ≤ 30, x = 10 (minutes).'),
      // q22 · vận dụng · 32 − 4m − 12 = 0.
      q('q22', 'compute', QD, 'Biết x = −4 là một nghiệm của phương trình 2x² + mx − 12 = 0. Số m bằng bao nhiêu?', 'The number x = −4 is a root of 2x² + mx − 12 = 0. What is m?', [
        o('−5', '−5', 'Con xem lại dấu của số hạng mx khi x = −4.', 'Check the sign of the term mx when x = −4.'),   // lỗi: viết +4m
        o('11', '11', 'Con xem lại dấu của số hạng 12 trong phương trình.', 'Check the sign of the 12 in the equation.'),   // lỗi: 32 + 12 = 4m
        o('−11', '−11', 'Con tính lại 2 · (−4)². Bình phương của −4 là số dương hay số âm?', 'Work out 2 · (−4)² again. Is the square of −4 positive or negative?'),   // lỗi: (−4)² = −16
        o('5', '5', 'Thay x = −4 vào được 32 − 4m − 12 = 0.', 'Putting x = −4 in gives 32 − 4m − 12 = 0.', true)
      ], 'Nghiệm thay vào thì vế trái bằng 0: 2 · (−4)² + m · (−4) − 12 = 0, tức là 20 − 4m = 0, nên m = 5.', 'A root makes the left side 0: 2 · (−4)² + m · (−4) − 12 = 0, that is 20 − 4m = 0, so m = 5.')
    ] }
  ];

  /* ---------- tự luận: lời giải từng bước kèm điểm từng ý ---------- */
  var written = [
    // tl1 · 6 = 4a ⇒ a = 3/2; bảng 6; 1,5; 0; 1,5; 6; x² = 9 ⇒ x = ±3
    { id: 'tl1', points: 1.5, review: PB,
      prompt: { vi: '**Bài 1** (1,5 điểm). Đồ thị (P) của hàm số y = ax² đi qua điểm A(−2; 6).\na) Tìm hệ số a.\nb) Lập bảng giá trị của hàm số tại x bằng −2; −1; 0; 1; 2, rồi vẽ (P) ra giấy.\nc) Tìm toạ độ các điểm thuộc (P) có tung độ bằng 13,5.',
        en: '**Problem 1** (1.5 points). The graph (P) of y = ax² passes through A(−2, 6).\na) Find a.\nb) Make a table of values for x equal to −2, −1, 0, 1 and 2, then draw (P) on paper.\nc) Find the coordinates of the points of (P) whose y value is 13.5.' },
      solution: { vi: '• a) A thuộc (P) nên 6 = a · (−2)² = 4a (0,25 điểm)\n• Vậy a = 6 : 4 = 1,5, hàm số là y = 1,5x² (0,25 điểm)\n• b) Tại x = −2; −1; 0; 1; 2 thì y lần lượt bằng 6; 1,5; 0; 1,5; 6 (0,25 điểm)\n• Vẽ một đường cong trơn qua năm điểm đó: đỉnh là O, trục đối xứng là Oy, (P) nằm phía trên trục Ox (0,25 điểm)\n• c) 1,5x² = 13,5 nên x² = 9 (0,25 điểm)\n• x = 3 hoặc x = −3. Hai điểm cần tìm là (3; 13,5) và (−3; 13,5) (0,25 điểm)\n• Tự chấm: đủ cả ba câu là **Đúng hết**; tìm đúng a nhưng nối các điểm bằng thước thẳng hoặc thiếu điểm (−3; 13,5) là **Đúng một phần**; chưa tìm được a là **Chưa đúng**.',
        en: '• a) A is on (P), so 6 = a · (−2)² = 4a (0.25 pts)\n• So a = 6 : 4 = 1.5 and the function is y = 1.5x² (0.25 pts)\n• b) At x = −2, −1, 0, 1, 2 the values of y are 6; 1.5; 0; 1.5; 6 (0.25 pts)\n• Draw a smooth curve through the five points: the vertex is O, the axis of symmetry is Oy, and (P) lies above the x-axis (0.25 pts)\n• c) 1.5x² = 13.5, so x² = 9 (0.25 pts)\n• x = 3 or x = −3. The two points are (3, 13.5) and (−3, 13.5) (0.25 pts)\n• Mark yourself: all three parts done is **All right**; a is right but the points are joined with a ruler, or (−3, 13.5) is missing, is **Partly right**; a not found is **Not yet right**.' } },
    // tl2 · n(n + 2); n = 10: 120; n² + 2n − 255 = 0: 15 (loại −17); n² + 2n − 150 = 0: Δ′ = 151, n ≈ 11,3 không nguyên
    { id: 'tl2', points: 1.5, review: QD,
      prompt: { vi: '**Bài 2** (1,5 điểm). Người ta xếp các ô vuông nhỏ thành một dãy hình theo quy luật như trong hình vẽ. Hình thứ n (n ∈ ℕ*) có n² + 2n ô vuông.\na) Hình thứ 10 có bao nhiêu ô vuông?\nb) Hình thứ mấy có 255 ô vuông?\nc) Có hình nào trong dãy gồm đúng 150 ô vuông không? Vì sao?',
        en: '**Problem 2** (1.5 points). Small squares are arranged in a sequence of figures following the pattern shown. Figure n (n = 1, 2, 3, …) has n² + 2n squares.\na) How many squares does figure 10 have?\nb) Which figure has 255 squares?\nc) Does any figure in the sequence have exactly 150 squares? Why?' },
      solution: { vi: '• a) Với n = 10, số ô vuông là 10² + 2 · 10 = 120 (0,25 điểm)\n• b) n² + 2n = 255, tức là n² + 2n − 255 = 0 (0,25 điểm)\n• Δ′ = 1² + 255 = 256 = 16², nên n = −1 + 16 = 15 hoặc n = −1 − 16 = −17 (0,25 điểm)\n• n là số nguyên dương nên loại −17. Hình thứ 15 có 255 ô vuông (0,25 điểm)\n• c) n² + 2n − 150 = 0 có Δ′ = 1 + 150 = 151, nên n = −1 + √151 hoặc n = −1 − √151 (0,25 điểm)\n• Vì 12² < 151 < 13² nên √151 không phải số nguyên, và n cũng không phải số nguyên. Không có hình nào gồm đúng 150 ô vuông (0,25 điểm)\n• Ở câu c, con tính hình thứ 11 có 143 ô, hình thứ 12 có 168 ô rồi kết luận thì cũng đúng.\n• Tự chấm: đủ cả ba câu là **Đúng hết**; giải đúng câu b nhưng quên loại −17, hoặc thiếu lí do ở câu c, là **Đúng một phần**; chưa lập được phương trình ở câu b là **Chưa đúng**.',
        en: '• a) For n = 10 the number of squares is 10² + 2 · 10 = 120 (0.25 pts)\n• b) n² + 2n = 255, that is n² + 2n − 255 = 0 (0.25 pts)\n• Δ′ = 1² + 255 = 256 = 16², so n = −1 + 16 = 15 or n = −1 − 16 = −17 (0.25 pts)\n• n is a positive whole number, so reject −17. Figure 15 has 255 squares (0.25 pts)\n• c) n² + 2n − 150 = 0 has Δ′ = 1 + 150 = 151, so n = −1 + √151 or n = −1 − √151 (0.25 pts)\n• Since 12² < 151 < 13², √151 is not a whole number, and neither is n. No figure has exactly 150 squares (0.25 pts)\n• In part c, finding that figure 11 has 143 squares and figure 12 has 168, then concluding, is also right.\n• Mark yourself: all three parts done is **All right**; part b solved but −17 not rejected, or no reason in part c, is **Partly right**; no equation in part b is **Not yet right**.' },
      figure: figPattern }
  ];

  KL.mockExams.register({
    id: 'toan9-t1', course: 'toan9', grade: 9, month: 1, minutes: 45,
    title: { vi: 'Thi thử tháng 1 · Toán 9', en: 'January practice test · Grade 9 maths' },
    scope: { vi: 'Chương VI · Hàm số y = ax² và phương trình bậc hai một ẩn (Bài 18–19)', en: 'Chapter VI · The function y = ax² and quadratic equations (Lessons 18–19)' },
    intro: [{ vi: 'Trắc nghiệm 7 điểm, tự luận 3 điểm. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'Multiple choice: 7 points. Written problems: 3 points. Do the written ones on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
