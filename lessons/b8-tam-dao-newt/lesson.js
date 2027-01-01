/* Lesson: b8-tam-dao-newt — Cá cóc Tam Đảo sống dưới suối: sao chặt cây trên bờ mà nó lại vắng? /
 * Tam Dao newts live in streams: why do they vanish when bank trees are cut?
 * Ý chính sinh học (bài mở rộng phần Nhân tố sinh thái, KHTN 8):
 * (1) Cá cóc là lưỡng cư có bốn chân, có đuôi, da ẩm không vảy, sống hợp với suối mát dưới tán rừng kín.
 * (2) Tán cây bên bờ như cái dù chắn nắng, giúp nước suối trưa hè mát hơn và giữ được nhiều oxygen hơn.
 * (3) Mất tán cây, nắng chiếu thẳng làm nước ấm lên, oxygen giảm xuống; vượt giới hạn sinh thái thì cá cóc thưa dần.
 * (4) Nhiệt độ nước, ánh sáng, oxygen là nhân tố vô sinh; con mồi và vật săn mồi là nhân tố hữu sinh;
 *     hoạt động chặt cây, xả rác là nhân tố con người. Rừng trên bờ còn cho lá rụng, côn trùng làm mồi và giữ đất.
 * (5) Số đo thật: suối nhỏ bên Mỹ sau khi chặt trắng rừng có nhiệt độ cao nhất năm tăng từ chừng 14 °C lên 29 °C;
 *     1 lít nước 14 °C giữ nhiều nhất 10,3 mg oxygen, còn 29 °C chỉ giữ chừng 7,7 mg.
 *
 * Nguồn tham khảo (ngày đọc 2026-12-31):
 * - PLOS One 2023, journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0290044 [trích]:
 *   cá cóc Tam Đảo có ở nhiều vùng núi phía bắc Việt Nam, thích suối mát trong rừng thường xanh kín tán, chịu nóng và khô kém.
 * - Sách đỏ thế giới IUCN, www.iucnredlist.org/species/16129/113959728/pdf [trích]:
 *   sống ở suối dưới tán rừng kín; giảm vì mất rừng, nước bẩn, lưới và dây câu bỏ lại; luật Việt Nam bảo vệ từ 1992; mức Ít lo ngại.
 * - Brown và Krygier 1970, agupubs.onlinelibrary.wiley.com/doi/10.1029/WR006i004p01133 [trích]:
 *   suối nhỏ ở bang Oregon bên Mỹ sau khi chặt trắng rừng tăng nhiệt độ cao nhất năm từ 57 °F (~14 °C) lên 85 °F (~29 °C); suối còn dải cây ven bờ không đổi.
 * - US EPA, archive.epa.gov/water/archive/web/html/vms52.html [trích]:
 *   1 lít nước 14 °C giữ nhiều nhất 10,29 mg (~10,3 mg) oxygen; nước 29 °C giữ nhiều nhất 7,67 mg (~7,7 mg).
 * - QĐ 1166/QĐ-TTg: rớt xuống nước thì la to, gọi người lớn, đưa cây hoặc ném phao, không nhảy theo; gọi 114 hoặc 113.
 *
 * Quy ước tính toán: mọi số đo trong câu hỏi, bảng bốn khúc suối, trò chơi 1 và nhân vật đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-tam-dao-newt/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot,
    newt = D.newt, streamBand = D.streamBand, canopy = D.canopy, stump = D.stump,
    sunRay = D.sunRay, o2Dot = D.o2Dot, thermo = D.thermo;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    ORANGE = '#ea580c', WATER = '#bae6fd', WARM = '#fed7aa', GREY = '#94a3b8';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg|°C|m|lít|phút|câu|lần|con|món|năm)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (mg|°C|m|L|min|sentences|times|newts|items|years)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || ORANGE, w || 4.5); }

  /* ---------- hook figure ---------- */
  var figHook = card(
    lab(200, 26, 'chặt cây trên bờ, sao vắng?', 'trees cut on bank, why gone?', BLUE) +
    canopy(74, 86, 22) + rect(24, 134, 152, 48, WATER, '#0284c7', 2.2, 8) + newt(98, 158, 0.78) +
    stump(242, 108) + stump(312, 108) + sunRay(288, 62, 288, 128) +
    rect(214, 134, 162, 48, WARM, ORANGE, 2.2, 8) + same(296, 166, '?', RED, 34) +
    lab(200, 220, 'còn cây: có; mất cây: vắng', 'shaded: newts; bare: gone', INK),
    256
  );

  /* ---------- chain 1 figures ---------- */
  var figNewt = card(
    lab(200, 26, 'cá cóc: lưỡng cư, không vảy', 'newt: amphibian, no scales', BLUE) +
    streamBand(110, 74, WATER) + newt(196, 146, 1.35) +
    lab(200, 220, '4 chân, đuôi, bụng cam vằn', '4 legs, tail, orange belly', ORANGE),
    256
  );

  var figShade = card(
    lab(200, 26, 'tán rừng che nắng cho suối', 'forest canopy shades stream', GREEN) +
    canopy(92, 84, 26) + canopy(200, 80, 28) + canopy(308, 84, 26) +
    streamBand(140, 48, '#7dd3fc') + newt(152, 164, 0.78) + o2Dot(252, 158) + o2Dot(280, 168) + o2Dot(308, 156) +
    lab(200, 220, 'nước mát giữ nhiều oxygen', 'cool water holds more oxygen', BLUE),
    256
  );

  var figClear = card(
    lab(200, 26, 'mất tán cây: nắng nung nước', 'no canopy: sun warms stream', RED) +
    stump(76, 112) + stump(294, 112) + sunRay(150, 60, 150, 134) + sunRay(208, 60, 208, 134) + sunRay(262, 60, 262, 134) +
    streamBand(140, 48, WARM) + o2Dot(196, 164) +
    lab(200, 220, 'nước ấm lên, oxygen bớt đi', 'warmer water, less oxygen', RED),
    256
  );

  /* ---------- chain 2 figures ---------- */
  var figRealNum = card(
    lab(200, 22, 'số đo thật (Mỹ & EPA)', 'real figures (US & EPA)', BLUE) +
    rect(20, 62, 360, 58, '#e0f2fe', '#0284c7', 2, 10) +
    lab(200, 86, 'mất rừng: 14 → 29 °C', 'trees cleared: 14 → 29 °C', INK) +
    rect(20, 132, 360, 58, '#ffedd5', ORANGE, 2, 10) +
    lab(200, 154, 'oxygen/lít: 10,3 → 7,7 mg', 'oxygen/L: 10.3 → 7.7 mg', '#9a3412'),
    208
  );

  var figFactors = card(
    lab(200, 26, 'nhân tố vô sinh và hữu sinh', 'abiotic and biotic factors', BLUE) +
    rect(16, 68, 174, 110, '#e0f2fe', BLUE, 2, 10) +
    lab(103, 98, 'vô sinh', 'abiotic', BLUE) +
    lab(103, 146, 'nắng, nhiệt', 'sun, temp', INK) +
    rect(210, 68, 174, 110, '#dcfce7', GREEN, 2, 10) +
    lab(297, 98, 'hữu sinh', 'biotic', GREEN) +
    lab(297, 146, 'mồi, rắn', 'prey, snake', INK) +
    lab(200, 220, 'vượt giới hạn: thưa dần', 'past limits: fewer newts', RED),
    256
  );

  var figForest = card(
    lab(200, 26, 'rừng cho mồi và giữ đất bờ', 'forest feeds and holds soil', GREEN) +
    canopy(106, 86, 26) + canopy(294, 86, 26) +
    dot(178, 110, 6, '#a16207', INK, 1.5) + dot(222, 116, 6, '#a16207', INK, 1.5) +
    streamBand(140, 48, WATER) + newt(200, 164, 0.85) +
    lab(200, 220, 'cho mồi và giữ đất bờ suối', 'gives prey and holds soil', INK),
    256
  );

  /* ---------- summary figure ---------- */
  var figSummary = card(
    lab(200, 26, 'rừng bờ suối giữ cá cóc', 'bank trees keep newts safe', BLUE) +
    rect(12, 68, 118, 86, '#dcfce7', GREEN, 2.2, 10) +
    lab(71, 118, 'rừng', 'trees', GREEN) +
    rect(141, 68, 118, 86, '#e0f2fe', BLUE, 2.2, 10) +
    lab(200, 118, 'suối', 'stream', BLUE) +
    rect(270, 68, 118, 86, '#ffedd5', ORANGE, 2.2, 10) +
    lab(329, 118, 'cá cóc', 'newts', '#9a3412') +
    lab(200, 220, 'giữ rừng là giữ suối mát', 'keep trees, keep cool water', INK),
    256
  );

  /* ---------- question figures (NO answers leaked, all have ?) ---------- */
  var figC1 = card(
    lab(200, 26, 'rừng → 300 m rẫy → rừng', 'woods → 300 m field → woods', BLUE) +
    canopy(58, 82, 20) + canopy(272, 82, 20) +
    rect(24, 134, 86, 42, WATER, '#0284c7', 2, 6) +
    rect(110, 134, 114, 42, WARM, ORANGE, 2, 6) +
    rect(224, 134, 88, 42, WATER, '#0284c7', 2, 6) +
    same(352, 156, '?', RED, 36) +
    lab(200, 220, 'qua rẫy +4 °C, vô rừng mát', '+4 °C in field, cools back', INK),
    256
  );

  var figC2 = card(
    lab(200, 26, 'thử riêng độ che nắng', 'test shade level alone', BLUE) +
    rect(28, 118, 86, 44, WATER, '#0284c7', 2.2, 6) +
    rect(134, 118, 86, 44, WATER, '#0284c7', 2.2, 6) +
    path('M134,104 H220', LINE, 4, ' stroke-dasharray="6 4"') +
    rect(240, 118, 86, 44, WATER, '#0284c7', 2.2, 6) +
    path('M240,104 H326', LINE, 5) +
    same(362, 146, '?', RED, 36) +
    lab(200, 220, 'cách thử nào công bằng?', 'which test is fairest?', RED),
    256
  );

  var figP1 = card(
    lab(200, 26, 'nhân tố vô sinh vượt mức', 'abiotic factor past limit', BLUE) +
    rect(26, 76, 126, 98, '#ffffff', GREY, 2.2, 10) +
    lab(89, 132, 'vô sinh', 'abiotic', BLUE) +
    rect(176, 76, 126, 98, '#ffffff', GREY, 2.2, 10) +
    lab(239, 132, 'hữu sinh', 'biotic', LINE) +
    same(348, 132, '?', RED, 36) +
    lab(200, 220, 'chuyện nào do vô sinh?', 'which is abiotic?', INK),
    256
  );

  var figP2 = card(
    lab(200, 26, 'Hà: nước trong là đủ rồi?', 'Ha: clear water is enough?', RED) +
    rect(24, 112, 268, 58, WATER, '#0284c7', 2.2, 8) +
    path('M48,136 Q84,126 120,136 M168,146 Q204,136 240,146', '#0284c7', 2.2, ' stroke-linecap="round"') +
    same(346, 148, '?', RED, 36) +
    lab(200, 220, 'Hà còn thiếu đo thứ gì?', 'what else must be checked?', RED),
    256
  );

  var figP3 = card(
    lab(200, 26, 'trời ấm dần nhiều năm liền', 'climate warms over many years', RED) +
    path('M28,176 L156,74 L286,176', LINE, 3) +
    path('M98,120 H214', ORANGE, 3, ' stroke-dasharray="6 4"') +
    same(342, 132, '?', RED, 36) +
    lab(200, 220, 'nơi sống của cá cóc đổi sao?', 'how does its habitat shift?', RED),
    256
  );

  /* figP4: numeric — ZERO 210, 1050, 175, 4200 */
  var figP4 = card(
    lab(200, 26, 'số liệu đếm giả sử', 'assumed survey counts', BLUE) +
    rect(24, 62, 352, 54, '#e0f2fe', '#0284c7', 2, 10) +
    lab(200, 86, '5 đoạn × 20 m: 35 con', '5 plots × 20 m: 35 newts', INK) +
    rect(24, 130, 352, 54, '#ffffff', GREY, 2, 10) +
    lab(200, 154, 'cả khúc 600 m: ? con', 'full 600 m: ? newts', RED) +
    lab(200, 220, 'ước lượng bao nhiêu con?', 'how many newts in all?', INK),
    256
  );

  var figP5 = card(
    rect(14, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(41, 102, '1', BLUE, 26) +
    go(72, 93, 88, 93, LINE, 4) +
    rect(92, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(119, 102, '2', BLUE, 26) +
    go(150, 93, 166, 93, LINE, 4) +
    rect(170, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(197, 102, '3', BLUE, 26) +
    go(228, 93, 244, 93, LINE, 4) +
    rect(248, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(275, 102, '4', BLUE, 26) +
    go(306, 93, 322, 93, LINE, 4) +
    rect(326, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(353, 102, '5', BLUE, 26),
    190
  );

  /* figP6: 4 neutral white rows; zero collision with p4 numbers */
  var P6_ROWS = [
    ['A', '19', '47'],
    ['B', '31', '3'],
    ['C', '21', '8'],
    ['D', '26', '28']
  ];
  var figP6 = card(
    lab(200, 26, 'Khúc nào hợp cả hai mức?', 'Which fits both limits?', BLUE) +
    lab(54, 76, 'khúc', 'reach', INK) +
    lab(180, 76, 'nước (°C)', 'temp (°C)', INK) +
    lab(320, 76, 'rác/100 m', 'gear/100 m', INK) +
    P6_ROWS.map(function (r, i) {
      var y0 = 116 + i * 64;
      return rect(10, y0, 380, 58, '#ffffff', '#94a3b8', 2, 8,
        ' class="trow" data-reach="' + r[0] + '" data-temp="' + r[1] + '" data-trash="' + r[2] + '"') +
        same(54, y0 + 36, r[0], INK, 22) +
        same(180, y0 + 36, r[1] + ' °C', BLUE, 22) +
        same(320, y0 + 36, r[2], BLUE, 22);
    }).join(''),
    382
  );

  var figA1 = card(
    lab(200, 26, 'trên đông, khúc dưới thưa', 'many upstream, few below', RED) +
    rect(24, 118, 124, 44, WATER, '#0284c7', 2, 6) + newt(86, 140, 0.72) +
    rect(152, 82, 48, 34, '#e2e8f0', LINE, 2, 4) +
    go(176, 116, 176, 134, RED, 3.5) +
    rect(148, 118, 144, 44, '#e2e8f0', LINE, 2, 6) +
    same(342, 142, '?', RED, 36) +
    lab(200, 220, 'nghi gì và kiểm thế nào?', 'suspect and check what?', RED),
    256
  );

  var figA2 = card(
    lab(200, 26, 'trồng cây: cá cóc có về?', 'replanting: newts return?', BLUE) +
    canopy(74, 86, 20) + rect(26, 132, 124, 38, WATER, '#0284c7', 2, 6) +
    stump(218, 108) + rect(178, 132, 124, 38, WARM, ORANGE, 2, 6) +
    same(348, 136, '?', RED, 36) +
    lab(200, 220, 'so thế nào cho công bằng?', 'how to compare fairly?', RED),
    256
  );

  /* figA3: strictly neutral slate/grey/white (no hand holding newt, no answer hints) */
  var figA3 = card(
    lab(200, 26, 'em nhỏ đòi bắt cá cóc', 'child wants to catch newt', INK) +
    rect(24, 116, 256, 52, '#f1f5f9', '#64748b', 2.2, 8) +
    path('M76,144 Q112,126 154,136 Q184,142 198,144 Q176,156 144,154 Q108,158 76,144 Z', '#475569', 3) +
    same(342, 148, '?', '#334155', 36) +
    lab(200, 220, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    256
  );

  var altNewt = q('Cá cóc Tam Đảo nhìn ngang: thân nâu đen, bốn chân ngắn, đuôi dẹp và bụng cam có vằn đen.',
    'Side view of a Tam Dao newt: dark-brown body, four short legs, flat tail, and spotted orange belly.');
  var altShade = q('Tán cây xanh đậm che kín trên dòng suối xanh mát có cá cóc và nhiều chấm oxygen.',
    'Dark-green forest canopy shading a cool blue stream with a newt and many oxygen dots.');
  var altClear = q('Hai gốc cây bị chặt bên bờ suối, ba mũi tên nắng chiếu xuống dòng nước ấm chỉ còn ít oxygen.',
    'Cut tree stumps on the bank with three sun arrows heating a warm stream holding fewer oxygen dots.');
  var altRealNum = q('Số đo thật: suối bên Mỹ mất rừng tăng từ 14 lên 29 độ C; oxygen mỗi lít nước giảm từ 10,3 xuống 7,7 mg.',
    'Real figures: cleared US stream rose from 14 to 29 C; oxygen per litre dropped from 10.3 to 7.7 mg.');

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
    id: 'b8-tam-dao-newt',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Nhân tố sinh thái. Vì sao chặt cây trên bờ suối lại làm cá cóc dưới nước vắng dần?',
      'An extension of Ecological factors. Why does cutting bank trees make stream-dwelling Tam Dao newts vanish?'),
    terms: [
      q('nhân tố sinh thái', 'ecological factor'),
      q('nhân tố vô sinh', 'abiotic factor'),
      q('nhân tố hữu sinh', 'biotic factor'),
      q('nhân tố con người', 'human factor'),
      q('giới hạn sinh thái', 'ecological tolerance range'),
      q('quần thể', 'population'),
      q('mật độ', 'density'),
      q('môi trường sống', 'habitat'),
      q('lưỡng cư', 'amphibian'),
      q('oxygen', 'oxygen')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'DD KHÁM PHÁ', verified: '2027-01-02', title: q('Hai loài cá cóc có tên trong Sách đỏ Việt Nam', 'Two newts in Vietnam’s Red Data Book (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=PKTdb1KQdp0' },
      { kind: 'video', lang: 'en', source: 'Animal Fact Files', verified: '2027-01-02', title: q('Một loài cá cóc vùng núi châu Âu (tiếng Anh)', 'Alpine newt facts: a mountain salamander'), url: 'https://www.youtube.com/watch?v=GH6jK9IhTo8' }
    ],
    steps: {
      hook: {
        scenario: q('Cả nhà đi chơi Tam Đảo. Dưới suối trong có con vật nhỏ bằng bàn tay, lưng nâu đen sần sùi, bụng cam vằn vện bò trên đá. Bác giữ rừng nói đó là cá cóc: khúc trên còn, chứ khúc dưới chặt cây hai bên bờ thì vắng hẳn.',
          'Your family visits Tam Dao. In a clear stream, a hand-sized brown animal with a spotted orange belly crawls over rocks. A ranger says it is a newt—still here, yet vanished downstream after bank trees were cut.'),
        prompt: q('Theo con, chặt cây trên bờ thì liên quan gì tới con cá cóc sống dưới nước?',
          'Why do you think cutting trees on the bank affects a newt living in the water?'),
        figure: {
          svg: figHook,
          alt: q('Bên trái suối dưới tán cây có cá cóc; bên phải hai gốc cây bị chặt, nắng chiếu xuống suối ấm và có dấu hỏi đỏ.',
            'Left: shaded stream with a newt; right: cut stumps, sun heating the stream, and a red question mark.')
        },
        options: [
          { text: q('Cá cóc đẻ trứng trên lá cây ven bờ, nên mất cây thì nó hết chỗ đẻ trứng', 'Newts lay their eggs on bank leaves, so without trees there is nowhere to lay') },
          { text: q('Mất tán cây che nắng làm nước ấm lên, ít oxygen hơn và bớt mồi rơi', 'Losing tree shade warms the stream, cuts oxygen, and drops less food') },
          { text: q('Cây chặt xuống làm nước đục ngầu, cá cóc không còn thấy đường tìm mồi', 'Cutting trees turns the water muddy, so newts can no longer see their food') }
        ],
        answer: 1,
        reveal: q('Mất tán cây che nắng làm nước suối ấm lên, giữ được ít oxygen hơn và thiếu côn trùng rớt xuống làm mồi. Cá cóc Tam Đảo là loài gì, sống ở đâu, và chặt rừng làm nhiệt độ nước đổi tới mức nào?',
          'Losing shade lets sunlight warm the stream, lowers oxygen, and cuts insects falling in as prey. What kind of animal is the Tam Dao newt, and how much can clearing trees heat a stream?')
      },
      explore: {
        intro: q('Hai trò dưới đây giúp con đoán nhiệt độ một khúc suối giả sử lúc trưa hè và phân loại nhân tố sinh thái quanh cá cóc. Đoán trước rồi hình mới hiện kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'Both games let you predict temperature in an assumed noon stream and sort ecological factors around the newt. Guess first before the picture updates. Only your first guess counts.'),
        widget: 'b8-tam-dao-newt/lab',
        tasks: [
          { id: 'b8hc-t1', auto: true, text: q('Mở Trưa hè, nước suối mát hơn hay ấm hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open On a sunny noon, is the stream cooler or warmer? Get 4 cases right on the first guess.') },
          { id: 'b8hc-t2', auto: true, text: q('Mở Với cá cóc, đây là nhân tố nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open For the newt, which ecological factor is this? Get 4 cases right on the first guess.') },
          { id: 'b8hc-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao cá cóc không phải cá mà vẫn cần hàng cây bên bờ suối?', 'Answer for yourself, then tick: why is a newt not a fish, yet still needs bank trees?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cá cóc và cái dù tán rừng', 'The newt and its forest canopy'),
            items: [
              {
                svg: figNewt,
                alt: altNewt,
                text: q('Cá cóc là lưỡng cư có bốn chân, đuôi, da ẩm không vảy; sống ở nhiều vùng núi phía bắc nước ta.',
                  'Tam Dao newts are amphibians with four legs, a tail, and moist scaleless skin across northern mountain streams.')
              },
              {
                svg: figShade,
                alt: altShade,
                text: q('Tán cây ven bờ như cái dù chắn nắng, giữ nước suối mát và hoà tan được nhiều oxygen.',
                  'Bank canopies act like umbrellas blocking sun, keeping stream water cool with plenty of oxygen.')
              },
              {
                svg: figClear,
                alt: altClear,
                text: q('Mất tán cây, nắng chiếu thẳng làm nước ấm lên, lượng oxygen giảm nên cá cóc thưa dần.',
                  'Without canopy, direct sun warms the stream and lowers oxygen, so newts grow scarce.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Cá cóc là một loài cá? Không. Nó là lưỡng cư họ hàng xa với ếch: có bốn chân, không có vảy và không có vây.',
              'Is the newt a fish? No. It is an amphibian related to frogs, with four legs and no scales or fins.')
          },
          {
            type: 'check',
            question: mc('b8hc-c1', 'explain',
              q('Giả sử suối chảy khỏi rừng, băng qua 300 m rẫy trống, rồi lại vô rừng có mạch nước ngầm mát. Cuối rẫy ấm hơn 4 °C, vô rừng mát lại. Vì sao?',
                'Suppose a stream leaves forest, crosses a 300 m bare field (+4 °C warmer), then re-enters forest with cool groundwater and cools down. Why?'),
              [
                [q('Nước cọ xát vào đá sỏi khúc rẫy trống nên nóng lên rồi chảy êm lại', 'Water rubs against rocks in the open field to heat up then calms'),
                  q('Trong rừng suối cũng có đá, sao nước ở đó lại mát dần?', 'The forest stretch has rocks too, so why does the water cool there?')],
                [q('Qua rẫy nắng chiếu thẳng nung nước; vô rừng có tán che và nước ngầm mát', 'Sun warms the open stretch; forest shade and groundwater cool it back'),
                  q('Không có tán cây che nắng làm nước ấm thêm 4 °C, rồi bóng rừng cùng mạch nước ngầm hạ nhiệt trở lại.', 'Direct sun warms it by 4 °C across the bare stretch, then canopy shade and groundwater cool it again.'), true],
                [q('Càng chảy xuống thấp nước càng ấm dần, trong rừng hay ngoài rẫy đều vậy', 'Water always warms as it flows downhill, whether in the forest or in the open'),
                  q('Theo đề, vô rừng rồi nước ấm thêm hay mát lại?', 'According to the question, does the water warm or cool once back in the forest?')],
                [q('Đất rẫy có phân bón hoá học tự toả nhiệt mạnh làm nước nóng thêm 4 °C', 'Fertilizer in field soil gives off strong heat that warms water by 4 °C'),
                  q('Nếu do phân bón thì ban đêm khúc rẫy có ấm như buổi trưa không?', 'If fertilizer were the cause, would the field stretch be just as warm at night?')]
              ],
              q('Ở khúc rẫy 300 m không có tán cây, ánh nắng chiếu thẳng làm nước ấm thêm 4 °C. Khi chảy lại vào rừng, tán cây che bớt nắng cùng mạch nước ngầm mát làm nước nguội dần.',
                'Across the 300 m bare field, direct sunlight warms the stream by 4 °C. Back inside the forest, canopy shade plus cool groundwater lower the temperature again.'),
              {
                svg: figC1,
                alt: q('Suối chảy từ rừng qua 300 m rẫy nắng ấm thêm 4 độ C rồi vào rừng mát lại, kèm dấu hỏi đỏ.',
                  'Stream flowing from forest across a 300 m sunny field (+4 C) back into forest, with a red question mark.')
              })
          },
          {
            type: 'chain',
            title: q('Số đo thật, nhân tố sinh thái và rừng', 'Real figures, ecological factors, and forest'),
            items: [
              {
                svg: figRealNum,
                alt: altRealNum,
                text: q('Một suối bên Mỹ mất rừng tăng từ 14 lên 29 °C; oxygen mỗi lít nước giảm từ 10,3 còn 7,7 mg.',
                  'A cleared US stream rose from 14 to 29 °C; oxygen per litre fell from 10.3 to 7.7 mg.')
              },
              {
                svg: figFactors,
                alt: q('Hai khung so sánh nhân tố vô sinh như nắng, nhiệt độ, oxygen và nhân tố hữu sinh như mồi, vật săn mồi.',
                  'Two boxes comparing abiotic factors like sun, temperature, oxygen with biotic ones like prey and predators.'),
                text: q('Nhiệt độ, nắng, oxygen là vô sinh; mồi, thú săn là hữu sinh; mỗi loài có giới hạn sinh thái.',
                  'Temperature, sun, oxygen are abiotic; prey and predators are biotic; each species has a tolerance range.')
              },
              {
                svg: figForest,
                alt: q('Rừng ven suối thả lá rụng và côn trùng xuống nước cho cá cóc ăn, rễ cây giữ đất bờ không trôi.',
                  'Bank forest dropping leaves and insects into the stream for newts while roots hold the soil.'),
                text: q('Rừng bờ suối còn thả lá rụng, côn trùng làm mồi và giữ đất khỏi trôi xuống lòng suối.',
                  'Bank forests also drop leaves and insects for food and keep soil from washing into the stream.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Con vật sống dưới nước thì chẳng cần rừng trên bờ? Sai. Tán cây giữ nước suối mát và thả côn trùng làm mồi.',
              'Do stream animals not need bank forests? No. Bank trees keep water cool and drop insects as food.')
          },
          {
            type: 'check',
            question: mc('b8hc-c2', 'real-world',
              q('Giả sử muốn kiểm riêng ĐỘ CHE NẮNG làm nước ấm ít hay nhiều. Cách thử nào chắc nhất?',
                'Suppose you want to test whether SHADE LEVEL alone changes how much water warms. Which test is most reliable?'),
              [
                [q('12 máng cùng nước, 4 mức lưới che, mỗi mức 3 máng, đo lúc 13 giờ', 'Place 12 trays with equal water outside at 4 shade levels (3 each), and measure at 13:00'),
                  q('Giữ giống hệt lượng nước, giờ đo, chỉ đổi 4 mức che và lặp 3 máng mỗi mức rất công bằng.', 'Holding water volume and time fixed across 4 shade levels with 3 trays each makes a fair test.'), true],
                [q('Dùng 4 mức lưới che nhưng đặt máng sâu cạn khác nhau để coi thêm ảnh hưởng của độ sâu', 'Use 4 shade levels with different water depths to see depth effects at the same time'),
                  q('Nếu độ sâu nước cũng khác nhau, làm sao biết nước ấm lên là do lưới che hay do máng cạn?', 'If water depth also changes, how can you tell shade level rather than shallow depth warmed it?')],
                [q('Dùng đúng 1 máng nước: buổi sáng che lưới đo một lần, buổi chiều bỏ lưới đo thêm một lần', 'Use 1 tray: shade it and measure in the morning, then unshade and measure in the afternoon'),
                  q('Sáng và chiều nắng gắt khác nhau sẵn rồi; so hai khung giờ khác nhau có công bằng cho lưới che không?', 'Morning and afternoon sunlight differ already—is comparing two different times of day fair?')],
                [q('Bày 4 máng với 4 mức lưới che ngoài nắng rồi nhúng tay sờ thử đoán máng nào ấm mát hơn', 'Set out 4 trays under 4 shade levels and dip your hand in to guess which feels warmer'),
                  q('Hai bạn cùng nhúng tay có chắc nói giống nhau không? Mỗi mức đo được mấy lần?', 'Would two people dipping a hand surely agree? How many repeats does each level get?')]
              ],
              q('Phải giữ nguyên lượng nước và giờ đo (13 giờ), chỉ thay đổi 4 mức lưới che, mỗi mức lặp 3 máng (tổng 12 máng) để so sánh công bằng.',
                'Keep water volume and measurement time (13:00) identical, vary only 4 shade levels, and repeat 3 trays per level (12 trays total) for a fair test.'),
              {
                svg: figC2,
                alt: q('Ba máng nước giống nhau ngoài trời có mức lưới che khác nhau kèm dấu hỏi đỏ.',
                  'Three identical outdoor water trays under different shade meshes with a red question mark.')
              })
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Ra suối phải có người lớn; đừng bắt, đừng sờ cá cóc. Ai rớt xuống nước: la to gọi người lớn, đưa cây, ném phao, gọi 114 hoặc 113.',
              'Visit streams with an adult; never catch or touch newts. If someone falls in, shout for an adult, reach a pole, throw a float, call 114 or 113.')
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Ba ô nối nhau: tán cây trên bờ giữ nước suối mát giàu oxygen để cá cóc sinh sống.',
            'Three linked boxes: bank canopy keeps cool oxygen-rich water for Tam Dao newts.')
        },
        keyPoints: [
          { svg: figNewt, alt: altNewt, text: q('Cá cóc là lưỡng cư có bốn chân, sống ở suối mát dưới rừng.', 'Newts are four-legged amphibians living in cool forest streams.') },
          { svg: figShade, alt: altShade, text: q('Tán cây chắn nắng giúp suối mát và giữ được nhiều oxygen.', 'Canopy shade keeps streams cool and rich in oxygen.') },
          { svg: figClear, alt: altClear, text: q('Mất cây, nước ấm lên và ít oxygen khiến cá cóc thưa dần.', 'Without trees, warmer low-oxygen water makes newts scarce.') },
          { svg: figRealNum, alt: altRealNum, text: q('Suối bên Mỹ mất rừng lên 29 °C; oxygen giảm còn 7,7 mg/lít.', 'Cleared US stream hit 29 °C; oxygen fell to 7.7 mg/L.') }
        ],
        links: [
          { lesson: 'b8-ecological-factors', note: q('Nhiệt độ, ánh sáng và oxygen là nhân tố vô sinh có giới hạn sinh thái quyết định nơi cá cóc sống được.', 'Temperature, sunlight, and oxygen are abiotic factors with tolerance limits that shape where newts can live.') },
          { lesson: 'b8-environment', note: q('Giữ rừng đầu nguồn và giữ suối sạch giúp duy trì cân bằng tự nhiên và bảo vệ động vật hoang dã.', 'Keeping headwater forests and clean streams preserves natural balance and protects wildlife.') }
        ]
      },
      practice: {
        questions: [
          mc('b8hc-p1', 'connect',
            q('Nối với bài Nhân tố sinh thái. Chuyện nào cũng do một nhân tố VÔ SINH vượt mức chịu được, giống suối ấm làm cá cóc vắng?',
              'Link to Ecological factors. Which case is also caused by an ABIOTIC factor exceeding limits, like warm water driving newts away?'),
            [
              [q('Đàn gà con ở vườn vắng dần từng ngày vì có diều hâu hay sà xuống bắt', 'Backyard chicks disappear day by day because a hawk keeps swooping down'),
                q('Diều hâu là vật sống hay vật không sống?', 'Is a hawk a living thing or a non-living thing?')],
              [q('Ruộng lúa non bị thưa dần mảng lớn vì đàn ốc bươu kéo tới cắn ngang thân', 'Young rice thins out in patches because snails crawl in and chew the stems'),
                q('Ốc bươu là vật sống hay vật không sống?', 'Is a snail a living thing or a non-living thing?')],
              [q('Luống xà lách phơi giữa nắng gắt bị còi cọc, căng lưới che lại thì xanh tốt', 'Lettuce in harsh direct sun stays stunted until shade netting helps it thrive'),
                q('Ánh nắng và nhiệt độ cao là nhân tố vô sinh vượt giới hạn của rau xà lách, giống nắng nung suối.', 'Harsh sunlight and heat are abiotic factors past lettuce limits, just like sun warming the stream.'), true],
              [q('Hàng bắp mọc còi cọc chậm lớn vì đám cỏ dại mọc dày giành hết phân và chỗ', 'Corn stalks grow stunted because thick weeds crowd them and take nutrients'),
                q('Cỏ dại là vật sống hay vật không sống?', 'Is a weed a living thing or a non-living thing?')]
            ],
            q('Ánh nắng gắt là nhân tố vô sinh làm luống xà lách còi cọc, giống nước suối quá ấm làm cá cóc vắng. Diều hâu, ốc bươu và cỏ dại đều là nhân tố hữu sinh.',
              'Harsh sunlight is an abiotic factor stunting lettuce, just like overly warm water drives newts away. Hawks, snails, and weeds are all biotic factors.'),
            {
              svg: figP1,
              alt: q('Hai ô vô sinh và hữu sinh kèm dấu hỏi đỏ hỏi tình huống nào do nhân tố vô sinh vượt mức.',
                'Two boxes for abiotic and biotic with a red question mark asking which case is abiotic.')
            }),
          mc('b8hc-p2', 'find-error',
            q('Giả sử bạn Hà nói: “Nước suối này nhìn trong veo là đủ cho cá cóc sống khoẻ rồi.” Nhận xét nào chỉ đúng chỗ thiếu của Hà?',
              'Suppose Ha says: “This stream looks crystal clear, so that is enough for newts to thrive.” Which reply spots what Ha missed?'),
            [
              [q('Hà nhầm vì cá cóc chỉ thích nước thật đục bùn để dễ trốn khỏi rắn nước', 'Ha is wrong because newts only like muddy water so they can hide from snakes'),
                q('Bác giữ rừng chỉ cá cóc ở suối đục hay suối trong?', 'Did the ranger show the newt in a muddy stream or a clear one?')],
              [q('Hà đúng vì hễ nước trong veo là chắc chắn nước mát lạnh và nhiều oxygen', 'Ha is right because crystal-clear water is always icy cool and rich in oxygen'),
                q('Li nước nấu sôi để ấm cũng trong veo, vậy nhìn trong có biết ấm mát không?', 'A glass of warm boiled water is clear too, so does clear tell you warm or cool?')],
              [q('Hà nhầm vì chỉ cần nước chảy thật xiết tạo bọt là cá cóc sống tốt mọi nơi', 'Ha is wrong because fast foaming rapids alone let newts live anywhere'),
                q('Nước chảy mạnh mà nhiệt độ vượt quá mức chịu được thì cá cóc có ở lâu được không?', 'If fast water is still hotter than a newt’s tolerance limit, can it stay there?')],
              [q('Hà thiếu: nước trong chưa cho biết ấm mát hay lượng oxygen; cần đo thêm', 'Ha missed checks: clear water hides temperature and oxygen; measure both'),
                q('Mắt thường nhìn nước trong không đo được nhiệt độ hay lượng oxygen, nên vẫn phải đo các nhân tố đó.', 'Eyes cannot read temperature or oxygen from clarity alone, so both must still be measured.'), true]
            ],
            q('Nước nhìn trong veo chưa cho biết nước đang mát hay ấm, nhiều hay ít oxygen. Muốn biết có hợp với cá cóc không, phải đo cả nhiệt độ nước, lượng oxygen và các yếu tố khác.',
              'Clear water alone does not show whether the stream is cool or warm or how much oxygen it holds; temperature, oxygen, and other factors must be measured too.'),
            {
              svg: figP2,
              alt: q('Dòng suối trong xanh kèm dấu hỏi đỏ hỏi bạn Hà còn thiếu đo những yếu tố nào.',
                'Clear blue stream with a red question mark asking what else Ha needs to measure.')
            }),
          mc('b8hc-p3', 'what-if',
            q('Giả sử nhiều năm liền trời ấm dần, khúc suối lưng chừng núi vượt mức cá cóc chịu được. Chuyện gì dễ xảy ra nhất với nơi sống của nó?',
              'Suppose the climate warms for years until mid-mountain streams exceed what newts tolerate. What happens to their habitat?'),
            [
              [q('Nơi hợp lùi dần lên cao, càng lên gần đỉnh càng ít suối nên chỗ sống hẹp lại', 'Suitable habitat shifts higher, where fewer peak streams shrink space'),
                q('Cá cóc phải dạt lên vùng cao mát hơn, nhưng gần đỉnh núi diện tích và suối đều nhỏ nên nơi sống thu hẹp.', 'Newts retreat to cooler higher slopes, yet near mountaintops streams are sparser so habitat shrinks.'), true],
              [q('Cá cóc kéo nhau xuống đồng bằng, ở đó sông rộng hơn nên chỗ sống nhiều thêm', 'Newts move down to the lowlands, where wider rivers give them more places to live'),
                q('Nước ở đồng bằng ấm hơn hay mát hơn trên núi?', 'Is lowland water warmer or cooler than mountain water?')],
              [q('Nơi sống mở rộng ra gấp đôi vì nước ấm giúp cá cóc lớn nhanh hơn quanh năm', 'Habitat doubles in size because warmer water helps newts grow faster all year'),
                q('Nước đã vượt mức chịu được thì cá cóc lớn nhanh hay thưa đi?', 'Once water passes the limit, do newts grow faster or become fewer?')],
              [q('Cá cóc quen dần với nước ấm sau vài mùa nên vẫn ở nguyên khúc suối cũ như trước', 'Newts get used to warm water after a few seasons, so they stay in the same streams'),
                q('Đề nói nước đã vượt mức nào của cá cóc? Vượt rồi thì ở lâu được không?', 'Which limit has the water passed? Can newts stay for long beyond it?')]
            ],
            q('Khi lưng chừng núi quá ấm, vùng suối mát hợp với cá cóc lùi dần lên cao hơn. Càng gần đỉnh núi, diện tích nhỏ dần và ít suối hơn nên nơi sống của nó ngày càng thu hẹp.',
              'As mid-slopes grow too warm, cool suitable streams shift higher. Near mountain peaks there is less area and fewer streams, so newt habitat shrinks.'),
            {
              svg: figP3,
              alt: q('Sườn núi có vạch đứt mức nhiệt và mũi tên đỏ chỉ lên đỉnh kèm dấu hỏi đỏ.',
                'Mountain slope with a dashed temperature line and a red arrow pointing upward, plus a red question mark.')
            }),
          {
            id: 'b8hc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử khúc suối dài 600 m có rừng che đều. Nhóm khảo sát đếm ở 5 đoạn mẫu, mỗi đoạn dài 20 m, được tổng cộng 35 con cá cóc. Cả khúc ước lượng khoảng bao nhiêu con?',
              'Suppose a 600 m shaded stream is surveyed across 5 sample plots, each 20 m long, counting 35 newts in total. About how many newts live along the whole reach?'),
            figure: {
              svg: figP4,
              alt: q('Dữ liệu giả sử: 5 đoạn mẫu nhân 20 m đếm được 35 con, hỏi cả khúc suối 600 m ước lượng bao nhiêu con.',
                'Assumed survey: 5 plots times 20 m hold 35 newts, asking how many live along 600 m.')
            },
            answer: 210, tolerance: 0, unit: q('con', 'newts'),
            commonErrors: [
              { value: 1050, feedback: q('35 con là đếm được ở một đoạn hay ở cả năm đoạn?', 'Were the 35 newts counted in one plot or in all five?') },
              { value: 175, feedback: q('Con đã dùng tới chiều dài cả khúc suối chưa?', 'Have you used the length of the whole reach yet?') },
              { value: 4200, feedback: q('Mỗi đoạn mẫu dài bao nhiêu mét? Con đã dùng số đó chưa?', 'How long is each plot? Have you used that number yet?') }
            ],
            wrongFeedback: q('Nhóm đã đếm hết bao nhiêu mét suối? Cả khúc dài gấp mấy lần chỗ đã đếm?', 'How many metres of stream were counted? How many times longer is the whole reach?'),
            hint: q('Con tìm coi 35 con đó nằm trên tổng cộng bao nhiêu mét suối?', 'Over how many metres of stream in total were those 35 newts found?'),
            explain: q('Tổng chiều dài 5 đoạn mẫu là 5 · 20 = 100 m có 35 con. Cả khúc 600 m gấp 600 / 100 = 6 lần, nên ước lượng có 6 · 35 = 210 con.',
              'Five 20 m plots total 5 · 20 = 100 m holding 35 newts. The 600 m reach is 600 / 100 = 6 times longer, giving about 6 · 35 = 210 newts.')
          },
          {
            id: 'b8hc-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp 5 sự việc sau theo đúng thứ tự xảy ra khi hàng cây bên bờ suối bị chặt.',
              'Put these 5 events in the right order when trees along a stream bank are cut down.'),
            figure: {
              svg: figP5,
              alt: q('Năm ô trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên theo hàng ngang.',
                'Five empty boxes numbered 1, 2, 3, 4, 5 joined by arrows in a row.')
            },
            items: [
              { text: q('Cây hai bên bờ bị chặt', 'Trees on both banks are cut down') },
              { text: q('Nắng chiếu thẳng xuống mặt suối', 'Sunlight hits the stream surface directly') },
              { text: q('Nước suối ấm lên', 'The stream water warms up') },
              { text: q('Oxygen giữ trong nước bớt đi', 'Oxygen held in the water decreases') },
              { text: q('Cá cóc ở khúc đó thưa dần', 'Newts in that reach grow scarce') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Với mỗi cặp kề nhau, con tự hỏi: sự việc nào là nguyên nhân trực tiếp gây ra sự việc ngay sau nó?', 'For each neighbouring pair, ask: which event directly causes the very next one?'),
            explain: q('Cây hai bên bờ bị chặt làm nắng chiếu thẳng xuống mặt suối; nước suối ấm lên khiến oxygen giữ trong nước bớt đi, nên cá cóc ở khúc đó thưa dần.',
              'Cutting bank trees lets sunlight strike the stream directly; the water warms and holds less oxygen, so newts in that reach grow scarce.')
          },
          mc('b8hc-p6', 'real-world',
            q('Bảng ghi 4 khúc suối giả sử (nước 19 tới 31 °C; rác 3 tới 47 món mỗi 100 m). Chọn khúc hợp cá cóc: nước nhiều nhất 23 °C và nhiều nhất 12 món rác. Chọn khúc nào?',
              'The table lists 4 assumed reaches (water 19 to 31 °C; gear 3 to 47 items per 100 m). Pick a reach with at most 23 °C and at most 12 items. Which fits?'),
            [
              [q('Khúc A vì nước 19 °C mát nhất bảng dù có tới 47 món lưới dây câu', 'Reach A with coolest 19 °C water even though it has 47 gear items'),
                q('Khúc A mát nhất, còn cột rác thì sao?', 'Reach A is the coolest, but what does the gear column say?')],
              [q('Khúc B vì ít rác nhất bảng (3 món) dù nước trưa hè tới 31 °C', 'Reach B with fewest gear items (3) even though noon water hits 31 °C'),
                q('Khúc B ít rác nhất, còn cột nhiệt độ thì sao?', 'Reach B has the least gear, but what does the temperature column say?')],
              [q('Khúc C vì nước 21 °C và chỉ 8 món rác mỗi 100 m, đạt cả hai mức', 'Reach C with 21 °C water and 8 gear items per 100 m, fitting both limits'),
                q('Nước 21 °C là dưới mức 23 °C; 8 món rác là dưới mức 12 món.', 'Water at 21 °C is below the 23 °C limit, and 8 items is below the 12 limit.'), true],
              [q('Khúc D vì nước 26 °C và 28 món rác, số nào cũng nằm giữa bảng', 'Reach D, because 26 °C and 28 gear items are both middle values in the table'),
                q('Con đặt từng số của khúc D cạnh mức cần, số nào đạt?', 'Put each number for Reach D beside its limit. Which one passes?')]
            ],
            q('Khúc A có 47 món rác, quá mức 12 món. Khúc B nước 31 °C, quá mức 23 °C; khúc D vượt cả hai mức. Chỉ khúc C hợp cả hai.', 'Reach A has 47 gear items, over the 12 limit. Reach B is 31 °C, over 23 °C; Reach D is over both. Only Reach C fits both.'),
            {
              svg: figP6,
              alt: q('Bảng bốn khúc suối giả sử: A 19 độ C, 47 món; B 31 độ C, 3 món; C 21 độ C, 8 món; D 26 độ C, 28 món.',
                'Table of four assumed reaches: A 19 C, 47; B 31 C, 3; C 21 C, 8; D 26 C, 28.')
            })
        ]
      },
      apply: {
        intro: q('Ba tình huống kiểm tra nguồn nước bẩn, thiết kế thí nghiệm phục hồi rừng bờ suối và bảo vệ cá cóc ngoài đời. Mọi số liệu đều giả sử.',
          'Three real-world cases on checking stream pollution, testing bank-tree restoration, and protecting wild newts. All numbers are assumed.'),
        questions: [
          mc('b8hc-a1', 'real-world',
            q('Giả sử suối K vẫn rợp cây, nước mát, không ai bắt. 2 tháng nay khúc dưới thưa cá cóc, khúc trên vẫn đông; giữa có chỗ rửa xe xả xà bông. Nghi và kiểm sao?',
              'Suppose stream K stays shaded and cool with no catching. For 2 months newts vanished downstream yet stayed common upstream; a new carwash between them drains soap in. Check how?'),
            [
              [q('Nghi nước ấm lên vì mùa hè: gắn nhiệt kế ở hai khúc rồi ghi số mỗi trưa, trong 1 tháng', 'Suspect summer warming: put thermometers in both reaches and write down the noon reading for 1 month'),
                q('Đề nói nước còn mát hay đã ấm? Hai khúc suối khác nhau ở chỗ nào?', 'Does the question say the water is cool or warm? What differs between the two reaches?')],
              [q('Nghi nước xà bông làm bẩn; lấy mẫu nước đo, ngưng xả rồi đếm lại hai khúc', 'Suspect soapy runoff; sample both reaches, stop discharge, and recount it'),
                q('So sánh mẫu nước hai khúc rồi theo dõi sau khi ngưng xả giúp kiểm chứng đúng nguyên nhân gây thưa cá cóc.', 'Sampling both reaches and recounting after stopping runoff directly tests the cause of the decline.'), true],
              [q('Nghi rắn nước kéo tới khúc dưới: đếm rắn ở hai khúc mỗi tuần rồi so với số cá cóc', 'Suspect water snakes moved into the lower reach: count snakes in both reaches weekly and compare'),
                q('Đề có chi tiết nào nói rắn nhiều lên không? Giữa hai khúc có gì?', 'Does anything in the question point to more snakes? What lies between the two reaches?')],
              [q('Nghi thiếu mồi vì ít lá rụng: đếm côn trùng dưới đá ở hai khúc, mỗi tuần một lần, trong 4 tuần', 'Suspect less prey from fewer fallen leaves: count insects under rocks in both reaches weekly for 4 weeks'),
                q('Theo đề, cây hai bên khúc dưới có ít đi không?', 'According to the question, are there fewer trees along the lower reach?')]
            ],
            q('Rừng vẫn kín và nước vẫn mát nên nghi nước xà bông từ chỗ rửa xe làm bẩn khúc dưới. Cán bộ lấy mẫu nước hai khúc đem đo, cho ngưng xả vài tháng rồi đếm lại cá cóc hai khúc.',
              'With shade and cool water unchanged, soapy carwash runoff is the prime suspect. Officials sample both reaches, halt runoff for months, and recount newts before and after.'),
            {
              svg: figA1,
              alt: q('Suối K khúc trên có cá cóc, ở giữa có mũi tên đỏ chảy từ nhà xuống khúc dưới trống kèm dấu hỏi đỏ.',
                'Stream K with newts upstream, a red drainage arrow midway into an empty lower reach, and a red question mark.')
            }),
          mc('b8hc-a2', 'real-world',
            q('Giả sử muốn biết trồng lại cây trên bờ có làm cá cóc đông lại không. Cách so nào công bằng nhất?',
              'Suppose you want to test whether replanting bank trees brings newts back. Which comparison is fairest?'),
            [
              [q('Trồng cây ở 1 khúc suối trên đỉnh núi mát, so với 1 khúc suối trụi cây dưới chân núi', 'Replant 1 cool mountaintop reach and compare with 1 bare reach at the foothills'),
                q('Đỉnh núi và chân núi khác sẵn độ cao và nhiệt độ; làm sao biết cá cóc đông hơn là nhờ trồng cây?', 'Mountaintop and foothills already differ in elevation and temperature—how could you isolate tree planting?')],
              [q('Trồng cây ở 3 khúc suối rồi đếm cá cóc đúng một tháng sau khi trồng để chốt kết quả', 'Replant 3 reaches and count newts one month later to decide right away'),
                q('Cây con mới trồng một tháng đã kịp tạo tán rợp che mát mặt suối chưa?', 'Can saplings planted just one month ago grow enough canopy to shade the stream?')],
              [q('Trồng cây ở 6 khúc suối mất cây khác nhau mà không giữ khúc đối chứng nào để so', 'Replant 6 cleared reaches without keeping any unplanted control reaches'),
                q('Nếu không có khúc để nguyên để so sánh, làm sao biết cá cóc tăng do trồng cây hay do thời tiết năm đó?', 'Without unplanted control reaches, how could you tell trees rather than weather caused any change?')],
              [q('Chọn 6 khúc mất cây cùng dài, cùng độ cao: 3 trồng cây, 3 để nguyên; đếm giống nhau 6 năm', 'Pick 6 equal cleared reaches at one height: replant 3, leave 3 bare, and count the same way for 6 years'),
                q('Có 3 cặp đối chứng cùng điều kiện và theo dõi đủ 6 năm cho cây lên tán giúp kết luận đáng tin.', 'Matched control reaches tracked the same way over 6 years as canopies grow give a fair test.'), true]
            ],
            q('Cần chọn 6 khúc suối mất cây dài bằng nhau, cùng độ cao: 3 khúc trồng lại cây, 3 khúc để nguyên làm đối chứng; mỗi năm đếm cùng một cách suốt 6 năm.',
              'Choose 6 cleared reaches of equal length and elevation: replant 3 and leave 3 bare as controls, counting newts the same way each year for 6 years.'),
            {
              svg: figA2,
              alt: q('Bên trái suối trồng lại cây xanh, bên phải suối vẫn còn gốc cây kèm dấu hỏi đỏ.',
                'Left: replanted stream bank; right: cleared bank with stumps, plus a red question mark.')
            }),
          {
            id: 'b8hc-a3', type: 'open', kind: 'explain',
            prompt: q('Đi suối cùng gia đình, em nhỏ thấy cá cóc bụng cam đẹp quá liền đòi bắt bỏ chai đem về nuôi. Con nói gì và làm gì?',
              'On a family stream trip, a younger child loves the newt’s orange belly and wants to catch it in a bottle as a pet. What do you say and do?'),
            figure: {
              svg: figA3,
              alt: q('Hình vẽ trung tính màu xám một con cá cóc dưới suối kèm dấu hỏi xám bên phải.',
                'Neutral grey drawing of a newt in a stream with a grey question mark on the right.')
            },
            points: [
              q('Nói nó cần suối mát, bỏ chai nước ấm khó sống và là loài luật bảo vệ.', 'Explain it needs cool streams, struggles in warm bottles, and is protected by law.'),
              q('Rủ em ngồi cạnh người lớn ngắm, chụp hình rồi để yên cá cóc ở suối.', 'Invite the child to watch beside adults, take a photo, and leave it undisturbed.'),
              q('Đá suối trơn nên nắm tay em giữ an toàn và gọi người lớn đi cùng.', 'Stream rocks are slippery, so hold the child’s hand and call an adult.')
            ],
            model: q('Mình nắm tay em cho khỏi trượt trên đá, kêu người lớn lại rồi nói: nó cần suối mát, bỏ vô chai nước ấm lên là khó sống, mà luật cũng bảo vệ nó. Hai đứa mình ngồi cạnh người lớn ngắm, chụp tấm hình rồi để yên nó ở suối nhé.', 'I hold the child’s hand so we do not slip, call an adult over and say: it needs a cool stream and struggles in a warm bottle, and the law protects it. Let’s sit beside an adult, watch, take a photo and leave it in the stream.'),
            explain: q('Giải thích cá cóc cần suối mát và được luật bảo vệ; nắm tay em nhỏ tránh đá trơn, gọi người lớn và chỉ ngắm, chụp hình rồi để yên.',
              'Explain newts need cool streams and legal protection; hold the child’s hand on slippery rocks, call an adult, and only watch or photograph.')
          }
        ],
        mission: q('Lấy hai li nhựa giống nhau, rót lượng nước bằng nhau. Một li để ngoài nắng, một li để dưới bóng cây hay dưới cái ghế. Cứ 20 phút nhúng ngón tay hay dùng nhiệt kế đo coi li nào ấm hơn, ghi 3 lần vào bảng kẻ sẵn rồi đổ nước tưới cây. Viết 2 câu: li nào ấm lên mau hơn, và cái bóng đó giống thứ gì bên bờ suối.',
          'Take two identical plastic cups with equal water. Put one in direct sun and one under tree shade or a chair. Every 20 min test with a finger or thermometer to see which is warmer, record 3 times in a table, then water plants. Write 2 sentences: which warmed faster, and what that shade matches on a stream bank.')
      },
      review: {
        cards: [
          {
            id: 'b8hc-r1',
            front: q('Cá cóc Tam Đảo là loài gì và sống ở môi trường nào?', 'What kind of animal is the Tam Dao newt, and where does it live?'),
            back: q('Là lưỡng cư có bốn chân, có đuôi, da ẩm không vảy; sống ở suối mát dưới tán rừng kín tại nhiều vùng núi phía bắc nước ta.', 'An amphibian with four legs, a tail, and moist scaleless skin living in cool shaded mountain streams in northern Vietnam.')
          },
          {
            id: 'b8hc-r2',
            front: q('Vì sao chặt cây hai bên bờ suối lại làm cá cóc dưới nước thưa dần?', 'Why does cutting bank trees make stream newts grow scarce?'),
            back: q('Mất tán cây che nắng làm nước suối ấm lên, giữ ít oxygen hơn và mất lá rụng, côn trùng làm mồi cùng rễ giữ đất.', 'Losing canopy shade lets sun warm the stream, cuts oxygen, and removes fallen leaves, insect prey, and soil-holding roots.')
          },
          {
            id: 'b8hc-r3',
            front: q('Số đo thật bên Mỹ và của EPA cho thấy mất rừng làm nhiệt độ và oxygen nước đổi ra sao?', 'What do real US stream and EPA data show about temperature and oxygen after clearing?'),
            back: q('Một suối nhỏ bên Mỹ tăng nhiệt độ cao nhất năm từ 14 °C lên 29 °C; lượng oxygen tối đa giảm từ 10,3 còn 7,7 mg/lít.', 'A cleared US stream rose from 14 to 29 °C peak; maximum oxygen dropped from 10.3 to 7.7 mg/L.')
          },
          {
            id: 'b8hc-r4',
            front: q('Kể tên các nhóm nhân tố sinh thái tác động lên cá cóc Tam Đảo?', 'What ecological factor groups act on the Tam Dao newt?'),
            back: q('Vô sinh (nhiệt độ nước, ánh nắng, oxygen), hữu sinh (ấu trùng mồi, rắn nước) và nhân tố con người (chặt cây, lưới bỏ lại, đường sát suối).', 'Abiotic (water temperature, sunlight, oxygen), biotic (insect larvae, water snakes), and human factors (logging, old nets, bank roads).')
          },
          {
            id: 'b8hc-r5',
            front: q('Khi ra suối ngắm thiên nhiên cần nhớ quy tắc an toàn nào?', 'What safety rule must you remember when visiting a stream?'),
            back: q('Ra suối phải có người lớn; đừng bắt, đừng sờ cá cóc. Ai rớt xuống nước: la to gọi người lớn, đưa cây, ném phao, gọi 114 hoặc 113.', 'Visit streams with an adult; never catch or touch newts. If someone falls in, shout for an adult, reach a pole, throw a float, call 114 or 113.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
