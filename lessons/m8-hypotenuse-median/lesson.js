/* m8-hypotenuse-median - Đường trung tuyến ứng với cạnh huyền (Toán 8 KNTT tập 1, Chương III Bài 13, hai nhận xét).
 * Original text, numbers and figures; the textbook (SGK Toán 8 KNTT tập 1, tr. 64-66) was used only for scope and terminology.
 * Every triangle is worked out from coordinates, so lengths and angles are to scale; tests/m8-hypotenuse-median.test.js measures them again.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, arrow = S.arrow;
  var INK = '#0f172a', RED = '#b91c1c', BLUE = '#1d4ed8', TEAL = '#0f766e', ORANGE = '#c2410c', VIOLET = '#6d28d9', GREY = '#475569';

  function q(vi, en) { return { vi: vi, en: en }; }
  function o(vi, en, fvi, fen, ok) { var x = { text: q(vi, en), feedback: q(fvi, fen) }; if (ok) x.correct = true; return x; }
  function search(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }

  /* ---------- drawing: points are [x, y] ---------- */
  function r2(v) { return Math.round(v * 100) / 100; }
  function xy(p) { return r2(p[0]) + ',' + r2(p[1]); }
  function lab(x, y, vi, en, fill, size, anchor) { return S.t(r2(x), r2(y), vi, en, { size: size || 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size, anchor) { return lab(x, y, s, s, fill, size, anchor); }
  function mid(a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }
  /** Point at distance r from p, `deg` degrees counter-clockwise from the right. */
  function at(p, r, deg) { var a = deg * Math.PI / 180; return [p[0] + r * Math.cos(a), p[1] - r * Math.sin(a)]; }
  function dir(p, a) { return Math.atan2(p[1] - a[1], a[0] - p[0]) * 180 / Math.PI; }
  function seg(a, b, color, w, dash) { return '<path class="seg" d="M' + xy(a) + ' L' + xy(b) + '" fill="none" stroke="' + (color || BLUE) + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="7 6"' : '') + '/>'; }
  function area(list, fill) { return '<polygon class="area" points="' + list.map(xy).join(' ') + '" fill="' + fill + '" stroke="none"/>'; }
  /** Named points, so the test can read their coordinates: { A: [x, y], ... } */
  function dots(o1, color) { return Object.keys(o1).map(function (k) { return '<circle class="pt-' + k + '" cx="' + r2(o1[k][0]) + '" cy="' + r2(o1[k][1]) + '" r="4.5" fill="' + (color || INK) + '"/>'; }).join(''); }
  /** n small strokes across the middle of ab: equal segments carry the same n. */
  function tick(a, b, n, color) {
    var m = mid(a, b), L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], d = '';
    for (var i = 0; i < n; i++) { var c = [m[0] + u[0] * 6 * (i - (n - 1) / 2), m[1] + u[1] * 6 * (i - (n - 1) / 2)]; d += 'M' + xy([c[0] - u[1] * 8, c[1] + u[0] * 8]) + ' L' + xy([c[0] + u[1] * 8, c[1] - u[0] * 8]) + ' '; }
    return '<path class="tick" d="' + d.trim() + '" fill="none" stroke="' + (color || RED) + '" stroke-width="2.5"/>';
  }
  /** Square mark at p, between the directions of a and b. */
  function square(p, a, b) {
    var s = 15, u = dir(p, a), v = dir(p, b), one = at(p, s, u), two = at(p, s, v);
    return '<path class="right" d="M' + xy(one) + ' L' + xy([one[0] + two[0] - p[0], one[1] + two[1] - p[1]]) + ' L' + xy(two) + '" fill="none" stroke="' + RED + '" stroke-width="2.5"/>';
  }
  /** Angle mark at p from the direction of a to the direction of b (counter-clockwise, below 180 degrees). */
  function arc(p, a, b, r, color) {
    return '<path class="arc" d="M' + xy(at(p, r, dir(p, a))) + ' A' + r + ',' + r + ' 0 0 0 ' + xy(at(p, r, dir(p, b))) + '" fill="none" stroke="' + color + '" stroke-width="3"/>';
  }
  function box(x, y, w, stroke, h) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (h || 48) + '" rx="12" fill="#ffffff" stroke="' + stroke + '" stroke-width="2.5"/>'; }

  /* Hook: a 4 m ladder (50 px for 1 m) on a straight wall. The distance OM is the question. */
  var picHook = (function () {
    var O = [70, 240], F = [150, 240], T = [70, 240 - Math.sqrt(200 * 200 - 80 * 80)], M = mid(F, T);
    return card('<path d="M70,20 V240 H384" fill="none" stroke="' + GREY + '" stroke-width="5"/>' + seg(F, T, '#b45309', 7) + seg(O, M, TEAL, 3, true) + dots({ O: O, F: F, T: T }) + dots({ M: M }, RED) +
      same(48, 262, 'O') + same(140, 130, 'M', RED) + same(290, 90, 'OM = ?', TEAL, 26) + arrow(172, 214, 250, 214, ORANGE, 4) + lab(230, 268, 'chân thang trượt ra xa', 'the foot slides away', ORANGE), 304);
  })();

  /* The proof: right angle at A, legs 130 and 210, D on the ray AM with MD = MA. */
  var pA = [95, 176], pB = [95, 46], pC = [305, 176], pD = [305, 46], pM = mid(pB, pC);
  function names(d) { return same(75, 194, 'A') + same(75, 50, 'B') + same(325, 194, 'C') + (d ? same(325, 50, 'D', TEAL) : ''); }
  var base = seg(pA, pB) + seg(pA, pC) + seg(pB, pC) + square(pA, pC, pB);
  var picExtend = card(area([pA, pB, pC], '#dbeafe') + base + seg(pA, pD, TEAL, 3, true) + tick(pB, pM, 1) + tick(pM, pC, 1) + tick(pA, pM, 2, TEAL) + tick(pM, pD, 2, TEAL) + dots({ A: pA, B: pB, C: pC, M: pM }) + dots({ D: pD }, TEAL) + names(true) + same(200, 86, 'M'), 216);
  var picRect = card(area([pA, pB, pD, pC], '#ccfbf1') + base + seg(pB, pD, TEAL) + seg(pD, pC, TEAL) + seg(pA, pD, TEAL) + tick(pB, pM, 1) + tick(pM, pC, 1) + tick(pA, pM, 2, TEAL) + tick(pM, pD, 2, TEAL) + dots({ A: pA, B: pB, C: pC, D: pD, M: pM }) + names(true) + same(200, 86, 'M'), 216);
  var half = area([pA, pB, pC], '#dbeafe') + base + seg(pA, pM, TEAL, 5);
  var picHalf = card(half + seg(pM, pD, TEAL, 2.5, true) + seg(pB, pD, TEAL, 2.5, true) + seg(pD, pC, TEAL, 2.5, true) + dots({ A: pA, B: pB, C: pC, D: pD, M: pM }) + names(true) + same(200, 86, 'M') + same(200, 232, 'AM = AD : 2 = BC : 2', TEAL, 25), 254);
  var picKey = card(half + dots({ A: pA, B: pB, C: pC, M: pM }) + names(false) + same(212, 92, 'M') + same(200, 232, 'AM = BC : 2', TEAL, 25), 254);
  var picThree = card(area([pA, pB, pM], '#dbeafe') + area([pA, pM, pC], '#ffedd5') + base + seg(pA, pM, TEAL, 4) + tick(pB, pM, 1) + tick(pM, pC, 1) + tick(pA, pM, 1) + dots({ A: pA, B: pB, C: pC, M: pM }) + names(false) + same(212, 92, 'M') + same(200, 232, 'MA = MB = MC', TEAL, 25), 254);

  /* Check 1: three medians of a right triangle, no result marked. */
  var picMedians = (function () {
    var E = [70, 196], D = [70, 46], F = [330, 196], K = mid(D, F), H = mid(E, F), I = mid(D, E);
    return card(seg(E, D) + seg(E, F) + seg(D, F) + square(E, F, D) + [[E, K], [D, H], [F, I]].map(function (s) { return seg(s[0], s[1], VIOLET, 3); }).join('') +
      tick(D, K, 1) + tick(K, F, 1) + tick(E, H, 2) + tick(H, F, 2) + tick(D, I, 3) + tick(I, E, 3) + dots({ D: D, E: E, F: F, H: H, I: I, K: K }) +
      same(50, 214, 'E') + same(50, 50, 'D') + same(350, 204, 'F') + same(216, 106, 'K') + same(200, 228, 'H') + same(48, 130, 'I'), 246);
  })();

  /* The converse: only MA = MB = MC is given. Angle at B is 35 degrees. */
  var kM = [200, 196], kB = [60, 196], kC = [340, 196], kA = at(kM, 140, 70);
  var kTri = area([kA, kB, kM], '#dbeafe') + area([kA, kM, kC], '#ffedd5') + seg(kA, kB) + seg(kA, kC) + seg(kB, kC) + seg(kA, kM, TEAL, 4) + tick(kM, kB, 1) + tick(kM, kC, 1) + tick(kM, kA, 1);
  var kAngles = arc(kB, kC, kA, 40, BLUE) + arc(kA, kB, kM, 40, BLUE) + arc(kC, kA, kB, 32, ORANGE) + arc(kA, kM, kC, 32, ORANGE);
  var kDots = dots({ A: kA, B: kB, C: kC, M: kM }) + same(kA[0], kA[1] - 14, 'A') + same(40, 214, 'B') + same(360, 214, 'C') + same(200, 226, 'M');
  var picIso = card(kTri + kAngles + kDots, 244);
  var picSum = card(kTri + kAngles + square(kA, kB, kC) + kDots + [[106, '∠B', BLUE], [149, '+', INK], [192, '∠C', ORANGE], [235, '=', INK], [288, '90°', RED]].map(function (t) { return same(t[0], 268, t[1], t[2], 26); }).join(''), 288);
  var picTwoWay = card(box(90, 22, 220, RED, 52) + same(200, 56, '∠A = 90°', RED, 26) + box(90, 166, 220, TEAL, 52) + same(200, 200, 'AM = BC : 2', TEAL, 26) +
    arrow(180, 82, 180, 156, GREY, 5) + arrow(220, 158, 220, 84, GREY, 5) + lab(86, 116, 'chiều thuận', 'forward', INK, 22) + lab(304, 116, 'chiều đảo', 'converse', INK, 22), 240);

  /* Practice 1: sides 7, 11, 12 (24 px for 1 cm). The angle at A is acute. */
  var picTrap = (function () {
    var B = [56, 196], C = [344, 196], A = [B[0] + 24 * 3, 196 - 24 * Math.sqrt(40)], M = mid(B, C);
    return card(seg(A, B) + seg(A, C) + seg(B, C) + seg(A, M, TEAL, 4) + tick(B, M, 1) + tick(M, C, 1) + dots({ A: A, B: B, C: C, M: M }) +
      same(A[0], A[1] - 14, 'A') + same(36, 214, 'B') + same(364, 214, 'C') + same(200, 226, 'M') + same(70, 112, '7 cm', INK, 23, 'end') + same(262, 104, '11 cm', INK, 23, 'start') + arrow(156, 246, 58, 246, GREY, 2.5) + arrow(244, 246, 342, 246, GREY, 2.5) + same(200, 254, '12 cm', INK, 22), 272);
  })();

  /** Right triangle with a horizontal hypotenuse 2R, angle c at C; the median AM is drawn. */
  function lying(R, c, x0, y0) { var M = [x0 + R, y0]; return { B: [x0, y0], C: [x0 + 2 * R, y0], M: M, A: at(M, R, 180 - 2 * c) }; }
  function lyingBase(t) { return seg(t.A, t.B) + seg(t.A, t.C) + seg(t.B, t.C) + square(t.A, t.B, t.C) + tick(t.B, t.M, 1) + tick(t.M, t.C, 1) + seg(t.A, t.M, TEAL, 4); }
  function lyingNames(t, extra) { return dots(Object.assign({ A: t.A, B: t.B, C: t.C, M: t.M }, extra || {})) + same(t.A[0], t.A[1] - 14, 'A') + same(t.B[0] - 20, t.B[1] + 18, 'B') + same(t.C[0] + 20, t.C[1] + 18, 'C') + same(t.M[0], t.M[1] + 30, 'M'); }

  /* Practice 3: altitude and median, C = 25 degrees. */
  var picConnect = (function () {
    var t = lying(150, 25, 50, 190), H = [t.A[0], 190];
    return card(lyingBase(t) + seg(t.A, H, VIOLET, 4) + square(H, t.C, t.A) + arc(t.A, H, t.M, 34, RED) + arc(t.C, t.A, t.B, 46, BLUE) + lyingNames(t, { H: H }) + same(H[0], 220, 'H') + same(344, 154, '25°', BLUE) + same(132, 150, '?', RED, 24), 240);
  })();
  /* Practice 4: C = 30 degrees. */
  var picThirty = (function () {
    var t = lying(145, 30, 55, 196);
    return card(lyingBase(t) + arc(t.C, t.A, t.B, 46, BLUE) + lyingNames(t) + same(342, 158, '30°', BLUE), 244);
  })();
  /* Practice 5: the angle at B grows; no numbers on the picture. */
  var picGrow = (function () {
    var t = lying(145, 55, 55, 190);
    return card(lyingBase(t) + arc(t.B, t.C, t.A, 40, BLUE) + arc(t.M, t.C, t.A, 34, RED) + lyingNames(t) + same(252, 162, '?', RED, 26), 238);
  })();

  /* Apply 1: a yard 18 m, 24 m, 30 m (10 px for 1 m). The right angle is not marked: finding it is part of the question. */
  var picYard = (function () {
    var P = [50, 196], Q = [350, 196], R = [50 + 108, 196 - 144];
    return card(area([P, Q, R], '#dcfce7') + seg(P, Q, '#15803d', 4) + seg(Q, R, '#15803d', 4) + seg(R, P, '#15803d', 4) + dots({ P: P, Q: Q, R: R }) + same(84, 116, '18 m', INK, 23, 'end') + same(272, 112, '24 m', INK, 23, 'start') + same(200, 228, '30 m'), 246);
  })();
  /* Apply 2: a wooden board, AB = 96 cm, CM = 50 cm (3 px for 1 cm). */
  var picBoard = (function () {
    var A = [56, 206], B = [344, 206], M = mid(A, B), C = at(M, 150, 105);
    return card(area([A, B, C], '#fde68a') + seg(A, B, '#92400e', 4) + seg(B, C, '#92400e', 4) + seg(C, A, '#92400e', 4) + seg(C, M, TEAL, 3, true) + tick(A, M, 1) + tick(M, B, 1) + dots({ A: A, B: B, C: C, M: M }) +
      same(C[0], C[1] - 14, 'C') + same(35, 224, 'A') + same(365, 224, 'B') + same(200, 236, 'M') + same(204, 182, '50 cm', TEAL, 23, 'start') + arrow(156, 256, 58, 256, GREY, 2.5) + arrow(244, 256, 342, 256, GREY, 2.5) + same(200, 264, '96 cm', INK, 22), 284);
  })();
  /* Apply 3: a straight bridge over a lake, lamp post M in the middle, An at A on the bank. The angle at A is not given. */
  var picBridge = (function () {
    var B = [60, 80], C = [340, 80], M = mid(B, C), A = [246, 226];
    return card('<ellipse cx="200" cy="90" rx="128" ry="32" fill="#bae6fd" stroke="#38bdf8" stroke-width="2"/>' + seg(B, C, '#57534e', 8) + seg(A, B, GREY, 2.5, true) + seg(A, C, GREY, 2.5, true) + seg(A, M, TEAL, 4) + dots({ A: A, B: B, C: C, M: M }) +
      same(40, 88, 'B') + same(360, 88, 'C') + same(200, 50, 'M') + same(270, 240, 'A') + same(231, 142, '35 m', TEAL, 23, 'start'), 258);
  })();

  /* Summary map: the triangle on top, then the two-way link. */
  var picMap = (function () {
    var A = [110, 124], B = [110, 34], C = [290, 124], M = mid(B, C);
    return card(area([A, B, M], '#dbeafe') + area([A, M, C], '#ffedd5') + seg(A, B) + seg(A, C) + seg(B, C) + seg(A, M, TEAL, 4) + square(A, C, B) + tick(M, B, 1) + tick(M, C, 1) + tick(M, A, 1) + dots({ A: A, B: B, C: C, M: M }) +
      same(90, 142, 'A') + same(90, 38, 'B') + same(310, 142, 'C') + same(214, 66, 'M') +
      box(12, 172, 130, RED, 52) + same(77, 206, '∠A = 90°', RED, 22) + box(206, 172, 182, TEAL, 52) + same(297, 206, 'MA = MB = MC', TEAL, 22) + arrow(150, 188, 198, 188, GREY, 4) + arrow(198, 210, 150, 210, GREY, 4) +
      lab(200, 254, '→ thuận: từ góc ra độ dài', '→ forward: angle to length', INK, 23) + lab(200, 308, '← đảo: từ độ dài ra góc', '← converse: length to angle', INK, 23), 344);
  })();

  KL.registerLesson({
    id: 'm8-hypotenuse-median',
    version: 1,
    minutes: 30,
    summary: q('Điểm giữa cạnh huyền có gì đặc biệt với cả ba đỉnh? Từ đó con tính được độ dài và nhận ra góc vuông.',
      'What is special about the middle of the hypotenuse? It helps you find lengths and spot right angles.'),
    terms: [
      { vi: 'cạnh huyền', en: 'hypotenuse', note: q('cạnh đối diện góc vuông, dài nhất trong tam giác vuông', 'the side opposite the right angle, the longest in a right triangle') },
      { vi: 'đường trung tuyến', en: 'median', note: q('đoạn thẳng nối một đỉnh với trung điểm của cạnh đối diện', 'the segment from a vertex to the midpoint of the opposite side') },
      { vi: 'trung tuyến ứng với cạnh huyền', en: 'median to the hypotenuse', note: q('trung tuyến kẻ từ đỉnh góc vuông', 'the median drawn from the vertex of the right angle') },
      { vi: 'cách đều', en: 'equidistant', note: q('ở cùng một khoảng cách tới các điểm đang xét', 'at the same distance from the points in question') },
      { vi: 'chiều đảo', en: 'converse', note: q('đổi chỗ điều đã cho và điều suy ra', 'what you get by swapping what is given and what follows') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tech12h - Kênh học tập tốt nhất', verified: '2026-12-26', title: { vi: 'Bài giảng hình chữ nhật, Bài 13 Toán 8', en: 'Lesson on rectangles, Lesson 13 (in Vietnamese)' }, url: 'https://www.youtube.com/watch?v=QZ-KkZLTibU' },
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Đường trung tuyến ứng với cạnh huyền, Toán 8', 'The median to the hypotenuse, Grade 8 (in Vietnamese)'), url: search('đường trung tuyến ứng với cạnh huyền toán 8') },
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Hình chữ nhật và tam giác vuông, Toán 8 Kết nối tri thức', 'Rectangles and right triangles, Grade 8 (in Vietnamese)'), url: search('hình chữ nhật toán 8 kết nối tri thức bài 13 trung tuyến tam giác vuông') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Chứng minh trung tuyến bằng nửa cạnh huyền (tiếng Anh)', 'Proof: the median to the hypotenuse is half of it'), url: search('median to the hypotenuse is half the hypotenuse proof') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Điểm giữa của chiếc thang trượt vạch đường gì? (tiếng Anh)', 'The path of the midpoint of a sliding ladder'), url: search('sliding ladder midpoint path geometry') }
    ],
    steps: {
      hook: {
        scenario: q('Trên màn hình mô phỏng có một chiếc thang 4 m tựa vào tường thẳng đứng. Chấm đỏ M ở chính giữa thang, O là góc tường. Người ta cho chân thang trượt ra xa dần.',
          'A computer picture shows a 4 m ladder leaning on an upright wall. The red dot M is exactly in the middle of the ladder and O is the corner. The foot of the ladder slides farther and farther out.'),
        figure: { svg: picHook, alt: q('Thang tựa tường, chấm đỏ M giữa thang, đoạn nét đứt nối góc tường O với M có ghi OM = ?, mũi tên chỉ chân thang trượt ra xa.', 'A ladder on a wall, red dot M in the middle, a dashed line from corner O to M marked OM = ?, and an arrow showing the foot sliding away.') },
        prompt: q('Trong lúc chân thang trượt ra xa, khoảng cách OM thay đổi thế nào?', 'While the foot slides away, how does the distance OM change?'),
        options: [{ text: q('Ngắn dần, vì thang hạ thấp', 'It shrinks, as the ladder gets lower') }, { text: q('Dài dần, vì chân thang ra xa', 'It grows, as the foot moves away') }, { text: q('Không đổi chút nào', 'It does not change at all') }],
        answer: 2,
        reveal: q('OM không đổi, lúc nào cũng bằng 2 m. Tường và sàn vuông góc nên O, chân thang và đầu thang luôn tạo thành một tam giác vuông, còn OM là trung tuyến ứng với cạnh huyền.',
          'OM does not change: it is always 2 m. The wall and floor are perpendicular, so O and the two ends of the ladder always make a right triangle, and OM is the median to its hypotenuse.')
      },

      explore: {
        intro: q('Hình vẽ đúng tỉ lệ. Con **đoán trước**, rồi kéo chân thang để kiểm tra. Đây là mô phỏng, con đừng thử với thang thật.',
          'The picture is to scale. **Guess first**, then slide the foot to check. This is a simulation: do not try it with a real ladder.'),
        widget: 'm8-hypotenuse-median/sliding-ladder',
        tasks: [
          { id: 'trace', auto: true, text: q('Trò Đoán vết: đoán đúng dạng của vết chấm mà M để lại.', 'Guess the trail: guess the right shape of the dots that M leaves.') },
          { id: 'dist', auto: true, text: q('Trò Đo OM: đo ba vị trí cách xa nhau, rồi chọn đúng OM bằng mấy phần của thang.', 'Measure OM: measure in three places far apart, then choose what part of the ladder OM is.') },
          { id: 'tilt', auto: true, text: q('Trò Tường nghiêng: tìm hai vị trí có OM chênh nhau từ 0,2 m trở lên.', 'Leaning wall: find two places where OM differs by 0.2 m or more.') }
        ]
      },

      why: {
        blocks: [
          { type: 'chain', title: q('Vì sao trung tuyến ấy bằng nửa cạnh huyền?', 'Why is that median half the hypotenuse?'), items: [
            { svg: picExtend, alt: q('Tam giác ABC vuông tại A, M là trung điểm BC. Kéo dài AM thêm đoạn MD bằng MA.', 'Triangle ABC with a right angle at A, M the midpoint of BC. AM is extended by MD equal to MA.'),
              text: q('Tam giác ABC vuông tại A, M là trung điểm BC. Con kéo dài AM thêm một đoạn MD = MA.', 'Triangle ABC has a right angle at A and M is the midpoint of BC. Extend AM by MD = MA.') },
            { svg: picRect, alt: q('Tứ giác ABDC có hai đường chéo AD và BC cắt nhau tại trung điểm M, góc A vuông.', 'Quadrilateral ABDC: diagonals AD and BC cross at their midpoint M, and angle A is right.'),
              text: q('Hai đường chéo cắt nhau tại trung điểm mỗi đường, lại có góc A vuông. Vậy ABDC là hình chữ nhật.', 'The diagonals cut each other in half and angle A is right. So ABDC is a rectangle.') },
            { svg: picHalf, alt: q('Đoạn AM tô đậm, dưới ghi AM = AD : 2 = BC : 2.', 'AM in bold, with AM = AD : 2 = BC : 2 below.'),
              text: q('Hình chữ nhật có AD = BC. AM là nửa AD, nên **AM bằng nửa cạnh huyền BC**.', 'A rectangle has AD = BC. AM is half of AD, so **AM is half the hypotenuse BC**.') },
            { svg: picThree, alt: q('Ba đoạn MA, MB, MC cùng một dấu gạch; hai tam giác MAB và MAC tô hai màu.', 'MA, MB and MC carry the same mark; triangles MAB and MAC have two colours.'),
              text: q('Vậy M cách đều ba đỉnh, và tam giác vuông được chia thành hai tam giác cân tại M.', 'So M is equidistant from the three vertices, and the right triangle splits into two triangles isosceles at M.') }
          ] },
          { type: 'check', question: { id: 'm8hm-c1', type: 'mcq', kind: 'explain',
            figure: { svg: picMedians, alt: q('Tam giác DEF vuông tại E. K là trung điểm DF, H là trung điểm EF, I là trung điểm DE. Ba đoạn EK, DH, FI.', 'Triangle DEF with a right angle at E. K, H and I are the midpoints of DF, EF and DE. Segments EK, DH and FI are drawn.') },
            prompt: q('Tam giác DEF vuông tại E, có ba trung tuyến như hình. Trung tuyến nào bằng nửa cạnh mà nó đi tới?', 'Triangle DEF has a right angle at E and three medians as shown. Which median is half the side it goes to?'),
            options: [
              o('Chỉ có EK', 'Only EK', 'Đúng. EK đi từ đỉnh góc vuông tới trung điểm cạnh huyền DF.', 'Right. EK goes from the right-angled vertex to the midpoint of the hypotenuse DF.', true),
              o('Chỉ có DH', 'Only DH', 'DH đi tới EF, một cạnh góc vuông. Con tìm xem cạnh nào đối diện góc vuông.', 'DH goes to EF, which is a leg. Look for the side opposite the right angle.'),
              o('Chỉ có FI', 'Only FI', 'FI dài hơn cả cạnh góc vuông EF, còn nửa DE thì ngắn. Con xem lại FI đi tới cạnh nào.', 'FI is even longer than the leg EF, while half of DE is short. Check which side FI goes to.'),
              o('Cả ba đoạn', 'All three', 'Con so thử DH với nửa EF trên hình. Hình chữ nhật trong chứng minh dựng quanh cạnh nào?', 'Compare DH with half of EF in the picture. Around which side was the rectangle in the proof built?')
            ],
            explain: q('Chỉ trung tuyến ứng với cạnh huyền mới bằng nửa cạnh. DH là cạnh huyền của tam giác DEH, nên dài hơn EH, tức là dài hơn nửa EF. Với FI cũng vậy.', 'Only the median to the hypotenuse is half its side. DH is the hypotenuse of triangle DEH, so it is longer than EH, which is half of EF. The same goes for FI.') } },
          { type: 'chain', title: q('Đi ngược lại thì sao?', 'What about the other way round?'), items: [
            { svg: picIso, alt: q('Tam giác ABC có MA = MB = MC. Góc B và góc BAM cùng màu xanh, góc C và góc CAM cùng màu cam.', 'Triangle ABC with MA = MB = MC. Angles B and BAM are blue, angles C and CAM are orange.'),
              text: q('Lần này chỉ cho MA = MB = MC. Hai tam giác cân có hai góc xanh bằng nhau, hai góc cam bằng nhau.', 'Now only MA = MB = MC is given. In the two isosceles triangles the blue angles are equal, and so are the orange ones.') },
            { svg: picSum, alt: q('Góc xanh B cộng góc cam C bằng 90°, góc A có dấu góc vuông.', 'Blue angle B plus orange angle C is 90°, and angle A has a right-angle mark.'),
              text: q('Hai góc xanh và hai góc cam cộng lại là 180°. Vậy một xanh cộng một cam là 90°, chính là góc A.', 'Two blue and two orange angles make 180°. So one blue plus one orange is 90°, which is angle A.') },
            { svg: picTwoWay, alt: q('Mũi tên xuống: từ góc A bằng 90° suy ra AM = BC : 2, chiều thuận. Mũi tên lên: chiều đảo.', 'Arrow down: angle A = 90° gives AM = BC : 2, the forward direction. Arrow up: the converse.'),
              text: q('Biết góc vuông thì suy ra độ dài: chiều thuận. Biết độ dài thì suy ra góc vuông: chiều đảo.', 'From the right angle you get a length: forward. From the length you get a right angle: converse.') }
          ] },
          { type: 'check', question: { id: 'm8hm-c2', type: 'mcq', kind: 'explain',
            prompt: q('Tam giác GHK có N là trung điểm của HK, GN = 4,5 cm, HK = 9 cm. Lập luận nào chứng tỏ được góc G vuông?', 'In triangle GHK, N is the midpoint of HK, GN = 4.5 cm and HK = 9 cm. Which argument proves that angle G is right?'),
            options: [
              o('Góc G vuông nên GN = HK : 2', 'Angle G is right, so GN = HK : 2', 'Lập luận này lấy góc G vuông làm điều đã biết, mà đó là điều phải chứng tỏ. Con bắt đầu từ các số đo đề cho.', 'This takes the right angle as known, but that is what must be proved. Start from the given measurements.'),
              o('GN là trung tuyến nên góc G vuông', 'GN is a median, so angle G is right', 'Tam giác nào cũng có trung tuyến. Con dùng thêm các số đo đề cho.', 'Every triangle has medians. Use the given measurements as well.'),
              o('GN = HK : 2 nên góc G vuông', 'GN = HK : 2, so angle G is right', 'Đúng. Đi từ độ dài đã đo tới góc vuông, đó là chiều đảo.', 'Right. It goes from measured lengths to the right angle: the converse.', true),
              o('HK dài nhất nên góc G vuông', 'HK is longest, so angle G is right', 'Tam giác nào cũng có một cạnh dài nhất. Con cần một dấu hiệu riêng của góc vuông.', 'Every triangle has a longest side. You need a sign that belongs to right angles.')
            ],
            explain: q('Đề cho độ dài và cần góc vuông, nên phải đi theo chiều đảo: 4,5 = 9 : 2, tức GN = NH = NK, vậy góc G vuông. Chiều thuận chỉ dùng được khi đã biết góc vuông.', 'Lengths are given and a right angle is needed, so use the converse: 4.5 = 9 : 2, so GN = NH = NK and angle G is right. The forward direction needs the right angle first.') } },
          { type: 'callout', kind: 'myth', text: q('Có bạn nghĩ “đường cao kẻ từ góc vuông cũng bằng nửa cạnh huyền”. Nhầm ở chỗ coi chân đường cao là trung điểm. Hai điểm ấy chỉ trùng nhau khi tam giác vuông cân, còn lại đường cao ngắn hơn trung tuyến.',
            'Some students think “the altitude from the right angle is also half the hypotenuse”. The mistake is taking the foot of the altitude for the midpoint. They coincide only in an isosceles right triangle; otherwise the altitude is shorter than the median.') },
          { type: 'callout', kind: 'real', text: q('Thang trượt ở đây chỉ là mô phỏng. Ngoài đời, thang phải kê chắc và có người lớn giữ. Con không tự trèo, không đẩy cho thang trượt.', 'The sliding ladder is only a simulation. In real life a ladder must stand firmly with an adult holding it. Do not climb or push one yourself.') }
        ]
      },

      summary: {
        figure: { svg: picMap, alt: q('Tam giác ABC vuông tại A, M là trung điểm BC, ba đoạn MA, MB, MC bằng nhau. Mũi tên thuận đi từ góc A = 90° tới MA = MB = MC, mũi tên đảo đi ngược lại.', 'Triangle ABC with a right angle at A, M the midpoint of BC and MA, MB, MC equal. The forward arrow goes from angle A = 90° to MA = MB = MC; the converse arrow goes back.'),
          caption: q('Con xem đề cho góc hay cho độ dài, rồi chọn chiều mũi tên.', 'See whether you are given an angle or a length, then choose the arrow.') },
        keyPoints: [
          { svg: picKey, alt: q('AM bằng nửa BC', 'AM is half of BC'), text: q('Trong tam giác vuông, trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền.', 'In a right triangle, the median to the hypotenuse is half the hypotenuse.') },
          { svg: picThree, alt: q('MA = MB = MC', 'MA = MB = MC'), text: q('Trung điểm của cạnh huyền cách đều ba đỉnh.', 'The midpoint of the hypotenuse is equidistant from the three vertices.') },
          { svg: picSum, alt: q('Tam giác vuông tại A gồm hai tam giác cân chung cạnh MA', 'A right triangle made of two isosceles triangles sharing MA'), text: q('Trung tuyến ấy chia tam giác vuông thành hai tam giác cân.', 'That median splits the right triangle into two isosceles triangles.') },
          { svg: picTwoWay, alt: q('Chiều thuận và chiều đảo', 'Forward and converse'), text: q('Chiều đảo: trung tuyến bằng nửa cạnh tương ứng thì tam giác vuông.', 'Converse: a median equal to half its side means a right triangle.') }
        ],
        links: [
          { lesson: 'm8-rect-rhombus-square', note: q('Hai đường chéo hình chữ nhật bằng nhau và cắt nhau tại trung điểm. Cắt đôi hình chữ nhật ra là có định lí này.', 'The diagonals of a rectangle are equal and cut each other in half. Cut the rectangle in two and you get this theorem.') },
          { lesson: 'm7-isosceles', note: q('Hai góc ở đáy của tam giác cân bằng nhau, nhờ đó con chứng minh được chiều đảo.', 'The base angles of an isosceles triangle are equal, which is how the converse is proved.') },
          { lesson: 'm7-triangle-medians-bisectors', note: q('Con đã biết đường trung tuyến. Bài này xem riêng trung tuyến kẻ từ đỉnh góc vuông.', 'You already know medians. This lesson looks at the one from the right-angled vertex.') }
        ]
      },

      practice: {
        questions: [
          { id: 'm8hm-p1', type: 'mcq', kind: 'find-error',
            figure: { svg: picTrap, alt: q('Tam giác ABC có AB = 7 cm, AC = 11 cm, BC = 12 cm, M là trung điểm BC.', 'Triangle ABC with AB = 7 cm, AC = 11 cm, BC = 12 cm and M the midpoint of BC.') },
            prompt: q('Nam viết: “BC dài nhất nên BC là cạnh huyền. M là trung điểm BC, vậy AM = 12 : 2 = 6 cm.” Nam sai ở đâu?', 'Nam writes: “BC is the longest side, so it is the hypotenuse. M is the midpoint of BC, so AM = 12 : 2 = 6 cm.” What is wrong?'),
            options: [
              o('BC không phải cạnh dài nhất', 'BC is not the longest side', 'Con so lại ba số đo trên hình. Chỗ này Nam nói đúng.', 'Compare the three measurements. Nam is right about this.'),
              o('Góc A không phải góc vuông', 'Angle A is not a right angle', 'Đúng. Nam chưa kiểm tra mà đã gọi BC là cạnh huyền.', 'Right. Nam called BC the hypotenuse without checking.', true),
              o('AM không phải là trung tuyến', 'AM is not a median of triangle ABC', 'M là trung điểm BC nên AM đúng là trung tuyến. Con thử kiểm tra câu đầu tiên của Nam bằng định lí Pythagore.', 'M is the midpoint of BC, so AM is a median. Test Nam’s first sentence with Pythagoras.'),
              o('Đáng lẽ phải lấy nửa cạnh AC', 'He should take half of AC instead', 'M nằm trên BC, không nằm trên AC. Con xem lại điều kiện để dùng được phép chia đôi này.', 'M lies on BC, not on AC. Check the condition for using this halving.')
            ],
            explain: q('7² + 11² = 170, còn 12² = 144. Hai số khác nhau nên tam giác không vuông, không có cạnh huyền. Đo trên hình, AM dài 7 cm chứ không phải 6 cm.', '7² + 11² = 170 but 12² = 144. They differ, so the triangle is not right-angled and has no hypotenuse. Measured on the figure, AM is 7 cm, not 6 cm.') },
          { id: 'm8hm-p2', type: 'numeric', kind: 'compute',
            prompt: q('Tam giác ABC vuông tại A, trung tuyến AM = 12,5 cm, AB = 7 cm. Cạnh AC dài bao nhiêu xăng-ti-mét?', 'Triangle ABC has a right angle at A, median AM = 12.5 cm and AB = 7 cm. How many centimetres long is AC?'),
            answer: 24, tolerance: 0.005, unit: q('cm', 'cm'),
            hint: q('Từ AM, con tìm một cạnh của tam giác ABC trước.', 'Use AM to find one side of triangle ABC first.'),
            wrongFeedback: q('AM không phải là cạnh của tam giác ABC. Con tìm cạnh huyền, rồi dùng định lí Pythagore.', 'AM is not a side of triangle ABC. Find the hypotenuse, then use Pythagoras.'),
            commonErrors: [
              { value: 25, feedback: q('Đây là cạnh huyền BC. Đề hỏi cạnh góc vuông AC, con còn một bước nữa.', 'This is the hypotenuse BC. The question asks for the leg AC, so there is one more step.') },
              { value: 18, feedback: q('Con lấy cạnh huyền trừ cạnh góc vuông. Định lí Pythagore dùng bình phương các cạnh.', 'You took the leg away from the hypotenuse. Pythagoras uses the squares of the sides.') },
              { value: 5.5, feedback: q('Con lấy AM trừ AB. Hãy tìm cạnh huyền trước, rồi dùng định lí Pythagore.', 'You took AB away from AM. Find the hypotenuse first, then use Pythagoras.') },
              { value: 10.36, feedback: q('Con đã coi AM là cạnh huyền. AM chỉ là trung tuyến ứng với cạnh huyền.', 'You used AM as the hypotenuse. AM is only the median to it.') }
            ],
            explain: q('AM ứng với cạnh huyền nên BC = 2 · 12,5 = 25 cm. Khi đó AC² = 25² − 7² = 625 − 49 = 576 = 24², vậy AC = 24 cm.', 'AM goes to the hypotenuse, so BC = 2 · 12.5 = 25 cm. Then AC² = 25² − 7² = 625 − 49 = 576 = 24², so AC = 24 cm.') },
          { id: 'm8hm-p3', type: 'mcq', kind: 'connect',
            figure: { svg: picConnect, alt: q('Tam giác ABC vuông tại A, góc C = 25°, đường cao AH, trung tuyến AM; góc HAM có dấu hỏi.', 'Triangle ABC with a right angle at A, angle C = 25°, altitude AH and median AM; angle HAM has a question mark.') },
            prompt: q('Nối với tam giác cân ở lớp 7: tam giác ABC vuông tại A, góc C = 25°, đường cao AH, trung tuyến AM. Góc HAM bằng bao nhiêu độ?', 'Connecting to Grade 7 isosceles triangles: ABC has a right angle at A, angle C = 25°, altitude AH and median AM. How many degrees is angle HAM?'),
            options: [
              o('40°', '40°', 'Đúng. Con đã tính riêng góc của đường cao và góc của trung tuyến.', 'Right. You worked out the altitude’s angle and the median’s angle separately.', true),
              o('25°', '25°', 'Góc này bằng góc C, đó là góc MAC hoặc góc BAH. Con tìm phần nằm giữa hai đoạn AH và AM.', 'This equals angle C: it is angle MAC or angle BAH. Find the part between AH and AM.'),
              o('65°', '65°', 'Đó là cả góc BAM. Con còn phải bớt góc nằm giữa AB và AH.', 'That is the whole angle BAM. Take away the angle between AB and AH.'),
              o('45°', '45°', '45° là khi AM chia đôi góc A. Trung tuyến chia đôi cạnh BC, chưa chắc chia đôi góc.', '45° would mean AM halves angle A. A median halves the side BC, not necessarily the angle.')
            ],
            explain: q('MA = MC nên tam giác MAC cân, góc MAC = 25°. Tam giác ABH vuông có góc B = 65° nên góc BAH = 25°. Vậy góc HAM = 90° − 25° − 25° = 40°.', 'MA = MC, so triangle MAC is isosceles and angle MAC = 25°. In right triangle ABH, angle B = 65°, so angle BAH = 25°. Hence angle HAM = 90° − 25° − 25° = 40°.') },
          { id: 'm8hm-p4', type: 'numeric', kind: 'compute',
            figure: { svg: picThirty, alt: q('Tam giác ABC vuông tại A, góc C = 30°, M là trung điểm BC, trung tuyến AM.', 'Triangle ABC with a right angle at A, angle C = 30°, M the midpoint of BC and median AM.') },
            prompt: q('Tam giác ABC vuông tại A, góc C = 30°, trung tuyến AM = 9 cm. Chu vi tam giác ABM bằng bao nhiêu xăng-ti-mét?', 'Triangle ABC has a right angle at A, angle C = 30° and median AM = 9 cm. What is the perimeter of triangle ABM in centimetres?'),
            answer: 27, tolerance: 0.005, unit: q('cm', 'cm'),
            hint: q('Con tính góc B, rồi xem tam giác ABM là tam giác gì.', 'Find angle B, then decide what kind of triangle ABM is.'),
            wrongFeedback: q('Con so MA với MB trước, rồi dùng góc B để tìm nốt cạnh AB.', 'Compare MA with MB first, then use angle B to find side AB.'),
            commonErrors: [
              { value: 18, feedback: q('Đây là độ dài BC, hoặc con mới cộng hai cạnh. Chu vi tam giác ABM gồm ba cạnh.', 'This is the length of BC, or only two sides added. The perimeter of ABM has three sides.') },
              { value: 36, feedback: q('Con lấy một cạnh dài gấp đôi AM. Trong tam giác ABM, cạnh nào nằm trên BC và bằng mấy phần của BC?', 'You used a side twice as long as AM. In triangle ABM, which side lies on BC, and what part of BC is it?') }
            ],
            explain: q('MB = MA = 9 cm và góc B = 60°, nên tam giác ABM đều, chu vi 3 · 9 = 27 cm. Để ý AB = 9 cm, đúng bằng nửa BC: trong tam giác vuông có góc 30°, cạnh đối diện góc ấy bằng nửa cạnh huyền.', 'MB = MA = 9 cm and angle B = 60°, so ABM is equilateral with perimeter 3 · 9 = 27 cm. Notice AB = 9 cm is half of BC: in a right triangle with a 30° angle, the side opposite it is half the hypotenuse.') },
          { id: 'm8hm-p5', type: 'mcq', kind: 'what-if',
            figure: { svg: picGrow, alt: q('Tam giác ABC vuông tại A, trung tuyến AM. Góc B tô xanh, góc AMC tô đỏ có dấu hỏi.', 'Triangle ABC with a right angle at A and median AM. Angle B is blue, angle AMC is red with a question mark.') },
            prompt: q('Tam giác ABC vuông tại A, trung tuyến AM. Nếu góc B tăng thêm 12° mà góc A vẫn vuông thì góc AMC thay đổi thế nào?', 'Triangle ABC has a right angle at A and median AM. If angle B grows by 12° while angle A stays right, how does angle AMC change?'),
            options: [
              o('Không đổi', 'No change', 'Độ dài AM có thể giữ nguyên, nhưng góc thì khác. Con thử góc B = 40° rồi góc B = 52°.', 'The length AM may stay the same, but the angle does not. Try angle B = 40°, then angle B = 52°.'),
              o('Tăng 12°', 'Up by 12°', 'Trong tam giác cân MAB, khi góc B tăng thì còn một góc nữa cũng tăng theo.', 'In the isosceles triangle MAB, when angle B grows another angle grows with it.'),
              o('Tăng 6°', 'Up by 6°', 'Con đã chia đôi như chia cạnh huyền. Góc AMC là góc ngoài của tam giác MAB, con cộng hai góc trong không kề.', 'You halved it as you halve the hypotenuse. Angle AMC is an exterior angle of MAB: add the two remote interior angles.'),
              o('Tăng 24°', 'Up by 24°', 'Đúng. Hai góc ở đáy của tam giác cân MAB cùng tăng.', 'Right. Both base angles of the isosceles triangle MAB grow.', true)
            ],
            explain: q('MA = MB nên góc MAB = góc B. Góc AMC là góc ngoài của tam giác MAB, bằng tổng hai góc ấy, tức là gấp đôi góc B. Góc B thêm 12° thì góc AMC thêm 24°.', 'MA = MB, so angle MAB = angle B. Angle AMC is an exterior angle of triangle MAB and equals their sum, twice angle B. With 12° more at B, angle AMC gains 24°.') },
          { id: 'm8hm-p6', type: 'classify', kind: 'explain',
            prompt: q('Tam giác ABC có M là trung điểm của BC. Với mỗi dữ kiện, con dùng được chiều nào để trả lời?', 'In triangle ABC, M is the midpoint of BC. For each fact, which direction lets you answer?'),
            buckets: [{ id: 'fwd', label: q('Chiều thuận', 'Forward') }, { id: 'conv', label: q('Chiều đảo', 'Converse') }, { id: 'none', label: q('Không dùng được', 'Neither works') }],
            items: [
              { text: q('AB vuông góc với AC. Cần so AM với BC.', 'AB is perpendicular to AC. Compare AM with BC.'), bucket: 'fwd', feedback: q('Đề đã cho góc A vuông và hỏi độ dài.', 'The right angle at A is given and a length is asked.') },
              { text: q('MA = MB. Cần tìm số đo góc A.', 'MA = MB. Find the size of angle A.'), bucket: 'conv', feedback: q('M là trung điểm nên MB = MC. Ba đoạn từ M bằng nhau, đề lại hỏi góc.', 'M is the midpoint, so MB = MC. Three equal segments from M are known and an angle is asked.') },
              { text: q('BA vuông góc với BC. Cần so AM với BC.', 'BA is perpendicular to BC. Compare AM with BC.'), bucket: 'none', feedback: q('Góc vuông nằm ở B, nên BC là cạnh góc vuông, không phải cạnh huyền.', 'The right angle is at B, so BC is a leg, not the hypotenuse.') },
              { text: q('BC dài gấp đôi AM. Cần tìm số đo góc A.', 'BC is twice as long as AM. Find the size of angle A.'), bucket: 'conv', feedback: q('Đề cho quan hệ độ dài và hỏi góc.', 'A relation between lengths is given and an angle is asked.') },
              { text: q('AM vuông góc với BC. Cần tìm số đo góc A.', 'AM is perpendicular to BC. Find the size of angle A.'), bucket: 'none', feedback: q('Chỉ biết tam giác cân tại A. Đỉnh A ở cao hay thấp thì góc A mỗi khác.', 'This only says the triangle is isosceles at A. Angle A depends on how high A is.') },
              { text: q('ABDC là hình chữ nhật. Cần so AM với BC.', 'ABDC is a rectangle. Compare AM with BC.'), bucket: 'fwd', feedback: q('Góc A là góc của hình chữ nhật, nên đề đã cho sẵn góc vuông.', 'Angle A is an angle of the rectangle, so a right angle is given.') }
            ],
            explain: q('Con tự hỏi hai câu: đề đã cho gì, đề cần gì? Có góc A vuông, cần độ dài thì đi chiều thuận. Có AM = BC : 2, cần góc thì đi chiều đảo. Thiếu cả hai thì chưa kết luận được.', 'Ask two things: what is given and what is needed? A right angle at A and a length needed: forward. AM = BC : 2 and an angle needed: converse. With neither, no conclusion yet.') }
        ]
      },

      apply: {
        intro: q('Bây giờ con dùng hai chiều của định lí ở sân trường, xưởng mộc và bên bờ hồ.', 'Now use both directions of the theorem in a schoolyard, a workshop and beside a lake.'),
        questions: [
          { id: 'm8hm-a1', type: 'mcq', kind: 'real-world',
            figure: { svg: picYard, alt: q('Sân hình tam giác có ba cạnh 18 m, 24 m và 30 m.', 'A triangular yard with sides 18 m, 24 m and 30 m.') },
            prompt: q('Sân trường hình tam giác có ba cạnh 18 m, 24 m, 30 m. Cần đặt một chiếc loa cách đều ba góc sân. Đặt ở đâu?', 'A triangular schoolyard has sides of 18 m, 24 m and 30 m. A loudspeaker must be equidistant from its three corners. Where should it go?'),
            options: [
              o('Giữa cạnh 18 m, cách mỗi góc 9 m', 'Middle of the 18 m side, 9 m from each corner', 'Chỗ này cách đều hai đầu cạnh 18 m, nhưng góc còn lại xa hơn nhiều. Con xem ba cạnh có gì đặc biệt.', 'This is equidistant from the ends of the 18 m side, but the other corner is much farther. Look for something special about the three sides.'),
              o('Giữa cạnh 24 m, cách mỗi góc 12 m', 'Middle of the 24 m side, 12 m from each corner', 'Góc còn lại ở xa hơn 12 m. Con kiểm tra xem tam giác này có góc vuông không, và góc ấy đối diện cạnh nào.', 'The other corner is farther than 12 m. Check whether this triangle has a right angle, and which side is opposite.'),
              o('Giữa cạnh 30 m, cách mỗi góc 15 m', 'Middle of the 30 m side, 15 m from each corner', 'Đúng. Con đã kiểm tra góc vuông trước rồi mới tìm cạnh huyền.', 'Right. You checked for the right angle first, then found the hypotenuse.', true),
              o('Không có chỗ nào như thế trên sân này', 'There is no such place in this yard', 'Con so 18² + 24² với 30² xem sân có góc vuông không.', 'Compare 18² + 24² with 30² to see whether the yard has a right angle.')
            ],
            explain: q('18² + 24² = 324 + 576 = 900 = 30², nên sân là tam giác vuông, cạnh huyền 30 m. Trung điểm cạnh huyền cách đều ba đỉnh, mỗi khoảng 30 : 2 = 15 m.', '18² + 24² = 324 + 576 = 900 = 30², so the yard is a right triangle with a 30 m hypotenuse. Its midpoint is equidistant from the three corners: 30 : 2 = 15 m each.') },
          { id: 'm8hm-a2', type: 'mcq', kind: 'real-world',
            figure: { svg: picBoard, alt: q('Tấm gỗ tam giác ABC, AB = 96 cm, M là điểm giữa AB, CM = 50 cm.', 'A triangular board ABC with AB = 96 cm, M the middle of AB and CM = 50 cm.') },
            prompt: q('Bác thợ mộc đo tấm gỗ tam giác: AB = 96 cm, M là điểm giữa AB, CM = 50 cm. Mỗi số đo lệch không quá 1 mm. Góc C có vuông không?', 'A carpenter measures a triangular board: AB = 96 cm, M is the middle of AB, CM = 50 cm. Each measurement is within 1 mm. Is angle C right?'),
            options: [
              o('Vuông, vì M là điểm giữa của AB', 'Yes, because M is the middle of AB', 'Tấm gỗ nào cũng có điểm giữa cạnh. Con so CM với AB.', 'Any board has a middle point on its side. Compare CM with AB.'),
              o('Không vuông, vì CM khác nửa AB', 'No, because CM is not half of AB', 'Đúng. Nếu góc C vuông thì CM đã phải bằng 48 cm.', 'Right. If angle C were right, CM would have to be 48 cm.', true),
              o('Vuông, vì 50 cm gần bằng nửa AB', 'Yes, because 50 cm is nearly half of AB', 'Con tính nửa AB rồi so độ lệch với 1 mm.', 'Work out half of AB and compare the difference with 1 mm.'),
              o('Chưa biết, vì chưa đo CA và CB', 'We cannot tell without measuring CA and CB', 'Không cần đo thêm. Con giả sử góc C vuông thì CM phải dài bao nhiêu?', 'No more measuring is needed. Suppose angle C is right: how long must CM be?')
            ],
            explain: q('Góc C vuông thì CM là trung tuyến ứng với cạnh huyền, phải bằng 96 : 2 = 48 cm. Đo được 50 cm, lệch 2 cm, lớn hơn sai số nhiều. Vậy góc C không vuông.', 'If angle C were right, CM would be the median to the hypotenuse: 96 : 2 = 48 cm. It is 50 cm, 2 cm off, far more than the measuring error. So angle C is not right.') },
          { id: 'm8hm-a3', type: 'mcq', kind: 'real-world',
            figure: { svg: picBridge, alt: q('Cầu thẳng BC qua hồ, cột đèn M ở giữa cầu. An đứng ở A trên bờ, AM = 35 m.', 'A straight bridge BC over a lake with lamp post M in the middle. An stands at A on the bank and AM = 35 m.') },
            prompt: q('Cầu thẳng BC có cột đèn M ở chính giữa. An đứng ở A trên bờ, đo được AM = 35 m rồi nói cầu dài 70 m. Biết thêm điều nào thì mới chắc?', 'Straight bridge BC has lamp post M exactly in the middle. From A on the bank An measures AM = 35 m and says the bridge is 70 m long. Which extra fact makes this certain?'),
            options: [
              o('Góc A là góc lớn nhất', 'Angle A is the largest angle', 'Góc lớn nhất có thể nhọn, có thể tù. Khi đó AM chưa chắc bằng nửa BC.', 'The largest angle may be acute or obtuse, and then AM need not be half of BC.'),
              o('MB và MC dài bằng nhau', 'MB and MC are equally long', 'Điều này đề đã cho rồi, vì M ở chính giữa cầu. Con cần thêm thông tin về góc.', 'This is already given: M is in the middle. You need something about an angle.'),
              o('AM vuông góc với cầu BC', 'AM is perpendicular to BC', 'Khi đó An đứng cách đều hai đầu cầu, nhưng đứng gần hay xa đều được. Độ dài cầu vẫn chưa rõ.', 'Then An is equally far from both ends, but could stand near or far. The length is still unknown.'),
              o('Góc B cộng góc C bằng 90°', 'Angles B and C add up to 90°', 'Đúng. Từ đó mới biết tam giác ABC vuông ở đâu.', 'Right. This tells you where triangle ABC has its right angle.', true)
            ],
            explain: q('Muốn viết BC = 2 · AM thì BC phải là cạnh huyền, tức góc A vuông. Góc B cộng góc C bằng 90° thì góc A = 180° − 90° = 90°. Chỉ có AM = 35 m thì chưa đủ.', 'To write BC = 2 · AM, BC must be the hypotenuse, so angle A must be right. If angles B and C add up to 90°, angle A = 180° − 90° = 90°. AM = 35 m alone is not enough.') },
          { id: 'm8hm-a4', type: 'open', kind: 'explain',
            prompt: q('Con chỉ có một thanh gỗ thẳng, một sợi dây và một cây bút, không có ê ke. Con vẽ một góc vuông trên sàn thế nào? Vì sao chắc chắn vuông?', 'You have only a straight stick, a string and a pencil, but no set square. How can you draw a right angle on the floor? Why is it certainly right?'),
            points: [
              q('Tìm được điểm giữa của thanh gỗ, ví dụ gập đôi sợi dây.', 'Find the middle of the stick, for example by folding the string.'),
              q('Kéo căng đoạn dây dài bằng nửa thanh từ điểm giữa ra, đánh dấu đầu dây.', 'Stretch a string of half the stick’s length from the middle and mark its end.'),
              q('Nói được đây là chiều đảo: từ độ dài suy ra góc vuông.', 'Say that this is the converse: from a length to a right angle.')
            ],
            model: q('Con lấy dây dài bằng thanh gỗ AB rồi gập đôi để tìm điểm giữa M. Giữ một đầu dây đã gập ở M, kéo căng, đánh dấu đầu kia là C. Nối CA, CB. Vì MC = MA = MB nên theo chiều đảo, góc ACB vuông.',
              'Cut a string as long as the stick AB and fold it in two to find the middle M. Hold one end of the folded string at M, stretch it and mark the other end C. Join CA and CB. As MC = MA = MB, the converse says angle ACB is right.'),
            explain: q('C ở đâu cũng được, miễn không nằm trên đường thẳng AB: MC bằng nửa AB thì góc ACB vuông.', 'C can be anywhere off the line AB: when MC is half of AB, angle ACB is right.') }
        ]
      },

      review: {
        cards: [
          { id: 'm8hm-r1', front: q('Trong tam giác vuông, trung tuyến ứng với cạnh huyền dài bao nhiêu? Vì sao?', 'In a right triangle, how long is the median to the hypotenuse? Why?'), back: q('Bằng nửa cạnh huyền. Dựng thêm cho đủ hình chữ nhật thì trung tuyến là nửa đường chéo, mà hai đường chéo bằng nhau.', 'Half the hypotenuse. Complete the rectangle: the median is half a diagonal, and the diagonals are equal.') },
          { id: 'm8hm-r2', front: q('Khi nào dùng chiều thuận, khi nào dùng chiều đảo?', 'When do you use the forward direction, and when the converse?'), back: q('Đã biết góc vuông, cần độ dài thì dùng chiều thuận. Đã biết trung tuyến bằng nửa cạnh, cần góc vuông thì dùng chiều đảo.', 'Right angle known, length needed: forward. Median known to be half the side, right angle needed: converse.') },
          { id: 'm8hm-r3', front: q('Tam giác ABC có trung tuyến AM = 5 cm. Có chắc BC = 10 cm không?', 'Triangle ABC has median AM = 5 cm. Is BC certainly 10 cm?'), back: q('Chưa chắc. Phải biết thêm góc A vuông. Góc A nhọn thì AM dài hơn nửa BC, góc A tù thì AM ngắn hơn.', 'No. You also need angle A to be right. If A is acute, AM is longer than half of BC; if obtuse, shorter.') },
          { id: 'm8hm-r4', front: q('Tam giác ABC vuông tại A, trung tuyến AM. Góc AMC liên hệ thế nào với góc B?', 'Triangle ABC has a right angle at A and median AM. How is angle AMC related to angle B?'), back: q('Góc AMC gấp đôi góc B, vì là góc ngoài của tam giác MAB cân tại M.', 'It is twice angle B, because it is an exterior angle of triangle MAB, isosceles at M.') },
          { id: 'm8hm-r5', front: q('Tam giác vuông có một góc 30° thì cạnh nào bằng nửa cạnh huyền?', 'In a right triangle with a 30° angle, which side is half the hypotenuse?'), back: q('Cạnh đối diện góc 30°. Trung tuyến ứng với cạnh huyền tách ra một tam giác đều có cạnh ấy.', 'The side opposite the 30° angle. The median to the hypotenuse cuts off an equilateral triangle with that side.') },
          { id: 'm8hm-r6', front: q('Đường cao và trung tuyến kẻ từ góc vuông có bằng nhau không?', 'Are the altitude and the median from the right angle equal?'), back: q('Chỉ bằng nhau khi tam giác vuông cân. Còn lại, đường cao luôn ngắn hơn trung tuyến.', 'Only in an isosceles right triangle. Otherwise the altitude is always shorter than the median.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
