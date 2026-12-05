/* Thi thử tháng 2 · Toán 3 (Kết nối tri thức, tập hai): Chủ đề 9 · Chu vi, diện tích (Bài 50–53) và
 * Chủ đề 10 · Cộng, trừ, nhân, chia trong phạm vi 10 000 (Bài 54–58).
 * Câu viết riêng cho đề. Mỗi phương án sai là một lỗi hay gặp; phản hồi gọi đúng tên lỗi đó.
 * Hình: tam giác, tứ giác, hình chữ nhật, hình vuông vẽ đúng tỉ lệ số đo; lưới ô vuông và xe tải vẽ đúng số lượng
 * (tests/exams-t2.test.js đo và đếm lại).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', RED = '#dc2626', BLUE = '#1d4ed8';
  var LBL = { size: 24, weight: 800, fill: INK };

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, pVi, pEn, options, eVi, eEn, figure) {
    var x = { id: id, type: 'mcq', kind: kind, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }
  function fig(svg, altVi, altEn) { return { svg: svg, alt: { vi: altVi, en: altEn } }; }
  function r2(v) { return Math.round(v * 100) / 100; }

  /* ---------- hình ---------- */
  /** Đa giác tô màu; mỗi cạnh có nhãn số đo đặt ở trung điểm, đẩy ra xa tâm hình một đoạn `away`. */
  function polygon(pts, labels, fill, away) {
    var cx = 0, cy = 0;
    pts.forEach(function (p) { cx += p[0] / pts.length; cy += p[1] / pts.length; });
    var s = '<polygon points="' + pts.map(function (p) { return r2(p[0]) + ',' + r2(p[1]); }).join(' ') + '" fill="' + fill + '" stroke="' + BLUE + '" stroke-width="4" stroke-linejoin="round"/>';
    pts.forEach(function (p, i) {
      var n = pts[(i + 1) % pts.length], mx = (p[0] + n[0]) / 2, my = (p[1] + n[1]) / 2;
      var ex = n[0] - p[0], ey = n[1] - p[1], len = Math.sqrt(ex * ex + ey * ey), nx = ey / len, ny = -ex / len;   // pháp tuyến của cạnh
      if (nx * (mx - cx) + ny * (my - cy) < 0) { nx = -nx; ny = -ny; }   // quay ra phía ngoài hình
      if (labels[i]) s += T(r2(mx + nx * (away + 24 * Math.abs(nx))), r2(my + ny * away + 8), labels[i], '', LBL);   // nhãn rộng: cạnh xiên thì đẩy ngang thêm
    });
    return s;
  }
  /** Tam giác có ba cạnh a (đáy), b (trái), c (phải), đơn vị k px: đỉnh trên tính bằng định lí cos. */
  function triangle(a, b, c, k) {
    var ax = 200 - a * k / 2, y = 186, A = [ax, y], B = [ax + a * k, y];
    var x = (b * b - c * c + a * a) / (2 * a), h = Math.sqrt(b * b - x * x);
    return [A, B, [ax + x * k, y - h * k]];
  }
  var TRI = triangle(7, 5, 6, 34);
  var figTri = card(polygon([TRI[0], TRI[1], TRI[2]], ['7 cm', '6 cm', '5 cm'], '#dbeafe', 28), 236);

  /** Tứ giác ABCD: AB = 7, BC = 5, CD = 6, DA = 4 (đơn vị k px). D lấy theo góc A = 80°, C là giao hai đường tròn. */
  var QUAD = (function () {
    var k = 30, A = [100, 196], B = [100 + 7 * k, 196], th = 80 * Math.PI / 180;
    var D = [A[0] + 4 * k * Math.cos(th), A[1] - 4 * k * Math.sin(th)];
    var r1 = 5 * k, r2v = 6 * k, dx = D[0] - B[0], dy = D[1] - B[1], d = Math.sqrt(dx * dx + dy * dy);
    var a = (r1 * r1 - r2v * r2v + d * d) / (2 * d), h = Math.sqrt(r1 * r1 - a * a);
    var mx = B[0] + a * dx / d, my = B[1] + a * dy / d;
    var C = [mx + h * dy / d, my - h * dx / d];
    if (C[1] > my + h * dx / d) C = [mx - h * dy / d, my + h * dx / d];   // lấy giao điểm phía trên
    return [A, B, C, D];
  })();
  var figQuad = card(polygon(QUAD, ['7 cm', '5 cm', '6 cm', '4 cm'], '#fef3c7', 28), 236);

  /** Hình chữ nhật vẽ đúng tỉ lệ: dài × rộng (px), nhãn chiều dài ở dưới, chiều rộng ở bên trái. */
  function rect(w, h, lenLabel, widLabel, fill, extra, widGap) {
    var x = Math.round(220 - w / 2), y = 26, gap = widGap || 40;
    return card('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + BLUE + '" stroke-width="4"/>' + (extra || '') +
      T(x + w / 2, y + h + 32, lenLabel, '', LBL) + T(x - gap, y + h / 2 + 8, widLabel, '', LBL), y + h + 52);
  }
  var figRect85 = rect(8 * 28, 5 * 28, '8 cm', '5 cm', '#dcfce7');
  var figRect94 = rect(9 * 28, 4 * 28, '9 cm', '4 cm', '#fde68a');
  var figPaper = rect(20 * 14, 8 * 14, '2 dm', '8 cm', '#fce7f3');
  /** Vườn rau 25 m × 15 m có hàng rào nét đứt quanh viền. */
  var figGarden = rect(25 * 10, 15 * 10, '25 m', '15 m', '#bbf7d0',
    [0, 1, 2, 3, 4].map(function (i) { return '<path d="M' + (105 + i * 46) + ',70 q8,-14 16,0 q8,-14 16,0" stroke="#15803d" stroke-width="3" fill="none"/>'; }).join('') +
    '<rect x="85" y="16" width="270" height="170" fill="none" stroke="#92400e" stroke-width="3" stroke-dasharray="10 6"/>', 56);

  /** Hình vuông cạnh s px, có vạch đánh dấu bốn cạnh bằng nhau, nhãn một cạnh. */
  function square(s, label, fill) {
    var x = Math.round(220 - s / 2), y = 24, m = s / 2, tick = '';
    [[x + m, y, 0], [x + m, y + s, 0], [x, y + m, 1], [x + s, y + m, 1]].forEach(function (t) {
      tick += t[2] ? '<line x1="' + (t[0] - 9) + '" y1="' + t[1] + '" x2="' + (t[0] + 9) + '" y2="' + t[1] + '" stroke="' + RED + '" stroke-width="4"/>'
        : '<line x1="' + t[0] + '" y1="' + (t[1] - 9) + '" x2="' + t[0] + '" y2="' + (t[1] + 9) + '" stroke="' + RED + '" stroke-width="4"/>';
    });
    return card('<rect x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" fill="' + fill + '" stroke="' + BLUE + '" stroke-width="4"/>' + tick +
      T(x + m, y + s + 34, label, '', LBL), y + s + 54);
  }
  var figSq9 = square(9 * 18, '9 cm', '#e0e7ff');
  var figSq7 = square(7 * 22, '7 cm', '#ffedd5');

  /** Giấy kẻ ô vuông 1 cm²: mỗi ô của hình là một <rect> 30 × 30 tô `fill`. */
  var CELL = 30, CELL_FILL = '#93c5fd', CELL_B = '#fca5a5';
  function grid(x0, y0, cols, rows) {
    var s = '';
    for (var i = 0; i <= cols; i++) s += '<line x1="' + (x0 + i * CELL) + '" y1="' + y0 + '" x2="' + (x0 + i * CELL) + '" y2="' + (y0 + rows * CELL) + '" stroke="#cbd5e1" stroke-width="1.5"/>';
    for (var j = 0; j <= rows; j++) s += '<line x1="' + x0 + '" y1="' + (y0 + j * CELL) + '" x2="' + (x0 + cols * CELL) + '" y2="' + (y0 + j * CELL) + '" stroke="#cbd5e1" stroke-width="1.5"/>';
    return s;
  }
  function cells(x0, y0, list, fill) {
    return list.map(function (c) { return '<rect x="' + (x0 + c[0] * CELL) + '" y="' + (y0 + c[1] * CELL) + '" width="' + CELL + '" height="' + CELL + '" fill="' + fill + '" stroke="' + BLUE + '" stroke-width="2"/>'; }).join('');
  }
  /** Hình chữ L: hàng trên 2 ô, hai hàng dưới mỗi hàng 4 ô = 10 ô. */
  var L_CELLS = [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [0, 2], [1, 2], [2, 2], [3, 2]];
  var figGridL = card(grid(40, 30, 6, 4) + cells(70, 45 - 15, L_CELLS, CELL_FILL) +
    '<rect x="290" y="150" width="' + CELL + '" height="' + CELL + '" fill="#fde68a" stroke="#b45309" stroke-width="2"/>' + T(305, 210, '1 cm²', '', LBL), 226);
  /** Hình A: một hàng 5 ô. Hình B: 3 × 3 ô. */
  var A_CELLS = [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0]];
  var B_CELLS = [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [2, 2]];
  var figCompare = card(grid(20, 40, 12, 4) + cells(20, 70, A_CELLS, CELL_FILL) + cells(230, 40, B_CELLS, CELL_B) +
    T(95, 190, 'A', '', LBL) + T(275, 190, 'B', '', LBL), 210);

  /** Xe tải: thùng hàng 140 × 60 ghi số ki-lô-gam, cabin, hai bánh. */
  function truck(x, y, label) {
    return '<rect x="' + x + '" y="' + y + '" width="140" height="60" rx="6" fill="#fef3c7" stroke="#92400e" stroke-width="3"/>' +
      '<path d="M' + (x + 142) + ',' + (y + 60) + ' v-44 h22 l18,22 v22 Z" fill="#60a5fa" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<circle cx="' + (x + 34) + '" cy="' + (y + 68) + '" r="11" fill="' + INK + '"/><circle cx="' + (x + 150) + '" cy="' + (y + 68) + '" r="11" fill="' + INK + '"/>' +
      T(x + 70, y + 39, label, '', { size: 22, weight: 900, fill: '#92400e' });
  }
  var figTrucks = card(truck(14, 18, '1 250 kg') + truck(206, 18, '1 250 kg') + truck(110, 126, '1 250 kg'), 220);

  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Chu vi (Bài 50)', en: 'Part 1 · Perimeter (Lesson 50)' }, items: [
      q('t3-per-tri', 'compute', 'Chu vi hình tam giác là bao nhiêu?', 'What is the perimeter of the triangle?', [
        o('18 cm', '18 cm', 'Đúng rồi. 5 + 6 + 7 = 18.', 'Right. 5 + 6 + 7 = 18.', true),
        o('12 cm', '12 cm', 'Con mới cộng hai cạnh 5 cm và 7 cm. Chu vi là tổng cả ba cạnh.', 'You added only two sides, 5 cm and 7 cm. Add all three sides.'),
        o('18 cm²', '18 cm²', 'Con tính đúng số nhưng sai đơn vị. Chu vi là độ dài nên viết cm. Đơn vị cm² dùng cho diện tích.', 'Right number, wrong unit. Perimeter is a length, so it is in cm; cm² is for area.')
      ], 'Chu vi hình tam giác bằng tổng độ dài ba cạnh, ta có 5 + 6 + 7 = 18 (cm).', 'Perimeter = sum of the three sides: 5 + 6 + 7 = 18 cm.',
        fig(figTri, 'Hình tam giác có ba cạnh dài 5 cm, 6 cm và 7 cm.', 'A triangle with sides 5 cm, 6 cm and 7 cm.')),
      q('t3-per-quad', 'compute', 'Chu vi hình tứ giác là bao nhiêu?', 'What is the perimeter of the quadrilateral?', [
        o('22 cm', '22 cm', 'Đúng rồi. 7 + 5 + 6 + 4 = 22.', 'Right. 7 + 5 + 6 + 4 = 22.', true),
        o('18 cm', '18 cm', 'Con quên cộng cạnh 4 cm. Tứ giác có bốn cạnh.', 'You forgot the 4 cm side. A quadrilateral has four sides.'),
        o('24 cm', '24 cm', 'Con tính như hình chữ nhật là (7 + 5) × 2. Tứ giác này bốn cạnh dài khác nhau, phải cộng cả bốn cạnh.', 'You used the rectangle rule (7 + 5) × 2. These four sides are all different, so add all four.')
      ], 'Cộng độ dài bốn cạnh, ta được 7 + 5 + 6 + 4 = 22 (cm).', 'Add the four sides: 7 + 5 + 6 + 4 = 22 cm.',
        fig(figQuad, 'Hình tứ giác có bốn cạnh dài 7 cm, 5 cm, 6 cm và 4 cm.', 'A quadrilateral with sides 7 cm, 5 cm, 6 cm and 4 cm.')),
      q('t3-per-rect', 'compute', 'Chu vi hình chữ nhật là bao nhiêu?', 'What is the perimeter of the rectangle?', [
        o('26 cm', '26 cm', 'Đúng rồi. (8 + 5) × 2 = 26.', 'Right. (8 + 5) × 2 = 26.', true),
        o('13 cm', '13 cm', 'Con quên nhân 2. 8 + 5 mới là nửa vòng quanh hình.', 'You forgot to multiply by 2. 8 + 5 is only half the way round.'),
        o('40 cm', '40 cm', 'Con nhân chiều dài với chiều rộng. Đó là cách tính diện tích, không phải chu vi.', 'You multiplied length by width. That is how to find area, not perimeter.'),
        o('21 cm', '21 cm', 'Con tính 8 × 2 + 5, quên mất một cạnh 5 cm. Hình chữ nhật có hai chiều rộng.', 'You did 8 × 2 + 5 and missed one 5 cm side. A rectangle has two widths.')
      ], 'Chu vi hình chữ nhật bằng (dài + rộng) × 2, ta có (8 + 5) × 2 = 26 (cm).', 'Perimeter = (length + width) × 2 = (8 + 5) × 2 = 26 cm.',
        fig(figRect85, 'Hình chữ nhật dài 8 cm, rộng 5 cm.', 'A rectangle 8 cm long and 5 cm wide.')),
      q('t3-per-square', 'compute', 'Chu vi hình vuông là bao nhiêu?', 'What is the perimeter of the square?', [
        o('36 cm', '36 cm', 'Đúng rồi. 9 × 4 = 36.', 'Right. 9 × 4 = 36.', true),
        o('18 cm', '18 cm', 'Con nhân 9 với 2. Hình vuông có bốn cạnh bằng nhau nên phải nhân 4.', 'You multiplied 9 by 2. A square has four equal sides, so multiply by 4.'),
        o('81 cm', '81 cm', 'Con tính 9 × 9. Đó là cách tính diện tích hình vuông.', 'You did 9 × 9. That is how to find the area of a square.'),
        o('13 cm', '13 cm', 'Con cộng 9 + 4. Phải nhân 9 × 4 vì có bốn cạnh 9 cm.', 'You added 9 + 4. Multiply 9 × 4: there are four 9 cm sides.')
      ], 'Chu vi hình vuông bằng cạnh × 4, ta có 9 × 4 = 36 (cm).', 'Perimeter of a square = side × 4 = 9 × 4 = 36 cm.',
        fig(figSq9, 'Hình vuông cạnh 9 cm. Vạch đỏ trên bốn cạnh cho biết bốn cạnh dài bằng nhau.', 'A square with side 9 cm; red marks show all four sides are equal.')),
      q('t3-fence', 'real-world', 'Bác Ba rào quanh vườn rau hình chữ nhật. Hàng rào dài bao nhiêu mét?', 'Uncle Ba puts a fence all round the rectangular vegetable garden. How long is the fence?', [
        o('80 m', '80 m', 'Đúng rồi. (25 + 15) × 2 = 80.', 'Right. (25 + 15) × 2 = 80.', true),
        o('40 m', '40 m', 'Con quên nhân 2. 25 + 15 mới là hai cạnh của vườn.', 'You forgot to multiply by 2. 25 + 15 is only two sides.'),
        o('375 m', '375 m', 'Con nhân dài với rộng, đó là cách tính diện tích. Hàng rào là chu vi.', 'You multiplied length by width, which gives area. The fence is the perimeter.'),
        o('65 m', '65 m', 'Con tính 25 × 2 + 15, rào thiếu một cạnh 15 m.', 'You did 25 × 2 + 15 and left one 15 m side without a fence.')
      ], 'Hàng rào dài bằng chu vi vườn, tức là (25 + 15) × 2 = 80 (m).', 'The fence is the perimeter: (25 + 15) × 2 = 80 m.',
        fig(figGarden, 'Vườn rau hình chữ nhật dài 25 m, rộng 15 m, có hàng rào nét đứt bao quanh.', 'A rectangular vegetable garden 25 m long and 15 m wide with a dashed fence all round.'))
    ] },
    { title: { vi: 'Phần 2 · Diện tích (Bài 51–53)', en: 'Part 2 · Area (Lessons 51–53)' }, items: [
      q('t3-area-grid', 'compute', 'Mỗi ô vuông nhỏ là 1 cm². Hình màu xanh có diện tích bao nhiêu?', 'Each small square is 1 cm². What is the area of the blue shape?', [
        o('10 cm²', '10 cm²', 'Đúng rồi. Hàng trên 2 ô, hai hàng dưới mỗi hàng 4 ô, tất cả 10 ô.', 'Right. 2 squares on top and 4 in each of the two rows below: 10 squares.', true),
        o('14 cm²', '14 cm²', 'Con đếm các cạnh ô quanh viền hình. Đó là chu vi (14 cm). Diện tích là số ô nằm bên trong.', 'You counted the edges round the outside. That is the perimeter (14 cm). Area is the squares inside.'),
        o('8 cm²', '8 cm²', 'Con quên 2 ô ở hàng trên cùng.', 'You missed the 2 squares in the top row.')
      ], 'Diện tích là số ô vuông 1 cm² nằm trong hình. Ta có 2 + 4 + 4 = 10 (cm²).', 'Area = number of 1 cm² squares inside: 2 + 4 + 4 = 10 cm².',
        fig(figGridL, 'Trên giấy kẻ ô, hình chữ L màu xanh gồm 2 ô ở hàng trên và 4 ô ở mỗi hàng trong hai hàng dưới. Bên cạnh có một ô vàng ghi 1 cm².', 'On squared paper, a blue L shape: 2 squares in the top row and 4 in each of the two rows below. A yellow square is marked 1 cm².')),
      q('t3-area-compare', 'explain', 'Mỗi ô vuông là 1 cm². Hình nào có diện tích lớn hơn?', 'Each square is 1 cm². Which shape has the larger area?', [
        o('Hình B', 'Shape B', 'Đúng rồi. Hình B có 9 ô, hình A có 5 ô.', 'Right. B has 9 squares, A has 5.', true),
        o('Hình A', 'Shape A', 'Hình A dài hơn nhưng chỉ có 5 ô. Hình B có 9 ô.', 'A is longer but has only 5 squares. B has 9.'),
        o('Diện tích bằng nhau', 'Their areas are equal', 'Hai hình có chu vi bằng nhau (cùng 12 cm), nhưng diện tích thì khác. Hình A có 5 ô, hình B có 9 ô.', 'Their perimeters are equal (12 cm each), but area is the squares inside: 5 is not 9.')
      ], 'So diện tích thì đếm số ô vuông. Hình A có 5 ô, hình B có 9 ô.', 'To compare areas, count the squares: A has 5, B has 9.',
        fig(figCompare, 'Hình A là một hàng 5 ô vuông màu xanh. Hình B là hình vuông 3 hàng, mỗi hàng 3 ô màu hồng.', 'Shape A is one blue row of 5 squares. Shape B is a pink square of 3 rows of 3.')),
      q('t3-area-rect', 'compute', 'Diện tích hình chữ nhật là bao nhiêu?', 'What is the area of the rectangle?', [
        o('36 cm²', '36 cm²', 'Đúng rồi. 9 × 4 = 36.', 'Right. 9 × 4 = 36.', true),
        o('26 cm²', '26 cm²', 'Con tính chu vi (9 + 4) × 2 = 26. Diện tích là dài nhân rộng.', 'You found the perimeter (9 + 4) × 2 = 26. Area is length times width.'),
        o('13 cm²', '13 cm²', 'Con cộng dài với rộng. Phải nhân 9 × 4.', 'You added length and width. Multiply 9 × 4.'),
        o('36 cm', '36 cm', 'Con tính đúng số nhưng viết sai đơn vị. Diện tích viết cm².', 'Right number, wrong unit. Area is written in cm².')
      ], 'Diện tích hình chữ nhật bằng dài × rộng, ta có 9 × 4 = 36 (cm²).', 'Area of a rectangle = length × width = 9 × 4 = 36 cm².',
        fig(figRect94, 'Hình chữ nhật dài 9 cm, rộng 4 cm.', 'A rectangle 9 cm long and 4 cm wide.')),
      q('t3-area-square', 'compute', 'Diện tích hình vuông là bao nhiêu?', 'What is the area of the square?', [
        o('49 cm²', '49 cm²', 'Đúng rồi. 7 × 7 = 49.', 'Right. 7 × 7 = 49.', true),
        o('28 cm²', '28 cm²', 'Con tính 7 × 4. Đó là chu vi hình vuông (28 cm).', 'You did 7 × 4. That is the perimeter (28 cm).'),
        o('14 cm²', '14 cm²', 'Con tính 7 × 2. Diện tích hình vuông là cạnh nhân cạnh, 7 × 7.', 'You did 7 × 2. Area of a square is side × side: 7 × 7.')
      ], 'Diện tích hình vuông bằng cạnh × cạnh, ta có 7 × 7 = 49 (cm²).', 'Area of a square = side × side = 7 × 7 = 49 cm².',
        fig(figSq7, 'Hình vuông cạnh 7 cm, bốn cạnh có vạch đỏ cho biết dài bằng nhau.', 'A square with side 7 cm; red marks show the four sides are equal.')),
      q('t3-area-units', 'compute', 'Tờ giấy hình chữ nhật dài 2 dm, rộng 8 cm. Diện tích tờ giấy là bao nhiêu?', 'A rectangular sheet of paper is 2 dm long and 8 cm wide. What is its area?', [
        o('160 cm²', '160 cm²', 'Đúng rồi. Đổi 2 dm = 20 cm, rồi 20 × 8 = 160.', 'Right. 2 dm = 20 cm, then 20 × 8 = 160.', true),
        o('16 cm²', '16 cm²', 'Con nhân 2 × 8 khi chưa đổi đơn vị. Phải đổi 2 dm = 20 cm trước.', 'You did 2 × 8 before changing units. First change 2 dm to 20 cm.'),
        o('56 cm²', '56 cm²', 'Con tính chu vi (20 + 8) × 2 = 56. Diện tích là dài nhân rộng.', 'You found the perimeter (20 + 8) × 2 = 56. Area is length times width.')
      ], 'Hai số đo phải cùng đơn vị. 2 dm = 20 cm, diện tích là 20 × 8 = 160 (cm²).', 'Both sides must use the same unit: 2 dm = 20 cm, so 20 × 8 = 160 cm².',
        fig(figPaper, 'Tờ giấy hình chữ nhật, chiều dài ghi 2 dm, chiều rộng ghi 8 cm.', 'A rectangular sheet marked 2 dm long and 8 cm wide.'))
    ] },
    { title: { vi: 'Phần 3 · Cộng, trừ trong phạm vi 10 000 (Bài 54–55)', en: 'Part 3 · Adding and subtracting within 10,000 (Lessons 54–55)' }, items: [
      q('t3-add', 'compute', '3 657 + 2 485 = ?', '3,657 + 2,485 = ?', [
        o('6 142', '6,142', 'Đúng rồi. Con nhớ đúng cả ba lần.', 'Right. You carried all three times.', true),
        o('5 032', '5,032', 'Con quên nhớ cả ba lần. 7 + 5 = 12, viết 2 nhớ 1 sang hàng chục.', 'You never carried. 7 + 5 = 12: write 2, carry 1 to the tens.'),
        o('6 132', '6,132', 'Con quên nhớ 1 từ hàng đơn vị (7 + 5 = 12) sang hàng chục.', 'You forgot to carry 1 from the ones (7 + 5 = 12) to the tens.')
      ], 'Con cộng từ phải sang trái và nhớ sang hàng bên trái, được 3 657 + 2 485 = 6 142.', 'Add right to left and carry: 3,657 + 2,485 = 6,142.'),
      q('t3-sub', 'compute', '7 205 − 2 638 = ?', '7,205 − 2,638 = ?', [
        o('4 567', '4,567', 'Đúng rồi. Thử lại thấy 4 567 + 2 638 = 7 205.', 'Right. Check: 4,567 + 2,638 = 7,205.', true),
        o('5 433', '5,433', 'Con lấy số lớn trừ số bé ở mỗi hàng (8 − 5, 3 − 0). 5 không trừ được 8 thì lấy 15 − 8, rồi nhớ 1 sang hàng bên trái.', 'You took the smaller digit from the bigger in each place (8 − 5, 3 − 0). 5 − 8 does not work, so do 15 − 8 and borrow 1 from the next place.'),
        o('5 677', '5,677', 'Con đã lấy 15 − 8 nhưng quên nhớ 1 sang hàng bên trái.', 'You did 15 − 8 but forgot to pay back the 1 you borrowed.')
      ], '5 không trừ được 8, lấy 15 − 8 = 7, viết 7 nhớ 1. 3 thêm 1 là 4; 0 không trừ được 4, lấy 10 − 4 = 6, viết 6 nhớ 1. 6 thêm 1 là 7; 2 không trừ được 7, lấy 12 − 7 = 5, viết 5 nhớ 1. 2 thêm 1 là 3; 7 − 3 = 4.', 'Right to left, borrowing each time: 15 − 8 = 7; 10 − 4 = 6; 12 − 7 = 5; 7 − 3 = 4.'),
      q('t3-library', 'real-world', 'Thư viện có 4 500 quyển sách. Các bạn mượn đi 1 250 quyển. Thư viện còn lại bao nhiêu quyển?', 'A library has 4,500 books. Children borrow 1,250. How many books are left?', [
        o('3 250 quyển', '3,250 books', 'Đúng rồi. 4 500 − 1 250 = 3 250.', 'Right. 4,500 − 1,250 = 3,250.', true),
        o('5 750 quyển', '5,750 books', 'Con làm phép cộng. Sách mượn đi thì số sách bớt đi, phải làm phép trừ.', 'You added. Books taken away means subtract.'),
        o('3 350 quyển', '3,350 books', 'Ở hàng chục, 0 không trừ được 5, con lại lấy 5 − 0. Phải lấy 10 − 5 = 5, viết 5 nhớ 1 sang hàng trăm.', 'In the tens, 0 − 5 does not work, so you did 5 − 0. Do 10 − 5 = 5 and borrow 1 from the hundreds.')
      ], 'Số sách còn lại là 4 500 − 1 250 = 3 250 (quyển).', 'Books left: 4,500 − 1,250 = 3,250.'),
      q('t3-missing', 'compute', '? − 1 800 = 2 700. Số ở dấu ? là số nào?', '? − 1,800 = 2,700. What number is the question mark?', [
        o('4 500', '4,500', 'Đúng rồi. Số bị trừ = hiệu + số trừ = 2 700 + 1 800.', 'Right. The first number = 2,700 + 1,800.', true),
        o('900', '900', 'Con lấy 2 700 − 1 800. Muốn tìm số bị trừ thì lấy hiệu cộng với số trừ.', 'You did 2,700 − 1,800. To find the number we subtract from, add: 2,700 + 1,800.'),
        o('3 500', '3,500', 'Con cộng đúng cách nhưng quên nhớ. 7 + 8 = 15, viết 5 nhớ 1 sang hàng nghìn.', 'Right idea, but you forgot to carry: 7 + 8 = 15, write 5, carry 1.')
      ], 'Muốn tìm số bị trừ, ta lấy hiệu cộng với số trừ, tức 2 700 + 1 800 = 4 500. Thử lại thấy 4 500 − 1 800 = 2 700.', 'Add back: 2,700 + 1,800 = 4,500. Check: 4,500 − 1,800 = 2,700.')
    ] },
    { title: { vi: 'Phần 4 · Nhân, chia (Bài 56–58)', en: 'Part 4 · Multiplying and dividing (Lessons 56–58)' }, items: [
      q('t3-mul', 'compute', '1 207 × 4 = ?', '1,207 × 4 = ?', [
        o('4 828', '4,828', 'Đúng rồi. 7 × 4 = 28, viết 8 nhớ 2.', 'Right. 7 × 4 = 28: write 8, carry 2.', true),
        o('4 808', '4,808', 'Con quên nhớ 2 từ 7 × 4 = 28 sang hàng chục. 0 × 4 thêm 2 bằng 2.', 'You forgot to carry the 2 from 7 × 4 = 28. 0 × 4 plus 2 is 2.'),
        o('1 211', '1,211', 'Con cộng 4 vào 1 207. Đề bài là phép nhân.', 'You added 4. The question is a multiplication.')
      ], 'Nhân từ phải sang trái, ta được 1 207 × 4 = 4 828.', 'Multiply right to left: 1,207 × 4 = 4,828.'),
      q('t3-trucks', 'real-world', 'Mỗi xe chở 1 250 kg gạo. Các xe trong hình chở tất cả bao nhiêu ki-lô-gam gạo?', 'Each truck carries 1,250 kg of rice. How much do all the trucks in the picture carry?', [
        o('3 750 kg', '3,750 kg', 'Đúng rồi. Có 3 xe nên 1 250 × 3 = 3 750.', 'Right. 3 trucks: 1,250 × 3 = 3,750.', true),
        o('1 253 kg', '1,253 kg', 'Con cộng 3 vào 1 250. Có 3 xe, mỗi xe 1 250 kg, phải nhân 1 250 × 3.', 'You added 3. There are 3 trucks of 1,250 kg each: 1,250 × 3.'),
        o('3 650 kg', '3,650 kg', 'Con quên nhớ. 5 × 3 = 15, viết 5 nhớ 1 sang hàng trăm.', 'You forgot to carry: 5 × 3 = 15, write 5, carry 1.')
      ], 'Đếm được 3 xe. Ta tính 1 250 × 3 = 3 750 (kg).', 'There are 3 trucks: 1,250 × 3 = 3,750 kg.',
        fig(figTrucks, 'Ba xe tải, thùng mỗi xe ghi 1 250 kg.', 'Three trucks, each marked 1,250 kg.')),
      q('t3-div', 'compute', '2 856 : 7 = ?', '2,856 ÷ 7 = ?', [
        o('408', '408', 'Đúng rồi. 28 : 7 = 4. Hạ 5, 5 bé hơn 7 nên viết 0. Hạ 6 được 56, 56 : 7 = 8.', 'Right. 28 ÷ 7 = 4; 5 ÷ 7 is 0; 56 ÷ 7 = 8.', true),
        o('48', '48', 'Con quên viết 0 ở thương. Hạ 5 xuống, 5 bé hơn 7 nên viết 0.', 'You left out the 0. Bring down 5: it is less than 7, so write 0.'),
        o('2 849', '2,849', 'Con trừ đi 7. Đề bài là phép chia cho 7.', 'You subtracted 7. The question divides by 7.')
      ], '2 856 : 7 = 408. Thử lại thấy 408 × 7 = 2 856.', '2,856 ÷ 7 = 408. Check: 408 × 7 = 2,856.'),
      q('t3-div-rem', 'compute', '1 250 : 4 = ?', '1,250 ÷ 4 = ?', [
        o('312 dư 2', '312 r 2', 'Đúng rồi. 4 × 312 = 1 248, còn dư 2.', 'Right. 4 × 312 = 1,248, remainder 2.', true),
        o('312', '312', 'Con quên số dư. 4 × 312 = 1 248, còn thừa 2.', 'You forgot the remainder. 4 × 312 = 1,248, so 2 is left.'),
        o('311 dư 6', '311 r 6', 'Số dư 6 lớn hơn số chia 4 nên còn chia tiếp được. Số dư phải bé hơn số chia.', 'A remainder of 6 is more than 4, so you can still divide. The remainder must be less than 4.')
      ], '1 250 : 4 = 312 dư 2. Thử lại thấy 312 × 4 + 2 = 1 250.', '1,250 ÷ 4 = 312 r 2. Check: 312 × 4 + 2 = 1,250.')
    ] }
  ];

  KL.mockExams.register({
    id: 'toan3-t2', course: 'toan3', grade: 3, month: 2, minutes: 30,
    title: { vi: 'Thi thử tháng 2 · Toán 3', en: 'February practice test · Grade 3 maths' },
    scope: { vi: 'Chủ đề 9 · Chu vi, diện tích (Bài 50–53) và Chủ đề 10 · Cộng, trừ, nhân, chia trong phạm vi 10 000 (Bài 54–58)', en: 'Topic 9 · Perimeter and area (Lessons 50–53) and Topic 10 · Operations within 10,000 (54–58)' },
    intro: [{ vi: 'Con nhìn kĩ số đo trên hình. Tính ra giấy nháp rồi mới chọn.', en: 'Look carefully at the measurements. Work it out on paper, then choose.' }],
    groups: groups
  });
})(typeof window === 'undefined' ? globalThis : window);
