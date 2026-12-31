/* Lesson c8-soda-vinegar — Giấm trộn baking soda: sủi dữ vậy có sạch hơn? /
 * Vinegar and baking soda: does the fizz clean?
 * Bài mở rộng Hoá 8 (Acid, Base và Muối).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Nathan Kilah (University of Tasmania), "Vinegar and baking soda: a cleaning hack or just a bunch of fizz?",
 *   The Conversation (2024), https://theconversation.com/vinegar-and-baking-soda-a-cleaning-hack-or-just-a-bunch-of-fizz-225177 [trích]:
 *   giấm ăn chứa 4–10% acid acetic; 1 muỗng canh baking soda (~18 g) có thể tạo hơn 5 lít khí CO₂ nếu đủ acid;
 *   công thức chà lò phổ biến trên mạng (1,5 cốc baking soda + 1/4 cốc giấm) để lại hơn 99% baking soda chưa phản ứng.
 * - Real Simple (phỏng vấn GS. Bill Wuest, ĐH Emory),
 *   https://www.realsimple.com/why-mixing-baking-soda-and-vinegar-to-clean-isnt-always-effective-8757402 [trích]:
 *   trộn hai thứ làm trung hoà lẫn nhau, dùng riêng từng thứ hiệu quả hơn.
 * - Học trực tuyến OLM, https://www.youtube.com/watch?v=SoyLrXgOEyM [đọc phụ đề, VI].
 * - Science·WHYS, https://www.youtube.com/watch?v=9W35wNXHSN4 [đọc phụ đề, EN].
 *
 * Lưu ý số liệu và phạm vi: mọi tình huống, bảng và số liệu trong bài tập và trò 1 (ngâm 100 g giấm mới,
 * 84 g và 42 g bột, bảng 4 li A/B/C/D, hai nửa bồn rửa, vỏ trứng) đều là giả sử (ghi rõ trên màn hình).
 * Không dùng các thuật ngữ ngoài lớp 8. Toàn bộ hình SVG và lời văn do bài tự biên soạn mới. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-soda-vinegar/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, ellipse = D.ellipse, poly = D.poly,
    openCup = D.openCup, vinegarBottle = D.vinegarBottle, sodaPile = D.sodaPile,
    kettle = D.kettle, litmusStrip = D.litmusStrip, clockDial = D.clockDial;

  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    SURF = '#0284c7', MIST = '#e0f2fe', WATER = '#bae6fd', VINEGAR = '#e0f2fe',
    GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706',
    SCALE = '#cbd5e1', SCALE_DARK = '#94a3b8';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|cm|phút|giờ|lít|câu|muỗng|đồng|đ)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|cm|minutes?|min|hours?|hr|L|cases?|sentences?|spoons?|VND)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || SURF, w || 5); }

  /* ---------- Figures ---------- */
  var figHook = card(
    kettle(100, 152, 86, 86, { liq: true, scale: true, bubbles: true }) +
    go(186, 100, 224, 100, AMBER, 5) +
    rect(236, 30, 144, 130, '#ffffff', SLATE, 2.2, 12, ' stroke-dasharray="6 4"') +
    same(308, 108, '?', RED, 36) +
    lab(100, 198, 'Sủi bọt mạnh', 'Big fizz', SURF) +
    lab(300, 198, 'Cặn còn?', 'Scale left?', INK),
    236
  );

  var figTwoTools = card(
    rect(16, 16, 174, 150, '#ffffff', SLATE, 2, 12) +
    vinegarBottle(68, 146, 44, 78) +
    litmusStrip(138, 66, 20, 74, 'red') +
    rect(210, 16, 174, 150, '#ffffff', SLATE, 2, 12) +
    sodaPile(268, 146, 70, 44) +
    litmusStrip(340, 66, 20, 74, 'blue') +
    lab(103, 198, 'GIẤM: acid', 'VINEGAR: acid', RED) +
    lab(297, 198, 'BỘT: base nhẹ', 'SODA: mild base', BLUE),
    232
  );

  var figReaction = card(
    vinegarBottle(58, 142, 36, 68) +
    same(104, 114, '+', INK, 28) +
    sodaPile(152, 142, 54, 34) +
    go(190, 110, 232, 110, SURF, 5) +
    openCup(310, 154, 78, 86, { liq: 'water', bubbles: 'high', level: 0.56 }) +
    lab(104, 194, 'Giấm + NaHCO₃', 'Acid + NaHCO₃', INK) +
    lab(310, 194, 'Muối + CO₂', 'Salt + CO₂', BLUE),
    230
  );

  var figRealNum = card(
    lab(200, 28, 'Hai con số thật', 'Two real numbers', INK) +
    rect(10, 62, 380, 58, '#ffffff', SURF, 2.2, 10) +
    lab(200, 86, 'Giấm: 4–10% acid acetic', 'Vinegar: 4–10% acetic', BLUE) +
    rect(10, 132, 380, 58, '#ffffff', AMBER, 2.2, 10) +
    lab(200, 154, '18 g bột → hơn 5 lít CO₂', '18 g soda → over 5 L CO₂', AMBER),
    208
  );

  var figWhenEach = card(
    rect(16, 16, 174, 150, '#ffffff', SLATE, 2, 12) +
    openCup(103, 146, 70, 82, { liq: 'vinegar', scale: 'small', level: 0.65 }) +
    rect(210, 16, 174, 150, '#ffffff', SLATE, 2, 12) +
    sodaPile(297, 144, 78, 48) +
    lab(103, 198, 'Giấm: tan cặn', 'Vinegar: scale', BLUE) +
    lab(297, 198, 'Bột: chà vết', 'Soda: scrub', INK),
    232
  );

  var figSafety = card(
    rect(24, 24, 160, 134, '#ffffff', RED, 2.4, 12) +
    openCup(104, 142, 62, 74, { liq: 'water', bubbles: 'high', level: 0.56 }) +
    rect(216, 24, 160, 134, '#ffffff', RED, 2.4, 12) +
    rect(256, 62, 32, 72, '#e2e8f0', LINE, 2, 5) +
    rect(308, 62, 32, 72, '#fde68a', LINE, 2, 5) +
    lab(104, 194, 'Dùng li hở', 'Open cups', BLUE) +
    lab(296, 194, 'Cấm trộn tẩy', 'No bleach', RED),
    230
  );

  var figSummary = card(
    vinegarBottle(54, 122, 34, 62) +
    same(96, 98, '+', SLATE, 24) +
    sodaPile(140, 122, 48, 30) +
    go(174, 94, 212, 94, SURF, 5) +
    openCup(268, 126, 64, 72, { liq: 'water', bubbles: 'high', level: 0.56 }) +
    path('M20,142 H380', '#cbd5e1', 2) +
    path('M200,150 V268', '#cbd5e1', 2) +
    lab(100, 180, 'Sủi = khí CO₂', 'Fizz = CO₂ gas', SURF) +
    lab(300, 180, 'Hết acid', 'No acid left', RED) +
    lab(100, 236, 'Dùng riêng', 'Use alone', GREEN) +
    lab(300, 236, 'Dùng li hở', 'Open cups', AMBER),
    276
  );

  /* ---------- Question figures (neutral frames, no answers) ---------- */
  var figC1 = card(
    rect(14, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    openCup(70, 146, 62, 78, { liq: 'vinegar', scale: 'small', level: 0.64 }) +
    rect(144, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    openCup(200, 146, 62, 78, { liq: 'water', scale: 'big', level: 0.64 }) +
    rect(274, 24, 112, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 104, '?', RED, 36) +
    lab(200, 198, 'Li B sao còn nguyên?', 'Why is cup B intact?', BLUE),
    234
  );

  var figC2 = card(
    rect(20, 44, 232, 36, '#ffffff', LINE, 2.2, 10) +
    ellipse(112, 62, 22, 12, SCALE, SCALE_DARK, 1.8) +
    dot(74, 56, 4.2, '#ffffff', SURF) + dot(64, 66, 3.8, '#ffffff', SURF) +
    rect(20, 108, 232, 36, '#ffffff', LINE, 2.2, 10) +
    ellipse(112, 126, 22, 12, SCALE, SCALE_DARK, 1.8) +
    rect(22, 110, 54, 32, WATER, null, 0, 6) +
    rect(270, 38, 112, 112, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(200, 190, 'Ống bọt vs ống nước', 'Fizz vs water tube', INK),
    224
  );

  var figP1 = card(
    kettle(150, 162, 104, 96, { liq: true, scale: true, bubbles: true }) +
    rect(260, 48, 112, 104, '#ffffff', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(316, 112, '?', RED, 36) +
    lab(200, 200, 'Chỉ giấm + cặn → sủi!', 'Vinegar + scale → fizz!', BLUE),
    234
  );

  var figP2 = card(
    vinegarBottle(58, 150, 38, 72) +
    sodaPile(128, 150, 56, 36) +
    openCup(206, 152, 64, 78, { liq: 'water', bubbles: 'high', scale: 'big', level: 0.6 }) +
    rect(264, 42, 116, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(322, 112, '?', RED, 36) +
    lab(200, 200, 'Thêm cả hai cho sủi mãi?', 'Keep adding both?', INK),
    234
  );

  var figP3 = card(
    poly('46,112 184,112 162,158 68,158', '#ffffff', LINE, 2.2) +
    sodaPile(115, 112, 100, 44) +
    same(212, 128, '+', INK, 28) +
    ellipse(268, 118, 22, 11, VINEGAR, SURF, 2) +
    rect(290, 114, 34, 8, '#cbd5e1', LINE, 1.6, 3) +
    same(354, 128, '?', RED, 34) +
    lab(200, 198, 'Cả chén bột + 1 muỗng giấm', 'Full bowl + 1 spoon', INK),
    232
  );

  var figP4 = card(
    rect(22, 22, 156, 108, '#ffffff', SLATE, 2, 12) +
    sodaPile(100, 106, 74, 44) +
    go(186, 76, 222, 76, SURF, 5) +
    rect(230, 22, 148, 108, '#ffffff', SLATE, 2, 12) +
    vinegarBottle(276, 116, 36, 66) +
    same(338, 90, '?', RED, 34) +
    lab(100, 160, '42 g bột', '42 g soda', INK) +
    lab(304, 160, 'Giấm 5%?', '5% vinegar?', BLUE) +
    lab(200, 214, 'Cần mấy gam giấm?', 'How many g vinegar?', RED),
    252
  );

  var figP5 = card(
    rect(17, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(44, 108, '1', BLUE, 26) +
    go(74, 99, 92, 99, LINE, 4) +
    rect(95, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(122, 108, '2', BLUE, 26) +
    go(152, 99, 170, 99, LINE, 4) +
    rect(173, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(200, 108, '3', BLUE, 26) +
    go(230, 99, 248, 99, LINE, 4) +
    rect(251, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(278, 108, '4', BLUE, 26) +
    go(308, 99, 326, 99, LINE, 4) +
    rect(329, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(356, 108, '5', BLUE, 26),
    190
  );

  var figP6 = card(
    rect(12, 14, 72, 54, MIST, SLATE, 2, 6) + lab(48, 38, 'Li', 'Cup', INK) +
    rect(88, 14, 136, 54, MIST, SLATE, 2, 6) + lab(156, 38, 'Acid còn', 'Acid left', INK) +
    rect(228, 14, 160, 54, MIST, SLATE, 2, 6) + lab(308, 38, 'Giá (đ)', 'Cost', INK) +
    [
      ['A', '28 g', '9 000', 74],
      ['B', '2 g', '1 500', 126],
      ['C', '26 g', '3 000', 178],
      ['D', '6 g', '8 000', 230]
    ].map(function (r) {
      return '<g class="cup-row">' +
        rect(12, r[3], 72, 46, '#ffffff', SLATE, 1.6, 6) + same(48, r[3] + 31, r[0], BLUE, 22) +
        rect(88, r[3], 136, 46, '#ffffff', SLATE, 1.6, 6) + same(156, r[3] + 31, r[1], INK, 22) +
        rect(228, r[3], 160, 46, '#ffffff', SLATE, 1.6, 6) + same(308, r[3] + 31, r[2], INK, 22) +
        '</g>';
    }).join('') +
    lab(200, 306, '≥ 20 g acid, ≤ 5 000 đ?', '≥ 20 g acid, ≤ 5 000?', RED),
    336
  );

  var figA1 = card(
    rect(24, 34, 352, 118, '#ffffff', LINE, 2.2, 14) +
    path('M200,34 V152', SLATE, 2.4, ' stroke-dasharray="6 4"') +
    rect(34, 126, 156, 18, SCALE, SCALE_DARK, 1.6, 4) +
    same(112, 92, '?', RED, 34) +
    dot(288, 92, 14, MIST, SURF) +
    lab(100, 194, 'Pha sáng', 'AM mix', INK) +
    lab(300, 194, 'Giấm mới', 'Fresh', BLUE),
    230
  );

  var figA2 = card(
    openCup(84, 152, 70, 82, { liq: 'vinegar', scale: 'mid', level: 0.65 }) +
    same(200, 112, '?', RED, 36) +
    openCup(316, 152, 70, 82, { liq: 'water', scale: 'mid', level: 0.65 }) +
    lab(84, 198, 'Giấm ăn', 'Vinegar', BLUE) +
    lab(316, 198, 'Nước chanh', 'Lemon', AMBER),
    234
  );

  var figA3 = card(
    rect(44, 40, 128, 114, '#ffffff', SLATE, 2, 12) +
    rect(68, 66, 32, 62, '#e2e8f0', LINE, 2, 5) +
    rect(116, 66, 32, 62, '#fde68a', LINE, 2, 5) +
    go(182, 98, 224, 98, RED, 5) +
    rect(236, 40, 120, 114, '#ffffff', RED, 2.4, 12, ' stroke-dasharray="6 4"') +
    same(296, 108, '?', RED, 36) +
    lab(200, 190, 'Đổ chung các chai tẩy?', 'Mix all cleaners?', RED),
    224
  );

  var altTwoTools = q('Hai khung đặt cạnh nhau: chai giấm với giấy quỳ hoá đỏ và đống baking soda trắng với giấy quỳ ngả xanh nhạt.', 'Two frames side by side: vinegar bottle with red litmus and white baking soda pile with pale-blue litmus.');
  var altReaction = q('Chai giấm cộng đống baking soda mũi tên sang li có bọt khí CO₂ dâng lên và nước có muối tan.', 'Vinegar bottle plus baking soda pile pointing to a cup with rising CO₂ bubbles and salt water.');
  var altWhenEach = q('Hai khung: bên trái giấm ngâm tan cặn vôi; bên phải bột baking soda khô dùng để chà vết bẩn.', 'Two frames: left shows vinegar soaking scale; right shows dry baking soda for scrubbing grime.');
  var altSafety = q('Hai khung cảnh báo: chỉ dùng li hở miệng và không trộn chung các chai chất tẩy rửa.', 'Two warning frames: use open cups only and never mix cleaning bottles.');

  function mc(id, kind, prompt, options, explain, figure) {
    var o = {
      id: id, type: 'mcq', kind: kind, prompt: prompt,
      options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }),
      explain: explain
    };
    if (figure) o.figure = figure;
    return o;
  }

  /* ---------- Lesson ---------- */
  KL.registerLesson({
    id: 'c8-soda-vinegar',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Hoá 8: giấm trộn baking soda sủi rất mạnh, sao cặn ấm vẫn trơ ra?', 'Grade 8 chemistry extension: vinegar with baking soda fizzes hard, so why does the scale stay?'),
    terms: [
      q('acid', 'acid'),
      q('base', 'base'),
      q('muối', 'salt'),
      q('phản ứng hoá học', 'chemical reaction'),
      q('chất còn dư', 'excess reactant'),
      q('giấy quỳ', 'litmus paper')
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-31',
        title: q('Giấm ăn tác dụng với baking soda', 'Vinegar reacting with baking soda (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=SoyLrXgOEyM'
      },
      {
        kind: 'video', lang: 'en', source: 'Science·WHYS', verified: '2026-12-31',
        title: q('Vì sao trộn giấm và baking soda không tẩy mạnh hơn (tiếng Anh)', 'Why mixing vinegar and baking soda does not clean better'),
        url: 'https://www.youtube.com/watch?v=9W35wNXHSN4'
      }
    ],
    steps: {
      hook: {
        scenario: q(
          'Chị hai thấy đáy ấm đun nước đóng lớp cặn trắng dày bèn đổ giấm ăn rồi rắc baking soda vào. Bọt trắng sủi lên rào rào trông rất đã mắt, nhưng xả nước xong lớp cặn vẫn bám chặt gần như y nguyên.',
          'Your older sister sees thick white scale inside the kettle, pours in vinegar, and sprinkles baking soda. White foam surges up dramatically, yet after rinsing, the scale still clings almost untouched.'
        ),
        prompt: q('Theo con, vì sao mẻ trộn sủi bọt mạnh thế mà lớp cặn lại khó tan?', 'Why did the fizzing mixture barely dissolve the white scale?'),
        figure: {
          svg: figHook,
          alt: q('Ấm bên trái sủi bọt mạnh khi trộn giấm và baking soda; ấm bên phải hỏi sau khi xả nước lớp cặn còn hay hết.',
            'Left kettle fizzes strongly with vinegar and baking soda; right kettle asks whether scale remains after rinsing.')
        },
        options: [
          { text: q('Bọt khí đẩy lớp cặn vôi bám chặt hơn xuống đáy ấm đun.', 'The gas bubbles pressed the scale tighter onto the kettle base.') },
          { text: q('Hai thứ phản ứng hết với nhau, còn nước muối loãng.', 'The two reacted with each other, leaving salty water.') },
          { text: q('Giấm ăn vốn không thể làm tan lớp cặn vôi trắng ở đáy ấm.', 'Household vinegar can never dissolve white limescale inside a kettle.') }
        ],
        answer: 1,
        reveal: q('Bọt dâng lên là khí CO₂, sinh ra khi giấm và baking soda **phản ứng với nhau**. Hết sủi, trong ấm chủ yếu còn nước có muối tan. Vì sao thứ nước ấy không đụng được tới cặn? Con xem tiếp để tự trả lời.', 'The rising foam is CO₂ gas, made as vinegar and baking soda **react with each other**. After the fizz, mostly salty water is left. Why can that water not touch the scale? Read on and work it out.')
      },

      explore: {
        intro: q(
          'Mọi ca ở trò 1 đều là mô hình giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cases in Game 1 are made-up models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'
        ),
        widget: 'c8-soda-vinegar/lab',
        tasks: [
          { id: 'c8sg-t1', auto: true, text: q('Mở Cặn tan nhiều hơn hay ít hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More or less scale dissolved? Get 4 cases right on the first guess.') },
          { id: 'c8sg-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell you? Get 4 cases right on the first guess.') },
          { id: 'c8sg-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: bọt sủi lên là chất gì, từ đâu ra, và khi hết sủi thì trong li còn lại những gì?', 'Answer for yourself, then tick: what is the foam, where does it come from, and what is left in the cup when it stops?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Hai thứ gặp nhau thì chuyện gì xảy ra?', 'What happens when vinegar meets baking soda?'),
            items: [
              {
                svg: figTwoTools, alt: altTwoTools,
                text: q('Giấm là dung dịch acid acetic loãng (quỳ hoá đỏ); baking soda là muối NaHCO₃, pha nước hơi có tính base.', 'Vinegar is dilute acetic acid (red litmus); baking soda is NaHCO₃ salt, mildly basic in water.')
              },
              {
                svg: figReaction, alt: altReaction,
                text: q('Đổ chung thì NaHCO₃ + CH₃COOH → CH₃COONa + CO₂ + H₂O: sinh muối tan, nước và khí CO₂ thoát thành bọt.', 'Mixing runs NaHCO₃ + CH₃COOH → CH₃COONa + CO₂ + H₂O: dissolved salt, water, and CO₂ bubbles.')
              }
            ]
          },
          {
            type: 'check',
            question: mc('c8sg-c1', 'explain',
              q('Giả sử thả hai miếng cặn vôi bằng nhau vào li A (giấm mới) và li B (giấm trộn baking soda tới hết sủi). Vì sao miếng ở li B còn nguyên?',
                'Suppose two equal scale pieces go into cup A (fresh vinegar) and cup B (vinegar mixed with baking soda until fizzing stops). Why is cup B intact?'),
              [
                [q('Bột trắng bọc thành lớp màng kín ngăn giấm chạm miếng cặn', 'White powder sealed a tight layer blocking the scale piece'),
                  q('Baking soda đã tan và phản ứng thành muối tan chứ có tạo màng bọc cứng quanh miếng cặn không?', 'Baking soda dissolved and reacted into soluble salt; did it coat the piece with a hard film?')],
                [q('Acid trong giấm đã phản ứng hết với bột, không còn acid ăn cặn', 'Vinegar acid reacted completely with soda, leaving no acid'),
                  q('Khi sủi xong, acid acetic đã biến thành muối tan và nước nên không còn acid để hoà tan cặn vôi.', 'Once fizzing stops, acetic acid has turned into salt water, so no acid remains to dissolve scale.'), true],
                [q('Miếng cặn ở li B nặng hơn nên chìm sâu xuống dưới đáy li', 'The scale piece in cup B weighed more and sank much deeper'),
                  q('Đề bài nêu rõ hai miếng cặn vôi bằng nhau. Vậy độ nặng có phải lí do khiến li B không tan không?', 'The prompt states both scale pieces are equal. Could weight explain why cup B stayed intact?')],
                [q('Khí CO₂ đã đẩy nước giấm ra xa khỏi mặt miếng cặn vôi', 'Carbon dioxide gas pushed vinegar away from the scale face'),
                  q('Khi li đã hết sủi bọt, khí CO₂ còn ở quanh miếng cặn nữa hay đã thoát hết ra không khí rồi?', 'Once fizzing stops, is CO₂ still wrapping the scale or has it already escaped into the air?')]
              ],
              q('Trong li B, acid acetic đã phản ứng hết với baking soda thành muối tan, nước và CO₂ bay đi. Dung dịch còn lại hết tính acid nên không hoà tan được cặn vôi.',
                'In cup B, acetic acid reacted completely with baking soda into soluble salt, water, and escaped CO₂. Without acid left, the liquid cannot dissolve limescale.'),
              { svg: figC1, alt: q('Hai li thả miếng cặn vôi bằng nhau: li 1 chỉ có giấm mới, li 2 là giấm đã trộn baking soda tới khi hết sủi.', 'Two cups with equal scale pieces: cup 1 holds plain vinegar, cup 2 holds vinegar mixed with baking soda until fizzing stops.') })
          },
          {
            type: 'figure',
            svg: figRealNum,
            alt: q('Thẻ hai con số thật: giấm ăn có 4 đến 10 phần trăm acid acetic; 18 gam baking soda tạo hơn 5 lít khí CO₂.', 'Card of two real numbers: household vinegar holds 4 to 10 percent acetic acid; 18 g baking soda can make over 5 L of CO₂.'),
            caption: q('Số thật (Nathan Kilah, ĐH Tasmania, 2024): chỉ 18 g bột đã tạo hơn 5 lít khí CO₂ nếu đủ acid.', 'Real figures (Nathan Kilah, Univ. of Tasmania, 2024): just 18 g of soda can yield over 5 L of CO₂.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('“Bọt trắng là xà bông?” Không, đó là khí CO₂; nó chỉ đẩy nhẹ cặn mềm chứ không tẩy như xà bông hay diệt hết vi khuẩn.', '“Is the white foam soap?” No, it is CO₂ gas; it may nudge soft debris but neither washes like soap nor kills all germs.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('“Baking soda và bột nở là một?” Không. Baking soda chỉ là NaHCO₃, còn bột nở trộn sẵn chất chua nên gặp nước là sủi.', '“Are baking soda and baking powder identical?” No. Baking soda is pure NaHCO₃; baking powder already contains dry acid.')
          },
          {
            type: 'chain',
            title: q('Dùng riêng từng thứ và giữ an toàn', 'Use each separately and stay safe'),
            items: [
              {
                svg: figWhenEach, alt: altWhenEach,
                text: q('Dùng riêng hiệu quả hơn: giấm để ngâm tan cặn vôi, còn baking soda khô hoặc sệt ẩm để chà vết bám.', 'Separate use works better: vinegar soaks limescale, while dry or damp baking soda scrubs stuck grime.')
              },
              {
                svg: figSafety, alt: altSafety,
                text: q('Luôn thử trong li hở miệng, không đậy nắp kín và không trộn giấm với nước tẩy rửa phòng tắm.', 'Always test in open cups, never seal a fizzing bottle, and never mix vinegar with household bleach.')
              }
            ]
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Không trộn trong chai đậy nắp kẻo bật nắp; không trộn giấm với nước tẩy vì sinh khí độc; tránh văng vào mắt, cần người lớn giám sát.', 'Never mix in a sealed bottle; never mix vinegar with bleach as toxic gas forms; protect eyes and have an adult supervise.')
          },
          {
            type: 'check',
            question: mc('c8sg-c2', 'real-world',
              q('Giả sử muốn thử xem bọt sủi có đẩy được cục bông ướt mềm kẹt trong ống hay không. Cách thử nào công bằng nhất?',
                'Suppose you want to test if fizz can push a soft wet cotton plug stuck in a tube. Which test is fairest?'),
              [
                [q('Đổ bọt sủi vào ống rộng rồi đổ nước lã vào ống hẹp hơn để so xem ống nào trôi nhanh hơn', 'Pour fizz into a wide clear tube and plain water into a narrow tube to see which moves faster'),
                  q('Đổi cỡ ống làm lực cản hai bên khác hẳn nhau. Phép so sánh như vậy còn công bằng không?', 'Changing tube width changes friction on both sides. Is that comparison still fair?')],
                [q('Thử duy nhất một ống đổ thật nhiều bọt sủi, thấy cục bông nhúc nhích là kết luận ngay', 'Test a single tube with lots of fizz and conclude as soon as the wet cotton plug moves'),
                  q('Không có ống đối chứng chỉ đổ nước thì sao biết bông trượt do dòng nước hay do bọt khí?', 'Without a plain-water control tube, how could you tell water flow apart from the fizz?')],
                [q('Đổ nước thật nóng vào ống có bọt sủi và đổ nước lạnh vào ống còn lại rồi đo độ trượt', 'Use hot water inside the fizz tube and cold water in the other tube, then measure movement'),
                  q('Hai ống khác cả bọt lẫn độ nóng thì con biết bông trượt là nhờ thứ nào không?', 'If the tubes differ in both fizz and heat, can you tell which one moved the cotton?')],
                [q('Dùng 6 ống trong có bông ướt bằng nhau: 3 ống bọt sủi, 3 ống nước lã, đo đoạn trượt', 'Use 6 clear tubes with equal wet cotton: 3 with fizz, 3 with water, and measure shift'),
                  q('Giữ nguyên cỡ ống, cục bông, lặp 3 lần mỗi nhóm và so với ống nước giúp đo đúng phần lực đẩy của bọt.', 'Keeping tube size and plugs equal across 3 trials per group isolates how much the fizz pushes.'), true]
              ],
              q('Thí nghiệm công bằng cần giữ nguyên cỡ ống, cục bông ướt và lượng nước, có nhóm đối chứng chỉ đổ nước lã, lặp 3 lần mỗi nhóm rồi đo đoạn bông trượt được.',
                'A fair test keeps tube size, cotton plug, and water amount identical, includes a plain-water control, repeats 3 trials per group, and measures distance moved.'),
              { svg: figC2, alt: q('Hai ống trong đặt cục bông ướt bằng nhau: ống trên thử bọt sủi, ống dưới thử nước lã, hỏi cách thử công bằng.', 'Two clear tubes with equal wet cotton plugs: top tests fizz, bottom tests plain water, asking for a fair test.') })
          }
        ]
      },

      summary: {
        figure: {
          svg: figSummary,
          alt: q('Sơ đồ tóm tắt: giấm cộng baking soda tạo bọt khí CO₂ làm mất acid ăn cặn; nên dùng riêng từng thứ và tránh chai đậy nắp kín.', 'Summary diagram: vinegar plus baking soda makes CO₂ fizz and uses up acid; use separately and avoid sealed bottles.')
        },
        keyPoints: [
          { svg: figTwoTools, alt: altTwoTools, text: q('Giấm là acid loãng; baking soda pha nước hơi có tính base.', 'Vinegar is dilute acid; baking soda water is mildly basic.') },
          { svg: figReaction, alt: altReaction, text: q('Trộn hai thứ tạo muối tan, nước và CO₂, làm mất acid.', 'Mixing makes salt water and CO₂, using up the acid.') },
          { svg: figWhenEach, alt: altWhenEach, text: q('Dùng riêng giấm ngâm cặn vôi, baking soda để chà vết bẩn.', 'Use vinegar alone for scale and baking soda for scrubbing.') },
          { svg: figSafety, alt: altSafety, text: q('Không trộn trong chai kín và không trộn giấm với nước tẩy.', 'Never mix in sealed bottles or mix vinegar with bleach.') }
        ],
        links: [
          { lesson: 'c8-acids-bases', note: q('Bài Acid và Base giúp nhận ra giấm làm quỳ đỏ, còn dung dịch baking soda hơi có tính base.', 'Acids and Bases shows vinegar turns litmus red while baking soda water is mildly basic.') },
          { lesson: 'c8-salts', note: q('Bài Muối giải thích vì sao muối carbonate như NaHCO₃ và cặn vôi CaCO₃ đều sủi khí CO₂ khi gặp acid.', 'Salts explains why carbonate salts like NaHCO₃ and CaCO₃ scale fizz with CO₂ in acid.') }
        ]
      },

      practice: {
        questions: [
          mc('c8sg-p1', 'connect',
            q('Nối với bài Muối. Nhỏ vài giọt giấm ăn lên lớp cặn trắng dưới đáy ấm (không có baking soda) vẫn thấy bọt khí nhỏ sủi lên. Vì sao?',
              'Link to Salts. Dropping plain vinegar onto white kettle scale (with no baking soda) still makes tiny bubbles. Why?'),
            [
              [q('Cặn vôi là muối carbonate (CaCO₃), gặp acid sẽ phản ứng tạo khí CO₂', 'Limescale is CaCO₃, a carbonate salt reacting with acid into CO₂'),
                q('Cặn vôi có thành phần chính là CaCO₃; muối carbonate gặp acid tạo muối tan, nước và CO₂ nên cặn tan dần.', 'Limescale is mainly CaCO₃; carbonate salts react with acid into soluble salt, water, and CO₂, dissolving scale.'), true],
              [q('Đáy ấm còn nóng sẵn nên nước giấm sôi nhanh tạo thành nhiều bọt khí', 'The kettle base stays hot enough to boil vinegar into gas bubbles'),
                q('Ngay cả khi ấm đã nguội hẳn, nhỏ giấm lên cặn vôi có còn sủi bọt không?', 'Even when the kettle is completely cold, does vinegar still fizz on limescale?')],
              [q('Giấm ăn tự phân huỷ sinh ra bọt khí ngay khi chạm vào kim loại ấm', 'Household vinegar breaks down into gas bubbles upon touching metal'),
                q('Chỗ đáy ấm sạch bóng không có cặn trắng thì nhỏ giấm lên có sủi bọt không?', 'Does vinegar fizz when dropped onto a clean bare metal spot with no scale?')],
              [q('Trong ấm còn sót bột baking soda từ lần rửa trước chưa trôi sạch', 'Leftover baking soda from an earlier wash stayed inside the kettle'),
                q('Đề bài nêu rõ không hề có baking soda. Vậy chất trắng nào dưới đáy ấm đang gặp acid?', 'The prompt says no baking soda is present. What white solid at the base is meeting the acid?')]
            ],
            q('Lớp cặn trắng trong ấm là cặn vôi (CaCO₃), một muối carbonate. Khi gặp acid acetic trong giấm, nó phản ứng tạo muối tan, nước và khí CO₂ thoát ra thành bọt nhỏ.',
              'White kettle scale is calcium carbonate (CaCO₃), a carbonate salt. With acetic acid in vinegar, it reacts to form a soluble salt, water, and tiny CO₂ bubbles.'),
            { svg: figP1, alt: q('Ấm có lớp cặn trắng dưới đáy chỉ nhỏ giấm ăn mà vẫn sủi bọt khí, bên cạnh là ô dấu chấm hỏi.', 'Kettle with white scale at the base fizzes with plain vinegar, beside a question mark box.') }),

          mc('c8sg-p2', 'find-error',
            q('Bạn Tín bảo: “Cứ đổ thêm cả giấm lẫn baking soda vào ấm để bọt sủi mãi không dừng thì cặn vôi mới tan hết.” Lỗi sai ở đâu?',
              'Tin says: “Keep adding both vinegar and baking soda so the fizz never stops and all the scale dissolves.” What is wrong?'),
            [
              [q('Thêm cả hai chất sẽ làm đáy ấm bị đóng dày thêm một lớp cặn vôi mới', 'Adding both substances builds a thicker new crust of white scale'),
                q('Giấm và baking soda tạo muối tan trong nước chứ có kết tủa thành cặn vôi mới không?', 'Vinegar and baking soda form a soluble salt; do they precipitate new limescale?')],
              [q('Giấm ăn không thể phản ứng với baking soda nếu dưới đáy đang có cặn', 'Vinegar cannot react with baking soda whenever limescale is below'),
                q('Thực tế khi có cặn vôi bên dưới, giấm phản ứng với baking soda chậm hay rất nhanh?', 'In reality, when scale sits underneath, does vinegar react slowly or very fast with baking soda?')],
              [q('Bọt chỉ là khí CO₂; chính acid mới tan cặn, thêm bột lại làm hao acid', 'Fizz is just CO₂; acid dissolves scale, and extra soda wastes acid'),
                q('Muốn tan cặn vôi phải giữ acid tác dụng thẳng lên cặn, không nên cho baking soda trung hoà mất.', 'To dissolve scale, vinegar’s acid must act directly on the scale instead of being used up by baking soda.'), true],
              [q('Phải đậy thật kín nắp ấm lại để giữ khí CO₂ bên trong thì cặn mới tan', 'You must seal the kettle lid tightly to trap CO₂ so scale dissolves'),
                q('Đậy kín bình đang sinh khí CO₂ rất nguy hiểm vì tăng áp suất, mà có giúp cặn tan hơn không?', 'Sealing a container making CO₂ risks pressure buildup, and does trapped gas dissolve scale?')]
            ],
            q('Bọt sủi mạnh chỉ là khí CO₂ do giấm và baking soda phản ứng với nhau. Chính acid mới hoà tan được cặn vôi CaCO₃, nên thêm baking soda chỉ làm mất thêm acid.',
              'The heavy fizz is just CO₂ gas from vinegar reacting with baking soda. Acid dissolves CaCO₃ scale, so adding more baking soda only wastes more acid.'),
            { svg: figP2, alt: q('Chai giấm và đống bột đổ vào li có cặn sủi bọt cao cùng dấu hỏi về lỗi sai của bạn Tín.', 'Vinegar bottle and soda pile poured into a scaled cup fizzing high, asking what is wrong with Tin’s idea.') }),

          mc('c8sg-p3', 'what-if',
            q('Giả sử có người trộn cả chén đầy baking soda với một muỗng nhỏ giấm ăn rồi chà mặt bếp vẫn thấy sạch vết dầu bám. Vì sao?',
              'Suppose someone mixes a whole bowl of baking soda with one small spoon of vinegar and still scrubs stove grime clean. Why?'),
            [
              [q('Một muỗng giấm đã đủ biến cả chén bột trắng thành xà bông tẩy dầu', 'One spoon of vinegar turned the entire bowl of powder into soap'),
                q('Phản ứng giữa giấm và baking soda tạo ra muối tan, nước và CO₂; có tạo xà bông không?', 'Vinegar and baking soda make salt, water, and CO₂; do they make soap?')],
              [q('Khí CO₂ từ một muỗng giấm đã hoà tan toàn bộ vết dầu cháy cứng', 'Carbon dioxide from one spoon of vinegar dissolved all the grease'),
                q('Khí CO₂ bay đi ngay trong vài giây, nó có hoà tan được dầu mỡ bám trên bếp không?', 'CO₂ escapes in seconds; can it dissolve baked-on stove grease?')],
              [q('Giấm vẫn còn dư rất nhiều nên đã ăn sạch hết vết dầu trên mặt bếp', 'Plenty of leftover vinegar remained and dissolved all stove grime'),
                q('Cả chén bột mà chỉ một muỗng giấm thì chất nào hết trước tiên, chất nào còn dư?', 'With a whole bowl of powder and one spoon of vinegar, which runs out first?')],
              [q('Chút giấm hết ngay, còn nhiều bột baking soda dư giúp chà sạch vết', 'The tiny vinegar ran out fast, leaving heaps of soda grit to scrub'),
                q('Lượng baking soda còn dư rất lớn tạo hỗn hợp sệt nhám giúp chà cơ học sạch vết bám.', 'Most baking soda stays unreacted as a gritty paste that mechanically scrubs grime.'), true]
            ],
            q('Một muỗng giấm phản ứng hết ngay với chút bột rất nhỏ. Phần lớn baking soda vẫn là chất còn dư ở dạng hạt mịn nhám, giúp chà cơ học sạch vết dầu bám.',
              'One spoon of vinegar reacts away immediately with a tiny fraction of soda. Most baking soda remains as unreacted fine grit that scrubs the stove clean.'),
            { svg: figP3, alt: q('Một chén đầy baking soda cộng một muỗng giấm ăn, đặt dấu hỏi vì sao hỗn hợp vẫn chà sạch bếp.', 'A full bowl of baking soda plus one spoon of vinegar, asking why it still scrubs stove grime.') }),

          {
            id: 'c8sg-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử 84 g baking soda phản ứng vừa đủ với 60 g acid acetic, và giấm ăn có 5 g acid acetic trong 100 g giấm. Cần mấy gam giấm để phản ứng hết 42 g baking soda?',
              'Suppose 84 g baking soda reacts with 60 g acetic acid, and vinegar has 5 g acetic acid per 100 g vinegar. How many grams of vinegar react with 42 g baking soda?'
            ),
            figure: {
              svg: figP4,
              alt: q('Ô trái có 42 gam bột baking soda, mũi tên sang ô phải có chai giấm 5 phần trăm và dấu chấm hỏi.', 'Left card shows 42 g baking soda pointing to a 5 percent vinegar bottle and a question mark.')
            },
            answer: 600, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 30, feedback: q('30 g mới là khối lượng acid acetic nguyên chất. Vì giấm chỉ có 5 g acid trong 100 g giấm, con đổi sang gam giấm nhé?', '30 g is pure acetic acid only. Since vinegar holds 5 g acid per 100 g, how many grams of vinegar is that?') },
              { value: 1200, feedback: q('1 200 g là lượng giấm cho đủ 84 g bột. Đề bài chỉ có 42 g baking soda, tức bằng một nửa cơ mà?', '1 200 g is for 84 g of powder. The prompt only has 42 g of baking soda, which is half as much?') },
              { value: 150, feedback: q('Con đang nhân lượng acid với 5 rồi. Giấm 5% nghĩa là lượng giấm lớn hơn lượng acid gấp mấy lần?', 'You multiplied the acid mass by 5. At 5% concentration, is the vinegar mass smaller or larger than the acid mass?') }
            ],
            hint: q('Một nửa lượng bột cần mấy gam acid acetic, và lượng acid đó nằm trong mấy gam giấm 5%?', 'How many grams of acetic acid does half the powder need, and how many grams of 5% vinegar hold it?'),
            wrongFeedback: q('Con thử hỏi: đề cho công thức với mấy gam bột, còn mình có mấy gam? Và trong chai giấm, acid chiếm bao nhiêu phần?', 'Ask yourself: how much soda is in the given recipe, and how much do you have? And what share of the vinegar is acid?'),
            explain: q('42 g baking soda bằng một nửa 84 g nên cần 30 g acid acetic. Vì 100 g giấm có 5 g acid, cần 30 : 5 · 100 = 600 g giấm.', '42 g is half of 84 g so it needs 30 g acetic acid. At 5 g acid per 100 g vinegar, that takes 30 / 5 · 100 = 600 g of vinegar.')
          },

          {
            id: 'c8sg-p5', type: 'order', kind: 'explain',
            prompt: q('Xếp đúng thứ tự 5 bước xảy ra khi rót giấm vào li đang đựng baking soda.', 'Put the 5 steps in order when vinegar is poured into a cup holding baking soda.'),
            figure: {
              svg: figP5,
              alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty boxes numbered 1, 2, 3, 4, 5 joined by arrows.')
            },
            items: [
              { text: q('Giấm thấm ướt lớp bột trắng dưới đáy li', 'Vinegar wets the white powder at the bottom') },
              { text: q('Acid acetic phản ứng với muối NaHCO₃', 'Acetic acid reacts with NaHCO₃ salt') },
              { text: q('Khí CO₂ sinh ra thành bọt dâng lên miệng li', 'CO₂ gas forms bubbles rising toward the rim') },
              { text: q('Bọt thưa dần vì một chất phản ứng sắp hết', 'Bubbles slow down as one reactant runs low') },
              { text: q('Trong li còn lại nước có muối tan không còn chua', 'Salty water remains in the cup, no longer sour') }
            ],
            wrongFeedback: q('Con soát từng cặp bước liền nhau: bước trước đã xảy ra trước khi bước sau bắt đầu chưa?', 'Check each neighbouring pair: must the earlier event happen before the next one starts?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Giấm thấm ướt bột rồi acid acetic phản ứng với NaHCO₃, sinh khí CO₂ tạo bọt dâng lên; khi một chất sắp hết thì bọt thưa dần và cuối cùng còn lại nước có muối tan.',
              'Vinegar wets the powder, acetic acid reacts with NaHCO₃, CO₂ bubbles rise, fizzing slows as a reactant runs out, and salty water remains.')
          },

          mc('c8sg-p6', 'real-world',
            q('Giả sử bảng ghi lượng acid còn lại và giá của 4 li nước ngâm cặn. Cần ít nhất 20 g acid và giá tối đa 5 000 đồng. Chọn li nào?',
              'Suppose the table lists leftover acid and cost for 4 soaking cups. You need at least 20 g acid and at most 5 000 VND. Which cup?'),
            [
              [q('Li A vì có lượng acid lớn nhất bảng là 28 g', 'Cup A with the most acid in the table at 28 g'),
                q('Li A đủ acid, còn giá 9 000 đồng thì có nằm trong mức 5 000 đồng không?', 'Cup A has enough acid, but does 9 000 VND fit within the 5 000 VND limit?')],
              [q('Li C vì có 26 g acid và giá chỉ 3 000 đồng', 'Cup C with 26 g acid for only 3 000 VND'),
                q('Li C đạt cả hai điều kiện: 26 g acid từ 20 g trở lên và giá 3 000 đồng trong mức 5 000 đồng.', 'Cup C meets both limits: 26 g is at least 20 g, and 3 000 VND is within 5 000 VND.'), true],
              [q('Li B vì có giá rẻ nhất bảng là 1 500 đồng', 'Cup B with the lowest cost at 1 500 VND'),
                q('Li B rẻ nhất, còn 2 g acid thì đã đủ mức ít nhất 20 g chưa?', 'Cup B is the cheapest, but does 2 g of acid reach the minimum of 20 g?')],
              [q('Li D vì mức giá nằm ở khoảng giữa bảng', 'Cup D with a middle cost in the table'),
                q('Con so 6 g với 20 g, rồi 8 000 đồng với 5 000 đồng: li D đạt được mức nào?', 'Compare 6 g with 20 g, then 8 000 with 5 000 VND: which limit does cup D meet?')]
            ],
            q('Chỉ Li C đạt cả hai điều kiện: 26 g acid (≥ 20 g) và giá 3 000 đồng (≤ 5 000 đồng). Li A quá đắt, Li B quá ít acid, Li D trượt cả hai.',
              'Only Cup C passes both rules: 26 g acid (≥ 20 g) and 3 000 VND (≤ 5 000 VND). Cup A is too costly, B too weak, and D fails both.'),
            { svg: figP6, alt: q('Bảng 4 li A, B, C, D ghi lượng acid từ 2 đến 28 gam và giá từ 1 500 đến 9 000 đồng.', 'Table of four cups A, B, C, D showing acid from 2 to 28 g and cost from 1 500 to 9 000 VND.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử ngoài bếp và phòng tắm: tìm nguyên nhân, thiết kế thí nghiệm công bằng và giữ an toàn.',
          'Three made-up situations in the kitchen and bathroom: diagnose causes, design fair tests, and stay safe.'
        ),
        questions: [
          mc('c8sg-a1', 'real-world',
            q('Giả sử bồn rửa đóng cặn chia đôi: nửa phải xịt giấm mới thì sạch, nửa trái xịt bình giấm pha baking soda từ sáng còn cặn. Nên nghi và thử gì?',
              'Suppose a scaled sink is split: right half sprayed with fresh vinegar cleans up, while left sprayed with a morning vinegar-soda mix stays scaled. What next?'),
            [
              [q('Nghi bình pha sáng đã mất acid; thử hai bình bằng quỳ rồi xịt giấm mới lên nửa trái', 'Suspect the morning mix lost acid; test both with litmus, then spray fresh vinegar left'),
                q('Thử giấy quỳ xác nhận bình cũ hết tính acid, rồi ngâm nửa trái bằng giấm mới cùng thời gian giúp kiểm chứng công bằng.', 'Litmus confirms the morning mix lost acidity, and trying fresh vinegar on the left half for the same time checks fairly.'), true],
              [q('Kết luận ngay nửa trái bị hỏng lớp men sứ vĩnh viễn và dừng không thử thêm cách nào', 'Conclude the left sink enamel is permanently ruined and stop doing any further test'),
                q('Chưa thử giấm mới lên nửa trái thì sao chắc được lỗi nằm ở lớp men sứ?', 'Without testing fresh vinegar on the left half, how could you blame the enamel?')],
              [q('Rắc thêm thật nhiều baking soda vào bình cũ rồi lắc mạnh xịt tiếp lên nửa trái bồn', 'Add plenty of extra baking soda to the old bottle, shake hard, and spray left again'),
                q('Thêm baking soda vào bình đã mất acid có tạo thêm acid để hoà tan cặn vôi không?', 'Does adding more baking soda to an acid-free bottle create acid to dissolve scale?')],
              [q('Pha loãng bình giấm mới với thật nhiều nước lã rồi xịt thử lại lên cả hai nửa bồn', 'Dilute the fresh vinegar heavily with plain water and spray both halves of the sink'),
                q('Pha loãng bình mới thì con biết thêm được gì về bình pha từ sáng không?', 'Does watering down the fresh bottle tell you anything about the morning bottle?')]
            ],
            q('Bình pha giấm và baking soda từ sáng đã phản ứng hết acid. Nên thử cả hai bình bằng giấy quỳ để kiểm chứng, rồi xịt giấm mới lên nửa trái ngâm đúng thời gian như nửa phải.',
              'The morning vinegar-soda mix already lost its acid. Test both bottles with litmus paper, then spray fresh vinegar on the left half for the same soak time to verify.'),
            { svg: figA1, alt: q('Bồn rửa chia hai nửa: nửa trái xịt bình pha từ sáng còn cặn vôi; nửa phải xịt giấm mới đã sạch.', 'Sink split in two: left sprayed with morning mix stays scaled; right sprayed with fresh vinegar is clean.') }),

          mc('c8sg-a2', 'real-world',
            q('Giả sử con muốn so sánh giấm ăn và nước chanh, xem thứ nào hoà tan vỏ trứng nhanh hơn. Thiết kế nào công bằng nhất?',
              'Suppose you want to compare whether vinegar or lemon juice dissolves eggshell faster. Which design is fairest?'),
            [
              [q('Ngâm nguyên một quả trứng lớn trong li giấm và một mảnh vỏ nhỏ trong li nước chanh', 'Soak a whole large egg inside vinegar and a tiny shell chip inside lemon juice'),
                q('Khối lượng và diện tích mặt vỏ khác hẳn nhau thì so sánh tốc độ tan còn công bằng không?', 'With very different masses and surface areas, can the comparison be fair?')],
              [q('Ngâm mảnh vỏ trong giấm suốt 2 giờ còn ngâm mảnh vỏ trong nước chanh chỉ 30 phút', 'Soak the shell piece in vinegar for 2 hours and in lemon juice for just 30 minutes'),
                q('Một bên ngâm lâu gấp bốn lần thì con so được chất lỏng hay chỉ so được thời gian?', 'If one side soaks four times longer, are you comparing the liquids or just the time?')],
              [q('Dùng mảnh vỏ cùng loại bằng cân nặng, cùng lượng dịch, nhiệt độ, thời gian, cân lại 3 lần', 'Use equal-mass shells, equal volumes, same temperature and time, weigh again across 3 trials'),
                q('Giữ cố định vỏ, lượng dịch, nhiệt độ, thời gian và lặp 3 lần giúp đo đúng tốc độ ăn vỏ của hai loại acid.', 'Holding shell, volume, temperature, and time constant across 3 trials fairly measures both acids.'), true],
              [q('Đun nóng li nước chanh còn để li giấm ở nhiệt độ phòng rồi nhìn xem li nào nhiều bọt', 'Heat the lemon juice cup while leaving vinegar cool, then eyeball which makes more fizz'),
                q('Chỉ đun nóng một li thì có công bằng không? Nhìn bọt có chắc bằng cân lại vỏ không?', 'Is it fair to heat only one cup? Is watching bubbles as sure as weighing the shells again?')]
            ],
            q('Để so sánh công bằng cần giữ giống nhau loại và khối lượng vỏ trứng, thể tích dung dịch, nhiệt độ và thời gian ngâm, sau đó rửa khô cân lại và lặp 3 lần.',
              'A fair comparison holds shell type and mass, liquid volume, temperature, and soak time equal, then rinses, dries, weighs, and repeats 3 trials.'),
            { svg: figA2, alt: q('Hai li giống nhau ngâm hai mảnh vỏ trứng bằng nhau: một li giấm ăn, một li nước chanh.', 'Two identical cups soaking equal eggshell pieces: one with vinegar and one with lemon juice.') }),

          {
            id: 'c8sg-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ muốn đổ chung tất cả chai nước tẩy rửa phòng tắm vào một xô cho mạnh hơn. Con giải thích ngắn gọn 3 ý để ngăn em.',
              'A younger sibling wants to pour all bathroom cleaners into one bucket to make them stronger. Give 3 short points to stop them.'
            ),
            figure: {
              svg: figA3,
              alt: q('Hai chai nước tẩy rửa để riêng chỉ mũi tên sang ô cảnh báo có dấu chấm hỏi, hỏi vì sao không được đổ chung.', 'Two separate cleaner bottles pointing to a red-framed question mark box, asking why cleaners must never be mixed.')
            },
            points: [
              q('Không trộn nước tẩy rửa vì nước tẩy gặp giấm hay chất chua sẽ sinh khí độc.', 'Never mix cleaners because bleach with vinegar or acid produces toxic gas.'),
              q('Dùng riêng từng loại theo nhãn hướng dẫn và mở cửa giữ phòng thông thoáng.', 'Use each product separately per its label and keep the room well ventilated.'),
              q('Để người lớn cầm và pha chế các chai chất tẩy rửa, trẻ nhỏ không tự trộn.', 'Let adults handle and mix cleaning products; children should not mix them.')
            ],
            model: q(
              'Không được đổ chung nước tẩy rửa vì nước tẩy (như Javel) gặp giấm hay chất chua sẽ sinh khí độc gây hại đường thở. Hãy dùng riêng từng chai theo đúng nhãn, giữ phòng thoáng và luôn để người lớn cầm các chất tẩy rửa.',
              'Never mix cleaners because bleach with vinegar or acid releases toxic gas that harms breathing. Use each bottle separately as labelled, keep the room airy, and always let adults handle cleaning chemicals.'
            ),
            explain: q(
              'Câu trả lời tốt nêu đủ 3 ý: trộn nước tẩy với giấm hay chất chua sinh khí độc; chỉ dùng riêng theo nhãn ở nơi thoáng; để người lớn cầm chất tẩy rửa.',
              'A strong reply covers all 3 points: mixing bleach with vinegar or acid makes toxic gas; use separately per labels in ventilated spaces; let adults handle cleaners.'
            )
          }
        ],
        mission: q(
          'Ở nhà (chỉ dùng hai li hở miệng có người lớn bên cạnh): li 1 rót 3 muỗng giấm; li 2 rót 3 muỗng giấm rồi rắc từng nhúm baking soda tới khi hết sủi. Thả hai mảnh vỏ trứng bằng nhau vào hai li, ngắm ở mốc 5, 30, 60 phút. Xong đổ bỏ, rửa sạch li và tay, rồi viết 2 câu nối kết quả với chiếc ấm đóng cặn của chị hai.',
          'At home (open cups only with an adult nearby): cup 1 gets 3 spoons of vinegar; cup 2 gets 3 spoons of vinegar plus pinches of baking soda until fizzing stops. Drop two equal eggshell pieces in and check at 5, 30, and 60 minutes. Discard, wash cups and hands, then write 2 sentences linking this to your sister’s scaled kettle.'
        )
      },

      review: {
        cards: [
          {
            id: 'c8sg-r1',
            front: q('Trộn giấm với baking soda tạo ra những sản phẩm nào?', 'What products form when vinegar mixes with baking soda?'),
            back: q('Tạo ra muối tan (CH₃COONa), nước (H₂O) và khí CO₂ thoát lên thành bọt.', 'Dissolved salt (CH₃COONa), water (H₂O), and CO₂ gas escaping as bubbles.')
          },
          {
            id: 'c8sg-r2',
            front: q('Vì sao bọt sủi mạnh nhưng lại tẩy cặn vôi kém hơn giấm nguyên?', 'Why does big fizz clean limescale worse than plain vinegar?'),
            back: q('Baking soda đã phản ứng làm hao mất acid trong giấm, mà chính acid mới hoà tan được cặn vôi CaCO₃.', 'Baking soda uses up the vinegar’s acid, and acid is what dissolves CaCO₃ limescale.')
          },
          {
            id: 'c8sg-r3',
            front: q('Khi nào bọt sủi vẫn có chút ích lợi?', 'When can the fizz still help a little?'),
            back: q('Bọt khí đẩy cơ học nhẹ lên mảnh cặn mềm, nhưng không thay được xà bông hay diệt sạch vi khuẩn.', 'Bubbles can gently nudge soft debris, though they neither replace soap nor kill all germs.')
          },
          {
            id: 'c8sg-r4',
            front: q('Nên dùng riêng giấm và baking soda cho việc nào?', 'What job suits plain vinegar vs baking soda separately?'),
            back: q('Giấm dùng để ngâm tan cặn vôi; baking soda khô hoặc sệt ẩm dùng để chà vết bẩn bám chặt.', 'Plain vinegar soaks away limescale; dry or damp baking soda paste scrubs stuck-on grime.')
          },
          {
            id: 'c8sg-r5',
            front: q('Một mẹo trộn nhiều bột với ít giấm trên mạng thường để lại gì?', 'What does a popular high-soda, low-vinegar oven paste leave behind?'),
            back: q('Hơn 99% baking soda vẫn còn dư chưa phản ứng (theo Kilah, 2024); chính lớp bột dư đó mới chà sạch bếp.', 'Over 99% of the baking soda stays unreacted (Kilah, 2024); that leftover gritty powder does the scrubbing.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
