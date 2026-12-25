/* m9-cyclic-quad — Tứ giác nội tiếp
 * (Toán 9 tập hai, Chương IX Bài 29, Kết nối tri thức; trang 80–83).
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 * v2: every drawn angle equals its label (points placed from computed arcs, measured again by tests/m9-cyclic-quad.test.js).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', AMBER = '#92400e', GREY = '#64748b';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function r2(v) { return Math.round(v * 100) / 100; }

  /* ---------- drawing helpers: a point is [x, y]; angles in degrees, 0 = right, counter-clockwise ---------- */
  function on(cx, cy, r, deg) { var a = deg * Math.PI / 180; return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; }
  function xy(p) { return r2(p[0]) + ',' + r2(p[1]); }
  function mid(a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(r2(x), r2(y), vi, en, { size: 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function poly(p, cls, fill, line) { return '<polygon class="' + cls + '" points="' + p.map(xy).join(' ') + '" fill="' + (fill || '#fde68a') + '" fill-opacity="0.5" stroke="' + (line || INK) + '" stroke-width="3" stroke-linejoin="round"/>'; }
  function ring(cx, cy, r, color) { return '<circle class="ring" cx="' + r2(cx) + '" cy="' + r2(cy) + '" r="' + r2(r) + '" fill="none" stroke="' + (color || BLUE) + '" stroke-width="3"/>'; }
  function dot(p, color) { return '<circle class="dot" cx="' + r2(p[0]) + '" cy="' + r2(p[1]) + '" r="5" fill="' + (color || INK) + '"/>'; }
  function seg(a, b, color, cls, dash) { return '<line' + (cls ? ' class="' + cls + '"' : '') + ' x1="' + r2(a[0]) + '" y1="' + r2(a[1]) + '" x2="' + r2(b[0]) + '" y2="' + r2(b[1]) + '" stroke="' + color + '" stroke-width="3"' + (dash ? ' stroke-dasharray="7 5"' : '') + '/>'; }
  function toward(v, p, r) { var l = Math.hypot(p[0] - v[0], p[1] - v[1]); return [v[0] + (p[0] - v[0]) / l * r, v[1] + (p[1] - v[1]) / l * r]; }
  /** Small arc that marks angle pvw at v, from p to w. */
  function ang(v, p, w, color, r) {
    r = r || 22;
    var turn = (p[0] - v[0]) * (w[1] - v[1]) - (p[1] - v[1]) * (w[0] - v[0]);
    return '<path class="ang" d="M' + xy(toward(v, p, r)) + ' A' + r + ',' + r + ' 0 0 ' + (turn > 0 ? 1 : 0) + ' ' + xy(toward(v, w, r)) + '" fill="none" stroke="' + color + '" stroke-width="4"/>';
  }
  /** Right-angle mark at v. */
  function sq(v, p, w, color) { var a = toward(v, p, 13), b = toward(v, w, 13); return '<path class="sq" d="M' + xy(a) + ' L' + xy([a[0] + b[0] - v[0], a[1] + b[1] - v[1]]) + ' L' + xy(b) + '" fill="none" stroke="' + (color || RED) + '" stroke-width="2.5"/>'; }
  /** Text s inside angle pvw, d away from the vertex on the bisector. */
  function inside(v, p, w, d, s, color) { var a = toward(v, p, 1), b = toward(v, w, 1), m = toward(v, mid(a, b), d); return same(m[0], m[1] + 8, s, color); }
  /** A letter outside the circle beside the point at deg. */
  function name(cx, cy, r, deg, s, color) { var p = on(cx, cy, r + 23, deg); return same(p[0], p[1] + 8, s, color); }

  /* Hook: a bamboo rhombus with a 60° angle, and a hoop beside it (nothing decided yet). */
  var picHook = (function () {
    var a = 104, cx = 112, cy = 92, h = a * Math.sqrt(3) / 2, p = [[cx - h, cy], [cx, cy - a / 2], [cx + h, cy], [cx, cy + a / 2]];
    return card(poly(p, 'frame', '#fef3c7', AMBER) + ang(p[0], p[1], p[3], RED, 26) + same(cx - h + 60, cy + 8, '60°', RED) + p.map(function (z) { return dot(z, AMBER); }).join('') +
      ring(306, 92, 72, GREEN) + lab(112, 184, 'Khung tre', 'Bamboo frame', AMBER) + lab(306, 192, 'Vành tre', 'Hoop', GREEN), 226);
  })();

  /* Chain 1: a cyclic quadrilateral. Vertices from arcs AB, BC, CD, DA = 70°, 94°, 102°, 94°. */
  function quad(cx, cy, r, start, arcs) { var d = start; return [0, 1, 2, 3].map(function (i) { var o = { deg: d, p: on(cx, cy, r, d) }; d += arcs[i]; return o; }); }
  var ARC = [70, 94, 102, 94];
  function pts(v) { return v.map(function (z) { return z.p; }); }
  function letters(cx, cy, r, v) { return ['A', 'B', 'C', 'D'].map(function (s, i) { return name(cx, cy, r, v[i].deg, s); }).join(''); }
  var picDef = (function () {
    var v = quad(200, 140, 96, 160, ARC), p = pts(v);
    return card(ring(200, 140, 96) + poly(p, 'quad') + p.map(function (z) { return dot(z, RED); }).join('') + dot([200, 140], BLUE) + same(200, 128, 'O', BLUE) + letters(200, 140, 96, v), 280);
  })();

  /* Chain 2: angle A stands on arc BCD (blue), angle C on arc BAD (green). */
  function two(cy, r) {
    var v = quad(200, cy, r, 160, ARC), p = pts(v);
    return '<path class="arcBCD" d="' + S.arcPath(200, cy, r, v[1].deg, v[3].deg) + '" fill="none" stroke="' + BLUE + '" stroke-width="7"/><path class="arcBAD" d="' + S.arcPath(200, cy, r, v[3].deg, v[1].deg + 360) + '" fill="none" stroke="' + GREEN + '" stroke-width="7" stroke-dasharray="12 5"/>' +
      poly(p, 'quad') + ang(p[0], p[1], p[3], BLUE, 26) + ang(p[2], p[1], p[3], GREEN, 26) + letters(200, cy, r, v);
  }
  var picArcs = card(two(140, 96) + lab(200, 292, '∠A = ½ cung BCD', '∠A = ½ arc BCD', BLUE) + lab(200, 346, '∠C = ½ cung BAD', '∠C = ½ arc BAD', GREEN), 382);

  /* Chain 3: the two arcs unrolled, 1 unit for 1°; half of each is the angle. */
  var picSum = (function () {
    var a = ARC[1] + ARC[2], c = 360 - a, x = 20;
    function bar(y, w1, w2, s1, s2) {
      return '<rect class="bar" x="' + x + '" y="' + y + '" width="' + w1 + '" height="46" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="3"/><rect class="bar" x="' + (x + w1) + '" y="' + y + '" width="' + w2 + '" height="46" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="3"/>' +
        same(x + w1 / 2, y + 31, s1, BLUE) + same(x + w1 + w2 / 2, y + 31, s2, GREEN);
    }
    return card(lab(200, 36, 'Hai cung: 360°', 'Two arcs: 360°') + bar(72, a, c, 'BCD', 'BAD') + lab(20, 156, 'Hai góc: một nửa', 'Two angles: half of it', INK, 'start') +
      bar(192, a / 2, c / 2, '∠A', '∠C') + same(222, 223, '180°', INK, 'start'), 256);
  })();

  /* Chain 4: the same A, B, C; D inside, on and outside the circle. Angle B = 80°. */
  var picWhere = (function () {
    var out = '', r = 46, cy = 84;
    [[70, 26, 'Ở trong', 'Inside', '> 180°'], [200, 46, 'Nằm trên', 'On it', '= 180°'], [330, 70, 'Ở ngoài', 'Outside', '< 180°']].forEach(function (k) {
      var A = on(k[0], cy, r, 170), B = on(k[0], cy, r, 270), C = on(k[0], cy, r, 10), D = on(k[0], cy, k[1], 90);
      out += ring(k[0], cy, r) + poly([A, B, C, D], 'quad') + ang(B, A, C, GREEN, 15) + ang(D, A, C, RED, 12) + dot(D, RED) + lab(k[0], 162, k[2], k[3], INK) + same(k[0], 220, k[4], RED);
    });
    return card(out + same(200, 256, '∠B + ∠D', INK), 272);
  })();

  /* Chain 5: rectangle and square with their diagonals. */
  var picRect = (function () {
    function one(cx, r, deg) {
      var p = [180 - deg, 180 + deg, 360 - deg, deg].map(function (d) { return on(cx, 110, r, d); });
      return ring(cx, 110, r) + poly(p, 'box') + seg(p[0], p[2], RED, 'diag', true) + seg(p[1], p[3], RED, 'diag', true) + dot([cx, 110], BLUE) + same(cx, 88, 'O', BLUE);
    }
    return card(one(104, 84, 33) + one(296, 84, 45), 220);
  })();

  /* Chain 6: two set squares (30° and 45°) with the same hypotenuse BD. */
  var picSquares = (function () {
    var cx = 200, cy = 130, r = 96, B = on(cx, cy, r, 180), D = on(cx, cy, r, 0), A = on(cx, cy, r, 120), C = on(cx, cy, r, 270), O = [cx, cy];
    return card(ring(cx, cy, r) + poly([B, A, D], 'tri', '#bfdbfe') + poly([B, C, D], 'tri', '#fed7aa') + seg(O, A, RED, 'OA', true) + seg(O, C, RED, 'OC', true) + sq(A, B, D, BLUE) + sq(C, B, D, BLUE) + dot(O, BLUE) +
      same(cx + 18, cy - 12, 'O', BLUE) + name(cx, cy, r, 120, 'A') + name(cx, cy, r, 180, 'B') + name(cx, cy, r, 270, 'C') + name(cx, cy, r, 0, 'D'), 266);
  })();

  /* Key point 4: isosceles trapezoid in its circle; the circle through A, B, C of a 60° rhombus has its centre at D. */
  var picShapes = (function () {
    var t = [122, 206, 334, 58].map(function (d) { return on(92, 110, 76, d); }), r = 82, D = [292, 164], B = [292, 164 - r], A = on(292, 164, r, 150), C = on(292, 164, r, 30);
    return card(ring(92, 110, 76, GREEN) + poly(t, 'trap', '#bbf7d0') + t.map(function (z) { return dot(z, GREEN); }).join('') + ring(292, 164, r, RED) + poly([A, B, C, D], 'rhombus', '#fecaca') + [A, B, C].map(function (z) { return dot(z, INK); }).join('') + dot(D, RED), 258);
  })();

  /* w1: the four shapes offered, in the order of the options. */
  var picW1 = card(poly([[62, 24], [138, 24], [170, 92], [30, 92]], 'opt', '#dbeafe') + poly([[258, 24], [378, 24], [346, 92], [226, 92]], 'opt', '#dbeafe') + poly([[100, 124], [150, 164], [100, 204], [50, 164]], 'opt', '#dbeafe') +
    poly([[240, 130], [316, 130], [364, 198], [240, 198]], 'opt', '#dbeafe') + sq([240, 130], [316, 130], [240, 198]) + sq([240, 198], [364, 198], [240, 130]), 222);

  /* w2: a parallelogram with angles A and B marked. */
  var picW2 = (function () {
    var A = [70, 134], B = [270, 134], C = [326, 34], D = [126, 34];
    return card(poly([A, B, C, D], 'para', '#dbeafe') + ang(A, B, D, RED, 26) + ang(B, A, C, RED, 26) + same(48, 144, 'A') + same(292, 144, 'B') + same(350, 42, 'C') + same(102, 42, 'D'), 168);
  })();

  /* p1: arcs 64°, 60°, 92°, 144° give ∠A = (60 + 92) : 2 = 76° and ∠B = (92 + 144) : 2 = 118°. */
  var picP1 = (function () {
    var v = quad(200, 142, 106, 196, [64, 60, 92, 144]), p = pts(v);
    return card(ring(200, 142, 106) + poly(p, 'quad') + ang(p[0], p[1], p[3], RED) + ang(p[1], p[0], p[2], RED) + inside(p[0], p[1], p[3], 56, '76°', RED) + inside(p[1], p[0], p[2], 46, '118°', RED) +
      inside(p[2], p[1], p[3], 34, '?', BLUE) + inside(p[3], p[2], p[0], 44, '?', BLUE) + letters(200, 142, 106, v), 292);
  })();

  /* p2: rectangle 12 by 5 (14 units for 1 cm) in its circle. */
  var picP2 = card(ring(200, 118, 91) + poly([[116, 83], [116, 153], [284, 153], [284, 83]], 'box') + same(230, 142, '12 cm') + same(156, 126, '5 cm') +
    same(93, 78, 'A') + same(93, 174, 'B') + same(307, 174, 'C') + same(307, 78, 'D'), 236);

  /* p3: square in a circle; the 4 cm radius does not go to a vertex. */
  var picP3 = card(ring(200, 126, 108) + poly([45, 135, 225, 315].map(function (d) { return on(200, 126, 108, d); }), 'box') + seg([200, 126], [308, 126], RED, 'radius') + dot([200, 126], BLUE) + same(177, 134, 'O', BLUE) + same(239, 114, '4 cm', RED), 252);

  /* p4: A, B, C on the circle, ∠B = 65°, D inside. */
  var picP4 = (function () {
    var cx = 200, cy = 136, r = 104, A = on(cx, cy, r, 160), B = on(cx, cy, r, 264), C = on(cx, cy, r, 30), D = on(cx, cy, 68, 98);
    return card(ring(cx, cy, r) + poly([A, B, C, D], 'quad') + ang(B, A, C, RED) + inside(B, A, C, 56, '65°', RED) + [A, B, C, D].map(function (z) { return dot(z); }).join('') +
      name(cx, cy, r, 160, 'A') + name(cx, cy, r, 264, 'B') + name(cx, cy, r, 30, 'C') + same(D[0], D[1] + 36, 'D'), 286);
  })();

  /* p5: ∠ABC = 100°, so the exterior angle CBE is 80°. AB is level and goes on to E. */
  function ext(known) {
    var cx = 178, cy = 130, r = 98, A = on(cx, cy, r, 232.5), B = on(cx, cy, r, 307.5), C = on(cx, cy, r, 32.5), D = on(cx, cy, r, 130), E = [350, B[1]];
    return card(ring(cx, cy, r) + poly([A, B, C, D], 'quad') + seg(B, E, INK, 'BE') + ang(B, C, E, RED) + (known ? ang(D, A, C, RED) : inside(D, A, C, 34, '?', BLUE)) + dot(E) +
      name(cx, cy, r, 232.5, 'A') + same(B[0] + 6, B[1] + 30, 'B') + name(cx, cy, r, 32.5, 'C') + name(cx, cy, r, 130, 'D') + same(370, E[1] + 8, 'E'), 252);
  }

  /* p6: altitudes BE and CF of an acute triangle. */
  var picP6 = (function () {
    var A = [168, 40], B = [60, 206], C = [330, 206];
    function foot(p, a, b) { var dx = b[0] - a[0], dy = b[1] - a[1], k = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy); return [a[0] + k * dx, a[1] + k * dy]; }
    var E = foot(B, A, C), F = foot(C, A, B);
    return card(poly([A, B, C], 'tri', '#dbeafe') + seg(B, E, RED, 'BE') + seg(C, F, RED, 'CF') + sq(E, B, C, INK) + sq(F, C, B, INK) + [B, C, E, F].map(function (z) { return dot(z); }).join('') +
      same(168, 28, 'A') + same(38, 214, 'B') + same(352, 214, 'C') + same(E[0] + 20, E[1] - 4, 'E') + same(F[0] - 22, F[1] + 2, 'F'), 232);
  })();

  /* a1: tray 48 cm by 36 cm, 4 units for 1 cm, with two cups. */
  var picA1 = card('<rect class="tray" x="60" y="20" width="192" height="144" rx="4" fill="#fed7aa" stroke="' + AMBER + '" stroke-width="4"/><circle cx="118" cy="76" r="24" fill="#ffffff" stroke="' + GREY + '" stroke-width="3"/><circle cx="196" cy="108" r="24" fill="#ffffff" stroke="' + GREY + '" stroke-width="3"/>' +
    same(156, 196, '48 cm') + same(268, 100, '36 cm', INK, 'start'), 212);

  /* a3: a pane of glass. */
  var picA3 = card(poly([[92, 54], [62, 178], [320, 196], [290, 34]], 'pane', '#bae6fd', BLUE) + '<path d="M130,96 L170,60 M150,112 L206,62" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>' + same(70, 50, 'A') + same(40, 192, 'B') + same(344, 206, 'C') + same(314, 38, 'D'), 226);

  /* Summary: the quadrilateral with its two pairs of opposite angles. */
  var picMap = (function () {
    var v = quad(200, 132, 92, 160, ARC), p = pts(v);
    return card(ring(200, 132, 92) + poly(p, 'quad') + ang(p[0], p[1], p[3], BLUE) + ang(p[2], p[1], p[3], BLUE) + ang(p[1], p[0], p[2], RED, 18) + ang(p[1], p[0], p[2], RED, 26) + ang(p[3], p[2], p[0], RED, 18) + ang(p[3], p[2], p[0], RED, 26) + letters(200, 132, 92, v) +
      same(200, 288, '∠A + ∠C = 180°', BLUE) + same(200, 324, '∠B + ∠D = 180°', RED), 342);
  })();

  KL.registerLesson({
    id: 'm9-cyclic-quad',
    version: 2,
    minutes: 30,
    summary: q('Khi nào có một đường tròn đi qua cả bốn đỉnh của một tứ giác? Con đoán, xem số đo góc rồi tìm lí do.',
      'When does one circle pass through all four vertices of a quadrilateral? Guess, look at the angles, then find the reason.'),

    terms: [
      { vi: 'tứ giác nội tiếp', en: 'cyclic quadrilateral', note: q('tứ giác có cả bốn đỉnh nằm trên một đường tròn', 'a quadrilateral whose four vertices all lie on one circle') },
      { vi: 'đường tròn ngoại tiếp tứ giác', en: 'circumcircle of a quadrilateral', note: q('đường tròn đi qua cả bốn đỉnh của tứ giác', 'the circle through all four vertices of the quadrilateral') },
      { vi: 'hai góc đối nhau', en: 'opposite angles', note: q('trong tứ giác ABCD: ∠A và ∠C, ∠B và ∠D', 'in quadrilateral ABCD: ∠A and ∠C, ∠B and ∠D') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Tứ giác nội tiếp', en: 'Cyclic quadrilaterals' }, url: 'https://www.youtube.com/watch?v=hCTC782ZrKY' },
      { kind: 'video', lang: 'vi', source: 'Thầy An', verified: '2026-12-17', title: { vi: 'Lí thuyết tứ giác nội tiếp', en: 'Cyclic quadrilateral theory' }, url: 'https://www.youtube.com/watch?v=mw7PznhvqtE' },
      { kind: 'video', lang: 'vi', source: 'Trung Anh Siêu Nhân', verified: '2026-12-17', title: { vi: 'Luyện tập tứ giác nội tiếp', en: 'Practice: cyclic quadrilaterals' }, url: 'https://www.youtube.com/watch?v=fg38TFRJsJk' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Cyclic quadrilateral opposite angles proof (tiếng Anh)', 'Cyclic quadrilateral opposite angles proof (English)'), url: search('cyclic quadrilateral opposite angles 180 proof') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Which quadrilaterals are cyclic (tiếng Anh)', 'Which quadrilaterals are cyclic (English)'), url: search('which quadrilaterals are cyclic rectangle trapezoid') }
    ],

    steps: {
      hook: {
        scenario: q('An có một khung tre hình thoi, góc nhọn 60°. Để làm lồng đèn, An muốn uốn một vành tre tròn chạm cả bốn góc khung.',
          'An has a bamboo frame shaped like a rhombus with a 60° angle. To make a lantern, An wants to bend a round hoop that touches all four corners.'),
        figure: { svg: picHook, alt: q('Khung tre hình thoi có góc 60°, bên cạnh là một vành tre tròn.', 'A rhombus-shaped bamboo frame with a 60° angle, next to a round hoop.') },
        prompt: q('Tam giác nào cũng có đường tròn đi qua ba đỉnh. Còn khung hình thoi này, An có uốn được vành như thế không?', 'Every triangle has a circle through its three vertices. For this rhombus, can An make such a hoop?'),
        options: [
          { text: q('Được, vì bốn cạnh bằng nhau', 'Yes, because the four sides are equal') },
          { text: q('Không được, vành nào cũng hụt ít nhất một góc', 'No, every hoop misses at least one corner') },
          { text: q('Được, tâm vành là chỗ hai đường chéo cắt nhau', 'Yes, its centre is where the diagonals cross') }
        ],
        answer: 1,
        reveal: q('Không uốn được. Gọi khung là ABCD với góc A bằng 60°. Đường chéo BD chia khung thành hai tam giác đều, nên D cách đều A, B, C. Vành đi qua A, B, C có tâm đúng ở D, vì thế nó không thể chạm góc D.',
          'It cannot be done. Call the frame ABCD with angle A equal to 60°. Diagonal BD cuts it into two equilateral triangles, so D is equally far from A, B and C. The hoop through A, B and C has its centre exactly at D, so it cannot touch corner D.')
      },

      explore: {
        intro: q('Trong mỗi hình, đường tròn đi qua A, B, C, còn D có thể ở trong, nằm trên hoặc ở ngoài. Con đoán trước rồi mới thấy kết quả. Mỗi hình chỉ tính lần đoán đầu tiên.',
          'In each case the circle passes through A, B and C, while D may be inside, on or outside it. Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'm9-cyclic-quad/drag-d',
        tasks: [
          { id: 'hit-in', auto: true, text: q('Mở Nhìn hình đoán tổng. Đoán đúng ngay lần đầu ở 3 hình khác nhau.', 'Open See D, guess the sum. Guess right the first time in 3 different cases.') },
          { id: 'hit-out', auto: true, text: q('Mở Biết góc đoán chỗ của D. Đoán đúng ngay lần đầu ở 3 hình khác nhau.', 'Open Know the angles, place D. Guess right the first time in 3 different cases.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Qua ba đỉnh A, B, C luôn vẽ được một đường tròn. Con chỉ cần xem đỉnh D có nằm trên đường tròn ấy không.', 'There is always a circle through three vertices A, B and C. The only question is whether vertex D lies on that circle.') },
          {
            type: 'chain',
            items: [
              { svg: picDef, alt: q('Tứ giác ABCD có bốn đỉnh nằm trên đường tròn tâm O.', 'Quadrilateral ABCD with its four vertices on the circle with centre O.'),
                text: q('Cả bốn đỉnh nằm trên một đường tròn thì tứ giác là tứ giác nội tiếp. Đường tròn ấy ngoại tiếp tứ giác.', 'If all four vertices lie on one circle, the quadrilateral is cyclic. That circle is its circumcircle.') },
              { svg: picArcs, alt: q('Góc A chắn cung BCD, góc C chắn cung BAD ở phía bên kia.', 'Angle A intercepts arc BCD; angle C intercepts arc BAD on the other side.'),
                text: q('Góc nội tiếp bằng nửa số đo cung bị chắn. ∠A chắn cung BCD, còn ∠C chắn cung BAD.', 'An inscribed angle is half its intercepted arc. ∠A intercepts arc BCD, and ∠C intercepts arc BAD.') },
              { svg: picSum, alt: q('Hai cung trải thẳng dài 360°; mỗi góc bằng nửa cung của nó, ghép lại được 180°.', 'The two arcs laid out make 360°; each angle is half its arc, and together they make 180°.'),
                text: q('Hai cung ấy ghép thành cả đường tròn 360° nên ∠A + ∠C = 180°. Với ∠B và ∠D cũng vậy.', 'Those two arcs make the whole 360° circle, so ∠A + ∠C = 180°. The same holds for ∠B and ∠D.') },
              { svg: picWhere, alt: q('Ba hình cùng A, B, C: D ở trong thì góc D rộng, D ở ngoài thì góc D hẹp.', 'Three pictures with the same A, B, C: angle D is wide when D is inside and narrow when D is outside.'),
                text: q('D ở trong đường tròn thì ∠B + ∠D quá 180°, ở ngoài thì chưa tới. Bằng 180° thì D nằm trên đường tròn.', 'With D inside, ∠B + ∠D is over 180°; with D outside, it is under. At exactly 180°, D is on the circle.') }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'm9cq-w1', type: 'mcq', kind: 'predict',
              figure: { svg: picW1, alt: q('Bốn hình: hình thang có hai cạnh bên bằng nhau, hình bình hành, hình thoi, hình thang có hai góc vuông.', 'Four shapes: a trapezoid with equal legs, a parallelogram, a rhombus, a trapezoid with two right angles.') },
              prompt: q('Con thử cộng hai góc đối của từng hình. Hình nào lúc nào cũng nội tiếp được đường tròn?', 'Add the opposite angles of each shape. Which one is always cyclic?'),
              options: [
                { text: q('Hình thang cân', 'Isosceles trapezoid'), correct: true, feedback: q('Hai góc kề cạnh bên bù nhau, mà hai góc kề một đáy lại bằng nhau.', 'The angles along a leg add up to 180°, and the angles on one base are equal.') },
                { text: q('Hình bình hành', 'Parallelogram'), feedback: q('Con vẽ một hình bình hành có góc nhọn 50°. Góc đối của nó bao nhiêu độ?', 'Draw a parallelogram with a 50° angle. How big is the opposite angle?') },
                { text: q('Hình thoi', 'Rhombus'), feedback: q('Con thử hình thoi có góc 60°. Cộng góc ấy với góc đối diện được bao nhiêu?', 'Try a rhombus with a 60° angle. What do you get when you add the opposite angle?') },
                { text: q('Hình thang vuông', 'Right trapezoid'), feedback: q('Đối diện một góc vuông là góc tù. Con cộng hai góc ấy xem.', 'Opposite one of the right angles is an obtuse angle. Add those two.') }
              ],
              explain: q('Hình thang cân ABCD có AB // CD nên ∠A + ∠D = 180°. Vì ∠A = ∠B nên ∠B + ∠D cũng bằng 180°.', 'In an isosceles trapezoid ABCD with AB // CD, ∠A + ∠D = 180°. Since ∠A = ∠B, ∠B + ∠D is also 180°.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'm9cq-w2', type: 'mcq', kind: 'find-error',
              figure: { svg: picW2, alt: q('Hình bình hành ABCD, góc A và góc B được đánh dấu.', 'Parallelogram ABCD with angles A and B marked.') },
              prompt: q('Nam nói: “Hình bình hành ABCD có ∠A + ∠B = 180° nên nó nội tiếp được đường tròn.” Nam sai ở đâu?', 'Nam says: “Parallelogram ABCD has ∠A + ∠B = 180°, so it is cyclic.” Where is the mistake?'),
              options: [
                { text: q('∠A và ∠B kề nhau, không đối nhau', '∠A and ∠B are adjacent, not opposite'), correct: true, feedback: q('Phép cộng của Nam đúng, chỉ chọn nhầm cặp góc.', 'The sum is right, but it is the wrong pair of angles.') },
                { text: q('∠A + ∠B của hình này khác 180°', '∠A + ∠B is not 180° in this shape'), feedback: q('AD song song với BC. Con xem lại hai góc trong cùng phía.', 'AD is parallel to BC. Look again at the two angles on the same side.') },
                { text: q('Tổng hai góc phải là 360° mới đúng', 'The two angles should add up to 360°'), feedback: q('360° là tổng của mấy góc trong một tứ giác?', 'How many angles of a quadrilateral add up to 360°?') }
              ],
              explain: q('Phải xét ∠A và ∠C. Trong hình bình hành ∠A = ∠C, nên tổng chỉ bằng 180° khi cả hai là góc vuông.', 'Look at ∠A and ∠C. In a parallelogram ∠A = ∠C, so the sum is 180° only when both are right angles.')
            }
          },
          {
            type: 'chain',
            items: [
              { svg: picRect, alt: q('Hình chữ nhật và hình vuông trong đường tròn, hai đường chéo cắt nhau ở tâm O.', 'A rectangle and a square in circles; their diagonals cross at the centre O.'),
                text: q('Hình chữ nhật, hình vuông có hai đường chéo bằng nhau, cắt nhau ở điểm giữa O. Vậy R bằng nửa đường chéo.', 'In a rectangle or square the diagonals are equal and cross at their midpoint O. So R is half a diagonal.') },
              { svg: picSquares, alt: q('Hai tam giác vuông ghép chung cạnh huyền BD, O là điểm giữa BD.', 'Two right triangles joined along the hypotenuse BD; O is the midpoint of BD.'),
                text: q('Hai tam giác vuông chung cạnh huyền BD. Trung tuyến OA, OC đều bằng nửa BD, nên O cách đều bốn đỉnh.', 'Two right triangles share hypotenuse BD. Medians OA and OC are both half of BD, so O is equally far from all four vertices.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Giao điểm hai đường chéo chưa chắc là tâm. Nó chỉ là tâm khi hình là hình chữ nhật hoặc hình vuông.', 'The point where the diagonals cross is not always the centre. It is the centre only for a rectangle or a square.') },
          { type: 'callout', kind: 'myth', text: q('Tứ giác nội tiếp không cần góc vuông, cũng không cần cạnh bằng nhau. Con chỉ xét hai góc đối.', 'A cyclic quadrilateral needs no right angles and no equal sides. Just check the opposite angles.') }
        ]
      },

      summary: {
        figure: { svg: picMap, alt: q('Tứ giác nội tiếp ABCD, hai cặp góc đối được đánh dấu.', 'Cyclic quadrilateral ABCD with its two pairs of opposite angles marked.') },
        keyPoints: [
          { svg: picDef, alt: q('Bốn đỉnh trên một đường tròn', 'Four vertices on one circle'), text: q('Tứ giác nội tiếp: cả bốn đỉnh nằm trên một đường tròn.', 'Cyclic quadrilateral: all four vertices lie on one circle.') },
          { svg: picWhere, alt: q('D ở trong, nằm trên và ở ngoài đường tròn', 'D inside, on and outside the circle'), text: q('Tứ giác lồi nội tiếp ⇔ hai góc đối cộng lại bằng 180°.', 'A convex quadrilateral is cyclic ⇔ opposite angles add up to 180°.') },
          { svg: picRect, alt: q('Hai đường chéo cắt nhau ở tâm', 'The diagonals cross at the centre'), text: q('Hình chữ nhật, hình vuông: R bằng nửa đường chéo.', 'Rectangle, square: R is half a diagonal.') },
          { svg: picShapes, alt: q('Hình thang cân trong đường tròn; hình thoi chỉ có ba đỉnh trên đường tròn', 'An isosceles trapezoid in a circle; a rhombus with only three vertices on the circle'), text: q('Hình thang cân luôn nội tiếp; hình thoi thì chỉ khi là hình vuông.', 'Isosceles trapezoids are always cyclic; a rhombus only when it is a square.') }
        ],
        links: [
          { lesson: 'm9-inscribed-angles', note: q('Góc nội tiếp bằng nửa cung bị chắn. Nhờ vậy con giải thích được tổng hai góc đối.', 'An inscribed angle is half its arc. That explains the sum of opposite angles.') },
          { lesson: 'm9-circum-incircle', note: q('Tam giác nào cũng có đường tròn ngoại tiếp, còn tứ giác thì phải xét góc đối.', 'Every triangle has a circumcircle, but a quadrilateral must pass the opposite-angle test.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm9cq-p1', type: 'mcq', kind: 'connect',
            figure: { svg: picP1, alt: q('Tứ giác ABCD nội tiếp, góc A ghi 76°, góc B ghi 118°, góc C và D chưa biết.', 'Cyclic quadrilateral ABCD; angle A is 76°, angle B is 118°, angles C and D are unknown.') },
            prompt: q('Tứ giác ABCD nội tiếp đường tròn, ∠A = 76°, ∠B = 118°. Hai góc ∠C và ∠D lần lượt bằng bao nhiêu?', 'Quadrilateral ABCD is cyclic with ∠A = 76° and ∠B = 118°. What are ∠C and ∠D, in this order?'),
            options: [
              { text: q('104° và 62°', '104° and 62°'), correct: true, feedback: q('Con đã ghép đúng cặp: A với C, B với D.', 'You paired them correctly: A with C, B with D.') },
              { text: q('62° và 104°', '62° and 104°'), feedback: q('Con đi vòng quanh hình: đỉnh nào nằm đối diện với A?', 'Go around the shape: which vertex is opposite A?') },
              { text: q('76° và 118°', '76° and 118°'), feedback: q('Hai góc đối bằng nhau là của hình bình hành. Ở đây có cạnh nào song song không?', 'Equal opposite angles belong to a parallelogram. Are any sides parallel here?') },
              { text: q('83° và 83°', '83° and 83°'), feedback: q('Con đã chia đều phần còn lại của 360°. Nhìn hình, góc C và góc D có bằng nhau không?', 'You split the rest of 360° evenly. In the picture, do angles C and D look equal?') }
            ],
            explain: q('∠C đối ∠A nên ∠C = 180° − 76° = 104°. ∠D đối ∠B nên ∠D = 180° − 118° = 62°.', '∠C is opposite ∠A, so ∠C = 180° − 76° = 104°. ∠D is opposite ∠B, so ∠D = 180° − 118° = 62°.')
          },
          {
            id: 'm9cq-p2', type: 'mcq', kind: 'compute',
            figure: { svg: picP2, alt: q('Hình chữ nhật 12 cm và 5 cm nằm trong đường tròn đi qua bốn đỉnh.', 'A 12 cm by 5 cm rectangle inside the circle through its four vertices.') },
            prompt: q('Hình chữ nhật ABCD có AB = 5 cm, AD = 12 cm. Bán kính đường tròn ngoại tiếp hình chữ nhật là bao nhiêu?', 'Rectangle ABCD has AB = 5 cm and AD = 12 cm. What is the radius of its circumcircle?'),
            options: [
              { text: q('6,5 cm', '6.5 cm'), correct: true, feedback: q('Con đã tính đường chéo bằng định lí Pythagore rồi lấy một nửa.', 'You found the diagonal with Pythagoras, then took half.') },
              { text: q('13 cm', '13 cm'), feedback: q('Đoạn dài 13 cm nối hai điểm trên đường tròn. Nó có đi qua tâm không?', 'The 13 cm segment joins two points on the circle. Does it pass through the centre?') },
              { text: q('8,5 cm', '8.5 cm'), feedback: q('Con đã cộng hai cạnh rồi chia đôi. Đi từ B thẳng tới D có dài bằng đi theo hai cạnh không?', 'You added the sides and halved. Is the straight way from B to D as long as going along two sides?') },
              { text: q('6 cm', '6 cm'), feedback: q('Đó là nửa cạnh dài. Từ O đi 6 cm sang ngang mới tới giữa cạnh AB, chưa tới đỉnh.', 'That is half the long side. Going 6 cm across from O only reaches the middle of side AB, not a vertex.') }
            ],
            explain: q('Tam giác ABD vuông tại A nên BD = √(5² + 12²) = √169 = 13 cm. R = 13 : 2 = 6,5 cm.', 'Triangle ABD has a right angle at A, so BD = √(5² + 12²) = √169 = 13 cm. R = 13 : 2 = 6.5 cm.')
          },
          {
            id: 'm9cq-p3', type: 'mcq', kind: 'compute',
            figure: { svg: picP3, alt: q('Hình vuông nằm trong đường tròn tâm O, bán kính 4 cm.', 'A square inside the circle with centre O and radius 4 cm.') },
            prompt: q('Hình vuông nội tiếp đường tròn bán kính 4 cm. Cạnh hình vuông dài bao nhiêu?', 'A square is inscribed in a circle of radius 4 cm. How long is its side?'),
            options: [
              { text: q('4√2 cm', '4√2 cm'), correct: true, feedback: q('Con đã đi ngược từ bán kính ra đường chéo rồi ra cạnh.', 'You worked back from the radius to the diagonal, then to the side.') },
              { text: q('8 cm', '8 cm'), feedback: q('8 cm là đường kính. Trên hình, cạnh hình vuông ngắn hơn hay dài bằng đường kính?', '8 cm is the diameter. In the picture, is the side shorter than the diameter?') },
              { text: q('4 cm', '4 cm'), feedback: q('Cạnh bằng bán kính thì tam giác tạo với O phải là tam giác đều. Góc ở O của hình vuông là bao nhiêu độ?', 'If the side equalled the radius, the triangle with O would be equilateral. What is the angle at O for a square?') },
              { text: q('2√2 cm', '2√2 cm'), feedback: q('Đó là khoảng cách từ O tới một cạnh. Cạnh dài gấp mấy lần khoảng cách ấy?', 'That is the distance from O to a side. How many times longer is the side?') }
            ],
            explain: q('Đường chéo bằng đường kính, dài 8 cm. Gọi cạnh là a thì a² + a² = 8², a² = 32, a = √32 = 4√2 cm.', 'The diagonal is a diameter, 8 cm. If the side is a, then a² + a² = 8², a² = 32, a = √32 = 4√2 cm.')
          },
          {
            id: 'm9cq-p4', type: 'mcq', kind: 'find-error',
            figure: { svg: picP4, alt: q('A, B, C nằm trên đường tròn, D nằm bên trong; góc B ghi 65°.', 'A, B and C are on the circle, D is inside; angle B is 65°.') },
            prompt: q('A, B, C nằm trên đường tròn, D nằm bên trong, ∠B = 65°. Bình tính ∠D = 180° − 65° = 115°. Bình sai ở đâu?', 'A, B and C are on the circle, D is inside it, and ∠B = 65°. Binh writes ∠D = 180° − 65° = 115°. Where is the mistake?'),
            options: [
              { text: q('ABCD không nội tiếp nên không được trừ như thế', 'ABCD is not cyclic, so this subtraction is not allowed'), correct: true, feedback: q('Con đã xem điều kiện trước rồi mới dùng định lí.', 'You checked the condition before using the theorem.') },
              { text: q('Bốn góc cộng lại bằng 360° nên phải lấy 360° − 65°', 'The four angles make 360°, so it should be 360° − 65°'), feedback: q('360° là tổng của cả bốn góc. Bớt góc B đi thì còn lại mấy góc?', '360° is the sum of all four angles. Without angle B, how many are left?') },
              { text: q('Hai góc cùng chắn cung AC nên ∠D cũng bằng 65°', 'Both angles stand on arc AC, so ∠D is also 65°'), feedback: q('Con nhìn hình: góc D trông nhọn hay tù?', 'Look at the picture: does angle D look acute or obtuse?') },
              { text: q('∠B và ∠D kề nhau nên không được cộng với nhau', '∠B and ∠D are adjacent, so they cannot be added'), feedback: q('Con đi theo các cạnh từ B tới D. Có phải qua đỉnh nào nữa không?', 'Follow the sides from B to D. Do you pass another vertex?') }
            ],
            explain: q('Định lí chỉ dùng khi cả bốn đỉnh nằm trên đường tròn. Ở đây D nằm trong nên ∠B + ∠D lớn hơn 180°, tức là ∠D lớn hơn 115°.', 'The theorem needs all four vertices on the circle. Here D is inside, so ∠B + ∠D is more than 180°, which makes ∠D more than 115°.')
          },
          {
            id: 'm9cq-p5', type: 'mcq', kind: 'what-if',
            figure: { svg: ext(false), alt: q('Tứ giác ABCD nội tiếp, cạnh AB kéo dài qua B tới E; góc CBE được đánh dấu.', 'Cyclic quadrilateral ABCD; side AB is extended past B to E, and angle CBE is marked.') },
            prompt: q('ABCD nội tiếp đường tròn, AB kéo dài qua B tới E. Dời C trên cung BD không chứa A cho góc ngoài ∠CBE tăng 10°. ∠ADC đổi thế nào?', 'ABCD is cyclic, and AB is extended past B to E. C moves along arc BD that does not contain A until the exterior angle ∠CBE is 10° bigger. What happens to ∠ADC?'),
            options: [
              { text: q('Cũng lớn thêm 10°', 'It also grows by 10°'), correct: true, feedback: q('Con đã đi qua hai bước bù nhau nên quay lại cùng chiều.', 'You used two pairs that add up to 180°, so the change comes back the same way.') },
              { text: q('Nhỏ đi đúng 10°', 'It shrinks by 10°'), feedback: q('Cái nhỏ đi là ∠ABC. Con đi tiếp một bước từ ∠ABC sang ∠ADC.', 'It is ∠ABC that shrinks. Take one more step from ∠ABC to ∠ADC.') },
              { text: q('Vẫn giữ như cũ', 'It stays as it was'), feedback: q('∠ADC chắn cung ABC. Dời C thì cung ấy có giữ nguyên không?', '∠ADC stands on arc ABC. When C moves, does that arc stay the same?') },
              { text: q('Lớn thêm tới 20°', 'It grows by 20°'), feedback: q('Gấp đôi là so góc ở tâm với góc nội tiếp. Ở đây có góc nào đỉnh ở tâm không?', 'Doubling compares a central angle with an inscribed one. Is any angle here at the centre?') }
            ],
            explain: q('∠CBE kề bù với ∠ABC, nên nó tăng 10° thì ∠ABC giảm 10°. ∠ADC = 180° − ∠ABC nên lại tăng 10°. Góc ngoài tại B luôn bằng góc trong đối diện ∠ADC.', '∠CBE and ∠ABC make a straight angle, so when one gains 10° the other loses 10°. ∠ADC = 180° − ∠ABC, so it gains 10°. The exterior angle at B always equals the opposite interior angle ∠ADC.')
          },
          {
            id: 'm9cq-p6', type: 'mcq', kind: 'explain',
            figure: { svg: picP6, alt: q('Tam giác nhọn ABC, đường cao BE và CF có đánh dấu góc vuông ở E và F.', 'Acute triangle ABC with altitudes BE and CF and right angles marked at E and F.') },
            prompt: q('Tam giác nhọn ABC có hai đường cao BE và CF. Vì sao B, C, E, F luôn cùng nằm trên một đường tròn?', 'Acute triangle ABC has altitudes BE and CF. Why do B, C, E and F always lie on one circle?'),
            options: [
              { text: q('Tam giác BEC và BFC cùng vuông, chung cạnh huyền BC', 'Triangles BEC and BFC are right-angled with the same hypotenuse BC'), correct: true, feedback: q('Con đã tìm ra hai tam giác vuông ẩn trong hình.', 'You found the two right triangles hidden in the figure.') },
              { text: q('Hai đường cao BE và CF cắt nhau tại một điểm trong tam giác', 'Altitudes BE and CF cross at a point inside the triangle'), feedback: q('Hai đường cao có cắt nhau thật. Điểm cắt ấy có cách đều B và C không?', 'They do cross. Is the crossing point equally far from B and C?') },
              { text: q('Hai đường cao BE và CF của tam giác dài bằng nhau', 'Altitudes BE and CF of the triangle have the same length'), feedback: q('Con vẽ một tam giác có AB khác AC rồi đo BE và CF.', 'Draw a triangle where AB and AC differ, then measure BE and CF.') }
            ],
            explain: q('Gọi M là trung điểm BC. Trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền, nên ME = MF = MB = MC. Đường tròn tâm M đi qua cả bốn điểm.', 'Let M be the midpoint of BC. The median to the hypotenuse is half the hypotenuse, so ME = MF = MB = MC. The circle with centre M passes through all four points.')
          }
        ]
      },

      apply: {
        intro: q('Con chọn bàn cho vừa khay, chọn mảnh kính lắp vào vành tròn và tìm cách đo ít nhất mà vẫn chắc.', 'Pick a table that fits a tray, choose a pane for a round rim, and find how little you need to measure to be sure.'),
        mission: q('Con đo chiều dài, chiều rộng bìa vở rồi tính bán kính đường tròn đi qua bốn góc. Đặt vở lên tờ báo, dùng dây buộc bút chì vẽ thử đường tròn ấy.', 'Measure the length and width of a notebook cover and work out the radius of the circle through its four corners. Put it on old newspaper and draw that circle with a pencil on a string.'),
        questions: [
          {
            id: 'm9cq-a1', type: 'mcq', kind: 'real-world',
            figure: { svg: picA1, alt: q('Khay chữ nhật 48 cm và 36 cm nhìn từ trên xuống.', 'A 48 cm by 36 cm rectangular tray seen from above.') },
            prompt: q('Khay chữ nhật dài 48 cm, rộng 36 cm. Con cần bàn tròn nhỏ nhất trong bốn cỡ dưới đây mà không góc khay nào chìa ra ngoài. Chọn đường kính nào?', 'A tray is 48 cm long and 36 cm wide. Pick the smallest of these four round tables so that no corner sticks out. Which diameter?'),
            options: [
              { text: q('60 cm', '60 cm'), correct: true, feedback: q('Con đã so đường kính với đường chéo của khay.', 'You compared the diameter with the diagonal of the tray.') },
              { text: q('50 cm', '50 cm'), feedback: q('Cỡ này rộng hơn chiều dài khay một chút. Con thử đo từ một góc sang góc đối diện.', 'This is a little more than the length. Try measuring from one corner to the opposite one.') },
              { text: q('70 cm', '70 cm'), feedback: q('Khay nằm vừa trên bàn này. Có cỡ nào nhỏ hơn mà vẫn vừa không?', 'The tray fits on this table. Is there a smaller one that still works?') },
              { text: q('84 cm', '84 cm'), feedback: q('Con đã cộng chiều dài với chiều rộng. Đi tắt từ góc này sang góc kia thì ngắn hơn.', 'You added length and width. Going straight from corner to corner is shorter.') }
            ],
            explain: q('Đường chéo của khay là √(48² + 36²) = √3600 = 60 cm. Bàn đường kính 60 cm chạm đúng bốn góc, bàn 50 cm thì hụt.', 'The diagonal of the tray is √(48² + 36²) = √3600 = 60 cm. A 60 cm table just reaches the four corners; a 50 cm table is too small.')
          },
          {
            id: 'm9cq-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Thợ kính cần một mảnh kính ABCD lắp vào vành tròn sao cho cả bốn góc chạm vành. Số đo ∠A, ∠B, ∠C, ∠D được ghi theo thứ tự. Chọn mảnh nào?', 'A glazier needs a pane ABCD whose four corners all touch a round rim. The sizes of ∠A, ∠B, ∠C, ∠D are listed in order. Which pane works?'),
            options: [
              { text: q('85°, 105°, 95°, 75°', '85°, 105°, 95°, 75°'), correct: true, feedback: q('Góc thứ nhất đi với góc thứ ba, góc thứ hai đi với góc thứ tư.', 'The first angle goes with the third, the second with the fourth.') },
              { text: q('80°, 100°, 80°, 100°', '80°, 100°, 80°, 100°'), feedback: q('80° và 100° đứng cạnh nhau. Con xem góc nào nằm đối diện với góc 80°.', '80° and 100° are next to each other. Which angle is opposite the 80° one?') },
              { text: q('90°, 90°, 110°, 70°', '90°, 90°, 110°, 70°'), feedback: q('Mảnh này có hai góc vuông, nhưng chúng đối nhau hay kề nhau?', 'This pane has two right angles, but are they opposite or adjacent?') },
              { text: q('60°, 120°, 110°, 70°', '60°, 120°, 110°, 70°'), feedback: q('Con đang ghép hai góc đứng cạnh nhau. Ghép góc thứ nhất với góc thứ ba xem.', 'You are pairing neighbours. Pair the first angle with the third instead.') }
            ],
            explain: q('85° + 95° = 180° và 105° + 75° = 180°. Ba mảnh kia có ∠A + ∠C bằng 160°, 200° và 170°.', '85° + 95° = 180° and 105° + 75° = 180°. In the other panes ∠A + ∠C is 160°, 200° and 170°.')
          },
          {
            id: 'm9cq-a3', type: 'open', kind: 'real-world',
            figure: { svg: picA3, alt: q('Tấm kính hình tứ giác lồi ABCD.', 'A convex quadrilateral pane of glass ABCD.') },
            prompt: q('Con muốn uốn một vòng thép tròn chạm cả bốn góc tấm kính lồi ABCD, nhưng chỉ kịp đo hai góc. Con đo hai góc nào, kiểm tra điều gì và vì sao đo hai góc là đủ?', 'You want to bend a steel ring that touches all four corners of a convex pane ABCD, but you only have time to measure two angles. Which two, what do you check, and why are two enough?'),
            points: [
              q('Đo hai góc đối nhau, ví dụ ∠A và ∠C', 'Measure two opposite angles, for example ∠A and ∠C'),
              q('Tổng bằng 180° thì uốn được, khác 180° thì không', 'If they add up to 180° the ring is possible; otherwise it is not'),
              q('Bốn góc cộng lại bằng 360° nên hai góc còn lại tự có tổng 180°', 'All four angles make 360°, so the other two must then add up to 180°')
            ],
            model: q('Con đo ∠A và ∠C, là hai góc đối nhau. Nếu tổng bằng 180° thì ABCD nội tiếp được và uốn được vòng thép, còn khác 180° thì không. Bốn góc của tứ giác cộng lại bằng 360°, nên khi ∠A + ∠C = 180° thì ∠B + ∠D cũng bằng 180°, không cần đo nữa. Ví dụ đo được 84° và 96° là uốn được.',
              'Measure ∠A and ∠C, which are opposite. If they add up to 180°, ABCD is cyclic and the ring is possible; if not, it is impossible. The four angles make 360°, so when ∠A + ∠C = 180°, ∠B + ∠D is also 180° and needs no measuring. For example, 84° and 96° would work.'),
            explain: q('Đo hai góc kề thì chưa biết gì về tổng hai góc đối. Hình bình hành có hai góc kề cộng bằng 180° mà vẫn có thể không nội tiếp.', 'Two adjacent angles say nothing about the sum of opposite ones. A parallelogram has adjacent angles adding up to 180° and still may not be cyclic.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-cq-def', front: q('Tứ giác nội tiếp là gì?', 'What is a cyclic quadrilateral?'), back: q('Là tứ giác có cả bốn đỉnh nằm trên một đường tròn.', 'A quadrilateral whose four vertices all lie on one circle.'), figure: { svg: picDef, alt: q('Tứ giác có bốn đỉnh trên đường tròn.', 'A quadrilateral with its four vertices on a circle.') } },
          { id: 'r-cq-thm', front: q('Định lí góc đối của tứ giác nội tiếp phát biểu thế nào?', 'What is the opposite-angles theorem for cyclic quadrilaterals?'), back: q('Tứ giác lồi nội tiếp khi và chỉ khi tổng số đo hai góc đối nhau bằng 180°.', 'A convex quadrilateral is cyclic if and only if its opposite angles add up to 180°.'), figure: { svg: picMap, alt: q('Hai cặp góc đối của tứ giác nội tiếp.', 'The two pairs of opposite angles of a cyclic quadrilateral.') } },
          { id: 'r-cq-rect', front: q('Tâm và bán kính đường tròn ngoại tiếp hình chữ nhật (hoặc hình vuông)?', 'What are the centre and radius of the circumcircle of a rectangle or square?'), back: q('Tâm là giao hai đường chéo, bán kính R bằng một nửa độ dài đường chéo.', 'The centre is where the diagonals cross; the radius R is half a diagonal.'), figure: { svg: picRect, alt: q('Hình chữ nhật và hình vuông trong đường tròn.', 'A rectangle and a square in their circles.') } },
          { id: 'r-cq-trap', front: q('Vì sao hình bình hành nói chung không nội tiếp được?', 'Why is a general parallelogram not cyclic?'), back: q('Vì hai góc đối của hình bình hành bằng nhau; trừ khi bằng 90°, tổng chúng khác 180°.', 'Its opposite angles are equal, so unless they are 90° their sum is not 180°.'), figure: { svg: picW2, alt: q('Hình bình hành ABCD.', 'Parallelogram ABCD.') } },
          { id: 'r-cq-ext', front: q('Góc ngoài tại một đỉnh tứ giác nội tiếp liên hệ gì với góc trong đối diện?', 'How does an exterior angle of a cyclic quadrilateral relate to the opposite interior angle?'), back: q('Chúng bằng nhau, vì cả hai đều bù với góc trong tại đỉnh đang xét.', 'They are equal, since each of them and the interior angle at that vertex add up to 180°.'), figure: { svg: ext(true), alt: q('Góc ngoài CBE và góc trong đối diện ADC được đánh dấu.', 'Exterior angle CBE and the opposite interior angle ADC are marked.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
