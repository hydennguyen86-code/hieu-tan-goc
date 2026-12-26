/* Bộ luyện Toán 8 học kỳ 2, phần đại số: phân thức, phương trình bậc nhất, hàm số bậc nhất (chương VI và VII).
 * 21 kỹ năng của 7 bài (m8-fractions-alg … m8-slope), mỗi kỹ năng 2 câu: <kỹ năng>-de1 (thông hiểu), <kỹ năng>-de2 (vận dụng). 42 câu, 4 bộ.
 * Phạm vi và thuật ngữ đối chiếu SGK Toán 8 tập hai (Kết nối tri thức), bài 21 đến 29; câu chữ, số liệu và hình đều tự soạn.
 * Tệp THUẦN DỮ LIỆU, cùng khuôn với drills/toan7-on-tap.js. Dòng "lỗi" cạnh mỗi lựa chọn sai ghi lỗi thật mà lựa chọn đó ứng với.
 * Hình: khung rộng 400, chữ cỡ 20 trở lên, vẽ theo toạ độ thật; nhãn trong hình dùng ký hiệu chung cho cả hai ngôn ngữ; hình không ghi đáp án.
 * Kiểm: tests/drills-toan8-dai-so.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var INK = '#1e293b', SOFT = '#64748b', GRID = '#e2e8f0', BLUE = '#2563eb', RED = '#dc2626', GREEN = '#15803d', FILL = '#e0f2fe';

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
      '" fill="' + (opt.color || INK) + '"' + (opt.italic ? ' font-style="italic"' : '') + '>' + s + '</text>';
  }
  function dot(P, color, r) { return '<circle cx="' + f(P[0]) + '" cy="' + f(P[1]) + '" r="' + (r || 5.5) + '" fill="' + (color || INK) + '"/>'; }
  function tip(P, up) {
    var x = P[0], y = P[1], p = up ? [[x, y - 9], [x - 6, y + 4], [x + 6, y + 4]] : [[x + 9, y], [x - 4, y - 6], [x - 4, y + 6]];
    return '<polygon points="' + p.map(function (a) { return f(a[0]) + ',' + f(a[1]); }).join(' ') + '" fill="' + INK + '"/>';
  }
  function svg(h, body, altVi, altEn) {
    return { svg: '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img">' + body + '</svg>', alt: { vi: altVi, en: altEn } };
  }
  /** Mặt phẳng toạ độ có lưới. c: { x: [từ, đến], y: [từ, đến], u: px mỗi đơn vị, xt, yt: các vạch ghi số,
   * dạng v hoặc [v, dx, dy] khi phải né nét vẽ; o: [dx, dy] chỗ đặt chữ O; yRight: ghi số trục Oy ở bên phải }. at(x, y) đổi sang px. */
  function plane(c) {
    var u = c.u, X0 = (400 - (c.x[1] - c.x[0]) * u) / 2 - c.x[0] * u, Y0 = 30 + c.y[1] * u, i, s = '';
    function at(x, y) { return [X0 + x * u, Y0 - y * u]; }
    function tick(v) { return typeof v === 'number' ? [v, 0, 0] : v; }
    for (i = c.x[0]; i <= c.x[1]; i++) s += line(at(i, c.y[0]), at(i, c.y[1]), { color: GRID, w: 1.5 });
    for (i = c.y[0]; i <= c.y[1]; i++) s += line(at(c.x[0], i), at(c.x[1], i), { color: GRID, w: 1.5 });
    var xe = at(c.x[1], 0), ye = at(0, c.y[1]);
    s += line(at(c.x[0], 0), xe, { w: 2 }) + tip(xe) + line(at(0, c.y[0]), ye, { w: 2 }) + tip(ye, true);
    s += label([xe[0] + 2, xe[1] - 18], 'x', { italic: true }) + label([ye[0] + 18, ye[1] - 8], 'y', { italic: true });
    var oo = c.o || [-12, 14];
    s += label([X0 + oo[0], Y0 + oo[1]], 'O', { italic: true, color: SOFT });
    c.xt.map(tick).forEach(function (t) { s += label([X0 + t[0] * u - (t[0] < 0 ? 5 : 0) + t[1], Y0 + 15 + t[2]], String(t[0]).replace('-', '−'), { weight: 500, color: SOFT }); });
    c.yt.map(tick).forEach(function (t) { s += label([X0 + (c.yRight ? 9 : -8) + t[1], Y0 - t[0] * u + t[2]], String(t[0]).replace('-', '−'), { weight: 500, color: SOFT, anchor: c.yRight ? 'start' : 'end' }); });
    return { at: at, s: s, h: Y0 - c.y[0] * u + 14, seg: function (a, b, x1, x2, color) { return line(at(x1, a * x1 + b), at(x2, a * x2 + b), { color: color || BLUE, w: 3.5, cls: 'graph' }); } };
  }

  var FIG = {};

  /* ============ Hình của từng câu ============ */
  (function () {   // hình chữ nhật 9,5 × 5 (ứng với x = 2,5)
    var w = 285, h = 150, x = 85, y = 40;
    FIG['m8-fa-apply-de2'] = svg(205, '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + FILL + '" stroke="' + INK + '" stroke-width="3"/>' +
      label([x + w / 2, 22], '?', { size: 24, color: RED }) + label([x - 38, y + h / 2], '2x (m)') + label([x + w / 2, y + h / 2], '2x² + 14x (m²)', { size: 22, color: BLUE }),
      'Tấm bạt hình chữ nhật: diện tích 2x² + 14x (m²), chiều rộng 2x (m), chiều dài chưa biết.', 'A rectangular tarp: area 2x² + 14x (m²), width 2x (m), length unknown.');
  })();
  (function () {
    var xs = ['x', '2', '5', 'm', '9'], ys = ['y', '7', '3', '4', '7'], s = '', w = 74, h = 48;
    [xs, ys].forEach(function (row, r) {
      row.forEach(function (v, i) {
        var X = 15 + i * w, Y = 10 + r * h;
        s += '<rect x="' + X + '" y="' + Y + '" width="' + w + '" height="' + h + '" fill="' + (i ? '#fff' : FILL) + '" stroke="' + SOFT + '" stroke-width="2"/>' +
          label([X + w / 2, Y + h / 2], v, { size: 22, italic: !i || v === 'm', color: v === 'm' ? RED : INK });
      });
    });
    FIG['m8-fg-func-de2'] = svg(116, s, 'Bảng hai dòng: x là 2; 5; m; 9 và y tương ứng là 7; 3; 4; 7.', 'A two-row table: x is 2, 5, m, 9 and the matching y is 7, 3, 4, 7.');
  })();
  (function () {
    var p = plane({ x: [-4, 4], y: [-4, 3], u: 40, xt: [-4, -3, -2, 1, 2, 3], yt: [-4, -3, -2, 1, 2] }), s = p.s;
    [['A', 1, -3, 17, 14], ['B', -3, -1, -17, 14], ['C', -3, 1, -17, -14], ['D', 3, 1, 17, -14]].forEach(function (a) {
      var P = p.at(a[1], a[2]); s += dot(P, BLUE) + label([P[0] + a[3], P[1] + a[4]], a[0], { size: 22, color: BLUE });
    });
    FIG['m8-fg-coords-de1'] = svg(p.h, s, 'Mặt phẳng toạ độ có lưới ô vuông và bốn điểm A, B, C, D ở bốn vị trí khác nhau.', 'A coordinate grid with four points A, B, C and D in four different places.');
  })();
  (function () {
    var p = plane({ x: [-4, 5], y: [-3, 4], u: 38, xt: [-3, -2, 1, 2, 3], yt: [-3, -2, -1, 1, 2] }), A = p.at(-2, 3), B = p.at(4, 3), C = p.at(4, -1), s = p.s;
    s += line(A, B, { color: BLUE }) + line(B, C, { color: BLUE }) + dot(A, BLUE) + dot(B, BLUE) + dot(C, BLUE);
    s += label([A[0] - 14, A[1] - 16], 'A', { size: 22, color: BLUE }) + label([B[0] + 14, B[1] - 16], 'B', { size: 22, color: BLUE }) + label([C[0] + 15, C[1] + 16], 'C', { size: 22, color: BLUE });
    FIG['m8-fg-coords-de2'] = svg(p.h, s, 'Mặt phẳng toạ độ có ba đỉnh A, B, C và hai cạnh AB, BC của một hình chữ nhật; đỉnh D chưa vẽ.', 'A coordinate grid with vertices A, B, C and sides AB, BC of a rectangle; vertex D is not drawn.');
  })();
  (function () {   // lượng nước trong bể: (0; 1), (3; 4), (5; 4), (8; 0)
    var X0 = 48, Y0 = 232, u = 38, i, s = '', pts = [[0, 1], [3, 4], [5, 4], [8, 0]].map(function (a) { return [X0 + a[0] * u, Y0 - a[1] * u]; });
    for (i = 1; i <= 8; i++) s += line([X0 + i * u, Y0], [X0 + i * u, Y0 - 5 * u], { color: GRID, w: 1.5 }) + label([X0 + i * u, Y0 + 17], String(i), { weight: 500, color: SOFT });
    for (i = 1; i <= 5; i++) s += line([X0, Y0 - i * u], [X0 + 8 * u, Y0 - i * u], { color: GRID, w: 1.5 }) + label([X0 - 12, Y0 - i * u], String(i), { weight: 500, color: SOFT, anchor: 'end' });
    s += label([X0 - 12, Y0 + 15], '0', { weight: 500, color: SOFT, anchor: 'end' });
    s += line([X0, Y0], [X0 + 8 * u + 14, Y0], { w: 2 }) + tip([X0 + 8 * u + 16, Y0]) + line([X0, Y0], [X0, Y0 - 5 * u - 12], { w: 2 }) + tip([X0, Y0 - 5 * u - 14], true);
    for (i = 0; i < 3; i++) s += line(pts[i], pts[i + 1], { color: BLUE, w: 4, cls: 'graph' });
    pts.forEach(function (P) { s += dot(P, BLUE); });
    s += label([X0 + 14, 18], 'V (m³)', { italic: true, anchor: 'start' }) + label([X0 + 8 * u + 38, Y0 - 24], 't (h)', { italic: true, anchor: 'end' });
    FIG['m8-fg-apply-de1'] = svg(264, s, 'Đồ thị lượng nước V (m³) theo thời gian t (giờ), gồm ba đoạn nối các điểm (0; 1), (3; 4), (5; 4), (8; 0).', 'A graph of water volume V (m³) against time t (hours): three segments joining (0, 1), (3, 4), (5, 4) and (8, 0).');
  })();
  (function () {
    var p = plane({ x: [-2, 7], y: [-2, 6], u: 36, xt: [-1, 1, 2, 3, 4, 6], yt: [1, 2, 3, 4] }), I = p.at(2, 3), s = p.s;
    s += p.seg(2, -1, -0.5, 3.4, BLUE) + p.seg(-1, 5, -0.9, 6.7, GREEN) + dot(I, RED, 6) + label([I[0] + 22, I[1]], 'I', { size: 22, color: RED, italic: true });
    s += label([p.at(3.6, 5.1)[0], p.at(3.6, 5.1)[1]], 'y = 2x − 1', { color: BLUE, anchor: 'start' }) + label(p.at(4.75, 1.6), 'y = −x + 5', { color: GREEN, anchor: 'start' });
    FIG['m8-fg-apply-de2'] = svg(p.h, s, 'Hai đường thẳng y = 2x − 1 và y = −x + 5 cắt nhau tại điểm I.', 'The lines y = 2x − 1 and y = −x + 5 cross at point I.');
  })();
  (function () {
    var p = plane({ x: [-3, 6], y: [-2, 5], u: 37, xt: [-2, -1, 1, 2, [3, -8, 2], 5], yt: [-1, 1, 2, [3, -2, 6], 4] }), s = p.s;
    s += p.seg(-1, 3, -1.7, 4.7) + dot(p.at(0, 3), BLUE) + dot(p.at(3, 0), BLUE);
    FIG['m8-lf-graph-de1'] = svg(p.h, s, 'Một đường thẳng đi xuống từ trái sang phải, cắt trục Oy ở tung độ 3 và trục Ox ở hoành độ 3.', 'A line falling from left to right, crossing the y-axis at 3 and the x-axis at 3.');
  })();
  (function () {
    var p = plane({ x: [-6, 5], y: [-7, 2], u: 32, yRight: true, xt: [-5, -4, -1, 1, 2, 3, 4], yt: [-6, -5, -4, -3, -2, -1, 1] }), P = p.at(0, -6), Q = p.at(-3, 0), s = p.s;
    s += p.seg(-2, -6, -3.9, 0.4) + dot(P, RED) + dot(Q, RED) + label([P[0] - 20, P[1] + 8], 'P', { size: 22, color: RED }) + label([Q[0] + 16, Q[1] - 17], 'Q', { size: 22, color: RED });
    FIG['m8-lf-graph-de2'] = svg(p.h, s, 'Đường thẳng Hân vẽ đi qua P(0; −6) trên trục Oy và Q(−3; 0) trên trục Ox.', 'Han’s line passes through P(0, −6) on the y-axis and Q(−3, 0) on the x-axis.');
  })();
  (function () {   // lò xo: 10 px mỗi cm, dài 15 cm và 23 cm
    function spring(x, len, kg) {
      var top = 26, n = 9, end = top + len * 10, pts = [[x, top], [x, top + 8]], i, st = (end - top - 16) / n;
      for (i = 0; i < n; i++) pts.push([x + (i % 2 ? -14 : 14), top + 8 + st * (i + 0.5)]);
      pts.push([x, end - 8], [x, end]);
      var s = '<polyline class="spring" points="' + pts.map(function (a) { return f(a[0]) + ',' + f(a[1]); }).join(' ') + '" fill="none" stroke="' + BLUE + '" stroke-width="3" stroke-linejoin="round"/>';
      s += '<rect x="' + (x - 34) + '" y="' + end + '" width="68" height="36" rx="5" fill="' + FILL + '" stroke="' + INK + '" stroke-width="2.5"/>' + label([x, end + 18], kg);
      s += line([x + 48, top], [x + 48, end], { color: SOFT, w: 2 }) + line([x + 42, top], [x + 54, top], { color: SOFT, w: 2 }) + line([x + 42, end], [x + 54, end], { color: SOFT, w: 2 });
      return s + label([x + 58, (top + end) / 2], len + ' cm', { anchor: 'start' });
    }
    FIG['m8-lf-apply-de2'] = svg(306, '<rect x="30" y="14" width="340" height="12" fill="' + SOFT + '"/>' + spring(85, 15, '2 kg') + spring(260, 23, '6 kg'),
      'Cùng một lò xo treo hai lần: treo vật 2 kg thì dài 15 cm, treo vật 6 kg thì dài 23 cm.', 'The same spring shown twice: 15 cm long with a 2 kg load and 23 cm long with a 6 kg load.');
  })();
  (function () {
    var p = plane({ x: [-5, 5], y: [-5, 4], u: 35, xt: [-4, -3, -2, 1, 2, 3, 4], yt: [-4, -3, -2, 1, 2, 3], o: [13, 14] }), A = p.at(-2, 2), B = p.at(2, -4), s = p.s;
    s += p.seg(-1.5, -1, -3, 2.5) + dot(A, RED) + dot(B, RED) + label([A[0] + 18, A[1] - 14], 'A', { size: 22, color: RED }) + label([B[0] + 18, B[1] - 12], 'B', { size: 22, color: RED });
    FIG['m8-sl-calc-de1'] = svg(p.h, s, 'Một đường thẳng trên lưới ô vuông đi qua hai điểm A và B.', 'A line on a square grid passing through points A and B.');
  })();
  (function () {
    var p = plane({ x: [-5, 5], y: [-3, 5], u: 35, xt: [-4, [1, -8, 2], 2, 3, 4], yt: [-3, -2, 2, 3, 4] }), s = p.s;
    s += p.seg(2, 1, -1.9, 1.9, BLUE) + p.seg(0.5, 1, -4.6, 4.6, GREEN) + p.seg(-1, 1, -3.8, 3.8, RED) + dot(p.at(0, 1));
    s += label(p.at(2.45, 4.5), 'd₁', { size: 22, color: BLUE }) + label(p.at(4.1, 3.7), 'd₂', { size: 22, color: GREEN }) + label(p.at(-3.1, 4.75), 'd₃', { size: 22, color: RED });
    FIG['m8-sl-lines-de2'] = svg(p.h, s, 'Ba đường thẳng cùng đi qua điểm (0; 1): d₁ đi lên và dốc, d₂ đi lên và thoải, d₃ đi xuống.', 'Three lines through the point (0, 1): d₁ rises steeply, d₂ rises gently, d₃ falls.');
  })();
  (function () {   // Lan: S = 6 + 4t; Huy: S = 8t; 100 px mỗi giờ, 9 px mỗi km
    var X0 = 52, Y0 = 256, ux = 95, uy = 9, i, s = '';
    function at(t, k) { return [X0 + t * ux, Y0 - k * uy]; }
    for (i = 1; i <= 3; i++) s += line(at(i, 0), at(i, 24), { color: GRID, w: 1.5 }) + label([at(i, 0)[0], Y0 + 17], String(i), { weight: 500, color: SOFT });
    for (i = 6; i <= 24; i += 6) s += line(at(0, i), at(3, i), { color: GRID, w: 1.5 }) + label([X0 - 10, at(0, i)[1]], String(i), { weight: 500, color: SOFT, anchor: 'end' });
    s += label([X0 - 10, Y0 + 13], '0', { weight: 500, color: SOFT, anchor: 'end' });
    s += line([X0, Y0], [X0 + 3 * ux + 38, Y0], { w: 2 }) + tip([X0 + 3 * ux + 40, Y0]) + line([X0, Y0], [X0, 24], { w: 2 }) + tip([X0, 22], true);
    s += line(at(0, 6), at(3, 18), { color: RED, w: 4, cls: 'graph' }) + line(at(0, 0), at(3, 24), { color: BLUE, w: 4, cls: 'graph' }) + dot(at(0, 6), RED) + dot(at(0, 0), BLUE);
    s += label([at(3, 18)[0] + 24, at(3, 18)[1]], 'Lan', { color: RED }) + label([at(3, 24)[0] + 24, at(3, 24)[1]], 'Huy', { color: BLUE });
    s += label([X0 + 14, 18], 'S (km)', { italic: true, anchor: 'start' }) + label([X0 + 3 * ux + 44, Y0 - 22], 't (h)', { italic: true, anchor: 'end' });
    FIG['m8-sl-apply-de2'] = svg(286, s, 'Hai đồ thị quãng đường tính từ nhà theo thời gian: đường của Lan bắt đầu ở 6 km và thoải, đường của Huy bắt đầu ở 0 km và dốc; hai đường cắt nhau.',
      'Two distance-from-home graphs over time: Lan’s starts at 6 km and is gentle, Huy’s starts at 0 km and is steep; they cross.');
  })();

  KL.toan8AlgebraDrills = [
    { id: 'toan8-phan-thuc', title: { vi: 'Toán 8 kì 2 · Phân thức đại số', en: 'Maths 8 term 2 · Algebraic fractions' },
      goal: { vi: 'Mỗi kĩ năng 2 câu: một câu để hiểu, một câu để vận dụng.', en: 'Two questions per skill: one to understand it, one to use it.' },
      reviews: ['m8-fractions-alg', 'm8-fractions-alg-ops'],
      levels: [
        { key: 'm8-fa-cond', title: { vi: 'Điều kiện xác định của phân thức', en: 'When a fraction is defined' }, count: 2 },
        { key: 'm8-fa-equal', title: { vi: 'Hai phân thức bằng nhau, tính chất cơ bản', en: 'Equal fractions and the basic property' }, count: 2 },
        { key: 'm8-fa-apply', title: { vi: 'Rút gọn và tính giá trị phân thức', en: 'Reducing and evaluating fractions' }, count: 2 },
        { key: 'm8-fo-addsub', title: { vi: 'Quy đồng, cộng và trừ phân thức', en: 'Common denominators, adding and subtracting' }, count: 2 },
        { key: 'm8-fo-muldiv', title: { vi: 'Nhân và chia phân thức', en: 'Multiplying and dividing fractions' }, count: 2 },
        { key: 'm8-fo-apply', title: { vi: 'Dùng phân thức trong bài toán thực tế', en: 'Using algebraic fractions in real problems' }, count: 2 }],
      questions: [
    q('m8-fa-cond-de1', 'explain', 'm8-fa-cond', 'm8-fractions-alg', 'Phân thức nào tính được giá trị với mọi số x?', 'Which fraction has a value for every number x?',
      [
        o('(x + 1)/(x² − 4)', '(x + 1)/(x² − 4)', 'Con thử thay x = 2 vào mẫu x² − 4 xem mẫu bằng bao nhiêu.', 'Try x = 2 in the denominator x² − 4 and see what it becomes.'), // lỗi: tưởng x² − 4 không thể bằng 0
        o('3/(2x)', '3/(2x)', 'Mẫu là 2x. Con thử thay x = 0 xem còn chia được không.', 'The denominator is 2x. Try x = 0 and see if you can still divide.'), // lỗi: quên trường hợp x = 0
        o('5/(x² + 4)', '5/(x² + 4)', 'Vì x² ≥ 0 nên x² + 4 ≥ 4, mẫu không bao giờ bằng 0.', 'Since x² ≥ 0, x² + 4 is at least 4, so the denominator is never 0.', true),
        o('x/(x + 7)', 'x/(x + 7)', 'Số âm cũng thay được vào x. Con tìm x để x + 7 = 0.', 'x can be negative too. Find the x that makes x + 7 = 0.')], // lỗi: chỉ thử số dương
      'Phân thức xác định khi mẫu khác 0. Mẫu x² + 4 luôn từ 4 trở lên nên không cần loại số nào.',
      'A fraction is defined when its denominator is not 0. x² + 4 is always at least 4, so no number is ruled out.'),
    q('m8-fa-cond-de2', 'find-error', 'm8-fa-cond', 'm8-fractions-alg', 'Tìm điều kiện xác định của (x − 4)/(x² − 5x), Khoa viết: x ≠ 4, x ≠ 0 và x ≠ 5. Nhận xét nào đúng?', 'To find when (x − 4)/(x² − 5x) is defined, Khoa writes: x ≠ 4, x ≠ 0 and x ≠ 5. Which comment is right?',
      [
        o('Khoa ghi thừa x ≠ 4', 'Khoa should not list x ≠ 4', 'x = 4 chỉ làm tử bằng 0. Mẫu lúc đó là 16 − 20 = −4 nên phân thức vẫn có giá trị.', 'x = 4 only makes the numerator 0. The denominator is 16 − 20 = −4, so the fraction still has a value.', true),
        o('Khoa ghi thừa x ≠ 0', 'Khoa should not list x ≠ 0', 'Con thay x = 0 vào mẫu x² − 5x rồi xem có chia được không.', 'Put x = 0 into the denominator x² − 5x and see if you can divide.'), // lỗi: quên nhân tử x khi x² − 5x = x(x − 5)
        o('Phải đổi x ≠ 5 thành x ≠ −5', 'x ≠ 5 should be x ≠ −5', 'Con thử x = −5: mẫu là 25 + 25 = 50. Số cần loại phải làm mẫu bằng 0.', 'Try x = −5: the denominator is 25 + 25 = 50. A number is ruled out only if it makes the denominator 0.'), // lỗi: nhầm dấu khi giải x − 5 = 0
        o('Khoa viết đúng cả ba số', 'Khoa is right about all three', 'Điều kiện xác định chỉ xét mẫu. Con xem lại từng số có làm mẫu bằng 0 không.', 'Only the denominator matters here. Check whether each number really makes it 0.')], // lỗi: loại cả số làm tử bằng 0
      'Mẫu x² − 5x = x(x − 5) khác 0 khi x ≠ 0 và x ≠ 5. Tử bằng 0 thì phân thức bằng 0, vẫn xác định.',
      'x² − 5x = x(x − 5) is not 0 when x ≠ 0 and x ≠ 5. A zero numerator just makes the fraction equal 0, which is still defined.'),
    q('m8-fa-equal-de1', 'compute', 'm8-fa-equal', 'm8-fractions-alg', 'Với x ≠ 0 và x ≠ 2, tử thức nào thay được dấu ? trong 3/(x − 2) = ?/(x² − 2x)?', 'For x ≠ 0 and x ≠ 2, which numerator replaces ? in 3/(x − 2) = ?/(x² − 2x)?',
      [
        o('3', '3', 'Mẫu đã đổi từ x − 2 thành x² − 2x thì tử cũng phải đổi theo. Con tìm xem mẫu được nhân với gì.', 'The denominator changed from x − 2 to x² − 2x, so the numerator must change too. Find what the denominator was multiplied by.'), // lỗi: chỉ nhân mẫu
        o('x + 3', 'x + 3', 'Tính chất cơ bản dùng phép nhân, không dùng phép cộng. Con viết x² − 2x thành tích trước.', 'The basic property uses multiplying, not adding. First write x² − 2x as a product.'), // lỗi: cộng x thay vì nhân
        o('3x − 6', '3x − 6', 'Đây là 3 nhân với x − 2. Con xem lại, mẫu cũ x − 2 còn thiếu nhân tử nào để thành x² − 2x.', 'This is 3 times x − 2. Check which factor x − 2 still needs to become x² − 2x.'), // lỗi: nhân tử với chính mẫu cũ
        o('3x', '3x', 'x² − 2x = x(x − 2): mẫu được nhân với x nên tử cũng nhân với x.', 'x² − 2x = x(x − 2): the denominator is multiplied by x, so the numerator is too.', true)],
      'Nhân cả tử và mẫu với x: 3/(x − 2) = 3x/(x(x − 2)) = 3x/(x² − 2x).',
      'Multiply top and bottom by x: 3/(x − 2) = 3x/(x(x − 2)) = 3x/(x² − 2x).'),
    q('m8-fa-equal-de2', 'explain', 'm8-fa-equal', 'm8-fractions-alg', 'Tú viết (5 − x)/(2 − x) = (x − 5)/(x − 2), với x ≠ 2. Minh bảo Tú viết sai. Ai đúng?', 'Tu writes (5 − x)/(2 − x) = (x − 5)/(x − 2) for x ≠ 2. Minh says that is wrong. Who is right?',
      [
        o('Minh đúng, vì phân thức mới là phân thức đối', 'Minh, because the new fraction is the opposite one', 'Phân thức đối chỉ có khi đổi dấu một mình tử hoặc một mình mẫu. Con thử thay x = 0 vào hai vế.', 'You get the opposite only when just the top or just the bottom changes sign. Try x = 0 on both sides.'), // lỗi: tưởng đổi dấu hai lần vẫn ra phân thức đối
        o('Tú đúng, vì cả tử và mẫu cùng nhân với −1', 'Tu, because top and bottom are both multiplied by −1', '−(5 − x) = x − 5 và −(2 − x) = x − 2, đây là quy tắc đổi dấu.', '−(5 − x) = x − 5 and −(2 − x) = x − 2. This is the sign-change rule.', true),
        o('Minh đúng, vì chỉ được đổi dấu ở mẫu thức', 'Minh, because only the denominator may change sign', 'Nếu chỉ đổi dấu mẫu thì giá trị thay đổi. Con thử với phân số 3/4 và 3/(−4).', 'Changing only the bottom changes the value. Compare 3/4 with 3/(−4).'), // lỗi: hiểu sai quy tắc đổi dấu
        o('Tú đúng, nhưng chỉ khi x lớn hơn 5', 'Tu, but only when x is greater than 5', 'Con thử x = 0 hoặc x = 3 ở cả hai vế. Quy tắc đổi dấu có cần x lớn hơn 5 không?', 'Try x = 0 or x = 3 on both sides. Does the sign-change rule need x to be above 5?')], // lỗi: tưởng x − 5 phải dương mới viết được
      'Đổi dấu cả tử và mẫu thì được một phân thức bằng phân thức đã cho. Thử x = 0: 5/2 = (−5)/(−2).',
      'Changing the sign of both top and bottom gives an equal fraction. Check x = 0: 5/2 = (−5)/(−2).'),
    q('m8-fa-apply-de1', 'compute', 'm8-fa-apply', 'm8-fractions-alg', 'Rút gọn (x² − 4x + 4)/(3x − 6), với x ≠ 2.', 'Reduce (x² − 4x + 4)/(3x − 6), where x ≠ 2.',
      [
        o('(x + 2)/3', '(x + 2)/3', 'Tử có hạng tử −4x nên không phải hiệu hai bình phương. Con xem lại hằng đẳng thức nào khớp.', 'The numerator has a −4x term, so it is not a difference of squares. Look for the identity that fits.'), // lỗi: nhầm x² − 4x + 4 với x² − 4
        o('(x − 2)/3', '(x − 2)/3', 'Tử là (x − 2)², mẫu là 3(x − 2), chia cả hai cho x − 2.', 'The top is (x − 2)², the bottom is 3(x − 2); divide both by x − 2.', true),
        o('(x − 2)/(3x − 6)', '(x − 2)/(3x − 6)', 'Ở đây tử đã được chia cho x − 2 còn mẫu thì chưa. Con chia cả hai cho cùng nhân tử chung.', 'Here the top was divided by x − 2 but the bottom was not. Divide both by the common factor.'), // lỗi: chỉ chia tử
        o('3(x − 2)', '3(x − 2)', 'Con viết mẫu thành 3(x − 2) rồi xem số 3 đang ở tử hay ở mẫu.', 'Write the bottom as 3(x − 2), then check whether the 3 sits on top or below.')], // lỗi: đưa số 3 từ mẫu lên tử
      '(x² − 4x + 4)/(3x − 6) = (x − 2)²/(3(x − 2)) = (x − 2)/3.',
      '(x² − 4x + 4)/(3x − 6) = (x − 2)²/(3(x − 2)) = (x − 2)/3.'),
    q('m8-fa-apply-de2', 'real-world', 'm8-fa-apply', 'm8-fractions-alg', 'Giả sử tấm bạt hình chữ nhật có diện tích 2x² + 14x (m²) và chiều rộng 2x (m), x > 0. Khi x = 2,5 thì chiều dài là bao nhiêu mét?', 'Suppose a rectangular tarp has area 2x² + 14x (m²) and width 2x (m), with x > 0. How many metres long is it when x = 2.5?',
      [
        o('9,5 m', '9.5 m', 'Chiều dài là (2x² + 14x)/(2x) = x + 7, thay x = 2,5 được 9,5.', 'The length is (2x² + 14x)/(2x) = x + 7, which is 9.5 at x = 2.5.', true),
        o('16,5 m', '16.5 m', 'Số này bằng x + 14. Khi chia cho 2x, con nhớ chia cả hạng tử 14x cho 2x.', 'This equals x + 14. When dividing by 2x, remember to divide the 14x term as well.'), // lỗi: chỉ chia hạng tử đầu cho 2
        o('17,5 m', '17.5 m', 'Số này bằng 7 · 2,5. Con chia từng hạng tử cho 2x rồi xem giữa hai kết quả là dấu gì.', 'This equals 7 · 2.5. Divide each term by 2x, then check the sign between the two results.'), // lỗi: nhân x với 7 thay vì cộng
        o('42,5 m', '42.5 m', 'Số này là diện tích trừ chiều rộng. Từ diện tích tìm chiều dài thì con cần phép tính nào?', 'This is the area minus the width. Which operation takes you from area to length?')], // lỗi: lấy diện tích trừ chiều rộng
      'Chiều dài = (2x² + 14x)/(2x) = 2x(x + 7)/(2x) = x + 7. Với x = 2,5: 2,5 + 7 = 9,5 (m).',
      'Length = (2x² + 14x)/(2x) = 2x(x + 7)/(2x) = x + 7. At x = 2.5: 2.5 + 7 = 9.5 (m).', FIG['m8-fa-apply-de2']),
    q('m8-fo-addsub-de1', 'compute', 'm8-fo-addsub', 'm8-fractions-alg-ops', 'Tính 4/(x − 1) − 4/(x + 1), với x ≠ 1 và x ≠ −1.', 'Work out 4/(x − 1) − 4/(x + 1), where x ≠ 1 and x ≠ −1.',
      [
        o('0', '0', 'Hai tử bằng nhau nhưng hai mẫu khác nhau, nên chưa trừ tử được. Con quy đồng trước.', 'The tops match but the bottoms do not, so you cannot subtract yet. Find a common denominator first.'), // lỗi: trừ tử với tử khi chưa quy đồng
        o('8x/(x² − 1)', '8x/(x² − 1)', 'Tử này là 4(x + 1) + 4(x − 1). Con xem lại dấu ở giữa hai phân thức.', 'This top is 4(x + 1) + 4(x − 1). Check the sign between the two fractions.'), // lỗi: cộng thay vì trừ
        o('−8/(x² − 1)', '−8/(x² − 1)', 'Con xem lại nhân tử phụ: mẫu x − 1 cần nhân thêm gì để thành (x − 1)(x + 1)?', 'Check the extra factors: what must x − 1 be multiplied by to become (x − 1)(x + 1)?'), // lỗi: đổi chỗ hai nhân tử phụ
        o('8/(x² − 1)', '8/(x² − 1)', 'Tử chung là 4(x + 1) − 4(x − 1) = 4x + 4 − 4x + 4 = 8.', 'The combined top is 4(x + 1) − 4(x − 1) = 4x + 4 − 4x + 4 = 8.', true)],
      'Mẫu thức chung là (x − 1)(x + 1) = x² − 1. Hiệu bằng [4(x + 1) − 4(x − 1)]/(x² − 1) = 8/(x² − 1).',
      'The common denominator is (x − 1)(x + 1) = x² − 1. The difference is [4(x + 1) − 4(x − 1)]/(x² − 1) = 8/(x² − 1).'),
    q('m8-fo-addsub-de2', 'find-error', 'm8-fo-addsub', 'm8-fractions-alg-ops', 'Với x ≠ 0, Phúc viết 5/(2x) + 3/x² = 5x/(2x²) + 3/(2x²) = (5x + 3)/(2x²). Phúc sai ở đâu?', 'For x ≠ 0, Phuc writes 5/(2x) + 3/x² = 5x/(2x²) + 3/(2x²) = (5x + 3)/(2x²). Where is the mistake?',
      [
        o('Mẫu chung phải là 2x³', 'The common denominator must be 2x³', 'Con thử chia 2x² cho 2x và cho x². Nếu đều chia hết thì 2x² đã dùng làm mẫu chung được.', 'Try dividing 2x² by 2x and by x². If both go in exactly, 2x² already works.'), // lỗi: tưởng mẫu chung luôn là tích hai mẫu
        o('Phải nhân 5 với 2x, không phải với x', '5 must be multiplied by 2x, not by x', 'Con lấy 2x² chia cho mẫu 2x để tìm nhân tử phụ của phân thức thứ nhất.', 'Divide 2x² by the denominator 2x to find the extra factor for the first fraction.'), // lỗi: nhầm nhân tử phụ với chính mẫu
        o('Quên nhân tử 3 với nhân tử phụ là 2', 'The top 3 was not multiplied by its extra factor 2', 'Mẫu x² nhân 2 thành 2x² thì tử 3 cũng phải nhân 2 thành 6.', 'x² was multiplied by 2 to get 2x², so the top 3 must become 6.', true),
        o('Không được cộng hai tử 5x và 3', 'The tops 5x and 3 cannot be added', 'Khi hai mẫu giống nhau thì được cộng hai tử. Con kiểm tra bước quy đồng ngay trước đó.', 'With equal denominators, adding the tops is allowed. Check the step just before it.')], // lỗi: tưởng 5x và 3 không đồng dạng thì không viết tổng được
      '3/x² = 6/(2x²), nên tổng đúng là (5x + 6)/(2x²). Nhân mẫu với số nào thì nhân tử với số đó.',
      '3/x² = 6/(2x²), so the correct sum is (5x + 6)/(2x²). Whatever multiplies the bottom must multiply the top.'),
    q('m8-fo-muldiv-de1', 'compute', 'm8-fo-muldiv', 'm8-fractions-alg-ops', 'Rút gọn tích (x² − 25)/(4x) · 8/(x + 5), với x ≠ 0 và x ≠ −5.', 'Simplify the product (x² − 25)/(4x) · 8/(x + 5), where x ≠ 0 and x ≠ −5.',
      [
        o('2(x − 5)/x', '2(x − 5)/x', 'x² − 25 = (x − 5)(x + 5), bớt nhân tử x + 5 và 8 : 4 = 2.', 'x² − 25 = (x − 5)(x + 5); x + 5 divides out and 8 ÷ 4 = 2.', true),
        o('(x − 5)/(2x)', '(x − 5)/(2x)', 'Phần chữ đã gọn đúng. Con xem lại số 8 ở tử và số 4 ở mẫu rút gọn thành gì.', 'The letters are reduced correctly. Check what the 8 on top and the 4 below reduce to.'), // lỗi: rút gọn 8/4 thành 1/2
        o('2(x + 5)/x', '2(x + 5)/x', 'Con phân tích x² − 25 thành hai nhân tử, rồi xem nhân tử nào có ở cả tử và mẫu.', 'Factor x² − 25 into two factors, then see which one is on both top and bottom.'), // lỗi: bỏ nhầm nhân tử x − 5
        o('2(x − 5)', '2(x − 5)', 'Mẫu 4x còn nhân tử x. Tử không có nhân tử x thì con không bỏ được nó.', 'The 4x below still has a factor x. The top has no factor x, so it cannot be dropped.')], // lỗi: bỏ mất x ở mẫu
      '(x − 5)(x + 5) · 8/(4x(x + 5)) = 2(x − 5)/x.', '(x − 5)(x + 5) · 8/(4x(x + 5)) = 2(x − 5)/x.'),
    q('m8-fo-muldiv-de2', 'what-if', 'm8-fo-muldiv', 'm8-fractions-alg-ops', 'Vết mực che mất phân thức A trong phép chia (x + 4)/x : A = (x + 4)/(x − 3), với x ≠ 0, x ≠ 3, x ≠ −4. A là phân thức nào?', 'An ink blot hides the fraction A in (x + 4)/x ÷ A = (x + 4)/(x − 3), where x ≠ 0, x ≠ 3, x ≠ −4. What is A?',
      [
        o('x/(x − 3)', 'x/(x − 3)', 'Con thử lại: lấy A nhân với thương xem có ra (x + 4)/x không. Chú ý phân thức nào phải đảo.', 'Check it: does A times the quotient give (x + 4)/x? Watch which fraction gets flipped.'), // lỗi: lấy thương chia cho số bị chia
        o('x − 3', 'x − 3', 'Con thử lại: (x − 3) nhân với thương ra x + 4, còn thiếu mẫu so với phân thức ban đầu.', 'Check it: (x − 3) times the quotient gives x + 4, so the original denominator is missing.'), // lỗi: bỏ mất mẫu x
        o('(x − 3)/x', '(x − 3)/x', 'A = (x + 4)/x : (x + 4)/(x − 3) = (x + 4)/x · (x − 3)/(x + 4).', 'A = (x + 4)/x ÷ (x + 4)/(x − 3) = (x + 4)/x · (x − 3)/(x + 4).', true),
        o('(x + 4)²/(x(x − 3))', '(x + 4)²/(x(x − 3))', 'Đây là tích của số bị chia và thương. Muốn tìm số chia thì con làm phép tính nào?', 'This is the dividend times the quotient. Which operation gives the divisor?')], // lỗi: nhân thay vì chia
      'Số chia bằng số bị chia chia cho thương: A = (x + 4)/x · (x − 3)/(x + 4) = (x − 3)/x.',
      'The divisor equals the dividend divided by the quotient: A = (x + 4)/x · (x − 3)/(x + 4) = (x − 3)/x.'),
    q('m8-fo-apply-de1', 'real-world', 'm8-fo-apply', 'm8-fractions-alg-ops', 'Giả sử An đi bộ 3 km với vận tốc x km/h (x > 0), rồi đạp xe 12 km với vận tốc gấp 3 lần lúc đi bộ. Tổng thời gian (giờ) rút gọn là biểu thức nào?', 'Suppose An walks 3 km at x km/h (x > 0), then cycles 12 km three times as fast. What is the total time in hours, simplified?',
      [
        o('15/(4x)', '15/(4x)', 'Đây là tổng quãng đường chia tổng hai vận tốc. Con tính riêng thời gian mỗi chặng rồi cộng.', 'This is total distance over the sum of the speeds. Find the time for each part, then add.'), // lỗi: cộng quãng đường và cộng vận tốc
        o('7/x', '7/x', 'Đi bộ 3/x giờ, đạp xe 12/(3x) = 4/x giờ, cộng lại được 7/x.', 'Walking takes 3/x h, cycling 12/(3x) = 4/x h, which add to 7/x.', true),
        o('5/x', '5/x', 'Kết quả này coi cả 15 km đều đi với vận tốc 3x. Con xem lại vận tốc trên 3 km đầu.', 'This treats all 15 km as done at 3x. Check the speed for the first 3 km.'), // lỗi: dùng vận tốc 3x cho cả quãng đường
        o('39/x', '39/x', 'Đi nhanh gấp 3 thì thời gian ít đi. Con xem lại số 3 nằm ở tử hay ở mẫu của 12/(3x).', 'Going 3 times as fast takes less time. Check whether the 3 belongs on top or below.')], // lỗi: nhân 12/x với 3 thay vì chia
      '3/x + 12/(3x) = 3/x + 4/x = 7/x (giờ).', '3/x + 12/(3x) = 3/x + 4/x = 7/x (hours).'),
    q('m8-fo-apply-de2', 'real-world', 'm8-fo-apply', 'm8-fractions-alg-ops', 'Giả sử vòi I chảy một mình đầy bể trong x giờ, vòi II trong x + 3 giờ (x > 0). Mở cả hai vòi thì sau bao nhiêu giờ đầy bể?', 'Suppose tap I alone fills a tank in x hours and tap II alone in x + 3 hours (x > 0). With both open, how many hours does it take?',
      [
        o('(2x + 3)/2', '(2x + 3)/2', 'Đây là trung bình cộng hai thời gian, lâu hơn cả vòi I chảy một mình. Con tính phần bể chảy được mỗi giờ.', 'This is the average of the two times, longer than tap I alone. Work out the part of the tank filled each hour.'), // lỗi: lấy trung bình cộng
        o('2x + 3', '2x + 3', 'Hai vòi cùng chảy phải nhanh hơn một vòi, nên không cộng hai thời gian được.', 'Two taps together must be faster than one, so the times cannot be added.'), // lỗi: cộng hai thời gian
        o('(2x + 3)/(x(x + 3))', '(2x + 3)/(x(x + 3))', 'Đây là phần bể hai vòi chảy được trong 1 giờ. Con làm thêm một bước để ra số giờ đầy 1 bể.', 'This is the part of the tank filled in 1 hour. One more step gives the hours for a full tank.'), // lỗi: dừng ở phần bể mỗi giờ
        o('x(x + 3)/(2x + 3)', 'x(x + 3)/(2x + 3)', 'Mỗi giờ chảy 1/x + 1/(x + 3) = (2x + 3)/(x(x + 3)) bể, rồi lấy 1 chia cho số đó.', 'Each hour fills 1/x + 1/(x + 3) = (2x + 3)/(x(x + 3)) of the tank; divide 1 by that.', true)],
      'Mỗi giờ hai vòi chảy được (2x + 3)/(x(x + 3)) bể nên cần x(x + 3)/(2x + 3) giờ. Thử x = 3: 18/9 = 2 giờ, ít hơn 3 giờ, hợp lí.',
      'Together they fill (2x + 3)/(x(x + 3)) of the tank per hour, so they need x(x + 3)/(2x + 3) hours. Check x = 3: 18/9 = 2 hours, less than 3, which makes sense.')
      ] },

    { id: 'toan8-phuong-trinh', title: { vi: 'Toán 8 kì 2 · Phương trình bậc nhất và bài toán có lời văn', en: 'Maths 8 term 2 · Linear equations and word problems' },
      goal: { vi: 'Mỗi kĩ năng 2 câu: một câu để hiểu, một câu để vận dụng.', en: 'Two questions per skill: one to understand it, one to use it.' },
      reviews: ['m8-linear-eq', 'm8-word-problems'],
      levels: [
        { key: 'm8-le-form', title: { vi: 'Nhận biết phương trình bậc nhất và nghiệm', en: 'Recognising linear equations and their roots' }, count: 2 },
        { key: 'm8-le-solve', title: { vi: 'Bỏ ngoặc, khử mẫu, chuyển vế', en: 'Brackets, denominators and moving terms' }, count: 2 },
        { key: 'm8-le-apply', title: { vi: 'Dùng phương trình trong đời sống', en: 'Using equations in daily life' }, count: 2 },
        { key: 'm8-wp-setup', title: { vi: 'Chọn ẩn và biểu diễn các đại lượng', en: 'Choosing the unknown and writing quantities' }, count: 2 },
        { key: 'm8-wp-solve', title: { vi: 'Lập và giải phương trình', en: 'Setting up and solving the equation' }, count: 2 },
        { key: 'm8-wp-check', title: { vi: 'Đối chiếu điều kiện và trả lời', en: 'Checking conditions and answering' }, count: 2 }],
      questions: [
    q('m8-le-form-de1', 'explain', 'm8-le-form', 'm8-linear-eq', 'Con thay x = −4 vào hai vế. Phương trình nào nhận x = −4 làm nghiệm?', 'Put x = −4 into both sides. Which equation has x = −4 as a root?',
      [
        o('2x − 8 = 0', '2x − 8 = 0', 'Thay x = −4 thì vế trái là −8 − 8 = −16, chưa bằng 0. Con chú ý dấu của 2x.', 'At x = −4 the left side is −8 − 8 = −16, not 0. Watch the sign of 2x.'), // lỗi: nhầm nghiệm 4 với −4
        o('3x + 5 = x − 3', '3x + 5 = x − 3', 'Vế trái −12 + 5 = −7, vế phải −4 − 3 = −7, hai vế bằng nhau.', 'Left: −12 + 5 = −7. Right: −4 − 3 = −7. Both sides match.', true),
        o('1 − x = −3', '1 − x = −3', 'Trừ đi số âm là cộng: con tính lại 1 − (−4) rồi so với −3.', 'Subtracting a negative means adding: work out 1 − (−4) again and compare with −3.'), // lỗi: tính 1 − (−4) = −3
        o('4x + 4 = 0', '4x + 4 = 0', 'Con tính 4 · (−4) trước, rồi mới cộng 4. Tổng có bằng 0 không?', 'Work out 4 · (−4) first, then add 4. Is the total 0?')], // lỗi: lấy −4 + 4 mà quên hệ số 4
      'x = −4 là nghiệm khi hai vế có cùng giá trị. Với 3x + 5 = x − 3, cả hai vế đều bằng −7.',
      'x = −4 is a root when both sides have the same value. For 3x + 5 = x − 3, both sides are −7.'),
    q('m8-le-form-de2', 'find-error', 'm8-le-form', 'm8-linear-eq', 'Bảo nói: “x(x + 2) = x² − 6 có x² nên không đưa về phương trình bậc nhất được.” Nhận xét nào đúng?', 'Bao says: “x(x + 2) = x² − 6 has x², so it cannot become a linear equation.” Which comment is right?',
      [
        o('Bảo sai, thu gọn được 2x + 6 = 0', 'Bao is wrong: it simplifies to 2x + 6 = 0', 'x² + 2x = x² − 6, hai hạng tử x² triệt tiêu, còn 2x + 6 = 0.', 'x² + 2x = x² − 6; the x² terms cancel, leaving 2x + 6 = 0.', true),
        o('Bảo sai, thu gọn được 2x − 6 = 0', 'Bao is wrong: it simplifies to 2x − 6 = 0', 'x² đã triệt tiêu đúng. Con xem lại dấu khi chuyển −6 sang vế trái.', 'The x² terms do cancel. Check the sign when −6 moves to the left side.'), // lỗi: chuyển vế không đổi dấu
        o('Bảo đúng, cứ có x² là bậc hai', 'Bao is right: any x² means degree two', 'Con phải thu gọn trước đã. Hai vế có hạng tử nào giống nhau không?', 'Simplify before deciding. Do the two sides share a term?'), // lỗi: kết luận khi chưa thu gọn
        o('Bảo đúng, vì cả hai vế đều có x', 'Bao is right: x is on both sides', 'Hạng tử chứa x chuyển vế được. Con thử đưa tất cả về vế trái.', 'Terms with x can be moved. Try bringing everything to the left.')], // lỗi: tưởng x chỉ được ở một vế
      'Bỏ ngoặc rồi thu gọn: x² + 2x − x² + 6 = 0, tức là 2x + 6 = 0, có dạng ax + b = 0 với a = 2 ≠ 0.',
      'Expand and simplify: x² + 2x − x² + 6 = 0, that is 2x + 6 = 0, of the form ax + b = 0 with a = 2 ≠ 0.'),
    q('m8-le-solve-de1', 'compute', 'm8-le-solve', 'm8-linear-eq', 'Giải phương trình 4(x − 2) = x + 7.', 'Solve 4(x − 2) = x + 7.',
      [
        o('x = 3', 'x = 3', 'Con thử lại: vế trái là 4, vế phải là 10. Khi bỏ ngoặc, số 4 nhân với cả hai hạng tử.', 'Check it: the left side is 4, the right is 10. The 4 multiplies both terms in the bracket.'), // lỗi: 4(x − 2) thành 4x − 2
        o('x = 12', 'x = 12', 'Con thử lại: vế trái là 40, vế phải là 19. Từ 3x = 15, con cần chia chứ không trừ.', 'Check it: the left side is 40, the right is 19. From 3x = 15 you need to divide, not subtract.'), // lỗi: 15 − 3
        o('x = −1/3', 'x = −1/3', 'Con thử lại sẽ thấy hai vế lệch nhau. Khi chuyển −8 sang vế phải, con nhớ đổi dấu.', 'A check shows the sides differ. When −8 moves to the right, its sign must change.'), // lỗi: chuyển −8 không đổi dấu
        o('x = 5', 'x = 5', '4x − 8 = x + 7 nên 3x = 15. Thử lại: 4 · 3 = 12 và 5 + 7 = 12.', '4x − 8 = x + 7, so 3x = 15. Check: 4 · 3 = 12 and 5 + 7 = 12.', true)],
      '4x − 8 = x + 7; 4x − x = 7 + 8; 3x = 15; x = 5.', '4x − 8 = x + 7; 4x − x = 7 + 8; 3x = 15; x = 5.'),
    q('m8-le-solve-de2', 'find-error', 'm8-le-solve', 'm8-linear-eq', 'Sơn giải (2x − 1)/3 − (x − 5)/6 = 3: (1) 2(2x − 1) − (x − 5) = 18; (2) 4x − 2 − x − 5 = 18; (3) 3x = 25; (4) x = 25/3. Dòng nào sai đầu tiên?', 'Son solves (2x − 1)/3 − (x − 5)/6 = 3: (1) 2(2x − 1) − (x − 5) = 18; (2) 4x − 2 − x − 5 = 18; (3) 3x = 25; (4) x = 25/3. Which line is the first wrong one?',
      [
        o('Dòng (1)', 'Line (1)', 'Nhân cả hai vế với 6 thì vế phải là 3 · 6 = 18, dòng này đúng. Con xem tiếp các dòng sau.', 'Multiplying both sides by 6 turns the right side into 3 · 6 = 18, so this line is fine. Read on.'), // lỗi: tưởng vế phải phải giữ nguyên số 3
        o('Dòng (2)', 'Line (2)', '−(x − 5) = −x + 5, Sơn quên đổi dấu số 5 khi bỏ ngoặc.', '−(x − 5) = −x + 5; Son forgot to change the sign of the 5.', true),
        o('Dòng (3)', 'Line (3)', 'Dòng này suy ra đúng từ dòng ngay trên nó. Con lùi lại kiểm tra bước bỏ ngoặc.', 'This follows correctly from the line above it. Go back and check the brackets.'), // lỗi: thấy số 25 lạ nên cho là sai ở đây
        o('Dòng (4)', 'Line (4)', 'Từ 3x = 25 chia cả hai vế cho 3 là đúng. Nghiệm không nguyên chưa phải là sai.', 'Dividing 3x = 25 by 3 is right. A root that is not a whole number is not a mistake by itself.')], // lỗi: nghĩ nghiệm phải là số nguyên
      'Dòng (2) đúng phải là 4x − 2 − x + 5 = 18, nên 3x = 15 và x = 5. Thử lại: 9/3 − 0/6 = 3.',
      'Line (2) should be 4x − 2 − x + 5 = 18, so 3x = 15 and x = 5. Check: 9/3 − 0/6 = 3.'),
    q('m8-le-apply-de1', 'real-world', 'm8-le-apply', 'm8-linear-eq', 'Giả sử thùng có 45 lít nước, mỗi phút chảy ra 2,5 lít. Sau bao nhiêu phút thì trong thùng còn 10 lít?', 'Suppose a barrel holds 45 litres and loses 2.5 litres a minute. After how many minutes are 10 litres left?',
      [
        o('18 phút', '18 minutes', '18 phút là lúc thùng cạn hết. Đề hỏi lúc trong thùng vẫn còn 10 lít.', 'After 18 minutes the barrel is empty. The question asks when 10 litres are still there.'), // lỗi: lấy 45 : 2,5
        o('22 phút', '22 minutes', 'Kết quả này có được khi cộng 45 với 10. Con tính xem thực ra đã chảy ra bao nhiêu lít.', 'You get this by adding 45 and 10. Work out how many litres actually ran out.'), // lỗi: (45 + 10) : 2,5
        o('14 phút', '14 minutes', '45 − 2,5x = 10 nên 2,5x = 35, x = 14.', '45 − 2.5x = 10, so 2.5x = 35 and x = 14.', true),
        o('4 phút', '4 minutes', '4 phút là thời gian để chảy ra 10 lít. Số 10 trong đề là lượng nước còn lại.', '4 minutes is how long 10 litres take to run out. In the question, 10 is what is left.')], // lỗi: lấy 10 : 2,5
      'Gọi x (phút) là thời gian nước chảy: 45 − 2,5x = 10, 2,5x = 35, x = 14.',
      'Let x minutes be the time: 45 − 2.5x = 10, 2.5x = 35, x = 14.'),
    q('m8-le-apply-de2', 'real-world', 'm8-le-apply', 'm8-linear-eq', 'Giả sử tiệm A lấy 36 nghìn đồng tiền thiết kế và 3 nghìn đồng mỗi tờ in; tiệm B chỉ lấy 4,5 nghìn đồng mỗi tờ. In bao nhiêu tờ thì hai tiệm lấy tiền như nhau?', 'Suppose shop A charges a 36,000 dong design fee plus 3,000 dong per print, and shop B just 4,500 dong per print. For how many prints do they cost the same?',
      [
        o('12 tờ', '12 prints', 'Con thử lại với 12 tờ: tiệm A lấy 36 + 36 = 72, tiệm B lấy 54 (nghìn đồng), chưa bằng nhau.', 'Check 12 prints: A charges 36 + 36 = 72 and B charges 54 (thousand dong), not equal.'), // lỗi: 36 : 3
        o('8 tờ', '8 prints', 'Ở đây tiền in của tiệm B mới bằng tiền thiết kế của A. Con cộng thêm tiền in từng tờ ở tiệm A.', 'Here B’s cost only matches A’s design fee. Add A’s charge for each print too.'), // lỗi: 36 : 4,5
        o('54 tờ', '54 prints', 'Mỗi tờ tiệm A rẻ hơn 1,5 nghìn. Con cần bao nhiêu lần 1,5 nghìn để bù 36 nghìn?', 'A saves 1.5 thousand per print. How many lots of 1.5 thousand make up 36 thousand?'), // lỗi: 36 · 1,5
        o('24 tờ', '24 prints', '36 + 3x = 4,5x nên 1,5x = 36, x = 24. Mỗi tiệm đều lấy 108 nghìn đồng.', '36 + 3x = 4.5x, so 1.5x = 36 and x = 24. Both charge 108 thousand dong.', true)],
      'Gọi x là số tờ: 36 + 3x = 4,5x, suy ra 1,5x = 36, x = 24. Thử lại: 36 + 72 = 108 và 4,5 · 24 = 108.',
      'Let x be the number of prints: 36 + 3x = 4.5x, so 1.5x = 36 and x = 24. Check: 36 + 72 = 108 and 4.5 · 24 = 108.'),
    q('m8-wp-setup-de1', 'explain', 'm8-wp-setup', 'm8-word-problems', 'Mẹ hơn con 26 tuổi. Gọi x là tuổi con hiện nay (x > 5). Tuổi mẹ cách đây 5 năm là biểu thức nào?', 'A mother is 26 years older than her child. Let x be the child’s age now (x > 5). Which expression is the mother’s age 5 years ago?',
      [
        o('x + 21', 'x + 21', 'Tuổi mẹ hiện nay là x + 26, cách đây 5 năm là x + 26 − 5.', 'The mother is x + 26 now, and 5 years ago she was x + 26 − 5.', true),
        o('x + 31', 'x + 31', 'Đây là tuổi mẹ sau 5 năm nữa. Con xem lại đề hỏi trước đây hay sau này.', 'This is her age 5 years from now. Check whether the question looks back or ahead.'), // lỗi: cộng 5 thay vì trừ
        o('x + 26', 'x + 26', 'Đây là tuổi mẹ hiện nay. Con còn phải lùi về 5 năm trước.', 'This is her age now. You still need to go back 5 years.'), // lỗi: quên lùi 5 năm
        o('x − 31', 'x − 31', 'Biểu thức này nhỏ hơn tuổi con. Con xem lại mẹ hơn hay kém con 26 tuổi.', 'This is less than the child’s age. Check whether the mother is older or younger by 26.')], // lỗi: hiểu “hơn” thành phép trừ
      'Hiện nay mẹ x + 26 tuổi. Lùi 5 năm: x + 26 − 5 = x + 21.',
      'The mother is x + 26 now. Going back 5 years: x + 26 − 5 = x + 21.'),
    q('m8-wp-setup-de2', 'what-if', 'm8-wp-setup', 'm8-word-problems', 'Bác Tư lái xe từ nhà ra chợ với vận tốc 30 km/h rồi về đường cũ với vận tốc 40 km/h. Cần biết thêm điều gì thì tính được quãng đường?', 'Mr Tu drives from home to the market at 30 km/h and back the same way at 40 km/h. What else must we know to find the distance?',
      [
        o('Giờ bác Tư bắt đầu đi', 'The time Mr Tu sets off', 'Biết giờ đi mà không biết giờ đến thì chưa biết xe chạy bao lâu. Con nghĩ xem quãng đường tính từ gì.', 'Knowing the start but not the arrival does not tell you how long he drives. What do you need for a distance?'), // lỗi: nhầm giờ xuất phát với thời gian đi
        o('Vận tốc trung bình cả đi lẫn về', 'His average speed for the whole trip', 'Con thử với quãng đường 12 km và 24 km: vận tốc trung bình có khác nhau không?', 'Try distances of 12 km and 24 km: does the average speed change?'), // lỗi: không thấy vận tốc trung bình đã suy ra được từ 30 và 40
        o('Tổng thời gian đi và về', 'The total time there and back', 'Gọi quãng đường là x km thì x/30 + x/40 bằng tổng thời gian, giải được x.', 'With distance x km, x/30 + x/40 equals the total time, and that gives x.', true),
        o('Không cần gì, giải 30x = 40x là được', 'Nothing: just solve 30x = 40x', '30x = 40x coi thời gian đi bằng thời gian về. Hai vận tốc khác nhau thì thời gian có bằng nhau không?', '30x = 40x treats both times as equal. Can they be equal when the speeds differ?')], // lỗi: dùng chung x cho hai thời gian khác nhau
      'Gọi quãng đường là x km (x > 0). Có tổng thời gian T thì lập được x/30 + x/40 = T.',
      'Let the distance be x km (x > 0). With the total time T we can write x/30 + x/40 = T.'),
    q('m8-wp-solve-de1', 'explain', 'm8-wp-solve', 'm8-word-problems', 'Sân chơi hình chữ nhật có chu vi 56 m, chiều dài hơn chiều rộng 8 m. Gọi x (m) là chiều rộng, x > 0. Phương trình nào đúng?', 'A rectangular playground has perimeter 56 m and is 8 m longer than it is wide. Let x (m) be the width, x > 0. Which equation is right?',
      [
        o('x + (x + 8) = 56', 'x + (x + 8) = 56', 'Vế trái mới là một chiều dài cộng một chiều rộng. Chu vi gồm bao nhiêu cạnh?', 'The left side is only one length plus one width. How many sides make up the perimeter?'), // lỗi: quên nhân 2
        o('2(x + x + 8) = 56', '2(x + x + 8) = 56', 'Chiều dài là x + 8, chu vi bằng hai lần tổng chiều rộng và chiều dài.', 'The length is x + 8, and the perimeter is twice the width plus length.', true),
        o('x(x + 8) = 56', 'x(x + 8) = 56', 'Rộng nhân dài cho diện tích. Con đọc lại xem 56 m là đại lượng nào.', 'Width times length gives area. Read again what the 56 m measures.'), // lỗi: nhầm chu vi với diện tích
        o('2(x + 8x) = 56', '2(x + 8x) = 56', '8x nghĩa là dài gấp 8 lần rộng. Con xem lại đề nói “hơn” hay “gấp”.', '8x means 8 times as long. Check whether the question says “longer by” or “times”.')], // lỗi: nhầm “hơn 8” với “gấp 8”
      'Chiều rộng x, chiều dài x + 8, chu vi 2(x + x + 8) = 56. Giải ra x = 10 (thoả mãn x > 0).',
      'Width x, length x + 8, perimeter 2(x + x + 8) = 56. This gives x = 10, which fits x > 0.'),
    q('m8-wp-solve-de2', 'real-world', 'm8-wp-solve', 'm8-word-problems', 'Có 300 g nước muối nồng độ 4%. Cần đổ thêm bao nhiêu gam nước để nồng độ còn 2,5%?', 'There are 300 g of 4% salt water. How many grams of water must be added to bring it down to 2.5%?',
      [
        o('180 g', '180 g', 'Muối vẫn là 12 g: 0,025(300 + x) = 12, 300 + x = 480, x = 180.', 'There are still 12 g of salt: 0.025(300 + x) = 12, 300 + x = 480, x = 180.', true),
        o('480 g', '480 g', '480 g là khối lượng cả bình sau khi pha. Con xem lại đề hỏi phần nào.', '480 g is the whole mixture afterwards. Check which part the question asks for.'), // lỗi: trả lời tổng khối lượng
        o('187,5 g', '187.5 g', 'Số này là 300 · 2,5 : 4. Nồng độ giảm thì khối lượng nước muối tăng, con tính lượng muối trước.', 'This is 300 · 2.5 ÷ 4. A lower percentage means more mixture; find the mass of salt first.'), // lỗi: coi khối lượng tỉ lệ thuận với nồng độ
        o('4,5 g', '4.5 g', 'Số này là 1,5% của 300 g. Khi thêm nước, cả khối lượng nước muối thay đổi chứ không giữ 300 g.', 'This is 1.5% of 300 g. Adding water changes the total mass, so it does not stay 300 g.')], // lỗi: lấy (4% − 2,5%) · 300
      'Lượng muối không đổi: 4% · 300 = 12 (g). Gọi x (g) là nước thêm, x > 0: 0,025(300 + x) = 12 nên x = 180.',
      'The salt does not change: 4% · 300 = 12 (g). Let x g be the added water, x > 0: 0.025(300 + x) = 12, so x = 180.'),
    q('m8-wp-check-de1', 'explain', 'm8-wp-check', 'm8-word-problems', 'Tìm số có hai chữ số, biết tổng hai chữ số là 14 và chữ số hàng đơn vị lớn hơn chữ số hàng chục 8 đơn vị. Gọi x là chữ số hàng đơn vị, giải ra x = 11. Kết luận nào đúng?', 'Find a two-digit number whose digits add to 14 and whose ones digit is 8 more than its tens digit. With x as the ones digit, we get x = 11. Which conclusion is right?',
      [
        o('Số cần tìm là 311', 'The number is 311', '311 có ba chữ số, trái với đề. Con xem một chữ số có thể bằng 11 không.', '311 has three digits, which does not fit. Can a single digit be 11?'), // lỗi: ghép 3 và 11
        o('Số cần tìm là 31', 'The number is 31', 'Con thử lại: 3 + 1 có bằng 14 không? Không được bỏ bớt chữ số để cho vừa.', 'Check it: is 3 + 1 equal to 14? You cannot drop a digit to make it fit.'), // lỗi: chỉ lấy một chữ số của 11
        o('Số cần tìm là 19', 'The number is 19', 'Hai chữ số này hơn kém nhau 8, nhưng con thử cộng lại xem có bằng 14 không.', 'These digits do differ by 8, but add them and see whether you get 14.'), // lỗi: thay x bằng 9 cho đúng điều kiện
        o('Không có số nào như vậy', 'There is no such number', 'Chữ số phải là số tự nhiên từ 0 đến 9, nên x = 11 bị loại.', 'A digit must be a whole number from 0 to 9, so x = 11 is rejected.', true)],
      'Điều kiện: x là số tự nhiên và x ≤ 9. Phương trình x + (x − 8) = 14 chỉ có nghiệm x = 11, không thoả mãn, nên không có số nào.',
      'Condition: x is a whole number with x ≤ 9. The equation x + (x − 8) = 14 has only the root x = 11, which fails, so no number works.'),
    q('m8-wp-check-de2', 'find-error', 'm8-wp-check', 'm8-word-problems', 'Giả sử bán 35 vé được 1 290 nghìn đồng, vé người lớn 50 nghìn, vé trẻ em 30 nghìn. Gọi x là số vé người lớn, An giải đúng được x = 12 rồi trả lời: “Bán 12 vé trẻ em.” An sai ở đâu?', 'Suppose 35 tickets bring in 1,290 thousand dong: adults pay 50 thousand, children 30 thousand. With x as the number of adult tickets, An correctly gets x = 12, then answers: “12 child tickets were sold.” What went wrong?',
      [
        o('Giải sai, x phải bằng 23', 'The root is wrong: x must be 23', 'Con thử x = 12: 50 · 12 + 30 · 23 = 1 290, phương trình đã giải đúng. Con đọc lại câu trả lời.', 'Try x = 12: 50 · 12 + 30 · 23 = 1,290, so the root is right. Read the answer sentence again.'), // lỗi: lẫn hai loại vé
        o('x = 12 không thoả mãn điều kiện', 'x = 12 breaks the condition', 'x là số tự nhiên không quá 35, nên 12 vẫn dùng được. Con xem lại x là số vé loại nào.', 'x is a whole number up to 35, so 12 is allowed. Check which tickets x counts.'), // lỗi: hiểu sai điều kiện của ẩn
        o('Nhầm loại vé, x là vé người lớn', 'The answer names the wrong ticket type', 'x là số vé người lớn, nên 12 vé là vé người lớn, còn vé trẻ em là 35 − 12.', 'x counts adult tickets, so 12 are adult tickets and 35 − 12 are child tickets.', true),
        o('Thiếu bước đổi nghìn đồng ra đồng', 'The thousands were not changed to dong', 'Mọi số tiền đều tính bằng nghìn đồng nên không cần đổi. Con xem lại cách gọi ẩn.', 'All amounts are in thousands, so no change is needed. Check how x was defined.')], // lỗi: tưởng bắt buộc đổi đơn vị
      'Có 12 vé người lớn và 23 vé trẻ em: 12 · 50 + 23 · 30 = 1 290. Trước khi trả lời, con đọc lại x là gì.',
      'There were 12 adult and 23 child tickets: 12 · 50 + 23 · 30 = 1,290. Before answering, reread what x stands for.')
      ] },

    { id: 'toan8-ham-so', title: { vi: 'Toán 8 kì 2 · Hàm số và mặt phẳng toạ độ', en: 'Maths 8 term 2 · Functions and the coordinate plane' },
      goal: { vi: 'Mỗi kĩ năng 2 câu: một câu để hiểu, một câu để vận dụng.', en: 'Two questions per skill: one to understand it, one to use it.' },
      reviews: ['m8-functions-graphs', 'm8-linear-function'],
      levels: [
        { key: 'm8-fg-func', title: { vi: 'Khái niệm hàm số và giá trị f(x)', en: 'What a function is, and values f(x)' }, count: 2 },
        { key: 'm8-fg-coords', title: { vi: 'Toạ độ của điểm', en: 'Coordinates of a point' }, count: 2 },
        { key: 'm8-fg-apply', title: { vi: 'Đọc đồ thị, nối đồ thị với phương trình', en: 'Reading graphs and linking them to equations' }, count: 2 },
        { key: 'm8-lf-form', title: { vi: 'Nhận biết hàm số bậc nhất y = ax + b', en: 'Recognising linear functions y = ax + b' }, count: 2 }],
      questions: [
    q('m8-fg-func-de1', 'explain', 'm8-fg-func', 'm8-functions-graphs', 'Cho hàm số f(x) = 12/(x + 2). So sánh f(1) và f(−5), câu nào đúng?', 'Let f(x) = 12/(x + 2). Comparing f(1) and f(−5), which statement is true?',
      [
        o('Hai giá trị bằng nhau', 'The two values are equal', 'Con tính −5 + 2 rồi để ý dấu của kết quả trước khi lấy 12 chia.', 'Work out −5 + 2 and watch its sign before dividing 12 by it.'), // lỗi: bỏ dấu âm của −3
        o('Hai giá trị đối nhau', 'The two values are opposites', 'f(1) = 12 : 3 = 4 và f(−5) = 12 : (−3) = −4.', 'f(1) = 12 ÷ 3 = 4 and f(−5) = 12 ÷ (−3) = −4.', true),
        o('f(1) nhỏ hơn f(−5)', 'f(1) is less than f(−5)', 'Con tính riêng từng giá trị rồi xem số nào dương, số nào âm.', 'Work out each value, then see which is positive and which is negative.'), // lỗi: so sánh số âm sai chiều
        o('Không tính được f(−5)', 'It is impossible to find f(−5)', 'Chỉ không tính được khi mẫu bằng 0. Con thay x = −5 vào x + 2 xem sao.', 'A value is missing only when the denominator is 0. Put x = −5 into x + 2 and see.')], // lỗi: tưởng x âm thì không tính được
      'f(1) = 12/3 = 4, f(−5) = 12/(−3) = −4. Hai số 4 và −4 đối nhau.',
      'f(1) = 12/3 = 4 and f(−5) = 12/(−3) = −4. The numbers 4 and −4 are opposites.'),
    q('m8-fg-func-de2', 'what-if', 'm8-fg-func', 'm8-functions-graphs', 'Trong bảng, một giá trị của x bị nhoè, ghi là m. Với m bằng bao nhiêu thì y KHÔNG phải là hàm số của x?', 'One value of x in the table is smudged and written as m. For which m is y NOT a function of x?',
      [
        o('m = 3', 'm = 3', 'Số 3 đang ở dòng y, không trùng với x nào. Con dò xem x nào có thể nhận hai giá trị y.', 'The 3 is in the y row and matches no x. Look for an x that could get two values of y.'), // lỗi: dò trùng với dòng y
        o('m = 4', 'm = 4', 'Khi đó cột có x = 4 và y = 4, điều này vẫn được. Con so m với các giá trị khác của x.', 'Then one column has x = 4 and y = 4, which is allowed. Compare m with the other x values.'), // lỗi: tưởng x và y không được bằng nhau
        o('m = 5', 'm = 5', 'Khi đó x = 5 ứng với cả y = 3 và y = 4, trái với định nghĩa hàm số.', 'Then x = 5 goes with both y = 3 and y = 4, which breaks the definition.', true),
        o('m = 7', 'm = 7', 'Số 7 lặp lại ở dòng y, nhưng hai x khác nhau được phép có cùng y. Con tìm chỗ trùng ở dòng x.', 'The 7 repeats in the y row, but different x may share one y. Look for a repeat in the x row.')], // lỗi: nhầm trùng y với trùng x
      'y là hàm số của x khi mỗi giá trị của x chỉ ứng với một giá trị của y. Nếu m = 5 thì x = 5 có hai giá trị y là 3 và 4.',
      'y is a function of x when each x has only one y. If m = 5, then x = 5 has two values of y: 3 and 4.', FIG['m8-fg-func-de2']),
    q('m8-fg-coords-de1', 'compute', 'm8-fg-coords', 'm8-functions-graphs', 'Trong hình, điểm nào có toạ độ (−3; 1)?', 'In the picture, which point has coordinates (−3, 1)?',
      [
        o('Điểm A', 'Point A', 'Điểm A nằm ở x = 1. Con nhớ số đứng trước là hoành độ, đọc trên trục Ox.', 'Point A sits at x = 1. The first number is the x-coordinate, read along the x-axis.'), // lỗi: đổi chỗ hoành độ và tung độ
        o('Điểm B', 'Point B', 'Hoành độ của B đúng rồi. Con xem B nằm trên hay dưới trục Ox.', 'B has the right x-coordinate. Check whether B is above or below the x-axis.'), // lỗi: sai dấu tung độ
        o('Điểm C', 'Point C', 'Từ O sang trái 3 ô rồi lên 1 ô thì gặp điểm C.', 'From O, 3 squares left and 1 square up brings you to C.', true),
        o('Điểm D', 'Point D', 'Tung độ của D đúng rồi. Con xem hoành độ −3 nằm bên nào của trục Oy.', 'D has the right y-coordinate. Check which side of the y-axis −3 is on.')], // lỗi: sai dấu hoành độ
      'Hoành độ −3: sang trái 3 ô. Tung độ 1: lên 1 ô. Đó là điểm C.',
      'x-coordinate −3: 3 squares left. y-coordinate 1: 1 square up. That is point C.', FIG['m8-fg-coords-de1']),
    q('m8-fg-coords-de2', 'what-if', 'm8-fg-coords', 'm8-functions-graphs', 'Hình chữ nhật ABCD có A(−2; 3), B(4; 3), C(4; −1). Toạ độ của đỉnh D là gì?', 'Rectangle ABCD has A(−2, 3), B(4, 3) and C(4, −1). What are the coordinates of vertex D?',
      [
        o('(−1; −2)', '(−1, −2)', 'Con đã có đúng hai số cần dùng. Con xem lại số nào là hoành độ, số nào là tung độ.', 'These are the right two numbers. Check which is the x-coordinate and which the y-coordinate.'), // lỗi: đổi chỗ hai toạ độ
        o('(2; −1)', '(2, −1)', 'Cạnh AD song song với trục Oy nên D và A cùng hoành độ. Con xem lại dấu.', 'Side AD is parallel to the y-axis, so D and A share the same x-coordinate. Check the sign.'), // lỗi: bỏ dấu âm của hoành độ
        o('(−2; −3)', '(−2, −3)', 'Đây là điểm đối xứng với A qua trục Ox. Cạnh CD nằm ngang, con xem D phải cao bằng đỉnh nào.', 'This is A reflected in the x-axis. Side CD is horizontal, so which vertex is D level with?'), // lỗi: lấy đối xứng của A qua Ox
        o('(−2; −1)', '(−2, −1)', 'D thẳng cột với A nên hoành độ −2, thẳng hàng ngang với C nên tung độ −1.', 'D is in line with A, so x = −2, and level with C, so y = −1.', true)],
      'AD song song với Oy nên D có hoành độ −2. CD song song với Ox nên D có tung độ −1.',
      'AD is parallel to the y-axis, so D has x-coordinate −2. CD is parallel to the x-axis, so D has y-coordinate −1.', FIG['m8-fg-coords-de2']),
    q('m8-fg-apply-de1', 'real-world', 'm8-fg-apply', 'm8-functions-graphs', 'Giả sử đồ thị cho biết lượng nước V (m³) trong bể sau t giờ theo dõi. Câu nào đọc đúng đồ thị?', 'Suppose the graph shows the water V (m³) in a tank after t hours of watching. Which sentence reads it correctly?',
      [
        o('Từ 3 giờ đến 5 giờ, lượng nước giữ nguyên', 'From hour 3 to hour 5, the amount stays the same', 'Đoạn này nằm ngang ở mức 4 m³ nên lượng nước không đổi.', 'This part is flat at 4 m³, so the amount does not change.', true),
        o('Từ 3 giờ đến 5 giờ, trong bể không có nước', 'From hour 3 to hour 5, the tank has no water', 'Đoạn nằm ngang không có nghĩa là bằng 0. Con dóng sang trục V để đọc mức nước.', 'A flat part does not mean zero. Look across to the V axis to read the level.'), // lỗi: hiểu đoạn nằm ngang là bằng 0
        o('Lúc bắt đầu theo dõi, trong bể không có nước', 'At the start, the tank has no water in it', 'Con nhìn điểm có t = 0 xem nó nằm ở gốc hay ở cao hơn trên trục V.', 'Look at the point where t = 0: is it at the origin or higher up the V axis?'), // lỗi: tưởng đồ thị nào cũng bắt đầu từ gốc
        o('Từ 5 giờ đến 8 giờ, nước chảy thêm vào bể', 'From hour 5 to hour 8, more water flows in', 'Con nhìn đoạn này từ trái sang phải xem nó đi lên hay đi xuống.', 'Follow this part from left to right: does it go up or down?')], // lỗi: đọc nhầm chiều tăng giảm
      'Đoạn nằm ngang: V không đổi. Bể có 1 m³ lúc đầu, tăng đến 4 m³, giữ nguyên 2 giờ rồi giảm dần đến hết.',
      'A flat part means V does not change. The tank starts with 1 m³, rises to 4 m³, stays for 2 hours, then empties.', FIG['m8-fg-apply-de1']),
    q('m8-fg-apply-de2', 'explain', 'm8-fg-apply', 'm8-functions-graphs', 'Hai đường thẳng y = 2x − 1 và y = −x + 5 cắt nhau tại I. Hoành độ của I là nghiệm của phương trình nào?', 'The lines y = 2x − 1 and y = −x + 5 cross at I. The x-coordinate of I is the root of which equation?',
      [
        o('2x − 1 = 0', '2x − 1 = 0', 'Phương trình này cho chỗ đường y = 2x − 1 cắt trục Ox. Điểm I có nằm trên trục Ox không?', 'This gives where y = 2x − 1 meets the x-axis. Is I on the x-axis?'), // lỗi: nhầm với giao điểm với trục Ox
        o('2x − 1 = −x + 5', '2x − 1 = −x + 5', 'Tại I, hai công thức cho cùng một giá trị y nên hai vế bằng nhau.', 'At I both formulas give the same y, so the two sides are equal.', true),
        o('−x + 5 = 0', '−x + 5 = 0', 'Phương trình này chỉ dùng một đường. Điểm I phải thuộc cả hai đường.', 'This uses only one line. Point I must lie on both.'), // lỗi: chỉ dùng một đường
        o('(2x − 1) + (−x + 5) = 0', '(2x − 1) + (−x + 5) = 0', 'Tổng bằng 0 nghĩa là hai giá trị y đối nhau. Ở I, hai giá trị y liên hệ thế nào?', 'A sum of 0 means the two y values are opposites. How are they related at I?')], // lỗi: cộng hai công thức thay vì cho bằng nhau
      'I thuộc cả hai đường nên 2x − 1 = −x + 5, giải ra x = 2. Khi đó y = 3 ở cả hai công thức.',
      'I lies on both lines, so 2x − 1 = −x + 5, which gives x = 2. Then y = 3 in both formulas.', FIG['m8-fg-apply-de2']),
    q('m8-lf-form-de1', 'compute', 'm8-lf-form', 'm8-linear-function', 'Viết y = 3(2 − x) + 1 về dạng y = ax + b. Hai hệ số là bao nhiêu?', 'Write y = 3(2 − x) + 1 in the form y = ax + b. What are the two coefficients?',
      [
        o('a = 3, b = 7', 'a = 3, b = 7', 'Hệ số b đúng rồi. Con nhân 3 với −x và để ý dấu.', 'b is right. Multiply 3 by −x and watch the sign.'), // lỗi: bỏ dấu trừ trước x
        o('a = −3, b = 3', 'a = −3, b = 3', 'Hệ số a đúng rồi. Số 3 phải nhân với cả số 2 trong ngoặc trước khi cộng 1.', 'a is right. The 3 must also multiply the 2 in the bracket before adding 1.'), // lỗi: 3(2 − x) thành 2 − 3x
        o('a = 7, b = −3', 'a = 7, b = −3', 'Hai số này đúng nhưng đặt nhầm chỗ. Con xem số nào đi kèm với x.', 'These two numbers are in the wrong places. Check which one goes with x.'), // lỗi: đổi chỗ a và b
        o('a = −3, b = 7', 'a = −3, b = 7', 'y = 6 − 3x + 1 = −3x + 7.', 'y = 6 − 3x + 1 = −3x + 7.', true)],
      'y = 3 · 2 − 3x + 1 = −3x + 7, nên a = −3 và b = 7.',
      'y = 3 · 2 − 3x + 1 = −3x + 7, so a = −3 and b = 7.'),
    q('m8-lf-form-de2', 'real-world', 'm8-lf-form', 'm8-linear-function', 'Với x > 0, đại lượng y nào là hàm số bậc nhất của x?', 'For x > 0, which quantity y is a linear function of x?',
      [
        o('Chu vi hình chữ nhật có hai cạnh x cm và 5 cm', 'The perimeter of a rectangle with sides x cm and 5 cm', 'y = 2(x + 5) = 2x + 10, đúng dạng ax + b với a = 2 ≠ 0.', 'y = 2(x + 5) = 2x + 10, which is ax + b with a = 2 ≠ 0.', true),
        o('Diện tích hình vuông có cạnh dài x cm', 'The area of a square with side x cm', 'Con viết công thức diện tích ra, rồi xem số mũ của x là bao nhiêu.', 'Write the area formula, then look at the power of x.'), // lỗi: tưởng cạnh tăng thì diện tích tăng đều
        o('Số giờ để đi hết 60 km với vận tốc x km/h', 'The hours needed to cover 60 km at x km/h', 'Con viết công thức thời gian ra, rồi xem x nằm ở tử hay ở mẫu.', 'Write the formula for time, then see whether x is on top or below.'), // lỗi: nhầm tỉ lệ nghịch với bậc nhất
        o('Thể tích hình lập phương có cạnh dài x cm', 'The volume of a cube with edge x cm', 'Con viết công thức thể tích ra, rồi so với dạng y = ax + b.', 'Write the volume formula, then compare it with y = ax + b.')], // lỗi: không để ý số mũ 3
      'Chu vi y = 2x + 10 là hàm số bậc nhất. Ba đại lượng kia là x², 60/x và x³, không có dạng ax + b.',
      'The perimeter y = 2x + 10 is linear. The other three are x², 60/x and x³, not of the form ax + b.')
      ] },

    { id: 'toan8-do-thi-bac-nhat', title: { vi: 'Toán 8 kì 2 · Đồ thị hàm số bậc nhất và hệ số góc', en: 'Maths 8 term 2 · Linear graphs and slope' },
      goal: { vi: 'Mỗi kĩ năng 2 câu: một câu để hiểu, một câu để vận dụng.', en: 'Two questions per skill: one to understand it, one to use it.' },
      reviews: ['m8-linear-function', 'm8-slope'],
      levels: [
        { key: 'm8-lf-graph', title: { vi: 'Đồ thị của hàm số bậc nhất', en: 'The graph of a linear function' }, count: 2 },
        { key: 'm8-lf-apply', title: { vi: 'Lập công thức cho tình huống thật', en: 'Writing a formula for a real situation' }, count: 2 },
        { key: 'm8-sl-calc', title: { vi: 'Tính hệ số góc', en: 'Working out the slope' }, count: 2 },
        { key: 'm8-sl-lines', title: { vi: 'Song song, cắt nhau và độ dốc', en: 'Parallel lines, crossing lines and steepness' }, count: 2 },
        { key: 'm8-sl-apply', title: { vi: 'Ý nghĩa của a và b trong thực tế', en: 'What a and b mean in real life' }, count: 2 }],
      questions: [
    q('m8-lf-graph-de1', 'explain', 'm8-lf-graph', 'm8-linear-function', 'Đường thẳng trong hình là đồ thị của hàm số nào?', 'The line in the picture is the graph of which function?',
      [
        o('y = x + 3', 'y = x + 3', 'Đường này đúng là đi qua (0; 3), nhưng con thử thay x = 3 xem y có bằng 0 không.', 'This one does pass through (0, 3), but put in x = 3 and see whether y is 0.'), // lỗi: chỉ xem tung độ gốc
        o('y = −x − 3', 'y = −x − 3', 'Con thay x = 0 để tìm chỗ cắt trục Oy, rồi so với hình.', 'Put in x = 0 to find where it meets the y-axis, then compare with the picture.'), // lỗi: sai dấu b
        o('y = −x + 3', 'y = −x + 3', 'Thay x = 0 được y = 3, thay x = 3 được y = 0, khớp cả hai điểm.', 'x = 0 gives y = 3 and x = 3 gives y = 0, matching both points.', true),
        o('y = 3x + 3', 'y = 3x + 3', 'Số 3 trên trục Ox không phải là hệ số a. Con thay x = 3 vào để kiểm tra.', 'The 3 on the x-axis is not the coefficient a. Put in x = 3 to check.')], // lỗi: lấy hai số đọc trên hai trục làm a và b
      'Đồ thị đi qua (0; 3) và (3; 0). Chỉ y = −x + 3 đúng với cả hai điểm.',
      'The graph passes through (0, 3) and (3, 0). Only y = −x + 3 fits both points.', FIG['m8-lf-graph-de1']),
    q('m8-lf-graph-de2', 'find-error', 'm8-lf-graph', 'm8-linear-function', 'Để vẽ đồ thị hàm số y = 2x − 6, Hân lấy P(0; −6) và Q(−3; 0) rồi kẻ đường thẳng PQ như hình. Hân sai ở đâu?', 'To draw the graph of y = 2x − 6, Han takes P(0, −6) and Q(−3, 0) and draws line PQ as shown. What is wrong?',
      [
        o('P không thuộc đồ thị', 'P is not on the graph', 'Con thay x = 0 vào y = 2x − 6 rồi so với tung độ của P.', 'Put x = 0 into y = 2x − 6 and compare with the y-coordinate of P.'), // lỗi: không kiểm tra tung độ gốc
        o('Q không thuộc đồ thị', 'Q is not on the graph', 'Thay x = −3 được y = 2 · (−3) − 6 = −12, không phải 0.', 'x = −3 gives y = 2 · (−3) − 6 = −12, not 0.', true),
        o('Phải lấy ít nhất ba điểm', 'At least three points are needed', 'Hai điểm phân biệt đã đủ để kẻ một đường thẳng. Con kiểm tra toạ độ từng điểm.', 'Two different points are enough for a line. Check the coordinates of each point.'), // lỗi: tưởng cần ba điểm
        o('Đồ thị phải đi qua gốc O', 'The graph must pass through O', 'Chỉ đồ thị y = ax mới đi qua O. Ở đây b = −6, con kiểm tra lại P và Q.', 'Only y = ax passes through O. Here b = −6, so check P and Q.')], // lỗi: nhầm với đồ thị y = ax
      'Cho y = 0 thì 2x = 6, x = 3, nên điểm trên trục Ox là (3; 0). Đồ thị đúng đi lên vì a = 2 > 0.',
      'Setting y = 0 gives 2x = 6, x = 3, so the point on the x-axis is (3, 0). The correct graph rises because a = 2 > 0.', FIG['m8-lf-graph-de2']),
    q('m8-lf-apply-de1', 'real-world', 'm8-lf-apply', 'm8-linear-function', 'Giả sử cây nến cao 24 cm, khi cháy mỗi giờ ngắn đi 3 cm. Sau x giờ (0 ≤ x ≤ 8), chiều cao y (cm) là công thức nào?', 'Suppose a 24 cm candle gets 3 cm shorter each hour it burns. After x hours (0 ≤ x ≤ 8), which formula gives its height y (cm)?',
      [
        o('y = 24 − 3x', 'y = 24 − 3x', 'Lúc đầu 24 cm, sau x giờ ngắn đi 3x cm. Viết theo dạng ax + b là y = −3x + 24.', 'It starts at 24 cm and loses 3x cm in x hours. In ax + b form: y = −3x + 24.', true),
        o('y = 24 + 3x', 'y = 24 + 3x', 'Theo công thức này nến càng cháy càng cao. Con xem lại dấu của 3x.', 'With this formula the candle grows as it burns. Check the sign of 3x.'), // lỗi: sai dấu hệ số a
        o('y = 3 − 24x', 'y = 3 − 24x', 'Con thay x = 0 vào: nến lúc đầu có cao đúng như đề không?', 'Put in x = 0: does the candle start at the right height?'), // lỗi: đổi chỗ a và b
        o('y = 21x', 'y = 21x', 'Đây là lấy 24 − 3 rồi nhân với x. Con thử x = 0 xem chiều cao có hợp lí không.', 'This takes 24 − 3 and multiplies by x. Try x = 0: is the height sensible?')], // lỗi: gộp 24 − 3x thành 21x
      'Chiều cao = 24 − 3x = −3x + 24. Thử: sau 8 giờ, y = 24 − 24 = 0, nến cháy hết.',
      'Height = 24 − 3x = −3x + 24. Check: after 8 hours y = 24 − 24 = 0, so the candle is gone.'),
    q('m8-lf-apply-de2', 'real-world', 'm8-lf-apply', 'm8-linear-function', 'Giả sử chiều dài lò xo là hàm số bậc nhất của khối lượng treo vào. Treo 2 kg thì dài 15 cm, treo 6 kg thì dài 23 cm. Khi chưa treo gì, lò xo dài bao nhiêu xăng-ti-mét?', 'Suppose a spring’s length is a linear function of the mass hung on it. It is 15 cm long with 2 kg and 23 cm with 6 kg. How many centimetres long is it with nothing hung?',
      [
        o('13 cm', '13 cm', 'Đây là 15 − 2, lấy xăng-ti-mét trừ ki-lô-gam. Con tính xem mỗi ki-lô-gam làm lò xo dài thêm bao nhiêu.', 'This is 15 − 2, centimetres minus kilograms. Find how much each kilogram stretches the spring.'), // lỗi: trừ thẳng 2 kg
        o('8 cm', '8 cm', '8 cm là phần dài thêm khi tăng từ 2 kg lên 6 kg. Con chia phần này cho số ki-lô-gam tăng thêm.', '8 cm is the extra length from 2 kg to 6 kg. Divide it by the extra kilograms.'), // lỗi: lấy 23 − 15 làm đáp số
        o('7 cm', '7 cm', 'Đây là 15 − 8, nhưng 8 cm ứng với 4 kg chứ không phải 2 kg.', 'This is 15 − 8, but the 8 cm belongs to 4 kg, not 2 kg.'), // lỗi: trừ phần dãn của 4 kg
        o('11 cm', '11 cm', 'Mỗi ki-lô-gam dãn 8 : 4 = 2 cm, bỏ 2 kg thì ngắn đi 4 cm, 15 − 4 = 11.', 'Each kilogram adds 8 ÷ 4 = 2 cm; removing 2 kg takes off 4 cm, and 15 − 4 = 11.', true)],
      'Hệ số a = (23 − 15)/(6 − 2) = 2. Từ 15 = 2 · 2 + b được b = 11, nên y = 2x + 11 và khi x = 0 thì y = 11.',
      'a = (23 − 15)/(6 − 2) = 2. From 15 = 2 · 2 + b we get b = 11, so y = 2x + 11, and x = 0 gives y = 11.', FIG['m8-lf-apply-de2']),
    q('m8-sl-calc-de1', 'compute', 'm8-sl-calc', 'm8-slope', 'Đường thẳng trong hình đi qua hai điểm A và B. Hệ số góc của đường thẳng là bao nhiêu?', 'The line in the picture passes through A and B. What is its slope?',
      [
        o('3/2', '3/2', 'Con nhìn từ trái sang phải xem đường đi lên hay đi xuống, rồi xem lại dấu.', 'Look from left to right: does the line rise or fall? Then check the sign.'), // lỗi: quên dấu âm
        o('−3/2', '−3/2', 'Từ A đến B sang phải 4 ô, xuống 6 ô, nên a = −6/4 = −3/2.', 'From A to B it goes 4 right and 6 down, so a = −6/4 = −3/2.', true),
        o('−2/3', '−2/3', 'Dấu đúng rồi. Con xem lại, phần thay đổi của y đặt ở tử hay ở mẫu?', 'The sign is right. Does the change in y go on top or below?'), // lỗi: lấy x chia y
        o('−1', '−1', '−1 là tung độ chỗ đường thẳng cắt trục Oy. Hệ số góc phải tính từ độ dịch chuyển giữa A và B.', '−1 is where the line meets the y-axis. The slope comes from the change between A and B.')], // lỗi: nhầm a với tung độ gốc b
      'A(−2; 2), B(2; −4): a = (−4 − 2)/(2 − (−2)) = −6/4 = −3/2.',
      'A(−2, 2), B(2, −4): a = (−4 − 2)/(2 − (−2)) = −6/4 = −3/2.', FIG['m8-sl-calc-de1']),
    q('m8-sl-calc-de2', 'find-error', 'm8-sl-calc', 'm8-slope', 'Đường thẳng đi qua A(−1; 2) và B(3; −6). Vy tính hệ số góc: a = (−6 − 2)/(3 − 1) = −4. Vy sai ở đâu?', 'A line passes through A(−1, 2) and B(3, −6). Vy finds the slope: a = (−6 − 2)/(3 − 1) = −4. What is wrong?',
      [
        o('Hiệu hoành độ phải đặt ở tử', 'The change in x must go on top', 'Vy đặt hiệu tung độ ở tử là đúng. Con kiểm tra từng số Vy đã thay vào.', 'Vy is right to put the change in y on top. Check each number Vy put in.'), // lỗi: đảo tỉ số
        o('Tử phải là −6 + 2, không phải −6 − 2', 'The top must be −6 + 2, not −6 − 2', 'Tung độ của A là 2 nên trừ đi 2 là đúng. Con xem tiếp phần mẫu.', 'A has y-coordinate 2, so subtracting 2 is right. Now look at the bottom.'), // lỗi: cộng tung độ thay vì trừ
        o('Hoành độ của A là −1, không phải 1', 'The x-coordinate of A is −1, not 1', 'Mẫu phải là 3 − (−1) = 4, khi đó a = −8/4 = −2.', 'The bottom must be 3 − (−1) = 4, and then a = −8/4 = −2.', true),
        o('Hệ số góc không thể là số âm', 'A slope cannot be negative', 'Đường đi xuống từ trái sang phải có hệ số góc âm. Con kiểm tra lại từng số đã thay.', 'A line that falls from left to right has a negative slope. Check each number used.')], // lỗi: tưởng hệ số góc luôn dương
      'a = (−6 − 2)/(3 − (−1)) = −8/4 = −2. Thử lại: y = −2x đi qua cả A(−1; 2) và B(3; −6).',
      'a = (−6 − 2)/(3 − (−1)) = −8/4 = −2. Check: y = −2x passes through both A(−1, 2) and B(3, −6).'),
    q('m8-sl-lines-de1', 'explain', 'm8-sl-lines', 'm8-slope', 'Đường thẳng nào song song với đường thẳng y = 4 − 3x?', 'Which line is parallel to the line y = 4 − 3x?',
      [
        o('y = 4x − 3', 'y = 4x − 3', 'Con viết 4 − 3x thành −3x + 4 rồi xem lại số nào đi với x.', 'Write 4 − 3x as −3x + 4, then see which number goes with x.'), // lỗi: đọc 4 là hệ số góc
        o('y = −3x + 4', 'y = −3x + 4', 'Đây chính là đường đã cho, chỉ viết theo thứ tự khác. Hai đường song song phải khác nhau ở b.', 'This is the given line written in another order. Parallel lines need different values of b.'), // lỗi: nhầm trùng nhau với song song
        o('y = 3x − 2', 'y = 3x − 2', 'Con so dấu của hai hệ số góc. Một đường đi lên, một đường đi xuống thì có song song không?', 'Compare the signs of the slopes. Can a rising line be parallel to a falling one?'), // lỗi: bỏ dấu âm của hệ số góc
        o('y = −3x − 2', 'y = −3x − 2', 'Hệ số góc cùng bằng −3, còn tung độ gốc −2 khác 4.', 'Both slopes are −3, while −2 and 4 are different y-intercepts.', true)],
      'y = 4 − 3x có a = −3, b = 4. Đường song song phải có a bằng −3 và b khác 4.',
      'y = 4 − 3x has a = −3 and b = 4. A parallel line needs a = −3 and b different from 4.'),
    q('m8-sl-lines-de2', 'explain', 'm8-sl-lines', 'm8-slope', 'Gọi a₁, a₂, a₃ là hệ số góc của d₁, d₂, d₃ trong hình. Thứ tự nào đúng?', 'Let a₁, a₂, a₃ be the slopes of d₁, d₂, d₃ in the picture. Which order is right?',
      [
        o('a₃ < a₂ < a₁', 'a₃ < a₂ < a₁', 'd₃ đi xuống nên a₃ < 0; d₁ và d₂ đi lên, d₁ dốc hơn nên a₁ > a₂ > 0.', 'd₃ falls, so a₃ < 0; d₁ and d₂ rise, and d₁ is steeper, so a₁ > a₂ > 0.', true),
        o('a₂ < a₁ < a₃', 'a₂ < a₁ < a₃', 'd₃ tạo với trục Ox góc tù lớn nhất, nhưng con xem góc tù ứng với hệ số góc dương hay âm.', 'd₃ makes the largest angle with the x-axis, but does an obtuse angle mean a positive or negative slope?'), // lỗi: góc lớn hơn thì hệ số góc lớn hơn, kể cả góc tù
        o('a₂ < a₃ < a₁', 'a₂ < a₃ < a₁', 'Thứ tự này chỉ đúng nếu so độ dốc mà bỏ dấu. Con xem đường nào đi xuống.', 'This order only compares steepness and ignores signs. Which line is falling?'), // lỗi: bỏ dấu âm của a₃
        o('a₃ < a₁ < a₂', 'a₃ < a₁ < a₂', 'a₃ nhỏ nhất là đúng. Với hai đường đi lên, con xem đường nào dốc hơn.', 'a₃ is the smallest, yes. Of the two rising lines, which one is steeper?')], // lỗi: tưởng thoải hơn thì hệ số góc lớn hơn
      'Đường đi xuống có hệ số góc âm nên a₃ nhỏ nhất. Hai đường đi lên, đường dốc hơn có hệ số góc lớn hơn: a₃ < a₂ < a₁.',
      'A falling line has a negative slope, so a₃ is the smallest. Of the rising lines, the steeper has the larger slope: a₃ < a₂ < a₁.', FIG['m8-sl-lines-de2']),
    q('m8-sl-apply-de1', 'real-world', 'm8-sl-apply', 'm8-slope', 'Giả sử tiền học bơi là y = 150x + 200 (nghìn đồng), x là số tháng học. Số 200 cho biết gì?', 'Suppose swimming lessons cost y = 150x + 200 (thousand dong) for x months. What does the 200 tell you?',
      [
        o('Tiền học của mỗi tháng', 'The fee for each month', 'Tiền tăng theo từng tháng là số đi kèm với x. Con xem lại số 200 có nhân với x không.', 'The amount added each month goes with x. Is the 200 multiplied by x?'), // lỗi: nhầm b với a
        o('Tổng tiền sau tháng đầu tiên', 'The total after the first month', 'Con thay x = 1 vào công thức xem tổng tiền là bao nhiêu.', 'Put x = 1 into the formula and see what the total is.'), // lỗi: nhầm giá trị tại x = 1 với tại x = 0
        o('Khoản tiền cố định lúc đăng kí', 'A fixed amount paid at sign-up', 'Khi x = 0 thì y = 200, khoản này không phụ thuộc số tháng học.', 'At x = 0, y = 200; this amount does not depend on the months.', true),
        o('Số tháng tối đa được học', 'The largest number of months', 'y tính bằng nghìn đồng nên số 200 cũng là tiền. Con thử x = 0 để hiểu nó.', 'y is in thousands of dong, so the 200 is money too. Try x = 0 to see what it means.')], // lỗi: nhầm đơn vị của b
      'b = 200 là giá trị của y khi x = 0, tức là khoản cố định. Số 150 mới là tiền tăng thêm mỗi tháng.',
      'b = 200 is the value of y at x = 0, a fixed amount. The 150 is what each extra month adds.'),
    q('m8-sl-apply-de2', 'find-error', 'm8-sl-apply', 'm8-slope', 'Giả sử đồ thị cho biết Lan và Huy cách nhà bao nhiêu km sau t giờ, hai bạn đi đều trên một con đường. Mai nói: “Đường của Lan bắt đầu cao hơn nên Lan đi nhanh hơn.” Câu nào đúng?', 'Suppose the graph shows how far Lan and Huy are from home after t hours, both moving steadily along one road. Mai says: “Lan’s line starts higher, so Lan is faster.” Which statement is right?',
      [
        o('Mai đúng, xuất phát cao hơn là nhanh hơn', 'Mai is right: a higher start means faster', 'Chỗ bắt đầu chỉ cho biết lúc t = 0 bạn ấy cách nhà bao xa. Vận tốc đọc ở đâu trên đồ thị?', 'The start only shows how far from home Lan is at t = 0. Where do you read speed on the graph?'), // lỗi: nhầm b với a
        o('Mai sai, đường của Huy dốc hơn nên Huy nhanh hơn', 'Mai is wrong: Huy’s line is steeper, so Huy is faster', 'Hệ số góc là vận tốc. Mỗi giờ Huy đi 8 km, Lan đi 4 km.', 'The slope is the speed. Each hour Huy covers 8 km and Lan 4 km.', true),
        o('Mai sai, hai đường cắt nhau nên hai bạn nhanh như nhau', 'Mai is wrong: the lines cross, so they are equally fast', 'Chỗ cắt nhau là lúc hai bạn ở cùng một nơi. Con so xem mỗi giờ từng bạn đi thêm bao nhiêu km.', 'Where the lines cross, both are at the same place. Compare how many km each covers in an hour.'), // lỗi: nhầm gặp nhau với cùng vận tốc
        o('Mai đúng, nhưng chỉ đến lúc hai đường cắt nhau', 'Mai is right, but only until the lines cross', 'Mỗi bạn đi đều nên vận tốc không đổi. Trước chỗ cắt, Lan ở xa nhà hơn, con xem có phải là nhanh hơn không.', 'Each speed is constant. Before the crossing Lan is farther from home; is that the same as faster?')], // lỗi: nhầm “ở xa hơn” với “đi nhanh hơn”
      'Tung độ gốc là khoảng cách lúc đầu (Lan 6 km, Huy 0 km). Hệ số góc là vận tốc: Lan 4 km/h, Huy 8 km/h.',
      'The y-intercept is the starting distance (Lan 6 km, Huy 0 km). The slope is the speed: Lan 4 km/h, Huy 8 km/h.', FIG['m8-sl-apply-de2'])
      ] }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan8: KL.toan8AlgebraDrills };
})(typeof window === 'undefined' ? globalThis : window);
