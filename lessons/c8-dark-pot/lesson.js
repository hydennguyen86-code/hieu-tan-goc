/* Lesson: c8-dark-pot — Nồi nhôm luộc trứng thì sậm đen, sao nấu canh chua lại sáng? /
 * Aluminium pots: dark after boiling, shiny after sour soup. Why?
 * Mở rộng KHTN 8 — Hoá học: Oxide (phản ứng của aluminium oxide Al2O3 với acid, pH, tính theo PTHH).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ dùng phần đã kiểm chứng;
 * các liên kết ngoài không thuộc YouTube được bỏ tiền tố https:// do bộ lọc URL của công cụ):
 * - Harimoto và Yamasaki, Đại học Osaka, 1958 (doi.org/10.24729/00009125) [trích]:
 *   nhôm đun trong nước giếng sôi pH 6,8 thì sậm, bắt đầu chừng 10 phút, xám đậm trong chừng 50 phút;
 *   đun trong nước cất thì không sậm; do chất có trong nước bám vô mặt nhôm.
 * - Yamasaki và Harimoto, 1965 (doi.org/10.4139/sfj1950.16.250) [trích]:
 *   đun sôi thì lớp phủ trên nhôm dày dần; nước acid có pH 2,5 tới 3,5 thì ăn vô mặt kim loại.
 * - Đại học bang Oregon và hai đại học khác, Care of Metals and Kitchenware (ir.library.oregonstate.edu/downloads/0r967411t) [trích]:
 *   nước hoặc đồ ăn có tính base để lại lớp sậm trên nồi nhôm; nấu cà chua, táo chua, hoặc đun 1 muỗng canh giấm với 1 quart nước (chừng 1 lít) thì sáng lại;
 *   vài loại bột rửa chén làm nhôm đổi màu.
 * - Xứ Dừa Tube, https://www.youtube.com/watch?v=kwO02RuzbhM [đọc trọn lời thoại, tiếng Việt]:
 *   luộc trứng có vắt chanh thì viền nồi không bị đen vì chanh có acid.
 * - wikiHow, https://www.youtube.com/watch?v=Zi3BZQDo29I [đọc trọn lời thoại, tiếng Anh]:
 *   acid trong giấm, trong chanh giúp làm tan lớp oxide trên nhôm.
 * - AN TOÀN: NHS (nhs.uk/conditions/burns-and-scalds/) [trích]: làm mát vết bỏng bằng nước mát chảy 20 phút; bỏng lớn phải đi cấp cứu.
 *   Số gọi 115 hoặc 113 (QĐ 1166/QĐ-TTg, đang chuyển tiếp).
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu câu hỏi (c1, c2, p4, p6, a1, a2) và nồi mẫu trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-dark-pot/lab'].model.draw;
  var path = D.path, rect = D.rect, circle = D.circle, pot = D.pot;

  var INK = '#0f172a', BLUE = '#2563eb', POT_FILL = '#e2e8f0', POT_STROKE = '#475569',
    DARK_BAND = '#475569', WATER = '#bae6fd', SOUP = '#fed7aa', STEAM = '#94a3b8',
    GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|g|L|°C|%|phút|bữa|nồi|miếng|tuần|lần|câu|mol|g\/mol)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|g|L|°C|%|min|minutes?|days?|pots?|pieces?|weeks?|times?|cases?|mol|g\/mol)(?![a-z²³])/g, '$1\u00a0$2');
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
    rect(14, 18, 108, 146, '#f8fafc', SLATE, 2, 10) +
    pot(68, 72, 74, 62, { dark: true }) +
    rect(132, 18, 108, 146, '#f8fafc', SLATE, 2, 10) +
    pot(186, 72, 74, 62, { liquid: 'soup', steam: true }) +
    rect(252, 32, 132, 120, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(318, 104, '?', RED, 40) +
    lab(200, 206, 'sao nấu canh chua lại sáng?', 'why bright after sour soup?', BLUE),
    244
  );

  var figWhy = card(
    rect(14, 14, 174, 142, '#f8fafc', SLATE, 2, 10) +
    pot(101, 66, 98, 68, { dark: true }) +
    go(192, 85, 208, 85, BLUE, 3.5) +
    rect(212, 14, 174, 142, '#f0fdf4', GREEN, 2, 10) +
    pot(299, 66, 98, 68, { liquid: 'soup', steam: true }) +
    lab(200, 190, 'acid hoà tan lớp oxide sậm', 'acid dissolves the dark oxide', BLUE),
    226
  );

  var figRealNum = card(
    lab(200, 26, 'Hai số thật về nồi nhôm', 'Two real aluminium pot facts', INK) +
    rect(4, 62, 392, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 86, 'Sậm ~10 phút, đậm ~50 phút', 'Dark ~10 min, deep ~50 min', BLUE) +
    rect(4, 132, 392, 58, '#fff7ed', AMBER, 2, 10) +
    lab(200, 154, '1 muỗng giấm + ~1 L nước', '1 tbsp vinegar + ~1 L water', AMBER),
    208
  );

  var figSummary = card(
    pot(100, 32, 92, 66, { dark: true }) +
    pot(300, 32, 92, 66, { liquid: 'soup' }) +
    path('M200,126 V266', '#cbd5e1', 2) +
    lab(100, 158, 'lớp Al₂O₃ sậm', 'dark Al₂O₃', BLUE) +
    lab(300, 158, 'acid làm sáng', 'acid cleans', AMBER) +
    lab(100, 224, 'muối + nước', 'salt + water', GREEN) +
    lab(300, 224, 'gọi 115, 113', 'call 115, 113', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    pot(67, 74, 68, 58, { dark: true, steam: true }) +
    rect(128, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    pot(179, 74, 68, 58, { liquid: 'water', steam: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'sao nồi nước cất vẫn sáng?', 'why stays bright here?', BLUE),
    246
  );

  var figC2 = card(
    rect(16, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    rect(34, 64, 66, 68, WATER, LINE, 1.8, 6) + rect(52, 86, 30, 32, DARK_BAND, INK, 1.2, 3) +
    rect(128, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    rect(146, 64, 66, 68, WATER, LINE, 1.8, 6) + rect(164, 86, 30, 32, DARK_BAND, INK, 1.2, 3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'kiểm chứng cách nào chắc?', 'which test is clearest?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    pot(123, 68, 112, 72, { liquid: 'soup', steam: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'chuyện nào cùng kiểu này?', 'which case matches this?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    pot(123, 68, 112, 72, { dark: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Sơn nhầm ở đâu?', 'where is Son wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    pot(104, 72, 98, 66, { liquid: 'soup' }) +
    circle(194, 58, 14, '#fef08a', AMBER, 1.8) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'để canh qua đêm thì sao?', 'leave soup overnight?', AMBER),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#eff6ff', BLUE, 2, 10, ' class="p4-tile"') +
    lab(101, 38, '10,2 g Al₂O₃', '10.2 g Al₂O₃', BLUE) +
    rect(206, 14, 186, 64, '#fff7ed', AMBER, 2, 10, ' class="p4-tile"') +
    same(299, 54, 'Al₂O₃ → 3H₂O', AMBER, 22) +
    rect(8, 88, 186, 64, '#f0fdf4', GREEN, 2, 10, ' class="p4-tile"') +
    same(101, 128, 'Al27·O16·H1', GREEN, 22) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 130, '?', RED, 30) +
    lab(200, 198, 'sinh ra mấy gam nước?', 'how many grams of water?', RED),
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
      ['A', '2', '98'],
      ['B', '7', '15'],
      ['C', '4', '92'],
      ['D', '6', '48']
    ];
    var s = lab(50, 28, 'Cách', 'Method', INK) +
      lab(170, 28, 'pH ngâm', 'Soak pH', BLUE) +
      lab(314, 28, 'Sáng (%)', 'Bright (%)', GREEN) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 68 * i;
      s += rect(4, y0, 392, 64, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-method="' + r[0] + '" data-ph="' + r[1] + '" data-bright="' + r[2] + '"') +
        same(50, y0 + 40, r[0], INK) +
        same(170, y0 + 40, r[1], INK) +
        same(314, y0 + 40, r[2], INK);
    });
    return card(s + lab(200, 364, 'xưởng chọn cách nào?', 'which method fits best?', BLUE), 404);
  })();

  var figA1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    pot(100, 74, 88, 62, { dark: true }) +
    rect(166, 76, 44, 58, '#e2e8f0', LINE, 1.8, 6) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    rect(34, 64, 66, 68, '#fef9c3', LINE, 1.8, 6) + rect(52, 86, 30, 32, DARK_BAND, INK, 1.2, 3) +
    rect(128, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    rect(146, 64, 66, 68, '#f1f5f9', LINE, 1.8, 6) + rect(164, 86, 30, 32, DARK_BAND, INK, 1.2, 3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so chanh với giấm sao?', 'compare lime vs vinegar?', BLUE),
    246
  );

  var figA3 = card(
    /* Không vẽ trẻ em đứng sát bếp; màu trung tính */
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    pot(123, 76, 98, 62, { bodyFill: '#e2e8f0', steam: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    246
  );

  var altWhy = q('Khung trái: nồi nhôm có dải xám đậm trong lòng; mũi tên sang khung phải: nồi canh chua màu cam nhạt đang bốc hơi làm lòng nồi sáng lại.',
    'Left frame: aluminium pot with a dark grey lining; arrow to right frame: light-orange sour soup steaming as the lining turns bright.');
  var altReal = q('Hai khung số thật: nhôm đun nước giếng sôi bắt đầu sậm ở 10 phút, xám đậm ở 50 phút; làm sáng bằng 1 muỗng canh giấm trong 1 lít nước.',
    'Two real facts: aluminium in boiling well water darkens around 10 min and turns deep grey around 50 min; 1 tbsp vinegar in 1 L water brightens it.');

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
    id: 'c8-dark-pot',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng về Oxide: vì sao nồi nhôm luộc trứng thì sậm đen, mà nấu canh chua lại sáng?',
      'Oxides extension: why does an aluminium pot darken after boiling eggs yet shine after sour soup?'),
    terms: [
      q('oxide', 'oxide'),
      q('acid', 'acid'),
      q('base', 'base'),
      q('muối', 'salt'),
      q('phản ứng hoá học', 'chemical reaction'),
      q('chất khoáng', 'minerals'),
      q('mol', 'mole'),
      q('khối lượng mol', 'molar mass'),
      q('pH', 'pH'),
      q('kim loại', 'metal')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Xứ Dừa Tube', verified: '2027-01-01',
        title: q('Mẹo luộc trứng không bị đen nồi', 'Boiling eggs without darkening the pot (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=kwO02RuzbhM' },
      { kind: 'video', lang: 'en', source: 'wikiHow', verified: '2027-01-01',
        title: q('Làm sáng đồ nhôm bị sậm màu (tiếng Anh)', 'How to clean oxidized aluminum'),
        url: 'https://www.youtube.com/watch?v=Zi3BZQDo29I' }
    ],
    steps: {
      hook: {
        scenario: q('Bà ngoại luộc trứng bằng cái nồi nhôm. Đổ nước ra, lòng nồi sậm lại một quầng xám đen ngay chỗ ngập nước, chà xà bông hoài không ra. Hôm sau bà nấu nồi canh chua. Múc canh ra hết, lòng nồi sáng trưng như mới, bà đâu có chà gì thêm.',
          'Grandma boils eggs in an aluminium pot. Pouring the water out leaves a dark grey band inside where the water stood, and soap will not scrub it off. Next day she cooks sour soup; once ladled out, the inside shines like new without extra scrubbing.'),
        prompt: q('Vì sao sau khi nấu nồi canh chua, quầng xám đen trong lòng nồi nhôm lại tự biến mất?',
          'Why does the dark grey band inside the aluminium pot vanish after cooking sour soup?'),
        figure: { svg: figHook, alt: q('Khung trái: nồi nhôm có dải xám đậm trong lòng; khung giữa: nồi nấu canh chua cam nhạt đang bốc hơi; khung phải: dấu hỏi.', 'Left: aluminium pot with a dark inside band; middle: pot of steaming sour soup; right: question mark.') },
        options: [
          { text: q('Vì nồi canh chua sôi ở nhiệt độ cao hơn nhiều so với nước luộc trứng nên làm bong lớp sậm', 'Because sour soup boils at a much higher temperature than egg water and lifts the dark layer') },
          { text: q('Vì acid trong canh chua tác dụng với lớp oxide sậm tạo muối tan vô nước, lộ mặt nhôm sáng', 'Because acid in sour soup dissolves the dark oxide into soluble salt, exposing bright metal') },
          { text: q('Vì dầu mỡ trong nồi canh chua phủ kín lên quầng xám đen nên mắt nhìn tưởng nồi đã sáng', 'Because cooking oil in the sour soup coats the dark band and makes it look shiny') }
        ],
        answer: 1,
        reveal: q('Đun nước lâu làm lớp aluminium oxide Al₂O₃ trên mặt nhôm dày lên và bám thêm chất khoáng nên sậm. Canh chua có acid tác dụng với lớp oxide tạo muối tan và nước, lộ ra mặt nhôm sáng.',
          'Long boiling thickens the Al₂O₃ layer and adds minerals, darkening the pot. Acid in sour soup reacts with that oxide to form soluble salt and water, revealing bright aluminium.')
      },
      explore: {
        intro: q('Nồi mẫu giả sử ở trò 1 đun nước máy 30 phút, lòng nồi sậm mức 5 trên 10. Đoán trước rồi mới xem kết quả. Mỗi câu chỉ tính lần đầu.',
          'The assumed pot in game 1 boils tap water for 30 min, darkening to level 5 of 10. Guess first, then see the result. Only your first guess counts.'),
        widget: 'c8-dark-pot/lab',
        tasks: [
          { id: 'c8nn-t1', auto: true, text: q('Mở Lòng nồi sậm hay sáng hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Darker or brighter inside? Get 4 cases right on the first guess.') },
          { id: 'c8nn-t2', auto: true, text: q('Mở Chất nào đây? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which substance is this? Get 4 cases right on the first guess.') },
          { id: 'c8nn-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm lòng nồi ít sậm hơn, sậm hơn hay vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes leave the pot lighter, darker, or the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao lòng nồi sậm rồi lại sáng', 'Why the pot darkens then shines again'),
            items: [
              { svg: figWhy, alt: altWhy,
                text: q('Mặt **kim loại** nhôm luôn có lớp **oxide** Al₂O₃ rất mỏng, trong suốt.', 'An aluminium **metal** surface always has a very thin clear Al₂O₃ **oxide** layer.') },
              { svg: figWhy, alt: altWhy,
                text: q('Đun nước lâu, lớp phủ dày lên và bám thêm **chất khoáng** trong nước nên sậm.', 'Long boiling thickens that layer and traps water **minerals**, making it dark.') },
              { svg: figWhy, alt: altWhy,
                text: q('Canh chua có **acid** gây **phản ứng hoá học** với oxide tạo **muối** tan và nước.', 'Sour soup holds **acid** that drives a **chemical reaction** with oxide into soluble **salt** and water.') },
              { svg: figWhy, alt: altWhy,
                text: q('Ví dụ với hydrochloric acid: Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O.', 'Example with hydrochloric acid: Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Quầng sậm là khói bếp bám vô? Không: khói ở ngoài đáy nồi, còn quầng này nằm trong lòng nồi chỗ ngập nước.', 'Is the dark band kitchen soot? No: soot sits outside the base, while this band is inside under the waterline.') },
          {
            type: 'check',
            question: mc('c8nn-c1', 'explain',
              q('Giả sử thợ đun hai nồi nhôm mới y hệt, cùng lửa 50 phút: nồi nước giếng sậm đen, nồi nước cất gần như vẫn sáng. Vì sao?',
                'Suppose a worker boils two identical new aluminium pots for 50 min: the well-water pot darkens, the distilled-water pot stays bright. Why?'),
              [
                [q('Vì nước cất sôi ở nhiệt độ thấp hơn nước giếng rất nhiều nên không đủ nóng làm sậm nhôm', 'Because distilled water boils at a far lower temperature than well water so it cannot darken aluminium'),
                  q('Ở cùng áp suất khí quyển, nước cất và nước giếng có sôi gần cùng khoảng 100 °C không?', 'At the same air pressure, do distilled water and well water both boil near 100 °C?')],
                [q('Vì nước cất gần như không có chất khoáng để bám vô lớp phủ đang dày lên trên mặt nhôm', 'Because distilled water has almost no minerals to deposit onto the thickening layer on aluminium'),
                  q('Nước cất không chứa chất khoáng hoà tan như nước giếng nên lớp phủ trên nhôm không bị sậm màu.', 'Distilled water lacks the dissolved minerals of well water, so the pot lining does not turn dark.'), true],
                [q('Vì nước cất đã mất hết không khí nên trong nồi đó mặt nhôm không có lớp oxide nào cả', 'Because distilled water has lost all its air, so the aluminium in that pot has no oxide layer at all'),
                  q('Lớp oxide có sẵn trên mặt nhôm từ lúc nào: trước hay sau khi đổ nước vô?', 'When does aluminium get its oxide layer: before or after the water is poured in?')],
                [q('Vì nước giếng có sẵn màu xám đen, đun càng lâu thì màu đó càng thấm vô mặt nhôm', 'Because well water is already dark grey, and that colour soaks into the aluminium as the water boils'),
                  q('Múc một ca nước giếng lên nhìn thì nước trong hay xám đen?', 'Scoop up a mug of well water: does it look clear or dark grey?')]
              ],
              q('Nước giếng chứa nhiều chất khoáng bám vào lớp phủ trên mặt nhôm khi đun sôi; nước cất gần như không có chất khoáng nên lòng nồi vẫn sáng.',
                'Well water carries minerals that deposit into the thickening surface layer when boiled; distilled water has almost none, so the pot stays bright.'),
              { svg: figC1, alt: q('Khung trái: nồi đun nước giếng có dải xám đậm; khung giữa: nồi đun nước cất sáng; khung phải: dấu hỏi.', 'Left: pot boiled with well water darkened; middle: pot with distilled water bright; right: question mark.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật về nồi nhôm', 'Two real numbers about aluminium pots'),
            items: [
              { svg: figRealNum, alt: altReal,
                text: q('Thí nghiệm ở Nhật: nhôm trong nước giếng sôi bắt đầu sậm sau ~10 phút, đậm sau ~50 phút.', 'Japanese tests: aluminium in boiling well water starts darkening at ~10 min, deep grey at ~50 min.') },
              { svg: figRealNum, alt: altReal,
                text: q('Sách hướng dẫn ở Mỹ: đun 1 muỗng canh giấm với ~1 L nước giúp làm sáng lòng nồi.', 'US kitchen guides: boiling 1 tbsp vinegar in ~1 L water brightens the pot lining.') },
              { svg: figWhy, alt: altWhy,
                text: q('Lớp sậm là lớp mới phủ trên mặt nồi, không phải đất cát dính vô.', 'The dark layer is a new surface coating, not loose dirt stuck on the pot.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nồi sáng nhờ canh nóng hơn nước luộc trứng? Không: cả hai đều sôi cỡ 100 °C, khác nhau ở chỗ canh có acid.', 'Does the pot shine because soup is hotter than egg water? No: both boil near 100 °C; soup has acid.') },
          {
            type: 'check',
            question: mc('c8nn-c2', 'real-world',
              q('Giả sử nhóm học sinh cùng thầy cô muốn kiểm xem có đúng acid làm nồi sáng chứ không phải do nước sôi. Cách nào chắc nhất?',
                'Suppose students and a teacher want to check that acid, not boiling water alone, brightens the pot. Which test is clearest?'),
              [
                [q('10 miếng nhôm cắt từ cùng nồi sậm: thầy cô đun cùng lượng nước 10 phút, 5 miếng có giấm, 5 miếng nước thường', '10 pieces cut from one dark pot: teacher boils equal water 10 min, 5 with vinegar, 5 plain water'),
                  q('Cùng nồi, cùng lượng nước và thời gian, chỉ khác có giấm hay không giúp tách riêng tác dụng của acid.', 'Same pot pieces, water volume, and time, differing only in vinegar, cleanly isolates the role of acid.'), true],
                [q('Thầy cô cắt 10 miếng nhôm từ cùng cái nồi sậm rồi đun cả 10 miếng trong nước có pha giấm suốt 10 phút', 'The teacher cuts 10 pieces from one dark pot and boils all 10 in vinegar water for 10 min'),
                  q('Không có nhóm đun trong nước thường để đối chứng thì sao chắc không phải do nước sôi làm sáng?', 'Without a plain-water control group, how can you rule out boiling water alone?')],
                [q('Thầy cô đun 5 miếng nhôm sậm trong nước có giấm rồi đun 5 miếng sắt sậm trong nước thường để so màu', 'The teacher boils 5 dark aluminium pieces in vinegar water and 5 dark iron pieces in plain water'),
                  q('Đổi cả kim loại (nhôm sang sắt) lẫn nước đun thì còn so công bằng được không?', 'Changing both the metal and the liquid mixes two variables—is that a fair comparison?')],
                [q('Cả nhóm ghé tiệm đồ gia dụng hỏi người bán nồi xem nước sôi hay nước có giấm làm nồi sáng lại', 'The group visits a cookware shop to ask the seller whether boiling water or vinegar brightens pots'),
                  q('Hỏi ý kiến người bán có thay được phép thử đối chứng đo nhìn trực tiếp không?', 'Can a shopkeeper’s opinion replace a controlled experiment?')]
              ],
              q('Cắt 10 miếng nhôm từ cùng nồi sậm, thầy cô đun cùng lượng nước trong 10 phút: 5 miếng trong nước có giấm và 5 miếng trong nước thường rồi so màu.',
                'Cut 10 pieces from one dark pot; the teacher boils equal water for 10 min—5 with vinegar and 5 in plain water—then compares their colour.'),
              { svg: figC2, alt: q('Hai cốc nước, mỗi cốc có một miếng nhôm sậm, cạnh đó là dấu hỏi.', 'Two beakers of water, each with a dark aluminium piece, beside a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không ngó, không thò tay vô nồi đang sôi. Bị bỏng: xả nước mát 20 phút, gọi người lớn; bỏng lớn: gọi 115 hoặc 113.',
            'Never peer or reach into a boiling pot. Burn: run cool water 20 min, call an adult; major burn: call 115 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: lớp Al2O3 sậm gặp acid tạo muối và nước giúp nồi sáng lại; bị bỏng gọi 115 hoặc 113.', 'Summary: dark Al2O3 meets acid to make salt and water so pot shines; major burns call 115 or 113.') },
        keyPoints: [
          { svg: figWhy, alt: altWhy, text: q('Đun nước lâu làm lớp oxide nhôm dày lên và sậm màu.', 'Long boiling thickens the aluminium oxide layer and darkens it.') },
          { svg: figWhy, alt: altWhy, text: q('Acid tác dụng với Al₂O₃ tạo muối tan và nước.', 'Acid reacts with Al₂O₃ to form soluble salt and water.') },
          { svg: figWhy, alt: altWhy, text: q('Lớp sậm tan đi nên lòng nồi nhôm lộ ra sáng lại.', 'As the dark layer dissolves, bright aluminium shows through.') },
          { svg: figRealNum, alt: altReal, text: q('Nước giếng sôi làm sậm sau ~10 phút, đậm sau ~50 phút.', 'Boiling well water darkens it around 10 min, deep grey around 50 min.') },
          { svg: figA3, alt: q('An toàn bếp: không ngó vô nồi sôi, bỏng lớn gọi 115 hoặc 113.', 'Kitchen safety: stay back from boiling pots, major burns call 115 or 113.'), text: q('Bỏng: xả nước mát 20 phút; bỏng lớn gọi 115 hoặc 113.', 'Burn: cool water 20 min; major burn: call 115 or 113.') }
        ],
        links: [
          { lesson: 'c8-oxides', note: q('Nối bài Oxide: oxide tác dụng với acid tạo muối và nước.', 'Links to Oxides: oxides react with acids to form salt and water.') },
          { lesson: 'c8-acids-bases', note: q('Nối bài Acid và base: nhận biết acid, base và đọc thang pH.', 'Links to Acids & Bases: spotting acids, bases, and reading the pH scale.') }
        ]
      },
      practice: {
        questions: [
          mc('c8nn-p1', 'connect',
            q('Nối bài Oxide: oxide gặp acid tạo muối tan và nước, nên lòng nồi nhôm sáng lại. Chuyện nào cũng cùng kiểu phản ứng đó?',
              'Link to Oxides: oxide meets acid to make soluble salt and water, brightening the pot. Which case is the same type of reaction?'),
            [
              [q('Thợ nhúng thanh sắt bị sét vô bể acid loãng ở xưởng, lớp sét tan hết lộ phần sắt sáng', 'A worker dips a rusted iron bar into dilute acid in a shop; the rust dissolves to bright iron'),
                q('Sét sắt chứa oxide sắt; nhúng vào bể acid loãng tạo muối tan và nước nên sạch sét, cùng kiểu với Al₂O₃.', 'Iron rust contains iron oxide; dilute acid turns it into soluble salt and water, matching Al₂O₃.'), true],
              [q('Chú phụ bếp dùng nắm cát ướt chà thật mạnh lên đáy nồi cho bong lớp khói bám lâu ngày', 'A kitchen helper scrubs the pot base hard with wet sand to scrape off old soot'),
                q('Chà cát làm bong vết cháy là tác động cơ học cọ xát hay phản ứng hoá học của oxide với acid?', 'Scrubbing soot off with sand is physical scraping—is it an oxide reacting with an acid?')],
              [q('Bé cho hai muỗng đường trắng vô li nước ấm rồi lấy muỗng khuấy đều cho đường tan hết', 'Someone stirs two spoons of white sugar into warm water until all the sugar dissolves'),
                q('Đường tan trong nước có tạo ra muối và nước từ phản ứng của oxide với acid không?', 'When sugar dissolves in water, does an oxide react with an acid to form salt and water?')],
              [q('Cô lao công lấy khăn ẩm lau sạch lớp bụi trắng bám trên tấm kiếng cửa sổ phòng học', 'A cleaner wipes white dust off a classroom windowpane with a damp cloth'),
                q('Lau bụi bằng khăn ướt chỉ quét bụi đi, có phản ứng hoá học nào giữa oxide và acid không?', 'Wiping dust with a damp cloth just removes dust—is any oxide reacting with an acid?')]
            ],
            q('Lớp sét trên thanh sắt là oxide sắt; khi thợ nhúng vào bể acid loãng, oxide tác dụng với acid tạo muối tan và nước, cùng kiểu với lớp Al₂O₃ trên nồi nhôm.',
              'Iron rust is an iron oxide; dipping it in dilute acid reacts oxide with acid into soluble salt and water, just like Al₂O₃ on the aluminium pot.'),
            { svg: figP1, alt: q('Nồi nhôm sáng lại sau khi nấu canh chua cạnh khung dấu hỏi.', 'Aluminium pot brightened after sour soup beside a question mark.') }),
          mc('c8nn-p2', 'find-error',
            q('Bạn Sơn nói: “Nồi nhôm sậm là nồi bị sét y như sắt, để vài tháng là tự mục lủng.” Bạn Sơn nhầm ở đâu?',
              'Son says: “A darkened aluminium pot is rusting just like iron and will crumble through in months.” Where is Son wrong?'),
            [
              [q('Nhầm vì kim loại nhôm không bao giờ tạo ra lớp oxide nào dù tiếp xúc với không khí hay nước', 'Wrong because aluminium metal never forms any oxide layer even in air or water'),
                q('Ngay phần đầu bài, mặt nhôm luôn có sẵn lớp gì mỏng và trong suốt?', 'Remember the start of the lesson—what thin clear layer always covers aluminium?')],
              [q('Nhầm vì quầng sậm trong lòng nồi thật ra chỉ là đất cát và khói bếp bám lỏng ở mặt ngoài', 'Wrong because the dark band inside is actually just loose dirt and kitchen soot on the outside'),
                q('Quầng sậm nằm trong lòng nồi chỗ ngập nước và chà xà bông không ra; nó khác sét sắt ở điểm nào?', 'The band sits inside under water and resists soap—how does this oxide layer differ from iron rust?')],
              [q('Nhầm vì lớp phủ trên nhôm bám chặt, che chở phần nhôm bên dưới chứ không bở ra từng mảng như sét sắt', 'Wrong: the layer on aluminium clings tightly and shields the metal below instead of flaking like iron rust'),
                q('Lớp oxide trên nhôm bám rất chặt và che phần nhôm bên dưới, không bong bở từng mảng như sét sắt.', 'Aluminium oxide clings tightly and protects the aluminium underneath rather than flaking off like iron rust.'), true],
              [q('Nhầm vì nhôm nhẹ hơn sắt nhiều nên bị sét chậm hơn, chắc phải vài năm sau thì nồi mới mục lủng', 'Wrong because aluminium is much lighter than iron, so it rusts more slowly and takes years to rust through'),
                q('Nặng hay nhẹ có quyết định lớp phủ bám chặt hay bở ra không?', 'Does being heavy or light decide whether a surface layer clings or flakes?')]
            ],
            q('Lớp oxide phủ trên nhôm bám chặt và che chở phần nhôm bên dưới nên nồi không bị bở ra từng mảng và mục lủng như sét sắt.',
              'The oxide layer on aluminium clings tightly and shields the metal beneath, so it does not flake off and eat through like iron rust.'),
            { svg: figP2, alt: q('Nồi nhôm có dải xám đậm bám đều trong lòng nồi cạnh khung dấu hỏi.', 'Aluminium pot with an even dark grey band inside beside a question mark.') }),
          mc('c8nn-p3', 'what-if',
            q('Giả sử một quán ăn cứ để canh chua trong nồi nhôm qua đêm, bữa nào cũng vậy. Chuyện gì dễ xảy ra với cái nồi?',
              'Suppose an eatery leaves sour soup sitting in an aluminium pot overnight every day. What is likely to happen to the pot?'),
            [
              [q('Lòng nồi ngày càng dày thêm vì chất khoáng trong canh chua bám chặt vào thành nồi mỗi đêm', 'The pot wall grows thicker because minerals in sour soup build up on the metal each night'),
                q('Canh chua có tính acid; acid bồi thêm lớp phủ hay làm tan lớp oxide trên nồi?', 'Sour soup is acidic—does acid build up the oxide layer or dissolve it?')],
              [q('Lòng nồi ngả sang màu đỏ cam vì màu cà chua trong canh thấm dần vô kim loại sau nhiều đêm liền', 'The pot lining turns orange-red because tomato colour from the soup soaks into the metal over many nights'),
                q('Màu cà chua dính trên nồi thì rửa có trôi không? Còn acid trong canh làm gì với lớp oxide?', 'Does tomato colour on a pot wash off? And what does the acid in the soup do to the oxide?')],
              [q('Cái nồi sẽ bền hơn gấp đôi vì acid trong canh chua tạo thành lớp sơn bóng bảo vệ mặt nhôm', 'The pot lasts twice as long because acid in sour soup forms a glossy protective paint on aluminium'),
                q('Canh chua làm lớp che chở có sẵn trên nhôm dày lên hay mất đi?', 'Does sour soup build up the protective layer on aluminium or take it away?')],
              [q('Acid làm tan hết lớp oxide rồi tác dụng tới kim loại nhôm, làm lòng nồi bị rỗ và mỏng dần', 'Acid dissolves the oxide layer and then attacks aluminium metal, pitting and thinning the pot'),
                q('Hết lớp oxide che chắn, acid tác dụng trực tiếp với nhôm làm lòng nồi rỗ và mỏng dần đi.', 'Once the oxide shield dissolves, acid reacts directly with aluminium, pitting and thinning the pot.'), true]
            ],
            q('Canh chua có acid: để qua đêm lặp lại làm tan hết lớp oxide che chắn rồi tác dụng trực tiếp tới nhôm, khiến lòng nồi bị rỗ và mỏng dần.',
              'Repeatedly leaving acidic sour soup overnight dissolves the oxide layer and then attacks the aluminium metal, pitting and thinning the pot.'),
            { svg: figP3, alt: q('Nồi canh chua màu cam nhạt đặt dưới biểu tượng mặt trăng qua đêm cạnh khung dấu hỏi.', 'Pot of light-orange sour soup under a moon icon overnight beside a question mark.') }),
          {
            id: 'c8nn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử kĩ sư cho 10,2 g Al₂O₃ tác dụng hết với hydrochloric acid: Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O. Sinh ra mấy gam nước? (Al = 27, O = 16, H = 1).',
              'Suppose an engineer reacts 10.2 g of Al₂O₃ completely with hydrochloric acid: Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O. How many grams of water form? (Al = 27, O = 16, H = 1).'),
            figure: { svg: figP4, alt: q('Ba ô dữ kiện: 10,2 g Al2O3; tỉ lệ 1 Al2O3 tạo 3 H2O; Al 27, O 16, H 1; cùng ô dấu hỏi số gam nước.', 'Three data tiles: 10.2 g Al2O3; 1 Al2O3 gives 3 H2O; Al 27, O 16, H 1; plus a question mark for grams of water.') },
            answer: 5.4, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 1.8, feedback: q('Con đang tính cho mấy mol nước? Nhìn lại hệ số đứng trước H₂O trong phương trình xem?', 'How many moles of water did you work out? What is the coefficient in front of H₂O?') },
              { value: 0.3, feedback: q('Con số này là mol hay gam? Đề hỏi đơn vị nào?', 'Is that number in moles or grams? Which unit does the question ask for?') },
              { value: 10.2, feedback: q('Đó là khối lượng của chất nào trong phương trình? Đề hỏi chất nào?', 'Which substance in the equation has that mass? Which one does the question ask about?') }
            ],
            wrongFeedback: q('Từ số gam Al₂O₃, con tìm được số mol không? Phương trình cho biết gì về số mol nước?', 'Can you find the moles of Al₂O₃ from its grams? What does the equation say about moles of water?'),
            hint: q('Một mol Al₂O₃ phản ứng hết thì sinh ra mấy mol nước?', 'When one mole of Al₂O₃ reacts completely, how many moles of water form?'),
            explain: q('Khối lượng mol Al₂O₃: 2 × 27 + 3 × 16 = 102 g/mol; số mol: 10,2 : 102 = 0,1 mol. 1 mol Al₂O₃ cho 3 mol H₂O nên có 0,3 mol H₂O; khối lượng nước: 0,3 × 18 = 5,4 g.',
              'Molar mass of Al₂O₃ is 2 × 27 + 3 × 16 = 102 g/mol; moles: 10.2 / 102 = 0.1 mol. 1 mol Al₂O₃ gives 3 mol H₂O, so 0.3 mol H₂O; mass of water: 0.3 × 18 = 5.4 g.')
          },
          {
            id: 'c8nn-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng làm lòng nồi nhôm sậm đi rồi sáng trở lại theo đúng thứ tự.',
              'Put these 5 stages of an aluminium pot darkening and then brightening again in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Đun nước trong nồi nhôm còn sáng', 'Boil water in a bright aluminium pot') },
              { text: q('Lớp phủ trên mặt nhôm dày lên', 'The coating on aluminium thickens') },
              { text: q('Lòng nồi nhìn sậm màu', 'The inside of the pot looks dark') },
              { text: q('Nấu canh chua trong nồi đó', 'Cook sour soup in that pot') },
              { text: q('Acid làm tan lớp sậm', 'Acid dissolves the dark layer') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Đun nước trong nồi nhôm còn sáng, lớp phủ trên mặt nhôm dày lên, lòng nồi nhìn sậm màu, nấu canh chua trong nồi đó, rồi acid làm tan lớp sậm.',
              'Boil water in the bright pot, the surface layer thickens, the inside looks dark, cook sour soup in it, and acid dissolves the dark layer.')
          },
          mc('c8nn-p6', 'real-world',
            q('Bảng bốn cách làm sáng nồi ở xưởng (giả sử, pH 2 tới 7, sáng lại 15 tới 98%): cần pH không dưới 3,5 và sáng lại ít nhất 80%. Chọn cách nào?',
              'Four supposed workshop cleaning methods (pH 2 to 7, brightening 15 to 98%): need pH at least 3.5 and brightening at least 80%. Which method?'),
            [
              [q('Cách A, vì sáng lại tới 98% là mức cao nhất trong cả bốn cách', 'Method A, because 98% brightening is the highest of all four'),
                q('Cách A sáng lại 98%, nhưng pH 2 có đạt chuẩn không dưới 3,5 không?', 'Method A brightens 98%, but does pH 2 meet the rule of no lower than 3.5?')],
              [q('Cách B, vì pH 7 là mức trung tính an toàn nhất cho mặt nhôm', 'Method B, because pH 7 is the safest neutral level for aluminium'),
                q('Cách B có pH 7 đạt ngưỡng, nhưng sáng lại chỉ 15% có đạt ít nhất 80% không?', 'Method B passes the pH floor, yet does 15% brightening meet the 80% minimum?')],
              [q('Cách C, vì pH 4 và sáng lại 92% đều đạt đủ cả hai chuẩn', 'Method C, as pH 4 and 92% brightening both pass the rules'),
                q('Cách C đạt cả hai chuẩn: pH 4 không dưới 3,5 và sáng lại 92% là hơn mức 80%.', 'Method C meets both rules: pH 4 is not below 3.5 and 92% brightening is above 80%.'), true],
              [q('Cách D, vì pH 6 nằm an toàn trên mức 3,5 mà vẫn sáng gần một nửa', 'Method D, as pH 6 sits safely above 3.5 and brightens nearly half'),
                q('Cách D có pH 6 đạt ngưỡng, nhưng sáng lại 48% có đạt ít nhất 80% không?', 'Method D passes the pH floor, yet does 48% brightening reach at least 80%?')]
            ],
            q('Cách A có pH 2 là thấp quá, acid ăn vô nhôm; cách B (15%) và cách D (48%) chưa đạt 80%. Chỉ cách C (pH 4; 92%) đạt cả hai chuẩn.', 'Method A at pH 2 is too low and eats into the metal; B (15%) and D (48%) miss 80%. Only C (pH 4; 92%) meets both rules.'),
            { svg: figP6, alt: q('Bảng bốn cách làm sáng nồi giả sử A, B, C, D với cột pH nước ngâm và cột phần sáng lại (%).', 'Table of four supposed cleaning methods A, B, C, D listing soak pH and brightening (%).') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử ở quán ăn và phòng thí nghiệm của thầy cô, cùng một tình huống an toàn bếp.',
          'Two supposed eatery and teacher-lab cases, plus one kitchen safety situation.'),
        questions: [
          mc('c8nn-a1', 'real-world',
            q('Giả sử quán ăn có chục cái nồi nhôm; từ bữa đổi bột rửa chén mới, nồi chỉ rửa rồi cất mà cũng sậm. Nghi gì và kiểm thế nào?',
              'Suppose an eatery has ten aluminium pots; since switching dishwashing powder, pots darken just from washing and storing. Suspect what and test how?'),
            [
              [q('Nghi nước máy ở quán đổi nguồn; đem cả chục cái nồi đi nấu canh chua rồi cất luôn không cần đo đạc gì', 'Suspect tap water changed; cook sour soup in all ten pots and store them without testing anything'),
                q('Nấu xong nồi nào cũng sáng lại thì con còn biết được thứ gì đã làm nồi sậm không?', 'If every pot comes out bright, can you still tell what darkened them?')],
              [q('Nghi bột mới tính base mạnh; đo pH nước pha bột, lấy 6 nồi giống nhau chia 3 rửa bột cũ, 3 bột mới 1 tuần so màu', 'Suspect strong base powder; check its pH, split 6 identical pots: 3 old powder, 3 new powder for 1 week'),
                q('Đo pH nước pha bột và đối chứng 3 nồi rửa bột cũ với 3 nồi rửa bột mới giống hệt trong 1 tuần rất chặt.', 'Checking solution pH and comparing 3 pots washed with old powder against 3 with new powder over 1 week isolates the cause.'), true],
              [q('Nghi miếng rửa chén mới cọ quá mạnh; đổi qua miếng rửa mềm hơn cho cả chục cái nồi mà vẫn rửa bằng đúng loại bột mới đó', 'Suspect the new sponge scrubs too hard; switch all ten pots to a softer sponge while still washing them with the same new powder'),
                q('Nếu nguyên nhân là tính base của bột mới thì đổi miếng rửa chén có giúp kiểm chứng được bột rửa không?', 'If the powder’s alkalinity is the cause, does swapping sponges test the powder?')],
              [q('Nghi do gió trong bếp làm sậm nồi; dời kệ úp nồi sang góc khác trong 1 bữa rồi nhìn thử bằng mắt thường', 'Suspect kitchen drafts darken pots; move the drying rack to another corner for 1 day and glance at them'),
                q('Nồi trước đây úp cùng kệ không sậm mà chỉ sậm từ bữa đổi bột rửa; yếu tố mới đổi là gì?', 'Pots never darkened on that rack before the powder changed—what actually changed?')]
            ],
            q('Nghi bột rửa chén mới có tính base mạnh làm sậm nhôm. Thử pH nước pha bột; lấy 6 nồi giống nhau, 3 nồi rửa bột cũ và 3 nồi rửa bột mới cùng nước, cùng số lần, 1 tuần sau so màu.',
              'Suspect the new powder is strongly basic and darkens aluminium. Test its solution pH and compare 6 identical pots—3 washed with old powder, 3 with new—using the same water and wash count after 1 week.'),
            { svg: figA1, alt: q('Nồi nhôm bị sậm màu đứng cạnh hộp bột rửa chén mới và khung dấu hỏi.', 'Darkened aluminium pot beside a box of new dishwashing powder and a question mark.') }),
          mc('c8nn-a2', 'real-world',
            q('Giả sử thầy cô muốn biết nước chanh hay giấm làm sáng nhôm mau hơn. Phải so thế nào cho công bằng?',
              'Suppose a teacher wants to test whether lime juice or vinegar brightens aluminium faster. How compare fairly?'),
            [
              [q('Ngâm 5 miếng nhôm sậm trong nước chanh nóng 80 °C và 5 miếng trong giấm lạnh 20 °C rồi coi bên nào sáng trước', 'Soak 5 dark aluminium pieces in hot 80 °C lime juice and 5 in cool 20 °C vinegar to see which brightens first'),
                q('Khác nhiệt độ ngâm (80 °C với 20 °C) thì sao biết sáng mau hơn là do chanh hay do nóng hơn?', 'Different temperatures (80 °C vs 20 °C) mix variables—how can you tell lime from heat?')],
              [q('Chỉ lấy 5 miếng nhôm từ nồi sậm ngâm trong nước chanh suốt 10 phút mà không ngâm nhóm nào trong giấm', 'Take only 5 pieces from a dark pot and soak them in lime juice for 10 min without testing vinegar'),
                q('Không có nhóm đối chứng ngâm giấm trong điều kiện y hệt thì lấy gì so sánh cái nào mau hơn?', 'Without a vinegar group under identical conditions, what can you compare against?')],
              [q('Ngâm 5 miếng nhôm lớn từ nồi cũ trong nửa lít giấm và 5 miếng nhỏ từ nồi mới trong 1 muỗng nước chanh', 'Soak 5 big pieces from an old pot in half a litre of vinegar and 5 small pieces from a new pot in 1 spoon of lime'),
                q('Khác cả nồi, cỡ miếng lẫn lượng nước ngâm thì phép so sánh có còn công bằng không?', 'Different pots, piece sizes, and liquid amounts—can that be a fair test?')],
              [q('Cắt miếng từ cùng nồi sậm, cùng cỡ, lượng nước, pH, độ nóng và 10 phút, mỗi loại chanh hay giấm 5 miếng', 'Cut pieces from one dark pot, same size, volume, pH, heat, and 10 min, 5 pieces each in lime or vinegar'),
                q('Giữ cùng nồi sậm, cỡ miếng, lượng nước, pH, độ nóng và thời gian 10 phút cho mỗi loại 5 miếng là công bằng.', 'Same dark pot, piece size, liquid volume, pH, temperature, and 10 min with 5 pieces each makes a fair test.'), true]
            ],
            q('Thầy cô cắt các miếng nhôm cùng cỡ từ cùng nồi sậm, ngâm cùng lượng nước, cùng pH, cùng độ nóng trong 10 phút, mỗi loại nước chanh và giấm 5 miếng rồi so sánh.',
              'Cut same-sized pieces from one dark pot and soak 5 in lime juice and 5 in vinegar with equal volume, pH, heat, and 10 min to compare fairly.'),
            { svg: figA2, alt: q('Hai cốc, mỗi cốc có một miếng nhôm sậm, cạnh đó là dấu hỏi.', 'Two beakers, each with a dark aluminium piece, beside a question mark.') }),
          {
            id: 'c8nn-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ bắc ghế tính ngó vô nồi canh chua đang sôi coi nồi sáng chưa. Con nói gì và làm gì?',
              'A young sibling climbs a stool to peer into a boiling pot of sour soup to see if the pot is shiny yet. What do you say and do?'),
            figure: { svg: figA3, alt: q('Nồi nhôm màu xám trung tính đang bốc hơi trên bếp cạnh khung dấu hỏi.', 'Neutral grey aluminium pot steaming on a stove beside a question mark.') },
            points: [
              q('Giữ em lại, dắt em xuống ghế và đi ra xa bếp ngay.', 'Stop the child, help them off the stool, and step far from the stove.'),
              q('Nói hơi nước và canh đang sôi có thể làm bỏng nặng.', 'Explain that hot steam and boiling soup can cause severe burns.'),
              q('Gọi người lớn và chờ nồi nguội hẳn rồi mới coi.', 'Call an adult and wait until the pot cools completely to look.')
            ],
            model: q('Đừng leo lên em ơi, nguy hiểm lắm! Xuống ghế đi, mình dắt em ra xa bếp nha. Nồi canh đang sôi bốc hơi rất nóng, lỡ nghiêng ghế hay canh bắn ra là bị bỏng nặng đó. Mình gọi bà ngoại, chờ nồi nguội hẳn rồi hãy coi lòng nồi sáng chưa nhé.', 'Please do not climb up, it is dangerous! Come down and I will walk you away from the stove. The boiling soup gives off very hot steam, and a tipped chair or a splash could burn you badly. Let us call Grandma and look only when the pot is fully cool.'),
            explain: q('Câu trả lời tốt giữ em lại, dắt em xuống ghế ra xa bếp, giải thích hơi nước và canh sôi gây bỏng nặng, rồi gọi người lớn chờ nồi nguội hẳn mới coi.',
              'A strong answer stops the child, guides them off the stool away from the stove, explains burn danger from steam and boiling soup, and calls an adult to wait until the pot cools.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (chỉ nhìn, KHÔNG đun nấu, nồi phải nguội hẳn, có người lớn lấy nồi xuống): chọn 3 cái nồi hoặc ấm; ghi mỗi cái làm bằng gì (nhôm, inox hay gang; không chắc thì hỏi người lớn); coi lòng nồi dưới mực nước và trên mực nước màu có khác nhau không; hỏi người lớn cái nồi ấy hay nấu món gì; kẻ bảng 4 cột; viết 2 câu: nồi nào có quầng sậm, và con đoán món nào làm nó sáng lại.',
          'At-home task (look only, NO cooking, pots must be completely cool, an adult lifts them down): pick 3 pots or kettles; note what each is made of (aluminium, stainless steel, or cast iron; ask an adult if unsure); check whether the inside differs below and above the waterline; ask an adult what is usually cooked in it; make a 4-column table; write 2 sentences on which pot has a dark band and which dish you guess would brighten it.')
      },
      review: {
        cards: [
          { id: 'c8nn-r1', front: q('Trên mặt nồi nhôm luôn có sẵn lớp mỏng nào?', 'What thin layer always covers an aluminium pot surface?'),
            back: q('Lớp aluminium oxide Al₂O₃ rất mỏng và trong suốt.', 'A very thin, transparent layer of aluminium oxide, Al₂O₃.') },
          { id: 'c8nn-r2', front: q('Vì sao đun nước lâu làm lòng nồi nhôm sậm đen?', 'Why does long boiling darken the inside of an aluminium pot?'),
            back: q('Lớp phủ trên mặt nhôm dày lên và bám thêm chất khoáng có sẵn trong nước.', 'The surface coating thickens and traps minerals dissolved in the water.') },
          { id: 'c8nn-r3', front: q('Vì sao nấu canh chua lại làm lòng nồi nhôm sáng trở lại?', 'Why does cooking sour soup make a darkened aluminium pot shine again?'),
            back: q('Acid trong canh chua tác dụng với lớp oxide tạo muối tan và nước, lộ mặt nhôm sáng.', 'Acid in sour soup reacts with the oxide layer to form soluble salt and water, exposing bright metal.') },
          { id: 'c8nn-r4', front: q('Phương trình hoá học khi Al₂O₃ tác dụng với hydrochloric acid là gì?', 'What is the chemical equation when Al₂O₃ reacts with hydrochloric acid?'),
            back: q('Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O (tạo muối và nước).', 'Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O (forming a salt and water).') },
          { id: 'c8nn-r5', front: q('Cần nhớ quy tắc an toàn nào khi gặp nồi đang sôi hoặc bị bỏng?', 'What safety rule applies around boiling pots or burns?'),
            back: q('Không ngó, không thò tay vô nồi đang sôi. Bị bỏng: xả nước mát 20 phút, gọi người lớn; bỏng lớn: gọi 115 hoặc 113.', 'Never peer or reach into a boiling pot. Burn: run cool water 20 min, call an adult; major burn: call 115 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
