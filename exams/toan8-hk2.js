/* Ôn cuối năm · Toán 8 (Kết nối tri thức, tập hai): ôn cả học kỳ 2, Chương VI–X (Bài 21–39).
 * 24 câu trắc nghiệm (7 điểm) + 3 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 60 phút.
 * Đề "Ôn cuối năm" (final: true, month: 5) mở cùng ngày với đề tháng 5.
 * Phạm vi và thuật ngữ đối chiếu SGK Toán 8 tập hai và 12 bài m8-* học kỳ 2; câu chữ, số liệu và hình đều tự soạn.
 * Dòng "lỗi" cạnh mỗi phương án sai ghi lỗi thật ứng với phương án đó; phản hồi chỉ ra chỗ nhầm và việc nên làm tiếp, không đọc đáp số.
 * 8 hình (khung rộng 400, chữ cỡ 20 trở lên, vẽ theo toạ độ thật): q09, q11, q13, q17, q19, q20, q22, tl3.
 * tests/exams-toan8-hk2.test.js tính lại mọi đáp số, mọi phương án sai và đo lại các hình.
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
  function toward(P, Q, d) { var l = Math.hypot(Q[0] - P[0], Q[1] - P[1]); return [P[0] + (Q[0] - P[0]) * d / l, P[1] + (Q[1] - P[1]) * d / l]; }
  /** Kí hiệu góc vuông tại V, hai cạnh đi về phía P và Q. */
  function square(V, P, Q, d) {
    var a = toward(V, P, d || 13), b = toward(V, Q, d || 13), c = [a[0] + b[0] - V[0], a[1] + b[1] - V[1]];
    return '<polyline class="right-angle" points="' + [a, c, b].map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' ') + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  }
  /** Đường ghi kích thước nằm ngang từ x1 đến x2. */
  function span(x1, x2, y) {
    return line([x1, y], [x2, y], { color: SOFT, w: 2 }) + line([x1, y - 7], [x1, y + 7], { color: SOFT, w: 2 }) + line([x2, y - 7], [x2, y + 7], { color: SOFT, w: 2 });
  }

  /* ---------- q09: độ cao máy bay không người lái, 1 phút = 38 đơn vị, 10 m = 30 đơn vị ---------- */
  var figDrone = (function () {
    var X0 = 56, Y0 = 212, ux = 38, uy = 3, i, s = '';
    var pts = [[0, 0], [2, 50], [4, 50], [5, 20], [8, 0]].map(function (a) { return [X0 + a[0] * ux, Y0 - a[1] * uy]; });
    for (i = 1; i <= 8; i++) s += line([X0 + i * ux, Y0], [X0 + i * ux, Y0 - 50 * uy], { color: GRID, w: 1.5 }) + label([X0 + i * ux, Y0 + 17], String(i), { weight: 500, color: SOFT });
    for (i = 10; i <= 50; i += 10) s += line([X0, Y0 - i * uy], [X0 + 8 * ux, Y0 - i * uy], { color: GRID, w: 1.5 }) + label([X0 - 10, Y0 - i * uy], String(i), { weight: 500, color: SOFT, anchor: 'end' });
    s += label([X0 - 10, Y0 + 14], '0', { weight: 500, color: SOFT, anchor: 'end' });
    s += line([X0, Y0], [X0 + 8 * ux + 14, Y0], { w: 2 }) + tip([X0 + 8 * ux + 14, Y0]) + line([X0, Y0], [X0, Y0 - 50 * uy - 16], { w: 2 }) + tip([X0, Y0 - 50 * uy - 16], true);
    for (i = 0; i < 4; i++) s += line(pts[i], pts[i + 1], { color: BLUE, w: 4, cls: 'graph' });
    pts.forEach(function (P) { s += dot(P, BLUE); });
    s += label([X0 + 14, 32], 'h (m)', { italic: true, anchor: 'start' }) + label([X0 + 8 * ux + 12, Y0 + 44], 't (phút)', { italic: true, anchor: 'end' }, 't (minutes)');
    return fig(272, s, 'Đồ thị độ cao h (m) theo thời gian t (phút), gồm bốn đoạn nối các điểm (0; 0), (2; 50), (4; 50), (5; 20), (8; 0).',
      'A graph of height h (m) against time t (minutes): four segments joining (0, 0), (2, 50), (4, 50), (5, 20) and (8, 0).');
  })();

  /* ---------- q11: đường thẳng d qua A(0; 2) và B(3; 0), mỗi ô 36 đơn vị ---------- */
  var figLine = (function () {
    var u = 36, X0 = 146, Y0 = 158, i, s = '';
    function at(x, y) { return [X0 + x * u, Y0 - y * u]; }
    for (i = -3; i <= 6; i++) s += line(at(i, -2), at(i, 3.5), { color: GRID, w: 1.5 });
    for (i = -2; i <= 3; i++) s += line(at(-3, i), at(6, i), { color: GRID, w: 1.5 });
    s += line(at(-3, 0), at(6, 0), { w: 2 }) + tip(at(6, 0)) + line(at(0, -2), at(0, 3.5), { w: 2 }) + tip(at(0, 3.5), true);
    [-2, -1, 1, 2, 3].forEach(function (v) { s += label([X0 + v * u - (v < 0 ? 5 : 0) - (v === 3 ? 8 : 0), Y0 + 17], String(v).replace('-', '−'), { weight: 500, color: SOFT }); });
    [-1, 1, 2].forEach(function (v) { s += label([X0 - 9, Y0 - v * u + (v === 2 ? 8 : 0)], String(v).replace('-', '−'), { weight: 500, color: SOFT, anchor: 'end' }); });
    s += label([X0 - 13, Y0 + 17], 'O', { italic: true, color: SOFT }) + label([X0 + 6 * u - 2, Y0 - 19], 'x', { italic: true }) + label([X0 + 18, Y0 - 3.5 * u], 'y', { italic: true });
    s += line(at(-1.8, 3.2), at(5.4, -1.6), { color: BLUE, w: 4, cls: 'graph' }) + dot(at(0, 2), RED) + dot(at(3, 0), RED);
    s += label([X0 + 20, Y0 - 2 * u - 12], 'A', { size: 22, color: RED }) + label([X0 + 3 * u + 14, Y0 - 18], 'B', { size: 22, color: RED }) + label([X0 - 1.8 * u - 14, Y0 - 3.2 * u + 14], 'd', { size: 22, color: BLUE, italic: true });
    return fig(244, s, 'Đường thẳng d trên lưới ô vuông đi xuống từ trái sang phải, cắt trục Oy tại A có tung độ 2 và cắt trục Ox tại B có hoành độ 3.',
      'Line d on a square grid falls from left to right, crossing the y-axis at A, where y = 2, and the x-axis at B, where x = 3.');
  })();

  /* ---------- q13: bảng 30 bạn, mỗi bạn chơi đúng một môn ---------- */
  var figTable = (function () {
    var x = [14, 96, 236, 386], y = [18, 66, 114, 162], s = '';
    var cells = [[null, ['Cầu lông', 'Badminton'], ['Bóng bàn', 'Table tennis']], [['Nam', 'Boys'], 9, 5], [['Nữ', 'Girls'], 6, 10]];
    cells.forEach(function (row, r) {
      row.forEach(function (v, c) {
        var P = [(x[c] + x[c + 1]) / 2, (y[r] + y[r + 1]) / 2], num = typeof v === 'number';
        s += '<rect x="' + x[c] + '" y="' + y[r] + '" width="' + (x[c + 1] - x[c]) + '" height="' + (y[r + 1] - y[r]) + '" fill="' + (num ? '#fff' : FILL) + '" stroke="' + SOFT + '" stroke-width="2"/>';
        if (num) s += '<g class="count" data-row="' + r + '" data-col="' + c + '">' + label(P, String(v), { size: 24 }) + '</g>';
        else if (v) s += label(P, v[0], {}, v[1]);
      });
    });
    return fig(180, s, 'Bảng số bạn. Nam: 9 bạn chơi cầu lông, 5 bạn chơi bóng bàn. Nữ: 6 bạn chơi cầu lông, 10 bạn chơi bóng bàn.',
      'A table of students. Boys: 9 play badminton, 5 play table tennis. Girls: 6 play badminton, 10 play table tennis.');
  })();

  /* ---------- q17: △ABC có AB = 6, BC = 10, CA = 7; △MNP gấp 1,5 lần; 1 cm = 12,5 đơn vị ---------- */
  /** Tam giác biết ba cạnh: đáy BC nằm ngang từ (x, y), A ở trên. */
  function triangle(ab, bc, ca, k, x, y) {
    var px = (ab * ab + bc * bc - ca * ca) / (2 * bc), h = Math.sqrt(ab * ab - px * px);
    return [[x + px * k, y - h * k], [x, y], [x + bc * k, y]];
  }
  function outside(P, Q, R, d) {   // điểm giữa cạnh PQ, lùi ra phía ngoài (xa R) một đoạn d
    var m = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2], n = [-(Q[1] - P[1]), Q[0] - P[0]], l = Math.hypot(n[0], n[1]), side = (R[0] - m[0]) * n[0] + (R[1] - m[1]) * n[1] > 0 ? -1 : 1;
    return [m[0] + side * n[0] / l * d, m[1] + side * n[1] / l * d];
  }
  var figSimilar = (function () {
    var t = triangle(6, 10, 7, 12.5, 32, 142), v = triangle(9, 15, 10.5, 12.5, 188, 142), s = '';
    [[t, 'A', 'B', 'C', ['6', '10', '7']], [v, 'M', 'N', 'P', ['9', '?', '']]].forEach(function (a, i) {
      var p = a[0], n = a[4];
      s += poly(p, 'tri', i ? '#fef3c7' : FILL, i ? '#b45309' : BLUE);
      s += label([p[0][0], p[0][1] - 16], a[1]) + label([p[1][0] - (i ? -4 : 6), p[1][1] + 19], a[2]) + label([p[2][0] + (i ? 6 : -4), p[2][1] + 19], a[3]);
      s += label(outside(p[0], p[1], p[2], 16), n[0], { size: 22 }) + label(outside(p[1], p[2], p[0], 20), n[1], { size: 22, color: n[1] === '?' ? RED : INK });
      if (n[2]) s += label(outside(p[0], p[2], p[1], 16), n[2], { size: 22 });
    });
    return fig(186, s, 'Hai tam giác. Tam giác ABC có AB = 6, BC = 10, CA = 7. Tam giác MNP lớn hơn, có MN = 9, cạnh NP ghi dấu hỏi. Số đo tính bằng xăng-ti-mét.',
      'Two triangles. Triangle ABC has AB = 6, BC = 10, CA = 7. The larger triangle MNP has MN = 9 and side NP marked with a question mark. Lengths are in centimetres.');
  })();

  /* ---------- q19: công viên hình chữ nhật 120 m × 90 m, 1 m = 2 đơn vị ---------- */
  var figPark = (function () {
    var A = [62, 222], B = [302, 222], C = [302, 42], D = [62, 42], s = '';
    s += poly([A, B, C, D], 'park', '#dcfce7', SOFT) + line(A, B, { color: BLUE, w: 6, cls: 'round' }) + line(B, C, { color: BLUE, w: 6, cls: 'round' }) + line(A, C, { color: RED, w: 5, dash: true, cls: 'short' }) + square(B, A, C);
    s += label([48, 232], 'A') + label([318, 232], 'B') + label([318, 36], 'C') + label([48, 36], 'D') + label([182, 246], '120 m') + label([312, 132], '90 m', { anchor: 'start' });
    return fig(268, s, 'Công viên hình chữ nhật ABCD, AB = 120 m, BC = 90 m. Đường đi dọc hai cạnh AB, BC tô màu xanh; đường đi tắt AC vẽ nét đứt màu đỏ.',
      'A rectangular park ABCD with AB = 120 m and BC = 90 m. The route along sides AB and BC is blue; the short cut AC is a red dashed line.');
  })();

  /* ---------- q20: mái dốc OD, hai cột AC, BD thẳng đứng, OA = 4 m, AB = 6 m, AC = 1,2 m; 1 m = 32 đơn vị ---------- */
  var figRoof = (function () {
    var y = 142, O = [36, y], A = [164, y], B = [356, y], C = [164, y - 38.4], D = [356, y - 96], s = '';
    s += poly([O, B, D], 'roof', '#fef3c7') + line([16, y], [384, y], { color: SOFT, w: 3 }) + line(O, D, { color: '#b45309', w: 5, cls: 'slope' }) + line(A, C, { color: BLUE, w: 5, cls: 'post' }) + line(B, D, { color: BLUE, w: 5, cls: 'post' });
    s += square(A, B, C, 10) + square(B, A, D, 12);
    s += label([36, y + 19], 'O') + label([164, y + 19], 'A') + label([356, y + 19], 'B') + label([158, y - 58], 'C') + label([356, y - 114], 'D');
    s += span(36, 164, y + 40) + span(164, 356, y + 40) + label([100, y + 60], '4 m') + label([260, y + 60], '6 m');
    s += label([182, y - 24], '1,2 m', { anchor: 'start' }, '1.2 m') + label([374, y - 48], '?', { size: 24, color: RED });
    return fig(224, s, 'Mái dốc OD trên nền phẳng, hai cột AC và BD thẳng đứng. Trên mặt nền có OA = 4 m, AB = 6 m. Cột AC cao 1,2 m, cột BD ghi dấu hỏi.',
      'A sloping roof OD above flat ground with two vertical posts AC and BD. Along the ground OA = 4 m and AB = 6 m. Post AC is 1.2 m tall; post BD is marked with a question mark.');
  })();

  /* ---------- q22: hình chóp tứ giác đều, cạnh đáy 12 cm, trung đoạn 9 cm (chiều cao √45 cm); 1 cm = 17 đơn vị ở mặt trước, chiều sâu vẽ xiên ---------- */
  var figPyramid = (function () {
    var k = 17, A = [44, 204], B = [44 + 12 * k, 204], C = [B[0] + 96, B[1] - 54], D = [A[0] + 96, A[1] - 54], M = [(A[0] + B[0]) / 2, 204], H = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2], S = [H[0], H[1] - Math.sqrt(45) * k], s = '';
    s += poly([S, A, B], 'face', FILL) + poly([S, B, C], 'face', '#93c5fd');
    s += '<g class="hidden-edges">' + line(A, D, { w: 2, dash: true, color: BLUE }) + line(D, C, { w: 2, dash: true, color: BLUE }) + line(S, D, { w: 2, dash: true, color: BLUE }) + '</g>';
    s += line(A, B, { color: BLUE, cls: 'base' }) + line(B, C, { color: BLUE }) + line(S, A, { color: BLUE }) + line(S, B, { color: BLUE }) + line(S, C, { color: BLUE }) + line(S, M, { color: RED, w: 4, cls: 'slant' }) + square(M, B, S, 12);
    s += label([S[0], S[1] - 15], 'S') + label([M[0] - 4, 223], 'M') + label([M[0] + 49, 175], '9 cm', { color: RED }) + label([A[0] + 38, 223], '12 cm') + label([A[0] - 15, 206], 'A') + label([B[0] + 14, 214], 'B') + label([C[0] + 16, C[1] + 2], 'C') + label([D[0] - 12, D[1] - 9], 'D');
    return fig(244, s, 'Hình chóp tứ giác đều S.ABCD, cạnh khuất vẽ nét đứt. Cạnh đáy ghi 12 cm. Đoạn SM màu đỏ là đường cao của mặt bên SAB, ghi 9 cm.',
      'A regular square pyramid S.ABCD with hidden edges dashed. The base edge is labelled 12 cm. The red segment SM is the height of side face SAB, labelled 9 cm.');
  })();

  /* ---------- tl3: △ABC vuông tại A, AB = 12, AC = 16, D trên AC với CD = 10, DE ⊥ BC; 1 cm = 16 đơn vị ---------- */
  var figWritten3 = (function () {
    var k = 16, A = [92, 226], B = [92, 226 - 12 * k], C = [92 + 16 * k, 226], D = [C[0] - 10 * k, 226], E = [C[0] - 8 * k * 0.8, 226 - 8 * k * 0.6], s = '';
    s += poly([A, B, C], 'tri', FILL, BLUE) + line(D, E, { color: RED, w: 4, cls: 'de' }) + square(A, C, B) + square(E, C, D);
    s += label([76, 234], 'A') + label([76, 32], 'B') + label([366, 230], 'C') + label([D[0], 245], 'D') + label([E[0] + 14, E[1] - 14], 'E');
    s += label([50, 132], '12 cm') + label([268, 245], '10 cm') + span(A[0], C[0], 266) + label([220, 286], '16 cm');
    return fig(306, s, 'Tam giác ABC vuông tại A, AB = 12 cm, AC = 16 cm. Điểm D trên cạnh AC, CD = 10 cm. DE vuông góc với BC tại E. Không ghi độ dài BC, DE, CE.',
      'Triangle ABC with a right angle at A, AB = 12 cm and AC = 16 cm. D is on side AC with CD = 10 cm. DE is perpendicular to BC at E. BC, DE and CE are not given.');
  })();

  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Phân thức đại số (Chương VI)', en: 'Part 1 · Algebraic fractions (Chapter VI)' }, items: [
      // q01 · nhận biết · 2x − 10 ≠ 0 ⇔ x ≠ 5.
      q('q01', 'explain', 'm8-fractions-alg', 'Điều kiện xác định của phân thức (x + 3)/(2x − 10) là gì?', 'For which x is the algebraic fraction (x + 3)/(2x − 10) defined?', [
        o('x ≠ −3', 'x ≠ −3', 'Con đã cho tử thức khác 0. Tử bằng 0 thì phân thức vẫn có giá trị. Con xét lại mẫu thức nhé.', 'You made the numerator non-zero. A zero numerator is allowed, so look at the denominator instead.'),   // lỗi: đặt điều kiện cho tử thức
        o('x ≠ 5', 'x ≠ 5', 'Mẫu thức 2x − 10 khác 0 khi 2x khác 10.', 'The denominator 2x − 10 is not 0 when 2x is not 10.', true),
        o('x ≠ −5', 'x ≠ −5', 'Con nhầm dấu khi chuyển vế. Con thay số này vào mẫu thức xem mẫu có bằng 0 không.', 'A sign slipped when you moved a term. Put this number into the denominator: does it give 0?'),   // lỗi: chuyển vế không đổi dấu
        o('x ≠ 10', 'x ≠ 10', 'Từ 2x ≠ 10 con còn một bước nữa. Hệ số 2 của x phải xử lí thế nào?', 'From 2x ≠ 10 there is one more step. What should you do with the 2 in front of x?')   // lỗi: quên chia cho 2
      ], 'Phân thức xác định khi mẫu thức khác 0. Từ 2x − 10 ≠ 0 ta có 2x ≠ 10, tức là x ≠ 5.', 'A fraction is defined when its denominator is not 0. From 2x − 10 ≠ 0 we get 2x ≠ 10, so x ≠ 5.'),
      // q02 · thông hiểu · (x − 7)(x + 7)/(x(x + 7)) = (x − 7)/x.
      q('q02', 'compute', 'm8-fractions-alg', 'Rút gọn phân thức (x² − 49)/(x² + 7x), với x ≠ 0 và x ≠ −7.', 'Simplify (x² − 49)/(x² + 7x), where x ≠ 0 and x ≠ −7.', [
        o('−7/x', '−7/x', 'Con đã gạch x² ở cả tử và mẫu. Chỉ được chia cho nhân tử chung, mà x² ở đây là một hạng tử. Con phân tích thành nhân tử trước.', 'You crossed out x² above and below. Only common factors cancel, and x² is a term here. Factor first.'),   // lỗi: rút gọn hạng tử thay vì nhân tử
        o('(x + 7)/x', '(x + 7)/x', 'Con nhầm hai nhân tử của x² − 49. Nhân tử nào có ở cả tử và mẫu thì mới mất đi.', 'You mixed up the two factors of x² − 49. Only the factor found above and below goes away.'),   // lỗi: giữ lại đúng nhân tử phải rút gọn
        o('x − 7', 'x − 7', 'Con quên một nhân tử ở mẫu. Con viết x² + 7x thành tích rồi xem mẫu còn lại gì.', 'You lost a factor of the denominator. Write x² + 7x as a product and see what is left below.'),   // lỗi: bỏ mất nhân tử x ở mẫu
        o('(x − 7)/x', '(x − 7)/x', 'Tử là (x − 7)(x + 7), mẫu là x(x + 7), nên cả hai cùng chia được cho x + 7.', 'The numerator is (x − 7)(x + 7) and the denominator is x(x + 7), so both divide by x + 7.', true)
      ], '(x² − 49)/(x² + 7x) = (x − 7)(x + 7)/(x(x + 7)) = (x − 7)/x.', '(x² − 49)/(x² + 7x) = (x − 7)(x + 7)/(x(x + 7)) = (x − 7)/x.'),
      // q03 · vận dụng · x²/(x(x − 2)) − 4/(x(x − 2)) = (x − 2)(x + 2)/(x(x − 2)) = (x + 2)/x.
      q('q03', 'compute', 'm8-fractions-alg-ops', 'Tính x/(x − 2) − 4/(x² − 2x), với x ≠ 0 và x ≠ 2.', 'Work out x/(x − 2) − 4/(x² − 2x), where x ≠ 0 and x ≠ 2.', [
        o('(x + 2)/x', '(x + 2)/x', 'Quy đồng được tử x² − 4, rồi rút gọn cho x − 2.', 'With a common denominator the numerator is x² − 4, and x − 2 cancels.', true),
        o('(x − 2)/x', '(x − 2)/x', 'Con quy đồng đúng nhưng phân tích x² − 4 chưa đúng. Con xem lại hằng đẳng thức hiệu hai bình phương.', 'Your common denominator works, but x² − 4 was factored wrongly. Check the difference of two squares.'),   // lỗi: coi x² − 4 = (x − 2)²
        o('(x − 4)/(x² − 2x)', '(x − 4)/(x² − 2x)', 'Con đổi mẫu của phân thức thứ nhất mà quên nhân tử thức của nó với cùng nhân tử phụ.', 'You changed the first denominator but did not multiply its numerator by the same factor.'),   // lỗi: quên nhân tử với nhân tử phụ x
        o('(x² + 4)/(x² − 2x)', '(x² + 4)/(x² − 2x)', 'Con đã cộng hai phân thức. Con đọc lại dấu của phép tính trong đề.', 'You added the two fractions. Read the operation sign in the question again.')   // lỗi: cộng thay vì trừ
      ], 'Mẫu chung là x(x − 2). Hiệu bằng (x² − 4)/(x(x − 2)) = (x − 2)(x + 2)/(x(x − 2)) = (x + 2)/x.', 'The common denominator is x(x − 2). The difference is (x² − 4)/(x(x − 2)) = (x − 2)(x + 2)/(x(x − 2)) = (x + 2)/x.'),
      // q04 · tìm lỗi · đúng phải là 10x/(x − 3) · 1/(5x) = 2/(x − 3).
      q('q04', 'find-error', 'm8-fractions-alg-ops', 'Với x ≠ 0 và x ≠ 3, Dũng viết 10x/(x − 3) : 5x = (x − 3)/(10x) · 5x = (x − 3)/2. Dũng sai ở đâu?', 'For x ≠ 0 and x ≠ 3, Dung writes 10x/(x − 3) : 5x = (x − 3)/(10x) · 5x = (x − 3)/2. Where is the mistake?', [
        o('Chưa quy đồng mẫu thức trước khi chia', 'No common denominator before dividing', 'Quy đồng là việc của phép cộng, phép trừ. Con nhớ lại muốn chia hai phân thức thì đổi sang phép tính nào.', 'Common denominators are for adding and subtracting. Which operation does a division turn into?'),   // lỗi: lẫn quy tắc chia với quy tắc cộng, trừ
        o('Rút gọn sai ở dấu bằng cuối cùng', 'The last step was simplified wrongly', 'Bước cuối rút gọn đúng, vì 5x và 10x cùng chia được cho 5x. Con xem lại dấu bằng đầu tiên.', 'The last step is fine, since 5x and 10x both divide by 5x. Look at the first equals sign.'),   // lỗi: tưởng không được rút gọn 5x với 10x
        o('Nghịch đảo số bị chia thay vì số chia', 'Flipped the dividend, not the divisor', 'Phải giữ nguyên 10x/(x − 3) rồi nhân với nghịch đảo của 5x.', 'Keep 10x/(x − 3) and multiply it by the reciprocal of 5x.', true),
        o('Phải giữ nguyên 5x và nhân thẳng vào tử', 'Should multiply 5x straight into the top', 'Nhân thẳng vào tử là phép nhân với 5x, không phải phép chia. Con xem lại quy tắc chia phân thức.', 'That would be multiplying by 5x, not dividing. Look again at the rule for dividing fractions.')   // lỗi: chia mà không nghịch đảo
      ], 'Chia cho 5x là nhân với 1/(5x): 10x/(x − 3) · 1/(5x) = 2/(x − 3).', 'Dividing by 5x means multiplying by 1/(5x): 10x/(x − 3) · 1/(5x) = 2/(x − 3).')
    ] },
    { title: { vi: 'Phần 2 · Phương trình bậc nhất và hàm số bậc nhất (Chương VII)', en: 'Part 2 · Linear equations and linear functions (Chapter VII)' }, items: [
      // q05 · thông hiểu · 7 − 2x + 2 = 3x + 4 ⇒ 5 = 5x ⇒ x = 1.
      q('q05', 'compute', 'm8-linear-eq', 'Giải phương trình 7 − 2(x − 1) = 3x + 4.', 'Solve the equation 7 − 2(x − 1) = 3x + 4.', [
        o('x = 1/5', 'x = 1/5', 'Con bỏ ngoặc chưa đổi đủ dấu. Con nhân −2 với từng hạng tử trong ngoặc, kể cả −1.', 'A sign was missed when you removed the brackets. Multiply −2 by each term inside, including −1.'),   // lỗi: −2 · (−1) = −2
        o('x = 9/2', 'x = 9/2', 'Con đã tính 7 − 2 trước. Số 2 đang nhân với ngoặc, nên phải làm phép nhân trước.', 'You worked out 7 − 2 first. The 2 multiplies the brackets, so do that first.'),   // lỗi: lấy 7 − 2 = 5 rồi nhân với ngoặc
        o('x = 1', 'x = 1', 'Bỏ ngoặc được 9 − 2x = 3x + 4, rồi chuyển vế được 5x = 5.', 'Removing the brackets gives 9 − 2x = 3x + 4, then 5x = 5.', true),
        o('x = 5', 'x = 5', 'Con chuyển −2x sang vế kia mà giữ nguyên dấu. Con thay số này vào hai vế để thử lại.', 'You moved −2x across without changing its sign. Test this number in both sides.')   // lỗi: chuyển −2x không đổi dấu
      ], '7 − 2x + 2 = 3x + 4, tức là 9 − 2x = 3x + 4. Suy ra 5x = 5, x = 1. Thử lại, hai vế cùng bằng 7.', '7 − 2x + 2 = 3x + 4, so 9 − 2x = 3x + 4. Then 5x = 5 and x = 1. Check: both sides equal 7.'),
      // q06 · tìm lỗi · 7x = 4x ⇒ 3x = 0 ⇒ x = 0.
      q('q06', 'find-error', 'm8-linear-eq', 'Để giải 7x = 4x, Lâm chia hai vế cho x, được 7 = 4 rồi kết luận phương trình vô nghiệm. Nhận xét nào đúng?', 'To solve 7x = 4x, Lam divides both sides by x, gets 7 = 4 and says there is no solution. Which comment is right?', [
        o('Lâm sai, vì x có thể bằng 0 nên không được chia', 'Lam is wrong: x may be 0, so Lam can’t divide by it', 'Chia cho x là đã bỏ mất trường hợp x = 0, mà đó lại chính là nghiệm.', 'Dividing by x throws away the case x = 0, which is the solution.', true),
        o('Lâm đúng, vì 7 khác 4 nên không có x nào thoả mãn', 'Lam is right: 7 is not 4, so no x can work', 'Con thử tìm một số mà nhân với 7 hay với 4 đều ra cùng kết quả.', 'Try to find a number that gives the same result when multiplied by 7 and by 4.'),   // lỗi: tin phép chia hai vế cho x luôn được phép
        o('Lâm sai, vì 7 = 4 nghĩa là số x nào cũng là nghiệm', 'Lam is wrong: 7 = 4 means every x is a solution', 'Số nào cũng là nghiệm chỉ khi hai vế luôn bằng nhau. Con thử x = 1 vào phương trình.', 'Every x works only if both sides are always equal. Try x = 1 in the equation.'),   // lỗi: lẫn vô nghiệm với vô số nghiệm
        o('Lâm sai, phải chuyển vế thành 7x + 4x = 0', 'Lam is wrong: it should become 7x + 4x = 0', 'Chuyển vế là ý hay, nhưng con kiểm tra lại dấu của 4x sau khi chuyển.', 'Moving the term is a good idea, but check the sign of 4x after it moves.')   // lỗi: chuyển vế không đổi dấu
      ], 'Chỉ được chia hai vế cho một số khác 0. Làm đúng thì 7x − 4x = 0, 3x = 0, nên x = 0.', 'You may only divide both sides by a non-zero number. Correctly: 7x − 4x = 0, 3x = 0, so x = 0.'),
      // q07 · thông hiểu · 75 − x = 2(27 + x) (nghiệm x = 7: 68 = 2 · 34).
      q('q07', 'real-world', 'm8-word-problems', 'Giả sử can A có 75 lít dầu, can B có 27 lít. Rót x lít từ can A sang can B thì dầu ở can A gấp đôi can B. Phương trình nào đúng?', 'Suppose can A holds 75 litres of oil and can B holds 27 litres. After pouring x litres from A into B, can A has twice as much as can B. Which equation is right?', [
        o('75 − x = 2 · 27 + x', '75 − x = 2 · 27 + x', 'Con mới gấp đôi lượng dầu cũ của can B. Lượng dầu mới gồm cả phần vừa rót vào, nên cần dấu ngoặc.', 'You doubled only the old amount in can B. The new amount includes what was poured in, so it needs brackets.'),   // lỗi: thiếu ngoặc, chỉ nhân đôi 27
        o('75 − x = 2(27 + x)', '75 − x = 2(27 + x)', 'Sau khi rót, can A còn 75 − x lít, can B có 27 + x lít.', 'After pouring, can A has 75 − x litres and can B has 27 + x litres.', true),
        o('2(75 − x) = 27 + x', '2(75 − x) = 27 + x', 'Phương trình này nói can B gấp đôi can A. Con đọc lại xem can nào nhiều dầu hơn.', 'This says can B has twice as much as can A. Read again which can has more.'),   // lỗi: đặt số 2 nhầm vế
        o('75 = 2(27 + x)', '75 = 2(27 + x)', 'Rót đi rồi thì can A không còn 75 lít. Con viết lại lượng dầu còn trong can A.', 'Can A no longer has 75 litres after pouring. Write what is left in can A.')   // lỗi: quên bớt x ở can A
      ], 'Sau khi rót: can A còn 75 − x, can B có 27 + x. Can A gấp đôi can B nên 75 − x = 2(27 + x).', 'After pouring: A has 75 − x and B has 27 + x. A is twice B, so 75 − x = 2(27 + x).'),
      // q08 · thông hiểu · x = −1: (−1)² − 2 · (−1) = 3.
      q('q08', 'explain', 'm8-functions-graphs', 'Điểm nào thuộc đồ thị của hàm số y = x² − 2x?', 'Which point lies on the graph of y = x² − 2x?', [
        o('(−1; −1)', '(−1, −1)', 'Con tính đúng x² nhưng nhầm dấu ở −2x. Khi x âm thì −2x mang dấu gì?', 'Your x² is right, but the sign of −2x slipped. What sign does −2x have when x is negative?'),   // lỗi: −2 · (−1) = −2
        o('(−1; 1)', '(−1, 1)', 'Con xem lại bình phương của một số âm. Kết quả không thể là số âm.', 'Check the square of a negative number. It cannot be negative.'),   // lỗi: (−1)² = −1
        o('(3; −1)', '(3, −1)', 'Con đã đổi chỗ hoành độ và tung độ. Số đứng trước là x, con thay số đó vào công thức.', 'You swapped the two coordinates. The first number is x; put it into the formula.'),   // lỗi: đảo hoành độ và tung độ
        o('(−1; 3)', '(−1, 3)', 'Thay x = −1 thì y = 1 + 2 = 3, đúng bằng tung độ.', 'At x = −1, y = 1 + 2 = 3, which matches the y-coordinate.', true)
      ], 'Điểm thuộc đồ thị khi toạ độ thoả mãn công thức. Với x = −1 thì y = (−1)² − 2 · (−1) = 3; với x = 3 thì y = 9 − 6 = 3.', 'A point is on the graph when its coordinates fit the formula. At x = −1, y = (−1)² − 2 · (−1) = 3; at x = 3, y = 9 − 6 = 3.'),
      // q09 · đọc đồ thị · 2–4: 0; 4–5: −30 m/phút; 5–8: −20/3 m/phút.
      q('q09', 'real-world', 'm8-functions-graphs', 'Giả sử đồ thị ghi lại độ cao của một máy bay không người lái trong một lần bay. Máy bay hạ độ cao nhanh nhất trong khoảng thời gian nào?', 'Suppose the graph records the height of a drone during one flight. During which time interval does the drone come down fastest?', [
        o('Từ phút 0 đến phút 2', 'From minute 0 to minute 2', 'Đoạn này dốc nhưng đi lên từ trái sang phải. Con tìm trong các đoạn đi xuống.', 'This part is steep, but it goes up from left to right. Look among the falling parts.'),   // lỗi: chỉ nhìn độ dốc, không xem tăng hay giảm
        o('Từ phút 2 đến phút 4', 'From minute 2 to minute 4', 'Đoạn này nằm ngang ở mức cao nhất. Độ cao có thay đổi trong lúc đó không?', 'This part is flat at the highest level. Does the height change during it?'),   // lỗi: nhầm chỗ cao nhất với chỗ hạ nhanh nhất
        o('Từ phút 4 đến phút 5', 'From minute 4 to minute 5', 'Chỉ trong 1 phút máy bay hạ từ 50 m xuống 20 m.', 'In just 1 minute the drone drops from 50 m to 20 m.', true),
        o('Từ phút 5 đến phút 8', 'From minute 5 to minute 8', 'Đoạn này đi xuống lâu nhất. Con so xem trong mỗi phút máy bay hạ được bao nhiêu mét.', 'This is the longest fall. Compare how many metres the drone drops in each minute.')   // lỗi: nhầm hạ lâu nhất với hạ nhanh nhất
      ], 'Từ phút 4 đến phút 5 hạ 30 m trong 1 phút. Từ phút 5 đến phút 8 hạ 20 m trong 3 phút, chậm hơn. Đoạn đi xuống dốc nhất là đoạn hạ nhanh nhất.', 'From minute 4 to 5 it drops 30 m in 1 minute. From minute 5 to 8 it drops 20 m in 3 minutes, which is slower. The steepest falling part is the fastest descent.',
        figDrone),
      // q10 · thông hiểu · 2 = 3a − 4 ⇒ a = 2.
      q('q10', 'compute', 'm8-linear-function', 'Đồ thị của hàm số y = ax − 4 đi qua điểm M(3; 2). Hệ số a bằng bao nhiêu?', 'The graph of y = ax − 4 passes through M(3, 2). What is the coefficient a?', [
        o('a = 2', 'a = 2', 'Thay x = 3, y = 2 được 3a − 4 = 2, nên 3a = 6.', 'Putting x = 3 and y = 2 gives 3a − 4 = 2, so 3a = 6.', true),
        o('a = 7/2', 'a = 7/2', 'Con đã thay x = 2 và y = 3. Trong M(3; 2), số nào là hoành độ?', 'You used x = 2 and y = 3. In M(3, 2), which number is the x-coordinate?'),   // lỗi: đảo toạ độ: 2a − 4 = 3
        o('a = −2/3', 'a = −2/3', 'Con chuyển −4 sang vế kia mà chưa đổi dấu. Con làm lại bước đó rồi thử lại với điểm M.', 'You moved −4 across without changing its sign. Redo that step and test it with M.'),   // lỗi: 3a = 2 − 4
        o('a = 6', 'a = 6', 'Đó mới là giá trị của 3a. Con làm nốt bước cuối để tìm a.', 'That is the value of 3a. Do the last step to find a.')   // lỗi: quên chia cho 3
      ], 'M thuộc đồ thị nên 2 = a · 3 − 4, suy ra 3a = 6, a = 2.', 'M is on the graph, so 2 = a · 3 − 4, which gives 3a = 6 and a = 2.'),
      // q11 · vận dụng · a = (0 − 2)/(3 − 0) = −2/3; d: y = −(2/3)x + 2.
      q('q11', 'connect', 'm8-slope', 'Đường thẳng nào song song với đường thẳng d trong hình?', 'Which line is parallel to line d in the picture?', [
        o('y = (2/3)x + 5', 'y = (2/3)x + 5', 'Đường này đi lên từ trái sang phải. Con xem d đi lên hay đi xuống để chọn dấu của hệ số góc.', 'This line rises from left to right. Does d rise or fall? That tells you the sign of the slope.'),   // lỗi: bỏ dấu âm
        o('y = −(3/2)x + 5', 'y = −(3/2)x + 5', 'Con đã chia ngược. Hệ số góc là số ô đi lên hoặc đi xuống chia cho số ô đi ngang.', 'You divided the wrong way round. The slope is the squares up or down divided by the squares across.'),   // lỗi: lấy ngang chia dọc
        o('y = −(2/3)x + 2', 'y = −(2/3)x + 2', 'Hệ số góc thì đúng rồi. Con xem đường này cắt trục Oy ở đâu, có khác với d không.', 'The slope is right. Where does this line cross the y-axis, and is that different from d?'),   // lỗi: chọn chính đường d (trùng nhau)
        o('y = −(2/3)x + 5', 'y = −(2/3)x + 5', 'Cùng hệ số góc với d mà cắt trục Oy ở chỗ khác, nên hai đường không gặp nhau.', 'It has the same slope as d but crosses the y-axis elsewhere, so the lines never meet.', true)
      ], 'Từ A(0; 2) đến B(3; 0), đi ngang 3 ô thì xuống 2 ô, nên d có a = −2/3, b = 2. Đường song song phải có a = −2/3 và b khác 2.', 'From A(0, 2) to B(3, 0) the line goes 3 across and 2 down, so d has a = −2/3 and b = 2. A parallel line needs a = −2/3 and b different from 2.',
        figLine),
      // q12 · nếu… thì… · nước vẫn rút nên a < 0, rút nhanh hơn nên |a| > 5; mực nước đầu vẫn là 80.
      q('q12', 'what-if', 'm8-slope', 'Giả sử mực nước trong bể sau x phút xả là y = 80 − 5x (cm). Nếu mực nước ban đầu vẫn thế nhưng nước rút nhanh hơn, hàm số mới có thể là hàm số nào?', 'Suppose the water level in a tank after x minutes of draining is y = 80 − 5x (cm). If the starting level stays the same but the water drains faster, which could be the new function?', [
        o('y = 80 − 3x', 'y = 80 − 3x', 'Con xem mỗi phút mực nước giảm bao nhiêu xăng-ti-mét. So với lúc trước là nhanh hơn hay chậm hơn?', 'How many centimetres does the level drop each minute? Is that faster or slower than before?'),   // lỗi: nghĩ số nhỏ hơn là rút nhanh hơn
        o('y = 80 − 8x', 'y = 80 − 8x', 'Lúc x = 0 mực nước vẫn là 80 cm, còn mỗi phút giảm 8 cm.', 'At x = 0 the level is still 80 cm, and it drops 8 cm each minute.', true),
        o('y = 60 − 5x', 'y = 60 − 5x', 'Con đã đổi mực nước lúc x = 0. Điều kiện ban đầu trong đề là gì?', 'You changed the level at x = 0. What does the question say about the start?'),   // lỗi: đổi b thay vì đổi a
        o('y = 80 + 8x', 'y = 80 + 8x', 'Với hàm số này, mực nước tăng dần theo thời gian. Con xem lại dấu của hệ số góc.', 'With this function the level rises over time. Check the sign of the slope.')   // lỗi: quên hệ số góc âm khi đại lượng giảm
      ], 'Số 80 là mực nước ban đầu nên giữ nguyên. Hệ số góc cho biết mỗi phút mực nước thay đổi bao nhiêu: từ −5 thành −8 là rút nhanh hơn.', 'The 80 is the starting level, so it stays. The slope tells how much the level changes each minute: from −5 to −8 means faster draining.')
    ] },
    { title: { vi: 'Phần 3 · Mở đầu về tính xác suất của biến cố (Chương VIII)', en: 'Part 3 · Introduction to probability (Chapter VIII)' }, items: [
      // q13 · nhận biết · 6/(9 + 5 + 6 + 10) = 6/30 = 1/5.
      q('q13', 'compute', 'm8-probability', 'Giả sử bảng ghi số thành viên một câu lạc bộ, mỗi bạn chơi đúng một môn. Chọn ngẫu nhiên một bạn. Xác suất chọn được một bạn nữ chơi cầu lông là bao nhiêu?', 'Suppose the table shows the members of a club; each plays exactly one sport. One member is chosen at random. What is the probability of choosing a girl who plays badminton?', [
        o('1/5', '1/5', 'Có 6 kết quả thuận lợi trong tổng số 30 bạn.', 'There are 6 favourable outcomes among all 30 members.', true),
        o('3/8', '3/8', 'Con đã chia cho số bạn nữ. Bạn được chọn có thể là bất kì ai trong câu lạc bộ, nên mẫu số phải đếm lại.', 'You divided by the number of girls. Anyone in the club can be chosen, so count the denominator again.'),   // lỗi: 6/16
        o('2/5', '2/5', 'Con đã chia cho số bạn chơi cầu lông. Con đếm lại tất cả các kết quả có thể.', 'You divided by the number of badminton players. Count all the possible outcomes again.'),   // lỗi: 6/15
        o('8/15', '8/15', 'Con đã đếm tất cả các bạn nữ. Đề còn thêm một điều kiện về môn thể thao.', 'You counted all the girls. The question also has a condition about the sport.')   // lỗi: 16/30
      ], 'Tổng số bạn là 9 + 5 + 6 + 10 = 30. Có 6 bạn nữ chơi cầu lông, nên xác suất là 6/30 = 1/5.', 'There are 9 + 5 + 6 + 10 = 30 members. 6 girls play badminton, so the probability is 6/30 = 1/5.',
        figTable),
      // q14 · vận dụng · 63/150 · 400 = 168.
      q('q14', 'real-world', 'm8-probability', 'Giả sử trong 150 lượt khách vừa qua của một quán nước có 63 lượt gọi trà đào. Trong 400 lượt khách sắp tới, con dự đoán có khoảng bao nhiêu lượt gọi trà đào?', 'Suppose 63 of the last 150 customers at a drinks shop ordered peach tea. About how many of the next 400 customers would you expect to order it?', [
        o('Khoảng 313 lượt', 'About 313', 'Con đã cộng thêm phần chênh lệch 400 − 150. Khách tăng thêm đâu phải ai cũng gọi trà đào, con dùng tỉ số nhé.', 'You added the difference 400 − 150. Not every extra customer orders peach tea, so use a ratio.'),   // lỗi: 63 + 250
        o('Khoảng 42 lượt', 'About 42', 'Con số này là phần trăm lượt khách gọi trà đào, chưa phải số lượt. Con áp dụng phần trăm ấy cho nhóm khách mới.', 'This is the percentage who ordered it, not a number of customers. Apply that percentage to the new group.'),   // lỗi: dừng ở 42%
        o('Khoảng 168 lượt', 'About 168', 'Xác suất thực nghiệm là 63/150 = 0,42, rồi nhân với 400.', 'The experimental probability is 63/150 = 0.42; then multiply by 400.', true),
        o('Khoảng 232 lượt', 'About 232', 'Con đã tính cho các lượt không gọi trà đào. Con xem lại số nào phải đặt ở tử.', 'You worked with customers who did not order it. Check which number belongs in the numerator.')   // lỗi: 87/150 · 400
      ], 'Xác suất thực nghiệm là 63 : 150 = 0,42. Dự đoán có khoảng 400 · 0,42 = 168 lượt gọi trà đào.', 'The experimental probability is 63 : 150 = 0.42. Expect about 400 · 0.42 = 168 orders of peach tea.'),
      // q15 · vận dụng · (4 + n)/(14 + n) = 1/2 ⇒ n = 6.
      q('q15', 'what-if', 'm8-probability', 'Túi có 4 viên bi đỏ và 10 viên bi xanh cùng kích thước. Phải thêm bao nhiêu viên bi đỏ như thế để khi lấy ngẫu nhiên một viên, xác suất được bi đỏ là 1/2?', 'A bag has 4 red marbles and 10 blue marbles of the same size. How many more red marbles must be added so that the probability of picking a red one at random is 1/2?', [
        o('3 viên', '3 marbles', 'Con lấy một nửa của 14 viên. Nhưng thêm bi thì tổng số bi trong túi cũng tăng theo.', 'You took half of 14 marbles. But adding marbles also makes the total bigger.'),   // lỗi: 14 : 2 − 4, quên tổng thay đổi
        o('7 viên', '7 marbles', 'Đó là một nửa số bi lúc đầu, chưa trừ số bi đỏ đã có và cũng chưa tính tổng mới. Con đếm lại sau khi thêm.', 'That is half of the first total. It ignores the red ones already there and the new total. Count again after adding.'),   // lỗi: 14 : 2
        o('10 viên', '10 marbles', 'Trong túi đã có sẵn bi đỏ rồi. Con so số bi đỏ sau khi thêm với số bi xanh.', 'The bag already has some red marbles. Compare the reds after adding with the blues.'),   // lỗi: thêm đúng bằng số bi xanh, quên 4 viên đỏ có sẵn
        o('6 viên', '6 marbles', 'Khi đó có 10 viên đỏ và 10 viên xanh, tổng cộng 20 viên.', 'Then there are 10 red and 10 blue marbles, 20 in all.', true)
      ], 'Xác suất bằng 1/2 khi số bi đỏ bằng số bi xanh, tức là cần 10 viên đỏ. Đã có 4 viên nên thêm 6 viên: 10/20 = 1/2.', 'The probability is 1/2 when reds equal blues, so 10 reds are needed. There are 4 already, so add 6: 10/20 = 1/2.')
    ] },
    { title: { vi: 'Phần 4 · Tam giác đồng dạng và định lí Pythagore (Chương IX)', en: 'Part 4 · Similar triangles and the Pythagorean theorem (Chapter IX)' }, items: [
      // q16 · phản ví dụ · (40°, 70°, 70°) và (100°, 40°, 40°).
      q('q16', 'find-error', 'm8-similar', 'Hai tam giác cân, mỗi tam giác có một góc 40°. An nói: “Hai tam giác này chắc chắn đồng dạng.” Nhận xét nào đúng?', 'Two isosceles triangles each have a 40° angle. An says, “These two triangles must be similar.” Which comment is right?', [
        o('An đúng, vì hai tam giác cân nào cũng đồng dạng', 'An is right: any two isosceles triangles are similar', 'Con thử vẽ một tam giác cân thật nhọn và một tam giác cân thật bẹt rồi so các góc.', 'Draw one very pointed and one very flat isosceles triangle, then compare their angles.'),   // lỗi: coi mọi tam giác cân đồng dạng
        o('An sai, vì góc 40° có thể ở đỉnh, có thể ở đáy', 'An is wrong: the 40° may be at the apex or the base', 'Một tam giác có thể có các góc 40°, 70°, 70°, tam giác kia lại là 100°, 40°, 40°.', 'One triangle may have angles 40°, 70°, 70° and the other 100°, 40°, 40°.', true),
        o('An sai, vì phải biết độ dài cả ba cạnh mới kết luận được', 'An is wrong: all three side lengths are needed to decide', 'Đâu phải lúc nào cũng cần cạnh. Có một trường hợp đồng dạng chỉ dùng góc, con nhớ lại xem.', 'Sides are not always needed. One of the similarity cases uses angles only; can you recall it?'),   // lỗi: tưởng chỉ có trường hợp cạnh – cạnh – cạnh
        o('An đúng, vì chỉ cần một cặp góc bằng nhau là đủ', 'An is right: one pair of equal angles is enough', 'Trường hợp góc – góc cần mấy cặp góc bằng nhau? Con xem cặp thứ hai có chắc bằng nhau không.', 'How many pairs of equal angles does the AA case need? Is the second pair sure to be equal?')   // lỗi: dùng trường hợp g.g chỉ với một cặp góc
      ], 'Góc 40° ở đỉnh thì hai góc đáy là 70°. Góc 40° ở đáy thì góc ở đỉnh là 100°. Hai tam giác như thế không đồng dạng.', 'With 40° at the apex, the base angles are 70°. With 40° at the base, the apex is 100°. Two such triangles are not similar.'),
      // q17 · thông hiểu · NP = BC · MN/AB = 10 · 9/6 = 15.
      q('q17', 'compute', 'm8-similar', 'Trên hình, △ABC ∽ △MNP, số đo tính bằng xăng-ti-mét. Cạnh NP dài bao nhiêu?', 'In the picture, △ABC ∽ △MNP and lengths are in centimetres. How long is NP?', [
        o('13 cm', '13 cm', 'Con đã cộng thêm 3 cm vì 9 hơn 6 là 3. Hai tam giác đồng dạng thì các cạnh cùng gấp lên, không cùng cộng thêm.', 'You added 3 cm because 9 is 3 more than 6. In similar triangles sides are multiplied, not increased by a sum.'),   // lỗi: cộng hiệu
        o('10,5 cm', '10.5 cm', 'Con đã lấy cạnh CA để tính. Con nhìn thứ tự đỉnh trong cách viết △ABC ∽ △MNP để tìm cạnh ứng với NP.', 'You used side CA. Look at the vertex order in △ABC ∽ △MNP to find the side matching NP.'),   // lỗi: nhầm cạnh tương ứng: 7 · 1,5
        o('15 cm', '15 cm', 'NP ứng với BC, mà mỗi cạnh của △MNP gấp 9/6 = 1,5 lần cạnh tương ứng.', 'NP matches BC, and each side of △MNP is 9/6 = 1.5 times its matching side.', true),
        o('20/3 cm', '20/3 cm', 'Con đã nhân với tỉ số bị lật ngược. Tam giác MNP lớn hơn hay nhỏ hơn tam giác ABC?', 'You used the ratio upside down. Is triangle MNP larger or smaller than triangle ABC?')   // lỗi: 10 · 6/9
      ], '△ABC ∽ △MNP nên AB/MN = BC/NP, tức là 6/9 = 10/NP. Vậy NP = 10 · 9 : 6 = 15 (cm).', '△ABC ∽ △MNP, so AB/MN = BC/NP, that is 6/9 = 10/NP. So NP = 10 · 9 : 6 = 15 cm.',
        figSimilar),
      // q18 · thông hiểu · BH = 12, AH² = 37² − 12² = 1 225 = 35².
      q('q18', 'compute', 'm8-pythagoras', 'Tam giác ABC cân tại A có AB = AC = 37 cm, BC = 24 cm. Đường cao AH dài bao nhiêu?', 'Triangle ABC is isosceles with AB = AC = 37 cm and BC = 24 cm. How long is the altitude AH?', [
        o('25 cm', '25 cm', 'Con đã trừ thẳng hai độ dài. Định lí Pythagore dùng bình phương của các cạnh.', 'You subtracted the lengths themselves. The Pythagorean theorem uses the squares of the sides.'),   // lỗi: 37 − 12
        o('√793 cm', '√793 cm', 'Con đã dùng cả cạnh BC. Đường cao AH chia BC thế nào khi tam giác cân tại A?', 'You used the whole of BC. How does AH divide BC when the triangle is isosceles at A?'),   // lỗi: 37² − 24²
        o('√1 513 cm', '√1 513 cm', 'Con đã cộng hai bình phương. Trong tam giác AHB, cạnh nào là cạnh huyền?', 'You added the squares. Which side is the hypotenuse in triangle AHB?'),   // lỗi: 37² + 12²
        o('35 cm', '35 cm', 'H là trung điểm của BC nên BH = 12 cm, rồi AH² = 37² − 12² = 1 225.', 'H is the midpoint of BC, so BH = 12 cm and AH² = 37² − 12² = 1 225.', true)
      ], 'Tam giác cân tại A nên H là trung điểm của BC, BH = 12 cm. Tam giác AHB vuông tại H: AH² = 37² − 12² = 1 369 − 144 = 1 225, nên AH = 35 cm.', 'The triangle is isosceles at A, so H is the midpoint of BC and BH = 12 cm. In right triangle AHB: AH² = 37² − 12² = 1 369 − 144 = 1 225, so AH = 35 cm.'),
      // q19 · vận dụng · √(120² + 90²) = 150; 120 + 90 − 150 = 60.
      q('q19', 'real-world', 'm8-pythagoras', 'Giả sử một công viên hình chữ nhật có kích thước như hình. Đi tắt từ A đến C theo đường chéo thì ngắn hơn đi dọc hai cạnh AB, BC bao nhiêu mét?', 'Suppose a rectangular park has the measurements shown. How many metres shorter is the diagonal path from A to C than walking along sides AB and BC?', [
        o('60 m', '60 m', 'Đi tắt hết 150 m, còn đi dọc hai cạnh hết 210 m.', 'The short cut is 150 m, while the two sides take 210 m.', true),
        o('150 m', '150 m', 'Đó là độ dài đường đi tắt. Đề hỏi đường tắt ngắn hơn đường kia bao nhiêu, con còn một phép tính nữa.', 'That is the length of the short cut. The question asks how much shorter it is, so one step is left.'),   // lỗi: dừng ở đường chéo
        o('210 m', '210 m', 'Đó là quãng đường đi dọc hai cạnh. Con tính thêm đường chéo rồi so sánh hai đường.', 'That is the walk along the two sides. Now find the diagonal and compare the two routes.'),   // lỗi: dừng ở tổng hai cạnh
        o('30 m', '30 m', 'Con đã lấy hiệu của hai cạnh. Đường chéo là cạnh huyền, con tính bằng định lí Pythagore.', 'You subtracted one side from the other. The diagonal is a hypotenuse, so use the Pythagorean theorem.')   // lỗi: 120 − 90
      ], 'AC² = 120² + 90² = 22 500 nên AC = 150 m. Đi dọc hai cạnh hết 120 + 90 = 210 m. Đi tắt ngắn hơn 210 − 150 = 60 (m).', 'AC² = 120² + 90² = 22 500, so AC = 150 m. Along the sides it is 120 + 90 = 210 m. The short cut saves 210 − 150 = 60 m.',
        figPark),
      // q20 · vận dụng · BD = 1,2 · (4 + 6)/4 = 3.
      q('q20', 'real-world', 'm8-similar-right', 'Giả sử một mái dốc OD được đỡ bằng hai cột thẳng đứng AC và BD như hình. Cột BD cao bao nhiêu?', 'Suppose a sloping roof OD is held up by two vertical posts AC and BD as shown. How tall is post BD?', [
        o('1,8 m', '1.8 m', 'Con đã dùng đoạn AB = 6 m. Trong tam giác OBD, cạnh nằm trên mặt nền kéo dài từ đâu đến đâu?', 'You used AB = 6 m. In triangle OBD, where does the side along the ground start and end?'),   // lỗi: 1,2 · 6/4
        o('3 m', '3 m', 'OB = 10 m gấp 2,5 lần OA nên cột BD cũng gấp 2,5 lần cột AC.', 'OB = 10 m is 2.5 times OA, so post BD is also 2.5 times post AC.', true),
        o('7,2 m', '7.2 m', 'Con đã cộng thêm 6 m vào chiều cao cột. Hai tam giác đồng dạng thì các cạnh tỉ lệ, con lập tỉ số nhé.', 'You added 6 m to the height of the post. Similar triangles have proportional sides, so set up a ratio.'),   // lỗi: 1,2 + 6
        o('0,48 m', '0.48 m', 'Con đã lật ngược tỉ số. Con nhìn hình xem cột BD cao hơn hay thấp hơn cột AC.', 'Your ratio is upside down. Look at the picture: is post BD taller or shorter than post AC?')   // lỗi: 1,2 · 4/10
      ], 'Hai tam giác vuông OAC và OBD có chung góc nhọn O nên đồng dạng: BD/AC = OB/OA = (4 + 6)/4 = 2,5. Vậy BD = 1,2 · 2,5 = 3 (m).', 'Right triangles OAC and OBD share the acute angle O, so they are similar: BD/AC = OB/OA = (4 + 6)/4 = 2.5. So BD = 1.2 · 2.5 = 3 m.',
        figRoof),
      // q21 · nhận biết · 9/6 = 15/10.
      q('q21', 'explain', 'm8-similar-right', 'Hình chữ nhật nào đồng dạng với hình chữ nhật 6 cm × 10 cm?', 'Which rectangle is similar to a 6 cm × 10 cm rectangle?', [
        o('8 cm × 12 cm', '8 cm × 12 cm', 'Con đã cộng thêm 2 cm vào mỗi cạnh. Con chia từng cặp cạnh xem hai tỉ số có bằng nhau không.', 'You added 2 cm to each side. Divide each pair of sides: are the two ratios equal?'),   // lỗi: cộng cùng một số
        o('12 cm × 10 cm', '12 cm × 10 cm', 'Con mới gấp đôi một cạnh. Muốn đồng dạng thì cả hai cạnh phải cùng gấp lên một số lần.', 'You doubled only one side. For similar shapes both sides must be multiplied by the same number.'),   // lỗi: chỉ phóng to một chiều
        o('36 cm × 100 cm', '36 cm × 100 cm', 'Con đã bình phương từng cạnh. Con so xem hai cạnh có cùng gấp lên một số lần không.', 'You squared each side. Were both sides multiplied by the same number?'),   // lỗi: bình phương mỗi cạnh
        o('9 cm × 15 cm', '9 cm × 15 cm', 'Cả hai cạnh cùng gấp 1,5 lần.', 'Both sides are multiplied by 1.5.', true)
      ], 'Hai hình chữ nhật đồng dạng khi các cạnh tương ứng tỉ lệ: 9/6 = 15/10 = 1,5.', 'Two rectangles are similar when matching sides are proportional: 9/6 = 15/10 = 1.5.')
    ] },
    { title: { vi: 'Phần 5 · Hình chóp tam giác đều, hình chóp tứ giác đều (Chương X)', en: 'Part 5 · Regular triangular and square pyramids (Chapter X)' }, items: [
      // q22 · thông hiểu · p = 4 · 12 : 2 = 24; S = 24 · 9 = 216.
      q('q22', 'compute', 'm8-pyramids', 'Diện tích xung quanh của hình chóp tứ giác đều trên hình bằng bao nhiêu?', 'What is the lateral area of the regular square pyramid in the picture?', [
        o('54 cm²', '54 cm²', 'Đó là diện tích của một mặt bên. Hình chóp này có mấy mặt bên bằng nhau?', 'That is the area of one side face. How many equal side faces does this pyramid have?'),   // lỗi: 12 · 9 : 2
        o('432 cm²', '432 cm²', 'Con đã lấy cả chu vi đáy nhân với trung đoạn. Mỗi mặt bên là hình tam giác, con xem lại công thức.', 'You multiplied the whole base perimeter by the slant height. Each side face is a triangle, so check the formula.'),   // lỗi: quên chia đôi
        o('216 cm²', '216 cm²', 'Nửa chu vi đáy là 24 cm, nhân với trung đoạn 9 cm.', 'Half the base perimeter is 24 cm; multiply by the slant height 9 cm.', true),
        o('360 cm²', '360 cm²', 'Con đã cộng cả diện tích đáy. Diện tích xung quanh gồm những mặt nào?', 'You added the base area too. Which faces make up the lateral area?')   // lỗi: 216 + 144, diện tích toàn phần
      ], 'S xung quanh = p · d, với p là nửa chu vi đáy, d là trung đoạn: (12 · 4 : 2) · 9 = 24 · 9 = 216 (cm²).', 'Lateral area = p · d, where p is half the base perimeter and d is the slant height: (12 · 4 : 2) · 9 = 24 · 9 = 216 cm².',
        figPyramid),
      // q23 · vận dụng · 9² · 20 = 1 620; chóp 540; bỏ đi 1 080.
      q('q23', 'real-world', 'm8-pyramids', 'Giả sử bác thợ gọt một khối gỗ hình hộp chữ nhật, đáy là hình vuông cạnh 9 cm, cao 20 cm, thành hình chóp tứ giác đều có cùng đáy và cùng chiều cao. Phần gỗ bị gọt bỏ có thể tích bao nhiêu?', 'Suppose a carpenter carves a rectangular block, with a square base of side 9 cm and height 20 cm, into a regular square pyramid with the same base and height. What volume of wood is cut away?', [
        o('540 cm³', '540 cm³', 'Đó là thể tích hình chóp, tức là phần gỗ giữ lại. Đề hỏi phần bị bỏ đi.', 'That is the volume of the pyramid, the wood that is kept. The question asks about the wood removed.'),   // lỗi: tính phần còn lại
        o('1 080 cm³', '1 080 cm³', 'Hình chóp chỉ bằng 1/3 khối gỗ, nên phần bỏ đi bằng 2/3 khối gỗ.', 'The pyramid is only 1/3 of the block, so 2/3 of the block is removed.', true),
        o('810 cm³', '810 cm³', 'Con đã coi hình chóp bằng một nửa khối gỗ. Con nhớ lại phải rót mấy lần nước từ hình chóp mới đầy hình lăng trụ.', 'You took the pyramid as half the block. How many pyramids of water fill the matching prism?'),   // lỗi: dùng 1/2 thay vì 1/3
        o('1 620 cm³', '1 620 cm³', 'Đó là thể tích cả khối gỗ ban đầu. Con còn phải trừ phần gỗ giữ lại.', 'That is the whole block. You still need to subtract the wood that is kept.')   // lỗi: dừng ở thể tích khối hộp
      ], 'Khối gỗ có thể tích 9 · 9 · 20 = 1 620 (cm³). Hình chóp có thể tích 1 620 : 3 = 540 (cm³). Phần gọt bỏ là 1 620 − 540 = 1 080 (cm³).', 'The block has volume 9 · 9 · 20 = 1 620 cm³. The pyramid has volume 1 620 : 3 = 540 cm³. The wood removed is 1 620 − 540 = 1 080 cm³.'),
      // q24 · thiếu dữ kiện · biết a thì d = √(8² + (a/2)²), S = 2a · d.
      q('q24', 'explain', 'm8-pyramids', 'Một hình chóp tứ giác đều có chiều cao 8 cm. Để tính được diện tích xung quanh, con cần biết thêm điều gì là vừa đủ?', 'A regular square pyramid has height 8 cm. What extra information is just enough to find its lateral area?', [
        o('Chỉ cần độ dài cạnh đáy', 'Only the base edge length', 'Từ chiều cao và nửa cạnh đáy, định lí Pythagore cho ta trung đoạn.', 'The height and half the base edge give the slant height by the Pythagorean theorem.', true),
        o('Không cần gì thêm, trung đoạn là 8 cm', 'Nothing: the slant height is 8 cm', 'Con đã coi chiều cao là trung đoạn. Trung đoạn nằm trên mặt bên, còn chiều cao đi thẳng từ đỉnh xuống tâm đáy.', 'You took the height as the slant height. The slant height lies on a side face; the height goes straight down to the centre of the base.'),   // lỗi: nhầm chiều cao với trung đoạn
        o('Phải có cả cạnh đáy lẫn trung đoạn', 'Both the base edge and the slant height', 'Biết cả hai thì tính được, nhưng có một số đo thừa. Con tìm tam giác vuông có chiều cao là một cạnh góc vuông.', 'Both would work, but one of them is not needed. Look for a right triangle with the height as a leg.'),   // lỗi: không thấy trung đoạn tính được từ chiều cao
        o('Chỉ cần biết đáy là hình vuông', 'Only that the base is a square', 'Hình chóp tứ giác đều nào cũng có đáy là hình vuông. Điều này chưa cho con độ dài nào mới.', 'Every regular square pyramid has a square base. This gives you no new length.')   // lỗi: nhầm hình dạng với kích thước
      ], 'Gọi cạnh đáy là a. Chiều cao và a/2 là hai cạnh góc vuông, trung đoạn d là cạnh huyền: d² = 8² + (a/2)². Biết a là tính được d, rồi tính S xung quanh = 2a · d.', 'Let a be the base edge. The height and a/2 are the legs and the slant height d is the hypotenuse: d² = 8² + (a/2)². So a gives d, and the lateral area is 2a · d.')
    ] }
  ];

  /* ---------- tự luận: lời giải từng bước kèm điểm từng ý ---------- */
  var written = [
    // tl1 · Chương VI · P = 3/x; P(−6) = −1/2; x = 4 không thoả mãn điều kiện xác định
    { id: 'tl1', points: 1, review: 'm8-fractions-alg-ops',
      prompt: { vi: '**Bài 1** (1 điểm). Cho biểu thức P = [2x/(x² − 16) − 1/(x + 4)] · (3x − 12)/x, với x ≠ 0, x ≠ 4 và x ≠ −4.\na) Rút gọn P.\nb) Tính giá trị của P tại x = −6. Có tính được giá trị của P tại x = 4 không? Vì sao?',
        en: '**Problem 1** (1 point). Let P = [2x/(x² − 16) − 1/(x + 4)] · (3x − 12)/x, where x ≠ 0, x ≠ 4 and x ≠ −4.\na) Simplify P.\nb) Find the value of P at x = −6. Can you find the value of P at x = 4? Why?' },
      solution: { vi: '• a) Quy đồng trong ngoặc, mẫu chung là (x − 4)(x + 4): 2x/(x² − 16) − 1/(x + 4) = (2x − (x − 4))/((x − 4)(x + 4)) (0,25 điểm)\n• Thu gọn: (x + 4)/((x − 4)(x + 4)) = 1/(x − 4) (0,25 điểm)\n• Nhân: P = 1/(x − 4) · 3(x − 4)/x = 3/x (0,25 điểm)\n• b) Tại x = −6 (thoả mãn điều kiện), P = 3/(−6) = −1/2. Tại x = 4 thì không tính được, vì mẫu x² − 16 của biểu thức ban đầu bằng 0, dù 3/x vẫn tính được (0,25 điểm)\n• Tự chấm: làm đủ các bước là **Đúng hết**; rút gọn đúng nhưng thiếu câu b, hoặc sai một dấu, là **Đúng một phần**; chưa quy đồng được là **Chưa đúng**.',
        en: '• a) Use the common denominator (x − 4)(x + 4) inside the brackets: 2x/(x² − 16) − 1/(x + 4) = (2x − (x − 4))/((x − 4)(x + 4)) (0.25 pts)\n• Simplify: (x + 4)/((x − 4)(x + 4)) = 1/(x − 4) (0.25 pts)\n• Multiply: P = 1/(x − 4) · 3(x − 4)/x = 3/x (0.25 pts)\n• b) At x = −6 (allowed), P = 3/(−6) = −1/2. At x = 4 there is no value, because the denominator x² − 16 of the original expression is 0, even though 3/x can be worked out (0.25 pts)\n• Mark yourself: all steps done is **All right**; a correct simplification without part b, or one sign slip, is **Partly right**; no common denominator is **Not yet right**.' } },
    // tl2 · Chương VII · x = 13 ngày; 40 · 13 = 520 cây; thực tế 50 · 11 = 550 = 520 + 30
    { id: 'tl2', points: 1, review: 'm8-word-problems',
      prompt: { vi: '**Bài 2** (1 điểm). Giả sử một đội dự định mỗi ngày trồng 40 cây. Khi làm, mỗi ngày đội trồng được 50 cây nên xong sớm hơn dự định 2 ngày và còn trồng thêm được 30 cây. Hỏi theo dự định, đội phải trồng bao nhiêu cây?',
        en: '**Problem 2** (1 point). Suppose a team planned to plant 40 trees a day. They actually planted 50 trees a day, so they finished 2 days earlier than planned and also planted 30 extra trees. How many trees did they plan to plant?' },
      solution: { vi: '• Gọi x (ngày) là thời gian trồng theo dự định, x > 2. Theo dự định, đội phải trồng 40x cây (0,25 điểm)\n• Thực tế đội trồng trong x − 2 ngày, được 50(x − 2) cây, nhiều hơn dự định 30 cây. Ta có phương trình 50(x − 2) = 40x + 30 (0,25 điểm)\n• Giải: 50x − 100 = 40x + 30, 10x = 130, x = 13. Giá trị này thoả mãn điều kiện x > 2 (0,25 điểm)\n• Số cây theo dự định là 40 · 13 = 520 (cây). Thử lại: 50 · 11 = 550 = 520 + 30 (0,25 điểm)\n• Con gọi x là số cây dự định và giải x/40 − (x + 30)/50 = 2 thì cũng đúng.\n• Tự chấm: đủ bốn ý là **Đúng hết**; lập đúng phương trình nhưng giải sai, hoặc dừng ở x = 13, là **Đúng một phần**; chưa lập được phương trình là **Chưa đúng**.',
        en: '• Let x (days) be the planned time, x > 2. The plan was to plant 40x trees (0.25 pts)\n• The team actually worked x − 2 days and planted 50(x − 2) trees, 30 more than planned. The equation is 50(x − 2) = 40x + 30 (0.25 pts)\n• Solve: 50x − 100 = 40x + 30, 10x = 130, x = 13. This satisfies x > 2 (0.25 pts)\n• The planned number of trees is 40 · 13 = 520. Check: 50 · 11 = 550 = 520 + 30 (0.25 pts)\n• Letting x be the planned number of trees and solving x/40 − (x + 30)/50 = 2 is also right.\n• Mark yourself: all four steps is **All right**; the right equation but a slip in solving, or stopping at x = 13, is **Partly right**; no equation is **Not yet right**.' } },
    // tl3 · Chương IX · BC = 20 cm; DE = 6 cm; CE = 8 cm
    { id: 'tl3', points: 1, review: 'm8-similar-right',
      prompt: { vi: '**Bài 3** (1 điểm). Cho tam giác ABC vuông tại A, AB = 12 cm, AC = 16 cm. Trên cạnh AC lấy điểm D sao cho CD = 10 cm. Kẻ DE vuông góc với BC tại E (xem hình).\na) Chứng minh △CED ∽ △CAB.\nb) Tính độ dài các đoạn thẳng BC, DE và CE.',
        en: '**Problem 3** (1 point). Triangle ABC has a right angle at A, AB = 12 cm and AC = 16 cm. Point D is on side AC with CD = 10 cm. DE is perpendicular to BC at E (see the picture).\na) Prove that △CED ∽ △CAB.\nb) Find the lengths BC, DE and CE.' },
      solution: { vi: '• a) Tam giác CED vuông tại E, tam giác CAB vuông tại A và hai tam giác có chung góc nhọn C, nên △CED ∽ △CAB (0,25 điểm)\n• b) Theo định lí Pythagore, BC² = AB² + AC² = 12² + 16² = 400, nên BC = 20 cm (0,25 điểm)\n• Từ câu a suy ra ED/AB = CE/CA = CD/CB = 10/20 = 1/2 (0,25 điểm)\n• Vậy DE = 12 · 1/2 = 6 (cm) và CE = 16 · 1/2 = 8 (cm) (0,25 điểm)\n• Tự chấm: chứng minh đủ và tính đúng ba độ dài là **Đúng hết**; đúng một trong hai câu a, b là **Đúng một phần**; chưa làm được câu nào là **Chưa đúng**.',
        en: '• a) Triangle CED has a right angle at E, triangle CAB has a right angle at A, and they share the acute angle C, so △CED ∽ △CAB (0.25 pts)\n• b) By the Pythagorean theorem, BC² = AB² + AC² = 12² + 16² = 400, so BC = 20 cm (0.25 pts)\n• From part a, ED/AB = CE/CA = CD/CB = 10/20 = 1/2 (0.25 pts)\n• So DE = 12 · 1/2 = 6 cm and CE = 16 · 1/2 = 8 cm (0.25 pts)\n• Mark yourself: a full proof and three correct lengths is **All right**; only part a or only part b right is **Partly right**; neither part done is **Not yet right**.' },
      figure: figWritten3 }
  ];

  KL.mockExams.register({
    id: 'toan8-hk2', course: 'toan8', grade: 8, month: 5, final: true, minutes: 60,
    title: { vi: 'Ôn cuối năm · Toán 8', en: 'End-of-year review · Grade 8 maths' },
    scope: { vi: 'Ôn cả học kỳ 2: Chương VI–X (Bài 21–39)', en: 'All of semester 2: Chapters VI–X (Lessons 21–39)' },
    intro: [{ vi: 'Đề ôn cả học kỳ 2, giống đề kiểm tra cuối năm. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'A review of all of semester 2, like the end-of-year test. Do the written problems on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
