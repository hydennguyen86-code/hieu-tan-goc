/* Lesson: p8-clay-pot — Niêu đất kho cá: sao nhấc khỏi bếp rồi mà vẫn còn sôi? /
 * Clay pot stew: why does it keep bubbling after it leaves the stove?
 * Ý chính vật lí (bài mở rộng phần Sự truyền nhiệt, KHTN 8):
 * (1) Niêu đất (nồi đất, tộ) nặn từ đất sét rồi nung; làng Trù Sơn (Nghệ An) làm nồi đất lâu đời.
 *     Thành niêu dày và nặng hơn hẳn nồi nhôm mỏng cùng cỡ.
 * (2) Đất nung là vật dẫn nhiệt kém: nếu dày như nhau, nhiệt đi qua đất nung chậm hơn qua nhôm khoảng 200 lần.
 *     Vì vậy khi còn trên bếp, nước kho sôi quanh 100 °C nhưng mặt ngoài thành niêu sát lửa có thể tới 500–600 °C;
 *     nồi nhôm mỏng thì hai mặt nóng gần như nhau.
 * (3) Nhấc khỏi bếp: thành niêu vẫn nóng hơn nước kho nên truyền tiếp nhiệt dư vào nước, làm nước còn sủi thêm một lúc
 *     cho tới khi thành niêu nguội ngang nước kho. Nồi nhôm mỏng, nhẹ chứa rất ít nhiệt dư nên thôi sôi gần như ngay.
 * (4) Sau đó niêu nguội chậm nhờ thành dày nặng chứa nhiều năng lượng nhiệt, đất dẫn nhiệt kém thoát nhiệt chậm,
 *     và đậy nắp giảm bay hơi. Mỗi kilôgam đất nung chứa nhiệt xấp xỉ mỗi kilôgam nhôm; niêu giữ nhiều nhiệt hơn vì nặng hơn,
 *     không tự sinh nhiệt. Mặt trái là lúc mới bắc lên bếp niêu cũng lâu sôi hơn.
 * (5) Đổ nước lạnh vào niêu đang nóng làm chỗ gặp lạnh co lại ngay trong khi chỗ nóng bên cạnh vẫn nở vì nhiệt;
 *     đất dẫn nhiệt kém nên hai chỗ chênh lâu, kéo nhau và đất nung giòn nên nứt. Nhôm dẫn nhiệt nhanh, đều và dẻo nên ít nứt.
 * (6) Cách dùng bền và an toàn: bắc lên bếp nguội rồi bật lửa nhỏ tăng dần, thêm nước nóng, không đun cạn,
 *     nhấc xuống kê trên đế gỗ, rế tre hay giấy lót khô; chỉ người lớn bưng bằng găng dày, không chạm thử hay dội nước lạnh.
 *
 * Nguồn tham khảo (ngày đọc 2026-12-27):
 * - Müller và cộng sự 2013, https://doi.org/10.4000/pm.737 [trích]:
 *   vật liệu dẫn nhiệt kém lâu nóng đều nhưng giữ nóng rất tốt; nồi gốm hợp nấu liu riu.
 * - Viện nghiên cứu công nghiệp tỉnh Mie, Nhật Bản, https://www.pref.mie.lg.jp/common/content/000171826.pdf [trích]:
 *   nồi đất dẫn nhiệt 0,7–0,9 W/(m·K); mỗi kilôgam nóng thêm 1 °C cần khoảng 0,8 kJ.
 * - HyperPhysics, Đại học bang Georgia, https://hyperphysics.gsu.edu/hbase/Tables/thrcn.html [trích]:
 *   nhôm 205 W/(m·K), gạch đỏ 0,6 W/(m·K).
 * - Engineering ToolBox, https://www.engineeringtoolbox.com/specific-heat-capacity-d_391.html [trích]:
 *   nhôm khoảng 0,9 kJ, đất sét khô khoảng 0,88 kJ cho mỗi kilôgam nóng thêm 1 °C.
 * - Nhà xuất bản FF, Đại học Zagreb, https://openbooks.ffzg.unizg.hr/index.php/FFpress/catalog/download/31/38/1412?inline=1 [trích]:
 *   trong nồi khoảng 100 °C, mặt ngoài 500–600 °C; chênh nhiệt gây nứt; thành dày giữ nhiệt độ món ăn đều hơn.
 * - VnExpress 17/10/2001, https://vnexpress.net/chong-nut-cho-noi-va-am-dat-2832676.html [trích]:
 *   lửa nhỏ rồi mới to dần; thêm nước thì dùng nước nóng; không đặt lên gạch men, xi măng, đất lạnh; không đun cạn.
 * - VnExpress 6/6/2026, https://vnexpress.net/tai-sao-nen-dung-noi-dat-cho-mon-kho-5081971.html [trích]:
 *   đất nung dẫn nhiệt kém, nóng lên từ từ.
 * - Tuổi Trẻ 15/5/2023, https://tuoitre.vn/khoahocphothong/vuong-quoc-noi-dat-tru-son-104248367.htm [trích]:
 *   làng nồi đất Trù Sơn; nồi đất giữ nóng lâu.
 * - Kiến thức chung: nồi nhôm mỏng thôi sôi gần như ngay, núm nắp đất mát hơn mặt dưới nắp, niêu nặng gấp mấy lần nồi nhôm,
 *   thử hai ly nước ấm 45 °C ở nhà.
 *
 * Quy ước tính toán: mọi số đo, bảng so sánh nồi và nhân vật trong các câu hỏi đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-clay-pot/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, flame = D.flame, clayPot = D.clayPot, aluPot = D.aluPot, scaleScene = D.scaleScene;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    ORANGE = '#ea580c', HOT = '#fb923c', COOL = '#60a5fa', WATER = '#bae6fd', GREY = '#cbd5e1',
    STEEL = '#64748b', CLAY = '#9a3412', ALU = '#cbd5e1', ALU_EDGE = '#475569';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|kJ|kg|mm|g|câu|phút|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°C|kJ|kg|mm|g|minute|minutes|sentences|times)(?![a-z²³])/g, '$1\u00a0$2');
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
    return path('M' + (x - 8) + ',' + (y - 8) + ' L' + (x + 8) + ',' + (y + 8) + ' M' + (x + 8) + ',' + (y - 8) + ' L' + (x - 8) + ',' + (y + 8), RED, 4.2, ' stroke-linecap="round"');
  }

  /* ---------- hook figure: clay pot vs thin aluminium pot heated from cold, before result ---------- */
  var figHook = card(
    lab(200, 26, 'đun từ lúc nguội', 'heating from cold', BLUE) +
    clayPot(92, 160, { w: 100, h: 58, wall: 10, lid: 'on', flame: true }) +
    same(200, 128, '?', RED, 34) +
    aluPot(308, 160, { w: 100, h: 58, lid: 'on', flame: true }) +
    lab(100, 220, 'niêu đất', 'clay pot', CLAY) +
    lab(300, 220, 'nồi nhôm', 'aluminium', STEEL),
    256
  );

  /* ---------- learning part 1: clay pot wall, poor conduction, hot outer wall on stove ---------- */
  var figTruSon = card(
    lab(200, 26, 'thành dày và nặng hơn', 'thicker and heavier wall', BLUE) +
    clayPot(100, 168, { w: 108, h: 62, wall: 12, lid: 'on', pad: 'wood' }) +
    path('M200,64 V192', GREY, 2) +
    aluPot(300, 168, { w: 108, h: 62, lid: 'on', pad: 'wood' }) +
    lab(100, 220, 'niêu dày', 'thick clay', CLAY) +
    lab(300, 220, 'nhôm mỏng', 'thin metal', STEEL),
    256
  );

  var figConduct = card(
    lab(200, 26, 'dày như nhau: ~200 lần', 'same thickness: ~200x', BLUE) +
    rect(28, 76, 136, 98, ALU, ALU_EDGE, 2.5, 10) +
    go(40, 100, 152, 100, ORANGE, 4.5) +
    go(40, 125, 152, 125, ORANGE, 4.5) +
    go(40, 150, 152, 150, ORANGE, 4.5) +
    path('M200,64 V192', GREY, 2) +
    rect(236, 76, 136, 98, CLAY, '#7c2d12', 2.5, 10) +
    go(252, 125, 304, 125, HOT, 4.5) +
    lab(100, 220, 'nhôm: nhanh', 'metal: fast', BLUE) +
    lab(300, 220, 'đất: chậm', 'clay: slow', CLAY),
    256
  );

  var figOnStove = card(
    lab(200, 26, 'mặt ngoài khi nước 100 °C', 'outer wall at 100 °C boil', BLUE) +
    clayPot(100, 160, { w: 108, h: 60, wall: 12, lid: 'none', flame: true, bubbles: 'strong', outerHot: true }) +
    path('M200,64 V192', GREY, 2) +
    aluPot(300, 160, { w: 108, h: 60, lid: 'none', flame: true, bubbles: 'strong' }) +
    same(100, 228, '500–600 °C', RED, 22) +
    same(300, 228, '≈ 100 °C', BLUE, 22),
    256
  );

  /* ---------- learning part 2: off-stove spare heat, slow cooling, mass stores heat, why cracking ---------- */
  var figOffStove = card(
    lab(200, 26, 'rời bếp: nhiệt dư vào nước', 'off stove: wall heats stew', BLUE) +
    clayPot(200, 174, { w: 146, h: 78, wall: 16, lid: 'none', pad: 'wood', bubbles: 'strong', steam: 'light', outerHot: true }) +
    go(132, 140, 168, 140, RED, 4.5) +
    go(268, 140, 232, 140, RED, 4.5) +
    lab(200, 220, 'thành nóng → nước kho', 'hot wall → stew inside', RED),
    256
  );

  var figCoolSlow = card(
    lab(200, 26, 'ba lẽ giúp niêu nguội chậm', 'three reasons it cools slowly', BLUE) +
    clayPot(200, 172, { w: 132, h: 72, wall: 15, lid: 'on', pad: 'wood' }) +
    go(126, 138, 102, 138, ORANGE, 3.5) +
    go(274, 138, 298, 138, ORANGE, 3.5) +
    checkMark(292, 84) +
    lab(200, 220, 'dày, dẫn kém, đậy nắp', 'thick, slow clay, lid on', GREEN),
    256
  );

  var figMassHeat = card(
    lab(200, 26, 'nhiều nhiệt hơn vì nặng', 'more heat from more mass', BLUE) +
    '<g transform="translate(42 0)">' + scaleScene() + '</g>' +
    lab(100, 220, 'niêu nặng', 'heavy clay', CLAY) +
    lab(300, 220, 'nhôm nhẹ', 'light metal', STEEL),
    256
  );

  var figCrack = card(
    lab(200, 26, 'gặp lạnh đột ngột dễ nứt', 'sudden cold causes cracks', RED) +
    clayPot(200, 172, { w: 126, h: 70, wall: 13, lid: 'none', pad: 'wood', outerHot: true, crack: true }) +
    dot(276, 98, 6, COOL, BLUE, ' stroke-width="1.6"') +
    dot(290, 112, 7, WATER, BLUE, ' stroke-width="1.6"') +
    dot(266, 86, 5, WATER, BLUE, ' stroke-width="1.6"') +
    go(264, 136, 242, 136, BLUE, 4) +
    go(136, 136, 116, 136, RED, 4) +
    lab(100, 220, 'chỗ nóng nở', 'hot expands', RED) +
    lab(300, 220, 'chỗ lạnh co', 'cold shrinks', BLUE),
    256
  );

  /* ---------- learning part 3: stove care, dry pad, slow-boil trade-off ---------- */
  var figCareStove = card(
    lab(200, 26, 'dùng đúng trên bếp lửa', 'proper stove-top care', BLUE) +
    clayPot(100, 164, { w: 96, h: 54, wall: 10, lid: 'on' }) +
    flame(100, 168, 0.65) +
    checkMark(168, 86) +
    path('M200,64 V192', GREY, 2) +
    clayPot(300, 170, { w: 96, h: 54, wall: 10, lid: 'none' }) +
    path('M336,78 Q314,88 302,118', ORANGE, 4.5, ' stroke-linecap="round"') +
    checkMark(368, 86) +
    lab(100, 220, 'lửa nhỏ dần', 'start low', GREEN) +
    lab(300, 220, 'nước nóng', 'hot water', ORANGE),
    256
  );

  var figCarePad = card(
    lab(200, 26, 'đặt niêu nóng đúng chỗ', 'rest hot pot safely', BLUE) +
    clayPot(100, 166, { w: 98, h: 56, wall: 10, lid: 'on', pad: 'wood' }) +
    checkMark(168, 82) +
    path('M200,64 V192', GREY, 2) +
    clayPot(300, 166, { w: 98, h: 56, wall: 10, lid: 'on', pad: 'wet', crack: true }) +
    crossMark(368, 82) +
    lab(100, 220, 'gỗ, lót khô', 'dry wood pad', GREEN) +
    lab(300, 220, 'nền lạnh ướt', 'cold wet tile', RED),
    256
  );

  var figTradeoff = card(
    lab(200, 26, 'mặt trái: mới đun lâu sôi', 'trade-off: slower to boil', BLUE) +
    clayPot(100, 158, { w: 98, h: 56, wall: 11, lid: 'none', flame: true, stewCol: COOL }) +
    path('M200,64 V192', GREY, 2) +
    aluPot(300, 158, { w: 98, h: 56, lid: 'none', flame: true, bubbles: 'strong', steam: 'light', stewCol: ORANGE }) +
    lab(100, 220, 'lâu sôi hơn', 'boils slower', CLAY) +
    lab(300, 220, 'mau sôi hơn', 'boils faster', BLUE),
    256
  );

  /* ---------- summary visual map ---------- */
  var figSummary = card(
    clayPot(100, 124, { w: 98, h: 54, wall: 11, lid: 'on', pad: 'wood', bubbles: 'strong' }) +
    checkMark(168, 42) +
    path('M200,14 V150', GREY, 2) +
    clayPot(300, 124, { w: 98, h: 54, wall: 11, lid: 'none', pad: 'wet', crack: true }) +
    crossMark(368, 42) +
    lab(100, 176, 'dày, dẫn kém', 'thick, slow', CLAY) +
    lab(300, 176, 'tránh lạnh', 'avoid cold', RED) +
    lab(100, 228, 'nhiệt dư sôi', 'spare heat', ORANGE) +
    lab(300, 228, 'dùng găng', 'use mitts', GREEN),
    274
  );

  /* ---------- question figures (NO answers leaked!) ---------- */
  /* figC1: both lifted off stove (NO flames underneath) */
  var figC1 = card(
    lab(200, 26, 'vừa nhấc cả hai khỏi bếp', 'both lifted off the stove', BLUE) +
    aluPot(92, 168, { w: 98, h: 56, lid: 'none', pad: 'wood', bubbles: false }) +
    same(200, 134, '?', RED, 34) +
    clayPot(308, 168, { w: 98, h: 56, wall: 11, lid: 'none', pad: 'wood', bubbles: 'strong', steam: 'light' }) +
    lab(100, 220, 'nhôm: im', 'metal: calm', STEEL) +
    lab(300, 220, 'niêu: sủi', 'clay: boils', RED),
    256
  );

  /* figC2: simmering clay pot nearly dry, asking how to add water */
  var figC2 = card(
    lab(200, 26, 'niêu đang sôi gần cạn nước', 'boiling clay pot nearly dry', BLUE) +
    clayPot(168, 160, { w: 114, h: 62, wall: 11, lid: 'none', flame: true, bubbles: 'light' }) +
    same(324, 128, '?', RED, 36) +
    lab(200, 220, 'thêm nước cách nào?', 'how to add water?', RED),
    256
  );

  /* figP1: connect with How heat travels — clay pot boiling on stove, NO order or arrows */
  var figP1 = card(
    lab(200, 26, 'niêu đang sôi trên bếp', 'clay pot boiling on stove', BLUE) +
    clayPot(154, 158, { w: 120, h: 64, wall: 14, lid: 'none', flame: true, bubbles: 'strong' }) +
    same(316, 128, '?', RED, 36) +
    lab(200, 220, 'chỗ nào nóng nhất?', 'which part is hottest?', RED),
    256
  );

  /* figP2: find-error — Hung's claim comparing clay and aluminium */
  var figP2 = card(
    lab(200, 26, 'Hùng: đất dẫn hơn nhôm?', 'Hung: clay beats metal?', RED) +
    clayPot(92, 168, { w: 96, h: 56, wall: 11, lid: 'on', pad: 'wood' }) +
    same(200, 134, '?', RED, 34) +
    aluPot(308, 168, { w: 96, h: 56, lid: 'on', pad: 'wood' }) +
    lab(100, 220, 'niêu đất', 'clay pot', CLAY) +
    lab(300, 220, 'nồi nhôm', 'aluminium', STEEL),
    256
  );

  /* figP3: what-if — old thick clay pot vs new half-thickness clay pot */
  var figP3 = card(
    lab(200, 26, 'thành niêu mỏng bằng nửa', 'clay wall half as thick', BLUE) +
    clayPot(92, 168, { w: 98, h: 56, wall: 13, lid: 'on', pad: 'wood' }) +
    same(200, 134, '?', RED, 34) +
    clayPot(308, 168, { w: 98, h: 56, wall: 6, lid: 'on', pad: 'wood' }) +
    lab(100, 220, 'niêu cũ', 'old pot', CLAY) +
    lab(300, 220, 'niêu mới', 'new pot', ORANGE),
    256
  );

  /* figP4: numeric — prints ONLY givens (54 kJ, 2,25 kJ/g), NEVER 16, 36, 18, 24 or 8 */
  var figP4 = card(
    lab(200, 26, 'số liệu giả sử', 'assumed numbers', BLUE) +
    clayPot(112, 168, { w: 112, h: 62, wall: 12, lid: 'none', pad: 'wood', bubbles: 'light', steam: 'light' }) +
    same(300, 96, '54 kJ', ORANGE, 22) +
    lab(300, 144, '2,25 kJ / g', '2.25 kJ / g', BLUE) +
    lab(200, 220, 'bao nhiêu gam hoá hơi?', 'how many grams vaporise?', RED),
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

  /* figP6: neutral table of 4 assumed pots (ZERO overlap with p4 numbers 54, 2.25, 36, 18, 16, 24, 8) */
  var P6_ROWS = [
    ['A', 'alu', 'nhôm', 'aluminium', '3', 'on', 'đậy', 'on'],
    ['B', 'clay', 'đất nung', 'clay', '10', 'off', 'mở', 'off'],
    ['C', 'clay', 'đất nung', 'clay', '10', 'on', 'đậy', 'on'],
    ['D', 'clay', 'đất nung', 'clay', '5', 'on', 'đậy', 'on']
  ];
  var figP6 = card(
    lab(200, 26, '4 chiếc nồi (giả sử)', '4 pots (assumed)', BLUE) +
    lab(112, 76, 'chất', 'type', INK) +
    lab(232, 76, 'dày (mm)', 'wall (mm)', INK) +
    lab(336, 76, 'nắp', 'lid', INK) +
    P6_ROWS.map(function (r, i) {
      var y0 = 116 + i * 64;
      return rect(10, y0, 380, 58, '#ffffff', '#94a3b8', 2, 8,
        ' class="trow" data-pot="' + r[0] + '" data-mat="' + r[1] + '" data-wall="' + r[4] + '" data-lid="' + r[5] + '"') +
        same(32, y0 + 36, r[0], INK, 22) +
        lab(112, y0 + 24, r[2], r[3], BLUE) +
        same(232, y0 + 36, r[4], BLUE, 22) +
        lab(336, y0 + 24, r[6], r[7], BLUE);
    }).join(''),
    382
  );

  /* figA1: 4 neutral boxes for choosing where to set down a hot clay pot */
  var figA1 = card(
    lab(200, 26, 'chọn chỗ đặt niêu nóng', 'pick a spot for hot pot', BLUE) +
    rect(16, 62, 176, 58, '#ffffff', '#94a3b8', 2, 10) +
    lab(104, 85, 'rế tre khô', 'dry bamboo', INK) +
    rect(208, 62, 176, 58, '#ffffff', '#94a3b8', 2, 10) +
    lab(296, 85, 'gạch ướt', 'wet tiles', INK) +
    rect(16, 130, 176, 58, '#ffffff', '#94a3b8', 2, 10) +
    lab(104, 153, 'vũng nước', 'cold sink', INK) +
    rect(208, 130, 176, 58, '#ffffff', '#94a3b8', 2, 10) +
    lab(296, 153, 'mặt đá mát', 'cold stone', INK) +
    lab(200, 220, 'chọn chỗ nào an toàn?', 'which spot is safe?', RED),
    256
  );

  /* figA2: pot off stove still bubbling hard and drying out */
  var figA2 = card(
    lab(200, 26, 'tắt bếp rồi cá vẫn cạn', 'stew dries after shut-off', BLUE) +
    clayPot(148, 168, { w: 118, h: 64, wall: 12, lid: 'none', pad: 'wood', bubbles: 'strong', steam: 'strong' }) +
    same(324, 128, '?', RED, 36) +
    lab(200, 220, 'quán nên đổi cách nào?', 'how should they adjust?', RED),
    256
  );

  /* figA3: completely neutral drawing for open question (NO green, blue, purple or orange answer cues!) */
  var figA3 = card(
    lab(200, 26, 'đất dẫn nhiệt kém?', 'clay conducts poorly?', INK) +
    clayPot(164, 168, { w: 120, h: 64, wall: 12, lid: 'on', neutral: true }) +
    same(324, 128, '?', RED, 36) +
    lab(200, 220, 'sao lại nóng lâu được?', 'why does it stay hot?', INK),
    256
  );

  var altOnStove = q('Bên trái là niêu đất thành dày trên bếp lửa, mặt ngoài sát lửa tới 500–600 °C trong khi nước sôi quanh 100 °C. Bên phải là nồi nhôm mỏng cùng cỡ có hai mặt nóng gần ngang 100 °C.',
    'Left: thick clay pot over flame with outer wall at 500–600 °C while stew boils near 100 °C. Right: thin aluminium pot of equal size with both sides near 100 °C.');
  var altOffStove = q('Niêu đất rời bếp đặt trên đế gỗ, không còn lửa dưới đáy; hai mũi tên đỏ từ thành đất dày nóng truyền vào nước kho đang sủi bọt.',
    'A clay pot off the stove on a wooden board with no flame below; two red arrows pass heat from the hot thick wall into the bubbling stew.');
  var altCoolSlow = q('Niêu đất thành dày đậy kín nắp trên đế gỗ, chỉ có hai mũi tên cam ngắn thoát nhiệt chậm ra hai bên.',
    'A thick covered clay pot on a wooden board, with only two short orange arrows showing slow heat escape to the sides.');
  var altCrack = q('Niêu đất đang nóng dính giọt nước lạnh ở thành phải làm hiện đường nứt ngoằn ngoèo; chỗ nóng nở ra còn chỗ lạnh co lại.',
    'A hot clay pot hit by cold water drops on its right wall develops a jagged crack as the hot side stays expanded while the cold spot shrinks.');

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
    id: 'p8-clay-pot',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Sự truyền nhiệt. Thành niêu đất dày có bí mật gì, và dùng niêu sao cho bền?',
      'An extension of How heat travels. What secret hides in thick clay walls, and how do you keep them whole?'),
    terms: [
      q('dẫn nhiệt', 'conduction'),
      q('vật dẫn nhiệt kém', 'poor conductor of heat'),
      q('năng lượng nhiệt', 'thermal energy'),
      q('nhiệt độ', 'temperature'),
      q('nở vì nhiệt', 'thermal expansion'),
      q('bay hơi', 'evaporation')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tạp chí Sông Lam', verified: '2026-12-30', title: q('Làng nghề xứ Nghệ: Nồi đất Trù Sơn', 'Clay pot makers of Tru Son, Nghe An (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=uyYb9WoYWPo' },
      { kind: 'video', lang: 'en', source: 'Next Generation Science', verified: '2026-12-30', title: q('Vật dẫn nhiệt tốt và vật dẫn nhiệt kém (tiếng Anh)', 'Heat Conductors and Insulators – A Demonstration'), url: 'https://www.youtube.com/watch?v=M7g5MwExn8k' }
    ],
    steps: {
      hook: {
        scenario: q('Ở làng Trù Sơn (Nghệ An), người thợ nặn niêu đất dày từ đất sét rồi nung chín để kho cá, nấu cơm niêu. Giả sử nhà con đặt một niêu đất dày và một nồi nhôm mỏng cùng cỡ, đựng cùng lượng nước, lên hai bếp lửa giống nhau.',
          'In Tru Son village (Nghe An), potters shape thick clay pots from clay and fire them for fish stew and clay-pot rice. Suppose you set a thick clay pot and a thin aluminium pot of the same size, holding equal water, on two identical stoves.'),
        prompt: q('Cùng bật lửa đều như nhau từ lúc nguội, con đoán nồi nào làm nước sôi trước?',
          'With equal flames lit from cold, which pot do you guess makes water boil first?'),
        figure: {
          svg: figHook,
          alt: q('Bên trái là niêu đất thành dày, bên phải là nồi nhôm thành mỏng cùng cỡ, cả hai đều đặt trên bếp lửa đều nhau từ lúc nguội, ở giữa có dấu hỏi đỏ.',
            'Left: thick clay pot; right: thin aluminium pot of the same size, both over equal flames from cold, with a red question mark between.')
        },
        options: [
          { text: q('Niêu đất dày sôi trước vì nó giữ nhiệt giỏi hơn', 'The thick clay pot boils first since it holds heat better') },
          { text: q('Nồi nhôm mỏng sôi trước, còn niêu đất lâu sôi hơn', 'The thin aluminium pot boils first, while clay takes longer') },
          { text: q('Hai nồi sôi cùng một lúc vì lửa và lượng nước như nhau', 'Both boil at the same time since flame and water match') }
        ],
        answer: 1,
        reveal: q('Nồi nhôm mỏng sôi trước, còn niêu đất dày lâu sôi hơn. Vậy mà khi nhấc cả hai khỏi bếp, chuyện lại đảo ngược. Nồi nhôm thôi sôi gần như ngay, còn niêu đất vẫn sủi thêm một lúc. Vì sao niêu đất vừa lâu nóng, vừa giữ sôi lâu như vậy?',
          'The thin aluminium pot boils first, while the thick clay pot takes longer. Yet once lifted off the stove, things flip around. The aluminium pot stops boiling almost at once, while the clay pot keeps bubbling for a while. Why does a clay pot both warm slowly and stay bubbling so long?')
      },
      explore: {
        intro: q('Hai trò dưới đây dùng một niêu cá kho giả sử để con đoán độ giữ nóng và đọc dấu hiệu khi dùng niêu. Con đoán trước rồi hình mới hiện kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'Both games use an assumed clay pot of fish stew so you can predict heat retention and read clues. Guess first before the picture updates. Only your first guess of each case counts.'),
        widget: 'p8-clay-pot/lab',
        tasks: [
          { id: 'p8np-t1', auto: true, text: q('Mở Nóng lâu hơn hay mau nguội hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Stays hot longer or cools faster? Get 4 cases right on the first guess.') },
          { id: 'p8np-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell? Get 4 cases right on the first guess.') },
          { id: 'p8np-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: muốn niêu cá kho trên mâm giữ nóng lâu hơn, ta nên làm gì với nắp, gió và vỏ ngoài?', 'Answer for yourself, then tick: to keep a clay pot hot longer on the table, what helps with the lid, wind, and outside wrap?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Niêu đất trên bếp lửa', 'A clay pot on the stove'),
            items: [
              {
                svg: figTruSon,
                alt: q('Bên trái là niêu đất thành dày đặt trên đế gỗ; bên phải là nồi nhôm thành mỏng cùng cỡ để so độ dày thành.',
                  'Left: thick-walled clay pot on wood; right: thin-walled aluminium pot of equal size to compare wall thickness.'),
                text: q('Niêu đất (nồi đất, tộ) nặn từ đất sét rồi nung, thành dày và nặng hơn nồi nhôm mỏng cùng cỡ.',
                  'A clay pot is shaped from clay and fired; its walls are thicker and heavier than thin aluminium.')
              },
              {
                svg: figConduct,
                alt: q('Bên trái là khối nhôm có ba mũi tên cam dài truyền nhiệt nhanh; bên phải là khối đất nung cùng độ dày chỉ có một mũi tên ngắn đi chậm.',
                  'Left: aluminium block with three long orange arrows showing fast heat flow; right: fired clay block of equal thickness with one short slow arrow.'),
                text: q('Đất nung là vật dẫn nhiệt kém. Nếu dày như nhau, nhiệt qua đất chậm hơn qua nhôm khoảng 200 lần.',
                  'Fired clay is a poor conductor. For the same thickness, heat crosses clay about 200 times slower than aluminium.')
              },
              {
                svg: figOnStove,
                alt: altOnStove,
                text: q('Trên bếp, nước sôi quanh 100 °C, mặt ngoài niêu tới 500–600 °C; nồi nhôm hai mặt nóng gần bằng nhau.',
                  'On a stove, stew boils near 100 °C while outer clay reaches 500–600 °C; thin aluminium stays nearly even.')
              }
            ]
          },
          {
            type: 'callout', kind: 'real',
            text: q('Làng Trù Sơn (Nghệ An) làm nồi đất lâu đời, bán đi nhiều nơi để kho cá, nấu cơm niêu. Thành niêu dày và nặng hơn hẳn nồi nhôm mỏng.',
              'Tru Son village (Nghe An) has made clay pots for generations to stew fish and cook clay-pot rice. Their walls are far thicker and heavier than thin aluminium.')
          },
          {
            type: 'check',
            question: mc('p8np-c1', 'explain',
              q('Giả sử hai nồi cá kho đang sôi đều, một nồi nhôm mỏng, một niêu đất dày. Nhấc xuống cùng lúc, nồi nhôm thôi sôi ngay, niêu còn sủi vài phút. Vì sao?',
                'Suppose two identical stew pots boil steadily, one thin aluminium and one thick clay. Lifted off together, the aluminium stops at once while the clay bubbles for minutes. Why?'),
              [
                [q('Đất nung tự sinh thêm năng lượng nhiệt mới nên nước kho trong niêu vẫn tiếp tục sôi', 'Fired clay creates brand-new thermal energy so the fish stew inside keeps boiling on'),
                  q('Đất nung không cháy như củi hay ga để tự tạo ra nhiệt. Nhiệt trong thành niêu đến từ đâu?', 'Fired clay cannot burn like wood or gas to make heat. Where did the heat inside the wall come from?')],
                [q('Thành niêu dày giữ nhiều nhiệt dư để truyền vào nước, còn nồi nhôm mỏng chứa rất ít', 'Thick clay walls hold spare heat to pass into stew, while thin aluminium holds little'),
                  q('Thành niêu dày lúc rời bếp vẫn nóng hơn nước kho nên truyền tiếp nhiệt vào trong, còn nồi nhôm mỏng nhẹ giữ rất ít nhiệt dư.', 'Thick clay walls leave the stove hotter than the stew and keep passing heat in, whereas thin light aluminium holds little spare heat.'), true],
                [q('Nước kho trong niêu đất sôi ở nhiệt độ thấp hơn hẳn so với nước trong nồi nhôm mỏng', 'Fish stew inside a clay pot boils at a much lower temperature than in thin aluminium pots'),
                  q('Trong cùng gian bếp, nước sôi ở nồi nhôm hay niêu đất đều ở khoảng bao nhiêu độ?', 'In the same kitchen, about how hot is boiling water in either an aluminium or a clay pot?')],
                [q('Thành nồi nhôm mỏng hút ngược hết nhiệt của nước kho ra ngoài nên cá nguội tức thì', 'Thin aluminium walls pull all heat backward out of the stew so the fish cools right away'),
                  q('Nồi nhôm mất nhiệt ra không khí nhanh, nhưng sao vừa rời bếp nó đã không còn nhiệt dư đun tiếp nước?', 'Thin aluminium loses heat to air fast, yet why did it hold almost no extra heat above boiling at shut-off?')]
              ],
              q('Trên bếp, mặt ngoài thành niêu đất nóng hơn nước kho rất nhiều. Khi nhấc xuống, thành niêu dày nặng chứa nhiều nhiệt dư truyền tiếp vào nước kho làm nước còn sủi thêm. Nồi nhôm mỏng nhẹ giữ rất ít nhiệt dư nên thôi sôi gần như ngay.',
                'On the stove, the clay pot’s outer wall gets far hotter than the stew. Off the stove, the thick heavy wall passes stored spare heat into the stew so it keeps bubbling, whereas thin light aluminium holds very little spare heat.'),
              {
                svg: figC1,
                alt: q('Hai nồi vừa nhấc khỏi bếp đặt lên đế gỗ, không còn lửa dưới đáy: nồi nhôm bên trái đã im lặng, niêu đất bên phải vẫn sủi bọt, ở giữa có dấu hỏi đỏ.',
                  'Two pots just off the stove on wooden pads with no flames below: thin aluminium on the left is calm, thick clay on the right still bubbles, red question mark between.')
              })
          },
          {
            type: 'chain',
            title: q('Rời bếp vẫn sôi và vì sao niêu dễ nứt', 'Bubbling off the stove and why clay cracks'),
            items: [
              {
                svg: figOffStove,
                alt: altOffStove,
                text: q('Rời bếp, thành niêu còn nóng hơn nước kho nên truyền tiếp nhiệt vào trong; ngang nhiệt độ thì hết sôi.',
                  'Off the stove, the hotter clay wall keeps passing heat into the stew; once temperatures match, boiling stops.')
              },
              {
                svg: figCoolSlow,
                alt: altCoolSlow,
                text: q('Sau đó niêu nguội chậm nhờ thành dày chứa nhiều nhiệt, đất dẫn nhiệt kém, và đậy nắp bớt bay hơi.',
                  'Afterward it cools slowly: thick walls store heat, clay conducts poorly, and a lid curbs evaporation.')
              },
              {
                svg: figMassHeat,
                alt: q('Cân đĩa nghiêng hẳn về phía niêu đất dày nặng ở bên trái, còn nồi nhôm mỏng cùng cỡ ở bên phải nhẹ hơn nằm cao hơn.',
                  'A balance scale tilts down on the left under a heavy thick clay pot, while a same-size thin aluminium pot rises lighter on the right.'),
                text: q('Một kilôgam đất nung chứa nhiệt xấp xỉ một kilôgam nhôm; niêu chứa nhiều nhiệt hơn vì nặng hơn.',
                  'One kilogram of fired clay holds roughly as much heat as one of aluminium; the pot stores more by being heavier.')
              },
              {
                svg: figCrack,
                alt: altCrack,
                text: q('Gặp lạnh đột ngột, chỗ lạnh co ngay còn chỗ nóng vẫn nở; đất dẫn nhiệt kém, giòn nên dễ nứt.',
                  'Chilled suddenly, the cool spot shrinks while hot clay stays expanded; poor conduction and brittleness cause cracks.')
              }
            ]
          },
          {
            type: 'check',
            question: mc('p8np-c2', 'real-world',
              q('Giả sử nồi cá đang sôi trong niêu đất đã gần cạn, người lớn cần thêm nước. Trong bốn cách sau, cách nào giữ niêu khỏi nứt?',
                'Suppose fish stew boiling in a clay pot is nearly dry and an adult must add water. Which of the four ways keeps the pot from cracking?'),
              [
                [q('Đổ nhanh một gáo nước lạnh thẳng vào giữa lòng niêu đang nóng', 'Quickly pour a ladle of cold water straight into the hot pot'),
                  q('Nước lạnh làm chỗ chạm co lại đột ngột trong khi vùng đất cạnh đó còn nóng vẫn nở. Thành niêu sẽ ra sao?', 'Cold water shrinks the touched spot sharply while hot clay beside it stays expanded. What happens to the wall?')],
                [q('Thả vài viên nước đá lạnh vào nồi cá cho đá tự tan dần thành nước', 'Drop a few cold ice cubes into the stew so they melt slowly in'),
                  q('Viên nước đá còn lạnh hơn cả nước thường nhiều. Khi chạm thành niêu đang nóng, vùng tiếp xúc sẽ ra sao?', 'Ice cubes are even colder than tap water. Where they touch the hot clay wall, what happens to that spot?')],
                [q('Rót từ từ nước nóng vào niêu đang đun để tránh chênh nhiệt độ', 'Slowly pour hot water into the simmering pot to avoid a sharp drop'),
                  q('Nước nóng gần nhiệt độ nước kho nên thành niêu không bị co đột ngột ở chỗ tiếp xúc.', 'Hot water is close to the stew’s temperature, so the clay wall does not shrink sharply where it meets water.'), true],
                [q('Nhấc niêu nóng nhúng đáy vào chậu nước lạnh cho nguội bớt rồi mới đổ', 'Lift the hot pot and dip its bottom in cold water before pouring in'),
                  q('Nhúng đáy niêu đang rất nóng vào chậu nước lạnh làm mặt ngoài co gấp trong khi mặt trong vẫn nóng. Đáy niêu có an toàn không?', 'Dipping the scorching pot bottom into cold water shrinks the outside sharply while the inside stays hot. Is the base safe?')]
              ],
              q('Đất nung dẫn nhiệt kém và giòn nên khi gặp lạnh đột ngột, chỗ gặp lạnh co lại ngay còn chỗ bên cạnh còn nóng vẫn nở, kéo nhau gây nứt. Rót từ từ nước nóng giúp tránh chênh nhiệt độ đột ngột.',
                'Fired clay conducts heat poorly and is brittle, so sudden cold shrinks one spot while hot clay beside it stays expanded and cracks the pot. Slowly pouring hot water avoids a sudden temperature drop.'),
              {
                svg: figC2,
                alt: q('Niêu cá kho đang sôi trên bếp đã gần cạn nước, bên phải có dấu hỏi đỏ hỏi cách thêm nước cho khỏi nứt.',
                  'A clay pot of fish stew boiling on a stove nearly dry, with a red question mark on the right asking how to add water safely.')
              })
          },
          {
            type: 'chain',
            title: q('Cách dùng niêu đất bền và mặt trái', 'Using clay pots safely and the trade-off'),
            items: [
              {
                svg: figCareStove,
                alt: q('Bên trái là niêu đất đặt trên ngọn lửa nhỏ có dấu tích xanh; bên phải là nước nóng đang rót vào niêu đang đun có dấu tích xanh.',
                  'Left: clay pot over a gentle low flame with a green check; right: hot water poured into a simmering pot with a green check.'),
                text: q('Bắc niêu lên bếp nguội rồi bật lửa nhỏ tăng dần, không đun cạn; cần thêm nước thì dùng nước nóng.',
                  'Set the pot on a cool stove, start on low heat, never boil dry, and add only hot water.')
              },
              {
                svg: figCarePad,
                alt: q('Bên trái là niêu nóng đặt trên tấm đế gỗ khô có dấu tích xanh; bên phải là niêu nóng đặt lên nền lạnh ướt bị nứt có dấu gạch đỏ.',
                  'Left: hot clay pot resting on a dry wooden board with a green check; right: hot pot on cold wet tile cracked with a red cross.'),
                text: q('Nhấc xuống thì kê trên tấm gỗ hay giấy lót khô, tránh đặt lên nền gạch, xi măng lạnh hoặc ướt.',
                  'Off the stove, rest it on dry wood or a dry pad, never on cold or wet tile or cement.')
              },
              {
                svg: figTradeoff,
                alt: q('Trên hai bếp lửa đều nhau: niêu đất bên trái nước chưa kịp sôi, còn nồi nhôm mỏng bên phải đã sôi bọt mạnh.',
                  'Over two equal flames: clay pot on the left has not boiled yet, while thin aluminium on the right is already boiling hard.'),
                text: q('Mặt trái là thành dày và đất dẫn nhiệt kém khiến niêu lúc mới bắc bếp lâu sôi hơn.',
                  'The trade-off is that thick, poor-conducting clay walls also make the pot slower to boil at first.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Niêu đất tự sinh nhiệt nên nhấc xuống vẫn sôi? Không. Thành niêu chỉ truyền tiếp phần nhiệt dư nó nhận được từ bếp lửa.',
              'Does a clay pot create its own heat to keep bubbling? No. The wall only passes on spare heat stored from the stove flame.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Niêu đất nóng lâu thì lúc mới đun cũng mau sôi? Sai. Đất dẫn nhiệt kém làm nhiệt đi chậm cả lúc đun lẫn lúc nguội.',
              'If a clay pot stays hot long, does it also boil fast? No. Poor conduction slows heat both while heating up and while cooling down.')
          },
          {
            type: 'callout', kind: 'model',
            text: q('Mọi số đo, bảng so sánh nồi và nhân vật trong câu hỏi đều là giả sử. Riêng nhiệt độ trên bếp và tỉ lệ dẫn nhiệt là số liệu tham khảo.',
              'All measurements, pot tables, and characters in the questions are made up. Only the stove temperatures and conduction ratio are sourced figures.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Niêu rời bếp vẫn rất nóng dù tắt lửa: chỉ người lớn bưng bằng găng dày, không chạm thử, không dội nước lạnh kẻo nứt và bắn nước sôi.',
              'A clay pot stays scorching hot even off the fire: only adults lift it with thick mitts; never touch to test or splash cold water, which can crack it and splatter boiling stew.')
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Bên trái là niêu đất dày đậy nắp trên đế gỗ có dấu tích xanh, giữ nhiệt dư và dẫn nhiệt kém. Bên phải là niêu đặt nền lạnh ướt bị nứt có dấu gạch đỏ, nhắc tránh lạnh gấp và dùng găng dày.',
            'Left: covered thick clay pot on wood with a green check, holding spare heat with slow conduction. Right: cracked pot on cold wet tile with a red cross, reminding to avoid sudden cold and use thick mitts.')
        },
        keyPoints: [
          { svg: figOnStove, alt: altOnStove, text: q('Thành niêu đất dày, dẫn nhiệt kém nên sát lửa rất nóng.', 'Thick, poor-conducting clay walls get very hot next to flames.') },
          { svg: figOffStove, alt: altOffStove, text: q('Rời bếp, nhiệt dư từ thành niêu truyền tiếp làm nước còn sủi.', 'Off the stove, spare wall heat keeps the stew bubbling.') },
          { svg: figCoolSlow, alt: altCoolSlow, text: q('Thành nặng chứa nhiệt, đất dẫn nhiệt kém và đậy nắp giữ nóng lâu.', 'Heavy walls store heat; poor conduction and a lid slow cooling.') },
          { svg: figCrack, alt: altCrack, text: q('Tránh gặp lạnh đột ngột để thành niêu không co lệch gây nứt.', 'Avoid sudden cold so the clay wall does not shrink unevenly and crack.') }
        ],
        links: [
          { lesson: 'p8-heat-transfer', note: q('Đất nung là vật dẫn nhiệt kém nên truyền nhiệt chậm cả lúc đun trên bếp lẫn lúc giữ nóng trên mâm.', 'Fired clay is a poor conductor, slowing conduction both while heating on the stove and cooling on the table.') },
          { lesson: 'p8-thermal-expansion', note: q('Khi gặp nước lạnh đột ngột, chỗ lạnh co lại ngay còn chỗ nóng vẫn nở vì nhiệt, kéo nhau làm nứt niêu.', 'When chilled suddenly, the cold spot contracts while the hot part stays expanded, pulling apart to crack the pot.') }
        ]
      },
      practice: {
        questions: [
          mc('p8np-p1', 'connect',
            q('Nối với bài Sự truyền nhiệt. Khi niêu đất đang sôi trên bếp lửa, xếp mặt ngoài niêu, mặt trong niêu và nước kho từ nóng nhất tới ít nóng nhất, và nêu chiều nhiệt đi.',
              'Link to How heat travels. While a clay pot boils over a flame, order the outer wall, inner wall, and stew from hottest to coolest, and state which way heat flows.'),
            [
              [q('Mặt ngoài → mặt trong → nước kho; nhiệt đi từ ngoài vào nước', 'Outer wall → inner wall → stew; heat flows inward to the stew'),
                q('Lửa sát mặt ngoài nên mặt ngoài nóng nhất, nhiệt truyền từ chỗ nóng hơn sang chỗ ít nóng hơn vào tới nước kho.', 'Flame meets the outer wall first, so heat travels from hotter to cooler layers straight inward to the stew.'), true],
              [q('Nước kho → mặt trong → mặt ngoài; nhiệt đi từ nước ra ngoài', 'Stew → inner wall → outer wall; heat flows outward from stew'),
                q('Trên bếp, ngọn lửa đang đốt nóng mặt ngoài của niêu. Giữa mặt ngoài sát lửa và nước đang sôi, chỗ nào nóng hơn?', 'On the stove, flames heat the outside of the pot. Between the flame-heated outside and boiling stew, which is hotter?')],
              [q('Mặt ngoài, mặt trong và nước kho nóng bằng nhau; nhiệt đi đều hai chiều', 'Outer wall, inner wall, and stew share one temperature; heat goes both ways'),
                q('Đất nung dẫn nhiệt kém nên mặt sát lửa nóng hơn nước sôi rất nhiều. Nếu nhiệt độ bằng nhau thì nhiệt có chảy vào nước nữa không?', 'Fired clay conducts poorly, so the flame side gets far hotter than boiling water. If temperatures matched, would heat still flow in?')],
              [q('Mặt trong → mặt ngoài → nước kho; nhiệt từ giữa thành niêu toả ra hai phía', 'Inner wall → outer wall → stew; heat spreads from mid-wall to both sides'),
                q('Thành niêu đất không tự sinh nhiệt ở bên trong. Nguồn nhiệt đang nằm ở phía ngoài đáy niêu hay giữa thành niêu?', 'The clay wall makes no heat inside itself. Is the heat source outside the pot bottom or inside the middle of the wall?')]
            ],
            q('Lửa đốt sát mặt ngoài nên mặt ngoài nóng nhất (có thể tới 500–600 °C), tiếp đến mặt trong, rồi nước kho (khoảng 100 °C). Nhiệt tự truyền từ nơi nhiệt độ cao hơn sang nơi thấp hơn, tức là từ mặt ngoài qua thành niêu vào nước kho.',
              'Flames heat the outer wall hottest (up to 500–600 °C), then the inner wall, then the stew (near 100 °C). Heat flows naturally from hotter to cooler places, from the outer wall through the clay into the stew.'),
            {
              svg: figP1,
              alt: q('Niêu đất thành dày đang sôi trên bếp lửa, bên phải có dấu hỏi đỏ hỏi chỗ nào nóng nhất và chiều nhiệt đi.',
                'A thick-walled clay pot boiling over a flame, with a red question mark on the right asking which part is hottest and which way heat flows.')
            }),
          mc('p8np-p2', 'find-error',
            q('Giả sử bạn Hùng nói: “Niêu đất giữ món kho nóng lâu như vậy là vì đất nung dẫn nhiệt tốt hơn nhôm.” Bạn Hùng nhầm ở chỗ nào?',
              'Suppose Hung says: “A clay pot keeps stew hot so long because fired clay conducts heat better than aluminium.” Where is Hung wrong?'),
            [
              [q('Đất nung và nhôm dẫn nhiệt nhanh như nhau vì đều là vật rắn', 'Fired clay and aluminium conduct equally fast as both are solid'),
                q('Kim loại và đất nung cùng là chất rắn, nhưng khi đun nước thì nồi nhôm hay niêu đất nóng lên trước?', 'Metal and clay are both solids, yet when heating water on a stove, does aluminium or clay heat up first?')],
              [q('Đất nung chặn kín hoàn toàn không cho nhiệt đi qua nên cá kho chẳng bao giờ nguội', 'Fired clay blocks every bit of heat from passing so the stew never cools down'),
                q('Nếu nhiệt hoàn toàn không qua được thành đất thì lúc đặt lên bếp, lửa làm sao đun sôi được nước kho bên trong?', 'If no heat could pass through clay at all, how could the stove flame ever boil the stew inside?')],
              [q('Nhôm chỉ dẫn nhiệt nhanh lúc mới đặt bếp, còn khi nước sôi thì chậm hơn đất nung', 'Aluminium conducts fast only at the start, then slows down below fired clay'),
                q('Khi đang đun sôi trên bếp, nồi nhôm hay niêu đất truyền nhiệt từ lửa vào nước nhanh hơn?', 'While heating on a stove, does an aluminium pot or a clay pot pass heat from the flame to water faster?')],
              [q('Đất dẫn nhiệt kém hơn nhôm; niêu giữ nóng nhờ thành nặng và toả nhiệt chậm', 'Clay conducts worse than aluminium; heavy walls and slow loss keep it warm'),
                q('Đất nung là vật dẫn nhiệt kém so với nhôm; thành niêu dày nặng chứa nhiều nhiệt và để nhiệt thoát ra chậm.', 'Fired clay conducts poorly compared with aluminium; thick heavy walls store lots of heat and release it slowly.'), true]
            ],
            q('Cùng độ dày, nhiệt đi qua đất nung chậm hơn qua nhôm khoảng 200 lần. Niêu đất nóng lâu không phải vì dẫn nhiệt tốt, mà vì thành dày nặng chứa nhiều nhiệt và đất dẫn nhiệt kém làm nhiệt thoát ra ngoài chậm.',
              'For the same thickness, heat passes through fired clay about 200 times slower than through aluminium. A clay pot stays hot not from good conduction, but from heavy walls storing heat and poor conduction slowing heat loss.'),
            {
              svg: figP2,
              alt: q('Bên trái là niêu đất, bên phải là nồi nhôm cùng cỡ đặt trên đế gỗ, ở giữa có dấu hỏi đỏ về lời bạn Hùng nói.',
                'Left: clay pot; right: same-size aluminium pot on wooden boards, with a red question mark between about Hung’s claim.')
            }),
          mc('p8np-p3', 'what-if',
            q('Giả sử người thợ nặn một chiếc niêu đất cùng cỡ, cùng chất đất nhưng thành chỉ mỏng bằng một nửa niêu cũ. Khi kho xong và nhấc khỏi bếp, chiếc niêu mới sẽ thế nào?',
              'Suppose a potter makes a clay pot of the same size and clay, but with walls half as thick as the old pot. Once lifted off the stove, how does the new pot behave?'),
            [
              [q('Sôi thêm lâu hơn và giữ nóng trên mâm cơm lâu hơn niêu thành dày', 'Bubbles longer off the stove and stays hot longer on the table'),
                q('Thành niêu mỏng bằng nửa thì lượng đất nung nặng bằng mấy phần trước, và nó chứa được nhiều hay ít nhiệt hơn?', 'With walls half as thick, how much less clay is in the pot, and does it store more or less thermal energy?')],
              [q('Sôi thêm ngắn hơn và nguội nhanh hơn vì chứa ít nhiệt, nhiệt thoát mau hơn', 'Bubbles for a shorter time and cools faster with less stored heat'),
                q('Thành mỏng nhẹ chứa ít năng lượng nhiệt hơn, đồng thời nhiệt truyền qua lớp đất mỏng ra ngoài cũng nhanh hơn.', 'Thinner, lighter walls store less thermal energy and let heat escape through the clay more quickly.'), true],
              [q('Sôi thêm và nguội y hệt niêu cũ vì vẫn nặn từ cùng một loại đất nung', 'Bubbles and cools the same as before since it uses the same fired clay'),
                q('Cùng một loại đất, nhưng thành dày gấp đôi có khối lượng đất và quãng đường nhiệt phải đi qua giống thành mỏng không?', 'Same clay, yet does a wall twice as thick have the same mass and the same thickness for heat to cross?')],
              [q('Không thể sôi thêm một giây nào vì thành đất mỏng đã biến thành vật dẫn nhiệt tốt', 'Cannot bubble even a moment longer since thin clay turns into a good conductor'),
                q('Làm mỏng thành niêu có biến chất đất nung thành kim loại không, hay chỉ làm lượng nhiệt giữ được giảm đi?', 'Making the wall thinner does not turn clay into metal—what actually drops when there is less clay?')]
            ],
            q('Thành mỏng bằng một nửa khiến niêu nhẹ đi và chứa ít nhiệt dư hơn, đồng thời nhiệt từ nước kho cũng đi qua lớp đất mỏng thoát ra không khí nhanh hơn. Vì vậy niêu mới sôi thêm ngắn hơn và nguội mau hơn.',
              'Halving wall thickness makes the pot lighter so it holds less spare heat, and heat also escapes through the thinner clay faster. Thus the new pot bubbles for a shorter time and cools faster.'),
            {
              svg: figP3,
              alt: q('Bên trái là niêu đất cũ thành dày, bên phải là niêu đất mới cùng cỡ nhưng thành mỏng bằng một nửa, ở giữa có dấu hỏi đỏ.',
                'Left: old thick-walled clay pot; right: new same-size clay pot with walls half as thick, with a red question mark between.')
            }),
          {
            id: 'p8np-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử khi tắt bếp, thành niêu còn dư 54 kJ. Một phần ba mất ra không khí, phần còn lại làm nước sôi hoá hơi. Mỗi gam cần 2,25 kJ. Bao nhiêu gam nước hoá hơi thêm?',
              'Suppose at shut-off, the clay wall holds 54 kJ of spare heat. One-third escapes to the air, and the rest vaporises boiling stew. Each gram needs 2.25 kJ. How many grams of water vaporise?'),
            figure: {
              svg: figP4,
              alt: q('Niêu đất vừa rời bếp kèm số liệu giả sử 54 kJ và 2,25 kJ mỗi gam, hỏi bao nhiêu gam nước hoá hơi thêm.',
                'A clay pot just off the stove with assumed givens 54 kJ and 2.25 kJ per gram, asking how many grams of water vaporise.')
            },
            answer: 16, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 24, feedback: q('24 g là khi con chia cả 54 kJ cho 2,25 kJ mà quên một phần ba nhiệt đã mất ra không khí.', '24 g comes from dividing all 54 kJ by 2.25 kJ, forgetting that one-third escaped to the air.') },
              { value: 8, feedback: q('Con vừa lấy phần mất ra không khí để tính, thay vì lấy phần nhiệt thật sự vào nước kho.', 'You used the part lost to the air instead of the heat that actually went into the stew.') },
              { value: 36, feedback: q('36 mới là số ki-lô-jun nhiệt vào nước kho. Chừng ấy nhiệt làm hoá hơi được bao nhiêu gam nước?', '36 is only the kilojoules entering the stew. How many grams of water can that much heat vaporise?') }
            ],
            wrongFeedback: q('Con trừ bớt phần nhiệt mất ra không khí trước, rồi xem phần vào nước đủ làm hoá hơi mấy gam.', 'Subtract the heat lost to air first, then see how many grams the remaining heat can vaporise.'),
            hint: q('Một phần ba nhiệt thoát ra ngoài, vậy còn mấy phần đi vào nước kho đang sôi?', 'One-third of the heat escapes outside, so what share goes into the boiling stew?'),
            explain: q('Phần nhiệt vào nước kho là 54 · 2/3 = 36 kJ (vì 1/3 là 18 kJ mất ra không khí). Lượng nước hoá hơi thêm là 36 : 2,25 = 16 g.',
              'Heat entering the stew is 54 · 2/3 = 36 kJ (since 1/3, or 18 kJ, escapes to air). Water vaporised is 36 / 2.25 = 16 g.')
          },
          {
            id: 'p8np-p5', type: 'order', kind: 'explain',
            prompt: q('Người lớn bắt đầu kho một nồi cá bằng niêu đất. Con xếp năm diễn biến sau theo đúng thứ tự xảy ra.',
              'An adult starts stewing fish in a clay pot. Put these five events in the exact order they happen.'),
            figure: {
              svg: figP5,
              alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên theo hàng ngang.',
                'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows in a row.')
            },
            items: [
              { text: q('Người lớn đặt niêu lên bếp nguội rồi bật lửa nhỏ', 'An adult sets the pot on a cool stove and lights a low flame') },
              { text: q('Mặt ngoài thành niêu nhận nhiệt từ lửa nên nóng lên', 'The outer clay wall takes heat from the flame and warms up') },
              { text: q('Nhiệt đi qua lớp đất dày làm mặt trong thành niêu nóng lên', 'Heat crosses the thick clay and warms the inner wall') },
              { text: q('Nước kho nhận nhiệt từ mặt trong niêu, nóng dần tới sôi', 'The stew takes heat from the inner wall and warms to a boil') },
              { text: q('Tắt bếp rồi mà thành niêu vẫn truyền nhiệt làm nước còn sủi', 'After shut-off, the hot clay wall keeps heating so the stew bubbles') }
            ],
            wrongFeedback: q('Với mỗi cặp việc, con tự hỏi: việc này có cần việc kia xảy ra trước không?', 'For each pair of events, ask yourself: does this one need the other to happen first?'),
            hint: q('Nhiệt luôn đi từ chỗ nóng hơn sang chỗ ít nóng hơn. Lúc lửa đang cháy, chỗ nào nóng nhất?', 'Heat always moves from hotter to cooler places. While the flame burns, where is it hottest?'),
            explain: q('Đặt niêu lên bếp nguội rồi bật lửa nhỏ; mặt ngoài nóng trước, nhiệt truyền qua thành đất sang mặt trong rồi làm nước kho sôi. Tắt bếp xong, thành niêu nóng hơn vẫn đun cho nước sủi thêm.',
              'Set the pot on a cool stove and light a low flame; the outer wall warms first, heat crosses to the inner wall and boils the stew, and after shut-off the hot wall keeps it bubbling.')
          },
          mc('p8np-p6', 'real-world',
            q('Bảng ghi bốn cái nồi giả sử cùng cỡ, đựng cùng lượng cá kho đang sôi, vừa bưng ra mâm cơm. Nồi nào giữ nóng lâu nhất?',
              'The table lists four assumed same-size pots holding equal boiling fish stew, just brought to the table. Which pot stays hot the longest?'),
            [
              [q('Nồi A vì làm bằng nhôm thành 3 mm và có đậy nắp kín', 'Pot A made of 3 mm aluminium with the lid kept on'),
                q('Nhôm dẫn nhiệt nhanh hơn đất rất nhiều, lại mỏng 3 mm nên chứa ít nhiệt và toả ra ngoài mau.', 'Aluminium conducts far faster than clay, and at 3 mm thin it stores little heat and loses it fast.')],
              [q('Nồi B vì làm bằng đất nung thành 10 mm dày dặn nhất', 'Pot B made of fired clay with thick 10 mm walls'),
                q('Con nhìn cột nắp của nồi B: để mở nắp thì hơi nước bốc lên mang nhiệt đi thế nào?', 'Check the lid column for pot B: with the lid off, how does rising steam affect heat loss?')],
              [q('Nồi C vì bằng đất nung thành 10 mm dày và có đậy nắp', 'Pot C made of thick 10 mm fired clay with its lid on'),
                q('Đủ cả ba điều kiện: đất nung dẫn nhiệt kém, thành dày 10 mm nặng chứa nhiều nhiệt và đậy nắp bớt bay hơi.', 'All three help: poor-conducting clay, heavy 10 mm walls holding heat, and a closed lid curbing evaporation.'), true],
              [q('Nồi D vì bằng đất nung thành 5 mm nhẹ hơn và đậy nắp', 'Pot D made of lighter 5 mm fired clay with its lid on'),
                q('Cả C và D đều là đất nung đậy nắp, nhưng thành 5 mm chứa ít nhiệt hơn thành 10 mm hay nhiều hơn?', 'Both C and D are covered clay pots, yet does a 5 mm wall hold less heat or more than a 10 mm wall?')]
            ],
            q('Nồi giữ nóng lâu nhất cần chất dẫn nhiệt kém (đất nung), thành dày nặng chứa nhiều nhiệt (10 mm) và đậy nắp để bớt hơi nước mang nhiệt đi. Nồi A bằng nhôm mỏng, nồi B mở nắp, nồi D mỏng 5 mm; chỉ nồi C đạt cả ba.',
              'To stay hot longest, a pot needs poor conduction (clay), thick heavy walls storing heat (10 mm), and a lid to curb evaporation. Pot A is thin aluminium, B has no lid, D is 5 mm thin; only pot C has all three.'),
            {
              svg: figP6,
              alt: q('Bảng bốn chiếc nồi giả sử gồm chất liệu, độ dày thành (mm) và nắp: A nhôm 3 đậy; B đất nung 10 mở; C đất nung 10 đậy; D đất nung 5 đậy.',
                'Table of four assumed pots listing material, wall thickness (mm), and lid: A aluminium 3 on; B clay 10 off; C clay 10 on; D clay 5 on.')
            })
        ]
      },
      apply: {
        intro: q('Ba tình huống kho cá, giữ bền niêu và giải thích ngoài đời. Mọi nhân vật và tình huống đều là giả sử.',
          'Three real-life cooking, pot-care, and explanation situations. All characters and cases are made up.'),
        questions: [
          mc('p8np-a1', 'real-world',
            q('Giả sử nhà Thu vừa kho cá xong, người lớn dùng găng dày bưng niêu đất rất nóng xuống. Đặt niêu lên chỗ nào sau đây an toàn để niêu khỏi nứt?',
              'Suppose Thu’s family just finished stewing fish and an adult lifts the scorching clay pot with thick mitts. Where is it safest to set the pot so it does not crack?'),
            [
              [q('Đặt lên chiếc rế tre khô hay tấm đế gỗ khô trên bàn ăn', 'Set it on a dry bamboo trivet or dry wood board on table'),
                q('Tre và gỗ khô dẫn nhiệt kém nên đáy niêu không bị hạ nhiệt đột ngột, tránh co gấp gây nứt.', 'Dry bamboo and wood conduct poorly, so the hot base does not chill suddenly and crack.'), true],
              [q('Đặt thẳng lên nền gạch men vừa lau xong còn ướt', 'Set it right on a freshly mopped wet tile floor'),
                q('Gạch men lạnh kèm lớp nước ướt hút nhiệt ở đáy niêu rất nhanh. Mặt ngoài đáy niêu lúc ấy sẽ ra sao?', 'Cold tile and water draw heat from the base fast. What happens to the outside of the pot base then?')],
              [q('Đặt vào bồn rửa chén đang có sẵn vũng nước lạnh dưới đáy', 'Set it in a kitchen sink holding a puddle of cold water'),
                q('Vũng nước lạnh làm đáy niêu co lại đột ngột trong khi thân niêu phía trên vẫn đang nóng nở.', 'The cold puddle shrinks the bottom suddenly while the hot pot sides above stay expanded.')],
              [q('Đặt lên tấm mặt đá lạnh vừa mới lấy từ trong tủ mát ra', 'Set it on a chilled stone slab taken straight from a fridge'),
                q('Mặt đá lạnh lấy nhiệt từ đáy niêu nhanh và tạo chênh nhiệt độ lớn với phần thành đang nóng.', 'A cold stone slab pulls heat out fast and creates a big temperature gap with the hot wall.')]
            ],
            q('Đế gỗ, rế tre hay giấy lót khô dẫn nhiệt kém nên không làm đáy niêu nguội đột ngột. Đặt niêu nóng lên nền gạch ướt, vũng nước lạnh hay mặt đá lạnh dễ làm đáy co gấp và nứt vỡ.',
              'Dry wood, bamboo trivets, or dry pads conduct poorly so the pot base does not chill suddenly. Cold wet tile, puddles, or chilled stone shrink the base unevenly and can crack the pot.'),
            {
              svg: figA1,
              alt: q('Bốn ô trung tính về chỗ đặt niêu nóng: rế tre khô, gạch ướt, vũng nước và mặt đá mát.',
                'Four neutral boxes for setting a hot pot: dry bamboo, wet tiles, cold sink, and cold stone.')
            }),
          mc('p8np-a2', 'real-world',
            q('Giả sử ở một quán cơm niêu, cá kho hay bị cạn và hơi cháy, dù đầu bếp đã tắt bếp đúng lúc nước kho vừa sánh. Quán nên đổi cách nấu thế nào?',
              'Suppose a clay-pot diner often overcooks its fish stew even though the chef turns off the stove right when the sauce looks perfect. How should the chef adjust?'),
            [
              [q('Vặn lửa to hơn nữa ở vài phút cuối để kho thật nhanh rồi tắt bếp', 'Turn the flame much higher near the end to finish fast then shut off'),
                q('Lửa to lúc cuối làm mặt ngoài thành niêu còn nóng hơn nữa. Khi tắt bếp, lượng nhiệt dư truyền vào cá sẽ ít đi hay nhiều thêm?', 'A higher flame makes the outer clay wall even hotter. After shut-off, will spare heat entering the stew drop or grow?')],
              [q('Dội ngay nước lạnh lên mặt ngoài thành niêu cho nồi nguội hẳn tức thì', 'Splash cold water over the scorching outer clay wall to chill it right away'),
                q('Dội nước lạnh vào niêu đất đang rất nóng dễ làm niêu nứt vỡ, bắn nước sôi rất nguy hiểm.', 'Splashing cold water on a scorching clay pot can crack it and splatter boiling stew dangerously.')],
              [q('Trùm chiếc khăn bông dày kín quanh niêu sau khi tắt để món mau nguội', 'Wrap a thick dry towel tightly around the pot after shut-off to cool'),
                q('Khăn bông khô dẫn nhiệt kém. Quấn khăn quanh niêu làm nhiệt thoát ra không khí nhanh hơn hay chậm hơn?', 'A dry towel conducts heat poorly. Wrapping it around the pot makes heat escape faster or slower?')],
              [q('Tắt bếp sớm hơn một chút vì nhiệt dư trong thành niêu còn đun tiếp', 'Switch off the stove a bit earlier since spare wall heat keeps cooking'),
                q('Tắt bếp sớm một chút để lượng nhiệt còn dư trong thành niêu làm nước sánh vừa đủ, không bị quá tay.', 'Shutting off a bit early lets the wall’s stored spare heat finish thickening the stew without scorching.'), true]
            ],
            q('Vì thành niêu đất dày còn nóng hơn nước kho khi vừa tắt bếp, nhiệt dư vẫn truyền tiếp vào món ăn thêm một lúc. Tắt bếp sớm hơn một chút sẽ giúp món vừa tới, không bị cạn quá tay.',
              'Because thick clay walls remain hotter than the stew at shut-off, spare heat keeps cooking the food for a while. Switching off a little earlier keeps the stew from drying out.'),
            {
              svg: figA2,
              alt: q('Niêu đất đã tắt bếp đặt trên đế gỗ nhưng nước kho vẫn sủi mạnh và bốc hơi, bên phải có dấu hỏi đỏ.',
                'A clay pot off the stove on a wooden board still bubbling hard and steaming, with a red question mark on the right.')
            }),
          {
            id: 'p8np-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con thắc mắc: “Đất dẫn nhiệt kém thì phải khó nóng, vậy sao niêu đất lại nóng lâu được?” Con trả lời bạn thế nào?',
              'Your friend asks: “If clay conducts heat poorly, it should be hard to heat up, so how can a clay pot stay hot so long?” How do you reply?'),
            figure: {
              svg: figA3,
              alt: q('Hình vẽ trung tính màu xám về chiếc niêu đất thành dày đậy nắp, kèm dấu hỏi đỏ hỏi vì sao dẫn nhiệt kém mà lại nóng lâu.',
                'Neutral grey drawing of a covered thick-walled clay pot, with a red question mark asking why poor conduction still keeps it hot.')
            },
            points: [
              q('Đúng là đất dẫn nhiệt kém nên lúc mới bắc bếp niêu nóng chậm và lâu sôi hơn.', 'Clay does conduct poorly, so the pot heats slowly and takes longer to boil.'),
              q('Nhưng khi đã nóng rồi, thành niêu dày và nặng nên chứa được nhiều năng lượng nhiệt.', 'Yet once hot, its thick heavy wall holds a large store of thermal energy.'),
              q('Lúc rời bếp, chính đất dẫn nhiệt kém lại cản nhiệt thoát ra ngoài nên niêu nguội chậm.', 'Off the stove, poor conduction slows heat loss outward, so the pot cools slowly.')
            ],
            model: q('Đúng rồi, đất dẫn nhiệt kém nên lúc mới đun niêu lâu sôi hơn thật. Nhưng khi đã nóng, thành niêu dày nặng chứa nhiều năng lượng nhiệt. Rời bếp rồi, chính lớp đất dẫn nhiệt kém lại cản nhiệt thoát ra ngoài nên niêu nguội chậm và giữ nóng lâu.',
              'You’re right: poor conduction does make a clay pot slower to boil at first. Yet once heated, its thick heavy walls store lots of thermal energy. Off the stove, that same poor conduction slows heat from escaping outward, so the pot cools slowly and stays hot.'),
            explain: q('Đất dẫn nhiệt kém làm nhiệt đi chậm theo cả hai chiều: lúc đun thì lâu nóng, còn lúc nhấc xuống lại thoát nhiệt chậm; kết hợp với thành dày nặng chứa nhiều nhiệt nên niêu giữ nóng lâu.',
              'Poor conduction slows heat both ways: slow to heat up on the stove and slow to lose heat off it; combined with thick heavy walls storing plenty of heat, the pot stays hot long.')
          }
        ],
        mission: q('Khi có người lớn ở nhà, nhờ người lớn rót cùng lượng nước ấm khoảng 45 °C vào một ly sứ dày và một ly nhôm hoặc ly nhựa mỏng đã để ở nhiệt độ phòng. Con sờ nhẹ mặt ngoài hai ly ngay sau khi rót và sau 1 phút xem ly nào ấm lên trước, vẽ lại rồi viết 2 câu về nhiệt đi qua thành ly.',
          'With an adult at home, ask them to pour equal warm water at about 45 °C into a thick ceramic mug and a thin aluminium or plastic cup already at room temperature. Gently touch the outside of both right after pouring and after 1 minute to see which warms first, draw what happened, and write 2 sentences about heat crossing the cup wall.')
      },
      review: {
        cards: [
          {
            id: 'p8np-r1',
            front: q('Vì sao niêu đất nhấc khỏi bếp rồi mà nước kho vẫn còn sôi thêm một lúc?', 'Why does stew in a clay pot keep bubbling for a while after leaving the stove?'),
            back: q('Khi rời bếp, thành niêu đất dày còn nóng hơn nước kho và chứa nhiều nhiệt dư nên truyền tiếp nhiệt vào nước cho tới khi hai bên nóng ngang nhau.', 'Off the stove, the thick clay wall is still hotter than the stew and holds spare heat, passing it into the stew until temperatures match.')
          },
          {
            id: 'p8np-r2',
            front: q('Vì sao niêu đất giữ nóng trên mâm cơm lâu hơn nồi nhôm mỏng cùng cỡ?', 'Why does a clay pot stay hot longer on the table than a thin aluminium pot of the same size?'),
            back: q('Vì thành niêu dày nặng chứa nhiều năng lượng nhiệt hơn, đất nung dẫn nhiệt kém nên nhiệt thoát ra ngoài chậm, và đậy nắp bớt hơi nước mang nhiệt đi.', 'Thick heavy walls store more thermal energy, poor-conducting clay slows heat loss outward, and a lid curbs heat lost in steam.')
          },
          {
            id: 'p8np-r3',
            front: q('Mỗi kilôgam đất nung có chứa nhiều nhiệt hơn hẳn mỗi kilôgam nhôm không?', 'Does each kilogram of fired clay store far more heat than each kilogram of aluminium?'),
            back: q('Không, mỗi kilôgam đất nung và nhôm chứa nhiệt xấp xỉ nhau khi nóng lên như nhau. Niêu đất chứa nhiều nhiệt hơn chủ yếu vì thành dày và nặng hơn.', 'No, each kilogram of fired clay and aluminium stores roughly equal heat for the same rise. A clay pot holds more mainly because it is heavier.')
          },
          {
            id: 'p8np-r4',
            front: q('Vì sao đổ nước lạnh vào niêu đất đang nóng dễ làm niêu bị nứt?', 'Why can pouring cold water into a hot clay pot crack it?'),
            back: q('Chỗ gặp nước lạnh co lại ngay trong khi chỗ bên cạnh còn nóng vẫn đang nở. Đất dẫn nhiệt kém nên chênh nhiệt lâu và đất nung giòn nên nứt.', 'The cold spot shrinks at once while hot clay beside it stays expanded. Because clay conducts poorly and is brittle, the pull cracks it.')
          },
          {
            id: 'p8np-r5',
            front: q('Cần nhớ những quy tắc nào để dùng niêu đất vừa bền vừa an toàn?', 'What rules keep clay-pot cooking both safe and crack-free?'),
            back: q('Bắc lên bếp nguội rồi tăng lửa dần, thêm nước nóng, không đun cạn, đặt trên đế gỗ hay rế tre khô; chỉ người lớn bưng bằng găng dày, không chạm thử.', 'Start on a cool stove with low heat, add hot water, never boil dry, rest on dry wood or bamboo; only adults lift with thick mitts, never touch to test.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
