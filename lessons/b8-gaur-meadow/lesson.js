/* Lesson: b8-gaur-meadow — Bò tót giữa trảng cỏ: cỏ còn xanh, sao cả đàn lại bỏ đi? /
 * Gaur on a forest meadow: why leave while the grass is still green?:
 * bò tót (Bos gaurus) là loài bò rừng to lớn sống theo đàn ở các trảng cỏ xen rừng như Vườn quốc gia
 * Cát Tiên; bò đực lớn có thể nặng hơn 900 kg, thân nâu sẫm, vai gù cao, sừng cong vàng nhạt, bốn chân
 * mang vớ trắng. Khi ra trảng, đàn ưu tiên gặm phần cỏ non mềm; sau khoảng 10 ngày cỏ non vơi dần,
 * còn nhiều thân già cứng nên đàn kéo đi tìm trảng khác nhiều cỏ non hơn (không phải vì "biết để dành").
 * Nhờ đàn rời đi khoảng 30 ngày (nhịp thay đổi theo mùa mưa nắng), lá cỏ còn sót lại tiếp tục hứng nắng
 * quang hợp, gửi chất nuôi về gốc và rễ rồi đẩy lá mới mọc dày lại. Cỏ là sinh vật sản xuất, bò tót là
 * sinh vật tiêu thụ trong chuỗi thức ăn; nắng, mưa, độ ẩm đất là các nhân tố sinh thái ảnh hưởng tốc độ
 * hồi phục và cân bằng hệ sinh thái (bài mở rộng phần Hệ sinh thái, KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-do-why: b8do-c1 b8do-p1 b8do-p2 b8do-p3 b8do-a1
 * - b8-do-act: b8do-c2 b8do-p4 b8do-p5 b8do-p6 b8do-a2 b8do-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; không dùng https:// với liên kết ngoài YouTube theo chính sách công cụ):
 * - Gan Jing World 2026 [trích lời thoại]: www.ganjingworld.com/video/1isns3ihk5v7ff1IlarI6bzsJ1mg1c
 * - Ahrestani 2018, Mammalian Species [trích]: academic.oup.com/mspecies/article/50/959/34/5075367
 * - Đại học Maryland [trích]: blog.umd.edu/agronomynews/2019/07/08/summer-grazing-management/
 * - Nguyễn Mạnh Hà 2009, Oryx [trích]: www.cambridge.org/core/journals/oryx/article/status-of-vulnerable-gaur-bos-gaurus-and-endangered-banteng-bos-javanicus-in-ea-so-nature-reserve-and-yok-don-and-cat-tien-national-parks-vietnam/A14FE345CE7D1B75705A6A2C81ACB6CB
 * - Vườn quốc gia Cát Tiên [trích]: cattiennationalpark.com.vn/bo-tot-bos-gaurus-vqg-cattien/
 * - An toàn: Quyết định 1166/QĐ-TTg (gọi 115 hoặc 113).
 *
 * Quy ước số liệu: hai trảng A–B ở b8do-c1, 12 ô cỏ ở b8do-c2, hàng rào ở b8do-p3, bài toán trảng 24 ha
 * (900 kg/ha, chừa một nửa, 15 con, 40 kg/ngày) ở b8do-p4, bảng 4 trảng A–D ở b8do-p6, trảng K ở b8do-a1,
 * 6 ô ở b8do-a2 và các ca trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-gaur-meadow/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, oval = D.oval, poly = D.poly,
    gaur = D.gaur, grassBand = D.grassBand, rootsBand = D.rootsBand,
    forestTree = D.forestTree, sunDisk = D.sunDisk;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', ORANGE = '#ea580c', SLATE = '#64748b',
    SKY = '#e0f2fe', GROUND = '#d6b38c', BROWN = '#5c3a21', LIME = '#84cc16';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|km|ha|kg|ngày|tuần|tháng|năm|câu|con|ô|ly|gốc)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|m|km|ha|kg|days?|weeks?|months?|years?|cases?|plots?|glasses?|bases?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure ---------- */
  var figHook = card(
    rect(16, 20, 172, 148, SKY, LINE, 2, 10) +
    rect(18, 128, 168, 38, GROUND, null, 0, 6) +
    forestTree(36, 130, 0.9) +
    grassBand(48, 172, 130, 18, 6, GREEN) +
    gaur(108, 104, 0.85) +
    go(152, 86, 182, 86, ORANGE, 4.5) +
    go(194, 94, 224, 94, SURF, 5) +
    rect(232, 28, 150, 132, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(307, 110, '?', RED, 40) +
    lab(102, 202, 'cỏ còn xanh', 'still green', GREEN) +
    lab(300, 202, 'sao lại đi?', 'why leave?', RED),
    238
  );

  /* ---------- learning part 1 ---------- */
  var figGaur = card(
    rect(16, 22, 368, 148, SKY, LINE, 2, 10) +
    rect(18, 128, 364, 40, GROUND, null, 0, 6) +
    forestTree(46, 130, 1.1) +
    forestTree(354, 130, 1.1) +
    sunDisk(314, 48, 14) +
    grassBand(78, 322, 130, 20, 8, GREEN) +
    gaur(168, 98, 1.25) +
    gaur(272, 106, 0.95, true) +
    lab(200, 212, 'vai gù, sừng cong, vớ trắng', 'hump, curved horns, white legs', BROWN),
    252
  );

  var figTender = card(
    rect(16, 22, 168, 148, SKY, LINE, 2, 10) +
    rect(18, 128, 164, 40, GROUND, null, 0, 6) +
    grassBand(34, 166, 130, 28, 6, GREEN) +
    gaur(96, 102, 0.85) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, SKY, LINE, 2, 10) +
    rect(218, 128, 164, 40, GROUND, null, 0, 6) +
    grassBand(234, 366, 130, 11, 6, LIME) +
    gaur(282, 102, 0.78) +
    go(324, 92, 372, 92, ORANGE, 4.5) +
    lab(100, 212, 'nhiều cỏ non', 'tender shoots', GREEN) +
    lab(300, 212, 'ít cỏ, rời đi', 'moves onward', ORANGE),
    252
  );

  var figRest = card(
    rect(16, 22, 168, 148, SKY, LINE, 2, 10) +
    rect(18, 124, 164, 44, GROUND, null, 0, 6) +
    sunDisk(100, 50, 14) +
    grassBand(38, 162, 126, 14, 5, LIME) +
    rootsBand(44, 156, 130, 4) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, SKY, LINE, 2, 10) +
    rect(218, 124, 164, 44, GROUND, null, 0, 6) +
    sunDisk(300, 50, 14) +
    grassBand(238, 362, 126, 32, 6, GREEN) +
    rootsBand(244, 356, 130, 4) +
    lab(100, 212, 'chừa lá xanh', 'leaves remain', AMBER) +
    lab(300, 212, 'rễ đẩy lá mới', 'roots push up', GREEN),
    252
  );

  var figChain = card(
    rect(16, 24, 106, 124, '#f0fdf4', GREEN, 2, 10) +
    rect(147, 24, 106, 124, '#fef3c7', BROWN, 2, 10) +
    rect(278, 24, 106, 124, '#fef2f2', RED, 2, 10) +
    sunDisk(69, 48, 11) +
    grassBand(36, 102, 130, 28, 3, GREEN) +
    gaur(198, 92, 0.72) +
    oval(326, 98, 20, 10, '#f59e0b', LINE) + dot(348, 92, 7, '#f59e0b', LINE) +
    go(124, 86, 145, 86, ORANGE, 4) +
    go(255, 86, 276, 86, ORANGE, 4) +
    lab(69, 198, 'sản xuất', 'producer', GREEN) +
    lab(200, 198, 'ăn cỏ', 'grazer', BROWN) +
    lab(331, 198, 'ăn thịt', 'predator', RED),
    236
  );

  var figFactors = card(
    rect(16, 22, 168, 148, SKY, LINE, 2, 10) +
    oval(88, 44, 28, 12, '#cbd5e1', SLATE) + oval(112, 48, 22, 10, '#cbd5e1', SLATE) +
    path('M74,62 L68,80 M98,62 L92,80 M120,62 L114,80', SURF, 2.5, ' stroke-linecap="round"') +
    rect(18, 128, 164, 40, GROUND, null, 0, 6) +
    grassBand(34, 166, 130, 28, 6, GREEN) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#fef3c7', LINE, 2, 10) +
    sunDisk(300, 50, 18) +
    rect(218, 128, 164, 40, GROUND, null, 0, 6) +
    grassBand(236, 364, 130, 10, 5, AMBER) +
    lab(100, 212, 'mưa đều, dày', 'rain: thick', BLUE) +
    lab(300, 212, 'hạn khô, ít', 'dry: thin', AMBER),
    252
  );

  /* ---------- learning part 2: figRealNum (strict box specs), balance, fair test, safety ---------- */
  var figRealNum = card(
    lab(200, 22, 'Số đo thật ở Cát Tiên', 'Real Cat Tien numbers', BROWN) +
    rect(16, 62, 368, 58, '#f0fdf4', GREEN, 2, 10) +
    lab(200, 86, 'Đi chừng 30, ghé 10 ngày', 'about 30 days off, 10 on', GREEN) +
    rect(16, 132, 368, 58, '#fef3c7', BROWN, 2, 10) +
    lab(200, 154, 'Bò đực lớn: hơn 900 kg', 'Large bull: over 900 kg', BROWN),
    208
  );

  var figMove = card(
    rect(16, 22, 368, 148, SKY, LINE, 2, 10) +
    rect(18, 126, 114, 42, GROUND, null, 0, 6) +
    rect(268, 126, 114, 42, GROUND, null, 0, 6) +
    forestTree(166, 144, 0.95) + forestTree(232, 144, 0.95) +
    grassBand(30, 120, 128, 12, 4, LIME) +
    grassBand(280, 370, 128, 30, 4, GREEN) +
    gaur(78, 104, 0.72) +
    go(126, 70, 268, 70, ORANGE, 5) +
    lab(200, 212, 'đàn đi nơi khác, trảng nghỉ', 'herd moves, old site rests', ORANGE),
    252
  );

  var figFair = card(
    rect(16, 22, 368, 148, '#ffffff', LINE, 2, 10) +
    rect(34, 46, 74, 88, '#f0fdf4', GREEN, 2, 8) +
    rect(120, 46, 74, 88, '#f0fdf4', GREEN, 2, 8) +
    rect(206, 46, 74, 88, '#f0fdf4', GREEN, 2, 8) +
    rect(292, 46, 74, 88, '#f0fdf4', GREEN, 2, 8) +
    grassBand(48, 94, 124, 14, 3, LIME) +
    grassBand(134, 180, 124, 22, 3, GREEN) +
    grassBand(220, 266, 124, 30, 3, GREEN) +
    grassBand(306, 352, 124, 38, 3, GREEN) +
    lab(200, 212, 'cùng đất, đổi số ngày nghỉ', 'same soil, vary rest days', BLUE),
    252
  );

  var figSafe = card(
    rect(16, 22, 368, 148, SKY, LINE, 2, 10) +
    rect(18, 128, 364, 40, GROUND, null, 0, 6) +
    forestTree(42, 130, 0.9) +
    rect(66, 98, 78, 32, '#3b82f6', LINE, 1.8, 6) +
    dot(82, 132, 9, INK) + dot(128, 132, 9, INK) +
    path('M154,110 H248', RED, 3, ' stroke-dasharray="6 4"') +
    gaur(308, 104, 0.88, true) +
    lab(200, 212, 'đi cùng người lớn, đứng xa', 'with adults, keep far back', RED),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 18, 168, 108, SKY, LINE, 2, 10) +
    rect(18, 96, 164, 28, GROUND, null, 0, 6) +
    grassBand(30, 170, 98, 16, 5, GREEN) +
    gaur(88, 76, 0.68) + go(126, 66, 166, 66, ORANGE, 3.8) +
    rect(216, 18, 168, 108, SKY, LINE, 2, 10) +
    rect(218, 96, 164, 28, GROUND, null, 0, 6) +
    sunDisk(300, 42, 11) +
    grassBand(234, 366, 98, 26, 5, GREEN) +
    rootsBand(244, 356, 102, 4) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'ít cỏ, rời đi', 'low shoots, go', ORANGE) +
    lab(300, 168, 'chừa lá xanh', 'leaves regrow', GREEN) +
    lab(100, 228, 'giữ cân bằng', 'stay balanced', BLUE) +
    lab(300, 228, 'đứng xa thú', 'keep far back', RED),
    274
  );

  /* ---------- question figures (STRICTLY NEUTRAL, NO answers shown!) ---------- */
  var figC1 = card(
    rect(16, 22, 214, 144, SKY, LINE, 2, 10) +
    rect(18, 126, 210, 38, GROUND, null, 0, 6) +
    grassBand(30, 108, 128, 26, 4, GREEN) +
    path('M122,26 V162', SLATE, 1.8, ' stroke-dasharray="4 3"') +
    grassBand(136, 216, 128, 8, 4, LIME) +
    same(70, 56, 'A', GREEN) + same(176, 56, 'B', AMBER) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'vì sao trảng B thưa hẳn?', 'why is site B sparse?', BLUE),
    248
  );

  var figC2 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    rect(28, 46, 84, 48, '#f0fdf4', GREEN, 1.6, 6) +
    rect(130, 46, 84, 48, '#f0fdf4', GREEN, 1.6, 6) +
    rect(28, 106, 84, 48, '#f0fdf4', GREEN, 1.6, 6) +
    rect(130, 106, 84, 48, '#f0fdf4', GREEN, 1.6, 6) +
    grassBand(44, 96, 88, 12, 3, GREEN) + grassBand(146, 198, 88, 12, 3, GREEN) +
    grassBand(44, 96, 148, 12, 3, GREEN) + grassBand(146, 198, 148, 12, 3, GREEN) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'kiểm riêng số ngày nghỉ?', 'test rest days alone?', BLUE),
    248
  );

  var figP1 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    rect(24, 122, 86, 34, GROUND, null, 0, 4) +
    grassBand(38, 96, 124, 16, 3, LIME) +
    go(114, 102, 134, 102, ORANGE, 3.6) +
    rect(138, 122, 84, 34, GROUND, null, 0, 4) +
    grassBand(152, 208, 124, 30, 3, GREEN) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'việc nào cùng nguyên tắc?', 'which follows this rule?', BLUE),
    248
  );

  var figP2 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    rect(24, 126, 198, 34, GROUND, null, 0, 4) +
    sunDisk(122, 48, 13) +
    grassBand(36, 208, 128, 30, 6, GREEN) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'không ăn là luôn tốt?', 'zero grazing always best?', RED),
    248
  );

  var figP3 = card(
    rect(16, 22, 214, 144, SKY, LINE, 2, 10) +
    rect(18, 126, 210, 38, GROUND, null, 0, 6) +
    grassBand(42, 196, 128, 14, 5, LIME) +
    gaur(118, 104, 0.8) +
    path('M28,84 V142 M218,84 V142 M26,96 H220 M26,114 H220', SLATE, 3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'bị chặn lối suốt năm?', 'fenced in all year?', RED),
    248
  );

  /* figP4: 4 data tiles + ? box, ZERO 18, 36, 270, 540, 21 600, 10 800, 600 */
  var figP4 = card(
    rect(8, 14, 186, 64, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(101, 38, 'trảng 24 ha', '24 ha meadow', BLUE) +
    rect(206, 14, 186, 64, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(299, 38, '900 kg / ha', '900 kg/ha', GREEN) +
    rect(8, 88, 186, 64, '#f1f5f9', SLATE, 2, 10, ' class="p4-tile"') +
    lab(101, 112, 'chừa một nửa', 'leave half', SLATE) +
    rect(206, 88, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(299, 112, '15 bò, 40 kg', '15 gaur, 40 kg', AMBER) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'nuôi đàn bao nhiêu ngày?', 'how many grazing days?', RED),
    274
  );

  /* figP5: ONLY five empty numbered boxes 1..5 */
  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  /* figP6: 4 supposed meadows A-D, neutral white rows, NO collision with p4 numbers */
  var figP6 = (function () {
    var rows = [
      ['A', '1 900', '46%'],
      ['B', '300', '4%'],
      ['C', '1 500', '11%'],
      ['D', '850', '27%']
    ];
    var s = lab(48, 28, 'Trảng', 'Site', INK) +
      lab(194, 28, 'Cỏ (kg/ha)', 'Grass (kg/ha)', GREEN) +
      lab(344, 28, 'Cây bụi', 'Shrubs', AMBER) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#cbd5e1', 1.4, 6) +
        same(48, y0 + 37, r[0], INK) +
        same(194, y0 + 37, r[1], INK) +
        same(344, y0 + 37, r[2], INK);
    });
    return card(s + lab(200, 340, 'trảng nào đạt cả hai ngưỡng?', 'which site meets both?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 22, 214, 144, SKY, LINE, 2, 10) +
    rect(18, 126, 210, 38, GROUND, null, 0, 6) +
    grassBand(34, 146, 128, 28, 5, GREEN) +
    rect(166, 126, 56, 38, '#94a3b8', LINE, 1.4, 3) +
    same(86, 56, 'K', BLUE) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'trảng K vắng bò: kiểm sao?', 'site K empty: how to test?', BLUE),
    244
  );

  var figA2 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    rect(28, 42, 86, 104, '#f0fdf4', GREEN, 1.6, 6) +
    rect(130, 42, 86, 104, '#f0fdf4', GREEN, 1.6, 6) +
    grassBand(42, 98, 138, 18, 3, GREEN) +
    grassBand(144, 200, 138, 18, 3, GREEN) +
    forestTree(174, 138, 0.7) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'bố trí thử nghiệm ra sao?', 'how to set up the test?', BLUE),
    244
  );

  /* figA3 (open): STRICTLY NEUTRAL */
  var figA3 = card(
    rect(20, 26, 210, 130, '#f8fafc', LINE, 2, 10) +
    rect(22, 124, 206, 30, GROUND, null, 0, 4) +
    rect(34, 96, 66, 28, '#94a3b8', LINE, 1.6, 5) +
    dot(48, 126, 7, INK) + dot(86, 126, 7, INK) +
    gaur(156, 104, 0.65, true) +
    gaur(200, 114, 0.4, true) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 194, 'em nhỏ đòi chạy lại gần?', 'sibling wants to run closer?', BLUE),
    234
  );

  var altTender = q('Bên trái là đàn bò tót gặm cỏ non cao; bên phải là cỏ đã ngắn bớt và mũi tên cam chỉ đàn di chuyển sang trảng khác.',
    'Left: gaur grazing tall tender shoots; right: shorter grass with an orange arrow as the herd moves on.');
  var altRest = q('Bên trái là cỏ còn chừa lá hứng nắng và rễ dưới đất; bên phải là cỏ mọc lại xanh dày sau thời gian nghỉ.',
    'Left: leftover blades catching sunlight above roots; right: thick regrown grass after rest.');
  var altChain = q('Chuỗi thức ăn ba khung: cỏ xanh quang hợp (sản xuất), bò tót ăn cỏ (tiêu thụ bậc một) và thú ăn thịt.',
    'Three-step food chain: photosynthesizing grass (producer), grazing gaur (plant-eater) and predator.');
  var altSafe = q('Xe chở khách dừng xa đàn bò tót trên trảng cỏ với vạch khoảng cách an toàn ở giữa.',
    'A tour vehicle parked well back from a gaur on the meadow with a wide safety gap between them.');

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
    id: 'b8-gaur-meadow',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Hệ sinh thái. Giữa trảng cỏ Cát Tiên, cỏ vẫn còn xanh mà cả đàn bò tót lại kéo đi. Nhịp gặm và nghỉ ấy giữ cân bằng trảng cỏ ra sao?',
      'An extension on Ecosystems. On a Cat Tien meadow, grass still looks green yet the gaur herd walks away. How does grazing and resting keep the meadow balanced?'),
    terms: [
      q('sinh vật sản xuất', 'producer'),
      q('sinh vật tiêu thụ', 'consumer'),
      q('chuỗi thức ăn', 'food chain'),
      q('quang hợp', 'photosynthesis'),
      q('nhân tố sinh thái', 'ecological factor'),
      q('quần thể', 'population'),
      q('hệ sinh thái', 'ecosystem'),
      q('cân bằng', 'balance')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Đại Ngàn Cát Tiên - Nấm Cát Tiên', verified: '2027-01-02', title: q('Bò tót ở rừng Cát Tiên không phải là trâu rừng', 'The gaur of Cat Tien are not wild buffalo (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=hUEaEF_9rNU' },
      { kind: 'video', lang: 'en', source: 'Animal Fact Files', verified: '2027-01-02', title: q('Bò tót, loài bò lớn nhất còn sống (tiếng Anh)', 'Gaur facts: the largest living bovine'), url: 'https://www.youtube.com/watch?v=13VcNYlMbbQ' }
    ],
    steps: {
      hook: {
        scenario: q('Giữa trảng cỏ ở Vườn quốc gia Cát Tiên, một đàn bò tót ghé ăn chừng mươi ngày rồi lặng lẽ kéo nhau đi. Nhìn lại trảng, cỏ vẫn xanh chứ không trụi trơ đất.',
          'On a forest meadow in Cat Tien National Park, a gaur herd grazes for about ten days, then quietly walks away. The meadow still looks green rather than bare.'),
        prompt: q('Theo con, vì sao cả đàn bò tót rời trảng khi mặt cỏ vẫn còn xanh?',
          'Why do you think the gaur herd leaves while the meadow still looks green?'),
        figure: { svg: figHook, alt: q('Đàn bò tót rời khỏi trảng cỏ vẫn còn xanh với mũi tên cam chỉ đi và khung dấu hỏi bên phải.', 'A gaur herd leaving a meadow that still looks green, with an orange arrow and a question mark box on the right.') },
        options: [
          { text: q('Vì phần cỏ non mềm đã vơi nên đàn đi tìm trảng khác ngon hơn', 'Because tender young shoots ran low so they seek fresher grass') },
          { text: q('Vì đàn quen đi theo lịch, tới ngày là chuyển chỗ dù cỏ nhiều hay ít', 'Because the herd keeps a schedule and moves on the set day however much grass is left') },
          { text: q('Vì đàn bò biết tính ngày để dành cỏ cho tháng sau quay lại ăn tiếp', 'Because the herd counts days to save grass for next month’s return') }
        ],
        answer: 0,
        reveal: q('Đàn bò tót không đi theo lịch, cũng không biết tính ngày để dành cỏ. Khi phần cỏ non mềm vơi dần, đàn đi tìm chỗ nhiều cỏ non hơn. Nhờ vậy, trảng cũ có thời gian nghỉ để mọc lại dày hơn.', 'The herd follows no schedule and does not count days to save grass. As tender shoots thin out, it walks to a place with more. That gives the old meadow time to rest and grow thick again.')
      },
      explore: {
        intro: q('Trảng mẫu và các tình huống ở trò 1 đều là giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The sample meadow and cases in game 1 are supposed models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'b8-gaur-meadow/lab',
        tasks: [
          { id: 'b8do-t1', auto: true, text: q('Mở Sau vài tháng, cỏ non ít hay nhiều? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Less or more young grass? Get 4 cases right on the first guess.') },
          { id: 'b8do-t2', auto: true, text: q('Mở Ở trảng cỏ, nó lấy thức ăn kiểu nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How does it get food? Get 4 cases right on the first guess.') },
          { id: 'b8do-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm cỏ non nhiều hơn, ít hơn, hay gần như vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes bring more young grass, less, or about the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao cỏ còn xanh mà đàn bò tót vẫn bỏ đi?', 'Why leave while the meadow is still green?'),
            items: [
              { svg: figGaur, alt: q('Hai con bò tót thân nâu sẫm, vai gù cao, sừng cong vàng nhạt, bốn chân vớ trắng trên trảng cỏ giữa rừng.', 'Two dark brown gaur with high humps, curved pale horns and white lower legs on a forest meadow.'),
                text: q('Bò tót là bò rừng to khoẻ sống theo đàn; bò đực lớn có thể nặng hơn 900 kg.', 'Gaur are huge wild cattle living in herds; large bulls can weigh over 900 kg.') },
              { svg: figTender, alt: altTender,
                text: q('Đàn ưu tiên gặm ngọn cỏ non mềm; khi cỏ non vơi dần, đàn kéo sang trảng khác ngon hơn.', 'The herd bites tender shoots first; when those thin out, it walks to a richer meadow.') },
              { svg: figRest, alt: altRest,
                text: q('Khi đàn đi, lá cỏ còn sót hứng nắng **quang hợp**, nuôi gốc và rễ rồi đẩy lá mới mọc dày.', 'While the herd is away, remaining blades **photosynthesize**, refilling roots to push up thick new shoots.') },
              { svg: figChain, alt: altChain,
                text: q('Cỏ là **sinh vật sản xuất**, bò tót là **sinh vật tiêu thụ** trong **chuỗi thức ăn** của trảng.', 'Grass is a **producer** and gaur are **consumers** in the meadow’s **food chain**.') },
              { svg: figFactors, alt: q('Bên trái là mưa đều giúp cỏ mọc cao; bên phải là nắng hạn làm cỏ ngắn và đất khô.', 'Left: steady rain helps grass grow tall; right: drought leaves short grass on dry soil.'),
                text: q('Ánh nắng, lượng mưa, độ ẩm đất là các **nhân tố sinh thái** quyết định cỏ mọc nhanh hay chậm.', 'Sunlight, rain and soil moisture are **ecological factors** that govern how fast grass regrows.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Ở Cát Tiên, có đàn bò tót rời trảng chừng 30 ngày rồi quay lại ghé ăn khoảng 10 ngày; bò đực lớn nặng hơn 900 kg.', 'At Cat Tien, a gaur herd may stay away about 30 days and return for roughly 10 days; large bulls weigh over 900 kg.') },
          { type: 'callout', kind: 'myth', text: q('Thấy trảng cỏ còn xanh là còn đủ ăn hoài? Không. Cỏ non đã vơi, và cây cần chừa lại lá để quang hợp mới mọc lại được.', 'Does green grass mean endless food? No. Young shoots are scarce, and grass must keep leaves to photosynthesize and regrow.') },
          {
            type: 'check',
            question: mc('b8do-c1', 'explain',
              q('Giả sử trảng A chỉ có bò tót ghé mỗi tháng; trảng B lại bị bò nhà ăn mỗi ngày. Sau một năm, vì sao trảng B cỏ lùn và thưa hẳn?',
                'Suppose gaur visit meadow A monthly, while domestic cattle graze meadow B every day. After a year, why is meadow B short and sparse?'),
              [
                [q('Bò nhà chỉ ăn phần thân già cứng nên nén chặt mặt đất làm mưa không thấm xuống', 'Domestic cattle eat only tough stems and pack soil so tightly that rain cannot soak in'),
                  q('Giữa thân già cứng và đọt non mềm, bò thích ăn thứ nào hơn?', 'Given tough old stems and soft new shoots, which would cattle rather eat?')],
                [q('Lá vừa nhú bị gặm nên thiếu lá quang hợp, chất nuôi ở gốc và rễ cạn dần', 'New blades are eaten at once; with too little leaf, root reserves run dry'),
                  q('Không có thời gian nghỉ, cỏ không kịp quang hợp để hồi phục gốc rễ nên lùn và thưa dần.', 'Without rest, grass cannot photosynthesize to refill roots, so it turns short and sparse.'), true],
                [q('Bò tót không thích mùi bò nhà nên mang hết hạt cỏ tốt sang trảng A', 'Gaur dislike cattle scent and carry all good grass seeds away to meadow A'),
                  q('Mỗi ngày, chuyện gì xảy ra ở trảng B mà trảng A không có?', 'What happens on meadow B every day that does not happen on meadow A?')],
                [q('Đàn bò nhà đứng đông che hết nắng mặt trời cả ngày trên mặt trảng B', 'The domestic cattle herd shades out all sunlight across meadow B all day long'),
                  q('Bò đứng yên một chỗ cả ngày hay đi quanh trảng? Bóng của chúng che một khóm cỏ được bao lâu?', 'Do cattle stand still all day or wander? How long does a shadow stay on one clump of grass?')]
              ],
              q('Trảng B bị gặm mỗi ngày nên lá non vừa nhú đã mất, cỏ thiếu lá quang hợp để bồi lại chất nuôi cho gốc và rễ, dẫn đến lùn và thưa hẳn.',
                'Daily grazing on meadow B removes new blades as soon as they sprout, starving photosynthesis and draining root reserves so the grass turns short and sparse.'),
              { svg: figC1, alt: q('Khung trái chia đôi trảng A cỏ cao và trảng B cỏ lùn thưa; khung phải là dấu hỏi.', 'Left frame split between tall grass on site A and short sparse grass on site B; right is a question mark.') })
          },
          {
            type: 'chain',
            title: q('Di chuyển tự nhiên, thí nghiệm công bằng và giữ an toàn', 'Natural movement, fair tests, and forest safety'),
            items: [
              { svg: figRealNum, alt: q('Thẻ số đo thật: ở Cát Tiên đàn đi khoảng 30 ngày, ghé khoảng 10 ngày; bò đực lớn nặng hơn 900 kg.', 'Real numbers card: at Cat Tien about 30 days away and 10 days grazing; large bulls weigh over 900 kg.'),
                text: q('Nhịp đi khoảng 30 ngày, ghé khoảng 10 ngày đổi theo mùa mưa nắng chứ không giống nhau ở mọi đàn.', 'Timing around 30 days away and 10 days on shifts with wet and dry seasons rather than staying fixed.') },
              { svg: figMove, alt: q('Đàn bò tót rời trảng cỏ ngắn qua dải rừng sang trảng cỏ cao hơn theo mũi tên cam.', 'A gaur herd walks past trees from short grass toward a taller meadow along an orange arrow.'),
                text: q('**Quần thể** bò tót di chuyển giữa nhiều trảng giúp **hệ sinh thái** giữ được trạng thái **cân bằng**.', 'A gaur **population** moving across meadows helps the **ecosystem** keep its **balance**.') },
              { svg: figFair, alt: q('Bốn ô cỏ giống nhau về đất được cho nghỉ những số ngày khác nhau để đo độ mọc lại.', 'Four grass plots on the same soil given different rest lengths to measure regrowth.'),
                text: q('Muốn kiểm riêng một yếu tố, phải giữ giống đất, nắng, nước và lặp nhiều ô cho mỗi mức.', 'To test one factor alone, keep soil, sun and water equal and repeat plots at each level.') },
              { svg: figSafe, alt: altSafe,
                text: q('Bò tót rất to khoẻ và dễ húc khi hoảng; đi rừng luôn đi cùng người lớn và đứng xa.', 'Gaur are huge and may charge if startled; always visit forests with adults and stay far back.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Đàn bò bỏ đi vì “biết để dành cỏ”? Không. Chúng đi tìm chỗ nhiều cỏ non hơn; cỏ được nghỉ chỉ là kết quả chứ không phải ý định.', 'Do gaur leave to “save grass”? No. They walk toward fresher shoots; meadow rest is the outcome, not a plan.') },
          {
            type: 'check',
            question: mc('b8do-c2', 'real-world',
              q('Giả sử muốn kiểm riêng SỐ NGÀY NGHỈ có làm cỏ mọc lại nhiều hơn không. Cách bố trí thí nghiệm nào hợp lí nhất?',
                'Suppose you want to test whether REST DAYS alone boost grass regrowth. Which test design is best?'),
              [
                [q('Chọn hai trảng ở hai cánh rừng khác nhau, một nơi mưa nhiều và một nơi khô hạn để đo cỏ', 'Pick two meadows in different forests, one rainy and one dry, and compare grass height'),
                  q('Nếu vừa đổi số ngày nghỉ vừa khác đất và lượng mưa thì có biết nguyên nhân từ đâu không?', 'If soil and rainfall also differ between sites, can you tell what caused the difference?')],
                [q('Cắt sát đất một khóm cỏ, bón thêm phân rồi đo sau một tháng', 'Cut one single clump, add fertilizer, and measure after one month'),
                  q('Chỉ có một khóm cỏ và thêm phân bón thì có so sánh được các mức ngày nghỉ khác nhau không?', 'With just one clump and extra fertilizer, can you compare different numbers of rest days?')],
                [q('Cắt bốn ô cỏ ở bốn độ cao khác nhau, cùng để nghỉ hai mươi ngày rồi cân phần lá mọc thêm', 'Cut four plots to four different heights, rest them all twenty days, and weigh new leaves'),
                  q('Cách này đang thay đổi chiều cao cắt hay đang thay đổi số ngày nghỉ?', 'Does this design vary starting cut height, or does it vary the number of rest days?')],
                [q('Dùng 12 ô cùng đất, cắt còn 8 cm, chia 4 mức ngày nghỉ (mỗi mức 3 ô), cân cỏ mọc thêm', 'Use 12 plots on the same soil, cut to 8 cm, test 4 rest lengths (3 plots each), weigh regrowth'),
                  q('Giữ nguyên đất và mức cắt 8 cm, chỉ đổi số ngày nghỉ và lặp 3 ô mỗi mức mới tách đúng nguyên nhân.', 'Holding soil and 8 cm height steady while varying only rest days across 3 replicates isolates the cause.'), true]
              ],
              q('Thí nghiệm công bằng cần giữ giống đất và chiều cao cắt ban đầu (8 cm), chỉ thay đổi số ngày nghỉ và lặp 3 ô cho mỗi mức để đo lượng cỏ mọc thêm chính xác.',
                'A fair test keeps soil and starting cut height (8 cm) equal, varies only rest days, and repeats 3 plots per level to measure regrowth reliably.'),
              { svg: figC2, alt: q('Bốn nhóm ô cỏ trên cùng mảnh đất ở bên trái và khung dấu hỏi bên phải.', 'Four groups of grass plots on the same soil on the left and a question mark box on the right.') })
          },
          { type: 'callout', kind: 'warning', text: q('Vô rừng phải đi cùng người lớn, đừng lại gần thú. Có ai bị thú húc: la to gọi người lớn, gọi 115 hoặc 113.', 'Always enter forests with an adult and keep away from wildlife. If someone is gored: shout for an adult and call 115 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bản đồ tóm tắt bốn ý chính về đàn bò tót rời trảng, cỏ chừa lá mọc lại, cân bằng và an toàn.', 'Summary map of four key ideas: herd moving on, leaves regrowing, meadow balance and forest safety.') },
        keyPoints: [
          { svg: figTender, alt: altTender, text: q('Đàn bò rời trảng vì cỏ non vơi, không phải biết để dành.', 'Gaur leave as tender shoots thin, not to plan ahead.') },
          { svg: figRest, alt: altRest, text: q('Chừa lại lá xanh và ngày nghỉ giúp cỏ quang hợp mọc dày.', 'Leftover blades and rest let grass photosynthesize and regrow.') },
          { svg: figChain, alt: altChain, text: q('Cỏ sản xuất, bò tiêu thụ; nắng mưa giữ cân bằng trảng.', 'Grass produces, gaur consume; sun and rain balance growth.') },
          { svg: figSafe, alt: altSafe, text: q('Vô rừng đi cùng người lớn, đứng xa; bị húc gọi 115 hoặc 113.', 'Enter forests with adults, stay back; if gored, call 115 or 113.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Bài này mở rộng bài Hệ sinh thái: cỏ là sinh vật sản xuất, bò tót là sinh vật tiêu thụ và nhịp gặm nghỉ giữ cân bằng.', 'Extends Ecosystems: grass is a producer, gaur are consumers, and graze-rest rhythms maintain balance.') },
          { lesson: 'b8-populations-communities', note: q('Nối với bài Quần thể và quần xã sinh vật: sức ăn của quần thể bò tót gắn chặt với nguồn cỏ non của quần xã trảng.', 'Links to Populations and communities: a gaur population’s grazing pressure ties directly to meadow grass.') }
        ]
      },
      practice: {
        questions: [
          mc('b8do-p1', 'connect',
            q('Tình huống đời sống nào giống nguyên tắc lấy một phần rồi chừa cho nguồn thức ăn tự mọc lại của trảng cỏ bò tót?',
              'Which everyday practice matches the gaur meadow principle of taking part and leaving enough to regrow?'),
            [
              [q('Hái rau muống chừa gốc và ít lá xanh, đợi ra đọt mới hái lứa nữa', 'Pick water spinach leaving the base and some leaves, wait for new shoots'),
                q('Chừa gốc và ít lá giúp rau tiếp tục quang hợp để đẩy đọt mới, giống cỏ trên trảng.', 'Leaving the base and leaves lets the plant photosynthesize new shoots, just like meadow grass.'), true],
              [q('Nhổ sạch cả gốc lẫn rễ luống rau trong một chiều rồi bỏ trống đất', 'Pull up every root and stem in one afternoon and leave bare dirt'),
                q('Nếu nhổ sạch cả gốc và rễ thì cây có còn phần nào để quang hợp và mọc lại lứa sau không?', 'If every root and stem is pulled up, can anything photosynthesize and grow another crop?')],
              [q('Cắt trụi hết toàn bộ lá xanh trên cây mỗi sáng sớm để cây không tốn nước nuôi lá cũ', 'Trim off every green leaf each morning so the plant wastes no water keeping old leaves'),
                q('Không còn lá xanh thì cây lấy gì để làm ra thức ăn?', 'With no green leaves left, what would the plant use to make its food?')],
              [q('Hái hết rau đem cất chặt trong tủ lạnh rồi đi chợ mua thêm bó mới', 'Harvest everything to pack the fridge full and buy extra bunches'),
                q('Cất rau trong tủ lạnh có liên quan tới việc chừa lại bộ phận sống để cây tự mọc thêm ngoài vườn không?', 'Does storing greens in a fridge leave living parts in the garden to regrow?')]
            ],
            q('Hái rau muống chừa gốc và ít lá xanh giúp cây tiếp tục quang hợp tạo đọt non cho lứa kế tiếp, giống cách cỏ trên trảng hồi phục sau khi đàn bò rời đi.',
              'Leaving the stem base and some green leaves lets water spinach photosynthesize fresh shoots, just like grass recovering after a gaur herd moves on.'),
            { svg: figP1, alt: q('Khung trắng vẽ luống cây chừa gốc lá bên trái nối mũi tên sang khóm mọc lại bên phải, cạnh khung dấu hỏi.', 'White frame showing trimmed plants with leftover leaves arrowing to regrown shoots, beside a question mark.') }),
          mc('b8do-p2', 'find-error',
            q('Bạn Nam nói: “Nếu không có con bò tót nào ăn thì trảng cỏ chắc chắn sẽ ngày càng tốt hơn.” Nhận xét nào chỉ ra đúng chỗ sai của bạn Nam?',
              'Nam says: “If no gaur ever ate there, the meadow would surely get better and better.” Which reply spots Nam’s error?'),
            [
              [q('Bạn Nam đúng vì cỏ không bị ăn thì nhiều lá, cứ thế tốt mãi', 'Nam is right because uneaten grass keeps more leaves and just gets better'),
                q('Lá già cứ cao lên thì ánh nắng tới mấy đọt cỏ non thấp bên dưới ra sao?', 'As old leaves grow taller, how much sun reaches the short young shoots below?')],
              [q('Bạn Nam sai vì thiếu bò giẫm thì đất xốp quá, rễ cỏ không bám được nên chết khô', 'Nam is wrong because without hooves the soil gets too loose for roots to hold, so grass dries up'),
                q('Cỏ mọc ở chỗ không có con vật nào giẫm có bám đất được không?', 'Can grass hold on in places where no animal ever steps?')],
              [q('Bạn Nam sai: không ai gặm, cỏ già cao lên, cây bụi mọc lấn che mất nắng của cỏ', 'Nam is wrong: without grazing, old grass builds up and shrubs encroach, shading out grass'),
                q('Gặm vừa phải giúp dọn cỏ già, kìm cây bụi mọc lấn và giữ nắng cho cỏ non trên trảng.', 'Moderate grazing clears old stems, checks encroaching shrubs and keeps sunlight on young grass.'), true],
              [q('Bạn Nam sai vì phân bò tót là thức ăn duy nhất của cỏ, thiếu phân là cỏ chết hết', 'Nam is wrong because gaur dung is the only food grass has, so without it all grass dies'),
                q('Cỏ ở chỗ không có bò có sống được không? Nó tự làm ra thức ăn nhờ gì?', 'Can grass live where there are no gaur? What does it use to make its own food?')]
            ],
            q('Không có động vật ăn cỏ, cỏ già cao dày và cây bụi mọc lấn sẽ che mất ánh nắng của cỏ non. Gặm vừa phải rồi để nghỉ mới giữ được trảng cỏ thoáng và tươi.',
              'Without grazing, tall old grass and encroaching shrubs shade out young shoots. Moderate grazing followed by rest keeps the meadow open and healthy.'),
            { svg: figP2, alt: q('Khung trắng vẽ trảng cỏ dưới ánh nắng không có thú gặm, bên phải là khung dấu hỏi.', 'White frame showing an ungrazed meadow under the sun, beside a question mark box.') }),
          mc('b8do-p3', 'what-if',
            q('Giả sử một hàng rào dài chặn hết mọi lối ra, khiến cả đàn bò tót phải ở quanh một trảng cỏ duy nhất suốt cả năm. Điều gì dễ xảy ra nhất?',
              'Suppose a long fence blocks every exit so a gaur herd must stay on one single meadow all year. What is most likely to happen?'),
            [
              [q('Cỏ quen bị gặm mỗi ngày nên mọc nhanh gấp đôi để nuôi đàn ngày càng đông thêm nhiều nữa', 'Grass gets used to daily grazing and grows twice as fast to feed an even larger herd'),
                q('Lá vừa nhú đã bị ăn thì cỏ lấy gì để mọc nhanh hơn?', 'If each new blade is eaten at once, what could make the grass grow faster?')],
              [q('Cỏ không được nghỉ nên kiệt dần, đàn thiếu ăn, số con sinh ra và sống được giảm', 'Grass gets no rest and runs down, the herd lacks food, and fewer calves are born and survive'),
                q('Bị gặm suốt cả năm khiến trảng kiệt cỏ, kéo theo đàn thiếu thức ăn và quần thể giảm.', 'Year-round grazing exhausts the meadow, leaving the herd short of food and shrinking the population.'), true],
              [q('Đàn bò chuyển qua ăn lá cây bụi là đủ no nên mặt cỏ xanh tốt lại như ban đầu', 'The herd fills up on shrub leaves instead, so the grass grows back as lush as before'),
                q('Trong một trảng bị rào kín, số cây bụi đó nuôi nổi cả đàn suốt năm không?', 'Inside one fenced meadow, could those shrubs feed a whole herd all year?')],
              [q('Hệ sinh thái không đổi vì bò tót tự chia khẩu phần để dành cỏ cho suốt cả năm', 'The ecosystem stays unchanged because gaur ration themselves to save grass all year'),
                q('Bò tót có biết chia khẩu phần để dành cỏ không, hay chúng ăn tới khi cỏ non vơi hết?', 'Do gaur ration grass ahead of time, or do they keep grazing as long as they stay there?')]
            ],
            q('Hàng rào chặn lối di chuyển khiến trảng bị gặm suốt năm không được nghỉ. Cỏ kiệt dần làm đàn thiếu thức ăn, kéo theo số con sinh ra và sống sót giảm.',
              'Blocking exit routes forces year-round grazing with no rest. Exhausted grass leaves the herd underfed, reducing births and calf survival.'),
            { svg: figP3, alt: q('Đàn bò tót bị vây trong hàng rào trên một trảng cỏ ngắn ở bên trái, khung dấu hỏi ở bên phải.', 'A gaur enclosed by a fence on short grass on the left, beside a question mark box on the right.') }),
          {
            id: 'b8do-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử trảng 24 ha, mỗi ha 900 kg cỏ, chừa lại một nửa để mọc lại. Đàn 15 con, mỗi con ăn 40 kg mỗi ngày. Phần cỏ được ăn nuôi đàn mấy ngày?',
              'Suppose a 24 ha meadow has 900 kg grass per ha, leaving half to regrow. A herd of 15 gaur eats 40 kg each daily. How many days does the grazed half last?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu giả sử: trảng 24 ha, 900 kg mỗi ha, chừa một nửa, đàn 15 con ăn 40 kg mỗi con một ngày, cùng ô dấu hỏi.', 'Four supposed data tiles: 24 ha meadow, 900 kg/ha, leave half, 15 gaur eating 40 kg each per day, plus a question mark.') },
            answer: 18, tolerance: 0, unit: q('ngày', 'days'),
            commonErrors: [
              { value: 36, feedback: q('Ăn hết chừng đó thì trảng còn gì để mọc lại không?', 'If the herd ate all of that, would the meadow have anything left to regrow from?') },
              { value: 270, feedback: q('Con vừa tính cho mấy con bò ăn?', 'How many gaur did you just feed?') },
              { value: 540, feedback: q('Con coi lại hai chỗ: phần cỏ nào được ăn, và mấy con cùng ăn?', 'Check two things: which part of the grass may be eaten, and how many gaur share it?') }
            ],
            wrongFeedback: q('Phần cỏ nào được phép ăn, và mỗi ngày những con nào cùng ăn phần đó?', 'Which part of the grass may be eaten, and who shares it each day?'),
            hint: q('Con thử trả lời hai câu: đàn được ăn bao nhiêu kg cỏ, và mỗi ngày cả đàn ăn hết bao nhiêu?', 'Try two questions: how many kg may the herd eat, and how much does the whole herd eat in a day?'),
            explain: q('Tổng cỏ: 24 · 900 = 21 600 kg. Chừa một nửa còn 10 800 kg được ăn. Cả đàn ăn 15 · 40 = 600 kg/ngày. Nuôi được 10 800 : 600 = 18 ngày.',
              'Total grass: 24 · 900 = 21,600 kg. Leaving half gives 10,800 kg to graze. Herd intake: 15 · 40 = 600 kg/day. Days: 10,800 ÷ 600 = 18 days.')
          },
          {
            id: 'b8do-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm giai đoạn sau theo đúng thứ tự một vòng gặm và nghỉ của trảng cỏ bò tót.',
              'Put these five stages in the right order for one grazing-and-rest cycle on a gaur meadow.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Đàn bò ra trảng, gặm cỏ non nhiều ngày', 'The herd enters the meadow and grazes young shoots for days') },
              { text: q('Cỏ non vơi bớt, đàn đi qua chỗ khác', 'Young shoots thin out, so the herd moves elsewhere') },
              { text: q('Lá cỏ còn sót hứng nắng, gốc đẩy lá mới lên', 'Leftover blades catch sunlight and bases push up new leaves') },
              { text: q('Lá mới nhiều dần, rễ cất thêm chất nuôi', 'New leaves thicken and roots store fresh nourishment') },
              { text: q('Cỏ non dày lại, đàn bò quay về', 'Young grass is thick again, and the herd returns') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Cỏ chỉ hồi phục được khi chuyện gì đã xảy ra rồi?', 'What must already have happened before the grass can recover?'),
            explain: q('Đàn bò ra trảng gặm cỏ non nhiều ngày, cỏ non vơi nên đàn đi chỗ khác. Lá sót hứng nắng đẩy lá mới lên, lá nhiều dần giúp rễ cất thêm chất nuôi; cỏ non dày lại thì đàn quay về.',
              'The herd grazes young shoots until they thin and moves away. Remaining blades catch sun to push up new leaves, roots refill reserves, and thick new shoots bring the herd back.')
          },
          mc('b8do-p6', 'real-world',
            q('Bảng 4 trảng giả sử (cỏ non 300 tới 1 900 kg mỗi ha; cây bụi che 4 tới 46%). Đàn cần từ 1 200 kg mỗi ha và cây bụi không quá 20%. Trảng nào đạt?',
              'Table of 4 supposed meadows (young grass 300 to 1,900 kg/ha; shrub cover 4 to 46%). The herd needs at least 1,200 kg/ha and at most 20% shrubs. Which site qualifies?'),
            [
              [q('Trảng A vì có 1 900 kg cỏ non mỗi ha là cao nhất bảng nên bỏ qua mức che của cây bụi', 'Site A because 1,900 kg/ha is highest in the table, so shrub cover does not matter'),
                q('Trảng A nhiều cỏ non nhất bảng, còn cột cây bụi thì sao?', 'Site A has the most young grass, but what does the shrub column say?')],
              [q('Trảng B vì cây bụi che chỉ 4% nên rất thoáng', 'Site B because 4% shrub cover is very open'),
                q('Trảng B thoáng nhất bảng, còn cột cỏ non thì sao?', 'Site B is the most open, but what does the grass column say?')],
              [q('Trảng C vì có 1 500 kg cỏ non mỗi ha và cây bụi che 11%, đạt cả hai ngưỡng', 'Site C because 1,500 kg/ha of grass and 11% shrubs meet both thresholds'),
                q('Trảng C vừa vượt 1 200 kg cỏ non mỗi ha vừa dưới 20% cây bụi nên đạt cả hai điều kiện.', 'Site C exceeds 1,200 kg/ha of young grass and stays under 20% shrubs, meeting both rules.'), true],
              [q('Trảng D vì hai số 850 kg mỗi ha và 27% nằm ở mức vừa phải', 'Site D because 850 kg/ha and 27% sit near the middle'),
                q('Con đặt từng số của trảng D cạnh mức đàn cần, số nào đạt?', 'Put each number for site D beside what the herd needs. Which one passes?')]
            ],
            q('Trảng A bị cây bụi che 46%, quá mức 20%. Trảng B và D chỉ có 300 và 850 kg cỏ non mỗi ha, chưa đủ 1 200. Chỉ trảng C đạt cả hai điều kiện.', 'Shrubs cover 46% of Site A, over the 20% limit. B and D have only 300 and 850 kg/ha of young grass, short of 1,200. Only Site C meets both.'),
            { svg: figP6, alt: q('Bảng bốn trảng giả sử: A 1 900 kg/ha và 46%; B 300 kg/ha và 4%; C 1 500 kg/ha và 11%; D 850 kg/ha và 27%.', 'Table of four supposed sites: A 1,900 kg/ha and 46%; B 300 and 4%; C 1,500 and 11%; D 850 and 27%.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống về trảng vắng thú, thử nghiệm chặt cây bụi và giữ an toàn khi coi thú. Các tình huống đều là giả sử.',
          'Three situations about an empty meadow, a shrub-clearing test, and wildlife safety. All situations are made up.'),
        questions: [
          mc('b8do-a1', 'real-world',
            q('Giả sử trảng K ba tháng vắng bò tót dù cỏ cao, suối đầy nước; chỉ có đường đất sát mé vừa mở, đêm nào cũng có xe máy chạy. Giả thuyết và cách kiểm nào hợp lí nhất?',
              'Suppose site K had no gaur for three months despite tall grass and full streams; a new edge dirt road now has nightly motorbikes. Which hypothesis and check fit best?'),
            [
              [q('Nghi tiếng xe và ánh đèn làm đàn sợ nên né; chặn xe ban đêm 1 tháng, đếm lượt bò bằng máy ảnh tự chụp trước và sau, so với trảng không có đường', 'Suspect motorbike noise and headlights scare gaur away; block night traffic 1 month, count camera-trap visits before and after vs a road-free site'),
                q('Chặn đúng yếu tố mới xuất hiện rồi đo trước-sau bằng máy ảnh tự chụp cùng trảng đối chứng là cách kiểm chắc chắn.', 'Removing the one new factor and comparing before/after camera-trap counts against a control site tests the cause cleanly.'), true],
              [q('Nghi cỏ trên trảng đã già, ít đọt non; đo chiều cao cỏ một lần rồi đợi tới mùa mưa năm sau xem đàn có quay lại không', 'Suspect the grass is old with few tender shoots; measure its height once, then wait until next rainy season to see if the herd returns'),
                q('Chỉ đo một lần thì con biết được cỏ bây giờ khác hồi đàn còn ghé không?', 'With one measurement, could you tell whether the grass differs from when the herd still came?')],
              [q('Nghi suối sắp cạn nên đàn đi kiếm nước chỗ khác; đào thêm một hồ rộng giữa trảng rồi đếm dấu chân sau một tuần', 'Suspect the stream is running dry so the herd seeks water elsewhere; dig a wide pond in the meadow and count tracks after a week'),
                q('Đề tả nước suối lúc này ra sao?', 'What does the question say about the stream right now?')],
              [q('Nghi đàn bò đã quên mất lối mòn dẫn về trảng K; rải muối khắp mặt cỏ rồi đếm dấu chân mỗi sáng trong một tháng', 'Suspect the herd forgot the trail back to site K; scatter salt across the grass and count tracks every morning for a month'),
                q('Trước đây đàn vẫn nhớ lối về. Ở trảng K có gì mới đổi so với hồi đó?', 'The herd used to know the way. What is new at site K since then?')]
            ],
            q('Thay đổi mới duy nhất ở trảng K là tuyến xe máy chạy ban đêm. Tạm chặn xe ban đêm 1 tháng, đếm lượt bò qua máy ảnh tự chụp trước và sau rồi so với trảng không có đường giúp kiểm đúng nguyên nhân.',
              'Night motorbike traffic is the one new change at site K. Blocking night traffic for a month and comparing before/after camera-trap counts against a road-free control tests the hypothesis cleanly.'),
            { svg: figA1, alt: q('Trảng K cỏ cao có dải đường đất sát mé ở bên trái và khung dấu hỏi ở bên phải.', 'Site K with tall grass and a dirt road along its edge on the left, beside a question mark box on the right.') }),
          mc('b8do-a2', 'real-world',
            q('Giả sử kiểm lâm muốn kiểm chặt bớt cây bụi có thật sự làm cỏ nhiều hơn không. Cách làm nào cho bằng chứng đáng tin nhất?',
              'Suppose rangers want to test whether clearing shrubs truly increases grass growth. Which test gives the strongest evidence?'),
            [
              [q('Chặt hết cây bụi trên cả trảng lớn rồi sau nửa năm hỏi cảm nhận người đi rừng xem mặt cỏ có vẻ xanh tốt hơn trước không', 'Clear every shrub across the whole meadow, then six months later ask passing hikers whether the grass looks greener than before'),
                q('Không chừa chỗ nào để nguyên thì sau nửa năm con lấy gì mà so?', 'If no part is left untouched, what will you compare with after six months?')],
              [q('Chọn một ô nắng gắt để chặt cây bụi và một ô dưới tán rừng rậm để nguyên rồi đo chiều cao cỏ', 'Clear shrubs in one sunny plot and leave one shady forest-edge plot untouched, then compare height'),
                q('Hai ô này chỉ khác nhau ở cây bụi, hay còn khác thứ gì nữa?', 'Do these two plots differ only in shrubs, or in something else too?')],
              [q('Chặt cây bụi ở 3 ô cho đàn bò vô ăn tự do, còn 3 ô để nguyên thì rào kín thú lại', 'Clear shrubs in 3 open plots where gaur graze freely, while fencing out 3 uncleared plots'),
                q('Cỏ còn lại ít là do cây bụi hay do bị bò ăn? Cách này có tách ra được không?', 'Is less grass due to shrubs or to grazing? Can this plan tell them apart?')],
              [q('6 ô bằng nhau cùng trảng: 3 ô chặt cây bụi, 3 ô để nguyên, rào hết thú; 2 tháng sau cắt cân cỏ', '6 equal plots on one meadow: 3 cleared, 3 untouched, all fenced from gaur; weigh cut grass after 2 months'),
                q('Cùng trảng, có đối chứng, lặp 3 ô mỗi nhóm và rào giống nhau giúp đo đúng lượng cỏ tăng nhờ bớt cây bụi.', 'Same meadow, control plots, 3 replicates each and equal fencing isolate the true gain from clearing shrubs.'), true]
            ],
            q('Dùng 6 ô bằng nhau trên cùng trảng (3 ô chặt cây bụi, 3 ô để nguyên), rào hết thú giống nhau rồi cắt cân sau 2 tháng giúp so sánh công bằng và đáng tin.',
              'Using 6 equal plots on one meadow (3 cleared, 3 untouched), fencing all 6 equally and weighing grass after 2 months gives a fair, reliable comparison.'),
            { svg: figA2, alt: q('Hai nhóm ô trên cùng một trảng cỏ: một bên trống cây bụi và một bên còn cây bụi, cạnh khung dấu hỏi.', 'Two plot groups on the same meadow, one cleared and one with shrubs, beside a question mark box.') }),
          {
            id: 'b8do-a3', type: 'open', kind: 'explain',
            prompt: q('Trên xe đưa cả nhà đi coi thú trong rừng, em nhỏ thấy bò tót mẹ đang dắt con nên đòi nhảy xuống chạy lại chụp hình. Con sẽ nói và làm gì ngay lúc đó?',
              'On a family wildlife-tour truck, your younger sibling spots a mother gaur with her calf and wants to jump down and run closer for a photo. What do you say and do right away?'),
            figure: { svg: figA3, alt: q('Khung trung tính vẽ chiếc xe coi thú đứng cách bò tót mẹ và bò con ngoài trảng, cạnh khung dấu hỏi.', 'Neutral frame showing a tour truck parked away from a mother gaur and calf on a meadow, beside a question mark.') },
            points: [
              q('Nói bò tót rất khoẻ, bò mẹ giữ con có thể húc khi thấy người lại gần.', 'Explain gaur are very strong and a mother protecting her calf may charge.'),
              q('Giữ tay em, nhắc ngồi yên trên xe và nói chuyện nhỏ tiếng.', 'Hold your sibling back, stay seated on the truck and speak quietly.'),
              q('Kêu người lớn hỗ trợ và chụp hình từ xa ngay trên xe.', 'Alert an adult and take photos from a distance on the truck.')
            ],
            model: q('Mình giữ tay em lại ngay và gọi ba mẹ. Mình nói nhỏ cho em biết bò tót rất khoẻ, bò mẹ đang giữ con có thể hoảng và húc nếu người chạy lại gần. Hai đứa mình ngồi yên trên xe, nói nhỏ rồi chụp hình từ xa trên xe cho an toàn.',
              'I hold my sibling back right away and call our parents. I whisper that gaur are very strong, and a mother protecting her calf may charge if people run closer. We stay seated and quiet on the truck and take photos from afar.'),
            explain: q('Câu trả lời tốt nêu rõ ba ý: bò tót rất khoẻ và bò mẹ giữ con có thể húc; giữ tay em ngồi yên trên xe, nói nhỏ; kêu người lớn và chụp hình từ trên xe.',
              'A strong answer covers three actions: explain that gaur are strong and a mother may charge; hold your sibling seated and quiet; alert an adult and take photos from the truck.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà: có người lớn bên cạnh khi dùng kéo. Đặt 6 gốc hành lá còn rễ vào 2 li nhựa có nước ở chỗ đủ sáng (mỗi li 3 gốc). Li 1 cắt một lần chừa 5 cm rồi để yên. Li 2 cũng chừa 5 cm, nhưng mỗi ngày đều cắt phần lá mới nhú thêm. Hết 8 ngày thì ngưng cắt, đợi thêm 3 ngày rồi đo lá dài nhất từng gốc, ghi bảng và viết 2 câu: li nào mọc mạnh hơn, li nào giống trảng cỏ được nghỉ.',
          'At-home task: have an adult nearby when using scissors. Place 6 rooted green-onion bases in 2 plastic cups of water in a bright spot (3 per cup). Cup 1: cut once leaving 5 cm, then leave alone. Cup 2: also leave 5 cm, but trim new growth every day. After 8 days stop cutting, wait 3 more days, measure each longest leaf, record a table, and write 2 sentences: which grew stronger, and which is like a rested meadow.')
      },
      review: {
        cards: [
          { id: 'b8do-r1', front: q('Vì sao cỏ trên trảng còn xanh mà cả đàn bò tót lại kéo nhau đi?', 'Why does a gaur herd leave a meadow while the grass still looks green?'),
            back: q('Đàn ưu tiên gặm cỏ non mềm; sau khoảng 10 ngày cỏ non vơi dần, còn nhiều thân già cứng nên đàn sang trảng khác nhiều cỏ non hơn. Bò không biết tính để dành cỏ.', 'Gaur graze tender shoots first; after about 10 days those thin out, leaving tough stems, so the herd moves to fresher grass rather than planning ahead.') },
          { id: 'b8do-r2', front: q('Thời gian nghỉ giúp trảng cỏ hồi phục bằng cách nào?', 'How does rest time help a grazed meadow recover?'),
            back: q('Những lá cỏ xanh còn sót lại tiếp tục hứng nắng quang hợp, gửi chất nuôi xuống gốc và rễ rồi đẩy lá non mới mọc dày trở lại.', 'Leftover green blades keep photosynthesizing in sunlight, sending nourishment to bases and roots so thick new leaves grow back.') },
          { id: 'b8do-r3', front: q('Trong hệ sinh thái trảng cỏ, cỏ và bò tót đóng vai trò gì?', 'What roles do grass and gaur play in the meadow ecosystem?'),
            back: q('Cỏ là sinh vật sản xuất tự quang hợp; bò tót là sinh vật tiêu thụ ăn cỏ. Ánh nắng, mưa và độ ẩm đất là các nhân tố sinh thái ảnh hưởng tốc độ cỏ mọc.', 'Grass is a producer that photosynthesizes; gaur are plant-eating consumers. Sunlight, rain and soil moisture are ecological factors governing regrowth.') },
          { id: 'b8do-r4', front: q('Muốn kiểm chứng riêng số ngày nghỉ hoặc chặt cây bụi, thí nghiệm cần bảo đảm điều gì?', 'What makes a field test of rest days or shrub clearing fair and reliable?'),
            back: q('Phải giữ giống đất, ánh nắng, nước và rào thú giống nhau giữa các nhóm, chỉ đổi một yếu tố cần kiểm, có nhóm đối chứng và lặp nhiều ô.', 'Keep soil, sunlight, water and fencing equal across groups, vary only one factor, include a control group, and repeat several plots.') },
          { id: 'b8do-r5', front: q('Cần nhớ quy tắc an toàn nào khi vô rừng gặp thú hoang?', 'What safety rule must you follow when entering wildlife forests?'),
            back: q('Vô rừng phải đi cùng người lớn, đừng lại gần thú. Có ai bị thú húc: la to gọi người lớn, gọi 115 hoặc 113.', 'Always enter forests with an adult and keep away from wildlife. If someone is gored: shout for an adult and call 115 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
