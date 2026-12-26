/* Lesson: c8-indigo — Vải vớt khỏi vại chàm, sao lúc đó mới xanh? /
 * Why does cloth turn blue only after leaving the indigo vat?:
 * vì sao chất chàm màu xanh không tan trong nước lã mà phải đổi sang dạng tan màu vàng lục
 * trong vại có nước tro tính kiềm và men ủ; vì sao dạng tan thấm vào kẽ sợi rồi ra ngoài không khí
 * mới phản ứng với oxygen tạo lại chàm xanh không tan kẹt trong sợi; vì sao phải nhúng nhiều lượt
 * ngắn xen để gió thay vì ngâm một mạch quá lâu; cách đọc bảng dải vải thử, thiết kế thí nghiệm
 * công bằng, giải thích vải chàm thật vẫn phai dần khi giặt và nguyên tắc an toàn với nước vôi, nước tro
 * (bài mở rộng của phần Phản ứng hoá học và Dung dịch, KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - C&EN (Hội Hoá học Mỹ), Blue Jeans, 24/10/2011,
 *   https://cen.acs.org/articles/89/i43/Blue-Jeans.html [trích]:
 *   chàm dạng xanh không tan trong nước; phải đổi thành dạng vàng tan được trong nước có tính kiềm mới
 *   bám vào sợi; sợi ra khỏi bể nhuộm còn vàng, gặp oxygen trong không khí mới xanh; số lượt nhúng, thời
 *   gian nhúng và thời gian giữa các lượt quyết định độ đậm; nhúng quá lâu thì lớp màu lượt trước bị lấy đi.
 * - C&EN, Dyeing to learn chemistry, 26/07/2022,
 *   https://cen.acs.org/education/Chemistry-Pictures-Dyeing-learn-chemistry/100/web/2022/07 [trích]:
 *   oxygen trong không khí biến dạng vàng thành chàm xanh.
 * - ChemMatters 2-3/2018 (Hội Hoá học Mỹ), Indigo: the blue in blue jeans,
 *   https://teachchemistry.org/pdf/2021/11/23/14/02/20/a92f8351-3d04-48d9-a736-351588021298/indigo-the-blue-in-blue-jeans.pdf [trích]:
 *   chàm bám mặt ngoài sợi; mỗi lần giặt mất một ít nên màu phai dần; bột chàm lắng xuống vì không tan.
 * - ĐH Cornell, Indigo Dyeing (lớp 5–12),
 *   https://bpb-us-e1.wpmucdn.com/blogs.cornell.edu/dist/c/10116/files/newlogoIndigo-Dyeing-introduction-10vmxbk-165w0mz.pdf [trích]:
 *   dạng tan chui vào khe sợi, gặp không khí thành hạt không tan kẹt trong sợi; chất chàm xanh ngay trong
 *   bể thì không nhuộm được; sáp, dây buộc, nếp gấp chặn màu tạo hoa văn.
 * - HBCSE (Ấn Độ), Indigotin,
 *   https://chem.hbcse.tifr.res.in/wp-content/uploads/2024/08/Indigotin-English.pdf [trích]:
 *   vải nhuộm trong nước kiềm màu vàng lục; để ngoài không khí thì hoá xanh.
 * - Wiley, Advancement in Indigo Dyeing (tóm tắt),
 *   https://onlinelibrary.wiley.com/doi/10.1002/9781119905332.ch6 [trích]:
 *   chàm bám sợi bông yếu nên phải nhúng nhiều lượt, xen để không khí, màu mới đậm dần.
 * - VOV4 (03/07/2017), Kỹ thuật nhuộm chàm của người Dao đỏ,
 *   https://vov4.vov.vn/tim-hieu-dan-toc-viet-nam/ky-thuat-nhuom-cham-cua-nguoi-dao-do-126957.vov4 [trích]:
 *   ngâm cây chàm 4–5 hôm, bỏ bã, cho vôi, bột chàm lắng xuống như bùn non; hoà với nước tro; nước chín
 *   thì thấy màu vàng, nhúng tay vào ra xanh; mỗi lượt 15–20 phút rồi phơi, làm 5–6 lượt.
 * - Uỷ ban Nhà nước về NVNONN (10/04/2023), Sắc chàm của người Mông ở Sa Pa,
 *   https://scov.gov.vn/ban-sac-van-hoa/gioi-thieu-ban-sac-van-hoa/sac-cham-cua-nguoi-mong-o-sa-pa.html [trích]:
 *   ngâm lá 3 ngày, vớt bã, cho vôi khuấy; ủ với tro, rượu 4–5 ngày; nhuộm lặp lại nhiều lần; tay người
 *   nhuộm thường nhuốm xanh.
 * - Làng nghề Việt Nam (26/07/2012),
 *   http://langnghevietnam.vn/?go=New&igid=666&iid=2217&page=d [trích]:
 *   giặt vải cho ngấm đều trước khi nhuộm thì màu ăn đều.
 *
 * Khác thông tin phổ biến: một số bài báo viết vải chàm "không bao giờ phai"; bài này theo tài liệu hoá
 * học (ChemMatters 2018), hạt chàm bám mặt ngoài sợi nên mỗi lần giặt vẫn mất một ít và phai dần.
 * Quy ước số liệu: mọi khối lượng vải, lượng chàm mỗi lượt, bảng thử vại và tình huống trong trò chơi và
 * bài tập là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-indigo/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, vat = D.vat, cloth = D.cloth,
    wind = D.wind, cloud = D.cloud, leaf = D.leaf, crossMark = D.crossMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', INDIGO = '#1e3a8a',
    MID_BLUE = '#2563eb', PALE_BLUE = '#93c5fd', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', SLATE = '#64748b', CLAY = '#b45309',
    WOOD = '#92400e', VAT_YG = '#bef264', VAT_YG_STROKE = '#65a30d';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|L|mL|cm|m|%|°C|phút|giờ|ngày|lượt)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (g|kg|L|mL|cm|m|%|°C|minutes?|hours?|days?|turns?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: yellow-green vat + lifted cloth -> colour ? ---------- */
  var figHook = card(
    vat(96, 78, 84, 84, VAT_YG, CLAY) +
    cloth(76, 30, 40, 62, VAT_YG, LINE, -1) +
    go(152, 98, 224, 98, SURF, 5) +
    rect(244, 34, 134, 126, '#ffffff', SLATE, 2.2, 12, ' stroke-dasharray="6 4"') +
    same(311, 112, '?', RED, 40) +
    lab(96, 198, 'vại vàng lục', 'yellow-green', INK) +
    lab(311, 198, 'vải màu gì?', 'what colour?', BLUE),
    236
  );

  /* ---------- learning part 1: insoluble blue -> soluble yellow-green -> soaks in -> air turns blue ---------- */
  var figInsoluble = card(
    rect(112, 30, 152, 124, '#e0f2fe', LINE, 2.5, 10) +
    dot(148, 138, 6, INDIGO) + dot(166, 142, 6, INDIGO) + dot(184, 136, 7, INDIGO) +
    dot(204, 142, 6, INDIGO) + dot(222, 138, 6, INDIGO) + dot(174, 128, 5, MID_BLUE) +
    dot(196, 128, 5, MID_BLUE) +
    crossMark(322, 92, 14) +
    lab(200, 196, 'chàm xanh không tan', 'blue indigo sinks', INDIGO),
    240
  );

  var figVatSoluble = card(
    dot(54, 116, 6, INDIGO) + dot(70, 118, 6, INDIGO) + dot(86, 116, 6, INDIGO) +
    dot(62, 104, 6, INDIGO) + dot(78, 104, 6, INDIGO) + dot(70, 92, 5, MID_BLUE) +
    go(114, 102, 174, 102, SURF, 5) +
    vat(272, 42, 128, 114, VAT_YG, CLAY) +
    dot(236, 94, 4, VAT_YG_STROKE) + dot(260, 104, 4, VAT_YG_STROKE) + dot(286, 92, 4, VAT_YG_STROKE) +
    dot(308, 106, 4, VAT_YG_STROKE) + dot(248, 124, 4, VAT_YG_STROKE) + dot(276, 128, 4, VAT_YG_STROKE) +
    dot(302, 126, 4, VAT_YG_STROKE) +
    lab(74, 196, 'bột chàm', 'indigo', INDIGO) +
    lab(272, 196, 'nước tro → tan', 'ash vat → soluble', GREEN),
    240
  );

  var figSoak = card(
    rect(44, 34, 312, 22, '#e2e8f0', LINE, 2, 11) +
    rect(44, 78, 312, 22, '#e2e8f0', LINE, 2, 11) +
    rect(44, 122, 312, 22, '#e2e8f0', LINE, 2, 11) +
    dot(82, 67, 5, VAT_YG_STROKE) + dot(134, 67, 5, VAT_YG_STROKE) + dot(188, 67, 5, VAT_YG_STROKE) +
    dot(244, 67, 5, VAT_YG_STROKE) + dot(300, 67, 5, VAT_YG_STROKE) +
    dot(108, 111, 5, VAT_YG_STROKE) + dot(162, 111, 5, VAT_YG_STROKE) + dot(218, 111, 5, VAT_YG_STROKE) +
    dot(274, 111, 5, VAT_YG_STROKE) + dot(326, 111, 5, VAT_YG_STROKE) +
    lab(200, 196, 'dạng tan thấm vào sợi', 'soluble dye enters gaps', GREEN),
    240
  );

  var figAirLock = card(
    cloth(42, 34, 88, 120, VAT_YG, LINE, -1) +
    go(152, 94, 224, 94, SURF, 5) +
    cloth(246, 34, 88, 120, INDIGO, LINE, 3) +
    lab(86, 196, 'vừa vớt lên', 'just lifted', LINE) +
    lab(290, 196, 'ít phút sau', 'minutes later', INDIGO),
    240
  );

  /* ---------- learning part 2: thin surface coat, washing fades slowly, multiple dips ---------- */
  var figThinLayer = card(
    rect(72, 58, 256, 72, '#ffffff', LINE, 2.5, 36) +
    dot(112, 54, 6, INDIGO) + dot(148, 54, 6, INDIGO) + dot(184, 54, 6, INDIGO) +
    dot(220, 54, 6, INDIGO) + dot(256, 54, 6, INDIGO) + dot(292, 54, 6, INDIGO) +
    dot(112, 134, 6, INDIGO) + dot(148, 134, 6, INDIGO) + dot(184, 134, 6, INDIGO) +
    dot(220, 134, 6, INDIGO) + dot(256, 134, 6, INDIGO) + dot(292, 134, 6, INDIGO) +
    lab(200, 196, 'mỗi lượt bám lớp mỏng', 'one dip: a thin coat', INDIGO),
    240
  );

  var figWashFade = card(
    cloth(56, 36, 84, 112, INDIGO, LINE, 3) +
    go(164, 92, 232, 92, SURF, 5) +
    cloth(256, 36, 84, 112, MID_BLUE, LINE, 2) +
    dot(274, 160, 4, BLUE) + dot(298, 164, 4, BLUE) + dot(322, 158, 4, BLUE) +
    lab(200, 196, 'giặt nhiều lần phai dần', 'washes fade it slowly', BLUE),
    240
  );

  var figMultiDip = card(
    same(71, 34, '1', BLUE, 22) +
    same(200, 34, '2', MID_BLUE, 22) +
    same(329, 34, '3', INDIGO, 22) +
    cloth(34, 50, 74, 104, PALE_BLUE, BLUE, 1) +
    go(118, 102, 152, 102, SURF, 4) +
    cloth(163, 50, 74, 104, MID_BLUE, INDIGO, 2) +
    go(247, 102, 281, 102, SURF, 4) +
    cloth(292, 50, 74, 104, INDIGO, LINE, 3) +
    lab(200, 196, 'nhiều lượt: đậm dần', 'more dips: darker blue', INDIGO),
    240
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    vat(78, 34, 72, 82, VAT_YG, CLAY) +
    go(132, 66, 170, 66, SURF, 5) +
    wind(184, 44) +
    same(200, 108, 'O₂', BLUE, 22) +
    go(230, 66, 268, 66, SURF, 5) +
    cloth(284, 24, 72, 96, INDIGO, LINE, 3) +
    path('M20,136 H380', '#cbd5e1', 2) +
    path('M200,144 V266', '#cbd5e1', 2) +
    lab(100, 174, 'tan mới thấm', 'dissolves in', GREEN) +
    lab(300, 174, 'gặp O₂ xanh', 'O₂ → blue', INDIGO) +
    lab(100, 232, 'nhiều lượt', 'many dips', BLUE) +
    lab(300, 232, 'tránh kiềm', 'avoid alkali', RED),
    274
  );

  /* ---------- question figures (NO answers shown!) ---------- */
  var figC1 = card(
    cloud(106, 36) +
    cloth(72, 62, 68, 92, VAT_YG, LINE, -1) +
    dot(88, 162, 4, SURF) + dot(112, 166, 4, SURF) +
    go(158, 108, 204, 108, SURF, 5) +
    cloth(220, 62, 68, 92, INDIGO, LINE, 3) +
    rect(308, 62, 74, 92, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(345, 120, '?', RED, 36) +
    lab(200, 200, 'còn ướt, trong bóng râm', 'wet, in the shade', BLUE),
    244
  );

  var figC2 = card(
    cloth(42, 42, 76, 106, PALE_BLUE, BLUE, 1) +
    go(136, 95, 184, 95, SURF, 5) +
    cloth(198, 42, 76, 106, INDIGO, LINE, 3) +
    rect(296, 42, 86, 106, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(339, 108, '?', RED, 36) +
    lab(200, 198, 'sắp buổi nhuộm sao?', 'how to plan dips?', INDIGO),
    240
  );

  var figP1 = card(
    rect(28, 56, 56, 76, '#f87171', LINE, 2, 6) +
    go(92, 94, 118, 94, LINE, 4) +
    rect(126, 56, 56, 76, '#fecaca', LINE, 2, 6) +
    same(200, 36, '?', RED, 28) +
    path('M200,52 V164', '#cbd5e1', 2) +
    cloth(222, 48, 56, 86, VAT_YG, LINE, -1) +
    go(286, 92, 312, 92, SURF, 4) +
    cloth(320, 48, 56, 86, INDIGO, LINE, 3) +
    lab(104, 200, 'pha loãng', 'diluting', RED) +
    lab(296, 200, 'vải hoá xanh', 'turns blue', INDIGO),
    248
  );

  var figP2 = card(
    rect(34, 62, 112, 96, '#e0f2fe', LINE, 2.2, 8) +
    dot(60, 144, 5, INDIGO) + dot(80, 146, 5, INDIGO) + dot(102, 144, 5, INDIGO) + dot(122, 146, 5, INDIGO) +
    path('M112,30 L86,126', WOOD, 5, ' stroke-linecap="round"') +
    go(162, 108, 204, 108, SURF, 5) +
    cloth(218, 56, 66, 96, '#ffffff', SLATE, 0) +
    dot(236, 162, 4, PALE_BLUE) + dot(258, 166, 4, PALE_BLUE) +
    rect(302, 56, 80, 96, '#ffffff', RED, 2, 10, ' stroke-dasharray="6 4"') +
    same(342, 118, '?', RED, 36) +
    lab(200, 200, 'khuấy nước lã: trôi hết', 'plain water: washes off', RED),
    244
  );

  var figP3 = card(
    vat(96, 56, 96, 102, VAT_YG, CLAY, INDIGO) +
    dot(186, 78, 5, '#ffffff', SURF) + dot(202, 68, 4, '#ffffff', SURF) +
    go(166, 108, 218, 108, RED, 5) +
    rect(236, 48, 138, 110, '#ffffff', RED, 2, 12, ' stroke-dasharray="6 4"') +
    same(305, 118, '?', RED, 40) +
    lab(96, 200, 'váng mỏng', 'thin skin', INDIGO) +
    lab(305, 200, 'khuấy tung?', 'stir hard?', RED),
    244
  );

  var figP4 = card(
    cloth(24, 34, 86, 112, INDIGO, LINE, 3) +
    rect(134, 16, 250, 56, '#e0f2fe', SURF, 2, 10) +
    lab(259, 39, 'vải 600 g', '600 g cloth', BLUE) +
    rect(134, 84, 250, 56, '#fef9c3', AMBER, 2, 10) +
    lab(259, 107, '2 g / 100 g vải', '2 g / 100 g', AMBER) +
    rect(14, 166, 184, 58, '#f1f5f9', SLATE, 2, 10) +
    lab(106, 190, 'giặt mất 1/4', 'wash loses 1/4', INK) +
    rect(206, 166, 180, 58, '#ffffff', RED, 2, 10, ' stroke-dasharray="6 4"') +
    lab(296, 190, 'còn 45 g: ?', 'keep 45 g: ?', RED),
    244
  );

  var figP5 = card(
    leaf(44, 28, 16) +
    cloth(338, 12, 34, 34, INDIGO, LINE, 2) +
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
    rect(10, 10, 58, 56, '#e0f2fe', SURF, 2, 8) + lab(39, 33, 'Vại', 'Vat', BLUE) +
    rect(74, 10, 132, 56, '#e0f2fe', SURF, 2, 8) + lab(140, 33, 'Nước vại', 'Vat liquid', BLUE) +
    rect(212, 10, 178, 56, '#e0f2fe', SURF, 2, 8) + lab(301, 33, 'Thử → Giũ', 'Test → Rinse', BLUE) +
    rect(10, 72, 58, 56, '#ffffff', SLATE, 2, 8, ' class="vat-row"') + same(39, 108, '1', INK, 22) +
    rect(74, 72, 132, 56, '#dbeafe', SLATE, 2, 8) + lab(140, 95, 'Xanh đục', 'Blue-grey', INDIGO) +
    rect(212, 72, 178, 56, '#ffffff', SLATE, 2, 8) + lab(301, 95, 'Xanh, trôi', 'Blue, washes', RED) +
    rect(10, 134, 58, 56, '#ffffff', SLATE, 2, 8, ' class="vat-row"') + same(39, 170, '2', INK, 22) +
    rect(74, 134, 132, 56, '#fef9c3', SLATE, 2, 8) + lab(140, 157, 'Vàng lục', 'Yel-green', GREEN) +
    rect(212, 134, 178, 56, '#ffffff', SLATE, 2, 8) + lab(301, 157, 'Vàng, trôi', 'Yellow, gone', RED) +
    rect(10, 196, 58, 56, '#ffffff', SLATE, 2, 8, ' class="vat-row"') + same(39, 232, '3', INK, 22) +
    rect(74, 196, 132, 56, '#fef9c3', SLATE, 2, 8) + lab(140, 219, 'Vàng lục', 'Yel-green', GREEN) +
    rect(212, 196, 178, 56, '#ffffff', SLATE, 2, 8) + lab(301, 219, 'Xanh, bền', 'Blue, stays', INDIGO) +
    rect(10, 258, 58, 56, '#ffffff', SLATE, 2, 8, ' class="vat-row"') + same(39, 294, '4', INK, 22) +
    rect(74, 258, 132, 56, '#fef9c3', SLATE, 2, 8) + lab(140, 281, 'Vàng lục', 'Yel-green', GREEN) +
    rect(212, 258, 178, 56, '#ffffff', SLATE, 2, 8) + lab(301, 281, 'Xanh, trôi', 'Blue, washes', RED) +
    lab(200, 344, 'vại nào dùng được?', 'which vat is ready?', RED),
    384
  );

  var figA1 = card(
    vat(88, 66, 86, 86, VAT_YG, CLAY) +
    rect(74, 34, 28, 36, '#fed7aa', LINE, 2, 6) +
    go(148, 102, 188, 102, SURF, 5) +
    dot(224, 42, 4, SURF) + dot(238, 52, 4, SURF) + dot(230, 30, 4, SURF) +
    rect(210, 68, 44, 56, INDIGO, LINE, 2, 8) +
    rect(294, 48, 86, 104, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(337, 114, '?', RED, 38) +
    lab(88, 200, 'nước vại', 'vat liquid', GREEN) +
    lab(266, 200, 'tay xanh, rửa?', 'blue skin, why?', INDIGO),
    244
  );

  var figA2 = card(
    cloth(64, 48, 68, 96, VAT_YG, LINE, -1) +
    dot(84, 152, 4, SURF) + dot(108, 156, 4, SURF) +
    rect(162, 50, 76, 94, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 110, '?', RED, 36) +
    cloth(268, 48, 68, 96, VAT_YG, LINE, -1) +
    dot(288, 152, 4, SURF) + dot(312, 156, 4, SURF) +
    lab(200, 200, 'thử oxygen sao cho đúng?', 'how to test oxygen?', BLUE),
    244
  );

  var figA3 = card(
    rect(26, 32, 140, 96, '#fef9c3', AMBER, 3, 10) +
    cloth(50, 48, 42, 64, INDIGO, LINE, 3) +
    crossMark(132, 80, 14) +
    go(182, 106, 224, 106, LINE, 5) +
    rect(240, 82, 134, 88, '#e0f2fe', SURF, 2.5, 10) +
    cloth(268, 42, 78, 86, MID_BLUE, INDIGO, 2) +
    dot(266, 146, 4, BLUE) + dot(296, 152, 4, BLUE) + dot(328, 144, 4, BLUE) + dot(350, 154, 4, BLUE),
    222
  );

  var altInsoluble = q('Bột chàm màu xanh lắng dưới đáy cốc nước kèm dấu gạch chéo đỏ: chàm xanh không tan trong nước.',
    'Blue indigo powder settled at the bottom of a water beaker with a red cross: blue indigo does not dissolve in water.');
  var altSoak = q('Ba sợi vải song song có các hạt chất chàm dạng tan màu vàng lục thấm vào các kẽ ở lớp ngoài sợi.',
    'Three parallel fibres with soluble yellow-green indigo particles entering gaps on the outer fibre layer.');
  var altAirLock = q('Bên trái là tấm vải vàng lục vừa vớt lên, ít phút sau chuyển sang tấm vải xanh đậm bên phải.',
    'On the left is a yellow-green cloth just lifted from the vat; minutes later it turns into a deep blue cloth on the right.');
  var altMultiDip = q('Ba tấm vải đánh số 1, 2, 3 đậm màu dần từ xanh nhạt sang xanh chàm đậm qua nhiều lượt nhúng.',
    'Three cloths numbered 1, 2, 3 growing deeper from pale blue to dark indigo across dips.');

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
    id: 'c8-indigo',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng hoá học lớp 8. Vải vớt khỏi vại chàm, sao lúc đó mới xanh?',
      'Grade 8 chemistry extension. Why does cloth turn blue only after leaving the indigo vat?'),
    terms: [
      q('chất chàm xanh', 'blue indigo'),
      q('chất chàm dạng tan', 'soluble indigo'),
      q('vại chàm', 'indigo vat'),
      q('nước tro (tính kiềm)', 'ash water (alkaline)'),
      q('dải vải thử', 'test strip')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VTV3', verified: '2026-12-27', title: q('Đôi bàn tay nhúng chàm vì đam mê cái đẹp', 'Hands dipped in indigo for the love of beauty (Vietnamese)'), url: 'https://www.youtube.com/watch?v=DDAt5OfmqYI' },
      { kind: 'video', lang: 'en', source: 'Wonders Uncovered', verified: '2026-12-27', title: q('Lá xanh thành màu chàm thế nào? (tiếng Anh)', 'How Green Leaves Become Indigo Blue'), url: 'https://www.youtube.com/watch?v=uAW44kf8-Jw' }
    ],
    steps: {
      hook: {
        scenario: q('Người Mông và người Dao ở Sa Pa nhuộm vải chàm trong những vại nước lớn. Lạ một điều là nước trong vại chàm đã sẵn sàng nhuộm lại có màu vàng lục chứ không phải màu xanh chàm.',
          'Hmong and Dao dyers in Sa Pa dye cloth in large vats. Surprisingly, the liquid in a ready-to-use indigo vat is yellow-green rather than indigo blue.'),
        prompt: q('Khi người thợ vừa nhấc tấm vải từ vại nước vàng lục lên, tấm vải lúc ấy có màu gì?',
          'Right when the dyer lifts the cloth out of the yellow-green vat, what colour is it?'),
        figure: { svg: figHook, alt: q('Vại nước màu vàng lục có tấm vải vàng lục vừa nhấc lên, mũi tên chỉ sang khung dấu hỏi hỏi vải màu gì.',
          'A yellow-green vat with a yellow-green cloth lifting out, pointing to a question mark box asking what colour the cloth turns.') },
        options: [
          { text: q('Xanh chàm đậm ngay từ lúc còn nằm trong vại nước', 'Already deep indigo blue while still in the vat') },
          { text: q('Vàng lục, rồi một lát sau mới xanh dần', 'Yellow-green, then turning blue moments later') },
          { text: q('Trắng nguyên như cũ vì chưa có màu nào bám', 'Still plain white with no dye stuck yet') }
        ],
        answer: 1,
        reveal: q('Tấm vải vớt lên mang màu vàng lục giống nước vại, rồi vài phút sau mới chuyển sang xanh chàm. Màu xanh không lấy trực tiếp từ nước vại mà mới hiện ra sau khi vải rời vại. Ta cùng tìm hiểu xem điều gì đã tạo ra sắc xanh ấy.',
          'The lifted cloth starts yellow-green like the vat liquid, then turns indigo blue a few minutes later. The blue does not come straight from the vat liquid; it forms only after the cloth leaves the vat. Let us find out what creates that blue.')
      },
      explore: {
        intro: q('Mọi mẻ nhuộm và tình huống dưới đây đều là giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All dyeing batches and situations below are made up. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'c8-indigo/lab',
        tasks: [
          { id: 'c8in-t1', auto: true, text: q('Mở Vải ra màu gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How dark is the cloth? Get 4 cases right on the first guess.') },
          { id: 'c8in-t2', auto: true, text: q('Mở Chọn việc nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which action works? Get 4 cases right on the first guess.') },
          { id: 'c8in-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao chất màu phải thấm được vào kẽ sợi thì vải mới lên màu đều?', 'Answer for yourself, then tick: why must the dye soak into fibre gaps for the cloth to colour evenly?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Chàm đổi dạng thế nào?', 'How does indigo change form?'),
            items: [
              { svg: figInsoluble, alt: altInsoluble,
                text: q('Chất chàm màu xanh không tan trong nước, nên bột chàm chỉ lắng đáy chứ không thấm vào sợi.', 'Blue indigo does not dissolve in water, so its powder just settles instead of entering fibres.') },
              { svg: figVatSoluble, alt: q('Bột chàm xanh qua mũi tên vào vại nước tro có tính kiềm tạo thành chất mới màu vàng lục tan đều.', 'Blue indigo powder points into an alkaline ash-water vat, turning into a dissolved yellow-green substance.'),
                text: q('Trong vại có nước tro tính kiềm và men ủ, chàm đổi thành chất mới màu vàng lục, tan được.', 'In a vat with alkaline ash water and fermenting microbes, indigo becomes a soluble yellow-green substance.') },
              { svg: figSoak, alt: altSoak,
                text: q('Nhờ tan được trong nước vại, chất vàng lục thấm vào các kẽ ở lớp ngoài sợi vải.', 'Because it dissolves in the vat liquid, the yellow-green substance enters gaps on the outer fibre layer.') },
              { svg: figAirLock, alt: altAirLock,
                text: q('Ra khỏi vại, vải đổi dần sang xanh: chàm xanh không tan đã trở lại và kẹt trong sợi.', 'Out of the vat, cloth turns blue: insoluble blue indigo has returned and locked into fibres.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8in-c1', 'explain',
              q('Vải nằm trong vại cả buổi vẫn vàng lục; vớt ra vài phút đã xanh dần dù còn ướt và ở trong bóng râm. Điều gì làm vải hoá xanh?',
                'Cloth stays yellow-green in the vat all morning, yet turns blue minutes after lifting, even while wet and in the shade. What makes it turn blue?'),
              [
                [q('Nước bay hơi làm vải khô đi rồi mới hiện màu xanh', 'Water evaporates so drying makes blue appear'),
                  q('Vải vẫn đang còn ướt mà màu xanh đã hiện lên. Chuyện khô đi có giải thích được không?', 'The cloth is still soaking wet while turning blue. Can drying explain that?')],
                [q('Ánh nắng mặt trời chiếu vào sợi vải làm đổi màu nước trên vải', 'Sunlight hitting the fibres turns the vat liquid into blue'),
                  q('Tấm vải đang để trong bóng râm, không có nắng chiếu mà vẫn hoá xanh đấy thôi.', 'The cloth sits in the shade with no sunlight at all, yet it still turns blue.')],
                [q('Chất chàm dạng tan phản ứng với oxygen trong không khí', 'Soluble indigo on cloth reacts with oxygen in the air'),
                  q('Vải còn ướt và ở bóng râm cho thấy không phải do khô hay nắng, mà chính oxygen tạo màu xanh.', 'Being wet and shaded rules out drying or sun, so oxygen in the air makes the blue.'), true]
              ],
              q('Khí oxygen trong không khí phản ứng với chất chàm dạng tan màu vàng lục, tạo lại chất chàm xanh không tan. Phản ứng này xảy ra ngay khi vải còn ướt và không cần ánh nắng.',
                'Oxygen gas in the air reacts with yellow-green soluble indigo to form insoluble blue indigo again. This reaction happens while the cloth is still wet and needs no sunlight.'),
              { svg: figC1, alt: q('Tấm vải vàng lục còn nhỏ giọt dưới đám mây bóng râm, mũi tên chuyển sang tấm vải xanh đậm cạnh khung dấu hỏi.', 'A dripping yellow-green cloth under a shade cloud points to a deep blue cloth beside a question mark box.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Vải xanh nhờ phơi nắng cho khô”? Không. Dù vải còn ướt và ở trong bóng râm, gặp oxygen trong không khí là vải vẫn hoá xanh.', '“Cloth turns blue by drying in the sun”? No. Even wet and in the shade, cloth turns blue as soon as it meets oxygen in the air.') },
          {
            type: 'chain',
            title: q('Màu xanh bám lên sợi vải thế nào?', 'How does blue build up on fibres?'),
            items: [
              { svg: figThinLayer, alt: q('Sợi vải trắng có một lớp hạt chàm xanh mỏng bám dọc mặt ngoài sợi.', 'A white fibre with a thin coat of blue indigo dots along its outer surface.'),
                text: q('Mỗi lượt nhúng, sợi vải chỉ giữ được một ít chất chàm.', 'On each dip, the cloth fibres hold only a small amount of indigo.') },
              { svg: figWashFade, alt: q('Tấm vải chàm đậm qua mũi tên giặt chuyển sang xanh vừa hơn, vài hạt xanh nhỏ rơi xuống.', 'A deep indigo cloth points through washing to a slightly lighter blue cloth with a few blue dots coming off.'),
                text: q('Chàm thấm vào kẽ ở lớp ngoài của sợi, lõi sợi vẫn trắng, nên giặt nhiều thì phai dần.', 'Indigo enters gaps on the outer fibre layer while the core stays white, so repeated washing fades it.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8in-c2', 'real-world',
              q('Muốn tấm vải lên màu xanh chàm đậm hơn, người thợ nên sắp xếp buổi nhuộm theo cách nào dưới đây?',
                'To dye a piece of cloth a deeper indigo blue, how should the dyer plan the work?'),
              [
                [q('Nhúng nhiều lượt ngắn, giữa mỗi lượt lấy ra để gió', 'Dip for many short turns, airing the cloth between dips'),
                  q('Mỗi lượt thêm một lớp chàm xanh mới, còn để gió giúp màu kịp hiện ra trước lượt sau.', 'Each turn adds another thin blue coat, and airing lets it form before the next dip.'), true],
                [q('Ngâm vải một mạch suốt cả ngày trong vại rồi mới vớt', 'Soak the cloth straight through the whole day before lifting'),
                  q('Lớp chàm của lượt trước, ngâm mãi trong nước vại kiềm thì có còn nguyên không?', 'If you leave earlier indigo soaking in the alkaline vat all day, does that layer stay intact?')],
                [q('Nhúng đúng một lượt thật kĩ rồi phơi dưới nắng gắt', 'Make just one careful dip, then hang in harsh sun'),
                  q('Sau một lượt nhúng chỉ có một lớp chàm mỏng. Nắng gắt có tự tạo thêm chất chàm không?', 'One dip leaves only a thin dye layer. Can harsh sunlight create extra indigo?')],
                [q('Khuấy tung vại nước liên tục suốt lúc đang ngâm vải', 'Stir the vat vigorously the whole time cloth sits inside'),
                  q('Khuấy tung cuốn nhiều bọt khí vào lòng vại; nước vại có còn giữ nguyên màu vàng lục không?', 'Vigorous stirring mixes air bubbles into the vat; can the liquid stay yellow-green?')]
              ],
              q('Mỗi lượt nhúng ngắn rồi để gió chồng thêm một lớp chàm xanh không tan lên sợi vải. Nhờ vậy màu đậm dần mà không bị nước vại kiềm hoà tan bớt lớp cũ.',
                'Each short dip followed by airing adds another insoluble blue layer onto the fibres. Colour deepens steadily without alkaline vat liquid dissolving earlier coats back out.'),
              { svg: figC2, alt: q('Tấm vải xanh nhạt có mũi tên sang tấm vải xanh chàm đậm cạnh khung dấu hỏi hỏi sắp buổi nhuộm thế nào.', 'A pale blue cloth points to a deep indigo cloth beside a question mark box asking how to plan the dips.') })
          },
          { type: 'callout', kind: 'real', text: q('Có nhà người Dao đỏ ở Sa Pa nhúng vải 15–20 phút rồi hong gió, làm 5–6 lượt để có màu chàm đậm.', 'Some Red Dao households in Sa Pa dip cloth for 15–20 minutes, air it, and repeat 5–6 turns for deep indigo.') },
          { type: 'callout', kind: 'myth', text: q('“Ngâm vải một mạch càng lâu thì màu càng đậm”? Không. Muốn đậm phải nhúng nhiều lượt xen để gió; ngâm quá lâu màu còn tan bớt.', '“Soaking cloth longer in one go makes it darker”? No. Deep colour needs repeated dips with airing; over-soaking dissolves dye back.') },
          { type: 'callout', kind: 'warning', text: q('Nước vôi và nước tro trong vại có tính kiềm ăn da, hại mắt. Con không tự pha vại chàm; chỉ đứng xem người lớn làm và đeo găng khi cần.', 'Lime water and alkaline ash water in the vat can burn skin and harm eyes. Never mix a vat yourself; only watch adults wearing gloves.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: từ vại nước vàng lục gặp oxygen ngoài không khí thành vải xanh đậm; dạng tan mới thấm, gặp O₂ hoá xanh, nhúng nhiều lượt và tránh kiềm.', 'Summary diagram: yellow-green vat liquid meets oxygen in air to form deep blue cloth; soluble form soaks in, O₂ turns it blue, use many dips, and avoid alkali.') },
        keyPoints: [
          { svg: figInsoluble, alt: altInsoluble, text: q('Chàm xanh không tan; phải đổi sang dạng tan vàng lục.', 'Blue indigo is insoluble; it must turn soluble yellow-green.') },
          { svg: figSoak, alt: altSoak, text: q('Dạng tan thấm vào kẽ sợi vải khi nhúng trong vại.', 'Soluble indigo soaks into fibre gaps inside the vat.') },
          { svg: figAirLock, alt: altAirLock, text: q('Ngoài gió, dạng tan gặp oxygen tạo chàm xanh kẹt trong sợi.', 'In air, soluble dye meets oxygen to lock blue indigo in.') },
          { svg: figMultiDip, alt: altMultiDip, text: q('Nhúng nhiều lượt xen để gió; tránh chạm nước vôi, nước tro.', 'Use many dips with airing; avoid touching lime or ash water.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Bài này mở rộng bài Phản ứng hoá học: màu mới kèm thay đổi độ tan cho thấy đã có chất mới sinh ra khi gặp oxygen.', 'This extends Chemical Reactions: a new colour plus changed solubility shows a new substance formed with oxygen.') },
          { lesson: 'c8-solutions', note: q('Bài này nối với bài Dung dịch: chỉ chất ở dạng tan mới đi vào kẽ sợi, còn chất không tan chỉ lắng xuống đáy.', 'This links to Solutions: only a dissolved substance enters fibre gaps, while an insoluble one simply settles.') },
          { lesson: 'c8-reaction-rate', note: q('Giăng rộng vải để nhiều mặt sợi gặp oxygen giúp phản ứng hoá xanh diễn ra nhanh và đều hơn.', 'Spreading cloth wide gives more surface area to meet oxygen so turning blue happens faster and more evenly.') }
        ]
      },
      practice: {
        questions: [
          mc('c8in-p1', 'connect',
            q('Nối với bài Phản ứng hoá học. Vải từ vàng lục hoá xanh khác gì khi pha loãng nước màu, và dấu hiệu nào cho biết đã có chất mới?',
              'Link to Chemical Reactions. How does cloth turning from yellow-green to blue differ from diluting food dye, and what sign points to a new substance?'),
            [
              [q('Cả hai đều là biến đổi vật lí vì màu vẫn nằm trên vải và nước', 'Both are physical changes because colour remains on cloth and water'),
                q('Chất vàng lục ban đầu tan được, còn chất xanh sau đó không tan. Cùng một chất có đổi tính chất vậy không?', 'The yellow-green form dissolves, while the blue form does not. Would the same substance change like that?')],
              [q('Pha loãng giữ chất cũ, còn vải đổi hẳn màu và thành chất không tan', 'Diluting keeps the old dye; cloth shifts colour to an insoluble solid'),
                q('Xuất hiện màu xanh mới cùng chất không tan cho thấy chất vàng lục đã biến thành chất khác.', 'A new blue colour plus an insoluble solid show the yellow-green substance became a new one.'), true],
              [q('Pha loãng mới tạo ra chất mới vì màu nước trong cốc nhạt hẳn đi', 'Only diluting creates a new substance because the liquid looks much paler'),
                q('Pha thêm nước chỉ làm các hạt màu thưa ra hơn, giống pha đường vào nước. Có chất mới nào sinh ra không?', 'Adding water only spreads dye particles apart, like dissolving sugar. Is any new substance formed?')],
              [q('Cả hai đều là phản ứng hoá học vì nhìn bằng mắt đều thấy khác màu cũ', 'Both are chemical reactions simply because both shades look noticeably different'),
                q('Ở bài trước con biết đổi độ đậm nhạt khi pha thêm nước chưa đủ kết luận có chất mới.', 'Earlier you learned that fading shade by adding water does not prove a new substance formed.')]
            ],
            q('Pha loãng nước màu chỉ làm hạt màu thưa ra, chất vẫn giữ nguyên nên là biến đổi vật lí. Còn vải chàm đổi từ vàng lục tan được sang xanh không tan, đó là phản ứng hoá học tạo chất mới.',
              'Diluting food dye only spreads particles apart while keeping the same substance, a physical change. Indigo cloth shifts from soluble yellow-green to insoluble blue, a chemical reaction making a new substance.'),
            { svg: figP1, alt: q('Bên trái là cốc nước màu đỏ pha loãng thành hồng nhạt. Bên phải là vải vàng lục hoá xanh đậm, ở giữa có dấu hỏi.', 'On the left a red dye beaker diluted to pale pink. On the right yellow-green cloth turning deep blue, with a question mark between.') }),
          mc('c8in-p2', 'find-error',
            q('Nam khuấy thật kĩ bột chàm xanh vào chậu nước lã rồi nhúng vải. Giũ qua nước là màu trôi gần hết, Nam bảo: “Tại mình khuấy chưa đủ lâu.” Nam sai ở đâu?',
              'Nam stirs blue indigo powder hard into plain water and dips cloth. Rinsing washes nearly all blue off, and Nam says: “I did not stir long enough.” Where is Nam wrong?'),
            [
              [q('Nam cần khuấy thêm thật mạnh cho bột chàm xanh tan hết vào nước lã', 'Nam just needs to stir much longer until blue indigo dissolves completely'),
                q('Con nhớ bài Dung dịch: khuấy có biến một chất không tan trong nước thành chất tan được không?', 'Recall Solutions: can stirring turn an insoluble substance into one that dissolves in plain water?')],
              [q('Nam quên phơi tấm vải thật khô ngoài nắng trước khi đem đi giũ nước', 'Nam forgot to dry the cloth completely in bright sun before rinsing it'),
                q('Bột chàm vốn đã là màu xanh bám lỏng bên ngoài sợi. Phơi nắng có giúp hạt bột chui vào kẽ sợi không?', 'The powder is already blue sitting loosely outside fibres. Does sunlight pull powder into fibre gaps?')],
              [q('Nam đổ quá nhiều nước lã nên màu xanh bị pha loãng quá mức', 'Nam used too much plain water, making the blue colour too pale'),
                q('Dù dùng ít nước lã hơn thì bột chàm xanh vẫn chỉ lơ lửng và lắng đáy, không thấm được vào sợi.', 'Even with less plain water, blue powder still settles without soaking into fibres.')],
              [q('Chàm xanh không tan trong nước lã nên chỉ bám lỏng ngoài sợi vải', 'Blue indigo is insoluble in plain water, so it only coats the outside'),
                q('Không đổi sang dạng tan thì hạt chàm xanh không thấm vào kẽ sợi, giũ nước sẽ trôi ngay.', 'Without turning soluble, blue particles cannot enter fibre gaps and rinse straight off.'), true]
            ],
            q('Khuấy lâu hơn không làm chất chàm xanh tan được trong nước lã. Hạt chàm chỉ bám hờ bên ngoài sợi nên giũ nước là trôi gần hết; phải đổi sang dạng tan trong vại kiềm mới nhuộm được.',
              'Stirring longer cannot dissolve blue indigo in plain water. Powder clings loosely outside fibres and rinses off; it must be turned into its soluble form in an alkaline vat to dye cloth.'),
            { svg: figP2, alt: q('Chậu nước lã có que khuấy và bột chàm xanh lắng đáy, mũi tên sang tấm vải giũ trôi màu cạnh dấu hỏi.', 'A tub of plain water with a stirring rod and blue powder at the bottom points to a rinsed cloth beside a question mark.') }),
          mc('c8in-p3', 'what-if',
            q('Để vại chàm qua đêm, mặt nước có lớp váng xanh mỏng, bên dưới vẫn vàng lục. Nếu khuấy tung cho thật nhiều không khí trộn vào vại thì chuyện gì xảy ra?',
              'Left overnight, the vat forms a thin blue skin on top while staying yellow-green underneath. What happens if you stir hard and mix lots of air into the vat?'),
            [
              [q('Nhiều chất vàng lục gặp oxygen thành chàm xanh không tan, lắng đáy', 'Much yellow-green dye meets oxygen, turns insoluble blue, and sinks'),
                q('Chất chàm xanh sinh ra ngay trong vại không còn tan nữa nên lắng xuống, làm vại mất sức nhuộm.', 'Blue indigo formed inside the vat cannot dissolve, so it sinks and weakens the vat.'), true],
              [q('Lớp váng xanh tan ngược vào nước, làm vại đậm và dễ nhuộm hơn', 'The blue skin dissolves back in, making the vat stronger for dyeing'),
                q('Không khí có làm chàm xanh đổi sang dạng tan không, hay đang làm điều ngược lại?', 'Does air turn blue indigo back into its soluble form, or do the exact opposite?')],
              [q('Vải nhúng vào vại đó sẽ lên màu xanh ngay lập tức mà không cần để gió', 'Cloth dipped in that vat turns blue at once without needing any airing'),
                q('Hạt chàm đã hoá xanh sẵn trong nước không tan được thì có thấm vào kẽ sợi vải không?', 'Once indigo turns blue inside the vat, can those insoluble grains soak into fibre gaps?')],
              [q('Không có gì đổi vì chất vàng lục chỉ phản ứng khi bám trên sợi vải', 'Nothing changes since yellow-green indigo reacts only while on cloth'),
                q('Con nhìn lớp váng xanh trên mặt vại qua đêm: ở đó đâu có tấm vải nào mà mặt nước vẫn hoá xanh!', 'Look at the blue skin on top of the vat overnight: no cloth was there, yet the surface still turned blue!')]
            ],
            q('Lớp váng xanh trên mặt là do mặt thoáng chạm không khí. Nếu khuấy tung cho nhiều oxygen vào khắp vại, chất vàng lục chuyển thành chàm xanh không tan ngay trong bể và lắng xuống, không nhuộm được vải.',
              'The thin top skin forms where the surface meets air. Stirring lots of oxygen into the vat turns soluble dye into insoluble blue grains right inside the vat, so they sink and cannot dye cloth.'),
            { svg: figP3, alt: q('Bên trái là vại nước vàng lục có váng xanh mỏng trên mặt. Mũi tên đỏ cùng bọt khí chỉ sang khung dấu hỏi hỏi khi khuấy tung.', 'On the left a yellow-green vat with a thin blue skin on top. A red arrow with air bubbles points to a question mark box asking what stirring hard does.') }),
          {
            id: 'c8in-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử tấm vải nặng 600 g. Mỗi lượt nhuộm, cứ 100 g vải giữ 2 g chàm; giặt cuối trôi mất một phần tư. Để còn ít nhất 45 g chàm, cần ít nhất mấy lượt?',
              'Suppose a cloth weighs 600 g. Each dyeing turn adds 2 g of indigo per 100 g of cloth; final washing removes a quarter. How many turns at least leave 45 g of indigo?'),
            figure: { svg: figP4, alt: q('Tấm vải chàm bên trái; các ô bên phải ghi vải 600 g, 2 g trên 100 g vải, giặt mất một phần tư và câu hỏi còn 45 g cần mấy lượt.', 'Indigo cloth on the left; boxes showing 600 g cloth, 2 g per 100 g, wash loses 1/4, and asking how many turns leave 45 g.') },
            answer: 5, tolerance: 0, unit: q('lượt', 'turns'),
            commonErrors: [
              { value: 4, feedback: q('Với 4 lượt, cả tấm vải giữ 48 g trước khi giặt. Trừ một phần tư trôi mất khi giặt cuối thì còn đủ 45 g không?', 'With 4 turns, the cloth holds 48 g before washing. After losing a quarter in the final wash, is 45 g still left?') },
              { value: 30, feedback: q('2 g là phần chàm cho mỗi 100 g vải, còn tấm vải này nặng tới 600 g. Con đã nhân theo khối lượng cả tấm vải chưa?', '2 g is for each 100 g of cloth, while this cloth weighs 600 g. Did you scale up to the whole cloth?') },
              { value: 23, feedback: q('Con mới chia 45 cho 2 g mà chưa nhân theo 600 g vải và chưa trừ phần bị trôi ở lần giặt cuối.', 'You divided 45 by 2 g without scaling up to 600 g of cloth or subtracting the final wash loss.') }
            ],
            wrongFeedback: q('Con đã tính cho đủ cả 600 g vải và trừ phần bị trôi khi giặt lần cuối chưa?', 'Did you scale up to the full 600 g cloth and subtract the share washed away at the end?'),
            hint: q('Cả tấm vải 600 g giữ được bao nhiêu gam chàm mỗi lượt, và giặt cuối xong còn giữ lại mấy phần?', 'How many grams of indigo does the whole 600 g cloth hold per turn, and what share remains after washing?'),
            explain: q('Tấm vải 600 g gấp 6 lần 100 g, nên mỗi lượt giữ 6·2 = 12 g chàm. Giặt cuối mất một phần tư, còn 12 − 3 = 9 g mỗi lượt. Muốn còn ít nhất 45 g cần ít nhất 45 : 9 = 5 lượt.',
              'A 600 g cloth is 6 times 100 g, holding 6·2 = 12 g of indigo per turn. Losing a quarter in washing leaves 12 − 3 = 9 g per turn. To keep at least 45 g takes at least 45 / 9 = 5 turns.')
          },
          {
            id: 'c8in-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm bước làm vải chàm truyền thống sau đây theo đúng thứ tự từ lá tươi tới vải xanh.',
              'Put these five traditional indigo-dyeing steps in the right order, from fresh leaves to blue cloth.'),
            figure: { svg: figP5, alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối mũi tên, phía trên ô 1 là chiếc lá xanh và trên ô 5 là mảnh vải xanh chàm.', 'Five boxes numbered 1, 2, 3, 4, 5 linked by arrows, with a green leaf above box 1 and blue cloth above box 5.') },
            items: [
              { text: q('Ngâm lá chàm tươi trong nước nhiều ngày cho chất màu tiết ra', 'Soak fresh indigo leaves in water for several days to release dye') },
              { text: q('Vớt bỏ bã lá rồi đánh vôi để bột chàm lắng xuống đáy', 'Remove leaf pulp and stir in lime so indigo paste settles out') },
              { text: q('Ủ cao chàm với nước tro tính kiềm và rượu tạo nước vàng lục', 'Ferment indigo paste with alkaline ash water and alcohol into yellow-green liquid') },
              { text: q('Nhúng tấm vải sạch vào vại nước vàng lục cho thấm đều sợi', 'Dip clean cloth into the yellow-green vat so fibres soak evenly') },
              { text: q('Vớt tấm vải ra ngoài gió để sợi vải chuyển sang màu xanh', 'Lift the cloth out into the air so the fibres turn blue') }
            ],
            wrongFeedback: q('Con kiểm từng cặp bước xem việc trước đã tạo ra thứ mà việc sau cần dùng chưa?', 'Check each pair of steps: has the earlier step produced what the next step needs?'),
            hint: q('Muốn có bột chàm để ủ thành nước nhuộm thì trước đó cần lấy chất màu từ đâu ra?', 'Before fermenting indigo paste into a vat, where must the dye come from first?'),
            explain: q('Phải ngâm lá tươi rồi mới vớt bã, đánh vôi lấy cao chàm lắng đáy. Có cao chàm mới ủ với nước tro và rượu ra nước vàng lục, sau đó nhúng vải và vớt ra gió để vải hoá xanh.',
              'Fresh leaves are soaked before skimming pulp and stirring with lime to settle paste. The paste is fermented with ash water and alcohol into yellow-green liquid, then cloth is dipped and aired to turn blue.')
          },
          mc('c8in-p6', 'real-world',
            q('Bảng ghi kết quả thử bốn vại chàm giả sử: màu nước trong vại, dải vải thử sau khi để gió và khi giũ nước. Vại nào dùng nhuộm vải được ngay?',
              'The table shows test results for four made-up vats: vat liquid colour, test strip after airing, and after rinsing. Which vat is ready to dye cloth now?'),
            [
              [q('Vại 1 vì nước trong vại đã có sẵn màu xanh đậm rất rõ rồi', 'Vat 1 because the liquid inside already shows strong blue colour'),
                q('Nước đã xanh đục và dải thử giũ ra trôi hết nghĩa là chất chàm trong vại có tan được không?', 'Cloudy blue liquid that rinses off means the indigo in the vat is not dissolved—can it dye?')],
              [q('Vại 2 vì nước có màu vàng lục đúng như nước chàm đã chín', 'Vat 2 because the vat liquid already looks properly yellow-green'),
                q('Dải vải thử để ngoài gió vẫn giữ màu vàng và giũ là trôi. Vậy chất chàm có bám lại trên sợi không?', 'The test strip stayed yellow in air and rinsed right off. Did any indigo stay in the fibres?')],
              [q('Vại 3 vì nước vàng lục, dải thử hoá xanh, giũ bền màu', 'Vat 3 because liquid is yellow-green, strip turns blue, holds'),
                q('Nước vàng lục thấm vào sợi, ra gió hoá chàm xanh không tan nên giũ không trôi.', 'Yellow-green liquid soaks in, turns insoluble blue in air, and holds through rinsing.'), true],
              [q('Vại 4 vì nước vàng lục và dải thử đã hoá xanh', 'Vat 4 because liquid is yellow-green and strip turned blue'),
                q('Con nhìn tiếp cột giũ nước của vại 4 xem: màu xanh đó có bám bền hay bị trôi đi?', 'Check the rinse column for vat 4 too: does that blue stay put or wash away?')]
            ],
            q('Vại chàm chín có nước màu vàng lục chứa chất chàm dạng tan; dải vải thử để gió hoá xanh và giũ nước phải bền màu. Vại 4 có dải thử hoá xanh nhưng giũ vẫn trôi, chỉ vại 3 đạt đủ cả ba dấu hiệu.',
              'A ready indigo vat has yellow-green liquid whose test strip turns blue in air and stays blue when rinsed. Vat 4’s strip washes off on rinsing, so only vat 3 passes all three checks.'),
            { svg: figP6, alt: q('Bảng bốn vại: vại 1 nước xanh đục, dải thử xanh nhưng giũ trôi; vại 2 nước vàng lục, dải thử vẫn vàng và trôi; vại 3 nước vàng lục, dải thử hoá xanh và bền màu; vại 4 nước vàng lục, dải thử hoá xanh nhưng giũ trôi.', 'Table of four vats: vat 1 blue-grey liquid, strip blue but washes off; vat 2 yellow-green liquid, strip stays yellow and washes off; vat 3 yellow-green liquid, strip turns blue and stays; vat 4 yellow-green liquid, strip turns blue but washes off.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế quanh nghề nhuộm chàm. Các tình huống và tên người đều là giả sử.',
          'Three real-world situations around indigo dyeing. All scenarios and names are made up.'),
        questions: [
          mc('c8in-a1', 'explain',
            q('Người thợ nhuộm ở Sa Pa nhúng tay trần vào nước vại vàng lục; khi rút ra tay hoá xanh đậm, rửa nước lã mãi không sạch. Vì sao?',
              'A dyer in Sa Pa dips bare hands in yellow-green vat liquid; lifted into air, the skin turns deep blue and plain water cannot wash it off. Why?'),
            [
              [q('Vì nước vại màu vàng lục vốn đặc quánh như sơn dầu dính chặt vào da', 'Because yellow-green vat liquid is thick like oil paint on the skin'),
                q('Nước vại lỏng như nước thường; trước khi tay hoá xanh, nước vàng lục vẫn rửa trôi rất dễ.', 'Vat liquid flows like water; before turning blue, the yellow-green liquid rinses off easily.')],
              [q('Vì nước lã lạnh làm chất màu co lại và bám chặt trên da', 'Because cold plain water shrinks the dye tight onto the skin'),
                q('Rửa bằng nước ấm hơn thì màu xanh bám trên tay có tự tan hết ra như đường hay muối không?', 'Would rinsing with warm water make the blue colour dissolve away like sugar or salt?')],
              [q('Vì chất vàng lục gặp nước lã lúc rửa thì hoá xanh', 'Because yellow-green dye turns blue when plain water hits it'),
                q('Con đọc lại đề xem: tay người thợ xanh lên trước hay sau khi đem đi rửa nước lã?', 'Re-read the prompt: did the dyer’s hands turn blue before or after rinsing in plain water?')],
              [q('Vì trên da, dạng tan gặp oxygen biến thành chàm xanh không tan', 'Because air turns yellow-green dye into insoluble blue indigo'),
                q('Hạt chàm xanh mới sinh ra bám vào lớp da ngoài và không tan nên nước lã không rửa sạch được.', 'The newly formed blue indigo clings to outer skin and cannot dissolve in plain water.'), true]
            ],
            q('Giống như trên sợi vải, chất chàm dạng tan bám trên da gặp oxygen trong không khí liền biến thành chất chàm xanh không tan nên nước lã không rửa trôi được. Để tránh dính màu và tránh nước tro ăn da, người lớn cần đeo găng tay.',
              'Just as on cloth, soluble indigo on skin meets oxygen in air and becomes water-insoluble blue indigo, so plain water cannot wash it off. Adults should wear gloves to protect skin from dye and alkaline ash water.'),
            { svg: figA1, alt: q('Bàn tay nhúng vào vại nước vàng lục bên trái, chuyển sang bàn tay xanh đậm dưới giọt nước rửa bên giữa và dấu hỏi bên phải.', 'A hand dipping into a yellow-green vat on the left, turning into a deep blue hand under rinse drops in the middle, and a question mark on the right.') }),
          mc('c8in-a2', 'real-world',
            q('Một nhóm muốn kiểm chứng chính khí oxygen chứ không phải do vải khô đi làm vải nhuộm chàm hoá xanh. Cách thử nào công bằng nhất?',
              'A team wants to test that oxygen—not drying—turns indigo cloth blue. Which comparison below is the fairest test?'),
            [
              [q('Phơi khô một mảnh ngoài nắng, giữ mảnh kia còn ướt trong phòng có khí', 'Dry one piece in bright sun and keep a wet piece in a room with air'),
                q('Cả hai mảnh đều có không khí (chứa oxygen), lại khác nhau cả nắng lẫn độ ướt.', 'Both pieces still have oxygen in air, yet they differ in both sun and wetness.')],
              [q('Hai mảnh ướt như nhau, cùng nhiệt độ: một ở hộp nitrogen, một ở không khí', 'Two equally wet pieces, same temperature: one in nitrogen, one in air'),
                q('Giữ nguyên độ ướt, ánh sáng và nhiệt độ, chỉ đổi có hay không có oxygen để so công bằng.', 'Keeping wetness, light and temperature equal while changing only oxygen makes a fair test.'), true],
              [q('Hai mảnh đều ở ngoài không khí: một mảnh sấy khô nhanh, một mảnh giữ ướt', 'Keep both pieces in open air, blow-dry one fast and keep one wet'),
                q('Nếu cả hai đều đặt ngoài không khí thì mảnh nào cũng gặp oxygen. Con có tách riêng được oxygen không?', 'If both sit in open air, both meet oxygen. Can that isolate oxygen’s role?')],
              [q('Một mảnh nhúng nước chàm rồi sấy nóng, mảnh kia nhúng nước lã để ngoài gió', 'Dip one in vat liquid and heat-dry; dip one in plain water and air it'),
                q('Hai mảnh khác nhau cả dung dịch nhúng lẫn nhiệt độ. Phép thử công bằng chỉ nên đổi đúng một thứ.', 'The two pieces differ in both liquid and heat. A fair test should change only one factor.')]
            ],
            q('Phép thử công bằng chỉ thay đổi đúng yếu tố đang kiểm tra là khí oxygen. Đặt hai mảnh vải còn ướt như nhau ở cùng nhiệt độ và thời gian, một trong hộp khí nitrogen (không có oxygen) và một ngoài không khí, sẽ tách riêng được vai trò của oxygen.',
              'A fair test changes only the factor being checked: oxygen. Keeping two equally wet cloths at the same temperature and time—one in a nitrogen box without oxygen, one in open air—isolates oxygen’s role.'),
            { svg: figA2, alt: q('Hai mảnh vải vàng lục còn ướt nhỏ giọt đặt hai bên khung dấu hỏi hỏi cách thử oxygen cho công bằng.', 'Two dripping yellow-green wet cloths on either side of a question mark box asking how to test oxygen fairly.') }),
          {
            id: 'c8in-a3', type: 'open', kind: 'explain',
            prompt: q('Một cửa hàng treo biển: “Vải chàm thật không bao giờ ra màu, ra màu là hàng giả.” Theo con, vì sao tấm biển này nói quá sự thật?',
              'A shop puts up a sign: “Real indigo cloth never loses colour; if it fades, it is fake.” Why does this sign overstate the truth?'),
            figure: { svg: figA3, alt: q('Bên trái là tấm biển cửa hàng vẽ mảnh vải xanh kèm dấu gạch chéo. Bên phải là chậu nước giặt có mảnh vải chàm phai vài hạt màu xanh.', 'On the left a shop sign with blue cloth and a cross. On the right a wash tub with indigo cloth releasing a few blue dye dots.') },
            points: [
              q('Chàm thấm vào kẽ ở lớp ngoài của sợi, còn lõi sợi vẫn trắng.', 'Indigo enters gaps on the outer fibre layer, while the fibre core stays white.'),
              q('Mỗi lần giặt và cọ xát vẫn làm trôi một ít chàm nên màu phai dần.', 'Washing and rubbing lift away a little indigo each time, so colour fades.'),
              q('Vải chàm thật vẫn ra màu khi giặt, nên ra màu chưa thể bảo là hàng giả.', 'Real indigo still bleeds when washed, so losing dye does not prove it is fake.')
            ],
            model: q('Tấm biển nói quá rồi, vì chàm chỉ thấm vào kẽ ở lớp ngoài của sợi còn lõi sợi vẫn trắng. Mỗi lần giặt và cọ xát vẫn làm trôi bớt một ít chàm nên vải phai dần theo thời gian. Vải chàm thật vẫn ra màu khi giặt, không thể chỉ thấy ra màu mà bảo là hàng giả.',
              'That sign exaggerates, because indigo enters only the outer layer of fibres while the core stays white. Each wash and rub carries away a little dye so the cloth fades gradually. Real indigo cloth still loses colour in the wash, so bleeding does not prove it is fake.'),
            explain: q('Theo tài liệu hoá học, chàm bám ở lớp ngoài sợi bông trong khi lõi sợi vẫn trắng, nên mỗi lần giặt vẫn mất một ít và vải phai dần. Quần bò nhuộm chàm thật cũng bạc màu dần qua nhiều lần giặt.',
              'Chemistry sources note that indigo coats the outer layer of cotton fibres while the core stays white, so washing removes a little dye each time and fades the cloth gradually. Real indigo jeans fade the same way.')
          }
        ],
        mission: q('Ở nhà không dùng hoá chất: nhờ người lớn cắt đôi một quả táo. Bọc thật sát màng bọc thực phẩm quanh một nửa táo để chắn không khí, còn nửa kia để hở trên đĩa. Sau 30 phút, con so màu hai mặt cắt. Chất trong táo khác chất chàm, nhưng cũng cần oxygen trong không khí mới đổi màu.',
          'At home, with no chemicals: ask an adult to cut an apple in half. Wrap one half tightly in cling film to block air, and leave the other half open on a plate. After 30 minutes, compare the two cut faces. Apples contain a different substance from indigo, yet both need oxygen in air to change colour.')
      },
      review: {
        cards: [
          { id: 'c8in-r1', front: q('Vì sao không thể khuấy bột chàm xanh vào nước lã để nhuộm vải?', 'Why can you not dye cloth by stirring blue indigo powder into plain water?'),
            back: q('Chất chàm xanh không tan trong nước lã nên chỉ bám lỏng ngoài sợi, giũ là trôi. Phải đổi sang dạng tan màu vàng lục trong vại nước tro kiềm và men ủ thì màu mới thấm vào kẽ sợi.', 'Blue indigo does not dissolve in plain water, so it sits loosely outside fibres and rinses off. It must turn into soluble yellow-green indigo in an alkaline ash-water vat to enter fibre gaps.') },
          { id: 'c8in-r2', front: q('Điều gì làm tấm vải vàng lục vừa vớt khỏi vại chuyển sang màu xanh chàm?', 'What makes yellow-green cloth turn indigo blue after leaving the vat?'),
            back: q('Chất chàm dạng tan trên sợi vải phản ứng với oxygen trong không khí, tạo lại chất chàm xanh không tan và kẹt trong sợi. Quá trình này không cần nắng và xảy ra ngay khi vải còn ướt.', 'Soluble indigo on the fibres reacts with oxygen in air, turning back into insoluble blue indigo trapped in the fibres. This needs no sunlight and happens even while the cloth is wet.') },
          { id: 'c8in-r3', front: q('Muốn vải chàm đậm hơn thì nhuộm thế nào, và vì sao không ngâm một mạch quá lâu?', 'How do you dye cloth darker indigo, and why not soak it straight through for too long?'),
            back: q('Lặp lại nhiều lần nhúng nhanh rồi phơi thoáng cho từng lớp chàm xanh kịp hiện ra. Nếu ngâm một mạch quá lâu trong nước vại kiềm, lớp màu cũ còn bị hoà tan bớt.', 'Repeat brief dips with airing between them so each blue layer forms before the next. Leaving cloth in the alkaline vat too long dissolves part of earlier coats back out.') },
          { id: 'c8in-r4', front: q('Dấu hiệu nào cho thấy một vại chàm đã sẵn sàng nhuộm vải?', 'What signs show an indigo vat is ready to dye cloth?'),
            back: q('Nước trong vại có màu vàng lục, nhúng dải vải thử rồi để ngoài gió thì hoá xanh, và khi giũ nước màu xanh bám bền không trôi.', 'The vat liquid is yellow-green, a test strip turns blue in air, and the blue colour holds without washing off when rinsed.') },
          { id: 'c8in-r5', front: q('Cần nhớ nguyên tắc an toàn nào khi xem người lớn làm vại chàm?', 'What safety rule matters when watching adults prepare an indigo vat?'),
            back: q('Nước vôi và nước tro trong vại có tính kiềm ăn da, hại mắt. Không tự pha vại chàm; chỉ đứng xem người lớn làm và người lớn cần đeo găng tay bảo hộ.', 'Lime water and alkaline ash water in the vat can burn skin and harm eyes. Never mix a vat yourself; only watch adults wearing protective gloves.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
