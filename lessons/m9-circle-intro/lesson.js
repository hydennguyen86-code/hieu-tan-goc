/* m9-circle-intro — Mở đầu về đường tròn
 * (Toán 9 tập một, Chương V Bài 13, Kết nối tri thức; trang 84–87).
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 * Nâng cấp v2. Vùng Wi-Fi trong bài được coi là hình tròn; tường và đồ đạc làm vùng phủ thật méo đi. Số đo trong các câu là số giả định.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', AMBER = '#92400e', GREY = '#64748b';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function n(v) { return Math.round(v * 100) / 100; }

  /* ---------- drawing helpers: a point is [x, y] ---------- */
  function lab(x, y, vi, en, fill, anchor) { return S.t(n(x), n(y), vi, en, { size: 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function seg(a, b, color, w, cls, dash) {
    return '<line' + (cls ? ' class="' + cls + '"' : '') + ' x1="' + n(a[0]) + '" y1="' + n(a[1]) + '" x2="' + n(b[0]) + '" y2="' + n(b[1]) + '" stroke="' + color + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="7 6"' : '') + '/>';
  }
  function circ(c, r, fill, cls) { return '<circle class="' + (cls || 'ring') + '" cx="' + n(c[0]) + '" cy="' + n(c[1]) + '" r="' + n(r) + '" fill="' + (fill || '#dbeafe') + '" stroke="' + BLUE + '" stroke-width="3"/>'; }
  function dot(p, color, cls) { return '<circle class="' + (cls || 'dot') + '" cx="' + n(p[0]) + '" cy="' + n(p[1]) + '" r="5" fill="' + (color || INK) + '"/>'; }
  /** The point at distance r from c; deg is counted anticlockwise from the right. */
  function at(c, r, deg) { var t = deg * Math.PI / 180; return [c[0] + r * Math.cos(t), c[1] - r * Math.sin(t)]; }
  function mid(a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }
  function toward(p, z, k) { var l = Math.hypot(z[0] - p[0], z[1] - p[1]); return [p[0] + (z[0] - p[0]) / l * k, p[1] + (z[1] - p[1]) / l * k]; }
  /** The small square of a right angle at p, between the directions of a and b. */
  function square(p, a, b, color) {
    var u = toward(p, a, 13), v = toward(p, b, 13);
    return '<path class="right" d="M' + n(u[0]) + ',' + n(u[1]) + ' L' + n(u[0] + v[0] - p[0]) + ',' + n(u[1] + v[1] - p[1]) + ' L' + n(v[0]) + ',' + n(v[1]) + '" fill="none" stroke="' + (color || RED) + '" stroke-width="2.5"/>';
  }
  /** k short strokes across the middle of ab: segments with the same k are equal. */
  function ticks(a, b, k, color) {
    var l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], m = mid(a, b), out = '';
    for (var i = 0; i < k; i++) {
      var s = (i - (k - 1) / 2) * 7, z = [m[0] + u[0] * s, m[1] + u[1] * s];
      out += seg([z[0] - u[1] * 8, z[1] + u[0] * 8], [z[0] + u[1] * 8, z[1] - u[0] * 8], color, 3);
    }
    return out;
  }

  /* Hook: a paper disc without a centre mark, then the same disc folded in half. */
  var picHook = card('<circle class="paper" cx="108" cy="104" r="84" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="3"/>' +
    S.arrow(204, 104, 246, 104, GREY) + '<path class="half" d="M306,20 A84,84 0 0 1 306,188 Z" fill="#fde68a" stroke="' + AMBER + '" stroke-width="3"/>' +
    lab(108, 218, 'Tờ giấy tròn', 'Paper disc', INK) + lab(306, 218, 'Gấp đôi', 'Folded in half', INK), 250);

  /* Chain 1: a string of length R turns around O. */
  var picDef = (function () {
    var O = [130, 112], R = 86, s = circ(O, R);
    [80, 200, 320].forEach(function (a) { s += seg(O, at(O, R, a), RED, 3, 'radius') + ticks(O, at(O, R, a), 1, RED) + dot(at(O, R, a), GREEN); });
    return card(s + dot(O) + same(110, 100, 'O', INK, 'end') + same(306, 104, 'OM = R', RED) + same(at(O, R, 320)[0] + 14, at(O, R, 320)[1] + 16, 'M', GREEN, 'start'), 224);
  })();

  /* Chain 2: only the edge, or the edge and the inside. */
  var picDisc = card(circ([104, 92], 72, 'none') + dot([104, 92]) + circ([296, 92], 72, '#93c5fd') + dot([296, 92]) +
    lab(104, 194, 'Đường tròn', 'Circle', BLUE) + lab(296, 194, 'Hình tròn', 'Disc', BLUE) + same(104, 124, 'O') + same(296, 124, 'O'), 226);

  /* Chain 3: C inside, A on, B outside; R = 80. */
  var picPos = (function () {
    var O = [116, 118], C = at(O, 48, 160), A = at(O, 80, 75), B = at(O, 122, 15);
    return card(circ(O, 80) + seg(O, C, BLUE, 3, 'OC') + seg(O, A, GREEN, 3, 'OA') + seg(O, B, RED, 3, 'OB') + dot(O) + dot(C, BLUE) + dot(A, GREEN) + dot(B, RED) +
      same(116, 150, 'O') + same(C[0] - 4, C[1] - 13, 'C', BLUE) + same(A[0] + 4, A[1] - 13, 'A', GREEN) + same(B[0] + 14, B[1] + 8, 'B', RED, 'start') +
      same(330, 46, 'OA = R', GREEN) + same(330, 146, 'OB > R', RED) + same(330, 186, 'OC < R', BLUE), 214);
  })();

  /* Chain 4: M(4; 2) and (O; 4), 26 units for 1. */
  var picCoord = (function () {
    var O = [130, 126], k = 26, M = [O[0] + 4 * k, O[1] - 2 * k], H = [M[0], O[1]], s = circ(O, 4 * k);
    s += seg([14, O[1]], [276, O[1]], GREY, 2) + seg([O[0], 12], [O[0], 240], GREY, 2);
    for (var i = -4; i <= 5; i++) if (i) s += seg([O[0] + i * k, O[1] - 4], [O[0] + i * k, O[1] + 4], GREY, 2) + (i < 5 ? seg([O[0] - 4, O[1] + i * k], [O[0] + 4, O[1] + i * k], GREY, 2) : '');
    return card(s + seg(O, H, AMBER, 4, 'x') + seg(H, M, AMBER, 4, 'y') + seg(O, M, RED, 3, 'OM') + dot(O) + dot(M, RED) + same(117, 152, 'O', INK, 'end') + same(M[0] + 12, M[1] - 4, 'M', RED, 'start') +
      same(O[0] + 52, 154, '4', AMBER) + same(M[0] + 14, 108, '2', AMBER, 'start') + same(328, 176, 'OM² = 20', RED) + same(328, 210, 'R² = 16', BLUE), 252);
  })();

  /* Chain 5: right triangle ABC, O the midpoint of BC. */
  var picRight = (function () {
    var O = [130, 118], R = 88, A = at(O, R, 58), B = [42, 118], C = [218, 118];
    return card(circ(O, R) + seg(B, C, BLUE, 4, 'BC') + seg(A, B, INK, 3, 'AB') + seg(A, C, INK, 3, 'AC') + seg(A, O, RED, 3, 'AO') + square(A, B, C) + ticks(B, O, 1, RED) + ticks(O, C, 1, RED) + ticks(A, O, 1, RED) +
      dot(O) + dot(A) + dot(B) + dot(C) + same(130, 150, 'O') + same(A[0] + 8, A[1] - 10, 'A', INK, 'start') + same(28, 126, 'B', INK, 'end') + same(232, 126, 'C', INK, 'start') + same(316, 60, 'R = BC : 2', BLUE), 216);
  })();

  /* Chain 6: half a turn around O. */
  var picHalfTurn = (function () {
    var O = [200, 112], R = 86, M = at(O, R, 35), N = at(O, R, 215);
    return card(circ(O, R) + seg(O, M, RED, 3, 'OM') + seg(O, N, RED, 3, 'ON') + ticks(O, M, 1, RED) + ticks(O, N, 1, RED) + dot(O) + dot(M, GREEN) + dot(N, GREEN) +
      same(210, 142, 'O') + same(M[0] + 14, M[1], 'M', GREEN, 'start') + same(N[0] - 14, N[1] + 16, 'M′', GREEN, 'end'), 224);
  })();

  /* Chain 7: folding along d through O; the thin lines are other axes. */
  var picAxis = (function () {
    var O = [190, 122], R = 84, M = at(O, R, 48), N = at(O, R, -8), s = circ(O, R);   // d has direction 20 degrees
    [95, 130].forEach(function (a) { s += seg(at(O, 106, a), at(O, 106, a + 180), GREY, 2, 'axis', true); });
    s += seg(at(O, 124, 20), at(O, 124, 200), AMBER, 4, 'd') + seg(M, N, RED, 3, 'MN', true) + square(mid(M, N), O, M);
    return card(s + dot(O) + dot(M, GREEN) + dot(N, GREEN) + same(146, 124, 'O') + same(M[0] + 12, M[1] - 4, 'M', GREEN, 'start') + same(N[0] + 14, N[1] + 16, 'M′', GREEN, 'start') + same(322, 82, 'd', AMBER, 'start'), 244);
  })();

  /* Chain 8: the perpendicular bisector of chord AB. */
  var picBis = (function () {
    var O = [200, 126], R = 86, A = at(O, R, 142), B = at(O, R, 38), H = mid(A, B);
    return card(circ(O, R) + seg([200, 14], [200, 238], AMBER, 4, 'd') + seg(A, B, GREEN, 4, 'AB') + seg(O, A, RED, 3, 'OA') + seg(O, B, RED, 3, 'OB') + ticks(O, A, 1, RED) + ticks(O, B, 1, RED) + square(H, O, B) +
      dot(O) + dot(A, GREEN) + dot(B, GREEN) + same(218, 148, 'O', INK, 'start') + same(A[0] - 14, A[1] + 2, 'A', GREEN, 'end') + same(B[0] + 14, B[1] + 2, 'B', GREEN, 'start') + same(214, 32, 'd', AMBER, 'start'), 250);
  })();

  /* Chain 9: chord CD misses O, AB is a diameter. */
  var picChord = (function () {
    var O = [180, 104], R = 84, C = at(O, R, 155), D = at(O, R, 45);
    return card(circ(O, R) + seg([96, 104], [264, 104], BLUE, 4, 'AB') + seg(C, D, GREEN, 4, 'CD') + seg(O, C, RED, 3, 'OC', true) + seg(O, D, RED, 3, 'OD', true) + dot(O) + dot(C, GREEN) + dot(D, GREEN) + dot([96, 104], BLUE) + dot([264, 104], BLUE) +
      same(180, 134, 'O') + same(82, 120, 'A', BLUE, 'end') + same(278, 112, 'B', BLUE, 'start') + same(C[0] - 12, C[1] - 4, 'C', GREEN, 'end') + same(D[0] + 14, D[1], 'D', GREEN, 'start') + same(200, 222, 'CD < OC + OD = 2R', RED), 236);
  })();

  /* p1: a goat on a slack 4 m rope, 30 units for 1 m: OK = 3 m, the rope is drawn 4 m long. */
  var ROPE = 30, SAG = 71.95;
  var picGoat = (function () {
    var O = [90, 74], K = [90 + 3 * ROPE, 74];
    return card('<rect x="0" y="0" width="400" height="190" rx="16" fill="#dcfce7"/>' + '<path class="rope" d="M' + O[0] + ',74 Q' + (O[0] + 1.5 * ROPE) + ',' + n(74 + 1 * SAG) + ' ' + K[0] + ',74" fill="none" stroke="' + AMBER + '" stroke-width="4"/>' +
      dot(O) + dot(K, RED) + '<ellipse cx="238" cy="80" rx="34" ry="17" fill="#ffffff" stroke="' + INK + '" stroke-width="2.5"/><path d="M216,94 V120 M228,96 V122 M250,96 V122 M262,92 V118 M272,76 L282,66" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/><ellipse cx="194" cy="62" rx="14" ry="9" fill="#ffffff" stroke="' + INK + '" stroke-width="2.5"/>' +
      same(76, 60, 'O') + same(168, 50, 'K', RED, 'end') + lab(200, 150, 'Dây 4 m, đang chùng', '4 m rope, slack', AMBER), 190);
  })();

  /* p4: a paper disc with a round red dot near its edge; no fold is drawn. */
  var picSpot = card('<circle class="ring" cx="150" cy="106" r="88" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="3"/>' + dot([150, 106]) + '<circle class="spot" cx="196" cy="60" r="12" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>' +
    same(150, 138, 'O') + lab(312, 48, 'Chấm đỏ', 'Red dot', RED), 212);

  /* p6: chord AM, angle OAM = 35 degrees. */
  var picIso = (function () {
    var O = [200, 100], R = 88, A = at(O, R, 215), M = at(O, R, -35), u = toward(A, O, 30), v = toward(A, M, 30);
    return card(circ(O, R) + seg(O, A, BLUE, 3, 'OA') + seg(O, M, BLUE, 3, 'OM') + seg(A, M, GREEN, 4, 'AM') + '<path class="arc" d="M' + n(u[0]) + ',' + n(u[1]) + ' A30,30 0 0 1 ' + n(v[0]) + ',' + n(v[1]) + '" fill="none" stroke="' + RED + '" stroke-width="3"/>' +
      dot(O) + dot(A, GREEN) + dot(M, GREEN) + same(200, 82, 'O') + same(A[0] - 12, A[1] + 14, 'A', GREEN, 'end') + same(M[0] + 12, M[1] + 14, 'M', GREEN, 'start') + same(44, 104, '35°', RED) + seg([77, 106], toward(u, v, 9), RED, 2), 204);
  })();

  /* a1: router O in the corner, desks A(8; 9), B(7; 9), C(5; 11), 19 units for 1 m. The 12 m circle is left out on purpose. */
  var picWifi = (function () {
    var O = [70, 236], k = 19;
    function desk(x, y, name, anchor, dx, dy) { var p = [O[0] + x * k, O[1] - y * k]; return '<rect class="desk" x="' + n(p[0] - 6) + '" y="' + n(p[1] - 6) + '" width="12" height="12" fill="' + GREEN + '" stroke="' + GREEN + '" stroke-width="1"/>' + same(p[0] + dx, p[1] + dy, name, GREEN, anchor); }
    return card(seg([70, 16], O, GREY, 7, 'wall') + seg(O, [384, 236], GREY, 7, 'wall') + dot(O, RED) + '<path d="M84,214 A26,26 0 0 1 92,222 M90,204 A40,40 0 0 1 102,216" fill="none" stroke="' + RED + '" stroke-width="3"/>' +
      same(52, 244, 'O', RED, 'end') + desk(8, 9, 'A', 'start', 15, 8) + desk(7, 9, 'B', 'end', -15, 8) + desk(5, 11, 'C', 'end', -15, 8) + lab(300, 150, 'Phòng học lớn', 'Large classroom', INK) + lab(236, 268, 'Hai tường vuông góc', 'Perpendicular walls', GREY), 300);
  })();

  /* a2: a round table top, no centre mark, a long ruler beside it. */
  var picTable = card('<circle class="ring" cx="150" cy="106" r="90" fill="#fcd9a8" stroke="' + AMBER + '" stroke-width="5"/>' + '<rect x="272" y="12" width="30" height="188" rx="3" fill="#fef9c3" stroke="' + INK + '" stroke-width="2.5"/>' +
    Array.from({ length: 11 }, function (_, i) { return seg([273, 26 + 16 * i], [i % 5 ? 281 : 288, 26 + 16 * i], INK, 2); }).join('') + lab(350, 100, 'Thước', 'Ruler', INK) + lab(150, 112, 'Mặt bàn', 'Table top', AMBER), 212);

  /* a3: a pole and eight pupils in one straight line. */
  var picThrow = card(seg([200, 34], [200, 84], AMBER, 9) + '<ellipse cx="200" cy="86" rx="22" ry="7" fill="#fde68a" stroke="' + AMBER + '" stroke-width="2.5"/>' + lab(232, 58, 'Cọc', 'Pole', AMBER, 'start') +
    seg([20, 196], [380, 196], GREY, 3, 'row') + Array.from({ length: 8 }, function (_, i) { var x = 46 + 44 * i; return '<circle class="kid" cx="' + x + '" cy="150" r="9" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="2"/><path d="M' + x + ',160 V178 M' + x + ',178 L' + (x - 8) + ',194 M' + x + ',178 L' + (x + 8) + ',194" fill="none" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round"/>'; }).join('') +
    lab(200, 222, 'Tám bạn, một hàng ngang', 'Eight pupils, one row', INK), 256);

  /* Summary: three rows, a small picture beside each rule. */
  var picSummary = (function () {
    function row(k, small, vi, en) {
      var y = 10 + 76 * k;
      return '<rect x="12" y="' + y + '" width="376" height="68" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' + '<circle class="ring" cx="58" cy="' + (y + 34) + '" r="24" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' + small([58, y + 34]) + lab(238, y + 30, vi, en, INK);
    }
    function s3(p, c) { return '<circle cx="' + n(p[0]) + '" cy="' + n(p[1]) + '" r="4" fill="' + c + '"/>'; }
    return card(row(0, function (O) { return s3(at(O, 12, 150), BLUE) + s3(at(O, 24, 60), GREEN) + s3(at(O, 34, 0), RED); }, 'So OM với R', 'Compare OM with R') +
      row(1, function (O) { return seg(at(O, 31, 20), at(O, 31, 200), AMBER, 2.5) + seg(at(O, 31, 110), at(O, 31, 290), AMBER, 2.5) + s3(O, INK); }, 'Gấp qua O thì khít', 'Folds through O match') +
      row(2, function (O) { return seg(at(O, 24, 0), at(O, 24, 180), BLUE, 3) + seg(at(O, 24, 150), at(O, 24, 50), GREEN, 3); }, 'Đường kính dài nhất', 'Diameters are longest'), 240);
  })();

  /** Options as [vi, en, feedback vi, feedback en]; the first one of each list is the right one. */
  function options(list) {
    return list.map(function (o, i) {
      var x = { text: q(o[0], o[1]), feedback: q(o[2], o[3]) };
      if (i === 0) x.correct = true;
      return x;
    });
  }

  KL.registerLesson({
    id: 'm9-circle-intro',
    version: 2,
    minutes: 30,
    summary: q('Cái cọc và sợi dây, tờ giấy tròn, mặt bàn tròn có gì chung? Chỉ từ câu “mọi điểm cách tâm đúng bằng R”, con suy ra được rất nhiều điều.',
      'What do a pole with a rope, a paper disc and a round table have in common? From “every point is exactly R from the centre” you can work out a lot.'),

    terms: [
      { vi: 'đường tròn (O; R)', en: 'circle (O; R)', note: q('hình gồm tất cả các điểm cách O một khoảng bằng R (R > 0)', 'the set of all points at distance R from O (R > 0)') },
      { vi: 'hình tròn (O; R)', en: 'disc (O; R)', note: q('gồm các điểm nằm trên và nằm trong đường tròn (O; R)', 'all points on or inside circle (O; R)') },
      { vi: 'tâm đối xứng', en: 'centre of symmetry', note: q('lấy đối xứng qua điểm này thì hình trùng với chính nó; đường tròn có tâm đối xứng là O', 'turning the shape half a turn around this point gives the same shape; for a circle it is O') },
      { vi: 'trục đối xứng', en: 'axis of symmetry', note: q('đường thẳng mà gấp theo nó thì hai nửa hình trùng khít', 'a line along which the two halves match when folded') },
      { vi: 'dây và đường kính', en: 'chord and diameter', note: q('dây nối hai điểm trên đường tròn; đường kính là dây đi qua tâm', 'a chord joins two points on the circle; a diameter is a chord through the centre') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-17', title: { vi: 'Mở đầu về đường tròn', en: 'Introduction to circles' }, url: 'https://www.youtube.com/watch?v=uVRnn5iv3AQ' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Phan Tiến', verified: '2026-12-17', title: { vi: 'Đường tròn, dây, đường kính', en: 'Circles, chords and diameters' }, url: 'https://www.youtube.com/watch?v=0jUqGQshM1g' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Bài 13 Chương V', en: 'Lesson 13, Chapter V' }, url: 'https://www.youtube.com/watch?v=HTpGNUYGzQo' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Circles, radius, diameter, chords & symmetry (tiếng Anh)', 'Circles, radius, diameter, chords & symmetry (English)'), url: search('circle radius diameter chord center symmetry geometry') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Points inside, on, or outside a circle (tiếng Anh)', 'Points inside, on, or outside a circle (English)'), url: search('points inside on outside a circle distance from center') }
    ],

    steps: {
      hook: {
        scenario: q('Con cắt được một tờ giấy hình tròn nhưng không có dấu tâm. Con không dùng thước hay com-pa, chỉ gấp đôi tờ giấy cho hai nửa trùng khít rồi mở ra.',
          'You have a round piece of paper with no centre mark. No ruler, no compass: you may only fold the paper in half so that the two halves match, then open it.'),
        figure: { svg: picHook, alt: q('Một tờ giấy hình tròn không có dấu tâm, bên cạnh là tờ giấy ấy gấp đôi lại.', 'A round piece of paper with no centre mark; beside it, the same paper folded in half.') },
        prompt: q('Cần ít nhất mấy nếp gấp như thế để biết chắc tâm ở đâu?', 'What is the smallest number of such folds that shows exactly where the centre is?'),
        options: [
          { text: q('1 nếp gấp', '1 fold') },
          { text: q('2 nếp gấp', '2 folds') },
          { text: q('4 nếp gấp', '4 folds') }
        ],
        answer: 1,
        reveal: q('Hai nếp là đủ. Nếp gấp đôi nào cũng đi qua tâm, nhưng một nếp mới cho con một đường thẳng, tâm nằm đâu đó trên đường ấy. Nếp thứ hai cắt nếp thứ nhất ở đúng một điểm, đó là tâm.',
          'Two folds are enough. Every such fold passes through the centre, but one fold only gives a line with the centre somewhere on it. The second fold crosses the first at exactly one point: the centre.')
      },

      explore: {
        intro: q('Có hai trò: **Điểm ở đâu?** và **Lấy đối xứng**. Mỗi trò có 6 hình. Con đoán trước rồi hình mới hiện ra. Mỗi hình chỉ tính lần đoán đầu tiên.',
          'There are two games: **Where is the point?** and **Reflect it**. Each has 6 cases. Guess first; then the picture appears. Only the first guess of each case counts.'),
        widget: 'm9-circle-intro/point-pos',
        tasks: [
          { id: 'hit-on', auto: true, text: q('Ở trò Điểm ở đâu, đoán đúng ngay lần đầu vị trí của M ở 4 hình.', 'In Where is the point, guess where M is right the first time in 4 cases.') },
          { id: 'hit-out', auto: true, text: q('Ở trò Lấy đối xứng, đoán đúng ngay lần đầu vị trí của N ở 4 hình.', 'In Reflect it, guess where N lands right the first time in 4 cases.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              { svg: picDef, alt: q('Ba đoạn thẳng bằng nhau nối tâm O với ba điểm trên đường tròn.', 'Three equal segments join the centre O to three points on the circle.'),
                text: q('Com-pa giữ nguyên độ mở R nên mọi điểm M vẽ ra đều cách O đúng R. Đó là đường tròn (O; R).', 'A compass keeps its opening R, so every point M it draws is exactly R from O. That is circle (O; R).') },
              { svg: picDisc, alt: q('Bên trái chỉ có đường viền, bên phải tô cả phần bên trong.', 'Only the edge on the left; the inside is filled on the right.'),
                text: q('Đường tròn chỉ là đường viền. Thêm mọi điểm bên trong nữa thì thành hình tròn.', 'A circle is only the edge. Add every point inside and you get a disc.') },
              { svg: picPos, alt: q('Điểm C nằm trong, A nằm trên, B nằm ngoài đường tròn (O).', 'C is inside, A is on and B is outside circle (O).'),
                text: q('Muốn biết một điểm ở đâu, con so khoảng cách từ O đến điểm ấy với R.', 'To place a point, compare its distance from O with R.') },
              { svg: picCoord, alt: q('Đường tròn tâm O bán kính 4 trên hệ trục toạ độ, điểm M(4; 2) nằm ngoài.', 'A circle with centre O and radius 4 on coordinate axes; the point M(4, 2) is outside.'),
                text: q('M(4; 2) và (O; 4): OM² = 4² + 2² = 20, lớn hơn R² = 16, nên M nằm ngoài.', 'M(4, 2) and (O; 4): OM² = 4² + 2² = 20 is more than R² = 16, so M is outside.') },
              { svg: picRight, alt: q('Tam giác ABC vuông tại A, O là trung điểm của BC, đường tròn tâm O đi qua ba đỉnh.', 'Triangle ABC with a right angle at A; O is the midpoint of BC and the circle passes through all three corners.'),
                text: q('Tam giác vuông có trung tuyến AO bằng nửa cạnh huyền BC. Vậy đường tròn (O; OA) đi qua cả ba đỉnh.', 'In a right triangle, the median AO is half the hypotenuse BC. So circle (O; OA) passes through all three corners.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Hoành độ và tung độ của M đều không vượt quá R thì M vẫn có thể nằm ngoài. Con phải tính OM theo đường thẳng nối O với M.', 'Even if neither coordinate of M is more than R, M can still be outside. Work out OM along the straight line from O to M.') },
          {
            type: 'check',
            question: {
              id: 'm9ci-w1', type: 'mcq', kind: 'explain',
              prompt: q('Trong mặt phẳng toạ độ Oxy, cho đường tròn (O; 6) và điểm M(−3; 5). Điểm M nằm ở đâu?', 'In the coordinate plane Oxy, take circle (O; 6) and the point M(−3, 5). Where is M?'),
              options: options([
                ['Nằm trong đường tròn', 'Inside the circle', 'OM² = 34, còn R² = 36.', 'OM² = 34, while R² = 36.'],
                ['Nằm trên đường tròn', 'On the circle', 'Muốn vậy thì OM phải bằng đúng 6. Con tính OM² rồi so với 6².', 'For that, OM must be exactly 6. Work out OM² and compare it with 6².'],
                ['Nằm ngoài đường tròn', 'Outside the circle', 'Đi ngang 3 rồi đi dọc 5 là đi vòng. Đường thẳng từ O đến M ngắn hơn, con tính lại OM.', 'Going 3 across and then 5 up is a detour. The straight path from O to M is shorter; work out OM again.']
              ]),
              explain: q('OM² = 3² + 5² = 34. Vì 34 < 36 nên OM < 6, điểm M nằm trong đường tròn (O; 6), sát viền.', 'OM² = 3² + 5² = 34. Since 34 < 36, OM < 6, so M is inside circle (O; 6), close to its edge.')
            }
          },
          {
            type: 'chain',
            items: [
              { svg: picHalfTurn, alt: q('M và M′ ở hai đầu một đường kính, O ở chính giữa.', 'M and M′ at the two ends of a diameter with O in the middle.'),
                text: q('Lấy đối xứng qua O thì OM′ = OM = R, nên M′ cũng nằm trên đường tròn. O là tâm đối xứng.', 'Reflect M through O: OM′ = OM = R, so M′ is on the circle too. O is the centre of symmetry.') },
              { svg: picAxis, alt: q('Đường thẳng d qua O, M và M′ đối xứng qua d; hai đường nét đứt khác cũng qua O.', 'Line d through O with M and M′ on both sides; two other dashed lines also pass through O.'),
                text: q('Gấp theo d qua O thì OM khít OM′, M′ vẫn trên đường tròn. Đường thẳng nào qua O cũng là trục đối xứng.', 'Fold along d through O: OM lands on OM′, so M′ is still on the circle. Every line through O is an axis of symmetry.') },
              { svg: picBis, alt: q('Dây AB và đường thẳng d vuông góc với AB tại trung điểm, d đi qua O.', 'Chord AB and line d, perpendicular to AB at its midpoint; d passes through O.'),
                text: q('Dây AB có OA = OB nên O nằm trên đường trung trực d của AB. Vì thế d cũng là trục đối xứng.', 'For chord AB, OA = OB, so O lies on its perpendicular bisector d. That makes d an axis too.') },
              { svg: picChord, alt: q('Đường kính AB và dây CD không đi qua O.', 'Diameter AB and chord CD, which misses O.'),
                text: q('Dây CD không qua O thì trong tam giác OCD, CD < OC + OD = 2R. Đường kính là dây dài nhất.', 'If chord CD misses O, it is a side of triangle OCD, so CD < OC + OD = 2R. Diameters are the longest chords.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Dây nào cũng chia đường tròn làm hai phần. Nhưng gấp theo dây không qua tâm thì hai phần ấy không khít nhau.', 'Any chord cuts a circle into two parts. But if you fold along a chord that misses the centre, the parts do not match.') }
        ]
      },

      summary: {
        figure: { svg: picSummary, alt: q('Ba ý chính: so OM với R, gấp qua O thì khít, đường kính là dây dài nhất.', 'Three ideas: compare OM with R, folds through O match, diameters are the longest chords.') },
        keyPoints: [
          { svg: picPos, alt: q('Điểm C nằm trong, A nằm trên, B nằm ngoài.', 'C inside, A on, B outside.'), text: q('OM < R: trong. OM = R: trên. OM > R: ngoài.', 'OM < R: inside. OM = R: on. OM > R: outside.') },
          { svg: picAxis, alt: q('Vài đường thẳng qua O.', 'Some lines through O.'), text: q('O là tâm đối xứng, mỗi đường thẳng qua O là trục đối xứng.', 'O is the centre of symmetry; every line through O is an axis.') },
          { svg: picChord, alt: q('Đường kính AB và dây CD.', 'Diameter AB and chord CD.'), text: q('Đường kính bằng 2R và là dây dài nhất.', 'A diameter is 2R long and is the longest chord.') },
          { svg: picRight, alt: q('Đường tròn đi qua ba đỉnh tam giác vuông.', 'The circle through the corners of a right triangle.'), text: q('Đường tròn đường kính BC đi qua đỉnh góc vuông A.', 'The circle with diameter BC passes through the right-angle corner A.') }
        ],
        links: [
          { lesson: 'm9-inscribed-angles', note: q('Sắp tới con so góc ở tâm với góc nội tiếp. Con sẽ dùng lại bán kính, dây và đường kính.', 'Soon you will compare central and inscribed angles. Radii, chords and diameters come back there.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm9ci-p1', type: 'mcq', kind: 'explain',
            figure: { svg: picGoat, alt: q('Con dê buộc vào cọc O bằng dây 4 m, dây đang chùng, đầu dây ở K.', 'A goat tied to stake O with a 4 m rope; the rope is slack and its end is at K.') },
            prompt: q('Con dê được buộc vào cọc O bằng sợi dây dài 4 m. Đầu dây ở cổ dê là điểm K. Lúc này dây đang chùng. Nói thế nào về K là đúng?', 'A goat is tied to stake O with a 4 m rope. The end of the rope at its neck is point K. Right now the rope is slack. Which is true about K?'),
            options: options([
              ['K thuộc hình tròn (O; 4 m), không thuộc đường tròn', 'K is in disc (O; 4 m) but not on the circle', 'Dây chùng thì OK ngắn hơn 4 m.', 'With a slack rope, OK is less than 4 m.'],
              ['K thuộc đường tròn (O; 4 m), không thuộc hình tròn', 'K is on circle (O; 4 m) but not in the disc', 'Con xem lại hình tròn gồm những điểm nào. Có điểm nào của đường viền bị bỏ ra không?', 'Check which points make up a disc. Is any point of the edge left out?'],
              ['K thuộc cả đường tròn (O; 4 m) lẫn hình tròn', 'K is both on circle (O; 4 m) and in the disc', 'Muốn ở trên đường viền thì dây phải thế nào? Con nhìn sợi dây trong hình.', 'What must the rope be like for K to reach the edge? Look at the rope in the picture.']
            ]),
            explain: q('Dây chùng nên OK < 4 m, K nằm trong đường tròn. Dê ăn cỏ được trong cả hình tròn, nhưng chỉ khi dây căng thì K mới ở trên đường tròn.', 'The rope is slack, so OK < 4 m and K is inside the circle. The goat can graze over the whole disc, but K is on the circle only when the rope is tight.')
          },
          {
            id: 'm9ci-p2', type: 'mcq', kind: 'compute',
            prompt: q('Bán kính R của đường tròn (O; R) là một số nguyên xăng-ti-mét. Biết OK = 8,4 cm, OL = 9,7 cm, điểm K nằm trong còn điểm L nằm ngoài đường tròn. R bằng bao nhiêu?', 'The radius R of circle (O; R) is a whole number of centimetres. OK = 8.4 cm and OL = 9.7 cm; K is inside the circle and L is outside. What is R?'),
            options: options([
              ['9 cm', '9 cm', 'R phải lớn hơn OK và nhỏ hơn OL.', 'R must be more than OK and less than OL.'],
              ['8 cm', '8 cm', 'Con so OK với bán kính này xem K có còn nằm trong không.', 'Compare OK with this radius. Is K still inside?'],
              ['10 cm', '10 cm', 'Con so OL với bán kính này xem L có còn nằm ngoài không.', 'Compare OL with this radius. Is L still outside?'],
              ['18 cm', '18 cm', 'Đề hỏi bán kính, không hỏi đường kính. Con so OL với số này.', 'The question asks for the radius, not the diameter. Compare OL with this number.']
            ]),
            explain: q('K nằm trong nên R > 8,4. L nằm ngoài nên R < 9,7. Số nguyên duy nhất ở giữa là 9, vậy R = 9 cm.', 'K is inside, so R > 8.4. L is outside, so R < 9.7. The only whole number between them is 9, so R = 9 cm.')
          },
          {
            id: 'm9ci-p3', type: 'mcq', kind: 'compute',
            prompt: q('Điểm M nằm trên đường tròn (O; 11 cm). N đối xứng với M qua O. P đối xứng với M qua một đường thẳng đi qua O. Tính MN và OP.', 'Point M is on circle (O; 11 cm). N is the reflection of M through O. P is the reflection of M across a line through O. Find MN and OP.'),
            options: options([
              ['MN = 22 cm, OP = 11 cm', 'MN = 22 cm, OP = 11 cm', 'N và P đều nằm trên đường tròn, còn O là trung điểm của MN.', 'N and P are both on the circle, and O is the midpoint of MN.'],
              ['MN = 11 cm, OP = 11 cm', 'MN = 11 cm, OP = 11 cm', 'Con mới đi từ M đến O. Còn đoạn từ O đến N nữa.', 'You only went from M to O. There is still the part from O to N.'],
              ['MN = 22 cm, OP = 22 cm', 'MN = 22 cm, OP = 22 cm', 'P nằm trên đường tròn. Con xem OP là bán kính hay đường kính.', 'P is on the circle. Is OP a radius or a diameter?'],
              ['MN = 22 cm, chưa tính được OP', 'MN = 22 cm, OP cannot be found', 'Gấp theo đường thẳng ấy thì O đứng yên, M rơi vào P. Đoạn OM rơi vào đoạn nào?', 'Fold along that line: O stays put and M lands on P. Which segment does OM land on?']
            ]),
            explain: q('O là trung điểm của MN nên MN = 2 · 11 = 22 cm. Đường thẳng qua O là trục đối xứng của đường tròn, nên P cũng nằm trên đường tròn và OP = 11 cm.', 'O is the midpoint of MN, so MN = 2 · 11 = 22 cm. A line through O is an axis of the circle, so P is on the circle too and OP = 11 cm.')
          },
          {
            id: 'm9ci-p4', type: 'mcq', kind: 'find-error',
            figure: { svg: picSpot, alt: q('Đĩa giấy tròn tâm O có in một chấm đỏ ở gần mép.', 'A round paper disc with centre O and a red dot printed near its edge.') },
            prompt: q('Đĩa giấy tròn tâm O có in một chấm đỏ gần mép. Huy nói: “Gấp theo đường thẳng nào qua O thì hai nửa cũng trùng khít, kể cả hình in.” Huy sai ở đâu?', 'A round paper disc with centre O has a red dot printed near its edge. Huy says, “Fold along any line through O and the two halves match, print included.” What is wrong?'),
            options: options([
              ['Đường gấp còn phải đi qua tâm chấm đỏ', 'The fold must also pass through the centre of the dot', 'Lúc ấy chấm đỏ cũng được chia đôi.', 'Then the dot is folded in half as well.'],
              ['Đĩa đã có chấm đỏ thì không gấp khít được', 'With a dot on it, the disc can never be folded to match', 'Con thử tìm một nếp gấp chia đôi được cả đĩa lẫn chấm.', 'Try to find a fold that halves both the disc and the dot.'],
              ['Chỉ gấp ngang hoặc gấp dọc thì mới khít', 'Only a horizontal or a vertical fold will match', 'Con gấp ngang thử. Chấm đỏ ở nửa trên sẽ rơi vào đâu?', 'Try the horizontal fold. Where does the dot in the top half land?']
            ]),
            explain: q('Viền đĩa thì gấp qua O kiểu nào cũng khít. Muốn chấm đỏ khít với chính nó, đường gấp phải đi qua tâm của chấm. Vậy đĩa này chỉ còn một trục đối xứng.', 'The edge matches for any fold through O. For the dot to match itself, the fold must pass through its centre. So this disc has only one axis of symmetry.')
          },
          {
            id: 'm9ci-p5', type: 'mcq', kind: 'what-if',
            prompt: q('Com-pa đang mở 8 cm. Con vẽ một đường tròn, trong đó có một dây dài 13 cm. Nếu com-pa chỉ mở 6 cm thì trong đường tròn mới có vẽ được dây dài 13 cm không?', 'Your compass is open 8 cm. You draw a circle and a chord 13 cm long in it. If the compass were open only 6 cm, could the new circle have a 13 cm chord?'),
            options: options([
              ['Không vẽ được dây nào dài như thế', 'No, not a single chord is that long', 'Dây dài nhất của đường tròn mới chỉ dài 12 cm.', 'The longest chord of the new circle is only 12 cm.'],
              ['Vẽ được, nhưng dây ấy phải đi qua tâm', 'Yes, but the chord must pass through the centre', 'Con tính xem dây đi qua tâm của đường tròn mới dài bao nhiêu.', 'Work out how long a chord through the centre of the new circle is.'],
              ['Vẽ được, và dây ấy không đi qua tâm', 'Yes, and the chord misses the centre', 'Dây không qua tâm thì dài hơn hay ngắn hơn đường kính? Con tính đường kính mới.', 'Is a chord that misses the centre longer or shorter than a diameter? Work out the new diameter.']
            ]),
            explain: q('Đường tròn đầu có đường kính 16 cm nên có dây 13 cm. Đường tròn mới có đường kính 2 · 6 = 12 cm, mà 13 > 12 nên không có dây nào dài 13 cm.', 'The first circle has diameter 16 cm, so it has 13 cm chords. The new one has diameter 2 · 6 = 12 cm. Since 13 > 12, none of its chords is 13 cm long.')
          },
          {
            id: 'm9ci-p6', type: 'mcq', kind: 'connect',
            figure: { svg: picIso, alt: q('Đường tròn (O) có dây AM không đi qua tâm, góc OAM bằng 35°.', 'Circle (O) with chord AM, which misses the centre; angle OAM is 35°.') },
            prompt: q('AM là một dây không đi qua tâm của đường tròn (O), góc OAM = 35°. Con nhớ lại tổng ba góc của tam giác. Góc AOM bằng bao nhiêu?', 'AM is a chord of circle (O) that misses the centre, and angle OAM = 35°. Remember the angle sum of a triangle. How large is angle AOM?'),
            options: options([
              ['110°', '110°', 'Tam giác OAM có hai cạnh là bán kính.', 'Two sides of triangle OAM are radii.'],
              ['145°', '145°', 'Con mới bớt đi một góc 35°. Góc ở M thì bao nhiêu độ?', 'You took away only one angle of 35°. How large is the angle at M?'],
              ['55°', '55°', 'Con coi góc nào là góc vuông? Hình không cho góc vuông nào cả.', 'Which angle did you treat as a right angle? None is given.']
            ]),
            explain: q('A và M nằm trên (O) nên OA = OM, tam giác OAM cân tại O. Góc OMA cũng bằng 35°, vậy góc AOM = 180° − 2 · 35° = 110°. Ở bài Góc nội tiếp sắp học, con sẽ dùng lại tam giác cân này.', 'A and M are on (O), so OA = OM and triangle OAM is isosceles. Angle OMA is also 35°, so angle AOM = 180° − 2 · 35° = 110°. You will use this triangle again in the coming lesson on inscribed angles.')
          }
        ]
      },

      apply: {
        intro: q('Con chọn chỗ ngồi bắt được sóng Wi-Fi, tìm tâm một mặt bàn và kẻ vạch cho một trò chơi công bằng.', 'Choose a seat with good Wi-Fi, find the centre of a table top and draw a fair line for a game.'),
        mission: q('Úp một cái bát lên giấy và vẽ theo miệng bát. Dùng thước tìm dây dài nhất rồi lấy trung điểm. Sau đó cắt hình ra, gấp đôi hai lần để kiểm tra xem con tìm đúng tâm chưa.',
          'Turn a bowl upside down on paper and trace its rim. Use a ruler to find the longest chord and mark its midpoint. Then cut the shape out and fold it in half twice to check your centre.'),
        questions: [
          {
            id: 'm9ci-a1', type: 'mcq', kind: 'real-world',
            figure: { svg: picWifi, alt: q('Phòng học nhìn từ trên xuống, bộ phát Wi-Fi ở góc phòng O và ba bàn A, B, C.', 'A classroom seen from above, the Wi-Fi router in corner O and three desks A, B, C.') },
            prompt: q('Bộ phát Wi-Fi đặt ở góc phòng O, coi như sóng mạnh trong vòng 12 m. Khoảng cách từ mỗi bàn đến hai bức tường vuông góc được ghi bên dưới. Con ngồi bàn nào để có sóng mạnh?', 'A Wi-Fi router is in corner O. Assume the signal is strong within 12 m. The distances from each desk to the two perpendicular walls are given below. Which desk has a strong signal?'),
            options: options([
              ['Bàn B, cách hai tường 7 m và 9 m', 'Desk B, 7 m and 9 m from the walls', '7² + 9² = 130, nhỏ hơn 12² = 144.', '7² + 9² = 130 is less than 12² = 144.'],
              ['Bàn A, cách hai tường 8 m và 9 m', 'Desk A, 8 m and 9 m from the walls', 'Hai số đều nhỏ hơn 12 nhưng chưa đủ. Con tính bình phương khoảng cách từ O rồi so với 12².', 'Both numbers are under 12, but that is not enough. Work out the squared distance from O and compare it with 12².'],
              ['Bàn C, cách hai tường 5 m và 11 m', 'Desk C, 5 m and 11 m from the walls', 'Bàn này gần một bức tường, nhưng có gần O không? Con tính 5² + 11².', 'This desk is close to one wall, but is it close to O? Work out 5² + 11².']
            ]),
            explain: q('Bình phương khoảng cách tới O của bàn A là 145, bàn B là 130, bàn C là 146. Chỉ có 130 nhỏ hơn 12² = 144, nên chỉ bàn B nằm trong vùng sóng mạnh.', 'The squared distance from O is 145 for desk A, 130 for desk B and 146 for desk C. Only 130 is less than 12² = 144, so only desk B is in the strong zone.')
          },
          {
            id: 'm9ci-a2', type: 'mcq', kind: 'real-world',
            figure: { svg: picTable, alt: q('Mặt bàn gỗ hình tròn không có dấu tâm, bên cạnh là một cây thước dài.', 'A round wooden table top with no centre mark and a long ruler beside it.') },
            prompt: q('Bác thợ mộc cần khoan lỗ đúng tâm một mặt bàn tròn. Gỗ thì không gấp được, bác chỉ có cây thước dài và bút chì. Bác nên làm cách nào?', 'A carpenter must drill a hole at the exact centre of a round table top. Wood cannot be folded, and there is only a long ruler and a pencil. What should the carpenter do?'),
            options: options([
              ['Xoay thước tìm dây dài nhất, rồi lấy trung điểm', 'Turn the ruler to find the longest chord, then mark its midpoint', 'Dây dài nhất là đường kính, mà tâm chia đôi đường kính.', 'The longest chord is a diameter, and the centre halves it.'],
              ['Kẻ một dây bất kì, đo rồi lấy trung điểm của dây', 'Draw any chord, measure it and mark its midpoint', 'Con thử kẻ một dây ngắn sát mép bàn. Trung điểm của dây ấy ở đâu?', 'Try a short chord close to the edge. Where is its midpoint?'],
              ['Kẻ hai dây bất kì cắt nhau, rồi lấy giao điểm', 'Draw any two chords that cross and mark the point where they meet', 'Con thử vẽ hai dây cắt nhau ở gần mép bàn. Chỗ cắt ấy có cách đều viền không?', 'Try two chords that cross near the edge. Is that point equally far from the rim all round?']
            ]),
            explain: q('Giữ một đầu thước ở một điểm trên mép bàn rồi xoay thước. Chỗ đo được dài nhất chính là đường kính. Trung điểm của đường kính là tâm mặt bàn.', 'Keep one end of the ruler at a point on the edge and turn the ruler. The longest measure is a diameter. The midpoint of a diameter is the centre of the table top.')
          },
          {
            id: 'm9ci-a3', type: 'open', kind: 'real-world',
            figure: { svg: picThrow, alt: q('Tám bạn đứng thành một hàng ngang trước một cái cọc.', 'Eight pupils stand in one straight row in front of a pole.') },
            prompt: q('Tám bạn đứng thành một hàng ngang ném vòng vào cọc. Vì sao như vậy chưa công bằng? Con có dây và phấn, hãy kẻ lại vạch đứng và dặn các bạn đứng thế nào cho công bằng.', 'Eight pupils stand in a straight row and throw rings at a pole. Why is this not fair? You have a rope and some chalk. Draw a new line and tell them how to stand so that it is fair.'),
            points: [
              q('Đứng hàng ngang thì khoảng cách tới cọc khác nhau, bạn ở hai đầu hàng phải ném xa hơn.', 'In a row the distances to the pole differ; those at the ends must throw farther.'),
              q('Buộc dây vào chân cọc, kéo căng rồi vạch một đường tròn có tâm là chân cọc.', 'Ties the rope to the foot of the pole, keeps it tight and draws a circle centred there.'),
              q('Mọi bạn phải đứng đúng trên vạch. Ai đứng bên trong vạch thì gần cọc hơn.', 'Everyone must stand exactly on the line. Anyone inside it is closer to the pole.')
            ],
            model: q('Trong hàng ngang, càng ra hai đầu càng xa cọc nên không công bằng. Con buộc dây vào chân cọc O, kéo căng, đầu kia cầm phấn vạch đường tròn (O; R). Mọi điểm trên vạch cách O đúng R nên ai đứng trên vạch cũng ném xa như nhau. Đứng vào phía trong thì gần cọc hơn R.',
              'In a row, those towards the ends are farther from the pole, so it is not fair. Tie the rope to the foot O, keep it tight and draw circle (O; R) with chalk. Every point of the line is exactly R from O, so all throw the same distance. Inside the line you are closer than R.'),
            explain: q('Muốn nhiều người cách đều một điểm, con cho họ đứng trên một đường tròn có tâm là điểm ấy.', 'To place many people equally far from one point, put them on a circle centred at that point.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-ci-pos', front: q('Nêu quy tắc xác định điểm M nằm trong, trên hay ngoài đường tròn (O; R).', 'How do you tell if M is inside, on, or outside circle (O; R)?'), back: q('OM < R: nằm trong; OM = R: nằm trên; OM > R: nằm ngoài.', 'OM < R: inside; OM = R: on; OM > R: outside.'), figure: { svg: picPos, alt: q('Điểm C nằm trong, A nằm trên, B nằm ngoài đường tròn (O).', 'C is inside, A is on and B is outside circle (O).') } },
          { id: 'r-ci-disc', front: q('Đường tròn (O; R) khác hình tròn (O; R) ở điểm nào?', 'How does circle (O; R) differ from disc (O; R)?'), back: q('Đường tròn chỉ là đường biên (OM = R); hình tròn gồm cả đường biên và phần bên trong (OM ≤ R).', 'The circle is only the boundary (OM = R); the disc includes the interior too (OM ≤ R).'), figure: { svg: picDisc, alt: q('Bên trái chỉ có đường viền, bên phải tô cả phần bên trong.', 'Only the edge on the left; the inside is filled on the right.') } },
          { id: 'r-ci-sym', front: q('Đường tròn có mấy tâm đối xứng và mấy trục đối xứng?', 'How many centers and axes of symmetry does a circle have?'), back: q('Có duy nhất 1 tâm đối xứng (tâm O) và vô số trục đối xứng (mọi đường thẳng đi qua O).', 'Exactly 1 center of symmetry (O) and infinitely many axes of symmetry (every line through O).'), figure: { svg: picAxis, alt: q('Vài đường thẳng qua O; M và M′ đối xứng qua d.', 'Some lines through O; M and M′ are mirror images across d.') } },
          { id: 'r-ci-diam', front: q('Trong một đường tròn, dây lớn nhất là gì?', 'What is the longest chord in a circle?'), back: q('Là đường kính (đi qua tâm O, độ dài 2R); mọi dây không qua tâm đều ngắn hơn 2R.', 'A diameter (through O, length 2R); every non-diameter chord is shorter than 2R.'), figure: { svg: picChord, alt: q('Đường kính AB và dây CD không đi qua O.', 'Diameter AB and chord CD, which misses O.') } },
          { id: 'r-ci-right', front: q('Tâm và bán kính đường tròn đi qua ba đỉnh tam giác vuông ABC (vuông tại A) ở đâu?', 'Where is the center and what is the radius of the circle through right triangle ABC (right at A)?'), back: q('Tâm là trung điểm cạnh huyền BC, bán kính R = BC / 2.', 'Center is the midpoint of hypotenuse BC, radius R = BC / 2.'), figure: { svg: picRight, alt: q('Tam giác ABC vuông tại A, O là trung điểm của BC.', 'Triangle ABC with a right angle at A; O is the midpoint of BC.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
