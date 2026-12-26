/* Lesson: c8-salt-field — Ruộng muối: sao phải dẫn nước qua nhiều ô? / Salt fields: why move the water from pond to pond?:
 * vì sao nước biển chứa nhiều chất tan kết tinh lần lượt khi bay hơi; đá vôi (calcium carbonate) và thạch cao
 * (calcium sulfate) lắng trước, muối ăn (NaCl) kết tinh sau, muối đắng (hợp chất magnesium) ở lại trong nước ót;
 * đọc thang độ Bé của ruộng muối phơi nước (khoảng 3–14 bay hơi, 14–25 thạch cao, 25–30 muối ăn, không vượt 30 độ Bé);
 * vì sao ô rộng và nông bay hơi nhanh, rút nước đậm xuống hố sâu khi sắp mưa và gạn lớp nước nhạt sau mưa;
 * an toàn không nếm nước ót hay tự ra đồng muối giữa trưa nắng gắt
 * (bài mở rộng của phần dung dịch và nồng độ, KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Trung tâm Khuyến nông Quốc gia (30/12/2013), "Kỹ thuật quá trình kết tinh muối",
 *   https://khuyennongvn.gov.vn/tu-van-hoi-dap/ky-thuat-qua-trinh-ket-tinh-muoi-9237.html [trích]:
 *   nước ót không quá 30 độ Bé; không để cạn lộ đầu muối làm kém chất lượng muối và hỏng mặt ô; sân cần bằng phẳng
 *   (bài này dạy cách phơi nước qua nhiều ô dùng mốc khoảng 14 và 25 độ Bé, không trộn với mốc 18 độ Bé của cách phơi cát).
 * - "Quy trình vận hành hệ thống cấp thoát nước trên đồng muối khi gặp mưa",
 *   https://tailieudaihoc.net/quy-trinh-van-hanh-he-thong-cap-thoat-nuoc-tren-dong-muoi-khi-gap-mua-de-nang-cao-nang-suat-va-chat-luong-san-xuat-muoi-6846/ [trích]:
 *   sắp mưa rút nước đậm xuống bể chứa hoặc dồn xuống ô sâu; mưa xong gạn lớp nước nhạt tăng thêm trên mặt;
 *   khu bốc hơi 3–14 độ Bé, khu thạch cao 14–25 độ Bé, khu kết tinh muối 25–30 độ Bé.
 * - L. Gittins (2005), "Salt, Salt Making, and the Rise of Cheshire", Trans. Newcomen Soc. 75,
 *   https://gwern.net/doc/economics/2005-gittins.pdf [trích]:
 *   nước biển chứa khoảng 3,5 % muối các loại; khoảng 38 kg nước biển cho 1 kg muối; mỗi chất kết tinh khi tới mức
 *   bão hoà của nó; đá vôi và thạch cao lắng trước rồi chuyển sang ô thu muối; muối đắng (chủ yếu magnesium chloride,
 *   vị đắng, hút ẩm) ở lại trong nước ót và được tháo đi.
 * - V. M. Sedivy (06/2021), AMR,
 *   https://salt-partners.com/pdf/How%20to%20Produce%20Best%20Quality%20Solar%20Salt%20-%20BCI%20Minerals%20-%20AMR%20Jun%202021.pdf [trích]:
 *   nước đi từ ô này sang ô kế, đậm dần lên; tháo nước ót trước khi thu để bớt magnesium trong muối.
 *
 * Quy ước số liệu: mọi số đo độ Bé từng ngày, sức chứa bể, khối lượng mẻ muối và tên người trong trò chơi và bài tập
 * là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-salt-field/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, sunIcon = D.sunIcon, cloudRain = D.cloudRain,
    pond = D.pond, vapour = D.vapour, crystals = D.crystals, saltHeap = D.saltHeap,
    checkMark = D.checkMark, crossMark = D.crossMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', SLATE = '#64748b', WATER = '#bae6fd',
    BRINE = '#7dd3fc', STRONG = '#38bdf8', BITTERN = '#fde68a';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (độ Bé|°Bé|%|kg|g|L|m|cm|ngày|giờ)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°Be|Be|%|kg|g|L|m|cm|days?|hours?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: three ponds in a row under sun -> ? ---------- */
  var figHook = card(
    sunIcon(52, 46, 12) +
    pond(16, 118, 62, 46, WATER, 0.7) +
    go(80, 140, 94, 140, SURF, 4) +
    pond(96, 118, 62, 46, BRINE, 0.6) +
    go(160, 140, 174, 140, SURF, 4) +
    pond(176, 118, 62, 46, STRONG, 0.55) +
    crystals(188, 154, 38, 'salt') +
    rect(258, 36, 126, 128, '#ffffff', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(321, 114, '?', RED, 40) +
    lab(126, 200, 'nhiều ô nối tiếp', 'ponds in a row', INK) +
    lab(321, 200, 'vì sao?', 'why?', BLUE),
    236
  );

  /* ---------- learning part 1: seawater mix, evaporation, order, multi-pond ---------- */
  var figSeawater = card(
    pond(24, 24, 352, 82, WATER, 0.72) +
    dot(82, 68, 4.5, '#ffffff', LINE) + dot(134, 78, 4.5, '#fed7aa', '#9a3412') +
    dot(186, 66, 4.5, '#ffffff', LINE) + dot(238, 76, 4.5, '#b45309', '#78350f') +
    dot(290, 68, 4.5, '#ffffff', LINE) + dot(332, 78, 4.5, '#fed7aa', '#9a3412') +
    rect(16, 122, 174, 62, '#e0f2fe', SURF, 2, 10) +
    lab(103, 146, '96,5 % nước', '96.5 % water', BLUE) +
    rect(210, 122, 174, 62, '#fef9c3', AMBER, 2, 10) +
    lab(297, 146, '3,5 % muối', '3.5 % salts', AMBER) +
    lab(200, 212, 'nhiều loại muối tan', 'several dissolved salts', INK),
    252
  );

  var figEvap = card(
    sunIcon(52, 52, 11) + vapour(124, 96, 3, 24) +
    pond(16, 104, 168, 66, WATER, 0.72) +
    go(188, 136, 212, 136, SURF, 4.5) +
    sunIcon(252, 52, 11) + vapour(324, 96, 3, 24) +
    pond(216, 104, 168, 66, STRONG, 0.42) +
    crystals(232, 158, 136, 'salt') +
    lab(100, 210, 'loãng hơn', 'weaker', BLUE) +
    lab(294, 210, 'đậm, kết tinh', 'crystallises', GREEN),
    252
  );

  var figSequence = card(
    rect(16, 12, 368, 70, '#ffedd5', AMBER, 2, 10) +
    same(42, 54, '1', AMBER, 24) + crystals(62, 54, 48, 'gyp') +
    lab(246, 40, 'đá vôi, thạch cao', 'carbonate, gypsum', INK) +
    rect(16, 92, 368, 70, '#dcfce7', GREEN, 2, 10) +
    same(42, 134, '2', GREEN, 24) + crystals(62, 134, 48, 'salt') +
    lab(246, 120, 'muối ăn (NaCl)', 'table salt (NaCl)', GREEN) +
    rect(16, 172, 368, 70, '#fef9c3', RED, 2, 10) +
    same(42, 214, '3', RED, 24) + crystals(62, 214, 48, 'bittern') +
    lab(246, 200, 'nước ót (đắng)', 'bittern (bitter)', RED),
    254
  );

  var figPonds = card(
    vapour(64, 62, 2, 24) +
    pond(12, 66, 104, 72, WATER, 0.72) +
    go(120, 102, 144, 102, SURF, 4) +
    pond(148, 66, 104, 72, BRINE, 0.62) + crystals(164, 126, 72, 'gyp') +
    go(256, 102, 280, 102, SURF, 4) +
    pond(284, 66, 104, 72, STRONG, 0.55) + crystals(300, 126, 72, 'salt') +
    lab(64, 182, 'bay hơi', 'evap.', BLUE) +
    lab(200, 182, 'thạch cao', 'gypsum', AMBER) +
    lab(336, 182, 'muối ăn', 'salt', GREEN),
    226
  );

  /* ---------- learning part 2: Baume scale, draining bittern, rain protection ---------- */
  var figBaume = card(
    lab(200, 28, 'Thang độ Bé', 'Baume scale', INK) +
    rect(16, 66, 120, 52, '#e0f2fe', SURF, 2, 6) + same(76, 100, '3–14', BLUE, 22) +
    rect(140, 66, 120, 52, '#ffedd5', AMBER, 2, 6) + same(200, 100, '14–25', AMBER, 22) +
    rect(264, 66, 120, 52, '#dcfce7', GREEN, 2, 6) + same(324, 100, '25–30', GREEN, 22) +
    lab(76, 158, 'bay hơi', 'evap.', BLUE) +
    lab(200, 158, 'thạch cao', 'gypsum', AMBER) +
    lab(324, 158, 'muối ăn', 'salt', GREEN),
    204
  );

  var figDrainBittern = card(
    rect(16, 24, 168, 148, '#dcfce7', GREEN, 2, 10) +
    pond(28, 72, 112, 62, STRONG, 0.55) + crystals(42, 122, 84, 'salt') +
    go(144, 102, 174, 102, AMBER, 4.5) + checkMark(158, 46) +
    path('M200,16 V178', '#cbd5e1', 2) +
    rect(216, 24, 168, 148, '#fef2f2', RED, 2, 10) +
    pond(236, 72, 128, 62, BITTERN, 0.25) + crystals(252, 122, 96, 'bittern') +
    crossMark(358, 46, 10) +
    lab(100, 210, 'tháo nước ót', 'drain bittern', GREEN) +
    lab(300, 210, 'phơi khô cạn', 'dry completely', RED),
    252
  );

  var figRain = card(
    cloudRain(100, 40, 3) +
    '<polygon points="44,90 100,66 156,90" fill="#64748b" stroke="' + LINE + '" stroke-width="2" stroke-linejoin="round"/>' +
    rect(54, 90, 92, 74, STRONG, LINE, 2, 4) +
    path('M200,16 V178', '#cbd5e1', 2) +
    rect(240, 84, 116, 80, STRONG, LINE, 2, 4) +
    rect(240, 72, 116, 14, '#e0f2fe', LINE, 1.8, 2) +
    go(264, 56, 368, 56, BLUE, 4.5) +
    lab(100, 210, 'rút hố sâu', 'covered pit', BLUE) +
    lab(300, 210, 'gạn nước mặt', 'skim top layer', GREEN),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    pond(16, 44, 96, 62, WATER, 0.72) +
    go(116, 75, 138, 75, SURF, 4) +
    pond(142, 44, 96, 62, BRINE, 0.62) + crystals(156, 94, 68, 'gyp') +
    go(242, 75, 264, 75, SURF, 4) +
    pond(268, 44, 96, 62, STRONG, 0.55) + crystals(282, 94, 68, 'salt') +
    path('M200,136 V264', '#cbd5e1', 2) +
    lab(100, 168, 'từng chất ra', 'salts in turn', BLUE) +
    lab(300, 168, 'bỏ thạch cao', 'drop gypsum', AMBER) +
    lab(100, 228, 'tháo nước ót', 'drain bittern', RED) +
    lab(300, 228, 'rút hố, gạn', 'store & skim', GREEN),
    274
  );

  /* ---------- question figures (NO answers shown!) ---------- */
  var figC1 = card(
    rect(20, 14, 174, 56, '#ffffff', BLUE, 2, 10) +
    lab(107, 38, 'chỉ một ô', 'only one pond', BLUE) +
    pond(16, 82, 178, 82, STRONG, 0.55) +
    crystals(34, 152, 142, 'gyp') + crystals(42, 142, 126, 'salt') +
    go(198, 122, 232, 122, AMBER, 4.5) +
    rect(258, 44, 124, 112, '#ffffff', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(320, 114, '?', RED, 38) +
    lab(200, 204, 'một ô duy nhất, tháo sớm', 'one pond, drained early', RED),
    242
  );

  var figC2 = card(
    sunIcon(64, 40, 11) +
    rect(28, 122, 180, 44, STRONG) +
    path('M28,122 H208', SURF, 2.5) +
    '<polygon points="28,112 208,152 208,166 28,166" fill="#92400e" stroke="' + LINE + '" stroke-width="1.8"/>' +
    rect(16, 76, 12, 90, '#b45309', LINE, 1.8, 2) +
    rect(208, 76, 12, 90, '#b45309', LINE, 1.8, 2) +
    rect(36, 102, 10, 10, '#ffffff', LINE, 1.5, 1) +
    rect(54, 106, 10, 10, '#ffffff', LINE, 1.5, 1) +
    rect(72, 110, 10, 10, '#ffffff', LINE, 1.5, 1) +
    rect(248, 46, 130, 112, '#ffffff', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(313, 116, '?', RED, 38) +
    lab(200, 204, 'góc cao sớm cạn nước', 'high side dries bare', BLUE),
    244
  );

  var figP1 = card(
    rect(32, 42, 78, 122, '#dcfce7', GREEN, 2, 6) + same(71, 110, 'NaCl', GREEN, 22) +
    rect(128, 126, 88, 38, '#ffedd5', AMBER, 2, 6) + same(172, 108, 'CaSO₄', AMBER, 22) +
    rect(248, 44, 134, 112, '#ffffff', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 114, '?', RED, 38) +
    lab(200, 206, 'chất nào ra trước?', 'which forms first?', BLUE),
    246
  );

  var figP2 = card(
    sunIcon(52, 46, 11) +
    pond(18, 92, 198, 72, BITTERN, 0.16) +
    crystals(34, 152, 166, 'salt') + crystals(42, 144, 150, 'bittern') +
    rect(246, 44, 136, 112, '#ffffff', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 114, '?', RED, 38) +
    lab(200, 200, 'phơi tới khô cong?', 'dry completely?', RED),
    240
  );

  var figP3 = card(
    sunIcon(116, 36, 10) + pond(14, 116, 204, 48, WATER, 0.72) +
    path('M230,20 V172', '#cbd5e1', 2) +
    sunIcon(304, 36, 10) + pond(268, 74, 72, 90, WATER, 0.78) +
    same(368, 122, '?', RED, 34) +
    lab(110, 206, 'ô A: nông', 'A: shallow', BLUE) +
    lab(304, 206, 'ô B: sâu', 'B: deep', AMBER),
    248
  );

  var figP4 = card(
    rect(16, 44, 142, 118, '#e0f2fe', SURF, 2, 10) +
    lab(87, 94, '8 000 kg', '8,000 kg', BLUE) +
    rect(170, 62, 92, 100, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(216, 122, '+ ?', RED, 28) +
    go(268, 112, 290, 112, SURF, 4) +
    saltHeap(339, 152, 76, 56, '#ffffff') +
    lab(114, 204, 'bể đầu ruộng', 'intake tank', BLUE) +
    lab(304, 204, '250 kg muối', '250 kg salt', GREEN),
    248
  );

  var figP5 = card(
    pond(32, 16, 48, 34, WATER, 0.7) + saltHeap(344, 50, 48, 32, '#ffffff') +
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
    lab(200, 28, 'Độ Bé theo ngày', 'Daily °Be reading', INK) +
    [16, 20, 23, 26, 29].map(function (v, i) {
      var x = 13 + i * 76, cx = x + 35;
      return rect(x, 66, 70, 46, '#e0f2fe', SURF, 2, 8) + same(cx, 97, String(i + 1), BLUE, 22) +
        rect(x, 120, 70, 52, '#ffffff', SLATE, 2, 8, ' class="day-be"') + same(cx, 154, String(v), INK, 22);
    }).join('') +
    lab(200, 216, 'Chuyển ô cuối ngày nào?', 'Move brine on which day?', RED),
    264
  );

  var figA1 = card(
    rect(16, 24, 168, 144, '#fef9c3', AMBER, 2, 10) +
    saltHeap(100, 146, 92, 62, '#e2e8f0') +
    dot(64, 102, 4, SURF) + dot(130, 106, 4, SURF) + dot(100, 68, 4, SURF) +
    same(154, 56, '?', RED, 34) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 24, 168, 144, '#dcfce7', GREEN, 2, 10) +
    saltHeap(300, 146, 92, 62, '#ffffff') + checkMark(354, 54) +
    lab(100, 206, 'A: đắng, ẩm', 'A: bitter', RED) +
    lab(300, 206, 'B: trắng khô', 'B: dry, clean', GREEN),
    244
  );

  var figA2 = card(
    rect(12, 16, 204, 56, '#e0f2fe', SURF, 2, 10) + lab(114, 38, 'Ô 1: 6 độ Bé', 'Pond 1: 6 °Be', INK) +
    rect(12, 86, 204, 56, '#ffedd5', AMBER, 2, 10) + lab(114, 108, 'Ô 2: 17 độ Bé', 'Pond 2: 17 °Be', INK) +
    rect(12, 156, 204, 56, '#dcfce7', GREEN, 2, 10) + lab(114, 178, 'Ô 3: 24 độ Bé', 'Pond 3: 24 °Be', INK) +
    cloudRain(317, 36, 3) +
    '<polygon points="256,104 317,76 378,104" fill="#64748b" stroke="' + LINE + '" stroke-width="2" stroke-linejoin="round"/>' +
    rect(266, 104, 102, 106, '#ffffff', SLATE, 2, 8, ' stroke-dasharray="6 4"') +
    same(317, 172, '?', RED, 40),
    230
  );

  var figA3 = card(
    '<polygon points="74,34 36,100 112,100" fill="#fef08a" stroke="' + RED + '" stroke-width="4" stroke-linejoin="round"/>' +
    path('M74,54 V78', RED, 5, ' stroke-linecap="round"') + dot(74, 90, 3.8, RED) +
    sunIcon(74, 158, 16) + crossMark(74, 158, 22) +
    '<circle cx="200" cy="110" r="50" fill="#fef2f2" stroke="' + RED + '" stroke-width="4"/>' +
    '<path d="M200,78 Q220,108 214,126 A16,16 0 0,1 186,126 Q180,108 200,78 Z" fill="' + BITTERN + '" stroke="' + AMBER + '" stroke-width="2"/>' +
    crossMark(200, 112, 22) +
    rect(278, 30, 102, 74, '#dcfce7', GREEN, 2, 10) + saltHeap(329, 88, 56, 36, '#ffffff') +
    rect(278, 120, 102, 74, '#e0f2fe', SURF, 2, 10) + checkMark(329, 157),
    222
  );

  var altSeawater = q('Ô nước biển chứa nhiều chấm màu khác nhau; bên dưới ghi 96,5 % nước và 3,5 % nhiều loại muối tan.',
    'A seawater pond holding mixed coloured dots; below are boxes for 96.5 % water and 3.5 % several dissolved salts.');
  var altPonds = q('Ba ô nối tiếp bằng mũi tên: ô bốc hơi, ô giữa lắng thạch cao và ô cuối kết tinh muối ăn.',
    'Three ponds joined by arrows: evaporation pond, middle gypsum pond, and final table-salt pond.');
  var altDrain = q('Bên trái ô muối tháo nước ót kèm dấu tích xanh. Bên phải ô phơi khô cạn lẫn hạt sẫm kèm dấu gạch chéo đỏ.',
    'On the left a pond draining bittern with a green tick. On the right a dried-out pond with dark grains and a red cross.');
  var altRain = q('Bên trái là hố nước đậm có mái che dưới mây mưa. Bên phải là mũi tên gạn lớp nước mưa nhạt trên mặt.',
    'On the left is a covered deep brine pit under rain clouds. On the right an arrow skims the thin rainwater layer off the top.');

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
    id: 'c8-salt-field',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng dung dịch. Sao làm muối biển phải dẫn nước qua nhiều ô?',
      'Solutions extension. Why does sea-salt making move water from pond to pond?'),
    terms: [
      q('ruộng muối', 'salt field'),
      q('độ Bé', 'Baume degree'),
      q('kết tinh', 'crystallisation'),
      q('thạch cao', 'gypsum'),
      q('nước ót', 'bittern')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Dấu Ấn Quê Hương', verified: '2026-12-27', title: q('Diêm dân Nghệ An làm muối', 'Salt makers at work in Nghe An (Vietnamese)'), url: 'https://www.youtube.com/watch?v=k_Y7r1-BRR8' },
      { kind: 'video', lang: 'en', source: 'Ever Wondered', verified: '2026-12-27', title: q('Muối làm từ nước biển thế nào (tiếng Anh)', 'How Salt Is Made From Sea Water'), url: 'https://www.youtube.com/watch?v=dlIeoNXfJIE' }
    ],
    steps: {
      hook: {
        scenario: q('Trên đồng muối phơi nước ven biển miền Nam, người làm muối không đổ nước biển vào một ô duy nhất rồi phơi khô trắng. Thay vào đó, họ dẫn nước mặn đi lần lượt qua nhiều ô nối tiếp nhau.',
          'On solar salt fields along Vietnam’s southern coast, salt makers do not dry seawater completely in one single pond. Instead, they move the brine step by step through a chain of ponds.'),
        prompt: q('Theo con, vì sao người làm muối phải dẫn nước qua nhiều ô như vậy?',
          'Why do salt makers move seawater through several ponds in a row?'),
        figure: { svg: figHook, alt: q('Ba ô ruộng muối nông nối nhau bằng mũi tên dưới nắng, bên phải có khung dấu hỏi.',
          'Three shallow salt ponds linked by arrows under the sun, with a question mark box on the right.') },
        options: [
          { text: q('Để chia nước ra nhiều ô cho dễ gánh muối về nhà', 'To split water so salt is easier to carry home') },
          { text: q('Để tách muối ăn khỏi các chất tan khác trong nước biển', 'To separate table salt from other dissolved salts') },
          { text: q('Để nước chảy qua nhiều bờ đất giúp lọc sạch cát và rong biển', 'To let earth banks filter out sand and seaweed along the way') }
        ],
        answer: 1,
        reveal: q('Nước biển có khoảng 3,5 % muối các loại, không chỉ muối ăn. Khi nước bay hơi, dung dịch đậm dần và từng chất kết tinh lần lượt theo mức bão hoà riêng. Dẫn nước qua nhiều ô giúp bỏ lại tạp chất trước khi lấy muối ăn.',
          'Seawater holds about 3.5 % mixed salts, not just table salt. As water evaporates, the brine gets stronger and each salt crystallises in turn at its own saturation point. Moving water across ponds leaves unwanted salts behind before collecting table salt.')
      },
      explore: {
        intro: q('Các số đo độ Bé và tình huống trên đồng muối dưới đây đều là giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All Baume (°Be) readings and field situations below are made up. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'c8-salt-field/lab',
        tasks: [
          { id: 'c8sf-t1', auto: true, text: q('Mở Chất nào ra trước? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What forms first? Get 4 cases right on the first guess.') },
          { id: 'c8sf-t2', auto: true, text: q('Mở Làm gì bây giờ? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What should you do now? Get 4 cases right on the first guess.') },
          { id: 'c8sf-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao khi nước lên gần 30 độ Bé thì diêm dân (người làm muối) không phơi cạn hết mà tháo phần nước cuối đi?', 'Answer for yourself, then tick: why do salt makers drain the last brine near 30 °Be instead of drying it completely?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao các chất trong nước biển kết tinh lần lượt?', 'Why do salts in seawater crystallise in turn?'),
            items: [
              { svg: figSeawater, alt: altSeawater,
                text: q('Nước biển chứa khoảng 3,5 % muối các loại, gồm đá vôi, thạch cao, muối ăn và muối đắng chứa magnesium.', 'Seawater holds about 3.5 % mixed salts: calcium carbonate, gypsum, table salt and bitter magnesium salts.') },
              { svg: figEvap, alt: q('Bên trái là ô nước biển loãng đang bốc hơi dưới nắng. Mũi tên chỉ sang ô bên phải đậm hơn và bắt đầu kết tinh.', 'On the left a dilute pond evaporates under sun. An arrow points to a stronger pond on the right forming crystals.'),
                text: q('Khi phơi nắng, nước bay hơi làm dung dịch đậm dần. Chất nào chạm mức bão hoà trước sẽ kết tinh trước.', 'Under sunlight, water evaporates and brine grows stronger. Whichever salt hits saturation first crystallises first.') },
              { svg: figSequence, alt: q('Ba bước theo thứ tự từ trên xuống: 1 đá vôi và thạch cao, 2 muối ăn NaCl, 3 nước ót chứa muối đắng.', 'Three ordered bands top to bottom: 1 carbonate and gypsum, 2 table salt NaCl, 3 bitter bittern.'),
                text: q('Đá vôi (calcium carbonate) và thạch cao (calcium sulfate) lắng trước. Muối ăn kết tinh sau. Muối đắng ở lại trong nước ót.', 'Calcium carbonate and gypsum settle first. Table salt forms next. Bitter magnesium salts stay dissolved in bittern.') },
              { svg: figPonds, alt: altPonds,
                text: q('Chia nhiều ô giúp bỏ thạch cao ở ô giữa, sang ô sau mới lấy muối ăn, rồi tháo bỏ nước ót.', 'Using separate ponds leaves gypsum in middle ponds, yields table salt in the next pond, and drains off bittern.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Để làm ra 1 kg muối ăn, người làm muối cần phơi khoảng 38 kg nước biển dưới nắng gió.', 'Making 1 kg of table salt takes about 38 kg of seawater evaporated under sun and wind.') },
          {
            type: 'check',
            question: mc('c8sf-c1', 'explain',
              q('Một người chỉ dùng một ô từ đầu tới cuối, nhưng vẫn nhớ tháo nước ót. Vì sao muối thu được vẫn kém sạch?',
                'Someone uses just one single pond from start to finish, yet still remembers to drain the bittern. Why is the harvested salt still impure?'),
              [
                [q('Vì nước biển chưa kịp bay hơi đủ để muối ăn kịp kết tinh', 'Because seawater has not evaporated enough for salt to form'),
                  q('Người đó đã phơi tới lúc tháo được nước ót rồi. Vậy muối ăn lúc ấy đã kết tinh chưa?', 'They dried the brine until bittern was drained. Has table salt crystallised by then?')],
                [q('Vì chưa chuyển ô nên muối đắng kết tinh trước muối ăn', 'Because skipping ponds makes bitter salts form first'),
                  q('Thứ tự kết tinh do bản chất từng chất hay do việc chuyển ô quyết định?', 'Does crystallisation order depend on each salt itself, or on moving ponds?')],
                [q('Vì đá vôi và thạch cao lắng trước vẫn nằm ngay dưới đáy', 'Because earlier carbonate and gypsum remain on the floor'),
                  q('Không chuyển ô thì lớp lắng trước lẫn luôn vào lớp muối ăn kết tinh sau.', 'Without moving the brine, earlier solids stay mixed beneath the table salt.'), true]
              ],
              q('Đá vôi và thạch cao kết tinh trước muối ăn. Nếu không dẫn nước trong sang ô mới trước khi muối ăn kết tinh, cả lớp lắng trước sẽ nằm chung đáy với muối thu được.',
                'Calcium carbonate and gypsum settle before table salt. Without moving the brine to a fresh pond first, those earlier solids stay mixed on the floor with the salt.'),
              { svg: figC1, alt: q('Một ô duy nhất có mũi tên tháo nước ót, dưới đáy lẫn hai lớp hạt khác màu, bên phải có dấu hỏi.', 'One single pond draining bittern, with two different grain layers on the floor and a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Đọc độ Bé và giữ nước mặn khi trời sắp mưa', 'Reading Baume degrees and protecting brine before rain'),
            items: [
              { svg: figBaume, alt: q('Thang độ Bé chia ba khoảng: 3 đến 14 bay hơi, 14 đến 25 thạch cao, 25 đến 30 muối ăn.', 'Baume scale split into three ranges: 3–14 evaporation, 14–25 gypsum, 25–30 table salt.'),
                text: q('Độ Bé đo độ đậm nước mặn, càng đậm số càng lớn: 3–14 bay hơi, 14–25 lắng thạch cao, 25–30 kết tinh muối.', 'Baume degree (°Be) measures brine strength: 3–14 evaporation, 14–25 gypsum, 25–30 table salt.') },
              { svg: figDrainBittern, alt: altDrain,
                text: q('Gần 30 độ Bé, diêm dân tháo nước ót, không phơi cạn lộ đầu muối kẻo hỏng sân.', 'Near 30 °Be, salt makers drain bittern and never expose bare salt crystals, protecting the floor.') },
              { svg: figRain, alt: altRain,
                text: q('Trời sắp mưa, họ rút nước đậm xuống hố sâu, che kín. Mưa xong thì gạn lớp nước mưa nhạt trên mặt.', 'Before rain, they move strong brine into deep covered pits. After rain, they skim the thin rainwater layer on top.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Đồng muối phơi nước dẫn nước đậm dần qua nhiều ô (mốc khoảng 14 và 25 độ Bé). Miền Bắc còn có cách phơi cát, lọc chạt riêng.', 'Solar-pond fields concentrate brine across ponds (near 14 and 25 °Be). Northern Vietnam also uses a separate sand-drying method.') },
          { type: 'callout', kind: 'myth', text: q('Mưa rào xuống ô nước đậm là hỏng ngay toàn bộ? Không. Nước mưa nhẹ hơn, tạm nổi lớp mỏng trên mặt nên kịp gạn vẫn giữ được nước đậm.', 'Does a rain shower ruin strong brine at once? No. Lighter rainwater briefly forms a thin top layer, so quick skimming saves most brine.') },
          {
            type: 'check',
            question: mc('c8sf-c2', 'real-world',
              q('Giả sử mặt sân ô kết tinh bị nghiêng, một góc sớm cạn lộ đầu muối trong khi góc kia vẫn ngập. Trước mẻ sau, diêm dân nên làm gì?',
                'Suppose a crystallising pond floor slopes, so one corner dries bare while the other stays flooded. Before the next batch, what should the salt maker do?'),
              [
                [q('San lại mặt sân cho thật bằng phẳng để mực nước đều khắp ô', 'Level the pond floor flat so brine depth stays even'),
                  q('Mặt sân bằng phẳng giúp cả ô không bị chỗ cạn lộ đầu muối trước chỗ kia.', 'A flat floor stops one side from drying bare before the rest of the pond.'), true],
                [q('Giữ nguyên độ nghiêng đó để dễ gom hết muối về một góc thấp', 'Keep the slope so salt gathers in the lower corner'),
                  q('Để góc cao cạn lộ đầu muối trước thì chất lượng muối và mặt ô ở góc đó sẽ ra sao?', 'When the high corner dries bare early, what happens to salt quality and the floor there?')],
                [q('Đổ thêm thật nhiều nước biển 3 độ Bé vào cho ngập kín góc cao', 'Pour in plenty of 3 °Be seawater to cover the high corner'),
                  q('Ô kết tinh đang có nước đậm 25–30 độ Bé. Đổ nước biển loãng 3 độ Bé vào sẽ làm gì?', 'The crystallising pond holds 25–30 °Be brine. What does adding weak 3 °Be seawater do?')],
                [q('Chờ cả hai góc cùng cạn khô trắng rồi cào thu một lần', 'Wait until both corners dry bare before raking salt'),
                  q('Phơi cho cả ô cạn khô trắng hết nước ót thì muối ăn sẽ bị lẫn thêm chất gì?', 'If the whole pond dries completely bare, what unwanted salts coat the table salt?')]
              ],
              q('Mặt ô kết tinh cần thật bằng phẳng để mực nước mặn đều khắp sân. Nếu sân nghiêng, chỗ cao sẽ sớm cạn lộ đầu muối, làm muối kém đi và hỏng mặt ô.',
                'A crystallising pond floor must stay flat so brine depth is even across the bed. On a sloping floor, the high side dries bare too early, degrading the salt and damaging the floor.'),
              { svg: figC2, alt: q('Ô kết tinh có mặt sân nghiêng, góc cao bên trái cạn lộ hạt muối còn góc thấp bên phải vẫn ngập nước, kèm dấu hỏi.', 'A crystallising pond with a sloping floor where the high left side dries bare while the lower right stays flooded, plus a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không nếm nước ót hay muối chưa rửa trên ruộng vì rất đắng và dễ lẫn tạp chất. Thí nghiệm nước muối ở nhà cũng chỉ quan sát, không nếm.', 'Never taste bittern or raw salt on a field; it is very bitter and unrefined. Even at home, only observe saltwater tests—never taste.') },
          { type: 'callout', kind: 'warning', text: q('Không tự ra đồng muối giữa trưa nắng gắt vì dễ say nắng và chói mắt. Đi tham quan ruộng muối phải có người lớn, đội mũ và uống đủ nước.', 'Never walk onto salt fields under fierce midday sun, which causes heatstroke and glare. Visit only with an adult, wearing a hat and drinking water.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ ba ô muối nối tiếp cùng bốn ý chính: từng chất ra lần lượt, bỏ thạch cao, tháo nước ót và rút hố gạn mưa.', 'Diagram of three linked salt ponds with four main points: salts crystallise in turn, drop gypsum, drain bittern, and store and skim rain.') },
        keyPoints: [
          { svg: figSeawater, alt: altSeawater, text: q('Nước biển có nhiều chất tan; chất nào bão hoà trước kết tinh trước.', 'Seawater holds several salts; whichever saturates first crystallises first.') },
          { svg: figPonds, alt: altPonds, text: q('Thạch cao lắng ô giữa, muối ăn kết tinh ô sau.', 'Gypsum settles in middle ponds; table salt forms in the next pond.') },
          { svg: figDrainBittern, alt: altDrain, text: q('Tháo nước ót gần 30 độ Bé để muối khỏi đắng và hút ẩm.', 'Drain bittern near 30 °Be so salt stays less bitter and dry.') },
          { svg: figRain, alt: altRain, text: q('Trời sắp mưa rút nước xuống hố sâu, mưa xong gạn lớp mặt.', 'Before rain move brine to deep pits; after rain skim the top.') }
        ],
        links: [
          { lesson: 'c8-solutions', note: q('Bài này mở rộng bài Dung dịch và nồng độ: nước bay hơi làm dung dịch đậm dần tới mức bão hoà của từng chất.', 'This extends Solutions and concentration: evaporation concentrates brine until each dissolved salt reaches saturation.') },
          { lesson: 'c6-separation', note: q('Bài Tách chất khỏi hỗn hợp tách muối khỏi nước; ruộng muối còn tách riêng từng loại muối bằng nhiều ô.', 'Separating mixtures separated salt from water; salt fields go further by separating different salts across ponds.') },
          { lesson: 'c8-salts', note: q('Bài Muối cho thấy CaCO₃ không tan, CaSO₄ ít tan nên lắng sớm, còn NaCl và muối magnesium tan nhiều hơn.', 'The Salts lesson shows CaCO₃ is insoluble and CaSO₄ sparingly soluble, so they settle earlier than NaCl.') }
        ]
      },
      practice: {
        questions: [
          mc('c8sf-p1', 'connect',
            q('Nối với bài Dung dịch và bài Muối. Trong nước biển, lượng muối ăn nhiều hơn hẳn thạch cao, nhưng khi phơi nắng vì sao thạch cao lại kết tinh trước muối ăn?',
              'Link to Solutions and Salts. Seawater holds far more table salt than gypsum, yet during drying why does gypsum crystallise before table salt?'),
            [
              [q('Vì hạt thạch cao nặng nên tự chìm xuống ngay từ đầu', 'Because heavy gypsum grains sink right at the start'),
                q('Trong nước biển ban đầu, thạch cao đang ở dạng hạt rắn lơ lửng hay đang tan trong nước?', 'In fresh seawater, is gypsum floating as solid grains, or dissolved in the water?')],
              [q('Vì thạch cao ít tan hơn nhiều nên chạm bão hoà sớm hơn', 'Because gypsum barely dissolves and saturates sooner'),
                q('Độ tan của thạch cao rất nhỏ nên nước mới bay hơi một phần là nó đã bão hoà trước.', 'Gypsum has very low solubility, so moderate evaporation brings it to saturation first.'), true],
              [q('Vì nắng gắt biến một phần muối ăn thành thạch cao trước', 'Because bright sunlight turns table salt into gypsum first'),
                q('Phơi nắng trên ruộng muối chỉ làm nước bay hơi hay biến đổi muối ăn thành chất mới?', 'Does sunlight on a salt field evaporate water, or turn table salt into a new substance?')],
              [q('Vì nước bay hơi kéo muối ăn lên trên nên nó kết tinh sau', 'Because rising vapour pulls table salt upward first'),
                q('Dung dịch nước muối có đều khắp hay bị hơi nước kéo dồn hết muối lên mặt trên?', 'Is dissolved salt spread evenly in brine, or pulled to the top by evaporation?')]
            ],
            q('Lượng chất nhiều hay ít chưa quyết định thứ tự kết tinh, mà là lúc dung dịch chạm mức bão hoà của chất ấy. Muối ăn (NaCl) tan rất tốt nên cần nước đậm hơn nữa mới ra hạt.',
              'Crystallisation order depends on when brine reaches each salt’s saturation limit, not on which salt is most abundant. Table salt (NaCl) dissolves far better, so it needs much stronger brine to form grains.'),
            { svg: figP1, alt: q('Hai cột so lượng chất tan trong nước biển: cột NaCl cao hơn hẳn cột CaSO₄, bên phải có khung dấu hỏi.', 'Two bars comparing dissolved amounts in seawater: NaCl far taller than CaSO₄, with a question mark box on the right.') }),
          mc('c8sf-p2', 'find-error',
            q('Nam nói: “Muối nào cũng là muối biển, nên cứ phơi ô kết tinh tới khô cong sẽ thu thêm được muối mà chẳng mất công tháo nước ót.” Nam nhầm ở điểm nào?',
              'Nam says: “All sea salts are salt, so drying the crystallising pond completely yields extra salt without draining bittern.” Where is Nam wrong?'),
            [
              [q('Phơi khô làm muối ăn bay hơi mất theo nước ót', 'Drying makes table salt evaporate away with bittern'),
                q('Các muối tan trong nước ót có bay hơi lên trời cùng với hơi nước không?', 'Do dissolved salts in bittern evaporate into the air along with water vapour?')],
              [q('Phơi khô làm đá vôi từ không khí rơi lẫn vào muối', 'Drying makes carbonate drop into salt from the air'),
                q('Đá vôi vốn đã lắng ở ô trước rồi. Nhóm chất nào còn lại trong phần nước ót cuối cùng?', 'Calcium carbonate already settled earlier. Which salts remain inside the final bittern?')],
              [q('Nước ót chỉ là nước nhạt còn thừa nên phơi khô hay tháo cũng vậy', 'Bittern is just leftover plain water, so drying or draining matches'),
                q('Nước ót đang ở mức trên 30 độ Bé. Ở độ đậm đó nó có phải là nước nhạt không?', 'Bittern sits above 30 °Be. At that strength, could it possibly be plain water?')],
              [q('Phơi cạn thì muối đắng bám vào muối ăn, dễ hút ẩm', 'Drying leaves bitter, damp salts stuck on table salt'),
                q('Muối đắng trong nước ót làm muối ăn có vị đắng, dễ hút ẩm, còn phơi lộ đầu muối hại mặt ô.', 'Bitter salts in bittern make salt bitter and damp, and drying out harms the pond floor.'), true]
            ],
            q('Nước ót chứa chủ yếu hợp chất magnesium như magnesium chloride, không phải muối ăn tinh khiết. Vì thế diêm dân luôn giữ lớp nước mỏng rồi tháo nước ót đi gần 30 độ Bé.',
              'Bittern holds mainly magnesium compounds like magnesium chloride rather than pure table salt. Salt makers therefore keep a thin brine cover and drain bittern near 30 °Be.'),
            { svg: figP2, alt: q('Ô kết tinh phơi gần khô cạn dưới nắng gắt có hạt trắng lẫn hạt sẫm màu, bên phải là khung dấu hỏi.', 'A crystallising pond dried nearly bare under sun with white and dark grains mixed, plus a question mark box.') }),
          mc('c8sf-p3', 'what-if',
            q('Giả sử hai ô chứa cùng một lượng nước biển dưới cùng nắng gió: ô A rộng và nông, ô B hẹp và sâu gấp ba lần. Sau vài ngày nắng, độ đậm hai ô thế nào?',
              'Suppose two ponds hold equal seawater under the same sun and wind: pond A is wide and shallow, pond B is narrow and three times deeper. After several sunny days, how do they compare?'),
            [
              [q('Ô A bay hơi nhanh hơn nên độ Bé tăng cao hơn ô B', 'Pond A dries faster, so its °Be rises higher than B'),
                q('Mặt thoáng rộng giúp nhiều nước bay hơi cùng lúc, nên nước trong ô A đậm lên nhanh hơn.', 'A wider surface lets more water evaporate at once, so brine in pond A strengthens faster.'), true],
              [q('Ô B sâu hơn nên giữ nhiệt tốt hơn và đậm lên nhanh hơn', 'Pond B is deeper, holds heat better and concentrates faster'),
                q('Nước bay hơi xảy ra ở đáy ô sâu hay ngay tại mặt thoáng tiếp xúc với nắng gió?', 'Does evaporation happen at the deep bottom, or right at the open surface facing sun and wind?')],
              [q('Hai ô chứa cùng lượng nước nên độ Bé luôn tăng bằng nhau', 'Both hold equal water, so their °Be always rises equally'),
                q('Đổ một thìa nước ra đĩa rộng và một thìa vào cốc hẹp đặt cạnh nhau: bên nào khô trước?', 'Put one spoon of water on a wide plate and one in a narrow cup side by side: which dries first?')],
              [q('Ô A khô nhanh làm muối bay bớt theo hơi nước', 'Pond A dries fast, carrying salt off in vapour'),
                q('Khi nước bay hơi trên ruộng muối, muối có bay lên trời cùng hơi nước không?', 'When water evaporates on a salt field, does salt rise into the air with the vapour?')]
            ],
            q('Nước bay hơi ở ngay mặt thoáng. Cùng một lượng nước nhưng ô A rộng và nông nên mặt thoáng lớn hơn ô B nhiều lần. Nhờ vậy ô A mất nước nhanh hơn và tăng độ Bé sớm hơn.',
              'Evaporation occurs at the exposed surface. For equal volumes, wide shallow pond A has a much larger surface area than narrow deep pond B, so it loses water and rises in °Be faster.'),
            { svg: figP3, alt: q('Bên trái là ô A rộng và nông, bên phải là ô B hẹp và sâu dưới cùng mặt trời, cạnh dấu hỏi.', 'On the left wide shallow pond A, on the right narrow deep pond B under the same sun, with a question mark.') }),
          {
            id: 'c8sf-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử khoảng 38 kg nước biển cho 1 kg muối. Một mẻ phơi cần thu 250 kg muối, nhưng bể chứa chỉ đựng được 8 000 kg nước biển. Cần cấp thêm ít nhất bao nhiêu kg nước biển nữa?',
              'Suppose about 38 kg of seawater yields 1 kg of salt. One batch aims for 250 kg of salt, yet the intake tank holds at most 8,000 kg of seawater. How many extra kg of seawater are needed?'),
            figure: { svg: figP4, alt: q('Bể đầu ruộng ghi 8 000 kg kèm khung nét đứt ghi cộng dấu hỏi, mũi tên chỉ sang đống muối 250 kg.', 'An intake tank labelled 8,000 kg plus a dashed question mark box, pointing to a 250 kg salt heap.') },
            answer: 1500, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 9500, feedback: q('9 500 kg là tổng lượng nước biển cho cả mẻ. Con xem bể đầu ruộng đã chứa sẵn được bao nhiêu rồi nhé.', '9,500 kg is the total seawater for the whole batch. Check how much the full intake tank already holds.') },
              { value: 7750, feedback: q('Con lấy 8 000 trừ 250 rồi. 250 kg là khối lượng muối cần thu, chưa đổi sang khối lượng nước biển.', 'You subtracted 250 from 8,000. 250 kg is the salt mass, not yet converted into seawater mass.') },
              { value: 3800, feedback: q('Con kiểm lại phép nhân 250 với 38 trước khi so với sức chứa bể nhé.', 'Recheck 250 times 38 before comparing it with the tank capacity.') }
            ],
            wrongFeedback: q('Con đã tìm tổng số kg nước biển cần cho 250 kg muối trước khi trừ sức chứa của bể chưa?', 'Have you found the total seawater needed for 250 kg of salt before subtracting the tank capacity?'),
            hint: q('1 kg muối cần 38 kg nước biển, vậy 250 kg muối cần bao nhiêu nước biển so với bể 8 000 kg?', 'If 1 kg of salt takes 38 kg of seawater, how much total seawater does 250 kg need compared with 8,000 kg?'),
            explain: q('Thu 250 kg muối cần 250 · 38 = 9 500 kg nước biển. Một bể đầy chỉ chứa 8 000 kg, nên cần cấp thêm ít nhất 9 500 − 8 000 = 1 500 kg nước biển.',
              'Harvesting 250 kg of salt needs 250 × 38 = 9,500 kg of seawater. One full tank holds 8,000 kg, so at least 9,500 − 8,000 = 1,500 kg more is needed.')
          },
          {
            id: 'c8sf-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp bốn bước sau theo đúng thứ tự làm một mẻ muối phơi nước qua nhiều ô.',
              'Put these four steps in the right order for making one batch of solar sea salt across ponds.'),
            figure: { svg: figP5, alt: q('Bốn ô đánh số 1, 2, 3, 4 nối mũi tên, phía trên ô 1 là ô nước biển và trên ô 4 là đống muối trắng.', 'Four boxes numbered 1, 2, 3, 4 linked by arrows, with a seawater pond above box 1 and a salt heap above box 4.') },
            items: [
              { text: q('Dẫn nước biển vào ô đầu cho bay hơi sơ để nước mặn dần lên', 'Run seawater into the first pond to evaporate and start concentrating') },
              { text: q('Chuyển nước sang ô giữa tiếp tục phơi để đá vôi và thạch cao lắng lại', 'Move brine to middle ponds so calcium carbonate and gypsum settle out') },
              { text: q('Dẫn phần nước trong sang ô kết tinh để muối ăn tách thành hạt trắng', 'Send the clearer brine to crystallising ponds so white table salt forms') },
              { text: q('Tháo bỏ nước ót trước khi ô cạn khô rồi cào thu lớp muối ăn', 'Drain off the leftover bittern before drying bare, then rake the table salt') }
            ],
            wrongFeedback: q('Con theo dõi độ đậm tăng dần của nước mặn: chất nào lắng trước, bước nào phải xong trước bước nào?', 'Follow the brine getting stronger: which salt settles first, and which step must finish before the next?'),
            hint: q('Thạch cao cần tách ra trước hay sau khi dẫn nước sang ô lấy muối ăn?', 'Should gypsum be left behind before or after moving brine into the table-salt pond?'),
            explain: q('Nước biển bốc hơi sơ tới khoảng 14 độ Bé trước, rồi sang ô giữa lắng thạch cao tới khoảng 25 độ Bé. Tiếp đó mới sang ô kết tinh thu muối ăn và tháo nước ót gần 30 độ Bé.',
              'Seawater evaporates first to about 14 °Be, then drops gypsum in middle ponds up to about 25 °Be. Only then does it enter crystallising ponds, followed by draining bittern near 30 °Be.')
          },
          mc('c8sf-p6', 'real-world',
            q('Bảng ghi độ đậm (giả sử) đo cuối mỗi ngày ở một ô lắng thạch cao đang phơi nắng. Diêm dân nên dẫn nước sang ô kết tinh muối ăn vào cuối ngày nào?',
              'The table shows end-of-day brine readings (suppose) in a middle gypsum pond under sun. At the end of which day should the salt maker move brine to the table-salt pond?'),
            [
              [q('Cuối ngày 2 (20 độ Bé), chuyển sớm cho nhanh có muối', 'End of day 2 (20 °Be), move early for faster salt'),
                q('Ở 20 độ Bé thạch cao vẫn đang lắng. Chuyển sớm quá thì thạch cao sẽ sang lắng ở ô nào?', 'At 20 °Be gypsum is still settling. If moved too soon, which pond will gypsum settle in?')],
              [q('Cuối ngày 3 (23 độ Bé), gần đủ rồi đi sớm một ngày', 'End of day 3 (23 °Be), nearly ready, go a day early'),
                q('23 độ Bé đã đi qua hết vùng lắng thạch cao (khoảng 14–25 độ Bé) chưa?', 'Has 23 °Be finished the gypsum settling range (about 14–25 °Be) yet?')],
              [q('Cuối ngày 4 (26 độ Bé), lúc này muối ăn sắp ra hạt', 'End of day 4 (26 °Be), as table salt will form soon'),
                q('Qua mốc 25 độ Bé, phần lớn thạch cao đã lắng lại và muối ăn bắt đầu kết tinh.', 'Past 25 °Be, most gypsum has settled out and table salt is ready to crystallise.'), true],
              [q('Cuối ngày 5 (29 độ Bé), cứ chờ thật đậm cho chắc ăn', 'End of day 5 (29 °Be), wait until it gets really strong'),
                q('Đợi tới 29 độ Bé mới chuyển thì phần lớn muối ăn đã kịp kết tinh ở ô nào rồi?', 'By 29 °Be, in which pond has most of the table salt already crystallised?')]
            ],
            q('Vùng lắng thạch cao vào khoảng 14–25 độ Bé nên cuối ngày 4 (26 độ Bé) là đúng lúc chuyển sang ô kết tinh. Chờ tới ngày 5 (29 độ Bé) thì muối ăn đã kết tinh lẫn vào ô thạch cao.',
              'Gypsum settles over about 14–25 °Be, so end of day 4 (26 °Be) is the right moment to transfer. Waiting until day 5 (29 °Be) lets table salt crystallise on top of gypsum.'),
            { svg: figP6, alt: q('Bảng năm cột ghi độ Bé cuối ngày từ ngày 1 đến ngày 5 lần lượt là 16, 20, 23, 26 và 29, kèm câu hỏi chuyển ô ngày nào.', 'Five-column table of daily °Be readings from day 1 to day 5: 16, 20, 23, 26 and 29, asking which day to move brine.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế trên đồng muối. Các con số, ngày giờ và tên người đều là giả sử.', 'Three real-world salt-field situations. All numbers, days and names are made up.'),
        questions: [
          mc('c8sf-a1', 'real-world',
            q('Giả sử hai mẻ muối cùng làm từ nước biển. Mẻ B trắng khô, còn mẻ A hơi có vị đắng và để ngoài trời ẩm mấy hôm đã chảy nước ướt nhẹp. Nguyên nhân nào hợp lí nhất cho mẻ A?',
              'Suppose two salt batches came from seawater. Batch B stays dry and clean, while batch A tastes slightly bitter and turns damp in humid air. What is the likeliest cause for batch A?'),
            [
              [q('Rút nước đậm xuống hố che kín khi trời sắp mưa', 'Storing brine in a covered pit before rain'),
                q('Rút nước đậm xuống hố che mưa giúp bảo vệ nước mặn hay làm muối thêm đắng?', 'Does storing strong brine in a covered pit protect brine, or make salt bitter?')],
              [q('Dùng ô bốc hơi quá rộng và nông dưới nắng gắt', 'Using a wide shallow pond under strong sun'),
                q('Ô rộng nông chỉ làm nước bay hơi nhanh hơn. Nó có tự tạo thêm chất đắng nào không?', 'A wide shallow pond only speeds up evaporation. Can it create bitter compounds?')],
              [q('Tháo bỏ nước ót quá sớm ngay khi nước mới lên 26 độ Bé', 'Draining the bittern too early right when it hits 26 °Be'),
                q('Tháo sớm ở 26 độ Bé chỉ làm thu được ít muối hơn, chứ có làm muối đắng bám thêm vào không?', 'Draining early at 26 °Be only lowers yield, yet would it leave extra bitter salts on the salt?')],
              [q('Phơi quá đậm hoặc tháo nước ót chưa kĩ trước khi thu', 'Drying too far or leaving bittern before harvest'),
                q('Nước ót chứa muối đắng (hợp chất magnesium) vừa có vị đắng vừa rất dễ hút ẩm.', 'Bittern holds magnesium salts that taste bitter and readily absorb moisture.'), true]
            ],
            q('Muốn hạt muối trắng khô và đỡ vị gắt, cần tháo nước ót đi trước khi độ đậm vượt 30 độ Bé. Để sót nước ót làm muối nhanh chảy nước mỗi khi trời nồm ẩm.',
              'Clean, dry salt requires draining bittern before brine passes 30 °Be. Leftover bittern makes the crystals turn wet quickly whenever the air is humid.'),
            { svg: figA1, alt: q('Bên trái là đống muối mẻ A sẫm màu có giọt ẩm và dấu hỏi. Bên phải là đống muối mẻ B trắng khô có dấu tích xanh.', 'On the left a damp grey salt heap for batch A with droplets and a question mark. On the right dry white batch B with a green tick.') }),
          mc('c8sf-a2', 'real-world',
            q('Trời sắp mưa lớn. Giả sử hố chứa có mái che chỉ đủ chỗ cho một ô. Trên đồng có ô 1 (6 độ Bé), ô 2 (17 độ Bé) và ô 3 (24 độ Bé). Nên ưu tiên rút ô nào?',
              'Heavy rain is coming. Suppose the covered pit fits only one pond. The field has pond 1 (6 °Be), pond 2 (17 °Be) and pond 3 (24 °Be). Which pond should be moved into the pit first?'),
            [
              [q('Rút ô 1 (6 độ Bé) vì nước ở đó nhạt nên dễ bị loãng nhất', 'Move pond 1 (6 °Be) since weak brine dilutes fastest'),
                q('Ô 1 mới gần bằng nước biển ban đầu. Nếu bị mưa pha loãng, ô nào tốn nhiều ngày phơi lại nhất?', 'Pond 1 is still close to raw seawater. If rain dilutes it, which pond took the most days to make?')],
              [q('Rút ô 3 (24 độ Bé) vì nước đó đậm nhất, tốn nhiều công phơi', 'Move pond 3 (24 °Be) since it is strongest and took most sun'),
                q('Nước 24 độ Bé đã phơi nhiều ngày và sắp sang ô kết tinh, mất đi sẽ uổng công nhất.', '24 °Be brine took many sunny days and is nearly ready for crystallising, so it is most valuable to save.'), true],
              [q('Rút ô 2 (17 độ Bé) vì ô 3 quá đậm nên mưa không làm nhạt nổi', 'Move pond 2 (17 °Be) since pond 3 is too strong for rain to harm'),
                q('Đổ thêm nước mưa vào nước 24 độ Bé thì độ đậm của nước có bị kéo tụt xuống không?', 'Does adding rainwater to 24 °Be brine pull its strength down?')],
              [q('Chia đều lấy mỗi ô một phần ba đổ chung vào hố chứa', 'Take a third from each pond and mix them in the pit'),
                q('Trộn nước 6 độ Bé với nước 24 độ Bé thì độ đậm của phần nước quý nhất sẽ ra sao?', 'If you mix 6 °Be water with 24 °Be brine, what happens to the strength of your best brine?')]
            ],
            q('Ô 1 còn rất loãng nên dễ lấy nước biển mới phơi lại, còn trộn chung ba ô sẽ kéo tụt độ đậm của nước quý nhất. Ưu tiên cứu ô 3 giữ trọn công phơi nhiều ngày.',
              'Pond 1 is still dilute and easy to replace, while mixing all three ponds would dilute the strongest brine. Saving pond 3 preserves the most solar-drying work.'),
            { svg: figA2, alt: q('Bên trái là ba ô ghi 6, 17 và 24 độ Bé. Bên phải là mây mưa trên một hố chứa có mái che và dấu hỏi.', 'On the left three ponds labelled 6, 17 and 24 °Be. On the right rain clouds over one covered pit with a question mark.') }),
          {
            id: 'c8sf-a3', type: 'open', kind: 'explain',
            prompt: q('Thăm đồng muối giữa trưa nắng gắt, em họ rủ chạy ra ô muối chơi và nếm thử nước ót. Con nhắc em thế nào và giải thích ngắn vì sao người làm muối tháo bỏ nước ót?',
              'Visiting a salt field at hot midday, your cousin wants to run onto the ponds and taste the bittern. What do you tell your cousin, and why do salt makers drain bittern away?'),
            figure: { svg: figA3, alt: q('Biển cảnh báo nắng gắt bị gạch chéo, giọt nước ót bị gạch chéo cấm nếm, bên phải là đống muối sạch và dấu tích xanh.', 'A warning sign with crossed-out midday sun, a crossed-out bittern drop, and on the right clean salt with a green tick.') },
            points: [
              q('Nhắc em không nếm nước ót hay muối chưa rửa vì rất đắng và lẫn tạp chất.', 'Tell your cousin never to taste bittern or raw field salt.'),
              q('Không chạy ra đồng muối giữa trưa nắng gắt vì dễ say nắng và chói mắt.', 'Stay off open salt fields at hot midday to avoid heatstroke and glare.'),
              q('Nước ót chứa muối đắng, dễ hút ẩm nên tháo đi gần 30 độ Bé, không phơi cạn.', 'Bittern holds bitter, moisture-drawing salts, so it is drained near 30 °Be.')
            ],
            model: q('Em ơi, đừng chạy ra đồng muối giữa trưa nắng gắt kẻo say nắng, cũng đừng nếm nước ót hay muối chưa rửa nhé. Nước ót có nhiều muối đắng và dễ hút ẩm nên gần 30 độ Bé người ta tháo bỏ đi, không phơi cạn để muối ăn khỏi đắng.',
              'Hey, don’t run onto the salt ponds in the hot midday sun or taste the bittern and raw salt. Bittern holds bitter magnesium salts that soak up moisture, so salt makers drain it off near 30 °Be instead of drying the pond out.'),
            explain: q('Không tự ra đồng muối giữa trưa nắng gắt và không nếm nước ót giúp con an toàn. Tháo nước ót gần 30 độ Bé giúp muối ăn đỡ đắng, ít hút ẩm và bảo vệ mặt ô.',
              'Staying out of fierce midday sun and not tasting bittern keeps you safe. Draining bittern near 30 °Be keeps table salt less bitter, drier, and protects the pond floor.')
          }
        ],
        mission: q('Ở nhà cùng người lớn, con pha một ít muối ăn vào nước cho tan hết rồi chia làm hai phần bằng nhau: một phần ra đĩa rộng lòng, một phần vào cốc hẹp. Đặt cả hai ở nơi thoáng vài ngày, dán nhãn “không uống, không nếm” và xem bên nào xuất hiện hạt muối trước.',
          'At home with an adult, dissolve a little table salt in water and pour two equal shares: one onto a wide plate, one into a narrow cup. Leave both in a breezy spot for a few days, label them “do not drink or taste”, and see which forms salt grains first.')
      },
      review: {
        cards: [
          { id: 'c8sf-r1', front: q('Vì sao khi phơi nước biển, các chất tan không kết tinh cùng một lúc?', 'Why do dissolved salts in seawater not crystallise all at once during drying?'),
            back: q('Nước bay hơi làm dung dịch đậm dần; mỗi chất có mức bão hoà riêng nên chất nào chạm bão hoà trước sẽ kết tinh trước.', 'Evaporation strengthens the brine; each salt has its own saturation point, so whichever hits it first crystallises first.') },
          { id: 'c8sf-r2', front: q('Theo độ đậm tăng dần trên ruộng muối phơi nước, các chất tách ra theo thứ tự nào?', 'As brine concentrates on solar salt ponds, in what order do the salts separate?'),
            back: q('Đá vôi và thạch cao lắng trước (khoảng 14–25 độ Bé), muối ăn kết tinh sau (khoảng 25–30 độ Bé), muối đắng ở lại trong nước ót.', 'Calcium carbonate and gypsum settle first (about 14–25 °Be), table salt crystallises next (about 25–30 °Be), and bitter magnesium salts stay in bittern.') },
          { id: 'c8sf-r3', front: q('Vì sao người làm muối không phơi ô kết tinh tới khô cạn mà tháo nước ót đi?', 'Why do salt makers drain bittern instead of drying the crystallising pond completely?'),
            back: q('Nước ót giàu muối đắng (hợp chất magnesium) dễ hút ẩm; phơi cạn làm muối ăn bị đắng, nhanh ẩm và hỏng mặt ô.', 'Bittern is rich in bitter, moisture-absorbing magnesium salts; drying out makes table salt bitter, damp, and damages the pond floor.') },
          { id: 'c8sf-r4', front: q('Vì sao ô bốc hơi trên ruộng muối thường làm rộng và nông?', 'Why are evaporation ponds on a salt field made wide and shallow?'),
            back: q('Mặt thoáng lớn giúp nước bay hơi nhanh hơn nhiều so với chứa cùng lượng nước trong ô hẹp và sâu.', 'A large exposed surface lets water evaporate much faster than holding the same volume in a narrow, deep pond.') },
          { id: 'c8sf-r5', front: q('Khi trời sắp mưa và ngay sau mưa rào, diêm dân xử lí nước mặn thế nào?', 'How do salt makers handle strong brine before rain and right after a shower?'),
            back: q('Sắp mưa thì rút nước đậm xuống hố sâu và che kín; mưa xong thì gạn sớm lớp nước mưa nhạt mỏng nổi trên mặt.', 'Before rain, move strong brine into deep covered pits; after rain, quickly skim off the thin freshwater layer floating on top.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
