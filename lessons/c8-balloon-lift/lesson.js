/* Lesson: c8-balloon-lift — Heli nặng gấp đôi hydrogen, sao bóng vẫn nâng gần bằng nhau? /
 * Helium is twice as heavy as hydrogen, so why is its lift nearly equal?:
 * vì sao cùng thể tích, nhiệt độ và áp suất thì hai khí có cùng số mol; sức nâng của bóng do hiệu giữa
 * khối lượng không khí bị chiếm chỗ và khối lượng khí bên trong, rồi trừ thêm khối lượng vỏ và dây;
 * vì sao heli (4 g/mol) nặng gấp đôi hydrogen (2 g/mol) nhưng vẫn đạt khoảng 93 % sức nâng của hydrogen;
 * vì sao bóng quá nhỏ bơm heli vẫn nằm dưới đất, vì sao bóng cao su xẹp nhanh hơn bóng màng tráng kim;
 * chọn bóng an toàn cho lễ hội và nguyên tắc an toàn với bóng bay bơm khí nhẹ
 * (bài mở rộng của bài Mol và tỉ khối chất khí, KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Chemistry LibreTexts (Petrucci) 6.8,
 *   https://chem.libretexts.org/Bookshelves/General_Chemistry/Map:_General_Chemistry_(Petrucci_et_al.)/06:_Gases/6.8:_Gas_Properties_Relating_to_the_Kinetic-Molecular_Theory [trích]:
 *   M heli 4,00 g/mol, không khí trung bình khoảng 29 g/mol; heli thoát qua lỗ rất nhỏ của vỏ cao su nhanh hơn
 *   không khí khoảng 2,7 lần nên bóng cao su mau mất sức nâng; bóng màng Mylar giữ được nhiều ngày.
 * - UC Santa Barbara, Helium-filled balloon,
 *   https://web.physics.ucsb.edu/~lecturedemonstrations/Composer/Pages/36.39.html [trích]:
 *   1 lít heli nâng khoảng 1,02 g, 1 lít hydrogen khoảng 1,10 g (hơn chừng 8 %), kể cả phần vỏ bóng;
 *   hơn chút ít không đáng để dùng khí dễ cháy.
 * - FAA Balloon Flying Handbook ch. 11,
 *   https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/Balloon_Flying_Handbook_FAA-H-8083-11B/bfh_chapter_11.pdf [trích]:
 *   sức nâng = khối lượng không khí trừ khối lượng khí nâng; hydrogen nâng hơn heli khoảng 8 %.
 * - Sprott, Physics Demonstrations,
 *   https://sprott.physics.wisc.edu/demobook/CHAPTER2.HTM [trích]:
 *   khí có M bằng 0 cũng chỉ nâng hơn hydrogen 7 %.
 * - Messer, Balloon helium,
 *   https://specialtygases.messergroup.com/balloon-helium [trích]:
 *   bóng cao su mất khí sau khoảng 14–16 giờ; không được hít heli vì đẩy hết oxygen trong phổi;
 *   ở đó cấm bơm bóng bằng hydrogen.
 * - H2Tools/PNNL,
 *   https://h2tools.org/sites/default/files/Safety_Considerations_for_Hydrogen_and_Fuel_Cell_Applications.pdf [trích]:
 *   hydrogen cháy được khi chiếm 4–75 % trong không khí, cần rất ít năng lượng để bén lửa, ngọn lửa gần như không thấy.
 * - Công an tỉnh Thanh Hoá (08/08/2024),
 *   http://congan.thanhhoa.gov.vn/pccc-va-cnch/ (bài cảnh báo bóng bơm khí hydrogen trong lễ khai giảng) [trích]:
 *   ngày 05/09/2023 một chùm bóng nổ ở lễ khai giảng làm 10 học sinh bị bỏng; khuyên dùng heli, hạn chế số bóng.
 * - Cục Cảnh sát PCCC và CNCH, qua VietNamNet (08/12/2023),
 *   https://vietnamnet.vn/bong-bay-bom-khi-hydro-qua-bom-co-the-phat-no-bat-ky-luc-nao-2221691.html [trích]:
 *   không để bóng trong ô tô hay gần bếp, đèn; không buộc nhiều quả thành chùm; không dùng lửa cắt dây.
 * - VnExpress (06/09/2023),
 *   https://vnexpress.net/nguy-co-mat-mang-do-no-bong-bay-chua-khi-hydro-4649943.html [trích]:
 *   nhìn bằng mắt không phân biệt được hydrogen với heli; hydrogen rẻ bằng khoảng 1/4 heli nên có người vẫn dùng.
 *
 * Quy ước số liệu: ở 25 °C, 1 bar, 1 mol khí chiếm 24,79 L. Coi áp suất bên trong bóng bằng bên ngoài (ghi rõ
 * "coi như" trong bài). Mọi số mol, khối lượng vỏ, bảng cỡ bóng, thẻ giấy và tình huống trong trò chơi và
 * bài tập là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-balloon-lift/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, balloon = D.balloon, flame = D.flame,
    checkMark = D.checkMark, crossMark = D.crossMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', SLATE = '#64748b', PURPLE = '#7c3aed',
    H2_FILL = '#fde68a', HE_FILL = '#bae6fd', NE_FILL = '#ddd6fe';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g\/mol|mol|%|kg|g|L|cm|m|°C|bar|giờ|ngày)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (g\/mol|mol|%|kg|g|L|cm|m|°C|bar|hours?|days?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: two equal balloons H2 and He -> lift ? ---------- */
  var figHook = card(
    balloon(84, 88, 36, 40, H2_FILL, AMBER, 24) + same(84, 96, 'H₂') +
    balloon(184, 88, 36, 40, HE_FILL, BLUE, 24) + same(184, 96, 'He') +
    rect(256, 36, 126, 124, '#ffffff', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(319, 112, '?', RED, 40) +
    lab(134, 200, 'cùng thể tích', 'equal volume', INK) +
    lab(319, 200, 'sức nâng?', 'lift?', BLUE),
    236
  );

  /* ---------- learning part 1: equal moles, displaced air, net lift ---------- */
  var figSameMol = card(
    balloon(100, 88, 36, 40, H2_FILL, AMBER, 20) + same(100, 96, 'H₂') +
    same(200, 96, '=', INK, 30) +
    balloon(300, 88, 36, 40, HE_FILL, BLUE, 20) + same(300, 96, 'He') +
    lab(200, 198, 'cùng cỡ → cùng số mol', 'equal size → equal moles', BLUE),
    236
  );

  var figDisplace = card(
    balloon(98, 84, 38, 42, HE_FILL, BLUE, 18) + same(98, 92, 'n', BLUE) +
    go(162, 84, 218, 84, SURF, 5) +
    rect(236, 36, 140, 108, '#ffffff', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(306, 100, '29·n g', BLUE, 22) +
    lab(98, 198, 'bóng khí', 'balloon', INK) +
    lab(296, 198, 'khí bên ngoài', 'outside air', BLUE),
    244
  );

  var figNetLift = card(
    rect(20, 14, 360, 58, '#e0f2fe', SURF, 2, 10) +
    lab(200, 38, 'không khí bị chiếm chỗ', 'displaced outside air', BLUE) +
    rect(20, 86, 174, 58, '#fef3c7', AMBER, 2, 10) +
    lab(107, 110, '− khí nhẹ', '− light gas', AMBER) +
    rect(206, 86, 174, 58, '#f1f5f9', SLATE, 2, 10) +
    lab(293, 110, '− vỏ và dây', '− shell, cord', SLATE) +
    rect(20, 168, 360, 62, '#dcfce7', GREEN, 2.5, 10) +
    lab(200, 194, '= phần nâng được', '= extra load', GREEN),
    252
  );

  /* ---------- learning part 2: 1 mol lift gap, safety comparison, look identical, tiny spark ---------- */
  var figLiftCompare = card(
    rect(16, 16, 174, 152, '#fef3c7', AMBER, 2, 10) +
    same(103, 52, 'H₂', AMBER, 24) +
    same(103, 98, '29 − 2 = 27', INK, 22) +
    lab(103, 134, '27 g nâng', '27 g lift', AMBER) +
    rect(210, 16, 174, 152, '#e0f2fe', SURF, 2, 10) +
    same(297, 52, 'He', BLUE, 24) +
    same(297, 98, '29 − 4 = 25', INK, 22) +
    lab(297, 134, '25 g nâng', '25 g lift', BLUE) +
    lab(200, 204, 'heli đạt khoảng 93 %', 'helium gets about 93 %', GREEN),
    248
  );

  var figSafetyCompare = card(
    rect(16, 16, 174, 152, '#fef2f2', RED, 2, 10) +
    balloon(84, 88, 30, 34, H2_FILL, AMBER, 16) + same(84, 96, 'H₂') +
    flame(154, 110, 38) + crossMark(154, 44, 9) +
    rect(210, 16, 174, 152, '#dcfce7', GREEN, 2, 10) +
    balloon(280, 88, 30, 34, HE_FILL, BLUE, 16) + same(280, 96, 'He') +
    checkMark(350, 44) +
    lab(103, 206, 'H₂: dễ cháy', 'H₂: flammable', RED) +
    lab(295, 206, 'He không cháy', 'He never burns', GREEN),
    252
  );

  var figLookSame = card(
    balloon(112, 84, 36, 40, '#fca5a5', RED, 20) + same(112, 92, '?', RED, 28) +
    same(200, 92, '≈', SLATE, 30) +
    balloon(288, 84, 36, 40, '#fca5a5', RED, 20) + same(288, 92, '?', RED, 28) +
    lab(200, 198, 'nhìn ngoài giống hệt nhau', 'identical by sight', RED),
    248
  );

  var figSpark = card(
    balloon(96, 86, 34, 38, H2_FILL, AMBER, 16) + same(96, 94, 'H₂') +
    path('M186,86 H206 M196,76 V96 M189,79 L203,93 M203,79 L189,93', RED, 3, ' stroke-linecap="round"') +
    go(222, 86, 260, 86, RED, 5) +
    flame(318, 124, 72) +
    lab(200, 196, 'chỉ cần tia lửa nhỏ', 'a tiny spark ignites it', RED),
    244
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    balloon(100, 68, 32, 36, H2_FILL, AMBER, 14) + same(100, 76, 'H₂') +
    same(200, 76, '≈ 93 %', GREEN, 22) +
    balloon(300, 68, 32, 36, HE_FILL, BLUE, 14) + same(300, 76, 'He') +
    path('M20,136 H380', '#cbd5e1', 2) +
    path('M200,144 V266', '#cbd5e1', 2) +
    lab(100, 174, 'hiệu 29 − M', 'gap 29 − M', BLUE) +
    lab(300, 174, 'trừ vỏ và dây', 'minus shell', AMBER) +
    lab(100, 232, 'He không cháy', 'He never burns', GREEN) +
    lab(300, 232, 'xa lửa, điện', 'no fire, lines', RED),
    274
  );

  /* ---------- question figures (NO answers shown!) ---------- */
  var figC1 = card(
    rect(14, 14, 372, 134, '#0f172a', LINE, 2, 12) +
    dot(44, 34, 2, '#ffffff') + dot(176, 30, 2, '#ffffff') + dot(268, 38, 2, '#ffffff') + dot(358, 32, 2, '#ffffff') +
    rect(14, 148, 372, 28, '#94a3b8', LINE, 2, 6) +
    dot(76, 162, 5, '#64748b') + dot(236, 160, 6, '#64748b') + dot(336, 164, 4, '#64748b') +
    balloon(96, 84, 34, 36, H2_FILL, AMBER, 0) + same(96, 92, 'H₂') +
    balloon(204, 84, 34, 36, HE_FILL, BLUE, 0) + same(204, 92, 'He') +
    rect(276, 42, 92, 86, '#1e293b', '#94a3b8', 2, 10, ' stroke-dasharray="6 4"') +
    same(322, 98, '?', '#fde047', 40) +
    lab(200, 206, 'trên Mặt Trăng', 'on the Moon', INK),
    244
  );

  var figC2 = card(
    rect(36, 108, 18, 62, '#cbd5e1', LINE, 2, 2) +
    rect(194, 108, 18, 62, '#cbd5e1', LINE, 2, 2) +
    path('M45,108 Q124,42 203,108', BLUE, 4) +
    dot(54, 76, 11, HE_FILL, BLUE) + dot(86, 56, 11, H2_FILL, AMBER) +
    dot(124, 48, 11, '#fca5a5', RED) + dot(162, 56, 11, '#bbf7d0', GREEN) +
    dot(194, 76, 11, NE_FILL, PURPLE) +
    rect(254, 42, 124, 120, '#ffffff', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(316, 116, '?', RED, 40) +
    lab(200, 202, 'chọn bóng nào cho cổng?', 'which balloons for the gate?', BLUE),
    240
  );

  var figP1 = card(
    go(42, 126, 42, 46, BLUE, 5) +
    balloon(102, 78, 36, 40, HE_FILL, BLUE, 20) + same(102, 86, 'He') +
    same(200, 90, '?', RED, 34) +
    go(238, 126, 238, 46, BLUE, 5) +
    balloon(298, 78, 36, 40, NE_FILL, PURPLE, 20) + same(298, 86, 'Ne') +
    lab(102, 204, '4 g mỗi mol', '4 g per mol', BLUE) +
    lab(298, 204, '20 g mỗi mol', '20 g per mol', PURPLE),
    252
  );

  var figP2 = card(
    balloon(84, 86, 34, 38, H2_FILL, AMBER, 18) + same(84, 94, 'H₂') +
    balloon(192, 86, 34, 38, HE_FILL, BLUE, 18) + same(192, 94, 'He') +
    rect(264, 42, 118, 102, '#ffffff', RED, 2, 12, ' stroke-dasharray="6 4"') +
    same(323, 106, '× 2 ?', RED, 28) +
    lab(200, 200, 'nâng gấp đôi là sai ở đâu?', 'where is “twice lift” wrong?', RED),
    244
  );

  var figP3 = card(
    balloon(96, 86, 36, 40, H2_FILL, AMBER, 18) + same(96, 94, 'H₂') +
    same(200, 96, '?', RED, 34) +
    '<circle cx="304" cy="86" r="38" fill="#ffffff" stroke="' + LINE + '" stroke-width="3.5"/>' +
    same(304, 94, '0', BLUE, 24) +
    lab(96, 200, 'bóng H₂', 'H₂ balloon', AMBER) +
    lab(304, 200, 'chân không', 'vacuum', BLUE),
    248
  );

  var figP4 = card(
    balloon(84, 84, 36, 40, HE_FILL, BLUE, 20) + same(84, 92, 'He') +
    rect(152, 16, 232, 56, '#e0f2fe', SURF, 2, 10) +
    lab(268, 39, '0,5 mol heli', '0.5 mol helium', BLUE) +
    rect(152, 84, 232, 56, '#f1f5f9', SLATE, 2, 10) +
    lab(268, 107, 'vỏ, dây: 3,5 g', 'shell: 3.5 g', INK) +
    rect(18, 166, 174, 58, '#fef9c3', AMBER, 2, 10) +
    lab(105, 190, 'mỗi thẻ 2 g', '2 g per card', AMBER) +
    rect(210, 166, 174, 58, '#ffffff', RED, 2, 10, ' stroke-dasharray="6 4"') +
    lab(297, 190, 'mấy thẻ?', 'how many?', RED),
    242
  );

  var figP5 = card(
    balloon(56, 26, 14, 16, HE_FILL, BLUE, 8) +
    rect(328, 16, 32, 26, '#fef3c7', AMBER, 2, 4) +
    path('M344,16 V42 M328,29 H360', RED, 2) +
    rect(22, 66, 68, 68, '#dbeafe', BLUE, 3, 10) + same(56, 108, '1', BLUE, 28) +
    go(94, 100, 114, 100, LINE, 4) +
    rect(118, 66, 68, 68, '#dbeafe', BLUE, 3, 10) + same(152, 108, '2', BLUE, 28) +
    go(190, 100, 210, 100, LINE, 4) +
    rect(214, 66, 68, 68, '#dbeafe', BLUE, 3, 10) + same(248, 108, '3', BLUE, 28) +
    go(286, 100, 306, 100, LINE, 4) +
    rect(310, 66, 68, 68, '#dbeafe', BLUE, 3, 10) + same(344, 108, '4', BLUE, 28),
    190
  );

  var figP6 = card(
    rect(16, 12, 80, 56, '#e0f2fe', SURF, 2, 8) + lab(56, 35, 'Cỡ', 'Size', BLUE) +
    rect(104, 12, 140, 56, '#e0f2fe', SURF, 2, 8) + lab(174, 35, 'Khí nâng', 'Gas lift', BLUE) +
    rect(252, 12, 132, 56, '#e0f2fe', SURF, 2, 8) + lab(318, 35, 'Vỏ bóng', 'Shell', BLUE) +
    rect(16, 76, 80, 54, '#fef2f2', RED, 2, 8, ' class="size-row"') + same(56, 110, 'S ?', RED, 22) +
    rect(104, 76, 140, 54, '#fef2f2', RED, 2, 8) + lab(174, 98, '1,8 g', '1.8 g', INK) +
    rect(252, 76, 132, 54, '#fef2f2', RED, 2, 8) + lab(318, 98, '2,6 g', '2.6 g', RED) +
    rect(16, 136, 80, 54, '#ffffff', SLATE, 2, 8, ' class="size-row"') + same(56, 170, 'M', INK, 22) +
    rect(104, 136, 140, 54, '#ffffff', SLATE, 2, 8) + lab(174, 158, '4,5 g', '4.5 g', INK) +
    rect(252, 136, 132, 54, '#ffffff', SLATE, 2, 8) + lab(318, 158, '3,1 g', '3.1 g', INK) +
    rect(16, 196, 80, 54, '#ffffff', SLATE, 2, 8, ' class="size-row"') + same(56, 230, 'L', INK, 22) +
    rect(104, 196, 140, 54, '#ffffff', SLATE, 2, 8) + lab(174, 218, '11,2 g', '11.2 g', INK) +
    rect(252, 196, 132, 54, '#ffffff', SLATE, 2, 8) + lab(318, 218, '3,9 g', '3.9 g', INK),
    256
  );

  var figA1 = card(
    path('M16,24 H188', LINE, 3) + path('M16,174 H188', SLATE, 2.5) +
    balloon(102, 68, 36, 40, HE_FILL, BLUE, 26) + same(102, 76, 'He') +
    path('M200,16 V180', '#cbd5e1', 2) +
    path('M212,24 H384', LINE, 3) + path('M212,174 H384', SLATE, 2.5) +
    go(278, 52, 278, 96, RED, 4) +
    balloon(278, 134, 22, 24, HE_FILL, BLUE, 8) +
    same(346, 98, '?', RED, 36) +
    lab(102, 206, 'tối qua', 'last night', BLUE) +
    lab(298, 206, 'sáng nay', 'next morning', RED),
    248
  );

  var figA2 = card(
    balloon(56, 84, 20, 24, '#fca5a5', RED, 0) +
    balloon(96, 84, 20, 24, '#fca5a5', RED, 0) +
    balloon(76, 62, 20, 24, '#fca5a5', RED, 0) +
    path('M56,113 L76,148 M96,113 L76,148 M76,91 L76,148', SLATE, 2) +
    rect(152, 46, 86, 96, '#ffffff', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(195, 108, '?', RED, 40) +
    rect(264, 58, 106, 32, '#cbd5e1', LINE, 2, 6) +
    '<polygon points="280,58 294,38 342,38 356,58" fill="#e2e8f0" stroke="' + LINE + '" stroke-width="2" stroke-linejoin="round"/>' +
    dot(286, 92, 9, LINE) + dot(348, 92, 9, LINE) +
    rect(310, 134, 14, 34, '#fde68a', AMBER, 2, 2) + flame(317, 132, 22) +
    lab(98, 204, 'bóng lạ', 'unknown gas', RED) +
    lab(296, 204, 'ô tô kín, nến', 'car, candle', INK),
    244
  );

  var figA3 = card(
    '<polygon points="74,34 36,100 112,100" fill="#fef08a" stroke="' + RED + '" stroke-width="4" stroke-linejoin="round"/>' +
    path('M74,54 V78', RED, 5, ' stroke-linecap="round"') + dot(74, 90, 3.8, RED) +
    balloon(74, 156, 22, 26, H2_FILL, AMBER, 0) + flame(112, 174, 28) + crossMark(74, 156, 22) +
    '<circle cx="200" cy="110" r="46" fill="#fef2f2" stroke="' + RED + '" stroke-width="4"/>' +
    flame(200, 132, 46) + crossMark(200, 110, 22) +
    rect(274, 30, 108, 162, '#dcfce7', GREEN, 2.5, 12) +
    dot(300, 88, 12, HE_FILL, BLUE) + dot(328, 72, 12, H2_FILL, AMBER) + dot(356, 88, 12, '#fca5a5', RED) +
    checkMark(328, 152),
    222
  );

  var altSameMol = q('Hai quả bóng cùng kích thước chứa H₂ và He nối bằng dấu bằng: cùng cỡ nên cùng số mol khí.',
    'Two equal-sized balloons holding H₂ and He linked by an equals sign: equal size means equal moles of gas.');
  var altNetLift = q('Sơ đồ phép trừ: không khí bị chiếm chỗ trừ khí nhẹ bên trong và trừ vỏ, dây ra phần nâng được.',
    'Subtraction diagram: displaced outside air minus light gas inside and minus shell and string equals the extra load.');
  var altSafety = q('Bên trái là bóng H₂ cạnh ngọn lửa kèm dấu gạch chéo đỏ. Bên phải là bóng He kèm dấu tích xanh không cháy.',
    'On the left an H₂ balloon beside a flame with a red cross. On the right an He balloon with a green tick showing it never burns.');
  var altLookSame = q('Hai quả bóng giống hệt nhau có dấu hỏi bên trong, bên dưới ghi nhìn ngoài giống hệt nhau.',
    'Two identical balloons with question marks inside, captioned identical by sight.');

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
    id: 'c8-balloon-lift',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng về mol khí. Heli nặng gấp đôi hydrogen, sao bóng nâng gần bằng nhau?',
      'Gas-mole extension. Helium is twice as heavy as hydrogen, so why is its lift nearly equal?'),
    terms: [
      q('khí heli (He)', 'helium (He)'),
      q('khí hydrogen (H₂)', 'hydrogen (H₂)'),
      q('sức nâng của bóng', 'balloon lift'),
      q('không khí bị chiếm chỗ', 'displaced air'),
      q('khối lượng vỏ bóng', 'balloon shell mass')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'THVL Tổng Hợp', verified: '2026-12-27', title: q('Cẩn trọng với bóng bay bơm khí hydrogen', 'Take care with hydrogen balloons (Vietnamese)'), url: 'https://www.youtube.com/watch?v=ZSmrGD0TFBo' },
      { kind: 'video', lang: 'en', source: 'McMaster Chem', verified: '2026-12-27', title: q('Bóng heli và bóng hydrogen (tiếng Anh)', 'Helium vs Hydrogen Balloons'), url: 'https://www.youtube.com/watch?v=CHEvPjhuQxw' }
    ],
    steps: {
      hook: {
        scenario: q('Trên sân trường, giả sử có hai quả bóng giống hệt nhau và bơm căng bằng nhau: một quả chứa khí hydrogen, một quả chứa khí heli. Khí heli nặng gấp đôi khí hydrogen.',
          'In a schoolyard, suppose two identical balloons are inflated to the same size: one holds hydrogen gas and one holds helium gas. Helium is twice as heavy as hydrogen.'),
        prompt: q('Theo con, sức nâng của quả bóng heli so với quả bóng hydrogen thế nào?',
          'How does the helium balloon’s lift compare with the hydrogen balloon’s?'),
        figure: { svg: figHook, alt: q('Hai quả bóng cùng kích thước ghi H₂ và He đặt cạnh khung dấu hỏi về sức nâng.',
          'Two equal-sized balloons labelled H₂ and He beside a question mark box asking about lift.') },
        options: [
          { text: q('Chỉ nâng được bằng một nửa vì khí nặng gấp đôi', 'Only half as much since the gas is twice as heavy') },
          { text: q('Vẫn nâng được gần bằng quả bóng hydrogen', 'Still nearly as much as the hydrogen one') },
          { text: q('Nặng quá nên quả bóng heli không bay lên nổi', 'Too heavy for the helium balloon to rise at all') }
        ],
        answer: 1,
        reveal: q('Quả bóng heli vẫn nâng được gần bằng quả bóng hydrogen, chỉ kém một chút thôi. Điều quyết định sức nâng không chỉ là độ nặng của khí bên trong, mà là khoảng chênh giữa không khí bên ngoài bị nó chiếm chỗ và khí ở trong bóng.',
          'The helium balloon still lifts nearly as much as the hydrogen one, only a little less. What sets the lift is not just how heavy the gas inside is, but the gap between the outside air it displaces and the gas inside.')
      },
      explore: {
        intro: q('Mọi số mol, khối lượng vỏ và tình huống dưới đây đều là giả sử, coi như áp suất trong bóng bằng bên ngoài. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All mole counts, shell masses and situations below are made up, treating pressure inside the balloon as equal to outside. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'c8-balloon-lift/lab',
        tasks: [
          { id: 'c8bl-t1', auto: true, text: q('Mở Quả nào kéo được nặng hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which balloon lifts more? Get 4 cases right on the first guess.') },
          { id: 'c8bl-t2', auto: true, text: q('Mở Làm gì với chùm bóng? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What to do with the balloons? Get 4 cases right on the first guess.') },
          { id: 'c8bl-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao một quả bóng heli to hơn có thể kéo được vật nặng hơn quả bóng hydrogen nhỏ hơn?', 'Answer for yourself, then tick: why can a bigger helium balloon lift more than a smaller hydrogen balloon?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Sức nâng của quả bóng đến từ đâu?', 'Where does a balloon’s lift come from?'),
            items: [
              { svg: figSameMol, alt: altSameMol,
                text: q('Cùng thể tích, nhiệt độ và áp suất, hai khí có cùng số mol (coi áp suất trong bóng bằng ngoài).', 'At equal volume, temperature and pressure, two gases hold equal moles (treating inside pressure as equal to outside).') },
              { svg: figDisplace, alt: q('Quả bóng chứa n mol khí có mũi tên chỉ sang khối không khí bên ngoài nặng 29·n gam.', 'A balloon holding n mol of gas points to displaced outside air weighing 29·n grams.'),
                text: q('Quả bóng chứa n mol khí chiếm chỗ đúng n mol không khí bên ngoài, nặng khoảng 29·n gam.', 'A balloon holding n mol of gas displaces n mol of outside air, weighing about 29·n grams.') },
              { svg: figNetLift, alt: altNetLift,
                text: q('Phần nâng được bằng không khí bị chiếm chỗ trừ khí trong bóng, rồi trừ thêm khối lượng vỏ và dây.', 'The extra load equals displaced air minus the gas inside, minus the mass of the shell and string.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8bl-c1', 'explain',
              q('Trên Mặt Trăng không có không khí. Giả sử đem hai quả bóng vỏ cứng, một chứa hydrogen, một chứa heli lên đó rồi thả tay. Chuyện gì xảy ra?',
                'There is no air on the Moon. Suppose you take two rigid balloons, one with hydrogen and one with helium, and let go. What happens?'),
              [
                [q('Cả hai bay lên nhanh hơn vì không còn không khí cản lại', 'Both rise faster since no air is left to slow them down'),
                  q('Không khí cản gió thật, nhưng chính không khí bên ngoài đang tạo ra lực nào đẩy bóng lên?', 'Air resists motion, yet what upward push does outside air normally give a balloon?')],
                [q('Quả hydrogen vẫn bay lên còn quả heli thì rơi xuống', 'Hydrogen still rises while heavier helium falls'),
                  q('Trên Mặt Trăng không có không khí bị chiếm chỗ. Khi đó có lực đẩy nào nâng quả hydrogen lên không?', 'On the Moon there is no displaced air. Is there any buoyant push left to lift hydrogen?')],
                [q('Cả hai cùng rơi xuống vì không có không khí để đẩy lên', 'Both fall down since there is no air to push them up'),
                  q('Mọi khí đều bị lực hút kéo xuống; không có không khí xung quanh thì không có lực đẩy lên.', 'Every gas has weight; without surrounding air there is no upward push.'), true]
              ],
              q('Bóng bay không tự bay lên mà nhờ khối không khí nặng hơn xung quanh đẩy lên. Trên Mặt Trăng không có không khí nên cả hai quả đều rơi như hòn đá.',
                'Balloons do not rise on their own; heavier surrounding air pushes them up. With no air on the Moon, both fall like stones.'),
              { svg: figC1, alt: q('Bầu trời đen và mặt đất xám trên Mặt Trăng với hai quả bóng vỏ cứng ghi H₂ và He cạnh khung dấu hỏi.', 'Black sky and grey Moon ground with two rigid balloons labelled H₂ and He beside a question mark box.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Khí nhẹ tự bay lên vì không bị Trái Đất hút”? Không. Mọi khí đều có khối lượng; bóng lên nhờ không khí nặng hơn đẩy lên.', '“Light gas rises because Earth does not pull it”? No. Every gas has mass; a balloon rises because heavier air pushes it up.') },
          {
            type: 'chain',
            title: q('Chọn khí và dùng bóng bay an toàn', 'Choosing gas and using balloons safely'),
            items: [
              { svg: figLiftCompare, alt: q('Hai khung so 1 mol khí: H₂ có 29 trừ 2 bằng 27 g nâng; He có 29 trừ 4 bằng 25 g nâng, đạt khoảng 93 %.', 'Two boxes comparing 1 mol of gas: H₂ gives 29 minus 2 equals 27 g lift; He gives 29 minus 4 equals 25 g lift, about 93 %.'),
                text: q('Với 1 mol khí (24,79 L), hydrogen nâng 27 g còn heli nâng 25 g, đạt khoảng 93 %.', 'For 1 mol of gas (24.79 L), hydrogen lifts 27 g and helium lifts 25 g, about 93 %.') },
              { svg: figSafetyCompare, alt: altSafety,
                text: q('Heli chỉ kém hydrogen một chút sức nâng nhưng không cháy. Hydrogen rất dễ bén lửa và nổ mạnh.', 'Helium lifts only slightly less than hydrogen yet never burns. Hydrogen ignites very easily and can explode.') },
              { svg: figLookSame, alt: altLookSame,
                text: q('Nhìn bằng mắt không phân biệt được bóng heli với bóng hydrogen. Bóng không rõ khí coi như dễ cháy.', 'You cannot tell helium from hydrogen by sight. Treat any balloon of unknown gas as flammable.') },
              { svg: figSpark, alt: q('Bóng H₂ ở bên trái gặp tia lửa nhỏ màu đỏ, mũi tên chỉ sang ngọn lửa lớn ở bên phải.', 'An H₂ balloon on the left meeting a small red spark, pointing to a tall flame on the right.'),
                text: q('Hydrogen cháy được khi chiếm 4–75 % trong không khí, chỉ cần tia lửa rất nhỏ và ngọn lửa khó thấy.', 'Hydrogen burns at 4–75 % in air, needs only a tiny spark, and its flame is nearly invisible.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Hydrogen rẻ bằng khoảng một phần tư heli nên có người vẫn dùng, dù nhiều nơi đã cấm bơm bóng bằng khí này vì nguy cơ cháy nổ.', 'Hydrogen costs about a quarter as much as helium, so some still use it, even though many places ban hydrogen balloons over fire risk.') },
          {
            type: 'check',
            question: mc('c8bl-c2', 'real-world',
              q('Ban tổ chức lễ khai giảng cần trang trí cổng trường bằng bóng bay. Phương án nào vừa an toàn vừa tránh được rủi ro cháy nổ?',
                'School organisers want to decorate the gate with balloons for opening day. Which plan stays safe and avoids fire risk?'),
              [
                [q('Bơm không khí thường gắn khung, hoặc dùng ít bóng heli rõ nguồn', 'Air-filled balloons on a frame, or a few verified helium ones'),
                  q('Không khí thường và heli đều không cháy; gắn khung còn không lo bóng vướng dây điện.', 'Neither regular air nor helium burns, and a frame also stops balloons reaching power lines.'), true],
                [q('Mua bóng hydrogen giá rẻ rồi buộc thành một chùm lớn', 'Buy cheap hydrogen balloons and tie one large bunch'),
                  q('Chùm bóng hydrogen rất dễ bén lửa từ tia lửa nhỏ. Tiết kiệm tiền có đáng đổi lấy nguy cơ nổ không?', 'A bunch of hydrogen balloons ignites from a tiny spark. Is saving money worth an explosion risk?')],
                [q('Mua bóng heli rồi buộc chùm thật to ngay dưới dàn đèn nóng cho nổi bật', 'Buy helium balloons and tie a huge bunch right under hot stage lights'),
                  q('Dàn đèn nóng dễ làm bóng nổ vỡ, còn chùm quá to có dễ vướng dây hay làm mọi người giật mình không?', 'Hot lights can burst the balloons, and might a huge bunch snag wires or startle people?')],
                [q('Trộn nửa heli với nửa hydrogen trong mỗi quả bóng để bớt cháy', 'Mix half helium and half hydrogen in each balloon to stop fire'),
                  q('Hydrogen vẫn cháy khi chiếm 4–75 % trong không khí. Giảm xuống còn một nửa đã hết cháy chưa?', 'Hydrogen still burns at 4–75 % in air. Does cutting it in half stop it from burning?')]
              ],
              q('Trang trí bằng bóng bơm không khí thường gắn khung vừa tiết kiệm vừa không cháy. Nếu cần bóng bay lên, chỉ dùng ít bóng heli rõ nguồn và đặt xa nguồn nhiệt.',
                'Air-filled balloons mounted on a frame are affordable and cannot burn. If floating balloons are needed, use only a few verified helium ones kept away from heat.'),
              { svg: figC2, alt: q('Cổng trường có vòm bóng bay nhiều màu, bên phải là khung nét đứt ghi dấu hỏi chọn loại bóng nào.', 'A school gate arch with colourful balloons beside a dashed question mark box asking which balloons to choose.') })
          },
          { type: 'callout', kind: 'warning', text: q('Bóng không rõ khí coi như dễ cháy: tránh xa lửa, nến, thuốc lá, đèn nóng, phòng kín, ô tô kín; không tự bơm và không buộc chùm to.', 'Treat unknown balloons as flammable: keep away from flames, candles, cigarettes, hot lamps, closed rooms or cars; never self-fill or tie big bunches.') },
          { type: 'callout', kind: 'warning', text: q('Không hít khí bóng bay vì heli đẩy hết oxygen trong phổi. Không thả bóng gần dây điện. Thấy nguy hiểm thì tránh xa và gọi người lớn.', 'Never inhale balloon gas, as helium pushes oxygen out of lungs. Never release balloons near power lines. If unsafe, step back and tell an adult.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: bóng H₂ và bóng He có sức nâng gần bằng nhau (khoảng 93 %), tính theo hiệu 29 trừ M, trừ vỏ dây, chọn He không cháy và tránh lửa, dây điện.', 'Summary diagram: H₂ and He balloons have nearly equal lift (about 93 %), using gap 29 minus M, minus shell and string, choosing non-flammable He and avoiding fire and power lines.') },
        keyPoints: [
          { svg: figSameMol, alt: altSameMol, text: q('Cùng thể tích, nhiệt độ, áp suất thì hai khí cùng số mol.', 'At equal volume, temperature and pressure, gases hold equal moles.') },
          { svg: figNetLift, alt: altNetLift, text: q('Sức nâng còn lại bằng không khí chiếm chỗ trừ khí và vỏ.', 'Net lift equals displaced air minus gas inside and the shell.') },
          { svg: figSafetyCompare, alt: altSafety, text: q('Heli nâng khoảng 93 % hydrogen nhưng không cháy, nên an toàn hơn.', 'Helium gives about 93 % of hydrogen’s lift without burning.') },
          { svg: figLookSame, alt: altLookSame, text: q('Bóng lạ coi như dễ cháy; không hít khí, tránh xa dây điện.', 'Treat unknown balloons as flammable; never inhale; avoid power lines.') }
        ],
        links: [
          { lesson: 'c8-mole', note: q('Bài này mở rộng bài Mol và tỉ khối chất khí: cùng thể tích thì cùng số mol, dùng 29 g/mol của không khí để tính phần chênh sức nâng.', 'This extends The mole and relative density of gases: equal volumes hold equal moles, using air’s 29 g/mol to find the lift difference.') },
          { lesson: 'p8-buoyancy', note: q('Trong không khí cũng có lực đẩy Archimedes bằng sức nặng khối không khí bị chiếm chỗ; quả bóng kéo lên nhờ lực đẩy lớn hơn trọng lượng.', 'Air also exerts Archimedes’ buoyant force equal to the weight of displaced air; a balloon rises when buoyant push exceeds weight.') },
          { lesson: 'c7-molecules', note: q('Heli là khí hiếm, gần như không phản ứng, nên không cháy.', 'Helium is a noble gas that hardly reacts, so it never burns.') }
        ]
      },
      practice: {
        questions: [
          mc('c8bl-p1', 'connect',
            q('Nối với bài Lực đẩy Archimedes. Hai quả bóng cùng cỡ và cùng vỏ: một quả bơm heli (4 g/mol), một quả bơm neon (20 g/mol). Vì sao quả heli kéo dây căng hơn?',
              'Link to Buoyant Force. Two balloons have equal size and shell: one holds helium (4 g/mol), the other neon (20 g/mol). Why does the helium one pull the string harder?'),
            [
              [q('Vì không khí xung quanh đẩy quả bóng heli lên mạnh hơn quả neon', 'Because surrounding air pushes the helium balloon upward harder'),
                q('Hai quả bóng có cùng thể tích nên chiếm chỗ lượng không khí giống hay khác nhau?', 'The two balloons have equal size, so do they displace equal or different amounts of air?')],
              [q('Vì lực đẩy như nhau, nhưng khí heli bên trong nhẹ hơn neon', 'Because air pushes both alike, yet helium inside is lighter'),
                q('Cùng thể tích thì lực đẩy của không khí bằng nhau; trừ khí nhẹ hơn sẽ còn sức nâng lớn hơn.', 'Equal volume gives equal buoyant push; subtracting a lighter gas leaves more net lift.'), true],
              [q('Vì phân tử heli nhỏ hơn nên đập vào vỏ bóng yếu hơn nhiều', 'Because smaller helium atoms hit the rubber shell less hard'),
                q('Áp suất bên trong đang coi như bằng nhau ở cả hai quả bóng. Điều gì làm sức nâng hai quả khác nhau?', 'Inside pressure is treated as equal in both balloons. What makes their net lifts differ?')],
              [q('Vì neon có khối lượng mol lớn hơn nên nặng hơn không khí', 'Because neon has a larger molar mass, heavier than air'),
                q('Không khí trung bình là 29 g/mol, còn neon là 20 g/mol. Vậy neon nặng hơn hay nhẹ hơn không khí?', 'Air averages 29 g/mol while neon is 20 g/mol. Is neon heavier or lighter than air?')]
            ],
            q('Mỗi mol heli chỉ nặng 4 g nên còn 25 g sức nâng, còn neon nặng 20 g chỉ còn 9 g. Cả hai cùng chiếm chỗ 29 g không khí mỗi mol.',
              'One mole of helium weighs only 4 g, leaving 25 g of lift, while neon weighs 20 g, leaving just 9 g. Both displace 29 g of air per mole.'),
            { svg: figP1, alt: q('Hai quả bóng cùng cỡ ghi He (4 g mỗi mol) và Ne (20 g mỗi mol), mỗi quả có mũi tên lực đẩy màu xanh dài bằng nhau và dấu hỏi ở giữa.', 'Two equal-sized balloons labelled He (4 g per mol) and Ne (20 g per mol), each with an equal blue upward arrow and a question mark between them.') }),
          mc('c8bl-p2', 'find-error',
            q('Minh nói: “Khí hydrogen nhẹ bằng một nửa khí heli nên hai quả bóng cùng cỡ thì bóng hydrogen nâng được gấp đôi bóng heli.” Minh sai ở đâu?',
              'Minh says: “Hydrogen is half as heavy as helium, so for equal-sized balloons, hydrogen lifts twice as much as helium.” Where is Minh wrong?'),
            [
              [q('Sai vì cùng thể tích thì bóng hydrogen chứa ít mol hơn một nửa', 'Wrong because equal volume holds half as many moles of hydrogen'),
                q('Cùng thể tích, nhiệt độ và áp suất thì hai khí có số mol khác nhau hay bằng nhau?', 'At equal volume, temperature and pressure, do two gases hold different or equal moles?')],
              [q('Sai vì hai khí đều nhẹ hơn không khí nên nâng bằng hệt nhau', 'Wrong because both are lighter than air, so they lift identically'),
                q('Hydrogen và heli nặng khác nhau, vậy khi trừ khỏi khối lượng không khí thì kết quả có bằng hệt nhau không?', 'Hydrogen and helium have different masses, so can subtracting them from air give the exact same result?')],
              [q('Sai vì khí heli thực ra nhẹ hơn khí hydrogen một chút', 'Wrong because helium is actually lighter than hydrogen'),
                q('Con nhớ lại khối lượng mol: hydrogen là H₂ có hai nguyên tử H, còn heli là He có 4 g/mol.', 'Recall molar masses: hydrogen is H₂ with two H atoms, while helium is He at 4 g/mol.')],
              [q('Sai vì lấy tỉ số khối lượng khí thay cho hiệu với không khí', 'Wrong to divide gas masses instead of subtracting from air'),
                q('Phải lấy không khí trừ khí bên trong; hiệu 27 và 25 gần bằng nhau chứ không gấp đôi.', 'You subtract each gas from air; the gaps 27 and 25 are close, nowhere near double.'), true]
            ],
            q('Sức nâng của khí phụ thuộc phần chênh 29 − M, không tỉ lệ nghịch với khối lượng mol M. Khi M rất nhỏ so với 29, giảm M một nửa chỉ tăng phần chênh thêm ít.',
              'Gas lift depends on the gap 29 − M, not on dividing by molar mass M. When M is far below 29, halving M widens that gap only slightly.'),
            { svg: figP2, alt: q('Bóng H₂ và bóng He cùng cỡ đặt cạnh khung nét đứt đỏ ghi nhân hai dấu hỏi.', 'Equal-sized H₂ and He balloons beside a red dashed box showing times 2 and a question mark.') }),
          mc('c8bl-p3', 'what-if',
            q('Giả sử có một quả bóng cứng không bị bẹp, bên trong hút sạch thành chân không (coi như M = 0 g/mol). So với bóng hydrogen cùng cỡ, sức nâng phần khí của nó thế nào?',
              'Suppose a rigid balloon cannot collapse and is pumped to a vacuum inside (like M = 0 g/mol). Compared with an equal-sized hydrogen balloon, how does its gas lift compare?'),
            [
              [q('Chỉ tăng thêm khoảng 7 %, từ 27 g lên 29 g cho mỗi mol', 'Only about 7 % higher, rising from 27 g to 29 g per mol'),
                q('Không khí chiếm chỗ vẫn là 29 g mỗi mol, nên bỏ nốt 2 g hydrogen chỉ thêm 2 trên 27.', 'Displaced air is still 29 g per mol, so removing the last 2 g of hydrogen adds only 2 over 27.'), true],
              [q('Tăng lên gấp rất nhiều lần vì bên trong không còn nặng nữa', 'Rises many times higher since nothing heavy remains inside'),
                q('Sức nâng tối đa có thể vượt quá khối lượng của chính không khí bị quả bóng chiếm chỗ không?', 'Can the maximum lift ever exceed the mass of the outside air displaced by the balloon?')],
              [q('Tăng gấp đôi nhờ bỏ hết phần khí hydrogen bên trong', 'Doubles once all the hydrogen gas inside is removed'),
                q('Hydrogen chỉ chiếm 2 g trong 29 g mỗi mol không khí. Bỏ đi phần nhỏ đó có làm sức nâng gấp đôi không?', 'Hydrogen is only 2 g out of 29 g per mol of air. Does dropping that tiny slice double the lift?')],
              [q('Giảm về không vì không có khí bên trong để đẩy bóng lên', 'Drops to zero since no gas inside remains to push it up'),
                q('Cái gì mới thật sự đẩy quả bóng lên: khí bên trong hay không khí bên ngoài?', 'What actually pushes a balloon upward: the gas inside, or the outside air?')]
            ],
            q('Mỗi mol không khí bị chiếm chỗ nặng khoảng 29 g, đó là giới hạn trên của sức nâng. Hydrogen đã đạt 27 g mỗi mol nên chân không (29 g) chỉ hơn 2 trên 27, khoảng 7 %.',
              'Each mole of displaced air weighs about 29 g, setting the upper limit of lift. Hydrogen already reaches 27 g per mol, so a vacuum (29 g) adds only 2 over 27, about 7 %.'),
            { svg: figP3, alt: q('Bên trái là quả bóng H₂, bên phải là quả cầu cứng chân không ghi 0, ở giữa là dấu hỏi.', 'On the left an H₂ balloon, on the right a rigid vacuum sphere labelled 0, with a question mark between them.') }),
          {
            id: 'c8bl-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một quả bóng chứa 0,5 mol heli, vỏ và dây nặng 3,5 g; mỗi thẻ giấy nặng 2 g (coi áp suất trong bóng bằng ngoài). Bóng kéo lên được nhiều nhất mấy thẻ giấy?',
              'Suppose a balloon holds 0.5 mol of helium, its shell and string weigh 3.5 g, and each paper card weighs 2 g (treating inside pressure as equal to outside). What is the most paper cards it can lift?'),
            figure: { svg: figP4, alt: q('Quả bóng He bên trái; các khung bên phải ghi 0,5 mol heli, vỏ dây 3,5 g, mỗi thẻ 2 g và câu hỏi mấy thẻ.', 'A helium balloon on the left; boxes showing 0.5 mol helium, shell and string 3.5 g, 2 g per card, and asking how many cards.') },
            answer: 4, tolerance: 0, unit: q('thẻ', 'cards'),
            commonErrors: [
              { value: 6, feedback: q('Con mới chia sức nâng của phần khí cho 2 g mà quên trừ khối lượng vỏ bóng và dây buộc rồi.', 'You divided the gas lift by 2 g and forgot to subtract the mass of the shell and string.') },
              { value: 5, feedback: q('5 thẻ nặng 10 g. Con kiểm lại xem con đã trừ khối lượng khí heli bên trong chưa, hay có đang làm tròn lên từ số lẻ không?', '5 cards weigh 10 g. Check whether you subtracted the helium inside, or rounded up from a fraction.') },
              { value: 9, feedback: q('9 g là khối lượng tối đa quả bóng kéo thêm được. Đề hỏi nhiều nhất mấy tấm thẻ giấy.', '9 g is the maximum extra mass the balloon can pull. The question asks how many paper cards.') }
            ],
            wrongFeedback: q('Con thử kể hết những thứ có khối lượng trong hình, đã tính đủ chưa?', 'Try listing everything with mass in the picture—have you counted them all?'),
            hint: q('Quả bóng phải gánh những gì trước khi gánh tới tấm thẻ đầu tiên?', 'What must the balloon carry before it even lifts the first card?'),
            explain: q('Sức nâng của 0,5 mol heli là 0,5·(29 − 4) = 12,5 g. Trừ vỏ và dây 3,5 g còn 9 g. Vì 4 thẻ nặng 8 g < 9 g còn 5 thẻ nặng 10 g > 9 g, bóng kéo được nhiều nhất 4 thẻ.',
              'The gas lift of 0.5 mol helium is 0.5·(29 − 4) = 12.5 g. Subtracting the 3.5 g shell and string leaves 9 g. Since 4 cards weigh 8 g < 9 g while 5 weigh 10 g > 9 g, it lifts at most 4 cards.')
          },
          {
            id: 'c8bl-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp bốn bước sau theo đúng thứ tự để tính xem một quả bóng heli có nâng nổi món quà nhỏ hay không.',
              'Put these four steps in the right order to work out whether a helium balloon can lift a small gift.'),
            figure: { svg: figP5, alt: q('Bốn ô đánh số 1, 2, 3, 4 nối mũi tên, phía trên ô 1 là quả bóng heli và trên ô 4 là hộp quà nhỏ.', 'Four boxes numbered 1, 2, 3, 4 linked by arrows, with a helium balloon above box 1 and a small gift above box 4.') },
            items: [
              { text: q('Tính số mol heli từ thể tích quả bóng', 'Find the moles of helium from the balloon’s volume') },
              { text: q('Tính khối lượng mà phần khí nâng được', 'Find the mass that the gas inside can lift') },
              { text: q('Trừ khối lượng vỏ bóng và dây buộc', 'Subtract the mass of the shell and string') },
              { text: q('So với khối lượng món quà rồi kết luận', 'Compare with the gift’s mass and decide') }
            ],
            wrongFeedback: q('Con xem đã biết khối lượng phần khí nâng được chưa trước khi trừ vỏ bóng và so với món quà?', 'Do you know how much the gas lifts before subtracting the shell and comparing with the gift?'),
            hint: q('Chưa biết trong bóng có bao nhiêu mol khí thì đã tính được sức nâng của phần khí chưa?', 'Without knowing how many moles of gas are inside, can you find the gas lift yet?'),
            explain: q('Đổi thể tích ra số mol trước, rồi tính sức nâng phần khí và trừ vỏ, dây. Cuối cùng mới so phần còn lại với khối lượng món quà.',
              'Turn volume into moles first, compute the gas lift, and subtract the shell and string. Only then compare what remains with the gift’s mass.')
          },
          mc('c8bl-p6', 'real-world',
            q('Bảng ghi số liệu giả sử của ba cỡ bóng cao su bơm cùng khí heli: bóng S, bóng M và bóng L. Khi thả tay, vì sao bóng S vẫn nằm dưới đất?',
              'The table gives made-up figures for three rubber balloon sizes filled with helium: S, M and L. When released, why does balloon S stay on the ground?'),
            [
              [q('Vì khí heli trong bóng nhỏ bị ép thành khí nặng hơn không khí', 'Because helium inside a small balloon becomes heavier than air'),
                q('Áp suất trong bóng đang coi như bình thường, nên heli vẫn nhẹ hơn không khí. Con nhìn hai cột của bóng S xem.', 'Pressure is treated as normal, so helium is still lighter than air. Compare both columns for balloon S.')],
              [q('Vì vỏ bóng S nặng hơn hẳn vỏ của bóng M và bóng L', 'Because balloon S has a much heavier shell than M and L'),
                q('Con nhìn lại cột vỏ bóng trong bảng: vỏ bóng S là 2,6 g, nhỏ hơn hay lớn hơn vỏ bóng M và L?', 'Check the shell column in the table: is 2.6 g heavier or lighter than the shells of M and L?')],
              [q('Vì phần khí ít nên sức nâng nhỏ hơn khối lượng vỏ bóng S', 'Because the gas lift is smaller than balloon S’s shell mass'),
                q('Bóng S chỉ có 1,8 g sức nâng từ khí, chưa đủ thắng vỏ bóng nặng 2,6 g.', 'Balloon S gets only 1.8 g of gas lift, not enough to beat its 2.6 g shell.'), true],
              [q('Vì bóng nhỏ không chịu lực đẩy của không khí bên ngoài', 'Because a small balloon feels no upward push from air'),
                q('Mọi vật nằm trong không khí đều chiếm chỗ không khí. Bóng S vẫn có 1,8 g sức nâng từ khí đấy thôi.', 'Everything in air displaces air. Balloon S still has 1.8 g of gas lift.')]
            ],
            q('Bóng càng nhỏ thì lượng khí càng ít, trong khi vỏ cao su không giảm nhanh bằng. Ở bóng S, sức nâng của khí (1,8 g) nhỏ hơn khối lượng vỏ (2,6 g) nên bóng không tự bay lên được.',
              'A smaller balloon holds much less gas, while shell mass shrinks more slowly. For balloon S, gas lift (1.8 g) is below shell mass (2.6 g), so it stays on the ground.'),
            { svg: figP6, alt: q('Bảng ba cỡ bóng bơm heli: bóng S khí nâng 1,8 g, vỏ 2,6 g kèm dấu hỏi; bóng M khí nâng 4,5 g, vỏ 3,1 g; bóng L khí nâng 11,2 g, vỏ 3,9 g.', 'Table of three helium balloon sizes: S gas lift 1.8 g, shell 2.6 g with a question mark; M gas lift 4.5 g, shell 3.1 g; L gas lift 11.2 g, shell 3.9 g.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế với bóng bay bơm khí nhẹ. Các tình huống và tên người đều là giả sử.', 'Three real-world situations with light-gas balloons. All scenarios and names are made up.'),
        questions: [
          mc('c8bl-a1', 'explain',
            q('Tối qua Lan mua một quả bóng cao su bơm heli bay sát trần. Sáng hôm sau bóng nhỏ lại và hạ thấp dần xuống sàn, dù nút buộc vẫn chặt. Vì sao?',
              'Last evening Lan bought a rubber helium balloon floating at the ceiling. Next morning it shrank and sank toward the floor, though the knot stayed tight. Why?'),
            [
              [q('Vì heli qua đêm tự phản ứng hoá học thành khí nặng hơn', 'Because overnight helium reacted into a heavier gas'),
                q('Ở lớp 7 con đã học heli là khí hiếm rất bền. Heli có dễ phản ứng hoá học ở nhiệt độ phòng không?', 'In grade 7 you learned helium is a very stable noble gas. Does it react at room temperature?')],
              [q('Vì không khí trong phòng qua đêm mất hẳn lực đẩy', 'Because room air lost its upward push overnight'),
                q('Nếu không khí mất lực đẩy thì vì sao quả bóng lại nhỏ lại và xẹp đi rõ rệt?', 'If room air lost its upward push, why did the balloon visibly shrink?')],
              [q('Vì vỏ cao su hút ẩm nên nặng lên gấp đôi', 'Because rubber absorbed moisture overnight and got heavier'),
                q('Vỏ cao su không thấm nước kiểu đó. Con để ý thêm chi tiết quả bóng đã nhỏ đi so với tối qua.', 'Rubber does not soak up water like that. Notice also that the balloon grew smaller than last night.')],
              [q('Vì heli thoát dần qua lỗ li ti của vỏ cao su', 'Because helium leaks out through tiny pores in rubber'),
                q('Lượng heli giảm làm bóng nhỏ lại và sức nâng giảm dưới khối lượng vỏ.', 'Losing helium shrinks the balloon until gas lift drops below shell mass.'), true]
            ],
            q('Khí nhẹ thoát qua lỗ li ti của vỏ cao su nhanh hơn không khí khoảng 2,7 lần nên bóng xẹp sau 14–16 giờ. Bóng màng tráng kim (Mylar) giữ khí được nhiều ngày.',
              'Light gas escapes through tiny rubber pores about 2.7 times faster than air, so rubber balloons sag after 14–16 hours. Mylar foil balloons hold gas for days.'),
            { svg: figA1, alt: q('Bên trái là tối qua, quả bóng He căng tròn sát trần. Bên phải là sáng nay, quả bóng nhỏ lại và hạ thấp dần kèm dấu hỏi.', 'On the left, last night, a full He balloon floats at the ceiling. On the right, next morning, a smaller balloon drops lower with a question mark.') }),
          mc('c8bl-a2', 'real-world',
            q('Giả sử nhà mua một chùm bóng không rõ bơm khí gì. Có người định nhét vào ô tô đóng kín rồi lát đặt gần bánh sinh nhật có nến. Con khuyên sao?',
              'Suppose the family buys a bunch of balloons of unknown gas. Someone plans to put them in a closed car and later near birthday candles. What do you advise?'),
            [
              [q('Chọc thử một quả gần nến xem bên trong có cháy không', 'Pop one balloon near a candle to test whether the gas burns'),
                q('Nếu bên trong là hydrogen thì đưa lại gần ngọn nến sẽ xảy ra chuyện gì ngay lập tức?', 'If the gas inside is hydrogen, what happens at once when it meets a candle flame?')],
              [q('Coi như khí dễ cháy, không cho vào ô tô kín và tránh xa nến', 'Treat as flammable, keep out of closed cars and far from candles'),
                q('Không biết chắc khí gì thì luôn giữ nơi thoáng, xa lửa và tránh buộc thành chùm lớn.', 'Without knowing the gas, keep balloons in open air, far from flames, and avoid big bunches.'), true],
              [q('Bỏ vào ô tô đóng kín thì an toàn vì trong xe không có gió lùa', 'Putting them in a closed car is safe since there is no wind inside'),
                q('Trong ô tô kín nóng, khí rò ra tích tụ không thoát được. Chỉ một tia lửa nhỏ có thể làm gì?', 'Inside a hot closed car, leaking gas builds up with nowhere to go. What could one tiny spark do?')],
              [q('Chỉ cần thấy bóng bay thẳng lên cao là chắc chắn heli, để đâu cũng được', 'If the balloons float straight up, they must be helium and safe anywhere'),
                q('Bóng hydrogen cũng bay lên y như bóng heli. Nhìn cách bóng bay có biết được khí bên trong không?', 'Hydrogen balloons float up just like helium ones. Does watching them rise tell you what gas is inside?')]
            ],
            q('Khí rò trong ô tô kín hay phòng kín dễ tích tụ tới mức cháy nổ khi gặp một tia lửa nhỏ. Thấy tình huống mất an toàn thì tránh xa và gọi người lớn.',
              'Leaking gas in a closed car or room can build up to an explosive mix from a single spark. If a situation looks unsafe, step back and tell an adult.'),
            { svg: figA2, alt: q('Chùm ba quả bóng lạ bên trái, dấu hỏi ở giữa, hình ô tô đóng kín và ngọn nến đang cháy bên phải.', 'A bunch of three unknown balloons on the left, a question mark in the middle, and a closed car plus burning candle on the right.') }),
          {
            id: 'c8bl-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con bảo: “Bóng hydrogen rẻ bằng một phần tư bóng heli mà lại nâng khoẻ hơn, lớp mình mua cho lễ khai giảng đi.” Con sẽ nói gì với bạn?',
              'A classmate says: “Hydrogen balloons cost a quarter as much as helium and lift more, so let’s buy them for opening day.” What would you say?'),
            figure: { svg: figA3, alt: q('Biển cảnh báo cùng quả bóng cạnh ngọn lửa bị gạch chéo đỏ bên trái; bên phải là khung bóng bay an toàn kèm dấu tích xanh.', 'A warning triangle and balloon beside a crossed-out flame on the left; on the right a safe balloon display with a green tick.') },
            points: [
              q('Heli đã đạt khoảng 93 % sức nâng của hydrogen nên hydrogen chỉ nâng hơn một chút.', 'Helium already gives about 93 % of hydrogen’s lift, so hydrogen lifts only slightly more.'),
              q('Hydrogen rất dễ cháy nổ khi gặp tia lửa nhỏ, còn heli không cháy nên an toàn hơn.', 'Hydrogen ignites and explodes from tiny sparks, while helium does not burn.'),
              q('Nên dùng bóng bơm không khí thường gắn khung, hoặc chọn ít bóng heli rõ nguồn.', 'Use air-filled balloons on a frame instead, or a few verified helium balloons.')
            ],
            model: q('Khoan đã cậu ơi, heli đã đạt khoảng 93 % sức nâng của hydrogen nên hơn nhau chút xíu thôi. Nhưng hydrogen rất dễ bén lửa và nổ mạnh khi gặp tia lửa nhỏ. Lớp mình dùng bóng bơm hơi thường gắn khung, hoặc nhờ người lớn chọn ít bóng heli rõ nguồn nhé.',
              'Hold on—helium already gives about 93 % of hydrogen’s lift, so the difference is tiny. Yet hydrogen catches fire and explodes from the smallest spark. Let’s use air-filled balloons on a frame instead, or ask adults for a few verified helium balloons.'),
            explain: q('Đổi chút ít sức nâng (khoảng 7–8 %) và chi phí lấy sự an toàn trước nguy cơ cháy nổ là điều rất đáng. Trang trí bằng bóng không khí gắn khung vừa đẹp vừa an toàn cho sân trường.',
              'Trading a tiny lift edge (about 7–8 %) and cost for fire safety is well worth it. Air-filled balloons on a frame look festive and keep the schoolyard safe.')
          }
        ],
        mission: q('Ở nhà không dùng bình khí: con cân trên cân nhà bếp (hoặc ước lượng) một quả bóng bay chưa thổi cùng sợi dây và vài tấm thẻ giấy nhỏ. Sau đó con tính trên giấy xem một quả bóng heli 0,5 mol (sức nâng phần khí 12,5 g) kéo lên được nhiều nhất mấy thẻ như vậy.',
          'At home, without any gas cylinder: weigh on a kitchen scale (or estimate) one uninflated balloon with its string and a few small paper cards. Then work out on paper the most cards a 0.5 mol helium balloon (12.5 g of gas lift) could lift.')
      },
      review: {
        cards: [
          { id: 'c8bl-r1', front: q('Vì sao heli nặng gấp đôi hydrogen nhưng hai quả bóng cùng cỡ lại nâng gần bằng nhau?', 'Helium is twice as heavy as hydrogen, so why do equal-sized balloons lift nearly alike?'),
            back: q('Sức nâng tính bằng phần chênh với không khí (M ≈ 29 g/mol): mỗi mol hydrogen nâng 27 g, heli nâng 25 g, đạt khoảng 93 %.', 'Lift is the gap below air (M ≈ 29 g/mol): each mole of hydrogen lifts 27 g and helium lifts 25 g, about 93 %.') },
          { id: 'c8bl-r2', front: q('Muốn tính quả bóng kéo lên được vật nặng tối đa bao nhiêu, ta lấy gì trừ gì?', 'To find the heaviest extra load a balloon can lift, what do you subtract from what?'),
            back: q('Lấy khối lượng không khí bị chiếm chỗ trừ khối lượng khí trong bóng, rồi trừ tiếp khối lượng vỏ bóng và dây buộc.', 'Take the mass of displaced air, subtract the gas inside, then subtract the mass of the shell and string.') },
          { id: 'c8bl-r3', front: q('Vì sao một quả bóng cao su quá nhỏ bơm heli vẫn có thể nằm dưới đất?', 'Why can a very small rubber balloon filled with helium stay on the ground?'),
            back: q('Bóng nhỏ chứa rất ít khí nên sức nâng của phần khí nhỏ hơn khối lượng vỏ cao su.', 'A small balloon holds very little gas, so the gas lift is smaller than the mass of its rubber shell.') },
          { id: 'c8bl-r4', front: q('Vì sao bóng cao su bơm heli thường xẹp nhanh sau một đêm, còn bóng màng tráng kim giữ lâu hơn?', 'Why does a rubber helium balloon sink overnight while a Mylar foil balloon lasts longer?'),
            back: q('Khí nhẹ thoát qua lỗ li ti của vỏ cao su nhanh hơn không khí, khoảng 2,7 lần; vỏ màng tráng kim ít lỗ hơn nên giữ khí nhiều ngày.', 'Light gas escapes through tiny pores in rubber about 2.7 times faster than air; Mylar foil leaks far less and holds gas for days.') },
          { id: 'c8bl-r5', front: q('Cần nhớ những nguyên tắc an toàn nào khi gặp bóng bay bơm khí nhẹ?', 'What safety rules matter around light-gas balloons?'),
            back: q('Bóng không rõ khí coi như dễ cháy: xa lửa, nến, đèn nóng, ô tô hay phòng kín; không buộc chùm to, không tự bơm, không hít khí, không thả gần dây điện.', 'Treat unknown balloons as flammable: keep away from flames, candles, hot lamps, closed cars or rooms; no big bunches, no self-filling, never inhale, avoid power lines.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
