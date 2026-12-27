/* Lesson: c8-pottery — Đất sét nung rồi, sao ngâm nước không nhão lại? /
 * Why does fired clay never turn back to mud?:
 * vì sao đất sét gồm các phiến rất nhỏ xếp lớp, có nước xen giữa nên dẻo, nặn được; vì sao phơi khô
 * chỉ làm nước xen giữa bay đi nên đất co, cứng nhưng ngâm nước lại rã thành bùn (biến đổi vật lí);
 * vì sao nung tới khoảng 450–600 °C làm khoáng trong đất sét phân huỷ, tách hơi nước trong cấu tạo
 * và thành chất mới không nhão lại nữa (biến đổi hoá học); vì sao đồ còn ẩm nung gấp hay phơi nắng gắt
 * dễ nứt vỡ; đọc bảng thử nhiệt độ nung, tính độ co khi nặn, giải thích gốm không men thấm nước nhẹ,
 * liên hệ gốm Bàu Trúc, Phù Lãng và nguyên tắc an toàn quanh lò nung
 * (bài mở rộng của phần Biến đổi vật lí, biến đổi hoá học và Phản ứng hoá học, KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Hội Hoá học Hoàng gia Anh (RSC Education), The chemistry of pottery, 01/07/2012,
 *   https://edu.rsc.org/feature/the-chemistry-of-pottery/2020245.article [trích]:
 *   nước nằm giữa các lớp làm đất dẻo; khi khô các lớp sát lại, đất co 5% trở lên; đồ khô chưa nung
 *   bỏ vào nước thì rã ra, dùng lại được; tới khoảng 500 °C thì không trở lại được nữa vì mất nước
 *   liên kết; nung khoảng 1 000 °C thì cứng nhưng còn xốp, hút nước.
 * - Đại học Aalto, From Clay to Ceramics, 2021,
 *   https://openlearning.aalto.fi/pluginfile.php/93249/mod_resource/content/1/From%20Clay%20to%20Ceramics%20Aalto%202021.pdf [trích]:
 *   đồ phải khô trước khi nung; đồ thấy mát khi áp vào da là còn ẩm; hơi nước có thể làm nổ, nứt;
 *   100–200 °C nước tự do bay đi; 450–600 °C nước liên kết bay đi; đồ đất nung 1 000–1 100 °C,
 *   sành 1 150–1 300 °C, sứ 1 200–1 400 °C; nóng quá thì mềm, chảy, mất hình.
 * - LibreTexts, Introduction to Ceramic Firing,
 *   https://human.libretexts.org/Courses/Coalinga_College/Introduction_to_Ceramics_Studio/08%3A_Kilns_Firing_Ceramic_Transformation/8.01%3A_Introduction_to_Ceramic_Firing_From_Clay_to_Ceramic [trích]:
 *   phân biệt nước vật lí với nước liên kết; mất nước liên kết khoảng 450–600 °C, thêm nước không
 *   lấy lại được độ dẻo.
 * - Digitalfire, Dehydration, https://digitalfire.com/glossary/177 [trích]:
 *   khô trong không khí là vật lí, mất nước liên kết khi nung là hoá học, không thuận nghịch.
 * - VTV8, 28/05/2026,
 *   https://vtv8.vtv.vn/quy-trinh-che-tac-gom-bau-truc-di-san-phi-vat-the-can-duoc-bao-ton-khan-cap-107260513073148921.htm [trích]:
 *   gốm Bàu Trúc không dùng bàn xoay, nung lộ thiên bằng rơm, củi, trấu, khoảng 700–900 °C;
 *   năm 2022 UNESCO ghi danh cần bảo vệ khẩn cấp.
 * - Bảo tàng Phụ nữ Nam Bộ, 23/11/2022,
 *   https://baotangphunu.com/doi-net-ve-ky-thuat-lam-gom-bau-truc/ [trích]:
 *   gốm chỉ phơi nơi râm mát cho khô từ từ, phơi nắng gắt lúc còn ướt dễ nứt; nung chưa đủ thì dễ vỡ.
 * - Báo Văn Hoá qua Vietnam.vn, 22/12/2026,
 *   https://www.vietnam.vn/nhung-dang-hinh-tu-dat-gom-phu-lang [trích]:
 *   gốm Phù Lãng nung lò củi 3 ngày đêm, 1 000–1 300 °C.
 *
 * Lưu ý số liệu: có báo ghi thời gian phơi và nhiệt độ nung Bàu Trúc khác nhau, nên bài dùng mức
 * "khoảng 700–900 °C" và không nêu số giờ nung. Không dùng công thức hoá học của khoáng sét.
 * Mọi khối lượng, kích thước, bảng mẩu thử và tình huống trong trò chơi và bài tập đều là giả sử
 * (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-pottery/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, pot = D.pot, cup = D.cup,
    flame = D.flame, kiln = D.kiln, steam = D.steam, tub = D.tub, mudPile = D.mudPile,
    sun = D.sun;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    LINE = '#334155', SURF = '#0284c7', WATER = '#bae6fd', MUD_WATER = '#e7d7bd',
    AMBER = '#d97706', SLATE = '#64748b', RAW_CLAY = '#d6b48a',
    DRY_CLAY = '#c49a6c', FIRED_CLAY = '#c25934', STONEWARE = '#78350f', MUD = '#92400e';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|L|mL|cm|m|%|°C|phút|giờ|ngày|tuần|tháng|năm)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (g|kg|L|mL|cm|m|%|°C|minutes?|hours?|days?|weeks?|months?|years?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: sun-dried clay brick -> water tub + ? ---------- */
  var figHook = card(
    sun(98, 46, 12) +
    rect(50, 88, 96, 52, RAW_CLAY, LINE, 2.2, 5) +
    path('M64,114 H132', '#a16207', 1.8, ' stroke-dasharray="6 5"') +
    go(160, 114, 212, 114, SURF, 5) +
    rect(260, 32, 80, 70, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(300, 80, '?', RED, 36) +
    tub(228, 110, 144, 52, WATER) +
    lab(100, 198, 'gạch đất khô', 'dried brick', INK) +
    lab(300, 198, 'ngâm qua đêm?', 'soak overnight?', BLUE),
    240
  );

  /* ---------- learning part 1: clay platelets -> drying shrinks -> 100-200 / 450-600 -> fusing ---------- */
  var figPlatelets = card(
    rect(62, 34, 276, 20, RAW_CLAY, LINE, 2, 8) +
    rect(82, 80, 256, 20, RAW_CLAY, LINE, 2, 8) +
    rect(54, 126, 276, 20, RAW_CLAY, LINE, 2, 8) +
    dot(102, 67, 5, SURF) + dot(154, 67, 5, SURF) + dot(208, 67, 5, SURF) + dot(264, 67, 5, SURF) +
    dot(124, 113, 5, SURF) + dot(178, 113, 5, SURF) + dot(234, 113, 5, SURF) + dot(288, 113, 5, SURF) +
    go(344, 90, 378, 90, BLUE, 4) +
    lab(200, 196, 'nước xen giữa các phiến', 'water between clay layers', BLUE),
    240
  );

  var figShrink = card(
    steam(92, 66) +
    rect(44, 78, 96, 76, RAW_CLAY, LINE, 2.2, 8) +
    dot(70, 104, 4, SURF) + dot(96, 116, 4, SURF) + dot(118, 102, 4, SURF) + dot(82, 134, 4, SURF) + dot(112, 136, 4, SURF) +
    go(156, 116, 224, 116, SURF, 5) +
    rect(252, 94, 76, 60, DRY_CLAY, LINE, 2.2, 7) +
    path('M264,114 H316 M264,134 H316', STONEWARE, 2, ' stroke-linecap="round"') +
    lab(94, 196, 'đất còn ướt', 'wet clay', BLUE) +
    lab(290, 196, 'khô, co nhỏ', 'dry, smaller', STONEWARE),
    240
  );

  var figDecomp = card(
    steam(100, 56) +
    pot(100, 68, 66, 54, DRY_CLAY, LINE, false) +
    flame(100, 140, 12) +
    path('M200,20 V162', '#cbd5e1', 2) +
    steam(300, 44) +
    kiln(300, 54, 96, 102) +
    same(100, 188, '100–200 °C', AMBER, 22) +
    same(300, 188, '450–600 °C', RED, 22) +
    lab(100, 216, 'hết nước sót', 'free water', AMBER) +
    lab(300, 216, 'phân huỷ sét', 'clay breaks', RED),
    254
  );

  var figFuse = card(
    dot(64, 74, 10, DRY_CLAY, LINE) + dot(96, 70, 10, DRY_CLAY, LINE) + dot(128, 78, 10, DRY_CLAY, LINE) +
    dot(72, 108, 10, DRY_CLAY, LINE) + dot(108, 106, 10, DRY_CLAY, LINE) + dot(134, 114, 10, DRY_CLAY, LINE) +
    dot(84, 138, 10, DRY_CLAY, LINE) + dot(118, 140, 10, DRY_CLAY, LINE) +
    flame(194, 62, 14) +
    go(162, 106, 228, 106, RED, 5) +
    rect(252, 54, 104, 100, FIRED_CLAY, STONEWARE, 2.5, 12) +
    dot(280, 82, 12, '#d97757', STONEWARE) + dot(304, 82, 12, '#d97757', STONEWARE) + dot(328, 82, 12, '#d97757', STONEWARE) +
    dot(280, 106, 12, '#d97757', STONEWARE) + dot(304, 106, 12, '#d97757', STONEWARE) + dot(328, 106, 12, '#d97757', STONEWARE) +
    dot(280, 130, 12, '#d97757', STONEWARE) + dot(304, 130, 12, '#d97757', STONEWARE) + dot(328, 130, 12, '#d97757', STONEWARE) +
    lab(200, 196, 'hạt dính chặt thành gốm', 'grains fuse into hard pot', FIRED_CLAY),
    240
  );

  /* ---------- learning part 2: fast drying cracks, damp clay bursts in big fire, safety ---------- */
  var figFastDry = card(
    sun(200, 34, 13) +
    pot(200, 74, 104, 84, RAW_CLAY, LINE, false) +
    dot(188, 118, 4.5, SURF) + dot(208, 124, 4.5, SURF) + dot(196, 136, 4.5, SURF) +
    path('M232,88 L220,108 L234,122 L222,146', RED, 3.5, ' stroke-linecap="round" stroke-linejoin="round"') +
    lab(200, 196, 'khô quá gấp dễ nứt đồ', 'drying too fast cracks clay', RED),
    240
  );

  var figSteamBurst = card(
    pot(200, 62, 92, 82, RAW_CLAY, LINE, false) +
    dot(190, 102, 4.5, SURF) + dot(210, 108, 4.5, SURF) + dot(200, 122, 4.5, SURF) +
    go(174, 96, 136, 74, RED, 4) + go(226, 96, 264, 74, RED, 4) +
    path('M182,76 L194,98 L184,116', RED, 3, ' stroke-linecap="round"') +
    path('M218,80 L208,104 L222,126', RED, 3, ' stroke-linecap="round"') +
    flame(124, 134, 15) + flame(276, 134, 15) +
    lab(200, 196, 'ẩm gặp lửa lớn: nổ vỡ', 'wet in high fire: cracks', RED),
    240
  );

  var figSafety = card(
    kiln(124, 46, 94, 104) +
    '<polygon points="286,48 238,142 334,142" fill="#fef08a" stroke="' + RED + '" stroke-width="4" stroke-linejoin="round"/>' +
    path('M286,74 V108', RED, 5, ' stroke-linecap="round"') +
    dot(286, 124, 4.5, RED) +
    lab(200, 196, 'lò rất nóng, tránh nổ vỡ', 'hot kiln, avoid bursting', RED),
    240
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(34, 48, 66, 52, RAW_CLAY, LINE, 2.2, 12) +
    go(110, 74, 148, 74, SURF, 5) +
    kiln(200, 26, 80, 92) +
    go(252, 74, 290, 74, RED, 5) +
    pot(336, 38, 66, 74, FIRED_CLAY, LINE, false) +
    path('M20,136 H380', '#cbd5e1', 2) +
    path('M200,144 V266', '#cbd5e1', 2) +
    lab(100, 174, 'phơi: vật lí', 'dry: physical', BLUE) +
    lab(300, 174, 'nung: hoá học', 'fire: chemical', RED) +
    lab(100, 232, 'hong khô đều', 'dry slowly', GREEN) +
    lab(300, 232, 'an toàn lò', 'kiln safety', STONEWARE),
    274
  );

  /* ---------- question figures (NO answers shown!) ---------- */
  var figC1 = card(
    tub(18, 62, 114, 92, MUD_WATER) +
    mudPile(75, 112, 82, 34) +
    tub(144, 62, 114, 92, WATER) +
    cup(201, 90, 50, 52, FIRED_CLAY, LINE, false) +
    rect(274, 52, 108, 102, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(328, 116, '?', RED, 36) +
    lab(200, 198, 'cùng đất, sao khác nhau?', 'same clay, why different?', BLUE),
    244
  );

  var figC2 = card(
    /* wet clay buffalo figurine */
    rect(46, 82, 78, 42, RAW_CLAY, LINE, 2.2, 16) +
    dot(126, 86, 18, RAW_CLAY, LINE) +
    path('M120,70 Q114,52 132,56 M132,70 Q146,52 146,68', LINE, 3, ' stroke-linecap="round"') +
    rect(58, 120, 12, 28, RAW_CLAY, LINE, 2, 4) +
    rect(102, 120, 12, 28, RAW_CLAY, LINE, 2, 4) +
    dot(40, 68, 4, SURF) + dot(58, 58, 4, SURF) + dot(82, 62, 4, SURF) +
    go(164, 102, 222, 102, SURF, 5) +
    rect(240, 46, 126, 112, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(303, 114, '?', RED, 36) +
    lab(200, 198, 'làm gì trước khi nung?', 'what to do before firing?', BLUE),
    240
  );

  var figP1 = card(
    rect(54, 68, 64, 48, DRY_CLAY, LINE, 2.2, 6) +
    rect(36, 124, 100, 38, '#ffffff', SLATE, 2, 6) +
    same(86, 150, '100 g', INK, 22) +
    flame(172, 74, 12) +
    go(148, 104, 194, 104, RED, 5) +
    rect(224, 76, 54, 40, FIRED_CLAY, LINE, 2.2, 6) +
    rect(206, 124, 90, 38, '#ffffff', SLATE, 2, 6) +
    same(251, 150, '90 g', INK, 22) +
    rect(308, 64, 76, 98, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(346, 124, '?', RED, 36) +
    lab(200, 200, '10 g hụt đi đâu?', 'where did 10 g go?', BLUE),
    248
  );

  var figP2 = card(
    sun(98, 46, 14) +
    cup(98, 92, 76, 58, DRY_CLAY, LINE, false) +
    go(162, 112, 222, 112, SURF, 5) +
    rect(242, 54, 120, 98, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(302, 116, '?', RED, 36) +
    lab(200, 198, 'phơi nắng 1 năm: gốm?', '1 year in sun: pottery?', RED),
    244
  );

  var figP3 = card(
    kiln(98, 46, 96, 106) +
    go(168, 102, 222, 102, AMBER, 5) +
    rect(240, 48, 124, 104, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(302, 112, '?', RED, 36) +
    lab(200, 198, '200 °C suốt 7 ngày: gốm?', '200 °C for 7 days: pottery?', AMBER),
    244
  );

  var figP4 = card(
    pot(66, 36, 48, 104, RAW_CLAY, LINE, false) +
    go(100, 92, 130, 92, SURF, 4) +
    pot(166, 52, 42, 88, FIRED_CLAY, LINE, false) +
    rect(206, 22, 184, 56, '#fef9c3', AMBER, 2, 10) +
    lab(298, 45, 'co 10% cao', '10% shorter', AMBER) +
    rect(206, 90, 184, 56, '#e0f2fe', SURF, 2, 10) +
    lab(298, 113, 'ra lò 27 cm', 'fired 27 cm', BLUE) +
    lab(200, 198, 'lúc nặn cao ? cm', 'start height ? cm', RED),
    244
  );

  var figP5 = card(
    dot(44, 34, 15, RAW_CLAY, LINE) +
    pot(356, 18, 30, 38, FIRED_CLAY, LINE, false) +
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
    rect(8, 10, 128, 56, '#e0f2fe', SURF, 2, 8) + lab(72, 33, 'Mức nung', 'Kiln °C', BLUE) +
    rect(142, 10, 132, 56, '#e0f2fe', SURF, 2, 8) + lab(208, 33, 'Ngâm đêm', 'Soaked', BLUE) +
    rect(280, 10, 112, 56, '#e0f2fe', SURF, 2, 8) + lab(336, 33, 'Gõ nghe', 'Sound', BLUE) +
    rect(8, 72, 128, 56, '#ffffff', SLATE, 2, 8, ' class="test-row"') + same(72, 108, '350 °C', INK, 22) +
    rect(142, 72, 132, 56, '#ffffff', SLATE, 2, 8) + lab(208, 95, 'Rã bùn', 'To mud', INK) +
    rect(280, 72, 112, 56, '#ffffff', SLATE, 2, 8) + lab(336, 95, 'Kêu đục', 'Dull', INK) +
    rect(8, 134, 128, 56, '#ffffff', SLATE, 2, 8, ' class="test-row"') + same(72, 170, '750 °C', INK, 22) +
    rect(142, 134, 132, 56, '#ffffff', SLATE, 2, 8) + lab(208, 157, 'Nguyên', 'Intact', INK) +
    rect(280, 134, 112, 56, '#ffffff', SLATE, 2, 8) + lab(336, 157, 'Thanh', 'Clear', INK) +
    rect(8, 196, 128, 56, '#ffffff', SLATE, 2, 8, ' class="test-row"') + lab(72, 219, '1 050 °C', '1,050 °C', INK) +
    rect(142, 196, 132, 56, '#ffffff', SLATE, 2, 8) + lab(208, 219, 'Nguyên', 'Intact', INK) +
    rect(280, 196, 112, 56, '#ffffff', SLATE, 2, 8) + lab(336, 219, 'Vang rõ', 'Rings', INK) +
    rect(8, 258, 128, 56, '#ffffff', SLATE, 2, 8, ' class="test-row"') + lab(72, 281, '1 500 °C', '1,500 °C', INK) +
    rect(142, 258, 132, 56, '#ffffff', SLATE, 2, 8) + lab(208, 281, 'Chảy méo', 'Melted', INK) +
    rect(280, 258, 112, 56, '#ffffff', SLATE, 2, 8) + lab(336, 281, 'Nứt méo', 'Warped', INK) +
    lab(200, 344, 'chọn mức thấp nhất nào?', 'lowest temp that works?', RED),
    384
  );

  var figA1 = card(
    rect(16, 46, 368, 116, '#d6c2a8', STONEWARE, 2, 10) +
    dot(44, 72, 3.5, SURF) + dot(158, 68, 3.5, SURF) + dot(228, 66, 3.5, SURF) + dot(300, 148, 3.5, SURF) +
    mudPile(102, 104, 104, 44) +
    path('M200,54 V154', '#78716c', 2, ' stroke-dasharray="5 4"') +
    pot(256, 76, 56, 66, FIRED_CLAY, LINE, false) +
    rect(306, 62, 64, 84, '#ffffff', SLATE, 2.2, 8, ' stroke-dasharray="6 4"') +
    same(338, 116, '?', RED, 34) +
    lab(100, 198, 'vách đất: tan', 'mud wall: mud', MUD) +
    lab(300, 198, 'gốm: còn hình', 'pot: intact', FIRED_CLAY),
    244
  );

  var figA2 = card(
    rect(24, 136, 218, 18, '#b45309', LINE, 2, 4) +
    rect(82, 130, 100, 8, WATER, SURF, 1.8, 4) +
    pot(132, 50, 74, 80, FIRED_CLAY, LINE, false) +
    dot(96, 116, 3.5, SURF) + dot(168, 118, 3.5, SURF) +
    rect(264, 48, 106, 104, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(317, 112, '?', RED, 36) +
    lab(200, 198, 'bàn ướt nhẹ, xử lí sao?', 'damp table: what to do?', BLUE),
    244
  );

  var figA3 = card(
    '<polygon points="44,136 86,92 108,136" fill="' + FIRED_CLAY + '" stroke="' + LINE + '" stroke-width="2.2" stroke-linejoin="round"/>' +
    '<polygon points="94,86 138,76 132,126 102,118" fill="' + FIRED_CLAY + '" stroke="' + LINE + '" stroke-width="2.2" stroke-linejoin="round"/>' +
    go(152, 108, 196, 108, LINE, 5) +
    tub(206, 68, 92, 86, WATER) +
    '<polygon points="224,134 250,114 276,134" fill="' + FIRED_CLAY + '" stroke="' + LINE + '" stroke-width="2" stroke-linejoin="round"/>' +
    rect(312, 66, 68, 88, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(346, 122, '?', RED, 34),
    222
  );

  var altShrink = q('Bên trái là khối đất sét ướt to có hạt nước bay lên; bên phải là khối đất sau khi phơi khô, nhỏ và sát chặt hơn.',
    'On the left is a larger wet clay block with water evaporating; on the right is a smaller, tighter dried clay block.');
  var altDecomp = q('Bên trái là nồi đất trên lửa nhỏ 100–200 °C bay hết nước sót; bên phải là lò nung 450–600 °C làm phân huỷ khoáng sét.',
    'On the left, clay over gentle 100–200 °C heat loses leftover water; on the right, a 450–600 °C kiln decomposes clay minerals.');
  var altFastDry = q('Chiếc bình đất sét ướt phơi dưới nắng gắt bị nứt đỏ ngoài vỏ trong khi lõi bên trong vẫn còn ẩm.',
    'A wet clay pot under harsh sun cracks along its outer wall while its core stays damp.');
  var altSafety = q('Lò nung đang cháy nóng đặt cạnh biển tam giác cảnh báo màu vàng viền đỏ nhắc tránh bỏng và nổ vỡ.',
    'A hot firing kiln beside a yellow red-bordered warning triangle reminding to avoid burns and bursting.');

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
    id: 'c8-pottery',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng hoá học lớp 8. Đất sét nung rồi, sao ngâm nước không nhão lại?',
      'Grade 8 chemistry extension. Why does fired clay never turn back to mud?'),
    terms: [
      q('phiến đất sét', 'clay platelet'),
      q('đất mộc (chưa nung)', 'unfired greenware'),
      q('lò nung gốm', 'pottery kiln'),
      q('đất nung không men', 'unglazed earthenware'),
      q('men gốm', 'ceramic glaze')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'KTV Kết nối và Phát triển', verified: '2026-12-27', title: q('Trải nghiệm: Gốm Chăm Bàu Trúc', 'Bau Truc Cham pottery (Vietnamese)'), url: 'https://www.youtube.com/watch?v=0zsgil90WsE' },
      { kind: 'video', lang: 'en', source: 'English Heritage', verified: '2026-12-27', title: q('Làm gốm thời tiền sử (tiếng Anh)', 'How To Make Prehistoric Pottery'), url: 'https://www.youtube.com/watch?v=nrI1LJbKIvk' }
    ],
    steps: {
      hook: {
        scenario: q('Một cục đất sét được nặn thành viên gạch nhỏ rồi phơi nắng suốt nhiều tuần cho khô cứng như đá. Em nhỏ đem thả viên gạch đất sét chưa nung ấy vào chậu nước qua đêm.',
          'A lump of clay is shaped into a small brick and sun-dried for weeks until rock-hard. A young sibling drops that unfired clay brick into a tub of water overnight.'),
        prompt: q('Sáng hôm sau vớt lên, viên gạch đất sét chưa nung này ra sao?',
          'Pulled out the next morning, what has happened to that unfired clay brick?'),
        figure: { svg: figHook, alt: q('Viên gạch đất sét phơi dưới nắng có mũi tên sang chậu nước và ô dấu hỏi về kết quả sau khi ngâm qua đêm.',
          'A clay brick dried under the sun points to a water tub and a question mark box asking what happens after soaking overnight.') },
        options: [
          { text: q('Vẫn cứng nguyên như cũ vì đất đã khô kiệt từ lâu', 'Still hard as before because it dried out long ago') },
          { text: q('Chỉ ẩm nhẹ ngoài mặt, bên trong vẫn khô và rắn chắc', 'Only damp on the surface while staying solid inside') },
          { text: q('Mềm rã ra thành bùn nhão gần giống đất sét ban đầu', 'Breaks down back into soft mud like fresh wet clay') }
        ],
        answer: 2,
        reveal: q('Viên gạch chưa nung mềm rã ra thành bùn nhão. Phơi nắng chỉ làm nước rời khỏi đất sét; gặp nước trở lại, nước lại chui vào giữa các hạt đất. Vậy lò nung đã làm điều gì khác để gốm không bao giờ nhão lại?',
          'The unfired brick softens back into mud. Drying only drives water out of clay; back in water, water slips between the grains again. So what does firing in a kiln do differently so pottery never turns back to mud?')
      },
      explore: {
        intro: q('Mọi vật thử và tình huống dưới đây đều là giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All test items and situations below are made up. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'c8-pottery/lab',
        tasks: [
          { id: 'c8gm-t1', auto: true, text: q('Mở Ngâm nước thì sao? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Soak in water: what happens? Get 4 cases right on the first guess.') },
          { id: 'c8gm-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell you? Get 4 cases right on the first guess.') },
          { id: 'c8gm-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao đồ đất sét chưa nung dù phơi thật khô vẫn khác đồ đã nung?', 'Answer for yourself, then tick: why is thoroughly dried unfired clay still different from fired pottery?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ đất sét dẻo thành gốm cứng', 'From soft clay to hard pottery'),
            items: [
              { svg: figPlatelets, alt: q('Ba lớp phiến đất sét xếp chồng, giữa các lớp có các chấm nước màu xanh giúp phiến trượt lên nhau.', 'Three stacked clay platelet layers with blue water dots between them letting the layers slide.'),
                text: q('Đất sét gồm nhiều phiến nhỏ xếp lớp. Nước xen giữa giúp phiến trượt lên nhau nên đất dẻo, dễ nặn.', 'Clay consists of tiny stacked platelets. Water between layers lets them slide, making clay soft to shape.') },
              { svg: figShrink, alt: altShrink,
                text: q('Khi phơi khô, nước xen giữa bay đi. Các phiến xích sát lại nên đồ co nhỏ hơn và cứng lên.', 'When clay dries, water between layers leaves. The platelets pull closer, so the piece shrinks and hardens.') },
              { svg: figDecomp, alt: altDecomp,
                text: q('Nung 100–200 °C làm bay nốt nước sót. Tới 450–600 °C, khoáng sét phân huỷ, tách hơi nước trong cấu tạo.', 'Heating to 100–200 °C drives off leftover water. At 450–600 °C, clay minerals decompose and release bound water.') },
              { svg: figFuse, alt: q('Bên trái là các hạt đất rời rạc; qua mũi tên lửa nóng sang phải, các hạt dính chặt khít vào nhau thành mảng gốm cứng.', 'On the left are loose clay grains; past a hot flame arrow on the right, the grains fuse tightly into hard pottery.'),
                text: q('Nóng cao hơn nữa, các hạt đất dính chặt vào nhau tạo nên đồ gốm cứng chắc, gõ kêu thanh.', 'At still higher heat, the mineral grains fuse together tightly, forming hard pottery that rings clearly when tapped.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8gm-c1', 'explain',
              q('Giả sử hai chiếc chén cùng loại đất: một phơi nắng cả tháng, một nung trong lò. Ngâm cả đêm, chén phơi rã thành bùn, chén nung vẫn nguyên. Điều gì khác nhau?',
                'Suppose two cups use the same clay: one sun-dries a month, one is kiln-fired. Soaked overnight, the sun-dried cup turns to mud while the fired one holds. What is different?'),
              [
                [q('Chén nung chỉ mất nước kĩ hơn chén phơi, còn chất đất bên trong vẫn như cũ', 'The fired cup merely lost more water, while its clay stayed the same'),
                  q('Nếu chất đất vẫn y như cũ thì khi ngâm cả đêm, nước đã chui lại vào làm chén nhão ra rồi.', 'If the clay stayed the same substance, soaking overnight would let water slip back in and soften it.')],
                [q('Phơi là biến đổi vật lí, còn nung là biến đổi hoá học tạo chất mới', 'Drying is a physical change, while firing forms a new substance'),
                  q('Chén phơi vẫn là đất sét nên gặp nước lại rã; chén nung đã thành chất mới nên giữ nguyên hình.', 'The sun-dried cup is still clay and softens back; the fired cup became a new substance and holds.'), true],
                [q('Khói lò phủ kín mặt ngoài chén nung như một lớp áo chống thấm', 'Kiln smoke coated the cup outside like a waterproof skin'),
                  q('Nếu gõ vỡ chén nung rồi ngâm mảnh vỡ, phần lõi bên trong cũng không rã thành bùn.', 'Even if you break a fired cup and soak a shard, its inner core still does not turn to mud.')]
              ],
              q('Phơi khô chỉ làm nước giữa các phiến đất bay đi nên đó là biến đổi vật lí; ngâm nước lại thì đất mềm ra. Nung tới 450–600 °C làm khoáng sét phân huỷ thành chất khác, là biến đổi hoá học không trở lại thành đất dẻo được.',
                'Air-drying only removes water between clay platelets, a physical change that soaking reverses. Firing to 450–600 °C decomposes clay minerals into a new substance, an irreversible chemical change.'),
              { svg: figC1, alt: q('Chậu trái có chén phơi nắng rã thành bùn; chậu giữa có chén nung còn nguyên; bên phải là ô dấu hỏi.', 'Left tub shows a sun-dried cup collapsed into mud; middle tub shows a fired cup intact; right box has a question mark.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Gốm cứng là nhờ lớp khói cháy bám ngoài”? Không. Bẻ đôi mảnh gốm vẫn thấy phần lõi cứng và không rã trong nước, không phải do khói bám.', '“Pottery stays solid only because smoke seals its surface”? No. Break a shard in half and its inner core is just as hard and water-resistant.') },
          {
            type: 'chain',
            title: q('Vì sao đồ đất dễ nứt khi phơi và khi nung?', 'Why can clay crack while drying or firing?'),
            items: [
              { svg: figFastDry, alt: altFastDry,
                text: q('Lúc khô, lớp ngoài mất nước và co trước lõi bên trong; nếu khô quá gấp, đất dễ bị nứt.', 'While drying, the outside loses water and shrinks before the core; drying too fast can crack the clay.') },
              { svg: figSteamBurst, alt: q('Chiếc bình còn giọt ẩm bên trong đặt giữa hai ngọn lửa lớn, xuất hiện mũi tên đỏ bung ra và vết nứt.', 'A clay pot with moisture drops inside sits between high flames, with outward red arrows and cracks forming.'),
                text: q('Đất còn ẩm gặp lửa nóng gấp thì nước hoá hơi nở mạnh, thoát không kịp sẽ làm nứt vỡ.', 'If damp clay hits high heat suddenly, trapped water turns to steam and expands, cracking or shattering it.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8gm-c2', 'real-world',
              q('Con nặn một con trâu bằng đất sét ướt và muốn đem nung mà không bị nứt vỡ. Con nên làm gì trước?',
                'You sculpt a wet clay buffalo and want to fire it without cracking or shattering. What should you do first?'),
              [
                [q('Hong nơi râm mát cho khô từ từ tới tận lõi bên trong', 'Dry it slowly in a shaded spot all the way to its core'),
                  q('Hong chậm nơi râm mát giúp ngoài và trong co đều, hết ẩm trước khi vào lò.', 'Slow shade-drying lets outside and inside shrink evenly and dries the core before firing.'), true],
                [q('Đưa ngay vào lửa lớn để hơi nước bay hết thật nhanh', 'Put it straight into high fire so water leaves fast'),
                  q('Nước trong lõi hoá hơi đột ngột trong lửa lớn thì có kịp thoát ra ngoài không?', 'If water in the core turns to steam suddenly in high fire, can it escape safely?')],
                [q('Nhúng nước lạnh cho thân trâu dịu mát rồi mới nung', 'Dip it in cold water to cool the clay before firing'),
                  q('Nhúng nước làm thân trâu càng ẩm thêm. Đất nhiều nước vào lò nóng sẽ ra sao?', 'Dipping adds even more water inside. What happens to wet clay in a hot kiln?')],
                [q('Phơi ngay dưới nắng gắt buổi trưa cho mặt ngoài mau khô', 'Place it right in harsh midday sun to dry the outside fast'),
                  q('Nắng gắt làm lớp ngoài khô cứng và co gấp trong khi lõi vẫn ướt, rất dễ nứt.', 'Harsh sun dries and shrinks the outer skin while the core stays wet, easily causing cracks.')]
              ],
              q('Thợ gốm Bàu Trúc chỉ hong đồ nơi râm mát cho khô từ từ để ngoài và trong co đều, không nứt. Khi lõi đã khô hẳn mới đưa vào lửa nhẹ rồi tăng nhiệt dần.',
                'Bau Truc potters dry pieces slowly in the shade so outside and inside shrink evenly without cracking. Only once dry to the core should clay enter gentle heat before raising the fire.'),
              { svg: figC2, alt: q('Con trâu bằng đất sét ướt có vài giọt ẩm nhỏ, mũi tên chỉ sang khung dấu hỏi hỏi cần làm gì trước khi nung.', 'A wet clay buffalo with small moisture drops points to a question mark box asking what to do before firing.') })
          },
          { type: 'callout', kind: 'real', text: q('Gốm Bàu Trúc (người Chăm, Ninh Thuận cũ, nay thuộc Khánh Hoà) nung lộ thiên 700–900 °C; gốm Phù Lãng nung lò củi 1 000–1 300 °C.', 'Bau Truc Cham pottery (former Ninh Thuan, now Khanh Hoa) fires outdoors at 700–900 °C; Phu Lang wood-kiln pottery fires at 1,000–1,300 °C.') },
          { type: 'callout', kind: 'myth', text: q('“Phơi nắng gắt giúp đất sét khô nhanh và bền hơn”? Ngược lại. Lúc đất còn ướt, phơi nắng gắt dễ làm mặt ngoài co gấp gây nứt đồ.', '“Harsh midday sun dries clay fast and makes it stronger”? The opposite. While clay is wet, harsh sun shrinks the outside too fast and cracks it.') },
          { type: 'callout', kind: 'warning', text: q('Lò nung rất nóng, gốm mới ra nhìn nguội vẫn bỏng. Chỉ người lớn nung; con không tự đốt lửa hay cho đất vào bếp, lò vi sóng vì dễ nổ vỡ.', 'Kilns get dangerously hot, and freshly fired pottery can still burn even when it looks cool. Only adults fire clay; never light fires or put clay in a stove or microwave, as it can explode.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: đất sét qua lò nung thành bình gốm cứng; phơi là vật lí, nung là hoá học, hong khô đều và giữ an toàn lò.', 'Summary diagram: clay goes through a kiln to become a hard pot; drying is physical, firing is chemical, dry slowly, and follow kiln safety.') },
        keyPoints: [
          { svg: figShrink, alt: altShrink, text: q('Phơi khô chỉ đuổi nước xen giữa các phiến đất sét.', 'Air-drying only removes water between clay platelets.') },
          { svg: figDecomp, alt: altDecomp, text: q('Nung 450–600 °C làm khoáng sét thành chất mới không rã.', 'Firing at 450–600 °C turns clay into a new solid.') },
          { svg: figFastDry, alt: altFastDry, text: q('Hong chậm nơi râm mát để đồ khô đều, không nứt vỡ.', 'Dry slowly in the shade so pieces do not crack.') },
          { svg: figSafety, alt: altSafety, text: q('Chỉ người lớn nung; không cho đất vào bếp, lò vi sóng.', 'Only adults fire clay; keep clay out of stoves, microwaves.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Bài này mở rộng phần Biến đổi vật lí và biến đổi hoá học: phơi đất chỉ đổi ẩm nên rã lại được, còn nung đủ nóng tạo chất mới.', 'This extends Physical and Chemical Changes: drying only changes moisture and reverses, while hot firing makes a new substance.') },
          { lesson: 'c8-conservation', note: q('Khi nung đất khô, khối lượng giảm vì nước trong cấu tạo khoáng hoá hơi bay đi; cộng gốm và hơi vẫn đủ khối lượng ban đầu.', 'When dry clay loses mass in a kiln, water from the mineral escapes as steam; pottery plus steam still equals the starting mass.') }
        ]
      },
      practice: {
        questions: [
          mc('c8gm-p1', 'connect',
            q('Nối với bài Bảo toàn khối lượng. Giả sử một mẩu đất sét đã phơi khô kiệt nặng 100 g; nung xong còn 90 g. Phần 10 g hụt đi đã đi đâu?',
              'Link to Conservation of Mass. Suppose a completely air-dried clay piece weighs 100 g, and after firing it weighs 90 g. Where did the missing 10 g go?'),
            [
              [q('Lửa đã đốt biến mất hẳn 10 g chất đất nên tổng khối lượng giảm đi', 'The fire destroyed 10 g of clay matter, so total mass fell'),
                q('Ở bài Bảo toàn khối lượng, các nguyên tử có tự biến mất trong phản ứng hoá học không?', 'In Conservation of Mass, do atoms ever vanish during a chemical reaction?')],
              [q('Đất co nhỏ kích thước lại nên phần hụt 10 g tự mất theo thể tích', 'Shrinking in size made 10 g vanish along with the volume'),
                q('Co nhỏ chỉ làm các hạt xích sát lại gần nhau hơn; khối lượng chất có tự biến mất khi co không?', 'Shrinking only packs grains closer together; does mass disappear simply because volume shrinks?')],
              [q('Tách ra thành 10 g hơi nước bay đi; tổng gốm và hơi vẫn đủ 100 g', 'Left as 10 g of steam; pottery plus steam still total 100 g'),
                q('Khoáng sét phân huỷ tách ra hơi nước bay khỏi lò; tính cả phần hơi thì tổng khối lượng vẫn giữ nguyên.', 'Clay minerals decomposed and released steam into the air; counting the steam keeps total mass unchanged.'), true],
              [q('Cân bị nóng nên đo sai đi 10 g, còn mẩu đất sau nung vẫn nặng đủ', 'Heat threw off the scale by 10 g, while the clay stayed heavy'),
                q('Khi để gốm nguội hẳn rồi cân lại trên cân lạnh, mẩu gốm vẫn nhẹ hơn lúc chưa nung đấy.', 'Even after cooling fully and weighing on a cool scale, fired pottery is still lighter than before firing.')]
            ],
            q('Dù đã phơi khô, khoáng trong đất sét vẫn chứa nước trong cấu tạo. Khi nung tới 450–600 °C, phần nước này tách ra thành hơi bay đi; cộng cả 90 g gốm và 10 g hơi nước vẫn đủ 100 g.',
              'Even air-dried clay holds water inside its mineral structure. Firing to 450–600 °C releases it as steam; adding 90 g of pottery and 10 g of steam still equals 100 g.'),
            { svg: figP1, alt: q('Bên trái là mẩu đất khô trên cân ghi 100 g; qua ngọn lửa sang mẩu gốm nhỏ hơn ghi 90 g và ô dấu hỏi hỏi 10 g đi đâu.', 'On the left a dried clay block reads 100 g; past a flame a smaller fired piece reads 90 g beside a question mark asking where 10 g went.') }),
          mc('c8gm-p2', 'find-error',
            q('Tú bảo: “Gốm chỉ là đất sét phơi thật khô, cứ để ngoài nắng 1 năm thì cũng thành gốm.” Cách nghĩ của Tú sai ở đâu?',
              'Tu says: “Pottery is just super-dry clay; leave it in the sun for 1 year and it becomes pottery.” Where is Tu wrong?'),
            [
              [q('Phải phơi nắng thêm nhiều năm nữa đất mới đủ khô thành gốm', 'Clay just needs more years in the sun to become pottery'),
                q('Dù phơi nắng thêm nhiều năm nữa, nhiệt độ ngoài trời có đạt tới mức làm khoáng sét phân huỷ không?', 'Even after many more years in the sun, does outdoor heat ever get hot enough to decompose clay minerals?')],
              [q('Nắng ngoài trời chỉ làm khô vỏ ngoài, lõi đất vẫn ẩm suốt năm', 'Sunlight only dries the outside, leaving the core wet all year'),
                q('Để khô suốt một năm thì lõi đất cũng khô kiệt rồi, nhưng ngâm nước thì mẩu đất ấy vẫn rã.', 'After a full year the core dries out too, yet soaking that piece in water still turns it back to mud.')],
              [q('Phơi nắng không có khói củi bám vào ngoài vỏ để giữ đất cứng lại', 'Sun-drying lacks wood smoke to coat the outside and harden the clay'),
                q('Đất nung trong lò điện sạch không hề có khói vẫn thành gốm cứng. Thứ tạo ra gốm có phải khói không?', 'Clay fired in a clean electric kiln with no smoke still becomes hard pottery. Is smoke what makes pottery?')],
              [q('Nắng chỉ đuổi nước giữa các lớp, không đủ nóng để tạo chất mới', 'Sun removes layer water, never getting hot enough for new matter'),
                q('Phơi nắng không bao giờ đạt 450–600 °C để khoáng sét phân huỷ thành chất khác.', 'Sunlight never reaches 450–600 °C to decompose clay minerals into a new substance.'), true]
            ],
            q('Ánh nắng chỉ giúp nước xen giữa các phiến đất bay đi nên đất vẫn là chất cũ, gặp nước lại rã. Muốn thành gốm phải nung tới mức 450–600 °C trở lên để xảy ra biến đổi hoá học.',
              'Sunlight only evaporates water between clay platelets, leaving the same substance that turns back to mud in water. Becoming pottery takes firing to 450–600 °C or higher for a chemical change.'),
            { svg: figP2, alt: q('Chiếc chén đất sét đặt dưới mặt trời có mũi tên sang khung dấu hỏi hỏi phơi nắng 1 năm có thành gốm không.', 'A clay cup under the sun points to a question mark box asking if drying in the sun for 1 year makes pottery.') }),
          mc('c8gm-p3', 'what-if',
            q('Giả sử một chiếc lò chỉ nóng tới 200 °C nhưng đốt liên tục suốt 7 ngày. Đồ đất sét trong lò có thành gốm không?',
              'Suppose a kiln reaches only 200 °C but stays on continuously for 7 days. Will the clay pieces inside turn into pottery?'),
            [
              [q('Thành gốm chắc vì đốt đủ lâu sẽ bù được cho nhiệt độ lò thấp', 'Yes, firing long enough makes up for the lower kiln heat'),
                q('Nếu giữ nước ở 60 °C suốt cả tuần, nước có sôi thành hơi ở 100 °C được không?', 'If you keep water at 60 °C all week, does it ever boil the way it does at 100 °C?')],
              [q('Không thành gốm vì 200 °C chưa đủ nóng để khoáng sét phân huỷ', 'No, because 200 °C is too cool to decompose clay minerals'),
                q('Ở 200 °C chỉ bay hết nước sót, khoáng sét chưa phân huỷ nên gặp nước đất vẫn rã.', 'At 200 °C only free water leaves; clay minerals stay unchanged and still soften in water.'), true],
              [q('Thành gốm ở lớp vỏ ngoài, còn phần lõi bên trong thì vẫn chưa kịp chín', 'Only the outer skin turns to pottery while the inner core stays raw'),
                q('Suốt 7 ngày thì cả ngoài lẫn trong đều cùng ở 200 °C, đâu có chỗ nào nóng hơn.', 'Over 7 days both outside and inside stay at 200 °C; neither part gets hotter.')],
              [q('Đất bị chảy mềm và méo hình đi do nằm trong lò nóng suốt nhiều ngày', 'The clay melts and warps from sitting in heat for so many days'),
                q('Đất chỉ mềm chảy khi vượt rất cao trên 1 300 °C, còn 200 °C mới ngang lò nướng bánh.', 'Clay melts only above roughly 1,300 °C, whereas 200 °C is just baking-oven heat.')]
            ],
            q('Ở 200 °C, nước còn sót bay đi hết nhưng nhiệt độ chưa đạt ngưỡng 450–600 °C để khoáng sét phân huỷ. Dù nung nhiều ngày, đó vẫn là đất khô, ngâm nước sẽ rã lại.',
              'At 200 °C leftover free water escapes, yet it never reaches 450–600 °C to decompose clay minerals. Even after days, it stays dried clay that turns back to mud in water.'),
            { svg: figP3, alt: q('Lò nung chỉ vào ô dấu hỏi với nhãn 200 °C suốt 7 ngày có thành gốm không.', 'A kiln points to a question mark box asking whether 200 °C for 7 days makes pottery.') }),
          {
            id: 'c8gm-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử từ lúc nặn tới khi ra lò, bình đất sét co đi 10% chiều cao. Muốn bình ra lò cao đúng 27 cm thì lúc đầu cần nặn cao bao nhiêu cm?',
              'Suppose a clay vase shrinks by 10% in height from shaping to leaving the kiln. To finish at 27 cm tall, how tall in cm must you shape it?'),
            figure: { svg: figP4, alt: q('Bình đất lúc nặn cao hơn bình sau khi ra lò; các ô ghi co 10% chiều cao, ra lò 27 cm và hỏi lúc nặn cao mấy cm.', 'The freshly shaped vase is taller than the fired vase; boxes note 10% shorter, 27 cm fired, and ask for the starting height in cm.') },
            answer: 30, tolerance: 0, unit: q('cm', 'cm'),
            commonErrors: [
              { value: 29.7, feedback: q('Con lấy 10% của 27 cm rồi cộng vào 27 cm. Nhưng 10% độ co tính theo chiều cao ban đầu lúc nặn hay theo 27 cm?', 'You added 10% of 27 cm onto 27 cm. Is the 10% shrinkage taken from the starting height or from 27 cm?') },
              { value: 24.3, feedback: q('24,3 cm thấp hơn cả 27 cm. Bình nung xong bị co nhỏ lại, vậy lúc nặn phải cao hơn hay thấp hơn 27 cm?', '24.3 cm is shorter than 27 cm. Since clay shrinks when fired, should you shape it taller or shorter than 27 cm?') },
              { value: 37, feedback: q('Con cộng thẳng số 10 vào 27. 10% là một phần mười chiều cao ban đầu chứ không phải 10 cm.', 'You added 10 straight to 27. 10% means one tenth of the starting height, not 10 cm.') }
            ],
            wrongFeedback: q('Sau khi co mất 10%, chiều cao 27 cm chiếm bao nhiêu phần trăm chiều cao lúc mới nặn?', 'After shrinking by 10%, what percentage of the starting height does the 27 cm vase represent?'),
            hint: q('Nếu chiều cao ban đầu là 100% và co bớt 10%, thì 27 cm ứng với bao nhiêu phần trăm?', 'If the starting height is 100% and it shrinks by 10%, what percentage corresponds to 27 cm?'),
            explain: q('Bình co đi 10% nên chiều cao sau nung bằng 90% (tức 0,9) chiều cao ban đầu. Do đó chiều cao lúc nặn là 27 : 0,9 = 30 cm. Kiểm tra lại: 30 − 10% của 30 = 27 cm.',
              'Shrinking by 10% leaves 90% (0.9) of the starting height. Thus the starting height is 27 / 0.9 = 30 cm. Check: 30 − 10% of 30 = 27 cm.')
          },
          {
            id: 'c8gm-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm bước làm một chiếc bình đất nung theo đúng thứ tự từ đất sét tới khi ra lò.',
              'Put these five pottery-making steps in the right order, from raw clay to leaving the kiln.'),
            figure: { svg: figP5, alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối mũi tên, phía trên ô 1 là cục đất sét và trên ô 5 là chiếc bình đất nung.', 'Five boxes numbered 1, 2, 3, 4, 5 linked by arrows, with a clay lump above box 1 and a fired pot above box 5.') },
            items: [
              { text: q('Nhào đất sét với nước cho dẻo đều tay', 'Knead clay with water until soft and even') },
              { text: q('Nặn khối đất dẻo thành hình chiếc bình', 'Shape the soft clay into a vase') },
              { text: q('Hong bình ở nơi râm mát cho khô tới lõi', 'Dry the vase in the shade to its core') },
              { text: q('Đốt lửa nhỏ đuổi nốt hơi ẩm còn sót lại', 'Use a gentle fire to drive off remaining damp') },
              { text: q('Tăng lửa tới mức nung gốm rồi để nguội dần', 'Raise heat to firing temperature, then cool slowly') }
            ],
            wrongFeedback: q('Con xem từng cặp bước: bước trước đã tạo ra trạng thái mà bước sau cần chưa?', 'Check each pair of steps: has the earlier step created what the next step requires?'),
            hint: q('Khi đất chưa dẻo có nặn được không, và khi bình còn ướt có nên tăng lửa lớn ngay không?', 'Can you shape clay before kneading it, and should you raise high heat before dampness leaves?'),
            explain: q('Phải nhào đất với nước cho dẻo rồi mới nặn thành bình. Nặn xong cần hong khô tới lõi, đốt lửa nhỏ đuổi hết ẩm sót rồi mới tăng tới nhiệt độ nung và để nguội dần.',
              'Clay is kneaded with water before shaping. The shaped vase is shade-dried to the core, warmed gently to remove leftover damp, then raised to firing heat and cooled slowly.')
          },
          mc('c8gm-p6', 'real-world',
            q('Bảng ghi thử nghiệm bốn mẩu đất sét giả sử theo nhiệt độ nung, kết quả ngâm nước một đêm và tiếng gõ. Mẻ tới nên chọn mức nung thấp nhất nào mà vẫn thành gốm?',
              'The table shows four made-up clay tests by firing temperature, overnight soak result, and tap sound. What is the lowest temperature that still makes solid pottery?'),
            [
              [q('750 °C vì mẩu ngâm nước vẫn còn nguyên và gõ kêu thanh', '750 °C because it stays intact in water and rings clear'),
                q('750 °C là mức thấp nhất mà mẩu đất không rã khi ngâm nước và giữ nguyên hình dáng.', '750 °C is the lowest heat where the clay stays intact in water and keeps its shape.'), true],
              [q('350 °C vì đây là mức nhiệt thấp nhất giúp đỡ tốn củi nhất', '350 °C since it is the lowest temperature and saves fuel'),
                q('Con nhìn cột ngâm nước ở 350 °C xem: mẩu đất có giữ được hình thành gốm không?', 'Check the soak column at 350 °C: did the piece stay whole like pottery?')],
              [q('1 050 °C vì mẩu này gõ nghe vang hơn mức nung 750 °C', '1,050 °C because it rings louder than at 750 °C'),
                q('1 050 °C cũng đạt thành gốm, nhưng đề hỏi mức nung thấp nhất vẫn thành gốm.', '1,050 °C also makes pottery, yet the question asks for the lowest working temperature.')],
              [q('1 500 °C vì nhiệt độ lò càng cao thì gốm càng cứng chắc', '1,500 °C because higher kiln heat always makes pottery harder'),
                q('Con xem bảng ở dòng 1 500 °C: mẩu đất lúc đó còn giữ được dáng bình không?', 'Check the 1,500 °C row in the table: did the piece keep its shape?')]
            ],
            q('Ở 350 °C đất vẫn rã thành bùn; ở 1 500 °C đất quá nóng nên chảy méo. Hai mức 750 °C và 1 050 °C đều thành gốm, trong đó 750 °C là mức thấp nhất đạt yêu cầu.',
              'At 350 °C the clay turns back to mud; at 1,500 °C it overheats and warps. Both 750 °C and 1,050 °C produce pottery, and 750 °C is the lowest that works.'),
            { svg: figP6, alt: q('Bảng bốn mẩu thử: 350 °C rã bùn, kêu đục; 750 °C nguyên, kêu thanh; 1 050 °C nguyên, vang rõ; 1 500 °C chảy méo, nứt méo.', 'Table of four tests: 350 °C mud, dull; 750 °C intact, clear; 1,050 °C intact, rings; 1,500 °C melted, warped.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế quanh đồ gốm và đất sét. Các tình huống đều là giả sử.',
          'Three real-world situations around pottery and clay. All scenarios are made up.'),
        questions: [
          mc('c8gm-a1', 'explain',
            q('Người ta đào được mảnh nồi gốm nằm dưới lớp đất ẩm hàng nghìn năm vẫn còn hình, còn vách đất chưa nung gần đó đã tan thành bùn. Vì sao?',
              'Diggers find pottery shards buried in damp soil for thousands of years still holding their shape, while nearby unfired mud walls turned to mud. Why?'),
            [
              [q('Nồi gốm được làm từ đá nghiền trộn cát chứ không làm từ đất sét', 'The pots were made from crushed stone instead of natural clay'),
                q('Nồi gốm cổ vẫn nặn từ đất sét như vách đất, chỉ khác ở khâu xử lí bằng lửa.', 'Ancient pots were shaped from clay just like mud walls; the difference is firing.')],
              [q('Nước mưa chỉ thấm vào chỗ vách đất, còn mảnh gốm nằm ở tầng đất khô', 'Rainwater only reached the mud wall while the shards lay in dry soil'),
                q('Đề bài cho biết chính các mảnh gốm cũng nằm ngay dưới lớp đất ẩm suốt hàng nghìn năm.', 'The prompt states the pottery shards themselves lay in damp soil for thousands of years.')],
              [q('Gốm đã qua biến đổi hoá học khi nung nên không rã lại trong đất ẩm', 'Firing chemically changed the pottery so damp soil cannot undo it'),
                q('Khoáng đất sét trong nồi đã thành chất mới khi nung, khác vách đất chưa nung gặp ẩm sẽ rã.', 'Firing turned the pot’s clay into a new substance, unlike unfired mud walls that break down when wet.'), true],
              [q('Vách đất bị gió thổi mòn dần, còn mảnh gốm chôn dưới đất nên không mòn', 'Wind wore the mud walls away while buried shards stayed safe from wind'),
                q('Vách đất ở đây đã tan thành bùn khi gặp ẩm, chứ không chỉ bị gió thổi mòn.', 'The mud walls softened back into mud in damp ground, not just from wind erosion.')]
            ],
            q('Vách đất chỉ phơi khô nên gặp đất ẩm lâu ngày nước lại chui vào làm rã thành bùn. Còn nồi gốm đã nung đủ nóng, tạo thành chất mới không thuận nghịch nên giữ hình qua hàng nghìn năm.',
              'Unfired mud walls merely dried, so dampness lets water re-enter and soften them back to mud. Fired pottery underwent an irreversible chemical change, keeping its shape for thousands of years.'),
            { svg: figA1, alt: q('Trong lớp đất ẩm, bên trái là vách đất đã tan thành đống bùn, bên phải là mảnh nồi gốm vẫn còn nguyên hình cạnh dấu hỏi.', 'Inside damp soil, on the left a mud wall collapsed into mud, on the right a fired pot keeps its shape beside a question mark.') }),
          mc('c8gm-a2', 'real-world',
            q('Giả sử một chiếc bình đất nung không tráng men đựng nước để trên bàn gỗ ở quán; một lúc sau mặt bàn dưới bình bị ướt nhẹ dù bình không nứt. Nên xử lí thế nào?',
              'Suppose an unglazed earthenware water pitcher sits on a wooden coffee-shop table; soon the table underneath turns damp even though the pitcher has no cracks. What should you do?'),
            [
              [q('Vứt ngay bình vì đất nung đang rã dần và sắp nhão ra thành bùn', 'Throw it away since the fired clay is turning back into mud'),
                q('Bình đã nung thành gốm rồi thì ngâm nước có nhão lại thành bùn được không?', 'Once clay has been fired into pottery, can water turn it back into mud?')],
              [q('Đem bình phơi nắng thật lâu cho khô hẳn rồi rót nước lại là hết thấm', 'Dry the pitcher well in bright sun so refilling stops all seeping'),
                q('Phơi nắng chỉ làm khô nước tạm thời chứ có bít được các lỗ nhỏ li ti trong thành gốm không?', 'Sun-drying removes water only for a moment; does it seal the tiny pores in the clay wall?')],
              [q('Rót nước lạnh hơn để nước không thấm qua được thành bình đất nung', 'Pour colder water so water cannot pass through the clay walls'),
                q('Nước lạnh vẫn là nước lỏng, vẫn thấm qua lỗ nhỏ li ti — thậm chí còn dễ đọng thêm sương bên ngoài.', 'Cold water is still liquid and seeps through tiny pores, and even collects extra dew outside.')],
              [q('Đặt đĩa lót dưới bình, hoặc đổi sang bình gốm tráng men kín nước', 'Place a saucer underneath, or switch to a glazed ceramic pitcher'),
                q('Đất nung không men còn lỗ nhỏ li ti nên hơi rỉ nước chứ không nhão; lót đĩa hoặc dùng đồ tráng men là ổn.', 'Unglazed earthenware has tiny pores that let water seep without softening; a saucer or glaze solves it.'), true]
            ],
            q('Đất nung ở khoảng 1 000 °C đã cứng và không nhão lại, nhưng khi không tráng men vẫn còn những lỗ nhỏ li ti nên nước thấm nhẹ ra ngoài. Chỉ cần lót đĩa hứng nước hoặc chọn bình có lớp men kín.',
              'Earthenware fired around 1,000 °C is hard and never turns back to mud, yet without glaze its tiny pores allow slight seeping. Using a coaster or switching to a glazed pitcher solves it.'),
            { svg: figA2, alt: q('Bình đất nung đặt trên bàn gỗ có vệt ẩm nhẹ dưới đáy bình, bên phải là ô dấu hỏi hỏi cách xử lí.', 'An earthenware pitcher on a wooden table with a slight damp ring underneath, beside a question mark box asking what to do.') }),
          {
            id: 'c8gm-a3', type: 'open', kind: 'explain',
            prompt: q('Một chiếc chén gốm vừa bị rơi vỡ. Em nhỏ hỏi: “Anh chị ơi, mình mang mảnh chén vỡ về ngâm nước cho mềm rồi nặn lại cái mới được không?” Con trả lời em thế nào?',
              'A ceramic cup just dropped and broke. Your younger sibling asks: “Can we soak the broken shards in water to soften them and shape a new cup?” How do you answer?'),
            figure: { svg: figA3, alt: q('Những mảnh chén gốm vỡ có mũi tên sang chậu nước ngâm và khung dấu hỏi.', 'Broken ceramic cup shards pointing to a water tub and a question mark box.') },
            points: [
              q('Nói rõ không nặn lại được vì chén đã nung thành chất mới, ngâm nước không nhão ra.', 'State clearly it cannot be reshaped since firing made a new substance that stays solid.'),
              q('Giải thích ngắn: chỉ đất sét phơi khô chưa nung mới gặp nước mềm ra để nặn lại.', 'Explain briefly: only unfired air-dried clay softens back in water to be reshaped.'),
              q('Nhắc em tránh chạm mảnh vỡ sắc cạnh, nhờ người lớn gom dọn cẩn thận.', 'Remind the sibling not to touch sharp shards and to let an adult sweep them up.')
            ],
            model: q('Em đừng đụng vào mảnh vỡ kẻo đứt tay, để người lớn quét nhé. Chén này đã nung trong lò nóng nên đất sét biến thành chất khác rồi, ngâm nước lâu mấy cũng không mềm ra được đâu. Chỉ đất sét phơi khô chưa nung mới rã ra thành đất dẻo để nặn lại thôi.',
              'Don’t touch the sharp shards or you’ll get cut—let an adult sweep them up. This cup was fired in a hot kiln, so the clay turned into a new substance and will never soften in water. Only unfired air-dried clay turns back into soft clay you can reshape.'),
            explain: q('Câu trả lời tốt giải thích được chén đã nung qua biến đổi hoá học nên không thể ngâm nước cho dẻo lại như đất chưa nung, đồng thời nhắc em tránh mảnh gốm vỡ sắc cạnh.',
              'A good answer explains that firing caused a chemical change so the cup cannot soften back in water like unfired clay, while reminding the sibling to stay clear of sharp shards.')
          }
        ],
        mission: q('Lấy một cục đất sét hoặc đất ruộng dẻo, nặn thành viên bi rồi hong khô nơi mát 2–3 ngày. Xin người lớn một mảnh gạch hoặc mảnh chậu gốm đã mòn cạnh, thả cùng viên đất khô vào cốc nước. Sau 30 phút, ghi xem vật nào rã, vật nào còn nguyên, rồi rửa tay sạch bằng xà phòng.',
          'Shape a marble from soft clay or wet field clay and shade-dry it for 2–3 days. Ask an adult for a smooth-edged brick or flowerpot shard, and drop both into a cup of water. After 30 minutes, record which one breaks down and which stays intact, then wash your hands with soap.')
      },
      review: {
        cards: [
          { id: 'c8gm-r1', front: q('Vì sao đất sét ướt dẻo, nặn được, còn phơi khô thì cứng nhưng ngâm nước lại rã?', 'Why is wet clay soft to shape, while air-dried clay hardens yet turns back to mud in water?'),
            back: q('Đất sét gồm nhiều phiến nhỏ xếp lớp. Khi phơi khô, nước xen giữa bay đi (biến đổi vật lí) nên đất co và cứng; ngâm nước thì nước chui lại vào làm đất nhão ra.', 'Clay has tiny stacked platelets. Air-drying removes water between layers (a physical change) so clay shrinks and hardens; soaking lets water slip back in.') },
          { id: 'c8gm-r2', front: q('Điều gì xảy ra ở khoảng 450–600 °C khiến đất sét nung không bao giờ nhão lại?', 'What happens at around 450–600 °C so fired clay never turns back to mud?'),
            back: q('Khoáng trong đất sét bị phân huỷ, tách hơi nước vốn nằm trong cấu tạo và tạo thành chất mới (biến đổi hoá học). Ngâm nước không thể đảo ngược lại thành đất dẻo.', 'Clay minerals decompose, releasing water from their structure and forming a new substance (a chemical change). Soaking cannot turn it back into soft clay.') },
          { id: 'c8gm-r3', front: q('Trước khi nung cần phơi đồ đất sét thế nào, và vì sao không đưa đồ còn ẩm vào lửa lớn?', 'How should clay pieces be dried before firing, and why keep damp clay out of high fire?'),
            back: q('Cần hong nơi râm mát cho khô từ từ tới tận lõi để ngoài và trong co đều. Nếu còn ẩm gặp lửa lớn, nước hoá hơi nở mạnh, thoát không kịp sẽ làm nứt hoặc vỡ đồ.', 'Shade-dry slowly to the core so outside and inside shrink evenly. In high fire, trapped moisture turns to steam and expands fast, cracking or shattering the piece.') },
          { id: 'c8gm-r4', front: q('Vì sao bình đất nung không tráng men có thể làm ẩm mặt bàn dù không hề rã ra?', 'Why can an unglazed earthenware pitcher dampen a table without turning back to mud?'),
            back: q('Gốm nung ở mức vừa (khoảng 1 000 °C) đã cứng và không nhão lại, nhưng không có men nên vẫn còn lỗ nhỏ li ti cho nước thấm nhẹ. Lót đĩa hoặc dùng đồ tráng men sẽ hết thấm.', 'Earthenware fired around 1,000 °C is hard and stays solid, yet without glaze its tiny pores let water seep slightly. A saucer or glaze prevents dampness.') },
          { id: 'c8gm-r5', front: q('Cần nhớ nguyên tắc an toàn nào quanh lò nung và đất sét?', 'What safety rules matter around kilns and clay?'),
            back: q('Lò nung rất nóng, gốm mới ra lò nhìn nguội vẫn gây bỏng. Chỉ người lớn nung; không tự đốt lửa, không cho đất vào bếp hay lò vi sóng vì dễ nổ vỡ.', 'Kilns get dangerously hot, and freshly fired pottery can still burn even when it looks cool. Only adults fire clay; never light fires or put clay in a stove or microwave, as it can explode.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
