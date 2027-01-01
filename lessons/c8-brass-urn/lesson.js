/* Lesson: c8-brass-urn — Lư đồng xỉn đen: sao nước chanh làm nó vàng lại? /
 * The dull brass urn: why does lemon juice make it golden again?
 * Mở rộng KHTN 8 — Hoá học: Acid, Oxide và Muối.
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Exploratorium, https://www.exploratorium.edu/explore/science/activity/copper-caper [trích]:
 *   đồng xu xỉn vì phủ copper oxide; tan trong acid yếu pha muối; nhúng khoảng 10 giây đã khác màu; không rửa dễ ngả xanh.
 * - Hội Hoá học Hoa Kỳ (ACS), https://www.acs.org/content/dam/acsorg/education/outreach/celebrating-chemistry/2026-ncw/metal-makeover-a-patina-adventure.pdf [trích]:
 *   đồng gặp oxygen tạo copper oxide màu đen; acid hoà tan tạo muối của đồng, rửa nước thì trôi đi.
 * - Bảo tàng Tây Úc, https://manual.museum.wa.gov.au/conservation-and-care-collections-2017/metals/copper-and-alloys/index.html [trích]:
 *   đồng thau vàng thường gồm 65% đồng (Cu) và 35% kẽm (Zn); dung dịch acid có thể lấy kẽm ra, để lại mặt đỏ đồng.
 * - Viện Bảo tồn Canada, https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/dezincification-brass.html [trích]:
 *   đồng thau mất kẽm đổi từ vàng sang hồng; chùi xong phải rửa kĩ; phủ sáp giúp giữ mặt bóng khỏi xỉn.
 * - An toàn: Hội Hoá học Hoa Kỳ (ACS), https://www.acs.org/content/dam/acsorg/education/outreach/ncw/plan-an-event/educational-resources/let%27s-do-chemistry-with-the-penny.pdf [trích]:
 *   làm cùng người lớn, không nếm, xong rửa tay kĩ.
 * - Video tham khảo (kiểm 2027-01-01):
 *   + Báo và Phát thanh, Truyền hình Huế, https://www.youtube.com/watch?v=jf35ev3MdRg [đọc trọn lời thoại, tiếng Việt]
 *   + SAEE3003, https://www.youtube.com/watch?v=N37TNhIXvH4 [đọc trọn lời thoại, tiếng Anh]
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu trong câu hỏi (c1, c2, p3, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-brass-urn/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, oval = D.oval,
    urn = D.urn, brassStrip = D.brassStrip, halfLemon = D.halfLemon, drop = D.drop;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    GOLD = '#facc15', GOLD_ST = '#a16207', DULL = '#78350f', DULL_ST = '#451a03',
    OXY = '#3b82f6', PATINA = '#14b8a6';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (phút|giây|g|mg|%|miếng|câu|lần|giọt|ngày|nửa)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (min|s|g|mg|%|pieces?|cases?|times?|drops?|days?|halves?)(?![a-z²³])/g, '$1\u00a0$2');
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
    rect(14, 14, 218, 160, '#f8fafc', LINE, 2, 10) +
    urn(72, 104, false, 0.9) +
    halfLemon(128, 52, 16) + drop(128, 84, 6) +
    urn(184, 104, true, 0.9) +
    rect(246, 32, 138, 124, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 106, '?', RED, 40) +
    lab(200, 210, 'sao chanh làm lư vàng lại?', 'why does lemon brighten it?', BLUE),
    246
  );

  var figOxide = card(
    rect(14, 14, 178, 130, '#fffbeb', AMBER, 2, 10) +
    rect(208, 14, 178, 130, '#f8fafc', LINE, 2, 10) +
    dot(64, 42, 7, OXY, BLUE) + dot(104, 36, 7, OXY, BLUE) + dot(144, 42, 7, OXY, BLUE) +
    go(104, 52, 104, 82, BLUE, 3) +
    rect(44, 92, 118, 28, GOLD, GOLD_ST, 1.8, 3) +
    brassStrip(238, 88, 118, 12) +
    lab(103, 172, 'đồng + oxygen', 'Cu + oxygen', BLUE) +
    lab(294, 172, 'oxide nâu đen', 'dark oxide', DULL) +
    lab(200, 220, '2Cu + O₂ → 2CuO', '2Cu + O₂ → 2CuO', INK),
    256
  );

  var figAcidWash = card(
    rect(14, 14, 178, 130, '#fefce8', AMBER, 2, 10) +
    rect(208, 14, 178, 130, '#ecfdf5', GREEN, 2, 10) +
    halfLemon(72, 46, 15) + drop(104, 72, 7) +
    brassStrip(44, 94, 118, 10) +
    path('M236,68 Q297,50 358,68', '#0ea5e9', 4) +
    rect(238, 96, 118, 26, GOLD, GOLD_ST, 2, 3) +
    lab(103, 172, 'acid tan xỉn', 'acid clears', AMBER) +
    lab(294, 172, 'rửa, lau khô', 'rinse & dry', GREEN) +
    lab(200, 220, 'CuO + 2HCl → CuCl₂ + H₂O', 'CuO + 2HCl → CuCl₂ + H₂O', INK),
    256
  );

  var figRealNum = card(
    lab(200, 26, 'Hai con số thật', 'Two real numbers', INK) +
    rect(4, 62, 392, 58, '#fffbeb', AMBER, 2, 10) +
    lab(200, 86, 'đồng thau: 65% Cu, 35% Zn', 'brass: 65% Cu, 35% Zn', AMBER) +
    rect(4, 132, 392, 58, '#e0f2fe', BLUE, 2, 10) +
    lab(200, 154, 'nhúng xu đồng: ~10 giây', 'dipped penny: ~10 s', BLUE),
    208
  );

  var figSummary = card(
    rect(16, 18, 168, 108, '#f8fafc', LINE, 2, 10) +
    brassStrip(40, 62, 120, 10) + dot(100, 38, 7, OXY, BLUE) +
    rect(216, 18, 168, 108, '#fefce8', LINE, 2, 10) +
    halfLemon(260, 50, 14) + rect(244, 82, 112, 24, GOLD, GOLD_ST, 2, 3) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'Cu + O₂ → xỉn', 'Cu + O₂ → dull', DULL) +
    lab(294, 168, 'acid tan xỉn', 'acid clears', AMBER) +
    lab(100, 228, 'rửa, lau khô', 'rinse & dry', GREEN) +
    lab(302, 228, 'có người lớn', 'with adult', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    urn(72, 102, false, 0.85) +
    urn(174, 102, true, 0.85) +
    path('M140,66 Q174,50 208,66', '#94a3b8', 3, 'none', ' stroke-dasharray="5 3"') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'phủ sáp sao vẫn vàng?', 'why stay golden waxed?', BLUE),
    246
  );

  var figC2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    brassStrip(34, 72, 74, 9) + drop(71, 48, 7) +
    brassStrip(138, 72, 74, 9) + drop(175, 48, 7) + dot(188, 52, 4, '#ffffff', SLATE) + dot(162, 52, 4, '#ffffff', SLATE) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'thử thêm muối sao chắc?', 'how test salt fairly?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    rect(38, 66, 70, 56, '#f8fafc', LINE, 1.8, 6) +
    rect(136, 66, 70, 56, '#f8fafc', LINE, 1.8, 6) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'đâu là acid + oxide base?', 'which is acid + base oxide?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    halfLemon(68, 60, 16) + drop(68, 92, 7) +
    urn(164, 102, true, 0.9) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Khoa nhầm ở đâu?', 'where is Khoa wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    rect(46, 62, 154, 86, '#fef9c3', AMBER, 2, 8) +
    urn(123, 106, true, 0.85) +
    dot(194, 42, 10, '#cbd5e1', SLATE) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'ngâm suốt đêm sẽ ra sao?', 'soaked overnight: then what?', RED),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#f8fafc', LINE, 2, 10, ' class="p4-tile"') +
    lab(101, 38, 'CuO: 4 g', 'CuO: 4 g', DULL) +
    rect(206, 14, 186, 64, '#e0f2fe', BLUE, 2, 10, ' class="p4-tile"') +
    lab(299, 38, 'Cu=64, O=16', 'Cu=64, O=16', BLUE) +
    rect(8, 88, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 112, 'M(CuO) = ?', 'M(CuO) = ?', AMBER) +
    rect(206, 88, 186, 64, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(299, 112, 'gam đồng?', 'grams Cu?', GREEN) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'trong lớp đó có mấy gam Cu?', 'how many grams of Cu?', RED),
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
      ['A', '3 phút', '3 min', 'mòn 20 mg', '20 mg loss'],
      ['B', '40 phút', '40 min', 'mòn 1 mg', '1 mg loss'],
      ['C', '8 phút', '8 min', 'mòn 4 mg', '4 mg loss'],
      ['D', '15 phút', '15 min', 'mòn 6 mg', '6 mg loss']
    ];
    var s = lab(56, 28, 'Loại', 'Type', INK) +
      lab(176, 28, 'Sạch sau', 'Clean in', BLUE) +
      lab(318, 28, 'Mòn mất', 'Loss', RED) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#cbd5e1', 1.4, 6) +
        same(56, y0 + 37, r[0], INK) +
        lab(176, y0 + 24, r[1], r[2], INK) +
        lab(316, y0 + 24, r[3], r[4], INK);
    });
    return card(s + lab(200, 340, 'loại nào đạt cả hai mức?', 'which type meets both?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    urn(72, 102, true, 0.85) +
    urn(174, 102, true, 0.85) +
    dot(164, 96, 5, PATINA) + dot(182, 108, 5, PATINA) + dot(174, 90, 4, PATINA) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'sao bên phải nổi đốm xanh?', 'why green spots on right?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 214, 130, '#f8fafc', LINE, 2, 10) +
    halfLemon(72, 52, 14) + brassStrip(34, 96, 76, 9) +
    rect(158, 36, 28, 36, '#e2e8f0', SLATE, 1.8, 4) + brassStrip(136, 96, 76, 9) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(72, 178, 'chanh', 'lemon', AMBER) +
    lab(174, 178, 'giấm', 'vinegar', SLATE) +
    lab(200, 224, 'so bên nào sạch mau hơn?', 'which cleans faster?', BLUE),
    260
  );

  var figA3 = card(
    rect(20, 24, 210, 138, '#f8fafc', LINE, 2, 10) +
    urn(88, 104, false, 0.85) +
    rect(154, 62, 42, 74, '#e2e8f0', SLATE, 2, 6) +
    rect(164, 48, 22, 16, '#94a3b8', INK, 1.6, 3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 198, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    238
  );

  var altOx = q('Các chấm xanh oxygen chạm vô mặt đồng vàng tạo lớp oxide màu nâu đen ở trên.',
    'Blue oxygen dots reaching golden copper to form a dark brown oxide layer on top.');
  var altWash = q('Nước chanh hoà tan lớp oxide rồi rửa nước và lau khô trả lại mặt đồng thau vàng.',
    'Lemon juice dissolves the oxide, then rinsing and drying restores golden brass.');
  var altReal = q('Hai khung số thật: đồng thau có 65% đồng, 35% kẽm; nhúng xu đồng thấy đổi màu sau khoảng 10 giây.',
    'Two real-number boxes: brass has 65% Cu and 35% Zn; a dipped penny changes in ~10 s.');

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
    id: 'c8-brass-urn',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Acid, Oxide và Muối: vì sao lư đồng thau để lâu hoá nâu đen, và nước chanh làm nó sáng vàng lại nhờ phản ứng nào?',
      'An extension on Acids, Oxides and Salts: why brass urns tarnish dark brown over time, and which reaction lets lemon juice brighten them again?'),
    terms: [
      q('acid', 'acid'),
      q('oxide base', 'basic oxide'),
      q('muối', 'salt'),
      q('phản ứng hoá học', 'chemical reaction'),
      q('chất phản ứng', 'reactant'),
      q('sản phẩm', 'product'),
      q('oxygen', 'oxygen'),
      q('khối lượng mol', 'molar mass')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Báo và Phát thanh, Truyền hình Huế', verified: '2027-01-01',
        title: q('Nghề đánh lư đồng vào vụ Tết', 'Polishing brass urns for Tet (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=jf35ev3MdRg' },
      { kind: 'video', lang: 'en', source: 'SAEE3003', verified: '2027-01-01',
        title: q('Vì sao chanh và me làm sạch đồ đồng (tiếng Anh)', 'Why Are Lemon and Tamarind Used to Clean Copper Utensils?'),
        url: 'https://www.youtube.com/watch?v=N37TNhIXvH4' }
    ],
    steps: {
      hook: {
        scenario: q('Gần Tết, ba bưng bộ lư đồng cả năm đã nâu đen xuống sân. Ba vắt chanh vô khăn rồi lau: chỗ nào khăn đi qua liền sáng vàng lên, còn cái khăn thì dính bẩn màu nâu.',
          'Before Tet, Dad brings a year-tarnished dark brass urn outside and wipes it with lemon juice on a cloth: the urn turns golden where wiped while the cloth turns brown.'),
        prompt: q('Trái chanh có gì mà chỉ lau qua đã làm chiếc lư đồng xỉn đen vàng sáng lại được?',
          'What is in a lemon that makes a dark tarnished brass urn turn bright gold again?'),
        figure: { svg: figHook, alt: q('Lư đồng nâu sẫm được nhỏ nước chanh rồi sáng vàng lại, bên phải là khung dấu hỏi.', 'A dark tarnished brass urn brightened with lemon juice beside a question mark box.') },
        options: [
          { text: q('Nước chanh trơn như dầu ăn nên đánh bóng được lớp bụi khói bám ngoài', 'Lemon juice acts like slippery cooking oil to polish off dust and soot') },
          { text: q('Acid trong nước chanh tác dụng làm tan lớp nâu đen bám ngoài mặt lư', 'Acid in lemon juice reacts to dissolve the dark brown outer layer') },
          { text: q('Hương chanh chua làm mặt đồng tự co giãn rồi đẩy lớp đen bật ra ngoài', 'Sour lemon scent makes brass expand and pop the dark layer off') }
        ],
        answer: 1,
        reveal: q('Lư đúc bằng đồng thau (đồng trộn kẽm). Để lâu, đồng gặp oxygen tạo lớp oxide màu nâu đen; acid trong chanh phản ứng làm tan lớp đó thành muối trôi theo khăn.',
          'The urn is brass (copper mixed with zinc). Over time copper meets oxygen to form dark copper oxide; acid in lemon juice dissolves that layer into a salt that wipes away.')
      },
      explore: {
        intro: q('Miếng đồng thau sạch sau 5 phút ở trò 1 là tình huống giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The 5-minute brass piece in game 1 is a supposed model. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'c8-brass-urn/lab',
        tasks: [
          { id: 'c8ld-t1', auto: true, text: q('Mở Mau sạch hay lâu sạch? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Faster or slower to clean? Get 4 cases right on the first guess.') },
          { id: 'c8ld-t2', auto: true, text: q('Mở Chất nào đây? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which substance is this? Get 4 cases right on the first guess.') },
          { id: 'c8ld-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm miếng đồng sạch mau hơn, lâu hơn hay gần như vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes make cleaning faster, slower, or stay the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao lư đồng xỉn nâu đen và nước chanh làm sạch được?', 'Why does brass tarnish dark brown and how does lemon juice clean it?'),
            items: [
              { svg: figOxide, alt: altOx,
                text: q('Đồng thau gồm đồng trộn kẽm; gặp **oxygen** tạo lớp **oxide base** nâu đen: 2Cu + O₂ → 2CuO.', 'Brass is copper mixed with zinc; in air, copper meets **oxygen** to form dark **basic oxide**: 2Cu + O₂ → 2CuO.') },
              { svg: figAcidWash, alt: altWash,
                text: q('**Acid** trong chanh hoà tan lớp oxide tạo **muối** tan và nước: CuO + 2HCl → CuCl₂ + H₂O.', '**Acid** in lemon dissolves the oxide into soluble **salt** and water: CuO + 2HCl → CuCl₂ + H₂O.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Lớp nâu đen chỉ là bụi và khói nhang? Không: phần lớn là oxide của đồng, lau bằng khăn khô không hết.', 'Is the dark layer just dust and soot? No: it is mostly copper oxide, so dry wiping cannot remove it.') },
          {
            type: 'check',
            question: mc('c8ld-c1', 'explain',
              q('Giả sử hai cái lư vừa chùi sáng bóng, để cạnh nhau một năm; cái thứ hai được thợ phủ lớp sáp mỏng kín mặt. Cái một xỉn lại, cái hai vẫn vàng. Vì sao?',
                'Suppose two freshly polished urns sit side by side for a year; the second has a thin clear wax coat. The first tarnishes while the second stays golden. Why?'),
              [
                [q('Vì sáp màu vàng sẵn nên che mất lớp nâu đen ở dưới', 'Because wax is yellow itself so it hides the dark brown tarnish below'),
                  q('Lớp sáp mỏng gần như trong suốt; nếu bên dưới đã xỉn đen thì có nhìn thấy màu nâu không?', 'A thin wax coat is nearly clear; if dark brown formed underneath, would it still show through?')],
                [q('Vì sáp là một loại acid nhẹ nên làm tan lớp nâu đen mỗi ngày', 'Because wax is a mild acid that dissolves dark brown oxide every day'),
                  q('Nếu có lớp nâu hiện ra mỗi ngày thì nó hiện ra từ đâu khi mặt lư đã bị che kín?', 'If a brown layer formed each day, where would it come from under a sealed surface?')],
                [q('Vì lớp sáp kín ngăn oxygen trong không khí chạm vô mặt đồng', 'Because the sealed wax layer stops oxygen in air reaching the copper'),
                  q('Không có oxygen tiếp xúc trực tiếp với mặt đồng thì phản ứng tạo lớp oxide nâu đen bị chặn lại.', 'Blocking oxygen from touching the copper surface prevents the dark oxide layer from forming.'), true],
                [q('Vì sáp giữ cho mặt lư luôn mát lạnh nên bụi không thể bám lên', 'Because wax keeps the brass cool so dust cannot stick to the urn'),
                  q('Hai lư để cạnh nhau một năm thì cái nào mát hơn, và lớp xỉn có phải là bụi không?', 'Side by side for a year, would one urn stay cooler, and is tarnish really dust?')]
              ],
              q('Phản ứng tạo lớp xỉn cần oxygen trong không khí tiếp xúc trực tiếp với đồng. Lớp sáp mỏng phủ kín mặt lư ngăn oxygen chạm vô đồng nên lư giữ được màu vàng lâu hơn.',
                'Tarnishing needs oxygen in air to touch copper directly. A thin sealed wax layer keeps oxygen off the metal, so the urn stays bright much longer.'),
              { svg: figC1, alt: q('Hai cái lư đồng: bên trái xỉn nâu, bên phải phủ lớp sáp mỏng vẫn sáng vàng, kèm khung dấu hỏi.', 'Two brass urns: left tarnished brown, right thin-waxed and still golden, beside a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật về đồng thau và lớp xỉn', 'Two real numbers on brass and tarnish'),
            items: [
              { svg: figRealNum, alt: altReal,
                text: q('Theo Bảo tàng Tây Úc, một loại đồng thau vàng hay gặp có thành phần 65% đồng và 35% kẽm.', 'According to the Western Australian Museum, a common yellow brass is 65% copper and 35% zinc.') },
              { svg: figAcidWash, alt: altWash,
                text: q('Tại bảo tàng Exploratorium (Mĩ), nhúng đồng xu xỉn vô giấm pha muối chỉ khoảng 10 giây đã thấy khác màu.', 'At the Exploratorium (US), dipping a dull copper coin in salted vinegar changes its colour in about 10 s.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Đồng xỉn đen là đồng đã hư hết? Không: lớp oxide chỉ rất mỏng ở mặt ngoài, bên trong vẫn là đồng thau lành.', 'Is tarnished brass ruined all through? No: the oxide coat is paper-thin, leaving solid brass underneath.') },
          {
            type: 'check',
            question: mc('c8ld-c2', 'real-world',
              q('Giả sử lớp con muốn biết thêm muối vô nước chanh có làm sạch lớp xỉn mau hơn không. Cách thử nào chắc nhất?',
                'Suppose your class wants to know if adding salt to lemon juice clears tarnish faster. Which test is clearest?'),
              [
                [q('6 miếng xỉn từ một tấm: 3 nước chanh, 3 chanh pha muối, cùng giọt, bấm giờ', '6 pieces from one sheet: 3 lemon, 3 salted lemon, same drops, timed'),
                  q('Cùng một tấm đồng, 3 miếng mỗi loại, cùng số giọt và bấm giờ giúp so sánh công bằng hai dung dịch.', 'Using 6 matched pieces from one sheet, equal drops, and a timer gives a fair comparison.'), true],
                [q('Nhỏ chanh pha muối thì chà mạnh thêm bằng khăn còn miếng kia để yên', 'Rub the salted-lemon piece hard with a cloth while leaving the other untouched'),
                  q('Một bên vừa thêm muối vừa chà thêm thì biết sao nhanh hơn do muối hay do lực chà?', 'Rubbing only one piece mixes physical scrubbing with the effect of salt, right?')],
                [q('Thử nước chanh pha muối trên miếng mới xỉn và nước chanh thường trên miếng xỉn lâu', 'Test salted lemon on a newly tarnished piece and plain lemon on an old one'),
                  q('Hai miếng có lớp xỉn dày mỏng khác nhau thì phép đo thời gian có còn công bằng không?', 'When the two tarnish layers differ in thickness, is the time comparison still fair?')],
                [q('Chỉ làm đúng 1 miếng với nước chanh pha muối, thấy sạch rồi kết luận luôn', 'Test just 1 piece with salted lemon juice and conclude once it turns clean'),
                  q('Không có nhóm đối chứng dùng nước chanh không muối thì dựa vào đâu để biết có mau hơn không?', 'Without a plain-lemon comparison group, how can you tell whether salt made it faster?')]
              ],
              q('Để kiểm chứng công bằng, phải cắt 6 miếng đồng thau xỉn giống nhau từ một tấm, chia 3 miếng nước chanh và 3 miếng chanh pha muối, dùng cùng số giọt rồi bấm giờ tới lúc sạch.',
                'A fair test cuts 6 matched brass pieces from one sheet, applies equal drops of plain lemon to 3 and salted lemon to 3, and times until each clears.'),
              { svg: figC2, alt: q('Hai miếng đồng thau xỉn: bên trái nhỏ nước chanh, bên phải nhỏ nước chanh pha muối, kèm dấu hỏi.', 'Two tarnished brass strips: plain lemon juice on left, salted lemon on right, beside a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Chùi đồ đồng bằng chanh thì làm cùng người lớn, xong rửa tay. Không đụng nước tẩy rửa, không tự trộn chất nào với nhau.',
            'Clean brass with lemon juice only with an adult, then wash your hands. Never touch harsh cleaners or mix substances.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: đồng gặp oxygen tạo lớp xỉn, acid chanh làm tan oxide, rửa sạch lau khô và làm cùng người lớn.', 'Summary: copper + oxygen tarnishes, lemon acid dissolves oxide, rinse dry, work with an adult.') },
        keyPoints: [
          { svg: figOxide, alt: altOx, text: q('Đồng thau gặp oxygen tạo lớp oxide màu nâu đen ở ngoài.', 'Brass meets oxygen to form a thin dark copper oxide coat.') },
          { svg: figAcidWash, alt: altWash, text: q('Acid trong chanh hoà tan lớp oxide thành muối tan trôi đi.', 'Acid in lemon dissolves oxide into a soluble salt that rinses off.') },
          { svg: figRealNum, alt: altReal, text: q('Đồng thau hay gặp gồm 65% đồng, 35% kẽm; rửa sạch rồi lau khô.', 'Common brass is 65% copper, 35% zinc; rinse well and dry.') },
          { svg: figHook, alt: q('Lư đồng được chùi sáng cùng người lớn.', 'Brass urn cleaned safely with an adult.'), text: q('Chỉ chùi cùng người lớn, không đụng nước tẩy rửa mạnh.', 'Always clean with an adult and never touch strong cleaners.') }
        ],
        links: [
          { lesson: 'c8-acids-bases', note: q('Nối với bài Acid và base: acid phản ứng với oxide base tạo ra muối và nước.', 'Links to Acids and bases: acids react with basic oxides to form salts and water.') },
          { lesson: 'c8-oxides', note: q('Nối với bài Oxide: CuO là oxide base màu đen tạo thành khi đồng tác dụng với oxygen.', 'Links to Oxides: CuO is a black basic oxide formed when copper reacts with oxygen.') }
        ]
      },
      practice: {
        questions: [
          mc('c8ld-p1', 'connect',
            q('Nối với bài Acid và Oxide: acid tác dụng với oxide base tạo muối và nước. Chuyện nào dưới đây cũng thuộc kiểu phản ứng đó?',
              'Link to Acids and Oxides: an acid reacts with a basic oxide to form salt and water. Which event below is the same reaction type?'),
            [
              [q('Viên đường trắng tan dần vào trong một li nước chanh mát', 'A white sugar cube slowly dissolving in a glass of cool lemon juice'),
                q('Đường tan trong nước có tạo ra chất mới bằng phản ứng giữa acid và oxide base không?', 'Does dissolving sugar in water form a new salt from an acid and basic oxide?')],
              [q('Bột vôi sống CaO tan trong dung dịch hydrochloric acid', 'Quicklime powder CaO dissolving in hydrochloric acid solution'),
                q('CaO là oxide base phản ứng với hydrochloric acid tạo muối tan và nước giống CuO gặp acid.', 'CaO is a basic oxide reacting with hydrochloric acid to make salt and water, just like CuO.'), true],
              [q('Cục nước đá trong li nước chanh tan chảy dần', 'An ice cube in a glass of lemon juice slowly melting away'),
                q('Trước là nước đá, sau là nước lỏng: có chất mới nào sinh ra không?', 'First ice, then liquid water: has any new substance formed?')],
              [q('Li nước chanh để ngoài sân nắng lâu dần cạn bớt nước đi', 'A glass of lemon juice left in the sun slowly losing water'),
                q('Nước bay đi thì nó thành chất khác hay vẫn là nước?', 'When water evaporates, does it become another substance or stay water?')]
            ],
            q('Bột vôi sống CaO là một oxide base; khi gặp dung dịch hydrochloric acid sẽ xảy ra phản ứng hoá học tạo muối và nước, cùng kiểu với CuO tác dụng với acid.',
              'Quicklime CaO is a basic oxide; it reacts with hydrochloric acid to produce a salt and water, the same reaction type as CuO with acid.'),
            { svg: figP1, alt: q('Hai khung trung tính tượng trưng cho chất phản ứng cùng khung dấu hỏi.', 'Two neutral frames representing reactants beside a question mark box.') }),
          mc('c8ld-p2', 'find-error',
            q('Bạn Khoa nói: “Lư vàng lại là vì nước chanh màu vàng đã nhuộm lên một lớp vàng mới.” Bạn Khoa nhầm ở đâu?',
              'Khoa says: “The urn turns golden because yellow lemon juice dyes a new yellow coat onto it.” Where is Khoa wrong?'),
            [
              [q('Nhầm vì nước chanh chỉ nhuộm được vải, còn kim loại thì không ăn màu', 'Wrong because lemon juice only dyes cloth, while metal never takes the dye'),
                q('Nếu không có gì được nhuộm lên thì màu vàng con thấy từ đâu ra?', 'If nothing was dyed on, where does the golden colour you see come from?')],
              [q('Nhầm vì chỉ có vỏ chanh mới nhuộm được màu vàng chứ nước cốt thì không', 'Wrong because only lemon peel can dye brass yellow, not the juice'),
                q('Con nhìn cái khăn sau khi lau: nó dính màu gì, và màu đó từ đâu tới?', 'Look at the cloth after wiping: what colour is on it, and where did it come from?')],
              [q('Nhầm vì đồng thau vốn màu trắng bạc, gặp chanh mới đổi sang màu vàng', 'Wrong because brass is naturally silver-white and turns gold only with lemon'),
                q('Cái lư mới mua, chưa gặp chanh lần nào, thì có màu gì?', 'What colour is a brand-new urn that has never touched lemon?')],
              [q('Nhầm vì acid lấy lớp oxide nâu đen đi, lộ màu vàng có sẵn của đồng thau', 'Wrong: acid strips dark oxide away, revealing brass golden underneath'),
                q('Nước chanh không nhuộm màu; acid hoà tan lớp oxide nâu đen để lộ mặt đồng thau vàng sẵn bên dưới.', 'Lemon juice does not dye anything; acid removes dark oxide to expose the golden brass underneath.'), true]
            ],
            q('Màu vàng không phải do nước chanh nhuộm lên. Acid trong chanh hoà tan lớp oxide nâu đen bên ngoài, để lộ lớp đồng thau vốn màu vàng kim nằm sẵn ở dưới.',
              'Lemon juice does not dye the urn. Its acid dissolves the dark oxide coat, revealing the golden brass already underneath.'),
            { svg: figP2, alt: q('Nửa trái chanh nhỏ giọt bên cạnh lư đồng vàng sáng, kèm khung dấu hỏi.', 'A half lemon dripping next to a golden brass urn beside a question mark box.') }),
          mc('c8ld-p3', 'what-if',
            q('Giả sử người thợ quên, ngâm cái lư trong nước chanh đặc suốt một đêm. Mặt lư dễ ra sao?',
              'Suppose a craftsman forgets and leaves the urn soaking in strong lemon juice overnight. What likely happens to its surface?'),
            [
              [q('Dễ ngả hồng đỏ loang lổ vì acid ăn bớt kẽm, để lại nhiều đồng', 'Turns patchy pinkish-red as acid dissolves zinc, leaving mostly copper'),
                q('Khi lớp oxide tan hết, acid đặc ngâm lâu sẽ phản ứng với kẽm trong đồng thau làm mặt lư ngả hồng đỏ.', 'Once oxide is gone, prolonged strong acid reacts with zinc in brass, leaving a pinkish-red copper surface.'), true],
              [q('Mặt lư càng sáng bóng đều như gương vì ngâm càng lâu càng sạch', 'Becomes mirror-bright all over since longer soaking always cleans better'),
                q('Hết lớp xỉn rồi thì nước chanh đặc còn chạm vô cái gì?', 'Once the tarnish is gone, what is the strong lemon juice touching?')],
              [q('Lớp xỉn nâu đen dày lên gấp đôi vì nước chanh quá chua', 'The dark oxide doubles in thickness because lemon is so sour'),
                q('Lúc ba lau chanh, lớp xỉn dày lên hay mất đi?', 'When Dad wiped with lemon, did the tarnish thicken or disappear?')],
              [q('Lư vẫn y như lau 5 phút vì hết lớp xỉn thì acid không còn gì để tác dụng', 'Same as after 5 minutes, since acid has nothing left to react with once tarnish is gone'),
                q('Đồng thau gồm hai kim loại; có kim loại nào trong đó gặp acid mà vẫn phản ứng không?', 'Brass holds two metals; does either of them still react with acid?')]
            ],
            q('Sau khi hoà tan hết lớp oxide, acid đặc ngâm qua đêm tiếp tục tác dụng với kẽm trong đồng thau. Mất bớt kẽm làm mặt ngoài còn lại nhiều đồng nên ngả màu hồng đỏ loang lổ.',
              'Once the oxide is gone, overnight strong acid attacks zinc in the brass. Losing zinc leaves a copper-rich surface that looks patchy pinkish-red.'),
            { svg: figP3, alt: q('Lư đồng ngâm trong chậu nước chanh dưới trăng đêm, kèm khung dấu hỏi.', 'A brass urn soaking in lemon juice at night beside a question mark box.') }),
          {
            id: 'c8ld-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử lớp xỉn trên một cái lư nặng 4 g và chỉ toàn CuO. Biết Cu = 64, O = 16. Trong lớp đó có mấy gam đồng?',
              'Suppose the tarnish on an urn weighs 4 g and is pure CuO. Given Cu = 64 and O = 16, how many grams of copper are in that layer?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu: CuO 4 g, Cu = 64 và O = 16, hỏi khối lượng mol CuO và số gam đồng.', 'Four tiles: CuO 4 g, Cu = 64 and O = 16, asking M(CuO) and grams of Cu.') },
            answer: 3.2, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 0.8, feedback: q('Con vừa tính phần của nguyên tố nào trong CuO? Đề hỏi nguyên tố nào?', 'Which element in CuO did you just work out? Which one is asked for?') },
              { value: 4, feedback: q('Đó là cả lớp xỉn; trong đó ngoài đồng còn có gì nữa?', 'That is the whole layer; what else is in it besides copper?') },
              { value: 2, feedback: q('Con chia đôi vì có một Cu và một O; hai nguyên tử đó có nặng bằng nhau không?', 'You halved it for one Cu and one O; do those two atoms weigh the same?') }
            ],
            wrongFeedback: q('Trong CuO, phần đồng với phần oxygen, phần nào nặng hơn và nặng gấp mấy lần?', 'In CuO, which part is heavier, copper or oxygen, and by how many times?'),
            hint: q('Một mol CuO nặng bao nhiêu, và trong đó có mấy gam đồng?', 'How heavy is one mole of CuO, and how many grams of it are copper?'),
            explain: q('Khối lượng mol CuO = 64 + 16 = 80 g/mol. Khối lượng đồng trong 4 g CuO là: 4 × 64 ÷ 80 = 3,2 g.',
              'Molar mass of CuO = 64 + 16 = 80 g/mol. Mass of copper in 4 g CuO = 4 × 64 ÷ 80 = 3.2 g.')
          },
          {
            id: 'c8ld-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng sau theo đúng thứ tự từ lúc lư mới chùi tới khi mặt vàng lộ ra lại.',
              'Put these 5 stages in order from a freshly cleaned urn to its golden surface returning.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Lư mới chùi có bề mặt đồng thau sáng màu vàng kim', 'The freshly polished urn has a bright golden brass surface') },
              { text: q('Oxygen trong không khí tiếp xúc lâu ngày với mặt đồng', 'Oxygen in the air touches the copper surface over time') },
              { text: q('Lớp oxide của đồng màu nâu đen hình thành và dày dần lên', 'A dark brown copper oxide layer forms and gradually thickens') },
              { text: q('Acid trong nước chanh phản ứng hoá học với lớp oxide nâu đen', 'Acid in lemon juice reacts chemically with the dark oxide coat') },
              { text: q('Muối tạo thành tan theo nước rửa, để lộ lại mặt đồng thau vàng', 'The soluble salt washes away with rinse water, revealing golden brass') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Lư đồng thau vàng gặp oxygen tạo lớp oxide nâu đen dày dần; khi lau chanh, acid phản ứng với oxide tạo muối tan trôi theo nước rửa để lộ lại mặt vàng.',
              'Golden brass meets oxygen to build dark oxide; lemon acid reacts with that oxide into soluble salt that rinses away, revealing golden brass.')
          },
          mc('c8ld-p6', 'real-world',
            q('Bảng bốn loại nước lau giả sử: sạch trong 3 tới 40 phút, mòn 1 tới 20 mg. Tiệm cần sạch trong nhiều nhất 10 phút và mòn nhiều nhất 5 mg. Chọn loại nào?',
              'Four supposed cleaners: clean in 3 to 40 min, wear 1 to 20 mg. The shop needs at most 10 min and at most 5 mg loss. Which one?'),
            [
              [q('Loại A, vì làm sạch nhanh nhất bảng chỉ trong 3 phút', 'Type A, because it cleans fastest in just 3 min'),
                q('Loại A sạch rất nhanh (3 phút), nhưng làm mòn tới 20 mg có vượt ngưỡng 5 mg không?', 'Type A cleans fast in 3 min, yet does 20 mg loss exceed the 5 mg limit?')],
              [q('Loại B, vì làm mòn ít nhất bảng chỉ mất 1 mg đồng', 'Type B, because it wears away the least brass at 1 mg'),
                q('Loại B chỉ mòn 1 mg, nhưng cần tới 40 phút có đạt yêu cầu nhiều nhất 10 phút không?', 'Type B loses only 1 mg, yet does 40 min meet the 10-minute maximum?')],
              [q('Loại C, vì sạch trong 8 phút và chỉ mòn mất 4 mg', 'Type C, cleaning in 8 min with only 4 mg loss'),
                q('Loại C là loại duy nhất đạt cả hai yêu cầu: 8 phút (không quá 10 phút) và 4 mg (không quá 5 mg).', 'Type C is the only cleaner meeting both limits: 8 min (under the 10 min limit) and 4 mg (under the 5 mg limit).'), true],
              [q('Loại D, vì cả hai số 15 phút và 6 mg đều ở mức vừa', 'Type D, since 15 min and 6 mg are both mid-range'),
                q('So sánh 15 phút và 6 mg với ngưỡng 10 phút và 5 mg: loại D có đạt cột nào không?', 'Compare 15 min and 6 mg against 10 min and 5 mg: does Type D pass either limit?')]
            ],
            q('Loại A mòn quá nhiều (20 mg), loại B quá chậm (40 phút), loại D trượt cả hai (15 phút và 6 mg). Chỉ loại C (8 phút, 4 mg) đạt cả hai điều kiện.',
              'Type A wears too much (20 mg), Type B is too slow (40 min), and Type D misses both (15 min, 6 mg). Only Type C (8 min, 4 mg) meets both limits.'),
            { svg: figP6, alt: q('Bảng bốn loại nước lau giả sử A, B, C, D với thời gian sạch và mức mòn đồng.', 'Table of four supposed cleaners A, B, C, D showing cleaning time and brass loss.') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử về kiểm chứng cách chùi đồ đồng và một tình huống an toàn thực tế với hoá chất gia dụng.',
          'Two supposed brass-cleaning test cases and one real-life household chemical safety scenario.'),
        questions: [
          mc('c8ld-a1', 'real-world',
            q('Giả sử tiệm chùi hai lư giống nhau bằng chanh pha muối; cái trái rửa kĩ lau khô, cái phải chỉ quệt khăn. Ba hôm sau cái phải nổi đốm xanh ngọc. Nghi gì và kiểm sao?',
              'Suppose a shop cleans two urns with salted lemon; left is rinsed well and dried, right only wiped. Three days later right shows green spots. Suspect what and test how?'),
            [
              [q('Nghi cái phải làm từ sắt; đem nam châm lại gần thử hút trên cả hai cái lư', 'Suspect the right urn is iron; hold a magnet near both urns to check'),
                q('Đề nói hai lư giống nhau; vậy lúc chùi xong, hai cái được làm khác nhau ở khâu nào?', 'The urns are identical; which step was done differently after cleaning?')],
              [q('Nghi khăn lau bị bẩn; giặt sạch cái khăn rồi lau lại một lần lên cái lư phải', 'Suspect a dirty cloth; wash the cloth and wipe the right urn once more'),
                q('Giặt khăn rồi lau lại một lần thì con có biết chắc đốm xanh do đâu không?', 'Would one more wipe with a clean cloth tell you for sure what caused the spots?')],
              [q('Nghi không khí ẩm hơn bên phải; dời hai cái lư ra phơi nắng ngoài sân 1 giờ', 'Suspect damper air on the right; set both urns in the sun for 1 hour'),
                q('Hai lư để cùng chỗ thì không khí có khác nhau không, và phơi nắng cho con biết điều gì?', 'In the same spot, is the air any different, and what would an hour of sun tell you?')],
              [q('Nghi chanh muối sót; chùi 6 miếng: 3 rửa kĩ, 3 không rửa, để cùng chỗ 3 ngày', 'Leftover lemon-salt; clean 6 pieces: 3 rinsed, 3 not, leave same spot 3 days'),
                q('Chỉ đổi đúng bước rửa kĩ hay không rửa trên 6 miếng đồng giống nhau để cùng chỗ 3 ngày sẽ kiểm chứng rõ.', 'Varying only rinsing across 6 matched pieces kept together for 3 days tests the cause directly.'), true]
            ],
            q('Nghi nước chanh pha muối còn sót trên mặt đồng phản ứng tiếp tạo đốm xanh. Người thợ chùi 6 miếng đồng thau giống nhau, 3 miếng rửa kĩ lau khô, 3 miếng không rửa, để cùng chỗ 3 ngày rồi so.',
              'Leftover salted lemon juice likely reacted further to form green spots. Cleaning 6 matched brass pieces—3 rinsed and dried, 3 unrinsed—and keeping them together for 3 days tests this clearly.'),
            { svg: figA1, alt: q('Hai lư đồng: bên trái sáng vàng, bên phải có đốm xanh ngọc, kèm khung dấu hỏi.', 'Two brass urns: left clean gold, right with turquoise-green spots, beside a question mark box.') }),
          mc('c8ld-a2', 'real-world',
            q('Giả sử lớp con muốn biết nước chanh hay giấm làm sạch lớp xỉn mau hơn. Cách so nào công bằng nhất?',
              'Suppose your class wants to know whether lemon juice or vinegar clears tarnish faster. Which test is fairest?'),
            [
              [q('Ngâm một lư to trong giấm nóng còn lau một chìa khoá nhỏ bằng nước chanh lạnh', 'Soak a large urn in warm vinegar while wiping a small key with cold lemon'),
                q('Con đếm thử hai bên khác nhau mấy điều ngoài chanh và giấm?', 'Count how many things differ here besides lemon and vinegar.')],
              [q('6 miếng xỉn như nhau, cùng số giọt, cùng nhiệt độ, không chà, bấm giờ, mỗi loại 3 miếng', '6 matched tarnished pieces, same drops and temp, no rubbing, timed, 3 each'),
                q('Giữ giống miếng đồng, số giọt, nhiệt độ, không chà và lặp 3 miếng mỗi loại giúp so sánh công bằng.', 'Matching pieces, drops, temperature, no rubbing, and 3 pieces per liquid makes the test fair.'), true],
              [q('Nhỏ giấm lên miếng xỉn mỏng và nhỏ nước chanh lên miếng xỉn dày rồi xem bên nào sáng', 'Put vinegar on thin tarnish and lemon juice on thick tarnish to see which clears'),
                q('Nếu bên giấm sạch trước thì nhờ giấm hay nhờ lớp xỉn mỏng hơn?', 'If vinegar clears first, is that the vinegar or the thinner tarnish?')],
              [q('Chà mạnh miếng nhỏ nước chanh bằng bàn chải còn miếng nhỏ giấm chỉ để yên trên khay', 'Scrub the lemon piece with a brush while leaving the vinegar piece still on a tray'),
                q('Nếu bên chanh sạch trước thì nhờ chanh hay nhờ bàn chải?', 'If lemon clears first, is that the lemon or the brush?')]
            ],
            q('Để so công bằng, dùng 6 miếng đồng thau xỉn như nhau, chia mỗi loại 3 miếng, nhỏ cùng số giọt ở cùng nhiệt độ, không chà rồi bấm giờ tới lúc sạch.',
              'A fair comparison uses 6 matched tarnished brass pieces (3 per liquid), equal drops at the same temperature, no rubbing, and times until each clears.'),
            { svg: figA2, alt: q('Miếng đồng với nửa trái chanh và miếng đồng với chai giấm, kèm khung dấu hỏi.', 'Brass strip with half lemon and brass strip with vinegar bottle beside a question mark box.') }),
          {
            id: 'c8ld-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ nói chanh chua mà sạch được thì lấy chai nước tẩy bồn cầu đổ lên lư còn sạch hơn, rồi chạy đi lấy. Con nói gì và làm gì?',
              'Your younger sibling says if sour lemon cleans brass, toilet bowl cleaner will work even better, and runs to grab it. What do you say and do?'),
            figure: { svg: figA3, alt: q('Lư đồng bên cạnh chai tẩy không nhãn hiệu và khung dấu hỏi con nói gì và làm gì.', 'A brass urn next to a plain unlabelled cleaner bottle beside a question mark box.') },
            points: [
              q('Ngăn em ngay, không cho đụng vô chai nước tẩy bồn cầu.', 'Stop your sibling right away from touching the toilet cleaner bottle.'),
              q('Giải thích acid trong đó rất mạnh, làm hại da, mắt và ăn hư cả lư.', 'Explain its strong acid harms skin and eyes and ruins the brass urn.'),
              q('Gọi người lớn cất chai lên cao; không tự trộn chất nào với nhau.', 'Call an adult to put the bottle up high; never mix any substances.')
            ],
            model: q('Em dừng lại, đừng đụng chai nước tẩy bồn cầu! Acid trong đó mạnh hơn nước chanh nhiều, bắn vô da hay mắt rất nguy hiểm và còn làm ăn mòn hư luôn bộ lư đồng. Để mình gọi ba ra cất chai lên cao, rồi tụi mình coi ba chùi lư bằng chanh thôi.',
              'Stop—do not touch the toilet cleaner! Its acid is far stronger than lemon juice, can injure skin and eyes, and will corrode and ruin the brass urn. I will call Dad to put it up high, and we can watch him clean the urn with lemon.'),
            explain: q('Câu trả lời tốt ngăn em chạm chai tẩy rửa, nêu rõ acid mạnh gây hại da, mắt và hư lư, rồi cất xa và gọi người lớn.',
              'A strong answer stops touching the cleaner, explains strong acid harms skin, eyes, and brass, and puts it away while calling an adult.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (làm cùng người lớn): xin 1 chìa khoá cũ màu vàng đã xỉn không còn dùng; chấm vài giọt nước chanh lên một nửa chìa, nửa kia để nguyên; cứ 2 phút nhìn lại một lần, xem 3 lần, kẻ bảng ghi màu hai nửa; rửa chìa bằng nước, lau khô, rửa tay bằng xà bông; viết 2 câu: nửa nào đổi màu và lớp xỉn đã đi đâu.',
          'At-home task (with an adult): ask for 1 old unused tarnished brass-coloured key; dab a few drops of lemon juice on one half and leave the other half bare; check every 2 min for 3 checks, record both halves in a table; rinse and dry the key, wash hands with soap; write 2 sentences: which half changed colour and where the tarnish went.')
      },
      review: {
        cards: [
          { id: 'c8ld-r1', front: q('Đồng thau gồm những kim loại nào và vì sao lư để lâu bị xỉn nâu đen?', 'What metals make up brass and why does an urn tarnish dark brown?'),
            back: q('Đồng thau là đồng (Cu) trộn kẽm (Zn); để lâu trong không khí, đồng gặp oxygen tạo lớp oxide màu nâu đen (2Cu + O₂ → 2CuO).', 'Brass is copper (Cu) mixed with zinc (Zn); in air, copper meets oxygen to form dark copper oxide (2Cu + O₂ → 2CuO).') },
          { id: 'c8ld-r2', front: q('Vì sao nước chanh làm chiếc lư đồng xỉn sáng vàng trở lại?', 'Why does lemon juice make a tarnished brass urn bright gold again?'),
            back: q('Acid trong chanh phản ứng với oxide base của đồng tạo muối tan và nước, cuốn lớp nâu đen đi và để lộ đồng thau vàng sẵn bên dưới.', 'Acid in lemon reacts with copper oxide to form soluble salt and water, removing the dark coat to expose golden brass.') },
          { id: 'c8ld-r3', front: q('Hai con số thật về đồng thau và tốc độ làm sạch lớp xỉn là gì?', 'What are two real numbers about brass and tarnish removal?'),
            back: q('Một loại đồng thau vàng hay gặp có 65% đồng và 35% kẽm; nhúng đồng xu xỉn vô giấm pha muối chỉ khoảng 10 giây đã thấy đổi màu.', 'A common yellow brass is 65% copper and 35% zinc; a dull copper coin dipped in salted vinegar changes colour in ~10 s.') },
          { id: 'c8ld-r4', front: q('Vì sao chùi lư bằng chanh xong phải rửa nước thật sạch rồi lau khô?', 'Why must brass be rinsed well with water and dried after lemon cleaning?'),
            back: q('Để trôi hết muối và acid còn sót trên mặt đồng, giúp bề mặt không bị ăn mòn tiếp hay nổi đốm xanh.', 'To wash off leftover salt and acid so the metal does not corrode further or develop green spots.') },
          { id: 'c8ld-r5', front: q('Cần nhớ nguyên tắc an toàn nào khi chùi đồ đồng bằng nước chanh?', 'What safety rule applies when cleaning brass with lemon juice?'),
            back: q('Làm cùng người lớn, rửa tay sạch sau khi xong; không đụng nước tẩy rửa mạnh và không tự trộn chất nào với nhau.', 'Work with an adult and wash hands afterward; never touch harsh cleaners or mix substances.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
