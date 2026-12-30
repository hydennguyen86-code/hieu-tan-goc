/* Lesson: p8-suction-hook — Móc hút dán tường: không keo sao vẫn treo được đồ? /
 * Suction hooks: how do they hold things on a wall without glue?
 * Ý chính vật lí (bài mở rộng Áp suất và Áp suất khí quyển, KHTN 8):
 * (1) Ấn chén cao su vào gạch men nhẵn: vành mềm ép sát, đẩy phần lớn không khí bên dưới ra ngoài;
 *     buông tay, cao su đàn hồi hơi phồng lại nên chút khí còn lại loãng đi, áp suất bên trong nhỏ hơn bên ngoài;
 * (2) Không có gì "hút" cả: chính không khí bên ngoài (áp suất khí quyển cỡ 100 000 Pa gần mặt biển)
 *     ép mạnh vào mặt móc hơn khí bên trong đẩy ra. Lực ép vào tường F = Δp × S;
 * (3) Treo đồ trên tường đứng: khăn kéo móc xuống dọc tường; lực ma sát giữa vành cao su và gạch giữ móc
 *     khỏi tuột; ép càng mạnh thì ma sát nghỉ giữ được càng lớn; dính xà phòng thì ma sát giảm nên móc dễ tuột;
 * (4) Vành phải kín trên mặt nhẵn: tường sơn nhám, gạch có rãnh, bụi hay hạt cát kẹt dưới vành để khí lọt vào;
 *     khí rò rất chậm nên sau vài ngày hay vài tuần móc tự rơi, chỉ cần lau sạch và ấn lại; muốn gỡ thì lật mép vành;
 * (5) Ứng dụng: tay hít khiêng kính, giác mút bạch tuộc, thí nghiệm Magdeburg 1654. An toàn: không áp lên da/mắt,
 *     không treo đồ nặng hay thuỷ tinh trên đầu người, không đu vịn tay nắm hút.
 *
 * Nguồn tham khảo (ngày đọc 2026-12-27):
 * - Đại học Sydney, https://www.physics.sydney.edu.au/super/physics_tut/activities/Properties_of_Matter/Suction_Cups.pdf [trích]:
 *   lực kéo rời tỉ lệ với độ chênh áp suất và diện tích; phải kín thì mới giữ được độ chênh; thử trên mặt nhẵn và mặt nhám.
 * - Đại học Colorado Boulder, https://physicslabs.colorado.edu/demos/fluid-mechanics/statics-of-fluids/atmospheric-pressure/suction-cup/ [trích]:
 *   áp suất khí quyển giữ, không phải "sức hút"; F = Δp × S; phá chỗ kín là rời ngay.
 * - Bộ thí nghiệm vật lí Đại học Charles (Séc), https://physicsexperiments.eu/4304/magdeburg-hemispheres [trích]:
 *   Magdeburg 1654, hai nửa cầu đồng 51 cm; giác hút khiêng kính: không khí bên trong không bị bơm đi,
 *   chỉ loãng ra vì khoang rộng thêm; áp suất trong ước khoảng 58 kPa.
 * - Đại học California Santa Barbara, https://web.physics.ucsb.edu/~lecturedemonstrations/Composer/Pages/36.19.html [trích]:
 *   áp suất khí quyển 101 325 Pa; mặt phải nhẵn, sạch, không vết xước để khỏi rò khí.
 * - Đại học McGill, https://www.mcgill.ca/bioengineering-hyperbook/article/physics-organs-and-body-parts-2-2022/suction-cups [trích]:
 *   giác mút bạch tuộc giảm áp suất trong khoang và làm kín vành.
 * - Kiến thức chung suy ra được: lực ma sát giữ móc khỏi tuột trên tường đứng, xà phòng làm giảm ma sát khiến móc tuột,
 *   không khí rò chậm sau vài tuần, và lên núi cao áp suất khí quyển giảm nên móc giữ yếu hơn.
 *
 * Quy ước tính toán: mọi độ chênh áp suất, diện tích, bảng thử nghiệm và tình huống trong câu hỏi là giả sử
 * (ghi rõ trên màn hình), trừ số liệu thật có nguồn (áp suất khí quyển gần mặt biển cỡ 100 000 Pa / 101 325 Pa,
 * bán cầu Magdeburg 51 cm năm 1654, áp suất trong giác hút khiêng kính ước khoảng 58 kPa). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-suction-hook/lab'].model.draw;
  var path = D.path, rect = D.rect, poly = D.poly, dot = D.dot,
    wall = D.wall, cupSide = D.cupSide, cupFront = D.cupFront;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    ORANGE = '#ea580c', GREY = '#cbd5e1', SAND = '#b45309',
    CUP_RED = '#dc2626', CUP_BLUE = '#2563eb', GLASS = '#cffafe', GLASS_EDGE = '#0284c7';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kPa|Pa|m²|cm²|cm|m|N|giờ|phút|ngày|tuần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (kPa|Pa|m²|cm²|cm|m|N|min|h)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: suction hook on tile wall holding a towel + ? ---------- */
  var figHook = card(
    wall(52, 46, 46, 140, 'tile') +
    cupSide(98, 108, { r: 34, depth: 24, color: CUP_RED, towel: true }) +
    same(284, 122, '?', RED, 40),
    220
  );

  /* ---------- learning part 1: pressing air out, rubber springing back, outside air pressure, no vacuum pull ---------- */
  var figPressAir = card(
    lab(200, 26, 'ấn sát, đuổi bớt khí ra', 'press flat, push air out', BLUE) +
    wall(56, 62, 46, 126, 'tile') +
    cupSide(102, 125, { r: 34, depth: 16, color: CUP_RED, insideDots: 1 }) +
    go(242, 125, 184, 125, ORANGE, 5.5) +
    go(106, 86, 138, 68, BLUE, 4) +
    go(106, 164, 138, 182, BLUE, 4) +
    lab(200, 218, 'vành mềm ép kín mặt gạch', 'soft rim seals onto tile', INK),
    252
  );

  var figSpringBack = card(
    lab(200, 26, 'buông tay, móc hơi phồng', 'release: cup springs back', BLUE) +
    wall(24, 66, 36, 120, 'tile') +
    cupSide(60, 126, { r: 32, depth: 16, color: CUP_RED, insideDots: 2, hook: false }) +
    wall(224, 66, 36, 120, 'tile') +
    cupSide(260, 126, { r: 32, depth: 30, color: CUP_RED, insideDots: 2, hook: false }) +
    go(312, 126, 344, 126, GREEN, 4.5) +
    path('M200,62 V190', GREY, 2) +
    lab(100, 218, 'vừa ấn', 'pressed', INK) +
    lab(300, 218, 'khí loãng đi', 'thinner air', BLUE),
    252
  );

  var figAirPressure = card(
    lab(200, 26, 'gần mặt biển: ~100 000 Pa', 'sea level: ~100,000 Pa', BLUE) +
    wall(44, 64, 46, 122, 'tile') +
    cupSide(90, 125, { r: 36, depth: 26, color: CUP_RED, insideDots: 2, hook: false }) +
    /* Short orange arrow inside (smaller inside pressure) vs long blue arrows outside */
    go(98, 125, 114, 125, ORANGE, 3.5) +
    go(226, 96, 150, 96, BLUE, 5.5) +
    go(226, 125, 150, 125, BLUE, 5.5) +
    go(226, 154, 150, 154, BLUE, 5.5) +
    lab(314, 114, 'ngoài ép', 'outside push', BLUE) +
    lab(200, 218, 'áp suất ngoài lớn hơn', 'outside pressure is higher', BLUE),
    252
  );

  var figNoSuck = card(
    lab(200, 26, 'không có gì hút cả', 'nothing sucks at all', RED) +
    wall(48, 64, 46, 122, 'tile') +
    cupSide(94, 125, { r: 36, depth: 26, color: CUP_RED, insideDots: 2, hook: true }) +
    go(264, 92, 188, 92, BLUE, 5.5) +
    go(264, 125, 188, 125, BLUE, 5.5) +
    go(264, 158, 188, 158, BLUE, 5.5) +
    lab(200, 218, 'khí ngoài ép móc vào tường', 'outside air presses it in', BLUE),
    252
  );

  /* ---------- learning part 2: F = Δp × S, meaning of Δp, airtight seal vs gap, slow leak ---------- */
  var figForceFormula = card(
    same(200, 34, 'F = Δp × S', INK, 24) +
    dot(106, 124, 42, '#fee2e2', CUP_RED, ' stroke-width="5"') +
    same(106, 132, 'S', CUP_RED, 24) +
    wall(204, 70, 34, 112, 'tile') +
    cupSide(238, 126, { r: 34, depth: 24, color: CUP_RED, hook: false }) +
    go(344, 100, 282, 100, BLUE, 5) +
    go(344, 126, 282, 126, BLUE, 5) +
    go(344, 152, 282, 152, BLUE, 5) +
    lab(200, 218, 'chênh áp suất × diện tích', 'pressure gap × rim area', BLUE),
    252
  );

  var figDeltaP = card(
    lab(200, 26, 'Δp: ngoài hơn trong', 'Δp: outside minus inside', INK) +
    rect(74, 72, 52, 114, '#bfdbfe', BLUE, 2.2, 4) +
    rect(274, 122, 52, 64, '#fed7aa', ORANGE, 2.2, 4) +
    path('M126,72 H146 M166,122 H274', '#64748b', 2, ' stroke-dasharray="4 3"') +
    path('M150,72 H162 V122 H150', RED, 2.8) +
    same(204, 104, 'Δp', RED, 24) +
    lab(100, 218, 'bên ngoài', 'outside', BLUE) +
    lab(300, 218, 'bên trong', 'inside', ORANGE),
    252
  );

  var figSealGap = card(
    lab(100, 26, 'mặt nhẵn kín', 'smooth, tight', GREEN) +
    lab(300, 26, 'có khe hở', 'gap lets air in', RED) +
    wall(24, 66, 36, 120, 'tile') +
    cupSide(60, 126, { r: 34, depth: 24, color: CUP_RED, insideDots: 2, hook: false, pushArrows: true, pushLen: 26 }) +
    wall(218, 66, 36, 120, 'grooved') +
    cupSide(254, 126, { r: 34, depth: 24, color: CUP_RED, insideDots: 6, hook: false }) +
    go(334, 126, 286, 126, RED, 4.5) +
    path('M200,62 V190', GREY, 2) +
    lab(100, 218, 'giữ được Δp', 'keeps Δp', GREEN) +
    lab(300, 218, 'khí lọt vào', 'air leaks in', RED),
    252
  );

  var figSlowLeak = card(
    lab(200, 26, 'bụi, rãnh làm khí rò dần', 'grit or grooves leak air', RED) +
    wall(24, 66, 36, 120, 'tile') +
    cupSide(60, 126, { r: 34, depth: 24, color: CUP_RED, sand: true, insideDots: 2, hook: false }) +
    go(106, 174, 72, 162, RED, 3.8) +
    wall(224, 66, 36, 120, 'tile') +
    cupSide(260, 126, { r: 34, depth: 28, gap: 16, color: CUP_RED, insideDots: 6, hook: false }) +
    path('M200,62 V190', GREY, 2) +
    lab(100, 218, 'khí rò chậm', 'slow leak', ORANGE) +
    lab(300, 218, 'bằng áp suất', 'pressures match', RED),
    252
  );

  /* ---------- learning part 3: wall friction, stronger push -> stronger friction, glass lifter, octopus ---------- */
  var figWallFriction = card(
    lab(200, 26, 'ma sát giữ đồ trên tường', 'friction holds load on wall', BLUE) +
    wall(36, 64, 42, 122, 'tile') +
    cupSide(78, 118, { r: 32, depth: 22, color: CUP_RED, towel: true }) +
    go(228, 102, 170, 102, BLUE, 5) +
    /* Equal-length upward friction Fₘ and downward towel weight P */
    same(278, 90, 'Fₘ', GREEN, 22) +
    same(338, 90, 'P', RED, 22) +
    go(278, 168, 278, 108, GREEN, 5.5) +
    go(338, 108, 338, 168, RED, 5.5) +
    lab(200, 218, 'ma sát cân bằng sức nặng', 'friction balances weight', GREEN),
    252
  );

  var figPressFriction = card(
    lab(100, 26, 'ép yếu', 'weak push', ORANGE) +
    lab(300, 26, 'ép mạnh', 'strong push', BLUE) +
    wall(20, 66, 32, 120, 'tile') +
    cupSide(52, 126, { r: 28, depth: 22, color: CUP_RED, hook: false }) +
    go(128, 126, 94, 126, BLUE, 4) +
    go(158, 144, 158, 114, GREEN, 4) +
    wall(220, 66, 32, 120, 'tile') +
    cupSide(252, 126, { r: 28, depth: 22, color: CUP_RED, hook: false }) +
    go(354, 126, 290, 126, BLUE, 6) +
    go(376, 166, 376, 96, GREEN, 6) +
    path('M200,62 V190', GREY, 2) +
    lab(100, 218, 'ma sát nhỏ', 'small friction', ORANGE) +
    lab(300, 218, 'ma sát lớn', 'big friction', GREEN),
    252
  );

  var figGlassLifter = card(
    lab(200, 26, 'tay hít khiêng tấm kính', 'heavy glass suction lifter', BLUE) +
    rect(112, 64, 24, 122, GLASS, GLASS_EDGE, 2.2, 2) +
    cupSide(136, 96, { r: 22, depth: 18, color: CUP_BLUE, hook: false }) +
    cupSide(136, 154, { r: 22, depth: 18, color: CUP_BLUE, hook: false }) +
    rect(154, 86, 16, 78, '#475569', INK, 2, 4) +
    path('M170,98 H200 V152 H170', LINE, 6, ' stroke-linejoin="round"') +
    go(290, 98, 224, 98, BLUE, 5) +
    go(290, 152, 224, 152, BLUE, 5) +
    lab(200, 218, 'trong khoang ước ~58 kPa', 'inside roughly ~58 kPa', BLUE),
    252
  );

  var figOctopus = card(
    lab(200, 26, 'giác mút bạch tuộc trên đá', 'octopus suckers on rock', BLUE) +
    rect(34, 154, 332, 32, '#cbd5e1', '#64748b', 2, 10) +
    path('M58,108 Q200,64 342,108', '#9333ea', 16, ' stroke-linecap="round"') +
    /* Three suction cups along tentacle gripping the smooth rock */
    path('M102,154 Q112,130 124,126 Q136,130 146,154', '#c084fc', 6, ' stroke-linecap="round"') +
    path('M178,154 Q188,126 200,122 Q212,126 222,154', '#c084fc', 6, ' stroke-linecap="round"') +
    path('M254,154 Q264,130 276,126 Q288,130 298,154', '#c084fc', 6, ' stroke-linecap="round"') +
    go(124, 70, 124, 102, BLUE, 4) +
    go(200, 62, 200, 94, BLUE, 4) +
    go(276, 70, 276, 102, BLUE, 4) +
    lab(200, 218, 'vành kín, trong ép yếu hơn', 'sealed rim, lower inside p', BLUE),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    wall(24, 34, 32, 108, 'tile') +
    cupSide(56, 88, { r: 28, depth: 20, color: CUP_RED, hook: false, pushArrows: true, pushLen: 26 }) +
    wall(220, 34, 24, 108, 'tile') +
    cupSide(244, 78, { r: 22, depth: 16, color: CUP_RED, towel: true }) +
    poly('344,50 318,100 370,100', '#fef08a', RED, 3.5) +
    path('M344,64 V79', RED, 3.5, ' stroke-linecap="round"') +
    dot(344, 90, 2.5, RED) +
    path('M200,14 V152', GREY, 2) +
    lab(100, 180, 'khí ngoài ép', 'air presses in', BLUE) +
    same(300, 188, 'F = Δp × S', INK, 22) +
    lab(100, 232, 'vành phải kín', 'must seal', GREEN) +
    lab(300, 232, 'tránh đồ vỡ', 'no heavy glass', RED),
    274
  );

  /* ---------- question figures (NO answers leaked!) ---------- */
  var figC1 = card(
    lab(100, 26, 'gạch men bóng', 'glazed tile', GREEN) +
    lab(300, 26, 'sơn nhám', 'rough paint', RED) +
    wall(24, 66, 36, 120, 'tile') +
    cupSide(60, 126, { r: 30, depth: 22, color: CUP_RED, hook: false }) +
    wall(220, 66, 36, 120, 'rough') +
    cupSide(256, 134, { r: 30, depth: 26, gap: 14, color: CUP_RED, hook: false }) +
    same(354, 96, '?', RED, 30) +
    path('M200,62 V190', GREY, 2) +
    lab(200, 218, 'vì sao bên phải rơi ngay?', 'why does the right drop?', RED),
    252
  );

  var figC2 = card(
    lab(200, 26, 'vài hạt cát bám dưới vành', 'sand grains on the rim', RED) +
    wall(46, 66, 42, 120, 'tile') +
    cupSide(88, 122, { r: 34, depth: 24, color: CUP_RED, sand: true, towel: true }) +
    dot(90, 92, 3.5, SAND, INK) +
    same(296, 116, '?', RED, 36) +
    lab(200, 218, 'nên sửa bằng cách nào?', 'how should you fix it?', RED),
    252
  );

  var figP1 = card(
    lab(200, 26, 'gạch dính nước xà phòng', 'tile wet with soapy water', BLUE) +
    wall(44, 66, 42, 120, 'soap') +
    cupSide(86, 114, { r: 30, depth: 22, color: CUP_RED, towel: true }) +
    go(194, 92, 140, 92, BLUE, 4.5) +
    go(194, 126, 152, 126, BLUE, 4.5) +
    go(226, 96, 226, 162, RED, 5) +
    same(316, 120, '?', RED, 36) +
    lab(200, 218, 'vẫn ép chặt, sao lại tuột?', 'still pressed: why slide?', RED),
    252
  );

  var figP2 = card(
    lab(200, 26, 'chỉ chạm nhẹ, không ấn', 'light touch, no pressing', INK) +
    wall(56, 66, 42, 120, 'tile') +
    cupSide(98, 126, { r: 34, depth: 32, gap: 4, color: CUP_RED, insideDots: 5 }) +
    same(296, 118, '?', RED, 36) +
    lab(200, 218, 'có sẵn chất dính không?', 'built-in glue in rubber?', RED),
    252
  );

  var figP3 = card(
    lab(200, 26, 'lật nhẹ một chỗ ở mép vành', 'lift one spot at rim edge', BLUE) +
    wall(56, 66, 42, 120, 'glass') +
    cupSide(98, 126, { r: 34, depth: 24, color: CUP_RED, liftTop: true, insideDots: 2 }) +
    go(152, 74, 120, 88, ORANGE, 4.5) +
    same(296, 118, '?', RED, 36) +
    lab(200, 218, 'chuyện gì xảy ra ngay?', 'what happens right then?', RED),
    252
  );

  /* figP4: prints ONLY givens (40 000 Pa, 0,0025 m²), NEVER 100, 250, 10 or 16 000 000 */
  var figP4 = card(
    lab(200, 26, 'số liệu giả sử', 'assumed values', BLUE) +
    wall(30, 72, 34, 116, 'tile') +
    cupSide(64, 130, { r: 34, depth: 22, color: CUP_RED, hook: false, pushArrows: true, pushLen: 30 }) +
    lab(276, 94, 'Δp = 40 000 Pa', 'Δp = 40,000 Pa', BLUE) +
    lab(276, 152, 'S = 0,0025 m²', 'S = 0.0025 m²', INK) +
    lab(200, 232, 'lực ép F = ? N', 'pressing force F = ? N', RED),
    286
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

  /* figP6: neutral table of 4 assumed spots; NO numbers overlap p4 (40 000, 0,0025, 100, 250, 10).
   * Every row shares identical neutral styling. */
  var P6_ROWS = [
    ['A', 'sơn nhám', 'rough wall', '36 000', '36,000', '0', '0', 36000, 0],
    ['B', 'gạch sạch', 'clean tile', '45 000', '45,000', '44 000', '44,000', 45000, 44000],
    ['C', 'gạch rãnh', 'grooves', '50 000', '50,000', '5 000', '5,000', 50000, 5000],
    ['D', 'kính cát', 'sandy glass', '42 000', '42,000', '12 000', '12,000', 42000, 12000]
  ];
  var figP6 = card(
    lab(200, 26, '4 chỗ dán, Pa (giả sử)', '4 spots, Pa (assumed)', BLUE) +
    lab(110, 74, 'mặt dán', 'surface', INK) +
    lab(226, 74, 'mới ấn', 'start', INK) +
    lab(330, 74, '1 giờ', '1 hour', INK) +
    P6_ROWS.map(function (r, i) {
      var y0 = 114 + i * 62;
      var col3 = r[5] === r[6]
        ? same(330, y0 + 36, r[5], BLUE, 22)
        : lab(330, y0 + 24, r[5], r[6], BLUE);
      return rect(12, y0, 376, 56, '#ffffff', '#94a3b8', 2, 8,
        ' class="trow" data-spot="' + r[0] + '" data-start="' + r[7] + '" data-after="' + r[8] + '"') +
        same(28, y0 + 36, r[0], INK, 22) +
        lab(110, y0 + 24, r[1], r[2], INK) +
        lab(226, y0 + 24, r[3], r[4], BLUE) +
        col3;
    }).join(''),
    374
  );

  var figA1 = card(
    lab(100, 26, 'ngày đầu', 'day 1', BLUE) +
    lab(300, 26, 'sau 3 tuần', 'after 3 weeks', RED) +
    wall(24, 66, 34, 120, 'tile') +
    cupSide(58, 118, { r: 28, depth: 20, color: CUP_RED, towel: true }) +
    wall(224, 66, 34, 120, 'tile') +
    cupSide(258, 148, { r: 28, depth: 26, gap: 22, color: CUP_RED, hook: true }) +
    same(352, 92, '?', RED, 30) +
    path('M200,62 V190', GREY, 2) +
    lab(200, 218, 'không ai đụng, sao tự rơi?', 'untouched: why did it fall?', RED),
    252
  );

  var figA2 = card(
    lab(200, 26, 'khung kính trên đầu giường', 'glass frame over baby bed', RED) +
    wall(24, 64, 34, 122, 'tile') +
    cupSide(58, 94, { r: 20, depth: 16, color: CUP_RED, hook: true }) +
    /* Glass photo frame hanging above baby crib */
    rect(118, 72, 72, 48, '#e0f2fe', '#0284c7', 2.4, 4) +
    path('M130,86 L144,76 M162,114 L182,100', '#ffffff', 2.2) +
    rect(108, 146, 134, 38, '#fef3c7', '#b45309', 2, 4) +
    path('M130,146 V184 M154,146 V184 M178,146 V184 M202,146 V184 M224,146 V184', '#b45309', 2.2) +
    same(316, 112, '?', RED, 36) +
    lab(200, 218, 'con chọn cách nào an toàn?', 'which choice is safest?', BLUE),
    252
  );

  /* figA3: neutral drawing for open question (NO green, NO checkmarks, NO answer push arrows!) */
  var figA3 = card(
    lab(200, 26, 'móc hút đang bám tường', 'suction hook on a wall', INK) +
    wall(56, 68, 42, 118, 'tile') +
    cupSide(98, 127, { r: 34, depth: 24, color: CUP_RED, hook: true }) +
    rect(210, 96, 144, 62, '#e2e8f0', '#64748b', 2, 6, ' stroke-dasharray="5 4"') +
    same(282, 138, '?', RED, 30) +
    lab(200, 224, 'chân không hút lấy tường?', 'vacuum pulling the wall?', RED),
    260
  );

  var altPress = q('Móc hút cao su ấn sát lên tường gạch men, mũi tên cam ấn vào còn hai mũi tên xanh chỉ không khí thoát ra ở mép vành.',
    'A rubber suction hook pressed flat onto glazed tile, with an orange push arrow and blue arrows showing air escaping at the rim.');
  var altFormula = q('Bên trái là vòng tròn diện tích S của vành móc, bên phải là các mũi tên không khí bên ngoài ép vào theo công thức F = Δp × S.',
    'On the left is the circular rim area S; on the right are outside air arrows pressing the hook onto tile, with formula F = Δp × S.');
  var altSeal = q('Bên trái mặt gạch nhẵn kín giữ được độ chênh Δp. Bên phải gạch có rãnh để mũi tên đỏ chỉ không khí lọt vào.',
    'On the left, smooth tight tile keeps Δp. On the right, a grooved tile lets red arrows of air leak inside.');
  var altFriction = q('Móc hút treo khăn trên tường gạch men, bên phải có mũi tên ma sát Fₘ hướng lên và trọng lượng P hướng xuống dài bằng nhau.',
    'A suction hook holding a towel on tile, with equal-length upward friction arrow Fₘ and downward weight arrow P on the right.');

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
    id: 'p8-suction-hook',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Áp suất và Áp suất khí quyển. Điều gì giữ móc cao su bám chắc lên tường gạch?',
      'An extension of Pressure and Atmospheric pressure. What holds a rubber hook firmly on a tiled wall?'),
    terms: [
      q('móc hút (giác hút)', 'suction hook (suction cup)'),
      q('áp suất khí quyển', 'atmospheric pressure'),
      q('độ chênh áp suất (Δp)', 'pressure difference (Δp)'),
      q('lực ép', 'pressing force'),
      q('lực ma sát', 'friction'),
      q('pascal (Pa)', 'pascal (Pa)')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Cùng nhau học', verified: '2026-12-29', title: q('Giác mút và áp suất khí quyển', 'Suction cups and air pressure (Vietnamese)'), url: 'https://www.youtube.com/watch?v=6ZsHRDPZY_c' },
      { kind: 'video', lang: 'en', source: 'Boring Physics Teacher', verified: '2026-12-29', title: q('Áp suất khí quyển giữ giác hút thế nào? (tiếng Anh)', 'What is atmospheric pressure and how does it make suction cups work?'), url: 'https://www.youtube.com/watch?v=Tei9VXXTNuU' }
    ],
    steps: {
      hook: {
        scenario: q('Trong nhà tắm, chiếc móc cao su mềm không hề có keo, không đóng đinh, chỉ ấn sát lên mặt gạch men sạch là treo được cả khăn tắm nặng.',
          'In the bathroom, a soft rubber hook uses neither glue nor nails—simply press it flat against clean glazed tile and it holds a heavy bath towel.'),
        prompt: q('Điều gì giữ chiếc móc cao su ấy bám chặt vào tường gạch men?',
          'What holds that rubber hook firmly onto the tiled bathroom wall?'),
        figure: {
          svg: figHook,
          alt: q('Chiếc móc cao su đỏ gắn trên tường gạch men bên trái đang treo một chiếc khăn vàng, bên phải có dấu hỏi lớn.',
            'A red rubber suction hook on a glazed tile wall on the left holding a yellow towel, with a large question mark on the right.')
        },
        options: [
          { text: q('Lớp cao su mềm có chất dính ngầm tự dán chặt vào gạch', 'The soft rubber has hidden glue that sticks to the tile') },
          { text: q('Không khí bên ngoài ép mạnh vào mặt móc hơn khí bên trong', 'Outside air pushes on the hook harder than air inside') },
          { text: q('Khoảng trống bên trong chiếc móc tự hút kéo tường lại gần', 'The empty space inside the hook sucks and pulls the wall in') }
        ],
        answer: 1,
        reveal: q('Không có keo, cũng chẳng có gì hút cả. Khi ấn móc vào gạch, khí bên trong ít đi và ép yếu hơn bên ngoài, nên không khí ngoài ép chặt móc vào tường. Nhưng vì sao có chỗ móc giữ chắc, có chỗ lại rơi?',
          'There is no glue, and nothing sucks. Pressing the hook onto tile pushes out air so inside pressure drops below outside air pressure, which presses the hook onto the wall. Yet why does it hold on some walls and fall off others?')
      },
      explore: {
        intro: q('Hai trò dưới đây giúp con đoán lực giữ móc hút và đọc dấu hiệu quanh vành cao su. Mọi ca đều là mô hình giả sử. Con đoán trước rồi hình mới đổi. Mỗi câu chỉ tính lần đoán đầu.',
          'Both games let you predict suction-hook grip and read clues around the rubber rim. Every case is a made-up model. Guess first before the picture updates. Only your first guess of each case counts.'),
        widget: 'p8-suction-hook/lab',
        tasks: [
          { id: 'p8sk-t1', auto: true, text: q('Mở Kéo rời khó hơn hay dễ hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Harder or easier to pull off? Get 4 cases right on the first guess.') },
          { id: 'p8sk-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell? Get 4 cases right on the first guess.') },
          { id: 'p8sk-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: muốn không khí ép móc hút vào mặt kính mạnh hơn, con có thể đổi yếu tố nào?', 'Answer for yourself, then tick: to make outside air press a suction hook harder onto glass, which factors can you change?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao không khí giữ được móc hút vào tường?', 'How does air hold a suction hook to a wall?'),
            items: [
              {
                svg: figPressAir,
                alt: altPress,
                text: q('Ấn chén cao su vào gạch thì vành mềm ép sát, đẩy phần lớn không khí bên dưới ra ngoài.',
                  'Press the rubber cup onto tile so the soft rim seals and pushes most air out underneath.')
              },
              {
                svg: figSpringBack,
                alt: q('Bên trái là chén cao su vừa ấn dẹt, bên phải chén hơi phồng lại khi buông tay nên không khí bên trong loãng đi.',
                  'On the left is the flattened cup; on the right it springs back slightly on release so the trapped air thins out.'),
                text: q('Buông tay, cao su đàn hồi hơi phồng lại nên chút khí còn bên trong loãng đi, áp suất giảm.',
                  'Let go and elastic rubber springs back slightly, thinning the remaining air so inside pressure drops.')
              },
              {
                svg: figAirPressure,
                alt: q('Móc hút trên gạch men: mũi tên cam bên trong ngắn còn ba mũi tên xanh bên ngoài dài hơn nhiều, ghi gần mặt biển ~100 000 Pa.',
                  'Suction hook on tile: a short orange arrow inside versus three long blue outside arrows, noting ~100,000 Pa near sea level.'),
                text: q('Bên ngoài, áp suất khí quyển gần mặt biển cỡ 100 000 Pa, lớn hơn hẳn áp suất bên trong.',
                  'Outside, atmospheric pressure near sea level is about 100,000 Pa, much greater than inside pressure.')
              },
              {
                svg: figNoSuck,
                alt: q('Ba mũi tên xanh dài từ bên ngoài ép thẳng chiếc móc cao su đỏ áp chặt vào mặt tường gạch men.',
                  'Three long blue arrows from outside push the red rubber suction hook firmly against the tiled wall.'),
                text: q('Không có gì hút cả, mà chính không khí bên ngoài ép chặt mặt móc vào tường.',
                  'Nothing sucks at all; outside air presses the back of the hook firmly onto the wall.')
              }
            ]
          },
          {
            type: 'callout', kind: 'real',
            text: q('Năm 1654 ở Magdeburg, hai nửa cầu đồng rộng 51 cm rút bớt khí bị không khí ngoài ép chặt, hai phía ngựa kéo không rời.',
              'In 1654 at Magdeburg, two 51 cm copper hemispheres with air removed were pressed so hard by outside air that horses could not part them.')
          },
          {
            type: 'check',
            question: mc('p8sk-c1', 'explain',
              q('Giả sử hai móc hút giống nhau, ấn mạnh như nhau: một cái lên gạch men bóng, một cái lên tường sơn nhám. Cái trên tường nhám rơi ngay. Vì sao?',
                'Suppose two identical suction hooks are pressed equally hard, one onto smooth glazed tile and one onto rough painted wall. The one on the rough wall falls off right away. Why?'),
              [
                [q('Lớp sơn trên tường trơn trượt quá mức nên vành cao su không bám lại được', 'Paint on the rough wall is far too slippery for the rubber rim to hold'),
                  q('Tường sơn nhám có mặt sần sùi hơn gạch men bóng chứ đâu có trơn hơn. Chỗ nhám để hở điều gì?', 'A rough painted wall is bumpier than glazed tile, not slicker. What can sneak through tiny rough gaps?')],
                [q('Gạch men bóng có sẵn lực hút tĩnh điện mạnh giữ lấy vành cao su mềm', 'Smooth glazed tile creates a strong static pull that holds the rubber rim'),
                  q('Chạm nhẹ móc lên gạch mà không ấn đuổi khí thì nó rơi ngay. Điều gì cần giữ kín dưới vành móc?', 'Touch the hook lightly to tile without pressing air out and it drops. What must stay sealed under the rim?')],
                [q('Kẽ hở li ti trên tường nhám cho khí lọt vào làm mất độ chênh áp suất', 'Tiny rough gaps let outside air leak in, ending the pressure difference'),
                  q('Khí ngoài chui qua khe nhám làm áp suất hai bên bằng nhau nên móc rời ra.', 'Air sneaks through rough gaps until inside and outside pressures match, so it falls.'), true]
              ],
              q('Tường sơn nhám có nhiều kẽ hở li ti nên vành cao su không thể bịt kín. Không khí bên ngoài lập tức lọt vào khoang bên dưới, làm áp suất trong và ngoài bằng nhau khiến móc rơi ngay.',
                'A rough painted wall has tiny uneven gaps that stop the rubber rim from sealing. Outside air slips right underneath, equalising inside and outside pressures so the hook drops at once.'),
              {
                svg: figC1,
                alt: q('Bên trái là móc hút gắn trên gạch men bóng. Bên phải là móc hút rời khỏi tường sơn nhám kèm dấu hỏi.',
                  'On the left, a suction hook on smooth glazed tile. On the right, a suction hook coming off a rough painted wall with a question mark.')
              })
          },
          {
            type: 'chain',
            title: q('Lực ép lớn cỡ nào, và vì sao móc cần vành kín?', 'How strong is the push, and why must the rim seal?'),
            items: [
              {
                svg: figForceFormula,
                alt: altFormula,
                text: q('Lực ép móc vào tường bằng độ chênh áp suất nhân diện tích vành: F = Δp × S.',
                  'The push onto the wall equals pressure difference times rim area: F = Δp × S.')
              },
              {
                svg: figDeltaP,
                alt: q('Cột xanh cao là áp suất bên ngoài, cột cam thấp hơn là áp suất bên trong; phần chênh giữa hai cột ghi Δp.',
                  'A tall blue bar for outside pressure and shorter orange bar for inside pressure, with the gap marked Δp.'),
                text: q('Trong công thức đó, Δp là phần áp suất bên ngoài lớn hơn bên trong, đo bằng Pa.',
                  'In this formula, Δp is how much outside pressure exceeds inside pressure, measured in pascals (Pa).')
              },
              {
                svg: figSealGap,
                alt: altSeal,
                text: q('Mặt tường nhẵn và kín mới giữ được Δp; gặp vết xước hay rãnh hở, khí lọt vào ngay.',
                  'Only a smooth, tight surface keeps Δp; across scratches or grooves, air sneaks straight back in.')
              },
              {
                svg: figSlowLeak,
                alt: q('Bên trái hạt cát kẹt ở mép vành có mũi tên đỏ khí rò chậm. Bên phải móc rời ra khi áp suất hai bên bằng nhau.',
                  'On the left, grit under the rim shows a small red leak arrow. On the right, the hook detaches once pressures match.'),
                text: q('Khi rãnh nhỏ, bụi hay hạt cát kẹt dưới vành, khí rò vào khiến áp suất hai bên dần bằng nhau.',
                  'When grooves, dust or grit sit under the rim, air leaks in until both pressures gradually match.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Móc càng to thì dán tường nào cũng chắc? Chưa hẳn. Vành rộng tăng lực ép khi kín, nhưng tường nhám làm hở vành thì móc to vẫn rơi.',
              'Does a bigger hook stick to any wall? Not so. A wider rim increases force when sealed, yet on a rough wall air leaks in and even a big hook drops.')
          },
          {
            type: 'check',
            question: mc('p8sk-c2', 'real-world',
              q('Giả sử móc hút trong nhà tắm cứ vài hôm lại rơi, con nhìn thấy vài hạt cát nhỏ bám ở vành cao su. Nên sửa thế nào?',
                'Suppose a bathroom suction hook falls every few days, and you spot tiny grains of sand stuck to its rubber rim. How should you fix it?'),
              [
                [q('Lau sạch vành cao su và mặt gạch men rồi ấn sát lại cho kín', 'Wipe the rubber rim and tile clean, then press it firmly back'),
                  q('Hết cát kẹt, vành cao su áp sát kín vào gạch nên giữ được độ chênh áp suất.', 'With no sand trapped, the rubber rim seals tightly onto tile to hold Δp.'), true],
                [q('Treo thêm đồ thật nặng lên móc để kéo vành cao su bám xuống', 'Hang much heavier items on the hook to pull the rim tighter'),
                  q('Treo nặng chỉ kéo dọc xuống tường chứ có bịt kín chỗ hạt cát kẹt dưới vành đâu.', 'Extra weight only pulls downward along the wall; does it close the gap caused by sand?')],
                [q('Bôi nhiều xà phòng lên vành móc cho cao su thật mềm và trơn', 'Coat the rubber rim with lots of soap to keep it soft and slick'),
                  q('Xà phòng trơn có lấy được mấy hạt cát đang kênh dưới vành cao su ra không?', 'Does slippery soap remove the sand grains wedged under the rubber rim?')],
                [q('Dời chiếc móc sang bức tường gạch thô nhám cho cao su bám hơn', 'Move the hook onto a rough bare brick wall for much better grip'),
                  q('Tường gạch thô đầy khe hở lớn hơn cả hạt cát. Vành móc có giữ kín không khí được không?', 'A rough brick wall has gaps far bigger than sand grains. Can the rim stay airtight there?')]
              ],
              q('Hạt cát kẹt dưới vành tạo khe hở nhỏ cho không khí rò vào làm mất độ chênh áp suất. Chỉ cần lau sạch cả vành cao su lẫn mặt gạch men rồi ấn sát lại là móc giữ kín được.',
                'Sand grains wedged under the rim open tiny leak paths that ruin the pressure difference. Wiping both rubber rim and glazed tile clean before pressing it back restores a tight seal.'),
              {
                svg: figC2,
                alt: q('Chiếc móc hút treo khăn trên gạch men có vài hạt cát nâu bám dưới vành cao su, bên phải có dấu hỏi.',
                  'A suction hook holding a towel on glazed tile with brown sand grains stuck under the rim and a question mark on the right.')
              })
          },
          {
            type: 'chain',
            title: q('Treo đồ trên tường đứng và ứng dụng quanh ta', 'Hanging weight on walls and uses around us'),
            items: [
              {
                svg: figWallFriction,
                alt: altFriction,
                text: q('Khi treo khăn trên tường đứng, khăn kéo xuống còn lực ma sát giữa vành và gạch giữ móc khỏi tuột.',
                  'When a towel hangs on a vertical wall, it pulls down while friction between rim and tile stops slipping.')
              },
              {
                svg: figPressFriction,
                alt: q('Bên trái mũi tên ép ngắn cho mũi tên ma sát xanh ngắn. Bên phải mũi tên ép dài cho mũi tên ma sát xanh dài hơn nhiều.',
                  'On the left, a short pressing arrow gives a short green friction arrow. On the right, a longer pressing arrow gives much larger friction.'),
                text: q('Không khí ép móc vào tường càng mạnh thì lực ma sát nghỉ giữ móc càng lớn.',
                  'The harder outside air presses the hook onto the wall, the larger the holding friction.')
              },
              {
                svg: figGlassLifter,
                alt: q('Tay hít hai chén xanh áp lên tấm kính đứng với mũi tên không khí ngoài ép vào, ghi trong khoang ước ~58 kPa.',
                  'A two-cup blue glass lifter on a vertical glass pane with outside air arrows pushing in, noting ~58 kPa inside.'),
                text: q('Thợ khiêng kính dùng tay hít rộng để khí ngoài ép chặt; áp suất trong ước khoảng 58 kPa.',
                  'Glaziers lift panes with wide suction lifters pressed by air; inside pressure sits near 58 kPa.')
              },
              {
                svg: figOctopus,
                alt: q('Xúc tu bạch tuộc có ba giác mút áp sát mặt đá nhẵn, mũi tên xanh từ ngoài ép xuống giữ chặt.',
                  'An octopus arm with three suckers pressed onto smooth rock and blue outside-pressure arrows pushing down.'),
                text: q('Giác mút của bạch tuộc cũng cần làm kín vành và giảm áp suất bên trong để bám đá.',
                  'Octopus suckers also seal their rims and lower inside pressure to cling tightly to rocks.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Lực kéo thẳng ra khỏi tường bằng sức treo đồ dọc tường? Không. Treo dọc tường nhờ lực ma sát, thường nhỏ hơn lực kéo thẳng.',
              'Does hanging weight match straight pull-off force? No. Vertical hanging relies on friction, which is usually smaller than pull-off force.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Không áp giác hút lên da hay mắt. Không treo đồ nặng, đồ thuỷ tinh trên đầu người. Không đu, không vịn vào tay nắm hút.',
              'Never press suction cups onto skin or eyes. Never hang heavy or glass items above people. Never hang from or lean on suction grab bars.')
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Bên trái móc hút bị không khí ngoài ép chặt lên gạch nhẵn kín. Bên phải là móc treo khăn, công thức F = Δp × S và biển báo tránh đồ vỡ.',
            'On the left, outside air presses a suction hook onto smooth tile. On the right, a hook with a towel, F = Δp × S and a no-heavy-glass warning.')
        },
        keyPoints: [
          { svg: figPressAir, alt: altPress, text: q('Ấn móc đuổi khí để áp suất bên trong nhỏ hơn bên ngoài.', 'Pressing pushes air out so inside pressure drops below outside air.') },
          { svg: figForceFormula, alt: altFormula, text: q('Không khí ngoài ép móc vào tường: F = Δp × S.', 'Outside air presses the hook to the wall: F = Δp × S.') },
          { svg: figSealGap, alt: altSeal, text: q('Vành phải kín trên mặt nhẵn; hở khe là khí lọt vào ngay.', 'The rim must seal on smooth wall; gaps let air leak in.') },
          { svg: figWallFriction, alt: altFriction, text: q('Trên tường đứng, lực ma sát giữ móc và khăn khỏi tuột.', 'On a vertical wall, friction keeps the hook from sliding down.') }
        ],
        links: [
          { lesson: 'p8-fluid-pressure', note: q('Bài này mở rộng Áp suất khí quyển: chính không khí bên ngoài ép chặt chiếc móc vào tường.', 'This extends Atmospheric pressure: outside air itself presses the suction hook firmly onto the wall.') },
          { lesson: 'p7-friction', note: q('Bài này nối với Lực ma sát: khi treo đồ trên tường đứng, lực ma sát giữa vành cao su và gạch giữ móc khỏi tuột.', 'This links to Friction: on a vertical wall, friction between rubber rim and tile stops the hook from sliding.') }
        ]
      },
      practice: {
        questions: [
          mc('p8sk-p1', 'connect',
            q('Nối với bài Lực ma sát. Giả sử móc hút vẫn bị không khí ép chặt vào tường gạch, nhưng mặt gạch dính nước xà phòng nên khăn kéo móc tuột dần xuống. Vì sao?',
              'Link to Friction. Suppose outside air still presses a suction hook tightly onto tile, yet soapy water on the tile lets a towel drag the hook slowly downward. Why?'),
            [
              [q('Xà phòng làm không khí bên ngoài nhẹ đi nên lực ép vào tường mất hẳn', 'Soap makes outside air far lighter so the pressing force vanishes'),
                q('Đề nêu móc vẫn đang bị không khí ép chặt vào gạch. Lớp xà phòng nằm ở chỗ tiếp xúc giữa hai mặt nào?', 'The prompt says air still presses the hook tightly onto the tile. Which two touching surfaces have soap between them?')],
              [q('Xà phòng thấm vào chiếc khăn làm khăn nặng gấp nhiều lần lúc ban đầu', 'Soap soaks into the towel and makes it several times heavier'),
                q('Xà phòng dính trên mặt tường gạch chỗ vành móc chạm vào, không làm chiếc khăn bỗng nặng gấp nhiều lần.', 'The soap is on the tile under the rim, not soaking the towel. What changes at the contact surface?')],
              [q('Xà phòng ăn mòn ngay vành cao su làm chiếc móc gãy rời khỏi mặt gạch', 'Soap immediately corrodes the rubber so the hook snaps off'),
                q('Nước xà phòng rửa tay không ăn mòn cao su ngay tức thì, và móc đang tuột dọc tường chứ không gãy rời.', 'Hand soap does not eat through rubber at once, and the hook is sliding down, not breaking off.')],
              [q('Xà phòng làm giảm ma sát giữa cao su và gạch dù lực ép vẫn như cũ', 'Soap reduces friction between rubber and tile with the same push'),
                q('Lớp xà phòng trơn làm giảm độ bám dọc tường nên ma sát không đủ đỡ sức nặng khăn.', 'Slippery soap cuts grip along the wall, so friction can no longer hold the towel’s weight.'), true]
            ],
            q('Khi treo đồ trên tường đứng, lực ma sát nghỉ giữa vành cao su và gạch mới là lực chống lại sự trượt xuống. Dù lực ép vào tường không đổi, lớp xà phòng bôi trơn làm giảm mạnh lực ma sát nên móc tuột dần.',
              'On a vertical wall, static friction between rubber rim and tile resists downward sliding. Even with the same pressing force, soapy water lubricates the contact and cuts friction sharply, letting the hook slide down.'),
            {
              svg: figP1,
              alt: q('Móc hút treo khăn trên tường gạch dính lớp bọt xà phòng, vẫn có mũi tên xanh ép vào nhưng mũi tên đỏ chỉ móc đang tuột xuống kèm dấu hỏi.',
                'A suction hook holding a towel on soapy tile, still with blue pressing arrows yet a red downward sliding arrow and a question mark.')
            }),
          mc('p8sk-p2', 'find-error',
            q('Giả sử bạn Long nói: “Móc hút dính được lên gạch men vì cao su có sẵn chất dính, nên không cần ấn, cứ chạm nhẹ vào tường là giữ.” Long nhầm ở đâu?',
              'Suppose Long says: “A suction hook sticks to tile because rubber has built-in glue, so you do not need to press it—just touch the wall and it holds.” Where is Long wrong?'),
            [
              [q('Cao su không có keo; phải ấn đuổi bớt khí để ngoài ép mạnh hơn trong', 'Rubber has no glue; you must press air out so outside air pushes hard'),
                q('Chạm nhẹ mà không ấn thì áp suất hai bên bằng nhau nên móc rơi xuống ngay.', 'Touching without pressing leaves equal pressures on both sides, so the hook drops right away.'), true],
              [q('Cao su có chất dính thật nhưng chỉ bám lên kính chứ không bám gạch', 'Rubber does have glue, yet it sticks only to glass, never to tile'),
                q('Móc hút vẫn treo khăn chắc chắn trên gạch men nhà tắm mỗi ngày. Chạm nhẹ móc vào kính mà không ấn thì có dính không?', 'Suction hooks hold towels on bathroom tiles every day. If you merely touch one to glass without pressing, does it stick?')],
              [q('Chất dính trong cao su chỉ chảy ra khi ấn thật mạnh làm móc nóng lên', 'Hidden glue in rubber oozes out only when hard pressing warms it up'),
                q('Nếu có keo chảy ra, tay con chạm vào vành móc sẽ thấy dính nhớt và gạch cũng còn vết keo. Thực tế có vậy không?', 'If glue oozed out, your fingers would feel sticky and the tile would stay gooey. Does that happen?')],
              [q('Chạm nhẹ vẫn giữ được móc trên gạch, nhưng chỉ treo nổi đồ thật nhẹ', 'A light touch still holds the hook up, though only for very light items'),
                q('Khi chưa ấn, không khí trong và ngoài có áp suất bằng nhau. Có lực nào ép chiếc móc vào tường lúc ấy không?', 'Before pressing, air inside and outside have equal pressure. What force could hold the hook onto the wall then?')]
            ],
            q('Vành cao su hoàn toàn không có keo dính. Nếu chỉ chạm nhẹ mà không ấn, áp suất trong và ngoài bằng nhau nên móc rơi ngay; phải ấn đuổi bớt khí để không khí bên ngoài ép móc vào tường.',
              'The rubber rim has no glue at all. Touching without pressing leaves inside and outside pressures equal so the hook drops; you must press air out so outside air pushes it onto the wall.'),
            {
              svg: figP2,
              alt: q('Chiếc móc cao su chỉ chạm hờ mặt gạch men mà chưa ấn dẹt, bên trong còn đầy hạt khí và bên phải có dấu hỏi.',
                'A rubber suction hook barely touching glazed tile without being pressed flat, full of air inside with a question mark on the right.')
            }),
          mc('p8sk-p3', 'what-if',
            q('Giả sử chiếc móc hút đang bám rất chắc trên cửa kính. Con dùng móng tay lật nhẹ một chỗ nhỏ ở mép vành cao su. Chuyện gì xảy ra ngay lúc đó?',
              'Suppose a suction hook clings tightly to a glass window. You use a fingernail to lift one tiny spot at the rubber rim edge. What happens right then?'),
            [
              [q('Chỉ chỗ bị lật hở ra, phần vành còn lại vẫn giữ chặt chiếc móc trên kính', 'Only that lifted spot opens, while the rest of the rim still holds tight'),
                q('Khoang bên dưới vành cao su thông liền thành một khoảng trống chung. Khí lọt qua một khe nhỏ có dừng lại ở đúng mép ấy không?', 'The hollow under the cup is one connected space. Does air entering one tiny gap stop right at the edge?')],
              [q('Móc càng bị ép sát kính hơn vì không khí bên dưới có lối thoát ra thêm', 'The hook presses tighter onto glass as air inside gets a way to escape'),
                q('Áp suất bên trong đang nhỏ hơn bên ngoài. Khi có khe hở, không khí sẽ đi từ nơi áp suất cao sang thấp hay ngược lại?', 'Inside pressure is lower than outside pressure. Through a gap, does air move from high pressure to low or the reverse?')],
              [q('Khí ngoài lùa vào khe hở, áp suất hai phía cân bằng nên móc tách rời ra', 'Outside air rushes into the gap, pressures match and the hook comes off'),
                q('Hết độ chênh áp suất thì không khí ngoài không còn ép móc vào kính nữa.', 'Once the pressure difference disappears, outside air no longer presses the hook onto the glass.'), true],
              [q('Chỗ mép cao su bị kéo rách ngay vì áp suất bên trong hút quá mạnh', 'The rubber edge tears at once because the inside vacuum pulls too hard'),
                q('Bên trong không có lực hút nào kéo rách cao su cả. Khi mép vành hơi hở, không khí bên ngoài sẽ làm gì?', 'Nothing inside pulls hard enough to tear rubber. Once the rim opens slightly, what does outside air do?')]
            ],
            q('Khi lật nhẹ mép vành, không khí bên ngoài có áp suất lớn hơn lập tức lùa vào khoảng trống bên dưới. Áp suất hai bên bằng nhau ngay nên móc rời ra nhẹ nhàng mà không cần giật thẳng.',
              'Lifting the rim edge lets higher-pressure outside air rush straight into the space underneath. Inside and outside pressures quickly match, so the hook comes off gently without yanking.'),
            {
              svg: figP3,
              alt: q('Chiếc móc hút trên tấm kính có mép trên của vành cao su bị lật nhẹ hở ra một khe nhỏ kèm mũi tên cam và dấu hỏi.',
                'A suction hook on glass with the top rim edge lifted slightly open beside an orange arrow and a question mark.')
            }),
          {
            id: 'p8sk-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử áp suất không khí bên ngoài lớn hơn bên trong móc hút 40 000 Pa, và vành móc có diện tích 0,0025 m². Không khí ép móc vào tường bằng lực bao nhiêu niutơn?',
              'Suppose outside air pressure exceeds inside pressure by 40,000 Pa, and the hook rim area is 0.0025 m². With how many newtons does air press the hook onto the wall?'),
            figure: {
              svg: figP4,
              alt: q('Móc hút ép lên tường gạch kèm số liệu giả sử: độ chênh áp suất Δp = 40 000 Pa, diện tích vành S = 0,0025 m², hỏi lực ép F bao nhiêu N.',
                'Suction hook on tile with assumed values: pressure difference Δp = 40,000 Pa, rim area S = 0.0025 m², asking for pressing force F in N.')
            },
            answer: 100, tolerance: 0.05, unit: q('N', 'N'),
            commonErrors: [
              { value: 16000000, feedback: q('Con vừa lấy độ chênh áp suất chia cho diện tích. Công thức tính lực ép từ Δp và S là nhân hay chia?', 'You divided pressure difference by area. To find pressing force from Δp and S, should you multiply or divide?') },
              { value: 10, feedback: q('Con kiểm tra lại vị trí dấu phẩy thập phân và đếm đủ các chữ số không khi nhân với 0,0025 nhé.', 'Check the decimal point and count the zeros again when multiplying by 0.0025.') },
              { value: 250, feedback: q('Con đã dùng cả áp suất khí quyển 100 000 Pa mà quên phần không khí còn lại bên trong móc cũng đang đẩy ra.', 'You used the full 100,000 Pa atmospheric pressure and forgot the air still inside pushing back out.') }
            ],
            wrongFeedback: q('Con lấy độ chênh áp suất nhân với diện tích vành móc (F = Δp × S), chú ý đếm đủ các chữ số không.', 'Multiply the pressure difference by the rim area (F = Δp × S), watching the zeros carefully.'),
            hint: q('Trên mỗi 1 m² có lực ép chênh lệch bao nhiêu niutơn, vậy trên 0,0025 m² là bao nhiêu?', 'How many net newtons press on each 1 m², so how much acts on 0.0025 m²?'),
            explain: q('Lực không khí ép móc vào tường là F = Δp × S = 40 000 × 0,0025 = 100 N. Lưu ý đây là lực ép vuông góc vào tường, thường lớn hơn sức treo dọc tường vốn phụ thuộc vào ma sát.',
              'The air force pressing the hook onto the wall is F = Δp × S = 40,000 × 0.0025 = 100 N. Note that this sideways pressing force is usually larger than the vertical hanging load limited by friction.')
          },
          {
            id: 'p8sk-p5', type: 'order', kind: 'explain',
            prompt: q('Xếp năm bước gắn móc hút lên tường gạch để treo khăn theo đúng thứ tự xảy ra.',
              'Put these five steps for attaching a suction hook to tile and hanging a towel in the right order.'),
            figure: {
              svg: figP5,
              alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên theo hàng ngang.',
                'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows in a row.')
            },
            items: [
              { text: q('Lau sạch bụi và nước trên mặt gạch men cùng vành cao su', 'Wipe dust and water off the glazed tile and rubber rim') },
              { text: q('Ấn chén cao su sát vào gạch để phần lớn không khí bên dưới thoát ra', 'Press the rubber cup flat onto the tile to push out most air underneath') },
              { text: q('Buông tay ra, cao su đàn hồi hơi phồng lại khiến áp suất bên trong nhỏ đi', 'Let go so the elastic rubber springs back slightly, lowering inside pressure') },
              { text: q('Không khí bên ngoài ép mạnh vào mặt móc giữ vành cao su áp chặt lấy gạch', 'Outside air pushes harder on the hook, holding the rim tightly against tile') },
              { text: q('Treo chiếc khăn lên móc, lực ma sát giữa vành và gạch giữ móc khỏi tuột', 'Hang the towel on the hook as friction between rim and tile stops slipping') }
            ],
            wrongFeedback: q('Con xét từng cặp việc: việc đứng trước đã tạo ra điều kiện cho việc ngay sau xảy ra chưa?', 'Check each pair of steps: does the earlier step create what the next step needs?'),
            hint: q('Chưa ấn đuổi khí thì áp suất bên trong đã nhỏ đi chưa, và chưa giữ chặt móc thì đã treo khăn được chưa?', 'Can inside pressure drop before you push air out, or can you hang a towel before the hook is held tight?'),
            explain: q('Cần lau sạch gạch và vành móc trước, ấn sát đuổi bớt khí rồi mới buông tay cho cao su phồng lại làm giảm áp suất bên trong. Lúc đó không khí bên ngoài ép chặt vành vào gạch, rồi treo khăn lên thì lực ma sát giữ móc đứng yên.',
              'First wipe tile and rim clean, press flat to push air out, then release so the rubber springs back and lowers inside pressure. Outside air then presses the rim firmly onto tile, and once the towel hangs, friction keeps it from slipping.')
          },
          mc('p8sk-p6', 'real-world',
            q('Bảng ghi độ chênh áp suất (giả sử) ở bốn chỗ dán móc. Quy tắc giả sử: để treo khăn ổn định, sau 1 giờ phải còn chênh ít nhất 30 000 Pa. Con chọn dán chỗ nào?',
              'The table lists assumed pressure differences for four wall spots. Assumed rule: to hold a towel reliably, at least 30,000 Pa must remain after 1 hour. Which spot should you pick?'),
            [
              [q('Chỗ A vì tường sơn nhám sần sùi nên giữ vành móc bám chắc hơn', 'Spot A because rough paint has bumps that hold the rubber rim tight'),
                q('Con nhìn cột sau 1 giờ của chỗ A: độ chênh đã tụt về 0 Pa. Tường nhám có giữ kín khí được không?', 'Look at spot A after 1 hour: Δp dropped all the way to 0 Pa. Can rough paint keep an airtight seal?')],
              [q('Chỗ B vì sau 1 giờ vẫn giữ được 44 000 Pa, đạt mức tối thiểu 30 000 Pa', 'Spot B because 44,000 Pa stays after 1 hour, meeting the 30,000 Pa rule'),
                q('Gạch men sạch giữ kín vành nên sau 1 giờ độ chênh vẫn vượt xa mức 30 000 Pa.', 'Clean glazed tile stays sealed, keeping Δp far above the 30,000 Pa rule after 1 hour.'), true],
              [q('Chỗ C vì lúc mới ấn có độ chênh 50 000 Pa cao nhất trong cả bốn chỗ', 'Spot C because right after pressing it starts highest at 50,000 Pa'),
                q('Lúc mới ấn chỗ C cao nhất, nhưng rãnh trên gạch để khí rò rất nhanh. Sau 1 giờ còn lại bao nhiêu?', 'Spot C starts highest, yet tile grooves leak air fast. How much pressure difference is left after 1 hour?')],
              [q('Chỗ D vì mặt kính vốn nhẵn bóng nên lúc nào cũng giữ móc chắc chắn nhất', 'Spot D because smooth glass always holds suction hooks tighter than tile'),
                q('Kính nhẵn thật nhưng đang dính cát nên khí rò qua khe hở, sau 1 giờ chỉ còn 12 000 Pa.', 'Glass is smooth, yet sand on it leaks air, leaving only 12,000 Pa after 1 hour.')]
            ],
            q('Cần xem độ chênh áp suất còn giữ được sau 1 giờ. Chỗ A về 0 Pa, chỗ C chỉ còn 5 000 Pa và chỗ D còn 12 000 Pa, đều thấp hơn 30 000 Pa vì bị rò khí; chỉ chỗ B (44 000 Pa) đạt yêu cầu.',
              'Check how much pressure difference lasts after 1 hour. Spot A drops to 0 Pa, spot C to 5,000 Pa and spot D to 12,000 Pa because air leaks in; only clean tile B (44,000 Pa) stays above 30,000 Pa.'),
            {
              svg: figP6,
              alt: q('Bảng 4 chỗ dán giả sử (đơn vị Pa) gồm mặt dán, lúc mới ấn và sau 1 giờ: A sơn nhám 36 000 và 0; B gạch sạch 45 000 và 44 000; C gạch rãnh 50 000 và 5 000; D kính cát 42 000 và 12 000.',
                'Table of 4 assumed spots (in Pa) with surface, at start and after 1 hour: A rough wall 36,000 and 0; B clean tile 45,000 and 44,000; C grooves 50,000 and 5,000; D sandy glass 42,000 and 12,000.')
            })
        ]
      },
      apply: {
        intro: q('Ba tình huống ngoài đời với móc hút. Các tình huống và nhân vật đều là giả sử.',
          'Three real-world situations with suction hooks. The situations and characters are made up.'),
        questions: [
          mc('p8sk-a1', 'real-world',
            q('Giả sử móc hút treo khăn trên tường gạch men sạch, không ai đụng vào, nhưng ba tuần sau móc bỗng tự rơi xuống sàn. Vì sao?',
              'Suppose a suction hook holds a towel on clean glazed tile without anyone touching it, yet three weeks later it drops off by itself. Why?'),
            [
              [q('Áp suất khí quyển trong nhà tắm tự giảm hết sau vài tuần đóng kín cửa', 'Atmospheric pressure inside the bathroom fades away over several weeks'),
                q('Không khí trong nhà tắm vẫn thông với bên ngoài nên áp suất khí quyển chỉ đổi rất ít theo thời tiết.', 'Bathroom air still connects to outside air, so atmospheric pressure changes only slightly with weather.')],
              [q('Chất keo ngầm dưới vành cao su bị hơi ẩm nhà tắm làm khô nên hết dính', 'Hidden glue under the rubber rim dries out from bathroom dampness'),
                q('Móc hút không hề có keo dính. Có thứ gì đi chậm qua mép vành cao su suốt ba tuần qua không?', 'Suction hooks use no glue. What could slowly sneak past the rubber rim over three weeks?')],
              [q('Chiếc khăn treo lâu ngày bám bụi nên nặng gấp hàng chục lần lúc đầu', 'Hanging for weeks lets the towel collect dust and grow many times heavier'),
                q('Bụi bám trên khăn chỉ nặng thêm một chút xíu. Cái gì bên dưới vành cao su đã thay đổi sau ba tuần?', 'Dust adds almost no weight to a towel. What changed inside the space under the rubber rim over three weeks?')],
              [q('Khí rò chậm qua vành làm giảm độ chênh, lực ép và ma sát yếu dần đi', 'Air leaks slowly past the rim, lowering force until friction gives way'),
                q('Vành cao su không kín mãi mãi; khí rò chậm làm giảm lực ép và ma sát nên móc rơi.', 'No rubber seal lasts forever; slow air leakage cuts pressing force and friction until it falls.'), true]
            ],
            q('Ngay cả trên gạch men sạch, vành cao su vẫn có những kẽ hở siêu nhỏ khiến không khí rò vào rất chậm. Sau vài ngày hay vài tuần, độ chênh áp suất giảm dần làm lực ép và ma sát yếu đi không giữ nổi móc; chỉ cần lau sạch rồi ấn lại là dùng tiếp được.',
              'Even on clean tile, microscopic gaps let air sneak under the rubber rim very slowly. After days or weeks, the pressure difference fades until pressing force and friction can no longer hold the hook; wiping and pressing it again restores it.'),
            {
              svg: figA1,
              alt: q('Bên trái ngày đầu móc hút treo khăn chắc trên gạch men. Bên phải sau 3 tuần móc rời khỏi tường kèm dấu hỏi.',
                'On the left on day 1, a suction hook holds a towel firmly on tile. On the right after 3 weeks, the hook detaches beside a question mark.')
            }),
          mc('p8sk-a2', 'real-world',
            q('Giả sử nhà có em bé, một bạn định dùng móc hút treo khung ảnh kính nặng ngay trên tường đầu giường em bé. Con chọn cách nào?',
              'Suppose there is a baby at home, and a friend plans to hang a heavy glass photo frame on a suction hook right above the baby’s bed. What do you choose?'),
            [
              [q('Gắn thêm thành hai móc hút cạnh nhau cho đủ sức đỡ khung ảnh kính', 'Use two suction hooks side by side so they share the glass frame’s load'),
                q('Hai móc hút vẫn có thể rò khí và rơi bất ngờ, làm rơi vỡ kính ngay chỗ em bé nằm.', 'Even two suction hooks can slowly leak air and drop unexpectedly right over where the baby sleeps.')],
              [q('Không treo khung kính nặng bằng móc hút, nhờ người lớn bắt vít chắc', 'Never hang heavy glass on suction hooks; ask an adult to screw it in'),
                q('Móc hút có thể rò khí rơi bất ngờ; đồ nặng dễ vỡ trên đầu người phải bắt vít chắc.', 'Suction hooks can leak and fall without warning; heavy fragile items above people need proper screws.'), true],
              [q('Treo lên rồi dặn cả nhà mỗi tuần ấn chặt móc lại một lần cho an toàn', 'Hang it up and remind the family to press the hook tight every week'),
                q('Khí có thể rò nhanh hơn dự đoán hoặc hơi ẩm làm giảm ma sát, không gì đảm bảo móc chờ đủ một tuần.', 'Air can leak faster than expected or dampness can cut friction; nothing guarantees it lasts a full week.')],
              [q('Thử kéo nhẹ móc bằng tay trước, thấy bám chắc thì yên tâm treo khung kính', 'Test the hook with a gentle tug first; if it feels firm, hang the frame'),
                q('Lúc mới ấn móc rất chắc nhưng không khí vẫn rò chậm theo thời gian. Liệu một tuần sau nó còn giữ như lúc thử?', 'A fresh hook feels firm right after pressing, yet air still leaks slowly. Will it still hold next week?')]
            ],
            q('Móc hút dựa vào vành kín dễ bị rò khí chậm và rơi bất ngờ. Không treo đồ nặng hay đồ thuỷ tinh trên móc hút, nhất là phía trên đầu giường hay nơi có người qua lại; hãy nhờ người lớn bắt vít chắc chắn.',
              'Suction hooks rely on a seal that can slowly leak and drop without warning. Never hang heavy or glass objects on suction hooks, especially above beds or where people sit; ask an adult to mount them with screws.'),
            {
              svg: figA2,
              alt: q('Móc hút trên tường treo khung ảnh kính ngay phía trên chiếc cũi em bé, bên phải có dấu hỏi.',
                'A suction hook on a wall holding a glass photo frame right above a baby crib, with a question mark on the right.')
            }),
          {
            id: 'p8sk-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con nói: “Bên trong móc hút có chân không nên nó hút chặt lấy bức tường.” Con trả lời bạn thế nào?',
              'Your friend says: “Inside a suction hook there is a vacuum that sucks hard onto the wall.” How do you reply?'),
            figure: {
              svg: figA3,
              alt: q('Chiếc móc hút đỏ bám trên tường gạch men, bên cạnh có khung nét đứt màu xám kèm dấu hỏi chân không hút lấy tường.',
                'A red suction hook on a tiled wall beside a neutral grey dashed box with a question mark asking if a vacuum pulls the wall.')
            },
            points: [
              q('Bên trong không phải chân không hoàn toàn; vẫn còn chút khí nhưng áp suất nhỏ hơn.', 'Inside is not a full vacuum; some air stays, just at lower pressure than outside.'),
              q('Chỗ trống hay chân không không tự hút kéo được tường hay móc lại gần nhau.', 'Empty space or a vacuum cannot pull or suck the wall and hook together.'),
              q('Chính áp suất không khí bên ngoài lớn hơn ép chặt chiếc móc vào mặt tường.', 'Higher outside air pressure pushes the hook firmly onto the wall surface.')
            ],
            model: q('Không phải chân không hút tường đâu cậu ơi. Khi ấn móc rồi buông tay, bên trong vẫn còn chút không khí nhưng loãng đi nên áp suất nhỏ hơn bên ngoài. Chỗ trống không kéo được gì cả; chính không khí bên ngoài ép mạnh hơn đã giữ chặt móc vào tường đấy.',
              'A vacuum does not suck the wall! When you press the hook and let go, a little air stays inside at lower pressure than outside. Empty space cannot pull on anything; it is the stronger outside air pressure pushing on the back that holds the hook to the wall.'),
            explain: q('Không có lực “hút” nào từ bên trong móc. Ấn móc rồi buông tay chỉ làm không khí bên trong loãng đi, áp suất nhỏ hơn áp suất khí quyển bên ngoài, nên chính không khí bên ngoài ép giữ móc sát vào tường.',
              'There is no pulling force from inside the hook. Pressing and releasing only lowers inside air pressure below outside atmospheric pressure, so outside air pushes the hook tightly against the wall.')
          }
        ],
        mission: q('Lấy một móc hút sạch, ấn lần lượt lên ba chỗ: gạch men sạch, mặt bàn gỗ có vân và tường sơn. Ở mỗi chỗ kéo nhẹ bằng tay, chờ 5 phút rồi ghi chỗ nào còn giữ được, và viết một câu giải thích có chữ “không khí”. Nhà không có móc hút thì thử ấn nhẹ nắp hộp cao su mềm lên mặt bàn sạch hoặc quan sát móc trong nhà tắm.',
          'Take one clean suction hook and press it onto three spots: clean glazed tile, a grained wooden tabletop and a painted wall. Tug gently at each spot, note which holds after 5 minutes, and write one explaining sentence using the word “air”. If you have no suction hook, press a soft rubber lid onto a clean table or observe a hook in your bathroom.')
      },
      review: {
        cards: [
          {
            id: 'p8sk-r1',
            front: q('Vì sao móc hút không có keo vẫn bám chắc được lên tường gạch men?', 'Why can a suction hook hold firmly onto glazed tile without glue?'),
            back: q('Ấn móc đuổi phần lớn không khí bên dưới ra ngoài; buông tay, cao su hơi phồng lại làm áp suất bên trong nhỏ hơn áp suất khí quyển bên ngoài (cỡ 100 000 Pa), nên chính không khí ngoài ép chặt móc vào tường.', 'Pressing pushes most air out underneath; on release, rubber springs back slightly so inside pressure drops below outside atmospheric pressure (about 100,000 Pa), and outside air presses the hook onto the wall.')
          },
          {
            id: 'p8sk-r2',
            front: q('Lực không khí ép móc hút vào tường tính bằng công thức nào, và Δp là gì?', 'Which formula gives the air force pressing a suction hook onto a wall, and what is Δp?'),
            back: q('F = Δp × S, trong đó Δp là độ chênh áp suất (phần áp suất bên ngoài lớn hơn bên trong, đơn vị Pa) và S là diện tích vành móc (m²).', 'F = Δp × S, where Δp is the pressure difference (how much outside pressure exceeds inside pressure, in Pa) and S is the rim area (m²).')
          },
          {
            id: 'p8sk-r3',
            front: q('Khi treo khăn trên tường đứng, lực nào giữ móc khỏi tuột xuống, và vì sao gạch dính xà phòng lại dễ tuột?', 'On a vertical wall, which force keeps a hook from sliding down, and why does soapy tile make it slip?'),
            back: q('Lực ma sát giữa vành cao su và gạch giữ móc khỏi tuột; không khí ép càng mạnh thì ma sát càng lớn. Gạch dính xà phòng làm giảm ma sát nên móc dễ tuột dù vẫn đang bị ép.', 'Friction between rubber rim and tile stops sliding; stronger air pressing increases friction. Soapy water lowers friction, so the hook slides down even while pressed.')
          },
          {
            id: 'p8sk-r4',
            front: q('Vì sao móc hút chỉ bám lâu trên mặt nhẵn sạch, vì sao sau vài tuần hay tự rơi, và gỡ móc thế nào cho nhẹ?', 'Why do suction hooks need smooth clean surfaces, why do they fall after weeks, and how should you remove one?'),
            back: q('Tường nhám, rãnh hay hạt cát để khí lọt vào làm mất Δp. Ngay cả trên gạch sạch, khí vẫn rò rất chậm nên sau vài ngày hay vài tuần móc tự rơi, chỉ cần lau sạch ấn lại. Muốn gỡ, lật nhẹ mép vành cho khí vào.', 'Rough walls, grooves or grit let air leak in and end Δp. Even on clean tile, air leaks very slowly over days or weeks until it falls; wipe and press again. To remove, lift the rim edge to let air in.')
          },
          {
            id: 'p8sk-r5',
            front: q('Kể hai ứng dụng của nguyên lí giác hút và ba quy tắc an toàn khi dùng móc hút.', 'Name two real-world examples of suction cups and three safety rules when using them.'),
            back: q('Thợ khiêng kính dùng tay hít rộng; giác mút bạch tuộc làm kín vành và giảm áp suất trong. An toàn: không áp lên da hay mắt; không treo đồ nặng, đồ thuỷ tinh trên đầu người; không đu vịn vào tay nắm hút.', 'Glaziers lift glass with wide suction lifters; octopus suckers seal rims and lower inside pressure. Safety: never press onto skin or eyes; never hang heavy or glass items above people; never hang from or lean on suction grab bars.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
