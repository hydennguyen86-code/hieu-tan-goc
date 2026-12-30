/* Lesson: c8-ink-stick — Mực tàu: sao muội đen không tan mà viết được chữ bền hàng trăm năm? /
 * Ink sticks: how can soot that never dissolves write words that last for centuries?:
 * muội đen là carbon ở dạng hạt rất nhỏ (muội gỗ thông cỡ 100 nm, muội dầu cỡ 30 nm; 1 nm là
 * một phần tỉ mét); đốt gỗ thông hay dầu khi thiếu không khí thì cháy không hết, sinh nhiều muội,
 * còn đủ không khí thì carbon cháy gần hết với oxygen thành khí carbon dioxide; đốt là biến đổi
 * hoá học, còn giã, trộn, ép khuôn, phơi, mài là biến đổi vật lí; muội không tan trong nước mà
 * nhờ keo da trâu bò (protein) tan trong nước ấm bọc quanh từng hạt giữ hạt lơ lửng đều, lâu lắng
 * và dán vào sợi giấy khi khô; nước mực không phải dung dịch của muội; thêm nước thì hạt thưa dần
 * tạo nhiều độ xám; thỏi mực nhào muội với keo, giã kĩ, ép khuôn, phơi chậm tránh nứt (đã tìm thấy
 * thỏi mực trong mộ thời Bắc Tống 960–1127); carbon ở nhiệt độ thường hầu như không phản ứng với
 * oxygen, nước, ánh sáng nên khó phai, nhưng keo gặp nước mềm ra khiến nét chữ có thể lem; tranh
 * Đông Hồ (Bắc Ninh) dùng than lá tre vàng đốt rồi vẩy nước dập kịp lúc, ngâm lâu, trộn hồ nếp
 * (đốt quá tay thành tro trắng xám thì mất màu đen); an toàn không tự đốt dầu, đốt lá hay hơ bát
 * trên lửa (bài mở rộng của phần Phản ứng hoá học và Dung dịch, KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Bảo tàng Penn, John Winter,
 *   https://www.penn.museum/sites/expedition/chinese-ink/ [trích]:
 *   thành phần chính là muội carbon và keo động vật; đốt gỗ thông trong chỗ hạn chế không khí;
 *   keo giúp hạt phân tán; phơi chậm kẻo nứt; rất bền với ánh sáng.
 * - Bảo tàng Quốc gia Nghệ thuật châu Á, Smithsonian,
 *   https://asia.si.edu/explore-art-culture/art-stories/materials-techniques/ink/ [trích]:
 *   mài thỏi mực với nước trên nghiên; độ đen tuỳ lượng nước.
 * - NIST,
 *   https://www.nist.gov/publications/characterization-chinese-ink-size-and-surface [trích]:
 *   keo phủ trên mặt hạt muội, giữ vai trò quan trọng để hạt phân tán.
 * - npj Heritage Science 2025,
 *   https://www.nature.com/articles/s40494-025-01976-5 [trích]:
 *   thỏi mực trong mộ thời Bắc Tống (960–1127); hạt muội thông khoảng 100 nm, muội dầu khoảng
 *   30 nm; keo giúp hạt không lắng và bám giấy.
 * - CAMEO, Bảo tàng Mĩ thuật Boston,
 *   https://cameo.mfa.org/wiki/China_ink [trích]:
 *   rất bền với ánh sáng nhưng có thể bị nước ảnh hưởng.
 * - Viện Văn hoá Nghệ thuật quốc gia,
 *   https://disan.vicast.org.vn/pages/di-san/0/124/Lang-nghe-truyen-thong-tranh-Dong-Ho.html [trích]:
 *   đen Đông Hồ từ than lá tre vừa rụng, cháy đến đâu vẩy nước tắt đến đấy, ngâm vài năm, trộn hồ nếp.
 * - Tạp chí Văn hoá Nghệ thuật,
 *   https://vanhoanghethuat.vn/gia-tri-doc-dao-dac-sac-va-tinh-te-cua-truyen-thong-tranh-dan-gian-dong-ho-77750175.html [trích]:
 *   đốt quá thì thành tro, không có màu.
 *
 * Lưu ý số liệu và phạm vi: đèn dầu vặn cao thì khói, đáy nồi bám muội, chấm nước bằng giấy thấm
 * và bút dạ phai nắng là kiến thức chung. Gọi "hạt lơ lửng", không dạy "hệ keo" như thuật ngữ phải
 * học; không hướng dẫn tự đốt lấy muội. Mọi số liệu trong câu hỏi (tỉ lệ 3 : 2, 20 thỏi, 30 g,
 * bảng bốn bát A–D, tình huống cửa sổ nắng và đổ nước) cùng các ca ở trò 1 đều là giả sử (ghi rõ
 * trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-ink-stick/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, ellipse = D.ellipse, poly = D.poly,
    bowl = D.bowl, inkstone = D.inkstone, inkStick = D.inkStick, sootGrain = D.sootGrain,
    flameBowl = D.flameBowl, paperSheet = D.paperSheet;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    LINE = '#334155', SURF = '#0284c7', MIST = '#e0f2fe', SLATE = '#64748b',
    AMBER = '#d97706', ORANGE = '#ea580c', YELLOW = '#fde047',
    SOOT = '#1e293b', INK_DARK = '#0f172a', INK_PALE = '#94a3b8',
    WATER = '#bae6fd';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (nm|mm|cm|m|g|kg|mL|lít|L|%|°C|giây|phút|giờ|ngày|tuần|tháng|năm|lần|bát|thỏi|phần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (nm|mm|cm|m|g|kg|mL|litres?|L|%|°C|seconds?|minutes?|hours?|days?|weeks?|months?|years?|times?|bowls?|sticks?|parts?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: soot stirred in water alone -> ? ---------- */
  var figHook = card(
    rect(24, 34, 152, 122, '#ffffff', SLATE, 2.2, 10) +
    bowl(56, 66, 88, 74, { fill: WATER }) +
    dot(90, 50, 4.5, SOOT) + dot(102, 46, 4, SOOT) + dot(112, 52, 4.5, SOOT) +
    go(186, 95, 224, 95, AMBER, 5) +
    rect(236, 34, 140, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(306, 108, '?', RED, 36) +
    lab(100, 198, 'muội + nước', 'soot + water', BLUE) +
    lab(300, 198, 'viết ra sao?', 'how it writes?', RED),
    240
  );

  /* ---------- learning chain 1: soot size -> soot doesn't dissolve -> glue coats -> suspended & sticks ---------- */
  var figSootSize = card(
    sootGrain(100, 92, 28) +
    path('M200,20 V162', '#cbd5e1', 2) +
    sootGrain(300, 92, 8.5) +
    lab(100, 198, 'thông: 100 nm', 'pine: 100 nm', INK) +
    lab(300, 198, 'dầu: 30 nm', 'oil: 30 nm', BLUE),
    240
  );

  var figNoDissolve = card(
    bowl(44, 52, 112, 92, { fill: WATER, clumps: true, scum: true, sediment: 16 }) +
    path('M200,20 V162', '#cbd5e1', 2) +
    paperSheet(246, 48, 108, 96, { patchy: true }) +
    lab(100, 198, 'vón, lắng đáy', 'clumps & sinks', RED) +
    lab(300, 198, 'nét loang lổ', 'patchy stroke', RED),
    240
  );

  var figGlueCoat = card(
    rect(24, 24, 352, 136, '#fffbeb', AMBER, 2, 10) +
    sootGrain(88, 70, 11, { glue: true }) +
    sootGrain(200, 62, 11, { glue: true }) +
    sootGrain(312, 74, 11, { glue: true }) +
    sootGrain(142, 124, 11, { glue: true }) +
    sootGrain(258, 122, 11, { glue: true }) +
    lab(200, 198, 'keo bọc quanh từng hạt', 'glue coats each grain', AMBER),
    240
  );

  var figStickPaper = card(
    bowl(44, 52, 112, 92, { fill: INK_DARK, evenSpecks: true }) +
    path('M200,20 V162', '#cbd5e1', 2) +
    paperSheet(246, 48, 108, 96, { line1: INK_DARK }) +
    lab(100, 198, 'hạt lơ lửng', 'suspended bits', BLUE) +
    lab(300, 198, 'khô: bám giấy', 'dry: sticks', GREEN),
    240
  );

  /* ---------- learning chain 2 (BEFORE c2: low-air burning, chemical vs physical, slow drying — NO open-air CO2!) ---------- */
  var figBurnLowAir = card(
    rect(54, 24, 292, 136, '#ffffff', SLATE, 2, 10) +
    flameBowl(200, 96, { hood: true }) +
    lab(200, 198, 'thiếu khí: nhiều muội', 'low air: lots of soot', RED),
    240
  );

  var figChemPhys = card(
    flameBowl(100, 96, { hood: true }) +
    path('M200,20 V162', '#cbd5e1', 2) +
    inkStick(246, 52, 108, 42) +
    inkstone(254, 108, 92, 46, { shape: 'square', pool: INK_DARK }) +
    lab(100, 198, 'đốt: hoá học', 'burn: chemical', RED) +
    lab(300, 198, 'ép, mài: lí', 'press: physical', BLUE),
    240
  );

  var figSlowDry = card(
    path('M64,50 Q100,32 136,50', SURF, 3, ' stroke-linecap="round"') +
    inkStick(46, 72, 108, 52) +
    path('M200,20 V162', '#cbd5e1', 2) +
    dot(300, 42, 12, YELLOW, ORANGE) +
    inkStick(246, 72, 108, 52, { cracked: true }) +
    lab(100, 198, 'phơi mát: bền', 'cool dry: intact', GREEN) +
    lab(300, 198, 'nắng gắt: nứt', 'hot sun: cracks', RED),
    240
  );

  /* ---------- learning chain 3 (AFTER c2): full air -> grey shades -> carbon stable -> sun vs water -> Dong Ho ---------- */
  var figBurnAir = card(
    flameBowl(100, 96, { hood: true }) +
    path('M200,20 V162', '#cbd5e1', 2) +
    flameBowl(300, 96, { hood: false }) +
    lab(100, 198, 'ít khí: muội', 'low air: soot', INK) +
    lab(300, 198, 'đủ khí: CO₂', 'full air: CO₂', BLUE),
    240
  );

  var figGreyShades = card(
    rect(28, 44, 96, 104, INK_DARK, LINE, 2, 10) +
    dot(54, 72, 3, '#e2e8f0') + dot(82, 68, 3, '#e2e8f0') + dot(98, 96, 3, '#e2e8f0') +
    dot(64, 114, 3, '#e2e8f0') + dot(90, 124, 3, '#e2e8f0') +
    rect(152, 44, 96, 104, '#64748b', LINE, 2, 10) +
    dot(180, 78, 3, SOOT) + dot(218, 86, 3, SOOT) + dot(196, 118, 3, SOOT) +
    rect(276, 44, 96, 104, '#cbd5e1', LINE, 2, 10) +
    dot(308, 84, 3, SOOT) + dot(342, 116, 3, SOOT) +
    lab(200, 198, 'thêm nước: xám nhạt dần', 'more water: turns greyer', BLUE),
    240
  );

  var figCarbonStable = card(
    dot(64, 86, 20, YELLOW, ORANGE) +
    go(94, 86, 148, 86, AMBER, 4) +
    paperSheet(162, 36, 114, 114, { line1: INK_DARK }) +
    rect(300, 62, 64, 58, '#ffffff', GREEN, 2.4, 10) +
    same(332, 98, 'C', INK, 30) +
    lab(200, 198, 'carbon bền dưới ánh sáng', 'carbon resists sunlight', GREEN),
    240
  );

  var figSunWater = card(
    paperSheet(46, 44, 108, 104, { line1: INK_DARK, line2: '#fca5a5' }) +
    path('M200,20 V162', '#cbd5e1', 2) +
    paperSheet(246, 44, 108, 104, { line1: INK_DARK, wet: true }) +
    lab(100, 198, 'bền với nắng', 'resists sun', GREEN) +
    lab(300, 198, 'ướt vẫn lem', 'blurs if wet', RED),
    240
  );

  var figDongHo = card(
    ellipse(62, 84, 26, 9, '#facc15', AMBER, 1.8) +
    ellipse(74, 106, 24, 8, '#eab308', AMBER, 1.8) +
    dot(64, 54, 5, WATER, SURF) + dot(84, 58, 5, WATER, SURF) +
    go(118, 92, 152, 92, BLUE, 4) +
    poly('166,124 200,66 234,124', SOOT, INK, 2) +
    go(248, 92, 282, 92, BLUE, 4) +
    bowl(294, 60, 84, 72, { fill: INK_DARK, evenSpecks: true }) +
    lab(200, 198, 'Đông Hồ: than tre + hồ', 'Dong Ho: leaf char + paste', INK),
    240
  );

  /* ---------- summary diagram ---------- */
  var figSummary = card(
    flameBowl(64, 80, { hood: true }) +
    go(116, 76, 148, 76, AMBER, 5) +
    inkStick(162, 56, 76, 40) +
    go(248, 76, 280, 76, BLUE, 5) +
    paperSheet(294, 34, 78, 86, { line1: INK_DARK }) +
    path('M20,138 H380', '#cbd5e1', 2) +
    path('M200,146 V268', '#cbd5e1', 2) +
    lab(100, 176, 'hạt 30–100 nm', '30–100 nm bits', INK) +
    lab(300, 176, 'keo giữ tách', 'glue separates', AMBER) +
    lab(100, 234, 'đốt: hoá học', 'burn: chemical', BLUE) +
    lab(300, 234, 'bền, sợ nước', 'keep it dry', RED),
    276
  );

  /* ---------- question figures (NO answers shown, neutral frames!) ---------- */
  var figC1 = card(
    rect(14, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    same(70, 58, 'A', INK, 22) +
    bowl(36, 78, 68, 66, { fill: INK_DARK, evenSpecks: true }) +
    rect(144, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    same(200, 58, 'B', INK, 22) +
    bowl(166, 78, 68, 66, { fill: WATER, clumps: true, sediment: 16 }) +
    rect(274, 34, 112, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'sao A đều, B vón lắng?', 'why A even, B clumps?', BLUE),
    244
  );

  var figC2 = card(
    rect(14, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    flameBowl(70, 102, { hood: true }) +
    rect(144, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    flameBowl(200, 102, { hood: false }) +
    rect(274, 34, 112, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'mở thoáng: carbon đi đâu?', 'open air: where is C?', BLUE),
    244
  );

  var figP1 = card(
    rect(14, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    inkstone(30, 68, 80, 64, { shape: 'square', pool: INK_DARK, stick: true }) +
    rect(144, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    bowl(166, 66, 68, 72, { fill: INK_DARK, evenSpecks: true }) +
    rect(274, 34, 112, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'chất nào tan, không tan?', 'what dissolves or not?', BLUE),
    244
  );

  var figP2 = card(
    rect(14, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    bowl(36, 66, 68, 72, { fill: INK_DARK }) +
    rect(144, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    bowl(166, 66, 68, 72, { fill: WATER }) +
    rect(274, 34, 112, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'Mai nhầm ở chỗ nào?', 'where is Mai wrong?', RED),
    244
  );

  var figP3 = card(
    rect(14, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    ellipse(68, 86, 28, 10, '#facc15', AMBER, 1.8) +
    ellipse(74, 108, 26, 9, '#eab308', AMBER, 1.8) +
    rect(144, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    poly('176,128 200,66 224,128', ORANGE, RED, 2) +
    poly('188,124 200,88 212,124', YELLOW, null, 0) +
    rect(274, 34, 112, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'cháy tới cùng: thu gì?', 'burn to end: what left?', BLUE),
    244
  );

  var figP4 = card(
    rect(14, 24, 82, 118, '#f8fafc', SLATE, 2, 12) +
    inkStick(26, 42, 58, 22) +
    inkStick(26, 72, 58, 22) +
    inkStick(26, 102, 58, 22) +
    rect(106, 18, 280, 56, MIST, SURF, 2, 10) +
    lab(246, 41, '20 thỏi · 30 g', '20 sticks · 30 g', BLUE) +
    rect(106, 86, 280, 56, '#f1f5f9', SLATE, 2, 10) +
    lab(246, 109, 'muội : keo = 3 : 2', 'soot : glue = 3 : 2', INK) +
    lab(200, 188, 'Cần ? g muội đen', 'How many g of soot?', RED),
    232
  );

  var figP5 = card(
    poly('34,54 44,24 54,54', ORANGE, RED, 1.6) +
    dot(44, 18, 3, SOOT) +
    inkstone(332, 22, 48, 32, { shape: 'square', pool: INK_DARK }) +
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
    lab(200, 26, 'Bốn bát thử sau 1 giờ', 'Four test bowls after 1 h', BLUE) +

    rect(8, 60, 40, 104, MIST, SLATE, 2, 8, ' class="bowl-row"') + same(28, 120, 'A', INK, 22) +
    rect(54, 60, 338, 104, '#ffffff', SLATE, 2, 8) +
    lab(223, 83, 'muội, nước', 'soot, water', INK) +
    lab(223, 132, 'lắng vón · dính ra tay', 'clumps · rubs off', SLATE) +

    rect(8, 170, 40, 104, MIST, SLATE, 2, 8, ' class="bowl-row"') + same(28, 230, 'B', INK, 22) +
    rect(54, 170, 338, 104, '#ffffff', SLATE, 2, 8) +
    lab(223, 193, 'muội, ít keo, nước', 'soot, little glue, water', INK) +
    lab(223, 242, 'đen đều · bám giấy', 'even black · sticks', SLATE) +

    rect(8, 280, 40, 104, MIST, SLATE, 2, 8, ' class="bowl-row"') + same(28, 340, 'C', INK, 22) +
    rect(54, 280, 338, 104, '#ffffff', SLATE, 2, 8) +
    lab(223, 303, 'chỉ keo, nước', 'glue, water only', INK) +
    lab(223, 352, 'trong · không có màu', 'clear · no colour', SLATE) +

    rect(8, 390, 40, 104, MIST, SLATE, 2, 8, ' class="bowl-row"') + same(28, 450, 'D', INK, 22) +
    rect(54, 390, 338, 104, '#ffffff', SLATE, 2, 8) +
    lab(223, 413, 'muội, dư keo, ít nước', 'soot, extra glue, dry', INK) +
    lab(223, 462, 'đặc quánh · kẹt bút', 'thick paste · drags brush', SLATE) +

    lab(200, 520, 'Bát nào viết tốt nhất?', 'Which bowl writes best?', RED),
    560
  );

  var figA1 = card(
    rect(14, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    paperSheet(32, 54, 76, 86, { line1: INK_DARK, line2: RED }) +
    dot(102, 48, 8, YELLOW, ORANGE) +
    rect(144, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    paperSheet(162, 54, 76, 86, { line1: INK_DARK, line2: '#fecaca' }) +
    rect(274, 34, 112, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'sao mực tàu còn đen?', 'why ink stays black?', BLUE),
    244
  );

  var figA2 = card(
    rect(22, 36, 156, 118, '#ffffff', SLATE, 2.2, 10) +
    paperSheet(54, 52, 92, 86, { line1: INK_DARK, wet: true }) +
    go(190, 95, 234, 95, SURF, 5) +
    rect(246, 36, 132, 118, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(312, 108, '?', RED, 36) +
    lab(200, 198, 'đổ nước lên chữ: làm gì?', 'water spilled: what now?', RED),
    244
  );

  /* Neutral figure for a3: inkstone, evenly dark bowl, then neutral ? (NO answer shown!) */
  var figA3 = card(
    rect(14, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    inkstone(30, 68, 80, 64, { shape: 'square', pool: INK_DARK, stick: true }) +
    rect(144, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    bowl(166, 66, 68, 72, { fill: INK_DARK }) +
    rect(274, 34, 112, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'không tan, sao lâu lắng?', 'insoluble, stays up?', RED),
    244
  );

  var altSootSize = q('Hai hạt muội đen vẽ theo tỉ lệ: hạt muội gỗ thông bên trái cỡ 100 nm lớn hơn hẳn hạt muội dầu bên phải cỡ 30 nm.',
    'Two black soot grains drawn to scale: a 100 nm pine-soot grain on the left is far larger than a 30 nm oil-soot grain on the right.');
  var altGlueCoat = q('Năm hạt muội đen nằm tách rời nhau, quanh mỗi hạt đều có một vòng keo màu vàng bao bọc.',
    'Five black soot grains spaced apart, each surrounded by a yellow coating of dissolved glue.');
  var altBurnAir = q('Bên trái là đèn dầu chụp bát thiếu không khí tạo nhiều muội đen; bên phải mở thoáng nên carbon cháy thành khí CO₂.',
    'On the left, a hooded oil flame with limited air forms heavy black soot; on the right, open air burns carbon into CO₂ gas.');
  var altSunWater = q('Bên trái là tờ giấy có dòng mực tàu còn đen đậm bên dòng mực màu phai nhạt; bên phải là nét chữ mực tàu bị lem khi dính nước.',
    'On the left, a sheet with unfaded black ink beside faded coloured ink; on the right, ink strokes smudged by a drop of water.');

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
    id: 'c8-ink-stick',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng hoá học lớp 8. Thỏi mực đen mài với nước làm sao viết nét chữ đều và bền?',
      'Grade 8 chemistry extension. How does a black ink stick ground with water write such even, lasting strokes?'),
    terms: [
      q('muội đen', 'soot'),
      q('hạt lơ lửng', 'suspended particles'),
      q('keo da trâu bò', 'animal hide glue'),
      q('nghiên mực', 'inkstone'),
      q('than lá tre', 'bamboo-leaf charcoal')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Từ Điển Lịch Sử', verified: '2026-12-30', title: q('Quy trình làm tranh Đông Hồ', 'How Dong Ho prints are made (Vietnamese)'), url: 'https://www.youtube.com/watch?v=X8ywQqxhyhc' },
      { kind: 'video', lang: 'en', source: 'Goldthread', verified: '2026-12-30', title: q('Từ muội đen tới thỏi mực (không lời)', 'How to turn soot into precious ink sticks'), url: 'https://www.youtube.com/watch?v=zj3nBjas7Ns' }
    ],
    steps: {
      hook: {
        scenario: q('Lan cạo chút muội đen bám dưới đáy nồi nguội, đổ vào bát nước ấm rồi khuấy thật kĩ để thử pha mực vẽ tranh. Khuấy xong, Lan nhúng bút lông viết vài nét lên giấy trắng rồi chờ khô.',
          'Lan scrapes a bit of black soot from a cool pot bottom, pours it into warm water, and stirs hard to make ink for drawing. She dips a brush, writes a few strokes on paper, and lets them dry.'),
        prompt: q('Theo con, bát nước muội ấy và nét chữ khô sẽ trông thế nào?',
          'What do you think that bowl of soot water and dried strokes will look like?'),
        figure: { svg: figHook, alt: q('Bát nước đang thả bột muội đen vào khuấy, chỉ mũi tên sang ô dấu hỏi xem viết lên giấy sẽ ra sao.',
          'A bowl of water with black soot stirred in points to a question mark box asking how it will write.') },
        options: [
          { text: q('Đen bóng đều khắp bát, viết nét sắc và khô rồi bám rất chặt vào giấy', 'Glossy even black throughout, writing crisp strokes that stick tightly') },
          { text: q('Muội vón cụm, nét viết loang lổ, khô rồi chùi là dính bột đen ra tay', 'Soot clumps up, strokes look patchy, and dry marks rub off on hands') },
          { text: q('Muội tan hết làm nước trong veo không còn thấy màu đen nữa', 'Soot dissolves fully into clear water with no black left') }
        ],
        answer: 1,
        reveal: q('Muội **vón cụm và dễ bay bột**. Khuấy muội với nước không thôi thì hạt dính cục, nổi váng hoặc lắng đáy, nét viết loang lổ và khô rồi chùi ra tay. Vậy thợ làm mực tàu xưa thêm bí quyết gì để hạt muội đen viết nên chữ đều, bền hàng trăm năm?',
          'The soot **clumps and rubs off**. Stirring soot with water alone leaves clumps, floating scum or sediment, patchy strokes, and smudges when dry. What extra secret did traditional ink makers add so black soot could write even words lasting for centuries?')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều là mô hình giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cases in Game 1 are made-up models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'c8-ink-stick/lab',
        tasks: [
          { id: 'c8mt-t1', auto: true, text: q('Mở Mực sẽ ra sao? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How will the ink turn out? Get 4 cases right on the first guess.') },
          { id: 'c8mt-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell you? Get 4 cases right on the first guess.') },
          { id: 'c8mt-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm mực đậm hơn hay kém đi, và thay đổi nào hầu như không đổi?', 'Answer for yourself, then tick: in Game 1, which changes made ink darker or worse, and which changed almost nothing?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao muội đen không tan mà viết được chữ đều?', 'How does insoluble soot write even black strokes?'),
            items: [
              { svg: figSootSize, alt: altSootSize,
                text: q('Muội đen là các hạt carbon rất nhỏ: muội gỗ thông cỡ 100 nm, muội dầu cỡ 30 nm.', 'Black soot is tiny carbon grains: pine-wood soot is about 100 nm wide, oil soot about 30 nm.') },
              { svg: figNoDissolve, alt: q('Bát muội khuấy với nước bị vón cục, nổi váng, lắng đáy; tờ giấy bên cạnh có nét vẽ loang lổ.', 'A bowl of soot and water clumps, floats scum, and settles; beside it, paper shows patchy strokes.'),
                text: q('1 nm là một phần tỉ mét nên mắt không thấy từng hạt; muội không tan trong nước.', '1 nm is a billionth of a metre, so eyes miss single grains, and soot never dissolves in water.') },
              { svg: figGlueCoat, alt: altGlueCoat,
                text: q('Keo da trâu bò (protein) tan trong nước ấm, bọc quanh từng hạt muội để chúng tách nhau ra.', 'Animal hide glue (protein) dissolves in warm water and coats each soot grain so grains stay apart.') },
              { svg: figStickPaper, alt: q('Bát nước mực đen đều có hạt muội rắn lơ lửng; bên phải là tờ giấy khô có nét chữ đen bám chặt.', 'An evenly black ink bowl holds suspended solid soot; on the right, dry paper holds crisp black strokes.'),
                text: q('Nước mực vì thế gồm hạt muội rắn lơ lửng; khi khô, lớp keo dán hạt muội vào sợi giấy.', 'Ground ink thus holds suspended solid soot; when dry, the glue sticks soot grains onto paper fibres.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8mt-c1', 'explain',
              q('Giả sử hai bát cùng muội và nước; bát A thêm chút keo da trâu đã tan, bát B không. Sau một giờ, bát A đen đều, bát B vón lắng. Vì sao?',
                'Suppose two bowls hold equal soot and water; bowl A has dissolved hide glue, bowl B has none. After an hour, bowl A stays evenly black while bowl B clumps and settles. Why?'),
              [
                [q('Keo làm muội biến thành chất tan hoàn toàn trong nước ấm', 'Glue turns soot into a substance fully dissolved in warm water'),
                  q('Muội carbon có tan vào nước thành dung dịch như đường hay muối được không?', 'Can carbon soot ever dissolve into water like sugar or table salt?')],
                [q('Nước bát A đặc quánh như mật ong nên hạt không thể chìm xuống', 'Water in bowl A gets thick like honey so grains cannot sink down'),
                  q('Bát A chỉ thêm một chút keo tan để viết bằng bút lông, nước mực vẫn lỏng chứ đâu có đặc quánh.', 'Bowl A only has a little dissolved glue for brushing, so the ink stays fluid rather than thick like honey.')],
                [q('Keo bám quanh hạt muội giữ các hạt tách nhau nên lâu lắng', 'Glue coats soot grains, keeping them separate and slow to sink'),
                  q('Lớp keo da tan trong nước phủ quanh từng hạt muội nhỏ, ngăn chúng vón cụm nên mực đen đều rất lâu.', 'Dissolved hide glue coats each tiny soot grain, stopping clumping so the ink stays evenly black.'), true],
                [q('Bát B không có lớp màng trên mặt nên hạt muội chìm nhanh hơn', 'Bowl B has no top skin, making the soot grains sink faster'),
                  q('Bát B thậm chí hay nổi váng trên mặt mà các hạt bên trong vẫn vón lại; điều khác nhau giữa hai bát là gì?', 'Bowl B often even forms surface scum while grains still clump; what is the real difference between the bowls?')]
              ],
              q('Ở bát B không có keo nên các hạt muội không tan dính nhau thành cụm nặng và lắng xuống. Ở bát A, keo da tan trong nước bám quanh từng hạt nhỏ, giữ chúng tách rời nên lơ lửng rất lâu.',
                'Without glue in bowl B, insoluble soot grains stick into heavy clumps and sink. In bowl A, dissolved hide glue coats each tiny grain, keeping them separate and suspended for a long time.'),
              { svg: figC1, alt: q('Ba khung trung tính: bát A mực đen đều, bát B muội vón lắng ở đáy và ô dấu hỏi.', 'Three neutral frames: evenly black bowl A, clumped and settled bowl B, and a question mark box.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Keo chỉ giúp đúc thỏi mực cho cứng?” Không. Keo còn giữ hạt muội tách nhau trong nước và dán hạt vào sợi giấy khi khô.', '“Does glue only harden the ink stick?” No. Glue also keeps soot grains apart in water and binds them to paper when dry.') },
          {
            type: 'chain',
            title: q('Làm ra muội đen và đúc thành thỏi mực', 'Making black soot and moulding ink sticks'),
            items: [
              { svg: figBurnLowAir, alt: q('Ngọn đèn dầu đốt dưới bát chụp hạn chế không khí tạo lớp muội đen dày dưới đáy bát.', 'An oil flame burning under a bowl with limited air coats the inside with thick black soot.'),
                text: q('Đốt gỗ thông hay dầu trong chỗ thiếu không khí thì cháy không hết, tạo ra nhiều muội đen.', 'Burning pine wood or oil with too little air burns incompletely and makes plenty of black soot.') },
              { svg: figChemPhys, alt: q('Bên trái là ngọn lửa đốt sinh muội là biến đổi hoá học; bên phải là ép thỏi và mài mực là biến đổi vật lí.', 'On the left, burning to form soot is a chemical change; on the right, moulding and grinding are physical changes.'),
                text: q('Đốt là biến đổi hoá học vì sinh chất mới; giã, trộn, ép khuôn, phơi, mài là biến đổi vật lí.', 'Burning is a chemical change making new substances; pounding, mixing, moulding, drying, and grinding are physical changes.') },
              { svg: figSlowDry, alt: q('Bên trái là thỏi mực phơi mát còn nguyên vẹn; bên phải là thỏi mực phơi nắng gắt bị nứt gãy.', 'On the left, a shade-dried ink stick stays intact; on the right, a sun-baked ink stick cracks.'),
                text: q('Muội nhào với keo, giã rất nhiều lần, ép khuôn rồi phơi chậm nơi mát; khô quá nhanh thỏi sẽ nứt.', 'Soot is kneaded with glue, pounded many times, moulded, and dried slowly in shade; fast drying cracks the stick.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8mt-c2', 'explain',
              q('Giả sử thợ đốt cùng lượng dầu: chụp bớt không khí thì đáy bát nhiều muội, mở thoáng thì rất ít muội. Ở lần mở thoáng, phần carbon của dầu đi đâu?',
                'Suppose a maker burns equal oil: restricting air coats the bowl with soot, while open air leaves almost none. In open air, where did the oil’s carbon go?'),
              [
                [q('Cháy với oxygen tạo khí carbon dioxide rồi bay vào không khí', 'Burnt with oxygen into carbon dioxide gas escaping into the air'),
                  q('Khi đủ không khí, carbon trong dầu phản ứng gần hết với oxygen tạo thành khí carbon dioxide.', 'With plenty of air, carbon in the oil reacts nearly completely with oxygen to form carbon dioxide gas.'), true],
                [q('Tan hết vào hơi dầu chưa cháy rồi lắng đọng lại dưới đáy đèn', 'Dissolved back into unburnt oil and settled down at the lamp base'),
                  q('Cùng một lượng dầu đều đã cháy hết cả. Nếu dầu đã cháy sạch thì lấy đâu ra dầu lỏng để lắng lại?', 'The same amount of oil burnt up completely. If the oil is gone, where could liquid oil remain?')],
                [q('Bị ngọn lửa sáng thiêu mất hoàn toàn nên không còn nguyên tử C', 'Destroyed completely by the bright flame, leaving no C atoms'),
                  q('Ở bài Phản ứng hoá học, khi chất cháy đi thì các nguyên tử carbon có bị mất hẳn không?', 'From Chemical Reactions, are carbon atoms ever destroyed during burning?')],
                [q('Chuyển thành hơi nước trong suốt rồi bay lên cao cùng luồng khí', 'Turned into clear water vapour rising up with the warm airflow'),
                  q('Phân tử nước H₂O chỉ gồm hydrogen và oxygen. Vậy nguyên tử carbon có nằm trong hơi nước không?', 'Water H₂O contains only hydrogen and oxygen. Can carbon atoms be inside water vapour?')]
              ],
              q('Trong phản ứng cháy, nguyên tử carbon không mất đi. Thiếu không khí thì carbon cháy dở thành muội đen; đủ không khí thì carbon cháy gần hết với oxygen thành khí carbon dioxide bay đi.',
                'Carbon atoms are not lost during burning. With too little air they form black soot; with enough air they react almost completely with oxygen into carbon dioxide gas.'),
              { svg: figC2, alt: q('Ba khung trung tính: đèn dầu chụp bát bám nhiều muội, đèn mở thoáng sạch muội và ô dấu hỏi.', 'Three neutral frames: hooded oil lamp with heavy soot, open-air lamp with clean bowl, and a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Độ xám, độ bền trăm năm và màu đen Đông Hồ', 'Shades of grey, lasting strokes, and Dong Ho black'),
            items: [
              { svg: figBurnAir, alt: altBurnAir,
                text: q('Đủ không khí thì carbon cháy gần hết với oxygen thành khí carbon dioxide nên còn rất ít muội.', 'With enough air, carbon burns nearly completely with oxygen into carbon dioxide gas, leaving very little soot.') },
              { svg: figGreyShades, alt: q('Ba ô mực từ đen đậm sang xám vừa rồi xám nhạt khi thêm nước làm các hạt muội thưa dần.', 'Three ink swatches shift from deep black to mid grey to pale grey as added water spreads soot grains.'),
                text: q('Thỏi mực mài với chút nước trên nghiên; thêm nước thì hạt muội thưa dần, tạo nhiều độ xám.', 'Grinding the stick with water on an inkstone makes ink; more water spaces soot grains into grey tones.') },
              { svg: figCarbonStable, alt: q('Ánh nắng chiếu vào tờ giấy viết mực tàu, nét chữ đen và biểu tượng nguyên tố C vẫn nguyên vẹn.', 'Sunlight shines on a sheet of ink-stick writing while black strokes and the C symbol stay intact.'),
                text: q('Carbon ở nhiệt độ thường hầu như không phản ứng với oxygen, nước và ánh sáng nên nét chữ rất bền.', 'At room temperature carbon hardly reacts with oxygen, water, or light, so the black strokes last long.') },
              { svg: figSunWater, alt: altSunWater,
                text: q('Mực màu hay dùng chất màu tan nên dễ phai nắng; nét mực tàu bền nắng nhưng vẫn lem khi ướt.', 'Coloured inks often use soluble dyes that fade in sun; ink-stick writing resists sun yet blurs when wet.') },
              { svg: figDongHo, alt: q('Lá tre vàng gặp giọt nước dập thành đống than đen rồi trộn hồ nếp thành bát màu đen in tranh Đông Hồ.', 'Yellow bamboo leaves quenched with water become black charcoal mixed with rice paste for Dong Ho prints.'),
                text: q('Đen Đông Hồ (Bắc Ninh) làm từ lá tre vàng đốt rồi vẩy nước dập, ngâm lâu, trộn hồ nếp.', 'Dong Ho black (Bac Ninh) uses yellow bamboo leaves burnt, quenched with water, soaked long, and mixed with rice paste.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Khảo cổ đã tìm thấy một thỏi mực trong mộ thời Bắc Tống (960–1127), khoảng một nghìn năm trước, vẫn giữ nguyên hình dáng.', 'Archaeologists found an ink stick in a Northern Song tomb (960–1127), about a thousand years old, still intact.') },
          { type: 'callout', kind: 'myth', text: q('“Muội đen chính là tro?” Không. Muội là carbon khi cháy dở; cháy hết carbon thì chỉ còn tro trắng xám, không còn màu đen.', '“Is black soot just ash?” No. Soot is carbon from incomplete burning; once carbon burns away, only grey-white ash stays.') },
          { type: 'callout', kind: 'myth', text: q('“Chữ mực tàu khó phai nắng thì không sợ nước?” Không. Keo da động vật gặp nước mềm ra nên nét chữ ướt vẫn có thể lem.', '“If ink resists sunlight, is it waterproof?” No. Animal hide glue softens in water, so wet strokes can still smudge.') },
          { type: 'callout', kind: 'model', text: q('Cỡ hạt muội (30–100 nm) lấy từ nghiên cứu bảo tàng; mọi tỉ lệ cân, bảng bốn bát và ca trò 1 đều là giả sử.', 'Soot sizes (30–100 nm) come from heritage studies; all ratios, the four-bowl table, and Game 1 cases here are made up.') },
          { type: 'callout', kind: 'warning', text: q('Đốt lấy muội sinh khói và khí độc, dễ gây cháy nhà; con không tự đốt dầu, đốt lá hay hơ bát trên lửa.', 'Burning for soot makes smoke and toxic gas and risks house fire; never burn oil, leaves, or hold bowls over fire.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: đốt thiếu khí tạo muội, đúc thỏi mực rồi viết nét đen bền; nhớ hạt 30–100 nm, keo giữ tách, đốt là hoá học, chữ bền nhưng kị nước.', 'Summary diagram: low-air burning makes soot, moulded into an ink stick for lasting strokes; remember 30–100 nm grains, glue separates, burning is chemical, lasting yet keep dry.') },
        keyPoints: [
          { svg: figSootSize, alt: altSootSize, text: q('Muội là hạt carbon cực nhỏ (30–100 nm), không tan trong nước.', 'Soot is tiny carbon grains (30–100 nm) that never dissolve.') },
          { svg: figGlueCoat, alt: altGlueCoat, text: q('Keo da tan trong nước, bọc hạt muội giữ lơ lửng, bám giấy.', 'Dissolved hide glue coats soot, suspending it and binding to paper.') },
          { svg: figBurnAir, alt: altBurnAir, text: q('Đốt tạo muội là hoá học; giã, ép, phơi, mài là vật lí.', 'Burning to make soot is chemical; pounding, moulding, drying, grinding are physical.') },
          { svg: figSunWater, alt: altSunWater, text: q('Carbon bền nắng nên khó phai, nhưng keo gặp nước vẫn dễ lem.', 'Carbon resists sunlight so ink lasts, yet glue smudges when wet.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Bài Phản ứng hoá học phân biệt biến đổi có chất mới với biến đổi giữ nguyên chất cũ, rất rõ trong nghề làm mực.', 'Chemical Reactions separates changes making new substances from those keeping old ones, clearly seen in ink making.') },
          { lesson: 'c8-solutions', note: q('Bài Dung dịch phân biệt chất tan với chất rắn không tan; nhờ đó con nhận ra bản chất của nước mực khi mài.', 'Solutions distinguishes solutes from insoluble solids, helping you recognise what ground ink really is.') }
        ]
      },
      practice: {
        questions: [
          mc('c8mt-p1', 'connect',
            q('Ở bài Dung dịch con đã phân biệt chất tan và chất không tan. Khi mài thỏi mực tàu với nước ấm, trong bát mực đen đều ấy, chất nào tan và chất nào không tan?',
              'In Solutions you told solutes from insoluble solids. When grinding an ink stick with warm water into evenly black ink, which substance dissolves and which does not?'),
            [
              [q('Cả muội carbon và keo da đều tan hết tạo dung dịch đồng nhất', 'Both carbon soot and hide glue dissolve into one solution'),
                q('Nếu muội carbon tan được trong nước thì lúc chỉ khuấy muội với nước lã, muội có bị vón cục không?', 'If carbon soot dissolved in water, would soot clump up when stirred with plain water alone?')],
              [q('Chỉ keo da tan trong nước, còn hạt muội rắn không tan mà lơ lửng', 'Only hide glue dissolves in water; solid soot stays suspended'),
                q('Keo da là chất tan trong nước ấm, còn các hạt muội carbon là chất rắn không tan nằm lơ lửng.', 'Hide glue dissolves in warm water, while carbon soot remains insoluble solid grains suspended in it.'), true],
              [q('Muội carbon tan hết làm nước đen, còn keo da chìm xuống đáy nghiên', 'Carbon soot dissolves to blacken water; hide glue sinks to the base'),
                q('Trong hai thành phần muội và keo, thứ nào tan được trong nước ấm và thứ nào là hạt carbon rắn?', 'Between soot and hide glue, which one dissolves in warm water and which is solid carbon grains?')],
              [q('Cả muội carbon lẫn keo da đều không tan mà cùng nổi lên mặt nước', 'Neither carbon soot nor hide glue dissolves; both float on the top'),
                q('Nếu keo da cũng không tan trong nước ấm thì sao nó lan ra bọc quanh từng hạt muội được?', 'If hide glue did not dissolve in warm water, how could it spread around every soot grain?')]
            ],
            q('Nước mực tàu là hỗn hợp chứ không phải dung dịch của muội: chỉ keo da (protein) tan trong nước, còn các hạt muội carbon rắn không tan mà nằm lơ lửng đều trong nước.',
              'Ground ink is a mixture, not a solution of soot: only hide glue (protein) dissolves in the water, while insoluble solid carbon grains stay evenly suspended throughout.'),
            { svg: figP1, alt: q('Ba khung trung tính: thỏi mực đang mài trên nghiên, bát nước mực đen đều và ô dấu hỏi hỏi chất nào tan, chất nào không tan.', 'Three neutral frames: ink stick grinding on an inkstone, evenly black ink bowl, and a question mark box asking what dissolves or not.') }),
          mc('c8mt-p2', 'find-error',
            q('Thấy chén mực tàu để cả buổi vẫn đen đều không lắng, bạn Mai nói: “Muội đen chắc chắn đã tan hết vào nước như đường rồi.” Bạn Mai nhầm ở chỗ nào?',
              'Seeing a cup of ink stay evenly black all afternoon without settling, Mai says: “The black soot must have dissolved completely in water like sugar.” Where is Mai wrong?'),
            [
              [q('Muội chỉ tan được khi mài với nước sôi chứ không tan trong nước ấm', 'Soot dissolves only in boiling water rather than warm water'),
                q('Hạt muội là carbon rắn; dù dùng nước nóng hay nước nguội, muội có tan vào nước được không?', 'Soot is solid carbon; whether water is hot or cool, can carbon dissolve in water?')],
              [q('Đường cũng không hề tan trong nước mà chỉ lơ lửng thành hạt rất nhỏ', 'Sugar never really dissolves either and only floats as tiny grains'),
                q('Con nhớ lại bài Dung dịch: nước đường trong suốt là dung dịch thật hay là hạt rắn lơ lửng?', 'Recall Solutions: is clear sugar water a true solution or floating solid grains?')],
              [q('Mực đen đều là do keo tự nhuộm đen nước chứ không có hạt muội rắn', 'Even blackness comes from glue dyeing water without any soot grains'),
                q('Nếu chỉ hoà keo da với nước mà không có muội thì bát nước có màu đen hay trong nhạt?', 'If you dissolve hide glue in water without soot, does the water turn black or stay clear?')],
              [q('Muội không tan; hạt cực nhỏ có keo giữ nên lơ lửng lâu, không lắng', 'Soot never dissolves; glue keeps tiny grains floating evenly'),
                q('Để lâu không lắng là nhờ hạt muội siêu nhỏ được keo bọc tách rời, chứ muội vẫn là hạt rắn không tan.', 'Staying suspended comes from glue keeping tiny grains apart, not from soot dissolving like sugar.'), true]
            ],
            q('Mực đen đều, lâu lắng không có nghĩa là muội đã tan. Muội carbon vẫn là hạt rắn không tan; nhờ hạt cỡ 30–100 nm được keo bọc giữ tách nhau nên chúng lơ lửng rất lâu trong nước.',
              'Even blackness without settling does not mean soot dissolved. Carbon soot stays insoluble solid grains; glue coats the tiny 30–100 nm grains to keep them separate and suspended.'),
            { svg: figP2, alt: q('Ba khung trung tính: chén mực đen đều, chén nước đường trong suốt và ô dấu hỏi hỏi bạn Mai nhầm ở đâu.', 'Three neutral frames: evenly black ink cup, clear sugar-water cup, and a question mark box asking where Mai is wrong.') }),
          mc('c8mt-p3', 'what-if',
            q('Ở làng tranh Đông Hồ, thợ đốt lá tre vàng rồi vẩy nước dập kịp lúc để lấy màu đen. Giả sử người thợ để lá cháy tới cùng không dập, mẻ đốt thu được gì?',
              'In Dong Ho village, makers burn dry yellow bamboo leaves and splash water to stop the fire for black pigment. Suppose they let the leaves burn to the end—what do they get?'),
            [
              [q('Nhiều than đen mịn hơn hẳn vì lá tre được cháy thật kĩ hết nhựa', 'Far more fine black charcoal since every leaf burns thoroughly'),
                q('Khi lửa cháy tự do tới cùng trong không khí, phần carbon tạo màu đen còn ở lại hay cháy tiếp thành khí?', 'When flames burn freely to the end in air, does the black carbon stay or keep burning into gas?')],
              [q('Lớp hồ nếp dẻo sẵn nên không cần trộn thêm chất kết dính nào nữa', 'Ready sticky rice paste so no extra binder has to be mixed in later'),
                q('Đốt lá tre có tự sinh ra hồ nếp không, hay hồ nếp là thứ thợ trộn vào sau khi ngâm than?', 'Does burning bamboo leaves create rice paste, or do makers mix rice paste in afterwards?')],
              [q('Lớp tro trắng xám nhạt màu vì carbon cháy hết, hỏng mẻ màu đen', 'Pale grey-white ash as carbon burns out, ruining the black batch'),
                q('Cháy quá tay làm carbon phản ứng hết với oxygen, chỉ còn tro trắng xám không còn màu đen in tranh.', 'Burning too far consumes the carbon with oxygen, leaving pale ash useless for black printing pigment.'), true],
              [q('Nước mực lỏng chảy ra ngay dưới đống lá mà không cần ngâm lâu', 'Liquid ink flowing straight out without needing long soaking'),
                q('Đốt lá khô trên lửa sinh ra chất rắn khô hay tự chảy ra nước mực lỏng?', 'Does burning dry leaves over fire leave dry solids or make liquid ink flow out?')]
            ],
            q('Đốt lá tre lấy màu đen phải vẩy nước tắt đúng lúc để giữ lại phần carbon đen. Nếu để cháy tới cùng, carbon cháy hết thành khí carbon dioxide, chỉ còn tro trắng xám nên mất màu đen.',
              'Making black charcoal from bamboo leaves requires splashing water in time to keep carbon. Letting it burn to the end turns carbon into carbon dioxide, leaving only pale grey-white ash.'),
            { svg: figP3, alt: q('Ba khung trung tính: lá tre vàng, ngọn lửa cháy mạnh không dập và ô dấu hỏi hỏi sẽ thu được gì.', 'Three neutral frames: yellow bamboo leaves, an unchecked flame, and a question mark box asking what is left.') }),
          {
            id: 'c8mt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử thợ trộn muội và keo khô theo tỉ lệ khối lượng 3 : 2 để làm 20 thỏi, mỗi thỏi khô nặng 30 g (chỉ gồm muội và keo). Cần bao nhiêu gam muội?',
              'Suppose a maker mixes dry soot and glue in a 3 : 2 mass ratio to make 20 ink sticks, each weighing 30 g dry (soot and glue only). How many grams of soot are needed?'),
            figure: { svg: figP4, alt: q('Ba thỏi mực xếp chồng cạnh hai khung ghi 20 thỏi nhân 30 g và muội chia keo bằng 3 chia 2; bên dưới hỏi cần bao nhiêu gam muội đen.', 'Three stacked ink sticks beside boxes reading 20 sticks times 30 g and soot to glue equals 3 to 2; below asks how many grams of soot.') },
            answer: 360, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 240, feedback: q('240 g ứng với 2 phần keo khô. Đề đang hỏi khối lượng của chất nào trong tỉ lệ 3 : 2?', '240 g matches the 2 parts of dry glue. Which ingredient in the 3 : 2 ratio does the question ask for?') },
              { value: 400, feedback: q('400 g là lấy 2/3 của 600 g. Tỉ lệ 3 : 2 có tổng cộng mấy phần bằng nhau tất cả?', '400 g takes 2/3 of 600 g. How many equal parts are there altogether in a 3 : 2 ratio?') },
              { value: 300, feedback: q('300 g là chia đôi 600 g cho hai thứ bằng nhau. Tỉ lệ 3 : 2 có chia đều nửa này nửa kia không?', '300 g splits 600 g into two equal halves. Does a 3 : 2 ratio split them fifty-fifty?') }
            ],
            wrongFeedback: q('Con đã tính tổng khối lượng cả 20 thỏi rồi chia đều theo tổng số phần của tỉ lệ 3 : 2 chưa?', 'Have you found the total mass of all 20 sticks and split it by the total parts in the 3 : 2 ratio?'),
            hint: q('20 thỏi mỗi thỏi 30 g nặng tổng cộng bao nhiêu gam, và tỉ lệ 3 : 2 gồm tất cả mấy phần?', 'How many grams do 20 sticks of 30 g weigh altogether, and how many parts are in a 3 : 2 ratio?'),
            explain: q('Tổng khối lượng 20 thỏi khô là 20 · 30 = 600 g. Tỉ lệ 3 : 2 gồm 5 phần bằng nhau nên lượng muội cần là 600 : 5 · 3 = 360 g.',
              'Total dry mass of 20 sticks is 20 · 30 = 600 g. A 3 : 2 ratio has 5 equal parts, so the soot needed is 600 / 5 · 3 = 360 g.')
          },
          {
            id: 'c8mt-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm bước làm và dùng thỏi mực tàu theo đúng thứ tự.',
              'Put these five steps for making and using an ink stick in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối mũi tên, trên ô 1 là ngọn lửa sinh muội và trên ô 5 là nghiên mực.', 'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows, with a sooty flame above box 1 and an inkstone above box 5.') },
            items: [
              { text: q('Đốt dầu trong chỗ ít không khí và hứng lấy lớp muội đen', 'Burn oil in a low-air space and collect the black soot') },
              { text: q('Nhào đều muội đen với keo da ấm thành khối dẻo mịn', 'Knead the black soot with warm hide glue into smooth dough') },
              { text: q('Ép chặt khối dẻo vào khuôn gỗ để tạo hình thỏi mực', 'Press the smooth dough firmly into a wooden mould to shape sticks') },
              { text: q('Phơi chậm thỏi mực ở nơi râm mát cho khô dần mà không nứt', 'Dry the moulded stick slowly in cool shade so it will not crack') },
              { text: q('Mài thỏi mực khô với chút nước trên nghiên để lấy nước mực viết', 'Grind the dry ink stick with water on an inkstone to write') }
            ],
            wrongFeedback: q('Con kiểm từng cặp bước: bước đứng trước đã tạo ra nguyên liệu hay dạng mực cho bước ngay sau làm được chưa?', 'Check each pair of steps: does the earlier step produce what the next step needs to work on?'),
            hint: q('Chưa hứng được muội thì nhào với keo thế nào, và thỏi chưa khô thì đã mài trên nghiên được chưa?', 'Can you knead soot before collecting it, or grind a stick on an inkstone before it dries?'),
            explain: q('Thợ đốt dầu thiếu khí hứng muội trước, nhào muội với keo thành khối dẻo rồi ép vào khuôn. Thỏi mực cần phơi chậm nơi mát cho khô cứng, sau đó mới mài với nước trên nghiên để viết.',
              'Makers first burn oil with little air to collect soot, knead it with glue into dough, and mould it. The stick dries slowly in shade before being ground with water on an inkstone.')
          },
          mc('c8mt-p6', 'real-world',
            q('Bảng ghi bốn bát mực thử giả sử theo thành phần, trạng thái sau 1 giờ và khi chùi tay lúc nét đã khô. Bát nào viết chữ tốt nhất?',
              'This table lists four made-up test bowls by contents, look after 1 hour, and dry-stroke rub test. Which bowl writes best?'),
            [
              [q('Bát A vì không có keo nên giữ nguyên bột muội thuần chất', 'Bowl A as skipping glue keeps the soot completely pure'),
                q('Con xem kết quả của bát A: sau 1 giờ bị lắng vón, khô rồi chùi là dính ra tay thì viết có tốt không?', 'Check bowl A’s results: clumping after 1 hour and rubbing off when dry—is that good for writing?')],
              [q('Bát B vì nước mực đen đều sau 1 giờ và nét khô bám chắc giấy', 'Bowl B as ink stays even after 1 hour and dry marks stick'),
                q('Bát B có đủ muội, ít keo và nước nên hạt lơ lửng đen đều và nét khô bám tốt vào sợi giấy.', 'Bowl B balances soot, glue, and water so grains stay evenly suspended and dried strokes cling well.'), true],
              [q('Bát C vì nước keo trong suốt, sạch mịn và không hề bị vón cục', 'Bowl C as clear glue water stays smooth and never clumps up'),
                q('Bát C chỉ có keo và nước, không có chút muội nào. Dùng nước trong không màu có viết ra chữ đen được không?', 'Bowl C holds only glue and water with no soot at all. Can colourless liquid write visible black letters?')],
              [q('Bát D vì rất nhiều keo giúp nét mực bám lâu hơn các bát kia', 'Bowl D as extra glue makes strokes stick longer than others'),
                q('Con đọc dòng cuối của bát D: mực đặc quánh tới mức bút không kéo nổi thì làm sao viết nét mượt?', 'Check bowl D’s bottom line: if it is so thick that the brush drags, how can you write smoothly?')]
            ],
            q('Bát A thiếu keo nên vón lắng và bay bột. Bát C thiếu muội nên không có màu. Bát D quá nhiều keo, ít nước nên đặc quánh, kẹt bút. Chỉ bát B đen đều sau 1 giờ và bám giấy khi khô.',
              'Bowl A lacks glue, so it clumps and rubs off. Bowl C lacks soot, so it has no colour. Bowl D has too much glue and too little water, dragging the brush. Only bowl B stays even after 1 hour and sticks when dry.'),
            { svg: figP6, alt: q('Bảng bốn bát thử sau 1 giờ: A muội và nước, lắng vón, dính ra tay; B muội, ít keo và nước, đen đều, bám giấy; C keo và nước, trong, không có màu; D muội, rất nhiều keo và ít nước, đặc quánh, bút không kéo nổi.', 'Table of four test bowls after 1 hour: A soot and water, clumps, rubs off; B soot, little glue, and water, even black, sticks; C glue and water, clear, no colour; D soot, lots of glue, little water, thick paste, brush cannot pull.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế quanh độ bền và cách giữ chữ mực tàu. Các tình huống và tên người đều là giả sử.',
          'Three real-world situations about lasting ink and caring for ink-stick writing. All situations and names are made up.'),
        questions: [
          mc('c8mt-a1', 'explain',
            q('Giả sử một tờ giấy có dòng mực tàu và dòng bút dạ màu. Dán ở cửa sổ nắng vài tháng thì dòng bút dạ nhạt hẳn, dòng mực tàu còn đen. Vì sao?',
              'Suppose one sheet has a line in ink stick and a line in colour marker. Taped to a sunny window for months, the marker line fades badly while the ink stays black. Why?'),
            [
              [q('Hạt carbon bền dưới nắng, còn chất màu tan của bút dạ bị biến đổi', 'Carbon grains resist sunlight, while soluble marker dyes break down'),
                q('Carbon rất trơ dưới ánh sáng thường nên không phai, còn chất màu tan trong bút dạ bị ánh sáng làm biến đổi.', 'Carbon hardly reacts under ordinary light, whereas soluble dyes in markers break down in sunlight.'), true],
              [q('Mực tàu luôn phủ dày gấp nhiều lần nên ánh nắng không chiếu tới được', 'Ink stick coats the paper so thickly that sunlight cannot reach inside'),
                q('Nét mực tàu pha loãng thành màu xám rất mỏng vẫn bền nắng lâu năm; lớp dày có phải nguyên nhân chính không?', 'Even very thin pale grey ink washes resist sunlight for years; is thickness the real reason?')],
              [q('Bút dạ màu bay hơi hết nước nên kéo luôn cả chất màu ra khỏi giấy', 'Marker water evaporates and carries all the colour off the paper'),
                q('Nước hay dung môi trong nét bút dạ khô sạch chỉ sau vài giây, vậy sao phải vài tháng nắng nét mới nhạt hẳn?', 'Marker liquid dries in seconds—why would fading take months in sunlight instead of happening right away?')],
              [q('Keo da trong mực tàu phản xạ toàn bộ ánh nắng chiếu qua cửa kính', 'Hide glue in the ink stick reflects all sunlight from the window'),
                q('Màu đen hấp thụ ánh sáng mạnh chứ không phản xạ hết; thứ tạo màu bền dưới nắng là keo hay hạt carbon?', 'Black absorbs light strongly rather than reflecting it; is glue or carbon what keeps the colour stable?')]
            ],
            q('Hạt muội trong mực tàu là carbon, ở nhiệt độ thường hầu như không phản ứng với ánh sáng, oxygen hay nước nên nét chữ giữ đen rất lâu. Nhiều loại bút dạ dùng chất màu tan dễ bị ánh sáng làm biến đổi nên phai dần.',
              'Soot grains in ink sticks are carbon, which barely reacts with light, oxygen, or water at room temperature so writing stays black. Many colour markers use soluble dyes that sunlight breaks down, causing fading.'),
            { svg: figA1, alt: q('Ba khung trung tính: tờ giấy có dòng mực đen và dòng màu đỏ dưới nắng, tờ giấy sau vài tháng dòng đỏ nhạt hẳn còn dòng đen nguyên và ô dấu hỏi.', 'Three neutral frames: paper with black ink and red marker in sunlight, the same paper months later with faded red and dark black, and a question mark box.') }),
          mc('c8mt-a2', 'real-world',
            q('Giả sử con lỡ làm đổ ít nước sạch lên một bức chữ mực tàu vừa viết xong. Để hạn chế nét chữ bị lem hỏng, con nên làm gì trước tiên?',
              'Suppose you accidentally spill a little clean water onto a piece of ink-stick calligraphy. To keep the strokes from smudging badly, what should you do first?'),
            [
              [q('Lấy khăn vải chà mạnh qua lại nhiều lần cho chỗ ướt mau khô', 'Rub firmly back and forth with a cloth to dry the wet spot'),
                q('Khi gặp nước, lớp keo đang mềm ra và giấy yếu đi; chà mạnh sẽ làm hạt muội và sợi giấy ra sao?', 'When wet, the glue softens and paper weakens; what will firm rubbing do to the soot grains and paper?')],
              [q('Đưa tờ giấy lại thật sát ngọn lửa để nước bốc hơi thật nhanh', 'Hold the sheet very close to a flame so water steams off fast'),
                q('Đưa giấy sát ngọn lửa vừa làm cong nhăn bức chữ vừa dễ gây cháy nguy hiểm cho con.', 'Holding paper near a flame warps the sheet and creates a serious fire hazard.')],
              [q('Ngâm ngập cả tờ giấy vào chậu nước sạch cho mực loang thật đều', 'Soak the whole sheet in a basin of water so ink spreads evenly'),
                q('Ngâm cả tờ vào nước làm mềm lớp keo trên toàn bộ bức chữ, khiến mọi nét còn lại đều có nguy cơ lem.', 'Soaking the whole sheet softens glue across every stroke, risking smudges everywhere.')],
              [q('Để giấy phẳng, chấm nhẹ giấy thấm hút bớt nước và không chà', 'Lay it flat, blot gently with absorbent paper, and do not rub'),
                q('Đặt phẳng và chấm thẳng nhẹ nhàng giúp hút nước ra mà không kéo xê dịch hạt muội khi keo đang mềm.', 'Laying it flat and blotting gently lifts water away without dragging soot grains while glue is soft.'), true]
            ],
            q('Dù bền với ánh sáng, chữ mực tàu vẫn sợ nước vì keo da gặp nước sẽ mềm ra. Đặt phẳng và chấm nhẹ bằng giấy thấm hút bớt nước mà không chà giúp giữ hạt muội đúng chỗ, rồi để khô tự nhiên nơi mát.',
              'Although sunlight-resistant, ink-stick writing is vulnerable to water because hide glue softens when wet. Laying the sheet flat and gently blotting with absorbent paper removes water without dragging soot.'),
            { svg: figA2, alt: q('Tờ giấy chữ mực tàu bị dính giọt nước làm nhòe nhẹ, chỉ mũi tên sang ô dấu hỏi hỏi nên làm gì trước tiên.', 'An ink-stick calligraphy sheet with a spilled water drop points to a question mark box asking what to do first.') }),
          {
            id: 'c8mt-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con hỏi: “Đã bảo muội đen không tan trong nước, vậy sao khi mài mực tàu, muội không lắng ngay xuống đáy nghiên?” Con trả lời bạn thế nào?',
              'A friend asks: “You said black soot does not dissolve in water—then why doesn’t it sink straight to the bottom of the inkstone when we grind ink?” How do you answer?'),
            figure: { svg: figA3, alt: q('Ba khung trung tính: thỏi mực mài trên nghiên, bát nước mực đen đều và ô dấu hỏi hỏi vì sao muội không tan lại lâu lắng.', 'Three neutral frames: ink stick on an inkstone, evenly black ink bowl, and a question mark box asking why insoluble soot stays floating.') },
            points: [
              q('Hạt muội rất nhỏ (cỡ 30–100 nm) nên khó chìm nhanh nếu không vón thành cụm lớn.', 'Soot grains are tiny (30–100 nm), so they sink slowly unless they clump together.'),
              q('Keo da trâu bò tan trong nước, bám quanh từng hạt muội để giữ các hạt tách nhau.', 'Hide glue dissolves in water and coats each soot grain to keep them separated.'),
              q('Nhờ keo ngăn vón cụm, các hạt muội rắn nằm lơ lửng đều trong nước mực rất lâu.', 'Since glue stops clumping, solid soot grains stay evenly suspended for a long time.')
            ],
            model: q('Đúng là muội không tan, nhưng hạt muội nhỏ cỡ 30 đến 100 nm nên chỉ chìm nhanh khi vón thành cục lớn. Trong thỏi mực có keo da động vật tan vào nước và bám quanh từng hạt muội, giữ chúng tách rời nhau nên hạt muội lơ lửng đều rất lâu.',
              'Soot really does not dissolve, yet its grains are tiny—about 30 to 100 nm—so they sink fast only when they clump. Ink sticks hold animal hide glue that dissolves in water and coats each grain, keeping them apart so the soot stays evenly suspended.'),
            explain: q('Câu trả lời tốt nêu rõ hạt muội rất nhỏ, keo da tan trong nước bám quanh từng hạt để ngăn vón cụm, nhờ vậy hạt muội rắn không tan vẫn lơ lửng đều rất lâu.',
              'A strong reply explains that soot grains are tiny and dissolved hide glue coats each grain to prevent clumping, keeping insoluble soot evenly suspended for a long time.')
          }
        ],
        mission: q('Ở nhà (không dùng lửa): con kẻ một vạch bút chì đậm (ruột chì cũng là carbon) và một vạch bút dạ màu trên cùng một dải giấy trắng. Che kín một nửa chiều dài dải giấy bằng mảnh bìa tối màu, dán ở cửa sổ có nắng trong hai tuần. Mở bìa ra so nửa được che với nửa phơi nắng, rồi ghi lại vạch nào nhạt màu hơn và giải thích vì sao.',
          'At home (no fire): draw a dark pencil line (pencil lead is also carbon) and a colour marker line along one strip of white paper. Cover half the length with dark cardboard and tape it to a sunny window for two weeks. Uncover it, compare the shaded and sunlit halves, and record which line faded more and why.')
      },
      review: {
        cards: [
          { id: 'c8mt-r1', front: q('Muội đen trong mực tàu là chất gì, cỡ hạt bao nhiêu và có tan trong nước không?', 'What substance is black soot in ink sticks, how big are its grains, and does it dissolve in water?'),
            back: q('Muội đen là hạt carbon rất nhỏ: muội thông cỡ 100 nm, muội dầu cỡ 30 nm (1 nm là một phần tỉ mét). Muội không tan trong nước.', 'Black soot is tiny carbon grains: pine soot is about 100 nm and oil soot about 30 nm (1 nm is a billionth of a metre). Soot does not dissolve in water.') },
          { id: 'c8mt-r2', front: q('Keo da trâu bò đóng hai vai trò gì trong nước mực và khi nét chữ khô?', 'What two roles does animal hide glue play in liquid ink and when strokes dry?'),
            back: q('Keo (protein) tan trong nước ấm, bọc quanh từng hạt muội giữ chúng tách nhau nên mực đen đều, lâu lắng; khi khô, keo dán hạt muội vào sợi giấy.', 'Glue (protein) dissolves in warm water and coats each soot grain to keep them separate and suspended; when dry, it sticks the grains onto paper fibres.') },
          { id: 'c8mt-r3', front: q('Đốt dầu hay gỗ thông thiếu không khí khác gì khi đủ không khí? Bước nào làm mực là biến đổi hoá học, bước nào là vật lí?', 'How does burning oil or pine wood with too little air differ from full air? Which ink-making steps are chemical and which are physical?'),
            back: q('Thiếu không khí thì cháy dở, sinh nhiều muội; đủ không khí thì carbon cháy gần hết với oxygen thành khí CO₂. Đốt là biến đổi hoá học; giã, trộn, ép khuôn, phơi, mài là vật lí.', 'Too little air burns incompletely to make soot; enough air burns carbon mostly into CO₂ gas. Burning is chemical; pounding, mixing, moulding, drying, and grinding are physical.') },
          { id: 'c8mt-r4', front: q('Vì sao chữ mực tàu bền dưới ánh sáng hàng trăm năm nhưng vẫn cần tránh nước?', 'Why does ink-stick writing resist sunlight for centuries yet still need protection from water?'),
            back: q('Carbon ở nhiệt độ thường hầu như không phản ứng với oxygen, nước và ánh sáng nên khó phai. Tuy nhiên keo da gặp nước mềm ra nên nét mực ướt vẫn dễ lem.', 'At room temperature carbon barely reacts with oxygen, water, or light, so it resists fading. Still, hide glue softens in water, allowing wet strokes to smudge.') },
          { id: 'c8mt-r5', front: q('Tranh Đông Hồ tạo màu đen từ lá tre thế nào và cần giữ nguyên tắc an toàn gì?', 'How do Dong Ho makers produce black pigment from bamboo leaves, and what safety rule applies?'),
            back: q('Đốt lá tre vàng vừa rụng, cháy tới đâu vẩy nước tắt tới đó (đốt quá thành tro trắng xám), ngâm lâu rồi trộn hồ nếp. Đốt sinh khói và khí độc, dễ cháy nhà nên con không tự đốt lấy muội.', 'Yellow bamboo leaves are burnt and quenched with water in time (overburning leaves grey-white ash), soaked long, and mixed with rice paste. Smoke and toxic gas risk fire, so never burn anything to make soot.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
