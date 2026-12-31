/* Lesson: c8-urea-loss — Rải urê giữa trưa nắng: sao có mùi khai mà lúa ít xanh? /
 * Urea in the noon sun: why the sharp smell and pale rice?
 * Bài mở rộng phần Phân bón hoá học (KHTN 8).
 *
 * Kĩ năng đo:
 * - c8-ud-why: c8ud-c1 c8ud-p1 c8ud-p2 c8ud-p3 c8ud-a1
 * - c8-ud-act: c8ud-c2 c8ud-p4 c8ud-p5 c8ud-p6 c8ud-a2 c8ud-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Dong và cộng sự 2012 (ruộng lúa đồng bằng sông Cửu Long), https://europepmc.org/article/AGR/IND44711666 [trích]:
 *   đạm bay đi dưới dạng ammonia 21% (tưới khô ướt xen kẽ) và 13% (ngập liên tục); pH quyết định lượng ammonia.
 * - Fillery và cộng sự 1984 (Philippines), https://doi.org/10.2136/sssaj1984.03615995004800040043x [trích]:
 *   rải lên mặt nước mất 27% và 47%; trộn vào đất trước khi cấy mất 13%; mất nhiều ban ngày, gió làm mất nhiều hơn.
 * - Đại học bang Montana, https://www.montana.edu/extension/Full_HTML_Pubs/EB0208-FactorsAffectingNitrogenFertilizerVolatilization/EB0208-FactorsAffectingNitrogenFertilizerVolatilization.html [trích]:
 *   rải trên đất ẩm rồi khô dần mất nhiều nhất; tưới khoảng 11 mm ngay sau khi rải còn mất dưới 5%; pH cao và nóng làm mất nhiều hơn.
 * - Thư Viện Nông Nghiệp, https://www.youtube.com/watch?v=1IxHEXEehew [xem, tiếng Việt]:
 *   urê chứa khoảng 46% nitrogen; hạt nằm trên mặt đất có thể mất đạm thành ammonia; sương hay mưa rất nhẹ chỉ làm hạt tan chứ chưa đưa đạm xuống.
 * - ICL Growing Solutions, https://www.youtube.com/watch?v=v0aUZtTQa9g [xem, tiếng Anh]:
 *   thí nghiệm hai hũ đất cùng lượng phân; đất kiềm thì ammonia bay nhiều; hạt có lớp bọc bay ít hơn.
 *
 * Quy ước số liệu: mọi số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình);
 * số giờ công ở p6 là giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', AMBER = '#d97706',
    LINE = '#334155', SLATE = '#64748b', SOIL = '#a16207', WATER = '#bae6fd',
    WATER_ST = '#0284c7', PURPLE = '#7c3aed', LEAF = '#15803d', ROOT = '#d97706';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|cm|mm|kg|m²|giờ|ngày|tuần|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|cm|mm|kg|m²|h|days?|weeks?|sentences?|times?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
  }
  function path(d, stroke, sw, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }
  function circ(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '"' : '') + '/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 3.4); }

  function rice(cx, y0, col) {
    var c = col || LEAF;
    return path('M' + cx + ',' + y0 + ' Q' + (cx - 10) + ',' + (y0 - 20) + ' ' + (cx - 18) + ',' + (y0 - 28), c, 2.6) +
      path('M' + cx + ',' + y0 + ' Q' + cx + ',' + (y0 - 22) + ' ' + (cx + 2) + ',' + (y0 - 34), c, 2.8) +
      path('M' + cx + ',' + y0 + ' Q' + (cx + 10) + ',' + (y0 - 20) + ' ' + (cx + 18) + ',' + (y0 - 26), c, 2.6) +
      path('M' + cx + ',' + (y0 + 4) + ' L' + (cx - 8) + ',' + (y0 + 18) + ' M' + cx + ',' + (y0 + 4) + ' L' + (cx + 8) + ',' + (y0 + 18), ROOT, 1.8);
  }

  function fieldScene(opts) {
    var o = opts || {};
    var s = rect(14, 14, 372, 108, '#f8fafc', '#cbd5e1', 1.4, 10) +
      rect(14, 84, 372, 38, SOIL, INK, 1.2, 6) +
      rect(14, 76, 372, 10, WATER, WATER_ST, 1.2, 3);
    if (o.sun) s += circ(338, 38, 14, '#facc15', AMBER, 1.6);
    if (o.wind) s += path('M46,36 Q74,28 102,36 M54,50 Q82,42 110,50', SLATE, 2);
    if (o.pellets) {
      [152, 178, 204, 230, 256].forEach(function (x) { s += circ(x, 78, 4, '#ffffff', SLATE, 1.4); });
    }
    if (o.gas) {
      [164, 204, 244].forEach(function (x) {
        s += path('M' + x + ',72 Q' + (x - 6) + ',56 ' + x + ',42 Q' + (x + 6) + ',30 ' + x + ',22', PURPLE, 2.4);
      });
    }
    if (o.rice) s += rice(126, 78, o.pale ? '#eab308' : LEAF) + rice(282, 78, o.pale ? '#eab308' : LEAF);
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    fieldScene({ sun: true, wind: true, pellets: true, gas: true, rice: true, pale: true }) +
    lab(200, 150, 'phân đi đâu mà lúa vàng?', 'where did the urea go?', RED, 22) +
    same(200, 196, '?', RED, 26),
    220
  );

  var figBag = card(
    rect(14, 14, 372, 108, '#f8fafc', '#cbd5e1', 1.4, 10) +
    rect(124, 26, 152, 84, '#ffffff', INK, 1.8, 8) +
    same(200, 68, '46% N', BLUE, 26) +
    lab(200, 154, 'urê là phân đạm: ~46% N', 'urea fertilizer: ~46% N', BLUE, 22),
    194
  );

  var figGas = card(
    fieldScene({ pellets: true, gas: true, rice: true }) +
    lab(200, 154, 'ammonium -> khí ammonia', 'ammonium -> ammonia gas', PURPLE, 22),
    194
  );

  var figRealNum = card(
    lab(200, 26, 'Số đo thật trên ruộng lúa', 'Measured rice-field data', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', AMBER, 1.8, 10) +
    lab(200, 86, 'ĐBSCL: mất 13–21% đạm', 'Mekong Delta: 13–21% lost', AMBER, 22) +
    rect(10, 132, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 154, 'Mặt nước 27–47%, trộn 13%', 'Surface 27–47%, mixed 13%', BLUE, 22),
    208
  );

  var figSummary = card(
    fieldScene({ sun: true, pellets: true, gas: true, rice: true }) +
    path('M200,126 V226', '#cbd5e1', 2) +
    lab(100, 150, 'urê ~46% N', 'urea ~46% N', BLUE, 22) +
    lab(296, 150, 'kiềm: khí bay', 'alkaline: gas', PURPLE, 22) +
    lab(100, 200, 'lấp, tưới đủ', 'bury or water', LEAF, 22) +
    lab(296, 200, 'găng, khẩu', 'gloves, mask', RED, 22),
    240
  );

  var figC1 = card(
    rect(10, 16, 180, 92, '#ffffff', LINE, 1.5, 8) +
    rect(210, 16, 180, 92, '#ffffff', LINE, 1.5, 8) +
    rect(18, 66, 164, 34, SOIL, INK, 1.1, 4) +
    rect(218, 66, 164, 34, SOIL, INK, 1.1, 4) +
    circ(74, 62, 4, '#ffffff', SLATE, 1.3) + circ(100, 62, 4, '#ffffff', SLATE, 1.3) + circ(126, 62, 4, '#ffffff', SLATE, 1.3) +
    circ(274, 84, 4, '#ffffff', SLATE, 1.3) + circ(300, 84, 4, '#ffffff', SLATE, 1.3) + circ(326, 84, 4, '#ffffff', SLATE, 1.3) +
    lab(100, 134, 'trái: mặt đất', 'left: surface', SLATE, 22) +
    lab(300, 134, 'phải: 5 cm', 'right: 5 cm', BLUE, 22) +
    lab(200, 180, 'vì sao đám phải xanh hơn?', 'why is the right greener?', RED, 22),
    220
  );

  var figC2 = card(
    fieldScene({ sun: true, pellets: true }) +
    lab(200, 152, 'lỡ rải mặt đất, 3 ngày nắng', 'on surface, 3 hot days', AMBER, 22) +
    lab(200, 196, 'chú Bảy nên làm gì ngay?', 'what should he do now?', RED, 22),
    234
  );

  var figP1 = card(
    rect(10, 16, 180, 114, '#ffffff', LINE, 1.6, 8) +
    rect(210, 16, 180, 114, '#ffffff', LINE, 1.6, 8) +
    lab(100, 46, 'khay 15 °C', 'tray 15 °C', BLUE, 22) +
    lab(100, 94, 'mất 4%', '4% lost', INK, 22) +
    lab(300, 46, 'khay 35 °C', 'tray 35 °C', AMBER, 22) +
    lab(300, 94, 'mất 15%', '15% lost', INK, 22) +
    lab(200, 166, 'vì sao 35 °C mất nhiều hơn?', 'why does 35 °C lose more?', RED, 22),
    208
  );

  var figP2 = card(
    rect(10, 18, 380, 132, '#ffffff', LINE, 1.8, 12) +
    lab(200, 56, 'Nghe mùi khai nồng là', 'A sharp smell means', INK, 22) +
    lab(200, 104, 'phân ngấm mạnh, lúa xanh!', 'urea is working fast!', INK, 22) +
    lab(200, 186, 'Bạn Khoa nhầm ở chỗ nào?', 'Where is Khoa wrong?', RED, 22),
    228
  );

  var figP3 = card(
    fieldScene({ pellets: true, rice: true }) +
    path('M130,22 L126,52 M176,22 L172,52 M222,22 L218,52 M268,22 L264,52', WATER_ST, 2.4) +
    lab(200, 152, 'mưa vừa thấm sâu 10 cm', 'moderate rain soaks 10 cm', BLUE, 22) +
    lab(200, 198, 'đạm bay nhiều hay ít hơn?', 'more or less gas lost?', RED, 22),
    236
  );

  var figP4 = card(
    rect(8, 16, 384, 152, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 54, 'Bao 50 kg urê (46% N)', '50 kg urea bag (46% N)', INK, 22) +
    lab(200, 112, '20% lượng N bay mất', '20% of that N escapes', PURPLE, 22) +
    lab(200, 196, 'còn lại mấy kg nitrogen?', 'how many kg N remain?', RED, 22),
    238
  );

  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356], s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 68, 54, 62, '#dbeafe', BLUE, 2.4, 10) + same(cx, 108, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 99, xs[i + 1] - 30, 99, LINE, 3.5);
    });
    return card(s, 176);
  })();

  var figP6 = (function () {
    var rows = [
      ['A', '4', '9,0', '9.0'],
      ['B', '35', '1,0', '1.0'],
      ['C', '9', '3,0', '3.0'],
      ['D', '18', '5,0', '5.0']
    ];
    var s = lab(52, 28, 'Cách', 'Way', SLATE, 22) +
      lab(176, 28, 'Mất (%)', 'Lost (%)', SLATE, 22) +
      lab(318, 28, 'Giờ công', 'Work h', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-way="' + r[0] + '" data-loss="' + r[1] + '" data-hours="' + r[3] + '"') +
        same(52, y0 + 24, r[0], INK, 22) +
        same(176, y0 + 24, r[1], INK, 22) +
        lab(318, y0 + 24, r[2], r[3], INK, 22);
    });
    return card(s + lab(200, 352, '≤ 10% và ≤ 4 giờ: ?', '≤ 10% & ≤ 4 h: ?', RED, 22), 392);
  })();

  var figA1 = card(
    rect(10, 16, 180, 92, '#ffffff', LINE, 1.5, 8) +
    rect(210, 16, 180, 92, '#ffffff', LINE, 1.5, 8) +
    rect(18, 70, 164, 30, SOIL, INK, 1.1, 4) +
    rect(218, 70, 164, 30, SOIL, INK, 1.1, 4) +
    rice(100, 70, '#eab308') + rice(300, 70, LEAF) +
    lab(100, 134, 'trái: rắc vôi', 'left: limed', AMBER, 22) +
    lab(300, 134, 'phải: xanh', 'right: green', BLUE, 22) +
    lab(200, 180, 'nghi gì và kiểm sao?', 'suspect and test?', RED, 22),
    220
  );

  var figA2 = card(
    rect(14, 24, 172, 108, '#ffffff', LINE, 1.8, 8) +
    rect(214, 24, 172, 108, '#ffffff', LINE, 1.8, 8) +
    lab(100, 84, 'lấp nông', 'shallow', INK, 22) +
    lab(300, 84, 'lấp sâu', 'deep', INK, 22) +
    lab(200, 182, 'bày thử sao công bằng?', 'how to test fairly?', RED, 22),
    226
  );

  var figA3 = card(
    rect(8, 18, 384, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 56, 'Phân bay mất một phần,', 'Some urea escapes air,', INK, 22) +
    lab(200, 104, 'rải gấp đôi lên cho chắc!', 'spread double to be sure!', INK, 22) +
    lab(200, 186, 'Con trả lời em sao?', 'How do you reply?', '#334155', 22),
    224
  );

  var altField = q('Mặt cắt ruộng có lớp đất nâu, nước mỏng xanh dương, hạt urê trắng và mũi tên lượn màu tím chỉ khí ammonia bay lên.', 'Field cross-section showing brown soil, thin blue water, white urea pellets, and wavy purple arrows for rising ammonia gas.');

  function mc(id, kind, prompt, options, explain, figure) {
    var o = {
      id: id, type: 'mcq', kind: kind, prompt: prompt,
      options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }),
      explain: explain
    };
    if (figure) o.figure = figure;
    return o;
  }

  /* ===== LESSON DATA ===== */
  KL.registerLesson({
    id: 'c8-urea-loss',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng Phân bón hoá học: rải cùng một lượng urê ngoài ruộng nắng, vì sao một phần đạm lặng lẽ thoát đi khiến lúa kém xanh?',
      'Extension on Chemical fertilizers: spreading the same urea under a noon sun, why does part of the nitrogen escape and leave rice pale?'
    ),
    terms: [
      q('phân bón hoá học', 'chemical fertilizer'),
      q('phân đạm', 'nitrogen fertilizer'),
      q('nguyên tố dinh dưỡng', 'nutrient element'),
      q('chất khí', 'gas'),
      q('pH', 'pH'),
      q('tính kiềm', 'alkalinity'),
      q('tốc độ phản ứng', 'reaction rate'),
      q('chất xúc tác', 'catalyst'),
      q('phần trăm khối lượng', 'mass percent')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thư Viện Nông Nghiệp', verified: '2026-12-31', title: q('Phân urê bay hơi thế nào, giảm mất đạm ra sao?', 'How urea is lost to the air and how to cut the loss (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=1IxHEXEehew' },
      { kind: 'video', lang: 'en', source: 'ICL Growing Solutions', verified: '2026-12-31', title: q('Thí nghiệm: đạm bay đi dưới dạng ammonia (tiếng Anh)', 'An experiment on nitrogen lost as ammonia'), url: 'https://www.youtube.com/watch?v=v0aUZtTQa9g' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Trưa nắng chang chang ở Tháp Mười, chú Bảy rải urê lên đám rẫy còn ướt rồi về ăn cơm. Chiều con đi ngang nghe thoang thoảng mùi khai. Nửa tháng sau, đám rẫy chú Bảy vàng hơn đám của cô Út, dù hai nhà rải y một lượng. Con hỏi: phân đi đâu mất rồi?',
          'Under the blazing noon sun in Thap Muoi, Uncle Bay spreads urea on his damp field and heads home for lunch. That afternoon you catch a faint sharp smell. Two weeks later his crop looks paler than Aunt Ut’s even though both used the exact same amount—where did the fertilizer go?'
        ),
        prompt: q(
          'Rải y một lượng urê trên mặt đất ướt giữa trưa nắng, vì sao đám rẫy chú Bảy lại vàng hơn?',
          'With the same amount of urea spread on damp soil at noon, why did Uncle Bay’s crop end up paler?'
        ),
        figure: {
          svg: figHook,
          alt: q('Mặt cắt ruộng có mặt trời vàng, hạt urê trắng trên mặt đất ẩm, mũi tên tím bay lên và cây lúa vàng cùng dấu hỏi.', 'Field cross-section with yellow sun, white urea pellets on damp soil, purple arrows rising, pale rice, and a question mark.')
        },
        options: [
          { text: q('Ánh nắng trưa làm hạt urê tan nhanh quá mức khiến rễ cây bị sốc không chịu hút', 'Noon sunlight dissolves pellets too quickly, shocking the roots so they stop absorbing') },
          { text: q('Một phần đạm trong urê đã biến đổi thành chất khí bay rời khỏi ruộng', 'Part of the nitrogen in urea turned into a gas and escaped from the field') },
          { text: q('Nước trên mặt đất cuốn sạch hạt urê chìm sâu xuống dưới tầng rễ ngay lập tức', 'Surface water immediately drags every urea pellet deep below the root zone') }
        ],
        answer: 1,
        reveal: q(
          'Một phần đạm trong urê đã biến đổi thành chất khí bay rời khỏi ruộng nên cây nhận được ít dưỡng chất hơn.',
          'Part of the nitrogen in urea changed into a gas and left the field, so the plants received less nutrient.'
        )
      },

      explore: {
        intro: q(
          'Đám mẫu giả sử: urê rải trên mặt đất ẩm, trời 30 °C, gió nhẹ, mất 20% đạm. Mọi ca trò 1 đều giả sử. Đoán trước rồi xem.',
          'Supposed baseline: surface urea on damp soil, 30 °C, light breeze, 20% nitrogen lost. Game 1 cases are supposed. Guess first.'
        ),
        widget: 'c8-urea-loss/lab',
        tasks: [
          { id: 'c8ud-t1', auto: true, text: q('Mở Đạm bay mất nhiều hơn hay ít hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More or less nitrogen lost? Get 4 cases right on the first guess.') },
          { id: 'c8ud-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'c8ud-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ca nào trong trò 1 làm con đoán sai, và con đã đổi ý vì điều gì?', 'Answer for yourself, then tick: which case in game 1 did you guess wrong, and what changed your mind?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Chuyện gì xảy ra khi hạt urê nằm trên mặt đất ẩm?', 'What happens when urea pellets sit on damp soil?'),
            items: [
              { svg: figBag, alt: q('Bao phân urê màu trắng ghi 46% N.', 'White urea fertilizer bag labelled 46% N.'),
                text: q('Urê là **phân bón hoá học** nhóm **phân đạm**, chứa 46% **phần trăm khối lượng** **nguyên tố dinh dưỡng** nitrogen.', 'Urea is a **chemical fertilizer** and **nitrogen fertilizer** with 46% **mass percent** of the **nutrient element** nitrogen.') },
              { svg: figGas, alt: altField,
                text: q('Gặp nước và **chất xúc tác** từ vi sinh vật trong đất, urê biến đổi dần thành hợp chất ammonium.', 'With water and a **catalyst** from soil microbes, urea gradually changes into ammonium compounds.') },
              { svg: figGas, alt: altField,
                text: q('Rễ hút ammonium tan trong nước đất; gặp **tính kiềm** (**pH** cao), một phần chuyển thành ammonia.', 'Roots absorb dissolved ammonium; where soil has high **pH** (**alkalinity**), part turns into ammonia.') },
              { svg: figGas, alt: altField,
                text: q('Ammonia là **chất khí**, có mùi khai và nhẹ hơn không khí nên dễ khuếch tán ra khỏi lớp đất mặt.', 'Ammonia is a sharp-smelling **gas** lighter than air, so it easily drifts away from surface soil.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Hạt phân tan hết trên mặt đất là cây đã ăn hết? Không: tan xong urê còn phải biến đổi và xuống tới được vùng rễ.', 'Are dissolved pellets already eaten by plants? No: urea must still transform and reach the root zone.') },
          {
            type: 'check',
            question: mc('c8ud-c1', 'explain',
              q('Giả sử hai đám rẫy cùng đất, cây, cùng rải 10 kg urê: đám trái để trên mặt đất ẩm, đám phải lấp sâu 5 cm; 3 tuần sau đám phải xanh hơn. Vì sao?',
                'Suppose two identical plots each get 10 kg of urea: the left leaves pellets on damp soil, the right buries them 5 cm deep; 3 weeks later the right is greener. Why?'),
              [
                [q('Hạt urê nằm dưới sâu 5 cm tránh được ánh nắng nên không hề bị tan vào nước đất', 'Pellets buried 5 cm deep avoid sunlight so they never dissolve in soil water'),
                  q('Nếu phân không tan vào nước đất thì rễ cây có hút được dưỡng chất để xanh tốt hơn không?', 'If urea never dissolved in soil water, could roots absorb nutrients to grow greener?')],
                [q('Đất ở độ sâu 5 cm chứa sẵn nhiều đạm hơn lớp mặt nên cây ở đám phải xanh hơn', 'Soil 5 cm down already holds far more nitrogen naturally than the top layer'),
                  q('Đề đã cho hai đám rẫy cùng loại đất — sự khác biệt duy nhất là hạt phân ở mặt đất hay dưới 5 cm, khí sinh ra đi đâu?', 'Both plots share the same soil—the only difference is surface vs 5 cm depth; where does ammonia go?')],
                [q('Khí ammonia sinh ra ở dưới bị đất và nước giữ lại, còn trên mặt thì dễ bay đi', 'Ammonia formed underground is held by soil and water, while surface gas escapes'),
                  q('Lấp sâu 5 cm giúp lớp đất và nước phía trên giữ lại ammonia, tránh bị gió cuốn bay như khi để trên mặt.', 'Burying 5 cm lets the overlying soil and water trap ammonia instead of losing it to the air.'), true],
                [q('Để trên mặt đất ẩm thì kiến và dế tha bớt hạt phân đi trước khi cây kịp hấp thụ', 'Left on damp soil, pellets are carried off by ants and crickets before crops feed'),
                  q('Urê biến đổi thành chất khí nhẹ hơn không khí — vậy ở đám trái nó thất thoát theo đường nào?', 'Urea forms a gas lighter than air—how does nitrogen actually escape from the left plot?')]
              ],
              q('Khi lấp hạt urê sâu 5 cm, khí ammonia sinh ra bị lớp đất và nước phía trên giữ lại để rễ cây hút; còn để trên mặt đất ẩm thì khí dễ bay đi mất.',
                'When urea is buried 5 cm deep, overlying soil and water trap the ammonia for roots to absorb; left on damp surface soil, the gas readily escapes into the air.'),
              { svg: figC1, alt: q('So sánh đám trái rải mặt đất và đám phải lấp sâu 5 cm, hỏi vì sao đám phải xanh hơn.', 'Comparison of left plot with surface urea and right plot buried 5 cm deep, asking why the right is greener.') })
          },
          {
            type: 'chain',
            title: q('Số đo thật từ các ruộng lúa', 'Measured data from real rice fields'),
            items: [
              { svg: figRealNum, alt: q('Số đo thật: ruộng lúa ĐBSCL mất 13 đến 21% đạm; ở Philippines rải mặt nước mất 27 đến 47%, trộn vào đất mất 13%.', 'Measured data: Mekong Delta rice loses 13–21% nitrogen; in the Philippines surface spreading loses 27–47% vs 13% when mixed in.'),
                text: q('Đo ở ruộng lúa đồng bằng sông Cửu Long: 13% tới 21% lượng đạm bay đi dưới dạng khí ammonia.', 'Measured in Mekong Delta rice fields: 13% to 21% of nitrogen escapes as ammonia gas.') },
              { svg: figRealNum, alt: q('Ở Philippines rải lên mặt nước mất 27 đến 47%, còn trộn vào đất trước khi cấy chỉ mất 13%.', 'In the Philippines, spreading on water loses 27–47%, while mixing into soil before planting loses 13%.'),
                text: q('Ở Philippines, rải lên mặt nước mất 27% tới 47%, còn trộn vào đất trước khi cấy chỉ mất 13%.', 'In the Philippines, spreading on water loses 27% to 47%, whereas mixing into soil loses 13%.') },
              { svg: figGas, alt: altField,
                text: q('**Tốc độ phản ứng** biến đổi urê và mức khí thoát ra thay đổi rõ theo điều kiện ngoài ruộng.', 'The **reaction rate** of urea breakdown and gas loss shifts markedly with field conditions.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Đất ẩm nhờ sương sớm là đủ đưa phân xuống rễ? Không: lớp ẩm mỏng chỉ làm hạt tan trên mặt chứ chưa đưa xuống sâu.', 'Is morning dew enough to carry urea to roots? No: light moisture only dissolves pellets on top without moving them down.') },
          {
            type: 'check',
            question: mc('c8ud-c2', 'real-world',
              q('Giả sử chú Bảy lỡ rải urê lên mặt đất ẩm xong mới biết ba ngày tới nắng gắt. Làm cách nào hợp nhất?',
                'Suppose Uncle Bay just spread urea on damp soil and learns three hot sunny days are coming. What is the best move?'),
              [
                [q('Xới nhẹ lấp hạt vào đất hoặc tưới đủ nước cho thấm xuống ngay trong buổi', 'Lightly work the urea pellets into soil or water deeply right away that day'),
                  q('Đưa hạt xuống dưới mặt đất bằng cách xới lấp hoặc tưới đủ nước ngay giúp đất giữ đạm trước khi trời nắng gắt.', 'Moving urea below the surface by working it in or watering deeply right away keeps nitrogen in the soil.'), true],
                [q('Rải thêm ngay một lớp urê nữa phủ lên trên để bù sẵn phần đạm sắp bay mất', 'Spread another layer of urea on top right away to make up for expected loss'),
                  q('Rải thêm lên mặt đất giữa lúc sắp nắng gắt thì phần phân mới rải sẽ gặp số phận gì?', 'If you spread even more urea on the surface before three hot days, what happens to that extra fertilizer?')],
                [q('Phun sương thật nhẹ cho ướt mặt đất để hạt urê tan nhanh ngay trên bề mặt', 'Mist the surface very lightly so the urea pellets dissolve quickly right on top'),
                  q('Phun sương nhẹ chỉ tạo lớp ẩm mỏng trên mặt đất — hạt tan ngay trên mặt thì khí dễ giữ hay dễ bay?', 'Light misting only wets the very top—when urea dissolves right on the surface, does gas stay or escape?')],
                [q('Cào hạt gom lại thành từng luống dày trên mặt đất để hạt nằm trên che nắng cho hạt dưới', 'Rake the pellets into thick ridges on the surface so upper ones shade the lower'),
                  q('Gom lại thì hạt vẫn nằm trên mặt đất ẩm: khí sinh ra ở đó có gì giữ lại không?', 'Raked together, the pellets still lie on damp ground: does anything there hold the gas in?')]
              ],
              q('Nên xới nhẹ lấp hạt phân vào đất hoặc tưới đủ nước cho thấm xuống sâu ngay trong buổi để hạn chế đạm bay mất trong ba ngày nắng gắt.',
                'Lightly working the pellets into soil or watering deeply right away moves urea below the surface and curbs loss during the three hot days.'),
              { svg: figC2, alt: q('Ruộng đã rải hạt urê trên mặt đất ẩm dưới nắng, hỏi chú Bảy nên làm gì ngay.', 'Field with surface urea under hot sun, asking what Uncle Bay should do right away.') })
          },
          { type: 'callout', kind: 'warning', text: q('Phân bón do người lớn rải, đeo găng và khẩu trang; trẻ không bốc bằng tay trần, không cúi ngửi mùi khai, tránh xa đồ ăn, nước uống.', 'Adults apply fertilizer wearing gloves and a mask; children never touch it bare-handed, never lean to sniff ammonia, and keep it away from food and drinks.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: urê chứa 46% N, môi trường kiềm sinh khí bay, lấp hoặc tưới đủ và đeo găng khẩu trang.', 'Summary of four points: urea ~46% N, alkaline soil releases gas, bury or water deeply, wear gloves and mask.') },
        keyPoints: [
          { svg: figBag, alt: q('Urê là phân đạm chứa khoảng 46% nitrogen theo khối lượng.', 'Urea is a nitrogen fertilizer with about 46% nitrogen by mass.'),
            text: q('Urê là phân đạm chứa khoảng 46% nitrogen theo khối lượng.', 'Urea is a nitrogen fertilizer containing about 46% nitrogen by mass.') },
          { svg: figGas, alt: q('Trong đất ẩm urê thành ammonium, gặp kiềm chuyển thành khí ammonia bay mất.', 'In damp soil urea forms ammonium; alkaline conditions release ammonia gas.'),
            text: q('Urê thành ammonium; gặp kiềm một phần thành khí ammonia bay mất.', 'Urea forms ammonium; alkaline spots turn part into escaping ammonia gas.') },
          { svg: figRealNum, alt: q('Số đo thật: ĐBSCL mất 13–21%, Philippines mặt nước 27–47%, trộn đất 13%.', 'Measured: Mekong Delta loses 13–21%; Philippines 27–47% surface vs 13% mixed.'),
            text: q('ĐBSCL mất 13–21%; Philippines rải mặt nước 27–47%, trộn đất 13%.', 'Mekong Delta loses 13–21%; Philippines 27–47% surface, 13% mixed.') },
          { svg: figHook, alt: q('Người lớn rải phân đeo găng và khẩu trang, tránh xa đồ ăn.', 'Adults spread fertilizer with gloves and mask, away from food.'),
            text: q('Người lớn rải phân đeo găng, khẩu trang; trẻ không bốc tay trần.', 'Adults wear gloves and masks; children never touch fertilizer bare-handed.') }
        ],
        links: [
          { lesson: 'c8-fertilizers', note: q('Nối Phân bón hoá học: hiểu vai trò phân đạm và cách bón hạn chế thất thoát.', 'Links to Chemical fertilizers: understand nitrogen fertilizers and cutting nutrient loss.') },
          { lesson: 'c8-reaction-rate', note: q('Nối Tốc độ phản ứng: nhiệt độ cao hơn làm urê biến đổi và thoát khí nhanh hơn.', 'Links to Reaction rate: higher temperature speeds up urea breakdown and gas loss.') }
        ]
      },

      practice: {
        questions: [
          mc('c8ud-p1', 'connect',
            q('Nối Tốc độ phản ứng: giả sử cùng loại đất ẩm, cùng lượng urê; khay để ở 15 °C sau 2 ngày mất 4% đạm, khay để ở 35 °C mất 15%. Vì sao?',
              'Link to Reaction rate: suppose two trays have identical damp soil and urea; after 2 days the 15 °C tray loses 4% nitrogen while the 35 °C tray loses 15%. Why?'),
            [
              [q('Ở 35 °C hạt urê bị nóng chảy thành chất lỏng rồi tự thấm ra ngoài thành khay', 'At 35 °C urea pellets melt into liquid and leak out through the tray walls'),
                q('Urê phải nóng tới hơn 130 °C mới chảy lỏng: vậy ở 35 °C thì điều gì đã đổi so với 15 °C?', 'Urea melts only above 130 °C: so what is different at 35 °C compared with 15 °C?')],
              [q('Nhiệt độ 35 °C cao hơn làm tốc độ phản ứng biến đổi urê và thoát khí ammonia nhanh hơn', 'Higher 35 °C heat speeds up urea breakdown and ammonia gas loss quickly'),
                q('Tăng nhiệt độ từ 15 °C lên 35 °C làm tốc độ phản ứng tăng rõ rệt nên trong cùng 2 ngày đạm bay mất nhiều hơn.', 'Raising temperature from 15 °C to 35 °C accelerates the reaction so far more nitrogen escapes in 2 days.'), true],
              [q('Ở 15 °C hạt urê hầu như không tan, phần tan ra được chỉ có đúng 4% số hạt', 'At 15 °C urea hardly dissolves, so only 4% of the pellets ever melt into water'),
                q('Urê tan dễ cả trong nước mát: tan xong rồi thì nhiệt độ còn làm đổi điều gì nữa?', 'Urea dissolves easily even in cool water: once dissolved, what else does temperature change?')],
              [q('Khay 35 °C bốc hơi nước mạnh hơn nên hơi nước kéo theo các hạt urê bay lên', 'The 35 °C tray dries out faster, so rising water vapour lifts urea pellets away'),
                q('Hạt rắn có bay theo hơi nước được không, hay đạm phải thành chất khí trước đã?', 'Can solid pellets rise with water vapour, or must the nitrogen become a gas first?')]
            ],
            q('Nhiệt độ cao hơn (35 °C so với 15 °C) làm tăng tốc độ phản ứng biến đổi urê và làm khí ammonia thoát ra nhanh hơn, nên sau cùng 2 ngày khay 35 °C mất 15% so với 4%.',
              'Higher temperature (35 °C vs 15 °C) increases the reaction rate of urea breakdown and speeds up ammonia escape, so after 2 days the 35 °C tray loses 15% vs 4%.'),
            { svg: figP1, alt: q('Hai khay đất ẩm: 15 độ mất 4% đạm, 35 độ mất 15% đạm, hỏi vì sao 35 độ mất nhiều hơn.', 'Two damp soil trays: 15 °C loses 4% nitrogen and 35 °C loses 15%, asking why 35 °C loses more.') }),
          mc('c8ud-p2', 'find-error',
            q('Bạn Khoa nói: "Đi ngang nghe mùi khai nồng là phân đang ngấm mạnh, lúa sắp xanh rồi". Bạn Khoa nhầm chỗ nào?',
              'Khoa says: "Smelling a strong sharp odour means the fertilizer is soaking in fast and the rice will turn green soon!" Where is Khoa wrong?'),
            [
              [q('Mùi khai là do bùn ẩm bị nắng hun lên, ruộng có rải phân hay không thì cũng như vậy', 'The smell comes from sun-baked mud, and it is there whether or not urea was spread'),
                q('Trong bài, mùi khai thoang thoảng trên ruộng mới rải urê là mùi của chất khí nào?', 'Which gas formed from urea on a damp field causes that sharp smell?')],
              [q('Nghe mùi khai là dấu hiệu rễ lúa đang hút đạm quá nhanh nên cây sắp bị ngộ độc', 'A sharp smell means rice roots are absorbing nitrogen too fast and risking toxicity'),
                q('Nếu đạm đã đi vào rễ lúa thì có bay lơ lửng lên không khí cho mũi người ngửi thấy không?', 'If nitrogen had already entered the roots, would it be drifting up in the air to smell?')],
              [q('Phân urê thật không bao giờ tạo ra mùi khai, chỉ phân giả mới có mùi như vậy', 'Real urea never produces a sharp smell; only fake fertilizer smells like that'),
                q('Urê thật khi biến đổi trên đất ẩm có tạo ra khí ammonia mùi khai không?', 'Does real urea on damp soil produce sharp-smelling ammonia gas under alkaline conditions?')],
              [q('Mùi khai là khí ammonia đang bay khỏi ruộng, tức là đạm đang bị mất chứ không ngấm', 'The sharp smell is ammonia gas escaping, meaning nitrogen is lost from the field'),
                q('Mùi khai chứng tỏ một phần đạm đã hoá khí ammonia rời khỏi ruộng, khiến lượng đạm lúa nhận được giảm đi.', 'The sharp smell shows nitrogen is escaping as ammonia gas, leaving less nutrient for the rice.'), true]
            ],
            q('Bạn Khoa nhầm vì mùi khai là mùi của khí ammonia đang bay lên không khí rời khỏi ruộng. Nghe càng nồng thì lượng đạm thất thoát càng lớn, chứ không phải đang ngấm mạnh vào đất.',
              'Khoa is wrong because the sharp odour is ammonia gas escaping into the air. A stronger smell means more nitrogen is being lost, not soaking into the crop.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Khoa nói mùi khai nồng là phân đang ngấm mạnh, hỏi bạn Khoa nhầm chỗ nào.', 'Frame quoting Khoa saying a sharp smell means urea is soaking in fast, asking where Khoa is wrong.') }),
          mc('c8ud-p3', 'what-if',
            q('Giả sử rải urê xong 1 giờ thì có trận mưa vừa, nước thấm xuống đất chừng 10 cm mà không chảy tràn. Lượng đạm bay đi sẽ nhiều hay ít hơn so với không mưa, vì sao?',
              'Suppose 1 h after spreading urea, moderate rain soaks 10 cm into soil without runoff. Will more or less nitrogen escape as gas than with no rain, and why?'),
            [
              [q('Ít hơn, vì nước mưa đưa urê thấm xuống sâu trong đất nên khí sinh ra được giữ lại', 'Less, because rain carries urea deeper into soil where any gas formed is trapped'),
                q('Mưa vừa không chảy tràn giúp đưa phân xuống lớp đất sâu 10 cm, nhờ đó đất và nước giữ đạm tốt hơn hẳn.', 'Moderate non-runoff rain moves urea down into the 10 cm soil layer, keeping nitrogen trapped for roots.'), true],
              [q('Nhiều hơn, vì có thêm nước mưa thì hạt urê lập tức biến hết thành khí bay lên trời', 'More, because extra rainwater immediately turns every pellet into gas rising to the sky'),
                q('Khi nước mưa thấm sâu 10 cm mang theo urê xuống dưới mặt đất thì khí có dễ thoát lên không khí không?', 'When rain soaks 10 cm deep carrying urea underground, can gas escape easily to the air?')],
              [q('Như nhau, vì hạt urê chỉ cần chạm không khí là mất đạm, mưa hay không mưa đều vậy', 'The same, because urea loses nitrogen just from touching air regardless of rain'),
                q('So sánh hạt nằm trên mặt đất với hạt được nước đưa xuống sâu trong đất xem lượng bay mất có bằng nhau không?', 'Compare urea sitting on top with urea washed down into soil—is gas loss really the same?')],
              [q('Nhiều hơn, vì mưa làm đất ẩm thêm, mà đất càng ẩm thì khí càng dễ bay lên khỏi ruộng', 'More, because rain makes the soil damper, and damper soil lets gas rise more easily'),
                q('Trận mưa này chỉ làm ẩm lớp mặt, hay kéo urê xuống tới 10 cm? Khí ở dưới đó có dễ thoát không?', 'Did this rain just dampen the surface, or carry urea down 10 cm? Does gas escape easily from there?')]
            ],
            q('Lượng đạm bay đi sẽ ít hơn nhiều. Trận mưa vừa không chảy tràn đưa urê hoà tan thấm sâu xuống lớp đất 10 cm, nơi đất và nước giữ lại ammonium thay vì để thoát lên mặt đất.',
              'Much less nitrogen escapes as gas. Moderate rain without runoff dissolves and carries urea 10 cm down into the soil, where soil and water trap ammonium instead of losing it at the surface.'),
            { svg: figP3, alt: q('Ruộng vừa rải urê gặp trận mưa vừa thấm sâu 10 cm, hỏi đạm bay nhiều hay ít hơn.', 'Field with urea receiving moderate rain soaking 10 cm deep, asking whether more or less gas escapes.') }),
          {
            id: 'c8ud-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử rải một bao 50 kg urê chứa 46% nitrogen; 20% lượng nitrogen ấy bay mất. Cây và đất còn giữ được bao nhiêu kg nitrogen?',
              'Suppose you spread one 50 kg urea bag containing 46% nitrogen, and 20% of that nitrogen escapes. How many kg of nitrogen stay in soil and crop?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi bao 50 kg urê chứa 46% nitrogen và 20% lượng nitrogen bay mất, hỏi còn lại mấy kg.', 'Box showing a 50 kg urea bag with 46% nitrogen and 20% of that nitrogen escaping, asking how many kg remain.') },
            answer: 18.4, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 4.6, feedback: q('4,6 kg mới là phần nitrogen bị bay mất; đề hỏi lượng còn giữ lại là bao nhiêu kg?', '4.6 kg is just the nitrogen lost—how many kg remain in the soil and crop?') },
              { value: 40, feedback: q('Con lấy 80% của cả 50 kg urê rồi: trong bao 50 kg chỉ có 46% là nitrogen thì ban đầu có mấy kg nitrogen?', 'You took 80% of all 50 kg of urea—since only 46% is nitrogen, how many kg of nitrogen were there first?') },
              { value: 13, feedback: q('Con lấy 46% trừ thẳng 20% rồi: mất 20% của lượng nitrogen chứ không phải 20% của cả bao 50 kg nhé?', 'You subtracted 20% directly from 46%—the 20% loss is of the nitrogen itself, not of the whole 50 kg bag, right?') }
            ],
            wrongFeedback: q('Đọc lại đề: 46% là phần của cái gì, còn 20% là phần của cái gì?', 'Read again: 46% is a share of what, and 20% is a share of what?'),
            hint: q('Tìm lượng nitrogen ban đầu (50 × 46%), rồi lấy 80% của kết quả đó (hoặc trừ đi 20%) ra mấy kg?', 'Find initial nitrogen (50 × 46%), then take 80% of it (or subtract 20%)—how many kg is that?'),
            explain: q('Lượng nitrogen trong bao: 50 × 46% = 23 kg. Lượng bay mất: 23 × 20% = 4,6 kg. Còn giữ được: 23 − 4,6 = 18,4 kg.',
              'Nitrogen in the bag: 50 × 46% = 23 kg. Escaped: 23 × 20% = 4.6 kg. Remaining: 23 − 4.6 = 18.4 kg.')
          },
          {
            id: 'c8ud-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng đường đi của phần đạm bị mất khi rải urê trên mặt đất ẩm.',
              'Put the 5 stages of nitrogen loss from surface-spread urea in order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 joined by arrows for ordering five stages.') },
            items: [
              { text: q('Hạt urê nằm trên mặt đất ẩm', 'Urea pellets sit on damp surface soil') },
              { text: q('Hạt tan vào lớp nước mỏng', 'Pellets dissolve into the thin water film') },
              { text: q('Urê biến đổi thành ammonium', 'Urea transforms into ammonium') },
              { text: q('Một phần ammonium chuyển thành khí ammonia', 'Part of the ammonium turns into ammonia gas') },
              { text: q('Gió đưa khí ấy đi khỏi ruộng', 'Wind carries the gas away from the field') }
            ],
            wrongFeedback: q('Chưa đúng. Với mỗi cặp chặng, con hỏi: chặng này có cần chặng kia xảy ra rồi không?', 'Not yet. For each pair of stages, ask: does this one need the other to have happened already?'),
            hint: q('Chọn một chặng bất kì rồi tự hỏi: muốn có nó thì trước đó phải có thứ gì?', 'Pick any stage and ask yourself: what must already exist for it to happen?'),
            explain: q('Hạt trên đất ẩm -> tan vào lớp nước mỏng -> biến đổi thành ammonium -> chuyển thành khí ammonia -> gió cuốn đi khỏi ruộng.',
              'Pellets on damp soil -> dissolve in water film -> form ammonium -> turn into ammonia gas -> wind carries it off.')
          },
          mc('c8ud-p6', 'real-world',
            q('Bảng bốn cách rải giả sử cho 1 000 m²: cô Út cần mất không quá 10% đạm và tốn không quá 4 giờ công. Chọn cách nào?',
              'Table of four supposed methods per 1 000 m²: Aunt Ut needs at most 10% nitrogen loss and at most 4 work hours. Which method?'),
            [
              [q('Cách A, vì chỉ mất 4% đạm là ít thất thoát nhất trong bốn cách', 'Method A, losing only 4% nitrogen, the lowest loss listed'),
                q('Cách A mất ít đạm nhưng tốn tới 9,0 giờ công có đạt không quá 4 giờ không?', 'Method A loses the least, yet does 9.0 work hours stay within 4 hours?')],
              [q('Cách B, vì chỉ tốn 1,0 giờ công nên làm xong nhanh nhất', 'Method B, taking only 1.0 work hour to finish fastest'),
                q('Cách B nhanh nhưng mất tới 35% đạm có đạt không quá 10% không?', 'Method B is fast, yet does 35% loss meet the 10% maximum?')],
              [q('Cách C, mất 9% đạm và tốn 3,0 giờ công, đạt cả hai mức', 'Method C, losing 9% nitrogen in 3.0 work hours, passing both'),
                q('Cách C đạt đồng thời hai mức: mất 9% (≤ 10%) và tốn 3,0 giờ công (≤ 4 giờ).', 'Method C passes both limits: 9% loss (≤ 10%) and 3.0 work hours (≤ 4 h).'), true],
              [q('Cách D, mất 18% đạm và tốn 5,0 giờ công, mức trung bình', 'Method D, losing 18% nitrogen in 5.0 work hours in between'),
                q('So 18% với 10% và 5,0 giờ với 4 giờ xem cách D có đạt mức nào không?', 'Compare 18% with 10% and 5.0 h with 4 h—does Method D pass either limit?')]
            ],
            q('Chỉ cách C đạt cả hai yêu cầu: mất 9% đạm (≤ 10%) và tốn 3,0 giờ công (≤ 4 giờ). Cách A tốn 9,0 giờ, cách B mất 35% đạm, cách D trượt cả hai.',
              'Only Method C meets both limits: 9% loss (≤ 10%) and 3.0 work hours (≤ 4 h). Method A takes 9.0 h, B loses 35%, and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn cách rải giả sử: A mất 4% và 9,0 giờ; B 35% và 1,0 giờ; C 9% và 3,0 giờ; D 18% và 5,0 giờ.', 'Table of four supposed methods: A 4% and 9.0 h; B 35% and 1.0 h; C 9% and 3.0 h; D 18% and 5.0 h.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về hai luống rẫy khác màu lá, cách bày thử độ sâu lấp phân và lời em nhỏ đòi rải gấp đôi urê.',
          'Three supposed cases on two contrasting crop beds, testing burial depth fairly, and a sibling wanting to double the urea dose.'
        ),
        questions: [
          mc('c8ud-a1', 'real-world',
            q('Giả sử hai luống cùng đất, cây, cùng lấp 5 cm cùng lượng urê: luống trái vàng và chiều có mùi khai, luống phải xanh; hôm trước luống trái rắc vôi bột. Nghi gì, kiểm sao?',
              'Suppose two identical beds both bury equal urea 5 cm deep: the left stays yellow with an afternoon sharp smell, the right turns green; the left was limed yesterday. Suspect and test?'),
            [
              [q('Nghi hạt phân ở luống trái bị vôi bọc cứng nên không tan; đào hết lên rửa sạch rồi rải lại lên mặt đất', 'Suspect lime coated the pellets so they stayed solid; dig them up, rinse them, and spread on top'),
                q('Vôi bột có tính kiềm và luống trái đang có mùi khai — mùi khai chứng tỏ phân chưa tan hay đang tạo khí?', 'Lime is alkaline and the left bed smells sharp—does that mean pellets stayed solid or gas is escaping?')],
              [q('Nghi vôi làm đất kiềm nên ammonia bay nhiều; đo pH hai luống, lần sau thử bón vôi cách vài tuần so với bón liền', 'Suspect lime made soil alkaline; check both pH levels, then test waiting weeks vs same-day'),
                q('Đo pH bằng giấy chỉ thị kiểm tra tính kiềm và thử tách thời điểm bón vôi với urê sẽ xác minh đúng nguyên nhân.', 'Measuring pH with indicator paper and comparing delayed vs immediate urea after liming verifies the cause.'), true],
              [q('Nghi phân ở luống trái theo nước ngấm sang luống phải; đào rãnh ngăn hai luống rồi chờ xem lá có xanh lại', 'Suspect water carried urea from the left bed to the right; dig a ditch between them and see if leaves green up'),
                q('Nếu phân chảy sang luống phải thì sao chiều nào đứng ở luống trái cũng nghe mùi khai bay lên?', 'If urea merely flowed sideways, why does the left bed keep giving off a sharp smell every afternoon?')],
              [q('Nghi luống trái thiếu nước nên lá vàng; tưới riêng luống trái gấp đôi trong một tuần rồi so lại màu lá', 'Suspect the left bed lacks water and so turned yellow; give it double water for a week, then compare leaves'),
                q('Thiếu nước có giải thích được mùi khai mỗi chiều không? Hôm trước luống trái vừa có thêm thứ gì?', 'Would a lack of water explain the evening smell? What was added to the left bed the day before?')]
            ],
            q('Vôi bột làm tăng pH (tính kiềm) nên nhiều ammonium chuyển thành khí ammonia bay mất. Kiểm bằng cách đo pH hai luống với giấy chỉ thị; lần sau làm hai khoảnh nhỏ, một khoảnh bón vôi chờ vài tuần mới bón urê, một khoảnh bón liền nhau để so màu lá.',
              'Lime raises soil pH (alkalinity), turning more ammonium into escaping ammonia gas. Check both beds with pH paper; next time compare one small plot waiting several weeks after liming with one fertilized right away.'),
            { svg: figA1, alt: q('Hai luống rẫy: trái vừa rắc vôi lá vàng, phải xanh, hỏi nghi gì và kiểm sao.', 'Two crop beds: left limed with yellow leaves, right green, asking what to suspect and test.') }),
          mc('c8ud-a2', 'real-world',
            q('Giả sử một nhóm muốn biết lấp phân sâu hơn có giữ đạm tốt hơn không. Bày thử sao cho công bằng?',
              'Suppose a group wants to test whether burying urea deeper retains nitrogen better. How should they set up a fair test?'),
            [
              [q('Chậu lấp sâu thì bón nhiều urê hơn và tưới nước đều hơn chậu lấp nông cho cây mau lớn', 'Give the deeper pot more urea and extra water than the shallow pot so plants grow fast'),
                q('Đổi cả lượng phân và lượng nước thì sao biết cây tốt hơn là nhờ lấp sâu hay nhờ bón nhiều?', 'Changing urea dose and water hides whether deeper burial or extra inputs made plants greener.')],
              [q('Mỗi độ sâu chỉ trồng đúng 1 chậu, đặt một chậu ngoài nắng gắt và một chậu trong bóng râm', 'Use just 1 pot per depth, placing one in full sun and the other in shade'),
                q('Một chậu nắng, một chậu râm đã khác điều kiện ánh sáng và nhiệt độ rồi — cần giữ giống nhau những gì?', 'Putting one in sun and one in shade changes light and heat—what conditions must stay identical?')],
              [q('Chậu lấp nông dùng đất cát còn chậu lấp sâu dùng đất phù sa giàu mùn để dễ đào hố hơn', 'Use sandy soil for shallow burial and rich loam for deep burial so digging is easier'),
                q('Khác loại đất đã làm khác độ giữ nước và dưỡng chất sẵn có — yếu tố duy nhất cần đổi là gì?', 'Different soil types already differ in moisture and nutrients—what single factor should change?')],
              [q('Các chậu cùng đất, cây, lượng urê, nước, nắng; chỉ đổi độ sâu lấp, lặp vài chậu và so sau cùng tuần', 'Same soil, crop, urea, water, and sun; vary only burial depth across several pots'),
                q('Giữ cố định đất, cây, lượng phân, nước, ánh nắng và lặp vài chậu mỗi mức mới tách riêng được ảnh hưởng của độ sâu.', 'Holding soil, plants, urea, water, and sun fixed with several pots per depth isolates burial depth fairly.'), true]
            ],
            q('Để thử công bằng, dùng các chậu cùng đất, cùng cây, cùng lượng urê, cùng nước và cùng chỗ nắng; chỉ thay đổi độ sâu lấp, lặp vài chậu mỗi mức rồi so chiều cao và màu lá sau cùng số tuần.',
              'For a fair test, keep soil, plants, urea amount, water, and sunlight identical; vary only burial depth with several pots per level, then compare height and leaf colour after equal weeks.'),
            { svg: figA2, alt: q('Hai khung trung tính lấp nông và lấp sâu, hỏi cách bày thử công bằng để so giữ đạm.', 'Two neutral frames for shallow and deep burial, asking how to set up a fair test.') }),
          {
            id: 'c8ud-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Phân bay mất một phần thì mình rải gấp đôi lên cho chắc!". Con trả lời em thế nào?',
              'A younger sibling says: "If some urea escapes, let’s just spread double to be sure!" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ đòi rải gấp đôi phân urê cho chắc, hỏi con trả lời sao.', 'Neutral frame quoting a sibling wanting to spread double urea to be sure, asking how you reply.') },
            points: [
              q('Tốn tiền phân mà lượng khí ammonia bay mất cũng tăng theo, rất lãng phí.', 'Wastes money because more ammonia gas still escapes into the air.'),
              q('Bón thừa đạm làm cây mềm dễ ngã, đồng thời phân thừa gây ô nhiễm nước ao, mương.', 'Excess nitrogen makes stems weak and prone to lodging, and pollutes nearby water.'),
              q('Nên giữ đúng liều và đổi cách bón: lấp đất hoặc tưới đủ nước ngay lúc trời mát.', 'Keep the right dose and change method: bury pellets or water deeply in cool hours.')
            ],
            model: q(
              'Khoan rải gấp đôi em ơi! Rải gấp đôi vừa tốn tiền vừa làm khí ammonia bay mất càng nhiều. Thừa đạm còn khiến lúa mềm thân dễ ngã và phân dư trôi xuống mương gây ô nhiễm nước. Mình giữ đúng liều rồi nhờ người lớn lấp đất hoặc tưới đủ nước ngay lúc mát sẽ tiết kiệm hơn.',
              'Don’t double it! Spreading twice as much wastes money and still loses extra ammonia gas. Too much nitrogen also makes stems weak and pollutes nearby ditches. Keeping the right dose and having adults bury it or water deeply in cooler hours saves both money and the crop.'
            ),
            explain: q('Câu trả lời tốt chỉ ra rải gấp đôi vừa lãng phí tiền phân, dễ làm cây thừa đạm mềm yếu và gây ô nhiễm nước; giải pháp đúng là giữ đúng liều và bón đúng cách (lấp đất hoặc tưới đủ nước).',
              'A strong reply notes that doubling wastes money, risks weak overgrown stems and water pollution, and recommends keeping the proper dose while burying or watering it in.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà (KHÔNG chạm vào phân): xem bao phân ở nhà hay ở tiệm, chép 3 con số trên bao, tính 1 bao có mấy kg nitrogen; hỏi một người làm vườn: rải xong thì tưới hay lấp, rải lúc nào trong ngày, vì sao; viết 2 câu so lời người ấy với điều con vừa học.',
          'At-home task (DO NOT touch fertilizer): read a fertilizer bag at home or a shop, copy the 3 numbers, and calculate how many kg of nitrogen are in 1 bag; ask a gardener whether they water or bury after spreading, what time of day, and why; write 2 sentences comparing their answer with what you learned.'
        )
      },

      review: {
        cards: [
          { id: 'c8ud-r1', front: q('Urê thuộc loại phân bón nào và chứa khoảng bao nhiêu phần trăm nitrogen?', 'What kind of fertilizer is urea and roughly what percent nitrogen does it hold?'),
            back: q('Urê là phân đạm (phân bón hoá học), chứa khoảng 46% nitrogen theo khối lượng.', 'Urea is a nitrogen chemical fertilizer containing about 46% nitrogen by mass.') },
          { id: 'c8ud-r2', front: q('Vì sao rải urê trên mặt đất ẩm rồi để đó lại mất đạm và có mùi khai?', 'Why does leaving urea on damp surface soil lose nitrogen with a sharp smell?'),
            back: q('Urê biến đổi thành ammonium; khi chỗ đó có tính kiềm, một phần chuyển thành khí ammonia mùi khai, nhẹ hơn không khí và bay mất.', 'Urea forms ammonium; in alkaline spots, part turns into sharp-smelling ammonia gas that is lighter than air and escapes.') },
          { id: 'c8ud-r3', front: q('Số đo thật ở đồng bằng sông Cửu Long và Philippines cho thấy mức mất đạm ra sao?', 'What do measured figures from the Mekong Delta and Philippines show about nitrogen loss?'),
            back: q('Ruộng lúa ĐBSCL mất 13% tới 21% đạm thành ammonia; ở Philippines rải mặt nước mất 27% tới 47%, còn trộn vào đất chỉ mất 13%.', 'Mekong Delta rice loses 13% to 21% as ammonia; in the Philippines surface spreading loses 27% to 47% vs 13% when mixed into soil.') },
          { id: 'c8ud-r4', front: q('Hai cách đơn giản nào giúp giảm mạnh lượng đạm bay mất khi bón urê?', 'What two simple practices sharply cut nitrogen gas loss when applying urea?'),
            back: q('Lấp hạt phân xuống dưới đất hoặc tưới đủ nước cho thấm sâu ngay sau khi rải; tránh rải chung lúc vừa bón vôi bột.', 'Bury pellets into soil or water deeply right after spreading; avoid applying right alongside powdered lime.') },
          { id: 'c8ud-r5', front: q('Cần nhớ nguyên tắc an toàn nào khi nhà có phân bón hoá học?', 'What safety rules apply around chemical fertilizers?'),
            back: q('Phân bón do người lớn rải, đeo găng và khẩu trang; trẻ không bốc tay trần, không cúi ngửi mùi khai, để xa đồ ăn và nước uống.', 'Adults apply fertilizer with gloves and a mask; children never touch it bare-handed, never sniff ammonia, and keep it away from food and drinks.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
