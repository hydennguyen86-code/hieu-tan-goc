/* Thi thử tháng 4 · Toán 9 (Kết nối tri thức, tập hai): Chương IX · Đường tròn ngoại tiếp và nội tiếp, tứ giác nội tiếp, đa giác đều (Bài 28–30).
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 45 phút.
 * Phạm vi và thuật ngữ đối chiếu mục lục SGK và ba bài m9-circum-incircle, m9-cyclic-quad, m9-regular-polygons; câu chữ, số liệu và hình đều tự soạn.
 * Dòng "lỗi" cạnh mỗi phương án sai ghi lỗi ứng với phương án đó; phản hồi chỉ ra chỗ nhầm và việc nên làm tiếp, không đọc đáp số.
 * 12 hình (khung rộng 400, chữ cỡ 20 trở lên, toạ độ tính bằng công thức): q01, q04, q05, q09, q10, q11, q14, q17, q18, q20, tl1, tl2.
 * tests/exams-toan9-t4.test.js tính lại mọi đáp số, các phương án sai dạng số và đo lại các hình.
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
  function arrowHead(P, dx, dy) { return '<path d="M' + f(P[0] - 10 * dx - 6 * dy) + ',' + f(P[1] - 10 * dy - 6 * dx) + ' L' + f(P[0]) + ',' + f(P[1]) + ' L' + f(P[0] - 10 * dx + 6 * dy) + ',' + f(P[1] - 10 * dy + 6 * dx) + '" fill="none" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function mid(P, Q) { return [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2]; }
  function len(P, Q) { return Math.hypot(P[0] - Q[0], P[1] - Q[1]); }
  /** Chân đường vuông góc hạ từ P xuống đường thẳng AB. */
  function foot(P, A, B) { var t = ((P[0] - A[0]) * (B[0] - A[0]) + (P[1] - A[1]) * (B[1] - A[1])) / Math.pow(len(A, B), 2); return [A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])]; }
  /** Chân đường phân giác kẻ từ P xuống cạnh AB: chia AB theo tỉ số PA : PB. */
  function split(P, A, B) { var t = len(P, A) / (len(P, A) + len(P, B)); return [A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])]; }
  /** Tâm đường tròn nội tiếp: trung bình của ba đỉnh theo độ dài cạnh đối diện. */
  function incentre(A, B, C) { var a = len(B, C), b = len(C, A), c = len(A, B), p = a + b + c; return [(a * A[0] + b * B[0] + c * C[0]) / p, (a * A[1] + b * B[1] + c * C[1]) / p]; }
  function toward(V, P, d) { var l = len(V, P); return [V[0] + d * (P[0] - V[0]) / l, V[1] + d * (P[1] - V[1]) / l]; }
  /** Kí hiệu góc vuông tại V, hai cạnh đi về phía P và Q. */
  function square(V, P, Q, d) { var u = toward(V, P, d), v = toward(V, Q, d), w = [u[0] + v[0] - V[0], u[1] + v[1] - V[1]]; return line(u, w, { w: 2 }) + line(v, w, { w: 2 }); }
  /** n vạch ngắn vuông góc ở giữa đoạn PQ: đánh dấu các đoạn bằng nhau. */
  function ticks(P, Q, n) {
    var M = mid(P, Q), l = len(P, Q), d = [(Q[0] - P[0]) / l, (Q[1] - P[1]) / l], s = '';
    for (var i = 0; i < n; i++) { var k = (i - (n - 1) / 2) * 5, X = [M[0] + k * d[0], M[1] + k * d[1]]; s += line([X[0] - 6 * d[1], X[1] + 6 * d[0]], [X[0] + 6 * d[1], X[1] - 6 * d[0]], { w: 2, color: RED }); }
    return s;
  }

  /* ---------- q01: bốn cách vẽ hai đường trong cùng một tam giác ---------- */
  var figLines = (function () {
    var s = line([200, 14], [200, 296], { color: GRID, w: 2 }) + line([14, 155], [386, 155], { color: GRID, w: 2 }), dash = { color: BLUE, w: 2.5, dash: true };
    [0, 1, 2, 3].forEach(function (i) {
      var x = i % 2 ? 222 : 34, y = i < 2 ? 0 : 141, A = [x + 92, y + 40], B = [x, y + 140], C = [x + 144, y + 140];
      s += poly([A, B, C], 'tri', FILL, INK) + label([x - 14, y + 26], 'Hình ' + (i + 1), { anchor: 'start', weight: 600, color: SOFT }, 'Fig. ' + (i + 1));
      if (i === 0) { var D = split(B, A, C), E = split(C, A, B); s += line(B, D, dash) + line(C, E, dash) + mark(B, A, D, 24) + mark(B, D, C, 30) + mark(C, A, E, 20) + mark(C, E, B, 26); }
      if (i === 1) { var M = mid(B, C), N = mid(A, C), O = [M[0], 0], u = [A[1] - C[1], C[0] - A[0]]; O[1] = N[1] + (O[0] - N[0]) / u[0] * u[1]; s += line(M, [M[0], M[1] - 84], dash) + line(N, [N[0] + (O[0] - N[0]) * 1.5, N[1] + (O[1] - N[1]) * 1.5], dash) + square(M, C, [M[0], M[1] - 20], 10) + square(N, C, O, 10) + ticks(B, M, 1) + ticks(M, C, 1) + ticks(A, N, 2) + ticks(N, C, 2); }
      if (i === 2) { var H = foot(A, B, C), K = foot(B, A, C); s += line(A, H, dash) + line(B, K, dash) + square(H, C, A, 10) + square(K, C, B, 10); }
      if (i === 3) { var P = mid(B, C), R = mid(A, C); s += line(A, P, dash) + line(B, R, dash) + ticks(B, P, 1) + ticks(P, C, 1) + ticks(A, R, 2) + ticks(R, C, 2); }
    });
    return fig(300, s, 'Bốn hình vẽ cùng một tam giác, mỗi hình kẻ hai đường nét đứt. Hình 1: mỗi đường chia một góc thành hai phần bằng nhau. Hình 2: mỗi đường vuông góc với một cạnh tại trung điểm. Hình 3: mỗi đường đi từ một đỉnh, vuông góc với cạnh đối diện. Hình 4: mỗi đường nối một đỉnh với trung điểm cạnh đối diện.',
      'Four pictures of the same triangle, each with two dashed lines. Fig. 1: each line cuts an angle into two equal parts. Fig. 2: each line is perpendicular to a side at its midpoint. Fig. 3: each line goes from a vertex, perpendicular to the opposite side. Fig. 4: each line joins a vertex to the midpoint of the opposite side.');
  })();

  /* ---------- q04: kiềng ba chân nhìn từ trên xuống; tam giác đều nội tiếp ---------- */
  var figStand = (function () {
    var g = round([200, 126], 98), A = g.at(90), B = g.at(210), C = g.at(330);
    return fig(248, '<circle class="ring" cx="200" cy="126" r="98" fill="#fff" stroke="' + AMBER + '" stroke-width="8"/>' + line(A, B, { dash: true, w: 2.5 }) + line(B, C, { dash: true, w: 2.5 }) + line(C, A, { dash: true, w: 2.5 }) + [A, B, C].map(function (P) { return '<circle class="leg" cx="' + f(P[0]) + '" cy="' + f(P[1]) + '" r="9" fill="' + INK + '"/>'; }).join('') + label([200, B[1] - 18], '24 cm'),
      'Chiếc kiềng nhìn từ trên xuống: một vòng sắt tròn, ba chân gắn vào vòng tạo thành tam giác đều cạnh 24 cm.', 'A stand seen from above: a round iron ring with three legs on it forming an equilateral triangle of side 24 cm.');
  })();

  /* ---------- q05: góc B = 48°, góc C = 62°; đường tròn nội tiếp tâm I ---------- */
  var figIncentre = (function () {
    var rad = Math.PI / 180, B = [66, 226], C = [334, 226], k = 268 * Math.sin(62 * rad) / Math.sin(70 * rad), A = [B[0] + k * Math.cos(48 * rad), B[1] - k * Math.sin(48 * rad)], I = incentre(A, B, C), r = B[1] - I[1];
    return fig(258, poly([A, B, C], 'tri', FILL, INK) + '<circle class="in" cx="' + f(I[0]) + '" cy="' + f(I[1]) + '" r="' + f(r) + '" fill="#fff" stroke="' + AMBER + '" stroke-width="3"/>' + line(B, I, { color: BLUE }) + line(C, I, { color: BLUE }) + mark(B, C, I, 44) + mark(C, I, B, 38) + dot(I, INK, 'pt I') + label([I[0], I[1] - 18], 'I') + label([A[0], A[1] - 18], 'A') + label([B[0] - 18, B[1] + 4], 'B') + label([C[0] + 18, C[1] + 4], 'C'),
      'Tam giác ABC có đường tròn tâm I tiếp xúc với ba cạnh. Hai đoạn BI và CI được nối, góc IBC và góc ICB được đánh dấu.', 'Triangle ABC with a circle centred at I touching its three sides. BI and CI are drawn; angles IBC and ICB are marked.');
  })();

  /* ---------- q09: bốn tứ giác và đường tròn ---------- */
  var figWhich = (function () {
    var s = line([200, 14], [200, 286], { color: GRID, w: 2 }) + line([14, 150], [386, 150], { color: GRID, w: 2 });
    [0, 1, 2, 3].forEach(function (i) {
      var g = round([i % 2 ? 326 : 130, i < 2 ? 78 : 220], i === 3 ? 38 : 56), p;
      if (i === 0) p = [g.at(150), g.at(40), g.at(-25), g.at(225, 26)];
      if (i === 1) p = [g.at(130), g.at(20), g.at(-70), [g.C[0], g.C[1]]];
      if (i === 2) p = [g.at(155), g.at(60), g.at(-20), g.at(230)];
      if (i === 3) p = [110, 20, -60, 195].map(function (d, j, all) { var e = all[(j + 1) % 4], a = d < e ? d + 360 : d, m = (a + e) / 2; return g.at(m, 38 / Math.cos((a - e) / 2 * Math.PI / 180)); });
      s += g.ring + poly(p, 'quad', 'none', BLUE) + p.map(function (P) { return dot(P, INK, 'v' + (i + 1)); }).join('') + label([i % 2 ? 212 : 18, i < 2 ? 28 : 170], 'Hình ' + (i + 1), { anchor: 'start', weight: 600, color: SOFT }, 'Fig. ' + (i + 1));
    });
    return fig(300, s, 'Bốn hình, mỗi hình có một đường tròn và một tứ giác. Hình 1: ba đỉnh ở trên đường tròn, một đỉnh ở bên trong. Hình 2: ba đỉnh ở trên đường tròn, đỉnh còn lại là tâm. Hình 3: bốn đỉnh ở trên đường tròn. Hình 4: bốn cạnh tiếp xúc với đường tròn, bốn đỉnh ở bên ngoài.',
      'Four pictures, each with a circle and a quadrilateral. Fig. 1: three vertices on the circle and one inside. Fig. 2: three vertices on the circle and the fourth at the centre. Fig. 3: four vertices on the circle. Fig. 4: the four sides touch the circle and the vertices are outside.');
  })();

  /* ---------- q10: ∠A = 108°, ∠C = 72°: cung BAD = 144° ---------- */
  var figOpposite = (function () {
    var g = round([200, 132], 98), A = g.at(105), B = g.at(162), C = g.at(285), D = g.at(18);
    return fig(268, g.ring + poly([A, B, C, D], 'quad', FILL, INK) + mark(A, B, D, 24) + mark(C, B, D, 30, BLUE, 'ask') + g.name(105, 'A') + g.name(162, 'B') + g.name(285, 'C') + g.name(18, 'D'), 'Tứ giác ABCD có bốn đỉnh trên đường tròn; góc A và góc C được đánh dấu.', 'Quadrilateral ABCD with all four vertices on a circle; angles A and C are marked.');
  })();

  /* ---------- q11: ∠BOD = 142°, C trên cung nhỏ BD ---------- */
  var figCentre = (function () {
    var g = round([200, 132], 98), A = g.at(80), B = g.at(199), C = g.at(285), D = g.at(341), O = g.C;
    return fig(268, g.ring + poly([A, B, C, D], 'quad', 'none', INK) + line(O, B, { color: BLUE }) + line(O, D, { color: BLUE }) + mark(O, B, D, 22) + mark(C, B, D, 24, BLUE, 'ask') + g.name(80, 'A') + g.name(199, 'B') + g.name(285, 'C') + g.name(341, 'D') + g.center([0, -18]), 'Tứ giác ABCD nội tiếp đường tròn tâm O. Nối OB, OD. Góc BOD mở về phía C.', 'Quadrilateral ABCD is inscribed in a circle with centre O. OB and OD are drawn. Angle BOD opens towards C.');
  })();

  /* ---------- q14: hình thang nội tiếp, ∠D = 64° ---------- */
  var figTrapezium = (function () {
    var g = round([200, 128], 98), A = g.at(115), B = g.at(65), C = g.at(-13), D = g.at(193);
    return fig(244, g.ring + poly([A, B, C, D], 'quad', FILL, INK) + mark(D, A, C, 30) + mark(C, B, D, 30, BLUE, 'ask') + g.name(115, 'A') + g.name(65, 'B') + g.name(-13, 'C') + g.name(193, 'D'), 'Tứ giác ABCD có bốn đỉnh trên đường tròn, cạnh AB ở trên, song song với cạnh CD ở dưới.', 'Quadrilateral ABCD has its four vertices on a circle; side AB at the top is parallel to side CD at the bottom.');
  })();

  /* ---------- q17: một cạnh AB của đa giác đều và tâm O, ∠OAB = 72° ---------- */
  var figSlice = (function () {
    var g = round([200, 40], 180), A = g.at(252), B = g.at(288), M = g.at(216), N = g.at(324);
    return fig(256, poly([g.C, A, B], 'slice', FILL, INK) + line(toward(A, M, 60), A, { w: 3 }) + line(B, toward(B, N, 60), { w: 3 }) + mark(A, g.C, B, 26) + dot(g.C, INK, 'pt O') + dot(A) + dot(B) + label([224, 34], 'O') + label([A[0] - 8, A[1] + 22], 'A') + label([B[0] + 8, B[1] + 22], 'B'),
      'Một phần của đa giác đều tâm O: tam giác OAB với AB là một cạnh, hai cạnh kề chỉ vẽ một đoạn. Góc OAB được đánh dấu.', 'Part of a regular polygon with centre O: triangle OAB, where AB is a side; the two neighbouring sides are only partly drawn. Angle OAB is marked.');
  })();

  /* ---------- q18: đường robot đi, mỗi bước 2 m rồi rẽ trái 20°; 1 m = 38 đơn vị ---------- */
  var figRobot = (function () {
    var P = [[52, 206]], s = '', i, a, k = 76, rad = Math.PI / 180;
    for (i = 0; i < 4; i++) { a = 20 * i * rad; P.push([P[i][0] + k * Math.cos(a), P[i][1] - k * Math.sin(a)]); }
    for (i = 0; i < 4; i++) s += '<polyline class="step" points="' + f(P[i][0]) + ',' + f(P[i][1]) + ' ' + f(P[i + 1][0]) + ',' + f(P[i + 1][1]) + '" fill="none" stroke="' + BLUE + '" stroke-width="4" stroke-linecap="round"/>';
    var T = [P[1][0] + 100, P[1][1]];
    s += line(P[1], T, { color: SOFT, w: 2, dash: true }) + mark(P[1], T, P[2], 44) + P.map(function (X, j) { return j < 4 ? dot(X, j ? INK : RED) : ''; }).join('') + label([90, 184], '2 m') + label([254, 190], '20°', { color: RED }) + label([20, 236], 'Xuất phát', { anchor: 'start', weight: 600, color: SOFT }, 'Start');
    return fig(258, s, 'Đường đi của robot: bốn đoạn thẳng bằng nhau dài 2 m, sau mỗi đoạn hướng đi lệch sang trái 20° so với hướng cũ.', 'The path of the robot: four equal 2 m segments; after each one the direction turns 20° to the left.');
  })();

  /* ---------- q20: bát giác đều, các đỉnh theo chiều kim đồng hồ ---------- */
  var figOctagon = (function () {
    var g = round([200, 134], 94), p = [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return 112.5 - 45 * i; });
    return fig(268, poly(p.map(function (d) { return g.at(d); }), 'oct', FILL, BLUE) + p.map(function (d, i) { return g.name(d, 'ABCDEFGH'.charAt(i)); }).join('') + g.center([0, -18]) + '<path d="M' + g.at(60, 58).map(f).join(',') + ' A58,58 0 0 1 ' + g.at(-20, 58).map(f).join(',') + '" fill="none" stroke="' + RED + '" stroke-width="3"/>' + arrowHead(g.at(-22, 58), -0.375, 0.927),
      'Bát giác đều ABCDEFGH tâm O, các đỉnh ghi theo chiều kim đồng hồ. Mũi tên cong chỉ chiều kim đồng hồ.', 'Regular octagon ABCDEFGH with centre O; the vertices go clockwise. A curved arrow shows the clockwise direction.');
  })();

  /* ---------- tl1: tam giác vuông tại A, AB = 8, AC = 15; 1 cm = 17 đơn vị ---------- */
  var figRight = (function () {
    var k = 17, A = [72, 188], B = [72, 188 - 8 * k], C = [72 + 15 * k, 188], I = incentre(A, B, C), r = 3 * k;
    return fig(238, poly([A, B, C], 'tri', FILL, INK) + '<circle class="in" cx="' + f(I[0]) + '" cy="' + f(I[1]) + '" r="' + r + '" fill="#fff" stroke="' + AMBER + '" stroke-width="3"/>' + square(A, B, C, 14) + dot(I, INK, 'pt I') + label([I[0] + 14, I[1] - 8], 'I') + label([A[0] - 18, A[1] + 6], 'A') + label([B[0] - 18, B[1]], 'B') + label([C[0] + 18, C[1]], 'C') + label([A[0] - 32, (A[1] + B[1]) / 2], '8 cm') + label([(A[0] + C[0]) / 2, A[1] + 22], '15 cm'),
      'Tam giác ABC vuông tại A, AB = 8 cm, AC = 15 cm, có đường tròn tâm I tiếp xúc với ba cạnh.', 'Triangle ABC with a right angle at A, AB = 8 cm, AC = 15 cm, and a circle centred at I touching its three sides.');
  })();

  /* ---------- tl2: OB = 5, OA = 10, ∠BOC = 120°; 1 cm = 22 đơn vị ---------- */
  var figTangents = (function () {
    var g = round([128, 136], 110), O = g.C, A = [128 + 220, 136], B = g.at(60), C = g.at(300);
    return fig(272, g.ring + line(O, B) + line(O, C) + line(O, A, { dash: true, w: 2.5 }) + line(A, B, { color: BLUE }) + line(A, C, { color: BLUE }) + square(B, O, A, 13) + square(C, O, A, 13) + dot(A, INK, 'far A') + g.name(60, 'B') + g.name(300, 'C') + label([A[0] + 18, A[1]], 'A') + g.center([-16, 0]),
      'Đường tròn tâm O. Từ điểm A ở ngoài kẻ hai tiếp tuyến AB và AC, B và C là tiếp điểm. Nối OA, OB, OC.', 'A circle with centre O. From the point A outside, tangents AB and AC touch the circle at B and C. OA, OB and OC are drawn.');
  })();

  /* ---------- câu hỏi ---------- */
  var CIC = 'm9-circum-incircle', CQ = 'm9-cyclic-quad', RP = 'm9-regular-polygons';
  var groups = [
    { title: { vi: 'Phần 1 · Đường tròn ngoại tiếp tam giác (Bài 28)', en: 'Part 1 · The circumcircle of a triangle (Lesson 28)' }, items: [
      // q01 · nhận biết, đọc hình · giao của các đường trung trực.
      q('q01', 'explain', CIC, 'Trong mỗi hình, chỗ hai đường nét đứt cắt nhau là một điểm đặc biệt của tam giác. Ở hình nào, điểm đó là tâm đường tròn **ngoại tiếp**?', 'In each picture the two dashed lines meet at a special point of the triangle. In which picture is it the centre of the **circumcircle**?', [
        o('Hình 1', 'Fig. 1', 'Hai đường này chia đôi góc, nên chỗ cắt nhau cách đều ba cạnh. Đường tròn ngoại tiếp cần cách đều cái gì?', 'These lines cut angles in half, so the point is equally far from the three sides. What must a circumcentre be equally far from?'),   // lỗi: lẫn với tâm nội tiếp
        o('Hình 2', 'Fig. 2', 'Hai đường nét đứt là hai đường trung trực, nên chỗ cắt nhau cách đều ba đỉnh.', 'The dashed lines are perpendicular bisectors, so the point is equally far from the three vertices.', true),
        o('Hình 3', 'Fig. 3', 'Đây là hai đường cao. Chúng vuông góc với cạnh nhưng có đi qua trung điểm của cạnh không?', 'These are altitudes. They are perpendicular to the sides, but do they pass through the midpoints?'),   // lỗi: chỉ nhìn dấu vuông góc
        o('Hình 4', 'Fig. 4', 'Đây là hai đường trung tuyến. Chúng qua trung điểm nhưng có vuông góc với cạnh không?', 'These are medians. They pass through the midpoints, but are they perpendicular to the sides?')   // lỗi: chỉ nhìn dấu trung điểm
      ], 'Tâm đường tròn ngoại tiếp cách đều ba đỉnh, nên là giao điểm của các đường trung trực. Đường trung trực vừa vuông góc với cạnh, vừa đi qua trung điểm của cạnh, như ở hình 2.', 'The circumcentre is equally far from the three vertices, so it is where the perpendicular bisectors meet. Such a line is perpendicular to a side and passes through its midpoint, as in figure 2.', figLines),
      // q02 · vận dụng · ∠BOC = 104°, ∠OBC = (180 − 104)/2 = 38°.
      q('q02', 'compute', CIC, 'Tam giác nhọn ABC có ∠BAC = 52°. O là tâm đường tròn ngoại tiếp tam giác. Góc OBC bằng bao nhiêu độ?', 'Acute triangle ABC has ∠BAC = 52°. O is the centre of its circumcircle. What is angle OBC?', [
        o('38°', '38°', '∠BOC = 104° và tam giác OBC cân tại O.', '∠BOC = 104° and triangle OBC is isosceles at O.', true),
        o('52°', '52°', 'Góc OBC có đỉnh B và một cạnh đi qua tâm. Nó không chắn cùng cung với góc BAC.', 'Angle OBC has vertex B and one side through the centre. It does not intercept the same arc as angle BAC.'),   // lỗi: coi bằng góc A
        o('76°', '76°', 'Đây là tổng của hai góc đáy trong tam giác cân OBC. Đề hỏi mấy góc?', 'This is the two base angles of the isosceles triangle OBC together. How many of them are asked for?'),   // lỗi: quên chia 2
        o('104°', '104°', 'Đây là góc ở tâm BOC. Con dùng tiếp tam giác cân OBC.', 'This is the central angle BOC. Now use the isosceles triangle OBC.')   // lỗi: dừng ở góc ở tâm
      ], 'Góc ở tâm BOC gấp đôi góc nội tiếp BAC: ∠BOC = 104°. OB = OC nên ∠OBC = (180° − 104°) : 2 = 38°.', 'The central angle BOC is twice the inscribed angle BAC: ∠BOC = 104°. OB = OC, so ∠OBC = (180° − 104°) : 2 = 38°.'),
      // q03 · tìm lỗi · tam giác tù: tâm ngoại tiếp ở ngoài.
      q('q03', 'find-error', CIC, 'Tam giác ABC có ∠A = 115°. Phúc vẽ cẩn thận đường trung trực của AB và của AC, thấy chúng cắt nhau **ngoài** tam giác, liền xoá đi vì nghĩ mình vẽ sai. Nhận xét nào đúng?', 'Triangle ABC has ∠A = 115°. Phuc carefully draws the perpendicular bisectors of AB and AC, sees that they meet **outside** the triangle, and rubs them out, thinking it must be wrong. Which comment is right?', [
        o('Phúc vẽ sai, vì tâm luôn nằm trong tam giác', 'The drawing is wrong: the centre is always inside', 'Tâm đường tròn nội tiếp mới luôn ở trong. Con xem góc A là góc nhọn hay góc tù.', 'It is the incentre that is always inside. Is angle A acute or obtuse?'),   // lỗi: lẫn O với I
        o('Phúc vẽ thiếu, vì phải có đủ ba đường trung trực', 'It is incomplete: all three bisectors are needed', 'Đường thứ ba có đi qua chỗ hai đường kia cắt nhau không? Con nghĩ xem hai đường đã đủ chưa.', 'Does the third line pass through the point where the other two meet? Are two enough?'),   // lỗi: nghĩ hai đường chưa xác định tâm
        o('Phúc vẽ đúng, vì tâm luôn nằm ngoài tam giác', 'The drawing is right: the centre is always outside', 'Con thử với tam giác đều xem tâm nằm ở đâu.', 'Try an equilateral triangle. Where is the centre?'),   // lỗi: mở rộng từ tam giác tù sang mọi tam giác
        o('Phúc vẽ đúng, vì tam giác này có góc tù', 'The drawing is right: this triangle has an obtuse angle', 'Tam giác tù có tâm đường tròn ngoại tiếp nằm ngoài tam giác.', 'An obtuse triangle has its circumcentre outside.', true)
      ], 'Góc 115° là góc tù nên tâm đường tròn ngoại tiếp nằm ngoài tam giác. Phúc không cần xoá. Chỉ khi cả ba góc đều nhọn thì tâm mới ở trong tam giác.', '115° is obtuse, so the circumcentre lies outside the triangle. There was no need to rub it out. The centre is inside only when all three angles are acute.'),
      // q04 · đời sống · R = 24√3/3 = 8√3.
      q('q04', 'real-world', CIC, 'Giả sử chiếc kiềng bếp có ba chân gắn vào một vòng sắt tròn. Ba chân tạo thành tam giác đều cạnh 24 cm như hình. Vòng sắt có bán kính bao nhiêu? Coi vòng sắt và chân kiềng rất mảnh.', 'Suppose a cooking stand has three legs fixed to a round iron ring. The legs form an equilateral triangle of side 24 cm, as shown. What is the radius of the ring? Treat the ring and legs as very thin.', [
        o('4√3 cm', '4√3 cm', 'Đây là bán kính của đường tròn chạm ba cạnh. Vòng sắt đi qua ba đỉnh cơ mà.', 'This is the radius of the circle touching the three sides. The ring passes through the three vertices.'),   // lỗi: dùng a√3/6
        o('12 cm', '12 cm', 'Cách này coi cạnh tam giác là đường kính. Cạnh có đi qua tâm vòng sắt không?', 'This takes a side as the diameter. Does a side pass through the centre of the ring?'),   // lỗi: lấy nửa cạnh
        o('8√3 cm', '8√3 cm', 'Bán kính bằng cạnh nhân √3 rồi chia 3.', 'The radius is the side times √3, divided by 3.', true),
        o('12√3 cm', '12√3 cm', 'Đây là đường cao của tam giác. Tâm chia đường cao thành hai phần, con lấy phần từ tâm tới đỉnh.', 'This is the height of the triangle. The centre splits it into two parts; take the part from the centre to a vertex.')   // lỗi: lấy cả đường cao
      ], 'Vòng sắt là đường tròn ngoại tiếp tam giác đều. R = 24√3 : 3 = 8√3 (cm), khoảng 13,9 cm.', 'The ring is the circumcircle of the equilateral triangle. R = 24√3 : 3 = 8√3 (cm), about 13.9 cm.', figStand)
    ] },
    { title: { vi: 'Phần 2 · Đường tròn nội tiếp tam giác (Bài 28)', en: 'Part 2 · The incircle of a triangle (Lesson 28)' }, items: [
      // q05 · vận dụng, đọc hình · 180 − 2·24 − 2·31 = 70.
      q('q05', 'connect', CIC, 'Trong hình, I là tâm đường tròn nội tiếp tam giác ABC, ∠IBC = 24° và ∠ICB = 31°. Góc BAC bằng bao nhiêu độ?', 'In the picture, I is the centre of the incircle of triangle ABC, ∠IBC = 24° and ∠ICB = 31°. What is angle BAC?', [
        o('125°', '125°', 'Đây là góc BIC. Con tìm cả góc B và góc C của tam giác ABC trước.', 'This is angle BIC. First find the whole angles B and C of triangle ABC.'),   // lỗi: tính góc BIC
        o('70°', '70°', 'BI, CI là hai tia phân giác nên ∠B = 48°, ∠C = 62°.', 'BI and CI are angle bisectors, so ∠B = 48° and ∠C = 62°.', true),
        o('55°', '55°', 'Đây là tổng của hai góc đã cho. Con xem mỗi góc ấy bằng bao nhiêu phần của góc B, góc C.', 'This is the sum of the two given angles. What part of angle B, and of angle C, is each?'),   // lỗi: 24 + 31
        o('110°', '110°', 'Đây là ∠B + ∠C. Ba góc của tam giác cộng lại bằng bao nhiêu?', 'This is ∠B + ∠C. What do the three angles of a triangle add up to?')   // lỗi: dừng ở B + C
      ], 'I nằm trên các tia phân giác nên ∠B = 2 · 24° = 48°, ∠C = 2 · 31° = 62°. Vậy ∠BAC = 180° − 48° − 62° = 70°.', 'I lies on the angle bisectors, so ∠B = 2 · 24° = 48° and ∠C = 2 · 31° = 62°. So ∠BAC = 180° − 48° − 62° = 70°.', figIncentre),
      // q06 · thông hiểu · a√3/6 = 5√3 ⇒ a = 30.
      q('q06', 'compute', CIC, 'Đường tròn nội tiếp một tam giác đều có bán kính 5√3 cm. Cạnh của tam giác dài bao nhiêu?', 'The incircle of an equilateral triangle has radius 5√3 cm. How long is a side of the triangle?', [
        o('15 cm', '15 cm', 'Cách này dùng công thức của bán kính ngoại tiếp. Con thay lại vào r = a√3/6 xem.', 'This uses the formula for the circumradius. Put it back into r = a√3/6.'),   // lỗi: dùng a√3/3
        o('10√3 cm', '10√3 cm', 'Đây là hai lần bán kính nội tiếp, tức là bán kính ngoại tiếp. Đề hỏi độ dài cạnh.', 'This is twice the inradius, which is the circumradius. The question asks for the side.'),   // lỗi: tính R
        o('30 cm', '30 cm', 'r = a√3/6 nên a = 6 · 5√3 : √3.', 'r = a√3/6, so a = 6 · 5√3 : √3.', true),
        o('15√3 cm', '15√3 cm', 'Đây là đường cao của tam giác, bằng ba lần r. Cạnh và đường cao có bằng nhau không?', 'This is the height of the triangle, three times r. Is the side equal to the height?')   // lỗi: tính đường cao 3r
      ], 'Với tam giác đều cạnh a, r = a√3/6. Vậy a√3/6 = 5√3, suy ra a = 30 (cm).', 'For an equilateral triangle of side a, r = a√3/6. So a√3/6 = 5√3, which gives a = 30 (cm).'),
      // q07 · tìm lỗi · chỉ O là trung điểm cạnh huyền.
      q('q07', 'find-error', CIC, 'Bình viết: “Tam giác vuông có cạnh huyền 26 cm. Tâm đường tròn ngoại tiếp và tâm đường tròn nội tiếp đều là trung điểm cạnh huyền.” Phải sửa câu của Bình thế nào?', 'Binh writes, “A right triangle has hypotenuse 26 cm. The centres of its circumcircle and its incircle are both the midpoint of the hypotenuse.” How should this be corrected?', [
        o('Chỉ tâm ngoại tiếp là trung điểm, tâm nội tiếp ở bên trong', 'Only the circumcentre is the midpoint; the incentre is inside', 'Tâm nội tiếp phải cách đều cả ba cạnh, nên không thể nằm trên một cạnh.', 'The incentre must be equally far from all three sides, so it cannot lie on a side.', true),
        o('Chỉ tâm nội tiếp là trung điểm, tâm ngoại tiếp ở bên trong', 'Only the incentre is the midpoint; the circumcentre is inside', 'Nếu tâm nội tiếp nằm trên cạnh huyền thì khoảng cách từ nó tới cạnh ấy là bao nhiêu?', 'If the incentre were on the hypotenuse, how far would it be from that side?'),   // lỗi: đổi ngược hai tâm
        o('Cả hai tâm đều ở bên trong tam giác', 'Both centres are inside the triangle', 'Con vẽ một tam giác vuông rồi tìm điểm cách đều ba đỉnh. Điểm ấy có ở bên trong không?', 'Draw a right triangle and find the point equally far from its vertices. Is it inside?'),   // lỗi: nghĩ tâm ngoại tiếp cũng ở trong
        o('Không cần sửa, vì hai tâm của tam giác vuông trùng nhau', 'No correction: the two centres of a right triangle coincide', 'Hai tâm chỉ trùng nhau ở tam giác đều. Tam giác vuông có đều được không?', 'The centres coincide only in an equilateral triangle. Can a right triangle be equilateral?')   // lỗi: coi hai tâm trùng nhau
      ], 'Trong tam giác vuông, trung điểm cạnh huyền cách đều ba đỉnh, đó là tâm ngoại tiếp. Tâm nội tiếp cách đều ba cạnh và luôn nằm bên trong tam giác.', 'In a right triangle the midpoint of the hypotenuse is equally far from the vertices, so it is the circumcentre. The incentre is equally far from the sides and is always inside.'),
      // q08 · đổi dữ kiện · 6 · √3/6 = √3.
      q('q08', 'what-if', CIC, 'Cạnh của một tam giác đều dài thêm 6 cm, hình vẫn là tam giác đều. Bán kính đường tròn nội tiếp tăng thêm bao nhiêu?', 'The side of an equilateral triangle gets 6 cm longer, and it is still equilateral. By how much does the radius of the incircle grow?', [
        o('6 cm', '6 cm', 'Bán kính bằng cạnh nhân với √3/6. Con thử với cạnh 6 cm rồi 12 cm.', 'The radius is the side times √3/6. Try a side of 6 cm and then 12 cm.'),   // lỗi: tăng bao nhiêu cũng như cạnh
        o('2√3 cm', '2√3 cm', 'Phần tăng này là của bán kính ngoại tiếp. Con xem lại công thức của r.', 'This is the growth of the circumradius. Check the formula for r.'),   // lỗi: dùng a√3/3
        o('3√3 cm', '3√3 cm', 'Phần tăng này là của đường cao. Bán kính nội tiếp chiếm mấy phần đường cao?', 'This is the growth of the height. What part of the height is the inradius?'),   // lỗi: dùng a√3/2
        o('√3 cm', '√3 cm', 'r = a√3/6, nên cạnh thêm 6 cm thì r thêm 6√3/6.', 'r = a√3/6, so 6 cm more on the side adds 6√3/6 to r.', true)
      ], 'Cạnh a cho r = a√3/6. Cạnh a + 6 cho bán kính (a + 6)√3/6 = a√3/6 + √3. Vậy bán kính tăng thêm √3 cm, dù cạnh ban đầu dài bao nhiêu.', 'Side a gives r = a√3/6. Side a + 6 gives (a + 6)√3/6 = a√3/6 + √3. So the radius grows by √3 cm, whatever the first side was.')
    ] },
    { title: { vi: 'Phần 3 · Tứ giác nội tiếp (Bài 29)', en: 'Part 3 · Cyclic quadrilaterals (Lesson 29)' }, items: [
      // q09 · nhận biết, đọc hình · cả bốn đỉnh trên đường tròn.
      q('q09', 'explain', CQ, 'Ở hình nào, tứ giác màu xanh nội tiếp đường tròn?', 'In which picture is the blue quadrilateral inscribed in the circle?', [
        o('Hình 1', 'Fig. 1', 'Con đi qua từng đỉnh của tứ giác. Có đỉnh nào chưa chạm đường tròn không?', 'Go through the vertices one by one. Is there one that does not touch the circle?'),   // lỗi: ba đỉnh trên đường tròn là đủ
        o('Hình 2', 'Fig. 2', 'Một đỉnh của tứ giác này là tâm. Tâm có nằm trên đường tròn không?', 'One vertex here is the centre. Is the centre on the circle?'),   // lỗi: coi tâm thuộc đường tròn
        o('Hình 3', 'Fig. 3', 'Cả bốn đỉnh đều nằm trên đường tròn.', 'All four vertices are on the circle.', true),
        o('Hình 4', 'Fig. 4', 'Ở đây đường tròn chạm bốn cạnh. Tứ giác nội tiếp thì cái gì phải nằm trên đường tròn?', 'Here the circle touches the four sides. In a cyclic quadrilateral, what must be on the circle?')   // lỗi: lẫn đỉnh với cạnh
      ], 'Tứ giác nội tiếp đường tròn khi cả bốn đỉnh nằm trên đường tròn đó. Chỉ hình 3 có đủ bốn đỉnh như vậy.', 'A quadrilateral is inscribed in a circle when all four of its vertices are on the circle. Only figure 3 has all four.', figWhich),
      // q10 · thông hiểu · A + C = 180, A − C = 36.
      q('q10', 'compute', CQ, 'Tứ giác ABCD nội tiếp đường tròn như hình. Góc A lớn hơn góc C 36°. Góc A bằng bao nhiêu độ?', 'Quadrilateral ABCD is inscribed in a circle, as shown. Angle A is 36° larger than angle C. What is angle A?', [
        o('108°', '108°', '∠A + ∠C = 180° và ∠A − ∠C = 36°.', '∠A + ∠C = 180° and ∠A − ∠C = 36°.', true),
        o('72°', '72°', 'Con xem lại trong hai góc A và C, góc nào lớn hơn.', 'Check which of the angles A and C is the larger one.'),   // lỗi: tính góc C
        o('144°', '144°', 'Cách này chỉ lấy 180° trừ 36°. Số 36° là hiệu của hai góc, chưa phải số đo góc C.', 'This just takes 36° from 180°. The 36° is the difference, not the size of angle C.'),   // lỗi: coi góc C = 36
        o('126°', '126°', 'Cách này cộng cả 36° vào 90°. Con thử tính góc C rồi xem hiệu hai góc là bao nhiêu.', 'This adds the whole 36° to 90°. Work out angle C and then see what the difference is.')   // lỗi: 90 + 36
      ], 'Hai góc đối của tứ giác nội tiếp có tổng 180°. Vậy ∠A = (180° + 36°) : 2 = 108° và ∠C = 72°.', 'Opposite angles of a cyclic quadrilateral add up to 180°. So ∠A = (180° + 36°) : 2 = 108° and ∠C = 72°.', figOpposite),
      // q11 · vận dụng, đọc hình · ∠A = 71, ∠C = 109.
      q('q11', 'connect', CQ, 'Tứ giác ABCD nội tiếp đường tròn tâm O, ∠BOD = 142° như hình. Góc BCD bằng bao nhiêu độ?', 'Quadrilateral ABCD is inscribed in a circle with centre O, and ∠BOD = 142° as shown. What is angle BCD?', [
        o('71°', '71°', 'Đây là góc BAD. Con xem góc BCD và góc BAD có chắn cùng một cung không.', 'This is angle BAD. Do angles BCD and BAD intercept the same arc?'),   // lỗi: lấy nửa góc ở tâm
        o('142°', '142°', 'Góc này bằng góc ở tâm đã cho. C nằm trên đường tròn, không ở tâm.', 'This equals the given central angle. C is on the circle, not at the centre.'),   // lỗi: coi bằng góc ở tâm
        o('38°', '38°', 'Cách này lấy 180° trừ góc ở tâm. Tổng 180° là của hai góc đối trong tứ giác ABCD.', 'This takes the central angle from 180°. The sum 180° belongs to opposite angles of ABCD.'),   // lỗi: 180 − 142
        o('109°', '109°', '∠BAD = 71° và góc BCD đối với góc BAD.', '∠BAD = 71°, and angle BCD is opposite angle BAD.', true)
      ], 'Góc nội tiếp BAD chắn cung nhỏ BD nên ∠BAD = 142° : 2 = 71°. ABCD nội tiếp nên ∠BCD = 180° − 71° = 109°.', 'The inscribed angle BAD intercepts the minor arc BD, so ∠BAD = 142° : 2 = 71°. ABCD is cyclic, so ∠BCD = 180° − 71° = 109°.', figCentre),
      // q12 · tìm lỗi · 75 + 100 = 175 ≠ 180.
      q('q12', 'find-error', CQ, 'Tứ giác lồi ABCD có ∠A = 75°, ∠B = 95°, ∠C = 100°, ∠D = 90°. Linh viết: “Bốn góc cộng lại bằng 360° nên ABCD nội tiếp được đường tròn.” Linh sai ở đâu?', 'Convex quadrilateral ABCD has ∠A = 75°, ∠B = 95°, ∠C = 100°, ∠D = 90°. Linh writes, “The four angles add up to 360°, so ABCD is cyclic.” Where is the mistake?', [
        o('Cộng sai, vì tổng bốn góc này khác 360°', 'The sum is wrong: these angles do not add up to 360°', 'Con cộng lại xem. 75 + 95 + 100 + 90 bằng bao nhiêu?', 'Add again. What is 75 + 95 + 100 + 90?'),   // lỗi: không kiểm phép cộng
        o('Tứ giác nào cũng có tổng 360°, phải xét hai góc đối', 'Every quadrilateral has sum 360°; check opposite angles', '∠A + ∠C = 175°, khác 180°.', '∠A + ∠C = 175°, which is not 180°.', true),
        o('Phải xét hai góc kề nhau, như ∠A và ∠B', 'Two neighbouring angles must be checked, such as ∠A and ∠B', 'Hai cung bị chắn phải ghép kín đường tròn. Đó là cung của hai góc kề hay hai góc đối?', 'The two intercepted arcs must fill the circle. Are those the arcs of neighbouring or opposite angles?'),   // lỗi: xét góc kề
        o('Phải có ít nhất hai góc vuông mới nội tiếp được', 'It needs at least two right angles to be cyclic', 'Tứ giác nội tiếp không cần góc vuông. Con nhớ lại điều kiện về tổng hai góc.', 'A cyclic quadrilateral needs no right angle. Recall the condition on the sum of two angles.')   // lỗi: nghĩ phải có góc vuông
      ], 'Tổng bốn góc của tứ giác nào cũng là 360°, nên chưa nói lên điều gì. Phải xét hai góc đối: ∠A + ∠C = 175° khác 180°, vậy ABCD không nội tiếp được.', 'The angles of every quadrilateral add up to 360°, so that tells us nothing. Check opposite angles: ∠A + ∠C = 175°, not 180°, so ABCD is not cyclic.'),
      // q13 · thông hiểu · 10√2/2 = 5√2.
      q('q13', 'compute', CQ, 'Hình vuông có cạnh 10 cm. Đường tròn đi qua bốn đỉnh của hình vuông có bán kính bao nhiêu?', 'A square has side 10 cm. What is the radius of the circle through its four vertices?', [
        o('5√2 cm', '5√2 cm', 'Đường chéo dài 10√2 cm, bán kính bằng một nửa.', 'The diagonal is 10√2 cm long, and the radius is half of it.', true),
        o('5 cm', '5 cm', 'Đường tròn này chạm bốn cạnh. Từ tâm ra tới đỉnh có xa hơn không?', 'That circle touches the four sides. Is it farther from the centre to a vertex?'),   // lỗi: lấy nửa cạnh
        o('10√2 cm', '10√2 cm', 'Đây là đường chéo. Đường chéo là gì của đường tròn này?', 'This is the diagonal. What is the diagonal in this circle?'),   // lỗi: lấy cả đường chéo
        o('10 cm', '10 cm', 'Cách này coi bán kính bằng cạnh. Nếu vậy, tam giác nối tâm với hai đỉnh kề nhau phải là tam giác gì?', 'This takes the radius equal to the side. Then what kind of triangle would the centre make with two neighbouring vertices?')   // lỗi: coi R bằng cạnh
      ], 'Đường chéo của hình vuông là đường kính: √(10² + 10²) = 10√2 (cm). Bán kính là 5√2 (cm), khoảng 7,1 cm.', 'The diagonal of the square is a diameter: √(10² + 10²) = 10√2 (cm). The radius is 5√2 (cm), about 7.1 cm.'),
      // q14 · vận dụng · hình thang nội tiếp là hình thang cân: ∠C = ∠D.
      q('q14', 'connect', CQ, 'Tứ giác ABCD nội tiếp đường tròn, AB song song với CD, ∠D = 64° (xem hình). Góc C bằng bao nhiêu độ?', 'Quadrilateral ABCD is inscribed in a circle, AB is parallel to CD, and ∠D = 64° (see the picture). What is angle C?', [
        o('116°', '116°', 'Đây là góc A, và cũng là góc B. Con đi tiếp một bước để tới góc C.', 'This is angle A, and angle B too. One more step leads to angle C.'),   // lỗi: dừng ở góc A
        o('32°', '32°', 'Quan hệ một nửa là giữa góc nội tiếp và cung. Ở đây con dùng hai góc trong cùng phía và hai góc đối.', 'The half rule links an inscribed angle and its arc. Here use co-interior angles and opposite angles.'),   // lỗi: chia đôi
        o('64°', '64°', '∠A = 180° − 64° = 116°, rồi ∠C = 180° − 116°.', '∠A = 180° − 64° = 116°, and then ∠C = 180° − 116°.', true),
        o('90°', '90°', 'Góc C chỉ vuông khi BD là đường kính. Đề có cho điều đó không?', 'Angle C is a right angle only if BD is a diameter. Is that given?')   // lỗi: coi góc nội tiếp là góc vuông
      ], 'AB ∥ CD nên ∠A = 180° − ∠D = 116°. ABCD nội tiếp nên ∠C = 180° − ∠A = 64°. Vậy hình thang này có hai góc đáy bằng nhau, là hình thang cân.', 'AB ∥ CD, so ∠A = 180° − ∠D = 116°. ABCD is cyclic, so ∠C = 180° − ∠A = 64°. The two base angles are equal, so this trapezoid is isosceles.', figTrapezium),
      // q15 · đời sống · √(21² + 20²) : 2 = 14,5.
      q('q15', 'real-world', CQ, 'Giả sử bãi cỏ hình chữ nhật dài 21 m, rộng 20 m. Vòi phun nước xoay tròn đặt đúng chỗ hai đường chéo cắt nhau. Tia nước phải phun xa ít nhất bao nhiêu mét để tới được cả bốn góc?', 'Suppose a rectangular lawn is 21 m long and 20 m wide. A turning sprinkler stands where the two diagonals cross. At least how many metres must the water reach to get to all four corners?', [
        o('29', '29', 'Đây là cả đường chéo. Vòi phun đứng ở đâu trên đường chéo?', 'This is the whole diagonal. Where on the diagonal is the sprinkler?'),   // lỗi: lấy cả đường chéo
        o('14,5', '14.5', 'Đường chéo dài 29 m, vòi ở chính giữa.', 'The diagonal is 29 m, and the sprinkler is at its middle.', true),
        o('10,5', '10.5', 'Phun xa chừng ấy mới tới giữa cạnh ngắn. Từ vòi tới góc còn xa hơn.', 'That only reaches the middle of a short side. The corners are farther away.'),   // lỗi: nửa chiều dài
        o('20,5', '20.5', 'Cách này cộng hai cạnh rồi chia đôi. Con dùng định lí Pythagore để tìm đường chéo.', 'This adds the two sides and halves the total. Use Pythagoras to find the diagonal.')   // lỗi: (21 + 20) : 2
      ], 'Bốn góc nằm trên đường tròn có tâm là giao điểm hai đường chéo. Đường chéo dài √(21² + 20²) = √841 = 29 (m), nên bán kính là 14,5 (m).', 'The corners lie on a circle centred where the diagonals cross. The diagonal is √(21² + 20²) = √841 = 29 (m), so the radius is 14.5 (m).')
    ] },
    { title: { vi: 'Phần 4 · Đa giác đều và phép quay (Bài 30)', en: 'Part 4 · Regular polygons and rotations (Lesson 30)' }, items: [
      // q16 · nhận biết · bốn cạnh bằng nhau + một góc vuông ⇒ hình vuông.
      q('q16', 'explain', RP, 'Biết thêm điều nào thì chắc chắn tứ giác lồi ABCD là một đa giác đều?', 'Which fact makes it certain that the convex quadrilateral ABCD is a regular polygon?', [
        o('Bốn góc bằng nhau', 'Its four angles are equal', 'Con thử hình chữ nhật dài 5 cm, rộng 2 cm. Bốn góc bằng nhau, còn bốn cạnh thì sao?', 'Try a rectangle 5 cm by 2 cm. The angles are equal, but what about the sides?'),   // lỗi: chỉ xét góc
        o('Bốn cạnh bằng nhau', 'Its four sides are equal', 'Con vẽ một hình thoi có góc 70°. Bốn cạnh bằng nhau, còn bốn góc thì sao?', 'Draw a rhombus with a 70° angle. The sides are equal, but what about the angles?'),   // lỗi: chỉ xét cạnh
        o('Hai đường chéo bằng nhau', 'Its two diagonals are equal', 'Hình thang cân cũng có hai đường chéo bằng nhau. Các cạnh của nó có bằng nhau hết không?', 'An isosceles trapezoid has equal diagonals too. Are all its sides equal?'),   // lỗi: dựa vào đường chéo
        o('Bốn cạnh bằng nhau và có một góc vuông', 'Its four sides are equal and one angle is a right angle', 'Hình thoi có một góc vuông là hình vuông, đủ cả cạnh lẫn góc bằng nhau.', 'A rhombus with a right angle is a square: equal sides and equal angles.', true)
      ], 'Đa giác đều cần cả các cạnh bằng nhau lẫn các góc bằng nhau. Hình thoi có một góc vuông thì cả bốn góc đều vuông, nên là hình vuông, một đa giác đều.', 'A regular polygon needs equal sides and equal angles. A rhombus with one right angle has four right angles, so it is a square, which is regular.'),
      // q17 · thông hiểu, đọc hình · ∠AOB = 36 ⇒ n = 10.
      q('q17', 'compute', RP, 'Hình vẽ một phần của đa giác đều tâm O, AB là một cạnh, ∠OAB = 72°. Đa giác đó có bao nhiêu cạnh?', 'The picture shows part of a regular polygon with centre O. AB is a side and ∠OAB = 72°. How many sides does the polygon have?', [
        o('5', '5', 'Cách này lấy 360° chia cho 72°. Góc 72° ở đây có đỉnh A, không phải góc ở tâm.', 'This divides 360° by 72°. The 72° here is at A, not at the centre.'),   // lỗi: coi góc OAB là góc ở tâm
        o('36', '36', 'Số này là số độ của góc AOB. Còn một phép chia nữa để ra số cạnh.', 'This is the size of angle AOB in degrees. One more division gives the number of sides.'),   // lỗi: dừng ở góc ở tâm
        o('10', '10', '∠AOB = 180° − 2 · 72° = 36°, và 360 : 36 là số cạnh.', '∠AOB = 180° − 2 · 72° = 36°, and 360 : 36 is the number of sides.', true),
        o('20', '20', 'Cách này lấy 360° chia cho 18°. Tam giác OAB cân có mấy góc bằng 72°?', 'This divides 360° by 18°. How many 72° angles does the isosceles triangle OAB have?')   // lỗi: 90 − 72 = 18
      ], 'Tam giác OAB cân tại O nên ∠AOB = 180° − 2 · 72° = 36°. Số cạnh là 360 : 36 = 10.', 'Triangle OAB is isosceles at O, so ∠AOB = 180° − 2 · 72° = 36°. The number of sides is 360 : 36 = 10.', figSlice),
      // q18 · đời sống · góc 160 ⇒ n = 18 ⇒ 36 m.
      q('q18', 'real-world', RP, 'Giả sử một robot cứ đi thẳng 2 m lại rẽ trái 20° như hình, tạo thành một đa giác đều. Đến khi về đúng chỗ xuất phát lần đầu, robot đã đi bao nhiêu mét?', 'Suppose a robot keeps going straight for 2 m and then turning left 20°, as shown, tracing a regular polygon. How many metres has it gone when it first returns to the start?', [
        o('18', '18', 'Đây là số cạnh của đa giác. Mỗi cạnh dài bao nhiêu mét?', 'This is the number of sides. How long is each side?'),   // lỗi: dừng ở số cạnh
        o('36', '36', 'Mỗi góc của đa giác là 160° nên có 18 cạnh, mỗi cạnh 2 m.', 'Each angle of the polygon is 160°, so it has 18 sides of 2 m each.', true),
        o('40', '40', 'Cách này lấy 2 nhân với 20. Số 20 là số độ rẽ, chưa phải số lần đi.', 'This multiplies 2 by 20. The 20 is the turn in degrees, not the number of stretches.'),   // lỗi: 2 · 20
        o('32', '32', 'Cách này lấy 16 cạnh. Số 16 là số tam giác khi chia đa giác từ một đỉnh.', 'This uses 16 sides. The 16 is the number of triangles made from one vertex.')   // lỗi: dùng n − 2
      ], 'Rẽ 20° thì góc của đa giác là 180° − 20° = 160°. Từ 180° − 360°/n = 160° được 360°/n = 20°, n = 18. Quãng đường là 18 · 2 = 36 (m).', 'A 20° turn makes each angle of the polygon 180° − 20° = 160°. From 180° − 360°/n = 160° we get 360°/n = 20°, n = 18. The distance is 18 · 2 = 36 (m).', figRobot),
      // q19 · đổi dữ kiện · 140 − 120 = 20.
      q('q19', 'what-if', RP, 'Khi số cạnh của đa giác đều tăng từ 6 lên 9, mỗi góc của đa giác thay đổi thế nào?', 'The number of sides of a regular polygon goes from 6 to 9. How does each of its angles change?', [
        o('Tăng thêm 20°', 'It grows by 20°', 'Góc của lục giác đều là 120°, của đa giác đều 9 cạnh là 140°.', 'The angle is 120° with 6 sides and 140° with 9 sides.', true),
        o('Giảm đi 20°', 'It shrinks by 20°', 'Thay đổi này là của góc ở tâm. Con tính góc của đa giác trong hai trường hợp rồi so.', 'That is what the central angle does. Work out the angle of the polygon in both cases and compare.'),   // lỗi: lẫn với góc ở tâm
        o('Tăng thêm 60°', 'It grows by 60°', 'Số cạnh gấp rưỡi nhưng góc không gấp rưỡi. Góc của đa giác có thể đạt tới 180° không?', 'The number of sides becomes one and a half times as big, but the angle does not. Can the angle reach 180°?'),   // lỗi: 120 · 1,5 = 180
        o('Không thay đổi', 'It does not change', 'Con tính 180° − 360°/n với n = 6 rồi với n = 9.', 'Work out 180° − 360°/n for n = 6 and then n = 9.')   // lỗi: nghĩ đa giác đều nào cũng có góc như nhau
      ], 'Với 6 cạnh, mỗi góc là 180° − 60° = 120°. Với 9 cạnh, mỗi góc là 180° − 40° = 140°. Góc tăng thêm 20°.', 'With 6 sides each angle is 180° − 60° = 120°. With 9 sides it is 180° − 40° = 140°. The angle grows by 20°.'),
      // q20 · vận dụng, đọc hình · 225 = 5 · 45; D → E → F → G → H → A.
      q('q20', 'compute', RP, 'Bát giác đều ABCDEFGH có tâm O như hình. Phép quay thuận chiều 225° tâm O biến đỉnh nào thành đỉnh A?', 'Regular octagon ABCDEFGH has centre O, as shown. Which vertex is taken to A by the 225° clockwise rotation about O?', [
        o('Đỉnh F', 'Vertex F', 'Đỉnh này là chỗ A đi tới. Đề hỏi đỉnh nào đi tới chỗ của A.', 'This is where A goes. The question asks which vertex goes to A.'),   // lỗi: tìm ảnh của A
        o('Đỉnh E', 'Vertex E', 'Quay 180° thì đỉnh này mới tới A. Con đếm lại số bước trong 225°.', 'It is a 180° turn that takes this vertex to A. Count the steps in 225° again.'),   // lỗi: đếm 4 bước
        o('Đỉnh C', 'Vertex C', 'Từ đỉnh này đi thuận chiều tới A phải qua mấy bước? Con so với 225 : 45.', 'How many clockwise steps are there from this vertex to A? Compare with 225 : 45.'),   // lỗi: đếm 6 bước
        o('Đỉnh D', 'Vertex D', '225° là 5 bước: D → E → F → G → H → A.', '225° is 5 steps: D → E → F → G → H → A.', true)
      ], 'Mỗi bước sang đỉnh kế bên là 360° : 8 = 45°, nên 225° là 5 bước. Lùi 5 bước từ A (H, G, F, E, D) thì gặp D. Phép quay biến D thành A.', 'Each step to the next vertex is 360° : 8 = 45°, so 225° is 5 steps. Going back 5 steps from A (H, G, F, E, D) gives D. The rotation takes D to A.', figOctagon),
      // q21 · đời sống · 8 góc quay 45°, 90°, …, 360°.
      q('q21', 'real-world', RP, 'Giả sử một hộp bánh có miệng và nắp cùng là hình bát giác đều bằng nhau. Mặt trên của nắp có tranh nên không lật úp nắp. Có bao nhiêu cách xoay nắp để đậy khít hộp?', 'Suppose a cake box has an opening and a lid that are equal regular octagons. The lid has a picture on top, so it is not turned over. In how many positions does the lid fit the box exactly?', [
        o('1', '1', 'Con thử xoay nắp 45° quanh tâm. Các cạnh của nắp có khớp với miệng hộp nữa không?', 'Turn the lid 45° about its centre. Do its edges still match the box?'),   // lỗi: nghĩ chỉ có vị trí ban đầu
        o('8', '8', 'Mỗi lần xoay thêm 45° nắp lại khít, đủ một vòng 360° thì về vị trí đầu.', 'The lid fits after every further 45°, until a full 360° brings it back to the first position.', true),
        o('4', '4', 'Cách này chỉ tính các lần xoay 90°. Xoay 45° nắp có khít không?', 'This counts only 90° turns. Does the lid fit after 45°?'),   // lỗi: chỉ tính bội của 90°
        o('16', '16', 'Có phải con tính cả hai chiều? Xoay thuận 45° và xoay ngược 315° cho nắp nằm ở cùng một vị trí.', 'Did you count both directions? Turning 45° one way and 315° the other way puts the lid in the same position.')   // lỗi: nhân đôi vì hai chiều quay
      ], 'Nắp khít khi góc xoay là bội của 360° : 8 = 45°. Trong một vòng có 45°, 90°, …, 360°, tất cả 8 vị trí khác nhau.', 'The lid fits when the turn is a multiple of 360° : 8 = 45°. In one full turn these are 45°, 90°, …, 360°, which makes 8 different positions.'),
      // q22 · tìm lỗi · 72 = 2 · 36.
      q('q22', 'find-error', RP, 'Nga nói: “Muốn đa giác đều 10 cạnh khít chỗ cũ, góc quay nhỏ nhất quanh tâm là 36°. Vì vậy phép quay 72° không giữ nguyên hình này.” Nhận xét nào đúng?', 'Nga says, “The smallest turn about the centre that keeps a regular 10-sided polygon in place is 36°. So a 72° rotation does not keep it unchanged.” Which comment is right?', [
        o('Nga sai, vì 72° là một bội của 36°', 'Nga is wrong: 72° is a multiple of 36°', 'Quay hai lần, mỗi lần 36°, hình vẫn khít.', 'Turning twice by 36° still keeps the polygon in place.', true),
        o('Nga đúng, vì 72° chỉ dùng cho ngũ giác đều', 'Nga is right: 72° works only for a regular pentagon', 'Quay 72° giữ nguyên ngũ giác đều thật. Nhưng một góc quay có thể giữ nguyên nhiều hình không?', 'A 72° turn does keep a regular pentagon. But can one angle work for several shapes?'),   // lỗi: gắn mỗi góc quay với một hình
        o('Nga đúng, vì chỉ có góc nhỏ nhất mới giữ nguyên hình', 'Nga is right: only the smallest angle keeps the shape', 'Con quay 36° rồi quay tiếp 36° nữa. Hình có còn khít không?', 'Turn by 36°, then by 36° again. Is the shape still in place?'),   // lỗi: chỉ nhận góc nhỏ nhất
        o('Nga sai, vì góc quay nhỏ nhất phải là 72°', 'Nga is wrong: the smallest turn must be 72°', 'Con chia 360° cho số cạnh của đa giác này để kiểm tra góc nhỏ nhất.', 'Divide 360° by the number of sides of this polygon to check the smallest turn.')   // lỗi: tính cho ngũ giác
      ], 'Góc nhỏ nhất là 360° : 10 = 36°, Nga nói đúng phần này. Mọi bội của 36° đều giữ nguyên hình, mà 72° = 2 · 36°, nên phép quay 72° cũng giữ nguyên hình.', 'The smallest turn is 360° : 10 = 36°; that part is right. Every multiple of 36° keeps the polygon unchanged, and 72° = 2 · 36°, so a 72° rotation does too.')
    ] }
  ];

  /* ---------- tự luận: lời giải từng bước kèm điểm từng ý ---------- */
  var written = [
    // tl1 · BC = 17, R = 8,5; S = 60, r = 60 : 20 = 3; 60 − 9π ≈ 31,7
    { id: 'tl1', points: 1.5, review: CIC,
      prompt: { vi: '**Bài 1** (1,5 điểm). Tam giác ABC vuông tại A, AB = 8 cm, AC = 15 cm. I là tâm đường tròn nội tiếp, bán kính r (xem hình).\na) Tâm đường tròn ngoại tiếp tam giác nằm ở đâu? Tính bán kính R của đường tròn đó.\nb) Nối I với ba đỉnh, tam giác ABC chia thành ba tam giác nhỏ. Dùng diện tích để tính r.\nc) Tính diện tích phần tam giác nằm ngoài đường tròn nội tiếp. Lấy π ≈ 3,14 và làm tròn đến hàng phần mười.',
        en: '**Problem 1** (1.5 points). Triangle ABC has a right angle at A, AB = 8 cm and AC = 15 cm. I is the centre of the incircle, whose radius is r (see the picture).\na) Where is the centre of the circumcircle? Find its radius R.\nb) Joining I to the vertices splits triangle ABC into three small triangles. Use areas to find r.\nc) Find the area of the part of the triangle outside the incircle. Take π ≈ 3.14 and round to one decimal place.' },
      solution: { vi: '• a) Tam giác ABC vuông tại A nên tâm đường tròn ngoại tiếp là trung điểm của cạnh huyền BC (0,25 điểm)\n• BC = √(8² + 15²) = √289 = 17 (cm), R = 17 : 2 = 8,5 (cm) (0,25 điểm)\n• b) I cách ba cạnh một khoảng bằng r. Ba tam giác IAB, IBC, ICA có diện tích là 8r/2, 17r/2, 15r/2, cộng lại được 20r (0,25 điểm)\n• Diện tích tam giác ABC là 8 · 15 : 2 = 60 (cm²). Vậy 20r = 60, r = 3 (cm) (0,25 điểm)\n• c) Diện tích hình tròn nội tiếp là π · 3² = 9π ≈ 28,26 (cm²) (0,25 điểm)\n• Phần nằm ngoài đường tròn có diện tích 60 − 28,26 = 31,74 ≈ 31,7 (cm²) (0,25 điểm)\n• Tự chấm: đủ cả ba câu là **Đúng hết**; tính đúng R nhưng chưa lập được 20r = 60, hoặc tính nhầm ở câu c, là **Đúng một phần**; chưa chỉ ra được tâm đường tròn ngoại tiếp là **Chưa đúng**. Con tìm r bằng cách khác mà lập luận rõ, vẫn tính là đúng.',
        en: '• a) Triangle ABC has a right angle at A, so the circumcentre is the midpoint of the hypotenuse BC (0.25 pts)\n• BC = √(8² + 15²) = √289 = 17 (cm), R = 17 : 2 = 8.5 (cm) (0.25 pts)\n• b) I is at distance r from each side. Triangles IAB, IBC, ICA have areas 8r/2, 17r/2, 15r/2, which add up to 20r (0.25 pts)\n• The area of triangle ABC is 8 · 15 : 2 = 60 (cm²). So 20r = 60 and r = 3 (cm) (0.25 pts)\n• c) The area of the incircle is π · 3² = 9π ≈ 28.26 (cm²) (0.25 pts)\n• The part outside it has area 60 − 28.26 = 31.74 ≈ 31.7 (cm²) (0.25 pts)\n• Mark yourself: all three parts done is **All right**; R is right but 20r = 60 is not set up, or a slip in part c, is **Partly right**; the circumcentre not found is **Not yet right**. Another clear way to find r is also right.' },
      figure: figRight },
    // tl2 · ABOC nội tiếp; ∠BAC = 60; tam giác ABC đều; R = 5, AB = 5√3 ≈ 8,7
    { id: 'tl2', points: 1.5, review: CQ,
      prompt: { vi: '**Bài 2** (1,5 điểm). Từ điểm A nằm ngoài đường tròn tâm O, kẻ hai tiếp tuyến AB, AC với đường tròn (B, C là hai tiếp điểm). Biết ∠BOC = 120° và OA = 10 cm (xem hình).\na) Vì sao tứ giác ABOC nội tiếp được đường tròn?\nb) Tính góc BAC. Tam giác ABC là tam giác gì?\nc) Tìm tâm và bán kính đường tròn ngoại tiếp tứ giác ABOC, rồi tính độ dài AB (làm tròn đến hàng phần mười).',
        en: '**Problem 2** (1.5 points). From a point A outside a circle with centre O, tangents AB and AC are drawn (B and C are the points of contact). ∠BOC = 120° and OA = 10 cm (see the picture).\na) Why is the quadrilateral ABOC cyclic?\nb) Find angle BAC. What kind of triangle is ABC?\nc) Find the centre and radius of the circumcircle of ABOC, then the length AB (rounded to one decimal place).' },
      solution: { vi: '• a) Tiếp tuyến vuông góc với bán kính tại tiếp điểm nên ∠ABO = ∠ACO = 90° (0,25 điểm)\n• ∠ABO và ∠ACO là hai góc đối, có tổng 180°, nên tứ giác ABOC nội tiếp được đường tròn (0,25 điểm)\n• b) ∠BAC đối ∠BOC nên ∠BAC = 180° − 120° = 60° (0,25 điểm)\n• AB = AC (hai tiếp tuyến cắt nhau tại A) và ∠BAC = 60° nên tam giác ABC đều (0,25 điểm)\n• c) Hai tam giác ABO và ACO vuông, chung cạnh huyền OA, nên tâm là trung điểm của OA và bán kính là 10 : 2 = 5 (cm) (0,25 điểm)\n• Đường tròn này cũng ngoại tiếp tam giác đều ABC, nên AB = 5√3 ≈ 8,7 (cm) (0,25 điểm)\n• Tự chấm: đủ cả ba câu là **Đúng hết**; chứng minh được câu a nhưng còn thiếu câu b hoặc câu c là **Đúng một phần**; chưa chỉ ra được hai góc vuông ở B và C là **Chưa đúng**. Con tính AB bằng sin hoặc cos trong tam giác vuông ABO cũng đúng.',
        en: '• a) A tangent is perpendicular to the radius at the point of contact, so ∠ABO = ∠ACO = 90° (0.25 pts)\n• ∠ABO and ∠ACO are opposite angles with sum 180°, so ABOC is cyclic (0.25 pts)\n• b) ∠BAC is opposite ∠BOC, so ∠BAC = 180° − 120° = 60° (0.25 pts)\n• AB = AC (two tangents from A) and ∠BAC = 60°, so triangle ABC is equilateral (0.25 pts)\n• c) Triangles ABO and ACO are right-angled with the common hypotenuse OA, so the centre is the midpoint of OA and the radius is 10 : 2 = 5 (cm) (0.25 pts)\n• This circle is also the circumcircle of the equilateral triangle ABC, so AB = 5√3 ≈ 8.7 (cm) (0.25 pts)\n• Mark yourself: all three parts done is **All right**; part a proved but part b or c missing is **Partly right**; the right angles at B and C not found is **Not yet right**. Finding AB with sin or cos in the right triangle ABO is also right.' },
      figure: figTangents }
  ];

  KL.mockExams.register({
    id: 'toan9-t4', course: 'toan9', grade: 9, month: 4, minutes: 45,
    title: { vi: 'Thi thử tháng 4 · Toán 9', en: 'April practice test · Grade 9 maths' },
    scope: { vi: 'Chương IX · Đường tròn ngoại tiếp và đường tròn nội tiếp, tứ giác nội tiếp, đa giác đều (Bài 28–30)', en: 'Chapter IX · Circumcircles and incircles, cyclic quadrilaterals, regular polygons (Lessons 28–30)' },
    intro: [{ vi: 'Trắc nghiệm 7 điểm, tự luận 3 điểm. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'Multiple choice: 7 points. Written problems: 3 points. Do the written ones on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
