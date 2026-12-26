/* Thi thử tháng 2 · Toán 9 (Kết nối tri thức, tập hai): Chương VI · Định lí Viète, giải bài toán bằng cách lập phương trình (Bài 20–21) và Chương VII · Tần số và tần số tương đối (Bài 22–24).
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 45 phút.
 * Phạm vi và thuật ngữ đối chiếu mục lục SGK và ba bài m9-vieta, m9-quadratic-problems, m9-frequency; câu chữ, số liệu và hình đều tự soạn.
 * Dòng "lỗi" cạnh mỗi phương án sai ghi lỗi ứng với phương án đó; phản hồi chỉ ra chỗ nhầm và việc nên làm tiếp, không đọc đáp số.
 * 10 hình (khung rộng 400, chữ cỡ 20 trở lên, toạ độ tính bằng công thức): q06, q09, q14, q15, q16, q17, q20, q21, q22, tl2.
 * tests/exams-toan9-t2.test.js tính lại mọi đáp số, mọi phương án sai và đo lại các hình.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', SOFT = '#475569', GRID = '#dbe3ec', BLUE = '#1d4ed8', RED = '#dc2626', FILL = '#dbeafe', AMBER = '#b45309', CREAM = '#fef3c7';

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
  function dot(P, color, cls) { return '<circle class="' + (cls || 'dot') + '" cx="' + f(P[0]) + '" cy="' + f(P[1]) + '" r="5" fill="' + (color || INK) + '"/>'; }
  /** Bảng: x, y là các vạch kẻ; mỗi ô là chuỗi chung hoặc [vi, en]; hàng đầu (head) và cột đầu tô nền. */
  function table(x, y, rows, head) {
    var s = '';
    rows.forEach(function (row, r) {
      row.forEach(function (v, c) {
        var P = [(x[c] + x[c + 1]) / 2, (y[r] + y[r + 1]) / 2];
        s += '<rect x="' + x[c] + '" y="' + y[r] + '" width="' + (x[c + 1] - x[c]) + '" height="' + (y[r + 1] - y[r]) + '" fill="' + (c && !(head && !r) ? '#fff' : FILL) + '" stroke="' + SOFT + '" stroke-width="2"/>';
        if (Array.isArray(v)) s += label(P, v[0], {}, v[1]); else if (v) s += label(P, v, v === '?' ? { color: RED, size: 24 } : {});
      });
    });
    return s;
  }

  /* ---------- q06: hai hình vuông cạnh 9 và 5 đặt cạnh nhau, 1 cm = 20 đơn vị ---------- */
  var figSquares = (function () {
    var k = 20, L = 60, B = 206, s = '';
    s += poly([[L, B - 9 * k], [L + 9 * k, B - 9 * k], [L + 9 * k, B], [L, B]], 'sq', FILL, BLUE) + poly([[L + 9 * k, B - 5 * k], [L + 14 * k, B - 5 * k], [L + 14 * k, B], [L + 9 * k, B]], 'sq', CREAM, AMBER);
    s += line([L, B + 18], [L + 14 * k, B + 18], { color: SOFT, w: 2 }) + line([L, B + 11], [L, B + 25], { color: SOFT, w: 2 }) + line([L + 14 * k, B + 11], [L + 14 * k, B + 25], { color: SOFT, w: 2 }) + label([L + 7 * k, B + 38], '14 cm');
    return fig(264, s, 'Hai hình vuông khác cỡ đặt sát nhau trên một đường thẳng. Hai cạnh đáy nối liền nhau dài tất cả 14 cm.',
      'Two squares of different sizes stand side by side on a line. Their bases together are 14 cm long.');
  })();

  /* ---------- q09: tam giác có chiều cao x, đáy x + 5; vẽ với x = 9, 1 cm = 20 đơn vị ---------- */
  var figTriangle = (function () {
    var k = 20, L = 60, B = 212, A = [L + 5 * k, B - 9 * k], H = [A[0], B], s = '';
    s += poly([A, [L, B], [L + 14 * k, B]], 'tri', FILL, BLUE) + line(A, H, { color: RED, dash: true, cls: 'height' }) + line([H[0], B - 14], [H[0] + 14, B - 14], { w: 2 }) + line([H[0] + 14, B - 14], [H[0] + 14, B], { w: 2 });
    s += label([H[0] + 16, B - 66], 'x', { color: RED }) + label([L + 7 * k, B + 20], 'x + 5');
    return fig(250, s, 'Tam giác có đáy dài x + 5 và chiều cao x vẽ nét đứt, đơn vị là xăng-ti-mét.', 'A triangle with base x + 5 and height x (dashed), in centimetres.');
  })();

  /* ---------- q14: hồ tròn bán kính x, lối đi rộng 3 m; vẽ với x = 6, 1 m = 13 đơn vị ---------- */
  var figPond = (function () {
    var k = 13, C = [200, 136], s = '';
    s += '<circle class="path" cx="200" cy="136" r="' + 9 * k + '" fill="' + CREAM + '" stroke="' + AMBER + '" stroke-width="3"/><circle class="pond" cx="200" cy="136" r="' + 6 * k + '" fill="' + FILL + '" stroke="' + BLUE + '" stroke-width="3"/>';
    s += line(C, [C[0] + 6 * k, C[1]], { w: 2.5 }) + line([C[0] + 6 * k, C[1]], [C[0] + 9 * k, C[1]], { w: 2.5, color: RED }) + dot(C) + label([C[0] + 3 * k, C[1] - 15], 'x');
    s += line([C[0] + 7.5 * k, C[1] - 4], [342, 74], { color: SOFT, w: 2 }) + label([356, 60], '3 m', { color: RED });
    return fig(272, s, 'Hồ nước hình tròn bán kính x, bao quanh là lối đi hình vành khuyên rộng 3 m.', 'A round pond of radius x with a ring-shaped path 3 m wide around it.');
  })();

  /* ---------- q15: số lần về quê trong năm, 1 bạn = 12 đơn vị ---------- */
  var figBars = (function () {
    var B = 212, L = 66, s = label([16, 22], 'Số bạn', { anchor: 'start', weight: 600, color: SOFT }, 'Students');
    [[1, 6], [2, 9], [3, 12], [4, 3]].forEach(function (r, i) {
      var x = L + 18 + i * 76;
      s += '<rect class="bar" x="' + x + '" y="' + (B - r[1] * 12) + '" width="46" height="' + r[1] * 12 + '" fill="#60a5fa"/>' + label([x + 23, B - r[1] * 12 - 14], String(r[1])) + label([x + 23, B + 18], String(r[0]));
    });
    s += line([L, B], [384, B], { w: 2.5 }) + line([L, B], [L, 44], { w: 2.5 }) + label([380, B + 44], 'Số lần về quê', { anchor: 'end', weight: 600, color: SOFT }, 'Number of visits');
    return fig(272, s, 'Biểu đồ cột. Về quê 1 lần: 6 bạn. 2 lần: 9 bạn. 3 lần: 12 bạn. 4 lần: 3 bạn.', 'A bar chart. 1 visit: 6 students. 2 visits: 9. 3 visits: 12. 4 visits: 3.');
  })();

  /* ---------- q16: hình quạt tròn, chỉ ghi số đo của quạt "mèo" ---------- */
  var figPie = (function () {
    var C = [200, 142], R = 100, from = -27, s = '';
    function at(deg, r) { var a = deg * Math.PI / 180; return [C[0] + r * Math.sin(a), C[1] - r * Math.cos(a)]; }
    [['Mèo', 'Cat', 54, '#fde68a'], ['Chó', 'Dog', 135, '#bfdbfe'], ['Cá', 'Fish', 99, '#bbf7d0'], ['Chim', 'Bird', 72, '#fecaca']].forEach(function (v, i) {
      var a = at(from, R), b = at(from + v[2], R), m = at(from + v[2] / 2, i ? 60 : 118);
      s += '<path class="sector" d="M' + C.join(',') + ' L' + a.map(f).join(',') + ' A' + R + ',' + R + ' 0 0 1 ' + b.map(f).join(',') + ' Z" fill="' + v[3] + '" stroke="' + INK + '" stroke-width="2"/>' + label(m, v[0], {}, v[1]);
      from += v[2];
    });
    return fig(256, s + label([200, 82], '54°'), 'Biểu đồ hình quạt tròn gồm bốn phần: mèo, chó, cá, chim. Phần “mèo” ghi 54°.', 'A pie chart with four sectors: cat, dog, fish and bird. The “cat” sector is labelled 54°.');
  })();

  /* ---------- q17: bảng tần số tương đối thiếu một ô ---------- */
  var figColours = fig(136, table([14, 90, 164, 238, 312, 386], [18, 68, 118], [[['Màu', 'Colour'], ['Xanh', 'Blue'], ['Trắng', 'White'], ['Vàng', 'Yellow'], ['Đỏ', 'Red']], ['f', '15%', '35%', '?', '20%']], true),
    'Bảng tần số tương đối f. Xanh 15%, trắng 35%, vàng để dấu hỏi, đỏ 20%.', 'A table of relative frequencies f. Blue 15%, white 35%, yellow has a question mark, red 20%.');

  /* ---------- q20: biểu đồ cột ghép nhóm thiếu cột [40; 60), 1% = 3,6 đơn vị ---------- */
  var figHist = (function () {
    var B = 196, L = 56, w = 76, k = 3.6, s = '';
    [15, 30, null, 10].forEach(function (v, i) {
      var x = L + i * w;
      if (v) s += '<rect class="bar" x="' + x + '" y="' + f(B - v * k) + '" width="' + w + '" height="' + f(v * k) + '" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="2"/>' + label([x + w / 2, B - v * k - 15], v + '%');
      else s += label([x + w / 2, B - 70], '?', { size: 28, color: RED });
    });
    for (var i = 0; i <= 4; i++) s += line([L + i * w, B], [L + i * w, B + 6], { w: 2 }) + label([L + i * w, B + 20], String(i * 20));
    s += line([L - 16, B], [384, B], { w: 2.5 }) + label([384, B + 46], 'Thời gian (phút)', { anchor: 'end', weight: 600, color: SOFT }, 'Time (minutes)');
    return fig(258, s, 'Biểu đồ tần số tương đối ghép nhóm dạng cột, đơn vị phút. Nhóm [0; 20): 15%. Nhóm [20; 40): 30%. Nhóm [40; 60): chưa vẽ cột, ghi dấu hỏi. Nhóm [60; 80): 10%.',
      'A histogram of relative frequencies, in minutes. [0; 20): 15%. [20; 40): 30%. [40; 60): no column, a question mark. [60; 80): 10%.');
  })();

  /* ---------- q21: biểu đồ đoạn thẳng, điểm tại 12, 20, 28, 36 kg; 1 kg = 10,5 và 1% = 4 đơn vị ---------- */
  var figPolygon = (function () {
    var B = 208, s = '', p = [[12, 20], [20, 30], [28, 35], [36, 15]].map(function (v) { return [60 + (v[0] - 8) * 10.5, B - v[1] * 4, v]; });
    p.forEach(function (P) { s += line([P[0], B], [P[0], P[1]], { color: SOFT, w: 2, dash: true }) + label([P[0], B + 20], String(P[2][0])); });
    s += '<polyline class="poly" points="' + p.map(function (P) { return f(P[0]) + ',' + f(P[1]); }).join(' ') + '" fill="none" stroke="' + BLUE + '" stroke-width="4" stroke-linejoin="round"/>';
    p.forEach(function (P, i) { s += dot(P, i === 2 ? RED : INK, 'point') + label([P[0] + (i === 3 ? -30 : i === 2 ? 0 : -8), P[1] + (i === 3 ? 16 : -20)], P[2][1] + '%'); });
    s += line([44, B], [388, B], { w: 2.5 }) + label([384, B + 46], 'Khối lượng (kg)', { anchor: 'end', weight: 600, color: SOFT }, 'Mass (kg)');
    return fig(270, s, 'Biểu đồ đoạn thẳng nối bốn điểm. Tại 12 kg là 20%, tại 20 kg là 30%, tại 28 kg là 35% (chấm đỏ), tại 36 kg là 15%.',
      'A line graph through four points: 20% at 12 kg, 30% at 20 kg, 35% at 28 kg (red dot) and 15% at 36 kg.');
  })();

  /* ---------- q22 và tl2: bảng tần số ghép nhóm ---------- */
  var figFish = fig(240, table([70, 210, 330], [12, 48, 84, 120, 156, 192, 228], [[['Số đo (cm)', 'Reading (cm)'], ['Số cá', 'Fish']], ['[20; 25)', '3'], ['[25; 30)', '9'], ['[30; 35)', '14'], ['[35; 40)', '10'], ['[40; 45)', '4']], true),
    'Bảng số đo và số cá. [20; 25): 3 con. [25; 30): 9 con. [30; 35): 14 con. [35; 40): 10 con. [40; 45): 4 con.', 'A table of readings and fish. [20; 25): 3. [25; 30): 9. [30; 35): 14. [35; 40): 10. [40; 45): 4.');
  var figEggs = fig(214, table([50, 220, 350], [12, 50, 88, 126, 164, 202], [[['Khối lượng (g)', 'Mass (g)'], ['Số trứng', 'Eggs']], ['[40; 45)', '4'], ['[45; 50)', '10'], ['[50; 55)', '?'], ['[55; 60)', '8']], true),
    'Bảng khối lượng và số trứng. [40; 45): 4 quả. [45; 50): 10 quả. [50; 55): dấu hỏi. [55; 60): 8 quả.', 'A table of masses and eggs. [40; 45): 4 eggs. [45; 50): 10. [50; 55): a question mark. [55; 60): 8.');

  /* ---------- câu hỏi ---------- */
  var VT = 'm9-vieta', QP = 'm9-quadratic-problems', FQ = 'm9-frequency';
  var groups = [
    { title: { vi: 'Phần 1 · Định lí Viète và ứng dụng (Bài 20)', en: 'Part 1 · Vieta’s formulas and their uses (Lesson 20)' }, items: [
      // q01 · nhận biết · −b/a = −7/(−2), c/a = 4/(−2).
      q('q01', 'compute', VT, 'Phương trình −2x² + 7x + 4 = 0 có hai nghiệm phân biệt. Tổng và tích hai nghiệm bằng bao nhiêu?', 'The equation −2x² + 7x + 4 = 0 has two different roots. What are their sum and product?', [
        o('Tổng −7/2, tích −2', 'Sum −7/2, product −2', 'Con xem lại dấu của −b/a. Ở đây b dương còn a âm.', 'Check the sign of −b/a. Here b is positive and a is negative.'),   // lỗi: lấy b/a
        o('Tổng 7/2, tích −2', 'Sum 7/2, product −2', 'Tổng là −7/(−2), tích là 4/(−2).', 'The sum is −7/(−2) and the product is 4/(−2).', true),
        o('Tổng 7/2, tích 2', 'Sum 7/2, product 2', 'Tổng tính đúng rồi. Với tích c/a, con để ý dấu của a.', 'The sum is right. For the product c/a, watch the sign of a.'),   // lỗi: bỏ dấu âm của a khi tính tích
        o('Tổng 7, tích 4', 'Sum 7, product 4', 'Đây mới là các hệ số b và c. Con còn phải chia cho a và xem lại dấu.', 'These are just b and c. You still have to divide by a and check the signs.')   // lỗi: đọc thẳng b và c
      ], 'a = −2, b = 7, c = 4. Tổng hai nghiệm là −b/a = −7/(−2) = 7/2, tích hai nghiệm là c/a = 4/(−2) = −2.', 'a = −2, b = 7, c = 4. The sum of the roots is −b/a = −7/(−2) = 7/2, and the product is c/a = 4/(−2) = −2.'),
      // q02 · thông hiểu · a − b + c = 8 + 3 − 11 = 0.
      q('q02', 'compute', VT, 'Nhẩm nghiệm bằng cách cộng, trừ các hệ số. Hai nghiệm của phương trình 8x² − 3x − 11 = 0 là gì?', 'Find the roots quickly by adding and subtracting the coefficients. What are the two roots of 8x² − 3x − 11 = 0?', [
        o('−1 và 11/8', '−1 and 11/8', 'a − b + c = 8 + 3 − 11 = 0.', 'a − b + c = 8 + 3 − 11 = 0.', true),
        o('1 và −11/8', '1 and −11/8', 'Muốn 1 là nghiệm thì a + b + c phải bằng 0. Con cộng thử, nhớ b = −3.', 'For 1 to be a root, a + b + c must be 0. Add them, remembering b = −3.'),   // lỗi: dùng nhầm quy tắc a + b + c
        o('−1 và −11/8', '−1 and −11/8', 'Con nhân hai số này rồi so với c/a, để ý dấu của c.', 'Multiply these two numbers and compare with c/a. Watch the sign of c.'),   // lỗi: lấy nghiệm kia là c/a
        o('−1 và 8/11', '−1 and 8/11', 'Tích hai nghiệm là c/a. Con xem lại số nào chia cho số nào.', 'The product of the roots is c/a. Check which number is divided by which.')   // lỗi: lấy a/c
      ], 'a − b + c = 8 − (−3) + (−11) = 0 nên một nghiệm là −1, nghiệm kia là −c/a = 11/8.', 'a − b + c = 8 − (−3) + (−11) = 0, so one root is −1 and the other is −c/a = 11/8.'),
      // q03 · tìm lỗi · (x₁ − x₂)² = S² − 4P = 49 − 12 = 37.
      q('q03', 'find-error', VT, 'Phương trình x² − 7x + 3 = 0 có hai nghiệm x₁, x₂. Đức tính (x₁ − x₂)² = (x₁ + x₂)² − 2x₁x₂ = 7² − 2 · 3 = 43. Đức sai ở đâu?', 'The equation x² − 7x + 3 = 0 has roots x₁ and x₂. Duc works out (x₁ − x₂)² = (x₁ + x₂)² − 2x₁x₂ = 7² − 2 · 3 = 43. Where is the mistake?', [
        o('Tổng hai nghiệm phải là −7', 'The sum of the roots should be −7', 'Ở đây b = −7, nên con tính −b/a xem ra số dương hay số âm.', 'Here b = −7, so work out −b/a. Is it positive or negative?'),   // lỗi: tưởng tổng là b/a
        o('Tích hai nghiệm phải là −3', 'The product of the roots should be −3', 'Tích hai nghiệm là c/a, không đổi dấu như tổng.', 'The product is c/a. Its sign does not change the way the sum’s does.'),   // lỗi: đổi dấu cả tích
        o('Phải cộng 2x₁x₂ chứ không trừ', 'It should add 2x₁x₂, not subtract it', 'Con khai triển (x₁ − x₂)² và (x₁ + x₂)² rồi so số hạng chứa x₁x₂.', 'Expand (x₁ − x₂)² and (x₁ + x₂)², then compare the terms with x₁x₂.'),   // lỗi: nhầm dấu của phần bù
        o('Phải trừ 4x₁x₂ chứ không phải 2x₁x₂', 'It should subtract 4x₁x₂, not 2x₁x₂', 'Từ +2x₁x₂ về −2x₁x₂ thì phải bớt đi 4x₁x₂.', 'Going from +2x₁x₂ to −2x₁x₂ takes away 4x₁x₂.', true)
      ], '(x₁ − x₂)² = x₁² − 2x₁x₂ + x₂² = (x₁ + x₂)² − 4x₁x₂ = 49 − 12 = 37. Biểu thức Đức dùng là của x₁² + x₂².', '(x₁ − x₂)² = x₁² − 2x₁x₂ + x₂² = (x₁ + x₂)² − 4x₁x₂ = 49 − 12 = 37. The expression Duc used is for x₁² + x₂².'),
      // q04 · vận dụng · x₁ + 4x₁ = 15 ⇒ 3 và 12, m = 36.
      q('q04', 'what-if', VT, 'Phương trình x² − 15x + m = 0 có hai nghiệm, nghiệm này gấp 4 lần nghiệm kia. Số m bằng bao nhiêu?', 'The equation x² − 15x + m = 0 has two roots, and one is 4 times the other. What is m?', [
        o('−36', '−36', 'Con xem lại dấu. Tích hai nghiệm là c/a, và hai nghiệm ở đây cùng dương.', 'Check the sign. The product is c/a, and both roots here are positive.'),   // lỗi: đổi dấu tích như đổi dấu tổng
        o('60', '60', 'Có phải con lấy 15 nhân 4? Số 15 là tổng hai nghiệm, chưa phải một nghiệm.', 'Did you multiply 15 by 4? The 15 is the sum of the roots, not one root.'),   // lỗi: 15 · 4
        o('36', '36', 'Hai nghiệm là 3 và 12, còn m là tích của chúng.', 'The roots are 3 and 12, and m is their product.', true),
        o('12', '12', 'Đây là nghiệm lớn. Con còn phải tìm m từ cả hai nghiệm.', 'This is the larger root. You still need both roots to find m.')   // lỗi: dừng ở nghiệm lớn
      ], 'Gọi nghiệm bé là u thì nghiệm kia là 4u. Tổng u + 4u = 15 nên u = 3. Hai nghiệm là 3 và 12, vậy m = 3 · 12 = 36.', 'Call the smaller root u; the other is 4u. The sum u + 4u = 15 gives u = 3. The roots are 3 and 12, so m = 3 · 12 = 36.'),
      // q05 · thông hiểu · u² + 4u − 21 = 0.
      q('q05', 'compute', VT, 'Hai số nào có tổng bằng −4 và tích bằng −21?', 'Which two numbers have sum −4 and product −21?', [
        o('−3 và 7', '−3 and 7', 'Tích thì đúng. Con cộng hai số này lại xem tổng mang dấu gì.', 'The product is right. Add the two numbers: what sign does the sum have?'),   // lỗi: ngược dấu cả hai số
        o('3 và −7', '3 and −7', 'Tích âm nên hai số trái dấu, tổng âm nên số âm có giá trị tuyệt đối lớn hơn.', 'The product is negative, so the signs differ; the sum is negative, so the negative number is larger in size.', true),
        o('3 và 7', '3 and 7', 'Con nhân hai số này xem tích dương hay âm.', 'Multiply these two numbers. Is the product positive or negative?'),   // lỗi: bỏ qua dấu
        o('Không có hai số nào', 'There are no such numbers', 'Con tính S² − 4P, nhớ rằng P là số âm.', 'Work out S² − 4P, remembering that P is negative.')   // lỗi: 16 − 84 < 0
      ], 'Hai số là nghiệm của u² + 4u − 21 = 0. Δ′ = 4 + 21 = 25 nên u = −2 + 5 = 3 hoặc u = −2 − 5 = −7.', 'They are the roots of u² + 4u − 21 = 0. Δ′ = 4 + 21 = 25, so u = −2 + 5 = 3 or u = −2 − 5 = −7.'),
      // q06 · vận dụng, đọc hình · 2P = 14² − 106 = 90.
      q('q06', 'connect', VT, 'Hai hình vuông trong hình có tổng diện tích 106 cm². Hai cạnh của chúng, tính bằng cm, là nghiệm của phương trình nào?', 'The two squares in the picture have a total area of 106 cm². Their sides, in cm, are the roots of which equation?', [
        o('u² − 14u + 45 = 0', 'u² − 14u + 45 = 0', 'Tổng hai cạnh là 14, tích hai cạnh là (14² − 106) : 2 = 45.', 'The sides add to 14, and their product is (14² − 106) : 2 = 45.', true),
        o('u² − 14u + 106 = 0', 'u² − 14u + 106 = 0', 'Số 106 là tổng hai bình phương, chưa phải tích hai cạnh. Con khai triển (a + b)² để tìm tích.', 'The 106 is the sum of two squares, not the product of the sides. Expand (a + b)² to find the product.'),   // lỗi: lấy tổng diện tích làm tích
        o('u² − 14u + 90 = 0', 'u² − 14u + 90 = 0', 'Gần xong rồi. 14² − 106 là hai lần tích hai cạnh.', 'Nearly there. 14² − 106 is twice the product of the sides.'),   // lỗi: quên chia 2
        o('u² + 14u + 45 = 0', 'u² + 14u + 45 = 0', 'Con xem lại dấu của số hạng chứa u. Thay một số dương vào thì vế trái có bằng 0 được không?', 'Check the sign of the u term. Can the left side be 0 for a positive u?')   // lỗi: sai dấu của S
      ], 'Gọi hai cạnh là a, b. a + b = 14 và a² + b² = 106 nên 2ab = 14² − 106 = 90, ab = 45. Phương trình là u² − 14u + 45 = 0, có nghiệm 9 và 5.', 'Call the sides a and b. a + b = 14 and a² + b² = 106, so 2ab = 14² − 106 = 90 and ab = 45. The equation is u² − 14u + 45 = 0, with roots 9 and 5.', figSquares),
      // q07 · đổi dữ kiện · P ≤ (26/2)² = 169.
      q('q07', 'what-if', VT, 'Hai số thực có tổng bằng 26. Trong bốn số dưới đây, tích của chúng **có thể** bằng số nào?', 'Two real numbers have sum 26. Which of these four numbers **could** be their product?', [
        o('676', '676', 'Số này là 26². Con tính S² − 4P với P = 676 xem có âm không.', 'This is 26². Work out S² − 4P with P = 676. Is it negative?'),   // lỗi: lấy S²
        o('338', '338', 'Số này là 26² : 2. Điều kiện là S² − 4P ≥ 0, nên con xem lại phải chia cho mấy.', 'This is 26² : 2. The condition is S² − 4P ≥ 0, so check what to divide by.'),   // lỗi: S² : 2
        o('170', '170', 'Con tính 26² − 4 · 170. Số này chỉ hụt một chút thôi nhưng vẫn âm.', 'Work out 26² − 4 · 170. It misses by only a little, but it is still negative.'),   // lỗi: ước lượng sát mà không kiểm S² − 4P
        o('169', '169', '26² − 4 · 169 = 0, lúc này hai số bằng nhau.', '26² − 4 · 169 = 0, and the two numbers are equal.', true)
      ], 'Có hai số khi S² − 4P ≥ 0, tức là 676 − 4P ≥ 0, P ≤ 169. Với P = 169 thì hai số đều là 13. Ba số kia đều lớn hơn 169.', 'Two numbers exist when S² − 4P ≥ 0, that is 676 − 4P ≥ 0, so P ≤ 169. With P = 169 both numbers are 13. The other three are all greater than 169.')
    ] },
    { title: { vi: 'Phần 2 · Giải bài toán bằng cách lập phương trình (Bài 21)', en: 'Part 2 · Solving problems by setting up an equation (Lesson 21)' }, items: [
      // q08 · thông hiểu · 1 ≤ x và x + 3 ≤ 9.
      q('q08', 'explain', QP, 'Một số tự nhiên có hai chữ số, chữ số hàng đơn vị lớn hơn chữ số hàng chục 3 đơn vị. Gọi x là chữ số hàng chục (x ∈ ℕ). x có thể nhận những giá trị nào?', 'A two-digit whole number has a units digit that is 3 more than its tens digit. Let x be the tens digit (a whole number). Which values can x take?', [
        o('1 ≤ x ≤ 9', '1 ≤ x ≤ 9', 'Con thử x = 8. Chữ số hàng đơn vị lúc đó là bao nhiêu?', 'Try x = 8. What is the units digit then?'),   // lỗi: quên điều kiện của chữ số hàng đơn vị
        o('1 ≤ x ≤ 6', '1 ≤ x ≤ 6', 'Hàng chục phải khác 0, còn hàng đơn vị x + 3 không được quá 9.', 'The tens digit cannot be 0, and the units digit x + 3 cannot be more than 9.', true),
        o('0 ≤ x ≤ 6', '0 ≤ x ≤ 6', 'Con thử x = 0. Số viết được có còn là số có hai chữ số không?', 'Try x = 0. Is it still a two-digit number?'),   // lỗi: quên chữ số đầu khác 0
        o('3 ≤ x ≤ 9', '3 ≤ x ≤ 9', 'Điều kiện này hợp với chữ số hàng đơn vị. Con đọc lại xem x là chữ số nào.', 'This would suit the units digit. Read again which digit x is.')   // lỗi: lẫn hai chữ số
      ], 'Chữ số hàng chục từ 1 đến 9. Chữ số hàng đơn vị là x + 3 và không quá 9, nên x ≤ 6. Vậy 1 ≤ x ≤ 6.', 'The tens digit is from 1 to 9. The units digit is x + 3 and is at most 9, so x ≤ 6. Hence 1 ≤ x ≤ 6.'),
      // q09 · thông hiểu, đọc hình · S = đáy · cao : 2.
      q('q09', 'connect', QP, 'Tam giác trong hình có diện tích 63 cm². Phương trình nào đúng?', 'The triangle in the picture has area 63 cm². Which equation is right?', [
        o('x(x + 5) = 63', 'x(x + 5) = 63', 'Đây là diện tích của hình chữ nhật có hai cạnh ấy. Tam giác chiếm mấy phần?', 'This is the area of a rectangle with those sides. What part of it is the triangle?'),   // lỗi: quên chia 2
        o('x(x − 5)/2 = 63', 'x(x − 5)/2 = 63', 'Con đọc lại hình xem đáy dài hơn hay ngắn hơn chiều cao.', 'Look at the picture again. Is the base longer or shorter than the height?'),   // lỗi: sai quan hệ đáy và chiều cao
        o('x(x + 5)/2 = 63', 'x(x + 5)/2 = 63', 'Diện tích tam giác bằng nửa tích của đáy và chiều cao.', 'The area of a triangle is half the product of base and height.', true),
        o('(x + x + 5)/2 = 63', '(x + x + 5)/2 = 63', 'Cách này cộng đáy với chiều cao. Con nhớ lại công thức diện tích tam giác.', 'This adds the base and the height. Recall the formula for the area of a triangle.')   // lỗi: cộng thay vì nhân
      ], 'Đáy là x + 5, chiều cao là x nên diện tích là x(x + 5)/2 = 63. Giải ra x = 9 (loại −14), tam giác có đáy 14 cm, cao 9 cm.', 'The base is x + 5 and the height is x, so the area is x(x + 5)/2 = 63. Solving gives x = 9 (reject −14): base 14 cm, height 9 cm.', figTriangle),
      // q10 · vận dụng · máy B in x − 5 trang mỗi phút.
      q('q10', 'explain', QP, 'Giả sử hai máy in A và B cùng phải in 300 trang. Mỗi phút máy A in nhiều hơn máy B 5 trang nên xong sớm hơn 2 phút. Gọi x là số trang máy **A** in trong một phút (x > 5). Phương trình nào đúng?', 'Suppose printers A and B must each print 300 pages. A prints 5 more pages a minute than B, so it finishes 2 minutes sooner. Let x be the number of pages **A** prints in a minute (x > 5). Which equation is right?', [
        o('300/x − 300/(x + 5) = 2', '300/x − 300/(x + 5) = 2', 'Phương trình này hợp khi x là số trang của máy B. Con đọc lại xem x thuộc máy nào.', 'This fits if x belongs to printer B. Read again which printer x is for.'),   // lỗi: gán x cho máy B
        o('300/x − 300/(x − 5) = 2', '300/x − 300/(x − 5) = 2', 'Con thử x = 10. Vế trái dương hay âm? Máy nào mất nhiều thời gian hơn?', 'Try x = 10. Is the left side positive or negative? Which printer takes longer?'),   // lỗi: trừ ngược
        o('300/(x − 2) − 300/x = 5', '300/(x − 2) − 300/x = 5', 'Ở đây x − 2 là số trang bớt đi số phút. Hai thứ ấy không trừ cho nhau được.', 'Here x − 2 takes minutes away from pages. Those two cannot be subtracted.'),   // lỗi: lẫn số trang với thời gian
        o('300/(x − 5) − 300/x = 2', '300/(x − 5) − 300/x = 2', 'Máy B in x − 5 trang mỗi phút nên mất nhiều thời gian hơn 2 phút.', 'B prints x − 5 pages a minute, so it takes 2 minutes longer.', true)
      ], 'Máy A mất 300/x phút, máy B in chậm hơn nên mất 300/(x − 5) phút. Thời gian của B nhiều hơn 2 phút: 300/(x − 5) − 300/x = 2. Giải ra x = 30.', 'A takes 300/x minutes. B is slower and takes 300/(x − 5) minutes. B takes 2 minutes more: 300/(x − 5) − 300/x = 2. Solving gives x = 30.'),
      // q11 · vận dụng · 200 + 240 + 288 = 728 khi x = 0,2.
      q('q11', 'real-world', QP, 'Giả sử tháng đầu một xưởng làm được 200 chiếc đèn. Hai tháng tiếp theo, mỗi tháng số đèn tăng thêm với cùng tỉ lệ x so với tháng ngay trước. Cả ba tháng làm được 728 chiếc. Phương trình nào đúng?', 'Suppose a workshop makes 200 lamps in its first month. In each of the next two months the number grows by the same rate x compared with the month just before. Over the three months it makes 728 lamps. Which equation is right?', [
        o('200 + 200(1 + x) + 200(1 + x)² = 728', '200 + 200(1 + x) + 200(1 + x)² = 728', 'Số 728 là tổng của cả ba tháng.', 'The 728 is the total for all three months.', true),
        o('200 + 200x + 200x² = 728', '200 + 200x + 200x² = 728', '200x mới là phần tăng thêm của tháng thứ hai. Con viết cả số đèn của tháng đó.', '200x is only the increase in the second month. Write the whole number for that month.'),   // lỗi: lấy phần tăng thay cho cả tháng
        o('200(1 + x)² = 728', '200(1 + x)² = 728', 'Vế trái chỉ là số đèn của tháng thứ ba. Con đọc lại xem 728 là của mấy tháng.', 'The left side is only the third month. Read again how many months the 728 covers.'),   // lỗi: coi 728 là của tháng cuối
        o('200(1 + x) + 200(1 + x)² = 728', '200(1 + x) + 200(1 + x)² = 728', 'Con đếm xem vế trái có mấy tháng. Số đèn của tháng đầu nằm ở đâu?', 'Count the months on the left side. Where is the first month?')   // lỗi: bỏ sót tháng đầu
      ], 'Ba tháng lần lượt làm được 200; 200(1 + x) và 200(1 + x)² chiếc. Cộng lại bằng 728. Giải ra x = 0,2, tức là 200 + 240 + 288 = 728.', 'The three months give 200, then 200(1 + x), then 200(1 + x)² lamps. They add up to 728. Solving gives x = 0.2, that is 200 + 240 + 288 = 728.'),
      // q12 · vận dụng · (x − 3)(240/x + 4) = 240 ⇒ x² − 3x − 180 = 0 ⇒ 15.
      q('q12', 'real-world', QP, 'Giả sử một xưởng xếp đều 240 hộp sữa vào các thùng. Nếu bớt đi 3 thùng thì mỗi thùng còn lại phải xếp thêm 4 hộp mới đủ 240 hộp. Lúc đầu có bao nhiêu thùng?', 'Suppose a factory packs 240 milk cartons equally into crates. With 3 crates fewer, each remaining crate must take 4 more cartons to fit all 240. How many crates were there at first?', [
        o('12', '12', 'Đây là số thùng sau khi đã bớt. Con đọc lại xem đề hỏi lúc nào.', 'This is the number of crates after the change. Read again which moment is asked about.'),   // lỗi: trả lời số thùng lúc sau (hoặc bỏ dấu của −12)
        o('16', '16', 'Đây là số hộp trong mỗi thùng lúc đầu. Con xem lại ẩn chỉ đại lượng nào.', 'This is the number of cartons in each crate at first. Check what the unknown stands for.'),   // lỗi: lẫn số hộp với số thùng
        o('15', '15', '15 thùng, mỗi thùng 16 hộp. Bớt 3 thùng thì còn 12 thùng, mỗi thùng 20 hộp.', '15 crates of 16 cartons. With 3 fewer, 12 crates of 20 cartons.', true),
        o('20', '20', 'Đây là số hộp mỗi thùng sau khi xếp lại. Con đọc lại câu hỏi.', 'This is the number of cartons in each crate after the change. Read the question again.')   // lỗi: lấy số hộp mỗi thùng lúc sau
      ], 'Gọi số thùng lúc đầu là x (x ∈ ℕ*, x > 3). Ta có 240/(x − 3) − 240/x = 4, thu gọn được x² − 3x − 180 = 0, nghiệm 15 và −12. Loại −12, lúc đầu có 15 thùng.', 'Let there be x crates at first (a positive whole number, x > 3). Then 240/(x − 3) − 240/x = 4, which becomes x² − 3x − 180 = 0 with roots 15 and −12. Reject −12: there were 15 crates.'),
      // q13 · thông hiểu · x = 1 thì hình kia cạnh 2, x = 2 thì hình kia cạnh 1.
      q('q13', 'find-error', QP, 'Mai cắt sợi dây dài 12 dm thành hai đoạn rồi uốn mỗi đoạn thành một hình vuông. Tổng diện tích hai hình là 5 dm². Gọi x (dm) là cạnh của một hình, Mai lập đúng phương trình x² + (3 − x)² = 5 và được hai nghiệm 1 và 2. Mai kết luận: “Có hai cách cắt dây khác nhau.” Nhận xét nào đúng?', 'Mai cuts a 12 dm string into two pieces and bends each into a square. The two areas add up to 5 dm². With x (dm) as the side of one square, she correctly sets up x² + (3 − x)² = 5 and gets the roots 1 and 2. She says, “There are two different ways to cut the string.” Which comment is right?', [
        o('Đúng, vì hai nghiệm khác nhau cho hai cách cắt', 'Right: two different roots mean two ways to cut', 'Con tính cạnh của hình còn lại ứng với từng nghiệm rồi so hai cách cắt.', 'For each root, work out the side of the other square, then compare the two cuts.'),   // lỗi: mỗi nghiệm là một đáp án riêng
        o('Chưa đúng, vì hai nghiệm cho cùng một cách cắt', 'Wrong: both roots describe the same cut', 'Cạnh này 1 dm thì cạnh kia 2 dm, và ngược lại.', 'If one side is 1 dm, the other is 2 dm, and the other way round.', true),
        o('Chưa đúng, vì phải loại nghiệm 1 do quá nhỏ', 'Wrong: the root 1 is too small and must go', 'Điều kiện là 0 < x < 3. Con xem số 1 có thoả mãn không.', 'The condition is 0 < x < 3. Does 1 satisfy it?'),   // lỗi: loại nghiệm không có lí do
        o('Chưa đúng, vì tổng hai nghiệm không bằng 12', 'Wrong: the two roots do not add up to 12', 'Số 12 là chu vi của cả hai hình gộp lại, còn nghiệm là độ dài cạnh.', 'The 12 is the two perimeters together, while a root is the length of a side.')   // lỗi: lẫn cạnh với chu vi
      ], 'x = 1 thì hình kia có cạnh 2 dm, x = 2 thì hình kia có cạnh 1 dm. Cả hai nghiệm đều dùng được nhưng chỉ ra cùng một cách cắt: một đoạn 4 dm và một đoạn 8 dm.', 'If x = 1 the other square has side 2 dm; if x = 2 the other has side 1 dm. Both roots are allowed, but they describe one cut: a 4 dm piece and an 8 dm piece.'),
      // q14 · vận dụng, đọc hình · (x + 3)² = 2,25x² ⇒ x + 3 = 1,5x ⇒ 6.
      q('q14', 'real-world', QP, 'Giả sử một hồ nước hình tròn có lối đi rộng 3 m bao quanh như hình. Diện tích của cả hồ lẫn lối đi gấp 2,25 lần diện tích mặt hồ. Bán kính của hồ là bao nhiêu?', 'Suppose a round pond has a 3 m wide path around it, as shown. The pond and path together have 2.25 times the area of the pond. What is the radius of the pond?', [
        o('12 m', '12 m', 'Đây là đường kính. Con xem lại đề hỏi độ dài nào.', 'This is the diameter. Check which length the question asks for.'),   // lỗi: trả lời đường kính
        o('2,4 m', '2.4 m', 'Cách này cho bán kính gấp 2,25 lần. Diện tích đi theo bình phương của bán kính.', 'This makes the radius 2.25 times as big. Area goes with the square of the radius.'),   // lỗi: x + 3 = 2,25x
        o('1,2 m', '1.2 m', 'Con xem lại dấu của nghiệm này. Bỏ dấu trừ đi thì phương trình còn đúng không?', 'Check the sign of this root. Is the equation still true if you drop the minus?'),   // lỗi: bỏ dấu của −1,2
        o('6 m', '6 m', '(6 + 3)² = 81 và 2,25 · 6² = 81.', '(6 + 3)² = 81 and 2.25 · 6² = 81.', true)
      ], 'Gọi bán kính hồ là x (m), x > 0. π(x + 3)² = 2,25 · πx² nên 1,25x² − 6x − 9 = 0, có nghiệm 6 và −1,2. Loại −1,2. Bán kính hồ là 6 m.', 'Let the pond’s radius be x (m), x > 0. π(x + 3)² = 2.25 · πx², so 1.25x² − 6x − 9 = 0, with roots 6 and −1.2. Reject −1.2. The radius is 6 m.', figPond)
    ] },
    { title: { vi: 'Phần 3 · Tần số và tần số tương đối (Bài 22–23)', en: 'Part 3 · Frequency and relative frequency (Lessons 22–23)' }, items: [
      // q15 · nhận biết, đọc biểu đồ · (6 + 9)/30.
      q('q15', 'compute', FQ, 'Giả sử biểu đồ ghi số lần về quê trong năm qua của các bạn một lớp. Các bạn về quê ít hơn 3 lần chiếm bao nhiêu phần trăm cả lớp?', 'Suppose the chart shows how many times the students of a class visited their home village last year. What percentage of the class visited fewer than 3 times?', [
        o('50%', '50%', 'Có 6 + 9 = 15 bạn trong cả lớp 30 bạn.', 'That is 6 + 9 = 15 students in a class of 30.', true),
        o('15%', '15%', 'Số 15 là số bạn. Lớp này có đủ 100 bạn không?', 'The 15 is a number of students. Are there 100 students in this class?'),   // lỗi: ghi tần số thành phần trăm
        o('90%', '90%', 'Con xem lại cột “3 lần”. “Ít hơn 3” có tính cả 3 không?', 'Look at the column for 3 visits. Does “fewer than 3” include 3?'),   // lỗi: tính cả giá trị 3
        o('20%', '20%', 'Đây mới là các bạn về 1 lần. Còn cột nào nữa thoả mãn?', 'This covers only those with 1 visit. Which other column fits?')   // lỗi: bỏ sót cột 2 lần
      ], 'Cỡ mẫu là 6 + 9 + 12 + 3 = 30. Về ít hơn 3 lần có 6 + 9 = 15 bạn, chiếm 15 : 30 · 100% = 50%.', 'The sample size is 6 + 9 + 12 + 3 = 30. Fewer than 3 visits: 6 + 9 = 15 students, which is 15 : 30 · 100% = 50%.', figBars),
      // q16 · thông hiểu · 80 · 54/360 = 12.
      q('q16', 'connect', FQ, 'Giả sử 80 bạn bình chọn con vật nuôi yêu thích, mỗi bạn chọn một con. Kết quả vẽ thành biểu đồ hình quạt tròn như hình. Có bao nhiêu bạn chọn mèo?', 'Suppose 80 students each vote for a favourite pet. The results are shown in the pie chart. How many students chose the cat?', [
        o('15', '15', 'Đây là số phần trăm của quạt “mèo”. Con đổi tiếp ra số bạn.', 'This is the percentage of the “cat” sector. Now turn it into a number of students.'),   // lỗi: dừng ở 54 : 360 = 15%
        o('54', '54', 'Số 54 là số độ. Cả hình tròn 360° ứng với bao nhiêu bạn?', 'The 54 is in degrees. How many students does the full 360° stand for?'),   // lỗi: đọc số độ thành số bạn
        o('68', '68', 'Đây là số bạn không chọn mèo. Con đọc lại câu hỏi.', 'This is how many did not choose the cat. Read the question again.'),   // lỗi: lấy phần còn lại
        o('12', '12', 'Quạt “mèo” là 54/360 của hình tròn, và 54/360 của 80 là 12.', 'The “cat” sector is 54/360 of the circle, and 54/360 of 80 is 12.', true)
      ], 'Tần số tương đối của mèo là 54 : 360 · 100% = 15%. Số bạn chọn mèo là 80 · 15% = 12.', 'The relative frequency of the cat is 54 : 360 · 100% = 15%. The number of students is 80 · 15% = 12.', figPie),
      // q17 · vận dụng · f = 30%; n = 18 : 30% = 60.
      q('q17', 'compute', FQ, 'Giả sử một khối lớp bình chọn màu áo đồng phục, mỗi phiếu chọn một màu. Bảng ghi tần số tương đối, còn thiếu một ô. Màu vàng được 18 phiếu. Có tất cả bao nhiêu phiếu?', 'Suppose a year group votes for the colour of its uniform, one colour per vote. The table shows relative frequencies, with one cell missing. Yellow got 18 votes. How many votes were there in all?', [
        o('30', '30', 'Đây là số phần trăm ở ô còn thiếu. Con dùng nó với 18 phiếu để tìm cỡ mẫu.', 'This is the percentage in the missing cell. Use it with the 18 votes to find the sample size.'),   // lỗi: dừng ở 30%
        o('48', '48', 'Cách này cộng số phiếu với số phần trăm. Hai thứ ấy khác loại, con dùng m = n · f.', 'This adds votes and a percentage. They are different things; use m = n · f.'),   // lỗi: 18 + 30
        o('60', '60', 'Màu vàng chiếm 30%, mà 30% của 60 là 18.', 'Yellow has 30%, and 30% of 60 is 18.', true),
        o('42', '42', 'Đây là số phiếu của ba màu kia. Con đọc lại xem đề hỏi bao nhiêu phiếu.', 'This is the number of votes for the other three colours. Read again how many votes are asked for.')   // lỗi: lấy 70% của 60
      ], 'Các tần số tương đối cộng lại bằng 100% nên màu vàng chiếm 100% − 15% − 35% − 20% = 30%. Cỡ mẫu là 18 : 30% = 60 phiếu.', 'Relative frequencies add up to 100%, so yellow has 100% − 15% − 35% − 20% = 30%. The sample size is 18 : 30% = 60 votes.', figColours),
      // q18 · tìm lỗi · 7 : 28 · 100% = 25%.
      q('q18', 'find-error', FQ, 'Lớp có 28 bạn, trong đó 7 bạn mang cơm từ nhà. Linh viết: “7 : 28 = 0,25 nên tần số tương đối là 0,25%.” Nhận xét nào đúng?', 'In a class of 28 students, 7 bring lunch from home. Linh writes, “7 : 28 = 0.25, so the relative frequency is 0.25%.” Which comment is right?', [
        o('Linh đúng, vì đã lấy m chia cho n', 'Linh is right, having divided m by n', 'Phép chia thì đúng. Con so 0,25% với một phần tư của lớp xem có bằng nhau không.', 'The division is right. Compare 0.25% with a quarter of the class. Are they equal?'),   // lỗi: thêm kí hiệu % mà không nhân 100
        o('Linh quên nhân 0,25 với 100%', 'Linh forgot to multiply 0.25 by 100%', '0,25 · 100% = 25%, đúng bằng một phần tư của lớp.', '0.25 · 100% = 25%, exactly a quarter of the class.', true),
        o('Linh phải lấy 28 chia cho 7', 'Linh should divide 28 by 7', 'Lấy cả lớp chia cho 7 bạn thì ra số lớn hơn 1. Một phần của lớp có thể vượt quá cả lớp không?', 'The whole class divided by 7 is more than 1. Can a part be bigger than the whole?'),   // lỗi: đảo phép chia
        o('Linh phải lấy 7 chia cho 21', 'Linh should divide 7 by 21', '21 là số bạn không mang cơm. Tần số tương đối so với cả mẫu, không so với phần còn lại.', '21 is the number who do not bring lunch. Relative frequency compares with the whole sample, not with the rest.')   // lỗi: so với phần còn lại
      ], 'f = m : n · 100% = 7 : 28 · 100% = 25%. Viết 0,25% là nhỏ đi 100 lần.', 'f = m : n · 100% = 7 : 28 · 100% = 25%. Writing 0.25% makes it 100 times too small.')
    ] },
    { title: { vi: 'Phần 4 · Tần số, tần số tương đối ghép nhóm (Bài 24)', en: 'Part 4 · Grouped data (Lesson 24)' }, items: [
      // q19 · thông hiểu · 200, 204, 211, 219: 4 trong 10.
      q('q19', 'compute', FQ, 'Giả sử cân 10 quả cam được (gam): 182; 195; 200; 204; 211; 219; 220; 226; 231; 238. Tần số tương đối của nhóm [200; 220) là bao nhiêu?', 'Suppose 10 oranges weigh (in grams): 182; 195; 200; 204; 211; 219; 220; 226; 231; 238. What is the relative frequency of the group [200; 220)?', [
        o('30%', '30%', 'Con xem lại quả nặng 200 g. Dấu ngoặc vuông nói gì về số này?', 'Look at the 200 g orange. What does the square bracket say about it?'),   // lỗi: bỏ đầu mút 200
        o('50%', '50%', 'Con xem lại quả nặng 220 g. Dấu ngoặc tròn nói gì về số này?', 'Look at the 220 g orange. What does the round bracket say about it?'),   // lỗi: lấy cả 220
        o('40%', '40%', 'Nhóm này gồm 200, 204, 211 và 219.', 'This group holds 200, 204, 211 and 219.', true),
        o('4%', '4%', 'Con đếm đúng số quả rồi. Số quả ấy còn phải chia cho cỡ mẫu rồi đổi ra phần trăm.', 'The count is right. It still has to be divided by the sample size and turned into a percentage.')   // lỗi: ghi tần số thành phần trăm
      ], 'Nhóm [200; 220) lấy 200 nhưng không lấy 220. Có 4 quả nên f = 4 : 10 · 100% = 40%.', 'The group [200; 220) includes 200 but not 220. It has 4 oranges, so f = 4 : 10 · 100% = 40%.'),
      // q20 · vận dụng, đọc biểu đồ · 45% của 60 = 27.
      q('q20', 'connect', FQ, 'Giả sử hỏi 60 bạn về thời gian nghe nhạc mỗi ngày rồi vẽ biểu đồ tần số tương đối ghép nhóm, còn thiếu một cột. Có bao nhiêu bạn thuộc nhóm [40; 60)?', 'Suppose 60 students say how long they listen to music each day. One column of the histogram of relative frequencies is missing. How many students are in the group [40; 60)?', [
        o('27', '27', 'Cột còn thiếu ứng với 45%, và 45% của 60 là 27.', 'The missing column stands for 45%, and 45% of 60 is 27.', true),
        o('45', '45', 'Đây là số phần trăm của cột còn thiếu. Con đổi tiếp ra số bạn.', 'This is the percentage of the missing column. Now turn it into a number of students.'),   // lỗi: dừng ở 45%
        o('33', '33', 'Đây là số bạn của ba nhóm đã vẽ. Con cần nhóm còn lại.', 'This is the number of students in the three groups shown. You need the other group.'),   // lỗi: lấy 55% của 60
        o('5', '5', 'Có phải con lấy 60 trừ các số trên cột? Các số ấy là phần trăm, nên tổng phải là 100.', 'Did you take the numbers on the columns from 60? They are percentages, so the total is 100.')   // lỗi: 60 − 15 − 30 − 10
      ], 'Tổng các cột là 100% nên nhóm [40; 60) chiếm 100% − 15% − 30% − 10% = 45%. Số bạn là 60 · 45% = 27.', 'The columns add up to 100%, so [40; 60) has 100% − 15% − 30% − 10% = 45%. That is 60 · 45% = 27 students.', figHist),
      // q21 · thông hiểu, đọc biểu đồ · nhóm rộng 8, giá trị đại diện 28 ⇒ [24; 32).
      q('q21', 'explain', FQ, 'Giả sử người ta cân các thùng hàng rồi chia thành bốn nhóm rộng bằng nhau, nối tiếp nhau. Hình là biểu đồ tần số tương đối ghép nhóm dạng đoạn thẳng. Chấm đỏ ứng với nhóm nào?', 'Suppose some crates are weighed and put into four consecutive groups of equal width. The picture is the line graph of relative frequencies. Which group does the red dot stand for?', [
        o('[28; 36)', '[28; 36)', 'Cách này coi 28 là đầu bên trái của nhóm. Trên biểu đồ dạng đoạn thẳng, điểm đặt ở đâu của nhóm?', 'This takes 28 as the left end of the group. On a line graph, where in the group is the point placed?'),   // lỗi: coi điểm đặt ở mép trái
        o('[20; 28)', '[20; 28)', 'Cách này coi 28 là đầu bên phải của nhóm. Nhóm này còn không chứa số 28.', 'This takes 28 as the right end of the group. That group does not even contain 28.'),   // lỗi: coi điểm đặt ở mép phải
        o('[20; 36)', '[20; 36)', 'Số 28 đúng là ở chính giữa, nhưng nhóm này rộng quá. Con xem hai điểm liền nhau cách nhau bao nhiêu.', '28 is in the middle, but this group is too wide. How far apart are two neighbouring points?'),   // lỗi: lấy từ điểm trước đến điểm sau
        o('[24; 32)', '[24; 32)', 'Hai điểm liền nhau cách 8 kg nên mỗi nhóm rộng 8 kg, và 28 nằm chính giữa nhóm.', 'Neighbouring points are 8 kg apart, so each group is 8 kg wide with 28 in its middle.', true)
      ], 'Hoành độ của điểm là giá trị đại diện của nhóm. Các điểm cách nhau 8 nên nhóm rộng 8, kéo từ 28 − 4 = 24 đến 28 + 4 = 32.', 'The x value of a point is the middle of its group. The points are 8 apart, so the group is 8 wide, from 28 − 4 = 24 to 28 + 4 = 32.', figPolygon),
      // q22 · đổi dữ kiện · dài thật [25; 30) ⇔ số đo [30; 35).
      q('q22', 'what-if', FQ, 'Giả sử Tùng đo chiều dài 40 con cá rồi lập bảng như hình. Sau đó Tùng mới biết mình đặt đầu cá ở vạch 5 cm của thước, nên số đo nào cũng lớn hơn chiều dài thật 5 cm. Có bao nhiêu con cá dài **thật** từ 25 cm đến dưới 30 cm?', 'Suppose Tung measures 40 fish and makes the table shown. Then he finds that he placed each fish at the 5 cm mark of the ruler, so every reading is 5 cm more than the true length. How many fish have a **true** length from 25 cm to under 30 cm?', [
        o('9', '9', 'Đây là nhóm có số đo từ 25 đến dưới 30. Con đổi từ chiều dài thật sang số đo của Tùng.', 'This group has readings from 25 to under 30. Change the true lengths into Tung’s readings.'),   // lỗi: đọc thẳng bảng cũ
        o('14', '14', 'Dài thật từ 25 đến dưới 30 thì số đo của Tùng từ 30 đến dưới 35.', 'A true length from 25 to under 30 gives a reading from 30 to under 35.', true),
        o('3', '3', 'Cách này dời ngược chiều. Số đo lớn hơn hay nhỏ hơn chiều dài thật?', 'This shifts the wrong way. Is the reading more or less than the true length?'),   // lỗi: dời sang nhóm nhỏ hơn
        o('4', '4', 'Có phải con lấy 9 trừ 5? Số 5 là xăng-ti-mét, còn 9 là số con cá.', 'Did you take 5 from 9? The 5 is in centimetres, while the 9 counts fish.')   // lỗi: trừ 5 vào tần số
      ], 'Số đo = chiều dài thật + 5. Cá dài thật từ 25 đến dưới 30 cm có số đo từ 30 đến dưới 35 cm, tức là nhóm [30; 35) trong bảng, có 14 con.', 'Reading = true length + 5. Fish truly 25 to under 30 cm long have readings from 30 to under 35 cm, which is the group [30; 35) in the table: 14 fish.', figFish)
    ] }
  ];

  /* ---------- tự luận: lời giải từng bước kèm điểm từng ý ---------- */
  var written = [
    // tl1 · 600/(x − 5) − 600/x = 4 ⇒ x² − 5x − 750 = 0 ⇒ 30 (loại −25); 24 quyển
    { id: 'tl1', points: 1.5, review: QP,
      prompt: { vi: '**Bài 1** (1,5 điểm). Giả sử cô Hạnh dành đúng 600 nghìn đồng để mua một loại sách tặng học sinh. Nhà sách giảm giá mỗi quyển 5 nghìn đồng, nên cô mua được nhiều hơn dự định 4 quyển mà vẫn hết đúng số tiền đó. Gọi x (nghìn đồng) là giá ban đầu của một quyển.\na) Đặt điều kiện cho x. Viết theo x số quyển cô định mua và số quyển cô mua được.\nb) Lập phương trình rồi giải để tìm giá ban đầu của một quyển sách.\nc) Cô Hạnh mua được bao nhiêu quyển?',
        en: '**Problem 1** (1.5 points). Suppose Ms Hanh spends exactly 600 thousand dong on copies of one book for her students. The shop takes 5 thousand dong off each copy, so she gets 4 more copies than planned for the same money. Let x (thousand dong) be the original price of a copy.\na) State the condition on x. Write, in terms of x, the number of copies she planned to buy and the number she bought.\nb) Set up an equation and solve it to find the original price of a copy.\nc) How many copies did she buy?' },
      solution: { vi: '• a) Giá sau khi giảm là x − 5 phải dương nên x > 5 (0,25 điểm)\n• Số quyển định mua là 600/x, số quyển mua được là 600/(x − 5) (0,25 điểm)\n• b) Mua được nhiều hơn 4 quyển nên 600/(x − 5) − 600/x = 4 (0,25 điểm)\n• Quy đồng, khử mẫu: 600x − 600(x − 5) = 4x(x − 5), thu gọn được x² − 5x − 750 = 0 (0,25 điểm)\n• Δ = 25 + 3 000 = 3 025 = 55², nên x = (5 + 55)/2 = 30 hoặc x = (5 − 55)/2 = −25. Loại −25 vì x > 5. Giá ban đầu là 30 nghìn đồng (0,25 điểm)\n• c) Cô mua được 600 : (30 − 5) = 24 quyển. Thử lại: định mua 600 : 30 = 20 quyển, 24 − 20 = 4 (0,25 điểm)\n• Tự chấm: đủ cả ba câu là **Đúng hết**; lập đúng phương trình nhưng giải sai hoặc quên loại −25 là **Đúng một phần**; chưa lập được phương trình là **Chưa đúng**.',
        en: '• a) The reduced price x − 5 must be positive, so x > 5 (0.25 pts)\n• She planned to buy 600/x copies and bought 600/(x − 5) copies (0.25 pts)\n• b) She got 4 more copies, so 600/(x − 5) − 600/x = 4 (0.25 pts)\n• Clear the denominators: 600x − 600(x − 5) = 4x(x − 5), which simplifies to x² − 5x − 750 = 0 (0.25 pts)\n• Δ = 25 + 3 000 = 3 025 = 55², so x = (5 + 55)/2 = 30 or x = (5 − 55)/2 = −25. Reject −25 because x > 5. The original price is 30 thousand dong (0.25 pts)\n• c) She bought 600 : (30 − 5) = 24 copies. Check: she planned 600 : 30 = 20 copies, and 24 − 20 = 4 (0.25 pts)\n• Mark yourself: all three parts done is **All right**; a correct equation but a slip in solving it, or −25 not rejected, is **Partly right**; no equation is **Not yet right**.' } },
    // tl2 · ? = 40 − 22 = 18; 10%, 25%, 45%, 20%; 42,5; 47,5; 52,5; 57,5; 1 200 · 20% = 240
    { id: 'tl2', points: 1.5, review: FQ,
      prompt: { vi: '**Bài 2** (1,5 điểm). Giả sử một trại gà cân 40 quả trứng lấy ngẫu nhiên rồi lập bảng tần số ghép nhóm như hình, còn thiếu một ô.\na) Tìm số còn thiếu, rồi tính tần số tương đối của từng nhóm.\nb) Tìm giá trị đại diện của từng nhóm. Muốn vẽ biểu đồ tần số tương đối ghép nhóm dạng đoạn thẳng thì phải chấm bốn điểm nào?\nc) Trong một lô 1 200 quả trứng của trại, con dự đoán có khoảng bao nhiêu quả nặng từ 55 g trở lên (dưới 60 g)?',
        en: '**Problem 2** (1.5 points). Suppose a chicken farm weighs 40 eggs chosen at random and makes the grouped frequency table shown, with one cell missing.\na) Find the missing number, then the relative frequency of each group.\nb) Find the middle value of each group. Which four points would you mark to draw the line graph of relative frequencies?\nc) In a batch of 1 200 eggs from this farm, about how many would you expect to weigh 55 g or more (under 60 g)?' },
      solution: { vi: '• a) Số còn thiếu là 40 − 4 − 10 − 8 = 18 (0,25 điểm)\n• Chia từng tần số cho 40: 4 : 40 = 10%, 10 : 40 = 25%, 18 : 40 = 45%, 8 : 40 = 20%. Cộng lại đủ 100% (0,25 điểm)\n• b) Giá trị đại diện lần lượt là (40 + 45) : 2 = 42,5; 47,5; 52,5; 57,5 (0,25 điểm)\n• Bốn điểm cần chấm là (42,5; 10), (47,5; 25), (52,5; 45), (57,5; 20) (0,25 điểm)\n• c) Trong mẫu, nhóm [55; 60) chiếm 20%. Mẫu lấy ngẫu nhiên nên dùng tỉ lệ này cho cả lô (0,25 điểm)\n• 1 200 · 20% = 240, vậy có khoảng 240 quả. Đây là số dự đoán, số thật có thể lệch một chút (0,25 điểm)\n• Tự chấm: đủ cả ba câu là **Đúng hết**; tính đúng tần số tương đối nhưng chấm điểm ở đầu mút nhóm, hoặc thiếu câu c, là **Đúng một phần**; chưa tìm được số còn thiếu là **Chưa đúng**.',
        en: '• a) The missing number is 40 − 4 − 10 − 8 = 18 (0.25 pts)\n• Divide each frequency by 40: 4 : 40 = 10%, 10 : 40 = 25%, 18 : 40 = 45%, 8 : 40 = 20%. They add up to 100% (0.25 pts)\n• b) The middle values are (40 + 45) : 2 = 42.5; 47.5; 52.5; 57.5 (0.25 pts)\n• The four points are (42.5; 10), (47.5; 25), (52.5; 45), (57.5; 20) (0.25 pts)\n• c) In the sample, the group [55; 60) has 20%. The sample is random, so use this share for the whole batch (0.25 pts)\n• 1 200 · 20% = 240, so about 240 eggs. This is an estimate; the real number may differ a little (0.25 pts)\n• Mark yourself: all three parts done is **All right**; relative frequencies right but points marked at the ends of the groups, or part c missing, is **Partly right**; the missing number not found is **Not yet right**.' },
      figure: figEggs }
  ];

  KL.mockExams.register({
    id: 'toan9-t2', course: 'toan9', grade: 9, month: 2, minutes: 45,
    title: { vi: 'Thi thử tháng 2 · Toán 9', en: 'February practice test · Grade 9 maths' },
    scope: { vi: 'Chương VI · Định lí Viète, giải bài toán bằng cách lập phương trình (Bài 20–21); Chương VII · Tần số và tần số tương đối (Bài 22–24)', en: 'Chapter VI · Vieta’s formulas, word problems with quadratic equations (Lessons 20–21); Chapter VII · Frequency and relative frequency (22–24)' },
    intro: [{ vi: 'Trắc nghiệm 7 điểm, tự luận 3 điểm. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'Multiple choice: 7 points. Written problems: 3 points. Do the written ones on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
