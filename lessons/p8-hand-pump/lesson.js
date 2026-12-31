/* Lesson: p8-hand-pump — Giếng bơm tay: sao phải đổ nước vào thì nước mới lên? /
 * Hand pumps: why must you pour water in before water comes up?
 * Ý chính vật lí (bài mở rộng phần Áp suất chất lỏng và áp suất khí quyển, KHTN 8):
 * (1) Bơm tay đặt trên mặt đất gồm ống dài cắm xuống dưới mặt nước ngầm, van dưới ở chân thân bơm,
 *     piston bọc vòng da (vòng đệm) và van trên đặt trên piston. Cả hai đều là van một chiều chỉ mở khi nước đẩy từ dưới lên;
 * (2) Tay bơm là đòn bẩy có điểm tựa gần thân bơm: ấn tay cầm xuống thì đầu kia nhấc piston đi lên nhẹ tay hơn;
 * (3) Nhịp piston đi lên: van trên đóng nâng phần nước phía trên ra vòi; khoảng dưới piston rộng ra nên áp suất giảm;
 *     áp suất khí quyển ép lên mặt nước giếng đẩy nước lên ống, mở van dưới vào thân bơm;
 * (4) Nhịp piston đi xuống: van dưới đóng giữ nước không tụt về giếng; van trên mở để nước lách lên phía trên piston;
 *     piston không "kéo" nước như kéo dây, mà không khí bên ngoài đẩy nước lên nơi áp suất thấp hơn;
 * (5) Mồi nước: bơm để lâu làm vòng da khô co lại gây hở khí; đổ nước sạch vào miệng bơm giúp vòng da ngấm nước nở ra,
 *     lấp khe cho kín khí. Van dưới rò thì nước tụt dần về giếng nên sáng nào cũng phải mồi lại; luôn mồi bằng nước sạch;
 * (6) Giới hạn: khí quyển chỉ đỡ được cột nước tối đa khoảng 10 m; thực tế bơm hút trên mặt đất dùng tốt trong khoảng 7 m
 *     gần mực nước biển. Sâu hơn phải đặt piston xuống dưới nước để đẩy lên.
 *
 * Nguồn tham khảo (ngày đọc 2026-12-27):
 * - UNICEF và Skat, https://www.ircwash.org/sites/default/files/Baumann-2010-WASH.pdf [trích]:
 *   hai van một chiều; áp suất khí quyển đẩy nước vào chỗ áp suất thấp dưới piston; lí thuyết 10 m, thực tế khoảng 7–8 m;
 *   van dưới rò nên phải mồi lại; nước mồi bẩn làm bẩn giếng.
 * - Đại học Loughborough (WEDC), https://wedc-knowledge.lboro.ac.uk/resources/posters/P046_Suction_pumps.pdf [trích]:
 *   kéo piston làm giảm áp suất; giới hạn khoảng 7 đến 8,5 m ở mực nước biển, lên cao thì ít hơn.
 * - Emergency WASH, https://emergency-wash.org/water/en/technologies/technology/piston-plunger-suction-pump [trích]:
 *   10,34 m theo lí thuyết, khoảng 7 m thực tế; mồi nước để kín khe giữa piston và thân bơm; ống hút phải kín khí.
 * - FAO, https://www.fao.org/4/s1250e/S1250E1e.htm [trích]:
 *   van rò thì lần nào cũng phải mồi; giếng nông là mặt nước cách bơm không quá 7 m.
 * - UNICEF Việt Nam, https://www.unicef.org/vietnam/vi/nhung-cau-chuyen/50-nam-hop-tac-viet-nam-unicef-nhung-ngay-dau-thanh-lap [trích]:
 *   giếng khoan lắp bơm tay đầu tiên chạy ngày 3/7/1982 ở Minh Hải.
 * - Báo Nhân Dân, https://nhandan.vn/dua-nuoc-sach-ve-nong-thon-post445267.html [trích]:
 *   từ 1982 ở Minh Hải, Kiên Giang, Long An, rồi mở rộng.
 * - Kiến thức chung: tay bơm là đòn bẩy, tiếng xì khi hở khí, tay bơm nặng khi có nước, bọt khí do ống hở,
 *   và thử nghiệm bằng bơm tiêm nhựa không kim ở nhà.
 *
 * Quy ước tính toán: mọi số đo, bảng tình huống và nhân vật trong câu hỏi đều là giả sử (ghi rõ trên màn hình).
 * Mức khoảng 7 m là thực tế gần mực nước biển. Không hướng dẫn sửa giếng hay khoan giếng. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-hand-pump/lab'].model.draw;
  var path = D.path, rect = D.rect, poly = D.poly, dot = D.dot, pumpCutaway = D.pumpCutaway;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    ORANGE = '#ea580c', GREY = '#cbd5e1', STEEL = '#64748b', WATER = '#bae6fd',
    WATER_D = '#38bdf8', SURF = '#0284c7', LEATHER = '#92400e', PURPLE = '#7c3aed',
    GROUND = '#d6d3d1', SOIL = '#a8a29e', SOFT = '#f1f5f9';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|km|lít|L|nhịp|phút|giây|Pa|kPa|N|kg)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|m|km|litres|litre|L|strokes|stroke|min|s|Pa|kPa|N|kg)(?![a-z])/g, '$1\u00a0$2');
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
  function crossMark(x, y) {
    return path('M' + (x - 8) + ',' + (y - 8) + ' L' + (x + 8) + ',' + (y + 8) + ' M' + (x + 8) + ',' + (y - 8) + ' L' + (x - 8) + ',' + (y + 8), RED, 4.5, ' stroke-linecap="round"');
  }

  /* ---------- hook figure: pouring clean water into dry hand pump + ? ---------- */
  var figHook = card(
    lab(200, 26, 'đổ gáo nước vào miệng bơm', 'pour water into pump mouth', BLUE) +
    pumpCutaway({ cx: 184, stroke: 'rest', filled: false, barrelTop: 88, barrelBot: 142, groundY: 156, waterY: 176, wellBot: 194, bucket: 'plastic', handleLen: 64 }) +
    /* Small pouring scoop above barrel mouth */
    poly('136,64 166,58 172,72 144,76', '#fde68a', ORANGE, 2) +
    path('M112,68 L138,68', ORANGE, 3.2, ' stroke-linecap="round"') +
    path('M169,72 Q175,78 174,86', WATER_D, 4, ' stroke-linecap="round"') +
    same(76, 122, '?', RED, 36) +
    lab(200, 218, 'nước giếng có lên không?', 'will well water rise?', RED),
    252
  );

  /* ---------- learning part 1: pump parts, one-way valve, upstroke, air push, airtight seal ---------- */
  var figParts = card(
    lab(200, 26, 'cấu tạo bơm tay', 'parts of a hand pump', BLUE) +
    pumpCutaway({ cx: 188, stroke: 'rest', filled: true, barrelTop: 84, barrelBot: 140, groundY: 156, waterY: 176, wellBot: 194, wellW: 120, handleLen: 48 }) +
    lab(62, 86, 'vòi', 'spout', BLUE) +
    lab(62, 152, 'ống hút', 'pipe', INK) +
    lab(342, 86, 'tay bơm', 'handle', INK) +
    lab(336, 152, 'thân bơm', 'barrel', INK) +
    lab(200, 218, 'đòn bẩy nhấc piston', 'lever lifts piston', BLUE),
    252
  );

  var figValves = card(
    lab(200, 26, 'van một chiều', 'one-way valve', BLUE) +
    /* Left: pushed from below -> opens */
    rect(46, 68, 108, 118, '#ffffff', STEEL, 2.2, 8) +
    path('M46,136 H80 M120,136 H154', STEEL, 4) +
    path('M80,136 L114,110', GREEN, 4.5, ' stroke-linecap="round"') +
    dot(80, 136, 3.5, INK) +
    go(100, 178, 100, 144, BLUE, 4.5) +
    go(100, 124, 100, 82, BLUE, 4.5) +
    /* Right: pressed from above -> shuts */
    rect(246, 68, 108, 118, '#ffffff', STEEL, 2.2, 8) +
    path('M246,136 H280 M320,136 H354', STEEL, 4) +
    path('M280,136 H320', RED, 4.5, ' stroke-linecap="round"') +
    dot(280, 136, 3.5, INK) +
    go(300, 82, 300, 126, RED, 4.5) +
    path('M200,62 V190', GREY, 2) +
    lab(100, 218, 'đẩy lên: mở', 'up: open', GREEN) +
    lab(300, 218, 'đè: đóng', 'down: shut', RED),
    252
  );

  var figUpstroke = card(
    lab(200, 26, 'nhịp piston đi lên', 'piston upstroke', BLUE) +
    pumpCutaway({ cx: 186, stroke: 'up', filled: true, spoutFlow: 1, waterArrows: true, airArrows: true, handleArrow: 'down', barrelTop: 84, barrelBot: 140, groundY: 156, waterY: 176, wellBot: 194, handleLen: 64 }) +
    lab(200, 218, 'van trên đóng, van dưới mở', 'top shut, foot valve open', GREEN),
    252
  );

  var figAirPush = card(
    lab(200, 26, 'khí quyển đẩy nước lên', 'air pushes water up', PURPLE) +
    pumpCutaway({ cx: 186, stroke: 'up', filled: true, spoutFlow: 1, waterArrows: true, airArrows: true, barrelTop: 84, barrelBot: 140, groundY: 156, waterY: 176, wellBot: 194, wellW: 196, handleLen: 64 }) +
    lab(200, 218, 'ngoài ép mạnh → đẩy lên', 'outside pushes harder', PURPLE),
    252
  );

  var figSealGap = card(
    lab(100, 26, 'hở khí', 'air leak', RED) +
    lab(300, 26, 'kín khí', 'airtight', GREEN) +
    /* Left: dry shrunken leather ring with air gaps */
    rect(56, 70, 88, 118, '#ffffff', STEEL, 2.5, 4) +
    rect(72, 116, 56, 16, '#94a3b8', LINE, 2, 2) +
    rect(70, 116, 7, 16, LEATHER, null, 0, 1) +
    rect(123, 116, 7, 16, LEATHER, null, 0, 1) +
    go(63, 86, 63, 152, RED, 3.5) +
    go(137, 86, 137, 152, RED, 3.5) +
    /* Right: swollen snug leather ring sealing barrel */
    rect(256, 70, 88, 118, '#ffffff', STEEL, 2.5, 4) +
    rect(258, 132, 84, 54, WATER, null, 0, 0) +
    rect(264, 116, 72, 16, '#94a3b8', LINE, 2, 2) +
    rect(258, 116, 9, 16, LEATHER, null, 0, 1) +
    rect(333, 116, 9, 16, LEATHER, null, 0, 1) +
    go(300, 176, 300, 140, BLUE, 4.5) +
    path('M200,62 V190', GREY, 2) +
    lab(100, 218, 'vòng da khô', 'dry seal', RED) +
    lab(300, 218, 'vòng da khít', 'tight seal', GREEN),
    252
  );

  /* ---------- learning part 2: before downstroke & squeezing water between valves ---------- */
  var figBeforeDown = card(
    lab(200, 26, 'nhấc tay cầm lên', 'lift the handle up', BLUE) +
    pumpCutaway({ cx: 186, stroke: 'rest', filled: true, handleArrow: 'up', barrelTop: 84, barrelBot: 140, groundY: 156, waterY: 176, wellBot: 194, handleLen: 64 }) +
    lab(200, 218, 'piston sắp đi xuống', 'piston about to go down', INK),
    252
  );

  var figSqueeze = card(
    lab(200, 26, 'nước dưới piston bị ép', 'water below gets pressed', BLUE) +
    rect(136, 76, 128, 108, WATER, STEEL, 2.8, 6) +
    /* Piston pressing down from top */
    rect(138, 84, 124, 12, '#94a3b8', LINE, 2, 2) +
    go(200, 58, 200, 80, ORANGE, 4.5) +
    /* Water pressure pushing up toward top valve and down toward foot valve */
    go(200, 134, 200, 104, BLUE, 4.5) +
    go(200, 144, 200, 174, BLUE, 4.5) +
    lab(200, 218, 'ép lên cả hai van', 'presses on both valves', BLUE),
    252
  );

  /* ---------- learning part 3: downstroke, not pulling like a rope, depth limit ---------- */
  var figDownstroke = card(
    lab(200, 26, 'nhịp piston đi xuống', 'piston downstroke', BLUE) +
    pumpCutaway({ cx: 186, stroke: 'down', filled: true, waterArrows: true, handleArrow: 'up', barrelTop: 84, barrelBot: 140, groundY: 156, waterY: 176, wellBot: 194, handleLen: 64 }) +
    lab(200, 218, 'van dưới đóng, van trên mở', 'foot shut, top valve open', GREEN),
    252
  );

  var figNotPull = card(
    lab(100, 26, 'không kéo dây', 'not a rope pull', RED) +
    lab(300, 26, 'khí đẩy lên', 'air pushes up', GREEN) +
    /* Left: bucket on rope with red cross */
    path('M100,68 V126', '#78350f', 3) +
    poly('78,126 122,126 116,166 84,166', '#cbd5e1', LINE, 2.2) +
    rect(82, 134, 36, 28, WATER, null, 0, 0) +
    crossMark(148, 86) +
    /* Right: air pressing down on well water pushing water up tube */
    rect(236, 146, 128, 40, WATER, null, 0, 4) +
    path('M236,146 H364', SURF, 2.6) +
    rect(291, 80, 18, 96, WATER, STEEL, 2.2, 0) +
    go(262, 108, 262, 140, PURPLE, 4) +
    go(338, 108, 338, 140, PURPLE, 4) +
    go(300, 168, 300, 90, BLUE, 4.5) +
    checkMark(360, 86) +
    path('M200,62 V190', GREY, 2) +
    lab(100, 218, 'sai cách hiểu', 'wrong picture', RED) +
    lab(300, 218, 'do chênh áp', 'pressure push', GREEN),
    252
  );

  var figLimit = card(
    lab(100, 26, 'tối đa 10 m', 'max 10 m', BLUE) +
    lab(300, 26, 'thực tế 7 m', 'real ~7 m', GREEN) +
    /* Left: theoretical 10 m column supported by air */
    rect(26, 162, 148, 26, WATER, null, 0, 2) +
    path('M26,162 H174', SURF, 2.5) +
    rect(90, 72, 20, 102, WATER, STEEL, 2.2, 0) +
    go(58, 128, 58, 158, PURPLE, 4) +
    go(142, 128, 142, 158, PURPLE, 4) +
    /* Right: real shallow well <= 7 m with suction pump on ground */
    rect(226, 114, 148, 74, GROUND, null, 0, 4) +
    rect(234, 146, 132, 40, WATER, null, 0, 2) +
    path('M226,114 H374', SOIL, 3) +
    path('M234,146 H366', SURF, 2.5) +
    rect(284, 72, 32, 42, WATER, STEEL, 2.2, 3) +
    rect(294, 114, 12, 62, WATER, STEEL, 2, 0) +
    go(300, 168, 300, 84, BLUE, 4) +
    checkMark(352, 86) +
    path('M200,62 V190', GREY, 2) +
    lab(100, 218, 'khí đỡ được', 'air supports', BLUE) +
    lab(300, 218, 'hút từ trên', 'suction pump', GREEN),
    252
  );

  var figDeepWell = card(
    lab(200, 26, 'giếng sâu hơn 7 m', 'well deeper than 7 m', BLUE) +
    rect(112, 88, 176, 104, GROUND, null, 0, 4) +
    rect(120, 156, 160, 34, WATER, null, 0, 2) +
    path('M112,88 H288', SOIL, 3) +
    path('M120,156 H280', SURF, 2.5) +
    rect(193, 72, 14, 86, WATER, STEEL, 2, 0) +
    rect(182, 154, 36, 30, '#dbeafe', BLUE, 2.2, 3) +
    rect(187, 165, 26, 7, LEATHER, LINE, 1.5, 1) +
    path('M200,68 V165', LINE, 2.6) +
    go(238, 150, 238, 100, BLUE, 4.5) +
    lab(200, 218, 'đặt piston dưới nước', 'piston sits underwater', BLUE),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    pumpCutaway({ cx: 96, stroke: 'up', filled: true, spoutFlow: 1, waterArrows: true, airArrows: true, barrelTop: 34, barrelBot: 94, groundY: 108, waterY: 126, wellBot: 142, wellW: 112, handleLen: 44 }) +
    pumpCutaway({ cx: 296, stroke: 'down', filled: true, waterArrows: true, barrelTop: 34, barrelBot: 94, groundY: 108, waterY: 126, wellBot: 142, wellW: 112, handleLen: 44 }) +
    path('M200,14 V148', GREY, 2) +
    lab(100, 176, 'nhịp đi lên', 'upstroke', BLUE) +
    lab(300, 176, 'nhịp đi xuống', 'downstroke', BLUE) +
    lab(100, 230, 'dưới mở, lên', 'foot open', GREEN) +
    lab(300, 230, 'trên mở, qua', 'top open', GREEN),
    274
  );

  /* ---------- question figures (NO answers leaked!) ---------- */
  var figC1 = card(
    lab(200, 26, 'đổ gáo nước mồi', 'pour priming water', BLUE) +
    pumpCutaway({ cx: 184, stroke: 'rest', filled: false, drySeal: true, barrelTop: 88, barrelBot: 142, groundY: 156, waterY: 176, wellBot: 194, handleLen: 60 }) +
    poly('136,64 166,58 172,72 144,76', '#fde68a', ORANGE, 2) +
    path('M169,72 Q175,78 174,86', WATER_D, 4, ' stroke-linecap="round"') +
    same(84, 122, '?', RED, 36) +
    lab(200, 218, 'gáo nước đã làm gì?', 'what did the water do?', RED),
    252
  );

  var figC2 = card(
    lab(200, 26, 'piston đang đi xuống', 'piston moving down', BLUE) +
    pumpCutaway({ cx: 184, stroke: 'down', filled: true, hideValves: true, handleArrow: 'up', barrelTop: 88, barrelBot: 142, groundY: 156, waterY: 176, wellBot: 194, handleLen: 60 }) +
    go(226, 98, 226, 132, ORANGE, 4.5) +
    same(80, 122, '?', RED, 34) +
    same(338, 122, '?', RED, 34) +
    lab(200, 218, 'hai van và nước thế nào?', 'valves and water?', RED),
    252
  );

  var figP1 = card(
    lab(200, 26, 'tay bơm là đòn bẩy', 'handle as a lever', BLUE) +
    pumpCutaway({ cx: 130, stroke: 'rest', filled: true, handleLen: 124, handleArrow: 'down', barrelTop: 88, barrelBot: 142, groundY: 156, waterY: 176, wellBot: 194, wellW: 112 }) +
    /* Bracket showing long lever arm from pivot to grip */
    path('M164,96 V106 H288 V96', BLUE, 3, ' stroke-linecap="round"') +
    same(348, 122, '?', RED, 36) +
    lab(200, 218, 'sao em nhỏ nhấc nổi?', 'why easy to lift?', RED),
    252
  );

  var figP2 = card(
    lab(200, 26, 'piston kéo dính nước?', 'piston pulls water?', RED) +
    pumpCutaway({ cx: 184, stroke: 'up', filled: true, barrelTop: 88, barrelBot: 142, groundY: 156, waterY: 176, wellBot: 194, handleLen: 60 }) +
    same(82, 124, '?', RED, 36) +
    same(338, 124, '?', RED, 36) +
    lab(200, 218, 'bạn Khoa nhầm ở đâu?', 'where is Khoa wrong?', RED),
    252
  );

  var figP3 = card(
    lab(200, 26, 'van dưới bị kẹt mở', 'foot valve jammed open', RED) +
    pumpCutaway({ cx: 184, stroke: 'down', filled: true, jamBotOpen: true, handleArrow: 'up', barrelTop: 88, barrelBot: 142, groundY: 156, waterY: 176, wellBot: 194, handleLen: 60 }) +
    same(82, 124, '?', RED, 36) +
    same(338, 124, '?', RED, 36) +
    lab(200, 218, 'nước dưới piston đi đâu?', 'where does water go?', RED),
    252
  );

  /* figP4: prints ONLY givens (5, 0.6, 18), NEVER 35, 30, 25, or 23 */
  var figP4 = card(
    lab(200, 26, 'số liệu giả sử', 'assumed numbers', BLUE) +
    rect(14, 64, 178, 120, '#ffffff', '#94a3b8', 2, 10) +
    lab(103, 94, '5 nhịp đầu', 'first 5: air', INK) +
    lab(103, 150, 'chỉ ra khí', 'air only', RED) +
    rect(208, 64, 178, 120, '#ffffff', '#94a3b8', 2, 10) +
    lab(297, 94, 'nhịp sau', 'later', INK) +
    lab(297, 150, '0,6 lít', '0.6 L', BLUE) +
    lab(200, 224, 'xô 18 lít → ? nhịp', '18 L bucket → ? strokes', RED),
    268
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

  /* figP6: neutral table of 4 assumed pumps.
   * Depths (4, 6, 12, 3) have ZERO overlap with p4 numbers (5, 0.6, 18, 35, 30, 25, 23). */
  var P6_ROWS = [
    ['A', 4, 'crack', 'nứt', 'crack', 'damp', 'ẩm', 'damp'],
    ['B', 6, 'tight', 'kín', 'tight', 'damp', 'ẩm', 'damp'],
    ['C', 12, 'tight', 'kín', 'tight', 'damp', 'ẩm', 'damp'],
    ['D', 3, 'tight', 'kín', 'tight', 'dry', 'khô', 'dry']
  ];
  var figP6 = card(
    lab(200, 26, '4 bơm tay (giả sử)', '4 pumps (assumed)', BLUE) +
    lab(104, 76, 'sâu', 'depth', INK) +
    lab(206, 76, 'ống', 'pipe', INK) +
    lab(324, 76, 'vòng da', 'seal', INK) +
    P6_ROWS.map(function (r, i) {
      var y0 = 114 + i * 62;
      return rect(12, y0, 376, 56, '#ffffff', '#94a3b8', 2, 8,
        ' class="trow" data-pump="' + r[0] + '" data-depth="' + r[1] + '" data-pipe="' + r[2] + '" data-seal="' + r[5] + '"') +
        same(34, y0 + 36, r[0], INK, 22) +
        same(104, y0 + 36, r[1] + ' m', BLUE, 22) +
        lab(206, y0 + 23, r[3], r[4], INK) +
        lab(324, y0 + 23, r[6], r[7], INK);
    }).join(''),
    374
  );

  var figA1 = card(
    lab(100, 26, 'buổi tối', 'evening', BLUE) +
    lab(300, 26, 'sáng hôm sau', 'next morning', ORANGE) +
    pumpCutaway({ cx: 96, stroke: 'rest', filled: true, barrelTop: 84, barrelBot: 138, groundY: 154, waterY: 174, wellBot: 190, wellW: 108, handleLen: 42 }) +
    pumpCutaway({ cx: 312, stroke: 'rest', filled: false, barrelTop: 84, barrelBot: 138, groundY: 154, waterY: 174, wellBot: 190, wellW: 104, handleLen: 36 }) +
    same(230, 124, '?', RED, 34) +
    path('M200,62 V190', GREY, 2) +
    lab(100, 218, 'bơm vẫn lên', 'pumps fine', GREEN) +
    lab(300, 218, 'cạn, phải mồi', 'needs priming', RED),
    252
  );

  var figA2 = card(
    lab(200, 26, 'chọn nước nào để mồi?', 'which water to prime?', RED) +
    rect(20, 62, 170, 56, '#ffffff', '#94a3b8', 2, 10) +
    lab(105, 85, 'nước sạch', 'clean water', INK) +
    rect(210, 62, 170, 56, '#ffffff', '#94a3b8', 2, 10) +
    lab(295, 85, 'nước vũng', 'puddle water', INK) +
    rect(20, 130, 170, 56, '#ffffff', '#94a3b8', 2, 10) +
    lab(105, 153, 'nước chậu', 'basin water', INK) +
    rect(210, 130, 170, 56, '#ffffff', '#94a3b8', 2, 10) +
    lab(295, 153, 'nước mương', 'ditch water', INK) +
    lab(200, 218, 'đổ vào miệng bơm?', 'pour into pump?', RED),
    252
  );

  /* figA3: completely neutral drawing for open question (NO green, NO blue arrows, NO answer) */
  var figA3 = card(
    lab(200, 26, 'bơm tay hút nước giếng', 'hand pump on a well', INK) +
    /* Neutral grey/slate silhouette of ground, well water and pump */
    rect(128, 154, 144, 38, GROUND, null, 0, 4) +
    rect(136, 174, 128, 16, GREY, null, 0, 2) +
    path('M128,154 H272', SOIL, 3) +
    rect(193, 136, 14, 52, SOFT, STEEL, 2, 0) +
    rect(176, 82, 48, 54, SOFT, STEEL, 2.4, 4) +
    poly('176,94 148,100 150,108 176,104', SOFT, STEEL, 2) +
    path('M200,74 L276,74', LINE, 4, ' stroke-linecap="round"') +
    dot(228, 74, 4, STEEL, LINE) +
    /* Two neutral dashed question boxes */
    rect(28, 92, 84, 62, SOFT, STEEL, 2, 8, ' stroke-dasharray="5 4"') +
    same(70, 134, '?', RED, 32) +
    rect(288, 92, 84, 62, SOFT, STEEL, 2, 8, ' stroke-dasharray="5 4"') +
    same(330, 134, '?', RED, 32) +
    lab(200, 218, 'không khí đẩy nổi?', 'can air push it?', RED),
    252
  );

  var altUpstroke = q('Hình cắt dọc bơm tay ở nhịp piston đi lên: tay cầm ấn xuống, van trên đóng nâng nước ra vòi, van dưới mở cho nước đi lên, mũi tên không khí ép xuống mặt nước giếng.',
    'Cutaway hand pump on the upstroke: handle pushed down, top valve closed lifting water out the spout, foot valve open letting water enter, air arrows pressing on the well water.');
  var altDownstroke = q('Hình cắt dọc bơm tay ở nhịp piston đi xuống: tay cầm nhấc lên, van dưới đóng giữ nước, van trên mở để nước đi lên phía trên piston.',
    'Cutaway hand pump on the downstroke: handle lifted up, foot valve closed holding water, top valve open letting water move above the piston.');
  var altSealGap = q('Bên trái là vòng da khô co lại có khe hở màu đỏ cho không khí lọt xuống. Bên phải là vòng da khít áp sát thành bơm, giữ kín khí.',
    'On the left, a dry shrunken leather seal with red gaps letting air slip down. On the right, a snug leather seal fitting tightly against the barrel.');
  var altLimit = q('Bên trái là cột nước 10 m tối đa khí quyển đỡ nổi theo lí thuyết. Bên phải là giếng nông không quá 7 m có bơm hút trên mặt đất hoạt động tốt.',
    'On the left, the theoretical 10 m water column air can support. On the right, a shallow well within 7 m where a ground suction pump works.');
  var altDeepWell = q('Giếng sâu hơn 7 m đặt xi-lanh và piston chìm dưới mặt nước để đẩy cột nước đi lên theo ống.',
    'A well deeper than 7 m places its cylinder and piston under water to push the water column upward.');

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
    id: 'p8-hand-pump',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Áp suất chất lỏng và khí quyển. Ấn tay bơm thì điều gì đưa nước từ giếng lên?',
      'An extension of liquid and atmospheric pressure. Push the pump handle—what brings well water up to the spout?'),
    terms: [
      q('áp suất khí quyển', 'atmospheric pressure'),
      q('áp suất chất lỏng', 'liquid pressure'),
      q('van một chiều', 'one-way valve'),
      q('piston', 'piston'),
      q('đòn bẩy', 'lever'),
      q('điểm tựa', 'fulcrum')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Vớ Va Vớ Vẩn', verified: '2026-12-30', title: q('Tự làm mô hình giếng bơm tay ở sân giếng làng', 'Making a model of a village hand-pump well (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=5iznm5B5Yd8' },
      { kind: 'video', lang: 'en', source: 'WEDC Publications', verified: '2026-12-30', title: q('Phần lớn bơm tay chạy thế nào (tiếng Anh)', 'How most types of handpump work'), url: 'https://www.youtube.com/watch?v=abcB13M9gnQ' }
    ],
    steps: {
      hook: {
        scenario: q('Giếng bơm tay ở sân nhà bà ngoại để không mấy tuần không ai dùng. Trưa nay Nam ấn tay bơm lên xuống chục nhịp nhưng vòi vẫn khô rang. Bà mang ra một gáo nước sạch đổ thẳng vào miệng bơm.',
          'The hand pump in Grandma’s yard sat unused for weeks. At noon Nam pumps the handle ten times, yet the spout stays bone dry. Grandma brings a scoop of clean water and pours it straight into the pump mouth.'),
        prompt: q('Sau khi chờ một lát rồi ấn tay bơm tiếp, nước từ dưới giếng có lên vòi không?',
          'After waiting a moment and pumping again, will water from the well come up to the spout?'),
        figure: {
          svg: figHook,
          alt: q('Giếng bơm tay khô đang được đổ một gáo nước sạch vào miệng bơm, dưới vòi có xô trống và dấu hỏi lớn.',
            'A dry hand pump having a scoop of clean water poured into its mouth, with an empty bucket and a big question mark by the spout.')
        },
        options: [
          { text: q('Không, đổ nước từ trên xuống chỉ làm nước tụt ngược xuống giếng', 'No, pouring water in from above only drains it down the well') },
          { text: q('Có, nước từ giếng sẽ lên vòi đều đặn sau vài nhịp bơm', 'Yes, well water will come up steadily after a few strokes') },
          { text: q('Chỉ chảy ra đúng một gáo nước bà vừa đổ vào rồi lại khô', 'Only the one scoop Grandma poured will come out, then it runs dry') }
        ],
        answer: 1,
        reveal: q('Nước từ dưới giếng lên thật, không chỉ là một gáo nước bà đổ vào. Người ta gọi cách đổ ít nước trước khi bơm ấy là **mồi nước**. Lạ thật, sao bơm tay khô lại chịu thua, mà thêm có một gáo nước lại đưa được cả xô nước từ dưới đất lên?',
          'Water from the well really comes up—not just the scoop Grandma poured in. Pouring a little water before pumping is called **priming**. Strange, isn’t it? Why does a dry hand pump fail, while just one scoop lets it bring up whole buckets from underground?')
      },
      explore: {
        intro: q('Hai trò dưới đây dùng chiếc bơm tay giả sử để con đoán lượng nước ra và đọc dấu hiệu hỏng hóc. Con đoán trước rồi hình mới hiện kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'Both games use an assumed hand pump so you can predict water output and read fault clues. Guess first before the picture updates. Only your first guess of each case counts.'),
        widget: 'p8-hand-pump/lab',
        tasks: [
          { id: 'p8hp-t1', auto: true, text: q('Mở Làm thế thì nước ra sao? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What happens to the water? Get 4 cases right on the first guess.') },
          { id: 'p8hp-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell? Get 4 cases right on the first guess.') },
          { id: 'p8hp-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao một khe hở trên ống hay mặt nước tụt quá sâu đều làm bơm tay mất nước?', 'Answer for yourself, then tick: why do both a crack in the pipe and water dropping too deep stop a hand pump?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bên trong bơm tay và nhịp piston đi lên', 'Inside a hand pump and the upstroke'),
            items: [
              {
                svg: figParts,
                alt: q('Bơm tay đặt trên mặt đất với ống hút cắm xuống nước ngầm, thân bơm, vòi bơm, piston bên trong và tay bơm là đòn bẩy.',
                  'A ground-level hand pump with its suction pipe dipping into groundwater, barrel, spout, inner piston and lever handle.'),
                text: q('Ống dài cắm xuống nước ngầm. Tay bơm là đòn bẩy: ấn tay cầm xuống thì đầu kia nhấc piston lên.',
                  'A long pipe dips into groundwater. The handle is a lever: pushing it down lifts the piston up.')
              },
              {
                svg: figValves,
                alt: q('Van một chiều phóng to: bên trái nước đẩy từ dưới làm nắp mở xanh; bên phải nước đè từ trên làm nắp đóng đỏ.',
                  'Close-up of a one-way valve: on the left, upward water lifts the flap open; on the right, downward water presses it shut.'),
                text: q('Van trên và van dưới đều là **van một chiều**: nước đẩy lên thì mở, nước đè xuống thì đóng.',
                  'Both top and foot valves are **one-way valves**: water pushing up opens them, water pressing down shuts them.')
              },
              {
                svg: figUpstroke,
                alt: altUpstroke,
                text: q('Nhịp piston đi lên: van trên đóng để nâng nước ra vòi; khoảng dưới rộng ra nên áp suất giảm.',
                  'Upstroke: the top valve shuts to lift water out the spout; space below widens, so pressure there drops.')
              },
              {
                svg: figAirPush,
                alt: q('Mũi tên tím chỉ áp suất khí quyển ép xuống mặt nước giếng, đẩy dòng nước xanh đi lên ống vào thân bơm.',
                  'Purple arrows show atmospheric pressure on the well surface, driving blue water up the pipe into the barrel.'),
                text: q('Không khí ép lên mặt nước giếng mạnh hơn nên đẩy nước lên ống, mở van dưới vào thân bơm.',
                  'Outside air presses harder on the well water, pushing water up the pipe through the open foot valve.')
              },
              {
                svg: figSealGap,
                alt: altSealGap,
                text: q('Muốn áp suất dưới piston giảm được, vòng da quanh piston phải áp sát thành bơm thật kín khí.',
                  'For pressure below the piston to drop, the leather seal around it must fit airtight against the barrel.')
              }
            ]
          },
          {
            type: 'check',
            question: mc('p8hp-c1', 'explain',
              q('Giả sử bơm để khô đã lâu, bác Tư lắc 20 nhịp chỉ nghe tiếng xì. Đổ gáo nước sạch vào miệng bơm, chờ lát thì bơm lên nước. Gáo nước làm gì?',
                'Suppose a pump sat dry; Uncle Tu pumps 20 strokes and hears only hissing. He pours a scoop of clean water in, waits briefly, then water rises. What did the scoop do?'),
              [
                [q('Thêm đủ nước vào giếng để mặt nước ngầm dâng sát lên mặt đất', 'Adds enough water to raise the well level up to the ground'),
                  q('Một gáo nước nhỏ đổ vào giếng sâu thì mặt nước ngầm dâng thêm được bao nhiêu?', 'How much could one small scoop raise the water level in a whole well?')],
                [q('Làm vòng da ngấm nước nở ra và lấp khe hở quanh piston', 'Wets the leather seal so it swells and fills the piston gap'),
                  q('Vòng da nở ra cùng lớp nước bít kín khe giúp áp suất dưới piston giảm được.', 'The swollen seal and water block air leaks so pressure below the piston can drop.'), true],
                [q('Làm nặng thêm tay bơm để bác Tư ấn piston đi lên dễ hơn', 'Makes the handle heavier so Uncle Tu lifts the piston more easily'),
                  q('Nước đổ vào trong thân bơm, đâu có treo lên tay cầm bên ngoài.', 'The water goes inside the barrel, not onto the outer handle.')],
                [q('Rửa sạch rỉ sét dưới đáy giếng để nước không bị tắc lại', 'Washes rust off the well bottom so water stops getting blocked'),
                  q('Tiếng xì lúc lắc khô phát ra ở đáy giếng hay quanh miệng thân bơm?', 'Did the hissing during dry strokes come from the well bottom or the pump barrel?')]
              ],
              q('Bơm để lâu khiến vòng da khô co lại, tạo khe hở cho không khí lọt xuống. Nước mồi làm vòng da ngấm nước nở ra và lấp khe, giúp thân bơm kín khí để áp suất phía dưới giảm được.',
                'Sitting unused dries and shrinks the leather seal so air leaks past. Priming water swells the leather and fills the gap, making the barrel airtight so pressure below can drop.'),
              {
                svg: figC1,
                alt: q('Bơm tay khô có khe hở quanh vòng da đang được đổ gáo nước mồi vào miệng bơm, kèm dấu hỏi lớn.',
                  'A dry hand pump with gaps around its seal receiving priming water at the top mouth, with a big question mark.')
              })
          },
          {
            type: 'chain',
            title: q('Chuẩn bị cho nhịp piston đi xuống', 'Getting ready for the downstroke'),
            items: [
              {
                svg: figBeforeDown,
                alt: q('Bơm tay đã đầy nước, mũi tên cam chỉ tay cầm sắp nhấc lên để đẩy piston đi xuống.',
                  'A water-filled hand pump with an orange arrow lifting the handle to push the piston down.'),
                text: q('Nhấc tay cầm lên, piston bị đẩy xuống vào phần nước vừa tràn đầy ở dưới thân bơm.',
                  'Lifting the handle pushes the piston down into the water that just filled the lower barrel.')
              },
              {
                svg: figSqueeze,
                alt: q('Khối nước dưới piston bị nén, mũi tên xanh ép lên mặt dưới của piston và ép xuống đáy thân bơm.',
                  'Water below the piston gets squeezed, with blue arrows pressing up toward the piston and down toward the base.'),
                text: q('Phần nước dưới piston bị nén lại, ép lên cả van dưới ở chân bơm lẫn van trên.',
                  'Water beneath the piston is squeezed, pressing on both the foot valve below and the top valve above.')
              }
            ]
          },
          {
            type: 'check',
            question: mc('p8hp-c2', 'predict',
              q('Giả sử con nhìn vào mô hình bơm tay bằng nhựa trong đã đầy nước: piston đang đi xuống. Lúc đó hai van thế nào và nước đi đâu?',
                'Suppose you watch a clear plastic hand-pump model already full of water: the piston is moving down. How are both valves and where does water go?'),
              [
                [q('Cả hai van đều mở, nước vừa lên trên vừa tụt về giếng', 'Both valves open; water goes up and also falls back down'),
                  q('Nước bị ép xuống lên van dưới thì nắp van một chiều ở đó mở hay khép lại?', 'When water presses down on the one-way foot valve, does its flap open or shut?')],
                [q('Cả hai van đều đóng, nước bị kẹt cứng bên dưới piston', 'Both valves stay shut; water gets trapped below the piston'),
                  q('Nước dưới piston đang đẩy từ dưới lên nắp van trên. Van một chiều trên piston có mở không?', 'Water below pushes upward on the top valve flap. Does that one-way valve open?')],
                [q('Van dưới đóng, van trên mở, nước đi lên phía trên piston', 'Foot valve shuts, top valve opens; water moves above the piston'),
                  q('Van dưới chặn nước tụt về giếng, còn van trên mở cho nước lên phía trên piston.', 'The foot valve blocks backflow while the top valve lets water pass above the piston.'), true],
                [q('Van dưới mở, van trên đóng, nước bị đẩy ngược xuống giếng', 'Foot valve opens, top valve shuts; water is pushed down the well'),
                  q('Hai van một chiều chỉ mở khi nước đẩy từ dưới lên. Con kiểm tra lại chiều nước đẩy ở từng van.', 'One-way valves open only when water pushes upward. Recheck which way water pushes each flap.')]
              ],
              q('Khi piston đi xuống, nước ép xuống làm van dưới đóng chặt, không tụt về giếng. Đồng thời nước đẩy từ dưới lên mở van trên, lách lên phía trên piston để chờ nhịp nâng tiếp theo.',
                'On the downstroke, water presses the foot valve shut so nothing falls back. At the same time, it pushes the top valve open from below and passes above the piston for the next lift.'),
              {
                svg: figC2,
                alt: q('Mô hình bơm tay đang có piston đi xuống, hai vị trí van được che bằng ô nét đứt và dấu hỏi lớn hai bên.',
                  'Hand-pump model with the piston moving down, both valve spots hidden by dashed boxes and question marks on both sides.')
              })
          },
          {
            type: 'chain',
            title: q('Không phải kéo nước, và giới hạn độ sâu của bơm hút', 'Air pushes rather than pulls, and the depth limit'),
            items: [
              {
                svg: figDownstroke,
                alt: altDownstroke,
                text: q('Nhịp xuống đưa nước lách qua van trên; nhịp lên tiếp theo lại nâng phần nước ấy ra vòi.',
                  'The downstroke passes water through the top valve; the next upstroke lifts that water out the spout.')
              },
              {
                svg: figNotPull,
                alt: q('Bên trái là sợi dây kéo gàu có dấu gạch đỏ. Bên phải là không khí ép xuống mặt nước đẩy nước lên ống có dấu tích xanh.',
                  'On the left, a rope pulling a bucket with a red cross. On the right, air pressing on water pushing it up a pipe with a green check.'),
                text: q('Piston không kéo nước như kéo dây; không khí bên ngoài đẩy nước lên nơi áp suất thấp hơn.',
                  'The piston never pulls water like a rope; outside air pushes water into the lower-pressure space.')
              },
              {
                svg: figLimit,
                alt: altLimit,
                text: q('Không khí đỡ tối đa chừng 10 m nước; thực tế bơm hút tốt khi sâu khoảng 7 m trở lại.',
                  'Air holds up at most about 10 m of water; in practice suction pumps work well within about 7 m.')
              },
              {
                svg: figDeepWell,
                alt: altDeepWell,
                text: q('Giếng sâu hơn khoảng 7 m thì không hút từ trên được; phải đặt piston xuống dưới nước để đẩy lên.',
                  'For wells deeper than about 7 m, suction fails; the piston must sit under water to push water up.')
              }
            ]
          },
          {
            type: 'callout', kind: 'real',
            text: q('Từ năm 1982, UNICEF cùng Việt Nam làm giếng bơm tay, bắt đầu ở Minh Hải (nay thuộc Cà Mau), Kiên Giang, Long An rồi nhiều tỉnh.',
              'Since 1982, UNICEF and Vietnam built hand-pump wells, starting in Minh Hai (now Ca Mau), Kien Giang and Long An, then many provinces.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Bơm thật khoẻ thì hút được sâu bao nhiêu cũng được? Sai. Khí quyển chỉ đỡ nổi chừng 10 m, thực tế bơm hút tốt khoảng 7 m.',
              'Can a stronger suction pump lift from any depth? No. Air holds at most about 10 m, and in practice about 7 m near sea level.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Hai van cùng mở thì nước ra nhiều hơn? Sai. Hai van phải đóng mở luân phiên; không có van giữ thì nước không từng bước đi lên.',
              'Do two open valves bring up more water? No. The valves must take turns; without a closed valve holding water, it cannot step upward.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Không thò ngón tay vào khe tay bơm và chốt; không trèo nắp hay cúi nhìn xuống giếng; nước bơm trong chưa chắc uống được, hỏi người lớn.',
              'Keep fingers out of the handle and pivot gap; never climb on a well cover or lean over a well; clear pump water may not be safe to drink—ask an adult.')
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Bên trái là nhịp đi lên: van trên đóng, van dưới mở, nước trào ra vòi. Bên phải là nhịp đi xuống: van dưới đóng, van trên mở, nước đi lên qua piston.',
            'On the left, the upstroke: top valve shut, foot valve open, water leaves the spout. On the right, the downstroke: foot valve shut, top valve open, water passes up.')
        },
        keyPoints: [
          { svg: figUpstroke, alt: altUpstroke, text: q('Nhịp lên: van trên đóng nâng nước; khí quyển đẩy nước mở van dưới.', 'Upstroke: top valve shuts to lift water; air pushes water through foot valve.') },
          { svg: figDownstroke, alt: altDownstroke, text: q('Nhịp xuống: van dưới đóng giữ nước; van trên mở cho nước đi lên.', 'Downstroke: foot valve shuts to hold water; top valve lets water pass up.') },
          { svg: figSealGap, alt: altSealGap, text: q('Mồi nước làm vòng da nở ra, bít kín khe hở quanh piston.', 'Priming swells the leather seal to close air gaps around the piston.') },
          { svg: figLimit, alt: altLimit, text: q('Bơm hút tốt tới khoảng 7 m; sâu hơn cần đặt piston dưới nước.', 'Suction pumps work well to about 7 m; deeper wells put pistons below.') }
        ],
        links: [
          { lesson: 'p8-fluid-pressure', note: q('Bơm tay dựa vào áp suất khí quyển ép lên mặt nước giếng để đẩy cột nước đi lên chỗ áp suất thấp.', 'A hand pump relies on atmospheric pressure on the well surface to push water up into lower pressure.') },
          { lesson: 'p8-lever', note: q('Tay bơm là đòn bẩy có điểm tựa gần thân bơm, giúp ấn nhẹ tay cầm mà vẫn nhấc được piston và cột nước.', 'The pump handle is a lever pivoted near the body, letting a modest push lift the piston and water.') }
        ]
      },
      practice: {
        questions: [
          mc('p8hp-p1', 'connect',
            q('Nối với bài Đòn bẩy. Tay bơm rất dài và có điểm tựa nằm sát thân bơm, gần cần piston. Vì sao nhờ đó mà em nhỏ cũng nhấc nổi piston và cột nước?',
              'Link to the Lever lesson. The pump handle is long with its fulcrum close to the barrel and piston rod. Why can even a small child lift the piston and water?'),
            [
              [q('Tay cầm xa điểm tựa hơn piston nên chỉ cần ấn lực nhỏ', 'The grip is farther from the fulcrum so a smaller push suffices'),
                q('Cánh tay đòn phía tay cầm dài hơn nên lực ấn nhỏ vẫn tạo moment đủ lớn.', 'The grip’s longer lever arm creates enough turning moment with a smaller push.'), true],
              [q('Tay bơm dài làm cột nước trong thân bơm bỗng nhẹ hẳn đi', 'A long handle suddenly makes the water column much lighter'),
                q('Đòn bẩy có làm khối lượng nước trong thân bơm giảm xuống chút nào không?', 'Does a lever reduce the mass of the water inside the barrel at all?')],
              [q('Chốt quay gần thân bơm tự sinh thêm lực đẩy từ dưới lên', 'A fulcrum near the barrel generates extra upward push on its own'),
                q('Điểm tựa chỉ là nơi tay bơm xoay quanh; nó có phải động cơ sinh lực không?', 'The fulcrum is just the pivot the handle turns about; can it create force?')],
              [q('Ấn tay cầm xuống luôn nhẹ hơn kéo dây lên dù tay bơm ngắn', 'Pushing a handle down is always lighter than pulling up even if short'),
                q('Thử cầm sát chốt quay để ấn tay bơm xuống xem có còn nhẹ tay không?', 'Try pushing the handle right next to the pivot—does it still feel light?')]
            ],
            q('Tay bơm là đòn bẩy có điểm tựa gần cần piston. Cánh tay đòn phía tay cầm dài hơn nhiều nên lực ấn nhỏ cũng tạo moment đủ nâng piston; đổi lại tay cầm phải đi quãng đường dài hơn.',
              'The handle is a lever pivoted near the piston rod. Its much longer grip arm gives enough moment with a smaller push; in return, the hand moves farther.'),
            {
              svg: figP1,
              alt: q('Bơm tay có điểm tựa nằm sát thân bơm và cánh tay đòn dài ra tới tay cầm bên phải, kèm mũi tên ấn xuống và dấu hỏi.',
                'A hand pump with its pivot right beside the barrel and a long lever arm reaching the right grip, with a downward push arrow and a question mark.')
            }),
          mc('p8hp-p2', 'find-error',
            q('Giả sử bạn Khoa nói: “Khi nhấc piston lên, piston hút dính lấy nước ở dưới rồi kéo lên như kéo gàu.” Bạn Khoa nhầm ở điểm nào?',
              'Suppose Khoa says: “As the piston rises, it grips the water below and pulls it up like a bucket on a rope.” Where is Khoa wrong?'),
            [
              [q('Piston chỉ kéo dính được nước ở nhịp đi xuống chứ không phải đi lên', 'The piston only grips and pulls water on the downstroke, never going up'),
                q('Nhịp đi xuống piston ép xuống nước, làm sao nó kéo nước từ giếng lên được?', 'On the downstroke the piston moves downward; how could it pull well water upward?')],
              [q('Nước tự chảy ngược lên cao nhờ ống hút luôn có khe hở lấy gió', 'Water climbs up on its own because the pipe has air gaps'),
                q('Khe hở cho khí vào ống làm bơm lên nước tốt hơn hay làm bơm mất nước?', 'Do air leaks in the pipe help the pump lift water or stop it?')],
              [q('Vòng da dính chặt vào nước nên giữ cả cột nước treo trên piston', 'The leather seal glues itself to water and suspends the column'),
                q('Nếu nước bị kéo dính bằng vòng da, sao giếng sâu quá 10 m bơm tay lại chịu thua?', 'If the seal glued and pulled water, why would wells deeper than 10 m stop it?')],
              [q('Piston làm giảm áp suất dưới nó, còn không khí ngoài đẩy nước lên', 'The piston lowers pressure below it, and outside air pushes water up'),
                q('Không có sợi dây nào kéo nước; chênh lệch áp suất với khí quyển đẩy nước lên ống.', 'Nothing pulls on the water; the pressure difference with the atmosphere pushes it up.'), true]
            ],
            q('Piston đi lên làm khoảng dưới rộng ra nên áp suất ở đó giảm thấp hơn khí quyển. Không khí bên ngoài ép lên mặt nước giếng và đẩy nước vào thân bơm, chứ piston không kéo nước.',
              'The rising piston widens the space below so its pressure falls below atmospheric pressure. Outside air pressing on the well water pushes water up; the piston does not pull it.'),
            {
              svg: figP2,
              alt: q('Bơm tay có piston ở vị trí đi lên kèm dấu hỏi lớn hai bên, hỏi xem bạn Khoa nói piston kéo dính nước nhầm ở đâu.',
                'A hand pump with the piston raised and question marks on both sides, asking where Khoa’s pulling idea is wrong.')
            }),
          mc('p8hp-p3', 'what-if',
            q('Giả sử van dưới ở chân thân bơm bị kẹt dị vật nên luôn mở, còn van trên vẫn bình thường. Khi piston đi xuống, phần nước dưới piston sẽ đi đâu?',
              'Suppose debris jams the foot valve permanently open while the top valve still works normally. As the piston moves down, where does the water below it go?'),
            [
              [q('Phun trào mạnh ra khỏi vòi ngay lập tức vì không còn gì cản dưới chân bơm', 'Gushes strongly straight out the spout since nothing blocks the pump base'),
                q('Piston đang ấn nước xuống. Lối ở chân bơm đang mở thông thẳng đi đâu?', 'The piston is pushing water down. Where does the open foot valve lead straight to?')],
              [q('Bị đẩy tụt ngược xuống ống về lại giếng thay vì lên hết qua van trên', 'Gets pushed back down the pipe to the well instead of all rising past'),
                q('Van dưới không khép lại nên nước thoát ngược xuống giếng, bơm khó lên nước.', 'With the foot valve stuck open, water escapes back down the well so pumping fails.'), true],
              [q('Đứng yên tại chỗ trong thân bơm vì van trên vẫn đóng kín suốt nhịp', 'Stays still in the barrel because the top valve stays shut throughout'),
                q('Piston đang đi xuống ép vào khối nước, còn chân bơm lại có lỗ mở thông xuống ống.', 'The descending piston presses on the water while the bottom opens straight into the pipe.')],
              [q('Chuyển hết lên phía trên piston nhanh hơn gấp đôi lúc van dưới lành', 'Passes completely above the piston twice as fast as with a good valve'),
                q('Khi chân bơm hở, nước bị đẩy xuống sẽ chọn thoát ngược xuống ống hay dồn hết lên trên?', 'With the foot open, does pushed water escape down the pipe or force its way upward?')]
            ],
            q('Bình thường van dưới đóng kín khi piston đi xuống để chặn nước tụt về giếng. Khi van dưới kẹt mở, piston ép nước tụt ngược xuống ống thay vì dồn hết lên qua van trên.',
              'Normally the foot valve shuts on the downstroke to block backflow. Jammed open, the falling piston pushes water back down the pipe instead of forcing it all above the piston.'),
            {
              svg: figP3,
              alt: q('Bơm tay ở nhịp piston đi xuống nhưng van dưới bị hạt nhỏ chèn kẹt mở, hai bên có dấu hỏi lớn.',
                'Hand pump on the downstroke with a tiny speck jamming the foot valve open, with question marks on both sides.')
            }),
          {
            id: 'p8hp-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử 5 nhịp bơm đầu chỉ đuổi không khí, chưa có nước ra. Các nhịp sau đó mỗi nhịp ra 0,6 lít nước. Muốn hứng đầy xô 18 lít thì phải bơm tất cả mấy nhịp?',
              'Suppose the first 5 strokes only push air out with no water. Each later stroke delivers 0.6 litres of water. To fill an 18 litre bucket, how many strokes in all?'),
            figure: {
              svg: figP4,
              alt: q('Hai thẻ số liệu giả sử: 5 nhịp đầu chỉ ra khí; mỗi nhịp sau ra 0,6 lít; bên dưới hỏi đầy xô 18 lít cần mấy nhịp.',
                'Two cards of assumed data: first 5 strokes air only; each later stroke 0.6 L; below asks how many strokes fill an 18 L bucket.')
            },
            answer: 35, tolerance: 0, unit: q('nhịp', 'strokes'),
            commonErrors: [
              { value: 30, feedback: q('Đó mới là số nhịp có nước chảy ra. Con đã tính thêm mấy nhịp đầu đuổi không khí chưa?', 'That counts only the strokes that give water. Did you include the first air-clearing strokes?') },
              { value: 25, feedback: q('Con lấy số nhịp ra nước trừ đi số nhịp đầu rồi. Tổng số nhịp phải nhiều hơn hay ít hơn số nhịp có nước?', 'You subtracted the first strokes from the water strokes. Should the total be more or fewer than the water strokes?') },
              { value: 23, feedback: q('Con đang cộng số lít của xô với số nhịp đầu. Mỗi nhịp không ra đúng 1 lít nước đâu.', 'You added the bucket litres to the first strokes. Each stroke does not give 1 full litre.') }
            ],
            wrongFeedback: q('Con tính riêng số nhịp cần để hứng đủ xô nước trước, rồi nhớ cộng thêm những nhịp đầu chỉ đuổi không khí.', 'First find how many water-delivering strokes fill the bucket, then remember to add the initial air-clearing strokes.'),
            hint: q('Xô đầy cần bao nhiêu lần lượng nước của một nhịp? Xong rồi con có quên mấy nhịp đầu không?', 'How many single-stroke amounts fill the bucket? Then did you count the first strokes too?'),
            explain: q('Số nhịp có nước ra là 18 : 0,6 = 30 nhịp. Cộng thêm 5 nhịp đầu đuổi không khí, tổng cộng phải bơm 30 + 5 = 35 nhịp.',
              'Water-delivering strokes: 18 / 0.6 = 30 strokes. Adding the 5 initial air-clearing strokes gives 30 + 5 = 35 strokes in all.')
          },
          {
            id: 'p8hp-p5', type: 'order', kind: 'explain',
            prompt: q('Khi bơm tay đã kín khí và đầy nước, xếp năm sự việc xảy ra trong một nhịp ấn tay cầm theo đúng thứ tự.',
              'When a hand pump is airtight and full of water, put these five events of one handle push in the right order.'),
            figure: {
              svg: figP5,
              alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên theo hàng ngang.',
                'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows in a row.')
            },
            items: [
              { text: q('Tay cầm ở đầu ngoài đòn bẩy bị ấn đi xuống', 'The handle at the outer end of the lever is pushed down') },
              { text: q('Đầu trong tay bơm nhấc piston trong thân bơm đi lên', 'The inner lever end lifts the piston upward inside the barrel') },
              { text: q('Khoảng trống dưới piston rộng ra làm áp suất ở đó giảm', 'The space below the piston widens and its pressure drops') },
              { text: q('Không khí ép lên mặt nước giếng đẩy nước dâng theo ống', 'Outside air presses the well surface, pushing water up the pipe') },
              { text: q('Dòng nước đẩy mở van dưới rồi tràn vào thân bơm', 'The rising water pushes the foot valve open and enters the barrel') }
            ],
            wrongFeedback: q('Con lần theo chuỗi nguyên nhân từ chỗ tay ấn xuống cho tới khi nước vào thân bơm: sự việc nào gây ra sự việc ngay sau nó?', 'Trace the chain of cause from the hand pushing down until water enters the barrel: which event triggers the next?'),
            hint: q('Bắt đầu từ chỗ tay con chạm vào, rồi xem chuyển động của piston làm thay đổi gì bên dưới nó.', 'Start where your hand acts, then see what the piston’s motion changes underneath it.'),
            explain: q('Ấn tay cầm xuống làm đòn bẩy nhấc piston đi lên. Khoảng dưới piston rộng ra nên áp suất giảm, khí quyển ép mặt nước giếng đẩy nước lên ống, mở van dưới vào thân bơm.',
              'Pushing the handle down makes the lever lift the piston. Space below widens so pressure drops; outside air presses the well surface, driving water up the pipe through the foot valve.')
          },
          mc('p8hp-p6', 'real-world',
            q('Bảng ghi tình trạng giả sử của bốn bơm tay đặt trên mặt đất (bỏ qua hư hỏng khác). Bơm nào có thể lên nước ngay khi ấn tay bơm?',
              'The table gives assumed conditions for four ground-level hand pumps (ignoring other faults). Which pump can bring water up right away?'),
            [
              [q('Bơm A vì mặt nước nông hơn bơm B nên bơm lên nhẹ hơn', 'Pump A because its water is shallower than B, so pumping is easier'),
                q('Ống của bơm A bị nứt trên mặt đất. Khí ngoài lọt vào ống thì nước có lên được không?', 'Pump A’s pipe is cracked above ground. If air leaks into the pipe, can water rise?')],
              [q('Bơm C vì cả ống lẫn vòng da đều kín khí và còn ẩm tốt', 'Pump C because both its pipe and leather seal are airtight and damp'),
                q('Bơm C kín tốt, nhưng mặt nước sâu 12 m. Không khí đỡ nổi cột nước cao tới mức ấy không?', 'Pump C is well sealed, yet its water is 12 m deep. Can outside air support a column that tall?')],
              [q('Bơm B vì sâu 6 m trong tầm hút, ống kín và vòng da ẩm', 'Pump B because 6 m is within reach, the pipe is tight and seal damp'),
                q('Độ sâu dưới 7 m, ống và vòng da đều kín khí nên bơm lên nước ngay.', 'Under 7 m deep with both pipe and seal airtight, water rises right away.'), true],
              [q('Bơm D vì mặt nước nông nhất, chỉ cách mặt đất đúng 3 m', 'Pump D because its water is the shallowest, sitting only 3 m down'),
                q('Giếng D nông thật, nhưng vòng da đang khô. Nhấc piston lên thì không khí ở trên có lọt xuống không?', 'Well D is shallow, yet its leather seal is dry. When the piston rises, does air slip past it?')]
            ],
            q('Bơm hút trên mặt đất cần đủ ba điều: độ sâu trong khoảng 7 m, ống hút kín và vòng da ẩm kín khí. Bơm A hở ống, bơm C quá sâu (12 m), bơm D khô vòng da; chỉ bơm B đạt cả ba.',
              'A suction hand pump needs all three: depth within about 7 m, a tight pipe and a damp airtight seal. Pump A leaks, C is too deep (12 m), D has a dry seal; only B meets all three.'),
            {
              svg: figP6,
              alt: q('Bảng bốn bơm tay giả sử gồm độ sâu, ống và vòng da: A 4 m nứt ẩm; B 6 m kín ẩm; C 12 m kín ẩm; D 3 m kín khô.',
                'Table of four assumed pumps with depth, pipe and seal: A 4 m crack damp; B 6 m tight damp; C 12 m tight damp; D 3 m tight dry.')
            })
        ]
      },
      apply: {
        intro: q('Ba tình huống với giếng bơm tay ngoài đời. Mọi số liệu và nhân vật đều là giả sử.',
          'Three real-life hand-pump situations. All numbers and names are made up.'),
        questions: [
          mc('p8hp-a1', 'real-world',
            q('Giả sử bơm tay nhà Hà tối nào cũng lên nước tốt, nhưng sáng ra lại phải mồi mới bơm được. Vòng da mới thay còn tốt, ống không nứt. Bộ phận nào đáng nghi nhất?',
              'Suppose Ha’s hand pump works fine every evening, yet needs priming again every morning. The leather seal is new and the pipe has no cracks. Which part is most suspect?'),
            [
              [q('Van dưới đóng không kín khiến nước tụt dần về giếng qua đêm', 'The foot valve fails to seal, letting water drain back overnight'),
                q('Van dưới rò khiến thân bơm cạn dần qua đêm nên sáng hôm sau phải mồi lại.', 'A leaking foot valve lets the barrel empty overnight, requiring priming each morning.'), true],
              [q('Tay bơm quá ngắn nên buổi sáng không đủ sức nhấc cột nước', 'The handle is too short to lift the water column in the morning'),
                q('Chiều dài tay bơm sáng với tối có đổi đâu, mà buổi tối vẫn bơm lên đều đấy thôi.', 'Handle length does not change between night and morning, and it pumped fine at night.')],
              [q('Vòi bơm quá hẹp làm nước buổi tối chảy ngược hết vào thân bơm', 'The narrow spout makes water flow backward into the pump overnight'),
                q('Nước đã ra khỏi vòi không thể leo ngược lại; bộ phận nào có nhiệm vụ giữ nước khỏi tụt xuống ống?', 'Water outside the spout cannot climb back in; which part has the job of stopping water falling down the pipe?')],
              [q('Không khí ban đêm quá lạnh làm áp suất khí quyển mất hẳn đi', 'Cool night air makes atmospheric pressure vanish completely'),
                q('Nếu sáng ra áp suất khí quyển biến mất, sao đổ gáo nước mồi rồi bơm lại lên ngay?', 'If atmospheric pressure vanished by morning, why does priming let it pump right away?')]
            ],
            q('Khi ngừng bơm, van dưới phải khép kín để giữ nước ở lại trong thân bơm. Van dưới rò khiến nước tụt dần về giếng qua đêm, làm vòng da khô đi và sáng nào cũng phải mồi lại.',
              'When resting, the foot valve must shut tight to hold water in the barrel. If it leaks, water drains back overnight, letting the seal dry so priming is needed every morning.'),
            {
              svg: figA1,
              alt: q('Bên trái là buổi tối bơm còn đầy nước. Bên phải là sáng hôm sau thân bơm trống không kèm dấu hỏi lớn.',
                'On the left, evening with a full pump barrel. On the right, next morning with an empty barrel and a big question mark.')
            }),
          mc('p8hp-a2', 'real-world',
            q('Giả sử cần mồi bơm tay ở sân trường, bên cạnh có chai nước sạch để dành, nước vũng, nước rửa tay trong chậu và nước mương. Con chọn thứ nào và vì sao?',
              'Suppose you must prime a schoolyard hand pump, with a bottle of clean water, puddle water, hand-wash basin water and ditch water nearby. Which do you choose and why?'),
            [
              [q('Nước vũng cạnh giếng vì tiện múc mà chỉ dùng để làm ướt miệng bơm', 'Puddle water nearby because it is handy and only wets the pump mouth'),
                q('Nước đổ vào miệng bơm có ở mãi trên miệng không, hay chảy xuống ống và lẫn vào nguồn nước?', 'Does priming water stay at the top mouth, or trickle down into the pipe and well water?')],
              [q('Nước rửa tay trong chậu vì chút xà phòng giúp vòng da trơn và kín khí hơn', 'Basin hand-wash water because the soap makes the leather seal slicker'),
                q('Xà phòng và bụi bẩn từ nước rửa tay chảy xuống giếng sẽ làm nguồn nước sạch hơn hay bẩn đi?', 'Will soap and dirt draining into the well make the well water cleaner or dirtier?')],
              [q('Nước mương vì lấy được nhiều gáo, còn bụi bẩn sẽ tự lắng hết đi', 'Ditch water because plenty is available and dirt settles away itself'),
                q('Vi khuẩn và chất bẩn trong nước mương không thể tự biến mất khi chảy xuống ống giếng.', 'Germs and filth in ditch water do not vanish once they flow down into the well.')],
              [q('Chai nước sạch để dành vì nước mồi chảy xuống ống, lẫn vào nước giếng', 'The saved clean water because priming water mixes into the well below'),
                q('Dùng nước sạch để mồi giúp giữ nguồn nước trong giếng không bị nhiễm bẩn.', 'Priming with clean water keeps the well water below from getting contaminated.'), true]
            ],
            q('Nước mồi đổ vào miệng bơm sẽ chảy xuống thân bơm, qua ống và lẫn vào nước giếng. Vì thế luôn dùng nước sạch để mồi; người ta thường để sẵn một bình nước sạch cạnh giếng.',
              'Priming water poured into the mouth flows down into the pipe and mixes with the well water. Always prime with clean water; people often keep a clean bottle right beside the pump.'),
            {
              svg: figA2,
              alt: q('Bốn ô trung tính ghi nước sạch, nước vũng, nước chậu và nước mương, bên dưới hỏi đổ thứ nào vào miệng bơm.',
                'Four neutral boxes labelled clean water, puddle water, basin water and ditch water, asking below which to pour into the pump.')
            }),
          {
            id: 'p8hp-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con thắc mắc: “Không khí nhẹ tênh thế mà đẩy nổi cột nước cao mấy mét trong bơm tay à?” Con trả lời bạn thế nào?',
              'Your friend asks: “Air is so light—can it really push a column of water several metres high up a hand pump?” How do you reply?'),
            figure: {
              svg: figA3,
              alt: q('Hình vẽ trung tính một giếng bơm tay trên mặt đất với hai ô nét đứt kèm dấu hỏi ở hai bên.',
                'Neutral silhouette of a ground-level hand pump over a well with two dashed boxes and question marks on each side.')
            },
            points: [
              q('Lớp khí quyển quanh Trái Đất rất dày nên ép mạnh lên mặt nước giếng.', 'Earth’s atmosphere is very thick, so it presses hard on the well water.'),
              q('Nhấc piston làm áp suất dưới nó giảm, nên khí quyển bên ngoài đẩy nước lên.', 'Lifting the piston lowers pressure below it, so outside air pushes water up.'),
              q('Không khí đỡ tối đa chừng 10 m nước; thực tế bơm hút tốt trong khoảng 7 m.', 'Air holds at most about 10 m of water; real pumps work well to about 7 m.')
            ],
            model: q('Một ít khí thì nhẹ, nhưng lớp khí quyển trên đầu rất dày nên ép mạnh lên mặt nước giếng. Khi nhấc piston lên, áp suất dưới piston giảm, nên không khí bên ngoài đẩy nước dâng lên ống. Khí quyển đỡ tối đa chừng 10 m nước, thực tế khoảng 7 m đấy.',
              'A bit of air is light, yet the whole atmosphere above us is huge and presses hard on the well water. Lifting the piston lowers pressure below it, so outside air pushes water up the pipe. It can hold up about 10 m of water at most, or about 7 m in practice.'),
            explain: q('Câu trả lời hay nêu rõ khí quyển ép mạnh lên mặt nước giếng, piston làm giảm áp suất phía dưới để khí quyển đẩy nước lên, và nhắc tới giới hạn khoảng 7 m đến 10 m.',
              'A good reply explains that the thick atmosphere presses hard on the well surface, the piston lowers pressure below so air pushes water up, and notes the roughly 7 m to 10 m limit.')
          }
        ],
        mission: q('Cùng người lớn chuẩn bị một bơm tiêm nhựa sạch **không có kim** (hoặc ống hút và cốc nước). Nhúng đầu bơm tiêm vào cốc nước rồi kéo nhẹ piston, xem nước dâng lên. Sau đó đẩy hết nước ra, bịt kín đầu ống bằng ngón tay, kéo piston ra một chút rồi thả tay xem piston chạy về đâu. Con ghi lại và giải thích bằng áp suất không khí.',
          'With an adult, take a clean plastic syringe **with no needle** (or a straw and a cup of water). Dip the tip into water and pull the plunger gently to watch water rise. Next empty it, seal the tip tightly with a finger, pull the plunger back slightly, then let go and see which way it moves. Note what happens and explain it with air pressure.')
      },
      review: {
        cards: [
          {
            id: 'p8hp-r1',
            front: q('Trong bơm tay, cái gì thật sự đẩy nước từ giếng lên thân bơm?', 'In a hand pump, what really pushes water from the well into the barrel?'),
            back: q('Áp suất khí quyển bên ngoài ép lên mặt nước giếng, đẩy nước lên chỗ áp suất thấp hơn dưới piston đang đi lên.', 'Outside atmospheric pressure on the well surface pushes water into the lower pressure below the rising piston.')
          },
          {
            id: 'p8hp-r2',
            front: q('Hai van một chiều trong bơm tay đóng mở thế nào ở nhịp lên và nhịp xuống?', 'How do the two one-way valves open and shut on the upstroke and downstroke?'),
            back: q('Nhịp lên: van trên đóng nâng nước ra vòi, van dưới mở đón nước vào. Nhịp xuống: van dưới đóng giữ nước, van trên mở cho nước đi lên.', 'Upstroke: top valve shuts to lift water out, foot valve opens to take water in. Downstroke: foot valve shuts to hold water, top valve opens to let water pass up.')
          },
          {
            id: 'p8hp-r3',
            front: q('Vì sao bơm tay để lâu phải mồi bằng nước sạch?', 'Why must an unused hand pump be primed with clean water?'),
            back: q('Vòng da khô co lại gây hở khí; nước mồi làm vòng da nở ra và lấp khe cho kín khí. Phải dùng nước sạch vì nước mồi chảy xuống lẫn vào nước giếng.', 'A dry leather seal shrinks and leaks air; priming swells it to seal the gap. Use clean water because priming water drains into the well below.')
          },
          {
            id: 'p8hp-r4',
            front: q('Bơm hút đặt trên mặt đất hút được giếng sâu khoảng mấy mét? Sâu hơn thì sao?', 'About how deep can a ground-level suction pump lift water? What if deeper?'),
            back: q('Không khí chỉ đỡ tối đa chừng 10 m nước; thực tế bơm hút dùng tốt trong khoảng 7 m. Sâu hơn phải đặt piston xuống dưới nước để đẩy lên.', 'Air supports at most about 10 m of water; in practice suction works well within about 7 m. Deeper wells put the piston under water to push up.')
          },
          {
            id: 'p8hp-r5',
            front: q('Cần nhớ quy tắc an toàn nào khi ở gần giếng bơm tay?', 'What safety rules apply around a hand-pump well?'),
            back: q('Không thò ngón tay vào khe tay bơm và chốt quay; không trèo nắp hay cúi nhìn xuống giếng; nước bơm trong chưa chắc uống được, phải hỏi người lớn.', 'Keep fingers out of the handle and pivot gap; never climb on a well cover or lean over a well; clear pump water may not be safe to drink—ask an adult.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
