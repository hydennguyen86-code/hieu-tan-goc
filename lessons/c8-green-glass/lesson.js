/* Lesson: c8-green-glass — Cốc thuỷ tinh xanh: sao mảnh chai vỡ nấu lại thành cốc mới được? /
 * Green glass cups: how can broken bottles become new cups?:
 * vì sao thuỷ tinh mới phải nấu từ cát trắng (SiO₂, chảy khoảng 1 700 °C), thêm soda (Na₂CO₃)
 * hạ nhiệt độ chảy xuống khoảng 1 500 °C và đá vôi (CaCO₃) giúp bền với nước (muối carbonate
 * phân huỷ nhả CO₂: CaCO₃ → CaO + CO₂, là biến đổi hoá học); vì sao mảnh chai vỡ đã là thuỷ tinh
 * sẵn phần soda và vôi nên nấu lại chủ yếu là biến đổi vật lí, không thêm CO₂ từ nguyên liệu và
 * tiết kiệm 25–30% năng lượng nấu (dù nhiên liệu đốt lò vẫn sinh CO₂); thuỷ tinh mềm dần như mật
 * khi nóng nên thổi được; ánh xanh lá nhạt do lẫn ít oxide sắt tự nhiên; nguội nhanh gây căng nứt
 * nên làng Xối Trì (Nam Trực, trước thuộc Nam Định, nay thuộc Ninh Bình) vùi cốc vào tro rơm
 * 12–15 giờ; an toàn với mảnh vỡ, không tự hơ nung thuỷ tinh ở nhà và không hít bụi cát mịn, soda
 * (bài mở rộng của phần Tính theo phương trình hoá học, KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Corning, How Glass is Made,
 *   https://www.corning.com/worldwide/en/innovation/materials-science/glass/how-glass-made.html [trích]:
 *   cát chảy ở khoảng 1 700 °C; soda hạ nhiệt độ nấu nhưng làm thuỷ tinh dễ tan trong nước; đá vôi làm bền.
 * - UNIDO, Glass and Glass Making,
 *   https://downloads.unido.org/ot/47/90/4790570/00001-10000_07459.pdf [trích]:
 *   có soda thì nấu ở khoảng 1 500 °C; vôi làm thuỷ tinh không tan; oxide sắt cho màu xanh; phải làm nguội chậm để hết căng.
 * - Carmeuse, Limestone in Glassmaking,
 *   https://www.carmeuse.com/sites/default/files/2021-08/Article_Limestone%20in%20Glassmaking.pdf [trích]:
 *   khoảng 70–75% silica, 15% soda, 10% vôi; đá vôi phân huỷ nhả CO₂ trong lò.
 * - Hubert, Đại học Lehigh,
 *   https://www.lehigh.edu/imi/teched/GlassProcess/Lectures/Lecture01_Hubert_Comm_glasses_and%20Raw_Matls.pdf [trích]:
 *   dùng 100% mảnh vụn tiết kiệm khoảng 25–30% năng lượng; mảnh sứ, kim loại là tạp chất phải nhặt ra.
 * - Dân Việt 21/07/2020,
 *   https://danviet.vn/nhung-nguoi-co-biet-tai-thet-ra-lua-bien-thu-bo-di-thanh-vat-dung-huyen-thoai-5020202170292486-d853525.html [trích]:
 *   nấu khoảng 6 giờ ở 1 400–1 500 °C.
 * - VTV 02/03/2023,
 *   https://vtv.vn/doi-song/bap-bung-do-lua-giu-nghe-thoi-thuy-tinh-xoi-tri-20230301115110194.htm [trích]:
 *   vùi tro rơm 12–15 giờ.
 * - Lao Động 06/08/2022,
 *   https://laodong.vn/xa-hoi/nam-dinh-nhung-nguoi-hiem-hoi-giu-nghe-thoi-ra-tien-1077372.ldo [trích]:
 *   mảnh thuỷ tinh phân loại theo màu, không bám bẩn; nồi đất sét.
 *
 * Lưu ý số liệu và phạm vi: vài báo ghi lò 1 800 °C hay gần 2 000 °C, nhưng thợ và tài liệu kĩ thuật
 * ghi 1 400–1 500 °C nên bài dùng 1 400–1 500 °C. Không viết phương trình tạo Na₂SiO₃, CaSiO₃ và không
 * dùng thuật ngữ mạng tinh thể, vô định hình. Cách gom mảnh vỡ trong nhà là kiến thức chung an toàn.
 * Mọi số liệu trong câu hỏi (50 kg, 40%, bảng bốn công thức) và các ca ở trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-green-glass/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, ellipse = D.ellipse, poly = D.poly,
    sandHeap = D.sandHeap, crucible = D.crucible, greenCup = D.greenCup, shards = D.shards,
    furnace = D.furnace, blowpipe = D.blowpipe, ashMound = D.ashMound;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    LINE = '#334155', SURF = '#0284c7', MIST = '#e0f2fe', SLATE = '#64748b',
    AMBER = '#d97706', ORANGE = '#ea580c', YELLOW = '#fde047',
    GLASS = '#bbf7d0', GLASS_DARK = '#4ade80', GLASS_LINE = '#15803d',
    CLAY = '#b45309', BRICK = '#9a3412', SAND = '#fef3c7', SODA = '#e0f2fe', LIME = '#e2e8f0';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg|g|kg|mm|cm|m|%|°C|giây|phút|giờ|ngày|mẻ|lần|cốc|chai|dòng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (mg|g|kg|mm|cm|m|%|°C|seconds?|minutes?|hours?|days?|batches?|times?|cups?|bottles?|rows?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: pure white sand -> furnace at 1 400-1 500 C + ? ---------- */
  var figHook = card(
    sandHeap(95, 146, 112, 64, SAND, AMBER) +
    dot(76, 128, 2.2, AMBER) + dot(100, 116, 2.2, AMBER) + dot(116, 132, 2.2, AMBER) +
    go(174, 98, 224, 98, ORANGE, 5) +
    rect(236, 34, 138, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    furnace(246, 52, 74, 92, 'mid') +
    same(350, 108, '?', RED, 36) +
    lab(100, 198, 'cát nguyên', 'pure sand', INK) +
    lab(300, 198, 'lò 1 500 °C?', 'at 1,500 °C?', RED),
    240
  );

  /* ---------- learning chain 1: sand -> soda -> limestone -> remelt -> green tint ---------- */
  var figSandMelt = card(
    sandHeap(92, 146, 108, 62, SAND, AMBER) +
    dot(78, 128, 2.2, AMBER) + dot(98, 112, 2.2, AMBER) + dot(112, 130, 2.2, AMBER) +
    go(164, 102, 224, 102, ORANGE, 5) +
    furnace(248, 42, 106, 112, 'high') +
    lab(200, 198, 'riêng cát chảy ~1 700 °C', 'pure sand melts ~1,700 °C', RED),
    240
  );

  var figSodaLime = card(
    sandHeap(68, 142, 72, 46, SAND, AMBER) +
    sandHeap(138, 142, 62, 38, SODA, SURF) +
    same(104, 72, '+', INK, 26) +
    go(182, 104, 228, 104, SURF, 5) +
    greenCup(268, 56, 68, 86, false) +
    dot(252, 92, 4.5, SURF) + dot(348, 84, 4.5, SURF) + dot(256, 126, 4.5, SURF) +
    path('M272,146 Q288,154 302,146 Q316,154 332,146', SURF, 2.5, ' stroke-linecap="round"') +
    lab(200, 198, 'cát + soda: dễ chảy, tan', 'sand + soda: melts, wears', BLUE),
    240
  );

  var figLimestone = card(
    sandHeap(62, 128, 62, 36, SAND, AMBER) +
    sandHeap(134, 128, 56, 32, SODA, SURF) +
    sandHeap(204, 128, 58, 34, LIME, SLATE) +
    dot(196, 66, 5, '#ffffff', SLATE) + dot(212, 48, 6.5, '#ffffff', SLATE) + dot(204, 30, 4.5, '#ffffff', SLATE) +
    go(244, 102, 286, 102, GREEN, 5) +
    greenCup(300, 56, 62, 76, false) +
    same(200, 172, 'CaCO₃ → CaO + CO₂', RED, 22) +
    lab(200, 212, 'đá vôi bền nước, nhả khí', 'limestone resists water', GREEN),
    248
  );

  var figRemelt = card(
    rect(32, 54, 108, 96, '#ffffff', SLATE, 2, 10) +
    shards(86, 102, GLASS_DARK) +
    poly('186,86 193,64 200,86', ORANGE, RED, 1.6) +
    go(154, 102, 232, 102, ORANGE, 5) +
    rect(246, 54, 114, 96, '#ffffff', GREEN, 2, 10) +
    greenCup(274, 68, 58, 70, true) +
    lab(200, 198, 'mảnh chai chảy: vật lí', 'remelting: physical', GREEN),
    240
  );

  var figGreenTint = card(
    rect(46, 48, 112, 92, '#f0fdf4', SLATE, 2, 4) +
    path('M64,66 L88,90 M74,104 L112,66 M116,120 L140,96', '#cbd5e1', 2.4, ' stroke-linecap="round"') +
    path('M200,24 V162', '#cbd5e1', 2) +
    ellipse(238, 94, 16, 10, '#ffffff', LINE, 2) +
    dot(242, 94, 5, BLUE) +
    go(258, 94, 282, 94, GREEN, 4) +
    rect(290, 42, 26, 104, '#4ade80', GLASS_LINE, 2.2, 3) +
    dot(303, 72, 2.6, GREEN) + dot(303, 98, 2.6, GREEN) + dot(303, 122, 2.6, GREEN) +
    lab(100, 198, 'nhìn thẳng', 'face view', INK) +
    lab(300, 198, 'cạnh: xanh', 'green edge', GREEN),
    240
  );

  /* ---------- learning chain 2 (BEFORE c2: NO ash shown!) ---------- */
  var figSoftGlass = card(
    rect(44, 52, 54, 54, MIST, SURF, 2, 6) +
    path('M56,64 L70,78 M68,62 L84,78', '#ffffff', 2.4, ' stroke-linecap="round"') +
    ellipse(116, 134, 48, 12, '#7dd3fc', SURF, 1.8) +
    path('M200,20 V162', '#cbd5e1', 2) +
    blowpipe(220, 96, 64, true) +
    ellipse(322, 106, 22, 15, ORANGE, RED, 2) +
    ellipse(318, 103, 8, 5, YELLOW, null, 0) +
    lab(100, 198, 'đá: chảy ngay', 'ice: melts fast', SURF) +
    lab(300, 198, 'mềm như mật', 'honey-soft', ORANGE),
    240
  );

  var figCoolStress = card(
    greenCup(74, 52, 68, 92, false) +
    path('M108,62 L96,86 L114,104 L100,132', RED, 3.2, ' stroke-linecap="round" stroke-linejoin="round"') +
    go(26, 78, 64, 78, SURF, 4) + go(26, 114, 64, 114, SURF, 4) +
    path('M200,20 V162', '#cbd5e1', 2) +
    greenCup(266, 52, 68, 92, false) +
    path('M248,66 Q240,94 248,124 M352,66 Q360,94 352,124', AMBER, 3, ' stroke-linecap="round"') +
    lab(100, 198, 'gấp: dễ nứt', 'fast: cracks', RED) +
    lab(300, 198, 'chậm: co đều', 'slow: even', GREEN),
    240
  );

  /* ---------- learning chain 3 (AFTER c2): Xoi Tri -> ash annealing -> energy saving ---------- */
  var figXoiTri = card(
    shards(56, 118, GLASS_DARK) +
    shards(124, 118, '#e2e8f0') +
    go(166, 102, 218, 102, AMBER, 5) +
    crucible(248, 60, 104, 88, ORANGE) +
    path('M268,156 Q280,148 292,156 Q304,148 316,156 Q328,148 340,156', RED, 2.8, ' stroke-linecap="round"') +
    lab(200, 198, 'phân màu, nấu 6 giờ', 'sort, melt about 6 h', CLAY),
    240
  );

  var figAshAnneal = card(
    blowpipe(26, 86, 64, false) +
    rect(92, 56, 62, 76, '#e2e8f0', LINE, 2, 6) +
    greenCup(102, 66, 42, 56, false) +
    go(166, 96, 212, 96, SLATE, 5) +
    ashMound(224, 62, 152, 86) +
    rect(282, 92, 36, 46, '#fed7aa', ORANGE, 2, 4, ' stroke-dasharray="4 3"') +
    lab(200, 198, 'vùi tro rơm 12–15 giờ', 'bury in ash 12–15 h', SLATE),
    240
  );

  var figSaveEnergy = card(
    sandHeap(58, 74, 54, 32, SAND, AMBER) +
    rect(108, 44, 256, 28, '#fca5a5', RED, 2, 6, ' class="bar-raw"') +
    shards(58, 126, GLASS_DARK) +
    rect(108, 112, 184, 28, '#86efac', GREEN, 2, 6, ' class="bar-cullet"') +
    rect(292, 112, 72, 28, '#f0fdf4', GREEN, 2, 6, ' stroke-dasharray="5 4"') +
    lab(200, 198, 'mảnh vụn: bớt 25–30% nhiệt', 'cullet: 25–30% less heat', GREEN),
    240
  );

  /* ---------- summary diagram ---------- */
  var figSummary = card(
    shards(62, 82, GLASS_DARK) +
    go(106, 82, 146, 82, ORANGE, 5) +
    crucible(158, 48, 78, 66, ORANGE) +
    go(248, 82, 288, 82, GREEN, 5) +
    greenCup(306, 44, 58, 72, true) +
    path('M20,136 H380', '#cbd5e1', 2) +
    path('M200,144 V266', '#cbd5e1', 2) +
    lab(100, 174, 'soda, đá vôi', 'soda & lime', BLUE) +
    lab(300, 174, 'ít nhiệt hơn', 'uses less heat', GREEN) +
    lab(100, 232, 'nguội chậm', 'cool slowly', AMBER) +
    lab(300, 232, 'an toàn mảnh', 'shard safety', RED),
    274
  );

  /* ---------- question figures (NO answers shown, neutral frames!) ---------- */
  var figC1 = card(
    rect(14, 30, 112, 128, '#ffffff', SLATE, 2.2, 10) +
    same(70, 56, 'A', INK, 22) +
    greenCup(56, 72, 28, 36, false) +
    sandHeap(42, 146, 32, 20, SAND, AMBER) +
    sandHeap(70, 146, 30, 18, SODA, SURF) +
    sandHeap(98, 146, 30, 18, LIME, SLATE) +
    rect(144, 30, 112, 128, '#ffffff', SLATE, 2.2, 10) +
    same(200, 56, 'B', INK, 22) +
    greenCup(186, 72, 28, 36, false) +
    shards(200, 134, GLASS_DARK) +
    rect(274, 30, 112, 128, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'sao lò B khỏi thêm gì?', 'why furnace B adds none?', BLUE),
    244
  );

  var figC2 = card(
    rect(22, 38, 156, 116, '#ffffff', SLATE, 2.2, 10) +
    poly('66,58 134,58 124,136 76,136', ORANGE, RED, 2.4) +
    ellipse(100, 58, 34, 6, YELLOW, RED, 1.8) +
    path('M48,74 Q42,96 48,118 M152,74 Q158,96 152,118', RED, 2.6, ' stroke-linecap="round"') +
    go(190, 96, 234, 96, SURF, 5) +
    rect(246, 38, 130, 116, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(311, 108, '?', RED, 36) +
    lab(200, 198, 'cốc đỏ rực: làm gì tiếp?', 'glowing cup: next step?', BLUE),
    240
  );

  var figP1 = card(
    rect(12, 12, 182, 118, '#ffffff', SLATE, 2, 10, ' class="act-card"') +
    lab(103, 42, 'A · Đập chai', 'A · Crush', SLATE) +
    shards(103, 100, GLASS_DARK) +

    rect(206, 12, 182, 118, '#ffffff', SLATE, 2, 10, ' class="act-card"') +
    lab(297, 42, 'B · Nung cát', 'B · Heat sand', SLATE) +
    crucible(272, 86, 50, 32, ORANGE) +
    dot(288, 78, 3.2, '#ffffff', SLATE) + dot(304, 80, 3.6, '#ffffff', SLATE) +

    rect(12, 138, 182, 118, '#ffffff', SLATE, 2, 10, ' class="act-card"') +
    lab(103, 168, 'C · Chảy mềm', 'C · Melt soft', SLATE) +
    crucible(78, 210, 50, 34, GLASS_DARK) +

    rect(206, 138, 182, 118, '#ffffff', SLATE, 2, 10, ' class="act-card"') +
    lab(297, 168, 'D · Thổi cốc', 'D · Blow cup', SLATE) +
    blowpipe(244, 224, 44, true) +
    greenCup(310, 206, 32, 38, false) +

    lab(200, 286, 'việc nào tạo chất mới?', 'which forms new matter?', BLUE),
    324
  );

  var figP2 = card(
    rect(18, 40, 108, 112, '#ffffff', SLATE, 2.2, 10) +
    sandHeap(72, 132, 76, 48, SAND, AMBER) +
    rect(144, 40, 108, 112, '#ffffff', SLATE, 2.2, 10) +
    sandHeap(198, 132, 70, 44, SODA, SURF) +
    rect(270, 40, 112, 112, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(200, 198, 'cát và soda: Khoa sai đâu?', 'sand & soda: what error?', RED),
    244
  );

  var figP3 = card(
    rect(18, 40, 108, 112, '#ffffff', SLATE, 2.2, 10) +
    sandHeap(52, 126, 44, 28, SAND, AMBER) +
    sandHeap(94, 126, 40, 24, SODA, SURF) +
    rect(144, 40, 108, 112, '#ffffff', SLATE, 2.2, 10) +
    greenCup(172, 62, 52, 68, false) +
    rect(180, 86, 36, 38, MIST, SURF, 1.5, 3) +
    rect(270, 40, 112, 112, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(200, 198, 'quên đá vôi: cốc ra sao?', 'no limestone: what happens?', BLUE),
    244
  );

  var figP4 = card(
    rect(18, 46, 76, 86, LIME, SLATE, 2, 14) +
    sandHeap(56, 114, 52, 34, '#ffffff', SLATE) +
    rect(108, 18, 276, 56, MIST, SURF, 2, 10) +
    lab(246, 41, '50 kg đá vôi', '50 kg limestone', BLUE) +
    rect(108, 86, 276, 56, '#f1f5f9', SLATE, 2, 10) +
    lab(246, 109, 'thay 40% vụn', '40% cullet swap', INK) +
    lab(200, 194, 'bớt ? kg CO₂', 'saves ? kg CO₂', RED),
    236
  );

  var figP5 = card(
    shards(46, 38, GLASS_DARK) +
    greenCup(336, 16, 36, 42, true) +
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
    rect(12, 10, 88, 56, MIST, SURF, 2, 8) + lab(56, 33, 'Mẫu', 'Mix', BLUE) +
    rect(108, 10, 136, 56, MIST, SURF, 2, 8) + lab(176, 33, 'Nấu (°C)', 'Melt (°C)', BLUE) +
    rect(252, 10, 136, 56, MIST, SURF, 2, 8) + lab(320, 33, 'Mất (mg)', 'Loss (mg)', BLUE) +

    rect(12, 72, 88, 56, '#ffffff', SLATE, 2, 8, ' class="mix-row"') + same(56, 108, 'A', INK, 22) +
    rect(108, 72, 136, 56, '#ffffff', SLATE, 2, 8) + lab(176, 95, '1 700', '1,700', INK) +
    rect(252, 72, 136, 56, '#ffffff', SLATE, 2, 8) + same(320, 108, '0', INK, 22) +

    rect(12, 134, 88, 56, '#ffffff', SLATE, 2, 8, ' class="mix-row"') + same(56, 170, 'B', INK, 22) +
    rect(108, 134, 136, 56, '#ffffff', SLATE, 2, 8) + lab(176, 157, '1 250', '1,250', INK) +
    rect(252, 134, 136, 56, '#ffffff', SLATE, 2, 8) + same(320, 170, '60', INK, 22) +

    rect(12, 196, 88, 56, '#ffffff', SLATE, 2, 8, ' class="mix-row"') + same(56, 232, 'C', INK, 22) +
    rect(108, 196, 136, 56, '#ffffff', SLATE, 2, 8) + lab(176, 219, '1 480', '1,480', INK) +
    rect(252, 196, 136, 56, '#ffffff', SLATE, 2, 8) + same(320, 232, '2', INK, 22) +

    rect(12, 258, 88, 56, '#ffffff', SLATE, 2, 8, ' class="mix-row"') + same(56, 294, 'D', INK, 22) +
    rect(108, 258, 136, 56, '#ffffff', SLATE, 2, 8) + lab(176, 281, '1 560', '1,560', INK) +
    rect(252, 258, 136, 56, '#ffffff', SLATE, 2, 8) + same(320, 294, '1', INK, 22) +

    lab(200, 344, '≤ 1 500 °C và ≤ 5 mg?', '≤ 1,500 °C & ≤ 5 mg?', RED),
    384
  );

  var figA1 = card(
    rect(18, 40, 108, 112, '#ffffff', SLATE, 2.2, 10) +
    shards(72, 108, GLASS_DARK) +
    path('M72,56 V74 M63,65 H81', GREEN, 3.6, ' stroke-linecap="round"') +
    rect(144, 40, 108, 112, '#ffffff', SLATE, 2.2, 10) +
    rect(164, 96, 68, 44, BRICK, LINE, 2, 4) +
    rect(204, 58, 18, 40, '#64748b', LINE, 2, 2) +
    dot(213, 49, 5, '#cbd5e1', SLATE) +
    rect(270, 40, 112, 112, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(200, 198, 'vì sao CO₂ ống khói giảm?', 'why does chimney CO₂ drop?', BLUE),
    244
  );

  var figA2 = card(
    rect(24, 38, 156, 116, '#ffffff', SLATE, 2.2, 10) +
    path('M36,132 H168', SLATE, 2.5) +
    shards(84, 118, GLASS_DARK) +
    shards(128, 120, GLASS) +
    go(190, 96, 238, 96, SURF, 5) +
    rect(250, 38, 126, 116, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(313, 108, '?', RED, 36) +
    lab(200, 198, 'cốc vỡ trên sàn: làm sao?', 'broken cup: what to do?', RED),
    244
  );

  var figA3 = card(
    rect(18, 40, 108, 110, '#ffffff', SLATE, 2.2, 10) +
    rect(64, 54, 16, 24, GLASS, GLASS_LINE, 1.8, 3) +
    rect(54, 78, 36, 58, GLASS, GLASS_LINE, 2, 8) +
    rect(144, 40, 108, 110, '#ffffff', SLATE, 2.2, 10) +
    furnace(164, 56, 68, 80, 'mid') +
    rect(270, 40, 112, 110, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(200, 198, 'đập chai nấu lại: đáp sao?', 'smash to remelt: reply?', RED),
    240
  );

  var altSodaLime = q('Đống cát trắng cộng đống soda chỉ mũi tên sang chiếc cốc thuỷ tinh đang bị các giọt nước ăn mòn mờ dần.',
    'Heaps of white sand and soda ash point to a glass cup slowly wearing away in water.');
  var altRemelt = q('Mảnh chai thuỷ tinh xanh qua ngọn lửa nóng chỉ mũi tên sang chiếc cốc thuỷ tinh xanh mới có bọt khí nhỏ.',
    'Green broken bottle shards pass through heat to become a new green glass cup with tiny bubbles.');
  var altCoolStress = q('Bên trái là cốc nguội gấp bị nứt đỏ; bên phải là cốc nguội chậm co đều còn nguyên vẹn.',
    'On the left, a fast-cooled cup cracks red; on the right, a slowly cooled cup shrinks evenly and stays intact.');
  var altGreenTint = q('Bên trái là tấm kính nhìn thẳng trong suốt; bên phải là con mắt nhìn dọc cạnh kính thấy ánh xanh lá nhạt.',
    'On the left, a clear glass pane viewed face-on; on the right, an eye looking into the thick edge sees a pale green tint.');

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
    id: 'c8-green-glass',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng hoá học lớp 8. Sao mảnh chai vỡ nấu lại thành cốc xanh mới được?',
      'Grade 8 chemistry extension. How can broken glass bottles be melted into new green cups?'),
    terms: [
      q('thuỷ tinh vụn', 'cullet'),
      q('cát trắng (SiO₂)', 'silica sand (SiO₂)'),
      q('soda (Na₂CO₃)', 'soda ash (Na₂CO₃)'),
      q('đá vôi (CaCO₃)', 'limestone (CaCO₃)'),
      q('ống thổi thuỷ tinh', 'glass blowpipe')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VTV4', verified: '2026-12-27', title: q('Làng nghề thổi thuỷ tinh truyền thống', 'A traditional glass-blowing village (Vietnamese)'), url: 'https://www.youtube.com/watch?v=P0EYatpn0Ow' },
      { kind: 'video', lang: 'en', source: 'MocomiKids', verified: '2026-12-27', title: q('Thuỷ tinh được làm thế nào? (tiếng Anh)', 'How is glass made?'), url: 'https://www.youtube.com/watch?v=foi10wJpT5I' }
    ],
    steps: {
      hook: {
        scenario: q('Thuỷ tinh mới làm từ cát trắng. Giả sử con đặt một nắm cát trắng khô nguyên chất vào lò thổi cốc ở làng Xối Trì (Nam Trực, trước thuộc Nam Định, nay thuộc Ninh Bình), nơi lò nóng khoảng 1 400–1 500 °C suốt 6 giờ, mà không trộn thêm thứ gì.',
          'New glass is made from white sand. Suppose you put a handful of pure dry white sand into a cup-blowing furnace in Xoi Tri village (Nam Truc, formerly Nam Dinh, now Ninh Binh) at about 1,400–1,500 °C for 6 hours, mixing nothing else in.'),
        prompt: q('Sau 6 giờ trong lò nóng như vậy, con đoán nắm cát trắng nguyên chất đó ra sao?',
          'After 6 hours in that hot furnace, what do you guess happens to the pure white sand?'),
        figure: { svg: figHook, alt: q('Đống cát trắng nguyên chất chỉ mũi tên vào lò nấu 1 500 °C kèm dấu hỏi.',
          'A heap of pure white sand points into a 1,500 °C furnace beside a question mark.') },
        options: [
          { text: q('Chảy ngay thành thuỷ tinh trong suốt', 'Melts straight into clear liquid glass') },
          { text: q('Vẫn là hạt cát rắn, chưa đủ nóng để chảy', 'Stays solid sand, not hot enough to melt') },
          { text: q('Cháy bùng thành lửa rồi hoá thành tro xám', 'Catches fire brightly and turns into grey ash') }
        ],
        answer: 1,
        reveal: q('Cát trắng nguyên chất **vẫn chưa chảy**, vì riêng cát phải tới khoảng 1 700 °C mới chảy được. Vậy sao lò thổi cốc ở làng Xối Trì chỉ nóng khoảng 1 400–1 500 °C mà vẫn nấu được mảnh chai vỡ thành những chiếc cốc xanh mới?',
          'Pure white sand **still stays solid**, because sand alone needs about 1,700 °C to melt. So how can a Xoi Tri furnace at only 1,400–1,500 °C melt broken bottles into new green cups?')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều là mô hình giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cases in Game 1 are made-up models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'c8-green-glass/lab',
        tasks: [
          { id: 'c8gl-t1', auto: true, text: q('Mở Lò cần nóng hơn hay bớt nóng? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Hotter furnace or cooler furnace? Get 4 cases right on the first guess.') },
          { id: 'c8gl-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell you? Get 4 cases right on the first guess.') },
          { id: 'c8gl-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những thay đổi nào làm lò cần nóng hơn hoặc bớt nóng, và thay đổi nào không làm đổi mức nóng?', 'Answer for yourself, then tick: in Game 1, which changes made the furnace need more or less heat, and which ones made no difference?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ cát trắng tới mảnh thuỷ tinh', 'From white sand to glass'),
            items: [
              { svg: figSandMelt, alt: q('Đống cát trắng chỉ mũi tên vào lò lửa lớn cần nhiệt độ khoảng 1 700 °C mới chảy.', 'A heap of white sand points into a high-flame furnace needing about 1,700 °C to melt.'),
                text: q('Thuỷ tinh mới làm từ cát trắng (SiO₂). Riêng cát rất khó chảy, cần lò nóng khoảng 1 700 °C.', 'New glass starts from white sand (SiO₂). Pure sand is hard to melt and needs about 1,700 °C.') },
              { svg: figSodaLime, alt: altSodaLime,
                text: q('Thêm soda (Na₂CO₃) giúp hỗn hợp chảy quanh 1 500 °C, nhưng thuỷ tinh ấy lại tan dần trong nước.', 'Adding soda ash (Na₂CO₃) lowers melting to around 1,500 °C, yet that glass slowly dissolves in water.') },
              { svg: figLimestone, alt: q('Ba đống cát, soda và đá vôi có bọt khí bay lên chỉ sang cốc thuỷ tinh bền nước, bên dưới ghi CaCO₃ → CaO + CO₂.', 'Three heaps of sand, soda, and limestone release bubbles into a water-resistant cup, labelled CaCO₃ → CaO + CO₂ below.'),
                text: q('Thêm đá vôi (CaCO₃) giúp thuỷ tinh bền với nước. Khi nung, muối carbonate nhả CO₂: CaCO₃ → CaO + CO₂.', 'Adding limestone (CaCO₃) makes glass resist water. Heated carbonate salts release gas: CaCO₃ → CaO + CO₂.') },
              { svg: figRemelt, alt: altRemelt,
                text: q('Mảnh chai vốn đã là thuỷ tinh, đã nhả hết CO₂ lần đầu; nấu lại là biến đổi vật lí.', 'Broken bottles are already glass that released CO₂ earlier; remelting them is mainly a physical change.') },
              { svg: figGreenTint, alt: altGreenTint,
                text: q('Ánh xanh lá nhạt ở cốc hay cạnh kính là do lẫn ít oxide sắt tự nhiên, không phải phẩm màu.', 'The pale green tint in cups or glass edges comes from trace natural iron oxide, not green dye.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8gl-c1', 'explain',
              q('Giả sử lò A nấu cát, soda, đá vôi; lò B chỉ nấu mảnh chai sạch mà vẫn ra cốc bền nước. Vì sao lò B không cần thêm soda và đá vôi?',
                'Suppose furnace A melts sand, soda ash, and limestone; furnace B melts only clean broken bottles yet makes water-resistant cups. Why does furnace B need no soda ash or limestone?'),
              [
                [q('Soda, đá vôi chỉ để tạo màu, thiếu cũng không sao', 'Soda and limestone only add colour, so skip them'),
                  q('Nếu chỉ để tạo màu thì vì sao cốc thiếu đá vôi lại tan dần trong nước?', 'If they only add colour, why does a cup made without limestone slowly dissolve in water?')],
                [q('Lửa lò B nóng hơn nên không cần thêm chất gì', 'Furnace B burns hotter, so nothing needs adding'),
                  q('Đề không nói hai lò nóng khác nhau. Hai lò khác nhau ở thứ bỏ vào: mảnh chai vốn được nấu từ gì?', 'Nothing says one furnace is hotter. They differ in what goes in: what was bottle glass first made from?')],
                [q('Mảnh chai đã mang sẵn phần soda và vôi bên trong', 'Broken glass already holds soda and lime inside'),
                  q('Thuỷ tinh cũ đã được nấu từ cát, soda và đá vôi nên chỉ cần chảy mềm rồi thổi lại.', 'Old glass was already made from sand, soda ash, and limestone, so it only needs remelting and reshaping.'), true],
                [q('Cốc từ mảnh chai chỉ dùng keo chịu nhiệt dán lại', 'Recycled cups are only held by heatproof glue'),
                  q('Keo sẽ cháy rụi trong lò nóng; mảnh chai trong nồi thật sự đã chảy hoà thành một khối.', 'Glue would burn away in a hot furnace; the shards truly melted into one smooth mass.')]
              ],
              q('Mảnh chai vốn đã là thuỷ tinh hoàn chỉnh, mang sẵn thành phần từ cát, soda và đá vôi của lần nấu đầu. Vì vậy lò B chỉ cần nấu chảy mềm rồi tạo hình lại mà không cần thêm soda hay đá vôi.',
                'Broken bottles are already finished glass carrying the sand, soda ash, and lime from their first melt. Furnace B simply softens and reshapes them without adding fresh soda or limestone.'),
              { svg: figC1, alt: q('Ba khung trung tính: lò A nấu cát, soda và đá vôi; lò B chỉ nấu mảnh chai; khung dấu hỏi.', 'Three neutral frames: furnace A melting sand, soda, and limestone; furnace B melting only shards; and a question mark box.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Cốc xanh là do pha phẩm màu, hay thuỷ tinh là cát dán keo?” Không. Màu xanh đến từ ít oxide sắt tự nhiên trong cát và mảnh chai.', '“Are green cups dyed, or is glass sand held by glue?” No. The pale green tint comes from trace natural iron oxide in sand and cullet.') },
          {
            type: 'chain',
            title: q('Nóng thì mềm dẻo, nguội nhanh thì dễ nứt', 'Soft when hot, cracks if cooled too fast'),
            items: [
              { svg: figSoftGlass, alt: q('Bên trái là viên nước đá chảy ngay thành vũng nước; bên phải là khối thuỷ tinh nóng trên ống thổi kéo mềm như mật.', 'On the left, an ice cube melts straight into water; on the right, hot glass on a blowpipe stretches like honey.'),
                text: q('Thuỷ tinh không có điểm nóng chảy rõ như nước đá; nóng lên thì mềm như mật nên thổi được.', 'Glass has no sharp melting point like ice; it softens like thick honey when hot so makers can blow it.') },
              { svg: figCoolStress, alt: altCoolStress,
                text: q('Chỗ nguội trước co trước, chỗ sau co sau khiến thuỷ tinh bị căng dễ nứt; nguội chậm co đều.', 'When outer parts cool and shrink before the inside, stress builds and cracks glass; slow cooling shrinks evenly.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8gl-c2', 'real-world',
              q('Một chiếc cốc vừa thổi xong còn đỏ rực, thành cốc có chỗ dày chỗ mỏng. Để cốc ít nứt vỡ nhất, thợ nên làm gì tiếp theo?',
                'A freshly blown cup is still glowing red, with thicker and thinner spots. What should the maker do next so it is least likely to crack?'),
              [
                [q('Vùi vào tro rơm ấm rồi để nguội dần tới hôm sau', 'Bury in warm straw ash to cool until next day'),
                  q('Tro rơm giữ nhiệt để cốc nguội thật chậm, các phần dày mỏng co đều nên tránh căng nứt.', 'Warm straw ash insulates the cup so thick and thin spots cool and shrink evenly without stress cracks.'), true],
                [q('Nhúng ngay vào chậu nước lạnh cho cứng thật nhanh', 'Dip straight into cold water to harden quickly'),
                  q('Gặp nước lạnh, mặt ngoài nguội co gấp trong khi ruột còn đỏ rực thì bên trong cốc chịu gì?', 'In cold water, the surface shrinks abruptly while the inside stays glowing hot—what happens to stress?')],
                [q('Đặt ngay trước chiếc quạt thổi mạnh cho nguội đều', 'Set right before a strong fan to blow cool air'),
                  q('Gió quạt làm mặt đón gió và chỗ mỏng nguội rất nhanh, trong khi chỗ dày vẫn còn nóng rực.', 'A strong fan chills thin areas and the windy side fast while thick spots stay scorching hot.')],
                [q('Đặt thẳng lên nền xi măng mát cho mau nguội', 'Set straight on a cool concrete floor'),
                  q('Đáy cốc chạm nền xi măng mát sẽ nguội đột ngột so với miệng cốc đang nóng, dễ nứt đáy.', 'The base touching cool concrete chills suddenly while the hot rim lags behind, risking cracks.')]
              ],
              q('Chiếc cốc còn đỏ rực có chỗ dày chỗ mỏng nên cần nguội thật chậm để mọi phần co đều. Vùi vào tro rơm ấm giữ nhiệt suốt nhiều giờ giúp thuỷ tinh không bị căng nứt.',
                'A glowing cup with uneven walls must cool very slowly so every part shrinks evenly. Burying it in warm straw ash holds heat for hours and prevents stress cracks.'),
              { svg: figC2, alt: q('Chiếc cốc mới thổi còn đỏ rực chỉ mũi tên sang ô dấu hỏi hỏi cần làm gì tiếp.', 'A freshly blown glowing-red cup points to a question mark box asking what to do next.') })
          },
          {
            type: 'chain',
            title: q('Làng nghề Xối Trì và lợi ích khi nấu lại mảnh chai', 'Xoi Tri village and benefits of remelting cullet'),
            items: [
              { svg: figXoiTri, alt: q('Hai đống mảnh chai xanh và trắng đã phân loại chỉ mũi tên sang nồi đất sét đang nấu chảy nóng.', 'Sorted green and clear bottle shards point toward a hot clay crucible melting glass.'),
                text: q('Ở Xối Trì, mảnh chai được phân màu, rửa sạch rồi nấu khoảng 6 giờ trong nồi đất sét.', 'In Xoi Tri, broken bottles are colour-sorted, washed, and melted about 6 hours in a heatproof clay crucible.') },
              { svg: figAshAnneal, alt: q('Ống thổi chiếc cốc trong khuôn chỉ mũi tên sang đống tro rơm có cốc nóng đang vùi bên trong.', 'A blowpipe shaping a cup in a mould points to a mound of straw ash burying a hot cup.'),
                text: q('Thợ thổi vào khuôn, cắt và hơ tròn miệng cốc, rồi vùi tro rơm 12–15 giờ cho nguội dần.', 'Makers blow into moulds, trim and fire-smooth rims, then bury cups in straw ash for 12–15 hours.') },
              { svg: figSaveEnergy, alt: q('Thanh năng lượng nấu từ cát mới dài hơn hẳn thanh nấu từ toàn mảnh vụn, phần nét đứt cho thấy tiết kiệm 25–30%.', 'The energy bar for melting fresh sand is much longer than for all cullet, with a dashed section showing 25–30% saved.'),
                text: q('Dùng toàn mảnh vụn tiết kiệm 25–30% năng lượng nấu; nhiên liệu đốt lò (than, gas) vẫn sinh khí CO₂.', 'Using all cullet saves 25–30% melting energy, though furnace fuel such as coal or gas still releases CO₂.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Làng Xối Trì (Nam Trực, trước thuộc Nam Định, nay thuộc Ninh Bình) giữ nghề thổi cốc xanh thủ công ở lò 1 400–1 500 °C.', 'Xoi Tri village (Nam Truc, formerly Nam Dinh, now Ninh Binh) keeps traditional green-cup glassblowing at 1,400–1,500 °C.') },
          { type: 'callout', kind: 'myth', text: q('“Nấu lại mảnh chai tạo ra chất mới?” Không. Mảnh chai chỉ chảy mềm rồi cứng lại, chủ yếu là biến đổi vật lí.', '“Does remelting broken bottles make a new substance?” No. It just softens and hardens again—mainly a physical change.') },
          { type: 'callout', kind: 'model', text: q('Vài báo ghi lò tới 1 800–2 000 °C, nhưng thợ và tài liệu kĩ thuật ghi 1 400–1 500 °C. Số liệu trong bài tập đều là giả sử.', 'Some articles cite 1,800–2,000 °C, yet artisans and technical guides give 1,400–1,500 °C. All exercise numbers are made up.') },
          { type: 'callout', kind: 'warning', text: q('Không nhặt mảnh thuỷ tinh bằng tay trần; không tự hơ nung thuỷ tinh ở nhà kẻo nứt, bắn mảnh; không hít bụi cát mịn hay bụi soda.', 'Never pick up glass shards bare-handed; never heat glass at home as uneven heat shatters it; never breathe fine sand or soda dust.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: mảnh chai qua nồi nấu thành cốc xanh; nhớ soda và đá vôi, ít nhiệt hơn, nguội chậm và an toàn mảnh vỡ.', 'Summary diagram: cullet melted in a crucible becomes a green cup; remember soda and lime, less heat, slow cooling, and shard safety.') },
        keyPoints: [
          { svg: figSodaLime, alt: altSodaLime, text: q('Soda giúp cát dễ chảy hơn, đá vôi giúp thuỷ tinh bền nước.', 'Soda ash lowers melting heat; limestone keeps glass water-resistant.') },
          { svg: figRemelt, alt: altRemelt, text: q('Nấu mảnh chai là biến đổi vật lí, đỡ tốn nhiệt và CO₂.', 'Remelting cullet is a physical change using less heat and CO₂.') },
          { svg: figCoolStress, alt: altCoolStress, text: q('Thuỷ tinh mềm dần khi nóng, cần nguội chậm để tránh nứt.', 'Glass softens gradually when hot and needs slow cooling against cracks.') },
          { svg: figGreenTint, alt: altGreenTint, text: q('Màu xanh nhạt do ít oxide sắt tự nhiên, không phải phẩm màu.', 'Pale green glass comes from trace natural iron oxide, not dye.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Nung đá vôi và soda tạo CO₂ là biến đổi hoá học, còn nấu chảy mảnh chai chủ yếu là biến đổi vật lí.', 'Heating limestone and soda to release CO₂ is a chemical change, while remelting cullet is mainly physical.') },
          { lesson: 'c8-stoichiometry', note: q('Từ phương trình CaCO₃ → CaO + CO₂, con tính được lượng khí CO₂ giảm khi thay một phần đá vôi bằng mảnh chai.', 'From CaCO₃ → CaO + CO₂, you can calculate how much CO₂ is saved when cullet replaces part of the limestone.') }
        ]
      },
      practice: {
        questions: [
          mc('c8gl-p1', 'connect',
            q('Nối với bài Phản ứng hoá học. Bốn việc ở xưởng thuỷ tinh vẽ trong hình đều là giả sử. Việc nào có chất mới tạo thành?',
              'Link to Chemical Reactions. All four glass-workshop actions shown in the figure are made-up examples. Which action forms a new substance?'),
            [
              [q('A — đập những chiếc chai cũ vỡ thành mảnh vụn nhỏ', 'A — crushing old bottles into small broken shards'),
                q('Đập chai thành mảnh chỉ đổi hình dạng và kích cỡ; từng mảnh nhỏ vẫn là chất thuỷ tinh cũ.', 'Crushing bottles only changes shape and size; every small shard is still the same old glass.')],
              [q('B — nung đá vôi với cát, soda thấy sủi bọt khí', 'B — heating limestone, sand, and soda with gas'),
                q('Đá vôi và soda bị nung phân huỷ, sinh ra khí CO₂ và thành phần thuỷ tinh mới.', 'Heated limestone and soda decompose, releasing CO₂ gas and forming new glass material.'), true],
              [q('C — nấu mảnh chai sạch cho chảy mềm trong nồi đất', 'C — melting clean broken shards soft in a pot'),
                q('Mảnh chai nóng lên thì mềm dẻo, nguội đi lại cứng thành thuỷ tinh như cũ, giống sáp nến chảy.', 'Shards soften when heated and harden back into the same glass when cooled, like melted wax.')],
              [q('D — thổi khối thuỷ tinh mềm phồng thành cốc', 'D — blowing a soft hot glass gob into a cup'),
                q('Thổi phồng chỉ kéo giãn khối thuỷ tinh thành dáng chiếc cốc chứ có đổi sang chất khác không?', 'Blowing only stretches soft glass into a cup shape—does it turn into a different substance?')]
            ],
            q('Đập chai, nấu chảy mảnh chai hay thổi phồng chỉ đổi hình dạng và trạng thái của thuỷ tinh cũ (biến đổi vật lí). Chỉ khi nung cát với soda và đá vôi, muối carbonate phân huỷ nhả khí CO₂ mới là biến đổi hoá học tạo chất mới.',
              'Crushing bottles, melting shards, or blowing shapes only changes form or state (physical changes). Heating sand with soda ash and limestone decomposes carbonates into CO₂ gas, which is a chemical change forming new substances.'),
            { svg: figP1, alt: q('Bốn khung trung tính ghi bốn việc: A Đập chai, B Nung sủi khí, C Chảy mềm, D Thổi cốc.', 'Four neutral cards showing four actions: A Crush, B Gas heat, C Melt soft, D Blow cup.') }),
          mc('c8gl-p2', 'find-error',
            q('Bạn Khoa nói: “Cát nào cũng chảy ở 1 500 °C, thợ bỏ soda vào chỉ để thuỷ tinh có màu đẹp.” Bạn Khoa nhầm ở chỗ nào?',
              'Khoa says: “All sand melts at 1,500 °C; makers add soda ash only to give glass a nice colour.” Where is Khoa wrong?'),
            [
              [q('Cát trắng không phải nguyên liệu chính để nấu thuỷ tinh mới', 'White sand is not the main ingredient of new glass'),
                q('Thuỷ tinh mới có phần lớn thành phần nấu từ cát trắng (SiO₂) đấy.', 'New glass is mostly made from white silica sand (SiO₂).')],
              [q('Soda giúp thuỷ tinh có nhiều bọt ga giống nước ngọt đóng chai', 'Soda ash adds fizzy bubbles like bottled soft drinks'),
                q('Soda ở đây là muối Na₂CO₃ trong công nghiệp thuỷ tinh, không phải nước ngọt có ga đâu.', 'Soda ash here is industrial Na₂CO₃, not fizzy soda pop.')],
              [q('Soda tạo màu xanh, còn đá vôi mới là thứ làm cát dễ chảy', 'Soda makes the green tint while limestone eases melting'),
                q('Màu xanh nhạt do tạp chất sắt tự nhiên; còn đá vôi thêm vào để giữ thuỷ tinh bền với nước.', 'Trace natural iron gives the green tint, while limestone is added to keep glass water-resistant.')],
              [q('Riêng cát cần lò nóng hơn nhiều; soda giúp hạ nhiệt độ nấu', 'Pure sand needs far higher heat; soda eases melting'),
                q('Cát nguyên chất phải tới khoảng 1 700 °C mới chảy; soda giúp hạ nhiệt độ chảy chứ không tạo màu.', 'Pure sand needs about 1,700 °C to melt; soda ash lowers melting temperature rather than colouring glass.'), true]
            ],
            q('Riêng cát trắng cần khoảng 1 700 °C mới chảy. Thợ thêm soda (Na₂CO₃) để hỗn hợp chảy ở nhiệt độ thấp hơn, quanh 1 500 °C, chứ không phải để tạo màu hay tạo ga.',
              'Pure white sand needs about 1,700 °C to melt. Makers add soda ash (Na₂CO₃) to lower the melting temperature to around 1,500 °C, not to add colour or fizz.'),
            { svg: figP2, alt: q('Ba khung trung tính: đống cát trắng, đống soda và ô dấu hỏi hỏi Khoa sai ở đâu.', 'Three neutral frames: a heap of white sand, a heap of soda ash, and a question mark box asking where Khoa is wrong.') }),
          mc('c8gl-p3', 'what-if',
            q('Giả sử xưởng nấu thuỷ tinh mới nhưng quên bỏ đá vôi, chỉ nấu cát trắng với soda. Chiếc cốc làm ra dùng đựng nước lâu ngày sẽ ra sao?',
              'Suppose a workshop makes new glass but forgets limestone, melting only white sand and soda ash. What happens if that cup holds water over time?'),
            [
              [q('Cốc càng ngâm nước lâu càng trở nên trong suốt hơn', 'The cup turns brighter and clearer when soaked in water'),
                q('Cốc làm từ riêng cát và soda có giữ được bề mặt bền đẹp khi gặp nước lâu ngày không?', 'Can glass made from only sand and soda keep a smooth durable surface in water?')],
              [q('Mặt cốc bị nước hoà tan dần, trở nên mờ đục và mòn đi', 'Water slowly dissolves its surface, turning it cloudy'),
                q('Thiếu đá vôi, thuỷ tinh từ cát và soda không bền với nước nên bị hoà tan dần làm mờ mòn.', 'Without limestone, sand-and-soda glass is not water-resistant and slowly dissolves and clouds.'), true],
              [q('Cốc tự đổi hẳn sang màu xanh đậm như lá cây ngoài vườn', 'The cup turns deep leafy green all on its own'),
                q('Màu xanh của thuỷ tinh do tạp chất oxide sắt quyết định, không phải do thiếu đá vôi.', 'Glass’s green tint comes from trace iron oxide, not from missing limestone.')],
              [q('Cốc mềm dẻo ra như đất sét ướt rồi tan ngay trong giây lát', 'The cup turns soft like wet clay and fades in seconds'),
                q('Thuỷ tinh thiếu đá vôi chỉ bị nước ăn mòn và hoà tan từ từ chứ không nhão ra ngay như đất sét.', 'Limestone-free glass dissolves gradually over time rather than turning instantly mushy like wet clay.')]
            ],
            q('Thuỷ tinh chỉ nấu từ cát và soda không bền với nước. Khi đựng nước lâu ngày, bề mặt cốc bị nước hoà tan dần, trở nên mờ và mòn; thêm đá vôi mới giúp thuỷ tinh bền với nước.',
              'Glass melted from only sand and soda ash is not water-resistant. Holding water over time slowly dissolves its surface, leaving it cloudy and worn; limestone is what makes glass resist water.'),
            { svg: figP3, alt: q('Ba khung trung tính: đống cát và soda không có đá vôi, chiếc cốc đựng nước và khung dấu hỏi.', 'Three neutral frames: sand and soda without limestone, a cup holding water, and a question mark box.') }),
          {
            id: 'c8gl-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử mẻ mới cần 50 kg đá vôi (CaCO₃). Xưởng thay 40% nguyên liệu, cả đá vôi, bằng mảnh chai. Tính riêng đá vôi, bớt được mấy kg CO₂? (Ca = 40, C = 12, O = 16)',
              'Suppose a batch needs 50 kg of pure limestone (CaCO₃). Replacing 40% of raw materials, including limestone, with cullet saves how many kg of CO₂ from limestone? (Ca = 40, C = 12, O = 16)'),
            figure: { svg: figP4, alt: q('Đống đá vôi bên cạnh hai khung ghi 50 kg đá vôi và thay 40% vụn; bên dưới hỏi bớt bao nhiêu kg CO₂.', 'A heap of limestone beside two boxes reading 50 kg limestone and 40% cullet swap; below asks how many kg of CO₂ are saved.') },
            answer: 8.8, tolerance: 0.05, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 22, feedback: q('22 kg là lượng CO₂ của cả 50 kg đá vôi. Xưởng chỉ thay 40% bằng mảnh chai, vậy lượng khí bớt được bằng cả 22 kg hay ít hơn?', '22 kg is the CO₂ from all 50 kg of limestone. Since cullet replaces only 40%, is the CO₂ saved equal to 22 kg or less?') },
              { value: 20, feedback: q('20 kg mới là khối lượng đá vôi CaCO₃ bớt được. Khi nung theo CaCO₃ → CaO + CO₂, toàn bộ 20 kg đó thành khí hay chỉ một phần?', '20 kg is only the limestone CaCO₃ mass saved. In CaCO₃ → CaO + CO₂, does all 20 kg turn into gas or only part of it?') },
              { value: 13.2, feedback: q('13,2 kg là lượng CO₂ vẫn còn thải ra từ phần 60% đá vôi còn lại. Đề đang hỏi lượng CO₂ bớt được hay phần còn thải?', '13.2 kg is the CO₂ still emitted from the remaining 60% of limestone. Does the question ask for CO₂ saved or CO₂ still emitted?') }
            ],
            wrongFeedback: q('Con đã tìm khối lượng đá vôi giảm đi, rồi tính lượng CO₂ theo tỉ lệ khối lượng trong phương trình CaCO₃ → CaO + CO₂ chưa?', 'Did you find how much limestone is replaced, then compute CO₂ from the mass ratio in CaCO₃ → CaO + CO₂?'),
            hint: q('40% của 50 kg là bao nhiêu kg đá vôi, và khối lượng phân tử của CaCO₃ so với CO₂ có tỉ lệ thế nào?', 'What is 40% of 50 kg of limestone, and how does the molecular mass of CO₂ compare with CaCO₃?'),
            explain: q('Lượng đá vôi bớt được là 50 · 0,4 = 20 kg. Vì M(CaCO₃) = 40 + 12 + 48 = 100 và M(CO₂) = 12 + 32 = 44, nên khí CO₂ bớt được là 20 · 44 : 100 = 8,8 kg.',
              'Limestone saved is 50 · 0.4 = 20 kg. Since M(CaCO₃) = 40 + 12 + 48 = 100 and M(CO₂) = 12 + 32 = 44, CO₂ saved is 20 · 44 / 100 = 8.8 kg.')
          },
          {
            id: 'c8gl-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm việc ở xưởng thổi cốc thuỷ tinh từ mảnh chai theo đúng thứ tự từ lúc chuẩn bị tới khi ra cốc hoàn chỉnh.',
              'Put these five workshop steps for blowing glass cups from broken bottles in the right order, from preparation to finished cup.'),
            figure: { svg: figP5, alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối mũi tên, phía trên ô 1 là mảnh chai vỡ và trên ô 5 là chiếc cốc xanh.', 'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows, with broken shards above box 1 and a green cup above box 5.') },
            items: [
              { text: q('Phân loại mảnh chai theo màu và rửa sạch bụi bẩn', 'Sort broken bottles by colour and wash off dirt') },
              { text: q('Nấu mảnh chai sạch trong nồi đất sét cho chảy mềm', 'Melt clean shards in a clay crucible until soft') },
              { text: q('Lấy một khối thuỷ tinh bằng ống rồi thổi trong khuôn', 'Gather soft glass on a blowpipe and blow in a mould') },
              { text: q('Cắt bỏ phần cổ thừa và hơ tròn nhẵn miệng cốc', 'Trim the extra neck and fire-smooth the cup rim') },
              { text: q('Vùi chiếc cốc còn nóng vào tro rơm cho nguội từ từ', 'Bury the hot cup in straw ash to cool slowly') }
            ],
            wrongFeedback: q('Con kiểm từng cặp việc: việc đứng trước đã tạo ra điều kiện mà việc ngay sau cần chưa?', 'Check each pair of steps: does the earlier step create what the next step needs?'),
            hint: q('Chưa nấu mảnh chai chảy mềm thì có thổi vào khuôn được không, và chưa cắt hơ miệng cốc đã vùi tro nguội chưa?', 'Can you blow glass in a mould before melting it soft, or bury a cup in ash before trimming and smoothing its rim?'),
            explain: q('Phải phân màu và rửa sạch mảnh chai trước khi nấu chảy mềm. Khi khối thuỷ tinh đã dẻo mới lấy bằng ống thổi vào khuôn, cắt và hơ tròn miệng cốc, rồi vùi vào tro rơm cho nguội dần.',
              'First sort by colour and wash the shards before melting them soft. Once workable, gather glass on a blowpipe to blow in a mould, trim and fire-smooth the rim, and bury the hot cup in straw ash to cool slowly.')
          },
          mc('c8gl-p6', 'real-world',
            q('Bảng ghi bốn công thức giả sử theo nhiệt độ nấu (°C) và khối lượng mất khi ngâm nước nóng (mg). Lò chỉ đạt 1 500 °C, cốc mất tối đa 5 mg. Chọn công thức nào?',
              'The table lists four made-up glass recipes by melting temperature (°C) and mass lost in hot water (mg). The furnace reaches only 1,500 °C, and cups may lose at most 5 mg. Which recipe fits?'),
            [
              [q('Công thức A vì không bị mất chút khối lượng nào cả', 'Recipe A because it loses zero mass in hot water'),
                q('Công thức A bền nước nhất, nhưng cần 1 700 °C thì lò 1 500 °C có nấu chảy nổi không?', 'Recipe A resists water best, yet can a 1,500 °C furnace melt a 1,700 °C mix?')],
              [q('Công thức B vì cần nhiệt độ nấu thấp nhất, đỡ tốn nhiên liệu', 'Recipe B because it needs the lowest melting heat'),
                q('Công thức B đỡ tốn nhiệt thật, nhưng con nhìn cột mất khối lượng xem: 60 mg có vượt giới hạn 5 mg không?', 'Recipe B saves fuel, yet check mass lost: does 60 mg exceed the 5 mg limit?')],
              [q('Công thức C vì chảy dưới mức lò và đạt độ bền với nước', 'Recipe C because its melting heat and loss both fit'),
                q('Công thức C cần 1 480 °C (≤ 1 500 °C) và chỉ mất 2 mg (≤ 5 mg), đạt cả hai yêu cầu.', 'Recipe C needs 1,480 °C (≤ 1,500 °C) and loses 2 mg (≤ 5 mg), meeting both limits.'), true],
              [q('Công thức D vì mất rất ít và nhiệt độ gần đạt mức của lò', 'Recipe D because it loses little and is close to limits'),
                q('Công thức D chỉ mất 1 mg, nhưng cần 1 560 °C vẫn cao hơn mức tối đa 1 500 °C của lò.', 'Recipe D loses only 1 mg, yet 1,560 °C is still above the furnace’s 1,500 °C limit.')]
            ],
            q('Công thức A (1 700 °C) và D (1 560 °C) đều vượt mức 1 500 °C của lò; công thức B mất tới 60 mg, vượt giới hạn 5 mg. Chỉ công thức C (1 480 °C và 2 mg) đạt đồng thời cả hai yêu cầu.',
              'Recipes A (1,700 °C) and D (1,560 °C) exceed the furnace’s 1,500 °C limit; recipe B loses 60 mg, far over 5 mg. Only recipe C (1,480 °C and 2 mg) meets both requirements.'),
            { svg: figP6, alt: q('Bảng bốn công thức: A 1 700 °C và 0 mg; B 1 250 °C và 60 mg; C 1 480 °C và 2 mg; D 1 560 °C và 1 mg.', 'Table of four recipes: A 1,700 °C and 0 mg; B 1,250 °C and 60 mg; C 1,480 °C and 2 mg; D 1,560 °C and 1 mg.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế quanh tái chế thuỷ tinh và xử lí mảnh vỡ an toàn. Các tình huống và tên người đều là giả sử.',
          'Three real-world situations around glass recycling and handling broken glass safely. All situations and names are made up.'),
        questions: [
          mc('c8gl-a1', 'explain',
            q('Giả sử một nhà máy thuỷ tinh tăng phần mảnh chai sạch trong mỗi mẻ nấu. Lượng khí CO₂ thoát ra từ ống khói giảm đi nhờ hai lí do nào?',
              'Suppose a glass factory raises the share of clean broken glass in each batch. Chimney CO₂ emissions drop for which two reasons?'),
            [
              [q('Bớt muối carbonate bị nung và đốt ít nhiên liệu hơn', 'Less carbonate heated and less furnace fuel burned'),
                q('Mảnh chai không nhả CO₂ từ đá vôi, soda nữa và cần ít nhiệt hơn nên nhà máy đốt ít nhiên liệu hơn.', 'Cullet releases no CO₂ from limestone or soda and needs less heat, so the plant burns less fuel.'), true],
              [q('Mảnh chai hút ngược khí CO₂ ngoài trời vào lại trong nồi nấu', 'Broken glass absorbs outdoor CO₂ back into the furnace'),
                q('Thuỷ tinh nóng chảy có hấp thụ khí CO₂ từ không khí như cây xanh quang hợp không?', 'Does molten glass absorb CO₂ from the air the way green plants do?')],
              [q('Lò ngừng đốt nhiên liệu và không còn cần nhiệt', 'The furnace stops burning fuel and gives off no heat'),
                q('Nấu chảy mảnh chai vẫn cần lò nóng và nhiên liệu, chỉ là tốn ít năng lượng hơn nấu cát mới.', 'Melting cullet still needs a hot furnace and fuel, just less energy than melting fresh sand.')],
              [q('Ống khói nhà máy lọc hết khí CO₂ thành hạt cát trắng rơi lại', 'The chimney turns CO₂ back into white sand grains'),
                q('Khí CO₂ không tự biến thành cát SiO₂ trong ống khói; lượng khí giảm từ chính mẻ nấu và nhiên liệu.', 'CO₂ cannot turn into SiO₂ sand in a chimney; emissions drop because of the batch and fuel saved.')]
            ],
            q('Mảnh chai đã là thuỷ tinh sẵn nên thay một phần nguyên liệu mới sẽ giảm lượng muối carbonate (đá vôi, soda) bị phân huỷ nhả CO₂, đồng thời cần ít nhiệt hơn nên đốt ít nhiên liệu hơn.',
              'Because cullet is already glass, using more of it cuts both the carbonate salts (limestone, soda ash) decomposing into CO₂ and the furnace fuel needed to melt the batch.'),
            { svg: figA1, alt: q('Ba khung trung tính: thêm mảnh chai xanh, ống khói nhà máy và khung dấu hỏi hỏi vì sao khí CO₂ giảm.', 'Three neutral frames: adding green cullet, a factory chimney, and a question mark box asking why chimney CO₂ drops.') }),
          mc('c8gl-a2', 'real-world',
            q('Giả sử một chiếc cốc thuỷ tinh vừa rơi vỡ tan trên sàn bếp và con muốn gom mảnh đem tái chế. Con nên xử lí thế nào cho an toàn?',
              'Suppose a glass cup just shattered on the kitchen floor and you want the shards collected for recycling. What is the safest way to handle it?'),
            [
              [q('Ngồi xuống nhặt bằng tay trần rồi bỏ vào túi rác mỏng', 'Pick shards up bare-handed and drop into a thin bag'),
                q('Mảnh thuỷ tinh rất sắc dễ cứa đứt tay, và cạnh nhọn sẽ rạch thủng túi rác mỏng làm hại người gom rác.', 'Sharp glass easily cuts bare hands and slices through thin bags, injuring waste collectors.')],
              [q('Gom mảnh cốc rồi trộn chung thêm mảnh bát sứ vỡ cho đủ nhiều', 'Mix the shards with broken ceramic bowl pieces too'),
                q('Bát sứ có chảy cùng nhiệt độ với thuỷ tinh trong nồi nấu không, hay sẽ thành tạp chất hỏng mẻ?', 'Does ceramic melt at the same heat as glass, or stay as an impurity that ruins the batch?')],
              [q('Chân trần chạy đi tìm khăn ướt lau hết các mảnh vỡ trên sàn', 'Walk barefoot to grab a wet cloth and wipe shards up'),
                q('Đi chân trần gần mảnh vỡ li ti dễ giẫm đứt chân, còn vắt khăn dính thuỷ tinh dễ rách tay.', 'Walking barefoot near tiny splinters risks foot cuts, and wringing a shard-filled cloth cuts hands.')],
              [q('Lùi ra, mang dép, gọi người lớn quét rồi gói kĩ, ghi nhãn', 'Step back, put on slippers, let adults sweep & pack'),
                q('Giữ chân an toàn, để người lớn dùng chổi, hót rác, gói giấy báo dày hay hộp cứng ghi “thuỷ tinh vỡ”.', 'Protecting your feet and letting an adult sweep and wrap shards in thick paper or a rigid labelled box keeps everyone safe.'), true]
            ],
            q('Khi có thuỷ tinh vỡ, con đứng yên hoặc lùi ra, mang dép và gọi người lớn. Người lớn dùng chổi, hót rác gom sạch (không trộn mảnh bát sứ), gói giấy báo dày hay bỏ hộp cứng và ghi rõ “thuỷ tinh vỡ”.',
              'When glass breaks, stay still or step back, put on slippers, and call an adult. Adults sweep with a broom and dustpan (keeping ceramic out), wrap shards in thick newspaper or a sturdy box, and label it “broken glass”.'),
            { svg: figA2, alt: q('Các mảnh cốc thuỷ tinh vỡ nằm trên sàn nhà chỉ mũi tên sang khung dấu hỏi.', 'Broken glass cup shards on the floor point to a question mark box.') }),
          {
            id: 'c8gl-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn An nói: “Chai thuỷ tinh nấu lại được mãi nên uống xong đập vỡ bỏ đi cũng chẳng sao.” Con trả lời An thế nào?',
              'An says: “Glass bottles can be remelted forever, so smashing them after one use is completely fine.” How do you reply to An?'),
            figure: { svg: figA3, alt: q('Ba khung trung tính: chiếc chai thuỷ tinh còn nguyên, lò nấu nóng và ô dấu hỏi hỏi trả lời An thế nào.', 'Three neutral frames: an intact glass bottle, a hot furnace, and a question mark box asking how to reply to An.') },
            points: [
              q('Nấu lại mảnh chai vẫn cần lò nóng khoảng 1 500 °C và tốn nhiên liệu, thải CO₂.', 'Remelting broken glass still needs a ~1,500 °C furnace, fuel, and CO₂.'),
              q('Rửa sạch rồi dùng lại chai còn nguyên tiết kiệm năng lượng hơn nhiều.', 'Washing and reusing intact bottles saves far more energy than remelting.'),
              q('Không đập vỡ chai vừa gây nguy hiểm vừa phí; chỉ đem nấu chai đã vỡ.', 'Smashing bottles is dangerous and wasteful; only broken ones should be remelted.')
            ],
            model: q('An ơi, nấu lại mảnh chai vẫn phải đốt lò nóng tới 1 400–1 500 °C, tốn nhiều nhiên liệu và vẫn thải CO₂ đấy. Rửa sạch rồi dùng lại chai còn nguyên tiết kiệm hơn nhiều. Hơn nữa đập vỡ chai rất dễ đứt tay; chỉ chai lỡ vỡ mới đem thu gom nấu lại thôi.',
              'An, remelting broken glass still needs a 1,400–1,500 °C furnace, burning lots of fuel and releasing CO₂. Washing and reusing intact bottles saves far more energy. Smashing bottles is also dangerous for hands—only already broken glass should be remelted.'),
            explain: q('Câu trả lời tốt nêu được nấu lại mảnh chai vẫn cần lò rất nóng và nhiên liệu, rửa dùng lại chai nguyên tiết kiệm và an toàn hơn, chỉ chai đã vỡ mới đem nấu lại.',
              'A strong reply notes that remelting still needs a ~1,500 °C furnace and fuel, washing and reusing intact bottles saves much more energy and stays safer, and only broken bottles should be remelted.')
          }
        ],
        mission: q('Ở nhà, con xin người lớn cho xem ba món thuỷ tinh còn nguyên (mép tấm kính bàn, lọ, cốc), đặt tờ giấy trắng phía sau, nhìn thẳng qua mặt rồi nhìn vào cạnh hay đáy dày. Ghi màu thấy được vào bảng ba dòng và viết một câu vì sao chỗ dày xanh hơn. Không nhấc tấm kính, không sờ mép sắc.',
          'At home, ask an adult to show three intact glass items (tabletop glass edge, jar, cup). Hold white paper behind each, look straight through the face, then at the thick edge or base. Record the colours in a three-row table and write one sentence why thick spots look greener. Never lift glass panes or touch sharp edges.')
      },
      review: {
        cards: [
          { id: 'c8gl-r1', front: q('Ba nguyên liệu chính nấu thuỷ tinh mới là gì, và mỗi thứ giữ vai trò nào?', 'What are the three main raw materials for new glass, and what does each do?'),
            back: q('Cát trắng (SiO₂) là nền chính nhưng chảy ở khoảng 1 700 °C; soda (Na₂CO₃) hạ nhiệt độ chảy xuống khoảng 1 500 °C; đá vôi (CaCO₃) giúp thuỷ tinh bền với nước.', 'White sand (SiO₂) is the base melting near 1,700 °C; soda ash (Na₂CO₃) lowers melting to around 1,500 °C; limestone (CaCO₃) makes glass resist water.') },
          { id: 'c8gl-r2', front: q('Nấu thuỷ tinh mới từ cát và nấu lại mảnh chai khác nhau thế nào về biến đổi chất và khí CO₂?', 'How do making new glass from sand and remelting cullet differ in change type and CO₂?'),
            back: q('Nấu từ cát, soda, đá vôi là biến đổi hoá học, muối carbonate phân huỷ nhả CO₂ (CaCO₃ → CaO + CO₂). Nấu lại mảnh chai chủ yếu là biến đổi vật lí, không thêm CO₂ từ nguyên liệu và tiết kiệm 25–30% năng lượng nấu.', 'Melting sand, soda, and limestone is a chemical change releasing CO₂ (CaCO₃ → CaO + CO₂). Remelting cullet is mainly physical, adds no raw-material CO₂, and saves 25–30% melting energy.') },
          { id: 'c8gl-r3', front: q('Vì sao thợ thổi phồng được khối thuỷ tinh nóng, và vì sao cốc xanh có ánh xanh lá nhạt?', 'Why can makers blow hot glass into cups, and why do green cups look pale green?'),
            back: q('Thuỷ tinh không có một điểm nóng chảy rõ như nước đá mà mềm dẻo dần như mật nên thổi được. Ánh xanh lá nhạt là do lẫn ít oxide sắt tự nhiên, không phải phẩm màu.', 'Glass has no sharp melting point like ice; it softens gradually like honey so it can be blown. The pale green tint comes from trace natural iron oxide, not dye.') },
          { id: 'c8gl-r4', front: q('Vì sao cốc vừa thổi xong phải vùi vào tro rơm 12–15 giờ chứ không nhúng nước cho mau cứng?', 'Why are freshly blown cups buried in straw ash for 12–15 hours instead of dipped in water?'),
            back: q('Nguội gấp làm lớp ngoài và chỗ mỏng co trước lớp trong, tạo lực căng gây nứt vỡ. Vùi tro rơm giữ nhiệt cho cốc nguội từ từ để mọi phần co đều.', 'Fast cooling shrinks the outside and thin spots before the inside, causing stress cracks. Warm straw ash insulates the cup so every part cools and shrinks evenly.') },
          { id: 'c8gl-r5', front: q('Cần nhớ nguyên tắc an toàn nào khi gặp thuỷ tinh vỡ hoặc các vật liệu làm thuỷ tinh?', 'What safety rules matter around broken glass and glassmaking materials?'),
            back: q('Không nhặt mảnh vỡ bằng tay trần, mang dép và gọi người lớn quét, gói dày ghi “thuỷ tinh vỡ”, không trộn bát sứ; không tự hơ nung thuỷ tinh ở nhà; không hít bụi cát mịn hay bụi soda.', 'Never pick up shards bare-handed—wear slippers, ask an adult to sweep and wrap them in thick paper or a labelled box without ceramic; never heat glass at home; never breathe fine sand or soda dust.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
