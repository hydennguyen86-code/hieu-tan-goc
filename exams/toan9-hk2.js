/* Ôn cuối năm · Toán 9 (Kết nối tri thức, tập hai): Chương VI–X (Bài 18–32), cả học kỳ 2.
 * 24 câu trắc nghiệm (7 điểm) + 3 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước), 60 phút.
 * Phạm vi và thuật ngữ đối chiếu SGK Toán 9 tập hai và 12 bài m9-parabola … m9-sphere; câu chữ, số liệu và hình đều tự soạn, không lặp đề toan9-ghk2.
 * 12 bài có 24 kĩ năng, mỗi câu hỏi một kĩ năng: Chương VI 8 câu, VII–VIII 4 câu, IX 8 câu, X 4 câu.
 * Dòng "lỗi" cạnh mỗi phương án sai ghi lỗi thật ứng với phương án đó; phản hồi chỉ ra chỗ cần xem lại, không đọc đáp số.
 * 14 hình (khung rộng 400, chữ cỡ 20 trở lên): q02, q08, q10, q13, q14, q16, q17, q18, q20, q21, q22, q24, tl2, tl3; đều vẽ đúng tỉ lệ, toạ độ tính bằng công thức.
 * tests/exams-toan9-hk2.test.js tính lại mọi đáp số, mọi phương án sai và đo lại các hình.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', SOFT = '#475569', GRID = '#e2e8f0', BLUE = '#1d4ed8', RED = '#dc2626', GREEN = '#15803d', FILL = '#dbeafe';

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

  function arr(pts) { return pts.map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' '); }
  function path(pts, cls, color, w) { return '<polyline class="' + cls + '" points="' + arr(pts) + '" fill="none" stroke="' + color + '" stroke-width="' + (w || 3) + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
  /** Đồ thị y = ax² tính từng điểm; at đổi toạ độ sang điểm trên hình. */
  function parabola(at, a, x0, x1, cls, color) {
    var pts = [], i;
    for (i = 0; i <= 48; i++) { var x = x0 + (x1 - x0) * i / 48; pts.push(at(x, a * x * x)); }
    return path(pts, cls, color);
  }
  /** Điểm trên đường tròn tâm O bán kính r, góc deg tính ngược chiều kim đồng hồ từ tia nằm ngang bên phải. */
  function on(O, r, deg) { var t = deg * Math.PI / 180; return [O[0] + r * Math.cos(t), O[1] - r * Math.sin(t)]; }
  function circle(O, r) { return '<circle class="ring" cx="' + f(O[0]) + '" cy="' + f(O[1]) + '" r="' + f(r) + '" fill="none" stroke="' + BLUE + '" stroke-width="3"/>'; }
  function oval(O, rx, ry, dash) { return '<ellipse cx="' + f(O[0]) + '" cy="' + f(O[1]) + '" rx="' + f(rx) + '" ry="' + ry + '" fill="none" stroke="' + BLUE + '" stroke-width="2"' + (dash ? ' stroke-dasharray="7 6"' : '') + '/>'; }
  function toward(P, Q, d) { var l = Math.hypot(Q[0] - P[0], Q[1] - P[1]); return [P[0] + (Q[0] - P[0]) * d / l, P[1] + (Q[1] - P[1]) * d / l]; }
  /** Kí hiệu góc vuông tại V, hai cạnh đi về phía P và Q. */
  function square(V, P, Q) {
    var a = toward(V, P, 13), b = toward(V, Q, 13), c = [a[0] + b[0] - V[0], a[1] + b[1] - V[1]];
    return '<polyline class="right-angle" points="' + arr([a, c, b]) + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  }
  /** Đường ghi kích thước từ A đến B, nằm ngang hoặc thẳng đứng. */
  function span(A, B, cls) {
    var h = A[1] === B[1], o = { color: SOFT, w: 2 }, dx = h ? 0 : 7, dy = h ? 7 : 0;
    return line(A, B, { color: SOFT, w: 2, cls: cls }) + line([A[0] - dx, A[1] - dy], [A[0] + dx, A[1] + dy], o) + line([B[0] - dx, B[1] - dy], [B[0] + dx, B[1] + dy], o);
  }

  /* ---------- q02: parabol qua P(4; −6), a = −3/8 ---------- */
  var figP = (function () {
    var p = plane(200, 60, 26, [-6, 6], [-7, 1], [], []), P = p.at(4, -6);
    return fig(256, p.svg + parabola(p.at, -3 / 8, -4.2, 4.2, 'graph', BLUE) + dot(P, RED) + label([P[0] + 10, P[1] - 6], 'P(4; −6)', { anchor: 'start', color: RED }, 'P(4, −6)'),
      'Parabol y = ax² đỉnh O, nằm phía dưới trục hoành, đi qua điểm P(4; −6).', 'The parabola y = ax² with vertex O lies below the x-axis and passes through P(4, −6).');
  })();
  /* ---------- q08: sân hình vuông cạnh x, một chiều thêm 6 m, chiều kia bớt 2 m; 1 m = 14 đơn vị, vẽ với x = 9 ---------- */
  var figYard = (function () {
    var k = 14, X = 90, Y = 56, a = 9 * k, w = 15 * k, h = 7 * k;
    var s = poly([[X, Y], [X + w, Y], [X + w, Y + h], [X, Y + h]], 'new', FILL, BLUE);
    s += '<polygon class="old" points="' + arr([[X, Y], [X + a, Y], [X + a, Y + a], [X, Y + a]]) + '" fill="none" stroke="' + RED + '" stroke-width="3" stroke-dasharray="7 6"/>';
    s += label([X - 16, Y + a / 2], 'x', { italic: true, color: RED }) + span([X + a, Y - 14], [X + w, Y - 14]) + label([X + (a + w) / 2, Y - 34], '6 m') + span([X + a + 18, Y + h], [X + a + 18, Y + a]) + label([X + a + 34, Y + (h + a) / 2 + 4], '2 m', { anchor: 'start' });
    s += label([X + 62, Y + h / 2], '105 m²', { color: BLUE });
    return fig(202, s, 'Hình vuông cạnh x vẽ nét đứt. Hình chữ nhật mới dài hơn cạnh hình vuông 6 m, chiều rộng ngắn hơn 2 m, diện tích 105 m².', 'A dashed square of side x. The new rectangle is 6 m longer and 2 m narrower than the square; its area is 105 m².');
  })();
  /* ---------- q10: biểu đồ tần số tương đối ghép nhóm dạng đoạn thẳng ---------- */
  var figHeat = (function () {
    var X = 66, Y = 200, u = 14, k = 3.8, s = '', i, pts;
    for (i = 10; i <= 40; i += 10) s += line([X, Y - i * k], [350, Y - i * k], { color: GRID, w: 1.5 }) + label([X - 9, Y - i * k], String(i), { anchor: 'end', weight: 500, color: SOFT });
    pts = [[22.5, 20], [27.5, 40], [32.5, 30], [37.5, 10]].map(function (p) { return [X + (p[0] - 20) * u, Y - p[1] * k]; });
    pts.forEach(function (P) { s += line([P[0], Y - 5], [P[0], Y + 5], { w: 2 }); });
    s += line([X, Y], [X, 24], { w: 2 }) + tip([X, 24], true) + line([X, Y], [366, Y], { w: 2 }) + tip([366, Y]) + path(pts, 'graph', BLUE);
    pts.forEach(function (P, j) { s += dot(P, BLUE) + label([P[0], Y + 20], ['22,5', '27,5', '32,5', '37,5'][j], { weight: 500, color: SOFT }, ['22.5', '27.5', '32.5', '37.5'][j]); });
    s += label([X + 24, 24], '%') + label([374, Y - 20], '°C');
    return fig(236, s, 'Biểu đồ đoạn thẳng: các điểm ứng với 22,5 °C là 20%; 27,5 °C là 40%; 32,5 °C là 30%; 37,5 °C là 10%.', 'Line chart with points at 22.5 °C, 20%; 27.5 °C, 40%; 32.5 °C, 30%; 37.5 °C, 10%.');
  })();
  /* ---------- q13: góc nội tiếp, góc ở tâm; cung nhỏ AB = 110° ---------- */
  var figArc = (function () {
    var O = [200, 132], r = 100, A = on(O, r, 215), B = on(O, r, 325), C = on(O, r, 80), s = circle(O, r);
    s += line(C, A, { cls: 'ca' }) + line(C, B, { cls: 'cb' }) + line(A, B, { cls: 'ab' }) + line(O, A, { color: GREEN, cls: 'oa' }) + line(O, B, { color: GREEN, cls: 'ob' });
    s += [A, B, C, O].map(function (P) { return dot(P); }).join('') + label(on(O, 120, 215), 'A') + label(on(O, 120, 325), 'B') + label(on(O, 118, 80), 'C') + label([200, 112], 'O');
    return fig(256, s, 'Đường tròn tâm O. Ba điểm A, B, C nằm trên đường tròn; đã nối OA, OB, CA, CB và AB.', 'A circle with centre O. Points A, B, C lie on the circle; OA, OB, CA, CB and AB are drawn.');
  })();
  /* ---------- q14: AB là đường kính, góc CAB = 28°, D ở phía bên kia AB ---------- */
  var figDiam = (function () {
    var O = [200, 130], r = 100, A = on(O, r, 180), B = on(O, r, 0), C = on(O, r, 56), D = on(O, r, 300), s = circle(O, r);
    s += line(A, B, { cls: 'ab' }) + line(A, C, { cls: 'ac' }) + line(A, D, { cls: 'ad' }) + line(C, D, { cls: 'cd' });
    s += [A, B, C, D, O].map(function (P) { return dot(P); }).join('') + label([84, 130], 'A') + label([316, 130], 'B') + label(on(O, 118, 56), 'C') + label(on(O, 118, 300), 'D') + label([200, 148], 'O') + label([168, 116], '28°', { color: RED });
    return fig(258, s, 'Đường tròn tâm O, đường kính AB. C và D nằm trên đường tròn, ở hai phía của AB. Góc CAB bằng 28°.', 'A circle with centre O and diameter AB. C and D lie on the circle on opposite sides of AB. Angle CAB is 28°.');
  })();
  /* ---------- q16: tam giác đều cạnh 18 m, bồn hoa tiếp xúc ba cạnh; 1 m = 10,5 đơn vị ---------- */
  var figLawn = (function () {
    var k = 10.5, a = 18 * k, h = a * Math.sqrt(3) / 2, Y = 200, I = [200, Y - h / 3];
    var s = poly([[200 - a / 2, Y], [200 + a / 2, Y], [200, Y - h]], 'lawn', '#dcfce7', GREEN) + '<circle class="bed" cx="200" cy="' + f(I[1]) + '" r="' + f(h / 3) + '" fill="#fce7f3" stroke="#be185d" stroke-width="3"/>' + dot(I);
    return fig(256, s + span([200 - a / 2, 216], [200 + a / 2, 216]) + label([200, 236], '18 m'), 'Bãi cỏ hình tam giác đều cạnh 18 m, bồn hoa hình tròn tiếp xúc với cả ba cạnh.', 'An equilateral triangular lawn of side 18 m with a round flower bed touching all three sides.');
  })();
  /* ---------- q17: tứ giác nội tiếp, góc A : góc C = 2 : 3 ---------- */
  var figQuad = (function () {
    var O = [200, 130], r = 102, A = on(O, r, 172), B = on(O, r, 72), C = on(O, r, 8), D = on(O, r, 288);
    return fig(260, circle(O, r) + poly([A, B, C, D], 'quad', 'none', INK) + label(on(O, 119, 172), 'A') + label(on(O, 119, 72), 'B') + label(on(O, 119, 8), 'C') + label(on(O, 119, 288), 'D') + label([134, 118], '2x', { color: RED, italic: true }) + label([272, 118], '3x', { color: RED, italic: true }),
      'Tứ giác ABCD nội tiếp đường tròn, góc A ghi 2x, góc C ghi 3x.', 'Quadrilateral ABCD inscribed in a circle; angle A is marked 2x and angle C is marked 3x.');
  })();
  /* ---------- q18: tứ giác có góc A và góc C vuông ---------- */
  var figRight = (function () {
    var O = [200, 128], r = 105, A = on(O, r, 130), B = on(O, r, 180), C = on(O, r, 250), D = on(O, r, 0);
    return fig(260, poly([A, B, C, D], 'quad', FILL, BLUE) + square(A, B, D) + square(C, B, D) + label([A[0] - 6, A[1] - 18], 'A') + label([B[0] - 16, B[1]], 'B') + label([C[0] + 6, C[1] + 18], 'C') + label([D[0] + 16, D[1]], 'D'),
      'Tứ giác ABCD có góc A và góc C là góc vuông.', 'Quadrilateral ABCD with right angles at A and C.');
  })();
  /* ---------- q20: ngũ giác đều ABCDE, các đỉnh ghi theo chiều kim đồng hồ ---------- */
  var figPenta = (function () {
    var O = [200, 138], r = 96, V = [0, 1, 2, 3, 4].map(function (i) { return on(O, r, 90 - 72 * i); }), s = poly(V, 'penta', FILL, BLUE), t = [], i;
    for (i = 0; i <= 20; i++) t.push(on(O, 44, 140 - 5 * i));
    s += path(t, 'turn', RED) + poly([on(O, 44, 28), on(O, 52, 44), on(O, 36, 44)], 'tip', RED) + dot(O) + label([O[0], O[1] + 20], 'O');
    V.forEach(function (P, j) { s += label(on(O, 114, 90 - 72 * j), 'ABCDE'.charAt(j)); });
    return fig(256, s, 'Ngũ giác đều ABCDE tâm O, các đỉnh A, B, C, D, E ghi lần lượt theo chiều kim đồng hồ. Mũi tên chỉ chiều kim đồng hồ.', 'A regular pentagon ABCDE with centre O; A, B, C, D, E are named clockwise. An arrow shows the clockwise direction.');
  })();
  /* ---------- q21: cột hình trụ, 1 m = 56 đơn vị ---------- */
  var figColumn = (function () {
    var k = 56, r = 0.2 * k, Y = 230, T0 = Y - 3.5 * k, s = poly([[200 - r, T0], [200 + r, T0], [200 + r, Y], [200 - r, Y]], 'side', FILL, BLUE) + oval([200, T0], r, 4) + oval([200, Y], r, 4);
    s += span([240, T0], [240, Y], 'tall') + label([254, (T0 + Y) / 2], '3,5 m', { anchor: 'start' }, '3.5 m') + span([200 - r, 250], [200 + r, 250], 'wide') + label([200, 272], '40 cm');
    return fig(292, s, 'Cây cột hình trụ cao 3,5 m, đường kính đáy 40 cm.', 'A cylindrical column 3.5 m tall with base diameter 40 cm.');
  })();
  /* ---------- q22: hình nón cao 15 cm, đường sinh 17 cm; 1 cm = 11 đơn vị ---------- */
  var figCone = (function () {
    var k = 11, S = [200, 24], O = [200, 24 + 15 * k], r = 8 * k;
    var s = oval(O, r, 14) + line(S, [200 - r, O[1]], { color: BLUE }) + line(S, [200 + r, O[1]], { color: BLUE, cls: 'slant' }) + line(S, O, { color: SOFT, w: 2, dash: true, cls: 'height' }) + dot(O);
    s += label([194, 158], '15 cm', { anchor: 'end' }) + label([258, 96], '17 cm', { anchor: 'start' });
    return fig(220, s, 'Hình nón có chiều cao 15 cm và đường sinh 17 cm.', 'A cone with height 15 cm and slant height 17 cm.');
  })();
  /* ---------- q24: chiếc phao, hai nửa hình cầu và một hình trụ; 1 cm = 17 đơn vị ---------- */
  var figFloat = (function () {
    var k = 17, r = 3 * k, X = 47, Y = 78, L = [X + r, Y], R = [X + 18 * k - r, Y], pts = [], i;
    for (i = 0; i <= 30; i++) pts.push(on(L, r, 90 + 6 * i));
    for (i = 0; i <= 30; i++) pts.push(on(R, r, 270 + 6 * i));
    var s = poly(pts, 'float', '#ffedd5', '#c2410c') + oval(L, 9, r, true) + oval(R, 9, r, true) + span([200, Y - r], [200, Y + r], 'wide') + label([212, Y], '6 cm', { anchor: 'start' });
    return fig(188, s + span([X, 148], [X + 18 * k, 148], 'long') + label([200, 168], '18 cm'), 'Chiếc phao gồm một hình trụ ở giữa và hai nửa hình cầu ở hai đầu, dài cả thảy 18 cm, đường kính 6 cm.', 'A float made of a cylinder with a hemisphere at each end, 18 cm long in all, 6 cm in diameter.');
  })();
  /* ---------- tl2: nửa đường tròn đường kính AB; 1 cm = 30 đơn vị, vẽ với AB = 10 cm ---------- */
  var figHalf = (function () {
    var A = [50, 200], B = [350, 200], C = [158, 56], D = [230, 110], H = [230, 200], O = [200, 200], t = [], i;
    for (i = 0; i <= 60; i++) t.push(on(O, 150, 3 * i));
    var s = path(t, 'arc', BLUE) + line(A, B, { cls: 'ab' }) + line(A, C, { cls: 'ac' }) + line(C, B, { cls: 'cb' }) + line(A, D, { cls: 'ad' }) + line(D, H, { cls: 'dh' }) + line(C, H, { cls: 'ch' }) + square(H, B, D);
    s += [A, B, C, D, H, O].map(function (P) { return dot(P); }).join('') + label([32, 200], 'A') + label([368, 200], 'B') + label([152, 34], 'C') + label([250, 100], 'D') + label([232, 220], 'H') + label([198, 220], 'O') + label([145, 124], '6 cm', { color: RED }) + label([230, 74], '3 cm', { color: RED });
    return fig(240, s, 'Nửa đường tròn tâm O, đường kính AB. C trên nửa đường tròn, D trên dây BC, DH vuông góc với AB tại H. AC = 6 cm, CD = 3 cm.', 'A semicircle with centre O and diameter AB. C is on the semicircle, D is on chord BC, and DH is perpendicular to AB at H. AC = 6 cm, CD = 3 cm.');
  })();
  /* ---------- tl3: bồn chứa hạt, 1 m = 34 đơn vị ---------- */
  var figSilo = (function () {
    var k = 34, r = 1.5 * k, S = [200, 20], J = 20 + 2 * k, Y = J + 4 * k;
    var s = poly([[200 - r, J], [200 + r, J], [200 + r, Y], [200 - r, Y]], 'body', FILL, BLUE) + poly([S, [200 - r, J], [200 + r, J]], 'roof', '#ffedd5', '#c2410c') + oval([200, J], r, 9, true) + oval([200, Y], r, 9);
    s += span([124, 20], [124, J], 'top') + label([110, 20 + k], '2 m', { anchor: 'end' }) + span([124, J], [124, Y], 'tall') + label([110, J + 2 * k], '4 m', { anchor: 'end' });
    return fig(294, s + span([200, Y + 24], [200 + r, Y + 24], 'radius') + label([200 + r / 2, Y + 46], '1,5 m', {}, '1.5 m'), 'Bồn gồm thân hình trụ cao 4 m, bán kính đáy 1,5 m và mái hình nón cao 2 m cùng bán kính đáy.', 'A silo with a cylindrical body 4 m tall and base radius 1.5 m, and a cone-shaped roof 2 m tall with the same radius.');
  })();

  var PB = 'm9-parabola', QD = 'm9-quadratic', VT = 'm9-vieta', QP = 'm9-quadratic-problems', FQ = 'm9-frequency', SS = 'm9-sample-space';
  var IA = 'm9-inscribed-angles', CI = 'm9-circum-incircle', CQ = 'm9-cyclic-quad', RP = 'm9-regular-polygons', CC = 'm9-cylinder-cone', SP = 'm9-sphere';
  var groups = [
    { title: { vi: 'Phần 1 · Hàm số y = ax² và phương trình bậc hai (Chương VI)', en: 'Part 1 · The function y = ax² and quadratic equations (Chapter VI)' }, items: [
      // q01 · nhận biết · −2/3 · 9 = −6.
      q('q01', 'compute', PB, 'Cho hàm số y = −(2/3)x². Khi x = −3 thì y bằng bao nhiêu?', 'Let y = −(2/3)x². What is y when x = −3?', [
        o('6', '6', 'Con xem lại dấu trừ đứng trước 2/3. Phép bình phương chỉ áp dụng cho x.', 'Look again at the minus sign in front of 2/3. Only x is squared.'),   // lỗi: bỏ dấu trừ
        o('−6', '−6', 'Bình phương trước: (−3)² = 9, rồi nhân với −2/3.', 'Square first: (−3)² = 9, then multiply by −2/3.', true),
        o('4', '4', 'Cách này nhân −2/3 với −3 rồi mới bình phương. Con bình phương riêng x trước.', 'This multiplies −2/3 by −3 and then squares. Square x on its own first.'),   // lỗi: bình phương cả tích
        o('2', '2', 'Cách này nhân −2/3 với x mà chưa bình phương x.', 'This multiplies −2/3 by x without squaring x.')   // lỗi: quên bình phương
      ], 'Với x = −3: y = −(2/3) · (−3)² = −(2/3) · 9 = −6.', 'With x = −3: y = −(2/3) · (−3)² = −(2/3) · 9 = −6.'),
      // q02 · nếu… thì… · đối xứng qua Oy: (−4; −6).
      q('q02', 'what-if', PB, 'Đồ thị của hàm số y = ax² đi qua điểm P(4; −6) như hình. Không cần tìm a, con biết chắc đồ thị còn đi qua điểm nào?', 'The graph of y = ax² passes through P(4, −6) as shown. Without finding a, which other point must it pass through?', [
        o('(4; 6)', '(4, 6)', 'Tại x = 4 hàm số chỉ có một giá trị y. Con nhớ lại trục đối xứng của parabol là trục nào.', 'At x = 4 the function has only one value of y. Which axis is the axis of symmetry of the parabola?'),   // lỗi: lấy đối xứng qua Ox
        o('(−4; 6)', '(−4, 6)', 'Hai điểm này đối xứng nhau qua gốc O. Parabol này có trục đối xứng là đường nào?', 'These two points are symmetric about the origin. Which line is the axis of symmetry of this parabola?'),   // lỗi: lấy đối xứng qua O
        o('(8; −12)', '(8, −12)', 'Khi x gấp đôi thì x² gấp mấy lần? Cách này coi đồ thị như đường thẳng đi qua O.', 'When x doubles, by what factor does x² grow? This treats the graph as a line through O.'),   // lỗi: coi y tỉ lệ thuận với x
        o('(−4; −6)', '(−4, −6)', 'Đồ thị nhận trục Oy làm trục đối xứng.', 'The graph is symmetric about the y-axis.', true)
      ], 'Hai giá trị x = 4 và x = −4 có cùng bình phương nên cho cùng một y. Đồ thị nhận Oy làm trục đối xứng, vì vậy nó đi qua (−4; −6).', 'x = 4 and x = −4 have the same square, so they give the same y. The graph is symmetric about the y-axis, so it passes through (−4, −6).', figP),
      // q03 · nhận biết · Δ: 16 − 20 < 0; 0; 1 + 60 = 61 > 0; −28 < 0.
      q('q03', 'connect', QD, 'Phương trình nào dưới đây có hai nghiệm phân biệt?', 'Which equation has two distinct solutions?', [
        o('x² + 4x + 5 = 0', 'x² + 4x + 5 = 0', 'Con tính Δ′ với b′ = 2 rồi xem dấu của nó.', 'Work out Δ′ with b′ = 2 and look at its sign.'),   // lỗi: thấy các hệ số dương thì cho là có nghiệm
        o('9x² − 6x + 1 = 0', '9x² − 6x + 1 = 0', 'Vế trái là bình phương của một hiệu. Con xem phương trình có một hay hai giá trị nghiệm.', 'The left side is the square of a difference. Does the equation have one value or two as solutions?'),   // lỗi: lẫn nghiệm kép với hai nghiệm phân biệt
        o('−3x² + x + 5 = 0', '−3x² + x + 5 = 0', 'Hệ số a và c trái dấu nên Δ = 1 + 60 = 61 > 0.', 'Here a and c have opposite signs, so Δ = 1 + 60 = 61 > 0.', true),
        o('x² + 7 = 0', 'x² + 7 = 0', 'Con thử chuyển 7 sang vế phải. Bình phương của một số có thể là số âm không?', 'Move 7 to the right side. Can the square of a number be negative?')   // lỗi: x = ±√7
      ], 'Tính Δ lần lượt: 16 − 20 = −4 < 0; 36 − 36 = 0 (nghiệm kép); 1 − 4 · (−3) · 5 = 61 > 0; 0 − 28 < 0. Chỉ phương trình −3x² + x + 5 = 0 có hai nghiệm phân biệt.', 'The discriminants are 16 − 20 = −4 < 0; 36 − 36 = 0 (a double root); 1 − 4 · (−3) · 5 = 61 > 0; 0 − 28 < 0. Only −3x² + x + 5 = 0 has two distinct solutions.'),
      // q04 · vận dụng · n² − 3n − 108 = 0 ⇒ n = 12 hoặc −9.
      q('q04', 'compute', QD, 'Đa giác lồi n cạnh có n(n − 3)/2 đường chéo. Đa giác có 54 đường chéo thì có bao nhiêu cạnh?', 'A convex polygon with n sides has n(n − 3)/2 diagonals. How many sides does a polygon with 54 diagonals have?', [
        o('12', '12', 'n(n − 3) = 108, tức là n² − 3n − 108 = 0.', 'n(n − 3) = 108, that is n² − 3n − 108 = 0.', true),
        o('9', '9', 'Con thay số này vào công thức xem được mấy đường chéo. Để ý mẫu số 2.', 'Put this into the formula and see how many diagonals you get. Watch the 2 on the bottom.'),   // lỗi: giải n(n − 3) = 54
        o('15', '15', 'Con xem lại n là thừa số nào trong tích n(n − 3): số lớn hay số nhỏ, và hai số hơn kém nhau bao nhiêu.', 'Check which factor n is in n(n − 3): the larger or the smaller, and how far apart they are.'),   // lỗi: lấy n − 3 = 12
        o('18', '18', 'Số này là 54 : 3. Con lập phương trình theo n rồi đưa về dạng bậc hai.', 'This is 54 ÷ 3. Write an equation in n and turn it into a quadratic.')   // lỗi: 54 : 3
      ], 'Ta có n(n − 3)/2 = 54, tức là n² − 3n − 108 = 0. Δ = 9 + 432 = 441 = 21² nên n = 12 hoặc n = −9. Vì n là số tự nhiên lớn hơn 3 nên n = 12.', 'We have n(n − 3)/2 = 54, that is n² − 3n − 108 = 0. Δ = 9 + 432 = 441 = 21², so n = 12 or n = −9. As n is a natural number greater than 3, n = 12.'),
      // q05 · thông hiểu · S/P = 9/6.
      q('q05', 'compute', VT, 'Phương trình x² − 9x + 6 = 0 có hai nghiệm x₁, x₂. Tính 1/x₁ + 1/x₂.', 'The equation x² − 9x + 6 = 0 has solutions x₁ and x₂. Find 1/x₁ + 1/x₂.', [
        o('2/3', '2/3', 'Con quy đồng lại: tổng hai nghiệm nằm ở tử hay ở mẫu?', 'Use a common denominator again: is the sum of the solutions on the top or the bottom?'),   // lỗi: lấy P/S
        o('3/2', '3/2', 'Quy đồng được (x₁ + x₂)/(x₁x₂) = 9/6.', 'With a common denominator: (x₁ + x₂)/(x₁x₂) = 9/6.', true),
        o('−3/2', '−3/2', 'Con xem lại dấu của tổng hai nghiệm: x₁ + x₂ = −b/a, với b = −9.', 'Check the sign of the sum: x₁ + x₂ = −b/a, with b = −9.'),   // lỗi: S = −9
        o('1/9', '1/9', 'Cách này cộng hai mẫu với nhau. Muốn cộng hai phân số khác mẫu, con phải quy đồng.', 'This adds the two denominators. To add fractions with different denominators, use a common one.')   // lỗi: 1/(x₁ + x₂)
      ], 'Δ = 81 − 24 = 57 > 0 nên phương trình có hai nghiệm, x₁ + x₂ = 9 và x₁x₂ = 6. Vậy 1/x₁ + 1/x₂ = (x₁ + x₂)/(x₁x₂) = 9/6 = 3/2.', 'Δ = 81 − 24 = 57 > 0, so there are two solutions with x₁ + x₂ = 9 and x₁x₂ = 6. Hence 1/x₁ + 1/x₂ = (x₁ + x₂)/(x₁x₂) = 9/6 = 3/2.'),
      // q06 · tìm chỗ sai · đúng: x² + 11x + 24 = 0 ⇒ −3 và −8.
      q('q06', 'find-error', VT, 'Tìm hai số có tổng bằng −11 và tích bằng 24. Hoa làm như sau.\n• Bước 1: Hai số là nghiệm của phương trình x² − 11x + 24 = 0.\n• Bước 2: Giải phương trình được x = 3 và x = 8.\n• Bước 3: Trả lời: hai số là 3 và 8.\nNhận xét nào đúng?', 'Find two numbers with sum −11 and product 24. Hoa works like this.\n• Step 1: The numbers are the solutions of x² − 11x + 24 = 0.\n• Step 2: Solving gives x = 3 and x = 8.\n• Step 3: The numbers are 3 and 8.\nWhich comment is right?', [
        o('Bước 1 sai: hệ số của x phải là 11', 'Step 1 is wrong: the coefficient of x should be 11', 'Phương trình là x² − Sx + P = 0; với S = −11 thì −S = 11.', 'The equation is x² − Sx + P = 0; with S = −11, −S = 11.', true),
        o('Bước 1 sai: hệ số tự do phải là −24', 'Step 1 is wrong: the constant term should be −24', 'Hệ số tự do là tích của hai số. Đề cho tích dương hay âm?', 'The constant term is the product. Is the given product positive or negative?'),   // lỗi: đổi dấu P
        o('Bước 2 sai: 3 và 8 không phải nghiệm', 'Step 2 is wrong: 3 and 8 are not solutions', 'Con thay 3 và 8 vào phương trình ở bước 1 để kiểm tra.', 'Put 3 and 8 into the equation of step 1 to check.'),   // lỗi: nghi phép giải mà không thử
        o('Cả ba bước đều đúng', 'All three steps are right', 'Con cộng 3 và 8 rồi so với tổng đề cho.', 'Add 3 and 8 and compare with the given sum.')   // lỗi: không thử lại
      ], 'Hai số là nghiệm của x² − (−11)x + 24 = 0, tức là x² + 11x + 24 = 0. Phương trình có hai nghiệm −3 và −8. Thử lại: −3 + (−8) = −11 và (−3) · (−8) = 24.', 'The numbers solve x² − (−11)x + 24 = 0, that is x² + 11x + 24 = 0. The solutions are −3 and −8. Check: −3 + (−8) = −11 and (−3) · (−8) = 24.'),
      // q07 · đời sống · lãi mỗi chiếc 30 − x, số chiếc 40 + 2x.
      q('q07', 'real-world', QP, 'Giả sử mỗi ngày cửa hàng bán được 40 chiếc mũ, lãi 30 nghìn đồng mỗi chiếc. Cứ giảm giá mỗi chiếc 1 nghìn đồng thì mỗi ngày bán thêm được 2 chiếc. Cửa hàng giảm giá mỗi chiếc x nghìn đồng (0 < x < 30) và lãi 1 248 nghìn đồng một ngày. Phương trình nào đúng?', 'Suppose a shop sells 40 hats a day with a profit of 30 thousand dong on each. For every 1 thousand dong off the price, it sells 2 more hats a day. The shop takes x thousand dong off each hat (0 < x < 30) and makes 1 248 thousand dong a day. Which equation is right?', [
        o('30(40 + 2x) = 1 248', '30(40 + 2x) = 1 248', 'Khi giảm giá, tiền lãi trên mỗi chiếc mũ có còn là 30 nghìn đồng không?', 'When the price drops, is the profit on each hat still 30 thousand dong?'),   // lỗi: quên tiền lãi mỗi chiếc giảm
        o('(30 − x)(40 + x) = 1 248', '(30 − x)(40 + x) = 1 248', 'Con xem lại: giảm 1 nghìn đồng thì bán thêm được mấy chiếc?', 'Check: how many more hats are sold for each 1 thousand dong off?'),   // lỗi: thêm x chiếc
        o('(30 + x)(40 + 2x) = 1 248', '(30 + x)(40 + 2x) = 1 248', 'Giảm giá thì tiền lãi mỗi chiếc tăng hay giảm?', 'When the price drops, does the profit on each hat go up or down?'),   // lỗi: cộng x vào tiền lãi
        o('(30 − x)(40 + 2x) = 1 248', '(30 − x)(40 + 2x) = 1 248', 'Mỗi chiếc lãi 30 − x (nghìn đồng), mỗi ngày bán 40 + 2x chiếc.', 'Each hat earns 30 − x (thousand dong), and 40 + 2x hats are sold a day.', true)
      ], 'Giảm x nghìn đồng thì mỗi chiếc còn lãi 30 − x (nghìn đồng), số mũ bán được là 40 + 2x (chiếc). Tiền lãi một ngày là (30 − x)(40 + 2x) = 1 248.', 'With x thousand dong off, each hat earns 30 − x (thousand dong) and 40 + 2x hats are sold. The daily profit is (30 − x)(40 + 2x) = 1 248.'),
      // q08 · vận dụng · (x + 6)(x − 2) = 105 ⇔ x² + 4x − 117 = 0 ⇒ 9; −13.
      q('q08', 'real-world', QP, 'Giả sử một sân hình vuông cạnh x (m) được sửa lại: một chiều tăng 6 m, chiều kia giảm 2 m. Sân mới có diện tích 105 m². Cạnh của sân cũ dài bao nhiêu mét?', 'Suppose a square yard of side x (m) is changed: one side grows by 6 m and the other shrinks by 2 m. The new yard has area 105 m². How many metres long was a side of the old yard?', [
        o('13', '13', 'Con xem lại dấu các nghiệm của phương trình, rồi thử số này vào diện tích sân mới.', 'Check the signs of the solutions, then test this number in the area of the new yard.'),   // lỗi: đổi dấu nghiệm âm
        o('15', '15', 'Số này là chiều dài của sân mới. Con xem lại x là cạnh nào.', 'This is the length of the new yard. Check which side x stands for.'),   // lỗi: lấy x + 6
        o('9', '9', 'Từ (x + 6)(x − 2) = 105 được x² + 4x − 117 = 0.', 'From (x + 6)(x − 2) = 105 we get x² + 4x − 117 = 0.', true),
        o('7', '7', 'Số này là chiều rộng của sân mới. Con xem lại x là cạnh nào.', 'This is the width of the new yard. Check which side x stands for.')   // lỗi: lấy x − 2
      ], 'Điều kiện x > 2. Ta có (x + 6)(x − 2) = 105, tức là x² + 4x − 117 = 0. Δ′ = 4 + 117 = 121 nên x = 9 hoặc x = −13. Loại −13. Thử lại: 15 · 7 = 105.', 'The condition is x > 2. We have (x + 6)(x − 2) = 105, that is x² + 4x − 117 = 0. Δ′ = 4 + 117 = 121, so x = 9 or x = −13. Reject −13. Check: 15 · 7 = 105.', figYard)
    ] },
    { title: { vi: 'Phần 2 · Tần số tương đối và xác suất (Chương VII, VIII)', en: 'Part 2 · Relative frequency and probability (Chapters VII, VIII)' }, items: [
      // q09 · thông hiểu · 6 : 15% = 40.
      q('q09', 'connect', FQ, 'Giả sử trong một mẫu số liệu về nhóm máu, nhóm AB có tần số 6 và tần số tương đối 15%. Cỡ mẫu là bao nhiêu?', 'Suppose that in a sample of blood groups, group AB has frequency 6 and relative frequency 15%. What is the sample size?', [
        o('40', '40', 'Từ 6 : n = 15% suy ra n = 6 : 0,15.', 'From 6 ÷ n = 15% we get n = 6 ÷ 0.15.', true),
        o('90', '90', 'Con xem lại quan hệ f = m : n. Với số này, 6 có bằng 15% cỡ mẫu không?', 'Check the relation f = m ÷ n. With this number, is 6 equal to 15% of the sample?'),   // lỗi: 6 · 15
        o('100', '100', '100% là tổng các tần số tương đối, không phải số người. Nếu mẫu có 100 người thì 15% là mấy người?', '100% is the total of the relative frequencies, not a number of people. If the sample had 100 people, how many would 15% be?'),   // lỗi: coi 100% là 100 người
        o('34', '34', 'Số này là số người thuộc các nhóm máu còn lại. Cỡ mẫu gồm cả nhóm AB.', 'This is the number of people in the other groups. The sample size includes group AB.')   // lỗi: trừ mất nhóm AB
      ], 'Tần số tương đối f = m : n nên n = m : f = 6 : 15% = 40.', 'Relative frequency is f = m ÷ n, so n = m ÷ f = 6 ÷ 15% = 40.'),
      // q10 · đọc biểu đồ · giá trị đại diện 27,5 ⇒ nhóm [25; 30).
      q('q10', 'explain', FQ, 'Giả sử nhiệt độ cao nhất mỗi ngày trong một tháng được chia thành các nhóm rộng 5 °C. Biểu đồ đoạn thẳng cho tần số tương đối, mỗi điểm đặt tại giá trị đại diện của một nhóm. Nhóm nào có tần số tương đối lớn nhất?', 'Suppose the highest temperature of each day in a month is put into groups 5 °C wide. The line chart shows relative frequency, with each point at the midpoint of a group. Which group has the greatest relative frequency?', [
        o('[27,5; 32,5)', '[27.5, 32.5)', 'Giá trị đại diện nằm ở đâu trong nhóm: đầu mút trái, chính giữa hay đầu mút phải?', 'Where in a group is its midpoint: at the left end, in the middle or at the right end?'),   // lỗi: coi giá trị đại diện là đầu mút trái
        o('[25; 30)', '[25, 30)', 'Điểm cao nhất ở 27,5, là chính giữa của 25 và 30.', 'The highest point is at 27.5, halfway between 25 and 30.', true),
        o('[22,5; 27,5)', '[22.5, 27.5)', 'Nhóm này kết thúc ở 27,5. Con tìm nhóm nhận 27,5 làm điểm chính giữa.', 'This group ends at 27.5. Look for the group that has 27.5 in the middle.'),   // lỗi: coi giá trị đại diện là đầu mút phải
        o('[30; 35)', '[30, 35)', 'Con tìm lại điểm cao nhất trên biểu đồ rồi dóng xuống trục ngang.', 'Find the highest point on the chart again and go straight down to the horizontal axis.')   // lỗi: dóng nhầm điểm bên cạnh
      ], 'Điểm cao nhất ứng với 40%, đặt tại 27,5. Nhóm rộng 5 °C có giá trị đại diện 27,5 thì đi từ 27,5 − 2,5 = 25 đến 27,5 + 2,5 = 30, tức là [25; 30).', 'The highest point shows 40% and stands at 27.5. A group 5 °C wide with midpoint 27.5 runs from 27.5 − 2.5 = 25 to 27.5 + 2.5 = 30, so it is [25, 30).', figHeat),
      // q11 · thông hiểu · 3 · 3 = 9.
      q('q11', 'compute', SS, 'Từ các chữ số 0, 3, 6, 8, viết ngẫu nhiên một số tự nhiên có hai chữ số khác nhau. Không gian mẫu có bao nhiêu kết quả?', 'From the digits 0, 3, 6, 8, a two-digit natural number with two different digits is written at random. How many outcomes are in the sample space?', [
        o('12', '12', 'Cách này tính cả các số bắt đầu bằng 0. 03 có phải là số tự nhiên có hai chữ số không?', 'This counts numbers that start with 0. Is 03 a two-digit natural number?'),   // lỗi: 4 · 3, cho 0 đứng đầu
        o('16', '16', 'Con xem lại hai điều kiện: chữ số hàng chục, và hai chữ số phải khác nhau.', 'Check two conditions: the tens digit, and that the two digits must differ.'),   // lỗi: 4 · 4
        o('6', '6', 'Cách này coi 36 và 63 là một. Đó có phải cùng một số không?', 'This treats 36 and 63 as one. Are they the same number?'),   // lỗi: không kể thứ tự
        o('9', '9', 'Hàng chục có 3 cách chọn (khác 0), hàng đơn vị còn 3 cách.', 'The tens digit has 3 choices (not 0), then the ones digit has 3.', true)
      ], 'Ω = {30; 36; 38; 60; 63; 68; 80; 83; 86}. Có 9 kết quả.', 'Ω = {30, 36, 38, 60, 63, 68, 80, 83, 86}. There are 9 outcomes.'),
      // q12 · vận dụng · 6 cách chia quà; 2 cách không ai nhận lại quà mình.
      q('q12', 'compute', SS, 'Ba bạn Nga, Minh, Thu mỗi bạn góp một món quà, rồi chia ngẫu nhiên ba món cho ba bạn, mỗi bạn một món. Xác suất để **không bạn nào** nhận lại quà của chính mình là bao nhiêu?', 'Nga, Minh and Thu each bring one gift. The three gifts are then handed out at random, one to each. What is the probability that **nobody** gets their own gift back?', [
        o('1/6', '1/6', 'Con liệt kê đủ các cách chia rồi đếm lại những cách thoả mãn. Có nhiều hơn một cách không?', 'List all the ways to hand out the gifts and count the ones that work. Is there more than one?'),   // lỗi: đếm sót một cách
        o('1/2', '1/2', 'Số này là xác suất để đúng một bạn nhận lại quà của mình. Con đọc lại điều đề hỏi.', 'This is the probability that exactly one person gets their own gift. Read the question again.'),   // lỗi: 3/6, đúng một bạn
        o('1/3', '1/3', 'Có 6 cách chia đồng khả năng, 2 cách thoả mãn.', 'There are 6 equally likely ways, and 2 of them work.', true),
        o('2/3', '2/3', 'Số này là xác suất của trường hợp ngược lại: có ít nhất một bạn nhận lại quà của mình.', 'This is the probability of the opposite: at least one person gets their own gift.')   // lỗi: lấy biến cố đối
      ], 'Có 6 cách chia ba món quà, đồng khả năng. Không bạn nào nhận lại quà của mình chỉ khi quà được chuyển vòng: Nga nhận của Minh, Minh nhận của Thu, Thu nhận của Nga; hoặc vòng theo chiều ngược lại. Xác suất là 2/6 = 1/3.', 'There are 6 equally likely ways to hand out the gifts. Nobody gets their own only when the gifts go round in a ring: Nga gets Minh’s, Minh gets Thu’s, Thu gets Nga’s; or the ring in the other direction. The probability is 2/6 = 1/3.')
    ] },
    { title: { vi: 'Phần 3 · Đường tròn ngoại tiếp và đường tròn nội tiếp (Chương IX)', en: 'Part 3 · Circumscribed and inscribed circles (Chapter IX)' }, items: [
      // q13 · nhận biết
      q('q13', 'connect', IA, 'Trong hình, góc nào là góc nội tiếp chắn cung nhỏ AB?', 'In the figure, which angle is an inscribed angle that intercepts the minor arc AB?', [
        o('∠ACB', '∠ACB', 'Đỉnh C nằm trên đường tròn, hai cạnh chứa hai dây CA và CB.', 'Its vertex C is on the circle and its sides contain the chords CA and CB.', true),
        o('∠AOB', '∠AOB', 'Góc này chắn cung nhỏ AB, nhưng đỉnh của nó nằm ở đâu?', 'This angle intercepts the minor arc AB, but where is its vertex?'),   // lỗi: lẫn góc ở tâm với góc nội tiếp
        o('∠CAB', '∠CAB', 'Góc này là góc nội tiếp. Con xem cung nằm bên trong góc là cung nào.', 'This is an inscribed angle. Which arc lies inside it?'),   // lỗi: nhầm cung bị chắn
        o('∠ABC', '∠ABC', 'Góc này có đỉnh B trên đường tròn. Cung nằm bên trong góc có hai đầu là hai điểm nào?', 'This angle has its vertex B on the circle. Which two points are the ends of the arc inside it?')   // lỗi: thấy có chữ A và B
      ], '∠ACB có đỉnh C trên đường tròn, hai cạnh chứa dây CA và CB, nên là góc nội tiếp chắn cung nhỏ AB. ∠AOB là góc ở tâm; ∠CAB chắn cung BC; ∠ABC chắn cung AC.', '∠ACB has its vertex C on the circle and its sides contain chords CA and CB, so it is an inscribed angle intercepting the minor arc AB. ∠AOB is a central angle; ∠CAB intercepts arc BC; ∠ABC intercepts arc AC.', figArc),
      // q14 · vận dụng · ∠ADC = ∠ABC = 90° − 28° = 62°.
      q('q14', 'compute', IA, 'Cho đường tròn tâm O, đường kính AB. Hai điểm C, D nằm trên đường tròn, ở hai phía của AB, và ∠CAB = 28°. Số đo ∠ADC bằng bao nhiêu?', 'A circle has centre O and diameter AB. Points C and D lie on the circle on opposite sides of AB, and ∠CAB = 28°. What is ∠ADC?', [
        o('28°', '28°', 'Hai góc nội tiếp bằng nhau khi cùng chắn một cung. ∠CAB và ∠ADC chắn những cung nào?', 'Inscribed angles are equal when they intercept the same arc. Which arcs do ∠CAB and ∠ADC intercept?'),   // lỗi: coi hai góc chắn cùng cung
        o('56°', '56°', 'Số này là số đo cung BC. Con tìm cung mà ∠ADC chắn.', 'This is the measure of arc BC. Find the arc that ∠ADC intercepts.'),   // lỗi: lấy số đo cung BC
        o('62°', '62°', '∠ACB = 90° nên ∠ABC = 90° − 28°; ∠ADC và ∠ABC cùng chắn cung AC.', '∠ACB = 90°, so ∠ABC = 90° − 28°; ∠ADC and ∠ABC intercept the same arc AC.', true),
        o('118°', '118°', 'B và D nằm cùng phía đối với dây AC. Khi đó ∠ADC và ∠ABC bằng nhau hay bù nhau?', 'B and D are on the same side of chord AC. Are ∠ADC and ∠ABC then equal or supplementary?')   // lỗi: lấy góc bù
      ], 'AB là đường kính nên ∠ACB = 90°, suy ra ∠ABC = 90° − 28° = 62°. ∠ADC và ∠ABC là hai góc nội tiếp cùng chắn cung AC nên ∠ADC = 62°.', 'AB is a diameter, so ∠ACB = 90° and ∠ABC = 90° − 28° = 62°. ∠ADC and ∠ABC are inscribed angles intercepting the same arc AC, so ∠ADC = 62°.', figDiam),
      // q15 · thông hiểu · √(14² + 48²) = 50; R = 25.
      q('q15', 'compute', CI, 'Tam giác vuông có hai cạnh góc vuông dài 14 cm và 48 cm. Bán kính đường tròn ngoại tiếp tam giác bằng bao nhiêu xăng-ti-mét?', 'A right triangle has legs of 14 cm and 48 cm. What is the radius of its circumscribed circle, in centimetres?', [
        o('50', '50', 'Số này là độ dài cạnh huyền. Cạnh huyền là đường kính hay bán kính của đường tròn ngoại tiếp?', 'This is the hypotenuse. Is it the diameter or the radius of the circumscribed circle?'),   // lỗi: lấy cả cạnh huyền
        o('25', '25', 'Bán kính bằng nửa cạnh huyền, cạnh huyền dài √(14² + 48²) = 50.', 'The radius is half the hypotenuse, which is √(14² + 48²) = 50.', true),
        o('31', '31', 'Cách này lấy nửa tổng hai cạnh góc vuông. Con cần độ dài cạnh huyền trước.', 'This is half the sum of the legs. First find the hypotenuse.'),   // lỗi: (14 + 48)/2
        o('24', '24', 'Cách này lấy nửa cạnh góc vuông dài hơn. Cạnh nào của tam giác vuông là đường kính của đường tròn ngoại tiếp?', 'This is half the longer leg. Which side of a right triangle is the diameter of its circumscribed circle?')   // lỗi: 48/2
      ], 'Cạnh huyền dài √(14² + 48²) = √2 500 = 50 (cm). Tâm đường tròn ngoại tiếp là trung điểm cạnh huyền nên bán kính là 50 : 2 = 25 (cm).', 'The hypotenuse is √(14² + 48²) = √2 500 = 50 (cm). The centre of the circumscribed circle is the midpoint of the hypotenuse, so the radius is 50 ÷ 2 = 25 (cm).'),
      // q16 · đời sống · r = 18√3/6 = 3√3.
      q('q16', 'real-world', CI, 'Giả sử một bãi cỏ có dạng tam giác đều cạnh 18 m. Người ta làm bồn hoa hình tròn tiếp xúc với cả ba cạnh. Bán kính của bồn hoa là bao nhiêu?', 'Suppose a lawn is an equilateral triangle of side 18 m. A round flower bed touches all three sides. What is the radius of the flower bed?', [
        o('6√3 m', '6√3 m', 'Số này là bán kính đường tròn đi qua ba đỉnh. Bồn hoa tiếp xúc với ba cạnh.', 'This is the radius of the circle through the three vertices. The flower bed touches the three sides.'),   // lỗi: lấy R ngoại tiếp
        o('9√3 m', '9√3 m', 'Số này là chiều cao của tam giác. Tâm bồn hoa chia chiều cao theo tỉ số nào?', 'This is the height of the triangle. In what ratio does the centre of the bed divide it?'),   // lỗi: lấy chiều cao
        o('9 m', '9 m', 'Số này là nửa cạnh của tam giác. Con tính khoảng cách từ tâm đến một cạnh.', 'This is half a side. Work out the distance from the centre to a side.'),   // lỗi: lấy nửa cạnh
        o('3√3 m', '3√3 m', 'Bán kính đường tròn nội tiếp tam giác đều cạnh a là a√3/6.', 'The radius of the circle inscribed in an equilateral triangle of side a is a√3/6.', true)
      ], 'Bồn hoa là đường tròn nội tiếp tam giác đều cạnh 18 m. Bán kính r = 18√3/6 = 3√3 (m), khoảng 5,2 m.', 'The bed is the inscribed circle of an equilateral triangle of side 18 m. Its radius is r = 18√3/6 = 3√3 (m), about 5.2 m.', figLawn),
      // q17 · thông hiểu · 5x = 180° ⇒ x = 36°; ∠A = 72°.
      q('q17', 'compute', CQ, 'Tứ giác ABCD nội tiếp đường tròn, có ∠A = 2x và ∠C = 3x như hình. Số đo ∠A bằng bao nhiêu?', 'Quadrilateral ABCD is inscribed in a circle, with ∠A = 2x and ∠C = 3x as shown. What is ∠A?', [
        o('72°', '72°', '2x + 3x = 180° nên x = 36°, ∠A = 2 · 36°.', '2x + 3x = 180°, so x = 36° and ∠A = 2 · 36°.', true),
        o('36°', '36°', 'Số này mới là x. Con xem lại đề hỏi góc nào và góc ấy gấp mấy lần x.', 'This is only x. Check which angle is asked for and how many times x it is.'),   // lỗi: trả lời x
        o('108°', '108°', 'Số này là số đo ∠C. Con xem lại đề hỏi góc nào.', 'This is ∠C. Check which angle is asked for.'),   // lỗi: lấy góc C
        o('144°', '144°', 'Cách này cho hai góc cộng lại bằng 360°. Đó là tổng của bốn góc; hai góc **đối** của tứ giác nội tiếp có tổng bao nhiêu?', 'This makes the two angles add up to 360°. That is the total of all four; what do two **opposite** angles of an inscribed quadrilateral add up to?')   // lỗi: 5x = 360°
      ], 'Hai góc đối của tứ giác nội tiếp có tổng 180°: 2x + 3x = 180°, suy ra x = 36°. Vậy ∠A = 2 · 36° = 72°.', 'Opposite angles of an inscribed quadrilateral add up to 180°: 2x + 3x = 180°, so x = 36°. Hence ∠A = 2 · 36° = 72°.', figQuad),
      // q18 · giải thích · tam giác ABD vuông tại A, CBD vuông tại C, chung cạnh huyền BD.
      q('q18', 'explain', CQ, 'Tứ giác ABCD có ∠A = ∠C = 90° như hình. Chỉ từ điều đó, khẳng định nào chắc chắn đúng?', 'Quadrilateral ABCD has ∠A = ∠C = 90° as shown. From this alone, which statement must be true?', [
        o('ABCD là hình chữ nhật', 'ABCD is a rectangle', 'Mới biết hai góc đối vuông. Hai góc còn lại có tổng 180°, nhưng có chắc mỗi góc là 90° không? Con nhìn hình.', 'Only two opposite angles are known to be right. The other two add up to 180°, but must each be 90°? Look at the figure.'),   // lỗi: hai góc vuông thì là hình chữ nhật
        o('A, B, C, D nằm trên đường tròn đường kính AC', 'A, B, C, D lie on the circle with diameter AC', 'Trong tam giác vuông, đường kính của đường tròn ngoại tiếp là cạnh đối diện với góc vuông. Cạnh nào đối diện với góc A?', 'In a right triangle, the diameter of the circumscribed circle is the side opposite the right angle. Which segment is opposite angle A?'),   // lỗi: chọn nhầm đường chéo
        o('A, B, C, D nằm trên đường tròn đường kính BD', 'A, B, C, D lie on the circle with diameter BD', 'Tam giác ABD vuông tại A và tam giác CBD vuông tại C có chung cạnh huyền BD.', 'Triangle ABD, right-angled at A, and triangle CBD, right-angled at C, share the hypotenuse BD.', true),
        o('A, B, C, D cách đều giao điểm của AC và BD', 'A, B, C, D are equally far from where AC meets BD', 'Con đo thử trên hình: giao điểm hai đường chéo có cách đều A và B không?', 'Measure on the figure: is the crossing point of the diagonals equally far from A and B?')   // lỗi: lấy tâm như ở hình chữ nhật
      ], 'Tam giác ABD vuông tại A nên A nằm trên đường tròn đường kính BD. Tam giác CBD vuông tại C nên C cũng nằm trên đường tròn đó. Vậy bốn điểm cùng nằm trên đường tròn đường kính BD.', 'Triangle ABD is right-angled at A, so A lies on the circle with diameter BD. Triangle CBD is right-angled at C, so C lies on it too. All four points are on the circle with diameter BD.', figRight),
      // q19 · vận dụng · 180° − 360°/n = 165° ⇒ n = 24.
      q('q19', 'compute', RP, 'Mỗi góc của một đa giác đều bằng 165°. Đa giác đó có bao nhiêu cạnh?', 'Each angle of a regular polygon is 165°. How many sides does the polygon have?', [
        o('12', '12', 'Con xem lại công thức: 180° trừ đi bao nhiêu độ chia cho n? Để ý số 360.', 'Check the formula: 180° minus how many degrees divided by n? Think about 360.'),   // lỗi: 180/15
        o('15', '15', 'Số này là hiệu 180 − 165, tính bằng độ. Con còn một phép chia nữa để ra số cạnh.', 'This is the difference 180 − 165, in degrees. One more division gives the number of sides.'),   // lỗi: dừng ở 180 − 165
        o('22', '22', 'Số này là n − 2, tức là số tam giác khi chia đa giác từ một đỉnh. Con đi tiếp để ra số cạnh.', 'This is n − 2, the number of triangles when the polygon is cut from one vertex. Go on to find the sides.'),   // lỗi: lấy n − 2
        o('24', '24', '180° − 360°/n = 165° nên 360°/n = 15°.', '180° − 360°/n = 165°, so 360°/n = 15°.', true)
      ], 'Ta có 180° − 360°/n = 165°, suy ra 360°/n = 15°, n = 360 : 15 = 24.', 'We have 180° − 360°/n = 165°, so 360°/n = 15° and n = 360 ÷ 15 = 24.'),
      // q20 · thông hiểu · 144° = 2 · 72° ⇒ A đến C.
      q('q20', 'connect', RP, 'Ngũ giác đều ABCDE có tâm O như hình. Phép quay thuận chiều 144° tâm O biến điểm A thành điểm nào?', 'The regular pentagon ABCDE has centre O as shown. The clockwise rotation of 144° about O takes A to which point?', [
        o('Điểm B', 'Point B', 'Mỗi lần sang đỉnh kế tiếp là quay 360° : 5. Con xem 144° gồm mấy lần như vậy.', 'Moving to the next vertex is a turn of 360° ÷ 5. How many of those make 144°?'),   // lỗi: mới quay 72°
        o('Điểm C', 'Point C', '144° = 2 · 72° nên A đi qua hai đỉnh theo chiều kim đồng hồ.', '144° = 2 · 72°, so A moves two vertices clockwise.', true),
        o('Điểm D', 'Point D', 'Con xem lại chiều quay: thuận chiều là cùng chiều kim đồng hồ, theo mũi tên trong hình.', 'Check the direction: clockwise follows the arrow in the figure.'),   // lỗi: quay ngược chiều 144°
        o('Điểm E', 'Point E', 'Con xem lại cả chiều quay lẫn số đỉnh phải đi qua.', 'Check both the direction and how many vertices to move.')   // lỗi: ngược chiều, 72°
      ], 'Các đỉnh chia đường tròn thành 5 cung bằng nhau, mỗi cung 360° : 5 = 72°. Vì 144° = 2 · 72° nên A đến B rồi đến C.', 'The vertices divide the circle into 5 equal arcs of 360° ÷ 5 = 72°. Since 144° = 2 · 72°, A goes past B to C.', figPenta)
    ] },
    { title: { vi: 'Phần 4 · Hình trụ, hình nón, hình cầu (Chương X)', en: 'Part 4 · Cylinders, cones and spheres (Chapter X)' }, items: [
      // q21 · đời sống · 2π · 0,2 · 3,5 = 1,4π.
      q('q21', 'real-world', CC, 'Giả sử cần sơn mặt xung quanh của một cây cột hình trụ có đường kính đáy 40 cm, cao 3,5 m. Diện tích cần sơn là bao nhiêu?', 'Suppose the curved surface of a cylindrical column needs painting. Its base diameter is 40 cm and it is 3.5 m tall. What area is painted?', [
        o('2,8π m²', '2.8π m²', 'Trong công thức 2πrh, r là bán kính. 40 cm là bán kính hay đường kính?', 'In 2πrh, r is the radius. Is 40 cm the radius or the diameter?'),   // lỗi: lấy đường kính làm r
        o('0,14π m²', '0.14π m²', 'Cách này dùng πr²h, là công thức thể tích. Con tìm công thức diện tích xung quanh.', 'This uses πr²h, the formula for volume. Find the one for the curved surface area.'),   // lỗi: dùng công thức thể tích
        o('1,4π m²', '1.4π m²', 'Đổi 40 cm = 0,4 m, r = 0,2 m; diện tích xung quanh là 2π · 0,2 · 3,5.', '40 cm = 0.4 m, so r = 0.2 m; the curved surface area is 2π · 0.2 · 3.5.', true),
        o('1,48π m²', '1.48π m²', 'Cách này cộng cả hai đáy. Đề chỉ yêu cầu sơn phần nào?', 'This adds the two bases. Which part does the question ask to paint?')   // lỗi: tính diện tích toàn phần
      ], 'Bán kính đáy r = 40 : 2 = 20 (cm) = 0,2 (m). Diện tích xung quanh là 2πrh = 2π · 0,2 · 3,5 = 1,4π (m²), khoảng 4,4 m².', 'The base radius is r = 40 ÷ 2 = 20 (cm) = 0.2 (m). The curved surface area is 2πrh = 2π · 0.2 · 3.5 = 1.4π (m²), about 4.4 m².', figColumn),
      // q22 · vận dụng · r² = 17² − 15² = 64; V = 64 · 15π/3 = 320π.
      q('q22', 'compute', CC, 'Hình nón có chiều cao 15 cm và đường sinh 17 cm. Thể tích của hình nón là bao nhiêu?', 'A cone has height 15 cm and slant height 17 cm. What is its volume?', [
        o('320π cm³', '320π cm³', 'r² = 17² − 15² = 64 nên thể tích là (1/3)π · 64 · 15.', 'r² = 17² − 15² = 64, so the volume is (1/3)π · 64 · 15.', true),
        o('960π cm³', '960π cm³', 'Số này là thể tích hình trụ cùng đáy, cùng chiều cao. Con xem lại công thức của hình nón.', 'This is the volume of a cylinder with the same base and height. Check the formula for a cone.'),   // lỗi: quên 1/3
        o('40π cm³', '40π cm³', 'Trong công thức thể tích, bán kính có được bình phương không?', 'In the volume formula, is the radius squared?'),   // lỗi: (1/3)πrh
        o('136π cm³', '136π cm³', 'Số này lấy từ πrl, là công thức diện tích xung quanh. Đề hỏi thể tích.', 'This comes from πrl, the curved surface area. The question asks for the volume.')   // lỗi: dùng πrl
      ], 'Bán kính đáy r = √(17² − 15²) = √64 = 8 (cm). Thể tích là (1/3)πr²h = (1/3)π · 64 · 15 = 320π (cm³).', 'The base radius is r = √(17² − 15²) = √64 = 8 (cm). The volume is (1/3)πr²h = (1/3)π · 64 · 15 = 320π (cm³).', figCone),
      // q23 · vận dụng · 4πR² = 144π ⇒ R = 6; V = 288π.
      q('q23', 'compute', SP, 'Mặt cầu có diện tích 144π cm². Thể tích của hình cầu tương ứng là bao nhiêu?', 'A sphere has surface area 144π cm². What is its volume?', [
        o('864π cm³', '864π cm³', 'Con xem lại công thức thể tích: ngoài R³ và 4π còn phải chia cho bao nhiêu?', 'Check the volume formula: besides R³ and 4π, what do you divide by?'),   // lỗi: 4πR³
        o('2 304π cm³', '2 304π cm³', 'Con tìm lại R. Diện tích mặt cầu là πR² hay 4πR²?', 'Find R again. Is the surface area πR² or 4πR²?'),   // lỗi: R = 12
        o('48π cm³', '48π cm³', 'Cách này dùng R² trong công thức thể tích. Thể tích có đơn vị cm³ thì R phải mũ mấy?', 'This uses R² in the volume formula. For a volume in cm³, which power of R is needed?'),   // lỗi: (4/3)πR²
        o('288π cm³', '288π cm³', 'Từ 4πR² = 144π được R = 6 (cm), rồi tính (4/3)π · 6³.', 'From 4πR² = 144π we get R = 6 (cm), then (4/3)π · 6³.', true)
      ], 'Ta có 4πR² = 144π, suy ra R² = 36, R = 6 (cm). Thể tích là (4/3)πR³ = (4/3)π · 216 = 288π (cm³).', 'We have 4πR² = 144π, so R² = 36 and R = 6 (cm). The volume is (4/3)πR³ = (4/3)π · 216 = 288π (cm³).'),
      // q24 · đời sống · π · 9 · 12 + (4/3)π · 27 = 144π.
      q('q24', 'real-world', SP, 'Giả sử một chiếc phao gồm một hình trụ ở giữa và hai nửa hình cầu ở hai đầu như hình. Phao dài cả thảy 18 cm, đường kính 6 cm. Thể tích của phao là bao nhiêu?', 'Suppose a float is a cylinder with a hemisphere at each end, as shown. It is 18 cm long in all and 6 cm in diameter. What is its volume?', [
        o('198π cm³', '198π cm³', 'Con xem lại chiều cao của phần hình trụ. 18 cm có gồm cả hai đầu tròn không?', 'Check the height of the cylinder. Does 18 cm include the two round ends?'),   // lỗi: trụ dài 18, cộng hình cầu
        o('144π cm³', '144π cm³', 'Phần trụ dài 18 − 2 · 3 = 12 (cm); hai nửa hình cầu ghép thành một hình cầu.', 'The cylinder is 18 − 2 · 3 = 12 (cm) long; the two hemispheres make one sphere.', true),
        o('108π cm³', '108π cm³', 'Số này mới là thể tích phần hình trụ. Còn hai đầu tròn.', 'This is only the cylinder. The two round ends are still missing.'),   // lỗi: quên hai nửa hình cầu
        o('126π cm³', '126π cm³', 'Cách này mới cộng một nửa hình cầu. Con đếm lại số đầu tròn.', 'This adds only one hemisphere. Count the round ends again.')   // lỗi: cộng một nửa hình cầu
      ], 'Bán kính 3 cm. Phần trụ dài 18 − 3 − 3 = 12 (cm), thể tích π · 3² · 12 = 108π. Hai nửa hình cầu ghép thành một hình cầu, thể tích (4/3)π · 3³ = 36π. Cộng lại được 144π (cm³).', 'The radius is 3 cm. The cylinder is 18 − 3 − 3 = 12 (cm) long, with volume π · 3² · 12 = 108π. The two hemispheres make a sphere of volume (4/3)π · 3³ = 36π. Together: 144π (cm³).', figFloat)
    ] }
  ];

  /* ---------- tự luận: lời giải từng bước kèm điểm từng ý ---------- */
  var written = [
    // tl1 · 1/x + 1/(x + 5) = 1/6 ⇔ x² − 7x − 30 = 0 ⇒ x = 10 (loại −3)
    { id: 'tl1', points: 1, review: QP,
      prompt: { vi: '**Bài 1** (1 điểm). Giả sử hai máy bơm cùng bơm nước vào một bể cạn thì sau 6 giờ đầy bể. Nếu mỗi máy bơm một mình thì máy thứ nhất bơm đầy bể nhanh hơn máy thứ hai 5 giờ. Hỏi khi bơm một mình, mỗi máy cần bao nhiêu giờ để đầy bể?',
        en: '**Problem 1** (1 point). Suppose two pumps working together fill an empty tank in 6 hours. Working alone, the first pump fills the tank 5 hours faster than the second. How many hours does each pump need on its own?' },
      solution: { vi: '• Gọi x (giờ) là thời gian máy thứ nhất bơm một mình đầy bể, x > 6. Máy thứ hai cần x + 5 (giờ). Mỗi giờ hai máy bơm được 1/x bể và 1/(x + 5) bể (0,25 điểm)\n• Cùng bơm thì mỗi giờ được 1/6 bể nên 1/x + 1/(x + 5) = 1/6 (0,25 điểm)\n• Quy đồng, khử mẫu: 6(x + 5) + 6x = x(x + 5), tức là x² − 7x − 30 = 0. Δ = 49 + 120 = 169 nên x = 10 hoặc x = −3 (0,25 điểm)\n• Loại −3 vì x > 6. Vậy máy thứ nhất cần 10 giờ, máy thứ hai cần 15 giờ. Thử lại: 1/10 + 1/15 = 1/6 (0,25 điểm)\n• Tự chấm: đủ bốn ý là **Đúng hết**; lập đúng phương trình nhưng giải sai, hoặc quên loại nghiệm, là **Đúng một phần**; chưa viết được mỗi giờ từng máy bơm bao nhiêu phần bể là **Chưa đúng**. Con giải cách khác mà lập luận rõ và ra đúng kết quả, vẫn tính là **Đúng hết**.',
        en: '• Let x (hours) be the time the first pump needs alone, x > 6. The second needs x + 5 (hours). In one hour they fill 1/x and 1/(x + 5) of the tank (0.25 pts)\n• Together they fill 1/6 of the tank in one hour, so 1/x + 1/(x + 5) = 1/6 (0.25 pts)\n• Clear the denominators: 6(x + 5) + 6x = x(x + 5), that is x² − 7x − 30 = 0. Δ = 49 + 120 = 169, so x = 10 or x = −3 (0.25 pts)\n• Reject −3 because x > 6. The first pump needs 10 hours and the second 15 hours. Check: 1/10 + 1/15 = 1/6 (0.25 pts)\n• Mark yourself: all four steps is **All right**; the right equation but a slip in solving, or a solution not rejected, is **Partly right**; the part of the tank filled in one hour not written is **Not yet right**. Another method with clear reasoning and the right result is also **All right**.' } },
    // tl2 · AD² = 36 + 9 = 45; R = 3√5/2
    { id: 'tl2', points: 1, review: CQ, figure: figHalf,
      prompt: { vi: '**Bài 2** (1 điểm). Cho nửa đường tròn tâm O, đường kính AB và điểm C nằm trên nửa đường tròn (C khác A và B). Lấy điểm D nằm giữa B và C, kẻ DH vuông góc với AB tại H.\na) Chứng minh tứ giác ACDH nội tiếp một đường tròn.\nb) Chứng minh ∠CHD = ∠CAD.\nc) Cho AC = 6 cm, CD = 3 cm. Tính bán kính đường tròn ngoại tiếp tứ giác ACDH.',
        en: '**Problem 2** (1 point). A semicircle has centre O and diameter AB; C is a point on it (not A or B). D is a point between B and C, and DH is perpendicular to AB at H.\na) Prove that ACDH is inscribed in a circle.\nb) Prove that ∠CHD = ∠CAD.\nc) Given AC = 6 cm and CD = 3 cm, find the radius of the circumscribed circle of ACDH.' },
      solution: { vi: '• a) ∠ACB là góc nội tiếp chắn nửa đường tròn nên ∠ACB = 90°, tức là ∠ACD = 90° (0,25 điểm)\n• DH ⊥ AB nên ∠AHD = 90°. Hai tam giác ACD và AHD vuông, có chung cạnh huyền AD, nên C và H cùng nằm trên đường tròn đường kính AD. Vậy tứ giác ACDH nội tiếp (0,25 điểm)\n• b) Trong đường tròn đường kính AD, ∠CHD và ∠CAD là hai góc nội tiếp cùng chắn cung CD nên ∠CHD = ∠CAD (0,25 điểm)\n• c) Tam giác ACD vuông tại C: AD² = 6² + 3² = 45, AD = 3√5 (cm). Bán kính là AD : 2 = 3√5/2 (cm), khoảng 3,35 cm (0,25 điểm)\n• Tự chấm: đủ cả ba câu là **Đúng hết**; làm đúng một hoặc hai câu là **Đúng một phần**; chưa chỉ ra được ∠ACB = 90° là **Chưa đúng**. Con chứng minh cách khác mà lập luận rõ, vẫn tính là **Đúng hết**.',
        en: '• a) ∠ACB is an inscribed angle that intercepts a semicircle, so ∠ACB = 90°, that is ∠ACD = 90° (0.25 pts)\n• DH ⊥ AB, so ∠AHD = 90°. Triangles ACD and AHD are right-angled and share the hypotenuse AD, so C and H both lie on the circle with diameter AD. Hence ACDH is inscribed in a circle (0.25 pts)\n• b) In the circle with diameter AD, ∠CHD and ∠CAD are inscribed angles intercepting the same arc CD, so ∠CHD = ∠CAD (0.25 pts)\n• c) Triangle ACD is right-angled at C: AD² = 6² + 3² = 45, so AD = 3√5 (cm). The radius is AD ÷ 2 = 3√5/2 (cm), about 3.35 cm (0.25 pts)\n• Mark yourself: all three parts done is **All right**; one or two parts right is **Partly right**; ∠ACB = 90° not shown is **Not yet right**. Another clear proof is also **All right**.' } },
    // tl3 · l = 2,5; 3,75π ≈ 11,8; 9π + 1,5π = 10,5π ≈ 33,0
    { id: 'tl3', points: 1, review: CC, figure: figSilo,
      prompt: { vi: '**Bài 3** (1 điểm). Giả sử một bồn chứa hạt gồm thân hình trụ và mái hình nón có cùng bán kính đáy 1,5 m. Thân cao 4 m, mái cao 2 m. Lấy π ≈ 3,14 và làm tròn kết quả câu a, câu b đến chữ số thập phân thứ nhất.\na) Tính diện tích xung quanh của mái (m²).\nb) Tính thể tích của cả bồn, gồm thân và mái (m³). Bỏ qua bề dày của vỏ bồn.',
        en: '**Problem 3** (1 point). Suppose a grain silo has a cylindrical body and a cone-shaped roof with the same base radius of 1.5 m. The body is 4 m tall and the roof 2 m tall. Use π ≈ 3.14 and round the results of parts a and b to one decimal place.\na) Find the curved surface area of the roof (m²).\nb) Find the volume of the whole silo, body and roof (m³). Ignore the thickness of the walls.' },
      solution: { vi: '• a) Đường sinh của mái: l = √(1,5² + 2²) = √6,25 = 2,5 (m) (0,25 điểm)\n• Diện tích xung quanh của mái: πrl = π · 1,5 · 2,5 = 3,75π ≈ 11,8 (m²) (0,25 điểm)\n• b) Thể tích thân: πr²h = π · 1,5² · 4 = 9π (m³) (0,25 điểm)\n• Thể tích phần mái: (1/3)π · 1,5² · 2 = 1,5π (m³). Thể tích cả bồn: 9π + 1,5π = 10,5π ≈ 33,0 (m³) (0,25 điểm)\n• Tự chấm: đủ cả hai câu là **Đúng hết**; đúng một câu, hoặc đúng cách làm nhưng tính nhầm, là **Đúng một phần**; chưa tính được đường sinh và thể tích thân là **Chưa đúng**.',
        en: '• a) Slant height of the roof: l = √(1.5² + 2²) = √6.25 = 2.5 (m) (0.25 pts)\n• Curved surface area of the roof: πrl = π · 1.5 · 2.5 = 3.75π ≈ 11.8 (m²) (0.25 pts)\n• b) Volume of the body: πr²h = π · 1.5² · 4 = 9π (m³) (0.25 pts)\n• Volume of the roof part: (1/3)π · 1.5² · 2 = 1.5π (m³). Whole silo: 9π + 1.5π = 10.5π ≈ 33.0 (m³) (0.25 pts)\n• Mark yourself: both parts done is **All right**; one part right, or the right method with a slip, is **Partly right**; neither the slant height nor the volume of the body found is **Not yet right**.' } }
  ];

  KL.mockExams.register({
    id: 'toan9-hk2', course: 'toan9', grade: 9, month: 5, final: true, minutes: 60,
    title: { vi: 'Ôn cuối năm · Toán 9', en: 'End-of-year review · Grade 9 maths' },
    scope: { vi: 'Ôn cả học kỳ 2: Chương VI–X (Bài 18–32)', en: 'All of semester 2: Chapters VI–X (Lessons 18–32)' },
    intro: [{ vi: 'Trắc nghiệm 7 điểm, tự luận 3 điểm. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'Multiple choice: 7 points. Written problems: 3 points. Do the written ones on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
