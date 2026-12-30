/* Lesson: c8-jackfruit-sap — Nhựa mít dính tay: sao rửa nước mãi không ra mà xoa dầu ăn lại ra? /
 * Sticky jackfruit sap: why does water fail to wash it off while cooking oil works?:
 * nhựa mít trắng đục, rất dính, chảy ra khi bổ mít; trong nhựa có nhiều chất nhựa dẻo (resin,
 * 82,6–86,4%) và một ít cao su thiên nhiên (0,4–0,7%) — các chất giống dầu mỡ nên không tan trong
 * nước; rửa nước lã thì nước đọng giọt trượt qua, nhựa vẫn bám; theo quy tắc gần đúng chất giống
 * nhau dễ tan vào nhau, muối và đường tan tốt trong nước còn dầu mỡ, nhựa cây hợp với dầu ăn;
 * mỗi chất tan cần đúng dung môi, nước là dung môi hay gặp nhất nhưng không hoà tan được mọi chất;
 * xoa dầu ăn làm nhựa mềm ra, một phần tan vào dầu, phần còn lại rời da và trôi theo dầu khi lau
 * giấy (biến đổi vật lí, nhựa không biến thành chất mới); lớp dầu mỏng còn lại không rửa sạch bằng
 * nước lã mà cần xà phòng có một đầu ưa nước, một đầu ưa dầu bao quanh giọt dầu nhỏ để nước cuốn đi
 * tạo nhũ tương đục (không phải dung dịch); thứ tự gọn: lau bớt nhựa bằng giấy khô, xoa dầu ăn,
 * lau sạch bằng giấy, rửa xà phòng với nước; phòng dính bằng cách người lớn thoa lớp dầu mỏng lên
 * tay và dao trước khi bổ; giấy dính dầu bỏ thùng rác, không đổ dầu xuống cống; an toàn: không dùng
 * xăng, dầu hoả rửa tay, chỉ người lớn cầm dao, lau ngay sàn dính dầu kẻo trượt
 * (bài mở rộng của phần Dung dịch, KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Morton 1987, Đại học Purdue,
 *   https://hort.purdue.edu/newcrop/morton/jackfruit_ars.html [trích]:
 *   nhựa dính vào dao và tay nếu không xoa dầu ăn trước; nhựa dính nồi gỡ bằng cách chà dầu;
 *   nhựa có 82,6–86,4% chất nhựa dẻo.
 * - Đại học Hawaii,
 *   https://manoa.hawaii.edu/ctahr/pacificfoodguide/index.php/grown-from-the-ground/jack-fruit/ [trích]:
 *   thoa dầu lên tay, dao, thớt khi cắt mít non.
 * - Đại học Florida (UF/IFAS),
 *   https://blogs.ifas.ufl.edu/browardco/2022/10/12/harvesting-a-jackfruit-can-be-a-daunting-task-heres-how-to-do-it/ [trích]:
 *   thoa dầu dừa lên tay và dao trước khi cắt.
 * - Mekkriengkrai và cộng sự 2004,
 *   https://doi.org/10.1021/bm040045i [trích]:
 *   nhựa mít có rất ít cao su, 0,4–0,7%.
 * - VnExpress 25/4/2024,
 *   https://vnexpress.net/doi-song-cooking-meo-tay-nhua-mit-don-gian-4738906.html [trích]:
 *   thoa dầu ăn lên tay, dao trước khi bổ; dầu làm tan nhựa.
 * - VTC News 4/8/2025,
 *   https://vtcnews.vn/cach-lam-sach-nhua-mit-cuc-de-bang-vai-nguyen-lieu-co-san-ar957352.html [trích]:
 *   xoa dầu, lau giấy, rửa xà phòng; đừng đổ dầu xuống cống.
 * - Đại học Purdue,
 *   https://chemed.chem.purdue.edu/genchem/topicreview/bp/ch15/solut.php [trích]:
 *   chất giống nhau dễ tan vào nhau; xà phòng có đầu ưa nước, đầu ưa dầu, làm bẩn dầu phân tán vào nước.
 *
 * Lưu ý số liệu và phạm vi: đường không tan trong dầu, giọt nước đọng trên nhựa và lớp dẻo còn lại
 * khi dầu ráo là kiến thức chung. Không dùng các thuật ngữ ngoài lớp 8. Mọi tình huống và số liệu
 * trong câu hỏi (hai bàn tay chà một phút, tay An bóng nhẫy, nước đường khô, 6 g nhựa lau 2/3 với
 * 4,5 g dầu mỗi gam, bảng bốn cách rửa, nhà Mai bổ mít, áo bạn Huy) cùng các ca trò 1 đều là giả sử
 * (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-jackfruit-sap/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, ellipse = D.ellipse, poly = D.poly,
    handPatch = D.handPatch, bowl = D.bowl, oilBottle = D.oilBottle, paperTissue = D.paperTissue,
    knifeBlade = D.knifeBlade, soapBar = D.soapBar, soapMicelle = D.soapMicelle,
    moleculeMatch = D.moleculeMatch, checkMark = D.checkMark, crossMark = D.crossMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    LINE = '#334155', SURF = '#0284c7', MIST = '#e0f2fe', WATER = '#bae6fd', SLATE = '#64748b',
    AMBER = '#d97706', ORANGE = '#ea580c', OIL = '#fde047', SAP = '#fffbeb', SAP_EDGE = '#b45309',
    TEAL = '#0d9488';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m³|m²|cm|m|g|kg|%|°C|giây|phút|giờ|ngày|lần|chén|giọt|vệt|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (m³|m²|cm|m|g|kg|%|°C|seconds?|minutes?|hours?|days?|times?|bowls?|drops?|stains?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: sticky sap on hand -> ? ---------- */
  var figHook = card(
    rect(18, 34, 158, 122, '#ffffff', SLATE, 2.2, 10) +
    handPatch(97, 144, 88, 76, { sap: 'heavy' }) +
    go(186, 95, 224, 95, AMBER, 5) +
    rect(236, 34, 146, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(309, 108, '?', RED, 36) +
    lab(100, 198, 'tay dính nhựa', 'sticky hands', AMBER) +
    lab(300, 198, 'chà bằng gì?', 'rub with what?', RED),
    240
  );

  /* ---------- learning chain 1 (BEFORE c1): sap composition -> like dissolves like -> fitting solvent ---------- */
  /* Composition bar drawn to scale: 84 px resin (inside 82.6-86.4%) + 16 px other & tiny rubber = 100 px total */
  var figSapComp = card(
    knifeBlade(26, 76, 144, 48, { sap: true }) +
    path('M200,20 V162', '#cbd5e1', 2) +
    rect(256, 44, 88, 84, SAP, AMBER, 2, 6, ' class="resin-bar"') +
    rect(256, 128, 88, 16, WATER, SURF, 2, 6, ' class="other-bar"') +
    lab(100, 198, 'nhựa mít dính', 'sticky sap', AMBER) +
    lab(300, 198, 'nhiều resin', 'mostly resin', BLUE),
    240
  );

  var figLikeRule = card(
    moleculeMatch(98, 92, 54, 'sugarWater') +
    path('M200,20 V162', '#cbd5e1', 2) +
    moleculeMatch(302, 92, 54, 'oilMix') +
    lab(100, 198, 'đường + nước', 'sugar + water', BLUE) +
    lab(300, 198, 'nhựa + dầu ăn', 'resin + oil', AMBER),
    240
  );

  var figRightSolvent = card(
    moleculeMatch(98, 92, 54, 'noMix') +
    crossMark(164, 44, 8) +
    path('M200,20 V162', '#cbd5e1', 2) +
    moleculeMatch(302, 92, 54, 'sugarOil') +
    crossMark(366, 44, 8) +
    lab(100, 198, 'nước kị nhựa', 'water ≠ resin', RED) +
    lab(300, 198, 'dầu kị đường', 'oil ≠ sugar', RED),
    240
  );

  /* ---------- learning chain 2 (BEFORE c2): oil softens & wipes -> oil film resists water -> soap emulsion ---------- */
  var figOilLoosen = card(
    oilBottle(46, 148, 30, 66, { capColor: ORANGE }) +
    handPatch(112, 150, 74, 66, { sap: 'medium', oil: true }) +
    go(168, 98, 224, 98, AMBER, 5) +
    paperTissue(298, 98, 96, 72, { sapMark: true }) +
    lab(200, 198, 'mềm nhựa → lau theo giấy', 'softens → wipes on paper', AMBER),
    240
  );

  var figOilFilm = card(
    handPatch(100, 150, 86, 74, { sap: 'none', oil: true, waterDrops: true }) +
    path('M200,20 V162', '#cbd5e1', 2) +
    bowl(300, 150, 88, 72, { kind: 'water', oilTop: true }) +
    lab(100, 198, 'nước trôi đi', 'water beads', BLUE) +
    lab(300, 198, 'dầu tách lớp', 'oil separates', AMBER),
    240
  );

  var figSoapEmulsion = card(
    soapMicelle(100, 96, 54) +
    go(174, 96, 224, 96, TEAL, 5) +
    bowl(304, 150, 90, 74, { kind: 'emulsion' }) +
    lab(100, 198, 'vây giọt dầu', 'wraps oil drop', TEAL) +
    lab(300, 198, 'nhũ tương đục', 'cloudy emulsion', BLUE),
    240
  );

  /* ---------- learning chain 3 (AFTER c2): cleaning order -> oil before cutting -> bin oily paper ---------- */
  var figCleanSteps = card(
    paperTissue(52, 95, 52, 40, { sapMark: false }) +
    go(86, 95, 108, 95, SLATE, 3.5) +
    oilBottle(146, 128, 34, 68, { capColor: ORANGE }) +
    go(174, 95, 196, 95, AMBER, 3.5) +
    paperTissue(238, 95, 52, 40, { sapMark: true }) +
    go(272, 95, 294, 95, SLATE, 3.5) +
    soapBar(342, 95, 56, 32) +
    lab(200, 198, 'lau → dầu → lau → xà phòng', 'wipe → oil → wipe → soap', BLUE),
    240
  );

  var figPreCoat = card(
    oilBottle(52, 144, 32, 70, { capColor: ORANGE }) +
    knifeBlade(84, 78, 126, 40, { oilFilm: true }) +
    go(222, 98, 256, 98, GREEN, 5) +
    handPatch(316, 150, 76, 68, { sap: 'none', oil: true }) +
    checkMark(366, 46) +
    lab(200, 198, 'thoa dầu trước: khó bám', 'oil first: hard to stick', GREEN),
    240
  );

  var figWastePhys = card(
    paperTissue(78, 56, 46, 34, { sapMark: true }) +
    go(78, 78, 78, 104, GREEN, 4) +
    rect(50, 110, 56, 44, '#e2e8f0', LINE, 2, 4) +
    checkMark(148, 50) +
    path('M200,20 V162', '#cbd5e1', 2) +
    dot(298, 102, 40, '#f1f5f9', SLATE) +
    dot(298, 102, 16, OIL, AMBER) +
    crossMark(358, 50, 8) +
    lab(100, 198, 'bỏ thùng rác', 'into the bin', GREEN) +
    lab(300, 198, 'tránh đổ cống', 'not the drain', RED),
    240
  );

  /* ---------- summary diagram ---------- */
  var figSummary = card(
    handPatch(62, 118, 66, 58, { sap: 'heavy' }) +
    go(104, 86, 134, 86, AMBER, 5) +
    moleculeMatch(196, 76, 44, 'oilMix') +
    go(252, 86, 282, 86, TEAL, 5) +
    soapMicelle(338, 76, 44) +
    path('M20,138 H380', '#cbd5e1', 2) +
    path('M200,146 V268', '#cbd5e1', 2) +
    lab(100, 176, 'nhựa kị nước', 'water fails', RED) +
    lab(300, 176, 'dầu làm mềm', 'oil softens', AMBER) +
    lab(100, 234, 'xà phòng cuốn', 'soap lifts oil', TEAL) +
    lab(300, 234, 'phòng từ đầu', 'coat oil first', GREEN),
    276
  );

  /* ---------- question figures (NO answers shown, neutral frames!) ---------- */
  var figC1 = card(
    rect(14, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    same(70, 62, 'A', BLUE, 22) +
    handPatch(70, 144, 62, 54, { sap: 'heavy', waterDrops: true }) +
    rect(144, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    same(200, 62, 'B', AMBER, 22) +
    handPatch(200, 144, 62, 54, { sap: 'light', oil: true }) +
    rect(274, 34, 112, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'cùng chà: sao tay B ra?', 'rubbed alike: why B?', BLUE),
    244
  );

  var figC2 = card(
    rect(14, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    handPatch(70, 142, 64, 56, { sap: 'none', oil: true, waterDrops: true }) +
    rect(144, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    soapBar(200, 62, 48, 22) +
    handPatch(200, 144, 62, 52, { sap: 'none', soapFoam: true }) +
    rect(274, 34, 112, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'xà phòng đã làm gì?', 'what did the soap do?', TEAL),
    244
  );

  var figP1 = card(
    rect(14, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    oilBottle(70, 144, 42, 86, { capColor: ORANGE }) +
    rect(144, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    handPatch(200, 142, 68, 58, { sap: 'medium', oil: true }) +
    rect(274, 34, 112, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'đâu là dung môi, chất tan?', 'which solvent, which solute?', BLUE),
    244
  );

  var figP2 = card(
    rect(14, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    bowl(70, 142, 68, 58, { kind: 'salt' }) +
    rect(144, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    handPatch(200, 142, 68, 58, { sap: 'heavy', waterDrops: true }) +
    rect(274, 34, 112, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'bạn Bảo nhầm ở đâu?', 'where is Bao wrong?', RED),
    244
  );

  var figP3 = card(
    rect(14, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    handPatch(70, 142, 68, 58, { sap: 'none' }) +
    dot(64, 118, 7, '#fca5a5', RED) +
    dot(78, 126, 6, '#fca5a5', RED) +
    rect(144, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    oilBottle(200, 144, 42, 86, { capColor: ORANGE }) +
    rect(274, 34, 112, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'tay dính đường + dầu ăn?', 'sugar syrup + oil?', AMBER),
    244
  );

  var figP4 = card(
    rect(14, 24, 82, 118, '#f8fafc', SLATE, 2, 12) +
    knifeBlade(20, 56, 70, 26, { sap: true }) +
    paperTissue(55, 114, 44, 30, { sapMark: true }) +
    rect(106, 18, 280, 56, MIST, SURF, 2, 10) +
    lab(246, 41, '6 g · giấy lau 2/3', '6 g · wipe off 2/3', BLUE) +
    rect(106, 86, 280, 56, '#f1f5f9', SLATE, 2, 10) +
    lab(246, 109, '4,5 g dầu mỗi gam', '4.5 g oil per g', INK) +
    lab(200, 188, 'Cần ? g dầu ăn', 'Need ? g of oil', RED),
    232
  );

  var figP5 = card(
    handPatch(44, 58, 36, 32, { sap: 'heavy' }) +
    handPatch(356, 58, 36, 32, { sap: 'none' }) +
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
    lab(200, 26, 'Bốn cách rửa tay dính nhựa', 'Four ways to wash off sap', BLUE) +

    rect(8, 60, 40, 104, MIST, SLATE, 2, 8, ' class="way-row"') + same(28, 120, 'A', INK, 22) +
    rect(54, 60, 338, 104, '#ffffff', SLATE, 2, 8) +
    lab(223, 83, 'Đầu: nước lã', 'First: plain water', INK) +
    lab(223, 132, 'Sau: nước lã', 'Second: plain water', SLATE) +

    rect(8, 170, 40, 104, MIST, SLATE, 2, 8, ' class="way-row"') + same(28, 230, 'B', INK, 22) +
    rect(54, 170, 338, 104, '#ffffff', SLATE, 2, 8) +
    lab(223, 193, 'Đầu: xoa dầu ăn', 'First: rub cooking oil', INK) +
    lab(223, 242, 'Sau: nước lã', 'Second: plain water', SLATE) +

    rect(8, 280, 40, 104, MIST, SLATE, 2, 8, ' class="way-row"') + same(28, 340, 'C', INK, 22) +
    rect(54, 280, 338, 104, '#ffffff', SLATE, 2, 8) +
    lab(223, 303, 'Đầu: dầu ăn, lau giấy', 'First: oil, wipe paper', INK) +
    lab(223, 352, 'Sau: xà phòng, nước', 'Second: soap and water', SLATE) +

    rect(8, 390, 40, 104, MIST, SLATE, 2, 8, ' class="way-row"') + same(28, 450, 'D', INK, 22) +
    rect(54, 390, 338, 104, '#ffffff', SLATE, 2, 8) +
    lab(223, 413, 'Đầu: nước đường', 'First: sugar water', INK) +
    lab(223, 462, 'Sau: xà phòng, nước', 'Second: soap and water', SLATE) +

    lab(200, 520, 'Cách nào sạch cả hai?', 'Which cleans best?', RED),
    560
  );

  var figA1 = card(
    rect(22, 36, 156, 118, '#ffffff', SLATE, 2.2, 10) +
    ellipse(100, 74, 46, 28, '#86efac', GREEN, 2.2) +
    dot(82, 70, 3, GREEN) + dot(100, 66, 3, GREEN) + dot(118, 72, 3, GREEN) + dot(92, 82, 3, GREEN) + dot(110, 82, 3, GREEN) +
    knifeBlade(44, 112, 112, 28, {}) +
    go(190, 95, 234, 95, BLUE, 5) +
    rect(246, 36, 132, 118, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(312, 108, '?', RED, 36) +
    lab(200, 198, 'sắp bổ mít: chuẩn bị gì?', 'about to cut: prep how?', BLUE),
    244
  );

  var figA2 = card(
    rect(22, 36, 156, 118, '#ffffff', SLATE, 2.2, 10) +
    poly('68,52 132,52 156,74 140,88 130,78 130,140 70,140 70,78 60,88 44,74', MIST, LINE, 2) +
    ellipse(88, 96, 11, 8, SAP, SAP_EDGE, 1.8) +
    dot(114, 114, 9, '#fca5a5', RED) +
    go(190, 95, 234, 95, AMBER, 5) +
    rect(246, 36, 132, 118, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(312, 108, '?', RED, 36) +
    lab(200, 198, 'hai vệt áo: xử lí sao?', 'two stains: treat how?', RED),
    244
  );

  /* Neutral figure for a3: sticky hand, cooking oil bottle, and neutral ? (NO answer shown!) */
  var figA3 = card(
    rect(14, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    handPatch(70, 142, 68, 58, { sap: 'heavy' }) +
    rect(144, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    oilBottle(200, 144, 42, 86, { capColor: ORANGE }) +
    rect(274, 34, 112, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'xoa dầu: có bẩn thêm?', 'rub oil: gets dirtier?', RED),
    244
  );

  var altSapComp = q('Bên trái là lưỡi dao dính vệt nhựa mít trắng đục; bên phải là cột minh hoạ: phần lớn là chất nhựa dẻo, phần nhỏ còn lại là chất khác cùng rất ít cao su.',
    'On the left, a knife blade holds milky jackfruit sap; on the right, a bar shows mostly resin and a small share of other parts with very little rubber.');
  var altOilLoosen = q('Chai dầu ăn xoa lên bàn tay dính nhựa mít giúp nhựa mềm ra; qua mũi tên sang phải là tờ giấy lau có vệt dầu lẫn nhựa.',
    'Cooking oil rubbed on a sap-stained hand softens the sap; across an arrow to the right, wiping paper holds the oil-and-sap mark.');
  var altSoapEmulsion = q('Bên trái là giọt dầu được các hạt xà phòng có đầu ưa nước và đuôi ưa dầu vây quanh; qua mũi tên sang phải là bát nước rửa đục chứa các giọt dầu nhỏ lơ lửng.',
    'On the left, soap particles with water-loving heads and oil-loving tails wrap an oil droplet; across an arrow on the right, a bowl of cloudy rinse water holds suspended oil droplets.');
  var altPreCoat = q('Chai dầu ăn thoa lớp dầu mỏng lên lưỡi dao và bàn tay trước khi bổ mít, kèm dấu tích xanh.',
    'Cooking oil coats a thin oil film onto a knife blade and hand before cutting jackfruit, with a green tick.');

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
    id: 'c8-jackfruit-sap',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng hoá học lớp 8. Chọn dung môi nào gỡ nhựa mít dính tay, rồi rửa sao cho hết nhờn?',
      'Grade 8 chemistry extension. Which solvent loosens sticky jackfruit sap, and how do you wash off grease afterwards?'),
    terms: [
      q('nhựa mít', 'jackfruit sap'),
      q('dung môi', 'solvent'),
      q('chất tan', 'solute'),
      q('độ tan', 'solubility'),
      q('nhũ tương', 'emulsion')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bingo Food', verified: '2026-12-30', title: q('Bổ mít để tay và dao không dính nhựa', 'Cutting jackfruit without sticky hands or knife (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=TW0WCy-qTqE' },
      { kind: 'video', lang: 'en', source: 'MidhaGuru (MG)', verified: '2026-12-30', title: q('Xà phòng giúp dầu trộn vào nước thế nào (tiếng Anh)', 'How Soap Helps Oil Dissolve in Water'), url: 'https://www.youtube.com/watch?v=lEwy3tI3Qv4' }
    ],
    steps: {
      hook: {
        scenario: q('Sau khi giúp người lớn bóc múi mít, tay Minh dính đầy vệt nhựa mít trắng đục rất chặt. Trong bếp có sẵn nước ấm, nước muối và dầu ăn.',
          'After helping an adult unpack jackfruit segments, Minh’s hands are coated with sticky white sap. Warm water, salt water, and cooking oil are right in the kitchen.'),
        prompt: q('Con đoán xem, chà tay với thứ nào thì lớp nhựa mít mềm ra và dễ lau sạch nhất?',
          'Take a guess: rubbing with which kitchen liquid softens the jackfruit sap best for wiping off?'),
        figure: { svg: figHook, alt: q('Bàn tay dính nhựa mít trắng đục chỉ mũi tên sang ô dấu hỏi xem nên chà bằng gì.',
          'A hand coated with sticky white jackfruit sap points to a question mark box asking what to rub it with.') },
        options: [
          { text: q('Nước ấm sạch, vì nước nóng nhẹ luôn rửa trôi mọi vết bẩn', 'Clean warm water, as warm water washes away every stain') },
          { text: q('Một ít dầu ăn, dù bình thường dầu ăn vốn làm tay trơn nhờn', 'A little cooking oil, even though oil feels greasy on skin') },
          { text: q('Nước muối mặn pha đặc, vì muối hạt chà sát mạnh vào lớp nhựa', 'Strong salty water, as dissolved salt scrubs hard at the sap') }
        ],
        answer: 1,
        reveal: q('Chà với **một ít dầu ăn** lại gỡ được nhựa mít, còn nước ấm và nước muối đều trượt qua. Thật ngược đời, vì bình thường ai cũng ngại tay dính dầu. Vì sao nước chịu thua nhựa mít, dầu ăn lại gỡ được, rồi rửa sao cho hết nhờn?',
          'Rubbing with **a little cooking oil** loosens jackfruit sap, while warm water and salt water just slide off. It sounds backwards, since cooking oil itself feels greasy. Why does water fail against jackfruit sap, why does oil work, and how do you wash off the grease afterwards?')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều là mô hình giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cases in Game 1 are made-up models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'c8-jackfruit-sap/lab',
        tasks: [
          { id: 'c8nm-t1', auto: true, text: q('Mở Làm thế thì nhựa ra sao? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What happens to the sap? Get 4 cases right on the first guess.') },
          { id: 'c8nm-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell you? Get 4 cases right on the first guess.') },
          { id: 'c8nm-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những thay đổi nào làm nhựa ra nhiều hơn, ít hơn, hay gần như không đổi?', 'Answer for yourself, then tick: in Game 1, which changes removed more sap, less sap, or changed almost nothing?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Trong nhựa mít có gì, và vì sao mỗi chất cần đúng dung môi?', 'What is inside jackfruit sap, and why does each solute need its solvent?'),
            items: [
              { svg: figSapComp, alt: altSapComp,
                text: q('Nhựa mít trắng đục, rất dính; trong đó có nhiều chất nhựa dẻo (resin) và rất ít cao su thiên nhiên.', 'Jackfruit sap is milky and sticky, holding a lot of resin and very little natural rubber.') },
              { svg: figLikeRule, alt: q('Bên trái là đường tan đều trong nước; bên phải là chất nhựa dẻo mềm và tách vào dầu ăn.', 'On the left, sugar spreads evenly in water; on the right, resin softens and disperses in cooking oil.'),
                text: q('Quy tắc gần đúng: chất giống nhau dễ tan vào nhau; muối, đường hợp nước, còn dầu mỡ, nhựa cây hợp dầu.', 'A rough rule: like dissolves like; salt and sugar suit water, whereas oils and resins suit cooking oil.') },
              { svg: figRightSolvent, alt: q('Bên trái giọt nước trượt trên vệt nhựa không hoà tan; bên phải hạt đường nằm yên dưới đáy dầu ăn.', 'On the left, water beads slide off resin without dissolving it; on the right, sugar grains sit unmoved under cooking oil.'),
                text: q('Nước là dung môi phổ biến nhất trong đời sống, nhưng nhiều chất dầu mỡ, nhựa cây lại không tan trong nước.', 'Water is the most familiar solvent in daily life, yet many oils and sticky plant resins stay insoluble in water.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8nm-c1', 'explain',
              q('Giả sử hai tay dính nhựa mít như nhau, chà một phút: tay A dùng nước lã, tay B dùng dầu ăn. Tay A vẫn dính, tay B nhựa mềm ra. Vì sao?',
                'Suppose two hands have equal jackfruit sap, rubbed for one minute: hand A with plain water, hand B with cooking oil. Hand A stays sticky; hand B’s sap softens. Why?'),
              [
                [q('Dầu ăn nhẹ hơn nước nên dễ nâng lớp nhựa nổi rời khỏi da tay', 'Cooking oil is lighter than water, lifting sap off the skin'),
                  q('Dầu nổi trên nước do khối lượng riêng nhỏ hơn. Điều đó có làm nhựa bám trên da mềm ra không?', 'Oil floats on water because it is less dense. Does floating make sticky sap soften on skin?')],
                [q('Dầu ăn xảy ra phản ứng hoá học phá huỷ nhựa thành khí bay đi', 'Cooking oil reacts chemically, turning sap into vanishing gas'),
                  q('Nếu nhựa biến thành khí bay mất thì sao trên giấy lau vẫn còn vệt dẻo dính?', 'If sap turned into gas and vanished, why would sticky streaks still appear on wiping paper?')],
                [q('Chất nhựa giống dầu nên không tan nước mà hợp với dầu ăn', 'Oil-like resin resists water yet softens in cooking oil'),
                  q('Nhựa mít chứa nhiều chất nhựa dẻo giống dầu nên không tan trong nước, nhưng gặp dầu ăn thì mềm ra và tan một phần.', 'Jackfruit sap holds oil-like resin that resists water, yet softens and partly dissolves in cooking oil.'), true],
                [q('Nước lã lạnh quá nên làm lớp nhựa mít đông cứng lại', 'Plain tap water is too cold and freezes the sap solid'),
                  q('Nhựa mít vẫn bám dính kể cả khi rửa nước ấm. Nước có phải dung môi hợp với nhựa không?', 'Jackfruit sap stays sticky even in warm water. Is water a fitting solvent for sap?')]
              ],
              q('Chất giống nhau thì dễ tan vào nhau. Nhựa mít không tan trong nước nên nước trượt qua; dầu ăn làm mềm và hoà tan một phần nhựa để nó rời khỏi da.',
                'Like substances dissolve better in each other. Jackfruit sap resists water so water slides past, while cooking oil softens and partly dissolves it off skin.'),
              { svg: figC1, alt: q('Ba khung trung tính: tay A chà nước lã vẫn dính nhựa có giọt nước đọng, tay B chà dầu ăn nhựa mềm đi và ô dấu hỏi.', 'Three neutral frames: hand A rinsed with plain water still sticky with water beads, hand B rubbed with oil showing loosened sap, and a question mark box.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Dầu ăn nhẹ hơn nước nên mới gỡ được nhựa mít?” Không. Nhựa ra được vì chất nhựa giống dầu nên hợp dầu ăn, không phải do nhẹ hay nặng.', '“Does cooking oil remove jackfruit sap because it is lighter than water?” No. Oil works because oil-like resin suits cooking oil, not because of density.') },
          {
            type: 'chain',
            title: q('Dầu ăn gỡ nhựa rồi xà phòng cuốn lớp dầu đi thế nào?', 'How does oil loosen sap and soap carry the oil away?'),
            items: [
              { svg: figOilLoosen, alt: altOilLoosen,
                text: q('Xoa dầu ăn làm nhựa mềm, một phần tan vào dầu, phần còn lại rời da và trôi theo giấy lau.', 'Rubbing cooking oil softens sap, dissolves part of it, and lifts the rest off skin onto wiping paper.') },
              { svg: figOilFilm, alt: q('Bên trái là bàn tay còn lớp dầu mỏng có giọt nước đọng trên mặt; bên phải là bát nước có lớp dầu tách nổi bên trên.', 'On the left, a hand with a thin oil film has water beading on top; on the right, oil separates as a top layer on water.'),
                text: q('Lau xong, tay vẫn còn lớp dầu mỏng; nước lã không hoà tan dầu nên đọng giọt rồi trượt đi.', 'After wiping, a thin oil film remains; plain water cannot dissolve oil, so it beads up and slides off.') },
              { svg: figSoapEmulsion, alt: altSoapEmulsion,
                text: q('Hạt xà phòng có đầu ưa nước, đầu ưa dầu, vây giọt dầu tạo nhũ tương đục, không phải dung dịch.', 'Soap particles have a water-loving end and an oil-loving end, wrapping oil drops into a cloudy emulsion, not a solution.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8nm-c2', 'explain',
              q('Giả sử xoa dầu rồi lau xong, tay An còn bóng nhẫy. Rửa nước lã thì nước đọng giọt; thêm xà phòng thì nước đục, tay hết nhờn. Xà phòng đã làm gì?',
                'Suppose after rubbing and wiping oil, An’s hands stay greasy. Plain water beads up; adding soap makes rinse water cloudy and hands clean. What did the soap do?'),
              [
                [q('Bám cả dầu lẫn nước, bao giọt dầu nhỏ để nước cuốn trôi', 'Links oil to water, wrapping tiny oil drops to rinse away'),
                  q('Hai đầu ưa dầu và ưa nước của hạt xà phòng giúp bao quanh giọt dầu nhỏ để nước cuốn đi thành nhũ tương.', 'Soap’s oil-loving and water-loving ends wrap tiny oil droplets so water carries them away as an emulsion.'), true],
                [q('Hoà tan hoàn toàn dầu ăn vào nước thành dung dịch trong', 'Dissolves all cooking oil into water as a clear solution'),
                  q('Nếu tạo thành dung dịch trong suốt thì vì sao nước rửa tay lại hoá đục trắng?', 'If it formed a clear solution, why did the rinse water turn milky cloudy?')],
                [q('Làm lớp dầu trên da bay hơi hết ngay khi vừa chạm tay', 'Makes the oil film evaporate instantly on touching skin'),
                  q('Dầu ăn có tự bay hơi nhanh ở nhiệt độ thường như cồn không? Dầu thật ra đi theo dòng gì?', 'Does cooking oil evaporate quickly at room temperature like alcohol? Where does the oil really go?')],
                [q('Tạo bọt khí dày để đẩy nước trượt mạnh hơn qua lớp dầu ăn', 'Builds thick foam bubbles pushing water faster over the oil'),
                  q('Nếu nước chỉ trượt mạnh hơn qua lớp dầu mà không kéo dầu đi, tay có hết nhờn không?', 'If water only slid faster over the oil without carrying it off, would hands stop feeling greasy?')]
              ],
              q('Hạt xà phòng có một đầu ưa dầu và một đầu ưa nước nên bao quanh được các giọt dầu nhỏ. Dòng nước cuốn các giọt dầu đó đi, tạo thành nhũ tương đục chứ không phải dung dịch.',
                'Soap particles have an oil-loving end and a water-loving end that surround tiny oil drops. Water carries those drops away, forming a cloudy emulsion rather than a solution.'),
              { svg: figC2, alt: q('Ba khung trung tính: tay còn lớp dầu có nước đọng giọt, tay rửa với xà phòng tạo bọt và ô dấu hỏi.', 'Three neutral frames: oily hand with water beading on it, hand washed with soap foam, and a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Thứ tự làm sạch, cách phòng dính và giữ vệ sinh an toàn', 'Cleaning order, preventing sticking, and safe disposal'),
            items: [
              { svg: figCleanSteps, alt: q('Bốn bước nối bằng mũi tên: tờ giấy khô, chai dầu ăn, tờ giấy dính nhựa dầu và bánh xà phòng.', 'Four steps joined by arrows: dry paper, cooking oil bottle, soiled wiping paper, and a bar of soap.'),
                text: q('Nên lau bớt nhựa bằng giấy khô, xoa dầu ăn, lau bằng giấy sạch rồi rửa xà phòng với nước.', 'Wipe excess sap with dry paper, rub cooking oil, wipe off with clean paper, then wash with soap and water.') },
              { svg: figPreCoat, alt: altPreCoat,
                text: q('Trước khi bổ mít, người lớn thoa lớp dầu mỏng lên tay và dao để nhựa chạm dầu nên khó bám.', 'Before cutting jackfruit, adults coat hands and knife thinly with oil so sticky sap touches oil and slips off.') },
              { svg: figWastePhys, alt: q('Bên trái là giấy dính dầu bỏ vào thùng rác có dấu tích xanh; bên phải là miệng cống có dầu kèm dấu chéo đỏ.', 'On the left, oily paper goes into a trash bin with a green tick; on the right, oil at a drain has a red cross.'),
                text: q('Gỡ nhựa là biến đổi vật lí, không tạo chất mới; giấy dính dầu bỏ rác, đừng đổ dầu xuống cống.', 'Removing sap is a physical change with no new substance; bin oily paper and never pour oil down drains.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Nghiên cứu năm 2004: nhựa mít chỉ có 0,4–0,7% cao su, mủ cao su có tới 30–35%. Nhiều nơi thoa dầu lên tay, dao trước khi bổ mít.', 'A 2004 study found only 0.4–0.7% rubber in jackfruit sap, versus 30–35% in rubber-tree latex. Many people oil hands and knives before cutting.') },
          { type: 'callout', kind: 'myth', text: q('“Dầu ăn phản ứng hoá học làm nhựa mít biến mất?” Không. Đây là biến đổi vật lí: nhựa chỉ mềm và tan một phần vào dầu, vẫn là nhựa.', '“Does cooking oil destroy jackfruit sap by a chemical reaction?” No. It is a physical change: sap only softens and partly dissolves in oil, staying sap.') },
          { type: 'callout', kind: 'model', text: q('Tỉ lệ 0,4–0,7% và 30–35% cao su lấy từ tài liệu; các tình huống, bảng và số liệu trong câu hỏi, trò 1 đều giả sử.', 'The 0.4–0.7% and 30–35% rubber figures come from sources; scenarios, tables, and numbers in questions and Game 1 are made up.') },
          { type: 'callout', kind: 'warning', text: q('Không dùng xăng, dầu hoả để rửa tay vì dễ cháy và hại da. Chỉ người lớn cầm dao bổ mít. Sàn dính dầu thì lau ngay kẻo trượt.', 'Never use petrol or kerosene to wash hands: they catch fire easily and harm skin. Only adults handle the jackfruit knife. Wipe oily floors at once to avoid slips.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: nhựa mít kị nước, dầu ăn làm mềm nhựa, xà phòng vây giọt dầu để nước cuốn đi và thoa dầu phòng từ đầu.', 'Summary diagram: jackfruit sap resists water, cooking oil softens sap, soap wraps oil drops for rinsing, and coating oil beforehand prevents sticking.') },
        keyPoints: [
          { svg: figSapComp, alt: altSapComp, text: q('Nhựa mít chứa chất nhựa dẻo giống dầu, không tan trong nước.', 'Jackfruit sap holds oil-like resin that does not dissolve in water.') },
          { svg: figOilLoosen, alt: altOilLoosen, text: q('Dầu ăn làm nhựa mềm, tan một phần để lau theo giấy.', 'Cooking oil softens and partly dissolves sap so paper wipes it off.') },
          { svg: figSoapEmulsion, alt: altSoapEmulsion, text: q('Xà phòng vây giọt dầu thành nhũ tương đục để nước cuốn trôi.', 'Soap wraps oil drops into a cloudy emulsion for water to rinse.') },
          { svg: figPreCoat, alt: altPreCoat, text: q('Thoa mỏng dầu trước khi bổ mít; giấy dính dầu bỏ thùng rác.', 'Coat hands and knife lightly with oil first; bin oily paper.') }
        ],
        links: [
          { lesson: 'c8-solutions', note: q('Bài Dung dịch và nồng độ giúp phân biệt chất tan, dung môi, độ tan và nhớ rằng nước không phải dung môi duy nhất.', 'Solutions and Concentration explains solutes, solvents, and solubility, showing that water is not the only solvent.') },
          { lesson: 'c8-lab-safety', note: q('Bài An toàn trong phòng thí nghiệm nhắc tránh dung môi dễ cháy như xăng, dầu hoả và xử lí chất thải đúng chỗ.', 'Lab Safety reinforces avoiding flammable solvents like petrol or kerosene and disposing of oily waste properly.') }
        ]
      },
      practice: {
        questions: [
          mc('c8nm-p1', 'connect',
            q('Nối với bài Dung dịch. Khi xoa dầu ăn lên nhựa mít, nhựa mềm ra và một phần tan vào dầu ăn. Ở phần tan đó, chất nào là dung môi, chất nào là chất tan?',
              'Link to Solutions. When cooking oil is rubbed on jackfruit sap, the sap softens and part of it dissolves in the oil. In that dissolved part, which is the solvent and which is the solute?'),
            [
              [q('Nhựa mít là dung môi, còn dầu ăn thấm vào là chất tan', 'Jackfruit sap is the solvent; cooking oil is the solute'),
                q('Trong cặp này, chất nào dùng để hoà tan và chất nào bị hoà tan?', 'In this pair, which substance does the dissolving and which gets dissolved?')],
              [q('Dầu ăn là dung môi, phần nhựa mít tan vào là chất tan', 'Cooking oil is the solvent; dissolved sap is the solute'),
                q('Dầu ăn làm nhiệm vụ hoà tan nên là dung môi, còn phần nhựa tan vào dầu là chất tan.', 'Cooking oil does the dissolving so it is the solvent, while the dissolved sap is the solute.'), true],
              [q('Không có dung môi nào cả vì ở đây chẳng hề dùng nước lã', 'There is no solvent here because plain water is not used'),
                q('Nước là dung môi quen thuộc nhất, nhưng ngoài nước ra có chất lỏng khác làm dung môi không?', 'Water is the most familiar solvent, yet can other liquids act as solvents too?')],
              [q('Cả dầu ăn lẫn nhựa mít đều là dung môi hoà tan lẫn nhau', 'Both cooking oil and sticky sap act equally as solvents'),
                q('Giữa chất lỏng dùng để gỡ nhựa và vệt nhựa bám trên tay, vai trò của hai chất có giống nhau không?', 'Between the liquid used to loosen sap and the sticky sap on skin, do both play the same role?')]
            ],
            q('Dung môi là chất dùng để hoà tan chất khác, không nhất thiết phải là nước. Ở đây dầu ăn là dung môi, còn phần chất nhựa dẻo tan vào dầu là chất tan.',
              'A solvent dissolves another substance and does not have to be water. Here cooking oil is the solvent, and the resin part that dissolves into it is the solute.'),
            { svg: figP1, alt: q('Ba khung trung tính: chai dầu ăn, bàn tay có vệt nhựa đang mềm cùng dầu và ô dấu hỏi về dung môi, chất tan.', 'Three neutral frames: cooking oil bottle, hand with sap softening in oil, and a question mark box asking which is solvent and which is solute.') }),
          mc('c8nm-p2', 'find-error',
            q('Bạn Bảo nói: “Nước hoà tan được muối, đường nên là dung môi của mọi chất; nhựa mít chưa ra là do rửa chưa đủ lâu.” Bảo nhầm ở chỗ nào?',
              'Bao says: “Water dissolves salt and sugar, so it is a solvent for every substance; jackfruit sap stayed on because we did not wash long enough.” Where is Bao wrong?'),
            [
              [q('Nước không hoà tan được muối hay đường nên mới không gỡ nổi nhựa', 'Water cannot dissolve salt or sugar, so it cannot remove sap'),
                q('Thả thìa đường hay muối vào cốc nước rồi khuấy, chúng có tan không?', 'Stir a spoon of salt or sugar into a glass of water—does it dissolve?')],
              [q('Phải rửa tay dưới vòi nước thật lâu suốt cả buổi thì nhựa mới tan', 'Hands must stay under running water for hours before sap dissolves'),
                q('Nhựa mít không tan trong nước; chà lâu hơn có biến chất không tan thành chất tan không?', 'Jackfruit sap does not dissolve in water; does rubbing longer turn an insoluble substance soluble?')],
              [q('Chỉ cần đun nước nóng già rồi rửa là nhựa mít sẽ tan sạch ngay', 'Heating water very hot makes jackfruit sap dissolve clean at once'),
                q('Nước nóng có thể làm nhựa mềm đôi chút nhưng vẫn không hoà tan nhựa, lại còn dễ bỏng tay.', 'Hot water may soften sap slightly yet still cannot dissolve it, and it risks scalding skin.')],
              [q('Mỗi chất tan đòi hỏi dung môi hợp với nó; nước không hoà tan hết', 'Each solute needs a fitting solvent; water cannot dissolve all'),
                q('Nước chỉ là dung môi phổ biến nhất; chất giống dầu như nhựa mít không tan trong nước dù rửa lâu.', 'Water is only the most common solvent; oil-like sap will not dissolve in water however long you wash.'), true]
            ],
            q('Mỗi chất tan chỉ tan tốt trong dung môi phù hợp. Muối và đường tan tốt trong nước, còn chất nhựa dẻo trong nhựa mít không tan trong nước nên rửa lâu mấy nước cũng chỉ trượt qua.',
              'Each solute dissolves well only in a matching solvent. Salt and sugar dissolve in water, whereas resin in jackfruit sap does not, so washing longer still leaves it stuck.'),
            { svg: figP2, alt: q('Ba khung trung tính: chén nước muối, bàn tay dính nhựa dưới giọt nước và ô dấu hỏi về chỗ nhầm của Bảo.', 'Three neutral frames: bowl of salt water, sap-coated hand with water beads, and a question mark box asking where Bao is wrong.') }),
          mc('c8nm-p3', 'what-if',
            q('Giả sử tay An dính nước đường khô dẻo quánh chứ không phải nhựa mít, mà An lại xoa dầu ăn để gỡ. Kết quả sẽ ra sao?',
              'Suppose An’s hands have sticky dried sugar syrup instead of jackfruit sap, and An rubs cooking oil to remove it. What will happen?'),
            [
              [q('Đường không tan trong dầu nên tay vẫn dính; rửa nước ấm mới hợp', 'Sugar does not dissolve in oil so it stays sticky; warm water fits'),
                q('Đường tan tốt trong nước chứ không tan trong dầu ăn, nên xoa dầu chỉ thêm trơn mà vệt đường vẫn dính.', 'Sugar dissolves well in water rather than oil, so rubbing oil leaves the sticky syrup right on the skin.'), true],
              [q('Đường tan ngay vào dầu ăn giống hệt nhựa mít nên tay sạch bóng', 'Sugar dissolves fast in cooking oil just like sap, leaving hands clean'),
                q('Con thử nhớ xem đường khuấy trong dầu ăn có tan như khuấy trong nước không?', 'Think about stirring sugar into cooking oil: does it dissolve the way it does in water?')],
              [q('Dầu ăn và nước đường phản ứng thành xà phòng làm sạch cả bàn tay', 'Cooking oil and sugar syrup react into soap that cleans both hands'),
                q('Đường ăn trộn với dầu ăn ở nhiệt độ thường có tạo ra phản ứng hoá học thành xà phòng không?', 'Does mixing table sugar with cooking oil at room temperature cause a chemical reaction into soap?')],
              [q('Nước đường khô gặp dầu ăn thì cứng hẳn lại thành lớp vỏ như đá', 'Dried sugar syrup meets cooking oil and turns hard like solid stone'),
                q('Dầu ăn không làm đường hoá đá; dầu chỉ không hoà tan được vệt đường dính trên da.', 'Cooking oil does not turn sugar into stone; it simply fails to dissolve the sticky sugar on skin.')]
            ],
            q('Đường tan tốt trong nước, nhất là nước ấm, nhưng không tan trong dầu ăn. Xoa dầu lên tay dính nước đường không gỡ được đường mà còn khiến tay nhờn thêm.',
              'Sugar dissolves well in water, especially warm water, but not in cooking oil. Rubbing oil on sugary hands fails to remove the syrup and only adds grease.'),
            { svg: figP3, alt: q('Ba khung trung tính: bàn tay dính vệt nước đường, chai dầu ăn và ô dấu hỏi về kết quả.', 'Three neutral frames: hand with sticky syrup spots, cooking oil bottle, and a question mark box asking what happens.') }),
          {
            id: 'c8nm-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử dao và thớt dính 6 g nhựa mít. Lau giấy khô lấy đi được 2/3 lượng nhựa. Phần còn lại gỡ bằng dầu ăn, mỗi gam nhựa cần 4,5 g dầu. Cần bao nhiêu gam dầu ăn?',
              'Suppose a knife and board have 6 g of sap. Dry paper removes 2/3 of it. Cooking oil loosens the rest, needing 4.5 g of oil per gram of sap. How many grams of oil are needed?'),
            figure: { svg: figP4, alt: q('Dao dính nhựa và giấy lau bên cạnh hai khung ghi 6 g nhựa lau đi 2/3 và 4,5 g dầu mỗi gam; bên dưới hỏi cần bao nhiêu gam dầu ăn.', 'A sap-coated knife and wiping paper beside boxes showing 6 g with 2/3 wiped off and 4.5 g of oil per gram; below asks how many grams of oil are needed.') },
            answer: 9, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 27, feedback: q('27 g là lượng dầu cho cả 6 g nhựa ban đầu. Giấy khô đã lau bớt một phần rồi, còn lại mấy gam nhựa cần dùng dầu?', '27 g is the oil for all 6 g of sap at the start. Dry paper already wiped part away—how many grams of sap remain for oil?') },
              { value: 18, feedback: q('Con vừa tính dầu cho 2/3 lượng nhựa đã bị giấy khô lau mất rồi. Đề hỏi lượng dầu cho phần nhựa nào?', 'You calculated oil for the 2/3 of sap already wiped away by dry paper. Which part of the sap still needs oil?') },
              { value: 2, feedback: q('Đó mới là số gam nhựa còn sót sau khi lau giấy khô. Mỗi gam nhựa còn lại cần bao nhiêu gam dầu ăn?', 'That is only the grams of sap left after wiping with dry paper. How many grams of oil does each remaining gram of sap need?') }
            ],
            wrongFeedback: q('Sau khi giấy khô lấy đi 2/3 lượng nhựa thì còn lại mấy phần, và mỗi gam nhựa ấy cần bao nhiêu gam dầu ăn?', 'After dry paper removes 2/3 of the sap, how much sap remains, and how many grams of oil does each gram need?'),
            hint: q('Trong 6 g nhựa, giấy khô đã lau đi mấy gam, còn mấy gam nhựa cần gỡ bằng dầu ăn?', 'Out of 6 g of sap, how many grams did dry paper remove, and how many grams remain to loosen with oil?'),
            explain: q('Giấy khô lau đi 6 · 2/3 = 4 g nhựa, nên còn lại 6 − 4 = 2 g nhựa. Lượng dầu ăn cần dùng là 2 · 4,5 = 9 g.',
              'Dry paper wipes off 6 · 2/3 = 4 g of sap, leaving 6 − 4 = 2 g. The cooking oil needed is 2 · 4.5 = 9 g.')
          },
          {
            id: 'c8nm-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm việc làm sạch tay dính nhựa mít theo đúng thứ tự.',
              'Put these five steps for cleaning jackfruit sap off hands in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối mũi tên, trên ô 1 là tay dính nhựa mít và trên ô 5 là bàn tay sạch.', 'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows, with a sticky hand above box 1 and a clean hand above box 5.') },
            items: [
              { text: q('Lau bớt lớp nhựa dính trên tay bằng tờ giấy khô', 'Wipe excess sticky sap off the hands with dry paper') },
              { text: q('Xoa đều ít dầu ăn lên chỗ còn nhựa cho nhựa mềm ra', 'Rub a little cooking oil onto remaining sap to soften it') },
              { text: q('Lau sạch lớp dầu lẫn nhựa vừa mềm bằng tờ giấy sạch', 'Wipe off the oil-and-sap mix using clean paper') },
              { text: q('Thoa xà phòng lên hai bàn tay còn lớp dầu nhờn', 'Rub soap onto both hands coated with leftover oil') },
              { text: q('Xả tay dưới vòi nước sạch cho trôi hết bọt và dầu', 'Rinse hands under clean water to wash away foam and oil') }
            ],
            wrongFeedback: q('Con kiểm từng cặp việc: việc đứng trước đã làm xong thứ mà việc ngay sau cần chưa?', 'Check each pair of steps: has the earlier step finished what the next step needs?'),
            hint: q('Nên lau bớt nhựa khô trước hay xoa dầu trước, và phải thoa xà phòng khi tay còn nhựa hay lúc chỉ còn lớp dầu mỏng?', 'Should you wipe dry sap before rubbing oil, and apply soap while thick sap remains or when only a thin oil film is left?'),
            explain: q('Lau bớt nhựa bằng giấy khô giúp tốn ít dầu hơn. Tiếp theo xoa dầu làm mềm nhựa, lau lớp dầu lẫn nhựa bằng giấy sạch, rồi thoa xà phòng và xả nước để cuốn lớp dầu mỏng đi.',
              'Wiping dry first cuts down the oil needed. Next, oil softens remaining sap, clean paper removes the mix, and soap with water rinses away the thin oil film.')
          },
          mc('c8nm-p6', 'real-world',
            q('Bảng ghi bốn cách rửa tay dính nhựa mít (giả sử), mỗi cách gồm bước đầu và bước sau. Cách nào dễ sạch cả nhựa lẫn dầu nhờn nhất?',
              'The table lists four made-up ways to wash jackfruit sap off hands, each with a first step and a second step. Which way removes both sap and grease best?'),
            [
              [q('Cách A vì rửa nước lã hai lượt liên tiếp cho nhựa trôi hết', 'Way A because two plain water washes rinse all sap away'),
                q('Nhựa mít có tan trong nước lã không mà rửa hai lượt nước sẽ hết dính?', 'Does jackfruit sap dissolve in plain water so two rinses remove it?')],
              [q('Cách B vì đã xoa dầu ăn gỡ nhựa rồi xả lại bằng nước lã', 'Way B because oil loosens sap and plain water rinses oil'),
                q('Dầu ăn gỡ được nhựa, nhưng xả mỗi nước lã có cuốn trôi được lớp dầu nhờn còn lại không?', 'Oil loosens the sap, yet can plain water alone wash away the leftover greasy oil?')],
              [q('Cách C vì dầu và giấy gỡ nhựa, rồi xà phòng cuốn lớp nhờn', 'Way C because oil and paper lift sap, then soap lifts oil'),
                q('Bước đầu gỡ và lau đi lớp nhựa, bước sau dùng xà phòng và nước cuốn nốt lớp dầu mỏng.', 'Step one loosens and wipes off sap; step two uses soap and water to carry away the thin oil film.'), true],
              [q('Cách D vì nước đường làm mềm nhựa trước khi rửa xà phòng', 'Way D because sugar water softens sap before soap washing'),
                q('Nước đường có hoà tan được chất nhựa giống dầu trong nhựa mít không?', 'Can sugar water dissolve the oil-like resin in jackfruit sap?')]
            ],
            q('Cách A và D không có dung môi hợp để gỡ nhựa mít, còn cách B vẫn để lại lớp dầu nhờn vì chỉ xả nước lã. Chỉ cách C gỡ được nhựa bằng dầu ăn và giấy rồi rửa hết dầu bằng xà phòng với nước.',
              'Ways A and D lack a fitting solvent for jackfruit sap, while Way B leaves grease behind by rinsing with plain water. Only Way C removes sap with oil and paper, then lifts the oil with soap and water.'),
            { svg: figP6, alt: q('Bảng bốn cách rửa tay: A nước lã rồi nước lã; B xoa dầu ăn rồi nước lã; C xoa dầu ăn lau giấy rồi xà phòng và nước; D nước đường rồi xà phòng và nước.', 'Table of four hand-washing ways: A plain water then plain water; B cooking oil then plain water; C cooking oil and paper then soap and water; D sugar water then soap and water.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế quanh việc bổ mít, xử lí vết nhựa và rửa sạch dầu ăn. Các tình huống và tên người đều là giả sử.',
          'Three real-world situations around cutting jackfruit, treating sap stains, and washing off oil. All scenarios and names are made up.'),
        questions: [
          mc('c8nm-a1', 'real-world',
            q('Giả sử nhà Mai sắp bổ một quả mít to nhiều nhựa. Trong bốn cách chuẩn bị sau, cách nào giúp đỡ dính nhựa và an toàn nhất?',
              'Suppose Mai’s family is about to cut a large, sticky jackfruit. Which preparation best reduces sticking and stays safest?'),
            [
              [q('Nhúng tay vào chậu nước đường trước để nhựa trượt ra ngoài', 'Dip hands in sugar water first so sap slides straight off'),
                q('Nước đường không tạo lớp ngăn giống dầu, khô đi còn làm tay dính thêm vì đường.', 'Sugar water gives no oily barrier and dries sticky itself because of the sugar.')],
              [q('Người lớn thoa mỏng dầu ăn lên dao và tay, để sẵn giấy lau', 'Adults coat the knife and hands thinly with oil, paper ready'),
                q('Lớp dầu mỏng ngăn nhựa dính chặt vào dao và da, giấy khô để lau ngay khi cần; chỉ người lớn cầm dao.', 'A thin oil film stops sap sticking to knife and skin, paper wipes excess, and only adults hold the knife.'), true],
              [q('Cứ bổ bình thường, để nhựa khô cứng hẳn trên tay rồi lấy dao cạo', 'Cut as usual, let sap dry hard on skin, then scrape with a knife'),
                q('Dùng lưỡi dao sắc cạo lên da tay có an toàn không, và để nhựa khô có dễ gỡ hơn không?', 'Is scraping a sharp knife blade across skin safe, and is dried sap any easier to remove?')],
              [q('Chuẩn bị sẵn chai xăng để lát nữa rửa sạch tay dính nhựa thật nhanh', 'Keep a bottle of petrol ready afterwards to wash sticky hands fast'),
                q('Xăng rất dễ bắt lửa và hại da tay. Có nên dùng xăng để rửa tay không?', 'Petrol catches fire easily and harms skin. Should petrol ever be used to wash hands?')]
            ],
            q('Thoa lớp dầu mỏng lên tay và dao trước giúp nhựa mít chạm lớp dầu nên khó bám chặt, và giấy khô giúp lau gọn. Chỉ người lớn cầm dao bổ mít, và không dùng xăng để rửa tay.',
              'Coating hands and knife thinly with oil stops sap from gripping tightly, while dry paper wipes it cleanly. Only adults handle the knife, and petrol must never be used on skin.'),
            { svg: figA1, alt: q('Quả mít xanh và con dao bên trái chỉ mũi tên sang ô dấu hỏi hỏi cách chuẩn bị trước khi bổ.', 'A green jackfruit and knife on the left point to a question mark box asking how to prepare before cutting.') }),
          mc('c8nm-a2', 'real-world',
            q('Giả sử áo bạn Huy dính một vệt nhựa mít nhỏ và một vệt nước ngọt có đường. Cách xử lí nào hợp lí cho từng vệt?',
              'Suppose Huy’s shirt gets one small jackfruit sap stain and one sugary soft-drink stain. Which treatment suits each stain?'),
            [
              [q('Ngâm cả hai vệt vào dầu ăn, lau giấy rồi phơi nắng luôn', 'Soak both stains in cooking oil, wipe paper, then dry'),
                q('Đường trong nước ngọt có tan trong dầu ăn không, và không giặt xà phòng thì dầu trên áo đi đâu?', 'Does sugar in the soft drink dissolve in oil, and without soap where does the oil on fabric go?')],
              [q('Chà mạnh cả hai vệt dưới vòi nước lã cho tới khi sạch hẳn', 'Scrub both stains hard under plain tap water until gone'),
                q('Nước lã rửa được vệt nước ngọt có đường, nhưng còn vệt nhựa mít thì nước có hoà tan được không?', 'Plain water washes out the sugary drink, yet can water dissolve the jackfruit sap stain?')],
              [q('Chấm dầu ăn vào vệt nước ngọt, còn vệt nhựa mít xả nước lã', 'Dab oil on the soft-drink stain, rinse sap with plain water'),
                q('Con kiểm xem vệt nào tan trong nước và vệt nào giống dầu cần dầu ăn gỡ.', 'Check which stain dissolves in water and which oil-like stain needs cooking oil.')],
              [q('Vệt nhựa chấm dầu, lau, giặt xà phòng; nước ngọt xả nước', 'Sap: dab oil, wipe, wash with soap; drink: rinse in water'),
                q('Mỗi vệt dùng đúng dung môi hợp với nó: dầu ăn và xà phòng cho nhựa mít, nước cho vệt nước ngọt.', 'Each stain gets its matching solvent: oil then soap for sap, and water for the sugary drink.'), true]
            ],
            q('Vệt nước ngọt chứa đường tan tốt trong nước nên xả nước là sạch. Vệt nhựa mít không tan trong nước nên cần chấm ít dầu ăn làm mềm, lau bớt rồi giặt xà phòng để cuốn dầu đi.',
              'The sugary soft-drink stain dissolves easily in water. The jackfruit sap stain resists water, so dabbing a little cooking oil, wiping, and washing with soap removes both sap and oil.'),
            { svg: figA2, alt: q('Chiếc áo có một vệt nhựa mít và một vệt nước ngọt chỉ mũi tên sang ô dấu hỏi hỏi cách xử lí.', 'A shirt with a jackfruit sap stain and a soft-drink stain points to a question mark box asking how to treat them.') }),
          {
            id: 'c8nm-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con hỏi: “Dầu ăn cũng làm tay nhờn, vậy xoa dầu lên tay dính nhựa mít chẳng phải bẩn thêm sao?” Con trả lời bạn thế nào?',
              'A friend asks: “Cooking oil makes hands greasy too, so won’t rubbing oil onto sticky jackfruit sap just make them dirtier?” How do you reply?'),
            figure: { svg: figA3, alt: q('Ba khung trung tính: bàn tay dính nhựa mít, chai dầu ăn và ô dấu hỏi về chuyện xoa dầu có làm bẩn thêm không.', 'Three neutral frames: sticky sap-stained hand, cooking oil bottle, and a question mark box asking if rubbing oil makes hands dirtier.') },
            points: [
              q('Nước lã không gỡ được nhựa mít, còn dầu ăn làm nhựa mềm, tan một phần để lau đi.', 'Plain water fails on sap, while oil softens and partly dissolves it to wipe off.'),
              q('Sau khi lau lớp dầu lẫn nhựa bằng giấy, tay chỉ còn lớp dầu mỏng dễ xử lí hơn.', 'After wiping oil and sap with paper, only a thin oil film stays—far easier to wash.'),
              q('Xà phòng bao quanh giọt dầu thành nhũ tương nên nước rửa sạch lớp dầu còn lại.', 'Soap wraps oil drops into an emulsion so water rinses the leftover oil cleanly.')
            ],
            model: q('Nhựa mít kị nước nên rửa nước lã mãi không ra. Xoa dầu ăn làm nhựa mềm và tan một phần, lau bằng giấy là nhựa đi theo dầu. Tay chỉ còn lớp dầu mỏng; lớp dầu này rửa bằng xà phòng với nước là sạch hết nhờn, vì xà phòng bao quanh giọt dầu cho nước cuốn trôi.',
              'Jackfruit sap resists water, so plain water fails. Rubbing cooking oil softens and partly dissolves the sap so paper wipes both away. Only a thin oil film stays, and soap with water washes that off cleanly by wrapping tiny oil drops for water to carry away.'),
            explain: q('Câu trả lời tốt nêu được: nước không gỡ được nhựa mít, dầu ăn làm nhựa mềm và lau theo giấy, còn lớp dầu mỏng dễ rửa sạch bằng xà phòng với nước nhờ tạo nhũ tương.',
              'A strong answer covers all three steps: water fails on sap, cooking oil softens sap to wipe away on paper, and soap with water removes the leftover oil as an emulsion.')
          }
        ],
        mission: q('Ở nhà (cùng người lớn): đặt hai chén nhỏ, một chén nước, một chén dầu ăn. Cho vào mỗi chén nửa muỗng đường, khuấy 1 phút, xem chén nào đường tan. Tiếp theo nhỏ vào mỗi chén một giọt dầu mè có màu (hoặc dầu điều), xem giọt ấy tan vào chén nào. Vẽ lại hai chén và viết 2 câu về dung môi hợp với từng chất; xong thì dùng giấy thấm dầu bỏ thùng rác, không đổ dầu xuống cống.',
          'At home (with an adult): set out two small bowls, one with water and one with cooking oil. Add half a spoon of sugar to each, stir for 1 minute, and see which bowl dissolves sugar. Next add one drop of coloured sesame oil (or annatto oil) to each and see where it blends in. Draw both bowls and write 2 sentences on the fitting solvent for each; afterwards blot the oil with paper into the bin, never down the drain.')
      },
      review: {
        cards: [
          { id: 'c8nm-r1', front: q('Vì sao rửa tay dính nhựa mít bằng nước lã mãi không ra?', 'Why does plain water fail to wash sticky jackfruit sap off hands?'),
            back: q('Nhựa mít chứa nhiều chất nhựa dẻo và rất ít cao su thiên nhiên. Các chất này giống dầu mỡ nên không tan trong nước; nước chỉ trượt qua.', 'Jackfruit sap holds a lot of resin and very little natural rubber. These oil-like substances do not dissolve in water, so water just slides past.') },
          { id: 'c8nm-r2', front: q('Quy tắc gần đúng về dung môi là gì, và dầu ăn gỡ nhựa mít thế nào?', 'What is the rough solvent rule, and how does cooking oil loosen jackfruit sap?'),
            back: q('Chất giống nhau dễ tan vào nhau: muối, đường tan trong nước, còn dầu mỡ, nhựa cây hợp với dầu. Dầu ăn làm nhựa mềm, tan một phần rồi rời da trôi theo dầu (biến đổi vật lí).', 'Like substances dissolve better in each other: salt and sugar dissolve in water, while oils and resins suit oil. Cooking oil softens and partly dissolves sap off skin (a physical change).') },
          { id: 'c8nm-r3', front: q('Vì sao rửa xà phòng với nước lại hết nhờn, và nước rửa là hỗn hợp gì?', 'Why do soap and water remove leftover oil, and what mixture is the rinse water?'),
            back: q('Hạt xà phòng có một đầu ưa nước, một đầu ưa dầu nên bao quanh các giọt dầu nhỏ để nước cuốn đi. Nước rửa đục là nhũ tương, không phải dung dịch.', 'Soap particles have a water-loving end and an oil-loving end, wrapping tiny oil drops for water to carry off. The cloudy rinse water is an emulsion, not a solution.') },
          { id: 'c8nm-r4', front: q('Thứ tự làm sạch tay dính nhựa mít và cách phòng dính trước khi bổ mít?', 'What is the order for cleaning sap off hands, and how can you prevent sticking before cutting?'),
            back: q('Lau bớt nhựa bằng giấy khô, xoa dầu ăn, lau sạch bằng giấy rồi rửa xà phòng với nước. Trước khi bổ, người lớn thoa lớp dầu mỏng lên tay và dao.', 'Wipe excess sap with dry paper, rub cooking oil, wipe clean with paper, then wash with soap and water. Before cutting, adults coat hands and knife thinly with oil.') },
          { id: 'c8nm-r5', front: q('Cần nhớ những nguyên tắc an toàn và vệ sinh nào khi xử lí nhựa mít và dầu ăn?', 'What safety and disposal rules apply when handling jackfruit sap and cooking oil?'),
            back: q('Không dùng xăng, dầu hoả rửa tay vì dễ cháy và hại da; chỉ người lớn cầm dao bổ mít; lau ngay sàn dính dầu kẻo trượt; giấy dính dầu bỏ thùng rác, không đổ dầu xuống cống.', 'Never use petrol or kerosene on hands (flammable and harmful to skin); only adults hold the knife; wipe oily floors right away; put oily paper in the bin, never pour oil down the drain.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
