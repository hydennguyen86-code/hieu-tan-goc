/* m8-triangular-pyramid - Hình chóp tam giác đều: cắt, gấp và tính bìa (Toán 8 KNTT tập 2, Bài 38).
 * Original text, numbers and figures; the textbook (tr. 112-116) was used only for scope and terminology.
 * Pyramids are drawn by projecting real 3D points (parallel view), so centroids and midpoints sit where they should; hidden edges are found, not guessed.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, arrow = S.arrow;
  var INK = '#0f172a', RED = '#b91c1c', BLUE = '#1d4ed8', TEAL = '#0f766e', ORANGE = '#c2410c', VIOLET = '#6d28d9', GREY = '#475569';
  var BASE = '#fde68a', SIDE = '#dbeafe', R3 = Math.sqrt(3);

  function q(vi, en) { return { vi: vi, en: en }; }
  function o(vi, en, fvi, fen, ok) { var x = { text: q(vi, en), feedback: q(fvi, fen) }; if (ok) x.correct = true; return x; }
  function search(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function lab(x, y, vi, en, fill, size, anchor) { return S.t(r1(x), r1(y), vi, en, { size: size || 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size, anchor) { return lab(x, y, s, s, fill, size, anchor); }
  function mid(a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }
  function seg(cls, a, b, color, w, dash) { return '<line class="' + cls + '" x1="' + r1(a[0]) + '" y1="' + r1(a[1]) + '" x2="' + r1(b[0]) + '" y2="' + r1(b[1]) + '" stroke="' + (color || INK) + '" stroke-width="' + (w || 2.5) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="7 6"' : '') + '/>'; }
  function poly(cls, pts, fill, stroke, w) { return '<polygon class="' + cls + '" points="' + pts.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"/>'; }
  function dot(p, color) { return '<circle cx="' + r1(p[0]) + '" cy="' + r1(p[1]) + '" r="4.5" fill="' + color + '"/>'; }
  /** The small square of a right angle at p, between the directions of a and b. */
  function square(p, a, b, n) {
    function step(t) { var l = Math.hypot(t[0] - p[0], t[1] - p[1]); return [(t[0] - p[0]) * n / l, (t[1] - p[1]) * n / l]; }
    var u = step(a), v = step(b);
    return '<path d="M' + r1(p[0] + u[0]) + ',' + r1(p[1] + u[1]) + ' L' + r1(p[0] + u[0] + v[0]) + ',' + r1(p[1] + u[1] + v[1]) + ' L' + r1(p[0] + v[0]) + ',' + r1(p[1] + v[1]) + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  }

  /* ===== a regular triangular pyramid, base side a, height h (drawing units), O at (cx, cy) ===== */
  var ELEV = 20 * Math.PI / 180;
  function pyramid(a, h, cx, cy) {
    var P = {}, raw = {}, R = a / R3;
    function put(n, x, y, z) { raw[n] = [x, y, z]; P[n] = [cx + x, cy - z * Math.cos(ELEV) - y * Math.sin(ELEV)]; }
    [['A', 130], ['B', 250], ['C', 10]].forEach(function (v) { var g = v[1] * Math.PI / 180; put(v[0], R * Math.cos(g), R * Math.sin(g), 0); });
    put('S', 0, 0, h); put('O', 0, 0, 0);
    put('M', (raw.B[0] + raw.C[0]) / 2, (raw.B[1] + raw.C[1]) / 2, 0);
    /* a face is seen when its corners, listed anticlockwise from outside, turn the same way on paper */
    var turn = { SAB: 1, SBC: 1, SCA: 1, CBA: 1 }, seen = {}, dash = {};
    Object.keys(turn).forEach(function (f) {
      var p = f.split('').map(function (n) { return P[n]; });
      if ((p[1][0] - p[0][0]) * (p[2][1] - p[0][1]) - (p[1][1] - p[0][1]) * (p[2][0] - p[0][0]) < 0) seen[f] = true;
    });
    ['SA', 'SB', 'SC', 'AB', 'BC', 'CA'].forEach(function (e) {
      dash[e] = !Object.keys(seen).some(function (f) { return f.indexOf(e[0]) >= 0 && f.indexOf(e[1]) >= 0; });
    });
    P.dash = dash;
    return P;
  }
  function solid(P, color, tint) {
    return poly('base', [P.A, P.B, P.C], BASE) + poly('side', [P.S, P.A, P.B], tint || SIDE) .replace('fill="', 'fill-opacity="0.75" fill="') + poly('side', [P.S, P.B, P.C], tint || SIDE).replace('fill="', 'fill-opacity="0.75" fill="') +
      ['SA', 'SB', 'SC', 'AB', 'BC', 'CA'].map(function (e) { return seg(P.dash[e] ? 'hidden' : 'edge', P[e[0]], P[e[1]], color || BLUE, 2.5, P.dash[e]); }).join('');
  }
  function names(P, list) {
    var off = { S: [0, -12], A: [-16, 2], B: [-8, 28], C: [18, 10], O: [-19.6, 16], M: [14, 25] };
    return list.split('').map(function (n) { return same(P[n][0] + off[n][0], P[n][1] + off[n][1], n, n === 'O' ? RED : n === 'M' ? ORANGE : INK, 24); }).join('');
  }

  /* ===== flat triangles ===== */
  function tri(x, y, side, down) { var t = side * R3 / 2 * (down ? 1 : -1); return [[x, y], [x + side, y], [x + side / 2, y + t]]; }
  /** Equilateral base (centre cx, cy, one corner up) with three flaps of slant height d. */
  function star(cx, cy, a, d) {
    var r = a * R3 / 6;
    function at(l, deg) { var g = deg * Math.PI / 180; return [cx + l * Math.cos(g), cy - l * Math.sin(g)]; }
    var c = [at(2 * r, 90), at(2 * r, 210), at(2 * r, 330)];
    return [150, 270, 30].map(function (g, i) { return poly('flap', [c[i], c[(i + 1) % 3], at(r + d, g)], SIDE, BLUE); }).join('') + poly('floor', c, BASE, BLUE);
  }

  /* Hook: the three ways to join four equal triangles, side 42. */
  var picHook = (function () {
    var s = 42, h = s * R3 / 2, y = 108, x = 16, out = '';
    [[0, 0, 0], [1, 0, 0], [0.5, 1, 0], [0.5, 1, 1]].forEach(function (t) { out += poly('card', tri(x + t[0] * s, y - t[1] * h, s, t[2]), SIDE, BLUE); });
    x = 144; y = 89;
    [[0, 0, 0], [0.5, 1, 1], [1, 0, 0], [1.5, 1, 1]].forEach(function (t) { out += poly('card', tri(x + t[0] * s, y - t[1] * h, s, t[2]), SIDE, BLUE); });
    x = 292; y = 72;
    [[0, 0, 0], [0.5, 1, 1], [1, 0, 0], [1, 0, 1]].forEach(function (t) { out += poly('card', tri(x + t[0] * s, y - t[1] * h, s, t[2]), SIDE, BLUE); });
    return card(out + [58, 196, 334].map(function (c) { return same(c, 158, '?', RED, 30); }).join(''), 180);
  })();

  function slantOf(a, h) { return Math.hypot(h, a * R3 / 6); }
  /* Chain 1 */
  var picFold = (function () {
    var a = 100, h = 88, P = pyramid(a, h, 312, 152), k = 0.84;   // the net is the same pyramid, 0.84 times as large
    return card(star(100, 96, a * k, slantOf(a, h) * k) + arrow(196, 108, 236, 108, GREY, 4) + solid(P) + lab(200, 236, '1 đáy và 3 mặt bên', '1 base and 3 lateral faces', INK), 272);
  })();
  var picFoot = (function () {
    var P = pyramid(182, 142, 102, 176), c = [288, 116], R = 82, top = [130, 250, 10].map(function (g) { g *= Math.PI / 180; return [c[0] + R * Math.cos(g), c[1] - R * Math.sin(g)]; });
    return card(solid(P) + seg('height', P.S, P.O, RED, 3, true) + dot(P.O, RED) + names(P, 'SABC') + same(P.O[0] + 19.6, P.O[1] + 6, 'O', RED) +
      poly('top', top, BASE, BLUE) + top.map(function (t) { return seg('radius', c, t, RED, 3); }).join('') + dot(c, RED) +
      same(top[0][0] - 13, top[0][1] - 6, 'A') + same(top[1][0] - 8, top[1][1] + 27, 'B') + same(top[2][0] + 16, top[2][1] + 6, 'C') + same(c[0] - 23, c[1] + 13, 'O', RED) +
      lab(290, 250, 'nhìn từ trên', 'from above', GREY), 282);
  })();
  /* the face SBC of the pyramid on the left, laid flat, 0.86 times as large */
  var picSlant = (function () {
    var P = pyramid(150, 150, 96, 182), a = 150 * 0.86, d = slantOf(150, 150) * 0.86, x = 226, y = 178, B = [x, y], C = [x + a, y], M = [x + a / 2, y], T = [x + a / 2, y - d];
    return card(solid(P) + seg('slant', P.S, P.M, ORANGE, 3.5) + dot(P.M, ORANGE) + names(P, 'SBCM') +
      poly('face', [T, B, C], SIDE, BLUE) + seg('slant', T, M, ORANGE, 3.5) + square(M, T, C, 13) + same(T[0], T[1] - 11, 'S') + same(B[0], y + 27, 'B') + same(C[0], y + 27, 'C') + same(M[0], y + 27, 'M', ORANGE) +
      same(M[0] - 18, y - 18, 'd', ORANGE) + same(M[0] + 54, y - 76, 'b', BLUE) + '<path d="M' + r1(M[0]) + ',' + (y + 38) + ' v10 M' + r1(M[0]) + ',' + (y + 43) + ' H' + r1(C[0]) + ' m0,-5 v10" fill="none" stroke="' + GREY + '" stroke-width="2"/>' + same(M[0] + a / 4, y + 69, 'a/2', INK, 22), 260);
  })();
  var picFan = (function () {
    var a = 96, d = 112, x = 56, y = 146, s = '';
    [0, 1, 2].forEach(function (i) { s += poly('face', [[x + i * a, y], [x + (i + 1) * a, y], [x + (i + 0.5) * a, y - d]], SIDE, BLUE) + seg('slant', [x + (i + 0.5) * a, y - d], [x + (i + 0.5) * a, y], ORANGE, 3) + same(x + (i + 0.5) * a - 17, y - 14, 'd', ORANGE) + same(x + (i + 0.5) * a, y + 26, 'a'); });
    return card(s + lab(200, 214, 'diện tích = ½ · 3a · d', 'area = ½ · 3a · d', INK) + lab(200, 268, 'Sxq = p · d', 'lateral area = p · d', VIOLET, 25), 306);
  })();

  /* Chain 2 */
  var picBase = (function () {
    var a = 168, h = a * R3 / 2, x = 24, y = 176, M = [x + a / 2, y], T = [x + a / 2, y - h];
    return card(poly('equi', [[x, y], [x + a, y], T], BASE, BLUE) + seg('up', T, M, TEAL, 3.5) + square(M, T, [x + a, y], 13) + same(x + 22, 104, 'a', BLUE) + same(x + a / 2 + 42, y + 26, 'a/2') + same(x + a / 2 - 18, 150, 'k', TEAL) +
      same(281, 62, 'k² = a² − (a/2)²', TEAL, 22) + same(300, 146, 'S = ½ · a · k', VIOLET), 218);
  })();
  var picVolume = (function () {
    var a = 120, h = 112, P = pyramid(a, h, 92, 150), Q = pyramid(a, h, 296, 150), up = h * Math.cos(ELEV);
    function lift(p, t) { return [p[0], p[1] - up * t]; }
    var A = Q.A, B = Q.B, C = Q.C, w = 1 / 3;
    return card(solid(P, BLUE, '#7dd3fc') + arrow(166, 104, 208, 104, GREY, 4) +
      poly('water', [A, B, C, lift(C, w), lift(A, w)], '#7dd3fc') + poly('water-top', [lift(A, w), lift(B, w), lift(C, w)], '#38bdf8', '#0369a1', 2) +
      seg('hidden', A, C, BLUE, 2.5, true) + seg('edge', A, B, BLUE) + seg('edge', B, C, BLUE) + [A, B, C].map(function (p) { return seg('edge', p, lift(p, 1), BLUE); }).join('') +
      poly('lid', [lift(A, 1), lift(B, 1), lift(C, 1)], 'none', BLUE) + lab(200, 216, 'cùng đáy, cùng chiều cao', 'same base, same height', GREY) + lab(200, 268, 'V = ⅓ · S · h', 'volume = ⅓ · S · h', VIOLET, 25), 306);
  })();
  var picTwo = (function () {
    var P = pyramid(230, 176, 132, 206);
    return card(solid(P) + poly('inside', [P.S, P.O, P.M], '#fecaca', 'none') + seg('foot', P.O, P.M, INK, 2.5, true) + seg('height', P.S, P.O, RED, 3.5, true) + seg('slant', P.S, P.M, ORANGE, 3.5) + square(P.O, P.S, P.M, 13) + dot(P.O, RED) + dot(P.M, ORANGE) + names(P, 'SABCOM') +
      lab(308, 92, 'h: bên trong', 'h: inside', RED, 22) + lab(320, 150, 'd: mặt bên', 'd: on a face', ORANGE, 22), 290);
  })();

  /* c1: the base from above, side 200, M the midpoint of BC. */
  var picStick = (function () {
    var a = 190, x = 60, y = 200, A = [x + a / 2, y - a * R3 / 2], B = [x, y], C = [x + a, y], M = mid(B, C);
    return card(poly('top', [A, B, C], BASE, BLUE) + dot(M, ORANGE) + same(A[0] - 22, A[1] + 8, 'A') + same(B[0] - 18, B[1] + 4, 'B') + same(C[0] + 18, C[1] + 4, 'C') + same(M[0], M[1] + 28, 'M', ORANGE) + lab(300, 60, 'nhìn từ trên', 'from above', GREY, 22), 242);
  })();

  /* p4 */
  var picOrder = (function () {
    var P = pyramid(224, 190, 190, 212);
    return card(solid(P) + seg('height', P.S, P.O, RED, 3.5, true) + seg('slant', P.S, P.M, ORANGE, 3.5) + dot(P.O, RED) + dot(P.M, ORANGE) + names(P, 'SABCOM'), 296);
  })();

  /* p6: three lateral faces in a fan, the base on the middle one. Sides 9 and 13. */
  var picNet = (function () {
    var b = 143, a = b * 9 / 13, half = Math.asin(a / 2 / b), T = [200, 26];
    function at(k) { return [T[0] + b * Math.sin(2 * half * k), T[1] + b * Math.cos(2 * half * k)]; }
    var P = [at(-1.5), at(-0.5), at(0.5), at(1.5)], Q = [200, P[1][1] + a * R3 / 2];
    function out(u, v, n, far) { var m = mid(u, v), l = Math.hypot(v[0] - u[0], v[1] - u[1]); return same(m[0] + (v[1] - u[1]) / l * -far, m[1] + (v[0] - u[0]) / l * far + 9, n, RED, 26); }
    return card([0, 1, 2].map(function (i) { return poly('face', [T, P[i], P[i + 1]], SIDE, BLUE); }).join('') + poly('floor', [P[1], P[2], Q], BASE, BLUE) +
      out(P[0], P[1], '1', 21) + out(P[1], Q, '4', 21) + out(Q, P[2], '5', 21) + out(P[2], P[3], '2', 21) + out(P[3], T, '3', 21), 278);
  })();

  /* a2: the base of 18 cm, 10 px for 1 cm. */
  var picShort = (function () {
    var a = 180, x = 44, y = 184, O = [x + a / 2, y - a * R3 / 6], T = [x + a / 2, y - a * R3 / 2];
    return card(poly('top', [[x, y], [x + a, y], T], BASE, BLUE) + seg('reach', O, [x + a / 2, y], TEAL, 3.5) + square([x + a / 2, y], O, [x + a, y], 11) + dot(O, RED) + same(O[0] - 20, O[1] + 2, 'O', RED) + lab(x + a / 2, y + 28, '18 cm', 'side 18 cm') +
      lab(322, 160, '≈ 5,2 cm', '≈ 5.2 cm', TEAL) + arrow(256, 152, 146, 158, TEAL, 3), 246);
  })();

  /* Summary map */
  function box(x, y, w, h, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#ffffff" stroke="' + stroke + '" stroke-width="2.5"/>'; }
  var picMap = (function () {
    var P = pyramid(112, 100, 200, 122);
    return card(solid(P) + seg('height', P.S, P.O, RED, 3, true) + seg('slant', P.S, P.M, ORANGE, 3) + dot(P.O, RED) + dot(P.M, ORANGE) +
      lab(84, 44, 'dọc mặt bên', 'on a face', ORANGE, 22) + lab(322, 44, 'thẳng đứng', 'straight up', RED, 22) +
      arrow(64, 80, 64, 174, ORANGE, 4) + arrow(336, 80, 336, 174, RED, 4) + same(88, 134, 'd', ORANGE) + same(312, 134, 'h', RED) +
      box(12, 182, 180, 62, ORANGE) + lab(102, 208, 'Sxq = p · d', 'faces = p · d', ORANGE, 22) + box(208, 182, 180, 62, RED) + lab(298, 208, 'V = ⅓·S·h', 'volume = ⅓·S·h', RED, 22) +
      arrow(36, 298, 36, 252, GREY, 4) + same(108, 284, 'p = 3a/2', GREY, 22) + arrow(226, 298, 226, 252, GREY, 4) + same(306, 284, 'S = ½·a·k', GREY, 22) +
      box(12, 306, 376, 62, VIOLET) + lab(200, 332, 'cạnh a của đáy', 'side a of the base', VIOLET, 22), 380);
  })();

  KL.registerLesson({
    id: 'm8-triangular-pyramid',
    version: 1,
    minutes: 30,
    summary: q('Bốn tam giác ghép thế nào thì gấp thành hình chóp? Đo đoạn nào để tính số bìa, đoạn nào để tính thể tích?',
      'How must four triangles be joined to fold into a pyramid? Which length gives the card needed, and which gives the volume?'),
    terms: [
      { vi: 'hình chóp tam giác đều', en: 'regular triangular pyramid', note: q('đáy là tam giác đều, ba mặt bên là ba tam giác cân bằng nhau', 'an equilateral base and three equal isosceles lateral faces') },
      { vi: 'cạnh bên', en: 'lateral edge', note: q('đoạn nối đỉnh S với một đỉnh của đáy, kí hiệu b', 'a segment from the apex S to a corner of the base, written b') },
      { vi: 'trung đoạn', en: 'slant height', note: q('đường cao kẻ từ S của một mặt bên, kí hiệu d', 'the height of a lateral face drawn from S, written d') },
      { vi: 'chiều cao hình chóp', en: 'height of the pyramid', note: q('độ dài đoạn từ S vuông góc xuống mặt đáy, kí hiệu h', 'the length from S straight down to the base, written h') },
      { vi: 'trọng tâm', en: 'centroid', note: q('giao điểm ba đường trung tuyến của tam giác', 'the point where the three medians of a triangle meet') },
      { vi: 'hình khai triển', en: 'net', note: q('tấm phẳng gấp lại thì thành hình khối', 'a flat shape that folds into a solid') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-26', title: { vi: 'Hình chóp tam giác đều, Bài 38 Toán 8', en: 'Regular triangular pyramids, Lesson 38 (in Vietnamese)' }, url: 'https://www.youtube.com/watch?v=SEExAkZfIls' },
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Hình chóp tam giác đều Toán 8 Kết nối tri thức', 'Regular triangular pyramids, Grade 8 (in Vietnamese)'), url: search('hình chóp tam giác đều toán 8 kết nối tri thức bài 38') },
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Cắt và gấp hình chóp tam giác đều bằng bìa', 'Cutting and folding a triangular pyramid (in Vietnamese)'), url: search('cách cắt gấp hình chóp tam giác đều bằng bìa') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Hình khai triển của tứ diện (tiếng Anh)', 'Nets of a tetrahedron'), url: search('nets of a tetrahedron folding middle school math') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Trung đoạn và chiều cao hình chóp (tiếng Anh)', 'Slant height and height of a pyramid'), url: search('slant height vs height triangular pyramid surface area') }
    ],
    steps: {
      hook: {
        scenario: q('Hộp hình chóp tam giác đều có bốn mặt. Giả sử con cắt những tấm bìa, tấm nào cũng gồm bốn tam giác đều bằng nhau, dính nhau theo cạnh như trong hình.',
          'A regular triangular pyramid box has four faces. Suppose you cut out cards, each made of four equal equilateral triangles joined along their edges, as in the picture.'),
        figure: { svg: picHook, alt: q('Ba tấm bìa khác nhau, mỗi tấm gồm bốn tam giác đều bằng nhau dính cạnh với cạnh. Dưới mỗi tấm có dấu hỏi.', 'Three different cards, each of four equal equilateral triangles joined edge to edge. There is a question mark under each one.') },
        prompt: q('Có phải tấm nào cũng gấp được thành hộp kín không?', 'Does every one of them fold into a closed box?'),
        options: [{ text: q('Có, vì tấm nào cũng đủ bốn mặt', 'Yes, because each has all four faces') }, { text: q('Không, còn tuỳ cách ghép các mặt', 'No, it depends on how the faces are joined') }, { text: q('Không tấm nào gấp được cả', 'None of them can be folded into a box') }],
        answer: 1,
        reveal: q('Không phải tấm nào cũng gấp được. Đủ bốn mặt chưa chắc đã kín: khi gấp, mỗi cạnh ngoài phải gặp đúng một cạnh khác dài bằng nó, và không mặt nào đè lên mặt nào.',
          'Not every card works. Four faces are not enough: when you fold, each outer edge must meet exactly one other edge of the same length, and no face may land on another.')
      },

      explore: {
        intro: q('Đây là xưởng gấp hộp với năm tấm bìa. Con chọn một tấm, **đoán trước**, rồi mới bấm Gấp một mặt.',
          'Here is a folding workshop with five cards. Choose a card, **guess first**, then press Fold one face.'),
        widget: 'm8-triangular-pyramid/fold-shop',
        tasks: [
          { id: 'yes', auto: true, text: q('Đoán đúng rồi gấp kín hai tấm bìa khác nhau.', 'Guess right and close two different cards.') },
          { id: 'no', auto: true, text: q('Tìm hai tấm không gấp kín được: đoán đúng rồi gấp để kiểm tra.', 'Find two cards that do not close: guess right, then fold to check.') },
          { id: 'why', auto: true, text: q('Chọn đúng lí do hộp không kín cho từng tấm trong hai tấm đó.', 'Choose the right reason why the box stays open for each of those two cards.') }
        ]
      },

      why: {
        blocks: [
          { type: 'chain', title: q('Từ tấm bìa tới diện tích xung quanh', 'From the card to the lateral area'), items: [
            { svg: picFold, alt: q('Tấm bìa gồm tam giác đều màu vàng và ba tam giác cân màu xanh, gấp thành hình chóp.', 'A card with a yellow equilateral triangle and three blue isosceles triangles folds into a pyramid.'),
              text: q('Đáy là tam giác đều. Ba mặt bên là ba tam giác cân bằng nhau, chung đỉnh S.', 'The base is equilateral. The three lateral faces are equal isosceles triangles sharing the apex S.') },
            { svg: picFoot, alt: q('Đường cao SO nét đứt. Nhìn từ trên, OA, OB, OC dài bằng nhau.', 'The dashed height SO. From above, OA, OB and OC are equal.'),
              text: q('SA = SB = SC nên OA = OB = OC. Chân đường cao O là **trọng tâm** của đáy.', 'SA = SB = SC, so OA = OB = OC. The foot O of the height is the **centroid** of the base.') },
            { svg: picSlant, alt: q('SM nằm trên mặt bên SBC, vuông góc với BC tại trung điểm M.', 'SM lies on the lateral face SBC, at right angles to BC at its midpoint M.'),
              text: q('SM là **trung đoạn** d, vuông góc với BC tại trung điểm M. Vì thế d² = b² − (a/2)².', 'SM is the **slant height** d, meeting BC at right angles at its midpoint M. So d² = b² − (a/2)².') },
            { svg: picFan, alt: q('Ba mặt bên đứng thành hàng, đáy a, a, a, cùng chiều cao d.', 'The three lateral faces in a row, with bases a, a, a and the same height d.'),
              text: q('Xếp ba mặt bên thành hàng: tổng đáy 3a, cao d. Gọi p là nửa chu vi đáy thì **Sxq = p · d**.', 'Put the lateral faces in a row: total base 3a, height d. Let p be half the perimeter: **lateral area = p · d**.') }
          ] },
          { type: 'check', question: { id: 'm8tp-c1', type: 'mcq', kind: 'explain',
            figure: { svg: picStick, alt: q('Tam giác đều ABC nhìn từ trên, M là trung điểm của BC.', 'The equilateral triangle ABC from above, with M the midpoint of BC.') },
            prompt: q('Đáy là tam giác đều ABC, M là trung điểm BC. Con dựng que thẳng đứng tại M, rồi nối đầu que S với A, B, C. So ba đoạn vừa nối thì thế nào?', 'The base ABC is equilateral and M is the midpoint of BC. You stand a stick straight up at M and join its top S to A, B and C. How do the three segments compare?'),
            options: [
              o('SB dài hơn SA và SC', 'SB is longer than SA and SC', 'M cách đều B và C, nên hai đoạn nối tới B và C phải bằng nhau. Con so tiếp với đoạn còn lại.', 'M is equally far from B and C, so the segments to B and C must be equal. Now compare the third one.'),
              o('SA dài hơn SB và SC', 'SA is longer than SB and SC', 'Đúng. Trên mặt đáy, A cách chân que M xa hơn B và C.', 'Right. On the base, A is farther from the foot M than B and C are.', true),
              o('SA ngắn hơn SB và SC', 'SA is shorter than SB and SC', 'Chân que càng xa thì đoạn nối càng dài. Con đo trên hình xem M gần A hay gần B hơn.', 'The farther the foot, the longer the segment. Check in the picture whether M is nearer to A or to B.'),
              o('Ba đoạn dài bằng nhau', 'All three are equally long', 'Muốn ba đoạn bằng nhau thì chân que phải cách đều ba đỉnh. Con so MA với MB.', 'For equal segments the foot must be equally far from all three corners. Compare MA with MB.')
            ],
            explain: q('Ba tam giác vuông SMA, SMB, SMC chung cạnh SM. Vì MA > MB = MC nên SA > SB = SC. Khối này không phải hình chóp tam giác đều.', 'The right triangles SMA, SMB and SMC share SM. As MA > MB = MC, we get SA > SB = SC. This solid is not a regular triangular pyramid.') } },
          { type: 'callout', kind: 'myth', text: q('Có bạn nghĩ “đường cao từ S rơi xuống một đỉnh hay một cạnh của đáy”. Nhầm ở chỗ khi đó ba cạnh bên dài khác nhau, nên các mặt bên không bằng nhau.',
            'Some think “the height from S lands on a corner or a side of the base”. The slip: then the lateral edges differ in length, so the lateral faces are not equal.') },
          { type: 'chain', title: q('Diện tích đáy và thể tích', 'Base area and volume'), items: [
            { svg: picBase, alt: q('Tam giác đều cạnh a có đường cao k chia đáy thành hai nửa a/2.', 'An equilateral triangle of side a; its height k splits the base into halves a/2.'),
              text: q('Đường cao k của tam giác đều chia đôi cạnh đáy. Định lí Pythagore cho k, rồi tính diện tích đáy S.', 'The height k of an equilateral triangle halves its base. Pythagoras gives k, and then the base area S.') },
            { svg: picVolume, alt: q('Nước từ hình chóp đổ sang lăng trụ cùng đáy, cùng chiều cao thì ngập một phần ba.', 'Water from the pyramid fills one third of a prism with the same base and height.'),
              text: q('Hình chóp chứa bằng một phần ba lăng trụ đứng cùng đáy, cùng chiều cao: **V = ⅓ · S · h**.', 'A pyramid holds one third of the prism with the same base and height: **V = ⅓ · S · h**.') },
            { svg: picTwo, alt: q('Chiều cao SO nét đứt ở trong khối, trung đoạn SM trên mặt bên, góc SOM vuông.', 'The dashed height SO inside the solid, the slant height SM on a face, and a right angle SOM.'),
              text: q('SO và SM là hai đoạn khác nhau. Tam giác SOM vuông tại O nối chúng lại: SM² = SO² + OM².', 'SO and SM are different segments. The right triangle SOM links them: SM² = SO² + OM².') }
          ] },
          { type: 'check', question: { id: 'm8tp-c2', type: 'mcq', kind: 'explain',
            prompt: q('Hộp chóp tam giác đều đặt trên bàn. Dọc mặt bên, từ đỉnh tới giữa cạnh đáy dài 13 cm. Thẳng đứng từ bàn tới đỉnh là 12 cm. Mỗi số dùng tính gì?', 'A regular triangular pyramid box stands on a table. Along a lateral face, from the apex to the middle of a base side, is 13 cm. Straight up from the table to the apex is 12 cm. What is each number for?'),
            options: [
              o('Cả Sxq và V đều dùng 13', 'Lateral area and volume both use 13', 'Thể tích cần đoạn vuông góc với mặt đáy. Con xem trong hai lần đo, lần nào vuông góc với mặt bàn.', 'Volume needs the segment at right angles to the base. Which of the two was measured at right angles to the table?'),
              o('Cả Sxq và V đều dùng 12', 'Lateral area and volume both use 12', 'Diện tích một mặt bên cần đường cao của chính mặt đó. Con tìm lần đo nằm trên mặt bên.', 'The area of a lateral face needs the height of that face. Find the measurement taken on the face.'),
              o('Sxq dùng 12, còn V dùng 13', 'Lateral area uses 12, volume uses 13', 'Con đã tách được hai số nhưng đổi chỗ. Con chỉ lại trên hộp xem mỗi số đo nằm ở đâu.', 'You separated the two numbers but swapped them. Point to where each one lies on the box.'),
              o('Sxq dùng 13, còn V dùng 12', 'Lateral area uses 13, volume uses 12', 'Đúng. Một số đo trên mặt bên, một số đo thẳng đứng.', 'Right. One was measured on a face, the other straight up.', true)
            ],
            explain: q('Đoạn 13 cm nằm trên mặt bên và vuông góc với cạnh đáy, đó là trung đoạn d. Đoạn 12 cm vuông góc với mặt đáy, đó là chiều cao h.', 'The 13 cm lies on a face at right angles to the base side: the slant height d. The 12 cm is at right angles to the base: the height h.') } },
          { type: 'callout', kind: 'myth', text: q('Có bạn nghĩ “p trong Sxq = p · d là chu vi đáy”. Nhầm ở chỗ mỗi mặt bên là tam giác, chỉ bằng nửa hình chữ nhật a × d. Vì vậy p là nửa chu vi.',
            'Some think “p in lateral area = p · d is the perimeter of the base”. The slip: each lateral face is a triangle, only half of an a × d rectangle. So p is half the perimeter.') },
          { type: 'callout', kind: 'model', text: q('Bài này coi bìa rất mỏng và bỏ qua mép dán. Khi làm hộp thật, con chừa thêm mép ở các cạnh sẽ dính vào nhau.', 'This lesson treats the card as very thin and ignores glue flaps. For a real box, leave extra strips on the edges to be joined.') }
        ]
      },

      summary: {
        figure: { svg: picMap, alt: q('Trung đoạn d đo dọc mặt bên, dùng cho Sxq = p · d. Chiều cao h đo thẳng đứng, dùng cho V = ⅓ · S · h. Từ cạnh đáy a tính được nửa chu vi p = 3a/2 và diện tích đáy S = ½ · a · k.', 'The slant height d, measured on a face, gives lateral area = p · d. The height h, measured straight up, gives V = ⅓ · S · h. The base side a gives half the perimeter p = 3a/2 and the base area S = ½ · a · k.'),
          caption: q('Trước khi tính, con hỏi: đoạn này nằm trên mặt bên hay thẳng đứng?', 'Before you calculate, ask: does this segment lie on a face or go straight up?') },
        keyPoints: [
          { svg: picFold, alt: q('Tấm bìa và hình chóp', 'The card and the pyramid'), text: q('Đáy là tam giác đều, ba mặt bên là tam giác cân bằng nhau.', 'An equilateral base and three equal isosceles lateral faces.') },
          { svg: picFoot, alt: q('O cách đều A, B, C', 'O is equally far from A, B and C'), text: q('Chân đường cao là trọng tâm của tam giác đáy.', 'The foot of the height is the centroid of the base.') },
          { svg: picFan, alt: q('Ba mặt bên xếp thành hàng', 'Three lateral faces in a row'), text: q('Sxq = p · d: nửa chu vi đáy nhân trung đoạn.', 'Lateral area = p · d: half the perimeter times the slant height.') },
          { svg: picVolume, alt: q('Nước ngập một phần ba lăng trụ', 'Water fills a third of the prism'), text: q('V = ⅓ · S · h, với h vuông góc với mặt đáy.', 'V = ⅓ · S · h, with h at right angles to the base.') }
        ],
        links: [
          { lesson: 'm8-pythagoras', note: q('Trung đoạn, chiều cao và diện tích đáy đều tìm được nhờ các tam giác vuông trong hình chóp.', 'The slant height, the height and the base area all come from right triangles in the pyramid.') },
          { lesson: 'm8-pyramids', note: q('Bài kia so hình chóp đáy tam giác với đáy vuông. Bài này đi sâu vào cách gấp và cách đo trên đáy tam giác.', 'That lesson compares triangular and square bases. This one looks closely at folding and measuring with a triangular base.') },
          { lesson: 'm7-prisms', note: q('Lăng trụ đứng có mặt bên là hình chữ nhật. Mặt bên của hình chóp là tam giác nên mới có nửa chu vi.', 'A right prism has rectangular lateral faces. A pyramid has triangles, which is where half the perimeter comes from.') }
        ]
      },

      practice: {
        questions: [
          { id: 'm8tp-p1', type: 'mcq', kind: 'find-error',
            prompt: q('Hình chóp tam giác đều có cạnh đáy 12 cm, cạnh bên 10 cm. An tính diện tích xung quanh: 18 · 10 = 180 cm². An sai ở đâu?', 'A regular triangular pyramid has base side 12 cm and lateral edge 10 cm. An works out the lateral area: 18 · 10 = 180 cm². What is wrong?'),
            options: [
              o('Lấy cạnh bên làm trung đoạn', 'The lateral edge was used as slant height', 'Đúng. Cạnh bên đi tới đỉnh của đáy, còn trung đoạn đi tới giữa cạnh đáy.', 'Right. The lateral edge goes to a corner of the base; the slant height goes to the middle of a side.', true),
              o('Lấy nửa chu vi thay cho chu vi', 'Half the perimeter replaced the perimeter', 'Mặt bên là tam giác nên chỉ cần nửa chu vi, và 18 là đúng. Con kiểm tra số còn lại.', 'The faces are triangles, so half the perimeter is right, and 18 is correct. Check the other number.'),
              o('Quên cộng diện tích mặt đáy', 'The area of the base was not added', 'Diện tích xung quanh chỉ gồm các mặt bên. Con xem lại 10 cm là đoạn nào trên hình chóp.', 'The lateral area has only the lateral faces. Check which segment of the pyramid is 10 cm.'),
              o('Quên chia kết quả cho ba', 'The result was not divided by three', 'Chia cho 3 là việc của thể tích. Ở đây con xem lại từng thừa số.', 'Dividing by 3 belongs to volume. Look at each factor here instead.')
            ],
            explain: q('Trung đoạn d thoả d² = 10² − 6² = 64 nên d = 8 cm. Nửa chu vi là 18 cm. Diện tích xung quanh là 18 · 8 = 144 cm².', 'The slant height satisfies d² = 10² − 6² = 64, so d = 8 cm. Half the perimeter is 18 cm. The lateral area is 18 · 8 = 144 cm².') },
          { id: 'm8tp-p2', type: 'numeric', kind: 'compute',
            prompt: q('Hộp kín hình chóp tam giác đều có trung đoạn 15 cm. Đáy là tam giác đều cạnh 16 cm, đường cao của đáy khoảng 13,9 cm. Cần khoảng bao nhiêu cm² bìa?', 'A closed regular triangular pyramid box has slant height 15 cm. Its base is an equilateral triangle of side 16 cm and height about 13.9 cm. About how many cm² of card are needed?'),
            answer: 471.2, tolerance: 0.5, unit: q('cm²', 'cm²'),
            hint: q('Con đếm xem hộp kín có những mặt nào, rồi tính từng loại mặt.', 'List the faces of a closed box, then work out each kind.'),
            wrongFeedback: q('Con tính riêng ba mặt bên, tính riêng mặt đáy, rồi mới cộng.', 'Work out the three lateral faces, then the base, and add them.'),
            commonErrors: [
              { value: 360, feedback: q('Đây mới là ba mặt bên. Hộp kín còn một mặt nữa.', 'This is only the three lateral faces. A closed box has one more.') },
              { value: 831.2, feedback: q('Con đã dùng cả chu vi đáy. Mỗi mặt bên là tam giác, con xem lại p.', 'You used the whole perimeter. Each lateral face is a triangle, so check p.') },
              { value: 582.4, feedback: q('Mặt đáy cũng là tam giác. Con xem lại công thức diện tích của mặt đó.', 'The base is a triangle too. Check the area formula you used for it.') },
              { value: 231.2, feedback: q('Con mới tính một mặt bên và mặt đáy. Con đếm lại số mặt bên.', 'You counted one lateral face and the base. Count the lateral faces again.') }
            ],
            explain: q('Ba mặt bên: 24 · 15 = 360 cm². Mặt đáy: ½ · 16 · 13,9 = 111,2 cm². Cả hộp khoảng 360 + 111,2 = 471,2 cm².', 'Lateral faces: 24 · 15 = 360 cm². Base: ½ · 16 · 13.9 = 111.2 cm². The whole box: about 360 + 111.2 = 471.2 cm².') },
          { id: 'm8tp-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Giữ nguyên đáy của một hình chóp tam giác đều, kéo đỉnh S thẳng lên để chiều cao tăng gấp đôi. Thể tích V và diện tích xung quanh Sxq thay đổi thế nào?', 'Keep the base of a regular triangular pyramid and pull the apex S straight up until the height is doubled. What happens to the volume V and the lateral area?'),
            options: [
              o('Cả V và Sxq đều tăng gấp đôi', 'V and the lateral area both double', 'Ở lăng trụ thì đúng như vậy. Ở hình chóp, con vẽ tam giác SOM xem trung đoạn có gấp đôi không.', 'That is true for a prism. For a pyramid, draw the triangle SOM: does the slant height double?'),
              o('V gấp đôi, còn Sxq giữ nguyên', 'V doubles, the lateral area is unchanged', 'Mặt bên phải cao thêm mới chạm tới đỉnh mới. Con xem trung đoạn thay đổi ra sao.', 'The faces must get taller to reach the new apex. See how the slant height changes.'),
              o('V gấp đôi, Sxq tăng ít hơn gấp đôi', 'V doubles, the lateral area less than doubles', 'Đúng. Chiều cao gấp đôi nhưng khoảng cách OM không đổi, nên trung đoạn chưa gấp đôi.', 'Right. The height doubles but OM stays the same, so the slant height does not quite double.', true),
              o('Sxq gấp đôi, V tăng ít hơn gấp đôi', 'The lateral area doubles, V less than doubles', 'Con đổi vai của hai đại lượng. Con xem công thức nào chứa thẳng chiều cao h.', 'You swapped the two. See which formula contains the height h itself.')
            ],
            explain: q('V = ⅓ · S · h nên V gấp đôi theo h. Còn d² = h² + OM²: thử h = 4, OM = 3 thì d = 5; khi h = 8 thì d ≈ 8,5, chưa tới 10.', 'V = ⅓ · S · h, so V doubles with h. But d² = h² + OM²: try h = 4, OM = 3, so d = 5; with h = 8, d ≈ 8.5, less than 10.') },
          { id: 'm8tp-p4', type: 'mcq', kind: 'connect',
            figure: { svg: picOrder, alt: q('Hình chóp S.ABC, O là chân đường cao, M là trung điểm BC. Các đoạn SO, SM và SA được vẽ.', 'The pyramid S.ABC with O the foot of the height and M the midpoint of BC. Segments SO, SM and SA are drawn.') },
            prompt: q('Nối với định lí Pythagore: S.ABC là hình chóp tam giác đều, O là chân đường cao, M là trung điểm BC. Ba đoạn SA, SM và SO xếp từ ngắn đến dài thế nào?', 'Connecting to the Pythagorean theorem: S.ABC is a regular triangular pyramid, O is the foot of the height and M the midpoint of BC. How do SA, SM and SO go from shortest to longest?'),
            options: [
              o('SM < SO < SA', 'SM < SO < SA', 'Trong tam giác SOM vuông tại O, con xem cạnh nào là cạnh huyền.', 'In the triangle SOM with its right angle at O, find the hypotenuse.'),
              o('SO < SM < SA', 'SO < SM < SA', 'Đúng. Con đã dùng cạnh huyền của hai tam giác vuông nối tiếp nhau.', 'Right. You used the hypotenuse in two right triangles, one after the other.', true),
              o('SA < SM < SO', 'SA < SM < SO', 'Hình vẽ phối cảnh dễ làm mắt nhầm. Con tìm các tam giác vuông rồi so với cạnh huyền.', 'A drawing in perspective can fool the eye. Find the right triangles and compare with the hypotenuse.'),
              o('SO < SA < SM', 'SO < SA < SM', 'SA = SB. Con xét tam giác SMB vuông tại M rồi tìm cạnh huyền.', 'SA = SB. Look at the triangle SMB with its right angle at M and find the hypotenuse.')
            ],
            explain: q('Tam giác SOM vuông tại O có cạnh huyền SM, nên SO < SM. Tam giác SMB vuông tại M có cạnh huyền SB, nên SM < SB = SA.', 'Triangle SOM has its right angle at O and hypotenuse SM, so SO < SM. Triangle SMB has its right angle at M and hypotenuse SB, so SM < SB = SA.') },
          { id: 'm8tp-p5', type: 'mcq', kind: 'compute',
            prompt: q('Hình chóp tam giác đều có cạnh đáy 8 cm, chiều cao 15 cm. Thể tích khoảng bao nhiêu? Cho biết √48 ≈ 6,93.', 'A regular triangular pyramid has base side 8 cm and height 15 cm. About how large is its volume? Use √48 ≈ 6.93.'),
            options: [
              o('277,2 cm³', '277.2 cm³', 'Con lấy 8 · 6,93 làm diện tích đáy. Đáy là tam giác, không phải hình chữ nhật.', 'You used 8 · 6.93 as the base area. The base is a triangle, not a rectangle.'),
              o('415,8 cm³', '415.8 cm³', 'Đây là thể tích lăng trụ đứng cùng đáy, cùng chiều cao. Con so hình chóp với lăng trụ đó.', 'This is the prism with the same base and height. Compare the pyramid with that prism.'),
              o('160 cm³', '160 cm³', 'Con lấy 8 cm làm đường cao của đáy. Đường cao đó phải tìm bằng định lí Pythagore.', 'You used 8 cm as the height of the base. Find that height with Pythagoras.'),
              o('138,6 cm³', '138.6 cm³', 'Đúng. Con đã tìm đường cao của đáy, rồi diện tích đáy, rồi thể tích.', 'Right. You found the height of the base, then its area, then the volume.', true)
            ],
            explain: q('Đường cao của đáy: √(8² − 4²) = √48 ≈ 6,93 cm. Diện tích đáy ≈ ½ · 8 · 6,93 = 27,72 cm². Thể tích ≈ ⅓ · 27,72 · 15 = 138,6 cm³.', 'Height of the base: √(8² − 4²) = √48 ≈ 6.93 cm. Base area ≈ ½ · 8 · 6.93 = 27.72 cm². Volume ≈ ⅓ · 27.72 · 15 = 138.6 cm³.') },
          { id: 'm8tp-p6', type: 'mcq', kind: 'explain',
            figure: { svg: picNet, alt: q('Tấm bìa có ba mặt bên xoè như quạt, mặt đáy dính dưới mặt bên ở giữa. Năm cạnh ngoài đánh số 1 đến 5: cạnh 1 là đáy của mặt bên trái, 4 và 5 là hai cạnh của mặt đáy, 2 là đáy của mặt bên phải, 3 là cạnh bên ngoài cùng bên phải.', 'A card with three lateral faces like a fan and the base under the middle one. Five outer edges are numbered: 1 is the bottom of the left face, 4 and 5 are sides of the base, 2 is the bottom of the right face, 3 is the outer lateral edge on the right.') },
            prompt: q('Tấm bìa này gấp được thành hình chóp tam giác đều, mặt vàng là đáy. Khi gấp xong, cạnh số 1 dính vào cạnh nào?', 'This card folds into a regular triangular pyramid with the yellow face as its base. After folding, which edge does edge 1 join?'),
            options: [
              o('Cạnh số 4', 'Edge 4', 'Đúng. Hai cạnh này chung một đầu và cùng dài bằng cạnh đáy.', 'Right. These two share an end point and are both as long as a base side.', true),
              o('Cạnh số 2', 'Edge 2', 'Hai cạnh này bằng nhau nhưng thuộc hai mặt bên khác nhau. Hai mặt bên chỉ dính nhau theo cạnh bên.', 'These are equal but belong to two lateral faces. Lateral faces only join along a lateral edge.'),
              o('Cạnh số 3', 'Edge 3', 'Con so độ dài: một cạnh là cạnh đáy, cạnh kia là cạnh bên.', 'Compare the lengths: one is a base side, the other a lateral edge.'),
              o('Cạnh số 5', 'Edge 5', 'Đúng là cạnh của mặt đáy, nhưng ở phía bên kia. Con gấp thử mặt trái xem đầu chung nằm ở đâu.', 'It is a side of the base, but on the far side. Fold the left face and find the shared end point.')
            ],
            explain: q('Cạnh 1 là cạnh đáy của mặt bên trái nên phải dính vào mặt đáy. Nó chung đầu với cạnh 4, và khi gấp quanh cạnh bên thì hai cạnh áp vào nhau.', 'Edge 1 is the base side of the left face, so it must join the base. It shares an end with edge 4, and folding along the lateral edge brings the two together.') }
        ]
      },

      apply: {
        intro: q('Ngoài đời, việc khó thường là chọn đúng đoạn cần đo. Con thử với lồng kính, hộp quà và cây nến.', 'In real life the hard part is often choosing the right length. Try it with a glass cover, a gift box and a candle.'),
        questions: [
          { id: 'm8tp-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Một lồng kính úp lên chậu cây có dạng hình chóp tam giác đều, không có đáy. Cạnh đáy 24 cm, cạnh bên 37 cm. Bỏ qua mép ghép, cần bao nhiêu kính?', 'A glass cover for a potted plant is a regular triangular pyramid with no base. The base side is 24 cm and the lateral edge 37 cm. Ignoring the joins, how much glass is needed?'),
            options: [
              o('2 520 cm²', '2 520 cm²', 'Con nhân với cả chu vi đáy. Con tính riêng diện tích một mặt tam giác để thử lại.', 'You multiplied by the whole perimeter. Work out one triangular face to check.'),
              o('1 332 cm²', '1 332 cm²', 'Con đã dùng 37 cm làm trung đoạn. Con tìm đường cao của một mặt bên trước.', 'You used 37 cm as the slant height. Find the height of a lateral face first.'),
              o('1 260 cm²', '1 260 cm²', 'Đúng. Con đã tìm trung đoạn và chỉ tính ba mặt bên.', 'Right. You found the slant height and counted only the three lateral faces.', true),
              o('1 509 cm²', '1 509 cm²', 'Con đã cộng thêm mặt đáy. Con đọc lại xem lồng kính có đáy không.', 'You added the base. Read again: does the cover have a base?')
            ],
            explain: q('Trung đoạn: d² = 37² − 12² = 1 225 nên d = 35 cm. Nửa chu vi là 36 cm. Ba mặt bên cần 36 · 35 = 1 260 cm² kính.', 'Slant height: d² = 37² − 12² = 1 225, so d = 35 cm. Half the perimeter is 36 cm. The three faces need 36 · 35 = 1 260 cm² of glass.') },
          { id: 'm8tp-a2', type: 'mcq', kind: 'real-world',
            figure: { svg: picShort, alt: q('Mặt đáy là tam giác đều cạnh 18 cm. Khoảng cách từ tâm O tới một cạnh khoảng 5,2 cm.', 'The base is an equilateral triangle of side 18 cm. The centre O is about 5.2 cm from a side.') },
            prompt: q('Hộp quà hình chóp tam giác đều có đáy như hình vẽ. Chọn trung đoạn nào để hộp gấp kín được mà tốn ít bìa nhất?', 'A regular triangular pyramid gift box has the base shown. Which slant height lets the box close while using the least card?'),
            options: [
              o('Trung đoạn 5 cm', 'Slant height 5 cm', 'Tốn ít bìa thật, nhưng con thử ngả ba mặt bên vào trong xem các đỉnh có tới được tâm O không.', 'It does save card, but lean the three faces inwards: do their tips reach the centre O?'),
              o('Trung đoạn 6 cm', 'Slant height 6 cm', 'Đúng. Đoạn này vừa đủ dài để ba đỉnh gặp nhau phía trên tâm O.', 'Right. It is just long enough for the three tips to meet above the centre O.', true),
              o('Trung đoạn 9 cm', 'Slant height 9 cm', 'Trung đoạn không cần tới nửa cạnh đáy. Con so nó với khoảng cách từ O tới cạnh.', 'The slant height need not be half the base side. Compare it with the distance from O to a side.'),
              o('Trung đoạn 15,6 cm', 'Slant height 15.6 cm', 'Hộp này có bốn mặt đều nhau, nhưng đề không đòi như thế. Con tìm hộp tốn ít bìa hơn.', 'This makes all four faces equal, but nobody asked for that. Look for a box that needs less card.')
            ],
            explain: q('Trong tam giác vuông SOM, cạnh huyền d phải lớn hơn OM ≈ 5,2 cm. Bìa mặt bên là 27 · d nên d càng nhỏ càng tiết kiệm. Trong bốn số, 6 cm là số nhỏ nhất đạt yêu cầu.', 'In the right triangle SOM the hypotenuse d must be longer than OM ≈ 5.2 cm. The lateral card is 27 · d, so a smaller d saves more. Of the four, 6 cm is the smallest that works.') },
          { id: 'm8tp-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Cô Hà đổ hai cây nến đặc có đáy bằng nhau và tốn lượng sáp bằng nhau. Cây hình lăng trụ đứng cao 7 cm. Cây hình chóp tam giác đều cao bao nhiêu?', 'Ms Ha pours two solid candles with equal bases, using equal amounts of wax. The right prism is 7 cm tall. How tall is the regular triangular pyramid?'),
            options: [
              o('2,3 cm', '2.3 cm', 'Con đã chia cho 3. Nếu hình chóp thấp như vậy thì nó chứa nhiều hay ít sáp hơn lăng trụ?', 'You divided by 3. Would such a low pyramid hold more or less wax than the prism?'),
              o('7 cm', '7 cm', 'Cùng đáy, cùng chiều cao thì hình chóp tốn ít sáp hơn. Con viết hai công thức thể tích cạnh nhau.', 'With the same base and height a pyramid takes less wax. Write the two volume formulas side by side.'),
              o('14 cm', '14 cm', 'Gấp đôi chiều cao thì vẫn chưa đủ sáp. Con nhớ lại hình chóp bằng mấy phần lăng trụ.', 'Twice the height is still not enough wax. Recall what part of the prism a pyramid is.'),
              o('21 cm', '21 cm', 'Đúng. Hình chóp phải cao hơn để bù phần thuôn dần về đỉnh.', 'Right. The pyramid must be taller to make up for narrowing towards the apex.', true)
            ],
            explain: q('S · 7 = ⅓ · S · h nên h = 3 · 7 = 21 cm.', 'S · 7 = ⅓ · S · h, so h = 3 · 7 = 21 cm.') },
          { id: 'm8tp-a4', type: 'open', kind: 'explain',
            prompt: q('Bạn con nói: “Cứ đủ bốn tam giác đều dính cạnh với cạnh là gấp được hộp kín.” Con vẽ một tấm gấp được, một tấm không gấp được, rồi giải thích cho bạn.', 'A friend says: “Any four equilateral triangles joined edge to edge fold into a closed box.” Draw one card that works and one that does not, then explain.'),
            points: [
              q('Vẽ đúng một tấm gấp được và một tấm không gấp được.', 'Draw one card that works and one that does not.'),
              q('Chỉ ra cạnh nào gặp cạnh nào ở tấm gấp được.', 'Show which edges meet on the card that works.'),
              q('Nói rõ chỗ hỏng: mặt nào đè lên nhau, chỗ nào hở.', 'Say what fails: which faces overlap and what stays open.')
            ],
            model: q('Tấm hình tam giác lớn gấp được: ba góc ngoài chụm lại thành đỉnh S, sáu cạnh ngoài dính thành ba cặp. Tấm có bốn tam giác quanh một điểm thì không: gấp ba tam giác đã khép vòng, tam giác thứ tư đè lên tam giác đầu, còn một mặt hở.',
              'The big triangle works: its three outer corners meet at S and its six outer edges join in three pairs. Four triangles around one point do not: three already close the ring, so the fourth lands on the first and one face stays open.'),
            explain: q('Ở mỗi đỉnh của hình chóp tam giác chỉ có ba mặt gặp nhau. Tấm bìa bắt bốn mặt chung một điểm thì không gấp kín được.', 'Only three faces meet at each corner of a triangular pyramid. A card that puts four faces around one point cannot close.') }
        ]
      },

      review: {
        cards: [
          { id: 'm8tp-r1', front: q('Chân đường cao của hình chóp tam giác đều nằm ở đâu? Vì sao?', 'Where is the foot of the height of a regular triangular pyramid, and why?'), back: q('Ở trọng tâm của đáy. Ba cạnh bên bằng nhau nên chân đường cao cách đều ba đỉnh của đáy.', 'At the centroid of the base. The lateral edges are equal, so the foot is equally far from the three corners.') },
          { id: 'm8tp-r2', front: q('Cạnh bên và trung đoạn khác nhau thế nào?', 'How do the lateral edge and the slant height differ?'), back: q('Cạnh bên b nối S với một đỉnh của đáy. Trung đoạn d nối S với trung điểm một cạnh đáy, và d² = b² − (a/2)².', 'The lateral edge b joins S to a corner of the base. The slant height d joins S to the midpoint of a base side, and d² = b² − (a/2)².') },
          { id: 'm8tp-r3', front: q('Vì sao trong Sxq = p · d, p là nửa chu vi?', 'Why is p half the perimeter in lateral area = p · d?'), back: q('Ba mặt bên là ba tam giác đáy a, cao d. Tổng diện tích là ½ · 3a · d, và ½ · 3a chính là nửa chu vi.', 'The faces are three triangles with base a and height d. The total is ½ · 3a · d, and ½ · 3a is half the perimeter.') },
          { id: 'm8tp-r4', front: q('Tính diện tích đáy khi chỉ biết cạnh a của tam giác đều bằng cách nào?', 'How do you find the base area knowing only the side a of the equilateral triangle?'), back: q('Tìm đường cao k từ k² = a² − (a/2)², rồi lấy S = ½ · a · k.', 'Find its height k from k² = a² − (a/2)², then S = ½ · a · k.') },
          { id: 'm8tp-r5', front: q('Vì sao có tấm bìa bốn tam giác đều mà không gấp thành hộp kín được?', 'Why do some cards of four equilateral triangles not close into a box?'), back: q('Vì cách ghép làm hai mặt đè lên nhau. Ví dụ bốn tam giác chung một điểm, trong khi mỗi đỉnh hình chóp chỉ có ba mặt.', 'Because two faces land on each other. For example, four triangles share one point, while each corner of the pyramid has only three faces.') },
          { id: 'm8tp-r6', front: q('Cần bìa cho hộp kín và cho chiếc lồng không đáy, tính khác nhau ở đâu?', 'Card for a closed box and for a cover with no base: what is the difference?'), back: q('Hộp kín cần Sxq cộng diện tích đáy. Lồng không đáy chỉ cần Sxq.', 'The closed box needs the lateral area plus the base area. The cover needs only the lateral area.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
