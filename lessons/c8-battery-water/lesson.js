/* Lesson: c8-battery-water — Bình ắc quy cạn nước: sao thợ châm nước cất chứ không châm acid? /
 * A wet battery runs low: why add distilled water, not acid?:
 * Chất lỏng trong bình ắc quy nước là dung dịch sulfuric acid H₂SO₄ loãng: nước là dung môi,
 * acid là chất tan. Khi sạc, một phần nước tách thành khí hydrogen và oxygen (2H₂O → 2H₂ + O₂)
 * thoát ra lỗ thông hơi; trời nóng nước cũng bay hơi. Còn acid thì hầu như ở lại trong bình.
 * Chất tan còn nguyên mà dung môi bớt đi thì nồng độ phần trăm tăng. Châm nước cất trả lại đúng
 * thứ đã mất để nồng độ về mức cũ; dùng nước thường thì chất tan tích tụ làm hại bản cực.
 * An toàn: Không đụng, không mở bình ắc quy. Acid dính da hay mắt: xả nước sạch ít nhất 15 phút,
 * kêu người lớn, gọi 115 hoặc 113. Bài mở rộng của phần Dung dịch và nồng độ, KHTN 8.
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng;
 * bỏ tiền tố giao thức với liên kết ngoài YouTube theo quy định công cụ):
 * - John Deere (sổ tay bảo trì bình ắc quy), manuals.deere.com/cceomview/OMM135735_E9/Output/OMM135735_E99.html [trích]:
 *   bình sạc đầy có chừng 33,9% sulfuric acid theo khối lượng; mực dung dịch thấp nhất là 3 mm trên bản cực;
 *   châm quá đầy thì dung dịch trào ra lỗ thông hơi, gây ăn mòn.
 * - Crown Battery, crownbattery.com/news/watering-your-lead-acid-battery-the-basics?hs_amp=true [trích]:
 *   khi sạc, nước biến thành khí hydrogen và oxygen; bình chỉ hao nước, không hao acid; nước máy có khoáng hại bình.
 * - Rolls Battery, dcbattery.com/rollssurrette_battery_manual.pdf [trích]:
 *   châm bình chỉ dùng nước cất; khi lỡ làm đổ dung dịch mới dùng dung dịch acid pha sẵn để bù.
 * - EnerSys, enersys.com/493bb4/globalassets/documents/product-documentation/_enersys/amer/us-fl-iom-aa-0916.pdf [trích]:
 *   mực dung dịch tụt dần vì nước tách thành hydrogen và oxygen khi sạc và vì bay hơi.
 * - An toàn: MedlinePlus, medlineplus.gov/ency/article/002492.htm [trích] (xả nước ít nhất 15 phút);
 *   CCOHS, ccohs.ca/oshanswers/safety_haz/garages/batteries.html [trích] (găng, kính, chỗ thoáng); QĐ 1166/QĐ-TTg (115/113).
 * - Video YouTube (xác minh 2027-01-01): Dr. Pin (https://www.youtube.com/watch?v=c75_rBWRZJw) và
 *   Skill Lync (https://www.youtube.com/watch?v=EuCFSfADnjI).
 *
 * Lưu ý số liệu và phạm vi: dùng thuật ngữ hoá học lớp 8, không dùng từ ngoài lớp 8. Mọi tình huống,
 * bảng bốn can nước và số liệu trong câu hỏi (xe tải bị lật, thử 10 bình nước cất với nước máy,
 * hồ cá biển, bạn Khoa nước suối, châm quá đầy, ngăn 400 g acid 35% mất 50 g nước, bảng A/B/C/D,
 * một ngăn cạn mau, nút X và Y, banh lăn vô góc bình) cùng các ca trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-battery-water/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, poly = D.poly,
    batteryBox = D.batteryBox, waterJug = D.waterJug;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    LINE = '#334155', SURF = '#0284c7', LIQ = '#bae6fd', LIQ_PALE = '#e0f2fe',
    SLATE = '#64748b', AMBER = '#d97706', ORANGE = '#f97316', NAVY = '#1e3a8a';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|mg|mm|L|lít|%|tháng|ngày|năm|phút|bình|ngăn|can|lần|câu|vạch)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|mg|mm|L|litres?|%|months?|days?|years?|min|minutes?|batteries?|cells?|jugs?|times?|cases?|marks?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: low battery + distilled water jug -> ? ---------- */
  var figHook = card(
    batteryBox(26, 38, 134, 120, { level: 0.35, dots: 6 }) +
    go(172, 98, 214, 98, SURF, 5) +
    waterJug(228, 44, 62, 108) +
    same(342, 106, '?', RED, 36) +
    lab(104, 198, 'mực bị cạn', 'below low line', RED) +
    lab(290, 198, 'châm nước?', 'why water?', BLUE),
    240
  );

  /* ---------- chain 1 (BEFORE c1): dilute acid -> water leaves as gas/vapor -> conc rises -> distilled water restores ---------- */
  var figSolvent = card(
    batteryBox(20, 34, 118, 126, { level: 0.72, dots: 6 }) +
    go(148, 96, 178, 96, BLUE, 4.5) +
    rect(188, 34, 196, 54, LIQ_PALE, SURF, 2, 10) +
    lab(286, 56, 'dung môi', 'solvent', BLUE) +
    rect(188, 102, 196, 54, '#fff7ed', ORANGE, 2, 10) +
    lab(286, 124, 'chất tan', 'solute', ORANGE) +
    lab(96, 198, 'H₂SO₄ loãng', 'dilute H₂SO₄', NAVY) +
    lab(286, 198, 'nước + acid', 'water + acid', BLUE),
    240
  );

  var figWaterLeaves = card(
    batteryBox(22, 56, 118, 104, { level: 0.45, dots: 6 }) +
    dot(64, 38, 4.5, '#ffffff', SURF) + dot(88, 26, 5, '#ffffff', SURF) + dot(110, 40, 4, '#ffffff', SURF) +
    go(152, 98, 184, 98, ORANGE, 4.5) +
    rect(194, 34, 192, 122, '#fff7ed', ORANGE, 2, 10) +
    lab(290, 66, 'tách H₂, O₂', 'splits H₂, O₂', NAVY) +
    lab(290, 124, 'acid ở lại', 'acid stays', ORANGE) +
    lab(96, 198, 'nước thoát đi', 'water escapes', BLUE) +
    lab(290, 198, 'khí & bay hơi', 'gas & vapour', ORANGE),
    240
  );

  var figConcUp = card(
    batteryBox(24, 38, 126, 120, { level: 0.72, dots: 6 }) +
    go(162, 98, 210, 98, RED, 5) +
    batteryBox(224, 38, 126, 120, { level: 0.4, dots: 6 }) +
    lab(90, 198, 'lúc đầu: vừa', 'start: normal', BLUE) +
    lab(290, 198, 'cạn: đậm hơn', 'low: stronger', RED),
    240
  );

  var figAddWater = card(
    batteryBox(24, 48, 116, 110, { level: 0.4, dots: 6 }) +
    waterJug(152, 44, 50, 76) +
    go(216, 98, 248, 98, GREEN, 5) +
    batteryBox(260, 48, 116, 110, { level: 0.72, dots: 6 }) +
    lab(100, 198, 'châm nước cất', 'add pure water', BLUE) +
    lab(314, 198, 'về mức cũ', 'back to level', GREEN),
    240
  );

  /* ---------- real numbers visual card (exact y specs) ---------- */
  var figRealNum = card(
    lab(200, 26, 'Hai con số thật', 'Two real numbers', BLUE) +
    rect(18, 62, 364, 58, LIQ_PALE, SURF, 2, 10) +
    lab(200, 86, 'Sạc đầy: ~34% acid', 'Full charge: ~34% acid', BLUE) +
    rect(18, 132, 364, 58, '#dcfce7', GREEN, 2, 10) +
    lab(200, 154, 'Trên bản cực: ≥ 3 mm', 'Above plates: ≥ 3 mm', GREEN),
    208
  );

  /* ---------- chain 2 (BEFORE c2): workshop ventilated + safety ---------- */
  var figWorkshopSafe = card(
    batteryBox(22, 40, 134, 114, { level: 0.7, dots: 6 }) +
    go(168, 96, 200, 96, GREEN, 4.5) +
    rect(210, 34, 174, 116, '#dcfce7', GREEN, 2.2, 10) +
    same(297, 78, '115 · 113', RED, 22) +
    lab(297, 104, 'xả 15 phút', 'rinse 15 min', GREEN) +
    lab(94, 198, 'thợ ở xưởng', 'workshop only', NAVY) +
    lab(290, 198, 'cấm mở bình', 'do not touch', RED),
    240
  );

  /* ---------- summary diagram ---------- */
  var figSummary = card(
    batteryBox(18, 28, 92, 92, { level: 0.72, dots: 5 }) +
    go(120, 74, 148, 74, ORANGE, 4.5) +
    batteryBox(156, 28, 92, 92, { level: 0.4, dots: 5 }) +
    go(258, 74, 286, 74, GREEN, 4.5) +
    batteryBox(294, 28, 88, 92, { level: 0.72, dots: 5 }) +
    path('M20,138 H380', '#cbd5e1', 2) +
    path('M200,146 V268', '#cbd5e1', 2) +
    lab(100, 176, 'mất nước: đậm', 'water lost: high', ORANGE) +
    lab(300, 176, 'acid ở lại', 'acid stays', RED) +
    lab(100, 234, 'châm nước cất', 'distilled water', BLUE) +
    lab(300, 234, 'cấm mở, 115', 'no touch, 115', GREEN),
    276
  );

  /* ---------- question figures (neutral frames, NO answers shown!) ---------- */
  var figC1 = card(
    rect(14, 24, 166, 134, '#ffffff', SLATE, 2.2, 10) +
    batteryBox(40, 44, 114, 96, { level: 0.32, dots: 3 }) +
    go(192, 92, 230, 92, ORANGE, 5) +
    rect(242, 24, 144, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 36) +
    lab(200, 198, 'đổ mất nửa: sao châm khác?', 'half spilled: why different?', BLUE),
    244
  );

  var figC2 = card(
    rect(14, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    waterJug(44, 38, 52, 72) +
    lab(70, 128, 'cất', 'pure', BLUE) +
    rect(144, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    waterJug(174, 38, 52, 72) +
    lab(200, 128, 'máy', 'tap', ORANGE) +
    rect(274, 24, 112, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 104, '?', RED, 36) +
    lab(200, 198, 'kiểm cách nào chắc nhất?', 'which test is best?', BLUE),
    244
  );

  var figP1 = card(
    rect(20, 24, 156, 136, '#ffffff', SLATE, 2.2, 10) +
    batteryBox(38, 42, 120, 100, { level: 0.42, dots: 6 }) +
    go(188, 92, 228, 92, BLUE, 5) +
    rect(240, 24, 140, 136, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 104, '?', RED, 36) +
    lab(200, 198, 'chuyện nào cùng lí do?', 'which shares the reason?', BLUE),
    244
  );

  var figP2 = card(
    rect(20, 24, 156, 136, '#ffffff', SLATE, 2.2, 10) +
    waterJug(68, 44, 60, 96) +
    go(188, 92, 228, 92, RED, 5) +
    rect(240, 24, 140, 136, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 104, '?', RED, 36) +
    lab(200, 198, 'bạn Khoa nhầm ở đâu?', 'where is Khoa wrong?', RED),
    244
  );

  var figP3 = card(
    rect(20, 24, 156, 136, '#ffffff', SLATE, 2.2, 10) +
    batteryBox(38, 42, 120, 100, { level: 0.96, dots: 6 }) +
    go(188, 92, 228, 92, ORANGE, 5) +
    rect(240, 24, 140, 136, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 104, '?', RED, 36) +
    lab(200, 198, 'châm tràn sát nút?', 'overfilled to top?', ORANGE),
    244
  );

  var figP4 = card(
    rect(14, 16, 180, 62, LIQ_PALE, SURF, 2, 10) +
    lab(104, 42, '400 g, 35%', '400 g at 35%', BLUE) +
    rect(206, 16, 180, 62, '#fff7ed', ORANGE, 2, 10) +
    lab(296, 42, 'mất 50 g', '− 50 g water', ORANGE) +
    rect(14, 88, 372, 58, '#f1f5f9', SLATE, 2, 10) +
    lab(200, 112, 'acid còn nguyên', 'acid stays unchanged', INK) +
    lab(200, 188, 'Nồng độ mới: ? %', 'New concentration: ? %', RED),
    232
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
    lab(200, 26, 'Bốn can nước giả sử (mg/L)', 'Four test jugs (mg/L)', BLUE) +
    rect(10, 62, 76, 54, LIQ_PALE, SLATE, 2, 6) + lab(48, 85, 'Can', 'Jug', INK) +
    rect(92, 62, 146, 54, LIQ_PALE, SLATE, 2, 6) + lab(165, 85, 'Chất tan', 'Solids', INK) +
    rect(244, 62, 146, 54, LIQ_PALE, SLATE, 2, 6) + lab(317, 85, 'Sắt', 'Iron', INK) +

    rect(10, 122, 76, 56, '#ffffff', SLATE, 2, 6, ' class="trow"') + same(48, 158, 'A', INK, 22) +
    rect(92, 122, 146, 56, '#ffffff', SLATE, 2, 6) + same(165, 158, '10', INK, 22) +
    rect(244, 122, 146, 56, '#ffffff', SLATE, 2, 6) + same(317, 158, '9', INK, 22) +

    rect(10, 182, 76, 56, '#ffffff', SLATE, 2, 6, ' class="trow"') + same(48, 218, 'B', INK, 22) +
    rect(92, 182, 146, 56, '#ffffff', SLATE, 2, 6) + same(165, 218, '240', INK, 22) +
    rect(244, 182, 146, 56, '#ffffff', SLATE, 2, 6) + same(317, 218, '1', INK, 22) +

    rect(10, 242, 76, 56, '#ffffff', SLATE, 2, 6, ' class="trow"') + same(48, 278, 'C', INK, 22) +
    rect(92, 242, 146, 56, '#ffffff', SLATE, 2, 6) + same(165, 278, '30', INK, 22) +
    rect(244, 242, 146, 56, '#ffffff', SLATE, 2, 6) + same(317, 278, '2', INK, 22) +

    rect(10, 302, 76, 56, '#ffffff', SLATE, 2, 6, ' class="trow"') + same(48, 338, 'D', INK, 22) +
    rect(92, 302, 146, 56, '#ffffff', SLATE, 2, 6) + same(165, 338, '180', INK, 22) +
    rect(244, 302, 146, 56, '#ffffff', SLATE, 2, 6) + same(317, 338, '7', INK, 22) +

    lab(200, 386, 'Đạt ≤ 100 mg và sắt ≤ 5 mg?', '≤ 100 mg & iron ≤ 5 mg?', RED),
    426
  );

  var figA1 = card(
    rect(20, 24, 156, 136, '#ffffff', SLATE, 2.2, 10) +
    batteryBox(38, 42, 120, 100, { level: 0.72, dots: 6, lowCell: true }) +
    go(188, 92, 228, 92, BLUE, 5) +
    rect(240, 24, 140, 136, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 104, '?', RED, 36) +
    lab(200, 198, 'một ngăn cạn mau: sao?', 'one cell runs low fast?', BLUE),
    244
  );

  var figA2 = card(
    rect(14, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    batteryBox(26, 40, 88, 76, { level: 0.7, dots: 4 }) +
    same(70, 144, 'X', BLUE, 22) +
    rect(144, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    batteryBox(156, 40, 88, 76, { level: 0.7, dots: 4 }) +
    same(200, 144, 'Y', ORANGE, 22) +
    rect(274, 24, 112, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 104, '?', RED, 36) +
    lab(200, 198, 'so nút X và Y sao?', 'how to compare X & Y?', BLUE),
    244
  );

  /* Neutral a3 figure: battery corner + ball + neutral ? (NO children near battery) */
  var figA3 = card(
    rect(20, 24, 156, 136, '#ffffff', SLATE, 2.2, 10) +
    batteryBox(36, 48, 92, 92, { level: 0.65, dots: 5 }) +
    dot(150, 124, 14, '#fde047', LINE) +
    go(188, 92, 228, 92, SLATE, 5) +
    rect(240, 24, 140, 136, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 104, '?', RED, 36) +
    lab(200, 198, 'banh lăn gần bình: làm gì?', 'ball near batteries: now?', RED),
    244
  );

  var altSolvent = q('Bình ắc quy nước chứa dung dịch sulfuric acid loãng gồm hai phần: nước là dung môi và acid là chất tan.',
    'A wet battery holds dilute sulfuric acid made of two parts: water as solvent and acid as solute.');
  var altWaterLeaves = q('Khi sạc và khi nóng, nước tách thành khí hydrogen, oxygen theo 2H₂O → 2H₂ + O₂ và bay hơi, còn acid hầu như ở lại.',
    'During charging and heat, water splits via 2H₂O → 2H₂ + O₂ and evaporates while acid mostly stays inside.');
  var altConcUp = q('So sánh bình lúc đầy và lúc cạn: cùng số chấm acid cam nhưng nước ít hơn nên dung dịch đậm đặc hơn.',
    'Comparing full and low batteries: the same orange acid dots in less water make a more concentrated solution.');
  var altAddWater = q('Bình cạn được châm thêm nước cất từ can trắng viền xanh đậm, mực nước lên lại vạch chuẩn và nồng độ về mức cũ.',
    'Distilled water from a white dark-blue-outlined jug tops up the low battery, restoring its level and concentration.');
  var altWorkshopSafe = q('Bình ắc quy ở xưởng chỉ mũi tên sang khung nhắc không đụng bình, xả nước ít nhất 15 phút và gọi 115 hoặc 113.',
    'A workshop battery points to a safety panel reminding never to touch it, rinse for 15 minutes and call 115 or 113.');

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
    id: 'c8-battery-water',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng hoá học lớp 8. Bình ắc quy cạn, vì sao thợ châm nước cất mà không thêm acid?',
      'Grade 8 chemistry extension. When a wet battery runs low, why add distilled water instead of acid?'),
    terms: [
      q('dung dịch', 'solution'),
      q('dung môi', 'solvent'),
      q('chất tan', 'solute'),
      q('nồng độ phần trăm', 'mass percent concentration'),
      q('acid', 'acid'),
      q('nước cất', 'distilled water'),
      q('bay hơi', 'evaporation'),
      q('phương trình hoá học', 'chemical equation')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Dr. Pin', verified: '2027-01-01', title: q('Vì sao chỉ châm nước cất cho bình ắc quy loại hở?', 'Why top up an open battery with distilled water only? (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=c75_rBWRZJw' },
      { kind: 'video', lang: 'en', source: 'Skill Lync', verified: '2027-01-01', title: q('Vì sao bình ắc quy xe đời cũ cần nước cất? (tiếng Anh)', 'Why do we top up old car batteries with distilled water?'), url: 'https://www.youtube.com/watch?v=EuCFSfADnjI' }
    ],
    steps: {
      hook: {
        scenario: q('Ba chở con ra tiệm coi bình ắc quy của chiếc xe tải nhỏ. Chú thợ đeo găng, đeo kính, chỉ vô vạch trên vỏ bình: chất lỏng đã tụt dưới vạch thấp. Con nghe nói trong bình có acid nên tưởng chú sẽ thêm acid; ai dè chú lấy can nước cất ra châm.',
          'Dad takes you to check a small truck’s wet battery at a shop. Wearing gloves and goggles, the mechanic points below the low line. Knowing the battery holds acid, you expect him to add acid—yet he pours from a distilled-water jug.'),
        prompt: q('Theo con, vì sao khi bình ắc quy nước bị cạn, chú thợ lại châm nước cất mà không châm thêm acid?',
          'Why do you think the mechanic adds distilled water instead of more acid when the wet battery runs low?'),
        figure: { svg: figHook, alt: q('Bình ắc quy sáu ngăn có mực dung dịch dưới vạch đỏ, mũi tên chỉ sang can nước cất trắng viền xanh đậm và dấu hỏi.', 'A six-cell battery below its red low line points to a white distilled-water jug and a question mark.') },
        options: [
          { text: q('Acid trong bình tự sinh ra mãi nên chỉ cần thêm nước cho đầy', 'Acid keeps forming on its own so only water is needed') },
          { text: q('Thứ hao đi chủ yếu là nước, còn acid hầu như vẫn ở lại', 'Mostly water was lost while the acid stayed inside') },
          { text: q('Nước cất rẻ tiền hơn nhiều nên thợ châm tạm cho đỡ tốn', 'Distilled water is cheaper so shops use it to save cost') }
        ],
        answer: 1,
        reveal: q('Thứ mất đi chủ yếu là **nước**, còn acid hầu như vẫn ở lại trong bình nên dung dịch bị đậm hơn trước. Châm nước cất là trả lại đúng phần nước đã mất. Bình sạc đầy thường có chừng 34% acid theo khối lượng.',
          'Mostly **water** was lost while the acid stayed behind, making the solution stronger. Adding distilled water puts back what escaped. A fully charged battery holds about 34% acid by mass.')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều là ngăn bình mẫu giả sử ở xưởng. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cases in Game 1 use a made-up workshop cell. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'c8-battery-water/lab',
        tasks: [
          { id: 'c8bw-t1', auto: true, text: q('Mở Nồng độ acid đổi ra sao? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How does acid concentration change? Get 4 cases right on the first guess.') },
          { id: 'c8bw-t2', auto: true, text: q('Mở Nó đóng vai gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What role does it play? Get 4 cases right on the first guess.') },
          { id: 'c8bw-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những việc nào làm nồng độ acid đậm hơn, loãng hơn hay giữ nguyên?', 'Answer for yourself, then tick: in Game 1, which changes made the acid stronger, weaker, or unchanged?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao bình ắc quy cạn thì thợ châm nước cất?', 'Why add distilled water when a wet battery runs low?'),
            items: [
              { svg: figSolvent, alt: altSolvent,
                text: q('Bình ắc quy nước chứa dung dịch sulfuric acid H₂SO₄ loãng: nước là dung môi, acid là chất tan.', 'A wet battery holds dilute sulfuric acid H₂SO₄: water is the solvent and acid is the solute.') },
              { svg: figWaterLeaves, alt: altWaterLeaves,
                text: q('Khi sạc, một phần nước tách khí 2H₂O → 2H₂ + O₂ và bay hơi; acid hầu như ở lại.', 'During charging, water splits (2H₂O → 2H₂ + O₂) and evaporates, while acid mostly stays inside.') },
              { svg: figConcUp, alt: altConcUp,
                text: q('Chất tan còn nguyên mà dung môi bớt đi nên nồng độ phần trăm tăng; thêm acid càng hại bản cực.', 'Solute stays while solvent drops, raising concentration; adding acid would damage the plates faster.') },
              { svg: figAddWater, alt: altAddWater,
                text: q('Thợ châm nước cất trả lại đúng nước đã mất; nước thường có chất tan tích tụ làm hại bình.', 'Mechanics add distilled water to replace lost water; tap water leaves minerals that harm plates.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8bw-c1', 'explain',
              q('Giả sử xe tải bị lật làm dung dịch trong bình đổ ra ngoài gần nửa; lần này trạm bảo trì hãng châm dung dịch acid pha sẵn thay vì chỉ nước cất. Vì sao?',
                'Suppose a truck flips and spills nearly half the battery liquid; this time the service station adds premixed acid solution instead of only water. Why?'),
              [
                [q('Acid pha sẵn nặng hơn nên khó bị đổ ra ngoài lần nữa', 'Premixed acid is heavier, so it is harder to spill out again'),
                  q('Dung dịch acid pha sẵn có bớt đổ khi bình lật không? Con coi lại thứ gì đã mất.', 'Would premixed acid spill less in a rollover? Look again at what was lost.')],
                [q('Dung dịch acid pha sẵn giúp rửa sạch hết bụi đất lọt vô các ngăn', 'Premixed acid solution washes away all the dirt that fell inside'),
                  q('Rửa bụi thì có cần tới acid không? Trong vũng đổ ra có những gì?', 'Does washing out dirt need acid? What was in the puddle that spilled?')],
                [q('Đổ ra làm mất cả nước lẫn acid; chỉ châm nước sẽ quá loãng', 'Spilling lost both water and acid; adding water alone dilutes it'),
                  q('Khi đổ ra ngoài, cả dung môi lẫn chất tan đều mất theo nên phải bù dung dịch acid pha sẵn.', 'Spilling removes both solvent and solute together, so premixed acid restores proper strength.'), true],
                [q('Khi bình nằm nghiêng, nước bay hơi mau hơn acid rất nhiều', 'When the battery lies tilted, water evaporates far faster than acid'),
                  q('Dung dịch chảy thành vũng ra ngoài. Trong vũng đó chỉ có nước thôi sao?', 'The solution ran out into a puddle. Was there only water in that puddle?')]
              ],
              q('Khác với lúc bình cạn do bay hơi hay sạc, khi dung dịch bị đổ ra ngoài thì cả nước lẫn acid đều mất. Nếu chỉ châm nước cất, dung dịch còn lại sẽ bị loãng hơn mức cần thiết.',
                'Unlike evaporation or charging, spilling loses both water and acid. Adding only distilled water would leave the remaining solution too dilute.'),
              { svg: figC1, alt: q('Bình ắc quy bị đổ mất nửa dung dịch chỉ mũi tên sang ô dấu hỏi xem vì sao lần này trạm châm acid pha sẵn.', 'A battery missing half its liquid points to a question mark box asking why premixed acid is added this time.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Bình cạn là acid bị dùng hết?” Không. Thứ mất đi chủ yếu là nước, còn acid hầu như vẫn ở lại trong bình.', '“Does a low battery mean the acid was used up?” No. Mostly water escaped, while the acid stayed inside.') },
          {
            type: 'chain',
            title: q('Hai con số thật và quy tắc an toàn ở xưởng', 'Two real numbers and workshop safety'),
            items: [
              { svg: figRealNum, alt: q('Hai khung số thật: bình sạc đầy có chừng 34% acid theo khối lượng; mực dung dịch cao hơn mép bản cực ít nhất 3 mm.', 'Two real-number boxes: full charge has ~34% acid by mass; liquid must stay at least 3 mm above plates.'),
                text: q('Bình sạc đầy có chừng 34% acid theo khối lượng; mực dung dịch cao hơn bản cực ít nhất 3 mm.', 'Full charge holds about 34% acid by mass; liquid must stay at least 3 mm above the plates.') },
              { svg: figWorkshopSafe, alt: altWorkshopSafe,
                text: q('Chỉ thợ đeo găng, kính mới mở bình ở xưởng thoáng, cấm lửa vì khí thoát ra cháy được.', 'Only gloved, goggled mechanics open batteries in ventilated, flame-free shops as vented gas burns.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8bw-c2', 'real-world',
              q('Giả sử kĩ sư muốn kiểm xem nước máy có làm bình mau hư hơn nước cất không. Cách thử nào chắc nhất?',
                'Suppose an engineer wants to test whether tap water wears batteries out faster than distilled water. Which test is best?'),
              [
                [q('10 bình mới cùng loại: 5 nước cất, 5 nước máy, sạc giống nhau, đo sau 6 tháng', '10 new matching batteries: 5 distilled, 5 tap, same charging, test in 6 months'),
                  q('Dùng 10 bình mới giống hệt, cùng cách sạc và nhiệt độ trong 6 tháng giúp so sánh công bằng.', 'Using 10 identical new batteries under matching charge and temperature for 6 months gives a fair check.'), true],
                [q('Chỉ lấy 5 bình mới châm nước máy, sạc đều trong xưởng rồi đo sau 6 tháng', 'Only test 5 new batteries topped with tap water in the shop after 6 months'),
                  q('Không có nhóm bình giống vậy châm nước cất để so thì làm sao biết nước máy làm bình hư nhanh hơn?', 'Without a matching distilled-water group to compare, how do you prove tap water wears them faster?')],
                [q('Lấy 1 bình mới châm nước cất so với 1 bình cũ dùng 3 năm châm nước máy', 'Compare 1 new distilled-water battery against 1 old 3-year tap-water one'),
                  q('Một bình mới tinh và một bình cũ 3 năm vốn đã khác hẳn nhau; như vậy có công bằng không?', 'A brand-new battery and a 3-year-old one already differ sharply—is that comparison fair?')],
                [q('Đi hỏi vài cửa hàng bán can nước cất xem loại nước nào tốt hơn cho bình', 'Ask several shops selling distilled water jugs which water is better for batteries'),
                  q('Lời người bán hàng có thay thế được phép đo lặp lại kiểm soát điều kiện trong xưởng không?', 'Can a seller’s sales pitch replace a controlled workshop measurement?')]
              ],
              q('Muốn kiểm chắc, kĩ sư dùng 10 bình mới cùng loại: 5 bình châm nước cất, 5 bình châm nước máy, cùng cách sạc và nhiệt độ trong xưởng rồi đo sau 6 tháng.',
                'For a reliable check, engineers test 10 identical new batteries—5 with distilled water, 5 with tap water—under the same charging and temperature for 6 months.'),
              { svg: figC2, alt: q('Ba khung trung tính: can nước cất, can nước máy và ô dấu hỏi về cách thử chắc nhất.', 'Three neutral frames: distilled water jug, tap water jug, and a question mark box asking which test is best.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Bình ắc quy nào cũng phải châm nước?” Không. Loại bình kín không cần châm thì không được mở ra.', '“Must every battery be topped up?” No. Sealed maintenance-free batteries must never be opened.') },
          { type: 'callout', kind: 'model', text: q('Mọi tình huống, ngăn mẫu trò 1, bảng bốn can nước và số liệu câu hỏi (trừ ~34% và 3 mm) đều là giả sử.', 'All scenarios, Game 1 cell, four-jug table and question numbers (except ~34% and 3 mm) are made up.') },
          { type: 'callout', kind: 'warning', text: q('Không đụng, không mở bình ắc quy. Acid dính da hay mắt: xả nước sạch ít nhất 15 phút, kêu người lớn, gọi 115 hoặc 113.', 'Never touch or open batteries. Acid on skin or eyes: rinse with clean water at least 15 minutes, alert adults, call 115 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: bình ắc quy mất nước nên acid đậm hơn, acid hầu như ở lại, thợ châm nước cất đưa nồng độ về mức cũ; cấm tự mở bình.', 'Summary diagram: water loss concentrates acid while acid stays behind; distilled water restores strength; never open batteries.') },
        keyPoints: [
          { svg: figSolvent, alt: altSolvent, text: q('Trong bình có dung dịch H₂SO₄ loãng: nước và acid.', 'Wet batteries hold dilute H₂SO₄: water and acid.') },
          { svg: figWaterLeaves, alt: altWaterLeaves, text: q('Khi sạc hay nóng, nước thoát đi, acid hầu như ở lại.', 'Charging and heat lose water; acid mostly stays.') },
          { svg: figConcUp, alt: altConcUp, text: q('Dung môi giảm làm nồng độ phần trăm tăng cao hơn.', 'Less solvent raises mass percent concentration.') },
          { svg: figAddWater, alt: altAddWater, text: q('Thợ châm nước cất trả lại nước; nước thường hại bình.', 'Distilled water restores balance; tap minerals harm plates.') },
          { svg: figWorkshopSafe, alt: altWorkshopSafe, text: q('Không đụng bình; dính acid xả 15 phút, gọi 115/113.', 'Never touch batteries; rinse acid 15 min, call 115/113.') }
        ],
        links: [
          { lesson: 'c8-solutions', note: q('Bài Dung dịch và nồng độ cho công thức C% = (m_ct / m_dd) × 100%, giúp tính nồng độ khi lượng nước thay đổi.', 'Solutions and concentration gives C% = (m_solute / m_sol) × 100% for tracking water loss.') },
          { lesson: 'c8-lab-safety', note: q('Bài An toàn phòng thí nghiệm nhắc cách đeo găng, kính và xử lí ngay khi hoá chất dính da hay mắt.', 'Lab safety reinforces wearing gloves and goggles and rinsing immediately on chemical contact.') }
        ]
      },
      practice: {
        questions: [
          mc('c8bw-p1', 'connect',
            q('Nối với bài Dung dịch. Dung môi mất bớt, chất tan ở lại thì nồng độ tăng, trả lại dung môi là xong. Chuyện nào cùng lí do đó?',
              'Link to Solutions. Losing solvent while solute stays raises concentration, so replacing solvent fixes it. Which case shares that reason?'),
            [
              [q('Khuấy mạnh thì đường cát trắng trong li nước chanh tan nhanh hơn', 'Stirring hard makes white sugar dissolve faster in lemonade'),
                q('Khuấy giúp đường tan mau hơn chứ có phải bù lại phần dung môi bị mất không?', 'Stirring speeds up dissolving—does it replace lost solvent to restore concentration?')],
              [q('Hồ cá biển ở thuỷ cung bù nước ngọt hằng ngày, không bù nước biển', 'Marine tanks top up with fresh water, not seawater'),
                q('Nước trong hồ bay hơi còn muối ở lại làm nước mặn hơn, nên bù nước ngọt để độ mặn về mức cũ.', 'Water evaporates while salt stays behind making the tank saltier, so fresh water restores normal salinity.'), true],
              [q('Đổ dầu ăn vô cốc nước lọc thì lớp dầu nhẹ hơn nổi hẳn lên trên', 'Pouring cooking oil into water leaves the lighter oil floating on top'),
                q('Dầu ăn không tan trong nước nên nổi lên trên, có phải chuyện bay hơi dung môi làm tăng nồng độ không?', 'Oil does not dissolve in water—is that about losing solvent from a solution?')],
              [q('Lon nước ngọt có gas vừa bật nắp thì bọt khí sủi mạnh lên miệng lon', 'Opening a fizzy soda can makes bubbles rush up toward the rim'),
                q('Bọt khí thoát ra khỏi lon. Ở đây có ai trả lại dung môi đã mất không?', 'Gas leaves the can. Does anyone replace lost solvent here?')]
            ],
            q('Ở hồ cá biển, nước ngọt bay hơi đi còn muối ở lại khiến nước mặn hơn. Châm thêm nước ngọt trả lại đúng phần dung môi đã mất — hệt như châm nước cất cho bình ắc quy.',
              'In a marine tank, fresh water evaporates while salt stays behind, raising salinity. Topping up with fresh water replaces lost solvent—just like distilled water in a wet battery.'),
            { svg: figP1, alt: q('Bình ắc quy cạn nước chỉ mũi tên sang ô dấu hỏi xem chuyện nào có cùng lí do trả lại dung môi đã mất.', 'A low wet battery points to a question mark box asking which event shares the same solvent-replacement reason.') }),
          mc('c8bw-p2', 'find-error',
            q('Bạn Khoa nói: “Nước suối đóng chai trong veo nên châm vô bình ắc quy cũng y như nước cất.” Khoa nhầm ở đâu?',
              'Khoa says: “Bottled spring water is crystal clear, so pouring it into a battery is just like distilled water.” Where is Khoa wrong?'),
            [
              [q('Nước suối đóng chai đặc quánh hơn nước cất nên không chảy qua lỗ nút bình', 'Bottled spring water is thicker than distilled water and clogs vents'),
                q('Nước suối chảy lỏng bình thường như nước cất; điểm khác thật sự giữa hai loại là gì?', 'Spring water flows just as easily—what is the real difference dissolved inside it?')],
              [q('Nước suối có sẵn nhiều acid nên làm nồng độ acid trong bình tăng cao', 'Spring water already holds a lot of acid, so it makes the battery stronger'),
                q('Nước suối uống hằng ngày có chua gắt như acid không? Thứ gì mới tan sẵn trong đó?', 'Does everyday spring water taste sharply sour like acid? What else is dissolved in it?')],
              [q('Nước suối đã đóng chai lâu ngày nên không còn hoà tan được acid nữa', 'Spring water sat in its bottle too long, so it can no longer dissolve acid'),
                q('Để lâu trong chai thì nước có hết hoà tan được chất khác không?', 'Does sitting in a bottle stop water from dissolving things?')],
              [q('Trong veo chưa chắc tinh khiết; nước suối có chất khoáng tan hại bản cực', 'Clear is not pure; spring water carries minerals that harm the plates'),
                q('Chất khoáng hoà tan không thấy bằng mắt thường; khi nước bay hơi chúng dồn lại trong bình làm hại bản cực.', 'Dissolved minerals are invisible; as water leaves, they build up inside and harm the battery plates.'), true]
            ],
            q('Nước nhìn trong veo chưa chắc là tinh khiết. Nước suối đóng chai vẫn chứa các chất khoáng hoà tan, còn nước cất gần như không có chất tan nên không để lại cặn làm hại bản cực.',
              'Clear water is not necessarily pure. Bottled spring water contains dissolved minerals, whereas distilled water has almost none to build up on the plates.'),
            { svg: figP2, alt: q('Can nước trong suốt chỉ mũi tên đỏ sang ô dấu hỏi xem lời bạn Khoa nói về nước suối nhầm ở đâu.', 'A clear water jug points with a red arrow to a question mark box asking where Khoa is wrong.') }),
          mc('c8bw-p3', 'what-if',
            q('Giả sử thợ mới vô nghề châm nước cất quá vạch cao, tràn tới sát nút, rồi đem bình đi sạc. Chuyện gì dễ xảy ra nhất?',
              'Suppose a new mechanic overfills distilled water past the high line right to the caps, then charges the battery. What is most likely to happen?'),
            [
              [q('Khí sủi đẩy dung dịch trào qua lỗ thông hơi, gây ăn mòn và mất acid', 'Bubbling pushes solution out the vents, corroding metal and losing acid'),
                q('Lúc sạc, khí sủi bọt đẩy dung dịch đầy tràn ra lỗ thông hơi, làm acid ăn mòn khay đựng và bình mất bớt acid.', 'Charging bubbles force overfilled solution out the vents, corroding nearby metal and losing acid.'), true],
              [q('Bình tích được gấp đôi điện năng vì trong các ngăn chứa nhiều nước hơn', 'The battery stores twice as much energy because it holds extra water'),
                q('Châm tràn tới sát nút không chừa khoảng trống cho bọt khí lúc sạc thì chất lỏng sẽ đi đâu?', 'With no headspace left above the liquid when gas bubbles rise during charging, where does the liquid go?')],
              [q('Nước dư ép các bản cực sát lại với nhau nên bình sạc lâu hơn', 'Extra water squeezes the plates together, so charging takes longer'),
                q('Nước nằm đều ở hai bên bản cực. Nó có ép các bản cực sát lại không?', 'Water sits on both sides of each plate. Would it squeeze them together?')],
              [q('Mực nước cao nên nhiều năm liền thợ khỏi cần coi lại bình nữa', 'The level is so high that nobody needs to check it for many years'),
                q('Nước vẫn hao khi sạc. Mà đầy sát nút thì lúc sủi bọt chuyện gì tới trước?', 'Water is still lost on charging. With no space left, what happens first when bubbles form?')]
            ],
            q('Khi sạc, bọt khí nổi lên làm dung dịch châm quá đầy trào ra lỗ thông hơi. Dung dịch mang theo acid ra ngoài gây ăn mòn chỗ để bình, đồng thời làm bình bị mất bớt acid.',
              'Charging bubbles push overfilled solution out through the vents. That spills acid outside, corroding the tray while reducing the acid left inside.'),
            { svg: figP3, alt: q('Bình ắc quy bị châm đầy sát nắp chỉ mũi tên cam sang ô dấu hỏi xem chuyện gì xảy ra khi sạc.', 'A battery filled right to the caps points with an orange arrow to a question mark box asking what happens on charging.') }),
          {
            id: 'c8bw-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một ngăn của bình có 400 g dung dịch acid nồng độ 35%. Sau 7 tháng, ngăn đó mất 50 g nước, acid còn nguyên. Nồng độ acid lúc này là mấy phần trăm?',
              'Suppose one battery cell holds 400 g of 35% acid solution. After 7 months it loses 50 g of water while all acid stays. What is the new percent concentration?'),
            figure: { svg: figP4, alt: q('Ba khung ghi 400 g dung dịch 35%, mất 50 g nước, acid còn nguyên; bên dưới hỏi nồng độ mới bằng mấy phần trăm.', 'Three boxes show 400 g of 35% solution, 50 g water lost, acid unchanged; below asks for the new percentage.') },
            answer: 40, tolerance: 0, unit: q('%', '%'),
            commonErrors: [
              { value: 35, feedback: q('Đó là nồng độ lúc đầu. Nước bớt đi mà acid còn nguyên thì nồng độ có giữ y như cũ không?', 'That is the starting strength. If water leaves and acid stays, can it remain the same?') },
              { value: 140, feedback: q('Đó mới là số gam acid. Muốn ra phần trăm thì phải chia cho khối lượng nào nữa?', 'That is only the grams of acid. Which mass must you divide it by to get a percentage?') },
              { value: 12.5, feedback: q('Con vừa lấy phần nước mất chia cho dung dịch lúc đầu. Nồng độ acid thì lấy gì chia cho gì?', 'You divided the lost water by the starting solution. Which two masses give the acid percentage?') }
            ],
            wrongFeedback: q('Nước bớt đi, acid còn nguyên. Khối lượng nào đổi, khối lượng nào không đổi?', 'Water leaves, acid stays. Which mass changes and which mass does not?'),
            hint: q('Trong 400 g dung dịch 35% có mấy gam acid, và khi mất 50 g nước thì cả dung dịch còn mấy gam?', 'How many grams of acid are in 400 g of 35% solution, and how many grams of solution remain after losing 50 g of water?'),
            explain: q('Khối lượng acid là 400 × 35 : 100 = 140 g. Khối lượng dung dịch còn lại là 400 − 50 = 350 g. Nồng độ mới là 140 : 350 × 100 = 40%.',
              'Acid mass is 400 × 35 / 100 = 140 g. Remaining solution mass is 400 − 50 = 350 g. New concentration is 140 / 350 × 100 = 40%.')
          },
          {
            id: 'c8bw-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng từ lúc bình được sạc tới lúc thợ châm nước cất theo đúng thứ tự xảy ra.',
              'Put these five stages from charging the battery to the mechanic topping up distilled water in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty boxes numbered 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Bình ắc quy nước được cắm sạc tại xưởng', 'The wet battery is put on charge in the shop') },
              { text: q('Một phần nước tách thành khí hydrogen và oxygen', 'Part of the water splits into hydrogen and oxygen') },
              { text: q('Khí thoát dần ra ngoài qua lỗ thông hơi', 'Gas gradually escapes through the vent holes') },
              { text: q('Mực dung dịch tụt xuống dưới vạch thấp trên vỏ', 'Solution level drops below the low line on the case') },
              { text: q('Thợ đeo găng, kính châm nước cất tới giữa hai vạch', 'A gloved mechanic adds distilled water between lines') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Khi bình được sạc, một phần nước tách thành khí hydrogen và oxygen, thoát ra lỗ thông hơi làm mực dung dịch tụt dưới vạch thấp; lúc đó thợ châm nước cất tới giữa hai vạch.',
              'During charging, part of the water splits into hydrogen and oxygen gases that escape through vents, lowering the level below the low line until a mechanic tops up distilled water.')
          },
          mc('c8bw-p6', 'real-world',
            q('Bảng ghi bốn can nước giả sử (chất tan 10 tới 240 mg, sắt 1 tới 9 mg trong 1 lít). Xưởng cần chất tan ≤ 100 mg và sắt ≤ 5 mg/L. Chọn can nào?',
              'The table lists four made-up jugs (10 to 240 mg solids, 1 to 9 mg iron in 1 litre). The shop needs solids ≤ 100 mg and iron ≤ 5 mg/L. Which jug?'),
            [
              [q('Can A vì có tổng chất tan thấp nhất bảng, chỉ 10 mg trong 1 lít', 'Jug A because 10 mg in 1 litre of solids is the lowest'),
                q('Can A ít chất tan, nhưng sắt tới 9 mg. Có vượt mức 5 mg không?', 'Jug A is low in solids, yet has 9 mg of iron. Is that over the 5 mg limit?')],
              [q('Can B vì có lượng sắt thấp nhất bảng, chỉ 1 mg trong 1 lít', 'Jug B because 1 mg in 1 litre of iron is the lowest'),
                q('Can B ít sắt, nhưng chất tan tới 240 mg. Có vượt mức 100 mg không?', 'Jug B is low in iron, yet has 240 mg of solids. Is that over the 100 mg limit?')],
              [q('Can C vì chất tan 30 mg và sắt 2 mg trong 1 lít đều đạt mức', 'Jug C: 30 mg solids and 2 mg iron in 1 litre both pass'),
                q('Can C đạt cả hai: chất tan 30 mg không quá 100 mg, sắt 2 mg không quá 5 mg.', 'Jug C meets both: 30 mg solids is within 100 mg, and 2 mg iron is within 5 mg.'), true],
              [q('Can D vì cả chất tan 180 mg lẫn sắt 7 mg đều nằm mức giữa', 'Jug D because 180 mg solids and 7 mg iron sit in the middle'),
                q('Con so từng số của can D với hai mức: 100 mg chất tan và 5 mg sắt. Có đạt mức nào không?', 'Compare each number for Jug D with the limits: 100 mg solids and 5 mg iron. Does it meet either?')]
            ],
            q('Chỉ có can C đạt cả hai mức: chất tan 30 mg và sắt 2 mg trong 1 lít. Can A dư sắt, can B dư chất tan, còn can D dư cả hai.', 'Only Jug C meets both limits: 30 mg solids and 2 mg iron per litre. Jug A has too much iron, Jug B too many solids, and Jug D too much of both.'),
            { svg: figP6, alt: q('Bảng bốn can nước giả sử: A 10 mg, 9 mg; B 240 mg, 1 mg; C 30 mg, 2 mg; D 180 mg, 7 mg; hỏi can đạt ≤ 100 mg và sắt ≤ 5 mg.', 'Table of four jugs: A 10 mg, 9 mg; B 240 mg, 1 mg; C 30 mg, 2 mg; D 180 mg, 7 mg; asks which meets ≤ 100 mg and ≤ 5 mg iron.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống giả sử về một ngăn bình cạn mau, so sánh hai loại nút thông hơi và xử lí an toàn khi banh lăn vô góc để bình.',
          'Three made-up cases about one fast-draining cell, comparing two vent caps, and staying safe near shop batteries.'),
        questions: [
          mc('c8bw-a1', 'real-world',
            q('Giả sử một bình sáu ngăn của xe tải, tháng nào cũng có đúng một ngăn cạn mau gấp mấy lần năm ngăn kia. Nghi gì và thợ kiểm sao?',
              'Suppose on a six-cell truck battery, one cell runs low several times faster than the other five every month. What to suspect and test?'),
            [
              [q('Nghi nắng chiếu riêng ngăn đó; thợ che bạt rồi đo lại mực nước sau một tháng', 'Suspect sun on that one cell; the mechanic shades it and rechecks after a month'),
                q('Sáu ngăn nằm sát nhau trong một vỏ. Nắng có làm riêng một ngăn cạn mau gấp mấy lần không?', 'Six cells sit side by side in one case. Could sun drain just one several times faster?')],
              [q('Nghi vỏ nứt rỉ; thợ đeo găng, kính, lau khô đặt lên giấy quỳ tím thử', 'Suspect a leak; gloved mechanic sets dry case on purple litmus in tray'),
                q('Đặt bình khô lên giấy quỳ tím trong khay qua đêm giúp phát hiện ngay vệt ướt hoá đỏ dưới ngăn rỉ.', 'Setting the dry battery on purple litmus in a tray overnight reveals a wet red spot under any leak.'), true],
              [q('Nghi lần trước đọc nhầm vạch; thợ kẻ lại vạch trên vỏ rồi thôi', 'Suspect a misread line last time; the mechanic redraws the line and stops there'),
                q('Tháng nào cũng đúng ngăn đó. Đọc nhầm có lặp lại y như vậy hoài không?', 'It is the same cell every month. Would a misreading repeat exactly like that?')],
              [q('Nghi ngăn đó ít acid hơn; thợ đo nồng độ cả sáu ngăn đúng một lần', 'Suspect less acid in that cell; the mechanic measures all six cells just once'),
                q('Đo nồng độ xong thì thợ đã biết phần chất lỏng đi đâu chưa?', 'Would that reading show the mechanic where the liquid went?')]
            ],
            q('Chỉ một ngăn cạn mau bất thường gợi ý vỏ ngăn đó bị nứt làm dung dịch rỉ ra ngoài. Thợ đeo găng, kính, lau khô vỏ rồi đặt bình lên giấy quỳ tím trong khay qua đêm; chỗ dưới ngăn đó ướt và hoá đỏ là đúng.',
              'One cell draining far faster points to a cracked wall leaking liquid. A gloved, goggled mechanic dries the case and sets it on purple litmus in a tray overnight; a wet red patch below that cell confirms it.'),
            { svg: figA1, alt: q('Bình ắc quy sáu ngăn có riêng ngăn đầu cạn thấp hơn năm ngăn kia chỉ mũi tên sang ô dấu hỏi.', 'A six-cell battery with only the first cell much lower points to a question mark box.') }),
          mc('c8bw-a2', 'real-world',
            q('Giả sử hãng muốn biết nút thông hơi loại X hay loại Y giữ nước tốt hơn. Cách so nào công bằng nhất?',
              'Suppose a maker wants to test whether vent cap X or vent cap Y keeps water better. Which comparison is fairest?'),
            [
              [q('Gắn nút X cho 1 bình mới, gắn nút Y cho 1 bình cũ rồi nhìn mắt sau 30 ngày', 'Put cap X on 1 new battery and cap Y on 1 old one, eyeball after 30 days'),
                q('Khác bình mới cũ, chỉ thử 1 bình và nhìn bằng mắt thì có công bằng và chính xác không?', 'Mixing old and new batteries with 1 trial and only eyeballing—is that fair or accurate?')],
              [q('Thử nút X ở phòng mát còn thử nút Y ngoài sân nắng gắt suốt 30 ngày', 'Test cap X in a cool room and cap Y outside in hot sun for 30 days'),
                q('Nhiệt độ khác hẳn nhau làm lượng nước bay hơi khác nhau; như vậy có công bằng cho nút X và Y không?', 'Different temperatures change evaporation—is that a fair comparison of caps X and Y?')],
              [q('Gắn nút X sạc liên tục 30 ngày, còn gắn nút Y để yên không sạc gì cả', 'Charge cap X continuously for 30 days while leaving cap Y resting uncharged'),
                q('Chỉ sạc một bên làm bên đó tách khí mất nước nhiều hơn hẳn; như vậy có so đúng hai loại nút không?', 'Charging only one side causes far more gas loss—does that test the caps fairly?')],
              [q('Mỗi loại 5 bình y như nhau, sạc như nhau, cân trước và sau 30 ngày', 'Use 5 matching batteries per cap, charge alike, weigh before and after 30 days'),
                q('Giữ giống hệt bình, dung dịch, cách sạc, nhiệt độ và cân 5 bình mỗi loại trước sau 30 ngày giúp so công bằng.', 'Matching batteries, fill, charging and temperature while weighing 5 per cap over 30 days gives a fair test.'), true]
            ],
            q('Muốn so công bằng nút X và nút Y, hãng cần dùng bình cùng loại, cùng lượng dung dịch lúc đầu, cùng cách sạc và nhiệt độ, rồi cân bình trước và sau 30 ngày, mỗi loại 5 bình.',
              'For a fair check of caps X and Y, use identical batteries, starting liquid, charging and temperature, and weigh 5 batteries of each type before and after 30 days.'),
            { svg: figA2, alt: q('Ba khung trung tính: bình gắn nút X, bình gắn nút Y và ô dấu hỏi về cách so sánh công bằng.', 'Three neutral frames: battery with cap X, battery with cap Y, and a question mark box asking how to compare fairly.') }),
          {
            id: 'c8bw-a3', type: 'open', kind: 'explain',
            prompt: q('Hai anh em chơi banh trước tiệm sửa xe, banh lăn vô góc để mấy bình ắc quy, em chạy lại tính thò tay lấy. Con nói gì và làm gì?',
              'You and your younger sibling play ball outside a repair shop; the ball rolls among stacked batteries and your sibling reaches for it. What do you say and do?'),
            figure: { svg: figA3, alt: q('Góc xưởng có bình ắc quy và trái banh nằm sát bên chỉ mũi tên sang ô dấu hỏi xem con nói và làm gì.', 'A shop corner with a battery and a ball beside it points to a question mark box asking what to say and do.') },
            points: [
              q('Kêu em dừng lại ngay và lùi ra đứng xa góc để bình ắc quy.', 'Tell the child to stop at once and step far back from the batteries.'),
              q('Nói trong bình có acid, nếu dính vô tay hay người sẽ gây phỏng.', 'Explain the batteries hold acid that can burn skin if it gets on hands.'),
              q('Nhờ chú thợ sửa xe lấy trái banh ra giùm thay vì tự thò tay.', 'Ask the mechanic to fetch the ball instead of reaching in.')
            ],
            model: q('Con kêu em dừng lại ngay và đứng lùi ra xa góc để bình. Con nói cho em biết trong bình ắc quy có acid, lỡ dính vô tay hay mắt sẽ bị phỏng rất nguy hiểm. Sau đó con nhờ chú thợ sửa xe lấy trái banh ra giùm.',
              'I tell my sibling to stop right away and step back from the battery corner. I explain that batteries contain acid that can burn hands or eyes badly, then ask the mechanic to get the ball out for us.'),
            explain: q('Câu trả lời đầy đủ gồm ba ý: kêu em dừng lại và đứng xa, giải thích trong bình có acid dính tay gây phỏng, và nhờ chú thợ lấy banh giùm.',
              'A complete reply covers three points: tell the child to stop and step back, explain that battery acid burns skin, and ask the mechanic to retrieve the ball.')
          }
        ],
        mission: q('KHÔNG đụng bình ắc quy: hoà 1 muỗng cà phê muối ăn vô nửa li nước, dán băng keo đánh dấu mực nước, để chỗ thoáng xa em nhỏ 5 ngày, mỗi ngày đánh dấu 1 vạch, KHÔNG nếm; kẻ bảng ngày và mực nước. Tính trên giấy: li có 5 g muối trong 100 g dung dịch, khi còn 80 g thì nồng độ là mấy phần trăm; viết 2 câu: thứ gì mất đi, thứ gì ở lại, và muốn về nồng độ cũ thì thêm gì.',
          'NEVER touch any battery: dissolve 1 teaspoon of table salt in half a glass of water, tape a start mark, leave in an airy spot away from young children for 5 days, marking 1 line each day, NEVER taste; table days vs level. Compute on paper: 5 g salt in 100 g solution drops to 80 g—what is the new %? Write 2 sentences on what left, what stayed, and what restores the old %.')
      },
      review: {
        cards: [
          { id: 'c8bw-r1', front: q('Trong bình ắc quy nước chứa dung dịch gì; đâu là dung môi, đâu là chất tan?', 'What solution is in a wet battery, and which part is solvent or solute?'),
            back: q('Là dung dịch sulfuric acid H₂SO₄ loãng: nước là dung môi, còn sulfuric acid là chất tan.', 'Dilute sulfuric acid H₂SO₄: water is the solvent and sulfuric acid is the solute.') },
          { id: 'c8bw-r2', front: q('Vì sao dùng một thời gian thì mực chất lỏng trong bình ắc quy nước lại tụt xuống?', 'Why does the liquid level in a wet battery drop over time?'),
            back: q('Khi sạc, một phần nước tách thành khí hydrogen và oxygen (2H₂O → 2H₂ + O₂) thoát ra lỗ thông hơi; trời nóng nước cũng bay hơi.', 'During charging, part of the water splits into hydrogen and oxygen (2H₂O → 2H₂ + O₂) and escapes; heat also evaporates water.') },
          { id: 'c8bw-r3', front: q('Vì sao thợ châm nước cất chứ không châm thêm acid hay nước máy?', 'Why do mechanics add distilled water instead of more acid or tap water?'),
            back: q('Acid hầu như ở lại nên chỉ thiếu nước; thêm acid làm nồng độ quá cao, còn nước máy có chất tan tích tụ hại bản cực.', 'Acid mostly stays behind so only water is missing; extra acid over-concentrates it, while tap minerals harm plates.') },
          { id: 'c8bw-r4', front: q('Bình ắc quy sạc đầy có khoảng mấy phần trăm acid, và mực nước tối thiểu trên bản cực là bao nhiêu?', 'About what percent acid is in a full battery, and how high must liquid stay above the plates?'),
            back: q('Bình sạc đầy có chừng 34% acid theo khối lượng; mực dung dịch phải cao hơn mép trên bản cực ít nhất 3 mm.', 'A fully charged battery has about 34% acid by mass, and liquid must stay at least 3 mm above the top of the plates.') },
          { id: 'c8bw-r5', front: q('Cần nhớ quy tắc an toàn nào với bình ắc quy?', 'What safety rule must you follow around batteries?'),
            back: q('Không đụng, không mở bình ắc quy. Acid dính da hay mắt: xả nước sạch ít nhất 15 phút, kêu người lớn, gọi 115 hoặc 113.', 'Never touch or open batteries. Acid on skin or eyes: rinse with clean water at least 15 minutes, alert adults, call 115 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
