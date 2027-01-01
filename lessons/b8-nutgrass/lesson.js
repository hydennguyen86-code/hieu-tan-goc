/* Lesson: b8-nutgrass — Cỏ cú: sao nhổ hoài mà vài bữa lại mọc? /
 * Nutgrass: why does it keep coming back after weeding?:
 * bài mở rộng về quần thể, quần xã và nhân tố sinh thái (KHTN 8).
 * Cỏ cú (Cyperus rotundus) có hệ thân ngầm mang nhiều củ chứa chất dự trữ nằm rải rác trong đất;
 * nhổ sạch phần lá trên mặt đất chưa làm cỏ chết vì củ còn sót sẽ dùng chất dự trữ để nảy mầm lại.
 * Số liệu thực tế: 1 củ có thể tạo 99 củ mới sau 90 ngày; trong nghiên cứu 20 tháng, củ nằm ở độ
 * sâu 0 đến 40 cm. Lá vươn lên nhận ánh sáng để quang hợp tạo chất hữu cơ rồi chuyển xuống nuôi củ
 * mới. Trong quần xã vườn, quần thể cỏ cú là nhân tố hữu sinh cạnh tranh nước, muối khoáng và ánh
 * sáng với cây trồng. Nhổ kèm củ khi đất ẩm, nhổ sớm mầm non kết hợp phủ rơm dày hoặc trồng cây tán
 * rộng che bớt nắng giúp hạn chế cỏ an toàn.
 *
 * Kĩ năng đo:
 * - b8-tb-why: b8tb-c1 b8tb-p1 b8tb-p2 b8tb-p3 b8tb-a1
 * - b8-tb-act: b8tb-c2 b8tb-p4 b8tb-p5 b8tb-p6 b8tb-a2 b8tb-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; bỏ tiền tố giao thức với liên kết ngoài YouTube theo chính sách):
 * - Cornell University, Purple nutsedge: cals.cornell.edu/weed-science/weed-profiles/purple-nutsedge [trích]
 * - Horowitz 1972, Weed Research: doi.org/10.1111/j.1365-3180.1972.tb01229.x [đọc tóm tắt]
 * - USDA, Purple Nutsedge Plant Guide: plants.sc.egov.usda.gov/DocumentLibrary/plantguide/pdf/pg_cyro.pdf [trích]
 * - An toàn: MedlinePlus, medlineplus.gov/ency/article/002492.htm [trích]; QĐ 1166/QĐ-TTg (115, 113).
 * Video kiểm chứng ngày 2027-01-01: Người con của đất (X7Y1rb5kuq4), Penn State Extension (b74Q0LJupjI).
 *
 * Quy ước số liệu: các tình huống vườn, số củ, bảng cây phủ đất, phép thử và ca trò 1 đều là giả sử
 * (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-nutgrass/lab'].model.draw;
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b',
    SKY = '#e0f2fe', GREEN = '#16a34a', BLUE = '#0284c7', RED = '#dc2626', AMBER = '#d97706';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|km|câu|cây|củ|chậu|ngày|tuần|tháng|năm|phút|bầu|ô|lá|gốc)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|m|km|cases?|plants?|tubers?|pots?|days?|weeks?|months?|years?|minutes?|balls?|squares?|leaves?|bases?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: Math.max(22, size || 22), weight: 800, fill: fill || INK });
  }
  function mc(id, kind, prompt, options, explain, figure) {
    var o = {
      id: id, type: 'mcq', kind: kind, prompt: prompt,
      options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }),
      explain: explain
    };
    if (figure) o.figure = figure;
    return o;
  }

  /* ---------- Figures ---------- */
  var figHook = card(
    D.rect(14, 14, 174, 150, SKY, LINE, 2, 10) +
    D.soilStrip(16, 104, 170, 58, false) +
    S.arrow(192, 88, 208, 88, BLUE, 4) +
    D.rect(212, 14, 174, 150, SKY, LINE, 2, 10) +
    D.soilStrip(214, 104, 170, 58, false) +
    D.nutgrassPlant(262, 104, 0.85, { tuber: false }) +
    D.nutgrassPlant(316, 104, 0.85, { tuber: false }) +
    lab(101, 202, 'Nhổ sạch lá', 'Pulled clean', INK) +
    lab(299, 202, 'Mọc lại?', 'Back soon?', RED),
    236
  );

  var figRealNum = card(
    lab(200, 36, 'Số liệu thực tế', 'Real field data', INK) +
    D.rect(20, 62, 360, 58, '#ffffff', AMBER, 2, 10) +
    lab(200, 86, '1 củ → 99 củ (90 ngày)', '1 → 99 tubers (90 d)', INK) +
    D.rect(20, 132, 360, 58, '#ffffff', BLUE, 2, 10) +
    lab(200, 154, '20 tháng: sâu 0–40 cm', '20 mo: 0–40 cm deep', INK),
    208
  );

  var figChainTubers = card(
    D.rect(18, 16, 364, 148, SKY, LINE, 2, 10) +
    D.soilStrip(20, 90, 360, 72, false) +
    D.nutgrassPlant(86, 90, 0.92, { depth: 24 }) +
    D.nutgrassPlant(196, 90, 0.92, { depth: 34 }) +
    D.nutgrassPlant(306, 90, 0.92, { depth: 24 }) +
    D.rhizomeLink(86, 112, 196, 121, 0.95) +
    D.rhizomeLink(196, 121, 306, 112, 0.95) +
    lab(200, 202, 'Chuỗi củ và thân ngầm', 'Tubers and rhizomes', INK),
    236
  );

  var figChainPhoto = card(
    D.rect(18, 16, 364, 148, SKY, LINE, 2, 10) +
    D.soilStrip(20, 100, 360, 62, false) +
    D.sunIcon(76, 48, 14) +
    S.arrow(102, 54, 160, 76, AMBER, 3.5) +
    D.nutgrassPlant(200, 100, 1.1, { depth: 28 }) +
    S.arrow(248, 76, 248, 128, GREEN, 3.8) +
    lab(104, 202, 'Quang hợp', 'Light food', GREEN) +
    lab(296, 202, 'Tạo củ mới', 'New tubers', '#451a03'),
    236
  );

  var figChainCompete = card(
    D.rect(18, 16, 364, 148, SKY, LINE, 2, 10) +
    D.soilStrip(20, 102, 360, 60, false) +
    D.sunIcon(64, 44, 13) +
    D.cornPlant(196, 102, 1.2, true) +
    D.nutgrassPlant(112, 102, 0.88, { depth: 24 }) +
    D.nutgrassPlant(284, 102, 0.88, { depth: 24 }) +
    D.waterDrop(156, 140, 0.9) + D.waterDrop(242, 140, 0.9) +
    lab(200, 202, 'Cạnh tranh nước, khoáng', 'Compete for water', RED),
    236
  );

  var figChainShade = card(
    D.rect(14, 16, 176, 148, SKY, LINE, 2, 10) +
    D.soilStrip(16, 106, 172, 56, true) +
    D.nutgrassPlant(86, 106, 0.85, { depth: 22 }) +
    S.arrow(138, 126, 138, 74, BLUE, 3.8) +
    D.rect(210, 16, 176, 148, SKY, LINE, 2, 10) +
    D.soilStrip(212, 106, 172, 56, false) +
    D.strawMulch(216, 94, 164, 14) +
    D.beanCanopy(298, 94, 1.05) +
    lab(102, 202, 'Nhổ cả củ', 'Pull tubers', INK) +
    lab(298, 202, 'Che nắng', 'Block light', GREEN),
    236
  );

  var figSummary = card(
    D.rect(14, 16, 174, 148, SKY, LINE, 2, 10) +
    D.soilStrip(16, 100, 170, 62, false) +
    D.nutgrassPlant(64, 100, 0.82, { depth: 22 }) +
    D.nutgrassPlant(132, 100, 0.82, { depth: 24 }) +
    D.rhizomeLink(64, 118, 132, 120, 0.82) +
    D.rect(212, 16, 174, 148, SKY, LINE, 2, 10) +
    D.soilStrip(214, 100, 170, 62, false) +
    D.strawMulch(218, 88, 162, 13) +
    D.beanCanopy(299, 88, 0.95) +
    lab(101, 202, 'Củ ngầm', 'Tubers', INK) +
    lab(299, 202, 'Che, lấy củ', 'Shade, pull', GREEN),
    236
  );

  var figC1 = card(
    D.rect(14, 16, 174, 148, SKY, LINE, 2, 10) +
    D.soilStrip(16, 108, 170, 54, false) +
    D.nutgrassPlant(86, 108, 0.65, { sprout: true, tuber: false }) +
    D.rect(212, 16, 174, 148, SKY, LINE, 2, 10) +
    D.soilStrip(214, 108, 170, 54, false) +
    D.nutgrassPlant(264, 108, 0.85, { tuber: false }) +
    D.nutgrassPlant(328, 108, 0.85, { tuber: false }) +
    lab(101, 202, 'Ô X: thưa', 'Plot X: low', INK) +
    lab(299, 202, 'Ô Y: dày?', 'Plot Y: why?', RED),
    236
  );

  var figC2 = card(
    D.rect(18, 16, 364, 144, '#ffffff', LINE, 2, 10) +
    same(76, 48, '1', BLUE, 24) +
    D.rect(44, 100, 64, 42, '#d6b38c', LINE, 1.8, 6) +
    D.nutgrassPlant(76, 100, 0.72, { tuber: false }) +
    same(294, 48, '2', BLUE, 24) +
    D.rect(262, 100, 64, 42, '#d6b38c', LINE, 1.8, 6) +
    D.nutgrassPlant(294, 100, 0.72, { tuber: false }) +
    same(196, 98, '?', RED, 36) +
    lab(200, 198, 'Cách thử công bằng?', 'Fair test design?', BLUE),
    234
  );

  var figP1 = card(
    D.rect(20, 18, 360, 136, '#ffffff', LINE, 2, 10) +
    D.rect(38, 44, 114, 84, '#f8fafc', LINE, 1.8, 8) +
    lab(95, 92, 'Bên 1', 'Side 1', INK) +
    D.rect(248, 44, 114, 84, '#f8fafc', LINE, 1.8, 8) +
    lab(305, 92, 'Bên 2', 'Side 2', INK) +
    same(200, 96, '?', RED, 36) +
    lab(200, 194, 'Cặp nào cạnh tranh?', 'Which pair competes?', AMBER),
    230
  );

  var figP2 = card(
    D.rect(18, 16, 364, 148, SKY, LINE, 2, 10) +
    D.soilStrip(20, 102, 360, 60, false) +
    D.cornPlant(196, 102, 1.2, false) +
    D.nutgrassPlant(106, 102, 0.78, { tuber: false }) +
    D.nutgrassPlant(288, 102, 0.78, { tuber: false }) +
    lab(200, 202, 'Nhi nhầm ở đâu?', 'Where is Nhi wrong?', RED),
    236
  );

  var figP3 = card(
    D.rect(18, 16, 364, 148, SKY, LINE, 2, 10) +
    D.soilStrip(20, 92, 360, 70, true) +
    D.tuberOval(80, 124, 1) + D.tuberOval(160, 130, 1) +
    D.tuberOval(240, 122, 1) + D.tuberOval(316, 130, 1) +
    D.path('M118,112 L124,140 M198,112 L204,140 M276,112 L282,140', RED, 2.4, ' stroke-dasharray="4 3"') +
    lab(200, 202, 'Vài tuần sau ra sao?', 'What a few weeks later?', RED),
    236
  );

  var figP4 = card(
    D.rect(8, 14, 186, 64, '#e0f2fe', BLUE, 2, 10, ' class="p4-tile"') +
    lab(101, 46, '120 củ', '120 tubers', BLUE) +
    D.rect(206, 14, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(299, 46, 'Đào 75 củ', '75 dug out', AMBER) +
    D.rect(8, 88, 186, 64, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(101, 120, '60% nảy', '60% sprout', GREEN) +
    D.rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' class="p4-tile"') +
    lab(299, 120, '1 cây / củ', '1 / tuber', SLATE) +
    D.rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'Mọc lại mấy cây?', 'How many regrow?', RED),
    274
  );

  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356], s = '';
    xs.forEach(function (cx, i) {
      s += D.rect(cx - 27, 54, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 94, String(i + 1), BLUE, 26);
      if (i < 4) s += S.arrow(cx + 30, 85, xs[i + 1] - 30, 85, LINE, 3.5);
    });
    return card(s, 150);
  })();

  var figP6 = (function () {
    var rows = [
      ['A', '12%', '90 ngày', '90 d'],
      ['B', '55%', '20 ngày', '20 d'],
      ['C', '16%', '35 ngày', '35 d'],
      ['D', '48%', '65 ngày', '65 d']
    ];
    var s = lab(48, 28, 'Cây', 'Crop', INK) +
      lab(164, 28, 'Nắng lọt', 'Light', BLUE) +
      lab(304, 28, 'Phủ kín', 'Cover', GREEN) +
      D.path('M4,60 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 66 + 60 * i;
      s += D.rect(4, y0, 392, 54, '#ffffff', '#cbd5e1', 1.4, 6) +
        same(48, y0 + 36, r[0], INK, 22) +
        same(164, y0 + 36, r[1], INK, 22) +
        lab(304, y0 + 24, r[2], r[3], INK);
    });
    return card(s + lab(200, 336, 'Chọn cây nào?', 'Which crop fits?', BLUE), 374);
  })();

  var figA1 = card(
    D.rect(18, 16, 364, 148, SKY, LINE, 2, 10) +
    D.soilStrip(20, 106, 360, 56, false) +
    D.path('M196,106 V48', '#78350f', 5) +
    D.dot(196, 44, 22, '#22c55e', LINE) +
    D.nutgrassPlant(164, 106, 0.72, { tuber: false }) +
    D.nutgrassPlant(228, 106, 0.72, { tuber: false }) +
    lab(200, 202, 'Cỏ từ đâu tới?', 'Where from?', RED),
    236
  );

  var figA2 = card(
    D.rect(14, 16, 174, 148, '#ffffff', LINE, 2, 10) +
    D.soilStrip(16, 106, 170, 56, false) +
    D.strawMulch(20, 90, 162, 16) +
    D.rect(212, 16, 174, 148, '#ffffff', LINE, 2, 10) +
    D.soilStrip(214, 106, 170, 56, false) +
    D.rect(218, 90, 162, 16, '#b45309', LINE, 1.4, 3) +
    lab(101, 202, 'Phủ rơm', 'Straw', INK) +
    lab(299, 202, 'Lá khô?', 'Dry leaves?', RED),
    236
  );

  var figA3 = card(
    D.rect(18, 16, 364, 148, SKY, LINE, 2, 10) +
    D.soilStrip(20, 104, 360, 58, false) +
    D.cornPlant(140, 104, 1.15, false) +
    D.cornPlant(256, 104, 1.15, false) +
    D.nutgrassPlant(86, 104, 0.8, { depth: 24 }) +
    D.nutgrassPlant(198, 104, 0.8, { depth: 24 }) +
    D.nutgrassPlant(310, 104, 0.8, { depth: 24 }) +
    lab(200, 202, 'Giữ luống bắp sao?', 'Save the corn bed?', INK),
    236
  );

  var altTubers = q('Ba bụi cỏ cú nối nhau dưới mặt đất bằng thân ngầm mảnh và các củ nâu sẫm chứa chất dự trữ.',
    'Three nutgrass tufts linked underground by thin rhizomes and dark-brown tubers holding stored food.');
  var altPhoto = q('Ánh nắng chiếu vào lá cỏ cú giúp quang hợp, chất hữu cơ đi xuống thân ngầm để tạo thêm củ mới.',
    'Sunlight hits nutgrass leaves for photosynthesis; organic food moves down to rhizomes to form new tubers.');
  var altCompete = q('Cỏ cú mọc quanh gốc bắp, cùng hút nước và muối khoáng trong đất và dùng ánh nắng mặt trời.',
    'Nutgrass around a corn stalk, both taking water and minerals from soil and using sunlight.');
  var altShade = q('Bên trái là nhổ cỏ kèm củ khi đất ẩm; bên phải là phủ rơm và trồng cây tán rộng che bớt nắng.',
    'Left: pulling nutgrass with tubers in moist soil; right: straw mulch and broad-canopy plants blocking sun.');

  KL.registerLesson({
    id: 'b8-nutgrass',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng về cỏ cú: vì sao nhổ sạch lá cỏ vẫn mọc lại từ củ ngầm, cỏ tranh gì với cây trồng và cách hạn chế an toàn.',
      'Extension lesson on nutgrass: why it regrows from underground tubers after weeding, what it competes for, and safe ways to limit it.'),
    terms: [
      q('quần thể', 'population'),
      q('quần xã', 'community'),
      q('cạnh tranh', 'competition'),
      q('nhân tố hữu sinh', 'biotic factor'),
      q('nhân tố vô sinh', 'abiotic factor'),
      q('ánh sáng', 'light'),
      q('nước', 'water'),
      q('muối khoáng', 'minerals'),
      q('quang hợp', 'photosynthesis'),
      q('chất dự trữ', 'stored food'),
      q('thân ngầm', 'rhizome')
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'Người con của đất', verified: '2027-01-01',
        title: q('Bốn bước làm cỏ tranh yếu đi nhờ che nắng', 'Four steps that weaken cogon grass by shading it (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=X7Y1rb5kuq4'
      },
      {
        kind: 'video', lang: 'en', source: 'Penn State Extension', verified: '2027-01-01',
        title: q('Nhận ra họ hàng của cỏ cú: thân ba cạnh, củ dưới đất (tiếng Anh)', 'Identifying yellow nutsedge: three-sided stem and tubers'),
        url: 'https://www.youtube.com/watch?v=b74Q0LJupjI'
      }
    ],
    steps: {
      hook: {
        scenario: q('Cuối tuần, nhà Lan nhổ sạch từng bụi cỏ cú trên luống rau. Mặt đất trông sạch trơn, chẳng còn chiếc lá xanh nào. Vậy mà mới vài bữa sau, cỏ cú lại mọc xanh rì ngay chỗ cũ.',
          'Over the weekend, Lan’s family pulled every nutgrass tuft off the vegetable bed. The soil looked bare, without a single green blade. Yet a few days later, nutgrass sprang back in the exact same spots.'),
        prompt: q('Theo con, vì sao nhổ sạch lá rồi mà cỏ cú vẫn mọc lại nhanh vậy?',
          'Why do you think nutgrass regrows so quickly even after all its leaves are pulled?'),
        figure: {
          svg: figHook,
          alt: q('Bên trái là luống đất trơn vừa nhổ sạch cỏ; bên phải vài bữa sau cỏ lại mọc xanh, kèm dấu hỏi.', 'Left: a bare bed just weeded; right: green tufts back a few days later, with a question mark.')
        },
        options: [
          { text: q('Vì hạt cỏ theo gió bay tới luống rau rồi mọc lên liền', 'Because weed seeds blew onto the bed and sprouted at once') },
          { text: q('Vì dưới đất còn củ chứa chất dự trữ để nảy mầm lại', 'Because underground tubers with stored food remain to sprout') },
          { text: q('Vì mấy chiếc lá cỏ rớt lại trên đất tự bén rễ thành cây', 'Because a few dropped grass leaves took root and became plants') },
          { text: q('Vì đất mới nhổ cỏ được tơi xốp nên cỏ nào cũng mọc mau', 'Because freshly weeded soil is loose, so any grass grows fast') }
        ],
        answer: 1,
        reveal: q('Phần lá ta nhổ chỉ là phần lộ trên mặt đất. Dưới đất, cỏ cú có nhiều củ nối nhau bằng thân ngầm chứa sẵn chất dự trữ, nên còn củ là còn có thể nảy mầm lại.',
          'The leaves we pull are only the part above ground. Underground, nutgrass keeps tubers linked by rhizomes holding stored food, so remaining tubers can sprout again.')
      },
      explore: {
        intro: q('Thử hai trò bên dưới với các tình huống giả sử trong vườn. Con chọn câu, đoán trước, rồi mới xem kết quả. Chỉ lần đoán đầu của mỗi câu được tính.',
          'Try both games below using supposed garden cases. Pick a case, guess first, and only then see the result. Only your first guess on each case counts.'),
        widget: 'b8-nutgrass/lab',
        tasks: [
          { id: 'b8tb-t1', auto: true, text: q('Mở Tháng sau thêm nhiều củ hay ít? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More or fewer new tubers? Get 4 cases right on the first guess.') },
          { id: 'b8tb-t2', auto: true, text: q('Mở Hai bên đang làm gì nhau? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What are the two sides doing? Get 4 cases right on the first guess.') },
          { id: 'b8tb-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: yếu tố nào làm cỏ cú tạo thêm nhiều củ mới, ít củ mới, hay gần như vẫn thế?', 'Answer for yourself, then tick: which changes make nutgrass form more tubers, fewer tubers, or about the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Dưới mặt đất, cỏ cú giấu gì mà mọc lại nhanh vậy?', 'What does nutgrass hide underground to regrow so fast?'),
            items: [
              {
                svg: figChainTubers, alt: altTubers,
                text: q('Cỏ cú có mạng **thân ngầm** mang nhiều củ nâu sẫm chứa **chất dự trữ** nằm rải rác trong đất.',
                  'Nutgrass has underground **rhizomes** bearing dark-brown tubers packed with **stored food** scattered through the soil.')
              },
              {
                svg: figRealNum,
                alt: q('Hai khung số liệu thực tế: một củ có thể tạo 99 củ mới sau 90 ngày; trong nghiên cứu 20 tháng, củ nằm ở độ sâu 0 đến 40 cm.',
                  'Two real-data boxes: one tuber can make 99 new tubers in 90 days; in a 20-month study, tubers sit 0 to 40 cm deep.'),
                text: q('Số liệu thực tế cho thấy một củ có thể tạo rất nhiều củ mới và nằm sâu hàng chục xăng-ti-mét.',
                  'Real field data show one tuber can produce dozens of new tubers sitting tens of centimetres deep.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Nhổ sạch lá là cỏ chết? Không hẳn: củ còn sót dưới đất dùng chất dự trữ để mọc lại.',
              'Does pulling all leaves kill nutgrass? Not quite: tubers left underground use stored food to regrow.')
          },
          {
            type: 'check',
            question: mc('b8tb-c1', 'explain',
              q('Giả sử máy cắt cỏ cắt sát hai ô cùng ngày: ô X cỏ non mọc từ hạt, ô Y cỏ cú lâu năm. Sau 1 tuần ô Y dày, ô X thưa. Vì sao?',
                'Suppose a mower cuts two plots short on one day: plot X has young seed-grown grass, plot Y established nutgrass. After 1 week Y is thick, X sparse. Why?'),
              [
                [q('Vì ô Y đón được nhiều hạt cỏ theo gió bay tới hơn ô X', 'Because plot Y caught more weed seeds blown in by the wind than X'),
                  q('Gió có thổi hạt tới riêng ô Y mà chừa ô X không?', 'Would wind carry seeds to plot Y and skip plot X?')],
                [q('Vì lưỡi cắt luôn chừa phần lá dài hơn ở riêng ô đất Y', 'Because mower blades always leave longer leaf tips on Y'),
                  q('Con đọc lại đề: máy cắt hai ô cao thấp khác nhau không?', 'Read again: did the mower cut the two plots at different heights?')],
                [q('Vì cỏ cú ô Y còn củ ngầm chứa chất dự trữ để nảy nhanh', 'Because plot Y keeps underground tubers with stored food'),
                  q('Củ ngầm còn nguyên dưới đất cung cấp chất dự trữ giúp mầm cỏ cú bật lên rất nhanh.', 'Intact underground tubers supply stored food so nutgrass shoots spring back fast.'), true],
                [q('Vì cỏ non ô X không thể dùng ánh sáng để quang hợp nữa', 'Because young grass in plot X can no longer photosynthesise'),
                  q('Lá non mới nhú ở ô X có còn màu xanh không? Lá xanh làm được gì?', 'Are the tiny new leaves on plot X still green? What can green leaves do?')]
              ],
              q('Cắt sát gốc chỉ mất phần lá phía trên. Cỏ cú còn củ ngầm chứa chất dự trữ nên bật mầm nhanh hơn cỏ non mọc từ hạt.',
                'Close mowing removes only upper leaves. Nutgrass keeps underground tubers with stored food, so it regrows faster than seed-grown grass.'),
              { svg: figC1, alt: q('Hai ô đất sau khi cắt sát gốc 1 tuần: ô X mọc thưa, ô Y mọc dày kèm dấu hỏi.', 'Two plots one week after close mowing: plot X is sparse, plot Y is thick with a question mark.') })
          },
          {
            type: 'chain',
            title: q('Cỏ cú cạnh tranh gì với cây trồng và hạn chế an toàn ra sao?', 'What does nutgrass compete for and how to limit it safely?'),
            items: [
              {
                svg: figChainPhoto, alt: altPhoto,
                text: q('Khi lá vươn ra nhận **ánh sáng**, lá **quang hợp** tạo chất hữu cơ rồi gửi xuống nuôi thêm củ mới.',
                  'Once leaves reach **light**, they **photosynthesise** organic food and send it down to build new tubers.')
              },
              {
                svg: figChainCompete, alt: altCompete,
                text: q('Trong **quần xã** vườn, **quần thể** cỏ cú là **nhân tố hữu sinh** **cạnh tranh** **nước**, **muối khoáng** với cây trồng.',
                  'In a garden **community**, a nutgrass **population** is a **biotic factor** competing with crops for **water** and **minerals**.')
              },
              {
                svg: figChainShade, alt: altShade,
                text: q('Ánh sáng, nước, muối khoáng là **nhân tố vô sinh**. Che nắng và nhổ củ lúc đất ẩm giúp giảm cỏ.',
                  'Light, water and minerals are **abiotic factors**. Shading and pulling tubers in moist soil help cut regrowth.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Cỏ cú mọc lại toàn do hạt bay tới? Không: ngoài vườn, cỏ cú mọc lại chủ yếu từ củ còn sót.',
              'Does nutgrass return mainly from blown seeds? No: in gardens, it regrows mostly from leftover tubers.')
          },
          {
            type: 'check',
            question: mc('b8tb-c2', 'real-world',
              q('Giả sử muốn kiểm tra che bớt nắng có làm cỏ cú tạo ít củ mới hơn hay không. Cách thử nào công bằng nhất?',
                'Suppose you want to test whether shading makes nutgrass form fewer new tubers. Which test design is fairest?'),
              [
                [q('20 chậu giống nhau, mỗi chậu 5 củ cùng cỡ, 10 che nắng, 10 ngoài nắng, tưới đều, 2 tháng đếm củ', '20 identical pots, 5 same-size tubers each, 10 shaded and 10 sunlit, equal water, count after 2 months'),
                  q('Chỉ đổi mức ánh sáng và giữ mọi yếu tố khác giống nhau với đủ số chậu lặp lại nên so sánh công bằng.', 'Only light differs while pot, tuber size and water stay equal across replicated pots, making it fair.'), true],
                [q('20 chậu khác cỡ, nhóm che nắng trồng 2 củ nhỏ, nhóm ngoài nắng trồng 8 củ lớn rồi tưới khác nhau', '20 mixed-size pots, 2 small tubers in shade and 8 big tubers in sun, with different watering amounts'),
                  q('Nếu hai nhóm ra số củ khác nhau, con biết là do thứ nào gây ra không?', 'If the two groups differ, could you tell which change caused it?')],
                [q('Chỉ trồng 1 chậu cỏ cú trong bóng râm suốt 2 tháng rồi đếm xem có bao nhiêu củ mới mọc thêm ra', 'Plant just 1 nutgrass pot in deep shade for 2 months and count how many new tubers grow inside'),
                  q('Đếm được một con số rồi thì con so nó với cái gì?', 'Once you have one count, what would you compare it with?')],
                [q('Đặt 10 chậu ngoài nắng ở vườn nhà và 10 chậu che nắng trong phòng máy lạnh rồi tưới khác nhau', 'Place 10 sunlit pots outdoors and 10 shaded pots in a cooled room with different watering schedules'),
                  q('Ngoài ánh sáng, hai nhóm chậu còn khác nhau những gì nữa?', 'Besides light, what else differs between the two groups?')]
              ],
              q('Thí nghiệm công bằng chỉ thay đổi một nhân tố đang thử (ánh sáng), giữ giống nhau cỡ chậu, số củ, cỡ củ, nước tưới và làm nhiều chậu lặp lại.',
                'A fair test changes only the tested factor (light), keeps pot size, tuber count, tuber size and water identical, and repeats across many pots.'),
              { svg: figC2, alt: q('Hai chậu cỏ cú giống nhau đánh số 1 và 2, ở giữa là dấu hỏi.', 'Two identical nutgrass pots numbered 1 and 2 with a question mark between them.') })
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Không đụng cuốc, máy, thuốc diệt cỏ. Thuốc dính da, mắt: xả nước sạch ít nhất 15 phút, kêu người lớn, gọi 115 hoặc 113.',
              'Never touch hoes, machines, or herbicides. If herbicide hits skin or eyes: flush with clean water for at least 15 minutes, call an adult, dial 115 or 113.')
          }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bài: bên trái là chuỗi củ và thân ngầm cỏ cú; bên phải là che nắng và lấy củ để hạn chế cỏ.', 'Lesson summary: left shows nutgrass tubers and rhizomes; right shows shading and tuber removal.') },
        keyPoints: [
          { svg: figChainTubers, alt: altTubers, text: q('Cỏ cú mọc lại nhờ củ chứa chất dự trữ nối bằng thân ngầm.', 'Nutgrass regrows from stored-food tubers linked by rhizomes.') },
          { svg: figChainPhoto, alt: altPhoto, text: q('Lá quang hợp dưới nắng rồi gửi chất hữu cơ tạo thêm củ mới.', 'Leaves photosynthesise in light and send food to form new tubers.') },
          { svg: figChainCompete, alt: altCompete, text: q('Cỏ cú cạnh tranh nước, muối khoáng và ánh sáng với cây trồng.', 'Nutgrass competes with crops for water, minerals and sunlight.') },
          { svg: figChainShade, alt: altShade, text: q('Nhổ kèm củ lúc đất ẩm, che nắng giúp giảm cỏ an toàn.', 'Pulling tubers in moist soil and shading cut regrowth safely.') }
        ],
        links: [
          { lesson: 'b8-populations-communities', note: q('Ôn lại quần thể, quần xã và cách nhiều loài cùng sống, cạnh tranh trong một khu vực.', 'Review populations, communities and how species live and compete together.') },
          { lesson: 'b8-ecological-factors', note: q('Xem thêm vai trò nhân tố vô sinh (nắng, nước, khoáng) và nhân tố hữu sinh.', 'Review abiotic factors (light, water, minerals) and biotic factors.') }
        ]
      },
      practice: {
        questions: [
          mc('b8tb-p1', 'connect',
            q('Cỏ cú và cây bắp cùng giành nước và muối khoáng trong luống đất. Cặp nào dưới đây cũng là quan hệ cạnh tranh nguồn có hạn?',
              'Nutgrass and corn vie for water and minerals in one soil bed. Which pair below also shows competition for a limited resource?'),
            [
              [q('Ong mật hút mật ngọt từ hoa mướp và mang phấn sang hoa khác', 'Honeybees sipping nectar from gourd flowers and carrying pollen'),
                q('Ong được gì, hoa được gì? Có bên nào bị thiệt không?', 'What does the bee get and what does the flower get? Does either lose?')],
              [q('Hai con gà cùng mổ tranh nhau trong một máng chỉ còn ít thóc', 'Two chickens pecking against each other at one trough of grain'),
                q('Cả hai con gà cùng cần chung lượng thóc có hạn trong máng nên chúng đang cạnh tranh nhau.', 'Both chickens want the same scarce grain in one trough, so they are competing.'), true],
              [q('Con rắn rình bắt con chuột đang kiếm ăn dọc bờ ruộng lúa', 'A snake hunting a field mouse foraging along a rice bund'),
                q('Rắn và chuột có cùng ăn chung một món không?', 'Do the snake and the mouse eat the same food?')],
              [q('Con chim sẻ làm tổ trên cành xoài cao mà không làm hại gì tới cây', 'A sparrow nesting on a high mango branch without harming it'),
                q('Cây xoài có cần cái tổ hay chỗ đậu đó không?', 'Does the mango tree need the nest or that perch?')]
            ],
            q('Cạnh tranh xảy ra khi hai bên cùng cần chung một nguồn có hạn như thức ăn, nước hay ánh sáng. Hai con gà giành ít thóc là ví dụ rõ nhất.',
              'Competition happens when two sides share a limited resource such as food, water or light. Two chickens vying for scarce grain is a clear match.'),
            { svg: figP1, alt: q('Hai khung đối diện đại diện hai sinh vật cùng cần một nguồn có hạn kèm dấu hỏi về cạnh tranh.', 'Two facing boxes representing two organisms needing a limited resource with a question on competition.') }),
          mc('b8tb-p2', 'find-error',
            q('Nhi thấy cỏ cú thấp hơn hẳn cây bắp nên nói: “Cỏ cú không che được nắng nên chẳng giành gì của bắp cả.” Nhi nhầm ở đâu?',
              'Nhi sees nutgrass is much shorter than corn and says: “Nutgrass cannot shade corn, so it takes nothing from corn.” Where is Nhi wrong?'),
            [
              [q('Cỏ cú mọc dày sẽ quấn quanh thân làm bắp gãy đổ', 'Thick nutgrass winds around the stalk and snaps the corn'),
                q('Cỏ cú mọc thành bụi đứng hay là cây leo?', 'Does nutgrass grow as an upright tuft or as a climber?')],
              [q('Cỏ cú che mát gốc bắp nên còn giúp bắp đỡ bị khô đất', 'Nutgrass shades the corn base, so it even keeps the soil from drying'),
                q('Cỏ cú mọc dày thì đất quanh gốc bắp còn lại nhiều nước hơn hay ít hơn?', 'With thick nutgrass, is more or less water left around the corn?')],
              [q('Cỏ cú che hết nắng của mấy lá già nằm sát gốc bắp', 'Nutgrass blocks the sun from the old leaves at the corn base'),
                q('Mấy lá già sát gốc có phải là phần nuôi cây bắp nhiều nhất không?', 'Are the old bottom leaves what feeds the corn the most?')],
              [q('Dưới đất rễ cỏ cú vẫn giành nước và muối khoáng của bắp', 'Underground, nutgrass roots still take water and minerals'),
                q('Dù thấp hơn không che nắng bắp, hệ rễ và củ cỏ cú vẫn hút chung nguồn nước và muối khoáng trong đất.', 'Even without shading corn, nutgrass roots and tubers still draw from the same soil water and minerals.'), true]
            ],
            q('Cạnh tranh không chỉ là giành ánh sáng trên mặt đất. Dưới đất, rễ cỏ cú vẫn hút chung nước và muối khoáng mà cây bắp cần.',
              'Competition is not only for sunlight above ground. Underground, nutgrass roots still take water and minerals that corn needs.'),
            { svg: figP2, alt: q('Cây bắp cao đứng giữa hai bụi cỏ cú thấp trên mặt đất.', 'A tall corn stalk between two short nutgrass tufts on the ground.') }),
          mc('b8tb-p3', 'what-if',
            q('Giả sử người lớn cho máy xới băm nhỏ đất ở luống nhiều cỏ cú, tưới ẩm rồi để trống không che phủ. Vài tuần sau cỏ cú có thể ra sao?',
              'Suppose an adult runs a rototiller through a nutgrass bed, waters it moist, and leaves it bare. What may happen to the nutgrass weeks later?'),
            [
              [q('Chuỗi củ bị tách rời khiến nhiều củ cùng nảy, cỏ mọc dày hơn', 'Broken tuber chains let many sprout at once, making it thicker'),
                q('Băm đứt thân ngầm tách nhiều củ rời ra trên nền đất ẩm, trống nắng nên chúng dễ cùng nảy mầm rộ hơn.', 'Chopping rhizomes frees many tubers in moist bare soil, so more tubers can sprout together.'), true],
              [q('Cỏ cú chết gần hết vì lưỡi xới băm nát mọi củ trong luống', 'Nutgrass mostly dies because the blades smash every tuber in the bed'),
                q('Củ nhỏ và cứng nằm trong đất mềm thì lưỡi xới dễ băm nát hết không?', 'Could blades easily smash every small hard tuber in soft soil?')],
              [q('Cỏ cú mọc thưa đi vì củ bị lật lên mặt đất nên khô hết', 'Nutgrass thins out because all the tubers turned up and dried'),
                q('Luống được tưới ẩm thì củ nằm trong đó có dễ bị khô không?', 'If the bed is kept moist, would the tubers dry out easily?')],
              [q('Cỏ cú ngừng mọc lại vì chỉ có hạt bay tới mới mọc cây được', 'Nutgrass stops regrowing because only blown seeds make new plants'),
                q('Con xem lại phần đầu bài: cỏ cú mọc lại chủ yếu từ đâu?', 'Look back at the first part: where does nutgrass mostly regrow from?')]
            ],
            q('Xới đất thường băm đứt thân ngầm nối các củ, tách chúng ra rải khắp luống. Gặp đất ẩm và nắng trống, nhiều củ cùng nảy mầm làm cỏ dày hơn.',
              'Tilling breaks rhizomes and scatters tubers across the bed. In moist, bare sunlit soil, many tubers sprout together, making nutgrass thicker.'),
            { svg: figP3, alt: q('Bốn củ cỏ cú tách rời trong đất ẩm sau khi bị xới đứt chuỗi, kèm dấu hỏi.', 'Four separated nutgrass tubers in moist soil after tilling broke the chains, with a question mark.') }),
          {
            id: 'b8tb-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một ô đất có 120 củ cỏ cú. Người lớn đào bỏ 75 củ. Giả sử 60% số củ còn sót nảy mầm, mỗi củ cho 1 cây. Hỏi có bao nhiêu cây cỏ cú mọc lại?',
              'Suppose a plot holds 120 nutgrass tubers. An adult digs out 75 tubers. Suppose 60% of the remaining tubers sprout, 1 plant per tuber. How many nutgrass plants regrow?'),
            figure: { svg: figP4, alt: q('Bốn ô dữ kiện: 120 củ ban đầu, đào bỏ 75 củ, 60% củ sót nảy mầm, mỗi củ 1 cây, hỏi số cây mọc lại.', 'Four data tiles: 120 starting tubers, 75 dug out, 60% of remaining sprout, 1 plant per tuber, asking how many plants regrow.') },
            answer: 27, tolerance: 0, unit: q('cây', 'plants'),
            hint: q('Những củ đã đào bỏ có còn mọc cây được nữa không?', 'Can the tubers that were dug out still grow into plants here?'),
            commonErrors: [
              { value: 45, feedback: q('Củ nào còn sót cũng nảy mầm hết không? Con đọc lại đề.', 'Does every leftover tuber sprout? Read the question again.') },
              { value: 72, feedback: q('Phần trăm trong đề tính trên nhóm củ nào?', 'Which group of tubers is the percentage taken from?') },
              { value: 18, feedback: q('Nhóm củ con vừa tính là nhóm nảy mầm hay nhóm nằm im?', 'Is the group you found the one that sprouts or the one that stays still?') }
            ],
            wrongFeedback: q('Sau khi đào, trong đất còn mấy củ? Mấy củ trong số đó nảy mầm?', 'After digging, how many tubers stay in the soil? How many of those sprout?'),
            explain: q('Số củ còn sót là 120 − 75 = 45 củ. Số cây mọc lại là 45 × 60% = 27 cây.',
              'Remaining tubers: 120 − 75 = 45. Plants regrowing: 45 × 60% = 27 plants.')
          },
          {
            id: 'b8tb-p5', type: 'order', kind: 'explain',
            prompt: q('Xếp 5 bước theo đúng thứ tự từ lúc củ cỏ cú dưới đất bắt đầu mọc cho tới khi tạo thêm củ mới.',
              'Put the 5 steps in order from an underground nutgrass tuber sprouting to forming new tubers.'),
            figure: { svg: figP5, alt: q('Năm ô trống đánh số từ 1 đến 5 để xếp thứ tự vòng đời tạo củ mới của cỏ cú.', 'Five empty boxes numbered 1 to 5 for ordering how nutgrass forms new tubers.') },
            items: [
              { text: q('Củ ngầm dùng chất dự trữ để nảy mầm', 'The underground tuber uses stored food to sprout') },
              { text: q('Lá non vươn lên khỏi mặt đất đón nắng', 'Young leaves push above the soil to reach sunlight') },
              { text: q('Lá quang hợp tạo chất hữu cơ dưới ánh sáng', 'Leaves photosynthesise organic food in sunlight') },
              { text: q('Chất hữu cơ chuyển xuống mạng thân ngầm', 'Organic food moves down into the underground rhizomes') },
              { text: q('Củ mới phình to dần từ nguồn chất dự trữ', 'New tubers swell from the stored food supply') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Mỗi bước cần bước nào xảy ra ngay trước đó để có nguyên liệu cho bước tiếp theo?',
              'Which step must happen right before each stage to supply what comes next?'),
            explain: q('Củ nảy mầm → lá non vươn lên → lá quang hợp tạo chất hữu cơ → chất hữu cơ chuyển xuống thân ngầm → củ mới lớn dần.',
              'Tuber sprouts → young leaves emerge → leaves photosynthesise → organic food moves to rhizomes → new tubers swell.')
          },
          mc('b8tb-p6', 'real-world',
            q('Giả sử muốn chọn một cây phủ đất che cỏ cú: cần nắng lọt tối đa 25% và phủ kín trong tối đa 40 ngày. Dựa vào bảng, nên chọn cây nào?',
              'Suppose you want a cover crop to shade nutgrass: at most 25% sunlight passing through and full cover within 40 days. Which crop fits the table?'),
            [
              [q('Cây A, vì nắng lọt 12% là thấp nhất trong cả bốn loài', 'Crop A, because 12% light is the lowest of all four'),
                q('Cây A che nắng tốt nhưng cần tới 90 ngày mới phủ kín, chậm hơn mức 40 ngày đặt ra.', 'Crop A blocks light well yet takes 90 days to cover, slower than the 40-day limit.')],
              [q('Cây B, vì chỉ mất 20 ngày để phủ kín nhanh nhất bảng', 'Crop B, because 20 days is the fastest cover in table'),
                q('Cây B phủ nhanh nhưng để lọt tới 55% nắng, vượt xa mức tối đa 25%.', 'Crop B spreads fast yet lets 55% sunlight through, far above the 25% cap.')],
              [q('Cây C, vì nắng lọt 16% và phủ kín mất có 35 ngày', 'Crop C, as it lets 16% light in and covers in 35 days'),
                q('Cây C đạt cả hai điều kiện: nắng lọt 16% không quá 25% và phủ kín sau 35 ngày, không quá 40 ngày.', 'Crop C meets both needs: 16% light is within 25% and 35 days is within 40 days.'), true],
              [q('Cây D, vì cả hai số liệu đều nằm ở mức giữa trong bảng', 'Crop D, because both figures sit in the table middle'),
                q('Cây D để lọt 48% nắng và mất 65 ngày phủ kín, đều vượt quá hai mức yêu cầu.', 'Crop D lets 48% light through and takes 65 days, missing both requirements.')]
            ],
            q('So cả hai cột: chỉ cây C vừa cho nắng lọt 16%, không quá 25%, vừa phủ kín sau 35 ngày, không quá 40 ngày.', 'Check both columns: only crop C lets in 16% light, within 25%, and covers in 35 days, within 40.'),
            { svg: figP6, alt: q('Bảng bốn cây phủ đất A, B, C, D với phần trăm nắng lọt và số ngày phủ kín mặt đất.', 'Table of four cover crops A, B, C, D showing sunlight passing through and days to full cover.') })
        ]
      },
      apply: {
        intro: q('Dùng những điều vừa học để tìm nguồn cỏ lạ trong vườn, thiết kế phép thử công bằng và góp ý cách giữ luống bắp với các tình huống giả sử.',
          'Use what you learned to trace a garden weed source, design a fair test, and advise on saving a corn bed in supposed cases.'),
        questions: [
          mc('b8tb-a1', 'real-world',
            q('Giả sử vườn sạch cỏ cú suốt 2 năm, nay cỏ chỉ mọc quanh mấy cây ổi mới mua về. Nên nghi nguồn nào và người lớn thử kiểm tra ra sao?',
              'Suppose a garden stayed nutgrass-free for 2 years, then nutgrass appears only around newly bought guava saplings. What is the likely source and test?'),
            [
              [q('Nghi chỗ đó được tưới nhiều; bớt nước tưới mấy gốc ổi trong 3 tuần rồi coi cỏ có bớt không', 'Suspect extra watering there; water the guavas less for 3 weeks and see if the weeds thin out'),
                q('Hai năm nay chỗ nào cũng được tưới. Sao trước giờ không thấy cỏ cú?', 'Everything was watered for two years. Why was there no nutgrass before?')],
              [q('Nghi bóng cây ổi làm đất mát nên cỏ ưa; che lưới 5 chỗ trống trong vườn 3 tuần rồi coi', 'Suspect the guava shade suits weeds; net 5 bare spots in the garden for 3 weeks and watch'),
                q('Con nhớ lại: cỏ cú ưa nắng hay ưa bóng râm?', 'Remember: does nutgrass like sun or shade?')],
              [q('Nghi hạt cỏ bay theo gió; đứng ghi lại hướng gió buổi sáng trong 3 tuần rồi xem kết quả', 'Suspect windblown seeds; record morning wind direction in a notebook for 3 weeks straight'),
                q('Gió có thả hạt đúng quanh mấy gốc ổi mà chừa chỗ khác không?', 'Would wind drop seeds just around the guavas and nowhere else?')],
              [q('Nghi bầu đất có lẫn củ; thử tưới 5 bầu chưa trồng đối chiếu 5 chậu đất vườn trong 3 tuần', 'Suspect tubers in root balls; water 5 unplanted balls against 5 garden pots for 3 weeks'),
                q('Cỏ chỉ mọc quanh gốc cây mới nên rất đáng nghi bầu đất lẫn củ; đối chiếu 5 bầu với 5 chậu đất vườn kiểm chứng rõ.', 'Nutgrass only around new saplings points to tubers in nursery soil; testing 5 balls against 5 garden pots checks it.'), true]
            ],
            q('Cỏ cú xuất hiện tập trung quanh cây mới mua gợi ý củ ngầm lẫn trong bầu đất giống. Tưới ẩm 5 bầu chưa trồng so với 5 chậu đất vườn trong 3 tuần sẽ kiểm chứng công bằng.',
              'Nutgrass clustered around new saplings points to tubers inside nursery root balls. Watering 5 unplanted balls against 5 garden-soil pots for 3 weeks tests it fairly.'),
            { svg: figA1, alt: q('Cây ổi giống mới trồng giữa vườn sạch, cỏ cú chỉ mọc sát quanh gốc cây mới mua kèm dấu hỏi.', 'Newly planted guava sapling in a clean garden with nutgrass growing only around its base and a question mark.') }),
          mc('b8tb-a2', 'real-world',
            q('Giả sử muốn so sánh phủ rơm với phủ lá khô xem lớp nào cản cỏ cú mọc mầm tốt hơn. Cách thử nào công bằng nhất?',
              'Suppose you want to compare straw mulch against dry leaves to see which blocks nutgrass shoots better. Which test is fairest?'),
            [
              [q('Phủ rơm thật dày ở chỗ mát và rải lá khô mỏng ngoài nắng gắt rồi so số mầm sau 1 tháng', 'Put thick straw in deep shade and thin dry leaves in full sun, then compare after 1 month'),
                q('Hai bên khác nhau mấy thứ? Con biết thứ nào làm cỏ mọc ít không?', 'How many things differ between them? Could you tell which one cut the weeds?')],
              [q('Cùng luống xếp xen 5 ô rơm, 5 ô lá khô dày bằng nhau, 10 củ cùng cỡ mỗi ô, 1 tháng đếm mầm', 'On one bed alternate 5 straw and 5 leaf squares, equal depth, 10 tubers each, count in 1 month'),
                q('Giữ cùng luống, cùng độ dày, cùng số và cỡ củ, lặp 5 ô xen kẽ giúp so đúng hiệu quả rơm và lá khô.', 'Same bed, equal depth, equal tuber count and size, and 5 alternating squares compare straw and leaves fairly.'), true],
              [q('Chỉ làm 1 ô phủ rơm ở đầu vườn và 1 ô phủ lá khô ở cuối vườn, không đếm trước số củ dưới đất', 'Make 1 straw square at one end and 1 dry-leaf square at the other without checking tubers'),
                q('Mỗi bên chỉ một ô mà không biết củ nhiều hay ít, con tin kết quả không?', 'With one square each and unknown tubers, would you trust the result?')],
              [q('Phủ rơm cho 5 ô có tưới nước đều còn 5 ô phủ lá khô để khô hẳn rồi sau 1 tháng đếm mầm', 'Water 5 straw squares evenly while keeping 5 dry-leaf squares dry, then count after 1 month'),
                q('Bên ướt bên khô thì con đang so lớp phủ hay so nước tưới?', 'With one side wet and one dry, are you comparing covers or water?')]
            ],
            q('Cần xếp xen 5 ô rơm và 5 ô lá khô trên cùng luống, phủ dày bằng nhau, dùng cùng 10 củ cùng cỡ mỗi ô và tưới như nhau, sau 1 tháng đếm mầm.',
              'Alternate 5 straw and 5 dry-leaf squares on one bed at equal depth, with 10 same-size tubers each and equal water, then count shoots after 1 month.'),
            { svg: figA2, alt: q('So sánh ô đất phủ rơm và ô đất phủ lá khô kèm dấu hỏi về cách thử công bằng.', 'Comparing a straw-mulched square and a dry-leaf square with a question on a fair test.') }),
          {
            id: 'b8tb-a3', type: 'open', kind: 'explain',
            prompt: q('Giả sử bà định bỏ hoang luống bắp vì thấy nhổ sạch cỏ cú vài bữa lại mọc, bà tưởng do hạt bay tới. Con giải thích và gợi ý cách hạn chế an toàn cho bà thế nào?',
              'Suppose Grandma wants to abandon the corn bed because nutgrass returns days after weeding, thinking seeds blew in. How would you explain and suggest safe ways to limit it?'),
            figure: { svg: figA3, alt: q('Luống bắp xen lẫn nhiều bụi cỏ cú kèm câu hỏi giải thích và cách hạn chế an toàn cho bà.', 'A corn bed with nutgrass tufts and a question on explaining why and safely limiting it.') },
            points: [
              q('Cỏ mọc lại chủ yếu từ củ ngầm chứa chất dự trữ còn sót dưới đất, không phải toàn hạt bay.', 'Regrowth comes mainly from underground tubers with stored food, not mostly blown seeds.'),
              q('Nhổ lúc đất ẩm để lấy được củ và nhổ lại sớm khi mầm non mới lên.', 'Pull when soil is moist to remove tubers and re-weed young shoots early.'),
              q('Phủ rơm dày hoặc trồng xen cây tán rộng để che bớt nắng, làm cỏ ít tạo củ mới.', 'Add thick straw mulch or broad-canopy crops to shade nutgrass and cut new tubers.')
            ],
            model: q('Bà ơi, cỏ cú mọc lại chủ yếu từ củ ngầm chứa chất dự trữ còn sót trong đất, không phải toàn do hạt bay tới. Mình nhổ lúc đất ẩm để lấy được củ và nhổ sớm mầm non. Phủ rơm dày hoặc trồng xen cây tán rộng che bớt nắng cũng giúp cỏ ít tạo củ mới hơn.',
              'Grandma, nutgrass regrows mainly from underground tubers with stored food, not mostly blown seeds. Pulling in moist soil removes tubers, and re-weeding young shoots helps. Thick straw mulch or broad-canopy crops also shade it so fewer new tubers form.'),
            explain: q('Chỉ rõ nguồn mọc lại là củ ngầm, nêu cách lấy củ khi đất ẩm kết hợp che bớt ánh sáng mà không dùng biện pháp nguy hiểm.',
              'Point out underground tubers as the source, and combine moist-soil tuber removal with shading instead of unsafe methods.')
          }
        ],
        mission: q('Làm trong bếp cùng người lớn: nhờ người lớn cắt 2 gốc hành lá màu trắng còn rễ dài khoảng 4 cm và 2 đoạn lá hành xanh dài 4 cm. Đặt gốc vô li A, lá vô li B, mỗi li 1 cm nước; thay nước và đo chiều dài mỗi ngày trong 5 ngày. Kẻ bảng rồi viết 2 câu: phần nào mọc dài ra, và chuyện đó giống gì với cỏ cú bị nhổ mất lá.', 'In the kitchen with an adult: ask them to cut 2 white scallion bases with roots (about 4 cm) and 2 green leaf pieces (4 cm). Put bases in glass A and leaves in glass B with 1 cm of water each; change the water and measure every day for 5 days. Make a table and write 2 sentences: which part grew longer, and how is that like nutgrass that lost its leaves?')
      },
      review: {
        cards: [
          {
            id: 'b8tb-r1',
            front: q('Vì sao nhổ sạch lá cỏ cú rồi mà vài bữa sau cỏ vẫn mọc lại?', 'Why does nutgrass grow back days after pulling all its leaves?'),
            back: q('Vì dưới đất vẫn còn củ nối nhau bằng thân ngầm chứa chất dự trữ để nảy mầm lại.', 'Because underground tubers linked by rhizomes still hold stored food to sprout again.')
          },
          {
            id: 'b8tb-r2',
            front: q('Lá cỏ cú trên mặt đất giúp ích gì cho chuỗi củ dưới đất?', 'How do nutgrass leaves above ground help the tubers below?'),
            back: q('Lá nhận ánh sáng để quang hợp tạo chất hữu cơ rồi chuyển xuống thân ngầm tạo thêm củ mới.', 'Leaves use sunlight to photosynthesise organic food and send it down to rhizomes to make new tubers.')
          },
          {
            id: 'b8tb-r3',
            front: q('Cỏ cú cạnh tranh những nhân tố vô sinh nào với cây trồng?', 'Which abiotic factors does nutgrass compete for with crops?'),
            back: q('Cỏ cú cạnh tranh nước, muối khoáng dưới đất và ánh sáng trên mặt đất với cây trồng.', 'Nutgrass competes with crops for underground water, minerals and sunlight above ground.')
          },
          {
            id: 'b8tb-r4',
            front: q('Hai cách an toàn giúp hạn chế cỏ cú mọc lại là gì?', 'What are two safe ways to limit nutgrass regrowth?'),
            back: q('Nhổ kèm củ khi đất ẩm, nhổ sớm mầm non; kết hợp phủ rơm dày hoặc trồng cây tán rộng che bớt nắng.', 'Pull with tubers in moist soil and re-weed young shoots; add thick straw mulch or broad-canopy crops to shade it.')
          },
          {
            id: 'b8tb-r5',
            front: q('Quy tắc an toàn khi gần dụng cụ làm vườn và thuốc diệt cỏ là gì?', 'What is the safety rule around garden tools and herbicides?'),
            back: q('Không đụng cuốc, máy, thuốc diệt cỏ. Thuốc dính da, mắt: xả nước sạch ít nhất 15 phút, kêu người lớn, gọi 115 hoặc 113.', 'Never touch hoes, machines, or herbicides. If herbicide hits skin or eyes: flush with clean water for at least 15 minutes, call an adult, dial 115 or 113.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
