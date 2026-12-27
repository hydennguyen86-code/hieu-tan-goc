/* Lesson: p8-water-pestle — Không ai đạp, sao cối nước tự giã gạo suốt đêm? / Who works the water pestle all night?:
 * đòn gỗ gác trên trục với chày và máng hứng nước, chu kì tự giã, moment lực M = F · d với cánh tay đòn hai bên,
 * lưu lượng nước và hiện tượng chày treo lơ lửng khi nước quá mạnh, đọc bảng thử chỉnh cối, năng lượng từ dòng chảy
 * và an toàn quanh cối nước (bài mở rộng của phần Tác dụng làm quay của lực, Đòn bẩy và moment lực, KHTN 8).
 *
 * Nguồn tham khảo (ngày đọc 2026-12-27):
 * - Đề Olympic Vật lí quốc tế 2008 (Hà Nội), bài 1, http://hkpho.phys.ust.hk/international/IPhO/2008/Theory_1_Problem.pdf [trích]:
 *   mô tả cối, đòn, chày, máng; sáu giai đoạn của một chu kì; nếu lưu lượng nước vượt một mức thì đòn đứng yên ở tư thế nâng,
 *   cối không làm việc.
 * - Hồ sơ hiện vật Sơn La, cối của người La Ha, http://dsvh.sonla.gov.vn/index.php?act=view&id=1912&module=hoso_hv [trích]:
 *   đòn dài chừng 3,5 m, chân đỡ ở giữa; chày 50–80 cm; máng đầy nặng hơn đầu kia thì hạ xuống, nước chảy ra, chày bổ xuống cối;
 *   khoảng một đêm hoặc một ngày mới xong thóc.
 * - Báo Quân đội nhân dân 11/05/2015, https://www.qdnd.vn/van-hoa/doi-song/mot-net-van-hoa-vung-cao-dang-bi-mai-mot-254953 [trích]:
 *   mặt ngoài máng vát như đầu thuyền để đổ nước dễ; cối ở Mường Tè, Lai Châu.
 * - Báo Tuyên Quang 03/02/2024, https://baotuyenquang.com.vn/cuoi-tuan/con-nuoc-cua-nguoi-tay-1912.html [trích]:
 *   người Tày; nước đầy máng nặng hơn, đầu chày vút lên, đổ hết nước thì chày đâm xuống cối.
 * - Nature 1931, https://doi.org/10.1038/127974a0 [trích]:
 *   loại tương tự ở Triều Tiên, đòn khoảng 14 foot, đặt trên giá như bập bênh.
 * - Bảo tàng Văn hoá các dân tộc Việt Nam, http://mcve.org.vn/2017/03/11/khong-gian-van-hoa-vung-thung-lung/ [trích]:
 *   giã nhanh hay chậm tuỳ dòng chảy mạnh hay yếu; trung bình một ngày một cối.
 * - Viện Nara (Nhật), https://www.nabunken.go.jp/org/bunka/jgd/pages/DeerScarer.html [trích]:
 *   ống tre đuổi thú cùng nguyên lí.
 *
 * Quy ước tính toán: mọi trọng lượng, cánh tay đòn, lưu lượng nước, bảng thử và tình huống bài tập đều là giả sử
 * (ghi rõ trên màn hình); lấy 1 kg nước nặng 10 N, coi máng rỗng rất nhẹ và bỏ qua ma sát ở trục. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-water-pestle/lab'].model.draw;
  var path = D.path, rect = D.rect, poly = D.poly, dot = D.dot,
    chute = D.chute, pestle = D.pestle, checkMark = D.checkMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', WOOD = '#b45309', WOOD_LIGHT = '#fde68a', WOOD_DARK = '#78350f',
    ORANGE = '#ea580c', STONE = '#94a3b8';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (N·m|m³|m²|cm|m|kg\/s|kg|N|L|giây|nhịp|phút)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (N·m|m³|m²|cm|m|kg\/s|kg|N|L|s|beats|min)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 5); }

  /* ---------- hook figure: beam resting in mortar while stream trickles toward scoop + ? ---------- */
  var figHook = card(
    chute(338, 42, 294, 58, 2, 102) +
    pestle(182, 124, { deg: -12, leftLen: 96, rightLen: 102, groundY: 188, waterFill: 0.35 }) +
    same(354, 98, '?', RED, 38),
    220
  );

  /* ---------- learning part 1: beam on axle, empty scoop, M = F · d, lifting, dropping ---------- */
  var figBeam = card(
    chute(336, 46, 296, 62, 1, 102) +
    pestle(186, 124, { deg: -10, leftLen: 94, rightLen: 98, groundY: 186, waterFill: 0.25 }) +
    lab(200, 218, 'đòn gỗ gác trên trục', 'wooden beam on an axle', BLUE),
    252
  );

  var figEmpty = card(
    chute(336, 46, 296, 62, 1, 96) +
    pestle(186, 124, { deg: -14, leftLen: 94, rightLen: 98, groundY: 186, waterFill: 0 }) +
    go(62, 72, 62, 122, RED, 5) +
    lab(200, 218, 'máng rỗng: chày nằm cối', 'empty scoop: pestle down', RED),
    252
  );

  var figMoment = card(
    pestle(184, 122, { deg: 0, leftLen: 96, rightLen: 112, groundY: 184, waterFill: 0.7 }) +
    go(88, 60, 88, 106, RED, 5) +
    go(274, 60, 274, 106, BLUE, 5) +
    path('M92,78 V90 M92,84 H180 M180,78 V90', RED, 2.5) +
    path('M188,78 V90 M188,84 H270 M270,78 V90', BLUE, 2.5) +
    same(58, 90, 'F', RED, 24) +
    same(136, 64, 'd', RED, 24) +
    same(229, 64, 'd', BLUE, 24) +
    same(306, 90, 'F', BLUE, 24) +
    same(200, 224, 'M = F · d', INK, 24),
    252
  );

  var figLift = card(
    chute(336, 46, 296, 62, 2, 126) +
    pestle(186, 124, { deg: 12, leftLen: 94, rightLen: 98, groundY: 186, waterFill: 0.95 }) +
    go(64, 126, 64, 72, GREEN, 5) +
    go(326, 94, 326, 146, BLUE, 5) +
    lab(200, 218, 'máng nặng kéo chày lên', 'full scoop lifts pestle', GREEN),
    252
  );

  var figDrop = card(
    chute(336, 46, 296, 62, 1, 146) +
    pestle(186, 124, { deg: 18, leftLen: 94, rightLen: 98, groundY: 186, waterFill: 0.25, spilling: true }) +
    go(64, 68, 64, 124, RED, 5) +
    lab(200, 218, 'đổ nước, chày rơi xuống', 'water spills, pestle drops', RED),
    252
  );

  /* ---------- learning part 2: flow rate, emptying in time, bevelled lip ---------- */
  var figFlowRate = card(
    chute(182, 42, 152, 58, 1, 102) +
    pestle(98, 126, { deg: -10, leftLen: 54, rightLen: 58, groundY: 184, waterFill: 0.4, baseX: 12, baseW: 180, splitX: 126, mortarW: 34, mortarH: 26, pestleW: 10, pestleH: 26 }) +
    chute(378, 42, 348, 58, 2, 102) +
    pestle(294, 126, { deg: -10, leftLen: 54, rightLen: 58, groundY: 184, waterFill: 0.85, baseX: 208, baseW: 180, splitX: 322, mortarW: 34, mortarH: 26, pestleW: 10, pestleH: 26 }) +
    path('M200,14 V190', '#cbd5e1', 2) +
    lab(100, 218, 'nước nhỏ', 'weak flow', BLUE) +
    lab(300, 218, 'nước mạnh', 'stronger', GREEN),
    252
  );

  var figEmptyTime = card(
    pestle(184, 124, { deg: 18, leftLen: 92, rightLen: 98, groundY: 186, waterFill: 0.2, spilling: true }) +
    go(322, 134, 344, 166, SURF, 5) +
    lab(200, 218, 'máng kịp vơi thì chày rơi', 'scoop empties, pestle drops', BLUE),
    252
  );

  var figBevel = card(
    rect(72, 92, 100, 28, WOOD, INK, 2, 4) +
    poly('164,86 298,86 262,134 164,134', WOOD, INK, 2) +
    poly('174,90 282,90 254,122 174,122', WOOD_LIGHT, null, 0) +
    poly('176,104 270,104 254,122 176,122', SURF, null, 0) +
    path('M300,86 L264,134', ORANGE, 5, ' stroke-linecap="round"') +
    go(324, 128, 290, 110, ORANGE, 4) +
    lab(200, 218, 'máng vát như mũi thuyền', 'bevelled like a boat bow', ORANGE),
    252
  );

  /* ---------- learning part 3: energy from downhill water, bamboo clacker, safety ---------- */
  var figEnergy = card(
    poly('250,70 388,70 388,190 226,190', '#d6d3d1', LINE, 2) +
    chute(366, 40, 286, 66, 2, 110) +
    pestle(164, 126, { deg: -8, leftLen: 86, rightLen: 94, groundY: 184, waterFill: 0.65, baseX: 12, baseW: 224, splitX: 204 }) +
    go(340, 28, 292, 46, BLUE, 5) +
    lab(200, 218, 'nước chảy cấp năng lượng', 'flowing water gives energy', BLUE),
    252
  );

  var figCulture = card(
    rect(12, 164, 376, 26, '#e2e8f0', LINE, 2, 6) +
    poly('72,164 114,164 106,144 80,144', STONE, INK, 2) +
    path('M186,164 L198,116 L210,164', WOOD_DARK, 5, ' stroke-linecap="round" stroke-linejoin="round"') +
    '<g transform="rotate(-14 198 116)">' +
    rect(88, 106, 200, 20, GREEN, INK, 2, 8) +
    poly('258,108 288,108 278,124 258,124', '#86efac', null, 0) +
    '</g>' +
    dot(198, 116, 5, '#e2e8f0', INK) +
    chute(344, 42, 294, 58, 1, 96) +
    lab(200, 218, 'ống tre gõ nhịp cùng kiểu', 'bamboo clacker works alike', GREEN),
    252
  );

  var figSafe = card(
    pestle(114, 126, { deg: 14, leftLen: 56, rightLen: 60, groundY: 184, waterFill: 0.4, baseX: 12, baseW: 196, splitX: 146, mortarW: 34, mortarH: 26, pestleW: 11, pestleH: 26 }) +
    poly('234,34 206,88 262,88', '#fef08a', RED, 3.5) +
    path('M234,52 V70', RED, 4.5, ' stroke-linecap="round"') + dot(234, 79, 3, RED) +
    go(268, 124, 336, 124, GREEN, 6) +
    checkMark(362, 124) +
    lab(200, 218, 'đứng xa, không thò tay', 'stand back, hands out', GREEN),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    pestle(100, 96, { deg: -8, leftLen: 52, rightLen: 58, groundY: 144, waterFill: 0.5, baseX: 14, baseW: 174, splitX: 126, mortarW: 30, mortarH: 24, pestleW: 10, pestleH: 22 }) +
    checkMark(168, 34) +
    poly('274,42 246,96 302,96', '#fef08a', RED, 3.5) +
    path('M274,60 V78', RED, 4.5, ' stroke-linecap="round"') + dot(274, 87, 3, RED) +
    checkMark(358, 68) +
    path('M200,14 V266', '#cbd5e1', 2) +
    lab(100, 176, 'máng xa trục', 'far scoop', BLUE) +
    lab(300, 176, 'từ nước chảy', 'water energy', GREEN) +
    lab(100, 228, 'máng kịp vơi', 'must empty', BLUE) +
    lab(300, 228, 'đứng xa xem', 'watch afar', GREEN),
    274
  );

  /* ---------- question figures (NO answers shown!) ---------- */
  var figC1 = card(
    lab(94, 26, 'chày 12 kg', 'pestle 12 kg', RED) +
    lab(294, 26, 'máng 8 kg', 'scoop 8 kg', BLUE) +
    chute(338, 68, 298, 84, 2, 126) +
    pestle(156, 128, { deg: 6, leftLen: 72, rightLen: 126, groundY: 186, waterFill: 0.9, splitX: 204 }) +
    same(360, 134, '?', RED, 36) +
    lab(200, 222, 'nhẹ hơn mà nhấc được?', 'lighter yet lifts it?', RED),
    256
  );

  var figC2 = card(
    chute(338, 36, 294, 56, 3, 152) +
    pestle(178, 126, { deg: 18, leftLen: 92, rightLen: 98, groundY: 186, waterFill: 0.95, spilling: true }) +
    same(66, 62, '?', RED, 36) +
    lab(200, 218, 'chày treo lơ lửng mãi', 'pestle stuck in mid-air', RED),
    252
  );

  var figP1 = card(
    lab(84, 26, 'chày', 'pestle', RED) +
    same(196, 36, 'O', INK, 26) +
    lab(306, 26, 'nước', 'water', BLUE) +
    pestle(196, 126, { deg: 0, leftLen: 106, rightLen: 108, groundY: 186, waterFill: 0.75 }) +
    go(88, 68, 88, 108, RED, 5) +
    go(286, 68, 286, 108, BLUE, 5) +
    lab(200, 222, 'giống đòn bẩy nào?', 'which lever matches?', INK),
    256
  );

  var figP2 = card(
    chute(338, 42, 296, 58, 2, 102) +
    pestle(182, 124, { deg: -12, leftLen: 94, rightLen: 98, groundY: 186, waterFill: 0.5 }) +
    go(88, 56, 88, 108, RED, 5) +
    same(54, 88, '?', RED, 34) +
    lab(200, 218, 'nước đè chày xuống?', 'water pushes it down?', RED),
    252
  );

  var figP3 = card(
    /* Top: original axle at x = 190 */
    path('M176,88 L190,62 L204,88', WOOD_DARK, 4, ' stroke-linecap="round" stroke-linejoin="round"') +
    rect(70, 54, 196, 10, WOOD, INK, 2, 3) +
    rect(72, 62, 14, 22, WOOD_DARK, INK, 2, 4) +
    poly('262,52 312,52 302,68 262,68', WOOD, INK, 2) +
    dot(190, 59, 5, '#e2e8f0', INK, ' class="axle-old"') +
    path('M24,104 H376', '#cbd5e1', 2, ' stroke-dasharray="6 4"') +
    /* Bottom: axle shifted right closer to scoop at x = 236 */
    path('M222,182 L236,156 L250,182', WOOD_DARK, 4, ' stroke-linecap="round" stroke-linejoin="round"') +
    rect(70, 148, 196, 10, WOOD, INK, 2, 3) +
    rect(72, 156, 14, 22, WOOD_DARK, INK, 2, 4) +
    poly('262,146 312,146 302,162 262,162', WOOD, INK, 2) +
    dot(236, 153, 5, '#e2e8f0', INK, ' class="axle-new"') +
    go(176, 174, 214, 174, RED, 4) +
    same(354, 146, '?', RED, 36) +
    lab(200, 222, 'dời trục gần máng hơn', 'axle moved near scoop', RED),
    256
  );

  /* figP4: lever arms drawn to scale (100 px per m: 120 px for 1.2 m, 90 px for 0.9 m) */
  var figP4 = card(
    same(52, 38, '60 N', RED, 22) +
    lab(330, 24, '0,5 kg/s', '0.5 kg/s', SURF) +
    lab(146, 72, '1,2 m', '1.2 m', RED) +
    lab(252, 72, '0,9 m', '0.9 m', BLUE) +
    chute(366, 62, 312, 84, 2, 124) +
    path('M88,104 V114 M88,109 H204 M204,104 V114', RED, 2.5, ' class="arm-left" data-m="1.2"') +
    path('M212,104 V114 M212,109 H294 M294,104 V114', BLUE, 2.5, ' class="arm-right" data-m="0.9"') +
    pestle(208, 134, { deg: 0, leftLen: 120, rightLen: 90, groundY: 188, waterFill: 0.4, splitX: 244 }) +
    lab(200, 222, 'ít nhất mấy giây?', 'at least how many s?', RED),
    256
  );

  var figP5 = card(
    rect(14, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(41, 102, '1', BLUE, 26) +
    go(72, 93, 88, 93, LINE, 4) +
    rect(92, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(119, 102, '2', BLUE, 26) +
    go(150, 93, 166, 93, LINE, 4) +
    rect(170, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(197, 102, '3', BLUE, 26) +
    go(228, 93, 244, 93, LINE, 4) +
    rect(248, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(275, 102, '4', BLUE, 26) +
    go(306, 93, 322, 93, LINE, 4) +
    rect(326, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(353, 102, '5', BLUE, 26),
    190
  );

  /* figP6: table of four made-up flow settings; all rows share the same neutral styling */
  var P6_ROWS = [
    ['A', '0,3 kg/s', '0.3 kg/s', '3 nhịp', '3/min', 'rơi', 'drops', 0.3, 3],
    ['B', '0,6 kg/s', '0.6 kg/s', '6 nhịp', '6/min', 'rơi', 'drops', 0.6, 6],
    ['C', '0,9 kg/s', '0.9 kg/s', '8 nhịp', '8/min', 'rơi', 'drops', 0.9, 8],
    ['D', '1,4 kg/s', '1.4 kg/s', '0 nhịp', '0/min', 'treo', 'hangs', 1.4, 0]
  ];
  var figP6 = card(
    lab(200, 26, 'bốn mức nước thử (giả sử)', 'four flow settings (assumed)', BLUE) +
    P6_ROWS.map(function (r, i) {
      var y0 = 60 + i * 58;
      return rect(10, y0, 380, 52, '#ffffff', '#94a3b8', 2, 8,
        ' class="trow" data-rate="' + r[7] + '" data-beats="' + r[8] + '"') +
        same(32, y0 + 34, r[0], INK, 22) +
        lab(114, y0 + 21, r[1], r[2], BLUE) +
        lab(236, y0 + 21, r[3], r[4], INK) +
        lab(340, y0 + 21, r[5], r[6], INK);
    }).join(''),
    298
  );

  var figA1 = card(
    chute(182, 42, 152, 58, 2, 106) +
    pestle(98, 126, { deg: 12, leftLen: 54, rightLen: 58, groundY: 184, waterFill: 0.8, baseX: 12, baseW: 180, splitX: 126, mortarW: 34, mortarH: 26, pestleW: 10, pestleH: 26 }) +
    chute(378, 42, 348, 58, 1, 106) +
    pestle(294, 126, { deg: 12, leftLen: 54, rightLen: 58, groundY: 184, waterFill: 0.8, baseX: 208, baseW: 180, splitX: 322, mortarW: 34, mortarH: 26, pestleW: 10, pestleH: 26 }) +
    same(234, 52, '?', RED, 32) +
    path('M200,14 V190', '#cbd5e1', 2) +
    lab(100, 218, 'nhiều nhịp', 'more beats', BLUE) +
    lab(300, 218, 'thưa nhịp', 'fewer beats', RED),
    252
  );

  var figA2 = card(
    pestle(186, 124, { deg: 20, leftLen: 96, rightLen: 98, groundY: 186, waterFill: 0.15, spilling: true }) +
    go(88, 96, 88, 146, RED, 6) +
    same(342, 86, '?', RED, 36) +
    lab(200, 218, 'chày rơi quá mạnh', 'pestle hits too hard', RED),
    252
  );

  var figA3 = card(
    poly('254,68 388,68 388,192 230,192', '#d6d3d1', LINE, 2) +
    chute(366, 36, 286, 62, 2, 114) +
    pestle(164, 128, { deg: 10, leftLen: 86, rightLen: 94, groundY: 188, waterFill: 0.85, baseX: 12, baseW: 224, splitX: 204 }) +
    go(340, 26, 294, 42, BLUE, 5) +
    same(52, 68, '?', RED, 36),
    220
  );

  var altMoment = q('Đòn cối gỗ nằm ngang trên trục. Hai bên có mũi tên lực F hướng xuống, đoạn đo cánh tay đòn d tới trục, bên dưới ghi M = F · d.',
    'A horizontal pestle beam on its axle. Downward force arrows F sit on both sides with lever-arm brackets d to the axle, and M = F · d below.');
  var altEmptyTime = q('Đầu máng cối chúc xuống cho nước chảy vơi ra ngoài, mũi tên xanh chỉ nước thoát khỏi máng.',
    'The water scoop tips downward so water pours out, with a blue arrow showing water leaving the scoop.');
  var altEnergy = q('Dòng nước chảy từ máng trên bờ cao xuống máng cối ở thấp hơn, mũi tên xanh chỉ chiều chảy từ cao xuống.',
    'Water flows from a chute on high ground down into the lower scoop, with a blue arrow showing downhill flow.');
  var altSafe = q('Cối nước bên trái có đầu chày đang nâng cao, bên phải có biển cảnh báo tam giác vàng và mũi tên xanh đứng lùi ra xa.',
    'A water pestle on the left with its head raised, a yellow warning sign on the right and a green arrow stepping back.');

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
    id: 'p8-water-pestle',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng về đòn bẩy và moment lực. Không ai đạp, sao cối gỗ bên suối tự giã gạo suốt đêm?',
      'An extension of levers and moments. With nobody pedalling, how does a streamside wooden pestle pound rice all night?'),
    terms: [
      q('cối giã gạo nước', 'water-powered rice pestle'),
      q('đòn cối', 'pestle beam'),
      q('máng hứng nước', 'water scoop (trough)'),
      q('cánh tay đòn', 'lever arm'),
      q('moment lực', 'moment of a force')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bản Đồ Lâm Nghiệp', verified: '2026-12-27', title: q('Cối giã gạo bằng sức nước ở Tây Bắc', 'Water-powered rice pestle in the north-west (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Wub9DFt2n68' },
      { kind: 'video', lang: 'en', source: 'Primitive Technology', verified: '2026-12-27', title: q('Tự làm búa chạy bằng nước (tiếng Anh)', 'Primitive Technology: Water powered hammer (Monjolo)'), url: 'https://www.youtube.com/watch?v=i9TdoO2OVaA' }
    ],
    steps: {
      hook: {
        scenario: q('Bên suối ở vùng cao Tây Bắc, bà con người Tày, Thái, La Ha, Mông xưa dựng những chiếc cối gỗ dài chừng 3,5 m gác trên trục để giã gạo. Cối tự giã từng nhịp suốt đêm mà không cần ai đạp hay đứng canh.',
          'By north-west highland streams, Tay, Thai, La Ha and Mong families built wooden pestles about 3.5 m long resting on an axle to pound rice. Each pestle pounds beat after beat all night with nobody pedalling or tending it.'),
        prompt: q('Không có ai mở van hay múc nước đi, đầu máng ở phía đón nước phải làm gì để cối tự giã hết nhịp này tới nhịp khác?',
          'With nobody opening a valve or bailing water out, what must the water-catching end do so the pestle pounds beat after beat?'),
        figure: {
          svg: figHook,
          alt: q('Chiếc cối giã gạo nước đặt trên trục gỗ, đầu chày nằm trong cối bên trái, máng hứng nước bên phải dưới dòng suối và có dấu hỏi.',
            'A water-powered rice pestle on a wooden axle, pestle resting in the mortar on the left, scoop under stream water on the right with a question mark.')
        },
        options: [
          { text: q('Giữ đầy nước trong máng suốt cả đêm không để chảy ra', 'Keep the scoop full of water all night without spilling') },
          { text: q('Nghiêng đổ bớt nước ra ngoài rồi trở lại hứng lượt mới', 'Tip to pour water out, then swing back to catch more') },
          { text: q('Quay tròn hẳn một vòng quanh trục như chiếc bánh xe nước', 'Spin a full circle around the axle like a water wheel') }
        ],
        answer: 1,
        reveal: q('Mỗi lần máng hạ xuống, nước tự đổ ra làm máng nhẹ đi và quay về hứng lượt mới. Nhờ thế cối tự giã xong cối thóc sau khoảng một đêm hoặc một ngày. Cần bao nhiêu nước mới nhấc được chày, và liệu nước càng mạnh cối giã càng nhanh?',
          'Each time the scoop dips down, water pours out so the scoop gets lighter and swings back for a fresh fill. Repeating this pounds a mortar of paddy in about a night or a day. How much water lifts the pestle, and does stronger flow always pound faster?')
      },
      explore: {
        intro: q('Hai trò dưới đây giúp con đoán cách cối nước chạy. Các tình huống đổi từng bộ phận đều là giả sử. Con đoán trước rồi hình mới đổi. Mỗi câu chỉ tính lần đoán đầu.',
          'Both games below let you predict how a water pestle works. The cases that change one part are made up. Guess first before the picture updates. Only your first guess of each case counts.'),
        widget: 'p8-water-pestle/lab',
        tasks: [
          { id: 'p8wp-t1', auto: true, text: q('Mở Cối giã nhanh hay chậm? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Faster or slower pounding? Get 4 cases right on the first guess.') },
          { id: 'p8wp-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell? Get 4 cases right on the first guess.') },
          { id: 'p8wp-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao một chiếc cối gỗ nặng không cần người đạp mà vẫn nhấc lên hạ xuống đều đặn?', 'Answer for yourself, then tick: why can a heavy wooden pestle rise and fall steadily without anyone pedalling it?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Một nhịp giã của cối nước diễn ra thế nào?', 'How does one beat of a water pestle work?'),
            items: [
              {
                svg: figBeam,
                alt: q('Thân gỗ dài gác trên trục ở giữa, đầu trái gắn chày trên cối gạo, đầu phải khoét thành máng đón dòng nước suối.',
                  'A long wooden beam rests on a central axle, with a pestle over a mortar on the left and a water scoop on the right.'),
                text: q('Thân gỗ dài gác trên trục là đòn bẩy: một đầu gắn chày, đầu kia khoét máng đón nước.',
                  'A long wooden beam on an axle works as a lever, with a pestle at one end and a scoop at the other.')
              },
              {
                svg: figEmpty,
                alt: q('Lúc máng bên phải còn rỗng, đầu chày bên trái nằm trong cối gạo với mũi tên đỏ chỉ xuống.',
                  'While the right scoop is empty, the pestle on the left rests inside the mortar with a red downward arrow.'),
                text: q('Khi máng rỗng, phía chày có moment lớn hơn nên chày nằm trong cối, đầu máng chổng lên đón nước.',
                  'When the scoop is empty, the pestle side has the larger moment, so the pestle rests in the mortar.')
              },
              {
                svg: figMoment,
                alt: altMoment,
                text: q('Moment mỗi bên bằng lực nhân cánh tay đòn, tức khoảng cách từ trục tới giá của lực.',
                  'Each side’s moment equals force times lever arm, the distance from the axle to the force’s line of action.')
              },
              {
                svg: figLift,
                alt: q('Máng bên phải đầy nước hạ xuống theo mũi tên xanh dương, làm đầu chày bên trái nhấc cao theo mũi tên xanh lá.',
                  'The full scoop on the right dips down along a blue arrow, lifting the pestle on the left along a green arrow.'),
                text: q('Nước vào máng làm moment phía máng tăng dần. Vượt moment phía chày thì đòn nghiêng, chày nhấc lên.',
                  'Water entering raises the scoop’s moment. Once it beats the pestle’s moment, the beam tips and lifts the pestle.')
              },
              {
                svg: figDrop,
                alt: q('Máng chúc xuống đổ nước ra ngoài, mũi tên đỏ chỉ đầu chày bên trái chuẩn bị giáng xuống lòng cối.',
                  'The tipped scoop pours water out while a red arrow shows the pestle on the left about to drop into the mortar.'),
                text: q('Máng nghiêng làm nước đổ ra ngoài. Máng nhẹ lại, trọng lượng chày kéo chày giáng xuống cối, máng bật về.',
                  'Tipping spills the water out. The scoop lightens, weight pulls the pestle into the mortar, and the scoop returns.')
              }
            ]
          },
          {
            type: 'callout', kind: 'real',
            text: q('Cối nước người La Ha ở Sơn La có đòn dài chừng 3,5 m, chày 50–80 cm; giã một cối thóc mất khoảng một đêm hoặc một ngày.',
              'La Ha water pestles in Son La have a beam about 3.5 m long and a 50–80 cm pestle, taking about a night or a day per mortar of paddy.')
          },
          {
            type: 'callout', kind: 'model',
            text: q('Các bài tính trong bài coi máng rỗng rất nhẹ, bỏ qua ma sát ở trục và lấy 1 kg nặng 10 N. Mọi số liệu bài tập đều là giả sử.',
              'Calculations here treat the empty scoop as very light, ignore axle friction and take 1 kg to weigh 10 N. All problem numbers are made up.')
          },
          {
            type: 'check',
            question: mc('p8wp-c1', 'explain',
              q('Giả sử máng đầy chỉ chứa được 8 kg nước mà phía chày nặng tới 12 kg, vậy mà chày vẫn được nhấc lên. Vì sao?',
                'Suppose a full scoop holds only 8 kg of water while the pestle side weighs 12 kg, yet the pestle still rises. Why?'),
              [
                [q('Nước đang chảy từ trên cao xuống làm 8 kg nước nặng vượt 12 kg gỗ', 'Water pouring from above makes 8 kg of water weigh more than 12 kg of wood'),
                  q('Nếu đặt 8 kg nước lên cân, nó có nặng hơn 12 kg gỗ không?', 'On a scale, can 8 kg of water weigh more than 12 kg of wood?')],
                [q('Nước trong máng cách trục quay xa hơn nên tạo moment lớn hơn', 'Water in the scoop sits farther from the axle, giving a larger moment'),
                  q('Cánh tay đòn phía máng dài hơn bù lại cho lực nhỏ hơn.', 'A longer lever arm on the scoop side makes up for the smaller weight.'), true],
                [q('Máng chứa nước trơn hơn nên trục quay tự đẩy đầu chày lên', 'A wet scoop is smoother so the axle itself pushes the pestle upward'),
                  q('Trục quay chỉ đỡ đòn chứ không tự sinh lực. Điều gì quyết định bên nào hạ xuống?', 'The axle only supports the beam; it adds no push. What decides which side dips?')]
              ],
              q('Nước không cần nặng bằng chày. Khi máng đặt xa trục hơn chày, cánh tay đòn lớn hơn giúp 8 kg nước vẫn tạo moment vượt 12 kg của phía chày.',
                'The water need not weigh as much as the pestle. Placing the scoop farther from the axle gives a longer lever arm so 8 kg of water beats 12 kg on the pestle side.'),
              {
                svg: figC1,
                alt: q('Cối nước với phía chày ghi 12 kg bên trái và máng đầy nước ghi 8 kg bên phải đang hơi nâng đầu chày lên, kèm dấu hỏi.',
                  'A water pestle with 12 kg on the left pestle side and 8 kg on the right scoop side beginning to lift the pestle, plus a question mark.')
              })
          },
          {
            type: 'chain',
            title: q('Dòng nước mạnh hay yếu đổi nhịp giã ra sao?', 'How does stream flow change the pounding beat?'),
            items: [
              {
                svg: figFlowRate,
                alt: q('Bên trái nước chảy vào máng nhỏ, ghi nước nhỏ. Bên phải dòng nước vào dày hơn, ghi nước mạnh.',
                  'On the left, a thin stream enters the scoop, labelled weak flow. On the right, a thicker stream enters, labelled stronger.'),
                text: q('Nước chảy vào máng nhanh hơn thì máng mau đầy, nên cối giã được nhiều nhịp hơn trong một phút.',
                  'Faster water fills the scoop sooner, so the pestle strikes more beats in one minute.')
              },
              {
                svg: figEmptyTime,
                alt: altEmptyTime,
                text: q('Khi máng nghiêng, nước phải kịp chảy vơi bớt thì moment phía máng mới giảm để chày giáng xuống.',
                  'When the scoop tips, enough water must pour out in time for its moment to drop so the pestle falls.')
              },
              {
                svg: figBevel,
                alt: q('Hình phóng to đầu máng khoét có mặt ngoài vát chéo như mũi thuyền, mũi tên cam chỉ vào mép vát.',
                  'Close-up of a carved wooden scoop with its outer face bevelled like a boat bow, highlighted by an orange arrow.'),
                text: q('Người thợ khoét mặt ngoài máng vát như mũi thuyền để mỗi lần nghiêng, nước thoát ra nhanh và gọn.',
                  'Builders bevel the scoop’s outer face like a boat bow so water pours out quickly and cleanly each time.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Máng nước phải nặng hơn chày mới nhấc được chày? Sai. Đặt máng xa trục hơn thì ít nước hơn vẫn tạo đủ moment.',
              'Must the water weigh more than the pestle to lift it? No. Farther from the axle, less water still makes enough moment.')
          },
          {
            type: 'check',
            question: mc('p8wp-c2', 'real-world',
              q('Sau mưa lớn, nước suối chảy ào ào vào máng làm đầu chày cứ treo lơ lửng mãi không giã. Người nhà nên làm gì?',
                'After heavy rain, stream water rushes into the scoop and the pestle stays hanging in mid-air without pounding. What should the family do?'),
              [
                [q('Gạt bớt dòng nước để nước chảy vào máng chậm lại', 'Divert part of the stream so water enters more slowly'),
                  q('Nước vào chậm lại thì máng kịp đổ vơi, đòn mới bật về để chày giáng xuống.', 'With slower inflow, the scoop empties enough to swing back and drop the pestle.'), true],
                [q('Dẫn thêm một máng nước nữa đổ vào cho thật mạnh', 'Channel a second water stream in for stronger flow'),
                  q('Nước vào đang quá nhiều khiến máng không kịp nhẹ đi. Dẫn thêm nước sẽ làm máng nhẹ hay nặng hơn?', 'Too much water is already keeping the scoop heavy. Would adding more water make it lighter or heavier?')],
                [q('Buộc thêm hòn đá nặng vào phía đầu máng hứng nước', 'Tie a heavy stone onto the water-scoop end of the beam'),
                  q('Buộc thêm đá vào phía máng làm moment phía máng tăng hay giảm?', 'Does tying a stone to the scoop end increase or decrease the scoop’s moment?')],
                [q('Đổ thêm thật nhiều thóc vào lòng cối ở dưới chày', 'Pour much more paddy into the mortar below the pestle'),
                  q('Chày đang treo trên cao không chạm tới thóc. Thêm thóc vào cối có kéo được chày xuống không?', 'The hanging pestle does not touch the grain. Can extra paddy in the mortar pull it down?')]
              ],
              q('Nước vào quá mạnh, đổ vào kịp bù phần tràn ra nên máng luôn đủ nặng để giữ chày treo trên cao. Gạt bớt dòng nước giúp máng kịp vơi và cối giã lại bình thường.',
                'When flow is too strong, incoming water replaces what spills out, keeping the scoop heavy and the pestle hanging. Diverting some flow lets the scoop empty so pounding resumes.'),
              {
                svg: figC2,
                alt: q('Cối nước dưới dòng nước chảy rất mạnh đổ ào ào vào máng đang nghiêng, đầu chày bên trái bị treo lơ lửng trên cao kèm dấu hỏi.',
                  'A water pestle under a heavy stream pouring into the tipped scoop while the pestle hangs high in mid-air on the left with a question mark.')
              })
          },
          {
            type: 'chain',
            title: q('Năng lượng từ đâu và giữ an toàn quanh cối', 'Where does the energy come from and staying safe'),
            items: [
              {
                svg: figEnergy,
                alt: altEnergy,
                text: q('Nước chảy từ trên cao xuống cấp năng lượng nhấc chày lên. Máy không tự sinh ra năng lượng.',
                  'Water falling from a higher level supplies energy to lift the pestle. The machine makes no energy itself.')
              },
              {
                svg: figCulture,
                alt: q('Ống tre gõ nhịp đặt trên trục gỗ cạnh viên đá dưới vòi nước nhỏ chảy từ bên phải.',
                  'A bamboo garden clacker balanced on a wooden pivot beside a stone beneath a gentle water spout on the right.'),
                text: q('Nay nhiều nơi đã có máy xát nên ít còn cối nước. Ống tre gõ nhịp ở Nhật cũng cùng nguyên lí.',
                  'Electric mills have replaced most water pestles today. Bamboo deer-scarers in Japanese gardens use the same principle.')
              },
              {
                svg: figSafe,
                alt: altSafe,
                text: q('Đòn gỗ rất nặng, tự rơi bất ngờ. Con luôn đứng xem từ xa, không ra suối một mình.',
                  'The heavy wooden beam drops without warning. Always watch from a safe distance and never go to a stream alone.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Nước chảy càng mạnh thì cối giã càng nhanh mãi? Sai. Quá mức thì nước vào bù kịp phần đổ ra, chày treo lơ lửng không giã nữa.',
              'Does stronger flow always pound faster? No. Above a limit, inflow replaces spilled water, leaving the pestle hanging still.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Cần cối nặng, tự rơi xuống bất cứ lúc nào: không thò tay vào cối, không đứng dưới đòn, không ra suối một mình.',
              'The heavy pestle can drop at any moment: never put hands in the mortar, never stand under the beam, never visit streams alone.')
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Bên trái là cối nước nhấn mạnh máng xa trục và máng kịp vơi. Bên phải là nhắc năng lượng từ nước chảy và đứng xa xem.',
            'On the left, a water pestle highlighting a far scoop and emptying in time. On the right, water energy and watching from afar.')
        },
        keyPoints: [
          { svg: figMoment, alt: altMoment, text: q('Máng xa trục giúp ít nước vẫn tạo đủ moment để nhấc chày nặng.', 'A far scoop lets less water make enough moment to lift.') },
          { svg: figEmptyTime, alt: altEmptyTime, text: q('Máng kịp đổ vơi thì chày mới rơi; nước quá mạnh chày treo.', 'The scoop must empty to drop; too much flow hangs it.') },
          { svg: figEnergy, alt: altEnergy, text: q('Nước từ cao xuống cấp năng lượng, cối không tự sinh năng lượng.', 'Water falling from above powers the pestle; it makes no energy.') },
          { svg: figSafe, alt: altSafe, text: q('Đòn cối nặng rơi bất ngờ: không thò tay, không đứng dưới đòn.', 'Heavy beams drop suddenly: keep hands out and stay clear underneath.') }
        ],
        links: [
          { lesson: 'p8-lever', note: q('Bài này mở rộng bài Đòn bẩy và moment lực: so sánh moment hai bên trục quyết định khi nào chày nhấc lên hay giáng xuống.', 'This extends Levers and moments: comparing moments on both sides of the axle decides when the pestle rises or falls.') },
          { lesson: 'p8-density', note: q('Nước có khối lượng riêng cố định nên khối lượng nước trong máng gắn chặt với thể tích nước mà máng chứa được.', 'Water has a fixed density, so the mass of water in the scoop depends directly on the volume the scoop can hold.') }
        ]
      },
      practice: {
        questions: [
          mc('p8wp-p1', 'connect',
            q('Nối với bài Đòn bẩy. Quan sát cối nước trong hình: trục gỗ, nước trong máng và đầu chày ứng với kiểu đòn bẩy nào sau đây?',
              'Link to the Lever lesson. Look at the water pestle: its wooden axle, water in the scoop and pestle head match which lever below?'),
            [
              [q('Như kìm kẹp hạt: đầu chày ở giữa, trục và máng ở hai đầu', 'Like a nutcracker: the pestle sits in the middle with axle at one end'),
                q('Con nhìn hình xem bộ phận nào đứng yên ở giữa hai đầu thân gỗ.', 'Look at the drawing: which part stays fixed between the two ends of the beam?')],
              [q('Như cái nhíp: nước ở giữa, trục và chày nằm ở hai đầu', 'Like tweezers: water in the middle, axle and pestle at the ends'),
                q('Máng nước có nằm giữa trục và chày không, hay nằm hẳn ở một đầu?', 'Does the water scoop sit between the axle and pestle, or at one outer end?')],
              [q('Như bập bênh: trục ở giữa, nước và chày ở hai bên trục', 'Like a seesaw: axle in the middle, water and pestle on either side'),
                q('Trục là điểm tựa ở giữa, đầu này hạ xuống thì đầu kia nhấc lên.', 'The axle is the central pivot, so one end dipping lifts the other end.'), true]
            ],
            q('Cối nước là đòn bẩy có điểm tựa O ở giữa giống bập bênh. Khi nước làm đầu máng hạ xuống, đầu chày ở bên kia trục được đổi hướng đi lên.',
              'A water pestle is a lever with its pivot O in the middle like a seesaw. When water pulls the scoop down, the pestle on the other side swings up.'),
            {
              svg: figP1,
              alt: q('Cối nước nằm ngang với ba nhãn: chày bên trái, trục O ở giữa và nước trong máng bên phải, kèm câu hỏi giống đòn bẩy nào.',
                'A horizontal water pestle with three labels: pestle on the left, axle O in the middle and water in the scoop on the right, asking which lever matches.')
            }),
          mc('p8wp-p2', 'find-error',
            q('Xem cối nước chạy, Bình nói: “Nước suối dội mạnh đè chày xuống cối nên mới giã được gạo.” Bình hiểu sai ở chỗ nào?',
              'Watching a water pestle, Binh says: “The stream hits hard and pushes the pestle down into the mortar to pound rice.” Where is Binh wrong?'),
            [
              [q('Nước chỉ làm ướt gạo trong cối cho mềm rồi gạo tự vỡ', 'Water only wets the rice in the mortar so grains split'),
                q('Gạo trong cối có bị ngâm nước suối không, hay chày gỗ mới giáng xuống gạo?', 'Does stream water soak the rice, or does the wooden pestle pound it?')],
              [q('Nước đổ vào làm cả chiếc cối gạo nhấc lên đập vào đầu chày', 'Water lifts the heavy rice mortar up to hit the pestle'),
                q('Cối gạo đặt cố định trên nền đất. Bộ phận nào mới thực sự lên xuống?', 'The mortar sits fixed on the ground. Which part actually moves up and down?')],
              [q('Dòng suối không đẩy gì cả, đòn tự bật nhờ gió thổi qua', 'The stream does nothing; passing wind swings the wooden beam'),
                q('Nếu chặn dòng suối lại trong ngày có gió, cối nước có tự giã tiếp không?', 'If you block the stream on a windy day, does the water pestle keep pounding?')],
              [q('Nước chỉ nâng chày lên, chày bổ xuống nhờ sức nặng của nó', 'Water only lifts the pestle; its own weight pulls it down'),
                q('Khi nước đổ khỏi máng, chính trọng lượng phía chày kéo chày rơi xuống cối.', 'Once water spills out, the pestle’s own weight pulls it down into the mortar.'), true]
            ],
            q('Nước chảy vào đầu máng ở bên kia trục chỉ làm nhiệm vụ nâng đầu chày lên cao. Khi nước đổ ra ngoài, sức nặng của chày kéo nó giáng xuống cối để giã gạo.',
              'Water entering the scoop on the far side only lifts the pestle high. Once the water pours out, the pestle’s own weight pulls it down into the mortar.'),
            {
              svg: figP2,
              alt: q('Cối nước với dòng suối chảy vào đầu máng bên phải, còn phía chày bên trái có mũi tên đỏ chỉ xuống kèm dấu hỏi.',
                'A water pestle with stream water flowing into the right scoop, while the left pestle has a red downward arrow and a question mark.')
            }),
          mc('p8wp-p3', 'what-if',
            q('Giả sử người thợ dời trục quay về gần đầu máng hơn, còn chày và tổng chiều dài thân gỗ giữ nguyên. Để nhấc được chày lên, máng cần lượng nước thế nào?',
              'Suppose a builder shifts the axle closer to the scoop end while keeping the pestle and beam length unchanged. How much water is now needed to lift the pestle?'),
            [
              [q('Cần ít nước hơn trước vì đầu máng ngắn nên gọn nhẹ hơn', 'Less water since the shorter scoop side is lighter'),
                q('Dời trục lại gần máng thì cánh tay đòn phía máng ngắn lại hay dài ra? Còn phía chày thì sao?', 'Moving the axle nearer the scoop shortens or lengthens the scoop’s lever arm? What about the pestle side?')],
              [q('Cần nhiều nước hơn vì cánh tay đòn phía máng bị ngắn lại', 'More water because the scoop’s lever arm gets shorter'),
                q('Phía máng ngắn đi còn phía chày dài ra nên cần thêm nước mới đủ moment.', 'The scoop arm shrinks while the pestle arm grows, so more water is needed for enough moment.'), true],
              [q('Cần lượng nước đúng như cũ vì khối lượng đầu chày không đổi', 'The same water because the pestle’s mass did not change'),
                q('Khối lượng chày giữ nguyên nhưng khoảng cách từ hai đầu tới trục có giữ nguyên không?', 'The pestle’s mass is unchanged, yet did both distances to the axle stay the same?')]
            ],
            q('Dời trục gần đầu máng làm cánh tay đòn phía máng ngắn lại, còn cánh tay đòn phía chày dài ra. Muốn moment phía máng vượt phía chày thì máng phải chứa nhiều nước hơn.',
              'Shifting the axle toward the scoop shortens the scoop’s lever arm and lengthens the pestle’s lever arm. To beat the pestle’s moment, the scoop must now hold more water.'),
            {
              svg: figP3,
              alt: q('Hình trên vẽ trục quay ở giữa đòn cối. Hình dưới vẽ trục quay được dời sang phải gần đầu máng hơn kèm dấu hỏi.',
                'Top drawing shows the axle near the middle of the beam. Bottom drawing shows the axle shifted right closer to the scoop with a question mark.')
            }),
          {
            id: 'p8wp-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử chày nặng 60 N cách trục 1,2 m, máng nhẹ cách trục 0,9 m. Nước vào 0,5 kg mỗi giây (1 kg nặng 10 N). Sau ít nhất mấy giây thì đòn bắt đầu thăng bằng?',
              'Suppose the pestle weighs 60 N at 1.2 m from the axle, and a light scoop sits at 0.9 m. Water flows at 0.5 kg per second (1 kg weighs 10 N). After how many seconds does it balance?'),
            figure: {
              svg: figP4,
              alt: q('Đòn cối nằm ngang với chày 60 N cách trục 1,2 m bên trái, máng cách trục 0,9 m bên phải đón nước 0,5 kg mỗi giây, hỏi ít nhất mấy giây.',
                'Horizontal beam with a 60 N pestle 1.2 m left of the axle and a scoop 0.9 m right receiving 0.5 kg per second, asking at least how many seconds.')
            },
            answer: 16, tolerance: 0, unit: q('giây', 's'),
            commonErrors: [
              { value: 12, feedback: q('Con đang coi hai bên cần trọng lượng bằng nhau (60 N). Hai cánh tay đòn có dài bằng nhau không?', 'You assumed equal weights (60 N) on both sides. Are the two lever arms the same length?') },
              { value: 9, feedback: q('Con đã đổi chỗ hai cánh tay đòn 1,2 m và 0,9 m rồi. Bên nào gắn chày, bên nào là máng nước?', 'You swapped the 1.2 m and 0.9 m lever arms. Which side holds the pestle and which holds water?') },
              { value: 160, feedback: q('Con tìm đúng trọng lượng nước theo niutơn, nhưng đã đổi sang ki-lô-gam trước khi chia cho 0,5 kg mỗi giây chưa?', 'You found the water weight in newtons, but did you convert to kilograms before dividing by 0.5 kg per second?') }
            ],
            wrongFeedback: q('Con tìm moment phía chày trước, suy ra trọng lượng và khối lượng nước cần có, rồi mới tính số giây.', 'Find the pestle’s moment first, work out the water weight and mass needed, then find the time.'),
            hint: q('Hai bên cân bằng khi F₁ · d₁ = F₂ · d₂. Nhớ đổi niutơn sang ki-lô-gam trước khi tính thời gian.', 'Balance means F₁ · d₁ = F₂ · d₂. Convert newtons to kilograms before working out the time.'),
            explain: q('Moment phía chày là 60 · 1,2 = 72 N·m. Máng cần trọng lượng nước 72 : 0,9 = 80 N, ứng với 8 kg. Với 0,5 kg mỗi giây, cần ít nhất 8 : 0,5 = 16 giây.',
              'Pestle moment is 60 · 1.2 = 72 N·m. The scoop needs 72 / 0.9 = 80 N of water, which is 8 kg. At 0.5 kg per second, that takes at least 8 / 0.5 = 16 s.')
          },
          {
            id: 'p8wp-p5', type: 'order', kind: 'explain',
            prompt: q('Xếp năm giai đoạn của một chu kì cối nước theo đúng thứ tự, bắt đầu từ lúc máng đang rỗng.',
              'Put the five stages of one water-pestle cycle in order, starting when the scoop is empty.'),
            figure: {
              svg: figP5,
              alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên theo hàng ngang.',
                'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows in a row.')
            },
            items: [
              { text: q('Máng đang rỗng, phía chày nặng hơn giữ chày nằm yên trong cối', 'The scoop is empty, and the heavier pestle side keeps the pestle in the mortar') },
              { text: q('Nước suối chảy vào lòng máng, moment phía máng tăng dần', 'Stream water flows into the scoop, raising the moment on the scoop side') },
              { text: q('Moment phía máng vượt phía chày, đòn nghiêng và nhấc chày lên cao', 'The scoop’s moment beats the pestle’s, tipping the beam and lifting the pestle high') },
              { text: q('Đầu máng chúc xuống làm nước trong máng đổ hết ra ngoài', 'The scoop tilts downward and pours the water out') },
              { text: q('Đầu máng nhẹ đi, chày giáng xuống cối và máng quay về hứng lượt mới', 'The lighter scoop swings back to catch water as the pestle strikes the mortar') }
            ],
            wrongFeedback: q('Con theo dõi lượng nước trong máng từ lúc rỗng, đầy dần, đổ ra cho tới lúc chày rơi xuống.', 'Follow the water in the scoop from empty, filling up, spilling out, until the pestle drops.'),
            hint: q('Nước chưa đổ ra khỏi máng thì đầu máng đã nhẹ đi để chày giáng xuống được chưa?', 'Before water spills out of the scoop, can the scoop lighten enough for the pestle to fall?'),
            explain: q('Chu kì bắt đầu khi máng rỗng và chày nằm trong cối. Nước vào làm moment máng vượt phía chày để nhấc chày lên, rồi máng chúc đổ nước ra nên nhẹ đi để chày giáng xuống cối.',
              'The cycle starts with an empty scoop and the pestle down. Water raises the scoop’s moment to lift the pestle, tipping spills the water out, and the lighter scoop lets the pestle drop.')
          },
          mc('p8wp-p6', 'real-world',
            q('Bảng ghi bốn mức nước thử (giả sử): số nhịp mỗi phút và chày rơi hay treo. Để giã được nhiều nhịp nhất, nên chỉnh dòng nước ở mức nào?',
              'The table shows four made-up flow settings: beats per minute and whether the pestle drops or hangs. Which setting gives the most pounding beats in one minute?'),
            [
              [q('Mức A (0,3 kg/s) để cối giã chậm và đỡ hỏng', 'Setting A (0.3 kg/s) so the pestle wears less'),
                q('Mức A giã được 3 nhịp mỗi phút. Con nhìn bảng xem có mức nào nhiều nhịp hơn không.', 'Setting A gives 3 beats per minute. Check the table for a setting with more beats.')],
              [q('Mức B (0,6 kg/s) vì là mức chảy đều tầm giữa', 'Setting B (0.6 kg/s) as the middle flow rate'),
                q('Mức B cho 6 nhịp mỗi phút. Trong bảng còn mức nào chày vẫn rơi mà nhiều nhịp hơn không?', 'Setting B gives 6 beats per minute. Does another setting still drop the pestle with more beats?')],
              [q('Mức C (0,9 kg/s) cho 8 nhịp và chày vẫn rơi', 'Setting C (0.9 kg/s) for 8 beats with drops'),
                q('Mức C đạt nhiều nhịp nhất mà máng vẫn kịp đổ vơi cho chày giáng xuống.', 'Setting C reaches the most beats while the scoop still empties to drop the pestle.'), true],
              [q('Mức D (1,4 kg/s) vì nước chảy mạnh nhất bảng', 'Setting D (1.4 kg/s) as the strongest flow'),
                q('Con nhìn cột cuối ở dòng D. Chày có xuống tới cối lần nào không?', 'Look at the last two columns in row D. Does the pestle reach the mortar at all?')]
            ],
            q('Tăng nước từ mức A lên B rồi C giúp máng đầy nhanh hơn nên số nhịp tăng từ 3 lên 6 rồi 8 nhịp mỗi phút. Tới mức D nước quá mạnh khiến chày treo lơ lửng, được 0 nhịp.',
              'Raising flow from A to B to C fills the scoop faster, raising beats from 3 to 6 to 8 per minute. At D the flow is too strong, leaving the pestle hanging at 0 beats.'),
            {
              svg: figP6,
              alt: q('Bảng bốn mức nước thử giả sử: A 0,3 kg/s được 3 nhịp, chày rơi; B 0,6 kg/s được 6 nhịp, chày rơi; C 0,9 kg/s được 8 nhịp, chày rơi; D 1,4 kg/s được 0 nhịp, chày treo.',
                'Table of four made-up flow settings: A 0.3 kg/s gives 3/min, pestle drops; B 0.6 kg/s gives 6/min, pestle drops; C 0.9 kg/s gives 8/min, pestle drops; D 1.4 kg/s gives 0/min, pestle hangs.')
            })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế với cối giã gạo nước. Các tình huống và tên người đều là giả sử.',
          'Three real-world situations with water-powered pestles. The situations and names are made up.'),
        questions: [
          mc('p8wp-a1', 'real-world',
            q('Vào mùa cạn, nước suối nhỏ đi hẳn. Cối vẫn giã được nhưng rất thưa nhịp, còn sức giáng của mỗi nhịp vẫn gần như cũ. Vì sao?',
              'In the dry season the stream shrinks. The pestle still pounds, with far fewer beats per minute, yet each strike hits nearly as hard as before. Why?'),
            [
              [q('Máng lâu đầy hơn nhưng vẫn phải đủ nước mới nhấc chày lên cùng độ cao', 'The scoop fills slower, yet still needs the same water to lift as high'),
                q('Mất lâu hơn để đầy máng nên thưa nhịp, nhưng chày vẫn rơi từ độ cao cũ nên mạnh như cũ.', 'Slower filling spaces out the beats, while the same lift height keeps each strike just as strong.'), true],
              [q('Nước mùa cạn đặc hơn nên chảy chậm nhưng đẩy chày xuống mạnh như trước', 'Dry-season water is denser, flowing slower yet pushing the pestle down'),
                q('Nước suối mùa cạn vẫn là nước ngọt, và nước có đẩy chày xuống cối đâu.', 'Dry-season stream water is still fresh water, and water does not push the pestle down.')],
              [q('Đầu chày tự hút thêm độ ẩm nên nặng hơn trước để bù cho dòng nước yếu', 'The pestle absorbs moisture to get heavier and make up for weak flow'),
                q('Mùa cạn trời khô hơn, đầu chày cũng không thấm nước suối. Điều gì giữ độ cao rơi như cũ?', 'Dry season is drier and the pestle does not sit in the stream. What keeps the drop height the same?')],
              [q('Trục gỗ mùa khô nở to hơn làm đầu chày rơi chậm lại nhưng đập mạnh hơn', 'The wooden axle swells in dry weather, slowing drops while hitting harder'),
                q('Chày rơi chậm lại thì có đập mạnh hơn được không? Con nghĩ xem mất lâu ở bước nào của chu kì.', 'Would a slower drop hit harder? Think which stage of the cycle takes longer when flow shrinks.')]
            ],
            q('Dòng nước nhỏ làm máng mất nhiều thời gian hơn mới đủ lượng nước thắng moment phía chày, nên nhịp giã thưa đi. Nhưng chày vẫn được nhấc lên tới cùng độ cao rồi tự rơi nên mỗi nhịp mạnh gần như cũ.',
              'A smaller stream takes longer to fill the scoop enough to beat the pestle’s moment, spacing out the beats. Yet the pestle still rises to the same height before falling, so each strike hits nearly as hard.'),
            {
              svg: figA1,
              alt: q('Bên trái là cối trong dòng nước vừa, ghi nhiều nhịp. Bên phải là cùng chiếc cối với dòng nước nhỏ hơn và đầu chày vẫn nâng cùng độ cao, ghi thưa nhịp và có dấu hỏi.',
                'On the left, the pestle in normal flow, labelled more beats. On the right, the same pestle with a thinner stream and the same lift height, labelled fewer beats with a question mark.')
            }),
          mc('p8wp-a2', 'real-world',
            q('Giả sử nhà chú Sùng thấy gạo giã ra bị nát nhiều vì mỗi nhịp chày giáng xuống quá mạnh. Chú nên chỉnh cối theo cách nào cho hợp lí?',
              'Suppose Uncle Sung’s family sees the rice breaking into crumbs because each pestle strike is too hard. Which adjustment makes the most sense?'),
            [
              [q('Mở cho dòng nước chảy thật mạnh vào máng để cối giã nhanh hơn', 'Open the stream much wider so water pours in faster'),
                q('Tăng nước chỉ làm tăng nhịp hoặc khiến chày treo, có làm mỗi cú rơi nhẹ bớt không?', 'More flow only speeds up the beats or hangs the pestle; does it soften each drop?')],
              [q('Lấy tấm gỗ chắn kín miệng máng để nước không đổ ra được nữa', 'Block the mouth of the scoop so water can no longer spill'),
                q('Nước không đổ ra được thì đầu máng cứ nặng mãi, cối có giã được nhịp nào nữa không?', 'If water cannot pour out, the scoop stays heavy; can the pestle pound at all?')],
              [q('Đóng thêm mấy vòng sắt nặng quanh đầu chày để chày rơi êm hơn', 'Add heavy iron rings around the pestle so it falls smoothly'),
                q('Đầu chày nặng thêm thì khi rơi xuống cối gạo, lực giáng sẽ nhẹ đi hay càng mạnh thêm?', 'With a heavier pestle head, will each strike on the rice get gentler or even harder?')],
              [q('Hạ bớt độ cao nhấc chày hoặc dùng loại chày gỗ nhẹ hơn', 'Lower the lift height or fit a lighter wooden pestle'),
                q('Rơi từ chỗ thấp hơn hoặc chày nhẹ hơn giúp mỗi cú giáng vào gạo dịu lại.', 'A shorter drop or lighter wooden pestle makes every strike on the rice gentler.'), true]
            ],
            q('Độ mạnh của mỗi nhịp phụ thuộc độ cao chày rơi và độ nặng của đầu chày. Hạ bớt độ cao nhấc hoặc thay chày gỗ nhẹ hơn giúp cú giáng êm hơn để hạt gạo đỡ nát.',
              'Strike strength depends on the drop height and how heavy the pestle head is. Lowering the lift height or fitting a lighter wooden pestle softens each hit so grains break less.'),
            {
              svg: figA2,
              alt: q('Cối nước có đầu chày đang nâng cao với mũi tên đỏ đậm chỉ mạnh xuống lòng cối gạo, kèm dấu hỏi và nhãn chày rơi quá mạnh.',
                'A water pestle with its head raised high and a thick red downward arrow toward the mortar, with a question mark and label pestle hits too hard.')
            }),
          {
            id: 'p8wp-a3', type: 'open', kind: 'explain',
            prompt: q('Thấy cối nước giã gạo suốt đêm không cần điện hay xăng, bạn con nói: “Cối này chạy mãi không tốn gì, đúng là máy tự sinh ra năng lượng.” Con trả lời bạn thế nào?',
              'Seeing a water pestle pound all night without electricity or fuel, your friend says: “It runs forever for free, so it makes its own energy.” How do you reply?'),
            figure: {
              svg: figA3,
              alt: q('Dòng nước chảy từ máng trên bờ cao xuống máng cối ở thấp hơn làm nâng đầu chày lên, bên trái có dấu hỏi.',
                'Stream water flowing from a high bank chute down into the lower scoop to lift the pestle, with a question mark on the left.')
            },
            points: [
              q('Cối không tự sinh ra năng lượng mà lấy năng lượng từ dòng nước suối chảy từ cao xuống.', 'The pestle makes no energy; it takes energy from stream water falling downhill.'),
              q('Nước từ trên cao rơi xuống máng giúp nâng chày lên; máy chỉ chuyển đổi năng lượng đó.', 'Water falling from above lifts the pestle; the machine only transfers that energy.'),
              q('Nếu suối cạn hoặc bị chặn dòng thì cối sẽ đứng yên, không thể tự chạy mãi.', 'If the stream dries up or is blocked, the pestle stops and cannot run on its own.')
            ],
            model: q('Không phải cối tự sinh ra năng lượng đâu cậu ạ. Cối không dùng điện nhưng vẫn cần dòng suối chảy từ trên cao xuống đổ vào máng để nhấc chày lên. Năng lượng đến từ chính dòng nước ấy. Nếu suối cạn hay mình chặn dòng nước lại thì cối đứng im ngay, không chạy mãi được.',
              'It does not make its own energy. Even without electricity, it still needs stream water flowing downhill into the scoop to lift the pestle. That moving water supplies the energy. If the stream dries up or gets blocked, the pestle stops right away and cannot run forever.'),
            explain: q('Cối nước nhận năng lượng từ dòng nước chảy từ cao xuống thấp để nâng chày lên cao, rồi chày rơi giã gạo. Không có máy nào tự sinh ra năng lượng; hết nước chảy là cối dừng.',
              'A water pestle receives energy from water flowing downhill to lift the pestle before it drops onto the grain. No machine creates energy; once flow stops, the pestle stops.')
          }
        ],
        mission: q('Con gác một cây thước lên bút chì tròn làm trục: một đầu đặt vài đồng xu, đầu kia đặt chiếc nắp chai nhựa. Nhỏ nước từng thìa vào nắp cho tới khi thước nghiêng, đếm số thìa. Sau đó dời bút chì lại gần rồi xa nắp chai, thử lại, ghi số thìa và lau khô chỗ nước.',
          'Balance a ruler across a round pencil as an axle: put a few coins on one end and a plastic bottle cap on the other. Spoon water into the cap until the ruler tips and count the spoons. Shift the pencil nearer then farther from the cap, test again, record the counts, and wipe the water dry.')
      },
      review: {
        cards: [
          {
            id: 'p8wp-r1',
            front: q('Cối giã gạo nước hoạt động theo chu kì mấy bước?', 'How does one cycle of a water-powered rice pestle work?'),
            back: q('Máng rỗng thì chày nằm trong cối; nước vào làm moment máng vượt phía chày nên chày nhấc lên; máng nghiêng đổ nước ra, nhẹ đi nên chày giáng xuống cối và máng về chỗ cũ.', 'With an empty scoop the pestle rests in the mortar; water raises the scoop’s moment to lift the pestle; tipping spills the water, lightening the scoop so the pestle drops and the scoop returns.')
          },
          {
            id: 'p8wp-r2',
            front: q('Vì sao lượng nước trong máng ít hơn khối lượng phía chày mà vẫn nhấc được chày?', 'Why can a smaller mass of water in the scoop still lift a heavier pestle side?'),
            back: q('Moment bằng lực nhân cánh tay đòn. Đặt máng ở xa trục hơn chày giúp cánh tay đòn dài hơn, nên ít nước hơn vẫn tạo đủ moment nhấc chày.', 'Moment equals force times lever arm. Placing the scoop farther from the axle lengthens its lever arm, so less water still produces enough moment.')
          },
          {
            id: 'p8wp-r3',
            front: q('Vì sao dòng nước chảy vào máng quá mạnh lại làm cối ngừng giã?', 'Why does overly strong water flow stop the pestle from pounding?'),
            back: q('Khi nước vào quá mạnh, nước mới chảy vào kịp bù phần đổ ra nên máng luôn đủ nặng, giữ chày treo lơ lửng không rơi xuống cối.', 'When flow is too strong, incoming water replaces what pours out, keeping the scoop heavy and leaving the pestle hanging above the mortar.')
          },
          {
            id: 'p8wp-r4',
            front: q('Năng lượng để cối nước giã gạo suốt đêm đến từ đâu?', 'Where does the energy for a water pestle to pound all night come from?'),
            back: q('Từ dòng nước suối chảy từ nơi cao xuống nơi thấp đổ vào máng. Máy không tự sinh ra năng lượng; suối cạn hay bị chặn thì cối dừng.', 'From stream water flowing downhill into the scoop. The machine makes no energy of its own; if the stream dries up or stops, the pestle stops.')
          },
          {
            id: 'p8wp-r5',
            front: q('Cần nhớ điều gì để giữ an toàn khi đến gần cối giã gạo nước?', 'What safety rules must you follow around a water-powered rice pestle?'),
            back: q('Cần cối rất nặng và tự rơi bất cứ lúc nào: không thò tay vào cối, không đứng dưới đòn, và không ra suối một mình.', 'The heavy pestle can drop at any moment: never put hands in the mortar, never stand under the beam, and never go to a stream alone.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
