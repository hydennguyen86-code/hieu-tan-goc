/* Thi thử tháng 5 · Toán 7 (Kết nối tri thức, tập hai): Chương X · Bài 36 Hình hộp chữ nhật và hình lập phương,
 * Bài 37 Hình lăng trụ đứng tam giác và hình lăng trụ đứng tứ giác; ôn tập cuối năm (tỉ lệ thức, đại lượng tỉ lệ,
 * đa thức, xác suất, tam giác).
 * 22 câu trắc nghiệm (7 điểm) + 3 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước).
 * Hình hộp và lăng trụ vẽ theo phép chiếu xiên, cạnh khuất nét đứt; số đo ghi trên hình là số đo thật (hình không đúng tỉ lệ
 * theo chiều sâu). tests/exams-t3-5.test.js tính lại mọi đáp án.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', BLUE = '#1d4ed8';
  var LBL = { size: 20, weight: 800, fill: INK };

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
  var OK = ['Đúng.', 'Correct.'];
  function ok(vi, en, fbVi, fbEn) { return o(vi, en, fbVi || OK[0], fbEn || OK[1], true); }
  function fig(svg, altVi, altEn) { return { svg: svg, alt: { vi: altVi, en: altEn } }; }
  function line(a, b, dashed) {
    return '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="' + BLUE + '" stroke-width="' + (dashed ? 2 : 3) + '"' + (dashed ? ' stroke-dasharray="7 6"' : '') + '/>';
  }
  function poly(pts, fill) { return '<polygon points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '" fill="' + fill + '" stroke="none"/>'; }

  /* ---------- hình: hình hộp chữ nhật dài 5 cm, rộng 3 cm, cao 4 cm ---------- */
  var figBox = (function () {
    var x = 96, y = 200, L = 5 * 36, H = 4 * 36, dx = 64, dy = -42;
    var A = [x, y], B = [x + L, y], C = [x + L, y - H], D = [x, y - H];
    var B2 = [B[0] + dx, B[1] + dy], C2 = [C[0] + dx, C[1] + dy], D2 = [D[0] + dx, D[1] + dy], A2 = [A[0] + dx, A[1] + dy];
    var s = poly([D, C, C2, D2], '#bfdbfe') + poly([B, B2, C2, C], '#93c5fd') + poly([A, B, C, D], '#dbeafe');
    s += line(A, B) + line(B, C) + line(C, D) + line(D, A) + line(B, B2) + line(C, C2) + line(D, D2) + line(B2, C2) + line(C2, D2);
    s += line(A, A2, true) + line(A2, B2, true) + line(A2, D2, true);
    s += T(x + L / 2, y + 26, '5 cm', '', LBL) + T(x - 36, y - H / 2 + 6, '4 cm', '', LBL) + T(B[0] + dx / 2 + 30, B[1] + dy / 2 + 14, '3 cm', '', LBL);
    return card(s, 236);
  })();
  var boxFig = fig(figBox, 'Hình hộp chữ nhật: chiều dài 5 cm, chiều rộng 3 cm, chiều cao 4 cm. Các cạnh khuất vẽ nét đứt.', 'A cuboid 5 cm long, 3 cm wide and 4 cm high. Hidden edges are dashed.');

  /* ---------- hình: lăng trụ đứng tam giác, đáy tam giác vuông cạnh 3 cm, 4 cm, 5 cm, chiều cao 10 cm ---------- */
  var figPrism = (function () {
    var P = [60, 196], Q = [60 + 4 * 30, 196], R = [60, 196 - 3 * 30], dx = 190, dy = -60;
    var P2 = [P[0] + dx, P[1] + dy], Q2 = [Q[0] + dx, Q[1] + dy], R2 = [R[0] + dx, R[1] + dy];
    var s = poly([R, Q, Q2, R2], '#fde68a') + poly([P, Q, R], '#fef3c7');
    s += line(P, Q) + line(Q, R) + line(R, P) + line(Q, Q2) + line(R, R2) + line(Q2, R2) + line(P, P2, true) + line(P2, Q2, true) + line(P2, R2, true);
    s += '<path d="M' + (P[0] + 12) + ',' + P[1] + ' v-12 h-12" fill="none" stroke="' + INK + '" stroke-width="2"/>';
    s += T(P[0] - 30, P[1] - 40, '3 cm', '', LBL) + T(P[0] + 60, P[1] + 24, '4 cm', '', LBL) + T(R[0] + 96, R[1] + 40, '5 cm', '', LBL) + T(Q[0] + dx / 2 + 36, Q[1] + dy / 2 + 16, '10 cm', '', LBL);
    return card(s, 226);
  })();
  var prismFig = fig(figPrism, 'Hình lăng trụ đứng tam giác. Mặt đáy là tam giác vuông có hai cạnh góc vuông 3 cm và 4 cm, cạnh huyền 5 cm. Chiều cao lăng trụ 10 cm. Các cạnh khuất vẽ nét đứt.', 'A right triangular prism. The base is a right triangle with legs 3 cm and 4 cm and hypotenuse 5 cm. The prism is 10 cm long. Hidden edges are dashed.');

  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Hình hộp chữ nhật, hình lập phương (Bài 36)', en: 'Part 1 · Cuboids and cubes (Lesson 36)' },
      recap: [
        { vi: 'Hình hộp chữ nhật có 6 mặt, 8 đỉnh, 12 cạnh. Với chiều dài a, chiều rộng b, chiều cao c: S_xq = 2(a + b) · c; V = a · b · c.', en: 'A cuboid has 6 faces, 8 vertices, 12 edges. With length a, width b, height c: lateral area 2(a + b) · c; volume a · b · c.' },
        { vi: 'Hình lập phương cạnh a: S_xq = 4a²; V = a³. Đổi: 1 l = 1 dm³ = 1 000 cm³.', en: 'A cube of edge a: lateral area 4a²; volume a³. 1 l = 1 dm³ = 1,000 cm³.' }
      ],
      items: [
        q('m7-box-volume', 'compute', 'Tính thể tích hình hộp chữ nhật trong hình.', 'Find the volume of the cuboid.', [
          ok('60 cm³', '60 cm³'),
          o('12 cm³', '12 cm³', 'Con cộng ba kích thước 5 + 3 + 4 rồi. Thể tích là tích ba kích thước: 5 · 3 · 4.', 'You added the dimensions. Volume is their product: 5 · 3 · 4.'),
          o('94 cm³', '94 cm³', 'Con tính tổng diện tích sáu mặt (94 cm²). Thể tích là dài · rộng · cao.', 'You found the area of the six faces (94 cm²). Volume is length · width · height.'),
          o('64 cm³', '64 cm³', 'Con tính diện tích xung quanh 2(5 + 3) · 4 = 64. Đó là diện tích, đơn vị cm².', 'You found the lateral area 2(5 + 3) · 4 = 64, an area in cm².')
        ], 'V = 5 · 3 · 4 = 60 (cm³).', 'V = 5 · 3 · 4 = 60 cm³.', boxFig),
        q('m7-box-lateral', 'compute', 'Tính diện tích xung quanh của hình hộp chữ nhật trong hình.', 'Find the lateral surface area of the cuboid.', [
          ok('64 cm²', '64 cm²'),
          o('32 cm²', '32 cm²', 'Con quên nhân 2. Chu vi đáy là 2(5 + 3) = 16 cm, không phải 8 cm.', 'You forgot to double. The base perimeter is 2(5 + 3) = 16 cm, not 8 cm.'),
          o('94 cm²', '94 cm²', 'Con cộng thêm hai mặt đáy. Diện tích xung quanh chỉ gồm bốn mặt bên.', 'You added the two bases. Lateral area is only the four side faces.'),
          o('60 cm²', '60 cm²', 'Con tính 5 · 3 · 4, đó là thể tích (cm³).', 'You worked out 5 · 3 · 4, which is the volume (cm³).')
        ], 'S_xq = chu vi đáy · chiều cao = 2(5 + 3) · 4 = 64 (cm²).', 'Lateral area = base perimeter · height = 2(5 + 3) · 4 = 64 cm².', boxFig),
        q('m7-box-edges', 'explain', 'Hình hộp chữ nhật có bao nhiêu cạnh?', 'How many edges does a cuboid have?', [
          ok('12 cạnh', '12 edges'),
          o('8 cạnh', '8 edges', '8 là số đỉnh. Mỗi mặt đáy có 4 cạnh, cộng thêm 4 cạnh bên nên có 4 + 4 + 4 = 12 cạnh.', '8 is the number of vertices. Each base has 4 edges, plus 4 side edges: 12.'),
          o('6 cạnh', '6 edges', '6 là số mặt. Hình hộp chữ nhật có 12 cạnh.', '6 is the number of faces. A cuboid has 12 edges.')
        ], 'Hình hộp chữ nhật có 6 mặt, 8 đỉnh, 12 cạnh.', 'A cuboid: 6 faces, 8 vertices, 12 edges.'),
        q('m7-cube-volume', 'compute', 'Thể tích của hình lập phương cạnh 3 cm là bao nhiêu?', 'What is the volume of a cube with edge 3 cm?', [
          ok('27 cm³', '27 cm³'),
          o('9 cm³', '9 cm³', 'Con tính 3 · 3, đó là diện tích một mặt. Thể tích là 3 · 3 · 3.', 'You did 3 · 3, the area of one face. Volume is 3 · 3 · 3.'),
          o('54 cm³', '54 cm³', 'Con tính 6 · 3² = 54, tổng diện tích sáu mặt. Thể tích là 3³.', 'You found 6 · 3² = 54, the area of six faces. Volume is 3³.')
        ], 'V = a³ = 3³ = 27 (cm³).', 'V = 3³ = 27 cm³.'),
        q('m7-cube-lateral', 'compute', 'Diện tích xung quanh của hình lập phương cạnh 5 cm là bao nhiêu?', 'What is the lateral surface area of a cube with edge 5 cm?', [
          ok('100 cm²', '100 cm²'),
          o('150 cm²', '150 cm²', 'Con tính cả sáu mặt rồi. Diện tích xung quanh chỉ gồm bốn mặt bên, tức 4 · 5².', 'You counted all six faces. Lateral area is the four sides: 4 · 5².'),
          o('25 cm²', '25 cm²', 'Đó là diện tích một mặt. Có bốn mặt bên.', 'That is one face. There are four side faces.'),
          o('125 cm²', '125 cm²', 'Con tính 5³, đó là thể tích (cm³).', 'You did 5³, which is the volume (cm³).')
        ], 'S_xq = 4a² = 4 · 25 = 100 (cm²).', 'Lateral area = 4 · 25 = 100 cm².'),
        q('m7-tank', 'real-world', 'Một bể cá hình hộp chữ nhật dài 60 cm, rộng 40 cm, cao 50 cm. Bể chứa được nhiều nhất bao nhiêu lít nước?', 'A cuboid fish tank is 60 cm long, 40 cm wide and 50 cm high. How many litres does it hold when full?', [
          ok('120 l', '120 l'),
          o('1 200 l', '1,200 l', 'Con đổi 1 l = 100 cm³. Đúng là 1 l = 1 dm³ = 1 000 cm³.', 'You used 1 l = 100 cm³. In fact 1 l = 1,000 cm³.'),
          o('12 l', '12 l', 'Con chia cho 10 000. Phải chia cho 1 000 vì 1 l = 1 000 cm³.', 'You divided by 10,000. Divide by 1,000: 1 l = 1,000 cm³.'),
          o('120 000 l', '120,000 l', 'Con quên đổi đơn vị. 120 000 là số xăng-ti-mét khối, chưa phải lít.', 'You forgot to convert: 120,000 is in cm³, not litres.')
        ], 'V = 60 · 40 · 50 = 120 000 cm³ = 120 dm³ = 120 l.', 'V = 120,000 cm³ = 120 dm³ = 120 l.'),
        q('m7-cube-double', 'what-if', 'Nếu cạnh của một hình lập phương tăng gấp 2 lần thì thể tích tăng bao nhiêu lần?', 'If the edge of a cube is doubled, how many times bigger is the volume?', [
          ok('8 lần', '8 times'),
          o('2 lần', '2 times', 'Thể tích là a · a · a; cả ba thừa số đều gấp đôi, nên tăng 2 · 2 · 2 lần.', 'Volume is a · a · a; all three double, so it grows 2 · 2 · 2 times.'),
          o('4 lần', '4 times', 'Gấp 4 lần là diện tích một mặt. Thể tích có ba chiều nên gấp 2³ = 8 lần.', '4 times is for the area of a face. Volume has three dimensions: 2³ = 8.')
        ], '(2a)³ = 8a³, nên thể tích tăng 8 lần.', '(2a)³ = 8a³: 8 times.')
      ] },
    { title: { vi: 'Phần 2 · Hình lăng trụ đứng tam giác, tứ giác (Bài 37)', en: 'Part 2 · Right prisms (Lesson 37)' },
      recap: [
        { vi: 'Hình lăng trụ đứng có hai đáy song song, bằng nhau; các mặt bên là hình chữ nhật. Lăng trụ đứng tam giác có 5 mặt, 6 đỉnh, 9 cạnh.', en: 'A right prism has two equal parallel bases; its side faces are rectangles. A triangular prism has 5 faces, 6 vertices, 9 edges.' },
        { vi: 'S_xq = chu vi đáy · chiều cao; V = diện tích đáy · chiều cao.', en: 'Lateral area = base perimeter · height; volume = base area · height.' }
      ],
      items: [
        q('m7-prism-faces', 'explain', 'Hình lăng trụ đứng tam giác có bao nhiêu mặt?', 'How many faces does a right triangular prism have?', [
          ok('5 mặt', '5 faces'),
          o('6 mặt', '6 faces', 'Con nghĩ giống hình hộp rồi. Lăng trụ tam giác có 2 đáy và 3 mặt bên, tất cả là 5 mặt.', 'You thought of a cuboid. A triangular prism has 2 bases and 3 sides: 5 faces.'),
          o('3 mặt', '3 faces', 'Con chỉ đếm ba mặt bên, quên hai mặt đáy hình tam giác.', 'You counted only the three sides and forgot the two triangle bases.')
        ], '2 mặt đáy tam giác + 3 mặt bên hình chữ nhật = 5 mặt.', '2 triangle bases + 3 rectangle sides = 5 faces.', prismFig),
        q('m7-prism-side', 'explain', 'Mỗi mặt bên của hình lăng trụ đứng là hình gì?', 'What shape is each side face of a right prism?', [
          ok('Hình chữ nhật', 'A rectangle'),
          o('Hình tam giác', 'A triangle', 'Hình tam giác là mặt đáy của lăng trụ đứng tam giác. Mặt bên là hình chữ nhật.', 'Triangles are the bases of a triangular prism. The sides are rectangles.'),
          o('Hình bình hành không có góc vuông', 'A parallelogram with no right angle', 'Lăng trụ đứng có cạnh bên vuông góc với đáy, nên các mặt bên có góc vuông, là hình chữ nhật.', 'In a right prism the side edges are perpendicular to the base, so side faces are rectangles.')
        ], 'Cạnh bên của lăng trụ đứng vuông góc với hai đáy, nên các mặt bên là hình chữ nhật.', 'Side edges are perpendicular to the bases, so side faces are rectangles.'),
        q('m7-prism-lateral', 'compute', 'Tính diện tích xung quanh của hình lăng trụ đứng tam giác trong hình.', 'Find the lateral surface area of the triangular prism.', [
          ok('120 cm²', '120 cm²'),
          o('70 cm²', '70 cm²', 'Con quên cạnh 5 cm của đáy. Chu vi đáy là 3 + 4 + 5 = 12 cm.', 'You left out the 5 cm side. The base perimeter is 3 + 4 + 5 = 12 cm.'),
          o('132 cm²', '132 cm²', 'Con cộng thêm hai mặt đáy (mỗi mặt 6 cm²). Diện tích xung quanh chỉ gồm ba mặt bên.', 'You added the two bases (6 cm² each). Lateral area is only the three sides.'),
          o('60 cm²', '60 cm²', 'Con tính diện tích đáy · chiều cao, đó là thể tích (cm³).', 'You did base area · height, which is the volume (cm³).')
        ], 'S_xq = (3 + 4 + 5) · 10 = 120 (cm²).', 'Lateral area = (3 + 4 + 5) · 10 = 120 cm².', prismFig),
        q('m7-prism-volume', 'compute', 'Tính thể tích của hình lăng trụ đứng tam giác trong hình.', 'Find the volume of the triangular prism.', [
          ok('60 cm³', '60 cm³'),
          o('120 cm³', '120 cm³', 'Con lấy 3 · 4 làm diện tích đáy. Đáy là tam giác vuông nên diện tích là 3 · 4 : 2 = 6 cm².', 'You used 3 · 4 as the base area. It is a right triangle: 3 · 4 ÷ 2 = 6 cm².'),
          o('600 cm³', '600 cm³', 'Con nhân cả ba cạnh đáy 3 · 4 · 5 rồi. Diện tích đáy chỉ dùng hai cạnh góc vuông, tức 3 · 4 : 2.', 'You multiplied all three base sides. The base area uses the two legs: 3 · 4 ÷ 2.')
        ], 'S_đáy = 3 · 4 : 2 = 6 cm²; V = 6 · 10 = 60 (cm³).', 'Base area 6 cm²; V = 6 · 10 = 60 cm³.', prismFig),
        q('m7-quad-prism', 'compute', 'Hình lăng trụ đứng tứ giác có đáy là hình chữ nhật 4 cm × 2 cm, chiều cao 5 cm. Thể tích là bao nhiêu?', 'A right prism has a 4 cm × 2 cm rectangle base and height 5 cm. What is its volume?', [
          ok('40 cm³', '40 cm³'),
          o('60 cm³', '60 cm³', 'Con tính diện tích xung quanh (4 + 2) · 2 · 5 = 60. Thể tích là diện tích đáy · chiều cao.', 'You found the lateral area (4 + 2) · 2 · 5 = 60. Volume is base area · height.'),
          o('11 cm³', '11 cm³', 'Con cộng 4 + 2 + 5 rồi. Tính thể tích phải nhân: 4 · 2 · 5.', 'You added 4 + 2 + 5. Volume multiplies: 4 · 2 · 5.')
        ], 'V = (4 · 2) · 5 = 40 (cm³).', 'V = (4 · 2) · 5 = 40 cm³.'),
        q('m7-tent', 'real-world', 'Một cái lều có dạng hình lăng trụ đứng tam giác. Đáy là tam giác có cạnh đáy 2 m, chiều cao tương ứng 1,5 m; lều dài 3 m. Thể tích khoảng không bên trong lều là bao nhiêu?', 'A tent is a right triangular prism. The triangle has base 2 m and height 1.5 m; the tent is 3 m long. What is the volume inside?', [
          ok('4,5 m³', '4.5 m³'),
          o('9 m³', '9 m³', 'Con quên chia 2 khi tính diện tích tam giác. S_đáy = 2 · 1,5 : 2 = 1,5 m².', 'You forgot to halve the triangle area: 2 · 1.5 ÷ 2 = 1.5 m².'),
          o('6,5 m³', '6.5 m³', 'Con cộng 2 + 1,5 + 3. Thể tích là diện tích đáy nhân chiều dài lều.', 'You added 2 + 1.5 + 3. Volume is base area times length.')
        ], 'S_đáy = 2 · 1,5 : 2 = 1,5 m²; V = 1,5 · 3 = 4,5 (m³).', 'Base area 1.5 m²; V = 1.5 · 3 = 4.5 m³.')
      ] },
    { title: { vi: 'Phần 3 · Ôn tập cuối năm', en: 'Part 3 · End-of-year review' },
      recap: [
        { vi: 'a/b = c/d thì a · d = b · c. Hai đại lượng tỉ lệ thuận: y = kx. Tỉ lệ nghịch: x · y = a (hằng số).', en: 'a/b = c/d means a · d = b · c. Direct proportion: y = kx. Inverse: x · y = a (constant).' }
      ],
      items: [
        q('m7-rv-prop', 'compute', 'Tìm x, biết x/4 = 15/6.', 'Find x if x/4 = 15/6.', [
          ok('x = 10', 'x = 10'),
          o('x = 1,6', 'x = 1.6', 'Con nhân chéo sai rồi, con tính 4 · 6 : 15. Đúng phải là x = 4 · 15 : 6.', 'Wrong cross-multiplication: you did 4 · 6 ÷ 15. It is x = 4 · 15 ÷ 6.'),
          o('x = 22,5', 'x = 22.5', 'Con tính 15 · 6 : 4. Từ x/4 = 15/6 ta có x · 6 = 4 · 15.', 'You did 15 · 6 ÷ 4. From x/4 = 15/6: x · 6 = 4 · 15.')
        ], 'x · 6 = 4 · 15 = 60, nên x = 10.', '6x = 60, so x = 10.'),
        q('m7-rv-direct', 'compute', 'Đại lượng y tỉ lệ thuận với đại lượng x theo công thức y = kx. Khi x = 3 thì y = 12. Hệ số tỉ lệ k bằng bao nhiêu?', 'y is directly proportional to x: y = kx. When x = 3, y = 12. Find k.', [
          ok('k = 4', 'k = 4'),
          o('k = 1/4', 'k = 1/4', 'Con tính x : y. Từ y = kx ta có k = y : x = 12 : 3.', 'You did x ÷ y. From y = kx, k = y ÷ x = 12 ÷ 3.'),
          o('k = 36', 'k = 36', 'Con nhân x · y, đó là cách tìm hệ số của tỉ lệ nghịch.', 'You multiplied x · y, which is for inverse proportion.')
        ], 'k = y : x = 12 : 3 = 4.', 'k = 12 ÷ 3 = 4.'),
        q('m7-rv-inverse', 'real-world', '4 người cùng làm thì cắt xong một bãi cỏ trong 6 giờ. Nếu chỉ có 3 người (năng suất như nhau) thì cắt xong trong bao lâu?', '4 people mow a field in 6 hours. How long would 3 people (working at the same rate) take?', [
          ok('8 giờ', '8 hours'),
          o('4,5 giờ', '4.5 hours', 'Con tính như tỉ lệ thuận rồi. Ít người hơn thì phải làm lâu hơn, vì số người và thời gian tỉ lệ nghịch.', 'You treated it as direct proportion. Fewer people take longer: it is inverse.'),
          o('7 giờ', '7 hours', 'Bớt 1 người không có nghĩa là thêm 1 giờ. Số người · thời gian = 4 · 6 = 24 không đổi.', 'One fewer person is not one more hour. People × hours = 24 stays fixed.')
        ], 'Số người và thời gian tỉ lệ nghịch nên 4 · 6 = 3 · t, suy ra t = 24 : 3 = 8 (giờ).', 'Inverse proportion: 4 · 6 = 3t, so t = 8 hours.'),
        q('m7-rv-share', 'real-world', 'Lan và Huệ chia 45 viên bi theo tỉ lệ 2 : 3 (Lan được 2 phần, Huệ được 3 phần). Mỗi bạn được bao nhiêu viên?', 'Lan and Hue share 45 marbles in the ratio 2 : 3 (Lan 2 parts, Hue 3 parts). How many does each get?', [
          ok('Lan 18, Huệ 27', 'Lan 18, Hue 27'),
          o('Lan 27, Huệ 18', 'Lan 27, Hue 18', 'Con đảo tỉ lệ. Lan được 2 phần, ít hơn Huệ.', 'You swapped the ratio. Lan gets 2 parts, fewer than Hue.'),
          o('Lan 22, Huệ 23', 'Lan 22, Hue 23', 'Con chia gần đều mà bỏ qua tỉ lệ 2 : 3. Mỗi phần là 45 : 5 = 9 viên.', 'You split almost evenly, ignoring 2 : 3. Each part is 45 ÷ 5 = 9.')
        ], 'Tổng 2 + 3 = 5 phần, mỗi phần 45 : 5 = 9 viên. Lan 2 · 9 = 18, Huệ 3 · 9 = 27.', '5 parts of 9: Lan 18, Hue 27.'),
        q('m7-rv-value', 'compute', 'Tính giá trị của đa thức P(x) = x² − 3x + 2 tại x = −1.', 'Evaluate P(x) = x² − 3x + 2 at x = −1.', [
          ok('6', '6'),
          o('4', '4', 'Con tính (−1)² = −1 rồi. Bình phương của số âm là số dương, nên (−1)² = 1.', 'You took (−1)² as −1. It is +1.'),
          o('0', '0', 'Con thay x = 1 thay vì x = −1. P(1) = 0, còn P(−1) = 1 + 3 + 2.', 'You used x = 1. P(1) = 0, but P(−1) = 1 + 3 + 2.')
        ], 'P(−1) = (−1)² − 3 · (−1) + 2 = 1 + 3 + 2 = 6.', 'P(−1) = 1 + 3 + 2 = 6.'),
        q('m7-rv-collect', 'compute', 'Thu gọn đa thức 3x² − 2x + 5 − x² + 4x.', 'Simplify 3x² − 2x + 5 − x² + 4x.', [
          ok('2x² + 2x + 5', '2x² + 2x + 5'),
          o('4x² + 2x + 5', '4x² + 2x + 5', 'Con cộng x² thay vì trừ. 3x² − x² = 2x².', 'You added x² instead of subtracting: 3x² − x² = 2x².'),
          o('2x² − 6x + 5', '2x² − 6x + 5', 'Con sai dấu ở 4x. −2x + 4x = 2x.', 'Sign slip with 4x: −2x + 4x = 2x.')
        ], '(3 − 1)x² + (−2 + 4)x + 5 = 2x² + 2x + 5.', '(3 − 1)x² + (−2 + 4)x + 5 = 2x² + 2x + 5.'),
        q('m7-rv-prob', 'compute', 'Hộp có 10 tấm thẻ giống nhau ghi các số 1, 2, …, 10. Rút ngẫu nhiên một thẻ. Xác suất rút được thẻ ghi số 7 là bao nhiêu?', 'A box has 10 identical cards numbered 1 to 10. One is drawn at random. What is the probability of drawing 7?', [
          ok('1/10', '1/10'),
          o('7/10', '7/10', 'Con lấy số ghi trên thẻ (7) làm tử số. Thẻ số 7 chỉ là một trong 10 thẻ đồng khả năng.', 'You used the number 7 as the top. Card 7 is one of 10 equally likely cards.'),
          o('1/7', '1/7', 'Con lấy số 7 làm mẫu số rồi. Mẫu số phải là tổng số thẻ, tức là 10.', 'You used 7 as the bottom. The bottom is the number of cards: 10.')
        ], '10 thẻ đồng khả năng nên mỗi thẻ có xác suất 1/10.', '10 equally likely cards: 1/10 each.'),
        q('m7-rv-angle', 'explain', 'Tam giác ABC có AB < AC < BC. Góc nào nhỏ nhất?', 'Triangle ABC has AB < AC < BC. Which angle is smallest?', [
          ok('∠C', '∠C'),
          o('∠A', '∠A', '∠A đối diện cạnh BC, cạnh lớn nhất, nên ∠A lớn nhất.', '∠A is opposite BC, the longest side, so it is the largest.'),
          o('∠B', '∠B', '∠B đối diện cạnh AC, cạnh ở giữa, nên ∠B là góc ở giữa.', '∠B is opposite AC, the middle side, so it is the middle angle.')
        ], 'Góc nhỏ nhất đối diện cạnh nhỏ nhất AB, đó là ∠C.', 'The smallest angle is opposite the shortest side AB: ∠C.'),
        q('m7-rv-centroid', 'compute', 'G là trọng tâm tam giác ABC, AM là đường trung tuyến, AG = 10 cm. Tính AM.', 'G is the centroid of ABC, AM is a median, AG = 10 cm. Find AM.', [
          ok('15 cm', '15 cm'),
          o('20 cm', '20 cm', 'Con nghĩ G là trung điểm của AM. Thật ra AG = 2/3 AM.', 'You took G as the midpoint of AM. In fact AG = 2/3 AM.'),
          o('30 cm', '30 cm', 'Con coi AG là 1/3 AM. AG = 2/3 AM, nên AM = 10 : 2/3 = 15.', 'You took AG as 1/3 of AM. AG = 2/3 AM, so AM = 15.')
        ], 'AG = 2/3 AM nên AM = 10 · 3 : 2 = 15 (cm).', 'AM = 10 · 3 ÷ 2 = 15 cm.')
      ] }
  ];

  /* Xem lại bài: sau khi chấm, câu có link tới bài học dạy đúng phần đó (js/mock-exams.js, trường review). */
  var REVIEW = {
    'm7-proportion': 'm7-rv-prop',
    'm7-proportional': 'm7-rv-direct m7-rv-inverse m7-rv-share',
    'm7-polynomial': 'm7-rv-value m7-rv-collect',
    'm7-probability': 'm7-rv-prob',
    'm7-triangle-sides': 'm7-rv-angle'
  };
  Object.keys(REVIEW).forEach(function (lesson) {
    REVIEW[lesson].split(' ').forEach(function (qid) {
      var hit = null;
      groups.forEach(function (g) { g.items.forEach(function (it) { if (it.id === qid) hit = it; }); });
      if (!hit) throw new Error('toan7-t5: REVIEW names an unknown question ' + qid);
      hit.review = lesson;
    });
  });

  var written = [
    { id: 'w1', points: 1,
      prompt: { vi: '**Bài 1** (1 điểm). Một hộp sữa có dạng hình hộp chữ nhật dài 6 cm, rộng 4 cm, cao 10 cm.\na) Tính thể tích hộp sữa.\nb) Tính diện tích giấy cần để bọc kín cả sáu mặt hộp (không tính mép dán).', en: '**Problem 1** (1 point). A milk carton is a cuboid 6 cm long, 4 cm wide and 10 cm high.\na) Find its volume.\nb) Find the area of paper needed to cover all six faces (ignore overlaps).' },
      solution: { vi: 'a) V = 6 · 4 · 10 = **240 cm³**.\nb) Diện tích xung quanh: 2 · (6 + 4) · 10 = 200 cm².\nHai mặt đáy: 2 · (6 · 4) = 48 cm².\nDiện tích giấy: 200 + 48 = **248 cm²**.\nTự chấm:\n• Đúng hết: a) 240 cm³ và b) 248 cm².\n• Đúng một phần: a) đúng; b) chỉ tính diện tích xung quanh (200 cm²) hoặc quên một mặt đáy (224 cm²).\n• Chưa đúng: nhầm công thức thể tích với diện tích, hoặc sai đơn vị ở cả hai câu.',
        en: 'a) V = 6 · 4 · 10 = **240 cm³**.\nb) Sides: 2 · (6 + 4) · 10 = 200 cm²; two bases: 2 · 24 = 48 cm²; total **248 cm²**.\nSelf-marking:\n• All right: 240 cm³ and 248 cm².\n• Partly right: a) right; b) only the lateral area (200) or one base missing (224).\n• Not yet right: volume and area formulas mixed up, or wrong units in both parts.' } },
    { id: 'w2', points: 1,
      prompt: { vi: '**Bài 2** (1 điểm). Một khối gỗ có dạng hình lăng trụ đứng tam giác. Đáy là tam giác vuông có hai cạnh góc vuông 9 cm và 12 cm, cạnh huyền 15 cm; chiều cao lăng trụ 10 cm.\na) Tính diện tích xung quanh.\nb) Tính thể tích khối gỗ.', en: '**Problem 2** (1 point). A wooden block is a right triangular prism. The base is a right triangle with legs 9 cm and 12 cm and hypotenuse 15 cm; the prism is 10 cm long.\na) Find the lateral area.\nb) Find the volume.' },
      solution: { vi: 'a) Chu vi đáy: 9 + 12 + 15 = 36 cm. S_xq = 36 · 10 = **360 cm²**.\nb) Diện tích đáy: 9 · 12 : 2 = 54 cm². V = 54 · 10 = **540 cm³**.\nTự chấm:\n• Đúng hết: a) 360 cm² và b) 540 cm³.\n• Đúng một phần: một câu đúng, câu kia sai; hay gặp nhất là quên chia 2 khi tính diện tích đáy (ra 1 080 cm³).\n• Chưa đúng: cả hai câu sai, hoặc dùng cạnh huyền 15 cm để tính diện tích đáy.',
        en: 'a) Base perimeter 36 cm; lateral area 36 · 10 = **360 cm²**.\nb) Base area 9 · 12 ÷ 2 = 54 cm²; V = **540 cm³**.\nSelf-marking:\n• All right: 360 cm² and 540 cm³.\n• Partly right: one part right; the usual slip is not halving the base area (1,080 cm³).\n• Not yet right: both wrong, or the hypotenuse used for the base area.' } },
    { id: 'w3', points: 1,
      prompt: { vi: '**Bài 3** (1 điểm). Ba lớp 7A, 7B, 7C trồng được tất cả 120 cây. Số cây của ba lớp tỉ lệ với 3; 4; 5. Tính số cây mỗi lớp trồng được.', en: '**Problem 3** (1 point). Classes 7A, 7B, 7C planted 120 trees in all, in the ratio 3 : 4 : 5. How many trees did each class plant?' },
      solution: { vi: 'Gọi số cây của ba lớp là a, b, c. Ta có a/3 = b/4 = c/5 và a + b + c = 120.\nTheo tính chất dãy tỉ số bằng nhau: a/3 = b/4 = c/5 = (a + b + c)/(3 + 4 + 5) = 120/12 = 10.\nVậy **a = 30, b = 40, c = 50** (cây).\nThử lại: 30 + 40 + 50 = 120.\nTự chấm:\n• Đúng hết: lập đúng dãy tỉ số và ra 30, 40, 50 cây.\n• Đúng một phần: lập đúng dãy tỉ số nhưng tính sai một số; hoặc ra đúng số mà không trình bày cách làm.\n• Chưa đúng: chia đều 120 : 3 = 40 cho mỗi lớp, hoặc chia 120 cho 3, 4, 5.',
        en: 'Let the numbers be a, b, c with a/3 = b/4 = c/5 and a + b + c = 120. By equal ratios: (a + b + c)/(3 + 4 + 5) = 120/12 = 10. So **a = 30, b = 40, c = 50**. Check: 30 + 40 + 50 = 120.\nSelf-marking:\n• All right: correct ratios and 30, 40, 50.\n• Partly right: correct ratios but one number wrong; or right numbers with no working.\n• Not yet right: 120 ÷ 3 = 40 each, or 120 divided by 3, 4, 5.' } }
  ];

  KL.mockExams.register({
    id: 'toan7-t5', course: 'toan7', grade: 7, month: 5, minutes: 45,
    title: { vi: 'Thi thử tháng 5 · Toán 7', en: 'May practice test · Grade 7 maths' },
    scope: { vi: 'Chương X · Một số hình khối trong thực tiễn (Bài 36–37) và ôn tập cuối năm', en: 'Chapter X · 3D shapes in everyday life (Lessons 36–37) and end-of-year review' },
    intro: [{ vi: 'Mỗi phần có mục **Ôn nhanh**, con mở ra xem nếu cần. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải để tự chấm.', en: 'Each part has a **Quick recap** you can open. Do the written problems on paper and mark them after submitting.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
