/* Thi thử tháng 3 · Toán 6 (Kết nối tri thức, tập hai): Chương VIII · Điểm, đường thẳng, tia, đoạn thẳng, trung điểm (Bài 32–35).
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 45 phút.
 * Phạm vi và thuật ngữ theo bài m6-lines; số Bài đối chiếu mục lục SGK. Câu chữ, số liệu và hình đều tự soạn.
 * Dòng "lỗi" cạnh mỗi phương án sai ghi lỗi ứng với phương án đó; phản hồi chỉ ra chỗ nhầm và việc nên làm tiếp, không đọc đáp số.
 * 15 hình (khung rộng 400, chữ cỡ 20 trở lên, vẽ theo toạ độ thật): q01, q02, q03, q06, q07, q08, q11, q12, q13, q18, q19, q20, q21, tl1, tl2.
 * tests/exams-toan6-t3.test.js tính lại mọi đáp số, mọi phương án sai và đo lại các hình.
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
  /** Điểm cách P một đoạn d theo hướng từ P đến Q (d âm là hướng ngược lại). */
  function toward(P, Q, d) { var l = Math.hypot(Q[0] - P[0], Q[1] - P[1]); return [P[0] + (Q[0] - P[0]) * d / l, P[1] + (Q[1] - P[1]) * d / l]; }
  /** Đường thẳng qua P, Q, vẽ dài thêm e1 ở phía P và e2 ở phía Q. */
  function through(P, Q, e1, e2, opt) { return line(toward(P, Q, -e1), toward(Q, P, -e2), opt); }
  function tick(x, y, r) { return line([x, y - (r || 8)], [x, y + (r || 8)], { w: 3, cls: 'tick' }); }

  /* ---------- q01: ba đường thẳng cắt nhau từng đôi: P = a ∩ b, Q = b ∩ c, R = a ∩ c; S chỉ thuộc a ---------- */
  var figThree = (function () {
    var P = [100, 178], Q = [312, 160], R = [214, 58], S = [P[0] + (R[0] - P[0]) * 0.5, P[1] + (R[1] - P[1]) * 0.5], s = '';
    s += through(P, R, 40, 40, { color: BLUE, cls: 'a' }) + through(P, Q, 60, 50, { color: AMBER, cls: 'b' }) + through(R, Q, 40, 40, { color: RED, cls: 'c' });
    s += dot(P, INK, 'P') + dot(Q, INK, 'Q') + dot(R, INK, 'R') + dot(S, INK, 'S');
    s += label([P[0] + 14, P[1] + 20], 'P') + label([Q[0] - 6, Q[1] + 24], 'Q') + label([R[0], R[1] - 26], 'R') + label([S[0] - 18, S[1] - 6], 'S');
    s += label([264, 28], 'a', { size: 24, color: BLUE }) + label([28, 168], 'b', { size: 24, color: AMBER }) + label([360, 192], 'c', { size: 24, color: RED });
    return fig(222, s, 'Ba đường thẳng a, b, c cắt nhau từng đôi một tại ba điểm P, Q, R. Điểm S nằm trên đường thẳng a.',
      'Three lines a, b and c cross in pairs at three points P, Q and R. Point S is on line a.');
  })();

  /* ---------- q02: A, B, C trên đường thẳng d, điểm D ở ngoài ---------- */
  var figFour = (function () {
    var y = 134, s = line([20, y], [380, y], { cls: 'd' });
    [['A', 70], ['B', 180], ['C', 310]].forEach(function (p) { s += dot([p[1], y], INK, p[0]) + label([p[1], y + 26], p[0]); });
    s += dot([230, 46], RED, 'D') + label([252, 40], 'D', { color: RED }) + label([368, y - 20], 'd', { size: 24 });
    return fig(184, s, 'Ba điểm A, B, C nằm trên đường thẳng d. Điểm D nằm ngoài đường thẳng d.', 'Points A, B and C are on line d. Point D is not on line d.');
  })();

  /* ---------- q03: năm điểm trên lưới ô vuông, 1 ô = 40 đơn vị ---------- */
  var figGrid = (function () {
    var X = 40, Y = 224, u = 40, s = '';
    for (var i = 0; i <= 8; i++) s += line([X + i * u, Y - 5 * u], [X + i * u, Y], { color: '#cbd5e1', w: 1, cls: 'grid' });
    for (var j = 0; j <= 5; j++) s += line([X, Y - j * u], [X + 8 * u, Y - j * u], { color: '#cbd5e1', w: 1, cls: 'grid' });
    [['A', 0, 1, 0, 24], ['B', 2, 2, 0, 24], ['C', 6, 4, 20, 14], ['D', 5, 4, -18, -16], ['E', 7, 1, 20, 14]].forEach(function (p) {
      var P = [X + p[1] * u, Y - p[2] * u];
      s += dot(P, RED, p[0]) + label([P[0] + p[3], P[1] + p[4]], p[0]);
    });
    return fig(240, s, 'Năm điểm A, B, C, D, E nằm ở các góc ô của một lưới ô vuông. Đếm số ô từ góc dưới bên trái, sang phải rồi lên trên: A là 0 và 1, B là 2 và 2, C là 6 và 4, D là 5 và 4, E là 7 và 1.',
      'Five points A, B, C, D and E sit on corners of a square grid. Counting squares from the lower left corner, right then up: A is 0 and 1, B is 2 and 2, C is 6 and 4, D is 5 and 4, E is 7 and 1.');
  })();

  /* ---------- q06: bốn tia gốc O, hướng 20°, 200° (thẳng nhau), 110° và 305° ---------- */
  var figRays = (function () {
    var O = [200, 118], s = '';
    [['y', 20, 160, 12, -14], ['x', 200, 160, -12, -16], ['m', 110, 96, 22, 0], ['n', 305, 100, 18, 0]].forEach(function (r) {
      var a = r[1] * Math.PI / 180, E = [O[0] + r[2] * Math.cos(a), O[1] - r[2] * Math.sin(a)];
      s += line(O, E, { color: BLUE, cls: 'ray ' + r[0] }) + label([E[0] + r[3], E[1] + r[4]], r[0], { size: 24 });
    });
    s += dot(O, INK, 'O') + label([O[0] - 14, O[1] + 24], 'O');
    return fig(222, s, 'Bốn tia Ox, Oy, Om, On cùng gốc O. Tia Oy hướng lên bên phải, tia Ox hướng xuống bên trái, tia Om hướng lên bên trái, tia On hướng xuống bên phải.',
      'Four rays Ox, Oy, Om and On start at O. Oy points up and right, Ox down and left, Om up and left, On down and right.');
  })();

  /** Đường thẳng xy nằm ngang có các điểm [tên, hoành độ]. */
  function onLine(y, pts, ends) {
    var s = line([20, y], [380, y], { cls: 'xy' });
    pts.forEach(function (p) { s += dot([p[1], y], INK, p[0]) + label([p[1], y + 26], p[0]); });
    return ends ? s + label([28, y - 20], 'x', { size: 24 }) + label([372, y - 20], 'y', { size: 24 }) : s;
  }
  /* ---------- q07 ---------- */
  var figOrder = fig(110, onLine(52, [['E', 80], ['F', 150], ['G', 250], ['H', 320]], true), 'Đường thẳng xy có bốn điểm theo thứ tự từ trái sang phải là E, F, G, H.', 'Line xy has four points; from left to right they are E, F, G and H.');

  /* ---------- q08: C, A, E, B, D trên đường thẳng, F ở ngoài ---------- */
  var figBetween = fig(160, onLine(108, [['C', 50], ['A', 110], ['E', 190], ['B', 240], ['D', 340]]) + dot([215, 48], RED, 'F') + label([236, 42], 'F', { color: RED }),
    'Trên một đường thẳng có năm điểm theo thứ tự từ trái sang phải là C, A, E, B, D. Điểm F ở phía trên, nằm ngoài đường thẳng.',
    'Five points on a line, from left to right: C, A, E, B, D. Point F is above, off the line.');

  /* ---------- q11 ---------- */
  var figTwo = fig(110, onLine(52, [['A', 140], ['B', 260]], true), 'Đường thẳng xy có hai điểm A và B, điểm A ở bên trái.', 'Line xy has two points, A and B, with A on the left.');

  /* ---------- q12: CD = 17 cm, CE = 10 cm, 1 cm = 20 đơn vị ---------- */
  var figPart = (function () {
    var X = 30, k = 20, y = 66, s = line([X, y], [X + 17 * k, y], { w: 5, color: BLUE, cls: 'CD' });
    [['C', 0], ['E', 10], ['D', 17]].forEach(function (p) { s += dot([X + p[1] * k, y], INK, p[0]) + label([X + p[1] * k, y - 24], p[0]); });
    s += span(X, X + 17 * k, y + 28) + label([200, y + 50], '17 cm');
    return fig(140, s, 'Đoạn thẳng CD dài 17 cm. Điểm E nằm giữa C và D, gần D hơn.', 'Segment CD is 17 cm long. Point E is between C and D, nearer to D.');
  })();

  /* ---------- q13: năm trạm xe buýt trên một đường thẳng ---------- */
  var figStops = (function () {
    var y = 44, s = line([36, y], [364, y], { w: 6, color: AMBER, cls: 'road' });
    [36, 110, 210, 280, 364].forEach(function (x, i) { s += '<circle class="stop" cx="' + x + '" cy="' + y + '" r="9" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + label([x, y + 34], String(i + 1), { size: 22 }); });
    return fig(104, s, 'Một đoạn đường thẳng có năm trạm xe buýt đánh số từ 1 đến 5.', 'A straight road with five bus stops numbered 1 to 5.');
  })();

  /* ---------- q18: thước 0–11 cm, 1 cm = 32 đơn vị; A ở vạch 1, B ở vạch 10 ---------- */
  var figRuler = (function () {
    var X = 24, k = 32, y = 72, s = rect(X - 12, y, 11 * k + 24, 56, CREAM, 'ruler');
    for (var i = 0; i <= 22; i++) s += line([X + i * k / 2, y], [X + i * k / 2, y + (i % 2 ? 9 : 16)], { w: 2, cls: i % 2 ? 'half' : 'cm' });
    for (i = 0; i <= 11; i++) s += label([X + i * k, y + 34], String(i));
    s += line([X + k, y - 14], [X + 10 * k, y - 14], { w: 5, color: BLUE, cls: 'AB' });
    [['A', 1], ['B', 10]].forEach(function (p) { s += dot([X + p[1] * k, y - 14], INK, p[0]) + label([X + p[1] * k, y - 38], p[0]); });
    return fig(142, s, 'Đoạn thẳng AB đặt dọc một cây thước có vạch từ 0 đến 11 cm. Điểm A ở vạch 1, điểm B ở vạch 10.', 'Segment AB lies along a ruler marked from 0 to 11 cm. A is at mark 1 and B is at mark 10.');
  })();

  /* ---------- q19: trục số từ −8 đến 4, 1 đơn vị = 28 ---------- */
  var figAxis = (function () {
    var X = 32, k = 28, y = 62, s = line([16, y], [384, y], { cls: 'axis' });
    for (var n = -8; n <= 4; n++) s += tick(X + (n + 8) * k, y, n ? 8 : 13);
    [[-7, '−7'], [0, '0'], [3, '3']].forEach(function (m) { s += label([X + (m[0] + 8) * k, y + 30], m[1], { size: 22 }); });
    [['A', -7], ['B', 3]].forEach(function (p) { s += dot([X + (p[1] + 8) * k, y], RED, p[0]) + label([X + (p[1] + 8) * k, y - 28], p[0], { color: RED }); });
    return fig(112, s, 'Trục số có vạch từng đơn vị. Điểm A ở số −7, điểm B ở số 3.', 'A number line with a mark at every unit. A is at −7 and B is at 3.');
  })();

  /* ---------- q20: AC = 18 cm, B cách A 7 cm; M, N là trung điểm của AB, BC; 1 cm = 19 đơn vị ---------- */
  var figMids = (function () {
    var X = 29, k = 19, y = 62, s = line([X, y], [X + 18 * k, y], { w: 4, color: BLUE, cls: 'AC' });
    [['A', 0], ['M', 3.5], ['B', 7], ['N', 12.5], ['C', 18]].forEach(function (p) { s += dot([X + p[1] * k, y], p[0] === 'M' || p[0] === 'N' ? RED : INK, p[0]) + label([X + p[1] * k, y - 26], p[0], { color: p[0] === 'M' || p[0] === 'N' ? RED : INK }); });
    [1.75, 5.25].forEach(function (c) { s += line([X + c * k, y - 7], [X + c * k, y + 7], { w: 3, cls: 'one' }); });
    [9.75, 15.25].forEach(function (c) { s += line([X + c * k - 4, y - 7], [X + c * k - 4, y + 7], { w: 3, cls: 'two' }) + line([X + c * k + 4, y - 7], [X + c * k + 4, y + 7], { w: 3, cls: 'two' }); });
    s += span(X, X + 18 * k, y + 28) + label([200, y + 50], '18 cm');
    return fig(136, s, 'Đoạn thẳng AC dài 18 cm có điểm B ở giữa A và C. M là trung điểm của AB, N là trung điểm của BC, các đoạn bằng nhau có cùng dấu gạch.',
      'Segment AC is 18 cm long, with B between A and C. M is the midpoint of AB and N is the midpoint of BC; equal parts have the same marks.');
  })();

  /* ---------- q21: tường 4,2 m, kệ 1,6 m ở chính giữa; 1 m = 80 đơn vị ---------- */
  var figShelf = (function () {
    var k = 80, L = 32, R = L + 4.2 * k, a = L + 1.3 * k, b = a + 1.6 * k, s = rect(L, 16, 4.2 * k, 128, '#f1f5f9', 'wall') + rect(a, 74, 1.6 * k, 14, AMBER, 'shelf');
    s += label([200, 54], '1,6 m', {}, '1.6 m') + label([(L + a) / 2, 60], '?', { size: 24, color: RED }) + line([L + 6, 81], [a - 6, 81], { color: RED, w: 2, dash: true, cls: 'gap' }) + span(L, R, 162) + label([200, 184], '4,2 m', {}, '4.2 m');
    return fig(206, s, 'Bức tường dài 4,2 m, trên tường có chiếc kệ dài 1,6 m treo ở chính giữa. Khoảng cách từ mép trái của tường đến đầu trái của kệ ghi dấu hỏi.',
      'A wall 4.2 m long with a 1.6 m shelf hung in the middle. The distance from the left edge of the wall to the left end of the shelf is a question mark.');
  })();

  /* ---------- tl1: OA = OB = 5 cm, OC = 11 cm, 1 cm = 17 đơn vị ---------- */
  var figWritten1 = (function () {
    var O = 122, k = 17, y = 56, s = line([14, y], [386, y], { cls: 'xy' });
    [['A', -5], ['O', 0], ['B', 5], ['C', 11]].forEach(function (p) { s += dot([O + p[1] * k, y], INK, p[0]) + label([O + p[1] * k, y - 26], p[0]); });
    s += label([22, y + 24], 'x', { size: 24 }) + label([378, y + 24], 'y', { size: 24 });
    return fig(100, s, 'Đường thẳng xy có bốn điểm theo thứ tự từ trái sang phải là A, O, B, C. Phía trái là x, phía phải là y.', 'Line xy has four points; from left to right they are A, O, B and C. The left end is x and the right end is y.');
  })();

  /* ---------- tl2: AD = 24 m, AB = 6 m, 1 m = 14 đơn vị ---------- */
  var figWritten2 = (function () {
    var X = 32, k = 14, y = 58, s = line([X, y], [X + 24 * k, y], { w: 5, color: AMBER, cls: 'AD' });
    [['A', 0], ['B', 6], ['D', 24]].forEach(function (p) { s += dot([X + p[1] * k, y], INK, p[0]) + label([X + p[1] * k, y - 26], p[0]); });
    s += span(X, X + 6 * k, y + 24) + label([X + 3 * k, y + 46], '6 m') + span(X, X + 24 * k, y + 72) + label([200, y + 94], '24 m');
    return fig(172, s, 'Sợi dây AD dài 24 m căng thẳng. Điểm B nằm giữa A và D, AB dài 6 m.', 'A straight wire AD is 24 m long. Point B is between A and D, and AB is 6 m.');
  })();

  /* ---------- câu hỏi ---------- */
  var LI = 'm6-lines';
  var groups = [
    { title: { vi: 'Phần 1 · Điểm và đường thẳng (Bài 32)', en: 'Part 1 · Points and lines (Lesson 32)' }, items: [
      // q01 · nhận biết, đọc hình · R = a ∩ c.
      q('q01', 'connect', LI, 'Trong hình, điểm nào vừa thuộc đường thẳng a, vừa thuộc đường thẳng c?', 'In the picture, which point is on both line a and line c?', [
        o('Điểm P', 'Point P', 'Con lần theo hai đường đi qua điểm này. Có đường nào là c không?', 'Follow the two lines through this point. Is one of them c?'),   // lỗi: nhầm c với b
        o('Điểm R', 'Point R', 'Hai đường thẳng a và c cắt nhau ở đây: R ∈ a và R ∈ c.', 'Lines a and c cross here: R ∈ a and R ∈ c.', true),
        o('Điểm Q', 'Point Q', 'Điểm này đúng là thuộc c. Con xem đường còn lại đi qua nó tên là gì.', 'This point is on c. What is the name of the other line through it?'),   // lỗi: nhầm a với b
        o('Điểm S', 'Point S', 'Điểm này nằm trên a, nhưng chỉ có một đường thẳng đi qua nó. Con tìm chỗ hai đường cắt nhau.', 'This point is on a, but only one line goes through it. Look for a place where two lines cross.')   // lỗi: chỉ xét một điều kiện
      ], 'Điểm thuộc cả hai đường thẳng là chỗ hai đường ấy cắt nhau. Hai đường thẳng a và c cắt nhau tại R.', 'A point on both lines is where they cross. Lines a and c cross at R.', figThree),
      // q02 · vận dụng · d và DA, DB, DC: 4 đường.
      q('q02', 'explain', LI, 'Cứ qua hai trong bốn điểm A, B, C, D ở hình, ta kẻ một đường thẳng. Có tất cả bao nhiêu đường thẳng khác nhau (tính cả d)?', 'Draw a line through every two of the four points A, B, C, D in the picture. How many different lines are there, counting d?', [
        o('4 đường thẳng', '4 lines', 'Đó là đường thẳng d và ba đường thẳng DA, DB, DC.', 'They are line d and the three lines DA, DB and DC.', true),
        o('6 đường thẳng', '6 lines', 'Có 6 cặp điểm, nhưng có những cặp cho cùng một đường thẳng. Con xem AB, BC và AC.', 'There are 6 pairs of points, but some pairs give the same line. Look at AB, BC and AC.'),   // lỗi: đếm mỗi cặp một đường
        o('3 đường thẳng', '3 lines', 'Đây là số đường thẳng đi qua D. Con đọc lại phần trong ngoặc của đề.', 'This counts the lines through D. Read the end of the question again.'),   // lỗi: quên đường thẳng d
        o('2 đường thẳng', '2 lines', 'Từ D có thể kẻ tới nhiều điểm trên d. Con kẻ lần lượt qua D và từng điểm.', 'From D you can draw to several points on d. Draw through D and each point in turn.')   // lỗi: chỉ kẻ một đường qua D
      ], 'A, B, C thẳng hàng nên AB, BC, AC cùng là đường thẳng d. Thêm ba đường thẳng DA, DB, DC thì có 4 đường thẳng.', 'A, B and C are on one line, so AB, BC and AC are all line d. With DA, DB and DC, there are 4 lines.', figFour),
      // q03 · vận dụng, đọc hình · A(0; 1), B(2; 2), C(6; 4): cứ sang 2 ô lên 1 ô.
      q('q03', 'connect', LI, 'Ba điểm nào trên lưới ô vuông thẳng hàng?', 'Which three points on the grid lie on one straight line?', [
        o('A, B, D', 'A, B, D', 'Từ A đến B, sang phải 2 ô thì lên 1 ô. Con kiểm tra xem đi tiếp từ B như vậy có tới D không.', 'From A to B you go 2 right and 1 up. Keep going like that from B: do you reach D?'),   // lỗi: ước lượng bằng mắt, lệch một ô
        o('A, C, D', 'A, C, D', 'C và D ở cùng một hàng ngang. Con xem A có ở hàng ngang ấy không.', 'C and D are on the same horizontal line. Is A on it too?'),   // lỗi: thấy hai điểm gần nhau nên cho là thẳng hàng
        o('B, C, E', 'B, C, E', 'Từ B đến C là đi lên, còn từ C đến E là đi xuống. Đường thẳng có đổi hướng không?', 'From B to C you go up, but from C to E you go down. Does a straight line change direction?'),   // lỗi: chỉ cần nối được là thẳng hàng
        o('A, B, C', 'A, B, C', 'Cứ sang phải 2 ô thì lên 1 ô, từ A đến B rồi đến C.', 'It goes 1 up for every 2 to the right, from A to B and on to C.', true)
      ], 'Từ A đến B sang phải 2 ô, lên 1 ô. Từ B đến C sang phải 4 ô, lên 2 ô, tức là vẫn cứ 2 ô thì lên 1 ô. Vậy C nằm trên đường thẳng AB.', 'From A to B: 2 right, 1 up. From B to C: 4 right, 2 up, which is still 1 up for every 2. So C is on line AB.', figGrid),
      // q04 · thông hiểu · a // b, c cắt a và cắt b: 2 điểm.
      q('q04', 'what-if', LI, 'Hai đường thẳng a và b song song. Đường thẳng c cắt cả a và b. Trong hình vẽ có bao nhiêu điểm là chỗ hai đường thẳng cắt nhau?', 'Lines a and b are parallel. Line c crosses both a and b. How many points are there where two of the lines cross?', [
        o('3 điểm', '3 points', 'Có ba cặp đường thẳng, nhưng a và b có điểm chung không? Con vẽ phác ra giấy.', 'There are three pairs of lines, but do a and b share a point? Make a quick sketch.'),   // lỗi: coi a và b cũng cắt nhau
        o('1 điểm', '1 point', 'Nếu cả ba đường đi qua một điểm thì a và b có điểm chung. Hai đường song song có như thế không?', 'If all three met at one point, a and b would share it. Can parallel lines do that?'),   // lỗi: cho ba đường đồng quy
        o('2 điểm', '2 points', 'Một điểm trên a và một điểm trên b, còn a và b thì không cắt nhau.', 'One point on a and one on b, while a and b never cross.', true),
        o('4 điểm', '4 points', 'Hai đường thẳng khác nhau cắt nhau tại nhiều nhất một điểm. Con vẽ c rồi đếm lại.', 'Two different lines cross at one point at most. Draw c and count again.')   // lỗi: cho c cắt mỗi đường hai lần
      ], 'c cắt a tại một điểm, cắt b tại một điểm khác. a // b nên a và b không có điểm chung. Có tất cả 2 điểm.', 'c crosses a at one point and b at another. As a // b, they share no point. So there are 2 points.'),
      // q05 · đời sống · ngắm cọc: ba điểm thẳng hàng.
      q('q05', 'real-world', LI, 'Lan cắm ba chiếc cọc nhỏ A, B, C thẳng đứng trên sân. Đứng ngắm từ phía cọc A, Lan thấy cọc A che khuất cả cọc B và cọc C. Điều đó cho biết gì?', 'Lan puts three thin upright sticks A, B and C in the yard. Looking from behind stick A, Lan sees that A hides both B and C. What does this show?', [
        o('Cọc B cách đều cọc A và cọc C', 'B is equally far from A and C', 'Khi ngắm, con không biết cọc sau xa hay gần. Con nghĩ xem hướng nhìn của mắt là đường gì.', 'Sighting does not tell you how far the sticks are. What kind of line does your eye look along?'),   // lỗi: suy ra khoảng cách từ việc che khuất
        o('Ba cọc A, B, C thẳng hàng', 'A, B and C are in one line', 'Mắt nhìn theo đường thẳng, nên các cọc bị che cùng nằm trên một đường thẳng.', 'We see along a straight line, so the hidden sticks all lie on one line.', true),
        o('Cọc A ở giữa cọc B và cọc C', 'A is between B and C', 'Lan đứng ở phía cọc A mà thấy B và C ở sau cọc A. Con vẽ ra xem cọc nào ở ngoài cùng.', 'Lan stands on A’s side and B and C are behind A. Sketch it: which stick is at an end?'),   // lỗi: hiểu sai vị trí
        o('Ba cọc A, B, C cao bằng nhau', 'A, B and C are equally tall', 'Cọc sau thấp hơn cũng có thể bị che. Con nghĩ về chỗ cắm cọc, không phải chiều cao.', 'A shorter stick behind could be hidden too. Think about where the sticks stand, not their height.')   // lỗi: suy ra chiều cao
      ], 'Ánh mắt đi theo đường thẳng. Cọc A che cả B và C thì chỗ cắm ba cọc cùng nằm trên một đường thẳng, tức là thẳng hàng.', 'We look along a straight line. If A hides both B and C, the three sticks stand on one straight line.')
    ] },
    { title: { vi: 'Phần 2 · Điểm nằm giữa hai điểm. Tia (Bài 33)', en: 'Part 2 · A point between two points. Rays (Lesson 33)' }, items: [
      // q06 · nhận biết, đọc hình · Ox và Oy ghép thành đường thẳng; Om và On gãy ở O.
      q('q06', 'connect', LI, 'Đặt thước dọc theo từng tia trong hình. Hai tia nào đối nhau?', 'Lay a ruler along each ray in the picture. Which two rays are opposite rays?', [
        o('Tia Ox và tia Oy', 'Rays Ox and Oy', 'Hai tia chung gốc O và ghép lại thành một đường thẳng.', 'They share the starting point O and together make a straight line.', true),
        o('Tia Om và tia On', 'Rays Om and On', 'Hai tia này gần thẳng nhau nhưng bị gãy ở O. Con đặt thước dọc theo tia Om rồi xem đầu kia.', 'These are nearly straight but bend at O. Lay a ruler along Om and look at the other end.'),   // lỗi: ước lượng bằng mắt
        o('Tia Ox và tia Om', 'Rays Ox and Om', 'Chung gốc O thì chưa đủ. Hai tia đối nhau còn phải ghép thành đường thẳng.', 'Sharing the point O is not enough. Opposite rays must also make a straight line.'),   // lỗi: chỉ cần chung gốc
        o('Tia Oy và tia On', 'Rays Oy and On', 'Cả hai tia này đều đi về bên phải. Con tìm hai tia đi về hai phía ngược nhau.', 'Both of these go to the right. Find two rays that go in opposite directions.')   // lỗi: chỉ xét chung gốc
      ], 'Hai tia đối nhau có chung gốc và ghép lại thành một đường thẳng. Chỉ Ox và Oy đủ cả hai điều đó.', 'Opposite rays share a starting point and together make a straight line. Only Ox and Oy do both.', figRays),
      // q07 · thông hiểu, đọc hình · tia GF gốc G, đi qua F rồi E.
      q('q07', 'connect', LI, 'Trong bốn điểm E, F, G, H ở hình, tia GF chứa những điểm nào?', 'Of the four points E, F, G and H in the picture, which are on ray GF?', [
        o('F và G', 'F and G', 'Hai điểm này là hai đầu mút của đoạn thẳng GF. Tia đi qua F rồi có dừng lại không?', 'These are the ends of segment GF. Does a ray stop after passing F?'),   // lỗi: lẫn tia với đoạn thẳng
        o('G và H', 'G and H', 'Con chọn đúng gốc rồi. Tia GF đi từ G về phía F, con xem lại hướng đi.', 'You have the right starting point. Ray GF goes from G towards F, so check the direction.'),   // lỗi: ngược hướng
        o('E, F và G', 'E, F and G', 'Tia GF bắt đầu ở G, đi qua F rồi đi tiếp qua E.', 'Ray GF starts at G, passes F and goes on through E.', true),
        o('E, F, G và H', 'E, F, G and H', 'Đường thẳng mới kéo dài cả hai phía. Con xem chữ đứng trước trong tên tia.', 'Only a line goes on in both directions. Look at the first letter in the ray’s name.')   // lỗi: lẫn tia với đường thẳng
      ], 'Chữ đứng trước là gốc: tia GF bắt đầu ở G, đi về phía F và kéo dài mãi. Vì vậy nó chứa G, F, E mà không chứa H.', 'The first letter is the starting point: ray GF starts at G and goes on forever past F. So it has G, F and E but not H.', figOrder),
      // q08 · thông hiểu, đọc hình · thứ tự C, A, E, B, D; F ngoài đường thẳng.
      q('q08', 'connect', LI, 'Trong hình, những điểm nào nằm giữa hai điểm A và D?', 'In the picture, which points are between A and D?', [
        o('Chỉ có điểm E', 'Only point E', 'Con đi dọc đường thẳng từ A đến D. Sau E còn gặp điểm nào nữa?', 'Go along the line from A to D. Do you meet another point after E?'),   // lỗi: chỉ lấy điểm gần A
        o('Điểm E, B và F', 'Points E, B and F', 'Điểm nằm giữa hai điểm phải thẳng hàng với hai điểm ấy. Con kiểm tra điểm F.', 'A point between two others must be on the same line. Check point F.'),   // lỗi: tính cả điểm ngoài đường thẳng
        o('Điểm C, E và B', 'Points C, E and B', 'Con xem C ở phía nào của A. Đi từ A đến D có qua C không?', 'On which side of A is C? Do you pass C on the way from A to D?'),   // lỗi: tính cả điểm nằm ngoài đoạn
        o('Điểm E và B', 'Points E and B', 'Đi từ A đến D dọc đường thẳng thì gặp E rồi gặp B.', 'Going along the line from A to D, you meet E and then B.', true)
      ], 'Thứ tự trên đường thẳng là C, A, E, B, D. Giữa A và D có E và B. Điểm F không thẳng hàng với A và D.', 'The order on the line is C, A, E, B, D. Between A and D are E and B. F is not on the line through A and D.', figBetween),
      // q09 · tìm lỗi · đường thẳng và tia không có độ dài.
      q('q09', 'find-error', LI, 'Bạn Hoa nói: “Con vẽ một đường thẳng dài 7 cm và một tia dài 5 cm.” Nhận xét nào đúng?', 'Hoa says, “I drew a line 7 cm long and a ray 5 cm long.” Which comment is right?', [
        o('Hoa nói đúng, vì hình nào cũng đo được', 'Hoa is right, since anything can be measured', 'Con đo được phần vẽ trên giấy thôi. Đường thẳng và tia có dừng ở mép giấy không?', 'You can only measure the part on paper. Do lines and rays stop at the edge of the page?'),   // lỗi: đồng nhất nét vẽ với đường thẳng
        o('Hoa sai, vì đường thẳng và tia kéo dài mãi', 'Hoa is wrong: lines and rays go on forever', 'Chỉ đoạn thẳng có hai đầu mút mới đo được độ dài.', 'Only a segment, with two ends, has a length you can measure.', true),
        o('Hoa chỉ sai về tia, vì tia có một gốc', 'Only the ray is wrong: it has one starting point', 'Đường thẳng còn không có đầu nào cả. Con xem có đo được độ dài của nó không.', 'A line has no ends at all. Can its length be measured?'),   // lỗi: tưởng đường thẳng có độ dài
        o('Hoa chỉ sai về đường thẳng, vì tia có gốc', 'Only the line is wrong: a ray has a start', 'Tia dừng ở gốc, nhưng phía bên kia thì sao? Con đọc lại ví dụ vệt đèn pin.', 'A ray stops at its starting point, but what about the other side? Think of a torch beam.')   // lỗi: tưởng tia có độ dài
      ], 'Đường thẳng kéo dài mãi về hai phía, tia kéo dài mãi về một phía, nên cả hai đều không có độ dài. Hoa cần nói “đoạn thẳng”.', 'A line goes on in both directions and a ray in one, so neither has a length. Hoa should say “segment”.'),
      // q10 · thông hiểu · A thuộc tia Ox, B thuộc tia Oy ⇒ O nằm giữa A và B.
      q('q10', 'explain', LI, 'Điểm O nằm trên đường thẳng xy. Lấy điểm A trên tia Ox, điểm B trên tia Oy (A và B khác O). Trong ba điểm A, O, B, điểm nào nằm giữa hai điểm còn lại?', 'Point O is on line xy. Take A on ray Ox and B on ray Oy (A and B are not O). Of the points A, O and B, which one is between the other two?', [
        o('Điểm A', 'Point A', 'Nếu A nằm giữa thì O và B ở hai phía của A. Con vẽ hình rồi xem B ở phía nào của O.', 'If A were between, O and B would be on both sides of A. Sketch it: on which side of O is B?'),   // lỗi: không vẽ hình, chọn điểm lấy trước
        o('Điểm B', 'Point B', 'Con vẽ tia Ox về một phía, tia Oy về phía kia, rồi đặt A và B lên hai tia đó.', 'Draw Ox one way and Oy the other way, then put A and B on them.'),   // lỗi: đặt A và B cùng phía
        o('Chưa biết, vì thiếu độ dài', 'Unknown, as no lengths are given', 'Con thử đặt A gần O rồi xa O. Thứ tự ba điểm có thay đổi không?', 'Try A near O, then far from O. Does the order of the points change?'),   // lỗi: tưởng cần độ dài
        o('Điểm O', 'Point O', 'Ox và Oy là hai tia đối nhau, nên A và B luôn ở hai phía của O.', 'Ox and Oy are opposite rays, so A and B are always on different sides of O.', true)
      ], 'O nằm trên đường thẳng xy nên Ox và Oy là hai tia đối nhau. A ở một phía, B ở phía kia của O, vậy O nằm giữa A và B.', 'O is on line xy, so Ox and Oy are opposite rays. A is on one side of O and B on the other, so O is between them.'),
      // q11 · thông hiểu, đọc hình · Ax, Ay (hay AB), By, Bx (hay BA): 4 tia.
      q('q11', 'connect', LI, 'Trong hình có tất cả bao nhiêu tia gốc A hoặc gốc B nằm trên đường thẳng xy? Tia AB và tia Ay là cùng một tia.', 'How many rays on line xy start at A or at B? Ray AB and ray Ay are the same ray.', [
        o('2 tia', '2 rays', 'Mỗi điểm trên đường thẳng là gốc của mấy tia? Con xét cả hai phía của A.', 'How many rays start at each point on a line? Look on both sides of A.'),   // lỗi: mỗi điểm chỉ kể một tia
        o('3 tia', '3 rays', 'Cách này đếm ba phần mà A và B chia ra. Con đếm riêng các tia gốc A, rồi các tia gốc B.', 'This counts the three parts made by A and B. Count the rays from A, then the rays from B.'),   // lỗi: đếm số phần của đường thẳng
        o('4 tia', '4 rays', 'Gốc A có tia Ax và tia Ay, gốc B có tia Bx và tia By.', 'From A there are Ax and Ay; from B there are Bx and By.', true),
        o('6 tia', '6 rays', 'Ở đây một tia bị đếm hai lần với hai tên. Con xem lại gợi ý ở cuối đề.', 'Some rays are counted twice under two names. Read the hint at the end of the question.')   // lỗi: đếm thêm tia AB và tia BA
      ], 'Mỗi điểm trên đường thẳng là gốc của hai tia đối nhau. Hai điểm A, B cho 2 · 2 = 4 tia: Ax, Ay, Bx, By.', 'Each point on a line starts two opposite rays. Points A and B give 2 · 2 = 4 rays: Ax, Ay, Bx and By.', figTwo)
    ] },
    { title: { vi: 'Phần 3 · Đoạn thẳng, độ dài đoạn thẳng (Bài 34)', en: 'Part 3 · Segments and their lengths (Lesson 34)' }, items: [
      // q12 · vận dụng · ED = (17 − 3) : 2 = 7; CE = 10.
      q('q12', 'compute', LI, 'Điểm E nằm giữa C và D, CD = 17 cm. Đoạn CE dài hơn đoạn ED 3 cm. Đoạn CE dài bao nhiêu?', 'E is between C and D, and CD = 17 cm. CE is 3 cm longer than ED. How long is CE?', [
        o('10 cm', '10 cm', 'Khi đó ED = 7 cm, và 10 + 7 = 17.', 'Then ED = 7 cm, and 10 + 7 = 17.', true),
        o('7 cm', '7 cm', 'Đây là độ dài của đoạn kia. Con đọc lại xem CE là đoạn dài hay đoạn ngắn.', 'This is the length of the other part. Is CE the longer or the shorter one?'),   // lỗi: lấy nhầm đoạn ED
        o('14 cm', '14 cm', 'Bớt 3 cm rồi thì hai đoạn mới bằng nhau. Con còn phải chia đôi và tính tiếp.', 'Taking off 3 cm makes the two parts equal. You still have to halve and go on.'),   // lỗi: 17 − 3
        o('11,5 cm', '11.5 cm', 'Con thử lại: nếu CE dài như thế thì ED dài bao nhiêu, và CE hơn ED mấy xăng-ti-mét?', 'Check it: if CE were this long, how long would ED be, and what is the difference?')   // lỗi: 17 : 2 + 3
      ], 'CE + ED = 17 cm và CE hơn ED 3 cm. Bớt 3 cm thì hai đoạn bằng nhau: ED = (17 − 3) : 2 = 7 (cm), CE = 7 + 3 = 10 (cm).', 'CE + ED = 17 cm and CE is 3 cm longer. Take off 3 cm to make them equal: ED = (17 − 3) : 2 = 7 cm, CE = 7 + 3 = 10 cm.', figPart),
      // q13 · vận dụng, đọc hình · 4 + 3 + 2 + 1 = 10.
      q('q13', 'real-world', LI, 'Năm trạm xe buýt nằm trên một đường thẳng như hình. Có bao nhiêu đoạn thẳng có hai đầu mút là hai trong năm trạm đó?', 'Five bus stops are on a straight road as shown. How many segments have two of these stops as their ends?', [
        o('4 đoạn', '4 segments', 'Đây mới là các đoạn nối hai trạm cạnh nhau. Đoạn từ trạm 1 đến trạm 3 có tính không?', 'These join only neighbouring stops. Does the segment from stop 1 to stop 3 count?'),   // lỗi: chỉ đếm đoạn giữa hai trạm liền nhau
        o('5 đoạn', '5 segments', 'Đây là số trạm. Mỗi đoạn thẳng cần hai đầu mút, con ghép từng cặp trạm.', 'This is the number of stops. A segment needs two ends, so pair up the stops.'),   // lỗi: đếm số điểm
        o('20 đoạn', '20 segments', 'Cách này đếm mỗi đoạn hai lần. Đoạn từ trạm 1 đến trạm 2 và đoạn từ trạm 2 đến trạm 1 có khác nhau không?', 'This counts each segment twice. Is stop 1 to stop 2 different from stop 2 to stop 1?'),   // lỗi: 5 · 4 không chia đôi
        o('10 đoạn', '10 segments', 'Từ trạm 1 có 4 đoạn, trạm 2 thêm 3, trạm 3 thêm 2, trạm 4 thêm 1.', 'Stop 1 gives 4, stop 2 adds 3, stop 3 adds 2 and stop 4 adds 1.', true)
      ], 'Đếm lần lượt để không trùng: 4 + 3 + 2 + 1 = 10 (đoạn thẳng).', 'Count in order so that nothing repeats: 4 + 3 + 2 + 1 = 10 segments.', figStops),
      // q14 · thông hiểu · QP + PR = 4 + 5 = 9 = QR.
      q('q14', 'explain', LI, 'Ba điểm P, Q, R thẳng hàng, PQ = 4 cm, QR = 9 cm, PR = 5 cm. Điểm nào nằm giữa hai điểm còn lại?', 'P, Q and R are on one line, with PQ = 4 cm, QR = 9 cm and PR = 5 cm. Which point is between the other two?', [
        o('Điểm Q', 'Point Q', 'Khi đó PQ + QR phải bằng PR. Con cộng thử xem.', 'Then PQ + QR would have to equal PR. Try adding them.'),   // lỗi: chọn theo thứ tự chữ cái
        o('Điểm P', 'Point P', 'QP + PR = 4 + 5 = 9 = QR.', 'QP + PR = 4 + 5 = 9 = QR.', true),
        o('Điểm R', 'Point R', 'Khi đó PR + RQ phải bằng PQ. Con xem đoạn nào dài nhất.', 'Then PR + RQ would have to equal PQ. Which segment is the longest?'),   // lỗi: không kiểm tra tổng
        o('Không có điểm nào', 'None of them', 'Ba điểm thẳng hàng thì có một điểm nằm giữa. Con tìm hai đoạn ngắn ghép vừa đúng đoạn dài.', 'With three points on a line, one is between the others. Find two short segments that make the long one.')   // lỗi: tưởng phải có hai đoạn bằng nhau
      ], 'Đoạn dài nhất là QR = 9 cm, và QP + PR = 4 + 5 = 9 (cm). Hai đoạn QP, PR ghép vừa đúng QR nên P nằm giữa Q và R.', 'The longest is QR = 9 cm, and QP + PR = 4 + 5 = 9 cm. QP and PR fit QR exactly, so P is between Q and R.'),
      // q15 · vận dụng · B giữa A và C: 11; C giữa A và B: 5.
      q('q15', 'what-if', LI, 'Ba điểm A, B, C cùng nằm trên một đường thẳng, AB = 8 cm, BC = 3 cm. Đề không cho hình. Đoạn AC có thể dài bao nhiêu?', 'A, B and C are on one line, with AB = 8 cm and BC = 3 cm. No picture is given. How long can AC be?', [
        o('Chỉ có thể là 11 cm', 'Only 11 cm', 'Đây là khi C ở phía bên kia của B. Con thử đặt C về phía A xem.', 'This is when C is on the far side of B. Try putting C on A’s side.'),   // lỗi: chỉ xét B nằm giữa
        o('Chỉ có thể là 5 cm', 'Only 5 cm', 'Đây là khi C nằm giữa A và B. Con thử đặt C ra ngoài đoạn AB xem.', 'This is when C is between A and B. Try putting C outside segment AB.'),   // lỗi: chỉ xét C nằm giữa
        o('Có thể là 11 cm hoặc 5 cm', 'Either 11 cm or 5 cm', 'C có thể ở hai phía của B: 8 + 3 = 11 hoặc 8 − 3 = 5.', 'C can be on either side of B: 8 + 3 = 11 or 8 − 3 = 5.', true),
        o('Độ dài nào từ 5 cm đến 11 cm cũng được', 'Any length from 5 cm to 11 cm', 'C nằm trên đường thẳng và cách B đúng 3 cm. Con đếm xem có mấy chỗ như thế.', 'C is on the line and exactly 3 cm from B. How many such places are there?')   // lỗi: quên ba điểm cùng nằm trên một đường thẳng
      ], 'Trên đường thẳng có hai chỗ cách B 3 cm. Nếu B nằm giữa A và C thì AC = 8 + 3 = 11 (cm). Nếu C nằm giữa A và B thì AC = 8 − 3 = 5 (cm).', 'Two places on the line are 3 cm from B. If B is between A and C, AC = 8 + 3 = 11 cm. If C is between A and B, AC = 8 − 3 = 5 cm.')
    ] },
    { title: { vi: 'Phần 4 · Trung điểm của đoạn thẳng (Bài 35)', en: 'Part 4 · The midpoint of a segment (Lesson 35)' }, items: [
      // q16 · nhận biết · MN = 2 · 7,4 = 14,8.
      q('q16', 'compute', LI, 'Điểm I là trung điểm của đoạn thẳng MN, IM = 7,4 cm. Đoạn MN dài bao nhiêu?', 'I is the midpoint of segment MN, and IM = 7.4 cm. How long is MN?', [
        o('14,8 cm', '14.8 cm', 'IN cũng dài 7,4 cm, nên MN = 2 · 7,4.', 'IN is also 7.4 cm, so MN = 2 · 7.4.', true),
        o('7,4 cm', '7.4 cm', 'Đây là độ dài của một nửa. Con ghép thêm nửa còn lại.', 'This is the length of one half. Put the other half with it.'),   // lỗi: lấy một nửa làm cả đoạn
        o('3,7 cm', '3.7 cm', 'Cách này chia đôi IM. Con xem IM là cả đoạn hay chỉ là một nửa.', 'This halves IM. Is IM the whole segment or just a half?'),   // lỗi: chia đôi thay vì gấp đôi
        o('9,4 cm', '9.4 cm', 'Cách này cộng thêm 2. Gấp đôi là nhân với 2.', 'This adds 2. Doubling means multiplying by 2.')   // lỗi: cộng 2
      ], 'I là trung điểm nên IM = IN = MN : 2. Vậy MN = 2 · 7,4 = 14,8 (cm).', 'I is the midpoint, so IM = IN = MN : 2. So MN = 2 · 7.4 = 14.8 cm.'),
      // q17 · giải thích · đủ hai điều kiện.
      q('q17', 'explain', LI, 'Biết điều nào thì **chắc chắn** M là trung điểm của đoạn thẳng AB?', 'Which fact makes it **certain** that M is the midpoint of segment AB?', [
        o('Độ dài MA bằng độ dài MB', 'MA and MB are equally long', 'M có thể cách đều hai đầu mà vẫn ở ngoài đoạn AB. Con thử vẽ M ở phía trên AB.', 'M can be equally far from both ends and still be off AB. Try drawing M above AB.'),   // lỗi: thiếu điều kiện nằm giữa
        o('Điểm M nằm giữa A và B', 'M is between A and B', 'M có thể nằm giữa mà lệch về một đầu. Con còn thiếu một điều kiện về độ dài.', 'M can be between them but nearer one end. A fact about lengths is missing.'),   // lỗi: thiếu điều kiện cách đều
        o('Độ dài AB gấp đôi độ dài MA', 'AB is twice as long as MA', 'Con vẽ AB = 4 cm rồi tìm các chỗ cách A 2 cm. M có thể ở phía bên kia của A không?', 'Draw AB = 4 cm and find places 2 cm from A. Could M be on the other side of A?'),   // lỗi: tưởng MA bằng nửa AB là đủ
        o('M thuộc đoạn AB và MA = MB', 'M is on AB and MA = MB', 'Đủ cả hai điều kiện: nằm giữa hai đầu mút và cách đều hai đầu mút.', 'Both conditions hold: between the ends and equally far from them.', true)
      ], 'Trung điểm phải nằm giữa A và B, đồng thời cách đều A và B. Thiếu một trong hai điều thì chưa chắc.', 'A midpoint must be between A and B and also equally far from both. If one of these is missing, you cannot be sure.'),
      // q18 · vận dụng, đọc hình · (10 − 1) : 2 = 4,5; 1 + 4,5 = 5,5.
      q('q18', 'connect', LI, 'Trung điểm của đoạn thẳng AB nằm ở vạch bao nhiêu xăng-ti-mét trên thước?', 'At which centimetre mark on the ruler is the midpoint of segment AB?', [
        o('Vạch 4,5', 'Mark 4.5', 'Đây là nửa độ dài của AB. Điểm A không ở vạch 0, con đếm tiếp từ vạch của A.', 'This is half the length of AB. A is not at 0, so count on from A’s mark.'),   // lỗi: quên cộng vạch bắt đầu
        o('Vạch 5,5', 'Mark 5.5', 'AB dài 9 cm, từ vạch 1 đi thêm 4,5 cm thì đến đây.', 'AB is 9 cm long, and 4.5 cm on from mark 1 is here.', true),
        o('Vạch 5', 'Mark 5', 'Cách này chia đôi số ở vạch của B. Con tính độ dài AB trước.', 'This halves the number at B. Find the length of AB first.'),   // lỗi: 10 : 2
        o('Vạch 9', 'Mark 9', 'Số 9 là độ dài của AB. Con chia đôi độ dài ấy rồi đếm từ A.', 'The 9 is the length of AB. Halve it, then count from A.')   // lỗi: lấy độ dài đoạn thẳng
      ], 'AB = 10 − 1 = 9 (cm), một nửa là 4,5 cm. Từ vạch 1 của A đi thêm 4,5 cm thì đến vạch 5,5.', 'AB = 10 − 1 = 9 cm, and half is 4.5 cm. From A at mark 1, go 4.5 cm to reach mark 5.5.', figRuler),
      // q19 · vận dụng, đọc hình · −7 + 5 = −2.
      q('q19', 'connect', LI, 'Trung điểm của đoạn thẳng AB trên trục số biểu diễn số nào?', 'Which number does the midpoint of segment AB show on the number line?', [
        o('−2', '−2', 'AB dài 10 đơn vị, từ −7 đi sang phải 5 đơn vị.', 'AB is 10 units long; go 5 units to the right from −7.', true),
        o('5', '5', 'Đây là nửa độ dài của AB. Con đi từ A sang phải từng ấy đơn vị xem tới đâu.', 'This is half the length of AB. Start at A and go that many units to the right.'),   // lỗi: lấy nửa độ dài làm vị trí
        o('2', '2', 'Con đếm số vạch từ điểm này đến A, rồi đến B. Hai bên có bằng nhau không?', 'Count the marks from here to A, then to B. Are they equal?'),   // lỗi: bỏ dấu âm
        o('−5', '−5', 'Con thử đếm từ đây đến A và đến B. Nửa độ dài phải tính từ A, không phải từ 0 sang trái.', 'Count from here to A and to B. Half the length starts at A, not at 0 going left.')   // lỗi: đi 5 đơn vị sang trái từ 0
      ], 'Từ −7 đến 3 dài 10 đơn vị, một nửa là 5 đơn vị. Từ A đi sang phải 5 đơn vị: −7 + 5 = −2.', 'From −7 to 3 is 10 units, and half is 5. From A go 5 units to the right: −7 + 5 = −2.', figAxis),
      // q20 · nếu… thì… · MN = AB/2 + BC/2 = 18/2 = 9.
      q('q20', 'what-if', LI, 'Điểm B nằm giữa A và C, AC = 18 cm. M là trung điểm của AB, N là trung điểm của BC. Đoạn MN dài bao nhiêu?', 'B is between A and C, and AC = 18 cm. M is the midpoint of AB, and N is the midpoint of BC. How long is MN?', [
        o('Chưa biết, vì thiếu độ dài AB', 'Unknown, as AB is not given', 'Con thử AB = 4 cm rồi AB = 10 cm, mỗi lần tính MB + BN. Hai kết quả thế nào?', 'Try AB = 4 cm, then AB = 10 cm, and find MB + BN each time. What do you notice?'),   // lỗi: tưởng thiếu dữ kiện
        o('4,5 cm', '4.5 cm', 'Kết quả này chia đôi hai lần. MN gồm một nửa AB và một nửa BC, con ghép lại xem.', 'This halves twice. MN is half of AB together with half of BC; put them together.'),   // lỗi: 18 : 4
        o('9 cm', '9 cm', 'MN = MB + BN, tức là một nửa AB và một nửa BC, vừa đúng nửa AC.', 'MN = MB + BN, half of AB and half of BC, exactly half of AC.', true),
        o('6 cm', '6 cm', 'Cách này chia AC thành ba phần bằng nhau. Hình có cho biết ba đoạn ấy bằng nhau không?', 'This splits AC into three equal parts. Does the picture say those parts are equal?')   // lỗi: 18 : 3
      ], 'MB = AB : 2 và BN = BC : 2. Vậy MN = MB + BN = (AB + BC) : 2 = 18 : 2 = 9 (cm), B ở đâu giữa A và C cũng vậy.', 'MB = AB : 2 and BN = BC : 2. So MN = MB + BN = (AB + BC) : 2 = 18 : 2 = 9 cm, wherever B is between A and C.', figMids),
      // q21 · đời sống, đọc hình · (4,2 − 1,6) : 2 = 1,3.
      q('q21', 'real-world', LI, 'Bố treo chiếc kệ dài 1,6 m lên bức tường dài 4,2 m sao cho trung điểm của kệ trùng với trung điểm của tường. Đầu kệ cách mép tường gần nó bao nhiêu mét?', 'Dad hangs a 1.6 m shelf on a 4.2 m wall so that the midpoint of the shelf is at the midpoint of the wall. How far is each end of the shelf from the nearer edge of the wall?', [
        o('2,6 m', '2.6 m', 'Đây là tổng hai khoảng trống ở hai bên kệ. Con tính một bên thôi.', 'This is the two gaps together. Find just one side.'),   // lỗi: quên chia đôi
        o('2,1 m', '2.1 m', 'Đây là khoảng cách từ trung điểm đến mép tường. Con còn phải bớt nửa chiếc kệ.', 'This is from the midpoint to the edge of the wall. Now take off half the shelf.'),   // lỗi: 4,2 : 2
        o('2,9 m', '2.9 m', 'Cách này cộng hai độ dài rồi chia đôi. Khoảng trống là phần tường không có kệ, con trừ trước.', 'This adds the lengths and then halves. The gaps are the wall without the shelf, so subtract first.'),   // lỗi: (4,2 + 1,6) : 2
        o('1,3 m', '1.3 m', 'Hai bên trống bằng nhau: (4,2 − 1,6) : 2.', 'The two gaps are equal: (4.2 − 1.6) : 2.', true)
      ], 'Phần tường không có kệ dài 4,2 − 1,6 = 2,6 (m), chia đều hai bên: 2,6 : 2 = 1,3 (m).', 'The wall without the shelf is 4.2 − 1.6 = 2.6 m, split equally: 2.6 : 2 = 1.3 m.', figShelf),
      // q22 · nếu… thì… · 24 : 2 : 2 : 2 = 3.
      q('q22', 'what-if', LI, 'Băng giấy dài 24 cm được gấp đôi, rồi gấp đôi lần nữa, rồi gấp đôi lần thứ ba. Mở ra, hai nếp gấp cạnh nhau cách nhau bao nhiêu?', 'A 24 cm paper strip is folded in half, then in half again, then in half a third time. When opened, how far apart are two neighbouring creases?', [
        o('3 cm', '3 cm', 'Sau ba lần gấp đôi, băng giấy chia thành 2 · 2 · 2 = 8 phần bằng nhau.', 'After three folds the strip is in 2 · 2 · 2 = 8 equal parts.', true),
        o('8 cm', '8 cm', 'Cách này chia băng giấy cho 3. Mỗi lần gấp đôi thì số phần thay đổi thế nào?', 'This divides the strip by 3. How does the number of parts change with each fold?'),   // lỗi: 24 : 3
        o('4 cm', '4 cm', 'Cách này coi ba lần gấp cho 6 phần. Con ghi số phần sau từng lần: 1 lần, 2 lần, 3 lần.', 'This takes three folds to give 6 parts. Write the number of parts after 1, 2 and 3 folds.'),   // lỗi: 24 : (2 · 3)
        o('6 cm', '6 cm', 'Đây là khi mới gấp hai lần. Con gấp thêm một lần nữa.', 'This is after only two folds. Fold once more.')   // lỗi: thiếu một lần gấp
      ], 'Mỗi lần gấp đôi, nếp gấp ở trung điểm nên độ dài còn một nửa: 24 → 12 → 6 → 3 (cm).', 'Each fold is at a midpoint, so the length is halved: 24 → 12 → 6 → 3 cm.')
    ] }
  ];

  /* ---------- tự luận: lời giải từng bước kèm điểm từng ý ---------- */
  var written = [
    // tl1 · AC = 5 + 11 = 16; BC = 11 − 5 = 6
    { id: 'tl1', points: 1.5, review: LI,
      prompt: { vi: '**Bài 1** (1,5 điểm). Trên đường thẳng xy có bốn điểm A, O, B, C theo thứ tự như hình. Biết OA = 5 cm, OB = 5 cm, OC = 11 cm.\na) Viết tên hai tia đối nhau gốc A.\nb) O có là trung điểm của đoạn thẳng AB không? Vì sao?\nc) Tính độ dài AC và BC.',
        en: '**Problem 1** (1.5 points). Line xy has four points A, O, B, C in the order shown. OA = 5 cm, OB = 5 cm and OC = 11 cm.\na) Name two opposite rays that start at A.\nb) Is O the midpoint of segment AB? Why?\nc) Find the lengths of AC and BC.' },
      solution: { vi: '• a) Hai tia đối nhau gốc A là tia Ax và tia Ay (0,25 điểm). Viết tia AO, tia AB hoặc tia AC thay cho tia Ay cũng đúng.\n• b) O nằm giữa A và B (0,25 điểm)\n• OA = OB = 5 cm nên O là trung điểm của đoạn thẳng AB (0,25 điểm)\n• c) O nằm giữa A và C nên AC = AO + OC = 5 + 11 = 16 (cm) (0,25 điểm)\n• B nằm giữa O và C nên OB + BC = OC (0,25 điểm)\n• BC = 11 − 5 = 6 (cm) (0,25 điểm)\n• Tự chấm: đúng cả ba câu, câu b nêu đủ hai lí do là **Đúng hết**; câu b chỉ nói OA = OB, hoặc sai một độ dài là **Đúng một phần**; chưa làm được câu nào là **Chưa đúng**.',
        en: '• a) Two opposite rays from A are Ax and Ay (0.25 pts). Writing AO, AB or AC instead of Ay is also right.\n• b) O is between A and B (0.25 pts)\n• OA = OB = 5 cm, so O is the midpoint of segment AB (0.25 pts)\n• c) O is between A and C, so AC = AO + OC = 5 + 11 = 16 cm (0.25 pts)\n• B is between O and C, so OB + BC = OC (0.25 pts)\n• BC = 11 − 5 = 6 cm (0.25 pts)\n• Mark yourself: all three parts right, with both reasons in part b, is **All right**; only OA = OB in part b, or one wrong length, is **Partly right**; no part done is **Not yet right**.' },
      figure: figWritten1 },
    // tl2 · BD = 18, BC = 9, AC = 15, AE = 12, EC = 3, BE = 6
    { id: 'tl2', points: 1.5, review: LI,
      prompt: { vi: '**Bài 2** (1,5 điểm). Các bạn căng thẳng một sợi dây AD dài 24 m để treo đèn. Đèn đỏ treo ở B, nằm giữa A và D, AB = 6 m (xem hình). Đèn vàng treo ở C là trung điểm của BD. Đèn xanh treo ở E là trung điểm của AD.\na) Đèn vàng cách A bao nhiêu mét?\nb) Đèn xanh cách đèn vàng bao nhiêu mét?\nc) E có là trung điểm của đoạn thẳng BC không? Vì sao?',
        en: '**Problem 2** (1.5 points). Some children stretch a straight wire AD, 24 m long, to hang lights. A red light is at B, between A and D, with AB = 6 m (see the picture). A yellow light is at C, the midpoint of BD. A green light is at E, the midpoint of AD.\na) How far is the yellow light from A?\nb) How far is the green light from the yellow light?\nc) Is E the midpoint of segment BC? Why?' },
      solution: { vi: '• a) B nằm giữa A và D nên BD = 24 − 6 = 18 (m) (0,25 điểm)\n• C là trung điểm của BD nên BC = 18 : 2 = 9 (m) (0,25 điểm)\n• AC = AB + BC = 6 + 9 = 15 (m) (0,25 điểm)\n• b) E là trung điểm của AD nên AE = 24 : 2 = 12 (m) (0,25 điểm)\n• E và C cùng nằm trên tia AD, 12 < 15 nên E nằm giữa A và C: EC = 15 − 12 = 3 (m) (0,25 điểm)\n• c) BE = AE − AB = 12 − 6 = 6 (m), khác EC = 3 m, nên E không là trung điểm của BC (0,25 điểm)\n• Tự chấm: đúng cả ba câu là **Đúng hết**; đúng câu a nhưng sai câu b hoặc c là **Đúng một phần**; chưa tính được BD là **Chưa đúng**.',
        en: '• a) B is between A and D, so BD = 24 − 6 = 18 m (0.25 pts)\n• C is the midpoint of BD, so BC = 18 : 2 = 9 m (0.25 pts)\n• AC = AB + BC = 6 + 9 = 15 m (0.25 pts)\n• b) E is the midpoint of AD, so AE = 24 : 2 = 12 m (0.25 pts)\n• E and C are both on ray AD and 12 < 15, so E is between A and C: EC = 15 − 12 = 3 m (0.25 pts)\n• c) BE = AE − AB = 12 − 6 = 6 m, not equal to EC = 3 m, so E is not the midpoint of BC (0.25 pts)\n• Mark yourself: all three parts right is **All right**; part a right but b or c wrong is **Partly right**; BD not found is **Not yet right**.' },
      figure: figWritten2 }
  ];

  KL.mockExams.register({
    id: 'toan6-t3', course: 'toan6', grade: 6, month: 3, minutes: 45,
    title: { vi: 'Thi thử tháng 3 · Toán 6', en: 'March practice test · Grade 6 maths' },
    scope: { vi: 'Chương VIII · Điểm, đường thẳng, tia, đoạn thẳng, trung điểm (Bài 32–35)', en: 'Chapter VIII · Points, lines, rays, segments, midpoints (Lessons 32–35)' },
    intro: [{ vi: 'Trắc nghiệm 7 điểm, tự luận 3 điểm. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'Multiple choice: 7 points. Written problems: 3 points. Do the written ones on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
