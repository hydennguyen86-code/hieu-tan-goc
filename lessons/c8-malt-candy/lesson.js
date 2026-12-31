/* Lesson: c8-malt-candy — Không thêm đường, sao mạch nha vẫn ngọt? /
 * No sugar added, so why is malt candy sweet?:
 * vì sao xôi nếp vốn nhạt nhưng trộn mầm thóc giã rồi ủ ấm lại ngọt (enzyme amylase trong mầm
 * thóc cắt tinh bột thành đường maltose, một phản ứng hoá học); vì sao enzyme là chất xúc tác
 * không bị dùng hết, giã nhỏ mầm làm tăng diện tích tiếp xúc, ủ quanh 60 °C thì nhanh còn đun sôi
 * trước khi ủ làm hỏng enzyme; vì sao bước nấu cô đặc chỉ là nước bay hơi (biến đổi vật lí)
 * chứ không sinh thêm đường; cách đọc phép thử iodine, tính giờ ủ, thiết kế thử nghiệm công bằng
 * và an toàn quanh nồi mạch nha nóng cùng dung dịch iodine
 * (bài mở rộng của phần Phản ứng hoá học và Tốc độ phản ứng, chất xúc tác, KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Báo Nông nghiệp và Môi trường (10/09/2017), làng Quan Đình (Bắc Ninh),
 *   https://nongnghiepmoitruong.vn/nghe-nau-keo-mach-nha-o-vung-kinh-bac-d201819.html [trích]:
 *   ủ thóc 2–3 ngày nứt mầm; mầm phơi khô, băm nhỏ; đồ xôi nếp để nguội, trộn mầm; 7 lạng mầm khô
 *   cho 14 kg gạo nếp; ngâm qua đêm trong nước ba sôi hai lạnh, đậy kín; sáng nếm thấy ngọt; ép lấy
 *   nước, bã cho vật nuôi ăn; nấu, quấy liền tay; thử bằng cách nhỏ giọt kẹo vào nước nguội.
 * - UBND phường Cẩm Thành (Quảng Ngãi, 09/01/2026),
 *   https://camthanh.quangngai.gov.vn/gioi-thieu/tin-tuc/van-hoa-xa-hoi/mach-nha-mon-qua-tu-dong-ruong.html [trích]:
 *   ba giai đoạn: ngâm thóc thành mộng; nấu, ép, lọc; cô đặc; có nơi dùng 1 kg mộng cho 5 kg gạo nếp;
 *   ủ qua đêm; cô khoảng 8 giờ; giọt nhỏ vào nước không tan.
 * - VnExpress (29/06/2017), mạch nha Mộ Đức,
 *   https://vnexpress.net/thoi-su/bi-quyet-lam-mach-nha-deo-quanh-cua-nguoi-quang-ngai-3606385.html [trích]:
 *   mầm phơi khô, xay nhỏ; tỉ lệ 5 kg nếp với 1 kg mầm; ủ qua đêm hỗn hợp mềm ra, ép lấy nước rồi đun.
 * - Ngôi sao / VnExpress (29/09/2021),
 *   https://ngoisao.vnexpress.net/co-gai-sai-gon-danh-nua-thang-lam-mach-nha-4363927.html [trích]:
 *   ủ 13–15 tiếng, nhiệt độ ủ khoảng 60 °C; mầm khô xay nhỏ.
 * - IRRI, The Morphology and Varietal Characteristics of the Rice Plant (1965),
 *   http://books.irri.org/9711040085_content.pdf [trích]: tinh bột gạo nếp gần như toàn amylopectin,
 *   gặp iodine loãng hoá nâu đỏ; gạo tẻ có amylose nên hoá xanh đậm.
 * - Sở Giáo dục Hồng Kông, bài thực hành 12,
 *   https://cd1.edb.hkedcity.net/cd/science/biology/resources/l&t2/practical/Practical-12.pdf [trích]:
 *   hạt đang nảy mầm có nhiều amylase; amylase cắt tinh bột, sản phẩm chủ yếu là maltose; tinh bột
 *   gặp iodine màu xanh đen, khi đã bị cắt hết thì không còn màu đó; thử ở 0, 10, 20, 30, 40, 60, 100 °C.
 * - Đại học Mở (Anh),
 *   https://www.open.edu/openlearn/mod/oucontent/view.php?id=83423&section=1.4 [trích]:
 *   hạt nảy mầm hoạt hoá enzyme biến tinh bột thành đường cho cây non; enzyme tạo maltose làm việc tốt
 *   ở khoảng 62–67 °C.
 * - ASE (Hội Giáo dục Khoa học Anh), Topic 20,
 *   https://www.ase.org.uk/download/file/fid/18920 [trích]:
 *   phần lớn enzyme hỏng khi đun sôi khoảng 5 phút; hạt chưa nảy mầm thì enzyme này chưa hoạt động.
 *
 * Lưu ý thuật ngữ: một số bài báo tiếng Việt gọi bước ủ là "lên men"; trong bài này gọi đúng bản chất
 * khoa học là enzyme cắt tinh bột thành đường maltose.
 * Quy ước số liệu: mọi khối lượng, tốc độ cắt tinh bột, bảng mẫu thử và tình huống trong trò chơi
 * và bài tập là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-malt-candy/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, pot = D.pot, grain = D.grain,
    gauge = D.gauge, thermometer = D.thermometer, flame = D.flame, steam = D.steam,
    crossMark = D.crossMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', INDIGO = '#1e3a8a',
    GREEN = '#15803d', LINE = '#334155', SURF = '#0284c7', AMBER = '#d97706',
    SLATE = '#64748b', CLAY = '#b45309', RICE = '#fef9c3', SYRUP = '#f59e0b',
    SPROUT = '#65a30d';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|L|mL|cm|m|%|°C|phút|giờ|ngày|lạng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (g|kg|L|mL|cm|m|%|°C|minutes?|hours?|days?|min)(?![a-z²³])/g, '$1\u00a0$2');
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
  function jar(x, y, w, h, fill) {
    return rect(x + w * 0.14, y, w * 0.72, 10, CLAY, LINE, 2, 3) +
      rect(x, y + 10, w, h - 10, '#ffffff', LINE, 2.2, 10) +
      rect(x + 5, y + 22, w - 10, h - 27, fill || SYRUP, null, 0, 6);
  }
  function bowl(cx, y, w, h, fill) {
    return '<path d="M' + (cx - w / 2) + ',' + y + ' Q' + (cx - w / 2) + ',' + (y + h) + ' ' + cx + ',' + (y + h) +
      ' Q' + (cx + w / 2) + ',' + (y + h) + ' ' + (cx + w / 2) + ',' + y + ' Z" fill="' + (fill || '#e2e8f0') +
      '" stroke="' + LINE + '" stroke-width="2.2"/>' +
      '<ellipse cx="' + cx + '" cy="' + y + '" rx="' + (w / 2) + '" ry="9" fill="' + RICE + '" stroke="' + LINE + '" stroke-width="2"/>';
  }

  /* ---------- hook figure: sticky rice + sprouts -> ? -> sweet malt jar ---------- */
  var figHook = card(
    bowl(68, 92, 74, 48, '#cbd5e1') +
    grain(104, 134, true) +
    go(136, 102, 158, 102, SURF, 4) +
    rect(164, 52, 72, 98, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(200, 114, '?', RED, 38) +
    go(242, 102, 266, 102, SURF, 4) +
    jar(282, 54, 72, 94, SYRUP) +
    lab(96, 198, 'xôi và mầm', 'rice + sprouts', INK) +
    lab(304, 198, 'kẹo mạch nha', 'malt candy', AMBER),
    236
  );

  /* ---------- learning part 1: long starch chain -> sprouting grain -> mix & rest ---------- */
  var figStarch = card(
    path('M60,96 H340', AMBER, 5) +
    dot(60, 96, 14, RICE, AMBER) + dot(100, 96, 14, RICE, AMBER) +
    dot(140, 96, 14, RICE, AMBER) + dot(180, 96, 14, RICE, AMBER) +
    dot(220, 96, 14, RICE, AMBER) + dot(260, 96, 14, RICE, AMBER) +
    dot(300, 96, 14, RICE, AMBER) + dot(340, 96, 14, RICE, AMBER) +
    lab(200, 196, 'tinh bột: chuỗi rất dài', 'starch: very long chain', INK),
    240
  );

  var figSprout = card(
    grain(104, 104, false) +
    go(148, 104, 208, 104, SURF, 5) +
    grain(274, 104, true) +
    dot(256, 76, 5, SPROUT) + dot(288, 72, 5, SPROUT) + dot(314, 104, 5, SPROUT) +
    lab(104, 196, 'hạt thóc', 'rice grain', LINE) +
    lab(290, 196, 'mầm có enzyme', 'sprout: enzyme', GREEN),
    240
  );

  var figMix = card(
    bowl(84, 82, 74, 44, '#cbd5e1') +
    dot(58, 142, 4, SPROUT) + dot(72, 146, 4, SPROUT) + dot(86, 142, 4, SPROUT) + dot(100, 146, 4, SPROUT) +
    go(138, 104, 194, 104, SURF, 5) +
    pot(284, 62, 106, 90, RICE, CLAY, CLAY) +
    dot(258, 106, 4, SPROUT) + dot(284, 114, 4, SPROUT) + dot(310, 106, 4, SPROUT) +
    dot(270, 130, 4, SPROUT) + dot(298, 130, 4, SPROUT) +
    lab(94, 196, 'xôi + mầm', 'rice + malt', INK) +
    lab(294, 196, 'ủ qua đêm', 'rest overnight', BLUE),
    240
  );

  /* ---------- learning part 2: cut starch -> catalyst ratio -> temperature ---------- */
  var figCut = card(
    path('M76,54 H324', AMBER, 4) +
    dot(76, 54, 12, RICE, AMBER) + dot(126, 54, 12, RICE, AMBER) +
    dot(176, 54, 12, RICE, AMBER) + dot(224, 54, 12, RICE, AMBER) +
    dot(274, 54, 12, RICE, AMBER) + dot(324, 54, 12, RICE, AMBER) +
    go(200, 78, 200, 112, GREEN, 5) +
    dot(232, 95, 7, SPROUT, GREEN) +
    path('M74,142 H104', AMBER, 4) + dot(74, 142, 12, '#fde047', AMBER) + dot(104, 142, 12, '#fde047', AMBER) +
    path('M185,142 H215', AMBER, 4) + dot(185, 142, 12, '#fde047', AMBER) + dot(215, 142, 12, '#fde047', AMBER) +
    path('M296,142 H326', AMBER, 4) + dot(296, 142, 12, '#fde047', AMBER) + dot(326, 142, 12, '#fde047', AMBER) +
    lab(200, 196, 'cắt tinh bột → maltose', 'cut starch → maltose', AMBER),
    240
  );

  var figCatalyst = card(
    bowl(80, 108, 44, 24, '#d9f99d') +
    dot(72, 106, 3, SPROUT) + dot(80, 104, 3, SPROUT) + dot(88, 106, 3, SPROUT) +
    go(118, 106, 168, 106, GREEN, 5) +
    pot(274, 46, 148, 112, RICE, CLAY, CLAY) +
    dot(232, 96, 3.5, SPROUT) + dot(274, 102, 3.5, SPROUT) + dot(316, 96, 3.5, SPROUT) +
    dot(252, 128, 3.5, SPROUT) + dot(296, 128, 3.5, SPROUT) +
    lab(84, 196, 'ít mầm', 'little malt', GREEN) +
    lab(274, 196, 'cả nồi xôi lớn', 'whole big pot', AMBER),
    240
  );

  var figTemp = card(
    thermometer(44, 46, 102, 0.22, SURF) +
    gauge(66, 62, 48, 76, 1, SLATE) +
    path('M134,20 V168', '#cbd5e1', 2) +
    thermometer(174, 46, 102, 0.6, AMBER) +
    gauge(196, 62, 48, 76, 3, GREEN) +
    path('M266,20 V168', '#cbd5e1', 2) +
    thermometer(304, 46, 102, 0.96, RED) +
    crossMark(346, 100, 14) +
    lab(68, 198, 'Nguội', 'Cool', BLUE) +
    same(200, 206, '60 °C', AMBER, 22) +
    lab(332, 198, 'Đun sôi', 'Boiled', RED),
    244
  );

  /* ---------- learning part 3: press liquid -> boil down -> physical vs chemical ---------- */
  var figPress = card(
    rect(56, 38, 84, 62, '#e2e8f0', LINE, 2.2, 14) +
    dot(88, 116, 4, SYRUP) + dot(100, 128, 4, SYRUP) + dot(96, 140, 4, SYRUP) +
    go(158, 96, 212, 96, SURF, 5) +
    jar(232, 54, 62, 94, '#fde047') +
    rect(310, 112, 58, 36, '#e2e8f0', SLATE, 2, 10) +
    dot(328, 126, 3, SLATE) + dot(344, 130, 3, SLATE) + dot(352, 122, 3, SLATE) +
    lab(200, 196, 'ép lấy nước, tách bã', 'press liquid, keep pulp', AMBER),
    240
  );

  var figBoilDown = card(
    pot(94, 58, 96, 78, '#fef08a', LINE) +
    flame(94, 152) +
    steam(196, 76) +
    go(162, 102, 228, 102, AMBER, 5) +
    rect(256, 64, 96, 72, LINE, LINE, 2.2, 8) +
    rect(262, 74, 84, 56, '#f8fafc', LINE, 1.5, 4) +
    rect(262, 104, 84, 26, '#d97706', null, 0, 4) +
    rect(252, 58, 104, 8, LINE, LINE, 2, 4) +
    flame(304, 152) +
    lab(96, 196, 'nước loãng', 'thin liquid', LINE) +
    lab(304, 196, 'sánh đặc dần', 'thickens up', AMBER),
    240
  );

  var figPhysChem = card(
    path('M38,62 H162', AMBER, 3.5) +
    dot(44, 62, 8, RICE, AMBER) + dot(80, 62, 8, RICE, AMBER) + dot(116, 62, 8, RICE, AMBER) + dot(152, 62, 8, RICE, AMBER) +
    go(100, 80, 100, 112, GREEN, 4) +
    dot(64, 134, 8, '#fde047', AMBER) + dot(84, 134, 8, '#fde047', AMBER) +
    dot(118, 134, 8, '#fde047', AMBER) + dot(138, 134, 8, '#fde047', AMBER) +
    path('M200,18 V168', '#cbd5e1', 2) +
    steam(300, 74) +
    pot(300, 84, 84, 64, SYRUP, LINE) +
    lab(100, 196, 'ủ: hoá học', 'rest: chemical', GREEN) +
    lab(300, 196, 'cô: vật lí', 'boil: physical', BLUE),
    240
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    pot(74, 42, 72, 74, RICE, CLAY, CLAY) +
    go(118, 78, 150, 78, SURF, 5) +
    same(200, 86, '60 °C', AMBER, 22) +
    go(250, 78, 284, 78, SURF, 5) +
    jar(296, 36, 66, 82, SYRUP) +
    path('M20,136 H380', '#cbd5e1', 2) +
    path('M200,144 V266', '#cbd5e1', 2) +
    lab(100, 174, 'cắt tinh bột', 'cuts starch', GREEN) +
    lab(300, 174, 'xúc tác bền', 'reusable', BLUE) +
    lab(100, 232, 'chỉ bay hơi', 'just boils off', AMBER) +
    lab(300, 232, 'tránh bỏng', 'avoid burns', RED),
    274
  );

  /* ---------- question figures (NO answers shown!) ---------- */
  var figC1 = card(
    rect(14, 24, 112, 122, '#ffffff', SLATE, 2, 10) +
    pot(70, 56, 68, 66, '#fde047', CLAY, CLAY) +
    dot(58, 90, 3, SPROUT) + dot(82, 92, 3, SPROUT) + dot(70, 104, 3, SPROUT) +
    rect(144, 24, 112, 122, '#ffffff', SLATE, 2, 10) +
    pot(200, 56, 68, 66, RICE, CLAY, CLAY) +
    rect(274, 24, 112, 122, '#ffffff', SLATE, 2, 10) +
    grain(312, 76, true) + grain(324, 108, true) +
    lab(70, 174, 'có mầm', 'with malt', INK) +
    lab(200, 174, 'chỉ xôi', 'rice only', INK) +
    lab(330, 174, 'chỉ mầm', 'malt only', INK) +
    lab(200, 228, 'vị ngọt từ đâu?', 'sweet from where?', RED),
    264
  );

  var figC2 = card(
    thermometer(48, 44, 108, 0.14, SURF) +
    pot(126, 56, 90, 86, RICE, CLAY, CLAY) +
    dot(106, 98, 3.5, SPROUT) + dot(142, 102, 3.5, SPROUT) + dot(124, 120, 3.5, SPROUT) +
    go(188, 100, 242, 100, SURF, 5) +
    rect(258, 46, 110, 106, '#ffffff', SLATE, 2.2, 12, ' stroke-dasharray="6 4"') +
    same(313, 112, '?', RED, 38) +
    lab(200, 198, 'đêm lạnh: làm sao?', 'cold night: what to do?', BLUE),
    244
  );

  var figP1 = card(
    rect(46, 56, 108, 94, '#ffffff', SLATE, 2.2, 12, ' stroke-dasharray="6 4"') +
    same(100, 116, '?', RED, 38) +
    path('M200,34 V168', '#cbd5e1', 2) +
    pot(300, 58, 98, 92, RICE, CLAY, CLAY) +
    dot(278, 102, 4, SPROUT) + dot(302, 106, 4, SPROUT) + dot(322, 100, 4, SPROUT) +
    dot(290, 124, 4, SPROUT) + dot(314, 126, 4, SPROUT) +
    lab(100, 200, 'Bài trước', 'Prior lesson', BLUE) +
    lab(300, 200, 'Enzyme mầm', 'Sprout enzyme', GREEN),
    248
  );

  var figP2 = card(
    pot(80, 56, 84, 72, '#fecaca', LINE) +
    dot(68, 92, 4, '#ffffff', RED) + dot(92, 86, 4, '#ffffff', RED) +
    flame(80, 144) +
    go(136, 98, 176, 98, RED, 5) +
    pot(228, 56, 80, 84, RICE, CLAY, CLAY) +
    rect(294, 52, 84, 96, '#ffffff', RED, 2, 10, ' stroke-dasharray="6 4"') +
    same(336, 114, '?', RED, 36) +
    lab(200, 198, 'luộc mầm 20 phút: nhạt', 'boiled 20 min: plain', RED),
    244
  );

  var figP3 = card(
    pot(96, 52, 98, 96, RICE, CLAY, CLAY) +
    grain(76, 96, true) + grain(94, 116, true) +
    go(166, 102, 224, 102, SURF, 5) +
    rect(244, 48, 128, 104, '#ffffff', SLATE, 2.2, 12, ' stroke-dasharray="6 4"') +
    same(308, 114, '?', RED, 38) +
    lab(96, 198, 'mầm nguyên', 'whole sprouts', GREEN) +
    lab(308, 198, 'ngọt sao?', 'how fast?', RED),
    244
  );

  var figP4 = card(
    pot(68, 46, 86, 96, RICE, CLAY, CLAY) +
    rect(134, 16, 250, 56, '#e0f2fe', SURF, 2, 10) +
    lab(259, 39, '3 kg tinh bột', '3 kg starch', BLUE) +
    rect(134, 84, 250, 56, '#fef9c3', AMBER, 2, 10) +
    lab(259, 107, '0,4 kg / giờ', '0.4 kg / hour', AMBER) +
    rect(14, 166, 180, 58, '#f1f5f9', SLATE, 2, 10) +
    lab(104, 190, 'cắt ≥ 90%', 'cut ≥ 90%', INK) +
    rect(204, 166, 182, 58, '#ffffff', RED, 2, 10, ' stroke-dasharray="6 4"') +
    lab(295, 190, 'mấy giờ?', 'how many h?', RED),
    244
  );

  var figP5 = card(
    grain(44, 30, true) +
    jar(336, 10, 40, 48, SYRUP) +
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
    rect(10, 10, 58, 56, '#e0f2fe', SURF, 2, 8) + lab(39, 33, 'Mẫu', 'No.', BLUE) +
    rect(74, 10, 166, 56, '#e0f2fe', SURF, 2, 8) + lab(157, 33, 'Màu iodine', 'Iodine', BLUE) +
    rect(246, 10, 144, 56, '#e0f2fe', SURF, 2, 8) + lab(318, 33, 'Vị nếm', 'Taste', BLUE) +
    rect(10, 72, 58, 56, '#ffffff', SLATE, 2, 8, ' class="sample-row"') + same(39, 108, '1', INK, 22) +
    rect(74, 72, 166, 56, '#fecaca', SLATE, 2, 8) + lab(157, 95, 'Nâu đỏ', 'Reddish', '#7f1d1d') +
    rect(246, 72, 144, 56, '#ffffff', SLATE, 2, 8) + lab(318, 95, 'Hơi ngọt', 'Mild sweet', INK) +
    rect(10, 134, 58, 56, '#ffffff', SLATE, 2, 8, ' class="sample-row"') + same(39, 170, '2', INK, 22) +
    rect(74, 134, 166, 56, '#fecaca', SLATE, 2, 8) + lab(157, 157, 'Nâu đỏ', 'Reddish', '#7f1d1d') +
    rect(246, 134, 144, 56, '#ffffff', SLATE, 2, 8) + lab(318, 157, 'Nhạt', 'Plain', INK) +
    rect(10, 196, 58, 56, '#ffffff', SLATE, 2, 8, ' class="sample-row"') + same(39, 232, '3', INK, 22) +
    rect(74, 196, 166, 56, '#fef9c3', SLATE, 2, 8) + lab(157, 219, 'Vàng nhạt', 'Pale yellow', AMBER) +
    rect(246, 196, 144, 56, '#ffffff', SLATE, 2, 8) + lab(318, 219, 'Ngọt rõ', 'Sweet', INK) +
    rect(10, 258, 58, 56, '#ffffff', SLATE, 2, 8, ' class="sample-row"') + same(39, 294, '4', INK, 22) +
    rect(74, 258, 166, 56, '#fef9c3', SLATE, 2, 8) + lab(157, 281, 'Vàng nhạt', 'Pale yellow', AMBER) +
    rect(246, 258, 144, 56, '#ffffff', SLATE, 2, 8) + lab(318, 281, 'Nhạt', 'Plain', INK) +
    lab(200, 344, 'ép mẫu nào ngay?', 'press which sample?', RED),
    384
  );

  var figA1 = card(
    steam(84, 50) +
    pot(84, 58, 108, 90, '#fef08a', LINE) +
    go(152, 104, 194, 104, AMBER, 5) +
    pot(244, 88, 68, 60, '#d97706', LINE) +
    rect(298, 54, 82, 94, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(339, 114, '?', RED, 36) +
    lab(86, 198, 'loãng 12 kg', '12 kg thin', LINE) +
    lab(286, 198, 'còn 3 kg: sao?', '3 kg: why?', AMBER),
    244
  );

  var figA2 = card(
    rect(16, 36, 112, 118, '#ffffff', SLATE, 2, 10) +
    pot(62, 64, 58, 66, RICE, CLAY, CLAY) +
    thermometer(106, 52, 86, 0.25, SURF) +
    rect(144, 36, 112, 118, '#ffffff', SLATE, 2, 10) +
    pot(190, 64, 58, 66, RICE, CLAY, CLAY) +
    thermometer(234, 52, 86, 0.58, AMBER) +
    rect(272, 36, 112, 118, '#ffffff', SLATE, 2, 10) +
    pot(318, 64, 58, 66, RICE, CLAY, CLAY) +
    thermometer(362, 52, 86, 0.88, RED) +
    lab(200, 198, 'thử nhiệt độ sao cho đúng?', 'how to test temperature?', BLUE),
    244
  );

  var figA3 = card(
    rect(28, 36, 134, 112, '#f1f5f9', SLATE, 2.5, 12) +
    rect(48, 56, 56, 72, '#ffffff', LINE, 2, 6) +
    dot(68, 86, 4, '#cbd5e1') + dot(82, 82, 4, '#cbd5e1') + dot(76, 102, 4, '#cbd5e1') +
    crossMark(132, 92, 14) +
    go(178, 92, 220, 92, AMBER, 5) +
    bowl(272, 74, 58, 34, '#cbd5e1') +
    grain(262, 134, true) +
    jar(320, 48, 54, 88, SYRUP),
    196
  );

  var altStarch = q('Chuỗi tám hạt tinh bột nối liền nhau rất dài, màu vàng nhạt.',
    'A very long chain of eight pale-yellow starch units linked together.');
  var altCut = q('Chuỗi sáu hạt tinh bột qua mũi tên có hạt enzyme xanh tách thành ba cặp đường maltose vàng đậm.',
    'A six-unit starch chain passes a green enzyme arrow and splits into three golden maltose pairs.');
  var altTemp = q('Ba cột nhiệt kế: bên trái nguội 1 vạch chậm, giữa 60 °C 3 vạch nhanh, bên phải đun sôi có dấu gạch chéo đỏ.',
    'Three thermometer panels: cool on the left with 1 slow bar, 60 °C in the middle with 3 fast bars, and boiled on the right with a red cross.');
  var altBoilDown = q('Chảo nước loãng bên trái đun trên bếp bốc hơi nước, chuyển sang chảo nước sánh đặc thấp mực hơn bên phải.',
    'A full pan of thin liquid over a flame releases steam and turns into a lower level of thick amber syrup on the right.');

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
    id: 'c8-malt-candy',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng hoá học lớp 8. Không thêm đường, sao mạch nha vẫn ngọt?',
      'Grade 8 chemistry extension. No sugar added, so why is malt candy sweet?'),
    terms: [
      q('mạch nha', 'malt candy'),
      q('tinh bột', 'starch'),
      q('mầm thóc (mộng)', 'rice sprouts (malt)'),
      q('enzyme amylase', 'amylase enzyme'),
      q('đường maltose', 'maltose sugar'),
      q('cô đặc', 'concentrating')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Truyền hình Quảng Ngãi', verified: '2026-12-27', title: q('Giữ nghề mạch nha truyền thống', 'Keeping the traditional malt candy craft (Vietnamese)'), url: 'https://www.youtube.com/watch?v=g-BN6jCdnDc' },
      { kind: 'video', lang: 'en', source: 'Montana Wheat & Barley Committee', verified: '2026-12-27', title: q('Hạt đại mạch được ủ mầm thế nào? (tiếng Anh)', 'Barley Malting Process'), url: 'https://www.youtube.com/watch?v=bG9LLgADqo4' }
    ],
    steps: {
      hook: {
        scenario: q('Ở làng Quan Đình (Bắc Ninh) và Mộ Đức (Quảng Ngãi), người làm kẹo mạch nha chỉ dùng gạo nếp, mầm thóc khô và nước, không hề bỏ thêm đường mía.',
          'In Quan Dinh (Bac Ninh) and Mo Duc (Quang Ngai), malt candy makers use only sticky rice, dried rice sprouts, and water, with no cane sugar added.'),
        prompt: q('Muốn mẻ xôi nếp có vị ngọt để làm mạch nha, bước nào làm vị ngọt xuất hiện?',
          'To make sticky rice turn sweet for malt candy, which step makes the sweetness appear?'),
        figure: { svg: figHook, alt: q('Bát xôi nếp cùng mầm thóc đi qua ô dấu hỏi rồi thành hũ kẹo mạch nha màu vàng hổ phách.',
          'A bowl of sticky rice with sprouted grain passes through a question mark box to become a jar of amber malt candy.') },
        options: [
          { text: q('Đồ xôi nếp thật chín nhừ trên bếp lửa to', 'Steam the sticky rice very soft over a strong fire') },
          { text: q('Trộn mầm thóc giã vào xôi rồi ủ qua đêm', 'Mix crushed sprouts with rice, rest overnight') },
          { text: q('Phơi mầm thóc khô dưới nắng gắt', 'Dry the sprouted rice grains under bright sunlight') }
        ],
        answer: 1,
        reveal: q('Vị ngọt hiện ra sau khi trộn mầm thóc giã vào xôi và ủ qua đêm. Sáng hôm sau nếm nước ủ đã thấy ngọt dù không bỏ đường mía. Trước lúc ủ, xôi nếp vẫn nhạt. Ta cùng xem chuyện gì đã diễn ra trong nồi ủ.',
          'Sweetness appears after mixing crushed rice sprouts with sticky rice and resting overnight. By morning the liquid tastes sweet with no cane sugar added. Before resting, sticky rice tastes plain. Let us find out what happened inside the pot.')
      },
      explore: {
        intro: q('Mọi mẻ ủ và tình huống dưới đây đều là giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All batches and situations below are made up. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'c8-malt-candy/lab',
        tasks: [
          { id: 'c8mc-t1', auto: true, text: q('Mở Mẻ ủ ngọt nhanh hay chậm? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How fast does it sweeten? Get 4 cases right on the first guess.') },
          { id: 'c8mc-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this sign mean? Get 4 cases right on the first guess.') },
          { id: 'c8mc-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao trộn đều mầm giã vào xôi tơi lại giúp mẻ ủ ngọt nhanh hơn?', 'Answer for yourself, then tick: why does mixing crushed sprouts evenly into fluffy rice speed up sweetening?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ xôi nếp tới nước ủ ngọt', 'From sticky rice to sweet liquid'),
            items: [
              { svg: figStarch, alt: altStarch,
                text: q('Xôi nếp gần như toàn tinh bột, gồm những chuỗi rất dài nên khi ăn chưa thấy vị ngọt.', 'Sticky rice is mostly starch made of very long chains, so it does not taste sweet.') },
              { svg: figSprout, alt: q('Hạt thóc khô qua mũi tên chuyển thành hạt nảy mầm có chồi xanh, rễ trắng và các hạt enzyme.', 'A dry rice grain points to a sprouted grain with a green shoot, white roots, and enzyme dots.'),
                text: q('Hạt thóc nảy mầm tạo ra enzyme amylase để lấy tinh bột trong hạt làm thức ăn nuôi cây non.', 'Sprouting rice grains produce the enzyme amylase to use stored starch as food for the young plant.') },
              { svg: figMix, alt: q('Bát xôi nếp và mầm giã qua mũi tên vào chiếc nồi đậy kín để ủ qua đêm.', 'A bowl of sticky rice and crushed sprouts points to a covered pot resting overnight.'),
                text: q('Người nấu phơi khô, giã nhỏ mầm, trộn với xôi nếp cùng nước rồi ủ qua đêm.', 'Malt makers dry and crush the sprouts, mix them with sticky rice and water, and rest overnight.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8mc-c1', 'explain',
              q('Giả sử hai nồi xôi cùng ủ ấm. Nồi có mầm giã ra nước ngọt, nồi kia vẫn nhạt; nhai riêng mầm khô chỉ hơi ngọt. Vị ngọt nồi đầu từ đâu?',
                'Suppose two pots of sticky rice rest warm. The one with crushed sprouts turns sweet, the other stays plain; dry sprouts alone taste barely sweet. Where does the sweetness come from?'),
              [
                [q('Lượng đường ngọt đã có sẵn rất nhiều trong nhúm mầm thóc khô', 'Lots of sweet sugar was already stored inside the dry rice sprouts'),
                  q('Nhai riêng mầm khô chỉ thấy hơi ngọt, chưa đủ làm cả nồi xôi lớn ngọt đậm như vậy.', 'Dry sprouts alone taste only faintly sweet, far too little to sweeten a whole pot of sticky rice.')],
                [q('Hạt xôi nếp tự biến thành ngọt khi ủ ấm lâu dù không có mầm', 'Sticky rice turns sweet alone just from resting warm'),
                  q('Nồi xôi không có mầm cũng được ủ ấm y hệt vậy mà sáng ra vẫn nhạt đấy thôi.', 'The pot without sprouts rested warm the exact same way, yet it still tasted plain.')],
                [q('Enzyme của mầm đã biến tinh bột trong xôi thành đường ngọt', 'Enzyme in the sprouts turned rice starch into a sweet sugar'),
                  q('Phải có cả xôi và mầm vì enzyme amylase cắt tinh bột thành đường maltose, tạo chất mới.', 'Both rice and sprouts are needed because amylase cuts starch into maltose sugar, forming a new substance.'), true]
              ],
              q('Enzyme amylase trong mầm thóc cắt các chuỗi tinh bột dài trong xôi thành đường ngọt tên là maltose (đường mạch nha). Vì tạo ra chất mới, đây là phản ứng hoá học.',
                'The enzyme amylase in rice sprouts cuts long starch chains in sticky rice into a sweet sugar called maltose. Because a new substance forms, this is a chemical reaction.'),
              { svg: figC1, alt: q('Ba khung giống nhau: nồi xôi có mầm, nồi chỉ có xôi, và nhúm chỉ có mầm; bên dưới hỏi vị ngọt từ đâu.', 'Three matching frames: rice with sprouts, rice only, and sprouts only; below asks where the sweetness comes from.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Mạch nha ngọt vì mầm thóc vốn có sẵn nhiều đường”? Không. Đường maltose sinh ra khi enzyme cắt tinh bột của xôi thành chất mới.', '“Malt candy is sweet because sprouts already hold lots of sugar”? No. Maltose forms when enzyme cuts starch from sticky rice into a new substance.') },
          {
            type: 'chain',
            title: q('Enzyme làm việc thế nào?', 'How does the enzyme work?'),
            items: [
              { svg: figCut, alt: altCut,
                text: q('Enzyme cắt chuỗi tinh bột dài thành đường maltose ngọt, giống amylase nước bọt ở bài Tiêu hoá.', 'The enzyme cuts long starch chains into sweet maltose sugar, just like salivary amylase from Digestion.') },
              { svg: figCatalyst, alt: q('Bát mầm nhỏ xíu chỉ sang chiếc nồi xôi rất lớn có các hạt enzyme phân bố đều.', 'A tiny cup of sprouts points to a much larger pot of sticky rice with spread-out enzyme dots.'),
                text: q('Enzyme là chất xúc tác, không bị dùng hết nên chỉ cần một ít mầm cho nồi xôi lớn.', 'The enzyme is a catalyst and is not used up, so a small amount of sprouts works for a large pot.') },
              { svg: figTemp, alt: altTemp,
                text: q('Ủ nguội thì chậm, ủ quanh 60 °C thì nhanh, còn đun sôi trước khi ủ sẽ làm hỏng enzyme.', 'Cool resting is slow, around 60 °C is fast, while boiling beforehand destroys the enzyme.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8mc-c2', 'real-world',
              q('Đêm nay trời rất lạnh. Muốn mẻ xôi đã trộn mầm vẫn ngọt vào sáng mai, người nấu nên làm cách nào?',
                'Tonight is very cold. To make sure the mixed rice and sprouts still turn sweet by morning, what should the cook do?'),
              [
                [q('Đậy kín, bọc chăn quanh nồi cho hỗn hợp luôn ấm đều', 'Cover and wrap blankets around the pot to stay warm'),
                  q('Giữ nồi ở mức ấm giúp enzyme hoạt động nhanh suốt đêm mà không bị hỏng vì quá nóng.', 'Keeping the pot warm lets the enzyme work fast overnight without overheating and breaking down.'), true],
                [q('Đun sôi hẳn nồi xôi trộn mầm lên rồi để nguội qua đêm', 'Boil the mixed rice and sprouts hard before leaving overnight'),
                  q('Nhiệt độ sôi tác động thế nào tới enzyme trong mầm thóc trước khi hỗn hợp kịp ủ?', 'What does boiling temperature do to the sprout enzyme before resting even begins?')],
                [q('Đặt nồi ngoài sân lạnh để tinh bột không bị chua hỏng', 'Set the covered pot out in the cold yard to prevent souring'),
                  q('Để nồi ở chỗ rất lạnh thì tốc độ cắt tinh bột của enzyme nhanh lên hay chậm lại?', 'Leaving the pot in freezing air makes the enzyme cut starch faster or slower?')],
                [q('Đổ thêm thật nhiều nước lạnh cho mẻ xôi loãng ra', 'Pour in plenty of cold water to dilute the mix'),
                  q('Thêm nhiều nước lạnh vừa hạ nhiệt độ nồi ủ vừa làm mầm loãng thưa ra, có giúp nhanh ngọt không?', 'Adding lots of cold water cools the pot and thins the sprouts—does that help it sweeten faster?')]
              ],
              q('Enzyme amylase làm việc tốt ở khoảng 60 °C, còn trời lạnh làm phản ứng rất chậm. Đậy kín và bọc chăn giúp nồi giữ được độ ấm qua đêm mà không làm hỏng enzyme như khi đun sôi.',
                'Amylase works well around 60 °C, whereas cold temperatures slow it way down. Covering and wrapping blankets keeps the pot warm overnight without destroying the enzyme like boiling would.'),
              { svg: figC2, alt: q('Nhiệt kế chỉ lạnh cạnh nồi xôi trộn mầm, mũi tên chỉ sang khung dấu hỏi hỏi đêm lạnh làm sao.', 'A cold thermometer beside a pot of rice and sprouts points to a question mark box asking what to do on a cold night.') })
          },
          { type: 'callout', kind: 'real', text: q('Ở Mộ Đức (Quảng Ngãi), thợ thường dùng khoảng 1 kg mầm khô cho 5 kg gạo nếp, ủ qua đêm rồi ép lấy nước.', 'In Mo Duc (Quang Ngai), makers often use about 1 kg of dry sprouts for 5 kg of sticky rice, resting overnight before pressing.') },
          {
            type: 'chain',
            title: q('Ép lấy nước rồi cô đặc', 'Pressing and concentrating'),
            items: [
              { svg: figPress, alt: q('Túi vải ép nhỏ giọt nước ngọt, mũi tên sang bình nước vàng trong tách riêng với đống bã.', 'A cloth bag drips sweet liquid, pointing to a clear amber pitcher separated from leftover solids.'),
                text: q('Ủ xong, người nấu ép hỗn hợp để lấy nước ngọt, tách riêng phần bã bỏ ra ngoài.', 'After resting, the cook presses out the sweet liquid and separates the leftover solids.') },
              { svg: figBoilDown, alt: altBoilDown,
                text: q('Đun nhỏ lửa nhiều giờ làm nước bay hơi dần; đường maltose ở lại nên nước kẹo sánh đặc hơn.', 'Simmering gently for hours evaporates water away; maltose stays behind, so the syrup thickens.') },
              { svg: figPhysChem, alt: q('Bên trái: chuỗi tinh bột tách thành cặp đường, ghi ủ hoá học. Bên phải: chảo bốc hơi, ghi cô vật lí.', 'Left: starch chain splitting into sugar pairs, labelled chemical. Right: steaming pan, labelled physical.'),
                text: q('Bước ủ tạo đường là biến đổi hoá học, còn bước đun bay hơi cho sánh là biến đổi vật lí.', 'Resting to make sugar is a chemical change, while boiling off water to thicken is a physical change.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Phải trộn mầm nhiều bằng xôi thì mới ngọt”? Không cần. Enzyme là chất xúc tác không hao mất nên chỉ cần một phần nhỏ mầm.', '“You must mix as much sprout as rice to get sweetness”? No. Since enzyme is not used up, only a small share of sprouts is needed.') },
          { type: 'callout', kind: 'warning', text: q('Nồi mạch nha rất nóng và dính, dễ bỏng nặng; con chỉ xem người lớn nấu. Không ăn dung dịch thử iodine, mẫu đã nhỏ iodine phải bỏ đi.', 'Boiling malt syrup is very hot and sticky and causes severe burns; only watch adults cook. Never ingest iodine test solution, and throw away any tested sample.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: nồi ủ ở 60 °C thành hũ mạch nha; cắt tinh bột, xúc tác bền, nấu đặc chỉ là bay hơi và tránh bỏng.', 'Summary diagram: resting pot at 60 °C to malt jar; cuts starch, reusable catalyst, boiling is physical, and avoid burns.') },
        keyPoints: [
          { svg: figStarch, alt: altStarch, text: q('Tinh bột trong xôi là chuỗi dài, ăn chưa thấy ngọt.', 'Starch in sticky rice forms long chains and tastes plain.') },
          { svg: figCut, alt: altCut, text: q('Enzyme trong mầm cắt tinh bột thành đường maltose ngọt.', 'Enzyme in sprouts cuts starch into sweet maltose sugar.') },
          { svg: figTemp, alt: altTemp, text: q('Ủ quanh 60 °C thì nhanh; đun sôi trước sẽ hỏng enzyme.', 'Resting near 60 °C is fast; boiling beforehand destroys enzyme.') },
          { svg: figBoilDown, alt: altBoilDown, text: q('Nấu sánh chỉ là nước bay hơi; tránh bỏng và bỏ mẫu iodine.', 'Boiling down only evaporates water; avoid burns and discard iodine tests.') }
        ],
        links: [
          { lesson: 'c8-reaction-rate', note: q('Bài này mở rộng bài Tốc độ phản ứng: chất xúc tác giúp phản ứng chạy nhanh hơn mà không bị hao mất.', 'This extends Reaction Rate: a catalyst speeds up a reaction without being used up.') },
          { lesson: 'c8-reactions', note: q('Bài này nối với bài Phản ứng hoá học: tạo đường maltose là biến đổi hoá học, còn nước bay hơi là biến đổi vật lí.', 'This links to Chemical Reactions: forming maltose is a chemical change, while evaporating water is a physical change.') },
          { lesson: 'b8-digestion', note: q('Bài này nối với bài Tiêu hoá: enzyme amylase trong mầm thóc cùng nhóm với amylase trong nước bọt ở miệng.', 'This links to Digestion: amylase in rice sprouts belongs to the same enzyme group as salivary amylase.') }
        ]
      },
      practice: {
        questions: [
          mc('c8mc-p1', 'connect',
            q('Nối với bài Tốc độ phản ứng. Vai trò của enzyme trong mầm thóc giống thứ nào dưới đây nhất?',
              'Link to Reaction Rate. Which substance from that lesson plays the same role as the enzyme in rice sprouts?'),
            [
              [q('Khí oxygen tinh khiết làm que than bùng sáng mạnh hơn', 'Pure oxygen gas making a glowing coal burn brighter'),
                q('Oxygen bị dùng hết để tạo ra khí mới khi cháy. Enzyme trong mầm có bị dùng hết không?', 'Oxygen gets used up to form a new gas during burning. Does the sprout enzyme get used up?')],
              [q('Bột MnO₂ giúp H₂O₂ phân huỷ nhanh mà không mất đi', 'MnO₂ powder speeding up H₂O₂ breakdown without vanishing'),
                q('Cả bột MnO₂ và enzyme amylase đều là chất xúc tác, giúp phản ứng nhanh hơn và giữ nguyên sau đó.', 'Both MnO₂ powder and amylase act as catalysts, speeding up the reaction while remaining afterwards.'), true],
              [q('Nước nóng làm viên C sủi tan nhanh hơn nước lạnh', 'Hot water making a fizzy tablet react faster than cold water'),
                q('Ở thí nghiệm viên C sủi, điều đổi là nhiệt độ của nước, không phải thêm một chất xúc tác.', 'In the fizzy tablet test, what changed was water temperature, not adding a catalyst.')],
              [q('Đá vôi đập nhỏ gặp acid sủi bọt nhanh hơn đá nguyên cục', 'Crushed limestone fizzing faster in acid than a big lump'),
                q('Đá vôi bị acid ăn mòn thành chất mới, và cách làm đó là tăng diện tích tiếp xúc.', 'Limestone gets consumed into new products, and crushing it is about increasing surface area.')]
            ],
            q('Cả bột MnO₂ và enzyme trong mầm thóc đều là chất xúc tác, giúp phản ứng xảy ra nhanh hơn mà không bị dùng hết. Khí oxygen và đá vôi đều là chất phản ứng nên bị tiêu hao.',
              'Both MnO₂ powder and the enzyme in rice sprouts are catalysts that speed up reactions without being used up. Oxygen gas and limestone are reactants that get consumed.'),
            { svg: figP1, alt: q('Bên trái là khung dấu hỏi ghi bài trước; bên phải là nồi xôi trộn mầm có enzyme.', 'On the left a question mark box labelled prior lesson; on the right a pot with sticky rice and sprout enzyme.') }),
          mc('c8mc-p2', 'find-error',
            q('Giả sử Lan đem mầm thóc giã luộc sôi 20 phút cho sạch rồi mới trộn vào xôi nếp, ủ cả đêm vẫn nhạt. Lan bảo: “Tại mình bỏ ít mầm quá.” Lan nhầm ở đâu?',
              'Suppose Lan boils crushed sprouts for 20 minutes to clean them before mixing with sticky rice; after resting overnight it tastes plain. Lan says: “I used too few sprouts.” Where is Lan wrong?'),
            [
              [q('Lan cần cho thêm gấp đôi mầm đã luộc sôi thì nồi xôi mới đủ ngọt', 'Lan just needed double the boiled sprouts to sweeten it'),
                q('Dù thêm thật nhiều mầm đã luộc sôi, enzyme bên trong có còn hoạt động nữa không?', 'Even if you add plenty of boiled sprouts, is the enzyme inside still active?')],
              [q('Lan chỉ cần ủ thêm một đêm nữa là mẻ xôi sẽ ngọt', 'Lan only needed to rest the batch one extra night to turn sweet'),
                q('Nếu enzyme đã hỏng ngay từ đầu thì kéo dài thêm thời gian ủ có cắt được tinh bột không?', 'If the enzyme was damaged from the start, can waiting longer cut the starch?')],
              [q('Lan quên không nấu xôi nếp cùng với mầm ngay từ lúc mới vo gạo', 'Lan forgot to cook the rice and sprouts together from the start'),
                q('Nấu chung mầm từ lúc đồ xôi cũng khiến mầm chịu nhiệt độ sôi rất cao đấy.', 'Steaming sprouts along with raw rice also exposes them to boiling temperatures.')],
              [q('Luộc sôi 20 phút đã làm hỏng enzyme trong mầm trước lúc ủ', 'Boiling for 20 minutes ruined the sprout enzyme beforehand'),
                q('Đun sôi làm hỏng enzyme amylase nên mầm không còn cắt được tinh bột thành đường.', 'Boiling destroys amylase so the sprouts can no longer cut starch into sugar.'), true]
            ],
            q('Phần lớn enzyme bị hỏng khi đun sôi chỉ vài phút. Luộc mầm sôi 20 phút làm enzyme mất tác dụng trước khi gặp xôi, nên dù có thêm nhiều mầm đã luộc hay ủ lâu hơn, mẻ xôi vẫn không ngọt.',
              'Most enzymes are destroyed after just a few minutes of boiling. Boiling sprouts for 20 minutes ruins the enzyme before it meets the rice, so adding more boiled sprouts or resting longer will not sweeten it.'),
            { svg: figP2, alt: q('Nồi đang đun sôi trên lửa chỉ mũi tên sang nồi xôi nhạt và khung dấu hỏi, ghi luộc mầm 20 phút nhạt.', 'A boiling pot over flames points to a plain rice pot and question mark box, labelled boiled 20 min: plain.') }),
          mc('c8mc-p3', 'what-if',
            q('Giả sử người nấu không giã nhỏ mầm khô mà để nguyên cả sợi mầm dài trộn vào xôi rồi ủ ấm như cũ. Quá trình tạo vị ngọt đổi thế nào?',
              'Suppose the cook skips crushing dry sprouts and mixes whole long sprouts into sticky rice, resting warm as usual. How does sweetening change?'),
            [
              [q('Chậm hơn vì diện tích tiếp xúc giữa mầm và xôi nhỏ hơn', 'Slower because the contact area between sprouts and rice is smaller'),
                q('Giã nhỏ làm tăng mặt tiếp xúc để enzyme gặp tinh bột dễ hơn; để nguyên sợi nên chậm hơn.', 'Crushing increases contact surface so enzyme meets starch more easily; leaving sprouts whole slows it down.'), true],
              [q('Nhanh hơn vì để nguyên sợi dài giữ được nhiều enzyme hơn', 'Faster because leaving sprouts whole keeps more enzyme inside them'),
                q('Giã nhỏ mầm khô không làm mất enzyme; ngược lại, enzyme nằm kín bên trong sợi có dễ gặp xôi không?', 'Crushing dry sprouts does not destroy enzyme; trapped inside whole sprouts, can enzyme reach the rice easily?')],
              [q('Nhanh y như cũ vì khối lượng mầm và xôi không hề đổi', 'Just as fast because the total mass of sprouts and rice is unchanged'),
                q('Cũng như đường viên và đường bột cùng khối lượng, bên nào tiếp xúc với nước rộng hơn thì tan nhanh hơn.', 'Like a sugar cube versus powdered sugar of equal mass, wider surface contact makes changes happen faster.')],
              [q('Không tạo được chút ngọt nào vì enzyme chỉ có khi giã', 'Produces no sweetness at all because enzyme forms only by crushing'),
                q('Enzyme có sẵn trong hạt đã nảy mầm chứ không sinh ra lúc giã; để nguyên sợi vẫn ngọt, chỉ chậm hơn.', 'Enzyme is already in the sprouted grain, not created by crushing; whole sprouts still work, just slower.')]
            ],
            q('Giã nhỏ mầm khô giúp tăng diện tích bề mặt tiếp xúc để enzyme nhanh chóng gặp tinh bột trong xôi. Để nguyên cả sợi dài thì enzyme khó tiếp xúc đều với xôi nên vị ngọt lên chậm hơn.',
              'Crushing dry sprouts increases contact surface area so the enzyme quickly reaches starch in the rice. Leaving sprouts whole restricts contact, so sweetening happens more slowly.'),
            { svg: figP3, alt: q('Nồi xôi có những sợi mầm để nguyên dài chỉ mũi tên sang khung dấu hỏi hỏi ngọt sao.', 'A rice pot containing whole long sprouts points to a question mark box asking how fast it sweetens.') }),
          {
            id: 'c8mc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử mẻ xôi có 3 kg tinh bột, mỗi giờ enzyme cắt đều 0,4 kg. Muốn ít nhất 90% tinh bột đã bị cắt thì phải ủ ít nhất mấy giờ tròn?',
              'Suppose a batch of sticky rice has 3 kg of starch and the enzyme cuts a steady 0.4 kg per hour. At least how many whole hours are needed to cut at least 90% of the starch?'),
            figure: { svg: figP4, alt: q('Nồi xôi bên trái; các ô bên phải ghi 3 kg tinh bột, 0,4 kg mỗi giờ, cắt ít nhất 90% và câu hỏi mấy giờ.', 'Sticky rice pot on the left; boxes show 3 kg starch, 0.4 kg per hour, cut at least 90%, and asking how many hours.') },
            answer: 7, tolerance: 0, unit: q('giờ', 'hours'),
            commonErrors: [
              { value: 8, feedback: q('Con đang tính cho cả 3 kg tinh bột rồi. Đề chỉ yêu cầu ít nhất 90% tinh bột bị cắt.', 'You calculated for all 3 kg of starch. The question asks for at least 90% to be cut.') },
              { value: 1, feedback: q('Con vừa tính theo phần 10% còn lại. Đề hỏi thời gian để cắt ít nhất 90% lượng tinh bột.', 'You calculated for the remaining 10%. The question asks for cutting at least 90% of the starch.') },
              { value: 6, feedback: q('Sau 6 giờ mới cắt được 2,4 kg tinh bột. Đã đạt ít nhất 90% của 3 kg chưa?', 'After 6 hours only 2.4 kg of starch is cut. Has that reached at least 90% of 3 kg yet?') }
            ],
            wrongFeedback: q('Con đã tính 90% của 3 kg là mấy ki-lô-gam, rồi xem số giờ tròn nào mới đủ mức đó chưa?', 'Have you found 90% of 3 kg first, then checked which whole number of hours reaches at least that amount?'),
            hint: q('90% của 3 kg tinh bột là bao nhiêu ki-lô-gam, và chia cho 0,4 kg mỗi giờ có ra số nguyên không?', 'How many kilograms is 90% of 3 kg of starch, and does dividing by 0.4 kg per hour give a whole number?'),
            explain: q('Lượng tinh bột cần cắt là 3 · 0,9 = 2,7 kg. Thời gian cần ủ là 2,7 : 0,4 = 6,75 giờ. Sau 6 giờ mới đạt 80%, nên phải ủ ít nhất 7 giờ tròn.',
              'Starch to cut is 3 · 0.9 = 2.7 kg. Time needed is 2.7 / 0.4 = 6.75 hours. After 6 hours only 80% is cut, so at least 7 whole hours are needed.')
          },
          {
            id: 'c8mc-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm bước làm kẹo mạch nha truyền thống theo đúng thứ tự từ hạt thóc tới nồi kẹo sánh.',
              'Put these five traditional malt-candy steps in the right order, from rice grains to thick syrup.'),
            figure: { svg: figP5, alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối mũi tên, phía trên ô 1 là hạt thóc nảy mầm và trên ô 5 là hũ kẹo mạch nha.', 'Five boxes numbered 1, 2, 3, 4, 5 linked by arrows, with a sprouted rice grain above box 1 and a malt jar above box 5.') },
            items: [
              { text: q('Ngâm ủ hạt thóc chắc cho nảy thành mầm non', 'Soak plump rice grains until young sprouts grow') },
              { text: q('Phơi khô mầm thóc rồi giã thành bột nhỏ', 'Dry the sprouted grains and crush them fine') },
              { text: q('Trộn mầm giã vào xôi nếp cùng nước và ủ ấm', 'Mix crushed sprouts with sticky rice and water, rest warm') },
              { text: q('Ép lấy phần nước ngọt, lọc tách riêng phần bã', 'Press out the sweet liquid and strain off the solids') },
              { text: q('Đun nhỏ lửa nước ngọt cho bay hơi dần tới khi sánh', 'Simmer the sweet liquid gently until water boils off thick') }
            ],
            wrongFeedback: q('Con kiểm từng cặp bước xem việc trước đã tạo ra thứ mà việc sau cần dùng chưa?', 'Check each pair of steps: has the earlier step produced what the next step needs?'),
            hint: q('Muốn có nước ngọt để đem đun sánh thì trước đó phải làm xong bước nào với xôi và mầm?', 'Before simmering sweet liquid down, what step with sticky rice and sprouts must finish first?'),
            explain: q('Phải ủ thóc nảy mầm rồi mới phơi khô, giã nhỏ mầm. Sau đó trộn mầm giã vào xôi và nước để ủ ấm cho ngọt, ép tách bã lấy nước ngọt rồi mới đun nhỏ lửa cho sánh lại.',
              'Rice grains must sprout before drying and crushing. Next, mix crushed sprouts with sticky rice and water to rest warm, press out the sweet liquid, and simmer gently until thick.')
          },
          mc('c8mc-p6', 'real-world',
            q('Bảng người lớn thử bốn mẫu nồi ủ (giả sử): màu khi nhỏ iodine (nâu đỏ là còn tinh bột nếp) và vị nếm ở phần chưa nhỏ iodine. Nên đem mẫu nào ép lấy nước ngay?',
              'The table shows adult checks on four made-up samples from resting pots: colour with iodine (reddish-brown means starch remains) and taste of the iodine-free part. Which sample is ready to press for liquid now?'),
            [
              [q('Mẫu 1 vì đã hơi ngọt dù màu iodine vẫn nâu đỏ', 'Sample 1 because it tastes mildly sweet despite reddish-brown iodine'),
                q('Màu nâu đỏ cho biết vẫn còn nhiều tinh bột chưa bị cắt thành đường. Đem ép lúc này sẽ uổng phần tinh bột đó.', 'Reddish-brown shows plenty of starch is still uncut. Pressing now would waste that remaining starch.')],
              [q('Mẫu 2 vì màu iodine nâu đỏ rõ và nước còn nhạt', 'Sample 2 because iodine turns deep reddish-brown and liquid is plain'),
                q('Vừa còn nâu đỏ vừa còn nhạt nghĩa là tinh bột hầu như chưa chuyển thành đường ngọt.', 'Being both reddish-brown and plain means the starch has barely turned into sweet sugar yet.')],
              [q('Mẫu 3 vì không còn nâu đỏ và nước đã ngọt rõ', 'Sample 3 because it is no longer reddish-brown and tastes sweet'),
                q('Hết màu nâu đỏ kèm vị ngọt rõ chứng tỏ tinh bột đã chuyển thành đường maltose, đem ép được.', 'No reddish-brown colour plus a clear sweet taste shows starch turned into maltose and is ready to press.'), true],
              [q('Mẫu 4 vì nhỏ iodine không thấy màu nâu đỏ', 'Sample 4 because iodine no longer turns reddish-brown at all'),
                q('Mẫu 4 không còn nâu đỏ nhưng lại nhạt, chứng tỏ trong đó không có đường mà chỉ như nước lã.', 'Sample 4 is not reddish-brown yet tastes plain, meaning it holds no sugar—more like plain water.')]
            ],
            q('Mẫu đạt để ép phải thoả cả hai dấu hiệu: không còn hoá nâu đỏ với iodine (tinh bột đã cắt gần hết) và nếm thấy ngọt rõ (có đường maltose). Mẫu 4 chỉ như nước lã nên không dùng được; mẫu đã nhỏ iodine phải bỏ đi. Tinh bột gạo tẻ thì hoá xanh đen.',
              'A ready batch meets both signs: no reddish-brown with iodine (almost no starch left) and a clear sweet taste (maltose formed). Sample 4 acts like plain water; always discard iodine-tested samples. Ordinary rice starch turns blue-black instead.'),
            { svg: figP6, alt: q('Bảng bốn mẫu: mẫu 1 nâu đỏ và hơi ngọt; mẫu 2 nâu đỏ và nhạt; mẫu 3 không nâu đỏ và ngọt rõ; mẫu 4 không nâu đỏ và nhạt.', 'Table of four samples: sample 1 reddish-brown and mildly sweet; sample 2 reddish-brown and plain; sample 3 not reddish-brown and sweet; sample 4 not reddish-brown and plain.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế quanh nghề nấu mạch nha. Các tình huống, con số và tên người đều là giả sử.',
          'Three real-world situations around malt candy making. All scenarios, numbers, and names are made up.'),
        questions: [
          mc('c8mc-a1', 'explain',
            q('Giả sử nồi nước mạch nha loãng 12 kg đem đun nhỏ lửa tới khi còn 3 kg thì ngọt đậm hơn hẳn. Bạn Minh bảo: “Nấu lâu sinh thêm đường.” Vì sao Minh nói chưa đúng?',
              'Suppose 12 kg of thin malt liquid simmers gently down to 3 kg and tastes much sweeter. Minh says: “Long cooking creates extra sugar.” Why is Minh wrong?'),
            [
              [q('Đun nóng làm enzyme còn lại tiếp tục cắt thêm tinh bột thành đường', 'Heat lets remaining enzyme keep cutting more starch into sugar'),
                q('Lúc đun cô đặc, nồi đang rất nóng sôi và đã lọc bỏ bã. Enzyme còn làm việc được để cắt tinh bột không?', 'During boiling down, the pan is hot and solids were strained out. Can the enzyme still work to cut starch?')],
              [q('Đường chỉ mất bớt đi khi đun lâu chứ không bao giờ đậm vị hơn', 'Sugar only disappears on long cooking and never tastes richer'),
                q('Đề đã cho biết nồi kẹo 3 kg ngọt đậm hơn hẳn. Điều đó có khớp với ý đường bị mất đi không?', 'The prompt says the 3 kg syrup tastes much sweeter. Does that match sugar disappearing?')],
              [q('Nấu lâu làm hơi nước biến đổi hoá học thành đường mạch nha mới', 'Long cooking turns water vapour into fresh malt sugar'),
                q('Hơi nước bay ra khỏi nồi chỉ là nước đổi thể; hơi nước có biến thành đường được không?', 'Steam leaving the pan is just water changing state; can water vapour turn into sugar?')],
              [q('Nước bay hơi bớt làm kẹo đặc lại chứ tổng lượng đường không tăng', 'Water boils off and thickens syrup; total sugar stays equal'),
                q('Đun cô đặc chỉ là biến đổi vật lí làm nước bay hơi; đường không sinh thêm mà chỉ đặc hơn trong ít nước hơn.', 'Concentrating is just a physical change boiling water away; no new sugar forms, it simply packs into less liquid.'), true]
            ],
            q('Khi đun từ 12 kg còn 3 kg, có 9 kg nước đã bay hơi, còn đường maltose ở lại trong nồi. Đó là biến đổi vật lí nên tổng lượng đường không tăng thêm, chỉ nằm trong ít nước hơn làm vị ngọt đậm hơn hẳn.',
              'Boiling from 12 kg down to 3 kg evaporates 9 kg of water while maltose stays in the pan. Since that is a physical change, total sugar does not increase, yet sitting in less water makes it taste much sweeter.'),
            { svg: figA1, alt: q('Nồi lớn nước loãng 12 kg bốc hơi chỉ mũi tên sang nồi nhỏ hơn còn 3 kg sánh đậm cạnh dấu hỏi.', 'A big pot of 12 kg thin liquid steaming points to a smaller pot with 3 kg thick syrup beside a question mark.') }),
          mc('c8mc-a2', 'real-world',
            q('Giả sử một xưởng muốn biết nhiệt độ ủ nào làm tinh bột chuyển thành đường nhanh nhất. Cách thử nào dưới đây công bằng nhất?',
              'Suppose a workshop wants to find which resting temperature turns starch into sugar fastest. Which test below is the fairest?'),
            [
              [q('Đặt các nồi ở nhiều nhiệt độ và thêm nhiều mầm hơn cho nồi ấm', 'Place pots at different temperatures and add extra sprouts to warm ones'),
                q('Nồi ấm vừa khác nhiệt độ vừa nhiều mầm hơn; vậy con biết kết quả nhanh là do yếu tố nào?', 'The warmer pot differs in both temperature and sprout amount; which factor would cause the difference?')],
              [q('Dùng cùng xôi, mầm, nước; chỉ đổi nhiệt độ, cùng giờ thử iodine', 'Same rice, sprouts, water; vary only heat, test iodine together'),
                q('Giữ mọi yếu tố khác y hệt và chỉ đổi nhiệt độ, kiểm cùng một giờ mới so công bằng được.', 'Keeping all other factors equal, varying only temperature, and checking at the same hour makes a fair test.'), true],
              [q('Ủ các nồi giống nhau ở cùng một nhiệt độ rồi lấy mẫu thử vào nhiều giờ khác nhau', 'Rest equal pots at one temperature, test iodine at different times'),
                q('Nhiệt độ các nồi giống hệt nhau thì phép thử này có so sánh được nhiệt độ nào nhanh hơn không?', 'If every pot sits at the same temperature, can this test compare which temperature is faster?')],
              [q('Đổi đồng thời cả nhiệt độ ủ, lượng mầm giã và lượng nước cho nhanh', 'Change temperature and sprout weight together to test faster'),
                q('Đổi liền lúc nhiều thứ thì khi có nồi ngọt nhanh hơn, con không tách riêng được vai trò của nhiệt độ.', 'Changing several things at once means you cannot tell whether temperature caused the faster result.')]
            ],
            q('Phép thử công bằng chỉ thay đổi đúng một yếu tố đang kiểm tra là nhiệt độ ủ. Khi các nồi có cùng xôi, cùng lượng mầm giã, cùng nước và cùng giờ lấy mẫu thử iodine, nồi nào hết màu nâu đỏ sớm nhất là ủ nhanh nhất.',
              'A fair test changes only the factor being checked: resting temperature. With identical rice, crushed sprouts, water, and iodine check time, the pot that loses its reddish-brown colour soonest reacted fastest.'),
            { svg: figA2, alt: q('Ba khung giống nhau vẽ ba nồi xôi đặt cạnh ba nhiệt kế chỉ các mức khác nhau, bên dưới hỏi thử nhiệt độ sao cho đúng.', 'Three matching frames showing identical rice pots beside three thermometers at different levels, asking how to test temperature fairly.') }),
          {
            id: 'c8mc-a3', type: 'open', kind: 'explain',
            prompt: q('Thấy mạch nha ngọt lịm, bạn Nam nói: “Xôi nhạt thế, chắc xưởng lén bỏ đường vào rồi!” Con giải thích ngắn gọn cho Nam thế nào?',
              'Tasting sweet malt candy, Nam says: “Sticky rice is plain, so the workshop must have secretly added sugar!” How do you explain briefly to Nam?'),
            figure: { svg: figA3, alt: q('Bên trái là túi đường trắng có dấu gạch chéo đỏ; bên phải là bát xôi nếp, mầm thóc và hũ kẹo mạch nha vàng.', 'On the left a white sugar bag with a red cross; on the right a bowl of sticky rice, sprouted grains, and a jar of amber malt candy.') },
            points: [
              q('Mầm thóc có enzyme amylase cắt tinh bột trong xôi thành đường maltose ngọt.', 'Rice sprouts hold amylase enzyme that cuts rice starch into sweet maltose.'),
              q('Ủ ấm ở khoảng 60 °C giúp phản ứng tạo đường diễn ra nhanh.', 'Resting warm near 60 °C helps the sugar-making reaction run fast.'),
              q('Đun nhỏ lửa làm nước bay hơi nên đường cô đặc lại, vị ngọt đậm hơn.', 'Gentle simmering evaporates water so sugar concentrates and tastes sweeter.')
            ],
            model: q('Nam ơi, không phải bỏ thêm đường đâu. Mầm thóc có enzyme amylase cắt tinh bột trong xôi thành đường maltose ngọt khi ủ ấm quanh 60 °C. Ép lấy nước rồi đun nhỏ lửa, nước bay hơi bớt còn đường ở lại đặc dần nên mạch nha ngọt đậm lắm.',
              'Hey Nam, they did not add sugar. Rice sprouts have amylase that cuts rice starch into sweet maltose while resting warm near 60 °C. Simmering boils off water and concentrates the sugar, making malt candy very sweet.'),
            explain: q('Vị ngọt của mạch nha đến từ hai bước: phản ứng hoá học khi enzyme trong mầm cắt tinh bột thành đường maltose lúc ủ ấm, rồi biến đổi vật lí làm nước bay hơi để đường cô đặc lại khi nấu.',
              'Malt candy’s sweetness comes from two steps: a chemical reaction as sprout enzyme cuts starch into maltose during warm resting, then a physical change boiling water away to concentrate the sugar.')
          }
        ],
        mission: q('Ở nhà, con lấy một miếng cơm trắng nhai thật chậm chừng 1 phút rồi ghi vị lúc đầu và lúc cuối. Sau đó ăn một miếng cơm khác nhưng nuốt nhanh hơn để so sánh. Lần này enzyme amylase không đến từ mầm thóc mà có sẵn trong nước bọt của con.',
          'At home, chew a small bite of plain white rice very slowly for about 1 minute and note its taste at the start and end. Then take another bite and swallow quickly to compare. Here the amylase enzyme does not come from rice sprouts, but is already in your saliva.')
      },
      review: {
        cards: [
          { id: 'c8mc-r1', front: q('Vì sao xôi nếp vốn nhạt mà trộn mầm thóc rồi ủ ấm lại ngọt?', 'Why does plain sticky rice turn sweet when mixed with sprouts and rested warm?'),
            back: q('Enzyme amylase trong mầm thóc cắt các chuỗi tinh bột dài thành đường ngọt maltose. Vì có chất mới sinh ra, đây là phản ứng hoá học.', 'Amylase enzyme in rice sprouts cuts long starch chains into sweet maltose sugar. Because a new substance forms, this is a chemical reaction.') },
          { id: 'c8mc-r2', front: q('Vì sao chỉ cần một ít mầm khô cho cả nồi xôi lớn, và nên giã nhỏ mầm?', 'Why is a small amount of dry sprouts enough for a big pot, and why crush them?'),
            back: q('Enzyme là chất xúc tác không bị dùng hết nên ít mầm vẫn đủ; giã nhỏ giúp tăng diện tích tiếp xúc để phản ứng xảy ra nhanh hơn.', 'Enzyme is a catalyst that is not used up, so a little suffices; crushing increases contact surface area so the reaction runs faster.') },
          { id: 'c8mc-r3', front: q('Nhiệt độ ảnh hưởng thế nào tới bước ủ xôi trộn mầm?', 'How does temperature affect resting the rice-and-sprout mix?'),
            back: q('Ủ nguội thì chậm; ủ ấm quanh 60 °C thì enzyme làm việc nhanh; đun sôi trước khi ủ sẽ làm hỏng enzyme khiến mẻ xôi không ngọt lên.', 'Resting cool is slow; keeping it near 60 °C makes the enzyme work fast; boiling before resting ruins the enzyme so it will not sweeten.') },
          { id: 'c8mc-r4', front: q('Bước đun nhỏ lửa cho nước mạch nha sánh lại thuộc loại biến đổi nào?', 'What kind of change is simmering malt liquid down until thick?'),
            back: q('Đó là biến đổi vật lí: nước bay hơi bớt còn đường maltose ở lại đặc dần nên ngọt đậm hơn, chứ không sinh thêm đường mới.', 'It is a physical change: water evaporates while maltose stays behind and concentrates, tasting sweeter without making extra sugar.') },
          { id: 'c8mc-r5', front: q('Cần nhớ nguyên tắc an toàn nào quanh nồi mạch nha và dung dịch thử iodine?', 'What safety rules matter around a malt-candy pan and iodine test solution?'),
            back: q('Mạch nha đang nấu rất nóng và dính, dễ bỏng nặng nên chỉ xem người lớn làm. Không ăn dung dịch iodine và phải bỏ mọi mẫu đã nhỏ iodine.', 'Cooking malt syrup is very hot and sticky and causes severe burns, so only watch adults. Never ingest iodine solution and discard every tested sample.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
