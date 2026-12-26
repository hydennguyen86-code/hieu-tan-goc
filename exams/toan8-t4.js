/* Thi thử tháng 4 · Toán 8 (Kết nối tri thức, tập hai): Chương IX · Định lí Pythagore, tam giác vuông đồng dạng, hình đồng dạng (Bài 35–37).
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 45 phút.
 * Phạm vi và thuật ngữ đối chiếu SGK và hai bài m8-pythagoras, m8-similar-right; câu chữ, số liệu và hình đều tự soạn.
 * Dòng "lỗi" cạnh mỗi phương án sai ghi lỗi ứng với phương án đó; phản hồi chỉ ra chỗ nhầm và việc nên làm tiếp, không đọc đáp số.
 * 12 hình (khung rộng 400, chữ cỡ 20 trở lên, vẽ theo toạ độ thật): q01, q02, q03, q08, q09, q13, q15, q19, q20, q21, tl1, tl2.
 * tests/exams-toan8-t4.test.js tính lại mọi đáp số, mọi phương án sai và đo lại các hình.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', SOFT = '#475569', BLUE = '#1d4ed8', RED = '#dc2626', FILL = '#dbeafe', AMBER = '#b45309', CREAM = '#fef3c7';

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
  function toward(P, Q, d) { var l = Math.hypot(Q[0] - P[0], Q[1] - P[1]); return [P[0] + (Q[0] - P[0]) * d / l, P[1] + (Q[1] - P[1]) * d / l]; }
  /** Tam giác biết ba cạnh: đáy BC nằm ngang từ (x, y), A ở trên. */
  function triangle(ab, bc, ca, k, x, y) {
    var px = (ab * ab + bc * bc - ca * ca) / (2 * bc), h = Math.sqrt(ab * ab - px * px);
    return [[x + px * k, y - h * k], [x, y], [x + bc * k, y]];
  }
  /** Kí hiệu góc vuông tại V, hai cạnh đi về phía P và Q. */
  function square(V, P, Q, d) {
    var a = toward(V, P, d || 13), b = toward(V, Q, d || 13), c = [a[0] + b[0] - V[0], a[1] + b[1] - V[1]];
    return '<polyline class="right-angle" points="' + [a, c, b].map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' ') + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  }
  /** Đường ghi kích thước nằm ngang từ x1 đến x2. */
  function span(x1, x2, y) {
    return line([x1, y], [x2, y], { color: SOFT, w: 2 }) + line([x1, y - 7], [x1, y + 7], { color: SOFT, w: 2 }) + line([x2, y - 7], [x2, y + 7], { color: SOFT, w: 2 });
  }

  /* ---------- q01: △DEF vuông tại D, DK ⊥ EF; DE : DF = 3 : 4 ---------- */
  var figHyp = (function () {
    var E = [40, 196], F = [360, 196], D = [40 + 320 * 0.36, 196 - 320 * 0.48], K = [D[0], 196], s = '';
    s += poly([D, E, F], 'tri', FILL, BLUE) + line(D, K, { color: RED, w: 4, cls: 'alt' }) + square(D, E, F) + square(K, F, D);
    s += label([D[0], D[1] - 17], 'D') + label([26, 206], 'E') + label([374, 206], 'F') + label([K[0], 216], 'K');
    return fig(238, s, 'Tam giác DEF có góc vuông tại D. Đường cao DK màu đỏ hạ xuống cạnh EF, có kí hiệu góc vuông tại K.',
      'Triangle DEF with a right angle at D. The red altitude DK meets side EF, with a right angle marked at K.');
  })();

  /* ---------- q02: hình vuông trên ba cạnh, diện tích 90, 26 và 64; 1 cm = 15 đơn vị ---------- */
  var figSquares = (function () {
    var k = 15, a = 8 * k, b = Math.sqrt(26) * k, V = [176, 92 + a], P = [176, 92], Q = [176 + b, 92 + a], s = '';
    s += poly([V, P, [V[0] - a, P[1]], [V[0] - a, V[1]]], 'sq', '#dcfce7', SOFT) + poly([V, Q, [Q[0], Q[1] + b], [V[0], V[1] + b]], 'sq', CREAM, SOFT) + poly([P, Q, [Q[0] + a, Q[1] - b], [P[0] + a, P[1] - b]], 'sq', FILL, SOFT);
    s += poly([V, P, Q], 'tri', '#fff', INK) + square(V, P, Q);
    s += label([V[0] + b / 2, V[1] + b / 2], '26 cm²') + label([(P[0] + Q[0] + a) / 2, (P[1] + Q[1] - b) / 2], '90 cm²', { size: 22 });
    s += line([40, P[1]], [40, V[1]], { color: RED, w: 2 }) + line([33, P[1]], [47, P[1]], { color: RED, w: 2 }) + line([33, V[1]], [47, V[1]], { color: RED, w: 2 }) + label([22, (P[1] + V[1]) / 2], '?', { size: 24, color: RED });
    return fig(304, s, 'Tam giác vuông với ba hình vuông dựng trên ba cạnh. Hình vuông trên cạnh huyền ghi 90 cm², hình vuông trên một cạnh góc vuông ghi 26 cm². Cạnh của hình vuông thứ ba ghi dấu hỏi.',
      'A right triangle with a square on each side. The square on the hypotenuse is labelled 90 cm², the square on one leg 26 cm². The side of the third square is marked with a question mark.');
  })();

  /* ---------- q03: △ABC vuông tại A, AB = 4, AC = 7; △BCD vuông tại C, CD = 4; 1 cm = 34 đơn vị ---------- */
  var figChain = (function () {
    var k = 34, A = [44, 184], B = [44, 184 - 4 * k], C = [44 + 7 * k, 184], u = 4 / Math.sqrt(65), D = [C[0] + 4 * u * k, 184 - 7 * u * k], s = '';
    s += poly([A, B, C], 'tri', FILL, BLUE) + poly([B, C, D], 'tri', CREAM, AMBER) + line(B, C, { color: INK, cls: 'bc' }) + square(A, B, C) + square(C, B, D);
    s += label([30, 196], 'A') + label([44, B[1] - 17], 'B') + label([C[0] + 6, 203], 'C') + label([D[0] + 14, D[1] - 8], 'D');
    s += label([26, 116], '4') + label([163, 203], '7') + label([C[0] + 50, 132], '4') + label([200, 40], '?', { size: 24, color: RED });
    return fig(222, s, 'Tam giác ABC vuông tại A, AB = 4, AC = 7. Tam giác BCD vuông tại C, CD = 4, chung cạnh BC với tam giác ABC. Cạnh BD ghi dấu hỏi. Số đo tính bằng xăng-ti-mét.',
      'Triangle ABC has a right angle at A, AB = 4, AC = 7. Triangle BCD has a right angle at C, CD = 4, and shares side BC. Side BD is marked with a question mark. Lengths are in centimetres.');
  })();

  /* ---------- q08: OA = 4,5 m, OB = 6 m, AB = 7,3 m; 1 m = 30 đơn vị ---------- */
  var figCorner = (function () {
    var t = triangle(6, 4.5, 7.3, 30, 130, 218), B = t[0], O = t[1], A = t[2], s = '';
    s += poly([B, O, A], 'tri', CREAM) + line(O, A, { color: AMBER, w: 5, cls: 'side' }) + line(O, B, { color: AMBER, w: 5, cls: 'side' }) + line(A, B, { color: BLUE, w: 3, dash: true, cls: 'tape' });
    s += label([116, 228], 'O') + label([A[0] + 14, 228], 'A') + label([B[0] - 14, B[1] - 6], 'B') + label([(O[0] + A[0]) / 2, 238], '4,5 m', {}, '4.5 m') + label([98, 128], '6 m') + label([(A[0] + B[0]) / 2 + 14, 118], '7,3 m', { anchor: 'start', color: BLUE }, '7.3 m');
    return fig(260, s, 'Góc nền nhà đỉnh O. Trên hai cạnh có OA = 4,5 m, OB = 6 m. Sợi dây nối A với B vẽ nét đứt, dài 7,3 m.',
      'A floor corner with vertex O. Along the two sides, OA = 4.5 m and OB = 6 m. A dashed string from A to B is 7.3 m long.');
  })();

  /* ---------- q09: thang 6,5 m, chân cách tường 2,5 m rồi 3,9 m; 1 m = 34 đơn vị ---------- */
  var figLadder = (function () {
    var k = 34, x = 130, y = 236, s = '', P = [x + 2.5 * k, y], Q = [x + 3.9 * k, y], S = [x, y - 6 * k], T = [x, y - 5.2 * k];
    s += '<rect x="' + (x - 14) + '" y="14" width="14" height="' + (y - 14) + '" fill="#cbd5e1"/>' + line([x, 14], [x, y], { color: SOFT, cls: 'wall' }) + line([40, y], [360, y], { color: SOFT });
    s += line(P, S, { color: BLUE, w: 5, cls: 'ladder' }) + line(Q, T, { color: AMBER, w: 5, dash: true, cls: 'ladder' }) + square([x, y], P, S);
    s += line([x - 26, S[1]], [x - 26, T[1]], { color: RED, w: 3 }) + line([x - 33, S[1]], [x - 19, S[1]], { color: RED, w: 2 }) + line([x - 33, T[1]], [x - 19, T[1]], { color: RED, w: 2 }) + label([x - 48, (S[1] + T[1]) / 2], '?', { size: 24, color: RED });
    s += span(x, P[0], y + 16) + span(P[0], Q[0], y + 16) + label([(x + P[0]) / 2, y + 38], '2,5 m', {}, '2.5 m') + label([(P[0] + Q[0]) / 2 + 8, y + 38], '1,4 m', {}, '1.4 m');
    s += label([216, 104], '6,5 m', { anchor: 'start' }, '6.5 m');
    return fig(288, s, 'Thang dài 6,5 m dựa vào tường. Lúc đầu chân thang cách tường 2,5 m, vẽ nét liền. Sau đó chân thang ra xa thêm 1,4 m, vẽ nét đứt. Đoạn đầu thang tụt xuống ghi dấu hỏi.',
      'A 6.5 m ladder leans on a wall. At first its foot is 2.5 m from the wall (solid line). Then the foot is 1.4 m further out (dashed line). The drop of the top is marked with a question mark.');
  })();

  /* ---------- q13: △ABC vuông tại A, AB < AC, AH ⊥ BC ---------- */
  var figAltitude = (function () {
    var A = [70, 206], B = [70, 46], C = [340, 206], bb = 160 * 160 + 270 * 270, u = 160 * 160 / bb, H = [B[0] + 270 * u, B[1] + 160 * u], s = '';
    s += poly([A, B, C], 'tri', FILL, BLUE) + line(A, H, { color: RED, w: 4, cls: 'alt' }) + square(A, B, C) + square(H, C, A);
    s += label([54, 214], 'A') + label([54, 42], 'B') + label([356, 214], 'C') + label([H[0] + 10, H[1] - 17], 'H');
    return fig(238, s, 'Tam giác ABC vuông tại A, cạnh AB ngắn hơn cạnh AC. Đường cao AH màu đỏ vuông góc với BC tại H.',
      'Triangle ABC with a right angle at A; AB is shorter than AC. The red altitude AH is perpendicular to BC at H.');
  })();

  /* ---------- q15: đèn cao 4,8 m, bạn cao 1,6 m, cách nhau 6 m, bóng 3 m; 1 m = 36 đơn vị ---------- */
  var figLamp = (function () {
    var k = 36, y = 206, x = 44, L = [x, y - 4.8 * k], M = [x + 6 * k, y], N = [x + 6 * k, y - 1.6 * k], S = [x + 9 * k, y], s = '';
    s += line([14, y], [386, y], { color: SOFT }) + line(L, S, { color: '#ca8a04', w: 3, dash: true, cls: 'ray' }) + line([x, y], L, { color: INK, w: 6, cls: 'post' }) + line(M, N, { color: BLUE, w: 6, cls: 'post' }) + line(M, S, { color: '#0f172a', w: 8, cls: 'shadow' });
    s += '<circle cx="' + L[0] + '" cy="' + f(L[1]) + '" r="10" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>' + square([x, y], S, L, 12) + square(M, [14, y], N, 12);
    s += label([x + 14, 116], '4,8 m', { anchor: 'start' }, '4.8 m') + label([M[0] - 12, 164], '1,6 m', { anchor: 'end' }, '1.6 m') + span(x, M[0], y + 18) + span(M[0], S[0], y + 18) + label([x + 3 * k, y + 40], '6 m') + label([x + 7.5 * k, y + 40], '?', { size: 24, color: RED });
    return fig(260, s, 'Cột đèn cao 4,8 m và một bạn cao 1,6 m đứng cách chân đèn 6 m. Tia sáng nét đứt đi từ đèn qua đỉnh đầu bạn đến mặt đất. Chiều dài bóng ghi dấu hỏi.',
      'A 4.8 m lamp post and a student 1.6 m tall standing 6 m from its foot. A dashed ray goes from the lamp past the top of the head to the ground. The length of the shadow is marked with a question mark.');
  })();

  /* ---------- q19: năm hình chữ L; rộng × cao, bề dày thanh đứng, bề dày thanh ngang (ô) ---------- */
  var figL = (function () {
    var u = 17, y = 122, x = 21, s = '';
    [['H', 2, 3, 1, 1], ['1', 4, 6, 2, 2], ['2', 4, 3, 2, 1], ['3', 4, 6, 1, 1], ['4', 3, 4, 2, 2]].forEach(function (a, i) {
      var w = a[1] * u, h = a[2] * u, p = a[3] * u, t = a[4] * u;
      s += poly([[x, y], [x, y - h], [x + p, y - h], [x + p, y - t], [x + w, y - t], [x + w, y]], 'ell', i ? '#bfdbfe' : '#fde68a', INK) + label([x + w / 2, y + 20], a[0], { size: 22 });
      x += w + u;
    });
    return fig(158, s, 'Hình H và bốn hình chữ L đánh số 1 đến 4. Hình H rộng 2, cao 3, hai thanh dày 1. Hình 1 rộng 4, cao 6, dày 2. Hình 2 rộng 4, cao 3, thanh đứng dày 2, thanh ngang dày 1. Hình 3 rộng 4, cao 6, dày 1. Hình 4 rộng 3, cao 4, dày 2.',
      'Shape H and four L-shapes numbered 1 to 4. H is 2 wide, 3 tall, bars 1 thick. Shape 1 is 4 wide, 6 tall, bars 2 thick. Shape 2 is 4 wide, 3 tall, upright 2 thick, base 1 thick. Shape 3 is 4 wide, 6 tall, bars 1 thick. Shape 4 is 3 wide, 4 tall, bars 2 thick.');
  })();

  /* ---------- q20: phối cảnh tâm O, OA = 4 cm, AA′ = 6 cm; 1 cm = 32 đơn vị ---------- */
  var figCentre = (function () {
    var O = [30, 216], r = 2.5, small = [[128, 0], [82, -64], [136, -42]], s = '';
    var t = small.map(function (p) { return [O[0] + p[0], O[1] + p[1]]; }), v = small.map(function (p) { return [O[0] + p[0] * r, O[1] + p[1] * r]; });
    v.forEach(function (P) { s += line(O, P, { color: SOFT, w: 2, dash: true, cls: 'ray' }); });
    s += poly(v, 'tri', CREAM, AMBER) + poly(t, 'tri', '#93c5fd', BLUE) + '<circle cx="30" cy="216" r="5" fill="' + INK + '"/>';
    s += label([16, 206], 'O') + label([t[0][0], 236], 'A') + label([t[1][0] - 6, t[1][1] - 18], 'B') + label([t[2][0] + 17, t[2][1] + 2], 'C') + label([v[0][0] + 4, 236], 'A′') + label([v[1][0], v[1][1] - 17], 'B′') + label([v[2][0], v[2][1] - 18], 'C′');
    s += span(O[0], t[0][0], 262) + span(t[0][0], v[0][0], 262) + label([O[0] + 64, 282], '4 cm') + label([(t[0][0] + v[0][0]) / 2, 282], '6 cm');
    return fig(302, s, 'Tam giác ABC và tam giác lớn hơn A′B′C′. Ba tia nét đứt từ O lần lượt đi qua A và A′, B và B′, C và C′. OA = 4 cm, AA′ = 6 cm.',
      'Triangle ABC and a larger triangle A′B′C′. Three dashed rays from O pass through A and A′, B and B′, C and C′. OA = 4 cm and AA′ = 6 cm.');
  })();

  /* ---------- q21: ảnh 24 × 18 cm, viền 3 cm mỗi phía; 1 cm = 9 đơn vị ---------- */
  var figFrame = (function () {
    var k = 9, x = 65, y = 44, s = '';
    s += '<rect class="outer" x="' + x + '" y="' + y + '" width="' + 30 * k + '" height="' + 24 * k + '" fill="#d6a56b" stroke="' + INK + '" stroke-width="2"/><rect class="inner" x="' + (x + 3 * k) + '" y="' + (y + 3 * k) + '" width="' + 24 * k + '" height="' + 18 * k + '" fill="#e0f2fe" stroke="' + INK + '" stroke-width="2"/>';
    s += span(x, x + 3 * k, 32) + label([x + 1.5 * k, 14], '3 cm') + label([200, y + 18 * k + 6], '24 cm') + label([x + 3 * k + 10, 152], '18 cm', { anchor: 'start' }) + label([200, 118], 'ảnh', { size: 22, color: SOFT }, 'photo');
    return fig(274, s, 'Bức ảnh hình chữ nhật 24 cm × 18 cm nằm giữa khung gỗ. Viền khung rộng 3 cm ở cả bốn phía.',
      'A 24 cm × 18 cm rectangular photo inside a wooden frame. The border is 3 cm wide on all four sides.');
  })();

  /* ---------- tl1: tứ giác ABCD, góc A = 90°, AB = 8, AD = 6, CD = 24, BC = 26; 1 m = 11,5 đơn vị ---------- */
  var figPlot = (function () {
    var k = 11.5, D = [88, 176], C = [88 + 24 * k, 176], B = [88, 176 - 10 * k], A = [88 - 4.8 * k, 176 - 3.6 * k], s = '';
    s += poly([A, B, C, D], 'plot', '#dcfce7', '#15803d') + line(B, D, { color: RED, w: 3, dash: true, cls: 'bd' }) + square(A, B, D);
    s += label([18, A[1] + 2], 'A') + label([88, B[1] - 17], 'B') + label([C[0], 196], 'C') + label([88, 196], 'D');
    s += label([40, B[1] + 28], '8 m') + label([42, 176], '6 m') + label([226, 196], '24 m') + label([244, B[1] + 32], '26 m');
    return fig(222, s, 'Mảnh vườn hình tứ giác ABCD có góc A vuông, đường chéo BD vẽ nét đứt. AB = 8 m, AD = 6 m, CD = 24 m, BC = 26 m.',
      'A garden shaped like quadrilateral ABCD with a right angle at A and diagonal BD dashed. AB = 8 m, AD = 6 m, CD = 24 m, BC = 26 m.');
  })();

  /* ---------- tl2: hình chữ nhật ABCD, AB = 20, BC = 15, AH ⊥ BD; 1 cm = 13 đơn vị ---------- */
  var figRect = (function () {
    var k = 13, A = [54, 40], B = [54 + 20 * k, 40], C = [B[0], 40 + 15 * k], D = [54, C[1]], H = toward(B, D, 16 * k), s = '';
    s += poly([A, B, C, D], 'rect', FILL, BLUE) + line(B, D, { color: INK, cls: 'bd' }) + line(A, H, { color: RED, w: 4, cls: 'ah' }) + square(H, B, A) + square(C, B, D);
    s += label([40, 34], 'A') + label([328, 34], 'B') + label([328, 247], 'C') + label([40, 247], 'D') + label([H[0] + 4, H[1] + 21], 'H') + label([184, 22], '20 cm') + label([324, 138], '15 cm', { anchor: 'start' });
    return fig(270, s, 'Hình chữ nhật ABCD có AB = 20 cm, BC = 15 cm, đường chéo BD. Đoạn AH màu đỏ vuông góc với BD tại H.',
      'Rectangle ABCD with AB = 20 cm, BC = 15 cm and diagonal BD. The red segment AH is perpendicular to BD at H.');
  })();

  var PY = 'm8-pythagoras', SR = 'm8-similar-right';
  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Định lí Pythagore (Bài 35)', en: 'Part 1 · The Pythagorean theorem (Lesson 35)' }, items: [
      // q01 · nhận biết · △DKE vuông tại K, cạnh đối diện K là DE.
      q('q01', 'explain', PY, 'Tam giác DEF vuông tại D có đường cao DK. Cạnh huyền của tam giác **DKE** là cạnh nào?', 'Triangle DEF has a right angle at D and altitude DK. Which side is the hypotenuse of triangle **DKE**?', [
        o('EF', 'EF', 'EF là cạnh huyền của tam giác lớn DEF. Con chỉ nhìn ba đỉnh D, K, E thôi nhé.', 'EF is the hypotenuse of the big triangle DEF. Look only at the vertices D, K and E.'),   // lỗi: lấy cạnh huyền của tam giác lớn
        o('DE', 'DE', 'Tam giác DKE vuông tại K, cạnh đối diện góc K là DE.', 'Triangle DKE has its right angle at K, and DE is opposite K.', true),
        o('DK', 'DK', 'DK là một cạnh của góc vuông K. Cạnh huyền phải nằm đối diện góc vuông.', 'DK is one side of the right angle K. The hypotenuse must be opposite the right angle.'),   // lỗi: lấy đường cao
        o('EK', 'EK', 'EK là một cạnh của góc vuông K. Cạnh huyền phải là cạnh dài nhất.', 'EK is one side of the right angle K. The hypotenuse must be the longest side.')   // lỗi: lấy cạnh nằm ngang
      ], 'DK vuông góc với EF nên tam giác DKE vuông tại K. Cạnh đối diện góc K là DE, đó là cạnh huyền.', 'DK is perpendicular to EF, so triangle DKE has a right angle at K. The side opposite K is DE, the hypotenuse.', figHyp),
      // q02 · thông hiểu · 90 − 26 = 64, cạnh √64 = 8.
      q('q02', 'connect', PY, 'Trên ba cạnh của một tam giác vuông có ba hình vuông như hình. Cạnh của hình vuông ghi dấu “?” dài bao nhiêu?', 'Squares are drawn on the three sides of a right triangle. How long is the side of the square marked “?”?', [
        o('64 cm', '64 cm', 'Số 64 là diện tích tính bằng xăng-ti-mét vuông. Con còn phải tìm cạnh từ diện tích.', '64 is an area in square centimetres. You still need the side from the area.'),   // lỗi: quên khai căn
        o('√116 cm', '√116 cm', 'Cách này cộng hai diện tích. Con xem hình vuông 90 cm² nằm trên cạnh nào của tam giác vuông.', 'This adds the two areas. On which side of the right triangle is the 90 cm² square?'),   // lỗi: 90 + 26
        o('16 cm', '16 cm', 'Cách này chia diện tích cho 4. Muốn có diện tích hình vuông thì ta nhân cạnh với chính nó.', 'This divides the area by 4. The area of a square is its side times itself.'),   // lỗi: 64 : 4
        o('8 cm', '8 cm', 'Diện tích hình vuông ấy là 90 − 26 = 64 (cm²), mà 8 · 8 = 64.', 'That square has area 90 − 26 = 64 cm², and 8 · 8 = 64.', true)
      ], 'Hình vuông trên cạnh huyền có diện tích bằng tổng hai hình vuông kia. Diện tích còn lại là 90 − 26 = 64 (cm²), nên cạnh dài √64 = 8 (cm).', 'The square on the hypotenuse equals the other two together. The remaining area is 90 − 26 = 64 cm², so the side is √64 = 8 cm.', figSquares),
      // q03 · vận dụng · BC² = 16 + 49 = 65, BD² = 65 + 16 = 81.
      q('q03', 'compute', PY, 'Trong hình, số đo tính bằng xăng-ti-mét. Cạnh BD dài bao nhiêu?', 'Lengths in the picture are in centimetres. How long is BD?', [
        o('9 cm', '9 cm', 'BC² = 4² + 7² = 65, rồi BD² = 65 + 4² = 81.', 'BC² = 4² + 7² = 65, then BD² = 65 + 4² = 81.', true),
        o('√65 cm', '√65 cm', 'Đây là độ dài BC. Con dùng tiếp tam giác BCD vuông tại C.', 'This is the length of BC. Now use triangle BCD, with its right angle at C.'),   // lỗi: dừng ở BC
        o('15 cm', '15 cm', 'Số này là 4 + 7 + 4, tức là đi vòng qua A và C. Con dùng định lí Pythagore hai lần.', 'This is 4 + 7 + 4, the way round through A and C. Use the Pythagorean theorem twice.'),   // lỗi: cộng độ dài
        o('7 cm', '7 cm', 'Trong tam giác ABC vuông tại A, BC là cạnh huyền. Vậy BC² là tổng hay hiệu hai bình phương?', 'In triangle ABC with its right angle at A, BC is the hypotenuse. Is BC² a sum or a difference of squares?')   // lỗi: BC² = 7² − 4²
      ], 'Tam giác ABC vuông tại A: BC² = 4² + 7² = 65. Tam giác BCD vuông tại C: BD² = BC² + CD² = 65 + 16 = 81, nên BD = 9 cm.', 'In right triangle ABC: BC² = 4² + 7² = 65. In right triangle BCD: BD² = BC² + CD² = 65 + 16 = 81, so BD = 9 cm.', figChain),
      // q04 · vận dụng · nửa đường chéo 5 và 12, cạnh √(25 + 144) = 13.
      q('q04', 'compute', PY, 'Một hình thoi có hai đường chéo dài 10 cm và 24 cm. Cạnh hình thoi dài bao nhiêu?', 'A rhombus has diagonals of 10 cm and 24 cm. How long is its side?', [
        o('26 cm', '26 cm', 'Cách này dùng cả hai đường chéo làm cạnh góc vuông. Hai đường chéo hình thoi cắt nhau ở đâu trên mỗi đường?', 'This uses the whole diagonals as legs. Where on each diagonal do the two diagonals of a rhombus meet?'),   // lỗi: √(10² + 24²)
        o('17 cm', '17 cm', 'Số này là 5 + 12. Cạnh hình thoi là cạnh huyền, con phải cộng các bình phương.', 'This is 5 + 12. The side of the rhombus is a hypotenuse, so add the squares.'),   // lỗi: 5 + 12
        o('13 cm', '13 cm', 'Hai nửa đường chéo 5 cm và 12 cm là hai cạnh góc vuông, 5² + 12² = 169.', 'The half-diagonals, 5 cm and 12 cm, are the legs, and 5² + 12² = 169.', true),
        o('√119 cm', '√119 cm', 'Cách này lấy hiệu hai bình phương. Hai nửa đường chéo vuông góc với nhau, vậy cạnh hình thoi đóng vai cạnh nào?', 'This subtracts the squares. The half-diagonals are perpendicular, so which side of the right triangle is the side of the rhombus?')   // lỗi: 12² − 5²
      ], 'Hai đường chéo hình thoi vuông góc và cắt nhau tại trung điểm mỗi đường. Nửa đường chéo dài 5 cm, 12 cm. Cạnh² = 25 + 144 = 169, cạnh = 13 cm.', 'The diagonals of a rhombus are perpendicular and bisect each other. The halves are 5 cm and 12 cm. Side² = 25 + 144 = 169, so the side is 13 cm.'),
      // q05 · tìm lỗi · AC² = 121 − 25 = 96, không phải 36.
      q('q05', 'find-error', PY, 'Tam giác ABC vuông tại A, AB = 5 cm, BC = 11 cm. Huy viết: AC² = 11² − 5² = (11 − 5)² = 36, nên AC = 6 cm. Huy sai ở đâu?', 'Triangle ABC has a right angle at A, AB = 5 cm and BC = 11 cm. Huy writes: AC² = 11² − 5² = (11 − 5)² = 36, so AC = 6 cm. Where is the mistake?', [
        o('Lẽ ra phải cộng 11² với 5²', 'Huy should add 11² and 5²', 'Góc vuông ở A nên BC là cạnh huyền. Tìm một cạnh góc vuông thì trừ, bước đó đã đúng.', 'The right angle is at A, so BC is the hypotenuse. To find a leg you subtract, so that step is right.'),   // lỗi: tưởng luôn phải cộng
        o('Đổi 11² − 5² thành (11 − 5)²', 'Changing 11² − 5² into (11 − 5)²', 'Hiệu hai bình phương khác bình phương của hiệu: 121 − 25 = 96, không phải 36.', 'A difference of squares is not the square of a difference: 121 − 25 = 96, not 36.', true),
        o('Quên khai căn ở bước cuối', 'Forgetting the square root at the end', 'Từ 36 ra 6 chính là khai căn rồi. Con kiểm tra từng dấu bằng ở phía trước.', 'Going from 36 to 6 is the square root. Check each equals sign before that.'),   // lỗi: không nhận ra bước khai căn
        o('Nhầm AC là cạnh huyền', 'Taking AC as the hypotenuse', 'Huy lấy BC² trừ AB², tức là đã coi BC là cạnh huyền. Con thử tính riêng 11² và 5².', 'Huy subtracts AB² from BC², so BC is taken as the hypotenuse. Try working out 11² and 5² separately.')   // lỗi: đọc nhầm vai trò các cạnh
      ], '11² − 5² = 121 − 25 = 96, còn (11 − 5)² = 36. Hai số này khác nhau. Đúng ra AC = √96 cm, khoảng 9,8 cm.', '11² − 5² = 121 − 25 = 96, but (11 − 5)² = 36. They are different. Correctly, AC = √96 cm, about 9.8 cm.'),
      // q06 · vận dụng · a² + a² = 12² ⇒ a² = 72.
      q('q06', 'connect', PY, 'Một hình vuông có đường chéo dài 12 cm. Diện tích hình vuông bằng bao nhiêu?', 'A square has a diagonal of 12 cm. What is its area?', [
        o('144 cm²', '144 cm²', 'Đây là diện tích hình vuông có cạnh 12 cm. Trong đề, 12 cm là đường nào?', 'This is the area of a square with side 12 cm. What is 12 cm long in the question?'),   // lỗi: lấy đường chéo làm cạnh
        o('36 cm²', '36 cm²', 'Cách này coi cạnh bằng nửa đường chéo. Con vẽ thử: nửa đường chéo ngắn hơn cạnh hình vuông.', 'This takes the side as half the diagonal. Sketch it: half the diagonal is shorter than the side.'),   // lỗi: (12 : 2)²
        o('288 cm²', '288 cm²', 'Con gọi cạnh là a rồi viết định lí Pythagore. Tổng a² + a² bằng 12², vậy a² lớn hơn hay nhỏ hơn 144?', 'Let the side be a and write the theorem. a² + a² equals 12², so is a² more or less than 144?'),   // lỗi: 2 · 12²
        o('72 cm²', '72 cm²', 'Gọi cạnh là a thì a² + a² = 12² = 144, mà a² chính là diện tích.', 'If the side is a, then a² + a² = 12² = 144, and a² is the area.', true)
      ], 'Đường chéo là cạnh huyền của tam giác vuông có hai cạnh góc vuông bằng a. Ta có 2a² = 144 nên diện tích a² = 72 cm².', 'The diagonal is the hypotenuse of a right triangle with both legs equal to a. So 2a² = 144 and the area is a² = 72 cm².')
    ] },
    { title: { vi: 'Phần 2 · Định lí Pythagore đảo và ứng dụng (Bài 35)', en: 'Part 2 · The converse and practical uses (Lesson 35)' }, items: [
      // q07 · nhận biết · 33² + 56² = 1 089 + 3 136 = 4 225 = 65²; cạnh dài nhất MP, đối diện N.
      q('q07', 'explain', PY, 'Tam giác MNP có MN = 33 cm, NP = 56 cm, MP = 65 cm. Kết luận nào đúng?', 'Triangle MNP has MN = 33 cm, NP = 56 cm and MP = 65 cm. Which conclusion is right?', [
        o('Tam giác vuông tại N', 'It has a right angle at N', '33² + 56² = 65², và đỉnh N đối diện với cạnh dài nhất MP.', '33² + 56² = 65², and N is opposite the longest side MP.', true),
        o('Tam giác vuông tại P', 'It has a right angle at P', 'Ba cạnh đúng là thoả mãn hệ thức. Góc vuông phải đối diện cạnh dài nhất, con xem đó là đỉnh nào.', 'The sides do fit the relation. The right angle must be opposite the longest side; which vertex is that?'),   // lỗi: chọn đầu mút của cạnh dài nhất
        o('Tam giác vuông tại M', 'It has a right angle at M', 'M là một đầu của cạnh dài nhất. Góc vuông phải nằm đối diện với cạnh ấy.', 'M is one end of the longest side. The right angle must be opposite that side.'),   // lỗi: chọn đầu mút kia
        o('Tam giác không vuông', 'It has no right angle', 'Con đừng so 33 + 56 với 65. Hãy tính bình phương từng cạnh rồi mới so.', 'Do not compare 33 + 56 with 65. Square each side first, then compare.')   // lỗi: so tổng độ dài
      ], '33² + 56² = 1 089 + 3 136 = 4 225 = 65². Theo định lí Pythagore đảo, tam giác vuông tại đỉnh đối diện cạnh MP, tức là đỉnh N.', '33² + 56² = 1 089 + 3 136 = 4 225 = 65². By the converse of the theorem, the right angle is opposite MP, at N.'),
      // q08 · vận dụng · √(4,5² + 6²) = 7,5 > 7,3 ⇒ góc O < 90°.
      q('q08', 'real-world', PY, 'Giả sử bác thợ muốn góc nền nhà ở O là góc vuông. Bác đánh dấu OA = 4,5 m, OB = 6 m rồi đo được AB = 7,3 m. Kết luận nào đúng?', 'Suppose a builder wants the floor corner at O to be a right angle. The builder marks OA = 4.5 m and OB = 6 m, then measures AB = 7.3 m. Which conclusion is right?', [
        o('Góc O lớn hơn 90°', 'Angle O is more than 90°', 'Con tính xem nếu góc O vuông thì AB dài bao nhiêu. Hai cạnh mở rộng thêm thì AB dài ra hay ngắn lại?', 'Find how long AB would be for a right angle. If the sides open wider, does AB get longer or shorter?'),   // lỗi: suy ngược chiều
        o('Góc O đã là góc vuông', 'Angle O is a right angle', 'Con thử tính 4,5² + 6² rồi so với 7,3². Hai số phải bằng nhau thì góc mới vuông.', 'Work out 4.5² + 6² and compare it with 7.3². They must be equal for a right angle.'),   // lỗi: không kiểm hệ thức
        o('Góc O nhỏ hơn 90°', 'Angle O is less than 90°', 'Nếu góc O vuông thì AB = √56,25 = 7,5 m. Đo được ngắn hơn, nên hai cạnh đang khép lại.', 'For a right angle, AB = √56.25 = 7.5 m. The measured length is shorter, so the sides are closed in.', true),
        o('Phải dùng thước đo góc mới biết', 'Only a protractor can tell', 'Ba độ dài đã đủ để kiểm tra góc vuông. Con nhớ lại định lí Pythagore đảo.', 'Three lengths are enough to check a right angle. Recall the converse of the theorem.')   // lỗi: không biết dùng định lí đảo
      ], '4,5² + 6² = 20,25 + 36 = 56,25 = 7,5². Góc O vuông thì AB phải dài 7,5 m. AB chỉ dài 7,3 m nên góc O nhỏ hơn 90°, bác thợ cần mở góc ra một chút.', '4.5² + 6² = 20.25 + 36 = 56.25 = 7.5². For a right angle AB must be 7.5 m. It is only 7.3 m, so angle O is less than 90° and must be opened slightly.', figCorner),
      // q09 · vận dụng · √(6,5² − 2,5²) = 6; √(6,5² − 3,9²) = 5,2; 6 − 5,2 = 0,8.
      q('q09', 'what-if', PY, 'Giả sử thang dài 6,5 m dựa vào tường thẳng đứng, chân thang cách tường 2,5 m. Nếu chân thang ra xa tường thêm 1,4 m thì đầu thang tụt xuống bao nhiêu?', 'Suppose a 6.5 m ladder leans on a vertical wall with its foot 2.5 m from the wall. If the foot moves 1.4 m further out, how far does the top drop?', [
        o('1,4 m', '1.4 m', 'Đầu thang không tụt đúng bằng đoạn chân thang di chuyển. Con tính độ cao đầu thang lúc trước và lúc sau.', 'The top does not drop by the same distance the foot moves. Find the height of the top before and after.'),   // lỗi: cho hai đoạn bằng nhau
        o('5,2 m', '5.2 m', 'Đây là độ cao mới của đầu thang. Đề hỏi đầu thang tụt xuống bao nhiêu.', 'This is the new height of the top. The question asks how far it drops.'),   // lỗi: dừng ở độ cao mới
        o('6 m', '6 m', 'Đây là độ cao lúc đầu. Con tính thêm độ cao lúc sau rồi so sánh.', 'This is the first height. Find the later height too, then compare.'),   // lỗi: dừng ở độ cao cũ
        o('0,8 m', '0.8 m', 'Độ cao giảm từ 6 m xuống 5,2 m.', 'The height goes down from 6 m to 5.2 m.', true)
      ], 'Lúc đầu: √(6,5² − 2,5²) = √36 = 6 (m). Sau đó chân thang cách tường 2,5 + 1,4 = 3,9 (m): √(6,5² − 3,9²) = √27,04 = 5,2 (m). Đầu thang tụt 6 − 5,2 = 0,8 (m).', 'At first: √(6.5² − 2.5²) = √36 = 6 m. Then the foot is 2.5 + 1.4 = 3.9 m out: √(6.5² − 3.9²) = √27.04 = 5.2 m. The top drops 6 − 5.2 = 0.8 m.', figLadder),
      // q10 · vận dụng · 8 · 1/4 = 2; 6 · 1/4 = 1,5; √(4 + 2,25) = 2,5.
      q('q10', 'real-world', PY, 'Giả sử Nam và Hà cùng xuất phát từ một ngã tư, chạy bộ theo hai đường thẳng vuông góc. Nam chạy 8 km/h, Hà chạy 6 km/h. Sau 15 phút, hai bạn cách nhau bao xa theo đường thẳng?', 'Suppose Nam and Ha leave a crossroads together, jogging along two straight perpendicular roads at 8 km/h and 6 km/h. How far apart are they in a straight line after 15 minutes?', [
        o('3,5 km', '3.5 km', 'Đây là tổng hai quãng đường, tức là đi vòng qua ngã tư. Đề hỏi khoảng cách theo đường thẳng.', 'This adds the two distances, going round by the crossroads. The question asks for the straight line.'),   // lỗi: 2 + 1,5
        o('2,5 km', '2.5 km', 'Nam chạy được 2 km, Hà chạy được 1,5 km, và 2² + 1,5² = 6,25.', 'Nam runs 2 km and Ha 1.5 km, and 2² + 1.5² = 6.25.', true),
        o('10 km', '10 km', 'Đây là khoảng cách sau đúng 1 giờ. Con tính quãng đường mỗi bạn chạy trong 15 phút trước.', 'This is the distance after a full hour. First find how far each runs in 15 minutes.'),   // lỗi: √(8² + 6²)
        o('0,5 km', '0.5 km', 'Đây là hiệu hai quãng đường, chỉ đúng khi hai bạn chạy cùng một hướng.', 'This is the difference of the distances, right only if they run the same way.')   // lỗi: 2 − 1,5
      ], '15 phút = 1/4 giờ. Nam chạy 8 : 4 = 2 (km), Hà chạy 6 : 4 = 1,5 (km). Khoảng cách là √(2² + 1,5²) = √6,25 = 2,5 (km).', '15 minutes = 1/4 hour. Nam runs 8 : 4 = 2 km and Ha 6 : 4 = 1.5 km. The distance is √(2² + 1.5²) = √6.25 = 2.5 km.'),
      // q11 · thiếu dữ kiện · biết rộng = 4/3 cao ⇒ (25/9)h² = 100² ⇒ h = 60, rộng 80.
      q('q11', 'explain', PY, 'Một màn hình hình chữ nhật có đường chéo dài 100 cm. Biết thêm điều nào thì con tính được chiều rộng màn hình?', 'A rectangular screen has a diagonal of 100 cm. Which extra fact lets you work out its width?', [
        o('Chiều rộng bằng 4/3 chiều cao', 'The width is 4/3 of the height', 'Gọi chiều cao là h thì h² + (4h/3)² = 100², chỉ còn một ẩn.', 'With height h, h² + (4h/3)² = 100² has only one unknown.', true),
        o('Hai đường chéo dài bằng nhau', 'The two diagonals are equal', 'Hình chữ nhật nào cũng vậy. Con cần một điều nói về chiều rộng hoặc chiều cao.', 'That is true of every rectangle. You need a fact about the width or the height.'),   // lỗi: lấy tính chất chung làm dữ kiện mới
        o('Màn hình có bốn góc vuông', 'The screen has four right angles', 'Góc vuông cho phép dùng định lí Pythagore, nhưng vẫn còn hai cạnh chưa biết.', 'Right angles let you use the theorem, but two sides are still unknown.'),   // lỗi: tưởng có góc vuông là đủ
        o('Không cần, đường chéo là đủ', 'None: the diagonal is enough', 'Con thử vẽ hai hình chữ nhật, một dẹt một gần vuông, có đường chéo dài bằng nhau.', 'Try drawing two rectangles, one flat and one nearly square, with equal diagonals.')   // lỗi: nghĩ đường chéo xác định hình chữ nhật
      ], 'Chỉ biết đường chéo thì có vô số hình chữ nhật. Biết chiều rộng bằng 4/3 chiều cao h thì h² + 16h²/9 = 10 000, h = 60 cm, chiều rộng 80 cm.', 'Many rectangles share one diagonal. If the width is 4/3 of the height h, then h² + 16h²/9 = 10 000, h = 60 cm and the width is 80 cm.')
    ] },
    { title: { vi: 'Phần 3 · Các trường hợp đồng dạng của hai tam giác vuông (Bài 36)', en: 'Part 3 · Similar right triangles (Lesson 36)' }, items: [
      // q12 · vận dụng · AC = √(39² − 15²) = 36; 15/10 = 36/24 = 3/2.
      q('q12', 'connect', SR, '△ABC vuông tại A có AB = 15 cm, BC = 39 cm. △DEF vuông tại D có DE = 10 cm, DF = 24 cm. Kết luận nào đúng?', '△ABC has a right angle at A, AB = 15 cm and BC = 39 cm. △DEF has a right angle at D, DE = 10 cm and DF = 24 cm. Which conclusion is right?', [
        o('Không đồng dạng, vì 15/10 khác 39/24', 'Not similar: 15/10 is not 39/24', 'BC là cạnh huyền, còn DF là cạnh góc vuông. Hai cạnh này không tương ứng với nhau.', 'BC is a hypotenuse, but DF is a leg. These two sides do not match.'),   // lỗi: ghép cạnh huyền với cạnh góc vuông
        o('Đồng dạng, vì cả hai đều có góc vuông', 'Similar: both have a right angle', 'Một cặp góc bằng nhau thì chưa đủ. Con cần thêm một cặp góc nhọn hoặc tỉ số hai cạnh.', 'One pair of equal angles is not enough. You need a pair of acute angles or the ratios of two sides.'),   // lỗi: chỉ dựa vào góc vuông
        o('Đồng dạng, vì tính ra AB/DE = AC/DF', 'Similar: AB/DE = AC/DF after finding AC', 'AC² = 39² − 15² = 1 296 nên AC = 36 cm, và 15/10 = 36/24.', 'AC² = 39² − 15² = 1 296, so AC = 36 cm and 15/10 = 36/24.', true),
        o('Chưa kết luận được, vì chưa biết AC', 'Cannot tell: AC is not given', 'Đề chưa cho AC, nhưng tam giác ABC vuông và đã biết hai cạnh. Con dùng định lí nào để tìm AC?', 'AC is not given, but triangle ABC is right-angled with two known sides. Which theorem gives AC?')   // lỗi: không dùng Pythagore để tìm cạnh thiếu
      ], 'AC = √(39² − 15²) = √1 296 = 36 (cm). AB/DE = 15/10 và AC/DF = 36/24 đều bằng 3/2. Hai cạnh góc vuông tỉ lệ nên △ABC ∽ △DEF.', 'AC = √(39² − 15²) = √1 296 = 36 cm. AB/DE = 15/10 and AC/DF = 36/24 both equal 3/2. The legs are proportional, so △ABC ∽ △DEF.'),
      // q13 · thông hiểu · góc B = góc HAC ⇒ H↔H, B↔A, A↔C.
      q('q13', 'explain', SR, 'Tam giác ABC vuông tại A có AB < AC, đường cao AH. Cách viết nào đúng?', 'Triangle ABC has a right angle at A, AB < AC and altitude AH. Which statement is right?', [
        o('△HBA ∽ △HCA', '△HBA ∽ △HCA', 'Viết thế này thì góc B bằng góc C, mà AB < AC nên không phải. Con tìm góc nhọn bằng góc B trong △HAC.', 'This makes angle B equal to angle C, but AB < AC, so it fails. Find the acute angle in △HAC that equals B.'),   // lỗi: ghép B với C theo vị trí
        o('△HBA ∽ △HAC', '△HBA ∽ △HAC', 'Góc B và góc HAC cùng cộng với góc C thành 90° nên bằng nhau.', 'Angles B and HAC both add up to 90° with angle C, so they are equal.', true),
        o('△HBA ∽ △AHC', '△HBA ∽ △AHC', 'Góc vuông của hai tam giác nhỏ đều ở H. Hai đỉnh H phải đứng cùng vị trí.', 'Both small triangles have their right angle at H, so the two H’s must be in the same position.'),   // lỗi: đặt sai đỉnh góc vuông
        o('△HBA ∽ △CHA', '△HBA ∽ △CHA', 'Đỉnh đầu tiên bên trái là H, có góc vuông. Đỉnh đầu tiên bên phải có góc vuông không?', 'The first vertex on the left is H, the right angle. Is the first vertex on the right a right angle?')   // lỗi: đặt sai đỉnh góc vuông
      ], 'Hai tam giác vuông tại H. Góc B = 90° − góc C = góc HAC, nên B ứng với A và A ứng với C. Vậy △HBA ∽ △HAC.', 'Both triangles have a right angle at H. Angle B = 90° − angle C = angle HAC, so B matches A and A matches C. Thus △HBA ∽ △HAC.', figAltitude),
      // q14 · vận dụng · AB² = BH · BC = 5 · 20 = 100.
      q('q14', 'compute', SR, 'Tam giác ABC vuông tại A, đường cao AH. Biết BH = 5 cm, HC = 15 cm. Cạnh AB dài bao nhiêu?', 'Triangle ABC has a right angle at A and altitude AH. BH = 5 cm and HC = 15 cm. How long is AB?', [
        o('10 cm', '10 cm', '△HBA ∽ △ABC cho AB² = BH · BC = 5 · 20.', '△HBA ∽ △ABC gives AB² = BH · BC = 5 · 20.', true),
        o('√75 cm', '√75 cm', 'Đây là độ dài đường cao AH, vì AH² = BH · HC. Con tìm hai tam giác đồng dạng có chung góc B.', 'This is the altitude AH, since AH² = BH · HC. Look for two similar triangles sharing angle B.'),   // lỗi: tính AH thay vì AB
        o('100 cm', '100 cm', 'Đây mới là AB². Con làm nốt bước cuối nhé.', 'This is AB². One more step is left.'),   // lỗi: quên khai căn
        o('20 cm', '20 cm', 'Đây là độ dài cạnh huyền BC. Cạnh góc vuông AB phải ngắn hơn cạnh huyền.', 'This is the hypotenuse BC. The leg AB must be shorter than it.')   // lỗi: dừng ở BC
      ], '△HBA và △ABC vuông tại H và A, chung góc B nên đồng dạng. BH/AB = AB/BC, suy ra AB² = 5 · (5 + 15) = 100, AB = 10 cm.', '△HBA and △ABC have right angles at H and A and share angle B, so they are similar. BH/AB = AB/BC, so AB² = 5 · (5 + 15) = 100 and AB = 10 cm.'),
      // q15 · vận dụng · x/(x + 6) = 1,6/4,8 = 1/3 ⇒ x = 3.
      q('q15', 'real-world', SR, 'Giả sử một bạn cao 1,6 m đứng cách chân cột đèn 6 m, đèn ở độ cao 4,8 m. Bóng của bạn trên mặt đất dài bao nhiêu?', 'Suppose a student 1.6 m tall stands 6 m from the foot of a lamp post, and the lamp is 4.8 m high. How long is the student’s shadow on the ground?', [
        o('2 m', '2 m', 'Cách này lấy 1/3 của 6 m. Cạnh đáy của tam giác lớn gồm 6 m và cả chiều dài bóng nữa.', 'This takes 1/3 of 6 m. The base of the big triangle is 6 m plus the shadow itself.'),   // lỗi: 6 · 1,6/4,8
        o('9 m', '9 m', 'Đây là khoảng cách từ chân đèn đến đầu bóng. Đề chỉ hỏi phần bóng của bạn.', 'This is the distance from the post to the tip of the shadow. The question asks for the shadow only.'),   // lỗi: tính cả đoạn 6 + x
        o('2,8 m', '2.8 m', 'Cách này lấy hiệu các độ dài. Hai tam giác vuông đồng dạng thì các cạnh tỉ lệ, con gọi bóng là x rồi lập tỉ số.', 'This uses differences of lengths. Similar right triangles have proportional sides, so call the shadow x and set up a ratio.'),   // lỗi: 6 − (4,8 − 1,6)
        o('3 m', '3 m', 'Bóng x thoả mãn x/(x + 6) = 1,6/4,8 = 1/3, nên 3x = x + 6.', 'The shadow x satisfies x/(x + 6) = 1.6/4.8 = 1/3, so 3x = x + 6.', true)
      ], 'Hai tam giác vuông có chung góc nhọn ở đầu bóng nên đồng dạng. Gọi bóng dài x (m): x/(x + 6) = 1,6/4,8 = 1/3, suy ra 3x = x + 6, x = 3.', 'The two right triangles share the acute angle at the tip of the shadow, so they are similar. With shadow x: x/(x + 6) = 1.6/4.8 = 1/3, so 3x = x + 6 and x = 3 m.', figLamp),
      // q16 · thông hiểu · 100 · 30/8 = 375 cm = 3,75 m.
      q('q16', 'real-world', SR, 'Giả sử một đường dốc cho xe lăn cứ đi ngang 100 cm thì lên cao 8 cm. Muốn lên thềm cao 30 cm với cùng độ dốc thì đường dốc chiếm bao nhiêu mét theo chiều ngang?', 'Suppose a wheelchair ramp rises 8 cm for every 100 cm across. To reach a step 30 cm high at the same slope, how many metres across does the ramp need?', [
        o('1,22 m', '1.22 m', 'Cách này cộng thêm 22 cm vì 30 hơn 8 là 22. Độ dốc như nhau thì hai cạnh góc vuông tỉ lệ.', 'This adds 22 cm because 30 is 22 more than 8. With the same slope, the legs are proportional.'),   // lỗi: 100 + 22 = 122 cm
        o('2,4 m', '2.4 m', 'Số này lấy 8 nhân 30 rồi đổi đơn vị. Con tính xem 30 cm gấp mấy lần 8 cm.', 'This multiplies 8 by 30 and changes the unit. How many times 8 cm is 30 cm?'),   // lỗi: 8 · 30 = 240 cm
        o('3,75 m', '3.75 m', '30 cm gấp 3,75 lần 8 cm, nên đoạn ngang cũng gấp 3,75 lần 100 cm.', '30 cm is 3.75 times 8 cm, so the length across is also 3.75 times 100 cm.', true),
        o('3 m', '3 m', 'Cách này coi mỗi 100 cm lên được 10 cm. Con đọc lại độ dốc trong đề.', 'This takes a rise of 10 cm for every 100 cm. Read the slope in the question again.')   // lỗi: làm tròn 8 thành 10
      ], 'Hai tam giác vuông có cùng góc dốc nên đồng dạng: 8/100 = 30/x. Vậy x = 100 · 30 : 8 = 375 (cm) = 3,75 (m).', 'The two right triangles have the same slope angle, so they are similar: 8/100 = 30/x. So x = 100 · 30 : 8 = 375 cm = 3.75 m.'),
      // q17 · tìm lỗi · (5; 9 huyền) và (10; 18 góc vuông) không đồng dạng.
      q('q17', 'find-error', SR, 'Một tam giác vuông có hai cạnh dài 5 cm và 9 cm. Một tam giác vuông khác có hai cạnh dài 10 cm và 18 cm. Phúc nói hai tam giác chắc chắn đồng dạng. Nhận xét nào đúng?', 'One right triangle has two sides of 5 cm and 9 cm. Another has two sides of 10 cm and 18 cm. Phuc says they must be similar. Which comment is right?', [
        o('Phúc đúng, vì 10/5 = 18/9', 'Phuc is right, since 10/5 = 18/9', 'Tỉ số thì đúng, nhưng các cạnh có cùng vai trò không? Cạnh 9 cm và cạnh 18 cm có thể là cạnh gì?', 'The ratios are right, but do the sides play the same roles? What kind of side could 9 cm and 18 cm be?'),   // lỗi: không xét vai trò của cạnh
        o('Chưa chắc, vì chưa rõ cạnh nào là cạnh huyền', 'Not sure: the hypotenuses are not stated', 'Nếu 9 cm là cạnh huyền mà 18 cm lại là cạnh góc vuông thì hai tam giác không đồng dạng.', 'If 9 cm is a hypotenuse but 18 cm is a leg, the triangles are not similar.', true),
        o('Phúc sai, vì cạnh hơn kém nhau 5 cm và 9 cm', 'Phuc is wrong: the sides differ by 5 cm and 9 cm', 'Đồng dạng xét tỉ số chứ không xét hiệu. Con xem lại vai trò của từng cạnh.', 'Similarity is about ratios, not differences. Look again at the role of each side.'),   // lỗi: tư duy cộng
        o('Phúc đúng, vì cứ có góc vuông là đồng dạng', 'Phuc is right: right triangles are always similar', 'Con vẽ một tam giác vuông cân và một tam giác vuông thật dẹt rồi so các góc nhọn.', 'Draw an isosceles right triangle and a very flat one, then compare their acute angles.')   // lỗi: coi mọi tam giác vuông đồng dạng
      ], 'Nếu 9 cm và 18 cm cùng là cạnh huyền, hoặc cùng là cạnh góc vuông, thì hai tam giác đồng dạng. Nếu 9 cm là cạnh huyền còn 18 cm là cạnh góc vuông thì không. Đề chưa nói rõ nên chưa chắc.', 'If 9 cm and 18 cm are both hypotenuses, or both legs, the triangles are similar. If 9 cm is a hypotenuse and 18 cm is a leg, they are not. Nothing says which, so it is not certain.')
    ] },
    { title: { vi: 'Phần 4 · Hình đồng dạng (Bài 37)', en: 'Part 4 · Similar figures (Lesson 37)' }, items: [
      // q18 · vận dụng · 40 · 1,5² = 90.
      q('q18', 'connect', SR, 'Một nhãn dán hình chữ nhật có diện tích 40 cm². Phóng to nhãn để mỗi cạnh dài gấp 1,5 lần. Diện tích nhãn mới bằng bao nhiêu?', 'A rectangular sticker has an area of 40 cm². It is enlarged so that each side is 1.5 times as long. What is the area of the new sticker?', [
        o('60 cm²', '60 cm²', 'Cách này mới tính một chiều dài ra. Chiều rộng cũng gấp 1,5 lần nữa.', 'This stretches only one direction. The other side is 1.5 times as long too.'),   // lỗi: 40 · 1,5
        o('41,5 cm²', '41.5 cm²', 'Số 1,5 là số lần, không phải số cộng thêm. Con thử với hình chữ nhật 5 cm × 8 cm.', '1.5 is a multiplier, not an amount to add. Try it with a 5 cm × 8 cm rectangle.'),   // lỗi: 40 + 1,5
        o('120 cm²', '120 cm²', 'Con tính lại 1,5². Bình phương là nhân với chính nó, không phải nhân với 2.', 'Work out 1.5² again. Squaring means multiplying by itself, not by 2.'),   // lỗi: 40 · (1,5 · 2)
        o('90 cm²', '90 cm²', 'Dài và rộng cùng gấp 1,5 lần nên diện tích gấp 1,5 · 1,5 = 2,25 lần.', 'Length and width are both 1.5 times as big, so the area is 1.5 · 1.5 = 2.25 times as big.', true)
      ], 'Gọi hai cạnh là a và b, ab = 40. Hình mới có diện tích 1,5a · 1,5b = 2,25 · 40 = 90 (cm²).', 'Let the sides be a and b, with ab = 40. The new area is 1.5a · 1.5b = 2.25 · 40 = 90 cm².'),
      // q19 · nhận biết · hình 1: mọi kích thước gấp 2.
      q('q19', 'explain', SR, 'Trong bốn hình 1, 2, 3, 4, hình nào đồng dạng với hình H?', 'Which of shapes 1, 2, 3 and 4 is similar to shape H?', [
        o('Hình 1', 'Shape 1', 'Chiều rộng, chiều cao và bề dày đều gấp 2 lần hình H.', 'Its width, height and thickness are all twice those of H.', true),
        o('Hình 2', 'Shape 2', 'Hình này chỉ rộng ra, còn chiều cao vẫn như hình H, nên bị bè ngang.', 'This one is only wider; its height is the same as H, so it looks stretched.'),   // lỗi: chỉ phóng một chiều
        o('Hình 3', 'Shape 3', 'Chiều rộng và chiều cao gấp đôi rồi, còn bề dày thì sao?', 'The width and height are doubled, but what about the thickness?'),   // lỗi: quên một kích thước
        o('Hình 4', 'Shape 4', 'Mỗi kích thước ở đây chỉ thêm đúng một đơn vị. Con so tỉ số rộng với rộng, cao với cao.', 'Each measurement here is just one unit more. Compare the ratios of widths and of heights.')   // lỗi: cộng cùng một số
      ], 'Hình 1 là hình H phóng to 2 lần: 2 thành 4, 3 thành 6, 1 thành 2. Các hình khác có kích thước không cùng gấp lên một số lần.', 'Shape 1 is H enlarged 2 times: 2 becomes 4, 3 becomes 6 and 1 becomes 2. In the others, the measurements are not all multiplied by the same number.', figL),
      // q20 · thông hiểu · OA′/OA = (4 + 6)/4 = 2,5.
      q('q20', 'compute', SR, 'Trong hình, △A′B′C′ là hình đồng dạng phối cảnh của △ABC, tâm phối cảnh là O. Mỗi cạnh của △A′B′C′ dài gấp mấy lần cạnh tương ứng của △ABC?', 'In the picture, △A′B′C′ is an enlargement of △ABC with centre O. How many times as long as the matching side of △ABC is each side of △A′B′C′?', [
        o('1,5 lần', '1.5 times', 'Số này là AA′ : OA. Khoảng cách phải tính từ tâm O đến A′.', 'This is AA′ : OA. The distance must go from the centre O to A′.'),   // lỗi: 6/4
        o('2,5 lần', '2.5 times', 'OA′ = 4 + 6 = 10 (cm), và 10 : 4 = 2,5.', 'OA′ = 4 + 6 = 10 cm, and 10 : 4 = 2.5.', true),
        o('0,4 lần', '0.4 times', 'Số nhỏ hơn 1 ứng với thu nhỏ. Trên hình, △A′B′C′ lớn hơn hay nhỏ hơn △ABC?', 'A number below 1 means shrinking. In the picture, is △A′B′C′ larger or smaller than △ABC?'),   // lỗi: 4/10
        o('6 lần', '6 times', 'Số 6 là độ dài đoạn AA′. Con lập tỉ số giữa hai khoảng cách tính từ O.', 'The 6 is the length of AA′. Make a ratio of two distances measured from O.')   // lỗi: lấy AA′ làm tỉ số
      ], 'Tỉ số đồng dạng là OA′/OA = (4 + 6)/4 = 2,5. Vì vậy A′B′ = 2,5 · AB, các cạnh khác cũng thế.', 'The scale factor is OA′/OA = (4 + 6)/4 = 2.5. So A′B′ = 2.5 · AB, and the same holds for the other sides.', figCentre),
      // q21 · tìm lỗi · 30/24 = 5/4, 24/18 = 4/3.
      q('q21', 'real-world', SR, 'Giả sử một bức ảnh có viền khung rộng đều như hình. Hình chữ nhật mép ngoài của khung có đồng dạng với bức ảnh không?', 'Suppose a photo has a frame with an even border, as shown. Is the rectangle around the outside of the frame similar to the photo?', [
        o('Có, vì viền bốn phía rộng như nhau', 'Yes: the border is equally wide all round', 'Viền đều tức là mỗi cạnh cộng thêm cùng một số. Con lập tỉ số hai chiều dài rồi hai chiều rộng.', 'An even border adds the same amount to each side. Compare the ratio of lengths with the ratio of widths.'),   // lỗi: cộng đều là đồng dạng
        o('Có, vì cả hai đều là hình chữ nhật', 'Yes: both are rectangles', 'Góc thì bằng nhau, nhưng cạnh có tỉ lệ không? Có hình chữ nhật dẹt, có hình gần vuông.', 'The angles are equal, but are the sides proportional? Some rectangles are flat, others nearly square.'),   // lỗi: coi mọi hình chữ nhật đồng dạng
        o('Không, vì 30/24 khác 24/18', 'No: 30/24 is not equal to 24/18', 'Mép ngoài dài 24 + 6 = 30 (cm), rộng 18 + 6 = 24 (cm). Hai tỉ số là 5/4 và 4/3.', 'The outside is 24 + 6 = 30 cm by 18 + 6 = 24 cm. The two ratios are 5/4 and 4/3.', true),
        o('Không, vì khung to hơn bức ảnh', 'No: the frame is bigger than the photo', 'To hơn vẫn có thể đồng dạng, như khi phóng to ảnh. Con cần so tỉ số các cạnh.', 'A bigger shape can still be similar, as when you enlarge a photo. Compare the ratios of the sides.')   // lỗi: lẫn đồng dạng với bằng nhau
      ], 'Mép ngoài là hình chữ nhật 30 cm × 24 cm. Ta có 30/24 = 5/4 còn 24/18 = 4/3, hai tỉ số khác nhau nên không đồng dạng.', 'The outside is a 30 cm × 24 cm rectangle. 30/24 = 5/4 but 24/18 = 4/3. The ratios differ, so the rectangles are not similar.', figFrame),
      // q22 · nhận biết · hai hình bằng nhau đồng dạng với tỉ số 1.
      q('q22', 'explain', SR, 'Câu nào đúng về hai hình đồng dạng?', 'Which statement about similar figures is right?', [
        o('Hai hình bằng nhau thì đồng dạng với nhau', 'Two congruent figures are always similar', 'Hai hình bằng nhau có cùng hình dạng, tỉ số đồng dạng là 1.', 'Congruent figures have the same shape, with a scale factor of 1.', true),
        o('Hai hình đồng dạng thì phải bằng nhau', 'Two similar figures must be congruent', 'Con nghĩ đến một bức ảnh và bản phóng to của nó. Hai hình ấy có chồng khít lên nhau không?', 'Think of a photo and its enlargement. Would they fit exactly on top of each other?'),   // lỗi: lẫn đồng dạng với bằng nhau
        o('Xoay một hình đi thì hai hình hết đồng dạng', 'Turning one figure makes them not similar', 'Xoay hình chỉ đổi vị trí. Góc và độ dài các cạnh của hình có đổi không?', 'Turning only changes the position. Do the angles or side lengths change?'),   // lỗi: nghĩ phải đặt cùng chiều
        o('Hai hình có cùng diện tích thì đồng dạng với nhau', 'Two figures with equal areas are always similar', 'Con so hình vuông cạnh 4 cm với hình chữ nhật 2 cm × 8 cm. Chúng có cùng hình dạng không?', 'Compare a square of side 4 cm with a 2 cm × 8 cm rectangle. Do they have the same shape?')   // lỗi: dùng diện tích thay cho hình dạng
      ], 'Hai hình đồng dạng khi có cùng hình dạng, dù to nhỏ khác nhau hay đặt xoay khác nhau. Hai hình bằng nhau là trường hợp tỉ số bằng 1.', 'Figures are similar when they have the same shape, whatever their size or position. Congruent figures are the case with scale factor 1.')
    ] }
  ];

  /* ---------- tự luận: lời giải từng bước kèm điểm từng ý ---------- */
  var written = [
    // tl1 · Pythagore thuận và đảo · BD = 10; 10² + 24² = 26²; S = 24 + 120 = 144
    { id: 'tl1', points: 1.5, review: PY,
      prompt: { vi: '**Bài 1** (1,5 điểm). Giả sử một mảnh vườn có dạng tứ giác ABCD với góc A vuông, AB = 8 m, AD = 6 m, CD = 24 m, BC = 26 m (xem hình).\na) Tính độ dài đường chéo BD.\nb) Chứng minh tam giác BCD vuông. Góc vuông ở đỉnh nào?\nc) Tính diện tích mảnh vườn.',
        en: '**Problem 1** (1.5 points). Suppose a garden is a quadrilateral ABCD with a right angle at A, AB = 8 m, AD = 6 m, CD = 24 m and BC = 26 m (see the picture).\na) Find the length of diagonal BD.\nb) Prove that triangle BCD is right-angled. At which vertex is the right angle?\nc) Find the area of the garden.' },
      solution: { vi: '• a) Tam giác ABD vuông tại A nên theo định lí Pythagore, BD² = AB² + AD² = 8² + 6² = 100 (0,25 điểm)\n• Vậy BD = 10 m (0,25 điểm)\n• b) BD² + CD² = 100 + 576 = 676 và BC² = 26² = 676 (0,25 điểm)\n• BD² + CD² = BC² nên theo định lí Pythagore đảo, tam giác BCD vuông. Góc vuông đối diện cạnh BC, tức là ở đỉnh D (0,25 điểm)\n• c) Diện tích tam giác ABD là 8 · 6 : 2 = 24 (m²), diện tích tam giác BCD là 10 · 24 : 2 = 120 (m²) (0,25 điểm)\n• Diện tích mảnh vườn là 24 + 120 = 144 (m²) (0,25 điểm)\n• Tự chấm: làm đủ ba câu là **Đúng hết**; tính đúng BD nhưng thiếu câu b hoặc câu c, hoặc sai một phép tính, là **Đúng một phần**; chưa tính được BD là **Chưa đúng**.',
        en: '• a) Triangle ABD has a right angle at A, so by the Pythagorean theorem BD² = AB² + AD² = 8² + 6² = 100 (0.25 pts)\n• So BD = 10 m (0.25 pts)\n• b) BD² + CD² = 100 + 576 = 676 and BC² = 26² = 676 (0.25 pts)\n• BD² + CD² = BC², so by the converse of the theorem triangle BCD is right-angled. The right angle is opposite BC, at D (0.25 pts)\n• c) Triangle ABD has area 8 · 6 : 2 = 24 m² and triangle BCD has area 10 · 24 : 2 = 120 m² (0.25 pts)\n• The area of the garden is 24 + 120 = 144 m² (0.25 pts)\n• Mark yourself: all three parts is **All right**; BD right but part b or part c missing, or one slip, is **Partly right**; BD not found is **Not yet right**.' },
      figure: figPlot },
    // tl2 · tam giác vuông đồng dạng · BD = 25; AH = 15 · 20/25 = 12; BH = 20 · 20/25 = 16
    { id: 'tl2', points: 1.5, review: SR,
      prompt: { vi: '**Bài 2** (1,5 điểm). Cho hình chữ nhật ABCD có AB = 20 cm, BC = 15 cm. Kẻ AH vuông góc với BD tại H (xem hình).\na) Chứng minh △AHB ∽ △BCD.\nb) Tính độ dài BD.\nc) Tính độ dài AH và BH.',
        en: '**Problem 2** (1.5 points). Rectangle ABCD has AB = 20 cm and BC = 15 cm. AH is perpendicular to BD at H (see the picture).\na) Prove that △AHB ∽ △BCD.\nb) Find the length BD.\nc) Find the lengths AH and BH.' },
      solution: { vi: '• a) AB ∥ CD nên góc ABH = góc BDC (hai góc so le trong) (0,25 điểm)\n• Tam giác AHB vuông tại H, tam giác BCD vuông tại C, có một cặp góc nhọn bằng nhau. Vậy △AHB ∽ △BCD (0,25 điểm)\n• b) CD = AB = 20 cm. Tam giác BCD vuông tại C nên BD² = BC² + CD² = 15² + 20² = 625, BD = 25 cm (0,25 điểm)\n• c) Từ câu a suy ra AH/BC = HB/CD = AB/BD = 20/25 = 4/5 (0,25 điểm)\n• AH = 15 · 4/5 = 12 (cm) (0,25 điểm)\n• BH = 20 · 4/5 = 16 (cm) (0,25 điểm)\n• Con tính AH từ diện tích tam giác ABD (AH · BD = AB · AD) rồi tính BH bằng định lí Pythagore thì cũng đúng.\n• Tự chấm: chứng minh đủ và tính đúng ba độ dài là **Đúng hết**; chỉ làm được một hoặc hai câu, hoặc ghép nhầm cạnh tương ứng, là **Đúng một phần**; chưa làm được câu nào là **Chưa đúng**.',
        en: '• a) AB ∥ CD, so angle ABH = angle BDC (alternate angles) (0.25 pts)\n• Triangle AHB has a right angle at H and triangle BCD has one at C, and they have a pair of equal acute angles. So △AHB ∽ △BCD (0.25 pts)\n• b) CD = AB = 20 cm. Triangle BCD has a right angle at C, so BD² = BC² + CD² = 15² + 20² = 625 and BD = 25 cm (0.25 pts)\n• c) From part a, AH/BC = HB/CD = AB/BD = 20/25 = 4/5 (0.25 pts)\n• AH = 15 · 4/5 = 12 cm (0.25 pts)\n• BH = 20 · 4/5 = 16 cm (0.25 pts)\n• Finding AH from the area of triangle ABD (AH · BD = AB · AD) and then BH by the Pythagorean theorem is also right.\n• Mark yourself: a full proof and three correct lengths is **All right**; only one or two parts, or wrongly matched sides, is **Partly right**; no part done is **Not yet right**.' },
      figure: figRect }
  ];

  KL.mockExams.register({
    id: 'toan8-t4', course: 'toan8', grade: 8, month: 4, minutes: 45,
    title: { vi: 'Thi thử tháng 4 · Toán 8', en: 'April practice test · Grade 8 maths' },
    scope: { vi: 'Chương IX · Định lí Pythagore, tam giác vuông đồng dạng, hình đồng dạng (Bài 35–37)', en: 'Chapter IX · The Pythagorean theorem, similar right triangles, similar figures (Lessons 35–37)' },
    intro: [{ vi: 'Con làm 22 câu trắc nghiệm trước, rồi làm 2 bài tự luận ra giấy nháp. Nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'Do the 22 multiple-choice questions first, then the 2 written problems on paper. After submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
