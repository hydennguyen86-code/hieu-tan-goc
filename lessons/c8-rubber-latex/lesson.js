/* Lesson: c8-rubber-latex — Mủ cao su: sao vài giọt ammonia giữ mủ lỏng, còn chút acid làm mủ đông thành khối? /
 * Rubber latex: why does a little ammonia keep it liquid while a little acid sets it into a block?:
 * mủ cao su (latex) chảy ra khi thợ cạo một đường mỏng trên vỏ cây cao su từ khuya tới sáng sớm,
 * có nhiều ở Đông Nam Bộ và Tây Nguyên; mủ trắng như sữa, khoảng 30–35% là cao su, phần lớn còn
 * lại là nước (khoảng 60–66%), thêm chút protein, đường, muối khoáng; cao su không tan trong nước
 * mà là vô số hạt rất nhỏ lơ lửng; mỗi hạt có lớp vỏ protein và chất béo mang điện tích âm nên các
 * hạt đẩy nhau, không dính lại; mủ tươi có pH khoảng 6,5–7, để vài giờ vi khuẩn ăn đường và protein
 * sinh ra acid, ion H⁺ làm mất dần điện tích âm trên vỏ hạt khiến hạt hết đẩy nhau, dính thành mạng
 * lưới và tự đông (không phải do khô nước); để giữ mủ lỏng chở về nhà máy, cần thùng sạch không
 * dính mủ đông cũ và pha rất ít dung dịch ammonia (NH₃) vào thùng trước khi đổ mủ — ammonia là base
 * trung hoà acid mới sinh, giữ pH cao và kìm vi khuẩn (pha trễ khi mủ đã đông thì base không tách
 * hạt lỏng lại); ở nhà máy, thợ khuấy đều acid loãng (formic hoặc acetic acid 1–3%) vừa đủ kéo pH
 * xuống khoảng 5 để đánh đông thành khối trắng dẻo tách khỏi nước trong, để yên trên 6 giờ rồi cán
 * mỏng ép nước, rửa và sấy thành cao su tờ; mủ đông là hạt cao su dính vào nhau (vẫn là cao su),
 * còn trung hoà acid bằng ammonia là phản ứng hoá học; dùng acid vừa đủ để tránh tốn và tránh nước
 * thải chua (pH khoảng 5) phải xử lí trước khi xả; an toàn ammonia và acid gây bỏng da, hại mắt
 * (bài mở rộng của phần Acid, base và thang pH, KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Adhikari và cộng sự 2023, Malaysian Journal of Chemistry,
 *   https://psasir.upm.edu.my/id/eprint/108669/1/Mini%20review%20on%20the%20preservatives%20for%20Natural%20Rubber%20Latex%20%28NRL%29.pdf [trích]:
 *   mủ tự đông sau 3–5 giờ; hạt cao su mang điện tích âm đẩy nhau; vi khuẩn sinh acid, ion H⁺ làm
 *   mất điện tích âm, hạt dính lại; ammonia kìm vi khuẩn và trung hoà acid.
 * - Kędzia và cộng sự 2022, IntechOpen,
 *   https://www.intechopen.com/chapters/84649 [trích]:
 *   mủ tươi 30–35% cao su, khoảng 60–66% nước, pH 6–7, đông trong vài giờ.
 * - Tập đoàn Công nghiệp Cao su Việt Nam, TCCS 111:2016,
 *   https://vnrubbergroup.com/media/chuyennganh/TCCS-110-2016-Quy%20trinh%20quan%20ly%20thu%20gom%20bao%20quan%20van%20chuyen%20va%20nghiem%20thu%20nguyen%20lieu%20mu%20cao%20su.pdf [trích]:
 *   thùng sạch, không dính mủ đông; cho NH₃ vào thùng trước khi đổ mủ; mủ làm cao su tờ có pH trên
 *   6,5 tới 8; chỉ chống đông khi mủ còn lỏng.
 * - Cao su Lộc Ninh,
 *   https://news.vrg.vn/sang-kien-moi-mo-hinh-hay/quy-trinh-san-xuat-mu-to-cua-cong-ty-cao-su-loc-ninh/ [trích]:
 *   formic acid pha loãng 1–3%, khuấy đều, để đông trên 6 giờ và dưới 24 giờ.
 * - Sở Khoa học và Công nghệ Cần Thơ 2023,
 *   https://sokhcn.cantho.gov.vn/default.aspx?nid=24004&pid=57 [trích]:
 *   đánh đông bằng acid làm nước thải có pH khoảng 4,98–5,24; mủ đông tốt khi pH 5,5.
 * - Đại học Nông nghiệp Kerala,
 *   https://agritech.kau.in/index.php/node/442 [trích]:
 *   acid phải pha loãng, trộn kĩ; cán, rửa rồi sấy.
 *
 * Lưu ý số liệu và phạm vi: ngâm mát làm vi khuẩn sinh sôi chậm, tấm cao su còn nước thì trắng đục
 * và sữa tươi lợn cợn khi gặp giấm là kiến thức chung. Không dùng các thuật ngữ ngoài lớp 8. Mọi
 * tình huống và số liệu trong câu hỏi (hai chén đậy kín, thùng pha nhiều ammonia, ba mốc pH 6,8–6,1–5,2,
 * mẻ 120 kg mủ 30% cán còn 45 kg, bảng bốn thùng lúc 7 giờ chở 5 giờ, nhà cạo xa, xưởng định đổ gấp
 * ba acid) cùng các ca trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-rubber-latex/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, cupLatex = D.cupLatex, treeTap = D.treeTap,
    dropper = D.dropper, particles = D.particles, rubberSheet = D.rubberSheet, litmus = D.litmus,
    checkMark = D.checkMark, crossMark = D.crossMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    LINE = '#334155', SURF = '#0284c7', MIST = '#e0f2fe', WATER = '#bae6fd', SLATE = '#64748b',
    AMBER = '#d97706', ORANGE = '#ea580c', LATEX = '#fffbeb', BARK = '#78350f', CURD = '#f8fafc';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m³|m²|cm|m|g|kg|%|°C|giây|phút|giờ|ngày|tuần|tháng|năm|lần|thùng|tấm|cốc|thìa)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (m³|m²|cm|m|g|kg|%|°C|seconds?|minutes?|hours?|days?|weeks?|months?|years?|times?|tanks?|buckets?|sheets?|cups?|spoons?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: fresh cup left on rubber tree -> ? ---------- */
  var figHook = card(
    rect(24, 34, 152, 122, '#ffffff', SLATE, 2.2, 10) +
    treeTap(86, 148, 44, 104) +
    go(186, 95, 224, 95, AMBER, 5) +
    rect(236, 34, 140, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(306, 108, '?', RED, 36) +
    lab(100, 198, 'để tới chiều', 'left till dusk', BLUE) +
    lab(300, 198, 'mủ sẽ ra sao?', 'what happens?', RED),
    240
  );

  /* ---------- learning chain 1 (BEFORE c1): tap & 30-35% rubber -> negative particles repel -> bacteria & H+ -> ammonia base ---------- */
  /* Composition bar drawn to scale: 33 px rubber (inside 30-35%) + 67 px water & extras = 100 px total */
  var figTapComp = card(
    treeTap(90, 152, 46, 114) +
    path('M200,20 V162', '#cbd5e1', 2) +
    rect(256, 44, 88, 67, WATER, SURF, 2, 6, ' class="water-bar"') +
    rect(256, 111, 88, 33, LATEX, AMBER, 2, 6, ' class="rubber-bar"') +
    lab(100, 198, 'cạo từ khuya', 'tap before dawn', BARK) +
    lab(300, 198, '30–35% cao su', '30–35% rubber', BLUE),
    240
  );

  var figNegRepel = card(
    cupLatex(98, 148, 86, 74, { state: 'liquid' }) +
    go(152, 108, 196, 108, SURF, 4.5) +
    particles(288, 96, 62, 'repel') +
    lab(200, 198, 'hạt mang điện âm đẩy nhau', 'negative particles repel', BLUE),
    240
  );

  var figAcidClump = card(
    particles(84, 96, 52, 'repel') +
    same(192, 66, 'H⁺', RED, 22) +
    go(154, 104, 226, 104, RED, 5) +
    particles(306, 96, 56, 'network') +
    lab(200, 198, 'acid tăng → hạt dính nhau', 'acid rises → mesh forms', RED),
    240
  );

  var figAmmoniaKeep = card(
    dropper(96, 22, BLUE) +
    cupLatex(96, 152, 86, 68, { state: 'liquid' }) +
    same(188, 66, 'NH₃', BLUE, 22) +
    go(156, 104, 220, 104, BLUE, 5) +
    particles(304, 96, 56, 'repel') +
    lab(200, 198, 'base trung hoà → giữ lỏng', 'base neutralises → liquid', BLUE),
    240
  );

  /* ---------- learning chain 2 (BEFORE c2): clean bucket + early ammonia -> dilute 1-3% acid to pH 5 -> physical clumping vs chemical neutralisation ---------- */
  var figCleanTank = card(
    dropper(98, 22, BLUE) +
    cupLatex(98, 152, 88, 68, { state: 'liquid', handle: true }) +
    checkMark(164, 48) +
    path('M200,20 V162', '#cbd5e1', 2) +
    cupLatex(302, 152, 88, 68, { state: 'lumpy', dirty: true, handle: true }) +
    crossMark(364, 48, 8) +
    lab(100, 198, 'sạch, pha sớm', 'clean, early', GREEN) +
    lab(300, 198, 'dính mủ cũ', 'old crust', RED),
    240
  );

  var figAddAcid = card(
    dropper(76, 22, RED) +
    path('M132,26 L106,118', SLATE, 3.6, ' stroke-linecap="round"') +
    cupLatex(98, 152, 86, 68, { state: 'liquid' }) +
    same(192, 66, 'pH 5', RED, 22) +
    go(156, 104, 224, 104, RED, 5) +
    cupLatex(306, 152, 92, 74, { state: 'clump' }) +
    lab(200, 198, 'khuấy acid 1–3% → kết khối', 'stir 1–3% acid → block', RED),
    240
  );

  var figNeutralChem = card(
    particles(100, 96, 54, 'network') +
    path('M200,20 V162', '#cbd5e1', 2) +
    same(254, 96, 'H⁺', RED, 22) +
    same(296, 96, '+', SLATE, 22) +
    same(344, 96, 'OH⁻', BLUE, 22) +
    lab(100, 198, 'vẫn là cao su', 'still rubber', INK) +
    lab(300, 198, 'trung hoà', 'neutralises', BLUE),
    240
  );

  /* ---------- learning chain 3 (AFTER c2): rest >6h & roll thin -> wash & dry -> treat acid waste -> add ammonia while liquid ---------- */
  var figSheetRoll = card(
    rect(36, 70, 96, 56, CURD, SLATE, 2.2, 8) +
    dot(194, 72, 20, '#cbd5e1', LINE) +
    dot(194, 124, 20, '#cbd5e1', LINE) +
    dot(186, 154, 4, WATER, SURF) +
    dot(204, 158, 4, WATER, SURF) +
    rubberSheet(246, 86, 120, 24, { dry: false, ribs: true }) +
    lab(200, 198, 'để trên 6 giờ → cán mỏng', 'rest over 6 h → roll thin', BLUE),
    240
  );

  var figWashDry = card(
    rubberSheet(36, 72, 126, 46, { wetCore: true }) +
    dot(70, 48, 4.5, WATER, SURF) +
    dot(100, 42, 4.5, WATER, SURF) +
    dot(130, 48, 4.5, WATER, SURF) +
    go(174, 95, 224, 95, AMBER, 5) +
    rubberSheet(238, 72, 126, 46, { dry: true, ribs: true }) +
    path('M272,60 Q266,46 274,34 M302,58 Q296,44 304,32 M332,60 Q326,46 334,34', ORANGE, 2.4, ' stroke-linecap="round"') +
    lab(100, 198, 'rửa, còn đục', 'wash, cloudy', SURF) +
    lab(300, 198, 'sấy khô trong', 'dry and clear', AMBER),
    240
  );

  var figAcidWaste = card(
    cupLatex(98, 150, 88, 66, { state: 'clump' }) +
    litmus(148, 74, 14, 44, RED) +
    go(178, 108, 222, 108, GREEN, 5) +
    rect(236, 76, 136, 74, MIST, GREEN, 2.4, 8) +
    dropper(304, 22, BLUE) +
    checkMark(346, 48) +
    lab(100, 198, 'thải còn chua', 'acidic waste', RED) +
    lab(300, 198, 'xử lí rồi xả', 'treat first', GREEN),
    240
  );

  var figEarlyOnly = card(
    dropper(96, 22, BLUE) +
    cupLatex(96, 152, 86, 68, { state: 'liquid', handle: true }) +
    checkMark(162, 50) +
    path('M200,20 V162', '#cbd5e1', 2) +
    dropper(298, 22, BLUE) +
    cupLatex(298, 152, 86, 68, { state: 'lumpy', handle: true }) +
    crossMark(362, 50, 8) +
    lab(100, 198, 'pha lúc lỏng', 'add while fluid', GREEN) +
    lab(300, 198, 'lợn cợn: trễ', 'lumpy: too late', RED),
    240
  );

  /* ---------- summary diagram ---------- */
  var figSummary = card(
    cupLatex(62, 118, 66, 56, { state: 'liquid' }) +
    go(106, 86, 140, 86, BLUE, 5) +
    particles(200, 74, 44, 'repel') +
    go(258, 86, 292, 86, RED, 5) +
    cupLatex(338, 118, 66, 56, { state: 'clump' }) +
    path('M20,138 H380', '#cbd5e1', 2) +
    path('M200,146 V268', '#cbd5e1', 2) +
    lab(100, 176, 'điện âm đẩy', 'neg. repel', BLUE) +
    lab(300, 176, 'base giữ lỏng', 'base: liquid', GREEN) +
    lab(100, 234, 'acid kết khối', 'acid sets block', RED) +
    lab(300, 234, 'cán, rửa, sấy', 'roll, wash, dry', AMBER),
    276
  );

  /* ---------- question figures (NO answers shown, neutral frames!) ---------- */
  var figC1 = card(
    rect(14, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    same(70, 62, 'A', BLUE, 22) +
    cupLatex(70, 142, 68, 56, { state: 'liquid', lid: true }) +
    rect(144, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    same(200, 62, 'B', RED, 22) +
    cupLatex(200, 142, 68, 56, { state: 'clump', lid: true }) +
    rect(274, 34, 112, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'đậy kín: sao B đông?', 'sealed: why did B set?', BLUE),
    244
  );

  var figC2 = card(
    rect(14, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    dropper(70, 40, RED) +
    cupLatex(70, 144, 68, 52, { state: 'liquid' }) +
    rect(144, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    same(200, 64, 'NH₃', BLUE, 22) +
    cupLatex(200, 144, 72, 58, { state: 'liquid' }) +
    rect(274, 34, 112, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'đủ acid cũ, sao chưa đông?', 'usual acid, still liquid?', RED),
    244
  );

  var figP1 = card(
    rect(12, 22, 104, 136, '#ffffff', SLATE, 2.2, 10) +
    lab(64, 48, 'pH 6,8', 'pH 6.8', BLUE) +
    cupLatex(64, 148, 56, 46, { state: 'liquid' }) +
    go(120, 96, 142, 96, SLATE, 3.5) +
    rect(148, 22, 104, 136, '#ffffff', SLATE, 2.2, 10) +
    lab(200, 48, 'pH 6,1', 'pH 6.1', AMBER) +
    cupLatex(200, 148, 56, 46, { state: 'lumpy' }) +
    go(256, 96, 278, 96, SLATE, 3.5) +
    rect(284, 22, 104, 136, '#ffffff', SLATE, 2.2, 10) +
    lab(336, 48, 'pH 5,2', 'pH 5.2', RED) +
    cupLatex(336, 148, 56, 46, { state: 'clump' }) +
    lab(200, 198, 'pH giảm dần: gì đang tăng?', 'pH falling: what rises?', BLUE),
    244
  );

  var figP2 = card(
    rect(14, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    cupLatex(70, 142, 68, 60, { state: 'liquid', lid: true }) +
    rect(144, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    cupLatex(200, 142, 68, 60, { state: 'clump', lid: true }) +
    rect(274, 34, 112, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'bạn Tí nhầm ở chỗ nào?', 'where is Ti wrong?', RED),
    244
  );

  var figP3 = card(
    rect(14, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    cupLatex(70, 142, 72, 62, { state: 'clump' }) +
    rect(144, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    dropper(200, 42, BLUE) +
    cupLatex(200, 144, 68, 52, { state: 'clump' }) +
    rect(274, 34, 112, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'đông rồi mới rót base?', 'add base after setting?', BLUE),
    244
  );

  var figP4 = card(
    rect(14, 24, 82, 118, '#f8fafc', SLATE, 2, 12) +
    cupLatex(55, 128, 56, 56, { state: 'liquid', handle: true }) +
    rect(106, 18, 280, 56, MIST, SURF, 2, 10) +
    lab(246, 41, '120 kg · 30% cao su', '120 kg · 30% rubber', BLUE) +
    rect(106, 86, 280, 56, '#f1f5f9', SLATE, 2, 10) +
    lab(246, 109, 'cán thành 45 kg tấm', 'rolled: 45 kg sheets', INK) +
    lab(200, 188, 'Cần sấy bay ? kg nước', 'Dry off ? kg of water', RED),
    232
  );

  var figP5 = card(
    cupLatex(44, 58, 36, 30, { state: 'liquid' }) +
    rubberSheet(328, 30, 56, 24, { dry: true, ribs: true }) +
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
    lab(200, 26, 'Bốn thùng mủ lúc 7 giờ', 'Four tanks at 7 am', BLUE) +

    rect(8, 60, 40, 104, MIST, SLATE, 2, 8, ' class="tank-row"') + same(28, 120, 'A', INK, 22) +
    rect(54, 60, 338, 104, '#ffffff', SLATE, 2, 8) +
    lab(223, 83, 'pH 5,3 · thành sạch', 'pH 5.3 · clean wall', INK) +
    lab(223, 132, 'mủ lúc này: lỏng', 'latex now: liquid', SLATE) +

    rect(8, 170, 40, 104, MIST, SLATE, 2, 8, ' class="tank-row"') + same(28, 230, 'B', INK, 22) +
    rect(54, 170, 338, 104, '#ffffff', SLATE, 2, 8) +
    lab(223, 193, 'pH 8,0 · thành sạch', 'pH 8.0 · clean wall', INK) +
    lab(223, 242, 'mủ lúc này: lỏng', 'latex now: liquid', SLATE) +

    rect(8, 280, 40, 104, MIST, SLATE, 2, 8, ' class="tank-row"') + same(28, 340, 'C', INK, 22) +
    rect(54, 280, 338, 104, '#ffffff', SLATE, 2, 8) +
    lab(223, 303, 'pH 8,0 · dính mủ cũ', 'pH 8.0 · old curds', INK) +
    lab(223, 352, 'mủ lúc này: lợn cợn', 'latex now: lumpy', SLATE) +

    rect(8, 390, 40, 104, MIST, SLATE, 2, 8, ' class="tank-row"') + same(28, 450, 'D', INK, 22) +
    rect(54, 390, 338, 104, '#ffffff', SLATE, 2, 8) +
    lab(223, 413, 'pH 6,6 · dính mủ cũ', 'pH 6.6 · old curds', INK) +
    lab(223, 462, 'mủ lúc này: lỏng', 'latex now: liquid', SLATE) +

    lab(200, 520, 'Thùng nào dễ lỏng nhất?', 'Which stays liquid best?', RED),
    560
  );

  var figA1 = card(
    rect(22, 36, 156, 118, '#ffffff', SLATE, 2.2, 10) +
    rect(40, 88, 76, 34, '#e2e8f0', LINE, 2, 4) +
    rect(116, 98, 42, 24, '#bae6fd', LINE, 2, 4) +
    dot(64, 128, 10, '#334155', INK) +
    dot(134, 128, 10, '#334155', INK) +
    cupLatex(78, 88, 40, 32, { state: 'liquid' }) +
    go(190, 95, 234, 95, BLUE, 5) +
    rect(246, 36, 132, 118, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(312, 108, '?', RED, 36) +
    lab(200, 198, 'chở xa hay đông: làm gì?', 'long haul sets: what now?', BLUE),
    244
  );

  var figA2 = card(
    rect(22, 36, 156, 118, '#ffffff', SLATE, 2.2, 10) +
    dropper(56, 44, RED) +
    dropper(100, 44, RED) +
    dropper(144, 44, RED) +
    rect(42, 104, 116, 40, LATEX, LINE, 2, 6) +
    go(190, 95, 234, 95, RED, 5) +
    rect(246, 36, 132, 118, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(312, 108, '?', RED, 36) +
    lab(200, 198, 'định đổ gấp ba: nên sao?', 'triple acid: what to do?', RED),
    244
  );

  /* Neutral figure for a3: liquid latex cup, set rubber block cup, and neutral ? (NO answer shown!) */
  var figA3 = card(
    rect(14, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    cupLatex(70, 140, 72, 62, { state: 'liquid' }) +
    rect(144, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    cupLatex(200, 140, 72, 62, { state: 'clump' }) +
    rect(274, 34, 112, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'cùng thêm chất: sao khác?', 'both add liquids: why?', RED),
    244
  );

  var altNegRepel = q('Cốc mủ cao su trắng mịn phóng to bên phải thành năm hạt cao su mang dấu trừ tách xa nhau và đẩy nhau ra.',
    'A cup of smooth white latex zooms in on the right to five negatively charged rubber particles spaced apart and repelling each other.');
  var altAcidClump = q('Bên trái là các hạt cao su mang điện âm tách rời; qua mũi tên đỏ có ion H⁺ sang phải, hạt mất điện âm và dính thành mạng lưới trong nước trong.',
    'On the left, negative rubber particles stay apart; across a red H⁺ arrow to the right, they lose charge and link into a mesh in clear water.');
  var altAmmoniaKeep = q('Ống nhỏ giọt xanh nhỏ dung dịch NH₃ vào thùng mủ lỏng; qua mũi tên xanh sang phải, các hạt cao su vẫn mang điện âm đẩy nhau và giữ lỏng.',
    'A blue dropper adds NH₃ solution into liquid latex; across a blue arrow to the right, rubber particles keep negative charges and stay liquid.');
  var altAddAcid = q('Đũa khuấy đều giọt acid loãng vào thùng mủ, kéo pH xuống 5 khiến bên phải kết thành khối trắng tách khỏi phần nước trong.',
    'A rod stirs dilute acid into liquid latex, lowering pH to 5 so the right bucket forms a white rubber block in clear water.');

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
    id: 'c8-rubber-latex',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng hoá học lớp 8. Làm sao giữ mủ cao su lỏng dọc đường rồi đánh đông ở xưởng?',
      'Grade 8 chemistry extension. How do workers keep rubber latex liquid on the road, then set it later?'),
    terms: [
      q('mủ cao su', 'rubber latex'),
      q('cạo mủ', 'rubber tapping'),
      q('đánh đông mủ', 'coagulating latex'),
      q('dung dịch ammonia', 'ammonia solution'),
      q('cao su tờ', 'sheet rubber')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VTV24', verified: '2026-12-30', title: q('Nhọc nhằn nghề cạo mủ cao su', 'The hard work of tapping rubber (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=tguIL34zj_c' },
      { kind: 'video', lang: 'en', source: 'WildFilmsIndia', verified: '2026-12-30', title: q('Từ cạo mủ tới tấm cao su (tiếng Anh)', 'Process of rubber tapping to sheet making'), url: 'https://www.youtube.com/watch?v=cOmo0ybReW8' }
    ],
    steps: {
      hook: {
        scenario: q('Ở Đông Nam Bộ và Tây Nguyên, thợ cạo một đường mỏng trên vỏ cây cao su từ khuya tới sáng sớm để hứng dòng mủ trắng như sữa vào chén. Giả sử một chén mủ tươi không pha gì bị quên ngay trên cây.',
          'In Vietnam’s Southeast and Central Highlands, workers tap a thin groove in rubber bark from before dawn to morning, catching milky latex in a cup. Suppose one plain cup is left on the tree.'),
        prompt: q('Theo con, để chén mủ tươi ấy tới chiều thì mủ trong chén sẽ ra sao?',
          'If that fresh cup of latex sits until evening, what do you guess happens to it?'),
        figure: { svg: figHook, alt: q('Thân cây cao su có đường cạo chảy mủ vào chén để tới chiều, mũi tên chỉ sang ô dấu hỏi xem mủ ra sao.',
          'A tapped rubber trunk dripping latex into a cup left till evening points to a question mark box asking what happens.') },
        options: [
          { text: q('Vẫn lỏng đều như sữa tươi, chỉ nguội đi một chút', 'Stays smooth and liquid like milk, only a bit cooler') },
          { text: q('Tự đông thành cục trắng dẻo tách khỏi phần nước', 'Sets on its own into a soft white lump in watery liquid') },
          { text: q('Bay hơi cạn sạch hết, không còn sót gì dưới đáy chén', 'Evaporates away completely, leaving the cup totally empty') }
        ],
        answer: 1,
        reveal: q('Chén mủ quên trên cây sẽ **tự đông thành cục trắng dẻo**, tách khỏi phần nước trong. Nếu đông sớm, thợ không chở mủ lỏng về nhà máy được. Sao chỉ vài giọt ammonia lại giữ mủ lỏng, còn chút acid ở nhà máy lại làm mủ đông thành khối?',
          'A cup left on the tree **sets into a soft white lump** beside clear liquid. If latex sets too early, workers cannot haul it liquid to the factory. Why does a little ammonia keep it liquid, while a little acid sets it into a block?')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều là mô hình giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cases in Game 1 are made-up models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'c8-rubber-latex/lab',
        tasks: [
          { id: 'c8cs-t1', auto: true, text: q('Mở Làm thế thì mủ ra sao? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What happens to the latex? Get 4 cases right on the first guess.') },
          { id: 'c8cs-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell you? Get 4 cases right on the first guess.') },
          { id: 'c8cs-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những thay đổi nào giữ mủ lỏng lâu hơn, làm đông nhanh hơn, hay gần như không đổi?', 'Answer for yourself, then tick: in Game 1, which changes kept latex liquid longer, set it faster, or changed almost nothing?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Mủ cao su là gì, và sao để vài giờ tự đông?', 'What is rubber latex, and why does it set in hours?'),
            items: [
              { svg: figTapComp, alt: q('Bên trái là thân cây cao su có đường cạo chảy mủ vào chén; bên phải là cột tỉ lệ cho thấy khoảng 30–35% là cao su và phần lớn còn lại là nước.', 'On the left, a tapped rubber tree drips latex into a cup; on the right, a bar shows roughly 30–35% rubber and mostly water.'),
                text: q('Thợ cạo vỏ cây từ khuya tới sáng; mủ gồm 30–35% cao su, phần lớn còn lại là nước.', 'Workers tap bark before dawn; fresh latex is 30–35% rubber, and most of the rest is water.') },
              { svg: figNegRepel, alt: altNegRepel,
                text: q('Cao su không tan như đường mà là vô số hạt nhỏ có vỏ protein, chất béo mang điện âm đẩy nhau.', 'Rubber does not dissolve like sugar; tiny suspended particles with protein and lipid coats carry negative charge and repel.') },
              { svg: figAcidClump, alt: altAcidClump,
                text: q('Mủ tươi có pH 6,5–7; để vài giờ, vi khuẩn sinh acid, ion H⁺ làm mất điện âm nên hạt dính nhau.', 'Fresh latex has pH 6.5–7; in hours, bacteria make acid, and H⁺ ions cancel negative charge so particles link up.') },
              { svg: figAmmoniaKeep, alt: altAmmoniaKeep,
                text: q('Dung dịch ammonia (NH₃) là base, giúp trung hoà acid mới sinh, giữ pH cao và kìm vi khuẩn.', 'Ammonia solution (NH₃) is a base that neutralises newly formed acid, keeps pH high, and slows bacteria.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8cs-c1', 'explain',
              q('Giả sử hai chén mủ tươi như nhau, đều đậy kín nắp nên không bay hơi; chén A pha chút ammonia, chén B không. Tới chiều B đông, A vẫn lỏng. Vì sao?',
                'Suppose two equal cups of fresh latex are sealed tight so nothing evaporates; cup A has a little ammonia, cup B has none. By evening, B sets while A stays liquid. Why?'),
              [
                [q('Nước trong chén B thấm qua thành chén khô đi nên mủ đóng thành khối', 'Water in cup B leaked through the cup wall and dried into a solid'),
                  q('Cả hai chén giống hệt nhau và đều đậy kín nắp; nếu thấm qua chén thì chén A có khô theo không?', 'Both cups are identical and sealed tight; if water leaked through the walls, wouldn’t cup A dry too?')],
                [q('Ammonia hoà tan các hạt cao su trong chén A giống như đường tan nước', 'Ammonia dissolved the rubber particles in cup A just like sugar'),
                  q('Cao su có tan được trong nước hay dung dịch ammonia như đường không, hay hạt cao su vẫn đang lơ lửng?', 'Does rubber dissolve in water or ammonia like sugar, or do the rubber particles stay suspended?')],
                [q('Chén B sinh acid hạ pH làm hạt dính nhau, chén A có base ngăn', 'Cup B made acid that let particles link; cup A’s base stopped it'),
                  q('Vi khuẩn ở chén B sinh acid làm hạt mất điện âm nên dính lại, còn ammonia ở chén A trung hoà acid giữ mủ lỏng.', 'Bacteria in cup B made acid removing charge so particles linked, while ammonia in cup A neutralised acid to keep it liquid.'), true],
                [q('Chén A ấm lên vì có ammonia nên mủ chảy lỏng lâu hơn chén B', 'Cup A warmed up from ammonia, so its latex stayed melted'),
                  q('Để mủ ấm lên thì vi khuẩn sinh sôi nhanh hơn hay chậm hơn? Mủ lỏng nhờ nhiệt ấm hay nhờ hạt đẩy nhau?', 'Does warming latex slow bacteria down or speed them up? Does heat or particle repulsion keep latex liquid?')]
              ],
              q('Cả hai chén đều đậy kín nên mủ đông không phải do khô nước. Ở chén B, vi khuẩn sinh acid làm hạ pH và làm mất điện âm khiến hạt cao su dính lại; ở chén A, ammonia là base trung hoà acid và kìm vi khuẩn.',
                'Both cups stayed sealed, so drying did not cause setting. In cup B, bacterial acid dropped pH and removed negative charge so particles stuck; in cup A, basic ammonia neutralised acid and slowed bacteria.'),
              { svg: figC1, alt: q('Ba khung trung tính: chén A đậy kín có mủ lỏng, chén B đậy kín có khối mủ đông tách nước và ô dấu hỏi.', 'Three neutral frames: sealed cup A still liquid, sealed cup B set into a block in clear water, and a question mark box.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Cao su tan trong mủ như đường tan trong nước?” Không. Hạt cao su không tan mà lơ lửng nhờ vỏ mang điện âm đẩy nhau.', '“Does rubber dissolve in latex like sugar in water?” No. Insoluble rubber particles stay suspended because their negative coats repel.') },
          {
            type: 'chain',
            title: q('Giữ mủ lỏng để chở và đánh đông có chủ ý ở nhà máy', 'Keeping latex liquid for haulage and setting it at the factory'),
            items: [
              { svg: figCleanTank, alt: q('Bên trái là thùng sạch pha sẵn chút ammonia từ đầu có dấu tích xanh; bên phải là thùng dính mủ đông cũ làm mủ lợn cợn có dấu chéo đỏ.', 'On the left, a clean bucket with early ammonia has a green tick; on the right, an old crusted bucket turning lumpy has a red cross.'),
                text: q('Muốn giữ lỏng để chở về nhà máy, cần thùng sạch không dính mủ cũ và pha chút ammonia từ trước.', 'To keep latex liquid for haulage, use clean buckets free of old crust and add a little ammonia beforehand.') },
              { svg: figAddAcid, alt: altAddAcid,
                text: q('Ở nhà máy, thợ khuấy đều formic hay acetic acid loãng 1–3% kéo pH xuống khoảng 5 để đánh đông.', 'At the factory, workers stir dilute 1–3% formic or acetic acid evenly to bring pH near 5 and set the latex.') },
              { svg: figNeutralChem, alt: q('Bên trái là mạng hạt cao su dính lại nhưng vẫn là cao su; bên phải là ion H⁺ gặp OH⁻ biểu thị phản ứng trung hoà.', 'On the left, linked rubber particles remain rubber; on the right, H⁺ meeting OH⁻ illustrates the chemical neutralisation reaction.'),
                text: q('Mủ đông chỉ là hạt dính nhau, vẫn là cao su; ammonia gặp acid là phản ứng trung hoà.', 'Setting only sticks particles together—rubber stays rubber—while ammonia meeting acid is a chemical neutralisation reaction.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8cs-c2', 'explain',
              q('Giả sử một thùng mủ chở tới nhà máy đã pha hơi nhiều ammonia; thợ rót đúng lượng acid mọi hôm mà mủ chưa chịu đông. Vì sao?',
                'Suppose a latex tank arriving at the factory had extra ammonia added; workers pour in the usual acid dose, yet the latex will not set. Why?'),
              [
                [q('Một phần acid bị base trung hoà trước nên pH chưa hạ đủ mức', 'Extra base neutralised part of the acid, so pH stayed too high'),
                  q('Ammonia dư phản ứng trung hoà bớt acid vừa rót vào, khiến pH chưa tụt xuống khoảng 5 để hạt cao su kết lại.', 'Excess ammonia neutralised part of the added acid, keeping pH from dropping near 5 where particles clump.'), true],
                [q('Ammonia đã biến toàn bộ cao su thành chất mới không thể đông lại', 'Ammonia turned all the rubber into a new substance that cannot set'),
                  q('Ammonia chỉ trung hoà acid và giữ pH cao chứ có biến đổi hạt cao su thành chất khác không?', 'Ammonia only neutralises acid and keeps pH high; does it change rubber particles into another substance?')],
                [q('Acid rót vào bị nước trong thùng làm mất hẳn tính acid ngay', 'Water in the tank immediately destroyed all the acid poured in'),
                  q('Mọi hôm thùng mủ cũng chứa phần lớn là nước mà cùng lượng acid ấy vẫn đánh đông được. Hôm nay khác ở đâu?', 'Usual tanks are mostly water too, yet that same acid dose sets them fine. What is different today?')],
                [q('Thùng mủ bị xóc nhiều dọc đường nên các hạt không dính được', 'Bumpy road travel shook the particles so they could not stick'),
                  q('Khi mủ bị xóc mạnh dọc đường không có chất chống đông thì mủ dễ lỏng hơn hay dễ vón hơn?', 'When untreated latex is shaken along a bumpy road, does it stay more liquid or clump more easily?')]
              ],
              q('Dung dịch ammonia là base nên phản ứng trung hoà với acid rót vào trước. Vì thùng pha hơi nhiều ammonia, lượng acid mọi hôm không đủ kéo pH xuống khoảng 5 để đánh đông.',
                'Basic ammonia neutralises the added acid first. With extra ammonia in the tank, the usual acid dose is not enough to pull pH down near 5 for coagulation.'),
              { svg: figC2, alt: q('Ba khung trung tính: nhỏ lượng acid thường dùng vào thùng mủ, thùng mủ có nhiều NH₃ vẫn còn lỏng và ô dấu hỏi.', 'Three neutral frames: adding usual acid to a tank, the tank with extra NH₃ still liquid, and a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Làm cao su tờ, xử lí nước thải và lúc nào chống đông kịp', 'Making sheet rubber, treating wastewater, and timing preservation'),
            items: [
              { svg: figSheetRoll, alt: q('Khối mủ trắng dày bên trái đi qua cặp trục cán ép nước thành tấm cao su mỏng bên phải.', 'A thick white rubber block on the left passes through rollers squeezing out water into a thin sheet on the right.'),
                text: q('Làm cao su tờ, khối mủ để yên trên 6 giờ rồi cán mỏng để ép bớt nước ra ngoài.', 'For sheet rubber, the set block rests over 6 hours, then rollers press it thin to squeeze water out.') },
              { svg: figWashDry, alt: q('Bên trái là tấm cao su vừa rửa còn lõi trắng đục ẩm nước; qua mũi tên sang phải là tấm đã sấy khô, trong hơn.', 'On the left, a washed wet sheet still has a cloudy white core; on the right, drying leaves a clearer sheet.'),
                text: q('Tấm cao su được rửa sạch rồi đem sấy; khi nước bên trong bay hết thì tấm khô và bớt đục.', 'Sheets are washed clean and dried; as leftover water evaporates, the sheets dry through and turn clearer.') },
              { svg: figAcidWaste, alt: q('Bên trái là nước thải tách ra làm quỳ tím hoá đỏ; qua mũi tên xanh sang phải là bể xử lí trung hoà trước khi xả.', 'On the left, drained wastewater turns purple litmus red; across a green arrow on the right, a treatment tank neutralises it first.'),
                text: q('Dùng acid vừa đủ; dư acid vừa tốn vừa làm nước thải chua (pH khoảng 5), phải xử lí trước xả.', 'Use just enough acid; excess wastes acid and leaves acidic wastewater (near pH 5) that must be treated first.') },
              { svg: figEarlyOnly, alt: q('Bên trái pha ammonia khi mủ còn lỏng có dấu tích xanh; bên phải pha khi mủ đã lợn cợn có dấu chéo đỏ.', 'On the left, adding ammonia to liquid latex has a green tick; on the right, adding it to lumpy latex has a red cross.'),
                text: q('Thợ chỉ pha ammonia vào thùng sạch trước khi hứng; khi mủ đã lợn cợn thì chống đông không còn kịp.', 'Workers add ammonia to clean buckets beforehand; once latex turns lumpy, trying to prevent setting is already too late.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Nước ta có nhiều vườn cao su ở Đông Nam Bộ và Tây Nguyên; mủ tươi gồm 30–35% cao su và khoảng 60–66% nước.', 'Vietnam’s main rubber regions are the Southeast and Central Highlands; fresh latex is 30–35% rubber and about 60–66% water.') },
          { type: 'callout', kind: 'myth', text: q('“Càng đổ nhiều acid thì mủ đông càng tốt?” Không. Dư acid vừa tốn hoá chất vừa làm nước thải chua (pH khoảng 5), phải xử lí.', '“Is more acid always better for setting latex?” No. Excess acid wastes chemicals and leaves acidic wastewater (near pH 5) needing treatment.') },
          { type: 'callout', kind: 'model', text: q('Các tỉ lệ 30–35%, 1–3%, pH 6,5–7 và mốc trên 6 giờ lấy từ tài liệu; bảng, mẻ mủ và số liệu câu hỏi đều giả sử.', 'Figures 30–35%, 1–3%, pH 6.5–7, and over 6 hours come from sources; tables, batches, and question numbers here are made up.') },
          { type: 'callout', kind: 'warning', text: q('Ammonia và acid làm bỏng da, hại mắt. Chỉ người lớn có găng tay, kính bảo hộ mới pha; con không ngửi, không đụng, không tự thử.', 'Ammonia and acids burn skin and harm eyes. Only adults with gloves and goggles handle them; never sniff, touch, or test them yourself.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: mủ lỏng chứa hạt mang điện âm đẩy nhau, nhờ base giữ lỏng hoặc acid kết thành khối rồi cán, rửa, sấy.', 'Summary diagram: liquid latex holds repelling negative particles; base keeps it liquid while acid sets a block to roll, wash, and dry.') },
        keyPoints: [
          { svg: figNegRepel, alt: altNegRepel, text: q('Hạt cao su không tan, mang điện âm đẩy nhau nên mủ lỏng.', 'Insoluble negative rubber particles repel each other, keeping latex liquid.') },
          { svg: figAcidClump, alt: altAcidClump, text: q('Vi khuẩn sinh acid; ion H⁺ làm mất điện âm nên hạt dính nhau.', 'Bacteria make acid; H⁺ ions remove negative charge so particles stick.') },
          { svg: figAmmoniaKeep, alt: altAmmoniaKeep, text: q('Ammonia là base, trung hoà acid mới sinh để giữ mủ lỏng.', 'Basic ammonia neutralises fresh acid to keep rubber latex liquid.') },
          { svg: figAddAcid, alt: altAddAcid, text: q('Nhà máy khuấy acid loãng 1–3% vừa đủ rồi cán, rửa, sấy.', 'Factories stir just enough 1–3% dilute acid, then roll, wash, and dry.') }
        ],
        links: [
          { lesson: 'c8-acids-bases', note: q('Bài Acid, base và thang pH giải thích ion H⁺, OH⁻, thang pH và phản ứng trung hoà dùng để giữ lỏng hay đánh đông mủ.', 'Acids, Bases and the pH Scale explains H⁺, OH⁻, pH, and neutralisation used to keep latex liquid or set it.') },
          { lesson: 'c8-solutions', note: q('Bài Dung dịch và nồng độ giúp phân biệt chất tan với hạt lơ lửng và tính nồng độ phần trăm khi pha acid loãng 1–3%.', 'Solutions and Concentration contrasts dissolved solutes with suspended particles and covers percent concentration for 1–3% dilute acid.') }
        ]
      },
      practice: {
        questions: [
          mc('c8cs-p1', 'connect',
            q('Nối với bài Acid, base. Giả sử đo pH một chén mủ tươi không pha gì ở ba thời điểm: sáng 6,8; trưa 6,1; chiều 5,2. Dãy số đo này cho biết điều gì đang tăng trong mủ?',
              'Link to Acids and Bases. Suppose a cup of plain fresh latex gives three pH readings: morning 6.8, noon 6.1, afternoon 5.2. What does this trend show is increasing inside the latex?'),
            [
              [q('Tính base tăng dần vì thêm nhiều ion OH⁻ sinh ra trong chén', 'Basic strength rises as more OH⁻ ions form in the cup'),
                q('Trên thang pH, khi dung dịch có thêm ion OH⁻ thì số pH đi lên trên 7 hay tụt xuống dưới 7?', 'On the pH scale, when a solution gains OH⁻ ions, does pH climb above 7 or drop below 7?')],
              [q('Tính acid tăng dần vì vi khuẩn sinh thêm acid, tăng ion H⁺', 'Acidity rises as bacteria make more acid, adding H⁺ ions'),
                q('pH giảm dần từ 6,8 xuống 5,2 cho thấy lượng ion H⁺ tăng lên, tính acid mạnh dần.', 'pH falling from 6.8 to 5.2 shows more H⁺ ions and steadily growing acidity.'), true],
              [q('Lượng nước trong chén tăng dần nên mủ loãng hơn trước nhiều', 'Water in the cup increases, making the latex much thinner'),
                q('Pha loãng dung dịch gần trung tính bằng nước tinh khiết có kéo pH tụt mạnh xuống tới 5,2 được không?', 'Can diluting a near-neutral liquid with pure water pull its pH all the way down to 5.2?')],
              [q('Lượng cao su tan vào nước tăng lên làm pH tụt xuống thấp', 'More rubber dissolves in water, pulling the pH lower'),
                q('Cao su không tan trong nước; ở bài Acid, base, loại ion nào tăng lên khi pH tụt dưới 7?', 'Rubber does not dissolve in water; in Acids and Bases, which ion increases as pH drops below 7?')]
            ],
            q('Trên thang pH, số pH càng nhỏ dưới 7 thì tính acid càng mạnh. Việc pH hạ dần từ 6,8 xuống 5,2 cho thấy vi khuẩn đang sinh thêm acid, làm tăng lượng ion H⁺ trong mủ.',
              'On the pH scale, lower values below 7 mean stronger acidity. Dropping from pH 6.8 to 5.2 shows bacteria are making more acid, raising H⁺ ion levels inside the latex.'),
            { svg: figP1, alt: q('Ba khung trung tính nối mũi tên: chén mủ pH 6,8 còn lỏng, pH 6,1 hơi lợn cợn và pH 5,2 đã đông thành khối.', 'Three neutral frames linked by arrows: liquid latex at pH 6.8, lumpy at pH 6.1, and set block at pH 5.2.') }),
          mc('c8cs-p2', 'find-error',
            q('Bạn Tí nói: “Mủ cao su tự đông là do nước bay hơi hết, nên chỉ cần đậy thật kín nắp thì để mấy ngày cũng không đông.” Bạn Tí nhầm ở chỗ nào?',
              'Ti says: “Rubber latex sets on its own because all the water evaporates, so sealing the lid tightly keeps it liquid for days.” Where is Ti wrong?'),
            [
              [q('Nắp đậy kín vẫn cho toàn bộ nước bay hết ra ngoài trong vài giờ', 'A tight lid still lets all the water evaporate away within hours'),
                q('Nước đựng trong chai đóng nắp kín để trên bàn mấy giờ có tự bay hơi cạn sạch không?', 'Does water in a tightly capped bottle on a table evaporate completely within a few hours?')],
              [q('Mủ cao su không hề chứa nước nên đậy nắp hay mở nắp đều như nhau', 'Rubber latex holds no water at all, so lids make no difference'),
                q('Mủ cao su tươi chứa khoảng 30–35% cao su, vậy phần lớn còn lại trong mủ là chất gì?', 'Fresh latex is only about 30–35% rubber, so what makes up most of the rest?')],
              [q('Đậy kín làm mủ nóng lên nên cao su chảy lỏng ra', 'A tight lid heats the latex so rubber melts'),
                q('Chỉ đậy nắp một chén mủ để trong bóng râm có làm chén mủ nóng lên tới mức chảy cao su không?', 'Does simply putting a lid on a cup in the shade make it hot enough to melt rubber?')],
              [q('Mủ đông do vi khuẩn sinh acid chứ không phải do khô nước', 'Bacteria make acid to set latex; a lid cannot stop them'),
                q('Vi khuẩn có sẵn trong mủ vẫn sinh acid dù đậy kín nắp, làm hạt cao su mất điện âm và dính lại trong nước.', 'Bacteria already inside still make acid under a tight lid, removing negative charge so particles stick even in water.'), true]
            ],
            q('Mủ tự đông không phải vì cạn nước: khi khối mủ đông hình thành, xung quanh vẫn còn đầy nước trong. Dù đậy kín nắp, vi khuẩn trong mủ vẫn sinh acid làm hạ pH và khiến hạt cao su dính thành khối.',
              'Latex does not set by drying out: clear water still surrounds the rubber block. Even under a sealed lid, bacteria inside keep making acid, lowering pH so rubber particles link up.'),
            { svg: figP2, alt: q('Ba khung trung tính: chén mủ đậy kín nắp ban đầu lỏng, chén đậy kín sau đó đông thành khối trong nước và ô dấu hỏi.', 'Three neutral frames: sealed cup initially liquid, sealed cup later set into a block in water, and a question mark box.') }),
          mc('c8cs-p3', 'what-if',
            q('Giả sử một chén mủ tươi đã đông thành cục trắng dẻo rồi người lớn mới rót dung dịch ammonia vào. Điều gì sẽ xảy ra?',
              'Suppose fresh latex has already set into a soft white lump, and only then does an adult pour in ammonia solution. What happens?'),
            [
              [q('Cục mủ tan nhanh trở lại thành mủ trắng lỏng đều như mới cạo', 'The lump melts quickly back into smooth liquid fresh latex'),
                q('Khi hạt cao su đã dính chặt thành mạng lưới dẻo, một ít dung dịch base có tự kéo rời từng hạt ra không?', 'Once rubber particles stick tightly into a stretchy mesh, can a splash of base pull each particle apart again?')],
              [q('Ammonia là base nên sẽ làm cục mủ sinh thêm cao su nặng gấp đôi', 'Basic ammonia creates extra rubber, making the lump twice as heavy'),
                q('Trong dung dịch ammonia có chứa hạt cao su nào không mà làm khối cao su nặng gấp đôi lên được?', 'Does ammonia solution contain any rubber particles that could double the rubber mass?')],
              [q('Acid dư bị trung hoà, nhưng hạt đã dính nhau không rời ra nữa', 'Leftover acid is neutralised, yet the linked particles stay stuck'),
                q('Ammonia chỉ trung hoà phần acid còn trong nước, không tách ngược được mạng lưới hạt cao su đã kết thành cục.', 'Ammonia neutralises leftover acid in the water, but cannot undo the network of particles already stuck together.'), true],
              [q('Cục mủ biến ngay thành chất khí bay hết ra khỏi chén mủ', 'The rubber lump turns straight into gas and floats away'),
                q('Rót dung dịch ammonia loãng ở nhiệt độ thường vào miếng cao su dẻo có làm cao su hoá thành khí không?', 'Does pouring dilute ammonia at room temperature onto stretchy rubber turn it into gas?')]
            ],
            q('Ammonia có tính base nên trung hoà được phần acid còn sót quanh cục mủ. Tuy vậy các hạt cao su đã dính thành mạng lưới thì không tự rời ra thành mủ lỏng nữa, nên phải chống đông từ lúc mủ còn lỏng.',
              'Basic ammonia neutralises leftover acid around the lump. However, once rubber particles join into a network they do not separate back into liquid, so preservation must happen while liquid.'),
            { svg: figP3, alt: q('Ba khung trung tính: chén có cục mủ đã đông, ống nhỏ giọt xanh rót ammonia lên cục mủ và ô dấu hỏi.', 'Three neutral frames: cup with an already-set lump, blue dropper adding ammonia onto the lump, and a question mark box.') }),
          {
            id: 'c8cs-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử 120 kg mủ có 30% cao su. Đánh đông, cán thành các tấm nặng 45 kg, gồm đủ cao su và nước còn lẫn. Phải sấy bay bao nhiêu ki-lô-gam nước để tấm khô hẳn?',
              'Suppose 120 kg of latex is 30% rubber by mass. Coagulating and rolling give 45 kg of wet sheets holding all the rubber plus leftover water. How many kilograms of water must dry off?'),
            figure: { svg: figP4, alt: q('Thùng mủ lỏng bên cạnh hai khung ghi 120 kg có 30% cao su và cán thành 45 kg tấm; bên dưới hỏi cần sấy bay bao nhiêu kg nước.', 'A bucket of liquid latex beside boxes reading 120 kg with 30% rubber and rolled into 45 kg sheets; below asks how many kg of water must dry off.') },
            answer: 9, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 36, feedback: q('36 kg là khối lượng phần cao su khô trong mẻ mủ. Tấm ẩm nặng 45 kg thì phần nước còn lẫn là bao nhiêu?', '36 kg is the mass of dry rubber in the batch. With wet sheets weighing 45 kg, how much is leftover water?') },
              { value: 84, feedback: q('84 kg là toàn bộ nước có trong 120 kg mủ ban đầu. Phần lớn nước đã chảy ra lúc đánh đông và cán rồi, trong tấm 45 kg còn mấy kg nước?', '84 kg is all the water in the starting 120 kg of latex. Most drained during setting and rolling—how much water stays in the 45 kg sheets?') },
              { value: 75, feedback: q('75 kg là lượng nước đã tách ra trước và trong khi cán. Đề hỏi phần nước còn lại trong các tấm nặng 45 kg cần sấy đi.', '75 kg is the water already removed before and during rolling. The question asks for the water still inside the 45 kg sheets.') }
            ],
            wrongFeedback: q('Các tấm vừa cán gồm những gì, và mỗi phần ấy nặng bao nhiêu?', 'What are the rolled sheets made of, and how much does each part weigh?'),
            hint: q('Trong 120 kg mủ có mấy phần trăm cao su, và trong 45 kg tấm vừa cán thì ngoài cao su ra phần còn lại là gì?', 'What percent of 120 kg latex is rubber, and inside the 45 kg rolled sheets, what makes up everything besides rubber?'),
            explain: q('Khối lượng cao su khô là 120 · 30% = 36 kg. Vì các tấm nặng 45 kg chỉ gồm cao su và nước còn lẫn nên lượng nước phải sấy bay là 45 − 36 = 9 kg.',
              'Dry rubber mass is 120 · 30% = 36 kg. Since the 45 kg sheets hold only that rubber plus leftover water, the water to dry off is 45 − 36 = 9 kg.')
          },
          {
            id: 'c8cs-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm việc từ lúc đi cạo mủ tới khi có tấm cao su khô theo đúng thứ tự.',
              'Put these five steps from tapping rubber to dried sheets in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối mũi tên, trên ô 1 là chén mủ lỏng và trên ô 5 là tấm cao su khô.', 'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows, with a cup of liquid latex above box 1 and a dried sheet above box 5.') },
            items: [
              { text: q('Rửa sạch thùng hứng mủ rồi cho chút ammonia vào thùng', 'Wash the collection bucket clean and add a little ammonia') },
              { text: q('Đổ mủ vừa cạo vào thùng có sẵn ammonia và lọc bỏ lá vụn', 'Pour freshly tapped latex into the ammonia bucket and strain out leaf bits') },
              { text: q('Ở nhà máy, khuấy đều acid loãng vào mủ để hạ pH', 'At the factory, stir dilute acid evenly into the latex to lower pH') },
              { text: q('Để yên khối mủ nhiều giờ cho hạt cao su kết thành mảng chắc', 'Leave the latex undisturbed for hours so rubber forms a firm block') },
              { text: q('Cán khối mủ thành tấm mỏng, rửa sạch rồi đem sấy khô', 'Roll the rubber block into thin sheets, wash clean, and dry') }
            ],
            wrongFeedback: q('Con kiểm từng cặp việc: việc đứng trước đã chuẩn bị sẵn điều kiện cho việc ngay sau chưa?', 'Check each pair of steps: does the earlier step prepare what the next step needs?'),
            hint: q('Chưa rửa thùng và cho ammonia thì đã đổ mủ vào giữ lỏng được chưa, và chưa có khối mủ đông thì đã đem cán mỏng được chưa?', 'Can you pour latex to keep it liquid before preparing the bucket, or roll sheets before a solid block has formed?'),
            explain: q('Thợ rửa sạch thùng và cho chút ammonia trước, rồi mới đổ mủ vừa cạo vào và lọc lá vụn. Về nhà máy, khuấy đều acid loãng, để yên cho kết khối rồi mới cán mỏng, rửa và sấy khô.',
              'Workers clean the bucket and add ammonia first before pouring and straining fresh latex. At the factory, dilute acid is stirred in evenly, left to form a block, then rolled thin, washed, and dried.')
          },
          mc('c8cs-p6', 'real-world',
            q('Bảng ghi bốn thùng mủ lúc 7 giờ sáng (giả sử), cần chở 5 giờ mới tới nhà máy. Thùng nào dễ còn lỏng khi tới nơi nhất?',
              'The table shows four made-up latex tanks at 7 am needing a 5-hour trip to the factory. Which tank is most likely still liquid on arrival?'),
            [
              [q('Thùng A vì thành thùng sạch và mủ lúc 7 giờ vẫn đang lỏng', 'Tank A because its wall is clean and latex at 7 am is liquid'),
                q('Con nhìn cột pH của thùng A: pH 5,3 đã rất chua, sát mức đánh đông rồi, có giữ lỏng thêm 5 giờ được không?', 'Check Tank A’s pH column: pH 5.3 is already very acidic, right near setting—can it stay liquid 5 more hours?')],
              [q('Thùng B vì pH 8,0 giữ base, thành thùng sạch và mủ còn lỏng', 'Tank B because pH 8.0 is basic, wall is clean, latex liquid'),
                q('Thùng B đạt đủ cả ba điều kiện: thành sạch không nhiễm mủ cũ, mủ còn lỏng và pH 8,0 đủ cao để kìm đông suốt 5 giờ.', 'Tank B meets all three needs: a clean wall free of old lumps, liquid latex, and high pH 8.0 for the 5-hour trip.'), true],
              [q('Thùng C vì pH 8,0 đủ cao để kéo phần lợn cợn lỏng trở lại', 'Tank C because pH 8.0 is high enough to undo the lumps'),
                q('Thùng C vừa dính mủ đông cũ vừa đã lợn cợn rồi. Base có làm các hạt đã dính lại tự tan lỏng ra được không?', 'Tank C has old crust and is already lumpy. Can a base pull already-stuck rubber lumps back into liquid?')],
              [q('Thùng D vì mủ vẫn đang lỏng và pH 6,6 gần mức trung tính', 'Tank D because the latex is liquid and pH 6.6 is near neutral'),
                q('Thùng D có pH 6,6 (chưa pha base) lại dính mủ đông cũ trên thành; chở suốt 5 giờ liệu mủ có giữ lỏng được không?', 'Tank D is at pH 6.6 with old curds stuck on its wall; will it really stay liquid through a 5-hour haul?')]
            ],
            q('Thùng A đã chua (pH 5,3), thùng C dính mủ cũ và đã lợn cợn, còn thùng D dính mủ cũ với pH 6,6 dễ đông dọc đường. Chỉ thùng B (pH 8,0, thành sạch, đang lỏng) dễ giữ lỏng tới nhà máy nhất.',
              'Tank A is already acidic (pH 5.3), Tank C has old curds and is already lumpy, and Tank D has old curds at pH 6.6. Only Tank B (pH 8.0, clean wall, liquid) is likely to arrive liquid.'),
            { svg: figP6, alt: q('Bảng bốn thùng mủ lúc 7 giờ: A pH 5,3 sạch lỏng; B pH 8,0 sạch lỏng; C pH 8,0 dính mủ cũ đã lợn cợn; D pH 6,6 dính mủ cũ lỏng.', 'Table of four latex tanks at 7 am: A pH 5.3 clean liquid; B pH 8.0 clean liquid; C pH 8.0 old curds lumpy; D pH 6.6 old curds liquid.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế quanh việc giữ lỏng, đánh đông mủ cao su và xử lí nước thải an toàn. Các tình huống đều là giả sử.',
          'Three real-world situations around preserving latex, coagulating it, and handling wastewater safely. All situations are made up.'),
        questions: [
          mc('c8cs-a1', 'real-world',
            q('Giả sử một nhà cạo mủ ở xa nhà máy nên mủ hay bị đông dọc đường. Cách nào sau đây đúng và an toàn nhất?',
              'Suppose a rubber grower lives far from the factory, so latex often sets on the road. Which approach is best and safest?'),
            [
              [q('Rửa sạch thùng, người lớn cho chút ammonia trước khi đổ mủ', 'Wash buckets clean; adults add a little ammonia beforehand'),
                q('Thùng sạch không dính mủ cũ và có sẵn chút ammonia giúp trung hoà acid mới sinh ngay từ đầu; người lớn mang găng, kính khi pha.', 'Clean buckets plus a little ammonia beforehand neutralise fresh acid right away; adults wear gloves and goggles to mix it.'), true],
              [q('Đợi mủ bắt đầu lợn cợn dọc đường rồi mới rót ammonia vào thùng', 'Wait until the latex turns lumpy on the road, then pour ammonia'),
                q('Khi mủ đã kết vón lợn cợn, rót ammonia vào lúc muộn có tách các hạt cao su lỏng lại được không?', 'Once latex has already turned lumpy, can adding ammonia late pull the stuck particles back into liquid?')],
              [q('Vắt thêm nước chanh vào thùng mủ để át mùi và giữ mủ thật lâu', 'Squeeze lemon juice into the bucket to hide smells and keep it'),
                q('Nước chanh chứa acid hay base? Thêm acid vào thùng mủ tươi sẽ giữ lỏng hay làm mủ đông ngay?', 'Does lemon juice contain an acid or a base? Will adding acid keep fresh latex liquid or set it fast?')],
              [q('Phơi thùng mủ ngoài nắng gắt cho ấm đều để mủ khó đông lại', 'Leave the latex bucket in bright sun so warmth stops setting'),
                q('Để mủ nóng ấm lên thì vi khuẩn sinh acid nhanh hơn hay chậm hơn so với để nơi râm mát?', 'Does warming latex make acid-producing bacteria grow faster or slower than keeping it cool and shaded?')]
            ],
            q('Để giữ mủ lỏng dọc đường xa, phải rửa sạch thùng không dính mủ cũ và để người lớn đeo găng, kính pha chút dung dịch ammonia vào thùng trước khi đổ mủ tươi.',
              'To keep latex liquid over a long haul, wash buckets free of old curds and have adults wearing gloves and goggles add a little ammonia before pouring fresh latex in.'),
            { svg: figA1, alt: q('Xe chở thùng mủ lỏng trên đường đi xa chỉ mũi tên sang ô dấu hỏi hỏi cách giữ mủ đúng.', 'A truck hauling a liquid latex bucket on a long road points to a question mark box asking for the right method.') }),
          mc('c8cs-a2', 'real-world',
            q('Giả sử một xưởng muốn mủ đông nhanh hơn nên định đổ gấp ba lượng acid thường dùng. Cách xử lí nào hợp lí và đúng kĩ thuật?',
              'Suppose a workshop wants latex to set faster and plans to pour triple the usual amount of acid. Which handling choice is right and proper?'),
            [
              [q('Đổ luôn gấp ba lượng acid để mủ đông thật nhanh, không lo thiếu', 'Pour triple the acid so the latex sets fast without running short'),
                q('Dư quá nhiều acid vừa tốn hoá chất vừa làm nước thải rất chua. Đổ dư có tạo thêm được cao su không?', 'Too much acid wastes chemicals and makes wastewater very acidic. Does extra acid create any extra rubber?')],
              [q('Rót acid đặc thẳng vào một góc bể rồi để yên, không cần khuấy', 'Pour strong acid into one tank corner and leave it unstirred'),
                q('Acid đặc vừa rất nguy hiểm vừa chỉ đánh đông cục bộ ngay góc rót, còn phần bể xa vẫn bị lỏng.', 'Concentrated acid is hazardous and only clumps one corner while the rest of the tank stays liquid.')],
              [q('Dùng nhiều acid xong xả thẳng nước thải chua ra con suối cạnh xưởng', 'Use extra acid and drain the acidic wastewater straight to a stream'),
                q('Nước thải nơi đánh đông có pH quanh 5; xả thẳng ra suối có làm hại cá và sinh vật dưới nước không?', 'Coagulation wastewater has pH near 5; wouldn’t draining it straight into a stream harm fish and aquatic life?')],
              [q('Đo pH, khuấy đều vừa đủ acid loãng, trung hoà nước thải trước xả', 'Check pH, stir just enough dilute acid, treat wastewater first'),
                q('Pha loãng, khuấy đều vừa đủ acid theo pH cho khối mủ đều và trung hoà nước thải bảo vệ nguồn nước.', 'Diluting and stirring just enough acid by pH gives even blocks, while neutralising wastewater protects streams.'), true]
            ],
            q('Không nên đổ thừa acid hay dùng acid đặc một góc: cần đo pH, pha loãng acid đúng mức, khuấy đều cho khối mủ đồng đều và trung hoà nước thải chua (pH khoảng 5) trước khi xả.',
              'Never overdose acid or pour strong acid into one corner: check pH, stir just enough dilute acid evenly for uniform blocks, and neutralise acidic wastewater (pH near 5) before release.'),
            { svg: figA2, alt: q('Ba ống nhỏ giọt acid hướng vào bể mủ chỉ mũi tên sang ô dấu hỏi hỏi cách xử lí hợp lí.', 'Three acid droppers over a latex tank point to a question mark box asking for proper handling.') }),
          {
            id: 'c8cs-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con hỏi: “Cùng là đổ hoá chất vào mủ cao su, sao thứ thì giữ mủ lỏng, thứ lại làm mủ đông thành khối?” Con trả lời bạn thế nào?',
              'A friend asks: “Both times we pour a chemical into rubber latex—why does one keep it liquid while the other sets it into a block?” How do you reply?'),
            figure: { svg: figA3, alt: q('Ba khung trung tính: cốc mủ lỏng, cốc có khối mủ đông tách nước và ô dấu hỏi hỏi vì sao hai hoá chất cho kết quả khác nhau.', 'Three neutral frames: liquid latex cup, set rubber block cup, and a question mark box asking why the two chemicals act differently.') },
            points: [
              q('Hạt cao su mang điện âm đẩy nhau nên mủ lỏng; mất điện âm thì dính thành khối.', 'Negative rubber particles repel to stay liquid; losing charge makes them stick.'),
              q('Ammonia là base, trung hoà acid do vi khuẩn sinh ra và kìm vi khuẩn nên giữ lỏng.', 'Basic ammonia neutralises bacterial acid and slows bacteria, keeping latex liquid.'),
              q('Acid thêm ion H⁺ hạ pH xuống khoảng 5, làm mất điện âm để hạt kết thành khối.', 'Acid adds H⁺ ions, dropping pH near 5 to remove charge so particles clump.')
            ],
            model: q('Mủ lỏng nhờ hạt cao su mang điện âm đẩy nhau. Ammonia là base, trung hoà acid do vi khuẩn sinh ra và kìm vi khuẩn nên giữ mủ lỏng. Còn acid loãng thêm ion H⁺ kéo pH xuống khoảng 5, làm mất điện âm trên vỏ hạt để chúng dính thành khối.',
              'Latex stays liquid because negative rubber particles repel each other. Basic ammonia neutralises acid made by bacteria and slows them down, keeping it liquid. Dilute acid adds H⁺ ions, pulling pH near 5 and removing negative charge so particles stick into a block.'),
            explain: q('Câu trả lời tốt nêu được hạt cao su mang điện âm đẩy nhau, ammonia có tính base trung hoà acid và kìm vi khuẩn giữ lỏng, còn acid thêm ion H⁺ hạ pH để hạt dính thành khối.',
              'A good answer explains negative particle repulsion, basic ammonia neutralising acid and slowing bacteria to keep latex liquid, and acid adding H⁺ to lower pH so particles stick.')
          }
        ],
        mission: q('Ở nhà (chỉ dùng đồ bếp, có người lớn bên cạnh): rót hai cốc sữa tươi ít như nhau. Cốc 1 thêm một thìa nước lọc, cốc 2 thêm một thìa giấm ăn, khuấy nhẹ rồi để yên 10 phút. So xem cốc nào lợn cợn, vẽ lại hai cốc và viết 2 câu so với mủ cao su. Xong thì bỏ đi, không uống.',
          'At home (kitchen items only, with an adult): pour two equal small cups of fresh milk. Add one spoon of plain water to cup 1 and one spoon of vinegar to cup 2, stir gently, and let sit for 10 minutes. Compare which turns lumpy, draw both cups, and write 2 sentences comparing this with rubber latex. Throw both away afterwards; do not drink.')
      },
      review: {
        cards: [
          { id: 'c8cs-r1', front: q('Vì sao mủ cao su tươi không phải dung dịch mà vẫn lỏng đều như sữa?', 'Why is fresh rubber latex liquid like milk even though it is not a solution?'),
            back: q('Cao su không tan trong nước mà là vô số hạt rất nhỏ lơ lửng (30–35% khối lượng mủ). Lớp vỏ protein và chất béo quanh mỗi hạt mang điện tích âm nên các hạt đẩy nhau, không dính lại.', 'Rubber does not dissolve in water; countless tiny suspended particles make up 30–35% of latex. Their protein-and-lipid coats carry negative charges so they repel and stay apart.') },
          { id: 'c8cs-r2', front: q('Vì sao mủ cao su tươi để vài giờ sẽ tự đông thành cục?', 'Why does fresh rubber latex set into a lump after a few hours?'),
            back: q('Mủ tươi có pH khoảng 6,5–7. Để vài giờ, vi khuẩn ăn đường và protein sinh ra acid. Ion H⁺ làm mất điện tích âm trên vỏ hạt nên hạt hết đẩy nhau và dính thành mạng lưới, không phải do khô nước.', 'Fresh latex has pH around 6.5–7. Over a few hours, bacteria feed on sugars and proteins to make acid. H⁺ ions remove negative surface charge so particles link into a mesh, not from drying.') },
          { id: 'c8cs-r3', front: q('Thợ giữ mủ lỏng dọc đường bằng cách nào, và cần lưu ý gì?', 'How do workers keep latex liquid during transport, and what matters most?'),
            back: q('Rửa sạch thùng không dính mủ đông cũ, rồi người lớn pha rất ít dung dịch ammonia (NH₃) trước khi đổ mủ. Base trung hoà acid mới sinh, giữ pH cao và kìm vi khuẩn; pha trễ khi mủ đã đông thì không lỏng lại.', 'Use clean buckets free of old lumps and have adults add a little ammonia (NH₃) beforehand. The base neutralises fresh acid, keeps pH high, and slows bacteria; adding it late cannot undo set lumps.') },
          { id: 'c8cs-r4', front: q('Ở nhà máy, thợ đánh đông mủ làm cao su tờ và xử lí nước thải ra sao?', 'How do factories set latex for sheet rubber and handle wastewater?'),
            back: q('Thợ khuấy đều formic hoặc acetic acid loãng 1–3% vừa đủ để kéo pH xuống khoảng 5, để yên khối mủ trên 6 giờ rồi cán mỏng, rửa và sấy. Nước thải chua (pH khoảng 5) phải xử lí trước khi xả.', 'Workers stir just enough 1–3% dilute formic or acetic acid evenly to bring pH near 5, rest the block over 6 hours, then roll thin, wash, and dry. Acidic wastewater (pH near 5) must be treated first.') },
          { id: 'c8cs-r5', front: q('Cần nhớ nguyên tắc an toàn nào đối với ammonia và acid dùng trong xử lí mủ cao su?', 'What safety rules apply to ammonia and acids used in rubber latex processing?'),
            back: q('Ammonia và acid đều làm bỏng da, hại mắt. Chỉ người lớn có găng tay và kính bảo hộ mới pha; con không ngửi, không đụng và không tự thử.', 'Both ammonia and acids burn skin and harm eyes. Only adults wearing gloves and goggles may handle them; never sniff, touch, or test them yourself.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
