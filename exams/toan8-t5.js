/* Thi thử tháng 5 · Toán 8 (Kết nối tri thức, tập hai): Chương X · Hình chóp tam giác đều, hình chóp tứ giác đều (Bài 38–39)
 * và ôn học kỳ 2 (Chương VI, VII, VIII, IX). 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm, con tự chấm), 45 phút.
 * Phạm vi và thuật ngữ đối chiếu SGK Toán 8 tập hai và các bài m8-pyramids, m8-fractions-alg … m8-similar-right; câu chữ, số liệu, hình đều tự soạn.
 * Dòng "lỗi" cạnh mỗi phương án sai ghi lỗi thật ứng với phương án đó; phản hồi chỉ ra chỗ cần xem lại, không đọc đáp số.
 * 9 hình (khung rộng 400, chữ cỡ 20 trở lên): q01, q02, q06, q08, q16, q19, q21, q22, tl1.
 * Hình chóp vẽ xiên, cạnh khuất nét đứt. Chiều sâu KHÔNG đúng tỉ lệ (cạnh bên vẽ ra cũng vậy). Ở chóp tứ giác, cạnh đáy phía trước,
 * chiều cao SO, đoạn ON và trung đoạn SN (N là trung điểm cạnh đáy bên phải) đều đúng tỉ lệ, góc SON vẽ đúng 90°. q01 chỉ để gọi tên đoạn, không có số đo.
 * tests/exams-toan8-t5.test.js tính lại mọi đáp số, mọi phương án sai và đo lại các hình.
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
  function toward(P, Q, d) { var l = Math.hypot(Q[0] - P[0], Q[1] - P[1]); return [P[0] + (Q[0] - P[0]) * d / l, P[1] + (Q[1] - P[1]) * d / l]; }
  /** Kí hiệu góc vuông tại V, hai cạnh đi về phía P và Q. */
  function square(V, P, Q, d) {
    var a = toward(V, P, d || 13), b = toward(V, Q, d || 13), c = [a[0] + b[0] - V[0], a[1] + b[1] - V[1]];
    return '<polyline class="right-angle" points="' + [a, c, b].map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' ') + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  }
  function mid(P, Q) { return [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2]; }
  function hidden(s) { return '<g class="hidden-edges">' + s + '</g>'; }
  /** Hình chóp tứ giác đều S.ABCD: cạnh đáy a, chiều cao h, mỗi đơn vị dài k; v là hướng vẽ xiên của chiều sâu. O là tâm đáy, N là trung điểm BC. */
  function pyramid(A, a, h, k, v) {
    var B = [A[0] + a * k, A[1]], C = [B[0] + v[0], B[1] + v[1]], D = [A[0] + v[0], A[1] + v[1]], O = mid(A, C), S = [O[0], O[1] - h * k], N = mid(B, C), thin = { w: 2, dash: true, color: BLUE }, edge = { color: BLUE };
    var s = poly([S, A, B], 'face', FILL) + poly([S, B, C], 'face', '#bfdbfe') + hidden(line(A, D, thin) + line(D, C, thin) + line(S, D, thin));
    s += line(A, B, { color: BLUE, cls: 'base' }) + line(B, C, edge) + line(S, A, edge) + line(S, B, edge) + line(S, C, edge);
    s += label([S[0], S[1] - 15], 'S') + label([A[0] - 14, A[1] + 8], 'A') + label([B[0] + 14, B[1] + 10], 'B') + label([C[0] + 15, C[1] - 2], 'C');
    return { svg: s, A: A, B: B, C: C, D: D, O: O, S: S, N: N };
  }
  function height(p) { return line(p.S, p.O, { dash: true, w: 3, cls: 'height' }); }

  /* ---------- q01: hình chóp tam giác đều S.DEF, O là trọng tâm đáy, I là trung điểm EF; không có số đo ---------- */
  var figNames = (function () {
    var D = [56, 214], E = [140, 272], F = [350, 186], I = mid(E, F), O = [(D[0] + E[0] + F[0]) / 3, (D[1] + E[1] + F[1]) / 3], S = [O[0], 38], s = '';
    s += poly([S, D, E], 'face', FILL) + poly([S, E, F], 'face', '#bfdbfe') + hidden(line(D, F, { w: 2, dash: true, color: BLUE }) + line(D, I, { w: 2, dash: true }));
    s += line(D, E, { color: BLUE }) + line(E, F, { color: BLUE }) + line(S, D, { color: BLUE }) + line(S, E, { color: BLUE }) + line(S, F, { color: BLUE });
    s += line(S, O, { dash: true, cls: 'height' }) + line(S, I, { cls: 'slant' }) + dot(O) + dot(I);
    s += label([S[0], 20], 'S') + label([D[0] - 16, D[1]], 'D') + label([E[0] - 2, E[1] + 16], 'E') + label([F[0] + 16, F[1]], 'F') + label([O[0] - 14, O[1] + 18], 'O') + label([I[0] + 12, I[1] + 17], 'I');
    return fig(306, s, 'Hình chóp tam giác đều S.DEF, cạnh khuất vẽ nét đứt. Có vẽ thêm các đoạn SO, SI, DI. Điểm O nằm trên đoạn DI, điểm I nằm giữa E và F.',
      'A regular triangular pyramid S.DEF with hidden edges dashed. The segments SO, SI and DI are also drawn. O is on DI, and I is midway between E and F.');
  })();

  /* ---------- q02: bốn miếng bìa. 1: hình vuông cạnh 44, tam giác cao 50. 2: hình vuông cạnh 64, tam giác cao 20 (ngắn hơn nửa cạnh nên không chụm được).
     3: như hình 1 nhưng thiếu một tam giác. 4: chữ nhật 60 × 36, tam giác cao √(40² + 18²) và 50 (gấp được hình chóp nhưng đáy không vuông) ---------- */
  var figNets = (function () {
    function net(cx, cy, w, h, up, side, three) {
      var l = cx - w / 2, r = cx + w / 2, t = cy - h / 2, b = cy + h / 2, st = { color: BLUE, w: 2, dash: true }, s = '';
      s += poly([[l, t], [r, t], [cx, t - up]], 'flap', FILL, BLUE) + poly([[l, t], [l, b], [l - side, cy]], 'flap', FILL, BLUE) + poly([[r, t], [r, b], [r + side, cy]], 'flap', FILL, BLUE);
      if (!three) s += poly([[l, b], [r, b], [cx, b + up]], 'flap', FILL, BLUE);
      return s + poly([[l, t], [r, t], [r, b], [l, b]], 'bottom', '#fef3c7', BLUE);
    }
    var up4 = Math.sqrt(40 * 40 + 18 * 18), s = '';
    s += net(286, 86, 44, 44, 50, 50) + net(100, 248, 44, 44, 50, 50, true) + net(100, 86, 64, 64, 20, 20) + net(300, 248, 60, 36, up4, 50);
    [[8, 20, 1], [208, 20, 2], [8, 180, 3], [208, 180, 4]].forEach(function (c) { s += label([c[0], c[1]], 'Hình ' + c[2], { anchor: 'start', color: SOFT }, 'Fig. ' + c[2]); });
    return fig(332, s, 'Bốn miếng bìa. Mỗi miếng có một phần đáy bốn cạnh màu vàng và các tam giác cân màu xanh gắn vào cạnh đáy. Hình 1: đáy vuông, bốn tam giác thấp hơn nửa cạnh đáy. Hình 2: đáy vuông, bốn tam giác cao hơn cạnh đáy. Hình 3: đáy vuông, ba tam giác. Hình 4: đáy chữ nhật, bốn tam giác.',
      'Four pieces of card. Each has a yellow four-sided base with blue isosceles triangles attached to its edges. Fig. 1: square base, four triangles shorter than half the base edge. Fig. 2: square base, four triangles taller than the base edge. Fig. 3: square base, three triangles. Fig. 4: rectangular base, four triangles.');
  })();

  /* ---------- q06: cạnh đáy 14 cm, chiều cao 24 cm; 1 cm = 8 đơn vị ---------- */
  var figTall = (function () {
    var p = pyramid([150, 248], 14, 24, 8, [60, -40]), x = 104, s = p.svg + height(p) + dot(p.O), g = { color: SOFT, w: 2 };
    s += line([x, p.S[1]], [x, p.O[1]], g) + line([x - 7, p.S[1]], [x + 7, p.S[1]], g) + line([x - 7, p.O[1]], [x + 7, p.O[1]], g);
    s += label([x - 12, 130], '24 cm', { anchor: 'end' }) + label([mid(p.A, p.B)[0], 268], '14 cm') + label([p.O[0] - 14, p.O[1] - 2], 'O');
    return fig(290, s, 'Hình chóp tứ giác đều đỉnh S, cạnh khuất vẽ nét đứt, O là tâm đáy. Cạnh đáy ghi 14 cm. Vạch đo bên trái ghi chiều cao SO là 24 cm.',
      'A regular square pyramid with apex S, hidden edges dashed; O is the centre of the base. The base edge is labelled 14 cm. A measuring bar on the left gives the height SO as 24 cm.');
  })();

  /* ---------- q08: cạnh đáy 24 cm (không ghi), SO = 9 cm, SN = 15 cm; 1 cm = 10 đơn vị ---------- */
  var figFlat = (function () {
    var p = pyramid([30, 164], 24, 9, 10, [100, -40]), s = p.svg + height(p) + line(p.O, p.N, { dash: true, w: 2 }) + line(p.S, p.N, { color: RED, w: 4, cls: 'slant' }) + square(p.O, p.S, p.N) + dot(p.O);
    s += label([p.O[0] - 14, p.O[1] - 2], 'O') + label([p.N[0] + 15, p.N[1] + 8], 'N', { color: RED });
    return fig(194, s, 'Hình chóp tứ giác đều đỉnh S, cạnh khuất vẽ nét đứt. SO nét đứt nối S với tâm đáy O. SN màu đỏ nối S với trung điểm N của cạnh đáy BC. Góc SON có kí hiệu góc vuông.',
      'A regular square pyramid with apex S and hidden edges dashed. The dashed segment SO joins S to the centre O of the base. The red segment SN joins S to N, the midpoint of base edge BC. Angle SON is marked as a right angle.');
  })();

  /* ---------- q16: đường thẳng đi xuống, cắt Oy phía trên O; không ghi số ---------- */
  var figDown = (function () {
    var O = [180, 160], s = '';
    s += line([40, 160], [360, 160], { w: 2 }) + poly([[369, 160], [357, 155], [357, 165]], 'tip', INK) + line([180, 226], [180, 22], { w: 2 }) + poly([[180, 13], [175, 25], [185, 25]], 'tip', INK);
    s += line([60, 40], [340, 208], { color: BLUE, w: 4, cls: 'graph' });
    s += label([O[0] - 14, O[1] + 18], 'O', { italic: true, color: SOFT }) + label([362, 140], 'x', { italic: true }) + label([200, 22], 'y', { italic: true });
    return fig(236, s, 'Hai trục toạ độ Ox, Oy và một đường thẳng màu xanh. Từ trái sang phải, đường thẳng đi xuống, cắt trục Oy ở phía trên O rồi cắt trục Ox ở bên phải O.',
      'Axes Ox and Oy and a blue line. From left to right the line goes down, crossing the y-axis above O and then the x-axis to the right of O.');
  })();

  /* ---------- q19: AC và BD cắt nhau tại O, góc AOB = 60°; OA = 4, OB = 5, OC = 10, OD = 8; 1 cm = 22 đơn vị ---------- */
  var figCross = (function () {
    var k = 22, c = Math.cos(Math.PI / 6), O = [140, 116];
    function at(d, sx, sy) { return [O[0] + sx * d * k * c, O[1] + sy * d * k * 0.5]; }
    var A = at(4, -1, -1), C = at(10, 1, 1), B = at(5, -1, 1), D = at(8, 1, -1), s = '';
    s += poly([O, A, B], 'tri', FILL) + poly([O, C, D], 'tri', '#fef3c7') + line(A, C, { color: BLUE, cls: 'ac' }) + line(B, D, { color: BLUE, cls: 'bd' }) + line(A, B) + line(C, D) + dot(O);
    s += label([A[0] - 14, A[1] - 8], 'A') + label([B[0] - 14, B[1] + 8], 'B') + label([C[0] + 15, C[1] + 6], 'C') + label([D[0] + 15, D[1] - 6], 'D') + label([O[0], O[1] - 24], 'O');
    s += label([mid(O, A)[0] + 4, mid(O, A)[1] - 19], '4') + label([mid(O, B)[0] + 6, mid(O, B)[1] + 20], '5') + label([mid(O, C)[0] - 10, mid(O, C)[1] + 20], '10') + label([mid(O, D)[0] - 8, mid(O, D)[1] - 19], '8');
    return fig(250, s, 'Hai đoạn thẳng AC và BD cắt nhau tại O, nối A với B và C với D thành hai tam giác. OA = 4, OB = 5, OC = 10, OD = 8.',
      'Segments AC and BD cross at O; joining A to B and C to D makes two triangles. OA = 4, OB = 5, OC = 10, OD = 8.');
  })();

  /* ---------- q21: hai cột cao 4 m và 12 m, cách nhau 15 m; 1 m = 16 đơn vị ---------- */
  var figPoles = (function () {
    var k = 16, y = 224, P = [76, y], Q = [76 + 15 * k, y], T = [P[0], y - 4 * k], U = [Q[0], y - 12 * k], s = '';
    s += line([20, y], [380, y], { color: SOFT }) + line(P, T, { color: BLUE, w: 6, cls: 'pole' }) + line(Q, U, { color: BLUE, w: 6, cls: 'pole' }) + line(T, U, { color: RED, w: 3, cls: 'rope' });
    s += square(P, T, Q) + square(Q, U, P) + label([P[0] - 12, y - 32], '4 m', { anchor: 'end' }) + label([Q[0] + 12, y - 96], '12 m', { anchor: 'start' }) + label([196, y + 20], '15 m') + label([180, 80], '?', { size: 24, color: RED });
    return fig(260, s, 'Hai cột thẳng đứng trên nền phẳng, cột trái cao 4 m, cột phải cao 12 m, chân hai cột cách nhau 15 m. Dây màu đỏ căng thẳng nối hai đỉnh cột, ghi dấu hỏi.',
      'Two vertical poles on flat ground: the left one is 4 m tall, the right one 12 m, and their feet are 15 m apart. A tight red rope joins the two tops and is marked with a question mark.');
  })();

  /* ---------- q22: bản vẽ sân 14 cm × 9 cm; 1 cm = 18 đơn vị ---------- */
  var figPlan = (function () {
    var k = 18, x = 94, y = 14, s = poly([[x, y], [x + 14 * k, y], [x + 14 * k, y + 9 * k], [x, y + 9 * k]], 'plan', '#dcfce7', '#15803d');
    s += label([x + 7 * k, y + 4.5 * k - 14], 'Bản vẽ sân', {}, 'Plan of the yard') + label([x + 7 * k, y + 4.5 * k + 14], 'Tỉ lệ 1 : 200', { weight: 500 }, 'Scale 1 : 200');
    s += label([x + 7 * k, y + 9 * k + 19], '14 cm') + label([x - 12, y + 4.5 * k], '9 cm', { anchor: 'end' });
    return fig(212, s, 'Bản vẽ một cái sân hình chữ nhật, hai cạnh ghi 14 cm và 9 cm, tỉ lệ 1 : 200.', 'A plan of a rectangular yard with sides labelled 14 cm and 9 cm, scale 1 : 200.');
  })();

  /* ---------- tl1: nhà kính, cạnh đáy 12 m, SO = 8 m, N là trung điểm BC; 1 m = 21 đơn vị ---------- */
  var figGlass = (function () {
    var p = pyramid([34, 230], 12, 8, 21, [76, -50]), s = p.svg + height(p) + line(p.O, p.N, { dash: true, w: 2 }) + line(p.S, p.N, { color: RED, w: 4, cls: 'slant' }) + square(p.O, p.S, p.N) + dot(p.O);
    s += label([p.O[0] - 14, p.O[1] - 2], 'O') + label([p.N[0] + 15, p.N[1] + 8], 'N', { color: RED }) + label([p.O[0] - 8, p.O[1] - 66], '8 m', { anchor: 'end' }) + label([160, 250], '12 m');
    return fig(270, s, 'Nhà kính dạng hình chóp tứ giác đều đỉnh S, cạnh khuất vẽ nét đứt. Cạnh đáy ghi 12 m, chiều cao SO ghi 8 m. SN màu đỏ nối S với trung điểm N của cạnh đáy BC, không ghi độ dài.',
      'A greenhouse shaped as a regular square pyramid with apex S, hidden edges dashed. The base edge is labelled 12 m and the height SO 8 m. The red segment SN joins S to N, the midpoint of base edge BC; its length is not given.');
  })();

  /* ---------- câu hỏi ---------- */
  var PM = 'm8-pyramids', FA = 'm8-fractions-alg', FO = 'm8-fractions-alg-ops', LE = 'm8-linear-eq', WP = 'm8-word-problems', LF = 'm8-linear-function', PR = 'm8-probability', SM = 'm8-similar', PY = 'm8-pythagoras', SR = 'm8-similar-right';
  var groups = [
    { title: { vi: 'Phần 1 · Nhận biết hình chóp đều (Bài 38–39)', en: 'Part 1 · Getting to know regular pyramids (Lessons 38–39)' }, items: [
      // q01 · nhận biết · đường cao nối đỉnh với trọng tâm đáy.
      q('q01', 'explain', PM, 'S.DEF là hình chóp tam giác đều, O là trọng tâm tam giác DEF, I là trung điểm của EF. Đoạn nào là đường cao của hình chóp?', 'S.DEF is a regular triangular pyramid, O is the centroid of triangle DEF and I is the midpoint of EF. Which segment is the height of the pyramid?', [
        o('SI', 'SI', 'SI vuông góc với EF nên nó là đường cao của mặt bên SEF. Đường cao của cả hình chóp phải vuông góc với mặt đáy.', 'SI is perpendicular to EF, so it is the height of the face SEF. The height of the whole pyramid is perpendicular to the base.'),   // lỗi: lẫn trung đoạn với đường cao
        o('SO', 'SO', 'SO nối đỉnh S với trọng tâm của đáy và vuông góc với mặt đáy.', 'SO joins the apex S to the centroid of the base and is perpendicular to the base.', true),
        o('SE', 'SE', 'SE nối đỉnh với một góc của đáy, đó là cạnh bên. Con tìm đoạn đi thẳng từ S xuống giữa đáy.', 'SE joins the apex to a corner of the base; it is a lateral edge. Look for the segment going straight down from S to the middle of the base.'),   // lỗi: lẫn cạnh bên với đường cao
        o('DI', 'DI', 'DI là đường cao của tam giác đáy, nằm hẳn trong mặt đáy. Đường cao của hình chóp phải xuất phát từ S.', 'DI is a height of the base triangle and lies in the base. The height of the pyramid must start at S.')   // lỗi: lấy đường cao của tam giác đáy
      ], 'Đường cao của hình chóp tam giác đều nối đỉnh với trọng tâm của đáy, nên đó là SO. SI là một trung đoạn, SE là một cạnh bên.', 'The height of a regular triangular pyramid joins the apex to the centroid of the base, so it is SO. SI is a slant height and SE is a lateral edge.', figNames),
      // q02 · thông hiểu · đáy vuông, bốn tam giác cân bằng nhau, tam giác cao hơn nửa cạnh đáy.
      q('q02', 'explain', PM, 'Cắt bốn miếng bìa như hình rồi gấp theo các cạnh của phần màu vàng. Miếng nào gấp được thành hình chóp tứ giác đều?', 'Four pieces of card are cut as shown and folded along the edges of the yellow part. Which one folds into a regular square pyramid?', [
        o('Hình 1', 'Fig. 1', 'Đáy vuông và đủ bốn mặt bên. Nhưng con so chiều cao mỗi tam giác với nửa cạnh đáy: gập lên thì bốn đỉnh có chạm nhau không?', 'The base is square and all four faces are there. But compare each triangle’s height with half the base edge: can the four tips meet when folded up?'),   // lỗi: không để ý tam giác quá thấp
        o('Hình 3', 'Fig. 3', 'Con đếm lại số tam giác. Đáy có bốn cạnh thì cần bao nhiêu mặt bên?', 'Count the triangles again. How many side faces does a four-sided base need?'),   // lỗi: không đếm đủ mặt bên
        o('Hình 2', 'Fig. 2', 'Đáy là hình vuông, bốn tam giác cân bằng nhau và đủ cao để bốn đỉnh chụm lại.', 'The base is a square, and the four equal isosceles triangles are tall enough for their tips to meet.', true),
        o('Hình 4', 'Fig. 4', 'Miếng này gấp được một hình chóp, nhưng con xem đáy của nó có phải hình vuông không.', 'This one does fold into a pyramid, but check whether its base is a square.')   // lỗi: coi đáy chữ nhật cũng là chóp đều
      ], 'Cần đáy là hình vuông và bốn tam giác cân bằng nhau, cao hơn nửa cạnh đáy. Hình 1 tam giác quá thấp, Hình 3 thiếu một mặt bên, Hình 4 có đáy là hình chữ nhật. Chỉ Hình 2 gấp được.', 'We need a square base and four equal isosceles triangles taller than half the base edge. In Fig. 1 the triangles are too short, Fig. 3 lacks a face and Fig. 4 has a rectangular base. Only Fig. 2 works.', figNets),
      // q03 · thiếu dữ kiện · cạnh đáy 12, nửa cạnh 6, cạnh bên 10 ⇒ d = 8, Sxq = 18 · 8 = 144.
      q('q03', 'what-if', PM, 'Một hình chóp tam giác đều có chu vi đáy 36 cm. Biết thêm điều nào thì tính được diện tích xung quanh?', 'A regular triangular pyramid has base perimeter 36 cm. Which extra fact lets you work out its lateral area?', [
        o('Mỗi cạnh bên dài 10 cm', 'Each lateral edge is 10 cm', 'Từ cạnh bên và nửa cạnh đáy, định lí Pythagore cho ra trung đoạn.', 'The lateral edge and half the base edge give the slant height by Pythagoras’ theorem.', true),
        o('Ba mặt bên là ba tam giác bằng nhau', 'The three side faces are equal triangles', 'Hình chóp tam giác đều nào cũng như vậy. Điều này chưa cho biết mặt bên cao bao nhiêu.', 'That is true of every regular triangular pyramid. It does not tell how tall a side face is.'),   // lỗi: coi tính chất có sẵn là dữ kiện mới
        o('Đáy là tam giác đều cạnh 12 cm', 'The base is equilateral with side 12 cm', 'Cạnh đáy đã suy ra được từ chu vi 36 cm. Con xem công thức còn cần độ dài nào nữa.', 'The base edge already follows from the perimeter of 36 cm. Which other length does the formula need?'),   // lỗi: dùng lại điều đã biết
        o('Không cần gì thêm, chu vi đáy là đủ', 'Nothing more, the perimeter is enough', 'Hai hình chóp cùng đáy, một cao một thấp, có diện tích xung quanh khác nhau. Con xem lại công thức p · d.', 'Two pyramids on the same base, one tall and one low, have different lateral areas. Look at the formula p · d again.')   // lỗi: quên trung đoạn
      ], 'Diện tích xung quanh bằng p · d, với p = 36 : 2 = 18 (cm), nên còn thiếu trung đoạn d. Cạnh đáy 36 : 3 = 12 cm. Biết cạnh bên 10 cm thì d = √(10² − 6²) = 8 (cm), diện tích xung quanh là 18 · 8 = 144 (cm²).', 'The lateral area is p · d with p = 36 ÷ 2 = 18 (cm), so the slant height d is missing. The base edge is 36 ÷ 3 = 12 cm. With a lateral edge of 10 cm, d = √(10² − 6²) = 8 (cm) and the lateral area is 18 · 8 = 144 (cm²).'),
      // q04 · thông hiểu · d² = h² + (a/2)², b² = d² + (a/2)².
      q('q04', 'explain', PM, 'Trong một hình chóp tứ giác đều, gọi h là chiều cao, d là trung đoạn, b là độ dài cạnh bên. Thứ tự nào luôn đúng?', 'In a regular square pyramid, let h be the height, d the slant height and b the length of a lateral edge. Which order is always true?', [
        o('h < b < d', 'h < b < d', 'Trên một mặt bên, trung đoạn là cạnh góc vuông của tam giác vuông có cạnh huyền là cạnh bên. Con so lại d với b.', 'On a side face, the slant height is a leg of the right triangle whose hypotenuse is the lateral edge. Compare d with b again.'),   // lỗi: tưởng trung đoạn dài hơn cạnh bên
        o('d < h < b', 'd < h < b', 'Con vẽ tam giác vuông có hai đầu là đỉnh hình chóp và tâm đáy, đầu thứ ba là trung điểm cạnh đáy. Cạnh nào là cạnh huyền?', 'Draw the right triangle joining the apex, the centre of the base and the midpoint of a base edge. Which side is the hypotenuse?'),   // lỗi: tưởng chiều cao dài hơn trung đoạn
        o('b < d < h', 'b < d < h', 'Chiều cao là đường vuông góc từ đỉnh xuống đáy. Các đoạn xiên từ đỉnh xuống đáy dài hơn hay ngắn hơn nó?', 'The height is the perpendicular from the apex to the base. Are slanted segments from the apex to the base longer or shorter than it?'),   // lỗi: xếp ngược
        o('h < d < b', 'h < d < b', 'Trung đoạn là cạnh huyền khi so với chiều cao, nhưng là cạnh góc vuông khi so với cạnh bên.', 'The slant height is a hypotenuse next to the height, but a leg next to the lateral edge.', true)
      ], 'Gọi a là cạnh đáy. Ta có d² = h² + (a/2)² nên d > h. Trên mặt bên, b² = d² + (a/2)² nên b > d. Vậy h < d < b.', 'Let a be the base edge. Then d² = h² + (a/2)², so d > h. On a side face b² = d² + (a/2)², so b > d. So h < d < b.')
    ] },
    { title: { vi: 'Phần 2 · Diện tích xung quanh và thể tích hình chóp đều (Bài 38–39)', en: 'Part 2 · Lateral area and volume of regular pyramids (Lessons 38–39)' }, items: [
      // q05 · thông hiểu · p = 27/2; d = 135 : 13,5 = 10.
      q('q05', 'compute', PM, 'Một hình chóp tam giác đều có cạnh đáy 9 cm, diện tích xung quanh 135 cm². Trung đoạn của hình chóp dài bao nhiêu?', 'A regular triangular pyramid has base edge 9 cm and lateral area 135 cm². How long is its slant height?', [
        o('5 cm', '5 cm', 'Cách này chia cho 27 cm, tức là cả chu vi đáy. Công thức dùng nửa chu vi.', 'This divides by 27 cm, the whole base perimeter. The formula uses half of it.'),   // lỗi: 135 : 27
        o('10 cm', '10 cm', 'Nửa chu vi đáy là 13,5 cm, lấy 135 chia cho 13,5.', 'Half the base perimeter is 13.5 cm; divide 135 by 13.5.', true),
        o('7,5 cm', '7.5 cm', 'Số này ứng với đáy có bốn cạnh. Con đếm lại số cạnh của đáy hình chóp tam giác.', 'This fits a base with four edges. Count the edges of the base of a triangular pyramid.'),   // lỗi: 135 : 18
        o('15 cm', '15 cm', 'Cách này chia cho 9 cm, mới là một cạnh đáy. Trong công thức, p là gì?', 'This divides by 9 cm, just one base edge. What does p stand for in the formula?')   // lỗi: 135 : 9
      ], 'Nửa chu vi đáy p = 3 · 9 : 2 = 13,5 (cm). Từ 135 = 13,5 · d suy ra d = 10 (cm). Thử lại: mỗi mặt bên 9 · 10 : 2 = 45 cm², ba mặt là 135 cm².', 'Half the base perimeter is p = 3 · 9 ÷ 2 = 13.5 (cm). From 135 = 13.5 · d we get d = 10 (cm). Check: each side face is 9 · 10 ÷ 2 = 45 cm², and three faces make 135 cm².'),
      // q06 · vận dụng · d = √(24² + 7²) = 25; 28 · 25 + 196 = 896.
      q('q06', 'real-world', PM, 'Giả sử một hộp quà có dạng hình chóp tứ giác đều như hình. Dán giấy màu kín bốn mặt bên và cả mặt đáy, không kể mép dán, thì cần bao nhiêu xăng-ti-mét vuông giấy?', 'Suppose a gift box is a regular square pyramid as shown. Coloured paper covers its four side faces and its base. Ignoring overlaps, how many square centimetres of paper are needed?', [
        o('700 cm²', '700 cm²', 'Đây mới là giấy cho bốn mặt bên. Con đọc lại xem đề còn dán mặt nào nữa.', 'This covers only the four side faces. Read again: which other face is covered?'),   // lỗi: quên mặt đáy
        o('868 cm²', '868 cm²', 'Cách này nhân nửa chu vi với chiều cao 24 cm. Mặt bên nằm nghiêng nên cần tính trung đoạn trước.', 'This multiplies half the perimeter by the height, 24 cm. The side faces lean, so find the slant height first.'),   // lỗi: lấy chiều cao làm trung đoạn
        o('896 cm²', '896 cm²', 'Trung đoạn dài 25 cm. Bốn mặt bên hết 700 cm², mặt đáy hết 196 cm².', 'The slant height is 25 cm. The side faces take 700 cm² and the base 196 cm².', true),
        o('1 596 cm²', '1 596 cm²', 'Con xem lại phần bốn mặt bên: mỗi mặt là tam giác, nên lấy nửa chu vi hay cả chu vi đáy?', 'Look at the side faces again: each is a triangle, so do you use half the base perimeter or all of it?')   // lỗi: lấy cả chu vi
      ], 'Nửa cạnh đáy là 7 cm nên trung đoạn d = √(24² + 7²) = √625 = 25 (cm). Bốn mặt bên: 28 · 25 = 700 (cm²). Mặt đáy: 14² = 196 (cm²). Tất cả cần 700 + 196 = 896 (cm²).', 'Half the base edge is 7 cm, so the slant height is d = √(24² + 7²) = √625 = 25 (cm). Side faces: 28 · 25 = 700 (cm²). Base: 14² = 196 (cm²). In all 700 + 196 = 896 (cm²).', figTall),
      // q07 · tìm lỗi sai · V dùng chiều cao, không dùng trung đoạn.
      q('q07', 'find-error', PM, 'Một hình chóp tứ giác đều có cạnh đáy 9 cm, trung đoạn 10 cm. Mai tính thể tích: 1/3 · 9² · 10 = 270 cm³. Mai sai ở đâu?', 'A regular square pyramid has base edge 9 cm and slant height 10 cm. Mai works out the volume: 1/3 · 9² · 10 = 270 cm³. What is wrong?', [
        o('Lấy trung đoạn làm chiều cao', 'Using the slant height as the height', 'Công thức thể tích cần chiều cao, đo từ đỉnh thẳng xuống tâm đáy, ngắn hơn 10 cm.', 'The volume formula needs the height, measured straight down to the centre of the base; it is less than 10 cm.', true),
        o('Phải nhân với 1/2 chứ không phải 1/3', 'It should be 1/2 instead of 1/3', 'Hệ số 1/2 dùng cho diện tích tam giác. Con nhớ lại: đong mấy hình chóp thì đầy hình lăng trụ cùng đáy, cùng chiều cao?', 'The factor 1/2 is for the area of a triangle. How many pyramids fill a prism with the same base and height?'),   // lỗi: lẫn hệ số của tam giác
        o('Phải dùng nửa chu vi đáy thay cho 9²', 'Half the perimeter should replace 9²', 'Nửa chu vi đáy dùng để tính diện tích xung quanh. Với thể tích, 9² là diện tích đáy nên Mai dùng đúng chỗ này.', 'Half the perimeter is for the lateral area. For volume, 9² is the base area, so this part is fine.'),   // lỗi: lẫn hai công thức
        o('Tính nhầm, 1/3 · 9² · 10 khác 270', 'A slip: 1/3 · 9² · 10 is not 270', 'Con bấm lại: 81 chia 3 rồi nhân 10. Phép tính này không sai, lỗi nằm ở số được đưa vào công thức.', 'Work it out: 81 divided by 3, times 10. The arithmetic is fine; the slip is in a number put into the formula.')   // lỗi: nghi phép tính
      ], 'V = 1/3 · S · h, với h là chiều cao. Số 10 cm là trung đoạn. Muốn tính tiếp phải tìm h = √(10² − 4,5²) (cm) trước.', 'V = 1/3 · S · h, where h is the height. The 10 cm is the slant height. To go on, first find h = √(10² − 4.5²) (cm).'),
      // q08 · vận dụng · ON = √(15² − 9²) = 12, a = 24, V = 1/3 · 576 · 9 = 1728.
      q('q08', 'compute', PM, 'Hình chóp tứ giác đều trong hình có chiều cao SO = 9 cm, trung đoạn SN = 15 cm. Thể tích hình chóp bằng bao nhiêu?', 'The regular square pyramid shown has height SO = 9 cm and slant height SN = 15 cm. What is its volume?', [
        o('432 cm³', '432 cm³', 'Cách này lấy ON làm cạnh đáy. O là tâm đáy, N là trung điểm BC, vậy ON bằng mấy phần cạnh đáy?', 'This takes ON as the base edge. O is the centre and N is the midpoint of BC, so what part of the base edge is ON?'),   // lỗi: a = 12
        o('5 184 cm³', '5 184 cm³', 'Đây là thể tích hình lăng trụ cùng đáy, cùng chiều cao. Con xem lại hệ số trong công thức hình chóp.', 'This is the volume of a prism with the same base and height. Check the factor in the pyramid formula.'),   // lỗi: quên 1/3
        o('2 880 cm³', '2 880 cm³', 'Cách này nhân diện tích đáy với 15 cm. Đoạn nào trong hình vuông góc với mặt đáy?', 'This multiplies the base area by 15 cm. Which segment in the figure is perpendicular to the base?'),   // lỗi: lấy trung đoạn làm chiều cao
        o('1 728 cm³', '1 728 cm³', 'Tam giác SON vuông tại O cho ON = 12 cm, nên cạnh đáy là 24 cm.', 'Triangle SON has a right angle at O, so ON = 12 cm and the base edge is 24 cm.', true)
      ], 'ON = √(15² − 9²) = √144 = 12 (cm), cạnh đáy bằng 2 · 12 = 24 (cm). Diện tích đáy 24² = 576 (cm²). Thể tích: 1/3 · 576 · 9 = 1 728 (cm³).', 'ON = √(15² − 9²) = √144 = 12 (cm), so the base edge is 2 · 12 = 24 (cm). The base area is 24² = 576 (cm²). Volume: 1/3 · 576 · 9 = 1 728 (cm³).', figFlat),
      // q09 · nếu … thì · 3² · 1/3 = 3.
      q('q09', 'what-if', PM, 'Một hình chóp tam giác đều được tăng cạnh đáy lên gấp 3 lần, còn chiều cao giảm đi 3 lần. Thể tích mới thế nào so với thể tích cũ?', 'The base edge of a regular triangular pyramid is made 3 times as long, and its height is divided by 3. How does the new volume compare with the old one?', [
        o('Không đổi', 'Unchanged', 'Thể tích phụ thuộc diện tích đáy. Cạnh đáy gấp 3 lần thì diện tích đáy gấp mấy lần?', 'Volume depends on the base area. When the base edge is 3 times as long, how does the base area change?'),   // lỗi: 3 · 1/3 = 1
        o('Gấp 3 lần', '3 times as big', 'Diện tích đáy gấp 9 lần, chiều cao chỉ còn 1/3.', 'The base area is 9 times as big and the height only 1/3.', true),
        o('Gấp 9 lần', '9 times as big', 'Số này mới tính phần diện tích đáy. Chiều cao cũng thay đổi, con tính tiếp phần đó.', 'That is the change in the base area. The height changes too; bring it in.'),   // lỗi: quên chiều cao
        o('Gấp 27 lần', '27 times as big', 'Số này ứng với cả cạnh đáy và chiều cao cùng tăng. Con đọc lại xem chiều cao tăng hay giảm.', 'This fits a base edge and a height that both grow. Read again: does the height grow or shrink?')   // lỗi: coi chiều cao cũng gấp 3
      ], 'Tam giác đáy mới đồng dạng với tam giác đáy cũ theo tỉ số 3 nên diện tích đáy gấp 3² = 9 lần. Chiều cao còn 1/3. Thể tích gấp 9 · 1/3 = 3 lần.', 'The new base triangle is similar to the old one with ratio 3, so the base area is 3² = 9 times as big. The height is 1/3 of before. The volume is 9 · 1/3 = 3 times as big.'),
      // q10 · đời sống · 6³ = 216; mỗi cây 1/3 · 3² · 8 = 24; 216 : 24 = 9.
      q('q10', 'real-world', PM, 'Giả sử một khối sáp hình lập phương cạnh 6 cm được nấu chảy để đúc nến. Mỗi cây nến là hình chóp tứ giác đều cạnh đáy 3 cm, chiều cao 8 cm. Không tính hao hụt, đúc được bao nhiêu cây nến?', 'Suppose a wax cube with 6 cm edges is melted to make candles. Each candle is a regular square pyramid with base edge 3 cm and height 8 cm. With no wax lost, how many candles can be made?', [
        o('9 cây', '9 candles', 'Khối sáp có 216 cm³, mỗi cây nến cần 24 cm³.', 'The cube holds 216 cm³ and each candle takes 24 cm³.', true),
        o('3 cây', '3 candles', 'Số này ứng với nến hình hộp đáy vuông, chưa phải hình chóp. Con xem lại thể tích mỗi cây.', 'This fits box-shaped candles with a square base, not pyramids. Check the volume of each candle.'),   // lỗi: quên 1/3
        o('27 cây', '27 candles', 'Cách này lấy thể tích khối sáp chia cho chiều cao 8 cm. Cần chia cho thể tích của một cây nến.', 'This divides the volume of wax by the height, 8 cm. Divide by the volume of one candle.'),   // lỗi: 216 : 8
        o('6 cây', '6 candles', 'Số này ứng với hệ số 1/2 trong công thức thể tích. Con nhớ lại hệ số của hình chóp.', 'This fits a factor of 1/2 in the volume formula. Recall the factor for a pyramid.')   // lỗi: dùng 1/2 thay cho 1/3
      ], 'Khối sáp: 6³ = 216 (cm³). Mỗi cây nến: 1/3 · 3² · 8 = 24 (cm³). Số nến: 216 : 24 = 9 (cây).', 'Wax: 6³ = 216 (cm³). Each candle: 1/3 · 3² · 8 = 24 (cm³). Number of candles: 216 ÷ 24 = 9.'),
      // q11 · nối kiến thức · 1/3 · S · h = S · 5 ⇒ h = 15.
      q('q11', 'connect', PM, 'Một hình lăng trụ đứng và một hình chóp tứ giác đều có đáy là hai hình vuông bằng nhau. Hai hình có cùng thể tích, hình lăng trụ cao 5 cm. Hình chóp cao bao nhiêu?', 'A right prism and a regular square pyramid stand on equal squares. They have the same volume, and the prism is 5 cm high. How high is the pyramid?', [
        o('5 cm', '5 cm', 'Cùng đáy, cùng chiều cao thì hình chóp chứa ít hơn hình lăng trụ. Muốn thể tích bằng nhau thì hai chiều cao phải khác nhau.', 'With the same base and height, a pyramid holds less than a prism. For equal volumes the heights must differ.'),   // lỗi: cùng đáy, cùng thể tích thì cùng chiều cao
        o('5/3 cm', '5/3 cm', 'Hình chóp thấp hơn thì thể tích càng nhỏ hơn hình lăng trụ. Con xem lại nên nhân hay chia cho 3.', 'A lower pyramid would hold even less than the prism. Decide again whether to multiply or divide by 3.'),   // lỗi: chia cho 3
        o('15 cm', '15 cm', 'Hình chóp có hệ số 1/3 nên phải cao gấp 3 lần hình lăng trụ.', 'The pyramid has a factor of 1/3, so it must be 3 times as high as the prism.', true),
        o('10 cm', '10 cm', 'Gấp đôi thì mới bù được hệ số 1/2. Con xem lại hệ số trong công thức thể tích hình chóp.', 'Doubling makes up for a factor of 1/2. Check the factor in the volume formula of a pyramid.')   // lỗi: dùng 1/2 thay cho 1/3
      ], 'Gọi S là diện tích đáy chung, h là chiều cao hình chóp. Hai thể tích bằng nhau: 1/3 · S · h = S · 5, nên h = 3 · 5 = 15 (cm).', 'Let S be the common base area and h the height of the pyramid. Equal volumes give 1/3 · S · h = S · 5, so h = 3 · 5 = 15 (cm).')
    ] },
    { title: { vi: 'Phần 3 · Ôn phân thức, phương trình, hàm số bậc nhất (Chương VI, VII)', en: 'Part 3 · Review: fractions, equations, linear functions (Chapters VI, VII)' }, items: [
      // q12 · tìm lỗi sai · chỉ rút gọn được nhân tử chung; tại x = 1: 7/3 ≠ 3.
      q('q12', 'find-error', FA, 'Với x ≠ −2, Dũng gạch x ở tử và mẫu rồi viết (x + 6)/(x + 2) = 6/2 = 3. Nhận xét nào đúng?', 'For x ≠ −2, Dung crosses out x on the top and bottom and writes (x + 6)/(x + 2) = 6/2 = 3. Which comment is right?', [
        o('Đúng, vì cả tử và mẫu đều có x', 'Right, as both top and bottom have x', 'Con thay x = 1 vào phân thức xem có ra 3 không. Ở đây x là một số hạng của tổng, chưa phải thừa số của tích.', 'Put x = 1 into the fraction: do you get 3? Here x is a term of a sum, not a factor of a product.'),   // lỗi: gạch hạng tử giống nhau
        o('Đúng, vì đã có điều kiện x ≠ −2', 'Right, as the condition x ≠ −2 is given', 'Điều kiện này chỉ giúp mẫu khác 0. Con thay x = 1 để kiểm tra kết quả của Dũng.', 'That condition only keeps the bottom from being 0. Put x = 1 in to test Dung’s result.'),   // lỗi: tưởng có điều kiện là gạch được
        o('Sai, vì x chia x được 1 nên phải ra 7/3', 'Wrong, x over x is 1, so it must be 7/3', 'Con thử x = 0 xem phân thức có bằng 7/3 không. Thay x bởi 1 chỉ đúng khi x thật sự bằng 1.', 'Try x = 0: is the fraction 7/3? Replacing x by 1 only works when x really is 1.'),   // lỗi: gạch x còn 1 trong tổng
        o('Sai, vì x không phải là nhân tử chung', 'Wrong, as x is not a common factor', 'Chỉ rút gọn được khi tử và mẫu là tích có chung một nhân tử.', 'We can only cancel when the top and bottom are products sharing a factor.', true)
      ], 'Tử x + 6 và mẫu x + 2 là hai tổng, không có nhân tử chung nên không rút gọn được. Thử x = 1: phân thức bằng 7/3, khác 3.', 'The top x + 6 and the bottom x + 2 are sums with no common factor, so nothing cancels. Try x = 1: the fraction is 7/3, not 3.'),
      // q13 · vận dụng · (x − 4 + 8)/((x − 4)(x + 4)) = 1/(x − 4).
      q('q13', 'compute', FO, 'Rút gọn tổng 1/(x + 4) + 8/(x² − 16), với x ≠ 4 và x ≠ −4.', 'Simplify the sum 1/(x + 4) + 8/(x² − 16), where x ≠ 4 and x ≠ −4.', [
        o('1/(x − 4)', '1/(x − 4)', 'Quy đồng rồi cộng được (x + 4)/((x − 4)(x + 4)), rút gọn tiếp cho x + 4.', 'With a common denominator the sum is (x + 4)/((x − 4)(x + 4)); then cancel x + 4.', true),
        o('9/(x² − 16)', '9/(x² − 16)', 'Con đổi mẫu của phân thức đầu thành x² − 16 rồi, tử của nó cũng phải nhân thêm nhân tử nào?', 'The first denominator became x² − 16. Which factor must its numerator be multiplied by too?'),   // lỗi: không nhân tử khi quy đồng
        o('(x + 12)/(x² − 16)', '(x + 12)/(x² − 16)', 'Con xem lại nhân tử phụ của phân thức đầu: x + 4 còn thiếu nhân tử nào để thành x² − 16?', 'Check the extra factor for the first fraction: what does x + 4 need to become x² − 16?'),   // lỗi: nhân tử phụ x + 4
        o('9/(x² + x − 12)', '9/(x² + x − 12)', 'Cách này cộng tử với tử, mẫu với mẫu. Muốn cộng hai phân thức khác mẫu, cần làm gì trước?', 'This adds tops together and bottoms together. What must be done first when the denominators differ?')   // lỗi: cộng tử với tử, mẫu với mẫu
      ], 'x² − 16 = (x − 4)(x + 4). Tổng bằng (x − 4 + 8)/((x − 4)(x + 4)) = (x + 4)/((x − 4)(x + 4)) = 1/(x − 4). Thử x = 5: 1/9 + 8/9 = 1.', 'x² − 16 = (x − 4)(x + 4). The sum is (x − 4 + 8)/((x − 4)(x + 4)) = (x + 4)/((x − 4)(x + 4)) = 1/(x − 4). Try x = 5: 1/9 + 8/9 = 1.'),
      // q14 · thông hiểu · 4x − 12 = 3x − 9 ⇒ x = 3.
      q('q14', 'compute', LE, 'Nghiệm của phương trình 4(x − 3) = x − (9 − 2x) là số nào?', 'What is the root of the equation 4(x − 3) = x − (9 − 2x)?', [
        o('x = −21', 'x = −21', 'Con xem lại bước chuyển −12 sang vế phải: hạng tử đổi vế thì dấu thế nào?', 'Check the step that moves −12 to the right side: what happens to the sign of a term that changes sides?'),   // lỗi: 4x − 3x = −9 − 12
        o('x = 3', 'x = 3', 'Bỏ ngoặc được 4x − 12 = 3x − 9.', 'Removing the brackets gives 4x − 12 = 3x − 9.', true),
        o('x = 3/5', 'x = 3/5', 'Trước ngoặc (9 − 2x) có dấu trừ. Con xem lại dấu của cả hai hạng tử khi bỏ ngoặc.', 'There is a minus sign before (9 − 2x). Check the signs of both terms when the bracket goes.'),   // lỗi: x − 9 − 2x
        o('x = −6', 'x = −6', 'Ở vế trái, số 4 nhân với cả hai hạng tử trong ngoặc. Con kiểm tra lại số hạng tự do.', 'On the left, the 4 multiplies both terms in the bracket. Check the constant term.')   // lỗi: 4x − 3
      ], 'Bỏ ngoặc: 4x − 12 = x − 9 + 2x, tức là 4x − 12 = 3x − 9. Chuyển vế: 4x − 3x = −9 + 12 nên x = 3. Thử lại: vế trái 0, vế phải 3 − 3 = 0.', 'Remove the brackets: 4x − 12 = x − 9 + 2x, that is 4x − 12 = 3x − 9. Then 4x − 3x = −9 + 12, so x = 3. Check: the left side is 0 and the right side is 3 − 3 = 0.'),
      // q15 · đời sống · 90 + 15x = 210 − 9x ⇒ 24x = 120 ⇒ x = 5.
      q('q15', 'real-world', WP, 'Giả sử Lan có 90 nghìn đồng, mỗi tuần để dành thêm 15 nghìn. Minh có 210 nghìn đồng, mỗi tuần tiêu bớt 9 nghìn. Sau bao nhiêu tuần thì hai bạn có số tiền bằng nhau?', 'Suppose Lan has 90 thousand dong and saves 15 thousand more each week. Minh has 210 thousand dong and spends 9 thousand each week. After how many weeks do they have the same amount?', [
        o('20 tuần', '20 weeks', 'Kết quả này ứng với việc cả hai bạn cùng để dành. Con đọc lại xem tiền của Minh tăng hay giảm.', 'This fits both of them saving. Read again: does Minh’s money go up or down?'),   // lỗi: 210 + 9x
        o('8 tuần', '8 weeks', 'Lúc đó Lan mới có 210 nghìn, bằng số tiền ban đầu của Minh. Tiền của Minh có đứng yên không?', 'By then Lan has 210 thousand, which is what Minh had at the start. Does Minh’s money stay the same?'),   // lỗi: 120 : 15
        o('5 tuần', '5 weeks', 'Lúc đó mỗi bạn có 165 nghìn đồng.', 'By then each has 165 thousand dong.', true),
        o('12,5 tuần', '12.5 weeks', 'Con xem lại lúc chuyển số 90 sang vế kia: ban đầu hai bạn hơn kém nhau bao nhiêu?', 'Check how the 90 moves to the other side: how much more did Minh have at the start?')   // lỗi: 24x = 210 + 90
      ], 'Gọi x là số tuần (x > 0). Ta có 90 + 15x = 210 − 9x, suy ra 24x = 120, x = 5. Thử lại: 90 + 75 = 165 và 210 − 45 = 165.', 'Let x be the number of weeks (x > 0). Then 90 + 15x = 210 − 9x, so 24x = 120 and x = 5. Check: 90 + 75 = 165 and 210 − 45 = 165.'),
      // q16 · thông hiểu · đi xuống nên a < 0; cắt Oy phía trên O nên b > 0.
      q('q16', 'explain', LF, 'Đường thẳng trong hình là đồ thị của hàm số y = ax + b. Dấu của a và b thế nào?', 'The line shown is the graph of y = ax + b. What are the signs of a and b?', [
        o('a > 0, b > 0', 'a > 0, b > 0', 'Đường thẳng cắt Oy ở phía trên O nên dấu của b hợp lí. Con xem khi x tăng thì y tăng hay giảm.', 'The line crosses the y-axis above O, so the sign of b fits. As x grows, does y go up or down?'),   // lỗi: chỉ xem chỗ cắt Oy
        o('a < 0, b < 0', 'a < 0, b < 0', 'Đường thẳng đi xuống nên dấu của a hợp lí. Con thay x = 0 xem b là tung độ của điểm nào.', 'The line goes down, so the sign of a fits. Put x = 0: which point has y-coordinate b?'),   // lỗi: tưởng đi xuống thì b cũng âm
        o('a > 0, b < 0', 'a > 0, b < 0', 'Con xem riêng từng số: a cho biết đường đi lên hay đi xuống, b cho biết đường cắt trục Oy ở đâu.', 'Take them one at a time: a tells whether the line goes up or down, b tells where it crosses the y-axis.'),   // lỗi: lẫn vai trò của a và b
        o('a < 0, b > 0', 'a < 0, b > 0', 'Đường thẳng đi xuống từ trái sang phải và cắt trục Oy ở phía trên O.', 'The line goes down from left to right and crosses the y-axis above O.', true)
      ], 'Từ trái sang phải đường thẳng đi xuống nên a < 0. Khi x = 0 thì y = b, mà đường thẳng cắt trục Oy ở phía trên O nên b > 0.', 'From left to right the line goes down, so a < 0. When x = 0, y = b, and the line crosses the y-axis above O, so b > 0.', figDown)
    ] },
    { title: { vi: 'Phần 4 · Ôn xác suất và tam giác đồng dạng (Chương VIII, IX)', en: 'Part 4 · Review: probability and similar triangles (Chapters VIII, IX)' }, items: [
      // q17 · thông hiểu · 11, 22, …, 99 trong 90 số.
      q('q17', 'compute', PR, 'Chọn ngẫu nhiên một số tự nhiên có hai chữ số. Xác suất chọn được số có hai chữ số giống nhau là bao nhiêu?', 'A two-digit whole number is chosen at random. What is the probability that its two digits are the same?', [
        o('1/11', '1/11', 'Cách này chia cho 99, tức là đếm cả các số từ 1 đến 9. Những số ấy có hai chữ số không?', 'This divides by 99, which counts the numbers from 1 to 9 as well. Do those have two digits?'),   // lỗi: 9/99
        o('1/10', '1/10', 'Có 9 số thuận lợi trong 90 số có hai chữ số.', 'There are 9 favourable numbers among the 90 two-digit numbers.', true),
        o('9/100', '9/100', 'Con xem lại tổng số kết quả: từ 10 đến 99 có bao nhiêu số?', 'Check the total: how many numbers are there from 10 to 99?'),   // lỗi: coi có 100 số
        o('1/9', '1/9', 'Số này ứng với 10 kết quả thuận lợi. Con liệt kê lại: số có hai chữ số giống nhau nhỏ nhất là số nào?', 'This fits 10 favourable numbers. List them again: what is the smallest two-digit number with equal digits?')   // lỗi: đếm cả 00
      ], 'Từ 10 đến 99 có 90 số, mỗi số có khả năng được chọn như nhau. Có 9 số thuận lợi: 11, 22, 33, …, 99. Xác suất là 9/90 = 1/10.', 'There are 90 numbers from 10 to 99, all equally likely. The 9 favourable ones are 11, 22, 33, …, 99. The probability is 9/90 = 1/10.'),
      // q18 · đời sống · 60 : (4/80) = 1200.
      q('q18', 'real-world', PR, 'Giả sử bác Hùng bắt 60 con cá trong ao, đánh dấu rồi thả lại. Ít lâu sau, bác bắt ngẫu nhiên 80 con thì thấy 4 con có dấu. Ước lượng trong ao có khoảng bao nhiêu con cá?', 'Suppose Mr Hung catches 60 fish from a pond, marks them and lets them go. Some time later he catches 80 fish at random and 4 of them are marked. About how many fish are in the pond?', [
        o('Khoảng 1 200 con', 'About 1 200 fish', 'Tỉ lệ cá có dấu ước lượng là 4/80 = 1/20, mà cả ao có 60 con có dấu.', 'The share of marked fish is about 4/80 = 1/20, and there are 60 marked fish in all.', true),
        o('Khoảng 1 600 con', 'About 1 600 fish', 'Cách này lấy 80 con của lần bắt sau chia cho tỉ lệ. Cả ao có tất cả bao nhiêu con được đánh dấu?', 'This divides the 80 fish of the second catch by the share. How many marked fish are there in the whole pond?'),   // lỗi: 80 : (1/20)
        o('Khoảng 4 800 con', 'About 4 800 fish', 'Cách này nhân 60 với 80. Còn số 4 con có dấu cho biết điều gì về tỉ lệ cá có dấu trong ao?', 'This multiplies 60 by 80. What do the 4 marked fish tell you about the share of marked fish in the pond?'),   // lỗi: 60 · 80, bỏ quên số 4
        o('Khoảng 240 con', 'About 240 fish', 'Cách này nhân 60 với 4. Trong 80 con chỉ có 4 con có dấu, vậy cá có dấu chiếm mấy phần?', 'This multiplies 60 by 4. Only 4 of the 80 fish are marked, so what share is marked?')   // lỗi: 60 · 4
      ], 'Xác suất thực nghiệm bắt được cá có dấu là 4/80 = 1/20. Gọi N là số cá trong ao thì 60/N ≈ 1/20, nên N ≈ 60 · 20 = 1 200 (con).', 'The experimental probability of catching a marked fish is 4/80 = 1/20. If the pond has N fish, then 60/N ≈ 1/20, so N ≈ 60 · 20 = 1 200.'),
      // q19 · thông hiểu · OA/OD = 4/8, OB/OC = 5/10, góc AOB = góc DOC (đối đỉnh).
      q('q19', 'explain', SM, 'Trong hình, AC và BD cắt nhau tại O, số đo tính bằng xăng-ti-mét. Kết luận nào đúng?', 'In the figure, AC and BD cross at O and lengths are in centimetres. Which conclusion is right?', [
        o('△OAB ∽ △OCD', '△OAB ∽ △OCD', 'Cách viết này cho A ứng với C, B ứng với D. Con so 4/10 với 5/8.', 'This matches A with C and B with D. Compare 4/10 with 5/8.'),   // lỗi: ghép các đoạn cùng nằm trên một đường thẳng
        o('△OAB ∽ △DOC', '△OAB ∽ △DOC', 'Hai góc bằng nhau là hai góc đối đỉnh tại O. Vậy O phải ứng với đỉnh nào?', 'The equal angles are the vertical angles at O. So which vertex must O match?'),   // lỗi: đặt sai đỉnh O
        o('△OAB ∽ △ODC', '△OAB ∽ △ODC', 'OA/OD = OB/OC = 1/2 và hai góc đối đỉnh tại O bằng nhau.', 'OA/OD = OB/OC = 1/2, and the vertical angles at O are equal.', true),
        o('Không có hai tam giác đồng dạng', 'No two triangles are similar', 'Có thể con mới thử một cách ghép cạnh. Con ghép thử cạnh ngắn với cạnh ngắn, cạnh dài với cạnh dài.', 'Perhaps only one pairing was tried. Match short side with short side and long with long.')   // lỗi: chỉ thử 4/10 và 5/8
      ], 'Góc AOB bằng góc DOC (đối đỉnh). OA/OD = 4/8 = 1/2 và OB/OC = 5/10 = 1/2. Vậy △OAB ∽ △ODC (c.g.c), A ứng với D, B ứng với C.', 'Angle AOB equals angle DOC (vertical angles). OA/OD = 4/8 = 1/2 and OB/OC = 5/10 = 1/2. So △OAB ∽ △ODC (SAS), with A matching D and B matching C.', figCross),
      // q20 · vận dụng · 48 · 3/(3 + 5) = 18.
      q('q20', 'compute', SM, 'Biết △ABC ∽ △DEF với tỉ số AB/DE = 3/5 và tổng chu vi hai tam giác bằng 48 cm. Chu vi △ABC bằng bao nhiêu?', 'Given △ABC ∽ △DEF with AB/DE = 3/5, and the two perimeters add up to 48 cm. What is the perimeter of △ABC?', [
        o('30 cm', '30 cm', 'Trong hai tam giác, △ABC là tam giác nhỏ hơn. Con xem số này là chu vi của tam giác nào.', 'Of the two triangles, △ABC is the smaller. Which triangle has this perimeter?'),   // lỗi: lấy chu vi △DEF
        o('28,8 cm', '28.8 cm', 'Cách này lấy 3/5 của 48 cm. Nhưng 48 cm là tổng hai chu vi, chưa phải chu vi △DEF.', 'This takes 3/5 of 48 cm. But 48 cm is the sum of both perimeters, not the perimeter of △DEF.'),   // lỗi: 48 · 3/5
        o('16 cm', '16 cm', 'Cách này chia 48 cho 3. Hai chu vi gồm 3 phần và 5 phần, vậy tổng có bao nhiêu phần?', 'This divides 48 by 3. The perimeters are 3 parts and 5 parts, so how many parts in all?'),   // lỗi: 48 : 3
        o('18 cm', '18 cm', 'Hai chu vi cũng theo tỉ số 3/5, tổng có 8 phần, mỗi phần 6 cm.', 'The perimeters are in the same ratio 3/5; there are 8 parts of 6 cm each.', true)
      ], 'Tỉ số hai chu vi bằng tỉ số đồng dạng 3/5. Tổng 48 cm ứng với 3 + 5 = 8 phần, mỗi phần 6 cm. Chu vi △ABC là 3 · 6 = 18 (cm), chu vi △DEF là 30 (cm).', 'The perimeters are in the similarity ratio 3/5. The total of 48 cm is 3 + 5 = 8 parts of 6 cm. The perimeter of △ABC is 3 · 6 = 18 (cm), and that of △DEF is 30 (cm).'),
      // q21 · đời sống · √(15² + (12 − 4)²) = 17.
      q('q21', 'real-world', PY, 'Giả sử một sợi dây được căng thẳng nối đỉnh hai chiếc cột như hình. Sợi dây dài bao nhiêu?', 'Suppose a rope is pulled tight between the tops of two poles as shown. How long is the rope?', [
        o('17 m', '17 m', 'Tam giác vuông có hai cạnh góc vuông 15 m và 12 − 4 = 8 m, sợi dây là cạnh huyền.', 'The right triangle has legs 15 m and 12 − 4 = 8 m, and the rope is the hypotenuse.', true),
        o('23 m', '23 m', 'Cách này cộng hai cạnh góc vuông. Sợi dây là cạnh huyền, con cần dùng bình phương các cạnh.', 'This adds the two legs. The rope is the hypotenuse, so use the squares of the sides.'),   // lỗi: 15 + 8
        o('√369 m', '√369 m', 'Cách này dùng cả 12 m làm cạnh góc vuông. Đầu dây bên trái có nằm sát mặt đất không?', 'This uses all of the 12 m as a leg. Is the left end of the rope at ground level?'),   // lỗi: 15² + 12²
        o('√161 m', '√161 m', 'Cách này trừ hai bình phương. Sợi dây là cạnh huyền hay cạnh góc vuông?', 'This subtracts the squares. Is the rope the hypotenuse or a leg?')   // lỗi: 15² − 8²
      ], 'Từ đỉnh cột thấp kẻ đường song song với mặt đất sang cột cao. Ta được tam giác vuông có hai cạnh góc vuông 15 m và 12 − 4 = 8 (m). Dây dài √(15² + 8²) = √289 = 17 (m).', 'From the top of the short pole draw a line parallel to the ground to the tall pole. This makes a right triangle with legs 15 m and 12 − 4 = 8 (m). The rope is √(15² + 8²) = √289 = 17 (m).', figPoles),
      // q22 · nối kiến thức · 2 · (14 + 9) · 200 = 9200 cm = 92 m.
      q('q22', 'connect', SR, 'Bản vẽ một cái sân đồng dạng với sân thật, theo tỉ lệ 1 : 200. Chu vi sân thật là bao nhiêu mét?', 'The plan of a yard is similar to the real yard, with scale 1 : 200. What is the perimeter of the real yard in metres?', [
        o('46 m', '46 m', 'Con mới cộng một chiều dài với một chiều rộng. Hình chữ nhật có mấy cạnh?', 'This adds just one length and one width. How many sides does a rectangle have?'),   // lỗi: nửa chu vi
        o('92 m', '92 m', 'Chu vi trên bản vẽ là 46 cm, sân thật dài gấp 200 lần.', 'The perimeter on the plan is 46 cm, and the real one is 200 times as long.', true),
        o('920 m', '920 m', 'Con kiểm tra bước đổi đơn vị: 1 m bằng bao nhiêu xăng-ti-mét?', 'Check the change of units: how many centimetres are there in 1 m?'),   // lỗi: đổi cm ra m chia cho 10
        o('9 200 m', '9 200 m', 'Số này tính bằng xăng-ti-mét. Đề hỏi theo mét, con đổi đơn vị nhé.', 'This number is in centimetres. The question asks for metres, so change the units.')   // lỗi: quên đổi đơn vị
      ], 'Chu vi trên bản vẽ: 2 · (14 + 9) = 46 (cm). Tỉ số hai chu vi bằng tỉ số đồng dạng nên chu vi thật là 46 · 200 = 9 200 (cm) = 92 (m).', 'Perimeter on the plan: 2 · (14 + 9) = 46 (cm). Perimeters are in the similarity ratio, so the real one is 46 · 200 = 9 200 (cm) = 92 (m).', figPlan)
    ] }
  ];

  /* ---------- tự luận: lời giải từng bước kèm điểm từng ý ---------- */
  var written = [
    // tl1 · SN = √(8² + 6²) = 10; 24 · 10 = 240; 240 − 4 = 236; 236 · 250 = 59 000 nghìn; V = 1/3 · 144 · 8 = 384
    { id: 'tl1', points: 1.5, review: PM, figure: figGlass,
      prompt: { vi: '**Bài 1** (1,5 điểm). Giả sử một nhà kính trồng hoa có dạng hình chóp tứ giác đều, cạnh đáy 12 m, chiều cao SO = 8 m (xem hình). N là trung điểm của cạnh đáy BC.\na) Tính độ dài trung đoạn SN.\nb) Bốn mặt bên lắp kính, trừ một ô cửa có diện tích 4 m². Mỗi mét vuông kính giá 250 nghìn đồng. Tính số tiền mua kính, coi khung nhà không đáng kể.\nc) Tính thể tích không khí trong nhà kính.',
        en: '**Problem 1** (1.5 points). Suppose a flower greenhouse is a regular square pyramid with base edge 12 m and height SO = 8 m (see the figure). N is the midpoint of base edge BC.\na) Find the slant height SN.\nb) The four side faces are glazed, except for a door opening of area 4 m². Glass costs 250 thousand dong per square metre. Find the cost of the glass, ignoring the frame.\nc) Find the volume of air inside the greenhouse.' },
      solution: { vi: '• a) O là tâm hình vuông đáy, N là trung điểm BC nên ON = 12 : 2 = 6 (m) (0,25 điểm)\n• Tam giác SON vuông tại O: SN² = SO² + ON² = 8² + 6² = 100, nên SN = 10 (m) (0,25 điểm)\n• b) Nửa chu vi đáy là 4 · 12 : 2 = 24 (m). Diện tích xung quanh là 24 · 10 = 240 (m²) (0,25 điểm)\n• Trừ ô cửa, diện tích kính là 240 − 4 = 236 (m²) (0,25 điểm)\n• Số tiền mua kính là 236 · 250 = 59 000 (nghìn đồng), tức là 59 triệu đồng (0,25 điểm)\n• c) Thể tích không khí là 1/3 · 12² · 8 = 384 (m³) (0,25 điểm)\n• Tự chấm: đủ cả ba câu là **Đúng hết**; tính đúng SN nhưng sai câu b hoặc câu c, là **Đúng một phần**; chưa tính được SN và cũng chưa tính được thể tích là **Chưa đúng**.',
        en: '• a) O is the centre of the square base and N is the midpoint of BC, so ON = 12 ÷ 2 = 6 (m) (0.25 pts)\n• Triangle SON has a right angle at O: SN² = SO² + ON² = 8² + 6² = 100, so SN = 10 (m) (0.25 pts)\n• b) Half the base perimeter is 4 · 12 ÷ 2 = 24 (m). The lateral area is 24 · 10 = 240 (m²) (0.25 pts)\n• Without the door opening, the glass area is 240 − 4 = 236 (m²) (0.25 pts)\n• The glass costs 236 · 250 = 59 000 (thousand dong), that is 59 million dong (0.25 pts)\n• c) The volume of air is 1/3 · 12² · 8 = 384 (m³) (0.25 pts)\n• Mark yourself: all three parts done is **All right**; SN right but part b or part c wrong is **Partly right**; neither SN nor the volume found is **Not yet right**.' } },
    // tl2 · 1,1x + 1,2(500 − x) = 570 ⇒ 600 − 0,1x = 570 ⇒ x = 300; 8B: 200
    { id: 'tl2', points: 1.5, review: WP,
      prompt: { vi: '**Bài 2** (1,5 điểm). Giả sử theo kế hoạch, hai lớp 8A và 8B góp tất cả 500 quyển sách cho thư viện. Khi thực hiện, lớp 8A góp vượt kế hoạch 10%, lớp 8B góp vượt kế hoạch 20%, nên cả hai lớp góp được 570 quyển. Theo kế hoạch, mỗi lớp góp bao nhiêu quyển sách?',
        en: '**Problem 2** (1.5 points). Suppose classes 8A and 8B planned to give 500 books in all to the library. In fact, 8A gave 10% more than planned and 8B gave 20% more than planned, so together they gave 570 books. How many books did each class plan to give?' },
      solution: { vi: '• Gọi x (quyển) là số sách lớp 8A góp theo kế hoạch. Điều kiện: x là số nguyên dương, x < 500 (0,25 điểm)\n• Theo kế hoạch, lớp 8B góp 500 − x (quyển) (0,25 điểm)\n• Thực tế, lớp 8A góp 110% · x = 1,1x (quyển), lớp 8B góp 120% · (500 − x) = 1,2(500 − x) (quyển) (0,25 điểm)\n• Hai lớp góp được 570 quyển nên có phương trình 1,1x + 1,2(500 − x) = 570 (0,25 điểm)\n• Bỏ ngoặc: 1,1x + 600 − 1,2x = 570, suy ra −0,1x = −30, x = 300, thoả mãn điều kiện (0,25 điểm)\n• Vậy theo kế hoạch lớp 8A góp 300 quyển, lớp 8B góp 200 quyển. Thử lại: 330 + 240 = 570 (0,25 điểm)\n• Tự chấm: đủ sáu ý là **Đúng hết**; lập đúng phương trình nhưng giải sai, hoặc thiếu điều kiện hay thiếu câu trả lời, là **Đúng một phần**; chưa lập được phương trình là **Chưa đúng**. Con giải cách khác mà ra đúng kết quả, có lập luận rõ, vẫn tính là **Đúng hết**.',
        en: '• Let x be the number of books 8A planned to give. Condition: x is a positive whole number, x < 500 (0.25 pts)\n• 8B planned to give 500 − x books (0.25 pts)\n• In fact 8A gave 110% · x = 1.1x books and 8B gave 120% · (500 − x) = 1.2(500 − x) books (0.25 pts)\n• Together they gave 570 books, so the equation is 1.1x + 1.2(500 − x) = 570 (0.25 pts)\n• Remove the brackets: 1.1x + 600 − 1.2x = 570, so −0.1x = −30 and x = 300, which fits the condition (0.25 pts)\n• So 8A planned to give 300 books and 8B 200 books. Check: 330 + 240 = 570 (0.25 pts)\n• Mark yourself: all six steps is **All right**; the right equation but a slip in solving, or a missing condition or answer, is **Partly right**; no equation is **Not yet right**. Another method with clear reasoning and the right result is also **All right**.' } }
  ];

  KL.mockExams.register({
    id: 'toan8-t5', course: 'toan8', grade: 8, month: 5, minutes: 45,
    title: { vi: 'Thi thử tháng 5 · Toán 8', en: 'May practice test · Grade 8 maths' },
    scope: { vi: 'Chương X · Hình chóp tam giác đều, hình chóp tứ giác đều (Bài 38–39) và ôn học kỳ 2 (Chương VI–IX)', en: 'Chapter X · Regular triangular and square pyramids (Lessons 38–39), and a review of semester 2 (Chapters VI–IX)' },
    intro: [{ vi: 'Trắc nghiệm 7 điểm, tự luận 3 điểm. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'Multiple choice: 7 points. Written problems: 3 points. Do the written ones on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
