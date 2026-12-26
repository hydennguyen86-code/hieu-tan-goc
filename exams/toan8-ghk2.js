/* Ôn giữa học kỳ 2 · Toán 8 (Kết nối tri thức, tập hai): Chương VI · Phân thức đại số, Chương VII · Phương trình bậc nhất và hàm số bậc nhất (Bài 21–29).
 * 20 câu trắc nghiệm (7 điểm) + 3 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 60 phút.
 * Phạm vi và thuật ngữ đối chiếu SGK Toán 8 tập hai và 7 bài m8-fractions-alg … m8-slope; câu chữ, số liệu và hình đều tự soạn.
 * 7 bài có 21 kĩ năng: 20 câu trắc nghiệm hỏi mỗi câu một kĩ năng, kĩ năng còn lại (m8-fo-apply) do bài tự luận 1 kiểm tra.
 * Dòng "lỗi" cạnh mỗi phương án sai ghi lỗi thật ứng với phương án đó; phản hồi chỉ ra chỗ cần xem lại, không đọc đáp số.
 * 8 hình (khung rộng 400, chữ cỡ 20 trở lên): q03, q07, q09, q12, q13, q14, q17, tl3. q03 và q07 chỉ minh hoạ, các hình còn lại đúng tỉ lệ (q09 vẽ với x = 8).
 * tests/exams-toan8-ghk2.test.js tính lại mọi đáp số, mọi phương án sai và đo lại các hình.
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

  /* ---------- q03: cốc nước đường ---------- */
  var figGlass = (function () {
    var s = poly([[150, 78], [250, 78], [238, 200], [162, 200]], 'water', FILL) + line([144, 30], [162, 200], { color: BLUE }) + line([256, 30], [238, 200], { color: BLUE }) + line([162, 200], [238, 200], { color: BLUE });
    s += line([150, 78], [250, 78], { color: BLUE, w: 2 }) + line([270, 170], [232, 176], { color: SOFT, w: 2 }) + line([134, 120], [176, 126], { color: SOFT, w: 2 });
    [[186, 182], [200, 170], [214, 184], [224, 172], [178, 168]].forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#b45309"/>'; });
    s += label([278, 168], '15 g đường', { anchor: 'start', color: '#b45309' }, '15 g sugar') + label([128, 118], 'x g nước', { anchor: 'end', color: BLUE }, 'x g water');
    return fig(220, s, 'Một cốc đựng 15 g đường và x g nước.', 'A glass holding 15 g of sugar and x g of water.');
  })();

  /* ---------- q07: cân thăng bằng, bên trái 4 hộp x và quả cân 90 g, bên phải 1 hộp x và quả cân 600 g ---------- */
  var figScale = (function () {
    var s = '', i;
    function box(x, y) { return poly([[x, y], [x + 34, y], [x + 34, y + 34], [x, y + 34]], 'box', '#fef3c7', '#b45309') + label([x + 17, y + 17], 'x', { italic: true }); }
    function weight(x, y, w, t) { return poly([[x + 8, y], [x + w - 8, y], [x + w, y + 38], [x, y + 38]], 'weight', FILL, BLUE) + label([x + w / 2, y + 21], t); }
    s += line([80, 146], [320, 146], { w: 5, cls: 'beam' }) + poly([[200, 146], [176, 206], [224, 206]], 'stand', SOFT);
    s += line([20, 118], [184, 118], { color: SOFT, w: 4, cls: 'pan' }) + line([216, 118], [380, 118], { color: SOFT, w: 4, cls: 'pan' }) + line([102, 118], [102, 146], { color: SOFT }) + line([298, 118], [298, 146], { color: SOFT });
    for (i = 0; i < 2; i++) s += box(28 + i * 38, 81) + box(28 + i * 38, 43);
    s += weight(108, 78, 68, '90 g') + box(228, 81) + weight(284, 78, 84, '600 g');
    return fig(224, s, 'Chiếc cân đang thăng bằng. Đĩa trái có bốn hộp, mỗi hộp ghi x, và một quả cân 90 g. Đĩa phải có một hộp ghi x và một quả cân 600 g.',
      'A balance in equilibrium. The left pan holds four boxes marked x and a 90 g weight. The right pan holds one box marked x and a 600 g weight.');
  })();

  /* ---------- q09: luống hoa rộng x, dài 2x, lối đi rộng 3 m; vẽ với x = 8, 1 m = 13 đơn vị ---------- */
  var figBed = (function () {
    var k = 13, x = 60, y = 14, W = 22 * k, H = 14 * k, a = 3 * k, s = '';
    s += poly([[x, y], [x + W, y], [x + W, y + H], [x, y + H]], 'path', '#e2e8f0', SOFT) + poly([[x + a, y + a], [x + W - a, y + a], [x + W - a, y + H - a], [x + a, y + H - a]], 'bed', '#dcfce7', '#15803d');
    s += label([x + W / 2, y + H / 2], 'Luống hoa', { color: '#15803d' }, 'Flower bed') + label([x + W / 2, y + H - a - 16], '2x', { italic: true }) + label([x + a + 14, y + H / 2], 'x', { italic: true });
    s += line([x + 60, y + 3], [x + 60, y + a - 3], { color: RED, w: 2 }) + line([x + 54, y + 4], [x + 66, y + 4], { color: RED, w: 2 }) + line([x + 54, y + a - 4], [x + 66, y + a - 4], { color: RED, w: 2 }) + label([x + 74, y + a / 2], '3 m', { anchor: 'start', color: RED });
    s += line([x, y + H + 18], [x + W, y + H + 18], { color: SOFT, w: 2 }) + line([x, y + H + 11], [x, y + H + 25], { color: SOFT, w: 2 }) + line([x + W, y + H + 11], [x + W, y + H + 25], { color: SOFT, w: 2 }) + label([x + W / 2, y + H + 38], '?', { size: 24, color: RED });
    return fig(254, s, 'Luống hoa hình chữ nhật, hai cạnh ghi x và 2x. Lối đi rộng 3 m bao quanh cả bốn phía. Chiều dài mép ngoài của lối đi ghi dấu hỏi.',
      'A rectangular flower bed with sides marked x and 2x. A 3 m wide path runs all around it. The outer length of the path is marked with a question mark.');
  })();

  /* ---------- q12: bảng giá trị ---------- */
  var figTable = (function () {
    var xs = ['x', '−1', '0', '1', '2'], ys = ['f(x)', '2', '1', '−1', '0'], s = poly([[20, 16], [92, 16], [92, 116], [20, 116]], 'head', FILL), i;
    for (i = 0; i < 5; i++) s += label([i ? 128 + (i - 1) * 72 : 56, 41], xs[i], { italic: !i }) + label([i ? 128 + (i - 1) * 72 : 56, 91], ys[i], { italic: !i });
    for (i = 0; i < 3; i++) s += line([20, 16 + 50 * i], [380, 16 + 50 * i], { color: SOFT, w: 2 });
    for (i = 0; i < 6; i++) s += line([20 + 72 * i, 16], [20 + 72 * i, 116], { color: SOFT, w: 2 });
    return fig(132, s, 'Bảng giá trị của hàm số. Dòng x: −1; 0; 1; 2. Dòng f(x): 2; 1; −1; 0.', 'A table of values. Row x: −1; 0; 1; 2. Row f(x): 2; 1; −1; 0.');
  })();

  /* ---------- q13: tam giác ABC, A(−3; −1), B(2; −1), C(0; 3); mỗi ô 38 đơn vị ---------- */
  var figPlane = (function () {
    var p = plane(204, 176, 38, [-4, 4], [-2, 4], [-4, -3, -1, 1, 3], [1, 2]), A = p.at(-3, -1), B = p.at(2, -1), C = p.at(0, 3);
    var s = p.svg + poly([A, B, C], 'tri', 'none', BLUE) + dot(A, RED) + dot(B, RED) + dot(C, RED);
    s += label([A[0] - 10, A[1] + 19], 'A', { color: RED }) + label([B[0] + 10, B[1] + 19], 'B', { color: RED }) + label([C[0] + 19, C[1] - 6], 'C', { color: RED });
    return fig(266, s, 'Tam giác ABC trên mặt phẳng toạ độ có lưới ô vuông: A ở góc phần tư thứ III, B ở góc phần tư thứ IV, C nằm trên trục Oy, phía trên O.',
      'Triangle ABC on a coordinate grid: A is in quadrant III, B is in quadrant IV and C is on the y-axis above O.');
  })();

  /* ---------- q14: Nam y = 2 + x/10, Hà y = x/5, 0 ≤ x ≤ 40; 10 phút = 70 đơn vị, 1 km = 24 đơn vị ---------- */
  var figRide = (function () {
    var X = 62, Y = 232, i, s = '';
    function at(x, y) { return [X + x * 7, Y - y * 24]; }
    for (i = 1; i <= 4; i++) s += line(at(10 * i, 0), at(10 * i, 8), { color: GRID, w: 1.5 }) + label([X + 70 * i, Y + 17], String(10 * i), { weight: 500, color: SOFT });
    for (i = 1; i <= 4; i++) s += line(at(0, 2 * i), at(40, 2 * i), { color: GRID, w: 1.5 }) + label([X - 10, Y - 48 * i], String(2 * i), { weight: 500, color: SOFT, anchor: 'end' });
    s += line(at(0, 0), [366, Y], { w: 2 }) + tip([366, Y]) + line(at(0, 0), [X, 24], { w: 2 }) + tip([X, 24], true) + label([X - 10, Y + 17], '0', { weight: 500, color: SOFT });
    s += line(at(0, 2), at(40, 6), { color: BLUE, w: 4, cls: 'nam' }) + line(at(0, 0), at(40, 8), { color: RED, w: 4, cls: 'ha' });
    s += label([X + 12, 16], 'km', { anchor: 'start' }) + label([376, Y + 40], 'phút', { anchor: 'end' }, 'minutes') + label([at(40, 6)[0] + 7, at(40, 6)[1]], 'Nam', { anchor: 'start', color: BLUE, size: 20 }) + label([at(40, 8)[0] + 8, at(40, 8)[1]], 'Hà', { anchor: 'start', color: RED }, 'Ha');
    return fig(288, s, 'Đồ thị quãng đường tính từ nhà Hà (km) theo thời gian (phút) của Nam và Hà. Lúc đầu Nam cách nhà Hà 2 km, Hà ở nhà. Cả hai đường thẳng đều đi lên, đường của Hà dốc hơn, hai đường cắt nhau.',
      'Graphs of distance from Ha’s house (km) against time (minutes) for Nam and Ha. At the start Nam is 2 km from Ha’s house and Ha is at home. Both lines go up, Ha’s is steeper, and the lines cross.');
  })();

  /* ---------- q17: chồng cốc, một cốc cao 12 cm, mỗi cốc úp thêm cao hơn 2 cm; 1 cm = 10 đơn vị ---------- */
  var figCups = (function () {
    var k = 10, y = 196, i, s = '';
    function cup(cx, b, cls) { return poly([[cx - 26, b - 12 * k], [cx + 26, b - 12 * k], [cx + 38, b], [cx - 38, b]], cls, FILL, BLUE); }
    s += line([20, y + 2], [380, y + 2], { color: SOFT }) + cup(144, y, 'cup one');
    for (i = 0; i < 4; i++) s += cup(262, y - 2 * k * i, 'cup');   // chiếc úp sau nằm ngoài, che chiếc trước, chỉ chừa 2 cm ở vành
    s += line([88, y], [88, y - 12 * k], { color: SOFT, w: 2, cls: 'tall' }) + line([81, y], [95, y], { color: SOFT, w: 2 }) + line([81, y - 12 * k], [95, y - 12 * k], { color: SOFT, w: 2 }) + label([76, y - 60], '12 cm', { anchor: 'end' });
    s += line([316, y - 2 * k], [316, y], { color: RED, w: 2, cls: 'step' }) + line([309, y - 2 * k], [323, y - 2 * k], { color: RED, w: 2 }) + line([309, y], [323, y], { color: RED, w: 2 }) + label([332, y - k], '2 cm', { anchor: 'start', color: RED });
    return fig(212, s, 'Bên trái là một chiếc cốc úp cao 12 cm. Bên phải là chồng cốc úp lồng vào nhau, chiếc nọ cao hơn chiếc kia 2 cm.',
      'On the left, one upside-down cup 12 cm tall. On the right, a stack of nested upside-down cups; each sits 2 cm above the one below.');
  })();

  /* ---------- tl3: nhiệt độ nước y = 10x + 25; 1 phút = 40 đơn vị, 10 °C = 20 đơn vị ---------- */
  var figHeat = (function () {
    var X = 66, Y = 232, i, s = '';
    function at(x, y) { return [X + x * 40, Y - y * 2]; }
    for (i = 1; i <= 7; i++) s += line(at(i, 0), at(i, 100), { color: GRID, w: 1.5 }) + (i === 4 ? label([X + 40 * i, Y + 17], '4', { weight: 500, color: SOFT }) : '');
    for (i = 1; i <= 4; i++) s += line(at(0, 25 * i), at(7, 25 * i), { color: GRID, w: 1.5 });
    s += line(at(0, 0), [362, Y], { w: 2 }) + tip([362, Y]) + line(at(0, 0), [X, 20], { w: 2 }) + tip([X, 20], true) + label([X - 12, Y + 17], 'O', { italic: true, color: SOFT });
    s += line(at(4, 0), at(4, 65), { color: SOFT, w: 2, dash: true }) + line(at(0, 65), at(4, 65), { color: SOFT, w: 2, dash: true }) + line(at(0, 25), at(5, 75), { color: RED, w: 4, cls: 'graph' }) + dot(at(0, 25), RED) + dot(at(4, 65), RED);
    s += label([X - 12, at(0, 25)[1]], '25', { anchor: 'end' }) + label([X - 12, at(0, 65)[1]], '65', { anchor: 'end' }) + label([X + 14, 17], 'y (°C)', { anchor: 'start', italic: true }) + label([386, Y + 17], 'x (phút)', { anchor: 'end', italic: true }, 'x (min)');
    s += label([at(0, 25)[0] + 16, at(0, 25)[1] + 16], 'A', { color: RED }) + label([at(4, 65)[0] + 14, at(4, 65)[1] + 14], 'B', { color: RED });
    return fig(264, s, 'Đồ thị nhiệt độ nước y (°C) theo thời gian đun x (phút) là một đoạn thẳng đi lên, đi qua A(0; 25) và B(4; 65).',
      'The graph of water temperature y (°C) against heating time x (minutes) is a rising straight segment through A(0, 25) and B(4, 65).');
  })();

  /* ---------- câu hỏi ---------- */
  var FA = 'm8-fractions-alg', FO = 'm8-fractions-alg-ops', LE = 'm8-linear-eq', WP = 'm8-word-problems', FG = 'm8-functions-graphs', LF = 'm8-linear-function', SL = 'm8-slope';
  var groups = [
    { title: { vi: 'Phần 1 · Phân thức đại số (Bài 21–24)', en: 'Part 1 · Algebraic fractions (Lessons 21–24)' }, items: [
      // q01 · nhận biết · x² − 4x = x(x − 4).
      q('q01', 'explain', FA, 'Phân thức nào có điều kiện xác định là x ≠ 0 và x ≠ 4?', 'Which fraction is defined exactly when x ≠ 0 and x ≠ 4?', [
        o('x/(x − 4)', 'x/(x − 4)', 'Khi x = 0, phân thức này bằng 0/(−4), vẫn tính được. Điều kiện chỉ đặt cho mẫu.', 'At x = 0 this is 0/(−4), which still has a value. The condition is only about the denominator.'),   // lỗi: bắt cả tử khác 0
        o('5/(x² − 16)', '5/(x² − 16)', 'Con thay x = 0 vào mẫu xem có bằng 0 không. Con thử cả x = −4 nữa.', 'Put x = 0 into the denominator: is it 0? Try x = −4 as well.'),   // lỗi: thấy 4² = 16 nên chọn, không thử x = 0 và x = −4
        o('5/(x² − 4x)', '5/(x² − 4x)', 'Mẫu x² − 4x = x(x − 4) bằng 0 đúng khi x = 0 hoặc x = 4.', 'The denominator x² − 4x = x(x − 4) is 0 exactly when x = 0 or x = 4.', true),
        o('(x² − 4x)/5', '(x² − 4x)/5', 'Mẫu ở đây là 5, lúc nào cũng khác 0. Biểu thức x² − 4x đang nằm ở tử.', 'The denominator here is 5, which is never 0. The expression x² − 4x is on top.')   // lỗi: xét tử thay vì mẫu
      ], 'Phân thức xác định khi mẫu khác 0. Mẫu x² − 4x = x(x − 4) khác 0 khi x ≠ 0 và x ≠ 4.', 'A fraction is defined when its denominator is not 0. x² − 4x = x(x − 4) is not 0 when x ≠ 0 and x ≠ 4.'),
      // q02 · thông hiểu · 2(x − 3)/((x − 3)(x + 3)) = 2/(x + 3).
      q('q02', 'explain', FA, 'Xét các giá trị của x làm mọi mẫu khác 0. Cách viết nào đúng?', 'Take only values of x for which no denominator is 0. Which statement is right?', [
        o('(2x − 6)/(x² − 9) = 2/(x + 3)', '(2x − 6)/(x² − 9) = 2/(x + 3)', 'Tử và mẫu có nhân tử chung x − 3.', 'The top and bottom share the factor x − 3.', true),
        o('(x² + 4)/(x + 2) = x + 2', '(x² + 4)/(x + 2) = x + 2', 'Con khai triển (x + 2)² xem có đúng bằng x² + 4 không.', 'Expand (x + 2)²: is it really x² + 4?'),   // lỗi: (x + 2)² = x² + 4
        o('(x − 7)/(7 − x) = 1', '(x − 7)/(7 − x) = 1', 'Con thay x = 8 vào tử và mẫu, rồi so sánh dấu của hai số.', 'Put x = 8 into the top and the bottom, then compare the signs.'),   // lỗi: coi x − 7 và 7 − x bằng nhau
        o('(x + 5)/(2x + 5) = 1/2', '(x + 5)/(2x + 5) = 1/2', 'Số 5 là hạng tử của tổng nên không gạch được. Con thử lại với x = 5.', 'The 5 is a term of a sum, so it cannot be crossed out. Test it with x = 5.')   // lỗi: gạch số 5 rồi x/(2x)
      ], '(2x − 6)/(x² − 9) = 2(x − 3)/((x − 3)(x + 3)) = 2/(x + 3). Ba cách viết kia sai, chẳng hạn khi x = 8: 68/10 khác 10, 1/(−1) khác 1 và 13/21 khác 1/2.', '(2x − 6)/(x² − 9) = 2(x − 3)/((x − 3)(x + 3)) = 2/(x + 3). The others fail, for example at x = 8: 68/10 is not 10, 1/(−1) is not 1 and 13/21 is not 1/2.'),
      // q03 · đời sống · 15/(15 + 135) = 1/10.
      q('q03', 'real-world', FA, 'Giả sử hoà tan 15 g đường vào x g nước. Tỉ số giữa khối lượng đường và khối lượng cả cốc nước đường là một phân thức của x. Khi x = 135, phân thức đó bằng bao nhiêu?', 'Suppose 15 g of sugar is dissolved in x g of water. The ratio of the mass of sugar to the mass of all the sugar water is a fraction in x. What is its value when x = 135?', [
        o('1/9', '1/9', 'Số này so đường với riêng phần nước. Nước đường gồm cả nước và đường.', 'This compares the sugar with the water alone. Sugar water is water and sugar together.'),   // lỗi: 15/135
        o('1/10', '1/10', 'Nước đường nặng 15 + 135 = 150 (g), trong đó có 15 g đường.', 'The sugar water has mass 15 + 135 = 150 (g), of which 15 g is sugar.', true),
        o('9/10', '9/10', 'Số này là phần của nước. Đề hỏi phần của đường.', 'This is the share of the water. The question asks about the sugar.'),   // lỗi: 135/150
        o('1/8', '1/8', 'Cách này lấy 135 trừ 15 làm mẫu. Cho đường vào nước thì khối lượng tăng hay giảm?', 'This uses 135 minus 15 as the denominator. Does adding sugar make the mass go up or down?')   // lỗi: 15/(135 − 15)
      ], 'Khối lượng nước đường là x + 15 (g) nên phân thức là 15/(x + 15). Tại x = 135: 15/150 = 1/10.', 'The sugar water has mass x + 15 (g), so the fraction is 15/(x + 15). At x = 135 it is 15/150 = 1/10.', figGlass),
      // q04 · vận dụng · (x + 9 − 2x − 6)/(x² − 9) = −(x − 3)/((x − 3)(x + 3)).
      q('q04', 'compute', FO, 'Rút gọn (x + 9)/(x² − 9) − 2/(x − 3), với x ≠ 3 và x ≠ −3.', 'Simplify (x + 9)/(x² − 9) − 2/(x − 3), where x ≠ 3 and x ≠ −3.', [
        o('(x + 7)/(x² − 9)', '(x + 7)/(x² − 9)', 'Cách này trừ thẳng 2 ở tử. Phân thức thứ hai phải quy đồng trước, tử của nó nhân thêm nhân tử nào?', 'This simply takes 2 off the top. The second fraction needs the common denominator first: what multiplies its top?'),   // lỗi: không nhân tử khi quy đồng
        o('(15 − x)/(x² − 9)', '(15 − x)/(x² − 9)', 'Con xem lại bước bỏ ngoặc −2(x + 3): dấu trừ tác động lên cả hai hạng tử.', 'Check the step that opens −2(x + 3): the minus sign acts on both terms.'),   // lỗi: −2(x + 3) = −2x + 6
        o('1/(x + 3)', '1/(x + 3)', 'Tử thu gọn được 3 − x. Con so 3 − x với nhân tử x − 3 ở mẫu xem có khác dấu không.', 'The top becomes 3 − x. Compare it with the factor x − 3 below: do they differ in sign?'),   // lỗi: coi 3 − x = x − 3
        o('−1/(x + 3)', '−1/(x + 3)', 'Tử là x + 9 − 2(x + 3) = 3 − x = −(x − 3), rút gọn với x − 3 ở mẫu.', 'The top is x + 9 − 2(x + 3) = 3 − x = −(x − 3), and x − 3 cancels.', true)
      ], 'Mẫu chung là x² − 9 = (x − 3)(x + 3). Tử: x + 9 − 2(x + 3) = 3 − x = −(x − 3). Kết quả là −1/(x + 3). Thử x = 0: −1 + 2/3 = −1/3.', 'The common denominator is x² − 9 = (x − 3)(x + 3). Top: x + 9 − 2(x + 3) = 3 − x = −(x − 3). The result is −1/(x + 3). Try x = 0: −1 + 2/3 = −1/3.'),
      // q05 · tìm lỗi sai · (x + 3)²/(x − 1) · 1/(x + 3) = (x + 3)/(x − 1).
      q('q05', 'find-error', FO, 'Với x ≠ 1 và x ≠ −3, Huy viết: [(x² + 6x + 9)/(x − 1)] : (x + 3) = [(x + 3)²/(x − 1)] · [1/(x + 3)] = 1/(x − 1). Huy sai ở đâu?', 'For x ≠ 1 and x ≠ −3, Huy writes: [(x² + 6x + 9)/(x − 1)] ÷ (x + 3) = [(x + 3)²/(x − 1)] · [1/(x + 3)] = 1/(x − 1). Where is the mistake?', [
        o('Nghịch đảo nhầm phân thức', 'Flipping the wrong fraction', 'Số chia là x + 3, tức là (x + 3)/1. Con viết nghịch đảo của nó rồi so với bài của Huy.', 'The divisor is x + 3, that is (x + 3)/1. Write its reciprocal and compare with Huy’s work.'),   // lỗi: tưởng phải nghịch đảo số bị chia
        o('Gạch nhiều nhân tử hơn mức cho phép', 'Cancelling more factors than allowed', '(x + 3)² gồm hai nhân tử x + 3, mẫu chỉ có một nên chỉ gạch được một.', '(x + 3)² is two factors of x + 3; the bottom has just one, so only one cancels.', true),
        o('Viết sai x² + 6x + 9 thành (x + 3)²', 'Writing x² + 6x + 9 as (x + 3)²', 'Con khai triển (x + 3)² để kiểm tra bước này.', 'Expand (x + 3)² to check this step.'),   // lỗi: không nhận ra hằng đẳng thức
        o('Chưa quy đồng mẫu thức trước khi chia', 'No common denominator before dividing', 'Quy đồng dùng cho phép cộng và phép trừ. Phép chia thì đổi thành phép nhân với phân thức nào?', 'Common denominators are for adding and subtracting. Division becomes multiplication by what?')   // lỗi: lẫn quy tắc cộng với quy tắc chia
      ], 'Huy đổi phép chia thành phép nhân đúng rồi. Nhưng (x + 3)² · 1/(x + 3) = x + 3, còn lại một nhân tử ở tử. Kết quả đúng là (x + 3)/(x − 1). Thử x = 2: 25 : 5 = 5, còn 1/(2 − 1) = 1.', 'Huy changed the division into a multiplication correctly. But (x + 3)² · 1/(x + 3) = x + 3, so one factor stays on top. The right result is (x + 3)/(x − 1). Try x = 2: 25 ÷ 5 = 5, while 1/(2 − 1) = 1.')
    ] },
    { title: { vi: 'Phần 2 · Phương trình bậc nhất và bài toán có lời văn (Bài 25–26)', en: 'Part 2 · Linear equations and word problems (Lessons 25–26)' }, items: [
      // q06 · thông hiểu · 0x + 5 = 5 ≠ 0.
      q('q06', 'explain', LE, 'Câu nào đúng về phương trình 0x + 5 = 0?', 'Which sentence is right about the equation 0x + 5 = 0?', [
        o('Đó là phương trình bậc nhất, có nghiệm x = −5', 'It is linear, with root x = −5', 'Con thay x = −5 vào vế trái xem có được 0 không. Rồi xem hệ số của x.', 'Put x = −5 into the left side: is it 0? Then look at the coefficient of x.'),   // lỗi: coi 0x là x
        o('Mọi số x đều là nghiệm, vì 0x luôn bằng 0', 'Every x is a root, as 0x is always 0', '0x đúng là luôn bằng 0. Nhưng vế trái còn cộng thêm 5, con tính cả vế trái nhé.', '0x is indeed always 0. But the left side also has + 5, so work out all of it.'),   // lỗi: quên số 5
        o('Đó là phương trình bậc nhất, có nghiệm x = 0', 'It is linear, with root x = 0', 'Con thay x = 0 vào vế trái xem được số nào. Phương trình bậc nhất ax + b = 0 cần a thế nào?', 'Put x = 0 into the left side: what do you get? What must a be in a linear equation ax + b = 0?'),   // lỗi: lấy hệ số làm nghiệm
        o('Không có nghiệm, và không phải phương trình bậc nhất', 'It has no root, and it is not linear', 'Vế trái luôn bằng 5 với mọi x, và hệ số của x bằng 0.', 'The left side is always 5, and the coefficient of x is 0.', true)
      ], 'Phương trình bậc nhất ax + b = 0 cần a ≠ 0, ở đây a = 0. Với mọi x, vế trái bằng 0 + 5 = 5, khác 0 nên phương trình vô nghiệm.', 'A linear equation ax + b = 0 needs a ≠ 0, but here a = 0. For every x the left side is 0 + 5 = 5, not 0, so there is no root.'),
      // q07 · nối kiến thức · 4x + 90 = x + 600 ⇒ 3x = 510.
      q('q07', 'connect', LE, 'Chiếc cân trong hình đang thăng bằng. Các hộp ghi x nặng bằng nhau. Mỗi hộp nặng bao nhiêu gam?', 'The balance in the picture is level. The boxes marked x all have the same mass. What is the mass of each box in grams?', [
        o('170 g', '170 g', 'Bớt ở mỗi đĩa một hộp và 90 g thì còn 3 hộp cân bằng với 510 g.', 'Take one box and 90 g off each pan: 3 boxes balance 510 g.', true),
        o('230 g', '230 g', 'Số này ứng với phép cộng 600 + 90. Chuyển 90 sang vế kia thì dấu của nó thế nào?', 'This fits 600 + 90. What happens to the sign of 90 when it moves to the other side?'),   // lỗi: 690 : 3
        o('127,5 g', '127.5 g', 'Cách này bỏ quên hộp x ở đĩa phải. Con viết phương trình cho cả hai đĩa.', 'This leaves out the box on the right pan. Write an equation for both pans.'),   // lỗi: 510 : 4
        o('102 g', '102 g', 'Số này ứng với 5 hộp. Bớt một hộp ở mỗi đĩa thì đĩa trái còn mấy hộp?', 'This fits 5 boxes. After taking one box off each pan, how many are left on the left pan?')   // lỗi: 510 : 5
      ], 'Cân thăng bằng nên 4x + 90 = x + 600. Chuyển vế: 3x = 510, x = 170. Thử lại: 680 + 90 = 770 và 170 + 600 = 770.', 'The pans balance, so 4x + 90 = x + 600. Then 3x = 510 and x = 170. Check: 680 + 90 = 770 and 170 + 600 = 770.', figScale),
      // q08 · đời sống · 331 + 0,6T = 346 ⇒ T = 25.
      q('q08', 'real-world', LE, 'Giả sử vận tốc âm thanh trong không khí là v = 331 + 0,6T (m/s), với T là nhiệt độ (°C). Khi v = 346 m/s thì nhiệt độ là bao nhiêu?', 'Suppose the speed of sound in air is v = 331 + 0.6T (m/s), where T is the temperature (°C). What is the temperature when v = 346 m/s?', [
        o('15 °C', '15 °C', 'Số này là hiệu 346 − 331, tức là 0,6T. Con còn một bước nữa để tìm T.', 'This is 346 − 331, which equals 0.6T. One more step gives T.'),   // lỗi: dừng ở 0,6T = 15
        o('9 °C', '9 °C', 'Cách này nhân 15 với 0,6. Từ 0,6T = 15, muốn tìm T thì nhân hay chia?', 'This multiplies 15 by 0.6. From 0.6T = 15, do you multiply or divide to find T?'),   // lỗi: 15 · 0,6
        o('25 °C', '25 °C', '0,6T = 346 − 331 = 15, rồi chia cho 0,6.', '0.6T = 346 − 331 = 15, then divide by 0.6.', true),
        o('2,5 °C', '2.5 °C', 'Con đặt lại phép chia 15 : 0,6. Đổi thành 150 : 6 thì dễ thấy dấu phẩy hơn.', 'Set up 15 ÷ 0.6 again. Writing it as 150 ÷ 6 makes the decimal point easier.')   // lỗi: lệch dấu phẩy
      ], '331 + 0,6T = 346 nên 0,6T = 15, T = 15 : 0,6 = 25. Thử lại: 331 + 0,6 · 25 = 331 + 15 = 346.', '331 + 0.6T = 346, so 0.6T = 15 and T = 15 ÷ 0.6 = 25. Check: 331 + 0.6 · 25 = 331 + 15 = 346.'),
      // q09 · thông hiểu · 2x + 3 + 3.
      q('q09', 'explain', WP, 'Một luống hoa hình chữ nhật rộng x (m), dài gấp đôi chiều rộng. Lối đi rộng 3 m bao quanh luống hoa như hình. Chiều dài mép ngoài của lối đi (m) là biểu thức nào?', 'A rectangular flower bed is x (m) wide and twice as long. A path 3 m wide goes all around it as shown. Which expression is the outer length of the path (m)?', [
        o('2x + 3', '2x + 3', 'Con nhìn hai đầu của luống hoa: lối đi có ở mấy đầu?', 'Look at both ends of the bed: at how many ends is there a path?'),   // lỗi: chỉ cộng một phía
        o('2(x + 6)', '2(x + 6)', 'Cách này gấp đôi cả phần lối đi. Chỉ luống hoa mới dài gấp đôi chiều rộng.', 'This doubles the path as well. Only the bed is twice as long as it is wide.'),   // lỗi: cộng lối đi rồi mới gấp đôi
        o('x + 6', 'x + 6', 'Biểu thức này là chiều rộng mép ngoài. Con tính tương tự cho chiều dài.', 'This is the outer width. Do the same for the length.'),   // lỗi: lấy chiều rộng
        o('2x + 6', '2x + 6', 'Luống hoa dài 2x, mỗi đầu thêm 3 m lối đi.', 'The bed is 2x long, and each end adds 3 m of path.', true)
      ], 'Luống hoa dài 2x (m). Hai đầu đều có lối đi rộng 3 m nên chiều dài mép ngoài là 2x + 3 + 3 = 2x + 6 (m).', 'The bed is 2x (m) long. There is a 3 m path at both ends, so the outer length is 2x + 3 + 3 = 2x + 6 (m).', figBed),
      // q10 · vận dụng · 3 · 180 + 240x = 200(3 + x) ⇒ 40x = 60.
      q('q10', 'real-world', WP, 'Giả sử cô Tâm trộn 3 kg cà phê loại 180 nghìn đồng/kg với một số cà phê loại 240 nghìn đồng/kg. Hỗn hợp có giá 200 nghìn đồng/kg, vừa bằng tiền vốn. Cô đã dùng bao nhiêu ki-lô-gam loại 240 nghìn?', 'Suppose Ms Tam mixes 3 kg of coffee costing 180 thousand dong/kg with some coffee costing 240 thousand dong/kg. The mixture costs 200 thousand dong/kg, exactly covering what she paid. How many kilograms of the 240-thousand coffee did she use?', [
        o('3 kg', '3 kg', 'Trộn hai loại nặng bằng nhau thì giá là 210 nghìn. Hỗn hợp rẻ hơn mức đó, vậy loại nào nhiều hơn?', 'Equal amounts would cost 210 thousand. The mixture is cheaper than that, so which kind is there more of?'),   // lỗi: coi hai loại nặng bằng nhau
        o('1,5 kg', '1.5 kg', 'Gọi x là số ki-lô-gam loại đắt: 540 + 240x = 200(3 + x).', 'With x kg of the dearer coffee: 540 + 240x = 200(3 + x).', true),
        o('6 kg', '6 kg', 'Giá 200 nghìn gần 180 nghìn hơn. Con xem loại rẻ phải nhiều hơn hay ít hơn loại đắt.', '200 is closer to 180. Should there be more or less of the cheaper kind?'),   // lỗi: lật ngược tỉ số hai khối lượng
        o('0,25 kg', '0.25 kg', 'Con xem lại khối lượng của hỗn hợp: 3 kg mới chỉ là loại rẻ, còn thiếu phần nào?', 'Check the mass of the mixture: 3 kg is just the cheaper kind. What is missing?')   // lỗi: 540 + 240x = 200 · 3
      ], 'Gọi x (kg) là khối lượng loại 240 nghìn, x > 0. Tiền vốn không đổi: 3 · 180 + 240x = 200(3 + x), suy ra 40x = 60, x = 1,5. Thử lại: 540 + 360 = 900 = 200 · 4,5.', 'Let x (kg) be the mass of the 240-thousand coffee, x > 0. The cost stays the same: 3 · 180 + 240x = 200(3 + x), so 40x = 60 and x = 1.5. Check: 540 + 360 = 900 = 200 · 4.5.'),
      // q11 · thông hiểu · số học sinh phải là số tự nhiên.
      q('q11', 'explain', WP, 'Bốn bạn giải bốn bài toán khác nhau, đều giải đúng phương trình. Bạn nào chắc chắn phải loại nghiệm vì không hợp với ý nghĩa của ẩn?', 'Four students solve four different problems, and each solves the equation correctly. Who must reject the root because it does not fit the meaning of the unknown?', [
        o('An: x = 10,5, với x là số học sinh', 'An: x = 10.5, where x is a number of students', 'Số học sinh phải là số tự nhiên, nên 10,5 không nhận được.', 'A number of students must be a whole number, so 10.5 cannot be accepted.', true),
        o('Bình: x = −3, với x là nhiệt độ (°C)', 'Binh: x = −3, where x is a temperature (°C)', 'Nghiệm âm chưa chắc phải loại. Nhiệt độ có thể xuống dưới 0 °C không?', 'A negative root need not be rejected. Can a temperature drop below 0 °C?'),   // lỗi: cứ nghiệm âm là loại
        o('Chi: x = 2,5, với x là số giờ xe chạy', 'Chi: x = 2.5, where x is hours of driving', 'Con đổi 2,5 giờ ra giờ và phút xem có hợp lí không.', 'Change 2.5 hours into hours and minutes: does it make sense?'),   // lỗi: cứ nghiệm không nguyên là loại
        o('Dũng: x = 0,8, với x là số mét vải', 'Dung: x = 0.8, where x is metres of cloth', 'Độ dài có thể nhỏ hơn 1 m. Con đổi ra xăng-ti-mét thử xem.', 'A length can be less than 1 m. Try changing it into centimetres.')   // lỗi: tưởng nghiệm nhỏ hơn 1 là vô lí
      ], 'Ẩn là số học sinh thì phải là số tự nhiên, 10,5 không thoả mãn. Nhiệt độ có thể âm. Thời gian và độ dài chỉ cần không âm, có thể là số thập phân.', 'An unknown that counts students must be a whole number, so 10.5 fails. A temperature can be negative. Times and lengths only need to be non-negative; decimals are fine.')
    ] },
    { title: { vi: 'Phần 3 · Hàm số và đồ thị (Bài 27)', en: 'Part 3 · Functions and graphs (Lesson 27)' }, items: [
      // q12 · nhận biết · f(1) = −1.
      q('q12', 'compute', FG, 'Hàm số y = f(x) cho bởi bảng trong hình. Trong các giá trị của x ở bảng, giá trị nào làm cho f(x) = −1?', 'The function y = f(x) is given by the table shown. Which value of x in the table makes f(x) = −1?', [
        o('x = −1', 'x = −1', 'Số −1 này nằm ở dòng x. Con tìm −1 ở dòng f(x) rồi nhìn lên.', 'This −1 is in the x row. Find −1 in the f(x) row, then look up.'),   // lỗi: tìm ở dòng x
        o('x = 2', 'x = 2', 'Số 2 là giá trị f(−1). Đề cho f(x) và hỏi x, tức là đọc bảng theo chiều ngược lại.', '2 is the value of f(−1). Here f(x) is given and x is asked, so read the table the other way.'),   // lỗi: tính f(−1)
        o('x = 1', 'x = 1', 'Ở dòng f(x), số −1 nằm ngay dưới x = 1.', 'In the f(x) row, −1 is right below x = 1.', true),
        o('Không có giá trị nào', 'No value of x', 'Con dò lại dòng f(x) từ trái sang phải xem có số −1 không.', 'Go along the f(x) row from left to right: is there a −1?')   // lỗi: tưởng −1 chỉ có ở dòng x
      ], 'Tìm −1 ở dòng f(x), nhìn lên dòng x được x = 1. Vậy f(1) = −1.', 'Find −1 in the f(x) row and look up to the x row: x = 1. So f(1) = −1.', figTable),
      // q13 · vận dụng · AB = 5, đường cao từ C là 4, S = 10.
      q('q13', 'compute', FG, 'Trên mặt phẳng toạ độ trong hình, mỗi ô vuông có cạnh 1 cm. Diện tích tam giác ABC bằng bao nhiêu?', 'On the coordinate plane shown, each square has side 1 cm. What is the area of triangle ABC?', [
        o('20 cm²', '20 cm²', 'Đây là diện tích hình chữ nhật có cùng đáy và chiều cao. Con nhớ công thức diện tích tam giác.', 'This is the area of a rectangle with the same base and height. Recall the formula for a triangle.'),   // lỗi: quên chia 2
        o('7,5 cm²', '7.5 cm²', 'Cách này lấy chiều cao từ C xuống trục Ox. Đáy AB nằm thấp hơn trục Ox, con đếm lại số ô.', 'This measures the height from C to the x-axis. AB lies below the x-axis, so count the squares again.'),   // lỗi: chiều cao 3
        o('2 cm²', '2 cm²', 'Cách này lấy AB bằng 3 − 2. A và B nằm ở hai phía của trục Oy, con đếm lại số ô từ A đến B.', 'This takes AB as 3 − 2. A and B are on opposite sides of the y-axis, so count the squares from A to B.'),   // lỗi: AB = 1
        o('10 cm²', '10 cm²', 'AB dài 5 ô, chiều cao từ C xuống AB dài 4 ô.', 'AB is 5 squares long and the height from C to AB is 4 squares.', true)
      ], 'A(−3; −1), B(2; −1) nên AB = 5 (cm). C(0; 3) cách AB một khoảng 3 + 1 = 4 (cm). Diện tích: 5 · 4 : 2 = 10 (cm²).', 'A(−3, −1) and B(2, −1), so AB = 5 (cm). C(0, 3) is 3 + 1 = 4 (cm) from AB. Area: 5 · 4 ÷ 2 = 10 (cm²).', figPlane),
      // q14 · đời sống · 2 + x/10 = x/5 ⇒ x = 20.
      q('q14', 'real-world', FG, 'Giả sử Nam và Hà cùng xuất phát, đạp xe cùng chiều trên một con đường. Đồ thị cho biết quãng đường từ nhà Hà đến mỗi bạn. Hà đuổi kịp Nam khi nào?', 'Suppose Nam and Ha start at the same time and cycle the same way along a road. The graphs show how far each is from Ha’s house. When does Ha catch up with Nam?', [
        o('Sau 20 phút', 'After 20 minutes', 'Hai đường cắt nhau ở phút 20, khi đó hai bạn ở cùng một chỗ.', 'The lines cross at minute 20, when both are at the same place.', true),
        o('Sau 40 phút', 'After 40 minutes', 'Lúc này đường của Hà đã ở phía trên đường của Nam. Con tìm lúc hai đường gặp nhau.', 'By then Ha’s line is above Nam’s. Find where the two lines meet.'),   // lỗi: đọc điểm cuối đồ thị
        o('Sau 4 phút', 'After 4 minutes', 'Số 4 đọc trên trục đứng, có đơn vị là ki-lô-mét. Thời gian nằm trên trục nào?', 'The 4 is read on the vertical axis, in kilometres. Which axis shows time?'),   // lỗi: đọc nhầm trục
        o('Ngay lúc xuất phát', 'Right at the start', 'Lúc đầu hai đường bắt đầu ở hai độ cao khác nhau. Hai bạn có ở cùng một chỗ không?', 'The two lines start at different heights. Are the two at the same place then?')   // lỗi: cùng xuất phát nghĩa là cùng chỗ
      ], 'Hà đuổi kịp Nam khi hai bạn cách nhà Hà như nhau, tức là tại giao điểm của hai đường. Giao điểm ứng với 20 phút, cách nhà Hà 4 km.', 'Ha catches up when both are equally far from her house, at the point where the lines cross. That point is at 20 minutes, 4 km from Ha’s house.', figRide)
    ] },
    { title: { vi: 'Phần 4 · Hàm số bậc nhất và hệ số góc (Bài 28–29)', en: 'Part 4 · Linear functions and slope (Lessons 28–29)' }, items: [
      // q15 · thông hiểu · (x + 2)² − x² = 4x + 4.
      q('q15', 'explain', LF, 'Hàm số y = (x + 2)² − x² có phải là hàm số bậc nhất không?', 'Is y = (x + 2)² − x² a linear function?', [
        o('Không, vì trong công thức có x²', 'No, because the formula has x²', 'Con khai triển và thu gọn trước, xem x² có còn lại không.', 'Expand and simplify first: is any x² left?'),   // lỗi: nhìn dạng chưa thu gọn
        o('Không, vì y luôn bằng 4', 'No, because y is always 4', 'Con thử x = 1 xem y bằng mấy. Khai triển (x + 2)² còn có hạng tử chứa x.', 'Try x = 1: what is y? Expanding (x + 2)² also gives a term with x.'),   // lỗi: (x + 2)² = x² + 4
        o('Có, với a = 4 và b = 4', 'Yes, with a = 4 and b = 4', 'Khai triển được x² + 4x + 4 − x² = 4x + 4.', 'Expanding gives x² + 4x + 4 − x² = 4x + 4.', true),
        o('Có, với a = 2 và b = 4', 'Yes, with a = 2 and b = 4', 'Con xem lại hạng tử ở giữa khi khai triển (x + 2)²: hai lần tích của x và 2.', 'Check the middle term of (x + 2)²: twice the product of x and 2.')   // lỗi: (x + 2)² = x² + 2x + 4
      ], 'y = x² + 4x + 4 − x² = 4x + 4, có dạng y = ax + b với a = 4 ≠ 0. Đây là hàm số bậc nhất.', 'y = x² + 4x + 4 − x² = 4x + 4, of the form y = ax + b with a = 4 ≠ 0. It is a linear function.'),
      // q16 · thông hiểu · 5 = −3m + 11 ⇒ m = 2.
      q('q16', 'compute', LF, 'Điểm K(m; 5) thuộc đồ thị của hàm số y = −3x + 11. Số m bằng bao nhiêu?', 'The point K(m, 5) lies on the graph of y = −3x + 11. What is m?', [
        o('m = −4', 'm = −4', 'Cách này thay 5 vào x. Trong K(m; 5), số 5 là hoành độ hay tung độ?', 'This puts 5 in for x. In K(m, 5), is 5 the x-coordinate or the y-coordinate?'),   // lỗi: thay x = 5
        o('m = 2', 'm = 2', 'Thay y = 5 được −3m + 11 = 5, nên −3m = −6.', 'Putting y = 5 gives −3m + 11 = 5, so −3m = −6.', true),
        o('m = −2', 'm = −2', 'Con thay lại số này vào công thức xem y có bằng 5 không, rồi xem dấu khi chia cho −3.', 'Put this value back: is y equal to 5? Then check the sign when dividing by −3.'),   // lỗi: −6 : (−3) = −2
        o('m = 6', 'm = 6', 'Số này là 11 − 5, tức là 3m. Con còn một bước nữa.', 'This is 11 − 5, which equals 3m. One more step is needed.')   // lỗi: dừng ở 3m = 6
      ], 'K thuộc đồ thị nên 5 = −3m + 11, suy ra 3m = 6, m = 2. Thử lại: −3 · 2 + 11 = 5.', 'K is on the graph, so 5 = −3m + 11, which gives 3m = 6 and m = 2. Check: −3 · 2 + 11 = 5.'),
      // q17 · đời sống · 12 + 2(x − 1) = 2x + 10.
      q('q17', 'real-world', LF, 'Giả sử một chiếc cốc cao 12 cm. Khi chồng cốc như hình, mỗi chiếc thêm vào làm chồng cốc cao thêm 2 cm. Chồng x chiếc cốc (x ≥ 1) cao y (cm). Công thức nào đúng?', 'Suppose one cup is 12 cm tall. In a stack like the one shown, each added cup makes the stack 2 cm taller. A stack of x cups (x ≥ 1) is y (cm) tall. Which formula is right?', [
        o('y = 2x + 12', 'y = 2x + 12', 'Con thử x = 1 xem có ra chiều cao của một chiếc cốc không. Chiếc đầu tiên có làm chồng cao thêm 2 cm không?', 'Try x = 1: do you get the height of one cup? Does the first cup add another 2 cm?'),   // lỗi: tính cả chiếc đầu vào phần thêm
        o('y = 12x + 2', 'y = 12x + 2', 'Con xem khi thêm một chiếc cốc thì chồng cao thêm 12 cm hay 2 cm.', 'When one cup is added, does the stack grow by 12 cm or by 2 cm?'),   // lỗi: đổi chỗ hai số
        o('y = 14x', 'y = 14x', 'Cách này coi mỗi chiếc đều chiếm 14 cm. Con thử với x = 1.', 'This gives every cup 14 cm. Try x = 1.'),   // lỗi: cộng 12 + 2 rồi nhân x
        o('y = 2x + 10', 'y = 2x + 10', 'Chiếc đầu cao 12 cm, x − 1 chiếc sau mỗi chiếc thêm 2 cm.', 'The first cup is 12 cm; each of the other x − 1 cups adds 2 cm.', true)
      ], 'Có x − 1 chiếc được thêm vào sau chiếc đầu, nên y = 12 + 2(x − 1) = 2x + 10. Thử x = 1: y = 12, đúng chiều cao một chiếc cốc.', 'After the first cup, x − 1 cups are added, so y = 12 + 2(x − 1) = 2x + 10. Try x = 1: y = 12, the height of one cup.', figCups),
      // q18 · thiếu dữ kiện · a = (8 − 2)/(3 − 1) = 3.
      q('q18', 'what-if', SL, 'Đường thẳng d là đồ thị của một hàm số bậc nhất và đi qua điểm A(1; 2). Biết thêm điều nào thì tính được hệ số góc của d?', 'Line d is the graph of a linear function and passes through A(1, 2). Which extra fact lets you work out its slope?', [
        o('d đi qua cả điểm B(3; 8)', 'd also passes through B(3, 8)', 'Có hai điểm thì tính được: hiệu tung độ chia cho hiệu hoành độ.', 'Two points are enough: divide the difference in y by the difference in x.', true),
        o('d đi lên từ trái sang phải', 'd goes up from left to right', 'Điều này chỉ cho biết dấu của hệ số góc. Qua A có bao nhiêu đường thẳng đi lên?', 'This only gives the sign of the slope. How many rising lines pass through A?'),   // lỗi: coi dấu của a là đủ
        o('d cắt cả hai trục toạ độ', 'd crosses both axes', 'Đồ thị hàm số bậc nhất nào cũng cắt cả hai trục. Con cần biết cắt ở điểm nào.', 'The graph of every linear function crosses both axes. You need to know where.'),   // lỗi: coi tính chất chung là dữ kiện
        o('Không cần, vì 2 : 1 = 2', 'Nothing more, as 2 ÷ 1 = 2', 'Lấy tung độ chia hoành độ chỉ đúng khi đường thẳng đi qua gốc O. Đề có cho điều đó không?', 'Dividing y by x only works when the line passes through the origin. Does the question say so?')   // lỗi: lấy y : x với mọi đường thẳng
      ], 'Biết hai điểm A(1; 2) và B(3; 8) thì hệ số góc là (8 − 2)/(3 − 1) = 6/2 = 3. Nếu chỉ biết điểm A thì chưa đủ, vì qua A có nhiều đường thẳng đi lên và cắt cả hai trục.', 'With A(1, 2) and B(3, 8) the slope is (8 − 2)/(3 − 1) = 6/2 = 3. Knowing only A is not enough: many rising lines through A cross both axes.'),
      // q19 · thông hiểu · 2m − 1 ≠ 5 ⇔ m ≠ 3.
      q('q19', 'compute', SL, 'Với điều kiện nào của m thì hai đường thẳng y = (2m − 1)x + 4 và y = 5x − 2 cắt nhau?', 'For which m do the lines y = (2m − 1)x + 4 and y = 5x − 2 cross?', [
        o('m = 3', 'm = 3', 'Con thay số này vào 2m − 1 rồi so hai hệ số góc. Khi đó hai đường có cắt nhau không?', 'Put this into 2m − 1 and compare the slopes. Do the lines cross then?'),   // lỗi: lấy điều kiện song song
        o('m ≠ 3', 'm ≠ 3', 'Hai đường cắt nhau khi hệ số góc khác nhau: 2m − 1 ≠ 5.', 'The lines cross when their slopes differ: 2m − 1 ≠ 5.', true),
        o('m ≠ 2', 'm ≠ 2', 'Con xem lại bước chuyển −1 trong 2m − 1 ≠ 5 sang vế phải.', 'Check the step that moves −1 in 2m − 1 ≠ 5 to the right side.'),   // lỗi: 2m ≠ 5 − 1
        o('m ≠ 1/2', 'm ≠ 1/2', 'Điều kiện này chỉ làm cho hệ số góc của đường thứ nhất khác 0. Con cần so nó với hệ số góc của đường thứ hai.', 'This only keeps the first slope from being 0. Compare it with the slope of the second line.')   // lỗi: 2m − 1 ≠ 0
      ], 'Hai đường thẳng cắt nhau khi hệ số góc khác nhau: 2m − 1 ≠ 5, tức là 2m ≠ 6, m ≠ 3. Khi m = 3 thì hai đường song song vì 4 ≠ −2.', 'Two lines cross when their slopes differ: 2m − 1 ≠ 5, so 2m ≠ 6 and m ≠ 3. When m = 3 they are parallel, since 4 ≠ −2.'),
      // q20 · đời sống · x = 0 ⇒ y = 2400.
      q('q20', 'real-world', SL, 'Giả sử khi chở x bao xi măng, cả xe và hàng nặng y = 50x + 2 400 (kg). Số 2 400 cho biết điều gì?', 'Suppose that with x bags of cement a truck and its load have mass y = 50x + 2 400 (kg). What does the 2 400 tell us?', [
        o('Khối lượng của mỗi bao xi măng', 'The mass of each bag of cement', 'Con xem khi x tăng thêm 1 thì y tăng thêm bao nhiêu. Số đó mới là khối lượng một bao.', 'When x grows by 1, how much does y grow? That number is the mass of one bag.'),   // lỗi: lẫn b với hệ số góc
        o('Khối lượng của cả xe và hàng khi đầy', 'The mass of the fully loaded truck', 'Chở càng nhiều thì y càng lớn. Con thay x = bao nhiêu để được y = 2 400?', 'The more it carries, the bigger y is. Which x gives y = 2 400?'),   // lỗi: coi b là giá trị lớn nhất
        o('Khối lượng của xe khi chưa chở hàng', 'The mass of the truck with no load', 'Khi x = 0 thì y = 2 400.', 'When x = 0, y = 2 400.', true),
        o('Số bao xi măng nhiều nhất xe chở được', 'The most bags the truck can carry', 'Số bao là x. Còn 2 400 cộng vào y, vậy nó có đơn vị gì?', 'The number of bags is x. The 2 400 is part of y, so what is its unit?')   // lỗi: lẫn đại lượng x với y
      ], 'Khi xe chưa chở gì, x = 0 và y = 2 400. Vậy xe không hàng nặng 2 400 kg. Mỗi bao xi măng làm y tăng thêm 50 kg.', 'With no load, x = 0 and y = 2 400, so the empty truck has mass 2 400 kg. Each bag adds 50 kg to y.')
    ] }
  ];

  /* ---------- tự luận: lời giải từng bước kèm điểm từng ý ---------- */
  var written = [
    // tl1 · (x + 3)/((x − 1)(x + 1)) · x(x − 1)/(x + 3) = x/(x + 1); x = 4: 4/5; P = 3/2 ⇒ x = −3, loại
    { id: 'tl1', points: 1, review: FO,
      prompt: { vi: '**Bài 1** (1 điểm). Cho biểu thức P = [1/(x − 1) + 2/(x² − 1)] · (x² − x)/(x + 3), với x ≠ 1, x ≠ −1 và x ≠ −3.\na) Rút gọn P.\nb) Tính giá trị của P tại x = 4.\nc) Có giá trị nào của x để P = 3/2 không? Vì sao?',
        en: '**Problem 1** (1 point). Let P = [1/(x − 1) + 2/(x² − 1)] · (x² − x)/(x + 3), where x ≠ 1, x ≠ −1 and x ≠ −3.\na) Simplify P.\nb) Find the value of P at x = 4.\nc) Is there a value of x for which P = 3/2? Why?' },
      solution: { vi: '• a) Trong ngoặc: 1/(x − 1) + 2/((x − 1)(x + 1)) = (x + 1 + 2)/((x − 1)(x + 1)) = (x + 3)/((x − 1)(x + 1)) (0,25 điểm)\n• P = (x + 3)/((x − 1)(x + 1)) · x(x − 1)/(x + 3) = x/(x + 1) (0,25 điểm)\n• b) x = 4 thoả mãn điều kiện. P = 4/(4 + 1) = 4/5 (0,25 điểm)\n• c) P = 3/2 khi x/(x + 1) = 3/2, tức là 2x = 3(x + 1), suy ra x = −3. Nhưng đề có điều kiện x ≠ −3 nên phải loại. Vậy không có giá trị nào của x (0,25 điểm)\n• Tự chấm: đủ cả ba câu là **Đúng hết**; rút gọn đúng nhưng sai câu b, hoặc câu c quên loại x = −3, là **Đúng một phần**; chưa rút gọn được P là **Chưa đúng**.',
        en: '• a) In the brackets: 1/(x − 1) + 2/((x − 1)(x + 1)) = (x + 1 + 2)/((x − 1)(x + 1)) = (x + 3)/((x − 1)(x + 1)) (0.25 pts)\n• P = (x + 3)/((x − 1)(x + 1)) · x(x − 1)/(x + 3) = x/(x + 1) (0.25 pts)\n• b) x = 4 fits the conditions. P = 4/(4 + 1) = 4/5 (0.25 pts)\n• c) P = 3/2 means x/(x + 1) = 3/2, that is 2x = 3(x + 1), so x = −3. But the problem requires x ≠ −3, so it is rejected. No value of x works (0.25 pts)\n• Mark yourself: all three parts done is **All right**; P simplified but part b wrong, or x = −3 not rejected in part c, is **Partly right**; P not simplified is **Not yet right**.' } },
    // tl2 · x/12 − x/15 = 1/15 ⇒ 5x − 4x = 4 ⇒ x = 4
    { id: 'tl2', points: 1, review: WP,
      prompt: { vi: '**Bài 2** (1 điểm). Giả sử mọi ngày Mai đạp xe từ nhà đến trường với vận tốc 12 km/h. Hôm nay Mai đi cùng đường đó với vận tốc 15 km/h nên thời gian đi ít hơn mọi ngày 4 phút. Tính quãng đường từ nhà Mai đến trường.',
        en: '**Problem 2** (1 point). Suppose Mai usually cycles from home to school at 12 km/h. Today she takes the same road at 15 km/h, so the ride takes 4 minutes less than usual. Find the distance from Mai’s home to school.' },
      solution: { vi: '• Gọi x (km) là quãng đường từ nhà Mai đến trường, x > 0. Thời gian đi mọi ngày là x/12 (giờ), hôm nay là x/15 (giờ) (0,25 điểm)\n• Đổi 4 phút = 1/15 giờ. Ta có phương trình x/12 − x/15 = 1/15 (0,25 điểm)\n• Nhân hai vế với 60: 5x − 4x = 4, x = 4, thoả mãn x > 0 (0,25 điểm)\n• Vậy quãng đường dài 4 km. Thử lại: đi với vận tốc 12 km/h hết 20 phút, 15 km/h hết 16 phút, hơn kém nhau 4 phút (0,25 điểm)\n• Tự chấm: đủ bốn ý là **Đúng hết**; đặt ẩn đúng nhưng quên đổi 4 phút ra giờ, hoặc giải sai phương trình, là **Đúng một phần**; chưa biểu thị được hai thời gian là **Chưa đúng**. Con giải cách khác mà lập luận rõ và ra đúng kết quả, vẫn tính là **Đúng hết**.',
        en: '• Let x (km) be the distance from home to school, x > 0. The usual time is x/12 (hours) and today’s is x/15 (hours) (0.25 pts)\n• 4 minutes = 1/15 hour. The equation is x/12 − x/15 = 1/15 (0.25 pts)\n• Multiply both sides by 60: 5x − 4x = 4, so x = 4, which fits x > 0 (0.25 pts)\n• The distance is 4 km. Check: at 12 km/h it takes 20 minutes, at 15 km/h 16 minutes, a difference of 4 minutes (0.25 pts)\n• Mark yourself: all four steps is **All right**; the unknown set up well but 4 minutes not changed into hours, or a slip in solving, is **Partly right**; the two times not written is **Not yet right**. Another method with clear reasoning and the right result is also **All right**.' } },
    // tl3 · b = 25, a = (65 − 25)/4 = 10; x = 6: 85; y = 100: x = 7,5
    { id: 'tl3', points: 1, review: LF, figure: figHeat,
      prompt: { vi: '**Bài 3** (1 điểm). Giả sử khi đun nước, nhiệt độ y (°C) của nước là hàm số bậc nhất y = ax + b của thời gian đun x (phút), cho đến lúc nước đạt 100 °C. Đồ thị đi qua hai điểm A và B như hình.\na) Tìm a và b.\nb) Sau 6 phút đun, nước nóng bao nhiêu độ?\nc) Đun bao nhiêu phút thì nước đạt 100 °C?',
        en: '**Problem 3** (1 point). Suppose that while water is heated, its temperature y (°C) is a linear function y = ax + b of the heating time x (minutes), until the water reaches 100 °C. The graph passes through A and B as shown.\na) Find a and b.\nb) How hot is the water after 6 minutes?\nc) After how many minutes does the water reach 100 °C?' },
      solution: { vi: '• a) Đồ thị đi qua A(0; 25) nên b = 25 (0,25 điểm)\n• Đồ thị đi qua B(4; 65) nên 65 = 4a + 25, suy ra a = 10. Hàm số là y = 10x + 25 (0,25 điểm)\n• b) Khi x = 6 thì y = 10 · 6 + 25 = 85. Nước nóng 85 °C (0,25 điểm)\n• c) 10x + 25 = 100, suy ra 10x = 75, x = 7,5. Đun 7,5 phút thì nước đạt 100 °C (0,25 điểm)\n• Tự chấm: đủ cả ba câu là **Đúng hết**; tìm đúng a, b nhưng sai câu b hoặc câu c, là **Đúng một phần**; chưa tìm được a và b là **Chưa đúng**.',
        en: '• a) The graph passes through A(0, 25), so b = 25 (0.25 pts)\n• It passes through B(4, 65), so 65 = 4a + 25 and a = 10. The function is y = 10x + 25 (0.25 pts)\n• b) When x = 6, y = 10 · 6 + 25 = 85. The water is at 85 °C (0.25 pts)\n• c) 10x + 25 = 100, so 10x = 75 and x = 7.5. The water reaches 100 °C after 7.5 minutes (0.25 pts)\n• Mark yourself: all three parts done is **All right**; a and b right but part b or part c wrong is **Partly right**; a and b not found is **Not yet right**.' } }
  ];

  KL.mockExams.register({
    id: 'toan8-ghk2', course: 'toan8', grade: 8, month: 3, final: 'mid', minutes: 60,
    title: { vi: 'Ôn giữa học kỳ 2 · Toán 8', en: 'Mid-semester 2 review · Grade 8 maths' },
    scope: { vi: 'Nửa đầu học kỳ 2: Chương VI–VII (Bài 21–29)', en: 'First half of semester 2: Chapters VI–VII (Lessons 21–29)' },
    intro: [{ vi: 'Trắc nghiệm 7 điểm, tự luận 3 điểm. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'Multiple choice: 7 points. Written problems: 3 points. Do the written ones on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
