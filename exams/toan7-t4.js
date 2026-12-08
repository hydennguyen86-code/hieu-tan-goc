/* Thi thử tháng 4 · Toán 7 (Kết nối tri thức, tập hai): Chương IX · Bài 33 Quan hệ giữa ba cạnh của một tam giác,
 * Bài 34 Sự đồng quy của ba đường trung tuyến, ba đường phân giác trong một tam giác,
 * Bài 35 Sự đồng quy của ba đường trung trực, ba đường cao trong một tam giác.
 * 22 câu trắc nghiệm (7 điểm) + 3 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước).
 * Bất đẳng thức tam giác viết theo bài "Quan hệ giữa góc và cạnh, ba cạnh của một tam giác" của app (kiểm cạnh lớn nhất).
 * Hình: trọng tâm, giao ba phân giác, trực tâm tính bằng toạ độ (tests/exams-t3-5.test.js kiểm lại).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', BLUE = '#1d4ed8', RED = '#dc2626', GREEN = '#15803d';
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
  function r2(v) { return Math.round(v * 100) / 100; }
  function mid(p, q2) { return [r2((p[0] + q2[0]) / 2), r2((p[1] + q2[1]) / 2)]; }
  function seg(p, q2, color, w, dash, cls) {
    return '<line' + (cls ? ' class="' + cls + '"' : '') + ' x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q2[0] + '" y2="' + q2[1] + '" stroke="' + color + '" stroke-width="' + (w || 3) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function dot(p, color) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="' + (color || INK) + '"/>'; }
  function tri(A, B, C, fill) { return '<polygon points="' + [A, B, C].map(function (p) { return p.join(','); }).join(' ') + '" fill="' + fill + '" stroke="' + BLUE + '" stroke-width="3.5" stroke-linejoin="round"/>'; }
  /** Chân đường vuông góc kẻ từ P xuống đường thẳng UV. */
  function foot(P, U, V) {
    var dx = V[0] - U[0], dy = V[1] - U[1], t = ((P[0] - U[0]) * dx + (P[1] - U[1]) * dy) / (dx * dx + dy * dy);
    return [r2(U[0] + t * dx), r2(U[1] + t * dy)];
  }
  function dist(p, q2) { return Math.sqrt((p[0] - q2[0]) * (p[0] - q2[0]) + (p[1] - q2[1]) * (p[1] - q2[1])); }

  /* ---------- hình: ba điểm dân cư A, B, C ---------- */
  /** Vẽ đúng tỉ lệ 1 km = 4 px: AB = 30 km, BC = 50 km, AC = 60 km (một khoảng cách hợp lệ). */
  var TOWN = (function () {
    var k = 4, ab = 30 * k, bc = 50 * k, ac = 60 * k, A = [80, 172], C = [80 + ac, 172];
    var x = (ab * ab - bc * bc + ac * ac) / (2 * ac), h = Math.sqrt(ab * ab - x * x);
    return { A: A, B: [r2(A[0] + x), r2(172 - h)], C: C };
  })();
  var figTowns = card(seg(TOWN.A, TOWN.B, INK, 3.5) + seg(TOWN.B, TOWN.C, INK, 3.5) + seg(TOWN.A, TOWN.C, RED, 3, '9 7') +
    dot(TOWN.A) + dot(TOWN.B) + dot(TOWN.C) + T(TOWN.A[0] - 20, 180, 'A', '', LBL) + T(TOWN.B[0], TOWN.B[1] - 12, 'B', '', LBL) + T(TOWN.C[0] + 20, 180, 'C', '', LBL) +
    T(r2((TOWN.A[0] + TOWN.B[0]) / 2) - 40, r2((TOWN.A[1] + TOWN.B[1]) / 2), '30 km', '', LBL) + T(r2((TOWN.B[0] + TOWN.C[0]) / 2) + 44, r2((TOWN.B[1] + TOWN.C[1]) / 2), '50 km', '', LBL) + T(200, 200, '?', '', { size: 26, weight: 900, fill: RED }), 214);

  /* ---------- hình: ba đường trung tuyến, trọng tâm G ---------- */
  var MED = { A: [150, 30], B: [40, 200], C: [360, 200] };
  MED.M = mid(MED.B, MED.C); MED.N = mid(MED.C, MED.A); MED.P = mid(MED.A, MED.B);
  MED.G = [r2((MED.A[0] + MED.B[0] + MED.C[0]) / 3), r2((MED.A[1] + MED.B[1] + MED.C[1]) / 3)];
  var figMedians = card(tri(MED.A, MED.B, MED.C, '#dbeafe') + seg(MED.A, MED.M, RED, 3, '', 'median') + seg(MED.B, MED.N, RED, 3, '', 'median') + seg(MED.C, MED.P, RED, 3, '', 'median') +
    dot(MED.M) + dot(MED.N) + dot(MED.P) + dot(MED.G, RED) +
    T(150, 22, 'A', '', LBL) + T(26, 214, 'B', '', LBL) + T(374, 214, 'C', '', LBL) + T(MED.M[0], 222, 'M', '', LBL) + T(MED.N[0] + 18, MED.N[1] - 6, 'N', '', LBL) + T(MED.P[0] - 18, MED.P[1] - 6, 'P', '', LBL) +
    T(r2(MED.G[0] + 13), r2(MED.G[1] - 19), 'G', '', { size: 20, weight: 900, fill: RED }) +
    '<path d="M' + (MED.M[0] - 50) + ',192 l0,16 M' + (MED.M[0] - 46) + ',192 l0,16 M' + (MED.M[0] + 46) + ',192 l0,16 M' + (MED.M[0] + 50) + ',192 l0,16" stroke="' + INK + '" stroke-width="2"/>', 232);
  var medFig = fig(figMedians, 'Tam giác ABC. Ba đoạn màu đỏ nối A với trung điểm M của BC, B với trung điểm N của CA, C với trung điểm P của AB; ba đoạn cắt nhau tại G.', 'Triangle ABC. Three red segments join A to the midpoint M of BC, B to the midpoint N of CA, C to the midpoint P of AB; they meet at G.');

  /* ---------- hình: giao ba đường phân giác I, các đoạn vuông góc ID, IE, IF ---------- */
  var BIS = { A: [120, 30], B: [40, 200], C: [360, 200] };
  (function () {
    var a = dist(BIS.B, BIS.C), b = dist(BIS.C, BIS.A), c = dist(BIS.A, BIS.B), s = a + b + c;
    BIS.I = [r2((a * BIS.A[0] + b * BIS.B[0] + c * BIS.C[0]) / s), r2((a * BIS.A[1] + b * BIS.B[1] + c * BIS.C[1]) / s)];
    BIS.D = foot(BIS.I, BIS.B, BIS.C); BIS.E = foot(BIS.I, BIS.C, BIS.A); BIS.F = foot(BIS.I, BIS.A, BIS.B);
  })();
  var figIncenter = card(tri(BIS.A, BIS.B, BIS.C, '#fef3c7') +
    seg(BIS.A, BIS.I, '#94a3b8', 2, '6 5') + seg(BIS.B, BIS.I, '#94a3b8', 2, '6 5') + seg(BIS.C, BIS.I, '#94a3b8', 2, '6 5') +
    seg(BIS.I, BIS.D, RED, 3, '', 'radius') + seg(BIS.I, BIS.E, GREEN, 3, '', 'radius') + seg(BIS.I, BIS.F, GREEN, 3, '', 'radius') +
    '<path d="M' + (BIS.D[0] + 10) + ',200 v-10 h-10" fill="none" stroke="' + INK + '" stroke-width="2"/>' +
    dot(BIS.I, RED) + T(BIS.I[0] + 14, BIS.I[1] + 20, 'I', '', { size: 20, weight: 900, fill: RED }) +
    T(120, 22, 'A', '', LBL) + T(26, 214, 'B', '', LBL) + T(374, 214, 'C', '', LBL) + T(BIS.D[0], 222, 'D', '', LBL) + T(BIS.E[0] + 16, BIS.E[1] - 4, 'E', '', LBL) + T(BIS.F[0] - 16, BIS.F[1] - 4, 'F', '', LBL), 232);

  /* ---------- hình: ba ngôi nhà A, B, C (tam giác nhọn) và cái giếng đặt đúng ở giao ba đường trung trực ---------- */
  /** Nhà vẽ quanh điểm p (giữa thân nhà); chữ ghi dưới nhà. */
  function house(p, letter, side) {
    var x = p[0], y = p[1];
    return '<path d="M' + (x - 24) + ',' + (y - 14) + ' L' + x + ',' + (y - 36) + ' L' + (x + 24) + ',' + (y - 14) + ' Z" fill="#fca5a5" stroke="#991b1b" stroke-width="2.5"/>' +
      '<rect class="house" data-name="' + letter + '" x="' + (x - 18) + '" y="' + (y - 14) + '" width="36" height="28" fill="#fef3c7" stroke="#92400e" stroke-width="2.5"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="3" fill="#92400e"/>' + (side ? T(x + 40, y + 8, letter, '', LBL) : T(x, y + 38, letter, '', LBL));
  }
  /** Tâm đường tròn qua ba điểm (giao ba đường trung trực), tính bằng toạ độ. */
  function circumcentre(A, B, C) {
    var d = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1]));
    var a2 = A[0] * A[0] + A[1] * A[1], b2 = B[0] * B[0] + B[1] * B[1], c2 = C[0] * C[0] + C[1] * C[1];
    return [r2((a2 * (B[1] - C[1]) + b2 * (C[1] - A[1]) + c2 * (A[1] - B[1])) / d), r2((a2 * (C[0] - B[0]) + b2 * (A[0] - C[0]) + c2 * (B[0] - A[0])) / d)];
  }
  var WELL = { A: [90, 60], B: [310, 70], C: [190, 200] };   // ba góc đều nhọn nên giếng nằm trong tam giác
  WELL.O = circumcentre(WELL.A, WELL.B, WELL.C);
  var figWell = card('<rect x="0" y="0" width="400" height="230" rx="16" fill="#f0fdf4"/>' +
    seg(WELL.O, WELL.A, '#94a3b8', 2, '6 5', 'to-house') + seg(WELL.O, WELL.B, '#94a3b8', 2, '6 5', 'to-house') + seg(WELL.O, WELL.C, '#94a3b8', 2, '6 5', 'to-house') +
    house(WELL.A, 'A') + house(WELL.B, 'B') + house(WELL.C, 'C', true) +
    '<circle class="well" cx="' + WELL.O[0] + '" cy="' + WELL.O[1] + '" r="17" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="3"/>' + T(WELL.O[0], WELL.O[1] + 8, '?', '', { size: 22, weight: 900, fill: RED }), 230);

  /* ---------- hình: hai đường cao AD, BE cắt nhau tại H; đường CH kéo dài (nét đứt) ---------- */
  var ALT = { A: [140, 30], B: [70, 200], C: [310, 200] };
  (function () {
    ALT.D = foot(ALT.A, ALT.B, ALT.C); ALT.E = foot(ALT.B, ALT.C, ALT.A);
    // H nằm trên AD (x = D.x) và trên BE
    var t = (ALT.D[0] - ALT.B[0]) / (ALT.E[0] - ALT.B[0]);
    ALT.H = [ALT.D[0], r2(ALT.B[1] + t * (ALT.E[1] - ALT.B[1]))];
    ALT.F = foot(ALT.C, ALT.A, ALT.B);
  })();
  var figAltitudes = card(tri(ALT.A, ALT.B, ALT.C, '#ede9fe') + seg(ALT.A, ALT.D, RED, 3, '', 'altitude') + seg(ALT.B, ALT.E, RED, 3, '', 'altitude') + seg(ALT.C, ALT.F, '#64748b', 2.5, '8 6', 'line-ch') +
    '<path d="M' + (ALT.D[0] + 10) + ',200 v-10 h-10" fill="none" stroke="' + INK + '" stroke-width="2"/>' +
    dot(ALT.H, RED) + T(ALT.H[0] + 16, ALT.H[1] + 4, 'H', '', { size: 20, weight: 900, fill: RED }) +
    T(140, 22, 'A', '', LBL) + T(56, 214, 'B', '', LBL) + T(324, 214, 'C', '', LBL) + T(ALT.D[0], 222, 'D', '', LBL) + T(ALT.E[0] + 16, ALT.E[1] - 4, 'E', '', LBL), 232);

  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Quan hệ giữa ba cạnh của một tam giác (Bài 33)', en: 'Part 1 · The three sides of a triangle (Lesson 33)' },
      recap: [
        { vi: 'Trong một tam giác, mỗi cạnh nhỏ hơn tổng và lớn hơn hiệu hai cạnh còn lại.', en: 'In a triangle, each side is less than the sum and greater than the difference of the other two.' },
        { vi: 'Kiểm nhanh ba độ dài: cạnh lớn nhất phải **nhỏ hơn hẳn** tổng hai cạnh kia. Bằng nhau thì ba điểm thẳng hàng, không có tam giác.', en: 'Quick check: the longest must be **strictly less** than the sum of the other two. If equal, the points are in a line.' }
      ],
      items: [
        q('m7-ineq-which', 'explain', 'Bộ ba độ dài nào dưới đây là độ dài ba cạnh của một tam giác?', 'Which set of lengths can be the sides of a triangle?', [
          ok('4 cm, 5 cm, 7 cm', '4 cm, 5 cm, 7 cm'),
          o('2 cm, 3 cm, 6 cm', '2 cm, 3 cm, 6 cm', '2 + 3 = 5 < 6, hai đoạn ngắn nối lại vẫn ngắn hơn đoạn dài nhất.', '2 + 3 = 5 < 6: the two short ones cannot reach.'),
          o('3 cm, 4 cm, 8 cm', '3 cm, 4 cm, 8 cm', '3 + 4 = 7 < 8, không ghép được tam giác.', '3 + 4 = 7 < 8: no triangle.'),
          o('3 cm, 3 cm, 6 cm', '3 cm, 3 cm, 6 cm', '3 + 3 = 6 bằng cạnh lớn nhất nên ba điểm thẳng hàng. Phải nhỏ hơn hẳn mới được.', '3 + 3 = 6 equals the longest: the points are in a line. It must be strictly less.')
        ], 'So cạnh lớn nhất với tổng hai cạnh kia, chỉ có 7 < 4 + 5 = 9.', 'Compare the longest with the sum of the others: only 7 < 4 + 5 = 9 works.'),
        q('m7-ineq-third', 'compute', 'Một tam giác có hai cạnh dài 3 cm và 7 cm. Cạnh thứ ba có thể dài bao nhiêu?', 'A triangle has two sides of 3 cm and 7 cm. What could the third side be?', [
          ok('8 cm', '8 cm'),
          o('4 cm', '4 cm', '4 = 7 − 3, bằng hiệu hai cạnh. Cạnh thứ ba phải lớn hơn hẳn hiệu.', '4 = 7 − 3, equal to the difference. It must be strictly greater.'),
          o('10 cm', '10 cm', '10 = 3 + 7, bằng tổng hai cạnh. Cạnh thứ ba phải nhỏ hơn hẳn tổng.', '10 = 3 + 7, equal to the sum. It must be strictly less.'),
          o('11 cm', '11 cm', '11 > 3 + 7 = 10, hai cạnh kia không với tới nhau.', '11 > 3 + 7 = 10: the other two cannot meet.')
        ], '7 − 3 < cạnh thứ ba < 7 + 3, tức là từ 4 cm đến 10 cm, không lấy hai đầu. Chỉ 8 cm thoả mãn.', '7 − 3 < third side < 7 + 3: between 4 and 10 cm, ends excluded. Only 8 cm.'),
        q('m7-ineq-count', 'compute', 'Một tam giác có hai cạnh dài 2 cm và 6 cm, cạnh thứ ba là một số nguyên (cm). Cạnh thứ ba có thể nhận bao nhiêu giá trị?', 'A triangle has sides 2 cm and 6 cm; the third side is a whole number of cm. How many values are possible?', [
          ok('3 giá trị', '3 values'),
          o('5 giá trị', '5 values', 'Con lấy cả hai đầu 4 và 8. Cạnh thứ ba phải lớn hơn hẳn 4 và nhỏ hơn hẳn 8.', 'You included 4 and 8. The third side must be strictly between them.'),
          o('2 giá trị', '2 values', 'Con bỏ số 6 vì nghĩ cạnh thứ ba phải khác hai cạnh kia. 2, 6, 6 vẫn là một tam giác (tam giác cân).', 'You left out 6, thinking it must differ. 2, 6, 6 is a fine (isosceles) triangle.')
        ], '6 − 2 < x < 6 + 2, tức 4 < x < 8, nên x là 5, 6 hoặc 7. Vậy có 3 giá trị.', '4 < x < 8, so x is 5, 6 or 7: 3 values.'),
        q('m7-ineq-iso', 'compute', 'Một tam giác cân có hai cạnh dài 2 cm và 5 cm. Chu vi tam giác là bao nhiêu?', 'An isosceles triangle has sides of 2 cm and 5 cm. What is its perimeter?', [
          ok('12 cm', '12 cm'),
          o('9 cm', '9 cm', 'Con lấy hai cạnh bằng nhau là 2 cm (bộ 2, 2, 5). Nhưng 2 + 2 = 4 < 5, không thành tam giác.', 'You used 2, 2, 5. But 2 + 2 = 4 < 5: no triangle.'),
          o('9 cm hoặc 12 cm', '9 cm or 12 cm', 'Phải thử cả hai trường hợp rồi loại trường hợp sai. Bộ 2, 2, 5 vi phạm bất đẳng thức tam giác.', 'Try both cases, then reject the bad one: 2, 2, 5 breaks the triangle inequality.')
        ], 'Hai khả năng: 2, 2, 5 (loại vì 2 + 2 < 5) hoặc 2, 5, 5 (được). Chu vi 2 + 5 + 5 = 12 (cm).', 'Either 2, 2, 5 (rejected) or 2, 5, 5 (fine): perimeter 12 cm.'),
        q('m7-ineq-towns', 'real-world', 'Ba điểm dân cư A, B, C không thẳng hàng như hình, AB = 30 km, BC = 50 km. Khoảng cách AC có thể là bao nhiêu?', 'Three villages A, B, C (not in a line) have AB = 30 km, BC = 50 km. What could AC be?', [
          ok('60 km', '60 km'),
          o('80 km', '80 km', '80 = 30 + 50, khi đó B nằm trên đoạn AC nên ba điểm thẳng hàng. Đề cho ba điểm không thẳng hàng.', '80 = 30 + 50 puts B on AC, in a line. The villages are not in a line.'),
          o('20 km', '20 km', '20 = 50 − 30, khi đó A nằm trên đoạn BC nên ba điểm thẳng hàng.', '20 = 50 − 30 puts A on BC, in a line.'),
          o('90 km', '90 km', '90 > 30 + 50 = 80. Đi thẳng từ A đến C không thể xa hơn đi vòng qua B.', '90 > 80. Going straight from A to C cannot be longer than going via B.')
        ], 'Ba điểm tạo thành tam giác, nên 50 − 30 < AC < 50 + 30, tức 20 km < AC < 80 km.', 'They form a triangle: 20 km < AC < 80 km.',
          fig(figTowns, 'Ba điểm A, B, C. Đoạn AB ghi 30 km, đoạn BC ghi 50 km, đoạn AC vẽ nét đứt màu đỏ có dấu hỏi.', 'Points A, B, C. AB is marked 30 km, BC 50 km, and AC is a dashed red line with a question mark.')),
        q('m7-ineq-quick', 'explain', 'Muốn biết ba độ dài có là độ dài ba cạnh của một tam giác không, cách kiểm nhanh nào đúng?', 'What is the right quick check for whether three lengths make a triangle?', [
          ok('So độ dài lớn nhất với tổng hai độ dài kia', 'Compare the longest with the sum of the other two'),
          o('So độ dài nhỏ nhất với tổng hai độ dài kia', 'Compare the shortest with the sum of the other two', 'Độ dài nhỏ nhất lúc nào cũng nhỏ hơn tổng hai độ dài kia, nên kiểm như vậy chẳng cho biết gì.', 'The shortest is always less than the sum of the other two, so that tells you nothing.'),
          o('Chỉ cần ba độ dài khác nhau', 'Just check the three are different', 'Ba độ dài khác nhau vẫn có thể không ghép được, như 1, 2, 4. Ba độ dài bằng nhau lại ghép được.', 'Different lengths can still fail, like 1, 2, 4; three equal ones always work.')
        ], 'Chỉ cần độ dài lớn nhất nhỏ hơn tổng hai độ dài kia; hai bất đẳng thức còn lại tự đúng.', 'If the longest is less than the sum of the other two, the other inequalities hold automatically.'),
        q('m7-ineq-flat', 'what-if', 'Ghép ba que dài 3 cm, 4 cm và 7 cm, đầu que chạm nhau từng đôi. Điều gì xảy ra?', 'Three sticks of 3 cm, 4 cm and 7 cm are joined end to end in pairs. What happens?', [
          ok('Ba que nằm thẳng hàng, không thành tam giác', 'They lie in a straight line: no triangle'),
          o('Được một tam giác rất dẹt', 'A very flat triangle', 'Khi 3 + 4 = 7 đúng bằng que dài nhất, hai que ngắn chỉ chạm nhau khi nằm sát que 7. Ba điểm thẳng hàng, không có tam giác.', 'When 3 + 4 = 7, the short sticks only meet lying flat on the long one. The points are in a line.'),
          o('Được một tam giác vuông', 'A right-angled triangle', 'Ba que không tạo được tam giác nào, nên không có góc vuông.', 'They make no triangle at all, so there is no right angle.')
        ], 'Cạnh lớn nhất bằng tổng hai cạnh kia thì ba điểm thẳng hàng. Phải nhỏ hơn hẳn mới có tam giác.', 'If the longest equals the sum of the others, the points are collinear.'),
        q('m7-gr-kite', 'explain', 'Bộ ba thanh tre nào sau đây ghép được thành khung diều hình tam giác?', 'Which set of three bamboo sticks can make a triangular kite frame?', [
          o('30 cm, 40 cm, 70 cm', '30 cm, 40 cm, 70 cm', '30 + 40 = 70 nên ba thanh chỉ xếp thẳng hàng, không thành tam giác.', '30 + 40 = 70, so the sticks lie in a straight line, not a triangle.'),
          o('20 cm, 30 cm, 60 cm', '20 cm, 30 cm, 60 cm', '20 + 30 = 50 < 60 nên hai thanh ngắn không chạm nhau được.', '20 + 30 = 50 < 60, so the two short sticks cannot meet.'),
          ok('40 cm, 50 cm, 80 cm', '40 cm, 50 cm, 80 cm'),
          o('15 cm, 25 cm, 45 cm', '15 cm, 25 cm, 45 cm', '15 + 25 = 40 < 45 nên không ghép được thành tam giác.', '15 + 25 = 40 < 45, so they cannot make a triangle.')
        ], 'Chỉ bộ 40 cm, 50 cm, 80 cm có tổng hai thanh ngắn lớn hơn thanh dài nhất: 40 + 50 = 90 > 80.', 'Only 40, 50, 80 cm works: 40 + 50 = 90 > 80.')
      ] },
    { title: { vi: 'Phần 2 · Ba đường trung tuyến, ba đường phân giác (Bài 34)', en: 'Part 2 · Medians and angle bisectors (Lesson 34)' },
      recap: [
        { vi: 'Ba đường trung tuyến cùng đi qua **trọng tâm** G. Nếu AM là trung tuyến thì AG = 2/3 AM, GM = 1/3 AM.', en: 'The three medians meet at the **centroid** G. If AM is a median, AG = 2/3 AM and GM = 1/3 AM.' },
        { vi: 'Ba đường phân giác cùng đi qua một điểm, điểm này cách đều ba cạnh của tam giác.', en: 'The three angle bisectors meet at a point equally far from the three sides.' }
      ],
      items: [
        q('m7-centroid', 'explain', 'Trong hình, M, N, P là trung điểm các cạnh của tam giác ABC. Điểm G là gì?', 'M, N, P are the midpoints of the sides of triangle ABC. What is G?', [
          ok('Trọng tâm của tam giác', 'The centroid'),
          o('Trực tâm của tam giác', 'The orthocentre', 'Trực tâm là giao điểm ba đường cao (vuông góc với cạnh). Các đoạn trong hình nối đỉnh với trung điểm, đó là trung tuyến.', 'The orthocentre is where the altitudes meet. These segments join vertices to midpoints: medians.'),
          o('Điểm cách đều ba cạnh', 'The point equally far from the sides', 'Điểm cách đều ba cạnh là giao ba đường phân giác. G là giao ba đường trung tuyến.', 'That is where the angle bisectors meet. G is where the medians meet.')
        ], 'AM, BN, CP nối mỗi đỉnh với trung điểm cạnh đối diện. Đó là ba đường trung tuyến, cắt nhau tại trọng tâm G.', 'AM, BN, CP are medians, meeting at the centroid G.', medFig),
        q('m7-centroid-ag', 'compute', 'G là trọng tâm tam giác ABC, AM là đường trung tuyến, AM = 12 cm. Tính AG.', 'G is the centroid of ABC, AM is a median, AM = 12 cm. Find AG.', [
          ok('8 cm', '8 cm'),
          o('6 cm', '6 cm', 'Con nghĩ G là trung điểm của AM. Thật ra AG = 2/3 AM.', 'You took G as the midpoint of AM. In fact AG = 2/3 AM.'),
          o('4 cm', '4 cm', 'Đó là GM = 1/3 AM. Đoạn AG dài gấp đôi GM.', 'That is GM = 1/3 AM. AG is twice GM.')
        ], 'AG = 2/3 · 12 = 8 (cm).', 'AG = 2/3 · 12 = 8 cm.', medFig),
        q('m7-centroid-gm', 'compute', 'G là trọng tâm tam giác ABC, AM là đường trung tuyến, GM = 3 cm. Tính AM.', 'G is the centroid of ABC, AM is a median, GM = 3 cm. Find AM.', [
          ok('9 cm', '9 cm'),
          o('6 cm', '6 cm', 'Đó là AG = 2 · GM. Cả đoạn AM = AG + GM = 6 + 3.', 'That is AG = 2 · GM. The whole AM = AG + GM = 6 + 3.'),
          o('4,5 cm', '4.5 cm', 'Con lấy GM là 2/3 AM. GM chỉ là 1/3 AM, nên AM = 3 · GM.', 'You treated GM as 2/3 of AM. GM is 1/3 of AM, so AM = 3 · GM.')
        ], 'GM = 1/3 AM nên AM = 3 · 3 = 9 (cm).', 'GM = 1/3 AM, so AM = 9 cm.'),
        q('m7-centroid-bg', 'compute', 'G là trọng tâm tam giác ABC, BN là đường trung tuyến, BG = 6 cm. Tính GN.', 'G is the centroid of ABC, BN is a median, BG = 6 cm. Find GN.', [
          ok('3 cm', '3 cm'),
          o('6 cm', '6 cm', 'Con nghĩ G là trung điểm BN. Thật ra BG = 2 · GN.', 'You took G as the midpoint of BN. In fact BG = 2 · GN.'),
          o('2 cm', '2 cm', 'Con lấy 1/3 của BG. GN = 1/3 BN = 1/2 BG.', 'You took a third of BG. GN = 1/3 BN = 1/2 BG.')
        ], 'BG = 2/3 BN, GN = 1/3 BN, nên GN = BG : 2 = 3 (cm).', 'BG = 2 · GN, so GN = 3 cm.'),
        q('m7-median-def', 'explain', 'Đường trung tuyến kẻ từ đỉnh A của tam giác ABC là đoạn thẳng nào?', 'The median from vertex A of triangle ABC is which segment?', [
          ok('Nối A với trung điểm của BC', 'From A to the midpoint of BC'),
          o('Kẻ từ A vuông góc với BC', 'From A perpendicular to BC', 'Đoạn kẻ từ A vuông góc với BC là đường cao.', 'The segment from A perpendicular to BC is the altitude.'),
          o('Chia góc A thành hai góc bằng nhau', 'Splitting angle A in half', 'Đoạn chia đôi góc A là đường phân giác.', 'That is the angle bisector.')
        ], 'Trung tuyến: nối đỉnh với trung điểm cạnh đối diện. Đường cao: vuông góc với cạnh đối diện. Phân giác: chia đôi góc.', 'Median: vertex to midpoint. Altitude: perpendicular. Bisector: halves the angle.'),
        q('m7-incenter-equal', 'explain', 'Giao điểm của ba đường phân giác trong một tam giác cách đều những gì?', 'The point where the three angle bisectors meet is equally far from what?', [
          ok('Ba cạnh của tam giác', 'The three sides'),
          o('Ba đỉnh của tam giác', 'The three vertices', 'Điểm cách đều ba đỉnh là giao ba đường trung trực. Giao ba phân giác cách đều ba cạnh.', 'The point equally far from the vertices is where the perpendicular bisectors meet.'),
          o('Trung điểm của ba cạnh', 'The midpoints of the sides', 'Giao ba phân giác cách đều ba cạnh, tức là khoảng cách vuông góc tới mỗi cạnh bằng nhau, không phải tới trung điểm.', 'It is equally far from the sides (perpendicular distance), not from the midpoints.')
        ], 'Mỗi điểm trên tia phân giác của một góc cách đều hai cạnh của góc ấy, nên giao ba phân giác cách đều ba cạnh.', 'A point on an angle bisector is equally far from its two arms, so the meeting point is equally far from all three sides.'),
        q('m7-incenter-dist', 'compute', 'I là giao điểm ba đường phân giác của tam giác ABC; ID ⊥ BC tại D, ID = 2 cm. Khoảng cách từ I đến cạnh AB bằng bao nhiêu?', 'I is where the angle bisectors of ABC meet; ID ⊥ BC at D, ID = 2 cm. How far is I from side AB?', [
          ok('2 cm', '2 cm'),
          o('Bằng độ dài IA', 'The length IA', 'IA là khoảng cách tới đỉnh A. Khoảng cách tới cạnh AB là đoạn vuông góc IF, bằng ID.', 'IA is the distance to the vertex. The distance to side AB is the perpendicular IF, equal to ID.'),
          o('Chưa biết, phải đo', 'We cannot tell without measuring', 'Giao ba phân giác cách đều ba cạnh, nên IF = ID = 2 cm, không cần đo.', 'It is equally far from all sides, so IF = ID = 2 cm.')
        ], 'I cách đều ba cạnh nên ID = IE = IF = 2 cm.', 'I is equally far from the sides: ID = IE = IF = 2 cm.',
          fig(figIncenter, 'Tam giác ABC, các đường phân giác nét đứt gặp nhau tại I. Từ I kẻ các đoạn vuông góc ID xuống BC (màu đỏ), IE xuống CA và IF xuống AB.', 'Triangle ABC; dashed bisectors meet at I. Perpendiculars from I: ID to BC (red), IE to CA and IF to AB.'))
    ] },
    { title: { vi: 'Phần 3 · Ba đường trung trực, ba đường cao (Bài 35)', en: 'Part 3 · Perpendicular bisectors and altitudes (Lesson 35)' },
      recap: [
        { vi: 'Ba đường trung trực của tam giác cùng đi qua một điểm, điểm này cách đều ba đỉnh.', en: 'The three perpendicular bisectors meet at a point equally far from the three vertices.' },
        { vi: 'Ba đường cao cùng đi qua một điểm gọi là **trực tâm**. Ở tam giác vuông, trực tâm là đỉnh góc vuông. Ở tam giác tù, trực tâm nằm ngoài tam giác.', en: 'The three altitudes meet at the **orthocentre**: at the right-angle vertex of a right triangle, outside an obtuse triangle.' }
      ],
      items: [
        q('m7-well', 'real-world', 'Ba ngôi nhà A, B, C không thẳng hàng như hình. Muốn đào một cái giếng cách đều ba ngôi nhà thì đặt giếng ở đâu?', 'Three houses A, B, C are not in a line. Where should a well go so it is equally far from all three?', [
          ok('Giao điểm ba đường trung trực của tam giác ABC', 'Where the perpendicular bisectors of ABC meet'),
          o('Giao điểm ba đường trung tuyến của tam giác ABC', 'Where the medians of ABC meet', 'Trọng tâm nói chung không cách đều ba đỉnh. Điểm cách đều ba đỉnh là giao ba đường trung trực.', 'The centroid is not usually equally far from the vertices.'),
          o('Giao điểm ba đường phân giác của tam giác ABC', 'Where the angle bisectors of ABC meet', 'Giao ba phân giác cách đều ba cạnh, không phải ba đỉnh.', 'That point is equally far from the sides, not the vertices.')
        ], 'Mỗi điểm trên trung trực của AB cách đều A và B. Giao ba đường trung trực cách đều cả A, B, C.', 'Points on the perpendicular bisector of AB are equally far from A and B; the meeting point is equally far from A, B, C.',
          fig(figWell, 'Ba ngôi nhà A, B, C không thẳng hàng. Cái giếng có dấu hỏi nằm ở chỗ cách đều ba nhà: ba đoạn nét đứt từ giếng tới ba nhà dài bằng nhau.', 'Three houses A, B, C, not in a line. A well with a question mark stands equally far from all three: the three dashed lines to the houses are the same length.')),
        q('m7-circum-dist', 'compute', 'O là giao điểm ba đường trung trực của tam giác ABC, OA = 5 cm. Tính OC.', 'O is where the perpendicular bisectors of ABC meet, OA = 5 cm. Find OC.', [
          ok('5 cm', '5 cm'),
          o('10 cm', '10 cm', 'Con nhân đôi như với trọng tâm rồi. Giao ba đường trung trực cách đều ba đỉnh nên OA = OB = OC.', 'You doubled it as with a centroid. This point is equally far from the vertices: OA = OB = OC.'),
          o('2,5 cm', '2.5 cm', 'Con chia đôi OA. O cách đều ba đỉnh nên OC = OA.', 'You halved OA. O is equally far from the vertices, so OC = OA.')
        ], 'O cách đều ba đỉnh nên OA = OB = OC = 5 cm.', 'OA = OB = OC = 5 cm.'),
        q('m7-alt-def', 'explain', 'Đường cao kẻ từ đỉnh A của tam giác ABC là đoạn thẳng nào?', 'The altitude from vertex A of triangle ABC is which segment?', [
          ok('Kẻ từ A vuông góc với đường thẳng BC', 'From A perpendicular to line BC'),
          o('Nối A với trung điểm của BC', 'From A to the midpoint of BC', 'Đó là đường trung tuyến. Đường cao phải vuông góc với BC.', 'That is the median. The altitude must be perpendicular to BC.'),
          o('Chia góc A thành hai góc bằng nhau', 'Splitting angle A in half', 'Đó là đường phân giác. Đường cao vuông góc với cạnh đối diện.', 'That is the bisector. The altitude is perpendicular to the opposite side.')
        ], 'Đường cao từ A là đoạn vuông góc kẻ từ A đến đường thẳng BC.', 'The altitude from A is the perpendicular from A to line BC.'),
        q('m7-ortho-right', 'explain', 'Tam giác ABC vuông tại A. Trực tâm của tam giác ở đâu?', 'Triangle ABC has a right angle at A. Where is its orthocentre?', [
          ok('Tại đỉnh A', 'At vertex A'),
          o('Tại trung điểm của BC', 'At the midpoint of BC', 'Con nhầm với giao ba đường trung trực. Hai cạnh góc vuông AB, AC đã là hai đường cao, cắt nhau tại A.', 'You mixed it up with the perpendicular bisectors. The legs AB and AC are altitudes and meet at A.'),
          o('Nằm ngoài tam giác', 'Outside the triangle', 'Trực tâm nằm ngoài khi tam giác có góc tù. Tam giác vuông có trực tâm ở đỉnh góc vuông.', 'It is outside for an obtuse triangle. For a right triangle it is at the right-angle vertex.')
        ], 'AB ⊥ AC nên AB là đường cao từ B, AC là đường cao từ C; chúng cắt nhau tại A.', 'AB ⊥ AC, so AB and AC are altitudes; they meet at A.'),
        q('m7-ortho-obtuse', 'explain', 'Tam giác ABC có ∠A = 120°. Trực tâm của tam giác nằm ở đâu?', 'Triangle ABC has ∠A = 120°. Where is its orthocentre?', [
          ok('Nằm ngoài tam giác', 'Outside the triangle'),
          o('Nằm trong tam giác', 'Inside the triangle', 'Trực tâm nằm trong khi cả ba góc đều nhọn. Tam giác này có góc tù.', 'It is inside only when all angles are acute. This triangle is obtuse.'),
          o('Nằm trên cạnh BC', 'On side BC', 'Trực tâm nằm trên tam giác (ở một đỉnh) khi tam giác vuông. Tam giác có góc tù thì trực tâm ở ngoài.', 'It lies on the triangle (at a vertex) for a right triangle. For an obtuse one it is outside.')
        ], 'Tam giác nhọn có trực tâm ở trong, tam giác vuông ở đỉnh góc vuông, tam giác tù ở ngoài.', 'Acute: inside; right: at the right angle; obtuse: outside.'),
        q('m7-alt-concur', 'explain', 'Trong hình, AD và BE là hai đường cao của tam giác ABC, cắt nhau tại H. Đường thẳng CH có quan hệ gì với AB?', 'AD and BE are altitudes of triangle ABC meeting at H. How is line CH related to AB?', [
          ok('CH vuông góc với AB', 'CH is perpendicular to AB'),
          o('CH đi qua trung điểm của AB', 'CH passes through the midpoint of AB', 'Đó là tính chất của trung tuyến. H là giao các đường cao, nên CH là đường cao thứ ba.', 'That is the median’s property. H is where the altitudes meet, so CH is the third altitude.'),
          o('CH là phân giác của góc C', 'CH bisects angle C', 'Phân giác chia đôi góc. Ba đường cao đồng quy, nên CH là đường cao, vuông góc với AB.', 'A bisector halves the angle. The altitudes are concurrent, so CH is an altitude.')
        ], 'Ba đường cao cùng đi qua trực tâm H, nên đường thẳng CH là đường cao thứ ba, tức CH ⊥ AB.', 'All three altitudes pass through H, so CH is the third altitude: CH ⊥ AB.',
          fig(figAltitudes, 'Tam giác ABC. Đường cao AD vuông góc với BC tại D và đường cao BE vuông góc với CA tại E, màu đỏ, cắt nhau tại H. Đường thẳng nét đứt đi từ C qua H tới cạnh AB.', 'Triangle ABC. Red altitudes AD (⊥ BC at D) and BE (⊥ CA at E) meet at H. A dashed line runs from C through H to side AB.')),
        q('m7-equilateral', 'explain', 'Trong một tam giác đều, trọng tâm, trực tâm, giao ba đường phân giác và giao ba đường trung trực có vị trí thế nào?', 'In an equilateral triangle, how do the centroid, orthocentre, bisector point and perpendicular-bisector point compare?', [
          ok('Trùng nhau tại một điểm', 'They are the same point'),
          o('Là bốn điểm khác nhau', 'Four different points', 'Trong tam giác đều, mỗi đường trung tuyến cũng là đường cao, phân giác và trung trực, nên bốn điểm trùng nhau.', 'In an equilateral triangle each median is also an altitude, bisector and perpendicular bisector.'),
          o('Chỉ trọng tâm và trực tâm trùng nhau', 'Only centroid and orthocentre coincide', 'Không chỉ hai điểm đó. Cả bốn đường cùng là một đường thẳng, nên cả bốn điểm trùng nhau.', 'Not just two: all four lines are the same line, so all four points coincide.')
        ], 'Tam giác đều có tính đối xứng. Từ mỗi đỉnh, trung tuyến, đường cao, phân giác và trung trực trùng nhau.', 'By symmetry, from each vertex the median, altitude, bisector and perpendicular bisector coincide.'),
        q('m7-inside', 'explain', 'Điểm nào dưới đây luôn nằm bên trong tam giác, dù tam giác nhọn, vuông hay tù?', 'Which point always lies inside the triangle, whether acute, right or obtuse?', [
          ok('Trọng tâm', 'The centroid'),
          o('Trực tâm', 'The orthocentre', 'Trực tâm nằm ngoài khi tam giác tù, nằm ở đỉnh khi tam giác vuông.', 'The orthocentre is outside an obtuse triangle and at a vertex of a right one.'),
          o('Giao ba đường trung trực', 'The perpendicular-bisector point', 'Với tam giác tù, giao ba đường trung trực nằm ngoài tam giác.', 'For an obtuse triangle it lies outside.')
        ], 'Ba đường trung tuyến luôn nằm trong tam giác, nên trọng tâm luôn ở bên trong.', 'Medians always lie inside, so the centroid is always inside.')
    ] }
  ];

  /* Xem lại bài: sau khi chấm, câu có link tới bài học dạy đúng phần đó (js/mock-exams.js, trường review). */
  var REVIEW = {
    'm7-triangle-sides': 'm7-ineq-which m7-ineq-third m7-ineq-count m7-ineq-iso m7-ineq-towns m7-ineq-quick m7-ineq-flat',
    'm7-geo-real': 'm7-gr-kite'
  };
  Object.keys(REVIEW).forEach(function (lesson) {
    REVIEW[lesson].split(' ').forEach(function (qid) {
      var hit = null;
      groups.forEach(function (g) { g.items.forEach(function (it) { if (it.id === qid) hit = it; }); });
      if (!hit) throw new Error('toan7-t4: REVIEW names an unknown question ' + qid);
      hit.review = lesson;
    });
  });

  var written = [
    { id: 'w1', points: 1,
      prompt: { vi: '**Bài 1** (1 điểm). Tam giác ABC có AB = 1 cm, BC = 5 cm và độ dài AC là một số nguyên (cm).\na) Tìm AC.\nb) Tam giác ABC là tam giác gì? Tính chu vi của nó.', en: '**Problem 1** (1 point). Triangle ABC has AB = 1 cm, BC = 5 cm and AC is a whole number of cm.\na) Find AC.\nb) What kind of triangle is ABC? Find its perimeter.' },
      solution: { vi: 'a) Theo bất đẳng thức tam giác: BC − AB < AC < BC + AB, tức là 5 − 1 < AC < 5 + 1, hay 4 < AC < 6.\nAC là số nguyên nên **AC = 5 cm**.\nb) AC = BC = 5 cm nên tam giác ABC **cân tại C**.\nChu vi: 1 + 5 + 5 = **11 cm**.\nTự chấm:\n• Đúng hết: a) viết được 4 < AC < 6 và ra AC = 5 cm; b) nêu cân tại C và chu vi 11 cm.\n• Đúng một phần: a) đúng nhưng b) thiếu tên đỉnh cân hoặc sai chu vi; hoặc a) ra đúng 5 cm mà không viết bất đẳng thức.\n• Chưa đúng: dùng dấu ≤ nên ra nhiều giá trị (4, 5, 6), hoặc không dùng bất đẳng thức tam giác.',
        en: 'a) Triangle inequality: 5 − 1 < AC < 5 + 1, so 4 < AC < 6. AC is whole, so **AC = 5 cm**.\nb) AC = BC = 5 cm: **isosceles at C**. Perimeter 1 + 5 + 5 = **11 cm**.\nSelf-marking:\n• All right: 4 < AC < 6 and AC = 5; isosceles at C and 11 cm.\n• Partly right: a) right but b) incomplete or wrong perimeter; or AC = 5 without the inequality.\n• Not yet right: using ≤ and getting several values, or no triangle inequality.' } },
    { id: 'w2', points: 1,
      prompt: { vi: '**Bài 2** (1 điểm). Tam giác ABC có hai đường trung tuyến AM và BN cắt nhau tại G. Biết AM = 9 cm, BN = 12 cm. Tính AG, GM, BG, GN.', en: '**Problem 2** (1 point). In triangle ABC the medians AM and BN meet at G, with AM = 9 cm and BN = 12 cm. Find AG, GM, BG and GN.' },
      solution: { vi: 'G là giao hai đường trung tuyến nên G là **trọng tâm** của tam giác ABC.\nAG = 2/3 · AM = 2/3 · 9 = **6 cm**; GM = AM − AG = 9 − 6 = **3 cm**.\nBG = 2/3 · BN = 2/3 · 12 = **8 cm**; GN = BN − BG = 12 − 8 = **4 cm**.\nTự chấm:\n• Đúng hết: nêu G là trọng tâm và ra đủ 6 cm, 3 cm, 8 cm, 4 cm.\n• Đúng một phần: đúng cho một đường trung tuyến, sai ở đường kia; hoặc đúng số nhưng không nói G là trọng tâm.\n• Chưa đúng: coi G là trung điểm (ra 4,5 cm và 6 cm), hoặc đảo 2/3 với 1/3.',
        en: 'G is where two medians meet, so G is the **centroid**. AG = 2/3 · 9 = **6 cm**, GM = **3 cm**; BG = 2/3 · 12 = **8 cm**, GN = **4 cm**.\nSelf-marking:\n• All right: G named as centroid and 6, 3, 8, 4 cm.\n• Partly right: one median right, the other wrong; or right numbers without naming the centroid.\n• Not yet right: G taken as a midpoint (4.5 and 6), or 2/3 and 1/3 swapped.' } },
    { id: 'w3', points: 1,
      prompt: { vi: '**Bài 3** (1 điểm). Tam giác nhọn ABC có ∠BAC = 60°. Hai đường cao BD (D ∈ AC) và CE (E ∈ AB) cắt nhau tại H.\na) Vì sao AH ⊥ BC?\nb) Tính ∠ABD và ∠BHC.', en: '**Problem 3** (1 point). Acute triangle ABC has ∠BAC = 60°. Altitudes BD (D on AC) and CE (E on AB) meet at H.\na) Why is AH ⊥ BC?\nb) Find ∠ABD and ∠BHC.' },
      solution: { vi: 'a) H là giao của hai đường cao BD và CE nên H là **trực tâm** của tam giác ABC. Ba đường cao cùng đi qua trực tâm, nên AH nằm trên đường cao kẻ từ A: **AH ⊥ BC**.\nb) Tam giác ABD vuông tại D: ∠ABD = 90° − ∠BAD = 90° − 60° = **30°**.\nTam giác BEH vuông tại E có ∠EBH = ∠ABD = 30°, nên ∠BHE = 90° − 30° = 60°.\nE, H, C thẳng hàng nên ∠BHC kề bù với ∠BHE: ∠BHC = 180° − 60° = **120°**.\nTự chấm:\n• Đúng hết: a) nêu H là trực tâm, ba đường cao đồng quy; b) ra 30° và 120° có lí do.\n• Đúng một phần: a) đúng và b) ra 30° nhưng chưa tính được ∠BHC; hoặc b) đúng nhưng a) chỉ nói "nhìn hình thấy vuông".\n• Chưa đúng: nhầm H với trọng tâm, hoặc không tính được góc nào.',
        en: 'a) H is where two altitudes meet, so H is the **orthocentre**; all three altitudes pass through it, so AH lies on the altitude from A: **AH ⊥ BC**.\nb) Right triangle ABD: ∠ABD = 90° − 60° = **30°**. Right triangle BEH: ∠BHE = 90° − 30° = 60°. E, H, C are collinear, so ∠BHC = 180° − 60° = **120°**.\nSelf-marking:\n• All right: orthocentre and concurrency in a); 30° and 120° with reasons in b).\n• Partly right: a) right and 30° found but not ∠BHC; or b) right but a) only "it looks perpendicular".\n• Not yet right: H confused with the centroid, or no angles found.' } }
  ];

  KL.mockExams.register({
    id: 'toan7-t4', course: 'toan7', grade: 7, month: 4, minutes: 45,
    title: { vi: 'Thi thử tháng 4 · Toán 7', en: 'April practice test · Grade 7 maths' },
    scope: { vi: 'Chương IX · Quan hệ giữa các yếu tố trong tam giác, Bài 33–35', en: 'Chapter IX · Relations in a triangle, Lessons 33–35' },
    intro: [{ vi: 'Mỗi phần có mục **Ôn nhanh**, con mở ra xem nếu cần. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải để tự chấm.', en: 'Each part has a **Quick recap** you can open. Do the written problems on paper and mark them after submitting.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
