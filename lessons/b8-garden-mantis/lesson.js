/* Lesson: b8-garden-mantis — Bọ ngựa đứng im ru: sao vẫn bắt được mồi? /
 * The garden mantis: how does it catch prey by standing still?
 * Mở rộng KHTN 8 — Sinh học: Sinh vật và môi trường (Hệ sinh thái, Quần thể và quần xã).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng;
 * một số liên kết ngoài trong đề bị bộ lọc URL chặn nên chỉ ghi tên/miền tài liệu):
 * - Ohio State University (ohioline.osu.edu/factsheet/ent-67) [trích]:
 *   rình mồi, chân trước có gai, màu giống lá và cành; tổ trứng tới 400 trứng; ăn cả sâu hại lẫn ong, nhện; không cắn người.
 * - Biology Letters 2020 (royalsocietypublishing.org, 16/5/20200098) [trích]:
 *   cú chụp mồi mất khoảng 60 tới 290 phần nghìn giây.
 * - University of Wisconsin (hort.extension.wisc.edu/articles/praying-mantids) [trích]:
 *   màu giống môi trường; đung đưa như cây gặp gió; bị chim, nhện, dơi ăn; ăn đủ thứ côn trùng.
 * - Scientific Reports 2023 (nature.com/articles/s41598-023-46204-x) [trích]:
 *   mẫu bọ ngựa giấy giống màu thân cây thì người tìm lâu hơn nhiều lần.
 * - Video tham khảo (kiểm 2027-01-01):
 *   + Thiên Nhiên Kỳ Diệu, https://www.youtube.com/watch?v=XhKRgF7VooY [đọc trọn lời thoại, tiếng Việt]
 *   + microdominion, https://www.youtube.com/watch?v=8u2kSNxT7y0 [đọc trọn lời thoại, tiếng Anh]
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu trong câu hỏi (c1, c2, p3, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-garden-mantis/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, oval = D.oval;
  var mantis = D.mantis, leaf = D.leaf, twig = D.twig, fly = D.fly, eggCase = D.eggCase;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', BROWN = '#92400e',
    RED = '#dc2626', AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (con|tổ|trứng|ngày|tuần|tháng|giây|lần|câu|cặp|loại|m|người)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (prey|mantises?|egg|eggs?|days?|weeks?|months?|s|times?|cases?|pairs?|types?|m|people)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 4); }

  /* ===== Figures ===== */
  var figHook = card(
    rect(14, 14, 218, 160, '#f0fdf4', GREEN, 2, 10) +
    twig(32, 148, 216, 134) + leaf(88, 138, 1) + leaf(164, 130, 0.95) +
    mantis(112, 114, 0.92) + fly(190, 74, 1.05) +
    rect(246, 32, 138, 124, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 106, '?', RED, 40) +
    lab(200, 210, 'đứng im sao bắt được mồi?', 'still, yet catches prey?', BLUE),
    246
  );

  var figAmbush = card(
    rect(14, 14, 372, 142, '#f0fdf4', GREEN, 2, 10) +
    twig(34, 132, 168, 124) + leaf(92, 126, 0.9) + mantis(102, 108, 0.85) +
    go(176, 86, 224, 86, GREEN, 3.5) +
    twig(236, 132, 368, 124) + mantis(288, 108, 0.85, { hiArm: true }) + fly(338, 86, 1) +
    lab(200, 192, 'rình im rồi chụp thật nhanh', 'waits still then strikes fast', GREEN),
    226
  );

  var figWeb = card(
    rect(14, 14, 372, 142, '#f8fafc', LINE, 2, 10) +
    fly(74, 84, 1.2) + go(100, 84, 146, 84, BLUE, 3.5) +
    mantis(202, 86, 0.82) + go(252, 84, 298, 84, BLUE, 3.5) +
    path('M310,88 Q326,72 342,88 Q354,72 368,88', SLATE, 3) +
    lab(200, 192, 'mắt xích trong lưới thức ăn', 'a link in the food web', BLUE),
    226
  );

  var figRealNum = card(
    lab(200, 26, 'Hai con số thật', 'Two real numbers', INK) +
    rect(4, 62, 392, 58, '#fff7ed', AMBER, 2, 10) +
    lab(200, 86, 'chụp mồi: 60–290/1 000 giây', 'strike: 60–290 ms', AMBER) +
    rect(4, 132, 392, 58, '#f0fdf4', GREEN, 2, 10) +
    lab(200, 154, '1 tổ trứng: tới 400 trứng', '1 egg case: up to 400 eggs', GREEN),
    208
  );

  var figSummary = card(
    rect(16, 18, 168, 108, '#f0fdf4', GREEN, 2, 10) +
    twig(32, 106, 168, 100) + leaf(92, 100, 0.8) + mantis(102, 84, 0.72) +
    rect(216, 18, 168, 108, '#f8fafc', LINE, 2, 10) +
    twig(240, 96, 360, 90) + eggCase(300, 84, 1.05) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(102, 168, 'màu giống lá', 'leaf colour', GREEN) +
    lab(298, 168, 'chụp cực mau', 'fast strike', AMBER) +
    lab(102, 228, 'mắt xích vườn', 'food-web link', BLUE) +
    lab(298, 228, 'chỉ nhìn thôi', 'look only', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 102, 146, '#dcfce7', GREEN, 2, 10) + mantis(68, 110, 0.76) +
    rect(128, 20, 102, 146, '#ffffff', LINE, 2, 10) + mantis(178, 110, 0.76) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'sao trên tường bắt ít hơn?', 'why catch less on wall?', RED),
    246
  );

  var figC2 = card(
    rect(16, 20, 214, 146, '#f0fdf4', GREEN, 2, 10) +
    twig(30, 136, 214, 128) + leaf(84, 128, 0.9) + leaf(160, 124, 0.9) +
    mantis(86, 108, 0.68) + mantis(162, 106, 0.68, { brown: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'thử tránh chim sao chắc?', 'how test bird hiding?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    rect(40, 56, 66, 72, '#f8fafc', LINE, 1.8, 6) +
    rect(134, 56, 66, 72, '#f8fafc', LINE, 1.8, 6) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'con nào cũng rình tiệp màu?', 'which also ambushes hidden?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    mantis(84, 116, 0.78) +
    oval(172, 66, 11, 7, '#facc15', INK, 1.4) + path('M168,59 V73 M176,59 V73', INK, 2) +
    fly(182, 112, 0.9) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Tín nhầm ở đâu?', 'where is Tin wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    twig(32, 136, 210, 128) + leaf(112, 128, 0.9) + mantis(118, 110, 0.84) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'hết mồi thì bọ ngựa ra sao?', 'no prey left: what next?', RED),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#f8fafc', LINE, 2, 10, ' class="p4-tile"') +
    lab(101, 38, '3 tổ trứng', '3 egg cases', INK) +
    rect(206, 14, 186, 64, '#f0fdf4', GREEN, 2, 10, ' class="p4-tile"') +
    lab(299, 38, '160 con / tổ', '160 / case', GREEN) +
    rect(8, 88, 186, 64, '#fff7ed', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 112, 'còn sống 5%', '5% survive', AMBER) +
    rect(206, 88, 186, 64, '#f8fafc', LINE, 2, 10, ' class="p4-tile"') +
    lab(299, 112, 'sau 1 tháng?', 'after 1 mo?', INK) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'còn lại mấy con?', 'how many left?', RED),
    274
  );

  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  var figP6 = (function () {
    var rows = [
      ['A', '0', '15%'],
      ['B', '6', '80%'],
      ['C', '1', '65%'],
      ['D', '3', '40%']
    ];
    var s = lab(52, 28, 'Vườn', 'Plot', INK) +
      lab(170, 28, 'Phun/tháng', 'Spray/mo', AMBER) +
      lab(314, 28, 'Cây bụi', 'Shrubs', GREEN) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-plot="' + r[0] + '" data-spray="' + r[1] + '" data-shrub="' + r[2] + '"') +
        same(52, y0 + 37, r[0], INK) +
        same(170, y0 + 37, r[1], INK) +
        same(314, y0 + 37, r[2], INK);
    });
    return card(s + lab(200, 340, 'vườn nào đạt cả hai mức?', 'which plot meets both?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 20, 102, 146, '#1e293b', LINE, 2, 10) + mantis(68, 126, 0.7) +
    rect(128, 20, 102, 146, '#334155', LINE, 2, 10) + dot(179, 44, 11, '#fde047', AMBER, 2) +
    path('M162,56 L152,72 M179,58 V76 M196,56 L206,72', '#fde047', 2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 102, 146, '#f0fdf4', GREEN, 2, 10) +
    leaf(52, 86, 0.65) + leaf(84, 118, 0.65, '#22c55e') + dot(68, 56, 8, '#fb923c', RED, 1.3) +
    rect(128, 20, 102, 146, '#f0fdf4', GREEN, 2, 10) +
    leaf(164, 86, 0.65) + leaf(192, 118, 0.65) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so hai kiểu vườn sao đều?', 'how compare fairly?', BLUE),
    246
  );

  var figA3 = card(
    rect(20, 24, 210, 138, '#f8fafc', LINE, 2, 10) +
    twig(36, 134, 210, 126) + leaf(104, 126, 0.9) + mantis(120, 106, 0.88) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 198, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    238
  );

  var altAmbush = q('Bọ ngựa xanh đứng im trên lá xanh rồi bung hai chân trước có gai chụp con ruồi xám.',
    'A green mantis stays still on green leaves then strikes a grey fly with spiny forelegs.');
  var altWeb = q('Chuỗi thức ăn trong vườn: con ruồi dẫn sang bọ ngựa rồi dẫn sang chim.',
    'Garden food chain: grey fly pointing to green mantis pointing to a bird.');
  var altReal = q('Hai khung số thật: cú chụp mất 60 tới 290 phần nghìn giây; một tổ trứng tới 400 trứng.',
    'Two real-number boxes: strike takes 60 to 290 ms; one egg case holds up to 400 eggs.');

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
    id: 'b8-garden-mantis',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Hệ sinh thái: không rượt đuổi mồi, sao bọ ngựa đứng im ru cả buổi mà vẫn no bụng?',
      'An Ecosystem extension: without chasing prey, how does a garden mantis stay fed by standing still?'),
    terms: [
      q('thích nghi', 'adaptation'),
      q('môi trường sống', 'habitat'),
      q('vật ăn thịt', 'predator'),
      q('con mồi', 'prey'),
      q('chuỗi thức ăn', 'food chain'),
      q('lưới thức ăn', 'food web'),
      q('quần thể', 'population'),
      q('cân bằng', 'balance')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thiên Nhiên Kỳ Diệu', verified: '2027-01-01',
        title: q('Bọ ngựa: đôi mắt và cú chụp mồi', 'The mantis: its eyes and its strike (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=XhKRgF7VooY' },
      { kind: 'video', lang: 'en', source: 'microdominion', verified: '2027-01-01',
        title: q('Bọ ngựa nhìn thế giới ra sao? (tiếng Anh)', 'How does a praying mantis see in 3D?'),
        url: 'https://www.youtube.com/watch?v=8u2kSNxT7y0' }
    ],
    steps: {
      hook: {
        scenario: q('Con ra tưới cây với ngoại, thấy một chiếc lá trên bụi ớt tự nhiên quay đầu nhìn mình. Nhìn kỹ mới biết là con bọ ngựa xanh đứng im cả buổi; một con ruồi đậu gần đó, chớp mắt đã nằm gọn trong hai chân nó.',
          'Watering plants with your grandmother, you see a chilli leaf turn its head at you. It is a green mantis standing still all morning; a fly lands nearby and vanishes into its forelegs in a blink.'),
        prompt: q('Bọ ngựa đứng yên một chỗ, không rượt đuổi như nhiều loài khác; sao nó vẫn bắt được mồi?',
          'A mantis stays in one spot without chasing prey—how does it still catch its meal?'),
        figure: { svg: figHook, alt: q('Bọ ngựa xanh đứng im trên bụi lá xanh gần con ruồi xám, cạnh khung dấu hỏi.', 'A green mantis perched still on green leaves near a grey fly, beside a question mark.') },
        options: [
          { text: q('Nó tiết mùi thơm ngọt thật nồng dụ mọi con ruồi từ xa bay thẳng vô miệng', 'It releases a strong sweet scent that pulls flies straight into its mouth') },
          { text: q('Màu dáng giống lá giúp nó rình sát rồi bung chân có gai chụp rất nhanh', 'Leaf-like colour hides it until spiny forelegs strike fast') },
          { text: q('Nó phóng tơ dính dài ra xa quấn chặt lấy con ruồi giống như con nhện vườn', 'It shoots long sticky silk threads to wrap up passing flies like a spider') }
        ],
        answer: 1,
        reveal: q('Bọ ngựa săn kiểu rình mồi: màu và dáng giống lá cành nên mồi không nhận ra; khi mồi vô tầm, hai mắt đoán khoảng cách và hai chân trước có gai chụp cực nhanh.',
          'A mantis is an ambush hunter: leaf-like colour hides it until prey gets close, big eyes judge distance, and spiny forelegs strike in a flash.')
      },
      explore: {
        intro: q('Con bọ ngựa mẫu bắt 5 con mồi một ngày ở trò 1 là tình huống giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The sample mantis catching 5 prey a day in game 1 is a supposed model. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'b8-garden-mantis/lab',
        tasks: [
          { id: 'b8bu-t1', auto: true, text: q('Mở Bọ ngựa no hay đói? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Well-fed or hungry mantis? Get 4 cases right on the first guess.') },
          { id: 'b8bu-t2', auto: true, text: q('Mở Bộ phận nào đang làm việc? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which body part is at work? Get 4 cases right on the first guess.') },
          { id: 'b8bu-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm bọ ngựa bắt được nhiều hơn, ít hơn hay vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes mean more prey, fewer prey, or the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cách rình mồi và thích nghi của bọ ngựa', 'Ambush hunting and adaptation'),
            items: [
              { svg: figHook, alt: altAmbush,
                text: q('Màu và dáng bọ ngựa giống lá hoặc cành nơi nó đứng, một kiểu **thích nghi** với **môi trường sống**.', 'Its colour and shape match leaves or twigs—a clear **adaptation** to its **habitat**.') },
              { svg: figAmbush, alt: altAmbush,
                text: q('Nó đứng im hoặc đung đưa nhẹ như lá gặp gió để **con mồi** không nhận ra mà bay lại gần.', 'It stays still or sways gently like a leaf in breeze so **prey** comes close.') },
              { svg: figAmbush, alt: altAmbush,
                text: q('Hai mắt to đoán khoảng cách rồi hai chân trước có gai bung ra kẹp gọn trong chớp mắt.', 'Two big eyes gauge distance before spiny forelegs shoot out and clamp shut in a flash.') },
              { svg: figWeb, alt: altWeb,
                text: q('Rình đỡ tốn sức hơn rượt, nhưng phải đứng đúng chỗ; màu tiệp nền còn giúp nó tránh chim.', 'Ambushing saves energy over chasing, yet needs a good perch; blending in also hides it from birds.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Bọ ngựa chắp hai chân là đang cầu nguyện hay ngủ? Không: đó là thế gập chân sẵn sàng chụp mồi.', 'Is a mantis praying or sleeping with folded legs? No: its forelegs are cocked ready to strike.') },
          {
            type: 'check',
            question: mc('b8bu-c1', 'explain',
              q('Giả sử hai con bọ ngựa xanh cùng cỡ: con trên lá xanh bắt 6 con mỗi ngày, con trên tường trắng chỉ bắt 1 con dù mồi bay qua như nhau. Vì sao?',
                'Suppose two identical green mantises wait where equal prey fly past: one on green leaves catches 6 prey a day, one on a white wall catches 1. Why?'),
              [
                [q('Bức tường trắng hấp thụ nắng nóng hơn hẳn tán lá nên bọ ngựa bị mệt và chụp mồi chậm đi', 'The white wall absorbs far more heat than green leaves, tiring the mantis so it strikes slowly'),
                  q('Hai con cùng cỡ, mồi bay qua như nhau. Con thử nhìn chỗ đứng: hai nơi khác nhau rõ nhất ở điểm gì?', 'Same size, same passing prey. Look at where they stand: what differs most?')],
                [q('Trên nền tường trắng thân xanh bị lộ rõ nên con mồi nhận ra từ xa và né đi', 'Against a white wall its green body stands out clearly, so prey spot it and steer away'),
                  q('Thân xanh nổi bật trên tường trắng làm mất lớp nguỵ trang nên mồi thấy mà tránh xa.', 'Green stands out sharply on white, breaking its camouflage so passing prey steer clear.'), true],
                [q('Bề mặt tường sơn quá trơn nên nó phải dồn hết sức bám chân, không rảnh chụp mồi', 'The painted wall is too slippery so it uses all its strength clinging instead of striking'),
                  q('Nó bám tường bằng mấy chân, còn chụp mồi bằng chân nào?', 'Which legs cling to the wall, and which legs do the catching?')],
                [q('Trên tường không có lá non để nó gặm thêm giữa các bữa nên nó yếu sức dần', 'With no tender leaves on the wall to chew between meals, the mantis slowly weakens'),
                  q('Con nhớ lại coi: bọ ngựa ăn gì để sống?', 'Think back: what does a mantis eat to live?')]
              ],
              q('Bọ ngựa xanh cần nền lá xanh để hoà màu vào chỗ đứng. Khi đứng trên tường trắng, thân xanh lộ hẳn ra nên côn trùng bay ngang nhận thấy và né xa.',
                'A green mantis relies on matching green foliage. On a white wall its body stands out sharply, so passing insects spot it and avoid coming close.'),
              { svg: figC1, alt: q('Hai khung: bọ ngựa xanh trên nền xanh bên trái và trên tường trắng bên phải, cạnh dấu hỏi.', 'Two panels: green mantis on green foliage left and on white wall right, beside a question mark.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật và vai trò trong vườn', 'Two real numbers and garden role'),
            items: [
              { svg: figRealNum, alt: altReal,
                text: q('Đo trên một loài bọ ngựa cho thấy một cú chụp mồi chỉ mất 60 tới 290 phần nghìn giây.', 'Measurements show a mantis strike takes only 60 to 290 thousandths of a second.') },
              { svg: figRealNum, alt: altReal,
                text: q('Một tổ trứng bọ ngựa bám trên cành cây có thể chứa tới 400 trứng nhỏ bên trong.', 'A single mantis egg case fixed to a twig can hold up to 400 tiny eggs.') },
              { svg: figWeb, alt: altWeb,
                text: q('Trong vườn, bọ ngựa là **vật ăn thịt** ăn ruồi, bướm, châu chấu, sâu và góp phần giữ **cân bằng**.', 'In a garden, it is a **predator** eating flies, moths, grasshoppers, and caterpillars, aiding **balance**.') },
              { svg: figWeb, alt: altWeb,
                text: q('Nó lại là mồi của chim, nên mỗi **quần thể** là mắt xích trong **chuỗi thức ăn** và **lưới thức ăn**.', 'Birds eat it in turn, so each **population** links into a **food chain** and **food web**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Bọ ngựa có nọc độc? Không: nó không có nọc độc, chỉ có gai sắc ở hai chân trước để giữ mồi.', 'Are mantises venomous? No: they have no venom—only sharp spines on their forelegs to grip prey.') },
          {
            type: 'check',
            question: mc('b8bu-c2', 'real-world',
              q('Giả sử nhóm khoa học muốn biết màu giống nền có giúp bọ ngựa khó bị chim thấy không. Cách thử nào chắc nhất?',
                'Suppose scientists want to test whether matching the background hides mantises from birds. Which test is clearest?'),
              [
                [q('Gắn xen kẽ 20 mẫu giấy xanh, 20 mẫu giấy trắng cùng cỡ trên lá xanh cùng vườn, đếm 7 ngày', 'Put 20 green and 20 white identical paper models alternately in one garden, counting pecks 7 days'),
                  q('Gắn 40 mẫu giống cỡ chia đều 20 xanh, 20 trắng xen kẽ trong cùng vườn rồi đếm 7 ngày mới công bằng.', 'Alternating 20 green and 20 white identical models in the same garden over 7 days isolates colour cleanly.'), true],
                [q('Gắn 20 mẫu giấy xanh ở khu vườn vắng chim và 20 mẫu giấy trắng ở khu vườn nhiều chim rồi đếm vết mổ 7 ngày', 'Place 20 green paper models in a bird-free garden and 20 white paper models in a bird-rich garden for 7 days'),
                  q('Hai khu vườn có số chim khác nhau sẵn thì làm sao biết mẫu bị mổ nhiều là do màu hay do đông chim?', 'If one garden already has far more birds, can you tell colour apart from bird numbers?')],
                [q('Chỉ gắn 1 mẫu giấy xanh và 1 mẫu giấy trắng trên cùng bụi cây rồi theo dõi số vết chim mổ trong 7 ngày', 'Place only 1 green and 1 white paper model on one bush and count bird pecks over 7 days'),
                  q('Chỉ có 1 mẫu mỗi màu thì kết quả có dễ bị ăn may do chim tình cờ đậu gần một mẫu không?', 'With just 1 model per colour, could pure chance skew the outcome?')],
                [q('Đem 20 mẫu xanh và 20 mẫu trắng cho các bạn trong lớp nhìn xem màu nào khó thấy hơn trong 7 ngày', 'Show 20 green and 20 white models to classmates for 7 days and ask which colour looks harder to spot'),
                  q('Mắt bạn học sinh nhìn thấy có thay thế được chuyện chim thật trong vườn mổ hay không?', 'Does asking classmates replace checking what real garden birds actually peck?')]
              ],
              q('Gắn 40 mẫu giấy giống hệt cỡ (20 xanh, 20 trắng) xen kẽ trên lá xanh trong cùng khu vườn rồi đếm số mẫu bị chim mổ suốt 7 ngày giúp giữ cùng số chim, cùng nền lá và đủ nhiều mẫu.',
                'Alternating 20 green and 20 white identical paper models on green leaves in the same garden and counting bird pecks over 7 days keeps bird density and background equal.'),
              { svg: figC2, alt: q('Bụi lá xanh có hai mẫu bọ ngựa màu khác nhau đặt xen kẽ cạnh khung dấu hỏi.', 'Green leaves holding two differently coloured mantis models side by side beside a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Chỉ nhìn, không bắt bọ ngựa: gai ở chân kẹp đau. Không thò tay vô bụi rậm, ra vườn nhớ rủ người lớn đi cùng.',
            'Look only, never catch a mantis: its spiny legs pinch hard. Keep hands out of bushes and garden with an adult.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: màu giống lá, chụp rất nhanh, mắt xích vườn, chỉ nhìn không bắt.', 'Summary: blends with leaves, fast strike, food-web link, look only.') },
        keyPoints: [
          { svg: figAmbush, alt: altAmbush, text: q('Bọ ngựa săn kiểu rình: màu giống lá cành, chụp rất nhanh.', 'Mantises ambush prey: leaf-like camouflage paired with a flash strike.') },
          { svg: figWeb, alt: altWeb, text: q('Bọ ngựa vừa ăn côn trùng vừa là mồi của chim trong vườn.', 'They eat garden insects and serve as prey for birds.') },
          { svg: figRealNum, alt: altReal, text: q('Cú chụp 60–290 phần nghìn giây; tổ chứa tới 400 trứng.', 'Strikes take 60–290 ms; egg cases hold up to 400 eggs.') },
          { svg: figHook, alt: q('Bọ ngựa đứng trên lá xanh: chỉ nhìn, không bắt bằng tay.', 'Green mantis on leaves: look only, never catch by hand.'), text: q('Chỉ nhìn, không bắt vì gai chân kẹp đau; ra vườn cùng người lớn.', 'Look only—spiny legs pinch hard; visit gardens with an adult.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Nối với bài Hệ sinh thái: bọ ngựa là một mắt xích quan trọng trong lưới thức ăn vườn.', 'Links to Ecosystem: mantises form a link inside the garden food web.') },
          { lesson: 'b8-populations-communities', note: q('Nối với bài Quần thể và quần xã: số bọ ngựa đổi theo lượng mồi và vật ăn nó.', 'Links to Populations & communities: mantis numbers track prey and predators.') }
        ]
      },
      practice: {
        questions: [
          mc('b8bu-p1', 'connect',
            q('Nối với bài Hệ sinh thái: con nào dưới đây cũng kiếm ăn bằng cách ngồi rình, để màu da giống chỗ nằm?',
              'Link to Ecosystem: which animal below also hunts by sitting still in ambush with skin matching its perch?'),
            [
              [q('Con thằn lằn bay màu vỏ cây bám im trên thân cây chờ kiến bò ngang qua', 'A bark-coloured flying lizard clinging still on a tree trunk waiting for passing ants'),
                q('Thằn lằn bay tiệp màu vỏ cây, nằm im chờ kiến tới gần rồi mới bắt giống hệt kiểu rình của bọ ngựa.', 'Matching bark colour and sitting still for passing ants is the exact same ambush strategy.'), true],
              [q('Con chim én bay lượn liên tục trên khoảng trời rộng ngoài vườn để đớp muỗi đang bay', 'A swallow swooping nonstop across the wide open sky above the garden to snap flying mosquitoes'),
                q('Lúc kiếm ăn, chim én đang đứng yên hay đang bay?', 'While feeding, is the swallow still or flying?')],
              [q('Đàn kiến nâu đi thành hàng dài khắp mặt đất tìm và tha thức ăn về tổ', 'A column of brown ants marching across the ground hauling food to their nest'),
                q('Lúc kiếm ăn, đàn kiến đang chờ một chỗ hay đang đi?', 'While feeding, are the ants waiting in one spot or walking?')],
              [q('Con bò vàng giống màu đất khô, đi chậm khắp đồng cúi đầu gặm cỏ', 'A yellow cow the colour of dry soil, walking slowly and grazing across the meadow'),
                q('Bò có cần núp để cỏ khỏi chạy mất không?', 'Does a cow need to hide so the grass will not run away?')]
            ],
            q('Con thằn lằn bay có màu da giống vỏ cây, bám im chờ kiến bò ngang giống cách rình tiệp màu của bọ ngựa. Chim én bay rượt, kiến đi kiếm mồi, còn bò gặm cỏ.',
              'The bark-coloured flying lizard sits motionless waiting for ants, matching a mantis’s camouflaged ambush. Swallows chase, ants forage, and cows graze.'),
            { svg: figP1, alt: q('Hai khung trung tính tượng trưng các cách kiếm ăn khác nhau của động vật cạnh dấu hỏi.', 'Two neutral boxes representing different animal feeding styles beside a question mark.') }),
          mc('b8bu-p2', 'find-error',
            q('Bạn Tín nói: “Bọ ngựa là bạn của nhà vườn nên nó biết chừa ong với bọ rùa, chỉ ăn sâu hại thôi.” Bạn Tín nhầm ở đâu?',
              'Tin says: “Mantises are garden friends, so they spare bees and ladybirds and eat only harmful pests.” Where is Tin wrong?'),
            [
              [q('Nhầm vì bọ ngựa chỉ ăn lá non và hút mật hoa trong vườn chứ không bao giờ bắt côn trùng sống', 'Wrong because mantises only chew tender garden leaves and sip nectar, never catching live insects'),
                q('Hàng gai ở hai chân trước dùng để làm gì?', 'What are the spines on its front legs for?')],
              [q('Nhầm vì ong và bọ rùa quá to, quá cứng nên bọ ngựa không khi nào chụp nổi', 'Wrong because bees and ladybirds are far too big and hard for it ever to grab'),
                q('Con so thử: con bọ rùa với con ruồi, con nào to hơn nhiều không?', 'Compare them: is a ladybird really much bigger than a fly?')],
              [q('Nhầm vì nó không phân biệt lợi hại: con gì vừa sức đi ngang đều chụp, kể cả ong, bọ rùa', 'Wrong: it grabs nearly any right-sized insect passing by, including bees and ladybirds'),
                q('Bọ ngựa chỉ góp phần giảm bớt sâu bọ, không biết chừa côn trùng có ích như ong hay bọ rùa.', 'Mantises only reduce some pests—they strike almost any right-sized insect, bees and ladybirds included.'), true],
              [q('Nhầm vì bọ ngựa chỉ săn bắt mồi vào ban đêm nên không bao giờ gặp ong hay bọ rùa', 'Wrong because mantises hunt strictly at night and never cross paths with bees or ladybirds'),
                q('Ở đầu bài con gặp bọ ngựa rình bắt ruồi lúc ban ngày hay ban đêm?', 'Did the mantis at the start of the lesson ambush a fly in daylight or only at night?')]
            ],
            q('Bọ ngựa giúp giảm một phần sâu bọ nhưng không phân biệt được loài có ích hay có hại. Hầu như con côn trùng nào vừa tầm đi ngang, kể cả ong và bọ rùa, nó đều chụp ăn.',
              'Mantises help cut some pests, yet cannot tell helpful from harmful insects. Almost any right-sized insect passing by—including bees and ladybirds—gets caught.'),
            { svg: figP2, alt: q('Bọ ngựa xanh nhìn sang con ong vàng sọc đen và con ruồi xám cạnh khung dấu hỏi.', 'Green mantis facing a yellow-and-black bee and a grey fly beside a question mark.') }),
          mc('b8bu-p3', 'what-if',
            q('Giả sử chủ vườn phun thuốc trừ sâu diệt hết côn trùng nhỏ trong cả khu vườn. Bọ ngựa còn sống ở đó dễ ra sao?',
              'Suppose a gardener sprays pesticide that wipes out all small insects across the garden. What likely happens to surviving mantises?'),
            [
              [q('Chúng chuyển sang gặm lá rau xanh quanh bụi cây trong vườn nên vẫn sống khoẻ và sinh sôi bình thường', 'They switch to chewing green vegetable leaves across the garden and keep living and breeding normally'),
                q('Con nhớ lại coi: bọ ngựa xếp vào nhóm ăn gì trong lưới thức ăn?', 'Think back: which feeding group is the mantis in within the food web?')],
              [q('Chúng ngủ yên suốt nhiều tháng chờ côn trùng quay lại rồi mới đi kiếm mồi', 'They sleep quietly for months until insects return'),
                q('Trong mấy tháng đó, chúng lấy năng lượng từ đâu?', 'During those months, where would their energy come from?')],
              [q('Chúng tăng số lượng nhanh hơn vì không còn côn trùng nào tranh chỗ đậu', 'Their numbers grow faster because no other insects compete for perches'),
                q('Với bọ ngựa, côn trùng nhỏ là bạn tranh chỗ hay là gì khác?', 'To a mantis, are small insects rivals for space or something else?')],
              [q('Thiếu nguồn mồi nên chúng bị đói, phải bỏ đi nơi khác hoặc chết dần làm số lượng giảm', 'Without prey they starve, move elsewhere, or die off, causing their population to drop'),
                q('Mất sạch con mồi trong chuỗi thức ăn thì vật ăn thịt bị thiếu thức ăn và giảm số lượng.', 'When prey vanish from the food chain, predators run short of food and decline.'), true]
            ],
            q('Bọ ngựa là vật ăn thịt sống nhờ côn trùng nhỏ. Khi thuốc trừ sâu diệt hết mồi trong vườn, chúng bị đói, phải bỏ đi nơi khác hoặc chết dần nên quần thể giảm mạnh.',
              'Mantises are predators depending on small insects. When pesticides remove their prey, they starve, leave, or die off, causing their population to fall.'),
            { svg: figP3, alt: q('Bọ ngựa xanh đứng một mình trên cành lá trống vắng không còn côn trùng cạnh dấu hỏi.', 'A green mantis alone on empty green leaves with no insects nearby beside a question mark.') }),
          {
            id: 'b8bu-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử vườn có 3 tổ trứng bọ ngựa, mỗi tổ nở 160 con. Sau 1 tháng chỉ còn 5% số con sống sót. Còn lại mấy con?',
              'Suppose a garden has 3 mantis egg cases, each hatching 160 young. After 1 month only 5% survive. How many remain?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu: 3 tổ trứng, 160 con mỗi tổ, còn sống 5%, hỏi sau 1 tháng còn mấy con.', 'Four tiles: 3 egg cases, 160 per case, 5% survive, asking how many left after 1 month.') },
            answer: 24, tolerance: 0, unit: q('con', 'mantises'),
            commonErrors: [
              { value: 8, feedback: q('Con đã tính cho mấy tổ trứng rồi?', 'How many egg cases have you counted so far?') },
              { value: 456, feedback: q('Số này là số con còn lại hay số con đã mất?', 'Is this the number left or the number lost?') },
              { value: 96, feedback: q('Phần trăm nghĩa là lấy mấy phần trong một trăm phần?', 'What does percent mean: how many parts out of a hundred?') }
            ],
            wrongFeedback: q('Cả vườn lúc đầu nở ra bao nhiêu con, và phần sống sót là mấy phần trong số đó?', 'How many hatch in the whole garden at first, and what share of them survives?'),
            hint: q('Tính số con nở ra trong cả vườn trước, rồi mới lấy phần trăm của số nào?', 'Find the total hatched in the garden first; then take the percentage of which number?'),
            explain: q('Tổng số bọ ngựa con nở ra: 3 × 160 = 480 con. Số con còn sống sau 1 tháng: 480 × 5% = 24 con.',
              'Total hatched: 3 × 160 = 480. Surviving after 1 month: 480 × 5% = 24 mantises.')
          },
          {
            id: 'b8bu-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng một lần bắt mồi của bọ ngựa theo đúng thứ tự xảy ra.',
              'Put these 5 stages of a mantis catching prey in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Bọ ngựa đứng im trên cành lá', 'The mantis waits still on a leafy twig') },
              { text: q('Con ruồi đậu xuống gần đó', 'A fly lands nearby on the plant') },
              { text: q('Bọ ngựa quay đầu nhắm khoảng cách', 'The mantis turns its head to gauge distance') },
              { text: q('Hai chân trước bung ra kẹp lại', 'Both spiny forelegs shoot out and clamp shut') },
              { text: q('Con ruồi nằm gọn giữa hai chân', 'The fly is held tightly between both forelegs') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Bọ ngựa đứng im trên cành lá, con ruồi đậu xuống gần đó, bọ ngựa quay đầu nhắm khoảng cách, hai chân trước bung ra kẹp lại rồi giữ gọn con ruồi.',
              'The mantis waits still, a fly lands nearby, it gauges distance, its forelegs strike and clamp, and the fly is caught.')
          },
          mc('b8bu-p6', 'real-world',
            q('Bảng bốn vườn giả sử: phun 0 tới 6 lần mỗi tháng, cây bụi 15 tới 80%. Nhóm bảo vệ cần chỗ gắn tổ trứng phun không quá 1 lần, cây bụi ít nhất 50%. Chọn vườn nào?',
              'Four supposed plots: spray 0 to 6 times per month, shrubs 15 to 80%. Conservationists need at most 1 spray and at least 50% shrubs for egg cases. Which plot?'),
            [
              [q('Vườn A, vì phun thuốc ít nhất bảng, 0 lần mỗi tháng', 'Plot A, because it sprays least in the table, 0 times per month'),
                q('Vườn A không phun thuốc, nhưng cây bụi 15% có đạt mức ít nhất 50% không?', 'Plot A sprays 0 times, yet does 15% shrub cover reach at least 50%?')],
              [q('Vườn B, vì diện tích cây bụi che phủ cao nhất bảng tới tận 80% mặt đất', 'Plot B, because its shrub cover is the highest in the whole table at 80%'),
                q('Vườn B nhiều cây bụi 80%, nhưng phun 6 lần mỗi tháng có đạt mức không quá 1 lần không?', 'Plot B has 80% shrubs, yet do 6 sprays per month stay at or below 1?')],
              [q('Vườn C, vì chỉ phun 1 lần mỗi tháng và có 65% cây bụi che phủ', 'Plot C, because it sprays 1 time per month with 65% shrub cover'),
                q('Cả hai yêu cầu đều đạt: phun đúng 1 lần và cây bụi hơn một nửa mặt đất.', 'Both needs are met: just 1 spray and shrubs over more than half the ground.'), true],
              [q('Vườn D, vì cả 3 lần phun và 40% cây bụi đều nằm ở mức giữa bảng', 'Plot D, since 3 sprays and 40% shrubs both sit near the middle'),
                q('So 3 với 1 lần phun và 40% với 50% cây bụi: vườn D có đạt yêu cầu cột nào không?', 'Compare 3 against 1 spray and 40% against 50% shrubs: does Plot D pass either?')]
            ],
            q('Vườn A quá ít cây bụi (15%), vườn B phun quá nhiều (6 lần), vườn D trượt cả hai (3 lần; 40%). Chỉ vườn C (1 lần; 65%) đạt cả hai mức.',
              'Plot A lacks shrubs (15%), Plot B sprays too much (6 times), and Plot D misses both (3 times; 40%). Only Plot C (1 time; 65%) meets both.'),
            { svg: figP6, alt: q('Bảng bốn khu vườn giả sử A, B, C, D với số lần phun thuốc mỗi tháng và phần trăm cây bụi che.', 'Table of four supposed plots A, B, C, D showing monthly sprays and percent shrub cover.') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử về vườn cải và cách đếm bọ ngựa, cùng một tình huống an toàn thực tế.',
          'Two supposed scenarios on vegetable beds and counting mantises, plus one real-life safety moment.'),
        questions: [
          mc('b8bu-a1', 'real-world',
            q('Giả sử hai luống cải trồng cùng ngày: luống trái nhiều bọ ngựa, luống phải vắng hẳn từ hôm gắn đèn sáng cả đêm kế bên. Nghi gì và kiểm sao?',
              'Suppose two same-age cabbage beds differ: left has many mantises, right has none since an all-night lamp was added beside it. Suspect what and test how?'),
            [
              [q('Nghi luống phải thiếu phân bón; bón thêm phân cho luống phải rồi đếm 1 buổi sáng sau 3 tuần liền', 'Suspect low fertiliser on the right bed; add extra fertiliser and count on 1 single morning after 3 weeks'),
                q('Luống phải vắng bọ ngựa từ khi có thay đổi gì?', 'What changed just when the right bed emptied?')],
              [q('Nghi đèn đêm làm lộ mồi; tắt đèn 3 tuần, bật lại 3 tuần, đếm cả hai luống cùng giờ sáng', 'Suspect night light; turn off 3 weeks, on 3 weeks, count both beds same morning hour'),
                q('Tắt đèn 3 tuần rồi bật lại 3 tuần và đếm cùng giờ sáng ở cả hai luống giúp kiểm chứng rõ tác động đèn đêm.', 'Switching the lamp off for 3 weeks then on for 3 weeks while counting both beds each morning isolates the light cleanly.'), true],
              [q('Nghi luống phải nhiều gió; bắt bọ ngựa từ luống trái sang luống phải 3 tuần', 'Suspect wind; catch mantises from left bed and move them right for 3 weeks'),
                q('Dời bọ ngựa sang rồi, con có biết thêm vì sao luống phải vắng không?', 'After moving them, would you know why the right bed was empty?')],
              [q('Nghi giống cải khác nhau; nhổ bỏ hết luống phải trồng lại trong 3 tuần mà vẫn để đèn sáng đêm', 'Suspect different seeds; pull out the right bed and replant for 3 weeks while leaving the lamp on'),
                q('Trồng lại mà chỗ đó vẫn y như cũ thì con tách được nguyên nhân nào?', 'If the spot stays as it was after replanting, which cause have you separated?')]
            ],
            q('Đèn sáng cả đêm có thể làm chim, dơi dễ thấy bọ ngựa hoặc kéo côn trùng dồn sang chỗ khác. Tắt đèn 3 tuần rồi bật lại 3 tuần, đếm bọ ngựa cùng giờ mỗi sáng ở cả hai luống để kiểm chứng.',
              'All-night light can expose mantises to predators or shift insects away. Turning the lamp off for 3 weeks then back on for 3 weeks while counting both beds at the same morning hour tests it cleanly.'),
            { svg: figA1, alt: q('Hai luống ban đêm: luống trái tối có bọ ngựa, luống phải có bóng đèn vàng sáng và vắng bọ ngựa, cạnh dấu hỏi.', 'Two night beds: dark left bed with a mantis, lit right bed under a yellow lamp with none, beside a question mark.') }),
          mc('b8bu-a2', 'real-world',
            q('Giả sử lớp con muốn biết vườn trồng nhiều loại cây có nhiều bọ ngựa hơn vườn trồng 1 loại không. So sao cho công bằng?',
              'Suppose your class wants to test whether multi-crop gardens have more mantises than 1-crop gardens. How compare fairly?'),
            [
              [q('Chọn 1 luống nhiều loại ở góc râm mát và 1 luống 1 loại ngoài nắng gắt, đếm 1 buổi sáng rồi kết luận luôn', 'Pick 1 multi-crop bed in cool shade and 1 single-crop bed in harsh sun, count on 1 morning and conclude right away'),
                q('Khác nắng bóng và chỉ đếm 1 cặp luống 1 buổi thì làm sao chắc khác biệt là do số loại cây?', 'Different sun exposure and just 1 pair counted once mix weather with plant variety.')],
              [q('Chọn 5 cặp luống nhưng luống 1 loại được phun thuốc đều còn luống nhiều loại thì không phun', 'Pick 5 pairs where 1-crop beds get sprayed regularly while multi-crop beds stay unsprayed'),
                q('Khác chuyện phun thuốc trừ sâu thì lượng bọ ngựa đã lệch sẵn, sao so riêng số loại cây được?', 'Spraying only one side skews mantis counts—what must stay identical across both sides?')],
              [q('Chọn 5 cặp luống cùng cỡ, mỗi sáng bắt hết bọ ngựa bỏ vô hũ để đếm suốt 6 tuần', 'Pick 5 pairs of equal beds and catch all mantises in jars each morning to count for 6 weeks'),
                q('Bắt hết bỏ hũ thì số bọ ngựa hôm sau trong luống có còn như cũ không?', 'If you jar them all, is the number in the bed next day still the same?')],
              [q('Chọn 5 cặp luống cùng cỡ, cùng tuổi, không phun thuốc; đếm cùng giờ sáng 6 tuần, chỉ nhìn', 'Pick 5 matched unsprayed pairs; count same morning hour for 6 weeks, looking only'),
                q('Giữ cùng cỡ, cùng tuổi cây, không phun thuốc ở 5 cặp luống và chỉ nhìn đếm suốt 6 tuần mới công bằng.', 'Matching size, plant age, and no sprays across 5 pairs with look-only counts for 6 weeks is fair and safe.'), true]
            ],
            q('Chọn 5 cặp luống cùng cỡ, cùng tuổi cây, không phun thuốc; đếm cùng giờ sáng suốt 6 tuần và chỉ nhìn không bắt giúp giữ mọi yếu tố khác giống nhau và an toàn.',
              'Comparing 5 matched pairs of same-sized, same-age unsprayed beds at the same morning hour for 6 weeks—looking only—keeps the test fair and safe.'),
            { svg: figA2, alt: q('Hai khung vườn: bên trái trồng nhiều loại lá và hoa, bên phải chỉ một loại lá, cạnh dấu hỏi.', 'Two garden panels: multi-plant left with varied leaves and flowers, single-plant right, beside a question mark.') }),
          {
            id: 'b8bu-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ thấy con bọ ngựa giơ hai chân trước lên, tính lấy tay chộp bỏ vô hộp đem khoe. Con nói gì và làm gì?',
              'Your younger sibling sees a mantis raise its forelegs and reaches to grab it into a box to show off. What do you say and do?'),
            figure: { svg: figA3, alt: q('Bọ ngựa xanh đứng trên cành lá trên nền trung tính cạnh khung dấu hỏi.', 'A green mantis perched on a leafy twig on a neutral card beside a question mark.') },
            points: [
              q('Giữ tay em lại ngay, không cho chộp bắt con bọ ngựa.', 'Hold your sibling’s hand back right away from grabbing it.'),
              q('Giải thích nó không có nọc nhưng gai chân kẹp đau và dễ làm nó bị thương.', 'Explain it has no venom, yet spiny legs pinch hard and grabbing hurts it.'),
              q('Rủ em đứng nhìn từ xa, chụp hình rồi để nó ở lại trong vườn.', 'Invite your sibling to watch, take a photo, and leave it in the garden.')
            ],
            model: q('Em khoan đã, để mình nắm tay em nha! Bọ ngựa tuy không có nọc độc nhưng hai chân trước có gai sắc kẹp đau lắm, mà chộp bỏ hộp cũng làm nó bị thương nữa. Tụi mình đứng nhìn từ xa, chụp tấm hình rồi để nó ở lại vườn rình mồi nha.',
              'Hold on—let me hold your hand! Mantises have no venom, yet their spiny forelegs pinch hard, and stuffing one in a box can hurt it. Let us watch from a step back, snap a photo, and leave it in the garden.'),
            explain: q('Câu trả lời tốt ngăn tay em kịp lúc, nói rõ bọ ngựa không có nọc nhưng gai chân kẹp đau và dễ bị thương nếu bắt, rồi rủ em chỉ đứng nhìn, chụp hình để nó lại vườn.',
              'A strong answer holds the sibling back, notes spiny legs pinch hard and grabbing harms the mantis, and suggests watching, taking a photo, and leaving it in the garden.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (làm trong sân hay phòng khách): cắt 10 con bọ ngựa giấy cùng cỡ, 5 con tô giống màu chỗ gắn (lá cây hoặc khăn trải bàn), 5 con tô màu khác hẳn; nhờ người lớn gắn khắp một khoảng 2 m; mời từng người trong nhà tìm trong 30 giây, ghi tìm được mấy con mỗi màu; làm với 3 người, kẻ bảng; viết 2 câu: màu nào bị tìm thấy ít hơn, và chuyện đó giúp bọ ngựa thế nào.',
          'At-home task (in the yard or living room): cut 10 same-sized paper mantises—colour 5 to match the spot (leaves or tablecloth) and 5 in a contrasting colour; ask an adult to place them across a 2 m area; let each family member search for 30 s and record how many of each colour they spot; repeat with 3 people in a table; write 2 sentences: which colour was spotted less, and how that helps a mantis.')
      },
      review: {
        cards: [
          { id: 'b8bu-r1', front: q('Không rượt đuổi mồi, bọ ngựa bắt mồi bằng cách nào?', 'Without chasing prey, how does a mantis catch food?'),
            back: q('Màu và dáng giống lá cành giúp nó rình sát; hai mắt to đoán khoảng cách rồi chân trước có gai chụp cực nhanh.', 'Leaf-like camouflage lets it ambush closely; big eyes gauge distance before spiny forelegs strike in a flash.') },
          { id: 'b8bu-r2', front: q('Bọ ngựa chắp hai chân trước lại có phải đang cầu nguyện hay ngủ không?', 'When a mantis folds its forelegs, is it praying or sleeping?'),
            back: q('Không: đó là thế gập hai chân trước có gai sẵn sàng bung ra chụp con mồi đi ngang.', 'No: its spiny forelegs are folded and cocked ready to snap out at passing prey.') },
          { id: 'b8bu-r3', front: q('Bọ ngựa giữ vai trò gì trong lưới thức ăn của khu vườn?', 'What role does a mantis play in a garden food web?'),
            back: q('Nó là vật ăn thịt ăn ruồi, bướm, châu chấu, sâu và lại là thức ăn của chim, góp phần giữ cân bằng.', 'It is a predator eating flies, moths, grasshoppers, and caterpillars, while serving as food for birds.') },
          { id: 'b8bu-r4', front: q('Hai con số thật về cú chụp mồi và tổ trứng bọ ngựa là gì?', 'What are two real numbers about mantis strikes and egg cases?'),
            back: q('Một cú chụp mồi chỉ mất 60 tới 290 phần nghìn giây; một tổ trứng có thể chứa tới 400 trứng.', 'One strike takes only 60 to 290 thousandths of a second; one egg case can hold up to 400 eggs.') },
          { id: 'b8bu-r5', front: q('Khi gặp bọ ngựa ngoài vườn cần nhớ quy tắc an toàn nào?', 'What safety rule should you follow when spotting a mantis?'),
            back: q('Chỉ nhìn, không bắt vì gai ở chân kẹp đau; không thò tay vô bụi rậm và ra vườn cùng người lớn.', 'Look only—never catch it because spiny legs pinch hard; keep hands out of bushes and go with an adult.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
