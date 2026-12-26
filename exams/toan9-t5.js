/* Thi thử tháng 5 · Toán 9 (Kết nối tri thức, tập hai): Chương X · Hình trụ, hình nón, hình cầu (Bài 31–32) và ôn học kỳ 2 (Chương VI, VII, VIII, IX).
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 45 phút.
 * Chương X: q01–q15 và tl1; ôn: q16–q22 và tl2.
 * Phạm vi và thuật ngữ đối chiếu mục lục SGK và các bài gốc trong lessons/; câu chữ, số liệu và hình đều tự soạn, không lặp t1–t4, ghk2, hk2.
 * Dòng "lỗi" cạnh mỗi phương án sai ghi lỗi ứng với phương án đó; phản hồi chỉ ra chỗ nhầm và việc nên làm tiếp, không đọc đáp số.
 * 12 hình (khung rộng 400, chữ cỡ 20 trở lên, toạ độ tính bằng công thức): q01, q04, q05, q06, q08, q12, q13, q16, q19, q21, tl1, tl2.
 * tests/exams-toan9-t5.test.js tính lại mọi đáp số, các phương án sai dạng số và đo lại các hình.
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
  function arrowHead(P, dx, dy) { return '<path d="M' + f(P[0] - 10 * dx - 6 * dy) + ',' + f(P[1] - 10 * dy - 6 * dx) + ' L' + f(P[0]) + ',' + f(P[1]) + ' L' + f(P[0] - 10 * dx + 6 * dy) + ',' + f(P[1] - 10 * dy + 6 * dx) + '" fill="none" stroke="' + INK + '" stroke-width="2.5"/>'; }
  /** Mặt phẳng toạ độ: gốc (ox, oy), 1 đơn vị là u theo Ox và v theo Oy; x0..x1, y0..y1 là vùng kẻ lưới. */
  function plane(g) {
    var s = '', i;
    g.at = function (x, y) { return [g.ox + x * g.u, g.oy - y * g.v]; };
    if (g.grid) {
      for (i = g.x0; i <= g.x1; i++) s += line(g.at(i, g.y0), g.at(i, g.y1), { color: GRID, w: 1.5 });
      for (i = g.y0; i <= g.y1; i++) s += line(g.at(g.x0, i), g.at(g.x1, i), { color: GRID, w: 1.5 });
    }
    var X = [g.at(g.x1, 0)[0] + 18, g.oy], Y = [g.ox, g.at(0, g.y1)[1] - 16];
    return s + line([g.at(g.x0, 0)[0] - 6, g.oy], X, { w: 2.5, cls: 'axis' }) + line([g.ox, g.at(0, g.y0)[1] + 6], Y, { w: 2.5, cls: 'axis' }) + arrowHead(X, 1, 0) + arrowHead(Y, 0, -1);
  }
  /** Đồ thị y = fn(x) lấy 60 đoạn trên [a; b]. */
  function curve(g, fn, a, b, color, cls) {
    var p = [], i, x;
    for (i = 0; i <= 60; i++) { x = a + (b - a) * i / 60; p.push(g.at(x, fn(x)).map(f).join(',')); }
    return '<polyline class="' + (cls || 'curve') + '" points="' + p.join(' ') + '" fill="none" stroke="' + (color || BLUE) + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>';
  }
  /** Đường tròn tâm C, bán kính R; điểm ở góc deg (ngược chiều kim đồng hồ tính từ tia Ox). */
  function round(C, R) {
    var g = { C: C, R: R };
    g.at = function (deg, r) { var a = deg * Math.PI / 180; r = r === undefined ? R : r; return [C[0] + r * Math.cos(a), C[1] - r * Math.sin(a)]; };
    g.ring = '<circle class="ring" cx="' + f(C[0]) + '" cy="' + f(C[1]) + '" r="' + f(R) + '" fill="#fff" stroke="' + SOFT + '" stroke-width="3"/>';
    g.name = function (deg, s) { return dot(g.at(deg), INK, 'pt ' + s) + label(g.at(deg, R + 19), s); };
    g.center = function (P) { return dot(C, INK, 'pt O') + label([C[0] + P[0], C[1] + P[1]], 'O'); };
    return g;
  }
  /** Cung nhỏ đánh dấu góc PVQ, bán kính r. */
  function mark(V, P, Q, r, color, cls) {
    function toward(T) { var d = Math.hypot(T[0] - V[0], T[1] - V[1]); return [V[0] + r * (T[0] - V[0]) / d, V[1] + r * (T[1] - V[1]) / d]; }
    var a = toward(P), b = toward(Q), turn = (P[0] - V[0]) * (Q[1] - V[1]) - (P[1] - V[1]) * (Q[0] - V[0]) > 0 ? 1 : 0;
    return '<path class="' + (cls || 'mark') + '" d="M' + a.map(f).join(',') + ' A' + r + ',' + r + ' 0 0 ' + turn + ' ' + b.map(f).join(',') + '" fill="none" stroke="' + (color || RED) + '" stroke-width="4"/>';
  }
  /* ---------- khối tròn xoay ---------- */
  function ellipse(C, rx, ry, fill, opt) { return '<ellipse cx="' + f(C[0]) + '" cy="' + f(C[1]) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + ((opt || {}).color || INK) + '" stroke-width="3"/>'; }
  /** Nửa elip: up = nửa trên (nét khuất) hoặc nửa dưới. */
  function half(C, rx, ry, up, dash) { return '<path d="M' + f(C[0] - rx) + ',' + f(C[1]) + ' A' + f(rx) + ',' + f(ry) + ' 0 0 ' + (up ? 1 : 0) + ' ' + f(C[0] + rx) + ',' + f(C[1]) + '" fill="none" stroke="' + INK + '" stroke-width="' + (dash ? 2 : 3) + '"' + (dash ? ' stroke-dasharray="7 6"' : '') + '/>'; }
  /** Hình trụ đứng: T, B là tâm đáy trên, đáy dưới; r bán kính, e độ dẹt của elip. */
  function cylinder(T, B, r, e, fill, cls) {
    return '<path class="' + (cls || 'cyl') + '" d="M' + f(T[0] - r) + ',' + f(T[1]) + ' V' + f(B[1]) + ' A' + f(r) + ',' + f(e) + ' 0 0 0 ' + f(B[0] + r) + ',' + f(B[1]) + ' V' + f(T[1]) + ' Z" fill="' + fill + '" stroke="none"/>' +
      ellipse(T, r, e, '#fff') + half(B, r, e, true, true) + half(B, r, e, false) + line([T[0] - r, T[1]], [B[0] - r, B[1]]) + line([T[0] + r, T[1]], [B[0] + r, B[1]]);
  }
  /** Đường ghi kích thước từ P đến Q, có vạch ở hai đầu. */
  function measure(P, Q) { var l = Math.hypot(Q[0] - P[0], Q[1] - P[1]), n = [7 * (Q[1] - P[1]) / l, -7 * (Q[0] - P[0]) / l], o = { color: SOFT, w: 2, cls: 'size' }; return line(P, Q, o) + [P, Q].map(function (X) { return line([X[0] - n[0], X[1] - n[1]], [X[0] + n[0], X[1] + n[1]], { color: SOFT, w: 2 }); }).join(''); }

  /* ---------- q01: hình trụ, gọi tên đoạn ---------- */
  var figParts = (function () {
    var T = [200, 50], B = [200, 206], r = 86, e = 22, A = [114, 206], D = [114, 50];
    return fig(262, cylinder(T, B, r, e, FILL) + line(T, B, { dash: true, w: 2.5 }) + line(B, A, { dash: true, w: 2.5 }) + line(T, A, { dash: true, w: 2.5 }) + line(A, D) + [T, B, A, D].map(function (P) { return dot(P); }).join('') + label([T[0] + 18, T[1] - 2], 'O′') + label([B[0] + 18, B[1]], 'O') + label([A[0] - 18, A[1] + 4], 'A') + label([D[0] - 18, D[1]], 'B'),
      'Hình trụ có tâm đáy dưới O, tâm đáy trên O′. A trên đường tròn đáy dưới, B trên đường tròn đáy trên, AB thẳng đứng. Vẽ các đoạn OO′, OA, O′A, AB.', 'A cylinder with lower base centre O and upper base centre O′. A is on the lower circle and B on the upper circle, with AB upright. The segments OO′, OA, O′A and AB are drawn.');
  })();

  /* ---------- q04: con lăn sơn dài 25 cm, đường kính 8 cm; 1 cm = 9 đơn vị ---------- */
  var figRoller = (function () {
    var k = 9, L = 88, R = L + 25 * k, y = 78, r = 4 * k;
    return fig(172, '<path class="cyl" d="M' + L + ',' + (y - r) + ' H' + R + ' A12,' + r + ' 0 0 1 ' + R + ',' + (y + r) + ' H' + L + ' Z" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="3"/><ellipse class="end" cx="' + L + '" cy="' + y + '" rx="12" ry="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
      measure([L, y + r + 22], [R, y + r + 22]) + label([(L + R) / 2, y + r + 42], '25 cm') + measure([L - 26, y - r], [L - 26, y + r]) + label([L - 56, y], '8 cm'),
      'Ống lăn sơn hình trụ nằm ngang, dài 25 cm, đường kính 8 cm.', 'A paint roller: a cylinder lying on its side, 25 cm long and 8 cm in diameter.');
  })();

  /* ---------- q05: hình nón r = 10, h = 24; 1 cm = 7 đơn vị ---------- */
  var figCone = (function () {
    var k = 7, S = [200, 20], B = [200, 20 + 24 * k], r = 10 * k;
    return fig(248, '<path class="cone" d="M' + S.join(',') + ' L' + (B[0] - r) + ',' + B[1] + ' A' + r + ',18 0 0 0 ' + (B[0] + r) + ',' + B[1] + ' Z" fill="' + FILL + '" stroke="none"/>' + half(B, r, 18, true, true) + half(B, r, 18, false) + line(S, [B[0] - r, B[1]]) + line(S, [B[0] + r, B[1]]) + line(S, B, { dash: true, w: 2.5 }) + line(B, [B[0] + r, B[1]], { dash: true, w: 2.5 }) + dot(B) +
      line([B[0] + r + 4, B[1] + 24], [B[0] + 36, B[1] + 3], { color: SOFT, w: 2 }) + label([B[0] + r + 38, B[1] + 32], '10 cm') + line([204, 116], [282, 92], { color: SOFT, w: 2 }) + label([314, 88], '24 cm'),
      'Hình nón có chiều cao 24 cm và bán kính đáy 10 cm.', 'A cone of height 24 cm and base radius 10 cm.');
  })();

  /* ---------- q06: phễu hình nón cao 12 cm và cốc hình trụ cùng đường kính 10 cm; 1 cm = 12 đơn vị ---------- */
  var figFunnel = (function () {
    var k = 12, T = [128, 44], S = [128, 44 + 12 * k], r = 5 * k, U = [308, 44], V = [308, 44 + 12 * k];
    return fig(236, '<path class="cone" d="M' + (T[0] - r) + ',' + T[1] + ' L' + S.join(',') + ' L' + (T[0] + r) + ',' + T[1] + ' Z" fill="#bfdbfe" stroke="none"/>' + ellipse(T, r, 13, '#93c5fd') + line([T[0] - r, T[1]], S) + line([T[0] + r, T[1]], S) + cylinder(U, V, r, 13, '#fff') + measure([42, T[1]], [42, S[1]]) + label([42, S[1] + 26], '12 cm') + label([128, 22 - 6], '10 cm') + label([308, 22 - 6], '10 cm'),
      'Phễu hình nón đỉnh ở dưới, đầy nước, cao 12 cm, miệng có đường kính 10 cm. Bên cạnh là cốc hình trụ rỗng có đường kính 10 cm.', 'A cone-shaped funnel, point down and full of water, 12 cm high with a 10 cm wide opening. Next to it is an empty cylindrical glass 10 cm wide.');
  })();

  /* ---------- q08: mặt cắt qua trục của khối trụ (r = 4, h = 12) khoét hình nón sâu 9; 1 cm = 15 đơn vị ---------- */
  var figHollow = (function () {
    var k = 15, L = 140, R = L + 8 * k, T = 22, B = T + 12 * k, S = [200, T + 9 * k];
    return fig(250, poly([[L, T], S, [R, T], [R, B], [L, B]], 'solid', CREAM, AMBER) + line([L, T], [R, T], { dash: true, w: 2 }) + measure([L - 24, T], [L - 24, B]) + label([L - 60, (T + B) / 2], '12 cm') + line([200, T], S, { dash: true, w: 2, color: RED, cls: 'depth' }) + line([206, 80], [286, 60], { color: SOFT, w: 2 }) + label([314, 56], '9 cm', { color: RED }) + measure([L, B + 14], [R, B + 14]) + label([200, B + 32], '8 cm'),
      'Mặt cắt qua trục của khối gỗ: hình chữ nhật rộng 8 cm, cao 12 cm, bị khoét từ trên xuống một phần hình tam giác rộng 8 cm, sâu 9 cm.', 'A cross-section through the axis of the block: a rectangle 8 cm wide and 12 cm high, with a triangle 8 cm wide and 9 cm deep cut out from the top.');
  })();

  /* ---------- q12: quả cầu khít trong hộp lập phương cạnh 8 cm, nhìn thẳng ---------- */
  var figBox = (function () {
    var L = 124, T = 16, a = 152;
    return fig(212, poly([[L, T], [L + a, T], [L + a, T + a], [L, T + a]], 'box', '#fff', INK) + '<circle class="ball" cx="200" cy="92" r="76" fill="#bbf7d0" stroke="#15803d" stroke-width="3"/>' + measure([L, T + a + 14], [L + a, T + a + 14]) + label([200, T + a + 32], '8 cm'),
      'Hình nhìn thẳng: quả cầu chạm các mặt của hộp hình lập phương cạnh 8 cm.', 'Front view: a ball touching the faces of a cubic box with 8 cm edges.');
  })();

  /* ---------- q13: hình nón cao 10, bán kính 3, trên là nửa hình cầu; 1 cm = 15 đơn vị ---------- */
  var figIce = (function () {
    var k = 15, C = [200, 66], r = 3 * k, S = [200, 66 + 10 * k];
    return fig(236, '<path class="dome" d="M' + (C[0] - r) + ',' + C[1] + ' A' + r + ',' + r + ' 0 0 1 ' + (C[0] + r) + ',' + C[1] + ' Z" fill="#fecaca" stroke="' + INK + '" stroke-width="3"/>' + poly([[C[0] - r, C[1]], [C[0] + r, C[1]], S], 'cone', '#fde68a', INK) + dot(C) + measure([296, C[1]], [296, S[1]]) + label([334, (C[1] + S[1]) / 2], '10 cm') + line([C[0] - 22, C[1]], [118, 40], { color: SOFT, w: 2 }) + label([90, 34], '3 cm'),
      'Que kem nhìn ngang: phần dưới là hình nón cao 10 cm, phần trên là nửa hình cầu, cùng bán kính 3 cm.', 'An ice cream seen from the side: a cone 10 cm high below and a hemisphere on top, both of radius 3 cm.');
  })();

  /* ---------- q16: y = x²/8, điểm (4; 2); 1 đơn vị = 27 ---------- */
  var figPara = (function () {
    var g = { ox: 194, oy: 176, u: 27, v: 27, x0: -6, x1: 6, y0: 0, y1: 5, grid: true }, s = plane(g), P = g.at(4, 2);
    s += line(P, g.at(4, 0), { color: SOFT, w: 2, dash: true }) + line(P, g.at(0, 2), { color: SOFT, w: 2, dash: true }) + curve(g, function (x) { return x * x / 8; }, -6, 6) + dot(P, RED, 'mark');
    s += label([P[0], g.oy + 19], '4') + label([g.ox - 9, P[1]], '2', { anchor: 'end' }) + label([g.ox - 14, g.oy + 19], 'O') + label([384, g.oy + 19], 'x') + label([g.ox + 16, 28], 'y');
    return fig(210, s, 'Parabol đỉnh O nằm phía trên trục Ox. Chấm đỏ trên parabol có hoành độ 4 và tung độ 2.', 'A parabola with vertex O above the x-axis. A red dot on it has x = 4 and y = 2.');
  })();

  /* ---------- q19: bảng tần số tương đối ---------- */
  var figGoals = fig(136, table([14, 134, 197, 260, 323, 386], [18, 68, 118], [[['Bàn thắng', 'Goals'], '0', '1', '2', '3'], ['f', '20%', '30%', '35%', '15%']], true),
    'Bảng tần số tương đối f của số bàn thắng. 0 bàn: 20%. 1 bàn: 30%. 2 bàn: 35%. 3 bàn: 15%.', 'A table of relative frequencies f of goals. 0 goals: 20%. 1 goal: 30%. 2 goals: 35%. 3 goals: 15%.');

  /* ---------- q21: ∠ABD = 35°, ∠ADB = 48° ---------- */
  var figQuad = (function () {
    var g = round([200, 132], 98), A = g.at(100), B = g.at(196), C = g.at(285), D = g.at(30);
    return fig(268, g.ring + poly([A, B, C, D], 'quad', 'none', INK) + line(B, D, { color: SOFT }) + mark(B, A, D, 32) + mark(D, A, B, 28, AMBER, 'other') + mark(C, B, D, 26, BLUE, 'ask') + g.name(100, 'A') + g.name(196, 'B') + g.name(285, 'C') + g.name(30, 'D'), 'Tứ giác ABCD có bốn đỉnh trên đường tròn, vẽ thêm đường chéo BD.', 'Quadrilateral ABCD with its four vertices on a circle; the diagonal BD is drawn.');
  })();

  /* ---------- tl1: mặt cắt khối trụ r = 3, h = 10 khoét hai nửa hình cầu; 1 cm = 18 đơn vị ---------- */
  var figSpool = (function () {
    var k = 18, r = 3 * k, L = 200 - r, R = 200 + r, T = 20, B = T + 10 * k;
    return fig(252, '<path class="solid" d="M' + L + ',' + T + ' A' + r + ',' + r + ' 0 0 0 ' + R + ',' + T + ' V' + B + ' A' + r + ',' + r + ' 0 0 0 ' + L + ',' + B + ' Z" fill="' + CREAM + '" stroke="' + AMBER + '" stroke-width="3" stroke-linejoin="round"/>' + line([L, T], [R, T], { dash: true, w: 2 }) + line([L, B], [R, B], { dash: true, w: 2 }) + measure([L - 24, T], [L - 24, B]) + label([L - 60, (T + B) / 2], '10 cm') + measure([L, B + 16], [R, B + 16]) + label([200, B + 34], '6 cm'),
      'Mặt cắt qua trục của khối gỗ: hình chữ nhật rộng 6 cm, cao 10 cm, ở đầu trên và đầu dưới đều bị khoét nửa hình tròn đường kính 6 cm.', 'A cross-section through the axis of the block: a rectangle 6 cm wide and 10 cm high, with a half disc of diameter 6 cm cut out at the top and at the bottom.');
  })();

  /* ---------- tl2: y = x²/2 và y = x + 4 cắt nhau tại A(−2; 2), B(4; 8); 1 đơn vị = 25 ---------- */
  var figLineCurve = (function () {
    var g = { ox: 186, oy: 252, u: 25, v: 25, x0: -5, x1: 6, y0: 0, y1: 9 }, axes = plane(g), A = g.at(-2, 2), B = g.at(4, 8), O = g.at(0, 0);
    return fig(286, poly([O, A, B], 'tri', CREAM, AMBER) + axes + curve(g, function (x) { return x * x / 2; }, -4.2, 4.2) + line(g.at(-4.6, -0.6), g.at(5.2, 9.2), { color: RED, cls: 'd' }) + dot(A) + dot(B) + label([A[0] - 24, A[1] + 2], 'A') + label([B[0] + 22, B[1] + 4], 'B') + label([g.ox - 14, g.oy + 19], 'O') + label([364, g.oy + 19], 'x') + label([g.ox - 16, 22], 'y'),
      'Parabol đỉnh O và một đường thẳng cắt parabol tại hai điểm A, B; A ở bên trái trục Oy, B ở bên phải. Tam giác OAB tô màu.', 'A parabola with vertex O and a line that cuts it at A and B; A is to the left of the y-axis and B to the right. Triangle OAB is shaded.');
  })();

  /* ---------- câu hỏi ---------- */
  var CC = 'm9-cylinder-cone', SP = 'm9-sphere';
  var groups = [
    { title: { vi: 'Phần 1 · Hình trụ (Bài 31)', en: 'Part 1 · Cylinders (Lesson 31)' }, items: [
      // q01 · nhận biết, đọc hình · đường sinh nối hai đường tròn đáy, song song với trục.
      q('q01', 'explain', CC, 'Đoạn nào là một đường sinh của hình trụ trong hình?', 'Which segment is a generator of the cylinder in the picture?', [
        o('OO′', 'OO′', 'Đoạn này nối tâm hai đáy, nằm bên trong hình trụ. Đường sinh nằm trên mặt nào?', 'This joins the centres of the bases, inside the cylinder. On which surface does a generator lie?'),   // lỗi: lẫn với trục
        o('OA', 'OA', 'Đoạn này nằm trong mặt đáy. Nó là gì của đường tròn đáy?', 'This lies in the base. What is it in the base circle?'),   // lỗi: lẫn với bán kính đáy
        o('AB', 'AB', 'AB nằm trên mặt xung quanh, nối hai đường tròn đáy và song song với trục.', 'AB lies on the lateral surface, joins the two base circles and is parallel to the axis.', true),
        o('O′A', 'O′A', 'Đoạn này đi xiên qua bên trong hình trụ. Con nhớ lại cách quay hình chữ nhật để được hình trụ.', 'This cuts through the inside at a slant. Recall how a rectangle is turned to make a cylinder.')   // lỗi: lẫn với đường sinh của hình nón
      ], 'Quay hình chữ nhật O′OAB quanh cạnh OO′ thì cạnh đối diện AB quét ra mặt xung quanh. Vậy AB là đường sinh, OO′ nằm trên trục, OA là bán kính đáy.', 'Turn the rectangle O′OAB about the side OO′; the opposite side AB sweeps out the lateral surface. So AB is a generator, OO′ lies on the axis and OA is a base radius.', figParts),
      // q02 · thông hiểu · r² = 250 : 10 = 25.
      q('q02', 'compute', CC, 'Hình trụ có thể tích 250π cm³ và chiều cao 10 cm. Bán kính đáy bằng bao nhiêu?', 'A cylinder has volume 250π cm³ and height 10 cm. What is its base radius?', [
        o('5 cm', '5 cm', 'r² = 250π : (10π) = 25.', 'r² = 250π : (10π) = 25.', true),
        o('25 cm', '25 cm', 'Số này là bình phương của bán kính. Còn một bước nữa.', 'This is the square of the radius. There is one more step.'),   // lỗi: quên lấy căn
        o('12,5 cm', '12.5 cm', 'Cách này chia cho 2 như khi dùng công thức diện tích xung quanh. Đề cho đại lượng nào?', 'This divides by 2, as in the formula for the lateral area. Which quantity is given?'),   // lỗi: dùng 2πrh
        o('10 cm', '10 cm', 'Số này là đường kính đáy. Con đọc lại câu hỏi.', 'This is the diameter of the base. Read the question again.')   // lỗi: trả lời đường kính
      ], 'V = πr²h nên 250π = π · r² · 10, r² = 25. Vì r > 0 nên r = 5 (cm).', 'V = πr²h, so 250π = π · r² · 10 and r² = 25. Since r > 0, r = 5 (cm).'),
      // q03 · đổi dữ kiện · (1/2)² · 2 = 1/2.
      q('q03', 'what-if', CC, 'Một hình trụ có bán kính đáy giảm còn một nửa, chiều cao tăng gấp đôi. Thể tích thay đổi thế nào?', 'The base radius of a cylinder is halved and its height is doubled. How does the volume change?', [
        o('Không thay đổi', 'It does not change', 'Đó là điều xảy ra với diện tích xung quanh. Trong công thức thể tích, r có số mũ mấy?', 'That is what happens to the lateral area. Which power of r is in the formula for volume?'),   // lỗi: quên r bình phương
        o('Tăng gấp đôi', 'It doubles', 'Cách này chỉ nhìn chiều cao. Con thay cả r mới vào công thức.', 'This looks only at the height. Put the new r into the formula too.'),   // lỗi: bỏ qua bán kính
        o('Giảm còn một phần tư', 'It drops to a quarter', 'Cách này chỉ tính phần đáy. Chiều cao gấp đôi thì phải nhân thêm bao nhiêu?', 'This covers only the base. The height doubles, so what else must you multiply by?'),   // lỗi: bỏ qua chiều cao
        o('Giảm còn một nửa', 'It drops to a half', 'Đáy còn 1/4, chiều cao gấp 2, nên thể tích bằng 2/4 lúc đầu.', 'The base becomes 1/4 and the height 2 times, so the volume is 2/4 of the first one.', true)
      ], 'Thể tích mới là π(r/2)² · 2h = π · r²/4 · 2h = πr²h/2, bằng một nửa thể tích cũ.', 'The new volume is π(r/2)² · 2h = π · r²/4 · 2h = πr²h/2, a half of the old volume.'),
      // q04 · đời sống, đọc hình · 2π · 4 · 25 = 200π.
      q('q04', 'real-world', CC, 'Giả sử ống lăn sơn có dạng hình trụ như hình. Lăn đúng một vòng trên tường, không trượt, thì sơn được một mảng rộng bao nhiêu?', 'Suppose a paint roller is a cylinder, as shown. It rolls exactly one full turn on a wall without slipping. How large an area does it paint?', [
        o('400π cm²', '400π cm²', 'Trong công thức 2πrh, r là bán kính. Số 8 cm trên hình đo từ đâu đến đâu?', 'In 2πrh, r is the radius. What does the 8 cm in the picture measure?'),   // lỗi: lấy đường kính làm r
        o('200π cm²', '200π cm²', 'Mảng sơn là hình chữ nhật có cạnh 8π cm và 25 cm.', 'The painted patch is a rectangle with sides 8π cm and 25 cm.', true),
        o('100π cm²', '100π cm²', 'Cách này mới lấy nửa vòng. Chu vi đáy là πr hay 2πr?', 'This is only half a turn. Is the circumference πr or 2πr?'),   // lỗi: dùng πrh
        o('232π cm²', '232π cm²', 'Cách này cộng thêm hai đáy. Khi lăn, hai đầu ống có chạm tường không?', 'This adds the two ends. Do the ends of the roller touch the wall?')   // lỗi: cộng hai đáy
      ], 'Mặt xung quanh của ống lăn áp hết lên tường, nên mảng sơn có diện tích 2πrh = 2π · 4 · 25 = 200π (cm²), khoảng 628 cm².', 'The whole lateral surface of the roller presses on the wall, so the area painted is 2πrh = 2π · 4 · 25 = 200π (cm²), about 628 cm².', figRoller)
    ] },
    { title: { vi: 'Phần 2 · Hình nón (Bài 31)', en: 'Part 2 · Cones (Lesson 31)' }, items: [
      // q05 · thông hiểu, đọc hình · l = 26; 260π.
      q('q05', 'compute', CC, 'Diện tích xung quanh của hình nón trong hình bằng bao nhiêu?', 'What is the lateral area of the cone in the picture?', [
        o('240π cm²', '240π cm²', 'Cách này nhân với chiều cao. Mặt xung quanh trải ra thành hình quạt có bán kính là đoạn nào?', 'This multiplies by the height. When the surface is laid flat, which length is the radius of the sector?'),   // lỗi: dùng h thay l
        o('520π cm²', '520π cm²', 'Số 2 có trong công thức của hình trụ. Con nhớ lại công thức của hình nón.', 'The factor 2 belongs to the cylinder. Recall the formula for the cone.'),   // lỗi: dùng 2πrl
        o('260π cm²', '260π cm²', 'Đường sinh dài 26 cm, nên diện tích là π · 10 · 26.', 'The slant height is 26 cm, so the area is π · 10 · 26.', true),
        o('800π cm²', '800π cm²', 'Con xem lại công thức. Có r² và số 1/3 là đang tính thể tích.', 'Check the formula. With r² and 1/3 you are finding the volume.')   // lỗi: tính (1/3)πr²h
      ], 'Đường sinh l = √(10² + 24²) = √676 = 26 (cm). Diện tích xung quanh là πrl = π · 10 · 26 = 260π (cm²).', 'The slant height is l = √(10² + 24²) = √676 = 26 (cm). The lateral area is πrl = π · 10 · 26 = 260π (cm²).', figCone),
      // q06 · vận dụng, đọc hình · 12 : 3 = 4.
      q('q06', 'connect', CC, 'Phễu hình nón đang đầy nước, cao 12 cm. Rót hết nước sang cốc hình trụ rỗng có đáy rộng bằng miệng phễu (xem hình). Nước trong cốc cao bao nhiêu? Bỏ qua bề dày của phễu và cốc.', 'The cone-shaped funnel is full of water and 12 cm high. All the water is poured into an empty cylindrical glass as wide as the funnel’s opening (see the picture). How high is the water in the glass? Ignore the thickness of the funnel and glass.', [
        o('4 cm', '4 cm', 'Hình nón chứa bằng 1/3 hình trụ cùng đáy, cùng chiều cao.', 'A cone holds 1/3 of a cylinder with the same base and height.', true),
        o('6 cm', '6 cm', 'Nhìn ngang thì tam giác bằng nửa hình chữ nhật, nhưng đây là khối. Con so hai công thức thể tích.', 'From the side a triangle is half of a rectangle, but these are solids. Compare the two volume formulas.'),   // lỗi: nghĩ nón bằng nửa trụ
        o('12 cm', '12 cm', 'Nếu nước cao như thế thì cốc và phễu chứa bằng nhau. Hình nào nhọn dần về một đầu?', 'Then the glass and the funnel would hold the same amount. Which one narrows to a point?'),   // lỗi: coi hai thể tích bằng nhau
        o('36 cm', '36 cm', 'Con làm ngược chiều rồi. Nước trong cốc thấp hơn hay cao hơn trong phễu?', 'This goes the wrong way. Should the water stand lower or higher than in the funnel?')   // lỗi: nhân 3 thay vì chia 3
      ], 'Gọi mực nước là x (cm). Lượng nước không đổi nên πr²x = (1/3)πr² · 12, suy ra x = 4 (cm). Bán kính không ảnh hưởng vì hai đáy bằng nhau.', 'Let the water be x (cm) high. The amount stays the same: πr²x = (1/3)πr² · 12, so x = 4 (cm). The radius does not matter because the two bases are equal.', figFunnel),
      // q07 · tìm lỗi · πrl phụ thuộc cả r.
      q('q07', 'find-error', CC, 'Hình nón A có bán kính đáy 3 cm, hình nón B có bán kính đáy 6 cm. Đường sinh của chúng đều dài 9 cm. Khoa nói: “Trải ra thì hai hình quạt có cùng bán kính, nên diện tích xung quanh bằng nhau.” Khoa sai ở đâu?', 'Cone A has base radius 3 cm and cone B has base radius 6 cm. Both have slant height 9 cm. Khoa says, “Laid flat, the two sectors have the same radius, so the lateral areas are equal.” Where is the mistake?', [
        o('Hai hình quạt có bán kính khác nhau', 'The two sectors have different radii', 'Bán kính hình quạt là đường sinh. Đường sinh của hai hình nón dài thế nào?', 'The radius of the sector is the slant height. How do the slant heights compare?'),   // lỗi: lẫn bán kính quạt với bán kính đáy
        o('Phải so chiều cao, không so đường sinh', 'Heights should be compared, not slant heights', 'Công thức πrl không có chiều cao. Con xem trong công thức còn đại lượng nào khác nhau.', 'There is no height in πrl. What else in the formula is different?'),   // lỗi: nghĩ diện tích theo chiều cao
        o('Hai mặt trải ra là hình tam giác, không phải hình quạt', 'Laid flat they are triangles, not sectors', 'Mép dưới của mặt nón là một đường cong. Trải ra thì nó thành cung tròn hay đoạn thẳng?', 'The lower edge of the cone is curved. Laid flat, does it become an arc or a straight line?'),   // lỗi: nghĩ mặt nón trải ra là tam giác
        o('Hai cung dài khác nhau nên hai hình quạt rộng khác nhau', 'The arcs differ in length, so the sectors differ in area', 'Cung của hình quạt bằng chu vi đáy: 6π cm và 12π cm.', 'The arc of the sector equals the base circumference: 6π cm and 12π cm.', true)
      ], 'Hai hình quạt có cùng bán kính 9 cm, phần này Khoa nói đúng. Nhưng cung dài 6π cm và 12π cm. Diện tích là π · 3 · 9 = 27π (cm²) và π · 6 · 9 = 54π (cm²).', 'Both sectors have radius 9 cm; that part is right. But the arcs are 6π cm and 12π cm long. The areas are π · 3 · 9 = 27π (cm²) and π · 6 · 9 = 54π (cm²).'),
      // q08 · vận dụng, đọc hình · 192π − 48π = 144π.
      q('q08', 'connect', CC, 'Khối gỗ hình trụ bị khoét một phần hình nón có cùng đáy với khối trụ. Hình vẽ là mặt cắt qua trục. Phần gỗ còn lại có thể tích bao nhiêu?', 'A cone with the same base as the cylinder is cut out of a cylindrical wooden block. The picture shows the cross-section through the axis. What volume of wood is left?', [
        o('48π cm³', '48π cm³', 'Đây là thể tích phần bị khoét đi. Đề hỏi phần nào?', 'This is the volume that was cut out. Which part is asked for?'),   // lỗi: trả lời phần hình nón
        o('144π cm³', '144π cm³', 'Khối trụ 192π cm³, bớt đi hình nón 48π cm³.', 'The cylinder is 192π cm³; take away the cone, 48π cm³.', true),
        o('240π cm³', '240π cm³', 'Khoét đi thì gỗ nhiều lên hay ít đi? Con xem lại phép tính cuối.', 'After cutting, is there more wood or less? Check the last step.'),   // lỗi: cộng thay vì trừ
        o('120π cm³', '120π cm³', 'Cách này coi hình nón bằng nửa hình trụ cùng đáy, cùng chiều cao. Con xem lại phân số trong công thức.', 'This takes a cone as half of the matching cylinder. Check the fraction in the formula.')   // lỗi: nón bằng nửa trụ
      ], 'Bán kính đáy 4 cm. Khối trụ: π · 4² · 12 = 192π (cm³). Phần khoét: (1/3)π · 4² · 9 = 48π (cm³). Còn lại 192π − 48π = 144π (cm³).', 'The base radius is 4 cm. Cylinder: π · 4² · 12 = 192π (cm³). Cut out: (1/3)π · 4² · 9 = 48π (cm³). Left: 192π − 48π = 144π (cm³).', figHollow)
    ] },
    { title: { vi: 'Phần 3 · Hình cầu (Bài 32)', en: 'Part 3 · Spheres (Lesson 32)' }, items: [
      // q09 · nhận biết · nửa hình tròn quanh đường kính.
      q('q09', 'explain', SP, 'Quay hình nào một vòng thì được một hình cầu?', 'Which shape, turned once around the given line, makes a solid sphere?', [
        o('Nửa hình tròn, quay quanh đường kính của nó', 'A half disc, turned about its diameter', 'Mỗi điểm trên nửa đường tròn cách tâm một khoảng R, khi quay vẫn cách tâm như thế.', 'Every point of the half circle is R from the centre and stays so as it turns.', true),
        o('Một phần tư hình tròn, quay quanh một bán kính ở mép', 'A quarter disc, turned about one of its straight edges', 'Con hình dung mép còn lại quét ra một mặt phẳng. Khối này có đủ cả phần dưới không?', 'Picture the other straight edge sweeping out a flat face. Is the lower part there?'),   // lỗi: chỉ được nửa hình cầu
        o('Tam giác vuông, quay quanh một cạnh góc vuông', 'A right triangle, turned about one of its legs', 'Khối này có một đỉnh nhọn. Con nhớ lại tên của nó.', 'This solid has a sharp point. Recall its name.'),   // lỗi: lẫn với hình nón
        o('Hình vuông, quay quanh một cạnh của nó', 'A square, turned about one of its sides', 'Khối này có hai đáy phẳng. Con nhớ lại tên của nó.', 'This solid has two flat bases. Recall its name.')   // lỗi: lẫn với hình trụ
      ], 'Quay nửa hình tròn một vòng quanh đường kính thì được hình cầu. Một phần tư hình tròn cho nửa hình cầu, tam giác vuông cho hình nón, hình vuông cho hình trụ.', 'A half disc turned about its diameter makes a sphere. The quarter disc makes a hemisphere, the right triangle a cone and the square a cylinder.'),
      // q10 · thông hiểu · R³ = 972 · 3/4 = 729.
      q('q10', 'compute', SP, 'Hình cầu có thể tích 972π cm³. Bán kính của hình cầu bằng bao nhiêu?', 'A sphere has volume 972π cm³. What is its radius?', [
        o('27 cm', '27 cm', 'Từ R³ = 729 phải lấy căn bậc ba. Con thử tính 27³ xem.', 'From R³ = 729 you need the cube root. Try working out 27³.'),   // lỗi: lấy căn bậc hai của 729
        o('18 cm', '18 cm', 'Số này là đường kính. Con đọc lại câu hỏi.', 'This is the diameter. Read the question again.'),   // lỗi: trả lời đường kính
        o('9 cm', '9 cm', 'R³ = 972 · 3 : 4 = 729 = 9³.', 'R³ = 972 · 3 : 4 = 729 = 9³.', true),
        o('243 cm', '243 cm', 'Cách này lấy R³ chia cho 3. Con tìm số mà nhân ba lần với chính nó thì được 729.', 'This divides R³ by 3. Look for the number that gives 729 when used as a factor three times.')   // lỗi: 729 : 3
      ], '(4/3)πR³ = 972π nên R³ = 972 · 3/4 = 729. Vì 9³ = 729 nên R = 9 (cm).', '(4/3)πR³ = 972π, so R³ = 972 · 3/4 = 729. Since 9³ = 729, R = 9 (cm).'),
      // q11 · tìm lỗi · k³ = 125.
      q('q11', 'find-error', SP, 'Bán kính một quả bóng tăng gấp 5 lần. Huy viết: “Diện tích mặt cầu tăng gấp 25 lần, vậy thể tích cũng tăng gấp 25 lần.” Nhận xét nào đúng?', 'The radius of a ball becomes 5 times as large. Huy writes, “The surface area becomes 25 times as large, so the volume also becomes 25 times as large.” Which comment is right?', [
        o('Cả hai ý đều đúng, vì công thức nào cũng có 4π', 'Both parts are right: each formula contains 4π', 'Con xem số mũ của R trong hai công thức. Chúng có giống nhau không?', 'Look at the power of R in each formula. Are they the same?'),   // lỗi: chỉ nhìn hệ số chung
        o('Ý về diện tích đúng, thể tích phải gấp 125 lần', 'The area part is right; the volume is 125 times as large', 'Diện tích đi với R² nên gấp 5², thể tích đi với R³ nên gấp 5³.', 'Area goes with R², so 5² times; volume goes with R³, so 5³ times.', true),
        o('Ý về thể tích đúng, diện tích chỉ gấp 5 lần', 'The volume part is right; the area is only 5 times as large', 'Con thử với R = 1 rồi R = 5, tính 4πR² trong hai trường hợp.', 'Try R = 1 and then R = 5, and work out 4πR² each time.'),   // lỗi: coi diện tích tỉ lệ với R
        o('Cả hai ý đều sai, vì đại lượng nào cũng chỉ gấp 5 lần', 'Both parts are wrong: everything is just 5 times as large', 'Chỉ các độ dài như đường kính mới gấp 5 lần. Diện tích đo theo mấy chiều?', 'Only lengths such as the diameter are 5 times as large. In how many directions is area measured?')   // lỗi: coi mọi đại lượng tỉ lệ với R
      ], 'Diện tích mới là 4π(5R)² = 25 · 4πR², gấp 25 lần. Thể tích mới là (4/3)π(5R)³ = 125 · (4/3)πR³, gấp 125 lần.', 'The new area is 4π(5R)² = 25 · 4πR², 25 times as large. The new volume is (4/3)π(5R)³ = 125 · (4/3)πR³, 125 times as large.'),
      // q12 · thông hiểu, đọc hình · R = 4; 64π.
      q('q12', 'connect', SP, 'Quả cầu nằm khít trong hộp hình lập phương cạnh 8 cm, chạm cả sáu mặt (hình nhìn thẳng). Diện tích mặt cầu bằng bao nhiêu?', 'A ball fits tightly in a cubic box with 8 cm edges, touching all six faces (front view shown). What is the surface area of the ball?', [
        o('256π cm²', '256π cm²', 'Cách này lấy 8 cm làm bán kính. Trên hình, 8 cm là đoạn nào của quả cầu?', 'This takes 8 cm as the radius. What is the 8 cm in the ball?'),   // lỗi: lấy đường kính làm R
        o('16π cm²', '16π cm²', 'Đây là diện tích hình tròn nhìn thấy trên hình. Mặt cầu gồm mấy hình tròn như thế?', 'This is the area of the disc you see. How many such discs cover the sphere?'),   // lỗi: dùng πR²
        o('32π cm²', '32π cm²', 'Đây mới là một nửa mặt cầu. Con xem lại hệ số trong công thức.', 'This is only half of the sphere. Check the number in the formula.'),   // lỗi: dùng 2πR²
        o('64π cm²', '64π cm²', 'Bán kính bằng nửa cạnh hộp: 4π · 4².', 'The radius is half the edge of the box: 4π · 4².', true)
      ], 'Quả cầu chạm hai mặt đối diện nên đường kính bằng cạnh hộp, 8 cm. R = 4 cm, S = 4πR² = 4π · 16 = 64π (cm²).', 'The ball touches opposite faces, so its diameter equals the edge, 8 cm. R = 4 cm and S = 4πR² = 4π · 16 = 64π (cm²).', figBox),
      // q13 · đời sống, đọc hình · 30π + 18π = 48π.
      q('q13', 'real-world', SP, 'Giả sử một cây kem ốc quế đầy kem: phần dưới là hình nón, phần trên là nửa hình cầu như hình. Bỏ qua bề dày vỏ bánh. Thể tích kem là bao nhiêu?', 'Suppose an ice cream cornet is full: a cone below and a hemisphere on top, as shown. Ignore the thickness of the wafer. What is the volume of ice cream?', [
        o('48π cm³', '48π cm³', 'Hình nón 30π cm³ cộng nửa hình cầu 18π cm³.', 'The cone, 30π cm³, plus the hemisphere, 18π cm³.', true),
        o('66π cm³', '66π cm³', 'Cách này cộng cả một hình cầu. Phần kem phía trên có tròn đủ không?', 'This adds a whole sphere. Is the top part a full ball?'),   // lỗi: quên chia đôi hình cầu
        o('30π cm³', '30π cm³', 'Đây mới là phần kem trong ốc quế. Còn phần nhô lên thì sao?', 'This is only the ice cream inside the cone. What about the part on top?'),   // lỗi: bỏ sót nửa hình cầu
        o('108π cm³', '108π cm³', 'Phần dưới nhọn dần, không phải hình trụ. Con xem lại công thức của hình nón.', 'The lower part narrows to a point; it is not a cylinder. Check the formula for a cone.')   // lỗi: quên 1/3: 90 + 18
      ], 'Hình nón: (1/3)π · 3² · 10 = 30π (cm³). Nửa hình cầu: (4/3)π · 3³ : 2 = 18π (cm³). Tổng cộng 48π (cm³), khoảng 151 cm³.', 'Cone: (1/3)π · 3² · 10 = 30π (cm³). Hemisphere: (4/3)π · 3³ : 2 = 18π (cm³). Altogether 48π (cm³), about 151 cm³.', figIce),
      // q14 · vận dụng · (12/2)³ = 216.
      q('q14', 'real-world', SP, 'Giả sử người ta nung chảy một quả cầu thép đặc bán kính 12 cm để đúc các viên bi bán kính 2 cm. Không tính hao hụt, đúc được bao nhiêu viên bi?', 'Suppose a solid steel ball of radius 12 cm is melted to cast small balls of radius 2 cm. With no loss, how many small balls can be made?', [
        o('6', '6', 'Cách này so hai bán kính. Lượng thép là thể tích, con so hai thể tích.', 'This compares the radii. The amount of steel is a volume, so compare the volumes.'),   // lỗi: 12 : 2
        o('36', '36', 'Cách này so hai diện tích mặt cầu. Đúc bi thì lượng thép giữ nguyên, đó là đại lượng nào?', 'This compares the surface areas. In casting, the amount of steel is kept. Which quantity is that?'),   // lỗi: (12 : 2)²
        o('216', '216', 'Bán kính gấp 6 lần thì thể tích gấp 6³ lần.', 'The radius is 6 times as large, so the volume is 6³ times as large.', true),
        o('864', '864', 'Con xem lại phép chia. Hệ số 4 có ở cả hai thể tích nên phải rút gọn.', 'Check the division. The 4 is in both volumes, so it cancels.')   // lỗi: 1 728 · 4 : 8
      ], 'Quả cầu lớn: (4/3)π · 12³. Mỗi viên bi: (4/3)π · 2³. Số viên bi là 12³ : 2³ = 1 728 : 8 = 216.', 'Large ball: (4/3)π · 12³. Each small ball: (4/3)π · 2³. The number is 12³ : 2³ = 1 728 : 8 = 216.'),
      // q15 · vận dụng · 2 826 : 900 = 3,14 ⇒ 4.
      q('q15', 'real-world', SP, 'Giả sử một đèn lồng có dạng hình cầu, đường kính 30 cm. Bọc kín mặt đèn bằng các tờ giấy, mỗi tờ rộng 900 cm², cắt ghép không thừa. Cần ít nhất bao nhiêu tờ (lấy π ≈ 3,14)?', 'Suppose a lantern is a sphere 30 cm in diameter. Its surface is covered with sheets of paper of 900 cm² each, cut and fitted with no waste. At least how many sheets are needed (take π ≈ 3.14)?', [
        o('3', '3', 'Ba tờ được 2 700 cm². Con so với diện tích mặt cầu xem đã kín chưa.', 'Three sheets make 2 700 cm². Compare with the area of the sphere. Is it covered?'),   // lỗi: làm tròn xuống
        o('4', '4', 'Mặt đèn rộng khoảng 2 826 cm², hơn ba tờ một chút.', 'The surface is about 2 826 cm², a little more than three sheets.', true),
        o('13', '13', 'Có thể cách này lấy 30 cm làm bán kính. Con đọc lại đề.', 'Perhaps this takes 30 cm as the radius. Read the question again.'),   // lỗi: R = 30
        o('16', '16', 'Có thể cách này tính thể tích. Giấy bọc bên ngoài thì cần đại lượng nào?', 'Perhaps this uses the volume. Which quantity do you need for paper on the outside?')   // lỗi: dùng thể tích 14 130
      ], 'R = 15 cm, S = 4πR² ≈ 4 · 3,14 · 225 = 2 826 (cm²). Vì 2 826 : 900 = 3,14 nên 3 tờ chưa đủ, phải có 4 tờ.', 'R = 15 cm, S = 4πR² ≈ 4 · 3.14 · 225 = 2 826 (cm²). Since 2 826 : 900 = 3.14, 3 sheets are not enough; 4 are needed.')
    ] },
    { title: { vi: 'Phần 4 · Ôn học kỳ 2 (Chương VI–IX)', en: 'Part 4 · Review of semester 2 (Chapters VI–IX)' }, items: [
      // q16 · ôn Chương VI · a = 2/16 = 1/8; 144/8 = 18.
      q('q16', 'connect', 'm9-parabola', 'Parabol trong hình là đồ thị của hàm số y = ax². Điểm nào cũng thuộc parabol này?', 'The parabola in the picture is the graph of y = ax². Which point is also on it?', [
        o('(−12; −18)', '(−12, −18)', 'Con xem lại dấu của y. Parabol này nằm phía nào của trục Ox?', 'Check the sign of y. On which side of the x-axis is this parabola?'),   // lỗi: x âm thì y âm
        o('(12; 6)', '(12, 6)', 'Cách này coi y tỉ lệ thuận với x: x gấp 3 thì y gấp 3. Ở đây x được bình phương.', 'This treats y as proportional to x: 3 times x gives 3 times y. Here x is squared.'),   // lỗi: tỉ lệ thuận
        o('(8; 32)', '(8, 32)', 'Cách này lấy a = 2 : 4. Trong công thức, a nhân với x hay với x²?', 'This takes a = 2 : 4. In the formula, is a multiplied by x or by x²?'),   // lỗi: a = 1/2
        o('(−12; 18)', '(−12, 18)', 'a = 2 : 16 = 1/8, và (1/8) · 144 = 18.', 'a = 2 : 16 = 1/8, and (1/8) · 144 = 18.', true)
      ], 'Điểm (4; 2) thuộc parabol nên 2 = 16a, a = 1/8. Tại x = −12 thì y = 144/8 = 18, tại x = 12 cũng vậy. Tại x = 8 thì y = 8.', 'The point (4, 2) is on the parabola, so 2 = 16a and a = 1/8. At x = −12, y = 144/8 = 18, and the same at x = 12. At x = 8, y = 8.', figPara),
      // q17 · ôn Chương VI · 13 − 22 = −9.
      q('q17', 'compute', 'm9-vieta', 'Phương trình x² − 13x + 22 = 0 có hai nghiệm x₁, x₂. Giá trị của x₁ + x₂ − x₁x₂ bằng bao nhiêu?', 'The equation x² − 13x + 22 = 0 has roots x₁ and x₂. What is x₁ + x₂ − x₁x₂?', [
        o('−9', '−9', 'Tổng là 13, tích là 22.', 'The sum is 13 and the product is 22.', true),
        o('−35', '−35', 'Con xem lại tổng hai nghiệm. Ở đây b = −13, vậy −b/a mang dấu gì?', 'Check the sum of the roots. Here b = −13, so what sign has −b/a?'),   // lỗi: tổng = −13
        o('9', '9', 'Con xem lại thứ tự phép trừ: lấy tổng trừ tích, hay tích trừ tổng?', 'Check the order: is it the sum minus the product, or the product minus the sum?'),   // lỗi: 22 − 13
        o('35', '35', 'Cách này cộng tích vào tổng. Con đọc lại dấu trước x₁x₂.', 'This adds the product to the sum. Read the sign before x₁x₂ again.')   // lỗi: 13 + 22
      ], 'Theo định lí Viète, x₁ + x₂ = 13 và x₁x₂ = 22. Vậy x₁ + x₂ − x₁x₂ = 13 − 22 = −9. Thử lại với hai nghiệm 2 và 11: 2 + 11 − 22 = −9.', 'By Vieta’s formulas, x₁ + x₂ = 13 and x₁x₂ = 22. So x₁ + x₂ − x₁x₂ = 13 − 22 = −9. Check with the roots 2 and 11: 2 + 11 − 22 = −9.'),
      // q18 · ôn Chương VI · x(x + 1) = 812 ⇒ 28.
      q('q18', 'real-world', 'm9-quadratic-problems', 'Mở một cuốn sách ra, tích số trang của hai trang liền nhau trước mặt là 812. Trang có số **nhỏ hơn** là trang bao nhiêu?', 'An open book shows two consecutive page numbers whose product is 812. What is the **smaller** page number?', [
        o('29', '29', 'Số này là trang lớn hơn. Con đọc lại xem đề hỏi trang nào.', 'This is the larger page number. Read again which one is asked for.'),   // lỗi: trả lời trang lớn; hoặc bỏ dấu của −29
        o('57', '57', 'Số này mới là √Δ. Con thay tiếp vào công thức nghiệm.', 'This is only √Δ. Put it into the formula for the roots.'),   // lỗi: dừng ở √Δ
        o('28', '28', 'x(x + 1) = 812 có nghiệm nguyên dương 28, và 28 · 29 = 812.', 'x(x + 1) = 812 has the positive whole root 28, and 28 · 29 = 812.', true),
        o('406', '406', 'Cách này chia đôi tích. Hai số liền nhau nhân lại, không phải cộng lại.', 'This halves the product. The two numbers are multiplied, not added.')   // lỗi: 812 : 2
      ], 'Gọi số trang nhỏ hơn là x (x ∈ ℕ*). x(x + 1) = 812 nên x² + x − 812 = 0. Δ = 1 + 3 248 = 3 249 = 57², x = 28 hoặc x = −29. Loại −29, vậy x = 28.', 'Let the smaller number be x (a positive whole number). x(x + 1) = 812, so x² + x − 812 = 0. Δ = 1 + 3 248 = 3 249 = 57², x = 28 or x = −29. Reject −29, so x = 28.'),
      // q19 · ôn Chương VII · 50% của 20 = 10.
      q('q19', 'compute', 'm9-frequency', 'Giả sử một đội bóng đã đá 20 trận. Bảng ghi tần số tương đối của số bàn thắng mỗi trận. Đội ghi được từ 2 bàn trở lên trong bao nhiêu trận?', 'Suppose a football team has played 20 matches. The table shows the relative frequency of goals scored per match. In how many matches did the team score 2 or more goals?', [
        o('50', '50', 'Đây là số phần trăm. Đội mới đá 20 trận, con đổi ra số trận.', 'This is a percentage. The team played only 20 matches; turn it into matches.'),   // lỗi: đọc phần trăm thành số trận
        o('10', '10', 'Hai cột cuối chiếm 50%, và 50% của 20 trận là 10 trận.', 'The last two columns make 50%, and 50% of 20 matches is 10 matches.', true),
        o('7', '7', 'Đây mới là các trận ghi đúng 2 bàn. “Từ 2 trở lên” còn gồm cột nào?', 'This is only the matches with exactly 2 goals. Which other column does “2 or more” include?'),   // lỗi: chỉ lấy cột 2
        o('3', '3', 'Đây mới là các trận ghi 3 bàn. “Từ 2 trở lên” có tính số 2 không?', 'This is only the matches with 3 goals. Does “2 or more” include 2?')   // lỗi: hiểu là lớn hơn 2
      ], 'Từ 2 bàn trở lên chiếm 35% + 15% = 50%. Số trận là 20 · 50% = 10.', '2 or more goals make 35% + 15% = 50%. That is 20 · 50% = 10 matches.', figGoals),
      // q20 · ôn Chương VIII · (2 · 5)/(5 · 10) = 1/5.
      q('q20', 'compute', 'm9-sample-space', 'Mã một ngăn tủ gồm một chữ cái trong A, B, C, D, E rồi đến một chữ số từ 0 đến 9. Máy chọn ngẫu nhiên một mã. Xác suất để mã có chữ cái là A hoặc E và chữ số là số chẵn bằng bao nhiêu?', 'A locker code is one letter from A, B, C, D, E followed by one digit from 0 to 9. A machine picks a code at random. What is the probability that the letter is A or E and the digit is even?', [
        o('7/15', '7/15', 'Cách này cộng số chữ cái với số chữ số. Mỗi chữ cái ghép được với mấy chữ số?', 'This adds the letters and the digits. How many digits go with each letter?'),   // lỗi: (2 + 5)/(5 + 10)
        o('2/5', '2/5', 'Cách này mới xét chữ cái. Chữ số còn phải là số chẵn nữa.', 'This looks only at the letter. The digit must also be even.'),   // lỗi: bỏ điều kiện chữ số
        o('1/2', '1/2', 'Cách này mới xét chữ số. Chữ cái còn phải là A hoặc E nữa.', 'This looks only at the digit. The letter must also be A or E.'),   // lỗi: bỏ điều kiện chữ cái
        o('1/5', '1/5', 'Có 50 mã, trong đó 2 · 5 = 10 mã thoả mãn.', 'There are 50 codes, and 2 · 5 = 10 of them fit.', true)
      ], 'Có 5 · 10 = 50 mã đồng khả năng. Chữ số chẵn là 0, 2, 4, 6, 8, nên có 2 · 5 = 10 mã thoả mãn. Xác suất là 10/50 = 1/5.', 'There are 5 · 10 = 50 equally likely codes. The even digits are 0, 2, 4, 6, 8, so 2 · 5 = 10 codes fit. The probability is 10/50 = 1/5.'),
      // q21 · ôn Chương IX · ∠A = 97; ∠C = 83.
      q('q21', 'connect', 'm9-cyclic-quad', 'Tứ giác ABCD nội tiếp đường tròn, ∠ABD = 35° và ∠ADB = 48° (xem hình). Góc BCD bằng bao nhiêu độ?', 'Quadrilateral ABCD is inscribed in a circle, with ∠ABD = 35° and ∠ADB = 48° (see the picture). What is angle BCD?', [
        o('83°', '83°', '∠BAD = 180° − 35° − 48° = 97°, và góc BCD đối với góc này.', '∠BAD = 180° − 35° − 48° = 97°, and angle BCD is opposite it.', true),
        o('97°', '97°', 'Đây là góc BAD. Con dùng tiếp quan hệ giữa hai góc đối.', 'This is angle BAD. Now use the relation between opposite angles.'),   // lỗi: dừng ở góc A
        o('132°', '132°', 'Cách này lấy 180° trừ 48°. Góc ADB chỉ là một phần của góc D, mà D cũng không đối với C.', 'This takes 48° from 180°. Angle ADB is only part of angle D, and D is not opposite C.'),   // lỗi: 180 − 48
        o('145°', '145°', 'Cách này lấy 180° trừ 35°. Góc ABD chỉ là một phần của góc B, mà B cũng không đối với C.', 'This takes 35° from 180°. Angle ABD is only part of angle B, and B is not opposite C.')   // lỗi: 180 − 35
      ], 'Trong tam giác ABD, ∠BAD = 180° − 35° − 48° = 97°. ABCD nội tiếp nên ∠BCD = 180° − 97° = 83°.', 'In triangle ABD, ∠BAD = 180° − 35° − 48° = 97°. ABCD is cyclic, so ∠BCD = 180° − 97° = 83°.', figQuad),
      // q22 · ôn Chương IX · cạnh bằng R ⇒ góc ở tâm 60 ⇒ 6 cạnh.
      q('q22', 'explain', 'm9-regular-polygons', 'Một đa giác đều có độ dài cạnh đúng bằng bán kính đường tròn đi qua các đỉnh của nó. Đó là đa giác nào?', 'A regular polygon has sides exactly as long as the radius of the circle through its vertices. Which polygon is it?', [
        o('Tam giác đều', 'An equilateral triangle', 'Góc ở tâm của hình này là 120°. Tam giác nối tâm với hai đỉnh kề nhau có đều không?', 'Its central angle is 120°. Is the triangle joining the centre to two neighbouring vertices equilateral?'),   // lỗi: thấy "bằng nhau" thì nghĩ tam giác đều
        o('Lục giác đều', 'A regular hexagon', 'Tam giác nối tâm với hai đỉnh kề nhau là tam giác đều, góc ở tâm 60°.', 'The centre and two neighbouring vertices make an equilateral triangle, with a 60° central angle.', true),
        o('Hình vuông', 'A square', 'Góc ở tâm của hình này là 90°. Cạnh đối diện góc 90° có bằng hai cạnh kia không?', 'Its central angle is 90°. Is the side opposite a 90° angle equal to the other two?'),   // lỗi: lẫn cạnh với nửa đường chéo
        o('Bát giác đều', 'A regular octagon', 'Góc ở tâm của hình này là 45°. Cạnh đối diện góc ấy dài hơn hay ngắn hơn bán kính?', 'Its central angle is 45°. Is the side opposite it longer or shorter than the radius?')   // lỗi: đoán theo hình gần tròn
      ], 'Gọi O là tâm, AB là một cạnh. OA = OB = AB nên tam giác OAB đều, ∠AOB = 60°. Số cạnh là 360 : 60 = 6.', 'Let O be the centre and AB a side. OA = OB = AB, so triangle OAB is equilateral and ∠AOB = 60°. The number of sides is 360 : 60 = 6.')
    ] }
  ];

  /* ---------- tự luận: lời giải từng bước kèm điểm từng ý ---------- */
  var written = [
    // tl1 · 90π − 36π = 54π ≈ 169,6; 60π + 36π = 96π ≈ 301,4
    { id: 'tl1', points: 1.5, review: SP,
      prompt: { vi: '**Bài 1** (1,5 điểm). Giả sử từ một khối gỗ hình trụ có đường kính đáy 6 cm, cao 10 cm, bác thợ khoét ở mỗi đầu một nửa hình cầu có đường kính 6 cm. Hình vẽ là mặt cắt qua trục. Lấy π ≈ 3,14 và làm tròn kết quả đến hàng phần mười.\na) Tính thể tích phần gỗ còn lại.\nb) Bác sơn kín toàn bộ bề mặt của khối gỗ sau khi khoét, kể cả hai chỗ lõm. Tính diện tích cần sơn.',
        en: '**Problem 1** (1.5 points). Suppose a carpenter starts with a wooden cylinder of base diameter 6 cm and height 10 cm, and hollows out a hemisphere of diameter 6 cm at each end. The picture is the cross-section through the axis. Take π ≈ 3.14 and round the results to one decimal place.\na) Find the volume of wood that is left.\nb) The whole surface of the finished block is painted, including the two hollows. Find the area to be painted.' },
      solution: { vi: '• a) Bán kính r = 6 : 2 = 3 (cm). Thể tích khối trụ là π · 3² · 10 = 90π (cm³) (0,25 điểm)\n• Hai nửa hình cầu ghép thành một hình cầu, thể tích (4/3)π · 3³ = 36π (cm³) (0,25 điểm)\n• Phần gỗ còn lại: 90π − 36π = 54π ≈ 169,6 (cm³) (0,25 điểm)\n• b) Mặt xung quanh của khối trụ: 2π · 3 · 10 = 60π (cm²) (0,25 điểm)\n• Hai mặt đáy bị khoét hết, thay bằng hai nửa mặt cầu, tổng diện tích 4π · 3² = 36π (cm²) (0,25 điểm)\n• Diện tích cần sơn: 60π + 36π = 96π ≈ 301,4 (cm²) (0,25 điểm)\n• Tự chấm: đủ cả hai câu là **Đúng hết**; đúng một câu, hoặc ở câu b trừ đi thay vì cộng thêm hai chỗ lõm, là **Đúng một phần**; chưa tính được thể tích khối trụ và hình cầu là **Chưa đúng**.',
        en: '• a) The radius is r = 6 : 2 = 3 (cm). The cylinder has volume π · 3² · 10 = 90π (cm³) (0.25 pts)\n• The two hemispheres make one sphere, volume (4/3)π · 3³ = 36π (cm³) (0.25 pts)\n• Wood left: 90π − 36π = 54π ≈ 169.6 (cm³) (0.25 pts)\n• b) Lateral area of the cylinder: 2π · 3 · 10 = 60π (cm²) (0.25 pts)\n• The two flat ends are completely hollowed out and replaced by two half spheres, total area 4π · 3² = 36π (cm²) (0.25 pts)\n• Area to be painted: 60π + 36π = 96π ≈ 301.4 (cm²) (0.25 pts)\n• Mark yourself: both parts done is **All right**; one part right, or the hollows subtracted instead of added in part b, is **Partly right**; the volumes of the cylinder and sphere not found is **Not yet right**.' },
      figure: figSpool },
    // tl2 · x²/2 = x + 4 ⇒ x = 4, −2; A(−2; 2), B(4; 8); 30 − 2 − 16 = 12
    { id: 'tl2', points: 1.5, review: 'm9-quadratic',
      prompt: { vi: '**Bài 2** (1,5 điểm). Parabol y = (1/2)x² và đường thẳng y = x + 4 cắt nhau tại hai điểm A, B, trong đó A có hoành độ âm (xem hình).\na) Vì sao hoành độ của A và B là nghiệm của phương trình x² − 2x − 8 = 0? Tìm toạ độ của A và B.\nb) Kẻ AH và BK vuông góc với trục Ox (H, K thuộc Ox). Tính diện tích hình thang AHKB, rồi tính diện tích tam giác OAB (đơn vị diện tích).',
        en: '**Problem 2** (1.5 points). The parabola y = (1/2)x² and the line y = x + 4 meet at two points A and B, where A has a negative x value (see the picture).\na) Why are the x values of A and B the roots of x² − 2x − 8 = 0? Find the coordinates of A and B.\nb) Draw AH and BK perpendicular to the x-axis (H and K on the axis). Find the area of the trapezoid AHKB, then the area of triangle OAB, in square units.' },
      solution: { vi: '• a) Tại điểm chung, hai công thức cho cùng một giá trị y nên (1/2)x² = x + 4, tức là x² − 2x − 8 = 0 (0,25 điểm)\n• Δ′ = 1 + 8 = 9, nên x = 1 + 3 = 4 hoặc x = 1 − 3 = −2 (0,25 điểm)\n• x = −2 thì y = 2, x = 4 thì y = 8. Vậy A(−2; 2), B(4; 8) (0,25 điểm)\n• b) AH = 2, BK = 8, HK = 2 + 4 = 6. Diện tích hình thang AHKB là (2 + 8) · 6 : 2 = 30 (0,25 điểm)\n• Diện tích tam giác OAH là 2 · 2 : 2 = 2, diện tích tam giác OBK là 4 · 8 : 2 = 16 (0,25 điểm)\n• Diện tích tam giác OAB là 30 − 2 − 16 = 12 (đơn vị diện tích) (0,25 điểm)\n• Tự chấm: đủ cả hai câu là **Đúng hết**; tìm đúng A và B nhưng chưa tính được diện tích tam giác là **Đúng một phần**; chưa giải được phương trình ở câu a là **Chưa đúng**.',
        en: '• a) At a common point both formulas give the same y, so (1/2)x² = x + 4, that is x² − 2x − 8 = 0 (0.25 pts)\n• Δ′ = 1 + 8 = 9, so x = 1 + 3 = 4 or x = 1 − 3 = −2 (0.25 pts)\n• x = −2 gives y = 2 and x = 4 gives y = 8. So A(−2, 2) and B(4, 8) (0.25 pts)\n• b) AH = 2, BK = 8, HK = 2 + 4 = 6. The trapezoid AHKB has area (2 + 8) · 6 : 2 = 30 (0.25 pts)\n• Triangle OAH has area 2 · 2 : 2 = 2 and triangle OBK has area 4 · 8 : 2 = 16 (0.25 pts)\n• Triangle OAB has area 30 − 2 − 16 = 12 (square units) (0.25 pts)\n• Mark yourself: both parts done is **All right**; A and B found but not the area of the triangle is **Partly right**; the equation in part a not solved is **Not yet right**.' },
      figure: figLineCurve }
  ];

  KL.mockExams.register({
    id: 'toan9-t5', course: 'toan9', grade: 9, month: 5, minutes: 45,
    title: { vi: 'Thi thử tháng 5 · Toán 9', en: 'May practice test · Grade 9 maths' },
    scope: { vi: 'Chương X · Hình trụ, hình nón, hình cầu (Bài 31–32) và ôn học kỳ 2 (Chương VI–IX)', en: 'Chapter X · Cylinders, cones and spheres (Lessons 31–32), and a review of semester 2 (Chapters VI–IX)' },
    intro: [{ vi: 'Trắc nghiệm 7 điểm, tự luận 3 điểm. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'Multiple choice: 7 points. Written problems: 3 points. Do the written ones on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
