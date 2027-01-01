/* [GPT] KNTT Toán 7 tập một, Bài 12–14. Original diagrams and examples. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, m = KL.widgets['m7-congruent-triangles/overlay'].model;
  var INK = '#1e293b', BLUE = '#0369a1', GOLD = '#b45309', PURPLE = '#7e22ce';
  var COLORS = [GOLD, BLUE, PURPLE], EVIDENCE = { sss: [[0, 1, 2], []], sas: [[0, 2], [0]], asa: [[0], [0, 1]] };
  var EXACT = m.fromSides(4, 3, 5), ANGLED = [[0, 0], [5, 0], [2, 3]];

  function q(vi, en) { return { vi: vi, en: en }; }
  function label(x, y, vi, en, size, color) {
    var viFs = Math.max(21, size || 22), fill = color || INK;
    if (en && en !== vi) {
      var enFs = Math.max(18, Math.round(viFs * 0.82)), gap = Math.ceil(viFs * 1.15);
      return '<g class="bi-svg"><text class="vi" x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + viFs + '" font-weight="800" fill="' + fill + '">' + vi + '</text>' +
        '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="middle" font-size="' + enFs + '" font-weight="700" fill="' + fill + '">' + en + '</text></g>';
    }
    return S.t(x, y, vi, vi, { size: viFs, fill: fill, weight: 800 });
  }
  function line(a, b, color, width) {
    return '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="' + color + '" stroke-width="' + width + '" stroke-linecap="round"/>';
  }
  function tick(a, b, count, color) {
    var dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy), s = '';
    for (var j = 0; j < count; j++) {
      var offset = (j - (count - 1) / 2) * 7;
      var x = (a[0] + b[0]) / 2 + offset * dx / d, y = (a[1] + b[1]) / 2 + offset * dy / d;
      s += line([x - 6 * dy / d, y + 6 * dx / d], [x + 6 * dy / d, y - 6 * dx / d], color, 3);
    }
    return s;
  }
  function bearing(a, b) { return Math.atan2(a[1] - b[1], b[0] - a[0]) * 180 / Math.PI; }
  function wedge(x, y, radius, angle, width, color) {
    return '<path d="' + m.wedge(x, y, radius, angle, angle + width) + '" fill="' + color + '" fill-opacity=".2" stroke="' + color + '" stroke-width="2"/>';
  }
  function draw(points, center, scale, turn, names, evidence, dashed) {
    var p = m.place(points, center, scale, turn), angles = m.angles(points);
    var ccw = (p[1][0] - p[0][0]) * (p[2][1] - p[0][1]) - (p[1][1] - p[0][1]) * (p[2][0] - p[0][0]) < 0;   // screen y runs down
    var out = '<polygon points="' + p.join(' ') + '" fill="' + (dashed ? '#fff7ed' : '#e0f2fe') + '" stroke="' + (dashed ? GOLD : BLUE) +
      '" stroke-width="3"' + (dashed ? ' stroke-dasharray="8 4"' : '') + '/>';
    if (evidence) {
      evidence[0].forEach(function (j) { out += tick(p[j], p[(j + 1) % 3], j + 1, COLORS[j]); });
      evidence[1].forEach(function (j) {
        out += wedge(p[j][0], p[j][1], 23, bearing(p[j], p[(j + (ccw ? 1 : 2)) % 3]), angles[j], COLORS[j]);
      });
    }
    if (names) {
      p.forEach(function (point, i) {
        var dx = point[0] - center[0], dy = point[1] - center[1], d = Math.hypot(dx, dy);
        out += label(point[0] + 18 * dx / d, point[1] + 18 * dy / d + 7, names[i]);
      });
    }
    return out;
  }
  function pair(points, other, turn, evidence, footer) {
    return S.card(draw(points, [94, 100], 22, 0, 'ABC', evidence) +
      draw(other, [292, 100], 22, turn, 'DEF', evidence, true) +
      (footer ? label(200, 185, footer) : ''));
  }
  var figHook = pair(EXACT, EXACT, 170, null);
  /* p-scale: AB = DE = 140 (1 tick), ∠A = ∠D = 50° (1 arc), ∠B = ∠F = 70° (2 arcs), so ∠C = ∠E = 60° */
  var figAsaTrap = S.card((function () {
    function tri(x, names, atRight, two) {   // base 140 from x, 50° at the left end, atRight degrees at the right end
      var r = Math.PI / 180, side = 140 * Math.sin(atRight * r) / Math.sin((130 - atRight) * r);
      var p = [[x, 172], [x + 140, 172], [x + side * Math.cos(50 * r), 172 - side * Math.sin(50 * r)]], a = m.angles(p);
      function arcs(j, radii) {
        return radii.map(function (R) { return wedge(p[j][0], p[j][1], R, bearing(p[j], p[(j + 1) % 3]), a[j], j === 0 ? GOLD : PURPLE); }).join('');
      }
      return '<polygon points="' + p.join(' ') + '" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="3" stroke-linejoin="round"/>' +
        arcs(0, [26]) + arcs(two, [24, 31]) + tick(p[0], p[1], 1, INK) +
        label(x - 8, 199, names[0]) + label(x + 148, 199, names[1]) + label(p[2][0], p[2][1] - 10, names[2]);
    }
    return tri(30, 'ABC', 70, 1) + tri(230, 'DEF', 60, 2);
  })(), 212);
  var figWedges = S.card(draw(ANGLED, [200, 96], 32, 0, 'ABC', [[], [0, 1, 2]]));
  var figStraight = S.card((function () {
    var start = 0, angles = m.angles(ANGLED);
    return line([48, 153], [352, 153], INK, 3) + angles.map(function (value, i) {
      var out = wedge(200, 153, 81, start, value, COLORS[i]);
      var pos = S.onCircle(200, 153, 53, 90 - start - value / 2);
      start += value;
      return out + label(pos.x, pos.y + 6, '∠' + 'ABC'[i], '', 21, COLORS[i]);
    }).join('') + label(200, 190, '180°');
  })());
  var figParallel = S.card((function () {
    var a = [161, 49], b = [82, 159], c = [319, 159];
    var angB = bearing(b, a), angC = 180 - bearing(c, a), angA = 180 - angB - angC;
    return line([43, 49], [357, 49], '#475569', 2) + line([43, 159], [357, 159], '#475569', 2) +
      line(a, b, INK, 3) + line(a, c, INK, 3) +
      wedge(b[0], b[1], 31, 0, angB, BLUE) + wedge(c[0], c[1], 35, 180 - angC, angC, PURPLE) +
      wedge(a[0], a[1], 39, 180, angB, BLUE) + wedge(a[0], a[1], 39, 180 + angB, angA, GOLD) +
      wedge(a[0], a[1], 39, 360 - angC, angC, PURPLE) +
      label(160, 36, 'A') + label(80, 187, 'B') + label(321, 187, 'C');
  })());
  var figSSS = pair(EXACT, EXACT, 170, EVIDENCE.sss);
  var figSAS = pair(EXACT, EXACT, 170, EVIDENCE.sas);
  var figASA = pair(EXACT, EXACT, 170, EVIDENCE.asa);
  var figCounter = S.card((function () {
    var pair = m.shapes.swing;
    return draw(pair.left, [100, 100], 29, 0, 'ABC', [[0, 1], [0]]) +
      draw(pair.right, [290, 100], 29, 0, 'DEF', [[0, 1], [0]], true) +
      label(200, 182, '∠A = ∠D');
  })());
  /* Rotated triangle for c-included: marks AB (1 tick) and AC (2 ticks) without highlighting angle A */
  var figIncluded = S.card((function () {
    var pts = m.fromSides(5, 4, 6), p = m.place(pts, [200, 120], 25, 125);
    return '<polygon points="' + p.join(' ') + '" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="3"/>' +
      tick(p[0], p[1], 1, BLUE) + tick(p[0], p[2], 2, GOLD) +
      p.map(function (pt, i) {
        var dx = pt[0] - 200, dy = pt[1] - 120, d = Math.hypot(dx, dy);
        return label(pt[0] + 20 * dx / d, pt[1] + 20 * dy / d + 7, 'ABC'[i]);
      }).join('');
  })(), 232);
  /* Rotated pair for p-order: AB = NP (1 tick), BC = PM (2 ticks), ∠B = ∠P, so A–N, B–P, C–M */
  var figOrderMatch = S.card((function () {
    var pts = m.fromSides(4, 3, 5);
    return draw(pts, [96, 104], 21, 15, 'ABC', [[0, 1], [1]]) +
      draw(pts, [296, 104], 21, 145, 'NPM', [[0, 1], [1]], true);
  })(), 212);
  /* Two equal frames in different orientations: 8 and 6 are marked, the third bar carries no number */
  var figFrames = S.card((function () {
    var pts = m.fromSides(4, 3, 5);
    function frameSide(center, turn, dashed) {
      var p = m.place(pts, center, 21, turn);
      var out = '<polygon points="' + p.join(' ') + '" fill="' + (dashed ? '#fff7ed' : '#e0f2fe') + '" stroke="' + (dashed ? GOLD : BLUE) + '" stroke-width="3.5"/>';
      var lens = ['8', '', '6'];
      for (var i = 0; i < 3; i++) {
        if (!lens[i]) continue;
        var a = p[i], b = p[(i + 1) % 3], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
        var L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (a[1] - b[1]) / L, ny = (b[0] - a[0]) / L;
        if (nx * (mx - center[0]) + ny * (my - center[1]) < 0) { nx = -nx; ny = -ny; }   // outward normal
        var off = 25 * Math.abs(nx) + 8 * Math.abs(ny) + 8;   // clears a label about 46 wide and 16 high
        out += label(mx + off * nx, my + off * ny + 8, lens[i] + ' cm', '', 21, dashed ? GOLD : BLUE);
      }
      return out;
    }
    return frameSide([98, 106], 0, false) + frameSide([296, 106], 130, true);
  })(), 212);
  /* ---------- Added 10/12/2026 (idea only from Illustrative Mathematics 6–8, v3, grade 8 unit 1, CC BY 4.0; words and pictures our own) ---------- */
  /* Sides 5, 6, 7 cm at 20 px/cm. Left ΔABC; right triangle = its mirror image across x = 200. */
  var MIR = { A: [88.3, 84], B: [34, 168], C: [174, 168] };
  function mirror(p) { return [Math.round((400 - p[0]) * 10) / 10, p[1]]; }
  function tri567(p, fill, stroke, cls) {
    return '<polygon class="' + cls + '" points="' + p.map(function (v) { return v.join(','); }).join(' ') + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3" stroke-linejoin="round"/>';
  }
  var GREEN = '#15803d', ORANGE = '#c2410c', VBLUE = '#2563eb';
  var figFlipOrder = S.card((function () {
    var A = MIR.A, B = MIR.B, C = MIR.C, D = mirror(A), E = mirror(B), F = mirror(C);
    var dot = function (p, c) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="7" fill="' + c + '"/>'; };
    return tri567([A, B, C], '#e0f2fe', BLUE, 'tri-abc') + tri567([D, E, F], '#fff7ed', GOLD, 'tri-def') +
      '<line x1="200" y1="40" x2="200" y2="176" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 6"/>' +
      '<path d="M150,52 Q200,22 250,52" fill="none" stroke="#94a3b8" stroke-width="3"/><path d="M250,52 l-13,-2 M250,52 l-5,-12" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>' +
      dot(A, VBLUE) + dot(D, VBLUE) + dot(B, GREEN) + dot(E, GREEN) + dot(C, ORANGE) + dot(F, ORANGE) +
      label(A[0], 70, 'A', 'A', 21, VBLUE) + label(D[0], 70, 'D', 'D', 21, VBLUE) + label(22, 192, 'B', 'B', 21, GREEN) + label(378, 192, 'E', 'E', 21, GREEN) +
      label(184, 192, 'C', 'C', 21, ORANGE) + label(216, 192, 'F', 'F', 21, ORANGE) +
      label(200, 218, 'A↔D, B↔E, C↔F ⇒ ΔABC = ΔDEF', 'A↔D, B↔E, C↔F ⇒ ΔABC = ΔDEF', 21, INK);
  })(), 228);
  /* check: same two triangles, right one named F (top), E, D: no colours, so the order is not given away */
  var figWrongOrder = S.card((function () {
    var A = MIR.A, B = MIR.B, C = MIR.C, F = mirror(A), E = mirror(B), D = mirror(C);
    return tri567([A, B, C], '#e0f2fe', BLUE, 'tri-abc') + tri567([F, E, D], '#e0f2fe', BLUE, 'tri-fed') +
      label(A[0], 72, 'A', 'A', 21) + label(22, 192, 'B', 'B', 21) + label(186, 192, 'C', 'C', 21) +
      label(F[0], 72, 'F', 'F', 21) + label(378, 192, 'E', 'E', 21) + label(214, 192, 'D', 'D', 21) +
      label(46, 124, '5', '5', 21, GOLD) + label(104, 192, '7', '7', 21, GOLD) + label(144, 124, '6', '6', 21, GOLD) +
      label(354, 124, '5', '5', 21, GOLD) + label(296, 192, '7', '7', 21, GOLD) + label(256, 124, '6', '6', 21, GOLD);
  })());
  var figMap = S.card(label(200, 32, 'Tam giác bằng nhau', 'Congruent triangles', 22) +
    '<path d="M200,72V96M75,96H325M75,96V112M200,96V112M325,96V112" fill="none" stroke="#94a3b8" stroke-width="3"/>' +
    draw(EXACT, [72, 152], 17, 0, null, EVIDENCE.sss) +
    draw(EXACT, [196, 152], 17, 0, null, EVIDENCE.sas) +
    draw(EXACT, [320, 152], 17, 0, null, EVIDENCE.asa) +
    label(73, 206, 'c.c.c', 'SSS', 21) + label(197, 206, 'c.g.c', 'SAS', 21) + label(321, 206, 'g.c.g', 'ASA', 21) +
    label(200, 274, '∠A + ∠B + ∠C = 180°', '', 21), 298);

  /* Angle-sum figures (skill cong-sum). A triangle built FROM ITS ANGLES (law of sines, BC = 1): A on top, B bottom left,
   * C bottom right, counter-clockwise like ANGLED, so draw() shades every wedge with its true size. */
  function fromAngles(a, b, c) {
    var r = Math.PI / 180, ab = Math.sin(c * r) / Math.sin(a * r);
    return [[ab * Math.cos(b * r), ab * Math.sin(b * r)], [0, 0], [1, 0]];
  }
  /** Label inside the angle at vertex j, on its bisector, `dist` px from the corner. */
  function angleText(p, j, text, dist, color) {
    var v = p[j], u = p[(j + 1) % 3], w = p[(j + 2) % 3];
    var du = Math.hypot(u[0] - v[0], u[1] - v[1]), dw = Math.hypot(w[0] - v[0], w[1] - v[1]);
    var bx = (u[0] - v[0]) / du + (w[0] - v[0]) / dw, by = (u[1] - v[1]) / du + (w[1] - v[1]) / dw, n = Math.hypot(bx, by);
    return label(v[0] + bx / n * dist, v[1] + by / n * dist + 6, text, text, 21, color || INK);
  }
  function angleTri(angles, texts, center, scale) {
    var points = fromAngles(angles[0], angles[1], angles[2]), p = m.place(points, center, scale, 0);
    return draw(points, center, scale, 0, 'ABC', [[], [0, 1, 2]]) +
      texts.map(function (t, j) { return t ? angleText(p, j, t, j ? 44 : angles[0] < 45 ? 65 : 50, COLORS[j]) : ''; }).join('');
  }
  var figEqualBase = S.card(angleTri([40, 70, 70], ['40°', '?', '?'], [200, 130], 108));
  var figPlot = S.card(angleTri([57, 52, 71], ['?', '52°', '71°'], [200, 132], 170));
  /* Two obtuse angles of 100° on the ends of BC: the two arms open away from each other and never meet. */
  var figTwoObtuse = S.card((function () {
    var B = [110, 168], C = [290, 168], len = 128, r = Math.PI / 180;
    var tipB = [B[0] + len * Math.cos(100 * r), B[1] - len * Math.sin(100 * r)];
    var tipC = [C[0] + len * Math.cos(80 * r), C[1] - len * Math.sin(80 * r)];
    var tB = S.onCircle(B[0], B[1], 54, 90 - 50), tC = S.onCircle(C[0], C[1], 54, 90 - 130);
    return wedge(B[0], B[1], 30, 0, 100, GOLD) + wedge(C[0], C[1], 30, 80, 100, PURPLE) +
      line(B, C, INK, 3) + line(B, tipB, INK, 3) + line(C, tipC, INK, 3) +
      label(tB.x, tB.y + 6, '100°', '', 21, GOLD) + label(tC.x, tC.y + 6, '100°', '', 21, PURPLE) +
      label(B[0] - 4, B[1] + 28, 'B') + label(C[0] + 4, C[1] + 28, 'C') + label(200, 70, '?', '', 30, '#dc2626');
  })());
  /* Measured 50°, 60°, 80°: put side by side the three wedges run 10° past the straight line. */
  var figOverSum = S.card((function () {
    var start = 0, vals = [50, 60, 80];
    return line([48, 140], [352, 140], INK, 3) + vals.map(function (value, i) {
      var out = wedge(200, 140, 81, start, value, COLORS[i]);
      var pos = S.onCircle(200, 140, 56, 90 - start - value / 2);
      start += value;
      return out + label(pos.x, pos.y + 6, value + '°', '', 21, COLORS[i]);
    }).join('') + label(200, 196, '50° + 60° + 80° = ?', '', 21, '#dc2626');
  })());

  function pic(svg, vi, en) { return { svg: svg, alt: q(vi, en) }; }
  function tile(svg, altVi, altEn, vi, en) { return { svg: svg, alt: q(altVi, altEn), text: q(vi, en) }; }
  function option(vi, en, fbVi, fbEn, correct) { return { text: q(vi, en), feedback: q(fbVi, fbEn), correct: !!correct }; }
  function ask(id, kind, vi, en, options, explainVi, explainEn, figure) {
    var question = { id: id, type: 'mcq', kind: kind, prompt: q(vi, en), options: options, explain: q(explainVi, explainEn) };
    if (figure) question.figure = figure;
    return question;
  }
  function video(lang, vi, en, query) {
    return { kind: 'search', lang: lang, source: 'YouTube', title: q(vi, en), url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(query) };
  }

  KL.registerLesson({
    id: 'm7-congruent-triangles', version: 7, minutes: 35,
    summary: q('Xoay hai miếng bìa hình tam giác. Khi nào chúng chồng khít lên nhau? Vì sao chỉ cần kiểm tra ba yếu tố?', 'Turn two triangle cutouts. When do they fit exactly? Why can three facts be enough to tell?'),
    terms: [
      q('góc trong', 'interior angle'), q('hai tam giác bằng nhau', 'congruent triangles'),
      q('cạnh tương ứng', 'corresponding side'), q('góc xen giữa', 'included angle'), q('góc kề với cạnh', 'angle at an end of a side'),
      q('cạnh – cạnh – cạnh (c.c.c)', 'side–side–side (SSS)'), q('cạnh – góc – cạnh (c.g.c)', 'side–angle–side (SAS)'),
      q('góc – cạnh – góc (g.c.g)', 'angle–side–angle (ASA)')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Ba cạnh bằng nhau thì hai tam giác bằng nhau', en: 'Three equal sides make two triangles congruent' },
        url: 'https://www.youtube.com/watch?v=veapx_G9I28' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Đỉnh, cạnh, góc tương ứng và cách viết kí hiệu', en: 'Matching vertices, sides, angles and the notation' },
        url: 'https://www.youtube.com/watch?v=6IOPCRJ_C3o' },
      { kind: 'video', lang: 'vi', source: 'Học Toán Cùng Thầy Kenka - Tiến Sĩ Trần Hoan', verified: '2026-12-16',
        title: { vi: 'Thầy giáo luyện viết đúng thứ tự đỉnh tương ứng', en: 'A teacher practises writing matching vertices in order' },
        url: 'https://www.youtube.com/watch?v=Pva8VQh4VNs' },
      video('vi', 'Tam giác bằng nhau trong Toán 7', 'Congruent triangles in Maths 7', 'Toán 7 kết nối tri thức tam giác bằng nhau tổng các góc c c c c g c g c g'),
      video('en', 'Ba cách kiểm tra tam giác bằng nhau', 'Three triangle congruence tests', 'triangle congruence SSS SAS ASA angle sum')
    ],
    steps: {
      hook: {
        scenario: q('Hai bạn cắt miếng bìa để làm cờ tam giác. Một bạn quay miếng cờ thứ hai cho mũi cờ chỉ sang hướng khác.', 'Two friends cut cardboard into triangle flags. One turns the second flag to point in a different direction.'),
        figure: pic(figHook, 'Hai miếng cờ tam giác cùng cỡ đặt theo hai hướng khác nhau.', 'Two same-size triangle flags pointing in different directions.'),
        prompt: q('Chỉ xoay một miếng cờ sang hướng khác thì hai miếng có hết chồng khít không?', 'Does pointing in a different direction stop the flags from fitting exactly?'),
        options: [{ text: q('Có, vì hướng đã đổi.', 'Yes, because its direction changed.') }, { text: q('Không, xoay lại là được.', 'No, turn it back.') }],
        answer: 1,
        reveal: q('Xoay miếng cờ không làm đổi độ dài cạnh hay số đo góc. Đưa các đỉnh tương ứng về cùng chỗ thì hai miếng chồng khít.', 'Turning a flag leaves its side lengths and angle measures unchanged. Match corresponding corners and the pieces fit exactly.')
      },
      explore: {
        intro: q('Con chọn một cặp miếng bìa rồi bấm Đặt chồng. Nét xanh liền và nét cam đứt giúp con thấy chỗ trùng, chỗ lệch. Sau đó con ghép ba góc của một tam giác.', 'Choose a pair of cutouts and press Overlay. The solid blue outline and dashed orange outline make matches and gaps visible. Then join the corners of a triangle.'),
        widget: 'm7-congruent-triangles/overlay',
        tasks: [
          { id: 'turn', auto: true, text: q('Chọn Xoay miếng bìa. Đặt chồng và xem các cạnh có trùng khít không.', 'Select Turn the cutout. Overlay it and see if the edges match.') },
          { id: 'grow', auto: true, text: q('Chọn Phóng to miếng bìa. Các góc vẫn bằng nhau. Đặt chồng và xem đường viền.', 'Select Enlarge the cutout. The angles stay equal. Overlay and check the outlines.') },
          { id: 'angles', auto: true, text: q('Chọn Ghép ba góc rồi bấm Ghép góc. Ba góc ghép thành góc gì?', 'Select Join the angles, then press Join angles. What do they make together?') },
          { id: 'swing', auto: true, text: q('Thử Hai cạnh, góc không xen. Vì sao giữ hai cạnh và một góc mà hai tam giác vẫn lệch?', 'Try Two sides, non-included angle. Why can two sides and one angle match while the triangles do not?') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ba góc ghép khít', 'Three corners fit'), items: [
            tile(figWedges, 'Tam giác ABC có ba góc tô màu.', 'Triangle ABC with three coloured corners.', 'Tô ba góc để theo dõi từng góc khi ghép.', 'Colour each corner so you can follow it when joining the three.'),
            tile(figStraight, 'Ba góc A, B, C chung đỉnh và phủ nửa mặt phẳng.', 'Angles A, B and C share a point and cover half the plane.', 'Ghép ba góc sát nhau, ta được một góc bẹt 180°.', 'The three angles together make a straight angle of 180°.'),
            tile(figParallel, 'Đường qua A song song với BC. Ba góc dưới đường qua A lần lượt bằng B, A, C.', 'The line through A is parallel to BC. The three angles below it equal B, A and C.', 'Kẻ qua A đường song song với BC. Góc B và C chuyển lên A nhờ hai cặp góc so le trong.', 'Draw a line through A parallel to BC. Alternate interior angles let us match B and C to angles at A.')
          ] },
          { type: 'callout', kind: 'myth', text: q('**Ba góc bằng nhau là đủ.** Phóng to một tam giác giữ nguyên các góc nhưng làm dài các cạnh. Hai miếng bìa sẽ lệch khi đặt chồng.', '**Three matching angles are enough.** Enlarging a triangle keeps its angles but makes the sides longer. The two pieces will not fit exactly.') },
          { type: 'chain', title: q('Ba cách kiểm tra', 'Three ways to check'), items: [
            tile(figSSS, 'Ba cặp cạnh tương ứng có một, hai hoặc ba vạch giống nhau.', 'Each pair of matching sides has one, two or three matching marks.', 'c.c.c. Ba cặp cạnh bằng nhau đã đủ để hai tam giác chồng khít.', 'SSS. Three matching side lengths are enough for the triangles to fit.'),
            tile(figSAS, 'Cạnh AB, AC và góc A tương ứng với DE, DF và góc D.', 'AB, AC and angle A correspond to DE, DF and angle D.', 'c.g.c. Hai cặp cạnh bằng nhau và hai góc xen giữa bằng nhau.', 'SAS. Match two side lengths and the angle between those sides.'),
            tile(figASA, 'Cạnh AB và hai góc ở A, B tương ứng với DE và hai góc ở D, E.', 'AB and the angles at A and B correspond to DE and the angles at D and E.', 'g.c.g. Một cặp cạnh bằng nhau và hai cặp góc kề cạnh đó bằng nhau.', 'ASA. Match one side and the angles at its two ends.')
          ] },
          { type: 'figure', svg: figFlipOrder,
            alt: q('Hai tam giác bằng nhau ABC và DEF lật đối xứng qua trục giữa, ba cặp đỉnh tương ứng A–D, B–E, C–F tô cùng màu.', 'Two congruent triangles ABC and DEF mirrored across the centre line with matching vertex pairs A–D, B–E and C–F colour-coded.'),
            caption: q('Lật cho hai tam giác chồng khít: đỉnh nào đè lên nhau thì viết cùng vị trí trong ΔABC = ΔDEF.', 'Flip one triangle to fit over the other: matching vertices must sit in the same order in ΔABC = ΔDEF.') },
          { type: 'figure', svg: figCounter,
            alt: q('Hai tam giác có AB bằng DE, BC bằng EF, góc A bằng góc D, nhưng AC và DF khác nhau.', 'Two triangles have AB equal to DE, BC equal to EF and angle A equal to angle D, but AC differs from DF.'),
            caption: q('Cùng hai cạnh AB, BC và góc A. Vì góc xen giữa là góc B nên cặp này không đủ điều kiện c.g.c.', 'The triangles match AB, BC and angle A. The included angle is at B, so these facts do not meet SAS.') },
          { type: 'callout', kind: 'myth', text: q('**Hai cạnh và góc nào cũng đủ.** Với c.g.c, góc cho trước phải nằm giữa hai cạnh đã biết. Hình trên cho thấy hai vị trí của đỉnh thứ ba.', '**Two sides and any angle are enough.** For SAS the given angle must lie between the given sides. The diagram shows two possible positions for the third corner.') },
          { type: 'check', question: ask('c-included', 'explain', 'Trong hình, hai cạnh có vạch của tam giác ABC đã bằng hai cạnh của một tam giác khác. Cần thêm góc nào bằng nhau để dùng c.g.c?', 'In the picture, the two ticked sides of triangle ABC already equal two sides of another triangle. Which angle must also match for SAS?', [
            option('Góc A', 'Angle A', 'Hai cạnh có vạch đơn (AB) và vạch đôi (AC) cùng gặp nhau ở A.', 'The single-ticked (AB) and double-ticked (AC) sides meet at A.', true),
            option('Góc B', 'Angle B', 'Cạnh vạch đôi (AC) không đi qua đỉnh B.', 'The double-ticked side (AC) does not pass through B.'),
            option('Góc C', 'Angle C', 'Cạnh vạch đơn (AB) không đi qua đỉnh C.', 'The single-ticked side (AB) does not pass through C.')
          ], 'Lần theo hai cạnh đánh dấu trên hình, chúng gặp nhau tại đỉnh A nên góc xen giữa là góc A.', 'Follow the two marked sides on the diagram; they meet at vertex A, so angle A is the included angle.',
            pic(figIncluded, 'Tam giác ABC xoay nghiêng có đánh dấu vạch đơn ở cạnh AB và vạch đôi ở cạnh AC.', 'Tilted triangle ABC with one tick mark on side AB and two tick marks on side AC.')) },
          { type: 'check', question: ask('m7-ct-chk-err-order', 'find-error', 'Hai tam giác ΔABC và ΔDEF có AB = FE = 5 cm, BC = ED = 7 cm, CA = DF = 6 cm. Hùng viết ΔABC = ΔDEF. Hùng sai ở đâu?', 'Triangles ABC and DEF have AB = FE = 5 cm, BC = ED = 7 cm, and CA = DF = 6 cm. Hung writes ΔABC = ΔDEF. What is his mistake?', [
            option('Viết sai thứ tự đỉnh: phải viết ΔABC = ΔFED.', 'Wrong vertex order: it must be ΔABC = ΔFED.', 'Đúng. Cạnh AB = FE và CA = DF nên đỉnh A ứng với F, B ứng với E, C ứng với D ⇒ viết đúng là ΔABC = ΔFED.', 'Right. Since AB = FE and CA = DF, A matches F, B matches E, and C matches D, giving ΔABC = ΔFED.', true),
            option('Chưa biết góc nào bằng nhau nên chưa đủ.', 'No equal angles are given so it is not enough.', 'Có đủ ba cặp cạnh bằng nhau là đủ kết luận theo trường hợp c.c.c; lỗi của Hùng chỉ là xếp sai thứ tự đỉnh.', 'Three matching pairs of sides already prove congruence by SSS; Hung\'s mistake is only the vertex order.'),
            option('Hùng viết đúng vì hai tam giác đủ ba cạnh.', 'Hung is right because all three sides match.', 'Nếu viết ΔABC = ΔDEF thì suy ra AB = DE, nhưng thực tế AB = 5 cm còn DE = 7 cm (khác nhau).', 'Writing ΔABC = ΔDEF implies AB = DE, whereas AB = 5 cm and DE = 7 cm do not match.')
          ], 'A chung giữa hai cạnh 5 cm và 6 cm; F cũng chung giữa FE (5 cm) và DF (6 cm), nên A ứng với F. Tương tự B ↔ E, C ↔ D ⇒ ΔABC = ΔFED.', 'Vertex A meets the 5 cm and 6 cm sides, just like F meets FE (5 cm) and DF (6 cm), so A ↔ F, B ↔ E, C ↔ D, giving ΔABC = ΔFED.',
            pic(figWrongOrder, 'Hai tam giác ABC và DEF có ba cạnh lần lượt 5 cm, 6 cm, 7 cm với AB = FE = 5 cm, BC = ED = 7 cm, CA = DF = 6 cm.', 'Triangles ABC and DEF with sides 5 cm, 6 cm and 7 cm where AB = FE = 5 cm, BC = ED = 7 cm, and CA = DF = 6 cm.')) }
        ]
      },
      summary: {
        figure: pic(figMap, 'Sơ đồ ba trường hợp bằng nhau và tổng ba góc 180°.', 'A map of the three congruence tests and the 180° angle sum.'),
        keyPoints: [
          tile(figStraight, 'Ba góc ráp thành góc bẹt.', 'Three angles make a straight angle.', 'Tổng ba góc trong bằng 180°.', 'Interior angles add to 180°.'),
          tile(figSSS, 'Hai tam giác có ba cặp cạnh bằng nhau.', 'Two triangles with three matching side lengths.', 'c.c.c dùng ba cặp cạnh.', 'SSS uses three matching sides.'),
          tile(figSAS, 'Hai cạnh được đánh dấu cùng góc xen giữa.', 'Two marked sides with the included angle.', 'c.g.c dùng góc xen giữa.', 'SAS uses the included angle.'),
          tile(figASA, 'Một cạnh được đánh dấu cùng hai góc đầu mút.', 'One marked side with the angles at both ends.', 'g.c.g dùng hai góc kề cạnh.', 'ASA uses angles at both ends of a side.')
        ]
      ,
        links: [{"lesson":"m7-angles","note":{"vi":"Tổng ba góc của tam giác và các góc kề bù, đối đỉnh giúp tìm góc còn thiếu trước khi xét bằng nhau.","en":"The triangle angle sum and angle pairs help find missing angles before proving congruence."}},{"lesson":"m7-triangle-sides","note":{"vi":"Độ dài ba cạnh tạo thành tam giác theo bất đẳng thức tam giác sẽ quyết định duy nhất hình dạng tam giác (c.c.c).","en":"Three valid side lengths from the triangle inequality fix a unique triangle (SSS)."}}]
      },
      practice: { questions: [
        ask('p-angle', 'compute', 'Bác thợ cần một góc vuông để kê sát tường. Miếng gỗ tam giác có hai góc 42° và 73°. Góc thứ ba còn thiếu bao nhiêu độ mới vuông?', 'A carpenter needs a piece with a right angle to fit a wall. A triangular piece has angles of 42° and 73°. How many degrees short of a right angle is its third angle?', [
          option('25°', '25°', 'Đúng. Góc thứ ba là 65°, và 90° − 65° = 25°.', 'Right. The third angle is 65°, and 90° − 65° = 25°.', true),
          option('65°', '65°', '65° là số đo góc thứ ba. Con so tiếp nó với góc vuông.', '65° is the third angle itself. Now compare it with a right angle.'),
          option('115°', '115°', 'Đây mới là tổng hai góc đã biết.', 'This is only the sum of the two known angles.'),
          option('15°', '15°', 'Con kiểm lại phép cộng 42° + 73° nhé.', 'Check the sum 42° + 73° again.')
        ], 'Góc thứ ba: 180° − (42° + 73°) = 65°. Còn thiếu 90° − 65° = 25°.', 'Third angle: 180° − (42° + 73°) = 65°. It is 90° − 65° = 25° short.'),
        ask('p-scale', 'find-error', 'Hai tam giác ABC và DEF có AB = DE, ∠A = ∠D và ∠B = ∠F. Mai kết luận hai tam giác bằng nhau theo g.c.g. Mai sai ở đâu?', 'Triangles ABC and DEF have AB = DE, ∠A = ∠D and ∠B = ∠F. Mai concludes that they are congruent by ASA. What is wrong?', [
          option('Góc F không nằm ở đầu cạnh DE', 'Angle F is not at an end of DE', 'Đúng. Hai góc ở hai đầu cạnh DE là D và E. Đề không cho góc E.', 'Right. The angles at the ends of DE are D and E. Angle E is not given.', true),
          option('Góc C và E có thể khác nhau', 'Angles C and E may not match', 'Hai cặp góc đã bằng nhau thì cặp thứ ba cũng bằng nhau. Con xét hai góc ở hai đầu cạnh DE.', 'Two pairs of angles are equal, so the third pair is equal too. Check the angles at the ends of DE.'),
          option('Còn thiếu một cặp cạnh bằng nhau', 'Another pair of sides is missing', 'Trường hợp g.c.g chỉ cần một cặp cạnh. Con xét vị trí của hai cặp góc.', 'ASA needs only one pair of sides. Check where the angles are.')
        ], 'Với g.c.g, hai góc phải kề cạnh đã biết. Ở tam giác DEF, đó là góc D và góc E.', 'For ASA the two angles must be at the ends of the known side. In triangle DEF those are D and E.',
          pic(figAsaTrap, 'Tam giác ABC và DEF: AB và DE có cùng một vạch, góc A và D một cung, góc B và F hai cung.', 'Triangles ABC and DEF: AB and DE carry one tick, angles A and D one arc, angles B and F two arcs.')),
        ask('p-ssa', 'what-if', 'Hai tam giác có AB = DE = 5 cm, AC = DF = 7 cm, ∠A = ∠D = 50° nên bằng nhau. Nếu đổi thành DE = 7 cm, DF = 5 cm thì sao?', 'Two triangles have AB = DE = 5 cm, AC = DF = 7 cm and ∠A = ∠D = 50°, so they are congruent. What if DE = 7 cm and DF = 5 cm instead?', [
          option('Vẫn bằng nhau, nhưng viết ΔABC = ΔDFE', 'Still congruent, but write ΔABC = ΔDFE', 'Đúng. Góc D vẫn xen giữa cạnh 5 cm và cạnh 7 cm. Giờ B ứng với F, C ứng với E.', 'Right. Angle D still lies between the 5 cm and 7 cm sides. Now B matches F and C matches E.', true),
          option('Vẫn bằng nhau, và vẫn viết ΔABC = ΔDEF', 'Still congruent, and still ΔABC = ΔDEF', 'Viết như vậy nghĩa là AB = DE. Nhưng AB = 5 cm, còn DE = 7 cm.', 'That would mean AB = DE. But AB = 5 cm and DE = 7 cm.'),
          option('Không bằng nhau, vì cạnh AB khác cạnh DE', 'Not congruent, because AB differs from DE', 'AB không bằng DE nhưng bằng DF. Con ghép lại các cạnh theo độ dài.', 'AB is not equal to DE, but it equals DF. Match the sides by length.')
        ], 'AB = DF, AC = DE và góc xen giữa ∠A = ∠D, nên ΔABC = ΔDFE theo c.g.c.', 'AB = DF, AC = DE and the included angles ∠A = ∠D, so ΔABC = ΔDFE by SAS.'),
        ask('p-order', 'explain', 'Hai miếng ghép ABC và MNP chồng khít nhau theo các vạch và cung đánh dấu trong hình. Khi đó cạnh AC trùng với cạnh nào?', 'Pieces ABC and MNP fit exactly according to the ticks and arcs in the picture. Which side does AC land on?', [
          option('MN', 'MN', 'Đúng. A trùng N, B trùng P, C trùng M, nên AC trùng NM.', 'Right. A lands on N, B on P and C on M, so AC lands on NM.', true),
          option('MP', 'MP', 'MP có hai vạch, nên nó trùng với cạnh BC.', 'MP has two ticks, so it matches BC.'),
          option('NP', 'NP', 'NP có một vạch, nên nó trùng với cạnh AB.', 'NP has one tick, so it matches AB.')
        ], 'AB = NP, BC = PM, ∠B = ∠P nên ΔABC = ΔNPM. Cạnh AC ứng với cạnh NM.', 'AB = NP, BC = PM and ∠B = ∠P, so ΔABC = ΔNPM. Side AC matches side NM.',
          pic(figOrderMatch, 'Tam giác ABC và MNP xoay khác hướng: AB và NP một vạch, BC và PM hai vạch, góc B và góc P có cung.', 'Triangles ABC and MNP turned differently: AB and NP have one tick, BC and PM two ticks, angles B and P an arc.')),
        ask('p-asa', 'explain', 'Hai tam giác ABC và DEF có AB = DE = 8 cm, ∠A = ∠D = 45° và ∠C = ∠F = 60°. Hai tam giác này có bằng nhau theo g.c.g không?', 'Triangles ABC and DEF have AB = DE = 8 cm, ∠A = ∠D = 45°, and ∠C = ∠F = 60°. Are they congruent by ASA?', [
          option('Có, vì tính được góc B = góc E = 75°.', 'Yes, because angle B = E = 75° follows.', 'Tổng ba góc là 180° nên ∠B = ∠E = 180° − 45° − 60° = 75°, đủ điều kiện g.c.g trên cạnh AB = DE.', 'The angle sum gives ∠B = ∠E = 180° − 45° − 60° = 75°, which completes ASA on AB = DE.', true),
          option('Không, vì góc C không kề cạnh AB.', 'No, because angle C is not beside AB.', 'Dù ∠C không kề AB, ta tính ngay được góc kề còn lại ∠B từ tổng 180°.', 'Even though ∠C is not beside AB, the 180° sum immediately fixes the adjacent angle ∠B.'),
          option('Chưa đủ, vì còn thiếu độ dài cạnh BC.', 'Not enough, since BC is still unknown.', 'Trường hợp g.c.g chỉ cần một cặp cạnh (AB = DE) cùng hai góc kề cạnh đó.', 'ASA only needs one pair of equal sides (AB = DE) and the two angles at its ends.')
        ], 'Từ tổng ba góc bằng 180°, suy ra ∠B = ∠E = 75°. Khi đó cạnh AB = DE cùng hai góc kề A, B bằng D, E nên ΔABC = ΔDEF theo g.c.g.', 'From the 180° angle sum, ∠B = ∠E = 75°. Then AB = DE with equal adjacent angles at A, B and D, E gives ΔABC = ΔDEF by ASA.'),
        ask('p-equal-base', 'compute', 'Tam giác ABC có ∠A = 40° và ∠B = ∠C. Mỗi góc B, C bằng bao nhiêu?', 'Triangle ABC has ∠A = 40° and ∠B = ∠C. How big is each of the angles B and C?', [
          option('70°', '70°', 'Hai góc B, C chia đều 180° − 40° = 140°.', 'Angles B and C share 180° − 40° = 140° equally.', true),
          option('140°', '140°', '140° là tổng của cả hai góc B và C. Con còn phải chia đôi.', '140° is angles B and C together. You still need to halve it.'),
          option('40°', '40°', 'Đề cho ∠B = ∠C, không cho chúng bằng ∠A.', 'We know ∠B = ∠C, not that they equal ∠A.'),
          option('50°', '50°', '90° − 40° chỉ dùng cho tam giác vuông. Ở đây tổng ba góc là 180°.', '90° − 40° belongs to right triangles. Here the three angles total 180°.')
        ], '∠B + ∠C = 180° − 40° = 140°, nên ∠B = ∠C = 140° : 2 = 70°.', '∠B + ∠C = 180° − 40° = 140°, so ∠B = ∠C = 140° ÷ 2 = 70°.',
          pic(figEqualBase, 'Tam giác ABC, góc A ghi 40°, hai góc B và C ghi dấu hỏi.', 'Triangle ABC with angle A marked 40° and question marks at B and C.')),
        ask('p-two-obtuse', 'what-if', 'Nếu cả ∠B và ∠C của một tam giác đều là góc tù, ví dụ 100°, thì sao?', 'What if angles B and C of a triangle were both obtuse, say 100° each?', [
          option('Không có tam giác nào như vậy.', 'No triangle can have both angles.', '100° + 100° = 200°, đã vượt 180° trước khi tính tới ∠A.', '100° + 100° = 200°, already over 180° before counting ∠A.', true),
          option('Có một tam giác với góc A rất nhỏ.', 'Yes, if angle A is very small.', '∠A sẽ phải bằng 180° − 200°, một số âm. Không góc nào như vậy.', '∠A would be 180° − 200°, a negative number. No angle is like that.'),
          option('Có nếu kéo cạnh BC ra thật dài.', 'Yes, if side BC is long enough.', 'Kéo dài BC thì hai tia vẫn toả ra xa nhau. Độ dài cạnh không làm đổi số đo góc.', 'A longer BC leaves the two arms spreading apart. Side lengths do not change angle sizes.')
        ], 'Tổng ba góc bằng 180°, nên một tam giác có nhiều nhất một góc tù.', 'The three angles total 180°, so a triangle has at most one obtuse angle.',
          pic(figTwoObtuse, 'Đoạn BC có góc 100° ở mỗi đầu, từ B và C vẽ hai tia đi lên.', 'Segment BC with a 100° angle at each end and a ray drawn upwards from B and from C.')),
        ask('p-sum-error', 'find-error', 'Huy đo ba góc của một tam giác được 50°, 60° và 80°. Kết quả này có đúng không?', 'Huy measures the three angles of a triangle as 50°, 60° and 80°. Can that be right?', [
          option('Sai, vì tổng ba góc đã là 190°', 'No, because the total is 190°', 'Đúng vậy. Tổng phải là 180°, nên Huy đã đo sai ít nhất một góc.', 'Right. The total must be 180°, so at least one angle was measured wrongly.', true),
          option('Sai, vì phải có một góc vuông', 'No, one angle must be right', 'Nhiều tam giác không có góc vuông. Con xét tổng ba góc.', 'Many triangles have no right angle. Check the total.'),
          option('Đúng, vì cả ba góc đều nhọn', 'Yes, because all three are acute', 'Ba góc nhọn vẫn chưa đủ. Ghép lại chúng vượt góc bẹt 10°.', 'Being acute is not enough. Put together they pass the straight angle by 10°.')
        ], '50° + 60° + 80° = 190° ≠ 180°. Ba góc của một tam giác luôn ghép thành đúng một góc bẹt.', '50° + 60° + 80° = 190° ≠ 180°. The three angles of a triangle always make exactly one straight angle.',
          pic(figOverSum, 'Ba góc 50°, 60°, 80° ghép sát nhau, bắt đầu từ một đường thẳng.', 'Angles of 50°, 60° and 80° placed side by side, starting from a line.'))
      ] },
      apply: {
        intro: q('Con có thể kiểm mẫu cờ hay khung tam giác bằng số đo, kể cả khi chưa đặt được hai vật chồng lên nhau.', 'Use measurements to compare flags or triangular frames, even if you cannot place one on top of the other.'),
        questions: [
          Object.assign(ask('a-frames', 'real-world', 'Hai khung tam giác đã có thanh 6 cm bằng nhau, thanh 8 cm bằng nhau. Chỉ có thước dây, bác thợ cần so thêm gì để chắc hai khung chồng khít?', 'Two triangle frames have equal 6 cm bars and equal 8 cm bars. With only a tape measure, what else must the carpenter compare to be sure they fit exactly?', [
          option('So thanh thứ ba của hai khung', 'The third bar of each frame', 'Đúng. Đủ ba cặp cạnh bằng nhau thì hai khung bằng nhau theo c.c.c.', 'Right. Three equal pairs of sides give congruence by SSS.', true),
          option('So hướng đặt của hai khung', 'The way each frame is turned', 'Xoay khung không làm đổi độ dài thanh nào.', 'Turning a frame changes no length.'),
          option('Không cần so thêm gì nữa cả', 'Nothing else, that is enough', 'Hai thanh 6 cm và 8 cm còn mở rộng hay hẹp được, nên thanh thứ ba có thể khác.', 'The 6 cm and 8 cm bars can open wider or narrower, so the third bar may differ.')
        ], 'Hai thanh có thể xoay quanh chỗ nối. Thanh thứ ba bằng nhau thì hai khung mới chắc chắn bằng nhau.', 'Two bars can turn about their joint. Only an equal third bar makes the frames surely congruent.'), { kind: 'connect', figure: pic(figFrames, 'Hai khung tam giác xoay khác hướng, mỗi khung ghi 6 cm, 8 cm và một cạnh không ghi số.', 'Two frames turned differently, each marked 6 cm, 8 cm and one side without a number.') }),
          ask('a-hinge', 'real-world', 'Hai đội dựng lều đều ghép cọc 2 m và cọc 3 m ở đỉnh A, rồi căng dây đáy. Góc giữa hai cọc của đội 1 là 60°, của đội 2 là 75°. Hai khung tam giác có bằng nhau không?', 'Two camping teams each join a 2 m pole and a 3 m pole at A, then tie a base rope. The angle between the poles is 60° for team 1 and 75° for team 2. Are the frames congruent?', [
            option('Không, vì góc xen giữa khác nên đáy khác.', 'No, different included angles change the base.', 'Trong c.g.c, góc xen giữa phải bằng nhau; mở góc rộng hơn làm dây đáy dài hơn.', 'SAS needs equal included angles; opening the angle wider makes the base rope longer.', true),
            option('Có, vì hai đội dùng cùng cặp cọc như nhau.', 'Yes, both teams use the same two pole lengths.', 'Chỉ bằng nhau hai cặp cạnh chưa đủ; góc xen giữa đổi thì hình tam giác đổi.', 'Matching two pairs of sides alone is not enough when the included angle changes.'),
            option('Chưa biết, vì phải đo thêm góc mặt đất.', 'Not sure, we must also measure ground angles.', 'Góc xen giữa đã khác nhau (60° ≠ 75°) nên ta kết luận ngay hai khung không bằng nhau.', 'Since the included angles already differ (60° ≠ 75°), the frames cannot be congruent.')
          ], 'Hai cạnh bằng nhau nhưng góc xen giữa khác nhau (60° ≠ 75°) nên dây đáy của Đội 2 dài hơn, hai tam giác không bằng nhau.', 'Two pairs of sides match, but the included angles differ (60° ≠ 75°), so Team 2 needs a longer base rope and the triangles are not congruent.'),
          ask('a-plot', 'real-world', 'Một mảnh đất hình tam giác. Bác Tư đo hai góc được 52° và 71°. Không cần đo, góc thứ ba bằng bao nhiêu?', 'A plot of land is a triangle. Mr Tu measures two corners as 52° and 71°. Without measuring, how big is the third corner?', [
            option('57°', '57°', '180° − 52° − 71° = 57°.', '180° − 52° − 71° = 57°.', true),
            option('123°', '123°', '123° là tổng hai góc đã đo. Còn phải lấy 180° trừ đi.', '123° is the two measured corners together. Subtract it from 180°.'),
            option('128°', '128°', 'Con mới trừ góc 52°. Phải trừ cả góc 71° nữa.', 'You only took away 52°. Take away 71° as well.'),
            option('237°', '237°', '360° là tổng bốn góc của tứ giác. Mảnh đất tam giác có tổng ba góc là 180°.', '360° is the total for four corners. A triangular plot has angles totalling 180°.')
          ], 'Ba góc của mảnh đất cộng lại bằng 180°, nên góc thứ ba bằng 180° − (52° + 71°) = 57°.', 'The three corners total 180°, so the third is 180° − (52° + 71°) = 57°.',
            pic(figPlot, 'Mảnh đất tam giác ABC, góc B ghi 52°, góc C ghi 71°, góc A ghi dấu hỏi.', 'Triangular plot ABC with angle B marked 52°, angle C 71° and a question mark at A.'))
        ],
        mission: q('Vẽ một tam giác trên giấy và đồ lại trên tờ giấy khác. Xoay tờ thứ hai rồi đưa các đỉnh tương ứng về cùng chỗ.', 'Trace a triangle onto a second sheet. Turn that sheet, then line up corresponding corners.')
      },
      review: { cards: [
        { id: 'sum', front: q('Tổng ba góc trong một tam giác là bao nhiêu?', 'What is the sum of the three interior angles?'), back: q('180°, bằng một góc bẹt.', '180°, a straight angle.'), figure: pic(figStraight, 'Ba góc tạo góc bẹt.', 'Three angles make a straight angle.') },
        { id: 'correspond', front: q('Trong ΔABC = ΔDEF, góc C tương ứng với góc nào?', 'In ΔABC = ΔDEF, which angle matches C?'), back: q('Góc F, vì C và F đều đứng thứ ba.', 'Angle F, because C and F are both third.') },
        { id: 'sss', front: q('Khi nào dùng c.c.c?', 'When can you use SSS?'), back: q('Khi cả ba cặp cạnh tương ứng bằng nhau.', 'When all three corresponding side lengths match.') },
        { id: 'sas', front: q('Với c.g.c, góc nằm ở đâu?', 'Where is the angle in SAS?'), back: q('Ở đỉnh chung của hai cạnh đã biết.', 'At the point where the two given sides meet.') },
        { id: 'asa', front: q('Với g.c.g, cạnh nằm ở đâu?', 'Where is the side in ASA?'), back: q('Cạnh nối hai đỉnh có góc đã biết.', 'It connects the vertices of the two given angles.') },
        { id: 'grow', front: q('Vì sao ba cặp góc bằng nhau chưa đủ?', 'Why are three matching angles insufficient?'), back: q('Một tam giác có thể là bản phóng to của tam giác kia. Góc giữ nguyên nhưng cạnh dài hơn.', 'One triangle can be an enlargement of the other. The angles stay the same but the sides get longer.') }
      ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m7-congruent-triangles", {
 "figures": {
  "p-ssa": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"30,172 170,172 94.28,95.4\" fill=\"#eff6ff\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linejoin=\"round\"/><path d=\"M30,172 L58,172 A28,28 0 0 0 48,150.6 Z\" fill=\"#2563eb\" fill-opacity=\"0.3\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"20\" y=\"198\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"800\" fill=\"#1e293b\">A</text><text x=\"180\" y=\"198\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"800\" fill=\"#1e293b\">C</text><text x=\"94.3\" y=\"85.4\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"800\" fill=\"#1e293b\">B</text><text x=\"88\" y=\"162\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"800\" fill=\"#1d4ed8\">50°</text><text x=\"100\" y=\"200\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"800\" fill=\"#1e293b\">7 cm</text><text x=\"34\" y=\"120\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"800\" fill=\"#1e293b\">5 cm</text><polygon points=\"230,172 370,172 294.28,95.4\" fill=\"#eff6ff\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linejoin=\"round\"/><path d=\"M230,172 L258,172 A28,28 0 0 0 248,150.6 Z\" fill=\"#2563eb\" fill-opacity=\"0.3\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"220\" y=\"198\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"800\" fill=\"#1e293b\">D</text><text x=\"380\" y=\"198\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"800\" fill=\"#1e293b\">E</text><text x=\"294.3\" y=\"85.4\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"800\" fill=\"#1e293b\">F</text><text x=\"288\" y=\"162\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"800\" fill=\"#1d4ed8\">50°</text><text x=\"300\" y=\"200\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"800\" fill=\"#1e293b\">7 cm</text><text x=\"234\" y=\"120\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"800\" fill=\"#1e293b\">5 cm</text></svg>",
   "alt": {
    "vi": "Tam giác ABC có AB 5 cm, AC 7 cm, góc A 50 độ. Tam giác DEF có DF 5 cm, DE 7 cm, góc D 50 độ.",
    "en": "Triangle ABC has AB 5 cm, AC 7 cm and angle A 50 degrees. Triangle DEF has DF 5 cm, DE 7 cm and angle D 50 degrees."
   }
  }
 },
 "cards": {
  "correspond": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"28\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">Đúng thứ tự đỉnh</text><text class=\"en\" x=\"200\" y=\"54\" text-anchor=\"middle\" font-size=\"18\" fill=\"#2563eb\">Match vertex order</text></g><text x=\"94\" y=\"128\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">Δ</text><text x=\"118\" y=\"128\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#dc2626\">A</text><text x=\"142\" y=\"128\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#2563eb\">B</text><text x=\"166\" y=\"128\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">C</text><text x=\"200\" y=\"128\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">=</text><text x=\"234\" y=\"128\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">Δ</text><text x=\"260\" y=\"128\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#dc2626\">M</text><text x=\"286\" y=\"128\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#2563eb\">N</text><text x=\"310\" y=\"128\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">P</text><path d=\"M118,98 Q189,64 260,98\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><path d=\"M142,138 Q214,170 286,138\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><path d=\"M166,138 Q238,200 310,138\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2.5\"/></svg>",
   "alt": {
    "vi": "Ký hiệu ΔABC = ΔMNP với ba cung màu nối đúng thứ tự đỉnh tương ứng.",
    "en": "Notation ΔABC = ΔMNP with three coloured arcs matching corresponding vertices."
   }
  },
  "sas": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f0fdf4\"/><polygon points=\"34,186 110,72 178,186\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"67\" y1=\"125.8\" x2=\"77\" y2=\"132.2\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"103.5\" y1=\"180\" x2=\"103.5\" y2=\"192\" stroke=\"#059669\" stroke-width=\"2\"/><line x1=\"108.5\" y1=\"180\" x2=\"108.5\" y2=\"192\" stroke=\"#059669\" stroke-width=\"2\"/><path d=\"M34,186 L60,186 A26,26 0 0 0 48.2,164.2 Z\" fill=\"#fecaca\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><polygon points=\"222,186 298,72 366,186\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"255\" y1=\"125.8\" x2=\"265\" y2=\"132.2\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"291.5\" y1=\"180\" x2=\"291.5\" y2=\"192\" stroke=\"#059669\" stroke-width=\"2\"/><line x1=\"296.5\" y1=\"180\" x2=\"296.5\" y2=\"192\" stroke=\"#059669\" stroke-width=\"2\"/><path d=\"M222,186 L248,186 A26,26 0 0 0 236.2,164.2 Z\" fill=\"#fecaca\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"28\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">c.g.c · Góc xen giữa</text><text class=\"en\" x=\"200\" y=\"54\" text-anchor=\"middle\" font-size=\"18\" fill=\"#dc2626\">SAS · Included angle</text></g></svg>",
   "alt": {
    "vi": "Hai tam giác bằng nhau tô sáng góc xen giữa hai cạnh đã đánh dấu theo trường hợp c.g.c.",
    "en": "Two congruent triangles highlighting the included angle between two marked sides for SAS."
   }
  },
  "asa": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><polygon points=\"34,186 110,72 178,186\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"34\" y1=\"186\" x2=\"178\" y2=\"186\" stroke=\"#dc2626\" stroke-width=\"4\"/><path d=\"M34,186 L58,186 A24,24 0 0 0 47.1,165.9 Z\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M178,186 L166,165.2 A24,24 0 0 0 154,186 Z\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><polygon points=\"222,186 298,72 366,186\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"222\" y1=\"186\" x2=\"366\" y2=\"186\" stroke=\"#dc2626\" stroke-width=\"4\"/><path d=\"M222,186 L246,186 A24,24 0 0 0 235.1,165.9 Z\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M366,186 L354,165.2 A24,24 0 0 0 342,186 Z\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"28\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">g.c.g · Hai góc kề</text><text class=\"en\" x=\"200\" y=\"54\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">ASA · Adjacent angles</text></g></svg>",
   "alt": {
    "vi": "Hai tam giác bằng nhau tô sáng một cạnh đáy và hai góc kề cạnh đó theo trường hợp g.c.g.",
    "en": "Two congruent triangles highlighting one side and its two adjacent angles for ASA."
   }
  }
 },
 "games": [
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-case-sort",
    "type": "classify",
    "kind": "connect",
    "prompt": {
     "vi": "Thợ mộc cần đóng hai khung tam giác y hệt nhau. Xếp mỗi bộ số đo vào trường hợp đủ điều kiện bằng nhau (nối hình học với nghề mộc).",
     "en": "A carpenter wants two identical triangle frames. Sort each data set into the matching congruence case."
    },
    "explain": {
     "vi": "Ba trường hợp c.c.c, c.g.c (góc xen giữa) và g.c.g (hai góc kề cạnh) cố định hình dạng và kích thước tam giác.",
     "en": "SSS, SAS (included angle), and ASA (adjacent angles) uniquely fix a triangle's size and shape."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Đủ theo c.c.c hoặc c.g.c",
       "en": "SSS or SAS"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Đủ theo g.c.g",
       "en": "ASA"
      }
     },
     {
      "id": "b3",
      "label": {
       "vi": "Chưa đủ kết luận",
       "en": "Not enough"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Ba cạnh 5, 6, 7 cm",
       "en": "Sides 5, 6, 7 cm"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"37,101 163,101 85.86,25.42\" fill=\"#e0f2fe\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linejoin=\"round\"/><text x=\"42\" y=\"60\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#1e293b\">5</text><text x=\"148\" y=\"60\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#1e293b\">6</text><text x=\"100\" y=\"129\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#1e293b\">7</text></svg>",
      "alt": {
       "vi": "Khung tam giác ghi ba cạnh 5, 6 và 7 cm.",
       "en": "Triangle frame labelled with three sides 5, 6, and 7 cm."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Biết đủ ba cạnh tương ứng bằng nhau là đủ theo trường hợp c.c.c.",
       "en": "Knowing all three matching sides gives congruence by SSS."
      }
     },
     {
      "text": {
       "vi": "Cạnh 4, 7 cm, góc 60° như hình",
       "en": "Sides 4, 7 cm, 60° as shown"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"40,101 166,101 76,38.65\" fill=\"#e0f2fe\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linejoin=\"round\"/><path d=\"M40,101 L64,101 A24,24 0 0 0 52,80.2 Z\" fill=\"#2563eb\" fill-opacity=\"0.3\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"40\" y=\"64\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#1e293b\">4</text><text x=\"97\" y=\"95\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#1d4ed8\">60°</text><text x=\"103\" y=\"129\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#1e293b\">7</text></svg>",
      "alt": {
       "vi": "Tam giác có cạnh 4 cm, 7 cm và góc 60 độ ở chỗ hai cạnh đó gặp nhau.",
       "en": "A triangle with sides 4 cm and 7 cm and a 60 degree angle where they meet."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Hai cạnh và góc xen giữa bằng nhau là đủ theo trường hợp c.g.c.",
       "en": "Two sides and the included angle guarantee congruence by SAS."
      }
     },
     {
      "text": {
       "vi": "Cạnh 8 cm, góc 40° và 65° như hình",
       "en": "Side 8 cm, 40° and 65° as shown"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"32,101 168,101 129.75,18.98\" fill=\"#e0f2fe\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linejoin=\"round\"/><path d=\"M32,101 L54,101 A22,22 0 0 0 48.9,86.9 Z\" fill=\"#2563eb\" fill-opacity=\"0.3\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M168,101 L158.7,81.1 A22,22 0 0 0 146,101 Z\" fill=\"#2563eb\" fill-opacity=\"0.3\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"33\" y=\"129\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#1d4ed8\">40°</text><text x=\"167\" y=\"129\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#1d4ed8\">65°</text><text x=\"100\" y=\"129\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#1e293b\">8</text></svg>",
      "alt": {
       "vi": "Cạnh đáy 8 cm với hai góc kề 40 độ và 65 độ.",
       "en": "Base side of 8 cm with adjacent angles 40 degrees and 65 degrees."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Một cạnh và hai góc kề nó bằng nhau là đủ theo trường hợp g.c.g.",
       "en": "One side and its two adjacent angles give congruence by ASA."
      }
     },
     {
      "text": {
       "vi": "Chỉ biết chu vi 18 cm",
       "en": "Only perimeter 18 cm"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"14,101 101.5,101 47.93,48.51\" fill=\"#e0f2fe\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linejoin=\"round\"/><polygon points=\"128,101 178,101 153,17.15\" fill=\"#e0f2fe\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linejoin=\"round\"/><text x=\"100\" y=\"129\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#1e293b\">P = 18 cm</text></svg>",
      "alt": {
       "vi": "Hai tam giác khác hình dạng nhưng cùng ghi chu vi 18 cm.",
       "en": "Two differently shaped triangles both labelled with perimeter 18 cm."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Cùng chu vi 18 cm vẫn tạo được nhiều tam giác khác nhau (như 5–6–7 và 4–7–7).",
       "en": "The same 18 cm perimeter makes different triangles (such as 5–6–7 and 4–7–7)."
      }
     },
     {
      "text": {
       "vi": "Cạnh 8, 5 cm, góc 35° như hình",
       "en": "Sides 8, 5 cm, 35° as shown"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"20,101 169.44,101 134.68,20.7\" fill=\"#e0f2fe\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linejoin=\"round\"/><path d=\"M20,101 L48,101 A28,28 0 0 0 42.9,84.9 Z\" fill=\"#2563eb\" fill-opacity=\"0.3\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"62\" y=\"50\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#1e293b\">8</text><text x=\"174\" y=\"62\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#1e293b\">5</text><text x=\"94\" y=\"95\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#1d4ed8\">35°</text></svg>",
      "alt": {
       "vi": "Tam giác có cạnh 8 cm, 5 cm; góc 35 độ nằm đối diện cạnh 5 cm.",
       "en": "A triangle with sides 8 cm and 5 cm; the 35 degree angle is opposite the 5 cm side."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Góc 35° không xen giữa hai cạnh. Với số đo này còn vẽ được một tam giác khác.",
       "en": "The 35° angle is not between the two sides. A different triangle fits these measurements too."
      }
     }
    ]
   }
  },
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-proof-order",
    "type": "order",
    "kind": "explain",
    "prompt": {
     "vi": "Xếp các bước chứng minh hai tam giác bằng nhau rồi suy ra hai cạnh tương ứng bằng nhau.",
     "en": "Order the steps to prove two triangles congruent and deduce equal matching sides."
    },
    "explain": {
     "vi": "Quy trình chuẩn là đánh dấu dữ kiện, nêu đủ 3 điều kiện, kết luận hai tam giác bằng nhau đúng đỉnh, rồi suy ra cạnh hoặc góc.",
     "en": "Standard proof order: mark givens, list three matching parts, conclude congruence in vertex order, then deduce sides or angles."
    },
    "items": [
     {
      "text": {
       "vi": "Vẽ hình, đánh dấu dữ kiện",
       "en": "Draw figure and mark given data"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"12,112 92,112 50,34\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linejoin=\"round\"/><path d=\"M12,112 L34,112 A22,22 0 0 0 21.6,92.2 Z\" fill=\"#2563eb\" fill-opacity=\"0.3\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"40\" y1=\"77.4\" x2=\"22\" y2=\"68.6\" stroke=\"#ea580c\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"47\" y1=\"122\" x2=\"47\" y2=\"102\" stroke=\"#ea580c\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"57\" y1=\"122\" x2=\"57\" y2=\"102\" stroke=\"#ea580c\" stroke-width=\"4\" stroke-linecap=\"round\"/><polygon points=\"108,112 188,112 146,34\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linejoin=\"round\"/><path d=\"M108,112 L130,112 A22,22 0 0 0 117.6,92.2 Z\" fill=\"#2563eb\" fill-opacity=\"0.3\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"136\" y1=\"77.4\" x2=\"118\" y2=\"68.6\" stroke=\"#ea580c\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"143\" y1=\"122\" x2=\"143\" y2=\"102\" stroke=\"#ea580c\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"153\" y1=\"122\" x2=\"153\" y2=\"102\" stroke=\"#ea580c\" stroke-width=\"4\" stroke-linecap=\"round\"/></svg>",
      "alt": {
       "vi": "Hai tam giác, mỗi tam giác có một cung góc, một cạnh một vạch và một cạnh hai vạch.",
       "en": "Two triangles, each with one angle arc, one side with one tick and one side with two ticks."
      }
     },
     {
      "text": {
       "vi": "Nêu 3 yếu tố bằng nhau",
       "en": "List three matching equal parts"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"10\" y=\"6\" width=\"180\" height=\"128\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"100\" y=\"43\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"800\" fill=\"#1e293b\">AB = DE</text><text x=\"100\" y=\"82\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"800\" fill=\"#1e293b\">∠B = ∠E</text><text x=\"100\" y=\"121\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"800\" fill=\"#1e293b\">BC = EF</text></svg>",
      "alt": {
       "vi": "Danh sách ba dòng nêu ba yếu tố bằng nhau.",
       "en": "List of three lines showing three equal elements."
      }
     },
     {
      "text": {
       "vi": "Kết luận bằng nhau đúng đỉnh",
       "en": "Conclude congruence in vertex order"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"16\" width=\"172\" height=\"108\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"3\"/><text x=\"100\" y=\"62\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"800\" fill=\"#1e293b\">ΔABC</text><text x=\"100\" y=\"106\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"800\" fill=\"#1e293b\">= ΔDEF</text></svg>",
      "alt": {
       "vi": "Khung nổi bật ghi ΔABC = ΔDEF.",
       "en": "Highlighted box reading ΔABC = ΔDEF."
      }
     },
     {
      "text": {
       "vi": "Suy ra hai cạnh tương ứng",
       "en": "Deduce matching sides are equal"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"10\" y1=\"70\" x2=\"30\" y2=\"70\" stroke=\"#64748b\" stroke-width=\"5\" stroke-linecap=\"round\"/><polygon points=\"42,70 28,79 28,61\" fill=\"#64748b\"/><rect x=\"48\" y=\"38\" width=\"146\" height=\"64\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"3\"/><text x=\"121\" y=\"82\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"800\" fill=\"#1e293b\">AC = DF</text></svg>",
      "alt": {
       "vi": "Mũi tên suy ra AC bằng DF.",
       "en": "Arrow deducing AC equals DF."
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Luôn đánh dấu rõ dữ kiện đề bài lên hình trước khi lập luận.",
     "en": "Always mark the given facts on the diagram first."
    }
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "what-if",
  "prompt": {
   "vi": "Để biết AB qua ao, nhóm bạn đứng trên bãi cỏ lấy C, D sao cho A, O, C và B, O, D thẳng hàng, OC = OA nhưng OD ngắn hơn OB. Đo CD có chắc bằng AB không? Con sửa thế nào?",
   "en": "To find AB across a pond, a group on the lawn places C and D so that A, O, C and B, O, D are in line, with OC = OA but OD shorter than OB. Does CD surely equal AB? How would you fix it?"
  },
  "points": [
   {
    "vi": "Góc AOB và góc COD bằng nhau vì đối đỉnh, và OA = OC",
    "en": "Angles AOB and COD are equal as vertical angles, and OA = OC"
   },
   {
    "vi": "OD khác OB nên thiếu một cặp cạnh, chưa dùng được c.g.c; CD chưa chắc bằng AB",
    "en": "OD differs from OB, so one pair of sides is missing; SAS does not apply and CD may differ from AB"
   },
   {
    "vi": "Dời cọc D để OD = OB, khi đó ΔOAB = ΔOCD (c.g.c) nên CD = AB",
    "en": "Move stake D so that OD = OB; then ΔOAB = ΔOCD (SAS), so CD = AB"
   }
  ],
  "model": {
   "vi": "Chưa chắc. Có OA = OC và hai góc đối đỉnh ở O bằng nhau, nhưng OD ngắn hơn OB nên chưa đủ c.g.c. Kéo dài BO, dời D để OD = OB. Khi đó ΔOAB = ΔOCD (c.g.c) nên CD = AB.",
   "en": "Not surely. OA = OC and the vertical angles at O are equal, but OD is shorter than OB, so SAS does not apply. Extend BO and move D so that OD = OB. Then ΔOAB = ΔOCD (SAS), so CD = AB."
  },
  "explain": {
   "vi": "Đủ hai cặp cạnh và góc xen giữa thì mới đo CD thay cho AB được. Đo gần ao phải có người lớn đi cùng.",
   "en": "Only with two pairs of sides and the included angle can CD stand in for AB. Measure near a pond only with an adult."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 244\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"244\" rx=\"16\" fill=\"#f8fafc\"/><ellipse cx=\"199\" cy=\"54\" rx=\"88\" ry=\"34\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/><line x1=\"80\" y1=\"52\" x2=\"320\" y2=\"208\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"318\" y1=\"60\" x2=\"129.2\" y2=\"172\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"80\" y1=\"52\" x2=\"318\" y2=\"60\" stroke=\"#dc2626\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-dasharray=\"8 8\"/><line x1=\"320\" y1=\"208\" x2=\"129.2\" y2=\"172\" stroke=\"#15803d\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"135.1\" y1=\"98.5\" x2=\"144.9\" y2=\"83.5\" stroke=\"#ea580c\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"255.1\" y1=\"176.5\" x2=\"264.9\" y2=\"161.5\" stroke=\"#ea580c\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"200\" cy=\"130\" r=\"5\" fill=\"#1e293b\"/><text x=\"60\" y=\"58\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"800\" fill=\"#1e293b\">A</text><text x=\"340\" y=\"66\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"800\" fill=\"#1e293b\">B</text><text x=\"342\" y=\"218\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"800\" fill=\"#1e293b\">C</text><text x=\"110\" y=\"184\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"800\" fill=\"#1e293b\">D</text><text x=\"200\" y=\"164\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#1e293b\">O</text></svg>",
   "alt": {
    "vi": "Đoạn AC và BD cắt nhau tại O, OA bằng OC, OD ngắn hơn OB; AB đi qua mặt ao, CD nằm trên bãi cỏ.",
    "en": "Segments AC and BD cross at O with OA equal to OC and OD shorter than OB; AB crosses the pond, CD lies on the grass."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
