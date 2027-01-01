/* b8-rooster-crow — Gà gáy lúc trời còn tối: sao nó biết sắp sáng?
 * Bài mở rộng của phần Môi trường và các nhân tố sinh thái (KHTN 8).
 * Nguồn tham khảo (ngày đọc 2026-12-31):
 * - Shimmura & Yoshimura 2013, Current Biology,
 *   https://www.cell.com/current-biology/fulltext/S0960-9822(13)00186-3 [trích]:
 *   12 giờ sáng và 12 giờ mờ thì gà gáy khoảng 2 giờ trước khi đèn sáng;
 *   để mờ suốt thì vẫn gáy theo nhịp 23,7 giờ (4 con), nhịp này mờ dần về sau;
 *   tiếng gáy là lời báo giữ chỗ.
 * - Shimmura, Ohashi, Yoshimura 2015, Scientific Reports,
 *   https://www.nature.com/articles/srep11683 [trích]:
 *   ba nhóm, mỗi nhóm 4 con trống; con đứng đầu gáy trước trong 97,6% buổi sáng,
 *   các con sau nối theo đúng thứ bậc; đem con đứng đầu đi thì con thứ hai gáy trước (92,7%).
 * - Vì sao thế nhỉ, https://www.youtube.com/watch?v=JAwV5SRR8MY
 *   [đọc gần trọn lời thoại, tiếng Việt]: đồng hồ trong người gà, thí nghiệm phòng mờ,
 *   thứ tự gáy trong đàn.
 * - Common Q&A, https://www.youtube.com/watch?v=jUDH5Dehn_Q
 *   [đọc gần trọn lời thoại, tiếng Anh]: kể lại hai nghiên cứu trên, nhấn mạnh gà gáy trước khi có nắng.
 * Mọi con số khác trong trò chơi và bài tập là số giả sử để minh hoạ.
 * Hình vẽ SVG do tác giả tự vẽ mới hoàn toàn, không dùng lại hình ngoài.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-rooster-crow/lab'].model.draw;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (giờ|phút|ngày|tuần|hồi|con|nhà|m|câu|lần|buổi)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (AM|PM|h|min|days?|weeks?|crows?|birds?|roosters?|houses?|m|cases?|times?|hours?|sentences?|mornings?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || D.INK, anchor: anchor });
  }
  function same(x, y, txt, fill, size) {
    var v = nbVi(txt);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || D.INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || D.BLUE, w || 5); }

  /* ---------- Hook & Teaching Figures (all 400px wide via card(), font-size >= 22) ---------- */
  var figHook = card(
    D.nightSky(16, 18, 214, 146, 198, 46, 13) +
    D.rect(16, 128, 214, 36, '#334155', null, 0, 6) +
    D.clockFace(54, 54, 20, 4, D.AMBER) +
    D.rooster(118, 118, 0.92, { crowing: true }) +
    D.rooster(196, 122, 0.72, { flip: true }) +
    go(236, 92, 266, 92, D.BLUE, 5) +
    D.rect(272, 26, 112, 130, '#f8fafc', D.SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(328, 106, '?', D.RED, 40) +
    lab(200, 204, 'tối đen: sao biết sáng?', 'pitch dark: how know?', D.RED),
    244
  );

  var figBodyClock = card(
    D.nightSky(16, 18, 368, 146, 344, 48, 14) +
    D.rect(16, 128, 368, 36, '#334155', null, 0, 6) +
    D.rooster(190, 118, 1.25, { crowing: true, clock: true }) +
    lab(200, 204, 'nhịp ngày đêm trong người', 'inner day-night rhythm', D.BLUE),
    244
  );

  var figLightReset = card(
    D.daySky(16, 18, 368, 146, 76, 52, 16) +
    D.rect(16, 128, 368, 36, '#dcfce7', null, 0, 6) +
    go(108, 60, 202, 94, D.AMBER, 4.5) +
    D.rooster(252, 118, 1.2, { clock: true }) +
    lab(200, 204, 'ánh sáng chỉnh nhịp mỗi ngày', 'daylight resets rhythm daily', D.AMBER),
    244
  );

  var figTerritory = card(
    D.daySky(16, 18, 368, 146, 200, 46, 13) +
    D.rect(16, 128, 368, 36, '#dcfce7', null, 0, 6) +
    D.path('M200,90 V148', D.WOOD, 5, ' stroke-linecap="round"') +
    D.rooster(96, 118, 1.0, { crowing: true }) +
    D.rooster(304, 118, 1.0, { flip: true, crowing: true }) +
    lab(200, 204, 'gáy báo chỗ đã có chủ', 'crowing claims the yard', D.GREEN),
    244
  );

  var figRank = card(
    D.nightSky(16, 18, 368, 146, 352, 46, 12) +
    D.rect(16, 128, 368, 36, '#334155', null, 0, 6) +
    D.rooster(78, 116, 1.0, { crowing: true }) +
    D.rooster(172, 122, 0.85, {}) +
    D.rooster(250, 124, 0.8, {}) +
    D.rooster(324, 126, 0.75, {}) +
    same(78, 48, '1', D.SUN, 22) +
    same(172, 48, '2', '#e2e8f0', 22) +
    same(250, 48, '3', '#e2e8f0', 22) +
    same(324, 48, '4', '#e2e8f0', 22) +
    lab(200, 204, 'con đầu đàn gáy trước', 'top rooster crows first', D.BLUE),
    244
  );

  /* figRealNum: height 208, box1 y=62 h=58 text y=86; box2 y=132 h=58 text y=154 */
  var figRealNum = card(
    lab(200, 28, 'Số đo ở Nhật (2013 & 2015)', 'Japan studies (2013 & 2015)', D.INK) +
    D.rect(12, 62, 376, 58, '#eff6ff', D.BLUE, 2, 10) +
    lab(200, 86, '12 h sáng/mờ: sớm ~2 h', '12 h light/dim: ~2 h early', D.BLUE) +
    D.rect(12, 132, 376, 58, '#f0fdf4', D.GREEN, 2, 10) +
    lab(200, 154, '4 trống: đầu ~98/100 sáng', '4 birds: top ~98/100', D.GREEN),
    208
  );

  var figAdapt = card(
    D.daySky(16, 18, 368, 146, 66, 46, 13) +
    D.rect(16, 128, 368, 36, '#dcfce7', null, 0, 6) +
    D.rooster(124, 118, 1.0, { crowing: true, clock: true }) +
    D.hen(232, 124, 0.88, true) +
    D.hen(312, 124, 0.84, true) +
    lab(200, 204, 'giữ thứ bậc, bớt đánh nhau', 'keeps rank, avoids fights', D.GREEN),
    244
  );

  var figSummary = card(
    D.nightSky(16, 18, 168, 112, 156, 42, 11) +
    D.rooster(88, 96, 0.82, { crowing: true, clock: true }) +
    D.daySky(216, 18, 168, 112, 354, 42, 11) +
    D.rooster(284, 96, 0.82, { clock: true }) +
    D.path('M200,144 V256', '#cbd5e1', 2) +
    lab(100, 168, 'nhịp cơ thể', 'inner rhythm', D.BLUE) +
    lab(300, 168, 'ánh sáng', 'daylight', D.AMBER) +
    lab(100, 224, 'gáy giữ chỗ', 'claims space', D.GREEN) +
    lab(300, 224, 'thứ bậc đàn', 'flock rank', D.RED),
    264
  );

  /* ---------- Question Figures (strictly NEUTRAL, NO bodyClock, NO leaked answers) ---------- */
  var figC1 = card(
    D.rect(16, 20, 154, 136, '#ffffff', D.LINE, 2, 10) +
    D.clockFace(66, 72, 22, 5, D.LINE) +
    D.lampBulb(130, 68, 0.9, true) +
    lab(93, 114, '5 giờ', '5 AM', D.INK) +
    go(176, 88, 214, 88, D.BLUE, 5) +
    D.rect(222, 20, 162, 136, '#ffffff', D.LINE, 2, 10) +
    D.clockFace(272, 64, 20, 8, D.LINE) +
    D.lampBulb(338, 60, 0.85, true) +
    lab(303, 114, '8 giờ', '8 AM', D.INK) +
    lab(200, 198, 'sáng đầu gáy lúc nào?', 'first morning crow?', D.BLUE),
    238
  );

  var figC2 = card(
    D.nightSky(16, 20, 168, 136, 48, 46, 11) +
    D.rooster(102, 112, 0.82, { crowing: true }) +
    D.daySky(216, 20, 168, 136, 352, 46, 11) +
    D.rooster(296, 112, 0.82, { crowing: true }) +
    lab(200, 198, 'ghi sao cho chắc đủ giờ?', 'how record all hours?', D.BLUE),
    238
  );

  var figP1 = card(
    D.rect(16, 20, 214, 144, '#ffffff', D.LINE, 2, 10) +
    D.lampBulb(58, 56, 0.8, true) +
    D.path('M138,38 L130,58 M154,38 L146,58 M170,38 L162,58', '#0284c7', 2.6, ' stroke-linecap="round"') +
    D.path('M36,118 H84 M42,132 H90', D.SLATE, 2.8, ' stroke-linecap="round"') +
    D.rooster(174, 126, 0.68, { flip: true, crowing: true }) +
    D.rect(246, 34, 138, 116, '#f8fafc', D.SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 104, '?', D.RED, 38) +
    lab(200, 204, 'thứ nào là hữu sinh?', 'which one is biotic?', D.BLUE),
    244
  );

  var figP2 = card(
    D.rect(16, 20, 214, 144, '#cbd5e1', D.LINE, 2, 10) +
    D.rooster(92, 118, 0.88, { crowing: true }) +
    D.clockFace(184, 68, 22, 4, D.LINE) +
    D.rect(246, 34, 138, 116, '#f8fafc', D.SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 104, '?', D.RED, 38) +
    lab(200, 204, 'phòng mờ: Khoa đúng không?', 'dim room: is Khoa right?', D.RED),
    244
  );

  var figP3 = card(
    D.rect(16, 20, 96, 140, '#ffffff', D.SLATE, 2, 10, ' stroke-dasharray="5 4"') +
    D.rooster(60, 112, 0.68, {}) +
    same(64, 50, '1', D.LINE, 22) +
    go(118, 90, 148, 90, D.SLATE, 4) +
    D.rect(154, 20, 230, 140, '#ffffff', D.LINE, 2, 10) +
    D.rooster(196, 114, 0.68, {}) +
    D.rooster(268, 116, 0.64, {}) +
    D.rooster(338, 118, 0.6, {}) +
    same(196, 50, '2', D.LINE, 22) +
    same(268, 50, '3', D.LINE, 22) +
    same(338, 50, '4', D.LINE, 22) +
    lab(200, 200, 'đưa con 1 đi: sáng mai sao?', 'move bird 1: what next?', D.RED),
    240
  );

  var figP4 = card(
    D.rect(8, 14, 186, 64, '#e0f2fe', D.BLUE, 2, 10, ' class="p4-tile"') +
    lab(101, 38, 'Con 1: 25', 'Bird 1: 25', D.BLUE) +
    D.rect(206, 14, 186, 64, '#dcfce7', D.GREEN, 2, 10, ' class="p4-tile"') +
    lab(299, 38, 'đàn 4 trống', '4 roosters', D.GREEN) +
    D.rect(8, 88, 186, 64, '#f1f5f9', D.SLATE, 2, 10, ' class="p4-tile"') +
    lab(101, 112, 'kém nhau 5', 'each −5', D.SLATE) +
    D.rect(206, 88, 186, 64, '#fef3c7', D.AMBER, 2, 10, ' class="p4-tile"') +
    lab(299, 112, 'gần sáng', 'near dawn', D.AMBER) +
    D.rect(156, 162, 88, 44, '#f8fafc', D.SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', D.RED, 30) +
    lab(200, 236, 'cả đàn gáy bao nhiêu hồi?', 'how many crows in total?', D.RED),
    274
  );

  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = '';
    xs.forEach(function (cx, i) {
      s += D.rect(cx - 27, 74, 54, 62, '#dbeafe', D.BLUE, 2.5, 10) + same(cx, 114, String(i + 1), D.BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, D.LINE, 3.5);
    });
    return card(s, 176);
  })();

  var figP6 = (function () {
    var rows = [
      ['A', '5 m', '6 giờ', '6 h'],
      ['B', '40 m', '1 giờ', '1 h'],
      ['C', '35 m', '5 giờ', '5 h'],
      ['D', '12 m', '4 giờ', '4 h']
    ];
    var s = lab(54, 28, 'Chỗ', 'Spot', D.INK) +
      lab(184, 28, 'Cách nhà', 'Distance', D.BLUE) +
      lab(324, 28, 'Nắng', 'Sun', D.AMBER) +
      D.path('M4,62 H396', D.SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += D.rect(4, y0, 392, 58, '#ffffff', '#cbd5e1', 1.4, 6) +
        same(54, y0 + 37, r[0], D.INK) +
        same(184, y0 + 37, r[1], D.INK) +
        lab(324, y0 + 24, r[2], r[3], D.INK);
    });
    return card(s + lab(200, 340, 'chỗ nào hợp cả hai mức?', 'which spot fits both?', D.BLUE), 380);
  })();

  var figA1 = card(
    D.nightSky(16, 20, 168, 136, 48, 44, 10) +
    D.rooster(100, 114, 0.78, {}) +
    D.nightSky(216, 20, 168, 136, 248, 44, 10) +
    D.lampBulb(352, 48, 0.9, true) +
    D.rooster(296, 114, 0.78, { crowing: true }) +
    lab(100, 198, 'nhà trái', 'left house', D.INK) +
    lab(300, 198, 'nhà phải?', 'right house?', D.RED),
    238
  );

  var figA2 = card(
    D.daySky(16, 20, 214, 144, 194, 46, 12) +
    D.rect(16, 128, 214, 36, '#dcfce7', null, 0, 6) +
    D.rect(32, 82, 34, 46, '#475569', D.LINE, 1.8, 6) +
    D.dot(49, 106, 9, '#94a3b8', D.LINE) +
    D.crowArcs(72, 102, 0.78, 1) +
    D.rooster(162, 116, 0.85, { flip: true }) +
    D.rect(246, 34, 138, 116, '#f8fafc', D.SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 104, '?', D.RED, 38) +
    lab(200, 204, 'so sao cho công bằng?', 'how compare fairly?', D.BLUE),
    244
  );

  var figA3 = card(
    D.nightSky(16, 20, 152, 136, 48, 46, 10) +
    D.rooster(92, 112, 0.8, { crowing: true }) +
    go(176, 88, 214, 88, D.SLATE, 5) +
    D.daySky(222, 20, 162, 136, 303, 76, 18) +
    lab(200, 198, 'gà gáy làm mặt trời mọc?', 'crowing makes sun rise?', D.BLUE),
    238
  );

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
    id: 'b8-rooster-crow',
    version: 1,
    minutes: 30,
    summary: q(
      'Bài mở rộng Nhân tố sinh thái: trời còn tối đen chưa có tia nắng nào mà gà trống đã gáy vang. Nhịp nào bên trong giúp nó biết sắp sáng?',
      'An extension on Ecological factors: in pitch darkness before any sunlight appears, the rooster already crows. What inner rhythm tells it dawn is near?'
    ),
    terms: [
      q('nhịp ngày đêm', 'day-night rhythm'),
      q('đồng hồ sinh học', 'biological clock'),
      q('nhân tố vô sinh', 'abiotic factor'),
      q('nhân tố hữu sinh', 'biotic factor'),
      q('ánh sáng', 'light'),
      q('môi trường', 'environment'),
      q('quần thể', 'population'),
      q('cạnh tranh', 'competition'),
      q('thích nghi', 'adaptation')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Vì sao thế nhỉ', verified: '2027-01-01', title: q('Đồng hồ trong người con gà trống', 'The clock inside a rooster (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=JAwV5SRR8MY' },
      { kind: 'video', lang: 'en', source: 'Common Q&A', verified: '2027-01-01', title: q('Gà gáy không phải vì thấy mặt trời (tiếng Anh)', 'Why do roosters crow? The real reason is not the sun'), url: 'https://www.youtube.com/watch?v=jUDH5Dehn_Q' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Con ngủ lại nhà nội. Bốn giờ sáng, ngoài sân tối thui, con gà trống đã "ò ó o" vang cả xóm. Một lát sau mấy con khác gáy nối theo, rồi tới gà nhà bên. Con vén màn nhìn ra: chưa có một chút nắng nào.',
          'You stay over at Grandma’s house. At 4 AM, the yard is pitch dark, yet the rooster already crows across the lane. Soon other roosters join in, then the neighbour’s birds. You peek outside: not a ray of sunlight yet.'
        ),
        prompt: q(
          'Trời còn tối đen, chưa có nắng. Theo con, sao con gà trống biết sắp sáng để gáy?',
          'It is still pitch dark with no sunlight. How do you think the rooster knows dawn is near?'
        ),
        figure: {
          svg: figHook,
          alt: q('Bốn giờ sáng ngoài sân còn tối đen có trăng khuyết, hai con gà trống đứng gáy bên cạnh khung dấu hỏi.', 'At 4 AM in a dark yard under a crescent moon, two roosters stand crowing beside a question mark box.')
        },
        options: [
          { text: q('Trong người nó có nhịp ngày đêm đánh thức trước lúc sáng', 'A built-in day-night rhythm wakes it before dawn') },
          { text: q('Mắt gà nhìn thấy mặt trời từ dưới chân trời trước người rất lâu', 'Rooster eyes see the sun below the horizon long before people do') },
          { text: q('Nó nghe tiếng xe ngoài đường chạy sớm nên biết đã tới giờ gáy', 'It hears early traffic on the road and knows it is time to crow') }
        ],
        answer: 0,
        reveal: q(
          'Trong cơ thể gà trống có một nhịp ngày đêm, gọi là đồng hồ sinh học. Nhịp này đánh thức nó gáy trước khi thấy tia nắng đầu tiên.',
          'Inside a rooster is a day-night rhythm called a biological clock. It wakes the bird to crow before the first ray of sunlight arrives.'
        )
      },
      explore: {
        intro: q(
          'Đàn gà mẫu và các tình huống ở trò 1 đều là giả sử (tiếng gáy đầu tiên lúc 4 giờ sáng). Con đoán trước rồi mới thấy kết quả; chỉ lần đoán đầu mỗi câu được tính.',
          'The sample flock and cases in game 1 are supposed models (first crow at 4 AM). Guess first before seeing the result; only the first guess counts.'
        ),
        widget: 'b8-rooster-crow/lab',
        tasks: [
          { id: 'b8ki-t1', auto: true, text: q('Ở trò “Gáy sớm hơn hay trễ hơn?”, con đoán đúng ngay lần đầu ở 4 câu.', 'In “Crowing earlier or later?”, get 4 cases right on the first guess.') },
          { id: 'b8ki-t2', auto: true, text: q('Ở trò “Dấu này nói gì?”, con đoán đúng ngay lần đầu ở 4 câu.', 'In “What does this clue say?”, get 4 cases right on the first guess.') },
          { id: 'b8ki-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm gà gáy sớm hơn, trễ hơn, hay gần như vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes shift crowing earlier, later, or leave it about the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao gà gáy khi trời còn tối và vì sao gáy cả ban ngày?', 'Why do roosters crow in the dark and also during the day?'),
            items: [
              {
                svg: figBodyClock,
                alt: q('Gà trống gáy trong đêm tối, trên thân vẽ vòng tròn cam tượng trưng đồng hồ sinh học.', 'A rooster crows at night with an orange circle on its body representing its biological clock.'),
                text: q('Trong cơ thể gà có **nhịp ngày đêm** (**đồng hồ sinh học**), đánh thức gà gáy trước khi thấy nắng.', 'Inside a rooster is a **day-night rhythm** (**biological clock**) that wakes it to crow before sunrise.')
              },
              {
                svg: figLightReset,
                alt: q('Mặt trời chiếu tia sáng xuống con gà trống có vòng tròn cam trên thân.', 'The sun shines rays onto a rooster with an orange clock circle on its body.'),
                text: q('**Ánh sáng** ban ngày là một **nhân tố vô sinh**, mỗi ngày chỉnh lại nhịp ấy cho khớp mặt trời.', 'Daylight is an **abiotic factor** that resets that inner rhythm each day to match the sun.')
              },
              {
                svg: figTerritory,
                alt: q('Hai con gà trống hai bên hàng rào gáy vang đáp lại nhau vào ban ngày.', 'Two roosters on opposite sides of a fence crow back and forth in daylight.'),
                text: q('Tiếng gáy báo chỗ đã có chủ, nên ban ngày gà cũng gáy khi nghe con khác hay có chuyện lạ.', 'Crowing claims a space, so roosters also crow by day when hearing rivals or noticing odd events.')
              },
              {
                svg: figRank,
                alt: q('Bốn con gà trống đánh số 1 đến 4 trong đêm, con số 1 cất tiếng gáy trước.', 'Four roosters numbered 1 to 4 at night, with rooster 1 crowing first.'),
                text: q('Trong đàn nhỏ, gà trống có thứ bậc: con đứng đầu thường gáy trước, các con đứng sau nối theo.', 'In a small flock, roosters keep a rank: the top rooster crows first and lower birds follow.')
              }
            ]
          },
          {
            type: 'check',
            question: mc('b8ki-c1', 'predict',
              q('Giả sử đàn gà quen trại bật đèn lúc 5 giờ sáng, được chở qua trại mới bật đèn lúc 8 giờ sáng. Sáng đầu tiên ở trại mới, đàn gà dễ gáy lúc nào?',
                'Suppose a flock used to lights at 5 AM moves to a new farm where lights turn on at 8 AM. On the first morning there, when will it likely crow?'),
              [
                [q('Khoảng 6 giờ sáng, vì đèn mới bật trễ thêm 3 giờ nên gà đổi giờ ngay lập tức', 'Around 6 AM, since the new light is 3 hours later so birds shift at once'),
                  q('Nhịp ngày đêm nằm sẵn bên trong cơ thể gà, nó có đổi kịp ngay trong đêm đầu tiên không?', 'The day-night rhythm sits inside the bird; can it shift completely on the very first night?')],
                [q('Vẫn quanh 3 giờ sáng, vì nhịp trong người gà chưa kịp chỉnh theo giờ đèn mới', 'Still around 3 AM, since its inner rhythm has not yet adjusted to the new light'),
                  q('Nhịp trong người gà cần thời gian mới khớp dần với giờ ánh sáng mới.', 'The inner rhythm takes time to settle into the new lighting schedule.'), true],
                [q('Đúng 8 giờ sáng, vì gà chỉ cất tiếng khi thấy bóng đèn trong chuồng bật sáng', 'Right at 8 AM, since roosters only crow once the coop lamp switches on'),
                  q('Ở trại cũ đèn bật lúc 5 giờ, gà đã gáy từ lúc đèn bật hay trước đó?', 'At the old farm with lights at 5 AM, did it crow at 5 AM or earlier?')],
                [q('Không gáy suốt sáng đầu tiên, vì lạ chuồng nên đồng hồ trong người ngừng hẳn', 'No crowing the first morning, since a new coop stops its inner clock completely'),
                  q('Đổi chỗ có làm nhịp ngày đêm trong cơ thể sinh vật dừng lại hẳn không?', 'Does moving to a new place stop a living body’s day-night rhythm altogether?')]
              ],
              q('Đàn gà vẫn giữ nhịp cũ từ trại bật đèn 5 giờ nên sáng đầu tiên vẫn gáy khoảng 3 giờ. Ánh sáng mới cần nhiều ngày mới chỉnh nhịp này dịch sang giờ mới.',
                'The flock keeps its old rhythm from the 5 AM farm, so on the first morning it still crows around 3 AM. The new light takes several days to shift the rhythm.'),
              { svg: figC1, alt: q('Trại cũ bật đèn 5 giờ, mũi tên sang trại mới bật đèn 8 giờ, kèm câu hỏi sáng đầu tiên gáy lúc nào.', 'Old farm with light at 5 AM, arrow to new farm with light at 8 AM, asking when it crows on the first morning.') })
          },
          {
            type: 'check',
            question: mc('b8ki-c2', 'real-world',
              q('Giả sử nhóm con muốn biết trong một ngày đêm, đàn gà gáy nhiều nhất vào giờ nào. Cách nào cho kết quả chắc chắn nhất?',
                'Suppose your group wants to know which hour of a full day-night cycle the flock crows most. Which method is most reliable?'),
              [
                [q('Chỉ dậy nghe từ 4 tới 6 giờ sáng suốt 5 ngày rồi ghi số hồi gáy', 'Wake up from 4 to 6 AM for 5 days and count the crows then'),
                  q('Nếu chỉ nghe từ 4 tới 6 giờ sáng, con có biết ban ngày và đầu đêm gà gáy bao nhiêu hồi không?', 'If you listen only from 4 to 6 AM, how would you know how much they crow at other hours?')],
                [q('Nghe đủ cả ngày lẫn đêm nhưng chỉ làm gọn trong đúng 1 ngày', 'Listen through day and night, but only for 1 single day'),
                  q('Nếu đúng hôm đó có mưa lớn hay xe lạ ghé sân, số liệu 1 ngày có đại diện được không?', 'If rain or a strange car happens on that 1 day, would one day represent a normal pattern?')],
                [q('Hỏi 3 nhà hàng xóm quanh xóm xem mọi người nhớ gà gáy lúc nào', 'Ask 3 neighbours around the lane when they recall hearing the roosters'),
                  q('Trí nhớ của mỗi nhà lúc thức lúc ngủ có đếm chính xác từng giờ được không?', 'Can neighbours’ memories while awake or asleep count every hour accurately?')],
                [q('Đặt máy ghi âm suốt 24 giờ trong 5 ngày rồi đếm số hồi từng giờ', 'Run an audio recorder for 24 hours over 5 days and count each hour'),
                  q('Ghi đủ 24 giờ và lặp lại 5 ngày vừa không bỏ sót giờ nào vừa tránh lệ thuộc 1 ngày lạ.', 'Recording all 24 hours across 5 days avoids missing hours or relying on 1 unusual day.'), true]
              ],
              q('Muốn so tất cả các giờ trong ngày đêm thì phải thu đủ 24 giờ, không chỉ nghe sáng sớm. Lặp lại trong 5 ngày giúp loại bớt sai lệch của một ngày bất thường.',
                'Comparing every hour requires full 24-hour coverage rather than dawn alone. Repeating over 5 days smooths out any single unusual day.'),
              { svg: figC2, alt: q('Hai khung đêm và ngày đều có gà trống gáy, kèm câu hỏi cách ghi cho chắc đủ giờ.', 'Night and day frames both showing a crowing rooster, asking how to record all hours reliably.') })
          },
          {
            type: 'chain',
            title: q('Số đo thật ở Nhật và ý nghĩa với đàn gà', 'Real measurements in Japan and why they matter'),
            items: [
              {
                svg: figRealNum,
                alt: q('Hai khung số liệu nghiên cứu ở Nhật năm 2013 và 2015 về giờ gáy và thứ bậc.', 'Two data boxes from the 2013 and 2015 Japan studies on crowing timing and flock rank.'),
                text: q('Đo ở Nhật (2013): phòng 12 giờ sáng và 12 giờ mờ, gà gáy khoảng 2 giờ trước khi đèn sáng.', 'Japan study (2013): with 12 hours light and 12 hours dim, roosters crowed about 2 hours before light.')
              },
              {
                svg: figRank,
                alt: q('Nhóm bốn con gà trống theo thứ bậc, con đứng đầu cất tiếng gáy trước.', 'A group of four roosters in rank order, with the top rooster crowing first.'),
                text: q('Đo ở Nhật (2015): nhóm 4 con trống, gần 98 trên 100 buổi sáng con đứng đầu gáy trước.', 'Japan study (2015): in 4-rooster groups, the top rooster crowed first on nearly 98 of 100 mornings.')
              },
              {
                svg: figAdapt,
                alt: q('Con gà trống có đồng hồ sinh học đứng gáy cạnh hai con gà mái trong sân ban ngày.', 'A rooster with its biological clock crows beside two hens in a daytime yard.'),
                text: q('Gáy theo nhịp và thứ bậc là cách **thích nghi** với **môi trường**, bớt **cạnh tranh** đánh nhau trong **quần thể**.', 'Crowing by rhythm and rank is an **adaptation** to the **environment** that lowers **competition** in the **population**.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Gà thấy nắng rồi mới gáy? Không: nhịp trong người đánh thức gà gáy từ lúc trời còn tối đen.',
              'Do roosters wait for sunlight to crow? No: their inner rhythm wakes them to crow while it is still pitch dark.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Gà trống chỉ gáy buổi sáng? Không: ban ngày gà vẫn gáy để giữ chỗ, đáp con khác hay khi có chuyện lạ.',
              'Do roosters crow only in the morning? No: they also crow by day to claim space, answer rivals or react to odd events.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Không thò tay vô chuồng bắt gà trống, nó có thể mổ và đá bằng cựa; chạm vô gà hay chuồng xong thì rửa tay bằng xà phòng.',
              'Never reach into a coop to grab a rooster, as it can peck or strike with spurs; wash your hands with soap after touching birds or coops.')
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Hai khung tóm tắt gà trống gáy lúc đêm có đồng hồ sinh học và ban ngày dưới nắng, cùng bốn ý chính.', 'Two summary scenes of a rooster crowing at night with its inner clock and by day under sunlight, with four key ideas.')
        },
        keyPoints: [
          { svg: figBodyClock, alt: q('Gà trống gáy trong đêm tối với đồng hồ sinh học trên thân.', 'A rooster crowing at night with a biological clock on its body.'), text: q('Nhịp ngày đêm đánh thức gà trống gáy trước khi thấy nắng.', 'An inner day-night rhythm wakes roosters to crow before sunrise.') },
          { svg: figLightReset, alt: q('Ánh sáng mặt trời chiếu tới gà trống để chỉnh nhịp ngày đêm.', 'Sunlight reaching a rooster to reset its day-night rhythm.'), text: q('Ánh sáng là nhân tố vô sinh chỉnh nhịp gà khớp mặt trời.', 'Daylight is an abiotic factor keeping the rhythm matched to dawn.') },
          { svg: figTerritory, alt: q('Hai con gà trống hai bên hàng rào gáy đáp lại nhau.', 'Two roosters on opposite sides of a fence crowing back and forth.'), text: q('Tiếng gáy báo giữ chỗ nên ban ngày gà vẫn gáy.', 'Crowing signals territory, so roosters also crow during the day.') },
          { svg: figRank, alt: q('Bốn con gà trống theo thứ bậc từ 1 đến 4.', 'Four roosters in rank order from 1 to 4.'), text: q('Trong đàn, con đứng đầu gáy trước, con sau nối theo.', 'In a group, the top rooster crows first and others follow.') }
        ],
        links: [
          { lesson: 'b8-ecological-factors', note: q('Ôn lại nhân tố vô sinh như ánh sáng và nhân tố hữu sinh tác động lên sinh vật.', 'Review abiotic factors like light and biotic factors acting on organisms.') },
          { lesson: 'b8-populations-communities', note: q('Xem thêm cách các cá thể cùng loài trong quần thể tương tác và giữ thứ bậc.', 'See how individuals of one species interact and keep order inside a population.') }
        ]
      },
      practice: {
        questions: [
          mc('b8ki-p1', 'connect',
            q('Nối với bài Nhân tố sinh thái. Quanh con gà trống đầu xóm có 4 thứ: đèn sân, mưa trên mái tôn, gió lạnh và con gà trống nhà bên. Thứ nào là nhân tố hữu sinh?',
              'Link to Ecological factors. Around the corner rooster are 4 things: a yard lamp, rain on a tin roof, cold wind, and a neighbour’s rooster. Which is a biotic factor?'),
            [
              [q('Con gà trống nhà bên, vì đó là sinh vật sống tác động tới nó', 'The neighbour’s rooster, as it is a living organism acting on it'),
                q('Gà trống nhà bên là sinh vật sống gáy đáp lại nên thuộc nhân tố hữu sinh.', 'The neighbour’s rooster is a living organism crowing back, so it is a biotic factor.'), true],
              [q('Ánh đèn sân rọi sáng vào ban đêm quanh khu vực chuồng gà', 'The yard lamp shining at night right around the chicken coop'),
                q('Ánh đèn sân có phải là một sinh vật sống không con?', 'Is a yard lamp a living organism?')],
              [q('Tiếng mưa rơi rào rào trên mái tôn mỗi khi trời chuyển mưa', 'The sound of rain falling on the tin roof whenever it rains'),
                q('Nước mưa và tiếng mưa thuộc phần sống hay phần không sống của môi trường?', 'Do rain and its sound belong to the living or non-living part of the environment?')],
              [q('Gió lạnh thổi qua khoảng sân vào những buổi gần sáng', 'The cold wind blowing across the yard during pre-dawn hours'),
                q('Gió là không khí chuyển động; nó là sinh vật sống hay nhân tố vô sinh?', 'Wind is moving air; is it a living thing or an abiotic factor?')]
            ],
            q('Nhân tố hữu sinh là các sinh vật khác tác động lên cơ thể đang xét. Đèn, mưa và gió đều là yếu tố không sống nên thuộc nhân tố vô sinh.',
              'Biotic factors are other living organisms affecting the bird. The lamp, rain and wind are non-living, so they are abiotic factors.'),
            { svg: figP1, alt: q('Khung trung tính vẽ bóng đèn, hạt mưa, luồng gió và con gà trống nhà bên, cùng khung dấu hỏi.', 'Neutral panel showing a lamp, raindrops, wind lines and a neighbour’s rooster beside a question mark box.') }),
          mc('b8ki-p2', 'find-error',
            q('Bạn Khoa nói: "Để gà trong phòng lúc nào cũng mờ mờ như nhau, không có bình minh, thì nó hết biết giờ, gáy lộn xộn ngay từ ngày đầu." Khoa sai ở đâu?',
              'Khoa says: "Put a rooster in a room that stays equally dim all the time with no dawn, and it loses track of time and crows at random from the first day." Where is Khoa wrong?'),
            [
              [q('Trong phòng mờ suốt ngày đêm, gà trống sẽ ngủ luôn và không gáy tiếng nào nữa', 'In a steady dim room, a rooster stays asleep and never crows at all'),
                q('Không có ánh sáng mới bật lên, nhịp bên trong cơ thể gà có tắt hẳn không?', 'Without a new sunrise, does the inner rhythm inside the rooster shut off completely?')],
              [q('Trong phòng mờ, gà vẫn giữ đúng từng phút 24 giờ mãi mãi không bao giờ lệch đi', 'In a dim room, it keeps an exact 24-hour cycle forever without ever drifting'),
                q('Không có ánh sáng chỉnh lại mỗi ngày thì nhịp bên trong có giữ y nguyên mãi được không?', 'Without daily light to reset it, can the inner rhythm stay unchanged forever?')],
              [q('Gà vẫn gáy theo nhịp gần 24 giờ nhờ đồng hồ trong người, sau nhiều ngày mới mờ dần', 'It still crows on a near-24-hour inner rhythm and fades only after many days'),
                q('Nhịp ngày đêm nằm sẵn trong cơ thể nên không mất ngay ngày đầu mà chỉ mờ dần sau nhiều ngày.', 'The day-night rhythm is built in, so it persists at first and fades only after many days.'), true],
              [q('Gà chỉ gáy lộn xộn khi bị nuôi chung đàn, còn nuôi một mình thì luôn gáy đúng giờ', 'It crows at random only in a group, whereas alone it always crows on time'),
                q('Việc giữ nhịp gần 24 giờ trong phòng mờ đến từ đồng hồ trong người hay do nuôi một mình?', 'Does the near-24-hour rhythm in dim light come from an inner clock or from being alone?')]
            ],
            q('Thí nghiệm ở Nhật (2013) cho thấy trong phòng mờ suốt ngày đêm, gà vẫn gáy theo nhịp khoảng 23,7 giờ vì nhịp nằm trong cơ thể. Thiếu ánh sáng chỉnh lại, sau nhiều ngày nhịp mới mờ dần.',
              'The 2013 Japan study found that in constant dim light, roosters still crow on a rhythm of about 23.7 hours because the clock is internal. Without light to reset it, the rhythm fades only after many days.'),
            { svg: figP2, alt: q('Con gà trống trong phòng mờ đều có chiếc đồng hồ, bên cạnh là khung dấu hỏi.', 'A rooster in a steady dim room with a clock beside a question mark box.') }),
          mc('b8ki-p3', 'what-if',
            q('Giả sử trong nhóm 4 con gà trống, người nuôi đem con đứng đầu qua chuồng khác ở xa. Sáng hôm sau chuyện gì dễ xảy ra nhất?',
              'Suppose in a group of 4 roosters, the keeper moves the top rooster to a faraway coop. What is most likely to happen the next morning?'),
            [
              [q('Cả 3 con ở lại đều im lặng suốt buổi sáng vì không có con đầu đàn mở tiếng', 'All 3 remaining roosters stay silent all morning without the leader to start'),
                q('Các con đứng sau có đồng hồ sinh học trong người và biết gáy không con?', 'Do the lower-ranked roosters also have their own inner clock and ability to crow?')],
              [q('Con đứng thứ 2 cất tiếng gáy trước, rồi 2 con còn lại gáy nối theo', 'The 2nd rooster crows first, and the other 2 roosters follow after it'),
                q('Khi con đứng đầu đi vắng, con đứng thứ 2 lập tức lên gáy mở đầu theo thứ bậc.', 'When the top rooster is removed, the 2nd rooster takes the lead according to rank.'), true],
              [q('Cả 3 con gáy cùng một lúc ngay lập tức nên không còn thứ tự nào nữa', 'All 3 crow at the exact same instant so no order remains in the group'),
                q('Giữa 3 con ở lại (con 2, con 3 và con 4), chúng có sẵn thứ bậc từ trước không?', 'Among the 3 remaining birds (2, 3 and 4), did they already have a rank order?')],
              [q('Con đứng cuối cùng sẽ gáy trước để giành ngay chỗ đứng đầu của cả đàn', 'The lowest-ranked rooster crows first to grab the top spot right away'),
                q('Con cuối hàng có hay gáy trước những con đứng trên nó không?', 'Does the lowest-ranked rooster usually crow before those above it?')]
            ],
            q('Nghiên cứu ở Nhật (2015) cho thấy khi tách con đứng đầu đi, con đứng thứ 2 lên gáy trước trong hơn 92% buổi sáng. Thứ bậc trong nhóm vẫn được giữ theo đúng hàng lối.',
              'The 2015 Japan study showed that when the top rooster is removed, the 2nd-ranked bird crows first on over 92% of mornings. The group keeps its rank order.'),
            { svg: figP3, alt: q('Con gà trống số 1 bị tách khỏi nhóm còn lại gồm con 2, 3, 4, kèm câu hỏi sáng mai ra sao.', 'Rooster 1 separated from the remaining group of roosters 2, 3 and 4, asking what happens next morning.') }),
          {
            id: 'b8ki-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử trước khi trời sáng, con đứng đầu gáy 25 hồi, mỗi con đứng sau gáy ít hơn con ngay trước nó 5 hồi; đàn có 4 con trống. Cả đàn gáy bao nhiêu hồi?',
              'Suppose before dawn the top rooster crows 25 times, and each lower rooster crows 5 fewer times than the one ahead of it; the flock has 4 roosters. How many crows in total?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu giả sử: con 1 gáy 25 hồi, đàn 4 trống, mỗi con sau kém 5 hồi, trước lúc sáng, kèm ô dấu hỏi.', 'Four supposed data tiles: bird 1 crows 25, 4 roosters, each next minus 5, before dawn, plus a question mark.') },
            unit: q('hồi', 'crows'),
            answer: 70, tolerance: 0,
            commonErrors: [
              { value: 100, feedback: q('Con đang tính cả 4 con đều gáy 25 hồi rồi. Đề nói mỗi con đứng sau gáy ít hơn con trước bao nhiêu hồi?', 'You counted 25 crows for all 4 birds. How many fewer crows does each next rooster make?') },
              { value: 45, feedback: q('45 mới là tổng của 3 con đứng sau thôi. Con đã cộng thêm số hồi của con đứng đầu chưa?', '45 is only the sum of the 3 lower roosters. Did you add the top rooster’s crows too?') },
              { value: 95, feedback: q('Con mới bớt 5 một lần từ 100. Có phải mỗi con đứng sau đều ít hơn con ngay trước nó 5 hồi không?', 'You subtracted 5 only once from 100. Does each next rooster crow 5 fewer than the one right before it?') }
            ],
            hint: q('Con viết lần lượt số hồi của từng con trong 4 con trước, rồi mới cộng cả 4 số lại nhé.', 'Write down the crow count for each of the 4 roosters in order first, then add all 4 numbers.'),
            wrongFeedback: q('Con kiểm lại số hồi của từng con đứng thứ 1, 2, 3, 4 xem đã giảm đều 5 hồi mỗi bậc chưa?', 'Check each rooster’s count for positions 1, 2, 3 and 4 — does each step drop by 5?'),
            explain: q('Số hồi của 4 con lần lượt là 25, 20, 15 và 10 hồi. Cộng lại: 25 + 20 + 15 + 10 = 70 hồi.', 'The 4 roosters crow 25, 20, 15 and 10 times in order. Adding them gives 25 + 20 + 15 + 10 = 70 crows.')
          },
          {
            id: 'b8ki-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng sau theo đúng trình tự từ đêm tới sáng ở một đàn gà.',
              'Put these 5 stages in the right order from night to morning in a flock of chickens.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Trời tối, cả đàn gà lên chỗ ngủ trên sào', 'Night falls and the whole flock settles on the perch to sleep') },
              { text: q('Gần sáng, nhịp trong người làm con đứng đầu tỉnh dậy', 'Near dawn, its inner rhythm wakes the top rooster up') },
              { text: q('Con đứng đầu cất tiếng gáy khi sân còn tối đen', 'The top rooster crows while the yard is still pitch dark') },
              { text: q('Các con trống đứng sau lần lượt gáy nối theo', 'The lower-ranked roosters crow in turn after it') },
              { text: q('Mặt trời lên sáng rõ, cả đàn xuống sân kiếm ăn', 'The sun rises brightly and the flock comes down to forage') }
            ],
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: q('Đàn gà ngủ từ tối, nhịp ngày đêm đánh thức con đứng đầu. Nó gáy khi sân còn tối đen, các con sau gáy nối theo. Mặt trời lên thì cả đàn xuống sân kiếm ăn.', 'The flock sleeps from nightfall, then the day-night rhythm wakes the top rooster. It crows while the yard is still pitch dark, the others follow, and at sunrise the whole flock comes down to feed.')
          },
          mc('b8ki-p6', 'real-world',
            q('Giả sử bảng ghi 4 chỗ đặt chuồng: cách 5 tới 40 m, nắng 1 tới 6 giờ mỗi ngày. Nội cần cách hàng xóm ít nhất 30 m và nắng ít nhất 4 giờ. Chọn chỗ nào?',
              'Suppose the table lists 4 coop spots: 5 to 40 m away, 1 to 6 hours of sun daily. Grandma needs at least 30 m from neighbours and 4 hours of sun. Which spot?'),
            [
              [q('Chỗ A, vì có tới 6 giờ nắng mỗi ngày nên chuồng khô ráo nhất', 'Spot A, because 6 hours of daily sun keeps the coop driest'),
                q('Chỗ A đủ nắng, nhưng cách nhà hàng xóm 5 m có đạt mức ít nhất 30 m không?', 'Spot A has plenty of sun, but is 5 m from neighbours at least 30 m?')],
              [q('Chỗ B, vì cách nhà hàng xóm tới 40 m nên đỡ ồn nhất', 'Spot B, because 40 m from neighbours is the quietest'),
                q('Chỗ B đủ xa, nhưng chỉ có 1 giờ nắng thì có đạt mức ít nhất 4 giờ không?', 'Spot B is far enough, but does just 1 hour of sun meet the 4-hour need?')],
              [q('Chỗ D, vì có đủ 4 giờ nắng và cũng cách nhà hàng xóm 12 m', 'Spot D, because it gets the full 4 hours of sun and is also 12 m from the neighbour'),
                q('Chỗ D đủ 4 giờ nắng, còn khoảng cách 12 m so với mốc 30 m thì sao?', 'Spot D meets 4 hours of sun, but how does 12 m compare with 30 m?')],
              [q('Chỗ C, vì vừa cách 35 m đủ xa vừa có 5 giờ nắng mỗi ngày', 'Spot C, because it is 35 m away and gets 5 hours of daily sun'),
                q('Chỉ có chỗ C thoả cả hai điều kiện: 35 m lớn hơn 30 m và 5 giờ lớn hơn 4 giờ.', 'Only Spot C meets both rules: 35 m is over 30 m and 5 hours is over 4 hours.'), true]
            ],
            q('Kiểm từng chỗ: A và D quá gần nhà hàng xóm (5 m và 12 m đều dưới 30 m); B quá ít nắng (1 giờ dưới 4 giờ). Chỉ có C (35 m và 5 giờ) đạt cả hai mức.',
              'Checking each spot: A and D are too close (5 m and 12 m are under 30 m); B has too little sun (1 hour is under 4 hours). Only C (35 m and 5 hours) meets both.'),
            { svg: figP6, alt: q('Bảng 4 chỗ A, B, C, D với khoảng cách tới nhà hàng xóm từ 5 tới 40 m và số giờ nắng từ 1 tới 6 giờ.', 'Table of 4 spots A, B, C, D with distance 5 to 40 m and daily sun 1 to 6 hours.') })
        ]
      },
      apply: {
        intro: q('Con dùng những điều vừa học để gỡ rối các tình huống giả sử quanh chuồng gà và giải thích cho em nhỏ.',
          'Use what you have learned to solve supposed puzzles around chicken coops and explain clearly to a younger sibling.'),
        questions: [
          mc('b8ki-a1', 'real-world',
            q('Giả sử hai nhà cạnh nhau, mỗi nhà ba con trống. Nhà trái gáy gần sáng; nhà phải từ tuần có đèn đường rọi thẳng chuồng thì gáy từ 1 giờ khuya. Nghi gì, kiểm sao?',
              'Suppose two neighbouring houses each keep three roosters. The left crows near dawn; the right crows from 1 AM since a new streetlight shone on its coop. What to suspect and test?'),
            [
              [q('Nghi ánh đèn ban đêm; che phía có đèn 1 tuần, giữ nguyên mọi thứ khác rồi so giờ gáy đầu tiên', 'Suspect night light; block the lamp side for 1 week, keep all else the same and compare first crow'),
                q('Chỉ đổi đúng phía bị đèn rọi và theo dõi 1 tuần giúp kiểm rõ có phải ánh đèn gây ra không.', 'Changing only the lamp side and tracking for 1 week tests cleanly whether the light caused it.'), true],
              [q('Nghi thức ăn ở nhà phải; đổi cám, che đèn và đổi luôn chuồng cùng lúc trong 1 đêm để xem kết quả', 'Suspect feed on the right; swap feed, block the lamp and move the coop in 1 night to check'),
                q('Nếu đổi tới 3 thứ cùng một lúc, sáng mai con có biết thứ nào thật sự làm giờ gáy thay đổi không?', 'If you change 3 things at once, how will you know which one actually changed the crowing time?')],
              [q('Nghi nhà phải có 3 con nên gáy sớm hơn; tách bớt 2 con đi rồi nghe thử đúng 1 sáng hôm sau', 'Suspect 3 roosters crow earlier; remove 2 birds and listen for just 1 morning after'),
                q('Nhà trái cũng có đúng 3 con gà trống mà vẫn gáy gần sáng; vậy số lượng 3 con có phải điểm khác biệt không?', 'The left house also has 3 roosters yet crows near dawn; is having 3 birds the difference?')],
              [q('Nghi gà nhà phải bị lạc nhịp vĩnh viễn; không cần thử gì vì đèn đường không tác động tới nhịp gà', 'Suspect a permanent drift; no test is needed since streetlights cannot affect a rooster’s rhythm'),
                q('Chưa thử gì mà đã chốt thì có chắc không? Hai nhà khác nhau ở điểm nào?', 'Can you be sure without testing anything? What differs between the two homes?')]
            ],
            q('Hai nhà giống nhau về số gà, chỉ khác ngọn đèn đường mới rọi thẳng vô chuồng nhà phải. Che phía có đèn suốt 1 tuần và giữ nguyên mọi thứ khác là cách kiểm một biến công bằng.',
              'Both houses have 3 roosters and differ mainly by the new streetlight shining into the right coop. Blocking that light for 1 week while keeping everything else unchanged is a fair one-variable test.'),
            { svg: figA1, alt: q('Hai chuồng gà đêm tối: nhà trái không có đèn, nhà phải có bóng đèn sáng rọi thẳng vô chuồng.', 'Two night coops: left house dark, right house with a bright lamp shining straight in.') }),
          mc('b8ki-a2', 'real-world',
            q('Giả sử nhóm con muốn thử xem nghe tiếng gà lạ có làm con trống nhà mình gáy thêm không. Cách so nào công bằng nhất?',
              'Suppose your group wants to test whether hearing a strange rooster makes your own rooster crow more. Which comparison is fairest?'),
            [
              [q('Phát tiếng gà gáy lúc 4 giờ sáng và phát tiếng mưa lúc 3 giờ chiều rồi so số hồi gáy của 2 lần thử', 'Play rooster crows at 4 AM and rain sound at 3 PM, then compare the crow counts of the 2 trials'),
                q('Lúc 4 giờ sáng gà vốn tự gáy rất nhiều; đổi luôn giờ thử có làm phép so bị lệch không?', 'At 4 AM a rooster naturally crows a lot; changing the time of day makes which factor unfair?')],
              [q('Đặt loa sát chuồng khi phát tiếng gà lạ và đặt xa 10 m khi phát tiếng mưa rồi đếm số hồi gáy', 'Put the speaker close for strange crows and 10 m away for rain sound, then count the crows'),
                q('Nếu độ to và khoảng cách loa khác nhau, con có biết gà phản ứng vì tiếng gà lạ hay vì loa to hơn không?', 'If speaker distance and loudness differ, could the bird react to loudness instead of the rooster call?')],
              [q('Cùng 1 con gà, 3 giờ chiều, cùng chỗ và độ to loa; xen kẽ 5 lần tiếng gà lạ và mưa, đếm 10 phút', 'Same 1 rooster at 3 PM, same speaker spot and volume; alternate 5 trials of crow and rain, count 10 min'),
                q('Giữ nguyên con gà, giờ thử, vị trí loa và độ to, chỉ đổi đúng âm thanh và lặp 5 lần giúp so công bằng.', 'Keeping bird, time, speaker spot and volume fixed while alternating 5 trials of each sound makes it fair.'), true],
              [q('Chỉ phát tiếng gà lạ đúng 1 lần lúc 3 giờ chiều, không cần tiếng đối chứng, hễ gà gáy là chốt ngay', 'Play the strange rooster clip 1 time at 3 PM with no control sound, and conclude right away if it crows'),
                q('Nếu không có tiếng khác để so và chỉ thử 1 lần, làm sao biết gà gáy vì tiếng gà lạ chứ không phải vì mọi tiếng động?', 'With no control sound and only 1 trial, how do you know it reacted to a rooster and not just any noise?')]
            ],
            q('Phép thử công bằng chỉ đổi đúng một yếu tố là nội dung âm thanh (tiếng gà lạ so với tiếng mưa), giữ nguyên con gà, 3 giờ chiều, vị trí và độ to loa. Lặp xen kẽ 5 lần mỗi loại và đếm trong 10 phút giúp giảm may rủi.',
              'A fair test changes only the sound type (strange rooster vs rain) while keeping the bird, 3 PM time, speaker place and volume fixed. Alternating 5 trials each and counting over 10 minutes reduces chance error.'),
            { svg: figA2, alt: q('Chiếc loa phát âm thanh hướng về phía một con gà trống trong sân ban ngày, bên cạnh là khung dấu hỏi.', 'A speaker playing sound toward a rooster in a daytime yard beside a question mark box.') }),
          {
            id: 'b8ki-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ nói: "Nhờ gà gáy nên mặt trời mới chịu mọc." Con giải thích cho em thế nào cho dễ hiểu?',
              'A younger sibling says: "The sun only rises because the rooster crows." How would you explain this clearly?'),
            figure: { svg: figA3, alt: q('Bên trái gà trống gáy lúc đêm, mũi tên sang mặt trời mọc ban ngày, kèm câu hỏi gà gáy làm mặt trời mọc phải không.', 'Left shows a rooster crowing at night, arrow to a rising sun, asking if crowing makes the sun rise.') },
            points: [
              q('Hai chuyện xảy ra gần nhau chưa chắc chuyện trước gây ra chuyện sau.', 'Two events happening close together do not mean the first causes the second.'),
              q('Nơi không có gà hoặc hôm gà không gáy thì mặt trời vẫn mọc đúng giờ.', 'Where there are no roosters, or if one does not crow, the sun still rises on time.'),
              q('Gà có nhịp trong người khớp với ánh sáng nên tự gáy trước lúc mặt trời lên.', 'The rooster has an inner rhythm tuned to light, so it crows before sunrise.')
            ],
            model: q('Hai chuyện xảy ra liền nhau không có nghĩa là chuyện này làm ra chuyện kia đâu em. Chỗ không nuôi con gà nào mặt trời vẫn mọc bình thường. Gà gáy trước là vì trong người nó có nhịp quen giờ sáng thôi.',
              'Two things happening in a row do not mean one causes the other. In places with no roosters at all, the sun still rises as usual. The rooster crows first only because its body has a rhythm tuned to dawn.'),
            explain: q('Câu trả lời tốt nêu rõ hai việc đi liền nhau chưa phải nguyên nhân – kết quả, đưa ví dụ ngày hay nơi không có gà mặt trời vẫn mọc, và nhắc gà gáy trước nhờ nhịp trong người.',
              'A strong answer explains that sequence is not cause and effect, notes the sun rises even without roosters, and recalls the rooster’s inner rhythm.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà: chọn gà hay một loài chim kêu sớm gần nhà. Ở trong nhà, nhờ người lớn đặt điện thoại ghi âm từ 4 tới 7 giờ sáng trong 3 ngày. Kẻ bảng ghi giờ nghe tiếng đầu tiên và giờ mặt trời mọc trên ứng dụng thời tiết, rồi viết 2 câu: nó kêu trước hay sau khi mặt trời mọc bao lâu, và 3 ngày đã đủ để nói chắc chưa.',
          'Home mission: pick a rooster or an early-calling bird near home. Indoors, ask an adult to record audio on a phone from 4 to 7 AM for 3 days. Make a table of the first call time and sunrise time from a weather app, then write 2 sentences: how long before or after sunrise it called, and whether 3 days is enough to be sure.')
      },
      review: {
        cards: [
          { id: 'b8ki-r1', front: q('Vì sao trời còn tối đen mà gà trống đã biết sắp sáng để gáy?', 'Why does a rooster know dawn is near while it is still pitch dark?'),
            back: q('Nhờ nhịp ngày đêm (đồng hồ sinh học) có sẵn trong cơ thể đánh thức nó trước khi có nắng.', 'Because of a built-in day-night rhythm (biological clock) that wakes it before sunlight.') },
          { id: 'b8ki-r2', front: q('Ánh sáng ban ngày có vai trò gì với nhịp gáy của gà trống?', 'What role does daylight play in a rooster’s crowing rhythm?'),
            back: q('Ánh sáng là nhân tố vô sinh giúp chỉnh lại đồng hồ sinh học mỗi ngày cho khớp với mặt trời.', 'Daylight is an abiotic factor that resets the biological clock each day to match the sun.') },
          { id: 'b8ki-r3', front: q('Ngoài lúc gần sáng, vì sao ban ngày gà trống vẫn cất tiếng gáy?', 'Besides near dawn, why do roosters still crow during the day?'),
            back: q('Tiếng gáy báo cho con trống khác biết chỗ đã có chủ, đáp lại con khác hoặc phản ứng khi có chuyện lạ.', 'Crowing signals territory to other roosters, answers rivals or reacts to odd events.') },
          { id: 'b8ki-r4', front: q('Trong một nhóm nhỏ nhiều con gà trống, thứ tự gáy diễn ra thế nào?', 'In a small group of roosters, how does the crowing order work?'),
            back: q('Gà trống có thứ bậc: con đứng đầu thường cất tiếng trước (gần 98 trên 100 buổi sáng), các con sau nối theo.', 'Roosters keep a rank order: the top rooster crows first (nearly 98 of 100 mornings) and lower birds follow.') },
          { id: 'b8ki-r5', front: q('Gần chuồng gà trống cần nhớ hai nguyên tắc an toàn nào?', 'What two safety rules should you remember around a rooster coop?'),
            back: q('Không thò tay vô chuồng bắt gà trống vì nó có thể mổ hoặc đá bằng cựa; chạm xong phải rửa tay bằng xà phòng.', 'Never reach in to grab a rooster since it can peck or spur; always wash your hands with soap afterward.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
