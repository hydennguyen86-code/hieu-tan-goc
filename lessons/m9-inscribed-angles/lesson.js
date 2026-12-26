/* [GPT] Đợt 7. Hình và câu hỏi tự soạn. */
/* Added 12/12/2026 (Tự soạn theo SGK Toán 9 Kết nối tri thức, tập hai, Bài 27 "Góc nội tiếp"; words and pictures our own).
 * v7: every point is placed on its circle from its angle, so each drawn angle has the size it is said to have
 * (measured again from the coordinates by tests/m9-inscribed-angles.test.js). */
(function (root) {
  'use strict';
  var S = root.KL.svg, card = S.card;
  var INK = '#1e293b', ORANGE = '#c2410c', BLUE = '#0369a1', GREY = '#64748b', GREEN = '#166534', PURPLE = '#6d28d9';

  function q(vi, en) { return { vi: vi, en: en }; }
  function r2(v) { return Math.round(v * 100) / 100; }
  /* ---------- drawing helpers: a point is [x, y]; degrees from 3 o'clock, counter-clockwise ---------- */
  function on(c, r, deg) { var a = deg * Math.PI / 180; return [c[0] + r * Math.cos(a), c[1] - r * Math.sin(a)]; }
  function xy(p) { return r2(p[0]) + ',' + r2(p[1]); }
  function lab(x, y, vi, en, fill, anchor) { return S.t(r2(x), r2(y), vi, en, { size: 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function ring(c, r) { return '<circle class="ring" cx="' + r2(c[0]) + '" cy="' + r2(c[1]) + '" r="' + r + '" fill="none" stroke="' + GREY + '" stroke-width="3"/>'; }
  /** The arc from a0 to a1, counter-clockwise, drawn thick. */
  function arc(c, r, a0, a1, color) { return '<path class="arc" d="' + S.arcPath(c[0], c[1], r, a0, a1) + '" fill="none" stroke="' + (color || ORANGE) + '" stroke-width="8"/>'; }
  function dot(p, color) { return '<circle class="dot" cx="' + r2(p[0]) + '" cy="' + r2(p[1]) + '" r="5" fill="' + (color || INK) + '"/>'; }
  function seg(a, b, color, cls, dash) { return '<line class="' + cls + '" x1="' + r2(a[0]) + '" y1="' + r2(a[1]) + '" x2="' + r2(b[0]) + '" y2="' + r2(b[1]) + '" stroke="' + color + '" stroke-width="3"' + (dash ? ' stroke-dasharray="7 5"' : '') + '/>'; }
  /** The two sides of angle a-v-b as one line. */
  function sides(a, v, b, color, cls, dash) { return '<polyline class="' + cls + '" points="' + [a, v, b].map(xy).join(' ') + '" fill="none" stroke="' + color + '" stroke-width="3" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function toward(v, p, r) { var l = Math.hypot(p[0] - v[0], p[1] - v[1]); return [v[0] + (p[0] - v[0]) / l * r, v[1] + (p[1] - v[1]) / l * r]; }
  /** Small arc that marks angle a-v-b. */
  function ang(v, a, b, color, r) {
    var turn = (a[0] - v[0]) * (b[1] - v[1]) - (a[1] - v[1]) * (b[0] - v[0]);
    r = r || 22;
    return '<path class="ang" d="M' + xy(toward(v, a, r)) + ' A' + r + ',' + r + ' 0 0 ' + (turn > 0 ? 1 : 0) + ' ' + xy(toward(v, b, r)) + '" fill="none" stroke="' + color + '" stroke-width="4"/>';
  }
  /** Right-angle mark at v. */
  function sq(v, a, b, color) { var m = toward(v, a, 14), n = toward(v, b, 14); return '<path class="sq" d="M' + xy(m) + ' L' + xy([m[0] + n[0] - v[0], m[1] + n[1] - v[1]]) + ' L' + xy(n) + '" fill="none" stroke="' + color + '" stroke-width="2.5"/>'; }
  /** A letter outside the circle beside the point at deg. */
  function name(c, r, deg, s, color) { var p = on(c, r + 24, deg); return same(p[0], p[1] + 8, s, color); }

  /* Hook: the goal AB and three players on one circle through both posts (minor arc AB = 68°, so each sees 34°). */
  var HK = { c: [200, 188], r: 104, a: 124, b: 56, at: [214, 270, 350] };
  var picHook = (function () {
    var A = on(HK.c, HK.r, HK.a), B = on(HK.c, HK.r, HK.b), col = [BLUE, PURPLE, ORANGE], dash = ['', '9 5', '3 5'];
    var P = HK.at.map(function (d) { return on(HK.c, HK.r, d); });
    return card('<rect x="8" y="' + r2(A[1]) + '" width="384" height="' + r2(328 - A[1]) + '" fill="#dcfce7"/>' +
      '<path d="M' + xy(A) + ' V68 H' + r2(B[0]) + ' V' + r2(B[1]) + '" fill="none" stroke="' + GREY + '" stroke-width="2" stroke-dasharray="4 4"/>' +
      ring(HK.c, HK.r) + P.map(function (p, i) { return sides(A, p, B, col[i], 'see', dash[i]); }).join('') + seg(A, B, INK, 'goal') + [A, B].map(function (p) { return dot(p); }).join('') + P.map(function (p, i) { return dot(p, col[i]); }).join('') +
      lab(200, 30, 'Khung thành', 'Goal', INK) + same(A[0] - 22, A[1] - 9, 'A') + same(B[0] + 22, B[1] - 9, 'B') + ['C', 'D', 'E'].map(function (s, i) { return name(HK.c, HK.r, HK.at[i], s, col[i]); }).join(''), 338);
  })();

  /* Chain 1: a central angle and an inscribed angle. */
  var picKinds = (function () {
    var L = [100, 106], M = [300, 106], r = 64, a = [on(L, r, 322), on(L, r, 218)], b = [on(M, r, 318), on(M, r, 214)], C = on(M, r, 80);
    return card(ring(L, r) + sides(a[1], L, a[0], PURPLE, 'central') + ang(L, a[1], a[0], PURPLE, 20) + dot(L, PURPLE) + same(100, 92, 'O', PURPLE) + dot(a[0]) + dot(a[1]) + name(L, r, 218, 'A') + name(L, r, 322, 'B') +
      ring(M, r) + sides(b[1], C, b[0], BLUE, 'insc') + ang(C, b[1], b[0], BLUE, 20) + dot(C, BLUE) + dot(b[0]) + dot(b[1]) + name(M, r, 80, 'C', BLUE) + name(M, r, 214, 'A') + name(M, r, 318, 'B') +
      lab(100, 214, 'Góc ở tâm', 'Central angle', PURPLE) + lab(300, 214, 'Góc nội tiếp', 'Inscribed angle', BLUE), 252);
  })();

  /* Chain 2 and key point 1: the arc inside the angle. */
  function inscribed(note) {
    var c = [200, 126], r = 88, A = on(c, r, 208), B = on(c, r, 312), C = on(c, r, 104);
    return card(ring(c, r) + arc(c, r, 208, 312) + sides(A, C, B, BLUE, 'insc') + ang(C, A, B, BLUE) + dot(A) + dot(B) + dot(C, BLUE) + name(c, r + 3, 208, 'A') + name(c, r + 3, 312, 'B') + name(c, r, 104, 'C', BLUE) + note, 284);
  }
  var picCut = inscribed(lab(200, 252, 'Cung bị chắn', 'Intercepted arc', ORANGE));
  var picRule1 = inscribed(lab(200, 252, 'Góc nội tiếp', 'Inscribed angle', BLUE));

  /* check-vertex: vertex inside the circle, on the circle, outside the circle. */
  var picThree = (function () {
    var r = 52, out = '';
    [[66, 74], [200, 74], [334, 74]].forEach(function (c, i) {
      var v = i === 0 ? on(c, 24, 60) : i === 1 ? on(c, r, 290) : on(c, 96, 250), a = i === 0 ? on(c, r, 190) : i === 1 ? on(c, r, 196) : on(c, r, 126), b = i === 0 ? on(c, r, 300) : i === 1 ? on(c, r, 28) : on(c, r, 40);
      out += ring(c, r) + sides(a, v, b, '#b91c1c', 'opt') + ang(v, a, b, '#b91c1c', 18) + dot(v, '#b91c1c') + lab(c[0], 206, 'Hình ' + (i + 1), 'Picture ' + (i + 1));
    });
    return card(out, 244);
  })();

  /* Chain 3 and 4: side CB goes through O; arc AB = 72°. */
  function isosceles(second) {
    var c = [200, 128], r = 92, A = on(c, r, 72), B = on(c, r, 0), C = on(c, r, 180);
    function tick(a, b) { var m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], u = toward(a, b, 1), n = [-(u[1] - a[1]) * 8, (u[0] - a[0]) * 8]; return seg([m[0] - n[0], m[1] - n[1]], [m[0] + n[0], m[1] + n[1]], GREEN, 'tick'); }
    return card(ring(c, r) + (second ? arc(c, r, 0, 72) : '') + sides(A, C, B, BLUE, 'insc') + seg(c, A, PURPLE, 'radius') + tick(c, A) + tick(c, C) + ang(C, A, B, BLUE, 30) + ang(A, C, c, BLUE, 30) +
      (second ? ang(c, A, B, PURPLE, 22) + ang(c, A, B, PURPLE, 30) : '') + dot(c, PURPLE) + dot(A) + dot(B) + dot(C, BLUE) + same(200, 160, 'O', PURPLE) + name(c, r + 3, 72, 'A') + name(c, r + 3, 0, 'B') + name(c, r, 180, 'C', BLUE) +
      (second ? same(200, 262, '∠AOB = ∠A + ∠C', PURPLE) : same(200, 262, 'OA = OC', GREEN)), 278);
  }

  /* Chain 5: the diameter CD splits the angle, or leaves a smaller one to take away. */
  var picSplit = (function () {
    var r = 68, out = '';
    [[[100, 112], 218, 316, 90], [[292, 112], 288, 346, 90]].forEach(function (k, i) {
      var c = k[0], A = on(c, r, k[1]), B = on(c, r, k[2]), C = on(c, r, k[3]), D = on(c, r, k[3] + 180);
      out += ring(c, r) + sides(A, C, B, BLUE, 'insc') + seg(C, D, GREY, 'diam', true) + dot(c, PURPLE) + dot(A) + dot(B) + dot(C, BLUE) + dot(D, GREY) + name(c, r, k[3], 'C', BLUE) + name(c, r, k[2], 'B') +
        (i ? same(D[0] - 8, D[1] + 30, 'D', GREY) + same(A[0] + 14, A[1] + 30, 'A') : name(c, r, k[1], 'A') + name(c, r, 270, 'D', GREY)) + lab(c[0], 244, i ? 'Trừ' : 'Cộng', i ? 'Subtract' : 'Add', PURPLE);
    });
    return card(out, 282);
  })();

  /* Chain 6, key point 2: arc 80°, central angle 80°, inscribed angle 40°. */
  var picHalf = (function () {
    var c = [200, 162], r = 120, A = on(c, r, 230), B = on(c, r, 310), C = on(c, r, 90);
    return card(ring(c, r) + arc(c, r, 230, 310) + sides(A, c, B, PURPLE, 'central') + sides(A, C, B, BLUE, 'insc') + ang(c, A, B, PURPLE, 20) + ang(C, A, B, BLUE, 24) + dot(c, PURPLE) + dot(A) + dot(B) + dot(C, BLUE) +
      same(203, 216, '80°', PURPLE) + same(203, 143, '40°', BLUE) + same(200, 316, '80°', ORANGE) + name(c, r + 3, 230, 'A') + name(c, r + 3, 310, 'B') + name(c, r, 90, 'C', BLUE), 332);
  })();

  /* Chain 7, key point 3: the three angles of the opening picture stand on the same arc. */
  var picSame = (function () {
    var c = [200, 140], r = 98, A = on(c, r, 124), B = on(c, r, 56), col = [BLUE, PURPLE, GREEN], dash = ['', '9 5', '3 5'];
    return card(ring(c, r) + arc(c, r, 56, 124) + HK.at.map(function (d, i) { var p = on(c, r, d); return sides(A, p, B, col[i], 'insc', dash[i]) + ang(p, A, B, col[i], 26) + dot(p, col[i]) + name(c, r, d, 'CDE'[i], col[i]); }).join('') + dot(A) + dot(B) + name(c, r + 3, 124, 'A') + name(c, r + 3, 56, 'B'), 284);
  })();

  /* Chain 8: the same A and B; the arc without C changes when C changes side. */
  var picSwap = (function () {
    var r = 68, out = '';
    [[100, 114], [300, 114]].forEach(function (c, i) {
      var A = on(c, r, 208), B = on(c, r, 332), C = on(c, r, i ? 262 : 78);
      out += ring(c, r) + (i ? arc(c, r, -28, 208) : arc(c, r, 208, 332)) + sides(A, C, B, BLUE, 'insc') + ang(C, A, B, BLUE, 18) + dot(A) + dot(B) + dot(C, BLUE) + name(c, r + 3, 208, 'A') + name(c, r + 3, 332, 'B') + name(c, r + 3, i ? 262 : 78, 'C', BLUE) +
        lab(c[0], 246, i ? 'Cung lớn' : 'Cung nhỏ', i ? 'Major arc' : 'Minor arc', ORANGE);
    });
    return card(out, 282);
  })();

  /* Chain 9, key point 4: AB through O, two places for the vertex. */
  var picSemi = (function () {
    var c = [200, 128], r = 94, A = on(c, r, 180), B = on(c, r, 0), C = on(c, r, 118), D = on(c, r, 38);
    return card(ring(c, r) + arc(c, r, 180, 360) + sides(A, C, B, BLUE, 'insc') + sides(A, D, B, GREEN, 'insc', '9 5') + seg(A, B, INK, 'diam') + sq(C, A, B, BLUE) + sq(D, A, B, GREEN) + dot(c, PURPLE) + dot(A) + dot(B) + dot(C, BLUE) + dot(D, GREEN) +
      same(200, 160, 'O', PURPLE) + name(c, r + 3, 180, 'A') + name(c, r + 3, 0, 'B') + name(c, r, 118, 'C', BLUE) + name(c, r, 38, 'D', GREEN) + same(200, 206, '180°', ORANGE), 242);
  })();

  /* Summary: the two angles on one arc. */
  var picMap = (function () {
    var c = [200, 128], r = 88, A = on(c, r, 224), B = on(c, r, 316), C = on(c, r, 90);
    return card(ring(c, r) + arc(c, r, 224, 316) + sides(A, c, B, PURPLE, 'central') + sides(A, C, B, BLUE, 'insc') + ang(c, A, B, PURPLE, 20) + ang(C, A, B, BLUE, 24) + dot(c, PURPLE) + dot(A) + dot(B) + dot(C, BLUE) + name(c, r + 3, 224, 'A') + name(c, r + 3, 316, 'B') + name(c, r, 90, 'C', BLUE) + same(200, 110, 'O', PURPLE) +
      lab(200, 258, 'Góc ở tâm = cung nhỏ AB', 'Central angle = minor arc AB', PURPLE) + lab(200, 312, 'Góc nội tiếp = cung AB : 2', 'Inscribed angle = arc AB ÷ 2', BLUE), 348);
  })();

  /* vertex: CA cuts the circle, ray Cx only touches it at C. */
  var picTouch = (function () {
    var c = [168, 116], r = 86, C = on(c, r, 270), A = on(c, r, 28), X = [356, C[1]];
    return card(ring(c, r) + sides(A, C, X, '#b91c1c', 'touch') + ang(C, A, X, '#b91c1c', 26) + dot(c, PURPLE) + dot(A) + dot(C, '#b91c1c') + same(c[0], c[1] - 14, 'O', PURPLE) + name(c, r, 28, 'A') + same(C[0], C[1] + 32, 'C', '#b91c1c') + same(X[0] + 16, X[1] + 7, 'x', '#b91c1c'), 246);
  })();

  /* same-arc: a clock face, one hour = 30° of arc. */
  var picClock = (function () {
    var c = [200, 146], r = 92, out = ring(c, r);
    function h(n) { return 90 - 30 * n; }
    out += sides(on(c, r, h(1)), on(c, r, h(8)), on(c, r, h(3)), BLUE, 'old') + sides(on(c, r, h(4)), on(c, r, h(8)), on(c, r, h(6)), ORANGE, 'new', '9 5');
    for (var n = 1; n <= 12; n++) out += dot(on(c, r, h(n)), n === 8 ? BLUE : INK) + same(on(c, r + 31, h(n))[0], on(c, r + 31, h(n))[1] + 8, String(n), n === 1 || n === 3 || n === 8 ? BLUE : n === 4 || n === 6 ? ORANGE : INK);
    return card(out, 294);
  })();

  /* half: central angle 96°. */
  var picSteps = (function () {
    var c = [200, 128], r = 92, A = on(c, r, 222), B = on(c, r, 318), C = on(c, r, 64);
    return card(ring(c, r) + sides(A, c, B, PURPLE, 'central') + sides(A, C, B, BLUE, 'insc') + ang(c, A, B, PURPLE, 20) + dot(c, PURPLE) + dot(A) + dot(B) + dot(C, BLUE) + same(200, 180, '96°', PURPLE) + same(224, 121, 'O', PURPLE) + name(c, r, 222, 'A') + name(c, r, 318, 'B') + name(c, r, 64, 'C', BLUE), 254);
  })();

  /* move-vertex: minor arc AB = 100° at the bottom, C on the major arc, C′ on the minor arc. */
  var picMove = (function () {
    var c = [200, 128], r = 90, A = on(c, r, 220), B = on(c, r, 320), C = on(c, r, 96), D = on(c, r, 274);
    return card(ring(c, r) + sides(A, C, B, GREY, 'old', '7 5') + sides(A, D, B, BLUE, 'new') + dot(A) + dot(B) + dot(C, GREY) + dot(D, BLUE) + name(c, r, 220, 'A') + name(c, r, 320, 'B') + name(c, r, 96, 'C', GREY) + name(c, r, 274, 'C′', BLUE) + same(D[0] - 2, D[1] - 22, '?', BLUE) +
      lab(200, 288, 'Cung nhỏ AB: 100°', 'Minor arc AB: 100°', INK), 324);
  })();

  /* diameter: a round stage, AB = 25 m, AC = 7 m, drawn to scale (8 units for 1 m). */
  var picStage = (function () {
    var c = [200, 128], r = 100, A = on(c, r, 180), B = on(c, r, 0), C = on(c, r, 180 - 2 * Math.asin(7 / 25) * 180 / Math.PI);
    return card('<circle class="ring" cx="200" cy="128" r="100" fill="#fef3c7" stroke="#92400e" stroke-width="3"/>' + seg(A, B, INK, 'ab') + seg(A, C, BLUE, 'ac') + seg(C, B, ORANGE, 'cb', true) + dot(A) + dot(B) + dot(C, BLUE) +
      same(200, 160, '25 m') + same(80, 100, '7 m', BLUE, 'end') + same(226, 86, '?', ORANGE) + same(A[0] - 22, A[1] + 12, 'A') + same(B[0] + 22, B[1] + 12, 'B') + name(c, r, 147, 'C', BLUE), 246);
  })();

  /* arc: a round room seen from above, one camera on the wall with a 65° view. */
  var picRoom = (function () {
    var c = [256, 118], r = 92, C = on(c, r, 200), a = on(c, r, -48), b = on(c, r, 82);
    return card('<path class="seen" d="M' + xy(C) + ' L' + xy(a) + ' A92,92 0 0 0 ' + xy(b) + ' Z" fill="#e0f2fe"/><circle class="ring" cx="256" cy="118" r="92" fill="none" stroke="' + INK + '" stroke-width="6"/>' + sides(a, C, b, BLUE, 'view') + ang(C, a, b, BLUE, 26) + dot(C, BLUE) + same(234, 138, '65°', BLUE) + lab(148, 156, 'Máy quay', 'Camera', BLUE, 'end'), 232);
  })();

  /* set square: right angle at C on the rim, its edges cross the rim at A and B. CA and CB are not equal. */
  var picSquare = (function () {
    var c = [200, 134], r = 92, C = on(c, r, 128), A = on(c, r, 190), B = on(c, r, 10), P = toward(C, A, 128), Q = toward(C, B, 218);
    return card('<circle class="ring" cx="200" cy="134" r="92" fill="#fef3c7" stroke="#92400e" stroke-width="4"/><polygon class="square" points="' + [C, P, Q].map(xy).join(' ') + '" fill="#bfdbfe" fill-opacity="0.55" stroke="' + BLUE + '" stroke-width="3" stroke-linejoin="round"/>' + sq(C, A, B, INK) +
      seg(A, B, ORANGE, 'ab') + dot(A) + dot(B) + dot(C) + same(A[0] - 24, A[1] + 4, 'A') + same(B[0] + 22, B[1] - 6, 'B') + name(c, r, 128, 'C'), 256);
  })();

  root.KL.registerLesson({
    id: 'm9-inscribed-angles',
    version: 7,
    minutes: 25,
    summary: q('Đứng ở đâu trên vòng tròn thì nhìn khung thành rộng nhất? Con đoán, xem góc và cung rồi tìm lí do.', 'Where on the circle do you see the goal under the widest angle? Guess, look at the angle and the arc, then find the reason.'),
    terms: [
      { vi: 'góc ở tâm', en: 'central angle', note: q('góc có đỉnh ở tâm đường tròn', 'an angle with its vertex at the centre of the circle') },
      { vi: 'cung bị chắn', en: 'intercepted arc', note: q('cung nằm bên trong góc', 'the arc inside the angle') },
      { vi: 'góc nội tiếp', en: 'inscribed angle', note: q('góc có đỉnh trên đường tròn, hai cạnh chứa hai dây cung', 'an angle with its vertex on the circle and sides that contain two chords') }
    ],
    "videos": [
      {
        "kind": "video",
        "lang": "vi",
        "source": "Học trực tuyến OLM",
        "verified": "2026-12-16",
        "title": {
          "vi": "Luyện tính góc và vận dụng góc nội tiếp đường tròn",
          "en": "Practice finding inscribed angles in circles"
        },
        "url": "https://www.youtube.com/watch?v=MoSEvwki3dE"
      },
      {
        "kind": "video",
        "lang": "vi",
        "source": "Học trực tuyến OLM",
        "verified": "2026-12-16",
        "title": {
          "vi": "Góc nội tiếp bằng nửa góc ở tâm và góc chắn nửa tròn",
          "en": "Inscribed angle theorem and right angle in semicircle"
        },
        "url": "https://www.youtube.com/watch?v=INEyc42u1Fs"
      },
      {
        "kind": "video",
        "lang": "vi",
        "source": "Học trực tuyến OLM",
        "verified": "2026-12-16",
        "title": {
          "vi": "Nhận biết góc ở tâm và cung bị chắn trên đường tròn",
          "en": "Central angles and intercepted arcs in a circle"
        },
        "url": "https://www.youtube.com/watch?v=6mmk_TSekH4"
      },
      {
        "kind": "search",
        "lang": "en",
        "source": "YouTube",
        "title": {
          "vi": "Góc ở tâm và góc nội tiếp",
          "en": "Central and inscribed angles"
        },
        "url": "https://www.youtube.com/results?search_query=Central%20and%20inscribed%20angles"
      }
    ],
    steps: {
      hook: {
        scenario: q('Ba bạn C, D, E đứng trên cùng một vòng tròn đi qua hai chân cột A và B. D đứng chính giữa, trước khung thành. E đứng chếch về phía cột B.',
          'C, D and E stand on one circle that passes through the two goalposts A and B. D is right in front of the goal. E is off to one side, near post B.'),
        figure: { svg: picHook, alt: q('Sân bóng nhìn từ trên xuống. Khung thành AB nằm trên một vòng tròn, ba bạn đứng ở ba chỗ khác nhau trên vòng ấy.', 'A football pitch from above. Goal AB is on a circle, and three players stand at three places on that circle.') },
        prompt: q('Từ chỗ mỗi bạn, kẻ hai đường tới A và B. Góc của bạn nào rộng nhất?', 'From each player, draw lines to A and B. Whose angle is the widest?'),
        options: [
          { text: q('Không ai cả, ba góc bằng nhau', 'Nobody’s, the three are equal') },
          { text: q('Bạn D, vì đứng chính giữa', 'D’s, because D is in the middle') },
          { text: q('Bạn E, vì đứng gần cột nhất', 'E’s, because E is nearest a post') }
        ],
        answer: 0,
        reveal: q('D ở chính giữa nhưng lùi xa khung thành. E ở gần cột nhưng lại nhìn chéo. Hai điều ấy bù nhau vừa khéo nên ba góc bằng nhau. Lí do nằm ở cung AB mà cả ba góc cùng ôm lấy.',
          'D is in the middle but far from the goal. E is near a post but looks from the side. The two effects cancel exactly, so the three angles are equal. The reason is arc AB, which all three angles take in.')
      },

      explore: {
        intro: q('Con đoán trước, hình mới hiện góc và cung. Mỗi hình chỉ tính lần đoán đầu tiên. Sau mỗi lần đoán, con so góc với cung tô cam để tìm quy luật.',
          'Guess first, then the picture shows the angle and the arc. Only the first guess of each case counts. After each guess, compare the angle with the orange arc and look for a rule.'),
        widget: 'm9-inscribed-angles/arc-lab',
        tasks: [
          { id: 'move', auto: true, text: q('Mở **Dời đỉnh C**. Đoán đúng ngay lần đầu ở 4 hình khác nhau.', 'Open **Move vertex C**. Guess right the first time in 4 different cases.') },
          { id: 'diameter', auto: true, text: q('Mở **Nhọn, vuông hay tù?** Đoán đúng ngay lần đầu ở 4 hình khác nhau.', 'Open **Acute, right or obtuse?** Guess right the first time in 4 different cases.') }
        ]
      },

      why: {
        blocks: [
          { type: 'chain', items: [
            { svg: picKinds, alt: q('Bên trái, góc AOB có đỉnh ở tâm O. Bên phải, góc ACB có đỉnh C trên đường tròn.', 'On the left, angle AOB has its vertex at the centre O. On the right, angle ACB has its vertex C on the circle.'),
              text: q('Góc ở tâm có đỉnh là O. **Góc nội tiếp** có đỉnh trên đường tròn và hai cạnh chứa hai dây cung.', 'A central angle has its vertex at O. An **inscribed angle** has its vertex on the circle and its sides contain two chords.') },
            { svg: picCut, alt: q('Góc ACB và phần cung AB nằm bên trong góc được tô đậm.', 'Angle ACB with the part of the circle inside the angle drawn thick.'),
              text: q('Cung nằm bên trong góc là **cung bị chắn**. Nó nối A với B mà không đi qua đỉnh C.', 'The arc inside the angle is the **intercepted arc**. It joins A to B without passing through vertex C.') }
          ] },
          { type: 'check', question: {
            id: 'check-vertex', type: 'mcq', kind: 'explain',
            figure: { svg: picThree, alt: q('Ba đường tròn, mỗi đường tròn có một góc đỏ. Đỉnh của ba góc nằm ở ba chỗ khác nhau.', 'Three circles, each with a red angle. The three vertices are in three different places.') },
            prompt: q('Góc đỏ ở hình nào là góc nội tiếp?', 'In which picture is the red angle an inscribed angle?'),
            options: [
              { text: q('Hình 2', 'Picture 2'), correct: true, feedback: q('Đỉnh nằm trên đường tròn, hai cạnh chứa hai dây.', 'The vertex is on the circle and both sides contain chords.') },
              { text: q('Hình 1', 'Picture 1'), feedback: q('Con nhìn đỉnh của góc này. Nó còn cách đường tròn một khoảng ở phía trong.', 'Look at this vertex. There is still a gap between it and the circle, on the inside.') },
              { text: q('Hình 3', 'Picture 3'), feedback: q('Hai cạnh có cắt đường tròn, nhưng đỉnh nằm ở đâu? Con xem lại định nghĩa.', 'The sides do cut the circle, but where is the vertex? Check the definition again.') }
            ],
            explain: q('Góc ở Hình 1 có đỉnh ở trong, góc ở Hình 3 có đỉnh ở ngoài đường tròn nên đều không phải góc nội tiếp.', 'In Picture 1 the vertex is inside the circle and in Picture 3 it is outside, so neither is an inscribed angle.')
          } },
          { type: 'chain', items: [
            { svg: isosceles(false), alt: q('Cạnh CB đi qua tâm O. Hai đoạn OA và OC có vạch bằng nhau.', 'Side CB passes through the centre O. Segments OA and OC carry equal marks.'),
              text: q('Xét lúc cạnh CB đi qua O. OA = OC nên tam giác OAC cân, hai góc ở A và C bằng nhau.', 'Take the case where side CB passes through O. OA = OC, so triangle OAC is isosceles and its angles at A and C are equal.') },
            { svg: isosceles(true), alt: q('Góc AOB là góc ngoài của tam giác OAC, bằng góc A cộng góc C.', 'Angle AOB is an exterior angle of triangle OAC, equal to angle A plus angle C.'),
              text: q('∠AOB là góc ngoài của tam giác OAC, bằng tổng hai góc ấy. Vậy ∠AOB gấp đôi ∠ACB.', '∠AOB is an exterior angle of triangle OAC, equal to the sum of those two. So ∠AOB is twice ∠ACB.') },
            { svg: picSplit, alt: q('Hai hình có đường kính CD nét đứt. Bên trái tâm O nằm trong góc ACB, bên phải tâm O nằm ngoài.', 'Two pictures with a dashed diameter CD. On the left O is inside angle ACB, on the right it is outside.'),
              text: q('O nằm trong hay ngoài góc cũng thế. Con kẻ đường kính CD rồi cộng hoặc trừ hai góc có cạnh CD.', 'It also works when O is inside or outside the angle. Draw diameter CD, then add or subtract the two angles along CD.') },
            { svg: picHalf, alt: q('Cung AB 80°, góc ở tâm AOB 80°, góc nội tiếp ACB 40°.', 'Arc AB is 80°, central angle AOB is 80°, inscribed angle ACB is 40°.'),
              text: q('Góc ở tâm có số đo bằng cung nhỏ nó chắn. Vậy **góc nội tiếp bằng nửa số đo cung bị chắn**.', 'A central angle has the same measure as its minor arc. So **an inscribed angle is half its intercepted arc**.') }
          ] },
          { type: 'chain', items: [
            { svg: picSame, alt: q('Ba góc có đỉnh C, D, E cùng chắn cung AB tô cam.', 'Three angles with vertices C, D and E intercept the same orange arc AB.'),
              text: q('C, D, E trên vòng tròn quanh khung thành cùng chắn một cung AB. Góc nào cũng bằng nửa cung ấy.', 'On the circle by the goal, C, D and E intercept the same arc AB. Each angle is half of that arc.') },
            { svg: picSwap, alt: q('Bên trái C ở phía trên, cung tô cam ở phía dưới. Bên phải C ở phía dưới, cung tô cam vòng lên trên.', 'On the left C is at the top and the orange arc is below. On the right C is at the bottom and the orange arc goes over the top.'),
              text: q('Đỉnh C sang phía bên kia dây AB thì cung bị chắn cũng đổi. Con luôn tìm cung không chứa C.', 'When C crosses to the other side of chord AB, the intercepted arc changes too. Always find the arc without C.') },
            { svg: picSemi, alt: q('AB là đường kính. Góc ở C và góc ở D đều có dấu góc vuông.', 'AB is a diameter. The angles at C and D both carry a right-angle mark.'),
              text: q('Chắn nửa đường tròn, 180°, thì góc nội tiếp là **góc vuông**. Ngược lại, góc nội tiếp vuông thì AB là đường kính.', 'On a semicircle, 180°, the inscribed angle is a **right angle**. And if the inscribed angle is right, AB is a diameter.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('“C càng gần A thì góc càng lớn.” Không đâu. C còn ở trên cùng một cung AB thì góc chưa đổi.', '“The closer C is to A, the larger the angle.” No. While C stays on the same arc AB, the angle does not change.') },
          { type: 'callout', kind: 'myth', text: q('“Chung dây AB thì hai góc nội tiếp bằng nhau.” Chưa chắc. Dây AB có hai cung, con phải xem hai góc có chắn cùng một cung không.', '“Same chord AB, same inscribed angle.” Not always. Chord AB has two arcs, so check that both angles intercept the same one.') }
        ]
      },

      summary: {
        figure: { svg: picMap, alt: q('Góc ở tâm AOB và góc nội tiếp ACB cùng chắn cung nhỏ AB; góc nội tiếp bằng nửa cung.', 'Central angle AOB and inscribed angle ACB on the same minor arc AB; the inscribed angle is half the arc.') },
        keyPoints: [
          { svg: picRule1, alt: q('Góc nội tiếp ACB có đỉnh C trên đường tròn.', 'Inscribed angle ACB with vertex C on the circle.'), text: q('Góc nội tiếp có đỉnh trên đường tròn, hai cạnh chứa hai dây.', 'An inscribed angle: vertex on the circle, sides containing two chords.') },
          { svg: picHalf, alt: q('Cung 80°, góc ở tâm 80°, góc nội tiếp 40°.', 'Arc 80°, central angle 80°, inscribed angle 40°.'), text: q('Góc nội tiếp bằng nửa số đo cung bị chắn.', 'An inscribed angle is half its intercepted arc.') },
          { svg: picSame, alt: q('Ba góc nội tiếp cùng chắn cung AB.', 'Three inscribed angles on the same arc AB.'), text: q('Các góc nội tiếp cùng chắn một cung thì bằng nhau.', 'Inscribed angles on the same arc are equal.') },
          { svg: picSemi, alt: q('Hai góc nội tiếp chắn nửa đường tròn, đều là góc vuông.', 'Two inscribed angles on a semicircle, both right angles.'), text: q('Góc nội tiếp chắn nửa đường tròn là góc vuông.', 'An inscribed angle on a semicircle is a right angle.') }
        ],
        links: [
          { lesson: 'm7-angles', note: q('Hai góc kề bù cộng lại bằng 180°, ba góc của tam giác cũng vậy. Từ đó con suy ra góc ngoài ∠AOB bằng tổng hai góc ở A và C.', 'Two angles on a straight line add up to 180°, and so do the three angles of a triangle. So exterior angle ∠AOB equals the angles at A and C together.') },
          { lesson: 'm8-pythagoras', note: q('Góc nội tiếp chắn đường kính là góc vuông, nên có ngay một tam giác vuông để dùng định lí Pythagore.', 'An inscribed angle on a diameter is right, so you get a right triangle where Pythagoras’ theorem works.') }
        ]
      },

      practice: {
        questions: [
          { id: 'vertex', type: 'mcq', kind: 'explain',
            figure: { svg: picTouch, alt: q('Góc đỏ có đỉnh C trên đường tròn. Cạnh CA cắt đường tròn tại A, tia Cx đi ra ngoài.', 'A red angle with vertex C on the circle. Side CA cuts the circle at A, ray Cx goes off outside.') },
            prompt: q('Góc đỏ ACx không phải là góc nội tiếp. Vì sao?', 'Red angle ACx is not an inscribed angle. Why not?'),
            options: [
              { text: q('Tia Cx không chứa dây cung nào', 'Ray Cx contains no chord'), correct: true, feedback: q('Tia Cx chỉ gặp đường tròn ở một điểm C.', 'Ray Cx meets the circle only at C.') },
              { text: q('Đỉnh C không trùng với tâm O', 'Vertex C is not at the centre O'), feedback: q('Đỉnh trùng với tâm là góc ở tâm, một loại góc khác.', 'An angle with its vertex at the centre is a central angle, a different kind.') },
              { text: q('Cạnh CA không đi qua tâm O', 'Side CA misses the centre O'), feedback: q('Con xem lại các góc nội tiếp trong bài. Phần lớn chúng có cạnh nào đi qua O đâu.', 'Look back at the inscribed angles in the lesson. Most of them have no side through O.') }
            ],
            explain: q('Góc nội tiếp cần đủ hai điều: đỉnh trên đường tròn và mỗi cạnh chứa một dây. Ở đây mới có cạnh CA chứa dây.', 'An inscribed angle needs two things: a vertex on the circle and a chord in each side. Here only side CA contains a chord.') },
          { id: 'same-arc', type: 'mcq', kind: 'what-if',
            figure: { svg: picClock, alt: q('Mặt đồng hồ. Từ số 8 có hai đường liền tới 1 và 3, hai đường đứt tới 4 và 6.', 'A clock face. From 8 there are two solid lines to 1 and 3, and two dashed lines to 4 and 6.') },
            prompt: q('Trên mặt đồng hồ, nối 8 với 1 và 8 với 3 được một góc. Nếu vẫn từ số 8 mà nối tới 4 và 6 thì góc mới thế nào?', 'On a clock face, joining 8 to 1 and 8 to 3 makes an angle. If you join 8 to 4 and 6 instead, what is the new angle like?'),
            options: [
              { text: q('Vẫn bằng góc cũ', 'Equal to the old one'), correct: true, feedback: q('Hai cung đều dài hai khoảng giờ nên có cùng số đo.', 'Both arcs span two hour gaps, so they have the same measure.') },
              { text: q('Lớn hơn góc cũ', 'Larger than the old one'), feedback: q('Cung 4–6 ở gần số 8 hơn, nhưng con thử đếm số khoảng giờ của mỗi cung xem.', 'Arc 4–6 is closer to 8, but try counting the hour gaps in each arc.') },
              { text: q('Nhỏ hơn góc cũ', 'Smaller than the old one'), feedback: q('Hai dây mới ngắn hơn, nhưng dây dài hay ngắn có quyết định số đo góc không?', 'The new chords are shorter, but does chord length decide the size of the angle?') }
            ],
            explain: q('Mỗi khoảng giờ là 30° nên hai cung đều đo 60°. Hai góc nội tiếp chắn hai cung bằng nhau thì bằng nhau, đều là 30°.', 'Each hour gap is 30°, so both arcs measure 60°. Inscribed angles on equal arcs are equal, 30° each.') },
          { id: 'half', type: 'mcq', kind: 'find-error',
            figure: { svg: picSteps, alt: q('Đường tròn tâm O, góc ở tâm AOB ghi 96°, đỉnh C ở phía trên.', 'A circle with centre O, central angle AOB marked 96°, and vertex C at the top.') },
            prompt: q('Khoa tìm ∠ACB qua ba bước. Bước 1: cung nhỏ AB đo 48°. Bước 2: ∠ACB chắn cung nhỏ AB. Bước 3: ∠ACB = 48° : 2 = 24°. Khoa sai ở đâu?', 'Khoa finds ∠ACB in three steps. Step 1: minor arc AB is 48°. Step 2: ∠ACB intercepts minor arc AB. Step 3: ∠ACB = 48° ÷ 2 = 24°. Where is the mistake?'),
            options: [
              { text: q('Bước 1, khi tìm số đo cung', 'Step 1, finding the arc measure'), correct: true, feedback: q('Góc ở tâm bằng đúng số đo cung nhỏ nó chắn, không chia đôi.', 'A central angle equals its minor arc, with no halving.') },
              { text: q('Bước 2, khi chọn cung bị chắn', 'Step 2, choosing the intercepted arc'), feedback: q('Con thử tìm cung AB không chứa C. Nó có đúng là cung Khoa chọn không?', 'Find the arc AB without C. Is it the one Khoa chose?') },
              { text: q('Bước 3, khi chia đôi số đo cung', 'Step 3, halving the arc measure'), feedback: q('Từ cung ra góc nội tiếp thì chia đôi là đúng. Con dò lại xem số đem chia lấy từ đâu.', 'Halving is right when going from arc to inscribed angle. Check where the number being halved came from.') }
            ],
            explain: q('∠AOB = 96° nên cung nhỏ AB đo 96°. Khi đó ∠ACB = 96° : 2 = 48°. Khoa đã chia đôi hai lần.', '∠AOB = 96°, so minor arc AB measures 96°. Then ∠ACB = 96° ÷ 2 = 48°. Khoa halved twice.') },
          { id: 'major', type: 'mcq', kind: 'explain',
            prompt: q('A, B, C nằm trên một đường tròn và ∠ACB = 124°. An nói C nằm trên cung lớn AB. Vì sao con biết An nhầm mà không cần vẽ hình?', 'A, B and C lie on a circle and ∠ACB = 124°. An says C is on the major arc AB. How do you know An is wrong without drawing?'),
            options: [
              { text: q('C ở cung lớn thì góc phải nhỏ hơn 90°', 'With C on the major arc, the angle is under 90°'), correct: true, feedback: q('Khi ấy góc chắn cung nhỏ, mà cung nhỏ chưa tới 180°.', 'Then the angle intercepts the minor arc, which is less than 180°.') },
              { text: q('C ở cung lớn thì góc phải lớn hơn 180°', 'With C on the major arc, the angle is over 180°'), feedback: q('Có góc nào của tam giác ABC lớn tới vậy không? Con xem lại góc chắn cung nào.', 'Can an angle of triangle ABC be that big? Check which arc the angle intercepts.') },
              { text: q('Góc nội tiếp nào cũng phải nhỏ hơn 90°', 'Every inscribed angle has to be under 90°'), feedback: q('Con nhớ lại trò Nhọn, vuông hay tù. Có hình nào cho góc tù không?', 'Think back to the game Acute, right or obtuse. Was any angle obtuse?') }
            ],
            explain: q('Góc 124° chắn cung 248°, lớn hơn nửa đường tròn, nên đó là cung lớn AB. Cung bị chắn không chứa C, vậy C nằm trên cung nhỏ AB.', 'A 124° angle intercepts a 248° arc, more than half the circle, so it is the major arc AB. That arc does not contain C, so C is on the minor arc.') },
          { id: 'm9-ia-whatif-move-vertex', type: 'mcq', kind: 'what-if',
            figure: { svg: picMove, alt: q('Đường tròn có cung nhỏ AB đo 100° ở phía dưới. Đỉnh C ở phía trên, đỉnh mới C′ ở phía dưới, góc tại C′ ghi dấu hỏi.', 'A circle with minor arc AB of 100° at the bottom. Vertex C is at the top; the new vertex C′ is at the bottom with a question mark at its angle.') },
            prompt: q('Cung nhỏ AB đo 100°. Khi C ở cung lớn, ∠ACB = 50°. Nếu dời C sang điểm C′ trên cung nhỏ AB thì ∠AC′B bằng bao nhiêu?', 'Minor arc AB measures 100°. With C on the major arc, ∠ACB = 50°. If C moves to a point C′ on minor arc AB, what is ∠AC′B?'),
            options: [
              { text: q('130°', '130°'), correct: true, feedback: q('Góc mới chắn cung lớn AB rồi mới chia đôi.', 'The new angle intercepts the major arc AB, and you halve that.') },
              { text: q('50°', '50°'), feedback: q('Góc chỉ giữ nguyên khi đỉnh còn ở trên cùng một cung. C′ có còn ở cung lớn không?', 'The angle stays the same only while the vertex is on the same arc. Is C′ still on the major arc?') },
              { text: q('260°', '260°'), feedback: q('Con đã tìm được số đo cung lớn AB. Từ cung ra góc nội tiếp còn thiếu một bước.', 'You have found the major arc AB. One step is still missing between the arc and the inscribed angle.') }
            ],
            explain: q('Cung AB không chứa C′ là cung lớn, đo 360° − 100° = 260°. Vậy ∠AC′B = 260° : 2 = 130°.', 'The arc AB without C′ is the major arc, 360° − 100° = 260°. So ∠AC′B = 260° ÷ 2 = 130°.') }
        ]
      },

      apply: {
        intro: q('Mỗi tình huống dưới đây giấu một góc nội tiếp. Con tìm ra nó rồi hãy tính.', 'Each situation below hides an inscribed angle. Find it before you calculate.'),
        questions: [
          { id: 'diameter', type: 'mcq', kind: 'connect',
            figure: { svg: picStage, alt: q('Sân khấu tròn nhìn từ trên xuống, đường kính AB dài 25 m. Điểm C trên mép cách A 7 m, đoạn CB ghi dấu hỏi.', 'A round stage from above with diameter AB of 25 m. Point C on the edge is 7 m from A, and CB carries a question mark.') },
            prompt: q('Sân khấu tròn có đường kính AB = 25 m. Cột đèn C đứng trên mép, cách A 7 m. Dây đèn căng thẳng từ C tới B dài bao nhiêu?', 'A round stage has diameter AB = 25 m. Lamp post C stands on the edge, 7 m from A. How long is a straight string of lights from C to B?'),
            options: [
              { text: q('24 m', '24 m'), correct: true, feedback: q('Tam giác ACB vuông tại C nên dùng được định lí Pythagore.', 'Triangle ACB has a right angle at C, so Pythagoras’ theorem works.') },
              { text: q('18 m', '18 m'), feedback: q('Lấy 25 − 7 chỉ đúng khi C nằm ngay trên đoạn AB. Ở đây C ở mép sân khấu.', '25 − 7 only works if C is on segment AB itself. Here C is on the edge of the stage.') },
              { text: q('26 m', '26 m'), feedback: q('CB là một dây của đường tròn. Dây có thể dài hơn đường kính không?', 'CB is a chord of the circle. Can a chord be longer than the diameter?') }
            ],
            explain: q('∠ACB chắn nửa đường tròn nên là góc vuông, AB là cạnh huyền. CB = √(25² − 7²) = √576 = 24 m.', '∠ACB is on a semicircle, so it is a right angle and AB is the hypotenuse. CB = √(25² − 7²) = √576 = 24 m.') },
          { id: 'arc', type: 'mcq', kind: 'compute',
            figure: { svg: picRoom, alt: q('Phòng tròn nhìn từ trên xuống. Một máy quay gắn sát tường, góc nhìn 65°.', 'A round room from above. One camera is fixed at the wall with a 65° view.') },
            prompt: q('Phòng trưng bày hình tròn. Mỗi máy quay gắn cố định sát tường, có góc nhìn 65°. Cần ít nhất mấy máy để thấy hết chân tường quanh phòng?', 'A gallery is round. Each camera is fixed at the wall, does not turn, and has a 65° view. What is the least number of cameras that can see the whole wall?'),
            options: [
              { text: q('3 máy', '3 cameras'), correct: true, feedback: q('Con đã đổi góc nhìn ra cung tường rồi mới đếm máy.', 'You turned the view into an arc of wall before counting.') },
              { text: q('6 máy', '6 cameras'), feedback: q('Con đang lấy 360 chia cho 65. Máy quay đứng ở tâm phòng hay ở sát tường?', 'You are dividing 360 by 65. Is the camera at the centre of the room or at the wall?') },
              { text: q('2 máy', '2 cameras'), feedback: q('Con cộng phần tường của hai máy lại xem đã đủ một vòng chưa.', 'Add the wall seen by two cameras. Does it make a full circle?') }
            ],
            explain: q('Góc nội tiếp 65° chắn cung tường 130°. Hai máy mới thấy 260°, ba máy thấy được tới 390°, đủ một vòng 360°.', 'A 65° inscribed angle intercepts 130° of wall. Two cameras see only 260°; three can see up to 390°, enough for 360°.') },
          { id: 'm9-ia-apply-set-square', type: 'mcq', kind: 'real-world',
            figure: { svg: picSquare, alt: q('Mặt bàn tròn, góc vuông của ê-ke đặt tại C trên mép, hai cạnh cắt mép bàn tại A và B, có kẻ đoạn AB.', 'A round tabletop with the right angle of a set square at C on the rim. Its edges cross the rim at A and B, and segment AB is drawn.') },
            prompt: q('Bác thợ đặt góc vuông của ê-ke ở C trên mép bàn tròn. Hai cạnh ê-ke cắt mép tại A, B, bác kẻ đoạn AB. Bác làm gì tiếp để tìm tâm bàn?', 'A carpenter puts the right angle of a set square at C on the rim of a round table. Its edges cross the rim at A and B, and AB is drawn. What next to find the centre?'),
            options: [
              { text: q('Dời ê-ke, kẻ thêm một đoạn như thế cắt AB', 'Move the square and draw another such line across AB'), correct: true, feedback: q('Mỗi đoạn kẻ như vậy là một đường kính, nên chúng gặp nhau ở tâm.', 'Every line drawn this way is a diameter, so they meet at the centre.') },
              { text: q('Kẻ từ C đoạn vuông góc với AB, lấy chân đoạn ấy', 'Drop a perpendicular from C to AB and take its foot'), feedback: q('Trong hình, C lệch về phía A. Chân đoạn vuông góc có cách đều A và B không?', 'In the picture C is nearer to A. Would the foot be equally far from A and B?') },
              { text: q('Kẻ tia chia đôi góc vuông ở C, lấy chỗ cắt AB', 'Bisect the right angle at C and take the point on AB'), feedback: q('CA ngắn hơn CB nên tia phân giác không cắt AB ở chính giữa. Con thử vẽ xem.', 'CA is shorter than CB, so the bisector does not cut AB in the middle. Try drawing it.') }
            ],
            explain: q('Góc nội tiếp 90° chắn cung 180° nên AB là đường kính. Xoay ê-ke sang chỗ khác được đường kính thứ hai, chỗ cắt nhau là tâm.', 'A 90° inscribed angle intercepts 180°, so AB is a diameter. Turning the square elsewhere gives a second diameter; they cross at the centre.') }
        ]
      },

      review: {
        cards: [
          { id: 'vertex', front: q('Đỉnh góc nội tiếp ở đâu?', 'Where is the vertex of an inscribed angle?'), back: q('Đỉnh nằm trên đường tròn.', 'It lies on the circle.') },
          { id: 'central', front: q('Đỉnh góc ở tâm ở đâu?', 'Where is the vertex of a central angle?'), back: q('Đỉnh nằm tại tâm đường tròn.', 'It is at the centre.') },
          { id: 'arc', front: q('Chọn cung bị chắn thế nào?', 'How do you identify the intercepted arc?'), back: q('Chọn cung nối hai đầu dây và không chứa đỉnh.', 'Choose the arc joining the chord endpoints and excluding the vertex.') },
          { id: 'half', front: q('Góc nội tiếp bằng bao nhiêu phần số đo cung bị chắn?', 'How does an inscribed angle compare with its arc?'), back: q('Bằng một nửa số đo cung bị chắn.', 'It is half the intercepted arc measure.') },
          { id: 'diameter', front: q('Góc nội tiếp chắn nửa đường tròn bằng bao nhiêu?', 'What is the inscribed angle on a semicircle?'), back: q('Bằng 90°.', 'It is 90°.') }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
