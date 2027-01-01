/* Lesson: c8-pool-test — Hồ bơi trong veo: sao sáng nào cũng phải nhỏ màu thử nước? /
 * The clear pool: why test its water with colour drops every day?
 * Mở rộng KHTN 8 — Hoá học: Acid, base, thang pH và Dung dịch.
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng;
 * các liên kết ngoài không thuộc YouTube bị bộ lọc URL chặn nên chỉ ghi tên/miền tài liệu):
 * - CDC (cdc.gov/healthy-swimming/about/home-pool-and-hot-tub-water-treatment-and-testing.html) [trích]:
 *   nên giữ pH 7,0 tới 7,8 và chlorine ít nhất 1 ppm (1 mg mỗi lít); đo ít nhất 2 lần mỗi ngày;
 *   pH lên cao, nhất là trên 8,0, thì chlorine diệt khuẩn kém; pH dưới 7,0 thì ống dễ bị ăn mòn;
 *   mồ hôi, bụi bẩn và nắng làm hao chlorine.
 * - CDC (cdc.gov/healthy-swimming/prevention/preventing-eye-irritation-from-pool-chemicals.html) [trích]:
 *   mùi "chlorine" ở hồ bơi phần lớn là chloramine, sinh ra khi chlorine gặp mồ hôi, bụi, nước tiểu;
 *   tắm tráng 1 phút trước khi xuống giúp bớt.
 * - AN TOÀN: CDC (cdc.gov/healthy-swimming/safety/what-you-can-do-to-stay-healthy-in-swimming-pools.html) [trích]:
 *   hoá chất hồ bơi dùng sai gây thương tích nặng, hơn một phần ba số ca là trẻ em và thiếu niên;
 *   phải cất kĩ, xa trẻ em.
 * - Video tham khảo (kiểm 2027-01-01):
 *   + VINA POOL, https://www.youtube.com/watch?v=GNTLLuq8P18 [đọc trọn lời thoại, tiếng Việt]
 *   + The All-Rounder, https://www.youtube.com/watch?v=hE7WE1nW2EQ [đọc trọn lời thoại, tiếng Anh, 56 giây]
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu trong câu hỏi (c1, c2, p1, p3, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-pool-test/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot;
  var poolBox = D.poolBox, clDots = D.clDots, dirtDots = D.dirtDots;
  var testTube = D.testTube, colorChart = D.colorChart, redDrop = D.redDrop;

  var INK = '#0f172a', BLUE = '#1d4ed8', POOL = '#bae6fd', POOLBD = '#0284c7',
    GREEN = '#15803d', CL = '#16a34a', BROWN = '#92400e', RED = '#dc2626',
    AMBER = '#d97706', PINK = '#f472b6', PURPLE = '#a855f7', SLATE = '#64748b',
    LINE = '#334155';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg|L|ml|giờ|ngày|tháng|lần|giọt|mẫu|cm|hồ|câu|ly|lượt)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (mg|L|ml|h|hours?|days?|months?|times?|drops?|samples?|cm|pools?|cases?|glasses?|rounds?)(?![a-z²³])/g, '$1\u00a0$2');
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
    rect(14, 14, 218, 160, '#eff6ff', BLUE, 2, 10) +
    poolBox(24, 96, 118, 66) +
    testTube(154, 48, 22, 62, '#fde047') + testTube(182, 48, 22, 62, PINK) +
    redDrop(165, 30) + colorChart(152, 122, 14, 24) +
    rect(246, 32, 138, 124, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 106, '?', RED, 40) +
    lab(200, 210, 'trong veo sao vẫn phải đo?', 'clear water—why test daily?', BLUE),
    246
  );

  var figChlorine = card(
    rect(14, 14, 372, 142, '#eff6ff', BLUE, 2, 10) +
    poolBox(26, 30, 142, 110) +
    clDots([[48, 56], [82, 66], [116, 54], [142, 72], [58, 110], [102, 116], [140, 112]]) +
    go(176, 84, 214, 84, LINE, 3.5) +
    poolBox(222, 30, 152, 110) +
    clDots([[248, 64], [336, 112]]) +
    dirtDots([[278, 72], [306, 98], [344, 66], [268, 114]]) +
    lab(200, 192, 'chlorine hao dần trong ngày', 'chlorine drops over the day', GREEN),
    226
  );

  var figPh = card(
    rect(14, 14, 372, 142, '#fefce8', AMBER, 2, 10) +
    testTube(36, 34, 34, 104, PINK) + redDrop(53, 22) +
    go(82, 86, 124, 86, BLUE, 3.5) +
    colorChart(138, 58, 48, 56) +
    same(162, 142, '0', AMBER, 22) + same(238, 142, '7', GREEN, 22) + same(314, 142, '14', PURPLE, 22) +
    lab(200, 192, 'chất chỉ thị đổi màu theo pH', 'indicator shifts with pH', PURPLE),
    226
  );

  var figRealNum = card(
    lab(200, 26, 'Hai con số thật (CDC)', 'Two real numbers (CDC)', INK) +
    rect(4, 62, 392, 58, '#f0fdf4', GREEN, 2, 10) +
    lab(200, 86, 'pH hồ bơi: từ 7,0 tới 7,8', 'Pool pH: 7.0 to 7.8', GREEN) +
    rect(4, 132, 392, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 154, 'Đo ít nhất 2 lần mỗi ngày', 'Test at least 2 times daily', BLUE),
    208
  );

  var figSummary = card(
    rect(16, 18, 168, 108, '#eff6ff', BLUE, 2, 10) +
    poolBox(28, 32, 144, 80) + clDots([[52, 58], [96, 82], [142, 62]]) +
    rect(216, 18, 168, 108, '#fefce8', AMBER, 2, 10) +
    testTube(232, 32, 26, 76, PINK) + colorChart(270, 52, 22, 34) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(102, 168, 'clo hao dần', 'Cl drops', GREEN) +
    lab(298, 168, 'đo pH đổi màu', 'pH colour', PURPLE) +
    lab(102, 228, 'pH 7,0–7,8', 'pH 7.0–7.8', BLUE) +
    lab(298, 228, 'cấm đụng can', 'touch nothing', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 102, 146, '#f8fafc', LINE, 2, 10) +
    poolBox(24, 80, 86, 74) + lab(67, 44, '7,4', '7.4', BLUE, 22) +
    rect(128, 20, 102, 146, '#f8fafc', LINE, 2, 10) +
    poolBox(136, 80, 86, 74, { fill: '#bbf7d0', stroke: '#4d7c0f' }) + lab(179, 44, '8,6', '8.6', PURPLE, 22) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'sao hồ pH 8,6 lại ngả xanh?', 'why does pH 8.6 turn green?', BLUE),
    246
  );

  var figC2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    poolBox(26, 62, 194, 88) +
    rect(34, 30, 32, 22, '#e2e8f0', LINE, 1.4, 4) +
    rect(74, 30, 32, 22, '#ffffff', LINE, 1.4, 4) +
    rect(114, 30, 32, 22, '#e2e8f0', LINE, 1.4, 4) +
    rect(154, 30, 32, 22, '#ffffff', LINE, 1.4, 4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'đo tắm tráng cách nào chắc?', 'which rinse study is clearest?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    rect(32, 60, 68, 64, '#f8fafc', PURPLE, 2, 8) + lab(66, 86, '8,4', '8.4', PURPLE, 22) +
    go(106, 92, 140, 92, BLUE, 3.5) +
    rect(146, 60, 68, 64, '#f8fafc', BLUE, 2, 8) + lab(180, 86, '7,4', '7.4', BLUE, 22) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'châm chất loại nào về 7,4?', 'add what kind to reach 7.4?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    poolBox(26, 86, 194, 68) +
    path('M68,78 Q62,62 68,48 M116,78 Q110,62 116,48 M164,78 Q158,62 164,48', SLATE, 2.4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Khang nhầm ở đâu?', 'where is Khang wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    poolBox(26, 80, 194, 76) +
    /* Thang kim loại xuống hồ */
    path('M76,34 V144 M118,34 V144 M76,66 H118 M76,98 H118 M76,128 H118', SLATE, 3.2) +
    lab(176, 44, 'pH 5,8', 'pH 5.8', AMBER, 22) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'pH 5,8 lâu thì thang sao?', 'what happens to metal at 5.8?', RED),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#eff6ff', BLUE, 2, 10, ' class="p4-tile"') +
    lab(101, 38, 'mở 2,4 mg/L', 'open 2.4 mg/L', BLUE) +
    rect(206, 14, 186, 64, '#fff7ed', AMBER, 2, 10, ' class="p4-tile"') +
    lab(299, 38, 'hao 0,2/giờ', 'drop 0.2/h', AMBER) +
    rect(8, 88, 186, 64, '#fef2f2', RED, 2, 10, ' class="p4-tile"') +
    lab(101, 112, 'mức gọi 1 mg', 'call at 1 mg', RED) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 130, '?', RED, 30) +
    lab(200, 198, 'sau mấy giờ tới mức gọi?', 'hours until staff are called?', RED),
    236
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
      ['A', '7,4', '0,3'],
      ['B', '8,3', '2,0'],
      ['C', '7,5', '1,8'],
      ['D', '6,6', '0,6']
    ];
    var s = lab(56, 28, 'Hồ', 'Pool', INK) +
      same(172, 52, 'pH', PURPLE, 22) +
      lab(312, 28, 'Clo (mg/L)', 'Cl (mg/L)', BLUE) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-pool="' + r[0] + '" data-ph="' + r[1] + '" data-cl="' + r[2] + '"') +
        same(56, y0 + 37, r[0], INK) +
        lab(172, y0 + 25, r[1], r[1].replace(',', '.'), INK) +
        lab(312, y0 + 25, r[2], r[2].replace(',', '.'), INK);
    });
    return card(s + lab(200, 340, 'hồ nào đạt cả hai chuẩn?', 'which pool meets both?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 20, 102, 146, '#f8fafc', LINE, 2, 10) +
    path('M24,48 L67,30 L110,48 Z', LINE, 2, '#cbd5e1') +
    poolBox(24, 72, 86, 82) +
    rect(128, 20, 102, 146, '#f8fafc', LINE, 2, 10) +
    dot(179, 44, 12, '#facc15', AMBER, 1.8) +
    poolBox(136, 72, 86, 82) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(26, 46, 194, 108, POOL, POOLBD, 2, 10) +
    testTube(58, 54, 22, 36, '#e0f2fe') +
    testTube(160, 98, 22, 42, '#e0f2fe') +
    path('M146,50 V120', LINE, 1.8) +
    same(114, 92, '40', LINE, 22) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so sát mặt và sâu 40 cm?', 'surface vs 40 cm: how fair?', BLUE),
    246
  );

  var figA3 = card(
    rect(20, 24, 210, 138, '#f8fafc', LINE, 2, 10) +
    /* Cửa phòng hé mở, can và xô vẽ hoàn toàn bằng nét xám trung tính */
    rect(46, 42, 68, 104, '#e2e8f0', LINE, 1.8, 4) +
    path('M46,42 L94,54 V146 L46,146 Z', LINE, 1.8, '#cbd5e1') +
    rect(134, 96, 34, 48, '#e2e8f0', LINE, 1.8, 4) +
    rect(176, 104, 34, 40, '#e2e8f0', LINE, 1.8, 4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 198, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    238
  );

  var altChlorine = q('Hồ bơi bên trái nhiều chấm chlorine xanh lá, bên phải còn ít hơn khi gặp chấm bụi và mồ hôi nâu.',
    'Left pool has many green chlorine dots; right pool has fewer left after meeting brown dust and sweat dots.');
  var altPh = q('Ống thử nhỏ giọt thuốc thử đỏ đổi sang hồng rồi so với dãy bốn ô màu thang pH từ 0 qua 7 tới 14.',
    'Test tube with red indicator drops turns pink and is compared with a 4-square colour chart from pH 0 through 7 to 14.');
  var altReal = q('Hai khung số thật từ CDC: pH hồ bơi từ 7,0 tới 7,8; đo pH và chlorine ít nhất 2 lần mỗi ngày.',
    'Two real CDC boxes: pool pH from 7.0 to 7.8; test pH and chlorine at least 2 times every day.');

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
    id: 'c8-pool-test',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Acid, base và Dung dịch: nước hồ bơi trong veo, sao ngày nào cũng nhỏ màu thử nước?',
      'An Acids, bases and Solutions extension: pool water looks crystal clear, so why test it with colour drops daily?'),
    terms: [
      q('dung dịch', 'solution'),
      q('nồng độ', 'concentration'),
      q('acid', 'acid'),
      q('base', 'base'),
      q('thang pH', 'pH scale'),
      q('trung tính', 'neutral'),
      q('chất chỉ thị', 'indicator'),
      q('phản ứng hoá học', 'chemical reaction')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VINA POOL', verified: '2027-01-01',
        title: q('Người ta thử pH và chlorine của nước hồ bơi thế nào?', 'How pool water is tested for pH and chlorine (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=GNTLLuq8P18' },
      { kind: 'video', lang: 'en', source: 'The All-Rounder', verified: '2027-01-01',
        title: q('Trong nước hồ bơi có gì? (tiếng Anh)', 'What is in pool water?'),
        url: 'https://www.youtube.com/watch?v=hE7WE1nW2EQ' }
    ],
    steps: {
      hook: {
        scenario: q('Sáng sớm tới hồ bơi, con thấy chú quản lí múc nước hồ vô ống nhỏ hai ngăn, nhỏ mấy giọt rồi lắc nhẹ. Một ngăn ửng vàng, một ngăn ửng hồng. Chú đưa lên so với dãy ô màu in sẵn rồi ghi sổ, dù nước hồ vẫn trong veo.',
          'Early at the pool, you see the attendant scoop water into a twin test tube, add a few drops, and shake. One side turns yellow, the other pink. He matches both to a colour chart and logs them, even though the pool looks crystal clear.'),
        prompt: q('Nước hồ bơi vẫn trong veo, nhìn chẳng thấy gì lạ, sao sáng nào chú quản lí cũng phải nhỏ màu thử nước?',
          'Pool water looks crystal clear with nothing strange in sight, so why test it with colour drops every morning?'),
        figure: { svg: figHook, alt: q('Hồ bơi nước xanh nhạt cạnh hai ống thử ửng vàng và hồng, bảng bốn ô màu và khung dấu hỏi.', 'Light-blue pool beside twin test tubes turning yellow and pink, four-square colour chart, and a question mark.') },
        options: [
          { text: q('Để pha thêm phẩm màu xanh cho nước hồ bơi trông đẹp mắt và mát hơn dưới nắng', 'To mix blue dye into the water so the pool looks brighter and cooler under sunlight') },
          { text: q('Chlorine diệt khuẩn hao dần và pH lệch mà mắt thường không thấy được', 'Germ-killing chlorine drops and pH drifts with no visible change') },
          { text: q('Vì chỉ cần nhỏ thuốc thử vô một ống nhỏ là đủ lọc sạch vi khuẩn cho cả hồ bơi', 'Because dripping test drops into one small tube cleans germs out of the whole pool') }
        ],
        answer: 1,
        reveal: q('Nước hồ có chất diệt khuẩn chứa chlorine hao dần khi phản ứng với vi khuẩn, bụi, mồ hôi, và pH cũng đổi dần. Mắt thường không thấy được nên phải nhỏ chất chỉ thị đo màu mỗi ngày.',
          'Pool water holds chlorine sanitizer that drops as it reacts with germs, dust, and sweat, and pH drifts too. Neither is visible by eye, so daily colour-indicator tests are needed.')
      },
      explore: {
        intro: q('Hồ mẫu sáng có 2 mg chlorine mỗi lít, trưa còn 1,5 mg ở trò 1 là tình huống giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The sample pool starting at 2 mg/L chlorine and reaching 1.5 mg/L by noon in game 1 is a supposed model. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'c8-pool-test/lab',
        tasks: [
          { id: 'c8hb-t1', auto: true, text: q('Mở Tới trưa chlorine còn bao nhiêu? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How much chlorine stays by noon? Get 4 cases right on the first guess.') },
          { id: 'c8hb-t2', auto: true, text: q('Mở Chất nào làm việc này? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which substance does this? Get 4 cases right on the first guess.') },
          { id: 'c8hb-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm chlorine còn ít hơn, nhiều hơn hay vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes leave less, more, or the same chlorine?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao nước trong vẫn phải đo chlorine và pH', 'Why clear water still needs chlorine and pH tests'),
            items: [
              { svg: figChlorine, alt: altChlorine,
                text: q('Nước hồ là **dung dịch** pha lượng nhỏ chất diệt khuẩn chứa chlorine với **nồng độ** được kiểm soát.', 'Pool water is a **solution** holding a controlled **concentration** of chlorine sanitizer.') },
              { svg: figChlorine, alt: altChlorine,
                text: q('Chlorine tham gia **phản ứng hoá học** với vi khuẩn, bụi và mồ hôi nên hao dần trong ngày.', 'Chlorine undergoes a **chemical reaction** with germs, dust, and sweat, so it drops during the day.') },
              { svg: figPh, alt: altPh,
                text: q('**Thang pH** từ 0 tới 14: dưới 7 là **acid**, 7 là **trung tính**, trên 7 là **base**.', 'The **pH scale** runs 0 to 14: below 7 is **acid**, 7 is **neutral**, above 7 is **base**.') },
              { svg: figPh, alt: altPh,
                text: q('Thuốc thử là **chất chỉ thị** đổi màu theo pH để người có tay nghề biết cần chỉnh không.', 'The test drop is an **indicator** that changes colour with pH so trained staff know whether to adjust.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nước trong veo là chắc chắn đạt, khỏi cần đo? Không: chlorine và pH thay đổi mà mắt thường không thấy được.', 'Does clear water mean no test is needed? No: chlorine and pH shift with no change visible by eye.') },
          {
            type: 'check',
            question: mc('c8hb-c1', 'explain',
              q('Giả sử hai hồ cùng cỡ đều có 2 mg chlorine mỗi lít; hồ trái pH 7,4 nước trong, hồ phải pH 8,6 vách trơn nhớt, nước ngả xanh. Vì sao?',
                'Suppose two equal pools both hold 2 mg/L chlorine; the left at pH 7.4 is clear, the right at pH 8.6 has slimy walls and greenish water. Why?'),
              [
                [q('Môi trường pH 8,6 làm nước trong hồ phải ấm nóng hơn nên rong rêu mọc nhanh khắp vách hồ', 'A pH of 8.6 makes the right pool warmer, letting algae grow fast along the walls'),
                  q('Độ pH trên 7 có tự làm tăng nhiệt độ của cả một hồ nước bơi lên không?', 'Does a pH above 7 heat up a swimming pool on its own?')],
                [q('Các chất có tính base ở pH 8,6 vốn mang sẵn màu xanh lá đậm nên nhuộm xanh toàn bộ nước hồ', 'Basic substances at pH 8.6 are naturally dark green, so they dye the whole pool green'),
                  q('Nước có tính base nhẹ thường trong suốt; còn vách hồ trơn nhớt là dấu hiệu của thứ gì?', 'Mildly basic water is colourless—what causes slimy walls and green colour in a pool?')],
                [q('Mức pH quá cao làm chlorine diệt vi khuẩn và rong rêu yếu đi nhiều dù lượng đo vẫn bằng nhau', 'Too high a pH makes chlorine much weaker at killing germs and algae even at equal levels'),
                  q('Khi pH lên quá cao (nhất là trên 8,0), chlorine diệt khuẩn và rong yếu đi nên vách hồ dễ trơn nhớt, ngả xanh.', 'When pH climbs too high (especially over 8.0), chlorine sanitizes poorly so algae and slime grow.'), true],
                [q('Hồ phải thực chất có lượng chlorine ít hơn hẳn hồ trái nhưng ống đo màu bị nhìn nhầm số', 'The right pool actually has far less chlorine than the left, and the colour test was misread'),
                  q('Đề đã cho rõ cả hai hồ đều đo được 2 mg chlorine mỗi lít; yếu tố nào giữa hai hồ đang khác nhau?', 'The problem states both pools measured 2 mg/L chlorine—which factor actually differs between them?')]
              ],
              q('Cả hai hồ đều có 2 mg chlorine mỗi lít nhưng khác nhau ở pH. Khi pH lên quá cao như 8,6, khả năng diệt vi khuẩn và rong rêu của chlorine giảm mạnh khiến vách hồ trơn nhớt và nước ngả xanh.',
                'Both pools have 2 mg/L chlorine, yet differ in pH. At a high pH like 8.6, chlorine loses much of its germ- and algae-killing power, leaving slimy walls and green water.'),
              { svg: figC1, alt: q('Hồ trái pH 7,4 nước xanh trong, hồ phải pH 8,6 nước ngả xanh lá cạnh khung dấu hỏi.', 'Left pool at pH 7.4 with clear blue water; right pool at pH 8.6 with greenish water beside a question mark.') })
          },
          {
            type: 'chain',
            title: q('Giữ pH đúng chuẩn và hai con số thật', 'Keeping pH in range and two real numbers'),
            items: [
              { svg: figPh, alt: altPh,
                text: q('Nếu pH lệch, người có tay nghề châm chất có tính acid hoặc base theo khối lượng tính sẵn.', 'If pH drifts, trained staff add a measured mass of acidic or basic adjuster.') },
              { svg: figRealNum, alt: altReal,
                text: q('Theo CDC, nước hồ bơi nên giữ thang pH trong khoảng 7,0 tới 7,8.', 'According to the CDC, swimming pool water should stay between pH 7.0 and 7.8.') },
              { svg: figRealNum, alt: altReal,
                text: q('Cũng theo CDC, pH và chlorine nên được đo ít nhất 2 lần mỗi ngày.', 'The CDC also advises testing both pH and chlorine at least 2 times every day.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Đổ thật nhiều chlorine là tốt nhất? Không: dư nhiều gây rát da, rát mắt nên phải giữ đúng liều.', 'Is dumping lots of chlorine best? No: too much irritates skin and eyes, so levels must stay in range.') },
          {
            type: 'check',
            question: mc('c8hb-c2', 'real-world',
              q('Giả sử nhóm khoa học muốn biết tắm tráng trước khi xuống hồ có giúp chlorine hao chậm hơn không. Cách nào chắc nhất?',
                'Suppose scientists want to check if showering before swimming slows chlorine loss. Which study is clearest?'),
              [
                [q('Cùng hồ, cùng lượng khách: 5 ngày ai cũng tắm tráng, 5 ngày không nhắc, xen kẽ, đo lúc mở cửa và sau 3 giờ', 'Same pool, same crowd: 5 days all shower, 5 days unprompted, alternating, measure at open and after 3 h'),
                  q('Giữ cùng một hồ và lượng khách, sắp xen kẽ 5 ngày tắm tráng với 5 ngày thường rồi đo lúc mở cửa và sau 3 giờ mới chắc.', 'Alternating 5 shower days and 5 usual days in one pool with equal crowds and 3 h checks isolates rinsing cleanly.'), true],
                [q('Chọn 1 ngày vắng khách mọi người đều tắm tráng rồi so số chlorine với 1 ngày cuối tuần đông người không tắm', 'Pick 1 quiet day when everyone showers and compare chlorine against 1 busy weekend day with no showering'),
                  q('Khác cả số khách lẫn việc tắm tráng thì sao biết chlorine hao chậm hơn là nhờ tắm tráng?', 'Different crowd sizes and showering mix two factors—can that isolate showering?')],
                [q('Hỏi các bạn đi bơi xem ngày nào thấy nước hồ mát và dễ chịu hơn rồi ghi thành kết quả thí nghiệm', 'Ask swimmers which day the pool water felt cooler and nicer, then record that as the test result'),
                  q('Cảm giác mát hay dễ chịu có thay thế được số đo nồng độ chlorine trong nước không?', 'Can swimmers’ feelings replace actual chlorine measurements?')],
                [q('Trong 5 ngày có tắm tráng, chỉ đo nồng độ chlorine đúng một lần lúc vừa mở cửa rồi kết luận ngay', 'During 5 shower days, measure chlorine only once right at opening time and draw a conclusion'),
                  q('Chỉ đo lúc mở cửa trước khi khách xuống bơi thì có thấy chlorine hao đi sau 3 giờ không?', 'Measuring only at opening before swimmers enter cannot show how fast chlorine drops—what is missing?')]
              ],
              q('Dùng cùng một hồ với lượng khách tương đương, xen kẽ 5 ngày tắm tráng và 5 ngày không nhắc gì, đo lúc mở cửa và sau 3 giờ giúp thấy rõ tác động của tắm tráng.',
                'Using one pool with similar crowds, alternating 5 shower days and 5 unprompted days, and testing at opening and after 3 h isolates the effect of showering.'),
              { svg: figC2, alt: q('Một hồ bơi phía dưới dãy ô ngày xen kẽ xám và trắng cạnh khung dấu hỏi.', 'One swimming pool below alternating grey and white day boxes beside a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không vô phòng để hoá chất, không đụng can hay bột hồ bơi. Ngửi mùi hắc: ra chỗ thoáng, báo người lớn. Khó thở: gọi 115 hoặc 113.', 'Stay out of pool chemical rooms; never touch the cans or powder. Sharp smell: go to fresh air and tell an adult. Trouble breathing: call 115 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: chlorine hao dần, đo pH đổi màu, chuẩn pH 7,0 tới 7,8, không đụng hoá chất.', 'Summary: chlorine drops, colour pH test, pH 7.0 to 7.8, no chemical touch.') },
        keyPoints: [
          { svg: figChlorine, alt: altChlorine, text: q('Chlorine hao dần khi gặp vi khuẩn, bụi và mồ hôi.', 'Chlorine drops as it reacts with germs, dust, and sweat.') },
          { svg: figPh, alt: altPh, text: q('Thuốc thử là chất chỉ thị đổi màu theo pH.', 'Test drops act as indicators that change colour with pH.') },
          { svg: figRealNum, alt: altReal, text: q('Chuẩn CDC: pH 7,0 tới 7,8; đo ít nhất 2 lần mỗi ngày.', 'CDC range: pH 7.0 to 7.8; test at least 2 times daily.') },
          { svg: figPh, alt: altPh, text: q('Khi pH lệch, người có tay nghề châm chất chỉnh đúng liều.', 'When pH drifts, trained staff add a measured pH adjuster.') },
          { svg: figHook, alt: q('Không vô phòng hoá chất và không đụng can bột hồ bơi.', 'Stay out of chemical rooms and never touch pool cans or powders.'), text: q('Không vô phòng hoá chất; thấy mùi hắc thì báo người lớn.', 'Stay out of chemical rooms; tell an adult about sharp fumes.') }
        ],
        links: [
          { lesson: 'c8-acids-bases', note: q('Nối với bài Acid và base: thang pH, chất chỉ thị và trung hoà.', 'Links to Acids and bases: pH scale, indicators, and neutralization.') },
          { lesson: 'c8-solutions', note: q('Nối với bài Dung dịch: nồng độ chất tan nhỏ trong nước hồ.', 'Links to Solutions: small solute concentration in pool water.') }
        ]
      },
      practice: {
        questions: [
          mc('c8hb-p1', 'connect',
            q('Nối với bài Acid và base: giả sử pH nước hồ đo được 8,4, người có tay nghề muốn kéo về 7,4. Chất họ châm vô phải thuộc loại nào?',
              'Link to Acids and bases: suppose pool pH reads 8.4 and trained staff want to bring it to 7.4. What type of substance must they add?'),
            [
              [q('Chất có tính base mạnh hơn để làm nước hồ nhanh chóng ổn định lại ở mức 7,4', 'A stronger basic substance to settle the pool water quickly back down to 7.4'),
                q('Nước pH 8,4 đã đang ở môi trường base; châm thêm chất có tính base sẽ kéo pH xuống hay đẩy cao hơn?', 'At pH 8.4 the water is already basic—would adding more base lower or raise pH?')],
              [q('Chất có tính acid tính sẵn liều để trung hoà bớt phần base đang dư trong nước hồ', 'A carefully measured acidic substance to neutralize part of the excess base in the pool water'),
                q('Vì pH 8,4 đang nghiêng về base nên cần chất có tính acid để trung hoà bớt, kéo pH về 7,4.', 'Because pH 8.4 is too basic, an acidic adjuster neutralizes excess base to pull pH back to 7.4.'), true],
              [q('Muối ăn trung tính pha loãng để giữ nguyên độ mặn nhẹ mà vẫn hạ pH xuống 7,4', 'Dilute neutral table salt to keep a mild taste while lowering the pH down to 7.4'),
                q('Muối ăn có tính trung tính (pH khoảng 7); nó có trung hoà được môi trường base pH 8,4 không?', 'Table salt is neutral—can a neutral salt neutralize excess base at pH 8.4?')],
              [q('Đổ thêm nhiều chai thuốc thử đổi màu xuống hồ cho tới khi nước đổi về màu mức 7,4', 'Pour extra bottles of colour indicator into the pool until the water matches colour 7.4'),
                q('Thuốc thử chỉ đổi màu để báo pH, hay nó dùng để thay đổi pH của cả hồ nước?', 'Does an indicator change the pool’s pH, or only report what the pH is?')]
            ],
            q('Nước hồ có pH 8,4 đang ở môi trường base cao hơn mức chuẩn. Người có tay nghề châm chất có tính acid theo liều tính sẵn để trung hoà bớt phần base, kéo pH về 7,4.',
              'At pH 8.4 the pool is too basic. Trained staff add a measured acidic adjuster to neutralize excess base and bring pH down to 7.4.'),
            { svg: figP1, alt: q('Ô số 8,4 có mũi tên chỉ sang ô số 7,4 cạnh khung dấu hỏi.', 'Box 8.4 with an arrow pointing to box 7.4 beside a question mark.') }),
          mc('c8hb-p2', 'find-error',
            q('Bạn Khang nói: “Hồ bơi càng nồng mùi chlorine là càng nhiều chlorine, nước càng sạch.” Bạn Khang nhầm ở đâu?',
              'Khang says: “The stronger a pool smells of chlorine, the more chlorine it has and the cleaner it is.” Where is Khang wrong?'),
            [
              [q('Nhầm vì chlorine vốn là chất không thể hoà tan được vào nước hồ bơi nên không bao giờ có mùi', 'Wrong because chlorine cannot dissolve in pool water at all, so it never has any smell'),
                q('Chlorine có được pha tan trong nước hồ để diệt khuẩn không, và mùi hắc ngoài hồ thực ra đến từ đâu?', 'Does chlorine dissolve in pool water to sanitize it, and where does that sharp pool smell really come from?')],
              [q('Nhầm vì mùi hắc ngoài hồ bơi luôn là mùi thuốc thử đổi màu bị đổ dư xuống mặt nước', 'Wrong because the sharp smell at a pool always comes from extra colour indicator poured into the water'),
                q('Thuốc thử màu có được đổ xuống hồ bơi không hay chỉ nhỏ vô ống mẫu nhỏ?', 'Is colour indicator ever poured into the pool, or only into the tiny sample tube?')],
              [q('Nhầm vì nước sạch thì không có mùi, nên hồ nào có mùi là chưa pha chlorine', 'Wrong because clean water has no smell, so a smelly pool has no chlorine in it'),
                q('Hồ bơi nào cũng pha chlorine mà không phải lúc nào cũng hắc. Vậy mùi hắc xuất hiện khi nào?', 'Every pool has chlorine, yet not every pool smells sharp. So when does that smell appear?')],
              [q('Nhầm vì mùi hắc là chất mới sinh khi chlorine gặp mồ hôi, bụi, nước tiểu; cần xử lí', 'Wrong: that smell comes from byproducts of chlorine meeting sweat, urine, and dirt'),
                q('Mùi hắc nồng thực ra phần lớn là chất mới sinh ra khi chlorine phản ứng với mồ hôi, nước tiểu, bụi—dấu hiệu cần xử lí nước.', 'That sharp smell mostly comes from byproducts of chlorine reacting with sweat, urine, and dirt—a sign the pool needs attention.'), true]
            ],
            q('Mùi hắc nồng ở hồ bơi phần lớn không phải mùi chlorine tinh khiết mà là chất mới sinh ra khi chlorine phản ứng với mồ hôi, nước tiểu và bụi. Mùi càng hắc thường là dấu hiệu nước cần xử lí.',
              'The strong smell at a pool mostly comes from new compounds formed when chlorine reacts with sweat, urine, and dirt. A sharper smell usually signals the water needs treatment.'),
            { svg: figP2, alt: q('Hồ bơi có các làn hơi bốc lên từ mặt nước cạnh khung dấu hỏi.', 'Swimming pool with wavy vapour lines rising from the surface beside a question mark.') }),
          mc('c8hb-p3', 'what-if',
            q('Giả sử pH nước hồ tụt xuống 5,8 và bị bỏ mặc suốt nhiều tháng. Dễ thấy điều gì ở thang inox và ống kim loại?',
              'Suppose pool pH drops to 5.8 and stays that way for months. What is likely to happen to stainless-steel ladders and metal pipes?'),
            [
              [q('Thang và ống kim loại bị ăn mòn dần, xuất hiện vết gỉ và lỗ chỗ vì môi trường nước có tính acid', 'Ladders and metal pipes corrode gradually, getting pitted and rusty because the water is acidic'),
                q('Mức pH 5,8 là môi trường acid; ngâm lâu nhiều tháng sẽ làm thang và ống kim loại bị ăn mòn dần.', 'At pH 5.8 the water is acidic; months of exposure gradually corrode metal ladders and pipes.'), true],
              [q('Thang inox và ống kim loại sáng bóng hơn trước vì nước có tính acid rửa sạch hết vết bẩn', 'Ladders and metal pipes turn shinier than before because acidic water keeps washing dirt off'),
                q('Ngâm nhiều tháng thì nước chỉ đụng tới vết bẩn thôi, hay đụng tới cả lớp kim loại bên dưới?', 'Over many months, does the water touch only the dirt, or the metal beneath it as well?')],
              [q('Thang và ống kim loại lập tức đóng dày một lớp muối ăn trắng tinh bám chặt khắp bề mặt', 'Ladders and metal pipes quickly grow a thick white crust of table salt over every surface'),
                q('Con số pH 5,8 cho con biết nước có nhiều muối ăn, hay cho biết điều khác?', 'Does a pH of 5.8 tell you the water is full of table salt, or something else?')],
              [q('Thang và ống kim loại hoàn toàn không bị ảnh hưởng gì vì kim loại không phản ứng với nước acid', 'Ladders and metal pipes stay completely unaffected because metals never react with acidic water'),
                q('Kim loại ngâm nhiều tháng trong dung dịch có tính acid pH 5,8 có thật sự bền nguyên vẹn không?', 'Do metal fixtures really stay unchanged after months in acidic pH 5.8 water?')]
            ],
            q('Nước hồ pH 5,8 mang tính acid khá rõ. Ngâm suốt nhiều tháng, môi trường acid ăn mòn dần thang inox, ống dẫn và thiết bị kim loại làm bề mặt gỉ sét, lỗ chỗ.',
              'At pH 5.8 pool water is distinctly acidic. Over months, acidic water gradually corrodes stainless ladders, metal pipes, and fittings, leaving pits and rust.'),
            { svg: figP3, alt: q('Thang kim loại đặt xuống nước hồ ghi nhãn pH 5,8 cạnh khung dấu hỏi.', 'Metal ladder descending into pool water labelled pH 5.8 beside a question mark.') }),
          {
            id: 'c8hb-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử lúc mở cửa nước hồ có 2,4 mg chlorine mỗi lít, mỗi giờ hao 0,2 mg mỗi lít; còn 1 mg mỗi lít thì gọi người xử lí. Sau mấy giờ tới mức đó?',
              'Suppose at opening pool water holds 2.4 mg/L chlorine and drops 0.2 mg/L each hour; staff must be called at 1 mg/L. After how many hours is that level reached?'),
            figure: { svg: figP4, alt: q('Ba ô số liệu: mở cửa 2,4 mg/L, hao 0,2 mỗi giờ, mức gọi 1 mg và ô dấu hỏi số giờ.', 'Three tiles: opening 2.4 mg/L, drop 0.2 per hour, call level 1 mg, plus a question mark for hours.') },
            answer: 7, tolerance: 0, unit: q('giờ', 'hours'),
            commonErrors: [
              { value: 12, feedback: q('Con đang để chlorine hao tới hết sạch. Đề cho hao tới mức nào thì dừng?', 'You let the chlorine run all the way to zero. At what level does the question stop?') },
              { value: 5, feedback: q('Số mg con đem chia là phần đã hao đi hay phần còn lại trong nước?', 'Is the mg you divided the part that was lost, or the part still in the water?') },
              { value: 1.4, feedback: q('Số này là mg chlorine. Đề hỏi mg hay hỏi số giờ?', 'That is an amount of chlorine in mg. Does the question ask for mg or hours?') }
            ],
            wrongFeedback: q('Chưa đúng. Từ lúc mở cửa tới lúc phải gọi người, nước hồ mất đi bao nhiêu chlorine?', 'Not yet. From opening until staff are called, how much chlorine does the water lose?'),
            hint: q('Con vẽ một vạch cho mức lúc mở cửa, một vạch cho mức phải gọi người. Mỗi giờ tụt xuống một đoạn bằng bao nhiêu?', 'Draw one line for the opening level and one for the call level. How far does it drop each hour?'),
            explain: q('Lượng chlorine được phép hao: 2,4 − 1 = 1,4 mg mỗi lít. Thời gian tới mức phải gọi người xử lí: 1,4 : 0,2 = 7 giờ.',
              'Allowed chlorine drop: 2.4 − 1 = 1.4 mg/L. Time until staff must treat the pool: 1.4 / 0.2 = 7 hours.')
          },
          {
            id: 'c8hb-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng của một lần thử nước hồ bơi bằng bộ thử màu theo đúng thứ tự.',
              'Put these 5 stages of one pool-water colour test in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Múc nước hồ vô ống thử', 'Scoop pool water into the test tube') },
              { text: q('Nhỏ thuốc thử màu vô ống', 'Add colour indicator drops to the tube') },
              { text: q('Lắc nhẹ ống cho đều màu', 'Gently shake the tube to mix colour') },
              { text: q('So màu ống với bảng màu', 'Match tube colour against the chart') },
              { text: q('Ghi số đo vô sổ theo dõi', 'Record the readings in the logbook') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Cần múc nước hồ vô ống trước, rồi nhỏ thuốc thử màu, lắc nhẹ cho đều màu, so màu với bảng in sẵn và ghi số đo vô sổ theo dõi.',
              'Scoop pool water into the tube first, add indicator drops, shake gently to mix, match the colour to the chart, and log the reading.')
          },
          mc('c8hb-p6', 'real-world',
            q('Bảng bốn hồ giả sử: pH 6,6 tới 8,3, chlorine 0,3 tới 2,0 mg/L. Trường cần pH 7,2 tới 7,6 và chlorine 1 tới 3 mg/L. Chọn hồ nào?',
              'Four supposed pools: pH 6.6 to 8.3, chlorine 0.3 to 2.0 mg/L. School needs pH 7.2 to 7.6 and chlorine 1 to 3 mg/L. Which pool?'),
            [
              [q('Hồ A, vì có pH 7,4 nằm ngay chính giữa khoảng chuẩn từ 7,2 tới 7,6 của trường', 'Pool A, because pH 7.4 sits right in the middle of the school’s 7.2 to 7.6 target'),
                q('Hồ A đạt pH (7,4), nhưng chlorine 0,3 mg/L có đạt mức từ 1 tới 3 mg/L không?', 'Pool A meets pH (7.4), yet does 0.3 mg/L chlorine reach the 1 to 3 mg/L range?')],
              [q('Hồ B, vì có chlorine 2,0 mg/L là mức cao nhất bảng nên diệt khuẩn rất mạnh', 'Pool B, because 2.0 mg/L chlorine is highest in the table for strong sanitizing'),
                q('Hồ B đạt chlorine (2,0 mg/L), nhưng pH 8,3 có nằm trong khoảng 7,2 tới 7,6 không?', 'Pool B meets chlorine (2.0 mg/L), yet is pH 8.3 inside 7.2 to 7.6?')],
              [q('Hồ C, vì pH 7,5 và chlorine 1,8 mg/L đều đạt hai mức trường đặt ra', 'Pool C, because pH 7.5 and 1.8 mg/L chlorine meet both school limits'),
                q('Hồ C là hồ duy nhất đạt cả hai chuẩn: pH 7,5 (7,2–7,6) và chlorine 1,8 mg/L (1–3 mg/L).', 'Pool C is the only pool passing both limits: pH 7.5 (7.2–7.6) and 1.8 mg/L chlorine (1–3 mg/L).'), true],
              [q('Hồ D, vì pH 6,6 và chlorine 0,6 mg/L đều thấp nên nước rất dịu nhẹ', 'Pool D, because pH 6.6 and 0.6 mg/L chlorine are both low and gentle'),
                q('So 6,6 với 7,2–7,6 và 0,6 với 1–3 mg/L: hồ D có đạt yêu cầu cột nào không?', 'Compare 6.6 to 7.2–7.6 and 0.6 to 1–3 mg/L: does Pool D pass either column?')]
            ],
            q('Hồ A thiếu chlorine (0,3 mg/L), hồ B quá cao pH (8,3), hồ D trượt cả hai cột (pH 6,6; 0,6 mg/L). Chỉ hồ C (pH 7,5; 1,8 mg/L) đạt cả hai chuẩn.',
              'Pool A is too low in chlorine (0.3 mg/L), Pool B is too high in pH (8.3), and Pool D misses both (pH 6.6; 0.6 mg/L). Only Pool C (pH 7.5; 1.8 mg/L) passes both.'),
            { svg: figP6, alt: q('Bảng bốn hồ giả sử A, B, C, D với hai cột chỉ số pH và chlorine (mg/L).', 'Table of four supposed pools A, B, C, D showing pH and chlorine (mg/L) columns.') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử về kiểm chứng ở hồ bơi, cùng một tình huống an toàn thực tế gần phòng để hoá chất.',
          'Two supposed pool-testing scenarios, plus one real-life safety moment near a chemical storage room.'),
        questions: [
          mc('c8hb-a1', 'real-world',
            q('Giả sử hai hồ cạnh nhau cùng cỡ, sáng đo giống nhau, khách ngang nhau; hồ trái có mái che, hồ phải phơi nắng gắt; chiều hồ phải còn ít chlorine hơn hẳn. Nghi gì và kiểm sao?',
              'Suppose two equal side-by-side pools match at opening and in crowd size; left is shaded, right sits in bright sun; by afternoon right has far less chlorine. Suspect what and test how?'),
            [
              [q('Nghi khách hồ phải bẩn hơn; đếm số người bơi ở hồ phải trong 1 buổi chiều rồi kết luận', 'Suspect right-pool swimmers are dirtier; count them for 1 afternoon and then decide'),
                q('Đề nói khách hai hồ ngang nhau. Vậy giữa hai hồ còn điều gì khác nhau?', 'Both pools have similar crowds. So what else is different between the two pools?')],
              [q('Nghi nắng làm chlorine hao nhanh; căng bạt che hồ phải 3 ngày rồi bỏ bạt 3 ngày, đo cùng giờ hai hồ', 'Suspect sun drops chlorine; shade right pool 3 days then uncover 3 days, testing both at once'),
                q('Căng bạt che hồ phải 3 ngày rồi bỏ bạt 3 ngày và đo cùng giờ cả hai hồ giúp kiểm chứng rõ tác động của nắng.', 'Shading the right pool for 3 days and uncovering it for 3 days while testing both at the same hour isolates sunlight clearly.'), true],
              [q('Nghi đáy hồ phải bị rò nước; nhân viên châm thêm chlorine xuống hồ phải suốt 3 ngày rồi đo lại', 'Suspect a leak in the right pool; staff add extra chlorine to the right pool for 3 days, then measure again'),
                q('Nếu bị rò thì mực nước hồ phải ra sao? Châm thêm có cho con biết vì sao chlorine hao không?', 'If it leaked, what would the water level do? Does adding more tell you why chlorine drops?')],
              [q('Nghi bộ thử màu của hồ phải bị hỏng; bỏ hẳn không đo hồ trái nữa mà chỉ hỏi nhân viên trực hồ phải đoán bằng mắt', 'Suspect the right pool’s test kit is broken; stop testing the left pool and let staff judge by eye'),
                q('Bỏ đo một hồ rồi đoán bằng mắt thì còn gì để so hai hồ với nhau?', 'If you stop measuring one pool and guess by eye, what is left to compare?')]
            ],
            q('Hai hồ chỉ khác nhau ở mái che nắng nên đáng nghi ánh nắng làm chlorine hao nhanh. Nhân viên căng bạt che hồ phải 3 ngày rồi bỏ bạt 3 ngày, đo cùng giờ cả hai hồ sẽ kiểm chứng rõ.',
              'Only shade differs between the pools, pointing to sunlight speeding chlorine loss. Shading the right pool for 3 days then uncovering it for 3 days while testing both at the same hour checks this clearly.'),
            { svg: figA1, alt: q('Hồ trái có mái che xám phía trên, hồ phải phơi dưới mặt trời vàng cạnh khung dấu hỏi.', 'Left pool under a grey roof; right pool under a yellow sun beside a question mark.') }),
          mc('c8hb-a2', 'real-world',
            q('Giả sử chú quản lí muốn biết lấy mẫu sát mặt nước và ở độ sâu 40 cm có cho số đo khác nhau không. So sao cho công bằng?',
              'Suppose the attendant wants to know if samples near the surface and 40 cm deep give different readings. How compare fairly?'),
            [
              [q('Lấy 1 mẫu sát mặt vào buổi sáng lúc vắng khách rồi lấy 1 mẫu sâu 40 cm vào buổi chiều đông khách', 'Take 1 surface sample in the quiet morning, then take 1 sample 40 cm deep in the busy afternoon'),
                q('Khác cả giờ đo lẫn lượng khách lại chỉ có 1 mẫu mỗi chỗ thì sao biết khác biệt là do độ sâu 40 cm?', 'Different times, crowds, and just 1 sample each mix causes—what must stay equal?')],
              [q('Lấy 10 mẫu sát mặt ở hồ trẻ em rồi so với 10 mẫu sâu 40 cm lấy ở hồ người lớn bằng hai bộ thử khác nhau', 'Take 10 surface samples in the kids’ pool and compare with 10 samples 40 cm deep in the adult pool using different kits'),
                q('Khác cả hồ bơi lẫn bộ thử màu thì số đo lệch đi sao biết do độ sâu 40 cm?', 'Different pools and test kits mix causes—what needs to stay identical?')],
              [q('Chỉ lấy 1 mẫu sát mặt và 1 mẫu sâu 40 cm trong một buổi rồi nhìn màu bằng mắt ước chừng mà không ghi sổ', 'Take just 1 surface and 1 sample 40 cm deep once and eyeball the colours without logging numbers'),
                q('Chỉ đo đúng 1 lần không lặp lại và không ghi số cụ thể thì kết quả có dễ bị ngẫu nhiên làm lệch không?', 'Can a single unlogged eyeball check rule out random variation?')],
              [q('Cùng hồ, cùng chỗ, cùng giờ, cùng bộ thử: mỗi độ sâu lấy 10 mẫu rồi lặp lại đủ 3 ngày để so', 'Use the same pool, spot, hour, and test kit to take 10 samples at each depth and repeat over 3 full days'),
                q('Giữ cùng hồ, cùng vị trí, cùng giờ, cùng bộ thử, lấy 10 mẫu mỗi độ sâu trong 3 ngày giúp so sánh công bằng.', 'Keeping pool, spot, hour, and kit identical across 10 samples per depth over 3 days isolates depth fairly.'), true]
            ],
            q('Giữ nguyên cùng hồ, cùng vị trí, cùng giờ và cùng một bộ thử, lấy 10 mẫu ở sát mặt và 10 mẫu ở sâu 40 cm rồi lặp lại 3 ngày giúp cô lập đúng yếu tố độ sâu.',
              'Keeping the same pool, spot, hour, and test kit, taking 10 surface samples and 10 samples 40 cm deep, and repeating over 3 days isolates depth fairly.'),
            { svg: figA2, alt: q('Một hồ bơi có ống mẫu sát mặt và ống mẫu sâu 40 cm cạnh khung dấu hỏi.', 'One pool with a sample tube near the surface and another 40 cm deep beside a question mark.') }),
          {
            id: 'c8hb-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ thấy cửa phòng để hoá chất của hồ mở hé, trong có can và xô bột trắng, em tính vô xúc một ca rải xuống hồ giúp chú. Con nói gì và làm gì?',
              'Your younger sibling sees the pool chemical room door ajar with cans and white-powder buckets inside and wants to scoop a jug into the pool to help. What do you say and do?'),
            figure: { svg: figA3, alt: q('Cửa phòng hé mở cùng can và xô vẽ bằng nét xám trung tính cạnh khung dấu hỏi.', 'Slightly open room door with neutral grey cans and buckets beside a question mark.') },
            points: [
              q('Kêu em đứng lại ngay: không vô phòng, không đụng can xô, không mở nắp.', 'Tell your sibling to stop at once: stay out, touch nothing, open no lids.'),
              q('Giải thích hoá chất đậm đặc rất nguy hiểm, có thể gây bỏng và bốc khí độc.', 'Explain concentrated chemicals are dangerous and can burn skin or give off toxic fumes.'),
              q('Đưa em ra chỗ thoáng rồi đi báo ngay cho chú quản lí hoặc người lớn.', 'Lead your sibling to fresh air and tell the attendant or an adult right away.')
            ],
            model: q('Em đứng lại ngay, đừng bước vô đó! Can và bột trong phòng là hoá chất hồ bơi đậm đặc, đụng vô hay hít phải dễ bị bỏng và ngộ độc, chỉ người có tay nghề mới được dùng. Mình lùi ra chỗ thoáng rồi đi báo chú quản lí đóng cửa phòng lại liền nha.',
              'Stop right there, do not go inside! Those cans and powders are concentrated pool chemicals that can burn or release harmful fumes—only trained staff handle them. Let us step back into fresh air and tell the attendant to close the door right away.'),
            explain: q('Câu trả lời tốt ngăn em lại ngay không cho vô hay đụng nắp, giải thích hoá chất đậm đặc gây bỏng và bốc khí độc, rồi đưa em ra chỗ thoáng và báo người lớn hoặc chú quản lí.',
              'A strong answer stops the sibling immediately, explains concentrated chemicals can burn or emit toxic fumes, and moves to fresh air to alert staff or an adult.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (chỉ dùng màu thực phẩm và nước, không dùng hoá chất): lấy 4 ly trong, mỗi ly 200 ml nước, nhỏ lần lượt 1, 2, 3, 4 giọt màu để làm bảng màu; nhờ người lớn pha giấu ly thứ năm cùng 200 ml nước với 1 tới 4 giọt; đặt trước tờ giấy trắng, so màu đoán số giọt; làm 5 lượt, kẻ bảng đoán đúng mấy lượt; viết 2 câu: so màu giống việc của chú quản lí ở chỗ nào, và cặp màu nào khó phân biệt nhất.',
          'At-home task (food colouring and water only, no chemicals): fill 4 clear glasses with 200 ml water each and add 1, 2, 3, 4 drops to make a colour chart; ask an adult to mix a hidden fifth 200 ml glass with 1 to 4 drops; hold it against white paper to match and guess; do 5 rounds in a table; write 2 sentences on how this matches the attendant’s test and which pair was hardest to tell apart.')
      },
      review: {
        cards: [
          { id: 'c8hb-r1', front: q('Vì sao nước hồ bơi nhìn trong veo vẫn phải đo mỗi ngày?', 'Why does crystal-clear pool water still need daily testing?'),
            back: q('Chlorine hao dần khi phản ứng với vi khuẩn, bụi, mồ hôi và pH cũng đổi dần mà mắt thường không thấy được.', 'Chlorine drops as it reacts with germs, dust, and sweat, and pH drifts too—neither is visible by eye.') },
          { id: 'c8hb-r2', front: q('Thuốc thử nhỏ vô ống nước hồ đóng vai trò gì?', 'What role do the drops added to the pool test tube play?'),
            back: q('Thuốc thử là chất chỉ thị đổi màu theo pH hoặc chlorine để so với bảng màu đọc ra chỉ số.', 'They act as colour indicators that shift shade with pH or chlorine so staff can match the chart.') },
          { id: 'c8hb-r3', front: q('Theo CDC, thang pH chuẩn và số lần đo nước hồ bơi mỗi ngày là bao nhiêu?', 'According to the CDC, what is the target pool pH and daily test count?'),
            back: q('Nên giữ pH từ 7,0 tới 7,8 và đo cả pH lẫn chlorine ít nhất 2 lần mỗi ngày.', 'Keep pH between 7.0 and 7.8 and test both pH and chlorine at least 2 times every day.') },
          { id: 'c8hb-r4', front: q('Có nên đổ thật nhiều chlorine xuống hồ bơi cho sạch hẳn không?', 'Should lots of extra chlorine be poured into a pool to make it extra clean?'),
            back: q('Không: dư nhiều chlorine gây rát da, rát mắt nên người có tay nghề phải châm đúng liều quy định.', 'No: excess chlorine irritates skin and eyes, so trained staff must dose carefully within range.') },
          { id: 'c8hb-r5', front: q('Cần nhớ nguyên tắc an toàn nào khi thấy phòng để hoá chất hồ bơi hay mùi hắc?', 'What safety rule applies near pool chemical rooms or sharp fumes?'),
            back: q('Không vô phòng hoá chất, không đụng can hay bột. Ngửi mùi hắc: ra chỗ thoáng, báo người lớn. Khó thở: gọi 115 hoặc 113.', 'Stay out of chemical rooms and never touch cans or powder. Sharp smell: fresh air, tell an adult. Trouble breathing: call 115 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
