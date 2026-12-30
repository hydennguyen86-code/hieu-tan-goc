/* Lesson: p8-lift-net — Vó bè: sao một người kéo nổi tấm lưới rộng cả khúc sông? /
 * Lift nets: how can one person raise a net as wide as a stream?
 * Ý chính vật lí (bài mở rộng phần Đòn bẩy và moment lực, KHTN 8):
 * (1) Vó bè là đòn bẩy quay quanh trục trên hai cọc; moment lực M = F · d (N·m);
 * (2) Đối trọng ở phía bờ tạo moment ngược chiều với lưới nên người kéo chỉ lo phần còn lại;
 *     đối trọng chọn hơi nhẹ hơn phía lưới để buông tay thì vó tự chìm; đặt xa trục thì đá nhẹ hơn vẫn đủ;
 * (3) Lưới trong nước có lực đẩy nên nhẹ tay; vừa rời mặt nước, hết lực đẩy và còn nước đọng nên nặng thêm một lúc,
 *     người kéo nhấc chậm cho nước thoát; kéo quá nhanh trong nước cũng nặng vì phải đẩy nước;
 * (4) Tính lực kéo cần, đọc bảng chọn cách treo đá và giữ an toàn quanh cầu vó.
 *
 * Nguồn tham khảo (ngày đọc 2026-12-27):
 * - Khoa học Phổ thông 23/11/2016, https://khoahocphothong.vn/doc-dao-vo-ca-mien-tay-45586.html [trích]:
 *   cây đòn dài 8–10 m, trục trên hai cọc; kéo dây đầu bờ xuống thì đầu sông lên; lưới vuông mỗi cạnh chừng 6 m; vó khá nặng.
 * - Người Lao Động 02/04/2018, https://tuoitre.vn/nld/diem-den/cat-vo-tren-song-mua-nuoc-duc-20180402084957182.htm [trích]:
 *   trục sắt, nguyên tắc đòn bẩy; 5–10 phút cất một lần.
 * - Kiến Thức 28/08/2015, https://kienthuc.net.vn/nho-bong-vo-be-cua-lang-que-viet-nam-post246678.html [trích]:
 *   lưới mỗi cạnh 5–7 m; bàn đạp chân, tay quay.
 * - Du lịch Kerala, https://www.keralatourism.org/kochi/chinese-fishing-nets-kochi [trích]:
 *   cao khoảng 10 m, lưới rộng khoảng 20 m; đá cỡ 30 cm treo dây dài ngắn khác nhau làm đối trọng.
 * - Cheenavala, https://www.cheenavala.org/cheenavala [trích]:
 *   đối trọng hơi nhẹ hơn phần phía trước để hạ được vó.
 * - Wikipedia, https://en.wikipedia.org/wiki/Chinese_fishing_nets [trích]:
 *   khi vó lên, từng cục đá chạm sàn, giữ thăng bằng.
 * - Kiến thức chung: lực đẩy của nước khi lưới chìm và nước còn đọng trong lưới khi vừa rời mặt nước làm nặng thêm một lúc.
 *
 * Quy ước tính toán: các số liệu trong câu hỏi, bảng bốn cách treo đá và tình huống đều là giả sử (ghi rõ trên màn hình);
 * coi cây đòn tự cân bằng quanh trục, mọi lực thẳng đứng khi đòn nằm ngang, bỏ qua ma sát ở trục. Đơn vị: N, m, N·m. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-lift-net/lab'].model.draw;
  var path = D.path, rect = D.rect, poly = D.poly, dot = D.dot,
    water = D.water, bank = D.bank, posts = D.posts, stone = D.stone,
    person = D.person, liftNet = D.liftNet, barrier = D.barrier;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', WATER = '#bae6fd', BAMBOO = '#ca8a04', BAMBOO_DARK = '#854d0e',
    ORANGE = '#ea580c', GREY = '#cbd5e1', STONE = '#64748b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (N·m|cm|m|N|kg|phút)(?![a-zà-ỹ·])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (N·m|cm|m|N|kg|min)(?![a-z·])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: long river arm, shorter bank arm, no counterweight yet + ? ---------- */
  var figHook = card(
    bank(12, 152, 128, 52) +
    water(140, 158, 248, 46) +
    liftNet(144, 102, { bankLen: 80, riverLen: 156, baseY: 202, bankY: 152, ropeDist: 72, netDrop: 18, netW: 36, netH: 20 }) +
    person(42, 147, { armTo: [72, 122] }) +
    go(72, 114, 72, 144, RED, 5) +
    same(42, 58, '?', RED, 40),
    220
  );

  /* ---------- learning part 1: beam structure, moment formula, opposite turns, large river moment ---------- */
  var figBeam = card(
    lab(200, 26, 'đòn 8–10 m, lưới 5–7 m', 'beam 8–10 m, net 5–7 m', BLUE) +
    bank(14, 150, 134, 42) +
    water(148, 156, 238, 36) +
    liftNet(152, 102, { bankLen: 88, riverLen: 154, baseY: 190, bankY: 150, ropeDist: 80, netDrop: 18, netW: 36, netH: 20 }) +
    person(44, 145, { armTo: [72, 120] }) +
    lab(100, 218, 'đầu bờ', 'bank end', RED) +
    lab(300, 218, 'đầu sông', 'river end', BLUE),
    252
  );

  var figMoment = card(
    same(200, 32, 'M = F · d', INK, 24) +
    same(120, 74, 'd', RED, 22) +
    same(180, 74, 'O', INK, 22) +
    same(260, 74, 'd', BLUE, 22) +
    path('M66,92 H174 M66,86 V98 M174,86 V98', RED, 2.5) +
    path('M186,92 H334 M186,86 V98 M334,86 V98', BLUE, 2.5) +
    poly('166,178 180,118 194,178', GREY, INK, 2) +
    path('M48,112 H352', BAMBOO_DARK, 7, ' stroke-linecap="round"') +
    path('M48,112 H352', BAMBOO, 3.5, ' stroke-linecap="round"') +
    dot(180, 112, 5, '#f8fafc', INK) +
    go(66, 118, 66, 174, RED, 5) +
    go(334, 118, 334, 174, BLUE, 5) +
    same(36, 152, 'F', RED, 22) +
    same(364, 152, 'F', BLUE, 22) +
    lab(200, 218, 'lực nhân cánh tay đòn', 'force times lever arm', INK),
    252
  );

  var figOpposite = card(
    bank(14, 150, 134, 42) +
    water(148, 156, 238, 36) +
    liftNet(152, 106, { bankLen: 86, riverLen: 150, tiltDeg: -14, baseY: 190, bankY: 150, ropeDist: 78, netDrop: 14, netW: 32, netH: 18 }) +
    go(44, 90, 44, 140, RED, 5) +
    go(356, 136, 356, 78, GREEN, 5) +
    lab(100, 218, 'kéo bờ xuống', 'pull bank down', RED) +
    lab(300, 218, 'lưới đi lên', 'net lifts up', GREEN),
    252
  );

  var figPedal = card(
    bank(14, 150, 144, 42) +
    water(158, 156, 228, 36) +
    liftNet(156, 102, { bankLen: 90, riverLen: 158, baseY: 190, bankY: 150, ropeDist: 82, netDrop: 16, netW: 44, netH: 22 }) +
    rect(56, 134, 30, 10, '#f59e0b', INK, 2, 3) +
    go(314, 58, 314, 90, RED, 5) +
    lab(200, 218, 'lưới xa trục: moment lớn', 'far net: large moment', RED),
    252
  );

  /* ---------- learning part 2: counterweight, turning rule, arm trade-off ---------- */
  var figCounterweight = card(
    bank(14, 150, 146, 42) +
    water(160, 156, 226, 36) +
    liftNet(164, 96, { bankLen: 100, riverLen: 148, tiltDeg: -6, baseY: 190, bankY: 150, multiStones: true, noRope: true, netDrop: 16, netW: 36, netH: 20 }) +
    go(38, 92, 38, 138, GREEN, 5) +
    lab(200, 218, 'đối trọng treo phía bờ', 'bank-side counterweight', GREEN),
    252
  );

  var figTurnRule = card(
    bank(14, 152, 84, 38) + water(98, 158, 92, 32) +
    liftNet(98, 112, { bankLen: 54, riverLen: 56, tiltDeg: 16, baseY: 188, bankY: 152, stoneDist: 36, stoneSize: 12, noRope: true, netDrop: 10, netW: 18, netH: 14 }) +
    go(178, 82, 178, 126, RED, 5) +
    bank(210, 152, 92, 38) + water(302, 158, 84, 32) +
    liftNet(302, 112, { bankLen: 54, riverLen: 56, tiltDeg: -16, baseY: 188, bankY: 152, stoneDist: 44, stoneSize: 20, noRope: true, netDrop: 10, netW: 18, netH: 14 }) +
    go(222, 82, 222, 126, GREEN, 5) +
    path('M200,14 V192', GREY, 2) +
    lab(100, 218, 'sông thắng', 'river wins', RED) +
    lab(300, 218, 'bờ thắng', 'bank wins', GREEN),
    252
  );

  var figArmTrade = card(
    posts(142, 96, 186) +
    path('M28,96 H174', BAMBOO_DARK, 7, ' stroke-linecap="round"') +
    path('M28,96 H174', BAMBOO, 3.5, ' stroke-linecap="round"') +
    stone(108, 96, 22, 26) +
    dot(142, 96, 4.5, '#f8fafc', INK) +
    posts(342, 96, 186) +
    path('M228,96 H374', BAMBOO_DARK, 7, ' stroke-linecap="round"') +
    path('M228,96 H374', BAMBOO, 3.5, ' stroke-linecap="round"') +
    stone(252, 96, 28, 14) +
    dot(342, 96, 4.5, '#f8fafc', INK) +
    path('M200,14 V192', GREY, 2) +
    lab(100, 218, 'gần: đá to', 'near: heavy', ORANGE) +
    lab(300, 218, 'xa: đá nhỏ', 'far: light', GREEN),
    252
  );

  /* ---------- learning part 3: buoyancy in water, fast pull drag, draining out of water ---------- */
  var figBuoyant = card(
    water(14, 96, 372, 94) +
    path('M200,40 V106', LINE, 2.5) +
    path('M200,106 Q172,108 156,128 M200,106 Q228,108 244,128', BAMBOO_DARK, 3, ' stroke-linecap="round"') +
    '<path d="M156,128 Q200,152 244,128 L200,114 Z" fill="#e2e8f0" fill-opacity="0.7" stroke="' + LINE + '" stroke-width="2"/>' +
    go(162, 182, 162, 152, BLUE, 4) +
    go(200, 184, 200, 154, BLUE, 4) +
    go(238, 182, 238, 152, BLUE, 4) +
    lab(200, 218, 'nước đẩy lưới từ dưới lên', 'water pushes net upward', BLUE),
    252
  );

  var figDrag = card(
    water(14, 114, 176, 76) +
    path('M94,54 V120', LINE, 2.5) +
    '<path d="M56,140 Q94,162 132,140 L94,124 Z" fill="#e2e8f0" fill-opacity="0.7" stroke="' + LINE + '" stroke-width="2"/>' +
    go(156, 126, 156, 92, GREEN, 4) +
    water(210, 114, 176, 76) +
    path('M294,48 V116', LINE, 2.5) +
    '<path d="M256,138 Q294,160 332,138 L294,122 Z" fill="#e2e8f0" fill-opacity="0.7" stroke="' + LINE + '" stroke-width="2"/>' +
    go(358, 136, 358, 62, RED, 6) +
    go(264, 88, 264, 118, BLUE, 4) +
    go(324, 88, 324, 118, BLUE, 4) +
    path('M200,14 V192', GREY, 2) +
    lab(100, 218, 'kéo chậm', 'pull slowly', GREEN) +
    lab(300, 218, 'kéo nhanh', 'pull fast', RED),
    252
  );

  var figDrain = card(
    water(14, 154, 372, 36) +
    path('M186,36 V78', LINE, 2.5) +
    path('M186,78 Q154,80 134,104 M186,78 Q218,80 238,104', BAMBOO_DARK, 3, ' stroke-linecap="round"') +
    '<path d="M134,104 Q186,134 238,104 L186,88 Z" fill="#60a5fa" fill-opacity="0.85" stroke="' + LINE + '" stroke-width="2"/>' +
    dot(166, 132, 3.5, SURF) + dot(186, 138, 4, SURF) + dot(206, 132, 3.5, SURF) +
    dot(176, 146, 3, SURF) + dot(196, 148, 3, SURF) +
    go(286, 126, 286, 78, GREEN, 5) +
    lab(200, 218, 'nhấc chậm cho nước thoát', 'lift slowly to drain', BLUE),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    bank(12, 118, 86, 34) + water(98, 122, 92, 30) +
    liftNet(98, 82, { bankLen: 56, riverLen: 64, baseY: 150, bankY: 118, stoneDist: 38, stoneSize: 14, ropeDist: 52, netDrop: 12, netW: 20, netH: 14 }) +
    water(210, 122, 178, 30) +
    path('M268,40 V74', LINE, 2.2) +
    '<path d="M236,92 Q268,114 300,92 L268,78 Z" fill="#60a5fa" fill-opacity="0.85" stroke="' + LINE + '" stroke-width="2"/>' +
    dot(268, 114, 3, SURF) +
    rect(326, 48, 42, 54, '#f97316', INK, 2, 8) +
    rect(338, 48, 18, 14, '#f8fafc', INK, 2, 0) +
    path('M326,76 H368 M326,88 H368', INK, 2.5) +
    path('M200,14 V154', GREY, 2) +
    lab(100, 180, 'cân moment', 'match moment', BLUE) +
    lab(300, 180, 'đá đối trọng', 'counterweight', GREEN) +
    lab(100, 232, 'nhấc chậm', 'lift slowly', BLUE) +
    lab(300, 232, 'áo phao, xa', 'vest, stand far', ORANGE),
    274
  );

  /* ---------- question figures (NO answers leaked!) ---------- */
  var figC1 = card(
    bank(12, 150, 88, 40) + water(100, 156, 90, 34) +
    liftNet(100, 102, { bankLen: 62, riverLen: 62, baseY: 188, bankY: 150, ropeDist: 56, netDrop: 14, netW: 20, netH: 14 }) +
    person(28, 145, { shirt: BLUE }) + person(48, 145, { shirt: ORANGE }) +
    bank(210, 150, 92, 40) + water(302, 156, 86, 34) +
    liftNet(302, 102, { bankLen: 64, riverLen: 60, baseY: 188, bankY: 150, stoneDist: 38, stoneSize: 16, ropeDist: 58, netDrop: 14, netW: 20, netH: 14 }) +
    person(232, 145, { shirt: BLUE }) +
    same(356, 52, '?', RED, 34) +
    path('M200,14 V192', GREY, 2) +
    lab(100, 218, 'hôm qua: 2', 'yesterday: 2', RED) +
    lab(300, 218, 'hôm nay: 1', 'today: 1', BLUE),
    252
  );

  var figC2 = card(
    bank(14, 150, 140, 40) +
    water(154, 156, 232, 34) +
    liftNet(154, 102, { bankLen: 92, riverLen: 150, baseY: 188, bankY: 150, noRope: true, netDrop: 16, netW: 36, netH: 20 }) +
    rect(72, 116, 36, 28, '#f8fafc', '#64748b', 2, 6, ' stroke-dasharray="5 4"') +
    same(90, 56, '?', RED, 36) +
    lab(200, 218, 'chọn khối đá nào?', 'which stone setup?', RED),
    252
  );

  /* figP1: connect question — exact scale 96 px/m from O at x = 352 */
  var figP1 = card(
    lab(200, 26, 'cùng kéo 80 N thẳng xuống', 'same 80 N vertical pull', INK) +
    same(108, 82, '?', RED, 30) +
    same(352, 82, 'O', INK, 22) +
    posts(352, 108, 174) +
    path('M40,108 H372', BAMBOO_DARK, 7, ' stroke-linecap="round"') +
    path('M40,108 H372', BAMBOO, 3.5, ' stroke-linecap="round"') +
    dot(352, 108, 5, '#f8fafc', INK) +
    '<g class="pullpos" data-d="3" data-x="64">' + dot(64, 108, 4.5, BLUE, INK) + go(64, 114, 64, 158, BLUE, 5) + '</g>' +
    '<g class="pullpos" data-d="2" data-x="160">' + dot(160, 108, 4.5, BLUE, INK) + go(160, 114, 160, 158, BLUE, 5) + '</g>' +
    '<g class="pullpos" data-d="1" data-x="256">' + dot(256, 108, 4.5, BLUE, INK) + go(256, 114, 256, 158, BLUE, 5) + '</g>' +
    '<g class="pullpos" data-d="0.5" data-x="304">' + dot(304, 108, 4.5, BLUE, INK) + go(304, 114, 304, 158, BLUE, 5) + '</g>' +
    path('M304,162 V196', '#94a3b8', 2, ' stroke-dasharray="4 4"') +
    same(64, 188, '3 m', BLUE, 22) +
    same(160, 188, '2 m', BLUE, 22) +
    same(256, 188, '1 m', BLUE, 22) +
    lab(304, 218, '0,5 m', '0.5 m', BLUE),
    252
  );

  var figP2 = card(
    same(96, 48, '400 N ?', RED, 22) +
    same(324, 48, '400 N', BLUE, 22) +
    bank(14, 152, 162, 38) +
    water(176, 158, 210, 32) +
    liftNet(176, 108, { bankLen: 92, riverLen: 148, baseY: 188, bankY: 152, stoneDist: 78, stoneSize: 18, noRope: true, netDrop: 14, netW: 32, netH: 18 }) +
    lab(200, 218, 'đá có phải nặng 400 N?', 'must stone weigh 400 N?', RED),
    252
  );

  var figP3 = card(
    water(14, 106, 176, 84) +
    path('M100,48 V118', LINE, 2.5) +
    '<path d="M62,138 Q100,160 138,138 L100,122 Z" fill="#e2e8f0" fill-opacity="0.7" stroke="' + LINE + '" stroke-width="2"/>' +
    water(210, 148, 176, 42) +
    path('M286,44 V82', LINE, 2.5) +
    '<path d="M248,102 Q286,126 324,102 L286,88 Z" fill="#60a5fa" fill-opacity="0.85" stroke="' + LINE + '" stroke-width="2"/>' +
    dot(274, 126, 3, SURF) + dot(286, 132, 3.5, SURF) + dot(298, 126, 3, SURF) +
    same(356, 62, '?', RED, 34) +
    path('M200,14 V192', GREY, 2) +
    lab(100, 218, 'còn chìm', 'submerged', BLUE) +
    lab(300, 218, 'vừa lên', 'just lifted', RED),
    252
  );

  /* figP4: exact scale 36 px/m from O at x = 176; prints ONLY given values, never answer/intermediates */
  var figP4 = card(
    same(68, 32, '3 m', RED, 22) +
    same(140, 32, '2 m', ORANGE, 22) +
    same(266, 32, '5 m', BLUE, 22) +
    path('M68,54 H176 M68,48 V60 M176,48 V60', RED, 2.5) +
    path('M104,74 H176 M104,68 V80 M176,68 V80', ORANGE, 2.5) +
    path('M176,64 H356 M176,58 V70 M356,58 V70', BLUE, 2.5) +
    poly('162,158 176,108 190,158', GREY, INK, 2) +
    path('M56,102 H368', BAMBOO_DARK, 7, ' stroke-linecap="round"') +
    path('M56,102 H368', BAMBOO, 3.5, ' stroke-linecap="round"') +
    dot(176, 102, 5, '#f8fafc', INK) +
    go(68, 108, 68, 158, RED, 5) +
    stone(104, 102, 28, 22, { fill: STONE }) +
    go(356, 108, 356, 158, BLUE, 5) +
    same(48, 190, '? N', RED, 22) +
    same(132, 190, '600 N', ORANGE, 22) +
    same(348, 190, '300 N', BLUE, 22) +
    lab(200, 224, 'giữ đòn ngang: mấy N?', 'hold level: how many N?', RED),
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

  /* figP6: neutral table of four made-up stone setups; every row uses identical styling */
  var P6_ROWS = [
    ['A', 300, '2', '2'],
    ['B', 650, '2', '2'],
    ['C', 900, '2', '2'],
    ['D', 700, '1,5', '1.5']
  ];
  var figP6 = card(
    lab(200, 26, '4 cách treo đá (giả sử)', '4 stone setups (assumed)', BLUE) +
    same(162, 88, 'F (N)', INK, 22) +
    same(298, 88, 'd (m)', INK, 22) +
    P6_ROWS.map(function (r, i) {
      var y0 = 112 + i * 60;
      var dCell = r[2] === r[3]
        ? same(298, y0 + 35, r[2], BLUE, 22)
        : lab(298, y0 + 21, r[2], r[3], BLUE);
      return rect(12, y0, 376, 54, '#ffffff', '#94a3b8', 2, 8,
        ' class="trow" data-setup="' + r[0] + '" data-f="' + r[1] + '" data-d="' + r[3] + '"') +
        same(46, y0 + 35, r[0], INK, 22) +
        same(162, y0 + 35, String(r[1]), BLUE, 22) +
        dCell;
    }).join(''),
    360
  );

  var figA1 = card(
    rect(14, 182, 372, 10, '#cbd5e1', LINE, 1.5, 3) +
    barrier(112, 128, { shortL: 44, longL: 192, tiltDeg: -10 }) +
    person(162, 182, { shirt: BLUE, armTo: [174, 122] }) +
    same(220, 72, '4 m', BLUE, 22) +
    same(354, 72, '?', RED, 36) +
    lab(200, 218, 'vì sao nâng được 1 tay?', 'why one-hand lift?', BLUE),
    252
  );

  var figA2 = card(
    bank(12, 150, 140, 40) +
    water(152, 156, 236, 34) +
    liftNet(152, 102, { bankLen: 82, riverLen: 142, baseY: 188, bankY: 150, stoneDist: 44, stoneSize: 16, ropeDist: 76, netDrop: 16, netW: 32, netH: 18 }) +
    person(30, 145, { shirt: ORANGE }) +
    same(356, 62, '?', RED, 36) +
    lab(200, 218, 'xem cất vó: đứng ở đâu?', 'watching: where to stand?', RED),
    252
  );

  var figA3 = card(
    bank(12, 150, 142, 40) +
    water(154, 156, 234, 34) +
    liftNet(154, 104, { bankLen: 84, riverLen: 138, tiltDeg: 0, baseY: 188, bankY: 150, stoneDist: 62, stoneRope: 8, stoneSize: 32, noRope: true, netDrop: 14, netW: 30, netH: 18 }) +
    same(354, 62, '?', RED, 36) +
    lab(200, 218, 'đá càng nặng càng tốt?', 'heavier stone always good?', RED),
    252
  );

  var altMoment = q('Thanh đòn bẩy nằm ngang trên trục O, hai đầu có lực F hướng xuống và cánh tay đòn d tới trục, phía trên ghi M = F · d.',
    'A level lever beam on axle O with downward forces F and lever arms d on both sides, labelled M = F · d above.');
  var altCounter = q('Chiếc vó bè có các cục đá đối trọng treo bằng dây ở phía bờ, mũi tên xanh kéo đầu bờ xuống.',
    'A lift net with counterweight stones hanging on ropes at the bank end and a green downward arrow.');
  var altDrain = q('Tùng lưới vừa nhô khỏi mặt nước có nước xanh bên trong đang nhỏ giọt xuống sông, mũi tên xanh chỉ lên.',
    'A lift-net pocket just above the river surface with water inside dripping down and a green upward arrow.');
  var altBeam = q('Chiếc vó bè có cây đòn dài 8 đến 10 m gác trên trục ở hai cọc: đầu bờ buộc dây kéo, đầu sông treo tấm lưới rộng 5 đến 7 m.',
    'A lift net with an 8 to 10 m beam pivoting on two posts: pull rope at the bank end and a 5 to 7 m square net at the river end.');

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
    id: 'p8-lift-net',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng phần Đòn bẩy và moment lực. Sao một người kéo nổi tấm lưới vó bè rộng cả khúc sông?',
      'An extension of Levers and moment of a force. How can one person raise a lift net as wide as a stream?'),
    terms: [
      q('vó bè (vó cất)', 'lift net'),
      q('trục quay', 'axis of rotation'),
      q('cánh tay đòn', 'lever arm'),
      q('moment lực', 'moment of a force'),
      q('đối trọng', 'counterweight')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Quê hương tôi Official', verified: '2026-12-30', title: q('Đẩy côn và cất vó bắt cá mùa nước nổi', 'Fishing with drag bars and lift nets in flood season (Vietnamese)'), url: 'https://www.youtube.com/watch?v=_7kvV_XxlcY' },
      { kind: 'video', lang: 'en', source: 'WildFilmsIndia', verified: '2026-12-27', title: q('Vó lớn ở Kochi hoạt động thế nào (tiếng Anh)', 'How Chinese fishing nets work'), url: 'https://www.youtube.com/watch?v=Ho5FAymktkw' }
    ],
    steps: {
      hook: {
        scenario: q('Ở nhiều sông rạch nước ta, chiếc vó bè có tấm lưới vuông mỗi cạnh 5 đến 7 m buộc vào bốn gọng tre, treo ở đầu ngoài sông của cây đòn dài 8 đến 10 m gác trên trục ở hai cọc. Cứ 5 đến 10 phút, người trên bờ kéo dây ở đầu bờ ngắn hơn để cất vó.',
          'On many rivers and canals, a lift net hangs a 5 to 7 m square net from four bamboo poles at the river end of an 8 to 10 m beam pivoting on two posts. Every 5 to 10 minutes, a fisher pulls the rope at the shorter bank end.'),
        prompt: q('Nếu chỉ có cây đòn không có gì treo thêm, muốn nhấc đầu lưới xa trục hơn ấy lên, lực kéo ở đầu bờ ngắn hơn so với sức nặng của lưới thì sao?',
          'With just a bare beam and nothing else hung on it, how does the pull needed at the shorter bank end compare with the net’s downward load?'),
        figure: {
          svg: figHook,
          alt: q('Chiếc vó bè trên hai cọc ở mép sông: đầu ngoài sông dài hơn treo tấm lưới, đầu trong bờ ngắn hơn có người cầm dây kéo xuống kèm dấu hỏi.',
            'A lift net on two riverbank posts: the longer river arm holds the square net, while a fisher pulls a rope down at the shorter bank end beside a question mark.')
        },
        options: [
          { text: q('Nhỏ hơn sức nặng của lưới, vì dùng đòn bẩy luôn nhẹ tay hơn', 'Smaller than the net’s load, since levers always make lifting lighter') },
          { text: q('Lớn hơn sức nặng của lưới, vì đầu lưới nằm xa trục quay hơn', 'Larger than the net’s load, since the net sits farther from the axle') },
          { text: q('Đúng bằng sức nặng của lưới, không phụ thuộc độ dài hai đầu', 'Exactly equal to the net’s load, whatever the two arm lengths are') }
        ],
        answer: 1,
        reveal: q('Phải kéo mạnh hơn cả sức nặng của lưới. Vì đầu lưới ở xa trục quay hơn đầu dây, đòn bẩy này không tự làm nhẹ tay. Vậy ngoài đời, người ta làm cách nào để một người vẫn kéo nổi tấm lưới rộng cả khúc sông?',
          'You actually have to pull harder than the net’s load. Because the net hangs farther from the axle than the rope, this bare lever does not save force by itself. So how can one person raise such a wide net?')
      },
      explore: {
        intro: q('Hai trò dưới đây giúp con đoán lực kéo và đọc dấu hiệu trên vó bè. Mọi ca đều là mô hình giả sử. Con đoán trước rồi hình mới đổi. Mỗi câu chỉ tính lần đoán đầu.',
          'Both games let you predict pull force and read clues on a lift net. Every case is a made-up model. Guess first before the picture updates. Only your first guess of each case counts.'),
        widget: 'p8-lift-net/lab',
        tasks: [
          { id: 'p8lf-t1', auto: true, text: q('Mở Kéo nặng hơn hay nhẹ hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Harder or easier to pull? Get 4 cases right on the first guess.') },
          { id: 'p8lf-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell? Get 4 cases right on the first guess.') },
          { id: 'p8lf-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trên cùng một chiếc vó bè, dời dây kéo hay khối đá ra xa trục hơn làm lực kéo đổi thế nào?', 'Answer for yourself, then tick: on the same lift net, how does moving the rope or stone farther from the axle change the pull needed?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vó bè hoạt động như đòn bẩy ra sao?', 'How does a lift net work as a lever?'),
            items: [
              {
                svg: figBeam,
                alt: altBeam,
                text: q('Cây đòn dài 8–10 m gác trên trục ở hai cọc: đầu sông treo lưới, đầu bờ buộc dây kéo.',
                  'An 8–10 m beam pivots on two posts: the river end holds the net, the bank end holds the rope.')
              },
              {
                svg: figMoment,
                alt: altMoment,
                text: q('Moment lực M = F · d (N·m) bằng lực nhân khoảng cách từ trục tới đường tác dụng của lực.',
                  'Moment M = F · d (N·m) equals force times the distance from the axle to the line of force.')
              },
              {
                svg: figOpposite,
                alt: q('Kéo đầu đòn phía bờ xuống theo mũi tên đỏ thì đầu ngoài sông mang lưới được nhấc lên theo mũi tên xanh.',
                  'Pulling the bank end down along the red arrow lifts the river end carrying the net along the green arrow.'),
                text: q('Hai lực ở hai phía trục làm đòn quay ngược chiều nhau; kéo đầu bờ xuống thì đầu sông nhấc lên.',
                  'Forces on opposite sides turn the beam opposite ways; pulling the bank end down raises the river end.')
              },
              {
                svg: figPedal,
                alt: q('Tấm lưới vuông rộng treo ở đầu sông xa trục nên tạo moment lớn, phía bờ có thêm bàn đạp chân.',
                  'A wide square net hangs far from the axle creating a large moment, with a foot pedal on the bank end.'),
                text: q('Lưới rộng 5–7 m ở xa trục nên moment rất lớn; có nơi dùng bàn đạp chân hay tay quay.',
                  'A 5–7 m net hangs far from the axle, giving a large moment; some rigs use pedals or cranks.')
              }
            ]
          },
          {
            type: 'callout', kind: 'model',
            text: q('Trong các bài tính ở đây, ta coi cây đòn tự cân bằng quanh trục, mọi lực thẳng đứng khi đòn nằm ngang, và bỏ qua ma sát.',
              'In sums here, treat the beam as self-balanced on its axle, all forces vertical when level, and friction ignored.')
          },
          {
            type: 'check',
            question: mc('p8lf-c1', 'explain',
              q('Giả sử hôm qua hai người mới kéo nổi cái vó; hôm nay treo thêm giỏ đá ở đầu bờ thì một người kéo được, lưới vẫn y nguyên. Vì sao?',
                'Suppose yesterday two people were needed to raise a lift net; today a basket of stones hangs at the bank end and one person raises the same net. Why?'),
              [
                [q('Giỏ đá làm tấm lưới ở ngoài sông nhẹ bớt đi một nửa so với hôm qua', 'The stone basket makes the river net weigh half as much as yesterday'),
                  q('Đề đã nói tấm lưới ngoài sông vẫn y nguyên. Treo thêm vật ở đầu bờ có đổi sức nặng của lưới không?', 'The river net stayed unchanged. Can hanging weight on the bank change the net’s weight?')],
                [q('Giỏ đá tạo moment ngược chiều với lưới nên người chỉ lo phần thiếu', 'The stones create an opposite moment, so one person covers the rest'),
                  q('Giỏ đá ở phía bờ kéo phụ đầu đòn xuống, đỡ giúp phần lớn moment của lưới.', 'Stones on the bank side help pull down, taking over most of the net’s moment.'), true],
                [q('Thêm đá làm cây đòn cứng hơn và hết ma sát quanh trục quay', 'Extra stones stiffen the beam and remove axle friction'),
                  q('Treo nặng thêm còn làm trục phải gánh nhiều hơn. Đá ở phía bờ kéo đầu bờ đi theo chiều nào?', 'Extra load actually presses harder on the axle. Which way do stones on the bank pull that end?')]
              ],
              q('Giỏ đá ở đầu bờ là đối trọng, tạo moment cùng chiều với người kéo và ngược chiều với phía lưới. Nhờ đối trọng đỡ phần lớn moment của lưới, một người chỉ cần kéo bù phần còn thiếu.',
                'The stone basket is a counterweight whose moment works with the puller against the net. Because it offsets most of the net’s moment, one person only supplies the remainder.'),
              {
                svg: figC1,
                alt: q('Bên trái là vó hôm qua không có đá với hai người kéo. Bên phải là vó hôm nay treo thêm giỏ đá ở đầu bờ với một người kéo và dấu hỏi.',
                  'On the left, yesterday’s lift net with no stones and two pullers. On the right, today’s lift net with a bank-side stone basket, one puller and a question mark.')
              })
          },
          {
            type: 'chain',
            title: q('Đối trọng và chiều quay của cây đòn', 'Counterweights and which way the beam turns'),
            items: [
              {
                svg: figCounterweight,
                alt: altCounter,
                text: q('Khối nặng treo phía bờ gọi là đối trọng; có nơi như Kochi (Ấn Độ) treo đá cỡ 30 cm.',
                  'A weight hung on the bank side is a counterweight; in Kochi (India), 30 cm stones are used.')
              },
              {
                svg: figTurnRule,
                alt: q('Bên trái phía sông thắng nên đòn nghiêng xuống sông. Bên phải phía bờ thắng nên đòn nghiêng về phía bờ.',
                  'On the left the river side wins so the beam tips riverward. On the right the bank side wins so it tips bankward.'),
                text: q('Khi buông tay, bên nào có moment lớn hơn thì cây đòn sẽ tự quay về bên ấy.',
                  'When you let go, whichever side has the larger moment makes the beam turn toward that side.')
              },
              {
                svg: figArmTrade,
                alt: q('Bên trái khối đá lớn treo gần trục. Bên phải khối đá nhỏ hơn treo xa trục hơn trên cùng một phía đòn.',
                  'On the left a heavy stone hangs close to the axle. On the right a smaller stone hangs farther out on the same bank arm.'),
                text: q('Đối trọng đặt gần trục thì cần khối nặng hơn; đặt xa trục hơn thì khối nhẹ hơn vẫn đủ.',
                  'Placed near the axle, a counterweight must be heavier; placed farther out, a lighter one matches it.')
              }
            ]
          },
          {
            type: 'callout', kind: 'real',
            text: q('Ở Kochi (Ấn Độ), vó rộng khoảng 20 m treo các cục đá cỡ 30 cm bằng dây dài ngắn khác nhau để từng cục chạm sàn khi vó lên.',
              'In Kochi (India), lift nets about 20 m wide hang 30 cm stones on ropes of varied lengths so stones touch the deck one by one.')
          },
          {
            type: 'check',
            question: mc('p8lf-c2', 'real-world',
              q('Giả sử chủ vó chọn khối đá treo ở đầu bờ, muốn buông tay thì vó tự chìm mà lúc kéo vẫn nhẹ. Nên chọn cách treo nào?',
                'Suppose a net owner picks a bank-side stone so the net sinks on release yet feels light to raise. Which setup should they choose?'),
              [
                [q('Moment của khối đá nhỏ hơn moment phía lưới một ít', 'Stone moment slightly smaller than the net’s moment'),
                  q('Buông tay thì phía lưới thắng nhẹ để chìm xuống, lúc kéo tay chỉ góp phần chênh nhỏ.', 'On release the net side wins slightly so it sinks, and lifting only needs the small gap.'), true],
                [q('Moment của khối đá lớn hơn hẳn phía lưới cho thật nhẹ', 'Stone moment far bigger than the net’s for easy lifting'),
                  q('Nếu moment phía đá lớn hơn phía lưới, lúc buông tay cây đòn sẽ quay về phía bờ hay phía sông?', 'If the stone’s moment beats the net’s, which way will the beam turn when you let go?')],
                [q('Khối đá thật nặng nhưng buộc dây treo sát ngay trục', 'A very heavy stone tied right next to the axle post'),
                  q('Treo sát trục thì cánh tay đòn gần bằng không; khối đá nặng có tạo được nhiều moment không?', 'Right by the axle the lever arm is nearly zero; does a heavy stone make much moment there?')],
                [q('Không treo đá ở đầu bờ để tấm lưới chìm nhanh nhất', 'No stone at all so the net drops down the fastest'),
                  q('Không có đá thì vó tự chìm được, nhưng lúc cất vó lên tay người kéo sẽ ra sao?', 'With no stone the net sinks easily, yet how hard will raising it feel to the puller?')]
              ],
              q('Muốn vó tự hạ khi buông tay, moment phía lưới phải nhỉnh hơn moment khối đá. Khoảng chênh lệch càng nhỏ thì lúc kéo lên người càng đỡ tốn sức.',
                'For the net to sink on its own, the net’s moment must slightly exceed the stone’s. Keeping that gap small makes raising the net light work.'),
              {
                svg: figC2,
                alt: q('Chiếc vó bè có ô nét đứt chờ treo khối đá ở phía bờ kèm dấu hỏi bên trên.',
                  'A lift net with a dashed box waiting for a stone on the bank end and a question mark above.')
              })
          },
          {
            type: 'chain',
            title: q('Khi lưới ở trong nước và lúc rời mặt nước', 'While submerged and while leaving the water'),
            items: [
              {
                svg: figBuoyant,
                alt: q('Tấm lưới chìm hoàn toàn trong nước, bên dưới có ba mũi tên xanh đẩy lưới từ dưới lên.',
                  'A net fully submerged in river water with three blue arrows pushing it upward from below.'),
                text: q('Khi lưới còn chìm, nước tạo lực đẩy hướng lên nên người kéo thấy nhẹ tay hơn.',
                  'While the net stays under water, upward buoyancy helps support it so pulling feels lighter.')
              },
              {
                svg: figDrag,
                alt: q('Bên trái lưới được kéo chậm lên trong nước. Bên phải lưới bị kéo thật nhanh nên nước cản mạnh từ phía trên.',
                  'On the left the net rises slowly in water. On the right it is pulled fast, facing strong downward water resistance.'),
                text: q('Kéo quá nhanh trong nước sẽ nặng tay hơn vì tấm lưới phải đẩy một lượng nước lớn.',
                  'Pulling too fast through water feels heavier because the net has to push lots of water.')
              },
              {
                svg: figDrain,
                alt: altDrain,
                text: q('Lưới rời mặt nước thì hết lực đẩy và còn đọng nước, nên người kéo nhấc chậm cho nước thoát.',
                  'Out of water, buoyancy stops and trapped water clings briefly, so fishers lift slowly to drain it.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Đòn bẩy làm tấm lưới nhẹ đi? Không. Trọng lượng lưới vẫn thế; đòn bẩy chỉ giúp đổi hướng và chia bớt moment nhờ đối trọng.',
              'Does the lever make the net lighter? No. The net’s weight stays the same; the lever redirects force and shares moment.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Cứ kéo thật nhanh thì vó lên nhẹ hơn? Không. Kéo nhanh trong nước phải đẩy nhiều nước, còn lưới ra khỏi nước chưa kịp ráo.',
              'Does pulling fast make the lift easier? No. Fast pulls push lots of water, and the net gets no time to drain.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Bờ sông trơn, nước chảy xiết: ra cầu vó phải có người lớn và mặc áo phao. Không đứng dưới khối đá, lưới treo và không trèo lên cây đòn.',
              'Riverbanks are slick and currents fast: visit a lift net only with adults in a life jacket. Stay clear of stones, net and beam.')
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Bên trái là vó bè cân moment nhờ đá đối trọng. Bên phải là lưới nhấc chậm cho thoát nước và chiếc áo phao nhắc an toàn.',
            'On the left, a lift net balancing moment with a counterweight stone. On the right, a slowly draining net and a life jacket safety reminder.')
        },
        keyPoints: [
          { svg: figMoment, alt: altMoment, text: q('Vó bè là đòn bẩy; moment lực tính bằng M = F · d.', 'A lift net is a lever; moment equals M = F · d.') },
          { svg: figCounterweight, alt: altCounter, text: q('Đối trọng phía bờ tạo moment ngược chiều, đỡ phần lớn sức kéo.', 'A bank counterweight makes an opposite moment, easing the pull.') },
          { svg: figDrain, alt: altDrain, text: q('Lưới trong nước có lực đẩy; rời mặt nước cần nhấc chậm cho ráo.', 'Water buoyantly supports the net; lift slowly outside to let it drain.') },
          { svg: figBeam, alt: altBeam, text: q('Ra cầu vó cần người lớn, áo phao; tránh xa đá, lưới và đòn.', 'Visit only with adults and life jackets; keep clear of stones and beam.') }
        ],
        links: [
          { lesson: 'p8-lever', note: q('Bài này mở rộng bài Đòn bẩy và moment lực: so sánh moment M = F · d hai bên trục quay để tính lực kéo còn cần.', 'This extends Levers and moment of a force: compare M = F · d on both sides of the axle to find the pull needed.') },
          { lesson: 'p8-buoyancy', note: q('Lưới còn chìm trong nước chịu lực đẩy Archimedes hướng lên nên nhẹ tay hơn lúc lưới vừa nhô khỏi mặt nước.', 'While submerged, the net gets upward Archimedes buoyancy, so it feels lighter than right after leaving the water.') }
        ]
      },
      practice: {
        questions: [
          mc('p8lf-p1', 'connect',
            q('Nối với bài Đòn bẩy. Giả sử kéo thẳng xuống 80 N ở bốn chỗ cách trục 1 m, 2 m, 3 m và 0,5 m như hình. Chỗ nào làm đòn quay mạnh nhất?',
              'Link to Levers. Suppose an 80 N vertical pull acts at four spots 1 m, 2 m, 3 m and 0.5 m from the axle as shown. Which spot turns the beam strongest?'),
            [
              [q('Chỗ buộc dây cách trục 1 m', 'The spot 1 m from the axle'),
                q('Ở cách trục 1 m, moment là 80 · 1 = 80 N·m. Trong hình còn chỗ nào xa trục hơn không?', 'At 1 m, moment is 80 · 1 = 80 N·m. Is there a spot farther from the axle?')],
              [q('Chỗ buộc dây cách trục 2 m', 'The spot 2 m from the axle'),
                q('Ở 2 m, moment là 160 N·m, lớn hơn ở 1 m nhưng chưa phải cánh tay đòn dài nhất.', 'At 2 m, moment is 160 N·m, larger than at 1 m, yet not the longest lever arm.')],
              [q('Chỗ buộc dây cách trục 3 m', 'The spot 3 m from the axle'),
                q('Cùng lực 80 N, khoảng cách 3 m dài nhất nên tạo moment lớn nhất (240 N·m).', 'With the same 80 N pull, 3 m is the longest arm and gives the largest moment (240 N·m).'), true],
              [q('Chỗ buộc dây cách trục 0,5 m', 'The spot 0.5 m from the axle'),
                q('Ở 0,5 m gần trục nhất nên moment chỉ có 40 N·m. Gần trục hơn thì quay mạnh hay yếu hơn?', 'At 0.5 m closest to the axle, moment is just 40 N·m. Does closer turn stronger or weaker?')]
            ],
            q('Moment lực bằng lực nhân cánh tay đòn (M = F · d). Với cùng lực thẳng đứng 80 N, đặt dây xa trục nhất ở 3 m cho moment lớn nhất là 80 · 3 = 240 N·m.',
              'Moment equals force times lever arm (M = F · d). For the same 80 N vertical pull, tying at 3 m gives the largest moment, 80 · 3 = 240 N·m.'),
            {
              svg: figP1,
              alt: q('Cây đòn nằm ngang với trục O bên phải và bốn mũi tên lực 80 N kéo thẳng xuống bằng nhau tại các vị trí cách trục 0,5 m, 1 m, 2 m và 3 m.',
                'A level beam with axle O on the right and four equal 80 N downward arrows at 0.5 m, 1 m, 2 m and 3 m from the axle.')
            }),
          mc('p8lf-p2', 'find-error',
            q('Giả sử phía lưới kéo đầu sông xuống 400 N. Hải nói: “Khối đá ở đầu bờ cũng phải nặng đúng 400 N mới giữ cây đòn cân bằng.” Hải nhầm ở đâu?',
              'Suppose the net pulls the river end down with 400 N. Hai says: “The bank-side stone must also weigh exactly 400 N to balance the beam.” Where is Hai wrong?'),
            [
              [q('Khối đá luôn phải nặng gấp đôi tấm lưới thì đòn mới cân bằng', 'The stone must always weigh twice the net to balance the beam'),
                q('Có phải lúc nào cũng cần gấp đôi không, nếu đá được treo xa trục bằng đúng lưới?', 'Would it always need twice the weight even if hung at the same distance as the net?')],
              [q('Treo đá ở đầu bờ không giữ cân bằng được vì đá nằm khác phía lưới', 'A bank stone cannot balance the beam since it sits on the other side'),
                q('Chính vì nằm khác phía trục quay nên khối đá mới tạo moment ngược chiều với lưới.', 'Sitting on the opposite side of the axle is exactly how the stone counters the net.')],
              [q('Chỉ cần khối đá bất kì nặng bao nhiêu cũng giữ đòn nằm ngang được', 'Any stone of any weight will hold the lever beam level on its own'),
                q('Một viên sỏi nhỏ treo ở đầu bờ có giữ cân bằng nổi tấm lưới 400 N không?', 'Could a tiny pebble at the bank end balance a 400 N net on the river end?')],
              [q('Cân bằng cần hai moment bằng nhau, không cần hai lực bằng nhau', 'Balance needs equal moments, not necessarily two equal weights'),
                q('Treo đá gần trục thì cần đá nặng hơn 400 N, treo xa hơn thì đá nhẹ hơn vẫn cân bằng.', 'Closer to the axle needs over 400 N, while farther out a lighter stone still balances.'), true]
            ],
            q('Đòn bẩy cân bằng khi moment hai phía bằng nhau (F₁ · d₁ = F₂ · d₂). Hai đầu đòn thường dài khác nhau nên khối đá không cần nặng đúng bằng 400 N của phía lưới.',
              'A lever balances when both moments match (F₁ · d₁ = F₂ · d₂). Because the two arms usually have different lengths, the stone need not weigh the same 400 N as the net.'),
            {
              svg: figP2,
              alt: q('Chiếc vó bè có đầu sông dài hơn mang lưới ghi 400 N, đầu bờ ngắn hơn treo đá ghi 400 N kèm dấu hỏi.',
                'A lift net with a longer river arm carrying a 400 N net and a shorter bank arm hanging a stone labelled 400 N with a question mark.')
            }),
          mc('p8lf-p3', 'what-if',
            q('Giả sử người kéo vừa nhấc tùng lưới lên khỏi mặt nước, trong tùng lưới còn đầy nước chưa kịp chảy hết. So với lúc lưới còn chìm, lực kéo cần lúc này thế nào?',
              'Suppose the net pocket has just risen above the river surface while still full of water that has not drained yet. Compared to when submerged, how does the pull needed change?'),
            [
              [q('Lớn hơn một lúc rồi nhẹ dần khi nước thoát bớt qua lưới', 'Larger for a moment, then drops as trapped water drains out'),
                q('Hết lực đẩy của nước lại thêm lượng nước đọng làm nặng hơn, tới khi nước thoát bớt mới nhẹ lại.', 'Buoyancy stops and trapped water adds load until it drains through the mesh.'), true],
              [q('Nhỏ hơn hẳn ngay lập tức vì không còn nước đè lên mặt lưới', 'Much smaller at once since water no longer presses on the net'),
                q('Ở trong nước, nước đẩy lưới lên hay đè lưới xuống? Còn lượng nước đọng trong lưới thì sao?', 'In the river, did water push the net up or down? And what about the water still inside?')],
              [q('Giữ nguyên y như cũ vì khối lượng tấm lưới chẳng hề đổi', 'Stays unchanged since the net’s mass stays the same'),
                q('Tấm lưới không đổi, nhưng lực đẩy của nước còn không và lượng nước đọng trong lưới nặng bao nhiêu?', 'The net itself did not change, yet is buoyancy still there, and how heavy is the trapped water?')]
            ],
            q('Khi lưới còn chìm, nước đẩy lưới lên nên nhẹ tay. Vừa nhô khỏi mặt nước, lực đẩy mất đi mà nước đọng trong tùng lưới chưa kịp chảy hết nên nặng thêm một lúc, rồi nhẹ dần khi nước thoát ra.',
              'Under water, buoyancy helps support the net. Right as it leaves the river, buoyancy ends while trapped water adds weight briefly, before draining out through the mesh.'),
            {
              svg: figP3,
              alt: q('Bên trái tấm lưới còn chìm hoàn toàn trong nước. Bên phải tùng lưới vừa lên khỏi mặt nước, còn đầy nước đang nhỏ giọt kèm dấu hỏi.',
                'On the left the net is fully submerged in water. On the right the net pocket has just left the water, still full and dripping, with a question mark.')
            }),
          {
            id: 'p8lf-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử lưới 300 N cách trục 5 m phía sông; đá 600 N cách trục 2 m phía bờ; dây kéo thẳng xuống cách trục 3 m phía bờ. Cần kéo ít nhất mấy niutơn để đòn ngang?',
              'Suppose on a level beam, a 300 N net hangs 5 m river-side, a 600 N stone hangs 2 m bank-side, and a vertical rope pulls at 3 m bank-side. What minimum pull (N) holds it level?'),
            figure: {
              svg: figP4,
              alt: q('Sơ đồ đòn nằm ngang với số liệu giả sử: lưới 300 N cách trục 5 m bên phải, đá 600 N cách trục 2 m và dây kéo chưa rõ lực cách trục 3 m bên trái.',
                'A level beam diagram with assumed data: 300 N net at 5 m on the right, 600 N stone at 2 m and unknown pull at 3 m on the left.')
            },
            answer: 100, tolerance: 0.5, unit: q('N', 'N'),
            commonErrors: [
              { value: 500, feedback: q('Con tính 500 N khi chưa trừ phần moment mà khối đá 600 N ở đầu bờ đã đỡ giúp.', '500 N comes from ignoring the moment already supplied by the 600 N bank-side stone.') },
              { value: 300, feedback: q('300 là phần moment còn thiếu tính bằng N·m. Con chia tiếp cho cánh tay đòn 3 m của dây kéo nhé.', '300 is the remaining moment in N·m. Divide it by the rope’s 3 m lever arm to get newtons.') },
              { value: 900, feedback: q('Con vừa cộng hai moment lại. Khối đá ở phía bờ kéo phụ người kéo hay kéo chống lại người kéo?', 'You added both moments. Does the bank-side stone help the puller or work against the puller?') }
            ],
            wrongFeedback: q('Con tính moment phía lưới, trừ đi moment của khối đá rồi chia phần còn lại cho khoảng cách từ dây kéo tới trục.', 'Find the net’s moment, subtract the stone’s moment, then divide what remains by the rope’s distance to the axle.'),
            hint: q('Khối đá và người kéo nằm cùng phía bờ nên hai moment của họ cộng lại để cân bằng phía lưới.', 'The stone and the puller share the bank side, so their two moments add up to match the net’s moment.'),
            explain: q('Moment phía lưới là 300 × 5 = 1 500 N·m. Khối đá đỡ giúp 600 × 2 = 1 200 N·m, còn thiếu 300 N·m. Với cánh tay đòn 3 m, lực kéo tối thiểu là 300 : 3 = 100 N.',
              'The net’s moment is 300 × 5 = 1,500 N·m. The stone offsets 600 × 2 = 1,200 N·m, leaving 300 N·m. Over a 3 m arm, the minimum pull is 300 / 3 = 100 N.')
          },
          {
            id: 'p8lf-p5', type: 'order', kind: 'explain',
            prompt: q('Xếp năm bước của một lần cất vó bè trên sông theo đúng thứ tự xảy ra.',
              'Put these five steps of one river lift-net cycle in the order they happen.'),
            figure: {
              svg: figP5,
              alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên theo hàng ngang.',
                'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows in a row.')
            },
            items: [
              { text: q('Nới dây kéo ở đầu bờ để tấm lưới hạ xuống nằm dưới nước', 'Slack the bank-side rope so the square net lowers down into the river') },
              { text: q('Giữ nguyên lưới chìm dưới dòng nước vài phút chờ cá bơi vào', 'Leave the net submerged in the river for a few minutes so fish swim in') },
              { text: q('Kéo đầu đòn phía bờ xuống để nhấc tấm lưới lên sát mặt nước', 'Pull the bank end of the beam down to lift the net up to the surface') },
              { text: q('Nhấc chậm thêm một chút cho lượng nước đọng trong tùng lưới chảy bớt', 'Raise the net slowly a bit higher so trapped water drains from the pocket') },
              { text: q('Buộc giữ chặt đầu dây trên cầu rồi dùng vợt cán dài xúc cá', 'Tie off the rope tightly on the jetty and scoop the fish with a long hand net') }
            ],
            wrongFeedback: q('Con lần theo hành trình của tấm lưới từ lúc hạ xuống sông, chờ cá, kéo lên khỏi mặt nước tới lúc thu cá.', 'Follow the net from lowering into the river, waiting, lifting out of the water, to scooping the catch.'),
            hint: q('Lưới chưa lên tới mặt nước thì nước trong tùng lưới đã chảy ráo chưa, và chưa giữ dây đã rảnh tay xúc cá chưa?', 'Can water drain before the net reaches the surface, or can you scoop fish before tying the rope?'),
            explain: q('Một lần cất vó đi từ nới dây hạ lưới xuống sông, chờ vài phút, kéo đầu bờ xuống đưa lưới lên sát mặt nước, nhấc chậm cho ráo bớt nước rồi mới buộc giữ dây và dùng vợt xúc cá.',
              'A cycle runs from slacking the rope to lower the net, waiting a few minutes, pulling the bank end down to surface the net, lifting slowly to drain water, then tying off the rope to scoop fish.')
          },
          mc('p8lf-p6', 'real-world',
            q('Bảng bốn cách treo đá (giả sử) cho vó có moment phía lưới 1 600 N·m. Chủ vó muốn buông tay thì vó tự chìm, còn moment người kéo phải lo không quá 350 N·m. Chọn cách nào?',
              'The table lists four stone setups (assumed) for a net with 1,600 N·m moment. The owner wants the net to sink on release and leave at most 350 N·m for the puller. Which fits?'),
            [
              [q('Cách A vì khối đá nhẹ nhất trong bốn cách', 'Setup A because its stone is the lightest of the four'),
                q('Đá nhẹ nhất chỉ tạo 300 × 2 = 600 N·m. Con trừ khỏi 1 600 N·m xem người kéo còn lo bao nhiêu.', 'The lightest stone gives only 300 × 2 = 600 N·m. Subtract from 1,600 N·m to see what is left.')],
              [q('Cách B vì vó vẫn tự chìm và phần còn lại chỉ 300 N·m', 'Setup B because the net still sinks with 300 N·m left'),
                q('Cách B cho moment đá 1 300 N·m, nhỏ hơn 1 600 N·m và phần thiếu 300 N·m không vượt 350 N·m.', 'Setup B gives 1,300 N·m, under 1,600 N·m with only 300 N·m left (within 350 N·m).'), true],
              [q('Cách C vì tạo moment lớn nhất nên người kéo nhẹ tay nhất', 'Setup C because its largest moment makes pulling lightest'),
                q('Cách C cho 900 × 2 = 1 800 N·m, lớn hơn cả 1 600 N·m phía lưới. Khi buông tay, vó có tự chìm không?', 'Setup C gives 900 × 2 = 1,800 N·m, beating the net’s 1,600 N·m. Will the net sink on release?')],
              [q('Cách D vì khối đá nặng hơn cách B mà vẫn treo gọn gần trục', 'Setup D because its stone is heavier than B yet hangs closer'),
                q('Cách D tạo 700 × 1,5 = 1 050 N·m. Phần moment còn lại là 550 N·m, có không quá 350 N·m không?', 'Setup D gives 700 × 1.5 = 1,050 N·m. Does the remaining 550 N·m stay within 350 N·m?')]
            ],
            q('Tính M = F · d cho bốn cách: A được 600 N·m (thiếu 1 000), D được 1 050 N·m (thiếu 550), C được 1 800 N·m nên vó không tự chìm. Chỉ cách B (1 300 N·m, thiếu 300 N·m) đạt cả hai điều kiện.',
              'Compute M = F · d: A gives 600 N·m (1,000 left), D gives 1,050 N·m (550 left), and C gives 1,800 N·m so the net cannot sink. Only B (1,300 N·m, 300 N·m left) meets both rules.'),
            {
              svg: figP6,
              alt: q('Bảng 4 cách treo đá giả sử với sức nặng của đá và khoảng cách tới trục: A 300 N và 2 m; B 650 N và 2 m; C 900 N và 2 m; D 700 N và 1,5 m.',
                'Table of 4 assumed stone setups with stone weight and distance to axle: A 300 N and 2 m; B 650 N and 2 m; C 900 N and 2 m; D 700 N and 1.5 m.')
            })
        ]
      },
      apply: {
        intro: q('Ba tình huống ngoài đời liên quan tới đối trọng và an toàn quanh vó bè. Các tình huống và số liệu đều là giả sử.',
          'Three real-world situations about counterweights and lift-net safety. The situations and numbers are made up.'),
        questions: [
          mc('p8lf-a1', 'real-world',
            q('Giả sử thanh chắn cổng bãi xe dài 4 m mà bác bảo vệ nâng lên dễ dàng bằng một tay; ở đầu ngắn bên kia trục có gắn khối sắt đặc. Vì sao?',
              'Suppose a 4 m car-park barrier arm can be lifted easily with one hand; its short end across the axle carries a heavy iron block. Why?'),
            [
              [q('Khối sắt kéo thanh dài chúc xuống nên bác bảo vệ phải ấn mạnh hơn', 'The iron block pulls the long barrier down so lifting takes more effort'),
                q('Khối sắt nằm ở đầu bên kia trục quay. Khi đầu ngắn hạ xuống thì đầu dài 4 m đi lên hay đi xuống?', 'The block sits across the axle. When the short end drops, does the 4 m arm go up or down?')],
              [q('Khối sắt làm toàn bộ thanh chắn bằng thép mất hết trọng lượng riêng', 'The iron block removes the weight of the long steel barrier arm'),
                q('Gắn thêm sắt còn làm cả bộ nặng hơn. Nó giúp theo cách đổi trọng lượng hay đổi moment quanh trục?', 'Adding iron makes the whole rig heavier. Does it cut weight or balance moment around the axle?')],
              [q('Khối sắt làm đối trọng, tạo moment ngược chiều đỡ phần lớn thanh', 'The block is a counterweight whose opposite moment offsets the arm'),
                q('Khối sắt ở đầu ngắn tạo moment ngược chiều với thanh dài, nên tay bác chỉ góp phần nhỏ.', 'The iron block on the short end offsets most of the long arm’s moment, leaving little for the hand.'), true],
              [q('Khối sắt giúp thanh chắn giữ chắc xuống đất khi có gió to', 'The iron block only pins the barrier down in strong winds'),
                q('Khối sắt gắn ngay trên đầu ngắn đang xoay cùng thanh, không cắm xuống đất. Nó tạo ra tác dụng quay nào?', 'The block rotates with the short end instead of anchoring to the ground. Which way does it turn the arm?')]
            ],
            q('Thanh chắn cổng bãi xe là đòn bẩy giống vó bè. Khối sắt ở đầu ngắn đóng vai trò đối trọng, tạo moment ngược chiều gần bằng moment của thanh dài 4 m nên một tay nâng lên rất nhẹ.',
              'A car-park barrier works like a lift net lever. The iron block on the short end acts as a counterweight whose opposite moment nearly matches the 4 m arm, so one hand lifts it easily.'),
            {
              svg: figA1,
              alt: q('Thanh chắn cổng bãi xe dài 4 m có khối sắt đặc gắn ở đầu ngắn bên trái trục quay, bác bảo vệ nâng nhẹ bằng một tay kèm dấu hỏi.',
                'A 4 m car-park barrier with a solid iron block on its short left end across the axle, lifted with one hand beside a question mark.')
            }),
          mc('p8lf-a2', 'real-world',
            q('Giả sử con cùng gia đình tới xem người dân cất vó bè bên bờ sông. Cách làm nào dưới đây đúng và an toàn nhất?',
              'Suppose you visit a riverside lift net with your family to watch it being raised. Which action below is the safest?'),
            [
              [q('Trèo ra ngồi thử lên cây đòn như trong phim cho thấy rõ cả khúc sông', 'Climb out onto the lever beam like in movies to get a river view'),
                q('Cây đòn có thể xoay bất ngờ hoặc gãy làm rơi xuống dòng sông chảy xiết.', 'The beam can swing suddenly or snap, dropping you into fast river water.')],
              [q('Tự cầm dây kéo thử một mình lúc người chủ đang bận xúc cá ngoài cầu', 'Grab the pull rope alone to try lifting while the owner is busy'),
                q('Dây kéo chịu lực rất mạnh, dễ giật bật người hoặc vướng tay khi đòn quay.', 'The rope carries strong tension and can jerk you off balance as the beam moves.')],
              [q('Cúi xuống đứng ngay dưới giỏ đá đối trọng để chụp ảnh cận cảnh rõ nét', 'Crouch right under the hanging stone basket to take a close-up photo'),
                q('Nếu dây treo đá đứt hoặc đòn hạ bất ngờ, khối đá nặng rơi thẳng xuống chỗ đứng đó.', 'If the stone rope snaps or the beam drops, heavy stones fall straight onto that spot.')],
              [q('Đi cùng người lớn, mặc áo phao, đứng xa đầu đòn, dây và khối đá treo', 'Stay with adults in a life jacket, clear of beam, rope and stones'),
                q('Đứng xa vùng đòn quay, khối đá treo và mặc áo phao cùng người lớn giúp tránh tai nạn.', 'Keeping clear of the moving beam and hanging stones with adults and a life jacket stays safe.'), true]
            ],
            q('Cầu vó ở bờ sông trơn và nước chảy xiết, còn cây đòn cùng khối đá, tấm lưới rất nặng và có thể xoay bất ngờ. Luôn đi cùng người lớn, mặc áo phao và đứng tránh xa đầu đòn, dây kéo, khối đá hay lưới đang treo.',
              'Lift-net jetties sit over slick banks and fast currents, while the beam, stones and net are heavy and can swing suddenly. Always stay with adults in a life jacket, clear of the beam, rope, stones and net.'),
            {
              svg: figA2,
              alt: q('Chiếc vó bè bên bờ sông có đá treo phía bờ và lưới ngoài sông, một bạn nhỏ mặc áo phao đứng xem từ xa kèm dấu hỏi.',
                'A riverside lift net with hanging stone and river net, and a visitor wearing a life jacket standing far back beside a question mark.')
            }),
          {
            id: 'p8lf-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con nói: “Cứ treo khối đá đối trọng thật nặng ở đầu bờ thì khỏi ai phải tốn sức kéo vó nữa!” Con trả lời bạn thế nào?',
              'Your friend says: “Just hang a super heavy counterweight stone on the bank end so nobody has to pull the lift net!” How do you reply?'),
            figure: {
              svg: figA3,
              alt: q('Chiếc vó bè vẽ nằm ngang, đầu bờ treo một khối đá rất to, đầu sông treo tấm lưới, bên phải có dấu hỏi.',
                'A lift net drawn level with a very big stone at the bank end and the net at the river end, with a question mark on the right.')
            },
            points: [
              q('Đá quá nặng làm moment đầu bờ vượt phía lưới nên vó treo luôn trên cao, không tự chìm.', 'Too heavy a stone beats the net’s moment, so the net stays up and will not sink.'),
              q('Lúc muốn hạ lưới lại phải tốn sức đẩy đầu bờ lên hoặc kéo đầu sông xuống.', 'Lowering the net would then take effort pushing the bank end up each time.'),
              q('Treo đá quá nặng còn làm cây đòn, dây treo và hai cọc trục dễ gãy, rất nguy hiểm.', 'Excess stone weight also risks snapping the beam, ropes or axle posts.')
            ],
            model: q('Không được đâu cậu ơi. Đá quá nặng thì moment đầu bờ vượt phía lưới, buông tay ra vó cứ treo mãi không tự chìm được. Lúc muốn thả lưới lại phải tốn sức đẩy lên, mà cây đòn với cọc trục cũng dễ gãy nữa. Chỉ nên treo đá hơi nhẹ hơn phía lưới thôi.',
              'That would not work. If the stone is too heavy, its moment beats the net’s, so the net stays up and will not sink on release. Lowering it would then take effort pushing back, and the beam or posts could snap. Keep the stone slightly lighter.'),
            explain: q('Đối trọng chỉ nên có moment hơi nhỏ hơn phía lưới để vó vẫn tự hạ xuống khi buông dây, còn người kéo chỉ lo phần chênh nhỏ. Đá quá nặng làm vó không tự chìm và tăng nguy cơ gãy đòn, gãy cọc.',
              'A counterweight’s moment should stay slightly under the net’s so the net sinks on release while pulling stays light. Overloading stones stops the net from sinking and risks breaking the beam or posts.')
          }
        ],
        mission: q('Đặt một cây thước 30 cm lên bút chì ở vạch 20 cm. Đầu dài dán túi giấy nhỏ đựng vài đồng xu hay cúc áo làm “lưới”. Đặt từng cúc áo ở đầu ngắn cho tới khi thước gần cân bằng. Ghi số cúc khi đặt sát bút chì và khi đặt ở mép thước, rồi viết một câu so sánh có chữ moment.',
          'Balance a 30 cm ruler across a pencil at the 20 cm mark. Tape a small paper pouch holding a few coins or buttons onto the long end as a “net”. Add buttons one by one on the short end until it nearly balances. Record how many buttons it takes near the pencil versus at the tip, then write one comparison sentence using the word moment.')
      },
      review: {
        cards: [
          {
            id: 'p8lf-r1',
            front: q('Vó bè hoạt động theo nguyên tắc nào và moment lực được tính ra sao?', 'What principle does a lift net use, and how is moment of a force found?'),
            back: q('Vó bè là đòn bẩy quay quanh trục trên hai cọc. Moment lực M = F · d (N·m) bằng lực nhân khoảng cách từ trục tới đường tác dụng của lực.', 'A lift net is a lever pivoting on an axle atop two posts. Moment M = F · d (N·m) equals force times distance from the axle to the line of force.')
          },
          {
            id: 'p8lf-r2',
            front: q('Khối đá đối trọng ở đầu bờ giúp người kéo vó bằng cách nào?', 'How does a counterweight stone on the bank end help the puller?'),
            back: q('Đối trọng tạo moment ngược chiều với phía lưới, đỡ giúp phần lớn sức kéo nên người kéo chỉ cần góp phần moment còn thiếu.', 'The counterweight makes an opposite moment against the net, taking over most of the effort so the puller supplies only the remainder.')
          },
          {
            id: 'p8lf-r3',
            front: q('Vì sao đối trọng thường được chọn có moment hơi nhỏ hơn phía lưới, và đặt gần hay xa trục khác nhau sao?', 'Why is a counterweight’s moment chosen slightly smaller than the net’s, and how does distance from the axle matter?'),
            back: q('Hơi nhỏ hơn để khi buông dây, vó vẫn tự chìm xuống nước mà lúc kéo vẫn nhẹ. Đặt gần trục thì cần khối nặng hơn; đặt xa trục thì khối nhẹ hơn vẫn đủ.', 'Slightly smaller lets the net sink when released while keeping lifting light. Nearer the axle needs a heavier weight; farther out a lighter weight matches it.')
          },
          {
            id: 'p8lf-r4',
            front: q('Vì sao lưới còn chìm trong nước thì nhẹ tay, còn vừa rời mặt nước lại nặng thêm một lúc?', 'Why does the net feel lighter under water, yet heavier for a moment right after leaving the surface?'),
            back: q('Trong nước có lực đẩy hướng lên nên nhẹ tay. Khi vừa rời mặt nước, hết lực đẩy và nước còn đọng trong tùng lưới chưa kịp thoát nên nặng thêm một lúc; cần nhấc chậm cho nước chảy ra.', 'Under water, upward buoyancy eases the load. Right outside the surface, buoyancy stops while trapped water has not drained yet, so lifting slowly lets water escape.')
          },
          {
            id: 'p8lf-r5',
            front: q('Cần nhớ những nguyên tắc an toàn nào khi tới xem người dân cất vó bè?', 'What safety rules must you follow when watching people raise a lift net?'),
            back: q('Bờ sông trơn, nước chảy xiết: đi cùng người lớn và mặc áo phao. Không đứng dưới khối đá hay lưới đang treo, không trèo lên cây đòn và không tự đu dây kéo.', 'Riverbanks are slick and currents fast: go with adults and wear a life jacket. Never stand under hanging stones or the net, climb the beam, or pull the rope alone.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
