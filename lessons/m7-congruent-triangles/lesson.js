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
  var figMap = S.card(label(200, 33, 'Tam giác bằng nhau', 'Congruent triangles', 22) +
    '<path d="M200,65V91M75,91H325M75,91V108M200,91V108M325,91V108" fill="none" stroke="#94a3b8" stroke-width="3"/>' +
    draw(EXACT, [72, 149], 17, 0, null, EVIDENCE.sss) +
    draw(EXACT, [196, 149], 17, 0, null, EVIDENCE.sas) +
    draw(EXACT, [320, 149], 17, 0, null, EVIDENCE.asa) +
    label(73, 202, 'c.c.c', 'SSS') + label(197, 202, 'c.g.c', 'SAS') + label(321, 202, 'g.c.g', 'ASA') +
    label(200, 269, '∠A + ∠B + ∠C = 180°'), 293);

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
    id: 'm7-congruent-triangles', version: 3, minutes: 35,
    summary: q('Xoay hai miếng bìa hình tam giác. Khi nào chúng chồng khít lên nhau? Vì sao chỉ cần kiểm tra ba yếu tố?', 'Turn two triangle cutouts. When do they fit exactly? Why can three facts be enough to tell?'),
    terms: [
      q('góc trong', 'interior angle'), q('hai tam giác bằng nhau', 'congruent triangles'),
      q('cạnh tương ứng', 'corresponding side'), q('góc xen giữa', 'included angle'), q('góc kề với cạnh', 'angle at an end of a side'),
      q('cạnh – cạnh – cạnh (c.c.c)', 'side–side–side (SSS)'), q('cạnh – góc – cạnh (c.g.c)', 'side–angle–side (SAS)'),
      q('góc – cạnh – góc (g.c.g)', 'angle–side–angle (ASA)')
    ],
    videos: [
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
          { type: 'figure', svg: figCounter,
            alt: q('Hai tam giác có AB bằng DE, BC bằng EF, góc A bằng góc D, nhưng AC và DF khác nhau.', 'Two triangles have AB equal to DE, BC equal to EF and angle A equal to angle D, but AC differs from DF.'),
            caption: q('Cùng hai cạnh AB, BC và góc A. Vì góc xen giữa là góc B nên cặp này không đủ điều kiện c.g.c.', 'The triangles match AB, BC and angle A. The included angle is at B, so these facts do not meet SAS.') },
          { type: 'callout', kind: 'myth', text: q('**Hai cạnh và góc nào cũng đủ.** Với c.g.c, góc cho trước phải nằm giữa hai cạnh đã biết. Hình trên cho thấy hai vị trí của đỉnh thứ ba.', '**Two sides and any angle are enough.** For SAS the given angle must lie between the given sides. The diagram shows two possible positions for the third corner.') },
          { type: 'check', question: ask('c-included', 'explain', 'Góc nào xen giữa hai cạnh AB và AC?', 'Which angle lies between sides AB and AC?', [
            option('Góc A', 'Angle A', 'Hai cạnh cùng gặp nhau ở A.', 'The two sides meet at A.', true),
            option('Góc B', 'Angle B', 'Cạnh AC không đi qua B.', 'Side AC does not pass through B.'),
            option('Góc C', 'Angle C', 'Cạnh AB không đi qua C.', 'Side AB does not pass through C.')
          ], 'Tìm đỉnh chung của hai cạnh để biết góc xen giữa.', 'Find where the two sides meet to identify the included angle.') }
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
        ], 'AB nằm giữa hai góc A và B, DE nằm giữa hai góc D và E. Đây là g.c.g.', 'AB lies between A and B, and DE lies between D and E. This is ASA.')
      ] },
      apply: {
        intro: q('Con có thể kiểm mẫu cờ hay khung tam giác bằng số đo, kể cả khi chưa đặt được hai vật chồng lên nhau.', 'Use measurements to compare flags or triangular frames, even if you cannot place one on top of the other.'),
        questions: [
          ask('a-frames', 'real-world', 'Hai khung tam giác đều có các thanh dài 6 cm, 8 cm, 10 cm. Cách nào đủ để kết luận chúng chồng khít?', 'Two triangle frames both have sides 6 cm, 8 cm and 10 cm. Which evidence is enough to show they fit exactly?', [
            option('So ba cặp thanh cùng độ dài.', 'Match all three side lengths.', 'Ba cặp cạnh bằng nhau cho trường hợp c.c.c.', 'Three equal side pairs give SSS.', true),
            option('So chu vi của hai khung.', 'Compare their perimeters.', 'Cùng chu vi có thể chia thành ba cạnh với độ dài khác.', 'The same total can be split into different side lengths.'),
            option('So hướng đặt của hai khung.', 'Compare which way the frames point.', 'Xoay khung không làm các thanh dài ra hay ngắn đi.', 'Turning a frame does not change its side lengths.')
          ], 'Ba độ dài 6 cm, 8 cm, 10 cm đã cố định hình dạng và kích thước khung tam giác.', 'The three lengths, 6 cm, 8 cm and 10 cm, fix the triangle’s size and shape.'),
          ask('a-hinge', 'real-world', 'Mỗi khung cờ có hai thanh 4 cm, 7 cm. Thợ giữ góc giữa hai thanh là 60°. Khi nối hai đầu tự do ở mỗi khung, hai tam giác có bằng nhau không?', 'Each flag frame starts with 4 cm and 7 cm sticks. A maker fixes the angle between them at 60°. After joining the free ends, are the triangles congruent?', [
            option('Có, theo c.g.c.', 'Yes, by SAS.', 'Hai cạnh và góc xen giữa tương ứng bằng nhau.', 'Both sides and their included angle match.', true),
            option('Có, theo g.c.g.', 'Yes, by ASA.', 'Ta chưa dùng hai góc kề một cạnh.', 'We have not used two angles at the ends of a side.'),
            option('Chưa đủ, phải đo cạnh thứ ba.', 'Not enough. We need the third side.', 'Khi đã cố định góc xen giữa thì khoảng cách hai đầu tự do không đổi.', 'Fixing the included angle fixes the distance between the free ends.')
          ], 'Hai thanh dài bằng nhau theo từng cặp và tạo cùng góc 60°, nên hai tam giác bằng nhau theo c.g.c.', 'The two pairs of sticks and the 60° included angle match, so the triangles are congruent by SAS.')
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
