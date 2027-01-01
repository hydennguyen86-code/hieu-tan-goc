/* Lesson: p8-boat-wheel — Bánh xe nâng tàu lên 24 m: sao chỉ tốn điện bằng tám ấm nước? /
 * A wheel lifts boats 24 m: why does it need so little electricity?:
 * Ở Falkirk, nước Scotland, hai con kênh nằm chênh nhau 24 m. Một bánh xe khổng lồ có hai bồn
 * nước ở hai đầu quay nửa vòng để đưa tàu từ kênh dưới lên kênh trên, trong khi bồn bên kia đi
 * xuống. Khi tàu chạy vô bồn và nổi, nó chiếm chỗ phần nước có trọng lượng bằng đúng trọng lượng
 * chiếc tàu (theo lực đẩy Archimedes). Phần nước đó chảy ra kênh tới khi mặt nước về đúng vạch
 * cũ, nên hai bồn luôn nặng bằng nhau miễn mặt nước giữ cùng vạch. Hai bồn cách trục quay như
 * nhau và nặng bằng nhau như cái bập bênh thăng bằng, nên máy chỉ cần thắng ma sát.
 *
 * Kĩ năng đo:
 * - p8-vb-why: p8vb-c1 p8vb-p1 p8vb-p2 p8vb-p3 p8vb-a1
 * - p8-vb-act: p8vb-c2 p8vb-p4 p8vb-p5 p8vb-p6 p8vb-a2 p8vb-a3
 *
 * Nguồn tham khảo (ngày đọc 2026-12-31; các mục [trích] chỉ đọc đoạn trích đã kiểm chứng; bỏ
 * tiền tố giao thức trên liên kết ngoài YouTube theo quy định công cụ):
 * - Wikipedia, Falkirk Wheel, en.wikipedia.org/wiki/Falkirk_Wheel [trích]: nâng tàu 24 m; hai
 *   bồn luôn chở tổng cộng 500 tấn nước và tàu; nước chảy ra nặng bằng chiếc tàu chạy vô; mặt
 *   nước hai bồn lệch không quá 37 mm; mỗi nửa vòng tốn điện chừng bằng đun sôi tám ấm nước.
 * - Scottish Canals, www.scottishcanals.co.uk/visit/canals/visit-the-forth-clyde-canal/attractions/the-falkirk-wheel
 *   [trích]: bồn này xuống thì bồn kia lên, hai bên giữ thăng bằng; nửa vòng quay chỉ vài phút.
 * - ASME, www.asme.org/topics-resources/content/symbol-of-the-millennium-the-falkirk-wheel [trích]:
 *   bồn nặng như nhau dù có tàu hay không vì tàu chiếm chỗ lượng nước nặng bằng nó.
 * - An toàn: thấy người rớt nước gọi người lớn, ném phao, không nhảy xuống; gọi 114 hoặc 113
 *   (QĐ 1166/QĐ-TTg).
 * - Video kiểm chứng 2027-01-02: Hồ Sơ Sự Thật (https://www.youtube.com/watch?v=xiiHNoO6K2I) và
 *   Works Explained (https://www.youtube.com/watch?v=u51qMQV0Buc).
 *
 * Quy ước số liệu: tàu trống và tàu chở đá ở p8vb-c1, bình tràn 4 vật ở p8vb-c2, hố ngập ở
 * p8vb-p3, bồn 2 500 000 N và tàu 400 000 N ở p8vb-p4, bảng bốn kiểu bánh xe A–D ở p8vb-p6,
 * bồn A đón tàu mùa mưa ở p8vb-a1, mẫu 300 g ở p8vb-a2 và các ca trò 1 đều là giả sử (ghi rõ). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-boat-wheel/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, oval = D.oval,
    boat = D.boat, basin = D.basin, wheelPair = D.wheelPair;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', SLATE = '#64748b',
    SKY = '#e0f2fe', WATER = '#bae6fd', WOOD = '#92400e', WOOD_IN = '#b45309';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m³|cm|mm|m|N\/m³|N|tấn|g|phút|vật|lần|lượt|câu|bồn)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (m³|cm|mm|m|N\/m³|N|tonnes?|tons?|g|minutes?|objects?|times?|runs?|cases?|tanks?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || SURF, w || 5); }

  /* ---------- hook figure: giant wheel with boat in lower/left basin + ? ---------- */
  var figHook = card(
    rect(16, 18, 368, 152, '#f8fafc', '#cbd5e1', 1.8, 10) +
    wheelPair(0, { boats: 1 }, {}) +
    go(32, 138, 32, 48, RED, 4.5) +
    same(200, 44, '24 m', BLUE, 22) +
    same(354, 44, '?', RED, 26) +
    lab(200, 206, 'sao tốn rất ít điện?', 'why so little power?', RED),
    244
  );

  /* ---------- learning chain 1: boat enters -> displaces water -> water flows out -> same weight ---------- */
  var figDisplace = card(
    rect(16, 18, 368, 152, '#f8fafc', '#cbd5e1', 1.8, 10) +
    basin(110, 46, 180, 96, { boats: 1, outFlow: true }) +
    go(200, 56, 200, 98, RED, 4) +
    go(200, 128, 200, 92, SURF, 4) +
    lab(200, 206, 'tàu chiếm chỗ nước', 'boat displaces water', BLUE),
    244
  );

  var figOut = card(
    rect(16, 18, 168, 152, '#f8fafc', '#cbd5e1', 1.8, 10) +
    boat(100, 94, 72, 18) +
    go(100, 114, 100, 150, RED, 4.5) +
    same(200, 98, '=', BLUE, 28) +
    rect(216, 18, 168, 152, '#f8fafc', '#cbd5e1', 1.8, 10) +
    rect(256, 60, 88, 66, WATER, SURF, 2, 6) +
    go(300, 128, 300, 156, RED, 4.5) +
    lab(100, 206, 'tàu nổi', 'floating boat', WOOD) +
    lab(300, 206, 'nước chảy ra', 'water out', BLUE),
    244
  );

  var figEqual = card(
    rect(16, 18, 368, 152, '#f8fafc', '#cbd5e1', 1.8, 10) +
    wheelPair(0, { boats: 1 }, {}) +
    go(86, 138, 86, 164, RED, 4) +
    go(314, 138, 314, 164, RED, 4) +
    lab(200, 206, 'cùng vạch: nặng bằng nhau', 'same mark: equal weight', BLUE),
    244
  );

  /* ---------- learning chain 2: seesaw balance, axle friction only, real numbers ---------- */
  var figSeesaw = card(
    rect(16, 18, 368, 152, '#f8fafc', '#cbd5e1', 1.8, 10) +
    wheelPair(0, { boats: 1 }, {}) +
    path('M170,74 Q200,52 230,74', GREEN, 3.5) +
    go(226, 70, 236, 78, GREEN, 3.5) +
    lab(200, 206, 'thăng bằng, thắng ma sát', 'balanced, beat friction', GREEN),
    244
  );

  /* figRealNum: exact geometry required by prompt (box1 y=62 h=58 text y=86; box2 y=132 h=58 text y=154; card h=208) */
  var figRealNum = card(
    lab(200, 34, 'Số liệu thật', 'Real numbers', BLUE) +
    rect(16, 62, 368, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 86, 'nâng 24 m · tổng 500 tấn', 'lifts 24 m · 500 t total', INK) +
    rect(16, 132, 368, 58, '#f1f5f9', LINE, 2, 10) +
    lab(200, 154, 'lệch tối đa 37 mm · 8 ấm', '37 mm apart at most · 8 kettles', INK),
    208
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 16, 168, 104, '#f8fafc', '#cbd5e1', 1.8, 10) +
    basin(44, 38, 112, 62, { boats: 1, outFlow: true }) +
    rect(216, 16, 168, 104, '#f8fafc', '#cbd5e1', 1.8, 10) +
    path('M240,74 H360', LINE, 5) + dot(300, 74, 8, '#94a3b8', LINE) +
    rect(236, 48, 36, 24, WATER, LINE, 2, 3) + rect(328, 48, 36, 24, WATER, LINE, 2, 3) +
    path('M200,132 V256', '#cbd5e1', 2) +
    lab(100, 162, 'nước ra = tàu', 'water out = boat', BLUE) +
    lab(300, 162, 'cùng vạch', 'same mark', AMBER) +
    lab(100, 222, 'hai bồn cân', 'both tanks equal', LINE) +
    lab(300, 222, 'thắng ma sát', 'beat friction', GREEN),
    264
  );

  /* ---------- question figures (STRICTLY NEUTRAL, ONE '?' at end) ---------- */
  /* figC1: empty boat vs stone-loaded boat at same water mark -> ? */
  var figC1 = card(
    rect(16, 20, 214, 144, '#f8fafc', LINE, 2, 10) +
    basin(26, 62, 86, 62, { boats: 1, depth: 9 }) +
    basin(132, 62, 86, 62, { boats: 1, depth: 18 }) +
    dot(172, 74, 4, SLATE) + dot(180, 74, 4, SLATE) + dot(176, 68, 4, SLATE) +
    same(69, 46, 'A', BLUE, 22) +
    same(175, 46, 'B', BLUE, 22) +
    rect(246, 36, 136, 112, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'hai cân vẫn bằng: vì sao?', 'scales stay equal: why?', BLUE),
    244
  );

  /* figC2: overflow can with spout + catch cup + ? */
  var figC2 = card(
    rect(16, 20, 214, 144, '#f8fafc', LINE, 2, 10) +
    rect(36, 56, 76, 86, WATER, null, 0, 0) +
    path('M36,42 V142 H112 V72 L134,86', LINE, 3) +
    rect(134, 102, 48, 40, SKY, LINE, 2.2, 4) +
    dot(74, 38, 8, WOOD_IN, WOOD) +
    rect(246, 36, 136, 112, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'kiểm nước tràn sao cho chắc?', 'how to test overflow?', BLUE),
    244
  );

  /* figP1 (connect): bowl on scale + floating ball + ? */
  var figP1 = card(
    rect(16, 20, 214, 144, '#ffffff', LINE, 2, 10) +
    rect(52, 68, 138, 56, WATER, LINE, 2.5, 6) +
    dot(121, 66, 14, '#fef3c7', AMBER) +
    rect(66, 128, 110, 22, '#e2e8f0', LINE, 2, 4) +
    rect(246, 36, 136, 112, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'chuyện nào giữ tổng cân?', 'which keeps same weight?', BLUE),
    244
  );

  /* figP2 (find-error): wheel with boat in one tank + ? */
  var figP2 = card(
    rect(16, 20, 214, 144, '#ffffff', LINE, 2, 10) +
    path('M44,96 H202', LINE, 5) + dot(123, 96, 8, '#94a3b8', LINE) +
    basin(30, 56, 66, 44, { boats: 1 }) +
    basin(150, 56, 66, 44, {}) +
    rect(246, 36, 136, 112, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'bạn Vy nói sai chỗ nào?', 'where is Vy wrong?', RED),
    244
  );

  /* figP3 (what-if): lower basin sitting in flooded pit + ? */
  var figP3 = card(
    rect(16, 20, 214, 144, '#f8fafc', LINE, 2, 10) +
    rect(24, 104, 198, 56, WATER, null, 0, 0) +
    path('M24,104 H222', SURF, 2.5) +
    basin(74, 72, 98, 58, { boats: 1 }) +
    rect(246, 36, 136, 112, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'hố dưới bị ngập: ra sao?', 'pit floods: what happens?', RED),
    244
  );

  /* figP4 (numeric): 3 data tiles + ? box, ZERO 210 / 250 / 290 / 40 / 2 100 000 */
  var figP4 = card(
    rect(12, 18, 178, 62, '#e0f2fe', SURF, 2, 10) +
    lab(101, 44, '2 500 000 N', '2,500,000 N', BLUE) +
    rect(210, 18, 178, 62, '#eff6ff', BLUE, 2, 10) +
    lab(299, 44, '400 000 N', '400,000 N', BLUE) +
    rect(12, 94, 178, 62, '#f1f5f9', LINE, 2, 10) +
    lab(101, 120, '10 000 N/m³', '10,000 N/m³', INK) +
    rect(210, 94, 178, 62, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 132, '?', RED, 32) +
    lab(200, 202, 'còn lại bao nhiêu m³ nước?', 'how many m³ water left?', RED),
    240
  );

  /* figP5 (order): ONLY five empty numbered boxes joined by arrows */
  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  /* figP6 (table): 4 supposed wheel designs A-D, ALL rows neutral white */
  var figP6 = (function () {
    var rows = [
      ['A', '2', '19'],
      ['B', '17', '4'],
      ['C', '3', '7'],
      ['D', '11', '13']
    ];
    var s = lab(56, 28, 'Kiểu', 'Type', INK) +
      lab(188, 28, 'Lệch (cm)', 'Diff (cm)', BLUE) +
      lab(326, 28, 'Quay (ph)', 'Turn (min)', AMBER) +
      path('M4,60 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 66 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#cbd5e1', 1.4, 6, ' class="wheel-row"') +
        same(56, y0 + 37, r[0], INK) +
        same(188, y0 + 37, r[1], BLUE) +
        same(326, y0 + 37, r[2], INK);
    });
    return card(s + lab(200, 338, 'kiểu nào hợp cả hai mức?', 'which type meets both?', BLUE), 378);
  })();

  /* figA1: tank A after muddy rain week vs tank B -> ? */
  var figA1 = card(
    rect(16, 20, 214, 144, '#f8fafc', LINE, 2, 10) +
    basin(26, 62, 86, 62, {}) +
    basin(132, 62, 86, 62, {}) +
    same(69, 46, 'A', BLUE, 22) +
    same(175, 46, 'B', BLUE, 22) +
    rect(246, 36, 136, 112, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'bồn A nặng hơn: nghi gì?', 'tank A heavier: suspect?', BLUE),
    244
  );

  /* figA2: flat-bottom vs pointed-bottom boat hulls -> ? */
  var figA2 = card(
    rect(16, 20, 214, 144, '#f8fafc', LINE, 2, 10) +
    path('M36,78 H108 L100,112 H44 Z', LINE, 2.5, '#e2e8f0') +
    path('M138,78 H210 L174,116 Z', LINE, 2.5, '#e2e8f0') +
    rect(246, 36, 136, 112, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'so hai đáy tàu thế nào?', 'how to compare both hulls?', BLUE),
    244
  );

  /* figA3 (open): STRICTLY NEUTRAL — dock railing over deep canal water + ? */
  var figA3 = card(
    rect(16, 20, 214, 144, '#f8fafc', LINE, 2, 10) +
    rect(24, 116, 198, 44, '#e2e8f0', null, 0, 0) +
    path('M32,68 H214 M58,68 V116 M123,68 V116 M188,68 V116', LINE, 3.5) +
    rect(246, 36, 136, 112, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'em trèo lan can: nói gì?', 'climbing rail: what say?', LINE),
    244
  );

  var altDisplace = q('Chiếc tàu nổi trong bồn nước, mũi tên đỏ chỉ xuống trọng lượng tàu và mũi tên xanh chỉ nước chảy ra.',
    'A boat floating in a tank with a red arrow for weight and a blue arrow for displaced water flowing out.');
  var altOut = q('Bên trái là chiếc tàu nổi, dấu bằng ở giữa, bên phải là khối nước chảy ra có trọng lượng bằng nhau.',
    'Left: floating boat; middle: equals sign; right: displaced water block of equal weight.');
  var altEqual = q('Bánh xe nằm ngang có hai bồn ở hai đầu, một bồn có tàu, một bồn chỉ có nước, cùng vạch cam.',
    'A level wheel with two basins at its ends, one holding a boat and one only water, both at the orange mark.');
  var altSeesaw = q('Hai bồn thăng bằng quanh trục quay ở giữa, mũi tên xanh cong chỉ chiều quay nhẹ.',
    'Two basins balanced around the central axle with a curved green arrow showing an easy turn.');

  function mc(id, kind, prompt, options, explain, figure) {
    var o = {
      id: id, type: 'mcq', kind: kind, prompt: prompt,
      options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }),
      explain: explain
    };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p8-boat-wheel',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Lực đẩy Archimedes. Bánh xe nâng cả tàu lên 24 m sao lại tốn rất ít điện?',
      'An extension on Buoyant force. How does a giant wheel lift boats 24 m using so little electricity?'),
    terms: [
      q('lực đẩy Archimedes', 'Archimedes’ buoyant force'),
      q('trọng lượng', 'weight'),
      q('trọng lượng riêng', 'specific weight'),
      q('chiếm chỗ', 'displace'),
      q('nổi', 'float'),
      q('chìm', 'sink'),
      q('thăng bằng', 'balance'),
      q('trục quay', 'axis of rotation'),
      q('ma sát', 'friction')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Hồ Sơ Sự Thật', verified: '2027-01-02', title: q('Bánh xe Falkirk nâng tàu 24 m ra sao?', 'How the Falkirk Wheel lifts boats 24 m (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=xiiHNoO6K2I' },
      { kind: 'video', lang: 'en', source: 'Works Explained', verified: '2027-01-02', title: q('Vì sao hai bên bánh xe Falkirk nặng bằng nhau? (tiếng Anh)', 'How the Falkirk Wheel works: why both sides weigh the same'), url: 'https://www.youtube.com/watch?v=u51qMQV0Buc' }
    ],
    steps: {
      hook: {
        scenario: q('Ở Falkirk (Scotland), hai con kênh chênh nhau 24 m. Một bánh xe khổng lồ có hai bồn nước ở hai đầu quay nửa vòng đưa cả tàu lên kênh trên, mà mỗi chuyến chỉ tốn điện bằng đun sôi chừng tám ấm nước.',
          'In Falkirk (Scotland), two canals sit 24 m apart in height. A giant wheel with two water tanks turns half a circle to lift boats up, using only as much electricity as boiling about eight kettles.'),
        prompt: q('Theo con, vì sao bánh xe nâng được cả chiếc tàu nặng mà lại tốn ít điện tới vậy?',
          'Why do you think the wheel lifts a heavy boat using so little electricity?'),
        figure: { svg: figHook, alt: q('Bánh xe hai đầu có hai bồn nước, bồn trái có tàu, mũi tên đỏ chỉ lên 24 m và dấu hỏi.',
          'A wheel with two water tanks, a boat in the left tank, a red arrow pointing up 24 m and a question mark.') },
        options: [
          { text: q('Tàu nổi trên mặt nước nên tàu không còn trọng lượng nào đè xuống bồn', 'A floating boat loses all of its weight while resting on water') },
          { text: q('Hai bồn nước nặng bằng nhau nên quay nhẹ như bập bênh cân bằng', 'Both tanks weigh the same, so it turns like a level seesaw') },
          { text: q('Nước kênh dưới đẩy thẳng cả bánh xe bật vọt lên kênh phía trên', 'Lower canal water blasts the whole wheel upward to the top canal') }
        ],
        answer: 1,
        reveal: q('Bí mật là hai bồn nặng bằng nhau miễn mặt nước ở đúng vạch cũ. Khi tàu chạy vô, nó đẩy ra lượng nước nặng đúng bằng chiếc tàu. Hai bên thăng bằng quanh trục quay nên máy chỉ cần thắng ma sát.',
          'The secret is that both tanks weigh the same as long as their water stays at the same mark. A floating boat pushes out its own weight in water, so the wheel stays balanced and only overcomes friction.')
      },
      explore: {
        intro: q('Các tình huống ở trò 1 đều là giả sử so với hai bồn giống hệt nhau có mặt nước ở đúng vạch. Đoán trước rồi mới thấy kết quả; mỗi câu chỉ tính lần đoán đầu.',
          'Game 1 uses supposed cases compared with two identical tanks filled to the mark. Guess first to see the result; only your first guess counts.'),
        widget: 'p8-boat-wheel/lab',
        tasks: [
          { id: 'p8vb-t1', auto: true, text: q('Mở Bồn trái nhẹ hơn hay nặng hơn bồn phải? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Left tank lighter or heavier than right? Get 4 cases right on the first guess.') },
          { id: 'p8vb-t2', auto: true, text: q('Mở Nó đẩy chỗ bao nhiêu nước? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How much water does it displace? Get 4 cases right on the first guess.') },
          { id: 'p8vb-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, điều kiện nào giúp bồn có tàu vẫn nặng bằng bồn không có tàu?', 'Answer for yourself, then tick: in game 1, what keeps a tank with boats equal to an empty tank?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao bồn có tàu vẫn nặng bằng bồn chỉ có nước?', 'Why does a tank with a boat weigh the same as water alone?'),
            items: [
              { svg: figDisplace, alt: altDisplace,
                text: q('Tàu chạy vô bồn và **nổi**, phần thân chìm **chiếm chỗ** đẩy một phần nước ra ngoài.', 'When a boat enters and **floats**, its hull **displaces** water and pushes it out.') },
              { svg: figOut, alt: altOut,
                text: q('Nhờ **lực đẩy Archimedes**, nước bị chiếm chỗ có **trọng lượng** bằng đúng trọng lượng tàu.', 'By **Archimedes’ buoyant force**, the displaced water has the exact same **weight** as the boat.') },
              { svg: figEqual, alt: altEqual,
                text: q('Miễn mặt nước về đúng vạch cũ, phần tàu vô bù vừa khít phần nước ra.', 'As long as water returns to the mark, the boat matches the water that left.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Bồn có tàu thì phải nặng hơn bồn chỉ có nước? Không: phần nước nặng bằng chiếc tàu đã chảy ra rồi, miễn mặt nước ở đúng vạch.', 'Is a tank with a boat heavier than water alone? No: water equal to the boat’s weight flowed out, once both match the mark.') },
          { type: 'callout', kind: 'myth', text: q('Tàu nổi thì coi như không còn trọng lượng? Không: tàu vẫn nặng, nước phải đỡ tàu nên tàu vẫn đè lên bồn qua lớp nước.', 'Does a floating boat have no weight? No: it still has weight, held up by water that presses down on the tank.') },
          {
            type: 'check',
            question: mc('p8vb-c1', 'explain',
              q('Giả sử bồn A đón chiếc tàu trống, bồn B đón chiếc tàu y vậy chở đầy đá. Mặt nước đều về đúng vạch, cái cân dưới hai bồn chỉ y một số. Vì sao?',
                'Suppose tank A holds an empty boat and tank B holds an identical boat loaded with stones. Both water levels match the mark and both scales read alike. Why?'),
              [
                [q('Tàu đang nổi thì nước đỡ hết rồi nên cái cân dưới bồn không thấy chiếc tàu', 'Water holds up a floating boat so the scale underneath cannot sense its weight'),
                  q('Nước đang đỡ chiếc tàu. Vậy cái gì đang đỡ cả nước lẫn tàu?', 'Water is holding up the boat. So what is holding up the water and the boat?')],
                [q('Đá xếp nằm thấp hơn mặt nước nên phần đá đó không còn trọng lượng nữa', 'Stones stacked below the water line lose their weight while sitting inside the hull'),
                  q('Đá nằm thấp hơn mặt nước thì Trái Đất có còn hút nó không?', 'Does Earth stop pulling on a stone that sits below the water line?')],
                [q('Tàu chở đá chìm sâu hơn, đẩy ra lượng nước nhiều hơn đúng bằng phần nặng thêm', 'The loaded boat sinks deeper, pushing out extra water equal to the added weight'),
                  q('Chở thêm đá làm tàu chìm sâu hơn, chiếm chỗ thêm lượng nước nặng đúng bằng số đá nên tổng hai bồn vẫn bằng nhau.', 'Extra stones make the hull sit deeper and push out water matching the stones’ weight, so both totals match.'), true],
                [q('Nước dưới đáy tàu bị ép đặc lại nên tự bù hết cho phần đá chở thêm', 'Water beneath the hull squeezes denser and cancels out all the added stone weight'),
                  q('Dù nước có bị ép thì lượng nước trong bồn có bớt đi không?', 'Even if the water were squeezed, would there be any less water in the tank?')]
              ],
              q('Tàu chở đầy đá nặng hơn nên chìm sâu hơn trong bồn, chiếm chỗ nhiều nước hơn. Phần nước chảy ra nhiều hơn đúng bằng trọng lượng phần đá thêm vào, nên khi mặt nước về đúng vạch, hai bồn vẫn nặng bằng nhau.',
                'The stone-loaded boat is heavier so it sits deeper and displaces more water. The extra water pushed out weighs as much as the added stones, keeping both tanks equal at the mark.'),
              { svg: figC1, alt: q('Bồn A có tàu trống nổi cao và bồn B có tàu chở đá chìm sâu hơn ở cùng vạch cam, bên cạnh là khung dấu hỏi.', 'Tank A with a light empty boat and tank B with a deeper stone-loaded boat at the same orange mark, beside a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Hai bồn thăng bằng quanh trục quay', 'Two tanks balanced around the axle'),
            items: [
              { svg: figSeesaw, alt: altSeesaw,
                text: q('Hai bồn cách **trục quay** bằng nhau và nặng bằng nhau nên **thăng bằng**; máy chỉ thắng **ma sát**.', 'Both tanks sit equally far from the **axis** in **balance**; motors only overcome **friction**.') },
              { svg: figRealNum, alt: q('Hai khung số liệu thật: nâng 24 m, tổng 500 tấn nước và tàu; mặt nước lệch không quá 37 mm, tốn điện bằng tám ấm nước.', 'Two real-number boxes: lifts 24 m, 500 tonnes total; water difference at most 37 mm, electricity like eight kettles.'),
                text: q('Hai bồn chở tổng cộng 500 tấn, giữ lệch không quá 37 mm nên đưa tàu lên 24 m rất nhẹ.', 'Both tanks hold 500 tonnes total within 37 mm level difference, lifting boats 24 m smoothly.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Một bồn đi lên thì bồn kia đi xuống, cả nửa vòng quay ở Falkirk chỉ mất vài phút và rất êm.', 'As one tank rises the other descends; a half-turn at Falkirk takes only a few minutes and runs smoothly.') },
          {
            type: 'check',
            question: mc('p8vb-c2', 'real-world',
              q('Giả sử muốn kiểm xem nước tràn ra có nặng bằng vật nổi không. Cách làm nào dưới đây chắc nhất?',
                'Suppose you want to test whether displaced water weighs as much as a floating object. Which method is soundest?'),
              [
                [q('Bình đầy tới vòi tràn, thả 4 vật nổi khác nhau, cân nước tràn 3 lần mỗi vật', 'Fill can to spout, float 4 different objects, weigh overflow 3 times each'),
                  q('Bình đầy sẵn tới vòi giúp mọi phần nước bị chiếm chỗ đều tràn ra; thử 4 vật khác nhau và lặp 3 lần cho kết quả chắc chắn.', 'Filling to the spout catches all displaced water; testing 4 weights 3 times each makes the check solid.'), true],
                [q('Chỉ thả một vật nổi duy nhất vào bình tràn một lần rồi cân lượng nước tràn ra', 'Gently float just one single object in the overflow can once and weigh the spill'),
                  q('Thử có một vật một lần thì làm sao chắc quy luật đó đúng với mọi vật nổi nặng nhẹ khác nhau?', 'Testing one object once—how do you know the rule holds for heavier or lighter floaters too?')],
                [q('Thả nhẹ 4 vật nổi nặng khác nhau vô bình mới đầy một nửa nước rồi chờ nước tràn', 'Float 4 different objects in a can filled only halfway and wait for water to spill'),
                  q('Bình mới đầy một nửa thì nước dâng lên có tràn hết qua vòi để cân được không?', 'If the can is only half full, will the displaced water even reach the spout to be weighed?')],
                [q('Thả 4 vật nổi vô bình tràn rồi nhìn bằng mắt xem vật nào làm nước tràn nhiều hơn', 'Float 4 objects in the can and judge by eye which one makes more water spill out'),
                  q('Nhìn bằng mắt có biết chính xác nước tràn ra nặng bằng hay nhẹ hơn vật nổi không?', 'Can looking by eye tell if the spilled water weighs the exact same as the object?')]
              ],
              q('Muốn đo chắc, bình phải đầy sẵn tới vòi tràn để thu trọn phần nước bị chiếm chỗ, thả nhẹ 4 vật nổi nặng khác nhau và cân nước tràn ra 3 lần mỗi vật.',
                'For a reliable check, fill the can to the spout so all displaced water spills out, gently float 4 objects of different weights, and weigh the overflow 3 times each.'),
              { svg: figC2, alt: q('Bình tràn đầy nước tới vòi đặt cạnh cốc hứng và một vật nổi phía trên, bên phải là khung dấu hỏi.', 'An overflow can filled to the spout beside a catch cup with a floater above, next to a question mark box.') })
          },
          { type: 'callout', kind: 'warning', text: q('Xem tàu: đứng sau lan can, đừng trèo. Ai rớt nước: đừng nhảy theo, la to gọi người lớn, ném phao, gọi 114 hoặc 113.', 'Watching boats: stay behind the railing, never climb. If someone falls in: do not jump in, shout for adults, throw a float, call 114 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bản đồ tóm tắt hai khung: tàu đẩy ra nước nặng bằng nó và hai bồn thăng bằng quanh trục quay.', 'Two-panel summary: a boat displacing its own weight in water and two balanced tanks on an axle.') },
        keyPoints: [
          { svg: figOut, alt: altOut, text: q('Tàu nổi đẩy ra phần nước nặng đúng bằng trọng lượng tàu.', 'A floating boat pushes out water matching its own weight.') },
          { svg: figEqual, alt: altEqual, text: q('Giữ mặt nước đúng vạch thì hai bồn luôn nặng bằng nhau.', 'Keeping water at the mark keeps both tanks equal in weight.') },
          { svg: figSeesaw, alt: altSeesaw, text: q('Nước cùng vạch, hai bồn thăng bằng, máy chỉ cần thắng ma sát.', 'With level marks the tanks balance, so motors only overcome friction.') },
          { svg: figRealNum, alt: q('Bánh xe Falkirk nâng tàu 24 m với tổng 500 tấn nước và tàu.', 'The Falkirk Wheel lifts boats 24 m with 500 tonnes total.'), text: q('Bánh xe Falkirk nâng tàu 24 m, tốn điện bằng tám ấm nước.', 'Falkirk Wheel lifts boats 24 m using eight kettles of electricity.') }
        ],
        links: [
          { lesson: 'p8-buoyancy', note: q('Nối với bài Lực đẩy Archimedes: vật nổi có lực đẩy bằng trọng lượng, bằng đúng trọng lượng nước bị chiếm chỗ.', 'Links to Buoyant force: a floating body’s buoyant force equals its weight and the displaced water’s weight.') },
          { lesson: 'p8-lever', note: q('Nối với bài Đòn bẩy: hai bồn nặng bằng nhau ở hai đầu cách trục như nhau tạo thế thăng bằng dễ quay.', 'Links to Levers: equal weights at equal distances from the axle stay balanced and turn easily.') }
        ]
      },
      practice: {
        questions: [
          mc('p8vb-p1', 'connect',
            q('Nối với bài Lực đẩy Archimedes. Thêm một vật mà tổng vẫn nặng như cũ. Chuyện nào dưới đây cùng cách đó?',
              'Link to Buoyant force. Adding an object yet keeping the total weight unchanged. Which event below works the same way?'),
            [
              [q('Thau mới đầy một nửa nước đặt trên cân, thả nhẹ trái banh nổi vô rồi coi số', 'A half-full basin sits on a scale; gently float a ball in it and read the scale'),
                q('Thau mới đầy một nửa thì nước có tràn ra ngoài để bù lại trọng lượng trái banh không?', 'In a half-full basin, does any water spill out to offset the ball’s weight?')],
              [q('Thau đầy tới miệng trên cân, thả nhẹ trái banh nổi vô, lau khô nước tràn rồi coi số', 'A brim-full basin sits on a scale; float a ball, wipe away spilled water and read'),
                q('Trái banh nổi đẩy tràn ra lượng nước nặng đúng bằng nó nên số cân giữ y như cũ.', 'The floating ball spills its own weight of water, so the scale reading stays unchanged.'), true],
              [q('Thau đầy tới miệng trên cân, bỏ cục sắt chìm xuống đáy, lau khô nước tràn rồi coi số', 'A brim-full basin sits on a scale; drop an iron block that sinks, wipe spill and read'),
                q('Cục sắt chìm thì nước tràn ra nặng bằng hay nhẹ hơn cục sắt? Tổng cân có giữ nguyên không?', 'When iron sinks, does the spilled water weigh as much as the iron, or less?')],
              [q('Thau đầy tới miệng trên cân, không thả gì cả mà múc bớt một ca nước ra rồi coi số', 'A brim-full basin sits on a scale; add nothing and scoop one mug of water out'),
                q('Múc bớt nước đi mà không thêm vật nào thì tổng trọng lượng trên cân tăng, giảm hay giữ nguyên?', 'Scooping water out without adding anything—does total weight stay the same or drop?')]
            ],
            q('Chỉ khi thau đầy tới miệng và thả vật nổi (trái banh), lượng nước tràn ra mới nặng đúng bằng vật nên số cân không đổi. Cục sắt chìm đẩy ra nước nhẹ hơn nó nên cân nặng thêm.',
              'Only when a brim-full basin receives a floating ball does the spilled water equal the ball’s weight, keeping the scale steady. A sinking iron block spills lighter water, so the scale rises.'),
            { svg: figP1, alt: q('Thau nước đặt trên cân với trái banh nổi trên mặt nước, bên phải là khung dấu hỏi.', 'A water basin on a scale with a ball floating on top, beside a question mark box.') }),
          mc('p8vb-p2', 'find-error',
            q('Giả sử bạn Vy nói: “Bồn chở tàu nặng hơn bồn kia, nên máy phải kéo lên cả trọng lượng của chiếc tàu.” Vy sai chỗ nào?',
              'Suppose Vy says: “The tank holding a boat is heavier than the other, so the motor must lift the boat’s full weight.” Where is Vy wrong?'),
            [
              [q('Vy nói đúng: có thêm chiếc tàu thì bồn đó nặng hơn bồn kia', 'Vy is right: adding a boat makes that tank heavier'),
                q('Khi tàu chạy vô bồn, lượng nước bị tàu chiếm chỗ đã đi đâu và nặng bao nhiêu?', 'When the boat enters the tank, where did the displaced water go and how much did it weigh?')],
              [q('Vy sai vì tàu đang nổi trên mặt nước nên chiếc tàu không còn trọng lượng nào cả', 'Vy is wrong because a floating boat loses all of its weight while resting on water'),
                q('Nếu tàu không còn trọng lượng thì sao một phần thân tàu vẫn chìm trong nước?', 'If the boat had no weight, why would part of its hull still sit under water?')],
              [q('Vy sai vì máy không hề tốn chút sức nào, bánh xe tự quay mãi không cần động cơ', 'Vy is wrong because the motor uses zero effort and the wheel turns forever on its own'),
                q('Dù hai bồn thăng bằng quanh trục quay, động cơ vẫn phải thắng lực cản nào?', 'Even with balanced tanks on the axle, what resisting force must the motor still overcome?')],
              [q('Nước nặng bằng tàu đã chảy ra nên hai bên cân; máy chỉ thắng ma sát', 'Water equal to the boat left, so both sides balance; motors beat friction'),
                q('Khi mặt nước về đúng vạch, phần nước chảy ra nặng bằng tàu nên hai bồn thăng bằng; máy chỉ cần thắng ma sát.', 'With water at the mark, displaced water matches the boat so both tanks balance and motors only overcome friction.'), true]
            ],
            q('Khi tàu nổi và mặt nước về đúng vạch, lượng nước chảy ra nặng đúng bằng chiếc tàu nên hai bồn vẫn nặng bằng nhau. Bánh xe giữ thăng bằng quanh trục nên máy chỉ thắng ma sát.',
              'With the boat floating and water at the mark, water equal to the boat’s weight flows out, keeping both tanks equal. The balanced wheel lets the motor overcome only friction.'),
            { svg: figP2, alt: q('Bánh xe nằm ngang có một bồn chở tàu và một bồn chỉ có nước, bên phải là khung dấu hỏi.', 'A level wheel with one tank carrying a boat and one holding only water, beside a question mark box.') }),
          mc('p8vb-p3', 'what-if',
            q('Dưới chân bánh xe có hố khô để bồn dưới không chạm nước kênh. Giả sử hố bị nước ngập làm bồn dưới chìm một phần, chuyện gì dễ xảy ra?',
              'Under the wheel sits a dry pit so the lower tank stays out of canal water. Suppose the pit floods and partly submerges the lower tank; what happens?'),
            [
              [q('Nước ngoài bồn đẩy bồn dưới lên, hai bên hết thăng bằng nên máy phải quay nặng hơn', 'Outside water pushes the lower tank up, breaking balance so motors work much harder'),
                q('Lực đẩy Archimedes từ nước trong hố nâng bồn dưới lên, làm mất thăng bằng giữa hai đầu thanh quay.', 'Buoyant force from pit water pushes the lower tank up, upsetting balance so the motors work harder.'), true],
              [q('Bồn dưới ngập trong nước sẽ tự nổi nhẹ nhàng hơn nên máy quay đỡ tốn sức hẳn', 'Submerging the lower tank makes it float lightly, so the motors need far less effort'),
                q('Nước ngập tác dụng gì lên bồn dưới, và bồn trên có bị như vậy không?', 'What does the flood water do to the lower tank, and does the upper tank feel it too?')],
              [q('Hai bồn vẫn giữ thăng bằng y như cũ vì lượng nước bên trong mỗi bồn không đổi', 'Both tanks stay equally balanced because the water inside each tank did not change'),
                q('Nước trong bồn không đổi, nhưng ngoài vỏ bồn dưới lúc này có thêm thứ gì?', 'The water inside is unchanged, but what is now touching the outside of the lower tank?')],
              [q('Chiếc tàu trong bồn dưới lập tức chìm xuống đáy vì nước ngoài hố ép vào thành bồn', 'The boat inside the lower tank sinks at once because outside floodwater squeezes the walls'),
                q('Chiếc tàu nổi nhờ nước ở trong bồn hay nhờ nước ở ngoài hố?', 'Is the boat floating on the water inside the tank or the water in the pit?')]
            ],
            q('Nếu hố khô bị ngập, nước ngoài hố tác dụng lực đẩy Archimedes nâng bồn dưới lên. Hai bên hết thăng bằng quanh trục quay nên động cơ phải tốn sức quay nặng hơn.',
              'If the dry pit floods, outside water pushes the lower tank upward with buoyant force. That breaks the balance between both ends, forcing the motors to work harder.'),
            { svg: figP3, alt: q('Bồn dưới của bánh xe bị chìm một phần trong hố ngập nước, bên phải là khung dấu hỏi.', 'The lower tank of the wheel partly submerged in a flooded pit, beside a question mark box.') }),
          {
            id: 'p8vb-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử bồn đầy nước tới vạch nặng 2 500 000 N. Tàu 400 000 N chạy vô nổi, nước chảy ra tới khi về vạch. Biết trọng lượng riêng nước là 10 000 N/m³, còn bao nhiêu m³ nước?',
              'Suppose a tank filled to the mark holds 2,500,000 N of water. A 400,000 N boat floats in and water drains back to the mark. With water specific weight 10,000 N/m³, how many m³ remain?'),
            figure: { svg: figP4, alt: q('Ba ô số liệu giả sử: 2 500 000 N, tàu 400 000 N, 10 000 N/m³ và một ô dấu hỏi.', 'Three supposed data tiles: 2,500,000 N, boat 400,000 N, 10,000 N/m³, plus a question mark box.') },
            answer: 210, tolerance: 0, unit: q('m³', 'm³'),
            commonErrors: [
              { value: 250, feedback: q('Lúc này trong bồn đã có tàu chưa? Nước trong bồn có còn nguyên như trước không?', 'Is the boat in the tank yet? Is all the earlier water still there?') },
              { value: 290, feedback: q('Tàu chạy vô thì nước chảy ra hay chảy thêm vô bồn?', 'When the boat comes in, does water leave the tank or enter it?') },
              { value: 40, feedback: q('Con vừa tính phần nước nào: phần chảy ra hay phần ở lại?', 'Which water did you work out: the part that left or the part that stayed?') }
            ],
            wrongFeedback: q('Con thử tự hỏi: tàu nổi thì bao nhiêu niutơn nước phải chảy ra, và trong bồn còn gì?', 'Ask yourself: how many newtons of water leave when the boat floats, and what is left?'),
            hint: q('Con so hai thứ trước: nước chảy ra và chiếc tàu, cái nào nặng hơn hay bằng nhau?', 'Compare two things first: the water that leaves and the boat. Is one heavier, or are they equal?'),
            explain: q('Nước chảy ra nặng 400 000 N, nên nước còn lại nặng 2 500 000 − 400 000 = 2 100 000 N. Thể tích nước còn lại: 2 100 000 : 10 000 = 210 m³.',
              'Displaced water weighs 400,000 N, leaving 2,500,000 − 400,000 = 2,100,000 N of water. Remaining volume: 2,100,000 ÷ 10,000 = 210 m³.')
          },
          {
            id: 'p8vb-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng đưa một chiếc tàu từ kênh dưới lên kênh trên theo đúng thứ tự từ sớm nhất tới muộn nhất.',
              'Put these five stages of lifting a boat from the lower canal to the upper canal in order from earliest to latest.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Tàu chạy từ kênh dưới vô bồn', 'The boat sails from the lower canal into the tank') },
              { text: q('Nước bị tàu chiếm chỗ chảy bớt ra kênh', 'Water displaced by the boat flows out to the canal') },
              { text: q('Cửa bồn đóng kín, mặt nước nằm đúng vạch', 'Tank gates close tight with water right at the mark') },
              { text: q('Bánh xe quay nửa vòng, bồn có tàu lên trên', 'The wheel turns half a circle, lifting the boat tank up') },
              { text: q('Cửa phía trên mở, tàu chạy ra kênh cao', 'The upper gate opens and the boat sails into the high canal') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Lúc cửa bồn còn mở thì chuyện gì xảy ra được, chuyện gì chưa được?', 'While the tank gate is still open, what can happen and what cannot?'),
            explain: q('Tàu chạy từ kênh dưới vô bồn làm nước bị chiếm chỗ chảy bớt ra kênh; khi mặt nước đúng vạch thì cửa bồn đóng kín, bánh xe quay nửa vòng đưa bồn lên trên rồi cửa mở cho tàu ra kênh cao.',
              'The boat enters from the lower canal so displaced water flows out; at the mark the gates seal, the wheel turns half a circle to raise the tank, and the upper gate opens for the boat to exit.')
          },
          mc('p8vb-p6', 'real-world',
            q('Bảng ghi bốn kiểu bánh xe giả sử (lệch 2 tới 17 cm; quay 4 tới 19 phút). Cần mặt nước lệch nhiều nhất 5 cm và quay nhiều nhất 10 phút. Chọn kiểu nào?',
              'The table lists four supposed wheel types (diff 2 to 17 cm; turn 4 to 19 minutes). You need level diff at most 5 cm and turn time at most 10 minutes. Which fits?'),
            [
              [q('Kiểu A: mặt nước lệch ít nhất (2 cm) nhưng quay nửa vòng mất 19 phút', 'Type A: smallest water diff (2 cm) yet takes 19 minutes for a half-turn'),
                q('Kiểu A lệch rất ít, nhưng 19 phút có vượt quá mức tối đa 10 phút không?', 'Type A has tiny level diff, yet does 19 minutes exceed the 10-minute limit?')],
              [q('Kiểu B: quay nhanh nhất (4 phút) nhưng mặt nước hai bồn lệch tới 17 cm', 'Type B: fastest turn (4 minutes) yet water levels differ by 17 cm'),
                q('Kiểu B quay rất nhanh, nhưng lệch 17 cm có vượt quá mức cho phép 5 cm không?', 'Type B turns fastest, yet does a 17 cm difference exceed the 5 cm limit?')],
              [q('Kiểu C: mặt nước lệch 3 cm và quay nửa vòng mất 7 phút', 'Type C: water level diff is 3 cm and a half-turn takes 7 minutes'),
                q('Kiểu C đạt cả hai yêu cầu: lệch 3 cm không quá 5 cm và 7 phút không quá 10 phút.', 'Type C meets both targets: 3 cm is within 5 cm and 7 minutes is within 10 minutes.'), true],
              [q('Kiểu D: mặt nước lệch 11 cm và quay nửa vòng mất 13 phút', 'Type D: water level diff is 11 cm and a half-turn takes 13 minutes'),
                q('Con so cả hai cột của kiểu D với mức 5 cm và 10 phút xem có đạt cột nào không?', 'Check both columns for Type D against 5 cm and 10 minutes—does either pass?')]
            ],
            q('Chỉ kiểu C đạt cả hai điều kiện: mặt nước lệch 3 cm (không quá 5 cm) và quay 7 phút (không quá 10 phút). Kiểu A quay quá chậm, kiểu B lệch quá nhiều, kiểu D vượt cả hai mức.',
              'Only Type C meets both rules: 3 cm diff (at most 5 cm) and 7 minutes turn (at most 10 minutes). Type A is too slow, Type B tilts too much, and Type D misses both.'),
            { svg: figP6, alt: q('Bảng bốn kiểu bánh xe giả sử: A lệch 2 cm quay 19 phút; B 17 cm 4 phút; C 3 cm 7 phút; D 11 cm 13 phút.', 'Table of four supposed wheel types: A 2 cm 19 min; B 17 cm 4 min; C 3 cm 7 min; D 11 cm 13 min.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống giả sử về vận hành bánh xe nâng tàu, thí nghiệm hình dáng đáy tàu và an toàn ở bến.',
          'Three supposed situations about operating the boat wheel, testing hull shapes and staying safe at a dock.'),
        questions: [
          mc('p8vb-a1', 'real-world',
            q('Giả sử hai bồn vẫn ngang vạch, trục đã tra dầu, nhưng máy quay nặng hẳn khi bồn A lên. Riêng bồn A đón tàu suốt tuần mưa lớn, nước kênh đục ngầu. Nghi gì, kiểm sao?',
              'Suppose both water levels match the mark and the axle is oiled, yet motors strain lifting tank A. Only tank A ran all week in muddy floodwater. What cause and check fit?'),
            [
              [q('Nghi sơn vỏ bồn A phai màu; sơn lại rồi quay thử 1 lượt', 'Suspect faded paint on tank A; repaint and run 1 turn'),
                q('Lớp sơn phai màu có làm cái bồn nặng thêm không?', 'Would faded paint make the tank any heavier?')],
              [q('Nghi bùn lắng đáy bồn A làm nặng thêm; đo, hút sạch và so 3 lượt trước sau', 'Suspect mud on tank A’s floor adds weight; dredge and compare 3 runs before/after'),
                q('Bùn đặc hơn nước nên cùng vạch mặt nước bồn A nặng hơn; đo, hút sạch và so 3 lượt kiểm chứng trực tiếp.', 'Mud is denser than water so at the same mark tank A weighs more; dredging and comparing 3 runs checks it directly.'), true],
              [q('Nghi trục quay bị cong hẳn; tháo rời cả trục bánh xe giữa trời mưa để thay trục mới', 'Suspect a bent main axle; dismantle the entire wheel axle in the rain to replace it'),
                q('Trục cong thì máy chỉ nặng lúc bồn A lên, hay lúc nào quay cũng nặng?', 'With a bent axle, would it be hard only when tank A rises, or on every turn?')],
              [q('Nghi gió chiều thổi ngược; đóng hết cửa bồn suốt 1 tuần không cho tàu nào chạy qua nữa', 'Suspect an afternoon headwind; shut all gates for 1 week so no boats pass through'),
                q('Gió thổi ngoài trời có giải thích được vì sao chỉ riêng chiều bồn A đi lên mới nặng suốt mấy ngày không?', 'Would wind explain why lifting tank A specifically stayed heavy day after day?')]
            ],
            q('Nước kênh đục ngầu sau mưa lớn để lại lớp bùn lắng dưới đáy bồn A. Bùn có trọng lượng riêng lớn hơn nước nên cùng vạch nước mà bồn A nặng hơn. Thợ đo độ dày lớp bùn hai bồn, hút sạch rồi so sức máy 3 lượt trước với 3 lượt sau.',
              'Muddy canal water leaves sediment on tank A’s floor. Mud is denser than water, making tank A heavier even at the same waterline. Measuring mud in both tanks, dredging it, and comparing 3 runs before and after checks this directly.'),
            { svg: figA1, alt: q('Hai bồn A và B có cùng vạch nước, bên cạnh là khung dấu hỏi.', 'Two tanks A and B at the same water mark, beside a question mark box.') }),
          mc('p8vb-a2', 'real-world',
            q('Giả sử muốn biết tàu đáy bằng và tàu đáy nhọn có đẩy ra lượng nước khác nhau không. Cách so nào công bằng nhất?',
              'Suppose you want to test whether flat-bottom and pointed-bottom boats displace different amounts of water. Which comparison is fairest?'),
            [
              [q('Dùng mẫu đáy bằng 500 g và mẫu đáy nhọn 200 g, thả vô chậu', 'Use a 500 g flat hull and 200 g pointed hull in one basin'),
                q('Hai mẫu nặng khác nhau hẳn thì lượng nước đẩy ra khác nhau do hình đáy hay do trọng lượng?', 'If the two hulls weigh different amounts, can you tell whether shape or weight caused the difference?')],
              [q('Thả mẫu đáy bằng vô nước ngọt và mẫu đáy nhọn vô nước muối đậm đặc rồi cân nước tràn', 'Float the flat hull in fresh water and the pointed hull in salty water, then weigh spills'),
                q('Dùng hai loại nước có trọng lượng riêng khác nhau thì phép so có còn công bằng không?', 'Using two liquids with different specific weights—is that a fair comparison of hull shape?')],
              [q('Cả hai mẫu nặng 300 g nhưng thả mỗi mẫu đúng 1 lần rồi ước lượng nước tràn bằng mắt', 'Make both hulls 300 g, float each only 1 time and estimate the spilled water by eye'),
                q('Thử có 1 lần và nhìn bằng mắt có đủ chắc để so chính xác lượng nước tràn ra không?', 'Testing once and guessing by eye—can that reliably measure small differences in overflow?')],
              [q('Hai mẫu nặng 300 g, cùng bình tràn tới vòi và nước, cân 3 lần mỗi mẫu', 'Both hulls 300 g, same brimming can and water, weigh overflow 3 times each'),
                q('Giữ giống trọng lượng 300 g, bình tràn và loại nước, chỉ đổi hình đáy và cân 3 lần mỗi mẫu là công bằng nhất.', 'Holding mass at 300 g, can and water identical while varying only hull shape over 3 trials isolates shape cleanly.'), true]
            ],
            q('Để so công bằng ảnh hưởng của hình dáng đáy tàu, hai mẫu phải nặng bằng nhau (300 g), thả nhẹ cho nổi trong cùng bình tràn đầy tới vòi với cùng loại nước, mỗi mẫu cân nước tràn 3 lần.',
              'For a fair hull-shape test, both models must weigh 300 g, float gently in the same brim-full overflow can with the same water, weighing the overflow 3 times each.'),
            { svg: figA2, alt: q('Hai vỏ tàu mô hình: một đáy bằng, một đáy nhọn, bên phải là khung dấu hỏi.', 'Two model boat hulls, one flat-bottomed and one pointed-bottomed, beside a question mark box.') }),
          {
            id: 'p8vb-a3', type: 'open', kind: 'explain',
            prompt: q('Đi coi tàu ở bến, thấy em nhỏ trèo lên lan can rồi chồm ra ngó xuống nước. Con sẽ nói gì với em và làm gì tiếp theo?',
              'While watching boats at a dock, you see a younger child climb the railing and lean over the water. What would you say and do?'),
            figure: { svg: figA3, alt: q('Khung trung tính vẽ hàng lan can bến tàu phía trên mặt nước kênh, bên phải là khung dấu hỏi.', 'A neutral frame showing a dock railing above canal water, beside a question mark box.') },
            points: [
              q('Nói lan can trơn, chồm ra rất dễ rớt xuống nước sâu nguy hiểm.', 'Explain the railing is slippery and leaning out risks falling into deep water.'),
              q('Nắm tay em kéo xuống đất, đứng lùi phía sau lan can an toàn.', 'Hold the child’s hand, bring them down, and stand behind the railing.'),
              q('Kêu người lớn tới đứng cạnh trông chừng em.', 'Call an adult to come stand beside and watch the child.')
            ],
            model: q('Em xuống ngay đi, lan can ở bến trơn lắm, chồm ra là rớt xuống nước sâu nguy hiểm! Để mình nắm tay kéo em xuống rồi hai đứa mình đứng lùi hẳn sau lan can coi tàu nhé. Mình sẽ gọi ba mẹ hoặc người lớn lại đứng cạnh.',
              'Get down right away—the dock railing is slippery and leaning over could make you fall into deep water! Let me hold your hand, help you down, and stand well behind the railing. Then I will call an adult to stay beside us.'),
            explain: q('Câu trả lời tốt giải thích lan can trơn, chồm ra dễ rớt xuống nước sâu; nắm tay kéo em xuống đứng sau lan can; đồng thời gọi người lớn tới đứng cạnh.',
              'A strong answer warns that the railing is slippery and leaning risks falling into deep water, gently pulls the child down behind the railing, and calls an adult over.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (trên bàn bếp, có người lớn ở gần; lau khô tay trước khi chạm cân nhà bếp): đặt tô nước đầy khoảng hai phần ba lên cân, dán băng keo đánh dấu mực nước, ghi số cân. Thả nhẹ một trái táo cho nổi, lấy muỗng múc bớt nước tới khi mực nước về đúng vạch, ghi số cân lần nữa. Làm 3 lần, kẻ bảng ghi lại; viết 2 câu: hai số cân gần nhau hay khác xa, và trái táo giống cái gì trong bài. Xong lau khô bàn.',
          'Home task (on the kitchen table with an adult nearby; dry hands before touching the kitchen scale): place a bowl two-thirds full of water on the scale, tape the waterline, record the mass. Gently float an apple, spoon water out until the level returns to the tape, and record the mass again. Repeat 3 times in a table; write 2 sentences: are the readings close or far apart, and what in the lesson is the apple like? Wipe the table dry after.')
      },
      review: {
        cards: [
          { id: 'p8vb-r1', front: q('Khi một chiếc tàu chạy vô bồn và nổi, phần nước bị đẩy ra nặng bao nhiêu?', 'When a boat enters a tank and floats, how much does the displaced water weigh?'),
            back: q('Theo lực đẩy Archimedes, phần nước bị tàu chiếm chỗ và chảy ra kênh có trọng lượng bằng đúng trọng lượng chiếc tàu.', 'By Archimedes’ buoyant force, the water displaced into the canal weighs the exact same as the floating boat.') },
          { id: 'p8vb-r2', front: q('Điều kiện nào để bồn có tàu và bồn chỉ có nước nặng bằng nhau?', 'What condition keeps a tank with a boat equal in weight to a tank with water alone?'),
            back: q('Mặt nước ở hai bồn phải nằm ở cùng một vạch cũ; khi đó phần tàu đi vô bù vừa khít trọng lượng phần nước đã chảy ra.', 'Water in both tanks must sit at the same original mark; then the boat’s weight exactly replaces the water that flowed out.') },
          { id: 'p8vb-r3', front: q('Vì sao bánh xe Falkirk nâng tàu lên 24 m mà tốn rất ít điện?', 'Why does the Falkirk Wheel lift boats 24 m using so little electricity?'),
            back: q('Hai bồn nặng bằng nhau và cách trục quay như nhau nên luôn thăng bằng như cái bập bênh; động cơ chỉ cần thắng ma sát chứ không phải nâng cả con tàu.', 'Both tanks weigh the same at equal distance from the axle, staying balanced like a seesaw; motors only overcome friction rather than lifting the boat.') },
          { id: 'p8vb-r4', front: q('Các con số thật nổi bật của bánh xe Falkirk là gì?', 'What are the key real numbers of the Falkirk Wheel?'),
            back: q('Bánh xe nâng tàu lên 24 m; tổng nước và tàu trong hai bồn luôn chừng 500 tấn; mặt nước hai bồn lệch không quá 37 mm; mỗi nửa vòng tốn điện bằng đun sôi chừng tám ấm nước.', 'It lifts boats 24 m; both tanks together always hold about 500 tonnes; water levels differ by at most 37 mm; each half-turn uses electricity like boiling about eight kettles.') },
          { id: 'p8vb-r5', front: q('Cần nhớ nguyên tắc an toàn gì khi đi xem tàu ở bến nước?', 'What safety rule must you remember when watching boats at a dock?'),
            back: q('Xem tàu: đứng sau lan can, đừng trèo. Ai rớt nước: đừng nhảy theo, la to gọi người lớn, ném phao, gọi 114 hoặc 113.', 'Watching boats: stay behind the railing, never climb. If someone falls in: do not jump in, shout for adults, throw a float, call 114 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
