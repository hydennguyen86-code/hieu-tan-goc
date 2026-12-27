/* Lesson: c8-ash-cake — Bánh gio: nước tro làm gì mà gạo nếp hoá trong và vàng? /
 * Ash cake: how does ash water turn sticky rice clear and golden?:
 * vì sao tro thực vật là phần khoáng còn lại sau khi cháy, chứa muối kali cacbonat tan được
 * trong nước tạo dung dịch có tính kiềm (pH thường 10–12) làm quỳ tím hoá xanh, còn phần
 * không tan lắng đáy; vì sao thêm ít nước vôi trong tạo cặn trắng CaCO₃ và KOH giúp nước
 * kiềm mạnh hơn (K₂CO₃ + Ca(OH)₂ → CaCO₃ + 2KOH); vì sao ngâm gạo nếp trong nước tro giúp
 * lấy bớt lớp chất đạm bọc quanh hạt tinh bột để nước thấm dễ hơn, hạt nở quyện thành khối
 * trong dẻo, đồng thời làm chất màu tự nhiên sẵn có trong gạo và lá gói hiện vàng chứ không
 * phải bột tro nhuộm; vì sao phải giữ độ kiềm, thời gian ngâm vừa phải và rửa nhiều lần cho
 * bớt nồng; tính lượng tro khô cần dùng, so bảng các mẻ thử, giữ an toàn quanh nước tro đậm
 * và nước tro tàu (bài mở rộng của phần Acid, base, pH, KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Dân trí 01/12/2014,
 *   https://dantri.com.vn/mon-ngon-diem-dep/banh-gio-trong-ho-phach-1418063581.htm [trích]:
 *   các loại cây đốt lấy tro; hoà nước, thêm vôi, lắng, gạn; ngâm 5–6 giờ; rửa sạch.
 * - VOV 11/02/2016,
 *   https://vov.vn/dinh-duong-mon-ngon/banh-gio-sanh-vang-quyen-cung-mat-mia-477459.vov [trích]:
 *   Đắc Sở; ngâm một đêm; ngâm quá lâu bánh nồng; xả gạo thật sạch.
 * - Du lịch Bắc Giang,
 *   https://dulichbacgiang.gov.vn/kham-pha/lang-nghe-va-dac-san/banh-tro-mon-ngon-dan-da-136.html [trích]:
 *   Đa Mai; di hạt gạo thấy vỡ vụn là được.
 * - VnExpress 09/07/2020,
 *   https://vnexpress.net/nuoc-tro-tau-hoa-chat-an-hoa-tu-chiec-banh-4126995.html [trích]:
 *   nước tro có tính kiềm; nước tro tàu gây bỏng, uống nhầm rất nguy hiểm; không đựng trong đồ nhôm, kẽm.
 * - Xu và cộng sự 2024, Foods,
 *   https://www.mdpi.com/2304-8158/13/15/2449 [trích]:
 *   kiềm nhẹ lấy bớt chất đạm quanh hạt tinh bột, tinh bột nếp nở nhiều hơn, chín ở nhiệt độ thấp hơn một chút.
 * - Reepholkul và Charoenrein 2013,
 *   https://doi.org/10.1111/ijfs.12203 [trích]:
 *   ngâm nếp trong dung dịch natri cacbonat làm bánh vàng hơn, mềm và dính hơn.
 * - Maki và Satou, J-STAGE,
 *   https://www.jstage.jst.go.jp/article/jhej1951/24/8/24_8_683/_article/-char/en [trích]:
 *   màu vàng do chất màu có sẵn trong gạo và lá tre gói bánh khi gặp kiềm.
 * - Hội Hoá học Hoàng gia Anh (Royal Society of Chemistry),
 *   https://www.youtube.com/watch?v=4cJYRuSLXsM :
 *   chiết kali cacbonat từ tro gỗ.
 *
 * Lưu ý số liệu và phạm vi: phản ứng K₂CO₃ + Ca(OH)₂ → CaCO₃ + 2KOH là kiến thức hoá học
 * chung. Thời gian ngâm các nơi khác nhau (từ khoảng 5 giờ tới một đêm), nên bài viết "vài
 * giờ tới một đêm". Mọi số liệu pH cụ thể, bảng bốn mẻ bánh, phép tính khối lượng tro và
 * các mẻ thử trong trò chơi 1, bài tập đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-ash-cake/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, ellipse = D.ellipse,
    beaker = D.beaker, basin = D.basin, litmus = D.litmus, ashPile = D.ashPile,
    ashCake = D.ashCake, leafBundle = D.leafBundle, bottle = D.bottle,
    checkMark = D.checkMark, crossMark = D.crossMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    LINE = '#334155', SURF = '#0284c7', MIST = '#e0f2fe', AMBER = '#d97706',
    SLATE = '#64748b', GOLD_SOFT = '#fef3c7', ASH = '#94a3b8', CLAY = '#b45309',
    PLASTIC = '#38bdf8';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (J|g|kg|L|mL|mm|cm|m|%|°C|giây|phút|giờ|ngày|tuần|tháng|năm|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (J|g|kg|L|mL|mm|cm|m|%|°C|seconds?|minutes?|hours?|days?|weeks?|months?|years?|times?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: clear ash water + white rice -> wrapped bundle + ? ---------- */
  var figHook = card(
    beaker(26, 46, 54, 92, GOLD_SOFT, 0) +
    basin(94, 72, 86, 66, CLAY, '#ffffff', '#ffffff', 6) +
    go(192, 98, 232, 98, AMBER, 5) +
    rect(244, 30, 134, 128, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    leafBundle(260, 68, 56, 46) +
    same(344, 106, '?', RED, 36) +
    lab(100, 198, 'gạo và nước', 'rice & water', INK) +
    lab(300, 198, 'bánh ra sao?', 'cake inside?', BLUE),
    240
  );

  /* ---------- learning chain 1: ash -> alkaline water -> starch -> natural pigment ---------- */
  var figAshWater = card(
    ashPile(68, 138, 76, 46, ASH) +
    go(122, 102, 166, 102, AMBER, 5) +
    beaker(182, 42, 74, 114, GOLD_SOFT, 26) +
    go(268, 82, 304, 82, SURF, 4.5) +
    beaker(314, 54, 56, 98, GOLD_SOFT, 0) +
    lab(200, 198, 'hoà tro, lắng và gạn', 'mix ash, settle, decant', AMBER),
    240
  );

  var figAlkaline = card(
    beaker(56, 48, 72, 106, GOLD_SOFT, 0) +
    litmus(92, 28, 16, 66, '#2563eb') +
    go(152, 100, 206, 100, BLUE, 5) +
    rect(224, 54, 148, 86, MIST, BLUE, 2.2, 12) +
    same(298, 106, 'pH 10–12', BLUE, 22) +
    lab(200, 198, 'nước kiềm, quỳ hoá xanh', 'alkaline: litmus blue', BLUE),
    240
  );

  var figStarch = card(
    rect(24, 34, 142, 124, '#f8fafc', SLATE, 2.2, 10) +
    dot(95, 96, 26, '#fef3c7', AMBER) +
    dot(95, 62, 6, CLAY, INK) + dot(125, 78, 6, CLAY, INK) + dot(125, 114, 6, CLAY, INK) +
    dot(95, 130, 6, CLAY, INK) + dot(65, 114, 6, CLAY, INK) + dot(65, 78, 6, CLAY, INK) +
    go(176, 96, 222, 96, GREEN, 5) +
    rect(232, 34, 142, 124, GOLD_SOFT, AMBER, 2.2, 10) +
    dot(303, 96, 38, '#fde68a', AMBER) +
    dot(256, 64, 5.5, SURF, BLUE) + dot(348, 66, 5.5, SURF, BLUE) +
    dot(258, 128, 5.5, SURF, BLUE) + dot(346, 126, 5.5, SURF, BLUE) +
    dot(303, 52, 4.5, CLAY, INK) +
    lab(200, 198, 'bớt đạm, nước vào dễ hơn', 'less protein, water enters', GREEN),
    240
  );

  var figPigment = card(
    ashCake(96, 94, 96, 72, false) +
    leafBundle(28, 124, 42, 26) +
    go(164, 94, 224, 94, AMBER, 5) +
    ashCake(300, 94, 104, 76, true) +
    lab(200, 198, 'chất màu gặp kiềm vàng', 'pigment turns gold', AMBER),
    240
  );

  /* ---------- learning chain 2: limewater reaction -> balanced alkali -> thorough rinse ---------- */
  var figLime = card(
    beaker(28, 34, 56, 92, GOLD_SOFT, 0) +
    beaker(102, 34, 54, 92, MIST, 0) +
    go(170, 80, 218, 80, SURF, 5) +
    beaker(232, 34, 72, 92, '#fde68a', 22) +
    same(344, 88, 'KOH', BLUE, 22) +
    same(200, 172, 'K₂CO₃ + Ca(OH)₂', INK, 21) +
    same(200, 204, '→ CaCO₃ + 2KOH', BLUE, 21),
    230
  );

  var figBalance = card(
    basin(38, 66, 114, 80, CLAY, '#fbbf24', '#f59e0b', 6) +
    crossMark(164, 44, 9) +
    path('M200,18 V166', '#cbd5e1', 2) +
    basin(238, 66, 114, 80, CLAY, GOLD_SOFT, '#ffffff', 6) +
    checkMark(364, 44) +
    lab(100, 198, 'quá mạnh', 'too strong', RED) +
    lab(300, 198, 'kiềm vừa độ', 'just right', GREEN),
    240
  );

  var figRinse = card(
    basin(24, 68, 90, 76, CLAY, GOLD_SOFT, '#ffffff', 6) +
    go(126, 106, 168, 106, SURF, 5) +
    path('M226,24 V64', SURF, 5, ' stroke-linecap="round"') +
    dot(226, 72, 4, SURF) +
    basin(180, 68, 92, 76, PLASTIC, MIST, '#ffffff', 6) +
    go(284, 106, 316, 106, GREEN, 4.5) +
    litmus(348, 72, 18, 66, '#c084fc') +
    lab(200, 198, 'rửa nhiều lần bớt kiềm', 'rinse well, less alkali', BLUE),
    240
  );

  /* ---------- learning chain 3: Vietnamese craft -> safe storage ---------- */
  var figVillage = card(
    leafBundle(28, 68, 86, 54) +
    go(130, 96, 174, 96, AMBER, 5) +
    ashCake(228, 96, 76, 62, true) +
    basin(292, 84, 74, 50, '#78350f', '#92400e', null, 0) +
    lab(200, 198, 'bánh gio chấm mật mía', 'ash cake with molasses', AMBER),
    240
  );

  var figSafeKeep = card(
    basin(38, 68, 104, 74, '#cbd5e1', GOLD_SOFT, null, 0) +
    dot(68, 92, 3.5, SURF, BLUE) + dot(96, 86, 4, SURF, BLUE) + dot(114, 98, 3, SURF, BLUE) +
    crossMark(158, 44, 9) +
    path('M200,18 V166', '#cbd5e1', 2) +
    basin(242, 68, 104, 74, CLAY, GOLD_SOFT, null, 0) +
    checkMark(362, 44) +
    lab(100, 198, 'tránh nhôm', 'no aluminium', RED) +
    lab(300, 198, 'sành, nhựa', 'clay, plastic', GREEN),
    240
  );

  var figSafety = card(
    bottle(94, 42, 54, 104, '#fde68a') +
    crossMark(154, 56, 10) +
    '<polygon points="286,42 238,140 334,140" fill="#fef08a" stroke="' + RED + '" stroke-width="4" stroke-linejoin="round"/>' +
    path('M286,70 V104', RED, 5, ' stroke-linecap="round"') +
    dot(286, 120, 4.5, RED) +
    lab(200, 198, 'không tự pha, không nếm', 'never mix or taste it', RED),
    240
  );

  /* ---------- summary diagram ---------- */
  var figSummary = card(
    ashPile(64, 110, 66, 38, ASH) +
    go(108, 76, 140, 76, AMBER, 5) +
    beaker(150, 32, 54, 84, GOLD_SOFT, 0) +
    litmus(177, 18, 12, 46, '#2563eb') +
    go(216, 76, 250, 76, GREEN, 5) +
    ashCake(312, 76, 86, 66, true) +
    path('M20,136 H380', '#cbd5e1', 2) +
    path('M200,144 V266', '#cbd5e1', 2) +
    lab(100, 174, 'tính kiềm', 'alkaline', BLUE) +
    lab(300, 174, 'trong, vàng', 'clear, gold', AMBER) +
    lab(100, 232, 'rửa kĩ gạo', 'rinse well', GREEN) +
    lab(300, 232, 'tránh bỏng', 'avoid burns', RED),
    274
  );

  /* ---------- question figures (NO answers shown, neutral frames!) ---------- */
  var figC1 = card(
    rect(14, 32, 112, 128, '#ffffff', SLATE, 2.2, 10) +
    ashCake(70, 96, 74, 58, false) +
    rect(144, 32, 112, 128, '#ffffff', SLATE, 2.2, 10) +
    ashCake(200, 96, 74, 58, true) +
    rect(274, 32, 112, 128, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'cùng luộc, sao khác hẳn?', 'boiled alike, why differ?', BLUE),
    244
  );

  var figC2 = card(
    beaker(30, 44, 62, 100, '#fbbf24', 0) +
    same(144, 102, 'pH 13', RED, 22) +
    go(194, 94, 232, 94, SURF, 5) +
    rect(246, 40, 126, 108, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(309, 108, '?', RED, 36) +
    lab(200, 198, 'pH 13 làm nát: xử lí sao?', 'pH 13 ruins rice: what now?', BLUE),
    240
  );

  var figP1 = card(
    rect(12, 10, 182, 122, '#ffffff', SLATE, 2, 10, ' class="cup-box"') +
    beaker(82, 24, 42, 46, MIST, 0) +
    litmus(103, 18, 12, 42, '#b91c1c') +
    lab(103, 94, 'A: đỏ đậm', 'A: deep red', INK) +

    rect(206, 10, 182, 122, '#ffffff', SLATE, 2, 10, ' class="cup-box"') +
    beaker(276, 24, 42, 46, MIST, 0) +
    litmus(297, 18, 12, 42, '#a855f7') +
    lab(297, 94, 'B: giữ tím', 'B: purple', INK) +

    rect(12, 140, 182, 122, '#ffffff', SLATE, 2, 10, ' class="cup-box"') +
    beaker(82, 154, 42, 46, MIST, 0) +
    litmus(103, 148, 12, 42, '#2563eb') +
    lab(103, 224, 'C: hoá xanh', 'C: blue', INK) +

    rect(206, 140, 182, 122, '#ffffff', SLATE, 2, 10, ' class="cup-box"') +
    beaker(276, 154, 42, 46, MIST, 0) +
    litmus(297, 148, 12, 42, '#f87171') +
    lab(297, 224, 'D: đỏ nhạt', 'D: pale red', INK) +

    lab(200, 290, 'cốc nào là nước tro?', 'which is ash water?', BLUE),
    330
  );

  var figP2 = card(
    rect(18, 42, 108, 110, '#ffffff', SLATE, 2.2, 10) +
    beaker(48, 56, 48, 82, GOLD_SOFT, 0) +
    rect(144, 42, 108, 110, '#ffffff', SLATE, 2.2, 10) +
    ashCake(198, 97, 68, 56, true) +
    rect(270, 42, 112, 110, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(200, 198, 'bột tro nhuộm: sai đâu?', 'ash dyes it: what error?', RED),
    244
  );

  var figP3 = card(
    rect(20, 34, 160, 122, '#f8fafc', SLATE, 2.2, 10) +
    beaker(32, 52, 48, 88, GOLD_SOFT, 0) +
    same(132, 104, 'K₂CO₃', BLUE, 21) +
    go(188, 96, 240, 96, SURF, 5) +
    dot(214, 72, 6, MIST, SURF) +
    rect(252, 40, 126, 110, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(315, 108, '?', RED, 36) +
    lab(200, 198, 'thêm Ca(OH)₂ thì sao?', 'what if Ca(OH)₂ added?', RED),
    244
  );

  var figP4 = card(
    beaker(34, 24, 48, 56, GOLD_SOFT, 0) +
    rect(108, 22, 276, 56, MIST, SURF, 2, 10) +
    lab(246, 45, 'cần: 6 kg · 4%', 'need: 6 kg · 4%', BLUE) +
    ashPile(58, 144, 64, 42, ASH) +
    rect(108, 92, 276, 56, '#f1f5f9', SLATE, 2, 10) +
    lab(246, 115, 'tro 10% · tan 80%', '10% ash · 80% soluble', INK) +
    lab(200, 200, 'cần ? kg tro khô', 'need ? kg dry ash', RED),
    248
  );

  var figP5 = card(
    ashPile(44, 54, 44, 26, ASH) +
    ashCake(356, 38, 42, 32, true) +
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
    rect(6, 10, 40, 56, MIST, SURF, 2, 8) + same(26, 46, '#', BLUE, 22) +
    rect(50, 10, 56, 56, MIST, SURF, 2, 8) + same(78, 46, 'pH', BLUE, 22) +
    rect(110, 10, 64, 56, MIST, SURF, 2, 8) + lab(142, 33, 'Giờ', 'Hr', BLUE) +
    rect(178, 10, 68, 56, MIST, SURF, 2, 8) + lab(212, 33, 'Rửa', 'Wash', BLUE) +
    rect(250, 10, 144, 56, MIST, SURF, 2, 8) + lab(322, 33, 'Vị bánh', 'Result', BLUE) +

    rect(6, 72, 40, 56, '#ffffff', SLATE, 2, 8, ' class="batch-row"') + same(26, 108, 'A', INK, 22) +
    rect(50, 72, 56, 56, '#ffffff', SLATE, 2, 8) + same(78, 108, '11', INK, 22) +
    rect(110, 72, 64, 56, '#ffffff', SLATE, 2, 8) + same(142, 108, '10', INK, 22) +
    rect(178, 72, 68, 56, '#ffffff', SLATE, 2, 8) + same(212, 108, '1', INK, 22) +
    rect(250, 72, 144, 56, '#ffffff', SLATE, 2, 8) + lab(322, 95, 'Nồng', 'Harsh', INK) +

    rect(6, 134, 40, 56, '#ffffff', SLATE, 2, 8, ' class="batch-row"') + same(26, 170, 'B', INK, 22) +
    rect(50, 134, 56, 56, '#ffffff', SLATE, 2, 8) + same(78, 170, '11', INK, 22) +
    rect(110, 134, 64, 56, '#ffffff', SLATE, 2, 8) + same(142, 170, '10', INK, 22) +
    rect(178, 134, 68, 56, '#ffffff', SLATE, 2, 8) + same(212, 170, '4', INK, 22) +
    rect(250, 134, 144, 56, '#ffffff', SLATE, 2, 8) + lab(322, 157, 'Ngon', 'Good', INK) +

    rect(6, 196, 40, 56, '#ffffff', SLATE, 2, 8, ' class="batch-row"') + same(26, 232, 'C', INK, 22) +
    rect(50, 196, 56, 56, '#ffffff', SLATE, 2, 8) + same(78, 232, '9', INK, 22) +
    rect(110, 196, 64, 56, '#ffffff', SLATE, 2, 8) + same(142, 232, '10', INK, 22) +
    rect(178, 196, 68, 56, '#ffffff', SLATE, 2, 8) + same(212, 232, '4', INK, 22) +
    rect(250, 196, 144, 56, '#ffffff', SLATE, 2, 8) + lab(322, 219, 'Đục', 'Cloudy', INK) +

    rect(6, 258, 40, 56, '#ffffff', SLATE, 2, 8, ' class="batch-row"') + same(26, 294, 'D', INK, 22) +
    rect(50, 258, 56, 56, '#ffffff', SLATE, 2, 8) + same(78, 294, '11', INK, 22) +
    rect(110, 258, 64, 56, '#ffffff', SLATE, 2, 8) + same(142, 294, '2', INK, 22) +
    rect(178, 258, 68, 56, '#ffffff', SLATE, 2, 8) + same(212, 294, '4', INK, 22) +
    rect(250, 258, 144, 56, '#ffffff', SLATE, 2, 8) + lab(322, 281, 'Sượng', 'Firm', INK) +

    lab(200, 344, 'so hai mẻ nào?', 'compare which two?', RED),
    384
  );

  var figA1 = card(
    rect(18, 42, 108, 110, '#ffffff', SLATE, 2.2, 10) +
    beaker(48, 56, 48, 82, GOLD_SOFT, 0) +
    rect(144, 42, 108, 110, '#ffffff', SLATE, 2.2, 10) +
    basin(158, 78, 80, 60, CLAY, GOLD_SOFT, '#ffffff', 4) +
    rect(182, 50, 32, 20, PLASTIC, BLUE, 2, 6) +
    rect(270, 42, 112, 110, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(200, 198, 'nước trong, sao đeo găng?', 'clear water, why gloves?', BLUE),
    244
  );

  var figA2 = card(
    rect(26, 34, 152, 120, '#ffffff', SLATE, 2.2, 10) +
    path('M38,138 H166', CLAY, 4, ' stroke-linecap="round"') +
    bottle(102, 48, 44, 86, '#fde68a') +
    go(192, 94, 236, 94, SURF, 5) +
    rect(250, 40, 122, 108, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(311, 108, '?', RED, 36) +
    lab(200, 198, 'chai không nhãn: làm gì?', 'unlabelled bottle: act?', BLUE),
    244
  );

  var figA3 = card(
    rect(22, 38, 104, 110, '#ffffff', SLATE, 2.2, 10) +
    ashPile(74, 128, 66, 40, ASH) +
    go(136, 94, 166, 94, SURF, 4.5) +
    rect(176, 38, 92, 110, '#ffffff', SLATE, 2.2, 10) +
    beaker(198, 52, 48, 82, GOLD_SOFT, 16) +
    go(276, 94, 302, 94, LINE, 4.5) +
    rect(310, 44, 70, 98, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(345, 106, '?', RED, 34) +
    lab(200, 198, 'tro là bụi đất: thử sao?', 'ash is dirt: how to test?', BLUE),
    240
  );

  var altAlkaline = q('Cốc nước tro trong có mẩu giấy quỳ tím chuyển xanh, mũi tên sang khung pH 10–12.',
    'A beaker of clear ash water with purple litmus turned blue, pointing to pH 10–12.');
  var altStarch = q('Bên trái hạt tinh bột có nhiều hạt đạm bọc quanh; bên phải trong nước kiềm, lớp đạm bớt đi để nước thấm vào làm hạt nở to.',
    'On the left a starch granule is ringed by protein; on the right in alkali, less protein lets water enter and swell the granule.');
  var altRinse = q('Chậu gạo ngâm nước tro chuyển sang chậu xả nước sạch nhiều lần cho tới khi giấy quỳ giữ màu tím.',
    'A tub of soaked rice moves to repeated clean-water rinses until litmus paper stays purple.');
  var altSafety = q('Chai nước tro có dấu gạch chéo đỏ đặt cạnh biển tam giác cảnh báo nhắc không tự pha, không nếm.',
    'An ash-water bottle with a red cross beside a yellow warning triangle reminding never to mix or taste it.');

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
    id: 'c8-ash-cake',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng hoá học lớp 8. Nước tro trong suốt làm gì mà gạo nếp hoá trong và vàng?',
      'Grade 8 chemistry extension. How does clear ash water turn sticky rice clear and golden?'),
    terms: [
      q('tro thực vật', 'plant ash'),
      q('nước tro', 'ash water'),
      q('tính kiềm', 'alkalinity'),
      q('quỳ tím', 'purple litmus'),
      q('hạt tinh bột', 'starch granules')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VOVTV', verified: '2026-12-27', title: q('Vị ngọt đồng quê từ tấm bánh gio Quảng Yên', 'Ash cakes of Quang Yen (Vietnamese)'), url: 'https://www.youtube.com/watch?v=pSHsinpxFzk' },
      { kind: 'video', lang: 'en', source: 'Royal Society of Chemistry', verified: '2026-12-27', title: q('Lấy kali cacbonat từ tro gỗ (tiếng Anh)', 'Free Range Chemistry 29: Wood ash'), url: 'https://www.youtube.com/watch?v=4cJYRuSLXsM' }
    ],
    steps: {
      hook: {
        scenario: q('Dịp Tết Đoan Ngọ ở làng Đắc Sở hay Đa Mai, người làm bánh gio hoà tro rơm nếp vào nước, để lắng rồi gạn lấy phần nước trong ngâm gạo nếp trắng, rửa sạch, gói lá rồi luộc chín.',
          'For the Doan Ngo festival in Dac So or Da Mai, ash-cake makers stir rice-straw ash into water, let it settle, decant the clear water to soak white sticky rice, rinse, wrap in leaves, and boil.'),
        prompt: q('Cắt chiếc bánh gio vừa luộc chín ra, con đoán ruột bánh trông thế nào?',
          'When you slice open the freshly boiled ash cake, what do you expect the inside to look like?'),
        figure: { svg: figHook, alt: q('Cốc nước tro trong và chậu gạo nếp trắng chỉ mũi tên sang gói bánh lá kèm dấu hỏi.',
          'A beaker of clear ash water and a basin of white sticky rice point to a wrapped leaf cake and a question mark.') },
        options: [
          { text: q('Trắng đục, từng hạt rời rõ như đĩa xôi nếp thường', 'Opaque white with separate grains like plain sticky rice') },
          { text: q('Trong vàng như hổ phách, dẻo mịn liền khối', 'Clear amber-gold, smooth and chewy throughout') },
          { text: q('Xám đen lấm tấm bụi tro nằm khắp ruột bánh', 'Dark grey speckled with bits of ash inside') }
        ],
        answer: 1,
        reveal: q('Ruột bánh gio **trong vàng như hổ phách**, mềm dẻo liền khối chứ không trắng rời hạt, ăn cùng mật mía rất thơm. Lạ thật, gạo trắng ngâm trong nước tro gạn trong mà lại đổi hẳn như vậy. Thứ gì ẩn trong nước tro và đã làm gì với hạt gạo?',
          'The cake turns **clear amber-gold**, smooth and chewy rather than white with separate grains, delicious with cane molasses. Strange—white rice soaked in clear decanted ash water changed completely. What is hidden in ash water, and what did it do to the rice?')
      },
      explore: {
        intro: q('Mọi mẻ thử ở trò 1 đều là giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All test batches in Game 1 are made up. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'c8-ash-cake/lab',
        tasks: [
          { id: 'c8ah-t1', auto: true, text: q('Mở Gạo mềm nhanh hay chậm? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the rice soften faster or slower? Get 4 cases right on the first guess.') },
          { id: 'c8ah-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell you? Get 4 cases right on the first guess.') },
          { id: 'c8ah-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao phải để tro lắng rồi gạn nước trong, không đổ cả bùn tro vào ngâm gạo?', 'Answer for yourself, then tick: why let ash settle and decant clear water instead of soaking rice in muddy ash?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Nước tro có gì và tác động ra sao?', 'What is in ash water and how does it act?'),
            items: [
              { svg: figAshWater, alt: q('Đống tro thực vật hoà vào cốc nước để lắng cặn xám dưới đáy rồi gạn sang cốc nước trong.', 'A pile of plant ash mixed in water settles grey mud at the bottom before clear liquid is decanted.'),
                text: q('Cây cháy hết phần cháy được, còn tro là khoáng chất; kali cacbonat trong tro tan vào nước, cặn lắng đáy.', 'After plants burn, mineral ash remains; its potassium carbonate dissolves in water while insoluble mud settles.') },
              { svg: figAlkaline, alt: altAlkaline,
                text: q('Kali cacbonat là muối nhưng dung dịch của nó có tính kiềm (pH 10–12), làm quỳ tím hoá xanh.', 'Potassium carbonate is a salt, yet its water solution is alkaline (pH 10–12) and turns purple litmus blue.') },
              { svg: figStarch, alt: altStarch,
                text: q('Trong môi trường kiềm, lớp chất đạm bọc quanh hạt tinh bột bớt đi, giúp nước thấm vào hạt dễ hơn.', 'In an alkaline bath, the protein coat around starch granules thins out, letting water enter each grain easily.') },
              { svg: figPigment, alt: q('Bên trái là miếng nếp trắng đục kèm lá xanh; mũi tên sang bên phải là miếng bánh vàng trong.', 'On the left, opaque white rice and green leaves; an arrow leads to a clear golden cake on the right.'),
                text: q('Chất màu tự nhiên vốn rất nhạt trong gạo và lá gói sẽ hiện sắc vàng rõ khi gặp chất kiềm.', 'Faint natural pigments already in the rice and wrapping leaves turn clearly yellow when they meet alkali.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8ah-c1', 'explain',
              q('Giả sử hai bát gạo nếp ngâm nước lã và nước tro trong, rửa rồi luộc như nhau. Bát đầu trắng đục còn hạt, bát sau trong vàng liền khối. Vì sao?',
                'Suppose two bowls of sticky rice soak in plain water and clear ash water, then boil alike. One stays white with grains; the other turns clear golden and smooth. Why?'),
              [
                [q('Bột tro li ti còn sót lại bám đều làm hạt gạo dính chặt và nhuộm vàng', 'Tiny leftover ash specks coat the rice, gluing grains together and dyeing them yellow'),
                  q('Nước tro đã lọc trong suốt, không còn bụi tro. Vậy màu vàng có thể đến từ bột tro không?', 'The ash water was filtered clear with no ash dust left. Could ash specks cause the colour?')],
                [q('Chất kiềm bớt lớp đạm giúp hạt nở quyện trong, đồng thời làm chất màu hoá vàng', 'Alkali strips protein so starch swells clear and fuses, while turning pigments yellow'),
                  q('Chất kiềm vừa giúp hạt tinh bột hút nước nở quyện thành khối trong, vừa làm chất màu sẵn có hiện vàng.', 'Alkali helps starch take in water to merge clear while making existing pigments turn yellow.'), true],
                [q('Nước tro sôi nóng hơn nước lã rất nhiều nên tự làm chín nhừ toàn bộ hạt gạo', 'Ash water boils far hotter than plain water, turning every rice grain into mush'),
                  q('Cả hai bát đều rửa sạch rồi luộc cùng nồi nước sôi. Nhiệt độ luộc đâu có khác nhau.', 'Both bowls were rinsed and boiled the same way, so boiling temperature did not differ.')],
                [q('Nước lã rửa trôi hết nhựa dẻo của gạo nếp, còn nước tro giữ nguyên vỏ cứng hạt', 'Plain water washes away sticky starch, while ash water preserves the hard grain coat'),
                  q('Nếu vỏ hạt giữ nguyên cứng chắc thì khi luộc lên, các hạt có tan quyện liền khối được không?', 'If the outer grain stayed hard and intact, could the boiled grains merge into one smooth mass?')]
              ],
              q('Nước tro có tính kiềm lấy bớt lớp chất đạm bọc quanh hạt tinh bột để nước thấm dễ hơn, nên khi luộc hạt nở quyện thành khối trong dẻo. Đồng thời chất kiềm làm chất màu tự nhiên sẵn có hiện sắc vàng.',
                'Alkaline ash water reduces the protein layer around starch granules so water enters easily, letting boiled grains swell into a clear chewy mass while turning natural pigments yellow.'),
              { svg: figC1, alt: q('Ba khung trung tính: miếng nếp trắng còn hạt, miếng bánh trong vàng liền khối và khung dấu hỏi.', 'Three neutral frames: opaque white rice with grains, a smooth clear golden cake, and a question mark box.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Nước tro trong veo thì chẳng khác nước lã”? Không. Chất kiềm đã tan nên mắt không thấy, vẫn có thể làm rát da.', '“Clear ash water is no different from plain water”? No. Dissolved alkali is unseen yet can still irritate skin.') },
          {
            type: 'chain',
            title: q('Thêm vôi và giữ độ kiềm vừa đủ', 'Adding limewater and keeping alkali balanced'),
            items: [
              { svg: figLime, alt: q('Hai cốc nước tro và nước vôi gộp thành cốc có cặn trắng dưới đáy và KOH ở trên, kèm phương trình K₂CO₃ + Ca(OH)₂ → CaCO₃ + 2KOH.', 'Ash water and limewater combine to form white sediment below and KOH above, with K₂CO₃ + Ca(OH)₂ → CaCO₃ + 2KOH.'),
                text: q('Thêm nước vôi trong có phản ứng: K₂CO₃ + Ca(OH)₂ → CaCO₃ + 2KOH; CaCO₃ không tan, KOH kiềm mạnh hơn.', 'Adding limewater gives K₂CO₃ + Ca(OH)₂ → CaCO₃ + 2KOH; CaCO₃ stays solid while KOH is a stronger alkali.') },
              { svg: figBalance, alt: q('Bên trái chậu nước kiềm quá mạnh có dấu gạch chéo đỏ; bên phải chậu kiềm vừa độ có dấu tích xanh.', 'On the left an overly strong alkali tub has a red cross; on the right a balanced tub has a green check.'),
                text: q('Độ kiềm cần vừa phải: quá mạnh thì hạt nát, bánh nồng đắng; quá yếu thì bánh sượng đục.', 'Alkali must stay balanced: too strong makes grains crumble and taste harsh; too weak leaves cakes cloudy and firm.') },
              { svg: figRinse, alt: altRinse,
                text: q('Ngâm vài giờ tới một đêm tuỳ làng, di hạt gạo vỡ vụn là được, rồi rửa nhiều lần cho bớt kiềm.', 'Soaking takes hours to overnight until grains crush easily, followed by repeated rinses to remove extra alkali.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8ah-c2', 'real-world',
              q('Giả sử mẻ nước tro vừa gạn đo được pH 13, thả thử vài hạt gạo thì thấy nát ngay. Con nên khuyên làm gì trước khi ngâm cả mẻ gạo?',
                'Suppose fresh ash water reads pH 13, and a few test grains crumble right away. What should you advise before soaking the whole batch?'),
              [
                [q('Pha thêm nước sạch, đo lại pH rồi thử lại vài hạt nếp', 'Mix in clean water, recheck pH, and test a few grains'),
                  q('Hạ độ kiềm về mức vừa rồi đo và thử hạt trước giúp tránh hỏng cả mẻ gạo.', 'Lowering the alkalinity, rechecking, and testing grains protects the whole batch.'), true],
                [q('Cho thêm nhiều nước vôi trong để lắng hết chất gây nát gạo', 'Add extra limewater to settle out whatever breaks the grains'),
                  q('Nước vôi trong tác dụng với kali cacbonat làm nước tro yếu kiềm đi hay mạnh kiềm hơn?', 'Does adding limewater to potassium carbonate make ash water weaker or even more alkaline?')],
                [q('Ngâm luôn cả mẻ nhưng rửa ít đi cho hạt đỡ nát', 'Soak it all now, then rinse less so grains hold'),
                  q('Rửa ít đi làm lượng kiềm dư trong gạo giảm bớt hay còn lại nhiều hơn khi ăn?', 'If you rinse fewer times, will less or more leftover alkali stay inside the cake?')],
                [q('Đun sôi thật kĩ nồi nước tro cho chất kiềm bay hơi bớt đi', 'Boil the ash water hard so the dissolved alkali evaporates away'),
                  q('Khi nước bay hơi lúc đun sôi, chất kiềm tan ở lại trong nồi nên nước loãng ra hay đặc thêm?', 'When water boils off, the dissolved alkali stays behind—does the water get weaker or stronger?')]
              ],
              q('Nước tro pH 13 có tính kiềm quá mạnh làm nát gạo và nồng bánh. Cần pha thêm nước sạch để giảm độ kiềm về mức vừa, đo lại pH rồi thử lại vài hạt gạo trước khi ngâm cả mẻ.',
                'Ash water at pH 13 is too strongly alkaline, breaking grains and turning cakes harsh. Mix in clean water to bring alkalinity down, measure pH again, and retest a few grains first.'),
              { svg: figC2, alt: q('Cốc nước tro ghi pH 13 chỉ mũi tên sang ô dấu hỏi hỏi cách xử lí trước khi ngâm cả mẻ.', 'A beaker of pH 13 ash water points to a question mark box asking what to do before soaking the batch.') })
          },
          {
            type: 'chain',
            title: q('Bánh gio làng nghề và giữ an toàn', 'Traditional ash cakes and staying safe'),
            items: [
              { svg: figVillage, alt: q('Bó lá và rơm khô dẫn tới miếng bánh gio vàng trong đặt cạnh bát mật mía nâu.', 'Dry straw and leaves lead to a golden ash cake beside a bowl of dark cane molasses.'),
                text: q('Bánh gio dùng tro rơm nếp, dền gai, vỏ bưởi hay cây vừng, chấm mật mía dịp Tết Đoan Ngọ.', 'Makers burn rice straw, amaranth, pomelo peel or sesame stalks for Doan Ngo ash cakes with cane molasses.') },
              { svg: figSafeKeep, alt: q('Chậu nhôm sủi bọt có dấu gạch chéo đỏ bên trái; chậu sành có dấu tích xanh bên phải.', 'A bubbling aluminium tub with a red cross on the left; a ceramic tub with a green check on the right.'),
                text: q('Kali cacbonat sạch cũng làm gạo hoá vàng. Nước tro ăn mòn nhôm, kẽm nên đựng đồ sành, sứ, nhựa.', 'Clean potassium carbonate also turns rice yellow; ash water corrodes aluminium and zinc, so store it in ceramic or plastic.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Làng Đắc Sở (Hà Nội), Đa Mai (Bắc Giang cũ), Quảng Yên (Quảng Ninh) và vùng Bắc Kạn cũ đều có tiếng về bánh gio.', 'Dac So (Hanoi), Da Mai (former Bac Giang), Quang Yen (Quang Ninh) and the former Bac Kan area are all known for ash cakes.') },
          { type: 'callout', kind: 'myth', text: q('“Ngâm càng lâu, pH càng cao thì bánh càng ngon”? Không. Quá mạnh hay quá lâu làm hạt nát và bánh nồng đắng, còn rửa gạo là để xả kiềm.', '“Longer soaking and higher pH make better cakes”? No. Too strong or too long makes cakes mushy and harsh; rinsing washes away alkali.') },
          { type: 'callout', kind: 'model', text: q('Thời gian ngâm mỗi làng một khác, từ vài giờ tới một đêm. Mọi số liệu pH, bảng mẻ thử và phép tính khối lượng trong bài đều là giả sử.', 'Soaking time varies by village, from several hours to overnight. All pH figures, batch tables, and mass calculations here are made up.') },
          { type: 'callout', kind: 'warning', text: q('Nước tro đậm, tro tàu gây bỏng da, hỏng mắt; không tự pha, nếm. Dính da, mắt xả nhiều nước sạch, gọi người lớn; uống nhầm đi viện ngay.', 'Strong ash water and lye burn skin and eyes; never mix or taste. Rinse skin or eyes with plenty of clean water and tell an adult; if swallowed, go to hospital right away.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: tro hoà nước cho dung dịch kiềm làm quỳ xanh và bánh gio trong vàng; nhớ tính kiềm, trong vàng, rửa kĩ gạo và tránh bỏng.', 'Summary diagram: ash gives alkaline water turning litmus blue and clear golden cake; remember alkaline, clear gold, rinse well, avoid burns.') },
        keyPoints: [
          { svg: figAlkaline, alt: altAlkaline, text: q('Nước tro có tính kiềm (pH 10–12), làm quỳ tím hoá xanh.', 'Ash water is alkaline (pH 10–12) and turns purple litmus blue.') },
          { svg: figStarch, alt: altStarch, text: q('Chất kiềm bớt đạm quanh tinh bột và làm chất màu ngả vàng.', 'Alkali thins protein around starch and turns natural pigments yellow.') },
          { svg: figRinse, alt: altRinse, text: q('Ngâm vừa độ rồi rửa nhiều lần để xả kiềm dư, bánh đỡ nồng.', 'Soak just enough and rinse repeatedly so leftover alkali leaves no harshness.') },
          { svg: figSafety, alt: altSafety, text: q('Nước tro đậm gây bỏng da, hỏng mắt; không tự pha, không nếm.', 'Strong ash water burns skin and eyes; never mix or taste it.') }
        ],
        links: [
          { lesson: 'c8-acids-bases', note: q('Nước tro có tính kiềm (pH trên 7), làm quỳ tím hoá xanh như các dung dịch base con đã học.', 'Ash water is alkaline (pH above 7) and turns purple litmus blue like the bases you studied.') },
          { lesson: 'c8-salts', note: q('Kali cacbonat là một muối tan có thể phản ứng với nước vôi trong tạo kết tủa trắng CaCO₃.', 'Potassium carbonate is a soluble salt that reacts with limewater to form white solid CaCO₃.') }
        ]
      },
      practice: {
        questions: [
          mc('c8ah-p1', 'connect',
            q('Nối với bài Acid, base và thang pH. Bốn cốc chất lỏng trong suốt A, B, C, D được thử bằng giấy quỳ tím như hình. Cốc nào có thể là nước tro đã lọc?',
              'Link to Acids, Bases, and pH. Four clear liquids A, B, C, D are tested with purple litmus as shown. Which cup could be filtered ash water?'),
            [
              [q('Cốc A vì quỳ tím chuyển sang màu đỏ đậm rõ rệt nhất', 'Cup A because purple litmus turned the deepest red'),
                q('Trong bài Acid, base, dung dịch làm quỳ tím hoá đỏ thuộc nhóm acid hay nhóm kiềm?', 'In the Acids and Bases lesson, does a liquid turning litmus red belong to acids or alkalis?')],
              [q('Cốc B vì nước tro lọc trong nên giữ nguyên màu tím', 'Cup B because clear filtered ash water keeps litmus purple'),
                q('Nước tro tuy trong suốt nhưng vẫn chứa chất kiềm tan. Quỳ tím gặp kiềm có giữ màu tím không?', 'Though clear, ash water still holds dissolved alkali. Does purple litmus stay purple in alkali?')],
              [q('Cốc C vì quỳ tím hoá xanh, khớp với dung dịch kiềm', 'Cup C because litmus turned blue, matching an alkali'),
                q('Nước tro đã lọc có tính kiềm nên làm giấy quỳ tím chuyển sang màu xanh.', 'Filtered ash water is alkaline, so it turns purple litmus paper blue.'), true],
              [q('Cốc D vì quỳ hoá đỏ nhạt giống tính kiềm vừa phải', 'Cup D because pale red litmus matches mild alkalinity'),
                q('Màu đỏ nhạt trên giấy quỳ tím báo hiệu môi trường acid yếu hay báo hiệu chất kiềm?', 'Does pale red on purple litmus point to a weak acid or to an alkali?')]
            ],
            q('Nước tro chứa kali cacbonat tan tạo tính kiềm (pH 10–12) nên làm quỳ tím hoá xanh. Cốc A và D là acid (quỳ đỏ), cốc B trung tính (quỳ tím). Chỉ cốc C có thể là nước tro.',
              'Ash water holds dissolved potassium carbonate with alkaline pH 10–12, turning purple litmus blue. Cups A and D are acidic (red) and B is neutral (purple). Only Cup C could be ash water.'),
            { svg: figP1, alt: q('Bốn khung trung tính vẽ bốn cốc trong suốt: A quỳ đỏ đậm, B quỳ giữ tím, C quỳ hoá xanh, D quỳ đỏ nhạt.', 'Four neutral boxes showing clear cups: A deep red litmus, B purple litmus, C blue litmus, D pale red litmus.') }),
          mc('c8ah-p2', 'find-error',
            q('Thấy bánh gio vàng óng, bạn Vy nói: “Bánh vàng là do bột tro bám vào gạo nhuộm màu.” Bạn Vy nhầm ở điểm nào?',
              'Seeing a golden ash cake, Vy says: “The cake turns yellow because ash powder sticks to the rice and dyes it.” Where is Vy wrong?'),
            [
              [q('Bánh chỉ vàng nhờ mật mía đổ sẵn vào trong nồi lúc luộc gạo nếp', 'The cake turns yellow only from cane molasses poured into the boiling pot'),
                q('Mật mía chỉ chấm khi ăn bánh đã chín; cắt ra trước lúc chấm, bánh gio đã vàng sẵn chưa?', 'Molasses is dipped after cooking; before dipping, is a freshly cut ash cake already golden?')],
              [q('Tro rơm màu xám nên bánh gio thật ra không bao giờ có màu vàng', 'Straw ash is grey, so a real ash cake never actually turns yellow'),
                q('Bánh gio ngoài đời có màu vàng trong như hổ phách thật đấy, chỉ là màu ấy không đến từ bụi tro.', 'Real ash cakes truly have a clear amber-yellow colour; it simply does not come from ash dust.')],
              [q('Lá gói bánh bị cháy xém dưới đáy nồi nên mới nhuộm vàng hạt gạo', 'The wrapping leaves scorch on the pot bottom and stain the rice yellow'),
                q('Bánh được luộc ngập nước nên lá không bị cháy xém, mà cả ruột giữa bánh vẫn vàng đều.', 'The cakes boil submerged in water so leaves do not scorch, yet the whole centre turns evenly yellow.')],
              [q('Nước tro đã gạn sạch bụi; kiềm làm chất màu sẵn có tự hiện vàng', 'Filtered ash water holds no dust; alkali turns existing pigments yellow'),
                q('Chính chất kiềm làm chất màu nhạt sẵn trong gạo và lá hiện vàng, nên dung dịch sạch cũng làm vàng.', 'Alkali makes faint pigments already in rice and leaves turn yellow, so even clean solutions do this.'), true]
            ],
            q('Nước tro đã lắng và gạn trong suốt không còn bột tro; ngay cả dung dịch kali cacbonat sạch cũng làm gạo hoá vàng. Sắc vàng đến từ các chất màu sẵn có trong gạo và lá gói khi gặp chất kiềm.',
              'Settled, decanted ash water has no ash powder left, and even pure potassium carbonate turns rice yellow. The golden colour comes from natural pigments in the rice and leaves reacting to alkali.'),
            { svg: figP2, alt: q('Ba khung trung tính: cốc nước tro lọc trong, miếng bánh gio vàng và ô dấu hỏi hỏi Vy sai ở đâu.', 'Three neutral frames: clear filtered ash water, a golden ash cake, and a question mark box asking where Vy is wrong.') }),
          mc('c8ah-p3', 'what-if',
            q('Nếu rót thêm ít nước vôi trong Ca(OH)₂ vào cốc nước tro đã lọc trong (chứa K₂CO₃) rồi khuấy nhẹ, con sẽ thấy gì và phần nước còn lại ra sao?',
              'If you pour a little clear limewater Ca(OH)₂ into clear filtered ash water (containing K₂CO₃) and stir gently, what do you see and how does the remaining liquid change?'),
            [
              [q('Cốc vẫn trong veo như cũ và phần nước mất hẳn tính kiềm', 'The cup stays clear as before and loses all alkalinity'),
                q('Con xem lại phương trình K₂CO₃ + Ca(OH)₂ → CaCO₃ + 2KOH: CaCO₃ có tan trong nước không?', 'Check the equation K₂CO₃ + Ca(OH)₂ → CaCO₃ + 2KOH: does CaCO₃ dissolve in water?')],
              [q('Có vẩn trắng CaCO₃ lắng xuống, phần nước trên kiềm mạnh hơn', 'White CaCO₃ settles out and the liquid above gets more alkaline'),
                q('Phản ứng sinh CaCO₃ không tan làm đục trắng và KOH tan khiến phần nước còn lại kiềm mạnh hơn.', 'The reaction forms insoluble white CaCO₃ and soluble KOH, making the remaining water more alkaline.'), true],
              [q('Sủi bọt khí mạnh liên tục và phần nước chuyển sang tính acid', 'Strong gas bubbles rise continuously and the liquid turns acidic'),
                q('Muối carbonate chỉ sủi khí CO₂ khi gặp acid. Nước vôi trong là acid hay là dung dịch base?', 'Carbonates fizz with CO₂ only when they meet acids. Is limewater an acid or a base?')],
              [q('Xuất hiện lớp màu vàng đậm nổi lên còn đáy cốc sạch không cặn', 'A dark yellow layer floats on top while the bottom stays dust-free'),
                q('CaCO₃ là chất rắn màu gì và có tan trong nước hay lắng xuống đáy cốc?', 'What colour is solid CaCO₃, and does it stay dissolved or settle at the bottom?')]
            ],
            q('Theo phản ứng K₂CO₃ + Ca(OH)₂ → CaCO₃ + 2KOH, chất rắn trắng CaCO₃ không tan lắng xuống đáy, còn KOH tan trong nước là kiềm mạnh nên phần nước gạn phía trên có tính kiềm mạnh hơn.',
              'From K₂CO₃ + Ca(OH)₂ → CaCO₃ + 2KOH, insoluble white CaCO₃ settles at the bottom while dissolved KOH is a strong alkali, making the clear liquid above more strongly alkaline.'),
            { svg: figP3, alt: q('Cốc chứa dung dịch K₂CO₃ có mũi tên nhỏ thêm Ca(OH)₂ chỉ sang ô dấu hỏi.', 'A beaker of K₂CO₃ solution has an arrow adding Ca(OH)₂ pointing to a question mark box.') }),
          {
            id: 'c8ah-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử cần pha 6 kg nước tro chứa 4% khối lượng kali cacbonat. Tro khô có 10% khối lượng kali cacbonat, và chỉ 80% phần đó tan vào nước. Cần bao nhiêu kg tro khô?',
              'Suppose you need 6 kg of ash water that is 4% potassium carbonate by mass. Dry ash has 10% potassium carbonate, and only 80% of it dissolves. How many kg of dry ash are needed?'),
            figure: { svg: figP4, alt: q('Cốc nước tro ghi cần 6 kg và 4%; đống tro ghi 10% và tan 80%; bên dưới hỏi cần bao nhiêu kg tro khô.', 'An ash-water beaker labelled 6 kg and 4%; an ash pile labelled 10% and 80% soluble; below asks how many kg of dry ash are needed.') },
            answer: 3, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 2.4, feedback: q('2,4 kg là lượng tro nếu toàn bộ kali cacbonat đều tan hết. Chỉ có 80% tan được, vậy cần nhiều hay ít tro hơn?', '2.4 kg assumes all potassium carbonate dissolves. Since only 80% dissolves, do you need more or less ash?') },
              { value: 1.92, feedback: q('Con đã nhân với 80% thay vì chia nên lượng tro lại giảm đi. Có phần không tan được thì phải lấy thêm tro chứ?', 'You multiplied by 80% instead of dividing, making the ash mass smaller. With an undissolved loss, shouldn’t you need more ash?') },
              { value: 0.3, feedback: q('0,3 kg mới là khối lượng kali cacbonat phải có trong tro. Tro chỉ chứa 10% chất này, vậy cần bao nhiêu kg tro?', '0.3 kg is only the potassium carbonate inside the ash. Since ash is just 10% of that salt, how many kg of ash is that?') }
            ],
            wrongFeedback: q('Con đã tính lượng kali cacbonat cần trong nước, rồi tính ngược qua phần tan được và tỉ lệ trong tro khô chưa?', 'Have you found the potassium carbonate needed in water, then worked backward through the dissolved share and ash share?'),
            hint: q('Nếu một phần kali cacbonat trong tro không tan vào nước, lượng có sẵn trong tro phải lớn hơn hay nhỏ hơn lượng thu được?', 'If part of the potassium carbonate in ash fails to dissolve, must the dry ash start with more or less than what enters the water?'),
            explain: q('Lượng kali cacbonat cần trong nước là 6 · 0,04 = 0,24 kg. Vì chỉ 80% tan được, lượng cần có trong tro là 0,24 : 0,8 = 0,3 kg. Tro chứa 10% chất này nên cần 0,3 : 0,1 = 3 kg tro khô.',
              'Potassium carbonate needed in water is 6 · 0.04 = 0.24 kg. Since only 80% dissolves, dry ash must hold 0.24 / 0.8 = 0.3 kg. At 10% content, dry ash needed is 0.3 / 0.1 = 3 kg.')
          },
          {
            id: 'c8ah-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm bước chuẩn bị gạo nếp làm bánh gio theo đúng thứ tự từ nguyên liệu thực vật tới gạo sẵn sàng gói lá.',
              'Put these five steps for preparing sticky rice for ash cakes in order, from dry plant material to rice ready to wrap.'),
            figure: { svg: figP5, alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối mũi tên, phía trên ô 1 là đống tro và trên ô 5 là miếng bánh gio vàng.', 'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows, with an ash pile above box 1 and a golden cake above box 5.') },
            items: [
              { text: q('Đốt rơm nếp và thân cây khô tới khi cháy hết thành tro', 'Burn dry sticky-rice straw and plant stalks until ash remains') },
              { text: q('Hoà phần tro thu được vào chậu nước sạch rồi khuấy đều', 'Stir the collected ash thoroughly into a basin of clean water') },
              { text: q('Để chậu nước tro lắng cặn đáy rồi gạn lấy phần nước trong', 'Let the ash mud settle to the bottom and decant the clear water') },
              { text: q('Ngâm gạo nếp trong phần nước trong đã gạn vài giờ tới một đêm', 'Soak sticky rice in the decanted clear water for hours to overnight') },
              { text: q('Xả và rửa gạo đã ngâm nhiều lần bằng nước sạch cho bớt kiềm', 'Rinse the soaked rice repeatedly with clean water to reduce alkali') }
            ],
            wrongFeedback: q('Con kiểm từng cặp bước: bước đứng trước đã tạo ra thứ mà bước sau cần dùng chưa?', 'Check each pair of steps: does the earlier step produce what the next step needs?'),
            hint: q('Chưa đốt cây thì đã có tro để hoà nước chưa, và chưa gạn nước trong thì đã có nước để ngâm gạo chưa?', 'Before burning plants do you have ash to mix, and before decanting do you have clear water for soaking?'),
            explain: q('Phải đốt rơm cây khô thành tro rồi mới hoà vào nước. Để lắng cặn rồi gạn lấy phần trong xong mới ngâm gạo nếp, và ngâm xong mới rửa gạo nhiều lần cho bớt kiềm trước khi gói.',
              'Dry plants must burn to ash before stirring into water. Only after settling and decanting clear water can you soak the rice, and only after soaking do you rinse away excess alkali.')
          },
          mc('c8ah-p6', 'real-world',
            q('Bảng ghi bốn mẻ bánh gio giả sử theo pH nước ngâm, số giờ ngâm, số lần rửa và kết quả. So hai mẻ nào để biết chắc rửa kĩ giúp bánh bớt nồng?',
              'The table shows four made-up ash-cake batches by soak pH, hours soaked, rinses, and result. Which two batches prove that thorough rinsing reduces harshness?'),
            [
              [q('Mẻ A và mẻ B vì giữ nguyên pH và giờ ngâm, chỉ khác số lần rửa', 'Batches A and B since pH and hours match, differing only in rinses'),
                q('Giữ cùng pH 11 và 10 giờ ngâm nên sự khác biệt vị bánh chỉ đến từ số lần rửa.', 'Keeping pH 11 and 10 hours equal isolates rinsing as the sole cause of the milder taste.'), true],
              [q('Mẻ A và mẻ C vì mẻ A nồng còn mẻ C không nồng sau khi luộc', 'Batches A and C since A tastes harsh while C is not harsh after boiling'),
                q('Con nhìn lại bảng xem mẻ A và mẻ C đang khác nhau mấy yếu tố cùng một lúc?', 'Look back at the table: how many factors differ at the same time between A and C?')],
              [q('Mẻ B và mẻ D vì cả hai mẻ cùng được rửa 4 lần ở pH 11', 'Batches B and D since both batches were rinsed 4 times at pH 11'),
                q('Mẻ B và D có cùng số lần rửa, chỉ khác giờ ngâm. So hai mẻ ấy cho biết điều gì?', 'Batches B and D share the same rinse count and differ only in hours. What does comparing them test?')],
              [q('Mẻ A và mẻ D vì hai mẻ đều hỏng nên dễ nhận ra lỗi khi làm bánh', 'Batches A and D since both batches turned out with poor cake texture'),
                q('Mẻ A và D khác nhau cả số giờ ngâm lẫn số lần rửa, lại không có mẻ đạt để đối chiếu.', 'Batches A and D differ in both hours and rinses, and neither turned out well for comparison.')]
            ],
            q('Muốn kiểm tra riêng ảnh hưởng của số lần rửa, phải giữ nguyên pH và số giờ ngâm. Mẻ A (rửa 1 lần: nồng) và mẻ B (rửa 4 lần: ngon) đều ở pH 11 và ngâm 10 giờ, chỉ khác số lần rửa.',
              'To isolate rinsing, pH and soak time must stay equal. Batch A (1 rinse: harsh) and Batch B (4 rinses: good) both used pH 11 for 10 hours, differing only in rinses.'),
            { svg: figP6, alt: q('Bảng bốn mẻ bánh: A pH 11, 10 giờ, rửa 1 lần, nồng; B pH 11, 10 giờ, rửa 4 lần, ngon; C pH 9, 10 giờ, rửa 4 lần, đục; D pH 11, 2 giờ, rửa 4 lần, sượng.', 'Table of four batches: A pH 11, 10 h, 1 wash, harsh; B pH 11, 10 h, 4 washes, good; C pH 9, 10 h, 4 washes, cloudy; D pH 11, 2 h, 4 washes, firm.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế quanh nước tro và nghề làm bánh gio. Các tình huống và tên người đều là giả sử.',
          'Three real-life situations around ash water and making ash cakes. All situations and names are made up.'),
        questions: [
          mc('c8ah-a1', 'real-world',
            q('Nước tro đã gạn trong vắt như nước trà loãng. Vì sao người làm bánh vẫn phải đeo găng tay khi ngâm và đảo gạo trong chậu nước tro?',
              'Decanted ash water looks clear like weak tea. Why do cake makers still wear gloves when soaking and stirring rice in the ash-water tub?'),
            [
              [q('Để hạt gạo nếp không bị đổi màu vàng do dính mồ hôi từ tay người', 'So sticky rice grains do not turn yellow from sweat on bare hands'),
                q('Màu vàng của bánh gio đến từ chất màu gặp kiềm, đâu phải do mồ hôi tay làm đổi màu.', 'The golden colour comes from natural pigments meeting alkali, not from sweat on hands.')],
              [q('Vì trong nước tro còn đầy mảnh tro cứng sắc nhọn dễ cứa đứt da tay', 'Because ash water stays full of sharp solid ash bits that cut skin'),
                q('Nước tro đã lắng và gạn trong suốt rồi. Thứ gây hại cho da đang ở dạng hạt rắn hay đã tan?', 'The ash water was settled and decanted clear. Is what harms skin solid pieces or dissolved?')],
              [q('Vì chất kiềm tan không màu trong nước vẫn làm khô rát, bỏng da tay', 'Because dissolved alkali in the water still dries and burns skin'),
                q('Dung dịch có tính kiềm pH cao gây kích ứng và bỏng da dù nhìn ngoài trong suốt.', 'An alkaline solution with high pH irritates and burns skin even when it looks clear.'), true],
              [q('Vì nước tro rất nóng suốt thời gian ngâm gạo từ tối tới sáng hôm sau', 'Because ash water stays boiling hot while rice soaks overnight'),
                q('Gạo nếp được ngâm trong nước tro ở nhiệt độ thường suốt nhiều giờ chứ không phải nước sôi.', 'Sticky rice soaks in ash water at room temperature for hours rather than boiling water.')]
            ],
            q('Dù trong suốt như nước trà loãng, nước tro vẫn chứa chất kiềm đã hoà tan ở pH cao, dễ làm khô rát và bỏng da khi tiếp xúc lâu. Người lớn cần đeo găng tay; nếu dính da thì xả ngay thật nhiều nước sạch.',
              'Even when clear like weak tea, ash water holds dissolved high-pH alkali that dries and burns skin on contact. Adults wear gloves; if any touches skin, rinse right away with plenty of clean water.'),
            { svg: figA1, alt: q('Ba khung trung tính: cốc nước tro trong như trà loãng, đôi găng tay trên chậu gạo và ô dấu hỏi.', 'Three neutral frames: a clear tea-like cup of ash water, gloves over a soaking tub, and a question mark box.') }),
          mc('c8ah-a2', 'real-world',
            q('Trên bàn bếp nhà có em nhỏ đang đặt một chai nước ngọt cũ đựng nước tro tàu mua về, không hề dán nhãn. Con nên xử lí thế nào?',
              'On a kitchen table near a young child sits an old soft-drink bottle holding bought lye water with no label. What should you do?'),
            [
              [q('Mở nắp ngửi sát miệng chai hoặc chấm nếm thử xem có đúng nước tro tàu không', 'Open the cap to sniff closely or dab a drop to check if it is lye water'),
                q('Nước tro tàu gây bỏng rất mạnh; không bao giờ mở nắp ngửi sát hay nếm thử chất lạ.', 'Lye water causes severe burns; never open an unlabelled bottle to sniff closely or taste it.')],
              [q('Đổ ngay một cốc giấm vào chai đó để trung hoà hết tính kiềm cho an toàn', 'Pour a cup of vinegar straight into the bottle to neutralise the alkali safely'),
                q('Tự ý trộn hoá chất trong chai nhỏ có thể sinh nhiệt và bắn tung toé vào mặt, vào mắt.', 'Mixing chemicals yourself inside a bottle can generate heat and splash into your face and eyes.')],
              [q('Cứ để nguyên chai trên bàn bếp rồi dặn miệng em nhỏ đừng uống chai đó', 'Leave the bottle on the kitchen table and simply tell the child not to drink it'),
                q('Em nhỏ rất dễ quên lời dặn và tưởng nhầm chai nước ngọt quen thuộc là đồ uống.', 'A young child can easily forget a spoken reminder and mistake a familiar soda bottle for a drink.')],
              [q('Không đụng nắp, báo người lớn sang bình có nhãn, nắp chặt, cất cao khoá lại', 'Keep hands off, tell an adult to move it to a labelled locked bottle up high'),
                q('Đựng đúng bình có nhãn rõ ràng và cất cao có khoá giúp tránh hẳn nguy cơ uống nhầm.', 'A proper labelled bottle locked up high removes the danger of anyone drinking it by mistake.'), true]
            ],
            q('Nước tro tàu ăn mòn rất mạnh và cực kì nguy hiểm nếu uống nhầm. Không bao giờ đựng trong chai nước uống; con không đụng nắp mà báo người lớn chuyển sang bình có nhãn rõ, nắp chặt, để chỗ cao khoá lại.',
              'Lye water is strongly corrosive and dangerous if swallowed. Never store chemicals in drink bottles; do not touch the cap—tell an adult to transfer it to a labelled, tightly closed bottle locked up high.'),
            { svg: figA2, alt: q('Chai nước ngọt cũ không nhãn đặt trên mặt bàn chỉ mũi tên sang ô dấu hỏi hỏi cách xử lí.', 'An unlabelled soft-drink bottle on a table points to a question mark box asking how to handle it.') }),
          {
            id: 'c8ah-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn Minh nói: “Cây cháy hết rồi thì tro chỉ là bụi đất, hoà vào nước chẳng có chất gì đâu.” Con trả lời Minh thế nào và nêu một phép thử?',
              'Minh says: “Once plants burn away, ash is just dirt dust, so mixing it in water gives nothing.” How do you reply and suggest one simple test?'),
            figure: { svg: figA3, alt: q('Đống tro chỉ mũi tên sang cốc nước tro có cặn lắng đáy và ô dấu hỏi hỏi cách thử.', 'An ash pile points to a beaker of ash water with settled mud and a question mark box asking how to test.') },
            points: [
              q('Tro là phần khoáng còn lại của cây, gồm cả chất tan như kali cacbonat và cặn không tan.', 'Ash is plant minerals, holding both soluble potassium carbonate and insoluble sediment.'),
              q('Hoà tro vào nước rồi gạn trong được dung dịch có tính kiềm, không phải nước lã.', 'Mixing ash with water and decanting gives an alkaline solution, not plain water.'),
              q('Phép thử: nhúng giấy quỳ tím vào nước tro đã gạn, giấy hoá xanh (nước lã giữ tím).', 'Test: dip purple litmus in clear ash water; it turns blue, unlike plain water.')
            ],
            model: q('Minh ơi, tro không phải bụi đất đâu, đó là phần khoáng còn lại của cây. Hoà tro vào nước, để lắng rồi gạn thì vẫn có kali cacbonat tan ra, tạo nước có tính kiềm. Nhúng thử giấy quỳ tím vào phần nước trong ấy sẽ thấy giấy hoá xanh, còn nước lã thì vẫn giữ nguyên màu tím.',
              'Minh, ash is not dirt—it is the mineral part left from plants. Mix ash in water, let it settle, and decant: potassium carbonate dissolves and makes it alkaline. Dip purple litmus into that clear water and it turns blue, while plain water stays purple.'),
            explain: q('Câu trả lời tốt giải thích được tro là phần khoáng có chất tan tạo tính kiềm (kali cacbonat) và nêu được phép thử bằng giấy quỳ tím hoá xanh, đối chiếu với nước lã.',
              'A strong answer explains that ash holds soluble alkaline minerals (potassium carbonate) and proposes testing the decanted clear water with purple litmus, compared against plain water.')
          }
        ],
        mission: q('Ở nhà không dùng nước tro: cùng người lớn mua hoặc xem một chiếc bánh gio và một miếng xôi trắng. Con so độ trong, độ dính, xem còn thấy từng hạt gạo hay không, rồi giải thích khác biệt đó bằng một câu. Nếu không có bánh gio, con hỏi ông bà về cách làm bánh và ghi lại các bước.',
          'At home, without using ash water: with an adult, buy or inspect one ash cake and a piece of plain sticky rice. Compare how clear and sticky they are and whether grains still show, then explain the difference in one sentence. If no ash cake is available, ask grandparents how it is made and note the steps.')
      },
      review: {
        cards: [
          { id: 'c8ah-r1', front: q('Vì sao nước tro đã gạn trong lại có tính kiềm?', 'Why is clear decanted ash water alkaline?'),
            back: q('Tro thực vật chứa muối kali cacbonat tan được vào nước, tạo dung dịch có tính kiềm (pH thường 10–12) làm quỳ tím hoá xanh; phần không tan lắng xuống đáy.', 'Plant ash holds soluble potassium carbonate salt, making an alkaline solution (often pH 10–12) that turns purple litmus blue while insoluble bits settle.') },
          { id: 'c8ah-r2', front: q('Vì sao ngâm gạo nếp trong nước tro rồi luộc lại cho bánh gio trong, dẻo và vàng?', 'Why does soaking sticky rice in ash water make cooked ash cake clear, chewy, and golden?'),
            back: q('Chất kiềm lấy bớt lớp chất đạm bọc quanh hạt tinh bột giúp nước thấm dễ hơn nên hạt nở quyện trong dẻo; đồng thời chất màu sẵn trong gạo và lá gặp kiềm thì hiện vàng.', 'Alkali thins protein around starch granules so water enters easily and grains swell clear and chewy, while natural pigments in rice and leaves turn yellow in alkali.') },
          { id: 'c8ah-r3', front: q('Cho thêm ít nước vôi trong vào nước tro gây phản ứng nào và làm nước đổi ra sao?', 'What reaction happens when limewater is added to ash water, and how does the water change?'),
            back: q('K₂CO₃ + Ca(OH)₂ → CaCO₃ + 2KOH. Xuất hiện cặn trắng CaCO₃ không tan, còn KOH tan lại làm dung dịch có tính kiềm mạnh hơn.', 'K₂CO₃ + Ca(OH)₂ → CaCO₃ + 2KOH. Insoluble white CaCO₃ settles out, while soluble KOH makes the remaining solution more alkaline.') },
          { id: 'c8ah-r4', front: q('Vì sao ngâm gạo nước tro xong phải rửa nhiều lần, và không nên ngâm quá lâu hay quá ngắn?', 'Why must soaked rice be rinsed repeatedly, and why avoid soaking too long or too briefly?'),
            back: q('Rửa nhiều lần để xả bớt chất kiềm dư, nếu không bánh nồng đắng. Ngâm quá lâu hoặc kiềm quá mạnh làm hạt nát và nồng; ngâm quá ngắn thì bánh sượng, đục.', 'Repeated rinsing removes extra alkali so the cake is not harsh or bitter. Too long or too strong makes it mushy and harsh; too brief leaves it firm and cloudy.') },
          { id: 'c8ah-r5', front: q('Cần nhớ nguyên tắc an toàn nào quanh nước tro đậm và nước tro tàu?', 'What safety rules must you remember around strong ash water and lye water?'),
            back: q('Nước tro đậm và nước tro tàu gây bỏng da, hỏng mắt, rất nguy hiểm nếu uống; không tự pha hay nếm, không đựng đồ nhôm, kẽm hay chai nước ngọt. Dính da, mắt xả thật nhiều nước sạch và báo người lớn; uống nhầm đưa đi viện ngay.', 'Strong ash water and lye burn skin and eyes and are dangerous if swallowed; never mix, taste, or store in aluminium, zinc, or drink bottles. Rinse skin or eyes with plenty of clean water and tell an adult; if swallowed, go to hospital at once.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
