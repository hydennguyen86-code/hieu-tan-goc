/* Lesson: p8-steelyard — Cân đòn: sao một quả cân nhỏ giữ ngang được cả con lợn? /
 * Steelyards: how can one small weight balance a whole pig?
 * Ý chính vật lí (bài mở rộng phần Đòn bẩy và moment lực, KHTN 8):
 * (1) Cân đòn là đòn bẩy loại một quay quanh dây xách (điểm tựa): hàng kéo xuống ở cánh ngắn,
 *     quả cân trượt kéo xuống ở cánh dài; cán nằm ngang khi hai moment bằng nhau (M = F · d);
 * (2) Cùng một nơi, khối lượng và lực kéo tỉ lệ thuận nên so bằng kg cũng được; quả cân và chỗ móc
 *     không đổi nên mỗi vị trí quả cân ứng với đúng một khối lượng và các vạch khắc cách đều;
 * (3) Nhiều cây cân có hai dây xách (dây gần móc hơn để cân vật nặng), mỗi dây có một hàng vạch riêng;
 * (4) Dây xách (hay hai người khiêng) đỡ toàn bộ hàng, quả cân và cán; quả cân không làm vật nhẹ đi;
 *     đổi sang quả cân nhẹ hơn làm vạch đọc lớn hơn thật; giữ cân đúng để công bằng hai bên và giữ an toàn.
 *
 * Nguồn tham khảo (ngày đọc 2026-12-27):
 * - Báo Vĩnh Long 15/04/2025, https://baovinhlong.com.vn/nhip-song-dong-bang/202504/mien-tay-mot-thuo-thu-vi-chuyen-can-do-dong-dem-4370135/ [trích]:
 *   cán dài có vạch, quả cân di chuyển, móc lớn, khoen xỏ đòn cho hai người khiêng, một người coi cân; cân xách 4–5 kg; "cân già", "cân non".
 * - VOV Giao thông 12/03/2024, https://vovgiaothong.vn/newsaudio/chuyen-ve-cay-can-don--cong-cu-can-dem-cua-dan-buon-ban-xua-d38127.html [trích]:
 *   cân lớn tới 100 kg, còn loại 50 kg, 30 kg; hai người vác, một người chỉnh quả cân cho ngang.
 * - Bảo tàng Cần Thơ 23/04/2024, https://baotangtpcantho.cantho.gov.vn/article/can-tay/1038.htm [trích]:
 *   cân tay phổ biến ở Nam Bộ thế kỉ XX; Cái Dầu (An Giang) từng nổi tiếng làm cân.
 * - Chiu, https://jacobchiu.com/chinese-steelyard/ [trích]:
 *   đòn bẩy loại một; quả cân càng xa càng làm quay mạnh; nhiều dây xách, dây gần đĩa cân vật nặng hơn; mỗi dây một hàng vạch.
 * - Bảo tàng Bowers 06/10/2022, https://www.bowers.org/index.php/collection/collections-blog/weighing-in-on-steelyard-scales [trích]:
 *   cấu tạo; dùng từ khoảng 200 năm trước Công nguyên.
 * - Kiến thức bài Đòn bẩy (KHTN 8) và suy ra từ phép tính moment: thay quả cân nhẹ hơn làm số đọc được lớn hơn khối lượng thật.
 *
 * Quy ước tính toán: mọi con số trong câu hỏi, bảng bốn cây cân và tình huống là giả sử (ghi rõ trên màn hình);
 * coi cán đã chỉnh thăng bằng khi chưa treo hàng và bỏ qua ma sát ở dây xách. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-steelyard/lab'].model.draw;
  var path = D.path, rect = D.rect, poly = D.poly, dot = D.dot,
    weight = D.weight, loadItem = D.loadItem, person = D.person, steelyard = D.steelyard;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    WOOD = '#b45309', WOOD_LIGHT = '#d97706', ORANGE = '#ea580c', GREY = '#cbd5e1',
    BAMBOO = '#ca8a04', BAMBOO_DARK = '#854d0e';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (N·m|cm|m|N|kg|lít)(?![a-zà-ỹ·])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (N·m|cm|m|N|kg|L)(?![a-z·])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: large steelyard on bamboo pole balancing a pig basket with a small weight + ? ---------- */
  var figHook = card(
    rect(48, 56, 132, 10, BAMBOO, BAMBOO_DARK, 2, 4) +
    steelyard(114, 92, {
      shortLen: 46, longLen: 210, tiltDeg: 0, loopH: 26, noTopRing: true,
      wtDist: 174, wtSize: 16, wtRope: 24,
      load: { kind: 'pig', w: 56, h: 42 }
    }) +
    dot(114, 61, 7, '#f8fafc', INK) +
    same(354, 62, '?', RED, 40),
    220
  );

  /* ---------- learning part 1: parts, moment, mass-to-force link, level balance ---------- */
  var figParts = card(
    lab(200, 26, 'cán dài khắc vạch', 'marked long beam', BLUE) +
    steelyard(114, 110, {
      shortLen: 48, longLen: 214, tiltDeg: 0, loopH: 24,
      wtDist: 166, wtSize: 16, wtRope: 22,
      load: { kind: 'sack', w: 34, h: 34 }
    }) +
    lab(100, 218, 'móc & dây', 'hook & loop', RED) +
    lab(300, 218, 'quả cân', 'weight', BLUE),
    252
  );

  var figMoment = card(
    same(200, 32, 'M = F · d', INK, 24) +
    same(84, 74, 'd₁', RED, 22) +
    same(116, 74, 'O', INK, 22) +
    same(234, 74, 'd₂', BLUE, 22) +
    path('M52,92 H110 M52,86 V98 M110,86 V98', RED, 2.5) +
    path('M122,92 H346 M122,86 V98 M346,86 V98', BLUE, 2.5) +
    path('M116,88 V114', INK, 2.6) +
    path('M44,114 H356', '#78350f', 7, ' stroke-linecap="round"') +
    path('M44,114 H356', WOOD_LIGHT, 3.5, ' stroke-linecap="round"') +
    dot(116, 114, 5, '#f8fafc', INK) +
    go(52, 120, 52, 192, RED, 5) +
    go(346, 120, 346, 140, BLUE, 5) +
    same(26, 152, 'F₁', RED, 22) +
    same(374, 152, 'F₂', BLUE, 22) +
    lab(200, 218, 'lực nhân khoảng cách', 'force times distance', INK),
    252
  );

  var figMassLink = card(
    lab(100, 32, 'nặng 1 lần', '1× mass', BLUE) +
    lab(300, 32, 'nặng 2 lần', '2× mass', RED) +
    rect(78, 118, 44, 30, '#dbeafe', BLUE, 2, 5) +
    go(100, 154, 100, 174, BLUE, 5) +
    rect(278, 86, 44, 30, '#fee2e2', RED, 2, 5) +
    rect(278, 118, 44, 30, '#fee2e2', RED, 2, 5) +
    go(300, 154, 300, 194, RED, 5) +
    path('M200,14 V194', GREY, 2) +
    lab(100, 218, 'kéo 1 lần', '1× pull', BLUE) +
    lab(300, 218, 'kéo 2 lần', '2× pull', RED),
    252
  );

  var figLevel = card(
    path('M24,96 H356', GREY, 2, ' stroke-dasharray="5 5"') +
    steelyard(112, 96, {
      shortLen: 46, longLen: 214, tiltDeg: 0, loopH: 24,
      wtDist: 174, wtSize: 15, wtRope: 22,
      load: { kind: 'sack', w: 40, h: 38 }
    }) +
    go(30, 114, 30, 186, RED, 5) +
    go(322, 114, 322, 134, BLUE, 5) +
    lab(200, 218, 'hai moment bằng nhau', 'equal moments: level', GREEN),
    252
  );

  /* ---------- learning part 2: one spot per mass, evenly spaced marks, two lifting loops ---------- */
  var figScale = card(
    steelyard(60, 102, {
      shortLen: 26, longLen: 118, tiltDeg: 0, loopH: 20,
      wtDist: 44, wtSize: 14, wtRope: 20,
      load: { kind: 'sack', w: 22, h: 22 }
    }) +
    steelyard(258, 102, {
      shortLen: 26, longLen: 118, tiltDeg: 0, loopH: 20,
      wtDist: 96, wtSize: 14, wtRope: 20,
      load: { kind: 'sack', w: 38, h: 34 }
    }) +
    path('M200,14 V192', GREY, 2) +
    lab(100, 218, 'hàng nhẹ', 'light load', BLUE) +
    lab(300, 218, 'hàng nặng', 'heavy load', RED),
    252
  );

  var figEvenMarks = card(
    same(80, 56, 'O', INK, 22) +
    path('M80,82 H140 M140,82 H200 M200,82 H260 M260,82 H320 M80,76 V88 M140,76 V88 M200,76 V88 M260,76 V88 M320,76 V88', BLUE, 2.2) +
    path('M80,88 V112', INK, 2.6) +
    path('M46,112 H368', '#78350f', 8, ' stroke-linecap="round"') +
    path('M46,112 H368', WOOD_LIGHT, 4.5, ' stroke-linecap="round"') +
    path('M140,104 V120 M200,104 V120 M260,104 V120 M320,104 V120', '#fef9c3', 2.5) +
    dot(80, 112, 4.5, '#f8fafc', INK) +
    same(140, 152, '1', BLUE, 22) +
    same(200, 152, '2', BLUE, 22) +
    same(260, 152, '3', BLUE, 22) +
    same(320, 152, '4', BLUE, 22) +
    lab(200, 218, 'các vạch chia cách đều', 'evenly spaced marks', BLUE),
    252
  );

  var figTwoLoops = card(
    steelyard(128, 106, {
      shortLen: 58, longLen: 214, tiltDeg: 0, loopH: 24,
      secondLoop: 28, twoRows: true,
      wtDist: 122, wtSize: 16, wtRope: 22,
      load: { kind: 'sack', w: 34, h: 32 }
    }) +
    go(100, 40, 100, 68, ORANGE, 4) +
    go(128, 40, 128, 66, BLUE, 4) +
    lab(200, 218, 'hai dây, hai hàng vạch', 'two loops, two scales', ORANGE),
    252
  );

  /* ---------- learning part 3: loop bears all loads, fair weighing ---------- */
  var figCarry = card(
    go(136, 62, 136, 22, GREEN, 6) +
    steelyard(136, 96, {
      shortLen: 52, longLen: 196, tiltDeg: 0, loopH: 22,
      wtDist: 148, wtSize: 16, wtRope: 20,
      load: { kind: 'sack', w: 40, h: 36 }
    }) +
    go(46, 114, 46, 180, RED, 5) +
    go(318, 114, 318, 138, BLUE, 5) +
    lab(200, 218, 'dây xách đỡ tất cả', 'loop bears all loads', GREEN),
    252
  );

  var figFair = card(
    path('M28,96 H334', GREY, 2, ' stroke-dasharray="5 5"') +
    steelyard(108, 96, {
      shortLen: 44, longLen: 196, tiltDeg: 0, loopH: 24,
      wtDist: 126, wtSize: 16, wtRope: 22,
      load: { kind: 'basket', w: 36, h: 28, count: 3 }
    }) +
    dot(356, 96, 20, '#dcfce7', GREEN) +
    path('M346,96 L353,103 L366,89', GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"') +
    lab(200, 218, 'cân đúng: công bằng', 'true scale: fair trade', GREEN),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    go(60, 56, 60, 28, GREEN, 4) +
    steelyard(60, 84, {
      shortLen: 26, longLen: 112, tiltDeg: 0, loopH: 18,
      wtDist: 82, wtSize: 12, wtRope: 18,
      load: { kind: 'sack', w: 24, h: 24 }
    }) +
    path('M224,62 H372', '#78350f', 7, ' stroke-linecap="round"') +
    path('M224,62 H372', WOOD_LIGHT, 3.5, ' stroke-linecap="round"') +
    path('M250,56 V68 M285,56 V68 M320,56 V68 M355,56 V68', '#fef9c3', 2.2) +
    poly('298,92 276,134 320,134', '#fef08a', RED, 3.5) +
    path('M298,106 V119', RED, 3.5, ' stroke-linecap="round"') +
    dot(298, 127, 2.5, RED) +
    path('M200,14 V152', GREY, 2) +
    lab(100, 180, 'cân moment', 'match moment', BLUE) +
    lab(300, 180, 'vạch cách đều', 'even marks', BLUE) +
    lab(100, 232, 'dây đỡ hết', 'loop bears all', GREEN) +
    lab(300, 232, 'đứng ra xa', 'stand clear', ORANGE),
    274
  );

  /* ---------- question figures (NO answers leaked!) ---------- */
  var figC1 = card(
    lab(100, 26, 'khoai 20 kg', '20 kg sack', RED) +
    lab(296, 26, 'quả 2 kg', '2 kg wt', BLUE) +
    steelyard(114, 104, {
      shortLen: 44, longLen: 210, tiltDeg: 0, loopH: 24,
      wtDist: 176, wtSize: 16, wtRope: 22,
      load: { kind: 'sack', w: 46, h: 40 }
    }) +
    same(206, 80, '?', RED, 32) +
    lab(200, 218, 'vì sao vẫn giữ ngang?', 'how does it balance?', RED),
    252
  );

  var figC2 = card(
    steelyard(110, 108, {
      shortLen: 46, longLen: 204, tiltDeg: 16, loopH: 24,
      wtDist: 72, wtSize: 16, wtRope: 22,
      load: { kind: 'basket', w: 38, h: 28, itemCol: ORANGE, count: 4 }
    }) +
    go(30, 106, 30, 152, RED, 5) +
    same(352, 86, '?', RED, 36) +
    lab(200, 218, 'móc chúc xuống: làm gì?', 'hook dips: what next?', RED),
    252
  );

  /* figP1: connect question — top shows 1 sack with weight at d (96 px from O), bottom shows 2× load with ? */
  var figP1 = card(
    same(152, 26, 'd', BLUE, 22) +
    path('M104,38 H200 M104,34 V42 M200,34 V42', BLUE, 2.2) +
    steelyard(104, 60, {
      shortLen: 40, longLen: 196, tiltDeg: 0, loopH: 14,
      wtDist: 96, wtSize: 14, wtRope: 16,
      load: { kind: 'sack', w: 26, h: 22, rope: 8 }
    }) +
    lab(352, 54, '1 bao', '1 sack', BLUE) +
    path('M16,116 H384', GREY, 2) +
    same(200, 150, '?', RED, 28) +
    steelyard(104, 170, {
      shortLen: 40, longLen: 196, tiltDeg: 0, loopH: 16,
      noWeight: true,
      load: { kind: 'sack', w: 42, h: 32, rope: 8 }
    }) +
    lab(352, 166, '2 bao', '2 sacks', RED) +
    lab(200, 250, 'quả cân ở cách bao xa?', 'how far for the weight?', RED),
    286
  );

  var figP2 = card(
    lab(104, 26, 'gạo 20 kg', '20 kg rice', BLUE) +
    lab(298, 26, 'quả 20 kg ?', '20 kg wt ?', RED) +
    steelyard(114, 104, {
      shortLen: 44, longLen: 210, tiltDeg: 0, loopH: 24,
      wtDist: 176, wtSize: 16, wtRope: 22,
      load: { kind: 'sack', w: 46, h: 40 }
    }) +
    lab(200, 218, 'có cần quả cân 20 kg?', 'must weight be 20 kg?', RED),
    252
  );

  var figP3 = card(
    path('M36,74 H164', '#78350f', 7, ' stroke-linecap="round"') +
    path('M36,74 H164', WOOD_LIGHT, 3.5, ' stroke-linecap="round"') +
    weight(100, 74, { rope: 26, size: 28, fill: '#475569' }) +
    path('M236,74 H364', '#78350f', 7, ' stroke-linecap="round"') +
    path('M236,74 H364', WOOD_LIGHT, 3.5, ' stroke-linecap="round"') +
    weight(284, 74, { rope: 26, size: 15, fill: '#94a3b8' }) +
    same(348, 128, '?', RED, 34) +
    path('M200,14 V192', GREY, 2) +
    lab(100, 218, 'quả cân cũ', 'old weight', BLUE) +
    lab(300, 218, 'quả nhẹ hơn', 'lighter one', RED),
    252
  );

  /* figP4: exact scale 4 px/cm from loop O at x = 100 (hook at 80 -> 5 cm, weight at 340 -> 60 cm).
   * Prints ONLY given values, never the answer (24) or intermediates (120, 12, 26). */
  var figP4 = card(
    same(66, 32, '5 cm', RED, 22) +
    same(220, 32, '60 cm', BLUE, 22) +
    path('M80,54 H100 M80,48 V60 M100,48 V60', RED, 2.5) +
    path('M100,54 H340 M100,48 V60 M340,48 V60', BLUE, 2.5) +
    steelyard(100, 96, {
      shortLen: 20, longLen: 258, tiltDeg: 0, loopH: 24,
      wtDist: 240, wtSize: 18, wtRope: 22,
      load: { kind: 'sack', w: 38, h: 36, rope: 12 }
    }) +
    lab(94, 184, 'hàng ? kg', 'load ? kg', RED) +
    lab(326, 184, 'quả 2 kg', '2 kg wt', BLUE) +
    lab(200, 242, 'cán ngang: hàng mấy kg?', 'level: how many kg?', RED),
    276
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

  /* figP6: neutral table of four made-up steelyards; every row shares identical styling */
  var P6_ROWS = [
    ['A', 6, 2, 120],
    ['B', 4, 3, 88],
    ['C', 10, 5, 100],
    ['D', 8, 6, 72]
  ];
  var figP6 = card(
    lab(200, 26, '4 cây cân đòn (giả sử)', '4 steelyards (assumed)', BLUE) +
    lab(104, 74, 'móc cm', 'hook cm', INK) +
    lab(204, 74, 'quả kg', 'wt kg', INK) +
    lab(324, 74, 'xa cm', 'max cm', INK) +
    P6_ROWS.map(function (r, i) {
      var y0 = 112 + i * 60;
      return rect(12, y0, 376, 52, '#ffffff', '#94a3b8', 2, 8,
        ' class="trow" data-scale="' + r[0] + '" data-hook="' + r[1] + '" data-w="' + r[2] + '" data-max="' + r[3] + '"') +
        same(36, y0 + 34, r[0], INK, 22) +
        same(104, y0 + 34, String(r[1]), BLUE, 22) +
        same(204, y0 + 34, String(r[2]), BLUE, 22) +
        same(324, y0 + 34, String(r[3]), BLUE, 22);
    }).join(''),
    368
  );

  var figA1 = card(
    go(94, 40, 94, 66, ORANGE, 4) +
    path('M128,102 V84', '#94a3b8', 2.2) +
    dot(128, 80, 5, '#f8fafc', '#94a3b8') +
    steelyard(94, 102, {
      shortLen: 26, longLen: 222, tiltDeg: 0, loopH: 24,
      wtDist: 168, wtSize: 16, wtRope: 22,
      load: { kind: 'sack', w: 46, h: 40 }
    }) +
    same(354, 68, '?', RED, 36) +
    lab(200, 218, 'vì sao dùng dây gần móc?', 'why use the near loop?', BLUE),
    252
  );

  var figA2 = card(
    steelyard(106, 104, {
      shortLen: 44, longLen: 186, tiltDeg: 0, loopH: 24,
      wtDist: 78, wtSize: 16, wtRope: 22, empty: true
    }) +
    same(346, 86, '?', RED, 36) +
    lab(200, 218, 'kiểm cân cũ thế nào?', 'how to check old scale?', RED),
    252
  );

  /* figA3: neutral drawing of two bearers carrying a pole with the steelyard (pig basket + small weight) + ?.
   * NO force arrows, NO green/red answer cues! */
  function bearer(cx, armX) {
    return path('M' + (cx - 5) + ',130 L' + (cx - 8) + ',188 M' + (cx + 5) + ',130 L' + (cx + 8) + ',188', LINE, 4, ' stroke-linecap="round"') +
      rect(cx - 9, 72, 18, 58, cx < 100 ? BLUE : ORANGE, INK, 1.8, 5) +
      dot(cx, 54, 9, '#fdba74', INK) +
      path('M' + cx + ',82 L' + armX + ',66', LINE, 3.6, ' stroke-linecap="round"');
  }
  var figA3 = card(
    path('M12,188 H388', GREY, 2) +
    bearer(28, 38) +
    bearer(334, 324) +
    rect(24, 62, 314, 8, BAMBOO, BAMBOO_DARK, 2, 4) +
    steelyard(124, 98, {
      shortLen: 42, longLen: 176, tiltDeg: 0, loopH: 30, noTopRing: true,
      wtDist: 146, wtSize: 15, wtRope: 22,
      load: { kind: 'pig', w: 50, h: 38 }
    }) +
    dot(124, 66, 6, '#f8fafc', INK) +
    same(374, 52, '?', RED, 34) +
    lab(200, 218, 'hai người gánh mấy phần?', 'how much do they bear?', RED),
    252
  );

  var altMoment = q('Thanh cân đòn nằm ngang treo tại điểm tựa O, bên ngắn d₁ có lực F₁ lớn, bên dài d₂ có lực F₂ nhỏ, phía trên ghi M = F · d.',
    'A level steelyard beam suspended at pivot O with a large force F₁ on the short side d₁ and a small force F₂ on the long side d₂, labelled M = F · d above.');
  var altEven = q('Cán cân đòn có điểm tựa O ở bên trái và các vạch 1, 2, 3, 4 khắc cách đều nhau dọc theo phần cán dài.',
    'A steelyard beam with pivot O on the left and marks 1, 2, 3, 4 spaced evenly along the long arm.');
  var altCarry = q('Cây cân đòn treo bao hàng ở móc và quả cân ở đầu dài, mũi tên xanh hướng lên ở dây xách đỡ cả hai bên.',
    'A steelyard with a sack on the hook and a sliding weight on the long arm, with a green upward arrow at the loop bearing everything.');
  var altFair = q('Cây cân đòn nằm ngang hẳn theo đường nét đứt với rổ hàng và quả cân trượt, bên phải có dấu tích xanh.',
    'A steelyard resting completely level along a dashed line with a basket and sliding weight, with a green checkmark on the right.');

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
    id: 'p8-steelyard',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Đòn bẩy và moment lực. Nhờ đâu một quả cân nhỏ trượt dọc cán cân được vật nặng?',
      'An extension of Levers and moments. How does sliding one small weight along a long beam weigh heavy loads?'),
    terms: [
      q('cân đòn (cân treo)', 'steelyard'),
      q('cán cân', 'scale beam'),
      q('dây xách (khoen xách)', 'lifting loop'),
      q('quả cân trượt', 'sliding counterweight'),
      q('moment lực', 'moment of a force')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Minh Kha Property', verified: '2026-12-30', title: q('Xem một cây cân đòn ngày trước', 'A look at an old Vietnamese steelyard (Vietnamese)'), url: 'https://www.youtube.com/watch?v=NoUuNYmboCg' },
      { kind: 'video', lang: 'en', source: 'Every Tool', verified: '2026-12-29', title: q('Phục hồi một cây cân đòn cũ (tiếng Anh)', 'Restoring an old steelyard'), url: 'https://www.youtube.com/watch?v=9eZM2wEpGqw' }
    ],
    steps: {
      hook: {
        scenario: q('Ở nhiều chợ và nhà nuôi lợn miền Tây ngày trước, người ta dùng cân đòn: loại xách tay cân 4–5 kg, loại lớn cân tới 100 kg, có khoen xỏ cây tre cho hai người khiêng và người thứ ba trượt một quả cân nhỏ dọc cán dài.',
          'At markets and pig farms in the Mekong Delta, people used steelyards: hand models weighing 4–5 kg and large ones up to 100 kg lifted on a bamboo pole by two people while a third slid a small weight along the beam.'),
        prompt: q('Khi cân những bao hàng nặng gấp nhiều lần quả cân nhỏ đi kèm, người bán có phải thay sang quả cân nặng hơn không?',
          'To weigh sacks several times heavier than the small weight on the beam, must the seller switch to a heavier weight?'),
        figure: {
          svg: figHook,
          alt: q('Cây cân đòn lớn treo trên đòn tre: đầu ngắn móc rọ đựng con lợn, đầu dài treo một quả cân nhỏ, bên phải có dấu hỏi.',
            'A large steelyard hanging from a bamboo pole: a pig carrier on the short hook end, a small weight on the long beam, and a question mark on the right.')
        },
        options: [
          { text: q('Có, cứ đổi bao nặng hơn là phải thay quả cân nặng hơn', 'Yes, a heavier sack always needs a heavier sliding weight') },
          { text: q('Không, vẫn dùng một quả cân nhỏ ấy nhưng trượt nó dọc cán', 'No, keep the same small weight and slide it along the beam') },
          { text: q('Có, phải tháo móc ra thay sang móc lớn hơn rồi mới cân', 'Yes, you must swap in a larger hook before weighing it') }
        ],
        answer: 1,
        reveal: q('Không cần thay quả cân. Cây cân đòn chỉ đi với một quả cân nhỏ, nhưng trượt nó tới những chỗ khác nhau trên cán dài vẫn giữ ngang được vật nặng tới hàng chục kilôgam. Nhờ quy luật nào mà quả cân nhỏ làm được điều đó?',
          'No switch is needed. One steelyard uses just one small weight, yet sliding it to different spots along the long beam balances loads of tens of kilograms. What rule lets such a small weight do that?')
      },
      explore: {
        intro: q('Hai trò dưới đây giúp con đoán vị trí quả cân và đọc dấu hiệu trên cân đòn. Mọi ca đều là mô hình giả sử. Con đoán trước rồi hình mới đổi. Mỗi câu chỉ tính lần đoán đầu.',
          'Both games let you predict the weight’s balance spot and read clues on a steelyard. Every case is a made-up model. Guess first before the picture updates. Only your first guess of each case counts.'),
        widget: 'p8-steelyard/lab',
        tasks: [
          { id: 'p8st-t1', auto: true, text: q('Mở Quả cân phải ra xa hơn hay lại gần? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Weight farther out or closer in? Get 4 cases right on the first guess.') },
          { id: 'p8st-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell? Get 4 cases right on the first guess.') },
          { id: 'p8st-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trên cùng một cây cân đòn, khi hàng nặng hơn hoặc nhẹ hơn thì vị trí quả cân lúc cán ngang đổi ra sao?', 'Answer for yourself, then tick: on the same steelyard, how does the level spot of the weight change when the load gets heavier or lighter?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cân đòn hoạt động như đòn bẩy ra sao?', 'How does a steelyard work as a lever?'),
            items: [
              {
                svg: figParts,
                alt: q('Cây cân đòn gồm cán dài khắc vạch, móc treo bao hàng ở đầu ngắn, dây xách gần móc và quả cân trượt ở đầu dài.',
                  'A steelyard showing its marked long beam, short-end hook with a sack, nearby lifting loop, and sliding weight.'),
                text: q('Cân đòn có cán dài khắc vạch, móc treo hàng ở đầu ngắn, dây xách gần móc và quả cân trượt.',
                  'A steelyard has a marked beam, a load hook at the short end, a nearby loop and a sliding weight.')
              },
              {
                svg: figMoment,
                alt: altMoment,
                text: q('Dây xách là điểm tựa. Moment lực bằng lực nhân khoảng cách từ điểm tựa tới chỗ treo.',
                  'The loop is the pivot. Moment equals force times the distance from the pivot to where it hangs.')
              },
              {
                svg: figMassLink,
                alt: q('Bên trái vật nặng 1 lần có mũi tên kéo xuống ngắn; bên phải vật nặng 2 lần có mũi tên kéo dài gấp đôi.',
                  'On the left a 1× mass has a short downward arrow; on the right a 2× mass has a downward arrow twice as long.'),
                text: q('Cùng một nơi, vật nặng gấp mấy lần thì lực kéo gấp bấy nhiêu lần, nên so bằng kg cũng được.',
                  'At one place, mass and downward pull scale together, so comparing in kg works just as well.')
              },
              {
                svg: figLevel,
                alt: q('Cây cân đòn nằm ngang theo đường nét đứt: bao hàng kéo đầu ngắn xuống, quả cân kéo đầu dài xuống.',
                  'A steelyard resting level along a dashed line: the sack pulls the short end down and the weight pulls the long end down.'),
                text: q('Hàng kéo đầu ngắn xuống, quả cân kéo đầu dài xuống. Khi hai moment bằng nhau, cán nằm ngang.',
                  'The load pulls the short end and the weight pulls the long end. Equal moments keep the beam level.')
              }
            ]
          },
          {
            type: 'callout', kind: 'model',
            text: q('Trong các bài tính, ta coi cán đã chỉnh thăng bằng khi chưa treo hàng và bỏ qua ma sát ở dây xách.',
              'In sums here, treat the unloaded beam as balanced at zero and ignore friction at the lifting loop.')
          },
          {
            type: 'check',
            question: mc('p8st-c1', 'explain',
              q('Giả sử ở chợ, quả cân 2 kg giữ ngang được bao khoai 20 kg treo ở móc. Vì sao quả cân nhỏ hơn nhiều mà vẫn cân bằng được?',
                'Suppose at a market a 2 kg sliding weight balances a 20 kg sack of potatoes on the hook. How can such a small weight balance it?'),
              [
                [q('Quả cân bằng sắt đặc hơn khoai nên luôn tạo lực kéo xuống mạnh hơn', 'The iron weight is denser than potatoes so it pulls down harder'),
                  q('2 kg sắt và 2 kg khoai nặng bằng nhau. Vậy 2 kg sắt có kéo mạnh hơn 20 kg khoai không?', '2 kg of iron and 2 kg of potatoes weigh the same. Can 2 kg of iron outpull 20 kg of potatoes?')],
                [q('Quả cân ở xa dây xách hơn bao khoai nhiều nên hai moment vẫn bằng nhau', 'The weight sits much farther from the loop so both moments match'),
                  q('Cánh tay đòn dài gấp mười bù cho khối lượng nhỏ hơn mười lần.', 'A ten-times longer lever arm makes up for a ten-times smaller mass.'), true],
                [q('Dây xách tự đỡ mất phần lớn bao khoai nên phía móc chỉ còn kéo xuống 2 kg', 'The loop takes off most of the sack so only 2 kg pulls on the hook'),
                  q('Bao khoai vẫn treo nguyên trên móc. Dây xách là điểm tựa chứ có làm khoai nhẹ đi đâu.', 'The sack still hangs full on the hook. The loop is the pivot; it does not lighten the potatoes.')]
              ],
              q('Để cán nằm ngang, moment hai bên dây xách phải bằng nhau. Quả cân nhẹ hơn mười lần nhưng ở xa dây xách gấp mười lần so với móc nên hai moment vẫn khớp nhau.',
                'To stay level, moments on both sides of the loop must match. The weight is ten times lighter but sits ten times farther from the loop, so both moments match.'),
              {
                svg: figC1,
                alt: q('Cây cân đòn nằm ngang với bao khoai 20 kg ở đầu ngắn, quả cân 2 kg ở đầu dài và dấu hỏi ở giữa.',
                  'A level steelyard with a 20 kg potato sack on the short end, a 2 kg weight on the long end, and a question mark.')
              })
          },
          {
            type: 'chain',
            title: q('Vì sao các vạch trên cán cách đều nhau?', 'Why are the marks evenly spaced?'),
            items: [
              {
                svg: figScale,
                alt: q('Bên trái treo bao hàng nhẹ, quả cân nằm gần dây xách. Bên phải treo bao hàng nặng, quả cân nằm xa hơn.',
                  'On the left a light sack balances with the weight near the loop. On the right a heavy sack balances farther out.'),
                text: q('Quả cân và chỗ móc không đổi, nên mỗi vị trí của quả cân trên cán ứng với đúng một khối lượng.',
                  'With fixed weight and hook spot, each position of the weight along the beam matches one exact mass.')
              },
              {
                svg: figEvenMarks,
                alt: altEven,
                text: q('Hàng nặng thêm bao nhiêu lần thì vị trí cân bằng xa thêm bấy nhiêu lần, nên các vạch cách đều.',
                  'Multiplying the load multiplies the balance distance by the same factor, so the marks are evenly spaced.')
              },
              {
                svg: figTwoLoops,
                alt: q('Cây cân đòn có hai dây xách ở gần móc và hai hàng vạch khắc riêng dọc theo phần cán dài.',
                  'A steelyard with two lifting loops near the hook and two separate rows of marks along the long beam.'),
                text: q('Nhiều cây cân có hai dây xách cho tầm hàng nhẹ và hàng nặng; mỗi dây có một hàng vạch riêng.',
                  'Many steelyards have two lifting loops for lighter and heavier loads, each with its own row of marks.')
              }
            ]
          },
          {
            type: 'callout', kind: 'real',
            text: q('Cân đòn có từ khoảng 200 năm trước Công nguyên; ở Nam Bộ thế kỉ XX rất phổ biến, làng Cái Dầu (An Giang) từng nổi tiếng làm cân.',
              'Steelyards date back to around 200 BCE; in 20th-century southern Vietnam they were widespread, with Cai Dau (An Giang) famed for making them.')
          },
          {
            type: 'check',
            question: mc('p8st-c2', 'real-world',
              q('Giả sử treo rổ cam lên móc, nhấc dây xách lên thấy phía móc chúc xuống còn cán dài ngỏng lên. Con cần làm gì để đọc đúng khối lượng?',
                'Suppose you hang a basket of oranges on the hook, lift the loop, and the hook dips while the beam tips up. What should you do to read accurately?'),
              [
                [q('Đẩy quả cân ra xa dây xách tới khi cán nằm ngang', 'Slide the weight farther out until the beam is level'),
                  q('Đẩy ra xa làm tăng moment phía quả cân cho tới khi kéo cán về ngang.', 'Moving it farther raises the weight’s moment until the beam levels out.'), true],
                [q('Kéo quả cân lại gần dây xách hơn cho gọn tay cân', 'Pull the weight closer in toward the lifting loop'),
                  q('Phía rổ cam đang thắng thế. Kéo quả cân lại gần thì moment phía quả cân mạnh lên hay yếu đi?', 'The orange side is already winning. Moving the weight closer makes its moment stronger or weaker?')],
                [q('Đọc luôn vạch dây quả cân đang đứng, không cần chỉnh', 'Read the mark right away without adjusting the weight'),
                  q('Vạch trên cán chỉ đúng khi hai moment cân bằng nhau. Cán đang nghiêng thì hai bên đã bằng nhau chưa?', 'The marks apply only when both moments balance. While the beam tilts, are the two sides equal yet?')],
                [q('Ấn nhẹ tay lên cuối cán cho nằm ngang rồi đọc số', 'Press down gently on the beam tip to level it and read'),
                  q('Lực ấn của tay góp thêm moment không có trên vạch khắc. Số đọc lúc đó có còn của riêng rổ cam không?', 'Your hand adds extra moment not counted in the marks. Does the reading still match just the oranges?')]
              ],
              q('Phía móc chúc xuống chứng tỏ moment của rổ cam đang lớn hơn moment của quả cân. Phải đẩy quả cân ra xa dây xách hơn cho tới khi cán nằm ngang và đứng yên rồi mới đọc vạch.',
                'The dipping hook shows the oranges have a larger moment than the weight. Slide the weight farther from the loop until the beam rests level and still before reading.'),
              {
                svg: figC2,
                alt: q('Cây cân đòn nghiêng hẳn: đầu móc treo rổ cam chúc xuống theo mũi tên đỏ, cán dài ngỏng lên kèm dấu hỏi.',
                  'A tilted steelyard: the hook holding an orange basket dips down with a red arrow while the long beam tips up beside a question mark.')
              })
          },
          {
            type: 'chain',
            title: q('Dây xách gánh tất cả và giữ cân công bằng', 'What the loop bears and fair weighing'),
            items: [
              {
                svg: figCarry,
                alt: altCarry,
                text: q('Dây xách hay đòn khiêng ở điểm tựa phải đỡ cả hàng, quả cân lẫn cán cân.',
                  'The loop or pole at the pivot bears everything: the load, the sliding weight and the beam.')
              },
              {
                svg: figFair,
                alt: altFair,
                text: q('Cho dư là cân già, thiếu là cân non; dùng đúng quả cân giúp đo chuẩn, công bằng cho hai bên.',
                  'Giving extra is over-weighing, short is under-weighing; using the matched weight keeps weighing fair for both sides.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Quả cân nhỏ giữ ngang được con lợn nên con lợn nhẹ đi? Không. Quả cân chỉ cân bằng quay, sức nặng cả bộ vẫn dồn lên điểm tựa.',
              'Does the small weight make the pig lighter? No. It only balances rotation; the full weight of everything still loads the pivot.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Cán cân hơi nghiêng vẫn đọc đại vạch được? Không. Chỉ khi cán nằm ngang và đứng yên thì hai moment mới thật sự bằng nhau.',
              'Can you read a tilted beam roughly? No. Only when the beam rests level and still do the two opposite moments truly match.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Không đứng dưới hàng đang treo và không đu lên cán cân. Quả cân rơi có thể dập chân; cân lớn chỉ để người lớn khiêng.',
              'Never stand under hanging loads or swing on the beam. A dropped weight can crush toes; only adults should carry large steelyards.')
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Bên trái là cân đòn cân moment với dây xách đỡ tất cả. Bên phải là các vạch chia cách đều và biển cảnh báo đứng ra xa.',
            'On the left, a steelyard balancing moments with the loop bearing all loads. On the right, evenly spaced marks and a stand-clear warning sign.')
        },
        keyPoints: [
          { svg: figMoment, alt: altMoment, text: q('Cân đòn là đòn bẩy; cán ngang khi hai moment bằng nhau.', 'A steelyard is a lever; it sits level when both moments match.') },
          { svg: figEvenMarks, alt: altEven, text: q('Mỗi vị trí quả cân ứng một khối lượng; các vạch cách đều.', 'Each weight spot matches one mass; the beam marks sit evenly spaced.') },
          { svg: figCarry, alt: altCarry, text: q('Dây xách đỡ cả hàng, quả cân và cán, không làm nhẹ hàng.', 'The loop bears load, weight and beam; the load stays just as heavy.') },
          { svg: figFair, alt: altFair, text: q('Dùng đúng quả cân, đọc lúc cán ngang yên để công bằng.', 'Use the matched weight and read when level and still for fairness.') }
        ],
        links: [
          { lesson: 'p8-lever', note: q('Bài này mở rộng bài Đòn bẩy và moment lực: cân đòn hoạt động nhờ cân bằng hai moment quanh dây xách.', 'This extends Levers and moments: a steelyard works by balancing two moments around the lifting loop.') },
          { lesson: 'p8-density', note: q('Muốn tính khối lượng riêng của một vật, trước hết cần đo khối lượng theo kg; cân đòn là một dụng cụ đo khối lượng.', 'To compute density, you first measure mass in kg; a steelyard is one tool for measuring mass.') }
        ]
      },
      practice: {
        questions: [
          mc('p8st-p1', 'connect',
            q('Nối với bài Đòn bẩy. Giả sử trên cùng cây cân đòn, con thay bao hàng bằng bao nặng gấp đôi. Để cán ngang, quả cân phải cách dây xách bao xa so với lúc đầu?',
              'Link to Levers. Suppose on the same steelyard you swap the sack for one twice as heavy. To keep the beam level, how far from the loop must the weight sit?'),
            [
              [q('Gấp bốn lần khoảng cách lúc đầu', 'Four times farther than at first'),
                q('Bao hàng mới tăng gấp đôi chứ không gấp bốn. Moment phía quả cân cần tăng mấy lần?', 'The load doubled rather than quadrupling. By what factor must the weight’s moment grow?')],
              [q('Giữ nguyên khoảng cách như lúc đầu', 'The exact same distance as at first'),
                q('Bao hàng nặng gấp đôi làm moment phía móc tăng gấp đôi. Quả cân đứng yên có giữ ngang được không?', 'Doubling the sack doubles the hook-side moment. Can an unmoved weight still balance it?')],
              [q('Gấp đôi khoảng cách như lúc đầu', 'Twice as far away as at first'),
                q('Quả cân không đổi, nên cánh tay đòn gấp đôi mới tạo moment gấp đôi.', 'With the same weight, doubling the lever arm doubles its moment to match.'), true],
              [q('Một nửa khoảng cách lúc đầu', 'Half as far away as at first'),
                q('Đưa quả cân lại gần một nửa thì moment phía quả cân tăng lên hay giảm đi một nửa?', 'Moving the weight half as far makes its moment grow or shrink by half?')]
            ],
            q('Moment bằng lực nhân khoảng cách. Bao hàng nặng gấp đôi làm moment phía móc gấp đôi. Vì quả cân giữ nguyên, cánh tay đòn của quả cân phải gấp đôi để hai moment bằng nhau.',
              'Moment equals force times distance. A sack twice as heavy doubles the hook-side moment. With the same weight, its lever arm must double so both moments match.'),
            {
              svg: figP1,
              alt: q('Hình trên: cân đòn treo 1 bao hàng, quả cân đặt cách dây xách một đoạn d. Hình dưới: treo bao nặng gấp đôi, chưa đặt quả cân và có dấu hỏi.',
                'Top: a steelyard with 1 sack balanced by the weight at distance d. Bottom: a sack twice as heavy with the weight spot marked by a question mark.')
            }),
          mc('p8st-p2', 'find-error',
            q('Giả sử cân bao gạo 20 kg bằng cân đòn. Bạn Minh nói: “Bao gạo 20 kg thì phải có quả cân 20 kg mới giữ ngang được, như cân đĩa.” Minh nhầm ở đâu?',
              'Suppose a 20 kg rice sack is weighed on a steelyard. Minh says: “A 20 kg sack needs a 20 kg weight to balance, like a pan scale.” Where is Minh wrong?'),
            [
              [q('Cân đòn không cần lực kéo của quả cân, chỉ cần móc hàng là tự ngang', 'A steelyard needs no sliding weight at all; the hook alone levels the beam'),
                q('Nếu tháo hẳn quả cân ra khỏi cán, bao gạo 20 kg sẽ kéo đầu móc đi đâu?', 'If you take the sliding weight off completely, which way will the 20 kg sack pull the hook?')],
              [q('Cân đĩa cũng chỉ cần một quả cân nhỏ xíu để cân bao gạo nặng 20 kg', 'A pan scale also needs just one tiny weight to balance a 20 kg sack'),
                q('Trên cân đĩa hai tay đòn bằng nhau, một quả cân nhỏ có giữ ngang nổi bao gạo 20 kg không?', 'On an equal-arm pan scale, can one tiny weight balance a 20 kg sack of rice?')],
              [q('Trên cân đòn, quả cân luôn phải nặng gấp đôi bao gạo thì cán mới ngang', 'On a steelyard, the sliding weight must weigh twice the rice sack'),
                q('Quả cân nằm ở phía cán dài hơn móc rất nhiều. Nó cần nặng hơn hay nhẹ hơn bao gạo?', 'The weight sits much farther from the loop than the hook does. Should it be heavier or lighter?')],
              [q('Cân đòn có phía quả cân dài hơn nhiều phía móc nên không cần nặng bằng', 'A steelyard’s weight arm is much longer, so the weight need not match'),
                q('Cân bằng dựa vào moment bằng nhau, không đòi hai khối lượng bằng nhau như cân đĩa.', 'Balance needs equal moments, not equal masses as on an equal-arm pan scale.'), true]
            ],
            q('Cân đĩa có hai cánh tay đòn bằng nhau nên quả cân phải nặng bằng hàng. Còn cân đòn đặt quả cân xa dây xách hơn móc rất nhiều, nên quả cân nhẹ hơn nhiều vẫn tạo đủ moment giữ ngang bao gạo 20 kg.',
              'An equal-arm pan scale needs a weight matching the load. A steelyard puts its weight much farther from the loop than the hook, so a much lighter weight still matches the 20 kg sack’s moment.'),
            {
              svg: figP2,
              alt: q('Cây cân đòn nằm ngang treo bao gạo 20 kg ở đầu ngắn, đầu dài có nhãn quả 20 kg kèm dấu hỏi.',
                'A level steelyard with a 20 kg rice sack on the short end and a label asking if the weight must be 20 kg on the long end.')
            }),
          mc('p8st-p3', 'what-if',
            q('Giả sử quả cân cũ bị mất, người bán thay bằng một quả cân khác nhẹ hơn nhưng vẫn đọc theo hàng vạch cũ trên cán. Số đọc được so với khối lượng thật của hàng thế nào?',
              'Suppose the original weight is lost and the seller hangs a lighter weight while still reading the old marks on the beam. How does the reading compare with the true mass?'),
            [
              [q('Lớn hơn khối lượng thật của hàng', 'Larger than the load’s true mass'),
                q('Quả cân nhẹ hơn phải trượt ra xa dây xách hơn mới đủ moment, nên rơi vào vạch số lớn hơn.', 'A lighter weight must slide farther from the loop for the same moment, landing on a higher mark.'), true],
              [q('Nhỏ hơn khối lượng thật của hàng', 'Less than the load’s true mass'),
                q('Quả cân nhẹ đi thì muốn tạo lại đúng moment cũ, nó phải ở gần dây xách hơn hay xa hơn?', 'With a lighter weight, to recreate the same moment, must it sit closer to the loop or farther out?')],
              [q('Vẫn đúng bằng khối lượng thật của hàng', 'Still equal to the load’s true mass'),
                q('Hàng vạch cũ được khắc theo khối lượng quả cân cũ. Đổi quả cân nhẹ hơn thì vị trí cân bằng có còn chỗ cũ không?', 'The old marks were set for the original weight. With a lighter weight, does the balance spot stay the same?')],
              [q('Lúc lớn hơn lúc nhỏ hơn tuỳ từng món', 'Sometimes larger, sometimes smaller'),
                q('Với bất kì món hàng nào, quả cân nhẹ hơn đều cần cánh tay đòn dài thêm hay ngắn bớt đi?', 'For any load at all, does a lighter weight always need a longer or shorter lever arm?')]
            ],
            q('Để cân bằng moment phía hàng, quả cân nhẹ hơn phải trượt ra xa dây xách hơn so với quả cân cũ. Trên hàng vạch cũ, vị trí càng xa ứng với số càng lớn nên số đọc được lớn hơn khối lượng thật.',
              'To balance the load’s moment, a lighter weight must move farther from the loop than the old one. Farther out means higher numbers on the old scale, so the reading exceeds the true mass.'),
            {
              svg: figP3,
              alt: q('Bên trái là quả cân cũ lớn hơn. Bên phải là quả cân thay thế nhỏ và nhẹ hơn kèm dấu hỏi.',
                'On the left is the larger original weight. On the right is a smaller, lighter replacement weight with a question mark.')
            }),
          {
            id: 'p8st-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử cân đòn đã chỉnh thăng bằng khi chưa treo gì. Móc hàng cách dây xách 5 cm, quả cân 2 kg đặt cách dây xách 60 cm thì cán ngang. Hàng nặng bao nhiêu kilôgam?',
              'Suppose a steelyard is balanced when empty. The hook sits 5 cm from the loop, and a 2 kg weight sits 60 cm from the loop to keep it level. What is the load’s mass in kg?'),
            figure: {
              svg: figP4,
              alt: q('Sơ đồ cân đòn nằm ngang với số liệu giả sử: móc hàng cách dây xách 5 cm bên trái, quả cân 2 kg cách dây xách 60 cm bên phải, hỏi hàng mấy kg.',
                'A level steelyard diagram with assumed data: hook 5 cm left of the loop, 2 kg weight 60 cm right of the loop, asking the load’s mass in kg.')
            },
            answer: 24, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 120, feedback: q('120 là tích 2 × 60 ở phía quả cân. Con nhớ chia tiếp cho khoảng cách 5 cm từ móc tới dây xách nhé.', '120 is the product 2 × 60 on the weight side. Now divide by the hook’s 5 cm distance from the loop.') },
              { value: 12, feedback: q('12 mới là số lần quả cân xa dây xách hơn móc (60 : 5). Con đã nhân với khối lượng quả cân 2 kg chưa?', '12 is only how many times farther the weight sits (60 / 5). Did you multiply by the 2 kg weight?') },
              { value: 26, feedback: q('Con đã cộng thêm quả cân 2 kg vào khối lượng hàng. Quả cân chỉ cân bằng moment chứ không nằm chung trên móc.', 'You added the 2 kg weight onto the load. The weight balances moment on the other side, not on the hook.') }
            ],
            wrongFeedback: q('Khi cán ngang, tích khối lượng nhân khoảng cách tới dây xách ở hai bên phải bằng nhau.', 'When level, mass times distance to the loop must be equal on both sides.'),
            hint: q('Quả cân ở xa dây xách gấp mấy lần móc hàng, thì hàng nặng gấp bấy nhiêu lần quả cân.', 'However many times farther the weight sits than the hook, the load is that many times heavier.'),
            explain: q('Cán nằm ngang nên tích hai bên dây xách bằng nhau: m × 5 = 2 × 60 = 120. Suy ra khối lượng hàng là 120 : 5 = 24 kg.',
              'Level balance gives equal products on both sides: m × 5 = 2 × 60 = 120. So the load’s mass is 120 / 5 = 24 kg.')
          },
          {
            id: 'p8st-p5', type: 'order', kind: 'explain',
            prompt: q('Xếp năm bước của một lần cân hàng bằng cân đòn theo đúng thứ tự xảy ra.',
              'Put these five steps of weighing goods with a steelyard in the order they happen.'),
            figure: {
              svg: figP5,
              alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên theo hàng ngang.',
                'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows in a row.')
            },
            items: [
              { text: q('Treo bao hàng vào móc ở đầu ngắn của cây cân', 'Hang the sack on the hook at the short end of the beam') },
              { text: q('Nhấc dây xách cho cả hàng lẫn cán rời hẳn mặt đất', 'Lift the loop so both load and beam clear the ground') },
              { text: q('Đẩy quả cân trượt dọc theo phần cán dài có khắc vạch', 'Slide the weight along the marked long part of the beam') },
              { text: q('Chờ cán cân nằm ngang hẳn và đứng yên không đung đưa', 'Wait for the beam to settle level and completely still') },
              { text: q('Đọc vạch khắc ngay tại chỗ sợi dây treo quả cân', 'Read the mark right at the weight’s hanging string') }
            ],
            wrongFeedback: q('Con hình dung từng thao tác từ lúc móc hàng lên, nhấc cân, chỉnh quả cân tới khi đọc được số đúng.', 'Picture each action in turn from hooking the load, lifting, sliding the weight, to reading accurately.'),
            hint: q('Chưa nhấc cân khỏi đất đã đẩy quả cân tìm thăng bằng được chưa, và cán còn đung đưa đã nên đọc vạch chưa?', 'Can you balance the beam before lifting it off the ground, or read the mark while it is still swinging?'),
            explain: q('Một lần cân đúng đi từ treo hàng vào móc, nhấc dây xách rời đất, đẩy quả cân dọc cán, chờ cán nằm ngang và đứng yên rồi mới đọc vạch tại chỗ dây quả cân.',
              'Proper weighing goes from hooking the load, lifting off the ground, sliding the weight along the beam, waiting until level and still, to reading the mark at the string.')
          },
          mc('p8st-p6', 'real-world',
            q('Bảng bốn cây cân đòn (giả sử, đã chỉnh thăng bằng) ghi khoảng cách từ móc tới dây xách, khối lượng quả cân và chỗ quả cân ra xa nhất. Cây nào cân được con lợn 58 kg?',
              'The table lists four balanced steelyards (assumed): hook distance, weight mass, and furthest weight reach. Which steelyard can weigh a 58 kg pig?'),
            [
              [q('Cây A vì quả cân trượt ra xa nhất trên cán', 'Scale A because its weight slides farthest'),
                q('Cây A cán dài nhất thật, nhưng 2 × 120 : 6 chỉ được 40 kg, đã đủ 58 kg chưa?', 'Scale A has the longest arm, yet 2 × 120 / 6 is only 40 kg—enough for 58 kg?')],
              [q('Cây B vì mức cân lớn nhất đạt tới 66 kg', 'Scale B because its top limit reaches 66 kg'),
                q('Cây B cân tối đa 3 × 88 : 4 = 66 kg, vượt qua mức 58 kg của con lợn.', 'Scale B weighs up to 3 × 88 / 4 = 66 kg, enough for the 58 kg pig.'), true],
              [q('Cây C vì móc treo nằm xa dây xách nhất', 'Scale C because its hook sits farthest out'),
                q('Móc càng xa dây xách thì moment phía hàng càng lớn. Con tính thử 5 × 100 : 10 xem được mấy kg.', 'A farther hook raises the load’s moment. Compute 5 × 100 / 10 to see its limit in kg.')],
              [q('Cây D vì quả cân đi kèm nặng nhất bảng', 'Scale D because its sliding weight is heaviest'),
                q('Quả cân nặng nhất nhưng cán chỉ ra được 72 cm và móc cách 8 cm. Thử tính 6 × 72 : 8 xem.', 'Its weight is heaviest, yet the arm reaches only 72 cm with an 8 cm hook. Try 6 × 72 / 8.')]
            ],
            q('Tính mức cân lớn nhất của từng cây: A được 2 × 120 : 6 = 40 kg; B được 3 × 88 : 4 = 66 kg; C được 5 × 100 : 10 = 50 kg; D được 6 × 72 : 8 = 54 kg. Chỉ cây B cân được con lợn 58 kg.',
              'Maximum load for each: A gives 2 × 120 / 6 = 40 kg; B gives 3 × 88 / 4 = 66 kg; C gives 5 × 100 / 10 = 50 kg; D gives 6 × 72 / 8 = 54 kg. Only scale B handles 58 kg.'),
            {
              svg: figP6,
              alt: q('Bảng 4 cây cân đòn giả sử gồm khoảng cách móc (cm), quả cân (kg) và tầm xa nhất (cm): A 6, 2, 120; B 4, 3, 88; C 10, 5, 100; D 8, 6, 72.',
                'Table of 4 assumed steelyards with hook distance (cm), weight (kg) and max reach (cm): A 6, 2, 120; B 4, 3, 88; C 10, 5, 100; D 8, 6, 72.')
            })
        ]
      },
      apply: {
        intro: q('Ba tình huống ngoài đời liên quan tới cách dùng và kiểm tra cân đòn. Các tình huống và số liệu đều là giả sử.',
          'Three real-world situations about using and checking a steelyard. The situations and numbers are made up.'),
        questions: [
          mc('p8st-a1', 'real-world',
            q('Giả sử cây cân đòn có hai dây xách, bác lái chuyển sang dùng dây nằm gần móc hàng hơn khi cân bao nặng. Vì sao dây đó giúp cân được bao nặng hơn?',
              'Suppose a steelyard has two lifting loops, and a trader switches to the loop closer to the hook for a heavy sack. Why does that loop handle heavier loads?'),
            [
              [q('Dây gần móc hơn làm quả cân trượt tự nặng thêm gấp đôi lúc cân', 'The nearer loop makes the sliding weight itself weigh twice as much'),
                q('Đổi dây xách có thêm sắt vào quả cân đâu. Điều gì thật sự thay đổi quanh điểm tựa?', 'Switching loops adds no iron to the weight. What actually changes around the pivot?')],
              [q('Dây gần móc hơn đỡ bớt nửa sức nặng của bao hàng nên móc nhẹ đi', 'The nearer loop takes off half the sack’s weight so the hook pulls less'),
                q('Bao hàng vẫn treo nguyên trên móc. Khi điểm tựa dịch gần móc, cánh tay đòn phía hàng ngắn đi hay dài ra?', 'The full sack still hangs on the hook. Shifting the pivot closer shortens or lengthens the load’s arm?')],
              [q('Khoảng cách từ hàng tới điểm tựa ngắn lại nên moment của hàng nhỏ đi', 'The load sits closer to the pivot so its turning moment gets smaller'),
                q('Cánh tay đòn phía hàng ngắn đi làm moment phía hàng nhỏ lại, nên cùng quả cân ấy giữ nổi hàng nặng hơn.', 'Shortening the load’s lever arm cuts its moment, letting the same weight balance a heavier load.'), true],
              [q('Dây gần móc hơn luôn to và chắc hơn nhiều so với sợi dây xách còn lại', 'The nearer loop is always thicker and stronger than the other loop'),
                q('Dây chắc chỉ giúp không đứt dây, chứ có giúp quả cân nhỏ giữ ngang được bao nặng hơn không?', 'A thicker loop prevents snapping, yet does thickness alone let the small weight balance a heavier sack?')]
            ],
            q('Dây xách là điểm tựa. Chọn dây gần móc hơn làm khoảng cách từ hàng tới điểm tựa ngắn lại, nên moment của hàng nhỏ đi. Nhờ vậy cùng một quả cân nhỏ vẫn giữ ngang được bao nặng hơn, và đọc theo hàng vạch của dây đó.',
              'The loop is the pivot. Using the loop closer to the hook shortens the load’s lever arm, reducing its moment. The same small weight can then balance a heavier sack, read on that loop’s own row of marks.'),
            {
              svg: figA1,
              alt: q('Cây cân đòn có hai dây xách, mũi tên cam chỉ vào dây gần móc hàng hơn đang được nâng lên kèm dấu hỏi.',
                'A steelyard with two lifting loops, with an orange arrow pointing to the active loop closer to the hook beside a question mark.')
            }),
          mc('p8st-a2', 'real-world',
            q('Giả sử nhà con mượn được một cây cân đòn cũ và muốn biết cân có đúng không trước khi dùng. Cách kiểm tra nào đáng tin nhất?',
              'Suppose your family borrows an old steelyard and wants to check whether it reads accurately before using it. Which check is most reliable?'),
            [
              [q('Cân thử một bao hàng chưa rõ nặng bao nhiêu hai lần thấy ra số giống nhau', 'Weigh an unknown sack twice in a row and check if both numbers match'),
                q('Nếu quả cân bị sai, cân hai lần vẫn ra cùng một số sai. Con cần so với vật gì?', 'With the wrong weight, two tries give the same wrong number. What should you compare against?')],
              [q('Lau thật sạch gỉ sét cho quả cân và móc sáng bóng rồi đem cân ngay', 'Polish all rust off the weight and hook until shiny, then use it'),
                q('Lau bóng chỉ làm cân sạch đẹp hơn, chưa kiểm tra được cán có cân bằng ở vạch 0 hay đúng vạch không.', 'Polishing makes it clean, yet does not test whether it balances at 0 or matches true mass.')],
              [q('Chọn một bao hàng thật nặng treo lên cân thử một lần cho chắc nhất', 'Hang the heaviest sack around to test the steelyard just once'),
                q('Nếu không biết trước bao nặng đúng mấy kg, làm sao biết số đọc trên cân là đúng hay lệch?', 'Without knowing the sack’s true mass beforehand, how can you tell if the reading is right or off?')],
              [q('Xem cán có ngang ở vạch 0, rồi cân thử vật biết rõ như chai nước 1 lít', 'Check if level at 0, then weigh a known item like a 1 L water bottle'),
                q('Kiểm vạch 0 xem cân có lệch ban đầu không, rồi cân thử vật đã biết rõ khối lượng để chắc vạch khắc đúng.', 'Checking 0 catches zero-offset errors, and testing a known mass confirms the scale marks match.'), true]
            ],
            q('Muốn biết cân có đúng không, trước hết chưa treo hàng, đặt quả cân ở vạch 0 xem cán có nằm ngang. Sau đó cân thử vật đã biết rõ khối lượng như chai nước đầy 1 lít (nặng khoảng 1 kg) để chắc cân không già hay non.',
              'To test a steelyard, first check that the empty beam sits level at 0. Then weigh an object of known mass like a full 1 L water bottle (about 1 kg) to make sure the readings are accurate.'),
            {
              svg: figA2,
              alt: q('Một cây cân đòn cũ chưa treo hàng ở móc, bên phải có dấu hỏi kèm câu hỏi kiểm cân cũ thế nào.',
                'An empty borrowed steelyard with a question mark on the right asking how to check an old scale.')
            }),
          {
            id: 'p8st-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con nói: “Quả cân bé xíu mà giữ ngang được cả con lợn, vậy hai người khiêng chỉ phải gánh sức nặng của quả cân thôi!” Con trả lời bạn thế nào?',
              'Your friend says: “That tiny weight balances a whole pig, so the two bearers only have to carry the weight of that tiny weight!” How do you reply?'),
            figure: {
              svg: figA3,
              alt: q('Hai người khiêng cây đòn tre xỏ qua khoen cây cân đòn đang cân con lợn trong rọ và quả cân nhỏ, bên phải có dấu hỏi.',
                'Two bearers carrying a bamboo pole through the loop of a steelyard balancing a pig in a basket with a small weight, beside a question mark.')
            },
            points: [
              q('Quả cân nhỏ chỉ giúp cân bằng quay nhờ ở xa điểm tựa, không làm con lợn nhẹ đi.', 'The small weight only balances rotation via a long arm; it does not lighten the pig.'),
              q('Khoen xách và đòn khiêng phải gánh tất cả: con lợn, quả cân và cả cán cân.', 'The loop and carrying pole must bear everything: the pig, the weight and the beam.'),
              q('Hai người thấy đỡ vất vả vì chia nhau gánh trên đòn khiêng chứ không phải vì lợn nhẹ đi.', 'Two bearers share the load on a pole, not because the pig became lighter.')
            ],
            model: q('Không phải đâu cậu ơi. Quả cân nhỏ giữ ngang được con lợn là nhờ nó ở xa khoen xách hơn nhiều nên hai moment bằng nhau, chứ nó đâu có làm con lợn nhẹ đi. Khoen xách đỡ cả cây cân, nên hai người khiêng phải gánh hết cả con lợn, quả cân lẫn cán cân luôn đấy.',
              'Not really! The small weight balances the pig only because it sits much farther from the loop so both moments match—it never makes the pig lighter. The loop holds up the whole steelyard, so the two bearers still carry the pig, the weight and the beam together.'),
            explain: q('Cân đòn cân bằng moment quay quanh khoen xách, nhưng không làm giảm trọng lượng của vật. Toàn bộ sức nặng của con lợn, quả cân và cán cân đều dồn lên khoen xách và đòn khiêng của hai người.',
              'A steelyard balances turning moments around the loop without reducing any weight. The full weight of the pig, the sliding weight and the beam all press onto the loop and the bearers’ pole.')
          }
        ],
        mission: q('Lấy một chiếc đũa hay que thẳng dài chừng 25–30 cm, buộc sợi chỉ làm dây xách cách một đầu 5 cm rồi gắn đất nặn vào đầu ngắn cho que nằm ngang. Treo túi giấy nhỏ ở đầu ngắn và buộc một chùm kẹp giấy bằng chỉ làm quả cân trượt. Lần lượt bỏ 2, 4, 6 đồng xu hay cúc áo giống nhau vào túi, đánh dấu chỗ quả cân khi que nằm ngang rồi viết một câu về khoảng cách giữa các dấu.',
          'Take a straight chopstick or stick 25–30 cm long, tie a thread loop 5 cm from one end, and press modelling clay on the short end until it sits level. Hang a small paper pouch on the short end and tie a bunch of paperclips on thread as a sliding weight. Put 2, 4, then 6 matching coins or buttons in the pouch, mark where the weight balances each time, and write one sentence about the spacing between the marks.')
      },
      review: {
        cards: [
          {
            id: 'p8st-r1',
            front: q('Cân đòn hoạt động theo nguyên tắc nào và vì sao quả cân nhỏ giữ ngang được vật nặng?', 'What principle does a steelyard use, and why can a small weight balance a heavy load?'),
            back: q('Cân đòn là đòn bẩy quay quanh dây xách. Cán ngang khi hai moment bằng nhau: quả cân nhẹ hơn nhưng đặt xa dây xách hơn nhiều nên vẫn tạo đủ moment.', 'A steelyard is a lever pivoting on the loop. It sits level when both moments match: a lighter weight placed much farther from the loop still makes an equal moment.')
          },
          {
            id: 'p8st-r2',
            front: q('Vì sao các vạch chia trên cán cân đòn lại cách đều nhau?', 'Why are the mass marks on a steelyard beam evenly spaced?'),
            back: q('Vì quả cân và chỗ móc không đổi, hàng nặng thêm bao nhiêu lần thì khoảng cách cân bằng từ dây xách tới quả cân tăng thêm bấy nhiêu lần, nên các vạch cách đều.', 'With fixed sliding weight and hook distance, multiplying the load multiplies the balance distance by the same factor, so the marks sit at equal spacing.')
          },
          {
            id: 'p8st-r3',
            front: q('Vì sao nhiều cân đòn có hai dây xách và mỗi dây lại có hàng vạch riêng?', 'Why do many steelyards have two lifting loops, each with its own row of marks?'),
            back: q('Dây xách gần móc hơn làm cánh tay đòn phía hàng ngắn đi nên moment phía hàng nhỏ lại, giúp cùng quả cân đó cân được vật nặng hơn. Đổi điểm tựa làm vạch đổi nên mỗi dây có hàng vạch riêng.', 'The loop nearer the hook shortens the load’s lever arm and cuts its moment, letting the same weight handle heavier loads. Changing the pivot changes the scale, so each loop has its own marks.')
          },
          {
            id: 'p8st-r4',
            front: q('Thay bằng quả cân nhẹ hơn mà đọc vạch cũ thì số đọc lệch thế nào, và kiểm tra cân cũ ra sao?', 'If a lighter weight is read on the old marks, how is the reading off, and how do you check an old steelyard?'),
            back: q('Quả cân nhẹ hơn phải đẩy ra xa hơn mới ngang nên số đọc lớn hơn thật. Kiểm tra bằng cách xem cán có ngang khi quả cân ở vạch 0, rồi cân thử vật biết rõ như chai nước 1 lít.', 'A lighter weight must move farther out to balance, so the reading is larger than the true mass. Check zero balance with no load at 0, then weigh a known item like a 1 L water bottle.')
          },
          {
            id: 'p8st-r5',
            front: q('Khi cân vật nặng bằng cân đòn, dây xách (hay hai người khiêng) gánh những gì và cần giữ an toàn thế nào?', 'When weighing a heavy load on a steelyard, what does the loop (or bearers) carry, and what safety rules apply?'),
            back: q('Dây xách đỡ tất cả: hàng, quả cân và cán cân. Không đứng dưới hàng đang treo, không đu lên cán, tránh để quả cân rơi dập chân; cân lớn chỉ để người lớn khiêng.', 'The loop carries everything: load, weight and beam. Never stand under hanging loads or swing on the beam, watch out for dropped weights, and leave large steelyards to adults.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
