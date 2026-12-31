/* Ôn tập kỹ năng Toán 7: 29 kỹ năng chưa có câu trong đề thi thử, mỗi kỹ năng 2 câu (1 thông hiểu, 1 vận dụng), 58 câu.
 * Câu do Gemini soạn, Claude rà: "Gemini sua tieng Viet/bai-thieu-cau-de/cau-de-toan7.md" (ngoài repo). Chữ chép y nguyên;
 * dòng "lỗi" của từng lựa chọn sai để ở chú thích cạnh lựa chọn đó.
 * Vì sao là bộ luyện, không chèn vào đề: đề tháng (exams/toan7-t1..t5) chỉ hỏi chương của tháng đó (học kỳ 2), còn 29 kỹ năng
 * này phần lớn là học kỳ 1; đề ôn cuối năm exams/toan7-hk2 đã có 24 câu, trần lớp 7 là 25 (js/mock-exams.js, LIMITS.old).
 * Tệp THUẦN DỮ LIỆU, cùng khuôn với drills/toan-ky-nang-them.js: mỗi bộ là một trang luyện (js/drills.js), mỗi kỹ năng một nhóm.
 * Hình: khung rộng 400, chữ cỡ 18 trở lên (như lessons/m7-rational, commit 0bae80e); số đo vẽ đúng; hình không ghi đáp án.
 * Gắn kỹ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-on-tap-toan7.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var INK = '#1e293b', SOFT = '#64748b', BLUE = '#2563eb', RED = '#dc2626', GREEN = '#16a34a', FILL = '#e0f2fe';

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
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function line(A, B, opt) {
    opt = opt || {};
    return '<line x1="' + f(A[0]) + '" y1="' + f(A[1]) + '" x2="' + f(B[0]) + '" y2="' + f(B[1]) + '" stroke="' + (opt.color || INK) + '" stroke-width="' + (opt.w || 3) + '"' +
      (opt.dash ? ' stroke-dasharray="7 6"' : '') + ' stroke-linecap="round"/>';
  }
  function text(P, s, opt) {
    opt = opt || {};
    return '<text x="' + f(P[0]) + '" y="' + f(P[1]) + '" text-anchor="' + (opt.anchor || 'middle') + '" font-size="' + (opt.size || 18) + '" font-weight="' + (opt.weight || 700) +
      '" fill="' + (opt.color || INK) + '"' + (opt.italic ? ' font-style="italic"' : '') + '>' + esc(s) + '</text>';
  }
  /** Chữ có tâm tại P (dời xuống 6 cho chữ cỡ 18 đứng giữa). */
  function label(P, s, opt) { return text([P[0], P[1] + 6], s, opt); }
  function poly(pts, opt) {
    opt = opt || {};
    return '<polygon points="' + pts.map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' ') + '" fill="' + (opt.fill || 'none') + '" stroke="' + (opt.color || INK) +
      '" stroke-width="' + (opt.w == null ? 3 : opt.w) + '" stroke-linejoin="round"/>';
  }
  function dot(P, r, color) { return '<circle cx="' + f(P[0]) + '" cy="' + f(P[1]) + '" r="' + (r || 4) + '" fill="' + (color || INK) + '"/>'; }
  /** Điểm cách C một khoảng r theo góc deg (độ, ngược chiều kim đồng hồ, 0° là bên phải). */
  function pt(C, r, deg) { var a = deg * Math.PI / 180; return [C[0] + r * Math.cos(a), C[1] - r * Math.sin(a)]; }
  /** Góc (độ) của tia V → P. */
  function dir(V, P) { return Math.atan2(-(P[1] - V[1]), P[0] - V[0]) * 180 / Math.PI; }
  function arc(C, r, a0, a1, opt) {
    opt = opt || {};
    while (a1 < a0) a1 += 360;
    var p0 = pt(C, r, a0), p1 = pt(C, r, a1), big = a1 - a0 > 180 ? 1 : 0, s = '';
    s += '<path d="M' + f(p0[0]) + ' ' + f(p0[1]) + ' A' + f(r) + ' ' + f(r) + ' 0 ' + big + ' 0 ' + f(p1[0]) + ' ' + f(p1[1]) + '" fill="none" stroke="' + (opt.color || BLUE) +
      '" stroke-width="' + (opt.w || 2.5) + '"/>';
    if (opt.tick) { var m = (a0 + a1) / 2; s += line(pt(C, r - 7, m), pt(C, r + 7, m), { color: opt.color || BLUE, w: 2.5 }); }
    if (opt.label) s += label(pt(C, opt.lr || r + 22, opt.la == null ? (a0 + a1) / 2 : opt.la), opt.label, { color: opt.color || BLUE });
    return s;
  }
  /** Cung góc trong (nhỏ hơn 180°) tại đỉnh V giữa hai tia V → P và V → Q. */
  function angle(V, P, Q, r, opt) {
    var a = dir(V, P), b = dir(V, Q), d = ((b - a) % 360 + 360) % 360;
    return d <= 180 ? arc(V, r, a, a + d, opt) : arc(V, r, b, b + 360 - d, opt);
  }
  /** n gạch nhỏ ở giữa đoạn PQ (kí hiệu hai đoạn bằng nhau). */
  function ticks(P, Q, n, color) {
    var M = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2], L = Math.hypot(Q[0] - P[0], Q[1] - P[1]), ux = (Q[0] - P[0]) / L, uy = (Q[1] - P[1]) / L, s = '';
    for (var i = 0; i < n; i++) {
      var k = (i - (n - 1) / 2) * 7, c = [M[0] + ux * k, M[1] + uy * k];
      s += line([c[0] - uy * 8, c[1] + ux * 8], [c[0] + uy * 8, c[1] - ux * 8], { w: 2.5, color: color || INK });
    }
    return s;
  }
  /** Kí hiệu góc vuông tại V (hai cạnh hướng về P và Q). */
  function right(V, P, Q, size) {
    size = size || 14;
    function u(T) { var L = Math.hypot(T[0] - V[0], T[1] - V[1]); return [(T[0] - V[0]) / L * size, (T[1] - V[1]) / L * size]; }
    var a = u(P), b = u(Q);
    return '<path d="M' + f(V[0] + a[0]) + ' ' + f(V[1] + a[1]) + ' L' + f(V[0] + a[0] + b[0]) + ' ' + f(V[1] + a[1] + b[1]) + ' L' + f(V[0] + b[0]) + ' ' + f(V[1] + b[1]) +
      '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  }
  function svg(h, body, altVi, altEn) {
    return { svg: '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img">' + body + '</svg>', alt: { vi: altVi, en: altEn } };
  }
  /** Nhãn đỉnh đặt ra xa trọng tâm G của hình. */
  function vlabel(P, G, s, k) { var dx = P[0] - G[0], dy = P[1] - G[1], m = (k || 20) / Math.hypot(dx, dy); return label([P[0] + dx * m, P[1] + dy * m], s, { size: 20 }); }
  function tri(A, B, C, names, opt) {
    opt = opt || {};
    var G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
    return poly([A, B, C], { fill: opt.fill || 'none' }) + vlabel(A, G, names[0]) + vlabel(B, G, names[1]) + vlabel(C, G, names[2]);
  }
  /** Tam giác có đáy BC nằm ngang (B bên trái), góc ở B là b°, góc ở C là c°: trả về đỉnh A. */
  function apex(B, C, b, c) {
    var tb = Math.tan(b * Math.PI / 180), tc = Math.tan(c * Math.PI / 180), L = C[0] - B[0], x = L * tc / (tb + tc);
    return [B[0] + x, B[1] - x * tb];
  }
  function mid(A, B) { return [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; }
  function dist(A, B) { return Math.hypot(A[0] - B[0], A[1] - B[1]); }
  function incenter(A, B, C) {
    var a = dist(B, C), b = dist(A, C), c = dist(A, B), s = a + b + c;
    return [(a * A[0] + b * B[0] + c * C[0]) / s, (a * A[1] + b * B[1] + c * C[1]) / s];
  }
  /** Các tia chung gốc O. rays: [[góc, nhãn, nét đứt]]; arcs: [[a0, a1, r, opt]]. */
  function rays(O, R, list, arcs) {
    var s = '';
    (arcs || []).forEach(function (a) { s += arc(O, a[2], a[0], a[1], a[3]); });
    list.forEach(function (r) { s += line(O, pt(O, R, r[0]), { dash: r[2] }); if (r[1]) s += label(pt(O, R + 16, r[0]), r[1], { italic: true, size: 20 }); });
    return s + dot(O, 4.5);
  }
  /** Hai đường thẳng (nằm ngang hoặc hơi nghiêng) bị đường c cắt. */
  function across(y1, y2, X, up, tilt) {
    var A = [X, y1], d = [-Math.cos(up * Math.PI / 180), Math.sin(up * Math.PI / 180)], t = (y2 - y1) / d[1], B = [X + d[0] * t, y2];
    var k = Math.tan((tilt || 0) * Math.PI / 180);
    function yb(x) { return y2 - (x - B[0]) * k; }
    var s = line([25, y1], [360, y1]) + line([25, yb(25)], [360, yb(360)]) + line([A[0] - d[0] * 70, y1 - d[1] * 70], [B[0] + d[0] * 60, y2 + d[1] * 60]);
    return { A: A, B: B, s: s, bEnd: [360, yb(360)] };
  }

  var FIG = {};

  /* ============ Hình của từng câu ============ */
  (function () {
    var x0 = 30, u = 55, y = 45, s = line([15, y], [380, y]) + poly([[390, y], [376, y - 7], [376, y + 7]], { fill: INK, w: 1 });
    for (var v = 0; v <= 6; v++) s += line([x0 + v * u, y - 9], [x0 + v * u, y + 9]) + text([x0 + v * u, y + 36], String(v));
    FIG['real-line-de1'] = svg(95, s, 'Trục số có các vạch 0, 1, 2, 3, 4, 5, 6; chưa đánh dấu √10.', 'A number line marked 0 to 6; the square root of 10 is not marked.');
  })();
  (function () {
    var O = [200, 120];
    FIG['ang-pair-de1'] = svg(240, rays(O, 105, [[180, 'x'], [0, 'y'], [125, 'z'], [305, 't']],
      [[125, 180, 34, { label: '55°', lr: 58 }], [0, 125, 46, { label: '?', color: RED, lr: 66 }]]) + label([O[0] + 2, O[1] + 26], 'O', { size: 20 }),
      'Hai đường thẳng xy và zt cắt nhau tại O, ∠xOz = 55°, ∠yOz chưa biết.', 'Lines xy and zt cross at O; angle xOz is 55 degrees, angle yOz is unknown.');
  })();
  (function () {
    var O = [200, 120];
    FIG['ang-pair-de2'] = svg(240, rays(O, 105, [[180, 'A'], [0, 'B'], [50, 'C'], [230, 'D']],
      [[50, 180, 34, { label: '130°', lr: 60, la: 115 }], [230, 360, 34, { label: '?', color: RED, lr: 56 }], [180, 230, 48, { label: '?', color: RED, lr: 66 }]]) + label(pt(O, 26, 22), 'O', { size: 20 }),
      'Hai đường thẳng AB và CD cắt nhau tại O, ∠AOC = 130°, ∠BOD và ∠AOD chưa biết.', 'Lines AB and CD cross at O; angle AOC is 130 degrees, angles BOD and AOD are unknown.');
  })();
  (function () {
    var O = [200, 195];
    FIG['ang-proof-de1'] = svg(240, rays(O, 150, [[180, 'x'], [0, 'y'], [140, 'z'], [75, 't']],
      [[140, 180, 52, { label: '40°', lr: 78 }], [75, 140, 64, { label: '65°', lr: 88 }], [0, 75, 52, { label: '?', color: RED, lr: 76 }]]) + label([O[0], O[1] + 26], 'O', { size: 20 }),
      'Đường thẳng xy, hai tia Oz, Ot cùng phía: ∠xOz = 40°, ∠zOt = 65°, ∠tOy chưa biết.', 'Line xy with rays Oz and Ot on one side: angle xOz is 40 degrees, angle zOt is 65 degrees, angle tOy is unknown.');
  })();
  (function () {
    var O = [140, 200];
    FIG['ang-proof-de2'] = svg(240, rays(O, 170, [[0, 'x'], [120, 'y'], [45, 'z']],
      [[0, 45, 58, { label: '45°', lr: 84 }], [0, 120, 110, { label: '120°', lr: 132, la: 90, color: GREEN }]]) + label([O[0] - 4, O[1] + 28], 'O', { size: 20 }),
      'Góc xOy bằng 120°, tia Oz nằm trong góc, ∠xOz = 45°.', 'Angle xOy is 120 degrees; ray Oz lies inside it with angle xOz of 45 degrees.');
  })();
  (function () {
    var O = [200, 200];
    FIG['ang-bisect-de1'] = svg(240, rays(O, 160, [[0, 'A'], [80, 'B'], [160, 'C']],
      [[0, 80, 52, { label: '80°', lr: 76 }], [80, 160, 52, { label: '80°', lr: 76 }]]) + label([O[0], O[1] + 28], 'O', { size: 20 }),
      'Tia OA, OB, OC chung gốc O: ∠AOB = 80°, ∠BOC = 80°, tia OC nằm ngoài góc AOB.', 'Rays OA, OB, OC from O: angle AOB is 80 degrees, angle BOC is 80 degrees, ray OC lies outside angle AOB.');
  })();
  (function () {
    var O = [200, 195];
    FIG['ang-bisect-de2'] = svg(240, rays(O, 155, [[180, 'x'], [0, 'z'], [70, 'y'], [35, 't', true]],
      [[70, 180, 46, { label: '110°', lr: 72 }], [0, 35, 62, { color: RED, tick: true }], [35, 70, 62, { color: RED, tick: true }]]) + label([O[0], O[1] + 28], 'O', { size: 20 }),
      'Đường thẳng xz, tia Oy với ∠xOy = 110°; tia Ot chia ∠yOz thành hai góc bằng nhau.', 'Line xz with ray Oy, angle xOy is 110 degrees; ray Ot splits angle yOz into two equal angles.');
  })();
  /* Đánh số góc quanh một giao điểm: 1 trên trái, 2 trên phải, 3 dưới phải, 4 dưới trái (theo chiều kim đồng hồ). */
  function numbers(V, up, r) {
    var mids = [(up + 180) / 2, up / 2, (360 + up + 180) / 2, (180 + up + 180) / 2];
    return mids.map(function (m, i) { return label(pt(V, r || 26, m), String(i + 1), { color: SOFT }); }).join('');
  }
  (function () {
    var g = across(70, 175, 165, 121), s = g.s;
    s += numbers(g.A, 121) + numbers(g.B, 121) + dot(g.A) + dot(g.B);
    s += label(pt(g.A, 48, 95), 'A', { size: 20 }) + label(pt(g.B, 50, 275), 'B', { size: 20 });
    s += label([377, 70], 'a', { italic: true, size: 20 }) + label([377, 175], 'b', { italic: true, size: 20 }) + label([118, 18], 'c', { italic: true, size: 20 });
    FIG['par-pairs-de1'] = svg(240, s, 'Đường thẳng c cắt a tại A, cắt b tại B; các góc quanh A và B đánh số 1, 2, 3, 4 theo chiều kim đồng hồ, bắt đầu từ góc trên bên trái.',
      'Line c cuts a at A and b at B; the angles at A and at B are numbered 1 to 4 clockwise from the top left.');
  })();
  function chevron(P) { return '<path d="M' + f(P[0] - 6) + ' ' + f(P[1] - 7) + ' L' + f(P[0] + 4) + ' ' + f(P[1]) + ' L' + f(P[0] - 6) + ' ' + f(P[1] + 7) + '" fill="none" stroke="' + INK + '" stroke-width="2.5"/>'; }
  (function () {
    var g = across(70, 175, 175, 115), s = g.s;
    s += chevron([320, 70]) + chevron([320, 175]);
    s += numbers(g.A, 115, 24) + numbers(g.B, 115, 24) + dot(g.A) + dot(g.B);
    s += arc(g.A, 40, 0, 115, { label: '115°', lr: 62, la: 40 });
    s += label(pt(g.A, 52, 165), 'A', { size: 20 }) + label(pt(g.B, 50, 345), 'B', { size: 20 });
    s += label([377, 70], 'a', { italic: true, size: 20 }) + label([377, 175], 'b', { italic: true, size: 20 }) + label([138, 18], 'c', { italic: true, size: 20 });
    FIG['par-pairs-de2'] = svg(240, s, 'Hai đường thẳng song song a, b bị đường c cắt tại A, B; góc A2 = 115°, các góc đánh số 1 đến 4 theo chiều kim đồng hồ.',
      'Parallel lines a and b cut by line c at A and B; angle A2 is 115 degrees; angles numbered 1 to 4 clockwise.');
  })();
  (function () {
    var g = across(70, 175, 175, 72, -3), s = g.s, A = g.A, B = g.B;
    s += dot(A) + dot(B);
    s += arc(A, 36, 180, 252, { label: '72°', lr: 58 });
    s += arc(B, 36, -3, 72, { label: '75°', lr: 58, color: GREEN });
    s += label([A[0] + 20, A[1] - 22], 'A', { size: 20 }) + label([B[0] - 22, B[1] + 28], 'B', { size: 20 });
    s += label([377, 70], 'a', { italic: true, size: 20 }) + label([377, g.bEnd[1]], 'b', { italic: true, size: 20 }) + label([212, 18], 'c', { italic: true, size: 20 });
    FIG['par-test-de1'] = svg(240, s, 'Đường thẳng c cắt a tại A, cắt b tại B; hai góc so le trong là 72° (tại A) và 75° (tại B).',
      'Line c cuts a at A and b at B; the alternate interior angles are 72 degrees at A and 75 degrees at B.');
  })();
  (function () {
    var g = across(70, 175, 215, 60), s = g.s, M = g.A, N = g.B;
    s += dot(M) + dot(N);
    s += arc(M, 34, 60, 180, { label: '120°', lr: 58 });
    s += arc(N, 34, 0, 60, { label: '60°', lr: 56, color: GREEN });
    s += arc(N, 26, 60, 180, { color: RED }) + label(pt(N, 46, 120), '1', { color: RED });
    s += label([M[0] + 22, M[1] + 24], 'M', { size: 20 }) + label([N[0] + 16, N[1] + 28], 'N', { size: 20 });
    s += label([377, 70], 'm', { italic: true, size: 20 }) + label([377, 175], 'n', { italic: true, size: 20 }) + label([272, 18], 'c', { italic: true, size: 20 });
    FIG['par-test-de2'] = svg(240, s, 'Đường thẳng c cắt m tại M, cắt n tại N; góc M1 = 120°, góc N2 = 60°, góc N1 kề bù với N2 chưa ghi số đo.',
      'Line c cuts m at M and n at N; angle M1 is 120 degrees, angle N2 is 60 degrees; angle N1, next to N2, has no number.');
  })();
  (function () {
    var B = [130, 200], C = [270, 200], A = apex(B, C, 65, 65), s = tri(A, B, C, ['A', 'B', 'C']);
    s += angle(A, B, C, 30, { label: '50°', lr: 52 }) + angle(B, C, A, 30, { label: '65°', lr: 52 }) + angle(C, A, B, 30, { label: '?', color: RED, lr: 50 });
    FIG['cong-sum-de1'] = svg(240, s, 'Tam giác ABC có ∠A = 50°, ∠B = 65°, ∠C chưa biết.', 'Triangle ABC with angle A of 50 degrees and angle B of 65 degrees; angle C is unknown.');
  })();
  (function () {
    var E = [60, 200], F = [178, 200], D = apex(E, F, 85, 55), K = [360, 200];
    var s = tri(D, E, F, ['D', 'E', 'F']) + line(F, K) + dot(K) + label([K[0] + 2, K[1] + 28], 'K', { size: 20 });
    s += angle(D, E, F, 34, { label: '40°', lr: 60 }) + angle(E, F, D, 30, { label: '85°', lr: 54 }) + angle(F, K, D, 32, { label: '?', color: RED, lr: 54 });
    FIG['cong-sum-de2'] = svg(240, s, 'Tam giác DEF có ∠D = 40°, ∠E = 85°; tia EF kéo dài đến K, góc DFK chưa biết.', 'Triangle DEF with angle D of 40 degrees and angle E of 85 degrees; EF is extended to K; angle DFK is unknown.');
  })();
  (function () {
    /* AB = 7, AC = 6, ∠B = 45°: hai tam giác khác nhau (BC ≈ 8,34 hoặc 1,56), nên "hai cạnh và góc không xen giữa" không đủ. */
    function one(x, bc, n) {
      var u = 19, B = [x, 190], C = [x + bc * u, 190], A = pt(B, 7 * u, 45), s = tri(A, B, C, n);
      s += ticks(A, B, 1) + ticks(A, C, 2) + angle(B, C, A, 26, { label: '45°', lr: 48, la: 22.5 });
      return s;
    }
    var h = Math.sqrt(36 - 24.5);
    FIG['cong-case-de1'] = svg(220, one(25, 4.95 + h, ['A', 'B', 'C']) + one(250, 4.95 - h, ['M', 'N', 'P']),
      'Hai tam giác ABC và MNP: AB = MN = 7 cm, AC = MP = 6 cm, góc 45° ở đỉnh B và đỉnh N; hai hình trông khác nhau.', 'Triangles ABC and MNP: AB = MN = 7 cm, AC = MP = 6 cm, a 45 degree angle at B and at N; the two shapes look different.');
  })();
  (function () {
    var O = [200, 125], A = pt(O, 150, 160), C = pt(O, 150, -20), B = pt(O, 105, 215), D = pt(O, 105, 35);
    var s = line(A, C) + line(B, D) + line(A, B) + line(C, D) + ticks(O, A, 1) + ticks(O, C, 1) + ticks(O, B, 2) + ticks(O, D, 2) + dot(O);
    s += label([O[0], O[1] - 22], 'O', { size: 20 }) + label([A[0] - 14, A[1] - 6], 'A', { size: 20 }) + label([C[0] + 14, C[1] + 4], 'C', { size: 20 });
    s += label([B[0] - 12, B[1] + 18], 'B', { size: 20 }) + label([D[0] + 12, D[1] - 14], 'D', { size: 20 });
    FIG['cong-case-de2'] = svg(240, s, 'Hai đoạn AC và BD cắt nhau tại O, OA = OC, OB = OD; nối AB và CD thành hai tam giác OAB, OCD.',
      'Segments AC and BD cross at O with OA = OC and OB = OD; AB and CD are joined to form triangles OAB and OCD.');
  })();
  (function () {
    function one(A, k, n) {
      var B = [A[0] + 110 * k, A[1]], C = [A[0], A[1] - 110 * k * Math.tan(35 * Math.PI / 180)];
      return tri(A, B, C, n) + right(A, B, C) + angle(B, C, A, 28, { label: '35°', lr: 50 }) + angle(C, A, B, 24, { label: '55°', lr: 44 });
    }
    FIG['rt-case-de1'] = svg(240, one([40, 200], 1, ['A', 'B', 'C']) + one([215, 200], 1.45, ['D', 'E', 'F']),
      'Tam giác ABC vuông tại A nhỏ hơn và tam giác DEF vuông tại D to hơn; cả hai có góc 35° và 55°.', 'A smaller triangle ABC with a right angle at A and a bigger triangle DEF with a right angle at D; both have angles of 35 and 55 degrees.');
  })();
  (function () {
    var A = [200, 35], B = [110, 205], C = [290, 205], H = [200, 205];
    var s = tri(A, B, C, ['A', 'B', 'C']) + line(A, H) + right(H, A, C) + ticks(A, B, 1) + ticks(A, C, 1) + dot(H) + label([H[0], H[1] + 24], 'H', { size: 20 });
    FIG['rt-case-de2'] = svg(240, s, 'Tam giác ABC cân tại A (AB = AC), đường cao AH vuông góc với BC tại H.', 'Isosceles triangle ABC with AB = AC; altitude AH is perpendicular to BC at H.');
  })();
  (function () {
    var M = [70, 205], N = [350, 205], P = [70, 205 - 280 * Math.tan(32 * Math.PI / 180)];
    var s = tri(M, N, P, ['M', 'N', 'P']) + right(M, N, P) + angle(N, P, M, 46, { label: '32°', lr: 70 }) + angle(P, M, N, 30, { label: '?', color: RED, lr: 50 });
    FIG['rt-angle-de1'] = svg(240, s, 'Tam giác MNP vuông tại M, ∠N = 32°, ∠P chưa biết.', 'Triangle MNP with a right angle at M; angle N is 32 degrees, angle P is unknown.');
  })();
  (function () {
    var W = [90, 215], T = [90, 215 - 175], G = [90 + 175 / Math.tan(68 * Math.PI / 180), 215], s = '';
    s += '<rect x="40" y="18" width="50" height="197" fill="#e2e8f0"/>' + line([90, 18], [90, 215]) + line([40, 215], [380, 215]);
    for (var i = 0; i < 8; i++) s += line([45 + i * 45, 215], [30 + i * 45, 232], { w: 1.5, color: SOFT });
    s += line(T, G, { color: '#a16207', w: 6 }) + right(W, T, [380, 215]);
    s += angle(G, T, [20, 215], 40, { label: '68°', lr: 64 }) + angle(T, W, G, 44, { label: '?', color: RED, lr: 64 });
    s += label([230, 120], 'thang', { color: '#a16207' }) + label([63, 150], 'tường', { color: SOFT });
    FIG['rt-angle-de2'] = svg(240, s, 'Thang dựa vào tường thẳng đứng, tạo với mặt đất góc 68°; góc giữa thang và tường chưa biết.', 'A ladder leans on an upright wall, making 68 degrees with the ground; the angle between ladder and wall is unknown.');
  })();
  (function () {
    var B = [130, 205], C = [270, 205], A = apex(B, C, 65, 65);
    var s = tri(A, B, C, ['A', 'B', 'C']) + ticks(A, B, 1) + ticks(A, C, 1) + angle(A, B, C, 30, { label: '50°', lr: 52 }) + angle(B, C, A, 30, { label: '?', color: RED, lr: 50 });
    FIG['iso-angle-de1'] = svg(240, s, 'Tam giác ABC cân tại A, ∠A = 50°, ∠B chưa biết.', 'Isosceles triangle ABC with apex A of 50 degrees; angle B is unknown.');
  })();
  (function () {
    var E = [145, 205], F = [255, 205], D = apex(E, F, 70, 70);
    var s = tri(D, E, F, ['D', 'E', 'F']) + ticks(D, E, 1) + ticks(D, F, 1) + angle(E, F, D, 28, { label: '70°', lr: 50 }) + angle(D, E, F, 34, { label: '?', color: RED, lr: 56 });
    FIG['iso-angle-de2'] = svg(240, s, 'Tam giác DEF cân tại D, góc ở đáy ∠E = 70°, ∠D chưa biết.', 'Isosceles triangle DEF with apex D; base angle E is 70 degrees, angle D is unknown.');
  })();
  (function () {
    var A = [200, 30], B = [125, 190], C = [275, 190], M = [200, 190];
    var s = tri(A, B, C, ['A', 'B', 'C']) + ticks(A, B, 1) + ticks(A, C, 1) + ticks(B, M, 2) + ticks(M, C, 2) + dot(M);
    s += line([200, 172], [200, 232], { dash: true, color: BLUE }) + right(M, C, [200, 232], 12) + label([186, 212], 'M', { size: 20 }) + label([214, 228], 'd', { italic: true, size: 20, color: BLUE });
    FIG['iso-axis-de1'] = svg(240, s, 'Tam giác ABC cân tại A, M là trung điểm BC; đường thẳng d vuông góc với BC tại M (chỉ vẽ một đoạn ngắn).',
      'Isosceles triangle ABC with apex A; M is the midpoint of BC; line d is perpendicular to BC at M (only a short piece is drawn).');
  })();
  (function () {
    var B = [115, 200], C = [285, 200], M = [200, 200], A = [200, 200 - 85 / Math.tan(28 * Math.PI / 180)];
    var s = tri(A, B, C, ['A', 'B', 'C']) + line(A, M) + right(M, A, C) + dot(M) + label([M[0], M[1] + 24], 'M', { size: 20 });
    s += text([157, 226], '6 cm', { color: BLUE }) + angle(A, B, M, 44, { label: '28°', lr: 66, color: BLUE });
    FIG['iso-axis-de2'] = svg(240, s, 'Tam giác ABC cân tại A; AM vuông góc với BC tại M, BM = 6 cm, ∠BAM = 28°.', 'Isosceles triangle ABC with apex A; AM is perpendicular to BC at M, BM = 6 cm, angle BAM is 28 degrees.');
  })();
  (function () {
    var C = [110, 135], r = 92, parts = [['Xe đạp', 45, '#3b82f6'], ['Đi bộ', 25, '#22c55e'], ['Xe buýt', 20, '#f59e0b'], ['Đưa đón', 10, '#a855f7']], a = 90, s = '';
    s += text([200, 24], '200 học sinh khối 7');
    parts.forEach(function (p, i) {
      var a1 = a - p[1] * 3.6, P0 = pt(C, r, a), P1 = pt(C, r, a1);
      s += '<path d="M' + f(C[0]) + ' ' + f(C[1]) + ' L' + f(P0[0]) + ' ' + f(P0[1]) + ' A' + r + ' ' + r + ' 0 ' + (p[1] > 50 ? 1 : 0) + ' 1 ' + f(P1[0]) + ' ' + f(P1[1]) + ' Z" fill="' + p[2] + '" stroke="#fff" stroke-width="2"/>';
      s += '<rect x="222" y="' + (62 + i * 38) + '" width="20" height="20" rx="3" fill="' + p[2] + '"/>' + text([250, 79 + i * 38], p[0] + ' ' + p[1] + '%', { anchor: 'start' });
      a = a1;
    });
    FIG['data-pie-de1'] = svg(240, s, 'Biểu đồ quạt tròn của 200 học sinh khối 7: xe đạp 45%, đi bộ 25%, xe buýt 20%, đưa đón 10%.', 'Pie chart of 200 grade 7 students: bicycle 45%, walking 25%, bus 20%, driven 10%.');
  })();
  (function () {
    var rows = [['Đọc sách', '35%'], ['Thể thao', '30%'], ['Âm nhạc', '20%'], ['Vẽ', '25%']], x = 70, w1 = 160, w2 = 100, h = 36, s = '';
    s += '<rect x="' + x + '" y="20" width="' + (w1 + w2) + '" height="' + h + '" fill="' + FILL + '"/>';
    s += text([x + w1 / 2, 44], 'Sở thích') + text([x + w1 + w2 / 2, 44], 'Tỉ lệ');
    rows.forEach(function (r, i) { var y = 20 + h * (i + 1); s += text([x + 16, y + 24], r[0], { anchor: 'start', weight: 400 }) + text([x + w1 + w2 / 2, y + 24], r[1], { weight: 400 }); });
    for (var i = 0; i <= 5; i++) s += line([x, 20 + h * i], [x + w1 + w2, 20 + h * i], { w: 1.5 });
    s += line([x, 20], [x, 20 + 5 * h], { w: 1.5 }) + line([x + w1, 20], [x + w1, 20 + 5 * h], { w: 1.5 }) + line([x + w1 + w2, 20], [x + w1 + w2, 20 + 5 * h], { w: 1.5 });
    FIG['data-pie-de2'] = svg(220, s, 'Bảng tỉ lệ sở thích: đọc sách 35%, thể thao 30%, âm nhạc 20%, vẽ 25%.', 'Table of favourite activities: reading 35%, sport 30%, music 20%, drawing 25%.');
  })();
  /** Biểu đồ đoạn thẳng khung 400. */
  function lineChart(labels, vals, ymin, ymax, step, unit) {
    var x0 = 52, x1 = 390, y0 = 210, y1 = 40, s = '', dx = (x1 - x0) / labels.length;
    function Y(v) { return y0 - (v - ymin) * (y0 - y1) / (ymax - ymin); }
    for (var v = ymin; v <= ymax + 1e-9; v += step) s += line([x0, Y(v)], [x1, Y(v)], { w: 1, color: '#cbd5e1' }) + text([x0 - 8, Y(v) + 6], String(v), { anchor: 'end', color: SOFT });
    s += line([x0, y0], [x1, y0], { w: 2 }) + line([x0, y0], [x0, y1 - 14], { w: 2 }) + text([x0 - 8, 18], unit, { anchor: 'start', color: SOFT });
    var P = vals.map(function (v, i) { return [x0 + dx * (i + 0.5), Y(v)]; });
    for (var i = 1; i < P.length; i++) s += line(P[i - 1], P[i], { color: BLUE, w: 3.5 });
    P.forEach(function (p, i) { s += dot(p, 5.5, BLUE) + text([p[0], p[1] - 12], String(vals[i])) + text([p[0], y0 + 26], labels[i]); });
    return s;
  }
  FIG['data-line-de1'] = svg(245, lineChart(['7h', '10h', '13h', '16h'], [26, 30, 34, 31], 24, 36, 2, '°C'),
    'Biểu đồ nhiệt độ ở Cần Thơ: 7h 26°C, 10h 30°C, 13h 34°C, 16h 31°C.', 'Temperature in Can Tho: 7:00 26, 10:00 30, 13:00 34, 16:00 31 degrees C.');
  FIG['data-line-de2'] = svg(245, lineChart(['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm'], [35, 42, 38, 55], 0, 60, 10, 'quyển'),
    'Biểu đồ số sách mượn: Thứ Hai 35, Thứ Ba 42, Thứ Tư 38, Thứ Năm 55 quyển.', 'Books borrowed: Monday 35, Tuesday 42, Wednesday 38, Thursday 55.');
  (function () {
    function base(x) { return [[x + 70, 40], [x + 25, 200], [x + 170, 200]]; }
    var L = base(0), R = base(200), s = '';
    var Gp = [(L[0][0] + L[1][0] + L[2][0]) / 3, (L[0][1] + L[1][1] + L[2][1]) / 3];
    s += tri(L[0], L[1], L[2], ['A', 'B', 'C']);
    [[0, 1, 2], [1, 2, 0], [2, 0, 1]].forEach(function (k) { var m = mid(L[k[1]], L[k[2]]); s += line(L[k[0]], m, { w: 2, color: BLUE }) + ticks(L[k[1]], m, 1, BLUE) + ticks(m, L[k[2]], 1, BLUE); });
    s += dot(Gp, 4.5, BLUE) + label([Gp[0] + 14, Gp[1] - 14], 'G', { color: BLUE, size: 20 });
    var I = incenter(R[0], R[1], R[2]);
    s += tri(R[0], R[1], R[2], ['A', 'B', 'C']);
    [[0, 1, 2], [1, 2, 0], [2, 0, 1]].forEach(function (k) {
      var P = R[k[0]], Q = R[k[1]], T = R[k[2]], c = dist(P, Q), b = dist(P, T), F = [Q[0] + (T[0] - Q[0]) * c / (b + c), Q[1] + (T[1] - Q[1]) * c / (b + c)];
      s += line(P, F, { w: 2, color: GREEN }) + angle(P, Q, F, 22, { color: GREEN }) + angle(P, F, T, 22, { color: GREEN });
    });
    s += dot(I, 4.5, GREEN) + label([I[0] + 6, I[1] - 18], 'I', { color: GREEN, size: 20 });
    FIG['tm-tell-de1'] = svg(240, s, 'Hai tam giác ABC giống nhau: hình trái vẽ ba đường trung tuyến cắt nhau tại G, hình phải vẽ ba đường phân giác cắt nhau tại I.',
      'Two copies of triangle ABC: on the left the three medians meet at G, on the right the three angle bisectors meet at I.');
  })();
  (function () {
    var A = [190, 50], B = [40, 205], C = [360, 190], s = '<rect x="0" y="0" width="400" height="240" fill="#f0fdf4"/>';
    s += poly([A, B, C], { fill: '#bbf7d0', color: '#94a3b8', w: 12 }) + poly([A, B, C], { color: '#fff', w: 1.5 });
    var G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
    s += vlabel(A, G, 'A', 24) + vlabel(B, G, 'B', 24) + vlabel(C, G, 'C', 24) + '<circle cx="200" cy="140" r="16" fill="#e0f2fe" stroke="' + SOFT + '" stroke-width="2" stroke-dasharray="4 4"/>' + label([200, 140], '?', { color: SOFT });
    FIG['tm-tell-de2'] = svg(240, s, 'Công viên hình tam giác ABC, ba con đường chạy dọc ba cạnh; chỗ đặt đài phun nước chưa biết.', 'A triangular park ABC with roads along the three sides; the place for the fountain is unknown.');
  })();
  (function () {
    var B = [40, 195], C = [360, 195], A = apex(B, C, 30, 30);
    var s = tri(A, B, C, ['A', 'B', 'C']) + angle(A, B, C, 26, { label: '120°', lr: 48, la: -90 });
    FIG['alt-foot-de1'] = svg(240, s, 'Tam giác ABC có góc A tù bằng 120°; chưa vẽ đường cao.', 'Triangle ABC with an obtuse angle of 120 degrees at A; no altitude is drawn yet.');
  })();
  (function () {
    var N = [35, 195], P = [365, 195], M = apex(N, P, 40, 30);
    var s = tri(M, N, P, ['M', 'N', 'P']) + angle(M, N, P, 24, { label: '110°', lr: 46 }) + angle(N, P, M, 40, { label: '40°', lr: 62, color: SOFT }) + angle(P, M, N, 46, { label: '30°', lr: 68, color: SOFT });
    FIG['alt-foot-de2'] = svg(240, s, 'Tam giác MNP có góc M tù bằng 110°, ∠N = 40°, ∠P = 30°; chưa vẽ đường cao.', 'Triangle MNP with an obtuse angle of 110 degrees at M, angle N 40 degrees, angle P 30 degrees; no altitudes drawn.');
  })();

  KL.toan7ReviewDrills = [
    { id: "on-so-huu-ti", title: { vi: "Ôn tập · Số hữu tỉ, luỹ thừa, chuyển vế", en: "Review · Rational numbers, powers, solving for x" },
      goal: { vi: "Mỗi kỹ năng 2 câu kiểu đề thi: một câu thông hiểu, một câu vận dụng.", en: "Two exam-style questions per skill: one to check understanding, one to apply it." },
      reviews: ["m7-rational","m7-powers","m7-order-transpose"],
      levels: [
        { key: "r-sign", title: { vi: "Dấu khi cộng, nhân số hữu tỉ", en: "Signs when adding or multiplying rational numbers" }, count: 2 },
        { key: "r-frac", title: { vi: "Cách cộng, nhân, chia phân số", en: "How to add, multiply and divide fractions" }, count: 2 },
        { key: "r-order", title: { vi: "So sánh số hữu tỉ trên trục số", en: "Comparing rational numbers on the number line" }, count: 2 },
        { key: "pow-sign", title: { vi: "Dấu của luỹ thừa có cơ số âm", en: "The sign of a power with a negative base" }, count: 2 },
        { key: "pow-rules", title: { vi: "Nhân, chia hai luỹ thừa cùng cơ số và luỹ thừa của luỹ thừa", en: "Multiplying and dividing powers of one base, and a power of a power" }, count: 2 },
        { key: "pow-value", title: { vi: "Cách tính giá trị của một luỹ thừa", en: "Working out the value of a power" }, count: 2 },
        { key: "ot-order", title: { vi: "Thứ tự thực hiện các phép tính", en: "The order of operations" }, count: 2 },
        { key: "ot-move", title: { vi: "Quy tắc chuyển vế khi tìm x", en: "The transposing rule when solving for x" }, count: 2 }],
      questions: [
    q("r-sign-de1", "find-error", "r-sign", "m7-rational", "Minh tính (−2,5) + (−1,5) = +4 vì nhớ \"âm với âm thành dương\". Minh sai ở đâu?", "Minh calculates (−2.5) + (−1.5) = +4 thinking \"two negatives make a positive\". What is wrong?",
      [
        o("Dùng nhầm quy tắc nhân", "Used multiply rule by mistake", "Quy tắc âm nhân âm ra dương chỉ dùng cho phép nhân; cộng hai số âm vẫn ra số âm −4.", "Negative times negative is positive only for multiplication; adding two negatives gives −4.", true),
        o("Cộng sai 2,5 + 1,5", "Added 2.5 + 1.5 wrong", "2,5 + 1,5 đúng bằng 4, nhưng dấu của tổng hai số âm phải là dấu trừ.", "2.5 + 1.5 equals 4, yet the sum of two negatives stays negative."), // lỗi: tưởng sai phần số
        o("Phải trừ 2,5 − 1,5", "Must subtract 2.5 − 1.5", "Hai số cùng dấu âm nên cộng hai giá trị rồi đặt dấu trừ, không trừ nhau.", "Both numbers share a minus sign, so add their sizes and keep minus."), // lỗi: nhầm cộng cùng dấu với trái dấu
        o("Minh tính đúng rồi", "Minh calculated right", "Nợ 2,5 rồi nợ thêm 1,5 là nợ 4, tức là −4, không thể thành +4.", "Owing 2.5 and 1.5 more gives −4, not +4.")], // lỗi: mắc cùng ngộ nhận
      "Cộng hai số hữu tỉ âm giữ dấu âm: (−2,5) + (−1,5) = −4.",
      "Adding two negative rational numbers keeps the minus sign: (−2.5) + (−1.5) = −4."),
    q("r-sign-de2", "real-world", "r-sign", "m7-rational", "Nhiệt độ kho lạnh đang là −4°C, mỗi giờ giảm thêm 1,5°C. Sau 4 giờ, nhiệt độ kho là bao nhiêu?", "A cold storage room starts at −4°C and drops 1.5°C each hour. What is the temperature after 4 hours?",
      [
        o("+2°C", "+2°C", "Nhiệt độ giảm thêm 6°C thì phải lạnh hơn −4°C, không thể ấm lên +2°C.", "Dropping 6°C makes it colder than −4°C, not warmer at +2°C."), // lỗi: cộng thay vì giảm
        o("−2°C", "−2°C", "4 giờ giảm 4 × (−1,5) = −6°C; cộng tiếp với −4°C xem ra bao nhiêu.", "In 4 hours it drops by 4 × (−1.5) = −6°C; now add that to −4°C."), // lỗi: lấy −4 + 2
        o("−10°C", "−10°C", "Độ giảm là 4 × (−1,5) = −6°C, nên nhiệt độ mới là −4 + (−6) = −10°C.", "The drop is 4 × (−1.5) = −6°C, so −4 + (−6) = −10°C.", true),
        o("+10°C", "+10°C", "Cộng hai số âm −4 và −6 vẫn phải ra một số âm.", "Adding two negative numbers, −4 and −6, must still give a negative number.")], // lỗi: nhầm hai số âm cộng ra dương
      "Sau 4 giờ nhiệt độ là −4 + 4 × (−1,5) = −4 − 6 = −10°C.",
      "After 4 hours: −4 + 4 × (−1.5) = −4 − 6 = −10°C."),
    q("r-frac-de1", "find-error", "r-frac", "m7-rational", "Lan tính (−2/3) + 1/6 = (−2 + 1)/(3 + 6) = −1/9. Lan sai ở bước nào?", "Lan computes (−2/3) + 1/6 = (−2 + 1)/(3 + 6) = −1/9. What is Lan's mistake?",
      [
        o("Cộng sai −2 + 1", "Added −2 + 1 wrong", "−2 + 1 đúng bằng −1; con kiểm tra xem Lan đã xử lí hai mẫu số thế nào.", "−2 + 1 is indeed −1; check what Lan did with the two denominators."), // lỗi: tưởng sai phép cộng tử
        o("Cộng mẫu mà không quy đồng", "Added denominators without matching", "Phải quy đồng thành −4/6 + 1/6 = −3/6 = −1/2, không cộng mẫu 3 + 6.", "Convert to common denominator: −4/6 + 1/6 = −3/6 = −1/2.", true),
        o("Quên nghịch đảo phân số thứ hai", "Forgot to flip the second fraction", "Nghịch đảo chỉ dùng cho phép chia phân số, không dùng cho phép cộng.", "Flipping the second fraction is for division, not addition."), // lỗi: nhầm phép cộng với phép chia
        o("Lan làm đúng rồi", "Lan did it right", "Hai phân số khác mẫu không cộng như vậy được; con xem lại cách cộng phân số.", "Fractions with different denominators cannot be added like that; review fraction addition.")], // lỗi: mắc cùng lỗi cộng mẫu
      "Quy đồng mẫu chung 6: (−2/3) + 1/6 = −4/6 + 1/6 = −3/6 = −1/2.",
      "With denominator 6: −4/6 + 1/6 = −3/6 = −1/2."),
    q("r-frac-de2", "real-world", "r-frac", "m7-rational", "Một cuộn dây dài 3/2 m được cắt đều thành các đoạn dài 3/8 m. Cắt được mấy đoạn?", "A 3/2 m rope is cut into equal pieces of 3/8 m each. How many pieces are cut?",
      [
        o("9/16 đoạn", "9/16 pieces", "Em đã nhân 3/2 × 3/8 thay vì chia 3/2 cho 3/8.", "You multiplied 3/2 × 3/8 instead of dividing 3/2 by 3/8."), // lỗi: nhân thay vì chia
        o("1/4 đoạn", "1/4 piece", "Phải giữ nguyên 3/2 và nhân với nghịch đảo 8/3, không nghịch đảo 3/2.", "Keep 3/2 and multiply by 8/3; do not flip 3/2."), // lỗi: nghịch đảo nhầm phân số bị chia
        o("6 đoạn", "6 pieces", "Con nhân 3/2 với nghịch đảo 8/3 rồi rút gọn lại 24/6.", "Multiply 3/2 by the reciprocal 8/3, then simplify 24/6 again."), // lỗi: chia 8 cho 2 rồi cộng 2
        o("4 đoạn", "4 pieces", "Số đoạn là 3/2 : 3/8 = 3/2 × 8/3 = 4 đoạn.", "Number of pieces: 3/2 ÷ 3/8 = 3/2 × 8/3 = 4 pieces.", true)],
      "Chia phân số bằng cách nhân nghịch đảo: 3/2 : 3/8 = 3/2 × 8/3 = 4 đoạn.",
      "Divide by multiplying the reciprocal: 3/2 × 8/3 = 4 pieces."),
    q("r-order-de1", "find-error", "r-order", "m7-rational", "Tuấn viết −5/2 > −1,5 vì thấy 5/2 = 2,5 lớn hơn 1,5. Tuấn sai ở đâu?", "Tuan writes −5/2 > −1.5 because 5/2 = 2.5 is greater than 1.5. What is wrong?",
      [
        o("Đổi sai 5/2 thành 2,5", "Converted 5/2 to 2.5 wrong", "5/2 đúng bằng 2,5, nhưng Tuấn quên chiều so sánh của số âm.", "5/2 is 2.5, yet Tuan forgot how negative numbers compare."), // lỗi: tưởng sai phép đổi
        o("Không so được phân số với số thập phân", "Cannot compare fraction and decimal", "Đổi cùng về số thập phân −2,5 và −1,5 là so sánh được ngay.", "Converting both to decimals (−2.5 and −1.5) compares them easily."), // lỗi: nghĩ hai dạng không so được
        o("Trên trục số, −2,5 nằm bên trái −1,5", "On the number line, −2.5 lies left of −1.5", "Số nằm bên trái nhỏ hơn, nên −2,5 < −1,5 dù 2,5 > 1,5.", "Numbers further left are smaller, so −2.5 < −1.5 even though 2.5 > 1.5.", true),
        o("Tuấn so sánh đúng rồi", "Tuan compared right", "Với số âm, số xa 0 hơn về bên trái thì nhỏ hơn, nên −2,5 < −1,5.", "For negatives, being further left from 0 means smaller: −2.5 < −1.5.")], // lỗi: so hai số âm như số dương
      "Vì −5/2 = −2,5 nằm bên trái −1,5 trên trục số nên −5/2 < −1,5.",
      "Since −5/2 = −2.5 is to the left of −1.5, −5/2 < −1.5."),
    q("r-order-de2", "real-world", "r-order", "m7-rational", "Độ sâu bốn điểm dưới mực nước biển (mét) là −3,2; −11/4; −2,9; −7/2. Điểm nào sâu nhất?", "Four depths below sea level (m) are −3.2, −11/4, −2.9, and −7/2. Which point is deepest?",
      [
        o("−7/2 m", "−7/2 m", "Đổi −7/2 = −3,5 và −11/4 = −2,75. Số nhỏ nhất là −3,5 nên −7/2 m sâu nhất.", "−7/2 = −3.5 and −11/4 = −2.75. The least value −3.5 is deepest.", true),
        o("−3,2 m", "−3.2 m", "Con đổi hai phân số ra số thập phân rồi so lại với −3,2.", "Convert both fractions to decimals and compare again with −3.2."), // lỗi: bỏ qua −7/2 = −3,5
        o("−11/4 m", "−11/4 m", "−11/4 = −2,75, thực ra là điểm nông nhất trong bốn điểm.", "−11/4 = −2.75, which is actually the shallowest point."), // lỗi: thấy tử số 11 lớn nhất
        o("−2,9 m", "−2.9 m", "−2,9 lớn hơn −3,2 và −3,5 nên không phải điểm sâu nhất.", "−2.9 is greater than −3.2 and −3.5, so it is not deepest.")], // lỗi: nhầm gần 0 với sâu hơn
      "Đổi ra số thập phân: −3,5 < −3,2 < −2,9 < −2,75. Điểm sâu nhất là −7/2 m.",
      "In decimals: −3.5 < −3.2 < −2.9 < −2.75. Deepest is −7/2 m."),
    q("pow-sign-de1", "find-error", "pow-sign", "m7-powers", "Nam viết −3² = 9 vì nghĩ số mũ 2 là chẵn nên kết quả luôn dương. Nam sai ở đâu?", "Nam writes −3² = 9 thinking an even exponent always gives a positive result. What is wrong?",
      [
        o("Số mũ 2 là số lẻ", "Exponent 2 is odd", "2 là số chẵn, nhưng dấu trừ nằm ngoài luỹ thừa nên không bị bình phương.", "2 is even, but the minus sign sits outside the square."), // lỗi: nhầm tính chẵn lẻ
        o("3² bằng 6 chứ không phải 9", "3² equals 6, not 9", "3² = 3 × 3 = 9, lỗi của Nam là ở dấu trừ phía trước.", "3² = 9; Nam's error is handling the leading minus sign."), // lỗi: nhầm 3² với 3 × 2
        o("Nam làm đúng rồi", "Nam is right", "Không có ngoặc quanh −3 nên −3² = −(3²) = −9.", "Without brackets around −3, −3² means −(3²) = −9."), // lỗi: nhầm −3² với (−3)²
        o("Dấu trừ không nằm trong ngoặc", "Minus sign is outside brackets", "−3² nghĩa là −(3 × 3) = −9, khác với (−3)² = 9.", "−3² means −(3 × 3) = −9, unlike (−3)² = 9.", true)],
      "Không có dấu ngoặc thì chỉ bình phương số 3 rồi đặt dấu trừ: −3² = −9.",
      "Without parentheses, only 3 is squared: −3² = −(3²) = −9."),
    q("pow-sign-de2", "what-if", "pow-sign", "m7-powers", "Biết (−2)⁵ = −32. Nếu tăng số mũ thêm 1 thành (−2)⁶ thì dấu và giá trị đổi thế nào?", "Given (−2)⁵ = −32, if the exponent rises by 1 to (−2)⁶, how do sign and value change?",
      [
        o("Đổi thành −64", "Changes to −64", "Nhân thêm một thừa số −2 nữa: hai số âm nhân nhau ra dấu gì con nhỉ?", "Multiply by another −2: what sign do two negative numbers give?"), // lỗi: quên đổi dấu khi nhân −2
        o("Đổi sang dương và bằng 64", "Turns positive and equals 64", "Số mũ 6 chẵn và (−32) × (−2) = +64.", "Exponent 6 is even and (−32) × (−2) = +64.", true),
        o("Đổi sang dương và bằng 12", "Turns positive and equals 12", "(−2)⁶ là 6 thừa số −2 nhân nhau, không phải 2 × 6; con nhân lại nhé.", "(−2)⁶ is six factors of −2 multiplied together, not 2 × 6; recalculate."), // lỗi: lấy 2 × 6
        o("Giữ nguyên dấu âm và bằng −34", "Stays negative and equals −34", "Tăng số mũ thêm 1 là nhân thêm cơ số −2, không cộng thêm −2.", "Raising the exponent by 1 multiplies by −2, not adds −2.")], // lỗi: cộng thêm −2 thay vì nhân
      "(−2)⁶ = (−2)⁵ × (−2) = (−32) × (−2) = 64 (dương vì mũ chẵn).",
      "(−2)⁶ = (−32) × (−2) = 64, positive because the exponent is even."),
    q("pow-rules-de1", "find-error", "pow-rules", "m7-powers", "Hoa rút gọn (2³)² = 2⁵ vì cộng hai số mũ 3 + 2 = 5. Hoa sai ở đâu?", "Hoa simplifies (2³)² = 2⁵ by adding exponents 3 + 2 = 5. What is Hoa's mistake?",
      [
        o("Phải nhân hai số mũ", "Must multiply the exponents", "(2³)² = 2³ × 2³ = 2^(3 × 2) = 2⁶, không cộng 3 + 2.", "(2³)² = 2³ × 2³ = 2^(3 × 2) = 2⁶, not 3 + 2.", true),
        o("Phải nâng số mũ thành 3² = 9", "Must raise exponent to 3² = 9", "Có ngoặc ở (2³)² nên không tính 3²; con xem lại quy tắc luỹ thừa của luỹ thừa nhé.", "With brackets in (2³)², do not work out 3²; review the power-of-a-power rule."), // lỗi: nhầm (2³)² với 2^(3²)
        o("Phải nhân cơ số thành 4⁵", "Must multiply base to 4⁵", "Cơ số 2 phải giữ nguyên; con kiểm tra lại phép tính cần làm với hai số mũ nhé.", "Keep the base 2 unchanged; check which operation applies to the two exponents."), // lỗi: nhân cơ số 2 × 2
        o("Hoa rút gọn đúng rồi", "Hoa simplified right", "Chỉ khi tính 2³ × 2² mới cộng số mũ thành 2⁵, còn (2³)² = 2⁶.", "Adding exponents works for 2³ × 2², whereas (2³)² = 2⁶.")], // lỗi: nhầm quy tắc nhân cùng cơ số
      "Quy tắc luỹ thừa của luỹ thừa: (a^m)^n = a^(m × n), nên (2³)² = 2⁶.",
      "Power of a power rule: (a^m)^n = a^(m × n), so (2³)² = 2⁶."),
    q("pow-rules-de2", "compute", "pow-rules", "m7-powers", "Một tệp dữ liệu lớn 3⁷ KB được chia đều thành các gói 3⁴ KB. Hỏi chia được mấy gói?", "A 3⁷ KB file is split equally into 3⁴ KB packets. How many packets are formed?",
      [
        o("3¹¹ gói", "3¹¹ packets", "Chia hai luỹ thừa cùng cơ số phải trừ số mũ, không cộng 7 + 4.", "Dividing like bases subtracts exponents, not adds 7 + 4."), // lỗi: cộng số mũ khi chia
        o("1³ gói", "1³ packets", "Phải giữ nguyên cơ số 3 và trừ hai số mũ rồi tính giá trị luỹ thừa nhé.", "Keep base 3, subtract the exponents, and then work out the power."), // lỗi: chia cả cơ số 3 : 3
        o("9 gói", "9 packets", "Con nhân lại ba thừa số 3 (3 × 3 × 3) để kiểm tra kết quả 3³ nhé.", "Multiply three factors of 3 (3 × 3 × 3) again to check 3³."), // lỗi: tính sai 3³ thành 3 × 3
        o("27 gói", "27 packets", "Số gói là 3⁷ : 3⁴ = 3^(7 − 4) = 3³ = 27 gói.", "Number of packets: 3⁷ ÷ 3⁴ = 3³ = 27 packets.", true)],
      "Chia hai luỹ thừa cùng cơ số: 3⁷ : 3⁴ = 3³ = 27 gói.",
      "Subtract exponents for division: 3⁷ ÷ 3⁴ = 3³ = 27 packets."),
    q("pow-value-de1", "compute", "pow-value", "m7-powers", "Giá trị của (−1/2)³ là bao nhiêu?", "What is the value of (−1/2)³?",
      [
        o("−3/2", "−3/2", "Luỹ thừa bậc 3 là nhân ba thừa số −1/2 với nhau, không nhân với 3.", "Cubing multiplies three factors of −1/2, not times 3."), // lỗi: nhân cơ số với số mũ 3
        o("−1/8", "−1/8", "(−1/2)³ = (−1/2) × (−1/2) × (−1/2) = −1/8.", "(−1/2)³ = (−1/2) × (−1/2) × (−1/2) = −1/8.", true),
        o("1/8", "1/8", "Cơ số âm với số mũ lẻ 3 phải cho kết quả mang dấu âm nhé.", "A negative base with an odd exponent 3 must give a negative result."), // lỗi: quên dấu âm của mũ lẻ
        o("−1/6", "−1/6", "Ở mẫu số, 2³ = 2 × 2 × 2 = 8, không phải 6.", "In the denominator, 2³ = 2 × 2 × 2 = 8, not 6.")], // lỗi: tính 2³ thành 2 × 3 = 6
      "(−1/2)³ = (−1)³/2³ = −1/8.",
      "(−1/2)³ = (−1)³/2³ = −1/8."),
    q("pow-value-de2", "real-world", "pow-value", "m7-powers", "Một loại vi khuẩn cứ sau 1 giờ lại tách đôi. Từ 1 con ban đầu, sau 5 giờ có bao nhiêu con?", "A bacterium splits in two every hour. Starting from 1 cell, how many are there after 5 hours?",
      [
        o("10 con", "10 cells", "Sau mỗi giờ nhân đôi nên sau 5 giờ là 2⁵, không phải 2 × 5 nhé.", "It doubles every hour, so after 5 hours it is 2⁵, not 2 × 5."), // lỗi: lấy 2 × 5
        o("25 con", "25 cells", "Cơ số là 2 và số mũ là 5 nên phải tính 2⁵, không phải 5² nhé.", "The base is 2 and the exponent is 5, so work out 2⁵, not 5²."), // lỗi: nhầm 2⁵ với 5²
        o("32 con", "32 cells", "Sau 5 giờ số vi khuẩn là 2⁵ = 2 × 2 × 2 × 2 × 2 = 32 con.", "After 5 hours there are 2⁵ = 32 cells.", true),
        o("16 con", "16 cells", "16 = 2⁴ là số vi khuẩn sau 4 giờ. Giờ thứ 5 con nhân đôi thêm một lần.", "16 = 2⁴ is the number after 4 hours. Double it once more for the 5th hour.")], // lỗi: mới tính sau 4 giờ
      "Mỗi giờ nhân đôi nên sau 5 giờ có 2⁵ = 32 con vi khuẩn.",
      "Doubling every hour gives 2⁵ = 32 bacteria after 5 hours."),
    q("ot-order-de1", "find-error", "ot-order", "m7-order-transpose", "Bình tính 12 − 2 × 3² = 10 × 9 = 90. Bình sai ở bước nào?", "Binh computes 12 − 2 × 3² = 10 × 9 = 90. Where did Binh go wrong?",
      [
        o("Tính sai 3² thành 9", "Computed 3² as 9 wrong", "3² đúng bằng 9; con xem lại thứ tự giữa phép trừ và phép nhân trong bài của Bình.", "3² is indeed 9; check the order of subtraction and multiplication in Binh's work."), // lỗi: tưởng sai luỹ thừa
        o("Phải nhân 2 × 3 trước rồi bình phương", "Must multiply 2 × 3 then square", "Phải tính luỹ thừa 3² = 9 trước, rồi nhân 2 × 9 = 18.", "Compute the power 3² = 9 first, then multiply 2 × 9 = 18."), // lỗi: nhân trước luỹ thừa
        o("Trừ 12 − 2 trước phép nhân 2 × 9", "Subtracted 12 − 2 before multiplying 2 × 9", "Thứ tự đúng là luỹ thừa → nhân → trừ: 12 − 2 × 9 = 12 − 18 = −6.", "Proper order is power, multiply, subtract: 12 − 2 × 9 = 12 − 18 = −6.", true),
        o("Bình tính đúng rồi", "Binh calculated right", "Phép nhân ưu tiên hơn phép trừ nên phải tính 2 × 9 = 18 trước khi lấy 12 − 18.", "Multiplication comes before subtraction, so compute 2 × 9 = 18 first.")], // lỗi: làm trừ trước nhân
      "Tính luỹ thừa trước, rồi nhân, cuối cùng trừ: 12 − 2 × 9 = 12 − 18 = −6.",
      "Powers first, then multiply, then subtract: 12 − 2 × 9 = −6."),
    q("ot-order-de2", "compute", "ot-order", "m7-order-transpose", "Tính giá trị biểu thức: 5 + 3 × (4 − 2³).", "Evaluate the expression: 5 + 3 × (4 − 2³).",
      [
        o("−32", "−32", "Không được cộng 5 + 3 trước phép nhân; phải tính 3 × (−4) = −12 trước.", "Do not add 5 + 3 before multiplying; compute 3 × (−4) = −12 first."), // lỗi: cộng 5 + 3 = 8 trước khi nhân
        o("−7", "−7", "Trong ngoặc 4 − 8 = −4; rồi 3 × (−4) = −12; cuối cùng 5 + (−12) = −7.", "Inside brackets 4 − 8 = −4; then 3 × (−4) = −12; finally 5 − 12 = −7.", true),
        o("−1", "−1", "2³ = 8 chứ không phải 6, nên trong ngoặc là 4 − 8 = −4.", "2³ = 8, not 6, so the bracket equals 4 − 8 = −4."), // lỗi: nhầm 2³ = 6
        o("17", "17", "4 nhỏ hơn 8 nên 4 − 8 = −4, không phải +4.", "4 is less than 8, so 4 − 8 = −4, not +4.")], // lỗi: nhầm 4 − 8 = +4
      "5 + 3 × (4 − 8) = 5 + 3 × (−4) = 5 − 12 = −7.",
      "5 + 3 × (4 − 8) = 5 + 3 × (−4) = −7."),
    q("ot-move-de1", "find-error", "ot-move", "m7-order-transpose", "Tìm x biết x − 3/4 = 1/2. Huy chuyển vế viết x = 1/2 − 3/4 = −1/4. Huy sai ở đâu?", "Solve x − 3/4 = 1/2. Huy moves −3/4 and writes x = 1/2 − 3/4 = −1/4. What is wrong?",
      [
        o("Tính sai 1/2 − 3/4", "Subtracted 1/2 − 3/4 wrong", "1/2 − 3/4 đúng bằng −1/4; con kiểm tra lại bước đầu tiên khi Huy chuyển −3/4 nhé.", "1/2 − 3/4 is indeed −1/4; check Huy's first step when moving −3/4 across."), // lỗi: tưởng sai phép trừ
        o("Phải đổi 1/2 sang vế trái", "Must move 1/2 to the left", "Chuyển −3/4 sang vế phải là đúng hướng, chỉ cần đổi dấu trừ thành dấu cộng.", "Moving −3/4 right is fine; just change minus to plus."), // lỗi: chuyển không cần thiết
        o("Huy giải đúng rồi", "Huy solved it right", "Thử lại: −1/4 − 3/4 = −1 khác 1/2. Khi chuyển −3/4 sang phải phải đổi thành +3/4.", "Check: −1/4 − 3/4 = −1 ≠ 1/2. Moving −3/4 across changes it to +3/4."), // lỗi: quên đổi dấu khi chuyển vế
        o("Chuyển vế quên đổi dấu", "Forgot to flip sign", "Chuyển vế phải đổi dấu: x = 1/2 + 3/4 = 5/4.", "Moving a term flips its sign: x = 1/2 + 3/4 = 5/4.", true)],
      "Chuyển −3/4 sang vế phải đổi thành +3/4: x = 1/2 + 3/4 = 5/4.",
      "Move −3/4 to the right as +3/4: x = 1/2 + 3/4 = 5/4."),
    q("ot-move-de2", "compute", "ot-move", "m7-order-transpose", "Tìm x biết 2/3 − x = 5/6.", "Find x given 2/3 − x = 5/6.",
      [
        o("x = −1/6", "x = −1/6", "Chuyển vế: x = 2/3 − 5/6 = 4/6 − 5/6 = −1/6.", "Rearrange: x = 2/3 − 5/6 = 4/6 − 5/6 = −1/6.", true),
        o("x = 1/6", "x = 1/6", "Thử lại: 2/3 − 1/6 = 3/6 = 1/2 ≠ 5/6. Em đã quên dấu trừ của −x.", "Check: 2/3 − 1/6 = 1/2 ≠ 5/6. Watch the minus sign before x."), // lỗi: quên dấu trừ trước x
        o("x = 3/2", "x = 3/2", "Nếu x = 3/2 thì 2/3 − 3/2 = −5/6, trái dấu với 5/6.", "With x = 3/2, 2/3 − 3/2 = −5/6, opposite in sign to 5/6."), // lỗi: lấy 5/6 + 2/3
        o("x = −3/2", "x = −3/2", "Thử lại: 2/3 − (−3/2) = 13/6 ≠ 5/6. Chuyển −x sang phải, 5/6 sang trái được 2/3 − 5/6.", "Check: 2/3 − (−3/2) = 13/6 ≠ 5/6. Move x right and 5/6 left.")], // lỗi: lấy −(5/6 + 2/3)
      "Từ 2/3 − x = 5/6 chuyển vế được x = 2/3 − 5/6 = 4/6 − 5/6 = −1/6.",
      "From 2/3 − x = 5/6, x = 2/3 − 5/6 = −1/6.")
      ] },
    { id: "on-so-thuc", title: { vi: "Ôn tập · Số thực, căn bậc hai, làm tròn", en: "Review · Real numbers, square roots, rounding" },
      goal: { vi: "Mỗi kỹ năng 2 câu kiểu đề thi: một câu thông hiểu, một câu vận dụng.", en: "Two exam-style questions per skill: one to check understanding, one to apply it." },
      reviews: ["m7-real"],
      levels: [
        { key: "real-sqrt", title: { vi: "Căn bậc hai số học", en: "Arithmetic square roots" }, count: 2 },
        { key: "real-sets", title: { vi: "Số vô tỉ, số thực và giá trị tuyệt đối", en: "Irrational numbers, real numbers and absolute value" }, count: 2 },
        { key: "real-line", title: { vi: "Vị trí số thực trên trục số", en: "Placing real numbers on the number line" }, count: 2 },
        { key: "real-round", title: { vi: "Cách làm tròn số", en: "Rounding numbers" }, count: 2 }],
      questions: [
    q("real-sqrt-de1", "find-error", "real-sqrt", "m7-real", "Mai viết √16 = ±4 vì cả 4² và (−4)² đều bằng 16. Mai sai ở đâu?", "Mai writes √16 = ±4 because both 4² and (−4)² equal 16. What is wrong?",
      [
        o("√16 chỉ lấy giá trị không âm là 4", "√16 takes only nonnegative value 4", "Kí hiệu √a luôn chỉ căn bậc hai số học không âm, nên √16 chỉ bằng 4.", "The symbol √a means the nonnegative root only, so √16 = 4.", true),
        o("(−4)² bằng −16 chứ không phải 16", "(−4)² equals −16, not 16", "(−4)² = (−4) × (−4) = 16 là đúng, nhưng √16 quy ước chỉ lấy số không âm.", "(−4)² = 16 is true, yet √16 by definition takes only the nonnegative root."), // lỗi: nhầm dấu (−4)²
        o("√16 bằng 8", "√16 equals 8", "8² = 64 ≠ 16; con tìm số không âm có bình phương bằng 16.", "8² = 64 ≠ 16; find the non-negative number whose square is 16."), // lỗi: chia 16 cho 2
        o("Mai viết đúng rồi", "Mai wrote it right", "Có hai số bình phương bằng 16, nhưng kí hiệu √ chỉ lấy giá trị không âm.", "Two numbers square to 16, but the √ sign only takes the non-negative value.")], // lỗi: nhầm căn bậc hai số học với hai nghiệm
      "Căn bậc hai số học của 16 là số không âm có bình phương bằng 16, nên √16 = 4.",
      "The principal square root of 16 is nonnegative, so √16 = 4."),
    q("real-sqrt-de2", "real-world", "real-sqrt", "m7-real", "Một mảnh vườn hình vuông có diện tích 49 m². Bác nông dân rào kín bốn cạnh vườn cần bao nhiêu mét lưới?", "A square garden has area 49 m². How many metres of fence are needed around all four sides?",
      [
        o("7 m", "7 m", "7 m mới là độ dài 1 cạnh (√49 = 7); rào bốn cạnh cần nhân thêm 4.", "7 m is just one side (√49 = 7); fencing all four sides means multiplying by 4."), // lỗi: mới tìm một cạnh
        o("28 m", "28 m", "Cạnh vườn là √49 = 7 m, nên chu vi hàng rào là 7 × 4 = 28 m.", "Side length is √49 = 7 m, so perimeter is 7 × 4 = 28 m.", true),
        o("14 m", "14 m", "Hình vuông có 4 cạnh bằng nhau, con nhân độ dài một cạnh với 4 chứ không nhân 2.", "A square has 4 equal sides, so multiply one side length by 4, not by 2."), // lỗi: mới tính 2 cạnh
        o("98 m", "98 m", "Con lấy 49 × 2; phải khai căn √49 tìm cạnh trước rồi tính chu vi.", "You worked out 49 × 2; take √49 to find one side first, then find the perimeter.")], // lỗi: chia nhầm 49 : 2 rồi nhân 4
      "Cạnh hình vuông là √49 = 7 m. Chiều dài lưới rào là 7 × 4 = 28 m.",
      "Side = √49 = 7 m. Fence length = 7 × 4 = 28 m."),
    q("real-sets-de1", "explain", "real-sets", "m7-real", "Trong các số sau, số nào là số vô tỉ?", "Which of the following numbers is an irrational number?",
      [
        o("√9", "√9", "√9 = 3 là số nguyên (số hữu tỉ), không phải số vô tỉ.", "√9 = 3 is an integer (rational), not irrational."), // lỗi: thấy dấu căn là chọn vô tỉ
        o("√7", "√7", "7 không phải bình phương của số hữu tỉ nào, nên √7 là số thập phân vô hạn không tuần hoàn.", "7 is not a square of any rational, so √7 is non-terminating and non-repeating.", true),
        o("0,(3)", "0.(3)", "0,(3) = 1/3 là số thập phân vô hạn tuần hoàn nên là số hữu tỉ.", "0.(3) = 1/3 repeats, so it is a rational number."), // lỗi: nhầm vô hạn tuần hoàn với vô tỉ
        o("−2,5", "−2.5", "−2,5 = −5/2 là số thập phân hữu hạn nên là số hữu tỉ.", "−2.5 = −5/2 terminates, so it is a rational number.")], // lỗi: nhầm số âm với số vô tỉ
      "Chỉ √7 là số thập phân vô hạn không tuần hoàn, nên √7 là số vô tỉ.",
      "Only √7 is non-terminating and non-repeating, making it irrational."),
    q("real-sets-de2", "compute", "real-sets", "m7-real", "Tính giá trị biểu thức |−3,5| + |2| − |−1,5|.", "Evaluate the expression |−3.5| + |2| − |−1.5|.",
      [
        o("0", "0", "Giá trị tuyệt đối luôn không âm: |−3,5| = 3,5 và |−1,5| = 1,5.", "Absolute values are nonnegative: |−3.5| = 3.5 and |−1.5| = 1.5."), // lỗi: giữ nguyên dấu âm bên trong
        o("7", "7", "Trước |−1,5| có dấu trừ ở ngoài, nên con phải trừ đi 1,5 chứ không cộng 1,5.", "There is a minus sign outside |−1.5|, so subtract 1.5 instead of adding 1.5."), // lỗi: cộng cả 1,5 thay vì trừ
        o("4", "4", "Ta có |−3,5| = 3,5; |2| = 2; |−1,5| = 1,5. Vậy 3,5 + 2 − 1,5 = 4.", "|−3.5| = 3.5, |2| = 2, |−1.5| = 1.5, so 3.5 + 2 − 1.5 = 4.", true),
        o("−3", "−3", "|−3,5| bằng +3,5 chứ không phải −3,5.", "|−3.5| equals +3.5, not −3.5.")], // lỗi: đổi dấu sai ở số đầu
      "|−3,5| + |2| − |−1,5| = 3,5 + 2 − 1,5 = 4.",
      "|−3.5| + |2| − |−1.5| = 3.5 + 2 − 1.5 = 4."),
    q("real-line-de1", "explain", "real-line", "m7-real", "Trên trục số, điểm biểu diễn √10 nằm giữa hai số nguyên liên tiếp nào?", "On the number line, between which two consecutive integers does √10 lie?",
      [
        o("Giữa 2 và 3", "Between 2 and 3", "3² = 9 nhỏ hơn 10 nên √10 phải lớn hơn 3.", "3² = 9 is less than 10, so √10 is greater than 3."), // lỗi: nhầm 3² = 9 < 10
        o("Giữa 4 và 5", "Between 4 and 5", "4² = 16 lớn hơn 10 nên √10 phải nhỏ hơn 4.", "4² = 16 exceeds 10, so √10 must be less than 4."), // lỗi: lấy 10 : 2 = 5
        o("Giữa 3 và 4", "Between 3 and 4", "Vì 9 < 10 < 16 nên √9 < √10 < √16, tức là 3 < √10 < 4.", "Since 9 < 10 < 16, √9 < √10 < √16, so 3 < √10 < 4.", true),
        o("Giữa 9 và 11", "Between 9 and 11", "10 nằm giữa 9 và 11, nhưng đề hỏi vị trí của √10.", "10 lies between 9 and 11, not √10.")], // lỗi: bỏ qua dấu căn
      "Do 3² = 9 < 10 < 16 = 4² nên 3 < √10 < 4.",
      "Since 3² = 9 < 10 < 16 = 4², we have 3 < √10 < 4.", FIG["real-line-de1"]),
    q("real-line-de2", "what-if", "real-line", "m7-real", "Điểm M biểu diễn −√5 và điểm N biểu diễn −2 trên trục số. Điểm nào nằm bên trái hơn?", "Point M shows −√5 and point N shows −2 on the number line. Which point lies further left?",
      [
        o("Điểm N (−2)", "Point N (−2)", "Vì √5 > 2 nên khi thêm dấu trừ, chiều so sánh đảo ngược. Số nhỏ hơn nằm bên trái.", "Since √5 > 2, adding minus signs reverses the order. The smaller number lies to the left."), // lỗi: thấy √5 > 2 nên tưởng −√5 > −2
        o("Hai điểm trùng nhau", "Both points coincide", "2² = 4 khác 5 nên √5 > 2, hai điểm không trùng nhau.", "2² = 4 ≠ 5, so √5 > 2 and the points do not match."), // lỗi: nhầm √5 = 2
        o("Không so sánh được vì √5 vô tỉ", "Cannot compare since √5 is irrational", "Mọi số thực đều có vị trí rõ ràng trên trục số; vì 5 > 4 nên √5 > 2.", "Every real number sits on the number line; 5 > 4 gives √5 > 2."), // lỗi: nghĩ số vô tỉ không xếp được trên trục số
        o("Điểm M (−√5)", "Point M (−√5)", "Vì √5 > √4 = 2 nên −√5 < −2; số nhỏ hơn nằm bên trái trên trục số.", "Since √5 > 2, −√5 < −2; the smaller number lies further left.", true)],
      "Ta có √5 > 2 nên −√5 < −2, suy ra điểm M nằm bên trái điểm N.",
      "√5 > 2 implies −√5 < −2, so M lies to the left of N."),
    q("real-round-de1", "find-error", "real-round", "m7-real", "Làm tròn số 12,486 với độ chính xác 0,05 (đến hàng phần mười), Dũng viết 12,4. Dũng sai ở đâu?", "Rounding 12.486 to the nearest tenth (accuracy 0.05), Dung writes 12.4. What is wrong?",
      [
        o("Phải làm tròn đến hàng đơn vị là 12", "Must round to nearest unit 12", "Độ chính xác 0,05 ứng với làm tròn đến hàng phần mười, không phải hàng đơn vị.", "Accuracy 0.05 rounds to the nearest tenth, not the ones place."), // lỗi: nhầm độ chính xác 0,05 với 0,5
        o("Phải giữ chữ số 6 thành 12,49", "Must round to hundredths as 12.49", "12,49 là làm tròn đến hàng phần trăm (độ chính xác 0,005), hãy làm tròn đến hàng phần mười.", "12.49 is rounded to two decimal places (accuracy 0.005); round to one decimal place instead."), // lỗi: nhầm sang hàng phần trăm
        o("Dũng làm tròn đúng rồi", "Dung rounded right", "Chữ số ngay sau hàng phần mười là 8 ≥ 5 nên phải cộng thêm 1 vào 4.", "The next digit is 8 ≥ 5, so round 4 up to 5."), // lỗi: cắt cụt thay vì làm tròn
        o("Hàng phần trăm là 8 ≥ 5, phải tăng lên 12,5", "Hundredths digit 8 ≥ 5 rounds up to 12.5", "Khi làm tròn đến hàng phần mười, thấy chữ số kế tiếp là 8 ≥ 5 phải tăng lên 12,5.", "Rounding to tenths with next digit 8 ≥ 5 rounds 12.486 up to 12.5.", true)],
      "Hàng phần trăm là 8 ≥ 5 nên làm tròn 12,486 đến hàng phần mười được 12,5.",
      "The hundredths digit is 8 ≥ 5, so 12.486 rounds to 12.5."),
    q("real-round-de2", "real-world", "real-round", "m7-real", "Dân số một huyện là 148 620 người. Làm tròn số này với độ chính xác 500 (đến hàng nghìn) được bao nhiêu?", "A district has 148,620 residents. Round this number to the nearest thousand (accuracy 500).",
      [
        o("149 000 người", "149,000 residents", "Hàng nghìn là chữ số 8, hàng trăm là 6 ≥ 5 nên tăng lên 149 000.", "Thousands digit is 8 and hundreds digit is 6 ≥ 5, so round up to 149,000.", true),
        o("148 000 người", "148,000 residents", "Hàng trăm là 6 ≥ 5 nên không giữ nguyên hàng nghìn mà phải làm tròn lên.", "The hundreds digit is 6 ≥ 5, so do not keep the thousands digit; round up instead."), // lỗi: quên tăng 1 khi hàng trăm là 6
        o("148 600 người", "148,600 residents", "148 600 là làm tròn đến hàng trăm (độ chính xác 50); độ chính xác 500 làm tròn đến hàng nghìn.", "148,600 rounds to hundreds; accuracy 500 rounds to the nearest thousand."), // lỗi: làm tròn đến hàng trăm
        o("150 000 người", "150,000 residents", "150 000 là làm tròn đến hàng chục nghìn (độ chính xác 5 000), không phải 500.", "150,000 rounds to ten-thousands (accuracy 5,000), not 500.")], // lỗi: làm tròn đến hàng chục nghìn
      "Độ chính xác 500 là làm tròn đến hàng nghìn. Vì hàng trăm là 6 ≥ 5 nên được 149 000.",
      "Accuracy 500 rounds to the nearest thousand: 148,620 rounds to 149,000.")
      ] },
    { id: "on-goc-song-song", title: { vi: "Ôn tập · Góc và đường thẳng song song", en: "Review · Angles and parallel lines" },
      goal: { vi: "Mỗi kỹ năng 2 câu kiểu đề thi: một câu thông hiểu, một câu vận dụng.", en: "Two exam-style questions per skill: one to check understanding, one to apply it." },
      reviews: ["m7-angles","m7-parallel"],
      levels: [
        { key: "ang-pair", title: { vi: "Góc đối đỉnh với góc kề bù", en: "Vertical angles and supplementary adjacent angles" }, count: 2 },
        { key: "ang-proof", title: { vi: "Lập luận thay cho đo góc", en: "Reasoning instead of measuring angles" }, count: 2 },
        { key: "ang-bisect", title: { vi: "Tia phân giác của góc", en: "The bisector of an angle" }, count: 2 },
        { key: "par-pairs", title: { vi: "Cặp góc so le trong, đồng vị", en: "Alternate and corresponding angle pairs" }, count: 2 },
        { key: "par-test", title: { vi: "Cách dùng góc để kiểm tra hai đường song song", en: "Using angles to test whether two lines are parallel" }, count: 2 }],
      questions: [
    q("ang-pair-de1", "find-error", "ang-pair", "m7-angles", "Hai đường thẳng xy và zt cắt nhau tại O tạo góc ∠xOz = 55°. An tính góc kề bù ∠yOz = 35° vì lấy 90° − 55°. An sai ở đâu?", "Lines xy and zt cross at O with ∠xOz = 55°. An finds adjacent supplementary ∠yOz = 90° − 55° = 35°. What is wrong?",
      [
        o("Tổng hai góc kề bù là 180°", "Supplementary angles sum to 180°", "∠xOz và ∠yOz kề bù nên tổng bằng 180°; đúng là ∠yOz = 180° − 55° = 125°.", "∠xOz and ∠yOz are supplementary, so ∠yOz = 180° − 55° = 125°.", true),
        o("Hai góc đó bằng nhau nên ∠yOz = 55°", "They are equal so ∠yOz = 55°", "∠yOt mới đối đỉnh với ∠xOz nên bằng 55°; còn ∠yOz kề bù với ∠xOz.", "∠yOt is vertically opposite to ∠xOz (55°), whereas ∠yOz is supplementary to it."), // lỗi: nhầm kề bù với đối đỉnh
        o("An trừ sai 90° − 55°", "An subtracted 90° − 55° wrong", "90° − 55° đúng bằng 35°; con xem lại tổng hai góc kề bù bằng bao nhiêu độ.", "90° − 55° is indeed 35°; check what two adjacent supplementary angles add up to."), // lỗi: tưởng sai phép trừ
        o("An tính đúng rồi", "An calculated right", "Hai góc này kề bù trên một đường thẳng; con xem lại tổng của chúng.", "These two angles lie on a straight line; check what their sum should be.")], // lỗi: nhầm kề bù với phụ nhau
      "Hai góc kề bù có tổng bằng 180°, nên ∠yOz = 180° − 55° = 125°.",
      "Adjacent supplementary angles sum to 180°, giving ∠yOz = 125°.", FIG["ang-pair-de1"]),
    q("ang-pair-de2", "compute", "ang-pair", "m7-angles", "Hai đường thẳng AB và CD cắt nhau tại O sao cho ∠AOC = 130°. Tính số đo góc đối đỉnh ∠BOD và góc kề bù ∠AOD.", "Lines AB and CD intersect at O with ∠AOC = 130°. Find vertically opposite ∠BOD and supplementary ∠AOD.",
      [
        o("∠BOD = 50° và ∠AOD = 130°", "∠BOD = 50° and ∠AOD = 130°", "Con bị đổi chỗ hai góc: xem lại góc nào đối đỉnh và góc nào kề bù với ∠AOC.", "You swapped the two angles: check which one is vertically opposite and which is supplementary to ∠AOC."), // lỗi: đảo vai trò đối đỉnh và kề bù
        o("∠BOD = 130° và ∠AOD = 50°", "∠BOD = 130° and ∠AOD = 50°", "Hai góc đối đỉnh bằng nhau nên ∠BOD = 130°; hai góc kề bù cho ∠AOD = 180° − 130° = 50°.", "Opposite angles are equal (∠BOD = 130°) and supplementary ∠AOD = 180° − 130° = 50°.", true),
        o("∠BOD = 130° và ∠AOD = 130°", "∠BOD = 130° and ∠AOD = 130°", "Chỉ khi hai đường vuông góc bốn góc mới bằng nhau; ∠AOD kề bù với ∠AOC.", "All four angles are equal only when the lines are perpendicular; ∠AOD is supplementary to ∠AOC."), // lỗi: tưởng bốn góc đều bằng nhau
        o("∠BOD = 50° và ∠AOD = 50°", "∠BOD = 50° and ∠AOD = 50°", "∠BOD đối đỉnh với ∠AOC nên giữ nguyên 130°, không trừ từ 180°.", "∠BOD is vertically opposite ∠AOC, so it stays 130°.")], // lỗi: lấy 180° − 130° cho cả hai góc
      "∠BOD = ∠AOC = 130° (đối đỉnh) và ∠AOD = 180° − 130° = 50° (kề bù).",
      "∠BOD = 130° (vertically opposite) and ∠AOD = 50° (supplementary).", FIG["ang-pair-de2"]),
    q("ang-proof-de1", "explain", "ang-proof", "m7-angles", "Trên đường thẳng xy có hai tia Oz, Ot cùng phía với ∠xOz = 40°, ∠zOt = 65°. Vì sao tính được ∠tOy = 75° mà không cần đo?", "On line xy, rays Oz and Ot lie on the same side with ∠xOz = 40° and ∠zOt = 65°. Why can you find ∠tOy = 75° without a protractor?",
      [
        o("Vì ba góc tạo thành một góc vuông 90°", "Because the three angles form a 90° angle", "Hai tia Ox, Oy đối nhau trên đường thẳng xy tạo góc bao nhiêu độ?", "What angle do opposite rays Ox and Oy on the straight line xy form?"), // lỗi: nhầm góc bẹt với góc vuông
        o("Vì nhìn hình thấy góc ∠tOy gần vuông", "Because ∠tOy looks close to right", "Trong hình học phải lập luận từ dữ kiện đường thẳng xy, không ước lượng bằng mắt.", "In geometry, reason from the straight line xy rather than estimating by eye."), // lỗi: suy luận bằng mắt
        o("Ba góc tạo thành góc bẹt 180°", "Three angles form a 180° line", "Ta có ∠xOz + ∠zOt + ∠tOy = 180°, nên ∠tOy = 180° − 40° − 65° = 75°.", "∠xOz + ∠zOt + ∠tOy = 180°, so ∠tOy = 180° − 40° − 65° = 75°.", true),
        o("Vì ∠tOy đối đỉnh với ∠zOt", "Because ∠tOy is vertically opposite ∠zOt", "Hai góc này kề nhau chung cạnh Ot, không phải hai góc đối đỉnh.", "These two angles share side Ot and are adjacent, not vertically opposite.")], // lỗi: gọi sai quan hệ góc
      "Ba góc kề nhau tạo góc bẹt 180°, nên lập luận được ∠tOy = 180° − 40° − 65° = 75°.",
      "Three adjacent angles on a line sum to 180°, giving ∠tOy = 75°.", FIG["ang-proof-de1"]),
    q("ang-proof-de2", "find-error", "ang-proof", "m7-angles", "Cho ∠xOy = 120° và tia Oz nằm trong góc đó sao cho ∠xOz = 45°. Hà đo bằng thước thấy ∠zOy = 78° rồi ghi đáp số 78°. Hà sai ở đâu?", "Given ∠xOy = 120° and ray Oz inside it with ∠xOz = 45°, Ha measures ∠zOy = 78° with a protractor and writes 78°. What is wrong?",
      [
        o("Đáp số phải là 120° + 45° = 165°", "Answer must be 120° + 45° = 165°", "Tia Oz nằm trong ∠xOy nên ∠zOy phải nhỏ hơn 120°: 120° − 45° = 75°.", "Ray Oz lies inside ∠xOy, so ∠zOy = 120° − 45° = 75°, not 165°."), // lỗi: cộng hai góc thay vì trừ
        o("Thước đo đúng, đề cho sai số đo", "Protractor is right, problem data is wrong", "Đo tay luôn có sai số; bài toán yêu cầu tính đúng theo giả thiết đề bài.", "Hand measurements have error; always compute from the given values."), // lỗi: tin đo thực tế hơn giả thiết
        o("Phải chia đôi 120° được 60°", "Must halve 120° to get 60°", "Đề cho ∠xOz = 45° chứ không nói Oz là tia phân giác.", "∠xOz = 45° is given; Oz is not an angle bisector."), // lỗi: tự cho Oz là tia phân giác
        o("Tin đo tay thay vì trừ 120° − 45°", "Trusted protractor over 120° − 45°", "Phép đo có sai số; lập luận đúng cho ∠zOy = ∠xOy − ∠xOz = 120° − 45° = 75°.", "Measurement has error; exact reasoning gives ∠zOy = 120° − 45° = 75°.", true)],
      "Lập luận từ giả thiết: ∠zOy = ∠xOy − ∠xOz = 120° − 45° = 75°, không dùng số đo tay bị lệch.",
      "Reasoning gives ∠zOy = 120° − 45° = 75°, avoiding protractor error.", FIG["ang-proof-de2"]),
    q("ang-bisect-de1", "find-error", "ang-bisect", "m7-angles", "Cho ∠AOB = 80°. Tia OC nằm ngoài ∠AOB và ∠BOC = 80°. Nam nói OC là tia phân giác của ∠AOB. Nam sai ở đâu?", "Given ∠AOB = 80° and ray OC outside ∠AOB with ∠BOC = 80°, Nam calls OC the bisector of ∠AOB. What is wrong?",
      [
        o("Vì 80° không chia hết cho 2", "Because 80° is not divisible by 2", "80° chia hết cho 2 bằng 40°; con xem lại vị trí của tia OC so với ∠AOB.", "80° divides evenly by 2 to give 40°; check where ray OC lies relative to ∠AOB."), // lỗi: nhầm số học
        o("Tia phân giác phải nằm trong góc đó", "An angle bisector must lie inside the angle", "OC không nằm giữa OA và OB; đúng ra OB mới là tia phân giác của ∠AOC.", "OC is outside ∠AOB; actually OB is the bisector of ∠AOC.", true),
        o("Vì ∠AOB và ∠BOC không bằng nhau", "Because ∠AOB and ∠BOC are unequal", "Hai góc đều bằng 80°, nhưng con kiểm tra thêm điều kiện vị trí của tia OC.", "Both angles are 80°, so check the position condition for ray OC as well."), // lỗi: đọc sai hình
        o("Nam nói đúng rồi", "Nam is right", "Tia phân giác phải thỏa hai điều kiện: nằm giữa hai cạnh và tạo hai góc bằng nhau.", "A bisector must lie between the two rays and form two equal angles.")], // lỗi: quên điều kiện tia nằm giữa
      "Tia OC nằm ngoài ∠AOB nên không thể là tia phân giác của ∠AOB (OB mới là tia phân giác của ∠AOC).",
      "Ray OC lies outside ∠AOB, so it cannot bisect ∠AOB (OB bisects ∠AOC).", FIG["ang-bisect-de1"]),
    q("ang-bisect-de2", "compute", "ang-bisect", "m7-angles", "Cho hai góc kề bù ∠xOy và ∠yOz với ∠xOy = 110°. Vẽ tia phân giác Ot của ∠yOz. Tính số đo ∠xOt.", "Angles ∠xOy and ∠yOz are adjacent supplementary with ∠xOy = 110°. Ray Ot bisects ∠yOz. Find ∠xOt.",
      [
        o("145°", "145°", "∠yOz = 180° − 110° = 70°. Tia phân giác Ot cho ∠yOt = 35°, nên ∠xOt = 110° + 35° = 145°.", "∠yOz = 70°, so ∠yOt = 35° and ∠xOt = 110° + 35° = 145°.", true),
        o("35°", "35°", "35° là số đo ∠yOt; đề hỏi ∠xOt = ∠xOy + ∠yOt, con cộng thêm 110°.", "35° is ∠yOt; the question asks for ∠xOt = ∠xOy + ∠yOt, so add 110°."), // lỗi: mới tính ∠yOt
        o("70°", "70°", "70° là cả góc ∠yOz; cần cộng một nửa của 70° vào 110° để được ∠xOt.", "70° is all of ∠yOz; add half of 70° to 110° to get ∠xOt."), // lỗi: nhầm sang ∠yOz
        o("125°", "125°", "180° − 110° = 70°, chia đôi là 35°; con cộng lại 110° + 35° cho cẩn thận.", "180° − 110° = 70°, half is 35°; add 110° + 35° again carefully.")], // lỗi: trừ sai 180° − 110° hoặc chia đôi sai
      "∠yOz = 180° − 110° = 70°, nên ∠yOt = 35° và ∠xOt = 110° + 35° = 145°.",
      "∠yOz = 70°, ∠yOt = 35°, so ∠xOt = 110° + 35° = 145°.", FIG["ang-bisect-de2"]),
    q("par-pairs-de1", "explain", "par-pairs", "m7-parallel", "Đường thẳng c cắt hai đường thẳng a, b tại A và B như hình vẽ. Cặp góc nào là cặp góc so le trong?", "Transversal c crosses lines a and b at A and B as shown. Which pair are alternate interior angles?",
      [
        o("∠A1 và ∠B1", "∠A1 and ∠B1", "∠A1 và ∠B1 nằm cùng phía đường c ở vị trí tương ứng nên là cặp góc đồng vị.", "∠A1 and ∠B1 are in matching spots on the same side, so they are corresponding."), // lỗi: nhầm đồng vị với so le trong
        o("∠A3 và ∠B2", "∠A3 and ∠B2", "∠A3 và ∠B2 đều nằm cùng bên phải đường c nên là cặp góc trong cùng phía.", "∠A3 and ∠B2 lie on the same side of c (co-interior), not alternate."), // lỗi: nhầm trong cùng phía với so le trong
        o("∠A1 và ∠A3", "∠A1 and ∠A3", "∠A1 và ∠A3 chung đỉnh A nên là hai góc đối đỉnh, không phải so le trong.", "∠A1 and ∠A3 share vertex A, so they are vertically opposite."), // lỗi: nhầm đối đỉnh với so le trong
        o("∠A3 và ∠B1", "∠A3 and ∠B1", "∠A3 và ∠B1 nằm giữa hai đường a, b và ở hai phía khác nhau của đường c.", "∠A3 and ∠B1 lie between lines a and b on opposite sides of c.", true)],
      "∠A3 (dưới phải của A) và ∠B1 (trên trái của B) nằm miền trong, khác phía đường c nên so le trong.",
      "∠A3 and ∠B1 are interior angles on opposite sides of c, so they are alternate interior.", FIG["par-pairs-de1"]),
    q("par-pairs-de2", "compute", "par-pairs", "m7-parallel", "Cho a // b, đường thẳng c cắt a tại A, cắt b tại B, ∠A2 = 115°. Tính ∠B2 và ∠B1.", "Given a // b, line c cuts a at A and b at B with ∠A2 = 115°. Find ∠B2 and ∠B1.",
      [
        o("∠B2 = 65° và ∠B1 = 115°", "∠B2 = 65° and ∠B1 = 115°", "∠B2 đồng vị với ∠A2 nên bằng nhau, còn ∠B1 kề bù với ∠B2; con tính lại hai góc nhé.", "∠B2 corresponds to ∠A2 so they are equal, and ∠B1 is supplementary to ∠B2; recalculate both."), // lỗi: đảo vai trò đồng vị và kề bù
        o("∠B2 = 115° và ∠B1 = 115°", "∠B2 = 115° and ∠B1 = 115°", "∠B1 và ∠B2 kề bù nên tổng bằng 180°; con lấy 180° trừ 115° để tìm ∠B1 nhé.", "∠B1 and ∠B2 are supplementary so they add to 180°; subtract 115° from 180° to find ∠B1."), // lỗi: tưởng hai góc kề bù bằng nhau
        o("∠B2 = 115° và ∠B1 = 65°", "∠B2 = 115° and ∠B1 = 65°", "Vì a // b nên góc đồng vị ∠B2 = ∠A2 = 115°; ∠B1 kề bù ∠B2 nên bằng 180° − 115° = 65°.", "Since a // b, corresponding ∠B2 = 115° and supplementary ∠B1 = 180° − 115° = 65°.", true),
        o("∠B2 = 65° và ∠B1 = 65°", "∠B2 = 65° and ∠B1 = 65°", "∠B2 đồng vị với ∠A2 nên bằng đúng ∠A2, không trừ từ 180° nhé.", "∠B2 corresponds to ∠A2 so it equals ∠A2, without subtracting from 180°.")], // lỗi: lấy 180° − 115° cho cả hai góc
      "Do a // b nên ∠B2 = ∠A2 = 115° (đồng vị), và ∠B1 = 180° − 115° = 65° (kề bù với ∠B2).",
      "Because a // b, ∠B2 = 115° (corresponding) and ∠B1 = 180° − 115° = 65° (supplementary).", FIG["par-pairs-de2"]),
    q("par-test-de1", "find-error", "par-test", "m7-parallel", "Đường c cắt a, b tại A, B tạo hai góc so le trong 72° và 75°. Dũng bảo a // b vì hai góc gần bằng nhau. Sai đâu?", "Line c cuts a and b at A and B with alternate interior angles 72° and 75°. Dung claims a // b since they are close. What is wrong?",
      [
        o("Hai góc so le trong phải bằng nhau", "Alternate interior angles must be equal", "Vì 72° ≠ 75° nên hai đường a và b không song song, kéo dài ra sẽ cắt nhau.", "Since 72° ≠ 75°, lines a and b are not parallel and will intersect.", true),
        o("Hai góc so le trong phải có tổng 180°", "Alternate interior angles must sum to 180°", "Cặp góc so le trong không xét tổng 180°. Con nhớ lại dấu hiệu song song của cặp góc này.", "A sum of 180° is not the test for alternate interior angles. Recall the test for this pair."), // lỗi: nhầm dấu hiệu so le trong với trong cùng phía
        o("Hai góc phải cùng bằng 90° mới song song", "Both angles must be 90° to be parallel", "Hai góc không cần phải là 90°; con nhớ lại điều kiện của cặp góc so le trong để a // b nhé.", "The angles do not have to be 90°; recall the condition on alternate interior angles for a // b."), // lỗi: bó hẹp điều kiện song song
        o("Dũng kết luận đúng rồi", "Dung is right", "Lệch dù chỉ 3° thì hai đường thẳng vẫn sẽ cắt nhau khi kéo dài.", "Even a 3° difference means the lines will eventually cross.")], // lỗi: chấp nhận góc gần bằng nhau
      "Muốn a // b thì cặp góc so le trong phải bằng đúng nhau; 72° ≠ 75° nên a không song song b.",
      "For a // b, alternate interior angles must be equal; 72° ≠ 75° means not parallel.", FIG["par-test-de1"]),
    q("par-test-de2", "explain", "par-test", "m7-parallel", "Nhìn hình: đường c cắt m, n có ∠M1 = 120° và ∠N2 = 60° (kề bù ∠N1). Hai đường m, n có song song không?", "Line c cuts m and n with ∠M1 = 120°, and ∠N2 = 60° supplementary to corresponding ∠N1. Are m and n parallel?",
      [
        o("Không, vì 120° khác 60°", "No, because 120° differs from 60°", "∠M1 và ∠N2 không đồng vị; con tính góc kề bù ∠N1 trước rồi mới so với ∠M1 nhé.", "∠M1 and ∠N2 are not corresponding; find the supplementary angle ∠N1 first, then compare with ∠M1."), // lỗi: so trực tiếp hai góc không đồng vị
        o("Không, vì chưa biết góc đối đỉnh", "No, because opposite angles are unknown", "Từ ∠N2 = 60° con tính ngay được góc kề bù ∠N1 rồi so với góc đồng vị ∠M1 nhé.", "From ∠N2 = 60°, work out the supplementary angle ∠N1 and compare it with ∠M1."), // lỗi: không dùng quan hệ kề bù
        o("Có, vì ∠N1 = 120° = ∠M1", "Yes, because ∠N1 = 120° = ∠M1", "Hai góc đồng vị ∠M1 và ∠N1 cùng bằng 120° nên m // n.", "Corresponding angles ∠M1 and ∠N1 are both 120°, so m // n.", true),
        o("Chưa đủ dữ kiện để kết luận", "Not enough information", "Đủ dữ kiện rồi: con tính góc kề bù ∠N1 từ ∠N2 = 60° rồi so với góc đồng vị ∠M1 nhé.", "There is enough information: find ∠N1 from ∠N2 = 60° and compare it with ∠M1.")], // lỗi: bỏ sót tính chất kề bù
      "Tính ∠N1 = 180° − 60° = 120° = ∠M1. Vì cặp góc đồng vị bằng nhau nên m // n.",
      "∠N1 = 180° − 60° = 120° = ∠M1; equal corresponding angles prove m // n.", FIG["par-test-de2"])
      ] },
    { id: "on-tam-giac", title: { vi: "Ôn tập · Tam giác bằng nhau, tam giác cân", en: "Review · Congruent and isosceles triangles" },
      goal: { vi: "Mỗi kỹ năng 2 câu kiểu đề thi: một câu thông hiểu, một câu vận dụng.", en: "Two exam-style questions per skill: one to check understanding, one to apply it." },
      reviews: ["m7-congruent-triangles","m7-right-triangle-congruence","m7-isosceles"],
      levels: [
        { key: "cong-sum", title: { vi: "Tổng ba góc của tam giác", en: "The angle sum of a triangle" }, count: 2 },
        { key: "cong-case", title: { vi: "Các trường hợp bằng nhau của tam giác", en: "The congruence cases for triangles" }, count: 2 },
        { key: "rt-case", title: { vi: "Các trường hợp bằng nhau của tam giác vuông", en: "The congruence cases for right triangles" }, count: 2 },
        { key: "rt-angle", title: { vi: "Hai góc nhọn của tam giác vuông", en: "The two acute angles of a right triangle" }, count: 2 },
        { key: "iso-angle", title: { vi: "Góc ở đáy và góc ở đỉnh của tam giác cân", en: "Base angles and the apex angle of an isosceles triangle" }, count: 2 },
        { key: "iso-axis", title: { vi: "Trục đối xứng và đường trung trực của tam giác cân", en: "The axis of symmetry and perpendicular bisector of an isosceles triangle" }, count: 2 }],
      questions: [
    q("cong-sum-de1", "find-error", "cong-sum", "m7-congruent-triangles", "Cho ΔABC có ∠A = 50° và ∠B = 65°. Quang tính ∠C = 75° vì nhầm 50° + 65° = 105°. Quang sai ở đâu?", "In ΔABC with ∠A = 50° and ∠B = 65°, Quang gets ∠C = 75° by adding 50° + 65° = 105°. What is wrong?",
      [
        o("Tổng ba góc tam giác phải bằng 360°", "Triangle angles must sum to 360°", "Tổng ba góc của tam giác là 180°, không phải 360°.", "Angles in a triangle sum to 180°, not 360°."), // lỗi: nhầm tổng góc tam giác với tứ giác
        o("Cộng sai 50° + 65° = 115°", "Added 50° + 65° = 115° wrong", "50° + 65° = 115°, do đó ∠C = 180° − 115° = 65°, không phải 75°.", "50° + 65° = 115°, giving ∠C = 180° − 115° = 65°, not 75°.", true),
        o("Phải lấy 90° − 65° = 25°", "Must do 90° − 65° = 25°", "∠A = 50° chứ không phải 90°, nên phải lấy 180° trừ tổng hai góc.", "∠A is 50°, not 90°, so subtract both angles from 180°."), // lỗi: tưởng tam giác vuông tại A
        o("Quang tính đúng rồi", "Quang calculated right", "Thử cộng lại: 50° + 65° + 75° = 190° > 180°, nên 75° sai.", "Check sum: 50° + 65° + 75° = 190° > 180°, so 75° is wrong.")], // lỗi: không kiểm tra lại tổng
      "∠A + ∠B = 50° + 65° = 115°, nên ∠C = 180° − 115° = 65°.",
      "∠A + ∠B = 115°, so ∠C = 180° − 115° = 65°.", FIG["cong-sum-de1"]),
    q("cong-sum-de2", "compute", "cong-sum", "m7-congruent-triangles", "Cho ΔDEF có ∠D = 40°, ∠E = 85°. Kéo dài cạnh EF về phía F lấy điểm K. Tính góc ngoài ∠DFK.", "In ΔDEF, ∠D = 40° and ∠E = 85°. Extend EF past F to K. Find the exterior angle ∠DFK.",
      [
        o("55°", "55°", "55° là góc trong ∠DFE; góc ngoài ∠DFK kề bù với nó, con lấy 180° trừ 55°.", "55° is the interior angle ∠DFE; the exterior angle ∠DFK is supplementary to it, so take 180° − 55°."), // lỗi: tính góc trong ∠DFE thay vì góc ngoài
        o("140°", "140°", "Góc ngoài bằng tổng hai góc trong không kề với nó; con cộng lại 40° + 85°.", "An exterior angle equals the sum of the two opposite interior angles; add 40° + 85° again."), // lỗi: lấy 180° − 40°
        o("95°", "95°", "95° là 180° − ∠E, không phải góc ngoài tại F.", "95° is 180° − ∠E, not the exterior angle at F."), // lỗi: lấy 180° − 85°
        o("125°", "125°", "Góc ngoài tại F bằng tổng hai góc trong không kề: ∠DFK = 40° + 85° = 125°.", "Exterior angle ∠DFK = ∠D + ∠E = 40° + 85° = 125°.", true)],
      "∠DFE = 180° − 40° − 85° = 55°, nên góc ngoài ∠DFK = 180° − 55° = 125° (cũng bằng 40° + 85°).",
      "∠DFE = 55°, so exterior ∠DFK = 180° − 55° = 125° (= 40° + 85°).", FIG["cong-sum-de2"]),
    q("cong-case-de1", "find-error", "cong-case", "m7-congruent-triangles", "Cho ΔABC và ΔMNP có AB = MN = 7 cm, AC = MP = 6 cm, ∠B = ∠N = 45°. Chi kết luận ΔABC = ΔMNP (c.g.c). Chi sai đâu?", "ΔABC and ΔMNP have AB = MN = 7 cm, AC = MP = 6 cm, and ∠B = ∠N = 45°. Chi claims ΔABC = ΔMNP by SAS. What is wrong?",
      [
        o("Cạnh 6 cm và 7 cm không thể chung một tam giác", "6 cm and 7 cm cannot be sides of one triangle", "Hai cạnh 6 cm và 7 cm vẫn tạo được tam giác. Lỗi nằm ở vị trí của góc bằng nhau.", "Sides of 6 cm and 7 cm can still form a triangle. The mistake is the position of the equal angle."), // lỗi: nghi ngờ số đo thay vì xét góc xen giữa
        o("Phải kết luận theo trường hợp g.c.g", "Must use ASA instead", "Chỉ có một cặp góc bằng nhau nên không thể dùng g.c.g.", "Only one pair of angles is equal, so ASA does not apply."), // lỗi: đổi sang g.c.g vô căn cứ
        o("Góc B, N không xen giữa hai cạnh", "Angles B, N are not included", "Góc xen giữa AB và AC là ∠A, không phải ∠B, nên chưa dùng được c.g.c.", "The angle between AB and AC is ∠A, not ∠B, so SAS fails.", true),
        o("Chi kết luận đúng rồi", "Chi is right", "Hình cho thấy hai tam giác có cùng số đo này mà vẫn khác nhau, nên Chi sai.", "The figure shows two triangles with these measures that still differ, so Chi is wrong.")], // lỗi: quên điều kiện góc xen giữa
      "Trường hợp c.g.c đòi hỏi góc bằng nhau phải xen giữa hai cạnh (tức ∠A = ∠M), còn ∠B không xen giữa AB và AC.",
      "SAS requires the included angle (∠A = ∠M); ∠B is not between AB and AC.", FIG["cong-case-de1"]),
    q("cong-case-de2", "explain", "cong-case", "m7-congruent-triangles", "Cho hình vẽ có hai đoạn thẳng AC và BD cắt nhau tại trung điểm O của mỗi đoạn (OA = OC, OB = OD). ΔOAB = ΔOCD theo trường hợp nào?", "Segments AC and BD bisect each other at O (OA = OC, OB = OD). Which congruence rule proves ΔOAB = ΔOCD?",
      [
        o("Cạnh – góc – cạnh (c.g.c)", "Side – Angle – Side (SAS)", "Ta có OA = OC, OB = OD và góc xen giữa ∠AOB = ∠COD (đối đỉnh), nên bằng nhau theo c.g.c.", "OA = OC, OB = OD, and included ∠AOB = ∠COD (vertically opposite) give SAS.", true),
        o("Cạnh – cạnh – cạnh (c.c.c)", "Side – Side – Side (SSS)", "Chưa cho AB = CD từ đầu; con tìm cặp góc đối đỉnh tại O để chọn trường hợp đúng.", "AB = CD is not given; look for vertically opposite angles at O to pick the right congruence rule."), // lỗi: tự cho AB = CD trước khi chứng minh
        o("Góc – cạnh – góc (g.c.g)", "Angle – Side – Angle (ASA)", "Mới chỉ có một cặp góc đối đỉnh tại O, chưa có hai cặp góc bằng nhau.", "We only have one pair of equal angles at O, not two."), // lỗi: chỉ có 1 cặp góc
        o("Không đủ điều kiện bằng nhau", "Not enough conditions", "Hai đoạn thẳng cắt nhau tại O luôn tạo cặp góc đối đỉnh ∠AOB = ∠COD.", "Crossing segments at O always form equal vertically opposite angles.")], // lỗi: quên cặp góc đối đỉnh tại O
      "Xét ΔOAB và ΔOCD có OA = OC, ∠AOB = ∠COD (đối đỉnh), OB = OD, nên bằng nhau theo c.g.c.",
      "OA = OC, ∠AOB = ∠COD (opposite), OB = OD prove ΔOAB = ΔOCD by SAS.", FIG["cong-case-de2"]),
    q("rt-case-de1", "find-error", "rt-case", "m7-right-triangle-congruence", "Nhìn hình: ΔABC vuông tại A, ΔDEF vuông tại D có ∠B = ∠E = 35°, ∠C = ∠F = 55°. Phong bảo ΔABC = ΔDEF. Sai đâu?", "Right triangles ΔABC (right at A) and ΔDEF (right at D) have ∠B = ∠E = 35° and ∠C = ∠F = 55°. Phong claims ΔABC = ΔDEF. What is wrong?",
      [
        o("Tổng hai góc nhọn không bằng 90°", "Acute angles do not sum to 90°", "35° + 55° đúng bằng 90°. Xem lại giả thiết đã có đủ điều kiện về cạnh chưa.", "35° + 55° is indeed 90°. Check whether the given information includes any sides."), // lỗi: cộng nhầm 35° + 55°
        o("Phải viết ΔABC = ΔDFE", "Must write ΔABC = ΔDFE", "Thứ tự đỉnh khớp góc, nhưng chỉ có ba góc bằng nhau chưa đủ để hai tam giác bằng nhau.", "Vertices match angles, yet equal angles alone cannot prove congruence."), // lỗi: tưởng sai thứ tự đỉnh
        o("Phong kết luận đúng rồi", "Phong is right", "Hai tam giác có thể cùng ba góc nhưng một hình to, một hình nhỏ nên không bằng nhau.", "Two triangles can share all angles while having different sizes."), // lỗi: nhầm đồng dạng với bằng nhau
        o("Chưa có cặp cạnh nào bằng nhau", "No pair of sides is equal", "Mọi trường hợp bằng nhau của tam giác vuông đều cần ít nhất một cặp cạnh bằng nhau.", "Every right-triangle congruence rule requires at least one pair of equal sides.", true)],
      "Chỉ biết ba góc bằng nhau thì hai tam giác có thể khác kích thước; phải có ít nhất một cặp cạnh bằng nhau.",
      "Equal angles alone allow different sizes; at least one equal side pair is required.", FIG["rt-case-de1"]),
    q("rt-case-de2", "explain", "rt-case", "m7-right-triangle-congruence", "Cho ΔABC cân tại A, kẻ đường cao AH vuông góc BC (H thuộc BC). Hai tam giác vuông ΔAHB và ΔAHC bằng nhau theo trường hợp nào?", "In isosceles ΔABC (AB = AC), altitude AH is perpendicular to BC. Which rule proves ΔAHB = ΔAHC?",
      [
        o("Hai cạnh góc vuông", "Two legs (LL)", "Chưa có HB = HC từ giả thiết. Xem lại hai tam giác vuông đã có sẵn những cặp cạnh nào bằng nhau.", "HB = HC is not given. Check which pairs of sides are already known to be equal."), // lỗi: tự cho HB = HC trước khi chứng minh
        o("Cạnh huyền – cạnh góc vuông", "Hypotenuse – Leg (HL)", "Hai tam giác vuông tại H có cạnh huyền AB = AC và cạnh góc vuông chung AH.", "Both right triangles share leg AH and have equal hypotenuses AB = AC.", true),
        o("Cạnh huyền – góc nhọn tại đỉnh A", "Hypotenuse – Acute angle at A", "Đề chỉ cho AH là đường cao, chưa cho ∠BAH = ∠CAH.", "AH is given as an altitude, not yet an angle bisector."), // lỗi: tự cho AH là phân giác
        o("Chưa đủ dữ kiện bằng nhau", "Not enough conditions", "Cạnh góc vuông AH dùng chung cho cả hai tam giác vuông, nên đã đủ dữ kiện để kết luận bằng nhau.", "The right-angle side AH is shared by both right triangles, so there is enough information.")], // lỗi: quên cạnh chung AH
      "ΔAHB và ΔAHC vuông tại H có AB = AC (cạnh huyền) và AH chung (cạnh góc vuông), nên bằng nhau theo cạnh huyền – cạnh góc vuông.",
      "Right triangles ΔAHB and ΔAHC have AB = AC (hypotenuse) and shared leg AH (HL rule).", FIG["rt-case-de2"]),
    q("rt-angle-de1", "compute", "rt-angle", "m7-right-triangle-congruence", "Cho ΔMNP vuông tại M có ∠N = 32°. Tính số đo góc nhọn ∠P.", "In right triangle ΔMNP with right angle at M and ∠N = 32°, find acute angle ∠P.",
      [
        o("58°", "58°", "Trong tam giác vuông, hai góc nhọn phụ nhau: ∠P = 90° − 32° = 58°.", "In a right triangle, acute angles sum to 90°: ∠P = 90° − 32° = 58°.", true),
        o("148°", "148°", "Đã có góc vuông ∠M = 90° nên tổng hai góc nhọn chỉ là 90°, không trừ từ 180°.", "∠M already takes 90°, so subtract 32° from 90°, not 180°."), // lỗi: lấy 180° − 32° quên góc vuông
        o("68°", "68°", "Kiểm tra lại: 68° + 32° = 100° > 90°. Hãy tính lại phép trừ 90° − 32°.", "Check again: 68° + 32° = 100° > 90°. Recalculate 90° − 32°."), // lỗi: trừ nhầm có nhớ 90 − 32
        o("32°", "32°", "Chỉ tam giác vuông cân mới có hai góc nhọn 45° bằng nhau; hãy tính 90° − 32°.", "Only an isosceles right triangle has equal 45° acute angles; calculate 90° − 32°.")], // lỗi: tưởng hai góc nhọn luôn bằng nhau
      "Hai góc nhọn của tam giác vuông phụ nhau nên ∠P = 90° − 32° = 58°.",
      "Acute angles of a right triangle are complementary: ∠P = 90° − 32° = 58°.", FIG["rt-angle-de1"]),
    q("rt-angle-de2", "real-world", "rt-angle", "m7-right-triangle-congruence", "Chiếc thang dựa vào tường thẳng đứng tạo với mặt đất nằm ngang góc 68°. Hỏi thang tạo với tường một góc bao nhiêu độ?", "A ladder leans against a vertical wall, making a 68° angle with the horizontal ground. What angle does it make with the wall?",
      [
        o("112°", "112°", "Tường vuông góc mặt đất tạo góc 90°, nên tổng hai góc nhọn chỉ là 90° chứ không phải 180°.", "The wall meets the ground at 90°, so the two acute angles add up to 90°, not 180°."), // lỗi: lấy 180° − 68°
        o("32°", "32°", "32° + 68° = 100° > 90°. Hãy tính lại phép trừ 90° − 68°.", "32° + 68° = 100° > 90°. Recalculate 90° − 68°."), // lỗi: trừ nhầm 90° − 68°
        o("68°", "68°", "Hai góc nhọn cộng lại bằng 90°; 68° + 68° = 136° là sai.", "The two acute angles sum to 90°, whereas 68° + 68° = 136°."), // lỗi: cho hai góc bằng nhau
        o("22°", "22°", "Tường, mặt đất và thang tạo tam giác vuông, nên góc với tường là 90° − 68° = 22°.", "Wall, ground, and ladder form a right triangle: 90° − 68° = 22°.", true)],
      "Tam giác tạo bởi tường, mặt đất và thang vuông tại chân tường, nên góc cần tìm là 90° − 68° = 22°.",
      "In the right triangle formed, the angle with the wall is 90° − 68° = 22°.", FIG["rt-angle-de2"]),
    q("iso-angle-de1", "compute", "iso-angle", "m7-isosceles", "Cho ΔABC cân tại A có góc ở đỉnh ∠A = 50°. Tính số đo góc ở đáy ∠B.", "In isosceles ΔABC with AB = AC and vertex angle ∠A = 50°, find base angle ∠B.",
      [
        o("130°", "130°", "130° là tổng cả hai góc đáy ∠B + ∠C; con cần chia đôi để tìm ∠B.", "130° is the sum of both base angles ∠B + ∠C; divide by 2 to find ∠B."), // lỗi: quên chia đôi tổng hai góc ở đáy
        o("65°", "65°", "Hai góc ở đáy bằng nhau nên ∠B = (180° − 50°) : 2 = 130° : 2 = 65°.", "Base angles are equal, so ∠B = (180° − 50°) ÷ 2 = 65°.", true),
        o("50°", "50°", "ΔABC cân tại A nên ∠B = ∠C chứ không bằng ∠A; tổng ba góc phải là 180°.", "Isosceles at A means ∠B = ∠C, not ∠A; three 50° angles sum to only 150°."), // lỗi: nhầm góc ở đáy bằng góc ở đỉnh
        o("80°", "80°", "∠A = 50° là góc ở đỉnh, không phải góc ở đáy nên không nhân đôi 50°.", "50° is the vertex angle, not a base angle, so do not double it.")], // lỗi: lấy 180° − 2 × 50°
      "Vì ΔABC cân tại A nên ∠B = ∠C = (180° − 50°) : 2 = 65°.",
      "Since AB = AC, ∠B = ∠C = (180° − 50°) ÷ 2 = 65°.", FIG["iso-angle-de1"]),
    q("iso-angle-de2", "find-error", "iso-angle", "m7-isosceles", "Cho ΔDEF cân tại D có góc ở đáy ∠E = 70°. Sơn tính góc ở đỉnh ∠D = (180° − 70°) : 2 = 55°. Sơn sai ở đâu?", "In isosceles ΔDEF with DE = DF and base angle ∠E = 70°, Son finds ∠D = (180° − 70°) ÷ 2 = 55°. What is wrong?",
      [
        o("Phải lấy 90° − 70° = 20°", "Must do 90° − 70° = 20°", "ΔDEF không vuông nên tổng ba góc là 180°; con trừ cả hai góc ở đáy 70°.", "ΔDEF is not right-angled, so the angle sum is 180°; subtract both 70° base angles."), // lỗi: tưởng tam giác vuông
        o("Sơn chia nhầm 110° : 2", "Son divided 110° ÷ 2 wrong", "110° : 2 đúng bằng 55°, nhưng công thức Sơn dùng là để tìm góc ở đáy, không phải góc ở đỉnh.", "110° ÷ 2 is 55°, yet that formula finds a base angle, not the vertex angle."), // lỗi: tưởng sai phép chia
        o("Dùng nhầm công thức góc đáy; đúng là ∠D = 40°", "Used the base-angle formula; correctly ∠D = 180° − 2 × 70° = 40°", "Vì ∠F = ∠E = 70° nên góc ở đỉnh là ∠D = 180° − 70° − 70° = 40°.", "Since ∠F = ∠E = 70°, vertex angle ∠D = 180° − 140° = 40°.", true),
        o("Sơn tính đúng rồi", "Son calculated right", "Thử cộng ba góc: 55° + 70° + 70° = 195° > 180°, nên 55° sai.", "Check sum: 55° + 70° + 70° = 195° > 180°, so 55° is wrong.")], // lỗi: không phân biệt góc đỉnh và góc đáy
      "Hai góc ở đáy đều bằng 70°, nên góc ở đỉnh ∠D = 180° − 2 × 70° = 40°.",
      "Both base angles are 70°, so vertex angle ∠D = 180° − 140° = 40°.", FIG["iso-angle-de2"]),
    q("iso-axis-de1", "explain", "iso-axis", "m7-isosceles", "Cho ΔABC cân tại A (AB = AC ≠ BC). Đường thẳng d là đường trung trực của cạnh đáy BC. Khẳng định nào đúng?", "In isosceles ΔABC (AB = AC ≠ BC), line d is the perpendicular bisector of base BC. Which statement is true?",
      [
        o("Đường d qua A, là trục đối xứng", "Line d passes A as symmetry axis", "Vì AB = AC nên A cách đều B và C, do đó A thuộc đường trung trực d của BC.", "Since AB = AC, A is equidistant from B and C, so A lies on d.", true),
        o("Đường d chỉ đi qua trung điểm M, không qua A", "Line d passes through M only, not A", "Mọi điểm cách đều B và C đều nằm trên trung trực của BC; hãy so sánh AB và AC.", "Every point equidistant from B and C lies on the perpendicular bisector of BC; compare AB and AC."), // lỗi: quên tính chất điểm cách đều hai đầu đoạn thẳng
        o("ΔABC có 3 trục đối xứng giống tam giác đều", "ΔABC has 3 symmetry axes like an equilateral triangle", "Đề cho AB = AC ≠ BC nên ΔABC không đều, chỉ có đúng 1 trục đối xứng là d.", "Since AB = AC ≠ BC, it is not equilateral and has only 1 symmetry axis."), // lỗi: nhầm tam giác cân với tam giác đều
        o("Đường d song song với cạnh AB", "Line d is parallel to side AB", "Đường d đi qua đỉnh A nên cắt cạnh AB tại A, không song song với AB.", "Line d passes through A, so it meets side AB at A rather than being parallel.")], // lỗi: nhầm quan hệ song song
      "Do AB = AC nên đỉnh A nằm trên đường trung trực của BC; đường này là trục đối xứng của ΔABC.",
      "AB = AC places A on BC's perpendicular bisector, which is the triangle's axis of symmetry.", FIG["iso-axis-de1"]),
    q("iso-axis-de2", "compute", "iso-axis", "m7-isosceles", "Cho ΔABC cân tại A, đường trung trực của BC cắt BC tại M và đi qua A. Biết BM = 6 cm và ∠BAM = 28°. Tính BC và ∠BAC.", "In isosceles ΔABC (AB = AC), BC's perpendicular bisector meets BC at M and passes through A. Given BM = 6 cm and ∠BAM = 28°, find BC and ∠BAC.",
      [
        o("BC = 6 cm và ∠BAC = 56°", "BC = 6 cm and ∠BAC = 56°", "M là trung điểm của BC nên độ dài BC gấp đôi BM, không phải 6 cm.", "M is the midpoint of BC, so BC is twice BM, not 6 cm."), // lỗi: quên nhân đôi BM
        o("BC = 12 cm và ∠BAC = 56°", "BC = 12 cm and ∠BAC = 56°", "M là trung điểm BC nên BC = 12 cm; AM là trục đối xứng nên ∠BAC = 2 × 28° = 56°.", "M bisects BC (BC = 12 cm) and AM bisects ∠BAC (∠BAC = 56°).", true),
        o("BC = 12 cm và ∠BAC = 28°", "BC = 12 cm and ∠BAC = 28°", "Đường trục đối xứng AM chia đôi ∠BAC, nên con cần nhân đôi 28°.", "The line of symmetry AM bisects ∠BAC, so double 28°."), // lỗi: quên nhân đôi góc 28°
        o("BC = 3 cm và ∠BAC = 14°", "BC = 3 cm and ∠BAC = 14°", "BM mới là nửa BC và ∠BAM là nửa ∠BAC, nên phải nhân đôi chứ không chia đôi.", "BM is half of BC and ∠BAM is half of ∠BAC, so double them.")], // lỗi: chia đôi thay vì nhân đôi
      "Đường trung trực của BC là trục đối xứng của ΔABC cân tại A, nên BC = 2 × 6 = 12 cm và ∠BAC = 2 × 28° = 56°.",
      "The perpendicular bisector is the symmetry axis, giving BC = 12 cm and ∠BAC = 56°.", FIG["iso-axis-de2"])
      ] },
    { id: "on-du-lieu", title: { vi: "Ôn tập · Dữ liệu và biểu đồ", en: "Review · Data and charts" },
      goal: { vi: "Mỗi kỹ năng 2 câu kiểu đề thi: một câu thông hiểu, một câu vận dụng.", en: "Two exam-style questions per skill: one to check understanding, one to apply it." },
      reviews: ["m7-data"],
      levels: [
        { key: "data-kind", title: { vi: "Loại dữ liệu và cách thu thập cho đại diện", en: "Kinds of data and collecting a fair sample" }, count: 2 },
        { key: "data-pie", title: { vi: "Cách đọc và vẽ biểu đồ hình quạt tròn", en: "Reading and drawing pie charts" }, count: 2 },
        { key: "data-line", title: { vi: "Cách đọc biểu đồ đoạn thẳng", en: "Reading line graphs" }, count: 2 }],
      questions: [
    q("data-kind-de1", "explain", "data-kind", "m7-data", "Khảo sát học sinh lớp 7A gồm bốn câu hỏi sau. Câu nào thu được dữ liệu không phải là số?", "A Class 7A survey asks four questions. Which one collects non-numerical data?",
      [
        o("Chiều cao (cm) của mỗi bạn", "Height (cm) of each student", "Chiều cao đo bằng xăng-ti-mét là dữ liệu số (dữ liệu định lượng).", "Height in centimetres is numerical data."), // lỗi: nhầm số liệu đo với dữ liệu chữ
        o("Số cuốn sách mỗi bạn đọc trong tháng", "Number of books read per month", "Số cuốn sách là số đếm cụ thể nên là dữ liệu số.", "Book counts are numerical data."), // lỗi: nhầm số đếm với dữ liệu chữ
        o("Phương tiện đi học (xe đạp, đi bộ, xe buýt)", "Mode of transport (bike, walk, bus)", "Câu trả lời là tên các loại phương tiện, không phải giá trị số.", "Answers are transport categories, not numbers.", true),
        o("Thời gian đi từ nhà đến trường (phút)", "Travel time from home to school (minutes)", "Thời gian tính bằng phút là dữ liệu số.", "Travel time in minutes is numerical data.")], // lỗi: nhầm thời gian với dữ liệu chữ
      "Tên phương tiện đi học là dữ liệu không phải số (dữ liệu định tính); ba mục kia đều là số liệu.",
      "Mode of transport is categorical (non-numerical); the other three are numbers."),
    q("data-kind-de2", "find-error", "data-kind", "m7-data", "Muốn biết môn thể thao học sinh toàn trường thích nhất, An chỉ phát phiếu cho 30 bạn ở câu lạc bộ Bóng đá. Mẫu khảo sát của An sai ở đâu?", "To find the whole school's favourite sport, An surveys only 30 students in the Football Club. What is wrong with the sample?",
      [
        o("Số bạn được hỏi phải đúng 100 bạn", "Must ask exactly 100 students", "Vấn đề chính là chọn toàn thành viên câu lạc bộ Bóng đá nên bị lệch, không đại diện.", "The main flaw is surveying only Football Club members, causing bias."), // lỗi: tưởng chỉ thiếu số lượng
        o("Phải hỏi thêm thầy cô giáo", "Must ask teachers too", "Đối tượng khảo sát là học sinh toàn trường, không phải giáo viên.", "The target group is the students, not teachers."), // lỗi: sai đối tượng khảo sát
        o("Mẫu của An hoàn toàn đại diện", "An's sample is fully representative", "Hỏi riêng câu lạc bộ Bóng đá sẽ làm tỉ lệ thích bóng đá cao giả tạo so với toàn trường.", "Asking only the Football Club inflates football's share unfairly."), // lỗi: không nhận ra thiên lệch mẫu
        o("Mẫu lệch vì chỉ hỏi nhóm bóng đá", "Sample is biased toward football fans", "Cần chọn ngẫu nhiên học sinh từ tất cả các lớp, các khối để mẫu đại diện cho toàn trường.", "Pick students randomly across all classes and grades for a representative sample.", true)],
      "Khảo sát riêng câu lạc bộ Bóng đá làm kết quả thiên lệch, không đại diện cho học sinh toàn trường.",
      "Surveying only Football Club members biases results and fails to represent the whole school."),
    q("data-pie-de1", "compute", "data-pie", "m7-data", "Nhìn biểu đồ của 200 học sinh khối 7. Có bao nhiêu bạn đi xe đạp?", "A pie chart shows how 200 Grade 7 students commute: Bike 45%, Walk 25%, Bus 20%, Family drop-off 10%. How many ride bikes?",
      [
        o("90 học sinh", "90 students", "Số học sinh đi xe đạp là 45% × 200 = 90 học sinh.", "Students riding bikes: 45% × 200 = 90 students.", true),
        o("45 học sinh", "45 students", "45% mới là tỉ lệ phần trăm trên 200 bạn, con cần tính 45% × 200 nhé.", "45% is only the percentage of 200 pupils; work out 45% × 200."), // lỗi: nhầm % thành số bạn
        o("110 học sinh", "110 students", "110 bạn là số học sinh không đi xe đạp (55%), không phải nhóm đi xe đạp.", "110 is the 55% who do not ride bikes, not the bike group."), // lỗi: tính phần còn lại 55%
        o("80 học sinh", "80 students", "80 bạn ứng với 40%, còn đi xe đạp là 45% của 200 bạn; con tính lại nhé.", "80 pupils is 40%, whereas cycling is 45% of 200 pupils; recalculate.")], // lỗi: nhẩm 40% × 200
      "Tổng 45% + 25% + 20% + 10% = 100%. Số bạn đi xe đạp là 200 × 45% = 90 học sinh.",
      "Percentages sum to 100%. Bike riders = 200 × 45% = 90 students.", FIG["data-pie-de1"]),
    q("data-pie-de2", "find-error", "data-pie", "m7-data", "Khi vẽ biểu đồ quạt tròn từ bảng tỉ lệ: Đọc sách 35%, Thể thao 30%, Âm nhạc 20%, Vẽ 25%, Vy vẽ xong rồi kiểm lại. Bảng số liệu sai ở đâu?", "To draw a pie chart, Vy uses: Reading 35%, Sports 30%, Music 20%, Drawing 25%. What is wrong with the table?",
      [
        o("Có quá nhiều nhóm để vẽ quạt tròn", "Too many categories for a pie chart", "4 nhóm vẽ biểu đồ quạt tròn rất đẹp; lỗi nằm ở tổng phần trăm vượt quá 100%.", "4 categories fit a pie chart well; the error is the total exceeding 100%."), // lỗi: nhầm số nhóm cho phép
        o("Tổng phần trăm bằng 110%, không đúng 100%", "Percentages sum to 110%, not 100%", "35% + 30% + 20% + 25% = 110%; biểu đồ quạt tròn bắt buộc có tổng đúng 100%.", "35% + 30% + 20% + 25% = 110%, whereas a pie chart must total 100%.", true),
        o("Các phần trăm phải chia hết cho 10", "Percentages must be multiples of 10", "Số 35% hoàn toàn hợp lệ; chỉ cần tổng tất cả các phần đúng bằng 100%.", "35% is valid; only the total needs to equal 100%."), // lỗi: đặt điều kiện sai
        o("Bảng số liệu hoàn toàn hợp lệ", "The table is completely valid", "Con thử cộng cả bốn tỉ lệ phần trăm xem có đúng bằng 100% không nhé.", "Try adding all four percentages to see whether they total 100%.")], // lỗi: quên cộng kiểm tổng phần trăm
      "Tổng tỉ lệ là 35% + 30% + 20% + 25% = 110% ≠ 100%, nên bảng số liệu bị sai.",
      "The shares sum to 110% instead of 100%, so the data table has an error.", FIG["data-pie-de2"]),
    q("data-line-de1", "compute", "data-line", "m7-data", "Biểu đồ đoạn thẳng ghi nhiệt độ tại Cần Thơ lúc 7h, 10h, 13h, 16h lần lượt là 26°C, 30°C, 34°C, 31°C. Khoảng thời gian nào nhiệt độ tăng nhanh nhất?", "A line graph shows Can Tho temperatures at 7h, 10h, 13h, 16h as 26°C, 30°C, 34°C, 31°C. Which interval has the fastest rise?",
      [
        o("Chỉ từ 7h đến 10h", "Only from 7h to 10h", "Từ 7h đến 10h tăng 4°C, con hãy tính tiếp mức tăng từ 10h đến 13h rồi so sánh nhé.", "It rises 4°C from 7:00 to 10:00; work out the rise from 10:00 to 13:00 and compare."), // lỗi: chỉ nhìn đoạn đầu
        o("Chỉ từ 10h đến 13h", "Only from 10h to 13h", "Từ 10h đến 13h tăng 4°C, con so lại với mức tăng ở khoảng 7h–10h xem sao nhé.", "It rises 4°C from 10:00 to 13:00; compare that with the rise from 7:00 to 10:00."), // lỗi: thấy 34°C cao nhất nên chọn
        o("Từ 13h đến 16h", "From 13h to 16h", "Từ 13h đến 16h nhiệt độ giảm từ 34°C xuống 31°C (giảm 3°C), không tăng.", "From 13h to 16h temperature drops from 34°C to 31°C instead of rising."), // lỗi: nhầm đoạn đi xuống với tăng
        o("7h–10h và 10h–13h tăng như nhau", "7h–10h and 10h–13h rise equally", "30 − 26 = 4°C và 34 − 30 = 4°C trong cùng 3 giờ, nên độ dốc hai đoạn bằng nhau.", "Both 30 − 26 = 4°C and 34 − 30 = 4°C occur in 3 hours, with equal slope.", true)],
      "Khoảng 7h–10h tăng 4°C và khoảng 10h–13h cũng tăng 4°C trong cùng 3 giờ nên tăng nhanh như nhau.",
      "Both 7h–10h and 10h–13h rise by 4°C in 3 hours, so they rise equally fast.", FIG["data-line-de1"]),
    q("data-line-de2", "compute", "data-line", "m7-data", "Biểu đồ đoạn thẳng ghi số sách mượn ở thư viện từ Thứ Hai đến Thứ Năm: 35, 42, 38, 55 quyển. Số sách Thứ Năm nhiều hơn Thứ Ba bao nhiêu quyển?", "A line graph shows library books borrowed Monday to Thursday: 35, 42, 38, 55. How many more books were borrowed on Thursday than Tuesday?",
      [
        o("17 quyển", "17 books", "55 − 38 = 17 là so với Thứ Tư; đề hỏi so với Thứ Ba (42 quyển).", "55 − 38 = 17 compares with Wednesday; Tuesday had 42 books."), // lỗi: lấy Thứ Năm trừ Thứ Tư (55 − 38)
        o("20 quyển", "20 books", "55 − 35 = 20 là so với Thứ Hai; con lấy số sách Thứ Năm trừ Thứ Ba (42) nhé.", "55 − 35 = 20 compares with Monday; subtract Tuesday's 42 books from Thursday's."), // lỗi: lấy Thứ Năm trừ Thứ Hai (55 − 35)
        o("13 quyển", "13 books", "Thứ Năm mượn 55 quyển, Thứ Ba mượn 42 quyển, hiệu là 55 − 42 = 13 quyển.", "Thursday had 55 books and Tuesday had 42, so 55 − 42 = 13 books.", true),
        o("97 quyển", "97 books", "55 + 42 = 97 là tổng hai ngày; hỏi nhiều hơn bao nhiêu phải lấy hiệu.", "55 + 42 = 97 is the sum; subtract to find how many more.")], // lỗi: cộng thay vì trừ
      "Số sách Thứ Năm (55) nhiều hơn Thứ Ba (42) là 55 − 42 = 13 quyển.",
      "Thursday (55) minus Tuesday (42) equals 13 more books.", FIG["data-line-de2"])
      ] },
    { id: "on-hoc-ky-2", title: { vi: "Ôn tập · Thử lại đa thức, các điểm đặc biệt của tam giác", en: "Review · Checking polynomials, special points of a triangle" },
      goal: { vi: "Mỗi kỹ năng 2 câu kiểu đề thi: một câu thông hiểu, một câu vận dụng.", en: "Two exam-style questions per skill: one to check understanding, one to apply it." },
      reviews: ["m7-polynomial-operations","m7-triangle-medians-bisectors","m7-triangle-perpendicular-altitudes"],
      levels: [
        { key: "pop-check", title: { vi: "Cách thử lại kết quả bằng một số cụ thể", en: "Checking a result by putting in a number" }, count: 2 },
        { key: "tm-tell", title: { vi: "Trọng tâm với giao điểm ba đường phân giác", en: "Telling the centroid from the bisector point" }, count: 2 },
        { key: "alt-foot", title: { vi: "Đường cao và trực tâm, nhất là trong tam giác tù", en: "Altitudes and the orthocentre, especially in obtuse triangles" }, count: 2 }],
      questions: [
    q("pop-check-de1", "find-error", "pop-check", "m7-polynomial-operations", "Linh rút gọn (2x + 3) − (x − 1) = x + 2. Thử với x = 2 để kiểm tra xem Linh đúng hay sai.", "Linh simplifies (2x + 3) − (x − 1) = x + 2. Substitute x = 2 to check if Linh is right.",
      [
        o("Đúng, vì cả hai vế đều bằng 6", "Right, because both sides equal 6", "Con thử tính riêng vế phải x + 2 tại x = 2 rồi so với vế trái nhé.", "Work out the right-hand side x + 2 at x = 2 and compare it with the left-hand side."), // lỗi: thay sai vào x + 2
        o("Sai, vì vế trái bằng 6 còn vế phải bằng 4", "Wrong, because left side is 6 while right side is 4", "Khi x = 2: (4 + 3) − (2 − 1) = 6 ≠ 2 + 2 = 4. Linh quên đổi dấu −(−1) thành +1.", "At x = 2: 7 − 1 = 6 ≠ 4. Linh forgot to flip −(−1) to +1.", true),
        o("Đúng, vì cả hai vế đều bằng 4", "Right, because both sides equal 4", "Con thay x = 2 vào vế trái (2 × 2 + 3) − (2 − 1) và tính lại cẩn thận nhé.", "Substitute x = 2 into the left-hand side (2 × 2 + 3) − (2 − 1) and recalculate."), // lỗi: tính sai vế trái
        o("Không thử được bằng x = 2", "Cannot test using x = 2", "Thay một giá trị cụ thể như x = 2 là cách nhanh nhất để phát hiện lỗi rút gọn đa thức.", "Plugging in a number like x = 2 is a fast way to catch simplification errors.")], // lỗi: nghĩ đa thức không thay số được
      "Với x = 2, vế trái bằng 7 − 1 = 6, còn vế phải bằng 4. Kết quả đúng là x + 4.",
      "At x = 2, left side is 6 and right side is 4. Correct result is x + 4."),
    q("pop-check-de2", "find-error", "pop-check", "m7-polynomial-operations", "Khoa nhân đa thức (x + 2)(x − 3) và ghi kết quả x² − 6. Em thử với x = 1 để chỉ ra lỗi của Khoa.", "Khoa expands (x + 2)(x − 3) as x² − 6. Substitute x = 1 to spot Khoa's error.",
      [
        o("Với x = 1, đề bằng −6 còn Khoa ra −5, nên sai", "At x = 1, expression is −6 while Khoa's answer is −5, so wrong", "(1 + 2)(1 − 3) = 3 × (−2) = −6, còn 1² − 6 = −5. Khoa đã nhân thiếu hạng tử −x.", "(3)(−2) = −6, while 1² − 6 = −5. Khoa missed the middle term −x.", true),
        o("Khi x = 1, cả hai đều bằng −6 nên Khoa đúng", "At x = 1, both equal −6 so Khoa is right", "Con tính lại 1² − 6 xem có đúng bằng −6 không nhé.", "Recalculate 1² − 6 to see whether it really equals −6."), // lỗi: tính sai 1² − 6
        o("Khi x = 1, cả hai đều bằng −5 nên Khoa đúng", "At x = 1, both equal −5 so Khoa is right", "Con tính lại vế trái (1 + 2)(1 − 3) xem có ra −5 không nhé.", "Recalculate the left-hand side (1 + 2)(1 − 3) to see whether it gives −5."), // lỗi: tính sai (1 + 2)(1 − 3)
        o("Khi x = 0 cả hai đều là −6 nên Khoa đúng", "At x = 0 both give −6 so Khoa is right", "Khớp tại x = 0 chỉ kiểm được hệ số tự do −6, không phát hiện thiếu hạng tử −x.", "Matching at x = 0 checks only the constant −6 and misses the −x term.")], // lỗi: tưởng khớp tại x = 0 là đủ
      "Với x = 1, (x + 2)(x − 3) = −6 còn x² − 6 = −5. Kết quả đúng là x² − x − 6.",
      "At x = 1, (x + 2)(x − 3) = −6 while x² − 6 = −5. Correct expansion: x² − x − 6."),
    q("tm-tell-de1", "explain", "tm-tell", "m7-triangle-medians-bisectors", "Trong ΔABC không cân, G là giao điểm ba đường trung tuyến và I là giao điểm ba đường phân giác. Khẳng định nào đúng?", "In scalene ΔABC, G is the centroid (medians) and I is the incentre (angle bisectors). Which statement is true?",
      [
        o("G cách đều ba cạnh của tam giác", "G is equidistant from the three sides", "Trọng tâm G không có tính chất cách đều ba cạnh của tam giác. Hãy nhớ lại vai trò của G.", "The centroid G is not equidistant from the three sides. Recall the property of G."), // lỗi: nhầm tính chất của I sang G
        o("I chia mỗi đường phân giác theo tỉ lệ 2/3 từ đỉnh", "I splits each bisector in a 2/3 ratio from the vertex", "Giao điểm ba đường phân giác I không chia đường phân giác theo tỉ lệ 2/3 từ đỉnh.", "The intersection of the angle bisectors I does not divide them in a 2/3 ratio from the vertex."), // lỗi: nhầm tính chất của G sang I
        o("G cách đỉnh 2/3 trung tuyến, còn I cách đều ba cạnh", "G lies 2/3 down each median, while I is equidistant from the three sides", "Trọng tâm G thỏa AG = (2/3)AM; còn giao điểm ba đường phân giác I cách đều ba cạnh.", "Centroid G satisfies AG = (2/3)AM, and incentre I is equidistant from all sides.", true),
        o("Trong mọi tam giác, hai điểm G và I luôn trùng nhau", "In every triangle, G and I always coincide", "Chỉ tam giác đều mới có G trùng I; trong tam giác thường, G và I là hai điểm khác nhau.", "G and I coincide only in equilateral triangles, not in scalene triangles.")], // lỗi: nhầm tính chất tam giác đều cho mọi tam giác
      "Trọng tâm G cách mỗi đỉnh 2/3 độ dài đường trung tuyến; giao điểm ba đường phân giác I cách đều ba cạnh.",
      "Centroid G is 2/3 along each median from its vertex; incentre I is equidistant from all three sides.", FIG["tm-tell-de1"]),
    q("tm-tell-de2", "real-world", "tm-tell", "m7-triangle-medians-bisectors", "Một công viên hình tam giác ABC có ba con đường dọc ba cạnh. Muốn đặt đài phun nước cách đều cả ba con đường, kỹ sư chọn điểm nào?", "A triangular park ABC has roads along all three sides. Where should a fountain be placed to be equidistant from all three roads?",
      [
        o("Giao điểm ba đường phân giác của ΔABC", "Intersection of the three angle bisectors", "Giao điểm ba đường phân giác trong tam giác luôn cách đều ba cạnh (ba con đường).", "The incentre (intersection of angle bisectors) is equidistant from all three sides.", true),
        o("Trọng tâm (giao điểm ba đường trung tuyến)", "Centroid (intersection of medians)", "Trọng tâm là điểm cân bằng khối lượng của tấm tam giác, không cách đều ba cạnh trong tam giác thường.", "The centroid is the balance point, not equidistant from the sides in general."), // lỗi: nhầm trọng tâm với điểm cách đều ba cạnh
        o("Trực tâm (giao điểm ba đường cao)", "Orthocentre (intersection of altitudes)", "Trực tâm có thể nằm ngoài tam giác nếu tam giác tù, và không cách đều ba cạnh.", "The orthocentre can even lie outside an obtuse triangle and is not equidistant from sides."), // lỗi: nhầm trực tâm với điểm cách đều ba cạnh
        o("Trung điểm cạnh dài nhất", "Midpoint of the longest side", "Điểm nằm trên một cạnh có khoảng cách tới cạnh đó bằng 0, không thể cách đều hai cạnh kia.", "A point on one road has distance 0 to it, so it cannot be equidistant from all three.")], // lỗi: chọn điểm nằm ngay trên một cạnh
      "Điểm cách đều ba cạnh của tam giác là giao điểm ba đường phân giác trong.",
      "The point equidistant from all three sides of a triangle is the intersection of its angle bisectors.", FIG["tm-tell-de2"]),
    q("alt-foot-de1", "find-error", "alt-foot", "m7-triangle-perpendicular-altitudes", "Cho ΔABC có góc tù ∠A = 120°. Vẽ đường cao kẻ từ B xuống đường thẳng AC, Hùng vẽ đoạn BH nằm bên trong ΔABC. Hùng sai ở đâu?", "In obtuse ΔABC with ∠A = 120°, Hung draws the altitude from B to line AC inside ΔABC. What is wrong?",
      [
        o("Tam giác tù không có đường cao từ đỉnh B", "An obtuse triangle has no altitude from B", "Mọi tam giác đều có đủ 3 đường cao; đường cao từ B vẫn vuông góc đường thẳng AC.", "Every triangle has 3 altitudes; the altitude from B meets the extension of AC."), // lỗi: nghĩ không vẽ được đường cao
        o("Đường cao từ B phải đi qua trung điểm AC", "The altitude from B must hit the midpoint of AC", "Đường đi qua trung điểm AC là đường trung tuyến, còn đường cao phải vuông góc đường thẳng AC.", "Going to the midpoint makes a median; an altitude must be perpendicular to line AC."), // lỗi: nhầm đường cao với đường trung tuyến
        o("Hùng vẽ đúng, mọi đường cao đều nằm trong tam giác", "Hung is right, all altitudes lie inside", "Chỉ tam giác nhọn mới có cả 3 đường cao nằm bên trong; tam giác tù có 2 đường cao nằm ngoài.", "Only acute triangles keep all 3 altitudes inside; obtuse triangles have 2 outside."), // lỗi: tưởng đường cao luôn nằm trong tam giác
        o("Chân đường cao H nằm ngoài đoạn AC", "Foot H lies outside segment AC", "Khi ∠A = 120° > 90°, đường vuông góc từ B rơi vào tia đối của tia AC, tức nằm ngoài tam giác.", "With ∠A = 120° > 90°, the perpendicular from B lands on the extension of CA outside ΔABC.", true)],
      "Trong tam giác tù tại A, đường cao kẻ từ B cắt đường thẳng AC tại điểm H nằm ngoài đoạn AC.",
      "In a triangle obtuse at A, the altitude from B meets line AC outside segment AC.", FIG["alt-foot-de1"]),
    q("alt-foot-de2", "explain", "alt-foot", "m7-triangle-perpendicular-altitudes", "Trong tam giác tù ΔMNP có ∠M = 110°, gọi H là trực tâm (giao điểm ba đường thẳng chứa ba đường cao). Vị trí của điểm H ở đâu?", "In obtuse ΔMNP with ∠M = 110°, let H be the orthocentre (intersection of the three altitude lines). Where does H lie?",
      [
        o("Nằm bên trong ΔMNP", "Inside ΔMNP", "Chỉ tam giác nhọn mới có trực tâm nằm bên trong. Hãy vẽ thử đường cao của tam giác tù.", "Only acute triangles have the orthocentre inside. Try drawing the altitudes of an obtuse triangle."), // lỗi: nhầm tam giác tù với tam giác nhọn
        o("Nằm bên ngoài ΔMNP", "Outside ΔMNP", "Trong tam giác tù, hai đường cao nằm ngoài nên ba đường thẳng chứa ba đường cao giao nhau ở ngoài tam giác.", "In an obtuse triangle, two altitudes lie outside, so the three altitude lines meet outside.", true),
        o("Trùng với đỉnh góc tù M", "Coincides with obtuse vertex M", "Chỉ ở tam giác vuông thì trực tâm mới trùng đỉnh góc vuông, không phải ở tam giác tù.", "The orthocentre sits at the vertex only in a right triangle, not an obtuse one."), // lỗi: nhầm tam giác tù với tam giác vuông
        o("Nằm trên cạnh đối diện NP", "Lies on opposite side NP", "Chân đường cao từ M nằm trên NP, nhưng trực tâm H là giao điểm của cả ba đường cao.", "The foot of the altitude from M lies on NP, but the orthocentre H is where all three altitudes meet.")], // lỗi: nhầm trực tâm với chân đường cao từ M
      "Trong tam giác tù, trực tâm luôn nằm bên ngoài tam giác.",
      "In an obtuse triangle, the orthocentre always lies outside the triangle.", FIG["alt-foot-de2"])
      ] }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan7: KL.toan7ReviewDrills };
})(typeof window === 'undefined' ? globalThis : window);
