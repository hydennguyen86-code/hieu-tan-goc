/* Lesson: p8-railway — Đường tàu: sao đoàn tàu nặng thế lại chạy trên một lớp đá dăm rời? /
 * Railway track: why does such a heavy train run on a layer of loose crushed stone?
 * Ý chính vật lí (bài mở rộng phần Áp suất, KHTN 8):
 * (1) Đường sắt Hà Nội – TP.HCM khổ 1 000 mm gồm hai thanh ray thép đặt trên các thanh tà vẹt nằm ngang,
 *     bên dưới là lớp đá dăm rời (đá ba lát) dày khoảng 25–30 cm rồi mới tới nền đất.
 * (2) Mỗi trục bánh thường chở tới khoảng 14 tấn nên mỗi bánh ép xuống khoảng 7 tấn (chừng 70 000 N).
 *     Chỗ bánh thép chạm mặt ray thép chỉ rộng khoảng 1 cm² (cỡ móng tay), nên áp suất p = F/S cực lớn;
 *     thép cứng chịu được, còn nền đất thì không.
 * (3) Ray cứng bắc qua nhiều tà vẹt nên vài tà vẹt cùng đỡ một bánh. Tà vẹt đáy rộng ép lên lớp đá;
 *     trong lớp đá, lực toả rộng dần ra như cái nón. Tới nền đất, diện tích đã lớn hơn chỗ bánh chạm ray
 *     hàng nghìn lần nên áp suất nhỏ đủ để đất không lún. Tổng lực ép xuống đất không nhỏ đi (còn thêm
 *     trọng lượng ray, tà vẹt, đá); cái nhỏ đi là áp suất vì diện tích bị ép lớn lên.
 * (4) Đá ba lát là đá đập có góc cạnh cỡ 25–50 mm, sạch: góc cạnh cài vào nhau giữ tà vẹt không xê dịch
 *     (khác với sỏi tròn dễ lăn), khe hở giúp nước mưa chảy thoát nhanh. Nếu bùn đất lấp khe, nước đọng
 *     làm nền đất mềm ra, tàu chạy qua ép bùn trồi lên khiến ray lún lệch.
 * (5) Đổ đá rời giúp sửa chỗ lún gọn bằng cách nâng ray rồi chèn đá dưới tà vẹt, đồng thời nhún nhẹ đỡ rung.
 *     Tấm bê tông thay đá (dùng ở hầm hay đường tàu rất nhanh) ít phải sửa hơn nhưng tốn kém và cần nền rất chắc.
 *
 * Nguồn tham khảo (ngày đọc 2026-12-27):
 * - Coenraad Esveld, Đại học Công nghệ Delft 2012,
 *   http://www.esveld.com/Download/TUD/Esveld_presentation_Serbia_22-11-12.pdf [trích]:
 *   chỗ bánh chạm ray khoảng 1 cm²; áp suất giảm dần từ bánh–ray 100 000 N/cm², tà vẹt–đá 30 N/cm², đá–nền 5 N/cm².
 * - Wingler, chương 8 về đá ba lát,
 *   https://www.drwingler.com/wp-content/uploads/2016/09/BALLAST-FORMATION-AND-DRAINAGE-revised.pdf [trích]:
 *   diện tích chịu lực tăng dần từ 3 cm² tới hơn 10 000 cm², áp suất giảm từng tầng để nền đất không lún.
 * - Albert Lau 2026, https://railwayengineering.no/chapters/03-ballast/ [trích]:
 *   đá góc cạnh cài vào nhau, sỏi tròn lăn như bi; dày khoảng 300 mm dưới tà vẹt; phải thoát nước;
 *   bùn lấp khe làm nền mềm và bùn bị bơm lên.
 * - TCVN 11793:2017, http://cnhathaihai.vn/uploads/laws/tieuchuands_1000mm_final_2017.pdf [trích]:
 *   đường khổ 1 000 mm; đá dăm nghiền từ đá tảng, cỡ 25–50 mm, sạch; dày 25–30 cm dưới tà vẹt trên đường chính.
 * - JICA và Tổng công ty Đường sắt Việt Nam, https://openjicareport.jica.go.jp/pdf/12000089.pdf [trích]:
 *   phần lớn tuyến có tải trọng trục 14 tấn; tà vẹt giữ khoảng cách hai ray và phân bố áp lực xuống nền;
 *   đá có độ đàn hồi, giảm rung.
 * - Công ty CP Đường sắt Hà Nội, đề cương ôn tập,
 *   https://dshn.vn/wp-content/uploads/2021/12/De-cuong-on-tap-phan-duong.pdf [trích]:
 *   đá dưới đáy tà vẹt chịu lực rồi truyền xuống dưới, giữ hướng nhờ ma sát, thoát nước, tránh đọng nước, phụt bùn.
 * - Kiến thức chung: tấm bê tông thay đá ở hầm và đường tàu nhanh, đống đá dốc hơn đống sỏi,
 *   dải sáng trên mặt ray, thử khay cát ẩm với lon nước ở nhà.
 *
 * Quy ước tính toán: mọi số đo trong câu hỏi, bảng so sánh đoạn đường và nhân vật đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-railway/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, ell = D.ell,
    stonePiece = D.stonePiece, pebble = D.pebble, trackCross = D.trackCross, trackSide = D.trackSide;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    ORANGE = '#ea580c', WATER = '#38bdf8', GREY = '#cbd5e1', STEEL = '#475569',
    SOIL = '#a16207', SOIL_DARK = '#713f12', STONE = '#94a3b8', STONE_ALT = '#cbd5e1',
    STONE_EDGE = '#475569', SLEEPER = '#64748b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kPa|Pa|N\/cm²|N\/m²|cm²|m²|mm|cm|m|N|tấn|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (kPa|Pa|N\/cm²|N\/m²|cm²|m²|mm|cm|m|N|tonnes|sentences|times)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: heavy steel wheel resting on rail before result ---------- */
  var figHook = card(
    lab(200, 26, 'bánh thép chạm mặt ray', 'steel wheel meets rail', BLUE) +
    dot(154, 108, 42, '#64748b', INK, ' stroke-width="2.6"') +
    dot(154, 108, 13, '#cbd5e1', INK, ' stroke-width="1.8"') +
    rect(34, 150, 240, 14, STEEL, INK, 2, 2) +
    rect(58, 164, 24, 12, SLEEPER, INK, 1.6, 2) +
    rect(142, 164, 24, 12, SLEEPER, INK, 1.6, 2) +
    rect(226, 164, 24, 12, SLEEPER, INK, 1.6, 2) +
    rect(34, 176, 240, 14, '#e2e8f0', STONE_EDGE, 1.5, 3) +
    dot(154, 150, 10, 'none', RED, ' stroke-width="2.6" stroke-dasharray="4 3"') +
    same(336, 128, '?', RED, 36) +
    lab(200, 220, 'vết chạm rộng cỡ nào?', 'how wide is contact?', RED),
    256
  );

  /* ---------- learning part 1: track structure, wheel contact patch, rail spanning sleepers ---------- */
  var figTrackLayers = card(
    lab(200, 26, 'khổ 1 000 mm, nhìn từ đầu', '1,000 mm gauge, end view', BLUE) +
    trackCross(200, 168, { w: 270, ballastH: 38, sleeperW: 152, railH: 20 }) +
    lab(200, 220, 'ray → tà vẹt → đá → đất', 'rail → tie → stone → soil', INK),
    256
  );

  var figWheelRail = card(
    lab(200, 26, 'một bánh thép trên mặt ray', 'one steel wheel on rail', BLUE) +
    go(114, 62, 114, 78, RED, 4.5) +
    dot(114, 118, 34, '#64748b', INK, ' stroke-width="2.4"') +
    dot(114, 118, 11, '#cbd5e1', INK, ' stroke-width="1.6"') +
    rect(36, 152, 156, 16, STEEL, INK, 2, 2) +
    rect(104, 150, 20, 5, RED, RED, 0, 2) +
    rect(36, 168, 156, 18, '#e2e8f0', STONE_EDGE, 1.5, 3) +
    lab(296, 98, '≈ 70 000 N', '≈ 70,000 N', RED) +
    same(296, 166, '≈ 1 cm²', BLUE, 22) +
    lab(200, 220, 'vết chạm cỡ móng tay', 'contact size of a nail', RED),
    256
  );

  var figTrackParts = card(
    lab(200, 26, 'ray bắc qua nhiều tà vẹt', 'rail spans many sleepers', BLUE) +
    trackSide(36, 328, 168, { sleepers: 6, ballastH: 26, sleeperW: 18, wheel: true }) +
    same(200, 228, 'p = F / S', INK, 24),
    256
  );

  /* ---------- learning part 2: force cone, unit kPa, why rolling & mud hurt track ---------- */
  var figForceCone = card(
    lab(200, 26, 'lực toả rộng như cái nón', 'force spreads like a cone', BLUE) +
    trackCross(200, 166, { w: 290, ballastH: 42, sleeperW: 144, railH: 18, soilH: 26, arrows: true }) +
    lab(200, 220, 'tổng lực giữ, S rộng dần', 'same force, wider area', GREEN),
    256
  );

  var figPressureDrop = card(
    lab(200, 26, '1 kPa = 1 000 Pa', '1 kPa = 1,000 Pa', BLUE) +
    rect(36, 74, 128, 100, '#ffffff', GREY, 2, 10) +
    go(100, 82, 100, 112, RED, 5) +
    rect(94, 122, 12, 12, RED, INK, 1.8, 2) +
    path('M200,66 V186', GREY, 2) +
    rect(236, 74, 128, 100, '#dcfce7', GREEN, 2.2, 10) +
    go(258, 92, 258, 124, GREEN, 3) +
    go(286, 92, 286, 124, GREEN, 3) +
    go(314, 92, 314, 124, GREEN, 3) +
    go(342, 92, 342, 124, GREEN, 3) +
    lab(100, 220, 'ray: S nhỏ', 'rail: tiny S', RED) +
    lab(300, 220, 'đất: S lớn', 'soil: wide S', GREEN),
    256
  );

  var figMudSlip = card(
    lab(200, 26, 'trượt lăn và đọng nước', 'rolling and trapped water', RED) +
    rect(20, 166, 162, 22, SOIL, SOIL_DARK, 2, 4) +
    pebble(54, 156, 10, 7) + pebble(82, 156, 10, 7) + pebble(110, 156, 10, 7) + pebble(138, 156, 10, 7) +
    pebble(68, 142, 10, 7) + pebble(96, 142, 10, 7) + pebble(124, 142, 10, 7) +
    '<g transform="rotate(-7 100 124)">' +
    rect(50, 118, 100, 14, SLEEPER, INK, 1.8, 2) +
    '</g>' +
    go(132, 92, 170, 92, RED, 4) +
    path('M200,66 V188', GREY, 2) +
    trackCross(298, 166, { w: 164, ballastH: 34, sleeperW: 96, railH: 14, muddy: true, sag: true }) +
    ell(298, 134, 34, 6, WATER, BLUE, 1.5) +
    lab(100, 220, 'dễ lăn lệch', 'rolls away', RED) +
    lab(300, 220, 'bùn lấp khe', 'mud clogs', RED),
    256
  );

  /* ---------- learning part 3: clean angular stone, tamping, concrete slab trade-off ---------- */
  var figBallastSpec = card(
    lab(200, 26, 'đá góc cạnh 25–50 mm sạch', 'clean 25–50 mm sharp stone', GREEN) +
    rect(24, 72, 154, 112, '#f1f5f9', STONE_EDGE, 2, 10) +
    stonePiece(64, 104, 14, STONE, STONE_EDGE, 1) +
    stonePiece(98, 100, 14, STONE_ALT, STONE_EDGE, 2) +
    stonePiece(132, 106, 14, STONE, STONE_EDGE, 3) +
    stonePiece(56, 134, 14, STONE_ALT, STONE_EDGE, 4) +
    stonePiece(88, 132, 14, STONE, STONE_EDGE, 5) +
    stonePiece(122, 136, 14, STONE_ALT, STONE_EDGE, 6) +
    stonePiece(74, 160, 14, STONE, STONE_EDGE, 7) +
    stonePiece(110, 162, 14, STONE_ALT, STONE_EDGE, 8) +
    checkMark(158, 90) +
    path('M200,66 V188', GREY, 2) +
    trackCross(298, 168, { w: 164, ballastH: 36, sleeperW: 96, railH: 14 }) +
    go(252, 70, 240, 112, BLUE, 3.2) +
    go(344, 70, 356, 112, BLUE, 3.2) +
    lab(100, 220, 'cài chắc', 'locks firm', GREEN) +
    lab(300, 220, 'thoát mưa', 'drains rain', BLUE),
    256
  );

  var figTamping = card(
    lab(200, 26, 'đá rời: nâng ray chèn thêm', 'loose stone: lift and tamp', BLUE) +
    trackSide(46, 308, 168, { sleepers: 5, ballastH: 28, sleeperW: 20, tamping: true }) +
    lab(200, 220, 'sửa gọn từng chỗ lún', 'easy to fix sunken spots', GREEN),
    256
  );

  var figConcrete = card(
    lab(200, 26, 'đá rời và tấm bê tông', 'loose stone vs concrete', BLUE) +
    trackCross(102, 168, { w: 168, ballastH: 34, sleeperW: 96, railH: 15 }) +
    path('M200,66 V188', GREY, 2) +
    trackCross(298, 168, { w: 168, ballastH: 34, sleeperW: 96, railH: 15, concrete: true }) +
    lab(100, 220, 'đá: dễ sửa', 'stone: easy', GREEN) +
    lab(300, 220, 'bê tông: đắt', 'slab: costly', ORANGE),
    256
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    trackCross(100, 126, { w: 164, ballastH: 32, sleeperW: 92, railH: 14 }) +
    checkMark(168, 40) +
    path('M200,14 V150', GREY, 2) +
    trackCross(300, 126, { w: 164, ballastH: 32, sleeperW: 92, railH: 14, muddy: true, sag: true }) +
    crossMark(368, 40) +
    lab(100, 176, 'toả lực rộng', 'spread wide', BLUE) +
    lab(300, 176, 'bùn lấp khe', 'mud clogs', RED) +
    lab(100, 228, 'đá sạch cứng', 'clean stone', GREEN) +
    lab(300, 228, 'tránh xa ray', 'stay off rail', RED),
    274
  );

  /* ---------- question figures (NO answers leaked!) ---------- */
  var figC1 = card(
    lab(200, 26, 'cùng một bánh tàu nặng', 'same heavy train wheel', BLUE) +
    rect(20, 152, 152, 36, SOIL, SOIL_DARK, 2, 4) +
    dot(96, 134, 34, '#64748b', INK, ' stroke-width="2.4"') +
    dot(96, 134, 10, '#cbd5e1', INK, ' stroke-width="1.6"') +
    same(200, 128, '?', RED, 34) +
    trackCross(304, 166, { w: 152, ballastH: 26, sleeperW: 86, railH: 12, soilH: 22 }) +
    dot(304, 96, 20, '#64748b', INK, ' stroke-width="2"') +
    dot(304, 96, 6, '#cbd5e1', INK, ' stroke-width="1.4"') +
    lab(100, 220, 'lên đất: lún', 'soil: sinks', RED) +
    lab(300, 220, 'lên ray: yên', 'track: firm', BLUE),
    256
  );

  var figC2 = card(
    lab(200, 26, 'chọn vật liệu dưới tà vẹt', 'pick bed under sleepers', BLUE) +
    rect(14, 62, 178, 58, '#ffffff', '#94a3b8', 2, 10) +
    lab(103, 85, 'sỏi tròn', 'round gravel', INK) +
    rect(208, 62, 178, 58, '#ffffff', '#94a3b8', 2, 10) +
    lab(297, 85, 'cát mịn', 'fine sand', INK) +
    rect(14, 130, 178, 58, '#ffffff', '#94a3b8', 2, 10) +
    lab(103, 153, 'đá góc sạch', 'clean stone', INK) +
    rect(208, 130, 178, 58, '#ffffff', '#94a3b8', 2, 10) +
    lab(297, 153, 'đá lẫn sét', 'clayey stone', INK) +
    lab(200, 220, 'chọn loại nào?', 'which material?', RED),
    256
  );

  var figP1 = card(
    lab(200, 26, 'bốn chỗ tiếp xúc của tải', 'four contact layers', BLUE) +
    trackCross(158, 166, { w: 230, ballastH: 34, sleeperW: 126, railH: 16 }) +
    path('M123,86 H193', INK, 4) +
    dot(123, 86, 18, '#64748b', INK, ' stroke-width="2"') +
    dot(193, 86, 18, '#64748b', INK, ' stroke-width="2"') +
    same(336, 128, '?', RED, 36) +
    lab(200, 220, 'chỗ nào p lớn nhất?', 'where is p largest?', RED),
    256
  );

  var figP2 = card(
    lab(200, 26, 'Khoa: đá làm lực giảm?', 'Khoa: stone cuts force?', RED) +
    go(156, 66, 156, 98, LINE, 5) +
    trackCross(156, 166, { w: 224, ballastH: 34, sleeperW: 124, railH: 16 }) +
    same(336, 128, '?', RED, 36) +
    lab(200, 220, 'Khoa nhầm ở đâu?', 'where is Khoa wrong?', RED),
    256
  );

  var figP3 = card(
    lab(200, 26, 'đặt ray thẳng lên đất', 'rails straight on soil', BLUE) +
    trackCross(100, 166, { w: 156, ballastH: 30, sleeperW: 88, railH: 14 }) +
    same(200, 128, '?', RED, 34) +
    trackCross(300, 166, { w: 156, noSleeper: true, noBallast: true, railH: 16 }) +
    lab(100, 220, 'đủ tà vẹt', 'with ties', BLUE) +
    lab(300, 220, 'bỏ hết đi', 'rails only', RED),
    256
  );

  /* figP4: numeric — prints ONLY givens (48 000 N, 0,3 m², × 4), NEVER 1,2, 40, 40 000, 160, 640 or 10 */
  var figP4 = card(
    lab(200, 26, 'số liệu giả sử', 'assumed numbers', BLUE) +
    go(114, 66, 114, 96, RED, 4.5) +
    trackCross(114, 166, { w: 184, ballastH: 36, sleeperW: 100, railH: 14 }) +
    lab(304, 84, '48 000 N', '48,000 N', RED) +
    lab(304, 136, '0,3 m² × 4', '0.3 m² × 4', BLUE) +
    lab(200, 220, 'áp suất lên đất (? kPa)', 'soil pressure (? kPa)', RED),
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

  /* figP6: neutral table of 4 assumed track sections (ZERO overlap with p4 numbers 48000, 0.3, 4, 1.2, 40000, 40, 160, 640, 10) */
  var P6_ROWS = [
    ['A', '60', '15', 'clean', 'sạch', 'clean'],
    ['B', '60', '30', 'muddy', 'lẫn bùn', 'muddy'],
    ['C', '60', '30', 'clean', 'sạch', 'clean'],
    ['D', '120', '30', 'clean', 'sạch', 'clean']
  ];
  var figP6 = card(
    lab(200, 26, 'bốn đoạn đường (giả sử)', 'four sections (assumed)', BLUE) +
    lab(100, 76, 'cách nhau', 'spacing', INK) +
    lab(216, 76, 'đá dày', 'depth', INK) +
    lab(326, 76, 'loại đá', 'stone', INK) +
    P6_ROWS.map(function (r, i) {
      var y0 = 116 + i * 64;
      return rect(10, y0, 380, 58, '#ffffff', '#94a3b8', 2, 8,
        ' class="trow" data-sec="' + r[0] + '" data-gap="' + r[1] + '" data-depth="' + r[2] + '" data-clean="' + r[3] + '"') +
        same(28, y0 + 36, r[0], INK, 22) +
        same(100, y0 + 36, r[1] + ' cm', BLUE, 22) +
        same(216, y0 + 36, r[2] + ' cm', BLUE, 22) +
        lab(326, y0 + 24, r[4], r[5], BLUE);
    }).join(''),
    382
  );

  var figA1 = card(
    lab(200, 26, 'sau mưa: ray lún, phụt bùn', 'after rain: sag and mud', RED) +
    trackSide(18, 276, 166, { sleepers: 5, ballastH: 28, sleeperW: 18, muddy: true, mudSplash: true, sag: true }) +
    same(346, 128, '?', RED, 36) +
    lab(200, 220, 'sửa thế nào cho bền?', 'how to fix it for good?', RED),
    256
  );

  var figA2 = card(
    lab(200, 26, 'bồn nước bốn chân nhỏ', 'tank with four thin legs', BLUE) +
    rect(32, 166, 250, 24, SOIL, SOIL_DARK, 2, 4) +
    rect(94, 72, 126, 56, '#93c5fd', BLUE, 2.2, 12) +
    path('M94,96 H220', BLUE, 1.6) +
    rect(106, 128, 5, 38, STEEL, INK, 1.2, 0) +
    rect(132, 128, 5, 38, STEEL, INK, 1.2, 0) +
    rect(178, 128, 5, 38, STEEL, INK, 1.2, 0) +
    rect(204, 128, 5, 38, STEEL, INK, 1.2, 0) +
    same(344, 128, '?', RED, 36) +
    lab(200, 220, 'đặt sao trên đất mềm?', 'how to set on soft soil?', RED),
    256
  );

  /* figA3: completely neutral drawing for open question (NO green, blue, purple, orange or brown answer cues!) */
  var figA3 = card(
    lab(200, 26, 'đá rời hay bê tông?', 'loose stone or concrete?', INK) +
    trackCross(100, 166, { w: 152, ballastH: 30, sleeperW: 86, railH: 14, neutral: true }) +
    same(200, 128, '?', RED, 34) +
    trackCross(300, 166, { w: 152, ballastH: 30, sleeperW: 86, railH: 14, concrete: true, neutral: true }) +
    lab(200, 220, 'vì sao hay đổ đá rời?', 'why use loose stone?', INK),
    256
  );

  var altForceCone = q('Mặt cắt đầu đường tàu: hai thanh ray trên tà vẹt ngang, dưới là lớp đá dăm góc cạnh hình thang loe rộng rồi tới nền đất nâu; các mũi tên lực càng xuống càng nhiều, nhỏ và toả rộng ra.',
    'End view of a railway track: two rails on a horizontal sleeper over a widening trapezoid of angular crushed stone and brown soil; downward force arrows multiply, shrink, and spread wider going down.');
  var altBallastSpec = q('Bên trái là các viên đá đập góc cạnh cài chặt nhau kèm dấu tích xanh. Bên phải là mặt cắt đường tàu với nước mưa chảy thoát qua khe giữa các viên đá sạch.',
    'Left: interlocking angular crushed stones with a green check. Right: track cross-section with rainwater draining downward through clean stone gaps.');
  var altTamping = q('Nhìn ngang đoạn đường tàu: máy chèn đang ấn và đầm thêm đá dăm vào dưới đáy thanh tà vẹt để đỡ đều thanh ray.',
    'Side view of a railway track: a tamping tool pushes and packs crushed stone underneath a sleeper to support the rail evenly.');
  var altConcrete = q('Bên trái là đường tàu đặt trên lớp đá dăm rời dễ sửa. Bên phải là đường tàu đặt trên tấm bê tông liền khối tốn kém hơn.',
    'Left: railway track resting on loose crushed stone, easy to repair. Right: railway track on a solid concrete slab, more costly.');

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
    id: 'p8-railway',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Áp suất. Dưới hai thanh ray, lớp đá dăm rời có bí mật gì để đỡ tàu nặng?',
      'An extension of Pressure. Beneath two steel rails, what secret lets loose crushed stone hold a heavy train?'),
    terms: [
      q('áp suất', 'pressure'),
      q('áp lực', 'pressing force'),
      q('diện tích bị ép', 'area pressed'),
      q('tà vẹt', 'sleeper (tie)'),
      q('đá ba lát (đá dăm)', 'ballast (crushed stone)'),
      q('chèn đá', 'tamping')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Khóa Vật Lý', verified: '2026-12-30', title: q('Vì sao đường ray lại rải đá thay vì đổ kín bê tông?', 'Why crushed stone under the rails instead of solid concrete? (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=V6H5zfNQap4' },
      { kind: 'video', lang: 'en', source: 'Science ABC', verified: '2026-12-30', title: q('Vì sao dọc đường tàu có đá? (tiếng Anh)', 'Why Are There Stones Along Railway Tracks?'), url: 'https://www.youtube.com/watch?v=TlSOMfDX-yY' }
    ],
    steps: {
      hook: {
        scenario: q('Trên đường sắt Hà Nội – TP.HCM khổ 1 000 mm, mỗi trục bánh thường chở tới khoảng 14 tấn, vậy mỗi bánh thép ép xuống khoảng 7 tấn (chừng 70 000 N). Bên dưới hai thanh ray là các thanh tà vẹt ngang và một lớp đá dăm rời dày 25–30 cm.',
          'On Vietnam’s 1,000 mm Hanoi–Ho Chi Minh City railway, each axle carries up to about 14 tonnes, so each steel wheel presses down with about 7 tonnes (around 70,000 N). Beneath the two rails lie horizontal sleepers and 25–30 cm of loose crushed stone.'),
        prompt: q('Khi bánh thép đặt lên mặt ray thép, con đoán chỗ hai mặt thép chạm nhau rộng cỡ nào?',
          'When a steel wheel rests on a steel rail, about how wide do you guess the contact patch is?'),
        figure: {
          svg: figHook,
          alt: q('Bánh tàu bằng thép đặt lên thanh ray thép có vòng tròn nét đứt đỏ quanh chỗ tiếp xúc, bên dưới là tà vẹt và đá dăm, bên phải có dấu hỏi đỏ.',
            'A steel train wheel resting on a steel rail with a dashed red circle around the contact spot, sleepers and stone beneath, and a red question mark on the right.')
        },
        options: [
          { text: q('Rộng cỡ cả bàn tay người lớn', 'About as wide as an adult palm') },
          { text: q('Rộng chỉ cỡ móng tay, khoảng 1 cm²', 'Only fingernail-sized, about 1 cm²') },
          { text: q('Rộng gần bằng nửa mét vuông', 'Nearly half a square metre wide') }
        ],
        answer: 1,
        reveal: q('Chỗ bánh thép chạm mặt ray chỉ rộng khoảng 1 cm², cỡ móng tay. Lực chừng 70 000 N dồn vào đó tạo áp suất cực lớn. Thép cứng chịu được, còn đất thì không. Vậy ray, tà vẹt và lớp đá dăm rời đỡ tàu bằng cách nào?',
          'Where steel wheel meets steel rail is only about 1 cm², roughly fingernail-sized. About 70,000 N packed onto that tiny patch makes huge pressure. Hard steel handles it, while soil cannot. How do rails, sleepers, and loose stone hold the train up?')
      },
      explore: {
        intro: q('Hai trò dưới đây dùng đoạn đường tàu giả sử để con đoán áp suất lên đất và đọc các dấu hiệu thật trên đường ray. Con đoán trước rồi hình mới hiện kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'Both games use an assumed railway track so you can predict soil pressure and read real track clues. Guess first before the picture updates. Only your first guess of each case counts.'),
        widget: 'p8-railway/lab',
        tasks: [
          { id: 'p8tv-t1', auto: true, text: q('Mở Đất bị ép mạnh hơn hay nhẹ hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Ground pressed harder or lighter? Get 4 cases right on the first guess.') },
          { id: 'p8tv-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell? Get 4 cases right on the first guess.') },
          { id: 'p8tv-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: muốn nền đất dưới đường tàu đỡ bị lún, tà vẹt và lớp đá dăm cần có đặc điểm gì?', 'Answer for yourself, then tick: to keep soil under a track from sinking, what must the sleepers and stone layer provide?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cấu tạo đường tàu và chỗ bánh chạm ray', 'Track layers and wheel-to-rail contact'),
            items: [
              {
                svg: figTrackLayers,
                alt: q('Nhìn từ đầu đường tàu khổ 1 000 mm: hai ray thép đặt trên thanh tà vẹt ngang, dưới là lớp đá ba lát hình thang loe xuống và nền đất nâu.',
                  'End view of a 1,000 mm track: two steel rails on a horizontal sleeper over a trapezoidal ballast stone bed and brown soil.'),
                text: q('Đường sắt khổ 1 000 mm gồm ray thép, tà vẹt ngang, lớp đá ba lát rời rồi tới nền đất.',
                  'A 1,000 mm track has steel rails, cross sleepers, loose ballast stone, and then soil beneath.')
              },
              {
                svg: figWheelRail,
                alt: q('Bánh thép ép lực khoảng 70 000 N xuống mặt ray thép trên vết tiếp xúc nhỏ chỉ khoảng 1 cm², cỡ móng tay.',
                  'A steel wheel pressing about 70,000 N onto a steel rail over a tiny contact patch of roughly 1 cm², about fingernail size.'),
                text: q('Mỗi trục chở tới 14 tấn; một bánh ép khoảng 70 000 N lên vết chạm chỉ chừng 1 cm².',
                  'Each axle carries up to 14 tonnes; one wheel presses roughly 70,000 N onto about 1 cm².')
              },
              {
                svg: figTrackParts,
                alt: q('Nhìn ngang đoạn đường tàu: bánh xe nằm trên thanh ray cứng bắc ngang qua sáu thanh tà vẹt tựa trên lớp đá dăm và nền đất, kèm công thức p = F / S.',
                  'Side view of a track: a wheel on a stiff rail spanning six sleepers over crushed stone and soil, with p = F / S below.'),
                text: q('Ray cứng bắc qua nhiều tà vẹt đáy rộng, tựa lên nhiều viên đá. Con nhớ p = F/S.',
                  'Stiff rails span many wide sleepers resting on stacked stones. Remember p = F/S.')
              }
            ]
          },
          {
            type: 'callout', kind: 'real',
            text: q('Trên tuyến đường sắt Hà Nội – TP.HCM khổ 1 000 mm, lớp đá ba lát đổ rời dày khoảng 25–30 cm dưới đáy tà vẹt, không trộn xi măng.',
              'On the 1,000 mm Hanoi–Ho Chi Minh City line, loose ballast stone lies about 25–30 cm thick below sleepers, with no cement mixed in.')
          },
          {
            type: 'check',
            question: mc('p8tv-c1', 'explain',
              q('Giả sử đặt cùng một bánh tàu nặng lên hai chỗ: thẳng lên đất ruộng thì lún sâu, lên ray có tà vẹt và lớp đá thì đất không lún. Vì sao?',
                'Suppose the same heavy train wheel sits in two spots: straight on soft soil it sinks deep, but on rail, sleepers, and stone it stays up. Why?'),
              [
                [q('Lớp đá dăm rời nâng ngược lên làm trọng lượng bánh tàu giảm hẳn', 'Loose crushed stone lifts upward and cuts the wheel’s weight'),
                  q('Đá dăm có tự đẩy bánh tàu bay lên như nước đẩy thuyền không? Khối lượng bánh có đổi không?', 'Does crushed stone lift a wheel like water lifts a boat? Did the wheel’s mass change?')],
                [q('Ray, tà vẹt và đá chia lực ra vùng đất rất rộng nên áp suất nhỏ đi', 'Rail, sleepers, and stone spread force over wide soil, cutting pressure'),
                  q('Lực ép từ bánh không mất đi, nhưng được trải rộng dần qua từng tầng nên mỗi phần đất chịu lực rất nhỏ.', 'The wheel’s force stays, yet spreading it wider through each layer leaves very small force on each bit of soil.'), true],
                [q('Thanh ray thép cản lại không cho lực nặng truyền xuống tới nền đất', 'Steel rails stop heavy weight from ever reaching the soil below'),
                  q('Nếu nền đất không đỡ chút lực nào thì cả ray, tà vẹt lẫn đoàn tàu đang tựa vào đâu?', 'If the soil bore no force at all, what would hold up the rails, sleepers, and train?')],
                [q('Mặt đất bên dưới đường tàu tự nén cứng như thép ngay khi ray đặt lên', 'Soil beneath a railway track turns as hard as solid steel once rails sit on it'),
                  q('Đất ruộng dưới lớp đá vẫn là đất mềm, không thể biến thành thép cứng chỉ vì đặt ray lên trên.', 'Soil under ballast is still soil; laying steel on top cannot turn earth into solid steel.')]
              ],
              q('Cùng một bánh tàu nặng nhưng đặt thẳng lên đất thì lực dồn vào diện tích rất nhỏ nên đất lún sâu. Qua ray, tà vẹt và lớp đá dăm, lực toả ra vùng đất lớn hơn hàng nghìn lần nên áp suất p = F/S giảm xuống mức đất chịu được.',
                'The same heavy wheel straight on soil packs its weight onto a tiny area and sinks deep. Through rail, sleepers, and crushed stone, the force spreads over thousands of times more area, lowering p = F/S so soil holds it.'),
              {
                svg: figC1,
                alt: q('Bên trái là bánh tàu đặt thẳng lên đất nâu bị lún sâu. Bên phải là bánh tàu đặt trên ray, tà vẹt, lớp đá dăm và nền đất phẳng, ở giữa có dấu hỏi đỏ.',
                  'Left: train wheel sunk straight into brown soil. Right: wheel resting on rail, sleeper, crushed stone, and flat soil, with a red question mark between.')
              })
          },
          {
            type: 'chain',
            title: q('Lực toả dần và nỗi lo trượt lăn, đọng nước', 'Spreading force and risks of rolling or trapped water'),
            items: [
              {
                svg: figForceCone,
                alt: altForceCone,
                text: q('Cả đoàn tàu vẫn nặng nguyên; ray, tà vẹt và đá chỉ trải sức nặng đó ra nền đất rộng.',
                  'The train weighs just as much; rails, sleepers, and stone simply spread its weight over wide soil.')
              },
              {
                svg: figPressureDrop,
                alt: q('Bên trái là ô vuông đỏ nhỏ xíu ứng với diện tích chạm ray. Bên phải là vùng xanh rộng với bốn mũi tên nhỏ ứng với nền đất, phía trên ghi 1 kPa = 1 000 Pa.',
                  'Left: tiny red square showing narrow rail contact area. Right: wide green area with four small arrows for soil, labelled 1 kPa = 1,000 Pa above.'),
                text: q('Áp suất: 1 kPa = 1 000 Pa. Lực tới đất trải rộng hơn vết bánh hàng nghìn lần.',
                  'Pressure uses Pa or kPa (1 kPa = 1,000 Pa). Soil carries the load over thousands of times more area.')
              },
              {
                svg: figMudSlip,
                alt: q('Bên trái là tà vẹt nghiêng trượt trên các viên sỏi tròn. Bên phải là đá lẫn bùn bị đọng vũng nước xanh và lún võng nền đất.',
                  'Left: sleeper tilting and sliding on smooth round pebbles. Right: muddy ballast trapping a blue water puddle over sagging soil.'),
                text: q('Sỏi tròn nhẵn dễ lăn làm tà vẹt lệch; bùn lấp khe làm nước đọng, đất mềm và phụt bùn.',
                  'Smooth grains roll so sleepers shift; mud clogs gaps so rain pools, softening soil and pumping mud up.')
              }
            ]
          },
          {
            type: 'check',
            question: mc('p8tv-c2', 'real-world',
              q('Giả sử đội làm đường chọn vật liệu đổ dưới tà vẹt cho đoạn đường mới. Loại nào vừa giữ tà vẹt chắc vừa thoát nước mưa tốt?',
                'Suppose a track crew picks material to lay under sleepers on a new line. Which choice both locks sleepers steady and drains rain well?'),
              [
                [q('Sỏi sông tròn nhẵn, cỡ 25–50 mm, đã rửa sạch hết bùn đất', 'Smooth round river pebbles, 25–50 mm, washed clean of silt'),
                  q('Sỏi sông tròn nhẵn thoát nước được, nhưng khi tàu nặng đè và rung mạnh, các viên tròn sẽ cài chặt hay lăn như bi?', 'Smooth round pebbles drain water, yet under heavy vibrating trains, do round stones lock tight or roll like marbles?')],
                [q('Cát mịn hạt nhỏ đều, đổ dày và san phẳng dưới đáy tà vẹt', 'Fine even river sand, poured thick and flat under sleepers'),
                  q('Khe giữa các hạt cát mịn rất bé, dễ giữ ẩm và bị nước mưa cuốn trôi. Cát mịn có thoát nước mưa nhanh và giữ tà vẹt chắc không?', 'Gaps between fine sand grains are tiny, hold water, and wash away easily. Can fine sand drain storms fast and lock sleepers?')],
                [q('Đá đập góc cạnh, cỡ 25–50 mm, rửa sạch không lẫn đất sét', 'Angular crushed stone, 25–50 mm, washed clean of clay'),
                  q('Các góc cạnh cài chặt vào nhau giữ tà vẹt đứng yên, còn khe giữa các viên đá sạch giúp nước mưa chảy thoát nhanh.', 'Sharp edges lock together to keep sleepers steady, while open gaps between clean stones let rainwater drain fast.'), true],
                [q('Đá đập góc cạnh, cỡ 25–50 mm, còn trộn nhiều đất sét dẻo', 'Crushed angular stone, 25–50 mm, mixed with clay'),
                  q('Đất sét dẻo lấp kín khe hở giữa các viên đá. Khi gặp mưa to, nước sẽ thoát đi hay đọng lại làm mềm nền đất?', 'Sticky clay clogs the spaces between stones. In heavy rain, will water drain out or stay trapped and soften the soil?')]
              ],
              q('Đá đập góc cạnh cỡ 25–50 mm và sạch là lựa chọn đúng: các cạnh sắc cài vào nhau không lăn như sỏi tròn, đồng thời khe rỗng không bị đất sét hay cát mịn lấp nên nước mưa thoát nhanh.',
                'Clean 25–50 mm angular crushed stone works best: sharp edges interlock instead of rolling like smooth pebbles, and unclogged gaps let rainwater drain away quickly.'),
              {
                svg: figC2,
                alt: q('Bốn ô trung tính ghi bốn vật liệu đổ dưới tà vẹt: sỏi tròn, cát mịn, đá góc sạch và đá lẫn sét.',
                  'Four neutral boxes listing four materials under sleepers: round gravel, fine sand, clean stone, and clayey stone.')
              })
          },
          {
            type: 'chain',
            title: q('Vì sao đổ đá rời và cách bảo dưỡng', 'Why loose stone and track upkeep'),
            items: [
              {
                svg: figBallastSpec,
                alt: altBallastSpec,
                text: q('Ngoài đời, đường tàu dùng đá đập góc cạnh cỡ 25–50 mm, sạch để cài chặt và thoát nước mưa.',
                  'Real tracks use clean 25–50 mm angular crushed stone so pieces lock tight and rain drains fast.')
              },
              {
                svg: figTamping,
                alt: altTamping,
                text: q('Đá rời nên ray lún chỗ nào, thợ nâng ray rồi chèn thêm đá dưới tà vẹt, không đập lại.',
                  'With loose stone, if track sags, crews lift the rail and tamp extra stone under sleepers without rebuilding.')
              },
              {
                svg: figConcrete,
                alt: altConcrete,
                text: q('Lớp đá nhún đỡ rung. Tấm bê tông ở hầm, đường tàu nhanh ít phải sửa nhưng đắt, cần nền chắc.',
                  'Stone cushions shaking. Concrete slabs in tunnels or fast lines need less repair, yet cost more and need firm soil.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Đá dọc đường tàu chỉ để trang trí hay chặn cỏ mọc? Không. Việc chính là toả lực giảm áp suất, giữ tà vẹt và thoát nước.',
              'Are track stones just for looks or stopping weeds? No. Their main job is spreading force, locking sleepers, and draining rain.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Tàu có nhiều bánh nên mặt ray không bị ép mạnh? Sai. Mỗi bánh đè tới hàng chục nghìn niutơn lên vết chạm nhỏ cỡ móng tay.',
              'Many train wheels mean light pressure on rails? Wrong. Each wheel presses tens of thousands of newtons onto a fingernail-sized spot.')
          },
          {
            type: 'callout', kind: 'model',
            text: q('Các số đo trong câu hỏi và bảng so sánh đều là giả sử. Khổ ray 1 000 mm, tải trục 14 tấn và cỡ đá 25–50 mm là số liệu thật.',
              'Numbers in questions and tables are assumed. The 1,000 mm gauge, 14-tonne axle load, and 25–50 mm stone size are real data.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Không đi bộ, chơi hay chụp ảnh trên đường tàu; không lấy hay đặt đá lên ray. Tàu đi êm và cần quãng rất dài mới dừng được.',
              'Never walk, play, or take photos on tracks, or take or place stones on rails. Trains arrive quietly and need a long distance to stop.')
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Bên trái là đường tàu trên đá sạch góc cạnh kèm dấu tích xanh, toả lực rộng. Bên phải là đá lẫn bùn lún võng kèm dấu gạch đỏ, nhắc tránh xa đường ray.',
            'Left: track on clean angular stone with a green check, spreading force wide. Right: muddy sagging ballast with a red cross, reminding to stay off tracks.')
        },
        keyPoints: [
          { svg: figForceCone, alt: altForceCone, text: q('Ray, tà vẹt và đá toả lực rộng, giảm áp suất đất.', 'Rails, sleepers, and stone spread force wide, lowering soil pressure.') },
          { svg: figBallastSpec, alt: altBallastSpec, text: q('Đá góc cạnh sạch cài chặt tà vẹt và thoát nước mưa nhanh.', 'Clean angular stone locks sleepers steady and drains rain fast.') },
          { svg: figTamping, alt: altTamping, text: q('Đá rời dễ chèn thêm khi ray lún và nhún nhẹ đỡ rung.', 'Loose stone is easy to tamp when sagging and cushions vibration.') },
          { svg: figConcrete, alt: altConcrete, text: q('Tấm bê tông ít sửa hơn nhưng đắt, cần nền rất chắc.', 'Concrete slabs need less upkeep, yet cost more and need firm ground.') }
        ],
        links: [
          { lesson: 'p8-pressure', note: q('Áp suất p = F/S giải thích vì sao cùng một lực ép của đoàn tàu mà vết chạm nhỏ trên ray chịu áp suất cực lớn, còn nền đất rộng lại chịu nổi.', 'Pressure p = F/S explains why the same train force puts huge pressure on tiny rail contact yet safe pressure on wide soil.') },
          { lesson: 'p8-thermal-expansion', note: q('Đá dăm góc cạnh cài chặt tà vẹt còn giúp giữ thanh ray khỏi xê dịch khi thép nóng lên và nở vì nhiệt.', 'Interlocking angular stone also helps hold sleepers steady as steel rails warm up and undergo thermal expansion.') }
        ]
      },
      practice: {
        questions: [
          mc('p8tv-p1', 'connect',
            q('Nối với bài Áp suất. Với cùng một bánh tàu đang ép xuống, trong bốn chỗ tiếp xúc sau, chỗ nào có áp suất lớn nhất và vì sao?',
              'Link to Pressure. For the same train wheel pressing down, at which of these four contact places is the pressure largest, and why?'),
            [
              [q('Chỗ bánh chạm ray, vì lực tập trung vào diện tích nhỏ nhất', 'Wheel on rail, because the force hits the smallest area'),
                q('Cùng một áp lực từ bánh tàu, diện tích tiếp xúc giữa bánh thép và mặt ray nhỏ nhất nên áp suất p = F/S lớn nhất.', 'For the same wheel force, wheel-to-rail contact has the smallest area, so p = F/S is largest there.'), true],
              [q('Chỗ ray đặt lên tà vẹt, vì thanh ray thép rất cứng và nặng', 'Rail on sleepers, as steel rails are heavy and stiff'),
                q('Đế ray tựa lên nhiều thanh tà vẹt rộng hơn vết bánh chạm ray rất nhiều. Diện tích lớn hơn thì áp suất đổi thế nào?', 'The rail base rests on several sleepers, far wider than the wheel contact patch. How does larger area change pressure?')],
              [q('Chỗ tà vẹt ép lên đá, vì đá dăm có nhiều góc cạnh sắc nhọn', 'Sleepers on stone, because crushed stones have sharp edges'),
                q('Đáy các thanh tà vẹt rộng hơn hẳn vết bánh chạm ray. Con dùng p = F/S để so diện tích chịu lực ở các tầng.', 'Sleeper bottoms are far wider than wheel-on-rail contact. Use p = F/S to compare contact areas across layers.')],
              [q('Chỗ đá tựa lên nền đất, vì đất phải đỡ toàn bộ phần bên trên', 'Stone on soil, because soil holds every layer up above it'),
                q('Tổng lực tới nền đất đúng là lớn nhất một chút, nhưng diện tích nền đất rộng hơn vết bánh chạm ray hàng nghìn lần.', 'Total force on soil is slightly larger, yet the soil area pressed is thousands of times wider than wheel-rail contact.')]
            ],
            q('Áp suất p = F/S tăng mạnh khi diện tích bị ép S nhỏ. Xuống qua ray, tà vẹt và lớp đá, diện tích chịu lực tăng dần hàng nghìn lần, nên chỗ bánh chạm ray có S nhỏ nhất và áp suất lớn nhất.',
              'Pressure p = F/S climbs steeply when area S is tiny. Down through rail, sleepers, and stone, area grows thousands of times, so wheel-on-rail has the tiniest S and highest pressure.'),
            {
              svg: figP1,
              alt: q('Mặt cắt đường tàu gồm hai bánh thép, ray, tà vẹt, lớp đá dăm và nền đất, bên phải có dấu hỏi đỏ hỏi chỗ nào áp suất lớn nhất.',
                'Track cross-section showing two steel wheels, rails, sleeper, stone ballast, and soil, with a red question mark asking where pressure is largest.')
            }),
          mc('p8tv-p2', 'find-error',
            q('Giả sử bạn Khoa nói: “Nhờ có lớp đá dăm bên dưới mà lực của đoàn tàu ép xuống nền đất nhỏ đi hẳn.” Khoa nhầm ở chỗ nào?',
              'Suppose Khoa says: “Because of the crushed stone layer underneath, the force the train pushes onto the soil gets much smaller.” Where is Khoa wrong?'),
            [
              [q('Lớp đá dăm chỉ đỡ riêng thanh tà vẹt chứ không truyền lực xuống nền đất', 'Crushed stone only holds the sleepers and passes no force to the soil'),
                q('Nếu lớp đá không truyền lực xuống nền đất thì cả lớp đá lẫn đoàn tàu bên trên đang đứng tựa lên cái gì?', 'If the stone passed no force down to the soil, what would be holding up the stone and the train above it?')],
              [q('Nền đất hoàn toàn không chịu lực nào khi tàu chạy nhanh qua ray', 'Soil feels no downward force at all once a train moves fast'),
                q('Tàu đang chạy nhanh vẫn có trọng lượng đè xuống đường ray. Con thử nghĩ xem nền đất bên dưới có đỡ sức nặng ấy không.', 'A moving train still has its full weight pressing down on the track. Does the soil underneath still support that weight?')],
              [q('Áp suất lên nền đất mới tăng lên, còn lực ép xuống thì giữ nguyên', 'Pressure on the soil actually grows while the force stays equal'),
                q('Nếu áp suất lên đất tăng lên thì đất sẽ dễ lún hơn hay khó lún hơn? Lớp đá mở rộng diện tích để làm gì?', 'If soil pressure grew, would the soil sink more or less? What does widening the area do to pressure?')],
              [q('Tổng lực không nhỏ đi; chỉ áp suất giảm nhờ diện tích chịu lực rộng ra', 'Total force does not shrink; wider area only lowers the pressure'),
                q('Tổng lực xuống đất không hề giảm (còn cộng thêm trọng lượng ray, tà vẹt, đá); chỉ áp suất nhỏ đi vì diện tích lớn lên.', 'Total force on soil never drops (it even adds rail, sleeper, and stone weight); only pressure falls as area grows.'), true]
            ],
            q('Lớp đá dăm không làm đoàn tàu nhẹ đi; tổng lực ép xuống nền đất còn cộng thêm cả trọng lượng của ray, tà vẹt và đá. Cái nhỏ đi là áp suất p = F/S, vì lớp đá toả lực ra diện tích rộng hơn nhiều.',
              'Crushed stone never makes a train lighter; total downward force on soil even includes rail, sleeper, and stone weight. What shrinks is pressure p = F/S, because stone spreads the force over a much wider area.'),
            {
              svg: figP2,
              alt: q('Mặt cắt đường tàu có mũi tên lực chỉ xuống từ trên ray qua tà vẹt và đá dăm tới nền đất, kèm dấu hỏi đỏ về câu nói của bạn Khoa.',
                'Track cross-section with a downward force arrow through rails, sleeper, and stone to soil, with a red question mark about Khoa’s claim.')
            }),
          mc('p8tv-p3', 'what-if',
            q('Giả sử đặt hai thanh ray thép thẳng xuống nền đất thường, bỏ hết tà vẹt và lớp đá dăm. Khi đoàn tàu nặng chạy qua thì sao?',
              'Suppose two steel rails lie straight on ordinary soil with no sleepers and no crushed stone layer. What happens when a heavy train rolls over them?'),
            [
              [q('Tàu chạy êm hơn vì ray áp sát mặt đất phẳng nên không bị rung lắc', 'Trains ride smoother because rails rest flat on soil without shaking'),
                q('Đế thanh ray thép rất hẹp trong khi đoàn tàu rất nặng. Khi đè xuống đất thường, mặt đất có giữ được phẳng nguyên không?', 'A steel rail base is very narrow while a train is very heavy. Pressed straight into soil, will the ground stay flat?')],
              [q('Áp suất dưới đáy ray quá lớn làm đất lún lệch, ray cong mất an toàn', 'High pressure under narrow rails sinks soil unevenly and bends track'),
                q('Không có tà vẹt và đá toả lực, diện tích ép lên đất quá nhỏ khiến áp suất lớn, đất lún lệch và ray xô cong nguy hiểm.', 'Without sleepers and stone spreading load, narrow contact gives huge soil pressure, uneven sinking, and unsafe bent rails.'), true],
              [q('Hai thanh ray đủ cứng để tự gánh toàn bộ đoàn tàu nên đất không lún', 'Steel rails are stiff enough to hold the train so soil will not sink'),
                q('Thanh ray cứng nhưng vẫn phải tựa lên mặt đất. Toàn bộ trọng lượng tàu truyền qua đáy ray hẹp xuống đất sẽ tạo áp suất lớn hay nhỏ?', 'Stiff rails still rest on soil. Passing the train’s weight through narrow rail bottoms creates large or small soil pressure?')],
              [q('Đoàn tàu chạy chậm lại đôi chút nhưng mặt đất bên dưới vẫn phẳng nguyên', 'Trains slow down slightly while the soil underneath stays flat and firm'),
                q('Một thanh sắt hẹp đỡ vật nặng hàng chục tấn đặt thẳng lên đất vườn, nền đất bên dưới có còn phẳng nguyên được không?', 'Put a narrow steel bar carrying tens of tonnes straight on soil—can the earth stay flat and firm?')]
            ],
            q('Thiếu tà vẹt và lớp đá dăm, toàn bộ lực của đoàn tàu dồn vào mặt đáy hẹp của hai thanh ray ép thẳng xuống đất. Áp suất lên đất quá lớn làm đất lún chỗ sâu chỗ nông, ray xô lệch và rất nguy hiểm.',
              'Without sleepers and crushed stone, the whole train load presses straight onto soil through narrow rail bases. Excessive pressure sinks the soil unevenly, shifting and bending the rails unsafely.'),
            {
              svg: figP3,
              alt: q('Bên trái là đường tàu đủ ray, tà vẹt và lớp đá dăm. Bên phải là hai thanh ray đặt thẳng xuống nền đất, bỏ hết tà vẹt và đá, ở giữa có dấu hỏi đỏ.',
                'Left: full track with rails, sleeper, and stone. Right: two steel rails resting straight on soil with no sleepers or stone, with a red question mark between.')
            }),
          {
            id: 'p8tv-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một tà vẹt đáy rộng 0,3 m² ép xuống đá 48 000 N. Lớp đá toả lực rộng gấp 4 lần đáy (bỏ qua trọng lượng đá). Áp suất lên đất bằng bao nhiêu kPa?',
              'Suppose a sleeper with a 0.3 m² base presses 48,000 N onto stone. The stone spreads the force over 4 times that base (ignoring stone weight). What is the pressure on soil, in kPa?'),
            figure: {
              svg: figP4,
              alt: q('Mặt cắt đường tàu kèm số liệu giả sử 48 000 N và 0,3 m² nhân 4, hỏi áp suất lên nền đất theo kPa.',
                'Track cross-section with assumed givens 48,000 N and 0.3 m² times 4, asking for soil pressure in kPa.')
            },
            answer: 40, tolerance: 0, unit: q('kPa', 'kPa'),
            commonErrors: [
              { value: 160, feedback: q('160 kPa là áp suất ngay dưới đáy tà vẹt khi con chưa tính lớp đá toả lực ra diện tích gấp 4 lần.', '160 kPa is the pressure right under the sleeper before the stone spreads the force over 4 times the area.') },
              { value: 640, feedback: q('Con đã nhân với 4 thay vì chia cho diện tích gấp 4 lần. Diện tích rộng hơn thì áp suất phải giảm.', 'You multiplied by 4 instead of dividing by the 4-times-wider area. Wider area lowers pressure.') },
              { value: 10, feedback: q('Con chia cho 4 thêm một lần nữa rồi. Con tính lại diện tích chịu lực trên nền đất trước khi chia nhé.', 'You divided by 4 an extra time. Recheck the soil area pressed before dividing the force.') },
              { value: 40000, feedback: q('40 000 có đơn vị là Pa. Đề hỏi theo kPa, con nhớ 1 kPa = 1 000 Pa.', '40,000 is in Pa. The question asks for kPa, and 1 kPa = 1,000 Pa.') }
            ],
            wrongFeedback: q('Lực 48 000 N cuối cùng trải ra bao nhiêu mét vuông đất? Đơn vị con tìm được là Pa hay kPa?', 'Over how many square metres of soil does the 48,000 N finally spread? Is your answer in Pa or kPa?'),
            hint: q('Diện tích trên nền đất lớn gấp mấy lần đáy tà vẹt, và một kilôpascal bằng bao nhiêu pascal?', 'How many times wider is the soil area than the sleeper base, and how many pascals make one kilopascal?'),
            explain: q('Diện tích nền đất chịu lực là S = 0,3 · 4 = 1,2 m². Áp suất lên đất là p = 48 000 : 1,2 = 40 000 Pa = 40 kPa.',
              'The soil area pressed is S = 0.3 · 4 = 1.2 m². Soil pressure is p = 48,000 / 1.2 = 40,000 Pa = 40 kPa.')
          },
          {
            id: 'p8tv-p5', type: 'order', kind: 'explain',
            prompt: q('Khi tàu chạy qua, lực nặng truyền dần từ trên xuống dưới. Con xếp năm bước sau theo đúng thứ tự truyền lực.',
              'As a train passes, its weight travels downward layer by layer. Put these five steps in the exact order force passes.'),
            figure: {
              svg: figP5,
              alt: q('Năm ô trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên theo hàng ngang.',
                'Five empty boxes numbered 1, 2, 3, 4, 5 joined by arrows in a row.')
            },
            items: [
              { text: q('Toa tàu đè lực nặng xuống các trục bánh thép', 'The train car presses its weight onto the steel wheel axles') },
              { text: q('Bánh xe ép mạnh xuống mặt trên của hai thanh ray', 'Each wheel presses hard onto the top of the two steel rails') },
              { text: q('Thanh ray cứng truyền lực sang những thanh tà vẹt nằm ngang', 'The stiff rails pass the force onto the horizontal sleepers') },
              { text: q('Đáy tà vẹt ép rộng xuống lớp đá dăm ba lát bên dưới', 'The wide sleeper bottoms press down onto the crushed stone ballast') },
              { text: q('Lớp đá toả lực rộng ra rồi truyền xuống nền đất', 'The crushed stone layer spreads the force onto the soil below') }
            ],
            wrongFeedback: q('Với mỗi cặp bộ phận chạm nhau, con xem bộ phận nào nằm ngay phía trên để truyền lực xuống bộ phận kia.', 'For each touching pair of parts, check which one sits directly above and passes force to the other.'),
            hint: q('Con vẽ nhanh đường tàu nhìn từ bên cạnh: mỗi bộ phận đang tựa lên cái gì?', 'Sketch the track from the side: what is each part resting on?'),
            explain: q('Lực truyền lần lượt từ trên xuống: toa tàu đè lên trục bánh, bánh ép lên mặt ray, ray truyền sang các tà vẹt, tà vẹt ép xuống lớp đá dăm rồi lớp đá toả lực xuống nền đất.',
              'Force travels down step by step: train car to wheel axles, wheels to rail tops, rails to sleepers, sleepers to crushed stone, and stone spreading force onto the soil.')
          },
          mc('p8tv-p6', 'real-world',
            q('Bảng ghi bốn đoạn đường tàu giả sử, cùng loại tàu, cùng nền đất, ở vùng mưa nhiều. Đoạn nào có nền đất ít bị lún nhất?',
              'The table lists four assumed track sections with the same train and soil in a rainy region. Which section sinks into the soil the least?'),
            [
              [q('Đoạn A vì tà vẹt cách 60 cm và dùng đá sạch', 'Section A with 60 cm spacing and clean stone'),
                q('Đoạn A có tà vẹt đặt dày và đá sạch, nhưng lớp đá chỉ dày 15 cm thì lực đã toả rộng xuống đất bằng lớp 30 cm chưa?', 'Section A has close sleepers and clean stone, yet at only 15 cm thick, can it spread force as wide as a 30 cm bed?')],
              [q('Đoạn B vì tà vẹt cách 60 cm và đá dày 30 cm', 'Section B with 60 cm spacing and 30 cm stone'),
                q('Con xem cột loại đá của đoạn B: ở vùng mưa nhiều mà đá lẫn bùn thì nước mưa có thoát nhanh được không?', 'Check the stone column for section B: in a rainy region, can muddy stone drain rainwater fast?')],
              [q('Đoạn C vì tà vẹt cách 60 cm, đá dày 30 cm sạch', 'Section C with 60 cm ties and 30 cm clean stone'),
                q('Đủ cả ba điều kiện: nhiều tà vẹt chia lực (cách 60 cm), lớp đá dày 30 cm toả lực rộng và đá sạch thoát mưa tốt.', 'All three help: close 60 cm sleepers share force, thick 30 cm stone spreads it wide, and clean stone drains rain well.'), true],
              [q('Đoạn D vì đá dày 30 cm sạch, tà vẹt cách 120 cm', 'Section D with 30 cm clean stone and 120 cm ties'),
                q('Tà vẹt ở đoạn D đặt thưa gấp đôi (120 cm) nên mỗi tà vẹt phải gánh nhiều lực hơn hay ít lực hơn?', 'Sleepers in section D are spaced twice as far apart (120 cm), so does each sleeper carry more force or less?')]
            ],
            q('Để nền đất ít lún ở vùng mưa nhiều cần tà vẹt đặt dày (60 cm), lớp đá đủ dày để toả lực rộng (30 cm) và đá sạch để thoát nước. Đoạn A đá mỏng, đoạn B lẫn bùn, đoạn D tà vẹt thưa; chỉ đoạn C đạt cả ba.',
              'To minimize soil sinking in a rainy area, track needs close sleepers (60 cm), a thick stone layer to spread force (30 cm), and clean stone to drain rain. Section A is thin, B is muddy, D has wide spacing; only C has all three.'),
            {
              svg: figP6,
              alt: q('Bảng bốn đoạn đường tàu giả sử gồm khoảng cách tà vẹt, độ dày đá và loại đá: A 60 cm, 15 cm, sạch; B 60 cm, 30 cm, lẫn bùn; C 60 cm, 30 cm, sạch; D 120 cm, 30 cm, sạch.',
                'Table of four assumed track sections listing tie spacing, stone depth, and stone: A 60 cm, 15 cm, clean; B 60 cm, 30 cm, muddy; C 60 cm, 30 cm, clean; D 120 cm, 30 cm, clean.')
            })
        ]
      },
      apply: {
        intro: q('Ba tình huống bảo dưỡng đường tàu, vận dụng đời sống và giải thích cho bạn. Mọi nhân vật và tình huống đều là giả sử.',
          'Three situations on track repair, everyday design, and explaining to a friend. All characters and cases are made up.'),
        questions: [
          mc('p8tv-a1', 'real-world',
            q('Giả sử sau mùa mưa, một đoạn ray ở quê Mai bị lún xuống, bùn xám trồi lên quanh tà vẹt. Đội sửa đường nên làm gì để chỗ đó khỏi lún lại?',
              'Suppose after the rainy season, a track section near Mai’s town sags and grey mud wells up around sleepers. What should the repair crew do so it does not recur?'),
            [
              [q('Thay đá bẩn bằng đá sạch, khơi rãnh thoát nước rồi chèn chặt đá', 'Replace muddy stone with clean stone, clear drains, and tamp tight'),
                q('Bỏ lớp đá lẫn bùn và khơi rãnh giúp nước mưa thoát nhanh, còn chèn đá sạch đỡ đều tà vẹt để không tái phát.', 'Removing muddy stone and clearing drains stops water from pooling, while tamping clean stone supports sleepers evenly.'), true],
              [q('Đổ thêm lớp đất sét dẻo lên trên tà vẹt rồi đầm chặt lại cho phẳng', 'Spread sticky clay soil over the sleepers and pack it down flat'),
                q('Đất sét càng lấp kín khe đá và giữ nước mưa lâu hơn. Đến trận mưa sau, nền đất bên dưới sẽ khô ráo hay mềm nhão thêm?', 'Clay clogs stone gaps even more and holds rainwater longer. After the next storm, will the soil get drier or softer?')],
              [q('Rải sỏi sông tròn nhẵn thay chỗ bùn để tà vẹt nằm êm và đỡ rung', 'Pour smooth round river pebbles so sleepers sit softly with less shake'),
                q('Sỏi sông tròn nhẵn không có góc cạnh để cài chặt vào nhau. Khi tàu nặng chạy qua, tà vẹt trên sỏi tròn có đứng yên không?', 'Smooth round river pebbles lack sharp edges to lock together. Under heavy trains, will sleepers stay steady on them?')],
              [q('Sơn chống gỉ lại hai thanh ray thép và thay mới các đinh giữ ray', 'Repaint both steel rails against rust and fit brand-new rail spikes'),
                q('Sơn ray và đổi đinh không dọn được bùn đang lấp khe đá hay nước đọng làm mềm nền đất bên dưới.', 'Painting rails and swapping spikes leaves clogged mud and trapped water softening the soil underneath untouched.')]
            ],
            q('Bùn xám trồi lên báo hiệu khe đá đã bị bùn lấp và nước đọng làm mềm nền đất. Phải thay đá bẩn bằng đá sạch góc cạnh, khơi thông rãnh thoát nước rồi nâng ray chèn chặt lại đá để nền không lún lại.',
              'Grey mud pumping up signals clogged stone and trapped water softening the soil. Crews must replace muddy ballast with clean angular stone, clear drainage ditches, and lift and tamp the track so it stays firm.'),
            {
              svg: figA1,
              alt: q('Đoạn đường tàu sau mưa bị võng xuống với đá lẫn bùn và các cục bùn xám trồi lên cạnh tà vẹt, bên phải có dấu hỏi đỏ.',
                'A sagged track section after rain with muddy ballast and grey mud blobs pumping up beside sleepers, with a red question mark on the right.')
            }),
          mc('p8tv-a2', 'real-world',
            q('Giả sử nhà An cần đặt một bồn nước nặng có bốn chân thép nhỏ trên đất vườn mềm. Cách nào sau đây mượn đúng ý tưởng của đường tàu nhất?',
              'Suppose An’s family must set a heavy water tank with four thin steel legs on soft garden soil. Which setup borrows the railway track’s main idea best?'),
            [
              [q('Cắt ngắn bớt bốn chân thép để bồn nước nằm thấp sát xuống mặt đất', 'Shorten the four steel legs so the tank sits closer to the ground'),
                q('Cắt ngắn chân giúp bồn thấp hơn, nhưng diện tích bốn đầu chân thép chạm xuống đất vườn có rộng thêm chút nào không?', 'Shortening legs lowers the tank, yet does the contact area of the four narrow leg tips on soil grow at all?')],
              [q('Đặt thẳng bốn chân thép lên một đống cát mịn khô chưa nén chặt', 'Stand the four legs directly on a loose pile of fine dry sand'),
                q('Bốn chân thép nhỏ đè thẳng lên cát rời chưa nén sẽ dễ xuyên sâu xuống hay trải đều lực ra cả mảng đất?', 'Will four narrow steel legs on loose sand spread the load over a wide patch or poke straight down?')],
              [q('Quấn vài lớp băng keo dày quanh bốn chân thép rồi đặt thẳng xuống đất', 'Wrap layers of tape around the legs and rest them right on earth'),
                q('Quấn băng keo chỉ làm chân bồn to thêm vài milimét, diện tích ép lên đất mềm hầu như vẫn rất nhỏ.', 'Wrapping tape widens the leg tips by only a few millimetres, leaving the area pressing on soft soil tiny.')],
              [q('Kê các chân bồn lên hai thanh đà dài nằm trên lớp đá dăm đầm chặt', 'Set the legs on two long beams resting over packed crushed stone'),
                q('Thanh đà giống tà vẹt còn lớp đá dăm đầm chặt toả lực ra vùng đất vườn rộng, giảm áp suất để bồn không lún.', 'Long beams act like sleepers and packed crushed stone spreads force over wide garden soil, cutting pressure so the tank stays level.'), true]
            ],
            q('Bốn chân thép nhỏ giống chỗ bánh chạm ray: diện tích quá bé nên ép thẳng lên đất mềm sẽ lún ngay. Kê lên thanh đà dài (như tà vẹt) đặt trên lớp đá dăm đầm chặt giúp toả lực ra diện tích rộng và thoát nước tốt.',
              'Four thin steel legs act like narrow rail contacts and sink straight into soft soil. Setting them on long beams (like sleepers) over packed crushed stone spreads force over wide soil and drains rainwater.'),
            {
              svg: figA2,
              alt: q('Bồn nước màu xanh đứng trên bốn chân thép mảnh đặt trên nền đất nâu, bên phải có dấu hỏi đỏ hỏi cách kê trên đất mềm.',
                'A blue water tank on four thin steel legs above brown soil, with a red question mark asking how to support it on soft soil.')
            }),
          {
            id: 'p8tv-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con nhìn đường sắt rồi hỏi: “Đá rời rạc thế kia, sao người ta không đổ bê tông liền một khối cho chắc?” Con trả lời bạn thế nào?',
              'A friend looks at a railway track and asks: “Those stones are loose—why not pour one solid concrete block instead?” How do you answer?'),
            figure: {
              svg: figA3,
              alt: q('Hình vẽ trung tính màu xám: bên trái là đường tàu đặt trên lớp đá rời, bên phải là đường tàu đặt trên khối bê tông liền, ở giữa có dấu hỏi đỏ.',
                'Neutral grey drawing: left shows track on loose stone, right shows track on a solid concrete block, with a red question mark between.')
            },
            points: [
              q('Đá góc cạnh cài vào nhau giữ tà vẹt chắc, toả lực rộng để đất không lún.', 'Angular stones lock sleepers steady and spread force wide so soil stays firm.'),
              q('Khe đá thoát nước mưa nhanh, nhún nhẹ đỡ rung; lún chỗ nào dễ chèn đá sửa.', 'Gaps drain rain and cushion vibration; sagging spots are easy to lift and tamp.'),
              q('Tấm bê tông có dùng ở hầm, đường tàu nhanh nhưng tốn kém, cần nền rất chắc.', 'Concrete slabs work in tunnels or fast lines, yet cost more and need firm soil.')
            ],
            model: q('Nhìn rời vậy nhưng đá đập có góc cạnh cài chặt giữ tà vẹt, toả lực rộng cho đất đỡ lún. Khe đá thoát nước mưa, nhún nhẹ đỡ rung, lún chỗ nào thợ chỉ nâng ray chèn thêm đá. Tấm bê tông vẫn dùng trong hầm hay đường tàu rất nhanh, nhưng tốn kém và cần nền thật chắc.',
              'They look loose, yet angular stones lock sleepers steady and spread force wide so soil does not sink. Gaps drain rain and cushion vibration, and crews easily tamp sagging spots. Concrete slabs are used in tunnels or very fast lines, but cost more and need very firm soil.'),
            explain: q('Đá dăm rời cài góc cạnh chắc, toả lực rộng, thoát nước mưa, giảm rung và rất dễ sửa chỗ lún bằng cách chèn thêm đá. Tấm bê tông ít phải sửa hơn nên hay dùng trong hầm hay đường tàu rất nhanh, nhưng đắt và đòi hỏi nền rất chắc.',
              'Loose angular ballast locks sleepers, spreads force, drains rain, dampens vibration, and is easy to repair by tamping. Concrete slabs need less upkeep—ideal in tunnels or very fast lines—but cost more and demand very firm ground.')
          }
        ],
        mission: q('Con làm ở nhà, không ra đường tàu. Đổ cát ẩm vào khay rồi san phẳng; đặt một lon nước đầy đứng trên cục tẩy nhỏ lên cát, nhấc ra xem vết lún. Sang chỗ khác, trải lớp sỏi vụn hay hạt đậu khô dày khoảng 3 cm, đặt thanh gỗ hay cây thước ngang lên trên, rồi tới cục tẩy và lon nước. So hai vết lún, vẽ lại và viết 2 câu giải thích.',
          'Do this at home—never go near railway tracks. Fill a tray with damp sand and smooth it; stand a full drink can on a small eraser on the sand, lift them off, and note the dent. In another spot, spread about 3 cm of gravel or dry beans, lay a flat stick or ruler across, then set the eraser and can on top. Compare both dents, draw them, and write 2 sentences explaining why.')
      },
      review: {
        cards: [
          {
            id: 'p8tv-r1',
            front: q('Vì sao bánh tàu ép lực cực lớn lên mặt ray mà nền đất bên dưới không bị lún?', 'Why does a heavy train wheel press hugely on the rail while the soil below does not sink?'),
            back: q('Thanh ray cứng, các thanh tà vẹt và lớp đá dăm toả lực ra diện tích lớn hơn hàng nghìn lần, làm áp suất p = F/S giảm xuống mức nền đất chịu được.', 'Stiff rails, sleepers, and crushed stone spread force over thousands of times more area, lowering p = F/S so soil can bear it.')
          },
          {
            id: 'p8tv-r2',
            front: q('Lớp đá dăm có làm tổng lực của đoàn tàu ép xuống nền đất nhỏ đi không?', 'Does the crushed stone layer reduce the total downward force of the train on the soil?'),
            back: q('Không. Tổng lực xuống đất không nhỏ đi (còn thêm trọng lượng ray, tà vẹt, đá); chỉ áp suất nhỏ đi vì diện tích bị ép lớn lên.', 'No. Total downward force does not drop (it even adds rail, sleeper, and stone weight); only pressure drops because area grows.')
          },
          {
            id: 'p8tv-r3',
            front: q('Vì sao đường tàu dùng đá đập góc cạnh cỡ 25–50 mm, sạch thay cho sỏi tròn hay đá lẫn bùn?', 'Why do tracks use clean 25–50 mm angular stone instead of round pebbles or muddy stone?'),
            back: q('Góc cạnh cài vào nhau giữ tà vẹt không xê dịch, còn sỏi tròn dễ lăn; khe giữa các viên đá sạch giúp nước mưa thoát nhanh, tránh đất mềm và phụt bùn.', 'Sharp edges interlock to keep sleepers steady while round pebbles roll; clean gaps drain rain fast, preventing soft soil and mud pumping.')
          },
          {
            id: 'p8tv-r4',
            front: q('Vì sao nhiều tuyến vẫn đổ đá rời thay vì đổ tấm bê tông liền khối?', 'Why do many railways use loose crushed stone instead of solid concrete slabs?'),
            back: q('Đá rời dễ sửa chỗ lún bằng cách nâng ray chèn thêm đá và nhún nhẹ đỡ rung; tấm bê tông ít sửa hơn nhưng tốn kém và cần nền rất chắc.', 'Loose stone is easy to lift and tamp when sagging and cushions vibration; concrete slabs need less upkeep but cost more and need very firm ground.')
          },
          {
            id: 'p8tv-r5',
            front: q('Cần nhớ quy tắc an toàn nào khi ở gần đường tàu?', 'What safety rules must you remember near railway tracks?'),
            back: q('Không đi bộ, chơi hay chụp ảnh trên đường tàu; không lấy đá hay đặt bất cứ vật gì lên ray, vì tàu đi êm và cần quãng rất dài mới dừng được.', 'Never walk, play, or take photos on tracks, or take or put anything on rails, because trains arrive quietly and need a very long distance to stop.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
