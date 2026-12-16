/* [GPT] KNTT Toán 7 tập một, Bài 12–14. Original diagrams and examples. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, m = KL.widgets['m7-congruent-triangles/overlay'].model;
  var INK = '#1e293b', BLUE = '#0369a1', GOLD = '#b45309', PURPLE = '#7e22ce';
  var COLORS = [GOLD, BLUE, PURPLE], EVIDENCE = { sss: [[0, 1, 2], []], sas: [[0, 2], [0]], asa: [[0], [0, 1]] };
  var EXACT = m.fromSides(4, 3, 5), ANGLED = [[0, 0], [5, 0], [2, 3]];

  function q(vi, en) { return { vi: vi, en: en }; }
  function label(x, y, vi, en, size, color) { return S.t(x, y, vi, en || vi, { size: size || 18, fill: color || INK, weight: 800 }); }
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
    var out = '<polygon points="' + p.join(' ') + '" fill="' + (dashed ? '#fff7ed' : '#e0f2fe') + '" stroke="' + (dashed ? GOLD : BLUE) +
      '" stroke-width="3"' + (dashed ? ' stroke-dasharray="8 4"' : '') + '/>';
    if (evidence) {
      evidence[0].forEach(function (j) { out += tick(p[j], p[(j + 1) % 3], j + 1, COLORS[j]); });
      evidence[1].forEach(function (j) {
        out += wedge(p[j][0], p[j][1], 23, bearing(p[j], p[(j + 1) % 3]), angles[j], COLORS[j]);
      });
    }
    if (names) {
      p.forEach(function (point, i) {
        var dx = point[0] - center[0], dy = point[1] - center[1], d = Math.hypot(dx, dy);
        out += label(point[0] + 16 * dx / d, point[1] + 16 * dy / d + 5, names[i]);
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
  var figGrow = pair(EXACT, m.fromSides(6, 4.5, 7.5), 0, [[], [0, 1, 2]]);
  var figWedges = S.card(draw(ANGLED, [200, 96], 32, 0, 'ABC', [[], [0, 1, 2]]));
  var figStraight = S.card((function () {
    var start = 0, angles = m.angles(ANGLED);
    return line([48, 153], [352, 153], INK, 3) + angles.map(function (value, i) {
      var out = wedge(200, 153, 81, start, value, COLORS[i]);
      var pos = S.onCircle(200, 153, 53, 90 - start - value / 2);
      start += value;
      return out + label(pos.x, pos.y + 6, '∠' + 'ABC'[i], '', 18, COLORS[i]);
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
      label(A[0], 70, 'A', 'A', 20, VBLUE) + label(D[0], 70, 'D', 'D', 20, VBLUE) + label(22, 190, 'B', 'B', 20, GREEN) + label(378, 190, 'E', 'E', 20, GREEN) +
      label(184, 190, 'C', 'C', 20, ORANGE) + label(216, 190, 'F', 'F', 20, ORANGE) +
      label(200, 214, 'A↔D, B↔E, C↔F ⇒ ΔABC = ΔDEF', 'A↔D, B↔E, C↔F ⇒ ΔABC = ΔDEF', 20, INK);
  })(), 224);
  /* check: same two triangles, right one named F (top), E, D: no colours, so the order is not given away */
  var figWrongOrder = S.card((function () {
    var A = MIR.A, B = MIR.B, C = MIR.C, F = mirror(A), E = mirror(B), D = mirror(C);
    return tri567([A, B, C], '#e0f2fe', BLUE, 'tri-abc') + tri567([F, E, D], '#e0f2fe', BLUE, 'tri-fed') +
      label(A[0], 72, 'A', 'A', 20) + label(22, 190, 'B', 'B', 20) + label(186, 190, 'C', 'C', 20) +
      label(F[0], 72, 'F', 'F', 20) + label(378, 190, 'E', 'E', 20) + label(214, 190, 'D', 'D', 20) +
      label(46, 124, '5', '5', 20, GOLD) + label(104, 190, '7', '7', 20, GOLD) + label(144, 124, '6', '6', 20, GOLD) +
      label(354, 124, '5', '5', 20, GOLD) + label(296, 190, '7', '7', 20, GOLD) + label(256, 124, '6', '6', 20, GOLD);
  })());
  var figMap = S.card(label(200, 33, 'Tam giác bằng nhau', 'Congruent triangles', 22) +
    '<path d="M200,65V91M75,91H325M75,91V108M200,91V108M325,91V108" fill="none" stroke="#94a3b8" stroke-width="3"/>' +
    draw(EXACT, [72, 149], 17, 0, null, EVIDENCE.sss) +
    draw(EXACT, [196, 149], 17, 0, null, EVIDENCE.sas) +
    draw(EXACT, [320, 149], 17, 0, null, EVIDENCE.asa) +
    label(73, 202, 'c.c.c', 'SSS') + label(197, 202, 'c.g.c', 'SAS') + label(321, 202, 'g.c.g', 'ASA') +
    label(200, 269, '∠A + ∠B + ∠C = 180°'), 293);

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
    return label(v[0] + bx / n * dist, v[1] + by / n * dist + 6, text, text, 18, color || INK);
  }
  function angleTri(angles, texts, center, scale) {
    var points = fromAngles(angles[0], angles[1], angles[2]), p = m.place(points, center, scale, 0);
    return draw(points, center, scale, 0, 'ABC', [[], [0, 1, 2]]) +
      texts.map(function (t, j) { return t ? angleText(p, j, t, j ? 44 : 50, COLORS[j]) : ''; }).join('');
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
      label(tB.x, tB.y + 6, '100°', '', 18, GOLD) + label(tC.x, tC.y + 6, '100°', '', 18, PURPLE) +
      label(B[0] - 4, B[1] + 28, 'B') + label(C[0] + 4, C[1] + 28, 'C') + label(200, 70, '?', '', 30, '#dc2626');
  })());
  /* Measured 50°, 60°, 80°: put side by side the three wedges run 10° past the straight line. */
  var figOverSum = S.card((function () {
    var start = 0, vals = [50, 60, 80];
    return line([48, 140], [352, 140], INK, 3) + vals.map(function (value, i) {
      var out = wedge(200, 140, 81, start, value, COLORS[i]);
      var pos = S.onCircle(200, 140, 56, 90 - start - value / 2);
      start += value;
      return out + label(pos.x, pos.y + 6, value + '°', '', 18, COLORS[i]);
    }).join('') + label(200, 196, '50° + 60° + 80° = 190°', '', 20, '#dc2626');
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
    id: 'm7-congruent-triangles', version: 6, minutes: 35,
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
          { type: 'check', question: ask('c-included', 'explain', 'Góc nào xen giữa hai cạnh AB và AC?', 'Which angle lies between sides AB and AC?', [
            option('Góc A', 'Angle A', 'Hai cạnh cùng gặp nhau ở A.', 'The two sides meet at A.', true),
            option('Góc B', 'Angle B', 'Cạnh AC không đi qua B.', 'Side AC does not pass through B.'),
            option('Góc C', 'Angle C', 'Cạnh AB không đi qua C.', 'Side AB does not pass through C.')
          ], 'Tìm đỉnh chung của hai cạnh để biết góc xen giữa.', 'Find where the two sides meet to identify the included angle.') },
          { type: 'check', question: ask('m7-ct-chk-err-order', 'find-error', 'Hai tam giác ΔABC và ΔDEF có AB = FE = 5 cm, BC = ED = 7 cm, CA = DF = 6 cm. Hùng viết ΔABC = ΔDEF. Hùng sai ở đâu?', 'Triangles ABC and DEF have AB = FE = 5 cm, BC = ED = 7 cm, and CA = DF = 6 cm. Hung writes ΔABC = ΔDEF. What is his mistake?', [
            option('Viết sai thứ tự đỉnh: phải viết ΔABC = ΔFED', 'Wrong vertex order: it must be ΔABC = ΔFED', 'Đúng. Cạnh AB = FE và CA = DF nên đỉnh A ứng với F, B ứng với E, C ứng với D ⇒ viết đúng là ΔABC = ΔFED.', 'Right. Since AB = FE and CA = DF, A matches F, B matches E, and C matches D, giving ΔABC = ΔFED.', true),
            option('Chưa biết góc nào bằng nhau nên chưa kết luận được', 'No equal angles are given so they cannot be congruent', 'Có đủ ba cặp cạnh bằng nhau là đủ kết luận theo trường hợp c.c.c; lỗi của Hùng chỉ là xếp sai thứ tự đỉnh.', 'Three matching pairs of sides already prove congruence by SSS; Hung\'s mistake is only the vertex order.'),
            option('Hùng viết đúng vì hai tam giác có đủ ba cạnh bằng nhau', 'Hung is right because all three pairs of sides match', 'Nếu viết ΔABC = ΔDEF thì suy ra AB = DE, nhưng thực tế AB = 5 cm còn DE = 7 cm (khác nhau).', 'Writing ΔABC = ΔDEF implies AB = DE, whereas AB = 5 cm and DE = 7 cm do not match.')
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
        ask('p-angle', 'compute', 'Tam giác có hai góc 42° và 73°. Góc còn lại bằng bao nhiêu?', 'Two angles in a triangle are 42° and 73°. What is the third angle?', [
          option('65°', '65°', 'Lấy 180° trừ tổng 115°.', 'Subtract the sum, 115°, from 180°.', true),
          option('115°', '115°', 'Đây là tổng hai góc đã cho.', 'That is the sum of the two given angles.'),
          option('25°', '25°', '180° là tổng ba góc. Chỉ tam giác vuông mới có hai góc nhọn cộng thành 90°.', 'The three angles total 180°. Only the acute angles of a right triangle total 90°.')
        ], '42° + 73° = 115°, nên góc còn lại bằng 180° − 115° = 65°.', '42° + 73° = 115°, so the third angle is 180° − 115° = 65°.'),
        ask('p-scale', 'find-error', 'Mai nói hai tam giác có ba góc bằng nhau thì bằng nhau. Vì sao như vậy chưa đủ?', 'Mai says triangles with three matching angles are congruent. Why is that not enough?', [
          option('Các cạnh có thể khác độ dài.', 'Their sides can have different lengths.', 'Phóng to giữ góc nhưng làm dài cạnh.', 'Enlargement keeps angles but makes sides longer.', true),
          option('Các góc có thể có tổng khác nhau.', 'Their angle sums can differ.', 'Tổng trong mỗi tam giác đều bằng 180°.', 'Both angle sums are 180°.'),
          option('Các đỉnh có thể đặt tên khác nhau.', 'Their vertices can have different names.', 'Đổi tên đỉnh không làm đổi hình.', 'Renaming vertices does not change a shape.')
        ], 'Muốn chồng khít, các cạnh tương ứng cũng phải có cùng độ dài.', 'To fit exactly, corresponding sides must have the same lengths too.', pic(figGrow, 'Hai tam giác có cùng các góc. Tam giác bên phải có các cạnh dài hơn.', 'Same angles, with longer sides on the right.')),
        ask('p-ssa', 'what-if', 'Biết AB = DE và BC = EF. Nếu thay dữ kiện góc B = góc E bằng góc A = góc D thì c.g.c còn áp dụng được không?', 'AB = DE and BC = EF. If angle A equals angle D instead of angle B equalling angle E, does SAS still apply?', [
          option('Không, A không nằm giữa hai cạnh đã cho.', 'No. A is not where the given sides meet.', 'AB và BC gặp nhau ở B.', 'AB and BC meet at B.', true),
          option('Có, vì vẫn có hai cạnh và một góc.', 'Yes, because we still have two sides and an angle.', 'Điều kiện c.g.c đòi hỏi đúng góc xen giữa.', 'SAS requires the included angle.'),
          option('Có, vì biết một góc là biết cả ba góc.', 'Yes, because one angle determines all three.', 'Một góc chỉ cho biết tổng hai góc còn lại.', 'One angle only fixes the sum of the other two.')
        ], 'Góc ở đỉnh chung của AB và BC là góc B. Đổi sang góc A làm mất điều kiện góc xen giữa.', 'The included angle of AB and BC is at B. Moving the angle to A loses the included-angle condition.'),
        ask('p-order', 'explain', 'Biết ΔABC = ΔMNP. Cạnh AC tương ứng với cạnh nào?', 'Given ΔABC = ΔMNP, which side corresponds to AC?', [
          option('MP', 'MP', 'A và C đứng ở vị trí thứ nhất và thứ ba, ứng với M và P.', 'A and C are first and third, matching M and P.', true),
          option('MN', 'MN', 'MN nối hai đỉnh thứ nhất và thứ hai, ứng với AB.', 'MN joins first and second, matching AB.'),
          option('NP', 'NP', 'NP nối hai đỉnh thứ hai và thứ ba, ứng với BC.', 'NP joins second and third, matching BC.')
        ], 'Đọc tên hai tam giác theo đúng thứ tự tương ứng của các đỉnh.', 'Match vertices by their order in the congruence statement.'),
        ask('p-asa', 'explain', 'AB = DE, góc A = góc D và góc B = góc E. Dùng trường hợp nào?', 'AB = DE, angle A equals D and angle B equals E. Which test applies?', [
          option('Góc – cạnh – góc', 'Angle–side–angle', 'Cạnh AB nối hai đỉnh có góc đã biết. Cạnh DE cũng vậy.', 'AB joins the two known angles, and so does DE.', true),
          option('Cạnh – góc – cạnh', 'Side–angle–side', 'Đề chỉ nêu một cặp cạnh bằng nhau.', 'Only one pair of equal sides is given.'),
          option('Cạnh – cạnh – cạnh', 'Side–side–side', 'Chưa có ba cặp cạnh bằng nhau trong dữ kiện.', 'The givens do not include three equal side pairs.')
        ], 'AB nằm giữa hai góc A và B, DE nằm giữa hai góc D và E. Đây là g.c.g.', 'AB lies between A and B, and DE lies between D and E. This is ASA.'),
        ask('p-equal-base', 'compute', 'Tam giác ABC có ∠A = 40° và ∠B = ∠C. Mỗi góc B, C bằng bao nhiêu?', 'Triangle ABC has ∠A = 40° and ∠B = ∠C. How big is each of the angles B and C?', [
          option('70°', '70°', 'Hai góc B, C chia đều 180° − 40° = 140°.', 'Angles B and C share 180° − 40° = 140° equally.', true),
          option('140°', '140°', '140° là tổng của cả hai góc B và C. Con còn phải chia đôi.', '140° is angles B and C together. You still need to halve it.'),
          option('40°', '40°', 'Đề cho ∠B = ∠C, không cho chúng bằng ∠A.', 'We know ∠B = ∠C, not that they equal ∠A.'),
          option('50°', '50°', '90° − 40° chỉ dùng cho tam giác vuông. Ở đây tổng ba góc là 180°.', '90° − 40° belongs to right triangles. Here the three angles total 180°.')
        ], '∠B + ∠C = 180° − 40° = 140°, nên ∠B = ∠C = 140° : 2 = 70°.', '∠B + ∠C = 180° − 40° = 140°, so ∠B = ∠C = 140° : 2 = 70°.',
          pic(figEqualBase, 'Tam giác ABC, góc A ghi 40°, hai góc B và C ghi dấu hỏi.', 'Triangle ABC with angle A marked 40° and question marks at B and C.')),
        ask('p-two-obtuse', 'what-if', 'Nếu cả ∠B và ∠C của một tam giác đều là góc tù, ví dụ 100°, thì sao?', 'What if angles B and C of a triangle were both obtuse, say 100° each?', [
          option('Không có tam giác nào như vậy.', 'No such triangle exists.', '100° + 100° = 200°, đã vượt 180° trước khi tính tới ∠A.', '100° + 100° = 200°, already over 180° before counting ∠A.', true),
          option('Có, khi đó ∠A rất nhỏ.', 'There is one, with a tiny ∠A.', '∠A sẽ phải bằng 180° − 200°, một số âm. Không góc nào như vậy.', '∠A would be 180° − 200°, a negative number. No angle is like that.'),
          option('Có, nếu cạnh BC đủ dài.', 'There is one if BC is long enough.', 'Kéo dài BC thì hai tia vẫn toả ra xa nhau. Độ dài cạnh không làm đổi số đo góc.', 'A longer BC leaves the two arms spreading apart. Side lengths do not change angle sizes.')
        ], 'Tổng ba góc bằng 180°, nên một tam giác có nhiều nhất một góc tù.', 'The three angles total 180°, so a triangle has at most one obtuse angle.',
          pic(figTwoObtuse, 'Đoạn BC với hai góc 100° ở hai đầu. Hai tia toả ra xa nhau, không gặp nhau.', 'Segment BC with 100° angles at both ends. The two arms spread apart and never meet.')),
        ask('p-sum-error', 'find-error', 'Huy đo ba góc của một tam giác được 50°, 60° và 80°. Kết quả này có đúng không?', 'Huy measures the three angles of a triangle as 50°, 60° and 80°. Can that be right?', [
          option('Sai, vì tổng là 190°.', 'No, they add to 190°.', 'Đúng vậy. Tổng phải là 180°, nên Huy đã đo sai ít nhất một góc.', 'Right. The total must be 180°, so at least one angle was measured wrongly.', true),
          option('Đúng, vì cả ba góc đều nhọn.', 'Yes, all three angles are acute.', 'Ba góc nhọn vẫn chưa đủ. Ghép lại chúng vượt góc bẹt 10°.', 'Being acute is not enough. Put together they pass the straight angle by 10°.'),
          option('Đúng, vì tổng nhỏ hơn 360°.', 'Yes, the total is under 360°.', '360° là tổng bốn góc của tứ giác. Ba góc của tam giác luôn cộng lại đúng 180°.', '360° is the total for a quadrilateral. A triangle’s three angles always total exactly 180°.')
        ], '50° + 60° + 80° = 190° ≠ 180°. Ba góc của một tam giác luôn ghép thành đúng một góc bẹt.', '50° + 60° + 80° = 190° ≠ 180°. The three angles of a triangle always make exactly one straight angle.',
          pic(figOverSum, 'Ba góc 50°, 60°, 80° ghép sát nhau trên một đường thẳng, vượt quá góc bẹt.', 'Angles of 50°, 60° and 80° placed side by side on a line go past the straight angle.'))
      ] },
      apply: {
        intro: q('Con có thể kiểm mẫu cờ hay khung tam giác bằng số đo, kể cả khi chưa đặt được hai vật chồng lên nhau.', 'Use measurements to compare flags or triangular frames, even if you cannot place one on top of the other.'),
        questions: [
          Object.assign(ask('a-frames', 'real-world', 'Hai khung tam giác đều có các thanh dài 6 cm, 8 cm, 10 cm. Cách nào đủ để kết luận chúng chồng khít?', 'Two triangle frames both have sides 6 cm, 8 cm and 10 cm. Which evidence is enough to show they fit exactly?', [
            option('So ba cặp thanh cùng độ dài.', 'Match all three side lengths.', 'Ba cặp cạnh bằng nhau cho trường hợp c.c.c.', 'Three equal side pairs give SSS.', true),
            option('So chu vi của hai khung.', 'Compare their perimeters.', 'Cùng chu vi có thể chia thành ba cạnh với độ dài khác.', 'The same total can be split into different side lengths.'),
            option('So hướng đặt của hai khung.', 'Compare which way the frames point.', 'Xoay khung không làm các thanh dài ra hay ngắn đi.', 'Turning a frame does not change its side lengths.')
          ], 'Ba độ dài 6 cm, 8 cm, 10 cm đã cố định hình dạng và kích thước khung tam giác.', 'The three lengths, 6 cm, 8 cm and 10 cm, fix the triangle’s size and shape.'), { kind: 'connect', figure: { svg: "<svg viewBox=\"0 0 400 449\" role=\"img\" aria-label=\"Sơ đồ nối ba cạnh tam giác với trường hợp bằng nhau c.c.c\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"217\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Hai khung 6 – 8 – 10 cm</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Two 6–8–10 cm frames</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">Ba cặp cạnh bằng nhau</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">Three pairs of equal sides</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">Độ dài ba cạnh cố định hình</text><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"190\" font-size=\"22\">dạng</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"213\" font-size=\"18\">Three side lengths lock the shape</text></g><path d=\"M200,237 L200,265 M193,256 L200,265 L207,256\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"271\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"305\" font-size=\"22\">Trường hợp c.c.c (SSS)</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"328\" font-size=\"18\">SSS congruence</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"362\" font-size=\"24\">△ABC = △A′B′C′</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"394\" font-size=\"22\">Không cần đo thêm góc</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"417\" font-size=\"18\">No angle check needed</text></g></svg>", alt: {"vi":"Hai khung tam giác có ba cặp cạnh bằng nhau (6, 8, 10 cm) thì bằng nhau theo trường hợp c.c.c.","en":"Two triangular frames with matching sides (6, 8, 10 cm) are congruent by SSS."} } }),
          ask('a-hinge', 'real-world', 'Mỗi khung cờ có hai thanh 4 cm, 7 cm. Thợ giữ góc giữa hai thanh là 60°. Khi nối hai đầu tự do ở mỗi khung, hai tam giác có bằng nhau không?', 'Each flag frame starts with 4 cm and 7 cm sticks. A maker fixes the angle between them at 60°. After joining the free ends, are the triangles congruent?', [
            option('Có, theo c.g.c.', 'Yes, by SAS.', 'Hai cạnh và góc xen giữa tương ứng bằng nhau.', 'Both sides and their included angle match.', true),
            option('Có, theo g.c.g.', 'Yes, by ASA.', 'Ta chưa dùng hai góc kề một cạnh.', 'We have not used two angles at the ends of a side.'),
            option('Chưa đủ, phải đo cạnh thứ ba.', 'Not enough. We need the third side.', 'Khi đã cố định góc xen giữa thì khoảng cách hai đầu tự do không đổi.', 'Fixing the included angle fixes the distance between the free ends.')
          ], 'Hai thanh dài bằng nhau theo từng cặp và tạo cùng góc 60°, nên hai tam giác bằng nhau theo c.g.c.', 'The two pairs of sticks and the 60° included angle match, so the triangles are congruent by SAS.'),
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
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"36,174 106,48 184,174\" fill=\"#eff6ff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"65.8\" y1=\"108.1\" x2=\"76.2\" y2=\"113.9\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"148.8\" y1=\"105.7\" x2=\"138.6\" y2=\"112\" stroke=\"#059669\" stroke-width=\"2\"/><line x1=\"151.4\" y1=\"110\" x2=\"141.2\" y2=\"116.3\" stroke=\"#059669\" stroke-width=\"2\"/><path d=\"M36,174 L60,174 A24,24 0 0 0 47.6,153 Z\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"24\" y=\"192\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">A</text><text x=\"106\" y=\"38\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">B</text><text x=\"192\" y=\"192\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">C</text><polygon points=\"220,174 290,48 368,174\" fill=\"#fff7ed\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"249.8\" y1=\"108.1\" x2=\"260.2\" y2=\"113.9\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"332.8\" y1=\"105.7\" x2=\"322.6\" y2=\"112\" stroke=\"#059669\" stroke-width=\"2\"/><line x1=\"335.4\" y1=\"110\" x2=\"325.2\" y2=\"116.3\" stroke=\"#059669\" stroke-width=\"2\"/><path d=\"M220,174 L244,174 A24,24 0 0 0 231.6,153 Z\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"208\" y=\"192\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">D</text><text x=\"290\" y=\"38\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">E</text><text x=\"376\" y=\"192\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">F</text></svg>",
   "alt": {
    "vi": "Hai tam giác ABC và DEF có hai cạnh bằng nhau và góc không xen giữa.",
    "en": "Triangles ABC and DEF with AB equal DE, BC equal EF, and non-included angles A and D marked."
   }
  }
 },
 "cards": {
  "correspond": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"30\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">Đúng thứ tự đỉnh</text><text class=\"en\" x=\"200\" y=\"48\" text-anchor=\"middle\" font-size=\"14\" fill=\"#2563eb\">Match vertex order</text></g><text x=\"94\" y=\"122\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">Δ</text><text x=\"118\" y=\"122\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#dc2626\">A</text><text x=\"142\" y=\"122\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#2563eb\">B</text><text x=\"166\" y=\"122\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">C</text><text x=\"200\" y=\"122\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">=</text><text x=\"234\" y=\"122\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">Δ</text><text x=\"260\" y=\"122\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#dc2626\">M</text><text x=\"286\" y=\"122\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#2563eb\">N</text><text x=\"310\" y=\"122\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">P</text><path d=\"M118,92 Q189,58 260,92\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><path d=\"M142,132 Q214,164 286,132\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><path d=\"M166,132 Q238,196 310,132\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2.5\"/></svg>",
   "alt": {
    "vi": "Ký hiệu ΔABC = ΔMNP với ba cung màu nối đúng thứ tự đỉnh tương ứng.",
    "en": "Notation ΔABC = ΔMNP with three colored arcs matching corresponding vertices."
   }
  },
  "sas": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f0fdf4\"/><polygon points=\"34,174 110,56 178,174\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"67\" y1=\"111.8\" x2=\"77\" y2=\"118.2\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"103.5\" y1=\"168\" x2=\"103.5\" y2=\"180\" stroke=\"#059669\" stroke-width=\"2\"/><line x1=\"108.5\" y1=\"168\" x2=\"108.5\" y2=\"180\" stroke=\"#059669\" stroke-width=\"2\"/><path d=\"M34,174 L60,174 A26,26 0 0 0 48.2,152.2 Z\" fill=\"#fecaca\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><polygon points=\"222,174 298,56 366,174\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"255\" y1=\"111.8\" x2=\"265\" y2=\"118.2\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"291.5\" y1=\"168\" x2=\"291.5\" y2=\"180\" stroke=\"#059669\" stroke-width=\"2\"/><line x1=\"296.5\" y1=\"168\" x2=\"296.5\" y2=\"180\" stroke=\"#059669\" stroke-width=\"2\"/><path d=\"M222,174 L248,174 A26,26 0 0 0 236.2,152.2 Z\" fill=\"#fecaca\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"30\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">c.g.c · Góc xen giữa</text><text class=\"en\" x=\"200\" y=\"49\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">SAS · Included angle</text></g></svg>",
   "alt": {
    "vi": "Hai tam giác bằng nhau tô sáng góc xen giữa hai cạnh đã đánh dấu theo trường hợp c.g.c.",
    "en": "Two congruent triangles highlighting the included angle between two marked sides for SAS."
   }
  },
  "asa": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><polygon points=\"34,174 110,56 178,174\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"34\" y1=\"174\" x2=\"178\" y2=\"174\" stroke=\"#dc2626\" stroke-width=\"4\"/><path d=\"M34,174 L58,174 A24,24 0 0 0 47.1,153.9 Z\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M178,174 L166,153.2 A24,24 0 0 0 154,174 Z\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><polygon points=\"222,174 298,56 366,174\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"222\" y1=\"174\" x2=\"366\" y2=\"174\" stroke=\"#dc2626\" stroke-width=\"4\"/><path d=\"M222,174 L246,174 A24,24 0 0 0 235.1,153.9 Z\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M366,174 L354,153.2 A24,24 0 0 0 342,174 Z\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"30\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">g.c.g · Hai góc kề</text><text class=\"en\" x=\"200\" y=\"49\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">ASA · Adjacent angles</text></g></svg>",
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
       "en": "Three sides 5, 6, 7 cm"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"36,110 92,26 168,110\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"3\"/><text x=\"46\" y=\"66\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1e293b\">5</text><text x=\"146\" y=\"66\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1e293b\">6</text><text x=\"102\" y=\"130\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1e293b\">7 cm</text></svg>",
      "alt": {
       "vi": "Khung tam giác ghi ba cạnh 5, 6 và 7 cm.",
       "en": "Triangle frame labeled with three sides 5, 6, and 7 cm."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Biết đủ ba cạnh tương ứng bằng nhau là đủ theo trường hợp c.c.c.",
       "en": "Knowing all three matching sides gives congruence by SSS."
      }
     },
     {
      "text": {
       "vi": "Hai cạnh, góc xen giữa 60°",
       "en": "Sides 4, 7 cm and included 60°"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polyline points=\"86,32 40,108 166,108\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"3.5\"/><path d=\"M40,108 L64,108 A24,24 0 0 0 52,87.2 Z\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"42\" y=\"66\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1e293b\">4</text><text x=\"112\" y=\"128\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1e293b\">7 cm</text><text x=\"84\" y=\"96\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">60°</text></svg>",
      "alt": {
       "vi": "Hai thanh 4 cm và 7 cm kẹp góc 60 độ ở giữa.",
       "en": "Two sides of 4 cm and 7 cm with a 60 degree included angle."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Hai cạnh và góc xen giữa bằng nhau là đủ theo trường hợp c.g.c.",
       "en": "Two sides and the included angle guarantee congruence by SAS."
      }
     },
     {
      "text": {
       "vi": "Cạnh 8 cm, hai góc kề",
       "en": "Side 8 cm and adjacent 40°, 65°"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"32,108 129.8,26 168,108\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"3\"/><path d=\"M32,108 L52,108 A20,20 0 0 0 47.3,95.1 Z\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M168,108 L159.5,89.9 A20,20 0 0 0 148,108 Z\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"100\" y=\"130\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">8 cm</text><text x=\"80\" y=\"100\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#1e293b\">40°</text><text x=\"132\" y=\"100\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#1e293b\">65°</text></svg>",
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
       "vi": "Ba góc 50°, 60°, 70°",
       "en": "Three angles 50°, 60°, 70°"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"16,108 49.2,68.5 72,108\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><polygon points=\"90,108 146.9,40.2 186,108\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"130\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">50° · 60° · 70°</text></svg>",
      "alt": {
       "vi": "Một tam giác nhỏ và một tam giác to cùng ba góc 50, 60, 70 độ.",
       "en": "A small triangle and a large triangle both with angles 50, 60, and 70 degrees."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Chỉ có ba góc bằng nhau thì hai tam giác có thể to nhỏ khác nhau.",
       "en": "Three equal angles alone allow triangles of different sizes."
      }
     },
     {
      "text": {
       "vi": "Hai cạnh, góc không xen giữa",
       "en": "Sides 5, 8 cm, non-included angle"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"32,110 88,30 170,110\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"3\"/><path d=\"M32,110 L54,110 A22,22 0 0 0 44.6,92 Z\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"44\" y=\"68\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1e293b\">5</text><text x=\"142\" y=\"68\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1e293b\">8</text></svg>",
      "alt": {
       "vi": "Tam giác có cạnh 5, 8 cm và góc đánh dấu không nằm xen giữa.",
       "en": "Triangle with sides 5 and 8 cm and a marked angle not between them."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Trường hợp c.g.c bắt buộc góc phải nằm xen giữa hai cạnh đó.",
       "en": "SAS requires the angle to lie right between the two given sides."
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
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"18,108 54,34 92,108\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"30.6\" y1=\"68.4\" x2=\"41.4\" y2=\"73.6\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M36,108 A18,18 0 0 0 25.9,91.8\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2\"/><polygon points=\"108,108 144,34 182,108\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"120.6\" y1=\"68.4\" x2=\"131.4\" y2=\"73.6\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M126,108 A18,18 0 0 0 115.9,91.8\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2\"/></svg>",
      "alt": {
       "vi": "Hai tam giác có vạch đánh dấu cạnh và cung góc bằng nhau.",
       "en": "Two triangles with matching tick marks on sides and arcs on angles."
      }
     },
     {
      "text": {
       "vi": "Nêu 3 yếu tố bằng nhau",
       "en": "List three matching equal parts"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"20\" width=\"152\" height=\"100\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"100\" y=\"50\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">• AB = DE</text><text x=\"100\" y=\"76\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">• ∠B = ∠E</text><text x=\"100\" y=\"102\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">• BC = EF</text></svg>",
      "alt": {
       "vi": "Danh sách ba dòng dấu gạch đầu dòng nêu ba yếu tố bằng nhau.",
       "en": "List of three bullet lines showing three equal elements."
      }
     },
     {
      "text": {
       "vi": "Kết luận bằng nhau đúng đỉnh",
       "en": "Conclude congruence in vertex order"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"22\" width=\"172\" height=\"96\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"54\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">ΔABC = ΔDEF</text><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"80\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">(c.g.c)</text><text class=\"en\" x=\"100\" y=\"99\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e293b\">(SAS)</text></g></svg>",
      "alt": {
       "vi": "Khung nổi bật ghi ΔABC = ΔDEF theo c.g.c.",
       "en": "Highlighted box reading ΔABC = ΔDEF by SAS."
      }
     },
     {
      "text": {
       "vi": "Suy ra hai cạnh tương ứng",
       "en": "Deduce matching sides are equal"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"30\" y1=\"70\" x2=\"68\" y2=\"70\" stroke=\"#64748b\" stroke-width=\"3\"/><polygon points=\"76,70 68,73.6 68,66.4\" fill=\"#475569\"/><rect x=\"84\" y=\"44\" width=\"96\" height=\"52\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"132\" y=\"77\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">AC = DF</text></svg>",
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
   "vi": "Minh có hai mảnh bìa tam giác đều có ba góc là 60°, 60°, 60°. Minh nói chắc chắn hai mảnh bìa đó bằng nhau. Minh đúng hay sai? Vì sao?",
   "en": "Minh has two triangle cutouts, both with angles 60°, 60°, 60°. Minh says they must be congruent. Is Minh right? Why?"
  },
  "points": [
   {
    "vi": "Ba góc bằng nhau chỉ cho biết hình dạng giống nhau, không cố định độ dài cạnh",
    "en": "Equal angles fix only the shape, not the side lengths"
   },
   {
    "vi": "Hai tam giác có thể cùng góc 60° nhưng cạnh 3 cm và 6 cm nên không bằng nhau",
    "en": "Both can have 60° angles with sides 3 cm and 6 cm, so they are not congruent"
   },
   {
    "vi": "Minh sai vì thiếu ít nhất một cặp cạnh tương ứng bằng nhau",
    "en": "Minh is wrong because at least one pair of equal sides is missing"
   }
  ],
  "model": {
   "vi": "Minh sai. Biết ba góc 60° chỉ giúp hai tam giác có hình dạng giống nhau, không cho biết kích thước. Một mảnh có thể cạnh 3 cm, mảnh kia cạnh 6 cm nên chúng không bằng nhau.",
   "en": "Minh is wrong. Knowing all angles are 60° fixes only the shape, not the size. One cutout can have 3 cm sides and the other 6 cm sides, so they are not congruent."
  },
  "explain": {
   "vi": "Mọi trường hợp bằng nhau của tam giác (c.c.c, c.g.c, g.c.g) đều phải có ít nhất một cặp cạnh bằng nhau.",
   "en": "Every triangle congruence rule (SSS, SAS, ASA) requires at least one pair of equal sides."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f0f9ff\"/><polygon points=\"36,174 102,60 168,174\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"102\" y=\"102\" text-anchor=\"middle\" font-size=\"18\" fill=\"#2563eb\">60°</text><text x=\"70\" y=\"162\" text-anchor=\"middle\" font-size=\"18\" fill=\"#2563eb\">60°</text><text x=\"134\" y=\"162\" text-anchor=\"middle\" font-size=\"18\" fill=\"#2563eb\">60°</text><text x=\"200\" y=\"132\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#dc2626\">= ?</text><polygon points=\"232,174 298,60 364,174\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"298\" y=\"102\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">60°</text><text x=\"266\" y=\"162\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">60°</text><text x=\"330\" y=\"162\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">60°</text></svg>",
   "alt": {
    "vi": "Hai tam giác đều vẽ cùng cỡ đều ghi ba góc 60 độ, ở giữa có dấu hỏi bằng nhau.",
    "en": "Two equal-sized equilateral triangles both labeled with 60 degree angles and a congruence question mark."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
