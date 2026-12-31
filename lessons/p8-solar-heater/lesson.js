/* Lesson: p8-solar-heater — Máy nước nóng mặt trời trên mái: không bơm, sao nước nóng tự lên bình? /
 * Rooftop solar water heater: with no pump, how does hot water climb into the tank?
 * Ý chính vật lí (bài mở rộng phần Sự truyền nhiệt, KHTN 8):
 * (1) Trên nhiều mái nhà Việt Nam có dàn ống thuỷ tinh sẫm màu nằm nghiêng gắn dưới bình tròn nằm ngang;
 *     giữa dàn ống và bình hoàn toàn không có máy bơm.
 * (2) Nắng chiếu vào mặt ống sẫm màu hấp thụ bức xạ nhiệt, nóng lên rồi dẫn nhiệt cho nước bên trong.
 *     Nước nóng nở ra, khối lượng riêng nhỏ đi nên nổi dọc ống nghiêng lên bình; nước nguội nặng hơn trong bình
 *     chìm xuống ống thay chỗ, tạo vòng đối lưu tự nhiên. Hết nắng vòng chạy yếu dần rồi dừng.
 * (3) Số thật: 1 m³ nước ở 20 °C nặng khoảng 998 kg, ở 60 °C khoảng 983 kg (chênh chỉ chừng 15 kg) nên lực đẩy
 *     vòng nước khá yếu; ống phải nghiêng, thông và bình phải đặt cao hơn dàn ống (đặt bình thấp hơn phải lắp bơm).
 * (4) Ban đêm bình đặt cao hơn dàn ống nên nước nóng nhẹ đã nằm trên, nước nguội nặng nằm sẵn dưới thấp, gần như
 *     không có dòng đi ngược; bình bọc xốp cách nhiệt dày 5–5,5 cm nên qua đêm chỉ nguội khoảng 2–4 °C.
 *     Trong bình nước xếp lớp nóng trên, nguội dưới nên ống lấy nước nóng nối phần cao, nước lạnh cấp phía dưới.
 * (5) Ống thuỷ tinh hai lớp có chân không ở giữa ngăn dẫn nhiệt và đối lưu ra ngoài, còn bức xạ nhiệt vẫn đi vào.
 *     Trời nhiều mây hay bóng cây che làm nước kém nóng hơn; ở Việt Nam dàn ống thường quay hướng Nam.
 *     Thứ đi lên là nước nóng chứ không phải "nhiệt luôn đi lên"; nắng không hút nước; máy làm nước nóng, không tạo điện;
 *     "không bơm" chỉ nói vòng giữa ống và bình, nhà vẫn cần bồn cao hơn hoặc bơm cấp nước lạnh.
 *
 * Nguồn tham khảo (ngày đọc 2026-12-27):
 * - NREL (Bộ Năng lượng Mỹ), http://large.stanford.edu/courses/2012/ph240/fairbanks1/docs/17459.pdf [trích]:
 *   loại không bơm dựa vào nước ấm đi lên (đối lưu tự nhiên); bình phải ở trên dàn thu; nước nóng nhẹ hơn lên bình,
 *   nước nguội chảy xuống; ống hai lớp hút chân không bớt mất nhiệt do dẫn nhiệt và đối lưu.
 * - Hiệp hội Năng lượng Mặt trời New Zealand, https://www.solarassociation.org.nz/system/files/Chapter3_SolarSystemComponents.pdf [trích]:
 *   nước 20 °C và 60 °C có khối lượng riêng 998 và 983 kg/m³; nước nóng nằm trên, nước lạnh nằm dưới bình;
 *   lực làm nước đi vòng khá yếu; nếu bình ngang mức dàn thu, ban đêm dễ có dòng ngược.
 * - Viện Khoa học Công nghệ Xây dựng, https://www.ibst.vn/DATA/admin/Tapchi2011/NguyenSonLam4.2008.pdf [trích]:
 *   vòng đối lưu tự nhiên; bình phải cao hơn bộ thu nhiệt; lớp cách nhiệt dày 5–5,5 cm, qua đêm nguội khoảng 2–4 °C; hướng Nam.
 * - Chương trình tiết kiệm năng lượng (VNEEP) 2006, https://tietkiemnangluong.com.vn/tin-tuc/pho-bien-kien-thuc/t6141/tan-dung-nguon-nang-luong-mat-troi [trích]:
 *   bình đặt cao hơn dàn thu; nước nóng nhẹ hơn tự lên, nước lạnh nặng hơn xuống đáy ống.
 * - VNEEP 2024, http://vneec.gov.vn/tin-tuc/meo-huu-ich/t31502/kinh-nghiem-chon-mua-va-su-dung-binh-nuoc-nong-nang-luong-mat-troi [trích]:
 *   mái có nắng, không bị che; ống nước nóng càng ngắn càng tốt và nên bọc cách nhiệt; ống dễ bám bụi làm máy chạy kém.
 * - Penn State EGEE 102, https://courses.ems.psu.edu/egee102/node/2350 [trích]:
 *   loại này không cần bơm; ống chân không vẫn thu được nhiệt cả ngày nhiều mây.
 * - Kiến thức chung: viên đá pha màu thực phẩm hoặc hoa đậu biếc, sơn trắng hấp thụ kém, vệt phẩm màu, thử nước bằng mu bàn tay.
 *
 * Quy ước tính toán: mọi số đo, bảng so sánh và nhân vật trong các câu hỏi đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-solar-heater/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, skyIcon = D.skyIcon, tank = D.tank, heaterScene = D.heaterScene;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    ORANGE = '#ea580c', HOT = '#fb923c', COOL = '#60a5fa', GREY = '#cbd5e1', STEEL = '#64748b',
    FOAM = '#fde68a', TUBE_DARK = '#1e293b', SUN = '#f59e0b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|kg\/m³|kg|kJ|m³|cm|m|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°C|kg\/m³|kg|kJ|m³|cm|m|sentences|times)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: rooftop solar heater before showing loop ---------- */
  var figHook = card(
    lab(200, 26, 'máy nước nóng trên mái', 'rooftop solar heater', BLUE) +
    heaterScene({
      x: 34, y: 66, w: 256, h: 124, tankPos: 'top', tubeStyle: 'dark',
      hotState: 'neutral', loop: 'none', sun: 'strong', layers: false
    }) +
    same(352, 128, '?', RED, 36) +
    lab(200, 220, 'không bơm, nước đi đâu?', 'no pump: where does it go?', RED),
    256
  );

  /* ---------- learning part 1: radiation & conduction, expansion, convection loop ---------- */
  var figAbsorb = card(
    lab(200, 26, 'bức xạ nhiệt và dẫn nhiệt', 'radiation and conduction', BLUE) +
    skyIcon(64, 98, 'strong') +
    go(94, 96, 158, 114, SUN, 4.5) +
    go(90, 118, 154, 136, SUN, 4.5) +
    rect(170, 74, 184, 108, TUBE_DARK, LINE, 2.5, 16) +
    rect(188, 90, 148, 76, HOT, ORANGE, 2, 10) +
    go(174, 128, 214, 128, RED, 4.5) +
    dot(256, 128, 12, '#fed7aa', ORANGE, ' stroke-width="2"') +
    dot(298, 128, 12, '#fed7aa', ORANGE, ' stroke-width="2"') +
    lab(200, 220, 'ống sẫm hấp thụ nắng', 'dark tubes absorb sun', ORANGE),
    256
  );

  function parcelDots(x0, y0, cols, rows, dx, dy, col) {
    var s = '';
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        s += dot(x0 + c * dx, y0 + r * dy, 5.5, col, LINE, ' stroke-width="1.4"');
      }
    }
    return s;
  }

  var figRise = card(
    lab(200, 26, 'nóng lên → nở ra, nhẹ đi', 'warms → expands, lighter', BLUE) +
    rect(34, 72, 126, 112, '#dbeafe', BLUE, 2.2, 10) +
    parcelDots(58, 94, 4, 3, 26, 32, COOL) +
    go(170, 128, 230, 128, ORANGE, 5.5) +
    rect(240, 72, 126, 112, '#ffedd5', ORANGE, 2.2, 10) +
    parcelDots(266, 98, 3, 2, 37, 54, HOT) +
    go(303, 166, 303, 86, ORANGE, 5) +
    lab(100, 220, 'nước nguội', 'cool water', BLUE) +
    lab(300, 220, 'nước nóng', 'hot water', ORANGE),
    256
  );

  var figLoop = card(
    lab(200, 26, 'vòng đối lưu tự nhiên', 'natural convection loop', BLUE) +
    heaterScene({
      x: 66, y: 66, w: 268, h: 124, tankPos: 'top', tubeStyle: 'dark',
      hotState: 'hot', loop: 'strong', sun: 'strong', layers: true
    }) +
    lab(100, 220, 'nóng đi lên', 'hot rises', ORANGE) +
    lab(300, 220, 'nguội chìm', 'cool sinks', BLUE),
    256
  );

  /* ---------- learning part 2: tank placement, layers inside tank, foam insulation ---------- */
  var figTankPos = card(
    lab(200, 26, 'bình phải cao hơn dàn ống', 'tank must sit above tubes', BLUE) +
    heaterScene({
      x: 16, y: 66, w: 168, h: 124, tankPos: 'top', tubeStyle: 'dark',
      hotState: 'hot', loop: 'strong', sun: 'strong'
    }) +
    checkMark(172, 74) +
    path('M200,64 V192', GREY, 2) +
    heaterScene({
      x: 216, y: 66, w: 168, h: 124, tankPos: 'low', tubeStyle: 'dark',
      hotState: 'cool', loop: 'none', sun: 'strong'
    }) +
    crossMark(372, 74) +
    lab(100, 220, 'không bơm', 'no pump', GREEN) +
    lab(300, 220, 'phải có bơm', 'needs a pump', RED),
    256
  );

  var figLayers = card(
    lab(200, 26, 'nước xếp lớp trong bình', 'water layers in the tank', BLUE) +
    tank(28, 78, 168, 94, 'hot', { foam: false, layers: true, ports: true }) +
    go(216, 104, 248, 104, ORANGE, 4.5) +
    go(248, 148, 216, 148, BLUE, 4.5) +
    lab(324, 92, 'ra: nóng', 'hot out', ORANGE) +
    lab(324, 152, 'vào: lạnh', 'cold in', BLUE) +
    lab(200, 220, 'nóng ở trên, nguội ở dưới', 'hot on top, cool below', INK),
    256
  );

  var figFoam = card(
    lab(200, 26, 'lớp xốp giữ ấm bình', 'foam keeps tank warm', BLUE) +
    rect(72, 78, 256, 96, FOAM, '#b45309', 3, 48) +
    rect(100, 100, 200, 52, HOT, ORANGE, 2.4, 26) +
    crossMark(150, 89) +
    crossMark(250, 89) +
    lab(100, 220, 'dày 5–5,5 cm', '5–5.5 cm thick', ORANGE) +
    lab(300, 220, 'giảm 2–4 °C', 'drops 2–4 °C', GREEN),
    256
  );

  /* ---------- learning part 3: vacuum tube, clouds & south, supply & no electricity ---------- */
  var figVacuum = card(
    lab(200, 26, 'ống thuỷ tinh hai lớp', 'double-wall glass tube', BLUE) +
    skyIcon(54, 106, 'strong') +
    rect(134, 76, 218, 102, '#e2e8f0', LINE, 2.5, 51) +
    rect(144, 86, 198, 82, '#ffffff', STEEL, 1.5, 41, ' stroke-dasharray="6 4"') +
    rect(164, 104, 158, 46, HOT, TUBE_DARK, 4, 23) +
    go(82, 127, 166, 127, SUN, 4.5) +
    crossMark(243, 95) +
    lab(200, 220, 'chân không giữ nhiệt', 'vacuum traps heat in', GREEN),
    256
  );

  var figCloudsSouth = card(
    lab(200, 26, 'nhiều mây và bóng cây che', 'clouds and tree shade', BLUE) +
    heaterScene({
      x: 16, y: 66, w: 168, h: 124, tankPos: 'top', tubeStyle: 'dark',
      hotState: 'warm', loop: 'weak', sun: 'weak'
    }) +
    path('M200,64 V192', GREY, 2) +
    heaterScene({
      x: 216, y: 66, w: 168, h: 124, tankPos: 'top', tubeStyle: 'dark',
      hotState: 'hot', loop: 'strong', sun: 'strong'
    }) +
    lab(100, 220, 'mây: yếu hơn', 'cloudy: less', STEEL) +
    lab(300, 220, 'hướng Nam', 'facing South', ORANGE),
    256
  );

  var figSupply = card(
    lab(200, 26, 'nước nóng, không tạo điện', 'heats water, not power', BLUE) +
    rect(22, 68, 52, 42, '#bae6fd', BLUE, 2.2, 6) +
    path('M48,110 V146 H112', BLUE, 3) +
    heaterScene({
      x: 96, y: 74, w: 184, h: 112, tankPos: 'top', tubeStyle: 'dark',
      hotState: 'hot', loop: 'strong', sun: 'strong'
    }) +
    path('M338,88 L324,116 H340 L328,144', SUN, 4, ' stroke-linecap="round" stroke-linejoin="round"') +
    crossMark(334, 116) +
    lab(110, 220, 'có bồn cấp', 'cold supply', BLUE) +
    lab(310, 220, 'không điện', 'no power', RED),
    256
  );

  /* ---------- summary visual map ---------- */
  var figSummary = card(
    heaterScene({
      x: 16, y: 20, w: 170, h: 124, tankPos: 'top', tubeStyle: 'dark',
      hotState: 'hot', loop: 'strong', sun: 'strong', foam: true, layers: true
    }) +
    path('M200,14 V150', GREY, 2) +
    tank(224, 38, 148, 86, 'hot', { foam: true, layers: true, ports: false }) +
    lab(100, 176, 'ống nghiêng', 'slanted tubes', ORANGE) +
    lab(300, 176, 'bình ở trên', 'upper tank', BLUE) +
    lab(100, 228, 'đối lưu vòng', 'convection', GREEN) +
    lab(300, 228, 'xốp giữ ấm', 'foam warmth', INK),
    274
  );

  /* ---------- question figures (NO answers leaked!) ---------- */
  var figC1 = card(
    lab(200, 26, 'so hai cách đặt bình', 'compare two tank heights', BLUE) +
    heaterScene({
      x: 16, y: 66, w: 162, h: 124, tankPos: 'top', tubeStyle: 'dark',
      hotState: 'hot', loop: 'none', sun: 'strong', layers: false
    }) +
    same(200, 128, '?', RED, 34) +
    heaterScene({
      x: 222, y: 66, w: 162, h: 124, tankPos: 'low', tubeStyle: 'dark',
      hotState: 'cool', loop: 'none', sun: 'strong', layers: false
    }) +
    lab(100, 220, 'A: bình trên', 'A: top tank', ORANGE) +
    lab(300, 220, 'B: bình sân', 'B: yard tank', BLUE),
    256
  );

  /* figC2: midnight scene — moon & stars, NO Sun, NO arrows */
  var figC2 = card(
    lab(200, 26, 'nửa đêm, bình vẫn nóng', 'midnight, tank stays hot', BLUE) +
    heaterScene({
      x: 34, y: 66, w: 256, h: 124, tankPos: 'top', tubeStyle: 'dark',
      hotState: 'hot', loop: 'none', sun: 'moon', foam: true, layers: false
    }) +
    same(352, 128, '?', RED, 36) +
    lab(200, 220, 'sao không chảy ngược?', 'why no reverse flow?', RED),
    256
  );

  /* figP1: connect with Density — two 1 m³ water parcels, NO upward/downward arrows */
  var figP1 = card(
    lab(200, 26, 'so hai khối nước 1 m³', 'compare two 1 m³ blocks', BLUE) +
    rect(26, 70, 144, 96, '#dbeafe', BLUE, 2.2, 10) +
    same(98, 126, '20 °C', BLUE, 24) +
    same(200, 126, '?', RED, 34) +
    rect(230, 70, 144, 96, '#ffedd5', ORANGE, 2.2, 10) +
    same(302, 126, '60 °C', ORANGE, 24) +
    lab(98, 220, 'nặng 998 kg', 'mass 998 kg', BLUE) +
    lab(302, 220, 'nặng 983 kg', 'mass 983 kg', ORANGE),
    256
  );

  /* figP2: find-error — Khang compares sunlight to a drinking straw */
  var figP2 = card(
    lab(200, 26, 'bạn Khang: nắng hút nước?', 'Khang: sun sucks water?', RED) +
    skyIcon(72, 92, 'strong') +
    path('M58,176 L154,108', TUBE_DARK, 12, ' stroke-linecap="round"') +
    same(200, 128, '?', RED, 34) +
    rect(264, 118, 76, 62, '#dbeafe', LINE, 2.4, 6) +
    path('M302,168 L302,94 L334,76', RED, 5, ' stroke-linecap="round" stroke-linejoin="round"') +
    lab(100, 220, 'dàn ống nắng', 'solar tubes', INK) +
    lab(300, 220, 'ống hút?', 'straw?', RED),
    256
  );

  /* figP3: what-if — flat tubes level with tank */
  var figP3 = card(
    lab(200, 26, 'đặt dàn ống nằm ngang', 'tubes laid completely flat', BLUE) +
    heaterScene({
      x: 34, y: 66, w: 256, h: 124, tankPos: 'level', tubeStyle: 'dark',
      hotState: 'neutral', loop: 'none', sun: 'strong', layers: false
    }) +
    same(352, 128, '?', RED, 36) +
    lab(200, 220, 'vòng nước chạy thế nào?', 'how does the loop run?', RED),
    256
  );

  /* figP4: numeric — prints ONLY givens (21 000 kJ, 60%, 100 kg), NEVER 30, 50, 20, 12 600, 420 or 8 400 */
  var figP4 = card(
    lab(200, 26, 'số liệu giả sử', 'assumed numbers', BLUE) +
    heaterScene({
      x: 18, y: 72, w: 184, h: 114, tankPos: 'top', tubeStyle: 'dark',
      hotState: 'warm', loop: 'none', sun: 'strong', layers: false
    }) +
    lab(300, 76, '21 000 kJ', '21,000 kJ', ORANGE) +
    same(300, 128, '60%', BLUE, 22) +
    lab(300, 160, '100 kg nước', '100 kg water', INK) +
    lab(200, 220, 'nóng thêm bao nhiêu °C?', 'how many °C warmer?', RED),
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

  /* figP6: neutral table of 4 assumed setups (ZERO overlap with p4 numbers) */
  var P6_ROWS = [
    ['A', 'below', 'thấp hơn', 'below', 'dark', 'sẫm', 'dark', 'all', 'cả ngày', 'all day'],
    ['B', 'above', 'cao hơn', 'above', 'white', 'trắng', 'white', 'all', 'cả ngày', 'all day'],
    ['C', 'above', 'cao hơn', 'above', 'dark', 'sẫm', 'dark', 'all', 'cả ngày', 'all day'],
    ['D', 'above', 'cao hơn', 'above', 'dark', 'sẫm', 'dark', 'shade', 'bị che', 'shaded']
  ];
  var figP6 = card(
    lab(200, 26, '4 cách lắp (giả sử)', '4 setups (assumed)', BLUE) +
    lab(104, 76, 'bình', 'tank', INK) +
    lab(206, 76, 'mặt ống', 'tubes', INK) +
    lab(324, 76, 'nắng', 'sun', INK) +
    P6_ROWS.map(function (r, i) {
      var y0 = 116 + i * 64;
      return rect(10, y0, 380, 58, '#ffffff', '#94a3b8', 2, 8,
        ' class="trow" data-setup="' + r[0] + '" data-tank="' + r[1] + '" data-tube="' + r[4] + '" data-sun="' + r[7] + '"') +
        same(32, y0 + 36, r[0], INK, 22) +
        lab(104, y0 + 24, r[2], r[3], BLUE) +
        lab(206, y0 + 24, r[5], r[6], BLUE) +
        lab(324, y0 + 24, r[8], r[9], BLUE);
    }).join(''),
    382
  );

  /* figA1: 4 neutral boxes for choosing roof setup */
  var figA1 = card(
    lab(200, 26, 'chọn nơi lắp không bơm', 'pick a pumpless spot', BLUE) +
    rect(16, 62, 176, 56, '#ffffff', '#94a3b8', 2, 10) +
    lab(104, 85, 'mái có nắng', 'sunny roof', INK) +
    rect(208, 62, 176, 56, '#ffffff', '#94a3b8', 2, 10) +
    lab(296, 85, 'bình ở sân', 'yard tank', INK) +
    rect(16, 130, 176, 56, '#ffffff', '#94a3b8', 2, 10) +
    lab(104, 153, 'dưới bóng', 'tree shade', INK) +
    rect(208, 130, 176, 56, '#ffffff', '#94a3b8', 2, 10) +
    lab(296, 153, 'trong phòng', 'under lamp', INK) +
    lab(200, 220, 'chọn chỗ nào hợp lí?', 'which spot fits best?', RED),
    256
  );

  /* figA2: long winding pipe from roof tank to distant bathroom tap */
  var figA2 = card(
    lab(200, 26, 'nhà tắm xa bình nước nóng', 'bathroom far from tank', BLUE) +
    tank(22, 68, 76, 34, 'hot', { foam: true, layers: false }) +
    path('M98,86 H146 V168 H194 V96 H242 V168 H294 V142', COOL, 4.5, ' stroke-linecap="round" stroke-linejoin="round"') +
    path('M294,142 H310 V152', STEEL, 5, ' stroke-linecap="round"') +
    dot(310, 164, 3.5, COOL, BLUE, ' stroke-width="1.4"') +
    dot(310, 176, 3.5, COOL, BLUE, ' stroke-width="1.4"') +
    same(356, 126, '?', RED, 36) +
    lab(200, 220, 'sao phải xả nước lâu?', 'why run cool water long?', RED),
    256
  );

  /* figA3: completely neutral drawing for open question (NO green, NO blue, NO purple, NO orange answer cues!) */
  var figA3 = card(
    lab(200, 26, 'máy nước nóng không bơm', 'pumpless solar heater', INK) +
    heaterScene({
      x: 34, y: 66, w: 256, h: 124, tankPos: 'top', tubeStyle: 'neutral',
      hotState: 'neutral', loop: 'none', sun: 'neutral', layers: false
    }) +
    same(352, 128, '?', RED, 36) +
    lab(200, 220, 'ai đẩy nước nóng lên?', 'what lifts hot water?', INK),
    256
  );

  var altAbsorb = q('Tia nắng màu vàng chiếu vào thành ống thuỷ tinh sẫm màu; mặt ống hấp thụ nhiệt rồi dẫn nhiệt sang lớp nước ấm màu cam bên trong.',
    'Yellow sun rays hit a dark glass tube wall, which absorbs heat and conducts it into the warm orange water inside.');
  var altLoop = q('Máy nước nóng mặt trời trên mái có dàn ống sẫm nằm nghiêng và bình tròn nằm ngang ngay phía trên; mũi tên cam đi lên bình và mũi tên xanh đi xuống ống thành một vòng kín.',
    'A rooftop solar water heater with dark slanted tubes and a horizontal tank right above; orange arrows rise into the tank and blue arrows return down into the tubes in a closed loop.');
  var altTankPos = q('Bên trái là bình đặt cao hơn dàn ống có vòng nước chạy và dấu tích xanh. Bên phải là bình đặt dưới sân thấp hơn dàn ống, nước nguội và có dấu gạch đỏ.',
    'Left: tank set above slanted tubes with a running loop and green check. Right: tank set lower in the yard, cool water, with a red cross.');
  var altFoam = q('Mặt cắt bình chứa bọc lớp xốp cách nhiệt màu vàng dày 5 đến 5,5 cm bên ngoài ruột nước nóng, hai dấu gạch đỏ ngăn nhiệt thoát ra ngoài.',
    'Cross-section of a storage tank wrapped in a 5 to 5.5 cm thick yellow foam layer around hot water, with two red crosses blocking heat loss.');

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
    id: 'p8-solar-heater',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Sự truyền nhiệt. Không có bơm, điều gì đưa nước nóng từ dàn ống lên bình trên mái?',
      'An extension of How heat travels. With no pump, what lifts hot water from slanted tubes into the roof tank?'),
    terms: [
      q('đối lưu', 'convection'),
      q('dẫn nhiệt', 'conduction'),
      q('bức xạ nhiệt', 'thermal radiation'),
      q('khối lượng riêng', 'density'),
      q('năng lượng nhiệt', 'thermal energy'),
      q('chất cách nhiệt', 'thermal insulator')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tập đoàn Sơn Hà', verified: '2026-12-30', title: q('Bình nước nóng năng lượng mặt trời hoạt động như thế nào?', 'How a solar water heater works (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=izmPS9Ax47g' },
      { kind: 'video', lang: 'en', source: 'Solahart Industries Pty Ltd', verified: '2026-12-30', title: q('Máy nước nóng mặt trời loại không bơm và loại có bơm (tiếng Anh)', 'How solar hot water works: thermosiphon and split systems'), url: 'https://www.youtube.com/watch?v=9tH99E2VsvU' }
    ],
    steps: {
      hook: {
        scenario: q('Trên nhiều mái nhà Việt Nam có một dàn ống thuỷ tinh sẫm màu nằm nghiêng, phía trên là chiếc bình tròn nằm ngang. Loại máy này chỉ có dàn ống nối với bình, không có bơm đưa nước qua lại giữa ống và bình.',
          'On many Vietnamese roofs sits a row of dark slanted glass tubes with a round horizontal tank right above them. This type has only tubes joined to the tank, with no pump moving water between them.'),
        prompt: q('Trưa nắng đẹp, không bơm cũng không cắm điện, phần nước nóng lên trong dàn ống sẽ đi đâu?',
          'On a sunny noon, with no pump and no power plugged in, where does the water warmed inside the tubes go?'),
        figure: {
          svg: figHook,
          alt: q('Máy nước nóng mặt trời trên mái gồm dàn ống sẫm nằm nghiêng và bình tròn nằm ngang phía trên dưới nắng, kèm dấu hỏi đỏ.',
            'A rooftop solar water heater with dark slanted tubes and a round horizontal tank above under sunshine, with a red question mark.')
        },
        options: [
          { text: q('Nằm yên trong dàn ống, không tự lên được bình chứa', 'Stays still in the tubes and cannot climb into the tank') },
          { text: q('Tự đi lên theo ống nghiêng vào bình, nước nguội xuống thay', 'Climbs up the slanted tubes into the tank as cool water drops') },
          { text: q('Trào ngược xuống đáy dàn ống rồi chảy tràn ra ngoài mái', 'Flows down to the tube bottoms and spills out onto the roof') }
        ],
        answer: 1,
        reveal: q('Nước nóng tự đi lên theo ống nghiêng vào bình, còn nước nguội hơn trong bình trượt xuống ống thay chỗ. Không cần bơm hay điện cho vòng nước này. Nhưng vì sao nước nóng lại tự đi lên được, bình đặt đâu mới chạy, và sao nửa đêm nước trong bình vẫn ấm lâu?',
          'Warm water climbs up the slanted tubes into the tank while cooler water from the tank slips down to replace it. No pump or electricity drives this loop. Yet why does warm water rise on its own, where must the tank sit, and how does the tank stay warm through the night?')
      },
      explore: {
        intro: q('Hai trò dưới đây dùng một máy nước nóng mặt trời không bơm giả sử để con đoán kết quả thay đổi và đọc dấu hiệu. Con đoán trước rồi hình mới hiện kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'Both games use an assumed pumpless solar water heater so you can predict changes and read clues. Guess first before the picture updates. Only your first guess of each case counts.'),
        widget: 'p8-solar-heater/lab',
        tasks: [
          { id: 'p8nn-t1', auto: true, text: q('Mở Đổi thế này thì sao? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What if we change this? Get 4 cases right on the first guess.') },
          { id: 'p8nn-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell? Get 4 cases right on the first guess.') },
          { id: 'p8nn-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao máy nước nóng mặt trời không bơm cần nắng, ống nghiêng và bình ở trên cao?', 'Answer for yourself, then tick: why does a pumpless solar water heater need sunlight, slanted tubes, and an upper tank?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cách nước tự đi vòng khi có nắng', 'How water loops on its own in sunlight'),
            items: [
              {
                svg: figAbsorb,
                alt: altAbsorb,
                text: q('Nắng chiếu vào ống sẫm màu; mặt ống hấp thụ bức xạ nhiệt, nóng lên rồi truyền nhiệt cho nước.',
                  'Sunlight hits the dark tubes; the surface absorbs thermal radiation, warms up, and passes heat to the water.')
              },
              {
                svg: figRise,
                alt: q('Bên trái là khối nước nguội có các chấm xanh xếp dày; bên phải là khối nước nóng có các chấm cam thưa hơn kèm mũi tên nổi lên.',
                  'Left: cool water with tightly packed blue dots; right: hot water with sparser orange dots and an upward arrow.'),
                text: q('Nước nóng nở ra, khối lượng riêng nhỏ đi nên nổi lên theo ống nghiêng đi vào bình chứa.',
                  'Heated water expands, its density drops, and it rises up the slanted tubes into the storage tank.')
              },
              {
                svg: figLoop,
                alt: altLoop,
                text: q('Nước nguội hơn trong bình chìm xuống ống thay chỗ; dòng đi vòng như vậy là đối lưu tự nhiên.',
                  'Cooler water in the tank sinks into the tubes to replace it; this continuous loop is natural convection.')
              }
            ]
          },
          {
            type: 'callout', kind: 'real',
            text: q('Giữa 20 °C và 60 °C, mỗi mét khối nước chỉ nhẹ đi chừng 15 kg nên lực đẩy vòng nước khá yếu; ống phải nghiêng và thông.',
              'Between 20 °C and 60 °C, each cubic metre of water gets only about 15 kg lighter, so the loop push is weak; tubes must stay slanted and clear.')
          },
          {
            type: 'check',
            question: mc('p8nn-c1', 'explain',
              q('Giả sử hai máy không bơm như nhau, cùng nắng. Nhà A đặt bình trên ống, nhà B dưới sân. Chiều, bình A nóng, bình B nguội dù đầu ống nóng. Vì sao?',
                'Suppose two identical pumpless heaters share the sun. Tank A sits above tubes, tank B in the yard. Tank A heats up; tank B stays cool though tube tops get hot. Why?'),
              [
                [q('Ống xuống sân dài quá nên nước nóng kịp nguội sạch trước khi tới bình', 'The pipe to the yard is too long, so hot water cools off on the way'),
                  q('Nếu nước nóng tự chảy xuống được thì đoạn ống gần bình ít nhất cũng ấm lên. Nước nóng có tự đi xuống không?', 'If hot water flowed downward on its own, the pipe near the tank would at least warm up. Does hot water sink by itself?')],
                [q('Nước nóng nhẹ hơn kẹt lại đầu trên ống, không tự đi vòng xuống bình thấp hơn', 'Lighter hot water stalls at the tube tops and cannot loop down to a lower tank'),
                  q('Nước nóng nhẹ hơn chỉ nổi lên trên, nên khi bình ở thấp hơn thì không tạo được vòng đối lưu.', 'Lighter hot water only rises, so placing the tank lower prevents any convection loop from forming.'), true],
                [q('Ở dưới sân không có nắng chiếu trực tiếp vào vỏ bình nên nước bên trong không nóng', 'Sunlight cannot hit the tank shell in the yard directly, so its water never heats'),
                  q('Bình chứa bọc lớp xốp cách nhiệt dày chứ không tự đón nắng đun nước. Bộ phận nào mới đun nước nóng?', 'The tank wears thick insulating foam and does not absorb sun itself. Which part actually warms the water?')],
                [q('Áp suất không khí ở sân lớn hơn trên mái nên nén chặt không cho nước chảy vào bình', 'Air pressure down in the yard is stronger than on the roof and blocks water entry'),
                  q('Xuống thấp một tầng nhà thì áp suất không khí chỉ đổi rất ít. Vậy điều gì làm vòng nước dừng lại?', 'Going down one floor barely changes air pressure. So what really stops the water from moving?')]
              ],
              q('Nước nóng nhẹ hơn chỉ tự đi lên, còn nước nguội nặng hơn nằm yên dưới thấp. Khi bình thấp hơn dàn ống, nước nóng kẹt ở đầu trên ống và không có vòng chạy; muốn dùng cách này phải lắp bơm.',
                'Lighter hot water only rises while heavier cool water rests below. With the tank lower than the tubes, hot water gets trapped at the tube tops with no loop; that setup needs a pump.'),
              {
                svg: figC1,
                alt: q('Bên trái là nhà A đặt bình trên đầu dàn ống; bên phải là nhà B đặt bình thấp hơn dàn ống dưới sân; ở giữa có dấu hỏi đỏ.',
                  'Left: house A with the tank above the slanted tubes; right: house B with the tank lower in the yard; red question mark between.')
              })
          },
          {
            type: 'chain',
            title: q('Vị trí bình chứa và lớp nước trong bình', 'Tank placement and water layers inside'),
            items: [
              {
                svg: figTankPos,
                alt: altTankPos,
                text: q('Nước nóng chỉ tự đi lên nên bình phải cao hơn dàn ống; đặt bình thấp hơn thì phải lắp bơm.',
                  'Hot water only rises, so the tank must sit above the tubes; placing the tank lower requires a pump.')
              },
              {
                svg: figLayers,
                alt: q('Bình chứa cắt ngang có lớp nước nóng màu cam ở trên nối ống lấy nước ra, lớp nước nguội màu xanh ở dưới nối ống cấp nước lạnh vào.',
                  'Cutaway tank with an upper orange hot layer joined to the hot outlet and a lower blue cool layer joined to the cold inlet.'),
                text: q('Nước trong bình xếp lớp nóng trên, nguội dưới; ống lấy nước nóng nối trên cao, nước lạnh cấp phía dưới.',
                  'Water layers hot on top and cool below; the hot outlet connects high up while cold water enters low.')
              },
              {
                svg: figFoam,
                alt: altFoam,
                text: q('Bình bọc lớp xốp cách nhiệt dày 5–5,5 cm nên qua đêm nước chỉ nguội khoảng 2–4 °C.',
                  'A 5–5.5 cm foam insulation layer wraps the tank, so the water cools by only about 2–4 °C overnight.')
              }
            ]
          },
          {
            type: 'check',
            question: mc('p8nn-c2', 'explain',
              q('Nửa đêm, dàn ống đã nguội nhưng bình phía trên vẫn rất nóng. Vì sao nước nóng trong bình không tự chảy ngược xuống dàn ống?',
                'At midnight the glass tubes have cooled down, yet the upper tank stays very hot. Why does hot water in the tank not loop back down into the tubes?'),
              [
                [q('Đêm tối có van điện tự động đóng kín mọi miệng ống nối vào đáy bình', 'An electric valve shuts every tube mouth under the tank at nightfall'),
                  q('Hệ thống không bơm này hoàn toàn không dùng điện hay van tự động đóng mở giữa ống và bình.', 'This pumpless system uses no power and no automatic valve between the tubes and the tank.')],
                [q('Ban đêm nhiệt độ thấp khiến nước nóng đặc lại nên bám chặt thành bình', 'Cool night air thickens hot water so it clings tightly inside the tank'),
                  q('Nước trong bình vẫn đang rất nóng và lỏng bình thường. Điều gì quyết định phần nước nào ở trên hay dưới?', 'The water inside is still hot and liquid. What decides which water stays above and which stays below?')],
                [q('Nước nguội nặng hơn ở sẵn dưới thấp, nước nóng nhẹ nằm trên nên đứng yên', 'Heavier cool water already sits low while lighter hot water rests above'),
                  q('Khi phần nhẹ nằm trên và phần nặng nằm sẵn dưới thấp thì không sinh ra dòng đối lưu đi vòng.', 'With lighter water on top and heavier water already below, no convection loop can start.'), true],
                [q('Lớp xốp bọc quanh vỏ bình hút giữ toàn bộ nước nóng không cho trượt xuống', 'The foam layer around the tank pulls hot water in so it cannot slip down'),
                  q('Lớp xốp bọc ngoài vỏ bình chỉ cản nhiệt thoát ra không khí, chứ không hút giữ nước bên trong bình.', 'Foam outside the tank wall only slows heat loss to air; it does not pull on the water inside.')]
              ],
              q('Vì bình cao hơn dàn ống, ban đêm nước nóng nhẹ hơn đã nằm trên còn nước nguội nặng hơn nằm sẵn dưới thấp trong ống nên dòng đối lưu gần như dừng hẳn. Hết nắng vòng chạy yếu dần rồi dừng.',
                'With the tank above the tubes, lighter hot water already sits on top at night while heavier cool water sits below in the tubes, so convection nearly stops once sunlight ends.'),
              {
                svg: figC2,
                alt: q('Cảnh ban đêm có trăng khuyết và sao trên trời tối, không có Mặt Trời; bình nước nóng bọc xốp nằm trên dàn ống nguội, kèm dấu hỏi đỏ.',
                  'Night scene with crescent moon and stars, no Sun; insulated hot tank above cooled tubes, with a red question mark.')
              })
          },
          {
            type: 'chain',
            title: q('Ống chân không, nắng mây và hiểu cho đúng', 'Vacuum tubes, clouds, and getting it right'),
            items: [
              {
                svg: figVacuum,
                alt: q('Mặt cắt ống thuỷ tinh hai lớp có khoảng chân không ở giữa: tia nắng đi qua vào lõi nước nóng, còn dấu gạch đỏ chặn dẫn nhiệt và đối lưu thoát ra.',
                  'Cross-section of a double-wall glass tube with vacuum between walls: sun rays enter the hot core while a red cross blocks conduction and convection out.'),
                text: q('Ống hai lớp có chân không ở giữa ngăn dẫn nhiệt và đối lưu, còn bức xạ nhiệt vẫn vào được.',
                  'A vacuum between double glass walls blocks conduction and convection out, while thermal radiation still enters.')
              },
              {
                svg: figCloudsSouth,
                alt: q('Bên trái là máy dưới trời nhiều mây có vòng nước yếu hơn; bên phải là máy đón nắng tốt hướng Nam có vòng nước mạnh hơn.',
                  'Left: heater under clouds with a weaker loop; right: heater facing South in full sun with a stronger loop.'),
                text: q('Trời nhiều mây hay bóng cây che làm nước kém nóng hơn; ở Việt Nam dàn ống thường quay hướng Nam.',
                  'Clouds or tree shade make the water warm less; in Vietnam the tubes are usually angled to face South.')
              },
              {
                svg: figSupply,
                alt: q('Bên trái là bồn nước lạnh đặt cao hơn cấp vào máy nước nóng mặt trời; bên phải là tia sét bị gạch chéo đỏ cho thấy máy không tạo ra điện.',
                  'Left: a higher cold-water tank feeding the solar heater; right: a crossed-out lightning bolt showing the heater makes no electricity.'),
                text: q('Máy này làm nước nóng, không tạo ra điện; nhà vẫn cần bồn cao hơn hoặc bơm để cấp nước lạnh.',
                  'This heater warms water and makes no electricity; the house still needs a higher tank or pump for cold supply.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Bình đặt trên cao chỉ để vòi nước chảy mạnh? Chưa đủ. Bình phải cao hơn dàn ống thì nước nóng mới tự đi lên bình mà không cần bơm.',
              'Is the tank placed high only for strong tap flow? Not just that. Sitting above the tubes lets hot water climb in without a pump.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Có phải “nhiệt luôn đi lên”? Không hẳn. Thứ đi lên là dòng nước nóng nhẹ hơn, còn nhiệt vẫn truyền xuống khi dẫn nhiệt hay bức xạ.',
              'Does “heat always rise”? Not really. Lighter hot water is what rises; heat itself still moves downward by conduction or radiation.')
          },
          {
            type: 'callout', kind: 'model',
            text: q('Mọi số đo, bảng so sánh và nhân vật trong các câu hỏi dưới đây đều là giả sử. Số liệu thật chỉ gồm khối lượng riêng nước và lớp xốp đã nêu.',
              'All readings, comparison tables, and characters in the questions below are made up. Real figures are only the water density and foam thickness given.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Nước nóng ngày nắng có thể gây bỏng: mở nước lạnh trước, thử bằng mu bàn tay ngoài mép dòng, người lớn pha cho em nhỏ; không trèo lên mái.',
              'Water can get scalding hot on sunny days: open cold water first, test the stream edge with the back of your hand, adults mix for young kids; never climb onto the roof.')
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Bên trái là máy nước nóng trên mái có ống nghiêng sẫm, bình đặt trên và vòng đối lưu kín. Bên phải là bình bọc xốp xếp lớp nóng trên nguội dưới.',
            'Left: rooftop solar heater with dark slanted tubes, upper tank, and closed convection loop. Right: foam-insulated tank layered hot above cool.')
        },
        keyPoints: [
          { svg: figAbsorb, alt: altAbsorb, text: q('Ống sẫm hấp thụ bức xạ nhiệt, truyền năng lượng nhiệt cho nước.', 'Dark tubes absorb thermal radiation and warm the water inside.') },
          { svg: figLoop, alt: altLoop, text: q('Nước nóng nhẹ hơn nổi lên bình, nước nguội chìm xuống thay chỗ.', 'Lighter hot water rises to the tank; cooler water sinks down.') },
          { svg: figTankPos, alt: altTankPos, text: q('Bình phải cao hơn dàn ống để nước tự vòng mà không bơm.', 'The tank must sit above the tubes for a pumpless loop.') },
          { svg: figFoam, alt: altFoam, text: q('Bình bọc xốp cách nhiệt dày 5–5,5 cm nên giữ ấm qua đêm.', 'Thick 5–5.5 cm foam insulation keeps tank water warm overnight.') }
        ],
        links: [
          { lesson: 'p8-heat-transfer', note: q('Dàn ống thu nắng bằng bức xạ nhiệt, dẫn nhiệt vào nước rồi đưa nước nóng lên bình nhờ đối lưu.', 'The tubes take sunlight by thermal radiation, conduct heat to water, and lift hot water by convection.') },
          { lesson: 'p8-density', note: q('Khi nóng lên, nước nở ra nên khối lượng riêng giảm, nhẹ hơn nước nguội và nổi lên trên.', 'Warming makes water expand so its density drops, becoming lighter than cool water and rising.') }
        ]
      },
      practice: {
        questions: [
          mc('p8nn-p1', 'connect',
            q('Nối với bài Khối lượng riêng. 1 m³ nước 20 °C nặng 998 kg; 1 m³ nước 60 °C nặng 983 kg. Gặp nhau trong ống nghiêng, phần nước nào đi lên, vì sao?',
              'Link to Density. 1 m³ of 20 °C water has a mass of 998 kg; 1 m³ of 60 °C water has 983 kg. Meeting in a slanted tube, which water rises and why?'),
            [
              [q('Nước 60 °C đi lên vì khối lượng riêng 983 kg/m³ nhỏ hơn 998 kg/m³', 'The 60 °C water rises since 983 kg/m³ is less than 998 kg/m³'),
                q('Cùng 1 m³ nhưng nước 60 °C nhẹ hơn 15 kg nên bị nước 20 °C nặng hơn đẩy lên trên.', 'For the same 1 m³, 60 °C water is 15 kg lighter, so denser 20 °C water pushes it upward.'), true],
              [q('Nước 20 °C đi lên vì khối lượng riêng 998 kg/m³ lớn hơn 983 kg/m³', 'The 20 °C water rises since 998 kg/m³ is more than 983 kg/m³'),
                q('Phần nước có khối lượng riêng lớn hơn thì nặng hơn khi cùng thể tích; nó sẽ nổi lên hay chìm xuống?', 'Water with greater density is heavier for the same volume; does it float up or sink down?')],
              [q('Hai phần đứng yên tại chỗ vì chênh 15 kg trên 1 m³ là quá nhỏ', 'Both stay still since a 15 kg gap in 1 m³ is far too tiny'),
                q('Chênh 15 kg mỗi mét khối làm lực đẩy khá yếu nhưng vẫn đủ đẩy nước đi vòng trong ống nghiêng.', 'A 15 kg gap per cubic metre gives a modest push, yet it still drives a loop in slanted tubes.')],
              [q('Nước 60 °C chìm xuống vì khi nóng lên các phân tử co sát lại hơn', 'The 60 °C water sinks because warming pulls molecules closer'),
                q('Con nhìn lại hai số 998 kg và 983 kg: từ 20 °C lên 60 °C thì cùng 1 m³ nước nặng thêm hay nhẹ đi?', 'Look again at 998 kg and 983 kg: from 20 °C to 60 °C, does 1 m³ get heavier or lighter?')]
            ],
            q('Nước 60 °C có khối lượng riêng 983 kg/m³, nhỏ hơn nước 20 °C (998 kg/m³). Khi gặp nhau trong ống nghiêng, nước 60 °C nhẹ hơn nên nổi lên trên, còn nước 20 °C chìm xuống dưới.',
              'Water at 60 °C has density 983 kg/m³, smaller than 20 °C water (998 kg/m³). In a slanted tube, lighter 60 °C water rises while heavier 20 °C water sinks.'),
            {
              svg: figP1,
              alt: q('Hai khối nước 1 m³: bên trái 20 °C nặng 998 kg, bên phải 60 °C nặng 983 kg, ở giữa có dấu hỏi đỏ.',
                'Two 1 m³ blocks of water: left at 20 °C weighing 998 kg, right at 60 °C weighing 983 kg, with a red question mark between.')
            }),
          mc('p8nn-p2', 'find-error',
            q('Giả sử bạn Khang nói: “Nước nóng lên được bình trên mái là vì ánh nắng hút nước lên cao, giống ống hút hút nước.” Bạn Khang nhầm ở đâu?',
              'Suppose Khang says: “Hot water climbs into the roof tank because sunlight sucks water upward, just like a drinking straw.” Where is Khang wrong?'),
            [
              [q('Ánh nắng chỉ hút được nước khi trong bình có lắp thêm máy bơm điện', 'Sunlight can suck water up only when an electric pump sits in the tank'),
                q('Ánh nắng mang năng lượng tới làm ống nóng lên, chứ không tạo ra lực hút như chiếc bơm hay ống hút.', 'Sunlight brings energy that warms the tubes; it exerts no suction like a pump or drinking straw.')],
              [q('Ánh nắng thật ra đẩy nước nóng tụt xuống đáy dàn ống chứ không hút lên', 'Sunlight actually pushes hot water down to the tube bottoms instead'),
                q('Nếu nước nóng tụt xuống đáy ống thì làm sao bình đặt trên cao lại đầy nước nóng vào buổi chiều?', 'If hot water moved down to the tube bottoms, how could the upper tank fill with hot water by afternoon?')],
              [q('Ống thuỷ tinh trên mái hút nước nhờ lực hút của mặt kính sẫm màu', 'The dark glass coating itself pulls water upward by surface suction'),
                q('Mặt kính sẫm màu chỉ hấp thụ bức xạ nhiệt tốt hơn. Điều gì thật sự đẩy phần nước nhẹ hơn đi lên?', 'The dark coating only absorbs thermal radiation better. What truly pushes the lighter water upward?')],
              [q('Nắng không hút nước; nắng làm nước nóng nở ra, nhẹ hơn nên tự nổi lên', 'Sunlight does not suck water; heating expands water so it rises itself'),
                q('Nắng truyền năng lượng nhiệt làm nước giãn nở, khối lượng riêng giảm nên nước nóng nổi lên theo đối lưu.', 'Sunlight sends thermal energy that expands water, lowering its density so it rises by convection.'), true]
            ],
            q('Ánh nắng không tạo lực hút giống ống hút. Nắng chỉ truyền bức xạ nhiệt làm nước trong ống nóng lên, nở ra và nhẹ hơn nước nguội nên nổi lên bình nhờ đối lưu tự nhiên.',
              'Sunlight creates no suction like a straw. It sends thermal radiation that warms and expands tube water, making it lighter than cool water so it rises by natural convection.'),
            {
              svg: figP2,
              alt: q('Bên trái là Mặt Trời và ống nghiêng sẫm màu; bên phải là cốc nước cắm ống hút đỏ; ở giữa có dấu hỏi đỏ.',
                'Left: Sun and slanted dark tube; right: glass of water with a red drinking straw; red question mark between.')
            }),
          mc('p8nn-p3', 'what-if',
            q('Giả sử thợ đặt dàn ống nằm ngang, ngang đúng mức với bình chứa thay vì nằm nghiêng bên dưới (không lắp bơm). Khi trời nắng, vòng nước giữa ống và bình thế nào?',
              'Suppose a worker lays the tubes flat, level with the tank instead of slanted below it (with no pump). In sunshine, how does the water loop between tubes and tank work?'),
            [
              [q('Chạy mạnh hơn vì nước đi thẳng ngang đỡ phải leo dốc', 'Runs stronger since flat pipes avoid climbing uphill'),
                q('Nước nóng nổi lên nhờ lực đẩy hướng lên trên. Khi ống nằm ngang, lực hướng lên có đẩy nước chạy ngang được không?', 'Hot water moves by upward buoyancy. In a flat tube, can an upward push drive water sideways?')],
              [q('Vòng nước yếu hẳn đi, nước nóng rất khó tự đi vào bình chứa', 'Loop weakens badly so hot water barely enters the tank'),
                q('Không còn chênh độ cao giữa ống và bình nên lực đẩy vòng nước rất yếu, nước nóng khó tự dồn vào bình.', 'Without a height gap between tubes and tank, the driving push fades and hot water barely enters the tank.'), true],
              [q('Chạy y như cũ vì mặt ống vẫn đón nắng nóng ngang bằng trước', 'Runs just as before because sunshine heats the tubes equally'),
                q('Nước trong ống vẫn nóng lên, nhưng khi bình ngang bằng ống thì nước nóng có lối đi lên cao hơn để vào bình không?', 'Tube water still warms, yet when the tank sits level, does hot water have an upward path into the tank?')],
              [q('Nước nóng vẫn chạy nhanh vào bình nhờ dòng dẫn nhiệt ngang', 'Hot water still rushes into the tank by sideways conduction'),
                q('Nước là chất dẫn nhiệt kém nên không thể truyền nhiệt nhanh dọc theo cả đoạn ống nằm ngang.', 'Water conducts heat poorly, so conduction cannot carry heat rapidly along a flat pipe.')]
            ],
            q('Lực đẩy vòng nước vốn khá yếu nên cần ống nằm nghiêng và bình cao hơn để nước nóng nhẹ hơn dễ đi lên vào bình. Khi đặt ngang mức nhau, vòng nước yếu hẳn và ban đêm nước còn dễ chảy ngược.',
              'Because the driving force is weak, slanted tubes below a higher tank are needed so lighter hot water climbs in easily. Laid level, the loop weakens badly and water can even flow backward at night.'),
            {
              svg: figP3,
              alt: q('Dàn ống sẫm đặt nằm ngang hoàn toàn, ngang mức với chiếc bình đặt bên cạnh dưới nắng, kèm dấu hỏi đỏ.',
                'Dark tubes laid completely flat, level with the tank beside them under sunshine, with a red question mark.')
            }),
          {
            id: 'p8nn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử ngày nắng dàn ống nhận 21 000 kJ, 60% số ấy vào nước. Bình có 100 kg nước; làm 1 kg nóng thêm 1 °C cần 4,2 kJ. Nước nóng thêm bao nhiêu °C?',
              'Suppose the tubes receive 21,000 kJ on a sunny day, and 60% enters the water. The tank holds 100 kg; warming 1 kg by 1 °C needs 4.2 kJ. How many °C warmer is the water?'),
            figure: {
              svg: figP4,
              alt: q('Máy nước nóng trên mái dưới nắng kèm số liệu giả sử 21 000 kJ, 60% và 100 kg nước, hỏi nước nóng thêm bao nhiêu độ C.',
                'A rooftop solar heater in sunshine with assumed givens 21,000 kJ, 60%, and 100 kg water, asking how many °C warmer the water gets.')
            },
            answer: 30, tolerance: 0, unit: q('°C', '°C'),
            commonErrors: [
              { value: 50, feedback: q('50 °C là khi con lấy cả 21 000 kJ chia cho bình mà quên chỉ 60% năng lượng vào được nước.', '50 °C comes from dividing all 21,000 kJ by the tank and forgetting that only 60% enters the water.') },
              { value: 20, feedback: q('Con vừa lấy 40% phần bị hao hụt thay vì 60% phần năng lượng thật sự vào được nước.', 'You used the 40% lost part instead of the 60% of energy that actually enters the water.') },
              { value: 3000, feedback: q('Con mới tính cho 1 kg nước mà quên cả bình chứa tới 100 kg nước cùng nóng lên.', 'You computed for just 1 kg of water and forgot that all 100 kg in the tank warm up together.') }
            ],
            wrongFeedback: q('Con tìm phần năng lượng thật sự vào nước trước, rồi xem cả bình 100 kg nóng thêm 1 °C cần bao nhiêu ki-lô-jun.', 'Find the energy that actually enters the water first, then see how many kilojoules all 100 kg need to warm by 1 °C.'),
            hint: q('Chỉ một phần năng lượng nắng vào được nước, và cả 100 kg nước cùng nóng lên thêm mỗi độ.', 'Only part of the solar energy enters the water, and all 100 kg warm up together for each degree.'),
            explain: q('Năng lượng vào nước là 21 000 · 60% = 12 600 kJ. Làm cả bình 100 kg nóng thêm 1 °C cần 100 · 4,2 = 420 kJ. Vậy nước nóng thêm 12 600 : 420 = 30 °C.',
              'Energy entering the water is 21,000 · 60% = 12,600 kJ. Warming all 100 kg by 1 °C takes 100 · 4.2 = 420 kJ. So the water warms by 12,600 / 420 = 30 °C.')
          },
          {
            id: 'p8nn-p5', type: 'order', kind: 'explain',
            prompt: q('Trời bắt đầu có nắng chiếu vào máy nước nóng mặt trời không bơm. Con xếp năm diễn biến sau theo đúng thứ tự xảy ra.',
              'Sunlight starts shining on a pumpless solar water heater. Put these five events in the exact order they happen.'),
            figure: {
              svg: figP5,
              alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên theo hàng ngang.',
                'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows in a row.')
            },
            items: [
              { text: q('Nắng chiếu vào mặt ống thuỷ tinh sẫm màu', 'Sunlight shines onto the dark glass tube surface') },
              { text: q('Thành ống nóng lên rồi truyền nhiệt cho nước bên trong', 'The tube wall heats up and passes heat to the water inside') },
              { text: q('Nước trong ống nở ra, khối lượng riêng nhỏ đi', 'Water inside the tube expands and its density decreases') },
              { text: q('Phần nước nhẹ hơn đi lên theo ống nghiêng vào bình', 'The lighter warm water rises up the slanted tube into the tank') },
              { text: q('Nước nguội trong bình chìm xuống ống thế chỗ', 'Cooler water from the tank sinks into the tube to replace it') }
            ],
            wrongFeedback: q('Con lần từ ngoài vào trong: tia nắng chạm bộ phận nào trước, nước đổi đặc điểm gì rồi mới di chuyển vào bình?', 'Trace from outside to inside: which part do sun rays hit first, what changes in the water, and how does the loop move next?'),
            hint: q('Nước chưa nhận nhiệt từ thành ống thì đã kịp nở ra và nhẹ đi chưa?', 'Can the water expand and become lighter before receiving heat from the tube wall?'),
            explain: q('Nắng làm nóng mặt ống sẫm màu, thành ống truyền nhiệt vào nước. Nước nóng nở ra, khối lượng riêng nhỏ đi nên nổi dọc ống nghiêng vào bình, còn nước nguội trong bình chìm xuống ống thế chỗ.',
              'Sunlight heats the dark tube, which passes heat to the water. Warm water expands and gets less dense, rising up the slanted tube into the tank as cooler tank water sinks down to replace it.')
          },
          mc('p8nn-p6', 'real-world',
            q('Bảng ghi bốn cách lắp giả sử cho máy nước nóng mặt trời không bơm. Cách nào giúp nước trong bình nóng nhất?',
              'The table shows four assumed setups for a pumpless solar water heater. Which setup heats the tank water the most?'),
            [
              [q('Cách A vì mặt ống sẫm màu và đón nắng cả ngày trên mái', 'Setup A since the tubes are dark and get sun all day'),
                q('Con nhìn cột chỗ đặt bình ở cách A: đặt thấp hơn dàn ống thì nước nóng có tự xuống bình được không?', 'Check the tank column in A: when the tank sits below the tubes, can hot water flow down into it?')],
              [q('Cách B vì bình đặt cao hơn dàn ống và đón nắng cả ngày', 'Setup B since the tank sits above tubes in sun all day'),
                q('Ống sơn màu trắng phản xạ lại phần lớn tia nắng nên hấp thụ nhiệt rất kém.', 'White-painted tubes reflect most sun rays, so they absorb very little thermal radiation.')],
              [q('Cách C vì bình cao hơn, ống sẫm màu và có nắng cả ngày', 'Setup C with upper tank, dark tubes, and sun all day'),
                q('Đủ cả ba điều kiện: đón nhiều nắng, ống sẫm hấp thụ tốt và bình đặt cao để tạo vòng đối lưu.', 'All three needs are met: full sun, dark tubes absorbing heat well, and an upper tank for convection.'), true],
              [q('Cách D vì bình đặt cao hơn, ống sẫm màu và mát nhờ cây', 'Setup D with upper tank, dark tubes, and shade from trees'),
                q('Bóng cây che gần cả ngày thì dàn ống nhận được rất ít bức xạ nhiệt từ Mặt Trời.', 'With trees shading the tubes most of the day, very little solar radiation reaches them.')]
            ],
            q('Muốn nước trong bình nóng nhất, máy không bơm cần đủ ba điều kiện: bình cao hơn dàn ống để có đối lưu, mặt ống sẫm màu để hấp thụ nhiều bức xạ nhiệt và dàn ống đón đủ nắng. Chỉ cách C đạt cả ba.',
              'To heat tank water best, a pumpless heater needs all three: tank above the tubes for convection, dark tubes to absorb thermal radiation, and full sunlight. Only setup C meets all three.'),
            {
              svg: figP6,
              alt: q('Bảng bốn cách lắp giả sử gồm chỗ đặt bình, mặt ống và nắng: A thấp hơn sẫm cả ngày; B cao hơn trắng cả ngày; C cao hơn sẫm cả ngày; D cao hơn sẫm bị che.',
                'Table of four assumed setups listing tank height, tubes, and sun: A below dark all day; B above white all day; C above dark all day; D above dark shaded.')
            })
        ]
      },
      apply: {
        intro: q('Ba tình huống lắp đặt, sử dụng và giải thích ngoài đời. Mọi nhân vật và tình huống đều là giả sử.',
          'Three real-life setup, use, and explanation situations. All characters and cases are made up.'),
        questions: [
          mc('p8nn-a1', 'real-world',
            q('Giả sử nhà An muốn lắp máy nước nóng mặt trời không bơm. Trong bốn chỗ đặt dưới đây, chỗ nào hợp lí nhất?',
              'Suppose An’s family wants to install a pumpless solar water heater. Among the four places below, which one makes the most sense?'),
            [
              [q('Dàn ống trên mái quay về phía nhiều nắng, bình ngay đầu trên ống', 'Tubes on a sunny roof facing sun, tank right above tube tops'),
                q('Đón nắng tốt và bình cao hơn đầu ống giúp vòng đối lưu tự nhiên chạy khoẻ mà không cần bơm.', 'Full sun and a tank above the tube tops let natural convection run well without a pump.'), true],
              [q('Dàn ống đặt trên mái, còn bình chứa đặt dưới sân cho dễ lau chùi', 'Tubes up on the roof, with the tank down in the yard to clean'),
                q('Bình ở dưới sân thấp hơn dàn ống thì nước nóng kẹt trên mái, không tự chạy xuống bình được.', 'With the tank below the tubes in the yard, hot water stays up on the roof and will not flow down.')],
              [q('Dàn ống đặt dưới tán cây rậm trên sân để ống thuỷ tinh đỡ quá nóng', 'Tubes tucked under thick tree shade so the glass stays cooler'),
                q('Máy cần bức xạ nhiệt từ nắng để đun nước. Tán cây che kín nắng thì nước trong ống nóng lên bằng gì?', 'The heater needs solar radiation to warm water. Under thick shade, what will heat the water?')],
              [q('Dàn ống đặt gọn trong phòng có bật bóng đèn để tránh mưa nắng gió', 'Tubes kept indoors under a room lamp away from wind and rain'),
                q('Bóng đèn trong phòng phát năng lượng nhiệt quá nhỏ so với ánh nắng Mặt Trời ngoài trời.', 'An indoor lamp gives far too little thermal energy compared with direct outdoor sunlight.')]
            ],
            q('Máy nước nóng mặt trời không bơm cần đặt dàn ống nơi thoáng nắng (ở Việt Nam thường quay hướng Nam) và gắn bình ngay phía trên đầu ống để nước nóng tự đi lên bình.',
              'A pumpless solar heater needs tubes in an unshaded sunny spot (usually facing South in Vietnam) with the tank right above the tube tops so hot water climbs in naturally.'),
            {
              svg: figA1,
              alt: q('Bốn ô trung tính về chỗ lắp máy không bơm: mái có nắng, bình ở sân, dưới bóng và trong phòng.',
                'Four neutral boxes for installing a pumpless heater: sunny roof, yard tank, tree shade, and under lamp.')
            }),
          mc('p8nn-a2', 'real-world',
            q('Giả sử nhà tắm ở xa bình nước nóng trên mái, mỗi lần mở vòi phải xả nước nguội khá lâu mới có nước nóng. Cách sửa nào hợp lí nhất?',
              'Suppose the bathroom sits far from the roof tank, so each time you open the tap you must run cool water a long while before hot water arrives. What is the best fix?'),
            [
              [q('Đổi sang đường ống dẫn cỡ thật to để chứa sẵn nhiều nước hơn', 'Switch to a much wider pipe so it holds more water inside'),
                q('Ống càng to càng chứa nhiều nước nằm nguội sẵn trong ống; lúc mở vòi con sẽ phải xả bỏ ít hơn hay nhiều hơn?', 'A wider pipe holds even more cooled water sitting in the line; will you have to drain less or more before hot water arrives?')],
              [q('Tháo lớp xốp cách nhiệt quanh bình để bình đón thêm nắng', 'Strip the foam insulation off the tank so it catches more sun'),
                q('Tháo lớp xốp khiến nước trong bình mất nhiệt nhanh ra không khí, lại không rút ngắn đoạn nước nguội trong ống dẫn.', 'Removing foam makes the tank lose heat fast to the air and does not shorten the cool water sitting in the pipe.')],
              [q('Sơn trắng toàn bộ dàn ống thuỷ tinh để tia nắng phản xạ đều hơn', 'Paint all the glass tubes white so sun rays reflect evenly'),
                q('Sơn trắng làm ống phản xạ mất tia nắng nên nước càng kém nóng, chứ không giải quyết chuyện đường ống dẫn dài.', 'White paint reflects sunlight away so water gets cooler, and does not fix the long supply pipe.')],
              [q('Rút ngắn đường ống dẫn nước nóng và bọc kín xốp cách nhiệt', 'Shorten the hot-water pipe and wrap it with insulating foam'),
                q('Ống ngắn chứa ít nước nằm chờ hơn, còn lớp xốp giúp nước trong ống chậm bị nguội đi.', 'A shorter pipe holds less standing water, and foam slows cooling along the pipe.'), true]
            ],
            q('Nước nằm sẵn trong đoạn ống dài nối từ bình tới nhà tắm sẽ nguội dần. Rút ngắn đường ống và bọc xốp cách nhiệt giúp giảm lượng nước nguội phải xả bỏ và bớt thất thoát nhiệt dọc đường.',
              'Water left standing in a long pipe from the tank to the bathroom cools down. Shortening the pipe and adding foam insulation cuts both wasted cool water and heat loss along the way.'),
            {
              svg: figA2,
              alt: q('Bình nước nóng đặt trên cao nối bằng đường ống rất dài ngoằn ngoèo tới vòi nước xa đang nhỏ giọt nguội, kèm dấu hỏi đỏ.',
                'An elevated hot tank joined by a very long winding pipe to a distant dripping tap, with a red question mark.')
            }),
          {
            id: 'p8nn-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con nhìn lên mái nhà rồi hỏi: “Không có bơm, không cắm điện thì ai đẩy nước nóng lên bình?” Con trả lời bạn thế nào?',
              'Your friend looks up at the roof and asks: “With no pump and no electricity, what pushes the hot water up into the tank?” How do you reply?'),
            figure: {
              svg: figA3,
              alt: q('Hình vẽ trung tính màu xám về máy nước nóng mặt trời trên mái gồm dàn ống nghiêng nối với bình tròn phía trên, kèm dấu hỏi đỏ.',
                'Neutral grey drawing of a rooftop solar water heater with slanted tubes joined to a round tank above, with a red question mark.')
            },
            points: [
              q('Nắng làm ống sẫm nóng lên và truyền nhiệt cho nước bên trong; nước nở ra, nhẹ đi.', 'Sunlight warms the dark tubes and water inside; the water expands and gets lighter.'),
              q('Nước nóng khối lượng riêng nhỏ nổi dọc ống nghiêng lên bình đặt ở trên cao.', 'Less dense hot water rises up the slanted tubes into the tank placed above.'),
              q('Nước nguội nặng hơn từ bình chìm xuống ống thế chỗ, tạo thành vòng đối lưu tự nhiên.', 'Denser cool water sinks from the tank into the tubes, forming a natural convection loop.')
            ],
            model: q('Nắng chiếu vào dàn ống sẫm màu làm nước bên trong nóng lên, nở ra nên khối lượng riêng nhỏ đi. Vì nhẹ hơn, nước nóng tự nổi dọc ống nghiêng lên bình đặt ở trên cao. Nước nguội nặng hơn trong bình chìm xuống ống thay chỗ, tạo vòng đối lưu tự nhiên.',
              'Sunlight heats the dark tubes, so the water inside warms up, expands, and becomes less dense. Lighter hot water rises up the slanted tubes into the upper tank. Heavier cool water from the tank sinks down to replace it, forming natural convection.'),
            explain: q('Không có máy bơm hay lực hút nào từ nắng; chính sự chênh khối lượng riêng giữa nước nóng nhẹ hơn và nước nguội nặng hơn đã tạo nên vòng đối lưu tự nhiên đưa nước nóng lên bình cao hơn.',
              'No pump or suction from the Sun moves the water; the density difference between lighter hot water and heavier cool water drives natural convection up into the higher tank.')
          }
        ],
        mission: q('Khi có người lớn ở nhà, con làm vài viên đá bằng nước pha màu từ hoa đậu biếc hoặc màu thực phẩm. Thả nhẹ một viên đá vào cốc nước trong để yên ở nhiệt độ phòng rồi quan sát dải nước màu lạnh chảy đi xuống. Con vẽ mũi tên chỉ chiều nước đi và viết 2 câu so sánh với nước nguội trong bình nước nóng mặt trời.',
          'With an adult at home, freeze a few ice cubes tinted with butterfly-pea water or food colouring. Gently place one cube into a still glass of room-temperature clear water and watch the cold coloured streams sink downward. Draw arrows for the water’s path and write 2 sentences comparing it with cool water in a solar heater tank.')
      },
      review: {
        cards: [
          {
            id: 'p8nn-r1',
            front: q('Trong máy nước nóng mặt trời không bơm, dòng nước chạy vòng bằng cách nào?', 'In a pumpless solar water heater, how does water circulate in a loop?'),
            back: q('Nước trong ống sẫm nhận nhiệt từ nắng nên nở ra, nhẹ hơn và nổi dọc ống nghiêng vào bình; nước nguội nặng hơn trong bình chìm xuống ống thay chỗ (đối lưu tự nhiên).', 'Water in the dark tubes absorbs solar heat, expands, and rises up the slanted tubes into the tank while heavier cool tank water sinks down to replace it (natural convection).')
          },
          {
            id: 'p8nn-r2',
            front: q('Vì sao bình chứa phải đặt cao hơn dàn ống và ống phải nằm nghiêng?', 'Why must the tank sit above the tubes and the tubes stay slanted?'),
            back: q('Giữa 20 °C (998 kg/m³) và 60 °C (983 kg/m³), chênh khối lượng riêng chỉ khoảng 15 kg/m³ nên lực đẩy yếu; bình cao hơn và ống nghiêng giúp nước nóng tự đi lên bình.', 'Between 20 °C (998 kg/m³) and 60 °C (983 kg/m³), the density gap is only about 15 kg/m³ so the push is weak; a higher tank and slanted tubes let hot water climb up.')
          },
          {
            id: 'p8nn-r3',
            front: q('Ban đêm hết nắng, vì sao nước nóng trong bình vẫn giữ ấm được tới sáng?', 'At night with no sun, why does hot water in the tank stay warm until morning?'),
            back: q('Nước nóng nhẹ nằm trên, nước nguội nặng nằm sẵn dưới thấp nên gần như không có dòng ngược, lại thêm lớp xốp cách nhiệt dày 5–5,5 cm nên qua đêm chỉ nguội khoảng 2–4 °C.', 'Lighter hot water stays above heavier cool water so reverse flow nearly stops, and a 5–5.5 cm foam insulation layer keeps overnight cooling to only about 2–4 °C.')
          },
          {
            id: 'p8nn-r4',
            front: q('Trong bình chứa, nước nóng và nước nguội xếp lớp ra sao; ống lấy nước nóng nối ở đâu?', 'How do hot and cool water layer inside the tank, and where does the hot outlet connect?'),
            back: q('Nước nóng nhẹ hơn nằm ở phần trên của bình, nước nguội nằm ở phần dưới; vì vậy ống lấy nước nóng nối ở phần cao, còn nước lạnh cấp vào phía dưới.', 'Lighter hot water sits in the upper part of the tank and cooler water below, so the hot-water outlet connects high up while cold water enters low.')
          },
          {
            id: 'p8nn-r5',
            front: q('Cần nhớ điều gì để giữ an toàn khi nhà có máy nước nóng mặt trời?', 'What safety rules must you follow with a rooftop solar water heater?'),
            back: q('Nước ngày nắng gắt có thể rất nóng gây bỏng: luôn mở nước lạnh trước, thử bằng mu bàn tay ngoài mép dòng, để người lớn pha cho em nhỏ và không trèo lên mái.', 'Water can get scalding hot on sunny days: always open cold water first, test the stream edge with the back of your hand, let adults mix for young kids, and never climb onto the roof.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
