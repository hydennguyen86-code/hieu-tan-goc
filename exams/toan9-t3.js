/* Thi thử tháng 3 · Toán 9 (Kết nối tri thức, tập hai): Chương VIII · Xác suất của biến cố trong một số mô hình xác suất đơn giản (Bài 25–26) và Chương IX · Góc nội tiếp (Bài 27).
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 45 phút.
 * Phạm vi và thuật ngữ đối chiếu mục lục SGK và hai bài m9-sample-space, m9-inscribed-angles; câu chữ, số liệu và hình đều tự soạn.
 * Dòng "lỗi" cạnh mỗi phương án sai ghi lỗi ứng với phương án đó; phản hồi chỉ ra chỗ nhầm và việc nên làm tiếp, không đọc đáp số.
 * 12 hình (khung rộng 400, chữ cỡ 20 trở lên, toạ độ tính bằng công thức): q02, q06, q11, q12, q13, q14, q15, q17, q19, q20, q22, tl2.
 * tests/exams-toan9-t3.test.js tính lại mọi đáp số, mọi phương án sai và đo lại các hình.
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
  /** Đường tròn tâm C, bán kính R; điểm ở góc deg (ngược chiều kim đồng hồ tính từ tia Ox). */
  function round(C, R) {
    var g = { C: C, R: R };
    g.at = function (deg, r) { var a = deg * Math.PI / 180; r = r === undefined ? R : r; return [C[0] + r * Math.cos(a), C[1] - r * Math.sin(a)]; };
    g.ring = '<circle class="ring" cx="' + f(C[0]) + '" cy="' + f(C[1]) + '" r="' + f(R) + '" fill="#fff" stroke="' + SOFT + '" stroke-width="3"/>';
    g.name = function (deg, s) { return dot(g.at(deg), INK, 'pt ' + s) + label(g.at(deg, R + 19), s); };
    g.center = function (P) { return dot(C, INK, 'pt O') + label([C[0] + P[0], C[1] + P[1]], 'O'); };
    return g;
  }
  /** Cung nhỏ đánh dấu góc PVQ, bán kính r. */
  function mark(V, P, Q, r, color, cls) {
    function toward(T) { var d = Math.hypot(T[0] - V[0], T[1] - V[1]); return [V[0] + r * (T[0] - V[0]) / d, V[1] + r * (T[1] - V[1]) / d]; }
    var a = toward(P), b = toward(Q), turn = (P[0] - V[0]) * (Q[1] - V[1]) - (P[1] - V[1]) * (Q[0] - V[0]) > 0 ? 1 : 0;
    return '<path class="' + (cls || 'mark') + '" d="M' + a.map(f).join(',') + ' A' + r + ',' + r + ' 0 0 ' + turn + ' ' + b.map(f).join(',') + '" fill="none" stroke="' + (color || RED) + '" stroke-width="4"/>';
  }

  /* ---------- q02: 3 đường từ nhà tới chợ, 4 đường từ chợ tới trường ---------- */
  var figRoads = (function () {
    var s = '', y = 92;
    function roads(x0, x1, bends) { bends.forEach(function (b) { s += '<path class="road" d="M' + x0 + ',' + y + ' Q' + (x0 + x1) / 2 + ',' + (y + b) + ' ' + x1 + ',' + y + '" fill="none" stroke="' + AMBER + '" stroke-width="4"/>'; }); }
    roads(92, 158, [-110, 0, 110]); roads(242, 308, [-130, -44, 44, 130]);
    [[50, 'Nhà', 'Home'], [200, 'Chợ', 'Market'], [350, 'Trường', 'School']].forEach(function (v) {
      s += '<rect x="' + (v[0] - 42) + '" y="' + (y - 22) + '" width="84" height="44" rx="10" fill="' + FILL + '" stroke="' + BLUE + '" stroke-width="3"/>' + label([v[0], y], v[1], {}, v[2]);
    });
    return fig(184, s, 'Sơ đồ đường đi: nhà, chợ, trường. Giữa nhà và chợ có 3 con đường, giữa chợ và trường có 4 con đường.', 'A road map: home, market, school. There are 3 roads between home and the market and 4 between the market and school.');
  })();

  /* ---------- q06: bảng 6 × 6, tô các ô có số lớn nhất bằng 4 ---------- */
  var figDice = (function () {
    var k = 32, L = 116, T = 42, s = label([L + 4 * k, 22], 'Lần 2', { weight: 600, color: SOFT }, 'Roll 2') + label([62, T + 4 * k], 'Lần 1', { weight: 600, color: SOFT }, 'Roll 1');
    for (var r = 0; r <= 6; r++) for (var c = 0; c <= 6; c++) {
      var on = r && c && Math.max(r, c) === 4;
      s += '<rect class="' + (r && c ? 'cell' + (on ? ' on' : '') : 'head') + '" data-r="' + r + '" data-c="' + c + '" x="' + (L + c * k) + '" y="' + (T + r * k) + '" width="' + k + '" height="' + k + '" fill="' + (on ? '#fbbf24' : r && c ? '#fff' : FILL) + '" stroke="' + SOFT + '" stroke-width="1.5"/>';
      if (!r !== !c) s += label([L + (c + 0.5) * k, T + (r + 0.5) * k], String(r || c));
    }
    return fig(280, s, 'Bảng 36 ô, hàng là số chấm lần 1, cột là số chấm lần 2. Các ô tô màu: hàng 1, 2, 3 ở cột 4 và hàng 4 ở các cột 1, 2, 3, 4.', 'A table of 36 cells: rows show roll 1, columns show roll 2. Shaded cells: rows 1, 2, 3 in column 4, and row 4 in columns 1, 2, 3, 4.');
  })();

  /* ---------- q11: lục giác đều, một cạnh và một đường chéo làm mẫu ---------- */
  var figHexagon = (function () {
    var g = round([200, 118], 88), p = [0, 60, 120, 180, 240, 300].map(function (d) { return g.at(d); });
    return fig(236, poly(p, 'hex', FILL, BLUE) + p.map(function (P) { return dot(P, INK, 'corner'); }).join(''), 'Một lục giác đều với sáu đỉnh được chấm đậm.', 'A regular hexagon with its six vertices marked by dots.');
  })();

  /* ---------- q12: góc nội tiếp MNP ---------- */
  var figArc = (function () {
    var g = round([200, 132], 98), M = g.at(215), N = g.at(100), P = g.at(320);
    return fig(266, g.ring + line(N, M) + line(N, P) + mark(N, M, P, 26) + g.name(215, 'M') + g.name(100, 'N') + g.name(320, 'P'), 'Đường tròn có ba điểm M, N, P. Góc MNP có đỉnh N ở phía trên, hai cạnh NM và NP.', 'A circle with points M, N and P. Angle MNP has its vertex N at the top and sides NM and NP.');
  })();

  /* ---------- q13: ∠ABC = 34° nên cung nhỏ AC là 68° ---------- */
  var figCentral = (function () {
    var g = round([200, 132], 98), A = g.at(236), B = g.at(75), D = g.at(304), O = g.C;
    return fig(266, g.ring + line(B, A) + line(B, D) + line(O, A, { color: BLUE }) + line(O, D, { color: BLUE }) + mark(B, A, D, 34) + mark(O, A, D, 24, BLUE, 'ask') + g.name(236, 'A') + g.name(75, 'B') + g.name(304, 'C') + g.center([18, -9]),
      'Đường tròn tâm O. Góc ABC có đỉnh B trên đường tròn, góc AOC có đỉnh O. Hai góc cùng mở về phía cung nhỏ AC.', 'A circle with centre O. Angle ABC has its vertex B on the circle; angle AOC has its vertex at O. Both open towards the minor arc AC.');
  })();

  /* ---------- q14: cung PQ chứa S là 110°, góc PRQ = 55° ---------- */
  var figTwoSides = (function () {
    var g = round([200, 132], 98), P = g.at(215), Q = g.at(325), R = g.at(95), S = g.at(285);
    return fig(268, g.ring + line(P, Q, { color: SOFT, w: 2, dash: true }) + line(R, P) + line(R, Q) + line(S, P, { color: BLUE }) + line(S, Q, { color: BLUE }) + mark(R, P, Q, 26) + mark(S, P, Q, 20, BLUE, 'ask') + g.name(215, 'P') + g.name(325, 'Q') + g.name(95, 'R') + g.name(285, 'S'),
      'Đường tròn có dây PQ nét đứt. Điểm R nằm ở cung phía trên dây PQ, điểm S nằm ở cung phía dưới.', 'A circle with a dashed chord PQ. Point R is on the arc above PQ and point S is on the arc below.');
  })();

  /* ---------- q15: cung BC = 56°, cung AD = 82°, cung AB = 120°, cung CD = 102° ---------- */
  var figBow = (function () {
    var g = round([200, 132], 98), A = g.at(140), B = g.at(20), D = g.at(-138), C = g.at(-36);
    return fig(266, g.ring + line(A, B) + line(A, C) + line(D, B) + line(D, C) + mark(A, B, C, 34) + mark(B, A, D, 28, AMBER, 'other') + mark(D, B, C, 34, BLUE, 'ask') + g.name(140, 'A') + g.name(20, 'B') + g.name(-36, 'C') + g.name(-138, 'D'),
      'Bốn điểm A, B, C, D theo thứ tự trên đường tròn. Vẽ các dây AB, CD và hai dây AC, BD cắt nhau.', 'Points A, B, C, D lie in this order on a circle. The chords AB and CD are drawn, and the chords AC and BD cross.');
  })();

  /* ---------- q17: mâm tròn, CA = 21, CB = 28; bán kính 17,5 ứng với 105 đơn vị ---------- */
  var figTray = (function () {
    var g = round([200, 134], 105), b = Math.atan2(21, 28) * 180 / Math.PI, c = 180 - 2 * b, A = g.at(180), B = g.at(0), C = g.at(c), t = 15;
    function step(P, d) { var l = Math.hypot(P[0] - C[0], P[1] - C[1]); return [d * (P[0] - C[0]) / l, d * (P[1] - C[1]) / l]; }
    var u = step(A, t), v = step(B, t);
    var s = g.ring + line(C, A, { color: BLUE }) + line(C, B, { color: BLUE }) + line([C[0] + u[0], C[1] + u[1]], [C[0] + u[0] + v[0], C[1] + u[1] + v[1]], { w: 2 }) + line([C[0] + v[0], C[1] + v[1]], [C[0] + u[0] + v[0], C[1] + u[1] + v[1]], { w: 2 });
    s += g.name(180, 'A') + g.name(0, 'B') + g.name(c, 'C') + label([152, 112], '21 cm') + label([230, 116], '28 cm');
    return fig(256, s, 'Chiếc mâm hình tròn. Góc vuông của ê ke đặt tại điểm C trên mép, hai cạnh gặp mép tại A và B. CA = 21 cm, CB = 28 cm.', 'A round tray. The right angle of a set square sits at C on the rim; its sides meet the rim at A and B. CA = 21 cm, CB = 28 cm.');
  })();

  /* ---------- q19: ∠OAB = 25° nên ∠AOB = 130° ---------- */
  var figIsosceles = (function () {
    var g = round([200, 132], 98), A = g.at(205), B = g.at(335), C = g.at(100), O = g.C;
    return fig(260, g.ring + line(A, B) + line(O, A) + line(O, B) + line(C, A, { color: BLUE }) + line(C, B, { color: BLUE }) + mark(A, O, B, 34) + mark(C, A, B, 26, BLUE, 'ask') + g.name(205, 'A') + g.name(335, 'B') + g.name(100, 'C') + g.center([0, -19]),
      'Đường tròn tâm O có ba điểm A, B, C. Vẽ tam giác OAB và hai dây CA, CB. Điểm C nằm trên cung lớn AB.', 'A circle with centre O and points A, B, C. Triangle OAB and the chords CA and CB are drawn. C is on the major arc AB.');
  })();

  /* ---------- q20: AB đường kính, ∠ADC = 32° nên cung AC là 64° ---------- */
  var figDiameter = (function () {
    var g = round([200, 132], 98), A = g.at(180), B = g.at(0), C = g.at(116), D = g.at(-35);
    return fig(268, g.ring + line(A, B) + line(A, C) + line(C, D) + line(A, D) + mark(D, A, C, 34) + mark(A, C, B, 26, BLUE, 'ask') + g.name(180, 'A') + g.name(0, 'B') + g.name(116, 'C') + g.name(-35, 'D') + g.center([-6, -17]),
      'Đường tròn tâm O, đường kính AB. C ở nửa trên, D ở nửa dưới. Vẽ các dây AC, CD, AD.', 'A circle with centre O and diameter AB. C is on the upper half and D on the lower half. The chords AC, CD and AD are drawn.');
  })();

  /* ---------- q22: AB ∥ CD, ∠ABC = 25° ---------- */
  var figParallel = (function () {
    var g = round([200, 124], 98), A = g.at(140), B = g.at(40), C = g.at(190), D = g.at(-10);
    return fig(240, g.ring + line(A, B, { color: BLUE }) + line(C, D, { color: BLUE }) + line(B, C) + mark(B, A, C, 40) + g.name(140, 'A') + g.name(40, 'B') + g.name(190, 'C') + g.name(-10, 'D'),
      'Đường tròn có hai dây AB và CD song song, A và C ở bên trái, B và D ở bên phải. Vẽ thêm dây BC.', 'A circle with parallel chords AB and CD; A and C are on the left, B and D on the right. The chord BC is also drawn.');
  })();

  /* ---------- tl2: AB = 13, AC = 5; D là giao điểm của tia phân giác góc ACB với đường tròn ---------- */
  var figBisector = (function () {
    var g = round([200, 134], 100), c = 180 - 2 * Math.asin(5 / 13) * 180 / Math.PI, A = g.at(180), B = g.at(0), C = g.at(c), D = g.at(-90);
    return fig(268, g.ring + line(A, B) + line(A, C) + line(B, C) + line(C, D, { color: RED }) + g.name(180, 'A') + g.name(0, 'B') + g.name(c, 'C') + g.name(-90, 'D') + g.center([12, 17]),
      'Đường tròn tâm O, đường kính AB. C nằm ở nửa trên, gần A hơn. Tia phân giác của góc ACB gặp đường tròn tại D ở nửa dưới.', 'A circle with centre O and diameter AB. C is on the upper half, nearer to A. The bisector of angle ACB meets the circle again at D on the lower half.');
  })();

  /* ---------- câu hỏi ---------- */
  var SS = 'm9-sample-space', IA = 'm9-inscribed-angles';
  var groups = [
    { title: { vi: 'Phần 1 · Phép thử ngẫu nhiên và không gian mẫu (Bài 25)', en: 'Part 1 · Random experiments and sample spaces (Lesson 25)' }, items: [
      // q01 · nhận biết · chưa biết trước kết quả nhưng liệt kê được mọi kết quả.
      q('q01', 'explain', SS, 'Việc nào là một phép thử ngẫu nhiên?', 'Which of these is a random experiment?', [
        o('Cộng số đo ba góc của một tam giác bất kì', 'Adding up the three angles of any triangle', 'Con thử với vài tam giác. Tổng ấy có thay đổi không?', 'Try a few triangles. Does the total change?'),   // lỗi: thấy chữ "bất kì" thì cho là ngẫu nhiên
        o('Bốc một thẻ trong hộp kín rồi xem tên trên thẻ', 'Drawing a card from a closed box and reading the name on it', 'Trước khi bốc thì chưa biết ra tên nào, nhưng kể được hết các tên có thể ra.', 'Before the draw you do not know which name will come, but you can list all the names.', true),
        o('Xem lịch để biết sau thứ Hai là thứ mấy', 'Checking a calendar to see which day follows Monday', 'Kết quả này có thể khác đi giữa tuần này và tuần sau không?', 'Could the result be different next week?'),   // lỗi: coi việc chưa làm là chưa biết kết quả
        o('Thả viên đá vào cốc nước để xem đá có ướt không', 'Dropping a stone into a glass of water to see if it gets wet', 'Con đoán trước được kết quả mà không cần làm. Vậy nó có ngẫu nhiên không?', 'You can tell the result without doing it. So is it random?')   // lỗi: thấy có làm thí nghiệm là chọn
      ], 'Phép thử ngẫu nhiên có kết quả không đoán chắc được trước khi làm, nhưng biết được tất cả các kết quả có thể xảy ra. Ba việc kia chỉ có một kết quả, biết trước.', 'In a random experiment you cannot be sure of the result beforehand, but you know all the possible results. The other three have just one result, known in advance.'),
      // q02 · thông hiểu, đọc hình · 3 · 4 = 12.
      q('q02', 'connect', SS, 'Mỗi sáng Nga chọn ngẫu nhiên một đường từ nhà tới chợ, rồi một đường từ chợ tới trường (xem hình). Không gian mẫu có bao nhiêu kết quả?', 'Each morning Nga picks at random one road from home to the market, then one from the market to school (see the picture). How many outcomes are in the sample space?', [
        o('7', '7', 'Cách này cộng số đường của hai chặng. Mỗi đường ở chặng đầu ghép được với mấy đường ở chặng sau?', 'This adds the roads of the two parts. How many roads in the second part go with each road in the first?'),   // lỗi: 3 + 4
        o('4', '4', 'Đây mới là số đường của chặng sau. Một kết quả phải gồm cả hai chặng.', 'This counts only the second part. An outcome must cover both parts.'),   // lỗi: chỉ đếm một chặng
        o('12', '12', 'Mỗi đường trong 3 đường đầu ghép với 4 đường sau: 3 · 4.', 'Each of the first 3 roads goes with 4 second roads: 3 · 4.', true),
        o('24', '24', 'Nga chỉ đi một chiều, từ nhà tới trường. Con xem mình có đếm mỗi lối đi hai lần không.', 'Nga travels one way only, from home to school. Did you count each route twice?')   // lỗi: nhân thêm 2 vì tính cả thứ tự
      ], 'Một kết quả là một cặp gồm đường ở chặng đầu và đường ở chặng sau. Có 3 cách chọn chặng đầu, mỗi cách đi với 4 cách chọn chặng sau, nên có 3 · 4 = 12 kết quả.', 'An outcome is a pair: a road for the first part and a road for the second. There are 3 choices, each with 4 choices after it, so 3 · 4 = 12 outcomes.', figRoads),
      // q03 · vận dụng · 8 · 7 : 2 = 28.
      q('q03', 'compute', SS, 'Lấy ngẫu nhiên **cùng lúc** 2 lọ màu trong 8 lọ có màu khác nhau để pha với nhau. Không gian mẫu có bao nhiêu kết quả?', 'Two paint jars are taken at random **together** from 8 jars of different colours, to be mixed. How many outcomes are in the sample space?', [
        o('28', '28', 'Có 8 · 7 cách lấy theo thứ tự, mỗi cặp bị đếm hai lần nên chia 2.', 'There are 8 · 7 ordered ways and each pair is counted twice, so divide by 2.', true),
        o('56', '56', 'Cách này coi đỏ rồi xanh khác với xanh rồi đỏ. Lấy cùng lúc thì hai cách ấy có khác nhau không?', 'This treats red then blue as different from blue then red. Do they differ when the jars are taken together?'),   // lỗi: tính cả thứ tự
        o('64', '64', 'Con xem lại. Một lọ có thể được lấy hai lần trong cùng một lượt không?', 'Check again. Can one jar be taken twice in the same draw?'),   // lỗi: 8 · 8
        o('16', '16', 'Có phải con lấy 8 nhân 2? Con thử đếm xem riêng lọ đỏ ghép được với mấy lọ khác.', 'Did you multiply 8 by 2? Count how many other jars the red one can go with.')   // lỗi: 8 · 2
      ], 'Lọ thứ nhất có 8 cách, lọ thứ hai có 7 cách, được 56 cách theo thứ tự. Lấy cùng lúc nên không kể thứ tự: 56 : 2 = 28 kết quả.', 'There are 8 ways for one jar and 7 for the other, 56 ordered ways. Taken together, order does not matter: 56 : 2 = 28 outcomes.'),
      // q04 · tìm lỗi · lần lượt, không trả lại: MN, MP, NM, NP, PM, PN.
      q('q04', 'find-error', SS, 'Có ba thẻ ghi M, N, P. Hà lấy ngẫu nhiên **lần lượt** hai thẻ, không trả lại, rồi ghi các chữ theo thứ tự lấy ra. Hà viết Ω = {MN; MP; NP}. Hà sai ở đâu?', 'There are three cards M, N and P. Ha draws two cards at random **one after the other**, without putting any back, and writes the letters in the order drawn. Ha writes Ω = {MN; MP; NP}. What is wrong?', [
        o('Thiếu các kết quả MM, NN, PP', 'MM, NN and PP are missing', 'Thẻ lấy ra không được trả lại. Lần sau có lấy lại đúng thẻ ấy được không?', 'A drawn card is not put back. Can the same card come out again?'),   // lỗi: tính như có trả lại
        o('Thiếu kết quả MNP', 'The outcome MNP is missing', 'Mỗi lần thử chỉ lấy mấy thẻ? Con đếm số chữ trong một kết quả.', 'How many cards are drawn in one trial? Count the letters in an outcome.'),   // lỗi: liệt kê cả ba thẻ
        o('Thừa kết quả NP', 'The outcome NP should not be there', 'Con thử lấy N trước rồi lấy P sau. Có được không?', 'Try drawing N first and then P. Is that possible?'),   // lỗi: nghĩ kết quả nào cũng phải có M
        o('Thiếu các kết quả NM, PM, PN', 'NM, PM and PN are missing', 'Lấy lần lượt và ghi theo thứ tự nên MN khác NM.', 'The cards come one after the other and order is written down, so MN differs from NM.', true)
      ], 'Lần đầu có 3 cách, lần sau còn 2 cách nên có 6 kết quả: Ω = {MN; MP; NM; NP; PM; PN}.', 'There are 3 ways for the first draw and 2 for the second, so 6 outcomes: Ω = {MN; MP; NM; NP; PM; PN}.'),
      // q05 · thông hiểu · 4 bút xanh, 1 bút đen: hai màu không đồng khả năng.
      q('q05', 'explain', SS, 'Hộp có 5 chiếc bút cùng cỡ: 4 bút xanh và 1 bút đen. Quân lấy ngẫu nhiên một bút và nói: “Chỉ có xanh hoặc đen, nên xác suất lấy được bút đen là 1/2.” Vì sao Quân nói chưa đúng?', 'A box holds 5 pens of the same size: 4 blue and 1 black. Quan takes one at random and says, “It is either blue or black, so the probability of black is 1/2.” Why is this wrong?', [
        o('Vì chưa lấy thử nhiều lần để đếm', 'Because he has not tried it many times and counted', 'Lấy thử nhiều lần cho xác suất thực nghiệm. Ở đây con tính được ngay từ số bút trong hộp.', 'Many trials give an experimental probability. Here the pens in the box are enough to work it out.'),   // lỗi: nghĩ phải làm thực nghiệm mới có xác suất
        o('Vì hai kết quả “xanh” và “đen” không đồng khả năng', 'Because “blue” and “black” are not equally likely', 'Mỗi chiếc bút đồng khả năng, mà bút xanh có tới 4 chiếc.', 'Each pen is equally likely, and 4 of them are blue.', true),
        o('Vì bút đen ít hơn nên không thể lấy trúng', 'Because there is only one black pen, so it cannot be drawn', 'Ít hơn thì khó lấy trúng hơn. Nhưng có phải là không thể không?', 'Fewer means less likely. But does it mean impossible?'),   // lỗi: lẫn ít khả năng với không thể
        o('Vì phải lấy số bút đen chia cho số bút xanh', 'Because black pens should be divided by blue pens', 'Mẫu số là số tất cả các kết quả, tính cả bút đen.', 'The denominator is the number of all outcomes, black pen included.')   // lỗi: chia cho phần còn lại
      ], 'Muốn dùng công thức n(A)/n(Ω), các kết quả phải đồng khả năng. Coi mỗi bút là một kết quả thì có 5 kết quả đồng khả năng, trong đó 1 là bút đen, nên xác suất là 1/5.', 'To use n(A)/n(Ω), the outcomes must be equally likely. Take each pen as an outcome: 5 equally likely outcomes, 1 of them black, so the probability is 1/5.')
    ] },
    { title: { vi: 'Phần 2 · Xác suất của biến cố (Bài 26)', en: 'Part 2 · The probability of an event (Lesson 26)' }, items: [
      // q06 · thông hiểu, đọc bảng · max = 4: 7 ô.
      q('q06', 'connect', SS, 'Gieo một con xúc xắc hai lần. Mỗi ô trong bảng là một kết quả. Các ô tô màu là những kết quả thuận lợi cho biến cố nào?', 'A die is rolled twice. Each cell of the table is an outcome. For which event are the shaded cells the favourable outcomes?', [
        o('Số lớn nhất trong hai lần gieo là 4', 'The greatest number in the two rolls is 4', 'Mỗi ô tô màu đều có số 4 và không có số nào lớn hơn 4.', 'Every shaded cell has a 4 and nothing greater than 4.', true),
        o('Có ít nhất một lần gieo ra số 4', 'At least one of the rolls is a 4', 'Con xem ô ở hàng 4, cột 6. Ô này có số 4 mà có được tô không?', 'Look at row 4, column 6. It has a 4, but is it shaded?'),   // lỗi: quên các ô có 5, 6
        o('Cả hai lần đều ra số không quá 4', 'Both rolls are at most 4', 'Con xem ô ở hàng 2, cột 3. Hai số đều không quá 4 mà ô có được tô không?', 'Look at row 2, column 3. Both numbers are at most 4, but is it shaded?'),   // lỗi: quên phải có số 4
        o('Tích hai số chấm bằng 4', 'The product of the two numbers is 4', 'Con nhân hai số của ô ở hàng 3, cột 4 xem được bao nhiêu.', 'Multiply the two numbers for row 3, column 4. What do you get?')   // lỗi: chỉ kiểm ô (1; 4)
      ], 'Các ô tô màu là (1; 4), (2; 4), (3; 4), (4; 4), (4; 3), (4; 2), (4; 1). Ô nào cũng có số 4 và không có số lớn hơn 4. Xác suất của biến cố này là 7/36.', 'The shaded cells are (1, 4), (2, 4), (3, 4), (4, 4), (4, 3), (4, 2), (4, 1). Each has a 4 and nothing greater. The probability of this event is 7/36.', figDice),
      // q07 · vận dụng · 25, 36, 49 trong 40 số.
      q('q07', 'compute', SS, 'Chọn ngẫu nhiên một số tự nhiên từ 21 đến 60, tính cả 21 và 60. Xác suất để số đó là bình phương của một số tự nhiên là bao nhiêu?', 'A whole number is chosen at random from 21 to 60, including 21 and 60. What is the probability that it is the square of a whole number?', [
        o('3/39', '3/39', 'Con đếm lại số tự nhiên từ 21 đến 60. Lấy 60 − 21 là bỏ sót một số.', 'Count the numbers from 21 to 60 again. Taking 60 − 21 leaves one out.'),   // lỗi: 60 − 21 = 39
        o('4/40', '4/40', 'Con liệt kê lại các số bình phương. Có số nào nằm ngoài đoạn từ 21 đến 60 không?', 'List the squares again. Is one of them outside 21 to 60?'),   // lỗi: tính cả 16 hoặc 64
        o('2/40', '2/40', 'Còn sót một số. Con tính 5², 6², 7² xem số nào nằm trong đoạn đã cho.', 'One is missing. Work out 5², 6² and 7² and see which are in the range.'),   // lỗi: bỏ sót một số
        o('3/40', '3/40', 'Có 40 số, trong đó 25, 36 và 49 thoả mãn.', 'There are 40 numbers, and 25, 36 and 49 fit.', true)
      ], 'Từ 21 đến 60 có 60 − 21 + 1 = 40 số. Các số bình phương là 25, 36, 49, tức là 3 số. Xác suất là 3/40.', 'From 21 to 60 there are 60 − 21 + 1 = 40 numbers. The squares are 25, 36 and 49, so 3 numbers. The probability is 3/40.'),
      // q08 · vận dụng · 4/16.
      q('q08', 'real-world', SS, 'Giả sử Nam và Hà mỗi người chọn ngẫu nhiên một trong bốn buổi, từ thứ Hai đến thứ Năm, để trực thư viện. Hai bạn không hỏi nhau. Xác suất để hai bạn chọn trùng buổi là bao nhiêu?', 'Suppose Nam and Ha each pick at random one of four days, Monday to Thursday, for library duty. They do not ask each other. What is the probability that they pick the same day?', [
        o('1/16', '1/16', 'Đây là xác suất để cả hai cùng chọn một buổi định trước, như thứ Hai. Đề có nói trùng vào buổi nào không?', 'This is the probability that both pick one named day, such as Monday. Does the question name the day?'),   // lỗi: chỉ đếm một buổi
        o('3/4', '3/4', 'Đây là xác suất hai bạn chọn khác buổi. Con đọc lại câu hỏi.', 'This is the probability of different days. Read the question again.'),   // lỗi: tính biến cố ngược lại
        o('1/4', '1/4', 'Có 16 cặp buổi, trong đó 4 cặp trùng nhau.', 'There are 16 pairs of days, and in 4 of them the days match.', true),
        o('2/5', '2/5', 'Cách này gộp Nam thứ Hai, Hà thứ Ba với Nam thứ Ba, Hà thứ Hai. Đó là hai kết quả khác nhau.', 'This merges Nam Monday, Ha Tuesday with Nam Tuesday, Ha Monday. Those are two different outcomes.')   // lỗi: 4/10, không kể ai chọn buổi nào
      ], 'Nam có 4 cách, Hà có 4 cách nên có 16 kết quả đồng khả năng. Trùng buổi có 4 kết quả: cùng thứ Hai, thứ Ba, thứ Tư hoặc thứ Năm. Xác suất là 4/16 = 1/4.', 'Nam has 4 choices and Ha has 4, so there are 16 equally likely outcomes. Matching days: 4 outcomes, one for each day. The probability is 4/16 = 1/4.'),
      // q09 · tìm lỗi · 1 + 4, 4 + 1, 2 + 3, 3 + 2: 4/16.
      q('q09', 'find-error', SS, 'Khối tứ diện đều có bốn mặt ghi 1, 2, 3, 4. Tung hai khối, một xanh và một vàng, rồi cộng hai số ở mặt úp xuống. An viết: “Tổng bằng 5 chỉ có 1 + 4 và 2 + 3, nên xác suất là 2/16.” An sai ở đâu?', 'A regular tetrahedron has faces numbered 1, 2, 3, 4. Two of them, one blue and one yellow, are thrown, and the numbers on the faces lying down are added. An writes, “A sum of 5 comes only from 1 + 4 and 2 + 3, so the probability is 2/16.” Where is the mistake?', [
        o('Mẫu số phải là 4 + 4 = 8', 'The denominator should be 4 + 4 = 8', 'Mỗi mặt của khối xanh đi với 4 mặt của khối vàng. Con nhân hay cộng?', 'Each face of the blue one goes with 4 faces of the yellow one. Do you multiply or add?'),   // lỗi: cộng thay vì nhân
        o('An bỏ sót 4 + 1 và 3 + 2', 'An left out 4 + 1 and 3 + 2', 'Xanh 1, vàng 4 khác với xanh 4, vàng 1.', 'Blue 1, yellow 4 is different from blue 4, yellow 1.', true),
        o('An bỏ sót tổng 5 + 0', 'An left out the sum 5 + 0', 'Con đọc lại các số ghi trên mặt. Có số 0 hay số 5 không?', 'Read the numbers on the faces again. Is there a 0 or a 5?'),   // lỗi: tách tổng mà quên các số trên mặt
        o('Mẫu số phải là 16 : 2 = 8', 'The denominator should be 16 : 2 = 8', 'Hai khối khác màu nên không gộp hai kết quả đổi chỗ được. Con xem lại tử số.', 'The two have different colours, so swapped results cannot be merged. Look at the numerator.')   // lỗi: không phân biệt hai khối ở mẫu
      ], 'Trong 16 kết quả, tổng bằng 5 có 4 kết quả: (1; 4), (4; 1), (2; 3), (3; 2). Xác suất là 4/16 = 1/4. Khi mẫu số phân biệt hai khối thì tử số cũng phải phân biệt.', 'Of the 16 outcomes, 4 give a sum of 5: (1, 4), (4, 1), (2, 3), (3, 2). The probability is 4/16 = 1/4. If the denominator tells the two solids apart, the numerator must do so too.'),
      // q10 · đổi dữ kiện · 3/24 = 1/8 thành 3/12 = 1/4.
      q('q10', 'what-if', SS, 'Hộp có 24 thẻ cùng cỡ, ghi các số từ 1 đến 24. Người ta bỏ hết các thẻ ghi số lẻ ra ngoài rồi mới lấy ngẫu nhiên một thẻ. So với lúc chưa bỏ, xác suất lấy được thẻ ghi bội của 8 thay đổi thế nào?', 'A box holds 24 cards of the same size, numbered 1 to 24. All the odd cards are taken out, and then one card is drawn at random. Compared with before, how does the probability of drawing a multiple of 8 change?', [
        o('Tăng gấp 2 lần', 'It becomes 2 times as big', 'Vẫn có 3 thẻ thuận lợi, nhưng số thẻ trong hộp từ 24 còn 12.', 'There are still 3 favourable cards, but the box goes from 24 cards to 12.', true),
        o('Giảm còn một nửa', 'It drops to a half', 'Số thẻ trong hộp giảm một nửa. Khi mẫu số nhỏ đi mà tử số giữ nguyên thì phân số thay đổi thế nào?', 'The number of cards drops to a half. What happens to a fraction when only its denominator gets smaller?'),   // lỗi: thẻ ít đi thì xác suất nhỏ đi
        o('Không thay đổi', 'It does not change', 'Các thẻ ghi 8, 16, 24 vẫn còn đủ. Nhưng con xem lại số kết quả của không gian mẫu.', 'The cards 8, 16 and 24 are all still there. But look again at the size of the sample space.'),   // lỗi: chỉ nhìn tử số
        o('Tăng gấp 3 lần', 'It becomes 3 times as big', 'Số 3 là số thẻ ghi bội của 8. Con tính xác suất trước và sau khi bỏ thẻ rồi so.', 'The 3 is the number of cards with a multiple of 8. Work out the probability before and after, then compare.')   // lỗi: lấy số kết quả thuận lợi làm số lần
      ], 'Bội của 8 là 8, 16, 24. Lúc đầu xác suất là 3/24 = 1/8. Bỏ 12 thẻ số lẻ thì còn 12 thẻ, xác suất là 3/12 = 1/4, gấp 2 lần lúc đầu.', 'The multiples of 8 are 8, 16 and 24. At first the probability is 3/24 = 1/8. With the 12 odd cards gone, 12 are left and the probability is 3/12 = 1/4, which is 2 times as big.'),
      // q11 · vận dụng · 15 đoạn, 6 cạnh, 9 đường chéo.
      q('q11', 'compute', SS, 'Chọn ngẫu nhiên cùng lúc hai đỉnh của hình lục giác đều rồi nối lại. Xác suất để đoạn nối là một đường chéo của lục giác bằng bao nhiêu?', 'Two vertices of the regular hexagon are chosen at random together and joined. What is the probability that the segment is a diagonal of the hexagon?', [
        o('2/5', '2/5', 'Đây là xác suất để đoạn nối là một cạnh. Con đọc lại câu hỏi.', 'This is the probability that the segment is a side. Read the question again.'),   // lỗi: tính cho cạnh
        o('3/10', '3/10', 'Con xem lại mẫu số. Nối A với B và nối B với A có phải hai đoạn khác nhau không?', 'Check the denominator. Are A joined to B and B joined to A two different segments?'),   // lỗi: 9/30, mẫu tính cả thứ tự
        o('1/4', '1/4', 'Con xem lại mẫu số. Hai đỉnh được chọn có thể trùng nhau không?', 'Check the denominator. Can the two chosen vertices be the same one?'),   // lỗi: 9/36
        o('3/5', '3/5', 'Có 15 cách chọn hai đỉnh, 6 cách cho cạnh và 9 cách cho đường chéo.', 'There are 15 ways to choose two vertices: 6 give sides and 9 give diagonals.', true)
      ], 'Số cách chọn hai đỉnh là 6 · 5 : 2 = 15. Trong đó 6 cách cho cạnh nên còn 9 cách cho đường chéo. Xác suất là 9/15 = 3/5.', 'There are 6 · 5 : 2 = 15 ways to choose two vertices. Of these, 6 give sides, leaving 9 for diagonals. The probability is 9/15 = 3/5.', figHexagon)
    ] },
    { title: { vi: 'Phần 3 · Góc ở tâm, góc nội tiếp và cung bị chắn (Bài 27)', en: 'Part 3 · Central angles, inscribed angles and arcs (Lesson 27)' }, items: [
      // q12 · nhận biết, đọc hình · cung MP không chứa đỉnh N.
      q('q12', 'explain', IA, 'Góc nội tiếp MNP trong hình chắn cung nào?', 'Which arc does the inscribed angle MNP in the picture intercept?', [
        o('Cung MP không chứa N', 'The arc MP without N', 'Cung bị chắn nằm bên trong góc và không đi qua đỉnh.', 'The intercepted arc lies inside the angle and does not pass through the vertex.', true),
        o('Cung MP có chứa N', 'The arc MP through N', 'Hai đầu mút đúng rồi. Nhưng cung này đi qua đỉnh của góc, con xem nó có nằm bên trong góc không.', 'The endpoints are right. But this arc passes through the vertex. Does it lie inside the angle?'),   // lỗi: chọn cung chứa đỉnh
        o('Cung MN không chứa P', 'The arc MN without P', 'Cung này có một đầu là đỉnh N. Con tìm cung nối hai điểm còn lại của góc.', 'One end of this arc is the vertex N. Look for the arc joining the other two points.'),   // lỗi: lấy cung căng một cạnh của góc
        o('Cung NP không chứa M', 'The arc NP without M', 'Cung này nằm ở ngoài góc, ngay cạnh NP. Con tô phần bên trong góc rồi xem lại.', 'This arc is outside the angle, next to side NP. Shade the inside of the angle and look again.')   // lỗi: lấy cung nằm ngoài góc
      ], 'Góc MNP có đỉnh N, hai cạnh đi qua M và P. Phần đường tròn nằm bên trong góc là cung MP không chứa N.', 'Angle MNP has vertex N, and its sides pass through M and P. The part of the circle inside the angle is the arc MP that does not contain N.', figArc),
      // q13 · thông hiểu · 2 · 34 = 68.
      q('q13', 'compute', IA, 'Trong hình, ∠ABC = 34°. Góc ở tâm AOC bằng bao nhiêu độ?', 'In the picture, ∠ABC = 34°. What is the central angle AOC?', [
        o('34°', '34°', 'Hai góc cùng chắn một cung nhưng đỉnh ở hai chỗ khác nhau. Con so vai trò của O và B.', 'Both angles intercept the same arc, but their vertices are in different places. Compare O and B.'),   // lỗi: coi hai góc bằng nhau
        o('17°', '17°', 'Con làm ngược chiều rồi. Góc nào bằng nửa góc nào?', 'This goes the wrong way. Which angle is half of which?'),   // lỗi: chia đôi thay vì nhân đôi
        o('68°', '68°', 'Góc ở tâm gấp đôi góc nội tiếp cùng chắn cung nhỏ AC.', 'The central angle is twice the inscribed angle on the same minor arc AC.', true),
        o('146°', '146°', 'Cách này lấy 180° trừ 34°. Hai góc này không kề bù, con xem cung chúng cùng chắn.', 'This takes 34° from 180°. These are not angles on a straight line; look at the arc they share.')   // lỗi: 180 − 34
      ], 'Góc nội tiếp ABC bằng nửa góc ở tâm AOC cùng chắn cung nhỏ AC. Vậy ∠AOC = 2 · 34° = 68°.', 'The inscribed angle ABC is half the central angle AOC on the same minor arc AC. So ∠AOC = 2 · 34° = 68°.', figCentral),
      // q14 · tìm lỗi · ∠PSQ = (360 − 110)/2 = 125.
      q('q14', 'find-error', IA, 'Trong hình, ∠PRQ = 55°. Huy nói: “Góc PSQ cũng chung dây PQ nên ∠PSQ = 55°.” Nhận xét nào đúng?', 'In the picture, ∠PRQ = 55°. Huy says, “Angle PSQ shares the chord PQ, so ∠PSQ = 55° too.” Which comment is right?', [
        o('Huy đúng, vì chung một dây thì góc nội tiếp bằng nhau', 'Huy is right: a shared chord gives equal inscribed angles', 'Dây PQ chia đường tròn thành hai cung. Con tô cung nằm bên trong từng góc rồi so.', 'The chord PQ splits the circle into two arcs. Shade the arc inside each angle and compare.'),   // lỗi: coi chung dây là đủ
        o('Huy sai, vì hai góc chắn hai cung PQ khác nhau', 'Huy is wrong: the angles intercept two different arcs PQ', 'Góc PRQ chắn cung chứa S, còn góc PSQ chắn cung chứa R.', 'Angle PRQ intercepts the arc through S, while angle PSQ intercepts the arc through R.', true),
        o('Huy sai, vì góc PSQ phải bằng một nửa góc PRQ', 'Huy is wrong: angle PSQ should be half of angle PRQ', 'Quan hệ một nửa là giữa góc nội tiếp và góc ở tâm. Ở đây S có phải là tâm không?', 'The half rule links an inscribed angle and a central angle. Is S the centre here?'),   // lỗi: dùng nhầm quan hệ với góc ở tâm
        o('Huy sai, vì góc PSQ không phải góc nội tiếp', 'Huy is wrong: angle PSQ is not an inscribed angle', 'Con xem đỉnh S nằm ở đâu và hai cạnh có chứa dây của đường tròn không.', 'Check where the vertex S is and whether the two sides contain chords.')   // lỗi: nghĩ góc tù thì không phải góc nội tiếp
      ], 'Góc PRQ = 55° chắn cung PQ chứa S, nên cung này là 110°. Góc PSQ chắn cung còn lại, 360° − 110° = 250°, nên ∠PSQ = 125°.', 'Angle PRQ = 55° intercepts the arc PQ through S, so that arc is 110°. Angle PSQ intercepts the other arc, 360° − 110° = 250°, so ∠PSQ = 125°.', figTwoSides),
      // q15 · thông hiểu · ∠BDC và ∠BAC cùng chắn cung BC.
      q('q15', 'connect', IA, 'Bốn điểm A, B, C, D nằm trên một đường tròn như hình, ∠BAC = 28° và ∠ABD = 41°. Góc BDC bằng bao nhiêu độ?', 'Points A, B, C, D lie on a circle as shown, with ∠BAC = 28° and ∠ABD = 41°. What is angle BDC?', [
        o('41°', '41°', 'Góc ABD chắn cung AD. Con xem góc BDC chắn cung nào.', 'Angle ABD intercepts arc AD. Which arc does angle BDC intercept?'),   // lỗi: ghép với góc chắn cung khác
        o('56°', '56°', 'Đây là số đo cung BC. Góc nội tiếp chắn cung ấy thì bằng bao nhiêu phần?', 'This is the measure of arc BC. What part of it is an inscribed angle on that arc?'),   // lỗi: lấy số đo cung
        o('69°', '69°', 'Cách này cộng hai góc đã cho. Con chỉ cần góc chắn cùng cung với góc BDC.', 'This adds the two given angles. You need only the one on the same arc as angle BDC.'),   // lỗi: 28 + 41
        o('28°', '28°', 'Góc BDC và góc BAC cùng chắn cung BC.', 'Angles BDC and BAC intercept the same arc BC.', true)
      ], 'Góc BDC và góc BAC đều là góc nội tiếp chắn cung BC không chứa A và D, nên ∠BDC = ∠BAC = 28°. Số đo góc ABD không cần dùng đến.', 'Angles BDC and BAC are both inscribed angles on the arc BC that contains neither A nor D, so ∠BDC = ∠BAC = 28°. Angle ABD is not needed.', figBow),
      // q16 · đổi dữ kiện · 30 : 2 = 15.
      q('q16', 'what-if', IA, 'Cung bị chắn của một góc nội tiếp rộng thêm 30° thì góc nội tiếp đó lớn thêm bao nhiêu độ?', 'The arc intercepted by an inscribed angle grows by 30°. By how many degrees does the inscribed angle grow?', [
        o('30°', '30°', 'Góc ở tâm mới lớn thêm đúng bằng cung. Con thử với cung 80° rồi cung 110°.', 'It is the central angle that grows by the same amount as the arc. Try an arc of 80° and then 110°.'),   // lỗi: lẫn với góc ở tâm
        o('60°', '60°', 'Con thử với cung 80° rồi cung 110°, tính góc nội tiếp của từng cung.', 'Try an arc of 80° and then 110°, and work out the inscribed angle for each.'),   // lỗi: nhân đôi
        o('15°', '15°', 'Góc nội tiếp bằng nửa cung nên phần tăng thêm cũng bằng nửa.', 'An inscribed angle is half its arc, so its increase is also half.', true),
        o('0°', '0°', 'Góc giữ nguyên khi đỉnh chạy trên cùng một cung. Ở đây chính cung bị chắn thay đổi.', 'The angle stays the same when only the vertex moves along its arc. Here the intercepted arc itself changes.')   // lỗi: lẫn với việc dời đỉnh
      ], 'Góc nội tiếp bằng nửa số đo cung bị chắn. Cung rộng thêm 30° thì góc lớn thêm 30° : 2 = 15°. Ví dụ cung 80° cho góc 40°, cung 110° cho góc 55°.', 'An inscribed angle is half the measure of its arc. If the arc grows by 30°, the angle grows by 30° : 2 = 15°. For example, an 80° arc gives 40° and a 110° arc gives 55°.')
    ] },
    { title: { vi: 'Phần 4 · Vận dụng góc nội tiếp (Bài 27)', en: 'Part 4 · Using inscribed angles (Lesson 27)' }, items: [
      // q17 · đời sống · √(21² + 28²) : 2 = 17,5.
      q('q17', 'real-world', IA, 'Muốn biết cỡ một chiếc mâm tròn, Vy đặt góc vuông của ê ke lên mép mâm tại C như hình. Hai cạnh góc vuông gặp mép tại A và B. Bán kính của mâm là bao nhiêu xăng-ti-mét?', 'To find the size of a round tray, Vy puts the right angle of a set square on the rim at C, as shown. Its two sides meet the rim at A and B. How many centimetres is the radius of the tray?', [
        o('35', '35', 'Đây là độ dài AB. Đoạn AB là gì của đường tròn, và đề hỏi độ dài nào?', 'This is the length AB. What is AB in this circle, and which length is asked for?'),   // lỗi: trả lời đường kính
        o('17,5', '17.5', 'AB là đường kính, dài 35 cm, nên bán kính bằng một nửa.', 'AB is a diameter, 35 cm long, so the radius is half of it.', true),
        o('24,5', '24.5', 'Cách này cộng hai cạnh góc vuông rồi chia đôi. Tam giác vuông tính cạnh huyền bằng cách nào?', 'This adds the two legs and halves the total. How do you find the hypotenuse of a right triangle?'),   // lỗi: (21 + 28) : 2
        o('14', '14', 'Đây là một nửa của CB. CB có đi qua tâm của mâm không?', 'This is half of CB. Does CB pass through the centre of the tray?')   // lỗi: coi dây CB là đường kính
      ], 'Góc nội tiếp ACB vuông nên AB là đường kính. AB = √(21² + 28²) = √1 225 = 35 (cm). Bán kính là 35 : 2 = 17,5 (cm).', 'The inscribed angle ACB is a right angle, so AB is a diameter. AB = √(21² + 28²) = √1 225 = 35 (cm). The radius is 35 : 2 = 17.5 (cm).', figTray),
      // q18 · vận dụng · 360 : 5 : 2 = 36.
      q('q18', 'compute', IA, 'Năm điểm A, B, C, D, E theo thứ tự chia một đường tròn thành năm cung bằng nhau. Góc CAD bằng bao nhiêu độ?', 'Five points A, B, C, D, E, in this order, divide a circle into five equal arcs. What is angle CAD?', [
        o('36°', '36°', 'Cung CD là 72°, góc nội tiếp chắn nó bằng một nửa.', 'Arc CD is 72°, and the inscribed angle on it is half of that.', true),
        o('72°', '72°', 'Đây là số đo của một cung. Đỉnh A nằm trên đường tròn chứ không ở tâm.', 'This is the measure of one arc. The vertex A is on the circle, not at the centre.'),   // lỗi: lấy số đo cung
        o('108°', '108°', 'Đây là góc BAE của ngũ giác. Con xem hai tia AC và AD kẹp cung nào.', 'This is angle BAE of the pentagon. Which arc lies between the rays AC and AD?'),   // lỗi: lấy góc của ngũ giác đều
        o('60°', '60°', 'Tam giác ACD không đều. Con tính số đo cung CD trước.', 'Triangle ACD is not equilateral. Find the measure of arc CD first.')   // lỗi: 180 : 3
      ], 'Mỗi cung là 360° : 5 = 72°. Góc nội tiếp CAD chắn cung nhỏ CD nên bằng 72° : 2 = 36°.', 'Each arc is 360° : 5 = 72°. The inscribed angle CAD intercepts the minor arc CD, so it is 72° : 2 = 36°.'),
      // q19 · vận dụng · (180 − 50)/2 = 65.
      q('q19', 'compute', IA, 'Trong hình, O là tâm và ∠OAB = 25°. Góc ACB bằng bao nhiêu độ?', 'In the picture, O is the centre and ∠OAB = 25°. What is angle ACB?', [
        o('25°', '25°', 'Góc OAB có đỉnh A và một cạnh đi qua tâm. Nó không chắn cùng cung với góc ACB.', 'Angle OAB has vertex A and one side through the centre. It does not intercept the same arc as angle ACB.'),   // lỗi: coi hai góc bằng nhau
        o('130°', '130°', 'Đây là góc ở tâm AOB. Con còn một bước nữa để ra góc nội tiếp.', 'This is the central angle AOB. One more step gives the inscribed angle.'),   // lỗi: dừng ở góc ở tâm
        o('50°', '50°', 'Cách này nhân đôi góc OAB. Con tìm góc AOB từ tam giác cân OAB trước.', 'This doubles angle OAB. Find angle AOB from the isosceles triangle OAB first.'),   // lỗi: 2 · 25
        o('65°', '65°', 'Tam giác OAB cân nên ∠AOB = 130°, góc ACB bằng một nửa.', 'Triangle OAB is isosceles, so ∠AOB = 130°, and angle ACB is half of it.', true)
      ], 'OA = OB nên ∠OBA = 25°, ∠AOB = 180° − 2 · 25° = 130°. Góc nội tiếp ACB chắn cung nhỏ AB nên bằng 130° : 2 = 65°.', 'OA = OB, so ∠OBA = 25° and ∠AOB = 180° − 2 · 25° = 130°. The inscribed angle ACB intercepts the minor arc AB, so it is 130° : 2 = 65°.', figIsosceles),
      // q20 · vận dụng · ∠ABC = 32, ∠CAB = 58.
      q('q20', 'connect', IA, 'Trong hình, AB là đường kính và ∠ADC = 32°. Góc CAB bằng bao nhiêu độ? Con có thể nối thêm B với C.', 'In the picture, AB is a diameter and ∠ADC = 32°. What is angle CAB? You may join B to C.', [
        o('32°', '32°', 'Đây là số đo góc ABC. Con còn phải dùng tam giác ACB.', 'This is angle ABC. You still have to use triangle ACB.'),   // lỗi: dừng ở góc ABC
        o('64°', '64°', 'Đây là số đo cung AC. Góc CAB chắn cung nào?', 'This is the measure of arc AC. Which arc does angle CAB intercept?'),   // lỗi: lấy số đo cung AC
        o('58°', '58°', '∠ABC = 32° và góc ACB vuông, nên góc còn lại là 90° − 32°.', '∠ABC = 32° and angle ACB is a right angle, so the other angle is 90° − 32°.', true),
        o('116°', '116°', 'Đây là số đo cung BC không chứa A. Con nhớ lại góc nội tiếp bằng bao nhiêu phần của cung.', 'This is the measure of the arc BC without A. What part of its arc is an inscribed angle?')   // lỗi: dừng ở cung BC
      ], 'Nối BC. ∠ABC = ∠ADC = 32° vì cùng chắn cung AC. ∠ACB = 90° vì chắn nửa đường tròn. Vậy ∠CAB = 90° − 32° = 58°.', 'Join BC. ∠ABC = ∠ADC = 32° because both intercept arc AC. ∠ACB = 90° because it intercepts a semicircle. So ∠CAB = 90° − 32° = 58°.', figDiameter),
      // q21 · thông hiểu · góc nội tiếp MPN vuông ⇔ MN là đường kính.
      q('q21', 'explain', IA, 'Ba điểm M, N, P nằm trên một đường tròn. Điều nào đủ để chắc chắn MN là đường kính?', 'Points M, N and P lie on a circle. Which fact is enough to be sure that MN is a diameter?', [
        o('PM = PN', 'PM = PN', 'Con vẽ một tam giác đều có ba đỉnh trên đường tròn. Khi đó PM = PN, còn MN có qua tâm không?', 'Draw an equilateral triangle in a circle. Then PM = PN, but does MN pass through the centre?'),   // lỗi: nghĩ cân thì cạnh đáy qua tâm
        o('∠MPN = 90°', '∠MPN = 90°', 'Góc nội tiếp vuông chắn cung 180°, tức là nửa đường tròn.', 'A right inscribed angle intercepts an arc of 180°, a semicircle.', true),
        o('∠MNP = 90°', '∠MNP = 90°', 'Góc này có đỉnh N, chắn cung MP. Vậy đường kính là đoạn nào?', 'This angle has vertex N and intercepts arc MP. So which segment is the diameter?'),   // lỗi: lẫn đỉnh của góc vuông
        o('MN dài hơn cả PM lẫn PN', 'MN is longer than PM and PN', 'Nhiều tam giác có một cạnh dài nhất. Cạnh ấy có luôn đi qua tâm không?', 'Many triangles have one longest side. Does it always pass through the centre?')   // lỗi: thấy dài nhất thì cho là đường kính
      ], 'Góc nội tiếp MPN = 90° thì cung MN không chứa P là 180°, tức là nửa đường tròn, nên MN là đường kính. Ba điều kia có thể xảy ra khi MN không qua tâm.', 'If the inscribed angle MPN = 90°, the arc MN without P is 180°, a semicircle, so MN is a diameter. The other three can happen when MN misses the centre.'),
      // q22 · vận dụng · ∠BCD = ∠ABC = 25 ⇒ cung BD = 50.
      q('q22', 'connect', IA, 'Trong hình, hai dây AB và CD song song với nhau, ∠ABC = 25°. Cung nhỏ BD có số đo bao nhiêu độ?', 'In the picture, the chords AB and CD are parallel and ∠ABC = 25°. What is the measure of the minor arc BD?', [
        o('50°', '50°', '∠BCD = 25° do so le trong, và cung BD gấp đôi góc này.', '∠BCD = 25° as alternate angles, and arc BD is twice that angle.', true),
        o('25°', '25°', 'Đây là số đo góc BCD. Con xem góc nội tiếp và cung nó chắn hơn kém nhau mấy lần.', 'This is angle BCD. How does an inscribed angle compare with its arc?'),   // lỗi: lấy cung bằng góc nội tiếp
        o('12,5°', '12.5°', 'Con đi ngược chiều rồi. Góc nội tiếp bằng nửa cung, vậy cung lớn hơn hay nhỏ hơn góc?', 'This goes the wrong way. An inscribed angle is half its arc, so is the arc bigger or smaller?'),   // lỗi: chia đôi thay vì nhân đôi
        o('155°', '155°', 'Cách này lấy 180° trừ 25°. Hai góc ABC và BCD ở vị trí nào so với hai đường song song?', 'This takes 25° from 180°. How are angles ABC and BCD placed between the parallel lines?')   // lỗi: coi là hai góc trong cùng phía
      ], 'AB ∥ CD nên ∠BCD = ∠ABC = 25° (hai góc so le trong). Góc nội tiếp BCD chắn cung nhỏ BD, vậy cung này là 2 · 25° = 50°.', 'AB ∥ CD, so ∠BCD = ∠ABC = 25° (alternate angles). The inscribed angle BCD intercepts the minor arc BD, so the arc is 2 · 25° = 50°.', figParallel)
    ] }
  ];

  /* ---------- tự luận: lời giải từng bước kèm điểm từng ý ---------- */
  var written = [
    // tl1 · 9 kết quả; hoà 3/9 = 1/3; Bình thắng 3/9; luật mới: An 6/9 = 2/3, Bình 1/3
    { id: 'tl1', points: 1.5, review: SS,
      prompt: { vi: '**Bài 1** (1,5 điểm). An và Bình chơi oẳn tù tì. Mỗi bạn ra ngẫu nhiên kéo (K), búa (B) hoặc giấy (G), khả năng như nhau. Búa thắng kéo, kéo thắng giấy, giấy thắng búa; hai bạn ra giống nhau thì hoà.\na) Viết không gian mẫu của một lần chơi, ghi lựa chọn của An trước. Có bao nhiêu kết quả?\nb) Tính xác suất để hai bạn hoà và xác suất để Bình thắng.\nc) Hai bạn đổi luật: “Nếu hoà thì tính là An thắng.” Luật mới có công bằng không? Vì sao?',
        en: '**Problem 1** (1.5 points). An and Binh play rock, paper, scissors. Each shows scissors (S), rock (R) or paper (P) at random, all equally likely. Rock beats scissors, scissors beat paper, paper beats rock; the same choice is a draw.\na) Write the sample space for one round, with An’s choice first. How many outcomes are there?\nb) Find the probability of a draw and the probability that Binh wins.\nc) They change the rule: “A draw counts as a win for An.” Is the new rule fair? Why?' },
      solution: { vi: '• a) Ω = {KK; KB; KG; BK; BB; BG; GK; GB; GG} (0,25 điểm)\n• Có 3 · 3 = 9 kết quả, đồng khả năng vì mỗi bạn ra ngẫu nhiên (0,25 điểm)\n• b) Hoà có 3 kết quả KK, BB, GG nên xác suất là 3/9 = 1/3 (0,25 điểm)\n• Bình thắng có 3 kết quả KB, BG, GK nên xác suất là 3/9 = 1/3 (0,25 điểm)\n• c) Theo luật mới, An thắng ở 3 kết quả cũ (KG, BK, GB) và 3 kết quả hoà, xác suất là 6/9 = 2/3 (0,25 điểm)\n• Bình vẫn chỉ thắng với xác suất 1/3. Hai xác suất khác nhau nên luật mới không công bằng, An có lợi hơn (0,25 điểm)\n• Tự chấm: đủ cả ba câu là **Đúng hết**; viết đủ 9 kết quả nhưng đếm nhầm số kết quả Bình thắng, hoặc nói không công bằng mà chưa so xác suất, là **Đúng một phần**; chưa viết đủ không gian mẫu là **Chưa đúng**.',
        en: '• a) Ω = {SS; SR; SP; RS; RR; RP; PS; PR; PP} (0.25 pts)\n• There are 3 · 3 = 9 outcomes, equally likely because each player chooses at random (0.25 pts)\n• b) A draw has 3 outcomes, SS, RR, PP, so its probability is 3/9 = 1/3 (0.25 pts)\n• Binh wins in 3 outcomes, SR, RP, PS, so the probability is 3/9 = 1/3 (0.25 pts)\n• c) Under the new rule An wins in the 3 earlier outcomes (SP, RS, PR) and the 3 draws, so the probability is 6/9 = 2/3 (0.25 pts)\n• Binh still wins with probability only 1/3. The two are different, so the new rule is not fair; it favours An (0.25 pts)\n• Mark yourself: all three parts done is **All right**; all 9 outcomes listed but Binh’s wins miscounted, or “not fair” without comparing probabilities, is **Partly right**; an incomplete sample space is **Not yet right**.' } },
    // tl2 · BC = 12; ∠ACD = 45 ⇒ ∠ABD = 45, ∠AOD = 90; AD = √(2 · 6,5²) = √84,5 ≈ 9,2
    { id: 'tl2', points: 1.5, review: IA,
      prompt: { vi: '**Bài 2** (1,5 điểm). Cho đường tròn tâm O, đường kính AB = 13 cm. Điểm C nằm trên đường tròn sao cho AC = 5 cm. Tia phân giác của góc ACB cắt đường tròn tại điểm thứ hai là D (xem hình).\na) Vì sao góc ACB là góc vuông? Tính độ dài BC.\nb) Tính số đo góc ABD và góc AOD.\nc) Tính độ dài AD, làm tròn đến hàng phần mười.',
        en: '**Problem 2** (1.5 points). A circle has centre O and diameter AB = 13 cm. Point C is on the circle with AC = 5 cm. The bisector of angle ACB meets the circle again at D (see the picture).\na) Why is angle ACB a right angle? Find the length BC.\nb) Find angle ABD and angle AOD.\nc) Find the length AD, rounded to one decimal place.' },
      solution: { vi: '• a) Góc ACB là góc nội tiếp chắn nửa đường tròn đường kính AB nên ∠ACB = 90° (0,25 điểm)\n• Theo định lí Pythagore, BC = √(13² − 5²) = √144 = 12 (cm) (0,25 điểm)\n• b) CD là tia phân giác nên ∠ACD = 90° : 2 = 45°. Góc ABD và góc ACD cùng chắn cung AD nên ∠ABD = 45° (0,25 điểm)\n• Góc ở tâm AOD chắn cung nhỏ AD nên ∠AOD = 2 · 45° = 90° (0,25 điểm)\n• c) Tam giác AOD vuông tại O, OA = OD = 13 : 2 = 6,5 (cm), nên AD² = 6,5² + 6,5² = 84,5 (0,25 điểm)\n• AD = √84,5 ≈ 9,2 (cm) (0,25 điểm)\n• Tự chấm: đủ cả ba câu là **Đúng hết**; tính đúng BC nhưng lẫn góc nội tiếp với góc ở tâm ở câu b là **Đúng một phần**; chưa giải thích được vì sao góc ACB vuông là **Chưa đúng**.',
        en: '• a) Angle ACB is an inscribed angle on the semicircle with diameter AB, so ∠ACB = 90° (0.25 pts)\n• By Pythagoras, BC = √(13² − 5²) = √144 = 12 (cm) (0.25 pts)\n• b) CD bisects the angle, so ∠ACD = 90° : 2 = 45°. Angles ABD and ACD intercept the same arc AD, so ∠ABD = 45° (0.25 pts)\n• The central angle AOD intercepts the minor arc AD, so ∠AOD = 2 · 45° = 90° (0.25 pts)\n• c) Triangle AOD is right-angled at O with OA = OD = 13 : 2 = 6.5 (cm), so AD² = 6.5² + 6.5² = 84.5 (0.25 pts)\n• AD = √84.5 ≈ 9.2 (cm) (0.25 pts)\n• Mark yourself: all three parts done is **All right**; BC is right but inscribed and central angles are mixed up in part b is **Partly right**; no reason why angle ACB is a right angle is **Not yet right**.' },
      figure: figBisector }
  ];

  KL.mockExams.register({
    id: 'toan9-t3', course: 'toan9', grade: 9, month: 3, minutes: 45,
    title: { vi: 'Thi thử tháng 3 · Toán 9', en: 'March practice test · Grade 9 maths' },
    scope: { vi: 'Chương VIII · Xác suất của biến cố trong một số mô hình xác suất đơn giản (Bài 25–26); Chương IX · Góc nội tiếp (Bài 27)', en: 'Chapter VIII · Probability in simple models (Lessons 25–26); Chapter IX · Inscribed angles (Lesson 27)' },
    intro: [{ vi: 'Trắc nghiệm 7 điểm, tự luận 3 điểm. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'Multiple choice: 7 points. Written problems: 3 points. Do the written ones on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
