/* Lesson: b8-water-mimosa — Rau nhút mặc áo phao trắng: để làm gì? /
 * Water mimosa: why the white float?:
 * Bài mở rộng phần Môi trường và các nhân tố sinh thái (KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích]/[tóm tắt]/[đọc phụ đề]/[đọc lời thoại]):
 * - Vườn thực vật Missouri,
 *   https://www.missouribotanicalgarden.org/PlantFinder/PlantFinderDetails.aspx?chr=48&isprofile=0&taxonid=280463
 *   [trích]: cây họ đậu; lớp xốp trắng chứa khí có ở thân nổi trên nước, không có ở thân mọc trên đất;
 *   cây cao tới khoảng 6 inch (~15 cm), thân bò trên nước dài 3–5 foot (~90–150 cm); lá khép khi đụng.
 * - Chính quyền bang Queensland,
 *   https://www.business.qld.gov.au/industries/farms-fishing-forestry/agriculture/biosecurity/plants/invasive/restricted/water-mimosa
 *   [trích]: mọc trên đất thì lá, hoa nhỏ hơn và không có mô nổi; ở Úc rau nhút là cây xâm lấn.
 * - Hei và cộng sự 2021, https://doi.org/10.1002/jsfa.11342 [tóm tắt]: trồng chung trong chậu,
 *   rau nhút lấy được nitrogen từ không khí và chuyển một phần sang lúa, lúa lớn tốt hơn.
 * - Truyền hình Tây Ninh, https://www.youtube.com/watch?v=deLbSDSzup0 [đọc phụ đề, tiếng Việt]:
 *   ruộng rau nhút ở xã An Bình, Tây Ninh (gần 40 ha ruộng lúa kém hiệu quả chuyển sang trồng rau nhút),
 *   lớp xốp trắng giống chiếc phao, thân dưới nước dài 90–150 cm.
 * - Photography in Vietnam, https://www.youtube.com/watch?v=qPc0zVLbtak [đọc lời thoại, tiếng Anh]:
 *   ao rau nhút ở quận 12 và Hóc Môn; dây rau buộc theo hàng; mùa mưa cứ 5–10 ngày cắt một lứa;
 *   lớp xốp giúp cây nổi.
 *
 * Quy ước số liệu: các tình huống thí nghiệm, bài toán 500 m² ở b8nh-p4, bảng 4 mương A–D ở b8nh-p6
 * và các ca ở trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-water-mimosa/lab'].model.draw;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|km|ha|kg|g|m²|giờ|ngày|tuần|tháng|câu|khúc|lứa|ao|mương|chậu|cây|ngọn|viên)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|m|km|ha|kg|g|m²|hours?|days?|weeks?|months?|cases?|stems?|cuts?|ponds?|ditches|pots?|plants?|shoots?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b',
    SKY = '#e0f2fe', SURF = '#0284c7', BLUE = '#1d4ed8',
    GREEN = '#15803d', SOIL = '#a16207',
    FLOAT = '#ffffff', FLOAT_LINE = '#94a3b8', RED = '#dc2626', AMBER = '#d97706';

  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function box(x, y, w, h, fill, stroke) { return D.rect(x, y, w, h, fill || '#ffffff', stroke || LINE, 1.8, 10); }

  /* ---------- Figures (every text size >= 20, checked by rule 91) ---------- */
  var figHook = card(
    D.rect(16, 16, 208, 144, SKY, LINE, 2, 10) +
    D.waterBox(18, 86, 204, 72) +
    D.mimosaStem(40, 202, 86, { s: 0.9 }) +
    S.arrow(230, 88, 260, 88, SURF, 5) +
    D.rect(266, 24, 118, 128, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(325, 102, '?', RED, 40) +
    lab(110, 198, 'áo xốp trắng', 'white float', BLUE) +
    lab(300, 198, 'để làm gì?', 'what for?', RED),
    236
  );

  var figChain1a = card(
    D.rect(16, 16, 368, 148, SKY, LINE, 2, 10) +
    D.waterBox(18, 88, 364, 74) +
    D.mimosaStem(38, 214, 88, { s: 0.9 }) +
    D.dot(316, 88, 42, FLOAT, FLOAT_LINE) +
    D.dot(316, 88, 14, GREEN, LINE) +
    D.dot(294, 74, 5, SKY, SURF) + D.dot(336, 72, 5, SKY, SURF) +
    D.dot(296, 102, 5, SKY, SURF) + D.dot(338, 100, 5, SKY, SURF) +
    D.dot(316, 60, 5, SKY, SURF) + D.dot(316, 116, 5, SKY, SURF) +
    lab(200, 204, 'khoang nhỏ chứa khí', 'tiny air chambers', BLUE),
    244
  );

  var figChain1b = card(
    D.rect(16, 16, 368, 148, SKY, LINE, 2, 10) +
    D.sunIcon(56, 48, 12) +
    D.waterBox(18, 92, 364, 70) +
    D.mimosaStem(76, 324, 92, { s: 0.95 }) +
    S.arrow(200, 148, 200, 110, GREEN, 4.8) +
    lab(200, 204, 'nâng thân đón nắng', 'lifts leaves to sun', GREEN),
    244
  );

  var figChain1c = card(
    D.rect(16, 16, 368, 148, '#f8fafc', LINE, 2, 10) +
    D.waterBox(18, 84, 364, 78) +
    D.mimosaStem(54, 346, 84, { s: 0.95 }) +
    S.arrow(128, 36, 128, 68, BLUE, 3.6) +
    S.arrow(272, 148, 272, 114, SOIL, 3.6) +
    lab(108, 204, 'áo xốp thân', 'stem float', BLUE) +
    lab(292, 204, 'chùm rễ đốt', 'node roots', SOIL),
    244
  );

  var figRealNum = card(
    lab(200, 28, 'Vài con số thật', 'Real numbers', INK, 22) +
    box(8, 62, 384, 58, '#ffffff', BLUE) +
    lab(200, 86, 'Cao ~15 cm, bò 90–150 cm', 'Height ~15 cm, 90–150 cm', BLUE, 22) +
    box(8, 132, 384, 58, '#ffffff', GREEN) +
    lab(200, 154, 'An Bình, Tây Ninh: ~40 ha', 'An Binh, Tay Ninh: ~40 ha', GREEN, 22),
    208
  );

  var figChain2a = card(
    D.rect(16, 16, 368, 148, SKY, LINE, 2, 10) +
    D.waterBox(18, 88, 364, 74) +
    D.mimosaStem(40, 186, 88, { s: 0.85 }) +
    D.mimosaStem(214, 360, 88, { s: 0.85 }) +
    D.path('M40,88 H360', AMBER, 2.2, ' stroke-dasharray="6 4"') +
    lab(200, 204, 'buộc hàng, 5–10 ngày cắt', 'tied rows, cut 5–10 d', BLUE),
    244
  );

  var figChain2b = card(
    D.rect(16, 16, 368, 148, '#f8fafc', LINE, 2, 10) +
    D.waterBox(18, 88, 364, 74) +
    D.mimosaStem(42, 174, 88, { s: 0.82, roots: true, nodules: true }) +
    D.mimosaStem(210, 358, 88, { s: 0.82, folded: true }) +
    lab(108, 204, 'nốt hồng rễ', 'pink nodules', BLUE) +
    lab(292, 204, 'đụng lá khép', 'touch folds', GREEN),
    244
  );

  var figC1 = card(
    D.rect(16, 16, 214, 146, SKY, LINE, 2, 10) +
    D.soilBank(18, 88, 92, 72) +
    D.waterBox(110, 88, 118, 72) +
    D.mimosaStem(28, 102, 82, { floatOn: false, s: 0.65 }) +
    D.mimosaStem(118, 218, 88, { floatOn: true, s: 0.72 }) +
    D.rect(246, 30, 138, 118, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 102, '?', RED, 38) +
    lab(200, 202, 'trên bờ và mặt nước?', 'bank vs water?', BLUE),
    242
  );

  var figC2 = card(
    D.rect(16, 16, 214, 146, '#ffffff', LINE, 2, 10) +
    D.basin(26, 62, 88, 82, '#0284c7') +
    D.mimosaStem(38, 102, 82, { s: 0.5 }) +
    D.basin(130, 44, 88, 100, '#0284c7') +
    D.mimosaStem(142, 206, 64, { s: 0.5 }) +
    D.rect(246, 30, 138, 118, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 102, '?', RED, 38) +
    lab(200, 202, 'thử mực nước sao?', 'fair depth test?', BLUE),
    242
  );

  var figP1 = card(
    D.rect(16, 16, 214, 146, '#ffffff', LINE, 2, 10) +
    D.waterBox(24, 106, 88, 46) +
    D.path('M48,128 Q44,90 40,64 M68,128 Q68,86 68,58 M88,128 Q92,90 96,64', '#84cc16', 3, ' stroke-linecap="round"') +
    D.path('M122,24 V154', SLATE, 1.6, ' stroke-dasharray="4 3"') +
    D.waterBox(132, 106, 90, 46) +
    D.path('M148,128 Q144,82 140,48 M166,128 Q166,76 166,44 M184,128 Q188,82 192,48', GREEN, 3.4, ' stroke-linecap="round"') +
    D.mimosaStem(176, 216, 106, { s: 0.48, nodules: true, leaves: false }) +
    D.rect(246, 30, 138, 118, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 102, '?', RED, 38) +
    lab(200, 202, 'sao lúa thùng 2 xanh?', 'why greener rice?', BLUE),
    242
  );

  var figP2 = card(
    D.rect(16, 16, 214, 146, '#ffffff', LINE, 2, 10) +
    D.waterBox(24, 92, 90, 58) +
    D.mimosaStem(32, 106, 92, { floatOn: true, s: 0.52 }) +
    D.path('M122,24 V154', SLATE, 1.6, ' stroke-dasharray="4 3"') +
    D.waterBox(130, 92, 92, 58) +
    D.mimosaStem(138, 214, 92, { floatOn: false, s: 0.52 }) +
    D.rect(246, 30, 138, 118, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 102, '?', RED, 38) +
    lab(200, 202, 'tuột áo: nổi cao hơn?', 'peeled: higher?', RED),
    242
  );

  var figP3 = card(
    D.rect(16, 16, 214, 146, SKY, LINE, 2, 10) +
    D.waterBox(18, 92, 210, 68) +
    D.oval(60, 84, 30, 14, '#166534', LINE) +
    D.oval(122, 82, 34, 16, '#15803d', LINE) +
    D.oval(184, 84, 30, 14, '#166534', LINE) +
    D.mimosaStem(58, 188, 116, { s: 0.62, yellow: true }) +
    D.rect(246, 30, 138, 118, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 102, '?', RED, 38) +
    lab(200, 202, 'phủ kín 1 tháng: sao?', 'covered 1 mo: next?', RED),
    242
  );

  var figP4 = card(
    D.rect(8, 14, 186, 64, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(101, 40, '500 m²', '500 m²', BLUE) +
    D.rect(206, 14, 186, 64, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(299, 40, '0,6 kg/m²', '0.6 kg/m²', GREEN) +
    D.rect(8, 88, 186, 64, '#f1f5f9', SLATE, 2, 10, ' class="p4-tile"') +
    lab(101, 114, '14 ngày/lứa', '14 d / cut', SLATE) +
    D.rect(206, 88, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(299, 114, '56 ngày', '56 days', AMBER) +
    D.rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'tổng bao nhiêu kg?', 'total kg?', RED),
    274
  );

  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356], s = '';
    xs.forEach(function (cx, i) {
      s += D.rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += S.arrow(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  var figP6 = (function () {
    var rows = [
      ['A', '60 cm', '2 giờ', '2 hrs'],
      ['B', '5 cm', '8 giờ', '8 hrs'],
      ['C', '45 cm', '7 giờ', '7 hrs'],
      ['D', '10 cm', '3 giờ', '3 hrs']
    ];
    var s = D.rect(8, 12, 384, 54, '#e2e8f0', LINE, 1.5, 6) +
      lab(64, 36, 'Mương', 'Ditch', INK, 22) +
      lab(190, 36, 'Nước sâu', 'Depth', BLUE, 22) +
      lab(324, 36, 'Nắng', 'Sun', AMBER, 22);
    rows.forEach(function (r, i) {
      var y0 = 72 + 58 * i;
      s += D.rect(8, y0, 384, 52, '#ffffff', '#cbd5e1', 1.4, 6) +
        same(64, y0 + 34, r[0], INK, 22) +
        same(190, y0 + 34, r[1], INK, 22) +
        lab(324, y0 + 22, r[2], r[3], INK, 22);
    });
    return card(s + lab(200, 336, 'sâu >= 30 cm, nắng >= 6 giờ?', 'depth >= 30, sun >= 6?', BLUE, 22), 374);
  })();

  var figA1 = card(
    D.rect(16, 16, 214, 146, '#ffffff', LINE, 2, 10) +
    D.waterBox(24, 88, 90, 62) +
    D.mimosaStem(32, 106, 88, { s: 0.48, leaves: false }) +
    D.oval(64, 126, 14, 6, '#64748b', INK) + D.poly('78,126 88,120 88,132', '#64748b', INK, 1) +
    D.path('M122,24 V154', SLATE, 1.6, ' stroke-dasharray="4 3"') +
    D.waterBox(130, 88, 92, 62) +
    D.mimosaStem(138, 214, 88, { s: 0.54 }) +
    D.rect(246, 30, 138, 118, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 102, '?', RED, 38) +
    lab(200, 202, 'thử nghi cá ăn ngọn?', 'test fish theory?', BLUE),
    242
  );

  var figA2 = card(
    D.rect(16, 16, 214, 146, '#ffffff', LINE, 2, 10) +
    D.waterBox(24, 92, 90, 58) +
    D.mimosaStem(34, 106, 92, { s: 0.5 }) +
    D.path('M122,24 V154', SLATE, 1.6, ' stroke-dasharray="4 3"') +
    D.waterBox(130, 92, 92, 58) +
    D.mimosaStem(140, 212, 92, { s: 0.5 }) +
    D.rect(246, 30, 138, 118, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 102, '?', RED, 38) +
    lab(200, 202, 'non hay già nâng hơn?', 'young vs older lift?', BLUE),
    242
  );

  var figA3 = card(
    D.rect(16, 16, 214, 146, '#f8fafc', LINE, 2, 10) +
    D.soilBank(18, 92, 64, 68) +
    D.waterBox(82, 92, 146, 68) +
    D.mimosaStem(104, 214, 92, { s: 0.68 }) +
    D.rect(246, 30, 138, 118, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 102, '?', RED, 38) +
    lab(200, 202, 'ôm bó rau lội ao?', 'wade with bundle?', INK),
    242
  );

  var figSummary = card(
    D.rect(16, 18, 168, 104, SKY, LINE, 2, 10) +
    D.waterBox(18, 72, 164, 48) +
    D.mimosaStem(36, 164, 72, { s: 0.72 }) +
    D.rect(216, 18, 168, 104, '#f8fafc', LINE, 2, 10) +
    D.waterBox(218, 72, 164, 48) +
    D.mimosaStem(236, 364, 72, { s: 0.72, nodules: true }) +
    D.path('M200,136 V260', '#cbd5e1', 2) +
    lab(100, 166, 'áo xốp khí', 'airy float', BLUE, 22) +
    lab(300, 166, 'nước, nắng', 'water, sun', GREEN, 22) +
    lab(100, 224, 'đốt có rễ', 'node roots', AMBER, 22) +
    lab(300, 224, 'đừng tự lội', 'never wade', RED, 22),
    270
  );

  var alt1a = q('Mặt cắt phóng to lớp mô xốp trắng có nhiều khoang nhỏ chứa khí quanh thân xanh.', 'Close-up of white spongy tissue with tiny air chambers around the green stem.');
  var alt1c = q('Lớp áo xốp bọc dọc thân tách biệt với chùm rễ nâu mọc ở các đốt thân.', 'White float wrapping the stem, separate from brown root tufts at the nodes.');
  var alt2a = q('Dây rau nhút buộc thành hàng trên mặt ao trồng.', 'Water mimosa stems tied in rows on a pond.');
  var alt2b = q('Chùm rễ có nốt nhỏ màu hồng và lá kép khép lại khi chạm nhẹ.', 'Root tuft with tiny pink nodules and leaflets folding on light touch.');

  /* ---------- Questions ---------- */
  var Q_C1 = {
    id: 'b8nh-c1', type: 'mcq', kind: 'explain',
    prompt: q(
      'Giả sử một gốc rau nhút sát mép ao có nhánh bò ra mặt nước mang xốp trắng dày, nhánh lên bờ đất ẩm lại cọng trơn. Vì sao hai nhánh khác nhau?',
      'Suppose a pond-edge water mimosa sends a branch onto water with a thick white float and one onto moist soil with a smooth stem. Why do they differ?'
    ),
    figure: { svg: figC1, alt: q('Nhánh rau nhút trên bờ đất ẩm và nhánh trên mặt nước kèm khung dấu hỏi.', 'Water mimosa branches on moist soil and water beside a question mark.') },
    options: [
      {
        text: q('Nhánh lên bờ đất bị côn trùng gặm mất lớp xốp trắng còn nhánh dưới nước không bị.', 'Insects chewed the white float off the bank branch while the water branch stayed whole.'),
        feedback: q('Nếu bị gặm thì phải còn vết cắn. Đề có tả vết nào trên cọng trơn không?', 'Chewing would leave bite marks. Does the question describe any on the smooth stem?')
      },
      {
        text: q('Nhánh lên bờ đất thuộc một loài cây khác mọc chen sát vào gốc rau nhút mép ao.', 'The bank branch belongs to another plant species growing beside the water mimosa.'),
        feedback: q('Con đọc lại đề: hai nhánh mọc ra từ mấy gốc?', 'Reread the question: how many plants do the two branches grow from?')
      },
      {
        text: q('Môi trường nước làm mô xốp phát triển để thân nổi, còn trên bờ có đất đỡ thân rồi.', 'Water makes the spongy tissue grow so the stem floats; on the bank the soil already holds it up.'),
        correct: true,
        feedback: q('Môi trường sống quyết định mô xốp: ngập nước mới tạo phao nổi, lên đất thì không.', 'Habitat guides the float: water stems grow spongy tissue, soil-supported stems do not.')
      },
      {
        text: q('Nước ao làm phai màu xanh của thân thành màu trắng, còn trên bờ thân giữ màu xanh.', 'Pond water bleached the green stem white, while on the soil bank it stayed green.'),
        feedback: q('Lớp trắng nằm ở đâu: trong màu của thân xanh, hay bọc bên ngoài thân?', 'Where is the white layer: in the color of the green stem, or wrapped around it?')
      }
    ],
    explain: q(
      'Ở rau nhút, mô xốp chứa khí chỉ phát triển trên thân nổi ở môi trường nước. Nhánh bò lên bờ đất ẩm đã có mặt đất nâng đỡ nên thân trơn và không tạo lớp xốp trắng.',
      'In water mimosa, air-filled spongy tissue grows on stems floating in water. Branches on moist soil already have ground support, so they stay smooth without the white float.'
    )
  };

  var Q_C2 = {
    id: 'b8nh-c2', type: 'mcq', kind: 'real-world',
    prompt: q(
      'Giả sử con muốn thử nước sâu hơn có làm lớp xốp trắng của rau nhút dày hơn không. Cách làm nào công bằng nhất?',
      'Suppose you want to test if deeper water makes water mimosa’s white float thicker. Which plan is fairest?'
    ),
    figure: { svg: figC2, alt: q('Hai chậu rau nhút mực nước khác nhau kèm khung dấu hỏi.', 'Two water mimosa pots with different depths beside a question mark.') },
    options: [
      {
        text: q('Trồng nhiều chậu cùng giống, đất, nắng, chỉ đổi mực nước, đo đoạn mới mọc sau 3 tuần.', 'Use several pots with same stock, soil and sun, vary depth only, measure new stems at 3 weeks.'),
        correct: true,
        feedback: q('Giữ giống nhau các nhân tố khác và đo đoạn mới mọc sau 3 tuần giúp so sánh công bằng.', 'Holding other factors equal and measuring new growth after 3 weeks makes a fair test.')
      },
      {
        text: q('Đặt một chậu nước sâu ngoài nắng gắt và một chậu nước cạn trong bóng râm rồi đo ngày mai.', 'Put one deep pot in bright sun and one shallow pot in shade, then measure the next day.'),
        feedback: q('Hai chậu khác cả mực nước lẫn nắng, rồi đo ngay hôm sau, con biết chắc do đâu không?', 'The pots differ in both depth and sun and are measured next day. Can you be sure of the cause?')
      },
      {
        text: q('Đo lớp xốp sẵn có ở thân cũ ngay khi vừa đổ thêm nước sâu vào một chậu duy nhất.', 'Measure the old stem’s existing float right after pouring deeper water into one pot.'),
        feedback: q('Lớp xốp ở thân cũ có từ trước hay sau khi con đổ thêm nước?', 'Did the sponge on the old stem form before or after you added water?')
      },
      {
        text: q('So một ao sâu ở xã khác với một chậu cạn trên sân nhà rồi ước chừng bằng mắt thường.', 'Compare a deep pond in another town with a shallow home pot just by eyeballing them.'),
        feedback: q('Ao và chậu còn khác nhau những gì ngoài mực nước? Ước chừng bằng mắt có đủ chắc không?', 'What else differs between the pond and the pot besides depth? Is judging by eye sure enough?')
      }
    ],
    explain: q(
      'Thí nghiệm công bằng chỉ đổi một nhân tố là mực nước, giữ nguyên giống, đất và nắng ở nhiều chậu. Sau 3 tuần đo bề dày lớp xốp ở đoạn mới mọc mới thấy đúng ảnh hưởng của độ sâu.',
      'A fair test changes only water depth while keeping stock, soil and sun equal across pots. Measuring float thickness on newly grown stems after 3 weeks shows depth’s true effect.'
    )
  };

  var Q_P1 = {
    id: 'b8nh-p1', type: 'mcq', kind: 'connect',
    prompt: q(
      'Giả sử trồng lúa trong hai thùng bón ít phân như nhau, thùng 2 thả thêm rau nhút. Vài tuần sau lúa thùng 2 xanh tốt hơn. Vì sao?',
      'Suppose rice grows in two low-fertiliser tubs, with water mimosa added to Tub 2. After a few weeks, Tub 2 rice is greener. Why?'
    ),
    figure: { svg: figP1, alt: q('Hai thùng lúa: thùng 1 chỉ có lúa, thùng 2 có thêm rau nhút, bên phải là khung dấu hỏi.', 'Two rice tubs: Tub 1 rice only, Tub 2 with water mimosa, beside a question mark.') },
    options: [
      {
        text: q('Áo xốp trắng của rau nhút tan hết vào nước biến thành phân hoá học nuôi trực tiếp cây lúa.', 'Water mimosa’s white float dissolves completely into water to act as chemical fertiliser.'),
        feedback: q('Lớp xốp chứa đầy thứ gì? Thứ ấy có thể tan ra thành phân bón không?', 'What fills the spongy layer? Could that turn into fertilizer?')
      },
      {
        text: q('Nốt rễ rau nhút có vi khuẩn lấy nitrogen từ không khí, một phần đạm tới được cây lúa.', 'Root-nodule bacteria fix nitrogen from air, and part of that nitrogen reaches the rice.'),
        correct: true,
        feedback: q('Quan hệ cộng sinh ở nốt rễ rau nhút bổ sung nguồn đạm tự nhiên, giúp lúa lớn tốt hơn.', 'Symbiosis in root nodules adds natural nitrogen that helps companion rice grow better.')
      },
      {
        text: q('Lá rau nhút khép lại khi đụng giúp thổi thêm nhiều khí carbon dioxide xuống rễ cây lúa.', 'Water mimosa leaflets folding on touch blow extra carbon dioxide down to the rice roots.'),
        feedback: q('Lá khép vì bị đụng. Cử động nhỏ ấy có bơm khí xuống rễ lúa được không?', 'Leaves fold because they are touched. Could such a small motion pump gas down to rice roots?')
      },
      {
        text: q('Thân rau nhút che kín hết ánh nắng chiếu xuống thùng 2 nên cây lúa đỡ bị cháy lá hơn.', 'Water mimosa stems block all sunlight in Tub 2 so rice leaves avoid getting sunburned.'),
        feedback: q('Lúa bị che hết nắng thì xanh tốt lên hay yếu đi?', 'If all its sunlight is blocked, does rice grow greener or weaker?')
      }
    ],
    explain: q(
      'Rau nhút thuộc họ đậu, trên rễ có nốt chứa vi khuẩn cộng sinh lấy được nitrogen từ không khí. Khi trồng chung trong thùng ít phân, một phần đạm chuyển sang được cho lúa nên lúa xanh tốt hơn.',
      'As a bean-family plant, water mimosa hosts symbiotic root-nodule bacteria that fix nitrogen from air. Grown together in low-fertiliser tubs, some nitrogen reaches the rice, making it greener.'
    )
  };

  var Q_P2 = {
    id: 'b8nh-p2', type: 'mcq', kind: 'find-error',
    prompt: q(
      'Bạn Khôi nói: "Tuột hết áo trắng cho cọng rau nhẹ đi rồi thả lại ao, cây sẽ nổi cao hơn và mau lớn." Nhận xét nào chỉ đúng chỗ sai của Khôi?',
      'Khoi says: "Peel off the white coat so the stem gets lighter, toss it back, and it will float higher and grow faster." Which critique spots his error?'
    ),
    figure: { svg: figP2, alt: q('Cọng rau còn áo xốp và cọng đã tuột áo xốp cạnh khung dấu hỏi.', 'Stem with float and peeled stem beside a question mark.') },
    options: [
      {
        text: q('Khôi nói đúng vì bỏ lớp áo xốp chắc chắn làm cọng rau nhẹ đi và nổi cao hơn nhiều.', 'Khoi is right because removing the white coat lowers stem weight so it floats higher.'),
        feedback: q('Nhẹ đi một chút thì con còn mất thứ gì nằm trong lớp áo ấy?', 'You lose a little weight, but what else inside that coat do you lose?')
      },
      {
        text: q('Khôi sai vì lớp áo trắng đó chính là chùm rễ hút nước, tuột đi thì cây khô héo ngay.', 'Khoi is wrong because the white coat is the roots, so peeling dries the plant out fast.'),
        feedback: q('Con nhớ lại phần giảng: rễ rau nhút mọc ở đâu và có màu gì?', 'Think back to the lesson: where do the roots grow and what color are they?')
      },
      {
        text: q('Khôi sai vì lớp áo trắng chứa chất độc, chạm tay vào sẽ làm lá rau vàng rụng hết ngay.', 'Khoi is wrong because the white coat is poisonous, so touching it makes all leaves drop.'),
        feedback: q('Người ta bán và nấu rau nhút hằng ngày. Có dấu hiệu nào cho thấy lớp áo ấy độc không?', 'People sell and cook this vegetable daily. Is there any sign that the coat is poisonous?')
      },
      {
        text: q('Khôi sai vì lớp xốp chứa khí mới nâng cọng rau; tuột đi dễ chìm làm lá thiếu sáng.', 'Khoi is wrong because the airy coat lifts the stem; peeling sinks it so leaves lack sun.'),
        correct: true,
        feedback: q('Khoang khí trong áo xốp giúp cọng rau nổi; mất nó thân dễ chìm, lá khó quang hợp.', 'Air chambers in the float keep stems afloat; without it the stem sinks and loses light.')
      }
    ],
    explain: q(
      'Lớp áo xốp trắng chứa nhiều khoang khí giúp khối lượng riêng trung bình của cọng rau nhỏ hơn nước nên nổi được. Tuột lớp xốp đi thì mất phao nâng, cọng rau dễ chìm làm lá thiếu nắng quang hợp.',
      'The white spongy coat holds air chambers that keep average density below water. Peeling it off removes the float, so the stem sinks easily and leaves miss sunlight for photosynthesis.'
    )
  };

  var Q_P3 = {
    id: 'b8nh-p3', type: 'mcq', kind: 'what-if',
    prompt: q(
      'Giả sử lục bình trôi vào phủ kín mặt ao rau nhút suốt một tháng mà không ai vớt ra. Chuyện gì dễ xảy ra với rau nhút trong ao?',
      'Suppose water hyacinth drifts in and covers a water mimosa pond completely for a month without removal. What likely happens to the water mimosa?'
    ),
    figure: { svg: figP3, alt: q('Lục bình phủ kín mặt ao trên rau nhút kèm khung dấu hỏi.', 'Water hyacinth covering water mimosa beside a question mark.') },
    options: [
      {
        text: q('Hai loài cạnh tranh ánh sáng và chỗ trên nước; rau nhút bị che nên ít ngọn, lá vàng.', 'Both compete for light and surface space; shaded water mimosa puts out few yellow shoots.'),
        correct: true,
        feedback: q('Cạnh tranh trên mặt ao khiến rau nhút thiếu ánh nắng quang hợp, ngọn ngắn và lá vàng.', 'Surface competition starves water mimosa of sunlight, slowing shoots and yellowing leaves.')
      },
      {
        text: q('Rau nhút được che mát suốt tháng nên không mất nước, thân mập gấp đôi và nhiều ngọn hơn.', 'Shaded all month, water mimosa saves water, grows twice as thick and sprouts more shoots.'),
        feedback: q('Rau nằm ngay trên mặt ao thì có thiếu nước không? Thứ gì mới bị lục bình lấy mất?', 'Is a plant lying on a pond short of water? What does the water hyacinth really take away?')
      },
      {
        text: q('Lục bình truyền hết không khí trong phao sang cho rau nhút nên cả hai cùng lớn nhanh hơn.', 'Water hyacinth passes air from its floats to water mimosa so both species grow faster.'),
        feedback: q('Hai cây riêng biệt có ống nào nối để truyền khí cho nhau không?', 'Do two separate plants have any tube joining them to pass air across?')
      },
      {
        text: q('Rau nhút tự bỏ áo xốp rồi chui sâu xuống bùn đáy ao sống hoàn toàn không cần ánh nắng.', 'Water mimosa sheds its float and burrows into bottom mud to live without any sunlight.'),
        feedback: q('Cây xanh nằm dưới bùn tối thì lấy gì để quang hợp?', 'What could a green plant use for photosynthesis down in dark mud?')
      }
    ],
    explain: q(
      'Rau nhút và lục bình cùng sống nổi trên mặt nước nên cạnh tranh ánh sáng và không gian trong quần xã ao. Bị che kín suốt một tháng, rau nhút thiếu nắng quang hợp nên lá vàng và ra ít ngọn.',
      'Water mimosa and water hyacinth share the pond surface and compete for sunlight and space. Covered for a month, water mimosa cannot photosynthesise well, so leaves yellow and shoots dwindle.'
    )
  };

  var Q_P4 = {
    id: 'b8nh-p4', type: 'numeric', kind: 'compute',
    prompt: q(
      'Giả sử một ruộng rau nhút rộng 500 m², mỗi lứa cắt được 0,6 kg mỗi m², và cứ 14 ngày cắt một lứa. Trong 56 ngày cắt được bao nhiêu kg rau nhút?',
      'Suppose a 500 m² water mimosa pond yields 0.6 kg per m² each cut, harvested every 14 days. How many kg are harvested in 56 days?'
    ),
    figure: { svg: figP4, alt: q('Bốn ô số liệu thu hoạch rau nhút giả sử: 500 m², 0,6 kg/m², 14 ngày mỗi lứa, trong 56 ngày và ô dấu hỏi.', 'Four supposed harvest tiles: 500 m², 0.6 kg/m², 14 days per cut, in 56 days, plus a question mark.') },
    answer: 1200,
    tolerance: 0,
    unit: q('kg', 'kg'),
    commonErrors: [
      { value: 300, feedback: q('300 kg là của mấy lứa cắt? Trong 56 ngày có bao nhiêu lứa như vậy?', 'How many cuts does 300 kg stand for? How many such cuts fit in 56 days?') },
      { value: 75, feedback: q('75 kg còn ít hơn cả một lứa cắt. Cắt nhiều lứa thì tổng phải lớn hơn hay nhỏ hơn?', '75 kg is less than a single cut. Should several cuts add up to more or less than one?') },
      { value: 16800, feedback: q('Có phải ngày nào cũng cắt rau không? Con đọc lại xem mấy ngày mới cắt một lần.', 'Is the vegetable cut every day? Reread: how many days pass between cuts?') }
    ],
    hint: q('Đề cho hai con số về ngày. Con dùng chúng để tìm ra số gì trước đã?', 'The question gives two numbers of days. What should you find from them first?'),
    wrongFeedback: q('Con thử hỏi: mỗi lần cắt được bao nhiêu, và cắt tất cả mấy lần?', 'Ask yourself: how much comes from each cut, and how many cuts are there in all?'),
    explain: q(
      'Một lứa cắt được 500 × 0,6 = 300 kg. Trong 56 ngày có 56 : 14 = 4 lứa cắt, nên tổng sản lượng là 300 × 4 = 1 200 kg.',
      'One cut yields 500 × 0.6 = 300 kg. In 56 days there are 56 ÷ 14 = 4 cuts, giving 300 × 4 = 1,200 kg in total.'
    )
  };

  var Q_P5 = {
    id: 'b8nh-p5', type: 'order', kind: 'explain',
    prompt: q(
      'Xếp đúng thứ tự 5 bước từ lúc cắm giống rau nhút tới lúc cắt ngọn đem bán.',
      'Put the 5 steps from planting a water mimosa stem cutting to harvesting shoots in order.'
    ),
    figure: { svg: figP5, alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
    items: [
      { text: q('Cắm đoạn thân giống có đốt rễ xuống lớp bùn nông.', 'Plant a stem cutting with root nodes into shallow mud.') },
      { text: q('Ngọn non mới vươn dài ra khỏi phần gốc đã bám bùn.', 'Fresh shoots grow outward from the rooted base.') },
      { text: q('Quanh đoạn thân mới ngập nước phồng lên lớp xốp trắng.', 'A white spongy float swells around the new water stem.') },
      { text: q('Đoạn thân ấy nổi lên mặt nước để lá xoè đón nắng.', 'That stem floats on the surface so leaves spread in sun.') },
      { text: q('Cắt phần ngọn rau nhút non đem rửa sạch và bán.', 'Cut the tender young water mimosa shoots to wash and sell.') }
    ],
    wrongFeedback: q('Với mỗi bước, con tự hỏi cây phải có bộ phận nào trước thì mới làm tiếp bước sau được?', 'For each step, ask what part must form first before the next step can happen?'),
    hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
    explain: q(
      'Người trồng cắm đoạn thân giống xuống bùn cho bén rễ, ngọn mới vươn ra mặt nước rồi phồng lớp áo xốp trắng để nổi và xoè lá đón nắng, khi ngọn dài mới cắt đem bán.',
      'Growers plant a stem cutting in mud to root; new shoots extend into water, swell with a white float, rise so leaves catch sunlight, and are then cut to sell.'
    )
  };

  var Q_P6 = {
    id: 'b8nh-p6', type: 'mcq', kind: 'real-world',
    prompt: q(
      'Giả sử bảng ghi 4 mương nước sâu 5 tới 60 cm, nắng 2 tới 8 giờ mỗi ngày. Rau nhút cần sâu ít nhất 30 cm và nắng ít nhất 6 giờ. Chọn mương nào?',
      'Suppose the table lists 4 ditches with depth 5 to 60 cm and 2 to 8 hours of sun daily. Water mimosa needs >= 30 cm depth and >= 6 hours of sun. Which ditch?'
    ),
    figure: { svg: figP6, alt: q('Bảng độ sâu nước và số giờ nắng của 4 mương A, B, C, D.', 'Table of water depth and daily sun hours for ditches A, B, C, D.') },
    options: [
      {
        text: q('Mương A, vì có mực nước sâu nhất là 60 cm nên thân rau nhút dễ nổi dài.', 'Ditch A, because it has the deepest water at 60 cm for stems to float long.'),
        feedback: q('Mương A đủ sâu, còn 2 giờ nắng thì đã đạt mức ít nhất 6 giờ chưa?', 'Ditch A is deep enough, but does 2 hours of sun reach the minimum of 6?')
      },
      {
        text: q('Mương B, vì có nhiều nắng nhất là 8 giờ mỗi ngày giúp lá quang hợp mạnh.', 'Ditch B, because it gets the most sun at 8 hours daily for photosynthesis.'),
        feedback: q('Mương B đủ nắng, còn nước sâu 5 cm thì đã đạt mức ít nhất 30 cm chưa?', 'Ditch B has enough sun, but does 5 cm of water reach the minimum of 30 cm?')
      },
      {
        text: q('Mương C, vì nước sâu 45 cm và có 7 giờ nắng, đạt cả hai yêu cầu đặt ra.', 'Ditch C, because 45 cm depth and 7 hours of sun meet both requirements.'),
        correct: true,
        feedback: q('Mương C đạt cả hai điều kiện: 45 cm >= 30 cm và 7 giờ >= 6 giờ mỗi ngày.', 'Ditch C satisfies both limits: 45 cm >= 30 cm and 7 hours >= 6 hours daily.')
      },
      {
        text: q('Mương D, vì nước sâu 10 cm và có 3 giờ nắng nên cây đỡ bị nắng gắt hơn.', 'Ditch D, because 10 cm depth and 3 hours of sun keep the plant cooler.'),
        feedback: q('Con so 10 cm với 30 cm, rồi 3 giờ với 6 giờ: mương D đạt được mức nào?', 'Compare 10 cm with 30 cm, then 3 hours with 6: which limit does ditch D meet?')
      }
    ],
    explain: q(
      'Kiểm tra cả hai điều kiện (sâu >= 30 cm và nắng >= 6 giờ): Mương A thiếu nắng (2 giờ), Mương B quá cạn (5 cm), Mương D thiếu cả hai. Chỉ Mương C (45 cm, 7 giờ) đạt yêu cầu.',
      'Checking both criteria (>= 30 cm depth and >= 6 hours sun): Ditch A lacks sun (2 hrs), Ditch B is too shallow (5 cm), Ditch D fails both. Only Ditch C (45 cm, 7 hrs) meets both.'
    )
  };

  var Q_A1 = {
    id: 'b8nh-a1', type: 'mcq', kind: 'real-world',
    prompt: q(
      'Giả sử hai ao rau nhút sát nhau: ao trái mới thả cá trắm cỏ thì ngọn cụt hết, ao phải không thả thì ngọn dài. Làm sao kiểm tra xem có đúng cá ăn ngọn không?',
      'Suppose two neighbouring ponds grow water mimosa: the left pond with new grass carp has clipped tips, while the right pond without fish has long shoots. How to test if fish eat them?'
    ),
    figure: { svg: figA1, alt: q('Ao trái có cá và ngọn cụt, ao phải không cá và ngọn dài, bên phải là khung dấu hỏi.', 'Left pond with fish and short tips, right pond without fish and long shoots, beside a question mark.') },
    options: [
      {
        text: q('Bón gấp đôi phân cho riêng ao trái rồi chờ xem hai tuần sau ngọn rau có dài ra không.', 'Double fertiliser in the left pond only and check if shoots lengthen in two weeks.'),
        feedback: q('Bón phân rồi ngọn dài ra thì con biết được gì về con cá không?', 'If fertilizer makes the tips longer, does that tell you anything about the fish?')
      },
      {
        text: q('Thay hết nước ở ao phải bằng nước ao trái rồi xem ngọn ở ao phải có bị cụt đi không.', 'Replace the right pond’s water with left pond water to see if its shoots get clipped.'),
        feedback: q('Cách này đang thử nước hay đang thử con cá?', 'Is this testing the water or testing the fish?')
      },
      {
        text: q('Nhổ hết rau nhút ở ao trái mang sang trồng ở ao phải rồi bỏ trống hoàn toàn ao trái.', 'Move all water mimosa from the left pond into the right pond and leave the left empty.'),
        feedback: q('Ao trái bị bỏ trống thì con còn thấy được ngọn rau ở đó có bị cụt không?', 'With the left pond empty, can you still see whether tips there get cut short?')
      },
      {
        text: q('Quây lưới góc ao trái chắn cá, giữ nguyên mọi thứ, hai tuần sau đo ngọn trong và ngoài lưới.', 'Net off a left-pond corner against fish, keep all else equal, compare shoots after two weeks.'),
        correct: true,
        feedback: q('Cùng ao, nước và nắng, chỉ khác có cá hay không; trong lưới dài ra thì đúng do cá ăn.', 'Same pond, water and sun, differing only in fish access; longer netted shoots confirm it.')
      }
    ],
    explain: q(
      'Quây lưới một góc ngay trong ao trái giúp giữ nguyên nước, bùn, nắng và giống rau, chỉ chặn riêng cá trắm cỏ. Sau hai tuần, nếu ngọn trong lưới mọc dài còn ngoài lưới vẫn cụt thì đúng do cá ăn ngọn.',
      'Netting off one corner inside the left pond keeps water, mud, sun and plants identical while blocking only grass carp. If shoots grow long inside the net but stay clipped outside after two weeks, fish caused it.'
    )
  };

  var Q_A2 = {
    id: 'b8nh-a2', type: 'mcq', kind: 'real-world',
    prompt: q(
      'Giả sử con muốn so xem phao ở khúc thân rau nhút non hay thân già nâng được nhiều hơn. Cách đo nào đáng tin cậy nhất?',
      'Suppose you want to compare whether the float on a young or an older water mimosa stem lifts more weight. Which test is most reliable?'
    ),
    figure: { svg: figA2, alt: q('So sánh khúc thân rau nhút non và khúc thân già trong nước kèm khung dấu hỏi.', 'Comparing young and older water mimosa stems in water beside a question mark.') },
    options: [
      {
        text: q('Cắt một khúc non ngắn và một khúc già dài, thả hai chậu khác nhau xem khúc nào chìm.', 'Cut a short young stem and a long older stem, drop them in two basins and watch which sinks.'),
        feedback: q('Hai khúc khác cả độ dài lẫn tuổi, lại chỉ thử một lần, thì con so được gì?', 'The pieces differ in both length and age and are tried once. What can you really compare?')
      },
      {
        text: q('Cắt khúc cùng dài, cùng chậu, gắn từng kim bấm giống nhau tới khi chìm, thử 5 khúc mỗi loại.', 'Use equal lengths in one basin, add identical staples until each sinks, across 5 stems each.'),
        correct: true,
        feedback: q('Cùng chiều dài, cùng chậu nước, vật nặng chuẩn như nhau và lặp 5 khúc mỗi loại giúp đo công bằng.', 'Equal length, same basin, uniform weights and 5 trials per type give a reliable test.')
      },
      {
        text: q('Cân xem khúc thân non hay thân già nặng hơn trên cân bếp rồi suy ra khúc nhẹ nâng khoẻ hơn.', 'Weigh one young and one older piece on a kitchen scale and assume the lighter one lifts more.'),
        feedback: q('Cân trên bếp cho con biết khối lượng. Nó có cho biết khúc nào nâng được nhiều hơn trong nước không?', 'A kitchen scale gives mass. Does it tell which piece lifts more in water?')
      },
      {
        text: q('Bóp dẹp cả hai khúc trên bàn xem khúc nào xẹp nhanh hơn rồi suy ra khúc kia nâng khoẻ hơn.', 'Squash both pieces flat on a table to see which flattens faster and guess the other lifts more.'),
        feedback: q('Bóp bằng tay thì đo được độ cứng hay đo được sức nâng trong nước?', 'Does squeezing by hand measure stiffness or lift in water?')
      }
    ],
    explain: q(
      'Để so sánh công bằng, cắt các khúc thân non và thân già cùng chiều dài, thử trong cùng chậu nước bằng cách gắn từng cây kim bấm giống nhau tới khi vừa chìm và đếm số kim. Lặp lại trên 5 khúc mỗi loại giúp kết quả đáng tin.',
      'For a fair test, cut equal-length young and older stems, float them in one basin, and add identical staples until each just sinks. Repeating across 5 pieces of each type reduces random variation.'
    )
  };

  var Q_A3 = {
    id: 'b8nh-a3', type: 'open', kind: 'explain',
    prompt: q(
      'Em nhỏ thấy rau nhút nổi trên ao nên đòi ôm một bó rau làm phao rồi tự lội ra giữa ao hái. Con sẽ khuyên em thế nào và giải thích vì sao?',
      'A younger child sees water mimosa floating and wants to hug a bundle as a float to wade out and pick more. What do you advise and why?'
    ),
    figure: { svg: figA3, alt: q('Bờ ao và mặt ao có rau nhút nổi trên vùng nước sâu kèm khung dấu hỏi.', 'Pond bank and water mimosa over deep water beside a question mark.') },
    points: [
      q('Không được tự lội ao hay ôm bó rau làm phao vì áo xốp chỉ đủ nâng chính bó rau.', 'Never wade or use a stem bundle as a float; it only lifts itself, not a person.'),
      q('Ao mương có nước sâu và bùn lún rất dễ trượt chân đuối nước.', 'Ponds and ditches have deep water and soft mud, risking drowning.'),
      q('Đứng trên bờ an toàn và nhờ người lớn dùng sào kéo rau vào.', 'Stay safely on the bank and ask an adult to pull stems in with a pole.')
    ],
    model: q(
      'Em không được tự lội xuống ao đâu nhé. Áo xốp trắng chỉ đủ nâng chính bó rau nhút nhẹ, hoàn toàn không nâng nổi người. Dưới ao có nước sâu và bùn lún rất dễ trượt ngã đuối nước. Mình đứng trên bờ, nhờ người lớn dùng sào kéo rau vào là an toàn nhất.',
      'Do not wade into the pond. The white spongy float only holds up the light stems and cannot support a person. Ponds have deep water and soft mud where slipping risks drowning. Stay on the bank and ask an adult to pull stems in with a pole.'
    ),
    explain: q(
      'Câu trả lời tốt nhắc rõ hai lí do an toàn: bó rau nhút chỉ đủ nâng chính nó, không nâng nổi người, và ao mương bùn sâu dễ đuối nước; đồng thời nêu cách an toàn là đứng trên bờ nhờ người lớn dùng sào kéo vào.',
      'A solid answer gives both safety reasons—a bundle only lifts itself, not a person, and muddy ponds risk drowning—plus the safe alternative of staying on the bank and asking an adult to use a pole.'
    )
  };

  /* ---------- Lesson registration ---------- */
  KL.registerLesson({
    id: 'b8-water-mimosa',
    version: 1,
    minutes: 30,
    title: q('Rau nhút mặc áo phao trắng: để làm gì?', 'Water mimosa: why the white float?'),
    summary: q('Bài mở rộng Nhân tố sinh thái: lớp áo xốp trắng giúp dây rau nhút sống trên mặt ao ra sao?', 'Ecological factors extension: how does a white spongy coat help water mimosa live on a pond?'),
    terms: [
      q('rau nhút', 'water mimosa'),
      q('mô xốp chứa khí', 'air-filled spongy tissue'),
      q('môi trường sống', 'habitat'),
      q('nhân tố sinh thái', 'ecological factor'),
      q('thích nghi', 'adaptation'),
      q('quang hợp', 'photosynthesis'),
      q('quần xã', 'community'),
      q('cộng sinh', 'symbiosis'),
      q('cạnh tranh', 'competition'),
      q('khối lượng riêng', 'density')
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'Truyền hình Tây Ninh', verified: '2026-12-31',
        title: q('Ruộng trồng rau nhút ở Tây Ninh', 'Water mimosa fields in Tay Ninh (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=deLbSDSzup0'
      },
      {
        kind: 'video', lang: 'en', source: 'Photography in Vietnam', verified: '2026-12-31',
        title: q('Ao rau nhút giữa Sài Gòn (tiếng Anh)', 'Water mimosa ponds in Ho Chi Minh City'),
        url: 'https://www.youtube.com/watch?v=qPc0zVLbtak'
      }
    ],
    steps: {
      hook: {
        scenario: q(
          'Trên mặt ao, ruộng ngập nước ở Nam Bộ, dây **rau nhút** thường mang một lớp xốp trắng phồng lên bọc quanh thân xanh giống như chiếc áo phao nhỏ.',
          'On ponds and flooded fields in southern Vietnam, creeping **water mimosa** stems often wear a puffy white spongy coat around the green stem like a tiny float.'
        ),
        prompt: q(
          'Theo con, lớp áo xốp trắng bọc quanh thân rau nhút giúp cây làm gì là chính?',
          'What do you think is the main job of the white spongy coat around a water mimosa stem?'
        ),
        figure: { svg: figHook, alt: q('Thân rau nhút nổi trên mặt nước với lớp áo xốp trắng bọc quanh và mũi tên chỉ sang dấu hỏi.', 'Water mimosa stem floating on water with its white spongy coat, arrow pointing to a question mark.') },
        answer: 1,
        options: [
          { text: q('Giữ nước ngọt dự trữ cho những ngày nắng hạn kéo dài', 'Store extra freshwater for long dry spells on the pond') },
          { text: q('Chứa khí giúp thân nổi trên mặt nước để lá đón nắng', 'Hold air so the stem floats and leaves catch sunlight') },
          { text: q('Hút bùn và muối khoáng thay cho toàn bộ chùm rễ dưới nước', 'Absorb mud and minerals instead of all the underwater roots') }
        ],
        reveal: q(
          'Lớp xốp trắng là mô xốp chứa đầy khoang khí nhỏ. Nhờ khoang khí, khối lượng riêng trung bình của cọng rau nhỏ hơn nước nên thân nổi lên mặt ao, đưa lá kép nhỏ lên đón ánh sáng quang hợp.',
          'The white sponge is air-filled tissue packed with tiny chambers. Thanks to that trapped air, the stem’s average density stays below water, lifting the small compound leaves into sunlight for photosynthesis.'
        )
      },
      explore: {
        intro: q(
          'Khúc rau mẫu và các tình huống ở trò 1 đều là giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The sample stem and cases in game 1 are supposed models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'
        ),
        widget: 'b8-water-mimosa/lab',
        tasks: [
          { id: 'b8nh-t1', auto: true, text: q('Mở Khúc rau nổi cao hơn hay thấp hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the stem float higher or lower? Get 4 cases right on the first guess.') },
          { id: 'b8nh-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8nh-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm khúc rau nổi cao hơn, thấp hơn hay vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes make the stem float higher, lower, or stay the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('1. Chiếc áo phao trắng hoạt động thế nào?', '1. How does the white float work?'),
            items: [
              {
                svg: figChain1a, alt: alt1a,
                text: q('Quanh thân xanh là lớp **mô xốp chứa khí** màu trắng gồm nhiều khoang nhỏ chứa không khí.', 'Around the green stem grows white **air-filled spongy tissue** packed with tiny air chambers.')
              },
              {
                svg: figChain1b, alt: q('Thân rau nhút nổi trên mặt nước đưa lá lên đón ánh nắng.', 'Water mimosa stem floating on water lifting leaves toward sunlight.'),
                text: q('Nhờ vậy **khối lượng riêng** trung bình nhỏ hơn nước, thân nổi và lá nhận nắng **quang hợp**.', 'This lowers average **density** below water so stems float and leaves catch sunlight for **photosynthesis**.')
              },
              {
                svg: figChain1c, alt: alt1c,
                text: q('Áo xốp bọc dọc thân, tách biệt hoàn toàn với chùm rễ nâu mọc riêng ở các đốt.', 'The spongy float wraps the stem, completely separate from brown root tufts at each node.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Lớp trắng là nấm mốc bám bẩn? Không. Đó là mô xốp tự nhiên do chính cây rau nhút tạo ra để nổi.', 'Is the white coat mould? No. It is natural spongy tissue grown by water mimosa itself to float.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Áo phao trắng chính là rễ? Không. Rễ mọc thành chùm sợi nâu ở các đốt, còn lớp xốp bọc quanh thân.', 'Is the white float its roots? No. Roots grow as brown tufts at the nodes, while the sponge wraps the stem.')
          },
          { type: 'check', question: Q_C1 },
          {
            type: 'figure',
            svg: figRealNum,
            alt: q('Hai ô số liệu thật: cây cao khoảng 15 cm, thân bò 90 đến 150 cm; xã An Bình, Tây Ninh gần 40 ha.', 'Two real-number cards: height ~15 cm, stems 90-150 cm; An Binh, Tay Ninh nearly 40 ha.')
          },
          {
            type: 'chain',
            title: q('2. Rau nhút sống trong ao và ruộng trồng', '2. Water mimosa in ponds and fields'),
            items: [
              {
                svg: figChain2a, alt: alt2a,
                text: q('Ở Tây Ninh, Hóc Môn, quận 12, nông dân buộc dây rau theo hàng, mùa mưa 5–10 ngày cắt một lứa.', 'In Tay Ninh, Hoc Mon and District 12, growers tie stems in rows, cutting every 5–10 rainy days.')
              },
              {
                svg: figChain2b, alt: alt2b,
                text: q('Rau nhút thuộc họ đậu: lá kép nhỏ khép khi đụng nhẹ, trên rễ có các nốt tròn màu hồng.', 'In the bean family, its tiny leaflets fold when touched and its roots bear pink nodules.')
              }
            ]
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Không tự ý lội ao, mương hái rau một mình vì bùn lún dễ đuối nước. Rau mua về rửa kĩ, việc nấu để người lớn làm.', 'Never wade into ponds or ditches alone due to mud and drowning risk. Wash bought stems well; adults do the cooking.')
          },
          { type: 'check', question: Q_C2 }
        ]
      },
      practice: {
        questions: [Q_P1, Q_P2, Q_P3, Q_P4, Q_P5, Q_P6]
      },
      apply: {
        intro: q(
          'Vận dụng hiểu biết về nhân tố sinh thái và cách làm thí nghiệm công bằng vào các tình huống giả sử quanh ao rau nhút.',
          'Apply what you learned about ecological factors and fair testing to supposed pond scenarios.'
        ),
        questions: [Q_A1, Q_A2, Q_A3],
        mission: q(
          'Nhiệm vụ ở nhà: xin người lớn 1 cọng rau nhút còn lớp trắng; cắt 2 khúc 5 cm, 1 khúc để nguyên, 1 khúc nhờ người lớn tuột lớp trắng; thả thau nước cạn, vẽ khúc nào nổi cao hơn; bóp nhẹ miếng xốp dưới nước coi có bọt không; viết 2 câu nối với cây rau ngoài ao.',
          'Home mission: ask an adult for 1 water mimosa stem with its white coat; cut two 5 cm pieces, leave one intact and ask an adult to peel the other; float both in a shallow basin and draw which floats higher; gently squeeze the sponge underwater to spot bubbles; write 2 sentences linking this to pond plants.'
        )
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hai hình tóm tắt thân rau nhút có áo xốp và nốt rễ hồng cùng bốn ý chính.', 'Two summary scenes of floating stem and pink root nodules with four key points.') },
        keyPoints: [
          { svg: figChain1a, alt: alt1a, text: q('Mô xốp trắng chứa khí giúp thân rau nhút nổi đón nắng quang hợp.', 'White air-filled spongy tissue lifts water mimosa stems into sunlight.') },
          { svg: figChain1c, alt: alt1c, text: q('Lớp xốp là mô của cây bọc thân, không phải nấm mốc hay rễ.', 'The float is stem tissue, neither mould nor roots.') },
          { svg: figChain2a, alt: alt2a, text: q('Mỗi đốt có rễ nên đoạn thân cắt ra mọc thành cây mới.', 'Each node bears roots, so stem cuttings grow into new plants.') },
          { svg: figChain2b, alt: alt2b, text: q('Không tự lội ao mương hái rau; việc hái, nấu để người lớn.', 'Never wade alone into ponds; leave picking and cooking to adults.') }
        ],
        links: [
          { lesson: 'b8-ecological-factors', note: q('Bài này mở rộng bài Môi trường và các nhân tố sinh thái: nước và ánh sáng định hình cấu tạo và nơi sống của rau nhút.', 'Extends Habitats and ecological factors: water and sunlight shape water mimosa’s structure and habitat.') },
          { lesson: 'b8-populations-communities', note: q('Nối với bài Quần thể và quần xã sinh vật: rau nhút có cộng sinh vi khuẩn nốt rễ và cạnh tranh ánh sáng trong quần xã ao.', 'Links to Populations and communities: water mimosa shows root-nodule symbiosis and light competition in ponds.') }
        ]
      },
      review: {
        cards: [
          {
            id: 'b8nh-r1',
            front: q('Lớp xốp trắng trên thân rau nhút là gì và giúp ích gì?', 'What is the white spongy coat on water mimosa and what does it do?'),
            back: q('Là mô xốp chứa nhiều khoang khí của cây, giúp thân nổi trên mặt nước để lá đón ánh sáng quang hợp.', 'It is air-filled plant tissue that keeps the stem floating so leaves catch sunlight for photosynthesis.')
          },
          {
            id: 'b8nh-r2',
            front: q('Vì sao lớp xốp trắng không phải là rễ rau nhút?', 'Why is the white spongy coat not the plant’s roots?'),
            back: q('Rễ mọc thành chùm sợi màu nâu ở các đốt thân, còn lớp xốp trắng bọc quanh thân giữa các đốt.', 'Roots grow as brown tufts at the nodes, while the white sponge wraps the stem between nodes.')
          },
          {
            id: 'b8nh-r3',
            front: q('Thân rau nhút bò lên bờ đất ẩm khác thân nổi trên nước ở điểm nào?', 'How does a water mimosa stem on moist soil differ from one on water?'),
            back: q('Thân trên đất ẩm trơn và không tạo lớp xốp trắng vì đã có mặt đất nâng đỡ.', 'Stems on moist soil stay smooth without the white float because the ground already supports them.')
          },
          {
            id: 'b8nh-r4',
            front: q('Nốt tròn màu hồng trên rễ rau nhút có vai trò gì?', 'What is the role of the tiny pink nodules on water mimosa roots?'),
            back: q('Chứa vi khuẩn sống chung lấy được nitrogen từ không khí, giúp bổ sung nguồn đạm tự nhiên.', 'They host symbiotic bacteria that fix nitrogen from air, adding natural nitrogen.')
          },
          {
            id: 'b8nh-r5',
            front: q('Cần nhớ quy tắc an toàn nào khi gặp rau nhút ngoài ao mương?', 'What safety rule applies to water mimosa in ponds and ditches?'),
            back: q('Không tự ý lội ao, mương hái rau một mình; đứng trên bờ nhờ người lớn và rửa kĩ rau trước khi nấu.', 'Never wade alone into ponds or ditches; stay on the bank, ask an adult and wash stems well.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
