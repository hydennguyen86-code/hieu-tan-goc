/* Luyện kĩ năng Toán 9 học kì 1 (chương I đến V): 28 kĩ năng, mỗi kĩ năng 2 câu (de1 thông hiểu, de2 vận dụng), 56 câu, 6 bộ.
 * Tệp THUẦN DỮ LIỆU, cùng khuôn với drills/toan8-hinh-xac-suat.js: mỗi bộ là một trang luyện (js/drills.js), mỗi kĩ năng một nhóm.
 * Phạm vi, thuật ngữ theo SGK Toán 9 tập một (Kết nối tri thức) và 13 bài gốc; câu chữ, số liệu, hình đều tự soạn, không trùng câu trong bài và đề ôn.
 * Dòng "lỗi" cạnh mỗi lựa chọn sai ghi lỗi của học sinh ứng với lựa chọn đó.
 * Hình: khung rộng 400, chữ cỡ 20, vẽ đúng tỉ lệ, chỉ có số, đơn vị và kí hiệu (dùng chung cho vi và en), không ghi đáp số.
 * Kiểm: tests/drills-toan9-hoc-ki-1.test.js (tính lại đáp số và từng phương án sai, đo hình).
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var INK = '#1e293b', SOFT = '#64748b', GRID = '#cbd5e1', BLUE = '#2563eb', RED = '#dc2626', FILL = '#e0f2fe', WATER = '#bae6fd';

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, level, review, pVi, pEn, options, eVi, eEn, figure) {
    var x = { id: id, type: 'mcq', kind: kind, level: level, review: review, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }

  /* ---------- vẽ hình (chuỗi SVG, khung rộng 400) ---------- */
  function f(n) { return (Math.round(n * 10) / 10).toString(); }
  function line(A, B, opt) {
    opt = opt || {};
    return '<line x1="' + f(A[0]) + '" y1="' + f(A[1]) + '" x2="' + f(B[0]) + '" y2="' + f(B[1]) + '" stroke="' + (opt.color || INK) + '" stroke-width="' + (opt.w || 3) + '"' +
      (opt.dash ? ' stroke-dasharray="7 6"' : '') + ' stroke-linecap="round"/>';
  }
  /** Chữ có đường chân tại P. */
  function text(P, s, opt) {
    opt = opt || {};
    return '<text x="' + f(P[0]) + '" y="' + f(P[1]) + '" text-anchor="' + (opt.anchor || 'middle') + '" font-size="20" font-weight="700" fill="' + (opt.color || INK) + '">' + s + '</text>';
  }
  function poly(pts, fill) {
    return '<polygon points="' + pts.map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' ') + '" fill="' + (fill || 'none') + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
  }
  function dot(P, color, r) { return '<circle cx="' + f(P[0]) + '" cy="' + f(P[1]) + '" r="' + (r || 5) + '" fill="' + (color || INK) + '"/>'; }
  function ring(C, r, fill) { return '<circle cx="' + f(C[0]) + '" cy="' + f(C[1]) + '" r="' + f(r) + '" fill="' + (fill || 'none') + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function path(d, fill, color, w) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (color || INK) + '" stroke-width="' + (w || 3) + '" stroke-linejoin="round"/>'; }
  /** Điểm cách C một đoạn r theo hướng t độ, ngược chiều kim đồng hồ từ tia nằm ngang sang phải. */
  function on(C, r, t) { t = t * Math.PI / 180; return [C[0] + r * Math.cos(t), C[1] - r * Math.sin(t)]; }
  /** Cung tròn tâm C từ hướng a tới hướng b (a < b, ngược chiều kim đồng hồ). */
  function arc(C, r, a, b, color, w) {
    var P = on(C, r, a), Q = on(C, r, b);
    return path('M' + f(P[0]) + ' ' + f(P[1]) + ' A' + f(r) + ' ' + f(r) + ' 0 ' + (b - a > 180 ? 1 : 0) + ' 0 ' + f(Q[0]) + ' ' + f(Q[1]), 'none', color, w || 2);
  }
  /** Kí hiệu góc vuông tại V (hai cạnh hướng về P và Q). */
  function right(V, P, Q) {
    function u(T) { var L = Math.hypot(T[0] - V[0], T[1] - V[1]); return [(T[0] - V[0]) / L * 13, (T[1] - V[1]) / L * 13]; }
    var a = u(P), b = u(Q);
    return path('M' + f(V[0] + a[0]) + ' ' + f(V[1] + a[1]) + ' L' + f(V[0] + a[0] + b[0]) + ' ' + f(V[1] + a[1] + b[1]) + ' L' + f(V[0] + b[0]) + ' ' + f(V[1] + b[1]), 'none', INK, 2);
  }
  /** Bảng: ô đầu mỗi hàng rộng w0, các ô còn lại chia đều cho đủ 380. */
  function table(rows, w0) {
    var w = (380 - w0) / (rows[0].length - 1), s = '';
    rows.forEach(function (row, r) {
      row.forEach(function (v, i) {
        var X = i ? 10 + w0 + (i - 1) * w : 10, W = i ? w : w0, Y = 8 + r * 44;
        s += '<rect x="' + f(X) + '" y="' + Y + '" width="' + f(W) + '" height="44" fill="' + (i && r ? '#fff' : FILL) + '" stroke="' + SOFT + '" stroke-width="2"/>' + (v ? text([X + W / 2, Y + 29], v) : '');
      });
    });
    return s;
  }
  function svg(h, body, altVi, altEn) {
    return { svg: '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img">' + body + '</svg>', alt: { vi: altVi, en: altEn } };
  }

  var FIG = {};
  FIG['m9-ls-concept-de1'] = svg(148, table([['x', '0', '1', '2', '3', '4'], ['(1): y', '9', '7', '5', '3', '1'], ['(2): y', '3', '4', '5', '6', '7']], 90),
    'Bảng ba hàng. Hàng x là 0, 1, 2, 3, 4. Hàng y tính từ (1) là 9, 7, 5, 3, 1. Hàng y tính từ (2) là 3, 4, 5, 6, 7.',
    'A three-row table. x is 0, 1, 2, 3, 4. The y values from (1) are 9, 7, 5, 3, 1. The y values from (2) are 3, 4, 5, 6, 7.');
  (function () {
    /* Trục số: 38 đơn vị hình cho 1; phần tô từ −2 sang trái. */
    var u = 38, y = 40, s = line([10, y], [388, y], { w: 2 }) + line([380, y - 6], [388, y], { w: 2 }) + line([380, y + 6], [388, y], { w: 2 }), k;
    for (k = -4; k <= 4; k++) s += line([200 + k * u, y - 7], [200 + k * u, y + 7], { w: 2 }) + text([200 + k * u - (k < 0 ? 5 : 0), y + 32], String(k).replace('-', '−'));
    s += line([10, y], [200 - 2 * u, y], { color: BLUE, w: 7 }) + dot([200 - 2 * u, y], BLUE, 8);
    FIG['m9-in-solve-de1'] = svg(84, s, 'Trục số từ −4 đến 4. Chấm tô đặc nằm ở −2, phần tô đậm kéo dài mãi sang bên trái chấm đó.', 'A number line from −4 to 4. A solid dot is at −2 and the shaded part runs on forever to the left of it.');
  })();
  (function () {
    /* Trục số từ 5 đến 8: 110 đơn vị hình cho 1; vạch cách nhau 0,5. */
    var u = 110, y = 60, s = line([14, y], [386, y], { w: 2 }), k;
    function X(v) { return 35 + (v - 5) * u; }
    for (k = 10; k <= 16; k++) s += line([X(k / 2), y - (k % 2 ? 6 : 11)], [X(k / 2), y + (k % 2 ? 6 : 11)], { w: 2 }) + (k % 2 ? '' : text([X(k / 2), y + 36], String(k / 2)));
    [['M', 5.75], ['N', 6.25], ['P', Math.sqrt(45)], ['Q', 7.25]].forEach(function (p) { s += dot([X(p[1]), y], RED) + text([X(p[1]), y - 18], p[0], { color: RED }); });
    FIG['m9-sr-ops-de1'] = svg(106, s, 'Trục số từ 5 đến 8, mỗi vạch cách nhau nửa đơn vị. M nằm giữa vạch thứ hai và thứ ba, N giữa vạch thứ ba và thứ tư, P giữa vạch thứ tư và thứ năm, Q giữa vạch thứ năm và thứ sáu.',
      'A number line from 5 to 8 with marks every half unit. M is between the second and third marks, N between the third and fourth, P between the fourth and fifth, Q between the fifth and sixth.');
  })();
  FIG['m9-sr-apply-de1'] = svg(160, [0, 1, 2].map(function (i) { return poly([[35 + i * 110, 10], [145 + i * 110, 10], [145 + i * 110, 120], [35 + i * 110, 120]], FILL); }).join('') + text([200, 148], 'S = 147 cm²'),
    'Ba hình vuông bằng nhau xếp thành một hàng, tạo thành hình chữ nhật có diện tích 147 cm².', 'Three equal squares in a row form a rectangle with area 147 cm².');
  (function () {
    /* Lưới 8 × 5 ô, mỗi ô 44: A(1; 1), B(3; 3), C(6; 0), D(7; 1), gốc ở góc dưới bên trái, thêm nửa hàng dưới cho chữ. */
    var u = 44, i, s = '';
    function P(x, y) { return [24 + x * u, 12 + (4 - y) * u]; }
    for (i = 0; i <= 8; i++) s += line(P(i, 4), P(i, -1), { color: GRID, w: 1.5 });
    for (i = -1; i <= 4; i++) s += line(P(0, i), P(8, i), { color: GRID, w: 1.5 });
    var A = P(1, 1), B = P(3, 3), C = P(6, 0), D = P(7, 1);
    s += line(A, B, { color: BLUE, w: 4 }) + line(B, C, { color: BLUE, w: 4 }) + line(C, D, { color: BLUE, w: 4 }) + [A, B, C, D].map(function (T) { return dot(T); }).join('');
    s += text([A[0] - 13, A[1] + 23], 'A') + text([B[0], B[1] - 12], 'B') + text([C[0], C[1] + 26], 'C') + text([D[0] + 14, D[1] - 10], 'D');
    FIG['m9-rs-factor-de2'] = svg(244, s, 'Lưới ô vuông. Từ A đi chéo lên 2 ô tới B, từ B đi chéo xuống 3 ô tới C, từ C đi chéo lên 1 ô tới D.', 'A square grid. From A the path goes diagonally up 2 squares to B, diagonally down 3 squares to C, then diagonally up 1 square to D.');
  })();
  (function () {
    /* Ba hình lập phương cạnh 1, 6, 8: 14 đơn vị hình cho 1 cm; cạnh xiên dài bằng nửa, nghiêng 45°. */
    var u = 14, base = 165, s = '';
    [[1, 40], [6, 100], [8, 236]].forEach(function (c) {
      var a = c[0] * u, d = a * Math.SQRT1_2 / 2, x = c[1], y = base - a;
      s += poly([[x, y], [x + d, y - d], [x + a + d, y - d], [x + a, y]], '#f1f5f9') + poly([[x + a, y], [x + a + d, y - d], [x + a + d, base - d], [x + a, base]], WATER) + poly([[x, y], [x + a, y], [x + a, base], [x, base]], FILL);
      s += text([x + a / 2, base + 26], c[0] + ' cm');
    });
    FIG['m9-cr-def-de2'] = svg(200, s, 'Ba khối lập phương có cạnh 1 cm, 6 cm và 8 cm.', 'Three cubes with edges 1 cm, 6 cm and 8 cm.');
  })();
  (function () {
    /* PQ = 21, PR = 20, QR = 29: 11 đơn vị hình cho 1; góc vuông P ở trên. */
    var u = 11, Q = [40, 190], R = [40 + 29 * u, 190], P = [40 + 441 / 29 * u, 190 - 420 / 29 * u];
    FIG['m9-tr-def-de1'] = svg(224, poly([P, Q, R], FILL) + right(P, Q, R) + text([P[0], P[1] - 10], 'P') + text([Q[0] - 14, 202], 'Q') + text([R[0] + 14, 202], 'R') +
      text([(P[0] + Q[0]) / 2 - 10, (P[1] + Q[1]) / 2 - 6], '21', { anchor: 'end', color: BLUE }) + text([(P[0] + R[0]) / 2 + 10, (P[1] + R[1]) / 2 - 6], '20', { anchor: 'start', color: BLUE }) + text([200, 215], '29', { color: BLUE }),
      'Tam giác PQR vuông tại P, PQ = 21, PR = 20, QR = 29.', 'Triangle PQR with a right angle at P, PQ = 21, PR = 20, QR = 29.');
  })();
  (function () {
    /* AC = 7, góc C = 60°, AB = 7√3: 22 đơn vị hình cho 1 cm. */
    var u = 22, A = [86, 185], C = [86, 185 - 7 * u], B = [86 + 7 * Math.sqrt(3) * u, 185];
    FIG['m9-rt-relations-de1'] = svg(218, poly([A, B, C], FILL) + right(A, B, C) + arc(C, 28, 270, 330) + text([C[0] + 27, C[1] + 48], '60°') + text([A[0] - 12, 200], 'A') + text([B[0] + 14, 194], 'B') + text([C[0] - 4, C[1] - 10], 'C') +
      text([A[0] - 10, 115], '7 cm', { anchor: 'end', color: BLUE }) + text([(A[0] + B[0]) / 2, 210], '?', { color: RED }),
      'Tam giác ABC vuông tại A, góc C bằng 60°, AC = 7 cm, cạnh AB chưa biết.', 'Triangle ABC with a right angle at A, angle C = 60°, AC = 7 cm, AB unknown.');
  })();
  (function () {
    /* AC = 8, góc B = 45°, góc C = 30°: 30 đơn vị hình cho 1 cm. */
    var u = 30, y = 160, B = [36, y], H = [36 + 4 * u, y], A = [H[0], y - 4 * u], C = [H[0] + 4 * Math.sqrt(3) * u, y];
    FIG['m9-rt-relations-de2'] = svg(192, poly([A, B, C], FILL) + line(A, H, { color: BLUE, dash: true }) + right(H, A, C) + arc(B, 28, 0, 45) + arc(C, 40, 150, 180) + text([B[0] + 52, y - 8], '45°') + text([C[0] - 66, y - 7], '30°') +
      text([A[0], A[1] - 10], 'A') + text([B[0] - 14, y + 22], 'B') + text([C[0] + 10, y + 22], 'C') + text([H[0], y + 24], 'H') + text([(A[0] + C[0]) / 2 + 12, y - 2 * u - 12], '8 cm', { anchor: 'start', color: BLUE }) + text([(A[0] + B[0]) / 2 - 12, y - 2 * u - 6], '?', { anchor: 'end', color: RED }),
      'Tam giác ABC có góc B bằng 45°, góc C bằng 30°, AC = 8 cm, đường cao AH, cạnh AB chưa biết.', 'Triangle ABC with angle B = 45°, angle C = 30°, AC = 8 cm, height AH, and AB unknown.');
  })();
  (function () {
    /* AC = 40, góc C = 52°: 3,6 đơn vị hình cho 1 m; dải xanh là sông. */
    var u = 3.6, y = 220, A = [130, y], C = [130 + 40 * u, y], B = [130, y - 40 * Math.tan(52 * Math.PI / 180) * u];
    FIG['m9-rt-apply-de1'] = svg(250, '<rect x="10" y="' + f(B[1]) + '" width="380" height="' + f(y - B[1]) + '" fill="' + WATER + '" stroke="' + SOFT + '" stroke-width="3"/>' + poly([A, B, C], FILL) + right(A, B, C) + arc(C, 28, 128, 180) + text([C[0] - 46, y - 11], '52°') +
      text([A[0] - 14, y + 23], 'A') + text([B[0], B[1] - 10], 'B') + text([C[0] + 10, y + 23], 'C') + text([(A[0] + C[0]) / 2, y + 23], '40 m', { color: BLUE }) + text([A[0] - 12, (A[1] + B[1]) / 2], '?', { anchor: 'end', color: RED }),
      'Con sông có hai bờ song song. A và C ở một bờ, cách nhau 40 m; cây B ở bờ bên kia, AB vuông góc với AC, góc C bằng 52°, AB chưa biết.', 'A river with parallel banks. A and C are 40 m apart on one bank; tree B is on the other bank, AB is perpendicular to AC, angle C = 52°, AB unknown.');
  })();
  (function () {
    /* Lưới 35 đơn vị hình cho 1; không vẽ đường tròn. */
    var u = 35, X = 200, Y = 165, i, s = '';
    function P(x, y) { return [X + x * u, Y - y * u]; }
    for (i = -5; i <= 5; i++) s += line(P(i, 4), P(i, -5), { color: GRID, w: 1.5 });
    for (i = -5; i <= 4; i++) s += line(P(-5, i), P(5, i), { color: GRID, w: 1.5 });
    s += line(P(-5, 0), [388, Y], { w: 2 }) + line([381, Y - 6], [388, Y], { w: 2 }) + line([381, Y + 6], [388, Y], { w: 2 }) + line(P(0, -5), [X, 12], { w: 2 }) + line([X - 6, 19], [X, 12], { w: 2 }) + line([X + 6, 19], [X, 12], { w: 2 });
    s += text([X - 13, Y + 21], 'O') + text([X + u, Y + 23], '1') + text([X - 13, Y - u + 7], '1') + text([385, Y - 12], 'x') + text([X + 17, 23], 'y');
    [['M', 2, 3, 15, -8], ['N', -3, 1, -14, -8], ['P', 0, -4, -16, 7], ['Q', 1, -3, 17, 7]].forEach(function (p) { var T = P(p[1], p[2]); s += dot(T, RED) + text([T[0] + p[3], T[1] + p[4]], p[0], { color: RED }); });
    FIG['m9-ci-position-de1'] = svg(350, s, 'Mặt phẳng toạ độ Oxy có lưới ô vuông và bốn điểm M(2; 3), N(−3; 1), P(0; −4), Q(1; −3). Đường tròn chưa được vẽ.', 'An Oxy coordinate grid with four points M(2, 3), N(−3, 1), P(0, −4), Q(1, −3). The circle is not drawn.');
  })();
  (function () {
    /* AB = 16, AC = 30: 9,5 đơn vị hình cho 1 m. */
    var u = 9.5, A = [78, 190], B = [78, 190 - 16 * u], C = [78 + 30 * u, 190];
    FIG['m9-ci-position-de2'] = svg(224, poly([A, B, C], FILL) + right(A, B, C) + dot(A) + dot(B) + dot(C) + text([64, 208], 'A') + text([78, B[1] - 12], 'B') + text([C[0] + 14, 208], 'C') + text([66, 120], '16 m', { anchor: 'end', color: BLUE }) + text([78 + 15 * u, 215], '30 m', { color: BLUE }),
      'Ba cây ở ba đỉnh của tam giác ABC vuông tại A, AB = 16 m, AC = 30 m.', 'Three trees at the vertices of triangle ABC with a right angle at A, AB = 16 m, AC = 30 m.');
  })();
  (function () {
    /* Bán kính 10, A cách d 6: 14 đơn vị hình cho 1 cm. */
    var O = [200, 155], A = [312, 71], H = [312, 155], A1 = [312, 239], B = [88, 239];
    FIG['m9-ci-symmetry-de2'] = svg(310, ring(O, 140, FILL) + line([30, 155], [384, 155], { color: SOFT, w: 2 }) + line(A, B) + line(A, A1) + line(B, A1, { color: RED }) + right(H, [384, 155], A) + dot(O) + dot(A) + dot(A1) + dot(B) +
      text([194, 144], 'O') + text([328, 66], 'A') + text([330, 258], 'A′') + text([72, 258], 'B') + text([374, 146], 'd') + text([246, 100], '10 cm', { anchor: 'end', color: BLUE }) + text([305, 147], '6 cm', { anchor: 'end', color: BLUE }) + text([200, 264], '?', { color: RED }),
      'Đường tròn tâm O bán kính 10 cm, đường thẳng d đi qua O. A cách d 6 cm, A′ đối xứng với A qua d, B đối xứng với A qua O; dây BA′ chưa biết.', 'Circle with centre O and radius 10 cm; line d passes through O. A is 6 cm from d, A′ is the mirror image of A in d, B is the image of A through O; chord BA′ is unknown.');
  })();
  (function () {
    /* Kim phút dài 66 đơn vị hình; vị trí đầu ở số 12, vị trí sau ở số 5 (quay 150°). */
    var O = [200, 115], s = ring(O, 103, '#fff'), k;
    for (k = 0; k < 12; k++) s += line(on(O, 95, 90 - 30 * k), on(O, 101, 90 - 30 * k), { w: k % 3 ? 2 : 4 });
    [['12', 90], ['3', 0], ['6', 270], ['9', 180]].forEach(function (n) { var T = on(O, 82, n[1]); s += text([T[0], T[1] + 7], n[0]); });
    s += line(O, on(O, 66, 90), { color: SOFT, dash: true }) + arc(O, 66, -60, 90, RED, 4) + line(O, on(O, 66, -60), { color: BLUE, w: 5 }) + dot(O) + text([190, 92], '12 cm', { anchor: 'end', color: BLUE });
    FIG['m9-al-arc-de1'] = svg(230, s, 'Mặt đồng hồ chỉ vẽ kim phút dài 12 cm. Kim quay từ số 12 (nét đứt) tới số 5, đầu kim vạch một cung màu đỏ.', 'A clock face showing only the minute hand, 12 cm long. It turns from the 12 (dashed) to the 5, and its tip draws a red arc.');
  })();
  (function () {
    /* Gạt nước: 4 đơn vị hình cho 1 cm; bán kính 10 và 50, góc 108° (từ 36° đến 144°). */
    var O = [200, 228], a = on(O, 200, 36), b = on(O, 200, 144), c = on(O, 40, 144), d = on(O, 40, 36);
    FIG['m9-al-area-de2'] = svg(258, path('M' + f(a[0]) + ' ' + f(a[1]) + ' A200 200 0 0 0 ' + f(b[0]) + ' ' + f(b[1]) + ' L' + f(c[0]) + ' ' + f(c[1]) + ' A40 40 0 0 1 ' + f(d[0]) + ' ' + f(d[1]) + ' Z', WATER) + line(O, c, { color: SOFT, w: 2 }) + line(O, d, { color: SOFT, w: 2 }) + arc(O, 20, 36, 144) + dot(O) +
      text([200, 178], '108°') + text([310, 174], '40 cm', { anchor: 'start', color: BLUE }) + text([224, 246], '10 cm', { anchor: 'start', color: BLUE }),
      'Vùng kính được gạt là phần tô màu: từ trục quay ra 10 cm thì bắt đầu lưỡi gạt dài 40 cm, thanh gạt quay góc 108°.', 'The wiped glass is shaded: the 40 cm blade starts 10 cm from the pivot, and the arm turns through 108°.');
  })();
  FIG['m9-lc-position-de1'] = svg(104, table([['', 'm', 'n', 'p', 'q'], ['d (cm)', '16', '8', '4', '7']], 100),
    'Bảng khoảng cách d từ tâm O tới bốn đường thẳng: m là 16 cm, n là 8 cm, p là 4 cm, q là 7 cm.', 'A table of the distance d from centre O to four lines: m 16 cm, n 8 cm, p 4 cm, q 7 cm.');
  (function () {
    /* Ống bán kính 17, mặt nước rộng 30: 6,5 đơn vị hình cho 1 cm. */
    var u = 6.5, O = [200, 118], r = 17 * u, y = 118 + 8 * u, h = 15 * u, T = on(O, r, 140);
    FIG['m9-lc-position-de2'] = svg(236, path('M' + f(200 - h) + ' ' + f(y) + ' A' + f(r) + ' ' + f(r) + ' 0 0 0 ' + f(200 + h) + ' ' + f(y) + ' Z', WATER, BLUE) + ring(O, r) + line(O, T, { w: 2 }) + dot(O) + text([216, 118], 'O') + text([174, 72], '17 cm', { anchor: 'start', color: INK }) + text([200, y - 9], '30 cm', { color: BLUE }) +
      line([200, y + 2], [200, 118 + r - 2], { color: RED, w: 2, dash: true }) + text([214, y + 36], '?', { color: RED }),
      'Mặt cắt của ống tròn tâm O, bán kính 17 cm. Mặt nước nằm ngang, thấp hơn O, rộng 30 cm; độ sâu ở chính giữa chưa biết.', 'Cross-section of a round pipe with centre O and radius 17 cm. The level water surface is below O and 30 cm wide; the depth in the middle is unknown.');
  })();
  (function () {
    /* Góc AOB = 140°, bán kính 90, OM = 90 : cos 70°. */
    var O = [105, 120], r = 90, A = on(O, r, 70), B = on(O, r, -70), M = [105 + r / Math.cos(70 * Math.PI / 180), 120];
    FIG['m9-lc-tangent-de1'] = svg(240, ring(O, r, FILL) + line(O, A) + line(O, B) + line(M, on(A, -14, Math.atan2(A[1] - M[1], M[0] - A[0]) * 180 / Math.PI), { color: BLUE }) + line(M, on(B, -14, Math.atan2(B[1] - M[1], M[0] - B[0]) * 180 / Math.PI), { color: BLUE }) + arc(O, 24, -70, 70) + dot(O) + dot(A) + dot(B) + dot(M) +
      text([87, 127], 'O') + text([A[0] + 14, A[1] - 12], 'A') + text([B[0] + 14, B[1] + 26], 'B') + text([M[0] + 16, 127], 'M') + text([158, 127], '140°'),
      'Đường tròn tâm O, hai tiếp tuyến tại A và B cắt nhau tại M, góc AOB bằng 140°.', 'A circle with centre O; the tangents at A and B meet at M; angle AOB = 140°.');
  })();
  (function () {
    /* Bán kính 2, 3, 4: 25 đơn vị hình cho 1 cm. */
    var u = 25, B = [25 + 3 * u, 165], C = [B[0] + 7 * u, 165], x = 38 / 14, A = [B[0] + x * u, 165 - Math.sqrt(25 - x * x) * u];
    FIG['m9-tc-apply-de1'] = svg(272, ring(A, 2 * u, FILL) + ring(B, 3 * u, FILL) + ring(C, 4 * u, FILL) + line(A, B, { color: BLUE }) + line(B, C, { color: BLUE }) + line(C, A, { color: BLUE }) + line(A, [A[0] - 2 * u, A[1]], { color: SOFT, w: 2 }) + line(B, [B[0] - 3 * u, B[1]], { color: SOFT, w: 2 }) + line(C, [C[0] + 4 * u, C[1]], { color: SOFT, w: 2 }) + dot(A) + dot(B) + dot(C) +
      text([A[0] - 2 * u - 9, A[1] + 7], '2 cm', { anchor: 'end' }) + text([B[0] - 37, B[1] + 24], '3 cm') + text([C[0] + 48, C[1] + 24], '4 cm'),
      'Ba đường tròn bán kính 2 cm, 3 cm, 4 cm, cứ hai đường tròn thì tiếp xúc ngoài nhau. Ba tâm được nối thành một tam giác.', 'Three circles with radii 2 cm, 3 cm and 4 cm; every two of them touch externally. The three centres are joined to form a triangle.');
  })();
  (function () {
    /* Khung bán kính 30, tâm đĩa cách O 22: 3,6 đơn vị hình cho 1 cm. */
    var u = 3.6, O = [200, 122], P = on(O, 22 * u, 25), T = on(O, 30 * u, 205);
    FIG['m9-tc-apply-de2'] = svg(244, ring(O, 30 * u, FILL) + ring(P, 8 * u, '#fff') + line(O, P, { color: BLUE }) + line(O, T, { color: SOFT }) + dot(O) + dot(P) + text([206, 145], 'O') + text([204, 86], '22 cm', { color: BLUE }) + text([140, 132], '30 cm'),
      'Khung tròn tâm O bán kính 30 cm; đĩa nhỏ nằm trong khung và chạm khung, tâm đĩa cách O 22 cm.', 'A round frame with centre O and radius 30 cm; a small disc inside touches the frame, and its centre is 22 cm from O.');
  })();

  var GOAL = { vi: 'Mỗi kĩ năng có 2 câu, một câu kiểm tra con hiểu ý chính, một câu dùng ý đó vào tình huống mới.', en: 'Two questions per skill: one checks the main idea, one uses it in a new situation.' };
  var LS = 'm9-linear-systems', RE = 'm9-reducible-eq', IN = 'm9-inequalities', SR = 'm9-square-roots', SM = 'm9-sqrt-mul-div', RS = 'm9-radical-simplify', CR = 'm9-cube-roots',
    TR = 'm9-trig-ratios', RT = 'm9-right-triangle', CI = 'm9-circle-intro', AL = 'm9-arc-length', LC = 'm9-line-circle', TC = 'm9-two-circles';
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }

  KL.toan9HocKi1Drills = [
    { id: 'toan9-he-phuong-trinh-bat-phuong-trinh', title: { vi: 'Toán 9 kì 1 · Hệ phương trình và bất phương trình', en: 'Maths 9 term 1 · Systems, equations and inequalities' }, goal: GOAL,
      reviews: [LS, RE, IN],
      levels: [
        lv('m9-ls-concept', 'Hiểu nghiệm của hệ hai phương trình', 'What a solution of a system is'),
        lv('m9-ls-solve', 'Giải hệ bằng cách thế hoặc cộng', 'Solving by substitution or elimination'),
        lv('m9-ls-apply', 'Lập hệ phương trình từ tình huống thật', 'Setting up a system from a real situation'),
        lv('m9-re-product', 'Giải phương trình tích', 'Solving product equations'),
        lv('m9-re-fraction', 'Giải phương trình chứa ẩn ở mẫu', 'Equations with the unknown in a denominator'),
        lv('m9-in-props', 'Dùng tính chất của bất đẳng thức', 'Using the properties of inequalities'),
        lv('m9-in-solve', 'Giải bất phương trình bậc nhất một ẩn', 'Solving linear inequalities')],
      questions: [
        q('m9-ls-concept-de1', 'connect', 'm9-ls-concept', LS,
          'Hệ gồm (1) 2x + y = 9 và (2) x − y = −3. Bảng ghi giá trị y tính từ mỗi phương trình khi x thay đổi. Nghiệm của hệ là cặp (x; y) nào?',
          'A system has (1) 2x + y = 9 and (2) x − y = −3. The table gives y from each equation as x changes. Which pair (x, y) is the solution of the system?',
          [
            o('(5; 2)', '(5, 2)', 'Cặp này viết ngược thứ tự. Con để x đứng trước, y đứng sau, rồi thay lại vào hai phương trình.', 'This pair is in the wrong order. Write x first and y second, then substitute into both equations.'), // lỗi: đổi chỗ x và y
            o('(2; 5)', '(2, 5)', 'Ở cột x = 2, cả hai phương trình cùng cho y = 5, nên cặp này đúng với cả hai.', 'In the column x = 2, both equations give y = 5, so this pair fits both of them.', true),
            o('(3; 6)', '(3, 6)', 'Cặp này lấy y ở hàng (2). Ở cột đó, hàng (1) lại cho một số khác. Con tìm cột mà hai hàng giống nhau.', 'This pair uses y from row (2), but row (1) gives a different number in that column. Find a column where the two rows agree.'), // lỗi: chỉ thoả mãn phương trình (2)
            o('(4; 1)', '(4, 1)', 'Cặp này lấy y ở hàng (1), nhưng chưa khớp với hàng (2). Con tìm cột mà hai hàng giống nhau.', 'This pair uses y from row (1), but it does not match row (2). Find a column where the two rows agree.') // lỗi: chỉ thoả mãn phương trình (1)
          ],
          'Nghiệm của hệ phải đúng với cả hai phương trình. Thử lại: 2 · 2 + 5 = 9 và 2 − 5 = −3.',
          'A solution of a system must fit both equations. Check: 2 · 2 + 5 = 9 and 2 − 5 = −3.', FIG['m9-ls-concept-de1']),
        q('m9-ls-concept-de2', 'find-error', 'm9-ls-concept', LS,
          'Khoa thay cặp (1; 2) vào x + 2y = 5 thấy đúng. Khoa kết luận (1; 2) là nghiệm của hệ gồm x + 2y = 5 và 3x + 6y = 12. Nhận xét nào đúng?',
          'Khoa puts (1, 2) into x + 2y = 5 and it works. He says (1, 2) is a solution of the system x + 2y = 5 and 3x + 6y = 12. Which comment is right?',
          [
            o('Khoa đúng, thử một phương trình là đủ', 'Khoa is right; one equation is enough', 'Con thay x = 1, y = 2 vào phương trình thứ hai xem vế trái có bằng 12 không.', 'Put x = 1, y = 2 into the second equation and see whether the left side is 12.'), // lỗi: chỉ thử một phương trình
            o('Khoa sai, nghiệm của hệ phải là (2; 1)', 'Khoa is wrong; the solution is (2, 1)', 'Cặp (2; 1) đúng với phương trình thứ hai. Con thử tiếp cặp đó với x + 2y = 5.', 'The pair (2, 1) fits the second equation. Now test it in x + 2y = 5.'), // lỗi: chỉ thử phương trình kia
            o('Khoa sai, hệ này có vô số nghiệm', 'Khoa is wrong; there are infinitely many', 'Vế trái gấp 3 lần nhau. Muốn hai đường trùng nhau thì vế phải cũng phải gấp 3, con kiểm tra 5 và 12.', 'The left sides are in the ratio 3. For the same line, the right sides must be too; check 5 and 12.'), // lỗi: không so vế phải
            o('Khoa sai, hệ này không có nghiệm nào', 'Khoa is wrong; there is no solution', 'Nhân phương trình đầu với 3 được 3x + 6y = 15. Cùng một tổng không thể vừa bằng 15 vừa bằng 12.', 'Three times the first equation is 3x + 6y = 15. The same sum cannot be both 15 and 12.', true)
          ],
          'Nghiệm của hệ phải đúng với cả hai phương trình. Ở đây hai đường thẳng song song nên không có điểm chung.',
          'A solution of a system must fit both equations. Here the two lines are parallel, so they share no point.'),
        q('m9-ls-solve-de1', 'compute', 'm9-ls-solve', LS,
          'Giải hệ phương trình 5x + 2y = 4 và 3x − y = 9. Nghiệm (x; y) của hệ là cặp số nào?',
          'Solve the system 5x + 2y = 4 and 3x − y = 9. Which pair (x, y) is the solution?',
          [
            o('(2; −3)', '(2, −3)', 'Rút y = 3x − 9 rồi thế vào phương trình đầu, được 11x = 22, nên x = 2 và y = −3.', 'From y = 3x − 9, substituting gives 11x = 22, so x = 2 and y = −3.', true),
            o('(2; 3)', '(2, 3)', 'Giá trị x hợp lí, còn y thì chưa. Con thay x vào 3x − y = 9 và để ý dấu của y.', 'The value of x is fine, but y is not. Put x into 3x − y = 9 and watch the sign of y.'), // lỗi: sai dấu y khi thế ngược
            o('(−3; 2)', '(−3, 2)', 'Hai số bị đổi chỗ cho nhau. Con xem lại số nào là x, số nào là y.', 'The two numbers have swapped places. Check which one is x and which one is y.'), // lỗi: đổi chỗ x, y
            o('(14; −33)', '(14, −33)', 'Cặp này xuất hiện khi rút nhầm y = 9 − 3x. Từ −y = 9 − 3x, con phải đổi dấu cả hai vế.', 'This pair comes from writing y = 9 − 3x. From −y = 9 − 3x you must change the sign of both sides.') // lỗi: rút y sai dấu
          ],
          'Thử lại cặp (2; −3): 5 · 2 + 2 · (−3) = 4 và 3 · 2 − (−3) = 9, đúng cả hai.',
          'Check (2, −3): 5 · 2 + 2 · (−3) = 4 and 3 · 2 − (−3) = 9, so both equations hold.'),
        q('m9-ls-solve-de2', 'what-if', 'm9-ls-solve', LS,
          'Hệ ax + 2y = 4 và 3x + by = 5 bị nhoè mất hai hệ số a, b. Biết hệ có nghiệm (2; −1). Hai hệ số đó là bao nhiêu?',
          'In the system ax + 2y = 4 and 3x + by = 5, the coefficients a and b are smudged. The solution is (2, −1). What are the two coefficients?',
          [
            o('a = 1, b = −1', 'a = 1, b = −1', 'Hai số này ứng với y = 1. Con thay đúng y = −1, để số âm trong ngoặc.', 'These two numbers match y = 1. Substitute y = −1 and keep the negative number in brackets.'), // lỗi: bỏ dấu trừ của y
            o('a = 0, b = 4', 'a = 0, b = 4', 'Hai số này ứng với x = −1, y = 2. Trong cặp nghiệm, số đứng trước là x.', 'These two numbers match x = −1, y = 2. In a solution pair the first number is x.'), // lỗi: đổi chỗ x, y
            o('a = 3, b = 1', 'a = 3, b = 1', 'Thay x = 2, y = −1 được 2a − 2 = 4 và 6 − b = 5, nên a = 3, b = 1.', 'With x = 2, y = −1 we get 2a − 2 = 4 and 6 − b = 5, so a = 3, b = 1.', true),
            o('a = 3, b = −1', 'a = 3, b = −1', 'Hệ số a ổn rồi. Con giải lại 6 − b = 5 và để ý dấu trừ trước b.', 'The value of a is fine. Solve 6 − b = 5 again and watch the minus sign before b.') // lỗi: sai dấu ở bước cuối
          ],
          'Nghiệm làm cả hai phương trình đúng, nên con thay x, y vào rồi giải từng phương trình ẩn a, ẩn b.',
          'The solution fits both equations, so substitute x and y, then solve for a and b one at a time.'),
        q('m9-ls-apply-de1', 'connect', 'm9-ls-apply', LS,
          'Một số có hai chữ số, tổng hai chữ số bằng 12. Đổi chỗ hai chữ số thì được số mới nhỏ hơn số cũ 36 đơn vị. Gọi x là chữ số hàng chục, y là chữ số hàng đơn vị của số cũ. Hệ nào đúng?',
          'The digits of a two-digit number add up to 12. Swapping the digits gives a new number that is 36 less than the old one. Let x be the tens digit and y the units digit of the old number. Which system is right?',
          [
            o('x + y = 12 và xy − yx = 36', 'x + y = 12 and xy − yx = 36', 'Viết xy trong phép tính nghĩa là x nhân y. Chữ số hàng chục x đáng giá 10x, con viết lại số cũ theo cách đó.', 'In algebra xy means x times y. The tens digit x is worth 10x; rewrite the old number that way.'), // lỗi: ghép chữ số thành tích
            o('x + y = 12 và (10x + y) − (10y + x) = 36', 'x + y = 12 and (10x + y) − (10y + x) = 36', 'Số cũ là 10x + y, số mới là 10y + x, và số cũ lớn hơn 36 đơn vị.', 'The old number is 10x + y, the new one is 10y + x, and the old one is 36 greater.', true),
            o('x + y = 12 và (10y + x) − (10x + y) = 36', 'x + y = 12 and (10y + x) − (10x + y) = 36', 'Hệ này nói số mới lớn hơn số cũ. Con đọc lại xem số nào nhỏ hơn.', 'This system says the new number is greater than the old one. Check which one is smaller.'), // lỗi: trừ ngược
            o('x + y = 36 và (10x + y) − (10y + x) = 12', 'x + y = 36 and (10x + y) − (10y + x) = 12', 'Hai số 12 và 36 bị đặt nhầm chỗ. Hai chữ số cộng lại nhiều nhất chỉ được 18.', 'The numbers 12 and 36 are in the wrong places. Two digits add up to 18 at most.') // lỗi: lẫn hai dữ kiện
          ],
          'Phương trình sau thu gọn thành 9x − 9y = 36, tức x − y = 4. Giải hệ được x = 8, y = 4. Thử lại: 84 − 48 = 36.',
          'The second equation simplifies to 9x − 9y = 36, so x − y = 4. The solution is x = 8, y = 4. Check: 84 − 48 = 36.'),
        q('m9-ls-apply-de2', 'real-world', 'm9-ls-apply', LS,
          'Giả sử phòng thí nghiệm có nước muối 5% và nước muối 20%. Cần trộn hai loại để được 600 g nước muối 10%. Phải lấy bao nhiêu gam nước muối 5%?',
          'Suppose a lab has 5% and 20% salt water. The two are mixed to make 600 g of 10% salt water. How many grams of the 5% salt water are needed?',
          [
            o('200 g', '200 g', 'Đây là khối lượng của loại kia. Con xem lại ẩn nào chỉ nước muối 5%.', 'This is the mass of the other kind. Check which unknown stands for the 5% salt water.'), // lỗi: trả lời nhầm ẩn
            o('300 g', '300 g', 'Trộn hai phần bằng nhau thì được nước muối 12,5%, mặn hơn đề yêu cầu. Con lập thêm phương trình về lượng muối.', 'Equal amounts give 12.5% salt water, saltier than required. Write another equation for the salt.'), // lỗi: chia đôi
            o('480 g', '480 g', 'Cách này chia 600 g theo tỉ lệ 20 : 5. Trộn như vậy thì chỉ được 8% muối. Con lập phương trình về lượng muối.', 'This splits 600 g in the ratio 20 : 5, which gives only 8% salt. Write an equation for the salt.'), // lỗi: chia theo tỉ lệ nồng độ
            o('400 g', '400 g', 'Từ x + y = 600 và 0,05x + 0,2y = 60 tìm được x = 400, y = 200.', 'From x + y = 600 and 0.05x + 0.2y = 60 we get x = 400, y = 200.', true)
          ],
          'Gọi x, y (gam) là khối lượng nước muối 5% và 20%. Một phương trình về tổng khối lượng, một phương trình về lượng muối. Thử lại: 20 g + 40 g = 60 g muối, đúng 10% của 600 g.',
          'Let x and y (grams) be the masses of 5% and 20% salt water. One equation is for the total mass, one for the salt. Check: 20 g + 40 g = 60 g of salt, which is 10% of 600 g.'),
        q('m9-re-product-de1', 'connect', 'm9-re-product', RE,
          'Phương trình nào có đúng hai nghiệm là 0 và −7?',
          'Which equation has exactly two roots, 0 and −7?',
          [
            o('2x(x − 7) = 0', '2x(x − 7) = 0', 'Thừa số x − 7 bằng 0 khi x = 7. Con để ý dấu khi giải từng thừa số.', 'The factor x − 7 is 0 when x = 7. Watch the sign when you solve each factor.'), // lỗi: đọc nghiệm ngược dấu
            o('(x + 7)² = 0', '(x + 7)² = 0', 'Con thay x = 0 vào thì được 49, không phải 0. Phương trình này còn thiếu một thừa số.', 'Put x = 0 and you get 49, not 0. This equation is missing a factor.'), // lỗi: bỏ sót nghiệm 0
            o('2x(x + 7) = 0', '2x(x + 7) = 0', '2x = 0 cho x = 0, còn x + 7 = 0 cho x = −7.', '2x = 0 gives x = 0, and x + 7 = 0 gives x = −7.', true),
            o('x(x + 7) = 7', 'x(x + 7) = 7', 'Vế phải là 7 nên không cho từng thừa số bằng 0 được. Con thay x = 0 vào để kiểm tra.', 'The right side is 7, so you cannot set each factor equal to 0. Put x = 0 to check.') // lỗi: quên vế phải phải bằng 0
          ],
          'Tích bằng 0 khi có một thừa số bằng 0. Số 2 khác 0 nên không cho thêm nghiệm nào.',
          'A product is 0 when one of its factors is 0. The number 2 is not 0, so it adds no root.'),
        q('m9-re-product-de2', 'compute', 'm9-re-product', RE,
          'Phương trình (x − 4)(2x + 1) = (x − 4)(x − 5) có những nghiệm nào?',
          'What are the roots of the equation (x − 4)(2x + 1) = (x − 4)(x − 5)?',
          [
            o('x = 4 hoặc x = −6', 'x = 4 or x = −6', 'Chuyển vế rồi đặt nhân tử chung được (x − 4)(x + 6) = 0.', 'Move everything to one side and factor: (x − 4)(x + 6) = 0.', true),
            o('Chỉ có x = −6', 'Only x = −6', 'Chia hai vế cho x − 4 làm mất một nghiệm, vì x − 4 có thể bằng 0. Con chuyển vế rồi đặt nhân tử chung.', 'Dividing by x − 4 loses a root, because x − 4 can be 0. Move everything to one side and factor.'), // lỗi: chia hai vế cho x − 4
            o('Chỉ có x = 4', 'Only x = 4', 'Khi trừ cả ngoặc (x − 5), số 5 phải đổi dấu. Con tính lại 2x + 1 − (x − 5).', 'When you subtract the whole bracket (x − 5), the 5 changes sign. Work out 2x + 1 − (x − 5) again.'), // lỗi: không đổi dấu khi bỏ ngoặc
            o('x = −4 hoặc x = 6', 'x = −4 or x = 6', 'Hai nghiệm bị ngược dấu. Con giải lại từng thừa số rồi thay vào phương trình ban đầu.', 'Both roots have the wrong sign. Solve each factor again and put the numbers into the first equation.') // lỗi: ngược dấu cả hai
          ],
          'Ta có (x − 4)[(2x + 1) − (x − 5)] = 0, tức (x − 4)(x + 6) = 0. Thử x = −6: vế trái (−10) · (−11) = 110, vế phải (−10) · (−11) = 110.',
          'We get (x − 4)[(2x + 1) − (x − 5)] = 0, so (x − 4)(x + 6) = 0. Check x = −6: left (−10) · (−11) = 110, right (−10) · (−11) = 110.'),
        q('m9-re-fraction-de1', 'compute', 'm9-re-fraction', RE,
          'Điều kiện xác định của phương trình 5/(x² − 3x) = 2/(x + 1) là gì?',
          'For which x are both sides of 5/(x² − 3x) = 2/(x + 1) defined?',
          [
            o('x ≠ 3 và x ≠ −1', 'x ≠ 3 and x ≠ −1', 'Con viết x² − 3x = x(x − 3). Mẫu này bằng 0 tại hai số, điều kiện vừa chọn mới loại một số.', 'Write x² − 3x = x(x − 3). This denominator is 0 at two numbers, and only one is ruled out here.'), // lỗi: quên thừa số x
            o('x ≠ 0, x ≠ 3 và x ≠ −1', 'x ≠ 0, x ≠ 3 and x ≠ −1', 'x(x − 3) khác 0 khi x ≠ 0 và x ≠ 3, còn x + 1 khác 0 khi x ≠ −1.', 'x(x − 3) is not 0 when x ≠ 0 and x ≠ 3, and x + 1 is not 0 when x ≠ −1.', true),
            o('x ≠ 0, x ≠ −3 và x ≠ 1', 'x ≠ 0, x ≠ −3 and x ≠ 1', 'Dấu của hai số bị ngược. Con thay từng số vào mẫu xem mẫu có bằng 0 không.', 'Two of the signs are reversed. Put each number into the denominators and see whether they become 0.'), // lỗi: ngược dấu
            o('x ≠ 0 và x ≠ 3', 'x ≠ 0 and x ≠ 3', 'Điều kiện này mới xét mẫu ở vế trái. Vế phải cũng có mẫu chứa x.', 'This only looks at the left denominator. The right side has x in its denominator too.') // lỗi: bỏ sót mẫu vế phải
          ],
          'Mọi mẫu đều phải khác 0. Mẫu nào là đa thức bậc hai thì con phân tích thành nhân tử trước.',
          'Every denominator must be different from 0. Factor a quadratic denominator first.'),
        q('m9-re-fraction-de2', 'real-world', 'm9-re-fraction', RE,
          'Giả sử Nam đã ném 20 quả bóng, vào rổ 8 quả, tỉ lệ 40%. Nam ném thêm x quả nữa và quả nào cũng vào. Phải ném thêm bao nhiêu quả thì tỉ lệ vào rổ vừa đúng 60%?',
          'Suppose Nam has thrown 20 balls and scored 8, a rate of 40%. He throws x more and scores every time. How many more throws make his rate exactly 60%?',
          [
            o('4 quả', '4 throws', 'Thêm 4 quả thì Nam đã ném 24 quả, không còn là 20. Mẫu số cũng phải tăng theo x.', 'With 4 more throws the total is 24, no longer 20. The denominator must grow with x too.'), // lỗi: giữ nguyên mẫu 20
            o('5 quả', '5 throws', 'Thử lại 13/25 thì chưa tới 60%. Khi khử mẫu, con nhân 3 với cả ngoặc 20 + x.', 'Check: 13/25 is below 60%. When clearing the denominators, multiply 3 by the whole bracket 20 + x.'), // lỗi: 5(8 + x) = 60 + x
            o('20 quả', '20 throws', 'Lấy 60 trừ 40 thì được hiệu của hai tỉ lệ, không phải số quả bóng. Con lập phân số số quả vào trên số quả đã ném.', 'Taking 40 from 60 gives the difference of two rates, not a number of balls. Write the fraction of scores over throws.'), // lỗi: trừ hai tỉ lệ
            o('10 quả', '10 throws', '(8 + x)/(20 + x) = 3/5 cho 40 + 5x = 60 + 3x, nên x = 10.', '(8 + x)/(20 + x) = 3/5 gives 40 + 5x = 60 + 3x, so x = 10.', true)
          ],
          'Với x nguyên dương thì mẫu 20 + x luôn khác 0. Thử lại: 18 quả vào trong 30 quả đã ném, 18/30 = 60%.',
          'For a positive whole x, the denominator 20 + x is never 0. Check: 18 scores out of 30 throws, and 18/30 = 60%.'),
        q('m9-in-props-de1', 'connect', 'm9-in-props', IN,
          'Biết −6a + 5 ≥ −6b + 5. Kết luận nào về a và b chắc chắn đúng?',
          'We know that −6a + 5 ≥ −6b + 5. Which statement about a and b is certainly true?',
          [
            o('a ≥ b', 'a ≥ b', 'Bớt 5 thì giữ chiều. Nhưng bước tiếp theo chia hai vế cho −6, con xem chiều có phải đổi không.', 'Subtracting 5 keeps the sign. The next step divides both sides by −6; check whether the sign must flip.'), // lỗi: không đổi chiều
            o('a < b', 'a < b', 'Chiều thì hợp lí, nhưng còn trường hợp hai vế bằng nhau. Con thử a = b xem đề có đúng không.', 'The direction is fine, but both sides may be equal. Try a = b and see whether the given statement holds.'), // lỗi: bỏ mất dấu bằng
            o('a ≤ b', 'a ≤ b', 'Bớt 5 ở hai vế được −6a ≥ −6b. Chia cho −6 thì đổi chiều.', 'Subtract 5 from both sides to get −6a ≥ −6b. Dividing by −6 flips the sign.', true),
            o('a > b', 'a > b', 'Con thử a = 2, b = 1: −7 ≥ −1 là sai. Xem lại phép chia cho số âm.', 'Try a = 2, b = 1: −7 ≥ −1 is false. Look again at dividing by a negative number.') // lỗi: không đổi chiều và bỏ dấu bằng
          ],
          'Cộng, trừ thì giữ chiều. Nhân hay chia hai vế với số âm thì đổi chiều, còn dấu bằng vẫn giữ.',
          'Adding or subtracting keeps the sign. Multiplying or dividing by a negative number flips it, and the equals part stays.'),
        q('m9-in-props-de2', 'find-error', 'm9-in-props', IN,
          'Gói A nặng hơn gói B. Gói C cũng nặng hơn gói B. Quân nói: “Theo tính chất bắc cầu thì A nặng hơn C.” Nhận xét nào đúng?',
          'Parcel A is heavier than parcel B. Parcel C is also heavier than B. Quan says, “By the transitive property, A is heavier than C.” Which comment is right?',
          [
            o('Chưa chắc, mới biết A và C cùng nặng hơn B', 'Not certain: A and C are only both above B', 'Lấy B = 1 kg, A = 2 kg thì C có thể là 3 kg hoặc 1,5 kg. Cả hai đều hợp với đề.', 'With B = 1 kg and A = 2 kg, C could be 3 kg or 1.5 kg. Both fit the facts.', true),
            o('Đúng, vì cả hai so sánh đều có gói B', 'Right, since both comparisons use parcel B', 'Muốn bắc cầu thì B phải đứng giữa, nặng hơn gói này và nhẹ hơn gói kia. Con thử cho C thật nặng.', 'For the transitive property, B must be in the middle: heavier than one and lighter than the other. Try a very heavy C.'), // lỗi: bắc cầu sai chiều
            o('Sai, vì chắc chắn C nặng hơn A', 'Wrong, since C is certainly heavier than A', 'Đề cũng không cho biết điều này. Con thử B = 1 kg, C = 2 kg, A = 5 kg.', 'The facts do not say this either. Try B = 1 kg, C = 2 kg, A = 5 kg.'), // lỗi: kết luận ngược cũng không có căn cứ
            o('Sai, vì hai gói A và C phải nặng bằng nhau', 'Wrong, since A and C must weigh the same', 'Cùng nặng hơn B chưa có nghĩa là bằng nhau. Con cho A và C hai số khác nhau, đều lớn hơn B.', 'Both being heavier than B does not make them equal. Give A and C two different values above B.') // lỗi: coi cùng lớn hơn là bằng nhau
          ],
          'Tính chất bắc cầu cần a > b và b > c thì mới suy ra a > c. Ở đây chỉ có a > b và c > b.',
          'The transitive property needs a > b and b > c to give a > c. Here we only have a > b and c > b.'),
        q('m9-in-solve-de1', 'connect', 'm9-in-solve', IN,
          'Phần tô đậm trên trục số, kể cả chấm tô đặc, biểu diễn các nghiệm của bất phương trình nào?',
          'The shaded part of the number line, including the solid dot, shows the solutions of which inequality?',
          [
            o('3x ≥ −6', '3x ≥ −6', 'Con thử x = 0: 0 ≥ −6 đúng, nhưng số 0 lại không nằm trong phần tô. Phần tô ở phía nào của chấm?', 'Try x = 0: 0 ≥ −6 is true, but 0 is not in the shaded part. Which side of the dot is shaded?'), // lỗi: sai phía
            o('−3x ≥ 6', '−3x ≥ 6', 'Chia cho −3 và đổi chiều được x ≤ −2, đúng phần tô bên trái, lấy cả −2.', 'Dividing by −3 and flipping gives x ≤ −2: the part to the left, with −2 included.', true),
            o('−3x > 6', '−3x > 6', 'Phía thì khớp, nhưng thay x = −2 được 6 > 6, không đúng. Chấm trên hình tô đặc hay để rỗng?', 'The side matches, but x = −2 gives 6 > 6, which is false. Is the dot solid or hollow?'), // lỗi: chấm đặc mà dùng dấu >
            o('3x ≤ 6', '3x ≤ 6', 'Con thử x = 1: 3 ≤ 6 đúng, nhưng số 1 không nằm trong phần tô. Con đọc lại dấu của số ở chấm.', 'Try x = 1: 3 ≤ 6 is true, but 1 is not shaded. Read the sign of the number at the dot again.') // lỗi: đọc −2 thành 2
          ],
          'Hình cho biết x ≤ −2. Giải từng bất phương trình rồi so cả số ở mép, phía tô và loại chấm.',
          'The picture shows x ≤ −2. Solve each inequality, then compare the end number, the shaded side and the kind of dot.', FIG['m9-in-solve-de1']),
        q('m9-in-solve-de2', 'real-world', 'm9-in-solve', IN,
          'Bốn lần kiểm tra, Hoa được 7; 8,5; 7,5; 8 điểm. Điểm năm lần tính như nhau. Muốn điểm trung bình của cả năm lần từ 8 trở lên thì lần thứ năm Hoa cần ít nhất bao nhiêu điểm?',
          'In four tests Hoa scored 7, 8.5, 7.5 and 8. All five tests count equally. To have an average of at least 8 over five tests, what is the lowest score Hoa needs in the fifth test?',
          [
            o('9 điểm', '9 points', 'Bốn lần đầu được 31 điểm. Từ (31 + x)/5 ≥ 8 suy ra x ≥ 9.', 'The first four add up to 31. From (31 + x)/5 ≥ 8 we get x ≥ 9.', true),
            o('8 điểm', '8 points', 'Bốn lần đầu trung bình mới 7,75, nên thêm đúng 8 thì vẫn chưa kéo lên tới 8. Con tính tổng điểm cần có.', 'The first four average only 7.75, so adding exactly 8 does not lift it to 8. Find the total needed.'), // lỗi: lấy luôn mức trung bình
            o('8,25 điểm', '8.25 points', 'Cách này coi trung bình bốn lần chỉ như một lần. Con lấy tổng của cả bốn điểm rồi chia cho 5.', 'This treats the average of four tests as one test. Use the total of all four scores and divide by 5.'), // lỗi: (7,75 + x)/2 ≥ 8
            o('10 điểm', '10 points', 'Được 10 thì đủ, nhưng đề hỏi mức thấp nhất. Con giải bất phương trình để tìm số nhỏ nhất.', 'A score of 10 is enough, but the question asks for the lowest one. Solve the inequality to find it.') // lỗi: đủ nhưng không phải ít nhất
          ],
          'Tổng năm lần phải từ 5 · 8 = 40 điểm. Bốn lần đầu có 7 + 8,5 + 7,5 + 8 = 31 điểm, nên lần thứ năm cần x ≥ 40 − 31 = 9.',
          'The five scores must add up to at least 5 · 8 = 40. The first four give 7 + 8.5 + 7.5 + 8 = 31, so the fifth needs x ≥ 40 − 31 = 9.')
      ] },

    { id: 'toan9-can-bac-hai', title: { vi: 'Toán 9 kì 1 · Căn bậc hai, khai căn tích và thương', en: 'Maths 9 term 1 · Square roots, products and quotients' }, goal: GOAL,
      reviews: [SR, SM],
      levels: [
        lv('m9-sr-def', 'Hiểu căn bậc hai và điều kiện xác định', 'Square roots and when they are defined'),
        lv('m9-sr-ops', 'Ước lượng căn, dùng √(A²) = |A|', 'Estimating roots, using √(A²) = |A|'),
        lv('m9-sr-apply', 'Dùng căn bậc hai trong thực tế', 'Square roots in real life'),
        lv('m9-sm-product', 'Khai căn một tích', 'Square root of a product'),
        lv('m9-sm-quotient', 'Khai căn một thương', 'Square root of a quotient')],
      questions: [
        q('m9-sr-def-de1', 'connect', 'm9-sr-def', SR,
          'Cách viết nào đúng?',
          'Which statement is correct?',
          [
            o('√0,49 = ±0,7', '√0.49 = ±0.7', 'Số 0,49 có hai căn bậc hai, nhưng kí hiệu √ chỉ một số thôi. Con nhớ lại đó là số nào.', 'The number 0.49 has two square roots, but the sign √ means only one of them. Recall which one.'), // lỗi: √a = ±
            o('√(−0,49) = −0,7', '√(−0.49) = −0.7', 'Con bình phương −0,7 thì được số dương. Không số nào bình phương lên ra số âm.', 'Square −0.7 and you get a positive number. No number has a negative square.'), // lỗi: lấy căn số âm
            o('√4,9 = 0,7', '√4.9 = 0.7', 'Con tính 0,7 · 0,7 rồi xem dấu phẩy nằm ở đâu, có ra 4,9 không.', 'Work out 0.7 · 0.7 and see where the decimal point goes. Is it 4.9?'), // lỗi: đặt sai dấu phẩy
            o('√0,49 = 0,7', '√0.49 = 0.7', '0,7 không âm và 0,7² = 0,49.', '0.7 is not negative, and 0.7² = 0.49.', true)
          ],
          'Căn bậc hai số học của a là số không âm có bình phương bằng a. Căn còn lại của 0,49 viết là −√0,49.',
          'The arithmetic square root of a is the non-negative number whose square is a. The other root of 0.49 is written −√0.49.'),
        q('m9-sr-def-de2', 'compute', 'm9-sr-def', SR,
          'Có bao nhiêu số tự nhiên x để căn thức √(15 − 4x) xác định?',
          'For how many natural numbers x (counting 0) is √(15 − 4x) defined?',
          [
            o('3 số', '3 numbers', 'Con liệt kê lại từ số tự nhiên nhỏ nhất. Số 0 cũng là số tự nhiên và cũng thoả mãn.', 'List them again from the smallest natural number. Here 0 counts, and it works too.'), // lỗi: bỏ sót số 0
            o('4 số', '4 numbers', '15 − 4x ≥ 0 khi x ≤ 3,75. Các số tự nhiên là 0, 1, 2, 3.', '15 − 4x ≥ 0 when x ≤ 3.75. The natural numbers are 0, 1, 2, 3.', true),
            o('5 số', '5 numbers', 'Cách này lấy cả x = 4. Con thay x = 4 vào, dưới dấu căn là 15 − 16.', 'This includes x = 4. Put x = 4 in: under the root you get 15 − 16.'), // lỗi: làm tròn 3,75 lên 4
            o('Vô số', 'Infinitely many', 'Khi x càng lớn thì 15 − 4x càng nhỏ rồi thành số âm. Con xem lại chiều của bất phương trình.', 'As x grows, 15 − 4x shrinks and becomes negative. Check the direction of your inequality.') // lỗi: không đổi chiều, ra x ≥ 3,75
          ],
          'Căn thức √A xác định khi A ≥ 0. Giải bất phương trình xong, con mới đếm số tự nhiên trong miền nghiệm.',
          'The root √A is defined when A ≥ 0. Solve the inequality first, then count the natural numbers in it.'),
        q('m9-sr-ops-de1', 'connect', 'm9-sr-ops', SR,
          'Trên trục số, mỗi vạch cách nhau 0,5. Trong bốn điểm M, N, P, Q có một điểm biểu diễn số √45. Đó là điểm nào?',
          'On the number line, the marks are 0.5 apart. One of the four points M, N, P, Q shows √45. Which point is it?',
          [
            o('Điểm M', 'Point M', 'Điểm này bên trái số 6, mà 6² = 36 còn nhỏ hơn 45. Con tìm hai số chính phương kẹp 45.', 'This point is left of 6, but 6² = 36 is still below 45. Find the two perfect squares around 45.'), // lỗi: ước lượng thiếu
            o('Điểm N', 'Point N', 'Điểm này nằm giữa 6 và 6,5. Con tính 6,5² rồi so với 45.', 'This point is between 6 and 6.5. Work out 6.5² and compare it with 45.'), // lỗi: đúng khoảng 6–7 nhưng không so tiếp với 6,5
            o('Điểm P', 'Point P', '6,5² = 42,25 và 7² = 49, nên √45 nằm giữa 6,5 và 7.', '6.5² = 42.25 and 7² = 49, so √45 lies between 6.5 and 7.', true),
            o('Điểm Q', 'Point Q', 'Điểm này bên phải số 7, mà 7² = 49 đã lớn hơn 45 rồi.', 'This point is right of 7, but 7² = 49 is already more than 45.') // lỗi: ước lượng thừa
          ],
          'Vì 36 < 45 < 49 nên √45 nằm giữa 6 và 7. So thêm với 6,5² thì biết nó ở nửa bên phải.',
          'Since 36 < 45 < 49, √45 is between 6 and 7. Comparing with 6.5² shows it is in the right half.', FIG['m9-sr-ops-de1']),
        q('m9-sr-ops-de2', 'compute', 'm9-sr-ops', SR,
          'Biết 2 < x < 7. Rút gọn √((x − 2)²) + √((x − 7)²) thì được gì?',
          'Given 2 < x < 7, simplify √((x − 2)²) + √((x − 7)²). What do you get?',
          [
            o('5', '5', 'x − 2 dương nên giữ nguyên, x − 7 âm nên đổi dấu: x − 2 + 7 − x = 5.', 'x − 2 is positive, so keep it; x − 7 is negative, so change its sign: x − 2 + 7 − x = 5.', true),
            o('2x − 9', '2x − 9', 'Kết quả này bỏ cả hai dấu | | mà không xét dấu. Con thử x = 3 xem x − 7 âm hay dương.', 'This drops both | | signs without checking. Try x = 3: is x − 7 negative or positive?'), // lỗi: √(A²) = A cho cả hai
            o('9 − 2x', '9 − 2x', 'Kết quả này đổi dấu cả hai biểu thức. Với x lớn hơn 2 thì x − 2 có cần đổi dấu không?', 'This changes the sign of both expressions. When x is above 2, does x − 2 need a change of sign?'), // lỗi: đổi dấu cả hai
            o('−5', '−5', 'Tổng của hai căn bậc hai số học không thể âm. Con xét lại dấu của từng biểu thức.', 'The sum of two arithmetic square roots cannot be negative. Check the sign of each expression again.') // lỗi: đổi dấu nhầm chỗ
          ],
          'Ta có √(A²) = |A|. Trên trục số, |x − 2| + |x − 7| là tổng khoảng cách từ x đến 2 và đến 7, x nằm giữa nên tổng đúng bằng 5.',
          'We use √(A²) = |A|. On the number line, |x − 2| + |x − 7| is the distance from x to 2 plus the distance to 7; x is between them, so the sum is 5.'),
        q('m9-sr-apply-de1', 'real-world', 'm9-sr-apply', SR,
          'Ba miếng dán hình vuông bằng nhau xếp sát thành một hàng, tạo thành hình chữ nhật có diện tích 147 cm². Chu vi của hình chữ nhật là bao nhiêu?',
          'Three equal square stickers are placed side by side to make a rectangle with area 147 cm². What is the perimeter of the rectangle?',
          [
            o('84 cm', '84 cm', 'Cách này cộng chu vi của ba hình vuông. Các cạnh nằm bên trong không thuộc chu vi hình chữ nhật.', 'This adds the perimeters of the three squares. The inside edges are not part of the rectangle’s perimeter.'), // lỗi: tính cả cạnh chung
            o('28 cm', '28 cm', 'Đây mới là chu vi của một miếng dán. Hình chữ nhật dài bằng ba cạnh hình vuông.', 'This is the perimeter of one sticker. The rectangle is as long as three sides of a square.'), // lỗi: dừng ở một hình vuông
            o('≈ 48 cm', '≈ 48 cm', 'Cách này coi cả hình chữ nhật là một hình vuông cạnh √147. Con tìm diện tích một miếng dán trước.', 'This treats the whole rectangle as a square of side √147. First find the area of one sticker.'), // lỗi: 4√147
            o('56 cm', '56 cm', 'Mỗi miếng có diện tích 49 cm² nên cạnh 7 cm. Hình chữ nhật dài 21 cm, rộng 7 cm.', 'Each sticker is 49 cm², so its side is 7 cm. The rectangle is 21 cm by 7 cm.', true)
          ],
          'Một miếng dán có diện tích 147 : 3 = 49 cm², cạnh là √49 = 7 cm. Chu vi hình chữ nhật là 2 · (21 + 7) = 56 cm.',
          'One sticker has area 147 ÷ 3 = 49 cm² and side √49 = 7 cm. The perimeter of the rectangle is 2 · (21 + 7) = 56 cm.', FIG['m9-sr-apply-de1']),
        q('m9-sr-apply-de2', 'real-world', 'm9-sr-apply', SR,
          'Một quả lắc treo ở đầu sợi dây dài l mét. Giả sử mỗi lần đung đưa qua lại hết khoảng 2√l giây. Muốn mỗi lần hết 3 giây thì dây dài khoảng bao nhiêu mét?',
          'A pendulum hangs on a string l metres long. Suppose one full swing takes about 2√l seconds. For a swing of 3 seconds, about how long should the string be?',
          [
            o('1,5 m', '1.5 m', 'Đây mới là giá trị của √l. Muốn có l thì con còn phải bình phương số đó.', 'This is only the value of √l. To get l you still have to square it.'), // lỗi: dừng ở √l
            o('2,25 m', '2.25 m', '2√l = 3 nên √l = 1,5 và l = 1,5² = 2,25.', '2√l = 3, so √l = 1.5 and l = 1.5² = 2.25.', true),
            o('3 m', '3 m', 'Bình phương một số là nhân số đó với chính nó, không phải gấp đôi. Con tính lại 1,5².', 'Squaring a number means multiplying it by itself, not doubling it. Work out 1.5² again.'), // lỗi: 1,5 · 2
            o('9 m', '9 m', 'Thử lại, dây dài 9 m thì mỗi lần hết 6 giây. Con chia cho 2 trước rồi mới bình phương.', 'Check: with 9 m each swing takes 6 seconds. Divide by 2 first, then square.') // lỗi: bình phương ngay 3
          ],
          'Tìm √l trước, rồi bình phương để có l. Thử lại: 2 · √2,25 = 2 · 1,5 = 3 giây.',
          'Find √l first, then square it to get l. Check: 2 · √2.25 = 2 · 1.5 = 3 seconds.'),
        q('m9-sm-product-de1', 'compute', 'm9-sm-product', SM,
          'Không dùng máy tính, √1,6 · √90 bằng bao nhiêu?',
          'Without a calculator, what is √1.6 · √90?',
          [
            o('144', '144', 'Đây là tích 1,6 · 90 nằm dưới dấu căn. Con còn phải lấy căn bậc hai của số này.', 'This is the product 1.6 · 90 under the root. You still have to take its square root.'), // lỗi: quên khai căn
            o('72', '72', 'Lấy căn bậc hai không phải là chia đôi. Con tìm số nhân với chính nó thì ra 144.', 'Taking a square root is not halving. Find the number that gives 144 when multiplied by itself.'), // lỗi: chia đôi 144
            o('12', '12', '√1,6 · √90 = √(1,6 · 90) = √144 = 12.', '√1.6 · √90 = √(1.6 · 90) = √144 = 12.', true),
            o('≈ 9,6', '≈ 9.6', 'Cách này cộng 1,6 với 90 dưới dấu căn. Hai căn đang nhân với nhau thì hai số dưới căn cũng nhân.', 'This adds 1.6 and 90 under the root. The two roots are multiplied, so multiply the numbers under them.') // lỗi: √(A + B)
          ],
          'Từng căn không gọn thì gộp lại: √A · √B = √(A · B) với A ≥ 0, B ≥ 0.',
          'When the separate roots are not neat, join them: √A · √B = √(A · B) for A ≥ 0, B ≥ 0.'),
        q('m9-sm-product-de2', 'compute', 'm9-sm-product', SM,
          'Với x < 3, rút gọn √(49(x − 3)²) thì được biểu thức nào?',
          'For x < 3, which expression is √(49(x − 3)²) equal to?',
          [
            o('21 − 7x', '21 − 7x', '√49 · √((x − 3)²) = 7|x − 3|. Vì x − 3 âm nên bằng 7(3 − x).', '√49 · √((x − 3)²) = 7|x − 3|. Since x − 3 is negative, this is 7(3 − x).', true),
            o('7x − 21', '7x − 21', 'Con thử x = 0 thì biểu thức này bằng −21, mà căn bậc hai số học không âm. Xem lại dấu của x − 3.', 'Try x = 0: this gives −21, but an arithmetic square root is not negative. Check the sign of x − 3.'), // lỗi: quên |A|
            o('147 − 49x', '147 − 49x', 'Dấu đã hợp lí, nhưng số 49 cũng nằm dưới dấu căn. Con khai căn cả thừa số đó.', 'The sign is fine, but 49 is under the root too. Take the root of that factor as well.'), // lỗi: không khai căn 49
            o('7x + 21', '7x + 21', 'Con thử x = 0 thì √(49 · 9) = 21, khớp, nhưng x = 1 thì không khớp nữa. Bỏ dấu | | phải đổi dấu cả hai số hạng.', 'At x = 0 it matches √(49 · 9) = 21, but at x = 1 it does not. Removing | | must change the sign of both terms.') // lỗi: chỉ đổi dấu một số hạng
          ],
          'Tách căn của tích trước, rồi dùng √(A²) = |A| và xét dấu. Thử x = 1: √(49 · 4) = 14 và 21 − 7 = 14.',
          'Split the root of the product, then use √(A²) = |A| and check the sign. Try x = 1: √(49 · 4) = 14 and 21 − 7 = 14.'),
        q('m9-sm-quotient-de1', 'compute', 'm9-sm-quotient', SM,
          'Với a > 0, rút gọn √(50a³) : √(2a) thì được biểu thức nào?',
          'For a > 0, which expression is √(50a³) ÷ √(2a) equal to?',
          [
            o('25a²', '25a²', 'Đây là thương nằm dưới dấu căn. Con còn phải khai căn cả 25 và a².', 'This is the quotient under the root. You still have to take the root of both 25 and a².'), // lỗi: quên khai căn
            o('5a²', '5a²', 'Số 25 đã khai căn, còn a² thì chưa. Với a > 0, √(a²) bằng bao nhiêu?', 'The root of 25 is taken, but not the root of a². For a > 0, what is √(a²)?'), // lỗi: quên khai căn a²
            o('25a', '25a', 'Phần chữ đã khai căn, còn số 25 thì chưa. Con tìm số có bình phương bằng 25.', 'The root of the letter part is taken, but not the root of 25. Find the number whose square is 25.'), // lỗi: quên khai căn 25
            o('5a', '5a', '√(50a³ : 2a) = √(25a²) = 5|a|, mà a > 0 nên bằng 5a.', '√(50a³ ÷ 2a) = √(25a²) = 5|a|, and a > 0, so it is 5a.', true)
          ],
          'Gộp hai căn thành căn của một thương: √A : √B = √(A : B) với A ≥ 0, B > 0. Điều kiện a > 0 giúp số chia 2a dương và |a| = a.',
          'Join the two roots into the root of a quotient: √A ÷ √B = √(A ÷ B) for A ≥ 0, B > 0. The condition a > 0 makes 2a positive and |a| = a.'),
        q('m9-sm-quotient-de2', 'real-world', 'm9-sm-quotient', SM,
          'Giả sử ở chỗ biển sâu h mét, sóng thần chạy với tốc độ khoảng √(10h) m/s. Tốc độ ở chỗ sâu 4 000 m gấp bao nhiêu lần tốc độ ở chỗ sâu 40 m?',
          'Suppose a tsunami moves at about √(10h) m/s where the sea is h metres deep. How many times as fast is it at a depth of 4,000 m as at a depth of 40 m?',
          [
            o('100 lần', '100 times', 'Độ sâu gấp 100 lần, còn tốc độ là căn của độ sâu nhân 10. Con đưa tỉ số độ sâu vào dưới dấu căn.', 'The depth is 100 times as great, but the speed is a square root. Put the ratio of the depths under a root.'), // lỗi: quên căn
            o('50 lần', '50 times', 'Cách này chia đôi tỉ số 100. Lấy căn bậc hai của 100 thì khác với chia đôi.', 'This halves the ratio 100. Taking the square root of 100 is not the same as halving it.'), // lỗi: khai căn thành chia đôi
            o('10 lần', '10 times', '√(10 · 4 000) : √(10 · 40) = √(4 000 : 40) = √100 = 10.', '√(10 · 4,000) ÷ √(10 · 40) = √(4,000 ÷ 40) = √100 = 10.', true),
            o('20 lần', '20 times', 'Số 20 là tốc độ ở chỗ sâu 40 m, tính bằng m/s. Đề hỏi tỉ số của hai tốc độ.', 'The number 20 is the speed at a depth of 40 m, in m/s. The question asks for the ratio of the speeds.') // lỗi: lấy √(10 · 40)
          ],
          'Chia hai căn thì gộp thành căn của một thương, thừa số 10 mất đi. Thử lại: 200 m/s và 20 m/s.',
          'Dividing two roots gives the root of a quotient, and the factor 10 cancels. Check: 200 m/s and 20 m/s.')
      ] },

    { id: 'toan9-bien-doi-can-can-bac-ba', title: { vi: 'Toán 9 kì 1 · Biến đổi căn thức và căn bậc ba', en: 'Maths 9 term 1 · Simplifying roots and cube roots' }, goal: GOAL,
      reviews: [RS, CR],
      levels: [
        lv('m9-rs-factor', 'Đưa thừa số ra ngoài, vào trong dấu căn', 'Moving factors in and out of roots'),
        lv('m9-rs-rationalize', 'Trục căn thức ở mẫu', 'Rationalising denominators'),
        lv('m9-cr-def', 'Tính căn bậc ba và dùng vào thể tích', 'Cube roots and volume'),
        lv('m9-cr-expr', 'Căn thức bậc ba: điều kiện và giá trị', 'Cube-root expressions: domain and value')],
      questions: [
        q('m9-rs-factor-de1', 'connect', 'm9-rs-factor', RS,
          'Không dùng máy tính, con hãy tìm số lớn nhất trong bốn số dưới đây.',
          'Without a calculator, find the greatest of the four numbers below.',
          [
            o('5√3', '5√3', 'Số ngoài căn lớn chưa đủ, còn phải xem số trong căn. Con đưa hết vào trong: 5√3 = √75.', 'A bigger number outside is not enough; the number inside matters too. Move it in: 5√3 = √75.'), // lỗi: so 5 với 4 mà không để ý phần trong căn
            o('4√5', '4√5', '4√5 = √80, còn ba số kia là √75, √76, √72.', '4√5 = √80, while the other three are √75, √76 and √72.', true),
            o('2√19', '2√19', 'Số 19 trong căn lớn nhất nhưng thừa số bên ngoài lại nhỏ. Con đưa 2 vào trong căn, nhớ bình phương.', 'The 19 inside is the largest, but the factor outside is small. Move the 2 inside, and remember to square it.'), // lỗi: chỉ nhìn số trong căn
            o('6√2', '6√2', 'Số 6 bên ngoài lớn nhất nhưng số trong căn lại nhỏ. Con đưa 6 vào trong căn rồi so lại.', 'The 6 outside is the largest, but the number inside is small. Move the 6 inside and compare again.') // lỗi: chỉ nhìn số ngoài căn
          ],
          'Đưa thừa số dương vào trong dấu căn thì bình phương thừa số đó. Sau đó chỉ cần so các số 75, 80, 76, 72.',
          'When you move a positive factor inside a root, square it. Then just compare 75, 80, 76 and 72.'),
        q('m9-rs-factor-de2', 'real-world', 'm9-rs-factor', RS,
          'Trên lưới ô vuông cạnh 1 cm, một chú kiến bò theo đường gấp khúc ABCD. Quãng đường kiến bò dài bao nhiêu?',
          'On a grid of 1 cm squares, an ant walks along the path ABCD. How long is its walk?',
          [
            o('√28 cm', '√28 cm', 'Cách này cộng 8, 18 và 2 dưới dấu căn. Con đưa thừa số ra ngoài từng căn rồi mới cộng.', 'This adds 8, 18 and 2 under the root. Take the factors out of each root first, then add.'), // lỗi: √a + √b = √(a + b)
            o('6 cm', '6 cm', 'Đường chéo của một ô dài hơn cạnh ô. Con dùng định lí Pythagore tính đường chéo của ô cạnh 1 cm.', 'The diagonal of a square is longer than its side. Use the Pythagorean theorem for a 1 cm square.'), // lỗi: coi đường chéo ô dài 1 cm
            o('6√2 cm', '6√2 cm', 'Ba đoạn dài 2√2, 3√2 và √2 cm, cộng lại được 6√2 cm.', 'The three parts are 2√2, 3√2 and √2 cm, which add up to 6√2 cm.', true),
            o('6√6 cm', '6√6 cm', 'Số ngoài căn đã cộng ổn, còn số trong căn thì giữ nguyên, không cộng.', 'The numbers outside are added correctly, but the number inside the root stays the same.') // lỗi: cộng cả phần trong căn
          ],
          'AB = √(2² + 2²) = √8 = 2√2, BC = √18 = 3√2, CD = √2. Ba căn đồng dạng nên chỉ cộng các số 2, 3 và 1.',
          'AB = √(2² + 2²) = √8 = 2√2, BC = √18 = 3√2, CD = √2. These are like radicals, so just add 2, 3 and 1.', FIG['m9-rs-factor-de2']),
        q('m9-rs-rationalize-de1', 'compute', 'm9-rs-rationalize', RS,
          'Trục căn thức ở mẫu của 15/(2√5) thì được kết quả nào?',
          'Rationalise the denominator of 15/(2√5). What is the result?',
          [
            o('3√5/2', '3√5/2', 'Nhân cả tử và mẫu với √5 được 15√5/10, rút gọn còn 3√5/2.', 'Multiply top and bottom by √5 to get 15√5/10, which simplifies to 3√5/2.', true),
            o('3√5', '3√5', 'Thừa số 2 ở mẫu bị bỏ quên. Mẫu mới là 2 · 5, con rút gọn lại với số đó.', 'The factor 2 in the denominator is missing. The new denominator is 2 · 5; simplify with that.'), // lỗi: bỏ thừa số 2 ở mẫu
            o('15√5/2', '15√5/2', 'Khi nhân mẫu với √5, tích √5 · √5 là 5 chứ không mất đi. Con viết đủ mẫu mới.', 'When the denominator is multiplied by √5, √5 · √5 is 5 and does not vanish. Write the full new denominator.'), // lỗi: mẫu √5 · √5 biến mất
            o('3/2', '3/2', 'Số 5 nằm dưới dấu căn nên không rút gọn thẳng với 15 được. Con nhân tử và mẫu với √5 trước.', 'The 5 is under a root, so it does not cancel directly with 15. Multiply top and bottom by √5 first.') // lỗi: rút gọn 15 với √5
          ],
          'Muốn mẫu hết căn, con nhân cả tử và mẫu với √5. Giá trị phân số không đổi, đều xấp xỉ 3,35.',
          'To clear the root, multiply both top and bottom by √5. The value stays the same, about 3.35.'),
        q('m9-rs-rationalize-de2', 'find-error', 'm9-rs-rationalize', RS,
          'Vy trục căn thức ở mẫu như sau: 4/(√5 + 1) = 4(√5 + 1)/(5 − 1) = √5 + 1. Vy sai ở đâu?',
          'Vy rationalises like this: 4/(√5 + 1) = 4(√5 + 1)/(5 − 1) = √5 + 1. What is wrong?',
          [
            o('Vy tính sai số 5 − 1 ở mẫu', 'She got 5 − 1 in the denominator wrong', '(√5 + 1)(√5 − 1) đúng là 5 − 1. Con xem tử số có được nhân với cùng biểu thức đó không.', '(√5 + 1)(√5 − 1) is indeed 5 − 1. See whether the numerator was multiplied by the same expression.'), // lỗi: nghi bước đúng
            o('Vy rút gọn 4 với 4 là không được', 'She may not cancel the 4 with the 4', 'Tử là 4 nhân với cả ngoặc nên rút gọn 4 được. Con xem lại bước trước đó.', 'The numerator is 4 times the whole bracket, so cancelling is fine. Look at the step before.'), // lỗi: nghi bước rút gọn đúng
            o('Vy không sai, vì mẫu đã hết căn', 'Nothing is wrong; the root is gone', 'Con thử bằng số: 4/(√5 + 1) khoảng 1,24, còn √5 + 1 khoảng 3,24. Hai số có bằng nhau không?', 'Test with numbers: 4/(√5 + 1) is about 1.24, but √5 + 1 is about 3.24. Are they equal?'), // lỗi: chỉ nhìn hình thức
            o('Vy nhân tử và mẫu với hai số khác nhau', 'She used different factors on top and below', 'Mẫu được nhân với √5 − 1 mới ra 5 − 1, còn tử lại nhân với √5 + 1.', 'The denominator was multiplied by √5 − 1 to give 5 − 1, but the numerator by √5 + 1.', true)
          ],
          'Tử và mẫu phải nhân với cùng một biểu thức liên hợp √5 − 1: 4(√5 − 1)/(5 − 1) = √5 − 1.',
          'Top and bottom must be multiplied by the same conjugate √5 − 1: 4(√5 − 1)/(5 − 1) = √5 − 1.'),
        q('m9-cr-def-de1', 'compute', 'm9-cr-def', CR,
          'Căn bậc ba của −27/64 là số nào?',
          'What is the cube root of −27/64?',
          [
            o('3/4', '3/4', 'Con lập phương số này thì được số dương. Căn bậc ba giữ dấu của số ban đầu.', 'Cube this number and you get a positive one. A cube root keeps the sign of the original number.'), // lỗi: bỏ dấu trừ
            o('−3/8', '−3/8', 'Tử đã ổn, còn mẫu lại lấy căn bậc hai của 64. Con tìm số có lập phương bằng 64.', 'The numerator is fine, but 8 is the square root of 64. Find the number whose cube is 64.'), // lỗi: lấy căn bậc hai ở mẫu
            o('−3/4', '−3/4', '(−3/4)³ = −27/64.', '(−3/4)³ = −27/64.', true),
            o('Không có', 'None', 'Số âm không có căn bậc hai, nhưng tích của ba số âm vẫn là số âm. Con thử với lập phương.', 'A negative number has no square root, but the product of three negatives is negative. Think about cubes.') // lỗi: lẫn với căn bậc hai
          ],
          'Mỗi số thực có đúng một căn bậc ba, cùng dấu với số đó. Ở đây 3³ = 27 và 4³ = 64.',
          'Every real number has exactly one cube root, with the same sign. Here 3³ = 27 and 4³ = 64.'),
        q('m9-cr-def-de2', 'real-world', 'm9-cr-def', CR,
          'Bé Na có ba khối đất nặn hình lập phương cạnh 1 cm, 6 cm và 8 cm. Na nhào hết lại rồi nặn thành một khối lập phương, không bớt chút đất nào. Khối mới có cạnh dài bao nhiêu?',
          'Na has three clay cubes with edges 1 cm, 6 cm and 8 cm. She kneads them together into one cube, using all the clay. How long is the edge of the new cube?',
          [
            o('9 cm', '9 cm', 'Thể tích đất là 1 + 216 + 512 = 729 cm³, mà 9³ = 729.', 'The clay has volume 1 + 216 + 512 = 729 cm³, and 9³ = 729.', true),
            o('15 cm', '15 cm', 'Cách này cộng ba cạnh. Khối cạnh 15 cm cần tới 3 375 cm³ đất. Con cộng thể tích, đừng cộng cạnh.', 'This adds the three edges. A 15 cm cube needs 3,375 cm³ of clay. Add the volumes, not the edges.'), // lỗi: cộng cạnh
            o('5 cm', '5 cm', 'Đây là trung bình cộng của ba cạnh, còn nhỏ hơn cả cạnh khối lớn nhất. Con tính tổng thể tích trước.', 'This is the mean of the three edges, smaller even than the biggest cube. Find the total volume first.'), // lỗi: trung bình cộng
            o('243 cm', '243 cm', 'Cách này chia tổng thể tích cho 3. Căn bậc ba là tìm số nhân với chính nó ba lần thì ra thể tích.', 'This divides the total volume by 3. A cube root is the number used three times as a factor to give the volume.') // lỗi: ∛a = a : 3
          ],
          'Nặn lại thì thể tích không đổi. Con cộng ba thể tích rồi lấy căn bậc ba của tổng.',
          'Reshaping keeps the volume the same. Add the three volumes, then take the cube root of the total.', FIG['m9-cr-def-de2']),
        q('m9-cr-expr-de1', 'compute', 'm9-cr-expr', CR,
          'Giá trị của căn thức ∛(x² − 1) tại x = −3 là bao nhiêu?',
          'What is the value of ∛(x² − 1) when x = −3?',
          [
            o('−2', '−2', 'Căn bậc ba giữ dấu của số dưới căn, không giữ dấu của x. Con tính x² − 1 xem âm hay dương.', 'A cube root keeps the sign of the number under it, not the sign of x. Is x² − 1 negative or positive?'), // lỗi: giữ dấu của x
            o('8', '8', 'Đây là giá trị của x² − 1. Con còn phải lấy căn bậc ba của số này.', 'This is the value of x² − 1. You still have to take its cube root.'), // lỗi: quên lấy căn
            o('∛(−10)', '∛(−10)', 'Con xem lại (−3)², tích của hai số âm là số dương hay âm?', 'Look again at (−3)²: is the product of two negatives positive or negative?'), // lỗi: (−3)² = −9
            o('2', '2', '(−3)² − 1 = 9 − 1 = 8 và ∛8 = 2.', '(−3)² − 1 = 9 − 1 = 8 and ∛8 = 2.', true)
          ],
          'Thay x vào biểu thức dưới căn, tính xong rồi mới lấy căn bậc ba. Số âm khi thay vào phải đặt trong ngoặc.',
          'Substitute x under the root, work it out, then take the cube root. Put a negative number in brackets.'),
        q('m9-cr-expr-de2', 'explain', 'm9-cr-expr', CR,
          'Biểu thức ∛(x − 5) + √(2x + 6) xác định với những giá trị nào của x?',
          'For which values of x is ∛(x − 5) + √(2x + 6) defined?',
          [
            o('x ≥ 5', 'x ≥ 5', 'Điều kiện này bắt x − 5 không âm. Căn bậc ba có cần điều kiện đó không? Con thử ∛(−8).', 'This forces x − 5 to be non-negative. Does a cube root need that? Try ∛(−8).'), // lỗi: đòi A ≥ 0 với căn bậc ba
            o('x ≥ −3', 'x ≥ −3', '∛(x − 5) tính được với mọi x, còn √(2x + 6) cần 2x + 6 ≥ 0.', '∛(x − 5) works for every x, while √(2x + 6) needs 2x + 6 ≥ 0.', true),
            o('Mọi x', 'Every x', 'Căn bậc ba thì tính được với mọi x, còn căn bậc hai thì không. Con thử thay x = −4.', 'The cube root works for every x, but the square root does not. Try x = −4.'), // lỗi: bỏ quên điều kiện của căn bậc hai
            o('x ≥ 3', 'x ≥ 3', 'Con giải lại 2x + 6 ≥ 0. Chuyển số 6 sang vế kia thì dấu của nó thế nào?', 'Solve 2x + 6 ≥ 0 again. What happens to the sign of 6 when it moves to the other side?') // lỗi: sai dấu khi chuyển vế
          ],
          'Căn thức bậc ba ∛A xác định khi A xác định, căn thức bậc hai √A cần thêm A ≥ 0. Vậy chỉ cần xét 2x + 6 ≥ 0.',
          'The cube root ∛A is defined whenever A is, while the square root √A also needs A ≥ 0. So only 2x + 6 ≥ 0 matters.')
      ] },

    { id: 'toan9-ti-so-luong-giac', title: { vi: 'Toán 9 kì 1 · Tỉ số lượng giác và tam giác vuông', en: 'Maths 9 term 1 · Trigonometric ratios and right triangles' }, goal: GOAL,
      reviews: [TR, RT],
      levels: [
        lv('m9-tr-def', 'Hiểu sin, cos, tan, cot', 'What sin, cos, tan and cot mean'),
        lv('m9-tr-values', 'Dùng góc đặc biệt và góc phụ nhau', 'Special and complementary angles'),
        lv('m9-rt-relations', 'Tính cạnh từ một cạnh và một góc', 'Finding sides from a side and an angle'),
        lv('m9-rt-apply', 'Đo chiều cao và khoảng cách', 'Measuring heights and distances')],
      questions: [
        q('m9-tr-def-de1', 'connect', 'm9-tr-def', TR,
          'Tam giác PQR vuông tại P có các cạnh như hình. cot Q bằng bao nhiêu?',
          'Triangle PQR has a right angle at P and the sides shown. What is cot Q?',
          [
            o('20/21', '20/21', 'Đây là tan Q, cạnh đối chia cạnh kề. cot thì lấy tỉ số ngược lại.', 'This is tan Q, opposite over adjacent. For cot, take the ratio the other way round.'), // lỗi: lẫn cot với tan
            o('21/20', '21/20', 'Cạnh kề góc Q là PQ = 21, cạnh đối là PR = 20.', 'The side adjacent to Q is PQ = 21 and the opposite side is PR = 20.', true),
            o('21/29', '21/29', 'Số 29 là cạnh huyền, nên đây là cos Q. cot chỉ dùng hai cạnh góc vuông.', 'The 29 is the hypotenuse, so this is cos Q. cot uses only the two legs.'), // lỗi: lẫn với cos
            o('20/29', '20/29', 'Số 29 là cạnh huyền, nên đây là sin Q. cot chỉ dùng hai cạnh góc vuông.', 'The 29 is the hypotenuse, so this is sin Q. cot uses only the two legs.') // lỗi: lẫn với sin
          ],
          'Con đứng ở góc Q để gọi tên cạnh. cot Q = kề/đối = PQ/PR.',
          'Stand at angle Q to name the sides. cot Q = adjacent/opposite = PQ/PR.', FIG['m9-tr-def-de1']),
        q('m9-tr-def-de2', 'compute', 'm9-tr-def', TR,
          'Góc nhọn α có tan α = 5/12. Không bấm máy, con tính được cos α bằng bao nhiêu?',
          'An acute angle α has tan α = 5/12. Without a calculator, what is cos α?',
          [
            o('5/13', '5/13', 'Cạnh huyền đã tìm được, nhưng số 5 là cạnh đối của α. cos dùng cạnh nào?', 'The hypotenuse is right, but 5 is the side opposite α. Which side does cos use?'), // lỗi: tính sin
            o('12/5', '12/5', 'Đây là cot α, và nó lớn hơn 1. cos của góc nhọn luôn nhỏ hơn 1.', 'This is cot α, and it is greater than 1. The cos of an acute angle is always less than 1.'), // lỗi: tính cot
            o('7/12', '7/12', 'Cách này lấy 1 trừ tan α, nhưng tan và cos không cộng lại thành 1. Con vẽ tam giác vuông có cạnh 5 và 12.', 'This is 1 minus tan α, but tan and cos do not add up to 1. Draw a right triangle with legs 5 and 12.'), // lỗi: cos = 1 − tan
            o('12/13', '12/13', 'Tam giác vuông có cạnh đối 5, cạnh kề 12 thì cạnh huyền là 13.', 'A right triangle with opposite side 5 and adjacent side 12 has hypotenuse 13.', true)
          ],
          'Tỉ số chỉ phụ thuộc vào góc, nên con chọn tam giác có hai cạnh góc vuông 5 và 12. Cạnh huyền là √(5² + 12²) = 13, vậy cos α = 12/13.',
          'The ratios depend only on the angle, so take a triangle with legs 5 and 12. The hypotenuse is √(5² + 12²) = 13, so cos α = 12/13.'),
        q('m9-tr-values-de1', 'compute', 'm9-tr-values', TR,
          'Không bấm máy, con tính (tan 60°)² − 2 · sin 45° · cos 45°. Kết quả là bao nhiêu?',
          'Without a calculator, work out (tan 60°)² − 2 · sin 45° · cos 45°. What is the result?',
          [
            o('2', '2', '(√3)² − 2 · √2/2 · √2/2 = 3 − 1 = 2.', '(√3)² − 2 · √2/2 · √2/2 = 3 − 1 = 2.', true),
            o('5/2', '5/2', 'Tích sin 45° · cos 45° là 1/2, nhưng phía trước còn thừa số 2. Con nhân thêm số đó.', 'The product sin 45° · cos 45° is 1/2, but there is a factor 2 in front. Multiply by it.'), // lỗi: bỏ quên thừa số 2
            o('√3 − 1', '√3 − 1', 'Số hạng đầu có dấu bình phương. Con bình phương tan 60° rồi mới trừ.', 'The first term is squared. Square tan 60° before you subtract.'), // lỗi: quên bình phương
            o('−2/3', '−2/3', 'Kết quả này dùng √3/3, là tan của góc 30°. Con vẽ nửa tam giác đều để tìm lại tan 60°.', 'This uses √3/3, which is the tan of 30°. Draw half an equilateral triangle to find tan 60° again.') // lỗi: lẫn tan 60° với tan 30°
          ],
          'Nhớ tan 60° = √3, sin 45° = cos 45° = √2/2. Tích √2/2 · √2/2 bằng 1/2.',
          'Remember tan 60° = √3 and sin 45° = cos 45° = √2/2. The product √2/2 · √2/2 is 1/2.'),
        q('m9-tr-values-de2', 'what-if', 'm9-tr-values', TR,
          'Hai góc x và x + 20° đều là góc nhọn, và sin x = cos (x + 20°). Góc x bằng bao nhiêu?',
          'The angles x and x + 20° are both acute, and sin x = cos (x + 20°). What is x?',
          [
            o('70°', '70°', 'Phép tính 90° − 20° mới bớt đi 20°. Trong tổng hai góc, x xuất hiện hai lần.', 'Working out 90° − 20° only takes away the 20°. In the sum of the two angles, x appears twice.'), // lỗi: chỉ tính một x
            o('80°', '80°', 'Số này ứng với tổng hai góc bằng 180°. Hai góc nhọn của tam giác vuông cộng lại bằng bao nhiêu?', 'This matches a sum of 180°. What do the two acute angles of a right triangle add up to?'), // lỗi: lẫn phụ nhau với bù nhau
            o('35°', '35°', 'Hai góc phụ nhau nên x + x + 20° = 90°, 2x = 70°.', 'The angles are complementary, so x + x + 20° = 90° and 2x = 70°.', true),
            o('45°', '45°', 'sin 45° = cos 45° thì đúng, nhưng ở đây hai góc hơn kém nhau 20°. Con dùng quan hệ của hai góc phụ nhau.', 'sin 45° = cos 45° is true, but here the angles differ by 20°. Use the rule for complementary angles.') // lỗi: coi hai góc bằng nhau
          ],
          'sin của một góc nhọn bằng cos của góc phụ với nó. Thử lại: 35° + 55° = 90° nên sin 35° = cos 55°.',
          'The sin of an acute angle equals the cos of its complement. Check: 35° + 55° = 90°, so sin 35° = cos 55°.'),
        q('m9-rt-relations-de1', 'compute', 'm9-rt-relations', RT,
          'Tam giác ABC vuông tại A có AC = 7 cm, góc C bằng 60°. Cạnh AB dài bao nhiêu?',
          'Triangle ABC has a right angle at A, AC = 7 cm and angle C = 60°. How long is AB?',
          [
            o('7√3/2 cm', '7√3/2 cm', 'Phép tính 7 · sin 60° coi AC là cạnh huyền. AC là một cạnh góc vuông, con chọn lại tỉ số.', 'Working out 7 · sin 60° treats AC as the hypotenuse. AC is a leg, so choose another ratio.'), // lỗi: 7 · sin 60°
            o('7√3/3 cm', '7√3/3 cm', 'Đây là 7 · cot 60°. Nhìn từ góc C, cạnh cần tìm là cạnh đối, cạnh đã biết là cạnh kề.', 'This is 7 · cot 60°. Seen from C, the wanted side is opposite and the known side is adjacent.'), // lỗi: 7 · cot 60°
            o('7√3 cm', '7√3 cm', 'AB đối diện góc C, AC nằm kề góc C, nên AB = 7 · tan 60°.', 'AB is opposite angle C and AC is adjacent to it, so AB = 7 · tan 60°.', true),
            o('14 cm', '14 cm', 'Phép tính 7 : cos 60° cho cạnh huyền BC. Đề hỏi cạnh góc vuông AB.', 'Working out 7 ÷ cos 60° gives the hypotenuse BC. The question asks for the leg AB.') // lỗi: tính cạnh huyền
          ],
          'Biết một cạnh góc vuông, tìm cạnh góc vuông kia thì nhân với tan của góc đối: AB = AC · tan C = 7√3 cm.',
          'From one leg to the other, multiply by the tan of the opposite angle: AB = AC · tan C = 7√3 cm.', FIG['m9-rt-relations-de1']),
        q('m9-rt-relations-de2', 'compute', 'm9-rt-relations', RT,
          'Tam giác ABC có góc B bằng 45°, góc C bằng 30°, AC = 8 cm. AH là đường cao. Cạnh AB dài bao nhiêu?',
          'Triangle ABC has angle B = 45°, angle C = 30° and AC = 8 cm. AH is a height. How long is AB?',
          [
            o('4√2 cm', '4√2 cm', 'AH = 8 · sin 30° = 4 cm, rồi AB = 4 : sin 45° = 4√2 cm.', 'AH = 8 · sin 30° = 4 cm, then AB = 4 ÷ sin 45° = 4√2 cm.', true),
            o('4 cm', '4 cm', 'Đây mới là đường cao AH. Con dùng tiếp tam giác vuông ABH để tìm AB.', 'This is only the height AH. Now use the right triangle ABH to find AB.'), // lỗi: dừng ở AH
            o('8√2 cm', '8√2 cm', 'Phép chia cho sin 45° phải lấy AH, không lấy AC. Con tính AH trong tam giác ACH trước.', 'You should divide AH by sin 45°, not AC. First find AH in triangle ACH.'), // lỗi: 8 : sin 45°
            o('4√3 cm', '4√3 cm', 'Đây là đoạn HC = 8 · cos 30°. Cạnh chung của hai tam giác vuông là AH, con tìm đoạn đó.', 'This is HC = 8 · cos 30°. The side shared by the two right triangles is AH; find that one.') // lỗi: tính HC
          ],
          'Tam giác ABC không vuông, nên con đi qua đường cao AH, cạnh chung của hai tam giác vuông ACH và ABH.',
          'Triangle ABC has no right angle, so go through the height AH, shared by the right triangles ACH and ABH.', FIG['m9-rt-relations-de2']),
        q('m9-rt-apply-de1', 'real-world', 'm9-rt-apply', RT,
          'Giả sử con đứng ở A, thẳng qua bờ sông bên kia là cây B. Con đi dọc bờ 40 m tới C rồi đo được góc ACB = 52°. Sông rộng khoảng bao nhiêu mét, làm tròn đến hàng phần mười? (sin 52° ≈ 0,7880; cos 52° ≈ 0,6157; tan 52° ≈ 1,2799)',
          'Suppose you stand at A, straight across the river from tree B. You walk 40 m along the bank to C and measure angle ACB = 52°. About how wide is the river, to one decimal place? (sin 52° ≈ 0.7880; cos 52° ≈ 0.6157; tan 52° ≈ 1.2799)',
          [
            o('31,5 m', '31.5 m', 'Phép nhân với sin 52° coi 40 m là cạnh huyền. Con xem lại 40 m nằm ở đâu so với góc C.', 'Multiplying by sin 52° treats 40 m as the hypotenuse. See where the 40 m side is, seen from C.'), // lỗi: 40 · sin 52°
            o('24,6 m', '24.6 m', 'Phép nhân với cos 52° tìm cạnh kề từ cạnh huyền. Ở đây 40 m đã là cạnh kề rồi.', 'Multiplying by cos 52° finds the adjacent side from the hypotenuse. Here 40 m is already the adjacent side.'), // lỗi: 40 · cos 52°
            o('31,3 m', '31.3 m', 'Tỉ số tan thì hợp lí, nhưng số này là kết quả của phép chia. Từ tan C = AB : 40, muốn có AB thì làm phép tính gì?', 'The ratio tan is a good choice, but this number comes from dividing. From tan C = AB ÷ 40, how do you get AB?'), // lỗi: 40 : tan 52°
            o('51,2 m', '51.2 m', 'AB đối diện góc C, AC nằm kề, nên AB = 40 · tan 52° ≈ 51,2 m.', 'AB is opposite C and AC is adjacent, so AB = 40 · tan 52° ≈ 51.2 m.', true)
          ],
          'Tam giác ABC vuông tại A. Hai cạnh góc vuông liên hệ với nhau qua tan: AB = AC · tan C ≈ 40 · 1,2799 ≈ 51,2 m.',
          'Triangle ABC has a right angle at A. The two legs are linked by tan: AB = AC · tan C ≈ 40 · 1.2799 ≈ 51.2 m.', FIG['m9-rt-apply-de1']),
        q('m9-rt-apply-de2', 'explain', 'm9-rt-apply', RT,
          'Trên sân phẳng, Mai đặt máy ngắm trên giá ba chân, cách cột ăng ten 28 m theo phương ngang, và thấy đỉnh cột ở góc 35° so với phương ngang. Muốn tính chiều cao cột tính từ mặt đất, Mai còn thiếu số đo nào?',
          'Mai puts a sighting tool on a tripod, 28 m horizontally from an antenna mast on level ground, and sees the top at 35° above the horizontal. What measurement is still missing to find the mast’s height above the ground?',
          [
            o('Góc nhọn ở phía đỉnh cột', 'The acute angle at the top of the mast', 'Hai góc nhọn của tam giác vuông phụ nhau, nên góc này tính được ngay từ 35°.', 'The two acute angles of a right triangle add up to 90°, so this one follows from 35°.'), // lỗi: không dùng góc phụ
            o('Độ cao của máy ngắm so với đất', 'The height of the tool above the ground', '28 · tan 35° chỉ là phần cột từ ngang máy ngắm lên đỉnh. Phải cộng thêm phần bên dưới.', '28 · tan 35° is only the part of the mast above the tool. The part below must be added.', true),
            o('Khoảng cách từ máy tới đỉnh cột', 'The distance from the tool to the top', 'Đoạn này là cạnh huyền, tính được bằng 28 : cos 35°. Con tìm phần chưa nằm trong tam giác vuông.', 'This is the hypotenuse, and 28 ÷ cos 35° gives it. Look for the part that is outside the right triangle.'), // lỗi: tưởng cần cạnh huyền
            o('Không thiếu, 28 · tan 35° là xong', 'Nothing; 28 · tan 35° is the height', 'Phép tính đó bắt đầu từ ngang máy ngắm, mà máy không đặt sát đất. Con vẽ hình rồi đánh dấu lại.', 'That starts at the level of the tool, and the tool is not on the ground. Draw a sketch and mark it.') // lỗi: quên độ cao của máy
          ],
          'Tam giác vuông có đỉnh góc 35° nằm ở máy ngắm. Chiều cao cột bằng 28 · tan 35° cộng độ cao của máy ngắm.',
          'The 35° angle has its vertex at the tool. The mast’s height is 28 · tan 35° plus the height of the tool.')
      ] },

    { id: 'toan9-duong-tron-do-dai-cung', title: { vi: 'Toán 9 kì 1 · Đường tròn, độ dài cung và diện tích quạt', en: 'Maths 9 term 1 · Circles, arc length and sector area' }, goal: GOAL,
      reviews: [CI, AL],
      levels: [
        lv('m9-ci-position', 'Xét vị trí của điểm với đường tròn', 'Where a point is relative to a circle'),
        lv('m9-ci-symmetry', 'Dùng tính đối xứng, dây và đường kính', 'Symmetry, chords and diameters'),
        lv('m9-al-arc', 'Tính độ dài cung tròn', 'Arc length'),
        lv('m9-al-area', 'Tính diện tích hình quạt, hình vành khuyên', 'Area of sectors and rings')],
      questions: [
        q('m9-ci-position-de1', 'connect', 'm9-ci-position', CI,
          'Trên mặt phẳng toạ độ có bốn điểm M, N, P, Q. Vẽ đường tròn tâm O, bán kính √13. Điểm nào nằm **ngoài** đường tròn?',
          'Four points M, N, P, Q are on a coordinate grid. Draw the circle with centre O and radius √13. Which point lies **outside** the circle?',
          [
            o('Điểm M', 'Point M', 'OM² = 2² + 3² = 13, đúng bằng bình phương bán kính. Vậy M nằm trên đường tròn, con tìm điểm xa O hơn.', 'OM² = 2² + 3² = 13, exactly the radius squared. So M is on the circle; look for a point farther from O.'), // lỗi: coi điểm trên là ngoài
            o('Điểm N', 'Point N', 'ON² = 3² + 1² = 10. Con so số này với 13.', 'ON² = 3² + 1² = 10. Compare this with 13.'), // lỗi: cộng hai toạ độ 3 + 1 = 4 rồi so với √13
            o('Điểm P', 'Point P', 'OP = 4, mà 4² = 16 > 13 nên OP lớn hơn bán kính.', 'OP = 4, and 4² = 16 > 13, so OP is greater than the radius.', true),
            o('Điểm Q', 'Point Q', 'OQ² = 1² + 3² = 10. Con so số này với 13.', 'OQ² = 1² + 3² = 10. Compare this with 13.') // lỗi: cộng hai toạ độ 1 + 3 = 4 rồi so với √13
          ],
          'So khoảng cách từ O với bán kính. Dùng bình phương cho gọn: OM² = 13, ON² = 10, OP² = 16, OQ² = 10, còn R² = 13.',
          'Compare each distance from O with the radius. Squares are easier: OM² = 13, ON² = 10, OP² = 16, OQ² = 10, and R² = 13.', FIG['m9-ci-position-de1']),
        q('m9-ci-position-de2', 'real-world', 'm9-ci-position', CI,
          'Ba cây A, B, C trong vườn tạo thành tam giác vuông tại A, AB = 16 m, AC = 30 m. Bác Sáu đặt một vòi nước cách đều cả ba cây. Vòi nước cách mỗi cây bao nhiêu mét?',
          'Three trees A, B, C in a garden form a triangle with a right angle at A, AB = 16 m, AC = 30 m. Uncle Sau puts a tap at the same distance from all three trees. How far is the tap from each tree?',
          [
            o('34 m', '34 m', 'Đây là cả cạnh huyền BC. Vòi nước nằm ở tâm đường tròn, con xem tâm chia BC thế nào.', 'This is the whole hypotenuse BC. The tap is at the centre of a circle; see how the centre divides BC.'), // lỗi: lấy cả cạnh huyền
            o('17 m', '17 m', 'BC = √(16² + 30²) = 34 m. Vòi đặt ở trung điểm của BC nên cách mỗi cây 17 m.', 'BC = √(16² + 30²) = 34 m. The tap is at the midpoint of BC, 17 m from each tree.', true),
            o('15 m', '15 m', 'Trung điểm của AC chỉ cách đều A và C. Con kiểm tra khoảng cách từ đó tới B.', 'The midpoint of AC is equally far from A and C only. Check its distance to B.'), // lỗi: lấy nửa cạnh góc vuông dài
            o('23 m', '23 m', 'Cách này lấy trung bình cộng của 16 và 30. Con tìm đường tròn đi qua cả ba đỉnh của tam giác vuông.', 'This is the mean of 16 and 30. Think of the circle through all three vertices of the right triangle.') // lỗi: trung bình cộng hai cạnh
          ],
          'Đường tròn đi qua ba đỉnh của tam giác vuông có tâm là trung điểm cạnh huyền, bán kính bằng nửa cạnh huyền.',
          'The circle through the vertices of a right triangle has its centre at the midpoint of the hypotenuse, and its radius is half of it.', FIG['m9-ci-position-de2']),
        q('m9-ci-symmetry-de1', 'explain', 'm9-ci-symmetry', CI,
          'Đường tròn (I) có bán kính 6,5 cm. Độ dài nào **không thể** là độ dài của một dây trong đường tròn đó?',
          'Circle (I) has radius 6.5 cm. Which length **cannot** be the length of a chord of this circle?',
          [
            o('13 cm', '13 cm', 'Dây đi qua tâm dài đúng 2 · 6,5 cm. Đường kính cũng là một dây.', 'A chord through the centre is exactly 2 · 6.5 cm long. A diameter is a chord too.'), // lỗi: không coi đường kính là dây
            o('6,5 cm', '6.5 cm', 'Dây dài bằng bán kính vẫn vẽ được, khi đó hai bán kính và dây tạo thành tam giác đều.', 'A chord as long as the radius does exist; with two radii it forms an equilateral triangle.'), // lỗi: tưởng dây phải dài hơn bán kính
            o('12,9 cm', '12.9 cm', 'Dây dài nhất là đường kính 13 cm. Con so 12,9 với số đó.', 'The longest chord is the diameter, 13 cm. Compare 12.9 with it.'), // lỗi: so dây với bán kính
            o('13,1 cm', '13.1 cm', 'Đường kính 13 cm là dây dài nhất, nên không có dây nào dài hơn thế.', 'The 13 cm diameter is the longest chord, so no chord is longer than that.', true)
          ],
          'Mọi dây của đường tròn đều không dài hơn đường kính. Đường kính ở đây là 2 · 6,5 = 13 cm.',
          'No chord of a circle is longer than the diameter. Here the diameter is 2 · 6.5 = 13 cm.'),
        q('m9-ci-symmetry-de2', 'compute', 'm9-ci-symmetry', CI,
          'Đường tròn (O; 10 cm) có đường thẳng d đi qua tâm. Điểm A trên đường tròn cách d 6 cm. A′ đối xứng với A qua d, B đối xứng với A qua O. Dây BA′ dài bao nhiêu?',
          'Circle (O; 10 cm) has a line d through its centre. Point A on the circle is 6 cm from d. A′ is the mirror image of A in d, and B is the image of A through O. How long is chord BA′?',
          [
            o('16 cm', '16 cm', 'AA′ = 12 cm, AB = 20 cm, góc A′ vuông nên BA′ = √(20² − 12²) = 16 cm.', 'AA′ = 12 cm, AB = 20 cm and the angle at A′ is right, so BA′ = √(20² − 12²) = 16 cm.', true),
            o('12 cm', '12 cm', 'Đây là dây AA′, gấp đôi khoảng cách từ A tới d. Con xem lại hai đầu của dây cần tìm.', 'This is chord AA′, twice the distance from A to d. Check the two ends of the chord you need.'), // lỗi: lẫn với dây AA′
            o('20 cm', '20 cm', 'Đây là AB. Dây này đi qua tâm nên là đường kính, còn dây cần tìm không đi qua tâm.', 'This is AB. It passes through the centre, so it is a diameter; the chord you need does not.'), // lỗi: lẫn với đường kính AB
            o('8 cm', '8 cm', 'Đây là khoảng cách từ O tới dây AA′. Con nối O với trung điểm của AA′ rồi so đoạn đó với dây cần tìm.', 'This is the distance from O to chord AA′. Join O to the midpoint of AA′ and compare that with the chord you need.') // lỗi: dừng ở √(10² − 6²)
          ],
          'Đường tròn có tâm đối xứng O và trục đối xứng d, nên A′ và B đều nằm trên đường tròn. O là trung điểm của AB, d đi qua trung điểm của AA′, vì vậy BA′ song song với d và vuông góc với AA′.',
          'A circle has centre of symmetry O and axis of symmetry d, so A′ and B are both on it. O is the midpoint of AB and d passes through the midpoint of AA′, so BA′ is parallel to d and perpendicular to AA′.', FIG['m9-ci-symmetry-de2']),
        q('m9-al-arc-de1', 'real-world', 'm9-al-arc', AL,
          'Kim phút của đồng hồ dài 12 cm, quay từ số 12 tới số 5 như hình. Đầu kim đi được cung dài bao nhiêu (giữ nguyên π)?',
          'The minute hand of a clock is 12 cm long and turns from the 12 to the 5 as shown. How long is the arc drawn by its tip (keep π)?',
          [
            o('10π cm', '10π cm', 'Từ số 12 tới số 5 kim quay 5 · 30° = 150°. Cung dài π · 12 · 150/180 = 10π cm.', 'From 12 to 5 the hand turns 5 · 30° = 150°. The arc is π · 12 · 150/180 = 10π cm.', true),
            o('5π cm', '5π cm', 'Số này xuất hiện khi chia cho 360. Công thức độ dài cung πRn/… chia cho số nào?', 'This comes from dividing by 360. What do you divide by in the arc length formula πRn/…?'), // lỗi: chia 360 thay cho 180
            o('24π cm', '24π cm', 'Đây là độ dài cả vòng tròn. Kim mới đi được một phần của vòng đó.', 'This is the length of the whole circle. The hand has covered only part of it.'), // lỗi: tính cả đường tròn
            o('60π cm', '60π cm', 'Số này là diện tích phần kim quét qua. Đề hỏi độ dài đường đầu kim đi.', 'This is the area swept by the hand. The question asks for the length of the path of the tip.') // lỗi: dùng công thức diện tích quạt
          ],
          'Mỗi số trên mặt đồng hồ cách nhau 30°. Dùng l = πRn/180 với R = 12 cm, n = 150.',
          'The numbers on a clock are 30° apart. Use l = πRn/180 with R = 12 cm and n = 150.', FIG['m9-al-arc-de1']),
        q('m9-al-arc-de2', 'compute', 'm9-al-arc', AL,
          'Giả sử dây xích đu dài 2,4 m. Mỗi lần đưa từ bên này sang bên kia, ghế đi được một cung dài 0,8π m. Dây xích đu quay được góc bao nhiêu độ?',
          'Suppose the rope of a swing is 2.4 m long. Going from one side to the other, the seat travels along an arc 0.8π m long. Through how many degrees does the rope turn?',
          [
            o('30°', '30°', 'Số này ứng với bán kính 4,8 m. Dây dài 2,4 m đã là bán kính, con không nhân đôi nữa.', 'This matches a radius of 4.8 m. The 2.4 m rope is already the radius, so do not double it.'), // lỗi: nhân đôi bán kính
            o('120°', '120°', 'Số này xuất hiện khi dùng 360 trong công thức độ dài cung. Con viết lại l = πRn/180 rồi tìm n.', 'This comes from using 360 in the arc length formula. Write l = πRn/180 again and find n.'), // lỗi: dùng 360
            o('60°', '60°', 'Từ π · 2,4 · n/180 = 0,8π suy ra n = 0,8 · 180 : 2,4 = 60.', 'From π · 2.4 · n/180 = 0.8π we get n = 0.8 · 180 ÷ 2.4 = 60.', true),
            o('50°', '50°', 'Cách này dùng công thức diện tích hình quạt, có R². Đề cho độ dài cung nên con dùng công thức có R.', 'This uses the sector area formula with R². The question gives an arc length, so use the formula with R.') // lỗi: dùng công thức diện tích
          ],
          'Ghế chạy trên đường tròn bán kính 2,4 m. Biết độ dài cung và bán kính thì tìm ngược được số đo góc. Thử lại: π · 2,4 · 60/180 = 0,8π.',
          'The seat moves on a circle of radius 2.4 m. Knowing the arc and the radius, you can work back to the angle. Check: π · 2.4 · 60/180 = 0.8π.'),
        q('m9-al-area-de1', 'real-world', 'm9-al-area', AL,
          'Giả sử một vòi phun ở góc vườn quay qua lại một góc 75°, tia nước tới xa nhất 12 m. Vòi tưới được vùng đất rộng bao nhiêu mét vuông (giữ nguyên π)?',
          'Suppose a sprinkler in a garden corner turns back and forth through 75°, and its water reaches up to 12 m. What area does it water (keep π)?',
          [
            o('5π m²', '5π m²', 'Số 5π là độ dài cung ở mép ngoài, tính bằng mét. Diện tích hình quạt phải có R².', 'The number 5π is the length of the outer arc, in metres. A sector area needs R².'), // lỗi: dùng công thức độ dài cung
            o('60π m²', '60π m²', 'Số này xuất hiện khi chia cho 180. Cả hình tròn ứng với bao nhiêu độ?', 'This comes from dividing by 180. How many degrees make the whole disc?'), // lỗi: chia 180 thay cho 360
            o('114π m²', '114π m²', 'Đây là phần hình tròn không được tưới. Con lấy đúng phần có góc 75°.', 'This is the part of the disc that is not watered. Take the part with the 75° angle.'), // lỗi: tính phần còn lại
            o('30π m²', '30π m²', 'Vùng tưới là hình quạt bán kính 12 m, góc 75°: π · 12² · 75/360 = 30π.', 'The watered area is a sector of radius 12 m and angle 75°: π · 12² · 75/360 = 30π.', true)
          ],
          'Hình quạt n° chiếm n phần trong 360 phần của hình tròn. Ở đây là 75/360 của 144π m².',
          'A sector of n° is n parts out of 360 of the disc. Here it is 75/360 of 144π m².'),
        q('m9-al-area-de2', 'real-world', 'm9-al-area', AL,
          'Giả sử cần gạt nước ô tô có lưỡi gạt dài 40 cm, đầu trong của lưỡi cách trục quay 10 cm. Cần gạt quay góc 108°. Vùng kính được gạt sạch rộng bao nhiêu (giữ nguyên π)?',
          'Suppose a car wiper has a 40 cm blade whose inner end is 10 cm from the pivot. The arm turns through 108°. What area of glass is wiped (keep π)?',
          [
            o('480π cm²', '480π cm²', 'Cách này trừ hai bán kính trước rồi mới bình phương. Con bình phương từng bán kính rồi mới trừ.', 'This subtracts the radii first and then squares. Square each radius, then subtract.'), // lỗi: (R − r)²
            o('720π cm²', '720π cm²', 'Bán kính ngoài 50 cm, bán kính trong 10 cm: π(50² − 10²) · 108/360 = 720π.', 'The outer radius is 50 cm and the inner is 10 cm: π(50² − 10²) · 108/360 = 720π.', true),
            o('750π cm²', '750π cm²', 'Diện tích này tính cả phần sát trục quay. Lưỡi gạt không chạm tới chỗ cách trục dưới 10 cm.', 'This includes the part next to the pivot. The blade does not reach glass within 10 cm of the pivot.'), // lỗi: quên bớt quạt nhỏ
            o('2 400π cm²', '2,400π cm²', 'Đây là diện tích cả hình vành khuyên. Cần gạt chỉ quay một góc 108°, con lấy đúng phần đó.', 'This is the whole ring. The arm turns through only 108°, so take just that part.') // lỗi: quên nhân 108/360
          ],
          'Vùng được gạt bằng hình quạt lớn bớt hình quạt nhỏ, cùng góc 108°. Bán kính ngoài là 10 + 40 = 50 cm.',
          'The wiped area is a large sector minus a small one, both with angle 108°. The outer radius is 10 + 40 = 50 cm.', FIG['m9-al-area-de2'])
      ] },

    { id: 'toan9-vi-tri-tuong-doi', title: { vi: 'Toán 9 kì 1 · Tiếp tuyến và vị trí của hai đường tròn', en: 'Maths 9 term 1 · Tangents and two circles' }, goal: GOAL,
      reviews: [LC, TC],
      levels: [
        lv('m9-lc-position', 'Xét vị trí của đường thẳng và đường tròn', 'Position of a line and a circle'),
        lv('m9-lc-tangent', 'Dùng tính chất của tiếp tuyến', 'Using tangent properties'),
        lv('m9-tc-compare', 'So sánh OO′ với R + r và R − r', 'Comparing OO′ with R + r and R − r'),
        lv('m9-tc-apply', 'Tính khoảng cách hai tâm và bán kính', 'Finding centre distances and radii')],
      questions: [
        q('m9-lc-position-de1', 'connect', 'm9-lc-position', LC,
          'Đường tròn (O) có **đường kính** 16 cm. Bảng ghi khoảng cách d từ O tới bốn đường thẳng. Đường thẳng nào tiếp xúc với (O)?',
          'Circle (O) has a **diameter** of 16 cm. The table gives the distance d from O to four lines. Which line touches (O) at exactly one point?',
          [
            o('Đường thẳng m', 'Line m', 'Số 16 cm là đường kính. Khoảng cách d phải so với bán kính.', 'The 16 cm is the diameter. The distance d must be compared with the radius.'), // lỗi: so d với đường kính
            o('Đường thẳng n', 'Line n', 'Bán kính là 16 : 2 = 8 cm, bằng khoảng cách từ O tới n.', 'The radius is 16 ÷ 2 = 8 cm, equal to the distance from O to n.', true),
            o('Đường thẳng p', 'Line p', 'Số 4 cm là nửa của bán kính. Con chỉ chia đường kính cho 2 một lần thôi.', 'The 4 cm is half the radius. Divide the diameter by 2 only once.'), // lỗi: chia đôi hai lần
            o('Đường thẳng q', 'Line q', 'Khoảng cách 7 cm gần bằng bán kính nhưng vẫn nhỏ hơn. Khi đó đường thẳng có mấy điểm chung với (O)?', 'The distance 7 cm is close to the radius but still less. How many points does the line share with (O) then?') // lỗi: coi gần bằng là tiếp xúc
          ],
          'Đường thẳng tiếp xúc với đường tròn khi d = R. Ở đây R = 8 cm. Đường thẳng m không cắt (O), còn p và q đều cắt (O) tại hai điểm.',
          'A line is tangent to a circle when d = R. Here R = 8 cm. Line m misses (O), while p and q each cut (O) at two points.', FIG['m9-lc-position-de1']),
        q('m9-lc-position-de2', 'real-world', 'm9-lc-position', LC,
          'Một ống nước nằm ngang có mặt cắt là hình tròn bán kính 17 cm. Mực nước thấp hơn tâm O, mặt nước rộng 30 cm. Chỗ sâu nhất, nước sâu bao nhiêu?',
          'A horizontal water pipe has a circular cross-section of radius 17 cm. The water level is below the centre O, and the surface is 30 cm wide. How deep is the water at its deepest point?',
          [
            o('8 cm', '8 cm', 'Đây là khoảng cách từ tâm O tới mặt nước. Độ sâu tính từ mặt nước xuống đáy ống.', 'This is the distance from the centre O to the surface. Depth goes from the surface down to the bottom.'), // lỗi: dừng ở d
            o('25 cm', '25 cm', 'Số này ứng với mực nước cao hơn tâm O. Con xem lại hình, mặt nước nằm phía nào của tâm?', 'This matches a water level above the centre O. Look at the picture: which side of the centre is the surface on?'), // lỗi: 17 + 8
            o('2 cm', '2 cm', 'Cách này lấy 17 trừ 15, nhưng hai đoạn đó không nằm trên cùng một đường thẳng. Con dùng tam giác vuông có đỉnh O.', 'This is 17 minus 15, but those segments are not on the same line. Use the right triangle with vertex O.'), // lỗi: 17 − 15
            o('9 cm', '9 cm', 'Tâm cách mặt nước √(17² − 15²) = 8 cm, nên nước sâu 17 − 8 = 9 cm.', 'The centre is √(17² − 15²) = 8 cm above the surface, so the water is 17 − 8 = 9 cm deep.', true)
          ],
          'Đoạn vuông góc kẻ từ O chia đôi mặt nước, mỗi nửa 15 cm. Dùng định lí Pythagore tìm khoảng cách từ O tới mặt nước, rồi lấy bán kính trừ đi.',
          'The perpendicular from O cuts the surface into two halves of 15 cm. Use the Pythagorean theorem to find the distance from O to the surface, then subtract it from the radius.', FIG['m9-lc-position-de2']),
        q('m9-lc-tangent-de1', 'compute', 'm9-lc-tangent', LC,
          'Hai tiếp tuyến của đường tròn (O) tại A và B cắt nhau tại M. Biết góc AOB = 140°. Góc AMB bằng bao nhiêu độ?',
          'The tangents to circle (O) at A and B meet at M. Angle AOB = 140°. How many degrees is angle AMB?',
          [
            o('70°', '70°', 'Đây là góc AOM, một nửa góc AOB. Con dùng tiếp tam giác OAM vuông tại A.', 'This is angle AOM, half of angle AOB. Now use triangle OAM, which has a right angle at A.'), // lỗi: dừng ở nửa góc AOB
            o('140°', '140°', 'Hai góc ở O và ở M không bằng nhau. Con cộng bốn góc của tứ giác OAMB, trong đó góc A và góc B vuông.', 'The angles at O and M are not equal. Add the four angles of OAMB, where the angles at A and B are right angles.'), // lỗi: coi hai góc bằng nhau
            o('40°', '40°', 'Góc AOM = 70°, tam giác OAM vuông tại A nên góc AMO = 20°. Góc AMB gấp đôi góc đó.', 'Angle AOM = 70° and triangle OAM has a right angle at A, so angle AMO = 20°. Angle AMB is twice that.', true),
            o('20°', '20°', 'Đây mới là góc AMO. Tia MO chia đôi góc AMB, con xem còn thiếu phần nào.', 'This is only angle AMO. Ray MO bisects angle AMB; see which part is missing.') // lỗi: quên nhân đôi
          ],
          'Tiếp tuyến vuông góc với bán kính tại tiếp điểm. Tứ giác OAMB có hai góc vuông ở A và B, nên hai góc ở O và M cộng lại bằng 180°.',
          'A tangent is perpendicular to the radius at the point of contact. OAMB has right angles at A and B, so the angles at O and M add up to 180°.', FIG['m9-lc-tangent-de1']),
        q('m9-lc-tangent-de2', 'explain', 'm9-lc-tangent', LC,
          'Điểm A nằm trên đường tròn (O; 8 cm). Điểm M có MA = 15 cm, OM = 17 cm. Đường thẳng MA có phải là tiếp tuyến của (O) không?',
          'Point A is on circle (O; 8 cm). Point M has MA = 15 cm and OM = 17 cm. Is line MA a tangent to (O)?',
          [
            o('Có, vì MA vuông góc với OA', 'Yes, because MA is perpendicular to OA', '8² + 15² = 64 + 225 = 289 = 17², nên tam giác OAM vuông tại A.', '8² + 15² = 64 + 225 = 289 = 17², so triangle OAM has a right angle at A.', true),
            o('Có, vì A nằm trên đường tròn', 'Yes, because A is on the circle', 'Qua A có rất nhiều đường thẳng cắt đường tròn thêm một điểm nữa. Con xét thêm góc giữa MA và OA.', 'Many lines through A cut the circle at another point as well. Check the angle between MA and OA too.'), // lỗi: thiếu điều kiện vuông góc
            o('Không, vì OM dài hơn bán kính', 'No, because OM is longer than the radius', 'OM > 8 cm chỉ cho biết M nằm ngoài đường tròn, tiếp tuyến vẫn có thể đi qua M. Con xét góc ở A.', 'OM > 8 cm only says that M is outside the circle; a tangent can still pass through M. Check the angle at A.'), // lỗi: so OM thay cho khoảng cách tới đường thẳng
            o('Chưa biết, vì đề không cho góc nào', 'Unknown, because no angle is given', 'Đề cho đủ ba cạnh của tam giác OAM. Con thử định lí Pythagore đảo với ba số đó.', 'All three sides of triangle OAM are given. Try the converse of the Pythagorean theorem with them.') // lỗi: không dùng Pythagore đảo
          ],
          'Đường thẳng đi qua một điểm của đường tròn và vuông góc với bán kính tại điểm đó là tiếp tuyến. Góc vuông được suy ra từ định lí Pythagore đảo.',
          'A line through a point of the circle and perpendicular to the radius there is a tangent. The right angle comes from the converse of the Pythagorean theorem.'),
        q('m9-tc-compare-de1', 'connect', 'm9-tc-compare', TC,
          'Hai đường tròn (O; 11 cm) và (O′; 4 cm) cắt nhau tại hai điểm. OO′ có thể dài bao nhiêu?',
          'Circles (O; 11 cm) and (O′; 4 cm) cross at two points. How long could OO′ be?',
          [
            o('6 cm', '6 cm', 'Số này nhỏ hơn 11 − 4 nên đường tròn nhỏ nằm hẳn bên trong. Con tìm số nằm giữa hai mốc.', 'This is less than 11 − 4, so the small circle is completely inside. Find a number between the two limits.'), // lỗi: chỉ so với R + r
            o('7 cm', '7 cm', 'Số này đúng bằng 11 − 4. Khi đó hai đường tròn tiếp xúc trong, chỉ có một điểm chung.', 'This is exactly 11 − 4. Then the circles touch internally and share only one point.'), // lỗi: lấy cả mốc R − r
            o('15 cm', '15 cm', 'Số này đúng bằng 11 + 4. Khi đó hai đường tròn tiếp xúc ngoài, chỉ có một điểm chung.', 'This is exactly 11 + 4. Then the circles touch externally and share only one point.'), // lỗi: lấy cả mốc R + r
            o('13 cm', '13 cm', 'Hai mốc là 11 − 4 = 7 và 11 + 4 = 15, mà 7 < 13 < 15.', 'The limits are 11 − 4 = 7 and 11 + 4 = 15, and 7 < 13 < 15.', true)
          ],
          'Hai đường tròn cắt nhau khi R − r < OO′ < R + r. Bằng một trong hai mốc thì chỉ tiếp xúc.',
          'Two circles cross when R − r < OO′ < R + r. At either limit they only touch.'),
        q('m9-tc-compare-de2', 'find-error', 'm9-tc-compare', TC,
          'Hai đường tròn bán kính 9 cm và 2 cm không có điểm chung nào. Hà kết luận: khoảng cách hai tâm lớn hơn 11 cm. Nhận xét nào đúng?',
          'Two circles with radii 9 cm and 2 cm have no common point. Ha concludes that their centres are more than 11 cm apart. Which comment is right?',
          [
            o('Hà đúng, hai đường tròn phải ở ngoài nhau', 'Ha is right: the circles must be apart', 'Còn một cách nữa để hai đường tròn không chạm nhau. Con thử đặt đường tròn nhỏ vào trong đường tròn lớn.', 'There is another way for circles not to meet. Try putting the small circle inside the large one.'), // lỗi: quên trường hợp đựng nhau
            o('Hà nêu thiếu, có thể nhỏ hơn 7 cm nữa', 'Ha missed a case: it may be below 7 cm', 'Khoảng cách hai tâm nhỏ hơn 9 − 2 = 7 cm thì đường tròn lớn đựng đường tròn nhỏ, cũng không có điểm chung.', 'If the centres are less than 9 − 2 = 7 cm apart, the large circle contains the small one, again with no common point.', true),
            o('Hà sai, khoảng cách phải nhỏ hơn 7 cm', 'Ha is wrong: it must be below 7 cm', 'Trường hợp này có thật, nhưng trường hợp Hà nêu cũng có thật. Con xét cả hai.', 'This case is possible, but so is the one Ha gave. Consider both.'), // lỗi: chỉ nhận trường hợp đựng nhau
            o('Hà sai, khoảng cách phải từ 7 đến 11 cm', 'Ha is wrong: it must be from 7 to 11 cm', 'Trong khoảng này hai đường tròn cắt nhau hoặc tiếp xúc, tức là có điểm chung.', 'In this range the circles cross or touch, so they do have common points.') // lỗi: lẫn với điều kiện cắt nhau
          ],
          'Không có điểm chung thì có hai trường hợp: ngoài nhau (OO′ > R + r) hoặc đựng nhau (OO′ < R − r).',
          'With no common point there are two cases: the circles are apart (OO′ > R + r) or one contains the other (OO′ < R − r).'),
        q('m9-tc-apply-de1', 'compute', 'm9-tc-apply', TC,
          'Ba đồng xu có bán kính 2 cm, 3 cm, 4 cm đặt trên bàn, cứ hai đồng xu thì tiếp xúc ngoài nhau. Nối ba tâm được một tam giác. Chu vi tam giác đó là bao nhiêu?',
          'Three round tokens with radii 2 cm, 3 cm and 4 cm lie on a table so that every two of them touch externally. Joining the three centres makes a triangle. What is its perimeter?',
          [
            o('18 cm', '18 cm', 'Ba cạnh dài 2 + 3 = 5 cm, 3 + 4 = 7 cm, 2 + 4 = 6 cm.', 'The sides are 2 + 3 = 5 cm, 3 + 4 = 7 cm and 2 + 4 = 6 cm.', true),
            o('9 cm', '9 cm', 'Cách này cộng mỗi bán kính một lần. Trên hình, mỗi bán kính nằm trên bao nhiêu cạnh của tam giác?', 'This counts each radius once. In the picture, on how many sides of the triangle does each radius lie?'), // lỗi: cộng mỗi bán kính một lần
            o('36 cm', '36 cm', 'Cách này dùng đường kính thay cho bán kính. Hai đồng xu chạm nhau thì hai tâm cách nhau R + r.', 'This uses diameters instead of radii. When two tokens touch, their centres are R + r apart.'), // lỗi: dùng đường kính
            o('11 cm', '11 cm', 'Cách này mới cộng hai cạnh, 5 cm và 6 cm. Tam giác còn một cạnh nữa.', 'This adds only two sides, 5 cm and 6 cm. The triangle has one more side.') // lỗi: thiếu một cạnh
          ],
          'Tiếp xúc ngoài thì khoảng cách hai tâm bằng tổng hai bán kính. Chu vi là 5 + 7 + 6 = 18 cm, gấp đôi tổng ba bán kính.',
          'When circles touch externally, the distance between centres is the sum of the radii. The perimeter is 5 + 7 + 6 = 18 cm, twice the sum of the three radii.', FIG['m9-tc-apply-de1']),
        q('m9-tc-apply-de2', 'real-world', 'm9-tc-apply', TC,
          'Một đĩa tròn nhỏ lăn bên trong một khung tròn bán kính 30 cm và luôn chạm khung. Tâm đĩa luôn cách tâm khung 22 cm. **Đường kính** của đĩa là bao nhiêu?',
          'A small round disc rolls inside a round frame of radius 30 cm and always touches the frame. Its centre stays 22 cm from the centre of the frame. What is the **diameter** of the disc?',
          [
            o('8 cm', '8 cm', 'Đây là bán kính của đĩa. Con đọc lại xem đề hỏi bán kính hay đường kính.', 'This is the radius of the disc. Check whether the question asks for the radius or the diameter.'), // lỗi: trả lời bán kính
            o('52 cm', '52 cm', 'Cách này cộng 30 với 22, như thể đĩa nằm ngoài khung. Đĩa ở trong khung, con vẽ lại đoạn từ tâm khung ra mép.', 'This adds 30 and 22, as if the disc were outside. Redraw the segment from the centre of the frame out to the edge.'), // lỗi: cộng thay cho trừ
            o('16 cm', '16 cm', 'Tiếp xúc trong nên 30 − r = 22, r = 8 cm và đường kính là 16 cm.', 'They touch internally, so 30 − r = 22, r = 8 cm and the diameter is 16 cm.', true),
            o('44 cm', '44 cm', 'Cách này nhân đôi khoảng cách hai tâm. Con tìm bán kính đĩa trước rồi mới nhân đôi.', 'This doubles the distance between the centres. Find the radius of the disc first, then double it.') // lỗi: nhân đôi OO′
          ],
          'Hai đường tròn tiếp xúc trong thì khoảng cách hai tâm bằng hiệu hai bán kính. Từ tâm khung đi 22 cm tới tâm đĩa, thêm 8 cm nữa là tới mép.',
          'When circles touch internally, the distance between centres is the difference of the radii. From the centre of the frame, go 22 cm to the centre of the disc and 8 cm more to the edge.', FIG['m9-tc-apply-de2'])
      ] }
  ];
  if (typeof module !== 'undefined' && module.exports) module.exports = { toan9: KL.toan9HocKi1Drills };
})(typeof window === 'undefined' ? globalThis : window);
