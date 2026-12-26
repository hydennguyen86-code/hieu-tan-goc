/* Bộ luyện Toán 8 học kỳ 1, phần đại số và thống kê: đa thức, hằng đẳng thức, phân tích nhân tử, dữ liệu và biểu đồ (chương I, II và V).
 * 17 kỹ năng của 6 bài (m8-polynomials … m8-data-charts), mỗi kỹ năng 2 câu: <kỹ năng>-de1 (thông hiểu), <kỹ năng>-de2 (vận dụng). 34 câu, 3 bộ.
 * Phạm vi và thuật ngữ đối chiếu SGK Toán 8 tập một (Kết nối tri thức), bài 1 đến 9 và 18 đến 20; câu chữ, số liệu và hình đều tự soạn.
 * Tệp THUẦN DỮ LIỆU, cùng khuôn với drills/toan8-dai-so.js. Dòng "lỗi" cạnh mỗi lựa chọn sai ghi lỗi thật mà lựa chọn đó ứng với.
 * Hình: khung rộng 400, chữ cỡ 20 trở lên, vẽ đúng tỉ lệ; nhãn trong hình dùng ký hiệu chung cho cả hai ngôn ngữ; hình không ghi đáp án.
 * Kiểm: tests/drills-toan8-dai-so-1.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var INK = '#1e293b', SOFT = '#64748b', GRID = '#e2e8f0', BLUE = '#2563eb', RED = '#dc2626', FILL = '#e0f2fe', DEEP = '#93c5fd';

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
      (opt.dash ? ' stroke-dasharray="6 6"' : '') + (opt.cls ? ' class="' + opt.cls + '"' : '') + ' stroke-linecap="round"/>';
  }
  /** Chữ có tâm (theo chiều dọc) tại P. */
  function label(P, s, opt) {
    opt = opt || {};
    return '<text x="' + f(P[0]) + '" y="' + f(P[1] + 7) + '" text-anchor="' + (opt.anchor || 'middle') + '" font-size="' + (opt.size || 20) + '" font-weight="' + (opt.weight || 700) +
      '" fill="' + (opt.color || INK) + '"' + (opt.halo ? ' stroke="#ffffff" stroke-width="5" paint-order="stroke"' : '') + '>' + s + '</text>';
  }
  function dot(P, color, r) { return '<circle cx="' + f(P[0]) + '" cy="' + f(P[1]) + '" r="' + (r || 5) + '" fill="' + (color || INK) + '"/>'; }
  function rect(x, y, w, h, fill, cls) {
    return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="2.5"' + (cls ? ' class="' + cls + '"' : '') + '/>';
  }
  function poly(pts, fill, cls) {
    return '<polygon points="' + pts.map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' ') + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"' + (cls ? ' class="' + cls + '"' : '') + '/>';
  }
  function svg(h, body, altVi, altEn) {
    return { svg: '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img">' + body + '</svg>', alt: { vi: altVi, en: altEn } };
  }
  /** Hình hộp chữ nhật: góc dưới bên trái mặt trước (x, y), rộng w, cao h; chiều sâu thật d vẽ xiên 45°, ngắn còn một nửa. */
  function cuboid(x, y, w, h, d) {
    var k = d * 0.5 * Math.SQRT1_2;
    return { k: k, s: rect(x, y - h, w, h, FILL, 'front') + poly([[x, y - h], [x + k, y - h - k], [x + w + k, y - h - k], [x + w, y - h]], '#f0f9ff') +
      poly([[x + w, y - h], [x + w + k, y - h - k], [x + w + k, y - k], [x + w, y]], '#bae6fd') };
  }

  var FIG = {};

  /* ============ Hình của từng câu ============ */
  (function () {   // hộp quà 20 × 20 × 15, 8 px mỗi cm
    var x = 90, y = 222, w = 160, h = 120, b = cuboid(x, y, w, h, 160), k = b.k, R = { color: RED, w: 6, cls: 'ribbon' }, C = [x + w / 2 + k / 2, y - h - k / 2], s = b.s;
    s += line([x + w / 2, y], [x + w / 2, y - h], R) + line([x + w / 2, y - h], [x + w / 2 + k, y - h - k], R);
    s += line([x + w + k / 2, y - k / 2], [x + w + k / 2, y - h - k / 2], R) + line([x + k / 2, y - h - k / 2], [x + w + k / 2, y - h - k / 2], R);
    s += '<ellipse cx="' + f(C[0] - 19) + '" cy="' + f(C[1] - 13) + '" rx="19" ry="10" transform="rotate(25 ' + f(C[0] - 19) + ' ' + f(C[1] - 13) + ')" fill="#fecaca" stroke="' + RED + '" stroke-width="4"/>' +
      '<ellipse cx="' + f(C[0] + 19) + '" cy="' + f(C[1] - 13) + '" rx="19" ry="10" transform="rotate(-25 ' + f(C[0] + 19) + ' ' + f(C[1] - 13) + ')" fill="#fecaca" stroke="' + RED + '" stroke-width="4"/>' + dot(C, RED, 7);
    s += label([x + w / 2, y + 20], 'x', { size: 24 }) + label([x + w + k / 2 + 16, y - k / 2 + 14], 'x', { size: 24 }) + label([x - 20, y - h / 2], 'y', { size: 24 });
    FIG['m8-pl-value-de2'] = svg(256, s, 'Hộp quà có đáy vuông cạnh x, chiều cao y. Hai vòng ruy băng vuông góc với nhau, thắt nơ ở giữa mặt trên.', 'A gift box with a square base of side x and height y. Two ribbon loops cross at right angles, with a bow on top.');
  })();
  (function () {   // tam giác 11, 15, 14 (ứng với x = 4), 18 px mỗi mét
    var B = [65, 206], C = [335, 206], A = [65 + 90, 206 - 18 * Math.sqrt(96)];
    FIG['m8-po-addsub-de2'] = svg(246, poly([A, B, C], FILL, 'garden') + label([98, 112], '2x + 3', { anchor: 'end' }) + label([200, 228], '4x − 1') + label([264, 110], '?', { size: 24, color: RED }),
      'Mảnh vườn hình tam giác có hai cạnh 2x + 3 và 4x − 1, cạnh thứ ba chưa biết.', 'A triangular garden with sides 2x + 3 and 4x − 1; the third side is unknown.');
  })();
  (function () {   // lưới nhân (x − 2y)(x² + xy)
    var cells = [['·', 'x²', 'xy'], ['x', '?', '?'], ['−2y', '?', '?']], s = '', w = 100, h = 50;
    cells.forEach(function (row, r) { row.forEach(function (v, c) { s += rect(50 + c * w, 12 + r * h, w, h, r && c ? '#ffffff' : FILL) + label([50 + c * w + w / 2, 12 + r * h + h / 2], v, { size: 22, color: v === '?' ? RED : INK }); }); });
    FIG['m8-po-mul-de1'] = svg(174, s, 'Lưới nhân: hai hàng ghi x và −2y, hai cột ghi x² và xy, bốn ô bên trong để trống.', 'A multiplication grid: rows x and −2y, columns x² and xy, with four empty cells.');
  })();
  (function () {   // bể kính ứng với x = 10: 30 × 20 × 23, 5 px mỗi cm
    var x = 115, y = 190, w = 150, h = 115, b = cuboid(x, y, w, h, 100), k = b.k, D = { dash: true, w: 2, color: SOFT };
    var s = b.s + line([x, y], [x + k, y - k], D) + line([x + k, y - k], [x + w + k, y - k], D) + line([x + k, y - k], [x + k, y - h - k], D);
    s += label([x + w / 2, y + 20], '3x', { size: 22 }) + label([x + w + k / 2 + 22, y - k / 2 + 13], '2x', { size: 22 }) + label([x - 20, y - h / 2], '?', { size: 24, color: RED });
    FIG['m8-po-div-de2'] = svg(224, s, 'Bể kính hình hộp chữ nhật, đáy có hai cạnh 3x và 2x, chiều cao chưa biết.', 'A glass tank shaped like a cuboid; the base measures 3x by 2x and the height is unknown.');
  })();
  (function () {   // miếng lót cốc: 5x và 2, vẽ với x = 1,6 cm, 20 px mỗi cm
    var x = 110, y = 42, a = 160, b = 40;
    var s = rect(x, y, a, a, '#fef3c7', 'big') + rect(x + a, y, b, a, DEEP, 'strip') + rect(x, y + a, a, b, DEEP, 'strip') + rect(x + a, y + a, b, b, '#fef3c7', 'small');
    s += label([x + a / 2, y - 18], '5x', { size: 22 }) + label([x + a + b / 2, y - 18], '2', { size: 22 }) + label([x - 24, y + a / 2], '5x', { size: 22 }) + label([x - 20, y + a + b / 2], '2', { size: 22 });
    FIG['m8-id-square-de2'] = svg(258, s, 'Hình vuông cạnh 5x + 2 chia thành hình vuông lớn cạnh 5x, hình vuông nhỏ cạnh 2 và hai mảnh chữ nhật màu xanh.', 'A square of side 5x + 2 split into a large square of side 5x, a small square of side 2 and two blue rectangles.');
  })();
  (function () {   // hai thùng cạnh 8 và 12 (ứng với x = 8), 9 px mỗi dm
    var A = cuboid(45, 178, 72, 72, 72), B = cuboid(205, 178, 108, 108, 108);
    FIG['m8-cb-apply-de1'] = svg(214, A.s + B.s + label([81, 198], 'x', { size: 22 }) + label([259, 198], 'x + 4', { size: 22 }), 'Hai thùng hình lập phương đặt cạnh nhau: thùng nhỏ cạnh x, thùng lớn cạnh x + 4.', 'Two cube-shaped crates side by side: the small one has edge x, the large one edge x + 4.');
  })();
  (function () {   // thảm: bán kính 9 và 4, 11 px mỗi dm
    var C = [200, 112], R = 99, r = 44, P = [C[0], C[1] - R];
    var s = '<circle cx="200" cy="112" r="' + R + '" fill="' + DEEP + '" stroke="' + INK + '" stroke-width="2.5"/><circle cx="200" cy="112" r="' + r + '" fill="#ffffff" stroke="' + INK + '" stroke-width="2.5"/>';
    s += line(C, P, { w: 2.5, color: RED }) + line(C, [C[0] + r, C[1]], { w: 2.5 }) + dot(C, INK, 4) + label([C[0], C[1] + 20], '4 dm') + label([C[0] + 32, C[1] - 65], '9 dm', { color: '#991b1b' });
    FIG['m8-fc-apply-de2'] = svg(224, s, 'Tấm thảm tròn bán kính 9 dm có lỗ tròn cùng tâm, bán kính 4 dm.', 'A round rug of radius 9 dm with a round hole of radius 4 dm at the same centre.');
  })();
  (function () {   // nhiệt độ hai thành phố, trục đứng từ 0, 5 px mỗi độ
    var X0 = 62, Y0 = 228, ux = 62, A = [22, 24, 23, 21, 25], B = [31, 29, 33, 32, 31], s = '', i;
    function at(d, t) { return [X0 + (d - 0.5) * ux, Y0 - 5 * t]; }
    for (i = 0; i <= 40; i += 10) s += line([X0, Y0 - 5 * i], [X0 + 5 * ux, Y0 - 5 * i], { color: i ? GRID : INK, w: i ? 1.5 : 2 }) + label([X0 - 10, Y0 - 5 * i], String(i), { anchor: 'end', weight: 500, color: SOFT });
    s += line([X0, Y0], [X0, 12], { w: 2 }) + label([X0 + 10, 14], '°C', { anchor: 'start', color: SOFT });
    [[A, BLUE, 19, 'A'], [B, RED, -19, 'B']].forEach(function (g) {
      for (i = 1; i < 5; i++) s += line(at(i, g[0][i - 1]), at(i + 1, g[0][i]), { color: g[1], w: 3.5, cls: 'graph' });
      g[0].forEach(function (t, j) { var P = at(j + 1, t); s += dot(P, g[1]) + label([P[0], P[1] + g[2]], String(t), { color: g[1], halo: true }); });
      s += label([at(5, 0)[0] + 24, at(5, g[0][4])[1]], g[3], { size: 22, color: g[1] });
    });
    for (i = 1; i <= 5; i++) s += label([at(i, 0)[0], Y0 + 18], String(i), { weight: 500, color: SOFT });
    FIG['m8-dc-chart-de1'] = svg(258, s, 'Biểu đồ đoạn thẳng nhiệt độ (°C) trong 5 ngày. Thành phố A: 22, 24, 23, 21, 25. Thành phố B: 31, 29, 33, 32, 31.', 'A line chart of temperatures (°C) over 5 days. City A: 22, 24, 23, 21, 25. City B: 31, 29, 33, 32, 31.');
  })();
  (function () {   // hai hình quạt tròn 30% và 20%
    function pie(cx, pct, name) {
      var cy = 88, r = 76, a = pct / 100 * 2 * Math.PI, m = a / 2;
      return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#f1f5f9" stroke="' + INK + '" stroke-width="2.5"/><path class="pie" data-pct="' + pct + '" d="M' + cx + ' ' + cy + ' L' + cx + ' ' + (cy - r) + ' A' + r + ' ' + r + ' 0 0 1 ' + (cx + r * Math.sin(a)).toFixed(2) + ' ' + (cy - r * Math.cos(a)).toFixed(2) + ' Z" fill="' + DEEP + '" stroke="' + INK + '" stroke-width="2.5"/>' +
        label([cx + 47 * Math.sin(m), cy - 47 * Math.cos(m)], pct + '%') + label([cx, cy + r + 22], name, { size: 22 });
    }
    FIG['m8-dc-chart-de2'] = svg(202, pie(105, 30, 'A') + pie(295, 20, 'B'), 'Hai hình quạt tròn to bằng nhau: phần tô xanh chiếm 30% ở trường A và 20% ở trường B.', 'Two pie charts of the same size: the blue part is 30% for school A and 20% for school B.');
  })();

  KL.toan8Algebra1Drills = [
    { id: 'toan8-da-thuc', title: { vi: 'Toán 8 kì 1 · Đa thức', en: 'Maths 8 term 1 · Polynomials' },
      goal: { vi: 'Mỗi kĩ năng 2 câu: một câu để hiểu, một câu để vận dụng.', en: 'Two questions per skill: one to understand it, one to use it.' },
      reviews: ['m8-polynomials', 'm8-poly-ops'],
      levels: [
        { key: 'm8-pl-terms', title: { vi: 'Đơn thức: hệ số, phần biến, đồng dạng', en: 'Monomials: coefficient, variable part, like terms' }, count: 2 },
        { key: 'm8-pl-degree', title: { vi: 'Thu gọn đa thức và tìm bậc', en: 'Simplifying polynomials and finding the degree' }, count: 2 },
        { key: 'm8-pl-value', title: { vi: 'Tính giá trị của đa thức', en: 'Evaluating polynomials' }, count: 2 },
        { key: 'm8-po-addsub', title: { vi: 'Cộng và trừ đa thức', en: 'Adding and subtracting polynomials' }, count: 2 },
        { key: 'm8-po-mul', title: { vi: 'Nhân đa thức', en: 'Multiplying polynomials' }, count: 2 },
        { key: 'm8-po-div', title: { vi: 'Chia đa thức cho đơn thức', en: 'Dividing a polynomial by a monomial' }, count: 2 }],
      questions: [
    q('m8-pl-terms-de1', 'compute', 'm8-pl-terms', 'm8-polynomials', 'Thu gọn đơn thức 5xy² · (−2)x³ rồi đọc hệ số và phần biến. Kết quả nào đúng?', 'Simplify the monomial 5xy² · (−2)x³, then read its coefficient and variable part. Which result is right?',
      [
        o('Hệ số 5, phần biến xy²', 'Coefficient 5, variable part xy²', 'Đây mới là phần đứng trước dấu nhân. Con nhân tiếp với (−2)x³ rồi mới đọc.', 'This is only the part before the multiplication sign. Multiply by (−2)x³ first, then read.'), // lỗi: chỉ đọc nhân tử đầu
        o('Hệ số −10, phần biến x³y²', 'Coefficient −10, variable part x³y²', 'Hệ số đã đúng. Con đếm lại xem x · x³ có tất cả bao nhiêu thừa số x.', 'The coefficient is right. Count how many factors of x there are in x · x³.'), // lỗi: quên x có số mũ 1
        o('Hệ số −10, phần biến x⁴y²', 'Coefficient −10, variable part x⁴y²', 'Nhân các số: 5 · (−2) = −10. Nhân các biến: x · x³ · y² = x⁴y².', 'Multiply the numbers: 5 · (−2) = −10. Multiply the variables: x · x³ · y² = x⁴y².', true),
        o('Hệ số 3, phần biến x⁴y²', 'Coefficient 3, variable part x⁴y²', 'Phần biến đã đúng. Giữa hai số 5 và −2 là phép nhân, con tính lại hệ số.', 'The variable part is right. The numbers 5 and −2 are multiplied, so work out the coefficient again.')], // lỗi: cộng hai hệ số
      'Thu gọn đơn thức thì nhân số với số, nhân các luỹ thừa cùng biến với nhau: 5xy² · (−2)x³ = −10x⁴y².',
      'To simplify a monomial, multiply the numbers together and the powers of each variable together: 5xy² · (−2)x³ = −10x⁴y².'),
    q('m8-pl-terms-de2', 'find-error', 'm8-pl-terms', 'm8-polynomials', 'Bình nói: “6x²y và 6xy² là hai đơn thức đồng dạng.” Nhận xét nào đúng?', 'Binh says: “6x²y and 6xy² are like terms.” Which comment is right?',
      [
        o('Bình sai, vì hai phần biến khác nhau', 'Binh is wrong: the variable parts differ', 'x²y và xy² có số mũ của x, của y khác nhau nên không gộp được.', 'x²y and xy² have different powers of x and y, so they cannot be combined.', true),
        o('Bình đúng, vì cả hai đều có bậc 3', 'Binh is right: both have degree 3', 'Cùng bậc chưa đủ. Con so số mũ của từng biến ở hai đơn thức.', 'The same degree is not enough. Compare the power of each variable in the two monomials.'), // lỗi: nhầm cùng bậc với đồng dạng
        o('Bình đúng, vì hệ số đều bằng 6', 'Binh is right: both coefficients are 6', 'Hệ số không quyết định hai đơn thức có đồng dạng hay không. Con nhìn sang phần chữ.', 'Coefficients do not decide whether terms are alike. Look at the letters.'), // lỗi: xét hệ số thay vì phần biến
        o('Bình sai, vì hai hệ số giống nhau', 'Binh is wrong: the coefficients are equal', 'Hai đơn thức đồng dạng vẫn có thể cùng hệ số, như 6x và 6x. Con tìm một lí do khác.', 'Like terms may have equal coefficients, such as 6x and 6x. Look for another reason.')], // lỗi: tưởng đồng dạng thì hệ số phải khác nhau
      'Hai đơn thức đồng dạng phải có hệ số khác 0 và cùng phần biến. Thử x = 1, y = 2: x²y = 2 còn xy² = 4.',
      'Like terms need nonzero coefficients and the same variable part. Try x = 1, y = 2: x²y = 2 but xy² = 4.'),
    q('m8-pl-degree-de1', 'explain', 'm8-pl-degree', 'm8-polynomials', 'Đa thức nào có bậc 3?', 'Which polynomial has degree 3?',
      [
        o('x³ − 4x²y²', 'x³ − 4x²y²', 'x³ có bậc 3, nhưng con tính tiếp bậc của hạng tử còn lại rồi lấy bậc cao nhất.', 'x³ has degree 3, but find the degree of the other term too, then take the highest.'), // lỗi: chỉ nhìn hạng tử đầu
        o('x²y + 6xy − 1', 'x²y + 6xy − 1', 'Bậc của x²y là 2 + 1 = 3, cao hơn bậc của 6xy và của −1.', 'x²y has degree 2 + 1 = 3, higher than the degrees of 6xy and −1.', true),
        o('3x² + 3x + 3', '3x² + 3x + 3', 'Số 3 ở đây là hệ số. Bậc thì phải nhìn vào số mũ của biến.', 'The 3s here are coefficients. For the degree, look at the powers of the variable.'), // lỗi: nhầm hệ số với bậc
        o('x³ + 2x² − x³', 'x³ + 2x² − x³', 'Con thu gọn trước đã. Hai hạng tử x³ và −x³ cộng lại thì còn gì?', 'Simplify first. What is left when you add x³ and −x³?')], // lỗi: tìm bậc khi chưa thu gọn
      'Thu gọn trước, rồi bậc của đa thức là bậc của hạng tử có bậc cao nhất. Hạng tử nhiều biến thì cộng các số mũ.',
      'Simplify first; the degree is then the highest degree among the terms. For a term with several variables, add the powers.'),
    q('m8-pl-degree-de2', 'what-if', 'm8-pl-degree', 'm8-polynomials', 'Cho đa thức M = ax³y + 4x²y − 2x³y + 5, trong đó a là một số. Với a bằng bao nhiêu thì M có bậc 3?', 'Let M = ax³y + 4x²y − 2x³y + 5, where a is a number. For which a does M have degree 3?',
      [
        o('a = 0', 'a = 0', 'Khi đó vẫn còn −2x³y, là hạng tử bậc 4. Con tìm a để không còn hạng tử x³y nữa.', 'Then −2x³y is still there, and it has degree 4. Find the a that removes every x³y term.'), // lỗi: chỉ xoá hạng tử chứa a
        o('a = 3', 'a = 3', 'Bậc không phải là hệ số. Con thay a = 3 vào M, thu gọn rồi xem hạng tử nào có bậc cao nhất.', 'The degree is not a coefficient. Put a = 3 into M, simplify, and see which term has the highest degree.'), // lỗi: nhầm bậc với hệ số
        o('a = −2', 'a = −2', 'Thay a = −2 thì được −4x³y. Con xem lại dấu để hai hạng tử x³y triệt tiêu nhau.', 'With a = −2 you get −4x³y. Check the sign needed for the two x³y terms to cancel.'), // lỗi: nhầm dấu
        o('a = 2', 'a = 2', 'Hệ số của x³y là a − 2 = 0, nên M = 4x²y + 5 có bậc 3.', 'The coefficient of x³y is a − 2 = 0, so M = 4x²y + 5 has degree 3.', true)],
      'M = (a − 2)x³y + 4x²y + 5. Hạng tử x³y có bậc 4 nên phải mất đi, tức là a − 2 = 0.',
      'M = (a − 2)x³y + 4x²y + 5. The x³y term has degree 4, so it has to vanish: a − 2 = 0.'),
    q('m8-pl-value-de1', 'compute', 'm8-pl-value', 'm8-polynomials', 'Giá trị của P = x³ − 3xy² tại x = −1, y = 2 là bao nhiêu?', 'What is the value of P = x³ − 3xy² at x = −1, y = 2?',
      [
        o('−13', '−13', 'Con xem lại dấu của −3xy². Khi x âm thì −3 · (−1) mang dấu gì?', 'Check the sign of −3xy². When x is negative, what is the sign of −3 · (−1)?'), // lỗi: −1 − 12
        o('11', '11', 'P = (−1)³ − 3 · (−1) · 2² = −1 + 12 = 11.', 'P = (−1)³ − 3 · (−1) · 2² = −1 + 12 = 11.', true),
        o('13', '13', 'Con tính lại (−1)³. Nhân ba số −1 với nhau thì được số dương hay số âm?', 'Work out (−1)³ again. Is the product of three −1s positive or negative?'), // lỗi: (−1)³ = 1
        o('−37', '−37', 'Trong 3xy², số mũ 2 chỉ thuộc về y. Con đừng bình phương cả tích 3xy.', 'In 3xy², the power 2 belongs to y only. Do not square the whole product 3xy.')], // lỗi: bình phương cả 3xy
      'Thay số âm vào thì đặt trong ngoặc: (−1)³ = −1 và −3 · (−1) · 4 = 12. Cộng lại được 11.',
      'Put negative numbers in brackets when substituting: (−1)³ = −1 and −3 · (−1) · 4 = 12. The sum is 11.'),
    q('m8-pl-value-de2', 'real-world', 'm8-pl-value', 'm8-polynomials', 'Hộp quà có đáy vuông cạnh x (cm), cao y (cm). Giả sử cần buộc hai vòng ruy băng như hình và thêm 40 cm để thắt nơ. Khi x = 20, y = 15 thì cần bao nhiêu xăng-ti-mét ruy băng?', 'A gift box has a square base of side x (cm) and height y (cm). Suppose you tie two ribbon loops as shown and use 40 cm more for the bow. How many centimetres of ribbon are needed when x = 20 and y = 15?',
      [
        o('110 cm', '110 cm', 'Số này đủ cho một vòng và cái nơ. Trong hình có bao nhiêu vòng ruy băng?', 'This covers one loop and the bow. How many loops are there in the picture?'), // lỗi: chỉ tính một vòng: 2x + 2y + 40
        o('140 cm', '140 cm', 'Số này đủ cho hai vòng quanh hộp. Con đọc lại đề xem còn phần ruy băng nào nữa.', 'This covers the two loops around the box. Read the question again: what else needs ribbon?'), // lỗi: quên nơ
        o('150 cm', '150 cm', 'Mỗi vòng chạy lên hai mặt bên đối diện của hộp. Con đếm lại số đoạn dài y.', 'Each loop runs up two opposite sides of the box. Count the pieces of length y again.'), // lỗi: 4x + 2y + 40
        o('180 cm', '180 cm', 'Mỗi vòng dài 2x + 2y, hai vòng và nơ cần 4x + 4y + 40 = 80 + 60 + 40.', 'Each loop is 2x + 2y long, so two loops and the bow need 4x + 4y + 40 = 80 + 60 + 40.', true)],
      'Một vòng đi qua mặt trên, mặt dưới và hai mặt bên nên dài 2x + 2y. Cả thảy cần 4x + 4y + 40 = 180 (cm).',
      'One loop crosses the top, the bottom and two sides, so it is 2x + 2y long. In total: 4x + 4y + 40 = 180 (cm).', FIG['m8-pl-value-de2']),
    q('m8-po-addsub-de1', 'compute', 'm8-po-addsub', 'm8-poly-ops', 'Tìm đa thức M, biết M + (2x² − 5xy) = 6x² + xy − y².', 'Find the polynomial M if M + (2x² − 5xy) = 6x² + xy − y².',
      [
        o('4x² + 6xy − y²', '4x² + 6xy − y²', 'M = 6x² + xy − y² − 2x² + 5xy, rồi gộp các hạng tử đồng dạng.', 'M = 6x² + xy − y² − 2x² + 5xy; then combine like terms.', true),
        o('4x² − 4xy − y²', '4x² − 4xy − y²', 'Phần x² đã đúng. Khi bỏ ngoặc có dấu trừ đằng trước, −5xy phải đổi thành gì?', 'The x² part is right. When you remove brackets after a minus sign, what does −5xy become?'), // lỗi: không đổi dấu hạng tử thứ hai
        o('8x² − 4xy − y²', '8x² − 4xy − y²', 'Đây là tổng của hai đa thức đã cho. Biết tổng và một số hạng thì con làm phép tính nào?', 'This is the sum of the two given polynomials. If you know a sum and one part, which operation do you need?'), // lỗi: cộng thay vì trừ
        o('−4x² − 6xy + y²', '−4x² − 6xy + y²', 'Kết quả này lấy ngoặc trừ đi vế phải. Con xem lại đa thức nào đứng trước dấu trừ.', 'This takes the bracket minus the right side. Check which polynomial comes before the minus sign.')], // lỗi: trừ ngược
      'M = (6x² + xy − y²) − (2x² − 5xy) = 4x² + 6xy − y². Thử lại bằng cách cộng M với 2x² − 5xy.',
      'M = (6x² + xy − y²) − (2x² − 5xy) = 4x² + 6xy − y². Check by adding 2x² − 5xy back to M.'),
    q('m8-po-addsub-de2', 'real-world', 'm8-po-addsub', 'm8-poly-ops', 'Hàng rào quanh mảnh vườn hình tam giác dài tổng cộng 9x + 4 (m), với x > 1. Hai cạnh đã ghi trên hình (đơn vị mét). Cạnh còn lại dài bao nhiêu mét?', 'The fence around a triangular garden is 9x + 4 (m) long in total, with x > 1. Two sides are marked in the picture (in metres). How long is the remaining side, in metres?',
      [
        o('15x + 6', '15x + 6', 'Ở đây chu vi bị cộng thêm hai cạnh. Con nghĩ xem cạnh còn lại phải ngắn hơn hay dài hơn chu vi.', 'Here the two sides were added to the perimeter. Should the remaining side be shorter or longer than the perimeter?'), // lỗi: cộng thay vì trừ
        o('7x + 1', '7x + 1', 'Đây là độ dài của hai cạnh gộp lại. Con còn một cạnh đã biết chưa trừ đi.', 'This is the length of two sides together. There is still one known side to subtract.'), // lỗi: mới trừ một cạnh
        o('3x + 2', '3x + 2', 'Hai cạnh đã biết dài (2x + 3) + (4x − 1) = 6x + 2, lấy chu vi trừ đi.', 'The two known sides add up to (2x + 3) + (4x − 1) = 6x + 2; subtract that from the perimeter.', true),
        o('3x', '3x', 'Phần chứa x đã đúng. Con kiểm tra dấu của số −1 khi bỏ ngoặc −(4x − 1).', 'The x part is right. Check the sign of the −1 when you remove the brackets in −(4x − 1).')], // lỗi: quên đổi dấu −1
      'Cạnh còn lại: 9x + 4 − (2x + 3) − (4x − 1) = 9x + 4 − 2x − 3 − 4x + 1 = 3x + 2 (m).',
      'Remaining side: 9x + 4 − (2x + 3) − (4x − 1) = 9x + 4 − 2x − 3 − 4x + 1 = 3x + 2 (m).', FIG['m8-po-addsub-de2']),
    q('m8-po-mul-de1', 'compute', 'm8-po-mul', 'm8-poly-ops', 'Con điền lưới nhân trong hình để tính (x − 2y)(x² + xy). Kết quả thu gọn là đa thức nào?', 'Fill in the grid to work out (x − 2y)(x² + xy). Which polynomial is the simplified result?',
      [
        o('x³ − 2xy²', 'x³ − 2xy²', 'Lưới có bốn ô mà đây chỉ dùng hai ô trên đường chéo. Con điền nốt hai ô còn lại.', 'The grid has four cells, but this uses only the two on the diagonal. Fill in the other two.'), // lỗi: chỉ nhân các hạng tử tương ứng
        o('x³ + 3x²y + 2xy²', 'x³ + 3x²y + 2xy²', 'Hàng dưới của lưới là −2y. Con xem lại dấu của hai ô trong hàng ấy.', 'The bottom row of the grid is −2y. Check the signs of the two cells in that row.'), // lỗi: bỏ dấu trừ
        o('x³ − x²y + 2xy²', 'x³ − x²y + 2xy²', 'Ba ô đầu đã đúng. Con tính lại ô cuối cùng, −2y nhân với xy.', 'The first three cells are right. Work out the last one again: −2y times xy.'), // lỗi: sai dấu ô cuối
        o('x³ − x²y − 2xy²', 'x³ − x²y − 2xy²', 'Bốn ô là x³, x²y, −2x²y, −2xy². Gộp x²y với −2x²y được −x²y.', 'The four cells are x³, x²y, −2x²y and −2xy². Combining x²y and −2x²y gives −x²y.', true)],
      'Mỗi hạng tử của đa thức này nhân với từng hạng tử của đa thức kia, rồi mới gộp: x³ + x²y − 2x²y − 2xy² = x³ − x²y − 2xy².',
      'Multiply every term of one polynomial by every term of the other, then combine: x³ + x²y − 2x²y − 2xy² = x³ − x²y − 2xy².', FIG['m8-po-mul-de1']),
    q('m8-po-mul-de2', 'explain', 'm8-po-mul', 'm8-poly-ops', 'Cường thay nhiều số x khác nhau vào (x + 3)(x − 1) − x(x + 2), lần nào cũng ra cùng một số. Vì sao?', 'Cuong puts many different numbers x into (x + 3)(x − 1) − x(x + 2) and gets the same number every time. Why?',
      [
        o('Vì hai tích (x + 3)(x − 1) và x(x + 2) bằng nhau', 'Because (x + 3)(x − 1) and x(x + 2) are equal', 'Nếu hai tích bằng nhau thì hiệu phải là 0. Con thử x = 1 xem hiệu có bằng 0 không.', 'If the products were equal, the difference would be 0. Try x = 1 and see.'), // lỗi: suy hiệu không đổi thành hai vế bằng nhau
        o('Vì thu gọn xong thì không còn hạng tử nào chứa x', 'Because no term with x is left after simplifying', 'x² + 2x − 3 − x² − 2x = −3, phần có x triệt tiêu hết.', 'x² + 2x − 3 − x² − 2x = −3; all the parts with x cancel.', true),
        o('Vì Cường mới chỉ thử với các số nguyên thôi', 'Because Cuong has only tried whole numbers', 'Con thử với x = 0,5 rồi so với x = 1. Muốn chắc chắn thì khai triển và thu gọn.', 'Try x = 0.5 and compare with x = 1. To be certain, expand and simplify.'), // lỗi: tưởng kết quả phụ thuộc loại số được thử
        o('Vì hiệu của hai đa thức cùng bậc luôn là một số', 'Because two polynomials of equal degree always differ by a number', 'Con thử với x² + x và x². Hai đa thức này cùng bậc 2, hiệu của chúng có phải là một số không?', 'Try x² + x and x². Both have degree 2; is their difference just a number?')], // lỗi: khái quát sai về bậc
      'Khai triển: (x + 3)(x − 1) = x² + 2x − 3 và x(x + 2) = x² + 2x. Hiệu là −3, không phụ thuộc vào x.',
      'Expand: (x + 3)(x − 1) = x² + 2x − 3 and x(x + 2) = x² + 2x. The difference is −3, whatever x is.'),
    q('m8-po-div-de1', 'compute', 'm8-po-div', 'm8-poly-ops', 'Với x, y khác 0, tính (15x³y² − 10x²y³) : (−5x²y).', 'For nonzero x and y, work out (15x³y² − 10x²y³) ÷ (−5x²y).',
      [
        o('−3xy + 2y²', '−3xy + 2y²', '15x³y² : (−5x²y) = −3xy và −10x²y³ : (−5x²y) = 2y².', '15x³y² ÷ (−5x²y) = −3xy and −10x²y³ ÷ (−5x²y) = 2y².', true),
        o('3xy − 2y²', '3xy − 2y²', 'Phần chữ đã đúng. Số chia là −5x²y, con xem lại dấu của từng thương.', 'The variables are right. You are dividing by −5x²y, so check the sign of each quotient.'), // lỗi: bỏ quên dấu trừ của số chia
        o('−3xy − 2y²', '−3xy − 2y²', 'Hạng tử đầu đã đúng. Ở hạng tử sau, số âm chia cho số âm thì mang dấu gì?', 'The first term is right. In the second one, what sign does a negative divided by a negative have?'), // lỗi: sai dấu hạng tử sau
        o('−3xy − 10x²y³', '−3xy − 10x²y³', 'Ở đây mới chia hạng tử đầu. Con chia nốt hạng tử thứ hai cho −5x²y.', 'Only the first term was divided here. Divide the second term by −5x²y as well.')], // lỗi: chỉ chia hạng tử đầu
      'Chia từng hạng tử của đa thức cho đơn thức rồi cộng các thương. Thử lại: (−3xy + 2y²) · (−5x²y) = 15x³y² − 10x²y³.',
      'Divide each term by the monomial, then add the quotients. Check: (−3xy + 2y²) · (−5x²y) = 15x³y² − 10x²y³.'),
    q('m8-po-div-de2', 'real-world', 'm8-po-div', 'm8-poly-ops', 'Bể kính hình hộp chữ nhật có thể tích 12x³ + 18x² (cm³), đáy có hai cạnh 3x (cm) và 2x (cm), với x > 0. Chiều cao của bể là bao nhiêu xăng-ti-mét?', 'A cuboid glass tank has volume 12x³ + 18x² (cm³). Its base measures 3x (cm) by 2x (cm), with x > 0. How tall is the tank, in centimetres?',
      [
        o('6x² + 9x', '6x² + 9x', 'Đây là thể tích chia cho một cạnh 2x. Con còn phải chia cho cạnh nào của đáy nữa?', 'This is the volume divided by the side 2x only. Which other side of the base is left?'), // lỗi: chỉ chia cho một cạnh
        o('2x² + 3x', '2x² + 3x', 'Ở đây thể tích được chia cho 6x. Con tính lại diện tích đáy 3x · 2x.', 'Here the volume was divided by 6x. Work out the base area 3x · 2x again.'), // lỗi: 3x · 2x = 6x
        o('2x + 3', '2x + 3', 'Diện tích đáy là 6x², nên chiều cao là 12x³ : 6x² + 18x² : 6x².', 'The base area is 6x², so the height is 12x³ ÷ 6x² + 18x² ÷ 6x².', true),
        o('2x + 18', '2x + 18', 'Hạng tử 18x² đã chia cho x². Con kiểm tra xem số 18 đã chia cho 6 chưa.', 'The term 18x² was divided by x². Check whether the 18 was divided by 6.')], // lỗi: quên chia hệ số ở hạng tử sau
      'Chiều cao = thể tích : diện tích đáy = (12x³ + 18x²) : (6x²) = 2x + 3 (cm).',
      'Height = volume ÷ base area = (12x³ + 18x²) ÷ (6x²) = 2x + 3 (cm).', FIG['m8-po-div-de2'])
      ] },

    { id: 'toan8-hang-dang-thuc', title: { vi: 'Toán 8 kì 1 · Hằng đẳng thức đáng nhớ', en: 'Maths 8 term 1 · Special identities' },
      goal: { vi: 'Mỗi kĩ năng 2 câu: một câu để hiểu, một câu để vận dụng.', en: 'Two questions per skill: one to understand it, one to use it.' },
      reviews: ['m8-identities', 'm8-cubes'],
      levels: [
        { key: 'm8-id-square', title: { vi: 'Bình phương của một tổng, một hiệu', en: 'Square of a sum and of a difference' }, count: 2 },
        { key: 'm8-id-diff', title: { vi: 'Hiệu hai bình phương và tính nhẩm', en: 'Difference of squares and mental maths' }, count: 2 },
        { key: 'm8-id-apply', title: { vi: 'Vận dụng hằng đẳng thức bậc hai', en: 'Using the quadratic identities' }, count: 2 },
        { key: 'm8-cb-binom', title: { vi: 'Lập phương của một tổng, một hiệu', en: 'Cube of a sum and of a difference' }, count: 2 },
        { key: 'm8-cb-sumdiff', title: { vi: 'Tổng và hiệu hai lập phương', en: 'Sum and difference of two cubes' }, count: 2 },
        { key: 'm8-cb-apply', title: { vi: 'Hằng đẳng thức lập phương và thể tích', en: 'Cubic identities and volume' }, count: 2 }],
      questions: [
    q('m8-id-square-de1', 'explain', 'm8-id-square', 'm8-identities', 'Đa thức nào viết được thành bình phương của một hiệu?', 'Which polynomial can be written as the square of a difference?',
      [
        o('x² − 36', 'x² − 36', 'Đây là hiệu của hai bình phương, chưa phải bình phương của một hiệu. Con tìm đa thức có đủ ba hạng tử.', 'This is a difference of two squares, not the square of a difference. Look for one with three terms.'), // lỗi: nhầm hiệu hai bình phương với bình phương của hiệu
        o('x² − 6x + 36', 'x² − 6x + 36', 'Hai đầu là x² và 6². Con tính 2 · x · 6 rồi so với hạng tử giữa.', 'The ends are x² and 6². Work out 2 · x · 6 and compare it with the middle term.'), // lỗi: quên hệ số 2
        o('x² − 12x − 36', 'x² − 12x − 36', 'Bình phương của một số không âm. Con xem lại dấu của hạng tử cuối.', 'The square of a number is never negative. Check the sign of the last term.'), // lỗi: hạng tử cuối mang dấu trừ
        o('x² − 12x + 36', 'x² − 12x + 36', 'x² − 2 · x · 6 + 6² = (x − 6)².', 'x² − 2 · x · 6 + 6² = (x − 6)².', true)],
      '(A − B)² = A² − 2AB + B². Với A = x, B = 6 thì hạng tử giữa là −12x và hạng tử cuối là +36.',
      '(A − B)² = A² − 2AB + B². With A = x and B = 6, the middle term is −12x and the last term is +36.'),
    q('m8-id-square-de2', 'real-world', 'm8-id-square', 'm8-identities', 'Miếng lót cốc hình vuông cạnh 5x + 2 (cm) được ghép từ bốn mảnh như hình, x > 0. Hai mảnh màu xanh có tổng diện tích bao nhiêu xăng-ti-mét vuông?', 'A square coaster of side 5x + 2 (cm) is made of four pieces as shown, with x > 0. What is the total area of the two blue pieces, in square centimetres?',
      [
        o('10x', '10x', 'Đây là diện tích một mảnh xanh. Con đếm lại xem trong hình có bao nhiêu mảnh như thế.', 'This is the area of one blue piece. Count how many such pieces the picture shows.'), // lỗi: quên hệ số 2 của 2AB
        o('20x', '20x', 'Mỗi mảnh xanh có hai cạnh 5x và 2, nên hai mảnh có diện tích 2 · 5x · 2.', 'Each blue piece measures 5x by 2, so the two together have area 2 · 5x · 2.', true),
        o('25x² + 4', '25x² + 4', 'Đây là tổng diện tích hai mảnh vuông màu vàng. Con tính các mảnh chữ nhật.', 'This is the total area of the two yellow squares. Work out the rectangles instead.'), // lỗi: chỉ nghĩ tới A² + B²
        o('5x + 2', '5x + 2', 'Đây là độ dài một cạnh của miếng lót. Diện tích hình chữ nhật thì tính thế nào?', 'This is the side length of the coaster. How do you find the area of a rectangle?')], // lỗi: nhầm độ dài với diện tích
      'Hai mảnh xanh chính là hạng tử 2AB: (5x + 2)² = 25x² + 20x + 4. Quên chúng thì thiếu đúng 20x.',
      'The two blue pieces are the 2AB term: (5x + 2)² = 25x² + 20x + 4. Leave them out and you lose exactly 20x.', FIG['m8-id-square-de2']),
    q('m8-id-diff-de1', 'compute', 'm8-id-diff', 'm8-identities', 'Viết 16x² − 25y² thành tích.', 'Write 16x² − 25y² as a product.',
      [
        o('(4x − 5y)(4x + 5y)', '(4x − 5y)(4x + 5y)', '16x² = (4x)² và 25y² = (5y)², đúng dạng A² − B².', '16x² = (4x)² and 25y² = (5y)², which fits A² − B².', true),
        o('(16x − 25y)(16x + 25y)', '(16x − 25y)(16x + 25y)', 'Nhân lại thì hạng tử đầu là 256x². Con tìm xem bình phương của biểu thức nào bằng 16x².', 'Multiplying back gives 256x² first. Find the expression whose square is 16x².'), // lỗi: không khai căn hệ số
        o('(4x − 5y)²', '(4x − 5y)²', 'Khai triển ra sẽ có thêm hạng tử −40xy. Đề có hạng tử chứa xy không?', 'Expanding this gives an extra −40xy term. Is there an xy term in the question?'), // lỗi: nhầm A² − B² với (A − B)²
        o('(8x − 12,5y)(8x + 12,5y)', '(8x − 12.5y)(8x + 12.5y)', '8 là một nửa của 16, nhưng 8² không bằng 16. Con tìm số có bình phương bằng 16.', '8 is half of 16, but 8² is not 16. Find the number whose square is 16.')], // lỗi: chia đôi thay vì lấy căn
      'A² − B² = (A − B)(A + B). Nhân lại để thử: hai hạng tử 20xy và −20xy triệt tiêu nhau.',
      'A² − B² = (A − B)(A + B). Multiply back to check: the terms 20xy and −20xy cancel.'),
    q('m8-id-diff-de2', 'find-error', 'm8-id-diff', 'm8-identities', 'Vân tính nhẩm: 73 · 67 = 70² − 3 = 4 897. Vân sai ở đâu?', 'Van works out in her head: 73 · 67 = 70² − 3 = 4,897. What is wrong?',
      [
        o('Phải cộng thêm 3, không trừ đi 3', 'She should add 3, not subtract 3', 'Tích (70 + 3)(70 − 3) có dạng A² − B², nên ở giữa là dấu trừ. Con xem lại số đứng sau dấu trừ.', 'The product (70 + 3)(70 − 3) has the form A² − B², so the minus is right. Look at the number after it.'), // lỗi: nhầm dấu trong hằng đẳng thức
        o('Số ở giữa 67 và 73 không phải là 70', 'The number midway from 67 to 73 is not 70', 'Từ 67 đến 70 và từ 70 đến 73 đều cách 3 đơn vị, nên chỗ này Vân làm đúng.', 'Both 67 and 73 are 3 away from 70, so this part is fine.'), // lỗi: nghi sai bước tìm số ở giữa
        o('Phải trừ bình phương của 3, không trừ 3', 'She should subtract 3 squared, not 3', '(70 + 3)(70 − 3) = 70² − 3² = 4 900 − 9 = 4 891.', '(70 + 3)(70 − 3) = 70² − 3² = 4,900 − 9 = 4,891.', true),
        o('Phải trừ thêm hai lần tích của 70 và 3', 'She should also subtract twice 70 times 3', 'Hạng tử 2AB có trong (A − B)². Ở đây một thừa số là tổng, một thừa số là hiệu.', 'The 2AB term belongs to (A − B)². Here one factor is a sum and the other is a difference.')], // lỗi: dùng nhầm (A − B)²
      'Hai thừa số cách đều 70 nên dùng A² − B² với A = 70, B = 3. Nhớ bình phương cả B.',
      'Both factors are the same distance from 70, so use A² − B² with A = 70 and B = 3. Remember to square B too.'),
    q('m8-id-apply-de1', 'compute', 'm8-id-apply', 'm8-identities', 'Rút gọn (x + 4)² − (x − 4)².', 'Simplify (x + 4)² − (x − 4)².',
      [
        o('32', '32', 'Khi bỏ ngoặc có dấu trừ đằng trước, con đổi dấu cả ba hạng tử của (x − 4)², kể cả hạng tử giữa.', 'When you remove brackets after a minus sign, change the sign of all three terms of (x − 4)², the middle one too.'), // lỗi: chỉ đổi dấu hạng tử đầu
        o('8x', '8x', 'Con khai triển lại (x + 4)². Hạng tử giữa là 2AB, trong đó A = x và B = 4.', 'Expand (x + 4)² again. The middle term is 2AB with A = x and B = 4.'), // lỗi: quên hệ số 2
        o('2x² + 32', '2x² + 32', 'Đây là tổng của hai bình phương. Con xem lại dấu nằm giữa chúng.', 'This is the sum of the two squares. Check the sign between them.'), // lỗi: cộng thay vì trừ
        o('16x', '16x', '(x² + 8x + 16) − (x² − 8x + 16) = 8x + 8x = 16x.', '(x² + 8x + 16) − (x² − 8x + 16) = 8x + 8x = 16x.', true)],
      'Cách khác: dùng A² − B² với A = x + 4, B = x − 4 thì được 8 · 2x = 16x.',
      'Another way: use A² − B² with A = x + 4 and B = x − 4 to get 8 · 2x = 16x.'),
    q('m8-id-apply-de2', 'real-world', 'm8-id-apply', 'm8-identities', 'Giả sử sau x giờ (0 ≤ x ≤ 10), nhiệt độ trong tủ mát là T = x² − 10x + 27 (°C). Con viết T thành bình phương của một hiệu cộng với một số. Nhiệt độ thấp nhất là bao nhiêu?', 'Suppose the temperature in a cooler after x hours (0 ≤ x ≤ 10) is T = x² − 10x + 27 (°C). Write T as the square of a difference plus a number. What is the lowest temperature?',
      [
        o('27 °C', '27 °C', 'Đây là nhiệt độ lúc x = 0. Con thử x = 1 xem nhiệt độ tăng hay giảm.', 'This is the temperature at x = 0. Try x = 1: does it go up or down?'), // lỗi: lấy số hạng tự do làm giá trị nhỏ nhất
        o('5 °C', '5 °C', 'Số 5 là số giờ, tức là giá trị của x. Con thay x = 5 vào T để có nhiệt độ.', 'The 5 is a number of hours, a value of x. Put x = 5 into T to get the temperature.'), // lỗi: nhầm x với T
        o('2 °C', '2 °C', 'T = (x − 5)² + 2 ≥ 2, và T bằng 2 khi x = 5.', 'T = (x − 5)² + 2 ≥ 2, and T equals 2 when x = 5.', true),
        o('−25 °C', '−25 °C', 'x² − 10x = (x − 5)² − 25 là đúng, nhưng T còn cộng thêm 27 nữa.', 'x² − 10x = (x − 5)² − 25 is right, but T also has + 27.')], // lỗi: quên cộng 27
      'x² − 10x + 27 = (x² − 10x + 25) + 2 = (x − 5)² + 2. Bình phương không âm nên T thấp nhất khi x − 5 = 0.',
      'x² − 10x + 27 = (x² − 10x + 25) + 2 = (x − 5)² + 2. A square is never negative, so T is lowest when x − 5 = 0.'),
    q('m8-cb-binom-de1', 'compute', 'm8-cb-binom', 'm8-cubes', 'Khai triển (x + 2y)³.', 'Expand (x + 2y)³.',
      [
        o('x³ + 6x²y + 12xy² + 8y³', 'x³ + 6x²y + 12xy² + 8y³', '3 · x² · 2y = 6x²y, 3 · x · (2y)² = 12xy², (2y)³ = 8y³.', '3 · x² · 2y = 6x²y, 3 · x · (2y)² = 12xy², (2y)³ = 8y³.', true),
        o('x³ + 6x²y + 12xy² + 2y³', 'x³ + 6x²y + 12xy² + 2y³', 'Ba hạng tử đầu đã đúng. Con tính lại (2y)³, số 2 cũng phải nhân ba lần.', 'The first three terms are right. Work out (2y)³ again: the 2 is multiplied three times too.'), // lỗi: chỉ lập phương biến y
        o('x³ + 6x²y + 6xy² + 8y³', 'x³ + 6x²y + 6xy² + 8y³', 'Hạng tử thứ ba là 3 · x · (2y)². Con bình phương cả số 2 rồi nhân lại.', 'The third term is 3 · x · (2y)². Square the 2 as well, then multiply again.'), // lỗi: không bình phương hệ số 2
        o('x³ + 8y³', 'x³ + 8y³', 'Con thử x = 1, y = 1: (1 + 2)³ = 27. Biểu thức này có ra 27 không?', 'Try x = 1, y = 1: (1 + 2)³ = 27. Does this expression give 27?')], // lỗi: lập phương từng số hạng
      '(A + B)³ = A³ + 3A²B + 3AB² + B³ với A = x, B = 2y. Nhớ đặt 2y trong ngoặc khi tính luỹ thừa.',
      '(A + B)³ = A³ + 3A²B + 3AB² + B³ with A = x and B = 2y. Keep 2y in brackets when you take powers.'),
    q('m8-cb-binom-de2', 'find-error', 'm8-cb-binom', 'm8-cubes', 'Khang viết: 125 − 75x + 15x² − x³ = (x − 5)³. Nhận xét nào đúng?', 'Khang writes: 125 − 75x + 15x² − x³ = (x − 5)³. Which comment is right?',
      [
        o('Khang đúng, vì (x − 5)³ và (5 − x)³ bằng nhau', 'Khang is right: (x − 5)³ and (5 − x)³ are equal', 'Con thay x = 0 vào cả hai. Khi mũ là 3, đổi thứ tự trong hiệu thì kết quả có giữ nguyên không?', 'Put x = 0 into both. With a power of 3, does swapping the order keep the value?'), // lỗi: chuyển tính chất của mũ 2 sang mũ 3
        o('Khang sai, phải viết là (5 + x)³', 'Khang is wrong: it should be (5 + x)³', 'Khai triển (5 + x)³ thì mọi hạng tử đều mang dấu cộng. Con so với dấu ở vế trái.', 'Expanding (5 + x)³ gives only plus signs. Compare with the signs on the left.'), // lỗi: không để ý dấu xen kẽ
        o('Khang sai, phải viết là 125 − x³', 'Khang is wrong: it should be 125 − x³', 'Vế trái còn hai hạng tử −75x và 15x². Với x = 1, hai hạng tử này cộng lại có bằng 0 không?', 'The left side also has −75x and 15x². At x = 1, do these two add up to 0?'), // lỗi: nhầm lập phương của hiệu với hiệu hai lập phương
        o('Khang sai, phải viết là (5 − x)³', 'Khang is wrong: it should be (5 − x)³', 'Hạng tử đầu là 125 = 5³ nên A = 5, B = x. Thử x = 0: vế trái là 125, còn (0 − 5)³ = −125.', 'The first term is 125 = 5³, so A = 5 and B = x. Check x = 0: the left is 125, but (0 − 5)³ = −125.', true)],
      '(A − B)³ = A³ − 3A²B + 3AB² − B³ với A = 5, B = x. Đổi chỗ A và B thì lập phương đổi dấu.',
      '(A − B)³ = A³ − 3A²B + 3AB² − B³ with A = 5 and B = x. Swapping A and B changes the sign of the cube.'),
    q('m8-cb-sumdiff-de1', 'explain', 'm8-cb-sumdiff', 'm8-cubes', 'Tích nào bằng 64x³ + y³?', 'Which product equals 64x³ + y³?',
      [
        o('(4x + y)(16x² + 4xy + y²)', '(4x + y)(16x² + 4xy + y²)', 'Với tổng hai lập phương, dấu trong ngoặc sau khác dấu trong ngoặc trước. Con nhân thử để thấy hạng tử thừa.', 'For a sum of two cubes, the sign in the second bracket differs from the first. Multiply out to see the extra terms.'), // lỗi: sai dấu ở bình phương thiếu
        o('(4x + y)(16x² − 4xy + y²)', '(4x + y)(16x² − 4xy + y²)', '64x³ = (4x)³, nên A = 4x, B = y và tích là (A + B)(A² − AB + B²).', '64x³ = (4x)³, so A = 4x, B = y and the product is (A + B)(A² − AB + B²).', true),
        o('(4x + y)(16x² − 8xy + y²)', '(4x + y)(16x² − 8xy + y²)', 'Ngoặc sau ở đây là (4x − y)². Trong công thức, hạng tử giữa là AB chứ không phải 2AB.', 'The second bracket here is (4x − y)². In the formula the middle term is AB, not 2AB.'), // lỗi: dùng 2AB thay cho AB
        o('(4x + y)(4x² − 4xy + y²)', '(4x + y)(4x² − 4xy + y²)', 'Nhân hai hạng tử đầu được 4x · 4x² = 16x³, chưa phải 64x³. Con tính lại (4x)².', 'The first terms give 4x · 4x² = 16x³, not 64x³. Work out (4x)² again.')], // lỗi: (4x)² = 4x²
      'A³ + B³ = (A + B)(A² − AB + B²). Nhân lại thì các hạng tử ở giữa triệt tiêu, chỉ còn 64x³ + y³.',
      'A³ + B³ = (A + B)(A² − AB + B²). Multiply out: the middle terms cancel and only 64x³ + y³ is left.'),
    q('m8-cb-sumdiff-de2', 'compute', 'm8-cb-sumdiff', 'm8-cubes', 'Biết a + b = 10 và ab = 21. Không cần tìm a, b, con tính a³ + b³ bằng bao nhiêu?', 'Given a + b = 10 and ab = 21, find a³ + b³ without finding a and b.',
      [
        o('1 000', '1,000', 'Đây là (a + b)³. Con so xem (a + b)³ còn thừa những hạng tử nào so với a³ + b³.', 'This is (a + b)³. Which extra terms does (a + b)³ have compared with a³ + b³?'), // lỗi: a³ + b³ = (a + b)³
        o('580', '580', 'Đây là (a + b)(a² + b²). Trong ngoặc sau của công thức còn một hạng tử chứa ab.', 'This is (a + b)(a² + b²). The second bracket in the formula also has a term with ab.'), // lỗi: quên −ab
        o('370', '370', 'a² + b² = 10² − 2 · 21 = 58, nên a³ + b³ = 10 · (58 − 21).', 'a² + b² = 10² − 2 · 21 = 58, so a³ + b³ = 10 · (58 − 21).', true),
        o('790', '790', 'Đây là 10 · (100 − 21). Số 100 là (a + b)², con đổi nó ra a² + b² trước đã.', 'This is 10 · (100 − 21). The 100 is (a + b)²; turn it into a² + b² first.')], // lỗi: thay a² + b² bằng (a + b)²
      'a³ + b³ = (a + b)(a² − ab + b²). Từ (a + b)² = 100 suy ra a² + b² = 58, vậy a³ + b³ = 10 · 37 = 370.',
      'a³ + b³ = (a + b)(a² − ab + b²). From (a + b)² = 100 we get a² + b² = 58, so a³ + b³ = 10 · 37 = 370.'),
    q('m8-cb-apply-de1', 'real-world', 'm8-cb-apply', 'm8-cubes', 'Hai thùng hình lập phương có cạnh x (dm) và x + 4 (dm), với x > 0. Thể tích thùng lớn hơn thùng nhỏ bao nhiêu đề-xi-mét khối?', 'Two cube-shaped crates have edges x (dm) and x + 4 (dm), with x > 0. By how many cubic decimetres is the larger crate bigger?',
      [
        o('64', '64', 'Con thử x = 1: thùng lớn cạnh 5 có thể tích 125, thùng nhỏ có thể tích 1. Hiệu có bằng 64 không?', 'Try x = 1: the large crate has edge 5 and volume 125, the small one 1. Is the difference 64?'), // lỗi: (x + 4)³ = x³ + 64
        o('12x² + 48x + 64', '12x² + 48x + 64', '(x + 4)³ − x³ = x³ + 12x² + 48x + 64 − x³.', '(x + 4)³ − x³ = x³ + 12x² + 48x + 64 − x³.', true),
        o('4x² + 16x + 64', '4x² + 16x + 64', 'Hai hạng tử đầu mới là A²B và AB². Con xem lại hệ số của chúng trong công thức (A + B)³.', 'The first two terms are just A²B and AB². Check their coefficients in the formula for (A + B)³.'), // lỗi: quên hệ số 3
        o('x³ + 12x² + 48x + 64', 'x³ + 12x² + 48x + 64', 'Đây là thể tích thùng lớn. Đề hỏi thùng lớn hơn thùng nhỏ bao nhiêu, con còn một bước nữa.', 'This is the volume of the large crate. The question asks how much bigger it is, so there is one more step.')], // lỗi: quên trừ thể tích thùng nhỏ
      'Thể tích thùng lớn là (x + 4)³ = x³ + 12x² + 48x + 64. Bớt x³ của thùng nhỏ thì còn 12x² + 48x + 64 (dm³).',
      'The large crate has volume (x + 4)³ = x³ + 12x² + 48x + 64. Take away x³ for the small one: 12x² + 48x + 64 (dm³).', FIG['m8-cb-apply-de1']),
    q('m8-cb-apply-de2', 'find-error', 'm8-cb-apply', 'm8-cubes', 'Để tính thể tích bể nước hình lập phương cạnh 18 dm, Phát viết 18³ = (20 − 2)³ = 8 000 − 2 400 − 240 − 8. Phát sai ở đâu?', 'To find the volume of a cube-shaped tank with edge 18 dm, Phat writes 18³ = (20 − 2)³ = 8,000 − 2,400 − 240 − 8. What is wrong?',
      [
        o('Dấu trước 2 400', 'The sign before 2,400', 'Hạng tử này là −3A²B nên dấu trừ là đúng. Con xét tiếp từng hạng tử sau.', 'This term is −3A²B, so the minus is right. Check the terms after it.'), // lỗi: nhớ sai dấu hạng tử thứ hai
        o('Số 2 400', 'The number 2,400', '3 · 20² · 2 = 2 400 nên số này đúng. Con nhìn lại các dấu trong khai triển.', '3 · 20² · 2 = 2,400, so this number is right. Look at the signs in the expansion.'), // lỗi: nghi sai hệ số 3
        o('Dấu trước 240', 'The sign before 240', 'Hạng tử thứ ba là +3AB² = 3 · 20 · 2² = 240. Đúng ra là 8 000 − 2 400 + 240 − 8.', 'The third term is +3AB² = 3 · 20 · 2² = 240. It should be 8,000 − 2,400 + 240 − 8.', true),
        o('Dấu trước 8', 'The sign before 8', 'Hạng tử cuối là −B³, dấu trừ là đúng. Con xem dấu của các hạng tử có xen kẽ nhau không.', 'The last term is −B³, so the minus is right. Do the signs of the terms alternate?')], // lỗi: tưởng hạng tử cuối luôn dương
      '(A − B)³ = A³ − 3A²B + 3AB² − B³, các dấu xen kẽ. Thể tích đúng là 5 832 dm³.',
      '(A − B)³ = A³ − 3A²B + 3AB² − B³, with alternating signs. The correct volume is 5,832 dm³.')
      ] },

    { id: 'toan8-nhan-tu-du-lieu', title: { vi: 'Toán 8 kì 1 · Phân tích nhân tử, dữ liệu và biểu đồ', en: 'Maths 8 term 1 · Factoring, data and charts' },
      goal: { vi: 'Mỗi kĩ năng 2 câu: một câu để hiểu, một câu để vận dụng.', en: 'Two questions per skill: one to understand it, one to use it.' },
      reviews: ['m8-factoring', 'm8-data-charts'],
      levels: [
        { key: 'm8-fc-common', title: { vi: 'Đặt nhân tử chung', en: 'Taking out a common factor' }, count: 2 },
        { key: 'm8-fc-group', title: { vi: 'Nhóm hạng tử và dùng hằng đẳng thức', en: 'Grouping terms and using identities' }, count: 2 },
        { key: 'm8-fc-apply', title: { vi: 'Dùng phân tích nhân tử để tìm x, tính nhanh', en: 'Using factoring to find x and compute quickly' }, count: 2 },
        { key: 'm8-dc-collect', title: { vi: 'Phân loại dữ liệu và chọn mẫu', en: 'Classifying data and choosing samples' }, count: 2 },
        { key: 'm8-dc-chart', title: { vi: 'Đọc và phân tích biểu đồ', en: 'Reading and analysing charts' }, count: 2 }],
      questions: [
    q('m8-fc-common-de1', 'compute', 'm8-fc-common', 'm8-factoring', 'Phân tích 12x²y − 18xy² thành nhân tử, đặt hết nhân tử chung ra ngoài ngoặc.', 'Factor 12x²y − 18xy², taking every common factor out of the brackets.',
      [
        o('6xy(2x + 3y)', '6xy(2x + 3y)', 'Nhân tử chung đã đúng. Con nhân lại để xem dấu ở giữa có khớp với đề không.', 'The common factor is right. Multiply back and see if the middle sign matches.'), // lỗi: sai dấu trong ngoặc
        o('3xy(4x − 6y)', '3xy(4x − 6y)', 'Nhân lại thì khớp, nhưng 4x và 6y vẫn còn một ước chung. Con đưa nốt nó ra ngoài.', 'It multiplies back correctly, but 4x and 6y still share a factor. Take that out too.'), // lỗi: chưa lấy hết ước chung
        o('6xy(2x − 18y)', '6xy(2x − 18y)', 'Hạng tử sau trong ngoặc phải là 18xy² : 6xy. Con chia lại, kể cả phần số.', 'The second term in the brackets must be 18xy² ÷ 6xy. Divide again, numbers included.'), // lỗi: quên chia hệ số hạng tử sau
        o('6xy(2x − 3y)', '6xy(2x − 3y)', 'Ước chung lớn nhất của 12 và 18 là 6, phần chữ chung là xy.', 'The greatest common factor of 12 and 18 is 6, and the shared letters are xy.', true)],
      '12x²y = 6xy · 2x và 18xy² = 6xy · 3y nên 12x²y − 18xy² = 6xy(2x − 3y).',
      '12x²y = 6xy · 2x and 18xy² = 6xy · 3y, so 12x²y − 18xy² = 6xy(2x − 3y).'),
    q('m8-fc-common-de2', 'find-error', 'm8-fc-common', 'm8-factoring', 'Trâm viết: 3x(x − 5) − 2(5 − x) = (x − 5)(3x − 2). Trâm sai ở đâu?', 'Tram writes: 3x(x − 5) − 2(5 − x) = (x − 5)(3x − 2). What is wrong?',
      [
        o('Đổi 5 − x thành x − 5 mà không đổi dấu', 'She changed 5 − x to x − 5 but not the sign', '5 − x = −(x − 5), nên −2(5 − x) = +2(x − 5) và ngoặc sau là 3x + 2.', '5 − x = −(x − 5), so −2(5 − x) = +2(x − 5) and the second bracket is 3x + 2.', true),
        o('Đặt nhân tử chung khi hai ngoặc khác hẳn nhau', 'She factored although the brackets have nothing in common', 'x − 5 và 5 − x là hai số đối nhau, nên vẫn làm xuất hiện nhân tử chung được.', 'x − 5 and 5 − x are opposites, so you can still create a common factor.'), // lỗi: không nhận ra hai biểu thức đối nhau
        o('Lấy x − 5 làm nhân tử chung thay vì 5 − x', 'She took out x − 5 instead of 5 − x', 'Chọn x − 5 hay 5 − x đều được, miễn là đổi dấu cho đúng. Con kiểm tra bước đổi dấu.', 'Either x − 5 or 5 − x works, as long as the signs are changed correctly. Check that step.'), // lỗi: tưởng chỉ có một nhân tử chung hợp lệ
        o('Bỏ sót thừa số x trong tích 3x(x − 5)', 'She lost the factor x in the product 3x(x − 5)', 'Thừa số 3x vẫn nằm trong ngoặc sau, không bị sót. Con thử x = 0 ở cả hai vế để tìm chỗ sai.', 'The 3x is still in the second bracket. Try x = 0 on both sides to find the slip.')], // lỗi: kiểm tra nhầm hạng tử đầu
      'Đổi 5 − x thành −(x − 5) thì dấu trừ đằng trước thành dấu cộng: 3x(x − 5) + 2(x − 5) = (x − 5)(3x + 2).',
      'Replacing 5 − x with −(x − 5) turns the minus in front into a plus: 3x(x − 5) + 2(x − 5) = (x − 5)(3x + 2).'),
    q('m8-fc-group-de1', 'compute', 'm8-fc-group', 'm8-factoring', 'Phân tích x² + xy − 7x − 7y thành nhân tử.', 'Factor x² + xy − 7x − 7y.',
      [
        o('(x + y)(x + 7)', '(x + y)(x + 7)', 'Nhân lại sẽ được +7x và +7y. Con xem dấu của hai hạng tử cuối trong đề.', 'Multiplying back gives +7x and +7y. Check the signs of the last two terms in the question.'), // lỗi: bỏ dấu trừ trước nhóm sau
        o('(x + y)(x − 7)', '(x + y)(x − 7)', 'x(x + y) − 7(x + y) có nhân tử chung x + y.', 'x(x + y) − 7(x + y) has the common factor x + y.', true),
        o('x(x + y) − 7(x + y)', 'x(x + y) − 7(x + y)', 'Nhóm thế là đúng, nhưng đây vẫn là một hiệu. Con đặt tiếp x + y ra ngoài để được một tích.', 'The grouping is right, but this is still a difference. Take out x + y to get a product.'), // lỗi: dừng khi chưa thành tích
        o('(x − y)(x − 7)', '(x − y)(x − 7)', 'Nhân lại sẽ có −xy, còn đề là +xy. Con tính lại phần trong ngoặc của nhóm đầu.', 'Multiplying back gives −xy, but the question has +xy. Redo the bracket of the first group.')], // lỗi: sai dấu trong ngoặc chung
      'x² + xy − 7x − 7y = x(x + y) − 7(x + y) = (x + y)(x − 7).',
      'x² + xy − 7x − 7y = x(x + y) − 7(x + y) = (x + y)(x − 7).'),
    q('m8-fc-group-de2', 'what-if', 'm8-fc-group', 'm8-factoring', 'Nga viết đúng: x³ − 5x² − 4x + 20 = x²(x − 5) − 4(x − 5) = (x − 5)(x² − 4). Cô bảo còn phân tích tiếp được. Đẳng thức nào giúp Nga làm tiếp?', 'Nga correctly writes: x³ − 5x² − 4x + 20 = x²(x − 5) − 4(x − 5) = (x − 5)(x² − 4). Her teacher says she can go further. Which equality helps?',
      [
        o('x² − 4 = (x − 2)²', 'x² − 4 = (x − 2)²', 'Khai triển (x − 2)² sẽ có thêm hạng tử −4x. Con xem x² − 4 thuộc dạng nào.', 'Expanding (x − 2)² gives an extra −4x. Which form does x² − 4 have?'), // lỗi: nhầm A² − B² với (A − B)²
        o('x² − 4 = x(x − 4)', 'x² − 4 = x(x − 4)', 'x(x − 4) bằng x² − 4x. Số 4 không chứa x nên không đặt x ra ngoài được.', 'x(x − 4) equals x² − 4x. The 4 has no x in it, so x is not a common factor.'), // lỗi: đặt x làm nhân tử chung khi hạng tử sau không có x
        o('x² − 4 = (x − 2)(x + 2)', 'x² − 4 = (x − 2)(x + 2)', 'x² − 4 = x² − 2² là hiệu hai bình phương.', 'x² − 4 = x² − 2² is a difference of two squares.', true),
        o('x² − 4 = (x − 4)(x + 4)', 'x² − 4 = (x − 4)(x + 4)', 'Nhân lại thì được x² − 16. Con tìm số có bình phương bằng 4.', 'Multiplying back gives x² − 16. Find the number whose square is 4.')], // lỗi: không lấy căn của 4
      'Phân tích xong, con xem từng ngoặc còn tách được nữa không. Ở đây kết quả cuối là (x − 5)(x − 2)(x + 2).',
      'After factoring, check whether any bracket can still be split. Here the final result is (x − 5)(x − 2)(x + 2).'),
    q('m8-fc-apply-de1', 'compute', 'm8-fc-apply', 'm8-factoring', 'Tìm tất cả các số x thoả mãn (x + 1)² = 36.', 'Find all numbers x such that (x + 1)² = 36.',
      [
        o('Chỉ có x = 5', 'Only x = 5', 'Số 5 thoả mãn, nhưng chưa đủ. Ngoài 6 ra, còn số nào có bình phương bằng 36?', 'The number 5 works, but there is more. Besides 6, which number has square 36?'), // lỗi: quên căn âm
        o('Chỉ có x = 35', 'Only x = 35', 'Con thay x = 35 vào thì 36² lớn hơn 36 nhiều. Đừng bỏ quên số mũ 2.', 'Put x = 35 in: 36² is far bigger than 36. Do not forget the power 2.'), // lỗi: bỏ mũ 2
        o('x = 6 hoặc x = −6', 'x = 6 or x = −6', 'Đây là giá trị của x + 1. Con làm thêm một bước nữa để tìm x.', 'These are the values of x + 1. One more step gives x.'), // lỗi: nhầm x + 1 với x
        o('x = 5 hoặc x = −7', 'x = 5 or x = −7', '(x + 1)² − 6² = (x − 5)(x + 7) = 0 nên một trong hai thừa số bằng 0.', '(x + 1)² − 6² = (x − 5)(x + 7) = 0, so one of the factors is 0.', true)],
      'Chuyển 36 sang vế trái rồi dùng hiệu hai bình phương: (x + 1 − 6)(x + 1 + 6) = (x − 5)(x + 7) = 0.',
      'Move 36 to the left and use the difference of squares: (x + 1 − 6)(x + 1 + 6) = (x − 5)(x + 7) = 0.'),
    q('m8-fc-apply-de2', 'real-world', 'm8-fc-apply', 'm8-factoring', 'Giả sử tấm thảm tròn có khoét một lỗ tròn ở giữa để đặt chậu cây như hình. Lấy π ≈ 3,14 và đặt nhân tử chung để tính nhanh. Diện tích phần thảm còn lại khoảng bao nhiêu đề-xi-mét vuông?', 'Suppose a round rug has a round hole cut in the middle for a plant pot, as shown. Take π ≈ 3.14 and use a common factor to compute quickly. About how many square decimetres of rug are left?',
      [
        o('78,5 dm²', '78.5 dm²', 'Đây là 3,14 · (9 − 4)². Con kiểm tra xem 9² − 4² có bằng (9 − 4)² không.', 'This is 3.14 · (9 − 4)². Check whether 9² − 4² equals (9 − 4)².'), // lỗi: R² − r² = (R − r)²
        o('204,1 dm²', '204.1 dm²', '3,14 · 9² − 3,14 · 4² = 3,14 · (9 − 4)(9 + 4) = 3,14 · 65.', '3.14 · 9² − 3.14 · 4² = 3.14 · (9 − 4)(9 + 4) = 3.14 · 65.', true),
        o('254,34 dm²', '254.34 dm²', 'Đây là diện tích cả hình tròn lớn. Con còn phải bớt phần lỗ ở giữa.', 'This is the area of the whole large circle. You still have to take away the hole.'), // lỗi: quên trừ lỗ
        o('304,58 dm²', '304.58 dm²', 'Đây là tổng diện tích hai hình tròn. Khoét lỗ thì thảm rộng ra hay hẹp đi?', 'This is the sum of the two circle areas. Does cutting a hole make the rug bigger or smaller?')], // lỗi: cộng hai diện tích
      '3,14 · 9² − 3,14 · 4² = 3,14 · (9² − 4²) = 3,14 · 5 · 13 = 204,1 (dm²).',
      '3.14 · 9² − 3.14 · 4² = 3.14 · (9² − 4²) = 3.14 · 5 · 13 = 204.1 (dm²).', FIG['m8-fc-apply-de2']),
    q('m8-dc-collect-de1', 'explain', 'm8-dc-collect', 'm8-data-charts', 'Lớp 8C làm phiếu hỏi về thư viện trường. Dữ liệu nào không phải là số nhưng vẫn sắp thứ tự được?', 'Class 8C hands out a survey about the school library. Which data are not numbers but can still be put in order?',
      [
        o('Mức hài lòng: kém, khá, tốt, rất tốt', 'Rating: poor, fair, good, very good', 'Các mức này là chữ, và xếp được từ thấp đến cao.', 'These levels are words, and they can be ranked from low to high.', true),
        o('Tên thể loại sách mỗi bạn thích nhất', 'The type of book each student likes best', 'Đây không phải là số, đúng rồi. Nhưng truyện tranh với sách khoa học thì loại nào đứng trước?', 'These are not numbers, true. But between comics and science books, which one comes first?'), // lỗi: chỉ xét một điều kiện “không là số”
        o('Số lần mỗi bạn đến thư viện trong tháng', 'How many times each student visited this month', 'Dữ liệu này sắp thứ tự được, nhưng nó là số đếm. Con tìm dữ liệu ghi bằng chữ.', 'These can be ordered, but they are counts. Look for data recorded in words.'), // lỗi: chỉ xét một điều kiện “sắp thứ tự được”
        o('Thời gian đọc sách mỗi ngày (phút)', 'Reading time each day (minutes)', 'Thời gian là số đo, tức là số liệu. Con tìm dữ liệu không ghi bằng số.', 'Time is a measurement, so it is numerical. Look for data that are not numbers.')], // lỗi: nhầm số liệu liên tục với dữ liệu có thứ tự
      'Dữ liệu không là số chia làm hai loại: sắp thứ tự được như mức hài lòng, và không sắp thứ tự được như tên thể loại sách.',
      'Data that are not numbers come in two kinds: those that can be ordered, like ratings, and those that cannot, like types of book.'),
    q('m8-dc-collect-de2', 'find-error', 'm8-dc-collect', 'm8-data-charts', 'Muốn biết học sinh cả trường ngủ bao nhiêu giờ mỗi đêm, nhóm Linh hỏi 80 bạn đến trường sớm nhất sáng thứ Hai. Nhóm nên sửa cách làm thế nào?', 'To find out how long students across the school sleep each night, Linh’s group asks the first 80 students to arrive on Monday morning. How should they fix their method?',
      [
        o('Hỏi thêm 80 bạn nữa cũng đến sớm', 'Ask 80 more early arrivals', 'Mẫu đông hơn nhưng vẫn toàn các bạn đến sớm. Những bạn khác thì chưa được hỏi.', 'The sample gets bigger but still has only early arrivals. Other students are still left out.'), // lỗi: tưởng mẫu to là đại diện
        o('Hỏi lại đúng 80 bạn ấy vào sáng thứ Ba', 'Ask the same 80 students again on Tuesday', 'Hỏi lại cùng những bạn ấy thì nhóm được hỏi vẫn không đổi. Con nghĩ xem ai còn thiếu.', 'Asking the same students again does not change the group. Think about who is missing.'), // lỗi: nhầm hỏi lặp với đại diện
        o('Chọn ngẫu nhiên các bạn ở mọi khối lớp', 'Choose students at random from every grade', 'Khi đó bạn đến sớm hay đến muộn đều có thể được chọn, nên mẫu đại diện hơn.', 'Then early and late arrivals can all be chosen, so the sample is more representative.', true),
        o('Đổi sang hỏi 80 bạn đến trường muộn nhất', 'Ask the last 80 students to arrive instead', 'Như vậy lại chỉ có một nhóm khác. Bạn đến muộn cũng có thể ngủ khác các bạn còn lại.', 'That is just another special group. Late arrivals may also sleep differently from the rest.')], // lỗi: thay một mẫu lệch bằng một mẫu lệch khác
      'Bạn đến sớm có thể ngủ và dậy khác các bạn khác, nên mẫu bị lệch. Mẫu tốt phải đại diện cho cả trường.',
      'Early arrivals may sleep and wake differently from others, so the sample is biased. A good sample represents the whole school.'),
    q('m8-dc-chart-de1', 'real-world', 'm8-dc-chart', 'm8-data-charts', 'Giả sử biểu đồ ghi nhiệt độ lúc trưa ở hai thành phố A và B, từ ngày 1 đến ngày 5. Ngày nào hai nơi chênh lệch nhiệt độ nhiều nhất?', 'Suppose the chart shows midday temperatures in cities A and B from day 1 to day 5. On which day is the difference between them largest?',
      [
        o('Ngày 2', 'Day 2', 'Hôm ấy hai điểm nằm gần nhau. Con tìm chỗ hai đường cách xa nhau.', 'The two points are close together that day. Look for where the lines are far apart.'), // lỗi: chọn chênh lệch nhỏ nhất
        o('Ngày 3', 'Day 3', 'Hôm ấy B nóng nhất, nhưng con phải lấy nhiệt độ của B trừ nhiệt độ của A ở từng ngày.', 'City B is hottest that day, but you need to subtract A’s temperature from B’s for each day.'), // lỗi: chỉ nhìn giá trị lớn nhất của B
        o('Ngày 4', 'Day 4', 'Hôm ấy chênh lệch là 32 − 21 = 11 (°C), lớn hơn mọi ngày khác.', 'The difference that day is 32 − 21 = 11 (°C), more than on any other day.', true),
        o('Ngày 5', 'Day 5', 'Hôm ấy A nóng nhất. Con so khoảng cách giữa hai đường chứ không so riêng một đường.', 'City A is hottest that day. Compare the gap between the lines, not one line alone.')], // lỗi: chỉ nhìn giá trị lớn nhất của A
      'Chênh lệch từ ngày 1 đến ngày 5 lần lượt là 9, 5, 10, 11, 6 (°C). Lớn nhất là 11 °C, vào ngày 4.',
      'The differences from day 1 to day 5 are 9, 5, 10, 11 and 6 (°C). The largest is 11 °C, on day 4.', FIG['m8-dc-chart-de1']),
    q('m8-dc-chart-de2', 'find-error', 'm8-dc-chart', 'm8-data-charts', 'Giả sử phần tô xanh là tỉ lệ học sinh đi xe buýt ở hai trường A và B. Hà nói: “Trường A có nhiều bạn đi xe buýt hơn trường B.” Nhận xét nào đúng?', 'Suppose the blue parts show the share of students who take the bus at schools A and B. Ha says: “More students take the bus at school A than at school B.” Which comment is right?',
      [
        o('Hà đúng, vì 30% lớn hơn 20%', 'Ha is right: 30% is more than 20%', 'Hai tỉ lệ này tính trên hai trường khác nhau. Con thử với trường A có 100 bạn, trường B có 1 000 bạn.', 'These percentages are of two different schools. Try 100 students at A and 1,000 at B.'), // lỗi: so tỉ lệ như so số lượng
        o('Chưa kết luận được, vì thiếu số học sinh mỗi trường', 'We cannot tell: the school sizes are missing', 'Biết tổng số học sinh từng trường thì mới đổi được 30% và 20% ra số bạn.', 'You need each school’s total to turn 30% and 20% into numbers of students.', true),
        o('Hà đúng, vì hai hình tròn to bằng nhau', 'Ha is right: the two circles are the same size', 'Hình tròn chỉ là 100% của mỗi trường, to nhỏ không cho biết trường đông hay ít.', 'Each circle is just 100% of a school; its size does not tell you how many students there are.'), // lỗi: tưởng cùng cỡ hình là cùng tổng số
        o('Hà sai, vì trường B chắc chắn đông hơn', 'Ha is wrong: school B must be larger', 'Biểu đồ không ghi trường nào đông hơn. Con xem đề còn thiếu số liệu gì.', 'The chart does not say which school is larger. What information is missing?')], // lỗi: tự thêm dữ kiện
      'Hình quạt tròn cho biết tỉ lệ, không cho biết số lượng. Ví dụ 30% của 100 là 30, còn 20% của 1 000 là 200.',
      'A pie chart shows shares, not amounts. For example, 30% of 100 is 30, while 20% of 1,000 is 200.', FIG['m8-dc-chart-de2'])
      ] }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan8: KL.toan8Algebra1Drills };
})(typeof window === 'undefined' ? globalThis : window);
