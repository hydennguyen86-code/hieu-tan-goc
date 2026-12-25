/* m9-circum-incircle — Đường tròn ngoại tiếp và đường tròn nội tiếp tam giác
 * (Toán 9 tập hai, Chương IX Bài 28, Kết nối tri thức; trang 72–79).
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 * Nâng cấp v2: mọi tâm và bán kính trong hình đều tính từ tọa độ ba đỉnh; số liệu và tình huống tự đặt.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#166534', RED = '#b91c1c', GREY = '#475569';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function lab(x, y, vi, en, fill, size, anchor) { return S.t(r1(x), r1(y), vi, en, { size: size || 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size, anchor) { return lab(x, y, s, s, fill, size, anchor); }
  /** A letter whose middle sits at (x, y). */
  function mid(x, y, s, fill) { return same(x, y + 6.5, s, fill); }

  /* ---------- geometry: points are [x, y] in picture units ---------- */
  function rad(d) { return d * Math.PI / 180; }
  function dist(p, k) { return Math.hypot(p[0] - k[0], p[1] - k[1]); }
  function at(c, r, d) { return [c[0] + r * Math.cos(rad(d)), c[1] - r * Math.sin(rad(d))]; }
  function half(p, k) { return [(p[0] + k[0]) / 2, (p[1] + k[1]) / 2]; }
  function foot(p, a, b) { var t = ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / Math.pow(dist(a, b), 2); return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; }
  function past(p, k, by) { var l = dist(p, k); return [k[0] + (k[0] - p[0]) / l * by, k[1] + (k[1] - p[1]) / l * by]; }
  function circum(t) {
    var A = t[0], B = t[1], C = t[2], a = A[0] * A[0] + A[1] * A[1], b = B[0] * B[0] + B[1] * B[1], c = C[0] * C[0] + C[1] * C[1];
    var D = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1]));
    return [(a * (B[1] - C[1]) + b * (C[1] - A[1]) + c * (A[1] - B[1])) / D, (a * (C[0] - B[0]) + b * (A[0] - C[0]) + c * (B[0] - A[0])) / D];
  }
  function incentre(t) {
    var a = dist(t[1], t[2]), b = dist(t[0], t[2]), c = dist(t[0], t[1]), p = a + b + c;
    return [(a * t[0][0] + b * t[1][0] + c * t[2][0]) / p, (a * t[0][1] + b * t[1][1] + c * t[2][1]) / p];
  }
  /** Three corners on the circle (c, r) with angles A, B, C (C = the rest); side AB lies level, C is above it. */
  function onCircle(c, r, A, B) { var C = 180 - A - B; return [at(c, r, 270 - C), at(c, r, 270 + C), at(c, r, 270 + C + 2 * A)]; }

  /* ---------- drawing ---------- */
  function tri(t, fill, cls) { return '<polygon class="' + (cls || 'tri') + '" points="' + t.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') + '" fill="' + (fill || 'none') + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>'; }
  function ring(c, r, color, cls, fill) { return '<circle class="' + cls + '" cx="' + r1(c[0]) + '" cy="' + r1(c[1]) + '" r="' + r1(r) + '" fill="' + (fill || 'none') + '" stroke="' + color + '" stroke-width="3"/>'; }
  function dot(p, color) { return '<circle class="dot" cx="' + r1(p[0]) + '" cy="' + r1(p[1]) + '" r="5" fill="' + (color || RED) + '"/>'; }
  function seg(p, k, color, dash, cls, w) { return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="M' + r1(p[0]) + ',' + r1(p[1]) + ' L' + r1(k[0]) + ',' + r1(k[1]) + '" fill="none" stroke="' + color + '" stroke-width="' + (w || 2.5) + '"' + (dash ? ' stroke-dasharray="7 5"' : '') + '/>'; }
  /** Right-angle mark at p between the directions to a and to b. */
  function square(p, a, b, color) {
    var u = past(a, p, -9), v = past(b, p, -9);
    return '<path d="M' + r1(u[0]) + ',' + r1(u[1]) + ' L' + r1(u[0] + v[0] - p[0]) + ',' + r1(u[1] + v[1] - p[1]) + ' L' + r1(v[0]) + ',' + r1(v[1]) + '" fill="none" stroke="' + (color || INK) + '" stroke-width="2"/>';
  }
  /** One short stroke across the middle of a segment: segments with it are equal. */
  function tick(p, k, color) { var m = half(p, k), l = dist(p, k), nx = -(k[1] - p[1]) / l * 7, ny = (k[0] - p[0]) / l * 7; return seg([m[0] - nx, m[1] - ny], [m[0] + nx, m[1] + ny], color); }
  /** A letter beside p, in the widest gap between the lines that leave p. */
  function beside(p, ends, s, color) {
    var d = ends.map(function (e) { return (Math.atan2(p[1] - e[1], e[0] - p[0]) * 180 / Math.PI + 360) % 360; }).sort(function (a, b) { return a - b; }), best = 0, dir = 0;
    d.forEach(function (a, i) { var g = ((d[(i + 1) % d.length] - a) + 360) % 360; if (g > best) { best = g; dir = a + g / 2; } });
    var m = at(p, Math.max(22, 21 / Math.sin(rad(Math.min(best, 170) / 2))), dir);
    return mid(m[0], m[1], s, color);
  }
  function corners(c, r, t) { return t.map(function (p, i) { var m = past(c, p, r); return mid(m[0], m[1], 'ABC'[i]); }).join(''); }

  /* Hook: three villages, angle B = 124 degrees. */
  function house(p, color) { return '<path class="house" d="M' + r1(p[0] - 13) + ',' + r1(p[1] + 11) + ' V' + r1(p[1] - 5) + ' L' + r1(p[0]) + ',' + r1(p[1] - 18) + ' L' + r1(p[0] + 13) + ',' + r1(p[1] - 5) + ' V' + r1(p[1] + 11) + ' Z" fill="' + color + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>'; }
  var village = [[60, 74], [170, 142], [342, 118]];
  var picHook = card('<path d="M20,168 Q180,226 380,186" fill="none" stroke="#7dd3fc" stroke-width="16" stroke-linecap="round"/>' + tri(village, '#dcfce7', 'village') +
    village.map(function (p) { return house(p, '#fdba74'); }).join('') + mid(60, 36, 'A') + mid(170, 172, 'B') + mid(342, 80, 'C') +
    lab(200, 242, 'Còi đặt ở đâu?', 'Where should the siren go?', RED), 280);

  /* 1. A point M of the perpendicular bisector d of AB. */
  var fa = [70, 150], fb = [330, 150], fm = [200, 50];
  var picBisector = card(seg([200, 12], [200, 196], BLUE, true, 'd') + seg(fa, fb, INK, false, 'ab', 4) + seg(fm, fa, RED, false, 'far') + seg(fm, fb, RED, false, 'far') + tick(fm, fa, RED) + tick(fm, fb, RED) +
    square([200, 150], fb, fm) + dot(fm) + dot(fa, INK) + dot(fb, INK) + mid(70, 180, 'A') + mid(330, 180, 'B') + mid(228, 36, 'M', RED) + mid(222, 186, 'd', BLUE), 208);

  /* 2. Circumcircle: three bisectors meet at O. */
  var o2 = [200, 146], t2 = [at(o2, 104, 100), at(o2, 104, 205), at(o2, 104, 335)];
  var m2 = [half(t2[0], t2[1]), half(t2[1], t2[2]), half(t2[2], t2[0])];
  var picCircum = card(ring(o2, 104, BLUE, 'circum') + tri(t2) + m2.map(function (m, i) { return seg(past(o2, m, 12), o2, BLUE, true, 'bisector') + square(m, o2, t2[i], BLUE); }).join('') +
    dot(o2) + corners(o2, 20, t2) + beside(o2, m2, 'O', RED), 272);

  /* 3. A right triangle and its copy make a rectangle: O halves both diagonals. */
  var o3 = [200, 128], t3 = [[116, 72], [116, 184], [284, 72]], d3 = [284, 184];
  var picRight = card(ring(o3, dist(o3, t3[0]), BLUE, 'circum') + '<polygon points="116,184 284,184 284,72" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="7 5"/>' + tri(t3, '#dbeafe') + seg(t3[0], d3, GREY, true) +
    square(t3[0], t3[1], t3[2]) + seg(t3[1], t3[2], RED, false, 'hyp', 4) + dot(o3) + corners(o3, 20, t3) + mid(200, 160, 'O', RED) + same(200, 266, 'R = BC : 2', RED), 284);

  /* 4. Acute, right, obtuse on equal circles. */
  function small(x, A, B, vi, en) { var c = [x, 66], t = onCircle(c, 52, A, B); return ring(c, 52, BLUE, 'circum') + tri(t, '#fef3c7') + dot(c) + lab(x, 150, vi, en); }
  var picWhere = card(small(68, 62, 70, 'Nhọn', 'Acute') + small(200, 35, 55, 'Vuông', 'Right') + small(332, 30, 36, 'Tù', 'Obtuse'), 188);

  /* 5. A point M of an angle bisector and its distances to both sides. */
  var v5 = [50, 180], m5 = at(v5, 220, 24), f5 = [foot(m5, v5, [300, 180]), foot(m5, v5, at(v5, 200, 48))];
  var picAngle = card(seg(v5, [330, 180], INK, false, 'side', 4) + seg(v5, at(v5, 216, 48), INK, false, 'side', 4) + seg(v5, at(v5, 252, 24), GREEN, true, 'bisector') +
    f5.map(function (f) { return seg(m5, f, RED, false, 'far') + tick(m5, f, RED) + square(f, m5, v5, RED); }).join('') + dot(m5) + mid(277, 112, 'M', RED), 204);

  /* 6. Incircle: three angle bisectors meet at I. */
  var t6 = [[150, 40], [48, 214], [352, 214]], i6 = incentre(t6), g6 = [foot(i6, t6[1], t6[2]), foot(i6, t6[2], t6[0]), foot(i6, t6[0], t6[1])];
  var picIn = card(ring(i6, dist(i6, g6[0]), GREEN, 'in', '#dcfce7') + tri(t6) + t6.map(function (p) { return seg(p, i6, GREEN, true, 'bisector'); }).join('') +
    g6.map(function (g, i) { return seg(i6, g, RED, false, 'far') + square(g, i6, t6[(i + 1) % 3], RED); }).join('') + dot(i6) + mid(150, 21, 'A') + mid(26, 214, 'B') + mid(376, 214, 'C') + beside(i6, t6.concat(g6), 'I', RED), 240);

  /* 7. Equilateral triangle: O = I cuts the height into 2 parts and 1 part. */
  var o7 = [122, 138], t7 = [at(o7, 100, 90), at(o7, 100, 210), at(o7, 100, 330)];
  var picEqui = card(ring(o7, 100, BLUE, 'circum') + tri(t7) + ring(o7, 50, GREEN, 'in', '#dcfce7') + seg(o7, t7[0], BLUE, false, 'R', 4) + seg(o7, [122, 188], GREEN, false, 'r', 4) + dot(o7) +
    mid(106, 111, 'R', BLUE) + mid(106, 164, 'r', GREEN) + mid(122, 212, 'a') + same(244, 92, 'h = a√3/2', INK, 23, 'start') + same(244, 146, 'R = a√3/3', BLUE, 23, 'start') + same(244, 200, 'r = a√3/6', GREEN, 23, 'start'), 254);

  /* w2: Lan's circle, centre I, opened as far as A. */
  var tw = (function () { var c = [200, 140], t = onCircle([0, 0], 88, 56, 74), i = incentre(t); return t.map(function (p) { return [p[0] - i[0] + c[0], p[1] - i[1] + c[1]]; }); })(), iw = incentre(tw);
  var picLan = card(ring(iw, dist(iw, tw[0]), RED, 'lan') + tri(tw, '#fef3c7') + tw.map(function (p) { return seg(p, iw, GREEN, true, 'bisector'); }).join('') + seg(iw, tw[0], RED, false, 'open', 4) + dot(iw) +
    tw.map(function (p, i) { var k = past(iw, p, Math.max(dist(iw, tw[0]) - dist(iw, p), 0) + 20); return mid(k[0], k[1], 'ABC'[i]); }).join('') + beside(iw, tw, 'I', RED), 270);

  /* p2: angles A = 40, B = 76, C = 64 degrees; BC = 130 units. */
  var hp = 130 / (1 / Math.tan(rad(76)) + 1 / Math.tan(rad(64))), tp = [[130 + hp / Math.tan(rad(76)), 206 - hp], [130, 206], [260, 206]], ip = incentre(tp);
  var picP2 = card(ring(ip, 206 - ip[1], GREEN, 'in', '#dcfce7') + tri(tp) + seg(tp[1], ip, BLUE, true, 'bisector') + seg(tp[2], ip, BLUE, true, 'bisector') + dot(ip) + mid(ip[0], ip[1] - 22, 'I', RED) +
    same(194, 40, 'A 40°', INK, 23, 'start') + same(116, 212, 'B 76°', INK, 23, 'end') + same(276, 212, 'C', INK, 23, 'start'), 226);

  /* a1: the board, equilateral, 180 units for 12 dm. */
  var ba = [[110, 176], [290, 176], [200, 176 - 90 * Math.sqrt(3)]];
  var picBoard = card(tri(ba, '#fde68a', 'board') + '<path d="M150,164 q40,-10 88,0 M168,132 q26,-8 58,0 M184,96 q14,-6 30,0" fill="none" stroke="#d97706" stroke-width="2"/>' + same(200, 206, '12 dm'), 222);

  /* Summary: what the point is equally far from decides which lines to draw. */
  function panel(y, h, color) { return '<rect x="10" y="' + y + '" width="380" height="' + h + '" rx="14" fill="#ffffff" stroke="' + color + '" stroke-width="2.5"/>'; }
  var s1 = onCircle([58, 62], 38, 62, 70), s2 = onCircle([58, 224], 42, 62, 70), i2 = incentre(s2), s3 = onCircle([58, 382], 40, 60, 60);
  var picMap = card(panel(10, 150, BLUE) + ring([58, 62], 38, BLUE, 'circum') + tri(s1) + dot([58, 62]) + mid(58, 128, 'O', RED) + lab(242, 42, 'Cách đều 3 đỉnh', '3 corners equally far', INK, 22) + S.arrow(242, 74, 242, 98, BLUE, 4) + lab(242, 122, '3 đường trung trực', 'perpendicular bisectors', BLUE, 22) +
    panel(170, 150, GREEN) + ring(i2, foot(i2, s2[0], s2[1])[1] - i2[1], GREEN, 'in', '#dcfce7') + tri(s2) + dot(i2) + mid(58, 288, 'I', RED) + lab(242, 202, 'Cách đều 3 cạnh', '3 sides equally far', INK, 22) + S.arrow(242, 234, 242, 258, GREEN, 4) + lab(242, 282, '3 đường phân giác', 'angle bisectors', GREEN, 22) +
    panel(330, 106, INK) + ring([58, 382], 40, BLUE, 'circum') + tri(s3) + ring([58, 382], 20, GREEN, 'in') + dot([58, 382]) + lab(242, 362, 'Đều: O trùng I', 'Equilateral: O is I', INK, 22) + same(242, 418, 'R = 2r', RED, 22), 446);

  KL.registerLesson({
    id: 'm9-circum-incircle',
    version: 2,
    minutes: 30,
    summary: q(
      'Tìm điểm cách đều ba đỉnh và điểm cách đều ba cạnh của tam giác, rồi vẽ hai đường tròn đặc biệt quanh hai điểm đó.',
      'Find the point equally far from the three corners of a triangle and the point equally far from its three sides, then draw two special circles.'
    ),

    terms: [
      { vi: 'đường tròn ngoại tiếp', en: 'circumcircle', note: q('đường tròn đi qua cả ba đỉnh của tam giác; tâm O là giao ba đường trung trực', 'circle through all three vertices; center O is where the three perpendicular bisectors meet') },
      { vi: 'đường tròn nội tiếp', en: 'incircle', note: q('đường tròn tiếp xúc với cả ba cạnh của tam giác; tâm I là giao ba đường phân giác', 'circle tangent to all three sides; center I is where the three angle bisectors meet') },
      { vi: 'đường trung trực', en: 'perpendicular bisector', note: q('đường thẳng vuông góc với một đoạn thẳng tại trung điểm của đoạn đó', 'line perpendicular to a segment at its midpoint') },
      { vi: 'đường phân giác', en: 'angle bisector', note: q('tia chia một góc của tam giác thành hai góc bằng nhau', 'ray that cuts an angle of the triangle into two equal angles') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Đường tròn ngoại tiếp, nội tiếp', en: 'Circumcircle and incircle' }, url: 'https://www.youtube.com/watch?v=6HgCMojJfQQ' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Đường tròn ngoại tiếp tam giác', en: 'Circumcircle of a triangle' }, url: 'https://www.youtube.com/watch?v=6KEbO_62j6M' },
      { kind: 'video', lang: 'vi', source: 'Học Toán Cùng Thầy Kenka - Tiến Sĩ Trần Hoan', verified: '2026-12-17', title: { vi: 'Tâm ngoại tiếp tam giác', en: 'The circumcentre' }, url: 'https://www.youtube.com/watch?v=XgBrzlXo_EA' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Circumcenter vs Incenter of a triangle (tiếng Anh)', 'Circumcenter vs Incenter of a triangle (English)'), url: search('circumcenter and incenter of a triangle explained') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Circumradius and inradius formulas (tiếng Anh)', 'Circumradius and inradius formulas (English)'), url: search('circumradius and inradius right equilateral triangle') }
    ],

    steps: {
      hook: {
        scenario: q('Ba làng A, B, C nằm ven sông. Xã muốn đặt một còi báo lũ sao cho cả ba làng nghe thấy cùng lúc, tức là còi phải cách ba làng xa như nhau.',
          'Three villages A, B and C lie along a river. The district wants one flood siren that all three hear at the same moment, so it must be equally far from all three.'),
        prompt: q('Chỗ đặt còi nằm ở đâu so với tam giác ABC?', 'Where is that place, compared with triangle ABC?'),
        figure: { svg: picHook, alt: q('Ba làng A, B, C ven sông tạo thành một tam giác bẹt, góc B rất rộng.', 'Three villages A, B, C by a river form a flat triangle with a very wide angle at B.') },
        options: [
          { text: q('Bên trong, khoảng giữa tam giác', 'Inside, near the middle of the triangle') },
          { text: q('Bên ngoài, phía đối diện với làng B', 'Outside, on the side away from village B') },
          { text: q('Không có chỗ nào như vậy', 'There is no such place') }
        ],
        answer: 1,
        reveal: q('Ở giữa tam giác thì làng B gần còi hơn hẳn hai làng kia. Phải lùi còi ra ngoài, phía đối diện với B, ba quãng đường mới bằng nhau. Tam giác nào cũng có một điểm như thế, nhưng không phải lúc nào điểm ấy cũng ở ngoài.',
          'In the middle, village B would be much closer than the other two. Move the siren out, across from B, and the three distances become equal. Every triangle has such a point, but it is not always outside.')
      },

      explore: {
        intro: q('O là điểm cách đều ba **đỉnh** của tam giác. Con đoán chỗ của O, rồi tập chọn đường cần vẽ cho từng việc. Mỗi hình chỉ tính lần đoán đầu tiên.',
          'O is the point equally far from the three **corners** of a triangle. Predict where O is, then practise choosing which lines to draw for each job. Only your first guess on each picture counts.'),
        widget: 'm9-circum-incircle/drag-vertex',
        tasks: [
          { id: 'hit-right', auto: true, text: q('Ở phần **O nằm đâu?**, đoán đúng ngay lần đầu ở 3 tam giác.', 'In **Where is O?**, guess right the first time for 3 triangles.') },
          { id: 'hit-obtuse', auto: true, text: q('Mở phần **Vẽ đường nào?**, chọn đúng ngay lần đầu ở 4 việc.', 'Open **Which lines?** and choose right the first time for 4 jobs.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Đường tròn đi qua ba đỉnh', 'The circle through three corners'),
            items: [
              {
                svg: picBisector,
                alt: q('Đường d vuông góc với AB tại trung điểm. Điểm M trên d có MA và MB được đánh dấu bằng nhau.', 'Line d is perpendicular to AB at its midpoint. M lies on d and MA, MB are marked equal.'),
                text: q('d là đường trung trực của AB. Đứng ở đâu trên d thì A và B cũng xa như nhau.', 'd is the perpendicular bisector of AB. From any point of d, A and B are equally far.')
              },
              {
                svg: picCircum,
                alt: q('Ba đường trung trực nét đứt gặp nhau tại O; đường tròn tâm O đi qua A, B, C.', 'Three dashed perpendicular bisectors meet at O; the circle with centre O passes through A, B and C.'),
                text: q('Ba trung trực gặp nhau tại O, nên OA = OB = OC. Đường tròn qua ba đỉnh là **đường tròn ngoại tiếp**.', 'The three perpendicular bisectors meet at O, so OA = OB = OC. The circle through the three corners is the **circumcircle**.')
              },
              {
                svg: picRight,
                alt: q('Tam giác vuông ABC và một hình bằng nó ghép thành hình chữ nhật; hai đường chéo cắt nhau tại O trên BC.', 'Right triangle ABC and an equal copy make a rectangle; its diagonals cross at O on BC.'),
                text: q('Hai tam giác vuông ghép thành hình chữ nhật. Hai đường chéo bằng nhau, nên O là trung điểm cạnh huyền BC.', 'Two right triangles make a rectangle. Its diagonals are equal, so O is the midpoint of the hypotenuse BC.')
              },
              {
                svg: picWhere,
                alt: q('Ba tam giác nhọn, vuông, tù trong ba đường tròn; chấm đỏ là tâm O.', 'An acute, a right and an obtuse triangle in three circles; the red dot is O.'),
                text: q('Góc lớn nhất mở rộng dần thì O đi dần ra: ở trong, nằm trên cạnh huyền, rồi ra ngoài.', 'As the largest angle opens, O moves outwards: inside, then on the hypotenuse, then outside.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: q('Chỉ biết ba cạnh? Bình phương cạnh dài nhất rồi so với tổng bình phương hai cạnh kia. Bằng là vuông, lớn hơn là tù, nhỏ hơn là nhọn.',
              'Only know the sides? Square the longest and compare it with the sum of the squares of the other two. Equal: right. Larger: obtuse. Smaller: acute.')
          },
          {
            type: 'check',
            question: {
              id: 'm9cic-w1',
              type: 'mcq',
              kind: 'compute',
              prompt: q('Tam giác ABC vuông tại A có BC = 10 cm, AB = 6 cm. M là trung điểm của BC. Đoạn AM dài bao nhiêu?',
                'Triangle ABC has a right angle at A, BC = 10 cm and AB = 6 cm. M is the midpoint of BC. How long is AM?'),
              options: [
                { text: q('5 cm', '5 cm'), correct: true, feedback: q('Đúng. A, B, C cùng nằm trên đường tròn tâm M.', 'Right. A, B and C are all on the circle with centre M.') },
                { text: q('8 cm', '8 cm'), feedback: q('Con đã tính cạnh AC. Đoạn AM nối A với điểm nào?', 'You worked out side AC. Which point does AM join to A?') },
                { text: q('6 cm', '6 cm'), feedback: q('Con coi AM bằng AB. Trong tam giác ABM, góc nào phải bằng nhau thì mới được thế?', 'You took AM equal to AB. Which angles of triangle ABM would have to be equal for that?') },
                { text: q('3 cm', '3 cm'), feedback: q('Đó là nửa cạnh AB. M nằm trên cạnh nào của tam giác?', 'That is half of AB. Which side is M on?') }
              ],
              explain: q('M là trung điểm cạnh huyền nên cũng là tâm đường tròn ngoại tiếp. Vậy AM = BM = CM = 10 : 2 = 5 cm, không cần dùng đến AB.', 'M is the midpoint of the hypotenuse, so it is the centre of the circumcircle. So AM = BM = CM = 10 : 2 = 5 cm, and AB is not needed.')
            }
          },
          {
            type: 'chain',
            title: q('Đường tròn chạm ba cạnh', 'The circle touching three sides'),
            items: [
              {
                svg: picAngle,
                alt: q('Điểm M trên tia phân giác; hai đoạn vuông góc từ M xuống hai cạnh của góc được đánh dấu bằng nhau.', 'Point M on an angle bisector; the two perpendiculars from M to the sides of the angle are marked equal.'),
                text: q('M nằm trên tia phân giác thì cách hai cạnh của góc xa như nhau. Khoảng cách đo theo đoạn vuông góc.', 'A point M on the angle bisector is equally far from both sides. Distance is measured along the perpendicular.')
              },
              {
                svg: picIn,
                alt: q('Ba tia phân giác nét đứt gặp nhau tại I; đường tròn tâm I chạm ba cạnh.', 'Three dashed angle bisectors meet at I; the circle with centre I touches the three sides.'),
                text: q('Ba đường phân giác gặp nhau tại I. Đường tròn tâm I tiếp xúc cả ba cạnh gọi là **đường tròn nội tiếp**.', 'The three angle bisectors meet at I. The circle with centre I that touches all three sides is the **incircle**.')
              },
              {
                svg: picEqui,
                alt: q('Tam giác đều cạnh a, đường cao h; hai đường tròn chung tâm có bán kính R và r.', 'Equilateral triangle with side a and height h; two circles with one centre and radii R and r.'),
                text: q('Tam giác đều có O trùng I, cũng là trọng tâm. R chiếm hai phần ba đường cao h, r chiếm một phần ba.', 'In an equilateral triangle O and I are both the centroid. R is two thirds of the height h and r is one third.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('“Tam giác tù thì I cũng chạy ra ngoài như O.” Không đâu. Tia phân giác luôn đi giữa hai cạnh của góc, nên I luôn ở trong tam giác.',
              '“In an obtuse triangle I also moves outside, like O.” No. An angle bisector always runs between the two sides, so I always stays inside.')
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('“Đều là tâm nên O và I là một.” Chỉ tam giác đều mới vậy. O cách đều ba đỉnh, còn I cách đều ba cạnh.',
              '“Both are centres, so O and I are the same.” Only in an equilateral triangle. O is equally far from the corners, I from the sides.')
          },
          {
            type: 'check',
            question: {
              id: 'm9cic-w2',
              type: 'mcq',
              kind: 'find-error',
              figure: { svg: picLan, alt: q('Lan cắm compa ở I, mở tới A; đường tròn vẽ ra tràn khỏi các cạnh.', 'Lan puts the compass point at I and opens it to A; the circle runs over the sides.') },
              prompt: q('Lan muốn vẽ đường tròn nội tiếp tam giác ABC. Lan vẽ các đường phân giác được điểm I, rồi mở compa từ I tới đỉnh A và quay. Lan phải sửa thế nào?',
                'Lan wants the incircle of triangle ABC. She draws the angle bisectors to get I, then opens her compass from I to corner A and turns it. What must she change?'),
              options: [
                { text: q('Kẻ vuông góc từ I xuống BC rồi mở compa theo đoạn đó', 'Draw a perpendicular from I to BC and open the compass that far'), correct: true, feedback: q('Đúng. Tâm thì Lan đã tìm đúng.', 'Right. Her centre was already fine.') },
                { text: q('Tìm trung điểm cạnh BC rồi mở compa từ I tới điểm đó', 'Find the midpoint of BC and open the compass from I to it'), feedback: q('Đoạn nối I với trung điểm có vuông góc với BC không? Nếu xiên thì đường tròn cắt qua BC.', 'Is the line from I to the midpoint perpendicular to BC? If it is slanted, the circle crosses BC.') },
                { text: q('Vẽ ba đường trung trực rồi cắm compa ở chỗ chúng cắt nhau', 'Draw the perpendicular bisectors and put the compass where they meet'), feedback: q('Điểm đó cách đều ba đỉnh. Đường tròn nội tiếp cần chạm cái gì của tam giác?', 'That point is equally far from the corners. What must an incircle touch?') }
              ],
              explain: q('I cách đều ba cạnh, và khoảng cách tới một cạnh là đoạn vuông góc. IA dài hơn đoạn đó nên đường tròn của Lan tràn ra ngoài.', 'I is equally far from the sides, and distance to a side is the perpendicular one. IA is longer, so Lan’s circle spills outside.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap, alt: q('Muốn cách đều ba đỉnh thì vẽ ba đường trung trực, được O. Muốn cách đều ba cạnh thì vẽ ba đường phân giác, được I. Tam giác đều có O trùng I.', 'For a point equally far from the corners draw perpendicular bisectors to get O. For the sides draw angle bisectors to get I. In an equilateral triangle O and I are the same.') },
        keyPoints: [
          { svg: picCircum, alt: q('Đường tròn tâm O đi qua ba đỉnh.', 'Circle with centre O through three corners.'), text: q('O cách đều ba đỉnh, là giao của ba đường trung trực.', 'O is equally far from the corners, where perpendicular bisectors meet.') },
          { svg: picIn, alt: q('Đường tròn tâm I chạm ba cạnh.', 'Circle with centre I touching three sides.'), text: q('I cách đều ba cạnh, là giao của ba đường phân giác.', 'I is equally far from the sides, where angle bisectors meet.') },
          { svg: picRight, alt: q('Tam giác vuông trong đường tròn.', 'Right triangle in its circle.'), text: q('Tam giác vuông: O là trung điểm cạnh huyền.', 'Right triangle: O is the midpoint of the hypotenuse.') },
          { svg: picEqui, alt: q('Tam giác đều với hai đường tròn chung tâm.', 'Equilateral triangle, two circles with one centre.'), text: q('Tam giác đều cạnh a: R = a√3/3, r = a√3/6.', 'Equilateral, side a: R = a√3/3, r = a√3/6.') },
          { svg: picWhere, alt: q('Tâm O của tam giác nhọn, vuông, tù.', 'O for an acute, a right and an obtuse triangle.'), text: q('I luôn ở trong. O ra ngoài khi tam giác tù.', 'I is always inside. O goes outside when the triangle is obtuse.') }
        ],
        links: [
          { lesson: 'm9-line-circle', note: q('Mỗi cạnh của tam giác là một tiếp tuyến của đường tròn nội tiếp, nên bán kính tới tiếp điểm vuông góc với cạnh.', 'Each side of the triangle is a tangent to the incircle, so the radius to the touching point is perpendicular to it.') },
          { lesson: 'm9-inscribed-angles', note: q('Góc nội tiếp chắn nửa đường tròn là góc vuông, khớp với tam giác vuông có cạnh huyền là đường kính.', 'An angle in a semicircle is a right angle, which fits a right triangle whose hypotenuse is a diameter.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm9cic-p1',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Một tam giác đều có cạnh 6 cm. Bán kính đường tròn ngoại tiếp R và nội tiếp r là bao nhiêu?',
              'An equilateral triangle has side 6 cm. What are its circumcircle radius R and incircle radius r?'),
            options: [
              { text: q('R = 2√3 cm, r = √3 cm', 'R = 2√3 cm, r = √3 cm'), correct: true, feedback: q('Đúng. Cộng lại vừa bằng đường cao 3√3 cm.', 'Right. Together they make the height, 3√3 cm.') },
              { text: q('R = 3√3 cm, r = √3 cm', 'R = 3√3 cm, r = √3 cm'), feedback: q('Con thử cộng R với r rồi so với đường cao của tam giác.', 'Add R and r and compare with the height of the triangle.') },
              { text: q('R = √3 cm, r = 2√3 cm', 'R = √3 cm, r = 2√3 cm'), feedback: q('Đường tròn chạm ba cạnh nằm trong đường tròn qua ba đỉnh. Bán kính nào phải lớn hơn?', 'The circle touching the sides lies inside the one through the corners. Which radius must be larger?') },
              { text: q('R = 3 cm, r = 1,5 cm', 'R = 3 cm, r = 1.5 cm'), feedback: q('Lấy R bằng nửa cạnh là con coi cạnh tam giác như đường kính. Cạnh có đi qua tâm không?', 'Taking half the side as R treats the side as a diameter. Does it pass through the centre?') }
            ],
            explain: q('R = 6√3 : 3 = 2√3 cm và r = 6√3 : 6 = √3 cm.', 'R = 6√3 : 3 = 2√3 cm and r = 6√3 : 6 = √3 cm.')
          },
          {
            id: 'm9cic-p2',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picP2, alt: q('Tam giác ABC có góc A = 40°, góc B = 76°, đường tròn nội tiếp tâm I và hai đoạn BI, CI.', 'Triangle ABC with angle A = 40°, angle B = 76°, its incircle with centre I, and segments BI and CI.') },
            prompt: q('I là tâm đường tròn nội tiếp tam giác ABC, biết ∠A = 40° và ∠B = 76°. Góc BIC bằng bao nhiêu?',
              'I is the centre of the incircle of triangle ABC, with ∠A = 40° and ∠B = 76°. What is angle BIC?'),
            options: [
              { text: q('110°', '110°'), correct: true, feedback: q('Đúng. BI và CI là hai tia phân giác.', 'Right. BI and CI are angle bisectors.') },
              { text: q('140°', '140°'), feedback: q('Con đã cộng cả góc B và góc C. Trong tam giác BIC có đủ cả hai góc đó không?', 'You added the whole of angles B and C. Does triangle BIC contain all of both?') },
              { text: q('128°', '128°'), feedback: q('Con xem lại tên góc. Góc này nhìn đoạn CA, không nhìn đoạn BC.', 'Check the name of the angle. This one looks at CA, not at BC.') },
              { text: q('70°', '70°'), feedback: q('Đó mới là tổng hai góc nhỏ ở B và ở C. Ba góc của tam giác BIC cộng lại được bao nhiêu?', 'That is only the two small angles at B and C together. What do the three angles of BIC add up to?') }
            ],
            explain: q('∠C = 180° − 40° − 76° = 64°. BI, CI chia đôi góc B và góc C, được 38° và 32°. Vậy ∠BIC = 180° − 38° − 32° = 110°.', '∠C = 180° − 40° − 76° = 64°. BI and CI halve angles B and C into 38° and 32°. So ∠BIC = 180° − 38° − 32° = 110°.')
          },
          {
            id: 'm9cic-p3',
            type: 'mcq',
            kind: 'predict',
            prompt: q('Có bốn tam giác với độ dài ba cạnh như dưới đây. Tam giác nào có tâm đường tròn ngoại tiếp nằm ngoài tam giác?',
              'Four triangles have the side lengths below. Which one has the centre of its circumcircle outside the triangle?'),
            options: [
              { text: q('5 cm, 6 cm, 9 cm', '5 cm, 6 cm, 9 cm'), correct: true, feedback: q('Đúng. Cạnh 9 cm dài quá mức của một tam giác vuông.', 'Right. The 9 cm side is too long for a right triangle.') },
              { text: q('6 cm, 7 cm, 9 cm', '6 cm, 7 cm, 9 cm'), feedback: q('Con so 9² với 6² + 7². Góc đối diện cạnh 9 cm là góc gì?', 'Compare 9² with 6² + 7². What kind of angle faces the 9 cm side?') },
              { text: q('8 cm, 15 cm, 17 cm', '8 cm, 15 cm, 17 cm'), feedback: q('Con tính 8² + 15² rồi so với 17². Tâm O của loại tam giác này nằm ở đâu?', 'Work out 8² + 15² and compare with 17². Where is O for this kind of triangle?') },
              { text: q('9 cm, 9 cm, 9 cm', '9 cm, 9 cm, 9 cm'), feedback: q('Mỗi góc của tam giác này bao nhiêu độ?', 'How many degrees is each angle of this triangle?') }
            ],
            explain: q('9² = 81 lớn hơn 5² + 6² = 61, nên tam giác tù và O nằm ngoài. Ba tam giác kia lần lượt là nhọn (81 < 85), vuông (289 = 289) và đều.', '9² = 81 is larger than 5² + 6² = 61, so that triangle is obtuse and O is outside. The others are acute (81 < 85), right (289 = 289) and equilateral.')
          },
          {
            id: 'm9cic-p4',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Tam giác đều có ba đỉnh nằm trên đường tròn bán kính R = 7 cm. Hùng tính cạnh tam giác là 2R = 14 cm. Hùng phải sửa phép tính thế nào?',
              'An equilateral triangle has its corners on a circle of radius R = 7 cm. Hung says its side is 2R = 14 cm. How should he correct this?'),
            options: [
              { text: q('Lấy R√3 thay cho 2R', 'Use R√3 instead of 2R'), correct: true, feedback: q('Đúng. Cạnh này ngắn hơn đường kính một chút.', 'Right. This side is a little shorter than the diameter.') },
              { text: q('Lấy R√2 thay cho 2R', 'Use R√2 instead of 2R'), feedback: q('Dây dài R√2 ứng với góc ở tâm 90°. Ba góc ở tâm của tam giác đều, mỗi góc bao nhiêu độ?', 'A chord of length R√2 goes with a 90° angle at the centre. How big is each of the three central angles here?') },
              { text: q('Lấy 1,5R thay cho 2R', 'Use 1.5R instead of 2R'), feedback: q('Đó là độ dài R + r, tức là đường cao. Cạnh và đường cao của tam giác đều có bằng nhau không?', 'That is R + r, the height. Are the side and the height of an equilateral triangle equal?') },
              { text: q('Lấy R thay cho 2R', 'Use R instead of 2R'), feedback: q('Dây dài bằng R tạo với tâm một tam giác đều, góc ở tâm 60°. Ba dây như vậy có khép kín cả vòng không?', 'A chord as long as R has a 60° angle at the centre. Do three such chords close the full circle?') }
            ],
            explain: q('Từ R = a√3 : 3 suy ra a = R√3 = 7√3 ≈ 12,1 cm. Nếu cạnh là đường kính thì tam giác đã có góc vuông, không còn đều nữa.', 'From R = a√3 : 3 we get a = R√3 = 7√3 ≈ 12.1 cm. If a side were a diameter, the triangle would have a right angle and not be equilateral.')
          },
          {
            id: 'm9cic-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Đường tròn nội tiếp một tam giác có bán kính r. Phóng to tam giác để mỗi cạnh dài gấp 3 lần thì bán kính nội tiếp mới là bao nhiêu?',
              'The incircle of a triangle has radius r. The triangle is enlarged so that every side is 3 times as long. What is the new incircle radius?'),
            options: [
              { text: q('3r', '3r'), correct: true, feedback: q('Đúng. Hình phóng to giữ nguyên tỉ số giữa các độ dài.', 'Right. An enlarged picture keeps the ratios between lengths.') },
              { text: q('9r', '9r'), feedback: q('Diện tích mới tăng như thế. Còn bán kính là độ dài hay diện tích?', 'That is how the area grows. Is a radius a length or an area?') },
              { text: q('r', 'r'), feedback: q('Các góc giữ nguyên, nhưng đường tròn cũ có còn chạm tới ba cạnh mới không?', 'The angles stay the same, but does the old circle still reach the new sides?') },
              { text: q('r + 3', 'r + 3'), feedback: q('Con thử với tam giác bé xíu có r = 0,1 cm. Phóng to rồi, cộng thêm 3 có hợp lí không?', 'Try a tiny triangle with r = 0.1 cm. After enlarging it, does adding 3 make sense?') }
            ],
            explain: q('Tam giác mới đồng dạng với tam giác cũ, tỉ số 3. Mọi độ dài trong hình đều nhân với 3, kể cả bán kính, nên bán kính mới là 3r.', 'The new triangle is similar to the old one with ratio 3. Every length is multiplied by 3, the radius too, so it becomes 3r.')
          },
          {
            id: 'm9cic-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Muốn tìm tâm I, Mai chỉ vẽ hai đường phân giác của góc B và góc C, không vẽ đường thứ ba. Vì sao như vậy đã đủ?',
              'To find I, Mai draws only the bisectors of angles B and C, not the third one. Why is that enough?'),
            options: [
              { text: q('Chỗ cắt nhau đã cách đều BA, BC và cách đều CB, CA', 'Where they cross is equally far from BA and BC, and from CB and CA'), correct: true, feedback: q('Đúng. Cạnh BC có mặt trong cả hai cặp.', 'Right. Side BC is in both pairs.') },
              { text: q('Đường phân giác của góc A không đi qua chỗ hai đường kia cắt nhau', 'The bisector of angle A misses the point where the other two cross'), feedback: q('Con xem lại hình có ba đường phân giác. Chúng có chung một điểm không?', 'Look again at the picture with three bisectors. Do they share a point?') },
              { text: q('Chỗ cắt nhau luôn là trung điểm của mỗi đường phân giác', 'Where they cross is always the midpoint of each bisector'), feedback: q('Con đo thử trên tam giác đều. Tâm chia đường phân giác thành hai phần có bằng nhau không?', 'Test it on an equilateral triangle. Does the centre cut each bisector into equal parts?') }
            ],
            explain: q('I trên phân giác góc B nên cách đều BA và BC. I trên phân giác góc C nên cách đều CB và CA. Vậy I cách đều cả ba cạnh, đường thứ ba chắc chắn cũng qua I.', 'I is on the bisector of B, so BA and BC are equally far. It is on the bisector of C, so CB and CA are too. So all three sides are equally far, and the third bisector must pass through I.')
          }
        ]
      },

      apply: {
        intro: q('Con chọn cỡ mặt bàn, tìm chỗ đặt kho và dựng lại một chiếc đĩa vỡ.', 'Choose a table size, place a depot and rebuild a broken plate.'),
        mission: q('Cắt một tam giác giấy. Gấp cho hai cạnh nằm chồng lên nhau, làm ở hai góc. Hai nếp gấp cắt nhau tại I. Con vẽ thử đường tròn tâm I chạm cả ba cạnh.',
          'Cut out a paper triangle. Fold it so that two sides lie on top of each other, and do this at two corners. The creases cross at I. Try drawing a circle with centre I that touches all three sides.'),
        questions: [
          {
            id: 'm9cic-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picBoard, alt: q('Miếng ván hình tam giác đều cạnh 12 dm.', 'An equilateral triangular board with side 12 dm.') },
            prompt: q('Xưởng mộc cắt một mặt bàn tròn liền từ miếng ván tam giác đều cạnh 12 dm. Bán kính phải là số nguyên đề-xi-mét. Chọn bán kính lớn nhất cắt được.',
              'A workshop cuts one round table top from an equilateral board with side 12 dm. The radius must be a whole number of decimetres. Choose the largest one that fits.'),
            options: [
              { text: q('3 dm', '3 dm'), correct: true, feedback: q('Đúng. Làm tròn lên thì mặt bàn sẽ phạm ra ngoài ván.', 'Right. Rounding up would run off the board.') },
              { text: q('4 dm', '4 dm'), feedback: q('Con so 4 dm với bán kính chính xác của đường tròn chạm ba cạnh. Ván có đủ rộng không?', 'Compare 4 dm with the exact radius of the circle touching the sides. Is the board wide enough?') },
              { text: q('5 dm', '5 dm'), feedback: q('Có phải con lấy nửa đường cao? Đặt tâm ở giữa đường cao thì hai cạnh bên cách tâm bao xa?', 'Did you take half the height? With the centre there, how far away are the two slanted sides?') },
              { text: q('6 dm', '6 dm'), feedback: q('Đường tròn đó rộng 12 dm, bằng cả cạnh ván. Chiều cao tấm ván có tới 12 dm không?', 'That circle is 12 dm wide, as long as the side. Is the board even 12 dm high?') }
            ],
            explain: q('Hình tròn lớn nhất nằm trong ván là hình tròn nội tiếp: r = 12√3 : 6 = 2√3 ≈ 3,46 dm. Số nguyên lớn nhất không vượt quá 3,46 là 3.', 'The largest circle inside the board is the incircle: r = 12√3 : 6 = 2√3 ≈ 3.46 dm. The largest whole number not above 3.46 is 3.')
          },
          {
            id: 'm9cic-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Ba trạm cứu hộ A, B, C tạo thành tam giác vuông tại A, AB = 9 km, AC = 12 km. Kho vật tư phải cách đều cả ba trạm. Kho cách mỗi trạm bao xa?',
              'Rescue posts A, B and C form a triangle with a right angle at A, AB = 9 km and AC = 12 km. A depot must be equally far from all three. How far is it from each post?'),
            options: [
              { text: q('7,5 km', '7.5 km'), correct: true, feedback: q('Đúng. Kho nằm ngay trên đoạn thẳng nối B với C.', 'Right. The depot is on the straight line from B to C.') },
              { text: q('15 km', '15 km'), feedback: q('Đó là khoảng cách từ B đến C. Kho có đặt ngay tại B không?', 'That is the distance from B to C. Is the depot right at B?') },
              { text: q('10,5 km', '10.5 km'), feedback: q('Con lấy trung bình 9 và 12. Con thử chỉ ra một điểm cách cả ba trạm đúng chừng ấy.', 'You averaged 9 and 12. Try to find a point that is really this far from all three posts.') },
              { text: q('6 km', '6 km'), feedback: q('Nếu kho ở giữa A và C thì đội ở B phải đi bao xa?', 'If the depot is halfway between A and C, how far must the team at B travel?') }
            ],
            explain: q('Điểm cách đều ba trạm là tâm đường tròn ngoại tiếp. BC = √(9² + 12²) = 15 km, kho ở trung điểm BC nên cách mỗi trạm 15 : 2 = 7,5 km.', 'The point equally far from the posts is the centre of the circumcircle. BC = √(9² + 12²) = 15 km and the depot is at its midpoint, 15 : 2 = 7.5 km from each post.')
          },
          {
            id: 'm9cic-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Một chiếc đĩa tròn bị vỡ, chỉ còn một mảnh có một đoạn vành. Chỉ dùng thước và compa, con tìm lại tâm và bán kính của đĩa thế nào? Vì sao cách đó đúng?',
              'A round plate broke and only a piece with part of its rim is left. Using a ruler and compass only, how can you find the centre and radius of the plate? Why does it work?'),
            points: [
              q('Lấy ba điểm khác nhau trên đoạn vành, coi như ba đỉnh của một tam giác.', 'Takes three different points on the rim as the corners of a triangle.'),
              q('Vẽ đường trung trực của hai cạnh, chỗ cắt nhau là tâm; đo từ tâm tới vành được bán kính.', 'Draws the perpendicular bisectors of two sides; they cross at the centre, and the distance to the rim is the radius.'),
              q('Giải thích được chỗ cắt nhau cách đều cả ba điểm.', 'Explains that the crossing point is equally far from all three points.')
            ],
            model: q('Lấy ba điểm A, B, C trên vành. Vẽ đường trung trực của AB và của BC, chúng cắt nhau tại O. O trên trung trực của AB nên OA = OB, O trên trung trực của BC nên OB = OC. Vậy O cách đều A, B, C. Chỉ có một đường tròn đi qua ba điểm này, chính là vành đĩa. O là tâm, OA là bán kính.',
              'Take three points A, B, C on the rim. Draw the perpendicular bisectors of AB and BC; they cross at O. O is on the bisector of AB, so OA = OB; it is on the bisector of BC, so OB = OC. So O is equally far from A, B and C. Only one circle passes through these three points, and that is the rim. O is the centre and OA is the radius.'),
            explain: q('Vành đĩa là đường tròn ngoại tiếp tam giác ABC, nên tâm đĩa là chỗ hai đường trung trực cắt nhau.', 'The rim is the circumcircle of triangle ABC, so the centre of the plate is where two perpendicular bisectors cross.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-cic-circum', front: q('Tâm đường tròn ngoại tiếp tam giác là giao điểm của ba đường nào?', 'Which three lines meet at the circumcenter?'), back: q('Giao điểm của ba đường trung trực; cách đều ba đỉnh tam giác.', 'The three perpendicular bisectors; equidistant from all three vertices.'), figure: { svg: picCircum, alt: q('Đường tròn tâm O đi qua ba đỉnh; ba đường trung trực gặp nhau tại O.', 'Circle with centre O through the three corners; the perpendicular bisectors meet at O.') } },
          { id: 'r-cic-in', front: q('Tâm đường tròn nội tiếp tam giác là giao điểm của ba đường nào?', 'Which three lines meet at the incenter?'), back: q('Giao điểm của ba đường phân giác trong; luôn nằm bên trong tam giác và cách đều ba cạnh.', 'The three internal angle bisectors; always inside and equidistant from all three sides.'), figure: { svg: picIn, alt: q('Đường tròn tâm I chạm ba cạnh; ba tia phân giác gặp nhau tại I.', 'Circle with centre I touching the three sides; the angle bisectors meet at I.') } },
          { id: 'r-cic-right', front: q('Tâm và bán kính đường tròn ngoại tiếp tam giác vuông cạnh huyền c?', 'Circumcenter and circumradius of a right triangle with hypotenuse c?'), back: q('Tâm là trung điểm cạnh huyền, bán kính R = c / 2.', 'Center is the hypotenuse midpoint, radius R = c / 2.'), figure: { svg: picRight, alt: q('Tam giác vuông trong đường tròn, O ở giữa cạnh huyền.', 'A right triangle in its circle, O in the middle of the hypotenuse.') } },
          { id: 'r-cic-eq', front: q('Bán kính R và r của tam giác đều cạnh a bằng bao nhiêu?', 'What are R and r for an equilateral triangle of side a?'), back: q('R = a√3 / 3 và r = a√3 / 6 (luôn có R = 2r).', 'R = a√3 / 3 and r = a√3 / 6 (always R = 2r).'), figure: { svg: picEqui, alt: q('Tam giác đều với hai đường tròn chung tâm.', 'An equilateral triangle with two circles sharing one centre.') } },
          { id: 'r-cic-obtuse', front: q('Vị trí tâm ngoại tiếp O thay đổi thế nào theo loại tam giác?', 'How does circumcenter O move with triangle type?'), back: q('Tam giác nhọn: O ở trong; tam giác vuông: O là trung điểm cạnh huyền; tam giác tù: O ở ngoài.', 'Acute: O inside; right: O at hypotenuse midpoint; obtuse: O outside.'), figure: { svg: picWhere, alt: q('Ba tam giác nhọn, vuông, tù và chấm đỏ là tâm O.', 'An acute, a right and an obtuse triangle; the red dot is O.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
