/* Lesson: c8-tailpipe-water — Ống pô xe nhỏ nước buổi sáng: nước đó ở đâu ra? /
 * Water dripping from a car exhaust: where does it come from?:
 * Cảnh thật: sáng sớm trời se lạnh, chú Ba nổ máy chiếc xe hơi đậu ngoài sân. Con đứng trong hiên
 * thấy từ miệng ống pô nước nhỏ tong tong xuống nền gạch, đọng thành một vũng nhỏ. Bình xăng chú
 * mới đổ đầy, hôm qua trời cũng không mưa. Xăng là hỗn hợp nhiều chất, chủ yếu gồm hai nguyên tố
 * carbon và hydrogen. Trong máy xe, xăng cháy với oxygen lấy từ không khí — một phản ứng hoá học
 * tạo hai chất mới: khí carbon dioxide và nước. Máy rất nóng nên nước sinh ra ở dạng hơi; sáng sớm
 * ống pô còn lạnh nên hơi nước nguội, ngưng tụ thành giọt rồi chảy ra miệng ống. Số thật có nguồn:
 * đốt 1 kg xăng tạo khoảng 1,4 kg nước; xe hơi chạy xăng thải khoảng 93 g nước mỗi km. An toàn:
 * đứng xa phía sau xe đang nổ máy; ống pô nóng làm bỏng; khói xe có khí carbon monoxide không mùi,
 * rất độc, nên không bao giờ nổ máy trong nhà hay ga ra đóng kín (bài mở rộng của phần Phản ứng hoá
 * học và Bảo toàn khối lượng, KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Bộ Năng lượng Hoa Kỳ 2014, hồ sơ 14007,
 *   https://www.hydrogen.energy.gov/docs/hydrogenprogramlibraries/pdfs/14007_water_emissions_ldvs.pdf [trích]:
 *   2 845 g xăng với 9 975 g oxygen tạo 8 780 g carbon dioxide và 4 040 g nước (khoảng 1,4 kg nước
 *   cho 1 kg xăng); xe hơi chạy xăng thải khoảng 93 g nước mỗi km.
 * - Belmont và nhóm 2017, Environmental Research Letters,
 *   https://iopscience.iop.org/article/10.1088/1748-9326/aa8390 [trích]:
 *   tính theo thành phần xăng khác được khoảng 1,22 kg nước cho 1 kg xăng; nên bài dùng chữ "khoảng".
 * - EPA Hoa Kỳ, https://www.epa.gov/greenvehicles/greenhouse-gas-emissions-typical-passenger-vehicle [trích]:
 *   hydrogen trong xăng với oxygen thành nước, carbon với oxygen thành carbon dioxide; phần lớn khối
 *   lượng carbon dioxide đến từ oxygen của không khí.
 * - Sổ tay kĩ thuật TM 10-550, năm 1941, trên govinfo.gov [trích]:
 *   trời lạnh, hơi nước trong khí thải ngưng tụ một phần và thường làm gỉ bình giảm thanh.
 * - MaxAuto, https://www.youtube.com/watch?v=8w8GqEfkmUM [đọc trọn lời thoại, tiếng Việt]:
 *   xăng cháy sinh ra hơi nước và carbon dioxide nên ống pô nhỏ nước.
 * - car PROblems, https://www.youtube.com/watch?v=I1RL1VvLTLU [đọc gần trọn lời thoại, tiếng Anh]:
 *   vì sao sáng lạnh nhỏ nhiều hơn, khi nào là bình thường.
 *
 * Lưu ý số liệu và phạm vi: chỉ dùng từ vựng lớp 8 (phản ứng hoá học, biến đổi hoá học, chất tham gia,
 * chất sản phẩm, nguyên tố, oxygen, hydrogen, carbon dioxide, khối lượng, bảo toàn khối lượng, ngưng tụ,
 * hỗn hợp). Không dùng thuật ngữ ngoài cấp học. Mọi tình huống, bảng và số liệu trong câu hỏi (xe chạy
 * đường xa 1 giờ, đặt khay 10 phút 5 sáng liền, nồi inox bếp gas, bạn Tú, xe chạy hydrogen, 10 kg xăng
 * + 35 kg oxygen tạo 31 kg CO2 và 14 kg nước, bảng bốn loại ống pô A/B/C/D, hai xe 30 km và 1 km,
 * so sáng lạnh và trưa nóng, em nhỏ đòi hứng nước rửa tay) cùng các ca trò 1 đều là giả sử (ghi rõ). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-tailpipe-water/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, poly = D.poly,
    carSide = D.carSide, exhaustPipe = D.exhaustPipe, waterDrop = D.waterDrop,
    petrolDrop = D.petrolDrop, vapourDots = D.vapourDots, o2Pair = D.o2Pair,
    carbonDot = D.carbonDot, hydrogenDot = D.hydrogenDot, trayWater = D.trayWater;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    SLATE = '#64748b', AMBER = '#d97706', ORANGE = '#ea580c', PIPE = '#475569',
    DROP = '#7dd3fc', DROP_S = '#0284c7', MIST = '#e0f2fe', SURF = '#0284c7';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|km|m|phút|giờ|năm|câu|xe|triệu|sáng|trưa)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|km|m|min|minutes?|h|hours?|yr|years?|cases?|cars?|mornings?|noons?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || INK, w || 5); }

  /* ---------- hook figure: car pouring petrol -> tailpipe dripping water -> ? ---------- */
  var figHook = card(
    rect(16, 22, 162, 138, '#ffffff', SLATE, 2.2, 10) +
    carSide(102, 92, 0.85) +
    petrolDrop(148, 48, 8) +
    waterDrop(36, 114, 7) +
    go(186, 91, 222, 91, INK, 5) +
    rect(232, 22, 152, 138, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(308, 104, '?', RED, 36) +
    lab(100, 198, 'xăng → nước', 'petrol → water', BLUE) +
    lab(304, 198, 'nước đâu ra?', 'where from?', RED),
    240
  );

  /* ---------- learning chain 1 (BEFORE c1) ---------- */
  var figDawn = card(
    carSide(116, 96, 0.92) +
    waterDrop(44, 118, 8) + waterDrop(52, 136, 8) +
    go(186, 94, 226, 94, INK, 5) +
    exhaustPipe(242, 84, 78, 20) +
    waterDrop(330, 108, 9) + waterDrop(342, 128, 9) +
    lab(104, 198, 'sáng không mưa', 'dry morning', SLATE) +
    lab(300, 198, 'ống nhỏ giọt', 'pipe drips', DROP_S),
    240
  );

  var figPetrolCH = card(
    petrolDrop(92, 96, 26) +
    go(148, 96, 196, 96, INK, 5) +
    rect(212, 30, 168, 130, '#ffffff', SLATE, 2, 10) +
    carbonDot(264, 74, 11) + carbonDot(312, 104, 11) +
    hydrogenDot(246, 104, 8) + hydrogenDot(290, 62, 8) +
    hydrogenDot(338, 76, 8) + hydrogenDot(282, 128, 8) +
    lab(92, 198, 'giọt xăng', 'petrol drop', AMBER) +
    lab(296, 198, 'chứa C và H', 'holds C and H', INK),
    240
  );

  var figBurn = card(
    petrolDrop(46, 76, 14) +
    path('M76,76 H92 M84,68 V84', INK, 3, ' stroke-linecap="round"') +
    o2Pair(122, 76, 9) +
    go(158, 76, 204, 76, INK, 5) +
    carbonDot(252, 76, 9) + dot(234, 76, 7, RED, '#7f1d1d', 1.3) + dot(270, 76, 7, RED, '#7f1d1d', 1.3) +
    path('M292,76 H308 M300,68 V84', INK, 3, ' stroke-linecap="round"') +
    waterDrop(344, 76, 13) +
    lab(200, 146, 'xăng + O₂ → CO₂ + nước', 'petrol + O₂ → CO₂ + water', BLUE) +
    lab(200, 198, 'tạo hai chất mới', 'two new substances', INK),
    240
  );

  var figCondense = card(
    exhaustPipe(46, 90, 114, 24) +
    vapourDots(88, 90) +
    go(176, 90, 222, 90, INK, 5) +
    exhaustPipe(238, 90, 96, 24) +
    waterDrop(344, 114, 9) + waterDrop(354, 134, 9) +
    lab(104, 198, 'hơi nóng', 'hot vapour', ORANGE) +
    lab(300, 198, 'gặp ống lạnh', 'cold pipe drips', DROP_S),
    240
  );

  /* ---------- learning chain 2 (BEFORE c2): real numbers (exact layout!) + estimate ---------- */
  var figRealNum = card(
    lab(200, 26, 'Số thật có nguồn', 'Sourced real numbers', BLUE) +
    rect(14, 62, 372, 58, '#ffffff', SLATE, 2, 10) +
    lab(200, 86, '1 kg xăng → ~1,4 kg nước', '1 kg petrol → ~1.4 kg water', DROP_S) +
    rect(14, 132, 372, 58, '#ffffff', SLATE, 2, 10) +
    lab(200, 154, 'Xe xăng: ~93 g nước / km', 'Petrol car: ~93 g water / km', BLUE),
    208
  );

  var figBlend = card(
    petrolDrop(92, 94, 20) +
    path('M200,24 V156', '#cbd5e1', 2) +
    petrolDrop(300, 94, 20) +
    lab(92, 134, '~1,4 kg', '~1.4 kg', DROP_S) +
    lab(300, 134, '~1,22 kg', '~1.22 kg', BLUE) +
    lab(200, 198, 'ước tính theo loại xăng', 'varies by fuel blend', INK),
    240
  );

  /* ---------- learning chain 3 (AFTER c2): invisible gas + keep distance ---------- */
  var figGas = card(
    exhaustPipe(64, 92, 104, 24) +
    waterDrop(178, 118, 8) +
    vapourDots(224, 88) +
    rect(264, 42, 112, 98, '#fef2f2', RED, 2, 10) +
    same(320, 100, 'CO', RED, 30) +
    lab(118, 198, 'giọt thấy được', 'visible drops', DROP_S) +
    lab(316, 198, 'khí độc', 'toxic gas', RED),
    240
  );

  var figSafeDist = card(
    carSide(116, 94, 0.9) +
    path('M186,94 H324', RED, 3, ' stroke-dasharray="6 5"') +
    lab(256, 62, '≥ 3 m', '≥ 3 m', RED) +
    lab(200, 198, 'đứng xa ống pô', 'stay clear of pipe', RED),
    240
  );

  /* ---------- summary diagram ---------- */
  var figSummary = card(
    petrolDrop(46, 82, 14) +
    go(76, 82, 108, 82, INK, 4.5) +
    carSide(182, 86, 0.72) +
    go(238, 82, 272, 82, INK, 4.5) +
    waterDrop(316, 82, 14) +
    path('M20,136 H380', '#cbd5e1', 2) +
    path('M200,144 V268', '#cbd5e1', 2) +
    lab(100, 174, 'xăng có C, H', 'petrol has C, H', AMBER) +
    lab(300, 174, 'cháy với O₂', 'burns with O₂', RED) +
    lab(100, 234, 'gặp ống lạnh', 'hits cold pipe', DROP_S) +
    lab(300, 234, 'đứng xa xe', 'stay clear', RED),
    276
  );

  /* ---------- question figures (NO answers shown, neutral frames, single ?) ---------- */
  var figC1 = card(
    rect(18, 24, 160, 134, '#ffffff', SLATE, 2.2, 10) +
    carSide(102, 82, 0.8) +
    lab(102, 128, '1 giờ', '1 h', ORANGE) +
    go(188, 91, 226, 91, INK, 5) +
    rect(236, 24, 146, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(309, 104, '?', RED, 36) +
    lab(200, 198, 'chạy 1 giờ: sao ống khô?', '1 h drive: why dry?', INK),
    244
  );

  var figC2 = card(
    rect(12, 26, 120, 132, '#ffffff', SLATE, 2.2, 10) +
    exhaustPipe(24, 78, 70, 16) + trayWater(72, 136, 0) +
    rect(140, 26, 120, 132, '#ffffff', SLATE, 2.2, 10) +
    exhaustPipe(152, 78, 70, 16) + waterDrop(228, 96, 6) + trayWater(200, 136, 0.5) +
    rect(268, 26, 120, 132, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(328, 104, '?', RED, 36) +
    lab(200, 198, 'thử thế nào cho chắc?', 'how to test reliably?', BLUE),
    244
  );

  var figP1 = card(
    rect(18, 24, 160, 134, '#ffffff', SLATE, 2.2, 10) +
    rect(56, 56, 84, 52, '#e2e8f0', INK, 2, 6) +
    waterDrop(62, 82, 5) + waterDrop(134, 82, 5) +
    poly('72,126 84,110 96,126', '#3b82f6', BLUE, 1.4) +
    poly('100,126 112,110 124,126', '#3b82f6', BLUE, 1.4) +
    go(188, 91, 226, 91, INK, 5) +
    rect(236, 24, 146, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(309, 104, '?', RED, 36) +
    lab(200, 198, 'nước mờ nồi là chất gì?', 'what role is that water?', BLUE),
    244
  );

  var figP2 = card(
    rect(14, 24, 114, 134, '#ffffff', SLATE, 2.2, 10) +
    petrolDrop(71, 70, 15) + lab(71, 126, '2,0 kg', '2.0 kg', AMBER) +
    rect(142, 24, 114, 134, '#ffffff', SLATE, 2.2, 10) +
    waterDrop(199, 70, 15) + lab(199, 126, '2,8 kg', '2.8 kg', DROP_S) +
    rect(270, 24, 116, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(328, 104, '?', RED, 36) +
    lab(200, 198, 'bạn Tú nhầm ở đâu?', 'where is Tu wrong?', RED),
    244
  );

  var figP3 = card(
    rect(18, 24, 160, 134, '#ffffff', SLATE, 2.2, 10) +
    hydrogenDot(68, 86, 11) + hydrogenDot(94, 86, 11) +
    path('M114,86 H128 M121,79 V93', INK, 2.8) +
    o2Pair(150, 86, 9) +
    go(188, 91, 226, 91, INK, 5) +
    rect(236, 24, 146, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(309, 104, '?', RED, 36) +
    lab(200, 198, 'xe chạy hydrogen thải gì?', 'hydrogen car exhaust?', BLUE),
    244
  );

  var figP4 = card(
    rect(14, 18, 82, 124, '#f8fafc', SLATE, 2, 12) +
    petrolDrop(55, 62, 14) + o2Pair(55, 108, 9) +
    rect(106, 16, 280, 58, MIST, SURF, 2, 10) +
    lab(246, 40, 'xăng 10, O₂ 35 kg', 'fuel 10, O₂ 35 kg', INK) +
    rect(106, 84, 280, 58, '#f1f5f9', SLATE, 2, 10) +
    lab(246, 108, 'CO₂ 31, nước ? kg', 'CO₂ 31, water ? kg', DROP_S) +
    lab(200, 186, 'Tạo ra ? kg nước', 'Forms ? kg water', RED),
    232
  );

  var figP5 = card(
    rect(17, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(44, 108, '1', BLUE, 26) +
    go(74, 99, 92, 99, INK, 4) +
    rect(95, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(122, 108, '2', BLUE, 26) +
    go(152, 99, 170, 99, INK, 4) +
    rect(173, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(200, 108, '3', BLUE, 26) +
    go(230, 99, 248, 99, INK, 4) +
    rect(251, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(278, 108, '4', BLUE, 26) +
    go(308, 99, 326, 99, INK, 4) +
    rect(329, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(356, 108, '5', BLUE, 26),
    190
  );

  var figP6 = card(
    lab(200, 26, 'Bốn loại ống pô (giả sử)', 'Four exhausts (made up)', BLUE) +

    rect(10, 62, 76, 54, MIST, SLATE, 2, 6) + lab(48, 85, 'Loại', 'Type', INK) +
    rect(92, 62, 148, 54, MIST, SLATE, 2, 6) + lab(166, 85, 'Số năm', 'Years', INK) +
    rect(246, 62, 144, 54, MIST, SLATE, 2, 6) + lab(318, 85, 'Giá (tr)', 'Cost (M)', INK) +

    rect(10, 122, 76, 52, '#ffffff', SLATE, 2, 6, ' class="pipe-row"') + same(48, 156, 'A', INK, 22) +
    rect(92, 122, 148, 52, '#ffffff', SLATE, 2, 6) + same(166, 156, '2', INK, 22) +
    rect(246, 122, 144, 52, '#ffffff', SLATE, 2, 6) + lab(318, 144, '1,2', '1.2', INK) +

    rect(10, 180, 76, 52, '#ffffff', SLATE, 2, 6, ' class="pipe-row"') + same(48, 214, 'B', INK, 22) +
    rect(92, 180, 148, 52, '#ffffff', SLATE, 2, 6) + same(166, 214, '10', INK, 22) +
    rect(246, 180, 144, 52, '#ffffff', SLATE, 2, 6) + same(318, 214, '6', INK, 22) +

    rect(10, 238, 76, 52, '#ffffff', SLATE, 2, 6, ' class="pipe-row"') + same(48, 272, 'C', INK, 22) +
    rect(92, 238, 148, 52, '#ffffff', SLATE, 2, 6) + same(166, 272, '7', INK, 22) +
    rect(246, 238, 144, 52, '#ffffff', SLATE, 2, 6) + lab(318, 260, '2,5', '2.5', INK) +

    rect(10, 296, 76, 52, '#ffffff', SLATE, 2, 6, ' class="pipe-row"') + same(48, 330, 'D', INK, 22) +
    rect(92, 296, 148, 52, '#ffffff', SLATE, 2, 6) + same(166, 330, '4', INK, 22) +
    rect(246, 296, 144, 52, '#ffffff', SLATE, 2, 6) + lab(318, 318, '3,5', '3.5', INK) +

    lab(200, 380, 'Chọn loại ống nào?', 'Which exhaust fits?', RED),
    420
  );

  var figA1 = card(
    rect(12, 24, 118, 134, '#ffffff', SLATE, 2.2, 10) +
    carSide(74, 78, 0.62) + lab(71, 128, '25 km', '25 km', BLUE) +
    rect(140, 24, 118, 134, '#ffffff', SLATE, 2.2, 10) +
    carSide(202, 78, 0.62) + lab(199, 128, '2 km', '2 km', AMBER) +
    rect(268, 24, 120, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(328, 104, '?', RED, 36) +
    lab(200, 198, 'chạy 2 km: sao sớm thủng?', '2 km trips: why early?', INK),
    244
  );

  var figA2 = card(
    rect(12, 24, 118, 134, '#ffffff', SLATE, 2.2, 10) +
    exhaustPipe(24, 80, 68, 16) + trayWater(71, 136, 0.5) +
    rect(140, 24, 118, 134, '#ffffff', SLATE, 2.2, 10) +
    dot(199, 64, 14, '#fde047', AMBER, 2) + trayWater(199, 136, 0.25) +
    rect(268, 24, 120, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(328, 104, '?', RED, 36) +
    lab(200, 198, 'so sáng và trưa sao đều?', 'how to compare fairly?', BLUE),
    244
  );

  /* Neutral figure for a3: exhaust pipe + clear drop -> ? (NO child drawn, NO answer shown!) */
  var figA3 = card(
    rect(18, 24, 160, 134, '#ffffff', SLATE, 2.2, 10) +
    exhaustPipe(34, 82, 88, 20) +
    waterDrop(136, 114, 10) +
    go(188, 91, 226, 91, INK, 5) +
    rect(236, 24, 146, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(309, 104, '?', RED, 36) +
    lab(200, 198, 'hứng rửa tay được không?', 'okay to wash hands?', RED),
    244
  );

  var altPetrolCH = q('Giọt xăng vàng cam bên trái chỉ mũi tên đen sang khung chứa các chấm đen carbon và chấm trắng viền xám hydrogen.',
    'An amber-orange petrol drop on the left points via a black arrow to a box holding black carbon dots and white grey-outlined hydrogen dots.');
  var altBurn = q('Giọt xăng vàng cam cộng cặp chấm đỏ oxygen qua mũi tên đen tạo phân tử CO2 và giọt nước xanh nhạt, kèm chữ xăng + O2 -> CO2 + nước.',
    'An amber petrol drop plus a red oxygen pair points via a black arrow to CO2 and a light-blue water drop with petrol + O2 -> CO2 + water.');
  var altCondense = q('Ống pô xám đậm có chấm tròn rỗng hơi nước bên trái chỉ mũi tên đen sang ống pô nhỏ giọt nước xanh nhạt bên phải.',
    'A dark-grey exhaust pipe with hollow vapour dots on the left points via a black arrow to an exhaust pipe dripping light-blue water drops.');
  var altRealNum = q('Hai khung số thật: đốt 1 kg xăng tạo khoảng 1,4 kg nước; xe hơi chạy xăng thải khoảng 93 g nước mỗi km.',
    'Two sourced-number boxes: 1 kg petrol forms about 1.4 kg water; a petrol car emits about 93 g water per km.');
  var altGas = q('Ống pô xám đậm nhỏ giọt nước xanh nhạt kèm chấm hơi nước và khung cảnh báo khí CO màu đỏ bên phải.',
    'A dark-grey exhaust pipe dripping light-blue water drops beside vapour dots and a red CO warning box on the right.');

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
    id: 'c8-tailpipe-water',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng KHTN 8. Xe đổ xăng, sao sáng sớm nổ máy lại nhỏ nước từ ống pô?',
      'Grade 8 chemistry extension. Cars burn petrol, so why does water drip from the exhaust at dawn?'),
    terms: [
      q('phản ứng hoá học', 'chemical reaction'),
      q('nguyên tố', 'element'),
      q('bảo toàn khối lượng', 'conservation of mass'),
      q('ngưng tụ', 'condensation'),
      q('hỗn hợp', 'mixture')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'MaxAuto', verified: '2027-01-01', title: q('Vì sao ống pô xe hơi chảy nước', 'Why water comes out of a car exhaust (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=8w8GqEfkmUM' },
      { kind: 'video', lang: 'en', source: 'car PROblems', verified: '2027-01-01', title: q('Khi nào ống pô nhỏ nước là bình thường (tiếng Anh)', 'Why is my car’s exhaust dripping water?'), url: 'https://www.youtube.com/watch?v=I1RL1VvLTLU' }
    ],
    steps: {
      hook: {
        scenario: q('Sáng sớm trời se lạnh, chú Ba nổ máy chiếc xe hơi đậu ngoài sân. Con đứng trong hiên thấy từ miệng ống pô nước nhỏ tong tong xuống nền gạch, đọng thành một vũng nhỏ. Bình xăng chú mới đổ đầy, hôm qua trời cũng không mưa. Con hỏi: xe uống xăng mà sao lại nhỏ ra nước?',
          'On a chilly morning, Uncle Ba starts his car parked in the yard. From the porch, you see water dripping steadily from the exhaust pipe onto the tiles. The tank was just filled with petrol, and yesterday was dry. You ask: the car drinks petrol, so why does it drip water?'),
        prompt: q('Theo con, chỗ nước nhỏ ra từ miệng ống pô xe hơi buổi sáng đến từ đâu?',
          'Where do you guess the water dripping from the car exhaust at dawn comes from?'),
        figure: { svg: figHook, alt: q('Khung trái vẽ chiếc xe hơi xanh dương có giọt xăng vàng cam ở trên và giọt nước xanh nhạt ở ống pô, chỉ mũi tên đen sang ô dấu hỏi.',
          'The left frame shows a blue car with an amber petrol drop above and a light-blue water drop at the exhaust, pointing to a question mark box.') },
        options: [
          { text: q('Nước mưa hôm trước đọng sâu trong ống pô nên sáng nay chảy ra', 'Rainwater trapped deep in the exhaust pipe flows out this morning') },
          { text: q('Xăng cháy với oxygen trong máy tạo nước rồi ngưng ở ống', 'Petrol burns with oxygen, making water that condenses') },
          { text: q('Nước lạnh từ bình làm mát của xe chảy thẳng xuống miệng ống pô', 'Coolant water from the radiator flows straight out of the tailpipe') }
        ],
        answer: 1,
        reveal: q('Xăng chủ yếu gồm **carbon** và **hydrogen**. Trong máy xe, xăng cháy với **oxygen** tạo khí carbon dioxide và **nước** ở dạng hơi. Gặp ống pô lạnh buổi sáng, hơi nước ngưng tụ thành giọt rồi chảy ra ngoài. Đốt xăng thật ra tạo bao nhiêu nước?',
          'Petrol is mostly **carbon** and **hydrogen**. Inside the engine, petrol burns with **oxygen** to form carbon dioxide and **water** vapour. Hitting the cold morning pipe, the vapour condenses into drops. How much water does burning petrol actually make?')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều là mô hình giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cases in Game 1 are made-up models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'c8-tailpipe-water/lab',
        tasks: [
          { id: 'c8op-t1', auto: true, text: q('Mở Nước nhỏ nhiều hơn hay ít hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More or less dripping water? Get 4 cases right on the first guess.') },
          { id: 'c8op-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell you? Get 4 cases right on the first guess.') },
          { id: 'c8op-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những thay đổi nào làm nước nhỏ nhiều hơn, ít hơn hay gần như vẫn thế?', 'Answer for yourself, then tick: in Game 1, which changes gave more water, less water, or about the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ giọt xăng trong bình tới giọt nước ở ống pô', 'From a petrol drop in the tank to water at the tailpipe'),
            items: [
              { svg: figDawn, alt: q('Xe hơi xanh dương buổi sáng không mưa có giọt nước xanh nhạt nhỏ từ ống pô xám đậm.', 'A blue car on a dry morning with light-blue water drops dripping from its dark-grey exhaust pipe.'),
                text: q('Sáng se lạnh, chú Ba nổ máy xe hơi; hôm qua không mưa mà miệng ống pô vẫn nhỏ nước.', 'On a chilly dry morning, Uncle Ba starts his car and water still drips from the tailpipe.') },
              { svg: figPetrolCH, alt: altPetrolCH,
                text: q('Xăng là hỗn hợp nhiều chất, chủ yếu gồm hai nguyên tố là carbon và hydrogen.', 'Petrol is a mixture of substances made mainly of two elements: carbon and hydrogen.') },
              { svg: figBurn, alt: altBurn,
                text: q('Trong máy xe, xăng cháy với oxygen tạo hai chất mới là khí carbon dioxide và nước.', 'Inside the engine, petrol burns with oxygen to make two new substances: carbon dioxide and water.') },
              { svg: figCondense, alt: altCondense,
                text: q('Máy nóng nên nước ở dạng hơi; sáng sớm ống pô còn lạnh nên hơi ngưng tụ thành giọt.', 'The hot engine keeps water as vapour; the cold morning pipe makes it condense into drops.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8op-c1', 'explain',
              q('Giả sử chú Ba chạy đường xa 1 giờ, dừng lại mà máy còn nổ thì miệng ống pô khô queo, không nhỏ giọt nào. Vì sao?',
                'Suppose Uncle Ba drives far for 1 hour and stops with the engine idling, yet the tailpipe stays dry with no drips. Why?'),
              [
                [q('Chạy lâu 1 giờ nên máy xe đã ngừng phản ứng cháy, không còn tạo thêm nước nữa', 'After driving 1 hour the engine stopped burning petrol, so no more water forms'),
                  q('Máy xe vẫn đang nổ; muốn máy tiếp tục nổ thì xăng có còn đang cháy trong máy không?', 'The engine is still idling; to keep running, is petrol still burning inside it?')],
                [q('Hơi nước trong máy chạy đường xa bị gió thổi ngược hết trở lại bình xăng', 'Water vapour on a long drive gets blown backwards into the petrol tank'),
                  q('Khí thải đi một chiều từ máy ra miệng ống pô. Hơi nước có quay ngược vào bình xăng được không?', 'Exhaust flows one way from engine to tailpipe. Can vapour blow back into the fuel tank?')],
                [q('Xăng cháy vẫn tạo nước, nhưng ống đã nóng nên hơi bay thẳng ra ngoài', 'Burning still makes water, yet the hot pipe lets vapour leave uncondensed'),
                  q('Ống pô đã nóng lên sau một giờ chạy nên hơi nước không còn ngưng tụ thành giọt mà thoát thẳng ra ngoài.', 'After an hour of driving the exhaust is hot, so water vapour exits as gas instead of condensing.'), true],
                [q('Lượng nước đọng sẵn từ hôm trước trong ống pô đã nhỏ sạch hết trong lúc xe chạy', 'Leftover water from yesterday all dripped out while the car was moving'),
                  q('Nước ở ống pô có phải là nước đọng sẵn từ hôm trước, hay mới sinh ra liên tục khi xăng cháy?', 'Was tailpipe water left over from yesterday, or is it made continuously while petrol burns?')]
              ],
              q('Máy còn nổ thì xăng vẫn cháy với oxygen và vẫn tạo ra hơi nước. Nhưng sau một giờ chạy, cả ống pô đã nóng nên hơi nước không ngưng tụ thành giọt mà bay thẳng ra ngoài ở dạng hơi.',
                'While idling, petrol still burns with oxygen to make water vapour. After an hour of driving, the pipe is too hot for vapour to condense, so it leaves straight into the air as invisible vapour.'),
              { svg: figC1, alt: q('Xe hơi xanh dương ghi 1 giờ chỉ mũi tên đen sang ô dấu hỏi vì sao chạy lâu miệng ống pô lại khô.', 'A blue car labelled 1 hour points with a black arrow to a question mark box asking why the tailpipe stays dry.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Nước nhỏ ra là nước lẫn sẵn trong bình xăng?” Không. Nước ấy mới sinh ra khi hydrogen trong xăng cháy với oxygen.', '“Was that water mixed inside the petrol tank?” No. It forms fresh when hydrogen in petrol burns with oxygen.') },
          {
            type: 'chain',
            title: q('Một chiếc xe thải ra bao nhiêu nước?', 'How much water does a petrol car make?'),
            items: [
              { svg: figRealNum, alt: altRealNum,
                text: q('Đốt 1 kg xăng tạo khoảng 1,4 kg nước; xe hơi chạy xăng thải khoảng 93 g nước mỗi km.', 'Burning 1 kg of petrol makes about 1.4 kg of water; a petrol car emits about 93 g per km.') },
              { svg: figBlend, alt: q('Hai giọt xăng vàng cam ở hai bên vạch chia, bên dưới ghi khoảng 1,4 kg và khoảng 1,22 kg theo loại xăng.', 'Two amber petrol drops split by a line, labelled about 1.4 kg and about 1.22 kg by fuel blend.'),
                text: q('Thành phần từng loại xăng hơi khác nhau nên lượng nước sinh ra là con số ước tính.', 'Different petrol blends vary slightly, so the water mass formed is an approximate value.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8op-c2', 'real-world',
              q('Giả sử nhóm con muốn biết nước nhỏ ra do xăng cháy hay chỉ là hơi ẩm ban đêm đọng trong ống. Nhờ thợ làm cách nào chắc nhất?',
                'Suppose your group wants to test if tailpipe drips come from burning petrol or overnight dampness. Which test by a mechanic is most reliable?'),
              [
                [q('Cùng xe, 5 sáng liền, lau khô, đặt khay 10 phút trước và lúc nổ máy, cân', 'Same car, 5 mornings, wipe dry, tray 10 min off then 10 min idling'),
                  q('Giữ cùng một chiếc xe, so ngay 10 phút chưa nổ máy với 10 phút nổ máy lặp lại 5 sáng cho kết quả công bằng.', 'Using the same car to compare 10 min off versus 10 min idling across 5 mornings is a fair test.'), true],
                [q('Chỉ đặt khay hứng dưới miệng ống pô lúc nổ máy trong đúng một buổi sáng', 'Put a tray under the tailpipe only while idling on a single morning'),
                  q('Nếu không đo lúc chưa nổ máy để so và chỉ làm một sáng thì con tách riêng được hơi ẩm ban đêm không?', 'Without measuring while the engine is off and repeating mornings, can you rule out overnight dampness?')],
                [q('Đặt khay lúc chưa nổ máy ở xe này rồi đặt khay lúc nổ máy ở xe kiểu khác', 'Place the tray off under one car and idling under a different car model'),
                  q('Đổi sang chiếc xe kiểu khác thì kích thước ống pô và độ ẩm có còn giống nhau để so không?', 'Switching to a different car model changes the pipe and conditions—is that comparison fair?')],
                [q('Ra cây xăng hỏi chú bán xăng xem trong bể xăng có bị lẫn nước hay không', 'Ask the petrol station attendant whether water is mixed in the fuel tank'),
                  q('Hỏi chú bán xăng có phân biệt được nước sinh ra lúc cháy với hơi ẩm ban đêm đọng trong ống không?', 'Can asking the attendant tell burning-made water apart from overnight moisture in the pipe?')]
              ],
              q('Muốn tách riêng tác động của việc nổ máy đốt xăng, thợ cần để xe ngoài trời thoáng, dùng cùng một chiếc xe trong 5 sáng liền, lau khô miệng ống rồi cân nước hứng được trong 10 phút chưa nổ máy so với 10 phút đang nổ máy.',
                'To isolate burning petrol, the mechanic tests the same car over 5 mornings, wiping the tip dry and weighing water collected during 10 min engine-off versus 10 min idling.'),
              { svg: figC2, alt: q('Ba khung trung tính: ống pô đặt khay rỗng, ống pô nhỏ giọt vào khay và ô dấu hỏi cách thử chắc chắn nhất.', 'Three neutral frames: an exhaust over an empty tray, a dripping exhaust over a tray, and a question mark box asking for the best test.') })
          },
          {
            type: 'chain',
            title: q('Giọt nước thấy được và khí độc không thấy', 'Visible water drops and unseen toxic gas'),
            items: [
              { svg: figGas, alt: altGas,
                text: q('Nước nhỏ ra do hơi nước gặp ống lạnh; khí thải xe vẫn lẫn khí độc không thấy bằng mắt.', 'Drips come from vapour hitting a cold pipe; exhaust still carries unseen toxic gases.') },
              { svg: figSafeDist, alt: q('Xe hơi xanh dương và vạch nét đứt đỏ ghi ít nhất 3 m phía sau xe.', 'A blue car with a red dashed distance line marked at least 3 m behind the car.'),
                text: q('Đứng cách xa ống pô, không đứng sau đuôi xe, giúp tránh ống nóng, khói độc và lúc xe lùi.', 'Keeping away from the exhaust, never right behind the car, avoids the hot pipe, toxic fumes and a reversing car.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Nguồn Bộ Năng lượng Hoa Kỳ (2014): đốt 1 kg xăng tạo khoảng 1,4 kg nước; xe hơi chạy xăng thải khoảng 93 g nước mỗi km.', 'US Dept. of Energy (2014): burning 1 kg of petrol forms about 1.4 kg of water; a petrol car emits about 93 g per km.') },
          { type: 'callout', kind: 'myth', text: q('“Nước chảy ra là nước mưa tạt vô ống pô?” Không. Những sáng trời khô ráo, không mưa mà xe nổ máy vẫn nhỏ nước.', '“Is it rainwater splashed into the pipe?” No. On dry, rainless mornings a starting car still drips water.') },
          { type: 'callout', kind: 'model', text: q('Trừ hai con số có nguồn, mọi mẻ xăng, bảng ống pô trong câu hỏi và các ca ở trò 1 đều là số giả sử để luyện suy luận.', 'Apart from the two sourced figures, all fuel batches, exhaust tables and Game 1 cases are made-up models for practice.') },
          { type: 'callout', kind: 'warning', text: q('Đứng xa ống pô nóng kẻo bỏng. Không nổ máy trong ga ra kín: khói có khí CO rất độc. Nhức đầu, chóng mặt: ra chỗ thoáng, gọi 115 hoặc 113.', 'Stay clear of hot exhausts; they burn. Never run an engine in a closed garage: fumes hold deadly CO gas. Headache or dizziness: get to fresh air, call 115 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: giọt xăng qua xe hơi tạo giọt nước; bốn ý gồm xăng có C và H, cháy với O2, hơi gặp ống lạnh và đứng xa nơi thoáng.', 'Summary diagram: petrol drop through car forms water drop; four points cover C and H in petrol, burning with O2, cold pipe condensation, and staying clear.') },
        keyPoints: [
          { svg: figPetrolCH, alt: altPetrolCH, text: q('Xăng là hỗn hợp chứa hai nguyên tố chính: carbon và hydrogen.', 'Petrol is a mixture made mainly of carbon and hydrogen.') },
          { svg: figBurn, alt: altBurn, text: q('Xăng cháy với oxygen tạo khí carbon dioxide và nước.', 'Petrol burns with oxygen to make carbon dioxide and water.') },
          { svg: figCondense, alt: altCondense, text: q('Sáng sớm ống pô lạnh làm hơi nước ngưng tụ thành giọt.', 'A cold morning exhaust condenses water vapour into drops.') },
          { svg: figRealNum, alt: altRealNum, text: q('Đốt 1 kg xăng tạo khoảng 1,4 kg nước; xe thải khoảng 93 g/km.', 'Burning 1 kg petrol makes ~1.4 kg water; cars emit ~93 g/km.') },
          { svg: figGas, alt: altGas, text: q('Luôn đứng xa ống pô và không nổ máy trong phòng kín.', 'Always stay clear of exhausts and never idle indoors.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Bài Phản ứng hoá học giúp phân biệt xăng cháy tạo nước (hoá học) với hơi nước ngưng tụ thành giọt (vật lí).', 'Chemical reactions separates burning petrol to make water (chemical) from vapour condensing into drops (physical).') },
          { lesson: 'c8-conservation', note: q('Bài Bảo toàn khối lượng giúp tính lượng nước tạo ra khi biết khối lượng xăng, oxygen và carbon dioxide.', 'Conservation of mass lets you compute water mass from petrol, oxygen and carbon dioxide masses.') }
        ]
      },
      practice: {
        questions: [
          mc('c8op-p1', 'connect',
            q('Nối với bài Phản ứng hoá học. Giả sử má đặt nồi inox lạnh, lau khô lên bếp gas vừa bật; vài giây đầu thành nồi phía ngoài mờ nước. Trong phản ứng cháy của gas, nước ấy là gì?',
              'Link to Chemical reactions. Suppose Mum puts a dry cold steel pot on a lit gas stove and its outside mists up for a few seconds. In the burning of gas, what is that water?'),
            [
              [q('Chất tham gia, vì nước có sẵn trong không khí quanh bếp gas', 'A reactant, because water was already in the air around the stove'),
                q('Trước khi bật bếp, nồi đã lau khô. Vậy nước ấy có từ đầu hay chỉ xuất hiện khi gas cháy?', 'The pot was wiped dry before lighting. Was that water there at the start, or did it appear once gas burned?')],
              [q('Chất sản phẩm, còn khí gas và oxygen là các chất tham gia', 'A new product, while cooking gas and oxygen are the reactants'),
                q('Khí gas và oxygen tác dụng với nhau là chất tham gia; nước mới sinh ra gặp thành nồi lạnh nên ngưng tụ, là chất sản phẩm.', 'Gas and oxygen react as reactants; the new water formed condenses on the cold pot, making it a product.'), true],
              [q('Chất xúc tác, giúp ngọn lửa bếp gas cháy nóng và xanh hơn', 'A catalyst, helping the gas stove flame burn hotter and bluer'),
                q('Chất xúc tác không bị biến đổi và có mặt từ đầu. Hơi nước này có sẵn trong bếp hay mới sinh ra khi gas cháy?', 'A catalyst is present from the start. Was this water there first, or created when gas burned?')],
              [q('Hỗn hợp cũ của khí gas chỉ đổi từ thể khí sang thể lỏng', 'The same cooking gas only changing from gas state to liquid'),
                q('Nếu chỉ đổi thể thì giọt đọng trên nồi phải là khí gas lỏng. Có đúng giọt đó là nước không?', 'If it were only a state change, the drops would be liquid gas—are they gas or a new substance, water?')]
            ],
            q('Khi gas cháy trong oxygen, gas và oxygen là các chất tham gia phản ứng. Hơi nước mới tạo thành (cùng khí carbon dioxide) là chất sản phẩm; gặp thành nồi inox còn lạnh, hơi nước ngưng tụ làm mờ mặt ngoài.',
              'When cooking gas burns in oxygen, gas and oxygen are the reactants. The newly formed water vapour (with carbon dioxide) is a product that condenses on the cold steel pot.'),
            { svg: figP1, alt: q('Nồi inox trên lửa bếp gas xanh có giọt nước mờ hai bên thành nồi, chỉ mũi tên đen sang ô dấu hỏi nước đó là gì.', 'A steel pot over blue gas flames with mist drops on its sides points with a black arrow to a question mark box asking what role the water plays.') }),
          mc('c8op-p2', 'find-error',
            q('Giả sử đốt 2 kg xăng tạo khoảng 2,8 kg nước. Bạn Tú nói: “Chắc tính sai, trái định luật bảo toàn khối lượng!” Bạn Tú nhầm ở đâu?',
              'Suppose burning 2 kg of petrol makes about 2.8 kg of water. Tu says: “That must break conservation of mass!” Where is Tu wrong?'),
            [
              [q('Định luật bảo toàn khối lượng chỉ đúng với chất rắn, không đúng với chất lỏng và khí', 'Conservation of mass applies only to solids, not liquids or gases'),
                q('Trong bài Bảo toàn khối lượng, định luật này có áp dụng cho mọi phản ứng hoá học, kể cả chất khí không?', 'In Conservation of mass, does the law hold for every chemical reaction, including gases?')],
              [q('Xăng khi đốt nóng nở phồng ra nên khối lượng tự tăng thêm gấp rưỡi', 'Heating makes petrol expand so its mass grows by half on its own'),
                q('Nở vì nhiệt làm tăng thể tích chứ có làm tăng khối lượng của chất không?', 'Thermal expansion increases volume, but does it ever create extra mass?')],
              [q('Con số 2,8 kg đã cộng nhầm cả khối lượng của chiếc ống pô bằng sắt', 'The 2.8 kg mistakenly includes the mass of the steel exhaust pipe'),
                q('Ống pô chỉ là đường dẫn khí thải, có tham gia phản ứng để biến thành nước không?', 'The exhaust pipe only guides fumes—does the steel turn into water?')],
              [q('Quên tính khối lượng oxygen lấy từ không khí cũng tham gia phản ứng', 'Forgot the oxygen mass from air that also joins the reaction'),
                q('Chất tham gia gồm cả xăng lẫn một lượng lớn oxygen từ không khí, nên tổng khối lượng hai vế vẫn bằng nhau.', 'Reactants include both petrol and a large mass of oxygen from air, so total mass on both sides still matches.'), true]
            ],
            q('Xăng không tự biến thành nước một mình mà cháy với một lượng lớn oxygen lấy từ không khí. Oxygen góp thêm khối lượng rất đáng kể vào nước và carbon dioxide, nên định luật bảo toàn khối lượng vẫn đúng hoàn toàn.',
              'Petrol does not turn into water alone—it reacts with a large mass of oxygen from the air. That oxygen adds mass to both water and carbon dioxide, so conservation of mass holds completely.'),
            { svg: figP2, alt: q('Ba khung trung tính: 2,0 kg xăng vàng cam, 2,8 kg nước xanh nhạt và ô dấu hỏi về chỗ nhầm của bạn Tú.', 'Three neutral frames: 2.0 kg amber petrol, 2.8 kg light-blue water, and a question mark box asking where Tu is wrong.') }),
          mc('c8op-p3', 'what-if',
            q('Giả sử có một chiếc xe chạy bằng khí hydrogen thay cho xăng. Từ nhiên liệu ấy, khí thải ra ở ống thải khác xe xăng ở điểm nào?',
              'Suppose a car runs on hydrogen gas instead of petrol. From that fuel, how does its exhaust differ from a petrol car’s exhaust?'),
            [
              [q('Vẫn tạo ra nước, nhưng không có khí carbon dioxide vì hydrogen không có carbon', 'Still makes water, with no carbon dioxide since hydrogen has no carbon'),
                q('Hydrogen gặp oxygen vẫn tạo nước, nhưng nhiên liệu không có nguyên tố carbon nên không sinh khí carbon dioxide.', 'Hydrogen with oxygen still makes water, and without carbon in the fuel no carbon dioxide forms.'), true],
              [q('Không tạo ra nước nữa, chỉ thải ra khí carbon dioxide khô', 'Makes no water anymore and emits only dry carbon dioxide gas'),
                q('Hydrogen có chứa nguyên tố carbon để tạo carbon dioxide không, và H gặp O tạo ra chất gì?', 'Does hydrogen contain carbon to make carbon dioxide, and what do H and O form together?')],
              [q('Vẫn thải ra cả nước lẫn khí carbon dioxide giống hệt như xe chạy xăng', 'Still emits both water and carbon dioxide just like a petrol car'),
                q('Trong xăng có hai nguyên tố C và H, còn khí hydrogen chỉ có nguyên tố nào?', 'Petrol has both C and H, while hydrogen gas contains only which element?')],
              [q('Chỉ thải ra khí oxygen nguyên chất, không tạo thành chất mới nào', 'Emits only pure oxygen gas and forms no new substance at all'),
                q('Nếu hydrogen tác dụng với oxygen thì các nguyên tử H và O ghép thành chất mới nào?', 'When hydrogen reacts with oxygen, what new substance do H and O atoms combine to form?')]
            ],
            q('Xăng chứa cả carbon và hydrogen nên khi cháy tạo ra carbon dioxide và nước. Khí hydrogen chỉ gồm nguyên tố hydrogen, nên khi phản ứng với oxygen vẫn tạo ra nước nhưng không sinh ra carbon dioxide.',
              'Petrol holds both carbon and hydrogen, forming carbon dioxide and water. Hydrogen gas contains only hydrogen, so reacting with oxygen still yields water but produces no carbon dioxide.'),
            { svg: figP3, alt: q('Hai chấm trắng viền xám hydrogen cộng cặp chấm đỏ oxygen chỉ mũi tên đen sang ô dấu hỏi xe chạy hydrogen thải gì.', 'Two white grey-outlined hydrogen dots plus a red oxygen pair point to a question mark box asking what a hydrogen car emits.') }),
          {
            id: 'c8op-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử đốt hết 10 kg xăng cần 35 kg oxygen và tạo ra 31 kg carbon dioxide, còn lại chỉ là nước. Có bao nhiêu kg nước tạo thành?',
              'Suppose burning 10 kg of petrol uses 35 kg of oxygen and produces 31 kg of carbon dioxide, with the rest being water. How many kg of water form?'),
            figure: { svg: figP4, alt: q('Giọt xăng và cặp oxygen cạnh hai khung ghi 10 kg xăng + 35 kg O2 và 31 kg CO2 + ? kg nước; bên dưới hỏi tạo ra bao nhiêu kg nước.', 'A petrol drop and oxygen pair beside boxes showing 10 kg petrol + 35 kg O2 and 31 kg CO2 + ? kg water; below asks how many kg of water form.') },
            answer: 14, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 21, feedback: q('Con đang lấy 31 trừ 10. Tổng khối lượng chất tham gia đã tính đủ cả 35 kg oxygen chưa?', 'You took 31 minus 10. Did you include all 35 kg of oxygen in total reactant mass?') },
              { value: 4, feedback: q('Con đang lấy 35 trừ 31. Còn 10 kg xăng tham gia phản ứng ở đâu rồi?', 'You took 35 minus 31. Where did the 10 kg of petrol reactant go?') },
              { value: 45, feedback: q('45 kg là tổng khối lượng của cả carbon dioxide lẫn nước. Con đã trừ phần carbon dioxide chưa?', '45 kg is the combined mass of carbon dioxide and water. Have you subtracted the carbon dioxide?') }
            ],
            wrongFeedback: q('Theo bảo toàn khối lượng, tổng khối lượng xăng và oxygen bằng tổng khối lượng hai sản phẩm nào?', 'By conservation of mass, the sum of petrol and oxygen equals the sum of which two products?'),
            hint: q('Con cộng khối lượng hai chất tham gia trước, rồi muốn tìm riêng khối lượng nước thì làm phép gì với 31 kg?', 'Add the two reactant masses first; to find water alone, what do you do with 31 kg?'),
            explain: q('Tổng khối lượng chất tham gia là 10 + 35 = 45 kg. Theo định luật bảo toàn khối lượng, khối lượng nước tạo thành là 45 − 31 = 14 kg.',
              'Total reactant mass is 10 + 35 = 45 kg. By conservation of mass, the water formed weighs 45 − 31 = 14 kg.')
          },
          {
            id: 'c8op-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng từ lúc xăng vào máy tới khi giọt nước chảy ra miệng ống pô theo đúng trình tự.',
              'Put these five stages from fuel entering the engine to water dripping from the tailpipe in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên đen.', 'Five empty boxes numbered 1, 2, 3, 4, 5 joined by black arrows.') },
            items: [
              { text: q('Xăng và không khí được trộn rồi đưa vô máy xe', 'Petrol and air are mixed and fed into the engine') },
              { text: q('Xăng cháy, tạo ra carbon dioxide và hơi nước nóng', 'Petrol burns, forming carbon dioxide and hot water vapour') },
              { text: q('Khí thải mang hơi nước đi vô ống pô còn lạnh', 'Exhaust carries water vapour into the still-cold pipe') },
              { text: q('Hơi nước nguội đi, thành các giọt bám trong ống', 'Water vapour cools into drops clinging inside the pipe') },
              { text: q('Các giọt gom lại, chảy ra ngoài miệng ống pô', 'Drops gather together and drip out of the tailpipe') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Với mỗi chặng, con tự hỏi: phải có thứ gì trước thì việc ở chặng đó mới xảy ra được?', 'For each stage, ask what must already exist before that event can happen?'),
            explain: q('Xăng và không khí vào máy rồi mới cháy sinh hơi nước nóng. Khí thải đẩy hơi nước vào ống pô lạnh, hơi nguội ngưng thành giọt bám trong ống rồi gom lại chảy ra miệng ống.',
              'Petrol and air enter the engine before burning to make hot vapour. Exhaust carries vapour into the cold pipe, where it cools into drops that gather and drip out.')
          },
          mc('c8op-p6', 'real-world',
            q('Bảng ghi bốn loại ống pô giả sử (dùng được 2 tới 10 năm, giá 1,2 tới 6 triệu đồng). Chú Ba cần loại dùng được ít nhất 6 năm và giá không quá 3 triệu đồng. Chọn loại nào?',
              'The table shows four made-up exhausts (lasting 2 to 10 years, costing 1.2 to 6 million VND). Uncle Ba needs at least 6 years and at most 3 million VND. Which fits?'),
            [
              [q('Loại A vì giá 1,2 triệu đồng là rẻ nhất bảng', 'Type A as 1.2 million is the lowest price'),
                q('Loại A rẻ thật, nhưng dùng được 2 năm có đạt yêu cầu ít nhất 6 năm không?', 'Type A is cheap, yet does lasting 2 years meet the need of at least 6 years?')],
              [q('Loại B vì dùng được tới 10 năm, bền nhất bảng', 'Type B as 10 years is the longest life'),
                q('Loại B rất bền, nhưng giá 6 triệu đồng có nằm trong mức không quá 3 triệu đồng không?', 'Type B lasts longest, yet does 6 million fit the limit of at most 3 million?')],
              [q('Loại C vì dùng được 7 năm và giá 2,5 triệu đồng', 'Type C as it lasts 7 years and costs 2.5 million'),
                q('Loại C đạt cả hai điều kiện: 7 năm vượt mức 6 năm và 2,5 triệu đồng dưới mức 3 triệu đồng.', 'Type C meets both rules: 7 years exceeds 6 years and 2.5 million stays within 3 million.'), true],
              [q('Loại D vì cả hai số 4 năm và 3,5 triệu đều ở mức giữa', 'Type D as 4 years and 3.5 million sit in the middle'),
                q('Con so từng số của loại D: 4 năm có đủ 6 năm, và 3,5 triệu có nhỏ hơn hay bằng 3 triệu không?', 'Check both numbers for Type D: does 4 reach 6 years, and is 3.5 within 3 million?')]
            ],
            q('Loại C là lựa chọn duy nhất đạt cả hai tiêu chí: bền 7 năm (ít nhất 6 năm) và giá 2,5 triệu đồng (không quá 3 triệu đồng). Loại A quá nhanh hỏng (2 năm), loại B quá đắt (6 triệu), còn loại D không đạt cả hai.',
              'Type C is the only option meeting both rules: 7 years (at least 6) and 2.5 million (at most 3). A wears out too soon (2 years), B costs too much (6 million), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn loại ống pô giả sử gồm số năm dùng được và giá triệu đồng: A 2 năm, 1,2 triệu; B 10 năm, 6 triệu; C 7 năm, 2,5 triệu; D 4 năm, 3,5 triệu.', 'Table of four made-up exhaust types with years and cost in million VND: A 2, 1.2; B 10, 6; C 7, 2.5; D 4, 3.5.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế về độ bền ống pô, so sánh buổi sáng với buổi trưa và giữ an toàn cho em nhỏ. Mọi tình huống đều là giả sử.',
          'Three real-world situations on exhaust wear, comparing morning with noon, and keeping a younger sibling safe. All scenarios are made up.'),
        questions: [
          mc('c8op-a1', 'real-world',
            q('Giả sử hai xe cùng kiểu, mua cùng ngày; xe trái mỗi ngày chạy 25 km, xe phải chỉ chạy 2 km ra chợ rồi về; ống pô xe phải sớm gỉ thủng. Nghi gì và kiểm sao?',
              'Suppose two identical cars bought on the same day run 25 km daily (left) vs only 2 km to the market and back (right); the right exhaust rusts through far sooner. Suspect and test?'),
            [
              [q('Nghi xe trái dùng xăng tốt hơn; đổi cây xăng cho xe phải rồi vẫn chạy 2 km', 'Suspect better fuel in left car; switch petrol station and keep 2 km trips'),
                q('Đề có nói hai xe đổ xăng khác nhau không? Điều nào đề đã ghi rõ là khác giữa hai xe?', 'Does the question say the cars used different fuel? What does it clearly say was different?')],
              [q('Nghi chuyến ngắn đọng nước gây gỉ; thay ống, thêm 2 chuyến 25 km/tuần, cân nước', 'Short trips trap water and rust; fit new pipes, add 2 × 25 km/wk, weigh'),
                q('Chuyến 2 km chưa kịp làm nóng ống để bay hết nước đọng; thêm hai chuyến 25 km mỗi tuần rồi theo dõi sẽ kiểm đúng nguyên nhân.', '2 km trips leave pipes cool so trapped water causes rust; adding two 25 km trips weekly while weighing trapped water tests this fairly.'), true],
              [q('Nghi ống pô xe phải mỏng hơn; sơn màu xanh phủ ngoài ống rồi vẫn chạy 2 km', 'Suspect thinner metal; paint the outside blue and keep doing 2 km trips'),
                q('Hai xe cùng kiểu, mua cùng ngày thì ống pô ban đầu có khác nhau không? Gỉ bắt đầu ở mặt nào?', 'Same model, bought the same day: did their pipes differ at first? On which side does the rust begin?')],
              [q('Nghi xe phải chạy chậm quá; nổ máy tại chỗ 3 phút mỗi sáng rồi cân cả chiếc xe', 'Suspect slow driving; idle 3 min every morning and weigh the whole car'),
                q('Cân cả chiếc xe nặng thì có nhận ra được vài gam nước trong ống pô không?', 'If you weigh the whole heavy car, could you notice a few grams of water in the exhaust?')]
            ],
            q('Chạy chỉ 2 km mỗi chuyến khiến ống pô chưa kịp nóng lên nên hơi nước ngưng tụ đọng lại bên trong và dễ làm gỉ thép. Thay ống mới cho cả hai xe, cho xe phải chạy thêm mỗi tuần hai chuyến 25 km, giữ nguyên các điều khác và nhờ thợ cân nước đọng mỗi tháng trong nửa năm để kiểm chứng.',
              'Short 2 km trips never heat the exhaust enough to dry condensed water trapped inside, speeding up rust. Fitting new pipes on both, adding two 25 km trips weekly to the right car while keeping everything else fixed, and having a mechanic weigh trapped water monthly for half a year tests the cause.'),
            { svg: figA1, alt: q('Ba khung trung tính: xe xanh chạy 25 km, xe xanh chạy 2 km và ô dấu hỏi vì sao ống pô xe 2 km sớm thủng.', 'Three neutral frames: a blue car driving 25 km, a blue car driving 2 km, and a question mark box asking why the 2 km exhaust rusts early.') }),
          mc('c8op-a2', 'real-world',
            q('Giả sử nhóm con muốn biết sáng lạnh xe có nhỏ nhiều nước hơn trưa nóng không. Nhờ thợ so sánh theo cách nào dưới đây công bằng nhất?',
              'Suppose your group wants to test if a car drips more water on a cold morning than at hot noon. Which test by a mechanic is the fairest?'),
            [
              [q('Đo 1 buổi sáng khi xe vừa nghỉ qua đêm và 1 buổi trưa ngay lúc xe vừa chạy 20 km về', 'Measure 1 morning after overnight rest and 1 noon right after a 20 km drive'),
                q('Buổi trưa xe vừa chạy 20 km nên ống pô đang nóng sẵn. Vậy có công bằng với buổi sáng ống đang nguội không?', 'At noon the pipe is already hot from driving 20 km. Is that fair compared with a cold morning pipe?')],
              [q('Đo sáng lạnh ở chiếc xe máy nhỏ và đo trưa nóng ở chiếc xe tải lớn hơn', 'Measure a small-engine car at dawn and a larger truck at hot noon'),
                q('Đổi sang xe tải lớn hơn thì lượng xăng đốt cũng khác hẳn. Khi nước khác nhau con biết do trời hay do xe?', 'Switching to a larger truck changes fuel burned—how could you tell whether weather or engine size mattered?')],
              [q('Nhìn mắt thường 5 sáng và 5 trưa xem vũng nước dưới đất to hay nhỏ mà không cần cân', 'Eye-ball puddles on the ground across 5 mornings and 5 noons without weighing'),
                q('Nền gạch có thể thấm nước khác nhau giữa sáng và trưa, lại khó ước lượng bằng mắt. Nên đo bằng cách nào?', 'Tiles absorb water differently and judging by eye is rough—how can the mechanic measure accurately?')],
              [q('Cùng xe, máy nghỉ 8 giờ, nổ 5 phút ngoài trời, cùng khay, cân nước 5 sáng và 5 trưa', 'Same car, 8 h rest, 5 min idle outdoors, same tray, 5 mornings vs 5 noons'),
                q('Giữ cùng chiếc xe, cùng thời gian nghỉ máy, cùng 5 phút nổ máy và cân bằng cùng khay qua 5 sáng và 5 trưa là phép thử công bằng.', 'Keeping the same car, 8 h cooldown, 5 min idle and same tray across 5 mornings and 5 noons is a fair test.'), true]
            ],
            q('Để so công bằng, phải dùng cùng một chiếc xe, cho máy nghỉ đủ 8 giờ trước mỗi lần đo để ống nguội hẳn, cùng nổ máy 5 phút ngoài trời, dùng cùng một khay và cân lượng nước trong 5 buổi sáng và 5 buổi trưa.',
              'A fair test uses the same car rested 8 hours before each run so the pipe starts cool, idles 5 minutes outdoors with the same tray, and weighs the water across 5 mornings and 5 noons.'),
            { svg: figA2, alt: q('Ba khung trung tính: ống pô đặt khay buổi sáng, mặt trời và khay buổi trưa và ô dấu hỏi cách so công bằng.', 'Three neutral frames: exhaust over tray in the morning, sun and tray at noon, and a question mark box asking how to compare fairly.') }),
          {
            id: 'c8op-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ thấy nước nhỏ từ miệng ống pô trong veo, đòi chạy ra hứng để rửa tay. Con trả lời em thế nào cho rõ và an toàn?',
              'Your younger sibling sees clear water dripping from the tailpipe and wants to catch it to wash hands. What do you say clearly and safely?'),
            figure: { svg: figA3, alt: q('Ống pô xám đậm nhỏ giọt nước xanh nhạt chỉ mũi tên đen sang ô dấu hỏi xem có nên hứng rửa tay không.', 'A dark-grey exhaust pipe dripping a light-blue water drop points to a question mark box asking whether it is okay to wash hands.') },
            points: [
              q('Không được hứng: nước chảy qua ống pô có lẫn muội than và chất độc.', 'Do not catch it: water from the exhaust holds soot and toxic substances.'),
              q('Ống pô rất nóng dễ gây bỏng; khói xe có khí độc, cần lùi ra xa.', 'The exhaust is very hot and burns; fumes are toxic, so step far back.'),
              q('Muốn rửa tay thì vào nhà rửa bằng nước máy sạch và xà phòng.', 'Wash hands indoors with clean tap water and soap instead.')
            ],
            model: q('Không được đâu em ơi! Nhìn trong vậy nhưng nước chảy qua ống pô có lẫn muội than và chất độc hại da. Ống pô lại rất nóng dễ làm bỏng, còn khói xe có khí độc nữa. Tụi mình lùi ra xa rồi vào nhà rửa tay bằng nước máy sạch nhé.',
              'No, stop! It looks clear, yet water passing through the exhaust holds soot and toxic substances. The pipe is also very hot and burns, and exhaust fumes are toxic. Let us step far back and wash hands indoors with clean tap water.'),
            explain: q('Câu trả lời tốt ngăn em ngay và nêu đủ ba ý: nước từ ống pô lẫn muội và chất độc; ống pô nóng gây bỏng và khói xe có khí độc nên phải lùi xa; vào rửa tay bằng nước máy sạch.',
              'A strong reply stops the child right away and covers three points: exhaust water holds soot and toxins, hot pipes burn and fumes are toxic so step back, and use clean tap water instead.')
          }
        ],
        mission: q('Cùng người lớn đứng trên lề hoặc trong sân, cách xe ít nhất 3 m, không đứng sau đuôi xe; quan sát 10 xe hơi lúc sáng sớm và 10 xe lúc trưa. Kẻ bảng ghi giờ, trời mát hay nóng, có giọt nước ở miệng ống không, rồi viết 2 câu: lúc nào thấy nhiều xe nhỏ nước hơn, và 20 xe đã đủ nói chắc chưa.',
          'With an adult, stand on the pavement or in a yard at least 3 m from cars and never behind one; observe 10 cars at dawn and 10 at noon. Make a table of time, cool or hot weather, and whether water drips, then write 2 sentences: when more cars dripped, and whether 20 cars is enough to be sure.')
      },
      review: {
        cards: [
          { id: 'c8op-r1', front: q('Vì sao xe đổ toàn xăng mà sáng sớm nổ máy lại nhỏ nước từ ống pô?', 'Why does a petrol car drip water from its exhaust on a cold morning?'),
            back: q('Xăng chứa carbon và hydrogen; khi cháy với oxygen trong máy tạo CO₂ và hơi nước. Hơi nước gặp ống pô lạnh buổi sáng thì ngưng tụ thành giọt.', 'Petrol holds carbon and hydrogen; burning with oxygen makes CO₂ and water vapour, which condenses into drops inside the cold morning pipe.') },
          { id: 'c8op-r2', front: q('Đốt 1 kg xăng tạo ra khoảng bao nhiêu nước, và xe thải bao nhiêu nước mỗi km?', 'About how much water does burning 1 kg of petrol make, and how much per km?'),
            back: q('Theo Bộ Năng lượng Hoa Kỳ (2014), đốt 1 kg xăng tạo khoảng 1,4 kg nước; một chiếc xe hơi chạy xăng thải khoảng 93 g nước mỗi km.', 'Per the US Dept. of Energy (2014), burning 1 kg of petrol makes about 1.4 kg of water, and a petrol car emits about 93 g per km.') },
          { id: 'c8op-r3', front: q('Vì sao đốt 1 kg xăng lại tạo ra tới khoảng 1,4 kg nước mà không trái bảo toàn khối lượng?', 'Why can 1 kg of petrol form about 1.4 kg of water without breaking conservation of mass?'),
            back: q('Vì phản ứng còn lấy thêm một lượng lớn oxygen từ không khí; tổng khối lượng xăng và oxygen vẫn bằng tổng khối lượng CO₂ và nước.', 'Because the reaction also takes a large mass of oxygen from the air; total petrol plus oxygen still equals total CO₂ plus water.') },
          { id: 'c8op-r4', front: q('Vì sao chạy đường xa một giờ thì miệng ống pô khô dù máy vẫn đang nổ?', 'Why does the tailpipe stay dry after a 1-hour drive even while idling?'),
            back: q('Xăng vẫn cháy tạo hơi nước, nhưng ống pô đã nóng nên hơi nước không ngưng tụ thành giọt mà thoát thẳng ra ngoài ở dạng hơi.', 'Petrol still burns to make vapour, yet the hot pipe stops condensation so water leaves straight into the air as vapour.') },
          { id: 'c8op-r5', front: q('Cần giữ quy tắc an toàn nào quanh xe đang nổ máy và ống pô?', 'What safety rules apply around a running car and its exhaust?'),
            back: q('Đứng xa ống pô và đuôi xe đang nổ máy; không nổ máy trong nhà hay ga ra kín vì khói có khí CO rất độc. Hít khói thấy nhức đầu, chóng mặt: ra chỗ thoáng ngay, gọi 115 hoặc 113.', 'Stay clear of the exhaust and rear of a running car; never run an engine indoors or in a closed garage because of deadly CO gas. Headache or dizziness from fumes: get to fresh air at once, call 115 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
