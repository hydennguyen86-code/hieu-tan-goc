/* Lesson: c8-bordeaux-mix — Thuốc Boóc-đô: nước xanh trong pha với nước vôi, sao lại ra thứ xanh đục bám chặt vỏ cây? /
 * Bordeaux mixture: why do clear blue water and limewater make a cloudy blue coat that sticks to bark?:
 * Nhiều vườn cà phê, cam, bưởi, cao su quét lớp xanh da trời quanh gốc để ngăn nấm bệnh; tên lấy từ vùng
 * Bordeaux ở Pháp hơn 130 năm trước (người trồng nho quét lên hàng nho ven đường cho khỏi hái trộm, năm 1885
 * nhà khoa học Millardet thấy những cây ấy không bị nấm bệnh). Pha từ muối đồng sunfat CuSO₄ (tan, nước xanh
 * trong) và base vôi tôi Ca(OH)₂ (nước vôi trắng đục). Phương trình viết gọn: CuSO₄ + Ca(OH)₂ → Cu(OH)₂↓ + CaSO₄
 * (thành phần thật còn có muối đồng khác). Cu(OH)₂ là base không tan, màu xanh, tách ra thành hạt nhỏ lơ lửng
 * (chất kết tủa) nên bám lâu trên vỏ, nhả rất ít đồng một để chặn nấm mà ít hại cây; ngược lại quét thẳng CuSO₄
 * tan thì mưa rửa trôi ngay và đồng tan nhiều dễ cháy lá. Phải đủ vôi (thử giấy quỳ chuyển xanh, đinh sắt mài
 * sáng không phủ đỏ gạch do Fe + CuSO₄ → FeSO₄ + Cu); vôi phải mới (vôi để hở lâu gặp CO₂ hoá thành CaCO₃, mất
 * tính base); không pha trong thùng sắt, nhôm mà dùng thùng nhựa; đổ từ từ nước đồng sunfat loãng vào nước vôi
 * đặc, vừa đổ vừa khuấy, dùng trong ngày. Mặt trái: đồng không tự mất đi, tích ở khoảng 15 cm đất mặt hại giun
 * và vi sinh vật; rất độc với cá nên không rửa bình hay đổ thừa xuống ao, kênh. An toàn: thuốc trừ bệnh cây,
 * đồng sunfat và vôi hại mắt, da; chỉ người lớn có găng, kính, khẩu trang pha và quét; con không chạm gốc mới
 * quét (bài mở rộng của phần Muối và Base, KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Trung tâm Khuyến nông Quốc gia 2/6/2014,
 *   https://khuyennongvn.gov.vn/tu-van-hoi-dap/cach-pha-dung-dich-boocdo-va-thuoc-dac-tri-rep-tren-cay-ca-phe-9851.html [trích]:
 *   đổ từ từ đồng loãng vào vôi đặc, không đổ ngược; thử bằng đinh sắt sáng; còn chua thì hại cây, thêm nước vôi.
 * - Cẩm nang cây trồng, theo giáo trình của Bộ Nông nghiệp và PTNT,
 *   https://camnangcaytrong.com/huong-dan-pha-che-thuoc-boocdo-1-5-nd427.html [trích]:
 *   đồng sunfat và Ca(OH)₂; có tính kiềm; không dùng đồ sắt, nhôm; dùng trong ngày.
 * - Trung tâm Khuyến nông Quảng Trị, đăng lại 30/11/2018,
 *   https://www.anbio.vn/blogs/kien-thuc/su-dung-booc-do-trong-nong-nghiep [trích]:
 *   màu xanh da trời; rất độc với cá, không rửa bình hay đổ thừa xuống ao.
 * - Lamichhane và cộng sự 2018, https://doi.org/10.1007/s13593-018-0503-9 [trích]:
 *   câu chuyện vườn nho và Millardet năm 1885; tạo Cu(OH)₂ gần như không tan nên cây ít bị hại; đồng tích ở khoảng 15 cm đất mặt.
 * - Đại học California, UC IPM, https://ipm.ucanr.edu/PMG/PESTNOTES/pn7481.html [trích]:
 *   bám tốt khi trời mưa; vôi phải mới, không để lâu ngoài không khí; người pha cần đồ bảo hộ.
 * - Martin 1932, https://doi.org/10.1111/j.1744-7348.1932.tb04309.x [trích]:
 *   chất tạo ra lúc đầu là muối đồng khác, khi đủ vôi thì thành Cu(OH)₂.
 *
 * Lưu ý số liệu và phạm vi: đinh sắt phủ đồng, acid hoà tan Cu(OH)₂, vôi cũ sủi bọt với acid, giấy quỳ xanh
 * là kiến thức chung. Không dùng các thuật ngữ ngoài lớp 8. Không hướng dẫn tự pha ở nhà, không khuyên dùng
 * thuốc, không nói tới sức khoẻ hay ăn uống, không nêu liều theo cây. Mọi tình huống, bảng và số liệu trong
 * câu hỏi (hai cốc trong suốt, bác Ksor, bạn Linh, mẻ thiếu vôi gặp mưa, 32 g CuSO₄ với 20 g Ca(OH)₂, bảng
 * bốn mẻ 3 phút A/B/C/D, nửa xô cạnh ao, vườn lâu năm ít giun) cùng các ca trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-bordeaux-mix/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, ellipse = D.ellipse, poly = D.poly,
    checkMark = D.checkMark, crossMark = D.crossMark,
    beaker = D.beaker, treeTrunk = D.treeTrunk, ironNail = D.ironNail,
    litmusStrip = D.litmusStrip, bucket = D.bucket, limeBag = D.limeBag;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    LINE = '#334155', SURF = '#0284c7', MIST = '#e0f2fe', WATER = '#bae6fd',
    SLATE = '#64748b', AMBER = '#d97706', ORANGE = '#ea580c',
    CUSO4_CLEAR = '#38bdf8', LEAF_DARK = '#14532d';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|cm|phút|ngày|năm|câu|mol)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|cm|minutes?|min|days?|years?|yr|cases?|sentences?|mol)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: orchard trunk painted sky-blue -> ? (why painted first?) ---------- */
  var figHook = card(
    rect(18, 24, 158, 140, '#ffffff', SLATE, 2.2, 10) +
    treeTrunk(97, 150, 88, 100, { band: true }) +
    go(186, 94, 224, 94, AMBER, 5) +
    rect(236, 24, 146, 140, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(309, 108, '?', RED, 36) +
    lab(100, 198, 'gốc quét xanh', 'blue coat', BLUE) +
    lab(300, 198, 'dùng làm gì?', 'used for?', RED),
    240
  );

  /* ---------- learning chain 1 (BEFORE c1): orchard -> two ingredients -> reaction -> insoluble coat clings ---------- */
  var figOrchard = card(
    treeTrunk(100, 156, 100, 114, { band: true }) +
    path('M200,20 V166', '#cbd5e1', 2) +
    treeTrunk(300, 156, 100, 114, { band: true }) +
    lab(100, 198, 'vườn cà phê', 'coffee trees', GREEN) +
    lab(300, 198, 'đai xanh gốc', 'blue trunk', BLUE),
    240
  );

  var figTwoMix = card(
    beaker(100, 154, 84, 96, { liq: 'cuso4' }) +
    same(200, 110, '+', SLATE, 32) +
    beaker(300, 154, 84, 96, { liq: 'limeCloudy' }) +
    lab(100, 198, 'CuSO₄ xanh', 'clear CuSO₄', BLUE) +
    lab(300, 198, 'Ca(OH)₂ đục', 'limewater', SLATE),
    240
  );

  var figReaction = card(
    beaker(56, 134, 46, 56, { liq: 'cuso4' }) +
    same(98, 110, '+', SLATE, 24) +
    beaker(140, 134, 46, 56, { liq: 'limeCloudy' }) +
    go(176, 106, 224, 106, BLUE, 5) +
    beaker(298, 140, 88, 92, { liq: 'bordeaux' }) +
    same(200, 180, 'CuSO₄ + Ca(OH)₂ →', INK, 21) +
    same(200, 208, 'Cu(OH)₂↓ + CaSO₄', BLUE, 21),
    228
  );

  var figCoatStick = card(
    treeTrunk(100, 156, 92, 108, { band: 'faded', rain: true, burnt: true }) +
    path('M200,20 V166', '#cbd5e1', 2) +
    treeTrunk(300, 156, 92, 108, { band: true, rain: true }) +
    lab(100, 198, 'tan: dễ trôi', 'washes off', RED) +
    lab(300, 198, 'bám lâu hơn', 'clings long', GREEN),
    240
  );

  /* ---------- learning chain 2 (BEFORE c2): short lime -> litmus -> iron nail -> old lime ---------- */
  var figShortLime = card(
    beaker(100, 154, 82, 92, { liq: 'cuso4' }) +
    go(162, 108, 224, 108, RED, 5) +
    treeTrunk(300, 154, 92, 108, { band: 'faded', burnt: true }) +
    lab(100, 198, 'thiếu vôi', 'short lime', RED) +
    lab(300, 198, 'dễ cháy lá', 'burns leaves', RED),
    240
  );

  var figLitmusCheck = card(
    beaker(100, 156, 80, 76, { liq: 'bordeaux' }) +
    litmusStrip(100, 42, 16, 62, { blue: false }) +
    path('M200,20 V166', '#cbd5e1', 2) +
    beaker(300, 156, 80, 76, { liq: 'bordeaux' }) +
    litmusStrip(300, 42, 16, 62, { blue: true }) +
    lab(100, 198, 'chưa đủ vôi', 'needs lime', RED) +
    lab(300, 198, 'quỳ xanh: đạt', 'blue: ready', BLUE),
    240
  );

  var figNailCheck = card(
    beaker(100, 156, 74, 72, { liq: 'bordeaux' }) +
    ironNail(100, 40, 78, { copper: false }) +
    path('M200,20 V166', '#cbd5e1', 2) +
    beaker(300, 156, 74, 72, { liq: 'cuso4' }) +
    ironNail(300, 40, 78, { copper: true }) +
    lab(100, 198, 'vẫn sáng: đạt', 'shiny: ready', GREEN) +
    lab(300, 198, 'đỏ: còn CuSO₄', 'red: Cu left', RED),
    240
  );

  var figOldLime = card(
    limeBag(96, 154, 68, 92, { state: 'fresh' }) +
    same(200, 74, '+ CO₂', SLATE, 22) +
    go(156, 108, 240, 108, SLATE, 5) +
    limeBag(304, 154, 68, 92, { state: 'old' }) +
    lab(100, 198, 'vôi mới kín', 'sealed fresh', GREEN) +
    lab(300, 198, 'hoá CaCO₃ cũ', 'old CaCO₃', RED),
    240
  );

  /* ---------- learning chain 3 (AFTER c2): plastic bucket -> pour order -> topsoil buildup -> pond toxicity ---------- */
  var figBucket = card(
    bucket(100, 154, 84, 92, { material: 'iron', liq: 'cuso4', redSpots: true }) +
    crossMark(160, 48, 10) +
    path('M200,20 V166', '#cbd5e1', 2) +
    bucket(300, 154, 84, 92, { material: 'plasticBlue', liq: 'bordeaux' }) +
    checkMark(360, 48) +
    lab(100, 198, 'thùng sắt: hư', 'iron: reacts', RED) +
    lab(300, 198, 'thùng nhựa', 'plastic tub', GREEN),
    240
  );

  var figPourOrder = card(
    beaker(88, 86, 52, 54, { liq: 'cuso4' }) +
    path('M118,62 Q154,62 162,92', CUSO4_CLEAR, 4.5, ' stroke-linecap="round"') +
    bucket(168, 158, 76, 68, { material: 'plasticBlue', liq: 'lime' }) +
    go(222, 118, 264, 118, BLUE, 5) +
    beaker(322, 158, 74, 84, { liq: 'bordeaux', stir: true }) +
    lab(100, 198, 'đồng vào vôi', 'Cu into lime', BLUE) +
    lab(300, 198, 'hạt mịn, bền', 'fine grains', GREEN),
    240
  );

  var figEnvSoil = card(
    rect(30, 50, 340, 14, '#22c55e', LEAF_DARK, 1.8, 3) +
    rect(30, 64, 340, 54, '#a16207', LINE, 1.8, 0) +
    dot(64, 82, 4, CUSO4_CLEAR, BLUE) + dot(112, 96, 4.5, CUSO4_CLEAR, BLUE) +
    dot(158, 78, 3.8, CUSO4_CLEAR, BLUE) + dot(204, 98, 4.2, CUSO4_CLEAR, BLUE) +
    dot(252, 84, 4, CUSO4_CLEAR, BLUE) + dot(296, 94, 4.5, CUSO4_CLEAR, BLUE) +
    dot(336, 80, 3.8, CUSO4_CLEAR, BLUE) +
    rect(30, 118, 340, 44, '#78350f', LINE, 1.8, 0) +
    lab(100, 198, '15 cm đất mặt', '15 cm topsoil', AMBER) +
    lab(300, 198, 'đồng tích lại', 'copper builds', RED),
    240
  );

  var figEnvPond = card(
    bucket(82, 154, 68, 76, { material: 'plasticBlue', liq: 'bordeaux' }) +
    go(132, 116, 206, 116, '#94a3b8', 4) +
    crossMark(169, 116, 10) +
    ellipse(302, 124, 74, 38, WATER, SURF, 2.2) +
    ellipse(294, 124, 22, 11, '#f97316', LINE, 1.6) +
    poly('314,124 330,114 330,134', '#f97316', LINE, 1.6) +
    dot(282, 122, 2.2, INK) +
    lab(100, 198, 'không đổ ao', 'keep from pond', RED) +
    lab(300, 198, 'rất độc cá', 'toxic to fish', RED),
    240
  );

  /* ---------- summary diagram ---------- */
  var figSummary = card(
    beaker(56, 120, 46, 56, { liq: 'cuso4' }) +
    same(96, 98, '+', SLATE, 22) +
    beaker(136, 120, 46, 56, { liq: 'limeCloudy' }) +
    go(170, 92, 204, 92, BLUE, 5) +
    beaker(244, 120, 56, 66, { liq: 'bordeaux' }) +
    go(282, 92, 310, 92, GREEN, 5) +
    treeTrunk(352, 124, 64, 78, { band: true }) +
    path('M20,138 H380', '#cbd5e1', 2) +
    path('M200,146 V268', '#cbd5e1', 2) +
    lab(100, 176, 'Cu(OH)₂ xanh', 'blue Cu(OH)₂', BLUE) +
    lab(300, 176, 'bám bền, lâu', 'clings long', GREEN) +
    lab(100, 234, 'vôi mới, đủ', 'fresh & full', AMBER) +
    lab(300, 234, 'tránh ao cá', 'avoid ponds', RED),
    276
  );

  /* ---------- question figures (NO answers shown, neutral frames!) ---------- */
  var figC1 = card(
    rect(14, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    beaker(70, 144, 64, 78, { liq: 'cuso4' }) +
    rect(144, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    beaker(200, 144, 64, 78, { liq: 'limeClear' }) +
    rect(274, 24, 112, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 104, '?', RED, 36) +
    lab(200, 198, 'hai cốc trong: sao đục?', 'two clear: why cloudy?', BLUE),
    244
  );

  var figC2 = card(
    rect(22, 34, 156, 122, '#ffffff', SLATE, 2.2, 10) +
    limeBag(76, 144, 54, 74, { state: 'old' }) +
    litmusStrip(138, 72, 16, 66, { blue: false }) +
    go(190, 95, 234, 95, AMBER, 5) +
    rect(246, 34, 132, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(312, 108, '?', RED, 36) +
    lab(200, 198, 'bao vôi cũ: nên làm gì?', 'old lime bag: what now?', BLUE),
    244
  );

  var figP1 = card(
    rect(14, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    beaker(70, 144, 62, 74, { liq: 'limeClear' }) +
    rect(144, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    beaker(200, 144, 62, 74, { liq: 'naoh' }) +
    rect(274, 24, 112, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 104, '?', RED, 36) +
    lab(200, 198, 'cặp nào ra base không tan?', 'which gives insoluble?', BLUE),
    244
  );

  var figP2 = card(
    rect(14, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    beaker(70, 144, 62, 74, { liq: 'bordeaux' }) +
    rect(144, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    treeTrunk(200, 148, 72, 90, { band: true }) +
    rect(274, 24, 112, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 104, '?', RED, 36) +
    lab(200, 198, 'bạn Linh nhầm ở đâu?', 'where is Linh wrong?', RED),
    244
  );

  var figP3 = card(
    rect(22, 34, 156, 122, '#ffffff', SLATE, 2.2, 10) +
    treeTrunk(100, 148, 78, 92, { band: true, rain: true }) +
    go(190, 95, 234, 95, ORANGE, 5) +
    rect(246, 34, 132, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(312, 108, '?', RED, 36) +
    lab(200, 198, 'thiếu vôi gặp mưa?', 'short lime then rain?', ORANGE),
    244
  );

  var figP4 = card(
    rect(14, 24, 82, 118, '#f8fafc', SLATE, 2, 12) +
    beaker(55, 124, 54, 66, { liq: 'bordeaux' }) +
    rect(106, 18, 280, 56, MIST, SURF, 2, 10) +
    same(246, 54, '32 g CuSO₄ (160)', BLUE, 22) +
    rect(106, 86, 280, 56, '#f1f5f9', SLATE, 2, 10) +
    same(246, 122, '20 g Ca(OH)₂ (74)', INK, 22) +
    lab(200, 188, 'Còn dư ? g Ca(OH)₂', 'Leftover ? g Ca(OH)₂', RED),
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
    lab(200, 26, 'Bốn mẻ pha (3 phút)', 'Four batches (3 min)', BLUE) +

    rect(4, 62, 44, 54, MIST, SLATE, 2, 6) + lab(26, 85, 'Mẻ', 'ID', INK) +
    rect(52, 62, 124, 54, MIST, SLATE, 2, 6) + lab(114, 85, 'Vôi', 'Lime', INK) +
    rect(180, 62, 96, 54, MIST, SLATE, 2, 6) + lab(228, 85, 'Quỳ', 'Litmus', INK) +
    rect(280, 62, 116, 54, MIST, SLATE, 2, 6) + lab(338, 85, 'Đinh', 'Nail', INK) +

    rect(4, 122, 44, 56, '#ffffff', SLATE, 2, 6, ' class="batch-row"') + same(26, 158, 'A', INK, 22) +
    rect(52, 122, 124, 56, '#ffffff', SLATE, 2, 6) + lab(114, 145, 'mới, ít', 'new, low', INK) +
    rect(180, 122, 96, 56, '#ffffff', SLATE, 2, 6) + lab(228, 145, 'tím', 'purple', INK) +
    rect(280, 122, 116, 56, '#ffffff', SLATE, 2, 6) + lab(338, 145, 'đỏ gạch', 'brick red', INK) +

    rect(4, 182, 44, 56, '#ffffff', SLATE, 2, 6, ' class="batch-row"') + same(26, 218, 'B', INK, 22) +
    rect(52, 182, 124, 56, '#ffffff', SLATE, 2, 6) + lab(114, 205, 'hở 1 năm', 'open 1 yr', INK) +
    rect(180, 182, 96, 56, '#ffffff', SLATE, 2, 6) + lab(228, 205, 'tím', 'purple', INK) +
    rect(280, 182, 116, 56, '#ffffff', SLATE, 2, 6) + lab(338, 205, 'đỏ gạch', 'brick red', INK) +

    rect(4, 242, 44, 56, '#ffffff', SLATE, 2, 6, ' class="batch-row"') + same(26, 278, 'C', INK, 22) +
    rect(52, 242, 124, 56, '#ffffff', SLATE, 2, 6) + lab(114, 265, 'mới, đủ', 'new, full', INK) +
    rect(180, 242, 96, 56, '#ffffff', SLATE, 2, 6) + lab(228, 265, 'xanh', 'blue', INK) +
    rect(280, 242, 116, 56, '#ffffff', SLATE, 2, 6) + lab(338, 265, 'sáng', 'shiny', INK) +

    rect(4, 302, 44, 104, '#ffffff', SLATE, 2, 6, ' class="batch-row"') + same(26, 362, 'D', INK, 22) +
    rect(52, 302, 124, 104, '#ffffff', SLATE, 2, 6) + lab(114, 325, 'mới, đủ', 'new, full', INK) + lab(114, 374, 'xô sắt', 'iron tub', INK) +
    rect(180, 302, 96, 104, '#ffffff', SLATE, 2, 6) + lab(228, 349, 'xanh', 'blue', INK) +
    rect(280, 302, 116, 104, '#ffffff', SLATE, 2, 6) + lab(338, 325, 'sáng', 'shiny', INK) + lab(338, 374, 'vệt đỏ', 'red mark', INK) +

    lab(200, 434, 'Mẻ nào nên dùng?', 'Which batch to use?', RED),
    474
  );

  var figA1 = card(
    rect(22, 34, 156, 122, '#ffffff', SLATE, 2.2, 10) +
    bucket(66, 146, 56, 66, { material: 'plasticBlue', liq: 'bordeaux' }) +
    ellipse(134, 124, 34, 22, WATER, SURF, 2) +
    ellipse(130, 124, 12, 6, '#f97316', LINE, 1.4) +
    poly('141,124 150,118 150,130', '#f97316', LINE, 1.4) +
    go(190, 95, 234, 95, BLUE, 5) +
    rect(246, 34, 132, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(312, 108, '?', RED, 36) +
    lab(200, 198, 'thừa nửa xô cạnh ao?', 'leftover near pond?', BLUE),
    244
  );

  var figA2 = card(
    rect(22, 34, 156, 122, '#ffffff', SLATE, 2.2, 10) +
    treeTrunk(68, 146, 66, 86, { band: true }) +
    rect(108, 108, 56, 36, '#a16207', LINE, 1.8, 3) +
    dot(120, 122, 2.5, CUSO4_CLEAR) + dot(140, 118, 2.5, CUSO4_CLEAR) + dot(150, 132, 2.5, CUSO4_CLEAR) +
    go(190, 95, 234, 95, AMBER, 5) +
    rect(246, 34, 132, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(312, 108, '?', RED, 36) +
    lab(200, 198, 'đất ít giun: hướng nào?', 'few worms: next plan?', AMBER),
    244
  );

  /* Neutral figure for a3: clear CuSO4 beaker, cloudy Bordeaux beaker, and neutral ? (NO answer shown!) */
  var figA3 = card(
    rect(14, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    beaker(70, 144, 62, 74, { liq: 'cuso4' }) +
    rect(144, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    beaker(200, 144, 62, 74, { liq: 'bordeaux' }) +
    rect(274, 34, 112, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'sao pha vôi cho đục?', 'why add lime?', RED),
    244
  );

  var altReaction = q('Bên trái là cốc nước đồng sunfat xanh trong cộng cốc nước vôi trắng đục; qua mũi tên thành cốc xanh da trời đục có hạt nhỏ lơ lửng, kèm phương trình CuSO₄ + Ca(OH)₂ → Cu(OH)₂↓ + CaSO₄.',
    'On the left, clear blue copper sulfate beaker plus cloudy white limewater beaker; across an arrow, a cloudy sky-blue beaker with suspended specks and equation CuSO₄ + Ca(OH)₂ → Cu(OH)₂↓ + CaSO₄.');
  var altCoatStick = q('Bên trái là gốc cây quét chất tan bị mưa làm nhạt và lá ngả vàng nâu; bên phải là gốc cây có đai xanh bền vẫn rõ dưới mưa và tán lá xanh.',
    'On the left, a trunk with soluble wash fades in rain and leaves scorch brown; on the right, a trunk keeps its sky-blue coat in rain with green leaves.');
  var altLitmusCheck = q('Bên trái là cốc thuốc với mẩu giấy quỳ vẫn tím vì chưa đủ vôi; bên phải là cốc thuốc làm mẩu giấy quỳ chuyển sang màu xanh khi đủ vôi.',
    'On the left, a beaker where litmus paper stays purple because lime is short; on the right, a beaker turning litmus blue when enough lime is present.');
  var altPourOrder = q('Cốc nước đồng sunfat xanh trong đổ từ từ vào thùng nhựa đựng nước vôi; qua mũi tên ra cốc thuốc xanh đục có que khuấy với hạt nhỏ mịn.',
    'Clear blue copper sulfate pours slowly into a plastic bucket of limewater; across an arrow, a stirred beaker holds fine sky-blue precipitate grains.');
  var altEnvPond = q('Thùng nhựa chứa thuốc xanh có mũi tên bị gạch chéo đỏ không cho đổ sang chiếc ao có con cá đang bơi.',
    'A plastic bucket of blue mixture has a crossed-out arrow keeping it away from a pond with a swimming fish.');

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
    id: 'c8-bordeaux-mix',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng hoá học lớp 8. Lớp màu xanh da trời trên gốc cây vườn sinh ra từ đâu?',
      'Grade 8 chemistry extension. Where does the sky-blue coat on orchard tree trunks come from?'),
    terms: [
      q('muối', 'salt'),
      q('base không tan', 'insoluble base'),
      q('chất kết tủa', 'precipitate'),
      q('chất còn dư', 'excess substance'),
      q('giấy quỳ', 'litmus paper')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'KÊNH VTC16', verified: '2026-12-31', title: q('Chuyên gia hướng dẫn pha thuốc Bordeaux cho cây keo', 'An expert explains how Bordeaux mixture is made (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=mm_rHUQuH2w' },
      { kind: 'video', lang: 'en', source: 'The Catalyst', verified: '2026-12-30', title: q('Đồng sunfat gặp natri hiđroxit: kết tủa xanh (tiếng Anh)', 'Copper Sulfate Reaction with Sodium Hydroxide'), url: 'https://www.youtube.com/watch?v=4Dn5Q9NaNu4' }
    ],
    steps: {
      hook: {
        scenario: q('Ở nhiều vườn cà phê, cam, bưởi, cao su, thân gốc cây thường được quét một lớp màu xanh da trời. Hơn 130 năm trước tại vùng Bordeaux (Pháp), người trồng nho đã quét thứ nước xanh tương tự lên những hàng nho ven đường.',
          'In many coffee, orange, pomelo and rubber orchards, tree trunks are brushed with a sky-blue coat. Over 130 years ago in Bordeaux, France, grape growers painted a similar blue mixture onto roadside vines.'),
        prompt: q('Con đoán ban đầu những người trồng nho ở Pháp quét thứ nước xanh đó lên hàng nho ven đường để làm gì?',
          'What do you guess those French grape growers first painted that blue mixture onto roadside vines to do?'),
        figure: { svg: figHook, alt: q('Khung trái vẽ gốc cây quét đai màu xanh da trời, chỉ mũi tên sang ô dấu hỏi xem ban đầu quét để làm gì.',
          'The left frame shows a tree trunk with a sky-blue coat pointing to a question mark box asking why it was first painted.') },
        options: [
          { text: q('Đánh dấu ranh giới để dễ phân biệt từng hàng cây trong vườn', 'Mark borders so every row in the vineyard looks distinct') },
          { text: q('Ngăn người đi đường hái trộm những chùm nho ven lối', 'Keep passers-by from picking the roadside grapes') },
          { text: q('Che nắng cho thân cây đỡ khô nứt vào những ngày nóng', 'Shade the vine stems from hot sun on summer days') }
        ],
        answer: 1,
        reveal: q('Họ quét để nho trông bẩn, **người qua đường khỏi hái trộm**. Năm 1885, nhà khoa học Millardet thấy chính những hàng nho ấy không bị nấm bệnh. Từ đó có thuốc Boóc-đô, pha từ nước đồng sunfat và nước vôi. Vì sao hai thứ ấy lại tạo ra lớp xanh đục bám bền trên vỏ cây?',
          'They coated the vines to look messy so **passers-by would not steal the grapes**. In 1885, scientist Millardet noticed those roadside vines escaped fungal disease. That led to Bordeaux mixture, made from copper sulfate water and limewater. Why do those two liquids form a cloudy blue coat that stays on tree bark?')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều là mô hình giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cases in Game 1 are made-up models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'c8-bordeaux-mix/lab',
        tasks: [
          { id: 'c8bd-t1', auto: true, text: q('Mở Còn đồng tan nhiều hay ít hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More or less dissolved copper left? Get 4 cases right on the first guess.') },
          { id: 'c8bd-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell you? Get 4 cases right on the first guess.') },
          { id: 'c8bd-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những thay đổi nào làm đồng còn tan ít đi, nhiều thêm, hay gần như không đổi?', 'Answer for yourself, then tick: in Game 1, which changes left less dissolved copper, more, or nearly the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ hai thứ quen thuộc tới lớp xanh đục bám vỏ cây', 'From two familiar ingredients to a cloudy blue coat'),
            items: [
              { svg: figOrchard, alt: q('Hai cây vườn có thân nâu được quét một đai màu xanh da trời quanh gốc để ngăn nấm bệnh.', 'Two orchard trees with brown trunks brushed with a sky-blue band around the lower trunk to deter fungi.'),
                text: q('Nhiều vườn cà phê, cam, bưởi, cao su quét lớp xanh da trời quanh gốc cây để ngăn nấm bệnh.', 'Many coffee, orange, pomelo and rubber orchards brush a sky-blue coat onto tree trunks to keep fungi away.') },
              { svg: figTwoMix, alt: q('Bên trái là cốc nước đồng sunfat CuSO₄ xanh trong; bên phải là cốc nước vôi Ca(OH)₂ trắng đục nối bằng dấu cộng.', 'On the left, a beaker of clear blue CuSO₄ water; on the right, cloudy white Ca(OH)₂ limewater joined by a plus sign.'),
                text: q('Thuốc pha từ muối đồng sunfat CuSO₄ (nước xanh trong) và base vôi tôi Ca(OH)₂ (nước vôi trắng đục).', 'It mixes copper sulfate salt CuSO₄ (clear blue water) with slaked lime base Ca(OH)₂ (cloudy white limewater).') },
              { svg: figReaction, alt: altReaction,
                text: q('CuSO₄ + Ca(OH)₂ → Cu(OH)₂↓ + CaSO₄: đổi phần tạo base xanh Cu(OH)₂ không tan (kết tủa) và CaSO₄.', 'CuSO₄ + Ca(OH)₂ → Cu(OH)₂↓ + CaSO₄: parts swap to form blue insoluble base Cu(OH)₂ (precipitate) and CaSO₄.') },
              { svg: figCoatStick, alt: altCoatStick,
                text: q('CuSO₄ tan dễ trôi khi mưa, cháy lá; Cu(OH)₂ không tan bám lâu, nhả rất ít đồng ngăn nấm.', 'Soluble CuSO₄ gets rinsed away by rain and scorches leaves; insoluble Cu(OH)₂ clings long, releasing tiny copper bits.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8bd-c1', 'explain',
              q('Giả sử thầy có hai cốc: nước đồng sunfat xanh trong và nước vôi đã lọc trong veo. Đổ vào nhau thì nước đục xanh ngay. Vì sao?',
                'Suppose a teacher has two beakers: clear blue copper sulfate water and clear filtered limewater. Poured together, they turn cloudy blue at once. Why?'),
              [
                [q('Vôi bột chưa tan hết từ cốc nước vôi làm đục hỗn hợp', 'Undissolved lime powder from the limewater clouds the mix'),
                  q('Đề bài nói cốc nước vôi đã lọc trong veo. Vậy trong đó có còn bột vôi chưa tan không?', 'The prompt says the limewater was filtered clear. Could undissolved lime powder still be inside?')],
                [q('Khuấy mạnh quá nên bọt khí làm nước trông như bị đục', 'Fast stirring traps air bubbles so the liquid looks cloudy'),
                  q('Bọt khí thường nổi lên rồi tan mất sau vài giây. Còn hỗn hợp này giữ màu xanh đục lâu hay hết ngay?', 'Air bubbles rise and pop within seconds. Does this mixture stay cloudy blue or clear right away?')],
                [q('Hai chất đổi phần, sinh base xanh mới không tan trong nước', 'Both react to form a new insoluble blue base in the water'),
                  q('CuSO₄ gặp Ca(OH)₂ tạo các hạt nhỏ Cu(OH)₂ không tan lơ lửng nên nước hoá đục xanh.', 'CuSO₄ and Ca(OH)₂ form tiny insoluble Cu(OH)₂ grains floating in the water, turning it cloudy blue.'), true],
                [q('Nước vôi làm lạnh khiến đồng sunfat đang tan kết lại thành hạt', 'Limewater cools the mix so the same copper sulfate turns solid'),
                  q('Nước đồng sunfat đang tan đều trong nước. Đổ thêm nước vôi có biến nó thành chất mới hay vẫn giữ nguyên chất cũ?', 'Copper sulfate was already dissolved in water. Does adding limewater keep the old substance or make a new one?')]
              ],
              q('Cả hai cốc đều trong suốt nên không có bột vôi lơ lửng từ trước. Khi trộn, CuSO₄ phản ứng với Ca(OH)₂ sinh các hạt Cu(OH)₂ không tan màu xanh, làm cả cốc đục ngay.',
                'Both beakers were clear, so no lime powder floated beforehand. Mixing them lets CuSO₄ react with Ca(OH)₂ into tiny insoluble blue Cu(OH)₂ grains, turning the liquid cloudy at once.'),
              { svg: figC1, alt: q('Ba khung trung tính: cốc nước đồng sunfat xanh trong, cốc nước vôi lọc trong veo và ô dấu hỏi về lí do nước đục xanh.', 'Three neutral frames: clear blue copper sulfate beaker, clear filtered limewater beaker, and a question mark box asking why it turns cloudy blue.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Nước thuốc đục là do vôi bột chưa tan?” Không hẳn. Dù nước vôi đã lọc trong, gặp đồng sunfat vẫn đục vì sinh kết tủa Cu(OH)₂.', '“Is the mixture cloudy just from undissolved lime?” Not so. Even clear filtered limewater turns cloudy with copper sulfate as Cu(OH)₂ forms.') },
          {
            type: 'chain',
            title: q('Vì sao vôi phải đủ và phải là vôi mới?', 'Why must lime be enough and fresh?'),
            items: [
              { svg: figShortLime, alt: q('Cốc chứa đồng sunfat dư chỉ mũi tên đỏ sang cây có tán lá vàng nâu do bị cháy lá.', 'A beaker of leftover copper sulfate points with a red arrow to a tree with brown scorched foliage.'),
                text: q('Thiếu vôi thì còn đồng sunfat tan, thuốc còn chua và dễ làm hại lá cây.', 'Too little lime leaves dissolved copper sulfate; the acidic mixture can easily damage plant leaves.') },
              { svg: figLitmusCheck, alt: altLitmusCheck,
                text: q('Thử bằng giấy quỳ: thuốc đạt làm quỳ chuyển xanh vì còn dư vôi, có tính base.', 'Litmus test: a ready batch turns purple litmus blue because leftover lime makes it basic.') },
              { svg: figNailCheck, alt: q('Bên trái là đinh sắt vẫn sáng xám trong cốc đạt; bên phải là đinh bị phủ lớp đỏ gạch khi còn đồng sunfat tan.', 'On the left, an iron nail stays bright grey in a good batch; on the right, it turns brick-red when copper sulfate remains.'),
                text: q('Nhúng đinh sắt sáng: còn CuSO₄ thì đinh phủ lớp đỏ gạch do Fe + CuSO₄ → FeSO₄ + Cu.', 'Shiny iron nail test: leftover CuSO₄ coats the nail brick-red via Fe + CuSO₄ → FeSO₄ + Cu.') },
              { svg: figOldLime, alt: q('Bao vôi mới buộc kín bên trái qua mũi tên gặp CO₂ thành bao vôi cũ mở miệng vón cục CaCO₃ bên phải.', 'A sealed fresh lime bag on the left passes a CO₂ arrow to become an open clumped CaCO₃ bag on the right.'),
                text: q('Vôi tôi để hở lâu gặp khí carbon dioxide hoá CaCO₃, mất tính base nên không đổi hết đồng.', 'Slaked lime left open meets carbon dioxide and turns into CaCO₃, losing its basic power to react with copper.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8bd-c2', 'real-world',
              q('Giả sử bác Ksor có bao vôi tôi để hở miệng từ năm ngoái, đã vón, khuấy nước không làm quỳ đổi màu. Bác định pha thuốc, nên làm cách nào?',
                'Suppose Uncle Ksor has a bag of slaked lime left open since last year, clumped, and its water leaves litmus unchanged. What should he do to mix Bordeaux?'),
              [
                [q('Bỏ bao vôi cũ đó, dùng bao vôi mới còn đóng kín', 'Discard that old bag and use a sealed fresh bag'),
                  q('Vôi cũ đã hoá thành CaCO₃, mất tính base nên phải thay bằng vôi mới còn kín.', 'The old lime turned into CaCO₃ and lost its basic property, so sealed fresh lime is needed.'), true],
                [q('Lấy gấp đôi lượng vôi trong bao cũ để bù lại phần hỏng', 'Use twice as much lime from the old bag to make up'),
                  q('Nếu bột trong bao không còn làm quỳ đổi màu, lấy thêm gấp đôi thì nó có biến lại thành base không?', 'If that powder no longer changes litmus, does taking twice as much turn it back into a base?')],
                [q('Thêm đồng sunfat vào mẻ pha để bù chỗ vôi cũ', 'Add more copper sulfate to balance old lime'),
                  q('Khi vôi đã hỏng mà lại thêm đồng sunfat, lượng đồng tan chưa phản ứng sẽ giảm đi hay tăng lên?', 'When lime has spoiled and you add more copper sulfate, does leftover dissolved copper shrink or grow?')],
                [q('Đem bao vôi cũ ra phơi nắng cho thật khô rồi mới pha', 'Spread the old lime in strong sun to dry, then mix'),
                  q('Vôi cũ đã biến đổi thành CaCO₃ trong không khí. Phơi nắng ngoài sân có biến đá vôi thành vôi tôi không?', 'The old lime already changed into CaCO₃ in air. Does sun-drying turn limestone back into slaked lime?')]
              ],
              q('Bao vôi để hở lâu đã gặp khí carbon dioxide và chuyển thành CaCO₃ nên không còn làm quỳ xanh. Vì vậy nên thay bằng vôi mới còn đóng kín, không dùng vôi đã hỏng.',
                'Lime left open reacts with carbon dioxide into CaCO₃ and no longer turns litmus blue. The only sound step is to replace it with sealed fresh lime rather than using the spoiled bag.'),
              { svg: figC2, alt: q('Bao vôi mở miệng bị vón đặt cạnh mẩu giấy quỳ vẫn tím, chỉ mũi tên sang ô dấu hỏi xem bác Ksor nên làm gì.', 'An open clumped lime bag beside unchanged purple litmus points to a question mark box asking what Uncle Ksor should do.') })
          },
          {
            type: 'chain',
            title: q('Chọn thùng pha, thứ tự đổ và mặt trái với môi trường', 'Choosing buckets, pouring order, and environmental downside'),
            items: [
              { svg: figBucket, alt: q('Bên trái là thùng sắt có vệt đỏ gạch bị gạch chéo; bên phải là thùng nhựa xanh có dấu tích đạt.', 'On the left, an iron bucket with brick-red marks crossed out; on the right, a plastic bucket marked with a tick.'),
                text: q('Thùng sắt, nhôm phản ứng với CuSO₄ nên bị ăn mòn và làm mất đồng; người pha dùng thùng nhựa.', 'Iron or aluminium buckets react with CuSO₄, corroding the bucket and losing copper; mixers use plastic buckets.') },
              { svg: figPourOrder, alt: altPourOrder,
                text: q('Đổ chậm CuSO₄ loãng vào vôi đặc, khuấy đều để hạt mịn, lâu lắng, bám tốt; pha xong dùng trong ngày.', 'Pour dilute CuSO₄ slowly into thick limewater while stirring for fine grains that stay suspended; use the same day.') },
              { svg: figEnvSoil, alt: q('Mặt cắt lớp đất có cỏ phía trên, lớp 15 cm đất mặt nâu sáng tích nhiều hạt đồng xanh và lớp đất sâu bên dưới.', 'A soil cross-section with grass on top, a 15 cm topsoil layer holding scattered blue copper specks, and deeper subsoil below.'),
                text: q('Đồng không tự mất đi; dùng nhiều năm sẽ tích ở khoảng 15 cm đất mặt, hại giun và vi sinh vật.', 'Copper never vanishes; years of use build it up in roughly 15 cm of topsoil, harming earthworms and soil microbes.') },
              { svg: figEnvPond, alt: altEnvPond,
                text: q('Đồng rất độc với cá và sinh vật nước, nên không rửa bình hay đổ thuốc thừa xuống ao, kênh.', 'Copper is very toxic to fish and aquatic life, so never wash sprayers or dump leftovers into ponds or canals.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Tài liệu ghi người trồng nho Bordeaux dùng từ thế kỉ 19; đồng phun lâu năm tích chủ yếu trong khoảng 15 cm đất mặt.', 'Sources trace Bordeaux mixture to 19th-century vineyards; over years, sprayed copper builds up mainly in about 15 cm of topsoil.') },
          { type: 'callout', kind: 'myth', text: q('“Càng nhiều đồng càng tốt, còn vôi làm thuốc lành?” Sai. Dư đồng gây hại lá, tích trong đất và đồng vẫn rất độc với cá.', '“Is more copper better, and does lime make it harmless?” No. Extra copper harms leaves, builds in soil and stays toxic to fish.') },
          { type: 'callout', kind: 'model', text: q('Thuốc thật còn có muối đồng khác, phương trình trên là cách viết gọn. Mọi mẻ pha, số liệu ở câu hỏi và trò 1 đều là giả sử.', 'Real mixture holds other copper salts too; the equation above is shorthand. All exercise batches, numbers and Game 1 cases are made up.') },
          { type: 'callout', kind: 'warning', text: q('Thuốc trừ bệnh cây; đồng sunfat, vôi hại mắt, da. Chỉ người lớn đeo găng, kính, khẩu trang pha quét; con không chạm gốc cây mới quét.', 'Crop fungicide: copper sulfate and lime harm eyes and skin. Only adults with gloves, goggles and masks mix or brush it; never touch freshly painted bark.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: đồng sunfat cộng nước vôi tạo thuốc xanh đục quét gốc cây; bốn ý gồm Cu(OH)₂ xanh, bám bền lâu, vôi mới đủ và tránh ao cá.', 'Summary diagram: copper sulfate plus limewater makes cloudy blue mixture brushed on a trunk; four points cover blue Cu(OH)₂, long clinging, fresh enough lime and avoiding ponds.') },
        keyPoints: [
          { svg: figReaction, alt: altReaction, text: q('CuSO₄ gặp Ca(OH)₂ tạo kết tủa Cu(OH)₂ xanh không tan.', 'CuSO₄ and Ca(OH)₂ form insoluble blue Cu(OH)₂ precipitate.') },
          { svg: figCoatStick, alt: altCoatStick, text: q('Cu(OH)₂ không tan bám lâu, nhả ít đồng ngăn nấm.', 'Insoluble Cu(OH)₂ clings long, releasing tiny bits of copper.') },
          { svg: figLitmusCheck, alt: altLitmusCheck, text: q('Vôi phải mới và đủ: quỳ xanh, đinh sắt vẫn sáng.', 'Lime must be fresh and enough: blue litmus, bright nail.') },
          { svg: figPourOrder, alt: altPourOrder, text: q('Pha thùng nhựa, đổ đồng loãng vào vôi đặc, dùng trong ngày.', 'Use plastic buckets, pour dilute copper into thick lime, same day.') },
          { svg: figEnvPond, alt: altEnvPond, text: q('Đồng tích trong đất, rất độc với cá; không đổ ao kênh.', 'Copper builds in soil, harms fish; keep out of ponds.') }
        ],
        links: [
          { lesson: 'c8-salts', note: q('Bài Muối giúp nhận ra CuSO₄ là muối tan, còn phản ứng với base tạo base không tan và sắt đẩy đồng khỏi muối.', 'Salts shows CuSO₄ as a soluble salt that reacts with a base to form an insoluble base and lets iron displace copper.') },
          { lesson: 'c8-solutions', note: q('Bài Dung dịch giúp phân biệt dung dịch xanh trong với hỗn hợp đục có các hạt kết tủa không tan lơ lửng.', 'Solutions contrasts a clear blue solution with a cloudy mixture holding suspended insoluble precipitate grains.') }
        ]
      },
      practice: {
        questions: [
          mc('c8bd-p1', 'connect',
            q('Nối với bài Muối. Trong bốn cặp dung dịch dưới đây, cặp nào cũng tạo ra một base không tan theo đúng kiểu phản ứng của thuốc Boóc-đô?',
              'Link to Salts. Among these four pairs of solutions, which pair also forms an insoluble base in the same reaction type as Bordeaux mixture?'),
            [
              [q('Dung dịch NaCl và dung dịch KOH', 'NaCl solution and KOH solution'),
                q('Đổi phần cho nhau được NaOH và KCl. Trong hai chất này có chất nào không tan không?', 'Swapping parts gives NaOH and KCl. Is either of those two substances insoluble?')],
              [q('Dung dịch FeCl₃ và dung dịch NaOH', 'FeCl₃ solution and NaOH solution'),
                q('FeCl₃ đổi phần với NaOH tạo ra base Fe(OH)₃ không tan (kết tủa nâu đỏ) và muối NaCl.', 'FeCl₃ swaps parts with NaOH to give insoluble base Fe(OH)₃ (red-brown precipitate) and NaCl.'), true],
              [q('Dung dịch KNO₃ và dung dịch Ca(OH)₂', 'KNO₃ solution and Ca(OH)₂ solution'),
                q('Nếu đổi phần sẽ được KOH và Ca(NO₃)₂. Các muối của K và gốc nitrate đều tan hay không tan?', 'Swapping parts would give KOH and Ca(NO₃)₂. Are potassium and nitrate salts soluble or insoluble?')],
              [q('Dung dịch Na₂SO₄ và dung dịch NaOH', 'Na₂SO₄ solution and NaOH solution'),
                q('Hai dung dịch này có cùng kim loại Na; khi trộn vào có sinh ra chất mới không tan nào không?', 'Both solutions share the metal Na; can mixing them produce any new insoluble substance?')]
            ],
            q('FeCl₃ + 3NaOH → Fe(OH)₃↓ + 3NaCl. Đây cũng là muối của kim loại có base không tan gặp base tan, tạo kết tủa Fe(OH)₃. Ba cặp còn lại không tạo chất không tan nào.',
              'FeCl₃ + 3NaOH → Fe(OH)₃↓ + 3NaCl. Like Bordeaux mixture, a salt whose metal forms an insoluble base meets a soluble base to precipitate Fe(OH)₃. The other three pairs form no insoluble solid.'),
            { svg: figP1, alt: q('Ba khung trung tính: hai cốc dung dịch trong suốt đặt cạnh nhau và ô dấu hỏi xem cặp nào tạo base không tan.', 'Three neutral frames: two clear solution beakers side by side and a question mark box asking which pair gives an insoluble base.') }),
          mc('c8bd-p2', 'find-error',
            q('Bạn Linh nói: “Thuốc Boóc-đô bám trên vỏ cây là nhờ vôi dính như keo, còn đồng sunfat chỉ để nhuộm màu xanh.” Bạn Linh nhầm ở chỗ nào?',
              'Linh says: “Bordeaux mixture sticks to bark because lime acts like glue, while copper sulfate only adds blue colour.” Where is Linh wrong?'),
            [
              [q('Vôi mới là chất tạo màu xanh da trời, còn đồng sunfat làm thuốc dính chặt', 'Lime creates the sky-blue colour, while copper sulfate makes it sticky'),
                q('Nước vôi trắng đục còn nước đồng sunfat xanh trong. Vậy nguyên tố nào mang lại màu xanh cho thuốc?', 'Limewater is cloudy white while copper sulfate water is clear blue. Which one brings the blue colour?')],
              [q('Đồng sunfat không tham gia phản ứng mà chỉ nằm lẫn bên cạnh hạt vôi', 'Copper sulfate stays unreacted and only sits beside the lime grains'),
                q('Nếu đồng sunfat còn nguyên dạng tan thì gặp một trận mưa nó sẽ bám lại hay bị rửa trôi?', 'If copper sulfate stayed dissolved as before, would rain leave it on bark or wash it off?')],
              [q('Cả hai chất đều là phẩm màu trang trí gốc cây chứ không giúp ngăn nấm', 'Both substances are just paint for tree trunks rather than stopping fungi'),
                q('Vì sao nông dân quét thuốc Boóc-đô lên vườn cà phê, cam, bưởi sau phát hiện của Millardet?', 'Why do farmers coat coffee, orange and pomelo trunks with Bordeaux mixture after Millardet’s finding?')],
              [q('Hai chất phản ứng tạo Cu(OH)₂ không tan, bám lâu và nhả ít đồng chặn nấm', 'Both react into insoluble Cu(OH)₂ that clings well and releases copper'),
                q('Đồng sunfat và vôi đổi phần thành Cu(OH)₂ không tan; chính chất này bám bền và nhả dần lượng nhỏ đồng ngăn nấm.', 'Copper sulfate and lime swap parts into insoluble Cu(OH)₂, which clings well and slowly releases tiny amounts of copper against fungi.'), true]
            ],
            q('Thuốc bám bền không phải nhờ vôi dính như keo, và đồng sunfat không phải phẩm màu. Hai chất phản ứng tạo Cu(OH)₂ không tan, bám lâu trên vỏ và nhả rất ít đồng để ngăn nấm.',
              'The coat does not cling because lime acts like glue, nor is copper sulfate a dye. Both react to form insoluble Cu(OH)₂, which stays on bark and slowly releases tiny bits of copper to stop fungi.'),
            { svg: figP2, alt: q('Ba khung trung tính: cốc thuốc xanh đục, gốc cây quét đai xanh và ô dấu hỏi về chỗ nhầm của bạn Linh.', 'Three neutral frames: cloudy blue mixture beaker, painted tree trunk, and a question mark box asking where Linh is wrong.') }),
          mc('c8bd-p3', 'what-if',
            q('Giả sử một mẻ thuốc pha thiếu vôi hẳn rồi đem quét lên cây, sau đó gặp mưa. Chuyện gì dễ xảy ra nhất?',
              'Suppose a batch is mixed far short of lime, brushed onto trees, and then rain falls. What is most likely to happen?'),
            [
              [q('Phần đồng sunfat còn dư dễ làm cháy lá và mau bị mưa rửa trôi', 'Leftover copper sulfate easily burns leaves and washes off in rain'),
                q('Thiếu vôi nên nhiều đồng sunfat vẫn ở dạng tan: vừa gây cháy lá vừa dễ trôi mất theo nước mưa.', 'Short on lime, much copper sulfate stays dissolved, so it can burn leaves and wash away quickly in rain.'), true],
              [q('Lớp thuốc càng xanh đậm, bám càng chặt và bảo vệ cây càng lâu hơn', 'The coat turns deeper blue, clings tighter, and protects trees longer'),
                q('Đồng sunfat chưa kịp chuyển thành chất không tan thì khi gặp nước mưa nó bám chắc hay tan trôi đi?', 'When copper sulfate has not turned into an insoluble solid, does rain make it cling tighter or wash off?')],
              [q('Nước mưa tự biến phần đồng sunfat dư thành vôi nên thuốc đạt chuẩn lại', 'Rainwater turns leftover copper sulfate into lime so the batch recovers'),
                q('Nước mưa có chứa vôi tôi Ca(OH)₂ để đổi đồng sunfat thành base không tan không?', 'Does rainwater contain slaked lime Ca(OH)₂ to turn copper sulfate into an insoluble base?')],
              [q('Lớp thuốc hoá trắng ngay vì đồng sunfat tự bay hơi hết', 'The coat turns white at once as copper sulfate evaporates'),
                q('Muối đồng sunfat ở nhiệt độ ngoài trời có tự bay hơi vào không khí như nước không?', 'Does solid or dissolved copper sulfate evaporate into the air at outdoor temperatures like water?')]
            ],
            q('Pha thiếu vôi khiến nhiều CuSO₄ còn dư ở dạng tan; thuốc còn chua nên dễ làm cháy lá, và phần muối tan cũng bị nước mưa rửa trôi nhanh, giảm hẳn hiệu quả bảo vệ cây.',
              'Too little lime leaves excess dissolved CuSO₄; the acidic mix can burn leaves, and the soluble salt washes off quickly in rain, reducing protection.'),
            { svg: figP3, alt: q('Cây quét thuốc dưới mưa chỉ mũi tên sang ô dấu hỏi xem điều gì xảy ra nếu pha thiếu vôi hẳn.', 'A painted tree in rain points to a question mark box asking what happens when the batch is far short of lime.') }),
          {
            id: 'c8bd-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử ở phòng thí nghiệm, cô cho dung dịch chứa 32 g CuSO₄ vào nước vôi có 20 g Ca(OH)₂ tới khi hết CuSO₄. Còn dư mấy gam Ca(OH)₂? Cho CuSO₄ = 160, Ca(OH)₂ = 74.',
              'Suppose in a lab a teacher mixes 32 g CuSO₄ solution with limewater holding 20 g Ca(OH)₂ until CuSO₄ runs out. How many grams of Ca(OH)₂ remain? Use CuSO₄ = 160, Ca(OH)₂ = 74.'),
            figure: { svg: figP4, alt: q('Cốc hỗn hợp cạnh hai khung ghi 32 g CuSO₄ (160) và 20 g Ca(OH)₂ (74); bên dưới hỏi còn dư bao nhiêu gam Ca(OH)₂.', 'A beaker beside boxes showing 32 g CuSO₄ (160) and 20 g Ca(OH)₂ (74); below asks how many grams of Ca(OH)₂ remain.') },
            answer: 5.2, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 14.8, feedback: q('14,8 g là lượng Ca(OH)₂ đã phản ứng hết với CuSO₄. Đề hỏi phần Ca(OH)₂ còn dư sau phản ứng cơ mà?', '14.8 g is the Ca(OH)₂ used up by CuSO₄. Which amount of Ca(OH)₂ does the question ask for?') },
              { value: 12, feedback: q('Con lấy 32 trừ thẳng cho 20 rồi. Hai chất phản ứng theo số mol 1 : 1 chứ có phải theo khối lượng bằng nhau đâu?', 'You subtracted 20 straight from 32. Do the two substances react in equal masses or in a 1 : 1 mole ratio?') },
              { value: 20, feedback: q('20 g là toàn bộ lượng Ca(OH)₂ ban đầu. Khi phản ứng với CuSO₄, một phần Ca(OH)₂ đã bị dùng mất chứ?', '20 g is all the starting Ca(OH)₂. Did some of that Ca(OH)₂ get used up while reacting with CuSO₄?') }
            ],
            wrongFeedback: q('Phản ứng dùng hết CuSO₄. Vậy chất nào cho con biết đã có bao nhiêu phản ứng xảy ra?', 'The reaction uses up all the CuSO₄. So which substance tells you how much reaction took place?'),
            hint: q('Cứ 1 mol CuSO₄ phản ứng với mấy mol Ca(OH)₂, và lượng đã dùng ít hơn hay bằng lượng ban đầu?', 'How many moles of Ca(OH)₂ react with each mole of CuSO₄, and how does the mass used compare with the start?'),
            explain: q('Số mol CuSO₄ là 32 : 160 = 0,2 mol. Theo phương trình tỉ lệ 1 : 1, Ca(OH)₂ đã dùng là 0,2 mol, nặng 0,2 · 74 = 14,8 g. Khối lượng Ca(OH)₂ còn dư là 20 − 14,8 = 5,2 g.',
              'Moles of CuSO₄ are 32 / 160 = 0.2 mol. By the 1 : 1 equation, 0.2 mol of Ca(OH)₂ reacts, weighing 0.2 · 74 = 14.8 g. Leftover Ca(OH)₂ is 20 − 14.8 = 5.2 g.')
          },
          {
            id: 'c8bd-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm việc của người làm vườn có kinh nghiệm khi chuẩn bị và dùng thuốc Boóc-đô theo đúng thứ tự.',
              'Put these five steps of an experienced gardener preparing and applying Bordeaux mixture in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty boxes numbered 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Đeo găng, kính, khẩu trang và chuẩn bị thùng nhựa sạch', 'Put on gloves, goggles, mask and ready clean plastic buckets') },
              { text: q('Pha riêng nước vôi đặc và nước đồng sunfat loãng ở hai thùng', 'Mix thick limewater and dilute copper sulfate in separate buckets') },
              { text: q('Đổ từ từ nước đồng sunfat vào nước vôi, vừa đổ vừa khuấy', 'Pour copper sulfate slowly into limewater while stirring well') },
              { text: q('Thử một ít thuốc vừa pha bằng giấy quỳ và đinh sắt sáng', 'Test a small sample with litmus paper and a shiny iron nail') },
              { text: q('Quét lớp thuốc đạt chuẩn lên gốc cây ngay trong ngày', 'Brush the verified mixture onto tree trunks the same day') }
            ],
            wrongFeedback: q('Con soát từng cặp việc liền nhau: việc đứng trước đã chuẩn bị đủ thứ cho việc ngay sau chưa?', 'Check each neighbouring pair: does the earlier step prepare what the next step needs?'),
            hint: q('Với mỗi việc, con hỏi: muốn làm việc này thì phải có sẵn thứ gì rồi?', 'For each step, ask: what must already be there before this step can be done?'),
            explain: q('Người làm vườn cần đồ bảo hộ và thùng nhựa trước khi đụng hoá chất, rồi pha riêng hai dung dịch. Đổ đồng sunfat loãng vào nước vôi đặc và khuấy đều, thử đạt bằng giấy quỳ và đinh sắt rồi mới quét trong ngày.',
              'Gardeners wear protective gear and use plastic buckets first, then prepare the two liquids separately. They pour dilute copper sulfate into thick limewater while stirring, verify with litmus and an iron nail, and apply the same day.')
          },
          mc('c8bd-p6', 'real-world',
            q('Bảng ghi bốn mẻ pha giả sử cùng lượng đồng sunfat và nước, kèm dấu hiệu giấy quỳ và đinh sắt sáng sau 3 phút. Người làm vườn nên dùng mẻ nào?',
              'The table lists four made-up batches with equal copper sulfate and water, plus litmus and shiny iron nail results after 3 minutes. Which batch should the gardener use?'),
            [
              [q('Mẻ A vì dùng vôi mới nên chắc chắn đủ sức đổi hết đồng', 'Batch A as fresh lime always changes all the copper'),
                q('Mẻ A quỳ không chuyển xanh và đinh sắt phủ đỏ gạch. Hai dấu hiệu này cho thấy lượng vôi đã đủ chưa?', 'In Batch A litmus stayed purple and the nail turned brick-red. Do those clues show enough lime?')],
              [q('Mẻ B vì bao vôi cũ để hở lâu vẫn là vôi tôi nguyên chất', 'Batch B as lime left open long is still pure slaked lime'),
                q('Vôi để hở lâu ngày đã biến đổi thế nào, và vì sao đinh sắt trong mẻ B vẫn bị phủ đỏ gạch?', 'How did lime left open change, and why did the iron nail in Batch B still turn brick-red?')],
              [q('Mẻ C vì vôi mới đủ, quỳ xanh, đinh sáng và không hại thùng', 'Batch C as fresh lime is enough, litmus blue, nail bright'),
                q('Mẻ C dùng vôi mới đủ nên quỳ chuyển xanh, đinh vẫn sáng và không phản ứng với thùng pha.', 'Batch C used enough fresh lime so litmus turned blue, the nail stayed bright, and the bucket was safe.'), true],
              [q('Mẻ D vì quỳ chuyển xanh và đinh sắt thử vẫn giữ nguyên sáng', 'Batch D as litmus turned blue and the test nail stayed bright'),
                q('Mẻ D pha trong thùng sắt nên trên thùng đã có vệt đỏ gạch. Chuyện gì xảy ra với thùng và lượng đồng?', 'Batch D was mixed in an iron bucket that got red marks. What happened to the bucket and the copper?')]
            ],
            q('Mẻ C đạt cả ba yêu cầu: vôi mới đủ nên quỳ xanh, đinh vẫn sáng (hết đồng tan) và pha đúng thùng nhựa. Mẻ A thiếu vôi, mẻ B vôi đã hỏng; mẻ D pha trong thùng sắt nên thùng bị ăn mòn và mất bớt đồng.',
              'Batch C meets every check: enough fresh lime turns litmus blue, the nail stays bright (no dissolved copper left), and a plastic bucket was used. A lacks lime, B used spoiled lime, and D corroded the iron bucket while losing copper.'),
            { svg: figP6, alt: q('Bảng bốn mẻ pha thử đinh sau 3 phút: A vôi mới ít, quỳ tím không xanh, đinh đỏ gạch; B vôi hở 1 năm, quỳ tím không xanh, đinh đỏ gạch; C vôi mới đủ, quỳ xanh, đinh sáng; D vôi mới đủ trong xô sắt, quỳ xanh, đinh sáng, xô có vệt đỏ.', 'Table of four batches after 3 min nail test: A new low lime, purple litmus, brick-red nail; B lime open 1 yr, purple litmus, brick-red nail; C new full lime, blue litmus, shiny nail; D new full lime in iron tub, blue litmus, shiny nail, red mark on tub.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế quanh việc xử lí phần thuốc thừa, giữ đất vườn và giải thích cách pha thuốc Boóc-đô. Các tình huống đều là giả sử.',
          'Three real-world situations around handling leftovers, protecting orchard soil, and explaining Bordeaux mixture. All scenarios are made up.'),
        questions: [
          mc('c8bd-a1', 'real-world',
            q('Giả sử sau khi quét gốc cây xong còn thừa nửa xô thuốc Boóc-đô, ngay cạnh vườn có một ao cá. Người làm vườn nên xử lí thế nào?',
              'Suppose half a bucket of Bordeaux mixture is left over after brushing tree trunks, right beside a fish pond. What should the gardener do?'),
            [
              [q('Đổ phần thuốc thừa xuống ao vì nước ao nhiều sẽ pha loãng hết', 'Pour the leftover mix into the pond so pond water dilutes it'),
                q('Đồng rất độc với cá, đổ xuống ao thì lượng đồng có tự biến mất khi hoà vào nước ao không?', 'Copper is very toxic to fish; does pouring it into a pond make the copper disappear?')],
              [q('Xử lí theo nhãn và hướng dẫn khuyến nông, lần sau pha vừa đủ', 'Follow label and extension advice to handle it; mix less next'),
                q('Không đổ ra ao kênh; giữ đúng nơi theo hướng dẫn nhãn, khuyến nông và rút kinh nghiệm pha vừa đủ.', 'Keep it out of ponds and canals; follow the label and extension guidance, and mix only what is needed next time.'), true],
              [q('Cất nguyên xô tới tháng sau đem quét tiếp cho đỡ lãng phí thuốc', 'Save the open bucket until next month to avoid wasting mixture'),
                q('Khuyến nông dặn thuốc Boóc-đô pha xong nên dùng trong bao lâu để chất kết tủa không vón hỏng?', 'How soon do guides advise using Bordeaux mixture after mixing so the grains do not clump and spoil?')],
              [q('Rửa xô ngay bờ ao vì có vôi nên nước thuốc lành với cá', 'Rinse by the pond because lime makes it safe for fish'),
                q('Vôi giúp đổi đồng sang dạng ít tan hơn, nhưng bản thân nguyên tố đồng trong xô có lành với cá không?', 'Lime turns copper into a less soluble form, yet is copper itself ever safe for fish?')]
            ],
            q('Đồng rất độc với cá và sinh vật nước, nên không được đổ thuốc thừa hay rửa bình xuống ao, kênh. Cần xử lí theo nhãn và hướng dẫn khuyến nông, và lần sau pha vừa đủ dùng trong ngày.',
              'Copper is very toxic to fish and water life, so never pour leftovers or rinse gear into ponds or canals. Follow the label and extension guidance, and next time mix only what is needed for the day.'),
            { svg: figA1, alt: q('Xô nhựa còn thuốc xanh đặt cạnh ao cá, chỉ mũi tên sang ô dấu hỏi xem nên xử lí phần thừa thế nào.', 'A plastic bucket with blue mixture beside a fish pond points to a question mark box asking how to handle the leftover.') }),
          mc('c8bd-a2', 'real-world',
            q('Giả sử một vườn cây đã phun, quét thuốc chứa đồng nhiều chục năm, nay đất mặt rất ít giun. Hướng nào hợp lí nhất cho chủ vườn?',
              'Suppose an orchard has sprayed and brushed copper mixtures for decades, and now the topsoil holds very few earthworms. Which plan makes the most sense?'),
            [
              [q('Phun dày thêm thuốc đồng để diệt hết nấm rồi giun sẽ quay về', 'Spray thicker copper coats to wipe out fungi so worms return'),
                q('Đồng không tự mất đi trong đất; phun dày thêm sẽ làm lượng đồng trong đất mặt giảm đi hay tăng lên?', 'Copper does not vanish from soil; would thicker spraying lower or raise copper in the topsoil?')],
              [q('Rắc thêm bột đồng sunfat xuống đất vườn để bổ sung chất cho đất', 'Spread extra copper sulfate powder onto the soil to enrich it'),
                q('Đất đang ít giun vì tích luỹ nhiều đồng. Rắc thêm đồng sunfat xuống đất giúp giun hay hại giun thêm?', 'Earthworms are scarce because copper built up. Would adding copper sulfate help or harm them more?')],
              [q('Chờ vài trận mưa rào để nước mưa làm đồng tự biến mất hết', 'Wait for a few heavy rains so copper vanishes on its own'),
                q('Đồng tích tụ lâu dài ở lớp đất mặt, không tự phân huỷ. Vài trận mưa có làm đồng biến mất được không?', 'Copper builds up in topsoil over years and does not break down. Can a few rains make it disappear?')],
              [q('Đo đồng trong đất, tỉa cành cho thoáng và chỉ dùng khi cần', 'Test soil copper, prune for airflow, use only when needed'),
                q('Đo đồng trong đất giúp biết mức tích tụ; tỉa cành cho thoáng giảm nấm để hạn chế thêm đồng vào đất.', 'Testing soil shows copper buildup; pruning for airflow cuts fungal growth so less copper is added.'), true]
            ],
            q('Đồng không tự mất đi mà tích tụ dần ở khoảng 15 cm đất mặt, gây hại giun và vi sinh vật. Chủ vườn nên kiểm tra đồng trong đất, tỉa cành cho thoáng để giảm nấm và chỉ dùng khi thật cần.',
              'Copper does not vanish and builds up in roughly the top 15 cm of soil, harming earthworms and soil microbes. Testing soil copper, pruning for airflow to reduce fungi, and using it only when needed is the sound path.'),
            { svg: figA2, alt: q('Cây vườn bên cạnh ô đất mặt có các chấm đồng xanh, chỉ mũi tên sang ô dấu hỏi về hướng xử lí khi đất ít giun.', 'An orchard tree beside a patch of topsoil dotted with blue copper points to a question mark box asking what plan to choose.') }),
          {
            id: 'c8bd-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con hỏi: “Đồng sunfat tan tốt thì cây dễ nhận hơn, sao phải pha thêm vôi cho nó đục ra?” Con trả lời bạn thế nào?',
              'Your friend asks: “Copper sulfate dissolves well so trees can take it easily—why add lime and make it cloudy?” How do you reply?'),
            figure: { svg: figA3, alt: q('Ba khung trung tính: cốc nước đồng sunfat xanh trong, cốc hỗn hợp xanh đục và ô dấu hỏi vì sao cần pha thêm vôi.', 'Three neutral frames: clear blue copper sulfate beaker, cloudy blue mixture beaker, and a question mark box asking why lime is added.') },
            points: [
              q('Quét thẳng đồng sunfat tan sẽ bị mưa rửa trôi ngay và dễ làm cháy lá cây.', 'Brushing soluble copper sulfate alone washes off in rain and easily burns leaves.'),
              q('Pha đủ vôi tạo kết tủa Cu(OH)₂ không tan màu xanh, làm hỗn hợp đục.', 'Adding enough lime forms insoluble blue Cu(OH)₂ precipitate, making it cloudy.'),
              q('Lớp không tan bám bền trên vỏ, nhả rất ít đồng một để chặn nấm mà ít hại cây.', 'The insoluble coat clings to bark, releasing tiny copper bits to stop fungi safely.')
            ],
            model: q('Nếu quét thẳng nước đồng sunfat tan thì mưa rửa trôi ngay, mà đồng tan nhiều còn dễ làm cháy lá cây. Pha thêm đủ vôi tạo ra chất kết tủa Cu(OH)₂ không tan làm nước đục; lớp hạt ấy bám lại lâu trên vỏ cây, chỉ nhả ra rất ít đồng một, đủ chặn nấm mà ít hại cây.',
              'If you brush soluble copper sulfate on, rain washes it off at once and too much dissolved copper burns leaves. Adding enough lime makes insoluble Cu(OH)₂ precipitate, turning it cloudy; that coat clings to bark and slowly releases tiny bits of copper to stop fungi.'),
            explain: q('Câu trả lời tốt nêu được cả hai ý: đồng sunfat tan dễ bị mưa trôi và gây cháy lá; thêm đủ vôi tạo Cu(OH)₂ không tan làm nước đục, bám bền và nhả ít đồng một để ngăn nấm.',
              'A strong reply covers both points: soluble copper sulfate washes off in rain and burns leaves, while enough lime forms cloudy insoluble Cu(OH)₂ that clings well and slowly releases tiny bits of copper.')
          }
        ],
        mission: q('Ở nhà (chỉ dùng giấy, không đụng hoá chất): con cắt bốn mảnh giấy ghi Cu, SO₄, Ca, (OH)₂. Con ghép thành hai chất ban đầu, rồi đổi cặp tạo hai chất mới và tô màu xanh mảnh ghép không tan. Sau đó con viết phương trình hoá học cùng 2 câu giải thích vì sao lớp thuốc bám được lâu.',
          'At home (paper only, never touch chemicals): cut four paper slips labelled Cu, SO₄, Ca and (OH)₂. Pair them into the two starting substances, swap partners to form the two new ones, and colour the insoluble pair blue. Then write the chemical equation and 2 sentences explaining why the coat clings long.')
      },
      review: {
        cards: [
          { id: 'c8bd-r1', front: q('Thuốc Boóc-đô pha từ hai chất nào, và phương trình viết gọn ra sao?', 'What two substances make Bordeaux mixture, and what is the shorthand equation?'),
            back: q('Từ muối đồng sunfat CuSO₄ (tan, xanh trong) và base vôi tôi Ca(OH)₂ (nước vôi trắng đục). Viết gọn: CuSO₄ + Ca(OH)₂ → Cu(OH)₂↓ + CaSO₄.', 'From copper sulfate salt CuSO₄ (soluble, clear blue) and slaked lime base Ca(OH)₂ (cloudy white limewater). Shorthand: CuSO₄ + Ca(OH)₂ → Cu(OH)₂↓ + CaSO₄.') },
          { id: 'c8bd-r2', front: q('Vì sao không quét thẳng nước đồng sunfat mà phải đổi sang Cu(OH)₂ không tan?', 'Why not brush copper sulfate water directly instead of making insoluble Cu(OH)₂?'),
            back: q('Đồng sunfat tan nên mưa rửa trôi ngay và dễ làm cháy lá. Cu(OH)₂ không tan bám lâu trên vỏ, chỉ nhả rất ít đồng một để chặn nấm mà ít hại cây.', 'Soluble copper sulfate washes off in rain and easily burns leaves. Insoluble Cu(OH)₂ clings long to bark and releases tiny copper bits to stop fungi with less harm.') },
          { id: 'c8bd-r3', front: q('Làm sao kiểm tra mẻ thuốc đã đủ vôi chưa, và vì sao vôi phải còn mới kín?', 'How do you check whether a batch has enough lime, and why must lime be fresh and sealed?'),
            back: q('Đạt khi giấy quỳ chuyển xanh (tính base) và đinh sắt mài sáng không phủ lớp đỏ gạch. Vôi để hở lâu gặp CO₂ hoá CaCO₃, mất tính base nên không đổi hết đồng.', 'Ready when purple litmus turns blue (basic) and a shiny iron nail gets no brick-red coat. Open lime meets CO₂ and turns into CaCO₃, losing its basic power.') },
          { id: 'c8bd-r4', front: q('Khi pha thuốc Boóc-đô cần chọn loại thùng và thứ tự đổ như thế nào?', 'What bucket material and pouring order are needed for Bordeaux mixture?'),
            back: q('Dùng thùng nhựa, tránh thùng sắt hay nhôm vì chúng phản ứng với CuSO₄, gây ăn mòn và mất đồng. Đổ từ từ đồng sunfat loãng vào nước vôi đặc, khuấy đều, dùng trong ngày.', 'Use plastic buckets, not iron or aluminium, which react with CuSO₄, corrode and lose copper. Pour dilute copper sulfate slowly into thick limewater while stirring; use the same day.') },
          { id: 'c8bd-r5', front: q('Thuốc Boóc-đô có mặt trái gì với môi trường, và cần giữ an toàn ra sao?', 'What environmental downside does Bordeaux mixture have, and what safety rules apply?'),
            back: q('Đồng tích ở lớp đất mặt hại giun, vi sinh vật và rất độc với cá, không đổ ao kênh. Chỉ người lớn đeo găng, kính, khẩu trang pha quét; con không chạm gốc cây mới quét.', 'Copper builds in topsoil harming worms and microbes and is very toxic to fish, so keep it out of ponds. Only adults with gloves, goggles and masks handle it; never touch fresh bark.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
