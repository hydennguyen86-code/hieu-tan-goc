/* m9-line-circle — Vị trí tương đối của đường thẳng và đường tròn, tiếp tuyến
 * (Toán 9 tập một, Chương V Bài 16, Kết nối tri thức; trang 99–103; manifest ghi Bài 16–17).
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 * Nâng cấp v2. Câu mở bài: tầm nhìn tới chân trời √((R + h)² − R²) với h = 1,5 m, R = 6371 km cho khoảng 4,4 km
 * (bỏ qua khúc xạ của không khí). Bán kính trung bình của Trái Đất khoảng 6371 km, theo NASA NSSDCA, "Earth Fact Sheet",
 * https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html (xem qua kết quả tìm kiếm ngày 25/12/2026).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', AMBER = '#92400e', GREY = '#64748b';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function n(v) { return Math.round(v * 100) / 100; }
  function rad(deg) { return deg * Math.PI / 180; }

  /* ---------- drawing helpers: a point is [x, y] ---------- */
  function lab(x, y, vi, en, fill, anchor) { return S.t(n(x), n(y), vi, en, { size: 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function seg(a, b, color, w, cls, dash) {
    return '<line' + (cls ? ' class="' + cls + '"' : '') + ' x1="' + n(a[0]) + '" y1="' + n(a[1]) + '" x2="' + n(b[0]) + '" y2="' + n(b[1]) + '" stroke="' + color + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="7 6"' : '') + '/>';
  }
  function circ(c, r, fill) { return '<circle class="ring" cx="' + n(c[0]) + '" cy="' + n(c[1]) + '" r="' + n(r) + '" fill="' + (fill || '#dbeafe') + '" stroke="' + BLUE + '" stroke-width="3"/>'; }
  function dot(p, color) { return '<circle class="dot" cx="' + n(p[0]) + '" cy="' + n(p[1]) + '" r="5" fill="' + (color || INK) + '"/>'; }
  function toward(p, z, k) { var l = Math.hypot(z[0] - p[0], z[1] - p[1]); return [p[0] + (z[0] - p[0]) / l * k, p[1] + (z[1] - p[1]) / l * k]; }
  /** The small square of a right angle at p, between the directions of a and b. */
  function square(p, a, b, color) {
    var u = toward(p, a, 13), v = toward(p, b, 13);
    return '<path class="right" d="M' + n(u[0]) + ',' + n(u[1]) + ' L' + n(u[0] + v[0] - p[0]) + ',' + n(u[1] + v[1] - p[1]) + ' L' + n(v[0]) + ',' + n(v[1]) + '" fill="none" stroke="' + (color || RED) + '" stroke-width="2.5"/>';
  }
  /** k short strokes across the middle of ab: segments with the same k are equal. */
  function ticks(a, b, k, color) {
    var l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], out = '';
    for (var i = 0; i < k; i++) {
      var s = (i - (k - 1) / 2) * 7, m = [(a[0] + b[0]) / 2 + u[0] * s, (a[1] + b[1]) / 2 + u[1] * s];
      out += seg([m[0] - u[1] * 8, m[1] + u[0] * 8], [m[0] + u[1] * 8, m[1] - u[0] * 8], color, 3);
    }
    return out;
  }
  /** Arc of radius r at p from the direction of a to the direction of b (the short way). */
  function arc(p, a, b, r, color) {
    var u = toward(p, a, r), v = toward(p, b, r), turn = (u[0] - p[0]) * (v[1] - p[1]) - (u[1] - p[1]) * (v[0] - p[0]) > 0 ? 1 : 0;
    return '<path class="arc" d="M' + n(u[0]) + ',' + n(u[1]) + ' A' + r + ',' + r + ' 0 0 ' + turn + ' ' + n(v[0]) + ',' + n(v[1]) + '" fill="none" stroke="' + color + '" stroke-width="3"/>';
  }
  function area(p, fill) { return '<polygon points="' + p.map(function (z) { return n(z[0]) + ',' + n(z[1]); }).join(' ') + '" fill="' + fill + '" stroke="none"/>'; }
  /** Tangents from M (to the right of O, OM units away) to the circle (O; r): the two points of tangency. */
  function touch(O, r, om) {
    var x = r * r / om, y = r * Math.sqrt(1 - r * r / om / om);
    return { M: [O[0] + om, O[1]], A: [O[0] + x, O[1] - y], B: [O[0] + x, O[1] + y] };
  }

  /* Hook: a person on the beach, the sea bends away. No line of sight, no number of the answer. */
  var picHook = card('<path d="M0,150 A900,900 0 0 1 400,240 L400,270 L0,270 Z" fill="#7dd3fc" stroke="#0369a1" stroke-width="3"/>' +
    '<path d="M0,150 A900,900 0 0 1 104,156 L60,270 L0,270 Z" fill="#fde68a" stroke="#ca8a04" stroke-width="2"/>' +
    '<circle cx="62" cy="86" r="11" fill="#7c2d12"/><path d="M62,97 V128 M62,128 L52,152 M62,128 L72,152 M62,106 L84,96" fill="none" stroke="#7c2d12" stroke-width="6" stroke-linecap="round"/>' +
    lab(110, 40, 'Mắt cao 1,5 m', 'Eyes at 1.5 m', INK) + lab(250, 120, 'Nhìn xa tới đâu?', 'How far?', RED), 270);

  /* Chain 1: the perpendicular OH is the shortest way from O to a. */
  var picDist = (function () {
    var O = [190, 48], H = [190, 162];
    return card(seg([24, 162], [376, 162], AMBER, 4, 'a') + seg(O, [84, 162], GREY, 2.5, 'slant', true) + seg(O, [316, 162], GREY, 2.5, 'slant', true) + seg(O, H, RED, 4, 'OH') +
      square(H, O, [300, 162]) + dot(O) + dot(H, RED) + same(190, 34, 'O') + same(190, 194, 'H', RED) + same(172, 126, 'd', RED) + same(362, 146, 'a', AMBER), 208);
  })();

  /* Chains 2–4: the same circle, R = 80; the line stands at 36, 80 and 116 from O. */
  function place(d) {
    var O = [150, 108], R = 80, H = [150 + d, 108], y = Math.sqrt(Math.max(0, R * R - d * d));
    var s = circ(O, R) + seg([H[0], 14], [H[0], 206], AMBER, 4, 'a');
    if (d < R) s += seg(O, [H[0], 108 - y], BLUE, 2.5, 'R', true) + seg(O, [H[0], 108 + y], BLUE, 2.5, 'R', true);
    if (d === R) s += seg(O, [H[0], 48], GREY, 2.5, 'OX', true);
    if (d > R) s += seg(O, [O[0] - 80 * Math.cos(rad(40)), O[1] - 80 * Math.sin(rad(40))], BLUE, 2.5, 'R', true);
    s += seg(O, H, RED, 4, 'OH') + square(H, O, [H[0], 206]) + dot(O) + dot(H, RED) + (d > R ? same(150, 138, 'O') : same(136, 116, 'O', INK, 'end'));
    if (d < R) s += dot([H[0], 108 - y], GREEN) + dot([H[0], 108 + y], GREEN) + ticks([H[0], 108 - y], H, 1, GREEN) + ticks(H, [H[0], 108 + y], 1, GREEN) +
      same(H[0] + 32, 108 - y + 11, 'A', GREEN, 'start') + same(H[0] + 32, 108 + y + 14, 'B', GREEN, 'start') + same(H[0] + 14, 116, 'H', RED, 'start') + same(330, 116, 'd < R', INK);
    if (d === R) s += dot([H[0], 48], GREY) + same(H[0] + 14, 56, 'X', GREY, 'start') + same(H[0] + 14, 116, 'H', RED, 'start') + same(330, 116, 'd = R', INK) + same(322, 56, 'OX > R', GREY);
    if (d > R) s += same(H[0] + 14, 116, 'H', RED, 'start') + same(342, 116, 'd > R', INK) + same(132, 62, 'R', BLUE);
    return card(s + same(H[0] + 14, 26, 'a', AMBER, 'start'), 220);
  }

  /* Chain 5: a bicycle wheel on the road; the spoke to H is upright, the road is level. */
  var picWheel = (function () {
    var O = [160, 104], R = 84, s = '<rect x="0" y="188" width="400" height="44" fill="#cbd5e1"/><circle class="ring" cx="160" cy="104" r="84" fill="#ffffff" stroke="#334155" stroke-width="7"/>';
    for (var k = 1; k < 12; k++) { var t = rad(90 + 30 * k); s += seg([160 + 8 * Math.cos(t), 104 + 8 * Math.sin(t)], [160 + 80 * Math.cos(t), 104 + 80 * Math.sin(t)], '#94a3b8', 1.5); }
    s += seg([0, 188], [400, 188], AMBER, 4, 'a') + seg(O, [160, 188], RED, 4, 'OH') + square([160, 188], O, [260, 188]) + dot(O) + dot([160, 188], RED);
    return card(s + same(160, 217, 'H', RED) + same(376, 178, 'a', AMBER) + lab(318, 60, 'OH ⊥ a', 'OH ⊥ a', RED), 232);
  })();

  /* Chains 6–7 and the last cards: R = 78, OM = 208. */
  var O2 = [104, 122], P2 = touch(O2, 78, 208);
  function pair(kind) {
    var A = P2.A, B = P2.B, M = P2.M, s = circ(O2, 78);
    if (kind === 'why') s += area([O2, A, M], '#fde68a') + area([O2, B, M], '#bbf7d0') + '<circle cx="104" cy="122" r="78" fill="none" stroke="' + BLUE + '" stroke-width="3"/>';
    s += seg(M, A, AMBER, 4, 'MA') + seg(M, B, AMBER, 4, 'MB') + seg(O2, A, BLUE, 3, 'OA') + seg(O2, B, BLUE, 3, 'OB') + seg(O2, M, GREEN, 3, 'OM', kind !== 'why');
    if (kind === 'why') s += square(A, O2, M) + square(B, O2, M) + ticks(O2, A, 1, BLUE) + ticks(O2, B, 1, BLUE);
    if (kind === 'result') s += ticks(M, A, 2, AMBER) + ticks(M, B, 2, AMBER) + arc(M, A, O2, 48, RED) + arc(M, O2, B, 54, RED) + arc(O2, A, M, 24, GREEN) + arc(O2, M, B, 30, GREEN);
    if (kind === 'chord' || kind === 'mid') s += seg(A, B, RED, 4, 'AB');
    if (kind === 'mid') { var I = [A[0], O2[1]]; s += square(I, M, A) + ticks(A, I, 1, RED) + ticks(I, B, 1, RED); }
    s += dot(O2) + dot(A, AMBER) + dot(B, AMBER) + dot(M, GREEN) + same(90, 130, 'O', INK, 'end') + same(A[0] + 6, A[1] - 14, 'A', AMBER) + same(B[0] + 6, B[1] + 30, 'B', AMBER) + same(326, 130, 'M', GREEN, 'start');
    if (kind === 'result' || kind === 'why') s += same(322, 42, kind === 'why' ? 'OA = OB' : 'MA = MB', kind === 'why' ? BLUE : AMBER);
    return card(s, 244);
  }

  /* p1: a round cake, R = 5 cm and the cut 3 cm from the centre, 19 units for 1 cm. */
  var picCake = (function () {
    var O = [170, 112], k = 19, R = 5 * k, H = [170 + 3 * k, 112], y = 4 * k;
    return card('<circle class="ring" cx="170" cy="112" r="' + R + '" fill="#fde68a" stroke="' + AMBER + '" stroke-width="4"/>' + seg([H[0], 112 - y], [H[0], 112 + y], INK, 4, 'cut') +
      seg(O, H, RED, 3, 'OH') + square(H, O, [H[0], 30]) + seg(O, [170 - R * Math.cos(rad(50)), 112 - R * Math.sin(rad(50))], BLUE, 3, 'R') + dot(O) +
      same(190, 140, '3 cm', RED) + same(38, 34, '5 cm', BLUE) + same(148, 122, 'O', INK, 'end') + seg([288, 112 - y], [288, 112 + y], INK, 3) + seg([280, 112 - y], [296, 112 - y], INK, 3) + seg([280, 112 + y], [296, 112 + y], INK, 3) + same(316, 120, '?', INK), 224);
  })();

  /* p2: a drum of radius 7 cm, OM = 25 cm, 10 units for 1 cm. */
  var picCable = (function () {
    var O = [86, 122], P = touch(O, 70, 250);
    return card(circ(O, 70, '#e2e8f0') + seg(O, P.M, GREEN, 3, 'OM', true) + seg(O, P.A, BLUE, 3, 'OA') + seg(P.M, P.A, AMBER, 5, 'MA') + dot(O) + dot(P.A, AMBER) + dot(P.M, GREEN) +
      same(72, 130, 'O', INK, 'end') + same(P.A[0] + 2, P.A[1] - 14, 'A', AMBER) + same(350, 130, 'M', GREEN, 'start') +
      same(250, 154, 'OM = 25 cm', GREEN) + same(100, 226, 'OA = 7 cm', BLUE) + same(262, 62, '?', AMBER), 242);
  })();

  /* a1: the V gauge opens 60°, OM = 18 cm, 10 units for 1 cm, so the pipe is 90 units wide from its centre. */
  var picGauge = (function () {
    var O = [116, 130], P = touch(O, 90, 180), M = P.M;
    function arm(p) { return seg(M, toward(M, p, 184), GREY, 5, 'arm'); }
    return card(circ(O, 90, '#e2e8f0') + arm(P.A) + arm(P.B) + arc(M, P.A, P.B, 28, RED) + dot(O) + dot(P.A, AMBER) + dot(P.B, AMBER) + dot(M, GREEN) +
      same(102, 138, 'O', INK, 'end') + same(P.A[0] + 20, P.A[1] - 4, 'A', AMBER, 'start') + same(P.B[0] + 20, P.B[1] + 20, 'B', AMBER, 'start') + same(M[0] + 14, 138, 'M', GREEN, 'start') + same(M[0] - 58, 138, '60°', RED) +
      seg([O[0], 236], [M[0], 236], GREEN, 3, 'OM') + seg([O[0], 228], [O[0], 244], GREEN, 3) + seg([M[0], 228], [M[0], 244], GREEN, 3) + same(206, 268, 'OM = 18 cm', GREEN), 284);
  })();

  /* a2: OP = 3 km and OQ = 4 km, 45 units for 1 km. The danger circle is left out on purpose: the child decides. */
  var picReef = (function () {
    var O = [116, 214], P = [251, 214], Q = [116, 34];
    return card('<rect x="8" y="8" width="384" height="246" rx="12" fill="#e0f2fe"/>' + seg(O, P, GREY, 3, 'OP', true) + seg(O, Q, GREY, 3, 'OQ', true) + square(O, P, Q, GREY) +
      '<g class="path">' + seg(P, Q, AMBER, 5, 'PQ') + '</g>' + dot(O, RED) + dot(P) + dot(Q) + same(100, 222, 'O', RED, 'end') + same(265, 222, 'P', INK, 'start') + same(132, 34, 'Q', INK, 'start') +
      same(184, 244, '3 km') + same(100, 130, '4 km', INK, 'end') + lab(296, 116, 'Đường tàu', 'Ship route', AMBER), 262);
  })();

  /* a3: Earth, the eye M and the farthest sight line MA. */
  var picSight = (function () {
    var O = [110, 116], P = touch(O, 82, 150);
    return card(circ(O, 82, '#bbf7d0') + seg(P.M, toward(P.M, P.A, 170), AMBER, 4, 'MA') + seg(O, P.A, BLUE, 3, 'OA') + seg(O, P.M, GREEN, 3, 'OM', true) + dot(O) + dot(P.A, AMBER) + dot(P.M, GREEN) +
      same(96, 124, 'O', INK, 'end') + same(P.A[0] + 14, P.A[1] - 8, 'A', AMBER, 'start') + same(274, 124, 'M', GREEN, 'start') + lab(316, 52, 'Tia nhìn', 'Sight line', AMBER) + lab(312, 176, 'Mắt ở M', 'Eye at M', GREEN), 214);
  })();

  /* Summary: small pictures beside the rule. */
  var picSummary = (function () {
    function row(k, d, sign, vi, en) {
      var y = 10 + 70 * k, O = [66, y + 31], s = '<rect x="12" y="' + y + '" width="376" height="62" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>';
      return s + circ(O, 22) + seg([66 + d, y + 5], [66 + d, y + 57], AMBER, 3.5) + dot(O).replace('r="5"', 'r="3"') + same(158, y + 38, sign, RED) + lab(290, y + 28, vi, en, INK);
    }
    return card(row(0, 13, 'd < R', '2 điểm chung', '2 common points') + row(1, 22, 'd = R', 'Tiếp tuyến', 'Tangent') + row(2, 34, 'd > R', 'Không chạm', 'No contact'), 222);
  })();

  /** A wrong or right option: [vi, en, feedback vi, feedback en]; the first one of each list is the right one. */
  function options(list) {
    return list.map(function (o, i) {
      var x = { text: q(o[0], o[1]), feedback: q(o[2], o[3]) };
      if (i === 0) x.correct = true;
      return x;
    });
  }

  KL.registerLesson({
    id: 'm9-line-circle',
    version: 2,
    minutes: 30,
    summary: q('Tia nhìn ra chân trời, bánh xe trên mặt đường, dây cáp rời trục cuốn: một đường thẳng gặp đường tròn ở mấy điểm? Con so hai độ dài là biết.',
      'The view to the horizon, a wheel on the road, a cable leaving a drum: at how many points does a line meet a circle? Compare two lengths to know.'),

    terms: [
      { vi: 'cát tuyến', en: 'secant line', note: q('đường thẳng cắt đường tròn tại hai điểm (d < R)', 'a line that cuts a circle at two points (d < R)') },
      { vi: 'tiếp tuyến', en: 'tangent line', note: q('đường thẳng có đúng một điểm chung với đường tròn (d = R)', 'a line that has exactly one point in common with a circle (d = R)') },
      { vi: 'tiếp điểm', en: 'point of tangency', note: q('điểm chung duy nhất của tiếp tuyến và đường tròn', 'the only common point of a tangent and the circle') },
      { vi: 'hai tiếp tuyến cắt nhau', en: 'two intersecting tangents', note: q('hai tiếp tuyến MA, MB cùng đi qua một điểm M ở ngoài đường tròn', 'two tangents MA and MB through the same point M outside the circle') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Đường thẳng và đường tròn', en: 'A line and a circle' }, url: 'https://www.youtube.com/watch?v=meGBv_bYiFg' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Phan Tiến', verified: '2026-12-17', title: { vi: 'Tiếp tuyến của đường tròn', en: 'Tangents to a circle' }, url: 'https://www.youtube.com/watch?v=S2vEGTb_-B0' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Bài 16 Chương V', en: 'Lesson 16, Chapter V' }, url: 'https://www.youtube.com/watch?v=jPA1RHpIWkU' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tangents and secants of a circle (tiếng Anh)', 'Tangents and secants of a circle (English)'), url: search('tangent line circle perpendicular radius geometry') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Two-tangent theorem worked examples (tiếng Anh)', 'Two-tangent theorem worked examples (English)'), url: search('two tangent theorem circle geometry examples') }
    ],

    steps: {
      hook: {
        scenario: q('Con đứng trên bãi biển, trời rất trong. Mắt con cao hơn mặt nước 1,5 m. Mặt biển cong theo Trái Đất nên có một chỗ xa nhất con còn nhìn thấy, gọi là đường chân trời.',
          'You stand on a beach on a very clear day. Your eyes are 1.5 m above the water. The sea curves with the Earth, so there is a farthest place you can still see: the horizon.'),
        figure: { svg: picHook, alt: q('Một người đứng trên bãi cát, mắt cao 1,5 m, trước mặt là mặt biển cong. Hình vẽ không theo tỉ lệ.', 'A person on the sand with eyes at 1.5 m; the sea in front curves away. Not drawn to scale.') },
        prompt: q('Con đoán xem đường chân trời cách con khoảng bao xa?', 'About how far away is the horizon?'),
        options: [
          { text: q('Khoảng 400 m', 'About 400 m') },
          { text: q('Khoảng 4 km', 'About 4 km') },
          { text: q('Khoảng 40 km', 'About 40 km') }
        ],
        answer: 1,
        reveal: q('Chân trời chỉ cách con hơn 4 km. Tia nhìn xa nhất vừa chạm mặt biển ở một điểm rồi đi thẳng ra ngoài. Đó là một tiếp tuyến của Trái Đất. Trong bài vận dụng, con sẽ giải thích vì sao lên cao thì nhìn được xa hơn.',
          'The horizon is only a little over 4 km away. The farthest sight line just touches the sea at one point and goes on into space. It is a tangent to the Earth. In the last part you will explain why you see farther from higher up.')
      },

      explore: {
        intro: q('Có hai trò: **Dời đường thẳng** và **Xoay quanh A**. Mỗi trò có 6 hình. Con đọc số đo, đoán trước rồi hình mới hiện ra. Mỗi hình chỉ tính lần đoán đầu tiên.',
          'There are two games: **Move the line** and **Turn around A**. Each has 6 cases. Read the measures and guess; then the picture appears. Only the first guess of each case counts.'),
        widget: 'm9-line-circle/move-line',
        tasks: [
          { id: 'hit-tan', text: q('Ở trò Dời đường thẳng, đoán đúng ngay lần đầu số điểm chung ở 4 hình.', 'In Move the line, guess the number of common points right the first time in 4 cases.'), auto: true },
          { id: 'hit-out', text: q('Ở trò Xoay quanh A, đoán đúng ngay lần đầu chỗ gặp nhau ở 4 hình.', 'In Turn around A, guess right the first time where they meet in 4 cases.'), auto: true }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              { text: q('Kẻ OH vuông góc với a. Mọi đường xiên từ O tới a đều dài hơn OH. Độ dài OH là khoảng cách d.', 'Draw OH perpendicular to a. Every slanted path from O to a is longer than OH. The length OH is the distance d.'),
                svg: picDist, alt: q('Từ O có một đoạn vuông góc OH và hai đoạn xiên nét đứt xuống đường thẳng a.', 'From O, the perpendicular OH and two dashed slanted segments go down to line a.') },
              { text: q('d < R: H nằm trong, nên a cắt đường tròn ở hai phía của H. Hai điểm A, B cách đều H.', 'd < R: H is inside, so a cuts the circle on both sides of H. A and B are equally far from H.'),
                svg: place(36), alt: q('Đường thẳng a cắt đường tròn tại A và B, H ở chính giữa.', 'Line a cuts the circle at A and B with H in the middle.') },
              { text: q('d = R: mọi điểm X khác H trên a đều nằm ngoài. a là tiếp tuyến, H là tiếp điểm.', 'd = R: any other point X of a is outside. Line a is a tangent, H is the point of tangency.'),
                svg: place(80), alt: q('Đường thẳng a chạm đường tròn tại H; điểm X trên a nằm ngoài đường tròn.', 'Line a touches the circle at H; the point X on a is outside the circle.') },
              { text: q('d > R: H gần O nhất mà đã ở ngoài, nên a không có điểm nào trên đường tròn.', 'd > R: H is nearest to O and already outside, so no point of a is on the circle.'),
                svg: place(116), alt: q('Đường thẳng a nằm hẳn ngoài đường tròn.', 'Line a is completely outside the circle.') },
              { text: q('Mặt đường đi qua H trên vành bánh và vuông góc với OH. Vậy d = OH = R, mặt đường là tiếp tuyến.', 'The road passes through H on the rim, perpendicular to OH. So d = OH = R: the road is a tangent.'),
                svg: picWheel, alt: q('Bánh xe đạp đứng trên mặt đường, nan hoa OH vuông góc với mặt đường tại H.', 'A bicycle wheel on the road; the spoke OH is perpendicular to the road at H.') }
            ]
          },
          {
            type: 'chain',
            items: [
              { text: q('Hai tiếp tuyến MA, MB cho hai tam giác vuông chung cạnh OM, lại có OA = OB, nên chúng bằng nhau.', 'Tangents MA and MB give two right triangles sharing OM. Also OA = OB, so they are congruent.'),
                svg: pair('why'), alt: q('Hai tam giác vuông OAM và OBM nằm hai bên cạnh chung OM.', 'Right triangles OAM and OBM on the two sides of their common side OM.') },
              { text: q('Vì thế MA = MB, tia MO chia đôi góc AMB, tia OM chia đôi góc AOB.', 'So MA = MB, ray MO bisects angle AMB and ray OM bisects angle AOB.'),
                svg: pair('result'), alt: q('MA và MB có cùng dấu bằng nhau; OM chia đôi góc ở M và góc ở O.', 'MA and MB carry the same marks; OM bisects the angles at M and at O.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Muốn có d, con phải đo theo đoạn vuông góc từ O tới a. Đo xiên thì số đo lớn hơn d.', 'To get d, measure along the perpendicular from O to a. A slanted measure is larger than d.') },
          { type: 'callout', kind: 'myth', text: q('Nhìn hình thấy chạm một điểm thì chưa chắc là tiếp tuyến, vì nét bút có bề dày. Con phải dựa vào số đo hoặc góc.', 'A line that seems to touch at one point may not be a tangent, because a pen line has width. Rely on measures or angles.') },
          { type: 'check', question: {
            id: 'm9lc-w1', type: 'mcq', kind: 'explain',
            prompt: q('Điểm K nằm bên trong đường tròn (O), K khác O. Đường thẳng b đi qua K, xoay theo hướng nào cũng được. b và (O) có mấy điểm chung?', 'Point K is inside circle (O), and K is not O. Line b passes through K in any direction. How many common points do b and (O) have?'),
            options: options([
              ['Luôn có hai điểm chung', 'Always two common points', 'Đúng. Khoảng cách từ O đến b không vượt quá OK, mà OK < R.', 'Right. The distance from O to b is at most OK, and OK < R.'],
              ['Có một hoặc hai, tuỳ hướng của b', 'One or two, it depends on the direction', 'Con thử vẽ b vuông góc với OK. Khi đó b xa O nhất, con so khoảng cách ấy với R.', 'Draw b perpendicular to OK. That is when b is farthest from O. Compare that distance with R.'],
              ['Có thể không có điểm chung nào', 'There may be no common points', 'Con đi dọc theo b từ K ra xa mãi. Có lúc nào con phải ra khỏi đường tròn không?', 'Walk along b from K, on and on. Must you leave the circle at some moment?']
            ]),
            explain: q('Đoạn vuông góc từ O tới b không dài hơn OK. K ở trong nên OK < R, vậy d < R với mọi hướng của b.', 'The perpendicular from O to b is not longer than OK. K is inside, so OK < R. Hence d < R for every direction of b.')
          } },
          { type: 'check', question: {
            id: 'm9lc-w2', type: 'mcq', kind: 'compute',
            prompt: q('Hai tiếp tuyến MA, MB của (O) có tiếp điểm A, B. Biết MA = 12 cm và góc AMB = 50°. Tính MB và góc AMO.', 'MA and MB are tangents to (O) at A and B. MA = 12 cm and angle AMB = 50°. Find MB and angle AMO.'),
            options: options([
              ['MB = 12 cm, góc AMO = 25°', 'MB = 12 cm, angle AMO = 25°', 'Đúng. MO chia góc AMB thành hai góc bằng nhau.', 'Right. MO splits angle AMB into two equal angles.'],
              ['MB = 12 cm, góc AMO = 50°', 'MB = 12 cm, angle AMO = 50°', 'Con vẽ hình rồi tìm tia MO. Tia ấy nằm ở đâu so với MA và MB?', 'Sketch it and find ray MO. Where is it compared with MA and MB?'],
              ['MB = 6 cm, góc AMO = 25°', 'MB = 6 cm, angle AMO = 25°', 'Góc ổn rồi. Con gấp hình theo OM, đầu A sẽ rơi vào đâu?', 'The angle is fine. Fold the picture along OM: where does A land?']
            ]),
            explain: q('Hai tiếp tuyến cắt nhau tại M nên MB = MA = 12 cm. Tia MO là phân giác của góc AMB nên góc AMO = 50° : 2 = 25°.', 'The tangents meet at M, so MB = MA = 12 cm. Ray MO bisects angle AMB, so angle AMO = 50° : 2 = 25°.')
          } }
        ]
      },

      summary: {
        figure: { svg: picSummary, alt: q('Ba vị trí của đường thẳng và đường tròn: d < R, d = R, d > R.', 'Three positions of a line and a circle: d < R, d = R, d > R.') },
        keyPoints: [
          { text: q('d nhỏ hơn R thì đường thẳng cắt đường tròn tại hai điểm.', 'If d is less than R, the line cuts the circle at two points.'), svg: place(36), alt: q('Đường thẳng cắt đường tròn, d < R', 'A line cutting a circle, d < R') },
          { text: q('Tiếp tuyến vuông góc với bán kính tại tiếp điểm.', 'A tangent is perpendicular to the radius at the point of tangency.'), svg: place(80), alt: q('Tiếp tuyến a và bán kính OH', 'Tangent a and radius OH') },
          { text: q('Vuông góc với bán kính tại điểm trên đường tròn thì là tiếp tuyến.', 'Perpendicular to a radius at its end on the circle: it is a tangent.'), svg: picWheel, alt: q('Mặt đường vuông góc với nan hoa tại H', 'The road is perpendicular to the spoke at H') },
          { text: q('Hai tiếp tuyến từ M: MA = MB, MO chia đôi góc AMB.', 'Two tangents from M: MA = MB, and MO bisects angle AMB.'), svg: pair('result'), alt: q('Hai tiếp tuyến MA, MB bằng nhau', 'Equal tangents MA and MB') }
        ],
        links: [
          { lesson: 'm9-circle-intro', note: q('Trước đây con so OM với R để biết điểm M ở đâu. Giờ con so d với R để biết đường thẳng ở đâu.', 'Before, you compared OM with R to place a point. Now you compare d with R to place a line.') },
          { lesson: 'm8-pythagoras', note: q('Bán kính vuông góc với tiếp tuyến nên có tam giác vuông, và con dùng được định lí Pythagore.', 'A radius is perpendicular to the tangent, which gives a right triangle, so the Pythagorean theorem works.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm9lc-p1', type: 'mcq', kind: 'compute',
            figure: { svg: picCake, alt: q('Mặt bánh tròn tâm O bán kính 5 cm, vết cắt thẳng cách tâm 3 cm.', 'A round cake with centre O and radius 5 cm; a straight cut 3 cm from the centre.') },
            prompt: q('Mặt bánh tròn có bán kính 5 cm. Con cắt một nhát thẳng, cách tâm bánh 3 cm. Vết cắt trên mặt bánh dài bao nhiêu?', 'The top of a round cake has radius 5 cm. You make one straight cut, 3 cm from the centre. How long is the cut on the top?'),
            options: options([
              ['8 cm', '8 cm', 'Đúng. Đường vuông góc kẻ từ tâm chia vết cắt thành hai nửa bằng nhau.', 'Right. The perpendicular from the centre splits the cut into two equal halves.'],
              ['4 cm', '4 cm', 'Con đã tính từ chân đường vuông góc đến mép bánh. Vết cắt chạy từ mép nào đến mép nào?', 'You measured from the foot of the perpendicular to the edge. From which edge to which edge does the cut go?'],
              ['6 cm', '6 cm', '3 cm là khoảng cách từ tâm đến vết cắt, không nằm trên vết cắt. Con vẽ thêm bán kính tới đầu vết cắt.', '3 cm goes from the centre to the cut; it does not lie on the cut. Draw a radius to one end of the cut.'],
              ['10 cm', '10 cm', 'Vết cắt dài như thế phải đi qua tâm bánh. Nhát cắt này có qua tâm không?', 'A cut that long must pass through the centre. Does this one?']
            ]),
            explain: q('Từ tâm O kẻ OH vuông góc với vết cắt, OH = 3 cm. Bán kính 5 cm là cạnh huyền, nên nửa vết cắt là √(5² − 3²) = 4 cm. Cả vết cắt là 2 · 4 = 8 cm.', 'Draw OH perpendicular to the cut, OH = 3 cm. The 5 cm radius is the hypotenuse, so half the cut is √(5² − 3²) = 4 cm. The whole cut is 2 · 4 = 8 cm.')
          },
          {
            id: 'm9lc-p2', type: 'mcq', kind: 'connect',
            figure: { svg: picCable, alt: q('Trục cuốn tròn tâm O bán kính 7 cm; dây cáp căng thẳng từ M tới tiếp điểm A, OM = 25 cm.', 'A round drum with centre O and radius 7 cm; a tight cable from M to the point of tangency A, OM = 25 cm.') },
            prompt: q('Dây cáp căng từ móc M, là tiếp tuyến của trục cuốn tròn tâm O tại A. Trục có bán kính 7 cm, OM = 25 cm. Đoạn MA dài bao nhiêu?', 'A tight cable from hook M is tangent at A to a round drum with centre O. The drum has radius 7 cm and OM = 25 cm. How long is MA?'),
            options: options([
              ['24 cm', '24 cm', 'Đúng. Trong tam giác OAM, OM là cạnh huyền.', 'Right. In triangle OAM, OM is the hypotenuse.'],
              ['18 cm', '18 cm', 'Phép trừ hai độ dài chỉ đúng khi A nằm trên đoạn OM. Con nhìn lại vị trí của A.', 'Subtracting lengths only works if A lies on segment OM. Look again at where A is.'],
              ['32 cm', '32 cm', 'Con so với OM: đoạn từ M tới tiếp điểm có thể dài hơn đoạn từ M tới tâm không?', 'Compare with OM: can the segment to the point of tangency be longer than the one to the centre?']
            ]),
            explain: q('Tiếp tuyến vuông góc với bán kính nên tam giác OAM vuông tại A. MA² = 25² − 7² = 576, vậy MA = 24 cm.', 'A tangent is perpendicular to the radius, so triangle OAM has a right angle at A. MA² = 25² − 7² = 576, so MA = 24 cm.')
          },
          {
            id: 'm9lc-p3', type: 'mcq', kind: 'find-error',
            prompt: q('Minh lấy điểm K trên đường thẳng a, đo được OK = 6 cm. Minh kết luận: a là tiếp tuyến của đường tròn (O; 6 cm). Lập luận này sai ở đâu?', 'Minh takes a point K on line a and measures OK = 6 cm. Minh concludes that a is a tangent to circle (O; 6 cm). What is wrong with this reasoning?'),
            options: options([
              ['Chưa biết OK có vuông góc với a không', 'We do not know if OK is perpendicular to a', 'Đúng. Nếu OK là đoạn xiên thì a còn cắt đường tròn ở một điểm khác.', 'Right. If OK is slanted, a cuts the circle at another point too.'],
              ['Điểm K không nằm trên đường tròn (O; 6 cm)', 'Point K is not on circle (O; 6 cm)', 'Con so OK với bán kính để biết K nằm ở đâu.', 'Compare OK with the radius to see where K is.'],
              ['Tiếp tuyến không được đi qua điểm K', 'A tangent is not allowed to pass through K', 'Con vẽ thử vài đường thẳng qua K. Có đường nào chạm đường tròn chỉ ở K không?', 'Draw a few lines through K. Does any of them meet the circle only at K?']
            ]),
            explain: q('OK = 6 cm chỉ cho biết K nằm trên đường tròn. Qua K có vô số đường thẳng, nhưng chỉ một đường vuông góc với OK là tiếp tuyến.', 'OK = 6 cm only tells us that K is on the circle. There are countless lines through K, but only the one perpendicular to OK is a tangent.')
          },
          {
            id: 'm9lc-p4', type: 'mcq', kind: 'what-if',
            prompt: q('Đường thẳng a đang tiếp xúc với đường tròn (O; R). Con dời a ra xa O thêm 4 cm, rồi tăng bán kính thêm 7 cm. Lúc này a và đường tròn mới thế nào?', 'Line a is tangent to circle (O; R). Move a 4 cm farther from O, then make the radius 7 cm longer. What about a and the new circle?'),
            options: options([
              ['Cắt nhau, có 2 điểm chung', 'They cut at 2 common points', 'Đúng. Bán kính tăng nhiều hơn khoảng cách.', 'Right. The radius grew more than the distance.'],
              ['Vẫn tiếp xúc, có 1 điểm chung', 'Still tangent, 1 common point', 'Lúc đầu hai độ dài bằng nhau. Con cộng thêm vào mỗi độ dài rồi so lại.', 'At first the two lengths were equal. Add to each of them, then compare again.'],
              ['Rời nhau, không có điểm chung', 'Apart, with no common points', 'Con mới tính bước dời a. Bước sau đường tròn to ra bao nhiêu?', 'You only counted moving a. How much does the circle grow in the next step?']
            ]),
            explain: q('Lúc đầu d = R. Sau đó khoảng cách là R + 4, bán kính là R + 7. Vì R + 4 < R + 7 nên a cắt đường tròn mới.', 'At first d = R. Then the distance is R + 4 and the radius is R + 7. Since R + 4 < R + 7, line a cuts the new circle.')
          },
          {
            id: 'm9lc-p5', type: 'mcq', kind: 'explain',
            figure: { svg: pair('chord'), alt: q('Hai tiếp tuyến MA, MB, đoạn OM và dây AB.', 'Tangents MA and MB, segment OM and chord AB.') },
            prompt: q('MA, MB là hai tiếp tuyến của (O), A và B là hai tiếp điểm. Vì sao OM luôn vuông góc với dây AB?', 'MA and MB are tangents to (O) at A and B. Why is OM always perpendicular to chord AB?'),
            options: options([
              ['Vì O và M đều cách đều hai điểm A, B', 'Because O and M are each equally far from A and B', 'Đúng. Hai điểm ấy cùng nằm trên đường trung trực của AB.', 'Right. Both points lie on the perpendicular bisector of AB.'],
              ['Vì tam giác MAB luôn vuông tại đỉnh M', 'Because triangle MAB always has a right angle at M', 'Con kéo M ra thật xa. Góc AMB nhỏ dần hay giữ nguyên?', 'Pull M far away. Does angle AMB shrink or stay the same?'],
              ['Vì dây AB luôn là đường kính của (O)', 'Because chord AB is always a diameter of (O)', 'Con vẽ hai tiếp tuyến ở hai đầu một đường kính. Chúng có gặp nhau tại M không?', 'Draw the tangents at both ends of a diameter. Do they meet at a point M?']
            ]),
            explain: q('OA = OB vì là bán kính. MA = MB vì là hai tiếp tuyến cắt nhau. Vậy OM là đường trung trực của AB nên vuông góc với AB.', 'OA = OB because they are radii. MA = MB because the tangents meet at M. So OM is the perpendicular bisector of AB.')
          },
          {
            id: 'm9lc-p6', type: 'mcq', kind: 'compute',
            prompt: q('Lan vẽ mặt đồng hồ tròn lên tấm bìa. Tâm O cách mép dưới tấm bìa 7 cm. Muốn mặt đồng hồ vừa chạm mép dưới, đường kính phải bằng bao nhiêu?', 'Lan draws a round clock face on a card. Its centre O is 7 cm from the bottom edge. For the clock face to just touch that edge, what must its diameter be?'),
            options: options([
              ['14 cm', '14 cm', 'Đúng. Con đã đổi từ bán kính sang đường kính.', 'Right. You changed from the radius to the diameter.'],
              ['7 cm', '7 cm', 'Con vẽ thử hình tròn ấy. Từ tâm tới mép hình tròn có đủ 7 cm không?', 'Try drawing that circle. Is it really 7 cm from its centre to its edge?'],
              ['3,5 cm', '3.5 cm', 'Hình tròn này nhỏ quá, mép của nó còn cách mép bìa xa. Con xem lại độ dài nào phải bằng 7 cm.', 'This circle is too small; it stays far from the edge. Check which length must be 7 cm.']
            ]),
            explain: q('Vừa chạm nghĩa là mép dưới tiếp xúc với đường tròn, nên R = d = 7 cm. Đường kính là 2 · 7 = 14 cm.', 'Just touching means that the edge is tangent to the circle, so R = d = 7 cm. The diameter is 2 · 7 = 14 cm.')
          }
        ]
      },

      apply: {
        intro: q('Con dùng tiếp tuyến để chọn nắp bịt ống, xét đường đi của tàu và giải thích tầm nhìn ra biển.', 'Use tangents to choose a pipe cap, check a ship route and explain how far you can see at sea.'),
        questions: [
          {
            id: 'm9lc-a1', type: 'mcq', kind: 'real-world',
            figure: { svg: picGauge, alt: q('Thước chữ V mở 60° ôm ống tròn tâm O, hai cạnh tiếp xúc tại A và B, OM = 18 cm.', 'A V gauge opening 60° holds a round pipe with centre O; its arms are tangent at A and B; OM = 18 cm.') },
            prompt: q('Thước chữ V mở góc 60° ôm sát một ống tròn. Hai cạnh thước tiếp xúc với ống tại A, B và gặp nhau tại M, OM = 18 cm. Chọn nắp bịt bán kính nào cho vừa ống?', 'A V gauge with a 60° opening holds a round pipe. Its arms are tangent at A and B and meet at M, OM = 18 cm. Which cap radius fits the pipe?'),
            options: options([
              ['9 cm', '9 cm', 'Đúng. Bán kính là cạnh đối diện góc 30° trong tam giác vuông.', 'Right. The radius is opposite the 30° angle in a right triangle.'],
              ['9√3 cm', '9√3 cm', 'Con đã tính một cạnh góc vuông của tam giác OAM. Cạnh ấy nối M với A hay nối O với A?', 'You found one leg of triangle OAM. Does that leg join M to A or O to A?'],
              ['18 cm', '18 cm', 'Nếu bán kính dài bằng OM thì M nằm ngay trên ống. Con nhìn lại hình.', 'If the radius were as long as OM, M would be on the pipe. Look at the picture again.']
            ]),
            explain: q('MO chia đôi góc 60° nên góc AMO = 30°. Tam giác OAM vuông tại A, vậy OA = OM · sin 30° = 18 · 0,5 = 9 cm.', 'MO bisects the 60° angle, so angle AMO = 30°. Triangle OAM has a right angle at A, so OA = OM · sin 30° = 18 · 0.5 = 9 cm.')
          },
          {
            id: 'm9lc-a2', type: 'mcq', kind: 'real-world',
            figure: { svg: picReef, alt: q('Tam giác POQ vuông tại O, OP = 3 km, OQ = 4 km, tàu đi thẳng trên PQ.', 'Triangle POQ with a right angle at O, OP = 3 km, OQ = 4 km; the ship goes straight along PQ.') },
            prompt: q('Quanh phao O có đá ngầm trong vòng bán kính 2 km. Tàu định chạy thẳng từ P đến Q. Biết OP = 3 km, OQ = 4 km, góc POQ = 90°. Tàu có vào vùng đá ngầm không?', 'Around buoy O there are hidden rocks within a radius of 2 km. A ship plans to go straight from P to Q. OP = 3 km, OQ = 4 km and angle POQ = 90°. Does the ship enter the rocky area?'),
            options: options([
              ['Không, tàu luôn ở ngoài vùng đá ngầm', 'No, the ship always stays outside the area', 'Đúng. Chỗ gần phao nhất trên đường đi vẫn xa hơn 2 km.', 'Right. Even the nearest place on the route is more than 2 km from the buoy.'],
              ['Có, tàu đi xuyên qua vùng đá ngầm', 'Yes, the ship goes through the area', 'Con tính khoảng cách từ O đến PQ rồi so với 2 km. Gợi ý: viết diện tích tam giác POQ theo hai cách.', 'Work out the distance from O to PQ and compare it with 2 km. Hint: write the area of triangle POQ in two ways.'],
              ['Tàu vừa chạm mép vùng ở một điểm', 'The ship just touches the edge at one point', 'Muốn vừa chạm thì khoảng cách từ O đến PQ phải đúng 2 km. Con đã tính khoảng cách ấy chưa?', 'To just touch, the distance from O to PQ must be exactly 2 km. Have you worked it out?']
            ]),
            explain: q('PQ = √(3² + 4²) = 5 km. Kẻ OH vuông góc với PQ, viết diện tích theo hai cách: OH · 5 = 3 · 4, nên OH = 2,4 km. Vì 2,4 > 2 nên đường tàu không gặp vùng đá ngầm.', 'PQ = √(3² + 4²) = 5 km. Draw OH perpendicular to PQ and write the area in two ways: OH · 5 = 3 · 4, so OH = 2.4 km. Since 2.4 > 2, the route misses the rocky area.')
          },
          {
            id: 'm9lc-a3', type: 'open', kind: 'real-world',
            figure: { svg: picSight, alt: q('Trái Đất là đường tròn tâm O, mắt ở M, tia nhìn xa nhất chạm mặt đất tại A. Hình vẽ không theo tỉ lệ.', 'The Earth as a circle with centre O, the eye at M, the farthest sight line touching the ground at A. Not drawn to scale.') },
            prompt: q('Coi Trái Đất là đường tròn (O; R), mắt ở điểm M, tia nhìn xa nhất là tiếp tuyến MA. Vì sao đứng trên đỉnh hải đăng nhìn được xa hơn đứng dưới bãi biển?', 'Treat the Earth as circle (O; R), with the eye at M and the farthest sight line as tangent MA. Why can you see farther from the top of a lighthouse than from the beach?'),
            points: [
              q('MA là tiếp tuyến tại A nên OA vuông góc với MA.', 'MA is a tangent at A, so OA is perpendicular to MA.'),
              q('Dùng định lí Pythagore: MA² = OM² − R².', 'Uses the Pythagorean theorem: MA² = OM² − R².'),
              q('R không đổi, lên cao thì OM dài hơn, nên MA dài hơn.', 'R stays the same; higher up OM is longer, so MA is longer.')
            ],
            model: q('MA là tiếp tuyến tại A nên tam giác OAM vuông tại A. Theo định lí Pythagore, MA² = OM² − OA² = OM² − R². Trái Đất không đổi nên R giữ nguyên. Lên đỉnh hải đăng thì mắt xa tâm O hơn, OM dài ra, vì vậy MA cũng dài ra. MA chính là tầm nhìn xa nhất.',
              'MA is a tangent at A, so triangle OAM has a right angle at A. By the Pythagorean theorem, MA² = OM² − OA² = OM² − R². The Earth does not change, so R stays the same. At the top of the lighthouse the eye is farther from O, so OM is longer and MA is longer too. MA is the farthest distance you can see.'),
            explain: q('Góc vuông ở tiếp điểm cho phép tính tầm nhìn: MA² = OM² − R². OM càng lớn thì MA càng lớn.', 'The right angle at the point of tangency lets us work out the view: MA² = OM² − R². The larger OM is, the larger MA is.')
          }
        ],
        mission: q('Đặt một nắp chai tròn vào góc hộp giấy hình hộp chữ nhật, cho nắp chạm cả hai thành hộp. Đo từ góc hộp đến chỗ nắp chạm thành, rồi đo đường kính nắp. Con tìm xem hai số đo liên hệ thế nào và giải thích.',
          'Put a round bottle cap in the corner of a rectangular cardboard box so that it touches both sides. Measure from the corner to the point where the cap touches a side, then measure the diameter of the cap. Find how the two measures are related and explain why.')
      },

      review: {
        cards: [
          { id: 'r-lc-cases', front: q('Nêu 3 vị trí tương đối của đường thẳng a và (O; R) theo d = OH.', 'State the 3 relative positions of line a and (O; R) by d = OH.'), back: q('d < R: cắt nhau (2 điểm); d = R: tiếp xúc (1 điểm); d > R: không giao nhau (0 điểm).', 'd < R: secant (2 pts); d = R: tangent (1 pt); d > R: disjoint (0 pts).'), figure: { svg: picSummary, alt: q('Ba vị trí ứng với d < R, d = R, d > R.', 'Three positions for d < R, d = R and d > R.') } },
          { id: 'r-lc-test', front: q('Dấu hiệu nhận biết đường thẳng a là tiếp tuyến của (O; R)?', 'What is the test for line a to be tangent to (O; R)?'), back: q('Đường thẳng đi qua một điểm H trên (O) và vuông góc với bán kính OH tại H.', 'Passes through a point H on (O) and is perpendicular to radius OH at H.'), figure: { svg: picWheel, alt: q('Mặt đường vuông góc với nan hoa OH tại H.', 'The road is perpendicular to spoke OH at H.') } },
          { id: 'r-lc-two', front: q('Ba tính chất của hai tiếp tuyến MA, MB cắt nhau tại M?', 'Three properties of two tangents MA, MB meeting at M?'), back: q('MA = MB; MO là phân giác góc AMB; OM là phân giác góc AOB.', 'MA = MB; MO bisects ∠AMB; OM bisects ∠AOB.'), figure: { svg: pair('result'), alt: q('Hai tiếp tuyến MA, MB cắt nhau tại M.', 'Two tangents MA and MB meeting at M.') } },
          { id: 'r-lc-bisect', front: q('MA, MB là hai tiếp tuyến của (O), A và B là tiếp điểm. Đường thẳng OM và dây AB có quan hệ gì?', 'MA and MB are tangents to (O) at A and B. How are line OM and chord AB related?'), back: q('OM là đường trung trực của AB (OM ⊥ AB tại trung điểm của AB).', 'OM is the perpendicular bisector of AB (OM ⊥ AB at the midpoint of AB).'), figure: { svg: pair('mid'), alt: q('OM vuông góc với AB tại trung điểm của AB.', 'OM is perpendicular to AB at its midpoint.') } },
          { id: 'r-lc-pyth', front: q('Hệ thức Pythagore gắn với tiếp tuyến MA tại A của (O; R)?', 'Pythagorean relation for tangent MA at A of (O; R)?'), back: q('Vì OA ⊥ MA nên OM² = OA² + MA² = R² + MA².', 'Since OA ⊥ MA, OM² = OA² + MA² = R² + MA².'), figure: { svg: picSight, alt: q('Tiếp tuyến MA, bán kính OA và đoạn OM.', 'Tangent MA, radius OA and segment OM.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
