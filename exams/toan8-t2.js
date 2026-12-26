/* Thi thử tháng 2 · Toán 8 (Kết nối tri thức, tập hai): Chương VII · Phương trình bậc nhất và hàm số bậc nhất (Bài 25–29).
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 45 phút.
 * Phạm vi và thuật ngữ đối chiếu SGK Toán 8 tập hai và 5 bài m8-linear-eq … m8-slope; câu chữ, số liệu và hình đều tự soạn.
 * Dòng "lỗi" cạnh mỗi phương án sai ghi lỗi thật ứng với phương án đó; phản hồi chỉ ra chỗ cần xem lại, không đọc đáp số.
 * 4 hình (khung rộng 400, chữ cỡ 20 trở lên, vẽ theo toạ độ thật): q06, q13, q14, q19.
 * tests/exams-toan8-t2.test.js tính lại mọi đáp số, mọi phương án sai và đo lại các hình.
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
  function tip(P, up) {
    var x = P[0], y = P[1];
    return poly(up ? [[x, y - 9], [x - 5, y + 3], [x + 5, y + 3]] : [[x + 9, y], [x - 3, y - 5], [x - 3, y + 5]], 'tip', INK);
  }
  function minus(n) { return String(n).replace('-', '−'); }
  /** Mặt phẳng toạ độ có lưới: gốc tại (X0, Y0), mỗi đơn vị u; xs, ys là khoảng của lưới; xt, yt là các vạch ghi số. */
  function plane(X0, Y0, u, xs, ys, xt, yt) {
    var i, s = '';
    function at(x, y) { return [X0 + x * u, Y0 - y * u]; }
    for (i = xs[0]; i <= xs[1]; i++) s += line(at(i, ys[0]), at(i, ys[1]), { color: GRID, w: 1.5 });
    for (i = ys[0]; i <= ys[1]; i++) s += line(at(xs[0], i), at(xs[1], i), { color: GRID, w: 1.5 });
    s += line(at(xs[0], 0), at(xs[1], 0), { w: 2 }) + tip(at(xs[1], 0)) + line(at(0, ys[0]), at(0, ys[1]), { w: 2 }) + tip(at(0, ys[1]), true);
    xt.forEach(function (v) { s += label([X0 + v * u - (v < 0 ? 5 : 0), Y0 + 17], minus(v), { weight: 500, color: SOFT }); });
    yt.forEach(function (v) { s += label([X0 - 9, Y0 - v * u + (v < 0 ? 5 : 0)], minus(v), { weight: 500, color: SOFT, anchor: 'end' }); });
    s += label([X0 - 12, Y0 + 17], 'O', { italic: true, color: SOFT }) + label([X0 + xs[1] * u - 2, Y0 - 19], 'x', { italic: true }) + label([X0 + 17, Y0 - ys[1] * u + 4], 'y', { italic: true });
    return { svg: s, at: at };
  }

  /* ---------- q06: bảng 12 xe, x xe chở 7 khách, còn lại chở 16 khách ---------- */
  var figCars = (function () {
    var x = [14, 164, 272, 386], y = [18, 62, 106, 150], s = '';
    [[['Loại xe', 'Type'], ['Số xe', 'Vans'], ['Số khách', 'People']], [['7 khách', '7 people'], 'x', '7x'], [['16 khách', '16 people'], '', '?']].forEach(function (row, r) {
      row.forEach(function (v, c) {
        var P = [(x[c] + x[c + 1]) / 2, (y[r] + y[r + 1]) / 2], head = r === 0 || c === 0;
        s += '<rect x="' + x[c] + '" y="' + y[r] + '" width="' + (x[c + 1] - x[c]) + '" height="' + (y[r + 1] - y[r]) + '" fill="' + (head ? FILL : '#fff') + '" stroke="' + SOFT + '" stroke-width="2"/>';
        if (head) s += label(P, v[0], {}, v[1]); else if (v) s += label(P, v, { size: 24, color: v === '?' ? RED : INK });
      });
    });
    return fig(168, s, 'Bảng ghi loại xe, số xe, số khách. Hàng xe chở 7 khách: x xe, 7x khách. Hàng xe chở 16 khách: ô số xe để trống, ô số khách ghi dấu hỏi.',
      'A table with van type, number of vans and number of people. 7-person vans: x vans, 7x people. 16-person vans: the number of vans is blank and the number of people is a question mark.');
  })();

  /* ---------- q13: thư viện T(−4; 2), mỗi ô 34 đơn vị ---------- */
  var figMap = (function () {
    var p = plane(200, 126, 34, [-5, 5], [-3, 3], [-5, -4, -3, -2, -1, 1, 2, 3, 4], [-3, -2, -1, 1, 2]), T = p.at(-4, 2);
    var s = p.svg + dot(T, RED) + label([T[0], T[1] - 18], 'T', { size: 22, color: RED });
    return fig(252, s, 'Sơ đồ trên lưới ô vuông có hai trục Ox, Oy. Cổng trường ở gốc O. Điểm T nằm bên trái trục Oy và phía trên trục Ox.',
      'A map on a square grid with axes Ox and Oy. The school gate is at the origin O. Point T is to the left of the y-axis and above the x-axis.');
  })();

  /* ---------- q14: lượng pin (%) theo thời gian (giờ), 1 giờ = 42 đơn vị, 10% = 16 đơn vị ---------- */
  var figBattery = (function () {
    var X0 = 62, Y0 = 206, ux = 42, uy = 1.6, i, s = '';
    var pts = [[0, 90], [3, 30], [4, 80], [7, 50]].map(function (a) { return [X0 + a[0] * ux, Y0 - a[1] * uy]; });
    for (i = 1; i <= 7; i++) s += line([X0 + i * ux, Y0], [X0 + i * ux, Y0 - 100 * uy], { color: GRID, w: 1.5 }) + label([X0 + i * ux, Y0 + 17], String(i), { weight: 500, color: SOFT });
    for (i = 10; i <= 100; i += 10) s += line([X0, Y0 - i * uy], [X0 + 7 * ux, Y0 - i * uy], { color: GRID, w: 1.5 }) + (i % 20 ? '' : label([X0 - 9, Y0 - i * uy], String(i), { weight: 500, color: SOFT, anchor: 'end' }));
    s += label([X0 - 9, Y0 + 12], '0', { weight: 500, color: SOFT, anchor: 'end' });
    s += line([X0, Y0], [X0 + 7 * ux + 14, Y0], { w: 2 }) + tip([X0 + 7 * ux + 14, Y0]) + line([X0, Y0], [X0, Y0 - 100 * uy - 14], { w: 2 }) + tip([X0, Y0 - 100 * uy - 14], true);
    for (i = 0; i < 3; i++) s += line(pts[i], pts[i + 1], { color: BLUE, w: 4, cls: 'graph' });
    pts.forEach(function (P) { s += dot(P, BLUE); });
    s += label([X0 + 14, 24], 'Pin (%)', { anchor: 'start' }, 'Battery (%)') + label([X0 + 7 * ux + 12, Y0 + 44], 'Thời gian (giờ)', { anchor: 'end' }, 'Time (hours)');
    return fig(266, s, 'Đồ thị lượng pin (%) theo thời gian (giờ), gồm ba đoạn nối các điểm (0; 90), (3; 30), (4; 80), (7; 50).',
      'A graph of battery level (%) against time (hours): three segments joining (0, 90), (3, 30), (4, 80) and (7, 50).');
  })();

  /* ---------- q19: đường thẳng d qua A(−4; −1) và B(−1; 1), mỗi ô 38 đơn vị ---------- */
  var figLine = (function () {
    var p = plane(238, 166, 38, [-5, 3], [-2, 4], [-5, -4, -2, -1, 1, 2], [-2, -1, 1, 2, 3]), A = p.at(-4, -1), B = p.at(-1, 1);
    var s = p.svg + line(p.at(-5, -5 / 3), p.at(2.5, 10 / 3), { color: BLUE, w: 4, cls: 'graph' }) + dot(A, RED) + dot(B, RED);
    s += label([A[0] + 14, A[1] + 18], 'A', { size: 22, color: RED }) + label([B[0] - 12, B[1] - 18], 'B', { size: 22, color: RED }) + label([p.at(2.5, 10 / 3)[0] + 14, p.at(2.5, 10 / 3)[1]], 'd', { size: 22, color: BLUE, italic: true });
    return fig(266, s, 'Đường thẳng d trên lưới ô vuông, đi lên từ trái sang phải, đi qua hai điểm A(−4; −1) và B(−1; 1).',
      'Line d on a square grid, rising from left to right, through the points A(−4, −1) and B(−1, 1).');
  })();

  /* ---------- câu hỏi ---------- */
  var LE = 'm8-linear-eq', WP = 'm8-word-problems', FG = 'm8-functions-graphs', LF = 'm8-linear-function', SL = 'm8-slope';
  var groups = [
    { title: { vi: 'Phần 1 · Phương trình bậc nhất một ẩn (Bài 25)', en: 'Part 1 · Linear equations in one unknown (Lesson 25)' }, items: [
      // q01 · nhận biết · 9 − x/2 = −(1/2)x + 9.
      q('q01', 'explain', LE, 'Viết phương trình 9 − x/2 = 0 dưới dạng ax + b = 0 với b = 9. Hệ số a bằng bao nhiêu?', 'Write the equation 9 − x/2 = 0 in the form ax + b = 0 with b = 9. What is the coefficient a?', [
        o('9', '9', 'Số 9 đứng một mình nên nó là hạng tử tự do b. Con tìm số nhân với x.', 'The 9 stands alone, so it is the constant b. Look for the number that multiplies x.'),   // lỗi: lấy số đứng đầu làm a
        o('1/2', '1/2', 'Con xem lại dấu đứng ngay trước x/2. Dấu đó đi theo hệ số.', 'Check the sign right in front of x/2. It belongs to the coefficient.'),   // lỗi: bỏ dấu trừ
        o('−1/2', '−1/2', 'Đổi chỗ hai hạng tử được −(1/2)x + 9 = 0.', 'Swapping the two terms gives −(1/2)x + 9 = 0.', true),
        o('−2', '−2', 'x/2 là x chia cho 2. Con viết phép chia này thành phép nhân của x với một phân số.', 'x/2 means x divided by 2. Write this division as x times a fraction.')   // lỗi: coi chia 2 là nhân 2
      ], 'x/2 = (1/2) · x nên 9 − x/2 = −(1/2)x + 9. Vậy a = −1/2 và b = 9.', 'x/2 = (1/2) · x, so 9 − x/2 = −(1/2)x + 9. So a = −1/2 and b = 9.'),
      // q02 · thông hiểu · 3x − 6 = 3x − 6 với mọi x.
      q('q02', 'explain', LE, 'Phương trình 3(x − 2) = 3x − 6 có bao nhiêu nghiệm?', 'How many roots does the equation 3(x − 2) = 3x − 6 have?', [
        o('Vô số nghiệm', 'Infinitely many roots', 'Bỏ ngoặc ở vế trái được đúng vế phải, nên thay số nào vào hai vế cũng bằng nhau.', 'Removing the brackets on the left gives exactly the right side, so any number makes both sides equal.', true),
        o('Đúng một nghiệm là x = 0', 'Exactly one root, x = 0', 'x = 0 đúng là một nghiệm. Con thử thêm vài số khác, chẳng hạn x = 1, xem hai vế có bằng nhau không.', 'x = 0 is a root. Try some other numbers too, such as x = 1. Are the two sides equal?'),   // lỗi: từ 0x = 0 suy ra x = 0
        o('Đúng một nghiệm là x = 2', 'Exactly one root, x = 2', 'x = 2 làm cả hai vế bằng 0, nên nó là một nghiệm. Nhưng hai vế có thể cùng bằng một số khác 0. Con thử x = 1.', 'x = 2 makes both sides 0, so it is a root. But both sides can also equal another number. Try x = 1.'),   // lỗi: chỉ tìm x làm hai vế bằng 0
        o('Không có nghiệm nào', 'No roots at all', 'Chuyển vế thì x mất đi, nhưng con xem đẳng thức còn lại đúng hay sai.', 'When you move the terms, x disappears. But is the statement that is left true or false?')   // lỗi: thấy mất x thì kết luận vô nghiệm
      ], '3(x − 2) = 3x − 6 với mọi x. Chuyển vế được 0x = 0, số x nào cũng thoả mãn, nên phương trình có vô số nghiệm.', '3(x − 2) = 3x − 6 for every x. Moving the terms gives 0x = 0, which any x satisfies, so there are infinitely many roots.'),
      // q03 · thông hiểu · 4x + 6 = 3x − 9 ⇒ x = −15.
      q('q03', 'compute', LE, 'Giải phương trình 2x/3 + 1 = (x − 3)/2.', 'Solve the equation 2x/3 + 1 = (x − 3)/2.', [
        o('x = −10', 'x = −10', 'Khi nhân hai vế với 6, số 1 cũng phải được nhân với 6.', 'When both sides are multiplied by 6, the 1 must be multiplied by 6 too.'),   // lỗi: 4x + 1 = 3x − 9
        o('x = −9', 'x = −9', 'Con xem lại vế phải sau khi khử mẫu. Số 3 phải nhân với cả x và −3.', 'Check the right side after clearing the denominators. The 3 multiplies both x and −3.'),   // lỗi: 4x + 6 = 3x − 3
        o('x = −3', 'x = −3', 'Con xem lại dấu của số 6 khi chuyển nó sang vế phải.', 'Check the sign of the 6 when it moves to the right side.'),   // lỗi: 4x − 3x = −9 + 6
        o('x = −15', 'x = −15', 'Nhân hai vế với 6 được 4x + 6 = 3x − 9, rồi chuyển vế.', 'Multiplying both sides by 6 gives 4x + 6 = 3x − 9; then move the terms.', true)
      ], 'Nhân hai vế với 6: 4x + 6 = 3(x − 3) = 3x − 9. Chuyển vế: 4x − 3x = −9 − 6, nên x = −15. Thử lại, hai vế cùng bằng −9.', 'Multiply both sides by 6: 4x + 6 = 3(x − 3) = 3x − 9. Move the terms: 4x − 3x = −9 − 6, so x = −15. Check: both sides equal −9.'),
      // q04 · tìm lỗi · đúng: 3x + 6 = 5x ⇒ x = 3.
      q('q04', 'find-error', LE, 'Hoa giải 3(x + 2) = 5x như sau: 3x + 2 = 5x; 2 = 5x − 3x; 2 = 2x; x = 1. Hoa sai ở đâu?', 'Hoa solves 3(x + 2) = 5x like this: 3x + 2 = 5x; 2 = 5x − 3x; 2 = 2x; x = 1. Where is the mistake?', [
        o('Chuyển 3x sang phải mà quên đổi dấu', 'The sign of 3x was not changed when moved', 'Hoa đã đổi 3x thành −3x, bước này đúng. Con xem lại bước bỏ ngoặc.', 'Hoa did change 3x into −3x, so this step is right. Look at the step that removes the brackets.'),   // lỗi: không kiểm lại dấu khi chuyển vế
        o('Quên nhân 3 với số 2 ở trong ngoặc', 'The 2 inside was not multiplied by 3', '3(x + 2) phải bằng 3x + 6.', '3(x + 2) must equal 3x + 6.', true),
        o('Phải chuyển 5x sang trái mới đúng', '5x should be moved to the left instead', 'Để x ở vế nào cũng được, miễn là đổi dấu khi chuyển. Con xem lại bước bỏ ngoặc.', 'The x terms may go on either side, as long as signs change. Look at the step that removes the brackets.'),   // lỗi: tưởng x phải ở vế trái
        o('Từ 2 = 2x phải suy ra x = 0', '2 = 2x should lead to x = 0', 'Chia hai vế của 2 = 2x cho 2 thì được 1 = x, bước này đúng. Con xem lại bước bỏ ngoặc.', 'Dividing both sides of 2 = 2x by 2 gives 1 = x, so this step is right. Look at the step that removes the brackets.')   // lỗi: lấy 2 − 2 thay vì 2 : 2
      ], '3(x + 2) = 3x + 6. Vậy 3x + 6 = 5x, 6 = 2x, x = 3. Thử lại, hai vế cùng bằng 15.', '3(x + 2) = 3x + 6. So 3x + 6 = 5x, 6 = 2x and x = 3. Check: both sides equal 15.'),
      // q05 · vận dụng · 26 − 0,6x = 17 ⇒ x = 15 (trăm mét) = 1 500 m.
      q('q05', 'real-world', LE, 'Giả sử cứ lên cao 100 m thì nhiệt độ giảm 0,6 °C. Ở chân núi là 26 °C, chỗ đoàn leo núi dừng chân là 17 °C. Chỗ đó cao hơn chân núi bao nhiêu mét?', 'Suppose the temperature drops 0.6 °C for every 100 m you climb. It is 26 °C at the foot of a mountain and 17 °C where the climbers stop. How many metres above the foot is that place?', [
        o('1 500 m', '1 500 m', 'Nhiệt độ giảm 9 °C, bằng 15 lần 0,6 °C, nên đoàn đã lên 15 lần 100 m.', 'The temperature dropped 9 °C, which is 15 times 0.6 °C, so they climbed 15 times 100 m.', true),
        o('15 m', '15 m', 'Con xem lại ẩn được tính bằng gì. Nghiệm này là số lần lên thêm 100 m, chưa phải số mét.', 'Check what the unknown counts. This is the number of 100 m steps, not metres.'),   // lỗi: quên đổi từ trăm mét
        o('540 m', '540 m', 'Số này ứng với 9 nhân 0,6. Con cần tìm xem 0,6 °C phải lấy bao nhiêu lần thì được 9 °C.', 'This matches 9 times 0.6. You need how many times 0.6 °C goes into 9 °C.'),   // lỗi: 9 · 0,6 · 100
        o('900 m', '900 m', 'Số này đúng khi mỗi 100 m giảm 1 °C. Con đọc lại mức giảm trong đề.', 'This would be right if it dropped 1 °C every 100 m. Read the rate in the question again.')   // lỗi: bỏ qua 0,6
      ], 'Gọi x là số trăm mét đã lên cao. Ta có 26 − 0,6x = 17, 0,6x = 9, x = 15. Vậy chỗ đó cao hơn chân núi 15 · 100 = 1 500 (m).', 'Let x be the number of hundreds of metres climbed. Then 26 − 0.6x = 17, 0.6x = 9, x = 15. So the place is 15 · 100 = 1 500 m above the foot.')
    ] },
    { title: { vi: 'Phần 2 · Giải bài toán bằng cách lập phương trình (Bài 26)', en: 'Part 2 · Solving problems with equations (Lesson 26)' }, items: [
      // q06 · thông hiểu · 12 − x xe, mỗi xe 16 khách.
      q('q06', 'connect', WP, 'Giả sử một đoàn khách thuê 12 xe, gồm x xe chở 7 khách, còn lại là xe chở 16 khách. Xe nào cũng đủ khách. Dấu ? trong bảng là biểu thức nào?', 'Suppose a tour group hires 12 vans: x vans carry 7 people each and the rest carry 16 each. Every van is full. Which expression replaces the ? in the table?', [
        o('16x', '16x', 'x là số xe chở 7 khách. Con điền ô trống bên cạnh trước, xem có bao nhiêu xe chở 16 khách.', 'x counts the 7-person vans. First fill in the blank cell: how many 16-person vans are there?'),   // lỗi: dùng x cho cả hai loại xe
        o('16 · 12 − x', '16 · 12 − x', 'Số 16 phải nhân với cả số xe, mà số xe là một hiệu. Con xem có thiếu dấu ngoặc không.', 'The 16 multiplies the whole number of vans, which is a difference. Are brackets missing?'),   // lỗi: thiếu ngoặc
        o('16(12 − x)', '16(12 − x)', 'Có 12 − x xe chở 16 khách, mỗi xe 16 người.', 'There are 12 − x of the larger vans, with 16 people in each.', true),
        o('16(x − 12)', '16(x − 12)', 'x không vượt quá 12 nên x − 12 không thể là số xe. Con xem lại phép trừ.', 'x is at most 12, so x − 12 cannot be a number of vans. Check the subtraction.')   // lỗi: trừ ngược
      ], 'Tổng cộng 12 xe, có x xe chở 7 khách nên có 12 − x xe chở 16 khách. Số khách đi loại xe này là 16(12 − x).', 'There are 12 vans in all and x of them carry 7 people, so 12 − x carry 16. They take 16(12 − x) people.',
        figCars),
      // q07 · thông hiểu · x > 40 − x và 40 − x ≥ 1 ⇒ 20 < x < 40, x nguyên.
      q('q07', 'explain', WP, 'Chia 40 bạn thành hai nhóm, nhóm nào cũng có người, nhóm I đông hơn nhóm II. Gọi x là số bạn của nhóm I. Điều kiện nào của x là đầy đủ?', 'Forty children split into two groups. Neither group is empty, and group I is bigger than group II. Let x be the number of children in group I. Which condition on x is complete?', [
        o('x nguyên, 0 < x < 40', 'x whole, 0 < x < 40', 'Điều kiện này chưa dùng tới chuyện nhóm I đông hơn. Con thử x = 5 xem có hợp với đề không.', 'This does not use the fact that group I is bigger. Try x = 5: does it fit the question?'),   // lỗi: bỏ sót dữ kiện "đông hơn"
        o('x nguyên, 20 < x < 40', 'x whole, 20 < x < 40', 'Nhóm I có hơn một nửa số bạn, và nhóm II còn ít nhất một bạn.', 'Group I has more than half the children, and group II has at least one.', true),
        o('x nguyên, 0 < x < 20', 'x whole, 0 < x < 20', 'Con xem lại x là số bạn của nhóm nào. Nhóm đó đông hơn hay ít hơn một nửa?', 'Check which group x counts. Is that group more or less than half?'),   // lỗi: nhầm sang nhóm II
        o('x nguyên, x > 20', 'x whole, x > 20', 'Con thử x = 50 xem có được không. Cả hai nhóm chỉ có 40 bạn.', 'Try x = 50: is it possible? There are only 40 children in both groups.')   // lỗi: quên chặn trên
      ], 'Nhóm II có 40 − x bạn. Nhóm I đông hơn nên x > 40 − x, tức là x > 20. Nhóm II có người nên x < 40. Số bạn phải là số nguyên.', 'Group II has 40 − x children. Group I is bigger, so x > 40 − x, that is x > 20. Group II is not empty, so x < 40. A number of children must be whole.'),
      // q08 · thông hiểu · 40x + 10 = 45(x − 1) (x = 11, 450 người).
      q('q08', 'real-world', WP, 'Giả sử một đoàn có sẵn x chiếc xe. Nếu mỗi xe chở 40 người thì còn 10 người chưa có chỗ. Nếu mỗi xe chở 45 người thì vừa hết người và thừa ra đúng một xe. Phương trình nào đúng?', 'Suppose a group has x buses. With 40 people per bus, 10 people have no seat. With 45 people per bus, everyone fits exactly and one bus is left over. Which equation is right?', [
        o('40x − 10 = 45(x − 1)', '40x − 10 = 45(x − 1)', 'Khi mỗi xe chở 40 người, số người của đoàn nhiều hơn hay ít hơn 40x?', 'With 40 people per bus, is the whole group more or less than 40x?'),   // lỗi: trừ 10 thay vì cộng
        o('40x + 10 = 45x − 1', '40x + 10 = 45x − 1', 'Thừa một xe, chứ không phải thừa một người. Con viết số xe thật sự dùng rồi mới nhân với 45.', 'One bus is left over, not one person. Write the number of buses used, then multiply by 45.'),   // lỗi: thiếu ngoặc, bớt một người
        o('40x + 10 = 45(x + 1)', '40x + 10 = 45(x + 1)', 'Con xem lại khi chở 45 người mỗi xe thì cần nhiều xe hơn hay ít xe hơn.', 'With 45 people per bus, are more buses needed or fewer?'),   // lỗi: thừa xe lại cộng 1
        o('40x + 10 = 45(x − 1)', '40x + 10 = 45(x − 1)', 'Cả hai vế đều là số người của đoàn, tính theo hai cách xếp xe.', 'Both sides count the people in the group, worked out in two ways.', true)
      ], 'Cách thứ nhất, đoàn có 40x + 10 người. Cách thứ hai chỉ dùng x − 1 xe nên đoàn có 45(x − 1) người. Số người không đổi nên 40x + 10 = 45(x − 1).', 'The first way, the group has 40x + 10 people. The second way uses only x − 1 buses, so it has 45(x − 1) people. The number is the same: 40x + 10 = 45(x − 1).'),
      // q09 · vận dụng · 0,88x = 440 ⇒ x = 500.
      q('q09', 'compute', WP, 'Giả sử sau khi giảm giá 12%, một đôi giày còn 440 nghìn đồng. Giá ban đầu của đôi giày là bao nhiêu?', 'Suppose a pair of shoes costs 440 thousand dong after a 12% discount. What was the original price?', [
        o('500 nghìn đồng', '500 thousand dong', 'Giá mới bằng 88% giá ban đầu, nên lấy 440 chia cho 0,88.', 'The new price is 88% of the original, so divide 440 by 0.88.', true),
        o('492,8 nghìn đồng', '492.8 thousand dong', 'Số này là 440 cộng thêm 12% của 440. Nhưng 12% được giảm tính trên giá ban đầu, chưa phải trên 440.', 'This is 440 plus 12% of 440. But the 12% discount is taken from the original price, not from 440.'),   // lỗi: lấy 12% của giá mới
        o('387,2 nghìn đồng', '387.2 thousand dong', 'Số này nhỏ hơn cả giá đã giảm. Con xem giá ban đầu phải lớn hơn hay nhỏ hơn 440 nghìn.', 'This is even lower than the sale price. Should the original be more or less than 440 thousand?'),   // lỗi: giảm thêm lần nữa
        o('452 nghìn đồng', '452 thousand dong', 'Giảm 12% khác với giảm 12 nghìn đồng. Con gọi giá ban đầu là x rồi viết 12% của x.', 'A 12% discount is not 12 thousand dong. Let the original price be x and write 12% of x.')   // lỗi: coi 12% là 12 nghìn
      ], 'Gọi giá ban đầu là x (nghìn đồng), x > 0. Ta có x − 0,12x = 440, 0,88x = 440, x = 500. Giá ban đầu là 500 nghìn đồng.', 'Let the original price be x (thousand dong), x > 0. Then x − 0.12x = 440, 0.88x = 440, x = 500. The original price was 500 thousand dong.'),
      // q10 · kiểm điều kiện · 40 + x = 5(12 + x) ⇒ x = −5 < 0: loại.
      q('q10', 'explain', WP, 'Năm nay bố 40 tuổi, con 12 tuổi. Để biết sau mấy năm nữa tuổi bố gấp 5 lần tuổi con, Nga gọi số năm đó là x (x ≥ 0), lập phương trình 40 + x = 5(12 + x) và giải đúng được x = −5. Nga nên kết luận thế nào?', 'A father is 40 and his child is 12. To find in how many years the father will be 5 times as old as the child, Nga lets that number be x (x ≥ 0), writes 40 + x = 5(12 + x), and correctly gets x = −5. What should Nga conclude?', [
        o('Sau 5 năm nữa, chỉ cần bỏ dấu trừ', 'In 5 years; just drop the minus sign', 'Con thử tính tuổi hai bố con sau 5 năm nữa. Tuổi bố có gấp 5 lần tuổi con không?', 'Work out both ages 5 years from now. Is the father 5 times as old?'),   // lỗi: bỏ dấu trừ của nghiệm
        o('Nga giải sai, vì nghiệm phải là số dương', 'Nga made a slip, as roots must be positive', 'Con thay x = −5 vào hai vế xem có bằng nhau không. Phương trình được phép có nghiệm âm.', 'Put x = −5 into both sides: are they equal? An equation may have a negative root.'),   // lỗi: tưởng phương trình không có nghiệm âm
        o('Từ nay về sau không có năm nào như vậy', 'It will not happen in any year from now on', 'x = −5 trái với điều kiện x ≥ 0 nên phải loại.', 'x = −5 does not satisfy x ≥ 0, so it is rejected.', true),
        o('Phải đổi điều kiện thành x < 0 rồi nhận', 'Change the condition to x < 0 and accept it', 'Câu hỏi là "sau mấy năm nữa", nên điều kiện phải theo đề, không sửa cho khớp với nghiệm.', 'The question asks about years to come. The condition follows the question; it is not changed to fit the root.')   // lỗi: sửa điều kiện cho khớp nghiệm
      ], 'Nghiệm x = −5 không thoả mãn x ≥ 0 nên bị loại. Tuổi bố gấp 5 lần tuổi con cách đây 5 năm (35 và 7 tuổi), còn sau này thì không.', 'The root x = −5 does not satisfy x ≥ 0, so it is rejected. The father was 5 times as old 5 years ago (35 and 7), but it will not happen again.')
    ] },
    { title: { vi: 'Phần 3 · Hàm số và đồ thị (Bài 27)', en: 'Part 3 · Functions and graphs (Lesson 27)' }, items: [
      // q11 · nhận biết · mỗi x đúng một y: chu vi = 4x.
      q('q11', 'explain', FG, 'Trong trường hợp nào thì y là hàm số của x?', 'In which case is y a function of x?', [
        o('x là chu vi hình chữ nhật, y là chiều dài', 'x: perimeter of a rectangle, y: its length', 'Hai hình chữ nhật 5 × 1 và 4 × 2 có cùng chu vi. Con xem chiều dài của chúng có bằng nhau không.', 'A 5 × 1 and a 4 × 2 rectangle have the same perimeter. Are their lengths the same?'),   // lỗi: thấy có liên quan là hàm số
        o('x là cạnh hình vuông, y là chu vi của nó', 'x: side of a square, y: its perimeter', 'Biết cạnh hình vuông thì tìm được đúng một chu vi, y = 4x.', 'Each side length gives exactly one perimeter, y = 4x.', true),
        o('x là tháng sinh, y là tên bạn sinh tháng đó', 'x: birth month, y: name of a child born then', 'Một tháng có thể có hai bạn cùng sinh. Khi đó một giá trị của x cho mấy giá trị của y?', 'Two children may be born in the same month. Then how many values of y go with one x?'),   // lỗi: không để ý một x có nhiều y
        o('x là số dương, y là số có bình phương bằng x', 'x: a positive number, y: a number whose square is x', 'Con thử x = 9. Số nào có bình phương bằng 9? Con nhớ xét cả số âm.', 'Try x = 9. Which numbers have the square 9? Remember negative numbers.')   // lỗi: quên số âm
      ], 'y là hàm số của x khi mỗi giá trị của x cho đúng một giá trị của y. Cạnh hình vuông là x thì chu vi chỉ có thể là 4x.', 'y is a function of x when each value of x gives exactly one value of y. A square of side x can only have perimeter 4x.'),
      // q12 · thông hiểu · f(−2) = 2 · 4 + 6 = 14.
      q('q12', 'compute', FG, 'Cho hàm số f(x) = 2x² − 3x. Giá trị f(−2) bằng bao nhiêu?', 'Let f(x) = 2x² − 3x. What is f(−2)?', [
        o('2', '2', 'Phần 2x² tính đúng rồi. Con xem lại dấu của −3x khi x là số âm.', 'The 2x² part is right. Check the sign of −3x when x is negative.'),   // lỗi: 8 − 6
        o('−2', '−2', 'Con xem lại bình phương của −2. Nó có thể là số âm không?', 'Check the square of −2. Can it be negative?'),   // lỗi: −8 + 6
        o('22', '22', 'Trong 2x², chỉ có x được bình phương. Con tính luỹ thừa trước rồi mới nhân với 2.', 'In 2x² only x is squared. Do the power first, then multiply by 2.'),   // lỗi: (2 · (−2))² + 6
        o('14', '14', 'f(−2) = 2 · 4 − 3 · (−2) = 8 + 6.', 'f(−2) = 2 · 4 − 3 · (−2) = 8 + 6.', true)
      ], 'f(−2) = 2 · (−2)² − 3 · (−2) = 2 · 4 + 6 = 14.', 'f(−2) = 2 · (−2)² − 3 · (−2) = 2 · 4 + 6 = 14.'),
      // q13 · nhận biết · T(−4; 2).
      q('q13', 'real-world', FG, 'Sơ đồ sân trường vẽ trên mặt phẳng toạ độ, cổng trường ở gốc O, thư viện ở điểm T. Toạ độ của T là gì?', 'A school map is drawn on a coordinate plane with the gate at the origin O and the library at point T. What are the coordinates of T?', [
        o('(−4; 2)', '(−4, 2)', 'Từ T kẻ thẳng xuống trục Ox gặp số −4, kẻ ngang sang trục Oy gặp số 2.', 'Straight down from T you meet −4 on the x-axis; straight across you meet 2 on the y-axis.', true),
        o('(2; −4)', '(2, −4)', 'Hai số đúng rồi nhưng con xem lại thứ tự. Số nào viết trước, hoành độ hay tung độ?', 'The numbers are right, but check the order. Which comes first, the x- or the y-coordinate?'),   // lỗi: đảo hoành độ và tung độ
        o('(4; 2)', '(4, 2)', 'T nằm bên trái trục Oy. Con xem hoành độ của các điểm ở phía đó mang dấu gì.', 'T is to the left of the y-axis. What sign do x-coordinates have on that side?'),   // lỗi: quên dấu âm
        o('(−4; −2)', '(−4, −2)', 'T nằm phía trên trục Ox. Con xem tung độ của các điểm ở phía đó mang dấu gì.', 'T is above the x-axis. What sign do y-coordinates have on that side?')   // lỗi: đổi dấu cả tung độ
      ], 'Toạ độ viết theo thứ tự (hoành độ; tung độ). T có hoành độ −4 và tung độ 2 nên T(−4; 2).', 'Coordinates are written as (x, y). T has x-coordinate −4 and y-coordinate 2, so T(−4, 2).',
        figMap),
      // q14 · đọc đồ thị · 60% tại t = 1,5; 3,6; 6.
      q('q14', 'real-world', FG, 'Giả sử đồ thị ghi lượng pin của một chiếc điện thoại trong 7 giờ. Có bao nhiêu thời điểm pin còn đúng 60%?', 'Suppose the graph shows a phone’s battery level over 7 hours. At how many moments is the battery at exactly 60%?', [
        o('1 thời điểm', '1 moment', 'Con đặt thước nằm ngang ở mức 60 rồi dò hết đồ thị, đừng dừng ở chỗ gặp đầu tiên.', 'Lay a ruler across at 60 and follow the whole graph. Do not stop at the first meeting point.'),   // lỗi: dừng ở lần đầu
        o('2 thời điểm', '2 moments', 'Con dò cả đoạn đang sạc lẫn những đoạn đang dùng. Còn đoạn nào cắt mức 60 nữa không?', 'Check the charging part as well as the parts in use. Does any other part cross the 60 level?'),   // lỗi: bỏ sót đoạn đi lên
        o('3 thời điểm', '3 moments', 'Đường ngang ở mức 60 cắt cả ba đoạn của đồ thị, mỗi đoạn một lần.', 'The horizontal line at 60 crosses all three parts of the graph, once each.', true),
        o('4 thời điểm', '4 moments', 'Bốn chấm tròn là chỗ đồ thị đổi hướng hoặc ở hai đầu. Con tìm chỗ đồ thị ở mức 60.', 'The four dots are the ends and the turning points. Look for where the graph is at the 60 level.')   // lỗi: đếm số chấm trên đồ thị
      ], 'Pin giảm từ 90% xuống 30%, tăng từ 30% lên 80%, rồi giảm từ 80% xuống 50%. Lần nào cũng đi qua mức 60%, nên có 3 thời điểm.', 'The level falls from 90% to 30%, rises from 30% to 80%, then falls from 80% to 50%. It passes 60% each time, so there are 3 moments.',
        figBattery)
    ] },
    { title: { vi: 'Phần 4 · Hàm số bậc nhất và hệ số góc (Bài 28–29)', en: 'Part 4 · Linear functions and slope (Lessons 28–29)' }, items: [
      // q15 · thông hiểu · 7 − 3x: hiệu không đổi và khác 0.
      q('q15', 'connect', LF, 'Khi x lần lượt bằng 0; 1; 2; 3 thì y lần lượt bằng bốn số dưới đây. Dãy số nào có thể là của một hàm số bậc nhất?', 'When x is 0, 1, 2, 3 in turn, y takes the four values below. Which list can come from a linear function?', [
        o('1; 2; 4; 8', '1, 2, 4, 8', 'Con tính xem mỗi khi x thêm 1 thì y thêm bao nhiêu. Các số thêm vào có bằng nhau không?', 'Work out how much y goes up each time x goes up by 1. Are the steps equal?'),   // lỗi: nhầm gấp đôi đều với tăng đều
        o('7; 4; 1; −2', '7, 4, 1, −2', 'Mỗi khi x thêm 1 thì y giảm đúng 3 đơn vị, nên y = −3x + 7.', 'Each time x goes up by 1, y goes down by exactly 3, so y = −3x + 7.', true),
        o('0; 1; 4; 9', '0, 1, 4, 9', 'Đây là các bình phương 0², 1², 2², 3². Con xem mỗi bước y có tăng đều không.', 'These are the squares 0², 1², 2², 3². Does y grow by equal steps?'),   // lỗi: nhầm y = x² là bậc nhất
        o('5; 5; 5; 5', '5, 5, 5, 5', 'Ở đây y không đổi, tức là số nhân với x bằng 0. Con nhớ lại điều kiện của hệ số a.', 'Here y never changes, so x is multiplied by 0. Remember the condition on the coefficient a.')   // lỗi: quên điều kiện a ≠ 0
      ], 'Với y = ax + b, mỗi khi x thêm 1 thì y thay đổi đúng a đơn vị, a ≠ 0. Dãy 7; 4; 1; −2 giảm đều 3 đơn vị, ứng với y = −3x + 7.', 'For y = ax + b, y changes by exactly a each time x goes up by 1, with a ≠ 0. The list 7, 4, 1, −2 falls by 3 each time, which gives y = −3x + 7.'),
      // q16 · thông hiểu · 3x + 12 = 0 ⇒ x = −4.
      q('q16', 'compute', LF, 'Đồ thị của hàm số y = 3x + 12 cắt trục Ox tại điểm nào?', 'At which point does the graph of y = 3x + 12 cross the x-axis?', [
        o('(−4; 0)', '(−4, 0)', 'Trên trục Ox thì y = 0, giải 3x + 12 = 0 được x = −4.', 'On the x-axis y = 0, and 3x + 12 = 0 gives x = −4.', true),
        o('(4; 0)', '(4, 0)', 'Con thay x = 4 vào công thức xem y có bằng 0 không, rồi xem lại dấu khi chuyển vế.', 'Put x = 4 into the formula: is y equal to 0? Then check the sign when you move a term.'),   // lỗi: chuyển vế không đổi dấu
        o('(0; 12)', '(0, 12)', 'Điểm này có thuộc đồ thị, nhưng nó nằm trên trục Oy. Con xem điểm trên trục Ox thì số nào bằng 0.', 'This point is on the graph, but it lies on the y-axis. On the x-axis, which coordinate is 0?'),   // lỗi: nhầm sang giao với trục Oy
        o('(0; −4)', '(0, −4)', 'Con giải ra số đúng rồi. Số ấy là hoành độ hay tung độ, và phải viết ở vị trí nào?', 'You have the right number. Is it the x- or the y-coordinate, and where should it be written?')   // lỗi: viết ngược toạ độ
      ], 'Điểm trên trục Ox có tung độ bằng 0. Giải 3x + 12 = 0 được x = −4, nên giao điểm là (−4; 0).', 'A point on the x-axis has y-coordinate 0. Solving 3x + 12 = 0 gives x = −4, so the point is (−4, 0).'),
      // q17 · vận dụng · A: 300 + 20 · 12 = 540; B: 50 · 12 = 600.
      q('q17', 'real-world', LF, 'Giả sử phòng tập có hai gói. Gói A trả 300 nghìn đồng phí thành viên, sau đó 20 nghìn đồng mỗi buổi. Gói B không có phí thành viên, 50 nghìn đồng mỗi buổi. Mai định tập 12 buổi thì nên chọn gói nào?', 'Suppose a gym has two plans. Plan A costs 300 thousand dong to join, then 20 thousand per visit. Plan B has no joining fee and costs 50 thousand per visit. Mai plans 12 visits. Which plan should she choose?', [
        o('Gói B, rẻ hơn 270 nghìn đồng', 'Plan B, 270 thousand cheaper', 'So sánh này mới tính cho một buổi. Con thay x = 12 vào công thức của từng gói.', 'This compares the plans for just one visit. Put x = 12 into the formula for each plan.'),   // lỗi: chỉ tính 1 buổi: 320 − 50
        o('Gói B, rẻ hơn 60 nghìn đồng', 'Plan B, 60 thousand cheaper', 'Con số chênh lệch đúng rồi. Con xem lại gói nào có tổng tiền nhỏ hơn.', 'The difference is right. Check again which plan has the smaller total.'),   // lỗi: kết luận ngược
        o('Gói A, rẻ hơn 360 nghìn đồng', 'Plan A, 360 thousand cheaper', 'Con xem lại tổng tiền của gói A, đã có phí thành viên trong đó chưa?', 'Check the total for plan A. Is the joining fee included?'),   // lỗi: quên 300 nghìn
        o('Gói A, rẻ hơn 60 nghìn đồng', 'Plan A, 60 thousand cheaper', 'Với 12 buổi, gói A hết 540 nghìn đồng, gói B hết 600 nghìn đồng.', 'For 12 visits, plan A costs 540 thousand and plan B costs 600 thousand.', true)
      ], 'Tập x buổi, gói A hết 20x + 300, gói B hết 50x (nghìn đồng). Với x = 12, gói A hết 540, gói B hết 600, nên gói A rẻ hơn 60 nghìn đồng.', 'For x visits, plan A costs 20x + 300 and plan B costs 50x (thousand dong). At x = 12, A costs 540 and B costs 600, so A is 60 thousand cheaper.'),
      // q18 · thiếu dữ kiện · b = 3, cần thêm một điểm để tìm a.
      q('q18', 'what-if', LF, 'Đồ thị của một hàm số bậc nhất cắt trục Oy tại điểm có tung độ 3. Cần biết thêm điều gì thì viết được công thức của hàm số?', 'The graph of a linear function crosses the y-axis where y = 3. What else must you know to write the formula of the function?', [
        o('Không cần gì thêm, công thức là y = 3', 'Nothing more, the formula is y = 3', 'y = 3 không phải hàm số bậc nhất. Con xem trong y = ax + b, đã biết hệ số nào và chưa biết hệ số nào.', 'y = 3 is not a linear function. In y = ax + b, which coefficient is known and which is not?'),   // lỗi: coi b là cả công thức
        o('Một điểm khác mà đồ thị đi qua', 'One other point on the graph', 'Đã biết b = 3, thay toạ độ điểm thứ hai vào y = ax + 3 là tìm được a.', 'We know b = 3; putting the second point into y = ax + 3 gives a.', true),
        o('Đồ thị của nó là một đường thẳng', 'That its graph is a straight line', 'Hàm số bậc nhất nào cũng có đồ thị là đường thẳng, nên điều này chưa cho biết gì mới.', 'Every linear function has a straight line as its graph, so this tells you nothing new.'),   // lỗi: coi tính chất chung là dữ kiện
        o('Giá trị của hàm số khi x bằng 0', 'The value of the function at x = 0', 'Đồ thị cắt trục Oy đúng lúc x = 0, nên con đã biết giá trị này rồi. Con cần tìm hệ số còn lại.', 'The graph crosses the y-axis exactly at x = 0, so you already know this. You need the other coefficient.')   // lỗi: không nhận ra dữ kiện trùng
      ], 'Từ tung độ 3 biết b = 3, còn a chưa biết: y = x + 3 hay y = 2x + 3 đều hợp. Thêm một điểm nữa thì tìm được a, vì hai điểm phân biệt xác định một đường thẳng.', 'The y-value 3 gives b = 3, but a is unknown: y = x + 3 and y = 2x + 3 both fit. One more point gives a, since two different points fix a line.'),
      // q19 · vận dụng · a = (1 + 1)/(−1 + 4) = 2/3; x = 5: y = 1 + 6 · 2/3 = 5.
      q('q19', 'compute', SL, 'Đường thẳng d đi qua hai điểm A và B như hình. Kéo dài d sang phải thì d đi qua điểm nào?', 'Line d passes through the points A and B shown. If d is extended to the right, which point does it pass through?', [
        o('(5; 10)', '(5, 10)', 'Con xem lại hệ số góc. Phần thay đổi theo chiều dọc phải chia cho phần thay đổi theo chiều ngang.', 'Check the slope. Divide the change up by the change across.'),   // lỗi: lấy a = 3/2
        o('(5; 7)', '(5, 7)', 'Con đếm lại từ A đến B, đi ngang mấy ô thì lên mấy ô. Hai số ấy có bằng nhau không?', 'Count again from A to B: how many squares across and how many up? Are they the same?'),   // lỗi: coi đi ngang bao nhiêu lên bấy nhiêu
        o('(5; 5)', '(5, 5)', 'Cứ sang phải 3 ô thì lên 2 ô. Từ B sang phải 6 ô thì lên 4 ô.', 'Every 3 squares right goes 2 up. From B, 6 right goes 4 up.', true),
        o('(5; −3)', '(5, −3)', 'Đường thẳng d đi lên từ trái sang phải. Con xem tung độ phải tăng hay giảm.', 'Line d rises from left to right. Should the y-coordinate go up or down?')   // lỗi: lấy a = −2/3
      ], 'Từ A(−4; −1) đến B(−1; 1), hoành độ tăng 3, tung độ tăng 2, nên a = 2/3. Từ B đến x = 5, hoành độ tăng 6 nên tung độ tăng 6 · 2/3 = 4, tới điểm (5; 5).', 'From A(−4, −1) to B(−1, 1), x goes up 3 and y goes up 2, so a = 2/3. From B to x = 5, x goes up 6, so y goes up 6 · 2/3 = 4, reaching (5, 5).',
        figLine),
      // q20 · vận dụng · m + 4 = −3, b = b' = 1.
      q('q20', 'what-if', SL, 'Cho hai đường thẳng y = (m + 4)x + 1 và y = −3x + 1. Khi m = −7 thì hai đường thẳng này thế nào với nhau?', 'Consider the lines y = (m + 4)x + 1 and y = −3x + 1. When m = −7, how do the two lines lie?', [
        o('Trùng nhau', 'They coincide', 'Khi đó hai đường có cùng hệ số góc −3 và cùng tung độ gốc 1.', 'Then both have slope −3 and both meet the y-axis at 1.', true),
        o('Song song với nhau', 'They are parallel', 'Hệ số góc bằng nhau thì đúng rồi. Con so tiếp hệ số b của hai đường.', 'The slopes are indeed equal. Now compare the values of b.'),   // lỗi: chỉ so hệ số góc
        o('Chỉ cắt nhau tại điểm (0; 1)', 'They cross only at (0, 1)', 'Cả hai đường đều đi qua (0; 1). Con so hệ số góc xem chúng còn chung điểm nào khác không.', 'Both lines do pass through (0, 1). Compare the slopes: do they share other points too?'),   // lỗi: chỉ so tung độ gốc
        o('Chỉ cắt nhau tại điểm (1; 0)', 'They cross only at (1, 0)', 'Con thay x = 1 vào y = −3x + 1 xem có được 0 không. Số 1 trong công thức cho biết đường thẳng cắt trục nào?', 'Put x = 1 into y = −3x + 1: do you get 0? Which axis does the 1 in the formula refer to?')   // lỗi: hiểu b là chỗ cắt trục Ox
      ], 'Với m = −7 thì m + 4 = −3, hai công thức giống hệt nhau. Hệ số góc bằng nhau và b bằng nhau nên hai đường thẳng trùng nhau.', 'With m = −7, m + 4 = −3 and the two formulas are the same. Equal slopes and equal b mean the lines coincide.'),
      // q21 · vận dụng · 6 = −4 · (−1) + b ⇒ b = 2.
      q('q21', 'compute', SL, 'Đường thẳng đi qua điểm M(−1; 6) và song song với đường thẳng y = −4x + 3 là đường nào?', 'Which line passes through M(−1, 6) and is parallel to the line y = −4x + 3?', [
        o('y = −4x + 6', 'y = −4x + 6', 'Con thử thay x = −1 vào xem có được 6 không. Tung độ của M chưa phải là hệ số b.', 'Put x = −1 in: do you get 6? The y-coordinate of M is not the same as b.'),   // lỗi: lấy tung độ của M làm b
        o('y = −4x + 10', 'y = −4x + 10', 'Con xem lại tích −4 · (−1) mang dấu gì khi tìm b.', 'Check the sign of −4 · (−1) when you find b.'),   // lỗi: −4 · (−1) = −4
        o('y = 4x + 10', 'y = 4x + 10', 'Đường này đi qua M, nhưng con so hệ số góc của nó với đường đã cho.', 'This line does pass through M, but compare its slope with the given line.'),   // lỗi: bỏ dấu của hệ số góc
        o('y = −4x + 2', 'y = −4x + 2', 'Song song nên a = −4. Thay M vào được 6 = 4 + b.', 'Parallel means a = −4. Putting M in gives 6 = 4 + b.', true)
      ], 'Đường cần tìm có dạng y = −4x + b, b ≠ 3. Nó đi qua M(−1; 6) nên 6 = −4 · (−1) + b, suy ra b = 2. Vậy đó là y = −4x + 2.', 'The line has the form y = −4x + b with b ≠ 3. It passes through M(−1, 6), so 6 = −4 · (−1) + b, which gives b = 2. So it is y = −4x + 2.'),
      // q22 · đời sống · cây A: 3 cm/tuần, cây B: 5 cm/tuần.
      q('q22', 'real-world', SL, 'Giả sử sau x tuần, cây A cao y = 3x + 20 (cm), cây B cao y = 5x + 12 (cm). Câu nào đúng?', 'Suppose after x weeks plant A is y = 3x + 20 (cm) tall and plant B is y = 5x + 12 (cm) tall. Which sentence is right?', [
        o('Cây A lớn nhanh hơn, vì lúc đầu nó cao hơn', 'A grows faster, because it starts taller', 'Số 20 và số 12 chỉ cho biết chiều cao lúc x = 0. Con xem số nào cho biết mỗi tuần cây cao thêm bao nhiêu.', 'The 20 and the 12 only give the heights at x = 0. Which number tells how much a plant grows each week?'),   // lỗi: lẫn b với hệ số góc
        o('Cây B lớn nhanh hơn, dù lúc đầu nó thấp hơn', 'B grows faster, although it starts shorter', 'Mỗi tuần cây B cao thêm 5 cm, cây A chỉ thêm 3 cm.', 'B grows 5 cm each week, while A grows only 3 cm.', true),
        o('Cây B luôn cao hơn cây A, vì 5 lớn hơn 3', 'B is always taller than A, because 5 is more than 3', 'Con thử tính chiều cao hai cây lúc x = 0. Hệ số góc cho biết lớn nhanh hay chậm, chưa cho biết cây nào cao hơn.', 'Work out both heights at x = 0. The slope tells how fast a plant grows, not which one is taller.'),   // lỗi: coi hệ số góc lớn hơn là luôn cao hơn
        o('Hai cây lớn nhanh như nhau, vì sẽ có lúc cao bằng nhau', 'Both grow equally fast, as they will be equal one day', 'Cao bằng nhau tại một thời điểm khác với lớn nhanh như nhau. Con so hai hệ số góc.', 'Being equally tall at one moment is not the same as growing equally fast. Compare the two slopes.')   // lỗi: lẫn giao điểm với cùng hệ số góc
      ], 'Hệ số góc cho biết mỗi tuần cây cao thêm bao nhiêu: cây A 3 cm, cây B 5 cm. Lúc đầu cây A cao 20 cm, cây B cao 12 cm. Vậy cây B lớn nhanh hơn dù lúc đầu thấp hơn.', 'The slope tells how much a plant grows each week: A 3 cm, B 5 cm. At the start A is 20 cm and B is 12 cm. So B grows faster although it starts shorter.')
    ] }
  ];

  /* ---------- tự luận: lời giải từng bước kèm điểm từng ý ---------- */
  var written = [
    // tl1 · (x + 5)(3x − 7) = 3x² + 45 ⇒ 8x = 80 ⇒ x = 10; vườn 10 m × 30 m
    { id: 'tl1', points: 1.5, review: WP,
      prompt: { vi: '**Bài 1** (1,5 điểm). Giả sử một mảnh vườn hình chữ nhật có chiều dài gấp 3 lần chiều rộng. Nếu tăng chiều rộng thêm 5 m và giảm chiều dài đi 7 m thì diện tích tăng thêm 45 m². Tính chiều rộng và chiều dài của mảnh vườn lúc đầu.',
        en: '**Problem 1** (1.5 points). Suppose a rectangular garden is 3 times as long as it is wide. If the width is increased by 5 m and the length is reduced by 7 m, the area grows by 45 m². Find the original width and length of the garden.' },
      solution: { vi: '• Gọi x (m) là chiều rộng lúc đầu. Chiều dài là 3x (m). Chiều dài giảm được 7 m nên 3x > 7, tức là x > 7/3 (0,25 điểm)\n• Diện tích lúc đầu là x · 3x = 3x² (m²). Lúc sau, chiều rộng là x + 5 (m), chiều dài là 3x − 7 (m) (0,25 điểm)\n• Diện tích tăng 45 m² nên có phương trình (x + 5)(3x − 7) = 3x² + 45 (0,25 điểm)\n• Bỏ ngoặc: 3x² + 8x − 35 = 3x² + 45. Hai vế cùng bớt 3x², được 8x = 80 (0,25 điểm)\n• x = 10, thoả mãn điều kiện x > 7/3 (0,25 điểm)\n• Vậy lúc đầu mảnh vườn rộng 10 m, dài 30 m. Thử lại: 15 · 23 = 345 = 10 · 30 + 45 (0,25 điểm)\n• Tự chấm: đủ sáu ý là **Đúng hết**; lập đúng phương trình nhưng giải sai, hoặc thiếu điều kiện hay thiếu câu trả lời, là **Đúng một phần**; chưa lập được phương trình là **Chưa đúng**.',
        en: '• Let x (m) be the original width. The length is 3x (m). The length can be cut by 7 m, so 3x > 7, that is x > 7/3 (0.25 pts)\n• The original area is x · 3x = 3x² (m²). Afterwards the width is x + 5 (m) and the length is 3x − 7 (m) (0.25 pts)\n• The area grows by 45 m², so the equation is (x + 5)(3x − 7) = 3x² + 45 (0.25 pts)\n• Remove the brackets: 3x² + 8x − 35 = 3x² + 45. Take 3x² from both sides to get 8x = 80 (0.25 pts)\n• x = 10, which satisfies x > 7/3 (0.25 pts)\n• So the garden was 10 m wide and 30 m long. Check: 15 · 23 = 345 = 10 · 30 + 45 (0.25 pts)\n• Mark yourself: all six steps is **All right**; the right equation but a slip in solving, or a missing condition or answer, is **Partly right**; no equation is **Not yet right**.' } },
    // tl2 · a = 2; y = 2x + 4 qua (0; 4), (−2; 0); song song, cắt Ox tại x = 3: y = 2x − 6
    { id: 'tl2', points: 1.5, review: SL,
      prompt: { vi: '**Bài 2** (1,5 điểm). Cho hàm số bậc nhất y = ax + 4 có đồ thị là đường thẳng d đi qua điểm A(−1; 2).\na) Tìm hệ số a.\nb) Vẽ đường thẳng d trên mặt phẳng toạ độ (con vẽ ra giấy).\nc) Tìm hàm số bậc nhất có đồ thị song song với d và cắt trục Ox tại điểm có hoành độ bằng 3.',
        en: '**Problem 2** (1.5 points). The graph of the linear function y = ax + 4 is a line d through the point A(−1, 2).\na) Find the coefficient a.\nb) Draw line d on a coordinate plane (on paper).\nc) Find the linear function whose graph is parallel to d and crosses the x-axis where x = 3.' },
      solution: { vi: '• a) d đi qua A(−1; 2) nên 2 = a · (−1) + 4 (0,25 điểm)\n• Suy ra −a = −2, a = 2. Hàm số là y = 2x + 4 (0,25 điểm)\n• b) Cho x = 0 được y = 4, có điểm P(0; 4). Cho y = 0 được x = −2, có điểm Q(−2; 0) (0,25 điểm)\n• Vẽ hai trục toạ độ, đánh dấu P và Q rồi kẻ đường thẳng PQ. Con kiểm tra: đường vừa vẽ phải đi qua A(−1; 2) (0,25 điểm)\n• c) Đồ thị song song với d nên hàm số có dạng y = 2x + b, với b ≠ 4 (0,25 điểm)\n• Đồ thị đi qua điểm (3; 0) nên 0 = 2 · 3 + b, b = −6, khác 4. Vậy hàm số cần tìm là y = 2x − 6 (0,25 điểm)\n• Tự chấm: đủ cả ba câu là **Đúng hết**; đúng câu a và vẽ được d nhưng sai câu c, là **Đúng một phần**; chưa tìm được a là **Chưa đúng**.',
        en: '• a) d passes through A(−1, 2), so 2 = a · (−1) + 4 (0.25 pts)\n• So −a = −2 and a = 2. The function is y = 2x + 4 (0.25 pts)\n• b) x = 0 gives y = 4, the point P(0, 4). y = 0 gives x = −2, the point Q(−2, 0) (0.25 pts)\n• Draw the axes, mark P and Q, and draw line PQ. Check: your line must pass through A(−1, 2) (0.25 pts)\n• c) The graph is parallel to d, so the function has the form y = 2x + b with b ≠ 4 (0.25 pts)\n• The graph passes through (3, 0), so 0 = 2 · 3 + b and b = −6, which is not 4. The function is y = 2x − 6 (0.25 pts)\n• Mark yourself: all three parts done is **All right**; part a right and d drawn but part c wrong is **Partly right**; a not found is **Not yet right**.' } }
  ];

  KL.mockExams.register({
    id: 'toan8-t2', course: 'toan8', grade: 8, month: 2, minutes: 45,
    title: { vi: 'Thi thử tháng 2 · Toán 8', en: 'February practice test · Grade 8 maths' },
    scope: { vi: 'Chương VII · Phương trình bậc nhất và hàm số bậc nhất (Bài 25–29)', en: 'Chapter VII · Linear equations and linear functions (Lessons 25–29)' },
    intro: [{ vi: 'Trắc nghiệm 7 điểm, tự luận 3 điểm. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'Multiple choice: 7 points. Written problems: 3 points. Do the written ones on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
