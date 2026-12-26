/* Luyện kĩ năng Toán 8 học kì 1, phần hình học (chương III Tứ giác, chương IV Định lí Thalès): 12 kĩ năng, mỗi kĩ năng 2 câu
 * (de1 thông hiểu, de2 vận dụng), 24 câu, 2 bộ.
 * Tệp THUẦN DỮ LIỆU, cùng khuôn với drills/toan8-hinh-xac-suat.js: mỗi bộ là một trang luyện (js/drills.js), mỗi kĩ năng một nhóm.
 * Số liệu, tình huống tự soạn, không lấy của SGK, không trùng câu trong bài và đề ôn học kì 1. Dòng "lỗi" cạnh mỗi lựa chọn sai ghi lỗi của học sinh.
 * Hình: khung rộng 400, chữ cỡ 20, vẽ đúng tỉ lệ, chỉ có số, đơn vị và tên điểm (dùng chung cho vi và en), không ghi đáp số.
 * Kiểm: tests/drills-toan8-hinh-1.test.js (tính lại đáp số, đo hình).
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var INK = '#1e293b', SOFT = '#64748b', BLUE = '#2563eb', RED = '#dc2626', FILL = '#e0f2fe', FILL2 = '#bae6fd';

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
  function dot(P) { return '<circle cx="' + f(P[0]) + '" cy="' + f(P[1]) + '" r="4" fill="' + INK + '"/>'; }
  function toward(V, T, r) { var L = Math.hypot(T[0] - V[0], T[1] - V[1]); return [V[0] + (T[0] - V[0]) / L * r, V[1] + (T[1] - V[1]) / L * r]; }
  /** Kí hiệu góc vuông tại V (hai cạnh hướng về P và Q). */
  function right(V, P, Q) {
    var a = toward(V, P, 13), b = toward(V, Q, 13);
    return '<path d="M' + f(a[0]) + ' ' + f(a[1]) + ' L' + f(a[0] + b[0] - V[0]) + ' ' + f(a[1] + b[1] - V[1]) + ' L' + f(b[0]) + ' ' + f(b[1]) + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  }
  /** Cung góc trong tại V, đi từ tia VP đến tia VQ theo chiều ngược kim đồng hồ trên màn hình. */
  function arc(V, P, Q, r, color) {
    var a = toward(V, P, r), b = toward(V, Q, r);
    return '<path d="M' + f(a[0]) + ' ' + f(a[1]) + ' A' + r + ' ' + r + ' 0 0 0 ' + f(b[0]) + ' ' + f(b[1]) + '" fill="none" stroke="' + (color || BLUE) + '" stroke-width="2.5"/>';
  }
  /** Một gạch ngắn giữa đoạn PQ (kí hiệu hai đoạn bằng nhau). */
  function tick(P, Q) {
    var M = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2], L = Math.hypot(Q[0] - P[0], Q[1] - P[1]), ux = (Q[0] - P[0]) / L * 8, uy = (Q[1] - P[1]) / L * 8;
    return line([M[0] - uy, M[1] + ux], [M[0] + uy, M[1] - ux], { w: 2.5 });
  }
  /** Đường ghi kích thước nằm ngang, chữ ở dưới. */
  function dim(x1, x2, y, s) {
    return line([x1, y], [x2, y], { w: 2, color: SOFT }) + line([x1, y - 6], [x1, y + 6], { w: 2, color: SOFT }) + line([x2, y - 6], [x2, y + 6], { w: 2, color: SOFT }) + text([(x1 + x2) / 2, y + 24], s);
  }
  function at(P, Q, t) { return [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t]; }
  function svg(h, body, altVi, altEn) {
    return { svg: '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img">' + body + '</svg>', alt: { vi: altVi, en: altEn } };
  }

  var FIG = {};
  (function () {
    /* AB = 7, CD = 17: 15 đơn vị hình cho 1 cm. */
    var u = 15, y = 210, D = [70, y], C = [70 + 17 * u, y], A = [70 + 5 * u, 35], B = [A[0] + 7 * u, 35], H = [A[0], y];
    var s = poly([A, B, C, D], FILL) + line(A, H, { color: BLUE }) + right(H, A, C) + dot(H);
    s += text([A[0] - 14, 30], 'A') + text([B[0] + 14, 30], 'B') + text([C[0] + 16, y + 6], 'C') + text([D[0] - 16, y + 6], 'D') + text([H[0], y + 24], 'H');
    s += text([(A[0] + B[0]) / 2, 26], '7 cm') + text([110, y - 10], '?', { color: RED }) + dim(D[0], C[0], y + 40, '17 cm');
    FIG['m8-qu-isotrap-de1'] = svg(285, s, 'Hình thang cân ABCD có đáy nhỏ AB = 7 cm ở trên, đáy lớn CD = 17 cm ở dưới. Đường cao AH vuông góc với CD tại H, đoạn DH chưa biết.',
      'Isosceles trapezoid ABCD with short base AB = 7 cm on top and long base CD = 17 cm below. The height AH meets CD at a right angle at H; DH is unknown.');
  })();
  (function () {
    /* Vòm nửa hình tròn ghép từ 9 viên, mỗi viên chiếm 20° ở tâm O; viên ở đỉnh vòm tô đậm. */
    var O = [200, 200], R = 172, r = 112, s = line([14, 200], [386, 200], { w: 2, color: SOFT });
    function p(rad, deg) { var a = deg * Math.PI / 180; return [O[0] + rad * Math.cos(a), O[1] - rad * Math.sin(a)]; }
    for (var k = 0; k < 9; k++) s += poly([p(R, 20 * k), p(R, 20 * k + 20), p(r, 20 * k + 20), p(r, 20 * k)], k === 4 ? FILL2 : FILL);
    s += line(p(r, 80), O, { dash: true, w: 2, color: SOFT }) + line(p(r, 100), O, { dash: true, w: 2, color: SOFT }) + dot(O) + text([200, 224], 'O');
    s += arc(p(R, 100), p(r, 100), p(R, 80), 16, RED) + text([204, 66], '?', { color: RED });
    FIG['m8-qu-isotrap-de2'] = svg(235, s, 'Vòm cổng nửa vòng tròn tâm O ghép từ 9 viên đá hình thang cân bằng nhau, đáy lớn ở phía ngoài. Hai cạnh bên của viên trên cùng kéo dài gặp nhau tại O. Góc kề đáy lớn của viên này chưa biết.',
      'A semicircular arch with centre O made of 9 equal isosceles trapezoid stones, long bases on the outside. The legs of the top stone, extended, meet at O. The angle at its long base is unknown.');
  })();
  (function () {
    /* AB = 53, BC = AD = 61, suy ra AC = 96, BD = 62: 3,9 đơn vị hình cho 1 m. */
    var u = 3.9, c = (96 * 96 - 53 * 53 - 61 * 61) / (2 * 53 * 61), A = [38, 215];
    var B = [A[0] + 53 * c * u, 215 - 53 * Math.sqrt(1 - c * c) * u], D = [A[0] + 61 * u, 215], C = [B[0] + 61 * u, B[1]], O = at(A, C, 0.5);
    var s = poly([A, B, C, D], FILL) + line(O, C, { w: 2, color: SOFT }) + line(O, D, { w: 2, color: SOFT }) + line(A, O, { color: BLUE, w: 5 }) + line(O, B, { color: BLUE, w: 5 }) + dot(O);
    s += text([A[0] - 16, 228], 'A') + text([B[0] - 14, B[1] + 2], 'B') + text([C[0] + 16, C[1] + 4], 'C') + text([D[0] + 14, 230], 'D') + text([O[0] + 4, O[1] + 32], 'O') + text([70, 118], '53 m', { anchor: 'end' });
    FIG['m8-pa-props-de2'] = svg(242, s, 'Công viên hình bình hành ABCD, hai lối đi AC và BD cắt nhau tại O. Cạnh AB dài 53 m. Đường đi từ A qua O đến B được tô đậm.',
      'Parallelogram park ABCD with paths AC and BD crossing at O. Side AB is 53 m. The route from A through O to B is highlighted.');
  })();
  (function () {
    var A = [45, 215], B = [45, 25], C = [365, 215], M = at(B, C, 0.42), D = [45, M[1]], E = [M[0], 215];
    var s = poly([A, B, C], FILL) + line(D, M) + line(M, E) + line(A, M, { color: BLUE }) + line(D, E, { color: RED }) + right(A, B, C) + right(D, B, M) + right(E, M, C) + dot(M);
    s += text([30, 232], 'A') + text([28, 30], 'B') + text([382, 222], 'C') + text([M[0] + 14, M[1] - 8], 'M') + text([28, D[1] + 7], 'D') + text([E[0], 239], 'E');
    FIG['m8-rr-rect-de1'] = svg(250, s, 'Tam giác ABC vuông tại A, điểm M nằm trên cạnh BC. MD vuông góc với AB tại D, ME vuông góc với AC tại E. Hai đoạn AM và DE đã được nối.',
      'Triangle ABC with a right angle at A and M on side BC. MD is perpendicular to AB at D, ME is perpendicular to AC at E. Segments AM and DE are drawn.');
  })();
  (function () {
    /* AB = 300, BC = 120, DB = 100: 0,95 đơn vị hình cho 1 cm. */
    var u = 0.95, y = 150, A = [24, y], B = [24 + 300 * u, y], C = [B[0], y - 120 * u], D = [B[0] - 100 * u, y], E = [D[0], y - 80 * u];
    var s = poly([A, B, C], FILL) + line(D, E, { color: BLUE }) + right(D, E, A) + right(B, C, A) + dot(D) + dot(E);
    s += text([20, y - 14], 'A') + text([B[0] + 15, y + 6], 'B') + text([C[0] + 15, C[1] + 4], 'C') + text([D[0] - 26, y - 8], 'D') + text([E[0] - 8, E[1] - 12], 'E');
    s += text([B[0] + 10, y - 50], '120 cm', { anchor: 'start' }) + text([D[0] + 16, y - 32], '?', { color: RED }) + dim(D[0], B[0], y + 22, '100 cm') + dim(A[0], B[0], y + 70, '300 cm');
    FIG['m8-th-direct-de2'] = svg(255, s, 'Mặt cắt dốc trượt là tam giác ABC vuông tại B, AB = 300 cm nằm trên mặt đất, BC = 120 cm thẳng đứng. Cột chống DE thẳng đứng, D trên AB, E trên AC, DB = 100 cm, DE chưa biết.',
      'The ramp’s cross-section is triangle ABC with a right angle at B; AB = 300 cm lies on the ground and BC = 120 cm is vertical. The post DE is vertical, D on AB, E on AC, DB = 100 cm; DE is unknown.');
  })();
  (function () {
    /* Tam giác 20 · 19 · 17 (chu vi 56): 17 đơn vị hình cho 1 cm. */
    var u = 17, x = (17 * 17 + 20 * 20 - 19 * 19) / 40, B = [30, 270], C = [30 + 20 * u, 270], A = [30 + x * u, 270 - Math.sqrt(17 * 17 - x * x) * u], T = [A, B, C], s = '';
    [FILL, FILL2, '#fde68a'].forEach(function (c) { s += poly(T, c); T = [at(T[1], T[2], 0.5), at(T[2], T[0], 0.5), at(T[0], T[1], 0.5)]; });
    FIG['m8-ml-props-de2'] = svg(285, s, 'Ba tam giác lồng nhau. Đỉnh của tam giác thứ hai là trung điểm các cạnh của tam giác thứ nhất, đỉnh của tam giác thứ ba là trung điểm các cạnh của tam giác thứ hai.',
      'Three nested triangles. The vertices of the second are the midpoints of the sides of the first; the vertices of the third are the midpoints of the sides of the second.');
  })();
  (function () {
    /* AB = AC = 340, BC = 260: 0,64 đơn vị hình cho 1 cm. */
    var u = 0.64, y = 235, B = [200 - 130 * u, y], C = [200 + 130 * u, y], A = [200, y - Math.sqrt(340 * 340 - 130 * 130) * u], D = at(A, B, 0.5), E = at(A, C, 0.5);
    var s = poly([A, B, C], FILL) + poly([D, E, C, B], FILL2) + tick(A, D) + tick(D, B) + dot(D) + dot(E);
    s += text([200, A[1] - 10], 'A') + text([B[0] - 14, y + 8], 'B') + text([C[0] + 14, y + 8], 'C') + text([D[0] - 16, D[1] + 4], 'D') + text([E[0] + 16, E[1] + 4], 'E') + text([200, y + 25], '260 cm') + text([240, 78], '340 cm', { anchor: 'start' });
    FIG['m8-ml-use-de2'] = svg(270, s, 'Mặt trước lều là tam giác ABC, AC = 340 cm, BC = 260 cm. D là trung điểm của AB, E nằm trên AC, DE song song với BC. Phần DECB ở dưới được tô đậm.',
      'The front of the tent is triangle ABC with AC = 340 cm and BC = 260 cm. D is the midpoint of AB, E is on AC, DE is parallel to BC. The lower part DECB is shaded darker.');
  })();
  (function () {
    /* AB = 24, AC = 40, diện tích 400 nên sin A = 5/6; BC nằm ngang; 8 đơn vị hình cho 1 m. */
    var u = 8, a = Math.sqrt(24 * 24 + 40 * 40 - 2 * 24 * 40 * Math.sqrt(11) / 6), x = (24 * 24 + a * a - 40 * 40) / (2 * a), y = 230;
    var B = [80, y], C = [80 + a * u, y], A = [80 + x * u, y - Math.sqrt(24 * 24 - x * x) * u], D = at(B, C, 24 / 64);
    var s = poly([A, B, C], FILL) + poly([A, B, D], FILL2) + arc(A, B, D, 46) + arc(A, D, C, 54) + dot(D);
    s += text([A[0], A[1] - 12], 'A') + text([B[0] - 14, y + 8], 'B') + text([C[0] + 15, y + 8], 'C') + text([D[0], y + 25], 'D') + text([72, 140], '24 m', { anchor: 'end' }) + text([235, 120], '40 m', { anchor: 'start' });
    FIG['m8-ab-ratio-de2'] = svg(265, s, 'Khu vườn hình tam giác ABC, AB = 24 m, AC = 40 m. AD là đường phân giác của góc A, D nằm trên BC. Phần ABD được tô đậm.',
      'Triangular garden ABC with AB = 24 m and AC = 40 m. AD bisects angle A, with D on BC. Part ABD is shaded darker.');
  })();

  var GOAL = { vi: 'Mỗi kĩ năng có 2 câu, một câu kiểm tra con hiểu ý chính, một câu dùng ý đó vào tình huống mới.', en: 'Two questions per skill: one checks the main idea, one uses it in a new situation.' };
  var QU = 'm8-quadrilaterals', PA = 'm8-parallelogram', RR = 'm8-rect-rhombus-square', TH = 'm8-thales', ML = 'm8-midline', AB = 'm8-angle-bisector';

  KL.toan8Geometry1Drills = [
    { id: 'toan8-tu-giac', title: { vi: 'Toán 8 kì 1 · Tứ giác', en: 'Maths 8 term 1 · Quadrilaterals' }, goal: GOAL,
      reviews: [QU, PA, RR],
      levels: [
        { key: 'm8-qu-angles', title: { vi: 'Dùng tổng các góc của tứ giác', en: 'Using the angle sum of a quadrilateral' }, count: 2 },
        { key: 'm8-qu-isotrap', title: { vi: 'Dùng tính chất hình thang cân', en: 'Using properties of an isosceles trapezoid' }, count: 2 },
        { key: 'm8-pa-props', title: { vi: 'Dùng tính chất hình bình hành', en: 'Using properties of a parallelogram' }, count: 2 },
        { key: 'm8-pa-signs', title: { vi: 'Nhận biết hình bình hành', en: 'Recognising a parallelogram' }, count: 2 },
        { key: 'm8-rr-rect', title: { vi: 'Nhận biết và dùng hình chữ nhật', en: 'Recognising and using rectangles' }, count: 2 },
        { key: 'm8-rr-rhsq', title: { vi: 'Nhận biết và dùng hình thoi, hình vuông', en: 'Recognising and using rhombuses and squares' }, count: 2 }],
      questions: [
        q('m8-qu-angles-de1', 'compute', 'm8-qu-angles', QU,
          'Bốn góc của một tứ giác lồi lần lượt tỉ lệ với 1; 2; 4; 5. Góc lớn nhất của tứ giác bằng bao nhiêu độ?',
          'The four angles of a convex quadrilateral are in the ratio 1 : 2 : 4 : 5. How many degrees is the largest angle?',
          [
            o('75°', '75°', 'Kết quả này ứng với tổng bốn góc là 180°. Con kẻ một đường chéo, đếm số tam giác rồi tính lại tổng đó.', 'This matches an angle sum of 180°. Draw one diagonal, count the triangles and find the sum again.'), // lỗi: dùng tổng góc của tam giác
            o('72°', '72°', 'Phép chia 360° : 5 coi cả bốn góc chỉ gồm 5 phần. Con cộng số phần của cả bốn góc trước.', 'Dividing 360° by 5 treats all four angles as only 5 parts. Add the parts of all four angles first.'), // lỗi: chia cho 5 phần
            o('150°', '150°', 'Bốn góc có 1 + 2 + 4 + 5 = 12 phần, mỗi phần 360° : 12 = 30°, góc lớn nhất là 5 · 30° = 150°.', 'There are 1 + 2 + 4 + 5 = 12 parts of 360° ÷ 12 = 30° each, so the largest angle is 5 · 30° = 150°.', true),
            o('30°', '30°', 'Đây mới là số đo của một phần. Con xem góc lớn nhất gồm bao nhiêu phần như thế.', 'This is the size of just one part. See how many such parts make the largest angle.') // lỗi: dừng ở một phần
          ],
          'Tổng bốn góc của tứ giác là 360°. Chia thành 12 phần bằng nhau thì mỗi phần là 30°. Bốn góc là 30°, 60°, 120°, 150°, cộng lại đúng 360°.',
          'The four angles add up to 360°. Split into 12 equal parts, each part is 30°. The angles are 30°, 60°, 120° and 150°, which do add up to 360°.'),
        q('m8-qu-angles-de2', 'real-world', 'm8-qu-angles', QU,
          'Giả sử Khoa đo bốn góc của một mảnh đất phẳng hình tứ giác lồi và ghi 88°, 97°, 76°, 109°. Con nhận xét gì về bốn số đo này?',
          'Suppose Khoa measures the four angles of a flat plot shaped like a convex quadrilateral and writes 88°, 97°, 76° and 109°. What can you say about these four measurements?',
          [
            o('Đều có thể đúng, vì góc nào cũng nhỏ hơn 180°', 'They may all be right, as each is below 180°', 'Mỗi góc nhỏ hơn 180° là điều cần có, nhưng chưa đủ. Con cộng cả bốn góc rồi so với tổng góc của tứ giác.', 'Each angle must be below 180°, but that is not enough. Add all four and compare with the angle sum of a quadrilateral.'), // lỗi: chỉ xét từng góc
            o('Đều có thể đúng, vì mảnh đất không vuông vắn', 'They may all be right, as the plot is not a rectangle', 'Tứ giác lồi méo đến đâu thì tổng bốn góc vẫn không đổi. Con thử cộng bốn số đo lại.', 'However uneven a convex quadrilateral is, its angle sum stays the same. Try adding the four numbers.'), // lỗi: nghĩ tổng góc đổi theo hình dạng
            o('Số đo 109° chắc chắn sai, vì là góc tù', 'The 109° is surely wrong, as it is obtuse', 'Tứ giác lồi có thể có góc tù. Tổng bốn số đo cũng không cho biết riêng góc nào sai, con hãy tính tổng ấy.', 'A convex quadrilateral can have an obtuse angle. The total does not tell you which one is wrong either; work it out.'), // lỗi: cho rằng góc lớn nhất là góc sai
            o('Có ít nhất một số đo sai, vì tổng quá 360°', 'At least one is wrong, as they total over 360°', '88° + 97° + 76° + 109° = 370°, nhiều hơn 360° nên bốn số này không thể cùng đúng.', '88° + 97° + 76° + 109° = 370°, more than 360°, so the four numbers cannot all be right.', true)
          ],
          'Tổng bốn góc của tứ giác luôn là 360°, còn Khoa ghi được 370°. Vậy có ít nhất một góc đo sai, nhưng chưa biết là góc nào. Khoa nên đo lại cả bốn góc.',
          'The angles of a quadrilateral always total 360°, but Khoa has 370°. So at least one measurement is wrong, though we cannot tell which. He should measure all four again.'),
        q('m8-qu-isotrap-de1', 'compute', 'm8-qu-isotrap', QU,
          'Hình thang cân ABCD có AB // CD, AB = 7 cm, CD = 17 cm. Kẻ AH vuông góc với CD tại H như hình. Đoạn DH dài bao nhiêu?',
          'Isosceles trapezoid ABCD has AB // CD, AB = 7 cm and CD = 17 cm. AH is perpendicular to CD at H, as shown. How long is DH?',
          [
            o('10 cm', '10 cm', 'Hiệu 17 − 7 là tổng hai phần thừa ở hai đầu đáy lớn. Con kẻ thêm đường cao từ B để thấy phần còn lại.', 'The difference 17 − 7 covers the extra pieces at both ends of the long base. Draw the height from B to see the other piece.'), // lỗi: quên chia đôi
            o('5 cm', '5 cm', 'Kẻ thêm BK ⊥ CD thì HK = AB = 7 cm và DH = CK, nên DH = (17 − 7) : 2 = 5 cm.', 'Draw BK ⊥ CD. Then HK = AB = 7 cm and DH = CK, so DH = (17 − 7) ÷ 2 = 5 cm.', true),
            o('8,5 cm', '8.5 cm', 'Nửa đáy lớn tính từ D đến trung điểm của CD, còn H không phải trung điểm. Con xem H thẳng dưới điểm nào.', 'Half the long base runs from D to the midpoint of CD, but H is not that midpoint. See which point H is directly below.'), // lỗi: coi H là trung điểm CD
            o('12 cm', '12 cm', 'Kết quả này ứng với (17 + 7) : 2. Đoạn DH là phần đáy lớn thò ra, con xem nên cộng hay trừ hai đáy.', 'This matches (17 + 7) ÷ 2. DH is the part of the long base that sticks out; decide whether to add or subtract the bases.') // lỗi: cộng hai đáy
          ],
          'Kẻ BK vuông góc với CD tại K. ABKH là hình chữ nhật nên HK = 7 cm. Hai tam giác vuông AHD và BKC có AD = BC, D̂ = Ĉ nên bằng nhau, suy ra DH = CK = (17 − 7) : 2 = 5 cm.',
          'Draw BK perpendicular to CD at K. ABKH is a rectangle, so HK = 7 cm. Right triangles AHD and BKC have AD = BC and ∠D = ∠C, so they are congruent and DH = CK = (17 − 7) ÷ 2 = 5 cm.', FIG['m8-qu-isotrap-de1']),
        q('m8-qu-isotrap-de2', 'real-world', 'm8-qu-isotrap', QU,
          'Giả sử một vòm cổng được ghép từ 9 viên đá có mặt trước là những hình thang cân bằng nhau. Các cạnh bên kéo dài đều gặp nhau tại O, chín góc ở O bằng nhau và ghép thành góc bẹt. Góc kề **đáy lớn** của mỗi viên bằng bao nhiêu độ?',
          'Suppose an arch is built from 9 stones whose front faces are equal isosceles trapezoids. All the legs, when extended, meet at O, and the nine equal angles at O form a straight angle. How many degrees is each angle at the **long base** of a stone?',
          [
            o('80°', '80°', 'Góc ở O là 180° : 9 = 20°. Tam giác cân đỉnh O có góc ở đáy là (180° − 20°) : 2 = 80°.', 'The angle at O is 180° ÷ 9 = 20°. The isosceles triangle with apex O has base angles (180° − 20°) ÷ 2 = 80°.', true),
            o('100°', '100°', 'Đây là góc kề đáy nhỏ. Con nhìn xem đáy lớn nằm phía trong hay phía ngoài vòm.', 'This is the angle at the short base. Check whether the long base is on the inside or the outside of the arch.'), // lỗi: nhầm đáy lớn với đáy nhỏ
            o('160°', '160°', 'Đây là tổng hai góc ở đáy của tam giác cân đỉnh O. Con còn thiếu một bước vì hai góc ấy bằng nhau.', 'This is the sum of the two base angles of the isosceles triangle with apex O. They are equal, so one more step is needed.'), // lỗi: quên chia đôi
            o('20°', '20°', 'Đây là góc ở O giữa hai cạnh bên kéo dài. Con dùng góc này trong tam giác có đỉnh O và đáy là đáy lớn viên đá.', 'This is the angle at O between the extended legs. Use it in the triangle with apex O whose base is the long base of the stone.') // lỗi: dừng ở góc tại tâm
          ],
          'Kéo dài hai cạnh bên của một viên đá thì được tam giác đỉnh O, có góc ở O là 20°. Hai góc kề đáy lớn của hình thang cân bằng nhau, nên mỗi góc là (180° − 20°) : 2 = 80°.',
          'Extending the legs of one stone makes a triangle with a 20° angle at O. The two angles at the long base of an isosceles trapezoid are equal, so each is (180° − 20°) ÷ 2 = 80°.', FIG['m8-qu-isotrap-de2']),
        q('m8-pa-props-de1', 'compute', 'm8-pa-props', PA,
          'Hình bình hành ABCD có góc A gấp 3 lần góc B. Số đo góc C bằng bao nhiêu?',
          'In parallelogram ABCD, angle A is 3 times angle B. What is the size of angle C?',
          [
            o('45°', '45°', 'Đây là số đo góc B. Con xem trong hình bình hành, góc C đối diện với góc nào.', 'This is the size of angle B. See which angle is opposite angle C in the parallelogram.'), // lỗi: lấy góc kề thay góc đối
            o('60°', '60°', 'Phép chia 180° : 3 bỏ sót phần của góc B. Hai góc A và B gộp lại gồm bao nhiêu phần, con đếm lại nhé.', 'Dividing 180° by 3 leaves out the part that belongs to angle B. Count again how many parts angles A and B make together.'), // lỗi: chia cho 3 thay vì 4
            o('135°', '135°', 'Â + B̂ = 180° gồm 4 phần nên B̂ = 45°, Â = 135°. Góc C đối diện góc A nên Ĉ = 135°.', '∠A + ∠B = 180° makes 4 parts, so ∠B = 45° and ∠A = 135°. Angle C is opposite angle A, so ∠C = 135°.', true),
            o('270°', '270°', 'Góc của hình bình hành phải nhỏ hơn 180°. Tổng 360° là của cả bốn góc, con tìm tổng riêng của hai góc kề một cạnh.', 'An angle of a parallelogram must be below 180°. The total 360° belongs to all four angles; find the sum of two angles on one side.') // lỗi: coi A + B = 360°
          ],
          'Hai góc kề một cạnh của hình bình hành bù nhau, nên 3 · B̂ + B̂ = 180°, suy ra B̂ = 45°. Hai góc đối bằng nhau, nên Ĉ = Â = 135°.',
          'Two angles on the same side of a parallelogram add up to 180°, so 3 · ∠B + ∠B = 180° and ∠B = 45°. Opposite angles are equal, so ∠C = ∠A = 135°.'),
        q('m8-pa-props-de2', 'real-world', 'm8-pa-props', PA,
          'Giả sử một công viên hình bình hành ABCD có hai lối đi thẳng AC = 96 m và BD = 62 m, cắt nhau tại O. Cạnh AB dài 53 m. Đi từ A qua O rồi đến B xa hơn đi thẳng dọc cạnh AB bao nhiêu mét?',
          'Suppose a park is a parallelogram ABCD with straight paths AC = 96 m and BD = 62 m crossing at O. Side AB is 53 m. How many metres longer is it to walk from A through O to B than straight along AB?',
          [
            o('26 m', '26 m', 'OA = 96 : 2 = 48 m, OB = 62 : 2 = 31 m, nên đi vòng xa hơn 48 + 31 − 53 = 26 m.', 'OA = 96 ÷ 2 = 48 m and OB = 62 ÷ 2 = 31 m, so the detour is 48 + 31 − 53 = 26 m longer.', true),
            o('105 m', '105 m', 'Phép tính 96 + 62 − 53 dùng cả hai lối đi. Con nhìn hình xem từ A đến O là bao nhiêu phần của AC.', 'Working out 96 + 62 − 53 uses both whole paths. Look at the figure: what part of AC is the stretch from A to O?'), // lỗi: không chia đôi đường chéo nào
            o('74 m', '74 m', 'Phép tính 96 + 31 − 53 mới lấy nửa lối BD, còn lối AC vẫn để nguyên. Con xem lại điểm O nằm ở đâu trên AC.', 'Working out 96 + 31 − 53 halves BD but keeps all of AC. Check again where O lies on AC.'), // lỗi: chỉ chia đôi BD
            o('57 m', '57 m', 'Phép tính 48 + 62 − 53 mới lấy nửa lối AC, còn lối BD vẫn để nguyên. Con xem lại điểm O nằm ở đâu trên BD.', 'Working out 48 + 62 − 53 halves AC but keeps all of BD. Check again where O lies on BD.') // lỗi: chỉ chia đôi AC
          ],
          'Hai đường chéo của hình bình hành cắt nhau tại trung điểm mỗi đường, nên OA = 48 m, OB = 31 m. Đi qua O hết 79 m, xa hơn cạnh AB là 79 − 53 = 26 m.',
          'The diagonals of a parallelogram cut each other in half, so OA = 48 m and OB = 31 m. Going through O takes 79 m, which is 79 − 53 = 26 m more than AB.', FIG['m8-pa-props-de2']),
        q('m8-pa-signs-de1', 'explain', 'm8-pa-signs', PA,
          'Tứ giác lồi ABCD có hai đường chéo cắt nhau tại O. Các số đo (cm) nào cho biết ABCD là hình bình hành?',
          'The diagonals of convex quadrilateral ABCD meet at O. Which measurements (in cm) show that ABCD is a parallelogram?',
          [
            o('OA = 4, OB = 4, OC = 7, OD = 7', 'OA = 4, OB = 4, OC = 7, OD = 7', 'Ở đây OA = OB và OC = OD, là các đoạn trên hai đường chéo khác nhau. Con xét từng đường chéo xem O có là trung điểm không.', 'Here OA = OB and OC = OD, but those lie on different diagonals. Take each diagonal and check whether O is its midpoint.'), // lỗi: ghép cặp sai đường chéo
            o('OA = 4, OB = 7, OC = 7, OD = 4', 'OA = 4, OB = 7, OC = 7, OD = 4', 'Hai đường chéo cùng dài 11 cm, nhưng O không chia đôi chúng. Con so OA với OC, OB với OD.', 'Both diagonals are 11 cm long, but O does not halve them. Compare OA with OC and OB with OD.'), // lỗi: hai đường chéo bằng nhau là đủ
            o('OA = 4, OB = 5, OC = 4, OD = 7', 'OA = 4, OB = 5, OC = 4, OD = 7', 'O là trung điểm của AC rồi, nhưng còn một đường chéo nữa. Con so OB với OD.', 'O is the midpoint of AC, but there is one more diagonal. Compare OB with OD.'), // lỗi: chỉ kiểm một đường chéo
            o('OA = 4, OB = 7, OC = 4, OD = 7', 'OA = 4, OB = 7, OC = 4, OD = 7', 'OA = OC và OB = OD nên O là trung điểm của cả hai đường chéo.', 'OA = OC and OB = OD, so O is the midpoint of both diagonals.', true)
          ],
          'Tứ giác có hai đường chéo cắt nhau tại trung điểm mỗi đường là hình bình hành. Vì A, C là hai đầu của một đường chéo nên phải so OA với OC. Tương tự, con so OB với OD.',
          'A quadrilateral whose diagonals cut each other in half is a parallelogram. A and C are the ends of one diagonal, so compare OA with OC. In the same way, compare OB with OD.'),
        q('m8-pa-signs-de2', 'find-error', 'm8-pa-signs', PA,
          'Giả sử Phúc có hai thanh tre dài 40 cm và hai thanh dài 65 cm. Phúc nối bốn thanh đầu liền đầu thành một khung tứ giác lồi, rồi nói: “Khung này chắc chắn là hình bình hành.” Nhận xét nào đúng?',
          'Suppose Phuc has two 40 cm bamboo rods and two 65 cm rods. He joins the four rods end to end into a convex quadrilateral frame and says, “This frame must be a parallelogram.” Which comment is correct?',
          [
            o('Phúc đúng, vì khung có hai cặp thanh dài bằng nhau', 'He is right, as the frame has two pairs of equal rods', 'Có hai cặp bằng nhau thì chưa đủ, còn phải xem chúng nằm ở đâu. Con thử xếp hai thanh 40 cm chung một đầu.', 'Two equal pairs are not enough; their positions matter too. Try placing the two 40 cm rods so that they share an end.'), // lỗi: quên điều kiện "cạnh đối"
            o('Chưa chắc, vì hai thanh bằng nhau có thể kề nhau', 'Not certain, as the equal rods may be next to each other', 'Nếu hai thanh 40 cm nằm kề nhau thì khung có dạng cánh diều, không phải hình bình hành.', 'If the two 40 cm rods are next to each other, the frame is a kite, not a parallelogram.', true),
            o('Chưa chắc, vì phải có cả bốn thanh dài bằng nhau', 'Not certain, as all four rods must be equally long', 'Bốn cạnh bằng nhau là hình thoi, một trường hợp riêng của hình bình hành. Con nhớ lại dấu hiệu nhận biết theo các cạnh đối.', 'Four equal sides give a rhombus, just a special parallelogram. Recall the test that uses opposite sides.'), // lỗi: đòi điều kiện của hình thoi
            o('Chưa chắc, vì chưa đo xem khung có góc vuông không', 'Not certain, as he has not checked for a right angle', 'Hình bình hành không cần góc vuông. Con chú ý thứ tự các thanh khi nối thành khung.', 'A parallelogram does not need a right angle. Pay attention to the order in which the rods are joined.') // lỗi: đòi điều kiện của hình chữ nhật
          ],
          'Dấu hiệu nhận biết là các cạnh **đối** bằng nhau. Nối theo thứ tự 40, 65, 40, 65 thì được hình bình hành. Nối theo thứ tự 40, 40, 65, 65 thì các cạnh đối không bằng nhau.',
          'The test needs **opposite** sides to be equal. Joined in the order 40, 65, 40, 65, the rods make a parallelogram. In the order 40, 40, 65, 65, the opposite sides are not equal.'),
        q('m8-rr-rect-de1', 'explain', 'm8-rr-rect', RR,
          'Tam giác ABC vuông tại A, M là một điểm nằm giữa B và C. Kẻ MD ⊥ AB tại D, ME ⊥ AC tại E như hình. Biết AM = 13 cm. Độ dài DE bằng bao nhiêu?',
          'Triangle ABC has a right angle at A, and M lies between B and C. MD ⊥ AB at D and ME ⊥ AC at E, as shown. Given AM = 13 cm, how long is DE?',
          [
            o('13 cm', '13 cm', 'Tứ giác ADME có ba góc vuông nên là hình chữ nhật, hai đường chéo DE và AM bằng nhau.', 'ADME has three right angles, so it is a rectangle and its diagonals DE and AM are equal.', true),
            o('6,5 cm', '6.5 cm', 'Nửa đường chéo là khoảng cách từ giao điểm hai đường chéo đến một đỉnh. Con xem DE là nửa đường chéo hay cả đường chéo.', 'Half a diagonal is the distance from the crossing point to a vertex. Decide whether DE is half a diagonal or a whole one.'), // lỗi: lấy nửa đường chéo
            o('26 cm', '26 cm', 'DE nằm gọn trong tứ giác ADME nên không thể dài gấp đôi AM. Con tìm xem ADME có mấy góc vuông.', 'DE fits inside ADME, so it cannot be twice as long as AM. Find out how many right angles ADME has.'), // lỗi: nhân đôi
            o('Chưa tính được, vì không biết M ở đâu trên BC', 'Not known, as we are not told where M is on BC', 'M ở chỗ khác thì hình đổi, nhưng có điều vẫn giữ nguyên. Con xét các góc của tứ giác ADME trước.', 'Moving M changes the picture, but something stays the same. Look at the angles of ADME first.') // lỗi: cho rằng thiếu dữ kiện
          ],
          'Tứ giác ADME có góc A, góc D, góc E vuông nên là hình chữ nhật. Hai đường chéo của hình chữ nhật bằng nhau, vậy DE = AM = 13 cm, dù M nằm ở đâu giữa B và C.',
          'In ADME, the angles at A, D and E are right angles, so it is a rectangle. The diagonals of a rectangle are equal, so DE = AM = 13 cm wherever M lies between B and C.', FIG['m8-rr-rect-de1']),
        q('m8-rr-rect-de2', 'real-world', 'm8-rr-rect', RR,
          'Giả sử bác Năm căng dây làm móng nhà thành tứ giác lồi ABCD. Bác đo được AB = CD = 12 m và hai đường chéo AC = BD = 13 m. Chỉ có thước dây, bác cần làm gì để biết chắc móng nhà là hình chữ nhật?',
          'Suppose Mr Nam sets out a house foundation with string as convex quadrilateral ABCD. He measures AB = CD = 12 m and diagonals AC = BD = 13 m. With only a tape measure, what must he do to be sure it is a rectangle?',
          [
            o('Không cần đo thêm, vì hai đường chéo đã bằng nhau', 'Nothing more, because the diagonals are equal', 'Hình thang cân cũng có hai đường chéo bằng nhau. Con thử vẽ hình thang cân có hai cạnh bên là AB và CD.', 'An isosceles trapezoid also has equal diagonals. Try drawing one whose legs are AB and CD.'), // lỗi: hai đường chéo bằng nhau là đủ
            o('Không cần đo thêm, vì đã có hai cạnh đối bằng nhau', 'Nothing more, because two opposite sides are equal', 'Mới có một cặp cạnh đối bằng nhau thì chưa chắc là hình bình hành. Con nghĩ xem còn thiếu cặp cạnh nào.', 'One pair of equal opposite sides does not even guarantee a parallelogram. Think about which pair is missing.'), // lỗi: một cặp cạnh đối bằng nhau là đủ
            o('Đo AB và BC xem hai cạnh này có bằng nhau không', 'Measure AB and BC to see whether they are equal', 'Hai cạnh kề bằng nhau là điều cần để thành hình vuông. Con tìm điều kiện để ABCD là hình bình hành trước.', 'Equal adjacent sides matter for a square. First find a condition that makes ABCD a parallelogram.'), // lỗi: nhầm sang dấu hiệu hình vuông
            o('Đo AD và BC xem hai cạnh này có bằng nhau không', 'Measure AD and BC to see whether they are equal', 'Nếu AD = BC thì ABCD là hình bình hành có hai đường chéo bằng nhau, tức là hình chữ nhật.', 'If AD = BC, ABCD is a parallelogram with equal diagonals, which is a rectangle.', true)
          ],
          'Các số đã đo vẫn có thể là của một hình thang cân có hai cạnh bên AB, CD. Khi thêm AD = BC, các cạnh đối bằng nhau nên ABCD là hình bình hành. Hình bình hành có hai đường chéo bằng nhau là hình chữ nhật.',
          'The numbers so far could also fit an isosceles trapezoid with legs AB and CD. With AD = BC as well, opposite sides are equal, so ABCD is a parallelogram. A parallelogram with equal diagonals is a rectangle.'),
        q('m8-rr-rhsq-de1', 'compute', 'm8-rr-rhsq', RR,
          'Hình thoi ABCD có góc ABC bằng 116°. Số đo góc BAC bằng bao nhiêu?',
          'In rhombus ABCD, angle ABC is 116°. What is the size of angle BAC?',
          [
            o('58°', '58°', 'Đây là nửa góc ABC, tức là góc giữa BA và đường chéo BD. Con tìm góc nằm ở đỉnh A.', 'This is half of angle ABC, the angle between BA and diagonal BD. Find the angle at vertex A instead.'), // lỗi: chia đôi góc B
            o('64°', '64°', 'Đây là cả góc BAD. Con xem đường chéo AC chia góc này thành hai phần thế nào.', 'This is the whole angle BAD. See how diagonal AC splits it.'), // lỗi: quên chia đôi
            o('32°', '32°', 'Góc BAD là 180° − 116° = 64°. Đường chéo AC chia đôi góc này nên góc BAC bằng 32°.', 'Angle BAD is 180° − 116° = 64°. Diagonal AC halves it, so angle BAC is 32°.', true),
            o('45°', '45°', 'Đường chéo tạo với cạnh góc 45° khi hình thoi là hình vuông. Con kiểm tra lại góc của hình thoi trong đề.', 'A diagonal makes 45° with a side when the rhombus is a square. Check the angle of the rhombus in the question.') // lỗi: coi hình thoi là hình vuông
          ],
          'Hai góc kề một cạnh của hình thoi bù nhau nên góc BAD bằng 64°. Đường chéo AC là đường phân giác của góc A nên góc BAC bằng 32°. Thử lại, tam giác ABC cân tại B có 116° + 32° + 32° = 180°.',
          'Two angles on one side of a rhombus add up to 180°, so angle BAD is 64°. Diagonal AC bisects angle A, so angle BAC is 32°. Check: triangle ABC is isosceles at B and 116° + 32° + 32° = 180°.'),
        q('m8-rr-rhsq-de2', 'real-world', 'm8-rr-rhsq', RR,
          'Giả sử Vy có một tờ giấy hình chữ nhật ABCD. Vy gấp cho cạnh AB nằm chồng dọc theo cạnh AD rồi mở ra, thấy nếp gấp đi qua đúng đỉnh C. Vy kết luận được gì về tờ giấy?',
          'Suppose Vy has a rectangular sheet of paper ABCD. She folds it so that side AB lies along side AD, opens it, and sees that the crease passes exactly through vertex C. What can she conclude about the sheet?',
          [
            o('Là hình vuông, vì AC chia tờ giấy thành hai nửa bằng nhau', 'It is a square, as AC cuts the sheet into two equal halves', 'Đường chéo của hình chữ nhật nào cũng chia hình thành hai tam giác bằng nhau. Con xem nếp gấp chia góc A thế nào.', 'A diagonal cuts any rectangle into two congruent triangles. See what the crease does to angle A.'), // lỗi: đúng tên hình, sai lí do
            o('Là hình vuông, vì đường chéo AC chia đôi góc A', 'It is a square, as diagonal AC bisects angle A', 'Khi AB chồng lên AD, nếp gấp chia đôi góc A. Hình chữ nhật có đường chéo là phân giác của một góc là hình vuông.', 'When AB lies on AD, the crease bisects angle A. A rectangle whose diagonal bisects an angle is a square.', true),
            o('Chưa kết luận được, vì giấy hình chữ nhật nào cũng gấp được thế', 'Nothing new, as any rectangular sheet folds like that', 'Con thử gấp như vậy với một tờ giấy A4 rồi xem nếp gấp có đi qua đỉnh đối diện không.', 'Try the same fold with a sheet of A4 paper and see whether the crease reaches the opposite vertex.'), // lỗi: tưởng nếp gấp luôn đi qua C
            o('Chưa kết luận được, vì phải đo thêm hai đường chéo', 'Nothing new, as she must measure both diagonals', 'Hình chữ nhật nào cũng có hai đường chéo bằng nhau nên đo thêm không giúp gì. Con khai thác nếp gấp ở góc A.', 'Every rectangle has equal diagonals, so measuring them does not help. Use what the crease does at angle A.') // lỗi: nhầm dấu hiệu từ hình thoi
          ],
          'Nếp gấp là đường phân giác của góc A và cũng là đường chéo AC. Góc BAC bằng 45° nên tam giác ABC vuông cân tại B, AB = BC. Hình chữ nhật có hai cạnh kề bằng nhau là hình vuông.',
          'The crease bisects angle A and is also diagonal AC. Angle BAC is 45°, so triangle ABC is right and isosceles at B, and AB = BC. A rectangle with two equal adjacent sides is a square.')
      ] },
    { id: 'toan8-dinh-li-thales', title: { vi: 'Toán 8 kì 1 · Định lí Thalès, đường trung bình, đường phân giác', en: 'Maths 8 term 1 · Thales’ theorem, midlines and angle bisectors' }, goal: GOAL,
      reviews: [TH, ML, AB],
      levels: [
        { key: 'm8-th-direct', title: { vi: 'Tính độ dài bằng định lí Thalès', en: 'Finding lengths with Thales’ theorem' }, count: 2 },
        { key: 'm8-th-converse', title: { vi: 'Dùng định lí Thalès đảo', en: 'Using the converse of Thales’ theorem' }, count: 2 },
        { key: 'm8-ml-props', title: { vi: 'Hiểu tính chất đường trung bình', en: 'Understanding the midline of a triangle' }, count: 2 },
        { key: 'm8-ml-use', title: { vi: 'Dùng đường trung bình để giải bài toán', en: 'Solving problems with midlines' }, count: 2 },
        { key: 'm8-ab-ratio', title: { vi: 'Tính toán với đường phân giác', en: 'Calculating with an angle bisector' }, count: 2 },
        { key: 'm8-ab-reason', title: { vi: 'Lập luận với đường phân giác', en: 'Reasoning with an angle bisector' }, count: 2 }],
      questions: [
        q('m8-th-direct-de1', 'compute', 'm8-th-direct', TH,
          'Tam giác DEF có M thuộc DE, N thuộc DF và MN // EF. Biết DE = 20 cm, DM = 8 cm, DF = 25 cm. Độ dài NF bằng bao nhiêu?',
          'In triangle DEF, M is on DE, N is on DF and MN // EF. Given DE = 20 cm, DM = 8 cm and DF = 25 cm, how long is NF?',
          [
            o('10 cm', '10 cm', 'Đây là độ dài DN. Con đọc lại xem đề hỏi đoạn nào trên cạnh DF.', 'This is the length of DN. Read again which part of DF the question asks for.'), // lỗi: dừng ở DN
            o('15 cm', '15 cm', 'DN / DF = DM / DE = 8 / 20 nên DN = 10 cm, suy ra NF = 25 − 10 = 15 cm.', 'DN / DF = DM / DE = 8 / 20, so DN = 10 cm and NF = 25 − 10 = 15 cm.', true),
            o('13 cm', '13 cm', 'Phép tính 25 − 12 lấy hiệu trên cạnh này áp sang cạnh kia. Định lí Thalès cho hai tỉ số bằng nhau, con lập tỉ lệ thức.', 'Working out 25 − 12 carries a difference from one side to the other. Thales’ theorem gives equal ratios, so set up a proportion.'), // lỗi: dùng hiệu
            o('17 cm', '17 cm', 'Phép trừ 25 − 8 coi DN dài bằng DM. Hai đoạn này nằm trên hai cạnh dài khác nhau, con tính DN trước.', 'Subtracting 25 − 8 treats DN as equal to DM. They lie on sides of different lengths, so find DN first.') // lỗi: coi DN = DM
          ],
          'Vì MN // EF nên theo định lí Thalès, DM / DE = DN / DF, tức là 8 / 20 = DN / 25. Vậy DN = 10 cm và NF = 15 cm.',
          'Since MN // EF, Thales’ theorem gives DM / DE = DN / DF, that is 8 / 20 = DN / 25. So DN = 10 cm and NF = 15 cm.'),
        q('m8-th-direct-de2', 'real-world', 'm8-th-direct', TH,
          'Giả sử hình vẽ là mặt cắt một dốc trượt ván. Đáy AB dài 300 cm nằm trên mặt đất, đầu dốc C cao 120 cm. Người thợ đặt cột chống DE thẳng đứng, cách thành đứng BC một đoạn DB = 100 cm. Cột DE cao bao nhiêu?',
          'Suppose the figure shows the cross-section of a skate ramp. The base AB is 300 cm along the ground and the top C is 120 cm high. A worker puts a vertical post DE at a distance DB = 100 cm from the vertical end BC. How tall is the post DE?',
          [
            o('40 cm', '40 cm', 'Phép tính 120 · 100 / 300 dùng DB. Tam giác nhỏ có đỉnh A, D, E nên cạnh của nó trên mặt đất là đoạn khác, con tìm lại.', 'Working out 120 · 100 / 300 uses DB. The small triangle has vertices A, D and E, so its side on the ground is another segment. Find it.'), // lỗi: DB/AB
            o('60 cm', '60 cm', 'Phép tính 120 · 100 / 200 dùng tỉ số DB / AD. Con so hai đoạn cùng tính từ A là AD và AB.', 'Working out 120 · 100 / 200 uses the ratio DB / AD. Compare the two lengths measured from A, which are AD and AB.'), // lỗi: DB/AD
            o('80 cm', '80 cm', 'AD = 300 − 100 = 200 cm. Vì DE // BC nên DE / BC = AD / AB = 200 / 300, suy ra DE = 80 cm.', 'AD = 300 − 100 = 200 cm. Since DE // BC, DE / BC = AD / AB = 200 / 300, so DE = 80 cm.', true),
            o('20 cm', '20 cm', 'Đi ngang 100 cm không có nghĩa là dốc thấp đi 100 cm. Chiều cao thay đổi theo tỉ số, con so AD với AB.', 'Moving 100 cm sideways does not lower the ramp by 100 cm. The height changes by a ratio, so compare AD with AB.') // lỗi: trừ 120 − 100
          ],
          'DE và BC cùng vuông góc với mặt đất nên DE // BC. Theo hệ quả của định lí Thalès, DE / BC = AD / AB = 200 / 300 = 2 / 3. Vậy DE = 120 · 2 / 3 = 80 cm.',
          'DE and BC are both perpendicular to the ground, so DE // BC. By the corollary of Thales’ theorem, DE / BC = AD / AB = 200 / 300 = 2 / 3. So DE = 120 · 2 / 3 = 80 cm.', FIG['m8-th-direct-de2']),
        q('m8-th-converse-de1', 'explain', 'm8-th-converse', TH,
          'Tam giác ABC có D thuộc cạnh AB, E thuộc cạnh AC. Các số đo (cm) nào cho biết DE // BC?',
          'In triangle ABC, D is on side AB and E is on side AC. Which measurements (in cm) show that DE // BC?',
          [
            o('AD = 4, DB = 6, AE = 6, EC = 9', 'AD = 4, DB = 6, AE = 6, EC = 9', 'AD / DB = 4 / 6 và AE / EC = 6 / 9 cùng bằng 2 / 3, nên DE // BC theo định lí Thalès đảo.', 'AD / DB = 4 / 6 and AE / EC = 6 / 9 both equal 2 / 3, so DE // BC by the converse of Thales’ theorem.', true),
            o('AD = 4, DB = 6, AE = 6, EC = 8', 'AD = 4, DB = 6, AE = 6, EC = 8', 'Mỗi cạnh đều có đoạn sau dài hơn đoạn trước 2 cm, nhưng định lí cần tỉ số. Con so 4 / 6 với 6 / 8.', 'On each side the second part is 2 cm longer, but the theorem needs ratios. Compare 4 / 6 with 6 / 8.'), // lỗi: so hiệu
            o('AD = 4, DB = 6, AE = 9, EC = 6', 'AD = 4, DB = 6, AE = 9, EC = 6', 'Hai tỉ số AD / DB và EC / AE bằng nhau, nhưng một tỉ số bị viết ngược. Con lấy cả hai tỉ số tính từ đỉnh A.', 'AD / DB equals EC / AE, but one of these ratios is upside down. Take both ratios starting from vertex A.'), // lỗi: viết ngược một tỉ số
            o('AD = 4, DB = 6, AE = 6, AC = 9', 'AD = 4, DB = 6, AE = 6, AC = 9', 'Ở đây DB là một phần của AB, còn AC là cả cạnh. Con tính EC rồi so hai tỉ số cùng loại.', 'Here DB is a part of AB, while AC is a whole side. Find EC, then compare ratios of the same kind.') // lỗi: lẫn đoạn thành phần với cả cạnh
          ],
          'Muốn dùng định lí Thalès đảo, con so hai tỉ số viết cùng một kiểu, chẳng hạn AD / DB với AE / EC. Chỉ bộ 4, 6, 6, 9 cho hai tỉ số bằng nhau.',
          'To use the converse of Thales’ theorem, compare two ratios written the same way, such as AD / DB and AE / EC. Only 4, 6, 6, 9 gives equal ratios.'),
        q('m8-th-converse-de2', 'find-error', 'm8-th-converse', TH,
          'Giả sử Quân lắp thanh DE vào khung tam giác ABC, D trên AB, E trên AC. Quân đo AB = 90 cm, AD = 30 cm, BC = 60 cm, DE = 20 cm rồi nói: “AD / AB = DE / BC = 1 / 3 nên DE // BC.” Nhận xét nào đúng?',
          'Suppose Quan fits a bar DE into a triangular frame ABC, with D on AB and E on AC. He measures AB = 90 cm, AD = 30 cm, BC = 60 cm and DE = 20 cm, then says, “AD / AB = DE / BC = 1 / 3, so DE // BC.” Which comment is correct?',
          [
            o('Quân đúng, vì hai tỉ số ấy bằng nhau', 'He is right, as those two ratios are equal', 'Hai tỉ số bằng nhau thật, nhưng DE không nằm trên cạnh nào của tam giác. Con xem định lí Thalès đảo cần tỉ số trên những cạnh nào.', 'The ratios are equal, but DE does not lie on a side of the triangle. Check which sides the converse of Thales’ theorem uses.'), // lỗi: dùng đảo của hệ quả
            o('Quân sai, vì tỉ số DE / BC bằng 3 chứ không bằng 1 / 3', 'He is wrong, as DE / BC is 3, not 1 / 3', 'DE / BC = 20 / 60 nên phép tính của Quân không sai. Con xem lại định lí mà Quân đã dùng.', 'DE / BC = 20 / 60, so his arithmetic is fine. Look again at the theorem he used.'), // lỗi: nghi phép tính đúng
            o('Chưa đủ, vì Quân phải đo thêm đoạn DB trên cạnh AB', 'Not enough, as he must also measure DB on side AB', 'DB = 90 − 30 đã tính được từ số đo có sẵn. Con tìm xem cạnh nào chưa có số đo.', 'DB = 90 − 30 already follows from his numbers. Look for the side that has no measurements yet.'), // lỗi: đòi dữ kiện suy ra được
            o('Chưa đủ, vì cần so AD / AB với AE / AC', 'Not enough, as AD / AB must be compared with AE / AC', 'Định lí Thalès đảo dùng tỉ số trên hai cạnh AB và AC. Quân chưa đo gì trên AC.', 'The converse of Thales’ theorem uses ratios on the two sides AB and AC. He has not measured anything on AC.', true)
          ],
          'Tỉ số DE / BC không đủ để suy ra song song. Ví dụ AC = 75 cm thì E cách A 25 cm hoặc 20 cm đều cho DE = 20 cm, nhưng chỉ khi AE = 25 cm mới có AE / AC = 1 / 3 và DE // BC.',
          'The ratio DE / BC is not enough to prove parallel lines. For example, if AC = 75 cm, both AE = 25 cm and AE = 20 cm give DE = 20 cm, but only AE = 25 cm gives AE / AC = 1 / 3 and DE // BC.'),
        q('m8-ml-props-de1', 'explain', 'm8-ml-props', ML,
          'Tam giác MNP có I là trung điểm của MN, K là trung điểm của MP. Biết góc MIK bằng 52°. Số đo góc MNP bằng bao nhiêu?',
          'In triangle MNP, I is the midpoint of MN and K is the midpoint of MP. Angle MIK is 52°. What is the size of angle MNP?',
          [
            o('26°', '26°', 'Đường trung bình bằng nửa cạnh thứ ba, nhưng góc thì không giảm một nửa. Con xem IK và NP có quan hệ gì.', 'A midline is half the third side, but angles are not halved. See how IK and NP are related.'), // lỗi: lấy nửa góc
            o('52°', '52°', 'IK là đường trung bình nên IK // NP. Hai góc MIK và MNP ở vị trí đồng vị nên bằng nhau.', 'IK is a midline, so IK // NP. Angles MIK and MNP are corresponding angles, so they are equal.', true),
            o('104°', '104°', 'NP dài gấp đôi IK, nhưng góc không gấp đôi theo. Con dùng quan hệ song song của IK và NP.', 'NP is twice as long as IK, but the angle does not double. Use the fact that IK and NP are parallel.'), // lỗi: nhân đôi góc
            o('128°', '128°', 'Đây là góc NIK, kề bù với góc MIK. Con xem góc MNP ở vị trí nào so với góc MIK.', 'This is angle NIK, which forms a straight angle with MIK. See how angle MNP is placed relative to angle MIK.') // lỗi: lấy góc bù
          ],
          'IK nối trung điểm hai cạnh nên là đường trung bình, IK // NP. Hai góc MIK và MNP đồng vị, nên góc MNP cũng bằng 52°. Đường trung bình làm cạnh ngắn đi một nửa, còn góc vẫn giữ nguyên.',
          'IK joins the midpoints of two sides, so it is a midline and IK // NP. Angles MIK and MNP are corresponding, so angle MNP is also 52°. The midline halves the length, but the angle stays the same.'),
        q('m8-ml-props-de2', 'real-world', 'm8-ml-props', ML,
          'Giả sử Chi vẽ một tam giác có chu vi 56 cm. Chi nối trung điểm ba cạnh để được tam giác thứ hai, rồi làm như vậy với tam giác thứ hai để được tam giác thứ ba. Chi dán dây màu theo viền cả ba tam giác. Cần ít nhất bao nhiêu xăng-ti-mét dây?',
          'Suppose Chi draws a triangle with perimeter 56 cm. She joins the midpoints of its sides to get a second triangle, then does the same with the second to get a third. She glues coloured string along the edges of all three triangles. What is the least length of string she needs, in centimetres?',
          [
            o('84 cm', '84 cm', 'Kết quả 56 + 28 mới tính hai tam giác. Con đọc lại xem Chi dán dây quanh bao nhiêu tam giác.', 'The sum 56 + 28 covers only two triangles. Read again how many triangles get string.'), // lỗi: bỏ sót tam giác thứ ba
            o('168 cm', '168 cm', 'Phép nhân 3 · 56 coi ba tam giác có chu vi bằng nhau. Con xem cạnh tam giác trong bằng bao nhiêu phần cạnh tam giác ngoài.', 'Working out 3 · 56 treats all three perimeters as equal. See what fraction of the outer sides the inner sides are.'), // lỗi: chu vi không đổi
            o('73,5 cm', '73.5 cm', 'Kết quả này ứng với việc mỗi lần chu vi còn một phần tư. Một phần tư là của diện tích, con tính lại cho độ dài.', 'This matches a perimeter that drops to one quarter each time. One quarter applies to area; work it out again for lengths.'), // lỗi: dùng tỉ số diện tích
            o('98 cm', '98 cm', 'Mỗi lần nối trung điểm, chu vi còn một nửa, nên cần 56 + 28 + 14 = 98 cm.', 'Each time the midpoints are joined, the perimeter halves, so she needs 56 + 28 + 14 = 98 cm.', true)
          ],
          'Mỗi cạnh của tam giác trong là một đường trung bình của tam giác ngoài, nên bằng nửa cạnh tương ứng. Ba chu vi lần lượt là 56 cm, 28 cm, 14 cm, tổng là 98 cm.',
          'Each side of an inner triangle is a midline of the outer one, so it is half as long. The perimeters are 56 cm, 28 cm and 14 cm, which add up to 98 cm.', FIG['m8-ml-props-de2']),
        q('m8-ml-use-de1', 'compute', 'm8-ml-use', ML,
          'Tứ giác lồi ABCD có hai đường chéo AC = 18 cm, BD = 26 cm. Gọi M, N, P, Q lần lượt là trung điểm của AB, BC, CD, DA. Chu vi tứ giác MNPQ bằng bao nhiêu?',
          'Convex quadrilateral ABCD has diagonals AC = 18 cm and BD = 26 cm. M, N, P and Q are the midpoints of AB, BC, CD and DA in that order. What is the perimeter of MNPQ?',
          [
            o('22 cm', '22 cm', 'Tổng 9 + 13 mới là hai cạnh kề nhau. Con xem tứ giác MNPQ có tất cả bao nhiêu cạnh.', 'The sum 9 + 13 covers only two adjacent sides. Count all the sides of MNPQ.'), // lỗi: chỉ cộng hai cạnh
            o('88 cm', '88 cm', 'Kết quả này ứng với các cạnh MNPQ dài bằng đường chéo. Con xét tam giác ABC xem MN là đoạn gì.', 'This matches sides of MNPQ as long as the diagonals. Look at triangle ABC and see what kind of segment MN is.'), // lỗi: quên lấy nửa
            o('44 cm', '44 cm', 'MN = PQ = 18 : 2 = 9 cm và NP = QM = 26 : 2 = 13 cm, nên chu vi là 2 · (9 + 13) = 44 cm.', 'MN = PQ = 18 ÷ 2 = 9 cm and NP = QM = 26 ÷ 2 = 13 cm, so the perimeter is 2 · (9 + 13) = 44 cm.', true),
            o('36 cm', '36 cm', 'Phép nhân 4 · 9 coi bốn cạnh đều bằng nửa AC. Con xét tam giác BCD để tìm riêng cạnh NP.', 'Working out 4 · 9 treats all four sides as half of AC. Look at triangle BCD to find side NP separately.') // lỗi: coi MNPQ là hình thoi
          ],
          'MN và PQ là đường trung bình của hai tam giác ABC và CDA nên cùng bằng nửa AC, là 9 cm. NP và QM cùng bằng nửa BD, là 13 cm. Chu vi MNPQ là 9 + 13 + 9 + 13 = 44 cm.',
          'MN and PQ are midlines of triangles ABC and CDA, so each is half of AC, 9 cm. NP and QM are each half of BD, 13 cm. The perimeter is 9 + 13 + 9 + 13 = 44 cm.'),
        q('m8-ml-use-de2', 'real-world', 'm8-ml-use', ML,
          'Giả sử mặt trước một chiếc lều là tam giác ABC có AB = AC = 340 cm, BC = 260 cm. Người thợ căng dây từ trung điểm D của AB, song song với BC, đến điểm E trên AC. Bác viền ruy băng quanh **phần dưới DECB**. Cần bao nhiêu xăng-ti-mét ruy băng?',
          'Suppose the front of a tent is triangle ABC with AB = AC = 340 cm and BC = 260 cm. A worker runs a string from the midpoint D of AB, parallel to BC, to a point E on AC. Ribbon goes all around the **lower part DECB**. How many centimetres of ribbon are needed?',
          [
            o('730 cm', '730 cm', 'E là trung điểm của AC nên DE = 130 cm, DB = EC = 170 cm, tổng là 130 + 170 + 260 + 170 = 730 cm.', 'E is the midpoint of AC, so DE = 130 cm and DB = EC = 170 cm; the total is 130 + 170 + 260 + 170 = 730 cm.', true),
            o('600 cm', '600 cm', 'Kết quả này mới gồm DB, BC, CE. Con đi một vòng quanh phần DECB xem còn thiếu cạnh nào.', 'This covers only DB, BC and CE. Trace all the way around DECB and see which side is missing.'), // lỗi: quên DE
            o('860 cm', '860 cm', 'Kết quả này coi DE dài bằng BC. Hai đoạn chỉ song song thôi, con so sánh độ dài của chúng.', 'This treats DE as being as long as BC. They are only parallel, so compare their lengths.'), // lỗi: DE = BC
            o('940 cm', '940 cm', 'Đây là chu vi cả tam giác ABC. Con chỉ tính những cạnh bao quanh phần tô đậm trong hình.', 'This is the perimeter of the whole triangle ABC. Count only the sides around the darker part of the figure.') // lỗi: lấy chu vi tam giác lớn
          ],
          'Đường thẳng qua trung điểm D của AB và song song với BC thì đi qua trung điểm E của AC. Vậy DE là đường trung bình, DE = 260 : 2 = 130 cm. Ruy băng dài 170 + 260 + 170 + 130 = 730 cm.',
          'A line through the midpoint D of AB and parallel to BC passes through the midpoint E of AC. So DE is a midline and DE = 260 ÷ 2 = 130 cm. The ribbon is 170 + 260 + 170 + 130 = 730 cm long.', FIG['m8-ml-use-de2']),
        q('m8-ab-ratio-de1', 'compute', 'm8-ab-ratio', AB,
          'Tam giác MNP có đường phân giác NK (K thuộc MP). Biết MN = 10 cm, NP = 16 cm, KP = 8 cm. Độ dài MK bằng bao nhiêu?',
          'In triangle MNP, NK is an angle bisector (K on MP). Given MN = 10 cm, NP = 16 cm and KP = 8 cm, how long is MK?',
          [
            o('12,8 cm', '12.8 cm', 'Kết quả này dùng tỉ số MK / KP = 16 / 10. Con xem đoạn MK kề với cạnh nào, cạnh ấy phải ở tử số.', 'This uses MK / KP = 16 / 10. See which side is next to MK; that side belongs in the numerator.'), // lỗi: viết ngược tỉ số
            o('8 cm', '8 cm', 'K chỉ là trung điểm của MP khi hai cạnh NM và NP bằng nhau. Con so hai cạnh ấy trong đề.', 'K is the midpoint of MP only when NM and NP are equal. Compare those two sides in the question.'), // lỗi: nhầm với trung tuyến
            o('2 cm', '2 cm', 'Phép tính 8 − 6 lấy hiệu hai cạnh trừ sang hai đoạn. Đường phân giác cho hai tỉ số bằng nhau, con lập tỉ lệ thức.', 'Working out 8 − 6 carries over the difference of the sides. A bisector gives equal ratios, so set up a proportion.'), // lỗi: dùng hiệu
            o('5 cm', '5 cm', 'MK / KP = MN / NP = 10 / 16, nên MK = 8 · 10 / 16 = 5 cm.', 'MK / KP = MN / NP = 10 / 16, so MK = 8 · 10 / 16 = 5 cm.', true)
          ],
          'NK là đường phân giác của góc N nên MK / KP = MN / NP. Thay số được MK / 8 = 10 / 16, suy ra MK = 5 cm. MN ngắn hơn NP nên MK ngắn hơn KP, hợp lí.',
          'NK bisects angle N, so MK / KP = MN / NP. This gives MK / 8 = 10 / 16, so MK = 5 cm. MN is shorter than NP, so it makes sense that MK is shorter than KP.'),
        q('m8-ab-ratio-de2', 'real-world', 'm8-ab-ratio', AB,
          'Giả sử một khu vườn hình tam giác ABC rộng 400 m², có AB = 24 m, AC = 40 m. Hàng rào thẳng AD chia đôi góc A, D nằm trên BC. Bỏ qua bề dày hàng rào, phần vườn ABD rộng bao nhiêu mét vuông?',
          'Suppose a triangular garden ABC has area 400 m², with AB = 24 m and AC = 40 m. A straight fence AD bisects angle A, with D on BC. Ignoring the thickness of the fence, what is the area of part ABD in square metres?',
          [
            o('150 m²', '150 m²', 'DB / DC = 24 / 40 = 3 / 5, hai phần có chung chiều cao kẻ từ A, nên ABD chiếm 3 / 8 của 400 m².', 'DB / DC = 24 / 40 = 3 / 5 and both parts share the height from A, so ABD is 3 / 8 of 400 m².', true),
            o('200 m²', '200 m²', 'AD chia đôi góc A, chưa chắc chia đôi diện tích. Con so DB với DC trước.', 'AD halves angle A, but not necessarily the area. Compare DB with DC first.'), // lỗi: chia đôi góc là chia đôi diện tích
            o('240 m²', '240 m²', 'Phép tính 400 · 3 / 5 coi 3 / 5 là phần của cả vườn. Đó là tỉ số của ABD với ACD, con cộng số phần lại.', 'Working out 400 · 3 / 5 treats 3 / 5 as a share of the whole garden. It compares ABD with ACD, so add up the parts.'), // lỗi: lấy 3/5 của cả vườn
            o('250 m²', '250 m²', 'Đây là diện tích phần ACD. Con xem phần ABD kề với cạnh 24 m hay cạnh 40 m.', 'This is the area of part ACD. Check whether ABD lies along the 24 m side or the 40 m side.') // lỗi: lấy nhầm phần
          ],
          'AD là đường phân giác nên DB / DC = AB / AC = 3 / 5. Hai tam giác ABD, ACD có chung chiều cao kẻ từ A nên diện tích cũng theo tỉ số 3 / 5. Phần ABD rộng 400 · 3 / 8 = 150 m².',
          'AD is an angle bisector, so DB / DC = AB / AC = 3 / 5. Triangles ABD and ACD share the height from A, so their areas are also in the ratio 3 / 5. Part ABD is 400 · 3 / 8 = 150 m².', FIG['m8-ab-ratio-de2']),
        q('m8-ab-reason-de1', 'explain', 'm8-ab-reason', AB,
          'Tam giác DEF có DE ≠ DF, đường phân giác DI (I thuộc EF). Tỉ lệ thức nào đúng?',
          'Triangle DEF has DE ≠ DF and angle bisector DI (I on EF). Which proportion is correct?',
          [
            o('IE / IF = DF / DE', 'IE / IF = DF / DE', 'Đoạn IE phải đi với cạnh có chung đỉnh E. Con ghép lại từng đoạn trên EF với cạnh kề nó.', 'Segment IE goes with the side that also ends at E. Pair each part of EF with the side next to it again.'), // lỗi: viết ngược
            o('IE / IF = DE / DF', 'IE / IF = DE / DF', 'IE kề với cạnh DE, IF kề với cạnh DF, nên hai tỉ số này bằng nhau.', 'IE is next to side DE and IF is next to side DF, so these two ratios are equal.', true),
            o('IE / EF = DE / DF', 'IE / EF = DE / DF', 'EF là cả cạnh, còn định lí so hai phần của cạnh ấy. Con viết lại mẫu số ở vế trái.', 'EF is the whole side, but the property compares its two parts. Rewrite the denominator on the left.'), // lỗi: lấy cả cạnh làm mẫu
            o('IE / DE = DF / IF', 'IE / DE = DF / IF', 'Vế trái lấy đoạn chia cho cạnh, vế phải lại lấy cạnh chia cho đoạn. Con viết hai vế theo cùng một thứ tự.', 'The left side is part over side, but the right side is side over part. Write both in the same order.') // lỗi: đảo một vế
          ],
          'Đường phân giác DI chia cạnh EF thành hai đoạn tỉ lệ với hai cạnh kề, nên IE / IF = DE / DF. Con cũng có thể viết IE / DE = IF / DF.',
          'Bisector DI divides EF into two parts proportional to the adjacent sides, so IE / IF = DE / DF. You can also write IE / DE = IF / DF.'),
        q('m8-ab-reason-de2', 'find-error', 'm8-ab-reason', AB,
          'Tam giác ABC có AB = 16 cm, AC = 24 cm, đường phân giác AD (D thuộc BC). Tùng viết: “DB / DC = 16 / 24 nên DB = 16 cm, DC = 24 cm.” Tùng sai ở đâu?',
          'Triangle ABC has AB = 16 cm, AC = 24 cm and angle bisector AD (D on BC). Tung writes, “DB / DC = 16 / 24, so DB = 16 cm and DC = 24 cm.” Where is the mistake?',
          [
            o('Tỉ số DB / DC phải là 24 / 16 mới đúng', 'The ratio DB / DC should be 24 / 16', 'DB kề với cạnh AB nên tỉ số Tùng viết là đúng. Con xem bước suy từ tỉ số ra độ dài.', 'DB is next to side AB, so the ratio is written correctly. Look at the step from the ratio to the lengths.'), // lỗi: nghi tỉ số đúng
            o('AD là đường phân giác nên DB phải bằng DC', 'AD is a bisector, so DB must equal DC', 'DB = DC là tính chất của trung tuyến. Với đường phân giác, điều đó chỉ xảy ra khi AB = AC, con so lại hai cạnh.', 'DB = DC belongs to a median. For a bisector it happens only when AB = AC, so compare the two sides again.'), // lỗi: nhầm trung tuyến
            o('Biết tỉ số thì chưa biết độ dài, cần thêm BC', 'A ratio does not give lengths; BC is needed', 'Các cặp 4 và 6, 6 và 9, 8 và 12 đều có tỉ số 2 / 3. Biết thêm BC thì mới tính được DB, DC.', 'The pairs 4 and 6, 6 and 9, 8 and 12 all have ratio 2 / 3. With BC known, DB and DC can be found.', true),
            o('Phải biết độ dài AD thì mới viết được tỉ số', 'The length AD is needed to write the ratio', 'Tỉ số DB / DC chỉ dùng hai cạnh AB và AC. Con thử cộng DB với DC của Tùng rồi so với AB + AC.', 'The ratio DB / DC uses only sides AB and AC. Add the DB and DC from the working, then compare with AB + AC.') // lỗi: đòi dữ kiện không cần
          ],
          'Tỉ số 2 / 3 chỉ cho biết DB và DC chia BC theo 2 phần và 3 phần. Nếu DB = 16 cm, DC = 24 cm thì BC = 40 cm, bằng AB + AC, nên không có tam giác nào như vậy.',
          'The ratio 2 / 3 only says that BC is split into 2 parts and 3 parts. If DB = 16 cm and DC = 24 cm, then BC = 40 cm, which equals AB + AC, so no such triangle exists.')
      ] }
  ];
  if (typeof module !== 'undefined' && module.exports) module.exports = { toan8: KL.toan8Geometry1Drills };
})(typeof window === 'undefined' ? globalThis : window);
