/* Lesson: p8-oar — Mái chèo xuồng: sao tay đẩy một quãng ngắn mà lưỡi chèo quạt cả sải nước? /
 * Sampan oars: how does a short push of the hands sweep the blade so far through the water?
 * Ý chính vật lí (bài mở rộng phần Tác dụng làm quay của lực và đòn bẩy, KHTN 8):
 * (1) Xuồng ba lá ở miền Tây: đi gần dùng cây dầm, đi xa dùng mái chèo buộc vào cột chèo bằng quai chèo hình số 8.
 *     Ở Cần Thơ người chèo đứng đẩy hai mái; ở Bến Tre cũ nhiều nơi đứng chèo một mái. Quai chèo chắc là quan trọng nhất;
 * (2) Nhìn từ trên xuồng, cây chèo là đòn bẩy có điểm tựa O ở quai chèo trên cột, tay đẩy ở đầu trong, lực cản của nước
 *     ở lưỡi chèo đầu ngoài;
 * (3) Đoạn trong (quai tới tay) ngắn hơn đoạn ngoài (quai tới lưỡi). Coi cây chèo nhẹ, các lực vuông góc thân chèo:
 *     lực tay × đoạn trong = lực ở lưỡi × đoạn ngoài. Lực ở lưỡi nhỏ hơn lực tay, đổi lại lưỡi đi quãng dài và nhanh hơn
 *     (lợi về đường đi);
 * (4) Lưỡi to bản gặp lực cản lớn của nước, ít trượt nên quạt được nhiều nước về sau, nước đẩy lại lưỡi về trước giúp
 *     xuồng tiến. Lúc đưa chèo về trước thì nhấc lưỡi khỏi nước hoặc xoay nghiêng cho lưỡi cắt nước;
 * (5) Dời quai ra gần lưỡi: đoạn trong dài ra, đoạn ngoài ngắn lại nên tay nhẹ hơn nhưng lưỡi quạt quãng ngắn hơn;
 *     dời quai về gần tay thì ngược lại.
 *
 * Nguồn tham khảo (ngày đọc 2026-12-27):
 * - Đại học Oxford, Basic Physics of Rowing, https://eodg.atm.ox.ac.uk/user/dudhia/rowing/physics/basics.html [trích]:
 *   nhìn từ trên thuyền, điểm tựa ở giữa; lực ở lưỡi = lực tay × đoạn trong : đoạn ngoài, nên nhỏ hơn lực tay,
 *   bù lại lưỡi đi quãng dài hơn; ở thuyền thi đấu tỉ số ấy khoảng 3.
 * - Đại học Oxford, The Physics of Rowing, https://eodg.atm.ox.ac.uk/user/dudhia/rowing/physics/rowing [trích]:
 *   lưỡi đẩy nước về sau thì thuyền tiến; lưỡi to bản để đẩy được nhiều nước.
 * - Concept2, Oar Manual, https://cms.concept2.com/sites/default/files/pdf/us/oars/Oar_Manual.pdf [trích]:
 *   đoạn trong càng dài thì càng nhẹ tay; đoạn ngoài càng dài thì càng nặng tay.
 * - Cục Du lịch Quốc gia, https://vietnamtourism.gov.vn/post/16746 [trích]:
 *   đi gần dùng dầm, đi xa dùng hai mái chèo; chèo gắn trên cột chèo bằng quai chèo hình số 8.
 * - Báo Đồng Khởi 2019, https://baodongkhoi.vn/nghe-cheo-xuong-dua-khach-du-lich-25032019-a58380.html [trích]:
 *   Bến Tre đứng chèo một mái, Cần Thơ đứng chèo hai mái; quan trọng nhất là quai chèo chắc.
 * - Kiến thức chung: xoáy nước sau lưỡi, cột chèo mòn chỗ quai, đẩy một bên mạnh hơn thì xuồng rẽ,
 *   và thử nghiệm quạt nước bằng chiếc muỗng trong chậu ở nhà.
 *
 * Quy ước tính toán: mọi số đo, bảng tình huống và nhân vật trong câu hỏi đều là giả sử (ghi rõ trên màn hình).
 * Tỉ số đoạn ngoài gấp khoảng 3 lần đoạn trong chỉ nêu cho thuyền thi đấu (loại hai tay một cây). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-oar/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot,
    waterBg = D.waterBg, sampanHull = D.sampanHull, oarUnit = D.oarUnit, boatScene = D.boatScene;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    ORANGE = '#ea580c', GREY = '#cbd5e1', STEEL = '#64748b', WOOD = '#b45309',
    WOOD_L = '#f59e0b', WATER = '#e0f2fe', SURF = '#0284c7', SOFT = '#f1f5f9';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|km|nhịp|phút|giây|N·m|N|kg|khách|câu)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|m|km|strokes|stroke|min|s|N·m|N|kg|passengers|sentences)(?![a-z])/g, '$1\u00a0$2');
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
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 11) + ',' + (y - 8), GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }

  /* ---------- hook figure: sampan + oar with short inner arm & long outer arm + ? ---------- */
  var figHook = card(
    lab(200, 26, 'đẩy cán chèo trên xuồng', 'pushing the oar on board', BLUE) +
    boatScene({ x0: 14, y0: 62, w: 292, h: 130, cx: 84, cy: 128, hullH: 106, pivY: 130, inLen: 42, outLen: 128, handArrow: 'up' }) +
    same(354, 134, '?', RED, 36) +
    lab(200, 220, 'lực tay hay lực lưỡi lớn?', 'hand push or blade push?', RED),
    256
  );

  /* ---------- learning part 1: paddle vs oar, fulcrum O, arms, moment balance, distance gain ---------- */
  var figParts = card(
    lab(200, 26, 'cây dầm và mái chèo', 'paddle and sampan oar', BLUE) +
    waterBg(14, 62, 178, 130) +
    path('M48,128 H122', WOOD, 5.5, ' stroke-linecap="round"') +
    dot(48, 128, 4.5, INK) +
    rect(120, 114, 48, 28, WOOD_L, WOOD, 2, 8) +
    boatScene({ x0: 208, y0: 62, w: 178, h: 130, cx: 244, cy: 128, hullW: 38, hullH: 96, pivY: 130, inLen: 26, outLen: 82 }) +
    path('M200,62 V192', GREY, 2) +
    lab(100, 220, 'dầm: đi gần', 'paddle: short', INK) +
    lab(300, 220, 'chèo: đi xa', 'oar: far trips', BLUE),
    256
  );

  var figFulcrum = card(
    lab(200, 26, 'nhìn từ trên xuồng', 'seen from on board', BLUE) +
    boatScene({ x0: 14, y0: 62, w: 372, h: 130, cx: 92, cy: 128, hullW: 54, hullH: 106, pivY: 130, inLen: 46, outLen: 150, handArrow: 'up', waterArrow: 'up' }) +
    same(154, 96, 'O', RED, 24) +
    path('M142,106 L126,122', RED, 2.6, ' stroke-linecap="round"') +
    lab(200, 220, 'O ở quai, giữa tay và lưỡi', 'O at loop, in between', RED),
    256
  );

  var figArms = card(
    lab(200, 26, 'hai cánh tay đòn lệch nhau', 'two unequal lever arms', BLUE) +
    oarUnit({ pivX: 122, pivY: 122, inLen: 64, outLen: 192, blade: 'wide', loop: 'tight' }) +
    same(122, 92, 'O', RED, 24) +
    path('M58,146 V156 H119 V146', ORANGE, 3.2, ' stroke-linecap="round"') +
    path('M125,146 V156 H314 V146', BLUE, 3.2, ' stroke-linecap="round"') +
    lab(84, 188, 'đoạn trong', 'inner arm', ORANGE) +
    lab(274, 188, 'đoạn ngoài dài', 'longer outer', BLUE),
    232
  );

  var figMoment = card(
    lab(200, 26, 'cân bằng tác dụng làm quay', 'balanced turning effects', BLUE) +
    oarUnit({ pivX: 122, pivY: 132, inLen: 64, outLen: 192, blade: 'wide', loop: 'tight' }) +
    go(58, 124, 58, 68, ORANGE, 5.5) +
    go(314, 146, 314, 174, BLUE, 4) +
    same(122, 96, 'O', RED, 24) +
    same(264, 96, 'F₁ · d₁ = F₂ · d₂', INK, 22) +
    lab(200, 220, 'lực tay lớn hơn lực ở lưỡi', 'hand force beats blade', INK),
    256
  );

  var figTrade = card(
    lab(200, 26, 'đổi lực lấy quãng đường', 'trading force for distance', BLUE) +
    /* Start oar position (dashed) */
    '<g transform="rotate(-14 120 128)">' +
    path('M68,128 H252', STEEL, 3.5, ' stroke-dasharray="6 4" stroke-linecap="round"') +
    rect(250, 119, 46, 18, SOFT, STEEL, 1.8, 6, ' stroke-dasharray="4 3"') +
    '</g>' +
    /* End oar position (solid) */
    oarUnit({ pivX: 120, pivY: 128, inLen: 52, outLen: 156, blade: 'wide', loop: 'tight', angle: 14 }) +
    /* Short hand arc vs long blade arc */
    path('M68,140 A52,52 0 0 1 68,116', ORANGE, 3.6, ' stroke-linecap="round"') +
    path('M276,90 A156,156 0 0 1 276,166', BLUE, 4, ' stroke-linecap="round"') +
    same(120, 92, 'O', RED, 24) +
    lab(100, 220, 'tay đi ngắn', 'short push', ORANGE) +
    lab(300, 220, 'lưỡi đi dài', 'long sweep', BLUE),
    256
  );

  /* ---------- learning part 2: blade sweeps water back, return stroke ---------- */
  var figPushWater = card(
    lab(200, 26, 'lưỡi quạt sau, xuồng tiến', 'sweep back, boat moves', BLUE) +
    boatScene({ x0: 14, y0: 62, w: 372, h: 130, cx: 92, cy: 128, hullW: 54, hullH: 98, pivY: 130, inLen: 46, outLen: 150, handArrow: 'up', bladeArrow: 'down', waterArrow: 'up', boatSpeed: 2 }) +
    lab(200, 220, 'nước đẩy lại lưỡi về trước', 'water pushes blade ahead', GREEN),
    256
  );

  var figReturn = card(
    lab(200, 26, 'đưa chèo trở về trước', 'returning the oar forward', BLUE) +
    /* Left: blade lifted above water surface */
    rect(14, 142, 178, 50, WATER, null, 0, 6) +
    path('M14,142 H192', SURF, 2.6) +
    path('M36,102 H120', WOOD, 5, ' stroke-linecap="round"') +
    rect(118, 92, 52, 20, WOOD_L, WOOD, 2, 7) +
    go(104, 134, 104, 114, GREEN, 4) +
    /* Right: blade turned edge-on slicing water */
    waterBg(208, 62, 178, 130) +
    path('M230,128 H312', WOOD, 5, ' stroke-linecap="round"') +
    rect(310, 125, 56, 6, WOOD_L, WOOD, 1.8, 3) +
    go(338, 152, 338, 134, BLUE, 3.8) +
    path('M200,62 V192', GREY, 2) +
    lab(100, 220, 'nhấc lên cao', 'lift it out', GREEN) +
    lab(300, 220, 'xoay nghiêng', 'turn edge-on', BLUE),
    256
  );

  /* ---------- learning part 3: wide blade, shifting oar loop, firm loop ---------- */
  var figBlade = card(
    lab(200, 26, 'lưỡi rộng gặp nhiều cản', 'wide blade catches water', BLUE) +
    /* Left: narrow round pole slipping */
    waterBg(14, 62, 178, 130) +
    rect(96, 84, 12, 76, WOOD, '#78350f', 2, 5) +
    go(102, 164, 102, 184, RED, 3.4) +
    /* Right: wide flat blade pushing lots of water */
    waterBg(208, 62, 178, 130) +
    rect(264, 84, 68, 72, WOOD_L, WOOD, 2.2, 8) +
    go(278, 160, 278, 188, BLUE, 4.5) +
    go(318, 160, 318, 188, BLUE, 4.5) +
    path('M200,62 V192', GREY, 2) +
    lab(100, 220, 'trượt nước', 'slips past', RED) +
    lab(300, 220, 'đẩy mạnh hơn', 'pushes more', GREEN),
    256
  );

  var figShift = card(
    lab(200, 26, 'dời quai về gần tay cầm', 'moving loop closer to hand', BLUE) +
    oarUnit({ pivX: 144, pivY: 94, inLen: 92, outLen: 168, blade: 'wide', loop: 'tight' }) +
    oarUnit({ pivX: 102, pivY: 160, inLen: 50, outLen: 210, blade: 'wide', loop: 'tight' }) +
    go(144, 128, 106, 128, ORANGE, 4.5) +
    lab(200, 220, 'tay nặng hơn, lưỡi vươn xa', 'heavier push, longer sweep', ORANGE),
    256
  );

  var figFirmLoop = card(
    lab(200, 26, 'quai chèo số 8 chắc chắn', 'firm figure-8 oar loop', BLUE) +
    /* Close-up of wooden post + shaft + figure-8 rope loop */
    rect(164, 72, 26, 114, '#92400e', INK, 2.2, 6) +
    path('M56,128 H312', WOOD, 10, ' stroke-linecap="round"') +
    '<circle cx="177" cy="128" r="22" fill="none" stroke="' + ORANGE + '" stroke-width="5"/>' +
    '<circle cx="218" cy="128" r="18" fill="none" stroke="' + ORANGE + '" stroke-width="5"/>' +
    checkMark(346, 94) +
    lab(200, 220, 'điểm tựa yên mới chèo êm', 'steady fulcrum rows well', GREEN),
    256
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    boatScene({ x0: 12, y0: 18, w: 180, h: 128, cx: 54, cy: 84, hullW: 38, hullH: 88, pivY: 86, inLen: 24, outLen: 82, handArrow: 'up', bladeArrow: 'down', boatSpeed: 2 }) +
    waterBg(208, 18, 180, 128) +
    /* Top right: wide blade push */
    path('M226,56 H286', WOOD, 4.5, ' stroke-linecap="round"') +
    rect(284, 44, 52, 24, WOOD_L, WOOD, 2, 7) +
    checkMark(362, 56) +
    /* Bottom right: edge-on return */
    path('M226,112 H286', WOOD, 4.5, ' stroke-linecap="round"') +
    rect(284, 109, 52, 6, WOOD_L, WOOD, 1.8, 3) +
    go(356, 124, 356, 100, BLUE, 4) +
    path('M200,14 V150', GREY, 2) +
    lab(100, 176, 'điểm tựa O', 'fulcrum O', RED) +
    lab(300, 176, 'lưỡi rộng', 'wide blade', BLUE) +
    lab(100, 228, 'lợi đường đi', 'gain distance', BLUE) +
    lab(300, 228, 'về: nhấc lên', 'return: lift', GREEN),
    274
  );

  /* ---------- question figures (NO answers leaked!) ---------- */
  var figC1 = card(
    lab(200, 26, 'hai cây chèo dài như nhau', 'two oars of equal length', BLUE) +
    same(34, 100, 'A', INK, 24) +
    oarUnit({ pivX: 114, pivY: 94, inLen: 50, outLen: 196, blade: 'wide', loop: 'tight' }) +
    go(64, 90, 64, 62, ORANGE, 4) +
    same(34, 166, 'B', INK, 24) +
    oarUnit({ pivX: 158, pivY: 160, inLen: 94, outLen: 152, blade: 'wide', loop: 'tight' }) +
    go(64, 156, 64, 128, ORANGE, 4) +
    same(366, 134, '?', RED, 34) +
    lab(200, 220, 'lưỡi nào đẩy mạnh hơn?', 'which pushes harder?', RED),
    256
  );

  var figC2 = card(
    lab(200, 26, 'gãy lưỡi, chỉ còn cán tròn', 'broken blade, shaft only', RED) +
    boatScene({ x0: 14, y0: 62, w: 292, h: 130, cx: 84, cy: 128, hullH: 106, pivY: 130, inLen: 42, outLen: 128, blade: 'broken', handArrow: 'up' }) +
    same(354, 134, '?', RED, 36) +
    lab(200, 220, 'sao xuồng không tiến?', 'why no forward motion?', RED),
    256
  );

  /* figP1: connect with Lever lesson — neutral X, Y, Z spots (NO fulcrum/force text labels) */
  var figP1 = card(
    lab(200, 26, 'nhìn từ trên xuồng', 'seen from on board', BLUE) +
    rect(14, 62, 372, 130, WATER, null, 0, 8) +
    sampanHull(92, 146, 52, 80) +
    oarUnit({ pivX: 118, pivY: 142, inLen: 46, outLen: 176, blade: 'wide', loop: 'tight' }) +
    same(72, 88, 'X', INK, 22) +
    same(118, 88, 'Y', INK, 22) +
    same(294, 88, 'Z', INK, 22) +
    path('M72,98 V126', STEEL, 2.2, ' stroke-dasharray="4 3"') +
    path('M118,98 V126', STEEL, 2.2, ' stroke-dasharray="4 3"') +
    path('M294,98 V124', STEEL, 2.2, ' stroke-dasharray="4 3"') +
    lab(200, 220, 'gọi tên ba chỗ X, Y, Z?', 'name spots X, Y and Z?', RED),
    256
  );

  var figP2 = card(
    lab(200, 26, 'đưa chèo về mà giữ ngập', 'returning blade upright', RED) +
    boatScene({ x0: 14, y0: 62, w: 292, h: 130, cx: 84, cy: 128, hullH: 106, pivY: 130, inLen: 42, outLen: 128, blade: 'wide', handArrow: 'down' }) +
    same(354, 134, '?', RED, 36) +
    lab(200, 220, 'bạn Khoa nhầm ở điểm nào?', 'where is Khoa wrong?', RED),
    256
  );

  var figP3 = card(
    lab(200, 26, 'dời quai ra gần lưỡi hơn', 'shift loop toward blade', BLUE) +
    oarUnit({ pivX: 112, pivY: 94, inLen: 60, outLen: 182, blade: 'wide', loop: 'tight' }) +
    oarUnit({ pivX: 148, pivY: 160, inLen: 96, outLen: 146, blade: 'wide', loop: 'tight' }) +
    go(112, 128, 146, 128, BLUE, 4.5) +
    same(362, 134, '?', RED, 34) +
    lab(200, 220, 'tay và lưỡi đổi ra sao?', 'how do hand and blade?', RED),
    256
  );

  /* figP4: prints ONLY givens (90 N, 0.6 m, 1.8 m, ? N), NEVER 30, 270, or 54 */
  var figP4 = card(
    lab(200, 26, 'số liệu giả sử', 'assumed numbers', BLUE) +
    oarUnit({ pivX: 122, pivY: 116, inLen: 64, outLen: 192, blade: 'wide', loop: 'tight' }) +
    go(58, 108, 58, 70, ORANGE, 4.5) +
    same(122, 88, 'O', RED, 22) +
    same(58, 158, '90 N', ORANGE, 22) +
    same(314, 158, '? N', RED, 22) +
    lab(100, 206, 'trong: 0,6 m', 'inner: 0.6 m', ORANGE) +
    lab(290, 206, 'ngoài: 1,8 m', 'outer: 1.8 m', BLUE),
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

  /* figP6: neutral table of 4 assumed oars.
   * Numbers (40, 160, 70, 175, 50, 45, 180) have ZERO overlap with p4 numbers (90, 0.6, 1.8, 30, 270, 54). */
  var P6_ROWS = [
    ['A', 40, 160],
    ['B', 70, 175],
    ['C', 50, 175],
    ['D', 45, 180]
  ];
  var figP6 = card(
    lab(200, 26, '4 cây chèo (giả sử)', '4 oars (assumed)', BLUE) +
    lab(144, 76, 'trong (cm)', 'inner (cm)', INK) +
    lab(304, 76, 'ngoài (cm)', 'outer (cm)', INK) +
    P6_ROWS.map(function (r, i) {
      var y0 = 114 + i * 62;
      return rect(12, y0, 376, 56, '#ffffff', '#94a3b8', 2, 8,
        ' class="trow" data-oar="' + r[0] + '" data-in="' + r[1] + '" data-out="' + r[2] + '"') +
        same(44, y0 + 36, r[0], INK, 22) +
        same(144, y0 + 36, String(r[1]), BLUE, 22) +
        same(304, y0 + 36, String(r[2]), BLUE, 22);
    }).join(''),
    374
  );

  /* figA1: symmetrical two-oar sampan wanting bow to turn LEFT (NO asymmetric force cues!) */
  var figA1 = card(
    lab(200, 26, 'chèo hai mái, muốn rẽ trái', 'two oars, turning left', BLUE) +
    rect(14, 62, 372, 130, WATER, null, 0, 8) +
    sampanHull(200, 136, 52, 98) +
    /* Right oar */
    oarUnit({ pivX: 226, pivY: 138, inLen: 20, outLen: 104, blade: 'wide', loop: 'tight' }) +
    /* Left oar drawn explicitly (no mirrored text) */
    path('M194,138 H94', WOOD, 5.5, ' stroke-linecap="round"') +
    dot(194, 138, 4.5, INK) +
    rect(44, 127, 52, 22, WOOD_L, WOOD, 2, 7) +
    dot(174, 138, 6.5, '#78350f', INK) +
    '<circle cx="171" cy="138" r="4.5" fill="none" stroke="' + ORANGE + '" stroke-width="2.4"/>' +
    '<circle cx="178" cy="138" r="4.5" fill="none" stroke="' + ORANGE + '" stroke-width="2.4"/>' +
    /* Curved arrow showing desired left turn at bow */
    path('M194,80 Q176,68 156,76', BLUE, 3.6, ' stroke-linecap="round"') +
    go(164, 73, 148, 78, BLUE, 3.6) +
    same(106, 98, '?', RED, 34) +
    same(294, 98, '?', RED, 34) +
    lab(200, 220, 'đẩy mái bên nào mạnh hơn?', 'push which oar harder?', RED),
    256
  );

  var figA2 = card(
    lab(200, 26, 'xuồng chở tối đa 4 khách', 'max 4 passengers', RED) +
    rect(20, 62, 170, 56, '#ffffff', '#94a3b8', 2, 10) +
    lab(105, 85, 'đứng chụp', 'stand up', INK) +
    rect(210, 62, 170, 56, '#ffffff', '#94a3b8', 2, 10) +
    lab(295, 85, 'thêm khách', 'add riders', INK) +
    rect(20, 130, 170, 56, '#ffffff', '#94a3b8', 2, 10) +
    lab(105, 153, 'bỏ áo phao', 'no jacket', INK) +
    rect(210, 130, 170, 56, '#ffffff', '#94a3b8', 2, 10) +
    lab(295, 153, 'áo phao, 4', 'vest, 4 max', INK) +
    lab(200, 220, 'chọn cách nào an toàn?', 'which choice is safe?', RED),
    256
  );

  /* figA3: completely neutral drawing for open question (NO green, NO blue, NO answer) */
  var figA3 = card(
    lab(200, 26, 'buộc quai ở vị trí nào?', 'where to tie the loop?', INK) +
    oarUnit({ pivX: 112, pivY: 146, inLen: 60, outLen: 204, blade: 'wide', neutral: true, hidePost: true }) +
    rect(84, 72, 56, 44, SOFT, STEEL, 2, 8, ' stroke-dasharray="5 4"') +
    same(112, 102, '?', RED, 26) +
    rect(156, 72, 56, 44, SOFT, STEEL, 2, 8, ' stroke-dasharray="5 4"') +
    same(184, 102, '?', RED, 26) +
    path('M112,118 V136', STEEL, 2, ' stroke-dasharray="4 3"') +
    path('M184,118 V136', STEEL, 2, ' stroke-dasharray="4 3"') +
    lab(200, 220, 'sao không buộc ngay giữa?', 'why not tie in the middle?', RED),
    256
  );

  var altFulcrum = q('Hình nhìn từ trên xuồng ba lá: cây chèo buộc vào cột chèo tại điểm tựa O nằm giữa tay đẩy ở đầu trong và nước cản ở lưỡi chèo đầu ngoài.',
    'Top-down view from on board a sampan: the oar tied to the post at fulcrum O sits between the hand push inside and water drag at the outer blade.');
  var altMoment = q('Sơ đồ cây chèo quanh điểm tựa O: đoạn trong ngắn có mũi tên lực tay lớn, đoạn ngoài dài có mũi tên lực ở lưỡi nhỏ hơn, kèm công thức F₁ · d₁ = F₂ · d₂.',
    'Oar lever around fulcrum O: short inner arm with a large hand-force arrow, long outer arm with a smaller blade-force arrow, and F₁ · d₁ = F₂ · d₂.');
  var altPushWater = q('Hình nhìn từ trên xuồng: tay đẩy lên phía mũi, lưỡi chèo quạt nước về phía đuôi, nước đẩy ngược lưỡi về phía mũi giúp xuồng tiến lên.',
    'Top-down sampan view: hands push toward the bow, the blade sweeps water toward the stern, and water pushes the blade forward to move the sampan.');
  var altReturn = q('Hai cách đưa chèo về trước: bên trái nhấc lưỡi lên khỏi mặt nước; bên phải xoay nghiêng cạnh mỏng lưỡi chèo lướt qua nước.',
    'Two ways to return the oar: left lifts the blade clear of water; right tilts the thin blade edge to slice cleanly.');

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
    id: 'p8-oar',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Đòn bẩy và moment lực. Cây chèo trên xuồng ba lá giúp đẩy xuồng đi ra sao?',
      'An extension of Levers and moments. How does an oar on a three-plank sampan move the boat forward?'),
    terms: [
      q('đòn bẩy', 'lever'),
      q('điểm tựa', 'fulcrum'),
      q('tác dụng làm quay (moment)', 'turning effect (moment)'),
      q('cánh tay đòn', 'lever arm'),
      q('lực cản của nước', 'water resistance'),
      q('quai chèo', 'oar loop')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Nguyen Viet Phu', verified: '2026-12-30', title: q('Xuồng ba lá ở miền Tây Nam bộ', 'Three-plank sampans of the Mekong Delta (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=uCjc8IoaE_Y' },
      { kind: 'video', lang: 'en', source: 'ESFTV', verified: '2026-12-30', title: q('Vật lí của môn chèo thuyền (tiếng Anh)', 'Physics of Life - Physics of Rowing'), url: 'https://www.youtube.com/watch?v=2EZwXOYgJAA' }
    ],
    steps: {
      hook: {
        scenario: q('Ở miền Tây, đi gần bà con dùng cây dầm, đi xa thì dùng mái chèo buộc vào cột bằng quai hình số 8. Ở Cần Thơ người chèo đứng đẩy hai mái, còn ở Bến Tre cũ nhiều nơi đứng chèo một mái. Người cầm phần cán ngắn trong xuồng, còn phần thân dài vươn ra mặt nước.',
          'In the Mekong Delta, people paddle short trips and use oars tied to posts with figure-8 loops for longer trips. In Can Tho rowers stand using two oars; in former Ben Tre many stand with one. Hands hold the short inner end while the long shaft reaches out to the water.'),
        prompt: q('Khi đẩy cán chèo cho lưỡi quạt nước, lực tay đẩy so với lực lưỡi đẩy vào nước thế nào?',
          'When the hands push the handle to sweep the blade through water, how does the hand push compare with the blade’s push on the water?'),
        figure: {
          svg: figHook,
          alt: q('Xuồng ba lá nhìn từ trên xuống với mái chèo buộc vào cột chèo, tay đẩy phần cán ngắn trong xuồng, phần dài có lưỡi vươn ra nước và dấu hỏi lớn.',
            'Top-down three-plank sampan with an oar tied to its post, hands pushing the short inner end while the long outer blade reaches into water, with a big question mark.')
        },
        options: [
          { text: q('Lực tay nhỏ hơn nhiều, vì mái chèo là đòn bẩy nên luôn làm nhẹ tay', 'The hand push is much smaller, because a lever always makes work lighter') },
          { text: q('Lực tay đúng bằng lực ở lưỡi, vì hai đầu nối liền trên một cây gỗ', 'The hand push equals the blade’s push, because both ends share one wooden shaft') },
          { text: q('Lực tay lớn hơn lực ở lưỡi, bù lại lưỡi quạt được quãng đường dài hơn', 'The hand push is larger than the blade’s push; in return the blade sweeps farther') }
        ],
        answer: 2,
        reveal: q('Lực tay lại **lớn hơn** lực ở lưỡi chèo. Ta hay nghĩ đòn bẩy nào cũng nhẹ tay, nhưng người chèo chấp nhận đẩy nặng hơn để mỗi nhịp lưỡi quạt được sải nước dài và nhanh. Cây chèo đổi lực lấy đường đi bằng cách nào?',
          'The hand push is actually **larger** than the blade’s push. People expect every lever to save force, yet rowers accept a heavier push so each stroke sweeps the blade far and fast through water. How does an oar trade force for distance?')
      },
      explore: {
        intro: q('Hai trò dưới đây dùng chiếc xuồng ba lá giả sử để con đoán tốc độ xuồng và đọc dấu hiệu khi chèo. Con đoán trước rồi hình mới hiện kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'Both games use an assumed three-plank sampan so you can predict boat speed and read rowing clues. Guess first before the picture updates. Only your first guess of each case counts.'),
        widget: 'p8-oar/lab',
        tasks: [
          { id: 'p8mc-t1', auto: true, text: q('Mở Chèo thế này thì sao? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What happens to the sampan? Get 4 cases right on the first guess.') },
          { id: 'p8mc-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell? Get 4 cases right on the first guess.') },
          { id: 'p8mc-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao muốn xuồng đi nhanh hơn thì quai chèo phải chắc và mặt lưỡi phải đón nước?', 'Answer for yourself, then tick: why must the oar loop hold firm and the flat blade face the water for the sampan to go faster?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cây chèo là đòn bẩy đổi lực lấy quãng đường', 'An oar is a lever trading force for distance'),
            items: [
              {
                svg: figParts,
                alt: q('Bên trái là cây dầm ngắn dùng đi gần. Bên phải là mái chèo dài buộc vào cột chèo trên xuồng bằng quai hình số 8 dùng đi xa.',
                  'On the left, a short paddle for short trips. On the right, a long oar tied to a sampan post with a figure-8 loop for longer trips.'),
                text: q('Đi gần dùng cây dầm, đi xa dùng mái chèo buộc vào cột chèo bằng quai hình số 8.',
                  'Short trips use a paddle; longer trips use an oar tied to a post with a figure-8 loop.')
              },
              {
                svg: figFulcrum,
                alt: altFulcrum,
                text: q('Nhìn từ trên xuồng, cây chèo là đòn bẩy: điểm tựa O ở quai, tay đầu trong, nước cản đầu ngoài.',
                  'Seen from on board, the oar is a lever: fulcrum O at the loop, hand inside, water outside.')
              },
              {
                svg: figArms,
                alt: q('Cây chèo nằm ngang quanh điểm tựa O: đoạn trong từ quai tới tay ngắn, đoạn ngoài từ quai tới lưỡi dài hơn hẳn.',
                  'Horizontal oar around fulcrum O: the inner arm from loop to hand is short, while the outer arm to the blade is much longer.'),
                text: q('Đoạn trong từ quai tới tay ngắn hơn hẳn đoạn ngoài từ quai tới lưỡi chèo.',
                  'The inner arm from loop to hand is much shorter than the outer arm from loop to blade.')
              },
              {
                svg: figMoment,
                alt: altMoment,
                text: q('Coi chèo nhẹ, lực vuông góc: lực tay × đoạn trong = lực ở lưỡi × đoạn ngoài.',
                  'For a light oar and perpendicular forces: hand force × inner arm = blade force × outer arm.')
              },
              {
                svg: figTrade,
                alt: q('Cây chèo xoay quanh điểm tựa O: đầu tay vẽ cung cam ngắn, còn lưỡi chèo ở đầu ngoài vẽ cung xanh rất dài.',
                  'An oar pivoting around O: the handle traces a short orange arc while the outer blade sweeps a long blue arc.'),
                text: q('Lực ở lưỡi nhỏ hơn lực tay, bù lại mỗi nhịp lưỡi đi quãng đường dài và nhanh hơn.',
                  'The blade force is smaller than the hand push, yet the blade sweeps farther and faster.')
              }
            ]
          },
          {
            type: 'callout', kind: 'real',
            text: q('Ở Cần Thơ người chèo đứng đẩy hai mái, ở Bến Tre cũ đứng chèo một mái; thuyền thi đấu có đoạn ngoài dài gấp khoảng 3 lần đoạn trong.',
              'In Can Tho rowers stand with two oars and in former Ben Tre with one; racing shells have an outer arm about 3 times the inner arm.')
          },
          {
            type: 'check',
            question: mc('p8mc-c1', 'explain',
              q('Giả sử hai cây chèo dài như nhau. Cây A buộc quai gần tay, cây B buộc gần giữa hơn. Đẩy tay mạnh như nhau, lưỡi cây nào đẩy nước mạnh hơn?',
                'Suppose two oars have the same length. Oar A has its loop near the handle; oar B has it nearer the middle. With equal hand pushes, which blade pushes water harder?'),
              [
                [q('Cây A, vì đoạn ngoài dài hơn nên quạt nước mạnh hơn', 'Oar A, because a longer outer part strikes harder'),
                  q('Đoạn ngoài càng dài thì cùng một lực tay sẽ tạo lực ở đầu lưỡi lớn lên hay nhỏ đi?', 'With the same hand push, does a longer outer arm make the blade force larger or smaller?')],
                [q('Cây B, vì đoạn trong dài hơn còn đoạn ngoài ngắn hơn', 'Oar B, because its inner arm is longer and outer shorter'),
                  q('Cây B có cánh tay đòn phía tay dài hơn và phía lưỡi ngắn hơn nên lực ở lưỡi lớn hơn.', 'Oar B has a longer inner arm and shorter outer arm, so its blade force is larger.'), true],
                [q('Hai cây như nhau, vì tổng chiều dài và lực tay đều bằng nhau', 'Both the same, since total oar length and hand push match'),
                  q('Tổng chiều dài như nhau, nhưng vị trí điểm tựa O đã đổi. Tỉ số hai cánh tay đòn có còn như cũ không?', 'Total length matches, yet fulcrum O moved. Does the ratio of the two lever arms stay the same?')],
                [q('Cây A, vì tay sát quai chèo nên không bị hao lực dọc thân', 'Oar A, because hands close to the loop lose less push'),
                  q('Đặt tay sát điểm tựa giống như đẩy cửa sát bản lề. Tác dụng làm quay lúc đó mạnh lên hay yếu đi?', 'Pushing near the loop is like pushing a door near its hinges. Is the turning effect stronger or weaker?')]
              ],
              q('Cả hai đẩy tay mạnh như nhau. Ở cây B, quai ở gần giữa hơn nên đoạn trong dài hơn và đoạn ngoài ngắn hơn, suy ra lực ở lưỡi của cây B lớn hơn cây A.',
                'Both push equally hard. On oar B the loop sits nearer the middle, making the inner arm longer and the outer arm shorter, so oar B produces a larger blade force than oar A.'),
              {
                svg: figC1,
                alt: q('Hai cây chèo A và B dài bằng nhau có mũi tên lực tay cam như nhau: cây A buộc quai gần tay, cây B buộc quai gần giữa hơn, kèm dấu hỏi đỏ.',
                  'Two equal-length oars A and B with matching orange hand arrows: A has its loop near the hand, B closer to the middle, with a red question mark.')
              })
          },
          {
            type: 'chain',
            title: q('Lưỡi chèo đẩy nước và nhịp đưa chèo về', 'Sweeping water and returning the oar'),
            items: [
              {
                svg: figPushWater,
                alt: altPushWater,
                text: q('Lưỡi quạt nước về phía sau, nước cản và đẩy lại lưỡi về phía trước, nhờ đó xuồng tiến lên.',
                  'The blade sweeps water backward; water resists and pushes the blade forward, moving the sampan ahead.')
              },
              {
                svg: figReturn,
                alt: altReturn,
                text: q('Lúc đưa chèo về trước, người chèo nhấc lưỡi khỏi nước hoặc xoay nghiêng cho lưỡi cắt nước nhẹ nhàng.',
                  'On the return stroke, the rower lifts the blade out of water or turns it edge-on to slice cleanly.')
              }
            ]
          },
          {
            type: 'check',
            question: mc('p8mc-c2', 'explain',
              q('Giả sử lưỡi chèo bị gãy mất, chỉ còn cây cán gỗ tròn. Khi nhúng xuống quạt, tay thấy rất nhẹ nhưng xuồng gần như không tiến. Vì sao?',
                'Suppose the blade breaks off, leaving only a round wooden shaft. Sweeping it through water feels very light, yet the sampan barely moves. Why?'),
              [
                [q('Cây cán ngắn lại nên không còn quay quanh quai chèo ở cột nữa', 'The shorter shaft can no longer turn around the loop on the post'),
                  q('Quai chèo vẫn giữ thân gỗ trên cột. Cây cán có ngừng xoay quanh cột chèo không?', 'The loop still holds the wood on the post. Has the shaft stopped pivoting there?')],
                [q('Cán gỗ tròn nổi quá cao nên không chạm được vào lớp nước mặt', 'A round wooden shaft floats too high to reach the surface water'),
                  q('Đề nói người chèo đã nhúng thẳng cây cán xuống nước để quạt. Nước có tiếp xúc với cán không?', 'The prompt says the rower dipped the shaft straight into water. Does water touch the shaft?')],
                [q('Cán tròn nhỏ trượt qua nước, nước cản ít nên đẩy lại rất yếu', 'The thin shaft slips through water; little drag means weak push'),
                  q('Diện tích chạm nước quá nhỏ nên nước ít cản và đẩy lại rất yếu, tay nhẹ mà xuồng không tiến.', 'The tiny contact area meets little water resistance and weak push back, so rowing feels light but moves nothing.'), true],
                [q('Mất phần lưỡi nặng làm đầu ngoài nhẹ hẳn nên không tạo lực quay', 'Losing the heavy blade leaves the outer end too light to turn'),
                  q('Sức đẩy xuồng đến từ độ nặng của gỗ hay từ lực nước đẩy lại khi chèo quạt nước?', 'Does forward thrust come from heavy wood, or from water pushing back as the oar sweeps?')]
              ],
              q('Cán tròn có bề mặt chạm nước quá hẹp nên dễ trượt qua nước. Vì nước cản rất ít, lực nước đẩy lại cán cũng rất yếu nên tay thấy nhẹ bẫng nhưng xuồng hầu như không tiến.',
                'A round shaft meets very little water, so it slips easily through it. Because water resists so weakly, water pushes back very little, leaving the hands light and the sampan nearly still.'),
              {
                svg: figC2,
                alt: q('Xuồng ba lá có cây chèo bị gãy mất lưỡi chỉ còn đoạn cán tròn nhúng nước, kèm dấu hỏi lớn.',
                  'A sampan whose oar blade has broken off, leaving only the round shaft in water, with a big question mark.')
              })
          },
          {
            type: 'chain',
            title: q('Bản lưỡi rộng, dời quai và giữ quai chắc', 'Wide blade, shifting the loop, and a firm tie'),
            items: [
              {
                svg: figBlade,
                alt: q('Bên trái là cán tròn hẹp trượt qua nước với mũi tên đỏ nhỏ. Bên phải là lưỡi chèo bản rộng đẩy nhiều nước với hai mũi tên xanh đậm.',
                  'Left: a narrow round pole slipping through water with a small red arrow. Right: a wide flat blade driving water back with two bold blue arrows.'),
                text: q('Lưỡi chèo dẹt và to bản gặp lực cản lớn của nước, ít trượt nên đẩy được nhiều nước hơn.',
                  'A flat, wide blade meets strong water resistance, slips less, and pushes far more water.')
              },
              {
                svg: figShift,
                alt: q('Hai cây chèo dài bằng nhau: cây dưới có quai dời sang trái về gần tay cầm hơn, đoạn trong ngắn lại và đoạn ngoài dài ra.',
                  'Two equal oars: the lower one has its loop shifted left closer to the hand, making the inner arm shorter and outer arm longer.'),
                text: q('Dời quai về gần tay làm tay nặng hơn, nhưng đổi lại lưỡi chèo vươn được quãng đường xa hơn.',
                  'Moving the loop closer to the hands makes pushing heavier, yet lets the blade reach a longer sweep.')
              },
              {
                svg: figFirmLoop,
                alt: q('Hình phóng to quai chèo buộc hình số 8 ôm chắc cột chèo và thân chèo, có dấu tích xanh.',
                  'Close-up of a figure-8 rope loop firmly binding the oar shaft to the wooden post, with a green check.'),
                text: q('Quai chèo phải thật chắc: điểm tựa ở cột đứng yên thì lực tay mới truyền gọn ra lưỡi chèo.',
                  'A firm oar loop matters most: a steady fulcrum at the post transfers the hand push cleanly to the blade.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Đòn bẩy nào cũng làm nhẹ tay? Không. Cây chèo có đoạn ngoài dài hơn nên tay nặng hơn lực ở lưỡi, đổi lại lưỡi đi xa hơn.',
              'Does every lever save force? No. With a longer outer arm, the hand pushes harder than the blade, trading force for a longer sweep.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Phần ngoài càng dài thì chèo càng nhẹ tay? Ngược lại. Đoạn ngoài dài ra làm tay phải đẩy nặng hơn để giữ cùng lực ở lưỡi.',
              'Does a longer outer arm make rowing lighter? The opposite. A longer outer arm makes the hands push harder for the same blade force.')
          },
          {
            type: 'callout', kind: 'model',
            text: q('Các phép tính trong bài coi cây chèo nhẹ, các lực vuông góc thân chèo và số đo đều là giả sử.',
              'Calculations here assume a light oar, forces perpendicular to the shaft, and made-up measurements.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Đi xuồng phải mặc áo phao cài khoá và có người lớn biết bơi đi cùng; con không tự chèo xuồng, không đứng đùa trên xuồng.',
              'Always wear a buckled life jacket and go with a swimming adult on a sampan; never row alone or stand and horse around.')
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Bên trái là xuồng ba lá với mái chèo quay quanh điểm tựa O lợi đường đi. Bên phải là lưỡi rộng khi quạt nước và xoay nghiêng khi đưa về.',
            'Left: a sampan whose oar pivots on fulcrum O to gain distance. Right: wide blade for sweeping and edge-on blade for returning.')
        },
        keyPoints: [
          { svg: figFulcrum, alt: altFulcrum, text: q('Nhìn từ trên xuồng, điểm tựa O ở quai, giữa tay và lưỡi.', 'From on board, fulcrum O sits at the loop between hands and blade.') },
          { svg: figMoment, alt: altMoment, text: q('Đoạn trong ngắn hơn nên lực ở lưỡi nhỏ, nhưng lưỡi đi xa.', 'A shorter inner arm gives smaller blade force, but longer blade travel.') },
          { svg: figPushWater, alt: altPushWater, text: q('Lưỡi to quạt nước về sau, nước đẩy lại làm xuồng tiến lên.', 'A wide blade sweeps water back; water pushes back to move the boat.') },
          { svg: figReturn, alt: altReturn, text: q('Đưa chèo về thì nhấc lưỡi lên hoặc xoay nghiêng cho ít cản.', 'On return, lift the blade or turn it edge-on to cut drag.') }
        ],
        links: [
          { lesson: 'p8-lever', note: q('Cây chèo nhìn từ trên xuồng là đòn bẩy có điểm tựa ở cột chèo, tuân theo cân bằng moment lực.', 'Seen from on board, an oar is a lever pivoted at the post, following moment balance.') },
          { lesson: 'p8-pressure', note: q('Bản lưỡi chèo to có diện tích tiếp xúc rộng với nước, nên đẩy được nhiều nước hơn cán tròn nhỏ.', 'A wide blade has a larger surface meeting the water, so it pushes far more water than a narrow shaft.') }
        ]
      },
      practice: {
        questions: [
          mc('p8mc-p1', 'connect',
            q('Nối với bài Đòn bẩy. Nhìn từ trên xuồng vào sơ đồ cây chèo có ba điểm X, Y, Z. Cách gọi nào nêu đúng điểm tựa, chỗ tay tác dụng và chỗ nước cản?',
              'Link to the Lever lesson. Looking from on board at the oar marked X, Y, Z, which choice correctly names the fulcrum, hand force, and water resistance?'),
            [
              [q('Điểm tựa tại Y, tay tác dụng tại X, nước cản tại Z', 'Fulcrum at Y, hand force at X, water drag at Z'),
                q('Cây chèo xoay quanh quai tại cột Y; tay đẩy đầu trong X và nước cản ở lưỡi Z.', 'The oar pivots at loop Y on the post; hands push inner end X and water resists blade Z.'), true],
              [q('Điểm tựa tại Z, tay tác dụng tại X, nước cản tại Y', 'Fulcrum at Z, hand force at X, water drag at Y'),
                q('Nhìn từ trên xuồng, chỗ nào trên thân chèo đứng yên gắn vào cột chèo?', 'Seen from on board, which spot on the oar stays fixed to the post?')],
              [q('Điểm tựa tại X, tay tác dụng tại Y, nước cản tại Z', 'Fulcrum at X, hand force at Y, water drag at Z'),
                q('Điểm X là phần cán cầm trong tay người chèo. Bàn tay có đứng yên làm cột tựa không?', 'Spot X is the handle held in the rower’s hands. Does the handle act as the fixed post?')],
              [q('Điểm tựa tại Y, tay tác dụng tại Z, nước cản tại X', 'Fulcrum at Y, hand force at Z, water drag at X'),
                q('Điểm Z nhúng ngoài mặt nước, còn điểm X nằm trong xuồng. Chỗ nào là bàn tay đẩy?', 'Spot Z sits out in the water while spot X sits inside the sampan. Which end do hands push?')]
            ],
            q('Nhìn từ trên xuồng, cây chèo là đòn bẩy có điểm tựa ở quai chèo trên cột (Y), chỗ tay tác dụng ở đầu trong (X) và chỗ lực cản của nước ở lưỡi chèo đầu ngoài (Z).',
              'Seen from on board, the oar is a lever with its fulcrum at the post loop (Y), the hand force at the inner end (X), and water resistance at the outer blade (Z).'),
            {
              svg: figP1,
              alt: q('Sơ đồ nhìn từ trên xuồng gồm cây chèo gắn lên mạn xuồng với ba chữ cái X ở đầu cán trong, Y ở quai trên cột và Z ở lưỡi chèo ngoài nước.',
                'Top-down sampan oar diagram with three letters: X at the inner handle, Y at the loop on the post, and Z at the outer blade.')
            }),
          mc('p8mc-p2', 'find-error',
            q('Giả sử bạn Khoa nói: “Lúc đưa chèo về phía trước cứ để nguyên lưỡi dựng đứng dưới nước cho tiện, khỏi nhấc.” Bạn Khoa nhầm ở điểm nào?',
              'Suppose Khoa says: “When bringing the oar forward again, just keep the blade upright under water to save lifting.” Where is Khoa wrong?'),
            [
              [q('Lưỡi ngập nước sẽ làm gỗ nặng thêm nên không kéo cán về được', 'An underwater blade makes the wood too heavy to pull back'),
                q('Gỗ chìm trong nước có nặng thêm đột ngột không, hay dòng nước đang chống lại mặt rộng của lưỡi?', 'Does wood suddenly get heavier in water, or is water resisting the wide blade face?')],
              [q('Để nguyên lưỡi dưới nước làm quai chèo ở cột lập tức tuột ra', 'Keeping the blade under water makes the loop slip off at once'),
                q('Quai chèo buộc chặt hình số 8 không tự tuột ngay. Điều gì xảy ra với mặt lưỡi khi quét ngược về mũi?', 'A tight figure-8 loop does not slip off at once. What happens when the wide blade pushes forward?')],
              [q('Bản lưỡi dựng đứng đẩy thêm nước về sau nên xuồng đi càng nhanh', 'An upright blade pushes more water back so the boat speeds up'),
                q('Lúc đưa chèo trở về trước, lưỡi chèo đang đi về phía mũi hay về phía đuôi xuồng?', 'On the return motion, is the blade moving toward the bow or toward the stern?')],
              [q('Bản lưỡi dựng đứng bị nước cản mạnh và đẩy xuồng giật lùi lại', 'An upright blade meets strong water drag and slows the sampan'),
                q('Quét bản rộng về phía mũi sẽ đẩy nước tới trước, làm nước cản mạnh và hãm xuồng lại.', 'Sweeping the wide face forward pushes water ahead, creating strong drag that brakes the sampan.'), true]
            ],
            q('Khi đưa chèo về phía mũi, nếu giữ nguyên mặt rộng dưới nước thì lưỡi sẽ đẩy nước về trước. Nước cản mạnh lại và đẩy xuồng lùi, nên phải nhấc lưỡi khỏi nước hoặc xoay nghiêng.',
              'If the wide face stays upright under water on the return, it pushes water forward. Strong water resistance then brakes or reverses the sampan, so the blade must be lifted or turned edge-on.'),
            {
              svg: figP2,
              alt: q('Xuồng ba lá có lưỡi chèo vẫn giữ bản rộng trong nước khi tay kéo cán về phía đuôi để đưa lưỡi lên mũi, kèm dấu hỏi lớn.',
                'A sampan with the wide blade still flat in water while being brought back toward the bow, with a big question mark.')
            }),
          mc('p8mc-p3', 'what-if',
            q('Giả sử người chèo dời quai ra gần lưỡi hơn một chút, tay vẫn đẩy đi một quãng như cũ để lưỡi tạo cùng lực đẩy nước. Việc chèo thay đổi thế nào?',
              'Suppose the rower shifts the loop slightly closer to the blade, moving the hands through the same distance for the same blade push on water. How does rowing change?'),
            [
              [q('Nhẹ tay hơn, và mỗi nhịp lưỡi còn quạt được quãng xa hơn nữa', 'Lighter on the hands, and each sweep also covers more distance'),
                q('Đòn bẩy có thể vừa giúp nhẹ tay hơn vừa làm đầu kia đi xa hơn cùng lúc không?', 'Can a lever make your hands both feel lighter and move the other end farther at the same time?')],
              [q('Nặng tay hơn, còn mỗi nhịp lưỡi quạt được quãng dài hơn', 'Heavier on the hands, and each sweep covers a longer path'),
                q('Dời quai ra gần lưỡi làm đoạn trong dài ra hay ngắn lại? Còn đoạn ngoài thì sao?', 'Shifting the loop toward the blade makes the inner arm longer or shorter? What about the outer arm?')],
              [q('Nhẹ tay hơn, nhưng mỗi nhịp lưỡi quạt được quãng ngắn hơn', 'Lighter on the hands, yet each sweep covers a shorter path'),
                q('Đoạn trong dài ra giúp nhẹ tay hơn, đổi lại đoạn ngoài ngắn lại nên lưỡi đi quãng ngắn hơn.', 'A longer inner arm eases the hands, while the shorter outer arm sweeps a shorter path.'), true],
              [q('Lực tay và quãng đi của lưỡi đều giữ nguyên như lúc đầu', 'Both the hand push and the blade sweep stay just the same'),
                q('Hai cánh tay đòn đều đã đổi sau khi dời quai. Lực tay và sải lưỡi có giữ nguyên được không?', 'Both lever arms changed after moving the loop. Can hand force and blade sweep stay unchanged?')]
            ],
            q('Dời quai ra gần lưỡi làm đoạn trong dài ra và đoạn ngoài ngắn lại. Nhờ vậy tay đẩy nhẹ hơn cho cùng lực ở lưỡi, nhưng cùng một quãng đi của tay thì lưỡi chỉ quạt được quãng ngắn hơn.',
              'Moving the loop nearer the blade lengthens the inner arm and shortens the outer arm. Hands push more easily for the same blade force, but the same hand travel sweeps a shorter path.'),
            {
              svg: figP3,
              alt: q('Hai cây chèo dài bằng nhau xếp chồng: cây dưới có quai chèo dời sang phải về phía lưỡi theo mũi tên xanh, kèm dấu hỏi đỏ.',
                'Two equal oars stacked: the lower oar has its loop shifted right toward the blade along a blue arrow, with a red question mark.')
            }),
          {
            id: 'p8mc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử cây chèo nhẹ, các lực vuông góc thân chèo. Tay đẩy 90 N cách quai 0,6 m; giữa lưỡi cách quai 1,8 m. Khi chèo quay đều, lưỡi đẩy nước bao nhiêu niutơn?',
              'Suppose a light oar has forces perpendicular to its shaft. Hands push 90 N at 0.6 m from the loop; the blade centre is 1.8 m away. Turning steadily, how many newtons does the blade push?'),
            figure: {
              svg: figP4,
              alt: q('Sơ đồ cây chèo giả sử quanh điểm tựa O: tay đẩy 90 N ở đoạn trong 0,6 m; giữa lưỡi ở đoạn ngoài 1,8 m ghi dấu hỏi N.',
                'Assumed oar diagram around fulcrum O: hands push 90 N on a 0.6 m inner arm; blade centre on a 1.8 m outer arm marked ? N.')
            },
            answer: 30, tolerance: 0, unit: q('N', 'N'),
            commonErrors: [
              { value: 270, feedback: q('Con đã nhân chia ngược hai đoạn rồi. Đoạn ngoài dài hơn đoạn trong thì lực ở lưỡi phải nhỏ hơn hay lớn hơn lực tay?', 'You swapped the two arms. With a longer outer arm, should the blade force be smaller or larger than the hand push?') },
              { value: 90, feedback: q('Hai đầu chỉ có lực bằng nhau khi cách quai bằng nhau. Ở đây hai đoạn có dài bằng nhau không?', 'Both ends have equal force only at equal distances from the loop. Are the two arms equal here?') },
              { value: 54, feedback: q('54 là tích lực tay nhân đoạn trong (moment). Con nhớ chia tiếp cho đoạn ngoài từ quai tới lưỡi nhé.', '54 is the product of hand force and inner arm (the moment). Now divide by the outer arm from loop to blade.') }
            ],
            wrongFeedback: q('Con dùng cân bằng moment quanh quai chèo rồi chia cho khoảng cách từ quai ra tới giữa lưỡi nhé.', 'Use moment balance around the oar loop, then divide by the distance from the loop to the blade centre.'),
            hint: q('Đoạn ngoài dài gấp mấy lần đoạn trong? Vậy lực ở lưỡi nhỏ hơn hay lớn hơn lực tay bấy nhiêu lần?', 'How many times longer is the outer arm than the inner arm? Is the blade force smaller or larger by that factor?'),
            explain: q('Khi chèo quay đều, lực tay × đoạn trong = lực ở lưỡi × đoạn ngoài, nên lực ở lưỡi = 90 · 0,6 : 1,8 = 30 N.',
              'Turning steadily gives hand force × inner arm = blade force × outer arm, so blade force = 90 × 0.6 / 1.8 = 30 N.')
          },
          {
            id: 'p8mc-p5', type: 'order', kind: 'explain',
            prompt: q('Cô lái đang đứng yên, cây chèo còn gác trên xuồng, cô bắt đầu nhịp chèo đầu tiên. Con xếp năm thao tác sau theo đúng thứ tự xảy ra.',
              'The boatwoman stands still with the oar resting on the sampan and begins her first stroke. Put these five actions in the order they happen.'),
            figure: {
              svg: figP5,
              alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên theo hàng ngang.',
                'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows in a row.')
            },
            items: [
              { text: q('Tròng quai chèo giữ cây chèo vào cột chèo', 'Slip the oar loop onto the post to hold the oar') },
              { text: q('Đưa lưỡi chèo ra phía mũi xuồng, lưỡi còn ở trên mặt nước', 'Reach the blade toward the bow while keeping it above water') },
              { text: q('Hạ lưỡi chèo xuống cho bản lưỡi ngập vào nước', 'Drop the blade down so its flat face sinks into the water') },
              { text: q('Đẩy tay cho lưỡi quạt nước về phía đuôi xuồng', 'Push with the hands to sweep the blade toward the stern') },
              { text: q('Nhấc lưỡi chèo khỏi mặt nước khi đã hết tầm tay', 'Lift the blade clear of the water at the end of the reach') }
            ],
            wrongFeedback: q('Con hình dung cây chèo từ lúc còn gác trên xuồng cho tới khi lưỡi rời mặt nước: bước nào phải xong trước thì bước sau mới làm được?', 'Picture the oar from resting on the sampan until the blade leaves water: which action must finish before the next can start?'),
            hint: q('Chưa gài chèo vào cột hay chưa hạ lưỡi xuống nước thì đã quạt nước đẩy xuồng đi được chưa?', 'Before hooking the oar on the post or dipping the blade in, can you sweep water to move the sampan?'),
            explain: q('Cô lái tròng quai vào cột trước, đưa lưỡi trên mặt nước ra phía mũi, hạ lưỡi ngập nước, đẩy tay quạt nước về phía đuôi, rồi nhấc lưỡi khỏi nước khi hết tầm tay.',
              'First hook the loop on the post, reach the blade forward above water, dip it into water, push to sweep water toward the stern, then lift it clear at the end of the reach.')
          },
          mc('p8mc-p6', 'real-world',
            q('Bảng ghi số đo giả sử của bốn cây chèo có lưỡi như nhau. Bà ngoại muốn chọn cây nhẹ tay nhất khi lưỡi phải đẩy nước cùng một lực. Bà nên chọn cây nào?',
              'The table lists assumed measurements for four oars with identical blades. Grandma wants the easiest oar on her hands for the same blade push on water. Which oar should she pick?'),
            [
              [q('Cây A vì đoạn ngoài ngắn nhất bảng nên dễ quạt', 'Oar A because its outer arm is the shortest'),
                q('Đoạn ngoài của A ngắn nhất, nhưng đoạn trong cũng rất ngắn. Con tính xem ngoài gấp mấy lần trong.', 'Oar A has the shortest outer arm, yet a very short inner arm too. Find how many times outer beats inner.')],
              [q('Cây B vì đoạn ngoài chỉ gấp 2,5 lần đoạn trong', 'Oar B because outer is just 2.5 times inner'),
                q('Tỉ số đoạn ngoài trên đoạn trong của cây B nhỏ nhất bảng nên cần lực tay nhỏ nhất.', 'Oar B has the smallest outer-to-inner ratio in the table, so it needs the smallest hand push.'), true],
              [q('Cây C vì đoạn trong nằm tầm giữa trong bốn cây', 'Oar C because its inner arm sits near middle'),
                q('Con so tỉ số đoạn ngoài chia đoạn trong của cây C với các cây còn lại xem cây nào nhỏ nhất.', 'Compare the outer-to-inner ratio of oar C with the other oars to see which is smallest.')],
              [q('Cây D vì tổng cả cây dài nhất nên lợi lực hơn', 'Oar D because the longest oar saves most force'),
                q('Cây dài không tự làm nhẹ tay; con chia đoạn ngoài cho đoạn trong của cây D xem ra mấy lần.', 'A longer oar does not save force by itself; divide D’s outer arm by its inner arm to check.')]
            ],
            q('Với cùng lực ở lưỡi, tỉ số đoạn ngoài chia đoạn trong càng nhỏ thì tay càng nhẹ. Cây A gấp 4 lần, cây B gấp 2,5 lần, cây C gấp 3,5 lần, cây D gấp 4 lần; vậy chọn cây B.',
              'For equal blade force, a smaller outer-to-inner ratio needs less hand push. Ratios are A: 4, B: 2.5, C: 3.5, and D: 4; so Grandma should pick oar B.'),
            {
              svg: figP6,
              alt: q('Bảng bốn cây chèo giả sử gồm đoạn trong và đoạn ngoài theo cm: A 40 và 160; B 70 và 175; C 50 và 175; D 45 và 180.',
                'Table of four assumed oars with inner and outer arms in cm: A 40 and 160; B 70 and 175; C 50 and 175; D 45 and 180.')
            })
        ]
      },
      apply: {
        intro: q('Ba tình huống khi đi xuồng và chọn cách chèo ngoài đời. Mọi số liệu và nhân vật đều là giả sử.',
          'Three real-life sampan and rowing situations. All numbers and characters are made up.'),
        questions: [
          mc('p8mc-a1', 'real-world',
            q('Giả sử cô lái đứng chèo hai mái, chiếc xuồng đang đi thẳng trên rạch lặng. Cô muốn mũi xuồng rẽ sang **trái**. Cô nên chèo thế nào?',
              'Suppose a boatwoman stands rowing with two oars and the sampan moves straight on a calm canal. She wants the bow to turn **left**. How should she row?'),
            [
              [q('Đẩy mái bên phải mạnh hơn mái bên trái để đẩy mạn phải tới trước', 'Push the right oar harder than the left so the right side swings'),
                q('Mạn phải nhận lực đẩy về trước mạnh hơn nên mũi xuồng xoay sang trái.', 'The right side gets a stronger forward push, turning the bow toward the left.'), true],
              [q('Đẩy mái bên trái mạnh hơn mái bên phải để kéo mũi xuồng sang trái', 'Push the left oar harder than the right to pull the bow toward left'),
                q('Con hình dung hai bánh xe lăn: đẩy bánh bên trái mạnh hơn thì đầu xe ngoặt sang bên nào?', 'Picture a two-wheel cart: pushing the left side harder turns the front toward which side?')],
              [q('Đẩy cả hai mái mạnh gấp đôi như nhau để xuồng nhanh chóng đổi hướng', 'Push both oars twice as hard equally so the sampan changes direction'),
                q('Hai bên đều đẩy mạnh như nhau thì lực cân đối hai mạn; mũi xuồng có rẽ sang bên nào không?', 'Pushing both sides equally keeps forces balanced; will the bow turn to either side?')],
              [q('Nhấc hẳn cả hai mái khỏi nước rồi chờ dòng nước lặng tự xoay mũi', 'Lift both oars out of the water and wait for calm water to turn it'),
                q('Rạch đang lặng nước và không có mái nào đẩy. Xuồng sẽ tự rẽ hay chỉ trôi thẳng rồi chậm dần?', 'The canal is calm and neither oar pushes. Will it turn or just glide straight and slow down?')]
            ],
            q('Đẩy mái bên phải mạnh hơn làm nước đẩy mạn phải về trước mạnh hơn mạn trái. Nhờ vậy mạn phải tiến nhanh hơn và làm mũi xuồng xoay rẽ sang trái.',
              'Pushing the right oar harder gives the right side a stronger forward push from the water than the left side, swinging the bow toward the left.'),
            {
              svg: figA1,
              alt: q('Xuồng ba lá có hai mái chèo đối xứng hai bên, mũi xuồng có mũi tên cong chỉ hướng rẽ sang trái và hai dấu hỏi ở hai bên.',
                'A sampan with two symmetrical oars, a curved blue arrow at the bow turning left, and question marks on both sides.')
            }),
          mc('p8mc-a2', 'real-world',
            q('Giả sử gia đình đi xuồng tham quan, trên xuồng ghi chở nhiều nhất 4 khách. Cách nào sau đây giữ an toàn đúng quy tắc?',
              'Suppose your family takes a sightseeing sampan marked for at most 4 passengers. Which action follows safety rules properly?'),
            [
              [q('Đứng dậy đi dọc xuồng chọn góc chụp ảnh cho đẹp', 'Stand up and walk along the sampan for nicer photos'),
                q('Đứng đi lại trên chiếc xuồng nhỏ dễ làm xuồng chao nghiêng và lật úp.', 'Standing and walking in a small sampan easily rocks and tips it over.')],
              [q('Cho thêm hai người nữa xuống xuồng để đi chung chuyến', 'Add two extra riders aboard so everyone goes together'),
                q('Chở quá 4 khách làm xuồng chìm sát mép nước, chỉ gặp sóng nhỏ là nước tràn vào ngay.', 'Exceeding 4 passengers sinks the gunwale close to water, where even a small wave floods in.')],
              [q('Cởi áo phao để dưới chân vì thấy nước rạch khá cạn', 'Take off life jackets since the canal looks shallow'),
                q('Lòng rạch khó đoán chỗ nông sâu và dễ trượt ngã bất ngờ. Áo phao để dưới chân có giúp nổi kịp không?', 'Canal depth is hard to judge and falls happen suddenly. Can a jacket at your feet keep you afloat?')],
              [q('Mặc áo phao cài khoá, ngồi thấp ở giữa và đi đúng số', 'Wear buckled life jackets, sit low, stay within limit'),
                q('Cài khoá áo phao, ngồi thấp cân bằng và chở không quá 4 khách giúp chuyến xuồng an toàn.', 'Buckled life jackets, sitting low in the centre, and keeping within 4 passengers keep the ride safe.'), true]
            ],
            q('Khi đi xuồng, mọi người phải mặc áo phao cài chặt khoá, có người lớn biết bơi đi cùng, ngồi thấp cân giữa xuồng, không đứng đùa và chở đúng giới hạn 4 khách.',
              'On a sampan, everyone must wear a buckled life jacket, go with a swimming adult, sit low and centred, never stand or play around, and stay within the 4-passenger limit.'),
            {
              svg: figA2,
              alt: q('Bốn ô trung tính về đi xuồng tối đa 4 khách: đứng chụp, thêm khách, bỏ áo phao và mặc áo phao đủ 4 người.',
                'Four neutral boxes for a max-4 sampan: stand up, add riders, no jacket, and wear vest within 4 max.')
            }),
          {
            id: 'p8mc-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con hỏi: “Đoạn trong ngắn thì tay phải đẩy nặng, sao người ta không buộc quai ngay giữa cây chèo cho khoẻ?” Con trả lời bạn thế nào?',
              'Your friend asks: “A short inner arm makes your hands push hard, so why not tie the loop right in the middle of the oar to save effort?” How do you reply?'),
            figure: {
              svg: figA3,
              alt: q('Hình vẽ trung tính một cây chèo màu xám với hai ô nét đứt kèm dấu hỏi ở chỗ gần tay cầm và ở giữa thân chèo.',
                'Neutral grey oar with two dashed boxes and question marks near the handle and near the middle of the shaft.')
            },
            points: [
              q('Buộc quai giữa cây thì tay nhẹ hơn, lực tay bằng lực ở lưỡi.', 'Tying the loop in the middle eases the hands, making hand and blade forces equal.'),
              q('Nhưng mỗi nhịp tay đi bao nhiêu thì lưỡi chỉ đi bấy nhiêu, quãng nước ngắn lại.', 'Yet the blade then travels only as far as the hands, making each sweep much shorter.'),
              q('Buộc lệch giúp tay đi quãng ngắn mà lưỡi quạt sải dài và nhanh, xuồng đi xa hơn.', 'An off-centre loop lets a short hand push sweep the blade far and fast for longer trips.')
            ],
            model: q('Buộc quai giữa cây thì nhẹ tay hơn thật, lực tay chỉ bằng lực ở lưỡi. Nhưng khi đó tay đẩy một gang thì lưỡi cũng chỉ đi một gang, mỗi nhịp quạt được ít nước. Buộc lệch để đoạn ngoài dài hơn tuy nặng tay chút, bù lại lưỡi quạt sải dài và nhanh hơn.',
              'Tying the loop in the middle does feel lighter, since hand force matches blade force. But then a short hand push gives only a short blade sweep, pushing less water per stroke. Keeping the outer arm longer feels heavier, yet sweeps the blade farther and faster.'),
            explain: q('Mái chèo là sự đánh đổi giữa lực và quãng đường. Quai ở giữa giúp giảm lực tay nhưng làm ngắn quãng quạt của lưỡi; quai lệch gần tay giúp lưỡi đi xa và nhanh hơn.',
              'An oar trades force for distance. A centred loop eases the hand push but shortens the blade’s sweep; a loop nearer the hands lets the blade move farther and faster.')
          }
        ],
        mission: q('Khi có người lớn ở nhà, con đặt một chậu nước nhỏ trên bàn. Con cầm một chiếc muỗng sạch, nhúng đầu muỗng vào nước rồi quạt ngang bằng mặt rộng của muỗng. Sau đó con xoay muỗng để quạt bằng cạnh mỏng. So xem lần nào tay thấy nặng hơn và nước chạy nhiều hơn, vẽ lại, viết 2 câu giải thích, rồi đổ nước và lau khô bàn khi xong.',
          'With an adult at home, set a small basin of water on a table. Dip a clean spoon into the water and sweep it sideways using the flat face of the spoon. Then turn the spoon and sweep using its thin edge. Compare which feels heavier on your hand and moves more water, draw it, write 2 sentences to explain, then pour the water away and wipe the table dry.')
      },
      review: {
        cards: [
          {
            id: 'p8mc-r1',
            front: q('Nhìn từ trên xuồng, cây chèo là đòn bẩy có điểm tựa, chỗ tay tác dụng và chỗ nước cản ở đâu?', 'Seen from on board, where are the fulcrum, hand force, and water resistance on an oar?'),
            back: q('Điểm tựa O là chỗ quai chèo buộc vào cột chèo; tay đẩy ở đầu trong; lực cản của nước đặt ở lưỡi chèo đầu ngoài.', 'Fulcrum O is the oar loop on the post; hands push at the inner end; water resistance acts on the outer blade.')
          },
          {
            id: 'p8mc-r2',
            front: q('Vì sao lực ở lưỡi chèo nhỏ hơn lực tay đẩy, nhưng người chèo vẫn dùng mái chèo như vậy?', 'Why is the blade force smaller than the hand push, yet rowers still use oars this way?'),
            back: q('Vì đoạn trong ngắn hơn đoạn ngoài nên lực tay × đoạn trong = lực ở lưỡi × đoạn ngoài. Đổi lại, lưỡi quạt quãng đường dài và nhanh hơn tay.', 'Because the inner arm is shorter than the outer arm, hand force × inner arm = blade force × outer arm. In return, the blade sweeps farther and faster.')
          },
          {
            id: 'p8mc-r3',
            front: q('Vì sao lưỡi chèo phải to bản, còn lúc đưa chèo về trước lại nhấc lên hoặc xoay nghiêng?', 'Why must the blade be wide, and why lift or tilt it on the return stroke?'),
            back: q('Bản lưỡi to gặp nước cản nhiều, ít trượt nên đẩy nhiều nước về sau giúp xuồng tiến. Lúc đưa về thì nhấc lên hoặc xoay nghiêng để nước ít cản, khỏi đẩy xuồng lùi.', 'A wide face meets strong water resistance, slips less, and pushes more water back. Lifting or tilting it on return cuts drag so it does not push the sampan backward.')
          },
          {
            id: 'p8mc-r4',
            front: q('Dời quai chèo ra gần lưỡi hơn hay về gần tay hơn sẽ làm đổi việc chèo thế nào?', 'How does moving the oar loop nearer the blade or nearer the hands change rowing?'),
            back: q('Dời quai gần lưỡi: đoạn trong dài ra, tay nhẹ hơn nhưng lưỡi quạt quãng ngắn lại. Dời quai gần tay: tay nặng hơn nhưng mỗi nhịp lưỡi đi xa hơn.', 'Nearer the blade: longer inner arm eases hands, but each sweep is shorter. Nearer the hands: heavier push, but each sweep reaches farther.')
          },
          {
            id: 'p8mc-r5',
            front: q('Cần nhớ quy tắc an toàn nào khi đi xuồng trên sông rạch?', 'What safety rules apply when riding a sampan on rivers or canals?'),
            back: q('Luôn mặc áo phao cài chặt khoá, có người lớn biết bơi đi cùng, ngồi thấp và đúng số người quy định; con không tự chèo xuồng và không đứng đùa trên xuồng.', 'Always wear a buckled life jacket, go with a swimming adult, sit low within the passenger limit; never row alone or stand and horse around.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
